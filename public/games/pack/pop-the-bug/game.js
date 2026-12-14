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
'TutorialDesktop':'Click\x20on\x20the\x20bug','TutorialMobile':'Tap\x20on\x20the\x20bug','TutorialToPopIt':'to\x20pop\x20it!','TutorialEnd':'Good\x20job!','Seconds':'Seconds','Settings':'SETTINGS','Paused':'PAUSED','TimesUp':'TIME\x20IS\x20UP!','Score':'SCORE','Best':'BEST'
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
var _0x143340=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x448e4c=_0x143340['MobileAdInGamePreroll'],_0x142b70=_0x448e4c+_0x143340['MobileAdInGamePreroll2'],_0x143340=_0x142b70+_0x143340['MobileAdInGamePreroll3'],_0x42d0cf=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x42d0cf);
_0x42d0cf<=_0x448e4c?this['selectedOverlayName']='MobileAdInGamePreroll':_0x42d0cf<=_0x142b70?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x42d0cf<=_0x143340&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x15a6b7){
var _0x27f6c0=_0x15a6b7,_0x24ff6d=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x27f6c0+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x27f6c0--;
0x0>_0x27f6c0&&(clearInterval(_0x24ff6d),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0xfc1efe=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x563f40=_0xfc1efe['MobileAdInGameHeader'],_0x106b3b=_0x563f40+_0xfc1efe['MobileAdInGameHeader2'],_0xfc1efe=_0x106b3b+_0xfc1efe['MobileAdInGameHeader3'],_0x26f9c8=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x26f9c8);
_0x26f9c8<=_0x563f40?this['selectedOverlayName']='MobileAdInGameHeader':_0x26f9c8<=_0x106b3b?this['selectedOverlayName']='MobileAdInGameHeader2':_0x26f9c8<=_0xfc1efe&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x55acc0){
var _0x38f877=setInterval(function(){
_0x55acc0--;
0x0>_0x55acc0&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x38f877));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x37efe2=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x33e8ca=_0x37efe2['MobileAdInGameFooter'],_0x173a60=_0x33e8ca+_0x37efe2['MobileAdInGameFooter2'],_0x37efe2=_0x173a60+_0x37efe2['MobileAdInGameFooter3'],_0x174b10=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x174b10);
_0x174b10<=_0x33e8ca?this['selectedOverlayName']='MobileAdInGameFooter':_0x174b10<=_0x173a60?this['selectedOverlayName']='MobileAdInGameFooter2':_0x174b10<=_0x37efe2&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x2ae666){
var _0x12dc9e=setInterval(function(){
_0x2ae666--;
0x0>_0x2ae666&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x12dc9e));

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
var _0x57d874=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x21f10c=_0x57d874['MobileAdInGameEnd'],_0x3d05fc=_0x21f10c+_0x57d874['MobileAdInGameEnd2'],_0x57d874=_0x3d05fc+_0x57d874['MobileAdInGameEnd3'],_0x2cfeac=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2cfeac);
_0x2cfeac<=_0x21f10c?this['selectedOverlayName']='MobileAdInGameEnd':_0x2cfeac<=_0x3d05fc?this['selectedOverlayName']='MobileAdInGameEnd2':_0x2cfeac<=_0x57d874&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0xfa78ab){
var _0xc277f0=_0xfa78ab,_0x4b6bbf=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0xc277f0+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0xc277f0--;
0x0>_0xc277f0&&(clearInterval(_0x4b6bbf),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x5e9f33,_0x12ccb0){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x5e9f33['document']?_0x12ccb0(_0x5e9f33,!0x0):function(_0x4235b5){
if(!_0x4235b5['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x12ccb0(_0x4235b5);

}:_0x12ccb0(_0x5e9f33);

}('undefined'!=typeof window?window:this,function(_0x1084c9,_0x267a31){
function _0x5f4ad9(_0x13151f,_0x15342f){
_0x15342f=_0x15342f||_0x19a732;
var _0x18fb81=_0x15342f['createElement']('script');
_0x18fb81['text']=_0x13151f;
_0x15342f['head']['appendChild'](_0x18fb81)['parentNode']['removeChild'](_0x18fb81);

}function _0x208ade(_0x55a748){
var _0x2bd230=!!_0x55a748&&'length'in _0x55a748&&_0x55a748['length'],_0x363fa8=_0x4412d9['type'](_0x55a748);
return'function'!==_0x363fa8&&!_0x4412d9['isWindow'](_0x55a748)&&('array'===_0x363fa8||0x0===_0x2bd230||'number'==typeof _0x2bd230&&0x0<_0x2bd230&&_0x2bd230-0x1 in _0x55a748);

}function _0x4a5979(_0x312be3,_0xaa2bf3){
return _0x312be3['nodeName']&&_0x312be3['nodeName']['toLowerCase']()===_0xaa2bf3['toLowerCase']();

}function _0x3bec78(_0x1b6ac6,_0x2f1140,_0x307b53){
return _0x4412d9['isFunction'](_0x2f1140)?_0x4412d9['grep'](_0x1b6ac6,function(_0x1cd673,_0x21bb3e){
return!!_0x2f1140['call'](_0x1cd673,_0x21bb3e,_0x1cd673)!==_0x307b53;

}):_0x2f1140['nodeType']?_0x4412d9['grep'](_0x1b6ac6,function(_0x218784){
return _0x218784===_0x2f1140!==_0x307b53;

}):'string'!=typeof _0x2f1140?_0x4412d9['grep'](_0x1b6ac6,function(_0x33c183){
return-0x1<_0x278ce3['call'](_0x2f1140,_0x33c183)!==_0x307b53;

}):_0x57a2fa['test'](_0x2f1140)?_0x4412d9['filter'](_0x2f1140,_0x1b6ac6,_0x307b53):(_0x2f1140=_0x4412d9['filter'](_0x2f1140,_0x1b6ac6),_0x4412d9['grep'](_0x1b6ac6,function(_0x48ebf4){
return-0x1<_0x278ce3['call'](_0x2f1140,_0x48ebf4)!==_0x307b53&&0x1===_0x48ebf4['nodeType'];

}));

}function _0x51a2e6(_0x317ca9,_0x7a351a){
for(;
(_0x317ca9=_0x317ca9[_0x7a351a])&&0x1!==_0x317ca9['nodeType'];
);
return _0x317ca9;

}function _0x46870c(_0x9cb911){
return _0x9cb911;

}function _0x5b08a6(_0x1f0854){
throw _0x1f0854;

}function _0x3d75d7(_0x16ebb7,_0x2dab0b,_0x6f6da4,_0x9e5957){
var _0x46fb59;
try{
_0x16ebb7&&_0x4412d9['isFunction'](_0x46fb59=_0x16ebb7['promise'])?_0x46fb59['call'](_0x16ebb7)['done'](_0x2dab0b)['fail'](_0x6f6da4):_0x16ebb7&&_0x4412d9['isFunction'](_0x46fb59=_0x16ebb7['then'])?_0x46fb59['call'](_0x16ebb7,_0x2dab0b,_0x6f6da4):_0x2dab0b['apply'](void 0x0,[_0x16ebb7]['slice'](_0x9e5957));

}catch(_0x29b8fc){
_0x6f6da4['apply'](void 0x0,[_0x29b8fc]);

}
}function _0x5cb43f(){
_0x19a732['removeEventListener']('DOMContentLoaded',_0x5cb43f);
_0x1084c9['removeEventListener']('load',_0x5cb43f);
_0x4412d9['ready']();

}function _0x20f0ca(){
this['expando']=_0x4412d9['expando']+_0x20f0ca['uid']++;

}function _0x2dde37(_0x4fb60a,_0x5f1fda,_0x362d61){
var _0x31b3e4;
if(void 0x0===_0x362d61&&0x1===_0x4fb60a['nodeType'])if(_0x31b3e4='data-'+_0x5f1fda['replace'](_0x8f99d6,'-$&')['toLowerCase'](),_0x362d61=_0x4fb60a['getAttribute'](_0x31b3e4),'string'==typeof _0x362d61){
try{
_0x362d61='true'===_0x362d61||'false'!==_0x362d61&&('null'===_0x362d61?null:_0x362d61===+_0x362d61+''?+_0x362d61:_0x176009['test'](_0x362d61)?JSON['parse'](_0x362d61):_0x362d61);

}catch(_0x2e5043){

}_0x2c8d13['set'](_0x4fb60a,_0x5f1fda,_0x362d61);

}else _0x362d61=void 0x0;
return _0x362d61;

}function _0x4df673(_0x43b549,_0x346bb7,_0x518b01,_0x21009a){
var _0x425132,_0xe0b2f3=0x1,_0x4f497f=0x14,_0x25811d=_0x21009a?function(){
return _0x21009a['cur']();

}:function(){
return _0x4412d9['css'](_0x43b549,_0x346bb7,'');

},_0x1eecf4=_0x25811d(),_0x1f56be=_0x518b01&&_0x518b01[0x3]||(_0x4412d9['cssNumber'][_0x346bb7]?'':'px'),_0x211bf6=(_0x4412d9['cssNumber'][_0x346bb7]||'px'!==_0x1f56be&&+_0x1eecf4)&&_0x258e7f['exec'](_0x4412d9['css'](_0x43b549,_0x346bb7));
if(_0x211bf6&&_0x211bf6[0x3]!==_0x1f56be){
_0x1f56be=_0x1f56be||_0x211bf6[0x3];
_0x518b01=_0x518b01||[];
_0x211bf6=+_0x1eecf4||0x1;
do _0xe0b2f3=_0xe0b2f3||'.5',_0x211bf6/=_0xe0b2f3,_0x4412d9['style'](_0x43b549,_0x346bb7,_0x211bf6+_0x1f56be);
while(_0xe0b2f3!==(_0xe0b2f3=_0x25811d()/_0x1eecf4)&&0x1!==_0xe0b2f3&&--_0x4f497f);

}return _0x518b01&&(_0x211bf6=+_0x211bf6||+_0x1eecf4||0x0,_0x425132=_0x518b01[0x1]?_0x211bf6+(_0x518b01[0x1]+0x1)*_0x518b01[0x2]:+_0x518b01[0x2],_0x21009a&&(_0x21009a['unit']=_0x1f56be,_0x21009a['start']=_0x211bf6,_0x21009a['end']=_0x425132)),_0x425132;

}function _0x11533f(_0x17403d,_0x4e2343){
for(var _0x3a3fb0,_0x3f06b0,_0x34ef2b=[],_0x4ed14a=0x0,_0x526e90=_0x17403d['length'];
_0x4ed14a<_0x526e90;
_0x4ed14a++)if(_0x3f06b0=_0x17403d[_0x4ed14a],_0x3f06b0['style'])if(_0x3a3fb0=_0x3f06b0['style']['display'],_0x4e2343){
if('none'===_0x3a3fb0&&(_0x34ef2b[_0x4ed14a]=_0x14b923['get'](_0x3f06b0,'display')||null,_0x34ef2b[_0x4ed14a]||(_0x3f06b0['style']['display']='')),''===_0x3f06b0['style']['display']&&_0xaa12df(_0x3f06b0)){
_0x3a3fb0=_0x34ef2b;
var _0x37aabd=_0x4ed14a,_0x373f93,_0x34d848=void 0x0;
_0x373f93=_0x3f06b0['ownerDocument'];
var _0x175c57=_0x3f06b0['nodeName'];
_0x373f93=(_0x3f06b0=_0x2a2d4d[_0x175c57])?_0x3f06b0:(_0x34d848=_0x373f93['body']['appendChild'](_0x373f93['createElement'](_0x175c57)),_0x3f06b0=_0x4412d9['css'](_0x34d848,'display'),_0x34d848['parentNode']['removeChild'](_0x34d848),'none'===_0x3f06b0&&(_0x3f06b0='block'),_0x2a2d4d[_0x175c57]=_0x3f06b0,_0x3f06b0);
_0x3a3fb0[_0x37aabd]=_0x373f93;

}
}else'none'!==_0x3a3fb0&&(_0x34ef2b[_0x4ed14a]='none',_0x14b923['set'](_0x3f06b0,'display',_0x3a3fb0));
for(_0x4ed14a=0x0;
_0x4ed14a<_0x526e90;
_0x4ed14a++)null!=_0x34ef2b[_0x4ed14a]&&(_0x17403d[_0x4ed14a]['style']['display']=_0x34ef2b[_0x4ed14a]);
return _0x17403d;

}function _0x44fbe2(_0x1ab46a,_0x13502e){
var _0x12aa03;
return _0x12aa03='undefined'!=typeof _0x1ab46a['getElementsByTagName']?_0x1ab46a['getElementsByTagName'](_0x13502e||'*'):'undefined'!=typeof _0x1ab46a['querySelectorAll']?_0x1ab46a['querySelectorAll'](_0x13502e||'*'):[],void 0x0===_0x13502e||_0x13502e&&_0x4a5979(_0x1ab46a,_0x13502e)?_0x4412d9['merge']([_0x1ab46a],_0x12aa03):_0x12aa03;

}function _0x3326d2(_0x1e99b1,_0x3f7926){
for(var _0x164fe7=0x0,_0x28c465=_0x1e99b1['length'];
_0x164fe7<_0x28c465;
_0x164fe7++)_0x14b923['set'](_0x1e99b1[_0x164fe7],'globalEval',!_0x3f7926||_0x14b923['get'](_0x3f7926[_0x164fe7],'globalEval'));

}function _0x595283(_0x243109,_0x5713ae,_0x413793,_0x19fde4,_0x542b00){
for(var _0x40368b,_0x428c39,_0x42881f,_0x6b1ac7,_0x2cd2d8=_0x5713ae['createDocumentFragment'](),_0x214d56=[],_0x292a19=0x0,_0x24b63a=_0x243109['length'];
_0x292a19<_0x24b63a;
_0x292a19++)if(_0x40368b=_0x243109[_0x292a19],_0x40368b||0x0===_0x40368b)if('object'===_0x4412d9['type'](_0x40368b))_0x4412d9['merge'](_0x214d56,_0x40368b['nodeType']?[_0x40368b]:_0x40368b);
else if(_0x5a3d41['test'](_0x40368b)){
_0x428c39=_0x428c39||_0x2cd2d8['appendChild'](_0x5713ae['createElement']('div'));
_0x42881f=(_0x21b394['exec'](_0x40368b)||['',''])[0x1]['toLowerCase']();
_0x42881f=_0x256184[_0x42881f]||_0x256184['_default'];
_0x428c39['innerHTML']=_0x42881f[0x1]+_0x4412d9['htmlPrefilter'](_0x40368b)+_0x42881f[0x2];
for(_0x42881f=_0x42881f[0x0];
_0x42881f--;
)_0x428c39=_0x428c39['lastChild'];
_0x4412d9['merge'](_0x214d56,_0x428c39['childNodes']);
_0x428c39=_0x2cd2d8['firstChild'];
_0x428c39['textContent']='';

}else _0x214d56['push'](_0x5713ae['createTextNode'](_0x40368b));
_0x2cd2d8['textContent']='';
for(_0x292a19=0x0;
_0x40368b=_0x214d56[_0x292a19++];
)if(_0x19fde4&&-0x1<_0x4412d9['inArray'](_0x40368b,_0x19fde4))_0x542b00&&_0x542b00['push'](_0x40368b);
else if(_0x6b1ac7=_0x4412d9['contains'](_0x40368b['ownerDocument'],_0x40368b),_0x428c39=_0x44fbe2(_0x2cd2d8['appendChild'](_0x40368b),'script'),_0x6b1ac7&&_0x3326d2(_0x428c39),_0x413793)for(_0x42881f=0x0;
_0x40368b=_0x428c39[_0x42881f++];
)_0x5d10ed['test'](_0x40368b['type']||'')&&_0x413793['push'](_0x40368b);
return _0x2cd2d8;

}function _0x2abf5b(){
return!0x0;

}function _0xb8c2b1(){
return!0x1;

}function _0x485cd1(){
try{
return _0x19a732['activeElement'];

}catch(_0x71cb62){

}
}function _0x4061c8(_0x585ec4,_0x313b7d,_0x42d585,_0x4f8d4f,_0x575416,_0x2cf371){
var _0x17c121,_0x43b69e;
if('object'==typeof _0x313b7d){
'string'!=typeof _0x42d585&&(_0x4f8d4f=_0x4f8d4f||_0x42d585,_0x42d585=void 0x0);
for(_0x43b69e in _0x313b7d)_0x4061c8(_0x585ec4,_0x43b69e,_0x42d585,_0x4f8d4f,_0x313b7d[_0x43b69e],_0x2cf371);
return _0x585ec4;

}if(null==_0x4f8d4f&&null==_0x575416?(_0x575416=_0x42d585,_0x4f8d4f=_0x42d585=void 0x0):null==_0x575416&&('string'==typeof _0x42d585?(_0x575416=_0x4f8d4f,_0x4f8d4f=void 0x0):(_0x575416=_0x4f8d4f,_0x4f8d4f=_0x42d585,_0x42d585=void 0x0)),!0x1===_0x575416)_0x575416=_0xb8c2b1;
else if(!_0x575416)return _0x585ec4;
return 0x1===_0x2cf371&&(_0x17c121=_0x575416,_0x575416=function(_0x55858f){
return _0x4412d9()['off'](_0x55858f),_0x17c121['apply'](this,arguments);

},_0x575416['guid']=_0x17c121['guid']||(_0x17c121['guid']=_0x4412d9['guid']++)),_0x585ec4['each'](function(){
_0x4412d9['event']['add'](this,_0x313b7d,_0x575416,_0x4f8d4f,_0x42d585);

});

}function _0x4e7051(_0x54ccfb,_0x2362bd){
return _0x4a5979(_0x54ccfb,'table')&&_0x4a5979(0xb!==_0x2362bd['nodeType']?_0x2362bd:_0x2362bd['firstChild'],'tr')?_0x4412d9('>tbody',_0x54ccfb)[0x0]||_0x54ccfb:_0x54ccfb;

}function _0xb640ff(_0x276488){
return _0x276488['type']=(null!==_0x276488['getAttribute']('type'))+'/'+_0x276488['type'],_0x276488;

}function _0x5efa6a(_0x2059fd){
var _0xf4f987=_0x4f594e['exec'](_0x2059fd['type']);
return _0xf4f987?_0x2059fd['type']=_0xf4f987[0x1]:_0x2059fd['removeAttribute']('type'),_0x2059fd;

}function _0x533af6(_0xc4dbc7,_0x5344ad){
var _0x1c7ec5,_0x1d8ea4,_0x2a6b09,_0x5de4ab,_0x58e151,_0x29d96b;
if(0x1===_0x5344ad['nodeType']){
if(_0x14b923['hasData'](_0xc4dbc7)&&(_0x1c7ec5=_0x14b923['access'](_0xc4dbc7),_0x1d8ea4=_0x14b923['set'](_0x5344ad,_0x1c7ec5),_0x29d96b=_0x1c7ec5['events']))for(_0x2a6b09 in(delete _0x1d8ea4['handle'],_0x1d8ea4['events']={

},_0x29d96b)){
_0x1c7ec5=0x0;
for(_0x1d8ea4=_0x29d96b[_0x2a6b09]['length'];
_0x1c7ec5<_0x1d8ea4;
_0x1c7ec5++)_0x4412d9['event']['add'](_0x5344ad,_0x2a6b09,_0x29d96b[_0x2a6b09][_0x1c7ec5]);

}_0x2c8d13['hasData'](_0xc4dbc7)&&(_0x5de4ab=_0x2c8d13['access'](_0xc4dbc7),_0x58e151=_0x4412d9['extend']({

},_0x5de4ab),_0x2c8d13['set'](_0x5344ad,_0x58e151));

}
}function _0x20fe6f(_0x356248,_0x97ed5d,_0x3985ab,_0x2a9f64){
_0x97ed5d=_0xf1a5f6['apply']([],_0x97ed5d);
var _0x38975d,_0x190f3f,_0x3c840d,_0x15240e,_0x50d089=0x0,_0x4cb6a8=_0x356248['length'],_0x15758f=_0x4cb6a8-0x1,_0x553b69=_0x97ed5d[0x0],_0x59dedc=_0x4412d9['isFunction'](_0x553b69);
if(_0x59dedc||0x1<_0x4cb6a8&&'string'==typeof _0x553b69&&!_0x474750['checkClone']&&_0x4aaff8['test'](_0x553b69))return _0x356248['each'](function(_0x12e6df){
var _0x586be5=_0x356248['eq'](_0x12e6df);
_0x59dedc&&(_0x97ed5d[0x0]=_0x553b69['call'](this,_0x12e6df,_0x586be5['html']()));
_0x20fe6f(_0x586be5,_0x97ed5d,_0x3985ab,_0x2a9f64);

});
if(_0x4cb6a8&&(_0x38975d=_0x595283(_0x97ed5d,_0x356248[0x0]['ownerDocument'],!0x1,_0x356248,_0x2a9f64),_0x190f3f=_0x38975d['firstChild'],0x1===_0x38975d['childNodes']['length']&&(_0x38975d=_0x190f3f),_0x190f3f||_0x2a9f64)){
_0x190f3f=_0x4412d9['map'](_0x44fbe2(_0x38975d,'script'),_0xb640ff);
for(_0x3c840d=_0x190f3f['length'];
_0x50d089<_0x4cb6a8;
_0x50d089++)_0x15240e=_0x38975d,_0x50d089!==_0x15758f&&(_0x15240e=_0x4412d9['clone'](_0x15240e,!0x0,!0x0),_0x3c840d&&_0x4412d9['merge'](_0x190f3f,_0x44fbe2(_0x15240e,'script'))),_0x3985ab['call'](_0x356248[_0x50d089],_0x15240e,_0x50d089);
if(_0x3c840d){
_0x38975d=_0x190f3f[_0x190f3f['length']-0x1]['ownerDocument'];
_0x4412d9['map'](_0x190f3f,_0x5efa6a);
for(_0x50d089=0x0;
_0x50d089<_0x3c840d;
_0x50d089++)_0x15240e=_0x190f3f[_0x50d089],_0x5d10ed['test'](_0x15240e['type']||'')&&!_0x14b923['access'](_0x15240e,'globalEval')&&_0x4412d9['contains'](_0x38975d,_0x15240e)&&(_0x15240e['src']?_0x4412d9['_evalUrl']&&_0x4412d9['_evalUrl'](_0x15240e['src']):_0x5f4ad9(_0x15240e['textContent']['replace'](_0x1db229,''),_0x38975d));

}
}return _0x356248;

}function _0x3778c5(_0x3e1958,_0x4dd7db,_0x31521a){
for(var _0x56985e=_0x4dd7db?_0x4412d9['filter'](_0x4dd7db,_0x3e1958):_0x3e1958,_0x56ea4c=0x0;
null!=(_0x4dd7db=_0x56985e[_0x56ea4c]);
_0x56ea4c++)_0x31521a||0x1!==_0x4dd7db['nodeType']||_0x4412d9['cleanData'](_0x44fbe2(_0x4dd7db)),_0x4dd7db['parentNode']&&(_0x31521a&&_0x4412d9['contains'](_0x4dd7db['ownerDocument'],_0x4dd7db)&&_0x3326d2(_0x44fbe2(_0x4dd7db,'script')),_0x4dd7db['parentNode']['removeChild'](_0x4dd7db));
return _0x3e1958;

}function _0x102f62(_0x1006df,_0x913246,_0x14e841){
var _0x47f260,_0xc90956,_0x4f4a2d,_0x3530ac,_0x40aad6=_0x1006df['style'];
return _0x14e841=_0x14e841||_0x3ef9a3(_0x1006df),_0x14e841&&(_0x3530ac=_0x14e841['getPropertyValue'](_0x913246)||_0x14e841[_0x913246],''!==_0x3530ac||_0x4412d9['contains'](_0x1006df['ownerDocument'],_0x1006df)||(_0x3530ac=_0x4412d9['style'](_0x1006df,_0x913246)),!_0x474750['pixelMarginRight']()&&_0x46926f['test'](_0x3530ac)&&_0x4b92fe['test'](_0x913246)&&(_0x47f260=_0x40aad6['width'],_0xc90956=_0x40aad6['minWidth'],_0x4f4a2d=_0x40aad6['maxWidth'],_0x40aad6['minWidth']=_0x40aad6['maxWidth']=_0x40aad6['width']=_0x3530ac,_0x3530ac=_0x14e841['width'],_0x40aad6['width']=_0x47f260,_0x40aad6['minWidth']=_0xc90956,_0x40aad6['maxWidth']=_0x4f4a2d)),void 0x0!==_0x3530ac?_0x3530ac+'':_0x3530ac;

}function _0x705a67(_0x3491c0,_0x143f27){
return{
'get':function(){
return _0x3491c0()?void delete this['get']:(this['get']=_0x143f27)['apply'](this,arguments);

}
};

}function _0x24bc3a(_0x16b4a6){
var _0x273ab1=_0x4412d9['cssProps'][_0x16b4a6];
if(!_0x273ab1){
var _0x273ab1=_0x4412d9['cssProps'],_0x19c556;
_0x33ef1f:if(_0x19c556=_0x16b4a6,!(_0x19c556 in _0x54ecb7)){
for(var _0x5e9556=_0x19c556[0x0]['toUpperCase']()+_0x19c556['slice'](0x1),_0xe705a5=_0x1fd327['length'];
_0xe705a5--;
)if(_0x19c556=_0x1fd327[_0xe705a5]+_0x5e9556,_0x19c556 in _0x54ecb7)break _0x33ef1f;
_0x19c556=void 0x0;

}_0x273ab1=_0x273ab1[_0x16b4a6]=_0x19c556||_0x16b4a6;

}return _0x273ab1;

}function _0x252819(_0xb0eded,_0x1a43c2,_0x3b5e2a){
return(_0xb0eded=_0x258e7f['exec'](_0x1a43c2))?Math['max'](0x0,_0xb0eded[0x2]-(_0x3b5e2a||0x0))+(_0xb0eded[0x3]||'px'):_0x1a43c2;

}function _0x2f47b3(_0x24eba9,_0x1dcbe1,_0x34c990,_0x12042a,_0x802cff){
var _0x2e11bc=0x0;
for(_0x1dcbe1=_0x34c990===(_0x12042a?'border':'content')?0x4:'width'===_0x1dcbe1?0x1:0x0;
0x4>_0x1dcbe1;
_0x1dcbe1+=0x2)'margin'===_0x34c990&&(_0x2e11bc+=_0x4412d9['css'](_0x24eba9,_0x34c990+_0x474b19[_0x1dcbe1],!0x0,_0x802cff)),_0x12042a?('content'===_0x34c990&&(_0x2e11bc-=_0x4412d9['css'](_0x24eba9,'padding'+_0x474b19[_0x1dcbe1],!0x0,_0x802cff)),'margin'!==_0x34c990&&(_0x2e11bc-=_0x4412d9['css'](_0x24eba9,'border'+_0x474b19[_0x1dcbe1]+'Width',!0x0,_0x802cff))):(_0x2e11bc+=_0x4412d9['css'](_0x24eba9,'padding'+_0x474b19[_0x1dcbe1],!0x0,_0x802cff),'padding'!==_0x34c990&&(_0x2e11bc+=_0x4412d9['css'](_0x24eba9,'border'+_0x474b19[_0x1dcbe1]+'Width',!0x0,_0x802cff)));
return _0x2e11bc;

}function _0x32c0f0(_0xd65bea,_0x11e133,_0x3af190){
var _0x4a1410,_0x29a1cb=_0x3ef9a3(_0xd65bea),_0x42959c=_0x102f62(_0xd65bea,_0x11e133,_0x29a1cb),_0x3e8439='border-box'===_0x4412d9['css'](_0xd65bea,'boxSizing',!0x1,_0x29a1cb);
return _0x46926f['test'](_0x42959c)?_0x42959c:(_0x4a1410=_0x3e8439&&(_0x474750['boxSizingReliable']()||_0x42959c===_0xd65bea['style'][_0x11e133]),'auto'===_0x42959c&&(_0x42959c=_0xd65bea['offset'+_0x11e133[0x0]['toUpperCase']()+_0x11e133['slice'](0x1)]),_0x42959c=parseFloat(_0x42959c)||0x0,_0x42959c+_0x2f47b3(_0xd65bea,_0x11e133,_0x3af190||(_0x3e8439?'border':'content'),_0x4a1410,_0x29a1cb)+'px');

}function _0x5b6b9f(_0x46e423,_0x4c6596,_0x130205,_0x427b47,_0x5929f5){
return new _0x5b6b9f['prototype']['init'](_0x46e423,_0x4c6596,_0x130205,_0x427b47,_0x5929f5);

}function _0x5f1ace(){
_0xe29797&&(!0x1===_0x19a732['hidden']&&_0x1084c9['requestAnimationFrame']?_0x1084c9['requestAnimationFrame'](_0x5f1ace):_0x1084c9['setTimeout'](_0x5f1ace,_0x4412d9['fx']['interval']),_0x4412d9['fx']['tick']());

}function _0x33eb63(){
return _0x1084c9['setTimeout'](function(){
_0x5c8e51=void 0x0;

}),_0x5c8e51=_0x4412d9['now']();

}function _0x1a59cb(_0x233715,_0x579fbc){
var _0x3fdb77,_0x50cff8=0x0,_0x1c1d34={
'height':_0x233715
};
for(_0x579fbc=_0x579fbc?0x1:0x0;
0x4>_0x50cff8;
_0x50cff8+=0x2-_0x579fbc)_0x3fdb77=_0x474b19[_0x50cff8],_0x1c1d34['margin'+_0x3fdb77]=_0x1c1d34['padding'+_0x3fdb77]=_0x233715;
return _0x579fbc&&(_0x1c1d34['opacity']=_0x1c1d34['width']=_0x233715),_0x1c1d34;

}function _0x270e62(_0x2fbf58,_0x425754,_0x4769af){
for(var _0x3de374,_0xf92594=(_0x4dae89['tweeners'][_0x425754]||[])['concat'](_0x4dae89['tweeners']['*']),_0x17b870=0x0,_0x71bdc9=_0xf92594['length'];
_0x17b870<_0x71bdc9;
_0x17b870++)if(_0x3de374=_0xf92594[_0x17b870]['call'](_0x4769af,_0x425754,_0x2fbf58))return _0x3de374;

}function _0x4dae89(_0x4f06b7,_0x62b75a,_0x40b9c2){
var _0xc9e03e,_0x3f1ff6,_0x1d1c98=0x0,_0x30533f=_0x4dae89['prefilters']['length'],_0x441e40=_0x4412d9['Deferred']()['always'](function(){
delete _0x24906a['elem'];

}),_0x24906a=function(){
if(_0x3f1ff6)return!0x1;
for(var _0x3e97f0=_0x5c8e51||_0x33eb63(),_0x3e97f0=Math['max'](0x0,_0xeef35e['startTime']+_0xeef35e['duration']-_0x3e97f0),_0x53579a=0x1-(_0x3e97f0/_0xeef35e['duration']||0x0),_0x48cfa4=0x0,_0x59aaaa=_0xeef35e['tweens']['length'];
_0x48cfa4<_0x59aaaa;
_0x48cfa4++)_0xeef35e['tweens'][_0x48cfa4]['run'](_0x53579a);
return _0x441e40['notifyWith'](_0x4f06b7,[_0xeef35e,_0x53579a,_0x3e97f0]),0x1>_0x53579a&&_0x59aaaa?_0x3e97f0:(_0x59aaaa||_0x441e40['notifyWith'](_0x4f06b7,[_0xeef35e,0x1,0x0]),_0x441e40['resolveWith'](_0x4f06b7,[_0xeef35e]),!0x1);

},_0xeef35e=_0x441e40['promise']({
'elem':_0x4f06b7,'props':_0x4412d9['extend']({

},_0x62b75a),'opts':_0x4412d9['extend'](!0x0,{
'specialEasing':{

},'easing':_0x4412d9['easing']['_default']
},_0x40b9c2),'originalProperties':_0x62b75a,'originalOptions':_0x40b9c2,'startTime':_0x5c8e51||_0x33eb63(),'duration':_0x40b9c2['duration'],'tweens':[],'createTween':function(_0x396b18,_0x1c9178){
var _0x52e7bb=_0x4412d9['Tween'](_0x4f06b7,_0xeef35e['opts'],_0x396b18,_0x1c9178,_0xeef35e['opts']['specialEasing'][_0x396b18]||_0xeef35e['opts']['easing']);
return _0xeef35e['tweens']['push'](_0x52e7bb),_0x52e7bb;

},'stop':function(_0x413f80){
var _0x9e52b4=0x0,_0x4b1f93=_0x413f80?_0xeef35e['tweens']['length']:0x0;
if(_0x3f1ff6)return this;
for(_0x3f1ff6=!0x0;
_0x9e52b4<_0x4b1f93;
_0x9e52b4++)_0xeef35e['tweens'][_0x9e52b4]['run'](0x1);
return _0x413f80?(_0x441e40['notifyWith'](_0x4f06b7,[_0xeef35e,0x1,0x0]),_0x441e40['resolveWith'](_0x4f06b7,[_0xeef35e,_0x413f80])):_0x441e40['rejectWith'](_0x4f06b7,[_0xeef35e,_0x413f80]),this;

}
});
_0x62b75a=_0xeef35e['props'];
_0x40b9c2=_0xeef35e['opts']['specialEasing'];
var _0x3527ae,_0x5bc106,_0x18e006,_0x157ef5;
for(_0xc9e03e in _0x62b75a)if(_0x3527ae=_0x4412d9['camelCase'](_0xc9e03e),_0x5bc106=_0x40b9c2[_0x3527ae],_0x18e006=_0x62b75a[_0xc9e03e],Array['isArray'](_0x18e006)&&(_0x5bc106=_0x18e006[0x1],_0x18e006=_0x62b75a[_0xc9e03e]=_0x18e006[0x0]),_0xc9e03e!==_0x3527ae&&(_0x62b75a[_0x3527ae]=_0x18e006,delete _0x62b75a[_0xc9e03e]),_0x157ef5=_0x4412d9['cssHooks'][_0x3527ae],_0x157ef5&&'expand'in _0x157ef5)for(_0xc9e03e in(_0x18e006=_0x157ef5['expand'](_0x18e006),delete _0x62b75a[_0x3527ae],_0x18e006))_0xc9e03e in _0x62b75a||(_0x62b75a[_0xc9e03e]=_0x18e006[_0xc9e03e],_0x40b9c2[_0xc9e03e]=_0x5bc106);
else _0x40b9c2[_0x3527ae]=_0x5bc106;
for(;
_0x1d1c98<_0x30533f;
_0x1d1c98++)if(_0xc9e03e=_0x4dae89['prefilters'][_0x1d1c98]['call'](_0xeef35e,_0x4f06b7,_0x62b75a,_0xeef35e['opts']))return _0x4412d9['isFunction'](_0xc9e03e['stop'])&&(_0x4412d9['_queueHooks'](_0xeef35e['elem'],_0xeef35e['opts']['queue'])['stop']=_0x4412d9['proxy'](_0xc9e03e['stop'],_0xc9e03e)),_0xc9e03e;
return _0x4412d9['map'](_0x62b75a,_0x270e62,_0xeef35e),_0x4412d9['isFunction'](_0xeef35e['opts']['start'])&&_0xeef35e['opts']['start']['call'](_0x4f06b7,_0xeef35e),_0xeef35e['progress'](_0xeef35e['opts']['progress'])['done'](_0xeef35e['opts']['done'],_0xeef35e['opts']['complete'])['fail'](_0xeef35e['opts']['fail'])['always'](_0xeef35e['opts']['always']),_0x4412d9['fx']['timer'](_0x4412d9['extend'](_0x24906a,{
'elem':_0x4f06b7,'anim':_0xeef35e,'queue':_0xeef35e['opts']['queue']
})),_0xeef35e;

}function _0x34cc5a(_0xfc5255){
return(_0xfc5255['match'](_0x5940ff)||[])['join']('\x20');

}function _0x5d8691(_0x56c84a){
return _0x56c84a['getAttribute']&&_0x56c84a['getAttribute']('class')||'';

}function _0x166114(_0x641582,_0x50cd65,_0x503574,_0x1c4949){
var _0x2ad9a5;
if(Array['isArray'](_0x50cd65))_0x4412d9['each'](_0x50cd65,function(_0x461486,_0x345eed){
_0x503574||_0x230935['test'](_0x641582)?_0x1c4949(_0x641582,_0x345eed):_0x166114(_0x641582+'['+('object'==typeof _0x345eed&&null!=_0x345eed?_0x461486:'')+']',_0x345eed,_0x503574,_0x1c4949);

});
else if(_0x503574||'object'!==_0x4412d9['type'](_0x50cd65))_0x1c4949(_0x641582,_0x50cd65);
else for(_0x2ad9a5 in _0x50cd65)_0x166114(_0x641582+'['+_0x2ad9a5+']',_0x50cd65[_0x2ad9a5],_0x503574,_0x1c4949);

}function _0x65f09a(_0xa14932){
return function(_0x414e2e,_0x31f899){
'string'!=typeof _0x414e2e&&(_0x31f899=_0x414e2e,_0x414e2e='*');
var _0x2c5fe7,_0x1b89a2=0x0,_0xcec28b=_0x414e2e['toLowerCase']()['match'](_0x5940ff)||[];
if(_0x4412d9['isFunction'](_0x31f899))for(;
_0x2c5fe7=_0xcec28b[_0x1b89a2++];
)'+'===_0x2c5fe7[0x0]?(_0x2c5fe7=_0x2c5fe7['slice'](0x1)||'*',(_0xa14932[_0x2c5fe7]=_0xa14932[_0x2c5fe7]||[])['unshift'](_0x31f899)):(_0xa14932[_0x2c5fe7]=_0xa14932[_0x2c5fe7]||[])['push'](_0x31f899);

};

}function _0x696040(_0x54f2b3,_0x4d48a5,_0x28b876,_0x4d09f4){
function _0xa07bca(_0x235c27){
var _0x3c446d;
return _0x56336d[_0x235c27]=!0x0,_0x4412d9['each'](_0x54f2b3[_0x235c27]||[],function(_0x43a511,_0x7add74){
var _0x20bf0d=_0x7add74(_0x4d48a5,_0x28b876,_0x4d09f4);
return'string'!=typeof _0x20bf0d||_0x4f9002||_0x56336d[_0x20bf0d]?_0x4f9002?!(_0x3c446d=_0x20bf0d):void 0x0:(_0x4d48a5['dataTypes']['unshift'](_0x20bf0d),_0xa07bca(_0x20bf0d),!0x1);

}),_0x3c446d;

}var _0x56336d={

},_0x4f9002=_0x54f2b3===_0x422e47;
return _0xa07bca(_0x4d48a5['dataTypes'][0x0])||!_0x56336d['*']&&_0xa07bca('*');

}function _0x512f56(_0x50d546,_0x53581a){
var _0x24d4e2,_0x36ed91,_0x21cd84=_0x4412d9['ajaxSettings']['flatOptions']||{

};
for(_0x24d4e2 in _0x53581a)void 0x0!==_0x53581a[_0x24d4e2]&&((_0x21cd84[_0x24d4e2]?_0x50d546:_0x36ed91||(_0x36ed91={

}))[_0x24d4e2]=_0x53581a[_0x24d4e2]);
return _0x36ed91&&_0x4412d9['extend'](!0x0,_0x50d546,_0x36ed91),_0x50d546;

}var _0x5aebf2=[],_0x19a732=_0x1084c9['document'],_0x5a6aea=Object['getPrototypeOf'],_0x1db5de=_0x5aebf2['slice'],_0xf1a5f6=_0x5aebf2['concat'],_0x512740=_0x5aebf2['push'],_0x278ce3=_0x5aebf2['indexOf'],_0x2ca9f4={

},_0x55c71c=_0x2ca9f4['toString'],_0x32611f=_0x2ca9f4['hasOwnProperty'],_0x181035=_0x32611f['toString'],_0x1b0bb8=_0x181035['call'](Object),_0x474750={

},_0x4412d9=function(_0x58c317,_0x296b0b){
return new _0x4412d9['fn']['init'](_0x58c317,_0x296b0b);

},_0x1a481d=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x8594f5=/^-ms-/,_0x3e5c58=/-([a-z])/g,_0x5b0524=function(_0x3e5527,_0x4c4aa7){
return _0x4c4aa7['toUpperCase']();

};
_0x4412d9['fn']=_0x4412d9['prototype']={
'jquery':'3.2.1','constructor':_0x4412d9,'length':0x0,'toArray':function(){
return _0x1db5de['call'](this);

},'get':function(_0x3eac93){
return null==_0x3eac93?_0x1db5de['call'](this):0x0>_0x3eac93?this[_0x3eac93+this['length']]:this[_0x3eac93];

},'pushStack':function(_0x418b84){
_0x418b84=_0x4412d9['merge'](this['constructor'](),_0x418b84);
return _0x418b84['prevObject']=this,_0x418b84;

},'each':function(_0x39a167){
return _0x4412d9['each'](this,_0x39a167);

},'map':function(_0x5664e5){
return this['pushStack'](_0x4412d9['map'](this,function(_0x308a00,_0x47778c){
return _0x5664e5['call'](_0x308a00,_0x47778c,_0x308a00);

}));

},'slice':function(){
return this['pushStack'](_0x1db5de['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x39c32d){
var _0x43c4ac=this['length'];
_0x39c32d=+_0x39c32d+(0x0>_0x39c32d?_0x43c4ac:0x0);
return this['pushStack'](0x0<=_0x39c32d&&_0x39c32d<_0x43c4ac?[this[_0x39c32d]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x512740,'sort':_0x5aebf2['sort'],'splice':_0x5aebf2['splice']
};
_0x4412d9['extend']=_0x4412d9['fn']['extend']=function(){
var _0x5a86c6,_0x4a22b8,_0x4bd7cc,_0x12786b,_0x2fba64,_0xe87222,_0x1e05d3=arguments[0x0]||{

},_0x3c2db2=0x1,_0x1826a4=arguments['length'],_0x331a5b=!0x1;
'boolean'==typeof _0x1e05d3&&(_0x331a5b=_0x1e05d3,_0x1e05d3=arguments[_0x3c2db2]||{

},_0x3c2db2++);
'object'==typeof _0x1e05d3||_0x4412d9['isFunction'](_0x1e05d3)||(_0x1e05d3={

});
for(_0x3c2db2===_0x1826a4&&(_0x1e05d3=this,_0x3c2db2--);
_0x3c2db2<_0x1826a4;
_0x3c2db2++)if(null!=(_0x5a86c6=arguments[_0x3c2db2]))for(_0x4a22b8 in _0x5a86c6)_0x4bd7cc=_0x1e05d3[_0x4a22b8],_0x12786b=_0x5a86c6[_0x4a22b8],_0x1e05d3!==_0x12786b&&(_0x331a5b&&_0x12786b&&(_0x4412d9['isPlainObject'](_0x12786b)||(_0x2fba64=Array['isArray'](_0x12786b)))?(_0x2fba64?(_0x2fba64=!0x1,_0xe87222=_0x4bd7cc&&Array['isArray'](_0x4bd7cc)?_0x4bd7cc:[]):_0xe87222=_0x4bd7cc&&_0x4412d9['isPlainObject'](_0x4bd7cc)?_0x4bd7cc:{

},_0x1e05d3[_0x4a22b8]=_0x4412d9['extend'](_0x331a5b,_0xe87222,_0x12786b)):void 0x0!==_0x12786b&&(_0x1e05d3[_0x4a22b8]=_0x12786b));
return _0x1e05d3;

};
_0x4412d9['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x5bb14c){
throw Error(_0x5bb14c);

},'noop':function(){

},'isFunction':function(_0x37c05e){
return'function'===_0x4412d9['type'](_0x37c05e);

},'isWindow':function(_0x5771ac){
return null!=_0x5771ac&&_0x5771ac===_0x5771ac['window'];

},'isNumeric':function(_0x571e8a){
var _0x5c8fa6=_0x4412d9['type'](_0x571e8a);
return('number'===_0x5c8fa6||'string'===_0x5c8fa6)&&!isNaN(_0x571e8a-parseFloat(_0x571e8a));

},'isPlainObject':function(_0xe9e0e9){
var _0x4d140e,_0x8c62f3;
return!(!_0xe9e0e9||'[object\x20Object]'!==_0x55c71c['call'](_0xe9e0e9))&&(!(_0x4d140e=_0x5a6aea(_0xe9e0e9))||(_0x8c62f3=_0x32611f['call'](_0x4d140e,'constructor')&&_0x4d140e['constructor'],'function'==typeof _0x8c62f3&&_0x181035['call'](_0x8c62f3)===_0x1b0bb8));

},'isEmptyObject':function(_0x363436){
for(var _0x339779 in _0x363436)return!0x1;
return!0x0;

},'type':function(_0x13e67f){
return null==_0x13e67f?_0x13e67f+'':'object'==typeof _0x13e67f||'function'==typeof _0x13e67f?_0x2ca9f4[_0x55c71c['call'](_0x13e67f)]||'object':typeof _0x13e67f;

},'globalEval':function(_0x32c31c){
_0x5f4ad9(_0x32c31c);

},'camelCase':function(_0x3f09f1){
return _0x3f09f1['replace'](_0x8594f5,'ms-')['replace'](_0x3e5c58,_0x5b0524);

},'each':function(_0xec9194,_0x2dd8fa){
var _0x5c3c8a,_0x482823=0x0;
if(_0x208ade(_0xec9194))for(_0x5c3c8a=_0xec9194['length'];
_0x482823<_0x5c3c8a&&!0x1!==_0x2dd8fa['call'](_0xec9194[_0x482823],_0x482823,_0xec9194[_0x482823]);
_0x482823++);
else for(_0x482823 in _0xec9194)if(!0x1===_0x2dd8fa['call'](_0xec9194[_0x482823],_0x482823,_0xec9194[_0x482823]))break;
return _0xec9194;

},'trim':function(_0x47998f){
return null==_0x47998f?'':(_0x47998f+'')['replace'](_0x1a481d,'');

},'makeArray':function(_0x556063,_0x10acd9){
var _0x51c899=_0x10acd9||[];
return null!=_0x556063&&(_0x208ade(Object(_0x556063))?_0x4412d9['merge'](_0x51c899,'string'==typeof _0x556063?[_0x556063]:_0x556063):_0x512740['call'](_0x51c899,_0x556063)),_0x51c899;

},'inArray':function(_0x1f3491,_0x1822c1,_0x2407c8){
return null==_0x1822c1?-0x1:_0x278ce3['call'](_0x1822c1,_0x1f3491,_0x2407c8);

},'merge':function(_0x580616,_0x29bb1b){
for(var _0x264327=+_0x29bb1b['length'],_0x331007=0x0,_0x56e7c4=_0x580616['length'];
_0x331007<_0x264327;
_0x331007++)_0x580616[_0x56e7c4++]=_0x29bb1b[_0x331007];
return _0x580616['length']=_0x56e7c4,_0x580616;

},'grep':function(_0x506520,_0x42732f,_0x4979ad){
for(var _0x5dfe7a=[],_0x18c744=0x0,_0xaf725f=_0x506520['length'],_0x3567b6=!_0x4979ad;
_0x18c744<_0xaf725f;
_0x18c744++)_0x4979ad=!_0x42732f(_0x506520[_0x18c744],_0x18c744),_0x4979ad!==_0x3567b6&&_0x5dfe7a['push'](_0x506520[_0x18c744]);
return _0x5dfe7a;

},'map':function(_0x3f6f8a,_0x1616ed,_0x5d523e){
var _0xf3f83e,_0x1a897f,_0x4debdc=0x0,_0x14d6b6=[];
if(_0x208ade(_0x3f6f8a))for(_0xf3f83e=_0x3f6f8a['length'];
_0x4debdc<_0xf3f83e;
_0x4debdc++)_0x1a897f=_0x1616ed(_0x3f6f8a[_0x4debdc],_0x4debdc,_0x5d523e),null!=_0x1a897f&&_0x14d6b6['push'](_0x1a897f);
else for(_0x4debdc in _0x3f6f8a)_0x1a897f=_0x1616ed(_0x3f6f8a[_0x4debdc],_0x4debdc,_0x5d523e),null!=_0x1a897f&&_0x14d6b6['push'](_0x1a897f);
return _0xf1a5f6['apply']([],_0x14d6b6);

},'guid':0x1,'proxy':function(_0x3fcd06,_0x163d59){
var _0x182005,_0x361aa0,_0x29c3e1;
if('string'==typeof _0x163d59&&(_0x182005=_0x3fcd06[_0x163d59],_0x163d59=_0x3fcd06,_0x3fcd06=_0x182005),_0x4412d9['isFunction'](_0x3fcd06))return _0x361aa0=_0x1db5de['call'](arguments,0x2),_0x29c3e1=function(){
return _0x3fcd06['apply'](_0x163d59||this,_0x361aa0['concat'](_0x1db5de['call'](arguments)));

},_0x29c3e1['guid']=_0x3fcd06['guid']=_0x3fcd06['guid']||_0x4412d9['guid']++,_0x29c3e1;

},'now':Date['now'],'support':_0x474750
});
'function'==typeof Symbol&&(_0x4412d9['fn'][Symbol['iterator']]=_0x5aebf2[Symbol['iterator']]);
_0x4412d9['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x42011d,_0x4d6b2b){
_0x2ca9f4['[object\x20'+_0x4d6b2b+']']=_0x4d6b2b['toLowerCase']();

});
var _0x63fa82,_0x2866a1=_0x1084c9,_0x54db2a=function(_0x5e2d4d,_0x130488,_0x6554de,_0x39cf43){
var _0x5115e1,_0x4a0c5a,_0x5361cc,_0x37f951,_0x451005,_0x5bd7fd=_0x130488&&_0x130488['ownerDocument'],_0x4be6c2=_0x130488?_0x130488['nodeType']:0x9;
if(_0x6554de=_0x6554de||[],'string'!=typeof _0x5e2d4d||!_0x5e2d4d||0x1!==_0x4be6c2&&0x9!==_0x4be6c2&&0xb!==_0x4be6c2)return _0x6554de;
if(!_0x39cf43&&((_0x130488?_0x130488['ownerDocument']||_0x130488:_0x28889b)!==_0x21c345&&_0x3c3b41(_0x130488),_0x130488=_0x130488||_0x21c345,_0x5d5491)){
if(0xb!==_0x4be6c2&&(_0x37f951=_0x595674['exec'](_0x5e2d4d)))if(_0x5115e1=_0x37f951[0x1])if(0x9===_0x4be6c2){
if(!(_0x4a0c5a=_0x130488['getElementById'](_0x5115e1)))return _0x6554de;
if(_0x4a0c5a['id']===_0x5115e1)return _0x6554de['push'](_0x4a0c5a),_0x6554de;

}else{
if(_0x5bd7fd&&(_0x4a0c5a=_0x5bd7fd['getElementById'](_0x5115e1))&&_0x2999f6(_0x130488,_0x4a0c5a)&&_0x4a0c5a['id']===_0x5115e1)return _0x6554de['push'](_0x4a0c5a),_0x6554de;

}else{
if(_0x37f951[0x2])return _0x1ea8e1['apply'](_0x6554de,_0x130488['getElementsByTagName'](_0x5e2d4d)),_0x6554de;
if((_0x5115e1=_0x37f951[0x3])&&_0x25eabb['getElementsByClassName']&&_0x130488['getElementsByClassName'])return _0x1ea8e1['apply'](_0x6554de,_0x130488['getElementsByClassName'](_0x5115e1)),_0x6554de;

}if(_0x25eabb['qsa']&&!_0x3e4c4e[_0x5e2d4d+'\x20']&&(!_0x70b1be||!_0x70b1be['test'](_0x5e2d4d))){
if(0x1!==_0x4be6c2)_0x5bd7fd=_0x130488,_0x451005=_0x5e2d4d;
else if('object'!==_0x130488['nodeName']['toLowerCase']()){
(_0x5361cc=_0x130488['getAttribute']('id'))?_0x5361cc=_0x5361cc['replace'](_0x363b63,_0x3e71df):_0x130488['setAttribute']('id',_0x5361cc=_0x29c5bd);
_0x4a0c5a=_0x1d9cf2(_0x5e2d4d);
for(_0x5115e1=_0x4a0c5a['length'];
_0x5115e1--;
)_0x4a0c5a[_0x5115e1]='#'+_0x5361cc+'\x20'+_0x481760(_0x4a0c5a[_0x5115e1]);
_0x451005=_0x4a0c5a['join'](',');
_0x5bd7fd=_0x4d6210['test'](_0x5e2d4d)&&_0x1ce777(_0x130488['parentNode'])||_0x130488;

}if(_0x451005)try{
return _0x1ea8e1['apply'](_0x6554de,_0x5bd7fd['querySelectorAll'](_0x451005)),_0x6554de;

}catch(_0x5d14c9){

}finally{
_0x5361cc===_0x29c5bd&&_0x130488['removeAttribute']('id');

}
}
}return _0x2adc3f(_0x5e2d4d['replace'](_0x11419a,'$1'),_0x130488,_0x6554de,_0x39cf43);

},_0x5d1274=function(){
function _0x49566a(_0x3708bf,_0x35a877){
return _0xda4427['push'](_0x3708bf+'\x20')>_0x30110a['cacheLength']&&delete _0x49566a[_0xda4427['shift']()],_0x49566a[_0x3708bf+'\x20']=_0x35a877;

}var _0xda4427=[];
return _0x49566a;

},_0x368e5c=function(_0x5e46b7){
return _0x5e46b7[_0x29c5bd]=!0x0,_0x5e46b7;

},_0x2f6108=function(_0x48470c){
var _0x233fbd=_0x21c345['createElement']('fieldset');
try{
return!!_0x48470c(_0x233fbd);

}catch(_0x411038){
return!0x1;

}finally{
_0x233fbd['parentNode']&&_0x233fbd['parentNode']['removeChild'](_0x233fbd);

}
},_0x27c30a=function(_0x46f04a,_0x53e4a9){
for(var _0x18e7e6=_0x46f04a['split']('|'),_0x4da943=_0x18e7e6['length'];
_0x4da943--;
)_0x30110a['attrHandle'][_0x18e7e6[_0x4da943]]=_0x53e4a9;

},_0x134522=function(_0x5502f4,_0x29d60f){
var _0x12702c=_0x29d60f&&_0x5502f4,_0x279661=_0x12702c&&0x1===_0x5502f4['nodeType']&&0x1===_0x29d60f['nodeType']&&_0x5502f4['sourceIndex']-_0x29d60f['sourceIndex'];
if(_0x279661)return _0x279661;
if(_0x12702c)for(;
_0x12702c=_0x12702c['nextSibling'];
)if(_0x12702c===_0x29d60f)return-0x1;
return _0x5502f4?0x1:-0x1;

},_0x5c8d20=function(_0x3eed52){
return function(_0x3dc579){
return'input'===_0x3dc579['nodeName']['toLowerCase']()&&_0x3dc579['type']===_0x3eed52;

};

},_0x597661=function(_0x5edab8){
return function(_0x24e6c9){
var _0x127d55=_0x24e6c9['nodeName']['toLowerCase']();
return('input'===_0x127d55||'button'===_0x127d55)&&_0x24e6c9['type']===_0x5edab8;

};

},_0x4d5995=function(_0x5f41a7){
return function(_0x228010){
return'form'in _0x228010?_0x228010['parentNode']&&!0x1===_0x228010['disabled']?'label'in _0x228010?'label'in _0x228010['parentNode']?_0x228010['parentNode']['disabled']===_0x5f41a7:_0x228010['disabled']===_0x5f41a7:_0x228010['isDisabled']===_0x5f41a7||_0x228010['isDisabled']!==!_0x5f41a7&&_0x2bf7da(_0x228010)===_0x5f41a7:_0x228010['disabled']===_0x5f41a7:'label'in _0x228010&&_0x228010['disabled']===_0x5f41a7;

};

},_0xbffa3e=function(_0xeb472c){
return _0x368e5c(function(_0x400d02){
return _0x400d02=+_0x400d02,_0x368e5c(function(_0x19702e,_0x5453ba){
for(var _0xa9af68,_0x3a0b0b=_0xeb472c([],_0x19702e['length'],_0x400d02),_0x1f4d99=_0x3a0b0b['length'];
_0x1f4d99--;
)_0x19702e[_0xa9af68=_0x3a0b0b[_0x1f4d99]]&&(_0x19702e[_0xa9af68]=!(_0x5453ba[_0xa9af68]=_0x19702e[_0xa9af68]));

});

});

},_0x1ce777=function(_0x4c9a43){
return _0x4c9a43&&'undefined'!=typeof _0x4c9a43['getElementsByTagName']&&_0x4c9a43;

},_0x56ea79=function(){

},_0x481760=function(_0x1a4682){
for(var _0x4372ef=0x0,_0x3f9495=_0x1a4682['length'],_0x42f733='';
_0x4372ef<_0x3f9495;
_0x4372ef++)_0x42f733+=_0x1a4682[_0x4372ef]['value'];
return _0x42f733;

},_0x5234e6=function(_0x23b914,_0x39db2a,_0x39afc9){
var _0x43407d=_0x39db2a['dir'],_0x2abe29=_0x39db2a['next'],_0x438bd7=_0x2abe29||_0x43407d,_0x33de02=_0x39afc9&&'parentNode'===_0x438bd7,_0x1147e5=_0x3c5485++;
return _0x39db2a['first']?function(_0x56d038,_0x52e6b2,_0x292cbb){
for(;
_0x56d038=_0x56d038[_0x43407d];
)if(0x1===_0x56d038['nodeType']||_0x33de02)return _0x23b914(_0x56d038,_0x52e6b2,_0x292cbb);
return!0x1;

}:function(_0x19862f,_0x12a9f1,_0x4a4ab8){
var _0x5d95e1,_0x3496e0,_0x5cbe07,_0x1e56a6=[_0x47029d,_0x1147e5];
if(_0x4a4ab8)for(;
_0x19862f=_0x19862f[_0x43407d];
){
if((0x1===_0x19862f['nodeType']||_0x33de02)&&_0x23b914(_0x19862f,_0x12a9f1,_0x4a4ab8))return!0x0;

}else for(;
_0x19862f=_0x19862f[_0x43407d];
)if(0x1===_0x19862f['nodeType']||_0x33de02)if(_0x5cbe07=_0x19862f[_0x29c5bd]||(_0x19862f[_0x29c5bd]={

}),_0x3496e0=_0x5cbe07[_0x19862f['uniqueID']]||(_0x5cbe07[_0x19862f['uniqueID']]={

}),_0x2abe29&&_0x2abe29===_0x19862f['nodeName']['toLowerCase']())_0x19862f=_0x19862f[_0x43407d]||_0x19862f;
else{
if((_0x5d95e1=_0x3496e0[_0x438bd7])&&_0x5d95e1[0x0]===_0x47029d&&_0x5d95e1[0x1]===_0x1147e5)return _0x1e56a6[0x2]=_0x5d95e1[0x2];
if(_0x3496e0[_0x438bd7]=_0x1e56a6,_0x1e56a6[0x2]=_0x23b914(_0x19862f,_0x12a9f1,_0x4a4ab8))return!0x0;

}return!0x1;

};

},_0x2dc729=function(_0xc24de1){
return 0x1<_0xc24de1['length']?function(_0x4cb094,_0x4a2100,_0x34e702){
for(var _0x21590b=_0xc24de1['length'];
_0x21590b--;
)if(!_0xc24de1[_0x21590b](_0x4cb094,_0x4a2100,_0x34e702))return!0x1;
return!0x0;

}:_0xc24de1[0x0];

},_0x512cbb=function(_0x27ca1c,_0x35a900,_0x30c15c,_0x376652,_0x8526bb){
for(var _0x1e65c2,_0x135f4e=[],_0x52b4e1=0x0,_0x76a0bb=_0x27ca1c['length'],_0x19c78c=null!=_0x35a900;
_0x52b4e1<_0x76a0bb;
_0x52b4e1++)(_0x1e65c2=_0x27ca1c[_0x52b4e1])&&(_0x30c15c&&!_0x30c15c(_0x1e65c2,_0x376652,_0x8526bb)||(_0x135f4e['push'](_0x1e65c2),_0x19c78c&&_0x35a900['push'](_0x52b4e1)));
return _0x135f4e;

},_0x3d676a=function(_0x30f8ec,_0x4dae5b,_0x5e75a5,_0x56fe55,_0x2a9922,_0x17868c){
return _0x56fe55&&!_0x56fe55[_0x29c5bd]&&(_0x56fe55=_0x3d676a(_0x56fe55)),_0x2a9922&&!_0x2a9922[_0x29c5bd]&&(_0x2a9922=_0x3d676a(_0x2a9922,_0x17868c)),_0x368e5c(function(_0x1d7ce2,_0x4405fd,_0x246afc,_0x1198cc){
var _0x4a3379,_0x4162f2,_0x6482c1=[],_0x4ffa6c=[],_0x248f36=_0x4405fd['length'],_0x315f3b;
if(!(_0x315f3b=_0x1d7ce2)){
_0x315f3b=_0x4dae5b||'*';
for(var _0x466e20=_0x246afc['nodeType']?[_0x246afc]:_0x246afc,_0x1b58c6=[],_0x3e06ab=0x0,_0x6043db=_0x466e20['length'];
_0x3e06ab<_0x6043db;
_0x3e06ab++)_0x54db2a(_0x315f3b,_0x466e20[_0x3e06ab],_0x1b58c6);
_0x315f3b=_0x1b58c6;

}_0x315f3b=!_0x30f8ec||!_0x1d7ce2&&_0x4dae5b?_0x315f3b:_0x512cbb(_0x315f3b,_0x6482c1,_0x30f8ec,_0x246afc,_0x1198cc);
_0x466e20=_0x5e75a5?_0x2a9922||(_0x1d7ce2?_0x30f8ec:_0x248f36||_0x56fe55)?[]:_0x4405fd:_0x315f3b;
if(_0x5e75a5&&_0x5e75a5(_0x315f3b,_0x466e20,_0x246afc,_0x1198cc),_0x56fe55){
_0x4a3379=_0x512cbb(_0x466e20,_0x4ffa6c);
_0x56fe55(_0x4a3379,[],_0x246afc,_0x1198cc);
for(_0x246afc=_0x4a3379['length'];
_0x246afc--;
)(_0x4162f2=_0x4a3379[_0x246afc])&&(_0x466e20[_0x4ffa6c[_0x246afc]]=!(_0x315f3b[_0x4ffa6c[_0x246afc]]=_0x4162f2));

}if(_0x1d7ce2){
if(_0x2a9922||_0x30f8ec){
if(_0x2a9922){
_0x4a3379=[];
for(_0x246afc=_0x466e20['length'];
_0x246afc--;
)(_0x4162f2=_0x466e20[_0x246afc])&&_0x4a3379['push'](_0x315f3b[_0x246afc]=_0x4162f2);
_0x2a9922(null,_0x466e20=[],_0x4a3379,_0x1198cc);

}for(_0x246afc=_0x466e20['length'];
_0x246afc--;
)(_0x4162f2=_0x466e20[_0x246afc])&&-0x1<(_0x4a3379=_0x2a9922?_0x3c2d92(_0x1d7ce2,_0x4162f2):_0x6482c1[_0x246afc])&&(_0x1d7ce2[_0x4a3379]=!(_0x4405fd[_0x4a3379]=_0x4162f2));

}
}else _0x466e20=_0x512cbb(_0x466e20===_0x4405fd?_0x466e20['splice'](_0x248f36,_0x466e20['length']):_0x466e20),_0x2a9922?_0x2a9922(null,_0x4405fd,_0x466e20,_0x1198cc):_0x1ea8e1['apply'](_0x4405fd,_0x466e20);

});

},_0xb289a3=function(_0x4c7c74){
var _0x3ce87e,_0x591467,_0x22bbdb,_0x3de74d=_0x4c7c74['length'],_0x30f652=_0x30110a['relative'][_0x4c7c74[0x0]['type']];
_0x591467=_0x30f652||_0x30110a['relative']['\x20'];
for(var _0x1df90c=_0x30f652?0x1:0x0,_0x5c2e57=_0x5234e6(function(_0x42892d){
return _0x42892d===_0x3ce87e;

},_0x591467,!0x0),_0x3b72c0=_0x5234e6(function(_0xe70249){
return-0x1<_0x3c2d92(_0x3ce87e,_0xe70249);

},_0x591467,!0x0),_0x48ee33=[function(_0x1aae9b,_0x5c6bac,_0x2d0ab7){
_0x1aae9b=!_0x30f652&&(_0x2d0ab7||_0x5c6bac!==_0x4c431c)||((_0x3ce87e=_0x5c6bac)['nodeType']?_0x5c2e57(_0x1aae9b,_0x5c6bac,_0x2d0ab7):_0x3b72c0(_0x1aae9b,_0x5c6bac,_0x2d0ab7));
return _0x3ce87e=null,_0x1aae9b;

}];
_0x1df90c<_0x3de74d;
_0x1df90c++)if(_0x591467=_0x30110a['relative'][_0x4c7c74[_0x1df90c]['type']])_0x48ee33=[_0x5234e6(_0x2dc729(_0x48ee33),_0x591467)];
else{
if(_0x591467=_0x30110a['filter'][_0x4c7c74[_0x1df90c]['type']]['apply'](null,_0x4c7c74[_0x1df90c]['matches']),_0x591467[_0x29c5bd]){
for(_0x22bbdb=++_0x1df90c;
_0x22bbdb<_0x3de74d&&!_0x30110a['relative'][_0x4c7c74[_0x22bbdb]['type']];
_0x22bbdb++);
return _0x3d676a(0x1<_0x1df90c&&_0x2dc729(_0x48ee33),0x1<_0x1df90c&&_0x481760(_0x4c7c74['slice'](0x0,_0x1df90c-0x1)['concat']({
'value':'\x20'===_0x4c7c74[_0x1df90c-0x2]['type']?'*':''
}))['replace'](_0x11419a,'$1'),_0x591467,_0x1df90c<_0x22bbdb&&_0xb289a3(_0x4c7c74['slice'](_0x1df90c,_0x22bbdb)),_0x22bbdb<_0x3de74d&&_0xb289a3(_0x4c7c74=_0x4c7c74['slice'](_0x22bbdb)),_0x22bbdb<_0x3de74d&&_0x481760(_0x4c7c74));

}_0x48ee33['push'](_0x591467);

}return _0x2dc729(_0x48ee33);

},_0xe4e695,_0x25eabb,_0x30110a,_0x45b205,_0x31091d,_0x1d9cf2,_0x45da3b,_0x2adc3f,_0x4c431c,_0x5d215c,_0x4971eb,_0x3c3b41,_0x21c345,_0x121886,_0x5d5491,_0x70b1be,_0x38b768,_0x1ea970,_0x2999f6,_0x29c5bd='sizzle'+0x1*new Date(),_0x28889b=_0x2866a1['document'],_0x47029d=0x0,_0x3c5485=0x0,_0xd2259c=_0x5d1274(),_0x36f6a0=_0x5d1274(),_0x3e4c4e=_0x5d1274(),_0x155e7c=function(_0x5ddafb,_0x45bd07){
return _0x5ddafb===_0x45bd07&&(_0x4971eb=!0x0),0x0;

},_0x131e80={

}['hasOwnProperty'],_0x413733=[],_0x2ea0a6=_0x413733['pop'],_0x817f53=_0x413733['push'],_0x1ea8e1=_0x413733['push'],_0x1d4c2d=_0x413733['slice'],_0x3c2d92=function(_0x43e25c,_0x5ea952){
for(var _0x367e33=0x0,_0x477071=_0x43e25c['length'];
_0x367e33<_0x477071;
_0x367e33++)if(_0x43e25c[_0x367e33]===_0x5ea952)return _0x367e33;
return-0x1;

},_0xf10ae7=/[\x20\t\r\n\f]+/g,_0x11419a=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x2abd6a=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x528cc3=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0xed4ec9=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x1d0184=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x32f9b1=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x26f9c5={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x42f4b8=/^(?:input|select|textarea|button)$/i,_0x3b364a=/^h\d$/i,_0x5a58bf=/^[^{
]+\{
\s*\[native \w/,_0x595674=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x4d6210=/[+~]/,_0x246fd8=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x228a7d=function(_0x3f2eec,_0x3c6f6a,_0x2484d0){
_0x3f2eec='0x'+_0x3c6f6a-0x10000;
return _0x3f2eec!==_0x3f2eec||_0x2484d0?_0x3c6f6a:0x0>_0x3f2eec?String['fromCharCode'](_0x3f2eec+0x10000):String['fromCharCode'](_0x3f2eec>>0xa|0xd800,0x3ff&_0x3f2eec|0xdc00);

},_0x363b63=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x3e71df=function(_0x35047c,_0x4a9795){
return _0x4a9795?' '===_0x35047c?'�':_0x35047c['slice'](0x0,-0x1)+'\x5c'+_0x35047c['charCodeAt'](_0x35047c['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x35047c;

},_0x568652=function(){
_0x3c3b41();

},_0x2bf7da=_0x5234e6(function(_0x16100b){
return!0x0===_0x16100b['disabled']&&('form'in _0x16100b||'label'in _0x16100b);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x1ea8e1['apply'](_0x413733=_0x1d4c2d['call'](_0x28889b['childNodes']),_0x28889b['childNodes']),_0x413733[_0x28889b['childNodes']['length']]['nodeType'];

}catch(_0x44737a){
_0x1ea8e1={
'apply':_0x413733['length']?function(_0x51e7e7,_0x230982){
_0x817f53['apply'](_0x51e7e7,_0x1d4c2d['call'](_0x230982));

}:function(_0x591db4,_0x501506){
for(var _0x2c270e=_0x591db4['length'],_0x34a8fc=0x0;
_0x591db4[_0x2c270e++]=_0x501506[_0x34a8fc++];
);
_0x591db4['length']=_0x2c270e-0x1;

}
};

}_0x25eabb=_0x54db2a['support']={

};
_0x31091d=_0x54db2a['isXML']=function(_0x2d5819){
_0x2d5819=_0x2d5819&&(_0x2d5819['ownerDocument']||_0x2d5819)['documentElement'];
return!!_0x2d5819&&'HTML'!==_0x2d5819['nodeName'];

};
_0x3c3b41=_0x54db2a['setDocument']=function(_0x1942e2){
var _0x12db91,_0x2ecca5;
_0x1942e2=_0x1942e2?_0x1942e2['ownerDocument']||_0x1942e2:_0x28889b;
return _0x1942e2!==_0x21c345&&0x9===_0x1942e2['nodeType']&&_0x1942e2['documentElement']?(_0x21c345=_0x1942e2,_0x121886=_0x21c345['documentElement'],_0x5d5491=!_0x31091d(_0x21c345),_0x28889b!==_0x21c345&&(_0x2ecca5=_0x21c345['defaultView'])&&_0x2ecca5['top']!==_0x2ecca5&&(_0x2ecca5['addEventListener']?_0x2ecca5['addEventListener']('unload',_0x568652,!0x1):_0x2ecca5['attachEvent']&&_0x2ecca5['attachEvent']('onunload',_0x568652)),_0x25eabb['attributes']=_0x2f6108(function(_0x8edb74){
return _0x8edb74['className']='i',!_0x8edb74['getAttribute']('className');

}),_0x25eabb['getElementsByTagName']=_0x2f6108(function(_0x3187b9){
return _0x3187b9['appendChild'](_0x21c345['createComment']('')),!_0x3187b9['getElementsByTagName']('*')['length'];

}),_0x25eabb['getElementsByClassName']=_0x5a58bf['test'](_0x21c345['getElementsByClassName']),_0x25eabb['getById']=_0x2f6108(function(_0x1f7d5a){
return _0x121886['appendChild'](_0x1f7d5a)['id']=_0x29c5bd,!_0x21c345['getElementsByName']||!_0x21c345['getElementsByName'](_0x29c5bd)['length'];

}),_0x25eabb['getById']?(_0x30110a['filter']['ID']=function(_0xd986d5){
var _0x1f9a07=_0xd986d5['replace'](_0x246fd8,_0x228a7d);
return function(_0x5ed856){
return _0x5ed856['getAttribute']('id')===_0x1f9a07;

};

},_0x30110a['find']['ID']=function(_0x38cac4,_0x1c90c8){
if('undefined'!=typeof _0x1c90c8['getElementById']&&_0x5d5491){
var _0x539197=_0x1c90c8['getElementById'](_0x38cac4);
return _0x539197?[_0x539197]:[];

}
}):(_0x30110a['filter']['ID']=function(_0x95a7c6){
var _0x1c157d=_0x95a7c6['replace'](_0x246fd8,_0x228a7d);
return function(_0x4b2a17){
return(_0x4b2a17='undefined'!=typeof _0x4b2a17['getAttributeNode']&&_0x4b2a17['getAttributeNode']('id'))&&_0x4b2a17['value']===_0x1c157d;

};

},_0x30110a['find']['ID']=function(_0x54f087,_0x35399e){
if('undefined'!=typeof _0x35399e['getElementById']&&_0x5d5491){
var _0x3de918,_0x5be8a1,_0x2870f9,_0x55a9e9=_0x35399e['getElementById'](_0x54f087);
if(_0x55a9e9){
if(_0x3de918=_0x55a9e9['getAttributeNode']('id'),_0x3de918&&_0x3de918['value']===_0x54f087)return[_0x55a9e9];
_0x2870f9=_0x35399e['getElementsByName'](_0x54f087);
for(_0x5be8a1=0x0;
_0x55a9e9=_0x2870f9[_0x5be8a1++];
)if(_0x3de918=_0x55a9e9['getAttributeNode']('id'),_0x3de918&&_0x3de918['value']===_0x54f087)return[_0x55a9e9];

}return[];

}
}),_0x30110a['find']['TAG']=_0x25eabb['getElementsByTagName']?function(_0x2477ec,_0x2905b0){
return'undefined'!=typeof _0x2905b0['getElementsByTagName']?_0x2905b0['getElementsByTagName'](_0x2477ec):_0x25eabb['qsa']?_0x2905b0['querySelectorAll'](_0x2477ec):void 0x0;

}:function(_0x3ab52e,_0x1e66ff){
var _0x19ffb2,_0x197b13=[],_0x42e64e=0x0,_0x69abc8=_0x1e66ff['getElementsByTagName'](_0x3ab52e);
if('*'===_0x3ab52e){
for(;
_0x19ffb2=_0x69abc8[_0x42e64e++];
)0x1===_0x19ffb2['nodeType']&&_0x197b13['push'](_0x19ffb2);
return _0x197b13;

}return _0x69abc8;

},_0x30110a['find']['CLASS']=_0x25eabb['getElementsByClassName']&&function(_0x3724be,_0x2021bd){
if('undefined'!=typeof _0x2021bd['getElementsByClassName']&&_0x5d5491)return _0x2021bd['getElementsByClassName'](_0x3724be);

},_0x38b768=[],_0x70b1be=[],(_0x25eabb['qsa']=_0x5a58bf['test'](_0x21c345['querySelectorAll']))&&(_0x2f6108(function(_0x3c41bc){
_0x121886['appendChild'](_0x3c41bc)['innerHTML']='<a\x20id=\x27'+_0x29c5bd+'\x27></a><select\x20id=\x27'+_0x29c5bd+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x3c41bc['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x70b1be['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x3c41bc['querySelectorAll']('[selected]')['length']||_0x70b1be['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x3c41bc['querySelectorAll']('[id~='+_0x29c5bd+'-]')['length']||_0x70b1be['push']('~=');
_0x3c41bc['querySelectorAll'](':checked')['length']||_0x70b1be['push'](':checked');
_0x3c41bc['querySelectorAll']('a#'+_0x29c5bd+'+*')['length']||_0x70b1be['push']('.#.+[+~]');

}),_0x2f6108(function(_0x48d682){
_0x48d682['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x58144f=_0x21c345['createElement']('input');
_0x58144f['setAttribute']('type','hidden');
_0x48d682['appendChild'](_0x58144f)['setAttribute']('name','D');
_0x48d682['querySelectorAll']('[name=d]')['length']&&_0x70b1be['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x48d682['querySelectorAll'](':enabled')['length']&&_0x70b1be['push'](':enabled',':disabled');
_0x121886['appendChild'](_0x48d682)['disabled']=!0x0;
0x2!==_0x48d682['querySelectorAll'](':disabled')['length']&&_0x70b1be['push'](':enabled',':disabled');
_0x48d682['querySelectorAll']('*,:x');
_0x70b1be['push'](',.*:');

})),(_0x25eabb['matchesSelector']=_0x5a58bf['test'](_0x1ea970=_0x121886['matches']||_0x121886['webkitMatchesSelector']||_0x121886['mozMatchesSelector']||_0x121886['oMatchesSelector']||_0x121886['msMatchesSelector']))&&_0x2f6108(function(_0x59cb4c){
_0x25eabb['disconnectedMatch']=_0x1ea970['call'](_0x59cb4c,'*');
_0x1ea970['call'](_0x59cb4c,'[s!=\x27\x27]:x');
_0x38b768['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x70b1be=_0x70b1be['length']&&RegExp(_0x70b1be['join']('|')),_0x38b768=_0x38b768['length']&&RegExp(_0x38b768['join']('|')),_0x12db91=_0x5a58bf['test'](_0x121886['compareDocumentPosition']),_0x2999f6=_0x12db91||_0x5a58bf['test'](_0x121886['contains'])?function(_0x445aa3,_0x43974d){
var _0x144523=0x9===_0x445aa3['nodeType']?_0x445aa3['documentElement']:_0x445aa3,_0x46bab4=_0x43974d&&_0x43974d['parentNode'];
return _0x445aa3===_0x46bab4||!(!_0x46bab4||0x1!==_0x46bab4['nodeType']||!(_0x144523['contains']?_0x144523['contains'](_0x46bab4):_0x445aa3['compareDocumentPosition']&&0x10&_0x445aa3['compareDocumentPosition'](_0x46bab4)));

}:function(_0x1f986d,_0x37f242){
if(_0x37f242)for(;
_0x37f242=_0x37f242['parentNode'];
)if(_0x37f242===_0x1f986d)return!0x0;
return!0x1;

},_0x155e7c=_0x12db91?function(_0x454a53,_0x4356df){
if(_0x454a53===_0x4356df)return _0x4971eb=!0x0,0x0;
var _0x19f19f=!_0x454a53['compareDocumentPosition']-!_0x4356df['compareDocumentPosition'];
return _0x19f19f?_0x19f19f:(_0x19f19f=(_0x454a53['ownerDocument']||_0x454a53)===(_0x4356df['ownerDocument']||_0x4356df)?_0x454a53['compareDocumentPosition'](_0x4356df):0x1,0x1&_0x19f19f||!_0x25eabb['sortDetached']&&_0x4356df['compareDocumentPosition'](_0x454a53)===_0x19f19f?_0x454a53===_0x21c345||_0x454a53['ownerDocument']===_0x28889b&&_0x2999f6(_0x28889b,_0x454a53)?-0x1:_0x4356df===_0x21c345||_0x4356df['ownerDocument']===_0x28889b&&_0x2999f6(_0x28889b,_0x4356df)?0x1:_0x5d215c?_0x3c2d92(_0x5d215c,_0x454a53)-_0x3c2d92(_0x5d215c,_0x4356df):0x0:0x4&_0x19f19f?-0x1:0x1);

}:function(_0x278fb0,_0x28e7ec){
if(_0x278fb0===_0x28e7ec)return _0x4971eb=!0x0,0x0;
var _0x269880,_0x163e42=0x0;
_0x269880=_0x278fb0['parentNode'];
var _0x1712bf=_0x28e7ec['parentNode'],_0x1f9a14=[_0x278fb0],_0x126146=[_0x28e7ec];
if(!_0x269880||!_0x1712bf)return _0x278fb0===_0x21c345?-0x1:_0x28e7ec===_0x21c345?0x1:_0x269880?-0x1:_0x1712bf?0x1:_0x5d215c?_0x3c2d92(_0x5d215c,_0x278fb0)-_0x3c2d92(_0x5d215c,_0x28e7ec):0x0;
if(_0x269880===_0x1712bf)return _0x134522(_0x278fb0,_0x28e7ec);
for(_0x269880=_0x278fb0;
_0x269880=_0x269880['parentNode'];
)_0x1f9a14['unshift'](_0x269880);
for(_0x269880=_0x28e7ec;
_0x269880=_0x269880['parentNode'];
)_0x126146['unshift'](_0x269880);
for(;
_0x1f9a14[_0x163e42]===_0x126146[_0x163e42];
)_0x163e42++;
return _0x163e42?_0x134522(_0x1f9a14[_0x163e42],_0x126146[_0x163e42]):_0x1f9a14[_0x163e42]===_0x28889b?-0x1:_0x126146[_0x163e42]===_0x28889b?0x1:0x0;

},_0x21c345):_0x21c345;

};
_0x54db2a['matches']=function(_0x4f92c4,_0x1dd4ff){
return _0x54db2a(_0x4f92c4,null,null,_0x1dd4ff);

};
_0x54db2a['matchesSelector']=function(_0x423545,_0x44b1fc){
if((_0x423545['ownerDocument']||_0x423545)!==_0x21c345&&_0x3c3b41(_0x423545),_0x44b1fc=_0x44b1fc['replace'](_0xed4ec9,'=\x27$1\x27]'),_0x25eabb['matchesSelector']&&_0x5d5491&&!_0x3e4c4e[_0x44b1fc+'\x20']&&(!_0x38b768||!_0x38b768['test'](_0x44b1fc))&&(!_0x70b1be||!_0x70b1be['test'](_0x44b1fc)))try{
var _0x291ddb=_0x1ea970['call'](_0x423545,_0x44b1fc);
if(_0x291ddb||_0x25eabb['disconnectedMatch']||_0x423545['document']&&0xb!==_0x423545['document']['nodeType'])return _0x291ddb;

}catch(_0x2d7f39){

}return 0x0<_0x54db2a(_0x44b1fc,_0x21c345,null,[_0x423545])['length'];

};
_0x54db2a['contains']=function(_0x1d1c6b,_0x18ed07){
return(_0x1d1c6b['ownerDocument']||_0x1d1c6b)!==_0x21c345&&_0x3c3b41(_0x1d1c6b),_0x2999f6(_0x1d1c6b,_0x18ed07);

};
_0x54db2a['attr']=function(_0x513aaf,_0xf0c2ea){
(_0x513aaf['ownerDocument']||_0x513aaf)!==_0x21c345&&_0x3c3b41(_0x513aaf);
var _0x1058ef=_0x30110a['attrHandle'][_0xf0c2ea['toLowerCase']()],_0x1058ef=_0x1058ef&&_0x131e80['call'](_0x30110a['attrHandle'],_0xf0c2ea['toLowerCase']())?_0x1058ef(_0x513aaf,_0xf0c2ea,!_0x5d5491):void 0x0;
return void 0x0!==_0x1058ef?_0x1058ef:_0x25eabb['attributes']||!_0x5d5491?_0x513aaf['getAttribute'](_0xf0c2ea):(_0x1058ef=_0x513aaf['getAttributeNode'](_0xf0c2ea))&&_0x1058ef['specified']?_0x1058ef['value']:null;

};
_0x54db2a['escape']=function(_0x56142a){
return(_0x56142a+'')['replace'](_0x363b63,_0x3e71df);

};
_0x54db2a['error']=function(_0x4c8138){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x4c8138);

};
_0x54db2a['uniqueSort']=function(_0x1f86d9){
var _0x2a560b,_0x125f56=[],_0x4b5d3a=0x0,_0x1de54d=0x0;
if(_0x4971eb=!_0x25eabb['detectDuplicates'],_0x5d215c=!_0x25eabb['sortStable']&&_0x1f86d9['slice'](0x0),_0x1f86d9['sort'](_0x155e7c),_0x4971eb){
for(;
_0x2a560b=_0x1f86d9[_0x1de54d++];
)_0x2a560b===_0x1f86d9[_0x1de54d]&&(_0x4b5d3a=_0x125f56['push'](_0x1de54d));
for(;
_0x4b5d3a--;
)_0x1f86d9['splice'](_0x125f56[_0x4b5d3a],0x1);

}return _0x5d215c=null,_0x1f86d9;

};
_0x45b205=_0x54db2a['getText']=function(_0x423649){
var _0x3258d0,_0x301369='',_0xd5f113=0x0;
if(_0x3258d0=_0x423649['nodeType'])if(0x1===_0x3258d0||0x9===_0x3258d0||0xb===_0x3258d0){
if('string'==typeof _0x423649['textContent'])return _0x423649['textContent'];
for(_0x423649=_0x423649['firstChild'];
_0x423649;
_0x423649=_0x423649['nextSibling'])_0x301369+=_0x45b205(_0x423649);

}else{
if(0x3===_0x3258d0||0x4===_0x3258d0)return _0x423649['nodeValue'];

}else for(;
_0x3258d0=_0x423649[_0xd5f113++];
)_0x301369+=_0x45b205(_0x3258d0);
return _0x301369;

};
_0x30110a=_0x54db2a['selectors']={
'cacheLength':0x32,'createPseudo':_0x368e5c,'match':_0x26f9c5,'attrHandle':{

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
'ATTR':function(_0x32350f){
return _0x32350f[0x1]=_0x32350f[0x1]['replace'](_0x246fd8,_0x228a7d),_0x32350f[0x3]=(_0x32350f[0x3]||_0x32350f[0x4]||_0x32350f[0x5]||'')['replace'](_0x246fd8,_0x228a7d),'~='===_0x32350f[0x2]&&(_0x32350f[0x3]='\x20'+_0x32350f[0x3]+'\x20'),_0x32350f['slice'](0x0,0x4);

},'CHILD':function(_0x690ef9){
return _0x690ef9[0x1]=_0x690ef9[0x1]['toLowerCase'](),'nth'===_0x690ef9[0x1]['slice'](0x0,0x3)?(_0x690ef9[0x3]||_0x54db2a['error'](_0x690ef9[0x0]),_0x690ef9[0x4]=+(_0x690ef9[0x4]?_0x690ef9[0x5]+(_0x690ef9[0x6]||0x1):0x2*('even'===_0x690ef9[0x3]||'odd'===_0x690ef9[0x3])),_0x690ef9[0x5]=+(_0x690ef9[0x7]+_0x690ef9[0x8]||'odd'===_0x690ef9[0x3])):_0x690ef9[0x3]&&_0x54db2a['error'](_0x690ef9[0x0]),_0x690ef9;

},'PSEUDO':function(_0x323d35){
var _0x44e927,_0x27a1b0=!_0x323d35[0x6]&&_0x323d35[0x2];
return _0x26f9c5['CHILD']['test'](_0x323d35[0x0])?null:(_0x323d35[0x3]?_0x323d35[0x2]=_0x323d35[0x4]||_0x323d35[0x5]||'':_0x27a1b0&&_0x1d0184['test'](_0x27a1b0)&&(_0x44e927=_0x1d9cf2(_0x27a1b0,!0x0))&&(_0x44e927=_0x27a1b0['indexOf'](')',_0x27a1b0['length']-_0x44e927)-_0x27a1b0['length'])&&(_0x323d35[0x0]=_0x323d35[0x0]['slice'](0x0,_0x44e927),_0x323d35[0x2]=_0x27a1b0['slice'](0x0,_0x44e927)),_0x323d35['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x2b8c6e){
var _0xfae563=_0x2b8c6e['replace'](_0x246fd8,_0x228a7d)['toLowerCase']();
return'*'===_0x2b8c6e?function(){
return!0x0;

}:function(_0x235f07){
return _0x235f07['nodeName']&&_0x235f07['nodeName']['toLowerCase']()===_0xfae563;

};

},'CLASS':function(_0x51f831){
var _0x42ba3d=_0xd2259c[_0x51f831+'\x20'];
return _0x42ba3d||(_0x42ba3d=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x51f831+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0xd2259c(_0x51f831,function(_0x34c39e){
return _0x42ba3d['test']('string'==typeof _0x34c39e['className']&&_0x34c39e['className']||'undefined'!=typeof _0x34c39e['getAttribute']&&_0x34c39e['getAttribute']('class')||'');

});

},'ATTR':function(_0x4add9d,_0x3aad98,_0x2fe745){
return function(_0x188443){
_0x188443=_0x54db2a['attr'](_0x188443,_0x4add9d);
return null==_0x188443?'!='===_0x3aad98:!_0x3aad98||(_0x188443+='','='===_0x3aad98?_0x188443===_0x2fe745:'!='===_0x3aad98?_0x188443!==_0x2fe745:'^='===_0x3aad98?_0x2fe745&&0x0===_0x188443['indexOf'](_0x2fe745):'*='===_0x3aad98?_0x2fe745&&-0x1<_0x188443['indexOf'](_0x2fe745):'$='===_0x3aad98?_0x2fe745&&_0x188443['slice'](-_0x2fe745['length'])===_0x2fe745:'~='===_0x3aad98?-0x1<('\x20'+_0x188443['replace'](_0xf10ae7,'\x20')+'\x20')['indexOf'](_0x2fe745):'|='===_0x3aad98&&(_0x188443===_0x2fe745||_0x188443['slice'](0x0,_0x2fe745['length']+0x1)===_0x2fe745+'-'));

};

},'CHILD':function(_0x251154,_0x5e77a1,_0x5f5191,_0x3f7e9d,_0x39b29e){
var _0x57038f='nth'!==_0x251154['slice'](0x0,0x3),_0x1eb9d0='last'!==_0x251154['slice'](-0x4),_0x2c60fe='of-type'===_0x5e77a1;
return 0x1===_0x3f7e9d&&0x0===_0x39b29e?function(_0xd4bbb4){
return!!_0xd4bbb4['parentNode'];

}:function(_0x117627,_0x319d96,_0x341111){
var _0x3f01da,_0x5aae7f,_0x3ee71e,_0x2e417b,_0x35618c,_0x5854f2;
_0x319d96=_0x57038f!==_0x1eb9d0?'nextSibling':'previousSibling';
var _0x550bd5=_0x117627['parentNode'],_0x53eeef=_0x2c60fe&&_0x117627['nodeName']['toLowerCase']();
_0x341111=!_0x341111&&!_0x2c60fe;
var _0x33ea02=!0x1;
if(_0x550bd5){
if(_0x57038f){
for(;
_0x319d96;
){
for(_0x2e417b=_0x117627;
_0x2e417b=_0x2e417b[_0x319d96];
)if(_0x2c60fe?_0x2e417b['nodeName']['toLowerCase']()===_0x53eeef:0x1===_0x2e417b['nodeType'])return!0x1;
_0x5854f2=_0x319d96='only'===_0x251154&&!_0x5854f2&&'nextSibling';

}return!0x0;

}if(_0x5854f2=[_0x1eb9d0?_0x550bd5['firstChild']:_0x550bd5['lastChild']],_0x1eb9d0&&_0x341111){
_0x2e417b=_0x550bd5;
_0x3ee71e=_0x2e417b[_0x29c5bd]||(_0x2e417b[_0x29c5bd]={

});
_0x5aae7f=_0x3ee71e[_0x2e417b['uniqueID']]||(_0x3ee71e[_0x2e417b['uniqueID']]={

});
_0x3f01da=_0x5aae7f[_0x251154]||[];
_0x33ea02=(_0x35618c=_0x3f01da[0x0]===_0x47029d&&_0x3f01da[0x1])&&_0x3f01da[0x2];
for(_0x2e417b=_0x35618c&&_0x550bd5['childNodes'][_0x35618c];
_0x2e417b=++_0x35618c&&_0x2e417b&&_0x2e417b[_0x319d96]||(_0x33ea02=_0x35618c=0x0)||_0x5854f2['pop']();
)if(0x1===_0x2e417b['nodeType']&&++_0x33ea02&&_0x2e417b===_0x117627){
_0x5aae7f[_0x251154]=[_0x47029d,_0x35618c,_0x33ea02];
break;

}
}else if(_0x341111&&(_0x2e417b=_0x117627,_0x3ee71e=_0x2e417b[_0x29c5bd]||(_0x2e417b[_0x29c5bd]={

}),_0x5aae7f=_0x3ee71e[_0x2e417b['uniqueID']]||(_0x3ee71e[_0x2e417b['uniqueID']]={

}),_0x3f01da=_0x5aae7f[_0x251154]||[],_0x35618c=_0x3f01da[0x0]===_0x47029d&&_0x3f01da[0x1],_0x33ea02=_0x35618c),!0x1===_0x33ea02)for(;
(_0x2e417b=++_0x35618c&&_0x2e417b&&_0x2e417b[_0x319d96]||(_0x33ea02=_0x35618c=0x0)||_0x5854f2['pop']())&&(!(_0x2c60fe?_0x2e417b['nodeName']['toLowerCase']()===_0x53eeef:0x1===_0x2e417b['nodeType'])||!++_0x33ea02||!(_0x341111&&(_0x3ee71e=_0x2e417b[_0x29c5bd]||(_0x2e417b[_0x29c5bd]={

}),_0x5aae7f=_0x3ee71e[_0x2e417b['uniqueID']]||(_0x3ee71e[_0x2e417b['uniqueID']]={

}),_0x5aae7f[_0x251154]=[_0x47029d,_0x33ea02]),_0x2e417b===_0x117627));
);
return _0x33ea02-=_0x39b29e,_0x33ea02===_0x3f7e9d||0x0===_0x33ea02%_0x3f7e9d&&0x0<=_0x33ea02/_0x3f7e9d;

}
};

},'PSEUDO':function(_0x365325,_0x4d0215){
var _0x51a339,_0x1e3858=_0x30110a['pseudos'][_0x365325]||_0x30110a['setFilters'][_0x365325['toLowerCase']()]||_0x54db2a['error']('unsupported\x20pseudo:\x20'+_0x365325);
return _0x1e3858[_0x29c5bd]?_0x1e3858(_0x4d0215):0x1<_0x1e3858['length']?(_0x51a339=[_0x365325,_0x365325,'',_0x4d0215],_0x30110a['setFilters']['hasOwnProperty'](_0x365325['toLowerCase']())?_0x368e5c(function(_0x5f45e6,_0x5a57d3){
for(var _0x180c48,_0x99441b=_0x1e3858(_0x5f45e6,_0x4d0215),_0xcecf58=_0x99441b['length'];
_0xcecf58--;
)_0x180c48=_0x3c2d92(_0x5f45e6,_0x99441b[_0xcecf58]),_0x5f45e6[_0x180c48]=!(_0x5a57d3[_0x180c48]=_0x99441b[_0xcecf58]);

}):function(_0x526e70){
return _0x1e3858(_0x526e70,0x0,_0x51a339);

}):_0x1e3858;

}
},'pseudos':{
'not':_0x368e5c(function(_0x3bb853){
var _0x4a02c5=[],_0x2f4358=[],_0x358eff=_0x45da3b(_0x3bb853['replace'](_0x11419a,'$1'));
return _0x358eff[_0x29c5bd]?_0x368e5c(function(_0x33da5d,_0x26a836,_0x419b65,_0x177c7e){
var _0x4dcdd1;
_0x419b65=_0x358eff(_0x33da5d,null,_0x177c7e,[]);
for(_0x177c7e=_0x33da5d['length'];
_0x177c7e--;
)(_0x4dcdd1=_0x419b65[_0x177c7e])&&(_0x33da5d[_0x177c7e]=!(_0x26a836[_0x177c7e]=_0x4dcdd1));

}):function(_0x3cc075,_0x179efc,_0x14251d){
return _0x4a02c5[0x0]=_0x3cc075,_0x358eff(_0x4a02c5,null,_0x14251d,_0x2f4358),_0x4a02c5[0x0]=null,!_0x2f4358['pop']();

};

}),'has':_0x368e5c(function(_0x4121a2){
return function(_0x53ce37){
return 0x0<_0x54db2a(_0x4121a2,_0x53ce37)['length'];

};

}),'contains':_0x368e5c(function(_0x374a77){
return _0x374a77=_0x374a77['replace'](_0x246fd8,_0x228a7d),function(_0x5e9268){
return-0x1<(_0x5e9268['textContent']||_0x5e9268['innerText']||_0x45b205(_0x5e9268))['indexOf'](_0x374a77);

};

}),'lang':_0x368e5c(function(_0x1ec6ea){
return _0x32f9b1['test'](_0x1ec6ea||'')||_0x54db2a['error']('unsupported\x20lang:\x20'+_0x1ec6ea),_0x1ec6ea=_0x1ec6ea['replace'](_0x246fd8,_0x228a7d)['toLowerCase'](),function(_0x317301){
var _0xf5518;
do if(_0xf5518=_0x5d5491?_0x317301['lang']:_0x317301['getAttribute']('xml:lang')||_0x317301['getAttribute']('lang'))return _0xf5518=_0xf5518['toLowerCase'](),_0xf5518===_0x1ec6ea||0x0===_0xf5518['indexOf'](_0x1ec6ea+'-');
while((_0x317301=_0x317301['parentNode'])&&0x1===_0x317301['nodeType']);
return!0x1;

};

}),'target':function(_0x54c532){
var _0x59511b=_0x2866a1['location']&&_0x2866a1['location']['hash'];
return _0x59511b&&_0x59511b['slice'](0x1)===_0x54c532['id'];

},'root':function(_0x51c8ef){
return _0x51c8ef===_0x121886;

},'focus':function(_0x3c430){
return _0x3c430===_0x21c345['activeElement']&&(!_0x21c345['hasFocus']||_0x21c345['hasFocus']())&&!(!_0x3c430['type']&&!_0x3c430['href']&&!~_0x3c430['tabIndex']);

},'enabled':_0x4d5995(!0x1),'disabled':_0x4d5995(!0x0),'checked':function(_0x5289f9){
var _0x30af62=_0x5289f9['nodeName']['toLowerCase']();
return'input'===_0x30af62&&!!_0x5289f9['checked']||'option'===_0x30af62&&!!_0x5289f9['selected'];

},'selected':function(_0x1da10a){
return _0x1da10a['parentNode']&&_0x1da10a['parentNode']['selectedIndex'],!0x0===_0x1da10a['selected'];

},'empty':function(_0x15d749){
for(_0x15d749=_0x15d749['firstChild'];
_0x15d749;
_0x15d749=_0x15d749['nextSibling'])if(0x6>_0x15d749['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x353d8e){
return!_0x30110a['pseudos']['empty'](_0x353d8e);

},'header':function(_0x29ead2){
return _0x3b364a['test'](_0x29ead2['nodeName']);

},'input':function(_0x2bd653){
return _0x42f4b8['test'](_0x2bd653['nodeName']);

},'button':function(_0x26b379){
var _0x1f2aac=_0x26b379['nodeName']['toLowerCase']();
return'input'===_0x1f2aac&&'button'===_0x26b379['type']||'button'===_0x1f2aac;

},'text':function(_0x3f5208){
var _0x2b875f;
return'input'===_0x3f5208['nodeName']['toLowerCase']()&&'text'===_0x3f5208['type']&&(null==(_0x2b875f=_0x3f5208['getAttribute']('type'))||'text'===_0x2b875f['toLowerCase']());

},'first':_0xbffa3e(function(){
return[0x0];

}),'last':_0xbffa3e(function(_0x78cba1,_0x345f24){
return[_0x345f24-0x1];

}),'eq':_0xbffa3e(function(_0x2c33b9,_0x361713,_0x57c9ed){
return[0x0>_0x57c9ed?_0x57c9ed+_0x361713:_0x57c9ed];

}),'even':_0xbffa3e(function(_0x327669,_0x5e9b87){
for(var _0x335946=0x0;
_0x335946<_0x5e9b87;
_0x335946+=0x2)_0x327669['push'](_0x335946);
return _0x327669;

}),'odd':_0xbffa3e(function(_0x3de229,_0x2ce0f9){
for(var _0x2f2946=0x1;
_0x2f2946<_0x2ce0f9;
_0x2f2946+=0x2)_0x3de229['push'](_0x2f2946);
return _0x3de229;

}),'lt':_0xbffa3e(function(_0x5e7edc,_0x5bea99,_0x44e843){
for(_0x5bea99=0x0>_0x44e843?_0x44e843+_0x5bea99:_0x44e843;
0x0<=--_0x5bea99;
)_0x5e7edc['push'](_0x5bea99);
return _0x5e7edc;

}),'gt':_0xbffa3e(function(_0x2d5823,_0x34c26d,_0x5d1ba9){
for(_0x5d1ba9=0x0>_0x5d1ba9?_0x5d1ba9+_0x34c26d:_0x5d1ba9;
++_0x5d1ba9<_0x34c26d;
)_0x2d5823['push'](_0x5d1ba9);
return _0x2d5823;

})
}
};
_0x30110a['pseudos']['nth']=_0x30110a['pseudos']['eq'];
for(_0xe4e695 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x30110a['pseudos'][_0xe4e695]=_0x5c8d20(_0xe4e695);
for(_0xe4e695 in{
'submit':!0x0,'reset':!0x0
})_0x30110a['pseudos'][_0xe4e695]=_0x597661(_0xe4e695);
_0x56ea79['prototype']=_0x30110a['filters']=_0x30110a['pseudos'];
_0x30110a['setFilters']=new _0x56ea79();
_0x1d9cf2=_0x54db2a['tokenize']=function(_0x4e0c2a,_0x179d63){
var _0x17485e,_0x43c7fb,_0x17d7cc,_0x3a736e,_0x1f4249,_0x22fc8a,_0x2178ca;
if(_0x1f4249=_0x36f6a0[_0x4e0c2a+'\x20'])return _0x179d63?0x0:_0x1f4249['slice'](0x0);
_0x1f4249=_0x4e0c2a;
_0x22fc8a=[];
for(_0x2178ca=_0x30110a['preFilter'];
_0x1f4249;
){
_0x17485e&&!(_0x43c7fb=_0x2abd6a['exec'](_0x1f4249))||(_0x43c7fb&&(_0x1f4249=_0x1f4249['slice'](_0x43c7fb[0x0]['length'])||_0x1f4249),_0x22fc8a['push'](_0x17d7cc=[]));
_0x17485e=!0x1;
(_0x43c7fb=_0x528cc3['exec'](_0x1f4249))&&(_0x17485e=_0x43c7fb['shift'](),_0x17d7cc['push']({
'value':_0x17485e,'type':_0x43c7fb[0x0]['replace'](_0x11419a,'\x20')
}),_0x1f4249=_0x1f4249['slice'](_0x17485e['length']));
for(_0x3a736e in _0x30110a['filter'])!(_0x43c7fb=_0x26f9c5[_0x3a736e]['exec'](_0x1f4249))||_0x2178ca[_0x3a736e]&&!(_0x43c7fb=_0x2178ca[_0x3a736e](_0x43c7fb))||(_0x17485e=_0x43c7fb['shift'](),_0x17d7cc['push']({
'value':_0x17485e,'type':_0x3a736e,'matches':_0x43c7fb
}),_0x1f4249=_0x1f4249['slice'](_0x17485e['length']));
if(!_0x17485e)break;

}return _0x179d63?_0x1f4249['length']:_0x1f4249?_0x54db2a['error'](_0x4e0c2a):_0x36f6a0(_0x4e0c2a,_0x22fc8a)['slice'](0x0);

};
_0x63fa82=(_0x45da3b=_0x54db2a['compile']=function(_0x43bf79,_0x2c9dc2){
var _0x3c42ea,_0x20fc03=[],_0x4da2dc=[],_0x2560d7=_0x3e4c4e[_0x43bf79+'\x20'];
if(!_0x2560d7){
_0x2c9dc2||(_0x2c9dc2=_0x1d9cf2(_0x43bf79));
for(_0x3c42ea=_0x2c9dc2['length'];
_0x3c42ea--;
)_0x2560d7=_0xb289a3(_0x2c9dc2[_0x3c42ea]),_0x2560d7[_0x29c5bd]?_0x20fc03['push'](_0x2560d7):_0x4da2dc['push'](_0x2560d7);
_0x3c42ea=_0x3e4c4e;
var _0x46f3dd=0x0<_0x20fc03['length'],_0x21f766=0x0<_0x4da2dc['length'],_0x2560d7=function(_0x5ea71e,_0x18edcd,_0x3d6478,_0x146d01,_0x30287c){
var _0x38e03b,_0x2b16ad,_0x8e8b46,_0x44ca0b=0x0,_0x56de4d='0',_0x3460f0=_0x5ea71e&&[],_0x582936=[],_0x373fa2=_0x4c431c,_0xad8b37=_0x5ea71e||_0x21f766&&_0x30110a['find']['TAG']('*',_0x30287c),_0x1d9885=_0x47029d+=null==_0x373fa2?0x1:Math['random']()||0.1,_0x4d7694=_0xad8b37['length'];
for(_0x30287c&&(_0x4c431c=_0x18edcd===_0x21c345||_0x18edcd||_0x30287c);
_0x56de4d!==_0x4d7694&&null!=(_0x38e03b=_0xad8b37[_0x56de4d]);
_0x56de4d++){
if(_0x21f766&&_0x38e03b){
_0x2b16ad=0x0;
for(_0x18edcd||_0x38e03b['ownerDocument']===_0x21c345||(_0x3c3b41(_0x38e03b),_0x3d6478=!_0x5d5491);
_0x8e8b46=_0x4da2dc[_0x2b16ad++];
)if(_0x8e8b46(_0x38e03b,_0x18edcd||_0x21c345,_0x3d6478)){
_0x146d01['push'](_0x38e03b);
break;

}_0x30287c&&(_0x47029d=_0x1d9885);

}_0x46f3dd&&((_0x38e03b=!_0x8e8b46&&_0x38e03b)&&_0x44ca0b--,_0x5ea71e&&_0x3460f0['push'](_0x38e03b));

}if(_0x44ca0b+=_0x56de4d,_0x46f3dd&&_0x56de4d!==_0x44ca0b){
for(_0x2b16ad=0x0;
_0x8e8b46=_0x20fc03[_0x2b16ad++];
)_0x8e8b46(_0x3460f0,_0x582936,_0x18edcd,_0x3d6478);
if(_0x5ea71e){
if(0x0<_0x44ca0b)for(;
_0x56de4d--;
)_0x3460f0[_0x56de4d]||_0x582936[_0x56de4d]||(_0x582936[_0x56de4d]=_0x2ea0a6['call'](_0x146d01));
_0x582936=_0x512cbb(_0x582936);

}_0x1ea8e1['apply'](_0x146d01,_0x582936);
_0x30287c&&!_0x5ea71e&&0x0<_0x582936['length']&&0x1<_0x44ca0b+_0x20fc03['length']&&_0x54db2a['uniqueSort'](_0x146d01);

}return _0x30287c&&(_0x47029d=_0x1d9885,_0x4c431c=_0x373fa2),_0x3460f0;

},_0x2560d7=_0x46f3dd?_0x368e5c(_0x2560d7):_0x2560d7,_0x2560d7=_0x3c42ea(_0x43bf79,_0x2560d7);
_0x2560d7['selector']=_0x43bf79;

}return _0x2560d7;

},_0x2adc3f=_0x54db2a['select']=function(_0x177694,_0x1c3969,_0x4deef9,_0x276967){
var _0x5fd464,_0x228524,_0x5d3f86,_0x25ebe5,_0x5592b2,_0x447d7b='function'==typeof _0x177694&&_0x177694,_0x2b3d58=!_0x276967&&_0x1d9cf2(_0x177694=_0x447d7b['selector']||_0x177694);
if(_0x4deef9=_0x4deef9||[],0x1===_0x2b3d58['length']){
if(_0x228524=_0x2b3d58[0x0]=_0x2b3d58[0x0]['slice'](0x0),0x2<_0x228524['length']&&'ID'===(_0x5d3f86=_0x228524[0x0])['type']&&0x9===_0x1c3969['nodeType']&&_0x5d5491&&_0x30110a['relative'][_0x228524[0x1]['type']]){
if(_0x1c3969=(_0x30110a['find']['ID'](_0x5d3f86['matches'][0x0]['replace'](_0x246fd8,_0x228a7d),_0x1c3969)||[])[0x0],!_0x1c3969)return _0x4deef9;
_0x447d7b&&(_0x1c3969=_0x1c3969['parentNode']);
_0x177694=_0x177694['slice'](_0x228524['shift']()['value']['length']);

}for(_0x5fd464=_0x26f9c5['needsContext']['test'](_0x177694)?0x0:_0x228524['length'];
_0x5fd464--&&!(_0x5d3f86=_0x228524[_0x5fd464],_0x30110a['relative'][_0x25ebe5=_0x5d3f86['type']]);
)if((_0x5592b2=_0x30110a['find'][_0x25ebe5])&&(_0x276967=_0x5592b2(_0x5d3f86['matches'][0x0]['replace'](_0x246fd8,_0x228a7d),_0x4d6210['test'](_0x228524[0x0]['type'])&&_0x1ce777(_0x1c3969['parentNode'])||_0x1c3969))){
if(_0x228524['splice'](_0x5fd464,0x1),_0x177694=_0x276967['length']&&_0x481760(_0x228524),!_0x177694)return _0x1ea8e1['apply'](_0x4deef9,_0x276967),_0x4deef9;
break;

}
}return(_0x447d7b||_0x45da3b(_0x177694,_0x2b3d58))(_0x276967,_0x1c3969,!_0x5d5491,_0x4deef9,!_0x1c3969||_0x4d6210['test'](_0x177694)&&_0x1ce777(_0x1c3969['parentNode'])||_0x1c3969),_0x4deef9;

},_0x25eabb['sortStable']=_0x29c5bd['split']('')['sort'](_0x155e7c)['join']('')===_0x29c5bd,_0x25eabb['detectDuplicates']=!!_0x4971eb,_0x3c3b41(),_0x25eabb['sortDetached']=_0x2f6108(function(_0xa3f2d8){
return 0x1&_0xa3f2d8['compareDocumentPosition'](_0x21c345['createElement']('fieldset'));

}),_0x2f6108(function(_0x4cd3fd){
return _0x4cd3fd['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x4cd3fd['firstChild']['getAttribute']('href');

})||_0x27c30a('type|href|height|width',function(_0x557576,_0x33c043,_0x51ce61){
if(!_0x51ce61)return _0x557576['getAttribute'](_0x33c043,'type'===_0x33c043['toLowerCase']()?0x1:0x2);

}),_0x25eabb['attributes']&&_0x2f6108(function(_0x25e1c5){
return _0x25e1c5['innerHTML']='<input/>',_0x25e1c5['firstChild']['setAttribute']('value',''),''===_0x25e1c5['firstChild']['getAttribute']('value');

})||_0x27c30a('value',function(_0x29f353,_0x4ca130,_0x4331e7){
if(!_0x4331e7&&'input'===_0x29f353['nodeName']['toLowerCase']())return _0x29f353['defaultValue'];

}),_0x2f6108(function(_0x41d4e1){
return null==_0x41d4e1['getAttribute']('disabled');

})||_0x27c30a('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x223b8d,_0x4d6ae6,_0x4491ec){
var _0x341ceb;
if(!_0x4491ec)return!0x0===_0x223b8d[_0x4d6ae6]?_0x4d6ae6['toLowerCase']():(_0x341ceb=_0x223b8d['getAttributeNode'](_0x4d6ae6))&&_0x341ceb['specified']?_0x341ceb['value']:null;

}),_0x54db2a);
_0x4412d9['find']=_0x63fa82;
_0x4412d9['expr']=_0x63fa82['selectors'];
_0x4412d9['expr'][':']=_0x4412d9['expr']['pseudos'];
_0x4412d9['uniqueSort']=_0x4412d9['unique']=_0x63fa82['uniqueSort'];
_0x4412d9['text']=_0x63fa82['getText'];
_0x4412d9['isXMLDoc']=_0x63fa82['isXML'];
_0x4412d9['contains']=_0x63fa82['contains'];
_0x4412d9['escapeSelector']=_0x63fa82['escape'];
var _0x44893d=function(_0x575768,_0x53099f,_0x588890){
for(var _0x393657=[],_0x2fb7e9=void 0x0!==_0x588890;
(_0x575768=_0x575768[_0x53099f])&&0x9!==_0x575768['nodeType'];
)if(0x1===_0x575768['nodeType']){
if(_0x2fb7e9&&_0x4412d9(_0x575768)['is'](_0x588890))break;
_0x393657['push'](_0x575768);

}return _0x393657;

},_0x20128b=function(_0x4da363,_0x502833){
for(var _0x1fdaa1=[];
_0x4da363;
_0x4da363=_0x4da363['nextSibling'])0x1===_0x4da363['nodeType']&&_0x4da363!==_0x502833&&_0x1fdaa1['push'](_0x4da363);
return _0x1fdaa1;

},_0x4076fa=_0x4412d9['expr']['match']['needsContext'],_0x25f8ad=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x57a2fa=/^.[^:#\[\.,]*$/;
_0x4412d9['filter']=function(_0x3ebd54,_0x59de18,_0x1c8c4f){
var _0x116bd5=_0x59de18[0x0];
return _0x1c8c4f&&(_0x3ebd54=':not('+_0x3ebd54+')'),0x1===_0x59de18['length']&&0x1===_0x116bd5['nodeType']?_0x4412d9['find']['matchesSelector'](_0x116bd5,_0x3ebd54)?[_0x116bd5]:[]:_0x4412d9['find']['matches'](_0x3ebd54,_0x4412d9['grep'](_0x59de18,function(_0x4b525f){
return 0x1===_0x4b525f['nodeType'];

}));

};
_0x4412d9['fn']['extend']({
'find':function(_0x50b54c){
var _0x1de301,_0x48c6f2,_0x5a677a=this['length'],_0x78a4f8=this;
if('string'!=typeof _0x50b54c)return this['pushStack'](_0x4412d9(_0x50b54c)['filter'](function(){
for(_0x1de301=0x0;
_0x1de301<_0x5a677a;
_0x1de301++)if(_0x4412d9['contains'](_0x78a4f8[_0x1de301],this))return!0x0;

}));
_0x48c6f2=this['pushStack']([]);
for(_0x1de301=0x0;
_0x1de301<_0x5a677a;
_0x1de301++)_0x4412d9['find'](_0x50b54c,_0x78a4f8[_0x1de301],_0x48c6f2);
return 0x1<_0x5a677a?_0x4412d9['uniqueSort'](_0x48c6f2):_0x48c6f2;

},'filter':function(_0x549012){
return this['pushStack'](_0x3bec78(this,_0x549012||[],!0x1));

},'not':function(_0x302760){
return this['pushStack'](_0x3bec78(this,_0x302760||[],!0x0));

},'is':function(_0x241ee4){
return!!_0x3bec78(this,'string'==typeof _0x241ee4&&_0x4076fa['test'](_0x241ee4)?_0x4412d9(_0x241ee4):_0x241ee4||[],!0x1)['length'];

}
});
var _0x128549,_0x26c732=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x4412d9['fn']['init']=function(_0xc5a1ac,_0x4a1f1d,_0x3c7b63){
var _0x49469d,_0x286b55;
if(!_0xc5a1ac)return this;
if(_0x3c7b63=_0x3c7b63||_0x128549,'string'==typeof _0xc5a1ac){
if(_0x49469d='<'===_0xc5a1ac[0x0]&&'>'===_0xc5a1ac[_0xc5a1ac['length']-0x1]&&0x3<=_0xc5a1ac['length']?[null,_0xc5a1ac,null]:_0x26c732['exec'](_0xc5a1ac),!_0x49469d||!_0x49469d[0x1]&&_0x4a1f1d)return!_0x4a1f1d||_0x4a1f1d['jquery']?(_0x4a1f1d||_0x3c7b63)['find'](_0xc5a1ac):this['constructor'](_0x4a1f1d)['find'](_0xc5a1ac);
if(_0x49469d[0x1]){
if(_0x4a1f1d=_0x4a1f1d instanceof _0x4412d9?_0x4a1f1d[0x0]:_0x4a1f1d,_0x4412d9['merge'](this,_0x4412d9['parseHTML'](_0x49469d[0x1],_0x4a1f1d&&_0x4a1f1d['nodeType']?_0x4a1f1d['ownerDocument']||_0x4a1f1d:_0x19a732,!0x0)),_0x25f8ad['test'](_0x49469d[0x1])&&_0x4412d9['isPlainObject'](_0x4a1f1d))for(_0x49469d in _0x4a1f1d)_0x4412d9['isFunction'](this[_0x49469d])?this[_0x49469d](_0x4a1f1d[_0x49469d]):this['attr'](_0x49469d,_0x4a1f1d[_0x49469d]);
return this;

}return _0x286b55=_0x19a732['getElementById'](_0x49469d[0x2]),_0x286b55&&(this[0x0]=_0x286b55,this['length']=0x1),this;

}return _0xc5a1ac['nodeType']?(this[0x0]=_0xc5a1ac,this['length']=0x1,this):_0x4412d9['isFunction'](_0xc5a1ac)?void 0x0!==_0x3c7b63['ready']?_0x3c7b63['ready'](_0xc5a1ac):_0xc5a1ac(_0x4412d9):_0x4412d9['makeArray'](_0xc5a1ac,this);

})['prototype']=_0x4412d9['fn'];
_0x128549=_0x4412d9(_0x19a732);
var _0x3c7bd8=/^(?:parents|prev(?:Until|All))/,_0x5c7432={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x4412d9['fn']['extend']({
'has':function(_0x3cc3fb){
var _0x559f37=_0x4412d9(_0x3cc3fb,this),_0x30406f=_0x559f37['length'];
return this['filter'](function(){
for(var _0x282c4a=0x0;
_0x282c4a<_0x30406f;
_0x282c4a++)if(_0x4412d9['contains'](this,_0x559f37[_0x282c4a]))return!0x0;

});

},'closest':function(_0x38ac69,_0x111700){
var _0x373647,_0x4785d0=0x0,_0x120ed4=this['length'],_0x564200=[],_0x4fdcd1='string'!=typeof _0x38ac69&&_0x4412d9(_0x38ac69);
if(!_0x4076fa['test'](_0x38ac69))for(;
_0x4785d0<_0x120ed4;
_0x4785d0++)for(_0x373647=this[_0x4785d0];
_0x373647&&_0x373647!==_0x111700;
_0x373647=_0x373647['parentNode'])if(0xb>_0x373647['nodeType']&&(_0x4fdcd1?-0x1<_0x4fdcd1['index'](_0x373647):0x1===_0x373647['nodeType']&&_0x4412d9['find']['matchesSelector'](_0x373647,_0x38ac69))){
_0x564200['push'](_0x373647);
break;

}return this['pushStack'](0x1<_0x564200['length']?_0x4412d9['uniqueSort'](_0x564200):_0x564200);

},'index':function(_0x886b3c){
return _0x886b3c?'string'==typeof _0x886b3c?_0x278ce3['call'](_0x4412d9(_0x886b3c),this[0x0]):_0x278ce3['call'](this,_0x886b3c['jquery']?_0x886b3c[0x0]:_0x886b3c):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x5758c9,_0x4a2552){
return this['pushStack'](_0x4412d9['uniqueSort'](_0x4412d9['merge'](this['get'](),_0x4412d9(_0x5758c9,_0x4a2552))));

},'addBack':function(_0x131381){
return this['add'](null==_0x131381?this['prevObject']:this['prevObject']['filter'](_0x131381));

}
});
_0x4412d9['each']({
'parent':function(_0x2603e9){
return(_0x2603e9=_0x2603e9['parentNode'])&&0xb!==_0x2603e9['nodeType']?_0x2603e9:null;

},'parents':function(_0x25e041){
return _0x44893d(_0x25e041,'parentNode');

},'parentsUntil':function(_0xed93b7,_0x245cb,_0x5cd48e){
return _0x44893d(_0xed93b7,'parentNode',_0x5cd48e);

},'next':function(_0x5f5940){
return _0x51a2e6(_0x5f5940,'nextSibling');

},'prev':function(_0x24c7d4){
return _0x51a2e6(_0x24c7d4,'previousSibling');

},'nextAll':function(_0x3f8ec7){
return _0x44893d(_0x3f8ec7,'nextSibling');

},'prevAll':function(_0x1b0b33){
return _0x44893d(_0x1b0b33,'previousSibling');

},'nextUntil':function(_0x4812a8,_0xe415b9,_0x16e1c2){
return _0x44893d(_0x4812a8,'nextSibling',_0x16e1c2);

},'prevUntil':function(_0x5d3855,_0xe9ebb,_0xf2960){
return _0x44893d(_0x5d3855,'previousSibling',_0xf2960);

},'siblings':function(_0x4091ed){
return _0x20128b((_0x4091ed['parentNode']||{

})['firstChild'],_0x4091ed);

},'children':function(_0x7246d0){
return _0x20128b(_0x7246d0['firstChild']);

},'contents':function(_0x51b438){
return _0x4a5979(_0x51b438,'iframe')?_0x51b438['contentDocument']:(_0x4a5979(_0x51b438,'template')&&(_0x51b438=_0x51b438['content']||_0x51b438),_0x4412d9['merge']([],_0x51b438['childNodes']));

}
},function(_0x296169,_0x550596){
_0x4412d9['fn'][_0x296169]=function(_0x440703,_0x53e59f){
var _0x4daba8=_0x4412d9['map'](this,_0x550596,_0x440703);
return'Until'!==_0x296169['slice'](-0x5)&&(_0x53e59f=_0x440703),_0x53e59f&&'string'==typeof _0x53e59f&&(_0x4daba8=_0x4412d9['filter'](_0x53e59f,_0x4daba8)),0x1<this['length']&&(_0x5c7432[_0x296169]||_0x4412d9['uniqueSort'](_0x4daba8),_0x3c7bd8['test'](_0x296169)&&_0x4daba8['reverse']()),this['pushStack'](_0x4daba8);

};

});
var _0x5940ff=/[^\x20\t\r\n\f]+/g;
_0x4412d9['Callbacks']=function(_0x2878ea){
var _0x14f334;
if('string'==typeof _0x2878ea){
var _0x5f3716={

};
_0x14f334=(_0x4412d9['each'](_0x2878ea['match'](_0x5940ff)||[],function(_0x3b28b9,_0x3059b3){
_0x5f3716[_0x3059b3]=!0x0;

}),_0x5f3716);

}else _0x14f334=_0x4412d9['extend']({

},_0x2878ea);
_0x2878ea=_0x14f334;
var _0xc1f503,_0x2f23cc,_0x1f5733,_0x439687,_0x27ad74=[],_0x5403bc=[],_0x7deeed=-0x1,_0x1cb46b=function(){
_0x439687=_0x439687||_0x2878ea['once'];
for(_0x1f5733=_0xc1f503=!0x0;
_0x5403bc['length'];
_0x7deeed=-0x1)for(_0x2f23cc=_0x5403bc['shift']();
++_0x7deeed<_0x27ad74['length'];
)!0x1===_0x27ad74[_0x7deeed]['apply'](_0x2f23cc[0x0],_0x2f23cc[0x1])&&_0x2878ea['stopOnFalse']&&(_0x7deeed=_0x27ad74['length'],_0x2f23cc=!0x1);
_0x2878ea['memory']||(_0x2f23cc=!0x1);
_0xc1f503=!0x1;
_0x439687&&(_0x27ad74=_0x2f23cc?[]:'');

},_0x334ad4={
'add':function(){
return _0x27ad74&&(_0x2f23cc&&!_0xc1f503&&(_0x7deeed=_0x27ad74['length']-0x1,_0x5403bc['push'](_0x2f23cc)),function _0x226cb5(_0x41ac65){
_0x4412d9['each'](_0x41ac65,function(_0x75bcfd,_0x1e238b){
_0x4412d9['isFunction'](_0x1e238b)?_0x2878ea['unique']&&_0x334ad4['has'](_0x1e238b)||_0x27ad74['push'](_0x1e238b):_0x1e238b&&_0x1e238b['length']&&'string'!==_0x4412d9['type'](_0x1e238b)&&_0x226cb5(_0x1e238b);

});

}(arguments),_0x2f23cc&&!_0xc1f503&&_0x1cb46b()),this;

},'remove':function(){
return _0x4412d9['each'](arguments,function(_0xb9b047,_0x1f4e95){
for(var _0x3db667;
-0x1<(_0x3db667=_0x4412d9['inArray'](_0x1f4e95,_0x27ad74,_0x3db667));
)_0x27ad74['splice'](_0x3db667,0x1),_0x3db667<=_0x7deeed&&_0x7deeed--;

}),this;

},'has':function(_0x1469a1){
return _0x1469a1?-0x1<_0x4412d9['inArray'](_0x1469a1,_0x27ad74):0x0<_0x27ad74['length'];

},'empty':function(){
return _0x27ad74&&(_0x27ad74=[]),this;

},'disable':function(){
return _0x439687=_0x5403bc=[],_0x27ad74=_0x2f23cc='',this;

},'disabled':function(){
return!_0x27ad74;

},'lock':function(){
return _0x439687=_0x5403bc=[],_0x2f23cc||_0xc1f503||(_0x27ad74=_0x2f23cc=''),this;

},'locked':function(){
return!!_0x439687;

},'fireWith':function(_0x11f1fa,_0x2a0184){
return _0x439687||(_0x2a0184=_0x2a0184||[],_0x2a0184=[_0x11f1fa,_0x2a0184['slice']?_0x2a0184['slice']():_0x2a0184],_0x5403bc['push'](_0x2a0184),_0xc1f503||_0x1cb46b()),this;

},'fire':function(){
return _0x334ad4['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x1f5733;

}
};
return _0x334ad4;

};
_0x4412d9['extend']({
'Deferred':function(_0x25b979){
var _0x860002=[['notify','progress',_0x4412d9['Callbacks']('memory'),_0x4412d9['Callbacks']('memory'),0x2],['resolve','done',_0x4412d9['Callbacks']('once\x20memory'),_0x4412d9['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x4412d9['Callbacks']('once\x20memory'),_0x4412d9['Callbacks']('once\x20memory'),0x1,'rejected']],_0x13241e='pending',_0x4d87da={
'state':function(){
return _0x13241e;

},'always':function(){
return _0x344a7c['done'](arguments)['fail'](arguments),this;

},'catch':function(_0xc8c300){
return _0x4d87da['then'](null,_0xc8c300);

},'pipe':function(){
var _0xcc34ab=arguments;
return _0x4412d9['Deferred'](function(_0x2233ae){
_0x4412d9['each'](_0x860002,function(_0x395152,_0xc23d67){
var _0x1ea379=_0x4412d9['isFunction'](_0xcc34ab[_0xc23d67[0x4]])&&_0xcc34ab[_0xc23d67[0x4]];
_0x344a7c[_0xc23d67[0x1]](function(){
var _0xd3560f=_0x1ea379&&_0x1ea379['apply'](this,arguments);
_0xd3560f&&_0x4412d9['isFunction'](_0xd3560f['promise'])?_0xd3560f['promise']()['progress'](_0x2233ae['notify'])['done'](_0x2233ae['resolve'])['fail'](_0x2233ae['reject']):_0x2233ae[_0xc23d67[0x0]+'With'](this,_0x1ea379?[_0xd3560f]:arguments);

});

});
_0xcc34ab=null;

})['promise']();

},'then':function(_0x5cb068,_0x34fd7c,_0x5348f8){
function _0x4998d8(_0x1921ae,_0x2d62e2,_0x3b7089,_0x53eca7){
return function(){
var _0x4bd0f8=this,_0x2d0cfb=arguments,_0x4e1909=function(){
var _0xebda57,_0x49a5dd;
if(!(_0x1921ae<_0x51b383)){
if(_0xebda57=_0x3b7089['apply'](_0x4bd0f8,_0x2d0cfb),_0xebda57===_0x2d62e2['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x49a5dd=_0xebda57&&('object'==typeof _0xebda57||'function'==typeof _0xebda57)&&_0xebda57['then'];
_0x4412d9['isFunction'](_0x49a5dd)?_0x53eca7?_0x49a5dd['call'](_0xebda57,_0x4998d8(_0x51b383,_0x2d62e2,_0x46870c,_0x53eca7),_0x4998d8(_0x51b383,_0x2d62e2,_0x5b08a6,_0x53eca7)):(_0x51b383++,_0x49a5dd['call'](_0xebda57,_0x4998d8(_0x51b383,_0x2d62e2,_0x46870c,_0x53eca7),_0x4998d8(_0x51b383,_0x2d62e2,_0x5b08a6,_0x53eca7),_0x4998d8(_0x51b383,_0x2d62e2,_0x46870c,_0x2d62e2['notifyWith']))):(_0x3b7089!==_0x46870c&&(_0x4bd0f8=void 0x0,_0x2d0cfb=[_0xebda57]),(_0x53eca7||_0x2d62e2['resolveWith'])(_0x4bd0f8,_0x2d0cfb));

}
},_0x5ecfc5=_0x53eca7?_0x4e1909:function(){
try{
_0x4e1909();

}catch(_0x2ceed3){
_0x4412d9['Deferred']['exceptionHook']&&_0x4412d9['Deferred']['exceptionHook'](_0x2ceed3,_0x5ecfc5['stackTrace']),_0x1921ae+0x1>=_0x51b383&&(_0x3b7089!==_0x5b08a6&&(_0x4bd0f8=void 0x0,_0x2d0cfb=[_0x2ceed3]),_0x2d62e2['rejectWith'](_0x4bd0f8,_0x2d0cfb));

}
};
_0x1921ae?_0x5ecfc5():(_0x4412d9['Deferred']['getStackHook']&&(_0x5ecfc5['stackTrace']=_0x4412d9['Deferred']['getStackHook']()),_0x1084c9['setTimeout'](_0x5ecfc5));

};

}var _0x51b383=0x0;
return _0x4412d9['Deferred'](function(_0x4b8247){
_0x860002[0x0][0x3]['add'](_0x4998d8(0x0,_0x4b8247,_0x4412d9['isFunction'](_0x5348f8)?_0x5348f8:_0x46870c,_0x4b8247['notifyWith']));
_0x860002[0x1][0x3]['add'](_0x4998d8(0x0,_0x4b8247,_0x4412d9['isFunction'](_0x5cb068)?_0x5cb068:_0x46870c));
_0x860002[0x2][0x3]['add'](_0x4998d8(0x0,_0x4b8247,_0x4412d9['isFunction'](_0x34fd7c)?_0x34fd7c:_0x5b08a6));

})['promise']();

},'promise':function(_0xd78c32){
return null!=_0xd78c32?_0x4412d9['extend'](_0xd78c32,_0x4d87da):_0x4d87da;

}
},_0x344a7c={

};
return _0x4412d9['each'](_0x860002,function(_0x2af7cd,_0x2af8b3){
var _0x4e4929=_0x2af8b3[0x2],_0x4e4c2c=_0x2af8b3[0x5];
_0x4d87da[_0x2af8b3[0x1]]=_0x4e4929['add'];
_0x4e4c2c&&_0x4e4929['add'](function(){
_0x13241e=_0x4e4c2c;

},_0x860002[0x3-_0x2af7cd][0x2]['disable'],_0x860002[0x0][0x2]['lock']);
_0x4e4929['add'](_0x2af8b3[0x3]['fire']);
_0x344a7c[_0x2af8b3[0x0]]=function(){
return _0x344a7c[_0x2af8b3[0x0]+'With'](this===_0x344a7c?void 0x0:this,arguments),this;

};
_0x344a7c[_0x2af8b3[0x0]+'With']=_0x4e4929['fireWith'];

}),_0x4d87da['promise'](_0x344a7c),_0x25b979&&_0x25b979['call'](_0x344a7c,_0x344a7c),_0x344a7c;

},'when':function(_0x13b9cf){
var _0x3f04ba=arguments['length'],_0x235c0d=_0x3f04ba,_0x1555ab=Array(_0x235c0d),_0x2dc9d4=_0x1db5de['call'](arguments),_0x42d3a7=_0x4412d9['Deferred'](),_0x5650be=function(_0xf0e4b1){
return function(_0x32030f){
_0x1555ab[_0xf0e4b1]=this;
_0x2dc9d4[_0xf0e4b1]=0x1<arguments['length']?_0x1db5de['call'](arguments):_0x32030f;
--_0x3f04ba||_0x42d3a7['resolveWith'](_0x1555ab,_0x2dc9d4);

};

};
if(0x1>=_0x3f04ba&&(_0x3d75d7(_0x13b9cf,_0x42d3a7['done'](_0x5650be(_0x235c0d))['resolve'],_0x42d3a7['reject'],!_0x3f04ba),'pending'===_0x42d3a7['state']()||_0x4412d9['isFunction'](_0x2dc9d4[_0x235c0d]&&_0x2dc9d4[_0x235c0d]['then'])))return _0x42d3a7['then']();
for(;
_0x235c0d--;
)_0x3d75d7(_0x2dc9d4[_0x235c0d],_0x5650be(_0x235c0d),_0x42d3a7['reject']);
return _0x42d3a7['promise']();

}
});
var _0x3ef182=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x4412d9['Deferred']['exceptionHook']=function(_0xe1070a,_0x45c969){
_0x1084c9['console']&&_0x1084c9['console']['warn']&&_0xe1070a&&_0x3ef182['test'](_0xe1070a['name'])&&_0x1084c9['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0xe1070a['message'],_0xe1070a['stack'],_0x45c969);

};
_0x4412d9['readyException']=function(_0x97166c){
_0x1084c9['setTimeout'](function(){
throw _0x97166c;

});

};
var _0x178ba1=_0x4412d9['Deferred']();
_0x4412d9['fn']['ready']=function(_0x303300){
return _0x178ba1['then'](_0x303300)['catch'](function(_0x3fcf85){
_0x4412d9['readyException'](_0x3fcf85);

}),this;

};
_0x4412d9['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x4a4fe7){
(!0x0===_0x4a4fe7?--_0x4412d9['readyWait']:_0x4412d9['isReady'])||(_0x4412d9['isReady']=!0x0,!0x0!==_0x4a4fe7&&0x0<--_0x4412d9['readyWait']||_0x178ba1['resolveWith'](_0x19a732,[_0x4412d9]));

}
});
_0x4412d9['ready']['then']=_0x178ba1['then'];
'complete'===_0x19a732['readyState']||'loading'!==_0x19a732['readyState']&&!_0x19a732['documentElement']['doScroll']?_0x1084c9['setTimeout'](_0x4412d9['ready']):(_0x19a732['addEventListener']('DOMContentLoaded',_0x5cb43f),_0x1084c9['addEventListener']('load',_0x5cb43f));
var _0x20b398=function(_0x2cd7d0,_0x7d5a83,_0x1f11a0,_0x3cdc95,_0x5ecfac,_0x525349,_0x40fd74){
var _0xdc3fa9=0x0,_0x5c8100=_0x2cd7d0['length'],_0x1b1cb0=null==_0x1f11a0;
if('object'===_0x4412d9['type'](_0x1f11a0))for(_0xdc3fa9 in(_0x5ecfac=!0x0,_0x1f11a0))_0x20b398(_0x2cd7d0,_0x7d5a83,_0xdc3fa9,_0x1f11a0[_0xdc3fa9],!0x0,_0x525349,_0x40fd74);
else if(void 0x0!==_0x3cdc95&&(_0x5ecfac=!0x0,_0x4412d9['isFunction'](_0x3cdc95)||(_0x40fd74=!0x0),_0x1b1cb0&&(_0x40fd74?(_0x7d5a83['call'](_0x2cd7d0,_0x3cdc95),_0x7d5a83=null):(_0x1b1cb0=_0x7d5a83,_0x7d5a83=function(_0x288bd5,_0x1c1353,_0x1e25dc){
return _0x1b1cb0['call'](_0x4412d9(_0x288bd5),_0x1e25dc);

})),_0x7d5a83))for(;
_0xdc3fa9<_0x5c8100;
_0xdc3fa9++)_0x7d5a83(_0x2cd7d0[_0xdc3fa9],_0x1f11a0,_0x40fd74?_0x3cdc95:_0x3cdc95['call'](_0x2cd7d0[_0xdc3fa9],_0xdc3fa9,_0x7d5a83(_0x2cd7d0[_0xdc3fa9],_0x1f11a0)));
return _0x5ecfac?_0x2cd7d0:_0x1b1cb0?_0x7d5a83['call'](_0x2cd7d0):_0x5c8100?_0x7d5a83(_0x2cd7d0[0x0],_0x1f11a0):_0x525349;

},_0x42ebdd=function(_0x3339ea){
return 0x1===_0x3339ea['nodeType']||0x9===_0x3339ea['nodeType']||!+_0x3339ea['nodeType'];

};
_0x20f0ca['uid']=0x1;
_0x20f0ca['prototype']={
'cache':function(_0x13d0c3){
var _0x4409bc=_0x13d0c3[this['expando']];
return _0x4409bc||(_0x4409bc={

},_0x42ebdd(_0x13d0c3)&&(_0x13d0c3['nodeType']?_0x13d0c3[this['expando']]=_0x4409bc:Object['defineProperty'](_0x13d0c3,this['expando'],{
'value':_0x4409bc,'configurable':!0x0
}))),_0x4409bc;

},'set':function(_0x19e6f8,_0x19b280,_0x4a4343){
var _0x570646;
_0x19e6f8=this['cache'](_0x19e6f8);
if('string'==typeof _0x19b280)_0x19e6f8[_0x4412d9['camelCase'](_0x19b280)]=_0x4a4343;
else for(_0x570646 in _0x19b280)_0x19e6f8[_0x4412d9['camelCase'](_0x570646)]=_0x19b280[_0x570646];
return _0x19e6f8;

},'get':function(_0x303de1,_0x1febc4){
return void 0x0===_0x1febc4?this['cache'](_0x303de1):_0x303de1[this['expando']]&&_0x303de1[this['expando']][_0x4412d9['camelCase'](_0x1febc4)];

},'access':function(_0x1925e2,_0x1f670,_0x25eb82){
return void 0x0===_0x1f670||_0x1f670&&'string'==typeof _0x1f670&&void 0x0===_0x25eb82?this['get'](_0x1925e2,_0x1f670):(this['set'](_0x1925e2,_0x1f670,_0x25eb82),void 0x0!==_0x25eb82?_0x25eb82:_0x1f670);

},'remove':function(_0x457c67,_0x28bab2){
var _0x10d799,_0xd7cfb7=_0x457c67[this['expando']];
if(void 0x0!==_0xd7cfb7){
if(void 0x0!==_0x28bab2){
Array['isArray'](_0x28bab2)?_0x28bab2=_0x28bab2['map'](_0x4412d9['camelCase']):(_0x28bab2=_0x4412d9['camelCase'](_0x28bab2),_0x28bab2=_0x28bab2 in _0xd7cfb7?[_0x28bab2]:_0x28bab2['match'](_0x5940ff)||[]);
for(_0x10d799=_0x28bab2['length'];
_0x10d799--;
)delete _0xd7cfb7[_0x28bab2[_0x10d799]];

}(void 0x0===_0x28bab2||_0x4412d9['isEmptyObject'](_0xd7cfb7))&&(_0x457c67['nodeType']?_0x457c67[this['expando']]=void 0x0:delete _0x457c67[this['expando']]);

}
},'hasData':function(_0x2ff8f0){
_0x2ff8f0=_0x2ff8f0[this['expando']];
return void 0x0!==_0x2ff8f0&&!_0x4412d9['isEmptyObject'](_0x2ff8f0);

}
};
var _0x14b923=new _0x20f0ca(),_0x2c8d13=new _0x20f0ca(),_0x176009=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x8f99d6=/[A-Z]/g;
_0x4412d9['extend']({
'hasData':function(_0x15fb78){
return _0x2c8d13['hasData'](_0x15fb78)||_0x14b923['hasData'](_0x15fb78);

},'data':function(_0x243700,_0x5d6c68,_0x3c7471){
return _0x2c8d13['access'](_0x243700,_0x5d6c68,_0x3c7471);

},'removeData':function(_0x34ff71,_0x3e0c2a){
_0x2c8d13['remove'](_0x34ff71,_0x3e0c2a);

},'_data':function(_0x20a0b8,_0x3e5d70,_0x1b4bc3){
return _0x14b923['access'](_0x20a0b8,_0x3e5d70,_0x1b4bc3);

},'_removeData':function(_0x185c7e,_0x9d27e2){
_0x14b923['remove'](_0x185c7e,_0x9d27e2);

}
});
_0x4412d9['fn']['extend']({
'data':function(_0x573fe0,_0xc613bc){
var _0x3532f0,_0x29d4c6,_0x5854f4,_0x6c15c3=this[0x0],_0x404eb8=_0x6c15c3&&_0x6c15c3['attributes'];
if(void 0x0===_0x573fe0){
if(this['length']&&(_0x5854f4=_0x2c8d13['get'](_0x6c15c3),0x1===_0x6c15c3['nodeType']&&!_0x14b923['get'](_0x6c15c3,'hasDataAttrs'))){
for(_0x3532f0=_0x404eb8['length'];
_0x3532f0--;
)_0x404eb8[_0x3532f0]&&(_0x29d4c6=_0x404eb8[_0x3532f0]['name'],0x0===_0x29d4c6['indexOf']('data-')&&(_0x29d4c6=_0x4412d9['camelCase'](_0x29d4c6['slice'](0x5)),_0x2dde37(_0x6c15c3,_0x29d4c6,_0x5854f4[_0x29d4c6])));
_0x14b923['set'](_0x6c15c3,'hasDataAttrs',!0x0);

}return _0x5854f4;

}return'object'==typeof _0x573fe0?this['each'](function(){
_0x2c8d13['set'](this,_0x573fe0);

}):_0x20b398(this,function(_0x16ff39){
var _0x25965b;
if(_0x6c15c3&&void 0x0===_0x16ff39){
if((_0x25965b=_0x2c8d13['get'](_0x6c15c3,_0x573fe0),void 0x0!==_0x25965b)||(_0x25965b=_0x2dde37(_0x6c15c3,_0x573fe0),void 0x0!==_0x25965b))return _0x25965b;

}else this['each'](function(){
_0x2c8d13['set'](this,_0x573fe0,_0x16ff39);

});

},null,_0xc613bc,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x39cfe8){
return this['each'](function(){
_0x2c8d13['remove'](this,_0x39cfe8);

});

}
});
_0x4412d9['extend']({
'queue':function(_0x19a510,_0x1c6a72,_0x3f4821){
var _0x15ba09;
if(_0x19a510)return _0x1c6a72=(_0x1c6a72||'fx')+'queue',_0x15ba09=_0x14b923['get'](_0x19a510,_0x1c6a72),_0x3f4821&&(!_0x15ba09||Array['isArray'](_0x3f4821)?_0x15ba09=_0x14b923['access'](_0x19a510,_0x1c6a72,_0x4412d9['makeArray'](_0x3f4821)):_0x15ba09['push'](_0x3f4821)),_0x15ba09||[];

},'dequeue':function(_0x453a58,_0x2dd681){
_0x2dd681=_0x2dd681||'fx';
var _0x532eec=_0x4412d9['queue'](_0x453a58,_0x2dd681),_0x13bb7f=_0x532eec['length'],_0x5a3824=_0x532eec['shift'](),_0x4cb136=_0x4412d9['_queueHooks'](_0x453a58,_0x2dd681),_0x1dcaf4=function(){
_0x4412d9['dequeue'](_0x453a58,_0x2dd681);

};
'inprogress'===_0x5a3824&&(_0x5a3824=_0x532eec['shift'](),_0x13bb7f--);
_0x5a3824&&('fx'===_0x2dd681&&_0x532eec['unshift']('inprogress'),delete _0x4cb136['stop'],_0x5a3824['call'](_0x453a58,_0x1dcaf4,_0x4cb136));
!_0x13bb7f&&_0x4cb136&&_0x4cb136['empty']['fire']();

},'_queueHooks':function(_0x28845f,_0x23f13d){
var _0x4483ff=_0x23f13d+'queueHooks';
return _0x14b923['get'](_0x28845f,_0x4483ff)||_0x14b923['access'](_0x28845f,_0x4483ff,{
'empty':_0x4412d9['Callbacks']('once\x20memory')['add'](function(){
_0x14b923['remove'](_0x28845f,[_0x23f13d+'queue',_0x4483ff]);

})
});

}
});
_0x4412d9['fn']['extend']({
'queue':function(_0x453fd3,_0x106587){
var _0x409c59=0x2;
return'string'!=typeof _0x453fd3&&(_0x106587=_0x453fd3,_0x453fd3='fx',_0x409c59--),arguments['length']<_0x409c59?_0x4412d9['queue'](this[0x0],_0x453fd3):void 0x0===_0x106587?this:this['each'](function(){
var _0x3c78f5=_0x4412d9['queue'](this,_0x453fd3,_0x106587);
_0x4412d9['_queueHooks'](this,_0x453fd3);
'fx'===_0x453fd3&&'inprogress'!==_0x3c78f5[0x0]&&_0x4412d9['dequeue'](this,_0x453fd3);

});

},'dequeue':function(_0x2894f5){
return this['each'](function(){
_0x4412d9['dequeue'](this,_0x2894f5);

});

},'clearQueue':function(_0x3f15ed){
return this['queue'](_0x3f15ed||'fx',[]);

},'promise':function(_0x3c7212,_0x395068){
var _0x4745e8,_0x25fb06=0x1,_0x3dfa78=_0x4412d9['Deferred'](),_0x25c034=this,_0x22978c=this['length'],_0x4bf22a=function(){
--_0x25fb06||_0x3dfa78['resolveWith'](_0x25c034,[_0x25c034]);

};
'string'!=typeof _0x3c7212&&(_0x395068=_0x3c7212,_0x3c7212=void 0x0);
for(_0x3c7212=_0x3c7212||'fx';
_0x22978c--;
)(_0x4745e8=_0x14b923['get'](_0x25c034[_0x22978c],_0x3c7212+'queueHooks'))&&_0x4745e8['empty']&&(_0x25fb06++,_0x4745e8['empty']['add'](_0x4bf22a));
return _0x4bf22a(),_0x3dfa78['promise'](_0x395068);

}
});
var _0x19c232=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x258e7f=RegExp('^(?:([+-])=|)('+_0x19c232+')([a-z%]*)$','i'),_0x474b19=['Top','Right','Bottom','Left'],_0xaa12df=function(_0x1d725d,_0x18c089){
return _0x1d725d=_0x18c089||_0x1d725d,'none'===_0x1d725d['style']['display']||''===_0x1d725d['style']['display']&&_0x4412d9['contains'](_0x1d725d['ownerDocument'],_0x1d725d)&&'none'===_0x4412d9['css'](_0x1d725d,'display');

},_0x20e857=function(_0x1cbf1e,_0x23ec52,_0x118c03,_0x21736b){
var _0x5e87af,_0x44c16a={

};
for(_0x5e87af in _0x23ec52)_0x44c16a[_0x5e87af]=_0x1cbf1e['style'][_0x5e87af],_0x1cbf1e['style'][_0x5e87af]=_0x23ec52[_0x5e87af];
_0x118c03=_0x118c03['apply'](_0x1cbf1e,_0x21736b||[]);
for(_0x5e87af in _0x23ec52)_0x1cbf1e['style'][_0x5e87af]=_0x44c16a[_0x5e87af];
return _0x118c03;

},_0x2a2d4d={

};
_0x4412d9['fn']['extend']({
'show':function(){
return _0x11533f(this,!0x0);

},'hide':function(){
return _0x11533f(this);

},'toggle':function(_0x223f27){
return'boolean'==typeof _0x223f27?_0x223f27?this['show']():this['hide']():this['each'](function(){
_0xaa12df(this)?_0x4412d9(this)['show']():_0x4412d9(this)['hide']();

});

}
});
var _0x2da853=/^(?:checkbox|radio)$/i,_0x21b394=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x5d10ed=/^$|\/(?:java|ecma)script/i,_0x256184={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x256184['optgroup']=_0x256184['option'];
_0x256184['tbody']=_0x256184['tfoot']=_0x256184['colgroup']=_0x256184['caption']=_0x256184['thead'];
_0x256184['th']=_0x256184['td'];
var _0x5a3d41=/<|&#?\w+;
/,_0x578f95=_0x19a732['createDocumentFragment']()['appendChild'](_0x19a732['createElement']('div')),_0xe0da22=_0x19a732['createElement']('input');
_0xe0da22['setAttribute']('type','radio');
_0xe0da22['setAttribute']('checked','checked');
_0xe0da22['setAttribute']('name','t');
_0x578f95['appendChild'](_0xe0da22);
_0x474750['checkClone']=_0x578f95['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x578f95['innerHTML']='<textarea>x</textarea>';
_0x474750['noCloneChecked']=!!_0x578f95['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x37938b=_0x19a732['documentElement'],_0x364283=/^key/,_0x21ec46=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x51267a=/^([^.]*)(?:\.(.+)|)/;
_0x4412d9['event']={
'global':{

},'add':function(_0x135e90,_0x3a5bc0,_0xdd26e9,_0x352e14,_0x348b65){
var _0x517f50,_0x19639a,_0x5cfde2,_0x2bb572,_0x210cb3,_0x44ca35,_0xb649ab,_0xa54d8d,_0x54ddfd,_0x1f4778;
if(_0x210cb3=_0x14b923['get'](_0x135e90)){
_0xdd26e9['handler']&&(_0x517f50=_0xdd26e9,_0xdd26e9=_0x517f50['handler'],_0x348b65=_0x517f50['selector']);
_0x348b65&&_0x4412d9['find']['matchesSelector'](_0x37938b,_0x348b65);
_0xdd26e9['guid']||(_0xdd26e9['guid']=_0x4412d9['guid']++);
(_0x2bb572=_0x210cb3['events'])||(_0x2bb572=_0x210cb3['events']={

});
(_0x19639a=_0x210cb3['handle'])||(_0x19639a=_0x210cb3['handle']=function(_0xb869c3){
return'undefined'!=typeof _0x4412d9&&_0x4412d9['event']['triggered']!==_0xb869c3['type']?_0x4412d9['event']['dispatch']['apply'](_0x135e90,arguments):void 0x0;

});
_0x3a5bc0=(_0x3a5bc0||'')['match'](_0x5940ff)||[''];
for(_0x210cb3=_0x3a5bc0['length'];
_0x210cb3--;
)_0x5cfde2=_0x51267a['exec'](_0x3a5bc0[_0x210cb3])||[],_0x54ddfd=_0x1f4778=_0x5cfde2[0x1],_0x5cfde2=(_0x5cfde2[0x2]||'')['split']('.')['sort'](),_0x54ddfd&&(_0xb649ab=_0x4412d9['event']['special'][_0x54ddfd]||{

},_0x54ddfd=(_0x348b65?_0xb649ab['delegateType']:_0xb649ab['bindType'])||_0x54ddfd,_0xb649ab=_0x4412d9['event']['special'][_0x54ddfd]||{

},_0x44ca35=_0x4412d9['extend']({
'type':_0x54ddfd,'origType':_0x1f4778,'data':_0x352e14,'handler':_0xdd26e9,'guid':_0xdd26e9['guid'],'selector':_0x348b65,'needsContext':_0x348b65&&_0x4412d9['expr']['match']['needsContext']['test'](_0x348b65),'namespace':_0x5cfde2['join']('.')
},_0x517f50),(_0xa54d8d=_0x2bb572[_0x54ddfd])||(_0xa54d8d=_0x2bb572[_0x54ddfd]=[],_0xa54d8d['delegateCount']=0x0,_0xb649ab['setup']&&!0x1!==_0xb649ab['setup']['call'](_0x135e90,_0x352e14,_0x5cfde2,_0x19639a)||_0x135e90['addEventListener']&&_0x135e90['addEventListener'](_0x54ddfd,_0x19639a)),_0xb649ab['add']&&(_0xb649ab['add']['call'](_0x135e90,_0x44ca35),_0x44ca35['handler']['guid']||(_0x44ca35['handler']['guid']=_0xdd26e9['guid'])),_0x348b65?_0xa54d8d['splice'](_0xa54d8d['delegateCount']++,0x0,_0x44ca35):_0xa54d8d['push'](_0x44ca35),_0x4412d9['event']['global'][_0x54ddfd]=!0x0);

}
},'remove':function(_0x307d7b,_0x332183,_0x3c92c3,_0x1af721,_0xe82a32){
var _0x30a2b3,_0x47d3a0,_0x4e9bd9,_0x593b09,_0x130532,_0x5e36ff,_0x599cea,_0x4b6a24,_0x1be708,_0x582916,_0x1147a7,_0x4aa433=_0x14b923['hasData'](_0x307d7b)&&_0x14b923['get'](_0x307d7b);
if(_0x4aa433&&(_0x593b09=_0x4aa433['events'])){
_0x332183=(_0x332183||'')['match'](_0x5940ff)||[''];
for(_0x130532=_0x332183['length'];
_0x130532--;
)if(_0x4e9bd9=_0x51267a['exec'](_0x332183[_0x130532])||[],_0x1be708=_0x1147a7=_0x4e9bd9[0x1],_0x582916=(_0x4e9bd9[0x2]||'')['split']('.')['sort'](),_0x1be708){
_0x599cea=_0x4412d9['event']['special'][_0x1be708]||{

};
_0x1be708=(_0x1af721?_0x599cea['delegateType']:_0x599cea['bindType'])||_0x1be708;
_0x4b6a24=_0x593b09[_0x1be708]||[];
_0x4e9bd9=_0x4e9bd9[0x2]&&RegExp('(^|\x5c.)'+_0x582916['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x47d3a0=_0x30a2b3=_0x4b6a24['length'];
_0x30a2b3--;
)_0x5e36ff=_0x4b6a24[_0x30a2b3],!_0xe82a32&&_0x1147a7!==_0x5e36ff['origType']||_0x3c92c3&&_0x3c92c3['guid']!==_0x5e36ff['guid']||_0x4e9bd9&&!_0x4e9bd9['test'](_0x5e36ff['namespace'])||_0x1af721&&_0x1af721!==_0x5e36ff['selector']&&('**'!==_0x1af721||!_0x5e36ff['selector'])||(_0x4b6a24['splice'](_0x30a2b3,0x1),_0x5e36ff['selector']&&_0x4b6a24['delegateCount']--,_0x599cea['remove']&&_0x599cea['remove']['call'](_0x307d7b,_0x5e36ff));
_0x47d3a0&&!_0x4b6a24['length']&&(_0x599cea['teardown']&&!0x1!==_0x599cea['teardown']['call'](_0x307d7b,_0x582916,_0x4aa433['handle'])||_0x4412d9['removeEvent'](_0x307d7b,_0x1be708,_0x4aa433['handle']),delete _0x593b09[_0x1be708]);

}else for(_0x1be708 in _0x593b09)_0x4412d9['event']['remove'](_0x307d7b,_0x1be708+_0x332183[_0x130532],_0x3c92c3,_0x1af721,!0x0);
_0x4412d9['isEmptyObject'](_0x593b09)&&_0x14b923['remove'](_0x307d7b,'handle\x20events');

}
},'dispatch':function(_0x5cd16b){
var _0x4d7cd7=_0x4412d9['event']['fix'](_0x5cd16b),_0x398f75,_0x37a0a3,_0x1eb976,_0xb9c3cc,_0x4eea81,_0x364a4a,_0x57f0f5=Array(arguments['length']);
_0x37a0a3=(_0x14b923['get'](this,'events')||{

})[_0x4d7cd7['type']]||[];
var _0x5daa68=_0x4412d9['event']['special'][_0x4d7cd7['type']]||{

};
_0x57f0f5[0x0]=_0x4d7cd7;
for(_0x398f75=0x1;
_0x398f75<arguments['length'];
_0x398f75++)_0x57f0f5[_0x398f75]=arguments[_0x398f75];
if(_0x4d7cd7['delegateTarget']=this,!_0x5daa68['preDispatch']||!0x1!==_0x5daa68['preDispatch']['call'](this,_0x4d7cd7)){
_0x364a4a=_0x4412d9['event']['handlers']['call'](this,_0x4d7cd7,_0x37a0a3);
for(_0x398f75=0x0;
(_0xb9c3cc=_0x364a4a[_0x398f75++])&&!_0x4d7cd7['isPropagationStopped']();
){
_0x4d7cd7['currentTarget']=_0xb9c3cc['elem'];
for(_0x37a0a3=0x0;
(_0x4eea81=_0xb9c3cc['handlers'][_0x37a0a3++])&&!_0x4d7cd7['isImmediatePropagationStopped']();
)_0x4d7cd7['rnamespace']&&!_0x4d7cd7['rnamespace']['test'](_0x4eea81['namespace'])||(_0x4d7cd7['handleObj']=_0x4eea81,_0x4d7cd7['data']=_0x4eea81['data'],_0x1eb976=((_0x4412d9['event']['special'][_0x4eea81['origType']]||{

})['handle']||_0x4eea81['handler'])['apply'](_0xb9c3cc['elem'],_0x57f0f5),void 0x0!==_0x1eb976&&!0x1===(_0x4d7cd7['result']=_0x1eb976)&&(_0x4d7cd7['preventDefault'](),_0x4d7cd7['stopPropagation']()));

}return _0x5daa68['postDispatch']&&_0x5daa68['postDispatch']['call'](this,_0x4d7cd7),_0x4d7cd7['result'];

}
},'handlers':function(_0x4af5d8,_0x47f4ac){
var _0x442245,_0x5e118a,_0x381a36,_0x59f098,_0x5b315e,_0x4661d6=[],_0x2f1bab=_0x47f4ac['delegateCount'],_0xaf4ac5=_0x4af5d8['target'];
if(_0x2f1bab&&_0xaf4ac5['nodeType']&&!('click'===_0x4af5d8['type']&&0x1<=_0x4af5d8['button']))for(;
_0xaf4ac5!==this;
_0xaf4ac5=_0xaf4ac5['parentNode']||this)if(0x1===_0xaf4ac5['nodeType']&&('click'!==_0x4af5d8['type']||!0x0!==_0xaf4ac5['disabled'])){
_0x59f098=[];
_0x5b315e={

};
for(_0x442245=0x0;
_0x442245<_0x2f1bab;
_0x442245++)_0x5e118a=_0x47f4ac[_0x442245],_0x381a36=_0x5e118a['selector']+'\x20',void 0x0===_0x5b315e[_0x381a36]&&(_0x5b315e[_0x381a36]=_0x5e118a['needsContext']?-0x1<_0x4412d9(_0x381a36,this)['index'](_0xaf4ac5):_0x4412d9['find'](_0x381a36,this,null,[_0xaf4ac5])['length']),_0x5b315e[_0x381a36]&&_0x59f098['push'](_0x5e118a);
_0x59f098['length']&&_0x4661d6['push']({
'elem':_0xaf4ac5,'handlers':_0x59f098
});

}return _0xaf4ac5=this,_0x2f1bab<_0x47f4ac['length']&&_0x4661d6['push']({
'elem':_0xaf4ac5,'handlers':_0x47f4ac['slice'](_0x2f1bab)
}),_0x4661d6;

},'addProp':function(_0x1ec53e,_0x37d4ec){
Object['defineProperty'](_0x4412d9['Event']['prototype'],_0x1ec53e,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x4412d9['isFunction'](_0x37d4ec)?function(){
if(this['originalEvent'])return _0x37d4ec(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x1ec53e];

},'set':function(_0x4f82d6){
Object['defineProperty'](this,_0x1ec53e,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x4f82d6
});

}
});

},'fix':function(_0xe6ca34){
return _0xe6ca34[_0x4412d9['expando']]?_0xe6ca34:new _0x4412d9['Event'](_0xe6ca34);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x485cd1()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x485cd1()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x4a5979(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x2c71d4){
return _0x4a5979(_0x2c71d4['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x22087f){
void 0x0!==_0x22087f['result']&&_0x22087f['originalEvent']&&(_0x22087f['originalEvent']['returnValue']=_0x22087f['result']);

}
}
}
};
_0x4412d9['removeEvent']=function(_0x568f4c,_0x28a291,_0xc40c24){
_0x568f4c['removeEventListener']&&_0x568f4c['removeEventListener'](_0x28a291,_0xc40c24);

};
_0x4412d9['Event']=function(_0x29f6c1,_0x25761c){
return this instanceof _0x4412d9['Event']?(_0x29f6c1&&_0x29f6c1['type']?(this['originalEvent']=_0x29f6c1,this['type']=_0x29f6c1['type'],this['isDefaultPrevented']=_0x29f6c1['defaultPrevented']||void 0x0===_0x29f6c1['defaultPrevented']&&!0x1===_0x29f6c1['returnValue']?_0x2abf5b:_0xb8c2b1,this['target']=_0x29f6c1['target']&&0x3===_0x29f6c1['target']['nodeType']?_0x29f6c1['target']['parentNode']:_0x29f6c1['target'],this['currentTarget']=_0x29f6c1['currentTarget'],this['relatedTarget']=_0x29f6c1['relatedTarget']):this['type']=_0x29f6c1,_0x25761c&&_0x4412d9['extend'](this,_0x25761c),this['timeStamp']=_0x29f6c1&&_0x29f6c1['timeStamp']||_0x4412d9['now'](),void(this[_0x4412d9['expando']]=!0x0)):new _0x4412d9['Event'](_0x29f6c1,_0x25761c);

};
_0x4412d9['Event']['prototype']={
'constructor':_0x4412d9['Event'],'isDefaultPrevented':_0xb8c2b1,'isPropagationStopped':_0xb8c2b1,'isImmediatePropagationStopped':_0xb8c2b1,'isSimulated':!0x1,'preventDefault':function(){
var _0x53bd1d=this['originalEvent'];
this['isDefaultPrevented']=_0x2abf5b;
_0x53bd1d&&!this['isSimulated']&&_0x53bd1d['preventDefault']();

},'stopPropagation':function(){
var _0x3b367f=this['originalEvent'];
this['isPropagationStopped']=_0x2abf5b;
_0x3b367f&&!this['isSimulated']&&_0x3b367f['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0xbba363=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x2abf5b;
_0xbba363&&!this['isSimulated']&&_0xbba363['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x4412d9['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x5d8a00){
var _0x582c5a=_0x5d8a00['button'];
return null==_0x5d8a00['which']&&_0x364283['test'](_0x5d8a00['type'])?null!=_0x5d8a00['charCode']?_0x5d8a00['charCode']:_0x5d8a00['keyCode']:!_0x5d8a00['which']&&void 0x0!==_0x582c5a&&_0x21ec46['test'](_0x5d8a00['type'])?0x1&_0x582c5a?0x1:0x2&_0x582c5a?0x3:0x4&_0x582c5a?0x2:0x0:_0x5d8a00['which'];

}
},_0x4412d9['event']['addProp']);
_0x4412d9['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x1d2185,_0x15b4e1){
_0x4412d9['event']['special'][_0x1d2185]={
'delegateType':_0x15b4e1,'bindType':_0x15b4e1,'handle':function(_0x4de508){
var _0x5474b4,_0x37deba=_0x4de508['relatedTarget'],_0x4901c4=_0x4de508['handleObj'];
return _0x37deba&&(_0x37deba===this||_0x4412d9['contains'](this,_0x37deba))||(_0x4de508['type']=_0x4901c4['origType'],_0x5474b4=_0x4901c4['handler']['apply'](this,arguments),_0x4de508['type']=_0x15b4e1),_0x5474b4;

}
};

});
_0x4412d9['fn']['extend']({
'on':function(_0x467325,_0x5d4123,_0x3ee892,_0xb6ffa4){
return _0x4061c8(this,_0x467325,_0x5d4123,_0x3ee892,_0xb6ffa4);

},'one':function(_0x1391a6,_0x12866d,_0x32ad8a,_0x5e205c){
return _0x4061c8(this,_0x1391a6,_0x12866d,_0x32ad8a,_0x5e205c,0x1);

},'off':function(_0x177248,_0x510796,_0x52c103){
var _0x575135,_0x30af2e;
if(_0x177248&&_0x177248['preventDefault']&&_0x177248['handleObj'])return _0x575135=_0x177248['handleObj'],_0x4412d9(_0x177248['delegateTarget'])['off'](_0x575135['namespace']?_0x575135['origType']+'.'+_0x575135['namespace']:_0x575135['origType'],_0x575135['selector'],_0x575135['handler']),this;
if('object'==typeof _0x177248){
for(_0x30af2e in _0x177248)this['off'](_0x30af2e,_0x510796,_0x177248[_0x30af2e]);
return this;

}return!0x1!==_0x510796&&'function'!=typeof _0x510796||(_0x52c103=_0x510796,_0x510796=void 0x0),!0x1===_0x52c103&&(_0x52c103=_0xb8c2b1),this['each'](function(){
_0x4412d9['event']['remove'](this,_0x177248,_0x52c103,_0x510796);

});

}
});
var _0x1d8659=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x4fcd79=/<script|<style|<link/i,_0x4aaff8=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x4f594e=/^true\/(.*)/,_0x1db229=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x4412d9['extend']({
'htmlPrefilter':function(_0x3012f9){
return _0x3012f9['replace'](_0x1d8659,'<$1></$2>');

},'clone':function(_0x535d07,_0x5da93a,_0x42c8f3){
var _0x4ac7fa,_0xff4e57,_0x1d2899,_0x38c1db,_0x462372=_0x535d07['cloneNode'](!0x0),_0x3be988=_0x4412d9['contains'](_0x535d07['ownerDocument'],_0x535d07);
if(!_0x474750['noCloneChecked']&&!(0x1!==_0x535d07['nodeType']&&0xb!==_0x535d07['nodeType']||_0x4412d9['isXMLDoc'](_0x535d07))){
_0x38c1db=_0x44fbe2(_0x462372);
_0x1d2899=_0x44fbe2(_0x535d07);
_0x4ac7fa=0x0;
for(_0xff4e57=_0x1d2899['length'];
_0x4ac7fa<_0xff4e57;
_0x4ac7fa++){
var _0x143095=_0x1d2899[_0x4ac7fa],_0x3d4f9e=_0x38c1db[_0x4ac7fa],_0x3fa00a=_0x3d4f9e['nodeName']['toLowerCase']();
'input'===_0x3fa00a&&_0x2da853['test'](_0x143095['type'])?_0x3d4f9e['checked']=_0x143095['checked']:'input'!==_0x3fa00a&&'textarea'!==_0x3fa00a||(_0x3d4f9e['defaultValue']=_0x143095['defaultValue']);

}
}if(_0x5da93a)if(_0x42c8f3){
_0x1d2899=_0x1d2899||_0x44fbe2(_0x535d07);
_0x38c1db=_0x38c1db||_0x44fbe2(_0x462372);
_0x4ac7fa=0x0;
for(_0xff4e57=_0x1d2899['length'];
_0x4ac7fa<_0xff4e57;
_0x4ac7fa++)_0x533af6(_0x1d2899[_0x4ac7fa],_0x38c1db[_0x4ac7fa]);

}else _0x533af6(_0x535d07,_0x462372);
return _0x38c1db=_0x44fbe2(_0x462372,'script'),0x0<_0x38c1db['length']&&_0x3326d2(_0x38c1db,!_0x3be988&&_0x44fbe2(_0x535d07,'script')),_0x462372;

},'cleanData':function(_0xef427a){
for(var _0x5dc2b2,_0x25e2bd,_0x523826,_0x5d7503=_0x4412d9['event']['special'],_0x1a013f=0x0;
void 0x0!==(_0x25e2bd=_0xef427a[_0x1a013f]);
_0x1a013f++)if(_0x42ebdd(_0x25e2bd)){
if(_0x5dc2b2=_0x25e2bd[_0x14b923['expando']]){
if(_0x5dc2b2['events'])for(_0x523826 in _0x5dc2b2['events'])_0x5d7503[_0x523826]?_0x4412d9['event']['remove'](_0x25e2bd,_0x523826):_0x4412d9['removeEvent'](_0x25e2bd,_0x523826,_0x5dc2b2['handle']);
_0x25e2bd[_0x14b923['expando']]=void 0x0;

}_0x25e2bd[_0x2c8d13['expando']]&&(_0x25e2bd[_0x2c8d13['expando']]=void 0x0);

}
}
});
_0x4412d9['fn']['extend']({
'detach':function(_0x27c983){
return _0x3778c5(this,_0x27c983,!0x0);

},'remove':function(_0x341e09){
return _0x3778c5(this,_0x341e09);

},'text':function(_0x40b36e){
return _0x20b398(this,function(_0x25c147){
return void 0x0===_0x25c147?_0x4412d9['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x25c147);

});

},null,_0x40b36e,arguments['length']);

},'append':function(){
return _0x20fe6f(this,arguments,function(_0xb8461a){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x4e7051(this,_0xb8461a)['appendChild'](_0xb8461a);

});

},'prepend':function(){
return _0x20fe6f(this,arguments,function(_0x3842bc){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x328a50=_0x4e7051(this,_0x3842bc);
_0x328a50['insertBefore'](_0x3842bc,_0x328a50['firstChild']);

}
});

},'before':function(){
return _0x20fe6f(this,arguments,function(_0x219605){
this['parentNode']&&this['parentNode']['insertBefore'](_0x219605,this);

});

},'after':function(){
return _0x20fe6f(this,arguments,function(_0x5d5747){
this['parentNode']&&this['parentNode']['insertBefore'](_0x5d5747,this['nextSibling']);

});

},'empty':function(){
for(var _0x34c668,_0x296205=0x0;
null!=(_0x34c668=this[_0x296205]);
_0x296205++)0x1===_0x34c668['nodeType']&&(_0x4412d9['cleanData'](_0x44fbe2(_0x34c668,!0x1)),_0x34c668['textContent']='');
return this;

},'clone':function(_0x537758,_0x2368b8){
return _0x537758=null!=_0x537758&&_0x537758,_0x2368b8=null==_0x2368b8?_0x537758:_0x2368b8,this['map'](function(){
return _0x4412d9['clone'](this,_0x537758,_0x2368b8);

});

},'html':function(_0x18d963){
return _0x20b398(this,function(_0x34dc25){
var _0x46e589=this[0x0]||{

},_0x593b4e=0x0,_0x2a65dc=this['length'];
if(void 0x0===_0x34dc25&&0x1===_0x46e589['nodeType'])return _0x46e589['innerHTML'];
if('string'==typeof _0x34dc25&&!_0x4fcd79['test'](_0x34dc25)&&!_0x256184[(_0x21b394['exec'](_0x34dc25)||['',''])[0x1]['toLowerCase']()]){
_0x34dc25=_0x4412d9['htmlPrefilter'](_0x34dc25);
try{
for(;
_0x593b4e<_0x2a65dc;
_0x593b4e++)_0x46e589=this[_0x593b4e]||{

},0x1===_0x46e589['nodeType']&&(_0x4412d9['cleanData'](_0x44fbe2(_0x46e589,!0x1)),_0x46e589['innerHTML']=_0x34dc25);
_0x46e589=0x0;

}catch(_0x2ac736){

}
}_0x46e589&&this['empty']()['append'](_0x34dc25);

},null,_0x18d963,arguments['length']);

},'replaceWith':function(){
var _0x8e14e4=[];
return _0x20fe6f(this,arguments,function(_0x430453){
var _0xdf43eb=this['parentNode'];
0x0>_0x4412d9['inArray'](this,_0x8e14e4)&&(_0x4412d9['cleanData'](_0x44fbe2(this)),_0xdf43eb&&_0xdf43eb['replaceChild'](_0x430453,this));

},_0x8e14e4);

}
});
_0x4412d9['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x1d63a0,_0x5847c4){
_0x4412d9['fn'][_0x1d63a0]=function(_0x145093){
for(var _0x357bd9=[],_0x117eee=_0x4412d9(_0x145093),_0x2389a7=_0x117eee['length']-0x1,_0x57a3fb=0x0;
_0x57a3fb<=_0x2389a7;
_0x57a3fb++)_0x145093=_0x57a3fb===_0x2389a7?this:this['clone'](!0x0),_0x4412d9(_0x117eee[_0x57a3fb])[_0x5847c4](_0x145093),_0x512740['apply'](_0x357bd9,_0x145093['get']());
return this['pushStack'](_0x357bd9);

};

});
var _0x4b92fe=/^margin/,_0x46926f=RegExp('^('+_0x19c232+')(?!px)[a-z%]+$','i'),_0x3ef9a3=function(_0x3cee37){
var _0x25f9bb=_0x3cee37['ownerDocument']['defaultView'];
return _0x25f9bb&&_0x25f9bb['opener']||(_0x25f9bb=_0x1084c9),_0x25f9bb['getComputedStyle'](_0x3cee37);

},_0x126fe7=function(){
if(_0x121430){
_0x121430['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x121430['innerHTML']='';
_0x37938b['appendChild'](_0x574943);
var _0xf99c1e=_0x1084c9['getComputedStyle'](_0x121430);
_0x45050a='1%'!==_0xf99c1e['top'];
_0x3227cc='2px'===_0xf99c1e['marginLeft'];
_0x26e1dc='4px'===_0xf99c1e['width'];
_0x121430['style']['marginRight']='50%';
_0x27ef77='4px'===_0xf99c1e['marginRight'];
_0x37938b['removeChild'](_0x574943);
_0x121430=null;

}
},_0x45050a,_0x26e1dc,_0x27ef77,_0x3227cc,_0x574943=_0x19a732['createElement']('div'),_0x121430=_0x19a732['createElement']('div');
_0x121430['style']&&(_0x121430['style']['backgroundClip']='content-box',_0x121430['cloneNode'](!0x0)['style']['backgroundClip']='',_0x474750['clearCloneStyle']='content-box'===_0x121430['style']['backgroundClip'],_0x574943['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x574943['appendChild'](_0x121430),_0x4412d9['extend'](_0x474750,{
'pixelPosition':function(){
return _0x126fe7(),_0x45050a;

},'boxSizingReliable':function(){
return _0x126fe7(),_0x26e1dc;

},'pixelMarginRight':function(){
return _0x126fe7(),_0x27ef77;

},'reliableMarginLeft':function(){
return _0x126fe7(),_0x3227cc;

}
}));
!0x0;
var _0x516c45=/^(none|table(?!-c[ea]).+)/,_0x1bc875=/^--/,_0x3cf2cd={
'position':'absolute','visibility':'hidden','display':'block'
},_0x1c151d={
'letterSpacing':'0','fontWeight':'400'
},_0x1fd327=['Webkit','Moz','ms'],_0x54ecb7=_0x19a732['createElement']('div')['style'];
_0x4412d9['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x5eaa20,_0x3b680c){
if(_0x3b680c){
var _0x5be59b=_0x102f62(_0x5eaa20,'opacity');
return''===_0x5be59b?'1':_0x5be59b;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x5ce0bd,_0x1dca94,_0x5aa9bb,_0x228a45){
if(_0x5ce0bd&&0x3!==_0x5ce0bd['nodeType']&&0x8!==_0x5ce0bd['nodeType']&&_0x5ce0bd['style']){
var _0x199f98,_0x1ee32a,_0x2bd7eb,_0xa3f759=_0x4412d9['camelCase'](_0x1dca94),_0x1bb2a7=_0x1bc875['test'](_0x1dca94),_0x4d1b39=_0x5ce0bd['style'];
return _0x1bb2a7||(_0x1dca94=_0x24bc3a(_0xa3f759)),_0x2bd7eb=_0x4412d9['cssHooks'][_0x1dca94]||_0x4412d9['cssHooks'][_0xa3f759],void 0x0===_0x5aa9bb?_0x2bd7eb&&'get'in _0x2bd7eb&&void 0x0!==(_0x199f98=_0x2bd7eb['get'](_0x5ce0bd,!0x1,_0x228a45))?_0x199f98:_0x4d1b39[_0x1dca94]:(_0x1ee32a=typeof _0x5aa9bb,'string'===_0x1ee32a&&(_0x199f98=_0x258e7f['exec'](_0x5aa9bb))&&_0x199f98[0x1]&&(_0x5aa9bb=_0x4df673(_0x5ce0bd,_0x1dca94,_0x199f98),_0x1ee32a='number'),null!=_0x5aa9bb&&_0x5aa9bb===_0x5aa9bb&&('number'===_0x1ee32a&&(_0x5aa9bb+=_0x199f98&&_0x199f98[0x3]||(_0x4412d9['cssNumber'][_0xa3f759]?'':'px')),_0x474750['clearCloneStyle']||''!==_0x5aa9bb||0x0!==_0x1dca94['indexOf']('background')||(_0x4d1b39[_0x1dca94]='inherit'),_0x2bd7eb&&'set'in _0x2bd7eb&&void 0x0===(_0x5aa9bb=_0x2bd7eb['set'](_0x5ce0bd,_0x5aa9bb,_0x228a45))||(_0x1bb2a7?_0x4d1b39['setProperty'](_0x1dca94,_0x5aa9bb):_0x4d1b39[_0x1dca94]=_0x5aa9bb)),void 0x0);

}
},'css':function(_0xd97760,_0x3a9106,_0x5047ca,_0x4dc503){
var _0x156547,_0x3565ca,_0x2198ec,_0x30a9e9=_0x4412d9['camelCase'](_0x3a9106);
return _0x1bc875['test'](_0x3a9106)||(_0x3a9106=_0x24bc3a(_0x30a9e9)),_0x2198ec=_0x4412d9['cssHooks'][_0x3a9106]||_0x4412d9['cssHooks'][_0x30a9e9],_0x2198ec&&'get'in _0x2198ec&&(_0x156547=_0x2198ec['get'](_0xd97760,!0x0,_0x5047ca)),void 0x0===_0x156547&&(_0x156547=_0x102f62(_0xd97760,_0x3a9106,_0x4dc503)),'normal'===_0x156547&&_0x3a9106 in _0x1c151d&&(_0x156547=_0x1c151d[_0x3a9106]),''===_0x5047ca||_0x5047ca?(_0x3565ca=parseFloat(_0x156547),!0x0===_0x5047ca||isFinite(_0x3565ca)?_0x3565ca||0x0:_0x156547):_0x156547;

}
});
_0x4412d9['each'](['height','width'],function(_0x3ef5e5,_0x3bb7d0){
_0x4412d9['cssHooks'][_0x3bb7d0]={
'get':function(_0x245247,_0x5020bc,_0x4dc766){
if(_0x5020bc)return!_0x516c45['test'](_0x4412d9['css'](_0x245247,'display'))||_0x245247['getClientRects']()['length']&&_0x245247['getBoundingClientRect']()['width']?_0x32c0f0(_0x245247,_0x3bb7d0,_0x4dc766):_0x20e857(_0x245247,_0x3cf2cd,function(){
return _0x32c0f0(_0x245247,_0x3bb7d0,_0x4dc766);

});

},'set':function(_0x27da19,_0x106eb7,_0x34dc86){
var _0x3d36a0,_0x17d2e1=_0x34dc86&&_0x3ef9a3(_0x27da19);
_0x34dc86=_0x34dc86&&_0x2f47b3(_0x27da19,_0x3bb7d0,_0x34dc86,'border-box'===_0x4412d9['css'](_0x27da19,'boxSizing',!0x1,_0x17d2e1),_0x17d2e1);
return _0x34dc86&&(_0x3d36a0=_0x258e7f['exec'](_0x106eb7))&&'px'!==(_0x3d36a0[0x3]||'px')&&(_0x27da19['style'][_0x3bb7d0]=_0x106eb7,_0x106eb7=_0x4412d9['css'](_0x27da19,_0x3bb7d0)),_0x252819(_0x27da19,_0x106eb7,_0x34dc86);

}
};

});
_0x4412d9['cssHooks']['marginLeft']=_0x705a67(_0x474750['reliableMarginLeft'],function(_0x36f440,_0x1cd4b0){
if(_0x1cd4b0)return(parseFloat(_0x102f62(_0x36f440,'marginLeft'))||_0x36f440['getBoundingClientRect']()['left']-_0x20e857(_0x36f440,{
'marginLeft':0x0
},function(){
return _0x36f440['getBoundingClientRect']()['left'];

}))+'px';

});
_0x4412d9['each']({
'margin':'','padding':'','border':'Width'
},function(_0x13e503,_0x31e8b8){
_0x4412d9['cssHooks'][_0x13e503+_0x31e8b8]={
'expand':function(_0x43bcb8){
var _0x32e5f8=0x0,_0x56cb2d={

};
for(_0x43bcb8='string'==typeof _0x43bcb8?_0x43bcb8['split']('\x20'):[_0x43bcb8];
0x4>_0x32e5f8;
_0x32e5f8++)_0x56cb2d[_0x13e503+_0x474b19[_0x32e5f8]+_0x31e8b8]=_0x43bcb8[_0x32e5f8]||_0x43bcb8[_0x32e5f8-0x2]||_0x43bcb8[0x0];
return _0x56cb2d;

}
};
_0x4b92fe['test'](_0x13e503)||(_0x4412d9['cssHooks'][_0x13e503+_0x31e8b8]['set']=_0x252819);

});
_0x4412d9['fn']['extend']({
'css':function(_0x2c486d,_0x380ec4){
return _0x20b398(this,function(_0x5ad1d4,_0x27e2c0,_0x2fd4f1){
var _0xbaeedb,_0x44c65a={

},_0x265865=0x0;
if(Array['isArray'](_0x27e2c0)){
_0x2fd4f1=_0x3ef9a3(_0x5ad1d4);
for(_0xbaeedb=_0x27e2c0['length'];
_0x265865<_0xbaeedb;
_0x265865++)_0x44c65a[_0x27e2c0[_0x265865]]=_0x4412d9['css'](_0x5ad1d4,_0x27e2c0[_0x265865],!0x1,_0x2fd4f1);
return _0x44c65a;

}return void 0x0!==_0x2fd4f1?_0x4412d9['style'](_0x5ad1d4,_0x27e2c0,_0x2fd4f1):_0x4412d9['css'](_0x5ad1d4,_0x27e2c0);

},_0x2c486d,_0x380ec4,0x1<arguments['length']);

}
});
_0x4412d9['Tween']=_0x5b6b9f;
_0x5b6b9f['prototype']={
'constructor':_0x5b6b9f,'init':function(_0x14775f,_0x50f8f3,_0x15d44a,_0x42e8ff,_0x42b6c6,_0x1fb9d8){
this['elem']=_0x14775f;
this['prop']=_0x15d44a;
this['easing']=_0x42b6c6||_0x4412d9['easing']['_default'];
this['options']=_0x50f8f3;
this['start']=this['now']=this['cur']();
this['end']=_0x42e8ff;
this['unit']=_0x1fb9d8||(_0x4412d9['cssNumber'][_0x15d44a]?'':'px');

},'cur':function(){
var _0x2fe552=_0x5b6b9f['propHooks'][this['prop']];
return _0x2fe552&&_0x2fe552['get']?_0x2fe552['get'](this):_0x5b6b9f['propHooks']['_default']['get'](this);

},'run':function(_0x1fd414){
var _0x1a6e6a,_0x2c680b=_0x5b6b9f['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x1a6e6a=_0x4412d9['easing'][this['easing']](_0x1fd414,this['options']['duration']*_0x1fd414,0x0,0x1,this['options']['duration']):this['pos']=_0x1a6e6a=_0x1fd414,this['now']=(this['end']-this['start'])*_0x1a6e6a+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x2c680b&&_0x2c680b['set']?_0x2c680b['set'](this):_0x5b6b9f['propHooks']['_default']['set'](this),this;

}
};
_0x5b6b9f['prototype']['init']['prototype']=_0x5b6b9f['prototype'];
_0x5b6b9f['propHooks']={
'_default':{
'get':function(_0x56e2ea){
var _0x26810f;
return 0x1!==_0x56e2ea['elem']['nodeType']||null!=_0x56e2ea['elem'][_0x56e2ea['prop']]&&null==_0x56e2ea['elem']['style'][_0x56e2ea['prop']]?_0x56e2ea['elem'][_0x56e2ea['prop']]:(_0x26810f=_0x4412d9['css'](_0x56e2ea['elem'],_0x56e2ea['prop'],''),_0x26810f&&'auto'!==_0x26810f?_0x26810f:0x0);

},'set':function(_0x41c19c){
_0x4412d9['fx']['step'][_0x41c19c['prop']]?_0x4412d9['fx']['step'][_0x41c19c['prop']](_0x41c19c):0x1!==_0x41c19c['elem']['nodeType']||null==_0x41c19c['elem']['style'][_0x4412d9['cssProps'][_0x41c19c['prop']]]&&!_0x4412d9['cssHooks'][_0x41c19c['prop']]?_0x41c19c['elem'][_0x41c19c['prop']]=_0x41c19c['now']:_0x4412d9['style'](_0x41c19c['elem'],_0x41c19c['prop'],_0x41c19c['now']+_0x41c19c['unit']);

}
}
};
_0x5b6b9f['propHooks']['scrollTop']=_0x5b6b9f['propHooks']['scrollLeft']={
'set':function(_0x199891){
_0x199891['elem']['nodeType']&&_0x199891['elem']['parentNode']&&(_0x199891['elem'][_0x199891['prop']]=_0x199891['now']);

}
};
_0x4412d9['easing']={
'linear':function(_0x1ead61){
return _0x1ead61;

},'swing':function(_0x30463d){
return 0.5-Math['cos'](_0x30463d*Math['PI'])/0x2;

},'_default':'swing'
};
_0x4412d9['fx']=_0x5b6b9f['prototype']['init'];
_0x4412d9['fx']['step']={

};
var _0x5c8e51,_0xe29797,_0x4d81e2=/^(?:toggle|show|hide)$/,_0x2ee196=/queueHooks$/;
_0x4412d9['Animation']=_0x4412d9['extend'](_0x4dae89,{
'tweeners':{
'*':[function(_0x1a5c22,_0x404f49){
var _0x22284a=this['createTween'](_0x1a5c22,_0x404f49);
return _0x4df673(_0x22284a['elem'],_0x1a5c22,_0x258e7f['exec'](_0x404f49),_0x22284a),_0x22284a;

}]
},'tweener':function(_0x3fb528,_0x29b33d){
_0x4412d9['isFunction'](_0x3fb528)?(_0x29b33d=_0x3fb528,_0x3fb528=['*']):_0x3fb528=_0x3fb528['match'](_0x5940ff);
for(var _0x1661f6,_0x582ed6=0x0,_0x58d355=_0x3fb528['length'];
_0x582ed6<_0x58d355;
_0x582ed6++)_0x1661f6=_0x3fb528[_0x582ed6],_0x4dae89['tweeners'][_0x1661f6]=_0x4dae89['tweeners'][_0x1661f6]||[],_0x4dae89['tweeners'][_0x1661f6]['unshift'](_0x29b33d);

},'prefilters':[function(_0x6566b8,_0x22a4bd,_0x5ac234){
var _0x638803,_0x37c744,_0x452e8d,_0x221c28,_0x37e632,_0x3b6ddd,_0x10d367,_0x11dbd1,_0x2be8e4='width'in _0x22a4bd||'height'in _0x22a4bd,_0x2fda6e=this,_0x13c958={

},_0x211dbf=_0x6566b8['style'],_0xea0a6b=_0x6566b8['nodeType']&&_0xaa12df(_0x6566b8),_0x57c067=_0x14b923['get'](_0x6566b8,'fxshow');
_0x5ac234['queue']||(_0x221c28=_0x4412d9['_queueHooks'](_0x6566b8,'fx'),null==_0x221c28['unqueued']&&(_0x221c28['unqueued']=0x0,_0x37e632=_0x221c28['empty']['fire'],_0x221c28['empty']['fire']=function(){
_0x221c28['unqueued']||_0x37e632();

}),_0x221c28['unqueued']++,_0x2fda6e['always'](function(){
_0x2fda6e['always'](function(){
_0x221c28['unqueued']--;
_0x4412d9['queue'](_0x6566b8,'fx')['length']||_0x221c28['empty']['fire']();

});

}));
for(_0x638803 in _0x22a4bd)if(_0x37c744=_0x22a4bd[_0x638803],_0x4d81e2['test'](_0x37c744)){
if(delete _0x22a4bd[_0x638803],_0x452e8d=_0x452e8d||'toggle'===_0x37c744,_0x37c744===(_0xea0a6b?'hide':'show')){
if('show'!==_0x37c744||!_0x57c067||void 0x0===_0x57c067[_0x638803])continue;
_0xea0a6b=!0x0;

}_0x13c958[_0x638803]=_0x57c067&&_0x57c067[_0x638803]||_0x4412d9['style'](_0x6566b8,_0x638803);

}if(_0x3b6ddd=!_0x4412d9['isEmptyObject'](_0x22a4bd),_0x3b6ddd||!_0x4412d9['isEmptyObject'](_0x13c958))for(_0x638803 in(_0x2be8e4&&0x1===_0x6566b8['nodeType']&&(_0x5ac234['overflow']=[_0x211dbf['overflow'],_0x211dbf['overflowX'],_0x211dbf['overflowY']],_0x10d367=_0x57c067&&_0x57c067['display'],null==_0x10d367&&(_0x10d367=_0x14b923['get'](_0x6566b8,'display')),_0x11dbd1=_0x4412d9['css'](_0x6566b8,'display'),'none'===_0x11dbd1&&(_0x10d367?_0x11dbd1=_0x10d367:(_0x11533f([_0x6566b8],!0x0),_0x10d367=_0x6566b8['style']['display']||_0x10d367,_0x11dbd1=_0x4412d9['css'](_0x6566b8,'display'),_0x11533f([_0x6566b8]))),('inline'===_0x11dbd1||'inline-block'===_0x11dbd1&&null!=_0x10d367)&&'none'===_0x4412d9['css'](_0x6566b8,'float')&&(_0x3b6ddd||(_0x2fda6e['done'](function(){
_0x211dbf['display']=_0x10d367;

}),null==_0x10d367&&(_0x11dbd1=_0x211dbf['display'],_0x10d367='none'===_0x11dbd1?'':_0x11dbd1)),_0x211dbf['display']='inline-block')),_0x5ac234['overflow']&&(_0x211dbf['overflow']='hidden',_0x2fda6e['always'](function(){
_0x211dbf['overflow']=_0x5ac234['overflow'][0x0];
_0x211dbf['overflowX']=_0x5ac234['overflow'][0x1];
_0x211dbf['overflowY']=_0x5ac234['overflow'][0x2];

})),_0x3b6ddd=!0x1,_0x13c958))_0x3b6ddd||(_0x57c067?'hidden'in _0x57c067&&(_0xea0a6b=_0x57c067['hidden']):_0x57c067=_0x14b923['access'](_0x6566b8,'fxshow',{
'display':_0x10d367
}),_0x452e8d&&(_0x57c067['hidden']=!_0xea0a6b),_0xea0a6b&&_0x11533f([_0x6566b8],!0x0),_0x2fda6e['done'](function(){
_0xea0a6b||_0x11533f([_0x6566b8]);
_0x14b923['remove'](_0x6566b8,'fxshow');
for(_0x638803 in _0x13c958)_0x4412d9['style'](_0x6566b8,_0x638803,_0x13c958[_0x638803]);

})),_0x3b6ddd=_0x270e62(_0xea0a6b?_0x57c067[_0x638803]:0x0,_0x638803,_0x2fda6e),_0x638803 in _0x57c067||(_0x57c067[_0x638803]=_0x3b6ddd['start'],_0xea0a6b&&(_0x3b6ddd['end']=_0x3b6ddd['start'],_0x3b6ddd['start']=0x0));

}],'prefilter':function(_0x4ec976,_0xd175b9){
_0xd175b9?_0x4dae89['prefilters']['unshift'](_0x4ec976):_0x4dae89['prefilters']['push'](_0x4ec976);

}
});
_0x4412d9['speed']=function(_0x296fe2,_0x5544fb,_0x1e442d){
var _0x3fa20c=_0x296fe2&&'object'==typeof _0x296fe2?_0x4412d9['extend']({

},_0x296fe2):{
'complete':_0x1e442d||!_0x1e442d&&_0x5544fb||_0x4412d9['isFunction'](_0x296fe2)&&_0x296fe2,'duration':_0x296fe2,'easing':_0x1e442d&&_0x5544fb||_0x5544fb&&!_0x4412d9['isFunction'](_0x5544fb)&&_0x5544fb
};
return _0x4412d9['fx']['off']?_0x3fa20c['duration']=0x0:'number'!=typeof _0x3fa20c['duration']&&(_0x3fa20c['duration']in _0x4412d9['fx']['speeds']?_0x3fa20c['duration']=_0x4412d9['fx']['speeds'][_0x3fa20c['duration']]:_0x3fa20c['duration']=_0x4412d9['fx']['speeds']['_default']),null!=_0x3fa20c['queue']&&!0x0!==_0x3fa20c['queue']||(_0x3fa20c['queue']='fx'),_0x3fa20c['old']=_0x3fa20c['complete'],_0x3fa20c['complete']=function(){
_0x4412d9['isFunction'](_0x3fa20c['old'])&&_0x3fa20c['old']['call'](this);
_0x3fa20c['queue']&&_0x4412d9['dequeue'](this,_0x3fa20c['queue']);

},_0x3fa20c;

};
_0x4412d9['fn']['extend']({
'fadeTo':function(_0x277f62,_0x23d23d,_0x410876,_0x29e7f3){
return this['filter'](_0xaa12df)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x23d23d
},_0x277f62,_0x410876,_0x29e7f3);

},'animate':function(_0x1a06d0,_0x415335,_0x2b4476,_0x1f348c){
var _0x4b68e5=_0x4412d9['isEmptyObject'](_0x1a06d0),_0x5e74f6=_0x4412d9['speed'](_0x415335,_0x2b4476,_0x1f348c);
_0x415335=function(){
var _0x36d391=_0x4dae89(this,_0x4412d9['extend']({

},_0x1a06d0),_0x5e74f6);
(_0x4b68e5||_0x14b923['get'](this,'finish'))&&_0x36d391['stop'](!0x0);

};
return _0x415335['finish']=_0x415335,_0x4b68e5||!0x1===_0x5e74f6['queue']?this['each'](_0x415335):this['queue'](_0x5e74f6['queue'],_0x415335);

},'stop':function(_0xc31c76,_0x2e1aa5,_0x31dfd9){
var _0x36ec75=function(_0x4a7af3){
var _0x486cea=_0x4a7af3['stop'];
delete _0x4a7af3['stop'];
_0x486cea(_0x31dfd9);

};
return'string'!=typeof _0xc31c76&&(_0x31dfd9=_0x2e1aa5,_0x2e1aa5=_0xc31c76,_0xc31c76=void 0x0),_0x2e1aa5&&!0x1!==_0xc31c76&&this['queue'](_0xc31c76||'fx',[]),this['each'](function(){
var _0x4579a3=!0x0,_0xe22484=null!=_0xc31c76&&_0xc31c76+'queueHooks',_0x1a06bc=_0x4412d9['timers'],_0x2568cd=_0x14b923['get'](this);
if(_0xe22484)_0x2568cd[_0xe22484]&&_0x2568cd[_0xe22484]['stop']&&_0x36ec75(_0x2568cd[_0xe22484]);
else for(_0xe22484 in _0x2568cd)_0x2568cd[_0xe22484]&&_0x2568cd[_0xe22484]['stop']&&_0x2ee196['test'](_0xe22484)&&_0x36ec75(_0x2568cd[_0xe22484]);
for(_0xe22484=_0x1a06bc['length'];
_0xe22484--;
)_0x1a06bc[_0xe22484]['elem']!==this||null!=_0xc31c76&&_0x1a06bc[_0xe22484]['queue']!==_0xc31c76||(_0x1a06bc[_0xe22484]['anim']['stop'](_0x31dfd9),_0x4579a3=!0x1,_0x1a06bc['splice'](_0xe22484,0x1));
!_0x4579a3&&_0x31dfd9||_0x4412d9['dequeue'](this,_0xc31c76);

});

},'finish':function(_0x105969){
return!0x1!==_0x105969&&(_0x105969=_0x105969||'fx'),this['each'](function(){
var _0x5046b0,_0x28ba76=_0x14b923['get'](this),_0x1992f3=_0x28ba76[_0x105969+'queue'];
_0x5046b0=_0x28ba76[_0x105969+'queueHooks'];
var _0x43e1e0=_0x4412d9['timers'],_0x3b3786=_0x1992f3?_0x1992f3['length']:0x0;
_0x28ba76['finish']=!0x0;
_0x4412d9['queue'](this,_0x105969,[]);
_0x5046b0&&_0x5046b0['stop']&&_0x5046b0['stop']['call'](this,!0x0);
for(_0x5046b0=_0x43e1e0['length'];
_0x5046b0--;
)_0x43e1e0[_0x5046b0]['elem']===this&&_0x43e1e0[_0x5046b0]['queue']===_0x105969&&(_0x43e1e0[_0x5046b0]['anim']['stop'](!0x0),_0x43e1e0['splice'](_0x5046b0,0x1));
for(_0x5046b0=0x0;
_0x5046b0<_0x3b3786;
_0x5046b0++)_0x1992f3[_0x5046b0]&&_0x1992f3[_0x5046b0]['finish']&&_0x1992f3[_0x5046b0]['finish']['call'](this);
delete _0x28ba76['finish'];

});

}
});
_0x4412d9['each'](['toggle','show','hide'],function(_0x101ada,_0x482b36){
var _0x114847=_0x4412d9['fn'][_0x482b36];
_0x4412d9['fn'][_0x482b36]=function(_0x357ef6,_0x4f56dd,_0x123e28){
return null==_0x357ef6||'boolean'==typeof _0x357ef6?_0x114847['apply'](this,arguments):this['animate'](_0x1a59cb(_0x482b36,!0x0),_0x357ef6,_0x4f56dd,_0x123e28);

};

});
_0x4412d9['each']({
'slideDown':_0x1a59cb('show'),'slideUp':_0x1a59cb('hide'),'slideToggle':_0x1a59cb('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x357e85,_0x1881c3){
_0x4412d9['fn'][_0x357e85]=function(_0x1be3fa,_0x3087cc,_0x530b36){
return this['animate'](_0x1881c3,_0x1be3fa,_0x3087cc,_0x530b36);

};

});
_0x4412d9['timers']=[];
_0x4412d9['fx']['tick']=function(){
var _0xd97521,_0x3b3254=0x0,_0x4e3fe3=_0x4412d9['timers'];
for(_0x5c8e51=_0x4412d9['now']();
_0x3b3254<_0x4e3fe3['length'];
_0x3b3254++)_0xd97521=_0x4e3fe3[_0x3b3254],_0xd97521()||_0x4e3fe3[_0x3b3254]!==_0xd97521||_0x4e3fe3['splice'](_0x3b3254--,0x1);
_0x4e3fe3['length']||_0x4412d9['fx']['stop']();
_0x5c8e51=void 0x0;

};
_0x4412d9['fx']['timer']=function(_0x10f8ff){
_0x4412d9['timers']['push'](_0x10f8ff);
_0x4412d9['fx']['start']();

};
_0x4412d9['fx']['interval']=0xd;
_0x4412d9['fx']['start']=function(){
_0xe29797||(_0xe29797=!0x0,_0x5f1ace());

};
_0x4412d9['fx']['stop']=function(){
_0xe29797=null;

};
_0x4412d9['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x4412d9['fn']['delay']=function(_0x3fb6d5,_0x542ec7){
return _0x3fb6d5=_0x4412d9['fx']?_0x4412d9['fx']['speeds'][_0x3fb6d5]||_0x3fb6d5:_0x3fb6d5,_0x542ec7=_0x542ec7||'fx',this['queue'](_0x542ec7,function(_0x17d502,_0x3bd727){
var _0x5aec4b=_0x1084c9['setTimeout'](_0x17d502,_0x3fb6d5);
_0x3bd727['stop']=function(){
_0x1084c9['clearTimeout'](_0x5aec4b);

};

});

};
var _0x29d9c9=_0x19a732['createElement']('input'),_0xd50444=_0x19a732['createElement']('select')['appendChild'](_0x19a732['createElement']('option'));
_0x29d9c9['type']='checkbox';
_0x474750['checkOn']=''!==_0x29d9c9['value'];
_0x474750['optSelected']=_0xd50444['selected'];
_0x29d9c9=_0x19a732['createElement']('input');
_0x29d9c9['value']='t';
_0x29d9c9['type']='radio';
_0x474750['radioValue']='t'===_0x29d9c9['value'];
var _0x1e3c0d,_0x3fea22=_0x4412d9['expr']['attrHandle'];
_0x4412d9['fn']['extend']({
'attr':function(_0x745f1a,_0x449f3b){
return _0x20b398(this,_0x4412d9['attr'],_0x745f1a,_0x449f3b,0x1<arguments['length']);

},'removeAttr':function(_0x5b693b){
return this['each'](function(){
_0x4412d9['removeAttr'](this,_0x5b693b);

});

}
});
_0x4412d9['extend']({
'attr':function(_0x479dc6,_0x170669,_0x4a979c){
var _0x351bc4,_0x1fceac,_0x3b955b=_0x479dc6['nodeType'];
if(0x3!==_0x3b955b&&0x8!==_0x3b955b&&0x2!==_0x3b955b)return'undefined'==typeof _0x479dc6['getAttribute']?_0x4412d9['prop'](_0x479dc6,_0x170669,_0x4a979c):(0x1===_0x3b955b&&_0x4412d9['isXMLDoc'](_0x479dc6)||(_0x1fceac=_0x4412d9['attrHooks'][_0x170669['toLowerCase']()]||(_0x4412d9['expr']['match']['bool']['test'](_0x170669)?_0x1e3c0d:void 0x0)),void 0x0!==_0x4a979c?null===_0x4a979c?void _0x4412d9['removeAttr'](_0x479dc6,_0x170669):_0x1fceac&&'set'in _0x1fceac&&void 0x0!==(_0x351bc4=_0x1fceac['set'](_0x479dc6,_0x4a979c,_0x170669))?_0x351bc4:(_0x479dc6['setAttribute'](_0x170669,_0x4a979c+''),_0x4a979c):_0x1fceac&&'get'in _0x1fceac&&null!==(_0x351bc4=_0x1fceac['get'](_0x479dc6,_0x170669))?_0x351bc4:(_0x351bc4=_0x4412d9['find']['attr'](_0x479dc6,_0x170669),null==_0x351bc4?void 0x0:_0x351bc4));

},'attrHooks':{
'type':{
'set':function(_0x23fc6e,_0x324669){
if(!_0x474750['radioValue']&&'radio'===_0x324669&&_0x4a5979(_0x23fc6e,'input')){
var _0x3a7763=_0x23fc6e['value'];
return _0x23fc6e['setAttribute']('type',_0x324669),_0x3a7763&&(_0x23fc6e['value']=_0x3a7763),_0x324669;

}
}
}
},'removeAttr':function(_0x259a8a,_0x6a3452){
var _0x13747e,_0x207ed7=0x0,_0x4c7b5f=_0x6a3452&&_0x6a3452['match'](_0x5940ff);
if(_0x4c7b5f&&0x1===_0x259a8a['nodeType'])for(;
_0x13747e=_0x4c7b5f[_0x207ed7++];
)_0x259a8a['removeAttribute'](_0x13747e);

}
});
_0x1e3c0d={
'set':function(_0x4587f3,_0x1cd653,_0x2362fc){
return!0x1===_0x1cd653?_0x4412d9['removeAttr'](_0x4587f3,_0x2362fc):_0x4587f3['setAttribute'](_0x2362fc,_0x2362fc),_0x2362fc;

}
};
_0x4412d9['each'](_0x4412d9['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x2a524b,_0x40cc0e){
var _0x31385e=_0x3fea22[_0x40cc0e]||_0x4412d9['find']['attr'];
_0x3fea22[_0x40cc0e]=function(_0x4d8d8d,_0x4fb3f1,_0x50fe6b){
var _0x2f9ad5,_0x12a6ed,_0x501de2=_0x4fb3f1['toLowerCase']();
return _0x50fe6b||(_0x12a6ed=_0x3fea22[_0x501de2],_0x3fea22[_0x501de2]=_0x2f9ad5,_0x2f9ad5=null!=_0x31385e(_0x4d8d8d,_0x4fb3f1,_0x50fe6b)?_0x501de2:null,_0x3fea22[_0x501de2]=_0x12a6ed),_0x2f9ad5;

};

});
var _0x313029=/^(?:input|select|textarea|button)$/i,_0x3ae88f=/^(?:a|area)$/i;
_0x4412d9['fn']['extend']({
'prop':function(_0x2da1bb,_0x39ab52){
return _0x20b398(this,_0x4412d9['prop'],_0x2da1bb,_0x39ab52,0x1<arguments['length']);

},'removeProp':function(_0x2d0582){
return this['each'](function(){
delete this[_0x4412d9['propFix'][_0x2d0582]||_0x2d0582];

});

}
});
_0x4412d9['extend']({
'prop':function(_0x200965,_0x4af3ec,_0x2fc65f){
var _0x488aea,_0x3b28e4,_0x44deb0=_0x200965['nodeType'];
if(0x3!==_0x44deb0&&0x8!==_0x44deb0&&0x2!==_0x44deb0)return 0x1===_0x44deb0&&_0x4412d9['isXMLDoc'](_0x200965)||(_0x4af3ec=_0x4412d9['propFix'][_0x4af3ec]||_0x4af3ec,_0x3b28e4=_0x4412d9['propHooks'][_0x4af3ec]),void 0x0!==_0x2fc65f?_0x3b28e4&&'set'in _0x3b28e4&&void 0x0!==(_0x488aea=_0x3b28e4['set'](_0x200965,_0x2fc65f,_0x4af3ec))?_0x488aea:_0x200965[_0x4af3ec]=_0x2fc65f:_0x3b28e4&&'get'in _0x3b28e4&&null!==(_0x488aea=_0x3b28e4['get'](_0x200965,_0x4af3ec))?_0x488aea:_0x200965[_0x4af3ec];

},'propHooks':{
'tabIndex':{
'get':function(_0x3f6fa8){
var _0x1ba92d=_0x4412d9['find']['attr'](_0x3f6fa8,'tabindex');
return _0x1ba92d?parseInt(_0x1ba92d,0xa):_0x313029['test'](_0x3f6fa8['nodeName'])||_0x3ae88f['test'](_0x3f6fa8['nodeName'])&&_0x3f6fa8['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x474750['optSelected']||(_0x4412d9['propHooks']['selected']={
'get':function(_0x3d4226){
_0x3d4226=_0x3d4226['parentNode'];
return _0x3d4226&&_0x3d4226['parentNode']&&_0x3d4226['parentNode']['selectedIndex'],null;

},'set':function(_0x25dedf){
_0x25dedf=_0x25dedf['parentNode'];
_0x25dedf&&(_0x25dedf['selectedIndex'],_0x25dedf['parentNode']&&_0x25dedf['parentNode']['selectedIndex']);

}
});
_0x4412d9['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x4412d9['propFix'][this['toLowerCase']()]=this;

});
_0x4412d9['fn']['extend']({
'addClass':function(_0x225804){
var _0x3a59cd,_0x2c7ff8,_0xf1f973,_0x290648,_0x2be61b,_0x238912,_0x55a96f=0x0;
if(_0x4412d9['isFunction'](_0x225804))return this['each'](function(_0x5eb258){
_0x4412d9(this)['addClass'](_0x225804['call'](this,_0x5eb258,_0x5d8691(this)));

});
if('string'==typeof _0x225804&&_0x225804)for(_0x3a59cd=_0x225804['match'](_0x5940ff)||[];
_0x2c7ff8=this[_0x55a96f++];
)if(_0x290648=_0x5d8691(_0x2c7ff8),_0xf1f973=0x1===_0x2c7ff8['nodeType']&&'\x20'+_0x34cc5a(_0x290648)+'\x20'){
for(_0x238912=0x0;
_0x2be61b=_0x3a59cd[_0x238912++];
)0x0>_0xf1f973['indexOf']('\x20'+_0x2be61b+'\x20')&&(_0xf1f973+=_0x2be61b+'\x20');
_0xf1f973=_0x34cc5a(_0xf1f973);
_0x290648!==_0xf1f973&&_0x2c7ff8['setAttribute']('class',_0xf1f973);

}return this;

},'removeClass':function(_0x1a2452){
var _0x381861,_0xf5795e,_0x22a53c,_0x3557c0,_0x43ccc2,_0x3b4b56,_0x273ee4=0x0;
if(_0x4412d9['isFunction'](_0x1a2452))return this['each'](function(_0x4751af){
_0x4412d9(this)['removeClass'](_0x1a2452['call'](this,_0x4751af,_0x5d8691(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x1a2452&&_0x1a2452)for(_0x381861=_0x1a2452['match'](_0x5940ff)||[];
_0xf5795e=this[_0x273ee4++];
)if(_0x3557c0=_0x5d8691(_0xf5795e),_0x22a53c=0x1===_0xf5795e['nodeType']&&'\x20'+_0x34cc5a(_0x3557c0)+'\x20'){
for(_0x3b4b56=0x0;
_0x43ccc2=_0x381861[_0x3b4b56++];
)for(;
-0x1<_0x22a53c['indexOf']('\x20'+_0x43ccc2+'\x20');
)_0x22a53c=_0x22a53c['replace']('\x20'+_0x43ccc2+'\x20','\x20');
_0x22a53c=_0x34cc5a(_0x22a53c);
_0x3557c0!==_0x22a53c&&_0xf5795e['setAttribute']('class',_0x22a53c);

}return this;

},'toggleClass':function(_0x48ea39,_0x1a8ae2){
var _0x5ebd38=typeof _0x48ea39;
return'boolean'==typeof _0x1a8ae2&&'string'===_0x5ebd38?_0x1a8ae2?this['addClass'](_0x48ea39):this['removeClass'](_0x48ea39):_0x4412d9['isFunction'](_0x48ea39)?this['each'](function(_0x484e89){
_0x4412d9(this)['toggleClass'](_0x48ea39['call'](this,_0x484e89,_0x5d8691(this),_0x1a8ae2),_0x1a8ae2);

}):this['each'](function(){
var _0x199bbb,_0x23f776,_0x3accc3,_0xc5935d;
if('string'===_0x5ebd38){
_0x23f776=0x0;
_0x3accc3=_0x4412d9(this);
for(_0xc5935d=_0x48ea39['match'](_0x5940ff)||[];
_0x199bbb=_0xc5935d[_0x23f776++];
)_0x3accc3['hasClass'](_0x199bbb)?_0x3accc3['removeClass'](_0x199bbb):_0x3accc3['addClass'](_0x199bbb);

}else void 0x0!==_0x48ea39&&'boolean'!==_0x5ebd38||(_0x199bbb=_0x5d8691(this),_0x199bbb&&_0x14b923['set'](this,'__className__',_0x199bbb),this['setAttribute']&&this['setAttribute']('class',_0x199bbb||!0x1===_0x48ea39?'':_0x14b923['get'](this,'__className__')||''));

});

},'hasClass':function(_0x3223fa){
var _0x13313e,_0x5242a4=0x0;
for(_0x3223fa='\x20'+_0x3223fa+'\x20';
_0x13313e=this[_0x5242a4++];
)if(0x1===_0x13313e['nodeType']&&-0x1<('\x20'+_0x34cc5a(_0x5d8691(_0x13313e))+'\x20')['indexOf'](_0x3223fa))return!0x0;
return!0x1;

}
});
var _0x1312fc=/\r/g;
_0x4412d9['fn']['extend']({
'val':function(_0x1e25eb){
var _0x3d5ece,_0x4ebff1,_0x5a4fb8,_0x618d54=this[0x0];
if(arguments['length'])return _0x5a4fb8=_0x4412d9['isFunction'](_0x1e25eb),this['each'](function(_0x50643d){
var _0x14040f;
0x1===this['nodeType']&&(_0x14040f=_0x5a4fb8?_0x1e25eb['call'](this,_0x50643d,_0x4412d9(this)['val']()):_0x1e25eb,null==_0x14040f?_0x14040f='':'number'==typeof _0x14040f?_0x14040f+='':Array['isArray'](_0x14040f)&&(_0x14040f=_0x4412d9['map'](_0x14040f,function(_0x23be83){
return null==_0x23be83?'':_0x23be83+'';

})),_0x3d5ece=_0x4412d9['valHooks'][this['type']]||_0x4412d9['valHooks'][this['nodeName']['toLowerCase']()],_0x3d5ece&&'set'in _0x3d5ece&&void 0x0!==_0x3d5ece['set'](this,_0x14040f,'value')||(this['value']=_0x14040f));

});
if(_0x618d54)return _0x3d5ece=_0x4412d9['valHooks'][_0x618d54['type']]||_0x4412d9['valHooks'][_0x618d54['nodeName']['toLowerCase']()],_0x3d5ece&&'get'in _0x3d5ece&&void 0x0!==(_0x4ebff1=_0x3d5ece['get'](_0x618d54,'value'))?_0x4ebff1:(_0x4ebff1=_0x618d54['value'],'string'==typeof _0x4ebff1?_0x4ebff1['replace'](_0x1312fc,''):null==_0x4ebff1?'':_0x4ebff1);

}
});
_0x4412d9['extend']({
'valHooks':{
'option':{
'get':function(_0x366e6f){
var _0x1d5f74=_0x4412d9['find']['attr'](_0x366e6f,'value');
return null!=_0x1d5f74?_0x1d5f74:_0x34cc5a(_0x4412d9['text'](_0x366e6f));

}
},'select':{
'get':function(_0x13e260){
var _0x3dd518,_0x4d4ea7,_0x4ddd5f=_0x13e260['options'],_0x479c0a=_0x13e260['selectedIndex'],_0x26575c='select-one'===_0x13e260['type'],_0x1a9880=_0x26575c?null:[],_0x449a1d=_0x26575c?_0x479c0a+0x1:_0x4ddd5f['length'];
for(_0x4d4ea7=0x0>_0x479c0a?_0x449a1d:_0x26575c?_0x479c0a:0x0;
_0x4d4ea7<_0x449a1d;
_0x4d4ea7++)if(_0x3dd518=_0x4ddd5f[_0x4d4ea7],(_0x3dd518['selected']||_0x4d4ea7===_0x479c0a)&&!_0x3dd518['disabled']&&(!_0x3dd518['parentNode']['disabled']||!_0x4a5979(_0x3dd518['parentNode'],'optgroup'))){
if(_0x13e260=_0x4412d9(_0x3dd518)['val'](),_0x26575c)return _0x13e260;
_0x1a9880['push'](_0x13e260);

}return _0x1a9880;

},'set':function(_0x11dfa3,_0x17cc43){
for(var _0x363518,_0x198926,_0x111ccd=_0x11dfa3['options'],_0x220643=_0x4412d9['makeArray'](_0x17cc43),_0x4df925=_0x111ccd['length'];
_0x4df925--;
)_0x198926=_0x111ccd[_0x4df925],(_0x198926['selected']=-0x1<_0x4412d9['inArray'](_0x4412d9['valHooks']['option']['get'](_0x198926),_0x220643))&&(_0x363518=!0x0);
return _0x363518||(_0x11dfa3['selectedIndex']=-0x1),_0x220643;

}
}
}
});
_0x4412d9['each'](['radio','checkbox'],function(){
_0x4412d9['valHooks'][this]={
'set':function(_0xa9ef35,_0x4131c8){
if(Array['isArray'](_0x4131c8))return _0xa9ef35['checked']=-0x1<_0x4412d9['inArray'](_0x4412d9(_0xa9ef35)['val'](),_0x4131c8);

}
};
_0x474750['checkOn']||(_0x4412d9['valHooks'][this]['get']=function(_0x3ac191){
return null===_0x3ac191['getAttribute']('value')?'on':_0x3ac191['value'];

});

});
var _0x779e81=/^(?:focusinfocus|focusoutblur)$/;
_0x4412d9['extend'](_0x4412d9['event'],{
'trigger':function(_0x11c991,_0x38b3a5,_0x2ebfe1,_0xc76d40){
var _0x5846b2,_0x17b925,_0x360c84,_0x38dbe5,_0xa84df5,_0x310bb0,_0x283fa1,_0x16f5a5=[_0x2ebfe1||_0x19a732],_0x270c4f=_0x32611f['call'](_0x11c991,'type')?_0x11c991['type']:_0x11c991;
_0x5846b2=_0x32611f['call'](_0x11c991,'namespace')?_0x11c991['namespace']['split']('.'):[];
if(_0x17b925=_0x360c84=_0x2ebfe1=_0x2ebfe1||_0x19a732,0x3!==_0x2ebfe1['nodeType']&&0x8!==_0x2ebfe1['nodeType']&&!_0x779e81['test'](_0x270c4f+_0x4412d9['event']['triggered'])&&(-0x1<_0x270c4f['indexOf']('.')&&(_0x5846b2=_0x270c4f['split']('.'),_0x270c4f=_0x5846b2['shift'](),_0x5846b2['sort']()),_0xa84df5=0x0>_0x270c4f['indexOf'](':')&&'on'+_0x270c4f,_0x11c991=_0x11c991[_0x4412d9['expando']]?_0x11c991:new _0x4412d9['Event'](_0x270c4f,'object'==typeof _0x11c991&&_0x11c991),_0x11c991['isTrigger']=_0xc76d40?0x2:0x3,_0x11c991['namespace']=_0x5846b2['join']('.'),_0x11c991['rnamespace']=_0x11c991['namespace']?RegExp('(^|\x5c.)'+_0x5846b2['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x11c991['result']=void 0x0,_0x11c991['target']||(_0x11c991['target']=_0x2ebfe1),_0x38b3a5=null==_0x38b3a5?[_0x11c991]:_0x4412d9['makeArray'](_0x38b3a5,[_0x11c991]),_0x283fa1=_0x4412d9['event']['special'][_0x270c4f]||{

},_0xc76d40||!_0x283fa1['trigger']||!0x1!==_0x283fa1['trigger']['apply'](_0x2ebfe1,_0x38b3a5))){
if(!_0xc76d40&&!_0x283fa1['noBubble']&&!_0x4412d9['isWindow'](_0x2ebfe1)){
_0x38dbe5=_0x283fa1['delegateType']||_0x270c4f;
for(_0x779e81['test'](_0x38dbe5+_0x270c4f)||(_0x17b925=_0x17b925['parentNode']);
_0x17b925;
_0x17b925=_0x17b925['parentNode'])_0x16f5a5['push'](_0x17b925),_0x360c84=_0x17b925;
_0x360c84===(_0x2ebfe1['ownerDocument']||_0x19a732)&&_0x16f5a5['push'](_0x360c84['defaultView']||_0x360c84['parentWindow']||_0x1084c9);

}for(_0x5846b2=0x0;
(_0x17b925=_0x16f5a5[_0x5846b2++])&&!_0x11c991['isPropagationStopped']();
)_0x11c991['type']=0x1<_0x5846b2?_0x38dbe5:_0x283fa1['bindType']||_0x270c4f,(_0x310bb0=(_0x14b923['get'](_0x17b925,'events')||{

})[_0x11c991['type']]&&_0x14b923['get'](_0x17b925,'handle'))&&_0x310bb0['apply'](_0x17b925,_0x38b3a5),(_0x310bb0=_0xa84df5&&_0x17b925[_0xa84df5])&&_0x310bb0['apply']&&_0x42ebdd(_0x17b925)&&(_0x11c991['result']=_0x310bb0['apply'](_0x17b925,_0x38b3a5),!0x1===_0x11c991['result']&&_0x11c991['preventDefault']());
return _0x11c991['type']=_0x270c4f,_0xc76d40||_0x11c991['isDefaultPrevented']()||_0x283fa1['_default']&&!0x1!==_0x283fa1['_default']['apply'](_0x16f5a5['pop'](),_0x38b3a5)||!_0x42ebdd(_0x2ebfe1)||_0xa84df5&&_0x4412d9['isFunction'](_0x2ebfe1[_0x270c4f])&&!_0x4412d9['isWindow'](_0x2ebfe1)&&(_0x360c84=_0x2ebfe1[_0xa84df5],_0x360c84&&(_0x2ebfe1[_0xa84df5]=null),_0x4412d9['event']['triggered']=_0x270c4f,_0x2ebfe1[_0x270c4f](),_0x4412d9['event']['triggered']=void 0x0,_0x360c84&&(_0x2ebfe1[_0xa84df5]=_0x360c84)),_0x11c991['result'];

}
},'simulate':function(_0x3a35b6,_0x4d1965,_0x3e4bda){
_0x3a35b6=_0x4412d9['extend'](new _0x4412d9['Event'](),_0x3e4bda,{
'type':_0x3a35b6,'isSimulated':!0x0
});
_0x4412d9['event']['trigger'](_0x3a35b6,null,_0x4d1965);

}
});
_0x4412d9['fn']['extend']({
'trigger':function(_0xc8e459,_0x34c21a){
return this['each'](function(){
_0x4412d9['event']['trigger'](_0xc8e459,_0x34c21a,this);

});

},'triggerHandler':function(_0x2e7256,_0x7f2701){
var _0x1ae46b=this[0x0];
if(_0x1ae46b)return _0x4412d9['event']['trigger'](_0x2e7256,_0x7f2701,_0x1ae46b,!0x0);

}
});
_0x4412d9['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x47ad7e,_0x45126f){
_0x4412d9['fn'][_0x45126f]=function(_0x13992b,_0x1d17be){
return 0x0<arguments['length']?this['on'](_0x45126f,null,_0x13992b,_0x1d17be):this['trigger'](_0x45126f);

};

});
_0x4412d9['fn']['extend']({
'hover':function(_0x170919,_0x55abb7){
return this['mouseenter'](_0x170919)['mouseleave'](_0x55abb7||_0x170919);

}
});
_0x474750['focusin']='onfocusin'in _0x1084c9;
_0x474750['focusin']||_0x4412d9['each']({
'focus':'focusin','blur':'focusout'
},function(_0x4e0239,_0x35a995){
var _0x197194=function(_0x2c88a0){
_0x4412d9['event']['simulate'](_0x35a995,_0x2c88a0['target'],_0x4412d9['event']['fix'](_0x2c88a0));

};
_0x4412d9['event']['special'][_0x35a995]={
'setup':function(){
var _0x4ec886=this['ownerDocument']||this,_0x240575=_0x14b923['access'](_0x4ec886,_0x35a995);
_0x240575||_0x4ec886['addEventListener'](_0x4e0239,_0x197194,!0x0);
_0x14b923['access'](_0x4ec886,_0x35a995,(_0x240575||0x0)+0x1);

},'teardown':function(){
var _0x220c11=this['ownerDocument']||this,_0x121b04=_0x14b923['access'](_0x220c11,_0x35a995)-0x1;
_0x121b04?_0x14b923['access'](_0x220c11,_0x35a995,_0x121b04):(_0x220c11['removeEventListener'](_0x4e0239,_0x197194,!0x0),_0x14b923['remove'](_0x220c11,_0x35a995));

}
};

});
var _0x251eb1=_0x1084c9['location'],_0x57f06b=_0x4412d9['now'](),_0x115cfb=/\?/;
_0x4412d9['parseXML']=function(_0x564d16){
var _0x25ea37;
if(!_0x564d16||'string'!=typeof _0x564d16)return null;
try{
_0x25ea37=new _0x1084c9['DOMParser']()['parseFromString'](_0x564d16,'text/xml');

}catch(_0x3b09aa){
_0x25ea37=void 0x0;

}return _0x25ea37&&!_0x25ea37['getElementsByTagName']('parsererror')['length']||_0x4412d9['error']('Invalid\x20XML:\x20'+_0x564d16),_0x25ea37;

};
var _0x230935=/\[\]$/,_0x31ae1a=/\r?\n/g,_0x283526=/^(?:submit|button|image|reset|file)$/i,_0x1fb1f6=/^(?:input|select|textarea|keygen)/i;
_0x4412d9['param']=function(_0x3023c5,_0x5da62){
var _0x59a5f5,_0x1f1e04=[],_0x29e415=function(_0x536284,_0x24e9cc){
var _0x55004a=_0x4412d9['isFunction'](_0x24e9cc)?_0x24e9cc():_0x24e9cc;
_0x1f1e04[_0x1f1e04['length']]=encodeURIComponent(_0x536284)+'='+encodeURIComponent(null==_0x55004a?'':_0x55004a);

};
if(Array['isArray'](_0x3023c5)||_0x3023c5['jquery']&&!_0x4412d9['isPlainObject'](_0x3023c5))_0x4412d9['each'](_0x3023c5,function(){
_0x29e415(this['name'],this['value']);

});
else for(_0x59a5f5 in _0x3023c5)_0x166114(_0x59a5f5,_0x3023c5[_0x59a5f5],_0x5da62,_0x29e415);
return _0x1f1e04['join']('&');

};
_0x4412d9['fn']['extend']({
'serialize':function(){
return _0x4412d9['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x11648f=_0x4412d9['prop'](this,'elements');
return _0x11648f?_0x4412d9['makeArray'](_0x11648f):this;

})['filter'](function(){
var _0x479df7=this['type'];
return this['name']&&!_0x4412d9(this)['is'](':disabled')&&_0x1fb1f6['test'](this['nodeName'])&&!_0x283526['test'](_0x479df7)&&(this['checked']||!_0x2da853['test'](_0x479df7));

})['map'](function(_0x5c4957,_0x45dbd8){
var _0x5234b2=_0x4412d9(this)['val']();
return null==_0x5234b2?null:Array['isArray'](_0x5234b2)?_0x4412d9['map'](_0x5234b2,function(_0x32de84){
return{
'name':_0x45dbd8['name'],'value':_0x32de84['replace'](_0x31ae1a,'\x0d\x0a')
};

}):{
'name':_0x45dbd8['name'],'value':_0x5234b2['replace'](_0x31ae1a,'\x0d\x0a')
};

})['get']();

}
});
var _0x31c507=/%20/g,_0x3986d5=/#.*$/,_0x598939=/([?&])_=[^&]*/,_0x36651a=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x41e357=/^(?:GET|HEAD)$/,_0x3d6a4e=/^\/\//,_0x3df85e={

},_0x422e47={

},_0x161a4b='*/'['concat']('*'),_0x11aeb2=_0x19a732['createElement']('a');
_0x11aeb2['href']=_0x251eb1['href'];
_0x4412d9['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x251eb1['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x251eb1['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x161a4b,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x4412d9['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0xbe6f44,_0x59a40e){
return _0x59a40e?_0x512f56(_0x512f56(_0xbe6f44,_0x4412d9['ajaxSettings']),_0x59a40e):_0x512f56(_0x4412d9['ajaxSettings'],_0xbe6f44);

},'ajaxPrefilter':_0x65f09a(_0x3df85e),'ajaxTransport':_0x65f09a(_0x422e47),'ajax':function(_0xf7636b,_0x35e8d){
function _0x1ea564(_0xf708f9,_0x2f850b,_0x41a249,_0x48e4eb){
var _0x1b2de6,_0x1b61b7,_0x4a7d71,_0x1cc973,_0x278940=_0x2f850b;
if(!_0x3a1374){
_0x3a1374=!0x0;
_0xd024b&&_0x1084c9['clearTimeout'](_0xd024b);
_0x18e331=void 0x0;
_0x525b92=_0x48e4eb||'';
_0x28b188['readyState']=0x0<_0xf708f9?0x4:0x0;
_0x48e4eb=0xc8<=_0xf708f9&&0x12c>_0xf708f9||0x130===_0xf708f9;
if(_0x41a249){
_0x4a7d71=_0x229574;
for(var _0x34b094=_0x28b188,_0x364eb9,_0x1a0175,_0x522c95,_0x1a81c2,_0x897e01=_0x4a7d71['contents'],_0x1d4a36=_0x4a7d71['dataTypes'];
'*'===_0x1d4a36[0x0];
)_0x1d4a36['shift'](),void 0x0===_0x364eb9&&(_0x364eb9=_0x4a7d71['mimeType']||_0x34b094['getResponseHeader']('Content-Type'));
if(_0x364eb9)for(_0x1a0175 in _0x897e01)if(_0x897e01[_0x1a0175]&&_0x897e01[_0x1a0175]['test'](_0x364eb9)){
_0x1d4a36['unshift'](_0x1a0175);
break;

}if(_0x1d4a36[0x0]in _0x41a249)_0x522c95=_0x1d4a36[0x0];
else{
for(_0x1a0175 in _0x41a249){
if(!_0x1d4a36[0x0]||_0x4a7d71['converters'][_0x1a0175+'\x20'+_0x1d4a36[0x0]]){
_0x522c95=_0x1a0175;
break;

}_0x1a81c2||(_0x1a81c2=_0x1a0175);

}_0x522c95=_0x522c95||_0x1a81c2;

}_0x4a7d71=_0x41a249=_0x522c95?(_0x522c95!==_0x1d4a36[0x0]&&_0x1d4a36['unshift'](_0x522c95),_0x41a249[_0x522c95]):void 0x0;

}var _0x33ff46;
_0x1a9e2e:{
_0x41a249=_0x229574;
_0x364eb9=_0x4a7d71;
_0x1a0175=_0x28b188;
_0x522c95=_0x48e4eb;
var _0xcb15dd,_0x1c0167,_0x4ec0cf;
_0x4a7d71={

};
_0x34b094=_0x41a249['dataTypes']['slice']();
if(_0x34b094[0x1])for(_0xcb15dd in _0x41a249['converters'])_0x4a7d71[_0xcb15dd['toLowerCase']()]=_0x41a249['converters'][_0xcb15dd];
for(_0x1a81c2=_0x34b094['shift']();
_0x1a81c2;
)if(_0x41a249['responseFields'][_0x1a81c2]&&(_0x1a0175[_0x41a249['responseFields'][_0x1a81c2]]=_0x364eb9),!_0x4ec0cf&&_0x522c95&&_0x41a249['dataFilter']&&(_0x364eb9=_0x41a249['dataFilter'](_0x364eb9,_0x41a249['dataType'])),_0x4ec0cf=_0x1a81c2,_0x1a81c2=_0x34b094['shift']())if('*'===_0x1a81c2)_0x1a81c2=_0x4ec0cf;
else if('*'!==_0x4ec0cf&&_0x4ec0cf!==_0x1a81c2){
if(_0xcb15dd=_0x4a7d71[_0x4ec0cf+'\x20'+_0x1a81c2]||_0x4a7d71['*\x20'+_0x1a81c2],!_0xcb15dd)for(_0x33ff46 in _0x4a7d71)if(_0x1c0167=_0x33ff46['split']('\x20'),_0x1c0167[0x1]===_0x1a81c2&&(_0xcb15dd=_0x4a7d71[_0x4ec0cf+'\x20'+_0x1c0167[0x0]]||_0x4a7d71['*\x20'+_0x1c0167[0x0]])){
!0x0===_0xcb15dd?_0xcb15dd=_0x4a7d71[_0x33ff46]:!0x0!==_0x4a7d71[_0x33ff46]&&(_0x1a81c2=_0x1c0167[0x0],_0x34b094['unshift'](_0x1c0167[0x1]));
break;

}if(!0x0!==_0xcb15dd)if(_0xcb15dd&&_0x41a249['throws'])_0x364eb9=_0xcb15dd(_0x364eb9);
else try{
_0x364eb9=_0xcb15dd(_0x364eb9);

}catch(_0x3f0343){
_0x33ff46={
'state':'parsererror','error':_0xcb15dd?_0x3f0343:'No\x20conversion\x20from\x20'+_0x4ec0cf+'\x20to\x20'+_0x1a81c2
};
break _0x1a9e2e;

}
}_0x33ff46={
'state':'success','data':_0x364eb9
};

}_0x4a7d71=_0x33ff46;
_0x48e4eb?(_0x229574['ifModified']&&(_0x1cc973=_0x28b188['getResponseHeader']('Last-Modified'),_0x1cc973&&(_0x4412d9['lastModified'][_0x57350e]=_0x1cc973),_0x1cc973=_0x28b188['getResponseHeader']('etag'),_0x1cc973&&(_0x4412d9['etag'][_0x57350e]=_0x1cc973)),0xcc===_0xf708f9||'HEAD'===_0x229574['type']?_0x278940='nocontent':0x130===_0xf708f9?_0x278940='notmodified':(_0x278940=_0x4a7d71['state'],_0x1b2de6=_0x4a7d71['data'],_0x1b61b7=_0x4a7d71['error'],_0x48e4eb=!_0x1b61b7)):(_0x1b61b7=_0x278940,!_0xf708f9&&_0x278940||(_0x278940='error',0x0>_0xf708f9&&(_0xf708f9=0x0)));
_0x28b188['status']=_0xf708f9;
_0x28b188['statusText']=(_0x2f850b||_0x278940)+'';
_0x48e4eb?_0x2c4471['resolveWith'](_0x59c259,[_0x1b2de6,_0x278940,_0x28b188]):_0x2c4471['rejectWith'](_0x59c259,[_0x28b188,_0x278940,_0x1b61b7]);
_0x28b188['statusCode'](_0x5d9be2);
_0x5d9be2=void 0x0;
_0x20e97a&&_0x3faeb3['trigger'](_0x48e4eb?'ajaxSuccess':'ajaxError',[_0x28b188,_0x229574,_0x48e4eb?_0x1b2de6:_0x1b61b7]);
_0x393384['fireWith'](_0x59c259,[_0x28b188,_0x278940]);
_0x20e97a&&(_0x3faeb3['trigger']('ajaxComplete',[_0x28b188,_0x229574]),--_0x4412d9['active']||_0x4412d9['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0xf7636b&&(_0x35e8d=_0xf7636b,_0xf7636b=void 0x0);
_0x35e8d=_0x35e8d||{

};
var _0x18e331,_0x57350e,_0x525b92,_0x336a99,_0xd024b,_0x3622a2,_0x3a1374,_0x20e97a,_0x10d0dc,_0x29c54d,_0x229574=_0x4412d9['ajaxSetup']({

},_0x35e8d),_0x59c259=_0x229574['context']||_0x229574,_0x3faeb3=_0x229574['context']&&(_0x59c259['nodeType']||_0x59c259['jquery'])?_0x4412d9(_0x59c259):_0x4412d9['event'],_0x2c4471=_0x4412d9['Deferred'](),_0x393384=_0x4412d9['Callbacks']('once\x20memory'),_0x5d9be2=_0x229574['statusCode']||{

},_0x25874d={

},_0x30e3c1={

},_0x22c9f9='canceled',_0x28b188={
'readyState':0x0,'getResponseHeader':function(_0x25f61f){
var _0x5d3521;
if(_0x3a1374){
if(!_0x336a99)for(_0x336a99={

};
_0x5d3521=_0x36651a['exec'](_0x525b92);
)_0x336a99[_0x5d3521[0x1]['toLowerCase']()]=_0x5d3521[0x2];
_0x5d3521=_0x336a99[_0x25f61f['toLowerCase']()];

}return null==_0x5d3521?null:_0x5d3521;

},'getAllResponseHeaders':function(){
return _0x3a1374?_0x525b92:null;

},'setRequestHeader':function(_0x3dae4a,_0x46a436){
return null==_0x3a1374&&(_0x3dae4a=_0x30e3c1[_0x3dae4a['toLowerCase']()]=_0x30e3c1[_0x3dae4a['toLowerCase']()]||_0x3dae4a,_0x25874d[_0x3dae4a]=_0x46a436),this;

},'overrideMimeType':function(_0x3ced8a){
return null==_0x3a1374&&(_0x229574['mimeType']=_0x3ced8a),this;

},'statusCode':function(_0x566027){
var _0x10fdcb;
if(_0x566027)if(_0x3a1374)_0x28b188['always'](_0x566027[_0x28b188['status']]);
else for(_0x10fdcb in _0x566027)_0x5d9be2[_0x10fdcb]=[_0x5d9be2[_0x10fdcb],_0x566027[_0x10fdcb]];
return this;

},'abort':function(_0x3c45aa){
_0x3c45aa=_0x3c45aa||_0x22c9f9;
return _0x18e331&&_0x18e331['abort'](_0x3c45aa),_0x1ea564(0x0,_0x3c45aa),this;

}
};
if(_0x2c4471['promise'](_0x28b188),_0x229574['url']=((_0xf7636b||_0x229574['url']||_0x251eb1['href'])+'')['replace'](_0x3d6a4e,_0x251eb1['protocol']+'//'),_0x229574['type']=_0x35e8d['method']||_0x35e8d['type']||_0x229574['method']||_0x229574['type'],_0x229574['dataTypes']=(_0x229574['dataType']||'*')['toLowerCase']()['match'](_0x5940ff)||[''],null==_0x229574['crossDomain']){
_0x3622a2=_0x19a732['createElement']('a');
try{
_0x3622a2['href']=_0x229574['url'],_0x3622a2['href']=_0x3622a2['href'],_0x229574['crossDomain']=_0x11aeb2['protocol']+'//'+_0x11aeb2['host']!=_0x3622a2['protocol']+'//'+_0x3622a2['host'];

}catch(_0x2d0a53){
_0x229574['crossDomain']=!0x0;

}
}if(_0x229574['data']&&_0x229574['processData']&&'string'!=typeof _0x229574['data']&&(_0x229574['data']=_0x4412d9['param'](_0x229574['data'],_0x229574['traditional'])),_0x696040(_0x3df85e,_0x229574,_0x35e8d,_0x28b188),_0x3a1374)return _0x28b188;
(_0x20e97a=_0x4412d9['event']&&_0x229574['global'])&&0x0===_0x4412d9['active']++&&_0x4412d9['event']['trigger']('ajaxStart');
_0x229574['type']=_0x229574['type']['toUpperCase']();
_0x229574['hasContent']=!_0x41e357['test'](_0x229574['type']);
_0x57350e=_0x229574['url']['replace'](_0x3986d5,'');
_0x229574['hasContent']?_0x229574['data']&&_0x229574['processData']&&0x0===(_0x229574['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x229574['data']=_0x229574['data']['replace'](_0x31c507,'+')):(_0x29c54d=_0x229574['url']['slice'](_0x57350e['length']),_0x229574['data']&&(_0x57350e+=(_0x115cfb['test'](_0x57350e)?'&':'?')+_0x229574['data'],delete _0x229574['data']),!0x1===_0x229574['cache']&&(_0x57350e=_0x57350e['replace'](_0x598939,'$1'),_0x29c54d=(_0x115cfb['test'](_0x57350e)?'&':'?')+'_='+_0x57f06b++ +_0x29c54d),_0x229574['url']=_0x57350e+_0x29c54d);
_0x229574['ifModified']&&(_0x4412d9['lastModified'][_0x57350e]&&_0x28b188['setRequestHeader']('If-Modified-Since',_0x4412d9['lastModified'][_0x57350e]),_0x4412d9['etag'][_0x57350e]&&_0x28b188['setRequestHeader']('If-None-Match',_0x4412d9['etag'][_0x57350e]));
(_0x229574['data']&&_0x229574['hasContent']&&!0x1!==_0x229574['contentType']||_0x35e8d['contentType'])&&_0x28b188['setRequestHeader']('Content-Type',_0x229574['contentType']);
_0x28b188['setRequestHeader']('Accept',_0x229574['dataTypes'][0x0]&&_0x229574['accepts'][_0x229574['dataTypes'][0x0]]?_0x229574['accepts'][_0x229574['dataTypes'][0x0]]+('*'!==_0x229574['dataTypes'][0x0]?',\x20'+_0x161a4b+';
\x20q=0.01':''):_0x229574['accepts']['*']);
for(_0x10d0dc in _0x229574['headers'])_0x28b188['setRequestHeader'](_0x10d0dc,_0x229574['headers'][_0x10d0dc]);
if(_0x229574['beforeSend']&&(!0x1===_0x229574['beforeSend']['call'](_0x59c259,_0x28b188,_0x229574)||_0x3a1374))return _0x28b188['abort']();
if(_0x22c9f9='abort',_0x393384['add'](_0x229574['complete']),_0x28b188['done'](_0x229574['success']),_0x28b188['fail'](_0x229574['error']),_0x18e331=_0x696040(_0x422e47,_0x229574,_0x35e8d,_0x28b188)){
if(_0x28b188['readyState']=0x1,_0x20e97a&&_0x3faeb3['trigger']('ajaxSend',[_0x28b188,_0x229574]),_0x3a1374)return _0x28b188;
_0x229574['async']&&0x0<_0x229574['timeout']&&(_0xd024b=_0x1084c9['setTimeout'](function(){
_0x28b188['abort']('timeout');

},_0x229574['timeout']));
try{
_0x3a1374=!0x1,_0x18e331['send'](_0x25874d,_0x1ea564);

}catch(_0x16340d){
if(_0x3a1374)throw _0x16340d;
_0x1ea564(-0x1,_0x16340d);

}
}else _0x1ea564(-0x1,'No\x20Transport');
return _0x28b188;

},'getJSON':function(_0x4d4709,_0x4acc7c,_0x115272){
return _0x4412d9['get'](_0x4d4709,_0x4acc7c,_0x115272,'json');

},'getScript':function(_0x29166a,_0x386fa2){
return _0x4412d9['get'](_0x29166a,void 0x0,_0x386fa2,'script');

}
});
_0x4412d9['each'](['get','post'],function(_0x55faac,_0x2678bb){
_0x4412d9[_0x2678bb]=function(_0x5d2d19,_0x57090d,_0x58244c,_0x243e00){
return _0x4412d9['isFunction'](_0x57090d)&&(_0x243e00=_0x243e00||_0x58244c,_0x58244c=_0x57090d,_0x57090d=void 0x0),_0x4412d9['ajax'](_0x4412d9['extend']({
'url':_0x5d2d19,'type':_0x2678bb,'dataType':_0x243e00,'data':_0x57090d,'success':_0x58244c
},_0x4412d9['isPlainObject'](_0x5d2d19)&&_0x5d2d19));

};

});
_0x4412d9['_evalUrl']=function(_0x4b8514){
return _0x4412d9['ajax']({
'url':_0x4b8514,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x4412d9['fn']['extend']({
'wrapAll':function(_0x39966a){
var _0x2b190f;
return this[0x0]&&(_0x4412d9['isFunction'](_0x39966a)&&(_0x39966a=_0x39966a['call'](this[0x0])),_0x2b190f=_0x4412d9(_0x39966a,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x2b190f['insertBefore'](this[0x0]),_0x2b190f['map'](function(){
for(var _0x48e415=this;
_0x48e415['firstElementChild'];
)_0x48e415=_0x48e415['firstElementChild'];
return _0x48e415;

})['append'](this)),this;

},'wrapInner':function(_0x3eea64){
return _0x4412d9['isFunction'](_0x3eea64)?this['each'](function(_0x3c3025){
_0x4412d9(this)['wrapInner'](_0x3eea64['call'](this,_0x3c3025));

}):this['each'](function(){
var _0x5bc822=_0x4412d9(this),_0x593e70=_0x5bc822['contents']();
_0x593e70['length']?_0x593e70['wrapAll'](_0x3eea64):_0x5bc822['append'](_0x3eea64);

});

},'wrap':function(_0x203d11){
var _0x4a3e3b=_0x4412d9['isFunction'](_0x203d11);
return this['each'](function(_0x1d786d){
_0x4412d9(this)['wrapAll'](_0x4a3e3b?_0x203d11['call'](this,_0x1d786d):_0x203d11);

});

},'unwrap':function(_0x49272e){
return this['parent'](_0x49272e)['not']('body')['each'](function(){
_0x4412d9(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x4412d9['expr']['pseudos']['hidden']=function(_0x30dd64){
return!_0x4412d9['expr']['pseudos']['visible'](_0x30dd64);

};
_0x4412d9['expr']['pseudos']['visible']=function(_0x25d25e){
return!(!_0x25d25e['offsetWidth']&&!_0x25d25e['offsetHeight']&&!_0x25d25e['getClientRects']()['length']);

};
_0x4412d9['ajaxSettings']['xhr']=function(){
try{
return new _0x1084c9['XMLHttpRequest']();

}catch(_0x1953f8){

}
};
var _0x4eff1d={
'0':0xc8,1223:0xcc
},_0x1b9596=_0x4412d9['ajaxSettings']['xhr']();
_0x474750['cors']=!!_0x1b9596&&'withCredentials'in _0x1b9596;
_0x474750['ajax']=_0x1b9596=!!_0x1b9596;
_0x4412d9['ajaxTransport'](function(_0x4c6eb6){
var _0x57551a,_0x38c322;
if(_0x474750['cors']||_0x1b9596&&!_0x4c6eb6['crossDomain'])return{
'send':function(_0x2ce4f9,_0x563ea6){
var _0x5ad66e,_0x4abc38=_0x4c6eb6['xhr']();
if(_0x4abc38['open'](_0x4c6eb6['type'],_0x4c6eb6['url'],_0x4c6eb6['async'],_0x4c6eb6['username'],_0x4c6eb6['password']),_0x4c6eb6['xhrFields'])for(_0x5ad66e in _0x4c6eb6['xhrFields'])_0x4abc38[_0x5ad66e]=_0x4c6eb6['xhrFields'][_0x5ad66e];
_0x4c6eb6['mimeType']&&_0x4abc38['overrideMimeType']&&_0x4abc38['overrideMimeType'](_0x4c6eb6['mimeType']);
_0x4c6eb6['crossDomain']||_0x2ce4f9['X-Requested-With']||(_0x2ce4f9['X-Requested-With']='XMLHttpRequest');
for(_0x5ad66e in _0x2ce4f9)_0x4abc38['setRequestHeader'](_0x5ad66e,_0x2ce4f9[_0x5ad66e]);
_0x57551a=function(_0x4de7b9){
return function(){
_0x57551a&&(_0x57551a=_0x38c322=_0x4abc38['onload']=_0x4abc38['onerror']=_0x4abc38['onabort']=_0x4abc38['onreadystatechange']=null,'abort'===_0x4de7b9?_0x4abc38['abort']():'error'===_0x4de7b9?'number'!=typeof _0x4abc38['status']?_0x563ea6(0x0,'error'):_0x563ea6(_0x4abc38['status'],_0x4abc38['statusText']):_0x563ea6(_0x4eff1d[_0x4abc38['status']]||_0x4abc38['status'],_0x4abc38['statusText'],'text'!==(_0x4abc38['responseType']||'text')||'string'!=typeof _0x4abc38['responseText']?{
'binary':_0x4abc38['response']
}:{
'text':_0x4abc38['responseText']
},_0x4abc38['getAllResponseHeaders']()));

};

};
_0x4abc38['onload']=_0x57551a();
_0x38c322=_0x4abc38['onerror']=_0x57551a('error');
void 0x0!==_0x4abc38['onabort']?_0x4abc38['onabort']=_0x38c322:_0x4abc38['onreadystatechange']=function(){
0x4===_0x4abc38['readyState']&&_0x1084c9['setTimeout'](function(){
_0x57551a&&_0x38c322();

});

};
_0x57551a=_0x57551a('abort');
try{
_0x4abc38['send'](_0x4c6eb6['hasContent']&&_0x4c6eb6['data']||null);

}catch(_0x46c8b6){
if(_0x57551a)throw _0x46c8b6;

}
},'abort':function(){
_0x57551a&&_0x57551a();

}
};

});
_0x4412d9['ajaxPrefilter'](function(_0x275948){
_0x275948['crossDomain']&&(_0x275948['contents']['script']=!0x1);

});
_0x4412d9['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x5d9e7f){
return _0x4412d9['globalEval'](_0x5d9e7f),_0x5d9e7f;

}
}
});
_0x4412d9['ajaxPrefilter']('script',function(_0x306d26){
void 0x0===_0x306d26['cache']&&(_0x306d26['cache']=!0x1);
_0x306d26['crossDomain']&&(_0x306d26['type']='GET');

});
_0x4412d9['ajaxTransport']('script',function(_0x3e6661){
if(_0x3e6661['crossDomain']){
var _0xf130e5,_0x1ca33a;
return{
'send':function(_0xe97217,_0x332ace){
_0xf130e5=_0x4412d9('<script>')['prop']({
'charset':_0x3e6661['scriptCharset'],'src':_0x3e6661['url']
})['on']('load\x20error',_0x1ca33a=function(_0x5280fe){
_0xf130e5['remove']();
_0x1ca33a=null;
_0x5280fe&&_0x332ace('error'===_0x5280fe['type']?0x194:0xc8,_0x5280fe['type']);

});
_0x19a732['head']['appendChild'](_0xf130e5[0x0]);

},'abort':function(){
_0x1ca33a&&_0x1ca33a();

}
};

}
});
var _0x2da0c1=[],_0xa5f917=/(=)\?(?=&|$)|\?\?/;
_0x4412d9['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x13052d=_0x2da0c1['pop']()||_0x4412d9['expando']+'_'+_0x57f06b++;
return this[_0x13052d]=!0x0,_0x13052d;

}
});
_0x4412d9['ajaxPrefilter']('json\x20jsonp',function(_0xc152bd,_0x2e25ba,_0x4dfc82){
var _0x2853cf,_0x167f50,_0x18acd0,_0x240e41=!0x1!==_0xc152bd['jsonp']&&(_0xa5f917['test'](_0xc152bd['url'])?'url':'string'==typeof _0xc152bd['data']&&0x0===(_0xc152bd['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0xa5f917['test'](_0xc152bd['data'])&&'data');
if(_0x240e41||'jsonp'===_0xc152bd['dataTypes'][0x0])return _0x2853cf=_0xc152bd['jsonpCallback']=_0x4412d9['isFunction'](_0xc152bd['jsonpCallback'])?_0xc152bd['jsonpCallback']():_0xc152bd['jsonpCallback'],_0x240e41?_0xc152bd[_0x240e41]=_0xc152bd[_0x240e41]['replace'](_0xa5f917,'$1'+_0x2853cf):!0x1!==_0xc152bd['jsonp']&&(_0xc152bd['url']+=(_0x115cfb['test'](_0xc152bd['url'])?'&':'?')+_0xc152bd['jsonp']+'='+_0x2853cf),_0xc152bd['converters']['script\x20json']=function(){
return _0x18acd0||_0x4412d9['error'](_0x2853cf+'\x20was\x20not\x20called'),_0x18acd0[0x0];

},_0xc152bd['dataTypes'][0x0]='json',_0x167f50=_0x1084c9[_0x2853cf],_0x1084c9[_0x2853cf]=function(){
_0x18acd0=arguments;

},_0x4dfc82['always'](function(){
void 0x0===_0x167f50?_0x4412d9(_0x1084c9)['removeProp'](_0x2853cf):_0x1084c9[_0x2853cf]=_0x167f50;
_0xc152bd[_0x2853cf]&&(_0xc152bd['jsonpCallback']=_0x2e25ba['jsonpCallback'],_0x2da0c1['push'](_0x2853cf));
_0x18acd0&&_0x4412d9['isFunction'](_0x167f50)&&_0x167f50(_0x18acd0[0x0]);
_0x18acd0=_0x167f50=void 0x0;

}),'script';

});
var _0xcad261=_0x474750,_0xc0ec01,_0x2ef5b5=_0x19a732['implementation']['createHTMLDocument']('')['body'];
_0xc0ec01=(_0x2ef5b5['innerHTML']='<form></form><form></form>',0x2===_0x2ef5b5['childNodes']['length']);
_0xcad261['createHTMLDocument']=_0xc0ec01;
_0x4412d9['parseHTML']=function(_0x55b032,_0x158232,_0x492753){
if('string'!=typeof _0x55b032)return[];
'boolean'==typeof _0x158232&&(_0x492753=_0x158232,_0x158232=!0x1);
var _0x405f47,_0x2e608a,_0x595bd9;
return _0x158232||(_0x474750['createHTMLDocument']?(_0x158232=_0x19a732['implementation']['createHTMLDocument'](''),_0x405f47=_0x158232['createElement']('base'),_0x405f47['href']=_0x19a732['location']['href'],_0x158232['head']['appendChild'](_0x405f47)):_0x158232=_0x19a732),_0x2e608a=_0x25f8ad['exec'](_0x55b032),_0x595bd9=!_0x492753&&[],_0x2e608a?[_0x158232['createElement'](_0x2e608a[0x1])]:(_0x2e608a=_0x595283([_0x55b032],_0x158232,_0x595bd9),_0x595bd9&&_0x595bd9['length']&&_0x4412d9(_0x595bd9)['remove'](),_0x4412d9['merge']([],_0x2e608a['childNodes']));

};
_0x4412d9['fn']['load']=function(_0x28df12,_0x427557,_0x46a272){
var _0x47e70d,_0x2d6e22,_0x30f4f5,_0x3d8130=this,_0x3c45e7=_0x28df12['indexOf']('\x20');
return-0x1<_0x3c45e7&&(_0x47e70d=_0x34cc5a(_0x28df12['slice'](_0x3c45e7)),_0x28df12=_0x28df12['slice'](0x0,_0x3c45e7)),_0x4412d9['isFunction'](_0x427557)?(_0x46a272=_0x427557,_0x427557=void 0x0):_0x427557&&'object'==typeof _0x427557&&(_0x2d6e22='POST'),0x0<_0x3d8130['length']&&_0x4412d9['ajax']({
'url':_0x28df12,'type':_0x2d6e22||'GET','dataType':'html','data':_0x427557
})['done'](function(_0x1a6806){
_0x30f4f5=arguments;
_0x3d8130['html'](_0x47e70d?_0x4412d9('<div>')['append'](_0x4412d9['parseHTML'](_0x1a6806))['find'](_0x47e70d):_0x1a6806);

})['always'](_0x46a272&&function(_0xa8b340,_0x1997c5){
_0x3d8130['each'](function(){
_0x46a272['apply'](this,_0x30f4f5||[_0xa8b340['responseText'],_0x1997c5,_0xa8b340]);

});

}),this;

};
_0x4412d9['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x9ab365,_0x2f3aa5){
_0x4412d9['fn'][_0x2f3aa5]=function(_0x32fca8){
return this['on'](_0x2f3aa5,_0x32fca8);

};

});
_0x4412d9['expr']['pseudos']['animated']=function(_0x33383a){
return _0x4412d9['grep'](_0x4412d9['timers'],function(_0x58f806){
return _0x33383a===_0x58f806['elem'];

})['length'];

};
_0x4412d9['offset']={
'setOffset':function(_0x474928,_0x2737bf,_0x3360f6){
var _0x1dd5de,_0x37fb72,_0x39db76,_0x1de189,_0x40fed5,_0x59fb8b,_0x2462b5=_0x4412d9['css'](_0x474928,'position'),_0xd66f6f=_0x4412d9(_0x474928),_0x2d6857={

};
'static'===_0x2462b5&&(_0x474928['style']['position']='relative');
_0x40fed5=_0xd66f6f['offset']();
_0x39db76=_0x4412d9['css'](_0x474928,'top');
_0x59fb8b=_0x4412d9['css'](_0x474928,'left');
('absolute'===_0x2462b5||'fixed'===_0x2462b5)&&-0x1<(_0x39db76+_0x59fb8b)['indexOf']('auto')?(_0x1dd5de=_0xd66f6f['position'](),_0x1de189=_0x1dd5de['top'],_0x37fb72=_0x1dd5de['left']):(_0x1de189=parseFloat(_0x39db76)||0x0,_0x37fb72=parseFloat(_0x59fb8b)||0x0);
_0x4412d9['isFunction'](_0x2737bf)&&(_0x2737bf=_0x2737bf['call'](_0x474928,_0x3360f6,_0x4412d9['extend']({

},_0x40fed5)));
null!=_0x2737bf['top']&&(_0x2d6857['top']=_0x2737bf['top']-_0x40fed5['top']+_0x1de189);
null!=_0x2737bf['left']&&(_0x2d6857['left']=_0x2737bf['left']-_0x40fed5['left']+_0x37fb72);
'using'in _0x2737bf?_0x2737bf['using']['call'](_0x474928,_0x2d6857):_0xd66f6f['css'](_0x2d6857);

}
};
_0x4412d9['fn']['extend']({
'offset':function(_0xdfcadb){
if(arguments['length'])return void 0x0===_0xdfcadb?this:this['each'](function(_0x198437){
_0x4412d9['offset']['setOffset'](this,_0xdfcadb,_0x198437);

});
var _0x2cc42d,_0x435f34,_0x5c6501,_0x235a3f,_0x2e4bec=this[0x0];
if(_0x2e4bec)return _0x2e4bec['getClientRects']()['length']?(_0x5c6501=_0x2e4bec['getBoundingClientRect'](),_0x2cc42d=_0x2e4bec['ownerDocument'],_0x435f34=_0x2cc42d['documentElement'],_0x235a3f=_0x2cc42d['defaultView'],{
'top':_0x5c6501['top']+_0x235a3f['pageYOffset']-_0x435f34['clientTop'],'left':_0x5c6501['left']+_0x235a3f['pageXOffset']-_0x435f34['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x149ec2,_0x24b2a4,_0x2eefc4=this[0x0],_0x303730={
'top':0x0,'left':0x0
};
return'fixed'===_0x4412d9['css'](_0x2eefc4,'position')?_0x24b2a4=_0x2eefc4['getBoundingClientRect']():(_0x149ec2=this['offsetParent'](),_0x24b2a4=this['offset'](),_0x4a5979(_0x149ec2[0x0],'html')||(_0x303730=_0x149ec2['offset']()),_0x303730={
'top':_0x303730['top']+_0x4412d9['css'](_0x149ec2[0x0],'borderTopWidth',!0x0),'left':_0x303730['left']+_0x4412d9['css'](_0x149ec2[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x24b2a4['top']-_0x303730['top']-_0x4412d9['css'](_0x2eefc4,'marginTop',!0x0),'left':_0x24b2a4['left']-_0x303730['left']-_0x4412d9['css'](_0x2eefc4,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x2fc541=this['offsetParent'];
_0x2fc541&&'static'===_0x4412d9['css'](_0x2fc541,'position');
)_0x2fc541=_0x2fc541['offsetParent'];
return _0x2fc541||_0x37938b;

});

}
});
_0x4412d9['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x58c78b,_0x469ede){
var _0x112d35='pageYOffset'===_0x469ede;
_0x4412d9['fn'][_0x58c78b]=function(_0x327990){
return _0x20b398(this,function(_0x2f5a90,_0x32daf4,_0x56f9db){
var _0x187d1d;
return _0x4412d9['isWindow'](_0x2f5a90)?_0x187d1d=_0x2f5a90:0x9===_0x2f5a90['nodeType']&&(_0x187d1d=_0x2f5a90['defaultView']),void 0x0===_0x56f9db?_0x187d1d?_0x187d1d[_0x469ede]:_0x2f5a90[_0x32daf4]:void(_0x187d1d?_0x187d1d['scrollTo'](_0x112d35?_0x187d1d['pageXOffset']:_0x56f9db,_0x112d35?_0x56f9db:_0x187d1d['pageYOffset']):_0x2f5a90[_0x32daf4]=_0x56f9db);

},_0x58c78b,_0x327990,arguments['length']);

};

});
_0x4412d9['each'](['top','left'],function(_0x56a4e1,_0x3a0a72){
_0x4412d9['cssHooks'][_0x3a0a72]=_0x705a67(_0x474750['pixelPosition'],function(_0x3fa3f0,_0x434f65){
if(_0x434f65)return _0x434f65=_0x102f62(_0x3fa3f0,_0x3a0a72),_0x46926f['test'](_0x434f65)?_0x4412d9(_0x3fa3f0)['position']()[_0x3a0a72]+'px':_0x434f65;

});

});
_0x4412d9['each']({
'Height':'height','Width':'width'
},function(_0x3e5c05,_0x4c5f4f){
_0x4412d9['each']({
'padding':'inner'+_0x3e5c05,'content':_0x4c5f4f,'':'outer'+_0x3e5c05
},function(_0x15773e,_0x38cfa9){
_0x4412d9['fn'][_0x38cfa9]=function(_0x3ce1b0,_0x17ad30){
var _0x332239=arguments['length']&&(_0x15773e||'boolean'!=typeof _0x3ce1b0),_0x442c8a=_0x15773e||(!0x0===_0x3ce1b0||!0x0===_0x17ad30?'margin':'border');
return _0x20b398(this,function(_0x171809,_0x55b86b,_0x1e5077){
var _0x347782;
return _0x4412d9['isWindow'](_0x171809)?0x0===_0x38cfa9['indexOf']('outer')?_0x171809['inner'+_0x3e5c05]:_0x171809['document']['documentElement']['client'+_0x3e5c05]:0x9===_0x171809['nodeType']?(_0x347782=_0x171809['documentElement'],Math['max'](_0x171809['body']['scroll'+_0x3e5c05],_0x347782['scroll'+_0x3e5c05],_0x171809['body']['offset'+_0x3e5c05],_0x347782['offset'+_0x3e5c05],_0x347782['client'+_0x3e5c05])):void 0x0===_0x1e5077?_0x4412d9['css'](_0x171809,_0x55b86b,_0x442c8a):_0x4412d9['style'](_0x171809,_0x55b86b,_0x1e5077,_0x442c8a);

},_0x4c5f4f,_0x332239?_0x3ce1b0:void 0x0,_0x332239);

};

});

});
_0x4412d9['fn']['extend']({
'bind':function(_0x40c188,_0x5e7a54,_0x380a63){
return this['on'](_0x40c188,null,_0x5e7a54,_0x380a63);

},'unbind':function(_0x2a0d8b,_0x45d5f9){
return this['off'](_0x2a0d8b,null,_0x45d5f9);

},'delegate':function(_0x223616,_0xfec710,_0x40e828,_0x41ef81){
return this['on'](_0xfec710,_0x223616,_0x40e828,_0x41ef81);

},'undelegate':function(_0x45ad8f,_0x35bcba,_0x1eda7e){
return 0x1===arguments['length']?this['off'](_0x45ad8f,'**'):this['off'](_0x35bcba,_0x45ad8f||'**',_0x1eda7e);

}
});
_0x4412d9['holdReady']=function(_0x305391){
_0x305391?_0x4412d9['readyWait']++:_0x4412d9['ready'](!0x0);

};
_0x4412d9['isArray']=Array['isArray'];
_0x4412d9['parseJSON']=JSON['parse'];
_0x4412d9['nodeName']=_0x4a5979;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x4412d9;

});
var _0xc05c04=_0x1084c9['jQuery'],_0x28ee61=_0x1084c9['$'];
return _0x4412d9['noConflict']=function(_0x836084){
return _0x1084c9['$']===_0x4412d9&&(_0x1084c9['$']=_0x28ee61),_0x836084&&_0x1084c9['jQuery']===_0x4412d9&&(_0x1084c9['jQuery']=_0xc05c04),_0x4412d9;

},_0x267a31||(_0x1084c9['jQuery']=_0x1084c9['$']=_0x4412d9),_0x4412d9;

});
function getInternetExplorerVersion(){
var _0x406b46=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x406b46=parseFloat(RegExp['$1']));
return _0x406b46;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x5bb53f){
for(var _0x29c064=window['location']['search']['substring'](0x1)['split']('&'),_0x5e61ef=0x0;
_0x5e61ef<_0x29c064['length'];
_0x5e61ef++){
var _0x4d5ea8=_0x29c064[_0x5e61ef]['split']('=');
if(decodeURIComponent(_0x4d5ea8[0x0])==_0x5bb53f)return decodeURIComponent(_0x4d5ea8[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x6ff7b6,_0x4017ca){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x4017ca||null;
this['settings']={

};
for(var _0x362ded in this['defaults'])this['settings'][_0x362ded]=this['defaults'][_0x362ded];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x6ff7b6))for(var _0x11815b in _0x6ff7b6)this['settings'][_0x11815b]=_0x6ff7b6[_0x11815b];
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
var _0x267d2d=this,_0x4df7aa=this['settings'],_0x2884f8={

},_0x23e14d;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x2884f8=jukebox['Manager']['features']);
if(!0x0===_0x2884f8['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0xf5f3b7=function(_0x271566){
_0x267d2d['__addToManager'](_0x271566);

};
this['context']['addEventListener']('canplaythrough',_0xf5f3b7,!0x0);
window['setTimeout'](function(){
_0x267d2d['context']['removeEventListener']('canplaythrough',_0xf5f3b7,!0x0);
_0xf5f3b7('timeout');

},_0x4df7aa['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x23e14d in this['HTML5API'])this[_0x23e14d]=this['HTML5API'][_0x23e14d];
0x1<_0x2884f8['channels']?!0x0===_0x4df7aa['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x4df7aa['spritemap'][_0x4df7aa['autoplay']]&&this['play'](_0x4df7aa['autoplay']):0x1===_0x2884f8['channels']&&void 0x0!==_0x4df7aa['spritemap'][_0x4df7aa['autoplay']]&&(this['backgroundMusic']=_0x4df7aa['spritemap'][_0x4df7aa['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x4df7aa['autoplay']));
0x1==_0x2884f8['channels']&&!0x0!==_0x4df7aa['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x267d2d['isPlaying']&&(_0x267d2d['pause'](),_0x267d2d['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x267d2d['__wasAutoPaused']&&(_0x267d2d['resume'](),delete _0x267d2d['_wasAutoPaused']);

}));

}else if(!0x0===_0x2884f8['flashaudio']){
for(_0x23e14d in this['FLASHAPI'])this[_0x23e14d]=this['FLASHAPI'][_0x23e14d];
_0x2884f8=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x4df7aa['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x2884f8);
!0x0===_0x4df7aa['autoplay']?this['play'](0x0):_0x4df7aa['spritemap'][_0x4df7aa['autoplay']]&&this['play'](_0x4df7aa['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x28eb4a){
var _0x5478cd,_0x27d07e=this['settings']['flashMediaElement'],_0x54a7b0,_0x3124ff={
'flashvars':_0x28eb4a['join']('&'),'quality':'high','bgcolor':'#FFFFFF','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x5478cd=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x5478cd);
var _0x59f655=document['createElement']('object');
_0x59f655['id']='jukebox-flashstream-'+this['id'];
_0x59f655['setAttribute']('type','application/x-shockwave-flash');
_0x59f655['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x59f655['setAttribute']('width','0');
_0x59f655['setAttribute']('height','0');
_0x3124ff['movie']=_0x27d07e+'?x='+(Date['now']?Date['now']():+new Date());
_0x3124ff['flashvars']=_0x28eb4a['join']('&amp;
');
for(_0x54a7b0 in _0x3124ff)_0x28eb4a=document['createElement']('param'),_0x28eb4a['setAttribute']('name',_0x54a7b0),_0x28eb4a['setAttribute']('value',_0x3124ff[_0x54a7b0]),_0x59f655['appendChild'](_0x28eb4a);
_0x5478cd['outerHTML']=_0x59f655['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x5478cd=document['createElement']('embed');
_0x5478cd['id']='jukebox-flashstream-'+this['id'];
_0x5478cd['setAttribute']('type','application/x-shockwave-flash');
_0x5478cd['setAttribute']('width','100');
_0x5478cd['setAttribute']('height','100');
_0x3124ff['play']=!0x1;
_0x3124ff['loop']=!0x1;
_0x3124ff['src']=_0x27d07e+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x54a7b0 in _0x3124ff)_0x5478cd['setAttribute'](_0x54a7b0,_0x3124ff[_0x54a7b0]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x5478cd);
this['context']=_0x5478cd;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x2d9c88=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x2d9c88,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x2d9c88-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x3b313c,_0x46db7f){
if(null!==this['isPlaying']&&!0x0!==_0x46db7f)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x3b313c,this['id']);
else{
var _0x4e36ea=this['settings']['spritemap'],_0x2d3b69;
if(void 0x0!==_0x4e36ea[_0x3b313c])_0x2d3b69=_0x4e36ea[_0x3b313c]['start'];
else if('number'===typeof _0x3b313c){
_0x2d3b69=_0x3b313c;
for(var _0x1d213f in _0x4e36ea)if(_0x2d3b69>=_0x4e36ea[_0x1d213f]['start']&&_0x2d3b69<=_0x4e36ea[_0x1d213f]['end']){
_0x3b313c=_0x1d213f;
break;

}
}void 0x0!==_0x2d3b69&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x4e36ea[_0x3b313c])&&(this['isPlaying']=this['settings']['spritemap'][_0x3b313c],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x2d3b69));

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

},'resume':function(_0x5a33cb){
_0x5a33cb='number'===typeof _0x5a33cb?_0x5a33cb:this['__lastPosition'];
if(null!==_0x5a33cb)return this['play'](_0x5a33cb),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x190fb1){
this['context']['volume']=_0x190fb1;
return 0.0001>Math['abs'](this['context']['volume']-_0x190fb1)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x3357e1){
try{
return this['context']['currentTime']=_0x3357e1,!0x0;

}catch(_0x4763e7){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x5d2752){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x5d2752),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x154e88){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x154e88):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x37f344){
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
for(var _0x49471c in this['defaults'])this['settings'][_0x49471c]=this['defaults'][_0x49471c];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x37f344))for(var _0x4233b7 in _0x37f344)this['settings'][_0x4233b7]=_0x37f344[_0x4233b7];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x29026b=window['Audio']&&new Audio();
if(_0x29026b&&_0x29026b['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x258cbb=[{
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
}],_0x5825fc,_0x4e5735,_0x4275a2=0x0,_0x2413de=_0x258cbb['length'];
_0x4275a2<_0x2413de;
_0x4275a2++)if(_0x4e5735=_0x258cbb[_0x4275a2]['e'],_0x258cbb[_0x4275a2]['m']['length']&&'object'===typeof _0x258cbb[_0x4275a2]['m'])for(var _0xb4d91c=0x0,_0x528338=_0x258cbb[_0x4275a2]['m']['length'];
_0xb4d91c<_0x528338;
_0xb4d91c++)if(_0x5825fc=_0x258cbb[_0x4275a2]['m'][_0xb4d91c],''!==_0x29026b['canPlayType'](_0x5825fc)){
this['codecs'][_0x4e5735]=_0x5825fc;
break;

}else this['codecs'][_0x4e5735]||(this['codecs'][_0x4e5735]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x29026b['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x29026b['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x3cbada){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x508285){
return this['__players']&&void 0x0!==this['__players'][_0x508285]?this['__players'][_0x508285]:null;

},'__getClone':function(_0x1b3ee0,_0x4da20d){
for(var _0x51d00a in this['__clones']){
var _0x2ab73e=this['__clones'][_0x51d00a];
if(null===_0x2ab73e['isPlaying']&&_0x2ab73e['origin']===_0x1b3ee0)return _0x2ab73e;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x4da20d)){
_0x51d00a={

};
for(var _0x51084e in _0x4da20d)_0x51d00a[_0x51084e]=_0x4da20d[_0x51084e];
_0x51d00a['autoplay']=!0x1;
_0x51084e=new jukebox['Player'](_0x51d00a,_0x1b3ee0);
_0x51084e['isClone']=!0x0;
_0x51084e['wasReady']=!0x1;
return this['__clones'][_0x51084e['id']]=_0x51084e;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x360231=this['__queue'][0x0],_0x58dff7=this['__getPlayerById'](_0x360231['origin']);
if(null!==_0x58dff7){
var _0x4f86e9=this['__getClone'](_0x360231['origin'],_0x58dff7['settings']);
null!==_0x4f86e9&&(!0x0===this['features']['volume']&&(_0x58dff7=this['__players'][_0x360231['origin']])&&_0x4f86e9['setVolume'](_0x58dff7['getVolume']()),this['add'](_0x4f86e9),_0x4f86e9['play'](_0x360231['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x4f86e9 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x360231=this['__queue'][0x0],_0x58dff7=this['__getPlayerById'](_0x360231['origin']),null!==_0x58dff7&&_0x58dff7['play'](_0x360231['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x360231=this['__players'][_0x4f86e9],_0x58dff7=_0x360231['getCurrentTime']()||0x0,_0x360231['isPlaying']&&!0x1===_0x360231['wasReady']?_0x360231['wasReady']=_0x360231['setCurrentTime'](_0x360231['isPlaying']['start']):_0x360231['isPlaying']&&!0x0===_0x360231['wasReady']?_0x58dff7>_0x360231['isPlaying']['end']&&(!0x0===_0x360231['isPlaying']['loop']?_0x360231['play'](_0x360231['isPlaying']['start'],!0x0):_0x360231['stop']()):_0x360231['isClone']&&null===_0x360231['isPlaying']?this['remove'](_0x360231):void 0x0!==_0x360231['backgroundMusic']&&null===_0x360231['isPlaying']&&_0x58dff7>_0x360231['backgroundMusic']['end']&&_0x360231['backgroundHackForiOS']();

},'getPlayableResource':function(_0x160e1c){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x160e1c)&&(_0x160e1c=[_0x160e1c]);
for(var _0x2cf4bc=0x0,_0x5b494d=_0x160e1c['length'];
_0x2cf4bc<_0x5b494d;
_0x2cf4bc++){
var _0xc61ce3=_0x160e1c[_0x2cf4bc],_0x1380b1=_0xc61ce3['match'](/\.([^\.]*)$/)[0x1];
if(_0x1380b1&&this['codecs'][_0x1380b1])return _0xc61ce3;

}return null;

},'add':function(_0x492ec2){
return _0x492ec2 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x492ec2['id']]?(this['__playersLength']++,this['__players'][_0x492ec2['id']]=_0x492ec2,!0x0):!0x1;

},'remove':function(_0x37c5bb){
return _0x37c5bb instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x37c5bb['id']]?(this['__playersLength']--,delete this['__players'][_0x37c5bb['id']],!0x0):!0x1;

},'addToQueue':function(_0x4821a5,_0x2005aa){
return('string'===typeof _0x4821a5||'number'===typeof _0x4821a5)&&void 0x0!==this['__players'][_0x2005aa]?(this['__queue']['push']({
'pointer':_0x4821a5,'origin':_0x2005aa
}),!0x0):!0x1;

}
};
(function(){
var _0x574862=function(){
this['init']();

};
_0x574862['prototype']={
'init':function(){
var _0xcb20bc=this||_0x430464;
_0xcb20bc['_counter']=0x3e8;
_0xcb20bc['_html5AudioPool']=[];
_0xcb20bc['html5PoolSize']=0xa;
_0xcb20bc['_codecs']={

};
_0xcb20bc['_howls']=[];
_0xcb20bc['_muted']=!0x1;
_0xcb20bc['_volume']=0x1;
_0xcb20bc['_canPlayEvent']='canplaythrough';
_0xcb20bc['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0xcb20bc['masterGain']=null;
_0xcb20bc['noAudio']=!0x1;
_0xcb20bc['usingWebAudio']=!0x0;
_0xcb20bc['autoSuspend']=!0x1;
_0xcb20bc['ctx']=null;
_0xcb20bc['autoUnlock']=!0x0;
_0xcb20bc['_setup']();
return _0xcb20bc;

},'volume':function(_0x1ecc75){
var _0x52e30d=this||_0x430464;
_0x1ecc75=parseFloat(_0x1ecc75);
_0x52e30d['ctx']||_0x4c36ed();
if('undefined'!==typeof _0x1ecc75&&0x0<=_0x1ecc75&&0x1>=_0x1ecc75){
_0x52e30d['_volume']=_0x1ecc75;
if(_0x52e30d['_muted'])return _0x52e30d;
_0x52e30d['usingWebAudio']&&_0x52e30d['masterGain']['gain']['setValueAtTime'](_0x1ecc75,_0x430464['ctx']['currentTime']);
for(var _0x3debc2=0x0;
_0x3debc2<_0x52e30d['_howls']['length'];
_0x3debc2++)if(!_0x52e30d['_howls'][_0x3debc2]['_webAudio'])for(var _0x5bc3de=_0x52e30d['_howls'][_0x3debc2]['_getSoundIds'](),_0x84046d=0x0;
_0x84046d<_0x5bc3de['length'];
_0x84046d++){
var _0x320c55=_0x52e30d['_howls'][_0x3debc2]['_soundById'](_0x5bc3de[_0x84046d]);
_0x320c55&&_0x320c55['_node']&&(_0x320c55['_node']['volume']=_0x320c55['_volume']*_0x1ecc75);

}return _0x52e30d;

}return _0x52e30d['_volume'];

},'mute':function(_0x251fc0){
var _0xb7783=this||_0x430464;
_0xb7783['ctx']||_0x4c36ed();
_0xb7783['_muted']=_0x251fc0;
_0xb7783['usingWebAudio']&&_0xb7783['masterGain']['gain']['setValueAtTime'](_0x251fc0?0x0:_0xb7783['_volume'],_0x430464['ctx']['currentTime']);
for(var _0x36faab=0x0;
_0x36faab<_0xb7783['_howls']['length'];
_0x36faab++)if(!_0xb7783['_howls'][_0x36faab]['_webAudio'])for(var _0xb02ba2=_0xb7783['_howls'][_0x36faab]['_getSoundIds'](),_0xcee850=0x0;
_0xcee850<_0xb02ba2['length'];
_0xcee850++){
var _0x58d27c=_0xb7783['_howls'][_0x36faab]['_soundById'](_0xb02ba2[_0xcee850]);
_0x58d27c&&_0x58d27c['_node']&&(_0x58d27c['_node']['muted']=_0x251fc0?!0x0:_0x58d27c['_muted']);

}return _0xb7783;

},'unload':function(){
for(var _0x4bccee=this||_0x430464,_0x3f30a0=_0x4bccee['_howls']['length']-0x1;
0x0<=_0x3f30a0;
_0x3f30a0--)_0x4bccee['_howls'][_0x3f30a0]['unload']();
_0x4bccee['usingWebAudio']&&_0x4bccee['ctx']&&'undefined'!==typeof _0x4bccee['ctx']['close']&&(_0x4bccee['ctx']['close'](),_0x4bccee['ctx']=null,_0x4c36ed());
return _0x4bccee;

},'codecs':function(_0xafde29){
return(this||_0x430464)['_codecs'][_0xafde29['replace'](/^x-/,'')];

},'_setup':function(){
var _0x31158c=this||_0x430464;
_0x31158c['state']=_0x31158c['ctx']?_0x31158c['ctx']['state']||'suspended':'suspended';
_0x31158c['_autoSuspend']();
if(!_0x31158c['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0xd271e7=new Audio();
'undefined'===typeof _0xd271e7['oncanplaythrough']&&(_0x31158c['_canPlayEvent']='canplay');

}catch(_0x208207){
_0x31158c['noAudio']=!0x0;

}else _0x31158c['noAudio']=!0x0;
try{
_0xd271e7=new Audio(),_0xd271e7['muted']&&(_0x31158c['noAudio']=!0x0);

}catch(_0x12cd35){

}_0x31158c['noAudio']||_0x31158c['_setupCodecs']();
return _0x31158c;

},'_setupCodecs':function(){
var _0x5e1e9d=this||_0x430464,_0x37d249=null;
try{
_0x37d249='undefined'!==typeof Audio?new Audio():null;

}catch(_0x5a8e1){
return _0x5e1e9d;

}if(!_0x37d249||'function'!==typeof _0x37d249['canPlayType'])return _0x5e1e9d;
var _0x4c0333=_0x37d249['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x252336=_0x5e1e9d['_navigator']&&_0x5e1e9d['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x252336=_0x252336&&0x21>parseInt(_0x252336[0x0]['split']('/')[0x1],0xa);
_0x5e1e9d['_codecs']={
'mp3':!(_0x252336||!_0x4c0333&&!_0x37d249['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x4c0333,'opus':!!_0x37d249['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x37d249['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x37d249['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x37d249['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x37d249['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x37d249['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x37d249['canPlayType']('audio/x-m4a;
')||_0x37d249['canPlayType']('audio/m4a;
')||_0x37d249['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x37d249['canPlayType']('audio/x-mp4;
')||_0x37d249['canPlayType']('audio/mp4;
')||_0x37d249['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x37d249['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x37d249['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x37d249['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x37d249['canPlayType']('audio/x-flac;
')||_0x37d249['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x5e1e9d;

},'_unlockAudio':function(){
var _0x3d2213=this||_0x430464;
if(!_0x3d2213['_audioUnlocked']&&_0x3d2213['ctx']){
_0x3d2213['_audioUnlocked']=!0x1;
_0x3d2213['autoUnlock']=!0x1;
!_0x3d2213['_mobileUnloaded']&&0xac44!==_0x3d2213['ctx']['sampleRate']&&(_0x3d2213['_mobileUnloaded']=!0x0,_0x3d2213['unload']());
_0x3d2213['ctx']||_0x4c36ed();
_0x3d2213['ctx']&&(_0x3d2213['_scratchBuffer']=_0x3d2213['ctx']['createBuffer'](0x1,0x1,0x5622));
var _0x5b4bd4=function(){
for(var _0x52825d=0x0;
_0x52825d<_0x3d2213['html5PoolSize'];
_0x52825d++)try{
var _0x276b79=new Audio();
_0x276b79['_unlocked']=!0x0;
_0x3d2213['_releaseHtml5Audio'](_0x276b79);

}catch(_0x5a7a60){
_0x3d2213['noAudio']=!0x0;

}for(_0x52825d=0x0;
_0x52825d<_0x3d2213['_howls']['length'];
_0x52825d++)if(!_0x3d2213['_howls'][_0x52825d]['_webAudio'])for(var _0x276b79=_0x3d2213['_howls'][_0x52825d]['_getSoundIds'](),_0x19bb26=0x0;
_0x19bb26<_0x276b79['length'];
_0x19bb26++){
var _0x1973fc=_0x3d2213['_howls'][_0x52825d]['_soundById'](_0x276b79[_0x19bb26]);
_0x1973fc&&_0x1973fc['_node']&&!_0x1973fc['_node']['_unlocked']&&(_0x1973fc['_node']['_unlocked']=!0x0,_0x1973fc['_node']['load']());

}_0x3d2213['_autoResume']();
_0x3d2213['ctx']||_0x4c36ed();
var _0x47d5f4=_0x3d2213['ctx']['createBufferSource']();
_0x47d5f4['buffer']=_0x3d2213['_scratchBuffer'];
_0x47d5f4['connect'](_0x3d2213['ctx']['destination']);
'undefined'===typeof _0x47d5f4['start']?_0x47d5f4['noteOn'](0x0):_0x47d5f4['start'](0x0);
'function'===typeof _0x3d2213['ctx']['resume']&&_0x3d2213['ctx']['resume']();
_0x47d5f4['onended']=function(){
_0x47d5f4['disconnect'](0x0);
_0x3d2213['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x5b4bd4,!0x0);
document['removeEventListener']('touchend',_0x5b4bd4,!0x0);
document['removeEventListener']('click',_0x5b4bd4,!0x0);
for(var _0xec6337=0x0;
_0xec6337<_0x3d2213['_howls']['length'];
_0xec6337++)_0x3d2213['_howls'][_0xec6337]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x5b4bd4,!0x0);
document['addEventListener']('touchend',_0x5b4bd4,!0x0);
document['addEventListener']('click',_0x5b4bd4,!0x0);
return _0x3d2213;

}
},'_obtainHtml5Audio':function(){
var _0x3cf136=this||_0x430464;
if(_0x3cf136['_html5AudioPool']['length'])return _0x3cf136['_html5AudioPool']['pop']();
(_0x3cf136=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x3cf136 instanceof Promise||'function'===typeof _0x3cf136['then'])&&_0x3cf136['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x376eb4){
var _0x4391aa=this||_0x430464;
_0x376eb4['_unlocked']&&_0x4391aa['_html5AudioPool']['push'](_0x376eb4);
return _0x4391aa;

},'_autoSuspend':function(){
var _0x4552e9=this;
if(_0x4552e9['autoSuspend']&&_0x4552e9['ctx']&&'undefined'!==typeof _0x4552e9['ctx']['suspend']&&_0x430464['usingWebAudio']){
for(var _0x16fa58=0x0;
_0x16fa58<_0x4552e9['_howls']['length'];
_0x16fa58++)if(_0x4552e9['_howls'][_0x16fa58]['_webAudio'])for(var _0x275eb7=0x0;
_0x275eb7<_0x4552e9['_howls'][_0x16fa58]['_sounds']['length'];
_0x275eb7++)if(!_0x4552e9['_howls'][_0x16fa58]['_sounds'][_0x275eb7]['_paused'])return _0x4552e9;
_0x4552e9['_suspendTimer']&&clearTimeout(_0x4552e9['_suspendTimer']);
_0x4552e9['_suspendTimer']=setTimeout(function(){
_0x4552e9['autoSuspend']&&(_0x4552e9['_suspendTimer']=null,_0x4552e9['state']='suspending',_0x4552e9['ctx']['suspend']()['then'](function(){
_0x4552e9['state']='suspended';
_0x4552e9['_resumeAfterSuspend']&&(delete _0x4552e9['_resumeAfterSuspend'],_0x4552e9['_autoResume']());

}));

},0x7530);
return _0x4552e9;

}
},'_autoResume':function(){
var _0x5acedd=this;
if(_0x5acedd['ctx']&&'undefined'!==typeof _0x5acedd['ctx']['resume']&&_0x430464['usingWebAudio'])return'running'===_0x5acedd['state']&&_0x5acedd['_suspendTimer']?(clearTimeout(_0x5acedd['_suspendTimer']),_0x5acedd['_suspendTimer']=null):'suspended'===_0x5acedd['state']?(_0x5acedd['ctx']['resume']()['then'](function(){
_0x5acedd['state']='running';
for(var _0x3c8bc1=0x0;
_0x3c8bc1<_0x5acedd['_howls']['length'];
_0x3c8bc1++)_0x5acedd['_howls'][_0x3c8bc1]['_emit']('resume');

}),_0x5acedd['_suspendTimer']&&(clearTimeout(_0x5acedd['_suspendTimer']),_0x5acedd['_suspendTimer']=null)):'suspending'===_0x5acedd['state']&&(_0x5acedd['_resumeAfterSuspend']=!0x0),_0x5acedd;

}
};
var _0x430464=new _0x574862(),_0x326b9b=function(_0x404057){
!_0x404057['src']||0x0===_0x404057['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x404057);

};
_0x326b9b['prototype']={
'init':function(_0x214223){
var _0x56e596=this;
_0x430464['ctx']||_0x4c36ed();
_0x56e596['_autoplay']=_0x214223['autoplay']||!0x1;
_0x56e596['_format']='string'!==typeof _0x214223['format']?_0x214223['format']:[_0x214223['format']];
_0x56e596['_html5']=_0x214223['html5']||!0x1;
_0x56e596['_muted']=_0x214223['mute']||!0x1;
_0x56e596['_loop']=_0x214223['loop']||!0x1;
_0x56e596['_pool']=_0x214223['pool']||0x5;
_0x56e596['_preload']='boolean'===typeof _0x214223['preload']?_0x214223['preload']:!0x0;
_0x56e596['_rate']=_0x214223['rate']||0x1;
_0x56e596['_sprite']=_0x214223['sprite']||{

};
_0x56e596['_src']='string'!==typeof _0x214223['src']?_0x214223['src']:[_0x214223['src']];
_0x56e596['_volume']=void 0x0!==_0x214223['volume']?_0x214223['volume']:0x1;
_0x56e596['_xhrWithCredentials']=_0x214223['xhrWithCredentials']||!0x1;
_0x56e596['_duration']=0x0;
_0x56e596['_state']='unloaded';
_0x56e596['_sounds']=[];
_0x56e596['_endTimers']={

};
_0x56e596['_queue']=[];
_0x56e596['_playLock']=!0x1;
_0x56e596['_onend']=_0x214223['onend']?[{
'fn':_0x214223['onend']
}]:[];
_0x56e596['_onfade']=_0x214223['onfade']?[{
'fn':_0x214223['onfade']
}]:[];
_0x56e596['_onload']=_0x214223['onload']?[{
'fn':_0x214223['onload']
}]:[];
_0x56e596['_onloaderror']=_0x214223['onloaderror']?[{
'fn':_0x214223['onloaderror']
}]:[];
_0x56e596['_onplayerror']=_0x214223['onplayerror']?[{
'fn':_0x214223['onplayerror']
}]:[];
_0x56e596['_onpause']=_0x214223['onpause']?[{
'fn':_0x214223['onpause']
}]:[];
_0x56e596['_onplay']=_0x214223['onplay']?[{
'fn':_0x214223['onplay']
}]:[];
_0x56e596['_onstop']=_0x214223['onstop']?[{
'fn':_0x214223['onstop']
}]:[];
_0x56e596['_onmute']=_0x214223['onmute']?[{
'fn':_0x214223['onmute']
}]:[];
_0x56e596['_onvolume']=_0x214223['onvolume']?[{
'fn':_0x214223['onvolume']
}]:[];
_0x56e596['_onrate']=_0x214223['onrate']?[{
'fn':_0x214223['onrate']
}]:[];
_0x56e596['_onseek']=_0x214223['onseek']?[{
'fn':_0x214223['onseek']
}]:[];
_0x56e596['_onunlock']=_0x214223['onunlock']?[{
'fn':_0x214223['onunlock']
}]:[];
_0x56e596['_onresume']=[];
_0x56e596['_webAudio']=_0x430464['usingWebAudio']&&!_0x56e596['_html5'];
'undefined'!==typeof _0x430464['ctx']&&_0x430464['ctx']&&_0x430464['autoUnlock']&&_0x430464['_unlockAudio']();
_0x430464['_howls']['push'](_0x56e596);
_0x56e596['_autoplay']&&_0x56e596['_queue']['push']({
'event':'play','action':function(){
_0x56e596['play']();

}
});
_0x56e596['_preload']&&_0x56e596['load']();
return _0x56e596;

},'load':function(){
var _0x410015=null;
if(_0x430464['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x47fac5=0x0;
_0x47fac5<this['_src']['length'];
_0x47fac5++){
var _0x36691c,_0xdffec3;
if(this['_format']&&this['_format'][_0x47fac5])_0x36691c=this['_format'][_0x47fac5];
else{
_0xdffec3=this['_src'][_0x47fac5];
if('string'!==typeof _0xdffec3){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x36691c=/^data:audio\/([^;
,]+);
/i['exec'](_0xdffec3))||(_0x36691c=/\.([^.]+)$/['exec'](_0xdffec3['split']('?',0x1)[0x0]));
_0x36691c&&(_0x36691c=_0x36691c[0x1]['toLowerCase']());

}_0x36691c||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x36691c&&_0x430464['codecs'](_0x36691c)){
_0x410015=this['_src'][_0x47fac5];
break;

}
}if(_0x410015){
this['_src']=_0x410015;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x410015['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x14ddbb(this);
if(this['_webAudio']){
var _0x4bb49f=this,_0x107c67=_0x4bb49f['_src'];
if(_0x23335e[_0x107c67])_0x4bb49f['_duration']=_0x23335e[_0x107c67]['duration'],_0x53461c(_0x4bb49f);
else if(/^data:[^;
]+;
base64,/['test'](_0x107c67)){
_0x410015=atob(_0x107c67['split'](',')[0x1]);
_0x47fac5=new Uint8Array(_0x410015['length']);
for(_0x36691c=0x0;
_0x36691c<_0x410015['length'];
++_0x36691c)_0x47fac5[_0x36691c]=_0x410015['charCodeAt'](_0x36691c);
_0x49409a(_0x47fac5['buffer'],_0x4bb49f);

}else{
var _0x2e9f54=new XMLHttpRequest();
_0x2e9f54['open']('GET',_0x107c67,!0x0);
_0x2e9f54['withCredentials']=_0x4bb49f['_xhrWithCredentials'];
_0x2e9f54['responseType']='arraybuffer';
_0x2e9f54['onload']=function(){
var _0x1b7cc4=(_0x2e9f54['status']+'')[0x0];
'0'!==_0x1b7cc4&&'2'!==_0x1b7cc4&&'3'!==_0x1b7cc4?_0x4bb49f['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x2e9f54['status']+'.'):_0x49409a(_0x2e9f54['response'],_0x4bb49f);

};
_0x2e9f54['onerror']=function(){
_0x4bb49f['_webAudio']&&(_0x4bb49f['_html5']=!0x0,_0x4bb49f['_webAudio']=!0x1,_0x4bb49f['_sounds']=[],delete _0x23335e[_0x107c67],_0x4bb49f['load']());

};
try{
_0x2e9f54['send']();

}catch(_0xd0a62a){
_0x2e9f54['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x13933c,_0x2ab5c9){
var _0x5f08b9=this,_0x578c5a=null;
if('number'===typeof _0x13933c)_0x578c5a=_0x13933c,_0x13933c=null;
else{
if('string'===typeof _0x13933c&&'loaded'===_0x5f08b9['_state']&&!_0x5f08b9['_sprite'][_0x13933c])return null;
if('undefined'===typeof _0x13933c&&(_0x13933c='__default',!_0x5f08b9['_playLock'])){
for(var _0x2dd7a7=0x0,_0x43ef53=0x0;
_0x43ef53<_0x5f08b9['_sounds']['length'];
_0x43ef53++)_0x5f08b9['_sounds'][_0x43ef53]['_paused']&&!_0x5f08b9['_sounds'][_0x43ef53]['_ended']&&(_0x2dd7a7++,_0x578c5a=_0x5f08b9['_sounds'][_0x43ef53]['_id']);
0x1===_0x2dd7a7?_0x13933c=null:_0x578c5a=null;

}
}var _0x5d3ba3=_0x578c5a?_0x5f08b9['_soundById'](_0x578c5a):_0x5f08b9['_inactiveSound']();
if(!_0x5d3ba3)return null;
_0x578c5a&&!_0x13933c&&(_0x13933c=_0x5d3ba3['_sprite']||'__default');
if('loaded'!==_0x5f08b9['_state']){
_0x5d3ba3['_sprite']=_0x13933c;
_0x5d3ba3['_ended']=!0x1;
var _0x20270c=_0x5d3ba3['_id'];
_0x5f08b9['_queue']['push']({
'event':'play','action':function(){
_0x5f08b9['play'](_0x20270c);

}
});
return _0x20270c;

}if(_0x578c5a&&!_0x5d3ba3['_paused'])return _0x2ab5c9||_0x5f08b9['_loadQueue']('play'),_0x5d3ba3['_id'];
_0x5f08b9['_webAudio']&&_0x430464['_autoResume']();
var _0x229192=Math['max'](0x0,0x0<_0x5d3ba3['_seek']?_0x5d3ba3['_seek']:_0x5f08b9['_sprite'][_0x13933c][0x0]/0x3e8),_0x20ff3b=Math['max'](0x0,(_0x5f08b9['_sprite'][_0x13933c][0x0]+_0x5f08b9['_sprite'][_0x13933c][0x1])/0x3e8-_0x229192),_0x371691=0x3e8*_0x20ff3b/Math['abs'](_0x5d3ba3['_rate']),_0x50519e=_0x5f08b9['_sprite'][_0x13933c][0x0]/0x3e8,_0x2dc6e1=(_0x5f08b9['_sprite'][_0x13933c][0x0]+_0x5f08b9['_sprite'][_0x13933c][0x1])/0x3e8,_0x45d2b4=!(!_0x5d3ba3['_loop']&&!_0x5f08b9['_sprite'][_0x13933c][0x2]);
_0x5d3ba3['_sprite']=_0x13933c;
_0x5d3ba3['_ended']=!0x1;
var _0x570c78=function(){
_0x5d3ba3['_paused']=!0x1;
_0x5d3ba3['_seek']=_0x229192;
_0x5d3ba3['_start']=_0x50519e;
_0x5d3ba3['_stop']=_0x2dc6e1;
_0x5d3ba3['_loop']=_0x45d2b4;

};
if(_0x229192>=_0x2dc6e1)_0x5f08b9['_ended'](_0x5d3ba3);
else{
var _0x10adf4=_0x5d3ba3['_node'];
if(_0x5f08b9['_webAudio'])_0x578c5a=function(){
_0x5f08b9['_playLock']=!0x1;
_0x570c78();
_0x5f08b9['_refreshBuffer'](_0x5d3ba3);
_0x10adf4['gain']['setValueAtTime'](_0x5d3ba3['_muted']||_0x5f08b9['_muted']?0x0:_0x5d3ba3['_volume'],_0x430464['ctx']['currentTime']);
_0x5d3ba3['_playStart']=_0x430464['ctx']['currentTime'];
'undefined'===typeof _0x10adf4['bufferSource']['start']?_0x5d3ba3['_loop']?_0x10adf4['bufferSource']['noteGrainOn'](0x0,_0x229192,0x15180):_0x10adf4['bufferSource']['noteGrainOn'](0x0,_0x229192,_0x20ff3b):_0x5d3ba3['_loop']?_0x10adf4['bufferSource']['start'](0x0,_0x229192,0x15180):_0x10adf4['bufferSource']['start'](0x0,_0x229192,_0x20ff3b);
Infinity!==_0x371691&&(_0x5f08b9['_endTimers'][_0x5d3ba3['_id']]=setTimeout(_0x5f08b9['_ended']['bind'](_0x5f08b9,_0x5d3ba3),_0x371691));
_0x2ab5c9||setTimeout(function(){
_0x5f08b9['_emit']('play',_0x5d3ba3['_id']);
_0x5f08b9['_loadQueue']();

},0x0);

},'running'===_0x430464['state']?_0x578c5a():(_0x5f08b9['_playLock']=!0x0,_0x5f08b9['once']('resume',_0x578c5a),_0x5f08b9['_clearTimer'](_0x5d3ba3['_id']));
else{
var _0x1c6063=function(){
_0x10adf4['currentTime']=_0x229192;
_0x10adf4['muted']=_0x5d3ba3['_muted']||_0x5f08b9['_muted']||_0x430464['_muted']||_0x10adf4['muted'];
_0x10adf4['volume']=_0x5d3ba3['_volume']*_0x430464['volume']();
_0x10adf4['playbackRate']=_0x5d3ba3['_rate'];
try{
var _0x5349cd=_0x10adf4['play']();
_0x5349cd&&'undefined'!==typeof Promise&&(_0x5349cd instanceof Promise||'function'===typeof _0x5349cd['then'])?(_0x5f08b9['_playLock']=!0x0,_0x570c78(),_0x5349cd['then'](function(){
_0x5f08b9['_playLock']=!0x1;
_0x10adf4['_unlocked']=!0x0;
_0x2ab5c9||(_0x5f08b9['_emit']('play',_0x5d3ba3['_id']),_0x5f08b9['_loadQueue']());

})['catch'](function(){
_0x5f08b9['_playLock']=!0x1;
_0x5f08b9['_emit']('playerror',_0x5d3ba3['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x5d3ba3['_ended']=!0x0;
_0x5d3ba3['_paused']=!0x0;

})):_0x2ab5c9||(_0x5f08b9['_playLock']=!0x1,_0x570c78(),_0x5f08b9['_emit']('play',_0x5d3ba3['_id']),_0x5f08b9['_loadQueue']());
_0x10adf4['playbackRate']=_0x5d3ba3['_rate'];
_0x10adf4['paused']?_0x5f08b9['_emit']('playerror',_0x5d3ba3['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x13933c||_0x5d3ba3['_loop']?_0x5f08b9['_endTimers'][_0x5d3ba3['_id']]=setTimeout(_0x5f08b9['_ended']['bind'](_0x5f08b9,_0x5d3ba3),_0x371691):(_0x5f08b9['_endTimers'][_0x5d3ba3['_id']]=function(){
_0x5f08b9['_ended'](_0x5d3ba3);
_0x10adf4['removeEventListener']('ended',_0x5f08b9['_endTimers'][_0x5d3ba3['_id']],!0x1);

},_0x10adf4['addEventListener']('ended',_0x5f08b9['_endTimers'][_0x5d3ba3['_id']],!0x1));

}catch(_0x3b367b){
_0x5f08b9['_emit']('playerror',_0x5d3ba3['_id'],_0x3b367b);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x10adf4['src']&&(_0x10adf4['src']=_0x5f08b9['_src'],_0x10adf4['load']());
_0x578c5a=window&&window['ejecta']||!_0x10adf4['readyState']&&_0x430464['_navigator']['isCocoonJS'];
if(0x3<=_0x10adf4['readyState']||_0x578c5a)_0x1c6063();
else{
_0x5f08b9['_playLock']=!0x0;
var _0x3cf9c4=function(){
_0x1c6063();
_0x10adf4['removeEventListener'](_0x430464['_canPlayEvent'],_0x3cf9c4,!0x1);

};
_0x10adf4['addEventListener'](_0x430464['_canPlayEvent'],_0x3cf9c4,!0x1);
_0x5f08b9['_clearTimer'](_0x5d3ba3['_id']);

}
}return _0x5d3ba3['_id'];

}
},'pause':function(_0x235f74,_0x58f1e9){
var _0x2a0d2d=this;
if('loaded'!==_0x2a0d2d['_state']||_0x2a0d2d['_playLock'])return _0x2a0d2d['_queue']['push']({
'event':'pause','action':function(){
_0x2a0d2d['pause'](_0x235f74);

}
}),_0x2a0d2d;
for(var _0x16dcd5=_0x2a0d2d['_getSoundIds'](_0x235f74),_0x38455b=0x0;
_0x38455b<_0x16dcd5['length'];
_0x38455b++){
_0x2a0d2d['_clearTimer'](_0x16dcd5[_0x38455b]);
var _0x885032=_0x2a0d2d['_soundById'](_0x16dcd5[_0x38455b]);
if(_0x885032&&!_0x885032['_paused']&&(_0x885032['_seek']=_0x2a0d2d['seek'](_0x16dcd5[_0x38455b]),_0x885032['_rateSeek']=0x0,_0x885032['_paused']=!0x0,_0x2a0d2d['_stopFade'](_0x16dcd5[_0x38455b]),_0x885032['_node']))if(_0x2a0d2d['_webAudio']){
if(!_0x885032['_node']['bufferSource'])continue;
'undefined'===typeof _0x885032['_node']['bufferSource']['stop']?_0x885032['_node']['bufferSource']['noteOff'](0x0):_0x885032['_node']['bufferSource']['stop'](0x0);
_0x2a0d2d['_cleanBuffer'](_0x885032['_node']);

}else(!isNaN(_0x885032['_node']['duration'])||Infinity===_0x885032['_node']['duration'])&&_0x885032['_node']['pause']();
_0x58f1e9||_0x2a0d2d['_emit']('pause',_0x885032?_0x885032['_id']:null);

}return _0x2a0d2d;

},'stop':function(_0x4775b8,_0x443f0f){
var _0x418e3d=this;
if('loaded'!==_0x418e3d['_state']||_0x418e3d['_playLock'])return _0x418e3d['_queue']['push']({
'event':'stop','action':function(){
_0x418e3d['stop'](_0x4775b8);

}
}),_0x418e3d;
for(var _0x3f0fcd=_0x418e3d['_getSoundIds'](_0x4775b8),_0x1b1f8c=0x0;
_0x1b1f8c<_0x3f0fcd['length'];
_0x1b1f8c++){
_0x418e3d['_clearTimer'](_0x3f0fcd[_0x1b1f8c]);
var _0x5c5644=_0x418e3d['_soundById'](_0x3f0fcd[_0x1b1f8c]);
if(_0x5c5644){
_0x5c5644['_seek']=_0x5c5644['_start']||0x0;
_0x5c5644['_rateSeek']=0x0;
_0x5c5644['_paused']=!0x0;
_0x5c5644['_ended']=!0x0;
_0x418e3d['_stopFade'](_0x3f0fcd[_0x1b1f8c]);
if(_0x5c5644['_node'])if(_0x418e3d['_webAudio'])_0x5c5644['_node']['bufferSource']&&('undefined'===typeof _0x5c5644['_node']['bufferSource']['stop']?_0x5c5644['_node']['bufferSource']['noteOff'](0x0):_0x5c5644['_node']['bufferSource']['stop'](0x0),_0x418e3d['_cleanBuffer'](_0x5c5644['_node']));
else if(!isNaN(_0x5c5644['_node']['duration'])||Infinity===_0x5c5644['_node']['duration'])_0x5c5644['_node']['currentTime']=_0x5c5644['_start']||0x0,_0x5c5644['_node']['pause'](),Infinity===_0x5c5644['_node']['duration']&&_0x418e3d['_clearSound'](_0x5c5644['_node']);
_0x443f0f||_0x418e3d['_emit']('stop',_0x5c5644['_id']);

}
}return _0x418e3d;

},'mute':function(_0xd82dd,_0xde77fc){
var _0x2baea4=this;
if('loaded'!==_0x2baea4['_state']||_0x2baea4['_playLock'])return _0x2baea4['_queue']['push']({
'event':'mute','action':function(){
_0x2baea4['mute'](_0xd82dd,_0xde77fc);

}
}),_0x2baea4;
if('undefined'===typeof _0xde77fc)if('boolean'===typeof _0xd82dd)_0x2baea4['_muted']=_0xd82dd;
else return _0x2baea4['_muted'];
for(var _0x68218d=_0x2baea4['_getSoundIds'](_0xde77fc),_0x5bb032=0x0;
_0x5bb032<_0x68218d['length'];
_0x5bb032++){
var _0x451e2f=_0x2baea4['_soundById'](_0x68218d[_0x5bb032]);
_0x451e2f&&(_0x451e2f['_muted']=_0xd82dd,_0x451e2f['_interval']&&_0x2baea4['_stopFade'](_0x451e2f['_id']),_0x2baea4['_webAudio']&&_0x451e2f['_node']?_0x451e2f['_node']['gain']['setValueAtTime'](_0xd82dd?0x0:_0x451e2f['_volume'],_0x430464['ctx']['currentTime']):_0x451e2f['_node']&&(_0x451e2f['_node']['muted']=_0x430464['_muted']?!0x0:_0xd82dd),_0x2baea4['_emit']('mute',_0x451e2f['_id']));

}return _0x2baea4;

},'volume':function(){
var _0xa3ccf8=this,_0x28575a=arguments,_0x1dc20d,_0x4a3030;
if(0x0===_0x28575a['length'])return _0xa3ccf8['_volume'];
0x1===_0x28575a['length']||0x2===_0x28575a['length']&&'undefined'===typeof _0x28575a[0x1]?0x0<=_0xa3ccf8['_getSoundIds']()['indexOf'](_0x28575a[0x0])?_0x4a3030=parseInt(_0x28575a[0x0],0xa):_0x1dc20d=parseFloat(_0x28575a[0x0]):0x2<=_0x28575a['length']&&(_0x1dc20d=parseFloat(_0x28575a[0x0]),_0x4a3030=parseInt(_0x28575a[0x1],0xa));
var _0x4512d5;
if('undefined'!==typeof _0x1dc20d&&0x0<=_0x1dc20d&&0x1>=_0x1dc20d){
if('loaded'!==_0xa3ccf8['_state']||_0xa3ccf8['_playLock'])return _0xa3ccf8['_queue']['push']({
'event':'volume','action':function(){
_0xa3ccf8['volume']['apply'](_0xa3ccf8,_0x28575a);

}
}),_0xa3ccf8;
'undefined'===typeof _0x4a3030&&(_0xa3ccf8['_volume']=_0x1dc20d);
_0x4a3030=_0xa3ccf8['_getSoundIds'](_0x4a3030);
for(var _0x3d862f=0x0;
_0x3d862f<_0x4a3030['length'];
_0x3d862f++)if(_0x4512d5=_0xa3ccf8['_soundById'](_0x4a3030[_0x3d862f]))_0x4512d5['_volume']=_0x1dc20d,_0x28575a[0x2]||_0xa3ccf8['_stopFade'](_0x4a3030[_0x3d862f]),_0xa3ccf8['_webAudio']&&_0x4512d5['_node']&&!_0x4512d5['_muted']?_0x4512d5['_node']['gain']['setValueAtTime'](_0x1dc20d,_0x430464['ctx']['currentTime']):_0x4512d5['_node']&&!_0x4512d5['_muted']&&(_0x4512d5['_node']['volume']=_0x1dc20d*_0x430464['volume']()),_0xa3ccf8['_emit']('volume',_0x4512d5['_id']);

}else return(_0x4512d5=_0x4a3030?_0xa3ccf8['_soundById'](_0x4a3030):_0xa3ccf8['_sounds'][0x0])?_0x4512d5['_volume']:0x0;
return _0xa3ccf8;

},'fade':function(_0x5ee3ed,_0x37e1db,_0x150e50,_0xc1dafc){
var _0x48c7bb=this;
if('loaded'!==_0x48c7bb['_state']||_0x48c7bb['_playLock'])return _0x48c7bb['_queue']['push']({
'event':'fade','action':function(){
_0x48c7bb['fade'](_0x5ee3ed,_0x37e1db,_0x150e50,_0xc1dafc);

}
}),_0x48c7bb;
_0x5ee3ed=parseFloat(_0x5ee3ed);
_0x37e1db=parseFloat(_0x37e1db);
_0x150e50=parseFloat(_0x150e50);
_0x48c7bb['volume'](_0x5ee3ed,_0xc1dafc);
for(var _0x517e41=_0x48c7bb['_getSoundIds'](_0xc1dafc),_0x2938f8=0x0;
_0x2938f8<_0x517e41['length'];
_0x2938f8++){
var _0x5a8e0=_0x48c7bb['_soundById'](_0x517e41[_0x2938f8]);
if(_0x5a8e0){
_0xc1dafc||_0x48c7bb['_stopFade'](_0x517e41[_0x2938f8]);
if(_0x48c7bb['_webAudio']&&!_0x5a8e0['_muted']){
var _0x56aa97=_0x430464['ctx']['currentTime'],_0x37fd2e=_0x56aa97+_0x150e50/0x3e8;
_0x5a8e0['_volume']=_0x5ee3ed;
_0x5a8e0['_node']['gain']['setValueAtTime'](_0x5ee3ed,_0x56aa97);
_0x5a8e0['_node']['gain']['linearRampToValueAtTime'](_0x37e1db,_0x37fd2e);

}_0x48c7bb['_startFadeInterval'](_0x5a8e0,_0x5ee3ed,_0x37e1db,_0x150e50,_0x517e41[_0x2938f8],'undefined'===typeof _0xc1dafc);

}
}return _0x48c7bb;

},'_startFadeInterval':function(_0x4608f6,_0x27b0aa,_0x5d30f1,_0x58d08e,_0x4a58bc,_0x25e920){
var _0x3a865c=this,_0x58c168=_0x27b0aa,_0x16653f=_0x5d30f1-_0x27b0aa;
_0x4a58bc=Math['abs'](_0x16653f/0.01);
_0x4a58bc=Math['max'](0x4,0x0<_0x4a58bc?_0x58d08e/_0x4a58bc:_0x58d08e);
var _0x5d7e49=Date['now']();
_0x4608f6['_fadeTo']=_0x5d30f1;
_0x4608f6['_interval']=setInterval(function(){
var _0x494420=(Date['now']()-_0x5d7e49)/_0x58d08e;
_0x5d7e49=Date['now']();
_0x58c168+=_0x16653f*_0x494420;
_0x58c168=Math['max'](0x0,_0x58c168);
_0x58c168=Math['min'](0x1,_0x58c168);
_0x58c168=Math['round'](0x64*_0x58c168)/0x64;
_0x3a865c['_webAudio']?_0x4608f6['_volume']=_0x58c168:_0x3a865c['volume'](_0x58c168,_0x4608f6['_id'],!0x0);
_0x25e920&&(_0x3a865c['_volume']=_0x58c168);
if(_0x5d30f1<_0x27b0aa&&_0x58c168<=_0x5d30f1||_0x5d30f1>_0x27b0aa&&_0x58c168>=_0x5d30f1)clearInterval(_0x4608f6['_interval']),_0x4608f6['_interval']=null,_0x4608f6['_fadeTo']=null,_0x3a865c['volume'](_0x5d30f1,_0x4608f6['_id']),_0x3a865c['_emit']('fade',_0x4608f6['_id']);

},_0x4a58bc);

},'_stopFade':function(_0x19e63b){
var _0x4dccd0=this['_soundById'](_0x19e63b);
_0x4dccd0&&_0x4dccd0['_interval']&&(this['_webAudio']&&_0x4dccd0['_node']['gain']['cancelScheduledValues'](_0x430464['ctx']['currentTime']),clearInterval(_0x4dccd0['_interval']),_0x4dccd0['_interval']=null,this['volume'](_0x4dccd0['_fadeTo'],_0x19e63b),_0x4dccd0['_fadeTo']=null,this['_emit']('fade',_0x19e63b));
return this;

},'loop':function(){
var _0x6b259f=arguments,_0x580288,_0x3c6e3e;
if(0x0===_0x6b259f['length'])return this['_loop'];
if(0x1===_0x6b259f['length'])if('boolean'===typeof _0x6b259f[0x0])this['_loop']=_0x580288=_0x6b259f[0x0];
else return(_0x6b259f=this['_soundById'](parseInt(_0x6b259f[0x0],0xa)))?_0x6b259f['_loop']:!0x1;
else 0x2===_0x6b259f['length']&&(_0x580288=_0x6b259f[0x0],_0x3c6e3e=parseInt(_0x6b259f[0x1],0xa));
_0x3c6e3e=this['_getSoundIds'](_0x3c6e3e);
for(var _0x50ea46=0x0;
_0x50ea46<_0x3c6e3e['length'];
_0x50ea46++)if(_0x6b259f=this['_soundById'](_0x3c6e3e[_0x50ea46]))if(_0x6b259f['_loop']=_0x580288,this['_webAudio']&&_0x6b259f['_node']&&_0x6b259f['_node']['bufferSource']&&(_0x6b259f['_node']['bufferSource']['loop']=_0x580288))_0x6b259f['_node']['bufferSource']['loopStart']=_0x6b259f['_start']||0x0,_0x6b259f['_node']['bufferSource']['loopEnd']=_0x6b259f['_stop'];
return this;

},'rate':function(){
var _0x2e8170=this,_0x5bd489=arguments,_0x592a53,_0x31d332;
0x0===_0x5bd489['length']?_0x31d332=_0x2e8170['_sounds'][0x0]['_id']:0x1===_0x5bd489['length']?0x0<=_0x2e8170['_getSoundIds']()['indexOf'](_0x5bd489[0x0])?_0x31d332=parseInt(_0x5bd489[0x0],0xa):_0x592a53=parseFloat(_0x5bd489[0x0]):0x2===_0x5bd489['length']&&(_0x592a53=parseFloat(_0x5bd489[0x0]),_0x31d332=parseInt(_0x5bd489[0x1],0xa));
var _0x2bf86c;
if('number'===typeof _0x592a53){
if('loaded'!==_0x2e8170['_state']||_0x2e8170['_playLock'])return _0x2e8170['_queue']['push']({
'event':'rate','action':function(){
_0x2e8170['rate']['apply'](_0x2e8170,_0x5bd489);

}
}),_0x2e8170;
'undefined'===typeof _0x31d332&&(_0x2e8170['_rate']=_0x592a53);
_0x31d332=_0x2e8170['_getSoundIds'](_0x31d332);
for(var _0x4b9c7c=0x0;
_0x4b9c7c<_0x31d332['length'];
_0x4b9c7c++)if(_0x2bf86c=_0x2e8170['_soundById'](_0x31d332[_0x4b9c7c])){
_0x2e8170['playing'](_0x31d332[_0x4b9c7c])&&(_0x2bf86c['_rateSeek']=_0x2e8170['seek'](_0x31d332[_0x4b9c7c]),_0x2bf86c['_playStart']=_0x2e8170['_webAudio']?_0x430464['ctx']['currentTime']:_0x2bf86c['_playStart']);
_0x2bf86c['_rate']=_0x592a53;
_0x2e8170['_webAudio']&&_0x2bf86c['_node']&&_0x2bf86c['_node']['bufferSource']?_0x2bf86c['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x592a53,_0x430464['ctx']['currentTime']):_0x2bf86c['_node']&&(_0x2bf86c['_node']['playbackRate']=_0x592a53);
var _0x2b5b38=_0x2e8170['seek'](_0x31d332[_0x4b9c7c]),_0x2b5b38=0x3e8*((_0x2e8170['_sprite'][_0x2bf86c['_sprite']][0x0]+_0x2e8170['_sprite'][_0x2bf86c['_sprite']][0x1])/0x3e8-_0x2b5b38)/Math['abs'](_0x2bf86c['_rate']);
if(_0x2e8170['_endTimers'][_0x31d332[_0x4b9c7c]]||!_0x2bf86c['_paused'])_0x2e8170['_clearTimer'](_0x31d332[_0x4b9c7c]),_0x2e8170['_endTimers'][_0x31d332[_0x4b9c7c]]=setTimeout(_0x2e8170['_ended']['bind'](_0x2e8170,_0x2bf86c),_0x2b5b38);
_0x2e8170['_emit']('rate',_0x2bf86c['_id']);

}
}else return(_0x2bf86c=_0x2e8170['_soundById'](_0x31d332))?_0x2bf86c['_rate']:_0x2e8170['_rate'];
return _0x2e8170;

},'seek':function(){
var _0xac352a=this,_0x148b39=arguments,_0x5e1504,_0x44ec19;
0x0===_0x148b39['length']?_0x44ec19=_0xac352a['_sounds'][0x0]['_id']:0x1===_0x148b39['length']?0x0<=_0xac352a['_getSoundIds']()['indexOf'](_0x148b39[0x0])?_0x44ec19=parseInt(_0x148b39[0x0],0xa):_0xac352a['_sounds']['length']&&(_0x44ec19=_0xac352a['_sounds'][0x0]['_id'],_0x5e1504=parseFloat(_0x148b39[0x0])):0x2===_0x148b39['length']&&(_0x5e1504=parseFloat(_0x148b39[0x0]),_0x44ec19=parseInt(_0x148b39[0x1],0xa));
if('undefined'===typeof _0x44ec19)return _0xac352a;
if('loaded'!==_0xac352a['_state']||_0xac352a['_playLock'])return _0xac352a['_queue']['push']({
'event':'seek','action':function(){
_0xac352a['seek']['apply'](_0xac352a,_0x148b39);

}
}),_0xac352a;
var _0x193a98=_0xac352a['_soundById'](_0x44ec19);
if(_0x193a98)if('number'===typeof _0x5e1504&&0x0<=_0x5e1504){
var _0x2d82d1=_0xac352a['playing'](_0x44ec19);
_0x2d82d1&&_0xac352a['pause'](_0x44ec19,!0x0);
_0x193a98['_seek']=_0x5e1504;
_0x193a98['_ended']=!0x1;
_0xac352a['_clearTimer'](_0x44ec19);
!_0xac352a['_webAudio']&&_0x193a98['_node']&&!isNaN(_0x193a98['_node']['duration'])&&(_0x193a98['_node']['currentTime']=_0x5e1504);
var _0x172068=function(){
_0xac352a['_emit']('seek',_0x44ec19);
_0x2d82d1&&_0xac352a['play'](_0x44ec19,!0x0);

};
if(_0x2d82d1&&!_0xac352a['_webAudio']){
var _0x304dab=function(){
_0xac352a['_playLock']?setTimeout(_0x304dab,0x0):_0x172068();

};
setTimeout(_0x304dab,0x0);

}else _0x172068();

}else return _0xac352a['_webAudio']?(_0x5e1504=_0xac352a['playing'](_0x44ec19)?_0x430464['ctx']['currentTime']-_0x193a98['_playStart']:0x0,_0x193a98['_seek']+((_0x193a98['_rateSeek']?_0x193a98['_rateSeek']-_0x193a98['_seek']:0x0)+_0x5e1504*Math['abs'](_0x193a98['_rate']))):_0x193a98['_node']['currentTime'];
return _0xac352a;

},'playing':function(_0x8ebb2f){
if('number'===typeof _0x8ebb2f)return(_0x8ebb2f=this['_soundById'](_0x8ebb2f))?!_0x8ebb2f['_paused']:!0x1;
for(_0x8ebb2f=0x0;
_0x8ebb2f<this['_sounds']['length'];
_0x8ebb2f++)if(!this['_sounds'][_0x8ebb2f]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x3283a2){
var _0x10202e=this['_duration'];
(_0x3283a2=this['_soundById'](_0x3283a2))&&(_0x10202e=this['_sprite'][_0x3283a2['_sprite']][0x1]/0x3e8);
return _0x10202e;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x3ba376=this['_sounds'],_0x51275a=0x0;
_0x51275a<_0x3ba376['length'];
_0x51275a++)_0x3ba376[_0x51275a]['_paused']||this['stop'](_0x3ba376[_0x51275a]['_id']),this['_webAudio']||(this['_clearSound'](_0x3ba376[_0x51275a]['_node']),_0x3ba376[_0x51275a]['_node']['removeEventListener']('error',_0x3ba376[_0x51275a]['_errorFn'],!0x1),_0x3ba376[_0x51275a]['_node']['removeEventListener'](_0x430464['_canPlayEvent'],_0x3ba376[_0x51275a]['_loadFn'],!0x1),_0x430464['_releaseHtml5Audio'](_0x3ba376[_0x51275a]['_node'])),delete _0x3ba376[_0x51275a]['_node'],this['_clearTimer'](_0x3ba376[_0x51275a]['_id']);
_0x51275a=_0x430464['_howls']['indexOf'](this);
0x0<=_0x51275a&&_0x430464['_howls']['splice'](_0x51275a,0x1);
_0x3ba376=!0x0;
for(_0x51275a=0x0;
_0x51275a<_0x430464['_howls']['length'];
_0x51275a++)if(_0x430464['_howls'][_0x51275a]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x430464['_howls'][_0x51275a]['_src'])){
_0x3ba376=!0x1;
break;

}_0x23335e&&_0x3ba376&&delete _0x23335e[this['_src']];
_0x430464['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x4f61d2,_0x136aaf,_0x116e4f,_0x3e933f){
_0x4f61d2=this['_on'+_0x4f61d2];
'function'===typeof _0x136aaf&&_0x4f61d2['push'](_0x3e933f?{
'id':_0x116e4f,'fn':_0x136aaf,'once':_0x3e933f
}:{
'id':_0x116e4f,'fn':_0x136aaf
});
return this;

},'off':function(_0x1a103a,_0x41e1a4,_0x5542a0){
var _0x365abf=this['_on'+_0x1a103a],_0xbb34e4=0x0;
'number'===typeof _0x41e1a4&&(_0x5542a0=_0x41e1a4,_0x41e1a4=null);
if(_0x41e1a4||_0x5542a0)for(_0xbb34e4=0x0;
_0xbb34e4<_0x365abf['length'];
_0xbb34e4++){
if(_0x1a103a=_0x5542a0===_0x365abf[_0xbb34e4]['id'],_0x41e1a4===_0x365abf[_0xbb34e4]['fn']&&_0x1a103a||!_0x41e1a4&&_0x1a103a){
_0x365abf['splice'](_0xbb34e4,0x1);
break;

}
}else if(_0x1a103a)this['_on'+_0x1a103a]=[];
else{
_0x41e1a4=Object['keys'](this);
for(_0xbb34e4=0x0;
_0xbb34e4<_0x41e1a4['length'];
_0xbb34e4++)0x0===_0x41e1a4[_0xbb34e4]['indexOf']('_on')&&Array['isArray'](this[_0x41e1a4[_0xbb34e4]])&&(this[_0x41e1a4[_0xbb34e4]]=[]);

}return this;

},'once':function(_0x1d1abb,_0x49f405,_0x40bb32){
this['on'](_0x1d1abb,_0x49f405,_0x40bb32,0x1);
return this;

},'_emit':function(_0x49e5a4,_0x17d94d,_0x3e7a37){
for(var _0x5f2f7d=this['_on'+_0x49e5a4],_0x1fd3b6=_0x5f2f7d['length']-0x1;
0x0<=_0x1fd3b6;
_0x1fd3b6--)if(!_0x5f2f7d[_0x1fd3b6]['id']||_0x5f2f7d[_0x1fd3b6]['id']===_0x17d94d||'load'===_0x49e5a4)setTimeout(function(_0x4d53aa){
_0x4d53aa['call'](this,_0x17d94d,_0x3e7a37);

}['bind'](this,_0x5f2f7d[_0x1fd3b6]['fn']),0x0),_0x5f2f7d[_0x1fd3b6]['once']&&this['off'](_0x49e5a4,_0x5f2f7d[_0x1fd3b6]['fn'],_0x5f2f7d[_0x1fd3b6]['id']);
this['_loadQueue'](_0x49e5a4);
return this;

},'_loadQueue':function(_0x23d110){
if(0x0<this['_queue']['length']){
var _0x6eb82b=this['_queue'][0x0];
_0x6eb82b['event']===_0x23d110&&(this['_queue']['shift'](),this['_loadQueue']());
_0x23d110||_0x6eb82b['action']();

}return this;

},'_ended':function(_0x108c44){
var _0xa0a9be=_0x108c44['_sprite'];
if(!this['_webAudio']&&_0x108c44['_node']&&!_0x108c44['_node']['paused']&&!_0x108c44['_node']['ended']&&_0x108c44['_node']['currentTime']<_0x108c44['_stop'])return setTimeout(this['_ended']['bind'](this,_0x108c44),0x64),this;
_0xa0a9be=!(!_0x108c44['_loop']&&!this['_sprite'][_0xa0a9be][0x2]);
this['_emit']('end',_0x108c44['_id']);
!this['_webAudio']&&_0xa0a9be&&this['stop'](_0x108c44['_id'],!0x0)['play'](_0x108c44['_id']);
if(this['_webAudio']&&_0xa0a9be){
this['_emit']('play',_0x108c44['_id']);
_0x108c44['_seek']=_0x108c44['_start']||0x0;
_0x108c44['_rateSeek']=0x0;
_0x108c44['_playStart']=_0x430464['ctx']['currentTime'];
var _0x1d24c6=0x3e8*(_0x108c44['_stop']-_0x108c44['_start'])/Math['abs'](_0x108c44['_rate']);
this['_endTimers'][_0x108c44['_id']]=setTimeout(this['_ended']['bind'](this,_0x108c44),_0x1d24c6);

}this['_webAudio']&&!_0xa0a9be&&(_0x108c44['_paused']=!0x0,_0x108c44['_ended']=!0x0,_0x108c44['_seek']=_0x108c44['_start']||0x0,_0x108c44['_rateSeek']=0x0,this['_clearTimer'](_0x108c44['_id']),this['_cleanBuffer'](_0x108c44['_node']),_0x430464['_autoSuspend']());
!this['_webAudio']&&!_0xa0a9be&&this['stop'](_0x108c44['_id'],!0x0);
return this;

},'_clearTimer':function(_0x116c11){
if(this['_endTimers'][_0x116c11]){
if('function'!==typeof this['_endTimers'][_0x116c11])clearTimeout(this['_endTimers'][_0x116c11]);
else{
var _0x2b6788=this['_soundById'](_0x116c11);
_0x2b6788&&_0x2b6788['_node']&&_0x2b6788['_node']['removeEventListener']('ended',this['_endTimers'][_0x116c11],!0x1);

}delete this['_endTimers'][_0x116c11];

}return this;

},'_soundById':function(_0x3c0f62){
for(var _0x5e52c5=0x0;
_0x5e52c5<this['_sounds']['length'];
_0x5e52c5++)if(_0x3c0f62===this['_sounds'][_0x5e52c5]['_id'])return this['_sounds'][_0x5e52c5];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x419729=0x0;
_0x419729<this['_sounds']['length'];
_0x419729++)if(this['_sounds'][_0x419729]['_ended'])return this['_sounds'][_0x419729]['reset']();
return new _0x14ddbb(this);

},'_drain':function(){
var _0x41434f=this['_pool'],_0x2b6103=0x0,_0x21f1b3=0x0;
if(!(this['_sounds']['length']<_0x41434f)){
for(_0x21f1b3=0x0;
_0x21f1b3<this['_sounds']['length'];
_0x21f1b3++)this['_sounds'][_0x21f1b3]['_ended']&&_0x2b6103++;
for(_0x21f1b3=this['_sounds']['length']-0x1;
0x0<=_0x21f1b3&&!(_0x2b6103<=_0x41434f);
_0x21f1b3--)this['_sounds'][_0x21f1b3]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x21f1b3]['_node']&&this['_sounds'][_0x21f1b3]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x21f1b3,0x1),_0x2b6103--);

}
},'_getSoundIds':function(_0x361d2c){
if('undefined'===typeof _0x361d2c){
_0x361d2c=[];
for(var _0x35e2b6=0x0;
_0x35e2b6<this['_sounds']['length'];
_0x35e2b6++)_0x361d2c['push'](this['_sounds'][_0x35e2b6]['_id']);
return _0x361d2c;

}return[_0x361d2c];

},'_refreshBuffer':function(_0x8e7928){
_0x430464['ctx']||_0x4c36ed();
_0x8e7928['_node']['bufferSource']=_0x430464['ctx']['createBufferSource']();
_0x8e7928['_node']['bufferSource']['buffer']=_0x23335e[this['_src']];
_0x8e7928['_panner']?_0x8e7928['_node']['bufferSource']['connect'](_0x8e7928['_panner']):_0x8e7928['_node']['bufferSource']['connect'](_0x8e7928['_node']);
if(_0x8e7928['_node']['bufferSource']['loop']=_0x8e7928['_loop'])_0x8e7928['_node']['bufferSource']['loopStart']=_0x8e7928['_start']||0x0,_0x8e7928['_node']['bufferSource']['loopEnd']=_0x8e7928['_stop']||0x0;
_0x8e7928['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x8e7928['_rate'],_0x430464['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x493b26){
var _0x5dafed=_0x430464['_navigator']&&0x0<=_0x430464['_navigator']['vendor']['indexOf']('Apple');
if(_0x430464['_scratchBuffer']&&_0x493b26['bufferSource']&&(_0x493b26['bufferSource']['onended']=null,_0x493b26['bufferSource']['disconnect'](0x0),_0x5dafed))try{
_0x493b26['bufferSource']['buffer']=_0x430464['_scratchBuffer'];

}catch(_0x1950c2){

}_0x493b26['bufferSource']=null;
return this;

},'_clearSound':function(_0x33c958){
/MSIE |Trident\//['test'](_0x430464['_navigator']&&_0x430464['_navigator']['userAgent'])||(_0x33c958['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x14ddbb=function(_0x11b680){
this['_parent']=_0x11b680;
this['init']();

};
_0x14ddbb['prototype']={
'init':function(){
var _0x241b9e=this['_parent'];
this['_muted']=_0x241b9e['_muted'];
this['_loop']=_0x241b9e['_loop'];
this['_volume']=_0x241b9e['_volume'];
this['_rate']=_0x241b9e['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x430464['_counter'];
_0x241b9e['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0xf251c3=this['_parent'],_0x184c0f=_0x430464['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0xf251c3['_webAudio']?(_0x430464['ctx']||_0x4c36ed(),this['_node']='undefined'===typeof _0x430464['ctx']['createGain']?_0x430464['ctx']['createGainNode']():_0x430464['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x184c0f,_0x430464['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x430464['masterGain'])):(this['_node']=_0x430464['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x430464['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0xf251c3['_src'],this['_node']['preload']='auto',this['_node']['volume']=_0x184c0f*_0x430464['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x3faad4=this['_parent'];
this['_muted']=_0x3faad4['_muted'];
this['_loop']=_0x3faad4['_loop'];
this['_volume']=_0x3faad4['_volume'];
this['_rate']=_0x3faad4['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x430464['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x3594e5=this['_parent'];
_0x3594e5['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x3594e5['_sprite'])['length']&&(_0x3594e5['_sprite']={
'__default':[0x0,0x3e8*_0x3594e5['_duration']]
});
'loaded'!==_0x3594e5['_state']&&(_0x3594e5['_state']='loaded',_0x3594e5['_emit']('load'),_0x3594e5['_loadQueue']());
this['_node']['removeEventListener'](_0x430464['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x23335e={

},_0x49409a=function(_0x1b332b,_0x1250a0){
var _0x58e492=function(){
_0x1250a0['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x2a9356=function(_0x5af914){
_0x5af914&&0x0<_0x1250a0['_sounds']['length']?(_0x23335e[_0x1250a0['_src']]=_0x5af914,_0x53461c(_0x1250a0,_0x5af914)):_0x58e492();

};
'undefined'!==typeof Promise&&0x1===_0x430464['ctx']['decodeAudioData']['length']?_0x430464['ctx']['decodeAudioData'](_0x1b332b)['then'](_0x2a9356)['catch'](_0x58e492):_0x430464['ctx']['decodeAudioData'](_0x1b332b,_0x2a9356,_0x58e492);

},_0x53461c=function(_0x5c073b,_0xed66bf){
_0xed66bf&&!_0x5c073b['_duration']&&(_0x5c073b['_duration']=_0xed66bf['duration']);
0x0===Object['keys'](_0x5c073b['_sprite'])['length']&&(_0x5c073b['_sprite']={
'__default':[0x0,0x3e8*_0x5c073b['_duration']]
});
'loaded'!==_0x5c073b['_state']&&(_0x5c073b['_state']='loaded',_0x5c073b['_emit']('load'),_0x5c073b['_loadQueue']());

},_0x4c36ed=function(){
if(_0x430464['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x430464['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x430464['ctx']=new webkitAudioContext():_0x430464['usingWebAudio']=!0x1;

}catch(_0x395b14){
_0x430464['usingWebAudio']=!0x1;

}_0x430464['ctx']||(_0x430464['usingWebAudio']=!0x1);
var _0x185738=/iP(hone|od|ad)/['test'](_0x430464['_navigator']&&_0x430464['_navigator']['platform']),_0x11f60e=_0x430464['_navigator']&&_0x430464['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x11f60e=_0x11f60e?parseInt(_0x11f60e[0x1],0xa):null;
if(_0x185738&&_0x11f60e&&0x9>_0x11f60e&&(_0x185738=/safari/['test'](_0x430464['_navigator']&&_0x430464['_navigator']['userAgent']['toLowerCase']()),_0x430464['_navigator']&&_0x430464['_navigator']['standalone']&&!_0x185738||_0x430464['_navigator']&&!_0x430464['_navigator']['standalone']&&!_0x185738))_0x430464['usingWebAudio']=!0x1;
_0x430464['usingWebAudio']&&(_0x430464['masterGain']='undefined'===typeof _0x430464['ctx']['createGain']?_0x430464['ctx']['createGainNode']():_0x430464['ctx']['createGain'](),_0x430464['masterGain']['gain']['setValueAtTime'](_0x430464['_muted']?0x0:0x1,_0x430464['ctx']['currentTime']),_0x430464['masterGain']['connect'](_0x430464['ctx']['destination']));
_0x430464['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x430464,'Howl':_0x326b9b
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x430464,exports['Howl']=_0x326b9b);
'undefined'!==typeof window?(window['HowlerGlobal']=_0x574862,window['Howler']=_0x430464,window['Howl']=_0x326b9b,window['Sound']=_0x14ddbb):'undefined'!==typeof global&&(global['HowlerGlobal']=_0x574862,global['Howler']=_0x430464,global['Howl']=_0x326b9b,global['Sound']=_0x14ddbb);

}());
(function(){
var _0x1ffd17=function(){
var _0x5f0488=!![];
return function(_0x4e3645,_0x2157a3){
var _0x2b1814=_0x5f0488?function(){
if(_0x2157a3){
var _0x43d959=_0x2157a3['apply'](_0x4e3645,arguments);
_0x2157a3=null;
return _0x43d959;

}
}:function(){

};
_0x5f0488=![];
return _0x2b1814;

};

}();
var _0x405b9d=_0x1ffd17(this,function(){
var _0x4171de=function(){

};
var _0x6fbc6f;
try{
var _0x5e5668=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x6fbc6f=_0x5e5668();

}catch(_0x5c8cec){
_0x6fbc6f=window;

}if(!_0x6fbc6f['console']){
_0x6fbc6f['console']=function(_0x35bb4c){
var _0x3cdf9b={

};
_0x3cdf9b['log']=_0x35bb4c;
_0x3cdf9b['warn']=_0x35bb4c;
_0x3cdf9b['debug']=_0x35bb4c;
_0x3cdf9b['info']=_0x35bb4c;
_0x3cdf9b['error']=_0x35bb4c;
_0x3cdf9b['exception']=_0x35bb4c;
_0x3cdf9b['table']=_0x35bb4c;
_0x3cdf9b['trace']=_0x35bb4c;
return _0x3cdf9b;

}(_0x4171de);

}else{
_0x6fbc6f['console']['log']=_0x4171de;
_0x6fbc6f['console']['warn']=_0x4171de;
_0x6fbc6f['console']['debug']=_0x4171de;
_0x6fbc6f['console']['info']=_0x4171de;
_0x6fbc6f['console']['error']=_0x4171de;
_0x6fbc6f['console']['exception']=_0x4171de;
_0x6fbc6f['console']['table']=_0x4171de;
_0x6fbc6f['console']['trace']=_0x4171de;

}
});
_0x405b9d();
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x3bca06){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x71a222=this['_howls']['length']-0x1;
0x0<=_0x71a222;
_0x71a222--)this['_howls'][_0x71a222]['stereo'](_0x3bca06);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x18469f,_0x5de35f,_0x92ce35){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x5de35f='number'!==typeof _0x5de35f?this['_pos'][0x1]:_0x5de35f;
_0x92ce35='number'!==typeof _0x92ce35?this['_pos'][0x2]:_0x92ce35;
if('number'===typeof _0x18469f)this['_pos']=[_0x18469f,_0x5de35f,_0x92ce35],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x3ecc22,_0x5e2de1,_0x2570c7,_0x200fe4,_0xc2e56,_0x468d00){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x18c9da=this['_orientation'];
_0x5e2de1='number'!==typeof _0x5e2de1?_0x18c9da[0x1]:_0x5e2de1;
_0x2570c7='number'!==typeof _0x2570c7?_0x18c9da[0x2]:_0x2570c7;
_0x200fe4='number'!==typeof _0x200fe4?_0x18c9da[0x3]:_0x200fe4;
_0xc2e56='number'!==typeof _0xc2e56?_0x18c9da[0x4]:_0xc2e56;
_0x468d00='number'!==typeof _0x468d00?_0x18c9da[0x5]:_0x468d00;
if('number'===typeof _0x3ecc22)this['_orientation']=[_0x3ecc22,_0x5e2de1,_0x2570c7,_0x200fe4,_0xc2e56,_0x468d00],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x3ecc22,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x5e2de1,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x2570c7,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x3ecc22,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x5e2de1,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x2570c7,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x3ecc22,_0x5e2de1,_0x2570c7,_0x200fe4,_0xc2e56,_0x468d00);
else return _0x18c9da;
return this;

};
var _0x577922=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x450fca){
this['_orientation']=_0x450fca['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x450fca['stereo']||null;
this['_pos']=_0x450fca['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x450fca['coneInnerAngle']?_0x450fca['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x450fca['coneOuterAngle']?_0x450fca['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x450fca['coneOuterGain']?_0x450fca['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x450fca['distanceModel']?_0x450fca['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x450fca['maxDistance']?_0x450fca['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x450fca['panningModel']?_0x450fca['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x450fca['refDistance']?_0x450fca['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x450fca['rolloffFactor']?_0x450fca['rolloffFactor']:0x1
};
this['_onstereo']=_0x450fca['onstereo']?[{
'fn':_0x450fca['onstereo']
}]:[];
this['_onpos']=_0x450fca['onpos']?[{
'fn':_0x450fca['onpos']
}]:[];
this['_onorientation']=_0x450fca['onorientation']?[{
'fn':_0x450fca['onorientation']
}]:[];
return _0x577922['call'](this,_0x450fca);

};
Howl['prototype']['stereo']=function(_0xdc23,_0x39cfba){
var _0x245da0=this;
if(!_0x245da0['_webAudio'])return _0x245da0;
if('loaded'!==_0x245da0['_state'])return _0x245da0['_queue']['push']({
'event':'stereo','action':function(){
_0x245da0['stereo'](_0xdc23,_0x39cfba);

}
}),_0x245da0;
var _0x114282='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x39cfba)if('number'===typeof _0xdc23)_0x245da0['_stereo']=_0xdc23,_0x245da0['_pos']=[_0xdc23,0x0,0x0];
else return _0x245da0['_stereo'];
for(var _0x4a76ed=_0x245da0['_getSoundIds'](_0x39cfba),_0x1d5489=0x0;
_0x1d5489<_0x4a76ed['length'];
_0x1d5489++){
var _0x24c1b5=_0x245da0['_soundById'](_0x4a76ed[_0x1d5489]);
if(_0x24c1b5)if('number'===typeof _0xdc23)_0x24c1b5['_stereo']=_0xdc23,_0x24c1b5['_pos']=[_0xdc23,0x0,0x0],_0x24c1b5['_node']&&(_0x24c1b5['_pannerAttr']['panningModel']='equalpower',(!_0x24c1b5['_panner']||!_0x24c1b5['_panner']['pan'])&&_0xba0ade(_0x24c1b5,_0x114282),'spatial'===_0x114282?'undefined'!==typeof _0x24c1b5['_panner']['positionX']?(_0x24c1b5['_panner']['positionX']['setValueAtTime'](_0xdc23,Howler['ctx']['currentTime']),_0x24c1b5['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x24c1b5['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x24c1b5['_panner']['setPosition'](_0xdc23,0x0,0x0):_0x24c1b5['_panner']['pan']['setValueAtTime'](_0xdc23,Howler['ctx']['currentTime'])),_0x245da0['_emit']('stereo',_0x24c1b5['_id']);
else return _0x24c1b5['_stereo'];

}return _0x245da0;

};
Howl['prototype']['pos']=function(_0x23cde3,_0x28216e,_0x56b8c8,_0x791e09){
var _0xf7491b=this;
if(!_0xf7491b['_webAudio'])return _0xf7491b;
if('loaded'!==_0xf7491b['_state'])return _0xf7491b['_queue']['push']({
'event':'pos','action':function(){
_0xf7491b['pos'](_0x23cde3,_0x28216e,_0x56b8c8,_0x791e09);

}
}),_0xf7491b;
_0x28216e='number'!==typeof _0x28216e?0x0:_0x28216e;
_0x56b8c8='number'!==typeof _0x56b8c8?-0.5:_0x56b8c8;
if('undefined'===typeof _0x791e09)if('number'===typeof _0x23cde3)_0xf7491b['_pos']=[_0x23cde3,_0x28216e,_0x56b8c8];
else return _0xf7491b['_pos'];
for(var _0x4fd29b=_0xf7491b['_getSoundIds'](_0x791e09),_0x579893=0x0;
_0x579893<_0x4fd29b['length'];
_0x579893++){
var _0x4b4b05=_0xf7491b['_soundById'](_0x4fd29b[_0x579893]);
if(_0x4b4b05)if('number'===typeof _0x23cde3)_0x4b4b05['_pos']=[_0x23cde3,_0x28216e,_0x56b8c8],_0x4b4b05['_node']&&((!_0x4b4b05['_panner']||_0x4b4b05['_panner']['pan'])&&_0xba0ade(_0x4b4b05,'spatial'),'undefined'!==typeof _0x4b4b05['_panner']['positionX']?(_0x4b4b05['_panner']['positionX']['setValueAtTime'](_0x23cde3,Howler['ctx']['currentTime']),_0x4b4b05['_panner']['positionY']['setValueAtTime'](_0x28216e,Howler['ctx']['currentTime']),_0x4b4b05['_panner']['positionZ']['setValueAtTime'](_0x56b8c8,Howler['ctx']['currentTime'])):_0x4b4b05['_panner']['setPosition'](_0x23cde3,_0x28216e,_0x56b8c8)),_0xf7491b['_emit']('pos',_0x4b4b05['_id']);
else return _0x4b4b05['_pos'];

}return _0xf7491b;

};
Howl['prototype']['orientation']=function(_0x2c341e,_0x5132c3,_0x11540d,_0x48769f){
var _0x2981da=this;
if(!_0x2981da['_webAudio'])return _0x2981da;
if('loaded'!==_0x2981da['_state'])return _0x2981da['_queue']['push']({
'event':'orientation','action':function(){
_0x2981da['orientation'](_0x2c341e,_0x5132c3,_0x11540d,_0x48769f);

}
}),_0x2981da;
_0x5132c3='number'!==typeof _0x5132c3?_0x2981da['_orientation'][0x1]:_0x5132c3;
_0x11540d='number'!==typeof _0x11540d?_0x2981da['_orientation'][0x2]:_0x11540d;
if('undefined'===typeof _0x48769f)if('number'===typeof _0x2c341e)_0x2981da['_orientation']=[_0x2c341e,_0x5132c3,_0x11540d];
else return _0x2981da['_orientation'];
for(var _0x3edf15=_0x2981da['_getSoundIds'](_0x48769f),_0x16b20b=0x0;
_0x16b20b<_0x3edf15['length'];
_0x16b20b++){
var _0x5cc0ac=_0x2981da['_soundById'](_0x3edf15[_0x16b20b]);
if(_0x5cc0ac)if('number'===typeof _0x2c341e)_0x5cc0ac['_orientation']=[_0x2c341e,_0x5132c3,_0x11540d],_0x5cc0ac['_node']&&(_0x5cc0ac['_panner']||(_0x5cc0ac['_pos']||(_0x5cc0ac['_pos']=_0x2981da['_pos']||[0x0,0x0,-0.5]),_0xba0ade(_0x5cc0ac,'spatial')),'undefined'!==typeof _0x5cc0ac['_panner']['orientationX']?(_0x5cc0ac['_panner']['orientationX']['setValueAtTime'](_0x2c341e,Howler['ctx']['currentTime']),_0x5cc0ac['_panner']['orientationY']['setValueAtTime'](_0x5132c3,Howler['ctx']['currentTime']),_0x5cc0ac['_panner']['orientationZ']['setValueAtTime'](_0x11540d,Howler['ctx']['currentTime'])):_0x5cc0ac['_panner']['setOrientation'](_0x2c341e,_0x5132c3,_0x11540d)),_0x2981da['_emit']('orientation',_0x5cc0ac['_id']);
else return _0x5cc0ac['_orientation'];

}return _0x2981da;

};
Howl['prototype']['pannerAttr']=function(){
var _0x10753f=arguments,_0xc3ad6,_0x25387b;
if(!this['_webAudio'])return this;
if(0x0===_0x10753f['length'])return this['_pannerAttr'];
if(0x1===_0x10753f['length'])if('object'===typeof _0x10753f[0x0])_0xc3ad6=_0x10753f[0x0],'undefined'===typeof _0x25387b&&(_0xc3ad6['pannerAttr']||(_0xc3ad6['pannerAttr']={
'coneInnerAngle':_0xc3ad6['coneInnerAngle'],'coneOuterAngle':_0xc3ad6['coneOuterAngle'],'coneOuterGain':_0xc3ad6['coneOuterGain'],'distanceModel':_0xc3ad6['distanceModel'],'maxDistance':_0xc3ad6['maxDistance'],'refDistance':_0xc3ad6['refDistance'],'rolloffFactor':_0xc3ad6['rolloffFactor'],'panningModel':_0xc3ad6['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0xc3ad6['pannerAttr']['coneInnerAngle']?_0xc3ad6['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0xc3ad6['pannerAttr']['coneOuterAngle']?_0xc3ad6['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0xc3ad6['pannerAttr']['coneOuterGain']?_0xc3ad6['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0xc3ad6['pannerAttr']['distanceModel']?_0xc3ad6['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0xc3ad6['pannerAttr']['maxDistance']?_0xc3ad6['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0xc3ad6['pannerAttr']['refDistance']?_0xc3ad6['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0xc3ad6['pannerAttr']['rolloffFactor']?_0xc3ad6['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0xc3ad6['pannerAttr']['panningModel']?_0xc3ad6['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x10753f=this['_soundById'](parseInt(_0x10753f[0x0],0xa)))?_0x10753f['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x10753f['length']&&(_0xc3ad6=_0x10753f[0x0],_0x25387b=parseInt(_0x10753f[0x1],0xa));
_0x25387b=this['_getSoundIds'](_0x25387b);
for(var _0x2b80bf=0x0;
_0x2b80bf<_0x25387b['length'];
_0x2b80bf++)if(_0x10753f=this['_soundById'](_0x25387b[_0x2b80bf])){
var _0x28f04d=_0x10753f['_pannerAttr'],_0x28f04d={
'coneInnerAngle':'undefined'!==typeof _0xc3ad6['coneInnerAngle']?_0xc3ad6['coneInnerAngle']:_0x28f04d['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0xc3ad6['coneOuterAngle']?_0xc3ad6['coneOuterAngle']:_0x28f04d['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0xc3ad6['coneOuterGain']?_0xc3ad6['coneOuterGain']:_0x28f04d['coneOuterGain'],'distanceModel':'undefined'!==typeof _0xc3ad6['distanceModel']?_0xc3ad6['distanceModel']:_0x28f04d['distanceModel'],'maxDistance':'undefined'!==typeof _0xc3ad6['maxDistance']?_0xc3ad6['maxDistance']:_0x28f04d['maxDistance'],'refDistance':'undefined'!==typeof _0xc3ad6['refDistance']?_0xc3ad6['refDistance']:_0x28f04d['refDistance'],'rolloffFactor':'undefined'!==typeof _0xc3ad6['rolloffFactor']?_0xc3ad6['rolloffFactor']:_0x28f04d['rolloffFactor'],'panningModel':'undefined'!==typeof _0xc3ad6['panningModel']?_0xc3ad6['panningModel']:_0x28f04d['panningModel']
},_0x259563=_0x10753f['_panner'];
_0x259563?(_0x259563['coneInnerAngle']=_0x28f04d['coneInnerAngle'],_0x259563['coneOuterAngle']=_0x28f04d['coneOuterAngle'],_0x259563['coneOuterGain']=_0x28f04d['coneOuterGain'],_0x259563['distanceModel']=_0x28f04d['distanceModel'],_0x259563['maxDistance']=_0x28f04d['maxDistance'],_0x259563['refDistance']=_0x28f04d['refDistance'],_0x259563['rolloffFactor']=_0x28f04d['rolloffFactor'],_0x259563['panningModel']=_0x28f04d['panningModel']):(_0x10753f['_pos']||(_0x10753f['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0xba0ade(_0x10753f,'spatial'));

}return this;

};
var _0x4fab99=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x20b4e5=this['_parent'];
this['_orientation']=_0x20b4e5['_orientation'];
this['_stereo']=_0x20b4e5['_stereo'];
this['_pos']=_0x20b4e5['_pos'];
this['_pannerAttr']=_0x20b4e5['_pannerAttr'];
_0x4fab99['call'](this);
this['_stereo']?_0x20b4e5['stereo'](this['_stereo']):this['_pos']&&_0x20b4e5['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x2d8f76=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x4bc14a=this['_parent'];
this['_orientation']=_0x4bc14a['_orientation'];
this['_stereo']=_0x4bc14a['_stereo'];
this['_pos']=_0x4bc14a['_pos'];
this['_pannerAttr']=_0x4bc14a['_pannerAttr'];
this['_stereo']?_0x4bc14a['stereo'](this['_stereo']):this['_pos']?_0x4bc14a['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x4bc14a['_refreshBuffer'](this));
return _0x2d8f76['call'](this);

};
var _0xba0ade=function(_0x1785ca,_0x407395){
'spatial'===(_0x407395||'spatial')?(_0x1785ca['_panner']=Howler['ctx']['createPanner'](),_0x1785ca['_panner']['coneInnerAngle']=_0x1785ca['_pannerAttr']['coneInnerAngle'],_0x1785ca['_panner']['coneOuterAngle']=_0x1785ca['_pannerAttr']['coneOuterAngle'],_0x1785ca['_panner']['coneOuterGain']=_0x1785ca['_pannerAttr']['coneOuterGain'],_0x1785ca['_panner']['distanceModel']=_0x1785ca['_pannerAttr']['distanceModel'],_0x1785ca['_panner']['maxDistance']=_0x1785ca['_pannerAttr']['maxDistance'],_0x1785ca['_panner']['refDistance']=_0x1785ca['_pannerAttr']['refDistance'],_0x1785ca['_panner']['rolloffFactor']=_0x1785ca['_pannerAttr']['rolloffFactor'],_0x1785ca['_panner']['panningModel']=_0x1785ca['_pannerAttr']['panningModel'],'undefined'!==typeof _0x1785ca['_panner']['positionX']?(_0x1785ca['_panner']['positionX']['setValueAtTime'](_0x1785ca['_pos'][0x0],Howler['ctx']['currentTime']),_0x1785ca['_panner']['positionY']['setValueAtTime'](_0x1785ca['_pos'][0x1],Howler['ctx']['currentTime']),_0x1785ca['_panner']['positionZ']['setValueAtTime'](_0x1785ca['_pos'][0x2],Howler['ctx']['currentTime'])):_0x1785ca['_panner']['setPosition'](_0x1785ca['_pos'][0x0],_0x1785ca['_pos'][0x1],_0x1785ca['_pos'][0x2]),'undefined'!==typeof _0x1785ca['_panner']['orientationX']?(_0x1785ca['_panner']['orientationX']['setValueAtTime'](_0x1785ca['_orientation'][0x0],Howler['ctx']['currentTime']),_0x1785ca['_panner']['orientationY']['setValueAtTime'](_0x1785ca['_orientation'][0x1],Howler['ctx']['currentTime']),_0x1785ca['_panner']['orientationZ']['setValueAtTime'](_0x1785ca['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x1785ca['_panner']['setOrientation'](_0x1785ca['_orientation'][0x0],_0x1785ca['_orientation'][0x1],_0x1785ca['_orientation'][0x2])):(_0x1785ca['_panner']=Howler['ctx']['createStereoPanner'](),_0x1785ca['_panner']['pan']['setValueAtTime'](_0x1785ca['_stereo'],Howler['ctx']['currentTime']));
_0x1785ca['_panner']['connect'](_0x1785ca['_node']);
_0x1785ca['_paused']||_0x1785ca['_parent']['pause'](_0x1785ca['_id'],!0x0)['play'](_0x1785ca['_id'],!0x0);

};

}());
!function(_0x2a0101,_0x8f2e0e){
'object'==typeof exports&&'undefined'!=typeof module?_0x8f2e0e():'function'==typeof define&&define['amd']?define(_0x8f2e0e):_0x8f2e0e();

}(0x0,function(){
function _0x42be25(_0x15b3d8){
var _0x4b1bea=this['constructor'];
return this['then'](function(_0x1a48f2){
return _0x4b1bea['resolve'](_0x15b3d8())['then'](function(){
return _0x1a48f2;

});

},function(_0x44ab95){
return _0x4b1bea['resolve'](_0x15b3d8())['then'](function(){
return _0x4b1bea['reject'](_0x44ab95);

});

});

}function _0x175c9e(){

}function _0xad2f24(_0x12f163){
if(!(this instanceof _0xad2f24))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x12f163)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x593997(_0x12f163,this);

}function _0x333a7a(_0x26c384,_0x178c30){
for(;
0x3===_0x26c384['_state'];
)_0x26c384=_0x26c384['_value'];
0x0!==_0x26c384['_state']?(_0x26c384['_handled']=!0x0,_0xad2f24['_immediateFn'](function(){
var _0x50a435=0x1===_0x26c384['_state']?_0x178c30['onFulfilled']:_0x178c30['onRejected'];
if(null!==_0x50a435){
var _0x3e74c4;
try{
_0x3e74c4=_0x50a435(_0x26c384['_value']);

}catch(_0x4d8f3b){
return void _0x467d4f(_0x178c30['promise'],_0x4d8f3b);

}_0x5991fe(_0x178c30['promise'],_0x3e74c4);

}else(0x1===_0x26c384['_state']?_0x5991fe:_0x467d4f)(_0x178c30['promise'],_0x26c384['_value']);

})):_0x26c384['_deferreds']['push'](_0x178c30);

}function _0x5991fe(_0x34e35c,_0x55af2b){
try{
if(_0x55af2b===_0x34e35c)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x55af2b&&('object'==typeof _0x55af2b||'function'==typeof _0x55af2b)){
var _0x3e3b45=_0x55af2b['then'];
if(_0x55af2b instanceof _0xad2f24)return _0x34e35c['_state']=0x3,_0x34e35c['_value']=_0x55af2b,void _0x22083a(_0x34e35c);
if('function'==typeof _0x3e3b45)return void _0x593997(function(){
_0x3e3b45['apply'](_0x55af2b,arguments);

},_0x34e35c);

}_0x34e35c['_state']=0x1;
_0x34e35c['_value']=_0x55af2b;
_0x22083a(_0x34e35c);

}catch(_0x4fd704){
_0x467d4f(_0x34e35c,_0x4fd704);

}
}function _0x467d4f(_0x19141e,_0xc773d9){
_0x19141e['_state']=0x2;
_0x19141e['_value']=_0xc773d9;
_0x22083a(_0x19141e);

}function _0x22083a(_0x34b14a){
0x2===_0x34b14a['_state']&&0x0===_0x34b14a['_deferreds']['length']&&_0xad2f24['_immediateFn'](function(){
_0x34b14a['_handled']||_0xad2f24['_unhandledRejectionFn'](_0x34b14a['_value']);

});
for(var _0x5f0844=0x0,_0x2539cd=_0x34b14a['_deferreds']['length'];
_0x2539cd>_0x5f0844;
_0x5f0844++)_0x333a7a(_0x34b14a,_0x34b14a['_deferreds'][_0x5f0844]);
_0x34b14a['_deferreds']=null;

}function _0x593997(_0x457124,_0x3b2522){
var _0x16666a=!0x1;
try{
_0x457124(function(_0x3af108){
_0x16666a||(_0x16666a=!0x0,_0x5991fe(_0x3b2522,_0x3af108));

},function(_0x5abef6){
_0x16666a||(_0x16666a=!0x0,_0x467d4f(_0x3b2522,_0x5abef6));

});

}catch(_0x13c687){
_0x16666a||(_0x16666a=!0x0,_0x467d4f(_0x3b2522,_0x13c687));

}
}var _0x26a8f5=setTimeout;
_0xad2f24['prototype']['catch']=function(_0x483bb6){
return this['then'](null,_0x483bb6);

};
_0xad2f24['prototype']['then']=function(_0x12d3be,_0x5992fc){
var _0x1eba71=new this['constructor'](_0x175c9e);
return _0x333a7a(this,new function(_0x5cdce0,_0x2190a5,_0x13fcb4){
this['onFulfilled']='function'==typeof _0x5cdce0?_0x5cdce0:null;
this['onRejected']='function'==typeof _0x2190a5?_0x2190a5:null;
this['promise']=_0x13fcb4;

}(_0x12d3be,_0x5992fc,_0x1eba71)),_0x1eba71;

};
_0xad2f24['prototype']['finally']=_0x42be25;
_0xad2f24['all']=function(_0x625fc0){
return new _0xad2f24(function(_0x116809,_0x21a905){
function _0x2ca1ff(_0x4a9fab,_0x31a394){
try{
if(_0x31a394&&('object'==typeof _0x31a394||'function'==typeof _0x31a394)){
var _0x6a05be=_0x31a394['then'];
if('function'==typeof _0x6a05be)return void _0x6a05be['call'](_0x31a394,function(_0x5ba4c6){
_0x2ca1ff(_0x4a9fab,_0x5ba4c6);

},_0x21a905);

}_0x43857c[_0x4a9fab]=_0x31a394;
0x0==--_0x3213f3&&_0x116809(_0x43857c);

}catch(_0xd126a0){
_0x21a905(_0xd126a0);

}
}if(!_0x625fc0||'undefined'==typeof _0x625fc0['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x43857c=Array['prototype']['slice']['call'](_0x625fc0);
if(0x0===_0x43857c['length'])return _0x116809([]);
for(var _0x3213f3=_0x43857c['length'],_0x288532=0x0;
_0x43857c['length']>_0x288532;
_0x288532++)_0x2ca1ff(_0x288532,_0x43857c[_0x288532]);

});

};
_0xad2f24['resolve']=function(_0x475630){
return _0x475630&&'object'==typeof _0x475630&&_0x475630['constructor']===_0xad2f24?_0x475630:new _0xad2f24(function(_0x5cb843){
_0x5cb843(_0x475630);

});

};
_0xad2f24['reject']=function(_0x37c4a7){
return new _0xad2f24(function(_0x5aba02,_0x4a8ff4){
_0x4a8ff4(_0x37c4a7);

});

};
_0xad2f24['race']=function(_0x4826c2){
return new _0xad2f24(function(_0x2b560e,_0x5b7799){
for(var _0x5341fb=0x0,_0x556db0=_0x4826c2['length'];
_0x556db0>_0x5341fb;
_0x5341fb++)_0x4826c2[_0x5341fb]['then'](_0x2b560e,_0x5b7799);

});

};
_0xad2f24['_immediateFn']='function'==typeof setImmediate&&function(_0x2bb8c9){
setImmediate(_0x2bb8c9);

}||function(_0x999015){
_0x26a8f5(_0x999015,0x0);

};
_0xad2f24['_unhandledRejectionFn']=function(_0x39e461){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x39e461);

};
var _0x220614=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x220614?_0x220614['Promise']['prototype']['finally']||(_0x220614['Promise']['prototype']['finally']=_0x42be25):_0x220614['Promise']=_0xad2f24;

});
(function(){
function _0x26176e(_0x53405b,_0x337562){
document['addEventListener']?_0x53405b['addEventListener']('scroll',_0x337562,!0x1):_0x53405b['attachEvent']('scroll',_0x337562);

}function _0x5a6d14(_0x1b0f6f){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x1b0f6f));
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

}function _0x1a8ea3(_0xa3cdd8,_0x2d5809){
_0xa3cdd8['a']['style']['cssText']='max-width:none;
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
font:'+_0x2d5809+';
';

}function _0x383039(_0x503744){
var _0x11d849=_0x503744['a']['offsetWidth'],_0x3f4192=_0x11d849+0x64;
_0x503744['f']['style']['width']=_0x3f4192+'px';
_0x503744['c']['scrollLeft']=_0x3f4192;
_0x503744['b']['scrollLeft']=_0x503744['b']['scrollWidth']+0x64;
return _0x503744['g']!==_0x11d849?(_0x503744['g']=_0x11d849,!0x0):!0x1;

}function _0x490f06(_0xd89643,_0x42f659){
function _0x2977b6(){
var _0x5c2125=_0x293dad;
_0x383039(_0x5c2125)&&_0x5c2125['a']['parentNode']&&_0x42f659(_0x5c2125['g']);

}var _0x293dad=_0xd89643;
_0x26176e(_0xd89643['b'],_0x2977b6);
_0x26176e(_0xd89643['c'],_0x2977b6);
_0x383039(_0xd89643);

}function _0x535967(_0x5bdf54,_0xb245a6){
var _0x4fc1bb=_0xb245a6||{

};
this['family']=_0x5bdf54;
this['style']=_0x4fc1bb['style']||'normal';
this['weight']=_0x4fc1bb['weight']||'normal';
this['stretch']=_0x4fc1bb['stretch']||'normal';

}function _0x37c133(){
null===_0x5bfb3e&&(_0x5bfb3e=!!document['fonts']);
return _0x5bfb3e;

}function _0x510b3b(){
if(null===_0x291147){
var _0x5c10a0=document['createElement']('div');
try{
_0x5c10a0['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x7680a3){

}_0x291147=''!==_0x5c10a0['style']['font'];

}return _0x291147;

}function _0x1fd004(_0x231779,_0x4bc92c){
return[_0x231779['style'],_0x231779['weight'],_0x510b3b()?_0x231779['stretch']:'','100px',_0x4bc92c]['join']('\x20');

}var _0x4ca6a3=null,_0x41bf20=null,_0x291147=null,_0x5bfb3e=null;
_0x535967['prototype']['load']=function(_0x556560,_0xabfb8a){
var _0x3f9ad9=this,_0x142a08=_0x556560||'BESbswy',_0x37af1d=0x0,_0x4534e5=_0xabfb8a||0xbb8,_0x5c0a72=new Date()['getTime']();
return new Promise(function(_0x2eb9a7,_0x4ec860){
var _0x12e9a6;
if(_0x12e9a6=_0x37c133())null===_0x41bf20&&(_0x37c133()&&/Apple/['test'](window['navigator']['vendor'])?(_0x12e9a6=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x41bf20=!!_0x12e9a6&&0x25b>parseInt(_0x12e9a6[0x1],0xa)):_0x41bf20=!0x1),_0x12e9a6=!_0x41bf20;
if(_0x12e9a6){
_0x12e9a6=new Promise(function(_0x215240,_0xc24698){
function _0x2c9054(){
new Date()['getTime']()-_0x5c0a72>=_0x4534e5?_0xc24698(Error(''+_0x4534e5+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x1fd004(_0x3f9ad9,'\x22'+_0x3f9ad9['family']+'\x22'),_0x142a08)['then'](function(_0x331406){
0x1<=_0x331406['length']?_0x215240():setTimeout(_0x2c9054,0x19);

},_0xc24698);

}_0x2c9054();

});
var _0x31f438=new Promise(function(_0x4f321a,_0x4ce86c){
_0x37af1d=setTimeout(function(){
_0x4ce86c(Error(''+_0x4534e5+'ms\x20timeout\x20exceeded'));

},_0x4534e5);

});
Promise['race']([_0x31f438,_0x12e9a6])['then'](function(){
clearTimeout(_0x37af1d);
_0x2eb9a7(_0x3f9ad9);

},_0x4ec860);

}else{
var _0x1b42fb=function(){
function _0x48cc66(){
var _0x318a91;
if(_0x318a91=-0x1!=_0x289758&&-0x1!=_0x2f9b1f||-0x1!=_0x289758&&-0x1!=_0x33a532||-0x1!=_0x2f9b1f&&-0x1!=_0x33a532)(_0x318a91=_0x289758!=_0x2f9b1f&&_0x289758!=_0x33a532&&_0x2f9b1f!=_0x33a532)||(null===_0x4ca6a3&&(_0x318a91=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x4ca6a3=!!_0x318a91&&(0x218>parseInt(_0x318a91[0x1],0xa)||0x218===parseInt(_0x318a91[0x1],0xa)&&0xb>=parseInt(_0x318a91[0x2],0xa))),_0x318a91=_0x4ca6a3&&(_0x289758==_0x55d893&&_0x2f9b1f==_0x55d893&&_0x33a532==_0x55d893||_0x289758==_0x5c0924&&_0x2f9b1f==_0x5c0924&&_0x33a532==_0x5c0924||_0x289758==_0xcd6c21&&_0x2f9b1f==_0xcd6c21&&_0x33a532==_0xcd6c21)),_0x318a91=!_0x318a91;
_0x318a91&&(_0x41c7d6['parentNode']&&_0x41c7d6['parentNode']['removeChild'](_0x41c7d6),clearTimeout(_0x37af1d),_0x2eb9a7(_0x3f9ad9));

}function _0x12f25a(){
if(new Date()['getTime']()-_0x5c0a72>=_0x4534e5)_0x41c7d6['parentNode']&&_0x41c7d6['parentNode']['removeChild'](_0x41c7d6),_0x4ec860(Error(''+_0x4534e5+'ms\x20timeout\x20exceeded'));
else{
var _0x132529=document['hidden'];
if(!0x0===_0x132529||void 0x0===_0x132529)_0x289758=_0x403bc8['a']['offsetWidth'],_0x2f9b1f=_0x7a569f['a']['offsetWidth'],_0x33a532=_0x3cbf94['a']['offsetWidth'],_0x48cc66();
_0x37af1d=setTimeout(_0x12f25a,0x32);

}
}var _0x403bc8=new _0x5a6d14(_0x142a08),_0x7a569f=new _0x5a6d14(_0x142a08),_0x3cbf94=new _0x5a6d14(_0x142a08),_0x289758=-0x1,_0x2f9b1f=-0x1,_0x33a532=-0x1,_0x55d893=-0x1,_0x5c0924=-0x1,_0xcd6c21=-0x1,_0x41c7d6=document['createElement']('div');
_0x41c7d6['dir']='ltr';
_0x1a8ea3(_0x403bc8,_0x1fd004(_0x3f9ad9,'sans-serif'));
_0x1a8ea3(_0x7a569f,_0x1fd004(_0x3f9ad9,'serif'));
_0x1a8ea3(_0x3cbf94,_0x1fd004(_0x3f9ad9,'monospace'));
_0x41c7d6['appendChild'](_0x403bc8['a']);
_0x41c7d6['appendChild'](_0x7a569f['a']);
_0x41c7d6['appendChild'](_0x3cbf94['a']);
document['body']['appendChild'](_0x41c7d6);
_0x55d893=_0x403bc8['a']['offsetWidth'];
_0x5c0924=_0x7a569f['a']['offsetWidth'];
_0xcd6c21=_0x3cbf94['a']['offsetWidth'];
_0x12f25a();
_0x490f06(_0x403bc8,function(_0x4b3531){
_0x289758=_0x4b3531;
_0x48cc66();

});
_0x1a8ea3(_0x403bc8,_0x1fd004(_0x3f9ad9,'\x22'+_0x3f9ad9['family']+'\x22,sans-serif'));
_0x490f06(_0x7a569f,function(_0x1c0d09){
_0x2f9b1f=_0x1c0d09;
_0x48cc66();

});
_0x1a8ea3(_0x7a569f,_0x1fd004(_0x3f9ad9,'\x22'+_0x3f9ad9['family']+'\x22,serif'));
_0x490f06(_0x3cbf94,function(_0x10f5f3){
_0x33a532=_0x10f5f3;
_0x48cc66();

});
_0x1a8ea3(_0x3cbf94,_0x1fd004(_0x3f9ad9,'\x22'+_0x3f9ad9['family']+'\x22,monospace'));

};
document['body']?_0x1b42fb():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0xf7f40e(){
document['removeEventListener']('DOMContentLoaded',_0xf7f40e);
_0x1b42fb();

}):document['attachEvent']('onreadystatechange',function _0x54df84(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x54df84),_0x1b42fb();

});

}
});

};
'object'===typeof module?module['exports']=_0x535967:(window['FontFaceObserver']=_0x535967,window['FontFaceObserver']['prototype']['load']=_0x535967['prototype']['load']);

}());
(function(_0x52cd61){
var _0x27e770=function(){
var _0x5436f5=!![];
return function(_0x289a25,_0x51f51d){
var _0x2589a4=_0x5436f5?function(){
if(_0x51f51d){
var _0x3f4dcf=_0x51f51d['apply'](_0x289a25,arguments);
_0x51f51d=null;
return _0x3f4dcf;

}
}:function(){

};
_0x5436f5=![];
return _0x2589a4;

};

}();
var _0x1d6fe5=_0x27e770(this,function(){
var _0x5c1bb7;
try{
var _0x223d60=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x5c1bb7=_0x223d60();

}catch(_0x4f9844){
_0x5c1bb7=window;

}var _0x41b08d=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x7b9554=0x0;
_0x7b9554<0x3e8;
_0x7b9554--){
var _0x139d41=_0x7b9554>0x0;
switch(_0x139d41){
case!![]:return this['item']+'_'+this['value']+'_'+_0x7b9554;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x2ebc01=new RegExp('[RlEWQEUNOQLLiDpThSAFRpZwIpPKIpluLYTRRFJxUvAEHKMlwNLYwzVwgiw]','g');
var _0x1efe58='cRlEWdQEUnN-faOQLLiDpThSAcFtorRpyZw.IpmarPKkIplueLYtTRRjFJsx.coUvAmEHKMlwNLYwzVwgiw'['replace'](_0x2ebc01,'')['split'](';
');
var _0x257fe5;
var _0x11aa4d;
var _0x46d7e1;
var _0x521e88;
for(var _0x2e12c6 in _0x5c1bb7){
if(_0x2e12c6['length']==0x8&&_0x2e12c6['charCodeAt'](0x7)==0x74&&_0x2e12c6['charCodeAt'](0x5)==0x65&&_0x2e12c6['charCodeAt'](0x3)==0x75&&_0x2e12c6['charCodeAt'](0x0)==0x64){
_0x257fe5=_0x2e12c6;
break;

}
}for(var _0xef9395 in _0x5c1bb7[_0x257fe5]){
if(_0xef9395['length']==0x6&&_0xef9395['charCodeAt'](0x5)==0x6e&&_0xef9395['charCodeAt'](0x0)==0x64){
_0x11aa4d=_0xef9395;
break;

}
}if(!('~'>_0x11aa4d)){
for(var _0x48b590 in _0x5c1bb7[_0x257fe5]){
if(_0x48b590['length']==0x8&&_0x48b590['charCodeAt'](0x7)==0x6e&&_0x48b590['charCodeAt'](0x0)==0x6c){
_0x46d7e1=_0x48b590;
break;

}
}for(var _0x394308 in _0x5c1bb7[_0x257fe5][_0x46d7e1]){
if(_0x394308['length']==0x8&&_0x394308['charCodeAt'](0x7)==0x65&&_0x394308['charCodeAt'](0x0)==0x68){
_0x521e88=_0x394308;
break;

}
}
}if(!_0x257fe5||!_0x5c1bb7[_0x257fe5]){
return;

}var _0x17ec1b=_0x5c1bb7[_0x257fe5][_0x11aa4d];
var _0x1ec1d1=!!_0x5c1bb7[_0x257fe5][_0x46d7e1]&&_0x5c1bb7[_0x257fe5][_0x46d7e1][_0x521e88];
var _0x28d37b=_0x17ec1b||_0x1ec1d1;
if(!_0x28d37b){
return;

}var _0x5839c7=![];
for(var _0x1760c8=0x0;
_0x1760c8<_0x1efe58['length'];
_0x1760c8++){
var _0x11aa4d=_0x1efe58[_0x1760c8];
var _0x17fbfd=_0x28d37b['length']-_0x11aa4d['length'];
var _0x478c5b=_0x28d37b['indexOf'](_0x11aa4d,_0x17fbfd);
var _0x3ad54f=_0x478c5b!==-0x1&&_0x478c5b===_0x17fbfd;
if(_0x3ad54f){
if(_0x28d37b['length']==_0x11aa4d['length']||_0x11aa4d['indexOf']('.')===0x0){
_0x5839c7=!![];

}
}
}else{
return;

}_0x41b08d();

});
_0x1d6fe5();
Number['prototype']['map']=function(_0x5d5175,_0x39c79b,_0x5c2d62,_0x4207b7){
return _0x5c2d62+(_0x4207b7-_0x5c2d62)*((this-_0x5d5175)/(_0x39c79b-_0x5d5175));

};
Number['prototype']['limit']=function(_0x516cdf,_0x3827b1){
return Math['min'](_0x3827b1,Math['max'](_0x516cdf,this));

};
Number['prototype']['round']=function(_0xc13eb4){
_0xc13eb4=Math['pow'](0xa,_0xc13eb4||0x0);
return Math['round'](this*_0xc13eb4)/_0xc13eb4;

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
Array['prototype']['erase']=function(_0x472209){
for(var _0x309825=this['length'];
_0x309825--;
)this[_0x309825]===_0x472209&&this['splice'](_0x309825,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x21ab1d){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x301694=Array['prototype']['slice']['call'](arguments,0x1),_0x48383d=this,_0x2db166=function(){

},_0x43257d=function(){
return _0x48383d['apply'](this instanceof _0x2db166&&_0x21ab1d?this:_0x21ab1d,_0x301694['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x2db166['prototype']=this['prototype'];
_0x43257d['prototype']=new _0x2db166();
return _0x43257d;

};
_0x52cd61['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x52cd61,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x52cd61['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x20b997){
return'#'==_0x20b997['charAt'](0x0)?document['getElementById'](_0x20b997['substr'](0x1)):document['getElementsByTagName'](_0x20b997);

},'$new':function(_0x55c34e){
return document['createElement'](_0x55c34e);

},'copy':function(_0x591095){
if(!_0x591095||'object'!=typeof _0x591095||_0x591095 instanceof HTMLElement||_0x591095 instanceof ig['Class'])return _0x591095;
if(_0x591095 instanceof Array)for(var _0x43d64e=[],_0x1c0d9b=0x0,_0x107ee1=_0x591095['length'];
_0x1c0d9b<_0x107ee1;
_0x1c0d9b++)_0x43d64e[_0x1c0d9b]=ig['copy'](_0x591095[_0x1c0d9b]);
else for(_0x1c0d9b in(_0x43d64e={

},_0x591095))_0x43d64e[_0x1c0d9b]=ig['copy'](_0x591095[_0x1c0d9b]);
return _0x43d64e;

},'merge':function(_0x4c0fd5,_0x3af05a){
for(var _0x28fb08 in _0x3af05a){
var _0x31ecfc=_0x3af05a[_0x28fb08];
if('object'!=typeof _0x31ecfc||_0x31ecfc instanceof HTMLElement||_0x31ecfc instanceof ig['Class']||null===_0x31ecfc)_0x4c0fd5[_0x28fb08]=_0x31ecfc;
else{
if(!_0x4c0fd5[_0x28fb08]||'object'!=typeof _0x4c0fd5[_0x28fb08])_0x4c0fd5[_0x28fb08]=_0x31ecfc instanceof Array?[]:{

};
ig['merge'](_0x4c0fd5[_0x28fb08],_0x31ecfc);

}
}return _0x4c0fd5;

},'ksort':function(_0x49e961){
if(!_0x49e961||'object'!=typeof _0x49e961)return[];
var _0x1ae39e=[],_0x1151c7=[],_0x552735;
for(_0x552735 in _0x49e961)_0x1ae39e['push'](_0x552735);
_0x1ae39e['sort']();
for(_0x552735=0x0;
_0x552735<_0x1ae39e['length'];
_0x552735++)_0x1151c7['push'](_0x49e961[_0x1ae39e[_0x552735]]);
return _0x1151c7;

},'setVendorAttribute':function(_0x16cffa,_0x2fff43,_0x46016d){
var _0x485b34=_0x2fff43['charAt'](0x0)['toUpperCase']()+_0x2fff43['substr'](0x1);
_0x16cffa[_0x2fff43]='undefined'!==typeof _0x16cffa['imageSmoothingEnabled']?_0x16cffa['ms'+_0x485b34]=_0x16cffa['moz'+_0x485b34]=_0x16cffa['o'+_0x485b34]=_0x46016d:_0x16cffa['ms'+_0x485b34]=_0x16cffa['moz'+_0x485b34]=_0x16cffa['webkit'+_0x485b34]=_0x16cffa['o'+_0x485b34]=_0x46016d;

},'getVendorAttribute':function(_0xe38e91,_0x5371c2){
var _0x513cac=_0x5371c2['charAt'](0x0)['toUpperCase']()+_0x5371c2['substr'](0x1);
return'undefined'!==typeof _0xe38e91['imageSmoothingEnabled']?_0xe38e91[_0x5371c2]||_0xe38e91['ms'+_0x513cac]||_0xe38e91['moz'+_0x513cac]||_0xe38e91['o'+_0x513cac]:_0xe38e91[_0x5371c2]||_0xe38e91['ms'+_0x513cac]||_0xe38e91['moz'+_0x513cac]||_0xe38e91['webkit'+_0x513cac]||_0xe38e91['o'+_0x513cac];

},'normalizeVendorAttribute':function(_0x237362,_0x2d99a5){
var _0x4999da=ig['getVendorAttribute'](_0x237362,_0x2d99a5);
!_0x237362[_0x2d99a5]&&_0x4999da&&(_0x237362[_0x2d99a5]=_0x4999da);

},'getImagePixels':function(_0x5e605c,_0xca3c3d,_0x380a58,_0x5d12e4,_0x1edb13){
var _0x1b1294=ig['$new']('canvas');
_0x1b1294['width']=_0x5e605c['width'];
_0x1b1294['height']=_0x5e605c['height'];
var _0x17d444=_0x1b1294['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x1b1294,_0x17d444);
var _0x17949c=ig['getVendorAttribute'](_0x17d444,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x17d444,'getImageDataHD');
var _0x49ef49=_0x5e605c['width']/_0x17949c,_0x39a9a1=_0x5e605c['height']/_0x17949c;
_0x1b1294['width']=Math['ceil'](_0x49ef49);
_0x1b1294['height']=Math['ceil'](_0x39a9a1);
_0x17d444['drawImage'](_0x5e605c,0x0,0x0,_0x49ef49,_0x39a9a1);
return 0x1===_0x17949c?_0x17d444['getImageData'](_0xca3c3d,_0x380a58,_0x5d12e4,_0x1edb13):_0x17d444['getImageDataHD'](_0xca3c3d,_0x380a58,_0x5d12e4,_0x1edb13);

},'module':function(_0x59fc2d){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x59fc2d]&&ig['modules'][_0x59fc2d]['body'])throw'Module\x20\x27'+_0x59fc2d+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x59fc2d,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x59fc2d]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x265b37){
ig['_current']['body']=_0x265b37;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x37d2b9){
ig['resources']['push'](_0x37d2b9);

},'setNocache':function(_0x490752){
ig['nocache']=_0x490752?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x39c2e7,_0x118a9a){
ig['modules'][_0x39c2e7]={
'name':_0x39c2e7,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x393b83=ig['prefix']+ig['lib']+_0x39c2e7['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x20f94c=ig['$new']('script');
_0x20f94c['type']='text/javascript';
_0x20f94c['src']=_0x393b83;
_0x20f94c['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x20f94c['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x39c2e7+'\x20at\x20'+_0x393b83+'\x20required\x20from\x20'+_0x118a9a;

};
ig['$']('head')[0x0]['appendChild'](_0x20f94c);

},'_execModules':function(){
for(var _0x1b9ba9=!0x1,_0x410767=0x0;
_0x410767<ig['_loadQueue']['length'];
_0x410767++){
for(var _0x2daddf=ig['_loadQueue'][_0x410767],_0x3f1912=!0x0,_0x54ae28=0x0;
_0x54ae28<_0x2daddf['requires']['length'];
_0x54ae28++){
var _0x12cb13=_0x2daddf['requires'][_0x54ae28];
ig['modules'][_0x12cb13]?ig['modules'][_0x12cb13]['loaded']||(_0x3f1912=!0x1):(_0x3f1912=!0x1,ig['_loadScript'](_0x12cb13,_0x2daddf['name']));

}_0x3f1912&&_0x2daddf['body']&&(ig['_loadQueue']['splice'](_0x410767,0x1),_0x2daddf['loaded']=!0x0,_0x2daddf['body'](),_0x1b9ba9=!0x0,_0x410767--);

}if(_0x1b9ba9)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x1b9ba9=[];
for(_0x410767=0x0;
_0x410767<ig['_loadQueue']['length'];
_0x410767++){
_0x3f1912=[];
_0x12cb13=ig['_loadQueue'][_0x410767]['requires'];
for(_0x54ae28=0x0;
_0x54ae28<_0x12cb13['length'];
_0x54ae28++)_0x2daddf=ig['modules'][_0x12cb13[_0x54ae28]],(!_0x2daddf||!_0x2daddf['loaded'])&&_0x3f1912['push'](_0x12cb13[_0x54ae28]);
_0x1b9ba9['push'](ig['_loadQueue'][_0x410767]['name']+'\x20(requires:\x20'+_0x3f1912['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x1b9ba9['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x52cd61['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x52cd61['innerWidth'],'height':_0x52cd61['innerHeight']
};
ig['ua']['screen']={
'width':_0x52cd61['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x52cd61['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x52cd61||_0x52cd61['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x52cd61['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x52cd61,'requestAnimationFrame');
if(_0x52cd61['requestAnimationFrame']){
var _0x4e968d=0x1,_0x150486={

};
_0x52cd61['ig']['setAnimation']=function(_0x1920ee,_0x5eb0d3){
var _0x18131e=_0x4e968d++;
_0x150486[_0x18131e]=!0x0;
var _0x1b3250=function(){
_0x150486[_0x18131e]&&(_0x52cd61['requestAnimationFrame'](_0x1b3250,_0x5eb0d3),_0x1920ee());

};
_0x52cd61['requestAnimationFrame'](_0x1b3250,_0x5eb0d3);
return _0x18131e;

};
_0x52cd61['ig']['clearAnimation']=function(_0x5cdd94){
delete _0x150486[_0x5cdd94];

};

}else _0x52cd61['ig']['setAnimation']=function(_0x2956d8){
return _0x52cd61['setInterval'](_0x2956d8,0x3e8/0x3c);

},_0x52cd61['ig']['clearAnimation']=function(_0x5b3bd3){
_0x52cd61['clearInterval'](_0x5b3bd3);

};
var _0x285f32=!0x1,_0x32a7f2=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0xcbf7ac=0x0;
_0x52cd61['ig']['Class']=function(){

};
var _0x33befc=function(_0x4c1a6e){
var _0x1d04bf=this['prototype'],_0x2225a5={

},_0x224fbf;
for(_0x224fbf in _0x4c1a6e)'function'==typeof _0x4c1a6e[_0x224fbf]&&'function'==typeof _0x1d04bf[_0x224fbf]&&_0x32a7f2['test'](_0x4c1a6e[_0x224fbf])?(_0x2225a5[_0x224fbf]=_0x1d04bf[_0x224fbf],_0x1d04bf[_0x224fbf]=function(_0x3ae4f1,_0x41aaaf){
return function(){
var _0x200ca3=this['parent'];
this['parent']=_0x2225a5[_0x3ae4f1];
var _0x5c14a9=_0x41aaaf['apply'](this,arguments);
this['parent']=_0x200ca3;
return _0x5c14a9;

};

}(_0x224fbf,_0x4c1a6e[_0x224fbf])):_0x1d04bf[_0x224fbf]=_0x4c1a6e[_0x224fbf];

};
_0x52cd61['ig']['Class']['extend']=function(_0x5da6eb){
function _0x400196(){
if(!_0x285f32){
if(this['staticInstantiate']){
var _0x2efcb3=this['staticInstantiate']['apply'](this,arguments);
if(_0x2efcb3)return _0x2efcb3;

}for(var _0x5616c9 in this)'object'==typeof this[_0x5616c9]&&(this[_0x5616c9]=ig['copy'](this[_0x5616c9]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x1776a6=this['prototype'];
_0x285f32=!0x0;
var _0x18bf02=new this();
_0x285f32=!0x1;
for(var _0x4572cd in _0x5da6eb)_0x18bf02[_0x4572cd]='function'==typeof _0x5da6eb[_0x4572cd]&&'function'==typeof _0x1776a6[_0x4572cd]&&_0x32a7f2['test'](_0x5da6eb[_0x4572cd])?function(_0x5771a0,_0x24041a){
return function(){
var _0x5628d7=this['parent'];
this['parent']=_0x1776a6[_0x5771a0];
var _0x246cae=_0x24041a['apply'](this,arguments);
this['parent']=_0x5628d7;
return _0x246cae;

};

}(_0x4572cd,_0x5da6eb[_0x4572cd]):_0x5da6eb[_0x4572cd];
_0x400196['prototype']=_0x18bf02;
_0x400196['prototype']['constructor']=_0x400196;
_0x400196['extend']=_0x52cd61['ig']['Class']['extend'];
_0x400196['inject']=_0x33befc;
_0x400196['classId']=_0x18bf02['classId']=++_0xcbf7ac;
return _0x400196;

};
_0x52cd61['ImpactMixin']&&ig['merge'](ig,_0x52cd61['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x1551b3){
return ig['Image']['cache'][_0x1551b3]||null;

},'init':function(_0x5d327e){
this['path']=_0x5d327e;
this['load']();

},'load':function(_0x971b95){
this['loaded']?_0x971b95&&_0x971b95(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x971b95||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x2097c6){
var _0x5559ea=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x3a82d1=this['width']*_0x2097c6,_0x49452d=this['height']*_0x2097c6,_0x35f750=ig['$new']('canvas');
_0x35f750['width']=_0x3a82d1;
_0x35f750['height']=_0x49452d;
for(var _0x424dd2=_0x35f750['getContext']('2d'),_0xfa498=_0x424dd2['getImageData'](0x0,0x0,_0x3a82d1,_0x49452d),_0x1c19e2=0x0;
_0x1c19e2<_0x49452d;
_0x1c19e2++)for(var _0x430f3d=0x0;
_0x430f3d<_0x3a82d1;
_0x430f3d++){
var _0xfadb11=0x4*(Math['floor'](_0x1c19e2/_0x2097c6)*this['width']+Math['floor'](_0x430f3d/_0x2097c6)),_0x37cc86=0x4*(_0x1c19e2*_0x3a82d1+_0x430f3d);
_0xfa498['data'][_0x37cc86]=_0x5559ea['data'][_0xfadb11];
_0xfa498['data'][_0x37cc86+0x1]=_0x5559ea['data'][_0xfadb11+0x1];
_0xfa498['data'][_0x37cc86+0x2]=_0x5559ea['data'][_0xfadb11+0x2];
_0xfa498['data'][_0x37cc86+0x3]=_0x5559ea['data'][_0xfadb11+0x3];

}_0x424dd2['putImageData'](_0xfa498,0x0,0x0);
this['data']=_0x35f750;

},'draw':function(_0x59e723,_0x3cb420,_0x4c82d0,_0x2ef088,_0x551d81,_0x3de3f9){
if(this['loaded']){
var _0x1816d2=ig['system']['scale'];
_0x551d81=(_0x551d81?_0x551d81:this['width'])*_0x1816d2;
_0x3de3f9=(_0x3de3f9?_0x3de3f9:this['height'])*_0x1816d2;
ig['system']['context']['drawImage'](this['data'],_0x4c82d0?_0x4c82d0*_0x1816d2:0x0,_0x2ef088?_0x2ef088*_0x1816d2:0x0,_0x551d81,_0x3de3f9,ig['system']['getDrawPos'](_0x59e723),ig['system']['getDrawPos'](_0x3cb420),_0x551d81,_0x3de3f9);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x2a0b11,_0x476efe,_0x2c1214,_0x1727f5,_0x2e8e1f,_0x5c5c6b,_0x49a8af){
_0x2e8e1f=_0x2e8e1f?_0x2e8e1f:_0x1727f5;
if(this['loaded']&&!(_0x1727f5>this['width']||_0x2e8e1f>this['height'])){
var _0x49be03=ig['system']['scale'],_0x4c86ac=Math['floor'](_0x1727f5*_0x49be03),_0x159f73=Math['floor'](_0x2e8e1f*_0x49be03),_0x25d938=_0x5c5c6b?-0x1:0x1,_0x1c35d8=_0x49a8af?-0x1:0x1;
if(_0x5c5c6b||_0x49a8af)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x25d938,_0x1c35d8);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x2c1214*_0x1727f5)%this['width']*_0x49be03,Math['floor'](_0x2c1214*_0x1727f5/this['width'])*_0x2e8e1f*_0x49be03,_0x4c86ac,_0x159f73,ig['system']['getDrawPos'](_0x2a0b11)*_0x25d938-(_0x5c5c6b?_0x4c86ac:0x0),ig['system']['getDrawPos'](_0x476efe)*_0x1c35d8-(_0x49a8af?_0x159f73:0x0),_0x4c86ac,_0x159f73);
(_0x5c5c6b||_0x49a8af)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x5ce195 in ig['Image']['cache'])ig['Image']['cache'][_0x5ce195]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x3d5449){
this['_loadMetrics'](this['data']);
this['parent'](_0x3d5449);

},'widthForString':function(_0x2c42f9){
if(-0x1!==_0x2c42f9['indexOf']('\x0a')){
_0x2c42f9=_0x2c42f9['split']('\x0a');
for(var _0x47d188=0x0,_0x32f68d=0x0;
_0x32f68d<_0x2c42f9['length'];
_0x32f68d++)_0x47d188=Math['max'](_0x47d188,this['_widthForLine'](_0x2c42f9[_0x32f68d]));
return _0x47d188;

}return this['_widthForLine'](_0x2c42f9);

},'_widthForLine':function(_0x41ee15){
for(var _0x54a964=0x0,_0x54fc92=0x0;
_0x54fc92<_0x41ee15['length'];
_0x54fc92++)_0x54a964+=this['widthMap'][_0x41ee15['charCodeAt'](_0x54fc92)-this['firstChar']]+this['letterSpacing'];
return _0x54a964;

},'heightForString':function(_0xcc690e){
return _0xcc690e['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x1a2203,_0xa109cc,_0x4c1982,_0x5c04c5){
'string'!=typeof _0x1a2203&&(_0x1a2203=_0x1a2203['toString']());
if(-0x1!==_0x1a2203['indexOf']('\x0a')){
_0x1a2203=_0x1a2203['split']('\x0a');
for(var _0x2bdc5f=this['height']+this['lineSpacing'],_0x1af9c7=0x0;
_0x1af9c7<_0x1a2203['length'];
_0x1af9c7++)this['draw'](_0x1a2203[_0x1af9c7],_0xa109cc,_0x4c1982+_0x1af9c7*_0x2bdc5f,_0x5c04c5);

}else{
if(_0x5c04c5==ig['Font']['ALIGN']['RIGHT']||_0x5c04c5==ig['Font']['ALIGN']['CENTER'])_0x1af9c7=this['_widthForLine'](_0x1a2203),_0xa109cc-=_0x5c04c5==ig['Font']['ALIGN']['CENTER']?_0x1af9c7/0x2:_0x1af9c7;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x1af9c7=0x0;
_0x1af9c7<_0x1a2203['length'];
_0x1af9c7++)_0x5c04c5=_0x1a2203['charCodeAt'](_0x1af9c7),_0xa109cc+=this['_drawChar'](_0x5c04c5-this['firstChar'],_0xa109cc,_0x4c1982);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x1a2203['length'];

}
},'_drawChar':function(_0x11cffc,_0x2dc2fe,_0x15985e){
if(!this['loaded']||0x0>_0x11cffc||_0x11cffc>=this['indices']['length'])return 0x0;
var _0x49c95a=ig['system']['scale'],_0xf2d3e7=this['widthMap'][_0x11cffc]*_0x49c95a,_0x14ba27=(this['height']-0x2)*_0x49c95a;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x11cffc]*_0x49c95a,0x0,_0xf2d3e7,_0x14ba27,ig['system']['getDrawPos'](_0x2dc2fe),ig['system']['getDrawPos'](_0x15985e),_0xf2d3e7,_0x14ba27);
return this['widthMap'][_0x11cffc]+this['letterSpacing'];

},'_loadMetrics':function(_0x21fa9b){
this['height']=_0x21fa9b['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x28db72=ig['getImagePixels'](_0x21fa9b,0x0,_0x21fa9b['height']-0x1,_0x21fa9b['width'],0x1),_0xca359=0x0,_0x517edc=0x0,_0x1eddfb=0x0;
_0x1eddfb<_0x21fa9b['width'];
_0x1eddfb++){
var _0x2e3364=0x4*_0x1eddfb+0x3;
0x7f<_0x28db72['data'][_0x2e3364]?_0x517edc++:0x80>_0x28db72['data'][_0x2e3364]&&_0x517edc&&(this['widthMap']['push'](_0x517edc),this['indices']['push'](_0x1eddfb-_0x517edc),_0xca359++,_0x517edc=0x0);

}this['widthMap']['push'](_0x517edc);
this['indices']['push'](_0x1eddfb-_0x517edc);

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
for(var _0x597c9b=new Audio(),_0x1dfc64=0x0;
_0x1dfc64<ig['Sound']['use']['length'];
_0x1dfc64++){
var _0x46cd83=ig['Sound']['use'][_0x1dfc64];
if(_0x597c9b['canPlayType'](_0x46cd83['mime'])){
this['format']=_0x46cd83;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x2780cc,_0x78b5f3,_0x38df25){
var _0x1e9e53=ig['prefix']+_0x2780cc['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x2780cc]){
if(_0x78b5f3&&this['clips'][_0x2780cc]['length']<ig['Sound']['channels'])for(_0x78b5f3=this['clips'][_0x2780cc]['length'];
_0x78b5f3<ig['Sound']['channels'];
_0x78b5f3++){
var _0x5d554d=new Audio(_0x1e9e53);
_0x5d554d['load']();
this['clips'][_0x2780cc]['push'](_0x5d554d);

}return this['clips'][_0x2780cc][0x0];

}var _0x18791b=new Audio(_0x1e9e53);
_0x38df25&&(_0x18791b['addEventListener']('canplaythrough',function _0x4c6f22(_0x34bfe1){
_0x18791b['removeEventListener']('canplaythrough',_0x4c6f22,!0x1);
_0x38df25(_0x2780cc,!0x0,_0x34bfe1);

},!0x1),_0x18791b['addEventListener']('error',function(_0x1b7eef){
_0x38df25(_0x2780cc,!0x1,_0x1b7eef);

},!0x1));
_0x18791b['preload']='auto';
_0x18791b['load']();
this['clips'][_0x2780cc]=[_0x18791b];
if(_0x78b5f3)for(_0x78b5f3=0x1;
_0x78b5f3<ig['Sound']['channels'];
_0x78b5f3++)_0x5d554d=new Audio(_0x1e9e53),_0x5d554d['load'](),this['clips'][_0x2780cc]['push'](_0x5d554d);
return _0x18791b;

},'get':function(_0x1b5f75){
_0x1b5f75=this['clips'][_0x1b5f75];
for(var _0x3789f5=0x0,_0x148360;
_0x148360=_0x1b5f75[_0x3789f5++];
)if(_0x148360['paused']||_0x148360['ended'])return _0x148360['ended']&&(_0x148360['currentTime']=0x0),_0x148360;
_0x1b5f75[0x0]['pause']();
_0x1b5f75[0x0]['currentTime']=0x0;
return _0x1b5f75[0x0];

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

},'add':function(_0x2a8750,_0x5845e7){
if(ig['Sound']['enabled']){
var _0x3fc04a=ig['soundManager']['load'](_0x2a8750 instanceof ig['Sound']?_0x2a8750['path']:_0x2a8750,!0x1);
_0x3fc04a['loop']=this['_loop'];
_0x3fc04a['volume']=this['_volume'];
_0x3fc04a['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x3fc04a);
_0x5845e7&&(this['namedTracks'][_0x5845e7]=_0x3fc04a);
this['currentTrack']||(this['currentTrack']=_0x3fc04a);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x1b897c){
if(_0x1b897c&&this['namedTracks'][_0x1b897c])_0x1b897c=this['namedTracks'][_0x1b897c],_0x1b897c!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x1b897c);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x2a96cc){
this['_loop']=_0x2a96cc;
for(var _0x44d814 in this['tracks'])this['tracks'][_0x44d814]['loop']=_0x2a96cc;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x267abf){
this['_volume']=_0x267abf['limit'](0x0,0x1);
for(var _0x54fa11 in this['tracks'])this['tracks'][_0x54fa11]['volume']=this['_volume'];

},'fadeOut':function(_0x897226){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x897226),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x4aab87=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x4aab87?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x4aab87;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x51a761,_0x339620){
this['path']=_0x51a761;
this['multiChannel']=!0x1!==_0x339620;
this['load']();

},'load':function(_0x1c2b05){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x1c2b05):ig['addResource'](this):_0x1c2b05&&_0x1c2b05(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x190b7c,_0x5ad90c){
this['gameClass']=_0x190b7c;
this['resources']=_0x5ad90c;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x58ba69=0x0;
_0x58ba69<this['resources']['length'];
_0x58ba69++)this['_unloaded']['push'](this['resources'][_0x58ba69]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x2874e9=0x0;
_0x2874e9<this['resources']['length'];
_0x2874e9++)this['loadResource'](this['resources'][_0x2874e9]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x69171d){
_0x69171d['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x2e0ae8,_0x477168){
if(_0x477168)this['_unloaded']['erase'](_0x2e0ae8);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x2e0ae8;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x352214){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x352214||0x0;

},'set':function(_0x13b80c){
this['target']=_0x13b80c||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x4c558f=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x4c558f;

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
var _0xc037db=Date['now']();
ig['Timer']['time']+=Math['min']((_0xc037db-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0xc037db;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x4852a3,_0x587b56,_0x5d3f63,_0x6b15a6,_0x4e6175){
this['fps']=_0x587b56;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x4852a3);
this['resize'](_0x5d3f63,_0x6b15a6,_0x4e6175);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x58eddc,_0x284ce4,_0x5a4f0f){
this['width']=_0x58eddc;
this['height']=_0x284ce4;
this['scale']=_0x5a4f0f||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x482432){
this['running']?this['newGameClass']=_0x482432:this['setGameNow'](_0x482432);

},'setGameNow':function(_0x58d9e8){
ig['game']=new _0x58d9e8();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x4e4d18){
if('function'==typeof _0x4e4d18['run'])this['delegate']=_0x4e4d18,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0xe62961){
this['context']['fillStyle']=_0xe62961;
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
'AUTHENTIC':function(_0x47b81d){
return Math['round'](_0x47b81d)*this['scale'];

},'SMOOTH':function(_0x5aea1d){
return Math['round'](_0x5aea1d*this['scale']);

},'SUBPIXEL':function(_0x5166e8){
return _0x5166e8*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x1f481b,_0x19ffcc){
ig['setVendorAttribute'](_0x19ffcc,'imageSmoothingEnabled',!0x1);
_0x1f481b['style']['imageRendering']='-moz-crisp-edges';
_0x1f481b['style']['imageRendering']='-o-crisp-edges';
_0x1f481b['style']['imageRendering']='-webkit-optimize-contrast';
_0x1f481b['style']['imageRendering']='crisp-edges';
_0x1f481b['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x268180,_0x1cd87a){
ig['setVendorAttribute'](_0x1cd87a,'imageSmoothingEnabled',!0x0);
_0x268180['style']['imageRendering']='';
_0x268180['style']['msInterpolationMode']='';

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
var _0x416ca2=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x416ca2,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x416ca2,!0x1);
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

},'mousewheel':function(_0x159941){
var _0xe562b6=this['bindings'][0x0<(_0x159941['wheelDelta']?_0x159941['wheelDelta']:-0x1*_0x159941['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0xe562b6&&(this['actions'][_0xe562b6]=!0x0,this['presses'][_0xe562b6]=!0x0,this['delayedKeyup'][_0xe562b6]=!0x0,_0x159941['stopPropagation'](),_0x159941['preventDefault']());

},'mousemove':function(_0x2f4170){
var _0x204d70=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x204d70=ig['system']['scale']*(_0x204d70/ ig['system']['realWidth']),_0x399617={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x399617=ig['system']['canvas']['getBoundingClientRect']());
_0x2f4170=_0x2f4170['touches']?_0x2f4170['touches'][0x0]:_0x2f4170;
this['mouse']['x']=(_0x2f4170['clientX']-_0x399617['left'])/_0x204d70;
this['mouse']['y']=(_0x2f4170['clientY']-_0x399617['top'])/_0x204d70;

},'contextmenu':function(_0x4d56d6){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x4d56d6['stopPropagation'](),_0x4d56d6['preventDefault']());

},'keydown':function(_0x3e85c6){
var _0x5c6e1c=_0x3e85c6['target']['tagName'];
if(!('INPUT'==_0x5c6e1c||'TEXTAREA'==_0x5c6e1c))if(_0x5c6e1c='keydown'==_0x3e85c6['type']?_0x3e85c6['keyCode']:0x2==_0x3e85c6['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x3e85c6['type']||'mousedown'==_0x3e85c6['type'])&&this['mousemove'](_0x3e85c6),_0x5c6e1c=this['bindings'][_0x5c6e1c])this['actions'][_0x5c6e1c]=!0x0,this['locks'][_0x5c6e1c]||(this['presses'][_0x5c6e1c]=!0x0,this['locks'][_0x5c6e1c]=!0x0),_0x3e85c6['stopPropagation'](),_0x3e85c6['preventDefault']();

},'keyup':function(_0x21a6c3){
var _0x44c644=_0x21a6c3['target']['tagName'];
if(!('INPUT'==_0x44c644||'TEXTAREA'==_0x44c644))if(_0x44c644=this['bindings']['keyup'==_0x21a6c3['type']?_0x21a6c3['keyCode']:0x2==_0x21a6c3['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x44c644]=!0x0,_0x21a6c3['stopPropagation'](),_0x21a6c3['preventDefault']();

},'devicemotion':function(_0x115ced){
this['accel']=_0x115ced['accelerationIncludingGravity'];

},'bind':function(_0x3e6ee5,_0xfff88c){
0x0>_0x3e6ee5?this['initMouse']():0x0<_0x3e6ee5&&this['initKeyboard']();
this['bindings'][_0x3e6ee5]=_0xfff88c;

},'bindTouch':function(_0x334702,_0x2024d1){
var _0x234a5d=ig['$'](_0x334702),_0x259c75=this;
_0x234a5d['addEventListener']('touchstart',function(_0x44813b){
_0x259c75['touchStart'](_0x44813b,_0x2024d1);

},!0x1);
_0x234a5d['addEventListener']('touchend',function(_0x4c78dc){
_0x259c75['touchEnd'](_0x4c78dc,_0x2024d1);

},!0x1);
_0x234a5d['addEventListener']('MSPointerDown',function(_0x27ef51){
_0x259c75['touchStart'](_0x27ef51,_0x2024d1);

},!0x1);
_0x234a5d['addEventListener']('MSPointerUp',function(_0xe6037){
_0x259c75['touchEnd'](_0xe6037,_0x2024d1);

},!0x1);

},'unbind':function(_0x24ac41){
this['delayedKeyup'][this['bindings'][_0x24ac41]]=!0x0;
this['bindings'][_0x24ac41]=null;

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

},'state':function(_0x5ddfe0){
return this['actions'][_0x5ddfe0];

},'pressed':function(_0x349e28){
return this['presses'][_0x349e28];

},'released':function(_0x4b5761){
return!!this['delayedKeyup'][_0x4b5761];

},'clearPressed':function(){
for(var _0x5229f3 in this['delayedKeyup'])this['actions'][_0x5229f3]=!0x1,this['locks'][_0x5229f3]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x55778e,_0x247fc3){
this['actions'][_0x247fc3]=!0x0;
this['presses'][_0x247fc3]=!0x0;
_0x55778e['stopPropagation']();
_0x55778e['preventDefault']();
return!0x1;

},'touchEnd':function(_0x2ab760,_0x1f5191){
this['delayedKeyup'][_0x1f5191]=!0x0;
_0x2ab760['stopPropagation']();
_0x2ab760['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x291a91,_0x58afb8,_0xf4356e,_0x530dc5,_0x1c4050,_0xc60e71,_0x443532){
ig['system']=new ig['System'](_0x291a91,_0xf4356e,_0x530dc5,_0x1c4050,_0xc60e71||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
new(_0x443532||ig['Loader'])(_0x58afb8,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x3e3be7,_0x4ba6f4,_0x49d972){
this['width']=_0x4ba6f4;
this['height']=_0x49d972;
this['image']=new ig['Image'](_0x3e3be7);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x20b519,_0x30c3ed,_0x5390e3,_0x5068d6){
this['sheet']=_0x20b519;
this['pivot']={
'x':_0x20b519['width']/0x2,'y':_0x20b519['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x30c3ed;
this['sequence']=_0x5390e3;
this['stop']=!!_0x5068d6;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x35a111){
this['timer']['set'](this['frameTime']*-_0x35a111-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x527da2=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x527da2/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x527da2%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x186af8,_0x319bdd){
var _0x296f71=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x186af8>ig['system']['width']||_0x319bdd>ig['system']['height']||(0x0>_0x186af8+_0x296f71||0x0>_0x319bdd+_0x296f71)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x186af8,_0x319bdd,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x186af8+this['pivot']['x']),ig['system']['getDrawPos'](_0x319bdd+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x1be9cf,_0x1494cc,_0x24829e){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x1be9cf;
this['pos']['y']=this['last']['y']=_0x1494cc;
ig['merge'](this,_0x24829e);

},'reset':function(_0x2a1c28,_0x243591,_0x43ba00){
var _0xe7a087=this['constructor']['prototype'];
this['pos']['x']=_0x2a1c28;
this['pos']['y']=_0x243591;
this['last']['x']=_0x2a1c28;
this['last']['y']=_0x243591;
this['vel']['x']=_0xe7a087['vel']['x'];
this['vel']['y']=_0xe7a087['vel']['y'];
this['accel']['x']=_0xe7a087['accel']['x'];
this['accel']['y']=_0xe7a087['accel']['y'];
this['health']=_0xe7a087['health'];
this['_killed']=_0xe7a087['_killed'];
this['standing']=_0xe7a087['standing'];
this['type']=_0xe7a087['type'];
this['checkAgainst']=_0xe7a087['checkAgainst'];
this['collides']=_0xe7a087['collides'];
ig['merge'](this,_0x43ba00);

},'addAnim':function(_0x3c4dd7,_0x5a45bd,_0x4ac334,_0x5668fb){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x3c4dd7+'\x20to.';
_0x5a45bd=new ig['Animation'](this['animSheet'],_0x5a45bd,_0x4ac334,_0x5668fb);
this['anims'][_0x3c4dd7]=_0x5a45bd;
this['currentAnim']||(this['currentAnim']=_0x5a45bd);
return _0x5a45bd;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0xbabed8=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0xbabed8);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x2de661,_0x4313a3,_0x5a9ce8,_0x2ff5ea){
return _0x4313a3?(_0x2de661+_0x4313a3*ig['system']['tick'])['limit'](-_0x2ff5ea,_0x2ff5ea):_0x5a9ce8?(_0x4313a3=_0x5a9ce8*ig['system']['tick'],0x0<_0x2de661-_0x4313a3?_0x2de661-_0x4313a3:0x0>_0x2de661+_0x4313a3?_0x2de661+_0x4313a3:0x0):_0x2de661['limit'](-_0x2ff5ea,_0x2ff5ea);

},'handleMovementTrace':function(_0x592f84){
this['standing']=!0x1;
_0x592f84['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x592f84['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x592f84['collision']['slope']){
var _0x45d61b=_0x592f84['collision']['slope'];
if(0x0<this['bounciness']){
var _0xa1d403=this['vel']['x']*_0x45d61b['nx']+this['vel']['y']*_0x45d61b['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x45d61b['nx']*_0xa1d403)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x45d61b['ny']*_0xa1d403)*this['bounciness'];

}else _0xa1d403=(this['vel']['x']*_0x45d61b['x']+this['vel']['y']*_0x45d61b['y'])/(_0x45d61b['x']*_0x45d61b['x']+_0x45d61b['y']*_0x45d61b['y']),this['vel']['x']=_0x45d61b['x']*_0xa1d403,this['vel']['y']=_0x45d61b['y']*_0xa1d403,_0x45d61b=Math['atan2'](_0x45d61b['x'],_0x45d61b['y']),_0x45d61b>this['slopeStanding']['min']&&_0x45d61b<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x592f84['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0xf64aec){
this['health']-=_0xf64aec;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x19b6b4){
return!(this['pos']['x']>=_0x19b6b4['pos']['x']+_0x19b6b4['size']['x']||this['pos']['x']+this['size']['x']<=_0x19b6b4['pos']['x']||this['pos']['y']>=_0x19b6b4['pos']['y']+_0x19b6b4['size']['y']||this['pos']['y']+this['size']['y']<=_0x19b6b4['pos']['y']);

},'distanceTo':function(_0x265373){
var _0x46817a=this['pos']['x']+this['size']['x']/0x2-(_0x265373['pos']['x']+_0x265373['size']['x']/0x2);
_0x265373=this['pos']['y']+this['size']['y']/0x2-(_0x265373['pos']['y']+_0x265373['size']['y']/0x2);
return Math['sqrt'](_0x46817a*_0x46817a+_0x265373*_0x265373);

},'angleTo':function(_0xb0d45c){
return Math['atan2'](_0xb0d45c['pos']['y']+_0xb0d45c['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0xb0d45c['pos']['x']+_0xb0d45c['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x51e047,_0x1b88d4){
_0x51e047['checkAgainst']&_0x1b88d4['type']&&_0x51e047['check'](_0x1b88d4);
_0x1b88d4['checkAgainst']&_0x51e047['type']&&_0x1b88d4['check'](_0x51e047);
_0x51e047['collides']&&_0x1b88d4['collides']&&_0x51e047['collides']+_0x1b88d4['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x51e047,_0x1b88d4);

};
ig['Entity']['solveCollision']=function(_0x32957e,_0x406466){
var _0x4bd8be=null;
if(_0x32957e['collides']==ig['Entity']['COLLIDES']['LITE']||_0x406466['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4bd8be=_0x32957e;
else if(_0x406466['collides']==ig['Entity']['COLLIDES']['LITE']||_0x32957e['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4bd8be=_0x406466;
_0x32957e['last']['x']+_0x32957e['size']['x']>_0x406466['last']['x']&&_0x32957e['last']['x']<_0x406466['last']['x']+_0x406466['size']['x']?(_0x32957e['last']['y']<_0x406466['last']['y']?ig['Entity']['seperateOnYAxis'](_0x32957e,_0x406466,_0x4bd8be):ig['Entity']['seperateOnYAxis'](_0x406466,_0x32957e,_0x4bd8be),_0x32957e['collideWith'](_0x406466,'y'),_0x406466['collideWith'](_0x32957e,'y')):_0x32957e['last']['y']+_0x32957e['size']['y']>_0x406466['last']['y']&&_0x32957e['last']['y']<_0x406466['last']['y']+_0x406466['size']['y']&&(_0x32957e['last']['x']<_0x406466['last']['x']?ig['Entity']['seperateOnXAxis'](_0x32957e,_0x406466,_0x4bd8be):ig['Entity']['seperateOnXAxis'](_0x406466,_0x32957e,_0x4bd8be),_0x32957e['collideWith'](_0x406466,'x'),_0x406466['collideWith'](_0x32957e,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x1802e3,_0x2d637b,_0x1f0876){
var _0x523244=_0x1802e3['pos']['x']+_0x1802e3['size']['x']-_0x2d637b['pos']['x'];
_0x1f0876?(_0x1f0876['vel']['x']=-_0x1f0876['vel']['x']*_0x1f0876['bounciness']+(_0x1802e3===_0x1f0876?_0x2d637b:_0x1802e3)['vel']['x'],_0x2d637b=ig['game']['collisionMap']['trace'](_0x1f0876['pos']['x'],_0x1f0876['pos']['y'],_0x1f0876==_0x1802e3?-_0x523244:_0x523244,0x0,_0x1f0876['size']['x'],_0x1f0876['size']['y']),_0x1f0876['pos']['x']=_0x2d637b['pos']['x']):(_0x1f0876=(_0x1802e3['vel']['x']-_0x2d637b['vel']['x'])/0x2,_0x1802e3['vel']['x']=-_0x1f0876,_0x2d637b['vel']['x']=_0x1f0876,_0x1f0876=ig['game']['collisionMap']['trace'](_0x1802e3['pos']['x'],_0x1802e3['pos']['y'],-_0x523244/0x2,0x0,_0x1802e3['size']['x'],_0x1802e3['size']['y']),_0x1802e3['pos']['x']=Math['floor'](_0x1f0876['pos']['x']),_0x1802e3=ig['game']['collisionMap']['trace'](_0x2d637b['pos']['x'],_0x2d637b['pos']['y'],_0x523244/0x2,0x0,_0x2d637b['size']['x'],_0x2d637b['size']['y']),_0x2d637b['pos']['x']=Math['ceil'](_0x1802e3['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x57fb10,_0x58baf5,_0x4dfb13){
var _0x239129=_0x57fb10['pos']['y']+_0x57fb10['size']['y']-_0x58baf5['pos']['y'];
if(_0x4dfb13){
_0x58baf5=_0x57fb10===_0x4dfb13?_0x58baf5:_0x57fb10;
_0x4dfb13['vel']['y']=-_0x4dfb13['vel']['y']*_0x4dfb13['bounciness']+_0x58baf5['vel']['y'];
var _0xa32e5e=0x0;
_0x4dfb13==_0x57fb10&&Math['abs'](_0x4dfb13['vel']['y']-_0x58baf5['vel']['y'])<_0x4dfb13['minBounceVelocity']&&(_0x4dfb13['standing']=!0x0,_0xa32e5e=_0x58baf5['vel']['x']*ig['system']['tick']);
_0x57fb10=ig['game']['collisionMap']['trace'](_0x4dfb13['pos']['x'],_0x4dfb13['pos']['y'],_0xa32e5e,_0x4dfb13==_0x57fb10?-_0x239129:_0x239129,_0x4dfb13['size']['x'],_0x4dfb13['size']['y']);
_0x4dfb13['pos']['y']=_0x57fb10['pos']['y'];
_0x4dfb13['pos']['x']=_0x57fb10['pos']['x'];

}else ig['game']['gravity']&&(_0x58baf5['standing']||0x0<_0x57fb10['vel']['y'])?(_0x4dfb13=ig['game']['collisionMap']['trace'](_0x57fb10['pos']['x'],_0x57fb10['pos']['y'],0x0,-(_0x57fb10['pos']['y']+_0x57fb10['size']['y']-_0x58baf5['pos']['y']),_0x57fb10['size']['x'],_0x57fb10['size']['y']),_0x57fb10['pos']['y']=_0x4dfb13['pos']['y'],0x0<_0x57fb10['bounciness']&&_0x57fb10['vel']['y']>_0x57fb10['minBounceVelocity']?_0x57fb10['vel']['y']*=-_0x57fb10['bounciness']:(_0x57fb10['standing']=!0x0,_0x57fb10['vel']['y']=0x0)):(_0x4dfb13=(_0x57fb10['vel']['y']-_0x58baf5['vel']['y'])/0x2,_0x57fb10['vel']['y']=-_0x4dfb13,_0x58baf5['vel']['y']=_0x4dfb13,_0xa32e5e=_0x58baf5['vel']['x']*ig['system']['tick'],_0x4dfb13=ig['game']['collisionMap']['trace'](_0x57fb10['pos']['x'],_0x57fb10['pos']['y'],_0xa32e5e,-_0x239129/0x2,_0x57fb10['size']['x'],_0x57fb10['size']['y']),_0x57fb10['pos']['y']=_0x4dfb13['pos']['y'],_0x57fb10=ig['game']['collisionMap']['trace'](_0x58baf5['pos']['x'],_0x58baf5['pos']['y'],0x0,_0x239129/0x2,_0x58baf5['size']['x'],_0x58baf5['size']['y']),_0x58baf5['pos']['y']=_0x57fb10['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x11071d,_0x31b595){
this['tilesize']=_0x11071d;
this['data']=_0x31b595;
this['height']=_0x31b595['length'];
this['width']=_0x31b595[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x1906e4,_0x2528a5){
var _0x261e67=Math['floor'](_0x1906e4/this['tilesize']),_0x1df987=Math['floor'](_0x2528a5/this['tilesize']);
return 0x0<=_0x261e67&&_0x261e67<this['width']&&0x0<=_0x1df987&&_0x1df987<this['height']?this['data'][_0x1df987][_0x261e67]:0x0;

},'setTile':function(_0x5cfae1,_0x5c02d4,_0x1602f2){
_0x5cfae1=Math['floor'](_0x5cfae1/this['tilesize']);
_0x5c02d4=Math['floor'](_0x5c02d4/this['tilesize']);
0x0<=_0x5cfae1&&_0x5cfae1<this['width']&&0x0<=_0x5c02d4&&_0x5c02d4<this['height']&&(this['data'][_0x5c02d4][_0x5cfae1]=_0x1602f2);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x30a9db,_0x1d2feb,_0x1adb51){
this['parent'](_0x30a9db,_0x1d2feb);
this['tiledef']=_0x1adb51||ig['CollisionMap']['defaultTileDef'];
for(var _0x4fb1e1 in this['tiledef'])_0x4fb1e1|0x0>this['lastSlope']&&(this['lastSlope']=_0x4fb1e1|0x0);

},'trace':function(_0x290de5,_0x1fecd7,_0x44a70d,_0x55ab34,_0x5ab13a,_0x34fc55){
var _0x5c1c65={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x290de5,'y':_0x1fecd7
},'tile':{
'x':0x0,'y':0x0
}
},_0x4b2eea=Math['ceil'](Math['max'](Math['abs'](_0x44a70d),Math['abs'](_0x55ab34))/this['tilesize']);
if(0x1<_0x4b2eea)for(var _0x3df89c=_0x44a70d/_0x4b2eea,_0x300824=_0x55ab34/_0x4b2eea,_0x39acf5=0x0;
_0x39acf5<_0x4b2eea&&(_0x3df89c||_0x300824)&&!(this['_traceStep'](_0x5c1c65,_0x290de5,_0x1fecd7,_0x3df89c,_0x300824,_0x5ab13a,_0x34fc55,_0x44a70d,_0x55ab34,_0x39acf5),_0x290de5=_0x5c1c65['pos']['x'],_0x1fecd7=_0x5c1c65['pos']['y'],_0x5c1c65['collision']['x']&&(_0x44a70d=_0x3df89c=0x0),_0x5c1c65['collision']['y']&&(_0x55ab34=_0x300824=0x0),_0x5c1c65['collision']['slope']);
_0x39acf5++);
else this['_traceStep'](_0x5c1c65,_0x290de5,_0x1fecd7,_0x44a70d,_0x55ab34,_0x5ab13a,_0x34fc55,_0x44a70d,_0x55ab34,0x0);
return _0x5c1c65;

},'_traceStep':function(_0x1c756f,_0x2b17f6,_0x1c03fb,_0x5d6957,_0x1e9202,_0x56fd79,_0x5ea75d,_0x5ec43b,_0x58f997,_0x5c944b){
_0x1c756f['pos']['x']+=_0x5d6957;
_0x1c756f['pos']['y']+=_0x1e9202;
var _0x4327a4=0x0;
if(_0x5d6957){
var _0x18b2e8=0x0<_0x5d6957?_0x56fd79:0x0,_0x3e8c7c=0x0>_0x5d6957?this['tilesize']:0x0,_0x4327a4=Math['max'](Math['floor'](_0x1c03fb/this['tilesize']),0x0),_0x43e398=Math['min'](Math['ceil']((_0x1c03fb+_0x5ea75d)/this['tilesize']),this['height']);
_0x5d6957=Math['floor']((_0x1c756f['pos']['x']+_0x18b2e8)/this['tilesize']);
var _0x40f176=Math['floor']((_0x2b17f6+_0x18b2e8)/this['tilesize']);
if(0x0<_0x5c944b||_0x5d6957==_0x40f176||0x0>_0x40f176||_0x40f176>=this['width'])_0x40f176=-0x1;
if(0x0<=_0x5d6957&&_0x5d6957<this['width'])for(var _0x44d77e=_0x4327a4;
_0x44d77e<_0x43e398&&!(-0x1!=_0x40f176&&(_0x4327a4=this['data'][_0x44d77e][_0x40f176],0x1<_0x4327a4&&_0x4327a4<=this['lastSlope']&&this['_checkTileDef'](_0x1c756f,_0x4327a4,_0x2b17f6,_0x1c03fb,_0x5ec43b,_0x58f997,_0x56fd79,_0x5ea75d,_0x40f176,_0x44d77e)));
_0x44d77e++)if(_0x4327a4=this['data'][_0x44d77e][_0x5d6957],0x1==_0x4327a4||_0x4327a4>this['lastSlope']||0x1<_0x4327a4&&this['_checkTileDef'](_0x1c756f,_0x4327a4,_0x2b17f6,_0x1c03fb,_0x5ec43b,_0x58f997,_0x56fd79,_0x5ea75d,_0x5d6957,_0x44d77e)){
if(0x1<_0x4327a4&&_0x4327a4<=this['lastSlope']&&_0x1c756f['collision']['slope'])break;
_0x1c756f['collision']['x']=!0x0;
_0x1c756f['tile']['x']=_0x4327a4;
_0x2b17f6=_0x1c756f['pos']['x']=_0x5d6957*this['tilesize']-_0x18b2e8+_0x3e8c7c;
_0x5ec43b=0x0;
break;

}
}if(_0x1e9202){
_0x18b2e8=0x0<_0x1e9202?_0x5ea75d:0x0;
_0x1e9202=0x0>_0x1e9202?this['tilesize']:0x0;
_0x4327a4=Math['max'](Math['floor'](_0x1c756f['pos']['x']/this['tilesize']),0x0);
_0x3e8c7c=Math['min'](Math['ceil']((_0x1c756f['pos']['x']+_0x56fd79)/this['tilesize']),this['width']);
_0x44d77e=Math['floor']((_0x1c756f['pos']['y']+_0x18b2e8)/this['tilesize']);
_0x43e398=Math['floor']((_0x1c03fb+_0x18b2e8)/this['tilesize']);
if(0x0<_0x5c944b||_0x44d77e==_0x43e398||0x0>_0x43e398||_0x43e398>=this['height'])_0x43e398=-0x1;
if(0x0<=_0x44d77e&&_0x44d77e<this['height'])for(_0x5d6957=_0x4327a4;
_0x5d6957<_0x3e8c7c&&!(-0x1!=_0x43e398&&(_0x4327a4=this['data'][_0x43e398][_0x5d6957],0x1<_0x4327a4&&_0x4327a4<=this['lastSlope']&&this['_checkTileDef'](_0x1c756f,_0x4327a4,_0x2b17f6,_0x1c03fb,_0x5ec43b,_0x58f997,_0x56fd79,_0x5ea75d,_0x5d6957,_0x43e398)));
_0x5d6957++)if(_0x4327a4=this['data'][_0x44d77e][_0x5d6957],0x1==_0x4327a4||_0x4327a4>this['lastSlope']||0x1<_0x4327a4&&this['_checkTileDef'](_0x1c756f,_0x4327a4,_0x2b17f6,_0x1c03fb,_0x5ec43b,_0x58f997,_0x56fd79,_0x5ea75d,_0x5d6957,_0x44d77e)){
if(0x1<_0x4327a4&&_0x4327a4<=this['lastSlope']&&_0x1c756f['collision']['slope'])break;
_0x1c756f['collision']['y']=!0x0;
_0x1c756f['tile']['y']=_0x4327a4;
_0x1c756f['pos']['y']=_0x44d77e*this['tilesize']-_0x18b2e8+_0x1e9202;
break;

}
}
},'_checkTileDef':function(_0x374efc,_0x25015a,_0x4ba31d,_0x593c5c,_0x3ec545,_0x29d898,_0x4c3835,_0x790a17,_0x12c81f,_0x43ea45){
var _0x5efc1b=this['tiledef'][_0x25015a];
if(!_0x5efc1b)return!0x1;
_0x25015a=(_0x5efc1b[0x2]-_0x5efc1b[0x0])*this['tilesize'];
var _0x1c0536=(_0x5efc1b[0x3]-_0x5efc1b[0x1])*this['tilesize'],_0xd14872=_0x5efc1b[0x4];
_0x4c3835=_0x4ba31d+_0x3ec545+(0x0>_0x1c0536?_0x4c3835:0x0)-(_0x12c81f+_0x5efc1b[0x0])*this['tilesize'];
_0x790a17=_0x593c5c+_0x29d898+(0x0<_0x25015a?_0x790a17:0x0)-(_0x43ea45+_0x5efc1b[0x1])*this['tilesize'];
if(0x0<_0x25015a*_0x790a17-_0x1c0536*_0x4c3835){
if(0x0>_0x3ec545*-_0x1c0536+_0x29d898*_0x25015a)return _0xd14872;
_0x12c81f=Math['sqrt'](_0x25015a*_0x25015a+_0x1c0536*_0x1c0536);
_0x43ea45=_0x1c0536/_0x12c81f;
_0x12c81f=-_0x25015a/_0x12c81f;
var _0x5883bc=_0x4c3835*_0x43ea45+_0x790a17*_0x12c81f,_0x5efc1b=_0x43ea45*_0x5883bc,_0x5883bc=_0x12c81f*_0x5883bc;
if(_0x5efc1b*_0x5efc1b+_0x5883bc*_0x5883bc>=_0x3ec545*_0x3ec545+_0x29d898*_0x29d898)return _0xd14872||0.5>_0x25015a*(_0x790a17-_0x29d898)-_0x1c0536*(_0x4c3835-_0x3ec545);
_0x374efc['pos']['x']=_0x4ba31d+_0x3ec545-_0x5efc1b;
_0x374efc['pos']['y']=_0x593c5c+_0x29d898-_0x5883bc;
_0x374efc['collision']['slope']={
'x':_0x25015a,'y':_0x1c0536,'nx':_0x43ea45,'ny':_0x12c81f
};
return!0x0;

}return!0x1;

}
});
var _0x5b9f91=0x1/0x3,_0x5a60e1=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x5a60e1,!0x0],6:[0x0,_0x5a60e1,0x1,_0x5b9f91,!0x0],7:[0x0,_0x5b9f91,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x5a60e1,0x1,0x1,0x0,!0x0],43:[_0x5b9f91,0x1,_0x5a60e1,0x0,!0x0],54:[0x0,0x1,_0x5b9f91,0x0,!0x0],27:[0x0,0x0,0x1,_0x5b9f91,!0x0],28:[0x0,_0x5b9f91,0x1,_0x5a60e1,!0x0],29:[0x0,_0x5a60e1,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x5b9f91,0x1,!0x0],44:[_0x5b9f91,0x0,_0x5a60e1,0x1,!0x0],55:[_0x5a60e1,0x0,0x1,0x1,!0x0],16:[0x1,_0x5b9f91,0x0,0x0,!0x0],17:[0x1,_0x5a60e1,0x0,_0x5b9f91,!0x0],18:[0x1,0x1,0x0,_0x5a60e1,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x5b9f91,0x1,0x0,0x0,!0x0],41:[_0x5a60e1,0x1,_0x5b9f91,0x0,!0x0],52:[0x1,0x1,_0x5a60e1,0x0,!0x0],38:[0x1,_0x5a60e1,0x0,0x1,!0x0],39:[0x1,_0x5b9f91,0x0,_0x5a60e1,!0x0],40:[0x1,0x0,0x0,_0x5b9f91,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x5a60e1,0x1,!0x0],42:[_0x5a60e1,0x0,_0x5b9f91,0x1,!0x0],53:[_0x5b9f91,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x2a7922,_0x21b97b,_0x270af1,_0x4fd0a2){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x2a7922+_0x270af1,'y':_0x21b97b+_0x4fd0a2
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

},'init':function(_0x459b5f,_0x9473e9,_0x501602){
this['parent'](_0x459b5f,_0x9473e9);
this['setTileset'](_0x501602);

},'setTileset':function(_0x24bd6d){
this['tilesetName']=_0x24bd6d instanceof ig['Image']?_0x24bd6d['path']:_0x24bd6d;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x2bb5b6,_0x2a4ef5){
this['scroll']['x']=_0x2bb5b6/this['distance'];
this['scroll']['y']=_0x2a4ef5/this['distance'];

},'preRenderMapToChunks':function(){
var _0x1b632f=this['width']*this['tilesize']*ig['system']['scale'],_0x1b3d75=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x1b632f,_0x1b3d75),this['chunkSize']);
var _0x44c73b=Math['ceil'](_0x1b632f/this['chunkSize']),_0x18e406=Math['ceil'](_0x1b3d75/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x352a44=0x0;
_0x352a44<_0x18e406;
_0x352a44++){
this['preRenderedChunks'][_0x352a44]=[];
for(var _0x28cfb5=0x0;
_0x28cfb5<_0x44c73b;
_0x28cfb5++)this['preRenderedChunks'][_0x352a44][_0x28cfb5]=this['preRenderChunk'](_0x28cfb5,_0x352a44,_0x28cfb5==_0x44c73b-0x1?_0x1b632f-_0x28cfb5*this['chunkSize']:this['chunkSize'],_0x352a44==_0x18e406-0x1?_0x1b3d75-_0x352a44*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x3b744b,_0x12a7f0,_0x382c05,_0x300f93){
var _0x42e146=_0x382c05/this['tilesize']/ ig['system']['scale']+0x1,_0x2b7113=_0x300f93/this['tilesize']/ ig['system']['scale']+0x1,_0xc30992=_0x3b744b*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x34c2b9=_0x12a7f0*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x3b744b=Math['floor'](_0x3b744b*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x12a7f0=Math['floor'](_0x12a7f0*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x4130e3=ig['$new']('canvas');
_0x4130e3['width']=_0x382c05;
_0x4130e3['height']=_0x300f93;
_0x4130e3['retinaResolutionEnabled']=!0x1;
_0x300f93=_0x4130e3['getContext']('2d');
ig['System']['scaleMode'](_0x4130e3,_0x300f93);
_0x382c05=ig['system']['context'];
ig['system']['context']=_0x300f93;
for(_0x300f93=0x0;
_0x300f93<_0x42e146;
_0x300f93++)for(var _0x198085=0x0;
_0x198085<_0x2b7113;
_0x198085++)if(_0x300f93+_0x3b744b<this['width']&&_0x198085+_0x12a7f0<this['height']){
var _0x529efe=this['data'][_0x198085+_0x12a7f0][_0x300f93+_0x3b744b];
_0x529efe&&this['tiles']['drawTile'](_0x300f93*this['tilesize']-_0xc30992,_0x198085*this['tilesize']-_0x34c2b9,_0x529efe-0x1,this['tilesize']);

}ig['system']['context']=_0x382c05;
return _0x4130e3;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x4ce2fb=ig['system']['getDrawPos'](this['scroll']['x']),_0x4d8c59=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x11abdc=this['width']*this['tilesize']*ig['system']['scale'],_0x4ce2fb=(_0x4ce2fb%_0x11abdc+_0x11abdc)%_0x11abdc,_0x11abdc=this['height']*this['tilesize']*ig['system']['scale'],_0x4d8c59=(_0x4d8c59%_0x11abdc+_0x11abdc)%_0x11abdc;
var _0x11abdc=Math['max'](Math['floor'](_0x4ce2fb/this['chunkSize']),0x0),_0x574d3d=Math['max'](Math['floor'](_0x4d8c59/this['chunkSize']),0x0),_0x538b18=Math['ceil']((_0x4ce2fb+ig['system']['realWidth'])/this['chunkSize']),_0x3a4ed1=Math['ceil']((_0x4d8c59+ig['system']['realHeight'])/this['chunkSize']),_0x1378aa=this['preRenderedChunks'][0x0]['length'],_0x3ea811=this['preRenderedChunks']['length'];
this['repeat']||(_0x538b18=Math['min'](_0x538b18,_0x1378aa),_0x3a4ed1=Math['min'](_0x3a4ed1,_0x3ea811));
for(var _0x5536b2=0x0;
_0x574d3d<_0x3a4ed1;
_0x574d3d++){
for(var _0x17b868=0x0,_0x376e72=_0x11abdc;
_0x376e72<_0x538b18;
_0x376e72++){
var _0x131a38=this['preRenderedChunks'][_0x574d3d%_0x3ea811][_0x376e72%_0x1378aa],_0x101cb9=-_0x4ce2fb+_0x376e72*this['chunkSize']-_0x17b868,_0x2b0873=-_0x4d8c59+_0x574d3d*this['chunkSize']-_0x5536b2;
ig['system']['context']['drawImage'](_0x131a38,_0x101cb9,_0x2b0873);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x101cb9,_0x2b0873,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x131a38['width']<this['chunkSize']&&_0x101cb9+_0x131a38['width']<ig['system']['realWidth']&&(_0x17b868+=this['chunkSize']-_0x131a38['width'],_0x538b18++);

}this['repeat']&&_0x131a38['height']<this['chunkSize']&&_0x2b0873+_0x131a38['height']<ig['system']['realHeight']&&(_0x5536b2+=this['chunkSize']-_0x131a38['height'],_0x3a4ed1++);

}
},'drawTiled':function(){
for(var _0x2d8781=0x0,_0x2e230a=null,_0x4b8cb4=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x3c9560=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x4801ae=this['scroll']['x']%this['tilesize'],_0x50af8e=this['scroll']['y']%this['tilesize'],_0x791133=-_0x4801ae-this['tilesize'],_0x4801ae=ig['system']['width']+this['tilesize']-_0x4801ae,_0x4d51d6=ig['system']['height']+this['tilesize']-_0x50af8e,_0x527afb=-0x1,_0x50af8e=-_0x50af8e-this['tilesize'];
_0x50af8e<_0x4d51d6;
_0x527afb++,_0x50af8e+=this['tilesize']){
var _0x2ea725=_0x527afb+_0x3c9560;
if(_0x2ea725>=this['height']||0x0>_0x2ea725){
if(!this['repeat'])continue;
_0x2ea725=(_0x2ea725%this['height']+this['height'])%this['height'];

}for(var _0x5484d9=-0x1,_0x5e5b29=_0x791133;
_0x5e5b29<_0x4801ae;
_0x5484d9++,_0x5e5b29+=this['tilesize']){
_0x2d8781=_0x5484d9+_0x4b8cb4;
if(_0x2d8781>=this['width']||0x0>_0x2d8781){
if(!this['repeat'])continue;
_0x2d8781=(_0x2d8781%this['width']+this['width'])%this['width'];

}if(_0x2d8781=this['data'][_0x2ea725][_0x2d8781])(_0x2e230a=this['anims'][_0x2d8781-0x1])?_0x2e230a['draw'](_0x5e5b29,_0x50af8e):this['tiles']['drawTile'](_0x5e5b29,_0x50af8e,_0x2d8781-0x1,this['tilesize']);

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

},'loadLevel':function(_0x572300){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x5c4f5e=0x0;
_0x5c4f5e<_0x572300['entities']['length'];
_0x5c4f5e++){
var _0x27e4ce=_0x572300['entities'][_0x5c4f5e];
this['spawnEntity'](_0x27e4ce['type'],_0x27e4ce['x'],_0x27e4ce['y'],_0x27e4ce['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x5c4f5e=0x0;
_0x5c4f5e<_0x572300['layer']['length'];
_0x5c4f5e++)if(_0x27e4ce=_0x572300['layer'][_0x5c4f5e],'collision'==_0x27e4ce['name'])this['collisionMap']=new ig['CollisionMap'](_0x27e4ce['tilesize'],_0x27e4ce['data']);
else{
var _0x1e17a4=new ig['BackgroundMap'](_0x27e4ce['tilesize'],_0x27e4ce['data'],_0x27e4ce['tilesetName']);
_0x1e17a4['anims']=this['backgroundAnims'][_0x27e4ce['tilesetName']]||{

};
_0x1e17a4['repeat']=_0x27e4ce['repeat'];
_0x1e17a4['distance']=_0x27e4ce['distance'];
_0x1e17a4['foreground']=!!_0x27e4ce['foreground'];
_0x1e17a4['preRender']=!!_0x27e4ce['preRender'];
_0x1e17a4['name']=_0x27e4ce['name'];
this['backgroundMaps']['push'](_0x1e17a4);

}for(_0x5c4f5e=0x0;
_0x5c4f5e<this['entities']['length'];
_0x5c4f5e++)this['entities'][_0x5c4f5e]['ready']();

},'loadLevelDeferred':function(_0x5c6cbd){
this['_levelToLoad']=_0x5c6cbd;

},'getMapByName':function(_0x5ca25c){
if('collision'==_0x5ca25c)return this['collisionMap'];
for(var _0x187368=0x0;
_0x187368<this['backgroundMaps']['length'];
_0x187368++)if(this['backgroundMaps'][_0x187368]['name']==_0x5ca25c)return this['backgroundMaps'][_0x187368];
return null;

},'getEntityByName':function(_0x2c1aa8){
return this['namedEntities'][_0x2c1aa8];

},'getEntitiesByType':function(_0x183764){
_0x183764='string'===typeof _0x183764?ig['global'][_0x183764]:_0x183764;
for(var _0x496d7e=[],_0x31b3d0=0x0;
_0x31b3d0<this['entities']['length'];
_0x31b3d0++){
var _0x3cdd38=this['entities'][_0x31b3d0];
_0x3cdd38 instanceof _0x183764&&!_0x3cdd38['_killed']&&_0x496d7e['push'](_0x3cdd38);

}return _0x496d7e;

},'spawnEntity':function(_0x3ea478,_0x46fb4f,_0x40f2a3,_0x44504b){
var _0x30ea6e='string'===typeof _0x3ea478?ig['global'][_0x3ea478]:_0x3ea478;
if(!_0x30ea6e)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x3ea478;
_0x3ea478=new _0x30ea6e(_0x46fb4f,_0x40f2a3,_0x44504b||{

});
this['entities']['push'](_0x3ea478);
_0x3ea478['name']&&(this['namedEntities'][_0x3ea478['name']]=_0x3ea478);
return _0x3ea478;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x7ed518){
_0x7ed518['name']&&delete this['namedEntities'][_0x7ed518['name']];
_0x7ed518['_killed']=!0x0;
_0x7ed518['type']=ig['Entity']['TYPE']['NONE'];
_0x7ed518['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x7ed518['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x7ed518);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x4bcdf0=0x0;
_0x4bcdf0<this['_deferredKill']['length'];
_0x4bcdf0++)this['_deferredKill'][_0x4bcdf0]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x4bcdf0]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x562dae in this['backgroundAnims']){
var _0x4bcdf0=this['backgroundAnims'][_0x562dae],_0x24a399;
for(_0x24a399 in _0x4bcdf0)_0x4bcdf0[_0x24a399]['update']();

}
},'updateEntities':function(){
for(var _0x42bf89=0x0;
_0x42bf89<this['entities']['length'];
_0x42bf89++){
var _0x34f1b4=this['entities'][_0x42bf89];
_0x34f1b4['_killed']||_0x34f1b4['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x4f4726;
for(_0x4f4726=0x0;
_0x4f4726<this['backgroundMaps']['length'];
_0x4f4726++){
var _0x4bf289=this['backgroundMaps'][_0x4f4726];
if(_0x4bf289['foreground'])break;
_0x4bf289['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x4bf289['draw']();

}this['drawEntities']();
for(_0x4f4726;
_0x4f4726<this['backgroundMaps']['length'];
_0x4f4726++)_0x4bf289=this['backgroundMaps'][_0x4f4726],_0x4bf289['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x4bf289['draw']();

},'drawEntities':function(){
for(var _0x1b6587=0x0;
_0x1b6587<this['entities']['length'];
_0x1b6587++)this['entities'][_0x1b6587]['draw']();

},'checkEntities':function(){
for(var _0x15a3fd={

},_0x5b7bfd=0x0;
_0x5b7bfd<this['entities']['length'];
_0x5b7bfd++){
var _0x397db1=this['entities'][_0x5b7bfd];
if(!(_0x397db1['type']==ig['Entity']['TYPE']['NONE']&&_0x397db1['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x397db1['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x58ac80={

},_0x3e5223=Math['floor'](_0x397db1['pos']['y']/this['cellSize']),_0x1a2cce=Math['floor']((_0x397db1['pos']['x']+_0x397db1['size']['x'])/this['cellSize'])+0x1,_0x43024c=Math['floor']((_0x397db1['pos']['y']+_0x397db1['size']['y'])/this['cellSize'])+0x1,_0x4840f8=Math['floor'](_0x397db1['pos']['x']/this['cellSize']);
_0x4840f8<_0x1a2cce;
_0x4840f8++)for(var _0x6df00c=_0x3e5223;
_0x6df00c<_0x43024c;
_0x6df00c++)if(_0x15a3fd[_0x4840f8])if(_0x15a3fd[_0x4840f8][_0x6df00c]){
for(var _0x57aa4d=_0x15a3fd[_0x4840f8][_0x6df00c],_0x343188=0x0;
_0x343188<_0x57aa4d['length'];
_0x343188++)_0x397db1['touches'](_0x57aa4d[_0x343188])&&!_0x58ac80[_0x57aa4d[_0x343188]['id']]&&(_0x58ac80[_0x57aa4d[_0x343188]['id']]=!0x0,ig['Entity']['checkPair'](_0x397db1,_0x57aa4d[_0x343188]));
_0x57aa4d['push'](_0x397db1);

}else _0x15a3fd[_0x4840f8][_0x6df00c]=[_0x397db1];
else _0x15a3fd[_0x4840f8]={

},_0x15a3fd[_0x4840f8][_0x6df00c]=[_0x397db1];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x212698,_0x3c2d36){
return _0x212698['zIndex']-_0x3c2d36['zIndex'];

},'POS_X':function(_0x2975af,_0xa77ebb){
return _0x2975af['pos']['x']+_0x2975af['size']['x']-(_0xa77ebb['pos']['x']+_0xa77ebb['size']['x']);

},'POS_Y':function(_0x166484,_0x4e028a){
return _0x166484['pos']['y']+_0x166484['size']['y']-(_0x4e028a['pos']['y']+_0x4e028a['size']['y']);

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
'CRISP':function(_0x405c2a,_0x49f681){
_0x49f681['imageSmoothingEnabled']=_0x49f681['msImageSmoothingEnabled']=_0x49f681['mozImageSmoothingEnabled']=_0x49f681['oImageSmoothingEnabled']=!0x1;
_0x405c2a['style']['imageRendering']='-moz-crisp-edges';
_0x405c2a['style']['imageRendering']='-o-crisp-edges';
_0x405c2a['style']['imageRendering']='-webkit-optimize-contrast';
_0x405c2a['style']['imageRendering']='crisp-edges';
_0x405c2a['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x2cf4b3,_0x441e9c){
_0x441e9c['imageSmoothingEnabled']=_0x441e9c['msImageSmoothingEnabled']=_0x441e9c['mozImageSmoothingEnabled']=_0x441e9c['oImageSmoothingEnabled']=!0x0;
_0x2cf4b3['style']['imageRendering']='';
_0x2cf4b3['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x36ec13=!0x1;
try{
_0x36ec13=window['self']!==window['top'],!0x1===_0x36ec13&&(_0x36ec13=0x0<window['frames']['length']);

}catch(_0x19d9a5){
_0x36ec13=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x2485f6){
var _0x36c436=_0x2485f6['target']['tagName'];
if(!('INPUT'==_0x36c436||'TEXTAREA'==_0x36c436))if(_0x36c436='keydown'==_0x2485f6['type']?_0x2485f6['keyCode']:0x2==_0x2485f6['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x36ec13&&0x0>_0x36c436&&window['focus'](),('touchstart'==_0x2485f6['type']||'mousedown'==_0x2485f6['type'])&&this['mousemove'](_0x2485f6),_0x36c436=this['bindings'][_0x36c436])this['actions'][_0x36c436]=!0x0,this['locks'][_0x36c436]||(this['presses'][_0x36c436]=!0x0,this['locks'][_0x36c436]=!0x0),_0x2485f6['stopPropagation'](),_0x2485f6['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x45031d){
var _0x3200e6=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x253660={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x253660=ig['system']['canvas']['getBoundingClientRect']());
_0x45031d=_0x45031d['touches']?_0x45031d['touches'][0x0]:_0x45031d;
this['mouse']['x']=(_0x45031d['clientX']-_0x253660['left'])/_0x3200e6;
this['mouse']['y']=(_0x45031d['clientY']-_0x253660['top'])/_0x3200e6;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2b404f){

}
},'keyup':function(_0x554b69){
var _0x109af9=_0x554b69['target']['tagName'];
if(!('INPUT'==_0x109af9||'TEXTAREA'==_0x109af9))if(_0x109af9=this['bindings']['keyup'==_0x554b69['type']?_0x554b69['keyCode']:0x2==_0x554b69['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x109af9]=!0x0;
_0x554b69['stopPropagation']();
_0x554b69['preventDefault']();
ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3b64ba){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'museo','source':'media/fonts/museo'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x15e09a=document['createElement']('style');
_0x15e09a['type']='text/css';
for(var _0x16965d='',_0xb1cd=0x0;
_0xb1cd<this['fonts']['length'];
_0xb1cd++)var _0x25a80c=this['fonts'][_0xb1cd],_0x16965d=_0x16965d+('@font-face\x20{
font-family:\x20\x27'+_0x25a80c['name']+'\x27;
src:\x20url(\x27'+_0x25a80c['source']+'.eot\x27);
src:\x20url(\x27'+_0x25a80c['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x25a80c['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x25a80c['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x25a80c['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x25a80c['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x15e09a['appendChild'](document['createTextNode'](_0x16965d));
document['head']['appendChild'](_0x15e09a);

}
},'isValid':function(){
for(var _0x5cd544=0x0;
_0x5cd544<this['fonts']['length'];
_0x5cd544++)if(!this['_isValidName'](this['fonts'][_0x5cd544]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x163ca0){
return-0x1==_0x163ca0['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0xbde129,_0x136811){
this['onload']=_0xbde129;
this['onerror']=_0x136811;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x306ee0=[],_0x964ad4=0x0;
_0x964ad4<this['fontInfo']['fonts']['length'];
_0x964ad4++){
var _0x4375ec=new FontFaceObserver(this['fontInfo']['fonts'][_0x964ad4]['name']);
_0x306ee0['push'](_0x4375ec['load']());

}Promise['all'](_0x306ee0)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x4a9049,_0x35bb76,_0x39adae,_0x4c849f){
if(this['JQUERYAVAILABLE'])_0x4a9049['on'](_0x35bb76,_0x39adae);
else _0x4a9049['addEventListener'](_0x35bb76,_0x39adae,_0x4c849f);

},'create':function(_0x52fb04){
return this['JQUERYAVAILABLE']?$('<'+_0x52fb04+'>'):ig['$new'](_0x52fb04);

},'getElementByClass':function(_0x18239f){
return this['JQUERYAVAILABLE']?$('.'+_0x18239f):document['getElementsByClassName'](_0x18239f);

},'getElementById':function(_0x27cccb){
return this['JQUERYAVAILABLE']?0x0<$(_0x27cccb)['length']?$(_0x27cccb):null:ig['$'](_0x27cccb);

},'appendChild':function(_0x47f428,_0x4688b3){
this['JQUERYAVAILABLE']?_0x47f428['append'](_0x4688b3):_0x47f428['appendChild'](_0x4688b3);

},'appendToBody':function(_0xcaeef3){
this['JQUERYAVAILABLE']?$('body')['append'](_0xcaeef3):document['body']['appendChild'](_0xcaeef3);

},'resize':function(_0x339aa1,_0x44fd9a,_0x3a2ce2){
if(this['JQUERYAVAILABLE'])_0x339aa1['width'](_0x44fd9a['toFixed'](0x2)),_0x339aa1['height'](_0x3a2ce2['toFixed'](0x2));
else{
var _0x3a73f5=_0x339aa1['style']['visibility'];
_0x44fd9a='width:'+_0x44fd9a['toFixed'](0x2)+'px;
\x20height:'+_0x3a2ce2['toFixed'](0x2)+'px;
';
this['attr'](_0x339aa1,'style',_0x44fd9a);
_0x339aa1['style']['visibility']=_0x3a73f5;

}
},'resizeOffsetLeft':function(_0x5c8f90,_0xf9843f,_0x1523a7,_0x421159){
if(this['JQUERYAVAILABLE'])_0x5c8f90['width'](_0xf9843f['toFixed'](0x2)),_0x5c8f90['height'](_0x1523a7['toFixed'](0x2)),_0x5c8f90['css']('left',_0x421159);
else{
var _0x4d003e=_0x5c8f90['style']['visibility'];
_0xf9843f='width:'+_0xf9843f['toFixed'](0x2)+'px;
\x20height:'+_0x1523a7['toFixed'](0x2)+'px;
\x20left:\x20'+_0x421159['toFixed'](0x2)+'px;
';
this['attr'](_0x5c8f90,'style',_0xf9843f);
_0x5c8f90['style']['visibility']=_0x4d003e;

}
},'resizeOffset':function(_0x47c3a6,_0x8f357b,_0x18bcc0,_0x1f6fdf,_0x34f752){
if(this['JQUERYAVAILABLE'])_0x47c3a6['width'](_0x8f357b['toFixed'](0x2)),_0x47c3a6['height'](_0x18bcc0['toFixed'](0x2)),_0x47c3a6['css']('left',_0x1f6fdf),_0x47c3a6['css']('top',_0x34f752);
else{
var _0xb4b29c=_0x47c3a6['style']['visibility'];
_0x8f357b='width:'+_0x8f357b['toFixed'](0x2)+'px;
\x20height:'+_0x18bcc0['toFixed'](0x2)+'px;
\x20left:\x20'+_0x1f6fdf['toFixed'](0x2)+'px;
\x20top:\x20'+_0x34f752['toFixed'](0x2)+'px;
';
this['attr'](_0x47c3a6,'style',_0x8f357b);
_0x47c3a6['style']['visibility']=_0xb4b29c;

}
},'css':function(_0x4c5920,_0xb9414){
if(this['JQUERYAVAILABLE'])_0x4c5920['css'](_0xb9414);
else{
var _0x1278a0='',_0x4ebe0e;
for(_0x4ebe0e in _0xb9414)_0x1278a0+=_0x4ebe0e+':'+_0xb9414[_0x4ebe0e]+';
';
this['attr'](_0x4c5920,'style',_0x1278a0);

}
},'getOffsets':function(_0x2bff31){
return this['JQUERYAVAILABLE']?(_0x2bff31=_0x2bff31['offset'](),{
'left':_0x2bff31['left'],'top':_0x2bff31['top']
}):{
'left':_0x2bff31['offsetLeft'],'top':_0x2bff31['offsetTop']
};

},'attr':function(_0x29213b,_0x56c6e3,_0xbde979){
if('undefined'===typeof _0xbde979)return this['JQUERYAVAILABLE']?_0x29213b['attr'](_0x56c6e3):_0x29213b['getAttribute'](_0x56c6e3);
this['JQUERYAVAILABLE']?_0x29213b['attr'](_0x56c6e3,_0xbde979):_0x29213b['setAttribute'](_0x56c6e3,_0xbde979);

},'show':function(_0x5e9b3b){
_0x5e9b3b&&'undefined'!==typeof _0x5e9b3b&&(this['JQUERYAVAILABLE']?(_0x5e9b3b['show'](),_0x5e9b3b['css']('visibility','visible')):_0x5e9b3b&&(_0x5e9b3b['style']?_0x5e9b3b['style']['visibility']='visible':_0x5e9b3b[0x0]&&(_0x5e9b3b[0x0]['style']['visibility']='visible')));

},'hide':function(_0x26db32){
_0x26db32&&'undefined'!==typeof _0x26db32&&(this['JQUERYAVAILABLE']?(_0x26db32['hide'](),_0x26db32['css']('visibility','hidden')):_0x26db32&&(_0x26db32['style']?_0x26db32['style']['visibility']='hidden':_0x26db32[0x0]&&(_0x26db32[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x5559d3){
for(var _0x5807af=window['location']['search']['substring'](0x1)['split']('&'),_0x595aed=0x0;
_0x595aed<_0x5807af['length'];
_0x595aed++){
var _0x2012dc=_0x5807af[_0x595aed]['split']('=');
if(decodeURIComponent(_0x2012dc[0x0])==_0x5559d3)return decodeURIComponent(_0x2012dc[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x23166c=this['getQueryVariable']('device');
if(_0x23166c)switch(_0x23166c){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x25bd6b=this['getQueryVariable']('force-rotate');
if(_0x25bd6b)switch(_0x25bd6b){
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
Vector2=function(_0x2dac8e,_0x472884){
this['x']=_0x2dac8e||0x0;
this['y']=_0x472884||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x1dba7d){
typeof _0x1dba7d===this['valType']&&(this['y']=_0x1dba7d);
return this['y'];

},'col':function(_0xa4b0c1){
typeof _0xa4b0c1===this['valType']&&(this['x']=_0xa4b0c1);
return this['x'];

},'add':function(_0x48e379){
_0x48e379 instanceof Vector2?(this['x']+=_0x48e379['x'],this['y']+=_0x48e379['y']):(this['x']+=_0x48e379,this['y']+=_0x48e379);
return this;

},'sub':function(_0x3fafcb){
_0x3fafcb instanceof Vector2?(this['x']-=_0x3fafcb['x'],this['y']-=_0x3fafcb['y']):(this['x']-=_0x3fafcb,this['y']-=_0x3fafcb);
return this;

},'mul':function(_0x4aa3fd){
_0x4aa3fd instanceof Vector2?(this['x']*=_0x4aa3fd['x'],this['y']*=_0x4aa3fd['y']):(this['x']*=_0x4aa3fd,this['y']*=_0x4aa3fd);
return this;

},'div':function(_0xcfd174){
_0xcfd174 instanceof Vector2?(0x0!=_0xcfd174['x']&&(this['x']/=_0xcfd174['x']),0x0!=_0xcfd174['y']&&(this['y']/=_0xcfd174['y'])):0x0!=_0xcfd174&&(this['x']/=_0xcfd174,this['y']/=_0xcfd174);
return this;

},'equals':function(_0x2e39a4){
return this['x']==_0x2e39a4['x']&&this['y']==_0x2e39a4['y'];

},'dot':function(_0x4a4cec){
return this['x']*_0x4a4cec['x']+this['y']*_0x4a4cec['y'];

},'cross':function(_0x51575d){
return this['x']*_0x51575d['y']-this['y']*_0x51575d['x'];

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

},'angleTo':function(_0x94caa7){
return Math['acos'](this['dot'](_0x94caa7)/(this['length']()*_0x94caa7['length']()));

},'toArray':function(_0x3437b3){
return[this['x'],this['y']]['slice'](0x0,_0x3437b3||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x16934f,_0x278d85){
this['x']=_0x16934f;
this['y']=_0x278d85;
return this;

},'unit':function(){
var _0x137500=this['length']();
if(0x0<_0x137500)return new Vector2(this['x']/_0x137500,this['y']/_0x137500);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x33664b=this['x'];
this['x']=-this['y'];
this['y']=_0x33664b;
return this;

},'turnLeft':function(){
var _0x295986=this['x'];
this['x']=this['y'];
this['y']=-_0x295986;
return this;

},'rotate':function(_0x2c8ea9){
var _0x516362=this['clone']();
this['x']=_0x516362['x']*Math['cos'](_0x2c8ea9)-_0x516362['y']*Math['sin'](_0x2c8ea9);
this['y']=_0x516362['x']*Math['sin'](_0x2c8ea9)+_0x516362['y']*Math['cos'](_0x2c8ea9);
return this;

}
};
Vector2['negative']=function(_0x336631){
return new Vector2(-_0x336631['x'],-_0x336631['y']);

};
Vector2['add']=function(_0x32cfba,_0x33ce5b){
return _0x33ce5b instanceof Vector2?new Vector2(_0x32cfba['x']+_0x33ce5b['x'],_0x32cfba['y']+_0x33ce5b['y']):new Vector2(_0x32cfba['x']+v,_0x32cfba['y']+v);

};
Vector2['subtract']=function(_0x544748,_0x6420a5){
return _0x6420a5 instanceof Vector2?new Vector2(_0x544748['x']-_0x6420a5['x'],_0x544748['y']-_0x6420a5['y']):new Vector2(_0x544748['x']-v,_0x544748['y']-v);

};
Vector2['multiply']=function(_0x357019,_0x4e3e10){
return _0x4e3e10 instanceof Vector2?new Vector2(_0x357019['x']*_0x4e3e10['x'],_0x357019['y']*_0x4e3e10['y']):new Vector2(_0x357019['x']*v,_0x357019['y']*v);

};
Vector2['divide']=function(_0xa44836,_0x3fcd60){
return _0x3fcd60 instanceof Vector2?new Vector2(_0xa44836['x']/_0x3fcd60['x'],_0xa44836['y']/_0x3fcd60['y']):new Vector2(_0xa44836['x']/v,_0xa44836['y']/v);

};
Vector2['equals']=function(_0x58e182,_0x2128ba){
return _0x58e182['x']==_0x2128ba['x']&&_0x58e182['y']==_0x2128ba['y'];

};
Vector2['dot']=function(_0x47ea38,_0x3d4dcd){
return _0x47ea38['x']*_0x3d4dcd['x']+_0x47ea38['y']*_0x3d4dcd['y'];

};
Vector2['cross']=function(_0x4ecc3e,_0x202269){
return _0x4ecc3e['x']*_0x202269['y']-_0x4ecc3e['y']*_0x202269['x'];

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
},'init':function(_0x4e1143){
this['domHandler']=_0x4e1143;
if('undefined'===typeof _0x4e1143)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x39008b=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x39008b['x'],this['mobile']['actualSize']['y']/_0x39008b['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x5d5e53=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x5d5e53=_0x5d5e53['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x39008b['x']*_0x5d5e53;
this['mobile']['actualSize']['y']=_0x39008b['y']*_0x5d5e53;
this['scaleRatioMultiplier']['x']=_0x5d5e53;
this['scaleRatioMultiplier']['y']=_0x5d5e53;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x39008b=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x39008b['x'],this['desktop']['actualSize']['y']/_0x39008b['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x5d5e53=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x5d5e53=_0x5d5e53['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x39008b['x']*_0x5d5e53,this['desktop']['actualSize']['y']=_0x39008b['y']*_0x5d5e53,this['scaleRatioMultiplier']['x']=_0x5d5e53,this['scaleRatioMultiplier']['y']=_0x5d5e53);

},'resizeLayers':function(){
for(var _0x283d47=0x0;
_0x283d47<this['coreDivsToResize']['length'];
_0x283d47++){
var _0x2436a1=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x283d47]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x5f391e=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x31b570=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x5f391e&&(_0x5f391e=0x0);
0x0>_0x31b570&&(_0x31b570=0x0);
ig['domHandler']['resizeOffset'](_0x2436a1,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x5f391e,_0x31b570);
var _0x200c19=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x2436a1,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x200c19=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x5f391e=Math['min'](_0x200c19['x'],_0x200c19['y']),_0x200c19=this['mobile']['actualResolution']['y']*_0x5f391e,_0x1aee47=this['mobile']['actualResolution']['x']*_0x5f391e,_0x5f391e=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x200c19/0x2),_0x31b570=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x1aee47/0x2);
0x0>_0x5f391e&&(_0x5f391e=0x0);
0x0>_0x31b570&&(_0x31b570=0x0);
ig['domHandler']['resizeOffset'](_0x2436a1,Math['floor'](_0x200c19),Math['floor'](_0x1aee47),_0x5f391e,_0x31b570);

}
}else ig['domHandler']['resize'](_0x2436a1,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x2436a1,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x5f391e=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x31b570=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x5f391e&&(_0x5f391e=0x0),0x0>_0x31b570&&(_0x31b570=0x0),ig['domHandler']['resizeOffset'](_0x2436a1,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x5f391e,_0x31b570));

}for(var _0x4b23cf in this['adsToResize'])_0x283d47=ig['domHandler']['getElementById']('#'+_0x4b23cf),_0x2436a1=ig['domHandler']['getElementById']('#'+_0x4b23cf+'-Box'),_0x200c19=(window['innerWidth']-this['adsToResize'][_0x4b23cf]['box-width'])/0x2+'px',_0x5f391e=(window['innerHeight']-this['adsToResize'][_0x4b23cf]['box-height'])/0x2+'px',_0x283d47&&ig['domHandler']['css'](_0x283d47,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x2436a1&&ig['domHandler']['css'](_0x2436a1,{
'left':_0x200c19,'top':_0x5f391e
});
_0x283d47=ig['domHandler']['getElementById']('#canvas');
_0x2436a1=ig['domHandler']['getOffsets'](_0x283d47);
_0x283d47=_0x2436a1['left'];
_0x2436a1=_0x2436a1['top'];
_0x200c19=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x4b23cf in this['dynamicClickableEntityDivs']){
_0x5f391e=ig['domHandler']['getElementById']('#'+_0x4b23cf);
if(ig['ua']['mobile']){
var _0x1aee47=this['dynamicClickableEntityDivs'][_0x4b23cf]['entity_pos_x'],_0xdaae79=this['dynamicClickableEntityDivs'][_0x4b23cf]['entity_pos_y'],_0x362931=this['dynamicClickableEntityDivs'][_0x4b23cf]['width'],_0x31b570=this['dynamicClickableEntityDivs'][_0x4b23cf]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x1aee47=Math['floor'](_0x283d47+_0x1aee47*this['scaleRatioMultiplier']['x'])+'px',_0xdaae79=Math['floor'](_0x2436a1+_0xdaae79*this['scaleRatioMultiplier']['y'])+'px',_0x362931=Math['floor'](_0x362931*this['scaleRatioMultiplier']['x'])+'px',_0x31b570=Math['floor'](_0x31b570*this['scaleRatioMultiplier']['y'])+'px'):(_0x1aee47=Math['floor'](_0x1aee47*this['sizeRatio']['x'])+'px',_0xdaae79=Math['floor'](_0xdaae79*this['sizeRatio']['y'])+'px',_0x362931=Math['floor'](_0x362931*this['sizeRatio']['x'])+'px',_0x31b570=Math['floor'](_0x31b570*this['sizeRatio']['y'])+'px');

}else _0x1aee47=this['dynamicClickableEntityDivs'][_0x4b23cf]['entity_pos_x'],_0xdaae79=this['dynamicClickableEntityDivs'][_0x4b23cf]['entity_pos_y'],_0x362931=this['dynamicClickableEntityDivs'][_0x4b23cf]['width'],_0x31b570=this['dynamicClickableEntityDivs'][_0x4b23cf]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x1aee47=Math['floor'](_0x1aee47*this['sizeRatio']['x'])+'px',_0xdaae79=Math['floor'](_0xdaae79*this['sizeRatio']['y'])+'px',_0x362931=Math['floor'](_0x362931*this['sizeRatio']['x'])+'px',_0x31b570=Math['floor'](_0x31b570*this['sizeRatio']['y'])+'px'):(_0x1aee47=Math['floor'](_0x283d47+_0x1aee47*this['scaleRatioMultiplier']['x'])+'px',_0xdaae79=Math['floor'](_0x2436a1+_0xdaae79*this['scaleRatioMultiplier']['y'])+'px',_0x362931=Math['floor'](_0x362931*this['scaleRatioMultiplier']['x'])+'px',_0x31b570=Math['floor'](_0x31b570*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x5f391e,{
'float':'left','position':'absolute','left':_0x1aee47,'top':_0xdaae79,'width':_0x362931,'height':_0x31b570,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x4b23cf]['font-size']&&ig['domHandler']['css'](_0x5f391e,{
'font-size':this['dynamicClickableEntityDivs'][_0x4b23cf]['font-size']*_0x200c19+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x8b136d=!0x1,_0x8b136d=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x3b5629=this['domHandler']['getElementById']('#orientate'),_0x3e6197=this['domHandler']['getElementById']('#game');
_0x8b136d?(this['domHandler']['show'](_0x3b5629),this['domHandler']['hide'](_0x3e6197),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x3e6197),this['domHandler']['hide'](_0x3b5629),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x2ab1f4 in this['adsToResize']){
var _0x4ac25a=ig['domHandler']['getElementById']('#'+_0x2ab1f4),_0x4783cd=ig['domHandler']['getElementById']('#'+_0x2ab1f4+'-Box'),_0x4465c6=(window['innerWidth']-this['adsToResize'][_0x2ab1f4]['box-width'])/0x2+'px',_0x25d2d6=(window['innerHeight']-this['adsToResize'][_0x2ab1f4]['box-height'])/0x2+'px';
_0x4ac25a&&ig['domHandler']['css'](_0x4ac25a,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x4783cd&&ig['domHandler']['css'](_0x4783cd,{
'left':_0x4465c6,'top':_0x25d2d6
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x567a48){
_0x567a48['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x51cf59){
_0x51cf59['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x26d675){
_0x26d675['preventDefault']();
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
document['ontouchmove']=function(_0x4c4e8d){
window['scrollTo'](0x0,0x1);
_0x4c4e8d['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x524294=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x3ec64a='ontouchstart'in document['documentElement'];
if(_0x524294&&_0x3ec64a){
var _0x3ec390=_0x524294=!0x1,_0x4c512f=0x0,_0x1127a6=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x524294=!0x0);

}catch(_0x2cdaa7){

}try{
if(_0x524294)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0xd33f0f){

}_0x524294=document['head']||document['body'];
_0x3ec64a=document['createElement']('style');
_0x3ec64a['type']='text/css';
_0x3ec64a['styleSheet']?_0x3ec64a['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x3ec64a['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x524294['appendChild'](_0x3ec64a);
try{
addEventListener('test',null,{
get 'passive'(){
_0x3ec390=!0x0;

}
});

}catch(_0x5eae40){

}document['addEventListener']('touchstart',function(_0x3db3af){
0x1===_0x3db3af['touches']['length']&&(_0x4c512f=_0x3db3af['touches'][0x0]['clientY'],_0x1127a6=0x0===window['pageYOffset']);

},!!_0x3ec390&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x4c144d){
var _0x304380;
if(_0x304380=_0x1127a6){
_0x1127a6=!0x1;
_0x304380=_0x4c144d['touches'][0x0]['clientY'];
var _0x3dac00=_0x304380-_0x4c512f;
_0x304380=(_0x4c512f=_0x304380,0x0<_0x3dac00);

}if(_0x304380)return _0x4c144d['preventDefault']();

},!!_0x3ec390&&{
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
},'run':function(_0x474800,_0x30722a){
if(this['apiAvailable'][_0x474800])this['apiAvailable'][_0x474800](_0x30722a);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x5c5b6b){
this['debug']&&console['log']('play\x20sound\x20',_0x5c5b6b);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x4bb61d){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x4bb61d?this['stayMuteFlag']=!0x0:_0x4bb61d&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x508822){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x508822?this['stayMuteFlag']=!0x1:_0x508822&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x3dcc85,_0x118187){
this['parent'](_0x3dcc85,_0x118187);
for(var _0x11a846 in _0x3dcc85)this['soundList'][_0x11a846]=_0x11a846,ig['music']['add'](_0x3dcc85[_0x11a846]['path']+'.*',_0x11a846);
_0x118187&&_0x118187['loop']&&(ig['music']['loop']=_0x118187['loop']);

},'play':function(_0x14ada1){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x14ada1?ig['music']['play'](_0x14ada1):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0xdef11e){
console['log']('impactmusic:',_0xdef11e);
ig['music']['volume']=0x0>_0xdef11e?0x0:isNaN(_0xdef11e)?0x1:0x1<_0xdef11e?0x1:_0xdef11e;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x466e6c){
this['parent'](_0x466e6c);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x5124b5){
this['parent'](_0x5124b5);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x3efbb4,_0x53f8c3){
this['parent'](_0x3efbb4,_0x53f8c3);
for(var _0x25c70c in _0x3efbb4){
var _0x375354=new ig['Sound'](_0x3efbb4[_0x25c70c]['path']+'.*');
this['soundList'][_0x25c70c]=_0x375354;

}
},'play':function(_0x58c612){
this['stayMuteFlag']||('object'===typeof _0x58c612?(console['log'](_0x58c612+'\x20exists'),_0x58c612['play']()):'string'===typeof _0x58c612&&this['soundList'][_0x58c612]['play']());

},'stop':function(_0x4e3831){
this['parent'](_0x4e3831);
_0x4e3831['stop']();

},'volume':function(_0x283608){
ig['soundManager']['volume']=0x0>_0x283608?0x0:isNaN(_0x283608)?0x1:0x1<_0x283608?0x1:_0x283608;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x5c50dd){
this['parent'](_0x5c50dd);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x5ba45a){
this['parent'](_0x5ba45a);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x2b30a6,_0xefaf54){
this['parent'](_0x2b30a6,_0xefaf54);
for(var _0x3ecd16 in _0x2b30a6){
var _0x13b2aa=_0x2b30a6[_0x3ecd16]['path'],_0x13b2aa=new Howl({
'src':[_0x13b2aa+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x13b2aa+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x3ecd16]=_0x13b2aa;

}
},'play':function(_0x3a75f9){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x3a75f9?_0x3a75f9['play']():'string'===typeof _0x3a75f9&&this['soundList'][_0x3a75f9]['play']());

},'stop':function(_0x5d90d3){
this['parent'](_0x5d90d3);
'object'===typeof _0x5d90d3?_0x5d90d3['stop']():'string'===typeof _0x5d90d3&&this['soundList'][_0x5d90d3]['stop']();

},'volume':function(_0x1c47ed){
for(var _0x2403e5 in this['soundList']){
if(0x0>_0x1c47ed){
this['soundList'][_0x2403e5]['volume'](0x0);
break;

}isNaN(_0x1c47ed)?this['soundList'][_0x2403e5]['volume'](0x1):0x1<_0x1c47ed?this['soundList'][_0x2403e5]['volume'](0x1):this['soundList'][_0x2403e5]['volume'](_0x1c47ed);

}
},'getVolume':function(){
for(var _0x9f5d5e in this['soundList'])return this['soundList'][_0x9f5d5e]['volume']();

},'mute':function(_0x25ba99){
this['parent'](_0x25ba99);
Howler['mute'](!0x0);

},'unmute':function(_0x5d1cd1){
this['parent'](_0x5d1cd1);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x113244,_0x208119){
this['parent'](_0x113244,_0x208119);
for(var _0x228f65 in _0x113244){
var _0x17dcec=_0x113244[_0x228f65]['path'],_0x17dcec=new Howl({
'src':[_0x17dcec+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x17dcec+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x228f65]=_0x17dcec;

}
},'play':function(_0x5d45f5){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x5d45f5)this['bgmPlaying']=!0x0,_0x5d45f5['play']();
else if('string'===typeof _0x5d45f5)this['bgmPlaying']=!0x0,this['soundList'][_0x5d45f5]['play']();
else for(var _0x5e23f0 in this['soundList']){
this['soundList'][_0x5e23f0]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x2c3245){
this['parent'](_0x2c3245);
if(this['bgmPlaying']){
for(var _0x43ea44 in this['soundList'])this['soundList'][_0x43ea44]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x5209cc){
console['log']('howler',_0x5209cc);
for(var _0x536edb in this['soundList']){
if(0x0>_0x5209cc){
this['soundList'][_0x536edb]['volume'](0x0);
break;

}isNaN(_0x5209cc)?this['soundList'][_0x536edb]['volume'](0x1):0x1<_0x5209cc?this['soundList'][_0x536edb]['volume'](0x1):this['soundList'][_0x536edb]['volume'](_0x5209cc);

}
},'getVolume':function(){
for(var _0x37ec48 in this['soundList'])return this['soundList'][_0x37ec48]['volume']();

},'mute':function(_0xa19a1b){
this['parent'](_0xa19a1b);
Howler['mute'](!0x0);

},'unmute':function(_0x2cad7a){
this['parent'](_0x2cad7a);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x3d4713,_0x467ef2){
this['parent'](_0x3d4713,_0x467ef2);
for(var _0x370e2a in _0x3d4713){
this['soundList'][_0x370e2a]=_0x370e2a;
var _0x3d44be=_0x3d4713[_0x370e2a]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x3d44be+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3d44be+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x3d4713[_0x370e2a]['startMp3'],'end':_0x3d4713[_0x370e2a]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x1421c9){
console['log']('jukebox:',_0x1421c9);
0x0>=_0x1421c9?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x1421c9)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x1421c9?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x1421c9);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x4f7e9a){
this['parent'](_0x4f7e9a);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x4990d4){
this['parent'](_0x4990d4);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x200bbd){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x4ce9d3){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x27844a){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x200bbd));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x200bbd,this['initWebAudio'](_0x200bbd));

},'initWebAudio':function(_0x94e595){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x79f617='start',_0x2c6a5f='stop',_0x2f5dda=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x2f5dda['start']&&(_0x79f617='noteOn');
this['webaudio']['compatibility']['start']=_0x79f617;
'function'!==typeof _0x2f5dda['stop']&&(_0x2c6a5f='noteOff');
this['webaudio']['compatibility']['stop']=_0x2c6a5f;
for(var _0x18ab35 in _0x94e595){
this['soundList'][_0x18ab35]=_0x18ab35;
var _0x2c6a5f=_0x94e595[_0x18ab35]['path'],_0x79f617=_0x2c6a5f+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x4baf96=_0x2c6a5f+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x4baf96=_0x79f617):(_0x2c6a5f=navigator['userAgent']['toLowerCase'](),-0x1!=_0x2c6a5f['indexOf']('safari')&&-0x1>=_0x2c6a5f['indexOf']('chrome')&&(_0x4baf96=_0x79f617),_0x2c6a5f['indexOf']('win64')&&(_0x4baf96=_0x79f617));
var _0x12a13e=new XMLHttpRequest();
_0x12a13e['open']('GET',_0x4baf96,!0x0);
_0x12a13e['responseType']='arraybuffer';
_0x12a13e['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x12a13e['response'],function(_0x4c3109){
this['webaudio']['buffer']=_0x4c3109;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x4baf96+'\x22.');

});

}['bind'](this);
_0x12a13e['send']();
if(0x4==_0x12a13e['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x439ddf){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x94e595));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x2cc17d=function(){
var _0x4add0e=webaudio['context'],_0x557921=_0x4add0e['createBuffer'](0x1,0x1,0x5622),_0x290158=_0x4add0e['createBufferSource']();
_0x290158['buffer']=_0x557921;
_0x290158['connect'](_0x4add0e['destination']);
'undefined'===typeof _0x290158['start']?_0x290158['noteOn'](0x0):_0x290158['start'](0x0);
setTimeout(function(){
(_0x290158['playbackState']===_0x290158['PLAYING_STATE']||_0x290158['playbackState']===_0x290158['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x2cc17d,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x2cc17d,!0x1);

}
},'initHTML5Audio':function(_0x5850b6){
if(this['useHTML5Audio']&&this['audio']){
var _0x27b190=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x27b190['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x27b190['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x27b190['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x27b190['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x27b190['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x27b190['canPlayType']('audio/x-m4a;
')||_0x27b190['canPlayType']('audio/m4a;
')||_0x27b190['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x27b190['canPlayType']('audio/x-mp4;
')||_0x27b190['canPlayType']('audio/mp4;
')||_0x27b190['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x27b190['canPlayType']('audio/webm;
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
for(var _0xb65661 in _0x5850b6){
this['soundList'][_0xb65661]=_0xb65661;
var _0x21e4d4=_0x5850b6[_0xb65661]['path'],_0x27b190=_0x21e4d4+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x21e4d4=_0x21e4d4+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x15bb8a=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x15bb8a=_0x27b190:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x15bb8a=_0x21e4d4);
if(_0x15bb8a){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x15bb8a=_0x21e4d4):(_0x5850b6=navigator['userAgent']['toLowerCase'](),-0x1!=_0x5850b6['indexOf']('safari')&&-0x1>=_0x5850b6['indexOf']('chrome')&&(_0x15bb8a=_0x21e4d4));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x15bb8a;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x15bb8a;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x234686=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x234686,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x234686,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x246d4d,_0xf15ae4){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0xf15ae4&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x5b7224='start',_0x2a5248='stop',_0x5dba3d=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x5dba3d['start']&&(_0x5b7224='noteOn');
this['webaudio']['compatibility']['start']=_0x5b7224;
'function'!==typeof _0x5dba3d['stop']&&(_0x2a5248='noteOff');
this['webaudio']['compatibility']['stop']=_0x2a5248;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x3325e0){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x246d4d||isNaN(_0x246d4d))_0x246d4d=0x0,this['pausedTime']&&(_0x246d4d=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x246d4d,this['webaudio']['buffer']['duration']-_0x246d4d),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x246d4d));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x246d4d);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x56befd=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x246d4d)&&(_0x246d4d=0x0,this['pausedTime']&&(_0x246d4d=this['pausedTime'])),_0x5b7224=this['_duration']-_0x246d4d,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x3b7792=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x3b7792;

}this['play']();

}['bind'](this),0x3e8*_0x5b7224+this['playDelay']),0x4===_0x56befd['readyState']||!_0x56befd['readyState']&&navigator['isCocoonJS'])_0x56befd['readyState']=0x4,_0x56befd['currentTime']=_0x246d4d,_0x56befd['muted']=this['muteFlag']||_0x56befd['muted'],_0x56befd['volume']=this['_volume'],setTimeout(function(){
_0x56befd['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x44ff92=function(){
typeof('function'==this['play'])&&(this['play'](),_0x56befd['removeEventListener']('canplaythrough',_0x44ff92,!0x1));

}['bind'](this);
_0x56befd['addEventListener']('canplaythrough',_0x44ff92,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x48ae99=this['audio'];
0x4==_0x48ae99['readyState']&&(this['pausedTime']=_0x48ae99['currentTime'],_0x48ae99['currentTime']=0x0,_0x48ae99['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x2bfc7f){
if(isNaN(_0x2bfc7f)||null==_0x2bfc7f)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x2bfc7f,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x4248da){
this['parent'](_0x4248da);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x58059b){
this['parent'](_0x58059b);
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

},'muteSFX':function(_0x2ef132){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x2ef132);

},'muteBGM':function(_0x30c20e){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x30c20e);

},'unmuteSFX':function(_0x476055){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x476055);

},'unmuteBGM':function(_0x46c400){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x46c400);

},'muteAll':function(_0x59f977){
this['muteSFX'](_0x59f977);
this['muteBGM'](_0x59f977);

},'unmuteAll':function(_0x7a7a7){
this['unlockWebAudio']();
this['unmuteSFX'](_0x7a7a7);
this['unmuteBGM'](_0x7a7a7);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x2a67c0;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x16c3f4=this['bgmPlayer']['jukeboxPlayer'];
if(_0x16c3f4){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x2a67c0=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x1c17f7=0.1;
ig['ua']['mobile']&&(_0x1c17f7=0.115,ig['ua']['android']&&(_0x1c17f7=0.45,_0x2a67c0&&(_0x1c17f7=0.3)));
_0x16c3f4['settings']['spritemap']['music']&&(_0x2a67c0=_0x16c3f4['settings']['spritemap']['music']['end']-_0x1c17f7,_0x16c3f4['getCurrentTime']()>=_0x2a67c0&&(_0x2a67c0=_0x16c3f4['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x16c3f4['play'](_0x2a67c0,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x1c17f7)):_0x16c3f4['setCurrentTime'](_0x2a67c0)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x2a67c0=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x1c17f7=0.1,ig['ua']['mobile']&&(_0x1c17f7=0.115,ig['ua']['android']&&(_0x1c17f7=0.45,_0x2a67c0&&(_0x1c17f7=0.3))),_0x16c3f4=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x16c3f4=0.05),ig['music']['currentTrack']&&(_0x2a67c0=ig['music']['currentTrack']['duration']-_0x1c17f7,ig['music']['currentTrack']['currentTime']>=_0x2a67c0&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x16c3f4,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x1c17f7)):ig['music']['currentTrack']['currentTime']=_0x16c3f4)));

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
var _0x56f5af=null;
this['browserPrefixes']['forEach'](function(_0xb5f002){
if(this['getHiddenPropertyName'](_0xb5f002)in document)return _0x56f5af=_0xb5f002;

}['bind'](this));
return _0x56f5af;

},'getHiddenPropertyName':function(_0x574302){
return _0x574302?_0x574302+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x3f883b){
return(_0x3f883b?_0x3f883b:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x458a82){
return _0x458a82?_0x458a82+'VisibilityState':'visibilityState';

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

},'focus':function(_0xfdcf9e){
window['focus']&&_0xfdcf9e&&window['focus']();

},'handleDelayedEvent':function(_0x718cc1){
if(!this['hasView']()||'pause'===_0x718cc1['type']||'pageHide'===_0x718cc1['type']||'blur'===_0x718cc1['type']||'focusout'===_0x718cc1['type']){
if('blur'===_0x718cc1['type']||'focusout'===_0x718cc1['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x718cc1);

}if('focus'===_0x718cc1['type']||'focusin'===_0x718cc1['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x718cc1);

},'startDelayedEventHandler':function(_0x4eb03f){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x5eee49){
this['handleDelayedEvent'](_0x5eee49);

}['bind'](this,_0x4eb03f),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x4eb03f):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x41647a){
this['handleDelayedEvent'](_0x41647a);

}['bind'](this,_0x4eb03f),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x4eb03f):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x5df658){
this['handleDelayedEvent'](_0x5df658);

}['bind'](this,_0x4eb03f),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x4eb03f);

},'onChange':function(_0x3b1177){
this['startDelayedEventHandler'](_0x3b1177);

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

},'isSet':function(_0x5ef151){
return null!==this['get'](_0x5ef151);

},'initUnset':function(_0x539373,_0x2c445d){
null===this['get'](_0x539373)&&this['set'](_0x539373,_0x2c445d);

},'get':function(_0x4fcf06){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x4fcf06));

}catch(_0x13e16a){
return window['localStorage']['getItem'](_0x4fcf06);

}
},'getInt':function(_0x1f9f1d){
return~~this['get'](_0x1f9f1d);

},'getFloat':function(_0x138f7f){
return parseFloat(this['get'](_0x138f7f));

},'getBool':function(_0x238488){
return!!this['get'](_0x238488);

},'key':function(_0x241b3a){
return this['isCapable']()?window['localStorage']['key'](_0x241b3a):null;

},'set':function(_0x17a7e1,_0x23a4cc){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x17a7e1,JSON['stringify'](_0x23a4cc));

}catch(_0x57ed2c){
console['log'](_0x57ed2c);

}
},'setHighest':function(_0x370096,_0x2522fe){
_0x2522fe>this['getFloat'](_0x370096)&&this['set'](_0x370096,_0x2522fe);

},'remove':function(_0x1d5e28){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x1d5e28);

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
for(var _0x296661 in this['bindings']){
this[_0x296661]=_0x296661;
for(var _0x17ee88=0x0;
_0x17ee88<this['bindings'][_0x296661]['length'];
_0x17ee88++)ig['input']['bind'](this['bindings'][_0x296661][_0x17ee88],_0x296661);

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
for(var _0x5014db in this['bindings']){
this[_0x5014db]=_0x5014db;
for(var _0x1514c1=0x0;
_0x1514c1<this['bindings'][_0x5014db]['length'];
_0x1514c1++)ig['input']['bind'](this['bindings'][_0x5014db][_0x1514c1],_0x5014db);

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
var _0x3dee54=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x3dee54&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x3dee54;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x5b8690){
return'object'==typeof _0x5b8690?_0x5b8690['pressed']:0x1==_0x5b8690;

},'buttonDown':function(_0xb897cc){
if(_0xb897cc=this['bindings'][_0xb897cc])this['states'][_0xb897cc]=!0x0,this['downLocks'][_0xb897cc]||(this['presses'][_0xb897cc]=!0x0,this['downLocks'][_0xb897cc]=!0x0);

},'buttonUp':function(_0x1d7e1a){
if((_0x1d7e1a=this['bindings'][_0x1d7e1a])&&this['downLocks'][_0x1d7e1a]&&!this['upLocks'][_0x1d7e1a])this['states'][_0x1d7e1a]=!0x1,this['releases'][_0x1d7e1a]=!0x0,this['upLocks'][_0x1d7e1a]=!0x0;

},'clearPressed':function(){
for(var _0x12a14f in this['releases'])this['states'][_0x12a14f]=!0x1,this['downLocks'][_0x12a14f]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x5bdcfa,_0x46672a){
this['bindings'][_0x5bdcfa]=_0x46672a;

},'unbind':function(_0x155483){
this['releases'][this['bindings'][_0x155483]]=!0x0;
this['bindings'][_0x155483]=null;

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

},'state':function(_0x2faa57){
return this['states'][_0x2faa57];

},'pressed':function(_0x40d4b9){
return this['presses'][_0x40d4b9];

},'released':function(_0x4b37dc){
return this['releases'][_0x4b37dc];

},'clamp':function(_0x1ec794,_0x77bb24,_0x2eb786){
return _0x1ec794<_0x77bb24?_0x77bb24:_0x1ec794>_0x2eb786?_0x2eb786:_0x1ec794;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x7d58f6 in this['bindings']){
for(var _0x28093a=!0x1,_0x2e18e5=0x0;
_0x2e18e5<this['list']['length'];
_0x2e18e5++){
var _0x31c930=this['list'][_0x2e18e5];
if(_0x31c930&&_0x31c930['buttons']&&this['buttonPressed'](_0x31c930['buttons'][_0x7d58f6])){
_0x28093a=!0x0;
break;

}
}_0x28093a?this['buttonDown'](_0x7d58f6):this['buttonUp'](_0x7d58f6);

}for(_0x2e18e5=0x0;
_0x2e18e5<this['list']['length'];
_0x2e18e5++)if((_0x31c930=this['list'][_0x2e18e5])&&_0x31c930['axes']){
_0x7d58f6=_0x31c930['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x28093a=_0x31c930['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x5cdb5d=_0x31c930['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x31c930=_0x31c930['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x7d58f6)?0x0:_0x7d58f6;
this['leftStick']['y']+=isNaN(_0x28093a)?0x0:_0x28093a;
this['rightStick']['x']+=isNaN(_0x5cdb5d)?0x0:_0x5cdb5d;
this['rightStick']['y']+=isNaN(_0x31c930)?0x0:_0x31c930;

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
for(var _0x334af0 in this['bindings'])for(var _0x471731=0x0;
_0x471731<this['bindings'][_0x334af0]['length'];
_0x471731++)ig['gamepadInput']['bind'](this['bindings'][_0x334af0][_0x471731],_0x334af0);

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
for(var _0x21ad43=[],_0x5739c4=0x0;
_0x5739c4<ig['multitouchInput']['touches']['length'];
_0x5739c4++){
var _0x4922d3=ig['multitouchInput']['touches'][_0x5739c4];
_0x21ad43['push']({
'x':_0x4922d3['x'],'y':_0x4922d3['y']
});

}return _0x21ad43;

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

},'touchmove':function(_0x3b6fb4){
if(ig['ua']['touchDevice']){
var _0xcab125=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5ccb37=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0xcab125=ig['system']['scale']*(_0xcab125/ ig['system']['realWidth']),_0x5ccb37=ig['system']['scale']*(_0x5ccb37/ ig['system']['realHeight']);
if(_0x3b6fb4['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x3b6fb4['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x2cdec5={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2cdec5=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x2359a1=0x0;
_0x2359a1<_0x3b6fb4['touches']['length'];
_0x2359a1++){
var _0x3c5af6=_0x3b6fb4['touches'][_0x2359a1];
_0x3c5af6&&this['touches']['push']({
'x':(_0x3c5af6['clientX']-_0x2cdec5['left'])/_0xcab125,'y':(_0x3c5af6['clientY']-_0x2cdec5['top'])/_0x5ccb37
});

}
}else this['windowMove'](_0x3b6fb4);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x385954){

}
},'touchdown':function(_0x2da311){
var _0x4297e0=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xecad7f=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4297e0=ig['system']['scale']*(_0x4297e0/ ig['system']['realWidth']),_0xecad7f=ig['system']['scale']*(_0xecad7f/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x2da311);
else if(ig['ua']['touchDevice']&&_0x2da311['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x2da311['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x300615={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x300615=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x839f75=0x0;
_0x839f75<_0x2da311['touches']['length'];
_0x839f75++){
var _0x1383e4=_0x2da311['touches'][_0x839f75];
_0x1383e4&&this['touches']['push']({
'x':(_0x1383e4['clientX']-_0x300615['left'])/_0x4297e0,'y':(_0x1383e4['clientY']-_0x300615['top'])/_0xecad7f
});

}
}
},'touchup':function(_0x3ffcef){
var _0x5b0588=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x5b0588=ig['system']['scale']*(_0x5b0588/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x3ffcef);
else{
this['lastEventUp']=_0x3ffcef;
var _0x462273={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x462273=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x3ffcef=(_0x3ffcef['changedTouches'][0x0]['clientX']-_0x462273['left'])/_0x5b0588;
for(_0x5b0588=0x0;
_0x5b0588<this['touches']['length'];
_0x5b0588++)this['touches'][_0x5b0588]['x']>=_0x3ffcef-0x28&&this['touches'][_0x5b0588]['x']<=_0x3ffcef+0x28&&this['touches']['splice'](_0x5b0588,0x1);

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x573ec2){

}
},'windowKeyDown':function(_0x320221){
var _0x450e25=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3661f1=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x450e25=ig['system']['scale']*(_0x450e25/ ig['system']['realWidth']),_0x3661f1=ig['system']['scale']*(_0x3661f1/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0xcaf43={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xcaf43=ig['system']['canvas']['getBoundingClientRect']());
_0x320221=_0x320221['changedTouches']?_0x320221['changedTouches']:[_0x320221];
for(var _0x52c1c7=0x0;
_0x52c1c7<_0x320221['length'];
++_0x52c1c7){
for(var _0x207d54=_0x320221[_0x52c1c7],_0x13eb17='undefined'!=typeof _0x207d54['identifier']?_0x207d54['identifier']:'undefined'!=typeof _0x207d54['pointerId']?_0x207d54['pointerId']:0x1,_0x1b9bf0=(_0x207d54['clientX']-_0xcaf43['left'])/_0x450e25,_0x207d54=(_0x207d54['clientY']-_0xcaf43['top'])/_0x3661f1,_0x5242ae=0x0;
_0x5242ae<this['touches']['length'];
++_0x5242ae)this['touches'][_0x5242ae]['identifier']==_0x13eb17&&this['touches']['splice'](_0x5242ae,0x1);
this['touches']['push']({
'x':_0x1b9bf0,'y':_0x207d54,'identifier':_0x13eb17
});

}for(_0x450e25=0x0;
_0x450e25<this['touches']['length'];
_0x450e25++);

}
},'windowKeyUp':function(_0x39a792){
_0x39a792='undefined'!=typeof _0x39a792['identifier']?_0x39a792['identifier']:'undefined'!=typeof _0x39a792['pointerId']?_0x39a792['pointerId']:0x1;
for(var _0x1b3c07=0x0;
_0x1b3c07<this['touches']['length'];
++_0x1b3c07)this['touches'][_0x1b3c07]['identifier']==_0x39a792&&this['touches']['splice'](_0x1b3c07,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x6765b8){

}
},'windowMove':function(_0x14a7f9){
var _0xe4acd=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x430b86=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0xe4acd=ig['system']['scale']*(_0xe4acd/ ig['system']['realWidth']),_0x430b86=ig['system']['scale']*(_0x430b86/ ig['system']['realHeight']),_0x480b99={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x480b99=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x248d68='undefined'!=typeof _0x14a7f9['identifier']?_0x14a7f9['identifier']:'undefined'!=typeof _0x14a7f9['pointerId']?_0x14a7f9['pointerId']:0x1,_0x13627e=0x0;
_0x13627e<this['touches']['length'];
++_0x13627e)if(this['touches'][_0x13627e]['identifier']==_0x248d68){
var _0x5e9a52=(_0x14a7f9['clientY']-_0x480b99['top'])/_0x430b86;
this['touches'][_0x13627e]['x']=(_0x14a7f9['clientX']-_0x480b99['left'])/_0xe4acd;
this['touches'][_0x13627e]['y']=_0x5e9a52;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5ddadf){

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

},'initUnset':function(_0x14aae2,_0x240179){
null===this['get'](_0x14aae2)&&this['set'](_0x14aae2,_0x240179);

},'set':function(_0x53bae5,_0x37ef54){
this['tempData'][_0x53bae5]=JSON['stringify'](_0x37ef54);

},'setHighest':function(_0x41413d,_0x5db173){
_0x5db173>this['getFloat'](_0x41413d)&&this['set'](_0x41413d,_0x5db173);

},'get':function(_0x497252){
return'undefined'==typeof this['tempData'][_0x497252]?null:JSON['parse'](this['tempData'][_0x497252]);

},'getInt':function(_0x42e7f0){
return~~this['get'](_0x42e7f0);

},'getFloat':function(_0x21b6bc){
return parseFloat(this['get'](_0x21b6bc));

},'getBool':function(_0xcefe3a){
return!!this['get'](_0xcefe3a);

},'isSet':function(_0x1914df){
return null!==this['get'](_0x1914df);

},'remove':function(_0x1bf4eb){
delete this['tempData'][_0x1bf4eb];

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

}catch(_0x50bc90){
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

},'press':function(_0x19fa07){
return ig['input']['pressed'](_0x19fa07)||this['gamepad']&&this['gamepad']['press'](_0x19fa07)?!0x0:!0x1;

},'held':function(_0x596c4e){
return ig['input']['state'](_0x596c4e)||this['gamepad']&&this['gamepad']['state'](_0x596c4e)?!0x0:!0x1;

},'release':function(_0x2c17f1){
return ig['input']['released'](_0x2c17f1)||this['gamepad']&&this['gamepad']['released'](_0x2c17f1)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x52f247,_0x346850,_0x1d2345,_0x5e9e31,_0x16f197){
return _0x52f247['x']>_0x346850+_0x5e9e31||_0x52f247['x']<_0x346850||_0x52f247['y']>_0x1d2345+_0x16f197||_0x52f247['y']<_0x1d2345?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x1a7583){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x513c5e){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x513c5e);

},'storageGet':function(_0x55c16c){
return!this['localStorageSupport']?null:this['storage']['get'](_0x55c16c);

},'storageSet':function(_0x23c796,_0x22d174){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x23c796,_0x22d174);

},'assert':function(_0x2b19c2,_0xc84922,_0x1bc31b){
if(_0xc84922!==_0x1bc31b)throw'actualValue:'+_0xc84922+'\x20not\x20equal\x20to\x20testValue:'+_0x1bc31b+'\x20at\x20'+_0x2b19c2;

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
},'init':function(_0x221f1e,_0xdcceca,_0x3257f1){
this['parent'](_0x221f1e,_0xdcceca,_0x3257f1);
this['_offset']['x']=this['offset']['x'];
this['_offset']['y']=this['offset']['y'];
this['_size']['x']=this['size']['x'];
this['_size']['y']=this['size']['y'];
this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x208139=ig['system']['context'];
_0x208139['save']();
this['centeredScale']?(_0x208139['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x'])+this['_size']['x']/0x2,ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])+this['_size']['y']/0x2),_0x208139['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](-this['_size']['x']/0x2,-this['_size']['y']/0x2)):(_0x208139['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0x208139['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0));
_0x208139['restore']();

},'setScale':function(_0xee36b7,_0x3dd1fd){
var _0x2e98bd=this['size']['x'],_0x50307d=this['size']['y'];
this['scale']['x']=_0xee36b7||this['scale']['x'];
this['scale']['y']=_0x3dd1fd||this['scale']['y'];
this['_scale']['x']=this['scale']['x']/ ig['system']['scale'];
this['_scale']['y']=this['scale']['y']/ ig['system']['scale'];
this['offset']['x']=this['_offset']['x']*this['_scale']['x'];
this['offset']['y']=this['_offset']['y']*this['_scale']['y'];
this['size']['x']=this['_size']['x']*this['_scale']['x'];
this['size']['y']=this['_size']['y']*this['_scale']['y'];
this['pos']['x']+=(_0x2e98bd-this['size']['x'])/0x2;
this['pos']['y']+=(_0x50307d-this['size']['y'])/0x2;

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
var _0x285512=this['storage']['get'](this['storageName']);
if(null===_0x285512||'undefined'===typeof _0x285512)_0x285512=this['initData']();
for(var _0x4f4e11 in _0x285512)this['sessionData'][_0x4f4e11]=_0x285512[_0x4f4e11];
this['storage']['set'](this['storageName'],_0x285512);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x34cbbd=this['storage']['get'](this['storageName']),_0x49519;
for(_0x49519 in _0x34cbbd)_0x34cbbd[_0x49519]=this['sessionData'][_0x49519];
this['storage']['set'](this['storageName'],_0x34cbbd);

};
ig['Game']['prototype']['load']=function(_0xde895){
return this['storage']['get'](this['storageName'])[_0xde895];

};
ig['Game']['prototype']['save']=function(_0x25f934,_0x21d852){
var _0x4ef101=this['storage']['get'](this['storageName']);
_0x4ef101[_0x25f934]=_0x21d852;
this['storage']['set'](this['storageName'],_0x4ef101);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bg':new ig['Image']('media/graphics/sprites/background/background.png'),'splashDesktop':new ig['Image']('media/graphics/splash/desktop/cover.png'),'splashMobile':new ig['Image']('media/graphics/splash/mobile/cover.png'),'loadingFrameImage':new ig['Image']('media/graphics/splash/loading/loading_frame.png'),'loadingBarImage':new ig['Image']('media/graphics/splash/loading/loading_bar.png'),'loadingBarSize':{
'x':0x190,'y':0x26
},'init':function(_0x1e0e9f,_0x2e94af){
this['parent'](_0x1e0e9f,_0x2e94af);
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0x1914e8){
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
\x20font-family:\x20museo;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>';
(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&console['log']('sizeHandler'));

}catch(_0x2f1c66){
console['log'](_0x2f1c66);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x1914e8&&_0x1914e8();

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
var _0x8b7382=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x502e91=ig['responsive']['fillScale'];
w=this['loadingBarSize']['x'];
h=this['loadingBarSize']['y'];
x=0.5*ig['responsive']['width']-w/0x2;
y=0.65*ig['responsive']['height'];
ig['responsive']['drawScaledImage'](this['bg'],_0x8b7382['x'],_0x8b7382['y'],_0x502e91,_0x502e91,0.5,0.5);
ig['ua']['mobile']?this['splashMobile']['draw'](_0x8b7382['x']-0.5*this['splashMobile']['width'],_0x8b7382['y']-0.5*this['splashMobile']['height']):this['splashDesktop']['draw'](_0x8b7382['x']-0.5*this['splashDesktop']['width'],_0x8b7382['y']-0.5*this['splashDesktop']['height']);
this['loadingFrameImage']['draw'](x,y,0x0,0x0,this['loadingBarSize']['x'],this['loadingBarSize']['y']);
this['loadingBarImage']['draw'](x,y,0x0,0x0,this['loadingBarSize']['x']*this['_drawStatus'],this['loadingBarSize']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x395fe9){
for(var _0x2badfc=0x0;
_0x2badfc<this['length'];
++_0x2badfc)if(this[_0x2badfc]===_0x395fe9)return _0x2badfc;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x4bc162=[],_0x19db0c=0x0;
_0x19db0c<this['tweens']['length'];
_0x19db0c++)this['tweens'][_0x19db0c]['update'](),this['tweens'][_0x19db0c]['complete']||_0x4bc162['push'](this['tweens'][_0x19db0c]);
this['tweens']=_0x4bc162;

}
};
ig['Entity']['prototype']['tween']=function(_0x3ff31e,_0x37be46,_0x127e3a){
_0x3ff31e=new ig['Tween'](this,_0x3ff31e,_0x37be46,_0x127e3a);
this['tweens']['push'](_0x3ff31e);
return _0x3ff31e;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x6732e2=0x0;
_0x6732e2<this['tweens']['length'];
_0x6732e2++)this['tweens'][_0x6732e2]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x387c24=0x0;
_0x387c24<this['tweens']['length'];
_0x387c24++)this['tweens'][_0x387c24]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x225356){
for(var _0x3b1f86=0x0;
_0x3b1f86<this['tweens']['length'];
_0x3b1f86++)this['tweens'][_0x3b1f86]['stop'](_0x225356);

};
ig['Tween']=function(_0x335be8,_0x42b8b7,_0x437f57,_0x4a677e){
var _0x2c269a={

},_0x165904={

},_0x34924b={

},_0x138266=0x0,_0x5501e5=!0x1,_0x1dfa39=!0x1,_0x244dec=!0x1;
this['duration']=_0x437f57;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=this['onUpdate']=this['onStart']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x4a677e);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x5842f5){
_0x244dec=_0x5842f5;

};
this['initEnd']=function(_0x50ac2f,_0x2d8ace,_0x1ec421){
if('object'!==typeof _0x2d8ace[_0x50ac2f])_0x1ec421[_0x50ac2f]=_0x2d8ace[_0x50ac2f];
else for(subprop in _0x2d8ace[_0x50ac2f])_0x1ec421[_0x50ac2f]||(_0x1ec421[_0x50ac2f]={

}),this['initEnd'](subprop,_0x2d8ace[_0x50ac2f],_0x1ec421[_0x50ac2f]);

};
this['initStart']=function(_0x371fd4,_0x58514d,_0x5c9728,_0x37c088){
if('object'!==typeof _0x5c9728[_0x371fd4])'undefined'!==typeof _0x58514d[_0x371fd4]&&(_0x37c088[_0x371fd4]=_0x5c9728[_0x371fd4]);
else for(subprop in _0x5c9728[_0x371fd4])_0x37c088[_0x371fd4]||(_0x37c088[_0x371fd4]={

}),'undefined'!==typeof _0x58514d[_0x371fd4]&&this['initStart'](subprop,_0x58514d[_0x371fd4],_0x5c9728[_0x371fd4],_0x37c088[_0x371fd4]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x138266=0x0;
-0x1==_0x335be8['tweens']['indexOf'](this)&&_0x335be8['tweens']['push'](this);
_0x1dfa39=!0x0;
_0x5501e5=new ig['Timer']();
for(var _0x5af804 in _0x42b8b7)this['initEnd'](_0x5af804,_0x42b8b7,_0x165904);
for(_0x5af804 in _0x165904)this['initStart'](_0x5af804,_0x165904,_0x335be8,_0x2c269a),this['initDelta'](_0x5af804,_0x34924b,_0x335be8,_0x165904);
if(this['onStart'])this['onStart']();

};
this['initDelta']=function(_0x36c818,_0x5a1669,_0x44d3f8,_0x2aad6c){
if('object'!==typeof _0x2aad6c[_0x36c818])_0x5a1669[_0x36c818]=_0x2aad6c[_0x36c818]-_0x44d3f8[_0x36c818];
else for(subprop in _0x2aad6c[_0x36c818])_0x5a1669[_0x36c818]||(_0x5a1669[_0x36c818]={

}),this['initDelta'](subprop,_0x5a1669[_0x36c818],_0x44d3f8[_0x36c818],_0x2aad6c[_0x36c818]);

};
this['propUpdate']=function(_0x48eb61,_0x2e23f1,_0x40caa3,_0x4c76d4,_0x34b465){
if('object'!==typeof _0x40caa3[_0x48eb61])_0x2e23f1[_0x48eb61]='undefined'!=typeof _0x40caa3[_0x48eb61]?_0x40caa3[_0x48eb61]+_0x4c76d4[_0x48eb61]*_0x34b465:_0x2e23f1[_0x48eb61];
else for(subprop in _0x40caa3[_0x48eb61])this['propUpdate'](subprop,_0x2e23f1[_0x48eb61],_0x40caa3[_0x48eb61],_0x4c76d4[_0x48eb61],_0x34b465);

};
this['propSet']=function(_0x29eac1,_0x21449a,_0x35a58d){
if('object'!==typeof _0x21449a[_0x29eac1])_0x35a58d[_0x29eac1]=_0x21449a[_0x29eac1];
else for(subprop in _0x21449a[_0x29eac1])_0x35a58d[_0x29eac1]||(_0x35a58d[_0x29eac1]={

}),this['propSet'](subprop,_0x21449a[_0x29eac1],_0x35a58d[_0x29eac1]);

};
this['update']=function(){
if(!_0x1dfa39)return!0x1;
if(this['delay']){
if(_0x5501e5['delta']()<this['delay'])return;
this['delay']=0x0;
_0x5501e5['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x413056=(_0x5501e5['delta']()+_0x138266)/this['duration'],_0x413056=0x1<_0x413056?0x1:_0x413056,_0x69ed3d=this['easing'](_0x413056);
for(property in _0x34924b)this['propUpdate'](property,_0x335be8,_0x2c269a,_0x34924b,_0x69ed3d);
if(this['onUpdate'])this['onUpdate']();
if(0x1<=_0x413056){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x244dec&&_0x244dec['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x2c269a)this['propSet'](property,_0x2c269a,_0x335be8);
_0x138266=0x0;
_0x5501e5['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x413056={

};
_0x69ed3d={

};
ig['merge'](_0x413056,_0x165904);
ig['merge'](_0x69ed3d,_0x2c269a);
ig['merge'](_0x2c269a,_0x413056);
ig['merge'](_0x165904,_0x69ed3d);
for(property in _0x165904)this['initDelta'](property,_0x34924b,_0x335be8,_0x165904);
_0x138266=0x0;
_0x5501e5['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x5501e5&&_0x5501e5['delta']&&(_0x138266+=_0x5501e5['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x5501e5&&_0x5501e5['reset']&&_0x5501e5['reset']();

};
this['stop']=function(_0x715ead){
_0x715ead&&(this['loop']=this['complete']=this['paused']=!0x1,_0x138266+=_0x437f57,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x111bac){
return _0x111bac;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x5da553){
return _0x5da553*_0x5da553;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x2589e7){
return-_0x2589e7*(_0x2589e7-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x5a30d7){
return 0x1>(_0x5a30d7*=0x2)?0.5*_0x5a30d7*_0x5a30d7:-0.5*(--_0x5a30d7*(_0x5a30d7-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x1a06d3){
return _0x1a06d3*_0x1a06d3*_0x1a06d3;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x23b26d){
return--_0x23b26d*_0x23b26d*_0x23b26d+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x4293cf){
return 0x1>(_0x4293cf*=0x2)?0.5*_0x4293cf*_0x4293cf*_0x4293cf:0.5*((_0x4293cf-=0x2)*_0x4293cf*_0x4293cf+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x8dc74e){
return _0x8dc74e*_0x8dc74e*_0x8dc74e*_0x8dc74e;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x32e7fc){
return-(--_0x32e7fc*_0x32e7fc*_0x32e7fc*_0x32e7fc-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x2a7e52){
return 0x1>(_0x2a7e52*=0x2)?0.5*_0x2a7e52*_0x2a7e52*_0x2a7e52*_0x2a7e52:-0.5*((_0x2a7e52-=0x2)*_0x2a7e52*_0x2a7e52*_0x2a7e52-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x437a76){
return _0x437a76*_0x437a76*_0x437a76*_0x437a76*_0x437a76;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x37402d){
return(_0x37402d-=0x1)*_0x37402d*_0x37402d*_0x37402d*_0x37402d+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0xb1ee0e){
return 0x1>(_0xb1ee0e*=0x2)?0.5*_0xb1ee0e*_0xb1ee0e*_0xb1ee0e*_0xb1ee0e*_0xb1ee0e:0.5*((_0xb1ee0e-=0x2)*_0xb1ee0e*_0xb1ee0e*_0xb1ee0e*_0xb1ee0e+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0xf57e6){
return-Math['cos'](_0xf57e6*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x5e85f4){
return Math['sin'](_0x5e85f4*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x1cae4d){
return-0.5*(Math['cos'](Math['PI']*_0x1cae4d)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x903074){
return 0x0==_0x903074?0x0:Math['pow'](0x2,0xa*(_0x903074-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x4ccbb4){
return 0x1==_0x4ccbb4?0x1:-Math['pow'](0x2,-0xa*_0x4ccbb4)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x444608){
return 0x0==_0x444608?0x0:0x1==_0x444608?0x1:0x1>(_0x444608*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x444608-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x444608-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x2abeb0){
return-(Math['sqrt'](0x1-_0x2abeb0*_0x2abeb0)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x583a71){
return Math['sqrt'](0x1- --_0x583a71*_0x583a71);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x4027db){
return 0x1>(_0x4027db/=0.5)?-0.5*(Math['sqrt'](0x1-_0x4027db*_0x4027db)-0x1):0.5*(Math['sqrt'](0x1-(_0x4027db-=0x2)*_0x4027db)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x532b67){
var _0x503194,_0x1f7656=0.1,_0x5f53f2=0.4;
if(0x0==_0x532b67)return 0x0;
if(0x1==_0x532b67)return 0x1;
_0x5f53f2||(_0x5f53f2=0.3);
!_0x1f7656||0x1>_0x1f7656?(_0x1f7656=0x1,_0x503194=_0x5f53f2/0x4):_0x503194=_0x5f53f2/(0x2*Math['PI'])*Math['asin'](0x1/_0x1f7656);
return-(_0x1f7656*Math['pow'](0x2,0xa*(_0x532b67-=0x1))*Math['sin'](0x2*(_0x532b67-_0x503194)*Math['PI']/_0x5f53f2));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x566af9){
var _0x194c99,_0x1234d0=0.1,_0x28155a=0.4;
if(0x0==_0x566af9)return 0x0;
if(0x1==_0x566af9)return 0x1;
_0x28155a||(_0x28155a=0.3);
!_0x1234d0||0x1>_0x1234d0?(_0x1234d0=0x1,_0x194c99=_0x28155a/0x4):_0x194c99=_0x28155a/(0x2*Math['PI'])*Math['asin'](0x1/_0x1234d0);
return _0x1234d0*Math['pow'](0x2,-0xa*_0x566af9)*Math['sin'](0x2*(_0x566af9-_0x194c99)*Math['PI']/_0x28155a)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x5f34bf){
var _0x28baef,_0x41b289=0.1,_0x4feb0a=0.4;
if(0x0==_0x5f34bf)return 0x0;
if(0x1==_0x5f34bf)return 0x1;
_0x4feb0a||(_0x4feb0a=0.3);
!_0x41b289||0x1>_0x41b289?(_0x41b289=0x1,_0x28baef=_0x4feb0a/0x4):_0x28baef=_0x4feb0a/(0x2*Math['PI'])*Math['asin'](0x1/_0x41b289);
return 0x1>(_0x5f34bf*=0x2)?-0.5*_0x41b289*Math['pow'](0x2,0xa*(_0x5f34bf-=0x1))*Math['sin'](0x2*(_0x5f34bf-_0x28baef)*Math['PI']/_0x4feb0a):0.5*_0x41b289*Math['pow'](0x2,-0xa*(_0x5f34bf-=0x1))*Math['sin'](0x2*(_0x5f34bf-_0x28baef)*Math['PI']/_0x4feb0a)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x53079d){
return _0x53079d*_0x53079d*(2.70158*_0x53079d-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x2fa371){
return(_0x2fa371-=0x1)*_0x2fa371*(2.70158*_0x2fa371+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x19848a){
return 0x1>(_0x19848a*=0x2)?0.5*_0x19848a*_0x19848a*(3.5949095*_0x19848a-2.5949095):0.5*((_0x19848a-=0x2)*_0x19848a*(3.5949095*_0x19848a+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x465674){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x465674);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x4844d1){
return(_0x4844d1/=0x1)<0x1/2.75?7.5625*_0x4844d1*_0x4844d1:_0x4844d1<0x2/2.75?7.5625*(_0x4844d1-=1.5/2.75)*_0x4844d1+0.75:_0x4844d1<2.5/2.75?7.5625*(_0x4844d1-=2.25/2.75)*_0x4844d1+0.9375:7.5625*(_0x4844d1-=2.625/2.75)*_0x4844d1+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x460f31){
return 0.5>_0x460f31?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x460f31):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x460f31-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0xcf5149,_0x577319){
var _0x2a4b03=_0xcf5149['length']-0x1,_0x307213=_0x2a4b03*_0x577319,_0x252883=Math['floor'](_0x307213),_0xa884b=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x577319?_0xa884b(_0xcf5149[0x0],_0xcf5149[0x1],_0x307213):0x1<_0x577319?_0xa884b(_0xcf5149[_0x2a4b03],_0xcf5149[_0x2a4b03-0x1],_0x2a4b03-_0x307213):_0xa884b(_0xcf5149[_0x252883],_0xcf5149[_0x252883+0x1>_0x2a4b03?_0x2a4b03:_0x252883+0x1],_0x307213-_0x252883);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x5c9642){
this['standing']=!0x1;
_0x5c9642['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x5c9642['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x5c9642['collision']['slope']){
var _0x4d01a7=_0x5c9642['collision']['slope'];
if(0x0<this['bounciness']){
var _0x589b38=this['vel']['x']*_0x4d01a7['nx']+this['vel']['y']*_0x4d01a7['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x4d01a7['nx']*_0x589b38)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x4d01a7['ny']*_0x589b38)*this['bounciness'];

}else _0x589b38=(this['vel']['x']*_0x4d01a7['x']+this['vel']['y']*_0x4d01a7['y'])/(_0x4d01a7['x']*_0x4d01a7['x']+_0x4d01a7['y']*_0x4d01a7['y']),this['vel']['x']=_0x4d01a7['x']*_0x589b38,this['vel']['y']=_0x4d01a7['y']*_0x589b38,_0x4d01a7=Math['atan2'](_0x4d01a7['x'],_0x4d01a7['y']),_0x4d01a7>this['slopeStanding']['min']&&_0x4d01a7<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x5c9642['pos']['x'];
this['pos']['y']=_0x5c9642['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x3a57af){
for(var _0x30649a=0x0;
_0x30649a<this['length'];
++_0x30649a)if(this[_0x30649a]===_0x3a57af)return _0x30649a;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x15d59f){
this['_tweens']['push'](_0x15d59f);

},'remove':function(_0x1f13f7){
_0x1f13f7=this['_tweens']['indexOf'](_0x1f13f7);
-0x1!==_0x1f13f7&&this['_tweens']['splice'](_0x1f13f7,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x1125a1=0x0,_0x56548f=null;
_0x1125a1<this['_tweens']['length'];
)_0x56548f=this['_tweens'][_0x1125a1],_0x56548f['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x56548f),_0x56548f['pause']()),_0x1125a1++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x2619f9=0x0;
_0x2619f9<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x2619f9]['resume'](),_0x2619f9++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x1cf23d,_0xd7bf34){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x48a866=0x0;
for(_0x1cf23d=void 0x0!==_0x1cf23d?_0x1cf23d:ig['game']['tweens']['now']();
_0x48a866<this['_tweens']['length'];
)this['_tweens'][_0x48a866]['update'](_0x1cf23d)||_0xd7bf34?_0x48a866++:this['_tweens']['splice'](_0x48a866,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x462218){
this['_object']=_0x462218;

},'to':function(_0x19f6a4,_0x1376e3){
this['_valuesEnd']=_0x19f6a4;
void 0x0!==_0x1376e3&&(this['_duration']=_0x1376e3);
return this;

},'start':function(_0x5b1422){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x5b1422?_0x5b1422:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x2dc12e in this['_valuesEnd']){
if(this['_valuesEnd'][_0x2dc12e]instanceof Array){
if(0x0===this['_valuesEnd'][_0x2dc12e]['length'])continue;
this['_valuesEnd'][_0x2dc12e]=[this['_object'][_0x2dc12e]]['concat'](this['_valuesEnd'][_0x2dc12e]);

}void 0x0!==this['_object'][_0x2dc12e]&&(this['_valuesStart'][_0x2dc12e]=this['_object'][_0x2dc12e],!0x1===this['_valuesStart'][_0x2dc12e]instanceof Array&&(this['_valuesStart'][_0x2dc12e]*=0x1),this['_valuesStartRepeat'][_0x2dc12e]=this['_valuesStart'][_0x2dc12e]||0x0);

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
var _0x16425d=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x16425d;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x1bb5ff=0x0,_0x7d8afc=this['_chainedTweens']['length'];
_0x1bb5ff<_0x7d8afc;
_0x1bb5ff++)this['_chainedTweens'][_0x1bb5ff]['stop']();

},'delay':function(_0x1b69d4){
this['_delayTime']=_0x1b69d4;
return this;

},'repeat':function(_0x5122c3){
this['_repeat']=_0x5122c3;
return this;

},'repeatDelay':function(_0x464d6b){
this['_repeatDelayTime']=_0x464d6b;
return this;

},'yoyo':function(_0xded262){
this['_yoyo']=_0xded262;
return this;

},'easing':function(_0x225583){
this['_easingFunction']=_0x225583;
return this;

},'interpolation':function(_0xd8c988){
this['_interpolationFunction']=_0xd8c988;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x5e89f4){
this['_onStartCallback']=_0x5e89f4;
return this;

},'onUpdate':function(_0x14d5e3){
this['_onUpdateCallback']=_0x14d5e3;
return this;

},'onComplete':function(_0xaeaf8b){
this['_onCompleteCallback']=_0xaeaf8b;
return this;

},'onStop':function(_0x4c07c9){
this['_onStopCallback']=_0x4c07c9;
return this;

},'onPause':function(_0x4ba402){
this['_onPauseCallback']=_0x4ba402;
return this;

},'onResume':function(_0x59ebf4){
this['_onResumeCallback']=_0x59ebf4;
return this;

},'update':function(_0x5cdef7){
var _0x440acf,_0x2faf46,_0x3b502e;
if(_0x5cdef7<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x2faf46=(_0x5cdef7-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x2faf46=0x1<_0x2faf46?0x1:_0x2faf46;
_0x3b502e=this['_easingFunction'](_0x2faf46);
for(_0x440acf in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x440acf]){
var _0x3d62ef=this['_valuesStart'][_0x440acf]||0x0,_0x3f019f=this['_valuesEnd'][_0x440acf];
_0x3f019f instanceof Array?this['_object'][_0x440acf]=this['_interpolationFunction'](_0x3f019f,_0x3b502e):('string'===typeof _0x3f019f&&(_0x3f019f='+'===_0x3f019f['charAt'](0x0)||'-'===_0x3f019f['charAt'](0x0)?_0x3d62ef+parseFloat(_0x3f019f):parseFloat(_0x3f019f)),'number'===typeof _0x3f019f&&(this['_object'][_0x440acf]=_0x3d62ef+(_0x3f019f-_0x3d62ef)*_0x3b502e));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x3b502e);
if(0x1===_0x2faf46)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x440acf in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x440acf]&&(this['_valuesStartRepeat'][_0x440acf]=_valuesStartRepeat[_0x440acf]+parseFloat(_valuesEnd[_0x440acf])),this['_yoyo']&&(_0x2faf46=this['_valuesStartRepeat'][_0x440acf],this['_valuesStartRepeat'][_0x440acf]=this['_valuesEnd'][_0x440acf],this['_valuesEnd'][_0x440acf]=_0x2faf46),this['_valuesStart'][_0x440acf]=this['_valuesStartRepeat'][_0x440acf];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x5cdef7+this['_repeatDelayTime']:_0x5cdef7+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x5cdef7=0x0;
for(_0x440acf=this['_chainedTweens']['length'];
_0x5cdef7<_0x440acf;
_0x5cdef7++)this['_chainedTweens'][_0x5cdef7]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x1d79b4=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x43911c,_0x1e2c8b){
var _0xb4cbdd=_0x43911c['length']-0x1,_0x5b1a41=_0xb4cbdd*_0x1e2c8b,_0x77d14f=Math['floor'](_0x5b1a41),_0xbb4660=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x1e2c8b?_0xbb4660(_0x43911c[0x0],_0x43911c[0x1],_0x5b1a41):0x1<_0x1e2c8b?_0xbb4660(_0x43911c[_0xb4cbdd],_0x43911c[_0xb4cbdd-0x1],_0xb4cbdd-_0x5b1a41):_0xbb4660(_0x43911c[_0x77d14f],_0x43911c[_0x77d14f+0x1>_0xb4cbdd?_0xb4cbdd:_0x77d14f+0x1],_0x5b1a41-_0x77d14f);

},'Bezier':function(_0x273b00,_0x84b420){
for(var _0x581c51=0x0,_0x3ec125=_0x273b00['length']-0x1,_0x5392fc=Math['pow'],_0x102381=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x963071=0x0;
_0x963071<=_0x3ec125;
_0x963071++)_0x581c51+=_0x5392fc(0x1-_0x84b420,_0x3ec125-_0x963071)*_0x5392fc(_0x84b420,_0x963071)*_0x273b00[_0x963071]*_0x102381(_0x3ec125,_0x963071);
return _0x581c51;

},'CatmullRom':function(_0x3abe7c,_0x15c4bb){
var _0x40a147=_0x3abe7c['length']-0x1,_0x138f8a=_0x40a147*_0x15c4bb,_0x34319d=Math['floor'](_0x138f8a),_0x4f255b=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x3abe7c[0x0]===_0x3abe7c[_0x40a147]?(0x0>_0x15c4bb&&(_0x34319d=Math['floor'](_0x138f8a=_0x40a147*(0x1+_0x15c4bb))),_0x4f255b(_0x3abe7c[(_0x34319d-0x1+_0x40a147)%_0x40a147],_0x3abe7c[_0x34319d],_0x3abe7c[(_0x34319d+0x1)%_0x40a147],_0x3abe7c[(_0x34319d+0x2)%_0x40a147],_0x138f8a-_0x34319d)):0x0>_0x15c4bb?_0x3abe7c[0x0]-(_0x4f255b(_0x3abe7c[0x0],_0x3abe7c[0x0],_0x3abe7c[0x1],_0x3abe7c[0x1],-_0x138f8a)-_0x3abe7c[0x0]):0x1<_0x15c4bb?_0x3abe7c[_0x40a147]-(_0x4f255b(_0x3abe7c[_0x40a147],_0x3abe7c[_0x40a147],_0x3abe7c[_0x40a147-0x1],_0x3abe7c[_0x40a147-0x1],_0x138f8a-_0x40a147)-_0x3abe7c[_0x40a147]):_0x4f255b(_0x3abe7c[_0x34319d?_0x34319d-0x1:0x0],_0x3abe7c[_0x34319d],_0x3abe7c[_0x40a147<_0x34319d+0x1?_0x40a147:_0x34319d+0x1],_0x3abe7c[_0x40a147<_0x34319d+0x2?_0x40a147:_0x34319d+0x2],_0x138f8a-_0x34319d);

},'Utils':{
'Linear':function(_0x52f721,_0xda015f,_0x48c451){
return(_0xda015f-_0x52f721)*_0x48c451+_0x52f721;

},'Bernstein':function(_0x363030,_0x2cc665){
var _0x9daff8=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x9daff8(_0x363030)/_0x9daff8(_0x2cc665)/_0x9daff8(_0x363030-_0x2cc665);

},'Factorial':function(_0x3c5400){
var _0x358395=0x1;
if(_0x1d79b4[_0x3c5400])return _0x1d79b4[_0x3c5400];
for(var _0x400f9e=_0x3c5400;
0x1<_0x400f9e;
_0x400f9e--)_0x358395*=_0x400f9e;
return _0x1d79b4[_0x3c5400]=_0x358395;

},'CatmullRom':function(_0x2cecd0,_0x3bf558,_0x385cb5,_0x37e8d0,_0x587c98){
_0x2cecd0=0.5*(_0x385cb5-_0x2cecd0);
_0x37e8d0=0.5*(_0x37e8d0-_0x3bf558);
var _0x2c497f=_0x587c98*_0x587c98;
return(0x2*_0x3bf558-0x2*_0x385cb5+_0x2cecd0+_0x37e8d0)*_0x587c98*_0x2c497f+(-0x3*_0x3bf558+0x3*_0x385cb5-0x2*_0x2cecd0-_0x37e8d0)*_0x2c497f+_0x2cecd0*_0x587c98+_0x3bf558;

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

}var _0x214b2a=getQueryVariable('webview');
if(_0x214b2a)switch(_0x214b2a){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x214b2a=getQueryVariable('debug'))switch(_0x214b2a){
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
'init':function(_0x25f0f6,_0x11784b){
this['game']=_0x25f0f6;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x11784b);

},'loadLevel':function(_0xa642b9){
for(var _0x5d1da3 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x3df9fc=ig['domHandler']['getElementById']('#'+_0x5d1da3);
ig['domHandler']['hide'](_0x3df9fc);

}this['currentLevel']=_0xa642b9;
this['game']['loadLevel'](this['levels'][_0xa642b9]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x3493c8){
this['currentLevel']=_0x3493c8;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x3493c8]);
return!0x0;

},'append':function(_0x4b4513){
newLevels=[];
return'object'===typeof _0x4b4513?(_0x4b4513['constructor']===[]['constructor']?newLevels=_0x4b4513:newLevels[0x0]=_0x4b4513,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x167857){
var _0xc92428=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x167857&&(_0xc92428=i);
return 0x0<=_0xc92428?this['loadLevel'](_0xc92428):!0x1;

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

},'isSet':function(_0x20c874){
return null!==this['get'](_0x20c874);

},'initUnset':function(_0x10cbea,_0x1ff66b){
null===this['get'](_0x10cbea)&&this['set'](_0x10cbea,_0x1ff66b);

},'get':function(_0x3bafa5){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x3bafa5));

}catch(_0x33671b){
return window['localStorage']['getItem'](_0x3bafa5);

}
},'getInt':function(_0x63f28f){
return~~this['get'](_0x63f28f);

},'getFloat':function(_0x274eec){
return parseFloat(this['get'](_0x274eec));

},'getBool':function(_0x55a931){
return!!this['get'](_0x55a931);

},'key':function(_0x1b96a3){
return this['isCapable']()?window['localStorage']['key'](_0x1b96a3):null;

},'set':function(_0x555350,_0x3fe949){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x555350,JSON['stringify'](_0x3fe949));

}catch(_0x137b3f){
console['log'](_0x137b3f);

}
},'setHighest':function(_0x3b1903,_0x5bf134){
_0x5bf134>this['getFloat'](_0x3b1903)&&this['set'](_0x3b1903,_0x5bf134);

},'remove':function(_0x1b16d1){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x1b16d1);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x868fe3,_0x2bfb14,_0x2cf06e){
switch(_0x2cf06e){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x868fe3,_0x2bfb14);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x868fe3,_0x2bfb14);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x868fe3,_0x2bfb14);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x868fe3,_0x2bfb14);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x868fe3,_0x2bfb14);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x868fe3,_0x2bfb14);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x868fe3,_0x2bfb14);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x868fe3,_0x2bfb14);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x868fe3,_0x2bfb14);
default:return this['toAnchorDefault'](_0x868fe3,_0x2bfb14);

}
},'toAnchorDefault':function(_0x15672e,_0x5ce82d){
return{
'x':_0x15672e+(this['width']-this['originalWidth'])/0x2,'y':_0x5ce82d+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x4239b9,_0x4c8c49){
return{
'x':_0x4239b9+this['halfWidth'],'y':_0x4c8c49+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0xf38fce,_0x3b9408){
return{
'x':_0xf38fce,'y':_0x3b9408+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x1b26b7,_0x44ceb7){
return{
'x':_0x1b26b7+this['halfWidth'],'y':_0x44ceb7
};

},'toAnchorRightMiddle':function(_0x395c9c,_0x36b483){
return{
'x':_0x395c9c+this['width'],'y':_0x36b483+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x18696d,_0xf78ec7){
return{
'x':_0x18696d+this['halfWidth'],'y':_0xf78ec7+this['height']
};

},'toAnchorTopLeft':function(_0x30a111,_0x439bab){
return{
'x':_0x30a111,'y':_0x439bab
};

},'toAnchorBottomLeft':function(_0x1e7be3,_0x305bfc){
return{
'x':_0x1e7be3,'y':_0x305bfc+this['height']
};

},'toAnchorTopRight':function(_0x3df8ef,_0x358fb3){
return{
'x':_0x3df8ef+this['width'],'y':_0x358fb3
};

},'toAnchorBottomRight':function(_0x262928,_0x59fbde){
return{
'x':_0x262928+this['width'],'y':_0x59fbde+this['height']
};

},'drawScaledImage':function(_0x4f807c,_0x42dc82,_0x4ebf86,_0x5733a7,_0x3c2f27,_0x4022d8,_0x33767a){
_0x4022d8||(_0x4022d8=0x0);
_0x33767a||(_0x33767a=0x0);
var _0xef2801=ig['system']['context'];
_0xef2801['save']();
_0xef2801['translate'](_0x42dc82,_0x4ebf86);
(0x1!=_0x5733a7||0x1!=_0x3c2f27)&&_0xef2801['scale'](_0x5733a7,_0x3c2f27);
_0x4f807c['draw'](-_0x4f807c['width']*_0x4022d8,-_0x4f807c['height']*_0x33767a);
_0xef2801['restore']();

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
var _0x23f381=window['innerWidth'],_0x524bb2=window['innerHeight'],_0x3afa96=_0x23f381/_0x524bb2,_0x120f97=this['originalResolution']['x']/this['originalResolution']['y'],_0x222758=0x0,_0x471e70=0x0;
this['windowSize']=new Vector2(_0x23f381,_0x524bb2);
_0x3afa96<_0x120f97?(_0x222758=this['originalResolution']['x'],_0x471e70=_0x222758/_0x3afa96,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x471e70/this['originalResolution']['y']):(_0x471e70=this['originalResolution']['y'],_0x222758=_0x471e70*_0x3afa96,ig['responsive']['scaleX']=_0x222758/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1);
this['scaleRatioMultiplier']=new Vector2(_0x23f381/_0x222758,_0x524bb2/_0x471e70);
this['desktop']['actualResolution']=new Vector2(_0x222758,_0x471e70);
this['mobile']['actualResolution']=new Vector2(_0x222758,_0x471e70);
this['desktop']['actualSize']=new Vector2(_0x23f381,_0x524bb2);
this['mobile']['actualSize']=new Vector2(_0x23f381,_0x524bb2);
ig['responsive']['width']=_0x222758;
ig['responsive']['height']=_0x471e70;
ig['responsive']['halfWidth']=_0x222758/0x2;
ig['responsive']['halfHeight']=_0x471e70/0x2;
ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x4ee5c8=0x0;
_0x4ee5c8<this['coreDivsToResize']['length'];
_0x4ee5c8++){
var _0x1f6b22=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x4ee5c8]),_0x55f0f8=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x53fd94=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x55f0f8&&(_0x55f0f8=0x0);
0x0>_0x53fd94&&(_0x53fd94=0x0);
ig['domHandler']['resizeOffset'](_0x1f6b22,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x55f0f8,_0x53fd94);

}for(var _0x3ecfc7 in this['adsToResize'])_0x4ee5c8=ig['domHandler']['getElementById']('#'+_0x3ecfc7),_0x1f6b22=ig['domHandler']['getElementById']('#'+_0x3ecfc7+'-Box'),_0x55f0f8=(window['innerWidth']-this['adsToResize'][_0x3ecfc7]['box-width'])/0x2+'px',_0x53fd94=(window['innerHeight']-this['adsToResize'][_0x3ecfc7]['box-height'])/0x2+'px',_0x4ee5c8&&ig['domHandler']['css'](_0x4ee5c8,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x1f6b22&&ig['domHandler']['css'](_0x1f6b22,{
'left':_0x55f0f8,'top':_0x53fd94
});
_0x4ee5c8=ig['domHandler']['getElementById']('#canvas');
_0x1f6b22=ig['domHandler']['getOffsets'](_0x4ee5c8);
_0x4ee5c8=_0x1f6b22['left'];
_0x1f6b22=_0x1f6b22['top'];
_0x55f0f8=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x3ecfc7 in this['dynamicClickableEntityDivs'])_0x53fd94=ig['domHandler']['getElementById']('#'+_0x3ecfc7),ig['domHandler']['css'](_0x53fd94,{
'float':'left','position':'absolute','left':Math['floor'](_0x4ee5c8+this['dynamicClickableEntityDivs'][_0x3ecfc7]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x1f6b22+this['dynamicClickableEntityDivs'][_0x3ecfc7]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x3ecfc7]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x3ecfc7]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x3ecfc7]['font-size']&&ig['domHandler']['css'](_0x53fd94,{
'font-size':this['dynamicClickableEntityDivs'][_0x3ecfc7]['font-size']*_0x55f0f8+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();
ig&&ig['game']&&(ig['game']['update'](),ig['game']['draw']());

}
});
ig['Entity']['inject']({
'init':function(_0x3daea3,_0x2931d2,_0x23a63){
this['parent'](_0x3daea3,_0x2931d2,_0x23a63);
this['anchorType']='none';
this['anchoredPositionX']=_0x3daea3;
this['anchoredPositionY']=_0x2931d2;

},'setAnchoredPosition':function(_0x1d231f,_0x56016b,_0x37032e){
_0x37032e||(_0x37032e='default');
this['anchorType']=_0x37032e;
this['anchoredPositionX']=_0x1d231f;
this['anchoredPositionY']=_0x56016b;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x5dcfeb=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x5dcfeb['x'];
this['pos']['y']=_0x5dcfeb['y'];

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
var _0x53eaaa=document['documentElement'];
_0x53eaaa['requestFullscreen']?_0x53eaaa['requestFullscreen']():_0x53eaaa['webkitRequestFullscreen']?_0x53eaaa['webkitRequestFullscreen']():_0x53eaaa['mozRequestFullScreen']?_0x53eaaa['mozRequestFullScreen']():_0x53eaaa['msRequestFullscreen']?_0x53eaaa['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x389c16){
var _0x576773=ig['Fullscreen']['divs'],_0x21bab8;
for(_0x21bab8 in _0x576773)_0x576773=ig['domHandler']['getElementById']('#'+_0x21bab8),ig['domHandler']['hide'](_0x576773);
return this['parent'](_0x389c16);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x1aa2f3=ig['Fullscreen']['divs'],_0x2ba170;
for(_0x2ba170 in _0x1aa2f3){
var _0x26cfd5=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x142cae=ig['domHandler']['getElementById']('#'+_0x2ba170),_0x44b850=_0x1aa2f3[_0x2ba170]['entity_pos_x'],_0x1c67ee=_0x1aa2f3[_0x2ba170]['entity_pos_y'],_0x2caffc=_0x1aa2f3[_0x2ba170]['width'],_0x5257f6=_0x1aa2f3[_0x2ba170]['height'],_0xab793b=ig['domHandler']['getElementById']('#canvas'),_0xab793b=ig['domHandler']['getOffsets'](_0xab793b);
ig['domHandler']['css'](_0x142cae,{
'float':'left','position':'absolute','left':Math['floor'](_0xab793b['left']+_0x44b850*_0x26cfd5)+'px','top':Math['floor'](_0xab793b['top']+_0x1c67ee*_0x26cfd5)+'px','width':Math['floor'](_0x2caffc*_0x26cfd5)+'px','height':Math['floor'](_0x5257f6*_0x26cfd5)+'px','z-index':0x3
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x5ccd36,_0x57d340,_0x2141bc){
this['parent'](_0x5ccd36,_0x57d340,_0x2141bc);
ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'show':function(){
var _0x44f08e=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x44f08e&&ig['domHandler']['show'](_0x44f08e);

},'hide':function(){
var _0x5b409c=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x5b409c&&ig['domHandler']['hide'](_0x5b409c);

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
var _0xffa50=ig['domHandler']['getElementById']('#'+this['identifier']);
_0xffa50?(ig['domHandler']['show'](_0xffa50),ig['domHandler']['attr'](_0xffa50,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x4ba198,_0x6b2d07){
_0x4ba198=this['pos']['x'];
_0x6b2d07=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x4ba198&&this['prevPos']['y']===_0x6b2d07)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x4ba198,this['prevPos']['y']=_0x6b2d07);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x23bb27=this['identifier'],_0x185382=this['invisImagePath'],_0x4b13d2=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x4b13d2,'id',_0x23bb27);
ig['domHandler']['attr'](_0x4b13d2,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x333620=ig['domHandler']['create']('a'),_0x4c8c3f=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x4c8c3f,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x4c8c3f,'src',_0x185382);
_0x185382=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x157387=ig['domHandler']['getElementById']('#canvas'),_0x36e090=ig['domHandler']['getOffsets'](_0x157387),_0x157387=_0x36e090['left'],_0x36e090=_0x36e090['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x157387=Math['floor'](_0x157387+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x36e090=Math['floor'](_0x36e090+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x2f64a5=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x185382=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x157387=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x36e090=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2f64a5=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x185382=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x157387=ig['domHandler']['getElementById']('#canvas'),_0x36e090=ig['domHandler']['getOffsets'](_0x157387),_0x157387=_0x36e090['left'],_0x36e090=_0x36e090['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x157387=Math['floor'](_0x157387+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x36e090=Math['floor'](_0x36e090+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2f64a5=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x185382=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x157387=Math['floor'](_0x157387+this['pos']['x']*_0x185382)+'px',_0x36e090=Math['floor'](_0x36e090+this['pos']['y']*_0x185382)+'px',_0x2f64a5=Math['floor'](this['size']['x']*_0x185382)+'px',_0x185382=Math['floor'](this['size']['y']*_0x185382)+'px');
ig['domHandler']['css'](_0x4b13d2,{
'float':'left','position':'absolute','left':_0x157387,'top':_0x36e090,'width':_0x2f64a5,'height':_0x185382,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x4b13d2,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x333620,_0x4c8c3f);
ig['domHandler']['appendChild'](_0x4b13d2,_0x333620);
ig['domHandler']['appendToBody'](_0x4b13d2);
ig['Fullscreen']['divs'][_0x23bb27]={

};
ig['Fullscreen']['divs'][_0x23bb27]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x23bb27]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x23bb27]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x23bb27]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.multitouch')['requires']('impact.game','impact.input')['defines'](function(){
var _0x438f5e=function(_0x5a17bf,_0x592eee,_0x54b6ca,_0xb30722){
this['x']=_0x5a17bf;
this['y']=_0x592eee;
this['id']=_0x54b6ca;
this['state']=_0xb30722;

};
ig['Input']['inject']({
'touches':{

},'delayedTouchUp':[],'fingerCount':[],'initMouse':function(){
if(!this['isUsingMouse'])if(this['isUsingMouse']=!0x0,'undefined'!=typeof ios&&ios)this['_touchInput']=new native['TouchInput'](),this['_touchInput']['touchStart'](this['multitouchstart']['bind'](this)),this['_touchInput']['touchEnd'](this['multitouchend']['bind'](this)),this['_touchInput']['touchMove'](this['multitouchmove']['bind'](this));
else{
var _0x18488c=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x18488c,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x18488c,!0x1);
ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('touchstart',this['touchEvent']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('touchmove',this['touchEvent']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('touchend',this['touchEvent']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('touchcancel',this['touchEvent']['bind'](this),!0x1);

}
},'keydown':function(_0x1060bd){
this['parent'](_0x1060bd);
'mousedown'==_0x1060bd['type']&&!this['touches']['mouse']&&(this['touches']['mouse']=new _0x438f5e(this['mouse']['x'],this['mouse']['y'],'mouse','down'));

},'keyup':function(_0x336ab1){
this['parent'](_0x336ab1);
if('mouseup'==_0x336ab1['type']&&!this['actions'][this['bindings'][0x2==_0x336ab1['button']?ig['KEY']['MOUSE1']:ig['KEY']['MOUSE2']]]&&this['touches']['mouse'])this['touches']['mouse']['state']='up',this['touches']['mouse']['x']=this['mouse']['x'],this['touches']['mouse']['y']=this['mouse']['y'],this['delayedTouchUp']['push']('mouse');

},'mousemove':function(_0x5079cc){
this['parent'](_0x5079cc);
this['state']('click')&&this['touches']['mouse']&&(this['touches']['mouse']['x']=this['mouse']['x'],this['touches']['mouse']['y']=this['mouse']['y']);

},'clearPressed':function(){
this['parent']();
this['ent']=ig['game']['entities'];
for(var _0x5035f0=this['delayedTouchUp']['length'];
_0x5035f0--;
)delete this['touches'][ig['input']['delayedTouchUp'][_0x5035f0]];
this['delayedTouchUp']=[];
this['multitouchState']();

},'touchedEntity':function(){
for(var _0x35a50c=0x0;
_0x35a50c<this['ent']['length'];
_0x35a50c++)for(var _0xdf1eba in this['touches']){
var _0x4f5230=this['touches'][_0xdf1eba]['x'],_0x814955=this['touches'][_0xdf1eba]['y'];
if(_0x4f5230>this['ent'][_0x35a50c]['pos']['x']&&_0x4f5230<this['ent'][_0x35a50c]['pos']['x']+this['ent'][_0x35a50c]['size']['x']&&_0x814955>this['ent'][_0x35a50c]['pos']['y']&&_0x814955<this['ent'][_0x35a50c]['pos']['y']+this['ent'][_0x35a50c]['size']['y'])return this['ent'][_0x35a50c]['clickedFinger']=this['touches'][_0xdf1eba],this['ent'][_0x35a50c]['statedFinger']=this['touches'][_0xdf1eba],this['ent'][_0x35a50c];
this['ent'][_0x35a50c]['statedFinger']==this['touches'][_0xdf1eba]&&(this['ent'][_0x35a50c]['clickedFinger']=null,this['ent'][_0x35a50c]['statedFinger']=null,this['ent'][_0x35a50c]['isClicked']=!0x1);

}
},'touchEvent':function(_0x1a00ad){
_0x1a00ad['stopPropagation']();
_0x1a00ad['preventDefault']();
var _0x1e216c=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5df386=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1e216c=ig['system']['scale']*(_0x1e216c/ ig['system']['realWidth']),_0x5df386=ig['system']['scale']*(_0x5df386/ ig['system']['realHeight']),_0x41be78={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x41be78=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x6fa6a1=_0x1a00ad['changedTouches']['length'];
_0x6fa6a1--;
){
var _0x1a160f=_0x1a00ad['changedTouches'][_0x6fa6a1];
this['multi'+_0x1a00ad['type']]((_0x1a160f['clientX']-_0x41be78['left'])/_0x1e216c,(_0x1a160f['clientY']-_0x41be78['top'])/_0x5df386,_0x1a160f['identifier']);

}
},'multitouchState':function(){
for(var _0x49d18a=0x0;
_0x49d18a<this['ent']['length'];
_0x49d18a++){
for(var _0x48ce50 in this['touches']){
var _0x23d773=this['touches'][_0x48ce50]['x'],_0x558856=this['touches'][_0x48ce50]['y'];
_0x23d773>this['ent'][_0x49d18a]['pos']['x']&&_0x23d773<this['ent'][_0x49d18a]['pos']['x']+this['ent'][_0x49d18a]['size']['x']&&_0x558856>this['ent'][_0x49d18a]['pos']['y']&&_0x558856<this['ent'][_0x49d18a]['pos']['y']+this['ent'][_0x49d18a]['size']['y']?(this['ent'][_0x49d18a]['clickedFinger']=this['touches'][_0x48ce50],this['ent'][_0x49d18a]['statedFinger']=this['touches'][_0x48ce50],'function'==typeof this['ent'][_0x49d18a]['clicking']&&this['ent'][_0x49d18a]['clicking']()):this['ent'][_0x49d18a]['statedFinger']==this['touches'][_0x48ce50]&&(this['ent'][_0x49d18a]['clickedFinger']=null,this['ent'][_0x49d18a]['statedFinger']=null,this['ent'][_0x49d18a]['isClicked']=!0x1);

}this['fingerCount']['length']||(null!=this['ent'][_0x49d18a]['clickedFinger']&&(this['ent'][_0x49d18a]['clickedFinger']=null),null!=this['ent'][_0x49d18a]['statedFinger']&&(this['ent'][_0x49d18a]['statedFinger']=null),this['ent'][_0x49d18a]['isClicked']=!0x1);

}
},'multitouchstart':function(_0x3c662d,_0x217c36,_0xbc629b){
var _0x594fe3=this['bindings'][ig['KEY']['MOUSE1']];
_0x594fe3&&(this['actions'][_0x594fe3]=!0x0,this['presses'][_0x594fe3]=!0x0);
this['touches'][_0xbc629b]=new _0x438f5e(_0x3c662d+ig['game']['screen']['x'],_0x217c36+ig['game']['screen']['y'],_0xbc629b,'down');
this['fingerCount']['push'](_0xbc629b);
this['touches'][_0xbc629b]['pressed']=!0x0;
for(_0x3c662d=0x0;
_0x3c662d<this['ent']['length'];
_0x3c662d++)for(var _0x48898b in this['touches'])if(_0x217c36=this['touches'][_0x48898b]['x'],_0xbc629b=this['touches'][_0x48898b]['y'],_0x217c36>this['ent'][_0x3c662d]['pos']['x']&&_0x217c36<this['ent'][_0x3c662d]['pos']['x']+this['ent'][_0x3c662d]['size']['x']&&(_0xbc629b>this['ent'][_0x3c662d]['pos']['y']&&_0xbc629b<this['ent'][_0x3c662d]['pos']['y']+this['ent'][_0x3c662d]['size']['y'])&&(this['ent'][_0x3c662d]['clickedFinger']=this['touches'][_0x48898b],'function'==typeof this['ent'][_0x3c662d]['clicked'])){
this['ent'][_0x3c662d]['clicked']();
break;

}
},'multitouchmove':function(_0x959ad3,_0x24c6a4,_0x591003){
this['touches'][_0x591003]&&(this['touches'][_0x591003]['x']=_0x959ad3+ig['game']['screen']['x'],this['touches'][_0x591003]['y']=_0x24c6a4+ig['game']['screen']['y']);

},'multitouchend':function(_0x361b13,_0x27c302,_0x434090){
this['touches'][_0x434090]&&(this['touches'][_0x434090]['state']='up',this['delayedTouchUp']['push'](_0x434090),(_0x361b13=this['bindings'][ig['KEY']['MOUSE1']])&&this['_isEmpty'](this['touches'])&&(this['delayedKeyup'][_0x361b13]=!0x0));
this['fingerCount']['pop']();
this['touches'][_0x434090]['released']=!0x0;
for(_0x361b13=0x0;
_0x361b13<this['ent']['length'];
_0x361b13++)for(var _0x388f8a in this['touches']){
_0x27c302=this['touches'][_0x388f8a]['x'];
var _0x2f1bcb=this['touches'][_0x388f8a]['y'];
_0x27c302>this['ent'][_0x361b13]['pos']['x']&&_0x27c302<this['ent'][_0x361b13]['pos']['x']+this['ent'][_0x361b13]['size']['x']&&_0x2f1bcb>this['ent'][_0x361b13]['pos']['y']&&_0x2f1bcb<this['ent'][_0x361b13]['pos']['y']+this['ent'][_0x361b13]['size']['y']&&this['ent'][_0x361b13]['clickedFinger']==this['touches'][_0x434090]&&'function'==typeof this['ent'][_0x361b13]['released']&&this['ent'][_0x361b13]['released']();

}
},'multitouchcancel':function(_0x3a01eb,_0x2a6068,_0x2c31ac){
this['multitouchend'](_0x3a01eb,_0x2a6068,_0x2c31ac);

},'_isEmpty':function(_0x3b1b95){
for(var _0x41004f in _0x3b1b95)return!0x1;
return!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.collision')['defines'](function(){
ig['Collision']=ig['Class']['extend']({
'init':function(){

},'polyPoly':function(_0x3ef0db,_0x4fa4df){
for(var _0x5b427d=0x0,_0x465cc2=0x0;
_0x465cc2<_0x3ef0db['length'];
_0x465cc2++){
_0x5b427d=_0x465cc2+0x1;
_0x5b427d==_0x3ef0db['length']&&(_0x5b427d=0x0);
var _0x4f4eab=_0x3ef0db[_0x465cc2],_0x5b427d=_0x3ef0db[_0x5b427d];
if(this['polyLine'](_0x4fa4df,_0x4f4eab['x'],_0x4f4eab['y'],_0x5b427d['x'],_0x5b427d['y'])||this['polyPoint'](_0x3ef0db,_0x4fa4df[0x0]['x'],_0x4fa4df[0x0]['y']))return!0x0;

}return!0x1;

},'polyLine':function(_0x225d8d,_0x3f5b17,_0x43c73a,_0x713634,_0x371a73){
for(var _0x573a31=0x0,_0x3ea0da=0x0;
_0x3ea0da<_0x225d8d['length'];
_0x3ea0da++)if(_0x573a31=_0x3ea0da+0x1,_0x573a31==_0x225d8d['length']&&(_0x573a31=0x0),this['lineLine'](_0x3f5b17,_0x43c73a,_0x713634,_0x371a73,_0x225d8d[_0x3ea0da]['x'],_0x225d8d[_0x3ea0da]['y'],_0x225d8d[_0x573a31]['x'],_0x225d8d[_0x573a31]['y']))return!0x0;
return!0x1;

},'lineLine':function(_0x4e39da,_0x1c64ca,_0x423c1a,_0x10712a,_0x41ca4f,_0x257d35,_0x175e4f,_0x1f992a){
var _0x45bf0f=((_0x175e4f-_0x41ca4f)*(_0x1c64ca-_0x257d35)-(_0x1f992a-_0x257d35)*(_0x4e39da-_0x41ca4f))/((_0x1f992a-_0x257d35)*(_0x423c1a-_0x4e39da)-(_0x175e4f-_0x41ca4f)*(_0x10712a-_0x1c64ca));
_0x4e39da=((_0x423c1a-_0x4e39da)*(_0x1c64ca-_0x257d35)-(_0x10712a-_0x1c64ca)*(_0x4e39da-_0x41ca4f))/((_0x1f992a-_0x257d35)*(_0x423c1a-_0x4e39da)-(_0x175e4f-_0x41ca4f)*(_0x10712a-_0x1c64ca));
return 0x0<=_0x45bf0f&&0x1>=_0x45bf0f&&0x0<=_0x4e39da&&0x1>=_0x4e39da?!0x0:!0x1;

},'polyPoint':function(_0x3df8f4,_0x1eeed5,_0x35eb01){
for(var _0x29397f=!0x1,_0x3292fd=_0x3df8f4[0x0]['x'],_0x13c23d=_0x3df8f4[0x0]['x'],_0x1ef266=_0x3df8f4[0x0]['y'],_0x57e321=_0x3df8f4[0x0]['y'],_0x487fe0=0x1;
_0x487fe0<_0x3df8f4['length'];
_0x487fe0++)var _0x3c91fc=_0x3df8f4[_0x487fe0],_0x3292fd=Math['min'](_0x3c91fc['x'],_0x3292fd),_0x13c23d=Math['max'](_0x3c91fc['x'],_0x13c23d),_0x1ef266=Math['min'](_0x3c91fc['y'],_0x1ef266),_0x57e321=Math['max'](_0x3c91fc['y'],_0x57e321);
if(_0x1eeed5<_0x3292fd||_0x1eeed5>_0x13c23d||_0x35eb01<_0x1ef266||_0x35eb01>_0x57e321)return!0x1;
_0x3292fd=0x0;
_0x13c23d=_0x3df8f4['length']-0x1;
_0x3292fd;
for(_0x13c23d;
_0x3292fd<_0x3df8f4['length'];
_0x13c23d=_0x3292fd++)_0x3df8f4[_0x3292fd]['y']>_0x35eb01!=_0x3df8f4[_0x13c23d]['y']>_0x35eb01&&_0x1eeed5<(_0x3df8f4[_0x13c23d]['x']-_0x3df8f4[_0x3292fd]['x'])*(_0x35eb01-_0x3df8f4[_0x3292fd]['y'])/(_0x3df8f4[_0x13c23d]['y']-_0x3df8f4[_0x3292fd]['y'])+_0x3df8f4[_0x3292fd]['x']&&(_0x29397f=!_0x29397f);
return _0x29397f;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x5b53bd,_0x5473c0,_0x3269b2,_0xdd2a6f){
this['r']=_0x5b53bd||0x0;
this['g']=_0x5473c0||0x0;
this['b']=_0x3269b2||0x0;
this['a']=_0xdd2a6f||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x374ef7=this['r']['toString'](0x10),_0x4aedb7=this['g']['toString'](0x10),_0x30ea92=this['b']['toString'](0x10);
0x2>_0x374ef7['length'];
)_0x374ef7='0'+_0x374ef7;
for(;
0x2>_0x4aedb7['length'];
)_0x4aedb7='0'+_0x4aedb7;
for(;
0x2>_0x30ea92['length'];
)_0x30ea92='0'+_0x30ea92;
return'#'+_0x374ef7+_0x4aedb7+_0x30ea92;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x2ba2fc,_0x24a0be,_0x347d82){
this['parent'](_0x2ba2fc,_0x24a0be,_0x347d82);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x2ba2fc=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x24a0be=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x2ba2fc['chain'](_0x24a0be);
_0x2ba2fc['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x29c8fa){
for(k in dynamicClickableEntityDivs)if(k==_0x29c8fa)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x169fe3,_0x4934ed,_0x4ea9e7){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x169fe3)?(ig['game']['showOverlay']([_0x169fe3]),$('#'+_0x169fe3)['find']('[href]')['attr']('href',_0x4934ed)):this['createClickableOutboundLayer'](_0x169fe3,_0x4934ed,'media/graphics/misc/invisible.png',_0x4ea9e7));

},'createClickableOutboundLayer':function(_0x1b1eec,_0x26caf3,_0x20b4bb,_0x57cca2){
var _0x889fa0=ig['$new']('div');
_0x889fa0['id']=_0x1b1eec;
document['body']['appendChild'](_0x889fa0);
_0x889fa0=$('#'+_0x889fa0['id']);
_0x889fa0['css']('float','left');
_0x889fa0['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x3f89c1=window['innerHeight']/mobileHeight,_0x5143fa=window['innerWidth']/mobileWidth;
_0x889fa0['css']('left',this['pos']['x']*_0x5143fa);
_0x889fa0['css']('top',this['pos']['y']*_0x3f89c1);
_0x889fa0['css']('width',this['size']['x']*_0x5143fa);
_0x889fa0['css']('height',this['size']['y']*_0x3f89c1);

}else _0x3f89c1=w/0x2-destW/0x2,_0x5143fa=h/0x2-destH/0x2,console['log'](_0x3f89c1,_0x5143fa),_0x889fa0['css']('left',_0x3f89c1+this['pos']['x']*multiplier),_0x889fa0['css']('top',_0x5143fa+this['pos']['y']*multiplier),_0x889fa0['css']('width',this['size']['x']*multiplier),_0x889fa0['css']('height',this['size']['y']*multiplier);
_0x57cca2?_0x889fa0['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x26caf3+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x20b4bb+'\x27></a>'):_0x889fa0['html']('<a\x20href=\x27'+_0x26caf3+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x20b4bb+'\x27></a>');
dynamicClickableEntityDivs[_0x1b1eec]={

};
dynamicClickableEntityDivs[_0x1b1eec]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x1b1eec]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x1b1eec]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x1b1eec]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'centeredScale':!0x0,'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'isEnabled':!0x0,'init':function(_0x3eea4a,_0x41eb40,_0x11ea9b){
this['parent'](_0x3eea4a,_0x41eb40,_0x11ea9b);
!ig['global']['wm']&&!isNaN(_0x11ea9b['zIndex'])&&(this['zIndex']=_0x11ea9b['zIndex']);
_0x3eea4a=Math['floor'](0x100*Math['random']());
_0x41eb40=Math['floor'](0x100*Math['random']());
_0x11ea9b=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x3eea4a+','+_0x11ea9b+','+_0x41eb40+',1)';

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
if(ig['input']['pressed']('click'))for(var _0x2bc8bb=0x0;
_0x2bc8bb<ig['game']['getEntitiesByType'](EntityPointer)['length'];
_0x2bc8bb++){
var _0x50510a=ig['game']['getEntitiesByType'](EntityPointer)[_0x2bc8bb];
ig['game']['sat']['simpleShapeIntersect'](this['getSAT'](),_0x50510a['getSAT']())&&this['clicked']();

}
},'collisionDetection':function(){
if(ig['input']['pressed']('click'))for(var _0x3f0e98=0x0;
_0x3f0e98<ig['game']['getEntitiesByType'](EntityPointer)['length'];
_0x3f0e98++){
var _0x5816e5=ig['game']['getEntitiesByType'](EntityPointer)[_0x3f0e98];
ig['game']['collision']['polyPoly'](this['getVertices'](),_0x5816e5['getVertices']())&&this['clicked']();

}
},'getVertices':function(){
this['pos']['x']+=ig['game']['screen']['x'];
this['pos']['y']+=ig['game']['screen']['y'];
var _0x2511a5=[];
_0x2511a5[0x0]={
'x':this['pos']['x'],'y':this['pos']['y']
};
_0x2511a5[0x1]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']
};
_0x2511a5[0x2]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']+this['size']['y']
};
_0x2511a5[0x3]={
'x':this['pos']['x'],'y':this['pos']['y']+this['size']['y']
};
return _0x2511a5;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x219472){
this['pos']=new Vector2(_0x219472['pos']['x'],_0x219472['pos']['y']);
this['size']=new Vector2(_0x219472['size']['x'],_0x219472['size']['y']);
var _0x2c63c3='more-games',_0x8b427c='www.google.com',_0x278f98=!0x1;
_0x219472['div_layer_name']&&(_0x2c63c3=_0x219472['div_layer_name']);
_0x219472['link']&&(_0x8b427c=_0x219472['link']);
_0x219472['newWindow']&&(_0x278f98=_0x219472['newWindow']);
this['createClickableLayer'](_0x2c63c3,_0x8b427c,_0x278f98);

},'createClickableLayer':function(_0x45ab17,_0x3c4ab6,_0x35d43c){
this['identifier']=_0x45ab17;
var _0x2e47c1=ig['domHandler']['getElementById']('#'+_0x45ab17);
_0x2e47c1?(ig['domHandler']['show'](_0x2e47c1),ig['domHandler']['attr'](_0x2e47c1,'href',_0x3c4ab6)):this['createClickableOutboundLayer'](_0x45ab17,_0x3c4ab6,this['invisImagePath'],_0x35d43c);

},'update':function(_0xc0c365,_0x3b1917){
this['pos']['x']==_0xc0c365&&this['pos']['y']==_0x3b1917||(this['pos']['x']=_0xc0c365,this['pos']['y']=_0x3b1917,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0x81920c,_0x287fd2,_0x59949e,_0x2e7145){
var _0x24947d=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x24947d,'id',_0x81920c);
var _0x441d96=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x24947d,'mousedown',function(_0x3ebbde){
_0x3ebbde['preventDefault']();

});
_0x2e7145?(ig['domHandler']['attr'](_0x441d96,'href',_0x287fd2),ig['domHandler']['attr'](_0x441d96,'target','_blank')):ig['domHandler']['attr'](_0x441d96,'href',_0x287fd2);
_0x287fd2=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x287fd2,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x287fd2,'src',_0x59949e);
_0x59949e=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x2e7145=ig['domHandler']['getElementById']('#canvas');
var _0x243567=ig['domHandler']['getOffsets'](_0x2e7145);
_0x2e7145=_0x243567['left'];
_0x243567=_0x243567['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag']){
_0x2e7145=Math['floor'](_0x2e7145+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
var _0x243567=Math['floor'](_0x243567+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x1a252d=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
_0x59949e=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';

}else _0x2e7145=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x243567=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1a252d=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x59949e=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x2e7145=ig['domHandler']['getElementById']('#canvas'),_0x243567=ig['domHandler']['getOffsets'](_0x2e7145),_0x2e7145=_0x243567['left'],_0x243567=_0x243567['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x2e7145=Math['floor'](_0x2e7145+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x243567=Math['floor'](_0x243567+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1a252d=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x59949e=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x2e7145=Math['floor'](_0x2e7145+this['pos']['x']*_0x59949e)+'px',_0x243567=Math['floor'](_0x243567+this['pos']['y']*_0x59949e)+'px',_0x1a252d=Math['floor'](this['size']['x']*_0x59949e)+'px',_0x59949e=Math['floor'](this['size']['y']*_0x59949e)+'px');
ig['domHandler']['css'](_0x24947d,{
'float':'left','position':'absolute','left':_0x2e7145,'top':_0x243567,'width':_0x1a252d,'height':_0x59949e,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x24947d,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x441d96,_0x287fd2);
ig['domHandler']['appendChild'](_0x24947d,_0x441d96);
ig['domHandler']['appendToBody'](_0x24947d);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x81920c]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x81920c]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x81920c]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x81920c]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x81920c]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x2d4c3c,_0x531b28,_0x3537e3){
this['parent'](_0x2d4c3c,_0x531b28,_0x3537e3);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x3537e3&&_0x3537e3['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x3537e3['div_layer_name']?_0x3537e3['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x3ed121=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x3ed121);

},'hide':function(){
var _0x1383cf=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x1383cf);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x3903d8,_0x1a1599,_0x363765){
this['parent'](_0x3903d8,_0x1a1599,_0x363765);
if(_0x363765)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x3903d8=_0x363765['div_layer_name'],console['log']('settings.centralize:',_0x363765['centralize']),_0x363765['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x3903d8='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x3903d8,'centralize':centralize
});

}catch(_0x44f30f){
console['log'](_0x44f30f);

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
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x12d281,_0x3b0e37,_0x46bd7d){
this['parent'](_0x12d281,_0x3b0e37,_0x46bd7d);
ig['global']['wm']||(this['div_layer_name']=_0x46bd7d['div_layer_name']?_0x46bd7d['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent']();
this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x38f922=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x38f922&&ig['domHandler']['show'](_0x38f922);

},'hide':function(){
var _0x5ef679=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x5ef679&&ig['domHandler']['hide'](_0x5ef679);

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
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x3600e7,_0x3c91eb,_0x40af39){
this['parent'](_0x3600e7,_0x3c91eb,_0x40af39);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x3e2fb7){
console['log'](_0x3e2fb7);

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
var _0x2e89f5=ig['system']['context'];
_0x2e89f5['save']();
var _0x1e5014=ig['system']['width']/0x2,_0x472476=ig['system']['height']/0x2;
_0x2e89f5['translate'](_0x1e5014,_0x472476);
_0x2e89f5['rotate'](this['move']*Math['PI']/0xb4);
_0x2e89f5['beginPath']();
_0x2e89f5['moveTo'](0x0,0x0);
for(var _0x5b7b77=0x0,_0x4cf4be=0x1;
0x30>=_0x4cf4be;
_0x4cf4be+=0x1)_0x2e89f5['lineTo'](0x0+0x320*Math['cos'](0x2*_0x4cf4be*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x4cf4be*Math['PI']/0x30)),_0x5b7b77++,0x2==_0x5b7b77&&(_0x5b7b77=0x0,_0x2e89f5['lineTo'](0x0,0x0));
_0x2e89f5['translate'](-_0x1e5014,-_0x472476);
_0x1e5014=_0x2e89f5['createRadialGradient'](_0x1e5014,_0x472476,0x64,_0x1e5014,_0x472476,0xfa);
_0x1e5014['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x1e5014['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x2e89f5['fillStyle']=_0x1e5014;
_0x2e89f5['fill']();
_0x2e89f5['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x4f45dc,_0x11cd1e,_0x565b49){
this['parent'](_0x4f45dc,_0x11cd1e,_0x565b49);

},'ready':function(){
if(!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);

}catch(_0x316c71){
console['log'](_0x316c71);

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
var _0x464752=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x464752['addColorStop'](0x0,'#ffed94');
_0x464752['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x464752;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x3c889e){
this['objectArray']['push'](_0x3c889e);

},'clickObject':function(_0x15cdb9){
this['isFirstPressed']&&'function'==typeof _0x15cdb9['clicked']&&(_0x15cdb9['clicked'](),this['addToClickedObjectList'](_0x15cdb9));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x15cdb9['clicking']&&_0x15cdb9['clicking']();
this['isReleased']&&'function'==typeof _0x15cdb9['released']&&(_0x15cdb9['released'](),this['removeFromClickedObjectList'](_0x15cdb9));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x4b26fb=null,_0x1a7c2e=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x1a7c2e&&(_0x1a7c2e=this['objectArray'][a]['zIndex'],_0x4b26fb=this['objectArray'][a]);
if(null!=_0x4b26fb)null!=this['hoveringItem']?this['hoveringItem']!=_0x4b26fb&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x4b26fb['over']&&_0x4b26fb['over']()):'function'==typeof _0x4b26fb['over']&&_0x4b26fb['over'](),this['hoveringItem']=_0x4b26fb,this['clickObject'](_0x4b26fb),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x4b26fb=0x0;
_0x4b26fb<this['clickedObjectList']['length'];
_0x4b26fb++)_0x1a7c2e=this['clickedObjectList'][_0x4b26fb],'function'==typeof _0x1a7c2e['releasedOutside']&&_0x1a7c2e['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x2e70fd){
this['clickedObjectList']['push'](_0x2e70fd);

},'removeFromClickedObjectList':function(_0x1d6b90){
for(var _0x522da9=[],_0x426c6d=0x0;
_0x426c6d<this['clickedObjectList']['length'];
_0x426c6d++){
var _0xb14cd2=this['clickedObjectList'][_0x426c6d];
_0xb14cd2!=_0x1d6b90&&_0x522da9['push'](_0xb14cd2);

}this['clickedObjectList']=_0x522da9;

},'getSAT':function(){
this['refreshPos']();
this['pos']['x']+=ig['game']['screen']['x'];
this['pos']['y']+=ig['game']['screen']['y'];
var _0x52a464=[];
_0x52a464[0x0]={
'x':this['pos']['x'],'y':this['pos']['y']
};
_0x52a464[0x1]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']
};
_0x52a464[0x2]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']+this['size']['y']
};
_0x52a464[0x3]={
'x':this['pos']['x'],'y':this['pos']['y']+this['size']['y']
};
return new ig['SAT']['Shape'](_0x52a464);

},'getVertices':function(){
this['refreshPos']();
this['pos']['x']+=ig['game']['screen']['x'];
this['pos']['y']+=ig['game']['screen']['y'];
var _0x4a7fd4=[];
_0x4a7fd4[0x0]={
'x':this['pos']['x'],'y':this['pos']['y']
};
_0x4a7fd4[0x1]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']
};
_0x4a7fd4[0x2]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']+this['size']['y']
};
_0x4a7fd4[0x3]={
'x':this['pos']['x'],'y':this['pos']['y']+this['size']['y']
};
return _0x4a7fd4;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x4bcbff,_0x3dba8a,_0xaa871b){
this['parent'](_0x4bcbff,_0x3dba8a,_0xaa871b);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x5ee17b,_0x383af5,_0x297b8c){
this['parent'](_0x5ee17b,_0x383af5,_0x297b8c);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x15f771){
for(k in dynamicClickableEntityDivs)if(k==_0x15f771)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x7694e0,_0x433a11,_0x84f8b3){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x7694e0)?(ig['game']['showOverlay']([_0x7694e0]),$('#'+_0x7694e0)['find']('[href]')['attr']('href',_0x433a11)):this['createClickableOutboundLayer'](_0x7694e0,_0x433a11,'media/graphics/misc/invisible.png',_0x84f8b3));

},'createClickableOutboundLayer':function(_0x5058ae,_0x5e18ea,_0x1cd9ac,_0x50c37c){
var _0x382bb9=ig['$new']('div');
_0x382bb9['id']=_0x5058ae;
document['body']['appendChild'](_0x382bb9);
$('#'+_0x382bb9['id'])['css']('float','left');
$('#'+_0x382bb9['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x382bb9['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x382bb9['id'])['css']('position','absolute');
var _0x2c2b13=w/0x2-destW/0x2,_0x3f2c5d=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x382bb9['id'])['css']('left',this['pos']['x']),$('#'+_0x382bb9['id'])['css']('top',this['pos']['y'])):($('#'+_0x382bb9['id'])['css']('left',_0x2c2b13+this['pos']['x']*multiplier),$('#'+_0x382bb9['id'])['css']('top',_0x3f2c5d+this['pos']['y']*multiplier));
_0x50c37c?$('#'+_0x382bb9['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x5e18ea+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1cd9ac+'\x27></a>'):$('#'+_0x382bb9['id'])['html']('<a\x20href=\x27'+_0x5e18ea+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1cd9ac+'\x27></a>');
dynamicClickableEntityDivs[_0x5058ae]={

};
dynamicClickableEntityDivs[_0x5058ae]['width']=$('#'+_0x382bb9['id'])['width']();
dynamicClickableEntityDivs[_0x5058ae]['height']=$('#'+_0x382bb9['id'])['height']();
dynamicClickableEntityDivs[_0x5058ae]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x5058ae]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x4751e4=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x4751e4['length'];
i++)_0x4751e4[i]!=this&&(_0x4751e4[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x547d17=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x547d17['length'];
i++)_0x547d17[i]!=this&&(_0x547d17[i]['isSelected']=!0x1);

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
'childArr':[],'spawnEntity':function(_0x325c2d,_0x47faea,_0x30c135,_0x40d6f1){
_0x325c2d=ig['game']['spawnEntity'](_0x325c2d,this['pos']['x']+_0x47faea,this['pos']['y']+_0x30c135,_0x40d6f1);
_0x325c2d['childX']=_0x47faea;
_0x325c2d['childY']=_0x30c135;
this['childArr']['push'](_0x325c2d);
return _0x325c2d;

},'kill':function(){
for(var _0x689139=this['childArr']['length']-0x1;
0x0<=_0x689139;
_0x689139--)this['childArr']['pop']()['kill']();
this['childArr']=null;
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bg.shadow')['requires']('impact.entity')['defines'](function(){
EntityShadow=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x3c0,0x21c),'image':new ig['Image']('media/graphics/sprites/background/shadow.png'),'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0xe31263,_0x155bb4,_0x137799){
this['parent'](_0xe31263,_0x155bb4,_0x137799);

},'draw':function(){
this['context']=ig['system']['context'];
if(this['gAlpha']!=this['targetAlpha']){
this['context']['save']();
this['context']['globalAlpha']=this['lerp'](this['gAlpha'],this['targetAlpha'],0.1);
this['gAlpha']=this['context']['globalAlpha'];
var _0x3d4059=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x4a7345=ig['responsive']['fillScale'];
ig['responsive']['drawScaledImage'](this['image'],_0x3d4059['x'],_0x3d4059['y'],_0x4a7345,_0x4a7345,0.5,0.5);
this['context']['restore']();

}else _0x3d4059=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x4a7345=ig['responsive']['fillScale'],ig['responsive']['drawScaledImage'](this['image'],_0x3d4059['x'],_0x3d4059['y'],_0x4a7345,_0x4a7345,0.5,0.5);

},'lerp':function(_0x27a9b1,_0x2e4e45,_0x3edf1b){
return(0x1-_0x3edf1b)*_0x27a9b1+_0x3edf1b*_0x2e4e45;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bg.panel')['requires']('impact.entity')['defines'](function(){
EntityPanel=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x138,0x108),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/background/panel.png',0x138,0x108),'init':function(_0x71b489,_0x56aecd,_0x363463){
this['parent'](_0x71b489,_0x56aecd,_0x363463);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-home')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonHome=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/home-btn.png',0x54,0x58),'size':{
'x':0x54,'y':0x58
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x322206,_0x3b1d25,_0x2656c7){
this['parent'](_0x322206,_0x3b1d25,_0x2656c7);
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
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x85,0xd),'image':new ig['Image']('media/graphics/sprites/setting/slider-bar.png'),'percentage':0x1,'init':function(_0x507e17,_0x3d0e40,_0x4decf6){
this['parent'](_0x507e17,_0x3d0e40,_0x4decf6);

},'draw':function(){
this['parent']();
this['image']['draw'](this['pos']['x'],this['pos']['y'],0x0,0x0,this['size']['x']*this['percentage'],this['size']['y']);

},'updatePercentage':function(_0x2590cb){
this['percentage']=_0x2590cb;
0.01>=this['percentage']&&(this['percentage']=0.01);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.slider-frame')['requires']('impact.entity')['defines'](function(){
EntitySliderFrame=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x85,0xd),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/slider-frame.png',0x85,0xd),'init':function(_0x2f18f2,_0x27a03f,_0x39e382){
this['parent'](_0x2f18f2,_0x27a03f,_0x39e382);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.slider-knot')['requires']('impact.entity','game.entities.pointer')['defines'](function(){
EntitySliderKnot=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'centeredScale':!0x0,'size':new Vector2(0x15,0x15),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/slider-knot.png',0x16,0x16),'pointer':null,'isHolding':!0x1,'zIndex':0x17700,'minX':0x0,'maxX':0x0,'changeCallback':null,'sliderBar':null,'init':function(_0x4c6f31,_0x280d11,_0xda41c1){
this['parent'](_0x4c6f31,_0x280d11,_0xda41c1);
this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){
this['isHolding']=!0x0;
this['pointer']=this['clickedFinger']?this['clickedFinger']:ig['game']['getEntitiesByType'](EntityPointer)[0x0];

},'released':function(){
console['log']('Release\x20input');
this['isHolding']=!0x1;
this['pointer']=null;
this['changeCallback']&&this['changeCallback']((this['anchoredPositionX']-this['minX'])/(this['maxX']-this['minX']));

},'update':function(){
this['parent']();
if(this['isHolding']&&null!=this['pointer']){
this['anchoredPositionX']=(null!=this['pointer']['pos']?this['pointer']['pos']['x']:this['pointer']['x'])-0.5*ig['responsive']['width']-0xa;
this['checkLimit']();
var _0x31bd93=(this['anchoredPositionX']-this['minX'])/(this['maxX']-this['minX']);
this['sliderBar']&&this['sliderBar']['updatePercentage'](_0x31bd93);
(this['pointer']['isReleased']||ig['ua']['mobile']&&'up'==this['pointer']['state'])&&this['released']();

}
},'checkLimit':function(){
this['anchoredPositionX']<this['minX']?this['anchoredPositionX']=this['minX']:this['anchoredPositionX']>this['maxX']&&(this['anchoredPositionX']=this['maxX']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.icon-music')['requires']('impact.entity')['defines'](function(){
EntityIconMusic=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x2e,0x31),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/icon-music.png',0x2e,0x31),'init':function(_0x3fc479,_0x40da39,_0x4ae336){
this['parent'](_0x3fc479,_0x40da39,_0x4ae336);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.icon-sound')['requires']('impact.entity')['defines'](function(){
EntityIconSound=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x3a,0x2c),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/icon-sound.png',0x3a,0x2c),'init':function(_0x3a1d20,_0x374f4d,_0x17dd65){
this['parent'](_0x3a1d20,_0x374f4d,_0x17dd65);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.setting-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.controllers.popup-controller','game.entities.bg.shadow','game.entities.bg.panel','game.entities.buttons.button-home','game.entities.ui.slider-bar','game.entities.ui.slider-frame','game.entities.ui.slider-knot','game.entities.ui.icon-music','game.entities.ui.icon-sound')['defines'](function(){
EntitySettingController=EntityPopupController['extend']({
'init':function(_0x3d3639,_0x387589,_0x40e021){
this['parent'](_0x3d3639,_0x387589,_0x40e021);
this['spawnEntity'](EntityShadow,0x0,0x0,{

});
this['panel']=this['spawnEntity'](EntityPanel,0.5*ig['system']['width']-0x9c,0.5*ig['system']['height']-0xb6,{

});
this['title']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'museo','fontSize':0x28,'fontColor':'#fff','text':''+_STRINGS['Game']['Settings']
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
_0x3d3639=ig['game']['getMusicVolume']();
_0x387589=ig['game']['getSoundVolume']();
this['musicBar']['updatePercentage'](_0x3d3639);
this['soundBar']['updatePercentage'](_0x387589);
this['bgmKnot']['anchoredPositionX']=this['bgmKnot']['minX']+(this['bgmKnot']['maxX']-this['bgmKnot']['minX'])*_0x3d3639;
this['sfxKnot']['anchoredPositionX']=this['sfxKnot']['minX']+(this['sfxKnot']['maxX']-this['sfxKnot']['minX'])*_0x387589;

},'changeBGMVolume':function(_0x347a25){
ig['soundHandler']['bgmPlayer']['volume'](_0x347a25);
ig['game']['setMusicVolume'](_0x347a25);
console['log']('Change\x20bgm\x20:\x20'+_0x347a25);

},'changeSFXVolume':function(_0x2fe3ea){
ig['soundHandler']['sfxPlayer']['volume'](_0x2fe3ea);
ig['game']['setSoundVolume'](_0x2fe3ea);
console['log']('Change\x20sfx\x20:\x20'+_0x2fe3ea);

},'update':function(){
this['parent']();
var _0x51d5c9=1.75<ig['responsive']['fillScale']?1.75:ig['responsive']['fillScale'];
this['bgmKnot']['setScale'](_0x51d5c9,_0x51d5c9);
this['sfxKnot']['setScale'](_0x51d5c9,_0x51d5c9);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bg.background')['requires']('impact.entity')['defines'](function(){
EntityBackground=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x3c0,0x21c),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/background/background.png',0x3c0,0x21c),'image':new ig['Image']('media/graphics/sprites/background/background.png'),'center':null,'fillScale':null,'init':function(_0xa52b7b,_0x4daa19,_0x4ded31){
this['parent'](_0xa52b7b,_0x4daa19,_0x4ded31);
this['addAnim']('idle',0x1,[0x0]);

},'draw':function(){
this['parent']();
var _0x528e5f=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x3f4d27=ig['responsive']['fillScale'];
ig['responsive']['drawScaledImage'](this['image'],_0x528e5f['x'],_0x528e5f['y'],_0x3f4d27,_0x3f4d27,0.5,0.5);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.title')['requires']('impact.entity')['defines'](function(){
EntityTitle=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'centeredScale':!0x0,'size':new Vector2(0x1cc,0xe8),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/title.png',0x1cc,0xe8),'zIndex':0x32c8,'init':function(_0x999df8,_0x5aa522,_0x576da1){
this['parent'](_0x999df8,_0x5aa522,_0x576da1);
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
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x3d1127,_0x586878,_0x3f992a){
this['parent'](_0x3d1127,_0x586878,_0x3f992a);
this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){

},'clicking':function(){

},'released':function(){
this['isEnabled']&&(ig['soundHandler']['bgmPlayer']['stop'](),ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']),ig['soundHandler']['sfxPlayer']['play']('buttonSound'),ig['game']['titleController']['startTransitionOut']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-setting')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSetting=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/setting-btn.png',0x78,0x7c),'size':{
'x':0x78,'y':0x7c
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x51f5d6,_0x469a27,_0x807e24){
this['parent'](_0x51f5d6,_0x469a27,_0x807e24);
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
'playBtn':null,'settingBtn':null,'moreBtn':null,'fullscreenBtn':null,'settingPanel':null,'buttonEnabledTimer':null,'bgImage':new ig['Image']('media/graphics/sprites/background/background.png'),'init':function(_0xcf4547,_0x5d7c7c,_0x3d6793){
this['parent'](_0xcf4547,_0x5d7c7c,_0x3d6793);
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

},'setMoveTween':function(_0x2c521b,_0x24a967,_0x29c47e,_0xb0e1d1,_0x249bde,_0x2aa1ec){
null==_0x2aa1ec&&(_0x2aa1ec=ig['Tween']['Easing']['Back']['EaseOut']);
_0x2c521b['tween']({
'anchoredPositionX':_0x24a967,'anchoredPositionY':_0x29c47e
},_0xb0e1d1,{
'delay':_0x249bde,'easing':_0x2aa1ec
})['start']();

},'setScaleTween':function(_0xcb9934,_0x49e4bc,_0x56a55e,_0x3e03a9){
_0xcb9934['tween']({
'scale':{
'x':_0x49e4bc,'y':_0x49e4bc
}
},_0x56a55e,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0xcb9934),'delay':_0x3e03a9,'easing':ig['Tween']['Easing']['Back']['EaseOut']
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
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/resume-btn.png',0x54,0x58),'size':{
'x':0x54,'y':0x58
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x428ae4,_0x11e930,_0x5600d5){
this['parent'](_0x428ae4,_0x11e930,_0x5600d5);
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
'init':function(_0x2c3597,_0x2d8c1d,_0x29966d){
this['parent'](_0x2c3597,_0x2d8c1d,_0x29966d);
this['spawnEntity'](EntityShadow,0x0,0x0,{

});
this['panel']=this['spawnEntity'](EntityPanel,0.5*ig['system']['width']-0x9c,0.5*ig['system']['height']-0xb6,{

});
this['title']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'museo','fontSize':0x28,'fontColor':'#fff','text':''+_STRINGS['Game']['Paused']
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
_0x2c3597=ig['game']['getMusicVolume']();
_0x2d8c1d=ig['game']['getSoundVolume']();
this['musicBar']['updatePercentage'](_0x2c3597);
this['soundBar']['updatePercentage'](_0x2d8c1d);
this['bgmKnot']['anchoredPositionX']=this['bgmKnot']['minX']+(this['bgmKnot']['maxX']-this['bgmKnot']['minX'])*_0x2c3597;
this['sfxKnot']['anchoredPositionX']=this['sfxKnot']['minX']+(this['sfxKnot']['maxX']-this['sfxKnot']['minX'])*_0x2d8c1d;

},'changeBGMVolume':function(_0x44f3ef){
ig['soundHandler']['bgmPlayer']['volume'](_0x44f3ef);
ig['game']['setMusicVolume'](_0x44f3ef);

},'changeSFXVolume':function(_0x205609){
ig['soundHandler']['sfxPlayer']['volume'](_0x205609);
ig['game']['setSoundVolume'](_0x205609);

},'update':function(){
this['parent']();
var _0x46eb42=1.75<ig['responsive']['fillScale']?1.75:ig['responsive']['fillScale'];
this['bgmKnot']['setScale'](_0x46eb42,_0x46eb42);
this['sfxKnot']['setScale'](_0x46eb42,_0x46eb42);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.text')['requires']('impact.entity')['defines'](function(){
EntityText=ig['Entity']['extend']({
'text':'','size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(255,\x20255,\x20255,\x200.5)','zIndex':0x2710,'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x53226b,_0x5c8af8,_0x3e8b38){
this['parent'](_0x53226b,_0x5c8af8,_0x3e8b38);
'undefined'==typeof wm&&_0x3e8b38&&(this['name']=_0x3e8b38['name'],this['useLanguageFile']=_0x3e8b38['useLanguageFile'],this['languageFileSectionName']=_0x3e8b38['languageFileSectionName'],this['text']=eval(this['useLanguageFile'])?ig['game']['language']['selected'][this['languageFileSectionName']][_0x3e8b38['text']]:_0x3e8b38['text'],this['fontSize']=_0x3e8b38['fontSize'],this['fontSize']||(this['fontSize']='24'),this['fontStyle']=_0x3e8b38['fontStyle'],this['fontStyle']||(this['fontStyle']='Arial'),this['fontWeight']=_0x3e8b38['fontWeight'],this['fontWeight']||(this['fontWeight']='bold'),this['fontColor']=_0x3e8b38['fontColor'],this['fontColor']||(this['fontColor']='#e8571d'),this['backgroundBorderColor']=_0x3e8b38['backgroundBorderColor'],this['backgroundColor']=_0x3e8b38['backgroundColor'],this['backgroundHeight']=_0x3e8b38['backgroundHeight']);

},'update':function(){
this['parent']();
0x0==this['gAlpha']&&this['gAlpha']==this['targetAlpha']&&this['kill']();

},'draw':function(){
this['backgroundBorderColor']&&(ig['system']['context']['fillStyle']=this['backgroundBorderColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa-0x5,ig['system']['width'],this['backgroundHeight']+0xa));
this['backgroundColor']&&(ig['system']['context']['fillStyle']=this['backgroundColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa,ig['system']['width'],this['backgroundHeight']));
'undefined'==typeof wm&&(this['gAlpha']!=this['targetAlpha']?(this['context']=ig['system']['context'],this['context']['save'](),this['context']['globalAlpha']=this['lerp'](this['gAlpha'],this['targetAlpha'],0.1),this['gAlpha']=this['context']['globalAlpha'],ig['system']['context']['fillStyle']=this['fontColor'],ig['system']['context']['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],ig['system']['context']['fillText'](this['text'],this['pos']['x']-ig['system']['context']['measureText'](this['text'])['width']/0x2,this['pos']['y']+this['size']['y']),this['parent'](),this['context']['restore']()):(this['parent'](),ig['system']['context']['fillStyle']=this['fontColor'],ig['system']['context']['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],ig['system']['context']['fillText'](this['text'],this['pos']['x']-ig['system']['context']['measureText'](this['text'])['width']/0x2,this['pos']['y']+this['size']['y'])));

},'lerp':function(_0x4bc547,_0x47d446,_0x5c2eea){
return(0x1-_0x5c2eea)*_0x4bc547+_0x5c2eea*_0x47d446;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-replay')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonReplay=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/result/replay-btn.png',0x54,0x54),'size':{
'x':0x54,'y':0x54
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x7d27d,_0x5a6a40,_0x2963e9){
this['parent'](_0x7d27d,_0x5a6a40,_0x2963e9);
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
'scoreTxt':null,'bestTxt':null,'init':function(_0x427c48,_0x296773,_0x2c9c55){
this['parent'](_0x427c48,_0x296773,_0x2c9c55);
this['spawnEntity'](EntityShadow,0x0,0x0,{

});
this['titleTxt']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.15*ig['system']['height'],{
'fontStyle':'museo','fontSize':0x3c,'fontColor':'#f6ff1b','text':''+_STRINGS['Game']['TimesUp']
});
this['scoreTitleTxt']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.31*ig['system']['height'],{
'fontStyle':'museo','fontSize':0x28,'fontColor':'#f6ff1b','text':''+_STRINGS['Game']['Score']
});
this['bestTitleTxt']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.56*ig['system']['height'],{
'fontStyle':'museo','fontSize':0x28,'fontColor':'#f6ff1b','text':''+_STRINGS['Game']['Best']
});
this['scoreTxt']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],0.42*ig['system']['height'],{
'fontStyle':'museo','fontSize':0x3c,'fontColor':'#ffffff','text':''+this['score']
});
this['bestTxt']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],0.63*ig['system']['height'],{
'fontStyle':'museo','fontSize':0x23,'fontColor':'#ffffff','text':''+this['best']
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
'checkAgainst':ig['Entity']['TYPE']['NONE'],'centeredScale':!0x0,'size':new Vector2(0xc8,0x3c),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/time-box.png',0xc8,0x3c),'init':function(_0x12e86d,_0x4c542c,_0x33cab8){
this['parent'](_0x12e86d,_0x4c542c,_0x33cab8);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-pause')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPause=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x1,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/pause-btn.png',0x32,0x34),'size':{
'x':0x32,'y':0x34
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x406958,_0x333d2f,_0x1f771f){
this['parent'](_0x406958,_0x333d2f,_0x1f771f);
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
'type':ig['Entity']['TYPE']['NONE'],'checkAgainst':ig['Entity']['TYPE']['NONE'],'zIndex':0x2710,'centeredScale':!0x0,'size':new Vector2(0x5a,0x50),'animSheetArr':[new ig['AnimationSheet']('media/graphics/sprites/game/hat.png',0x5a,0x50),new ig['AnimationSheet']('media/graphics/sprites/game/construction-hat.png',0x5a,0x50),new ig['AnimationSheet']('media/graphics/sprites/game/armored-helmet.png',0x5a,0x50)],'frog':null,'gAlpha':0x1,'targetAlpha':0x1,'init':function(_0x2583a1,_0x172f49,_0x4d4455){
this['parent'](_0x2583a1,_0x172f49,_0x4d4455);
0x1==this['type']?(this['animSheet']=this['animSheetArr'][0x0],this['addAnim']('1',0x1,[0x0])):0x2==this['type']?(this['animSheet']=this['animSheetArr'][0x1],this['addAnim']('1',0x1,[0x1]),this['addAnim']('2',0x1,[0x0])):0x3==this['type']&&(this['animSheet']=this['animSheetArr'][0x2],this['addAnim']('1',0x1,[0x2]),this['addAnim']('2',0x1,[0x1]),this['addAnim']('3',0x1,[0x0]));
this['pos']['x']-=0x2d;
this['pos']['y']-=0x2d;
this['updateState'](this['type']);

},'update':function(){
this['parent']();
this['isHidden']()&&(this['frog']=null,this['kill']());

},'draw':function(){
this['context']=ig['system']['context'];
this['gAlpha']!=this['targetAlpha']?(this['context']['save'](),this['context']['globalAlpha']=this['lerp'](this['gAlpha'],this['targetAlpha'],0.1),this['gAlpha']=this['context']['globalAlpha'],this['parent'](),this['context']['restore']()):this['parent']();

},'clicked':function(){
this['frog']&&null==this['clickedFinger']&&this['frog']['clicked']();

},'updateState':function(_0x2424f7){
this['currentAnim']=this['anims'][_0x2424f7];

},'lerp':function(_0x52237b,_0x4f72bc,_0x36ede0){
return(0x1-_0x36ede0)*_0x52237b+_0x36ede0*_0x4f72bc;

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
'checkAgainst':ig['Entity']['TYPE']['NONE'],'zIndex':0x4e20,'size':new Vector2(0x12c,0x10b),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/smoke.png',0x12c,0x10b),'init':function(_0x31fe8f,_0x588453,_0x1df678){
this['parent'](_0x31fe8f,_0x588453,_0x1df678);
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
'type':ig['Entity']['TYPE']['A'],'zIndex':0x1388,'score':0x1,'centeredScale':!0x0,'size':new Vector2(0x5a,0x50),'animSheet1':new ig['AnimationSheet']('media/graphics/sprites/game/frog1.png',0x5a,0x50),'animSheet2':new ig['AnimationSheet']('media/graphics/sprites/game/frog2.png',0x5a,0x50),'hat':null,'init':function(_0x369103,_0x3999f4,_0x2c8dcf){
this['parent'](_0x369103,_0x3999f4,_0x2c8dcf);
this['score']=this['health'];
0x1<this['health']&&(this['hat']=ig['game']['spawnEntity'](EntityHat,this['pos']['x'],this['pos']['y'],{
'type':this['health']-0x1,'frog':this
}),console['log']('Create\x20hat'));

},'changeSprite':function(_0x68e7cc){
this['animSheet']=new ig['AnimationSheet']('media/graphics/sprites/game/frog'+_0x68e7cc+'.png',0x5a,0x50);
this['addAnim']('idle',0x1,[0x0]);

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
'tutorialTxt':null,'timeTxt':null,'scoreTxt':null,'pauseBtn':null,'frogArr':[],'pausePanel':null,'resultPanel':null,'isPaused':!0x1,'time':0x1f,'score':0x0,'level':0x0,'frogSpawnTimer':null,'init':function(_0x2aa46a,_0x52c382,_0x249bda){
this['parent'](_0x2aa46a,_0x52c382,_0x249bda);
ig['game']['titleController']=null;
ig['game']['gameController']=this;
ig['game']['spawnEntity'](EntityBackground,0x0,0x0,{

});
this['timeBox']=ig['game']['spawnEntity'](EntityTimeBox,-0x64,0xa,{

});
this['timeTxt']=ig['game']['spawnEntity'](EntityText,-0xa,0x12,{
'fontStyle':'museo','text':'00:30','fontSize':0x20,'fontColor':'fff'
});
this['scoreTxt']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],-0x1e,{
'fontStyle':'museo','fontSize':0x3c,'text':'0','fontColor':'#66cc33'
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

},'setMoveTween':function(_0xac0b4e,_0x2484cc,_0x16b618,_0x53ace7,_0xae0722,_0x360a07){
null==_0x360a07&&(_0x360a07=ig['Tween']['Easing']['Back']['EaseOut']);
_0xac0b4e['tween']({
'anchoredPositionX':_0x2484cc,'anchoredPositionY':_0x16b618
},_0x53ace7,{
'delay':_0xae0722,'easing':_0x360a07
})['start']();

},'setScaleTween':function(_0x1f1f75,_0x3d408f,_0x5f2b7a,_0x1f324e){
_0x3d408f=_0x1f1f75['tween']({
'scale':{
'x':_0x3d408f,'y':_0x3d408f
}
},_0x5f2b7a,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x1f1f75),'onComplete':function(){
this['tempTween']=null;
0x0==this['scale']['x']&&0x0==this['scale']['y']&&this['kill']();

}['bind'](_0x1f1f75),'delay':_0x1f324e,'easing':ig['Tween']['Easing']['Back']['EaseOut']
});
_0x3d408f['start']();
_0x1f1f75['tempTween']=_0x3d408f;

},'showTutorial':function(){
this['tutorialTxt']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],0.2*ig['system']['height'],{
'fontStyle':'museo','fontSize':0x2a,'text':ig['ua']['mobile']?_STRINGS['Game']['TutorialMobile']:_STRINGS['Game']['TutorialDesktop'],'zIndex':0x7530,'fontColor':'#e8571d'
});
this['tutorialTxt2']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],0.2*ig['system']['height'],{
'fontStyle':'museo','fontSize':0x2a,'text':_STRINGS['Game']['TutorialToPopIt'],'zIndex':0x7530,'fontColor':'#e8571d'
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
for(var _0x1678a4=this['getDifficultySetting'](),_0x36d50e=ig['responsive']['width']*(window['innerHeight']>window['innerWidth']?0.55:0.5)-0x32*_0x1678a4['colCount']*_0x1678a4['targetScale'],_0x4e28d4=0.57*ig['responsive']['height']-0x2d*_0x1678a4['rowCount']*_0x1678a4['targetScale'],_0x1b08a0=0x0;
_0x1b08a0<this['frogArr']['length'];
_0x1b08a0++){
var _0x11147c=this['frogArr'][_0x1b08a0];
if(null!=_0x11147c){
var _0x1d506b=_0x36d50e+0x64*_0x1678a4['targetScale']*Math['floor'](_0x1b08a0/_0x1678a4['rowCount']),_0x345a4e=_0x4e28d4+0x5a*_0x1678a4['targetScale']*Math['floor'](_0x1b08a0%_0x1678a4['rowCount']);
_0x11147c['setAnchoredPosition'](_0x1d506b-0.5*ig['responsive']['width'],_0x345a4e-0.5*ig['responsive']['height'],'center-middle');
_0x11147c['hat']&&_0x11147c['hat']['setAnchoredPosition'](_0x1d506b-0.5*ig['responsive']['width'],_0x345a4e-0.5*ig['responsive']['height'],'center-middle');
null==_0x11147c['tempTween']&&(_0x11147c['setScale'](_0x1678a4['targetScale'],_0x1678a4['targetScale']),_0x11147c['hat']&&_0x11147c['hat']['setScale'](_0x1678a4['targetScale'],_0x1678a4['targetScale']));

}
}
},'addScore':function(_0x420fc8){
this['score']+=_0x420fc8;
this['scoreTxt']['text']=''+this['score'];

},'addTime':function(_0x211be4){
this['time']+=_0x211be4;
0x3c<this['time']&&(this['time']=0x3c);
ig['soundHandler']['sfxPlayer']['play']('bonusSound');
this['showVanishingText']('+'+_0x211be4+'\x20'+_STRINGS['Game']['Seconds'],0.5*ig['system']['width'],0.2*ig['system']['height'],0x1,0x1);
this['timeTxt']['text']='00:'+(0xa>Math['floor'](this['time'])?'0'+Math['floor'](this['time']):Math['floor'](this['time']));

},'removeFrog':function(_0xf1881f){
var _0x5ee4cd=this['frogArr']['indexOf'](_0xf1881f);
this['frogArr']['splice'](_0x5ee4cd,0x1,null);
ig['game']['spawnEntity'](EntitySmoke,_0xf1881f['pos']['x']-0x78,_0xf1881f['pos']['y']-0x64,{

});
this['addScore'](_0xf1881f['score']);
for(_0x5ee4cd=_0xf1881f=0x0;
_0x5ee4cd<this['frogArr']['length'];
_0x5ee4cd++)null!=this['frogArr'][_0x5ee4cd]&&_0xf1881f++;
0x0==_0xf1881f&&(this['frogArr']=[],null!=this['tutorialTxt']&&(this['tutorialTxt']['kill'](),this['tutorialTxt2']['kill'](),this['tutorialTxt2']=this['tutorialTxt']=null,this['showVanishingText'](''+_STRINGS['Game']['TutorialEnd'],0.5*ig['system']['width'],0.2*ig['system']['height'],0x1,0x1)),this['frogSpawnTimer']=new ig['Timer'](0x1));

},'nextLevel':function(){
0x0==this['level']%0x3&&0x0!=this['level']&&this['addTime'](0xa);
this['level']++;
for(var _0x2477a2=this['getDifficultySetting'](),_0xe753d8=ig['responsive']['width']*(window['innerHeight']>window['innerWidth']?0.55:0.5)-0x32*_0x2477a2['colCount']*_0x2477a2['targetScale'],_0x192ffa=0.57*ig['responsive']['height']-0x2d*_0x2477a2['rowCount']*_0x2477a2['targetScale'],_0x2e0f6a=0x0,_0x392af1=Math['floor'](0x8*Math['random']())+0x1,_0xa1b9d2=Math['floor'](0x8*Math['random']())+0x1,_0x1f61d1=0x0;
_0x1f61d1<_0x2477a2['frogCount'];
_0x1f61d1++){
var _0x3d8b00=_0xe753d8+0x64*_0x2477a2['targetScale']*Math['floor'](_0x1f61d1/_0x2477a2['rowCount']),_0x45cfae=_0x192ffa+0x5a*_0x2477a2['targetScale']*Math['floor'](_0x1f61d1%_0x2477a2['rowCount']),_0x214ce7=_0x2477a2['typeArr'][Math['floor'](Math['random']()*_0x2477a2['typeArr']['length'])];
0x1<_0x214ce7&&_0x2e0f6a++;
_0x2e0f6a>0.3*_0x2477a2['frogCount']&&(_0x214ce7=0x1);
_0x214ce7=ig['game']['spawnEntity'](EntityFrog,_0x3d8b00,_0x45cfae,{
'health':_0x214ce7
});
_0x214ce7['changeSprite'](0.5<Math['random']()?_0x392af1:_0xa1b9d2);
_0x214ce7['setAnchoredPosition'](_0x3d8b00-0.5*ig['responsive']['width'],_0x45cfae-0.5*ig['responsive']['height'],'center-middle');
_0x214ce7['hat']&&_0x214ce7['hat']['setAnchoredPosition'](_0x3d8b00-0.5*ig['responsive']['width']+0x5,_0x45cfae-0.5*ig['responsive']['height']-0xa,'center-middle');
_0x214ce7['setScale'](0.01,0.01);
this['setScaleTween'](_0x214ce7,_0x2477a2['targetScale'],0.5,0.05*_0x1f61d1);
_0x214ce7['hat']&&(_0x214ce7['hat']['setScale'](0.01,0.01),this['setScaleTween'](_0x214ce7['hat'],_0x2477a2['targetScale'],0.5,0.05*_0x1f61d1));
this['frogArr']['push'](_0x214ce7);

}ig['game']['sortEntitiesDeferred']();

},'getDifficultySetting':function(){
var _0x1fdf56={

};
for(_0x1fdf56['frogCount']=0x1*this['level'];
this['isPrime'](_0x1fdf56['frogCount'])||0x1a==_0x1fdf56['frogCount'];
)_0x1fdf56['frogCount']++;
0x1e<_0x1fdf56['frogCount']&&(_0x1fdf56['frogCount']=0x1e);
_0x1fdf56['typeArr']=[0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1];
for(var _0x169cf3=0x0;
0xa>_0x169cf3;
_0x169cf3++){
var _0x2f84de=_0x169cf3*this['level'],_0x2f84de=0x5a<_0x2f84de?0x4:0x3c<_0x2f84de?0x3:0x1e<_0x2f84de?0x2:0x1;
_0x1fdf56['typeArr'][_0x169cf3]=_0x2f84de;

}_0x1fdf56['rowCount']=Math['sqrt'](_0x1fdf56['frogCount']);
if(0x0<_0x1fdf56['rowCount']%0x1){
for(_0x169cf3=_0x2f84de=Math['floor'](_0x1fdf56['rowCount']);
_0x169cf3<=_0x1fdf56['frogCount'];
_0x169cf3++)if(0x0==_0x1fdf56['frogCount']/_0x169cf3%0x1){
_0x2f84de=_0x169cf3;
break;

}_0x1fdf56['rowCount']=_0x2f84de;

}0x3>=this['level']&&(_0x1fdf56['rowCount']=0x1);
_0x1fdf56['colCount']=_0x1fdf56['frogCount']/_0x1fdf56['rowCount'];
window['innerHeight']>window['innerWidth']?(_0x1fdf56['colCount']>_0x1fdf56['rowCount']&&(_0x169cf3=_0x1fdf56['rowCount'],_0x1fdf56['rowCount']=_0x1fdf56['colCount'],_0x1fdf56['colCount']=_0x169cf3),_0x1fdf56['targetScale']=1.4<ig['responsive']['fillScale']?1.4:ig['responsive']['fillScale']):(_0x1fdf56['rowCount']>_0x1fdf56['colCount']&&(_0x169cf3=_0x1fdf56['rowCount'],_0x1fdf56['rowCount']=_0x1fdf56['colCount'],_0x1fdf56['colCount']=_0x169cf3),_0x1fdf56['targetScale']=0x1<ig['responsive']['fillScale']?0x1:ig['responsive']['fillScale']);
return _0x1fdf56;

},'isPrime':function(_0x3fa370){
for(var _0x31102e=0x2;
_0x31102e<_0x3fa370;
_0x31102e++)if(0x0===_0x3fa370%_0x31102e)return!0x1;
return 0x1<_0x3fa370;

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
for(var _0x4fcdcf=this['frogArr']['length']-0x1;
0x0<=_0x4fcdcf;
_0x4fcdcf--){
var _0x510c54=this['frogArr']['pop']();
null!=_0x510c54&&(this['setScaleTween'](_0x510c54,0x0,0x1,0x0),_0x510c54['hat']&&this['setScaleTween'](_0x510c54['hat'],0x0,0x1,0x0));

}_0x4fcdcf=ig['game']['getHighscore']();
this['score']>_0x4fcdcf&&(_0x4fcdcf=this['score'],ig['game']['setHighscore'](_0x4fcdcf));
this['resultPanel']=ig['game']['spawnEntity'](EntityResultController,0x0,0x0,{
'score':this['score'],'best':_0x4fcdcf
});

},'showVanishingText':function(_0x2550ca,_0x55e188,_0x502b29,_0x15b6ed,_0x3eee46,_0x586053){
null==_0x586053&&(_0x586053='#e8571d');
var _0x38e4cb=ig['game']['spawnEntity'](EntityText,_0x55e188,_0x502b29,{
'fontStyle':'museo','fontSize':0x2a,'fontColor':_0x586053,'text':_0x2550ca,'zIndex':0x7530
});
_0x38e4cb['setAnchoredPosition'](0x0,0x78,'top-center');
_0x38e4cb['tween']({
'pos':{
'x':_0x55e188,'y':_0x502b29
}
},_0x3eee46,{
'onComplete':function(){
_0x38e4cb['targetAlpha']=0x0;

}['bind'](this),'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'delay':_0x15b6ed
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
'name':'mjs-pop-the-bug','version':'1.0.0','frameworkVersion':'1.0.7','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['finalize']();
this['collision']=new ig['Collision']();
var _0x132e41=ig['game']['getMusicVolume']();
var _0x26112e=ig['game']['getSoundVolume']();
ig['soundHandler']['bgmPlayer']['volume'](_0x132e41);
ig['soundHandler']['sfxPlayer']['volume'](_0x26112e);

},'initData':function(){
return this['sessionData']={
'sound':0x1,'music':0x1,'highscore':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x1d503b=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x1d503b,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x1d503b);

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

}catch(_0x11c768){
console['log'](_0x11c768);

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

}catch(_0x15921d){
console['log'](_0x15921d);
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

},'showOverlay':function(_0x54fb65){
for(i=0x0;
i<_0x54fb65['length'];
i++){
if($('#'+_0x54fb65[i]))$('#'+_0x54fb65[i])['show']();
if(document['getElementById'](_0x54fb65[i]))document['getElementById'](_0x54fb65[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x535814){
for(i=0x0;
i<_0x535814['length'];
i++){
if($('#'+_0x535814[i]))$('#'+_0x535814[i])['hide']();
if(document['getElementById'](_0x535814[i]))document['getElementById'](_0x535814[i])['style']['visibility']='hidden';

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
for(var _0x3b1d7a=0x0;
_0x3b1d7a<this['entities']['length'];
_0x3b1d7a++){
if(this['entities'][_0x3b1d7a]['ignorePause']){
this['entities'][_0x3b1d7a]['update']();

}
}
},'checkWhilePaused':function(){
var _0x1e8731={

};
for(var _0x530b89=0x0;
_0x530b89<this['entities']['length'];
_0x530b89++){
var _0x566895=this['entities'][_0x530b89];
if(_0x566895['ignorePause']){
if(_0x566895['type']==ig['Entity']['TYPE']['NONE']&&_0x566895['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x566895['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x10b7d1={

},_0x2e2770=Math['floor'](_0x566895['pos']['x']/this['cellSize']),_0x52c0bb=Math['floor'](_0x566895['pos']['y']/this['cellSize']),_0x3e7d63=Math['floor']((_0x566895['pos']['x']+_0x566895['size']['x'])/this['cellSize'])+0x1,_0xde1544=Math['floor']((_0x566895['pos']['y']+_0x566895['size']['y'])/this['cellSize'])+0x1;
for(var _0x308725=_0x2e2770;
_0x308725<_0x3e7d63;
_0x308725++){
for(var _0x421639=_0x52c0bb;
_0x421639<_0xde1544;
_0x421639++){
if(!_0x1e8731[_0x308725]){
_0x1e8731[_0x308725]={

};
_0x1e8731[_0x308725][_0x421639]=[_0x566895];

}else if(!_0x1e8731[_0x308725][_0x421639]){
_0x1e8731[_0x308725][_0x421639]=[_0x566895];

}else{
var _0x4544de=_0x1e8731[_0x308725][_0x421639];
for(var _0x13fb7b=0x0;
_0x13fb7b<_0x4544de['length'];
_0x13fb7b++){
if(_0x566895['touches'](_0x4544de[_0x13fb7b])&&!_0x10b7d1[_0x4544de[_0x13fb7b]['id']]){
_0x10b7d1[_0x4544de[_0x13fb7b]['id']]=!![];
ig['Entity']['checkPair'](_0x566895,_0x4544de[_0x13fb7b]);

}
}_0x4544de['push'](_0x566895);

}
}
}
}
}
},'draw':function(){
this['parent']();
this['dctf']();

},'dctf':function(){
var _0x4e7427=document['querySelector']('canvas');
_0x4e7427['style']['letterSpacing']='0em';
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
_0x4e7427['style']['letterSpacing']='0.2em';

},'clearCanvas':function(_0xe2ce10,_0x4681aa,_0x29d278){
var _0x529512=_0xe2ce10['canvas'];
_0xe2ce10['clearRect'](0x0,0x0,_0x4681aa,_0x29d278);
_0x529512['style']['display']='none';
_0x529512['offsetHeight'];
_0x529512['style']['display']='inherit';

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
},'debugCL':function(_0x3fa091){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x3fa091);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x3fa091);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x3fa091);

}this['debugLine']++;

}console['log'](_0x3fa091);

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
},'setHighscore':function(_0x59ad2f){
ig['game']['save']('highscore',_0x59ad2f);

},'getHighscore':function(){
var _0xa97d1=ig['game']['load']('highscore');
if(_0xa97d1==null)_0xa97d1=0x1;
return _0xa97d1;

},'setSoundVolume':function(_0x1365c1){
ig['game']['save']('sound',_0x1365c1);

},'getSoundVolume':function(){
var _0x19af2f=ig['game']['load']('sound');
if(_0x19af2f==null)_0x19af2f=0x1;
return _0x19af2f;

},'setMusicVolume':function(_0x196dcf){
ig['game']['save']('music',_0x196dcf);

},'getMusicVolume':function(){
var _0x477b08=ig['game']['load']('music');
if(_0x477b08==null)_0x477b08=0x1;
return _0x477b08;

}
});
ig['domHandler']=null;
ig['domHandler']=new ig['DomHandler']();
ig['domHandler']['forcedDeviceDetection']();
ig['domHandler']['forcedDeviceRotation']();
ig['apiHandler']=new ig['ApiHandler']();
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x37a45c=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x37a45c,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x37a45c,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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

