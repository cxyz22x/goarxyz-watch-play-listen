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
'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','Score':'Score','Time':'Time','HowToPlay':'HOW\x20TO\x20PLAY','Tutorial11':'Drag\x20the\x20paddle','Tutorial12':'to\x20hit\x20the\x20ball','Tutorial21':'Hit\x20slowly\x20or\x20quickly','Tutorial22':'to\x20control\x20ball\x20speed','Tutorial31':'To\x20get\x20more\x20spin,','Tutorial32':'drag\x20the\x20paddle\x20sideways','Tutorial33':'after\x20hitting\x20the\x20ball'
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
'Enabled':!0x1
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
var _0x5ad4c0=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x548110=_0x5ad4c0['MobileAdInGamePreroll'],_0x45416b=_0x548110+_0x5ad4c0['MobileAdInGamePreroll2'],_0x5ad4c0=_0x45416b+_0x5ad4c0['MobileAdInGamePreroll3'],_0x42bc11=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x42bc11);
_0x42bc11<=_0x548110?this['selectedOverlayName']='MobileAdInGamePreroll':_0x42bc11<=_0x45416b?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x42bc11<=_0x5ad4c0&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x404bc5){
var _0x2e2c09=_0x404bc5,_0x8c8aad=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x2e2c09+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x2e2c09--;
0x0>_0x2e2c09&&(clearInterval(_0x8c8aad),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x25d040=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x2666ac=_0x25d040['MobileAdInGameHeader'],_0x5a510d=_0x2666ac+_0x25d040['MobileAdInGameHeader2'],_0x25d040=_0x5a510d+_0x25d040['MobileAdInGameHeader3'],_0x230b76=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x230b76);
_0x230b76<=_0x2666ac?this['selectedOverlayName']='MobileAdInGameHeader':_0x230b76<=_0x5a510d?this['selectedOverlayName']='MobileAdInGameHeader2':_0x230b76<=_0x25d040&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0xe6a487){
var _0x16b28a=setInterval(function(){
_0xe6a487--;
0x0>_0xe6a487&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x16b28a));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x32cbe5=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x1a9ae0=_0x32cbe5['MobileAdInGameFooter'],_0x38304a=_0x1a9ae0+_0x32cbe5['MobileAdInGameFooter2'],_0x32cbe5=_0x38304a+_0x32cbe5['MobileAdInGameFooter3'],_0x512ad7=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x512ad7);
_0x512ad7<=_0x1a9ae0?this['selectedOverlayName']='MobileAdInGameFooter':_0x512ad7<=_0x38304a?this['selectedOverlayName']='MobileAdInGameFooter2':_0x512ad7<=_0x32cbe5&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x3c1733){
var _0x1fb872=setInterval(function(){
_0x3c1733--;
0x0>_0x3c1733&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x1fb872));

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
var _0x3a9a63=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x2cef6e=_0x3a9a63['MobileAdInGameEnd'],_0x552a87=_0x2cef6e+_0x3a9a63['MobileAdInGameEnd2'],_0x3a9a63=_0x552a87+_0x3a9a63['MobileAdInGameEnd3'],_0x12b5f8=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x12b5f8);
_0x12b5f8<=_0x2cef6e?this['selectedOverlayName']='MobileAdInGameEnd':_0x12b5f8<=_0x552a87?this['selectedOverlayName']='MobileAdInGameEnd2':_0x12b5f8<=_0x3a9a63&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x4ff25a){
var _0x52f38d=_0x4ff25a,_0x14a9e3=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x52f38d+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x52f38d--;
0x0>_0x52f38d&&(clearInterval(_0x14a9e3),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x52dae5,_0x5bb4ad){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x52dae5['document']?_0x5bb4ad(_0x52dae5,!0x0):function(_0x11499d){
if(!_0x11499d['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x5bb4ad(_0x11499d);

}:_0x5bb4ad(_0x52dae5);

}('undefined'!=typeof window?window:this,function(_0x55bedc,_0x33ddd2){
function _0x4fecc2(_0x13efa2,_0x57d15e){
_0x57d15e=_0x57d15e||_0x11256a;
var _0x4b046e=_0x57d15e['createElement']('script');
_0x4b046e['text']=_0x13efa2;
_0x57d15e['head']['appendChild'](_0x4b046e)['parentNode']['removeChild'](_0x4b046e);

}function _0x33ca69(_0x484cf6){
var _0x2931a8=!!_0x484cf6&&'length'in _0x484cf6&&_0x484cf6['length'],_0x1edad5=_0x16dfc6['type'](_0x484cf6);
return'function'!==_0x1edad5&&!_0x16dfc6['isWindow'](_0x484cf6)&&('array'===_0x1edad5||0x0===_0x2931a8||'number'==typeof _0x2931a8&&0x0<_0x2931a8&&_0x2931a8-0x1 in _0x484cf6);

}function _0x133102(_0x5e744a,_0x183b8b){
return _0x5e744a['nodeName']&&_0x5e744a['nodeName']['toLowerCase']()===_0x183b8b['toLowerCase']();

}function _0x185e2d(_0x8630c4,_0x16f7e8,_0xf0cb66){
return _0x16dfc6['isFunction'](_0x16f7e8)?_0x16dfc6['grep'](_0x8630c4,function(_0xf0e5e9,_0xde066e){
return!!_0x16f7e8['call'](_0xf0e5e9,_0xde066e,_0xf0e5e9)!==_0xf0cb66;

}):_0x16f7e8['nodeType']?_0x16dfc6['grep'](_0x8630c4,function(_0x48f7a5){
return _0x48f7a5===_0x16f7e8!==_0xf0cb66;

}):'string'!=typeof _0x16f7e8?_0x16dfc6['grep'](_0x8630c4,function(_0x132c3a){
return-0x1<_0x232495['call'](_0x16f7e8,_0x132c3a)!==_0xf0cb66;

}):_0x2fa285['test'](_0x16f7e8)?_0x16dfc6['filter'](_0x16f7e8,_0x8630c4,_0xf0cb66):(_0x16f7e8=_0x16dfc6['filter'](_0x16f7e8,_0x8630c4),_0x16dfc6['grep'](_0x8630c4,function(_0x50d6f5){
return-0x1<_0x232495['call'](_0x16f7e8,_0x50d6f5)!==_0xf0cb66&&0x1===_0x50d6f5['nodeType'];

}));

}function _0x3d34a0(_0x31663f,_0x28bc5c){
for(;
(_0x31663f=_0x31663f[_0x28bc5c])&&0x1!==_0x31663f['nodeType'];
);
return _0x31663f;

}function _0x5a065b(_0x199a7c){
return _0x199a7c;

}function _0x3a1ebd(_0x2598cf){
throw _0x2598cf;

}function _0x565b63(_0x29cbad,_0x4768fa,_0xd9cc36,_0x4209f4){
var _0x187034;
try{
_0x29cbad&&_0x16dfc6['isFunction'](_0x187034=_0x29cbad['promise'])?_0x187034['call'](_0x29cbad)['done'](_0x4768fa)['fail'](_0xd9cc36):_0x29cbad&&_0x16dfc6['isFunction'](_0x187034=_0x29cbad['then'])?_0x187034['call'](_0x29cbad,_0x4768fa,_0xd9cc36):_0x4768fa['apply'](void 0x0,[_0x29cbad]['slice'](_0x4209f4));

}catch(_0x2ec472){
_0xd9cc36['apply'](void 0x0,[_0x2ec472]);

}
}function _0x4edf3c(){
_0x11256a['removeEventListener']('DOMContentLoaded',_0x4edf3c);
_0x55bedc['removeEventListener']('load',_0x4edf3c);
_0x16dfc6['ready']();

}function _0x504ff7(){
this['expando']=_0x16dfc6['expando']+_0x504ff7['uid']++;

}function _0x5e094f(_0x3a6ba4,_0x3a9482,_0x289ea7){
var _0xed8b37;
if(void 0x0===_0x289ea7&&0x1===_0x3a6ba4['nodeType'])if(_0xed8b37='data-'+_0x3a9482['replace'](_0x3ef6cd,'-$&')['toLowerCase'](),_0x289ea7=_0x3a6ba4['getAttribute'](_0xed8b37),'string'==typeof _0x289ea7){
try{
_0x289ea7='true'===_0x289ea7||'false'!==_0x289ea7&&('null'===_0x289ea7?null:_0x289ea7===+_0x289ea7+''?+_0x289ea7:_0x26cb31['test'](_0x289ea7)?JSON['parse'](_0x289ea7):_0x289ea7);

}catch(_0x5353ee){

}_0xa21175['set'](_0x3a6ba4,_0x3a9482,_0x289ea7);

}else _0x289ea7=void 0x0;
return _0x289ea7;

}function _0x4bc778(_0x2ad812,_0x4320f7,_0x32863e,_0x2cb386){
var _0x483e62,_0x2cb895=0x1,_0x421577=0x14,_0x40f084=_0x2cb386?function(){
return _0x2cb386['cur']();

}:function(){
return _0x16dfc6['css'](_0x2ad812,_0x4320f7,'');

},_0x5c36b9=_0x40f084(),_0x30ddb4=_0x32863e&&_0x32863e[0x3]||(_0x16dfc6['cssNumber'][_0x4320f7]?'':'px'),_0xade4b2=(_0x16dfc6['cssNumber'][_0x4320f7]||'px'!==_0x30ddb4&&+_0x5c36b9)&&_0x49741d['exec'](_0x16dfc6['css'](_0x2ad812,_0x4320f7));
if(_0xade4b2&&_0xade4b2[0x3]!==_0x30ddb4){
_0x30ddb4=_0x30ddb4||_0xade4b2[0x3];
_0x32863e=_0x32863e||[];
_0xade4b2=+_0x5c36b9||0x1;
do _0x2cb895=_0x2cb895||'.5',_0xade4b2/=_0x2cb895,_0x16dfc6['style'](_0x2ad812,_0x4320f7,_0xade4b2+_0x30ddb4);
while(_0x2cb895!==(_0x2cb895=_0x40f084()/_0x5c36b9)&&0x1!==_0x2cb895&&--_0x421577);

}return _0x32863e&&(_0xade4b2=+_0xade4b2||+_0x5c36b9||0x0,_0x483e62=_0x32863e[0x1]?_0xade4b2+(_0x32863e[0x1]+0x1)*_0x32863e[0x2]:+_0x32863e[0x2],_0x2cb386&&(_0x2cb386['unit']=_0x30ddb4,_0x2cb386['start']=_0xade4b2,_0x2cb386['end']=_0x483e62)),_0x483e62;

}function _0x3b3119(_0x319d5e,_0x57e628){
for(var _0x2b7864,_0x364910,_0x50c5f8=[],_0x4bd55c=0x0,_0x478609=_0x319d5e['length'];
_0x4bd55c<_0x478609;
_0x4bd55c++)if(_0x364910=_0x319d5e[_0x4bd55c],_0x364910['style'])if(_0x2b7864=_0x364910['style']['display'],_0x57e628){
if('none'===_0x2b7864&&(_0x50c5f8[_0x4bd55c]=_0x2a3ab0['get'](_0x364910,'display')||null,_0x50c5f8[_0x4bd55c]||(_0x364910['style']['display']='')),''===_0x364910['style']['display']&&_0x46e848(_0x364910)){
_0x2b7864=_0x50c5f8;
var _0x52e9f0=_0x4bd55c,_0x42b62e,_0x49686d=void 0x0;
_0x42b62e=_0x364910['ownerDocument'];
var _0x22666e=_0x364910['nodeName'];
_0x42b62e=(_0x364910=_0x587518[_0x22666e])?_0x364910:(_0x49686d=_0x42b62e['body']['appendChild'](_0x42b62e['createElement'](_0x22666e)),_0x364910=_0x16dfc6['css'](_0x49686d,'display'),_0x49686d['parentNode']['removeChild'](_0x49686d),'none'===_0x364910&&(_0x364910='block'),_0x587518[_0x22666e]=_0x364910,_0x364910);
_0x2b7864[_0x52e9f0]=_0x42b62e;

}
}else'none'!==_0x2b7864&&(_0x50c5f8[_0x4bd55c]='none',_0x2a3ab0['set'](_0x364910,'display',_0x2b7864));
for(_0x4bd55c=0x0;
_0x4bd55c<_0x478609;
_0x4bd55c++)null!=_0x50c5f8[_0x4bd55c]&&(_0x319d5e[_0x4bd55c]['style']['display']=_0x50c5f8[_0x4bd55c]);
return _0x319d5e;

}function _0x127282(_0x32a492,_0x153144){
var _0x478819;
return _0x478819='undefined'!=typeof _0x32a492['getElementsByTagName']?_0x32a492['getElementsByTagName'](_0x153144||'*'):'undefined'!=typeof _0x32a492['querySelectorAll']?_0x32a492['querySelectorAll'](_0x153144||'*'):[],void 0x0===_0x153144||_0x153144&&_0x133102(_0x32a492,_0x153144)?_0x16dfc6['merge']([_0x32a492],_0x478819):_0x478819;

}function _0x2a8ace(_0x167c17,_0xd87806){
for(var _0x4e09e0=0x0,_0x3792d6=_0x167c17['length'];
_0x4e09e0<_0x3792d6;
_0x4e09e0++)_0x2a3ab0['set'](_0x167c17[_0x4e09e0],'globalEval',!_0xd87806||_0x2a3ab0['get'](_0xd87806[_0x4e09e0],'globalEval'));

}function _0x244996(_0x472250,_0x2dfb6c,_0x1dd9c3,_0x5a8b9,_0x3c70ad){
for(var _0x45dd2a,_0x66934b,_0x49b21d,_0x2ebd5e,_0x4d6823=_0x2dfb6c['createDocumentFragment'](),_0x20c10c=[],_0xce67ed=0x0,_0x2f5186=_0x472250['length'];
_0xce67ed<_0x2f5186;
_0xce67ed++)if(_0x45dd2a=_0x472250[_0xce67ed],_0x45dd2a||0x0===_0x45dd2a)if('object'===_0x16dfc6['type'](_0x45dd2a))_0x16dfc6['merge'](_0x20c10c,_0x45dd2a['nodeType']?[_0x45dd2a]:_0x45dd2a);
else if(_0x597f49['test'](_0x45dd2a)){
_0x66934b=_0x66934b||_0x4d6823['appendChild'](_0x2dfb6c['createElement']('div'));
_0x49b21d=(_0x23d1ef['exec'](_0x45dd2a)||['',''])[0x1]['toLowerCase']();
_0x49b21d=_0x6b62ef[_0x49b21d]||_0x6b62ef['_default'];
_0x66934b['innerHTML']=_0x49b21d[0x1]+_0x16dfc6['htmlPrefilter'](_0x45dd2a)+_0x49b21d[0x2];
for(_0x49b21d=_0x49b21d[0x0];
_0x49b21d--;
)_0x66934b=_0x66934b['lastChild'];
_0x16dfc6['merge'](_0x20c10c,_0x66934b['childNodes']);
_0x66934b=_0x4d6823['firstChild'];
_0x66934b['textContent']='';

}else _0x20c10c['push'](_0x2dfb6c['createTextNode'](_0x45dd2a));
_0x4d6823['textContent']='';
for(_0xce67ed=0x0;
_0x45dd2a=_0x20c10c[_0xce67ed++];
)if(_0x5a8b9&&-0x1<_0x16dfc6['inArray'](_0x45dd2a,_0x5a8b9))_0x3c70ad&&_0x3c70ad['push'](_0x45dd2a);
else if(_0x2ebd5e=_0x16dfc6['contains'](_0x45dd2a['ownerDocument'],_0x45dd2a),_0x66934b=_0x127282(_0x4d6823['appendChild'](_0x45dd2a),'script'),_0x2ebd5e&&_0x2a8ace(_0x66934b),_0x1dd9c3)for(_0x49b21d=0x0;
_0x45dd2a=_0x66934b[_0x49b21d++];
)_0x2eafed['test'](_0x45dd2a['type']||'')&&_0x1dd9c3['push'](_0x45dd2a);
return _0x4d6823;

}function _0x3fdf19(){
return!0x0;

}function _0x51a84c(){
return!0x1;

}function _0x33a604(){
try{
return _0x11256a['activeElement'];

}catch(_0x33f93f){

}
}function _0x3abb29(_0x7a24e1,_0x31204d,_0x426e70,_0x18a85c,_0x4f6f70,_0x4ed18a){
var _0x2809e7,_0x1f52aa;
if('object'==typeof _0x31204d){
'string'!=typeof _0x426e70&&(_0x18a85c=_0x18a85c||_0x426e70,_0x426e70=void 0x0);
for(_0x1f52aa in _0x31204d)_0x3abb29(_0x7a24e1,_0x1f52aa,_0x426e70,_0x18a85c,_0x31204d[_0x1f52aa],_0x4ed18a);
return _0x7a24e1;

}if(null==_0x18a85c&&null==_0x4f6f70?(_0x4f6f70=_0x426e70,_0x18a85c=_0x426e70=void 0x0):null==_0x4f6f70&&('string'==typeof _0x426e70?(_0x4f6f70=_0x18a85c,_0x18a85c=void 0x0):(_0x4f6f70=_0x18a85c,_0x18a85c=_0x426e70,_0x426e70=void 0x0)),!0x1===_0x4f6f70)_0x4f6f70=_0x51a84c;
else if(!_0x4f6f70)return _0x7a24e1;
return 0x1===_0x4ed18a&&(_0x2809e7=_0x4f6f70,_0x4f6f70=function(_0xe7cb9){
return _0x16dfc6()['off'](_0xe7cb9),_0x2809e7['apply'](this,arguments);

},_0x4f6f70['guid']=_0x2809e7['guid']||(_0x2809e7['guid']=_0x16dfc6['guid']++)),_0x7a24e1['each'](function(){
_0x16dfc6['event']['add'](this,_0x31204d,_0x4f6f70,_0x18a85c,_0x426e70);

});

}function _0x10cc82(_0x1bf00e,_0x2092d4){
return _0x133102(_0x1bf00e,'table')&&_0x133102(0xb!==_0x2092d4['nodeType']?_0x2092d4:_0x2092d4['firstChild'],'tr')?_0x16dfc6('>tbody',_0x1bf00e)[0x0]||_0x1bf00e:_0x1bf00e;

}function _0x16fc8e(_0x4643a1){
return _0x4643a1['type']=(null!==_0x4643a1['getAttribute']('type'))+'/'+_0x4643a1['type'],_0x4643a1;

}function _0x5c4aef(_0x541418){
var _0x37d1cc=_0x453b89['exec'](_0x541418['type']);
return _0x37d1cc?_0x541418['type']=_0x37d1cc[0x1]:_0x541418['removeAttribute']('type'),_0x541418;

}function _0x4d0421(_0x4f23b2,_0xf39548){
var _0x25be13,_0x36c650,_0x32046a,_0x89d9e3,_0x456cff,_0x123685;
if(0x1===_0xf39548['nodeType']){
if(_0x2a3ab0['hasData'](_0x4f23b2)&&(_0x25be13=_0x2a3ab0['access'](_0x4f23b2),_0x36c650=_0x2a3ab0['set'](_0xf39548,_0x25be13),_0x123685=_0x25be13['events']))for(_0x32046a in(delete _0x36c650['handle'],_0x36c650['events']={

},_0x123685)){
_0x25be13=0x0;
for(_0x36c650=_0x123685[_0x32046a]['length'];
_0x25be13<_0x36c650;
_0x25be13++)_0x16dfc6['event']['add'](_0xf39548,_0x32046a,_0x123685[_0x32046a][_0x25be13]);

}_0xa21175['hasData'](_0x4f23b2)&&(_0x89d9e3=_0xa21175['access'](_0x4f23b2),_0x456cff=_0x16dfc6['extend']({

},_0x89d9e3),_0xa21175['set'](_0xf39548,_0x456cff));

}
}function _0x27c09e(_0xd52149,_0x184b85,_0x1f6cd8,_0x3d306){
_0x184b85=_0x2155a3['apply']([],_0x184b85);
var _0x3b6815,_0x306892,_0x49b829,_0x16baf7,_0x5e6f63=0x0,_0x58ff40=_0xd52149['length'],_0x286299=_0x58ff40-0x1,_0x159bf9=_0x184b85[0x0],_0x3cf59b=_0x16dfc6['isFunction'](_0x159bf9);
if(_0x3cf59b||0x1<_0x58ff40&&'string'==typeof _0x159bf9&&!_0x189b3b['checkClone']&&_0xe65300['test'](_0x159bf9))return _0xd52149['each'](function(_0x9f8185){
var _0x2a4bad=_0xd52149['eq'](_0x9f8185);
_0x3cf59b&&(_0x184b85[0x0]=_0x159bf9['call'](this,_0x9f8185,_0x2a4bad['html']()));
_0x27c09e(_0x2a4bad,_0x184b85,_0x1f6cd8,_0x3d306);

});
if(_0x58ff40&&(_0x3b6815=_0x244996(_0x184b85,_0xd52149[0x0]['ownerDocument'],!0x1,_0xd52149,_0x3d306),_0x306892=_0x3b6815['firstChild'],0x1===_0x3b6815['childNodes']['length']&&(_0x3b6815=_0x306892),_0x306892||_0x3d306)){
_0x306892=_0x16dfc6['map'](_0x127282(_0x3b6815,'script'),_0x16fc8e);
for(_0x49b829=_0x306892['length'];
_0x5e6f63<_0x58ff40;
_0x5e6f63++)_0x16baf7=_0x3b6815,_0x5e6f63!==_0x286299&&(_0x16baf7=_0x16dfc6['clone'](_0x16baf7,!0x0,!0x0),_0x49b829&&_0x16dfc6['merge'](_0x306892,_0x127282(_0x16baf7,'script'))),_0x1f6cd8['call'](_0xd52149[_0x5e6f63],_0x16baf7,_0x5e6f63);
if(_0x49b829){
_0x3b6815=_0x306892[_0x306892['length']-0x1]['ownerDocument'];
_0x16dfc6['map'](_0x306892,_0x5c4aef);
for(_0x5e6f63=0x0;
_0x5e6f63<_0x49b829;
_0x5e6f63++)_0x16baf7=_0x306892[_0x5e6f63],_0x2eafed['test'](_0x16baf7['type']||'')&&!_0x2a3ab0['access'](_0x16baf7,'globalEval')&&_0x16dfc6['contains'](_0x3b6815,_0x16baf7)&&(_0x16baf7['src']?_0x16dfc6['_evalUrl']&&_0x16dfc6['_evalUrl'](_0x16baf7['src']):_0x4fecc2(_0x16baf7['textContent']['replace'](_0x374b06,''),_0x3b6815));

}
}return _0xd52149;

}function _0x3a4cfa(_0xe7e6f0,_0x4a4d26,_0x2b44b6){
for(var _0x450f9e=_0x4a4d26?_0x16dfc6['filter'](_0x4a4d26,_0xe7e6f0):_0xe7e6f0,_0xf0f2d4=0x0;
null!=(_0x4a4d26=_0x450f9e[_0xf0f2d4]);
_0xf0f2d4++)_0x2b44b6||0x1!==_0x4a4d26['nodeType']||_0x16dfc6['cleanData'](_0x127282(_0x4a4d26)),_0x4a4d26['parentNode']&&(_0x2b44b6&&_0x16dfc6['contains'](_0x4a4d26['ownerDocument'],_0x4a4d26)&&_0x2a8ace(_0x127282(_0x4a4d26,'script')),_0x4a4d26['parentNode']['removeChild'](_0x4a4d26));
return _0xe7e6f0;

}function _0xe3632(_0xef61a5,_0x238345,_0x22cdbe){
var _0x59ec5e,_0x2d87a6,_0x5d4f1b,_0x1f649f,_0x134e82=_0xef61a5['style'];
return _0x22cdbe=_0x22cdbe||_0x33b9cd(_0xef61a5),_0x22cdbe&&(_0x1f649f=_0x22cdbe['getPropertyValue'](_0x238345)||_0x22cdbe[_0x238345],''!==_0x1f649f||_0x16dfc6['contains'](_0xef61a5['ownerDocument'],_0xef61a5)||(_0x1f649f=_0x16dfc6['style'](_0xef61a5,_0x238345)),!_0x189b3b['pixelMarginRight']()&&_0x4c3ac9['test'](_0x1f649f)&&_0x55a3f1['test'](_0x238345)&&(_0x59ec5e=_0x134e82['width'],_0x2d87a6=_0x134e82['minWidth'],_0x5d4f1b=_0x134e82['maxWidth'],_0x134e82['minWidth']=_0x134e82['maxWidth']=_0x134e82['width']=_0x1f649f,_0x1f649f=_0x22cdbe['width'],_0x134e82['width']=_0x59ec5e,_0x134e82['minWidth']=_0x2d87a6,_0x134e82['maxWidth']=_0x5d4f1b)),void 0x0!==_0x1f649f?_0x1f649f+'':_0x1f649f;

}function _0x4b9e7d(_0x174f8c,_0x17c10d){
return{
'get':function(){
return _0x174f8c()?void delete this['get']:(this['get']=_0x17c10d)['apply'](this,arguments);

}
};

}function _0x194188(_0x4e805c){
var _0x195c63=_0x16dfc6['cssProps'][_0x4e805c];
if(!_0x195c63){
var _0x195c63=_0x16dfc6['cssProps'],_0x47d5d4;
_0x10582a:if(_0x47d5d4=_0x4e805c,!(_0x47d5d4 in _0x57a01d)){
for(var _0x96163a=_0x47d5d4[0x0]['toUpperCase']()+_0x47d5d4['slice'](0x1),_0x547e0a=_0x5bae07['length'];
_0x547e0a--;
)if(_0x47d5d4=_0x5bae07[_0x547e0a]+_0x96163a,_0x47d5d4 in _0x57a01d)break _0x10582a;
_0x47d5d4=void 0x0;

}_0x195c63=_0x195c63[_0x4e805c]=_0x47d5d4||_0x4e805c;

}return _0x195c63;

}function _0x21548c(_0x3621e8,_0x5556e4,_0x5a120e){
return(_0x3621e8=_0x49741d['exec'](_0x5556e4))?Math['max'](0x0,_0x3621e8[0x2]-(_0x5a120e||0x0))+(_0x3621e8[0x3]||'px'):_0x5556e4;

}function _0x2be8a7(_0x272398,_0x3d692d,_0x5f21cc,_0x2d5da7,_0x4c1a88){
var _0xb8236b=0x0;
for(_0x3d692d=_0x5f21cc===(_0x2d5da7?'border':'content')?0x4:'width'===_0x3d692d?0x1:0x0;
0x4>_0x3d692d;
_0x3d692d+=0x2)'margin'===_0x5f21cc&&(_0xb8236b+=_0x16dfc6['css'](_0x272398,_0x5f21cc+_0x1c50e4[_0x3d692d],!0x0,_0x4c1a88)),_0x2d5da7?('content'===_0x5f21cc&&(_0xb8236b-=_0x16dfc6['css'](_0x272398,'padding'+_0x1c50e4[_0x3d692d],!0x0,_0x4c1a88)),'margin'!==_0x5f21cc&&(_0xb8236b-=_0x16dfc6['css'](_0x272398,'border'+_0x1c50e4[_0x3d692d]+'Width',!0x0,_0x4c1a88))):(_0xb8236b+=_0x16dfc6['css'](_0x272398,'padding'+_0x1c50e4[_0x3d692d],!0x0,_0x4c1a88),'padding'!==_0x5f21cc&&(_0xb8236b+=_0x16dfc6['css'](_0x272398,'border'+_0x1c50e4[_0x3d692d]+'Width',!0x0,_0x4c1a88)));
return _0xb8236b;

}function _0x35e6ae(_0x14e6c6,_0x1cd7b5,_0x48958a){
var _0x458a50,_0x2fad52=_0x33b9cd(_0x14e6c6),_0x15e134=_0xe3632(_0x14e6c6,_0x1cd7b5,_0x2fad52),_0x4bdb9='border-box'===_0x16dfc6['css'](_0x14e6c6,'boxSizing',!0x1,_0x2fad52);
return _0x4c3ac9['test'](_0x15e134)?_0x15e134:(_0x458a50=_0x4bdb9&&(_0x189b3b['boxSizingReliable']()||_0x15e134===_0x14e6c6['style'][_0x1cd7b5]),'auto'===_0x15e134&&(_0x15e134=_0x14e6c6['offset'+_0x1cd7b5[0x0]['toUpperCase']()+_0x1cd7b5['slice'](0x1)]),_0x15e134=parseFloat(_0x15e134)||0x0,_0x15e134+_0x2be8a7(_0x14e6c6,_0x1cd7b5,_0x48958a||(_0x4bdb9?'border':'content'),_0x458a50,_0x2fad52)+'px');

}function _0x6b0d19(_0xb6fdc7,_0x798ddd,_0xe3872f,_0x42fec3,_0x142d17){
return new _0x6b0d19['prototype']['init'](_0xb6fdc7,_0x798ddd,_0xe3872f,_0x42fec3,_0x142d17);

}function _0x4c6898(){
_0x45132c&&(!0x1===_0x11256a['hidden']&&_0x55bedc['requestAnimationFrame']?_0x55bedc['requestAnimationFrame'](_0x4c6898):_0x55bedc['setTimeout'](_0x4c6898,_0x16dfc6['fx']['interval']),_0x16dfc6['fx']['tick']());

}function _0x110799(){
return _0x55bedc['setTimeout'](function(){
_0x5734a2=void 0x0;

}),_0x5734a2=_0x16dfc6['now']();

}function _0x110a22(_0x2d588d,_0x33686f){
var _0x4af5f7,_0x1e0add=0x0,_0x4cc06b={
'height':_0x2d588d
};
for(_0x33686f=_0x33686f?0x1:0x0;
0x4>_0x1e0add;
_0x1e0add+=0x2-_0x33686f)_0x4af5f7=_0x1c50e4[_0x1e0add],_0x4cc06b['margin'+_0x4af5f7]=_0x4cc06b['padding'+_0x4af5f7]=_0x2d588d;
return _0x33686f&&(_0x4cc06b['opacity']=_0x4cc06b['width']=_0x2d588d),_0x4cc06b;

}function _0xefd88b(_0xd7ea5,_0x4bc10c,_0x137a61){
for(var _0xbc9d41,_0x5e5d49=(_0x1dab67['tweeners'][_0x4bc10c]||[])['concat'](_0x1dab67['tweeners']['*']),_0x52ee78=0x0,_0x2ae582=_0x5e5d49['length'];
_0x52ee78<_0x2ae582;
_0x52ee78++)if(_0xbc9d41=_0x5e5d49[_0x52ee78]['call'](_0x137a61,_0x4bc10c,_0xd7ea5))return _0xbc9d41;

}function _0x1dab67(_0x580abe,_0x403b93,_0x1b5f90){
var _0xee38af,_0x5673b9,_0x3b98a3=0x0,_0x2c4627=_0x1dab67['prefilters']['length'],_0xf45955=_0x16dfc6['Deferred']()['always'](function(){
delete _0xe70f55['elem'];

}),_0xe70f55=function(){
if(_0x5673b9)return!0x1;
for(var _0x3d71ff=_0x5734a2||_0x110799(),_0x3d71ff=Math['max'](0x0,_0x478c6f['startTime']+_0x478c6f['duration']-_0x3d71ff),_0x81c40f=0x1-(_0x3d71ff/_0x478c6f['duration']||0x0),_0x1366b6=0x0,_0x48c108=_0x478c6f['tweens']['length'];
_0x1366b6<_0x48c108;
_0x1366b6++)_0x478c6f['tweens'][_0x1366b6]['run'](_0x81c40f);
return _0xf45955['notifyWith'](_0x580abe,[_0x478c6f,_0x81c40f,_0x3d71ff]),0x1>_0x81c40f&&_0x48c108?_0x3d71ff:(_0x48c108||_0xf45955['notifyWith'](_0x580abe,[_0x478c6f,0x1,0x0]),_0xf45955['resolveWith'](_0x580abe,[_0x478c6f]),!0x1);

},_0x478c6f=_0xf45955['promise']({
'elem':_0x580abe,'props':_0x16dfc6['extend']({

},_0x403b93),'opts':_0x16dfc6['extend'](!0x0,{
'specialEasing':{

},'easing':_0x16dfc6['easing']['_default']
},_0x1b5f90),'originalProperties':_0x403b93,'originalOptions':_0x1b5f90,'startTime':_0x5734a2||_0x110799(),'duration':_0x1b5f90['duration'],'tweens':[],'createTween':function(_0x59f8b5,_0x57c0b3){
var _0x39b688=_0x16dfc6['Tween'](_0x580abe,_0x478c6f['opts'],_0x59f8b5,_0x57c0b3,_0x478c6f['opts']['specialEasing'][_0x59f8b5]||_0x478c6f['opts']['easing']);
return _0x478c6f['tweens']['push'](_0x39b688),_0x39b688;

},'stop':function(_0x3436d8){
var _0x57e520=0x0,_0x3229ea=_0x3436d8?_0x478c6f['tweens']['length']:0x0;
if(_0x5673b9)return this;
for(_0x5673b9=!0x0;
_0x57e520<_0x3229ea;
_0x57e520++)_0x478c6f['tweens'][_0x57e520]['run'](0x1);
return _0x3436d8?(_0xf45955['notifyWith'](_0x580abe,[_0x478c6f,0x1,0x0]),_0xf45955['resolveWith'](_0x580abe,[_0x478c6f,_0x3436d8])):_0xf45955['rejectWith'](_0x580abe,[_0x478c6f,_0x3436d8]),this;

}
});
_0x403b93=_0x478c6f['props'];
_0x1b5f90=_0x478c6f['opts']['specialEasing'];
var _0x13bc70,_0x458498,_0x2ad885,_0x54ebdb;
for(_0xee38af in _0x403b93)if(_0x13bc70=_0x16dfc6['camelCase'](_0xee38af),_0x458498=_0x1b5f90[_0x13bc70],_0x2ad885=_0x403b93[_0xee38af],Array['isArray'](_0x2ad885)&&(_0x458498=_0x2ad885[0x1],_0x2ad885=_0x403b93[_0xee38af]=_0x2ad885[0x0]),_0xee38af!==_0x13bc70&&(_0x403b93[_0x13bc70]=_0x2ad885,delete _0x403b93[_0xee38af]),_0x54ebdb=_0x16dfc6['cssHooks'][_0x13bc70],_0x54ebdb&&'expand'in _0x54ebdb)for(_0xee38af in(_0x2ad885=_0x54ebdb['expand'](_0x2ad885),delete _0x403b93[_0x13bc70],_0x2ad885))_0xee38af in _0x403b93||(_0x403b93[_0xee38af]=_0x2ad885[_0xee38af],_0x1b5f90[_0xee38af]=_0x458498);
else _0x1b5f90[_0x13bc70]=_0x458498;
for(;
_0x3b98a3<_0x2c4627;
_0x3b98a3++)if(_0xee38af=_0x1dab67['prefilters'][_0x3b98a3]['call'](_0x478c6f,_0x580abe,_0x403b93,_0x478c6f['opts']))return _0x16dfc6['isFunction'](_0xee38af['stop'])&&(_0x16dfc6['_queueHooks'](_0x478c6f['elem'],_0x478c6f['opts']['queue'])['stop']=_0x16dfc6['proxy'](_0xee38af['stop'],_0xee38af)),_0xee38af;
return _0x16dfc6['map'](_0x403b93,_0xefd88b,_0x478c6f),_0x16dfc6['isFunction'](_0x478c6f['opts']['start'])&&_0x478c6f['opts']['start']['call'](_0x580abe,_0x478c6f),_0x478c6f['progress'](_0x478c6f['opts']['progress'])['done'](_0x478c6f['opts']['done'],_0x478c6f['opts']['complete'])['fail'](_0x478c6f['opts']['fail'])['always'](_0x478c6f['opts']['always']),_0x16dfc6['fx']['timer'](_0x16dfc6['extend'](_0xe70f55,{
'elem':_0x580abe,'anim':_0x478c6f,'queue':_0x478c6f['opts']['queue']
})),_0x478c6f;

}function _0x52a1e6(_0x218019){
return(_0x218019['match'](_0x4bad65)||[])['join']('\x20');

}function _0xe46e05(_0x172f34){
return _0x172f34['getAttribute']&&_0x172f34['getAttribute']('class')||'';

}function _0x855068(_0x3ba85e,_0x4ab194,_0x17b497,_0x5e2fe3){
var _0x2b1b61;
if(Array['isArray'](_0x4ab194))_0x16dfc6['each'](_0x4ab194,function(_0x4d01fe,_0x23c5c7){
_0x17b497||_0xee7d54['test'](_0x3ba85e)?_0x5e2fe3(_0x3ba85e,_0x23c5c7):_0x855068(_0x3ba85e+'['+('object'==typeof _0x23c5c7&&null!=_0x23c5c7?_0x4d01fe:'')+']',_0x23c5c7,_0x17b497,_0x5e2fe3);

});
else if(_0x17b497||'object'!==_0x16dfc6['type'](_0x4ab194))_0x5e2fe3(_0x3ba85e,_0x4ab194);
else for(_0x2b1b61 in _0x4ab194)_0x855068(_0x3ba85e+'['+_0x2b1b61+']',_0x4ab194[_0x2b1b61],_0x17b497,_0x5e2fe3);

}function _0x1bd9cb(_0x135165){
return function(_0x3c9c57,_0xbb8740){
'string'!=typeof _0x3c9c57&&(_0xbb8740=_0x3c9c57,_0x3c9c57='*');
var _0x5d3e23,_0x110836=0x0,_0x5a07ae=_0x3c9c57['toLowerCase']()['match'](_0x4bad65)||[];
if(_0x16dfc6['isFunction'](_0xbb8740))for(;
_0x5d3e23=_0x5a07ae[_0x110836++];
)'+'===_0x5d3e23[0x0]?(_0x5d3e23=_0x5d3e23['slice'](0x1)||'*',(_0x135165[_0x5d3e23]=_0x135165[_0x5d3e23]||[])['unshift'](_0xbb8740)):(_0x135165[_0x5d3e23]=_0x135165[_0x5d3e23]||[])['push'](_0xbb8740);

};

}function _0x278a07(_0x538378,_0x26cfde,_0x40fb12,_0x3536ff){
function _0x356cf6(_0x82e12d){
var _0x32ad4d;
return _0x3621fa[_0x82e12d]=!0x0,_0x16dfc6['each'](_0x538378[_0x82e12d]||[],function(_0x62091b,_0x3fc1f3){
var _0x1c089d=_0x3fc1f3(_0x26cfde,_0x40fb12,_0x3536ff);
return'string'!=typeof _0x1c089d||_0x4bd576||_0x3621fa[_0x1c089d]?_0x4bd576?!(_0x32ad4d=_0x1c089d):void 0x0:(_0x26cfde['dataTypes']['unshift'](_0x1c089d),_0x356cf6(_0x1c089d),!0x1);

}),_0x32ad4d;

}var _0x3621fa={

},_0x4bd576=_0x538378===_0x507730;
return _0x356cf6(_0x26cfde['dataTypes'][0x0])||!_0x3621fa['*']&&_0x356cf6('*');

}function _0xc3e431(_0x4033a9,_0x3a57c3){
var _0x287dac,_0x41ba76,_0x25edb7=_0x16dfc6['ajaxSettings']['flatOptions']||{

};
for(_0x287dac in _0x3a57c3)void 0x0!==_0x3a57c3[_0x287dac]&&((_0x25edb7[_0x287dac]?_0x4033a9:_0x41ba76||(_0x41ba76={

}))[_0x287dac]=_0x3a57c3[_0x287dac]);
return _0x41ba76&&_0x16dfc6['extend'](!0x0,_0x4033a9,_0x41ba76),_0x4033a9;

}var _0x134d3f=[],_0x11256a=_0x55bedc['document'],_0x53d8cf=Object['getPrototypeOf'],_0x92799a=_0x134d3f['slice'],_0x2155a3=_0x134d3f['concat'],_0x3b3057=_0x134d3f['push'],_0x232495=_0x134d3f['indexOf'],_0x90210d={

},_0x4a562f=_0x90210d['toString'],_0x2360d8=_0x90210d['hasOwnProperty'],_0x490fb8=_0x2360d8['toString'],_0x501059=_0x490fb8['call'](Object),_0x189b3b={

},_0x16dfc6=function(_0x4dc2f7,_0xb9de8){
return new _0x16dfc6['fn']['init'](_0x4dc2f7,_0xb9de8);

},_0x49928c=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x3ccf10=/^-ms-/,_0x3c479f=/-([a-z])/g,_0x4923c9=function(_0x54bdd1,_0x1bc730){
return _0x1bc730['toUpperCase']();

};
_0x16dfc6['fn']=_0x16dfc6['prototype']={
'jquery':'3.2.1','constructor':_0x16dfc6,'length':0x0,'toArray':function(){
return _0x92799a['call'](this);

},'get':function(_0x2801ca){
return null==_0x2801ca?_0x92799a['call'](this):0x0>_0x2801ca?this[_0x2801ca+this['length']]:this[_0x2801ca];

},'pushStack':function(_0x2991af){
_0x2991af=_0x16dfc6['merge'](this['constructor'](),_0x2991af);
return _0x2991af['prevObject']=this,_0x2991af;

},'each':function(_0x3ede92){
return _0x16dfc6['each'](this,_0x3ede92);

},'map':function(_0x46306b){
return this['pushStack'](_0x16dfc6['map'](this,function(_0x4130b5,_0x1de418){
return _0x46306b['call'](_0x4130b5,_0x1de418,_0x4130b5);

}));

},'slice':function(){
return this['pushStack'](_0x92799a['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x359557){
var _0x451e70=this['length'];
_0x359557=+_0x359557+(0x0>_0x359557?_0x451e70:0x0);
return this['pushStack'](0x0<=_0x359557&&_0x359557<_0x451e70?[this[_0x359557]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x3b3057,'sort':_0x134d3f['sort'],'splice':_0x134d3f['splice']
};
_0x16dfc6['extend']=_0x16dfc6['fn']['extend']=function(){
var _0x397bc2,_0x49ed36,_0x897adf,_0x2a9deb,_0x5af534,_0x2937b8,_0xd3173d=arguments[0x0]||{

},_0x46ba8b=0x1,_0x202ae1=arguments['length'],_0x524077=!0x1;
'boolean'==typeof _0xd3173d&&(_0x524077=_0xd3173d,_0xd3173d=arguments[_0x46ba8b]||{

},_0x46ba8b++);
'object'==typeof _0xd3173d||_0x16dfc6['isFunction'](_0xd3173d)||(_0xd3173d={

});
for(_0x46ba8b===_0x202ae1&&(_0xd3173d=this,_0x46ba8b--);
_0x46ba8b<_0x202ae1;
_0x46ba8b++)if(null!=(_0x397bc2=arguments[_0x46ba8b]))for(_0x49ed36 in _0x397bc2)_0x897adf=_0xd3173d[_0x49ed36],_0x2a9deb=_0x397bc2[_0x49ed36],_0xd3173d!==_0x2a9deb&&(_0x524077&&_0x2a9deb&&(_0x16dfc6['isPlainObject'](_0x2a9deb)||(_0x5af534=Array['isArray'](_0x2a9deb)))?(_0x5af534?(_0x5af534=!0x1,_0x2937b8=_0x897adf&&Array['isArray'](_0x897adf)?_0x897adf:[]):_0x2937b8=_0x897adf&&_0x16dfc6['isPlainObject'](_0x897adf)?_0x897adf:{

},_0xd3173d[_0x49ed36]=_0x16dfc6['extend'](_0x524077,_0x2937b8,_0x2a9deb)):void 0x0!==_0x2a9deb&&(_0xd3173d[_0x49ed36]=_0x2a9deb));
return _0xd3173d;

};
_0x16dfc6['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x4e988a){
throw Error(_0x4e988a);

},'noop':function(){

},'isFunction':function(_0x773530){
return'function'===_0x16dfc6['type'](_0x773530);

},'isWindow':function(_0x3c5b34){
return null!=_0x3c5b34&&_0x3c5b34===_0x3c5b34['window'];

},'isNumeric':function(_0x559156){
var _0x4ef0eb=_0x16dfc6['type'](_0x559156);
return('number'===_0x4ef0eb||'string'===_0x4ef0eb)&&!isNaN(_0x559156-parseFloat(_0x559156));

},'isPlainObject':function(_0x21a5f3){
var _0x378eb5,_0x52cbab;
return!(!_0x21a5f3||'[object\x20Object]'!==_0x4a562f['call'](_0x21a5f3))&&(!(_0x378eb5=_0x53d8cf(_0x21a5f3))||(_0x52cbab=_0x2360d8['call'](_0x378eb5,'constructor')&&_0x378eb5['constructor'],'function'==typeof _0x52cbab&&_0x490fb8['call'](_0x52cbab)===_0x501059));

},'isEmptyObject':function(_0x3a4eb4){
for(var _0x854a10 in _0x3a4eb4)return!0x1;
return!0x0;

},'type':function(_0x5dd464){
return null==_0x5dd464?_0x5dd464+'':'object'==typeof _0x5dd464||'function'==typeof _0x5dd464?_0x90210d[_0x4a562f['call'](_0x5dd464)]||'object':typeof _0x5dd464;

},'globalEval':function(_0x29f34a){
_0x4fecc2(_0x29f34a);

},'camelCase':function(_0x291665){
return _0x291665['replace'](_0x3ccf10,'ms-')['replace'](_0x3c479f,_0x4923c9);

},'each':function(_0x241d73,_0x47b810){
var _0x3137ce,_0x1d3ead=0x0;
if(_0x33ca69(_0x241d73))for(_0x3137ce=_0x241d73['length'];
_0x1d3ead<_0x3137ce&&!0x1!==_0x47b810['call'](_0x241d73[_0x1d3ead],_0x1d3ead,_0x241d73[_0x1d3ead]);
_0x1d3ead++);
else for(_0x1d3ead in _0x241d73)if(!0x1===_0x47b810['call'](_0x241d73[_0x1d3ead],_0x1d3ead,_0x241d73[_0x1d3ead]))break;
return _0x241d73;

},'trim':function(_0x3306c4){
return null==_0x3306c4?'':(_0x3306c4+'')['replace'](_0x49928c,'');

},'makeArray':function(_0x5940f2,_0x17e028){
var _0xcdb0e2=_0x17e028||[];
return null!=_0x5940f2&&(_0x33ca69(Object(_0x5940f2))?_0x16dfc6['merge'](_0xcdb0e2,'string'==typeof _0x5940f2?[_0x5940f2]:_0x5940f2):_0x3b3057['call'](_0xcdb0e2,_0x5940f2)),_0xcdb0e2;

},'inArray':function(_0x43fd2f,_0x841b72,_0x190fe7){
return null==_0x841b72?-0x1:_0x232495['call'](_0x841b72,_0x43fd2f,_0x190fe7);

},'merge':function(_0x48492d,_0x489115){
for(var _0x5f0253=+_0x489115['length'],_0x2201ed=0x0,_0x1d449c=_0x48492d['length'];
_0x2201ed<_0x5f0253;
_0x2201ed++)_0x48492d[_0x1d449c++]=_0x489115[_0x2201ed];
return _0x48492d['length']=_0x1d449c,_0x48492d;

},'grep':function(_0x4a7956,_0x3cacce,_0x573664){
for(var _0x4f372d=[],_0x5062a0=0x0,_0x2072c0=_0x4a7956['length'],_0x1243cb=!_0x573664;
_0x5062a0<_0x2072c0;
_0x5062a0++)_0x573664=!_0x3cacce(_0x4a7956[_0x5062a0],_0x5062a0),_0x573664!==_0x1243cb&&_0x4f372d['push'](_0x4a7956[_0x5062a0]);
return _0x4f372d;

},'map':function(_0x2d3ba2,_0x50f679,_0x1d5528){
var _0x5da260,_0x51fd02,_0x509de7=0x0,_0x4a5dd1=[];
if(_0x33ca69(_0x2d3ba2))for(_0x5da260=_0x2d3ba2['length'];
_0x509de7<_0x5da260;
_0x509de7++)_0x51fd02=_0x50f679(_0x2d3ba2[_0x509de7],_0x509de7,_0x1d5528),null!=_0x51fd02&&_0x4a5dd1['push'](_0x51fd02);
else for(_0x509de7 in _0x2d3ba2)_0x51fd02=_0x50f679(_0x2d3ba2[_0x509de7],_0x509de7,_0x1d5528),null!=_0x51fd02&&_0x4a5dd1['push'](_0x51fd02);
return _0x2155a3['apply']([],_0x4a5dd1);

},'guid':0x1,'proxy':function(_0x390d81,_0x2839e5){
var _0x24bd08,_0x49e4ca,_0x42cf3b;
if('string'==typeof _0x2839e5&&(_0x24bd08=_0x390d81[_0x2839e5],_0x2839e5=_0x390d81,_0x390d81=_0x24bd08),_0x16dfc6['isFunction'](_0x390d81))return _0x49e4ca=_0x92799a['call'](arguments,0x2),_0x42cf3b=function(){
return _0x390d81['apply'](_0x2839e5||this,_0x49e4ca['concat'](_0x92799a['call'](arguments)));

},_0x42cf3b['guid']=_0x390d81['guid']=_0x390d81['guid']||_0x16dfc6['guid']++,_0x42cf3b;

},'now':Date['now'],'support':_0x189b3b
});
'function'==typeof Symbol&&(_0x16dfc6['fn'][Symbol['iterator']]=_0x134d3f[Symbol['iterator']]);
_0x16dfc6['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x67ed3,_0x66c7f0){
_0x90210d['[object\x20'+_0x66c7f0+']']=_0x66c7f0['toLowerCase']();

});
var _0x41e64d,_0x376b6f=_0x55bedc,_0x32538e=function(_0x60e42d,_0x14f99d,_0x5332a7,_0xafdee9){
var _0xb1423a,_0x3059a8,_0x1e0f60,_0x5c8901,_0x1f4d00,_0x4955f8=_0x14f99d&&_0x14f99d['ownerDocument'],_0x5715e3=_0x14f99d?_0x14f99d['nodeType']:0x9;
if(_0x5332a7=_0x5332a7||[],'string'!=typeof _0x60e42d||!_0x60e42d||0x1!==_0x5715e3&&0x9!==_0x5715e3&&0xb!==_0x5715e3)return _0x5332a7;
if(!_0xafdee9&&((_0x14f99d?_0x14f99d['ownerDocument']||_0x14f99d:_0x3efed8)!==_0x205e56&&_0x1a8bf3(_0x14f99d),_0x14f99d=_0x14f99d||_0x205e56,_0x5c0dbd)){
if(0xb!==_0x5715e3&&(_0x5c8901=_0x3eede6['exec'](_0x60e42d)))if(_0xb1423a=_0x5c8901[0x1])if(0x9===_0x5715e3){
if(!(_0x3059a8=_0x14f99d['getElementById'](_0xb1423a)))return _0x5332a7;
if(_0x3059a8['id']===_0xb1423a)return _0x5332a7['push'](_0x3059a8),_0x5332a7;

}else{
if(_0x4955f8&&(_0x3059a8=_0x4955f8['getElementById'](_0xb1423a))&&_0x2a2528(_0x14f99d,_0x3059a8)&&_0x3059a8['id']===_0xb1423a)return _0x5332a7['push'](_0x3059a8),_0x5332a7;

}else{
if(_0x5c8901[0x2])return _0x2c2430['apply'](_0x5332a7,_0x14f99d['getElementsByTagName'](_0x60e42d)),_0x5332a7;
if((_0xb1423a=_0x5c8901[0x3])&&_0xb578f6['getElementsByClassName']&&_0x14f99d['getElementsByClassName'])return _0x2c2430['apply'](_0x5332a7,_0x14f99d['getElementsByClassName'](_0xb1423a)),_0x5332a7;

}if(_0xb578f6['qsa']&&!_0x435fa1[_0x60e42d+'\x20']&&(!_0x16eb9d||!_0x16eb9d['test'](_0x60e42d))){
if(0x1!==_0x5715e3)_0x4955f8=_0x14f99d,_0x1f4d00=_0x60e42d;
else if('object'!==_0x14f99d['nodeName']['toLowerCase']()){
(_0x1e0f60=_0x14f99d['getAttribute']('id'))?_0x1e0f60=_0x1e0f60['replace'](_0x2ffe28,_0x400c4a):_0x14f99d['setAttribute']('id',_0x1e0f60=_0x378475);
_0x3059a8=_0x41f3e3(_0x60e42d);
for(_0xb1423a=_0x3059a8['length'];
_0xb1423a--;
)_0x3059a8[_0xb1423a]='#'+_0x1e0f60+'\x20'+_0x1effe2(_0x3059a8[_0xb1423a]);
_0x1f4d00=_0x3059a8['join'](',');
_0x4955f8=_0x2515c1['test'](_0x60e42d)&&_0x47632c(_0x14f99d['parentNode'])||_0x14f99d;

}if(_0x1f4d00)try{
return _0x2c2430['apply'](_0x5332a7,_0x4955f8['querySelectorAll'](_0x1f4d00)),_0x5332a7;

}catch(_0x297b6d){

}finally{
_0x1e0f60===_0x378475&&_0x14f99d['removeAttribute']('id');

}
}
}return _0x1bd758(_0x60e42d['replace'](_0x4cb5ab,'$1'),_0x14f99d,_0x5332a7,_0xafdee9);

},_0x5ba711=function(){
function _0x40c706(_0x5e468e,_0x5ae2c2){
return _0x6081d8['push'](_0x5e468e+'\x20')>_0x569f5e['cacheLength']&&delete _0x40c706[_0x6081d8['shift']()],_0x40c706[_0x5e468e+'\x20']=_0x5ae2c2;

}var _0x6081d8=[];
return _0x40c706;

},_0x38ff5f=function(_0x1076b9){
return _0x1076b9[_0x378475]=!0x0,_0x1076b9;

},_0x47112f=function(_0x103617){
var _0x373dae=_0x205e56['createElement']('fieldset');
try{
return!!_0x103617(_0x373dae);

}catch(_0x2eb593){
return!0x1;

}finally{
_0x373dae['parentNode']&&_0x373dae['parentNode']['removeChild'](_0x373dae);

}
},_0x26e439=function(_0x5d5045,_0x1fdeff){
for(var _0x3aeabb=_0x5d5045['split']('|'),_0x80ae97=_0x3aeabb['length'];
_0x80ae97--;
)_0x569f5e['attrHandle'][_0x3aeabb[_0x80ae97]]=_0x1fdeff;

},_0x31a604=function(_0x4c2f3c,_0x48e58c){
var _0x574402=_0x48e58c&&_0x4c2f3c,_0x5944ce=_0x574402&&0x1===_0x4c2f3c['nodeType']&&0x1===_0x48e58c['nodeType']&&_0x4c2f3c['sourceIndex']-_0x48e58c['sourceIndex'];
if(_0x5944ce)return _0x5944ce;
if(_0x574402)for(;
_0x574402=_0x574402['nextSibling'];
)if(_0x574402===_0x48e58c)return-0x1;
return _0x4c2f3c?0x1:-0x1;

},_0x5acc92=function(_0x4ec856){
return function(_0x1c7ee9){
return'input'===_0x1c7ee9['nodeName']['toLowerCase']()&&_0x1c7ee9['type']===_0x4ec856;

};

},_0x3e5e24=function(_0x73e0d2){
return function(_0x2aefbb){
var _0x4ae317=_0x2aefbb['nodeName']['toLowerCase']();
return('input'===_0x4ae317||'button'===_0x4ae317)&&_0x2aefbb['type']===_0x73e0d2;

};

},_0x1daceb=function(_0xd7cf0d){
return function(_0x3dc856){
return'form'in _0x3dc856?_0x3dc856['parentNode']&&!0x1===_0x3dc856['disabled']?'label'in _0x3dc856?'label'in _0x3dc856['parentNode']?_0x3dc856['parentNode']['disabled']===_0xd7cf0d:_0x3dc856['disabled']===_0xd7cf0d:_0x3dc856['isDisabled']===_0xd7cf0d||_0x3dc856['isDisabled']!==!_0xd7cf0d&&_0x2ca287(_0x3dc856)===_0xd7cf0d:_0x3dc856['disabled']===_0xd7cf0d:'label'in _0x3dc856&&_0x3dc856['disabled']===_0xd7cf0d;

};

},_0x8fddfd=function(_0x3e02a4){
return _0x38ff5f(function(_0x405130){
return _0x405130=+_0x405130,_0x38ff5f(function(_0x1bde42,_0x160ff3){
for(var _0xa726ef,_0x111066=_0x3e02a4([],_0x1bde42['length'],_0x405130),_0x9cbce1=_0x111066['length'];
_0x9cbce1--;
)_0x1bde42[_0xa726ef=_0x111066[_0x9cbce1]]&&(_0x1bde42[_0xa726ef]=!(_0x160ff3[_0xa726ef]=_0x1bde42[_0xa726ef]));

});

});

},_0x47632c=function(_0x33a8c4){
return _0x33a8c4&&'undefined'!=typeof _0x33a8c4['getElementsByTagName']&&_0x33a8c4;

},_0x55a783=function(){

},_0x1effe2=function(_0x5e067f){
for(var _0x2934c3=0x0,_0x312604=_0x5e067f['length'],_0x5ca0fc='';
_0x2934c3<_0x312604;
_0x2934c3++)_0x5ca0fc+=_0x5e067f[_0x2934c3]['value'];
return _0x5ca0fc;

},_0x4e6fe0=function(_0x2e272c,_0x5d4c0f,_0x1f627b){
var _0x3c796e=_0x5d4c0f['dir'],_0x513fe3=_0x5d4c0f['next'],_0x11d217=_0x513fe3||_0x3c796e,_0x2823ca=_0x1f627b&&'parentNode'===_0x11d217,_0xa52278=_0x582435++;
return _0x5d4c0f['first']?function(_0x953c70,_0x56a830,_0x3607be){
for(;
_0x953c70=_0x953c70[_0x3c796e];
)if(0x1===_0x953c70['nodeType']||_0x2823ca)return _0x2e272c(_0x953c70,_0x56a830,_0x3607be);
return!0x1;

}:function(_0x2c9432,_0x6ce987,_0x2d18f6){
var _0x4fe409,_0x423a39,_0x137e9f,_0x419eae=[_0x42d16f,_0xa52278];
if(_0x2d18f6)for(;
_0x2c9432=_0x2c9432[_0x3c796e];
){
if((0x1===_0x2c9432['nodeType']||_0x2823ca)&&_0x2e272c(_0x2c9432,_0x6ce987,_0x2d18f6))return!0x0;

}else for(;
_0x2c9432=_0x2c9432[_0x3c796e];
)if(0x1===_0x2c9432['nodeType']||_0x2823ca)if(_0x137e9f=_0x2c9432[_0x378475]||(_0x2c9432[_0x378475]={

}),_0x423a39=_0x137e9f[_0x2c9432['uniqueID']]||(_0x137e9f[_0x2c9432['uniqueID']]={

}),_0x513fe3&&_0x513fe3===_0x2c9432['nodeName']['toLowerCase']())_0x2c9432=_0x2c9432[_0x3c796e]||_0x2c9432;
else{
if((_0x4fe409=_0x423a39[_0x11d217])&&_0x4fe409[0x0]===_0x42d16f&&_0x4fe409[0x1]===_0xa52278)return _0x419eae[0x2]=_0x4fe409[0x2];
if(_0x423a39[_0x11d217]=_0x419eae,_0x419eae[0x2]=_0x2e272c(_0x2c9432,_0x6ce987,_0x2d18f6))return!0x0;

}return!0x1;

};

},_0x2dc7f6=function(_0x4a7ef9){
return 0x1<_0x4a7ef9['length']?function(_0x3502e3,_0x499b2f,_0x45e4f0){
for(var _0x486dbf=_0x4a7ef9['length'];
_0x486dbf--;
)if(!_0x4a7ef9[_0x486dbf](_0x3502e3,_0x499b2f,_0x45e4f0))return!0x1;
return!0x0;

}:_0x4a7ef9[0x0];

},_0x4c29c0=function(_0x5b40a0,_0x31f852,_0x4d8a1d,_0x52dcaf,_0x1361f2){
for(var _0x35ed3d,_0x1d8601=[],_0x2e422d=0x0,_0x57af3d=_0x5b40a0['length'],_0x4d9de2=null!=_0x31f852;
_0x2e422d<_0x57af3d;
_0x2e422d++)(_0x35ed3d=_0x5b40a0[_0x2e422d])&&(_0x4d8a1d&&!_0x4d8a1d(_0x35ed3d,_0x52dcaf,_0x1361f2)||(_0x1d8601['push'](_0x35ed3d),_0x4d9de2&&_0x31f852['push'](_0x2e422d)));
return _0x1d8601;

},_0x3f6149=function(_0x4bca41,_0x27d0e4,_0x1523b8,_0x1344d0,_0x14e9e0,_0x4512ed){
return _0x1344d0&&!_0x1344d0[_0x378475]&&(_0x1344d0=_0x3f6149(_0x1344d0)),_0x14e9e0&&!_0x14e9e0[_0x378475]&&(_0x14e9e0=_0x3f6149(_0x14e9e0,_0x4512ed)),_0x38ff5f(function(_0x4808e1,_0x4d8f99,_0x1ec283,_0x91ce5b){
var _0x2728da,_0x54ab46,_0x57498b=[],_0x35dcf9=[],_0x1aac40=_0x4d8f99['length'],_0x739427;
if(!(_0x739427=_0x4808e1)){
_0x739427=_0x27d0e4||'*';
for(var _0x3f9a4e=_0x1ec283['nodeType']?[_0x1ec283]:_0x1ec283,_0x10b52c=[],_0x4a49ff=0x0,_0x58c0c3=_0x3f9a4e['length'];
_0x4a49ff<_0x58c0c3;
_0x4a49ff++)_0x32538e(_0x739427,_0x3f9a4e[_0x4a49ff],_0x10b52c);
_0x739427=_0x10b52c;

}_0x739427=!_0x4bca41||!_0x4808e1&&_0x27d0e4?_0x739427:_0x4c29c0(_0x739427,_0x57498b,_0x4bca41,_0x1ec283,_0x91ce5b);
_0x3f9a4e=_0x1523b8?_0x14e9e0||(_0x4808e1?_0x4bca41:_0x1aac40||_0x1344d0)?[]:_0x4d8f99:_0x739427;
if(_0x1523b8&&_0x1523b8(_0x739427,_0x3f9a4e,_0x1ec283,_0x91ce5b),_0x1344d0){
_0x2728da=_0x4c29c0(_0x3f9a4e,_0x35dcf9);
_0x1344d0(_0x2728da,[],_0x1ec283,_0x91ce5b);
for(_0x1ec283=_0x2728da['length'];
_0x1ec283--;
)(_0x54ab46=_0x2728da[_0x1ec283])&&(_0x3f9a4e[_0x35dcf9[_0x1ec283]]=!(_0x739427[_0x35dcf9[_0x1ec283]]=_0x54ab46));

}if(_0x4808e1){
if(_0x14e9e0||_0x4bca41){
if(_0x14e9e0){
_0x2728da=[];
for(_0x1ec283=_0x3f9a4e['length'];
_0x1ec283--;
)(_0x54ab46=_0x3f9a4e[_0x1ec283])&&_0x2728da['push'](_0x739427[_0x1ec283]=_0x54ab46);
_0x14e9e0(null,_0x3f9a4e=[],_0x2728da,_0x91ce5b);

}for(_0x1ec283=_0x3f9a4e['length'];
_0x1ec283--;
)(_0x54ab46=_0x3f9a4e[_0x1ec283])&&-0x1<(_0x2728da=_0x14e9e0?_0x11ac7d(_0x4808e1,_0x54ab46):_0x57498b[_0x1ec283])&&(_0x4808e1[_0x2728da]=!(_0x4d8f99[_0x2728da]=_0x54ab46));

}
}else _0x3f9a4e=_0x4c29c0(_0x3f9a4e===_0x4d8f99?_0x3f9a4e['splice'](_0x1aac40,_0x3f9a4e['length']):_0x3f9a4e),_0x14e9e0?_0x14e9e0(null,_0x4d8f99,_0x3f9a4e,_0x91ce5b):_0x2c2430['apply'](_0x4d8f99,_0x3f9a4e);

});

},_0x135e5e=function(_0x58b3cd){
var _0x3b13cf,_0x1091cb,_0x1ef56b,_0x4ee655=_0x58b3cd['length'],_0x515ebc=_0x569f5e['relative'][_0x58b3cd[0x0]['type']];
_0x1091cb=_0x515ebc||_0x569f5e['relative']['\x20'];
for(var _0x33bc5e=_0x515ebc?0x1:0x0,_0xa2145a=_0x4e6fe0(function(_0x2a1a2c){
return _0x2a1a2c===_0x3b13cf;

},_0x1091cb,!0x0),_0x1e10aa=_0x4e6fe0(function(_0x31f5da){
return-0x1<_0x11ac7d(_0x3b13cf,_0x31f5da);

},_0x1091cb,!0x0),_0x415b77=[function(_0xbfc9db,_0x4617ed,_0x5ae202){
_0xbfc9db=!_0x515ebc&&(_0x5ae202||_0x4617ed!==_0x16ee58)||((_0x3b13cf=_0x4617ed)['nodeType']?_0xa2145a(_0xbfc9db,_0x4617ed,_0x5ae202):_0x1e10aa(_0xbfc9db,_0x4617ed,_0x5ae202));
return _0x3b13cf=null,_0xbfc9db;

}];
_0x33bc5e<_0x4ee655;
_0x33bc5e++)if(_0x1091cb=_0x569f5e['relative'][_0x58b3cd[_0x33bc5e]['type']])_0x415b77=[_0x4e6fe0(_0x2dc7f6(_0x415b77),_0x1091cb)];
else{
if(_0x1091cb=_0x569f5e['filter'][_0x58b3cd[_0x33bc5e]['type']]['apply'](null,_0x58b3cd[_0x33bc5e]['matches']),_0x1091cb[_0x378475]){
for(_0x1ef56b=++_0x33bc5e;
_0x1ef56b<_0x4ee655&&!_0x569f5e['relative'][_0x58b3cd[_0x1ef56b]['type']];
_0x1ef56b++);
return _0x3f6149(0x1<_0x33bc5e&&_0x2dc7f6(_0x415b77),0x1<_0x33bc5e&&_0x1effe2(_0x58b3cd['slice'](0x0,_0x33bc5e-0x1)['concat']({
'value':'\x20'===_0x58b3cd[_0x33bc5e-0x2]['type']?'*':''
}))['replace'](_0x4cb5ab,'$1'),_0x1091cb,_0x33bc5e<_0x1ef56b&&_0x135e5e(_0x58b3cd['slice'](_0x33bc5e,_0x1ef56b)),_0x1ef56b<_0x4ee655&&_0x135e5e(_0x58b3cd=_0x58b3cd['slice'](_0x1ef56b)),_0x1ef56b<_0x4ee655&&_0x1effe2(_0x58b3cd));

}_0x415b77['push'](_0x1091cb);

}return _0x2dc7f6(_0x415b77);

},_0x112cb0,_0xb578f6,_0x569f5e,_0x495eba,_0x13affc,_0x41f3e3,_0xe81c74,_0x1bd758,_0x16ee58,_0x9361c6,_0x5c97ff,_0x1a8bf3,_0x205e56,_0x12cfdc,_0x5c0dbd,_0x16eb9d,_0x52486d,_0x505f6d,_0x2a2528,_0x378475='sizzle'+0x1*new Date(),_0x3efed8=_0x376b6f['document'],_0x42d16f=0x0,_0x582435=0x0,_0x11f095=_0x5ba711(),_0x234b30=_0x5ba711(),_0x435fa1=_0x5ba711(),_0x7d10f8=function(_0x4bc47b,_0x1d139e){
return _0x4bc47b===_0x1d139e&&(_0x5c97ff=!0x0),0x0;

},_0x6531db={

}['hasOwnProperty'],_0x48e962=[],_0x5465d2=_0x48e962['pop'],_0x44e5ba=_0x48e962['push'],_0x2c2430=_0x48e962['push'],_0x274c8c=_0x48e962['slice'],_0x11ac7d=function(_0x546add,_0x19e217){
for(var _0x28cce=0x0,_0x41e384=_0x546add['length'];
_0x28cce<_0x41e384;
_0x28cce++)if(_0x546add[_0x28cce]===_0x19e217)return _0x28cce;
return-0x1;

},_0x57cb64=/[\x20\t\r\n\f]+/g,_0x4cb5ab=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x3720b9=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x3c0912=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x17616b=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x5a6a5b=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x11a945=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x5103e0={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x665e6d=/^(?:input|select|textarea|button)$/i,_0x5c7cb4=/^h\d$/i,_0x6b23b0=/^[^{
]+\{
\s*\[native \w/,_0x3eede6=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x2515c1=/[+~]/,_0x231102=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x382767=function(_0x44362a,_0xf09c0f,_0x2d1ba1){
_0x44362a='0x'+_0xf09c0f-0x10000;
return _0x44362a!==_0x44362a||_0x2d1ba1?_0xf09c0f:0x0>_0x44362a?String['fromCharCode'](_0x44362a+0x10000):String['fromCharCode'](_0x44362a>>0xa|0xd800,0x3ff&_0x44362a|0xdc00);

},_0x2ffe28=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x400c4a=function(_0x4b101b,_0x542a5c){
return _0x542a5c?' '===_0x4b101b?'�':_0x4b101b['slice'](0x0,-0x1)+'\x5c'+_0x4b101b['charCodeAt'](_0x4b101b['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x4b101b;

},_0x3764d5=function(){
_0x1a8bf3();

},_0x2ca287=_0x4e6fe0(function(_0x556ac6){
return!0x0===_0x556ac6['disabled']&&('form'in _0x556ac6||'label'in _0x556ac6);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x2c2430['apply'](_0x48e962=_0x274c8c['call'](_0x3efed8['childNodes']),_0x3efed8['childNodes']),_0x48e962[_0x3efed8['childNodes']['length']]['nodeType'];

}catch(_0x15b6af){
_0x2c2430={
'apply':_0x48e962['length']?function(_0x31b9d5,_0x435275){
_0x44e5ba['apply'](_0x31b9d5,_0x274c8c['call'](_0x435275));

}:function(_0x548dcc,_0x2c512d){
for(var _0x58eb63=_0x548dcc['length'],_0x1a4a84=0x0;
_0x548dcc[_0x58eb63++]=_0x2c512d[_0x1a4a84++];
);
_0x548dcc['length']=_0x58eb63-0x1;

}
};

}_0xb578f6=_0x32538e['support']={

};
_0x13affc=_0x32538e['isXML']=function(_0x456b73){
_0x456b73=_0x456b73&&(_0x456b73['ownerDocument']||_0x456b73)['documentElement'];
return!!_0x456b73&&'HTML'!==_0x456b73['nodeName'];

};
_0x1a8bf3=_0x32538e['setDocument']=function(_0x5cf03d){
var _0x411fcd,_0x3ee3c8;
_0x5cf03d=_0x5cf03d?_0x5cf03d['ownerDocument']||_0x5cf03d:_0x3efed8;
return _0x5cf03d!==_0x205e56&&0x9===_0x5cf03d['nodeType']&&_0x5cf03d['documentElement']?(_0x205e56=_0x5cf03d,_0x12cfdc=_0x205e56['documentElement'],_0x5c0dbd=!_0x13affc(_0x205e56),_0x3efed8!==_0x205e56&&(_0x3ee3c8=_0x205e56['defaultView'])&&_0x3ee3c8['top']!==_0x3ee3c8&&(_0x3ee3c8['addEventListener']?_0x3ee3c8['addEventListener']('unload',_0x3764d5,!0x1):_0x3ee3c8['attachEvent']&&_0x3ee3c8['attachEvent']('onunload',_0x3764d5)),_0xb578f6['attributes']=_0x47112f(function(_0x590bfd){
return _0x590bfd['className']='i',!_0x590bfd['getAttribute']('className');

}),_0xb578f6['getElementsByTagName']=_0x47112f(function(_0x2a2889){
return _0x2a2889['appendChild'](_0x205e56['createComment']('')),!_0x2a2889['getElementsByTagName']('*')['length'];

}),_0xb578f6['getElementsByClassName']=_0x6b23b0['test'](_0x205e56['getElementsByClassName']),_0xb578f6['getById']=_0x47112f(function(_0xeacbb2){
return _0x12cfdc['appendChild'](_0xeacbb2)['id']=_0x378475,!_0x205e56['getElementsByName']||!_0x205e56['getElementsByName'](_0x378475)['length'];

}),_0xb578f6['getById']?(_0x569f5e['filter']['ID']=function(_0x5f0a6f){
var _0x3c0fe2=_0x5f0a6f['replace'](_0x231102,_0x382767);
return function(_0x4f74f3){
return _0x4f74f3['getAttribute']('id')===_0x3c0fe2;

};

},_0x569f5e['find']['ID']=function(_0x330845,_0x5e4870){
if('undefined'!=typeof _0x5e4870['getElementById']&&_0x5c0dbd){
var _0x5c84fc=_0x5e4870['getElementById'](_0x330845);
return _0x5c84fc?[_0x5c84fc]:[];

}
}):(_0x569f5e['filter']['ID']=function(_0xf691a0){
var _0x454538=_0xf691a0['replace'](_0x231102,_0x382767);
return function(_0x3a53a0){
return(_0x3a53a0='undefined'!=typeof _0x3a53a0['getAttributeNode']&&_0x3a53a0['getAttributeNode']('id'))&&_0x3a53a0['value']===_0x454538;

};

},_0x569f5e['find']['ID']=function(_0x27833f,_0x575813){
if('undefined'!=typeof _0x575813['getElementById']&&_0x5c0dbd){
var _0x39cb9f,_0x438d96,_0x54518d,_0x575105=_0x575813['getElementById'](_0x27833f);
if(_0x575105){
if(_0x39cb9f=_0x575105['getAttributeNode']('id'),_0x39cb9f&&_0x39cb9f['value']===_0x27833f)return[_0x575105];
_0x54518d=_0x575813['getElementsByName'](_0x27833f);
for(_0x438d96=0x0;
_0x575105=_0x54518d[_0x438d96++];
)if(_0x39cb9f=_0x575105['getAttributeNode']('id'),_0x39cb9f&&_0x39cb9f['value']===_0x27833f)return[_0x575105];

}return[];

}
}),_0x569f5e['find']['TAG']=_0xb578f6['getElementsByTagName']?function(_0x17a3ca,_0x12640d){
return'undefined'!=typeof _0x12640d['getElementsByTagName']?_0x12640d['getElementsByTagName'](_0x17a3ca):_0xb578f6['qsa']?_0x12640d['querySelectorAll'](_0x17a3ca):void 0x0;

}:function(_0x377763,_0x5959e2){
var _0x284287,_0x5a8bac=[],_0x795f4c=0x0,_0xd200f0=_0x5959e2['getElementsByTagName'](_0x377763);
if('*'===_0x377763){
for(;
_0x284287=_0xd200f0[_0x795f4c++];
)0x1===_0x284287['nodeType']&&_0x5a8bac['push'](_0x284287);
return _0x5a8bac;

}return _0xd200f0;

},_0x569f5e['find']['CLASS']=_0xb578f6['getElementsByClassName']&&function(_0x492035,_0x10acda){
if('undefined'!=typeof _0x10acda['getElementsByClassName']&&_0x5c0dbd)return _0x10acda['getElementsByClassName'](_0x492035);

},_0x52486d=[],_0x16eb9d=[],(_0xb578f6['qsa']=_0x6b23b0['test'](_0x205e56['querySelectorAll']))&&(_0x47112f(function(_0x19435c){
_0x12cfdc['appendChild'](_0x19435c)['innerHTML']='<a\x20id=\x27'+_0x378475+'\x27></a><select\x20id=\x27'+_0x378475+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x19435c['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x16eb9d['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x19435c['querySelectorAll']('[selected]')['length']||_0x16eb9d['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x19435c['querySelectorAll']('[id~='+_0x378475+'-]')['length']||_0x16eb9d['push']('~=');
_0x19435c['querySelectorAll'](':checked')['length']||_0x16eb9d['push'](':checked');
_0x19435c['querySelectorAll']('a#'+_0x378475+'+*')['length']||_0x16eb9d['push']('.#.+[+~]');

}),_0x47112f(function(_0x25a848){
_0x25a848['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x2189ea=_0x205e56['createElement']('input');
_0x2189ea['setAttribute']('type','hidden');
_0x25a848['appendChild'](_0x2189ea)['setAttribute']('name','D');
_0x25a848['querySelectorAll']('[name=d]')['length']&&_0x16eb9d['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x25a848['querySelectorAll'](':enabled')['length']&&_0x16eb9d['push'](':enabled',':disabled');
_0x12cfdc['appendChild'](_0x25a848)['disabled']=!0x0;
0x2!==_0x25a848['querySelectorAll'](':disabled')['length']&&_0x16eb9d['push'](':enabled',':disabled');
_0x25a848['querySelectorAll']('*,:x');
_0x16eb9d['push'](',.*:');

})),(_0xb578f6['matchesSelector']=_0x6b23b0['test'](_0x505f6d=_0x12cfdc['matches']||_0x12cfdc['webkitMatchesSelector']||_0x12cfdc['mozMatchesSelector']||_0x12cfdc['oMatchesSelector']||_0x12cfdc['msMatchesSelector']))&&_0x47112f(function(_0x3b2a3d){
_0xb578f6['disconnectedMatch']=_0x505f6d['call'](_0x3b2a3d,'*');
_0x505f6d['call'](_0x3b2a3d,'[s!=\x27\x27]:x');
_0x52486d['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x16eb9d=_0x16eb9d['length']&&RegExp(_0x16eb9d['join']('|')),_0x52486d=_0x52486d['length']&&RegExp(_0x52486d['join']('|')),_0x411fcd=_0x6b23b0['test'](_0x12cfdc['compareDocumentPosition']),_0x2a2528=_0x411fcd||_0x6b23b0['test'](_0x12cfdc['contains'])?function(_0x52e94d,_0x1a0a05){
var _0x35e514=0x9===_0x52e94d['nodeType']?_0x52e94d['documentElement']:_0x52e94d,_0xf6907e=_0x1a0a05&&_0x1a0a05['parentNode'];
return _0x52e94d===_0xf6907e||!(!_0xf6907e||0x1!==_0xf6907e['nodeType']||!(_0x35e514['contains']?_0x35e514['contains'](_0xf6907e):_0x52e94d['compareDocumentPosition']&&0x10&_0x52e94d['compareDocumentPosition'](_0xf6907e)));

}:function(_0x5df628,_0xfdc998){
if(_0xfdc998)for(;
_0xfdc998=_0xfdc998['parentNode'];
)if(_0xfdc998===_0x5df628)return!0x0;
return!0x1;

},_0x7d10f8=_0x411fcd?function(_0x2fb528,_0x44672c){
if(_0x2fb528===_0x44672c)return _0x5c97ff=!0x0,0x0;
var _0x1fb907=!_0x2fb528['compareDocumentPosition']-!_0x44672c['compareDocumentPosition'];
return _0x1fb907?_0x1fb907:(_0x1fb907=(_0x2fb528['ownerDocument']||_0x2fb528)===(_0x44672c['ownerDocument']||_0x44672c)?_0x2fb528['compareDocumentPosition'](_0x44672c):0x1,0x1&_0x1fb907||!_0xb578f6['sortDetached']&&_0x44672c['compareDocumentPosition'](_0x2fb528)===_0x1fb907?_0x2fb528===_0x205e56||_0x2fb528['ownerDocument']===_0x3efed8&&_0x2a2528(_0x3efed8,_0x2fb528)?-0x1:_0x44672c===_0x205e56||_0x44672c['ownerDocument']===_0x3efed8&&_0x2a2528(_0x3efed8,_0x44672c)?0x1:_0x9361c6?_0x11ac7d(_0x9361c6,_0x2fb528)-_0x11ac7d(_0x9361c6,_0x44672c):0x0:0x4&_0x1fb907?-0x1:0x1);

}:function(_0x28e4a0,_0x3afd11){
if(_0x28e4a0===_0x3afd11)return _0x5c97ff=!0x0,0x0;
var _0x3d2373,_0xe6c14f=0x0;
_0x3d2373=_0x28e4a0['parentNode'];
var _0x420706=_0x3afd11['parentNode'],_0x3f0934=[_0x28e4a0],_0x42ed7b=[_0x3afd11];
if(!_0x3d2373||!_0x420706)return _0x28e4a0===_0x205e56?-0x1:_0x3afd11===_0x205e56?0x1:_0x3d2373?-0x1:_0x420706?0x1:_0x9361c6?_0x11ac7d(_0x9361c6,_0x28e4a0)-_0x11ac7d(_0x9361c6,_0x3afd11):0x0;
if(_0x3d2373===_0x420706)return _0x31a604(_0x28e4a0,_0x3afd11);
for(_0x3d2373=_0x28e4a0;
_0x3d2373=_0x3d2373['parentNode'];
)_0x3f0934['unshift'](_0x3d2373);
for(_0x3d2373=_0x3afd11;
_0x3d2373=_0x3d2373['parentNode'];
)_0x42ed7b['unshift'](_0x3d2373);
for(;
_0x3f0934[_0xe6c14f]===_0x42ed7b[_0xe6c14f];
)_0xe6c14f++;
return _0xe6c14f?_0x31a604(_0x3f0934[_0xe6c14f],_0x42ed7b[_0xe6c14f]):_0x3f0934[_0xe6c14f]===_0x3efed8?-0x1:_0x42ed7b[_0xe6c14f]===_0x3efed8?0x1:0x0;

},_0x205e56):_0x205e56;

};
_0x32538e['matches']=function(_0x3efd18,_0x3c62ae){
return _0x32538e(_0x3efd18,null,null,_0x3c62ae);

};
_0x32538e['matchesSelector']=function(_0x365534,_0x5be20b){
if((_0x365534['ownerDocument']||_0x365534)!==_0x205e56&&_0x1a8bf3(_0x365534),_0x5be20b=_0x5be20b['replace'](_0x17616b,'=\x27$1\x27]'),_0xb578f6['matchesSelector']&&_0x5c0dbd&&!_0x435fa1[_0x5be20b+'\x20']&&(!_0x52486d||!_0x52486d['test'](_0x5be20b))&&(!_0x16eb9d||!_0x16eb9d['test'](_0x5be20b)))try{
var _0x20e4bd=_0x505f6d['call'](_0x365534,_0x5be20b);
if(_0x20e4bd||_0xb578f6['disconnectedMatch']||_0x365534['document']&&0xb!==_0x365534['document']['nodeType'])return _0x20e4bd;

}catch(_0xbee041){

}return 0x0<_0x32538e(_0x5be20b,_0x205e56,null,[_0x365534])['length'];

};
_0x32538e['contains']=function(_0x3d3a6b,_0x59ca64){
return(_0x3d3a6b['ownerDocument']||_0x3d3a6b)!==_0x205e56&&_0x1a8bf3(_0x3d3a6b),_0x2a2528(_0x3d3a6b,_0x59ca64);

};
_0x32538e['attr']=function(_0x5e7768,_0x462768){
(_0x5e7768['ownerDocument']||_0x5e7768)!==_0x205e56&&_0x1a8bf3(_0x5e7768);
var _0x3c7cd0=_0x569f5e['attrHandle'][_0x462768['toLowerCase']()],_0x3c7cd0=_0x3c7cd0&&_0x6531db['call'](_0x569f5e['attrHandle'],_0x462768['toLowerCase']())?_0x3c7cd0(_0x5e7768,_0x462768,!_0x5c0dbd):void 0x0;
return void 0x0!==_0x3c7cd0?_0x3c7cd0:_0xb578f6['attributes']||!_0x5c0dbd?_0x5e7768['getAttribute'](_0x462768):(_0x3c7cd0=_0x5e7768['getAttributeNode'](_0x462768))&&_0x3c7cd0['specified']?_0x3c7cd0['value']:null;

};
_0x32538e['escape']=function(_0x50d0b0){
return(_0x50d0b0+'')['replace'](_0x2ffe28,_0x400c4a);

};
_0x32538e['error']=function(_0x19baca){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x19baca);

};
_0x32538e['uniqueSort']=function(_0x273ea5){
var _0x3795b6,_0x22516b=[],_0x365903=0x0,_0x243bbf=0x0;
if(_0x5c97ff=!_0xb578f6['detectDuplicates'],_0x9361c6=!_0xb578f6['sortStable']&&_0x273ea5['slice'](0x0),_0x273ea5['sort'](_0x7d10f8),_0x5c97ff){
for(;
_0x3795b6=_0x273ea5[_0x243bbf++];
)_0x3795b6===_0x273ea5[_0x243bbf]&&(_0x365903=_0x22516b['push'](_0x243bbf));
for(;
_0x365903--;
)_0x273ea5['splice'](_0x22516b[_0x365903],0x1);

}return _0x9361c6=null,_0x273ea5;

};
_0x495eba=_0x32538e['getText']=function(_0x194dcd){
var _0x4035f2,_0x20a870='',_0x173a13=0x0;
if(_0x4035f2=_0x194dcd['nodeType'])if(0x1===_0x4035f2||0x9===_0x4035f2||0xb===_0x4035f2){
if('string'==typeof _0x194dcd['textContent'])return _0x194dcd['textContent'];
for(_0x194dcd=_0x194dcd['firstChild'];
_0x194dcd;
_0x194dcd=_0x194dcd['nextSibling'])_0x20a870+=_0x495eba(_0x194dcd);

}else{
if(0x3===_0x4035f2||0x4===_0x4035f2)return _0x194dcd['nodeValue'];

}else for(;
_0x4035f2=_0x194dcd[_0x173a13++];
)_0x20a870+=_0x495eba(_0x4035f2);
return _0x20a870;

};
_0x569f5e=_0x32538e['selectors']={
'cacheLength':0x32,'createPseudo':_0x38ff5f,'match':_0x5103e0,'attrHandle':{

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
'ATTR':function(_0x34cf6f){
return _0x34cf6f[0x1]=_0x34cf6f[0x1]['replace'](_0x231102,_0x382767),_0x34cf6f[0x3]=(_0x34cf6f[0x3]||_0x34cf6f[0x4]||_0x34cf6f[0x5]||'')['replace'](_0x231102,_0x382767),'~='===_0x34cf6f[0x2]&&(_0x34cf6f[0x3]='\x20'+_0x34cf6f[0x3]+'\x20'),_0x34cf6f['slice'](0x0,0x4);

},'CHILD':function(_0xb67e05){
return _0xb67e05[0x1]=_0xb67e05[0x1]['toLowerCase'](),'nth'===_0xb67e05[0x1]['slice'](0x0,0x3)?(_0xb67e05[0x3]||_0x32538e['error'](_0xb67e05[0x0]),_0xb67e05[0x4]=+(_0xb67e05[0x4]?_0xb67e05[0x5]+(_0xb67e05[0x6]||0x1):0x2*('even'===_0xb67e05[0x3]||'odd'===_0xb67e05[0x3])),_0xb67e05[0x5]=+(_0xb67e05[0x7]+_0xb67e05[0x8]||'odd'===_0xb67e05[0x3])):_0xb67e05[0x3]&&_0x32538e['error'](_0xb67e05[0x0]),_0xb67e05;

},'PSEUDO':function(_0x4fc389){
var _0x693fdc,_0x78d921=!_0x4fc389[0x6]&&_0x4fc389[0x2];
return _0x5103e0['CHILD']['test'](_0x4fc389[0x0])?null:(_0x4fc389[0x3]?_0x4fc389[0x2]=_0x4fc389[0x4]||_0x4fc389[0x5]||'':_0x78d921&&_0x5a6a5b['test'](_0x78d921)&&(_0x693fdc=_0x41f3e3(_0x78d921,!0x0))&&(_0x693fdc=_0x78d921['indexOf'](')',_0x78d921['length']-_0x693fdc)-_0x78d921['length'])&&(_0x4fc389[0x0]=_0x4fc389[0x0]['slice'](0x0,_0x693fdc),_0x4fc389[0x2]=_0x78d921['slice'](0x0,_0x693fdc)),_0x4fc389['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x1c8bfb){
var _0x59047b=_0x1c8bfb['replace'](_0x231102,_0x382767)['toLowerCase']();
return'*'===_0x1c8bfb?function(){
return!0x0;

}:function(_0x4510c1){
return _0x4510c1['nodeName']&&_0x4510c1['nodeName']['toLowerCase']()===_0x59047b;

};

},'CLASS':function(_0x597bf5){
var _0x49e04c=_0x11f095[_0x597bf5+'\x20'];
return _0x49e04c||(_0x49e04c=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x597bf5+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x11f095(_0x597bf5,function(_0x38ed49){
return _0x49e04c['test']('string'==typeof _0x38ed49['className']&&_0x38ed49['className']||'undefined'!=typeof _0x38ed49['getAttribute']&&_0x38ed49['getAttribute']('class')||'');

});

},'ATTR':function(_0x31aea5,_0x35e6ba,_0x123acc){
return function(_0x4157d3){
_0x4157d3=_0x32538e['attr'](_0x4157d3,_0x31aea5);
return null==_0x4157d3?'!='===_0x35e6ba:!_0x35e6ba||(_0x4157d3+='','='===_0x35e6ba?_0x4157d3===_0x123acc:'!='===_0x35e6ba?_0x4157d3!==_0x123acc:'^='===_0x35e6ba?_0x123acc&&0x0===_0x4157d3['indexOf'](_0x123acc):'*='===_0x35e6ba?_0x123acc&&-0x1<_0x4157d3['indexOf'](_0x123acc):'$='===_0x35e6ba?_0x123acc&&_0x4157d3['slice'](-_0x123acc['length'])===_0x123acc:'~='===_0x35e6ba?-0x1<('\x20'+_0x4157d3['replace'](_0x57cb64,'\x20')+'\x20')['indexOf'](_0x123acc):'|='===_0x35e6ba&&(_0x4157d3===_0x123acc||_0x4157d3['slice'](0x0,_0x123acc['length']+0x1)===_0x123acc+'-'));

};

},'CHILD':function(_0x362fb9,_0x51d3c4,_0x2b94d6,_0x105a2d,_0x550fde){
var _0x27dfad='nth'!==_0x362fb9['slice'](0x0,0x3),_0x2e6993='last'!==_0x362fb9['slice'](-0x4),_0x19851c='of-type'===_0x51d3c4;
return 0x1===_0x105a2d&&0x0===_0x550fde?function(_0x3865fc){
return!!_0x3865fc['parentNode'];

}:function(_0x300298,_0x3ec5cc,_0x39e93f){
var _0x2876c5,_0x3e58b5,_0x4ffed9,_0x23dde2,_0x559f1f,_0x374b4f;
_0x3ec5cc=_0x27dfad!==_0x2e6993?'nextSibling':'previousSibling';
var _0xd0ad7d=_0x300298['parentNode'],_0x327aba=_0x19851c&&_0x300298['nodeName']['toLowerCase']();
_0x39e93f=!_0x39e93f&&!_0x19851c;
var _0x8919a1=!0x1;
if(_0xd0ad7d){
if(_0x27dfad){
for(;
_0x3ec5cc;
){
for(_0x23dde2=_0x300298;
_0x23dde2=_0x23dde2[_0x3ec5cc];
)if(_0x19851c?_0x23dde2['nodeName']['toLowerCase']()===_0x327aba:0x1===_0x23dde2['nodeType'])return!0x1;
_0x374b4f=_0x3ec5cc='only'===_0x362fb9&&!_0x374b4f&&'nextSibling';

}return!0x0;

}if(_0x374b4f=[_0x2e6993?_0xd0ad7d['firstChild']:_0xd0ad7d['lastChild']],_0x2e6993&&_0x39e93f){
_0x23dde2=_0xd0ad7d;
_0x4ffed9=_0x23dde2[_0x378475]||(_0x23dde2[_0x378475]={

});
_0x3e58b5=_0x4ffed9[_0x23dde2['uniqueID']]||(_0x4ffed9[_0x23dde2['uniqueID']]={

});
_0x2876c5=_0x3e58b5[_0x362fb9]||[];
_0x8919a1=(_0x559f1f=_0x2876c5[0x0]===_0x42d16f&&_0x2876c5[0x1])&&_0x2876c5[0x2];
for(_0x23dde2=_0x559f1f&&_0xd0ad7d['childNodes'][_0x559f1f];
_0x23dde2=++_0x559f1f&&_0x23dde2&&_0x23dde2[_0x3ec5cc]||(_0x8919a1=_0x559f1f=0x0)||_0x374b4f['pop']();
)if(0x1===_0x23dde2['nodeType']&&++_0x8919a1&&_0x23dde2===_0x300298){
_0x3e58b5[_0x362fb9]=[_0x42d16f,_0x559f1f,_0x8919a1];
break;

}
}else if(_0x39e93f&&(_0x23dde2=_0x300298,_0x4ffed9=_0x23dde2[_0x378475]||(_0x23dde2[_0x378475]={

}),_0x3e58b5=_0x4ffed9[_0x23dde2['uniqueID']]||(_0x4ffed9[_0x23dde2['uniqueID']]={

}),_0x2876c5=_0x3e58b5[_0x362fb9]||[],_0x559f1f=_0x2876c5[0x0]===_0x42d16f&&_0x2876c5[0x1],_0x8919a1=_0x559f1f),!0x1===_0x8919a1)for(;
(_0x23dde2=++_0x559f1f&&_0x23dde2&&_0x23dde2[_0x3ec5cc]||(_0x8919a1=_0x559f1f=0x0)||_0x374b4f['pop']())&&(!(_0x19851c?_0x23dde2['nodeName']['toLowerCase']()===_0x327aba:0x1===_0x23dde2['nodeType'])||!++_0x8919a1||!(_0x39e93f&&(_0x4ffed9=_0x23dde2[_0x378475]||(_0x23dde2[_0x378475]={

}),_0x3e58b5=_0x4ffed9[_0x23dde2['uniqueID']]||(_0x4ffed9[_0x23dde2['uniqueID']]={

}),_0x3e58b5[_0x362fb9]=[_0x42d16f,_0x8919a1]),_0x23dde2===_0x300298));
);
return _0x8919a1-=_0x550fde,_0x8919a1===_0x105a2d||0x0===_0x8919a1%_0x105a2d&&0x0<=_0x8919a1/_0x105a2d;

}
};

},'PSEUDO':function(_0x3b9602,_0x4b4c44){
var _0x3fd424,_0x575cdd=_0x569f5e['pseudos'][_0x3b9602]||_0x569f5e['setFilters'][_0x3b9602['toLowerCase']()]||_0x32538e['error']('unsupported\x20pseudo:\x20'+_0x3b9602);
return _0x575cdd[_0x378475]?_0x575cdd(_0x4b4c44):0x1<_0x575cdd['length']?(_0x3fd424=[_0x3b9602,_0x3b9602,'',_0x4b4c44],_0x569f5e['setFilters']['hasOwnProperty'](_0x3b9602['toLowerCase']())?_0x38ff5f(function(_0x3773c6,_0x3852fe){
for(var _0x12e0e5,_0x3842a3=_0x575cdd(_0x3773c6,_0x4b4c44),_0x78afbe=_0x3842a3['length'];
_0x78afbe--;
)_0x12e0e5=_0x11ac7d(_0x3773c6,_0x3842a3[_0x78afbe]),_0x3773c6[_0x12e0e5]=!(_0x3852fe[_0x12e0e5]=_0x3842a3[_0x78afbe]);

}):function(_0x20d1d6){
return _0x575cdd(_0x20d1d6,0x0,_0x3fd424);

}):_0x575cdd;

}
},'pseudos':{
'not':_0x38ff5f(function(_0x22f95a){
var _0x537daa=[],_0x1e4011=[],_0x2168d8=_0xe81c74(_0x22f95a['replace'](_0x4cb5ab,'$1'));
return _0x2168d8[_0x378475]?_0x38ff5f(function(_0x4b5ee2,_0x3ab855,_0x24a3ae,_0x4b0845){
var _0x58ab02;
_0x24a3ae=_0x2168d8(_0x4b5ee2,null,_0x4b0845,[]);
for(_0x4b0845=_0x4b5ee2['length'];
_0x4b0845--;
)(_0x58ab02=_0x24a3ae[_0x4b0845])&&(_0x4b5ee2[_0x4b0845]=!(_0x3ab855[_0x4b0845]=_0x58ab02));

}):function(_0x509121,_0x5d8c6c,_0x4d3b50){
return _0x537daa[0x0]=_0x509121,_0x2168d8(_0x537daa,null,_0x4d3b50,_0x1e4011),_0x537daa[0x0]=null,!_0x1e4011['pop']();

};

}),'has':_0x38ff5f(function(_0x211135){
return function(_0x26c018){
return 0x0<_0x32538e(_0x211135,_0x26c018)['length'];

};

}),'contains':_0x38ff5f(function(_0x54bc77){
return _0x54bc77=_0x54bc77['replace'](_0x231102,_0x382767),function(_0x5cadac){
return-0x1<(_0x5cadac['textContent']||_0x5cadac['innerText']||_0x495eba(_0x5cadac))['indexOf'](_0x54bc77);

};

}),'lang':_0x38ff5f(function(_0x1af139){
return _0x11a945['test'](_0x1af139||'')||_0x32538e['error']('unsupported\x20lang:\x20'+_0x1af139),_0x1af139=_0x1af139['replace'](_0x231102,_0x382767)['toLowerCase'](),function(_0xece4c8){
var _0x23d489;
do if(_0x23d489=_0x5c0dbd?_0xece4c8['lang']:_0xece4c8['getAttribute']('xml:lang')||_0xece4c8['getAttribute']('lang'))return _0x23d489=_0x23d489['toLowerCase'](),_0x23d489===_0x1af139||0x0===_0x23d489['indexOf'](_0x1af139+'-');
while((_0xece4c8=_0xece4c8['parentNode'])&&0x1===_0xece4c8['nodeType']);
return!0x1;

};

}),'target':function(_0x235de0){
var _0x1f8ffc=_0x376b6f['location']&&_0x376b6f['location']['hash'];
return _0x1f8ffc&&_0x1f8ffc['slice'](0x1)===_0x235de0['id'];

},'root':function(_0x3e2fa7){
return _0x3e2fa7===_0x12cfdc;

},'focus':function(_0x2ca6aa){
return _0x2ca6aa===_0x205e56['activeElement']&&(!_0x205e56['hasFocus']||_0x205e56['hasFocus']())&&!(!_0x2ca6aa['type']&&!_0x2ca6aa['href']&&!~_0x2ca6aa['tabIndex']);

},'enabled':_0x1daceb(!0x1),'disabled':_0x1daceb(!0x0),'checked':function(_0x165bbe){
var _0x16a24f=_0x165bbe['nodeName']['toLowerCase']();
return'input'===_0x16a24f&&!!_0x165bbe['checked']||'option'===_0x16a24f&&!!_0x165bbe['selected'];

},'selected':function(_0x2346aa){
return _0x2346aa['parentNode']&&_0x2346aa['parentNode']['selectedIndex'],!0x0===_0x2346aa['selected'];

},'empty':function(_0x1e0d70){
for(_0x1e0d70=_0x1e0d70['firstChild'];
_0x1e0d70;
_0x1e0d70=_0x1e0d70['nextSibling'])if(0x6>_0x1e0d70['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x5303af){
return!_0x569f5e['pseudos']['empty'](_0x5303af);

},'header':function(_0x4dedd8){
return _0x5c7cb4['test'](_0x4dedd8['nodeName']);

},'input':function(_0x82f22c){
return _0x665e6d['test'](_0x82f22c['nodeName']);

},'button':function(_0x4e98ab){
var _0x7ef1c8=_0x4e98ab['nodeName']['toLowerCase']();
return'input'===_0x7ef1c8&&'button'===_0x4e98ab['type']||'button'===_0x7ef1c8;

},'text':function(_0x50cca2){
var _0x35b4e1;
return'input'===_0x50cca2['nodeName']['toLowerCase']()&&'text'===_0x50cca2['type']&&(null==(_0x35b4e1=_0x50cca2['getAttribute']('type'))||'text'===_0x35b4e1['toLowerCase']());

},'first':_0x8fddfd(function(){
return[0x0];

}),'last':_0x8fddfd(function(_0x54aefb,_0x35e84a){
return[_0x35e84a-0x1];

}),'eq':_0x8fddfd(function(_0x5b2bd4,_0x375bf3,_0x5d6218){
return[0x0>_0x5d6218?_0x5d6218+_0x375bf3:_0x5d6218];

}),'even':_0x8fddfd(function(_0xc3065d,_0x562d3e){
for(var _0x567bea=0x0;
_0x567bea<_0x562d3e;
_0x567bea+=0x2)_0xc3065d['push'](_0x567bea);
return _0xc3065d;

}),'odd':_0x8fddfd(function(_0x10c2aa,_0x4153dd){
for(var _0x516cc0=0x1;
_0x516cc0<_0x4153dd;
_0x516cc0+=0x2)_0x10c2aa['push'](_0x516cc0);
return _0x10c2aa;

}),'lt':_0x8fddfd(function(_0x501de8,_0xd4781,_0x3efdc9){
for(_0xd4781=0x0>_0x3efdc9?_0x3efdc9+_0xd4781:_0x3efdc9;
0x0<=--_0xd4781;
)_0x501de8['push'](_0xd4781);
return _0x501de8;

}),'gt':_0x8fddfd(function(_0x41eda1,_0x915f2,_0xdc97d1){
for(_0xdc97d1=0x0>_0xdc97d1?_0xdc97d1+_0x915f2:_0xdc97d1;
++_0xdc97d1<_0x915f2;
)_0x41eda1['push'](_0xdc97d1);
return _0x41eda1;

})
}
};
_0x569f5e['pseudos']['nth']=_0x569f5e['pseudos']['eq'];
for(_0x112cb0 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x569f5e['pseudos'][_0x112cb0]=_0x5acc92(_0x112cb0);
for(_0x112cb0 in{
'submit':!0x0,'reset':!0x0
})_0x569f5e['pseudos'][_0x112cb0]=_0x3e5e24(_0x112cb0);
_0x55a783['prototype']=_0x569f5e['filters']=_0x569f5e['pseudos'];
_0x569f5e['setFilters']=new _0x55a783();
_0x41f3e3=_0x32538e['tokenize']=function(_0x78445f,_0x4c7c87){
var _0x5cec75,_0x34a44e,_0xf77f3d,_0x2dc2ba,_0x4c4a3d,_0x7aa6a,_0x3735f6;
if(_0x4c4a3d=_0x234b30[_0x78445f+'\x20'])return _0x4c7c87?0x0:_0x4c4a3d['slice'](0x0);
_0x4c4a3d=_0x78445f;
_0x7aa6a=[];
for(_0x3735f6=_0x569f5e['preFilter'];
_0x4c4a3d;
){
_0x5cec75&&!(_0x34a44e=_0x3720b9['exec'](_0x4c4a3d))||(_0x34a44e&&(_0x4c4a3d=_0x4c4a3d['slice'](_0x34a44e[0x0]['length'])||_0x4c4a3d),_0x7aa6a['push'](_0xf77f3d=[]));
_0x5cec75=!0x1;
(_0x34a44e=_0x3c0912['exec'](_0x4c4a3d))&&(_0x5cec75=_0x34a44e['shift'](),_0xf77f3d['push']({
'value':_0x5cec75,'type':_0x34a44e[0x0]['replace'](_0x4cb5ab,'\x20')
}),_0x4c4a3d=_0x4c4a3d['slice'](_0x5cec75['length']));
for(_0x2dc2ba in _0x569f5e['filter'])!(_0x34a44e=_0x5103e0[_0x2dc2ba]['exec'](_0x4c4a3d))||_0x3735f6[_0x2dc2ba]&&!(_0x34a44e=_0x3735f6[_0x2dc2ba](_0x34a44e))||(_0x5cec75=_0x34a44e['shift'](),_0xf77f3d['push']({
'value':_0x5cec75,'type':_0x2dc2ba,'matches':_0x34a44e
}),_0x4c4a3d=_0x4c4a3d['slice'](_0x5cec75['length']));
if(!_0x5cec75)break;

}return _0x4c7c87?_0x4c4a3d['length']:_0x4c4a3d?_0x32538e['error'](_0x78445f):_0x234b30(_0x78445f,_0x7aa6a)['slice'](0x0);

};
_0x41e64d=(_0xe81c74=_0x32538e['compile']=function(_0x22eb4e,_0x25f583){
var _0x2bcde2,_0x46ca71=[],_0x1e6215=[],_0xe33bf5=_0x435fa1[_0x22eb4e+'\x20'];
if(!_0xe33bf5){
_0x25f583||(_0x25f583=_0x41f3e3(_0x22eb4e));
for(_0x2bcde2=_0x25f583['length'];
_0x2bcde2--;
)_0xe33bf5=_0x135e5e(_0x25f583[_0x2bcde2]),_0xe33bf5[_0x378475]?_0x46ca71['push'](_0xe33bf5):_0x1e6215['push'](_0xe33bf5);
_0x2bcde2=_0x435fa1;
var _0xaef311=0x0<_0x46ca71['length'],_0x448b0a=0x0<_0x1e6215['length'],_0xe33bf5=function(_0x768df,_0x5140b4,_0x562574,_0x253039,_0x183775){
var _0x1a8ad7,_0x236dc4,_0x15dc9f,_0x2c5ead=0x0,_0x192045='0',_0x432212=_0x768df&&[],_0x39724a=[],_0x2229c8=_0x16ee58,_0x5515a5=_0x768df||_0x448b0a&&_0x569f5e['find']['TAG']('*',_0x183775),_0x4b463f=_0x42d16f+=null==_0x2229c8?0x1:Math['random']()||0.1,_0xc10892=_0x5515a5['length'];
for(_0x183775&&(_0x16ee58=_0x5140b4===_0x205e56||_0x5140b4||_0x183775);
_0x192045!==_0xc10892&&null!=(_0x1a8ad7=_0x5515a5[_0x192045]);
_0x192045++){
if(_0x448b0a&&_0x1a8ad7){
_0x236dc4=0x0;
for(_0x5140b4||_0x1a8ad7['ownerDocument']===_0x205e56||(_0x1a8bf3(_0x1a8ad7),_0x562574=!_0x5c0dbd);
_0x15dc9f=_0x1e6215[_0x236dc4++];
)if(_0x15dc9f(_0x1a8ad7,_0x5140b4||_0x205e56,_0x562574)){
_0x253039['push'](_0x1a8ad7);
break;

}_0x183775&&(_0x42d16f=_0x4b463f);

}_0xaef311&&((_0x1a8ad7=!_0x15dc9f&&_0x1a8ad7)&&_0x2c5ead--,_0x768df&&_0x432212['push'](_0x1a8ad7));

}if(_0x2c5ead+=_0x192045,_0xaef311&&_0x192045!==_0x2c5ead){
for(_0x236dc4=0x0;
_0x15dc9f=_0x46ca71[_0x236dc4++];
)_0x15dc9f(_0x432212,_0x39724a,_0x5140b4,_0x562574);
if(_0x768df){
if(0x0<_0x2c5ead)for(;
_0x192045--;
)_0x432212[_0x192045]||_0x39724a[_0x192045]||(_0x39724a[_0x192045]=_0x5465d2['call'](_0x253039));
_0x39724a=_0x4c29c0(_0x39724a);

}_0x2c2430['apply'](_0x253039,_0x39724a);
_0x183775&&!_0x768df&&0x0<_0x39724a['length']&&0x1<_0x2c5ead+_0x46ca71['length']&&_0x32538e['uniqueSort'](_0x253039);

}return _0x183775&&(_0x42d16f=_0x4b463f,_0x16ee58=_0x2229c8),_0x432212;

},_0xe33bf5=_0xaef311?_0x38ff5f(_0xe33bf5):_0xe33bf5,_0xe33bf5=_0x2bcde2(_0x22eb4e,_0xe33bf5);
_0xe33bf5['selector']=_0x22eb4e;

}return _0xe33bf5;

},_0x1bd758=_0x32538e['select']=function(_0x39d70e,_0x537bfa,_0x58ce9b,_0xf93f01){
var _0x555839,_0x3fb955,_0x536ddd,_0x4ee54f,_0x30030d,_0x2c1990='function'==typeof _0x39d70e&&_0x39d70e,_0x4e856f=!_0xf93f01&&_0x41f3e3(_0x39d70e=_0x2c1990['selector']||_0x39d70e);
if(_0x58ce9b=_0x58ce9b||[],0x1===_0x4e856f['length']){
if(_0x3fb955=_0x4e856f[0x0]=_0x4e856f[0x0]['slice'](0x0),0x2<_0x3fb955['length']&&'ID'===(_0x536ddd=_0x3fb955[0x0])['type']&&0x9===_0x537bfa['nodeType']&&_0x5c0dbd&&_0x569f5e['relative'][_0x3fb955[0x1]['type']]){
if(_0x537bfa=(_0x569f5e['find']['ID'](_0x536ddd['matches'][0x0]['replace'](_0x231102,_0x382767),_0x537bfa)||[])[0x0],!_0x537bfa)return _0x58ce9b;
_0x2c1990&&(_0x537bfa=_0x537bfa['parentNode']);
_0x39d70e=_0x39d70e['slice'](_0x3fb955['shift']()['value']['length']);

}for(_0x555839=_0x5103e0['needsContext']['test'](_0x39d70e)?0x0:_0x3fb955['length'];
_0x555839--&&!(_0x536ddd=_0x3fb955[_0x555839],_0x569f5e['relative'][_0x4ee54f=_0x536ddd['type']]);
)if((_0x30030d=_0x569f5e['find'][_0x4ee54f])&&(_0xf93f01=_0x30030d(_0x536ddd['matches'][0x0]['replace'](_0x231102,_0x382767),_0x2515c1['test'](_0x3fb955[0x0]['type'])&&_0x47632c(_0x537bfa['parentNode'])||_0x537bfa))){
if(_0x3fb955['splice'](_0x555839,0x1),_0x39d70e=_0xf93f01['length']&&_0x1effe2(_0x3fb955),!_0x39d70e)return _0x2c2430['apply'](_0x58ce9b,_0xf93f01),_0x58ce9b;
break;

}
}return(_0x2c1990||_0xe81c74(_0x39d70e,_0x4e856f))(_0xf93f01,_0x537bfa,!_0x5c0dbd,_0x58ce9b,!_0x537bfa||_0x2515c1['test'](_0x39d70e)&&_0x47632c(_0x537bfa['parentNode'])||_0x537bfa),_0x58ce9b;

},_0xb578f6['sortStable']=_0x378475['split']('')['sort'](_0x7d10f8)['join']('')===_0x378475,_0xb578f6['detectDuplicates']=!!_0x5c97ff,_0x1a8bf3(),_0xb578f6['sortDetached']=_0x47112f(function(_0x577277){
return 0x1&_0x577277['compareDocumentPosition'](_0x205e56['createElement']('fieldset'));

}),_0x47112f(function(_0x4dde92){
return _0x4dde92['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x4dde92['firstChild']['getAttribute']('href');

})||_0x26e439('type|href|height|width',function(_0x10b36d,_0x4706bc,_0x4d3821){
if(!_0x4d3821)return _0x10b36d['getAttribute'](_0x4706bc,'type'===_0x4706bc['toLowerCase']()?0x1:0x2);

}),_0xb578f6['attributes']&&_0x47112f(function(_0x4c7164){
return _0x4c7164['innerHTML']='<input/>',_0x4c7164['firstChild']['setAttribute']('value',''),''===_0x4c7164['firstChild']['getAttribute']('value');

})||_0x26e439('value',function(_0xcf11ed,_0x18f654,_0x3d6f90){
if(!_0x3d6f90&&'input'===_0xcf11ed['nodeName']['toLowerCase']())return _0xcf11ed['defaultValue'];

}),_0x47112f(function(_0xa50418){
return null==_0xa50418['getAttribute']('disabled');

})||_0x26e439('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x310a39,_0x15e20c,_0x454dac){
var _0x3d2575;
if(!_0x454dac)return!0x0===_0x310a39[_0x15e20c]?_0x15e20c['toLowerCase']():(_0x3d2575=_0x310a39['getAttributeNode'](_0x15e20c))&&_0x3d2575['specified']?_0x3d2575['value']:null;

}),_0x32538e);
_0x16dfc6['find']=_0x41e64d;
_0x16dfc6['expr']=_0x41e64d['selectors'];
_0x16dfc6['expr'][':']=_0x16dfc6['expr']['pseudos'];
_0x16dfc6['uniqueSort']=_0x16dfc6['unique']=_0x41e64d['uniqueSort'];
_0x16dfc6['text']=_0x41e64d['getText'];
_0x16dfc6['isXMLDoc']=_0x41e64d['isXML'];
_0x16dfc6['contains']=_0x41e64d['contains'];
_0x16dfc6['escapeSelector']=_0x41e64d['escape'];
var _0x44a84a=function(_0x1bc147,_0x4d1f3c,_0x523833){
for(var _0x29b637=[],_0x540ede=void 0x0!==_0x523833;
(_0x1bc147=_0x1bc147[_0x4d1f3c])&&0x9!==_0x1bc147['nodeType'];
)if(0x1===_0x1bc147['nodeType']){
if(_0x540ede&&_0x16dfc6(_0x1bc147)['is'](_0x523833))break;
_0x29b637['push'](_0x1bc147);

}return _0x29b637;

},_0x223e1e=function(_0x3c7141,_0x48afee){
for(var _0x4453a0=[];
_0x3c7141;
_0x3c7141=_0x3c7141['nextSibling'])0x1===_0x3c7141['nodeType']&&_0x3c7141!==_0x48afee&&_0x4453a0['push'](_0x3c7141);
return _0x4453a0;

},_0x2a5cdf=_0x16dfc6['expr']['match']['needsContext'],_0x2b6038=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x2fa285=/^.[^:#\[\.,]*$/;
_0x16dfc6['filter']=function(_0x422339,_0x404727,_0x602083){
var _0x2c2326=_0x404727[0x0];
return _0x602083&&(_0x422339=':not('+_0x422339+')'),0x1===_0x404727['length']&&0x1===_0x2c2326['nodeType']?_0x16dfc6['find']['matchesSelector'](_0x2c2326,_0x422339)?[_0x2c2326]:[]:_0x16dfc6['find']['matches'](_0x422339,_0x16dfc6['grep'](_0x404727,function(_0x112ca6){
return 0x1===_0x112ca6['nodeType'];

}));

};
_0x16dfc6['fn']['extend']({
'find':function(_0x1ba28f){
var _0x4198d6,_0x11eb70,_0x29f1b9=this['length'],_0x424ce8=this;
if('string'!=typeof _0x1ba28f)return this['pushStack'](_0x16dfc6(_0x1ba28f)['filter'](function(){
for(_0x4198d6=0x0;
_0x4198d6<_0x29f1b9;
_0x4198d6++)if(_0x16dfc6['contains'](_0x424ce8[_0x4198d6],this))return!0x0;

}));
_0x11eb70=this['pushStack']([]);
for(_0x4198d6=0x0;
_0x4198d6<_0x29f1b9;
_0x4198d6++)_0x16dfc6['find'](_0x1ba28f,_0x424ce8[_0x4198d6],_0x11eb70);
return 0x1<_0x29f1b9?_0x16dfc6['uniqueSort'](_0x11eb70):_0x11eb70;

},'filter':function(_0x207b3d){
return this['pushStack'](_0x185e2d(this,_0x207b3d||[],!0x1));

},'not':function(_0x1ab0c2){
return this['pushStack'](_0x185e2d(this,_0x1ab0c2||[],!0x0));

},'is':function(_0x45814d){
return!!_0x185e2d(this,'string'==typeof _0x45814d&&_0x2a5cdf['test'](_0x45814d)?_0x16dfc6(_0x45814d):_0x45814d||[],!0x1)['length'];

}
});
var _0x2fc4b8,_0x1cf5b6=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x16dfc6['fn']['init']=function(_0x22b86e,_0x30774c,_0x131d2f){
var _0x16dafa,_0xfc32e8;
if(!_0x22b86e)return this;
if(_0x131d2f=_0x131d2f||_0x2fc4b8,'string'==typeof _0x22b86e){
if(_0x16dafa='<'===_0x22b86e[0x0]&&'>'===_0x22b86e[_0x22b86e['length']-0x1]&&0x3<=_0x22b86e['length']?[null,_0x22b86e,null]:_0x1cf5b6['exec'](_0x22b86e),!_0x16dafa||!_0x16dafa[0x1]&&_0x30774c)return!_0x30774c||_0x30774c['jquery']?(_0x30774c||_0x131d2f)['find'](_0x22b86e):this['constructor'](_0x30774c)['find'](_0x22b86e);
if(_0x16dafa[0x1]){
if(_0x30774c=_0x30774c instanceof _0x16dfc6?_0x30774c[0x0]:_0x30774c,_0x16dfc6['merge'](this,_0x16dfc6['parseHTML'](_0x16dafa[0x1],_0x30774c&&_0x30774c['nodeType']?_0x30774c['ownerDocument']||_0x30774c:_0x11256a,!0x0)),_0x2b6038['test'](_0x16dafa[0x1])&&_0x16dfc6['isPlainObject'](_0x30774c))for(_0x16dafa in _0x30774c)_0x16dfc6['isFunction'](this[_0x16dafa])?this[_0x16dafa](_0x30774c[_0x16dafa]):this['attr'](_0x16dafa,_0x30774c[_0x16dafa]);
return this;

}return _0xfc32e8=_0x11256a['getElementById'](_0x16dafa[0x2]),_0xfc32e8&&(this[0x0]=_0xfc32e8,this['length']=0x1),this;

}return _0x22b86e['nodeType']?(this[0x0]=_0x22b86e,this['length']=0x1,this):_0x16dfc6['isFunction'](_0x22b86e)?void 0x0!==_0x131d2f['ready']?_0x131d2f['ready'](_0x22b86e):_0x22b86e(_0x16dfc6):_0x16dfc6['makeArray'](_0x22b86e,this);

})['prototype']=_0x16dfc6['fn'];
_0x2fc4b8=_0x16dfc6(_0x11256a);
var _0x1dea97=/^(?:parents|prev(?:Until|All))/,_0x19c6d0={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x16dfc6['fn']['extend']({
'has':function(_0x3d83dd){
var _0x4567cb=_0x16dfc6(_0x3d83dd,this),_0x84079f=_0x4567cb['length'];
return this['filter'](function(){
for(var _0x4413a0=0x0;
_0x4413a0<_0x84079f;
_0x4413a0++)if(_0x16dfc6['contains'](this,_0x4567cb[_0x4413a0]))return!0x0;

});

},'closest':function(_0x354a73,_0x3ac130){
var _0x1b5e0d,_0x50d17a=0x0,_0x50d9e4=this['length'],_0x529a92=[],_0x4af966='string'!=typeof _0x354a73&&_0x16dfc6(_0x354a73);
if(!_0x2a5cdf['test'](_0x354a73))for(;
_0x50d17a<_0x50d9e4;
_0x50d17a++)for(_0x1b5e0d=this[_0x50d17a];
_0x1b5e0d&&_0x1b5e0d!==_0x3ac130;
_0x1b5e0d=_0x1b5e0d['parentNode'])if(0xb>_0x1b5e0d['nodeType']&&(_0x4af966?-0x1<_0x4af966['index'](_0x1b5e0d):0x1===_0x1b5e0d['nodeType']&&_0x16dfc6['find']['matchesSelector'](_0x1b5e0d,_0x354a73))){
_0x529a92['push'](_0x1b5e0d);
break;

}return this['pushStack'](0x1<_0x529a92['length']?_0x16dfc6['uniqueSort'](_0x529a92):_0x529a92);

},'index':function(_0x2723b1){
return _0x2723b1?'string'==typeof _0x2723b1?_0x232495['call'](_0x16dfc6(_0x2723b1),this[0x0]):_0x232495['call'](this,_0x2723b1['jquery']?_0x2723b1[0x0]:_0x2723b1):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x7b7d9c,_0xe2b9aa){
return this['pushStack'](_0x16dfc6['uniqueSort'](_0x16dfc6['merge'](this['get'](),_0x16dfc6(_0x7b7d9c,_0xe2b9aa))));

},'addBack':function(_0x149d0e){
return this['add'](null==_0x149d0e?this['prevObject']:this['prevObject']['filter'](_0x149d0e));

}
});
_0x16dfc6['each']({
'parent':function(_0x216040){
return(_0x216040=_0x216040['parentNode'])&&0xb!==_0x216040['nodeType']?_0x216040:null;

},'parents':function(_0xf49c78){
return _0x44a84a(_0xf49c78,'parentNode');

},'parentsUntil':function(_0x176b38,_0xd92bed,_0x4b8f15){
return _0x44a84a(_0x176b38,'parentNode',_0x4b8f15);

},'next':function(_0xef54b9){
return _0x3d34a0(_0xef54b9,'nextSibling');

},'prev':function(_0x30dde1){
return _0x3d34a0(_0x30dde1,'previousSibling');

},'nextAll':function(_0x4f99cb){
return _0x44a84a(_0x4f99cb,'nextSibling');

},'prevAll':function(_0x244773){
return _0x44a84a(_0x244773,'previousSibling');

},'nextUntil':function(_0x5b7763,_0x15a557,_0x5ac90d){
return _0x44a84a(_0x5b7763,'nextSibling',_0x5ac90d);

},'prevUntil':function(_0x172aff,_0x2855f0,_0x3b7866){
return _0x44a84a(_0x172aff,'previousSibling',_0x3b7866);

},'siblings':function(_0x5d2cba){
return _0x223e1e((_0x5d2cba['parentNode']||{

})['firstChild'],_0x5d2cba);

},'children':function(_0x31191b){
return _0x223e1e(_0x31191b['firstChild']);

},'contents':function(_0xe7ae2a){
return _0x133102(_0xe7ae2a,'iframe')?_0xe7ae2a['contentDocument']:(_0x133102(_0xe7ae2a,'template')&&(_0xe7ae2a=_0xe7ae2a['content']||_0xe7ae2a),_0x16dfc6['merge']([],_0xe7ae2a['childNodes']));

}
},function(_0x48d5d4,_0x192adf){
_0x16dfc6['fn'][_0x48d5d4]=function(_0x19c999,_0x121e41){
var _0x11d130=_0x16dfc6['map'](this,_0x192adf,_0x19c999);
return'Until'!==_0x48d5d4['slice'](-0x5)&&(_0x121e41=_0x19c999),_0x121e41&&'string'==typeof _0x121e41&&(_0x11d130=_0x16dfc6['filter'](_0x121e41,_0x11d130)),0x1<this['length']&&(_0x19c6d0[_0x48d5d4]||_0x16dfc6['uniqueSort'](_0x11d130),_0x1dea97['test'](_0x48d5d4)&&_0x11d130['reverse']()),this['pushStack'](_0x11d130);

};

});
var _0x4bad65=/[^\x20\t\r\n\f]+/g;
_0x16dfc6['Callbacks']=function(_0x36d140){
var _0x588a6c;
if('string'==typeof _0x36d140){
var _0x7a9c3={

};
_0x588a6c=(_0x16dfc6['each'](_0x36d140['match'](_0x4bad65)||[],function(_0x398d90,_0x1a3b98){
_0x7a9c3[_0x1a3b98]=!0x0;

}),_0x7a9c3);

}else _0x588a6c=_0x16dfc6['extend']({

},_0x36d140);
_0x36d140=_0x588a6c;
var _0x1b54a1,_0x1b9425,_0x156211,_0x2945fe,_0x236b74=[],_0x2a1c30=[],_0x147e4e=-0x1,_0x1dbee4=function(){
_0x2945fe=_0x2945fe||_0x36d140['once'];
for(_0x156211=_0x1b54a1=!0x0;
_0x2a1c30['length'];
_0x147e4e=-0x1)for(_0x1b9425=_0x2a1c30['shift']();
++_0x147e4e<_0x236b74['length'];
)!0x1===_0x236b74[_0x147e4e]['apply'](_0x1b9425[0x0],_0x1b9425[0x1])&&_0x36d140['stopOnFalse']&&(_0x147e4e=_0x236b74['length'],_0x1b9425=!0x1);
_0x36d140['memory']||(_0x1b9425=!0x1);
_0x1b54a1=!0x1;
_0x2945fe&&(_0x236b74=_0x1b9425?[]:'');

},_0x64763a={
'add':function(){
return _0x236b74&&(_0x1b9425&&!_0x1b54a1&&(_0x147e4e=_0x236b74['length']-0x1,_0x2a1c30['push'](_0x1b9425)),function _0x2c73f0(_0x18492b){
_0x16dfc6['each'](_0x18492b,function(_0x54efd2,_0x4844f2){
_0x16dfc6['isFunction'](_0x4844f2)?_0x36d140['unique']&&_0x64763a['has'](_0x4844f2)||_0x236b74['push'](_0x4844f2):_0x4844f2&&_0x4844f2['length']&&'string'!==_0x16dfc6['type'](_0x4844f2)&&_0x2c73f0(_0x4844f2);

});

}(arguments),_0x1b9425&&!_0x1b54a1&&_0x1dbee4()),this;

},'remove':function(){
return _0x16dfc6['each'](arguments,function(_0x3718f9,_0x1600fc){
for(var _0x4e5ba6;
-0x1<(_0x4e5ba6=_0x16dfc6['inArray'](_0x1600fc,_0x236b74,_0x4e5ba6));
)_0x236b74['splice'](_0x4e5ba6,0x1),_0x4e5ba6<=_0x147e4e&&_0x147e4e--;

}),this;

},'has':function(_0x597b0e){
return _0x597b0e?-0x1<_0x16dfc6['inArray'](_0x597b0e,_0x236b74):0x0<_0x236b74['length'];

},'empty':function(){
return _0x236b74&&(_0x236b74=[]),this;

},'disable':function(){
return _0x2945fe=_0x2a1c30=[],_0x236b74=_0x1b9425='',this;

},'disabled':function(){
return!_0x236b74;

},'lock':function(){
return _0x2945fe=_0x2a1c30=[],_0x1b9425||_0x1b54a1||(_0x236b74=_0x1b9425=''),this;

},'locked':function(){
return!!_0x2945fe;

},'fireWith':function(_0x1ed1a5,_0x277a16){
return _0x2945fe||(_0x277a16=_0x277a16||[],_0x277a16=[_0x1ed1a5,_0x277a16['slice']?_0x277a16['slice']():_0x277a16],_0x2a1c30['push'](_0x277a16),_0x1b54a1||_0x1dbee4()),this;

},'fire':function(){
return _0x64763a['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x156211;

}
};
return _0x64763a;

};
_0x16dfc6['extend']({
'Deferred':function(_0x264bee){
var _0x22e9c0=[['notify','progress',_0x16dfc6['Callbacks']('memory'),_0x16dfc6['Callbacks']('memory'),0x2],['resolve','done',_0x16dfc6['Callbacks']('once\x20memory'),_0x16dfc6['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x16dfc6['Callbacks']('once\x20memory'),_0x16dfc6['Callbacks']('once\x20memory'),0x1,'rejected']],_0x2de866='pending',_0x32f638={
'state':function(){
return _0x2de866;

},'always':function(){
return _0x3870b2['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x4d435b){
return _0x32f638['then'](null,_0x4d435b);

},'pipe':function(){
var _0x57aefc=arguments;
return _0x16dfc6['Deferred'](function(_0x4328fc){
_0x16dfc6['each'](_0x22e9c0,function(_0x4a2659,_0x4e204d){
var _0x266fbb=_0x16dfc6['isFunction'](_0x57aefc[_0x4e204d[0x4]])&&_0x57aefc[_0x4e204d[0x4]];
_0x3870b2[_0x4e204d[0x1]](function(){
var _0xb48dfa=_0x266fbb&&_0x266fbb['apply'](this,arguments);
_0xb48dfa&&_0x16dfc6['isFunction'](_0xb48dfa['promise'])?_0xb48dfa['promise']()['progress'](_0x4328fc['notify'])['done'](_0x4328fc['resolve'])['fail'](_0x4328fc['reject']):_0x4328fc[_0x4e204d[0x0]+'With'](this,_0x266fbb?[_0xb48dfa]:arguments);

});

});
_0x57aefc=null;

})['promise']();

},'then':function(_0x1d7931,_0xd26420,_0x535962){
function _0x3a97c2(_0xd86195,_0x257e2b,_0x4cda2b,_0x53dd1c){
return function(){
var _0x20f66f=this,_0xfaadc5=arguments,_0x1de236=function(){
var _0x5aa051,_0x2368bb;
if(!(_0xd86195<_0x36b5ed)){
if(_0x5aa051=_0x4cda2b['apply'](_0x20f66f,_0xfaadc5),_0x5aa051===_0x257e2b['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x2368bb=_0x5aa051&&('object'==typeof _0x5aa051||'function'==typeof _0x5aa051)&&_0x5aa051['then'];
_0x16dfc6['isFunction'](_0x2368bb)?_0x53dd1c?_0x2368bb['call'](_0x5aa051,_0x3a97c2(_0x36b5ed,_0x257e2b,_0x5a065b,_0x53dd1c),_0x3a97c2(_0x36b5ed,_0x257e2b,_0x3a1ebd,_0x53dd1c)):(_0x36b5ed++,_0x2368bb['call'](_0x5aa051,_0x3a97c2(_0x36b5ed,_0x257e2b,_0x5a065b,_0x53dd1c),_0x3a97c2(_0x36b5ed,_0x257e2b,_0x3a1ebd,_0x53dd1c),_0x3a97c2(_0x36b5ed,_0x257e2b,_0x5a065b,_0x257e2b['notifyWith']))):(_0x4cda2b!==_0x5a065b&&(_0x20f66f=void 0x0,_0xfaadc5=[_0x5aa051]),(_0x53dd1c||_0x257e2b['resolveWith'])(_0x20f66f,_0xfaadc5));

}
},_0x45f605=_0x53dd1c?_0x1de236:function(){
try{
_0x1de236();

}catch(_0x4e8cf9){
_0x16dfc6['Deferred']['exceptionHook']&&_0x16dfc6['Deferred']['exceptionHook'](_0x4e8cf9,_0x45f605['stackTrace']),_0xd86195+0x1>=_0x36b5ed&&(_0x4cda2b!==_0x3a1ebd&&(_0x20f66f=void 0x0,_0xfaadc5=[_0x4e8cf9]),_0x257e2b['rejectWith'](_0x20f66f,_0xfaadc5));

}
};
_0xd86195?_0x45f605():(_0x16dfc6['Deferred']['getStackHook']&&(_0x45f605['stackTrace']=_0x16dfc6['Deferred']['getStackHook']()),_0x55bedc['setTimeout'](_0x45f605));

};

}var _0x36b5ed=0x0;
return _0x16dfc6['Deferred'](function(_0x50c83b){
_0x22e9c0[0x0][0x3]['add'](_0x3a97c2(0x0,_0x50c83b,_0x16dfc6['isFunction'](_0x535962)?_0x535962:_0x5a065b,_0x50c83b['notifyWith']));
_0x22e9c0[0x1][0x3]['add'](_0x3a97c2(0x0,_0x50c83b,_0x16dfc6['isFunction'](_0x1d7931)?_0x1d7931:_0x5a065b));
_0x22e9c0[0x2][0x3]['add'](_0x3a97c2(0x0,_0x50c83b,_0x16dfc6['isFunction'](_0xd26420)?_0xd26420:_0x3a1ebd));

})['promise']();

},'promise':function(_0x577cd6){
return null!=_0x577cd6?_0x16dfc6['extend'](_0x577cd6,_0x32f638):_0x32f638;

}
},_0x3870b2={

};
return _0x16dfc6['each'](_0x22e9c0,function(_0x5b6ff0,_0x354b4d){
var _0x4f5820=_0x354b4d[0x2],_0x5cc0cf=_0x354b4d[0x5];
_0x32f638[_0x354b4d[0x1]]=_0x4f5820['add'];
_0x5cc0cf&&_0x4f5820['add'](function(){
_0x2de866=_0x5cc0cf;

},_0x22e9c0[0x3-_0x5b6ff0][0x2]['disable'],_0x22e9c0[0x0][0x2]['lock']);
_0x4f5820['add'](_0x354b4d[0x3]['fire']);
_0x3870b2[_0x354b4d[0x0]]=function(){
return _0x3870b2[_0x354b4d[0x0]+'With'](this===_0x3870b2?void 0x0:this,arguments),this;

};
_0x3870b2[_0x354b4d[0x0]+'With']=_0x4f5820['fireWith'];

}),_0x32f638['promise'](_0x3870b2),_0x264bee&&_0x264bee['call'](_0x3870b2,_0x3870b2),_0x3870b2;

},'when':function(_0x4cea89){
var _0x57bd69=arguments['length'],_0x48ef1e=_0x57bd69,_0x4a323d=Array(_0x48ef1e),_0x2c8c62=_0x92799a['call'](arguments),_0x409c56=_0x16dfc6['Deferred'](),_0x56f236=function(_0x5c141e){
return function(_0x2152a6){
_0x4a323d[_0x5c141e]=this;
_0x2c8c62[_0x5c141e]=0x1<arguments['length']?_0x92799a['call'](arguments):_0x2152a6;
--_0x57bd69||_0x409c56['resolveWith'](_0x4a323d,_0x2c8c62);

};

};
if(0x1>=_0x57bd69&&(_0x565b63(_0x4cea89,_0x409c56['done'](_0x56f236(_0x48ef1e))['resolve'],_0x409c56['reject'],!_0x57bd69),'pending'===_0x409c56['state']()||_0x16dfc6['isFunction'](_0x2c8c62[_0x48ef1e]&&_0x2c8c62[_0x48ef1e]['then'])))return _0x409c56['then']();
for(;
_0x48ef1e--;
)_0x565b63(_0x2c8c62[_0x48ef1e],_0x56f236(_0x48ef1e),_0x409c56['reject']);
return _0x409c56['promise']();

}
});
var _0x39dab6=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x16dfc6['Deferred']['exceptionHook']=function(_0x399649,_0x1c8e89){
_0x55bedc['console']&&_0x55bedc['console']['warn']&&_0x399649&&_0x39dab6['test'](_0x399649['name'])&&_0x55bedc['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x399649['message'],_0x399649['stack'],_0x1c8e89);

};
_0x16dfc6['readyException']=function(_0x5ed0aa){
_0x55bedc['setTimeout'](function(){
throw _0x5ed0aa;

});

};
var _0x445075=_0x16dfc6['Deferred']();
_0x16dfc6['fn']['ready']=function(_0xd731d1){
return _0x445075['then'](_0xd731d1)['catch'](function(_0x1ecf37){
_0x16dfc6['readyException'](_0x1ecf37);

}),this;

};
_0x16dfc6['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x1d9150){
(!0x0===_0x1d9150?--_0x16dfc6['readyWait']:_0x16dfc6['isReady'])||(_0x16dfc6['isReady']=!0x0,!0x0!==_0x1d9150&&0x0<--_0x16dfc6['readyWait']||_0x445075['resolveWith'](_0x11256a,[_0x16dfc6]));

}
});
_0x16dfc6['ready']['then']=_0x445075['then'];
'complete'===_0x11256a['readyState']||'loading'!==_0x11256a['readyState']&&!_0x11256a['documentElement']['doScroll']?_0x55bedc['setTimeout'](_0x16dfc6['ready']):(_0x11256a['addEventListener']('DOMContentLoaded',_0x4edf3c),_0x55bedc['addEventListener']('load',_0x4edf3c));
var _0x44ddd7=function(_0x165606,_0x101868,_0x7dde45,_0x2577ce,_0x2c7b3d,_0xfd6bfe,_0x13ce5c){
var _0x2eefb2=0x0,_0x247cca=_0x165606['length'],_0x5588b7=null==_0x7dde45;
if('object'===_0x16dfc6['type'](_0x7dde45))for(_0x2eefb2 in(_0x2c7b3d=!0x0,_0x7dde45))_0x44ddd7(_0x165606,_0x101868,_0x2eefb2,_0x7dde45[_0x2eefb2],!0x0,_0xfd6bfe,_0x13ce5c);
else if(void 0x0!==_0x2577ce&&(_0x2c7b3d=!0x0,_0x16dfc6['isFunction'](_0x2577ce)||(_0x13ce5c=!0x0),_0x5588b7&&(_0x13ce5c?(_0x101868['call'](_0x165606,_0x2577ce),_0x101868=null):(_0x5588b7=_0x101868,_0x101868=function(_0x239fc9,_0x17b6f5,_0x33f7b0){
return _0x5588b7['call'](_0x16dfc6(_0x239fc9),_0x33f7b0);

})),_0x101868))for(;
_0x2eefb2<_0x247cca;
_0x2eefb2++)_0x101868(_0x165606[_0x2eefb2],_0x7dde45,_0x13ce5c?_0x2577ce:_0x2577ce['call'](_0x165606[_0x2eefb2],_0x2eefb2,_0x101868(_0x165606[_0x2eefb2],_0x7dde45)));
return _0x2c7b3d?_0x165606:_0x5588b7?_0x101868['call'](_0x165606):_0x247cca?_0x101868(_0x165606[0x0],_0x7dde45):_0xfd6bfe;

},_0x3d6fab=function(_0x30fc83){
return 0x1===_0x30fc83['nodeType']||0x9===_0x30fc83['nodeType']||!+_0x30fc83['nodeType'];

};
_0x504ff7['uid']=0x1;
_0x504ff7['prototype']={
'cache':function(_0x1bf9bc){
var _0x5d043f=_0x1bf9bc[this['expando']];
return _0x5d043f||(_0x5d043f={

},_0x3d6fab(_0x1bf9bc)&&(_0x1bf9bc['nodeType']?_0x1bf9bc[this['expando']]=_0x5d043f:Object['defineProperty'](_0x1bf9bc,this['expando'],{
'value':_0x5d043f,'configurable':!0x0
}))),_0x5d043f;

},'set':function(_0x4aba16,_0x555402,_0x1d7ede){
var _0x473df7;
_0x4aba16=this['cache'](_0x4aba16);
if('string'==typeof _0x555402)_0x4aba16[_0x16dfc6['camelCase'](_0x555402)]=_0x1d7ede;
else for(_0x473df7 in _0x555402)_0x4aba16[_0x16dfc6['camelCase'](_0x473df7)]=_0x555402[_0x473df7];
return _0x4aba16;

},'get':function(_0x54a8f5,_0x2cbc78){
return void 0x0===_0x2cbc78?this['cache'](_0x54a8f5):_0x54a8f5[this['expando']]&&_0x54a8f5[this['expando']][_0x16dfc6['camelCase'](_0x2cbc78)];

},'access':function(_0x3b45ef,_0x594271,_0x59a57c){
return void 0x0===_0x594271||_0x594271&&'string'==typeof _0x594271&&void 0x0===_0x59a57c?this['get'](_0x3b45ef,_0x594271):(this['set'](_0x3b45ef,_0x594271,_0x59a57c),void 0x0!==_0x59a57c?_0x59a57c:_0x594271);

},'remove':function(_0x50c731,_0x3b5207){
var _0x1eb441,_0x4fccd6=_0x50c731[this['expando']];
if(void 0x0!==_0x4fccd6){
if(void 0x0!==_0x3b5207){
Array['isArray'](_0x3b5207)?_0x3b5207=_0x3b5207['map'](_0x16dfc6['camelCase']):(_0x3b5207=_0x16dfc6['camelCase'](_0x3b5207),_0x3b5207=_0x3b5207 in _0x4fccd6?[_0x3b5207]:_0x3b5207['match'](_0x4bad65)||[]);
for(_0x1eb441=_0x3b5207['length'];
_0x1eb441--;
)delete _0x4fccd6[_0x3b5207[_0x1eb441]];

}(void 0x0===_0x3b5207||_0x16dfc6['isEmptyObject'](_0x4fccd6))&&(_0x50c731['nodeType']?_0x50c731[this['expando']]=void 0x0:delete _0x50c731[this['expando']]);

}
},'hasData':function(_0x54efa8){
_0x54efa8=_0x54efa8[this['expando']];
return void 0x0!==_0x54efa8&&!_0x16dfc6['isEmptyObject'](_0x54efa8);

}
};
var _0x2a3ab0=new _0x504ff7(),_0xa21175=new _0x504ff7(),_0x26cb31=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x3ef6cd=/[A-Z]/g;
_0x16dfc6['extend']({
'hasData':function(_0x240ff2){
return _0xa21175['hasData'](_0x240ff2)||_0x2a3ab0['hasData'](_0x240ff2);

},'data':function(_0x480393,_0x2f6ced,_0x3330a1){
return _0xa21175['access'](_0x480393,_0x2f6ced,_0x3330a1);

},'removeData':function(_0xbb4df7,_0x3af95f){
_0xa21175['remove'](_0xbb4df7,_0x3af95f);

},'_data':function(_0xfd8bd0,_0x480e14,_0x5b90a1){
return _0x2a3ab0['access'](_0xfd8bd0,_0x480e14,_0x5b90a1);

},'_removeData':function(_0xd307a1,_0x131bde){
_0x2a3ab0['remove'](_0xd307a1,_0x131bde);

}
});
_0x16dfc6['fn']['extend']({
'data':function(_0x40446a,_0x2258ad){
var _0x5dd9b0,_0x32e625,_0x5e8141,_0xb89f76=this[0x0],_0x21070d=_0xb89f76&&_0xb89f76['attributes'];
if(void 0x0===_0x40446a){
if(this['length']&&(_0x5e8141=_0xa21175['get'](_0xb89f76),0x1===_0xb89f76['nodeType']&&!_0x2a3ab0['get'](_0xb89f76,'hasDataAttrs'))){
for(_0x5dd9b0=_0x21070d['length'];
_0x5dd9b0--;
)_0x21070d[_0x5dd9b0]&&(_0x32e625=_0x21070d[_0x5dd9b0]['name'],0x0===_0x32e625['indexOf']('data-')&&(_0x32e625=_0x16dfc6['camelCase'](_0x32e625['slice'](0x5)),_0x5e094f(_0xb89f76,_0x32e625,_0x5e8141[_0x32e625])));
_0x2a3ab0['set'](_0xb89f76,'hasDataAttrs',!0x0);

}return _0x5e8141;

}return'object'==typeof _0x40446a?this['each'](function(){
_0xa21175['set'](this,_0x40446a);

}):_0x44ddd7(this,function(_0x5b8742){
var _0x4e3d2a;
if(_0xb89f76&&void 0x0===_0x5b8742){
if((_0x4e3d2a=_0xa21175['get'](_0xb89f76,_0x40446a),void 0x0!==_0x4e3d2a)||(_0x4e3d2a=_0x5e094f(_0xb89f76,_0x40446a),void 0x0!==_0x4e3d2a))return _0x4e3d2a;

}else this['each'](function(){
_0xa21175['set'](this,_0x40446a,_0x5b8742);

});

},null,_0x2258ad,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x468f0b){
return this['each'](function(){
_0xa21175['remove'](this,_0x468f0b);

});

}
});
_0x16dfc6['extend']({
'queue':function(_0x371841,_0x1b4505,_0x3d1421){
var _0x4eea39;
if(_0x371841)return _0x1b4505=(_0x1b4505||'fx')+'queue',_0x4eea39=_0x2a3ab0['get'](_0x371841,_0x1b4505),_0x3d1421&&(!_0x4eea39||Array['isArray'](_0x3d1421)?_0x4eea39=_0x2a3ab0['access'](_0x371841,_0x1b4505,_0x16dfc6['makeArray'](_0x3d1421)):_0x4eea39['push'](_0x3d1421)),_0x4eea39||[];

},'dequeue':function(_0x319b22,_0x44e96c){
_0x44e96c=_0x44e96c||'fx';
var _0x4858b6=_0x16dfc6['queue'](_0x319b22,_0x44e96c),_0x1220b6=_0x4858b6['length'],_0x3a5461=_0x4858b6['shift'](),_0x3f6090=_0x16dfc6['_queueHooks'](_0x319b22,_0x44e96c),_0x4a2e39=function(){
_0x16dfc6['dequeue'](_0x319b22,_0x44e96c);

};
'inprogress'===_0x3a5461&&(_0x3a5461=_0x4858b6['shift'](),_0x1220b6--);
_0x3a5461&&('fx'===_0x44e96c&&_0x4858b6['unshift']('inprogress'),delete _0x3f6090['stop'],_0x3a5461['call'](_0x319b22,_0x4a2e39,_0x3f6090));
!_0x1220b6&&_0x3f6090&&_0x3f6090['empty']['fire']();

},'_queueHooks':function(_0x179c1c,_0x439a20){
var _0x36e3d3=_0x439a20+'queueHooks';
return _0x2a3ab0['get'](_0x179c1c,_0x36e3d3)||_0x2a3ab0['access'](_0x179c1c,_0x36e3d3,{
'empty':_0x16dfc6['Callbacks']('once\x20memory')['add'](function(){
_0x2a3ab0['remove'](_0x179c1c,[_0x439a20+'queue',_0x36e3d3]);

})
});

}
});
_0x16dfc6['fn']['extend']({
'queue':function(_0x14641c,_0x159888){
var _0xc9be33=0x2;
return'string'!=typeof _0x14641c&&(_0x159888=_0x14641c,_0x14641c='fx',_0xc9be33--),arguments['length']<_0xc9be33?_0x16dfc6['queue'](this[0x0],_0x14641c):void 0x0===_0x159888?this:this['each'](function(){
var _0x10cfa7=_0x16dfc6['queue'](this,_0x14641c,_0x159888);
_0x16dfc6['_queueHooks'](this,_0x14641c);
'fx'===_0x14641c&&'inprogress'!==_0x10cfa7[0x0]&&_0x16dfc6['dequeue'](this,_0x14641c);

});

},'dequeue':function(_0x5a41fe){
return this['each'](function(){
_0x16dfc6['dequeue'](this,_0x5a41fe);

});

},'clearQueue':function(_0x4a84d6){
return this['queue'](_0x4a84d6||'fx',[]);

},'promise':function(_0x370507,_0x46497c){
var _0x566a00,_0x397154=0x1,_0x5e882a=_0x16dfc6['Deferred'](),_0x51e567=this,_0xfd5bd7=this['length'],_0x315d96=function(){
--_0x397154||_0x5e882a['resolveWith'](_0x51e567,[_0x51e567]);

};
'string'!=typeof _0x370507&&(_0x46497c=_0x370507,_0x370507=void 0x0);
for(_0x370507=_0x370507||'fx';
_0xfd5bd7--;
)(_0x566a00=_0x2a3ab0['get'](_0x51e567[_0xfd5bd7],_0x370507+'queueHooks'))&&_0x566a00['empty']&&(_0x397154++,_0x566a00['empty']['add'](_0x315d96));
return _0x315d96(),_0x5e882a['promise'](_0x46497c);

}
});
var _0x2afb8e=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x49741d=RegExp('^(?:([+-])=|)('+_0x2afb8e+')([a-z%]*)$','i'),_0x1c50e4=['Top','Right','Bottom','Left'],_0x46e848=function(_0x99af35,_0x34b7dd){
return _0x99af35=_0x34b7dd||_0x99af35,'none'===_0x99af35['style']['display']||''===_0x99af35['style']['display']&&_0x16dfc6['contains'](_0x99af35['ownerDocument'],_0x99af35)&&'none'===_0x16dfc6['css'](_0x99af35,'display');

},_0x9d46c1=function(_0x6c9adb,_0xce7dea,_0x57dca3,_0x2e4265){
var _0x3ca1d5,_0x39c9c3={

};
for(_0x3ca1d5 in _0xce7dea)_0x39c9c3[_0x3ca1d5]=_0x6c9adb['style'][_0x3ca1d5],_0x6c9adb['style'][_0x3ca1d5]=_0xce7dea[_0x3ca1d5];
_0x57dca3=_0x57dca3['apply'](_0x6c9adb,_0x2e4265||[]);
for(_0x3ca1d5 in _0xce7dea)_0x6c9adb['style'][_0x3ca1d5]=_0x39c9c3[_0x3ca1d5];
return _0x57dca3;

},_0x587518={

};
_0x16dfc6['fn']['extend']({
'show':function(){
return _0x3b3119(this,!0x0);

},'hide':function(){
return _0x3b3119(this);

},'toggle':function(_0x3993cc){
return'boolean'==typeof _0x3993cc?_0x3993cc?this['show']():this['hide']():this['each'](function(){
_0x46e848(this)?_0x16dfc6(this)['show']():_0x16dfc6(this)['hide']();

});

}
});
var _0x910599=/^(?:checkbox|radio)$/i,_0x23d1ef=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x2eafed=/^$|\/(?:java|ecma)script/i,_0x6b62ef={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x6b62ef['optgroup']=_0x6b62ef['option'];
_0x6b62ef['tbody']=_0x6b62ef['tfoot']=_0x6b62ef['colgroup']=_0x6b62ef['caption']=_0x6b62ef['thead'];
_0x6b62ef['th']=_0x6b62ef['td'];
var _0x597f49=/<|&#?\w+;
/,_0x348741=_0x11256a['createDocumentFragment']()['appendChild'](_0x11256a['createElement']('div')),_0x1a0d6f=_0x11256a['createElement']('input');
_0x1a0d6f['setAttribute']('type','radio');
_0x1a0d6f['setAttribute']('checked','checked');
_0x1a0d6f['setAttribute']('name','t');
_0x348741['appendChild'](_0x1a0d6f);
_0x189b3b['checkClone']=_0x348741['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x348741['innerHTML']='<textarea>x</textarea>';
_0x189b3b['noCloneChecked']=!!_0x348741['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x35b1f2=_0x11256a['documentElement'],_0x478e9d=/^key/,_0x104950=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x167540=/^([^.]*)(?:\.(.+)|)/;
_0x16dfc6['event']={
'global':{

},'add':function(_0x2a47b7,_0x209330,_0xbd696e,_0x41127a,_0x136bc8){
var _0x4800f4,_0x1c5849,_0x4221cc,_0x3e58a7,_0x374be6,_0x593802,_0x11f45d,_0x4708c6,_0x737efe,_0x2d9f14;
if(_0x374be6=_0x2a3ab0['get'](_0x2a47b7)){
_0xbd696e['handler']&&(_0x4800f4=_0xbd696e,_0xbd696e=_0x4800f4['handler'],_0x136bc8=_0x4800f4['selector']);
_0x136bc8&&_0x16dfc6['find']['matchesSelector'](_0x35b1f2,_0x136bc8);
_0xbd696e['guid']||(_0xbd696e['guid']=_0x16dfc6['guid']++);
(_0x3e58a7=_0x374be6['events'])||(_0x3e58a7=_0x374be6['events']={

});
(_0x1c5849=_0x374be6['handle'])||(_0x1c5849=_0x374be6['handle']=function(_0x34933c){
return'undefined'!=typeof _0x16dfc6&&_0x16dfc6['event']['triggered']!==_0x34933c['type']?_0x16dfc6['event']['dispatch']['apply'](_0x2a47b7,arguments):void 0x0;

});
_0x209330=(_0x209330||'')['match'](_0x4bad65)||[''];
for(_0x374be6=_0x209330['length'];
_0x374be6--;
)_0x4221cc=_0x167540['exec'](_0x209330[_0x374be6])||[],_0x737efe=_0x2d9f14=_0x4221cc[0x1],_0x4221cc=(_0x4221cc[0x2]||'')['split']('.')['sort'](),_0x737efe&&(_0x11f45d=_0x16dfc6['event']['special'][_0x737efe]||{

},_0x737efe=(_0x136bc8?_0x11f45d['delegateType']:_0x11f45d['bindType'])||_0x737efe,_0x11f45d=_0x16dfc6['event']['special'][_0x737efe]||{

},_0x593802=_0x16dfc6['extend']({
'type':_0x737efe,'origType':_0x2d9f14,'data':_0x41127a,'handler':_0xbd696e,'guid':_0xbd696e['guid'],'selector':_0x136bc8,'needsContext':_0x136bc8&&_0x16dfc6['expr']['match']['needsContext']['test'](_0x136bc8),'namespace':_0x4221cc['join']('.')
},_0x4800f4),(_0x4708c6=_0x3e58a7[_0x737efe])||(_0x4708c6=_0x3e58a7[_0x737efe]=[],_0x4708c6['delegateCount']=0x0,_0x11f45d['setup']&&!0x1!==_0x11f45d['setup']['call'](_0x2a47b7,_0x41127a,_0x4221cc,_0x1c5849)||_0x2a47b7['addEventListener']&&_0x2a47b7['addEventListener'](_0x737efe,_0x1c5849)),_0x11f45d['add']&&(_0x11f45d['add']['call'](_0x2a47b7,_0x593802),_0x593802['handler']['guid']||(_0x593802['handler']['guid']=_0xbd696e['guid'])),_0x136bc8?_0x4708c6['splice'](_0x4708c6['delegateCount']++,0x0,_0x593802):_0x4708c6['push'](_0x593802),_0x16dfc6['event']['global'][_0x737efe]=!0x0);

}
},'remove':function(_0x3b8d58,_0x323be2,_0x3c672e,_0x40b4a3,_0x4b92b8){
var _0x33b346,_0x104fec,_0x4167d4,_0x42659f,_0x1556e3,_0x4e4705,_0x47884a,_0x40ad65,_0x529888,_0x166492,_0x175fd0,_0x36509f=_0x2a3ab0['hasData'](_0x3b8d58)&&_0x2a3ab0['get'](_0x3b8d58);
if(_0x36509f&&(_0x42659f=_0x36509f['events'])){
_0x323be2=(_0x323be2||'')['match'](_0x4bad65)||[''];
for(_0x1556e3=_0x323be2['length'];
_0x1556e3--;
)if(_0x4167d4=_0x167540['exec'](_0x323be2[_0x1556e3])||[],_0x529888=_0x175fd0=_0x4167d4[0x1],_0x166492=(_0x4167d4[0x2]||'')['split']('.')['sort'](),_0x529888){
_0x47884a=_0x16dfc6['event']['special'][_0x529888]||{

};
_0x529888=(_0x40b4a3?_0x47884a['delegateType']:_0x47884a['bindType'])||_0x529888;
_0x40ad65=_0x42659f[_0x529888]||[];
_0x4167d4=_0x4167d4[0x2]&&RegExp('(^|\x5c.)'+_0x166492['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x104fec=_0x33b346=_0x40ad65['length'];
_0x33b346--;
)_0x4e4705=_0x40ad65[_0x33b346],!_0x4b92b8&&_0x175fd0!==_0x4e4705['origType']||_0x3c672e&&_0x3c672e['guid']!==_0x4e4705['guid']||_0x4167d4&&!_0x4167d4['test'](_0x4e4705['namespace'])||_0x40b4a3&&_0x40b4a3!==_0x4e4705['selector']&&('**'!==_0x40b4a3||!_0x4e4705['selector'])||(_0x40ad65['splice'](_0x33b346,0x1),_0x4e4705['selector']&&_0x40ad65['delegateCount']--,_0x47884a['remove']&&_0x47884a['remove']['call'](_0x3b8d58,_0x4e4705));
_0x104fec&&!_0x40ad65['length']&&(_0x47884a['teardown']&&!0x1!==_0x47884a['teardown']['call'](_0x3b8d58,_0x166492,_0x36509f['handle'])||_0x16dfc6['removeEvent'](_0x3b8d58,_0x529888,_0x36509f['handle']),delete _0x42659f[_0x529888]);

}else for(_0x529888 in _0x42659f)_0x16dfc6['event']['remove'](_0x3b8d58,_0x529888+_0x323be2[_0x1556e3],_0x3c672e,_0x40b4a3,!0x0);
_0x16dfc6['isEmptyObject'](_0x42659f)&&_0x2a3ab0['remove'](_0x3b8d58,'handle\x20events');

}
},'dispatch':function(_0x10d5f6){
var _0xb85999=_0x16dfc6['event']['fix'](_0x10d5f6),_0x4977cb,_0x21b6e5,_0x7efe6e,_0x33a75c,_0x142a9c,_0x519b20,_0x120417=Array(arguments['length']);
_0x21b6e5=(_0x2a3ab0['get'](this,'events')||{

})[_0xb85999['type']]||[];
var _0x5bfccc=_0x16dfc6['event']['special'][_0xb85999['type']]||{

};
_0x120417[0x0]=_0xb85999;
for(_0x4977cb=0x1;
_0x4977cb<arguments['length'];
_0x4977cb++)_0x120417[_0x4977cb]=arguments[_0x4977cb];
if(_0xb85999['delegateTarget']=this,!_0x5bfccc['preDispatch']||!0x1!==_0x5bfccc['preDispatch']['call'](this,_0xb85999)){
_0x519b20=_0x16dfc6['event']['handlers']['call'](this,_0xb85999,_0x21b6e5);
for(_0x4977cb=0x0;
(_0x33a75c=_0x519b20[_0x4977cb++])&&!_0xb85999['isPropagationStopped']();
){
_0xb85999['currentTarget']=_0x33a75c['elem'];
for(_0x21b6e5=0x0;
(_0x142a9c=_0x33a75c['handlers'][_0x21b6e5++])&&!_0xb85999['isImmediatePropagationStopped']();
)_0xb85999['rnamespace']&&!_0xb85999['rnamespace']['test'](_0x142a9c['namespace'])||(_0xb85999['handleObj']=_0x142a9c,_0xb85999['data']=_0x142a9c['data'],_0x7efe6e=((_0x16dfc6['event']['special'][_0x142a9c['origType']]||{

})['handle']||_0x142a9c['handler'])['apply'](_0x33a75c['elem'],_0x120417),void 0x0!==_0x7efe6e&&!0x1===(_0xb85999['result']=_0x7efe6e)&&(_0xb85999['preventDefault'](),_0xb85999['stopPropagation']()));

}return _0x5bfccc['postDispatch']&&_0x5bfccc['postDispatch']['call'](this,_0xb85999),_0xb85999['result'];

}
},'handlers':function(_0x504d9a,_0x37966c){
var _0x4854aa,_0xe565e0,_0x2c6a42,_0x32c41b,_0x354604,_0x16aeee=[],_0x3bb683=_0x37966c['delegateCount'],_0x58ba73=_0x504d9a['target'];
if(_0x3bb683&&_0x58ba73['nodeType']&&!('click'===_0x504d9a['type']&&0x1<=_0x504d9a['button']))for(;
_0x58ba73!==this;
_0x58ba73=_0x58ba73['parentNode']||this)if(0x1===_0x58ba73['nodeType']&&('click'!==_0x504d9a['type']||!0x0!==_0x58ba73['disabled'])){
_0x32c41b=[];
_0x354604={

};
for(_0x4854aa=0x0;
_0x4854aa<_0x3bb683;
_0x4854aa++)_0xe565e0=_0x37966c[_0x4854aa],_0x2c6a42=_0xe565e0['selector']+'\x20',void 0x0===_0x354604[_0x2c6a42]&&(_0x354604[_0x2c6a42]=_0xe565e0['needsContext']?-0x1<_0x16dfc6(_0x2c6a42,this)['index'](_0x58ba73):_0x16dfc6['find'](_0x2c6a42,this,null,[_0x58ba73])['length']),_0x354604[_0x2c6a42]&&_0x32c41b['push'](_0xe565e0);
_0x32c41b['length']&&_0x16aeee['push']({
'elem':_0x58ba73,'handlers':_0x32c41b
});

}return _0x58ba73=this,_0x3bb683<_0x37966c['length']&&_0x16aeee['push']({
'elem':_0x58ba73,'handlers':_0x37966c['slice'](_0x3bb683)
}),_0x16aeee;

},'addProp':function(_0x37510d,_0x50dacf){
Object['defineProperty'](_0x16dfc6['Event']['prototype'],_0x37510d,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x16dfc6['isFunction'](_0x50dacf)?function(){
if(this['originalEvent'])return _0x50dacf(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x37510d];

},'set':function(_0x53108b){
Object['defineProperty'](this,_0x37510d,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x53108b
});

}
});

},'fix':function(_0x70995d){
return _0x70995d[_0x16dfc6['expando']]?_0x70995d:new _0x16dfc6['Event'](_0x70995d);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x33a604()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x33a604()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x133102(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x893c2){
return _0x133102(_0x893c2['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x57cf79){
void 0x0!==_0x57cf79['result']&&_0x57cf79['originalEvent']&&(_0x57cf79['originalEvent']['returnValue']=_0x57cf79['result']);

}
}
}
};
_0x16dfc6['removeEvent']=function(_0x14112b,_0x3ac0ad,_0x5c621e){
_0x14112b['removeEventListener']&&_0x14112b['removeEventListener'](_0x3ac0ad,_0x5c621e);

};
_0x16dfc6['Event']=function(_0x348588,_0xb29ce2){
return this instanceof _0x16dfc6['Event']?(_0x348588&&_0x348588['type']?(this['originalEvent']=_0x348588,this['type']=_0x348588['type'],this['isDefaultPrevented']=_0x348588['defaultPrevented']||void 0x0===_0x348588['defaultPrevented']&&!0x1===_0x348588['returnValue']?_0x3fdf19:_0x51a84c,this['target']=_0x348588['target']&&0x3===_0x348588['target']['nodeType']?_0x348588['target']['parentNode']:_0x348588['target'],this['currentTarget']=_0x348588['currentTarget'],this['relatedTarget']=_0x348588['relatedTarget']):this['type']=_0x348588,_0xb29ce2&&_0x16dfc6['extend'](this,_0xb29ce2),this['timeStamp']=_0x348588&&_0x348588['timeStamp']||_0x16dfc6['now'](),void(this[_0x16dfc6['expando']]=!0x0)):new _0x16dfc6['Event'](_0x348588,_0xb29ce2);

};
_0x16dfc6['Event']['prototype']={
'constructor':_0x16dfc6['Event'],'isDefaultPrevented':_0x51a84c,'isPropagationStopped':_0x51a84c,'isImmediatePropagationStopped':_0x51a84c,'isSimulated':!0x1,'preventDefault':function(){
var _0x77a749=this['originalEvent'];
this['isDefaultPrevented']=_0x3fdf19;
_0x77a749&&!this['isSimulated']&&_0x77a749['preventDefault']();

},'stopPropagation':function(){
var _0x4a6be7=this['originalEvent'];
this['isPropagationStopped']=_0x3fdf19;
_0x4a6be7&&!this['isSimulated']&&_0x4a6be7['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x320330=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x3fdf19;
_0x320330&&!this['isSimulated']&&_0x320330['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x16dfc6['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x479035){
var _0x4e9f4d=_0x479035['button'];
return null==_0x479035['which']&&_0x478e9d['test'](_0x479035['type'])?null!=_0x479035['charCode']?_0x479035['charCode']:_0x479035['keyCode']:!_0x479035['which']&&void 0x0!==_0x4e9f4d&&_0x104950['test'](_0x479035['type'])?0x1&_0x4e9f4d?0x1:0x2&_0x4e9f4d?0x3:0x4&_0x4e9f4d?0x2:0x0:_0x479035['which'];

}
},_0x16dfc6['event']['addProp']);
_0x16dfc6['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x260adc,_0x1a7186){
_0x16dfc6['event']['special'][_0x260adc]={
'delegateType':_0x1a7186,'bindType':_0x1a7186,'handle':function(_0x2ca496){
var _0x42d7d4,_0xf7f5b7=_0x2ca496['relatedTarget'],_0x53c61b=_0x2ca496['handleObj'];
return _0xf7f5b7&&(_0xf7f5b7===this||_0x16dfc6['contains'](this,_0xf7f5b7))||(_0x2ca496['type']=_0x53c61b['origType'],_0x42d7d4=_0x53c61b['handler']['apply'](this,arguments),_0x2ca496['type']=_0x1a7186),_0x42d7d4;

}
};

});
_0x16dfc6['fn']['extend']({
'on':function(_0x1c99a5,_0x17d486,_0x13d492,_0x5b3749){
return _0x3abb29(this,_0x1c99a5,_0x17d486,_0x13d492,_0x5b3749);

},'one':function(_0x4a034d,_0x28f658,_0x5f4835,_0x141d15){
return _0x3abb29(this,_0x4a034d,_0x28f658,_0x5f4835,_0x141d15,0x1);

},'off':function(_0x36c5e2,_0x451647,_0x586acb){
var _0x7894c9,_0x495d08;
if(_0x36c5e2&&_0x36c5e2['preventDefault']&&_0x36c5e2['handleObj'])return _0x7894c9=_0x36c5e2['handleObj'],_0x16dfc6(_0x36c5e2['delegateTarget'])['off'](_0x7894c9['namespace']?_0x7894c9['origType']+'.'+_0x7894c9['namespace']:_0x7894c9['origType'],_0x7894c9['selector'],_0x7894c9['handler']),this;
if('object'==typeof _0x36c5e2){
for(_0x495d08 in _0x36c5e2)this['off'](_0x495d08,_0x451647,_0x36c5e2[_0x495d08]);
return this;

}return!0x1!==_0x451647&&'function'!=typeof _0x451647||(_0x586acb=_0x451647,_0x451647=void 0x0),!0x1===_0x586acb&&(_0x586acb=_0x51a84c),this['each'](function(){
_0x16dfc6['event']['remove'](this,_0x36c5e2,_0x586acb,_0x451647);

});

}
});
var _0x2306e6=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x331cd3=/<script|<style|<link/i,_0xe65300=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x453b89=/^true\/(.*)/,_0x374b06=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x16dfc6['extend']({
'htmlPrefilter':function(_0x2b1ac6){
return _0x2b1ac6['replace'](_0x2306e6,'<$1></$2>');

},'clone':function(_0x2d0b1e,_0x2526ee,_0x301ed2){
var _0x5edffd,_0x1ffb6b,_0x418081,_0x1a02cf,_0x42d65e=_0x2d0b1e['cloneNode'](!0x0),_0x301ea2=_0x16dfc6['contains'](_0x2d0b1e['ownerDocument'],_0x2d0b1e);
if(!_0x189b3b['noCloneChecked']&&!(0x1!==_0x2d0b1e['nodeType']&&0xb!==_0x2d0b1e['nodeType']||_0x16dfc6['isXMLDoc'](_0x2d0b1e))){
_0x1a02cf=_0x127282(_0x42d65e);
_0x418081=_0x127282(_0x2d0b1e);
_0x5edffd=0x0;
for(_0x1ffb6b=_0x418081['length'];
_0x5edffd<_0x1ffb6b;
_0x5edffd++){
var _0x2a7658=_0x418081[_0x5edffd],_0x2ecc21=_0x1a02cf[_0x5edffd],_0x34feec=_0x2ecc21['nodeName']['toLowerCase']();
'input'===_0x34feec&&_0x910599['test'](_0x2a7658['type'])?_0x2ecc21['checked']=_0x2a7658['checked']:'input'!==_0x34feec&&'textarea'!==_0x34feec||(_0x2ecc21['defaultValue']=_0x2a7658['defaultValue']);

}
}if(_0x2526ee)if(_0x301ed2){
_0x418081=_0x418081||_0x127282(_0x2d0b1e);
_0x1a02cf=_0x1a02cf||_0x127282(_0x42d65e);
_0x5edffd=0x0;
for(_0x1ffb6b=_0x418081['length'];
_0x5edffd<_0x1ffb6b;
_0x5edffd++)_0x4d0421(_0x418081[_0x5edffd],_0x1a02cf[_0x5edffd]);

}else _0x4d0421(_0x2d0b1e,_0x42d65e);
return _0x1a02cf=_0x127282(_0x42d65e,'script'),0x0<_0x1a02cf['length']&&_0x2a8ace(_0x1a02cf,!_0x301ea2&&_0x127282(_0x2d0b1e,'script')),_0x42d65e;

},'cleanData':function(_0x20d5a0){
for(var _0x2fac9d,_0x586605,_0x555372,_0x4a18d7=_0x16dfc6['event']['special'],_0x384ba4=0x0;
void 0x0!==(_0x586605=_0x20d5a0[_0x384ba4]);
_0x384ba4++)if(_0x3d6fab(_0x586605)){
if(_0x2fac9d=_0x586605[_0x2a3ab0['expando']]){
if(_0x2fac9d['events'])for(_0x555372 in _0x2fac9d['events'])_0x4a18d7[_0x555372]?_0x16dfc6['event']['remove'](_0x586605,_0x555372):_0x16dfc6['removeEvent'](_0x586605,_0x555372,_0x2fac9d['handle']);
_0x586605[_0x2a3ab0['expando']]=void 0x0;

}_0x586605[_0xa21175['expando']]&&(_0x586605[_0xa21175['expando']]=void 0x0);

}
}
});
_0x16dfc6['fn']['extend']({
'detach':function(_0x21da50){
return _0x3a4cfa(this,_0x21da50,!0x0);

},'remove':function(_0x1f6618){
return _0x3a4cfa(this,_0x1f6618);

},'text':function(_0x42eba9){
return _0x44ddd7(this,function(_0x2c2f15){
return void 0x0===_0x2c2f15?_0x16dfc6['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x2c2f15);

});

},null,_0x42eba9,arguments['length']);

},'append':function(){
return _0x27c09e(this,arguments,function(_0x91b9a7){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x10cc82(this,_0x91b9a7)['appendChild'](_0x91b9a7);

});

},'prepend':function(){
return _0x27c09e(this,arguments,function(_0x404dd9){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x3d9e5f=_0x10cc82(this,_0x404dd9);
_0x3d9e5f['insertBefore'](_0x404dd9,_0x3d9e5f['firstChild']);

}
});

},'before':function(){
return _0x27c09e(this,arguments,function(_0x190938){
this['parentNode']&&this['parentNode']['insertBefore'](_0x190938,this);

});

},'after':function(){
return _0x27c09e(this,arguments,function(_0x435098){
this['parentNode']&&this['parentNode']['insertBefore'](_0x435098,this['nextSibling']);

});

},'empty':function(){
for(var _0xc59328,_0x2ef277=0x0;
null!=(_0xc59328=this[_0x2ef277]);
_0x2ef277++)0x1===_0xc59328['nodeType']&&(_0x16dfc6['cleanData'](_0x127282(_0xc59328,!0x1)),_0xc59328['textContent']='');
return this;

},'clone':function(_0x15b111,_0x5941e3){
return _0x15b111=null!=_0x15b111&&_0x15b111,_0x5941e3=null==_0x5941e3?_0x15b111:_0x5941e3,this['map'](function(){
return _0x16dfc6['clone'](this,_0x15b111,_0x5941e3);

});

},'html':function(_0x525d5e){
return _0x44ddd7(this,function(_0x33011c){
var _0x4c43a5=this[0x0]||{

},_0x313286=0x0,_0xe473e1=this['length'];
if(void 0x0===_0x33011c&&0x1===_0x4c43a5['nodeType'])return _0x4c43a5['innerHTML'];
if('string'==typeof _0x33011c&&!_0x331cd3['test'](_0x33011c)&&!_0x6b62ef[(_0x23d1ef['exec'](_0x33011c)||['',''])[0x1]['toLowerCase']()]){
_0x33011c=_0x16dfc6['htmlPrefilter'](_0x33011c);
try{
for(;
_0x313286<_0xe473e1;
_0x313286++)_0x4c43a5=this[_0x313286]||{

},0x1===_0x4c43a5['nodeType']&&(_0x16dfc6['cleanData'](_0x127282(_0x4c43a5,!0x1)),_0x4c43a5['innerHTML']=_0x33011c);
_0x4c43a5=0x0;

}catch(_0x565690){

}
}_0x4c43a5&&this['empty']()['append'](_0x33011c);

},null,_0x525d5e,arguments['length']);

},'replaceWith':function(){
var _0x50dd74=[];
return _0x27c09e(this,arguments,function(_0xd71727){
var _0x49d2d1=this['parentNode'];
0x0>_0x16dfc6['inArray'](this,_0x50dd74)&&(_0x16dfc6['cleanData'](_0x127282(this)),_0x49d2d1&&_0x49d2d1['replaceChild'](_0xd71727,this));

},_0x50dd74);

}
});
_0x16dfc6['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x4ea60d,_0x5e9e63){
_0x16dfc6['fn'][_0x4ea60d]=function(_0xc65e50){
for(var _0x1094ee=[],_0x318589=_0x16dfc6(_0xc65e50),_0x195786=_0x318589['length']-0x1,_0xf2f918=0x0;
_0xf2f918<=_0x195786;
_0xf2f918++)_0xc65e50=_0xf2f918===_0x195786?this:this['clone'](!0x0),_0x16dfc6(_0x318589[_0xf2f918])[_0x5e9e63](_0xc65e50),_0x3b3057['apply'](_0x1094ee,_0xc65e50['get']());
return this['pushStack'](_0x1094ee);

};

});
var _0x55a3f1=/^margin/,_0x4c3ac9=RegExp('^('+_0x2afb8e+')(?!px)[a-z%]+$','i'),_0x33b9cd=function(_0x297fa6){
var _0x410f62=_0x297fa6['ownerDocument']['defaultView'];
return _0x410f62&&_0x410f62['opener']||(_0x410f62=_0x55bedc),_0x410f62['getComputedStyle'](_0x297fa6);

},_0x251a29=function(){
if(_0x1bd93a){
_0x1bd93a['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x1bd93a['innerHTML']='';
_0x35b1f2['appendChild'](_0x400946);
var _0x3bbf5b=_0x55bedc['getComputedStyle'](_0x1bd93a);
_0x51c2d1='1%'!==_0x3bbf5b['top'];
_0x1fd3b3='2px'===_0x3bbf5b['marginLeft'];
_0x5bad38='4px'===_0x3bbf5b['width'];
_0x1bd93a['style']['marginRight']='50%';
_0x46f7ba='4px'===_0x3bbf5b['marginRight'];
_0x35b1f2['removeChild'](_0x400946);
_0x1bd93a=null;

}
},_0x51c2d1,_0x5bad38,_0x46f7ba,_0x1fd3b3,_0x400946=_0x11256a['createElement']('div'),_0x1bd93a=_0x11256a['createElement']('div');
_0x1bd93a['style']&&(_0x1bd93a['style']['backgroundClip']='content-box',_0x1bd93a['cloneNode'](!0x0)['style']['backgroundClip']='',_0x189b3b['clearCloneStyle']='content-box'===_0x1bd93a['style']['backgroundClip'],_0x400946['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x400946['appendChild'](_0x1bd93a),_0x16dfc6['extend'](_0x189b3b,{
'pixelPosition':function(){
return _0x251a29(),_0x51c2d1;

},'boxSizingReliable':function(){
return _0x251a29(),_0x5bad38;

},'pixelMarginRight':function(){
return _0x251a29(),_0x46f7ba;

},'reliableMarginLeft':function(){
return _0x251a29(),_0x1fd3b3;

}
}));
!0x0;
var _0x526462=/^(none|table(?!-c[ea]).+)/,_0x40db91=/^--/,_0x47c6dd={
'position':'absolute','visibility':'hidden','display':'block'
},_0x492dae={
'letterSpacing':'0','fontWeight':'400'
},_0x5bae07=['Webkit','Moz','ms'],_0x57a01d=_0x11256a['createElement']('div')['style'];
_0x16dfc6['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x55c8c0,_0x376898){
if(_0x376898){
var _0x106033=_0xe3632(_0x55c8c0,'opacity');
return''===_0x106033?'1':_0x106033;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x1a0a5e,_0x7ce86,_0x35015a,_0x38ec1e){
if(_0x1a0a5e&&0x3!==_0x1a0a5e['nodeType']&&0x8!==_0x1a0a5e['nodeType']&&_0x1a0a5e['style']){
var _0x495c72,_0x5ac7d1,_0x2a9abe,_0x40f040=_0x16dfc6['camelCase'](_0x7ce86),_0x5237d8=_0x40db91['test'](_0x7ce86),_0x34447d=_0x1a0a5e['style'];
return _0x5237d8||(_0x7ce86=_0x194188(_0x40f040)),_0x2a9abe=_0x16dfc6['cssHooks'][_0x7ce86]||_0x16dfc6['cssHooks'][_0x40f040],void 0x0===_0x35015a?_0x2a9abe&&'get'in _0x2a9abe&&void 0x0!==(_0x495c72=_0x2a9abe['get'](_0x1a0a5e,!0x1,_0x38ec1e))?_0x495c72:_0x34447d[_0x7ce86]:(_0x5ac7d1=typeof _0x35015a,'string'===_0x5ac7d1&&(_0x495c72=_0x49741d['exec'](_0x35015a))&&_0x495c72[0x1]&&(_0x35015a=_0x4bc778(_0x1a0a5e,_0x7ce86,_0x495c72),_0x5ac7d1='number'),null!=_0x35015a&&_0x35015a===_0x35015a&&('number'===_0x5ac7d1&&(_0x35015a+=_0x495c72&&_0x495c72[0x3]||(_0x16dfc6['cssNumber'][_0x40f040]?'':'px')),_0x189b3b['clearCloneStyle']||''!==_0x35015a||0x0!==_0x7ce86['indexOf']('background')||(_0x34447d[_0x7ce86]='inherit'),_0x2a9abe&&'set'in _0x2a9abe&&void 0x0===(_0x35015a=_0x2a9abe['set'](_0x1a0a5e,_0x35015a,_0x38ec1e))||(_0x5237d8?_0x34447d['setProperty'](_0x7ce86,_0x35015a):_0x34447d[_0x7ce86]=_0x35015a)),void 0x0);

}
},'css':function(_0x23dd1e,_0xd09316,_0x256366,_0x43d770){
var _0x5f19c0,_0x8424cd,_0x440055,_0x32c94e=_0x16dfc6['camelCase'](_0xd09316);
return _0x40db91['test'](_0xd09316)||(_0xd09316=_0x194188(_0x32c94e)),_0x440055=_0x16dfc6['cssHooks'][_0xd09316]||_0x16dfc6['cssHooks'][_0x32c94e],_0x440055&&'get'in _0x440055&&(_0x5f19c0=_0x440055['get'](_0x23dd1e,!0x0,_0x256366)),void 0x0===_0x5f19c0&&(_0x5f19c0=_0xe3632(_0x23dd1e,_0xd09316,_0x43d770)),'normal'===_0x5f19c0&&_0xd09316 in _0x492dae&&(_0x5f19c0=_0x492dae[_0xd09316]),''===_0x256366||_0x256366?(_0x8424cd=parseFloat(_0x5f19c0),!0x0===_0x256366||isFinite(_0x8424cd)?_0x8424cd||0x0:_0x5f19c0):_0x5f19c0;

}
});
_0x16dfc6['each'](['height','width'],function(_0x4b9958,_0x11cab0){
_0x16dfc6['cssHooks'][_0x11cab0]={
'get':function(_0x507eb6,_0x5898b7,_0xa87540){
if(_0x5898b7)return!_0x526462['test'](_0x16dfc6['css'](_0x507eb6,'display'))||_0x507eb6['getClientRects']()['length']&&_0x507eb6['getBoundingClientRect']()['width']?_0x35e6ae(_0x507eb6,_0x11cab0,_0xa87540):_0x9d46c1(_0x507eb6,_0x47c6dd,function(){
return _0x35e6ae(_0x507eb6,_0x11cab0,_0xa87540);

});

},'set':function(_0x3543a2,_0x59b99d,_0x233842){
var _0x3d3b45,_0x59e7c8=_0x233842&&_0x33b9cd(_0x3543a2);
_0x233842=_0x233842&&_0x2be8a7(_0x3543a2,_0x11cab0,_0x233842,'border-box'===_0x16dfc6['css'](_0x3543a2,'boxSizing',!0x1,_0x59e7c8),_0x59e7c8);
return _0x233842&&(_0x3d3b45=_0x49741d['exec'](_0x59b99d))&&'px'!==(_0x3d3b45[0x3]||'px')&&(_0x3543a2['style'][_0x11cab0]=_0x59b99d,_0x59b99d=_0x16dfc6['css'](_0x3543a2,_0x11cab0)),_0x21548c(_0x3543a2,_0x59b99d,_0x233842);

}
};

});
_0x16dfc6['cssHooks']['marginLeft']=_0x4b9e7d(_0x189b3b['reliableMarginLeft'],function(_0x1472bf,_0x436c5c){
if(_0x436c5c)return(parseFloat(_0xe3632(_0x1472bf,'marginLeft'))||_0x1472bf['getBoundingClientRect']()['left']-_0x9d46c1(_0x1472bf,{
'marginLeft':0x0
},function(){
return _0x1472bf['getBoundingClientRect']()['left'];

}))+'px';

});
_0x16dfc6['each']({
'margin':'','padding':'','border':'Width'
},function(_0x4e4b59,_0x138bb3){
_0x16dfc6['cssHooks'][_0x4e4b59+_0x138bb3]={
'expand':function(_0x4f6177){
var _0x1c4b6f=0x0,_0x43c8d0={

};
for(_0x4f6177='string'==typeof _0x4f6177?_0x4f6177['split']('\x20'):[_0x4f6177];
0x4>_0x1c4b6f;
_0x1c4b6f++)_0x43c8d0[_0x4e4b59+_0x1c50e4[_0x1c4b6f]+_0x138bb3]=_0x4f6177[_0x1c4b6f]||_0x4f6177[_0x1c4b6f-0x2]||_0x4f6177[0x0];
return _0x43c8d0;

}
};
_0x55a3f1['test'](_0x4e4b59)||(_0x16dfc6['cssHooks'][_0x4e4b59+_0x138bb3]['set']=_0x21548c);

});
_0x16dfc6['fn']['extend']({
'css':function(_0x1a4d68,_0x183c7e){
return _0x44ddd7(this,function(_0x3008ea,_0x54dfef,_0x4ab455){
var _0x9897ad,_0x172e6f={

},_0x40d9a5=0x0;
if(Array['isArray'](_0x54dfef)){
_0x4ab455=_0x33b9cd(_0x3008ea);
for(_0x9897ad=_0x54dfef['length'];
_0x40d9a5<_0x9897ad;
_0x40d9a5++)_0x172e6f[_0x54dfef[_0x40d9a5]]=_0x16dfc6['css'](_0x3008ea,_0x54dfef[_0x40d9a5],!0x1,_0x4ab455);
return _0x172e6f;

}return void 0x0!==_0x4ab455?_0x16dfc6['style'](_0x3008ea,_0x54dfef,_0x4ab455):_0x16dfc6['css'](_0x3008ea,_0x54dfef);

},_0x1a4d68,_0x183c7e,0x1<arguments['length']);

}
});
_0x16dfc6['Tween']=_0x6b0d19;
_0x6b0d19['prototype']={
'constructor':_0x6b0d19,'init':function(_0x3a4f3c,_0x367170,_0x514249,_0x573aa7,_0x2ffb66,_0x45ea5e){
this['elem']=_0x3a4f3c;
this['prop']=_0x514249;
this['easing']=_0x2ffb66||_0x16dfc6['easing']['_default'];
this['options']=_0x367170;
this['start']=this['now']=this['cur']();
this['end']=_0x573aa7;
this['unit']=_0x45ea5e||(_0x16dfc6['cssNumber'][_0x514249]?'':'px');

},'cur':function(){
var _0x3e0081=_0x6b0d19['propHooks'][this['prop']];
return _0x3e0081&&_0x3e0081['get']?_0x3e0081['get'](this):_0x6b0d19['propHooks']['_default']['get'](this);

},'run':function(_0x143794){
var _0x7c446d,_0x3b1b33=_0x6b0d19['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x7c446d=_0x16dfc6['easing'][this['easing']](_0x143794,this['options']['duration']*_0x143794,0x0,0x1,this['options']['duration']):this['pos']=_0x7c446d=_0x143794,this['now']=(this['end']-this['start'])*_0x7c446d+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x3b1b33&&_0x3b1b33['set']?_0x3b1b33['set'](this):_0x6b0d19['propHooks']['_default']['set'](this),this;

}
};
_0x6b0d19['prototype']['init']['prototype']=_0x6b0d19['prototype'];
_0x6b0d19['propHooks']={
'_default':{
'get':function(_0x3aa2a8){
var _0x4e6fda;
return 0x1!==_0x3aa2a8['elem']['nodeType']||null!=_0x3aa2a8['elem'][_0x3aa2a8['prop']]&&null==_0x3aa2a8['elem']['style'][_0x3aa2a8['prop']]?_0x3aa2a8['elem'][_0x3aa2a8['prop']]:(_0x4e6fda=_0x16dfc6['css'](_0x3aa2a8['elem'],_0x3aa2a8['prop'],''),_0x4e6fda&&'auto'!==_0x4e6fda?_0x4e6fda:0x0);

},'set':function(_0x4dceb4){
_0x16dfc6['fx']['step'][_0x4dceb4['prop']]?_0x16dfc6['fx']['step'][_0x4dceb4['prop']](_0x4dceb4):0x1!==_0x4dceb4['elem']['nodeType']||null==_0x4dceb4['elem']['style'][_0x16dfc6['cssProps'][_0x4dceb4['prop']]]&&!_0x16dfc6['cssHooks'][_0x4dceb4['prop']]?_0x4dceb4['elem'][_0x4dceb4['prop']]=_0x4dceb4['now']:_0x16dfc6['style'](_0x4dceb4['elem'],_0x4dceb4['prop'],_0x4dceb4['now']+_0x4dceb4['unit']);

}
}
};
_0x6b0d19['propHooks']['scrollTop']=_0x6b0d19['propHooks']['scrollLeft']={
'set':function(_0x59f5d9){
_0x59f5d9['elem']['nodeType']&&_0x59f5d9['elem']['parentNode']&&(_0x59f5d9['elem'][_0x59f5d9['prop']]=_0x59f5d9['now']);

}
};
_0x16dfc6['easing']={
'linear':function(_0x1da1c4){
return _0x1da1c4;

},'swing':function(_0x24f4c5){
return 0.5-Math['cos'](_0x24f4c5*Math['PI'])/0x2;

},'_default':'swing'
};
_0x16dfc6['fx']=_0x6b0d19['prototype']['init'];
_0x16dfc6['fx']['step']={

};
var _0x5734a2,_0x45132c,_0x47c467=/^(?:toggle|show|hide)$/,_0x4d1f60=/queueHooks$/;
_0x16dfc6['Animation']=_0x16dfc6['extend'](_0x1dab67,{
'tweeners':{
'*':[function(_0x3b8b50,_0xb53edb){
var _0x177ae3=this['createTween'](_0x3b8b50,_0xb53edb);
return _0x4bc778(_0x177ae3['elem'],_0x3b8b50,_0x49741d['exec'](_0xb53edb),_0x177ae3),_0x177ae3;

}]
},'tweener':function(_0x3b4466,_0x8adb00){
_0x16dfc6['isFunction'](_0x3b4466)?(_0x8adb00=_0x3b4466,_0x3b4466=['*']):_0x3b4466=_0x3b4466['match'](_0x4bad65);
for(var _0x4382a7,_0x569ca6=0x0,_0x1ed564=_0x3b4466['length'];
_0x569ca6<_0x1ed564;
_0x569ca6++)_0x4382a7=_0x3b4466[_0x569ca6],_0x1dab67['tweeners'][_0x4382a7]=_0x1dab67['tweeners'][_0x4382a7]||[],_0x1dab67['tweeners'][_0x4382a7]['unshift'](_0x8adb00);

},'prefilters':[function(_0x27b33f,_0x21b335,_0x3d6a8f){
var _0x20c3bc,_0x135fe4,_0xf53681,_0x3278bc,_0x188d19,_0x1febf1,_0x54cde5,_0x11e367,_0x5bd945='width'in _0x21b335||'height'in _0x21b335,_0x418cd6=this,_0x1aaaa6={

},_0x24d35a=_0x27b33f['style'],_0x30047d=_0x27b33f['nodeType']&&_0x46e848(_0x27b33f),_0x1eba7c=_0x2a3ab0['get'](_0x27b33f,'fxshow');
_0x3d6a8f['queue']||(_0x3278bc=_0x16dfc6['_queueHooks'](_0x27b33f,'fx'),null==_0x3278bc['unqueued']&&(_0x3278bc['unqueued']=0x0,_0x188d19=_0x3278bc['empty']['fire'],_0x3278bc['empty']['fire']=function(){
_0x3278bc['unqueued']||_0x188d19();

}),_0x3278bc['unqueued']++,_0x418cd6['always'](function(){
_0x418cd6['always'](function(){
_0x3278bc['unqueued']--;
_0x16dfc6['queue'](_0x27b33f,'fx')['length']||_0x3278bc['empty']['fire']();

});

}));
for(_0x20c3bc in _0x21b335)if(_0x135fe4=_0x21b335[_0x20c3bc],_0x47c467['test'](_0x135fe4)){
if(delete _0x21b335[_0x20c3bc],_0xf53681=_0xf53681||'toggle'===_0x135fe4,_0x135fe4===(_0x30047d?'hide':'show')){
if('show'!==_0x135fe4||!_0x1eba7c||void 0x0===_0x1eba7c[_0x20c3bc])continue;
_0x30047d=!0x0;

}_0x1aaaa6[_0x20c3bc]=_0x1eba7c&&_0x1eba7c[_0x20c3bc]||_0x16dfc6['style'](_0x27b33f,_0x20c3bc);

}if(_0x1febf1=!_0x16dfc6['isEmptyObject'](_0x21b335),_0x1febf1||!_0x16dfc6['isEmptyObject'](_0x1aaaa6))for(_0x20c3bc in(_0x5bd945&&0x1===_0x27b33f['nodeType']&&(_0x3d6a8f['overflow']=[_0x24d35a['overflow'],_0x24d35a['overflowX'],_0x24d35a['overflowY']],_0x54cde5=_0x1eba7c&&_0x1eba7c['display'],null==_0x54cde5&&(_0x54cde5=_0x2a3ab0['get'](_0x27b33f,'display')),_0x11e367=_0x16dfc6['css'](_0x27b33f,'display'),'none'===_0x11e367&&(_0x54cde5?_0x11e367=_0x54cde5:(_0x3b3119([_0x27b33f],!0x0),_0x54cde5=_0x27b33f['style']['display']||_0x54cde5,_0x11e367=_0x16dfc6['css'](_0x27b33f,'display'),_0x3b3119([_0x27b33f]))),('inline'===_0x11e367||'inline-block'===_0x11e367&&null!=_0x54cde5)&&'none'===_0x16dfc6['css'](_0x27b33f,'float')&&(_0x1febf1||(_0x418cd6['done'](function(){
_0x24d35a['display']=_0x54cde5;

}),null==_0x54cde5&&(_0x11e367=_0x24d35a['display'],_0x54cde5='none'===_0x11e367?'':_0x11e367)),_0x24d35a['display']='inline-block')),_0x3d6a8f['overflow']&&(_0x24d35a['overflow']='hidden',_0x418cd6['always'](function(){
_0x24d35a['overflow']=_0x3d6a8f['overflow'][0x0];
_0x24d35a['overflowX']=_0x3d6a8f['overflow'][0x1];
_0x24d35a['overflowY']=_0x3d6a8f['overflow'][0x2];

})),_0x1febf1=!0x1,_0x1aaaa6))_0x1febf1||(_0x1eba7c?'hidden'in _0x1eba7c&&(_0x30047d=_0x1eba7c['hidden']):_0x1eba7c=_0x2a3ab0['access'](_0x27b33f,'fxshow',{
'display':_0x54cde5
}),_0xf53681&&(_0x1eba7c['hidden']=!_0x30047d),_0x30047d&&_0x3b3119([_0x27b33f],!0x0),_0x418cd6['done'](function(){
_0x30047d||_0x3b3119([_0x27b33f]);
_0x2a3ab0['remove'](_0x27b33f,'fxshow');
for(_0x20c3bc in _0x1aaaa6)_0x16dfc6['style'](_0x27b33f,_0x20c3bc,_0x1aaaa6[_0x20c3bc]);

})),_0x1febf1=_0xefd88b(_0x30047d?_0x1eba7c[_0x20c3bc]:0x0,_0x20c3bc,_0x418cd6),_0x20c3bc in _0x1eba7c||(_0x1eba7c[_0x20c3bc]=_0x1febf1['start'],_0x30047d&&(_0x1febf1['end']=_0x1febf1['start'],_0x1febf1['start']=0x0));

}],'prefilter':function(_0x4e4c36,_0x1748a6){
_0x1748a6?_0x1dab67['prefilters']['unshift'](_0x4e4c36):_0x1dab67['prefilters']['push'](_0x4e4c36);

}
});
_0x16dfc6['speed']=function(_0x1ee1c6,_0x3420b6,_0xb1059c){
var _0x3ae4c1=_0x1ee1c6&&'object'==typeof _0x1ee1c6?_0x16dfc6['extend']({

},_0x1ee1c6):{
'complete':_0xb1059c||!_0xb1059c&&_0x3420b6||_0x16dfc6['isFunction'](_0x1ee1c6)&&_0x1ee1c6,'duration':_0x1ee1c6,'easing':_0xb1059c&&_0x3420b6||_0x3420b6&&!_0x16dfc6['isFunction'](_0x3420b6)&&_0x3420b6
};
return _0x16dfc6['fx']['off']?_0x3ae4c1['duration']=0x0:'number'!=typeof _0x3ae4c1['duration']&&(_0x3ae4c1['duration']in _0x16dfc6['fx']['speeds']?_0x3ae4c1['duration']=_0x16dfc6['fx']['speeds'][_0x3ae4c1['duration']]:_0x3ae4c1['duration']=_0x16dfc6['fx']['speeds']['_default']),null!=_0x3ae4c1['queue']&&!0x0!==_0x3ae4c1['queue']||(_0x3ae4c1['queue']='fx'),_0x3ae4c1['old']=_0x3ae4c1['complete'],_0x3ae4c1['complete']=function(){
_0x16dfc6['isFunction'](_0x3ae4c1['old'])&&_0x3ae4c1['old']['call'](this);
_0x3ae4c1['queue']&&_0x16dfc6['dequeue'](this,_0x3ae4c1['queue']);

},_0x3ae4c1;

};
_0x16dfc6['fn']['extend']({
'fadeTo':function(_0x1f700d,_0x5b5881,_0x12d743,_0x57e0ee){
return this['filter'](_0x46e848)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x5b5881
},_0x1f700d,_0x12d743,_0x57e0ee);

},'animate':function(_0x30daac,_0x5bb698,_0x2acb02,_0x22a379){
var _0x50d4cf=_0x16dfc6['isEmptyObject'](_0x30daac),_0x59487d=_0x16dfc6['speed'](_0x5bb698,_0x2acb02,_0x22a379);
_0x5bb698=function(){
var _0xb5ae51=_0x1dab67(this,_0x16dfc6['extend']({

},_0x30daac),_0x59487d);
(_0x50d4cf||_0x2a3ab0['get'](this,'finish'))&&_0xb5ae51['stop'](!0x0);

};
return _0x5bb698['finish']=_0x5bb698,_0x50d4cf||!0x1===_0x59487d['queue']?this['each'](_0x5bb698):this['queue'](_0x59487d['queue'],_0x5bb698);

},'stop':function(_0x30c192,_0x47265b,_0x417f0a){
var _0x46ca41=function(_0x5c4fa0){
var _0x5909a8=_0x5c4fa0['stop'];
delete _0x5c4fa0['stop'];
_0x5909a8(_0x417f0a);

};
return'string'!=typeof _0x30c192&&(_0x417f0a=_0x47265b,_0x47265b=_0x30c192,_0x30c192=void 0x0),_0x47265b&&!0x1!==_0x30c192&&this['queue'](_0x30c192||'fx',[]),this['each'](function(){
var _0x2a37f0=!0x0,_0x171954=null!=_0x30c192&&_0x30c192+'queueHooks',_0x3e2eaf=_0x16dfc6['timers'],_0x28258a=_0x2a3ab0['get'](this);
if(_0x171954)_0x28258a[_0x171954]&&_0x28258a[_0x171954]['stop']&&_0x46ca41(_0x28258a[_0x171954]);
else for(_0x171954 in _0x28258a)_0x28258a[_0x171954]&&_0x28258a[_0x171954]['stop']&&_0x4d1f60['test'](_0x171954)&&_0x46ca41(_0x28258a[_0x171954]);
for(_0x171954=_0x3e2eaf['length'];
_0x171954--;
)_0x3e2eaf[_0x171954]['elem']!==this||null!=_0x30c192&&_0x3e2eaf[_0x171954]['queue']!==_0x30c192||(_0x3e2eaf[_0x171954]['anim']['stop'](_0x417f0a),_0x2a37f0=!0x1,_0x3e2eaf['splice'](_0x171954,0x1));
!_0x2a37f0&&_0x417f0a||_0x16dfc6['dequeue'](this,_0x30c192);

});

},'finish':function(_0x2fe63){
return!0x1!==_0x2fe63&&(_0x2fe63=_0x2fe63||'fx'),this['each'](function(){
var _0x165b37,_0x5a218d=_0x2a3ab0['get'](this),_0x5f5af2=_0x5a218d[_0x2fe63+'queue'];
_0x165b37=_0x5a218d[_0x2fe63+'queueHooks'];
var _0x511f46=_0x16dfc6['timers'],_0x38b502=_0x5f5af2?_0x5f5af2['length']:0x0;
_0x5a218d['finish']=!0x0;
_0x16dfc6['queue'](this,_0x2fe63,[]);
_0x165b37&&_0x165b37['stop']&&_0x165b37['stop']['call'](this,!0x0);
for(_0x165b37=_0x511f46['length'];
_0x165b37--;
)_0x511f46[_0x165b37]['elem']===this&&_0x511f46[_0x165b37]['queue']===_0x2fe63&&(_0x511f46[_0x165b37]['anim']['stop'](!0x0),_0x511f46['splice'](_0x165b37,0x1));
for(_0x165b37=0x0;
_0x165b37<_0x38b502;
_0x165b37++)_0x5f5af2[_0x165b37]&&_0x5f5af2[_0x165b37]['finish']&&_0x5f5af2[_0x165b37]['finish']['call'](this);
delete _0x5a218d['finish'];

});

}
});
_0x16dfc6['each'](['toggle','show','hide'],function(_0x12a520,_0x2db870){
var _0xac31ec=_0x16dfc6['fn'][_0x2db870];
_0x16dfc6['fn'][_0x2db870]=function(_0x4424ea,_0x567312,_0x8ee6c8){
return null==_0x4424ea||'boolean'==typeof _0x4424ea?_0xac31ec['apply'](this,arguments):this['animate'](_0x110a22(_0x2db870,!0x0),_0x4424ea,_0x567312,_0x8ee6c8);

};

});
_0x16dfc6['each']({
'slideDown':_0x110a22('show'),'slideUp':_0x110a22('hide'),'slideToggle':_0x110a22('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x155dc6,_0xe7a51e){
_0x16dfc6['fn'][_0x155dc6]=function(_0x47b113,_0x434c6f,_0x12e85f){
return this['animate'](_0xe7a51e,_0x47b113,_0x434c6f,_0x12e85f);

};

});
_0x16dfc6['timers']=[];
_0x16dfc6['fx']['tick']=function(){
var _0x5ce9e0,_0x19b7e7=0x0,_0x50ace9=_0x16dfc6['timers'];
for(_0x5734a2=_0x16dfc6['now']();
_0x19b7e7<_0x50ace9['length'];
_0x19b7e7++)_0x5ce9e0=_0x50ace9[_0x19b7e7],_0x5ce9e0()||_0x50ace9[_0x19b7e7]!==_0x5ce9e0||_0x50ace9['splice'](_0x19b7e7--,0x1);
_0x50ace9['length']||_0x16dfc6['fx']['stop']();
_0x5734a2=void 0x0;

};
_0x16dfc6['fx']['timer']=function(_0x28bd73){
_0x16dfc6['timers']['push'](_0x28bd73);
_0x16dfc6['fx']['start']();

};
_0x16dfc6['fx']['interval']=0xd;
_0x16dfc6['fx']['start']=function(){
_0x45132c||(_0x45132c=!0x0,_0x4c6898());

};
_0x16dfc6['fx']['stop']=function(){
_0x45132c=null;

};
_0x16dfc6['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x16dfc6['fn']['delay']=function(_0x55668f,_0x47f993){
return _0x55668f=_0x16dfc6['fx']?_0x16dfc6['fx']['speeds'][_0x55668f]||_0x55668f:_0x55668f,_0x47f993=_0x47f993||'fx',this['queue'](_0x47f993,function(_0x507915,_0x2b0e30){
var _0x19994c=_0x55bedc['setTimeout'](_0x507915,_0x55668f);
_0x2b0e30['stop']=function(){
_0x55bedc['clearTimeout'](_0x19994c);

};

});

};
var _0xf93c4=_0x11256a['createElement']('input'),_0x13c6e6=_0x11256a['createElement']('select')['appendChild'](_0x11256a['createElement']('option'));
_0xf93c4['type']='checkbox';
_0x189b3b['checkOn']=''!==_0xf93c4['value'];
_0x189b3b['optSelected']=_0x13c6e6['selected'];
_0xf93c4=_0x11256a['createElement']('input');
_0xf93c4['value']='t';
_0xf93c4['type']='radio';
_0x189b3b['radioValue']='t'===_0xf93c4['value'];
var _0x5a5cbc,_0x21e1b2=_0x16dfc6['expr']['attrHandle'];
_0x16dfc6['fn']['extend']({
'attr':function(_0x37012d,_0x3bc1ca){
return _0x44ddd7(this,_0x16dfc6['attr'],_0x37012d,_0x3bc1ca,0x1<arguments['length']);

},'removeAttr':function(_0x584c9f){
return this['each'](function(){
_0x16dfc6['removeAttr'](this,_0x584c9f);

});

}
});
_0x16dfc6['extend']({
'attr':function(_0x2e8799,_0x6cb509,_0x1be29a){
var _0x3d1a64,_0x330129,_0x4c1857=_0x2e8799['nodeType'];
if(0x3!==_0x4c1857&&0x8!==_0x4c1857&&0x2!==_0x4c1857)return'undefined'==typeof _0x2e8799['getAttribute']?_0x16dfc6['prop'](_0x2e8799,_0x6cb509,_0x1be29a):(0x1===_0x4c1857&&_0x16dfc6['isXMLDoc'](_0x2e8799)||(_0x330129=_0x16dfc6['attrHooks'][_0x6cb509['toLowerCase']()]||(_0x16dfc6['expr']['match']['bool']['test'](_0x6cb509)?_0x5a5cbc:void 0x0)),void 0x0!==_0x1be29a?null===_0x1be29a?void _0x16dfc6['removeAttr'](_0x2e8799,_0x6cb509):_0x330129&&'set'in _0x330129&&void 0x0!==(_0x3d1a64=_0x330129['set'](_0x2e8799,_0x1be29a,_0x6cb509))?_0x3d1a64:(_0x2e8799['setAttribute'](_0x6cb509,_0x1be29a+''),_0x1be29a):_0x330129&&'get'in _0x330129&&null!==(_0x3d1a64=_0x330129['get'](_0x2e8799,_0x6cb509))?_0x3d1a64:(_0x3d1a64=_0x16dfc6['find']['attr'](_0x2e8799,_0x6cb509),null==_0x3d1a64?void 0x0:_0x3d1a64));

},'attrHooks':{
'type':{
'set':function(_0x257d6a,_0x29fc6f){
if(!_0x189b3b['radioValue']&&'radio'===_0x29fc6f&&_0x133102(_0x257d6a,'input')){
var _0x550597=_0x257d6a['value'];
return _0x257d6a['setAttribute']('type',_0x29fc6f),_0x550597&&(_0x257d6a['value']=_0x550597),_0x29fc6f;

}
}
}
},'removeAttr':function(_0x1ffd37,_0x4d36e5){
var _0x24f83c,_0x152ac8=0x0,_0x462fba=_0x4d36e5&&_0x4d36e5['match'](_0x4bad65);
if(_0x462fba&&0x1===_0x1ffd37['nodeType'])for(;
_0x24f83c=_0x462fba[_0x152ac8++];
)_0x1ffd37['removeAttribute'](_0x24f83c);

}
});
_0x5a5cbc={
'set':function(_0x283bee,_0x15c086,_0x24e82d){
return!0x1===_0x15c086?_0x16dfc6['removeAttr'](_0x283bee,_0x24e82d):_0x283bee['setAttribute'](_0x24e82d,_0x24e82d),_0x24e82d;

}
};
_0x16dfc6['each'](_0x16dfc6['expr']['match']['bool']['source']['match'](/\w+/g),function(_0xcca980,_0x1149e0){
var _0x13120f=_0x21e1b2[_0x1149e0]||_0x16dfc6['find']['attr'];
_0x21e1b2[_0x1149e0]=function(_0x3eea5d,_0x1b8dd7,_0x422707){
var _0x47ca9f,_0x474e1e,_0x218b65=_0x1b8dd7['toLowerCase']();
return _0x422707||(_0x474e1e=_0x21e1b2[_0x218b65],_0x21e1b2[_0x218b65]=_0x47ca9f,_0x47ca9f=null!=_0x13120f(_0x3eea5d,_0x1b8dd7,_0x422707)?_0x218b65:null,_0x21e1b2[_0x218b65]=_0x474e1e),_0x47ca9f;

};

});
var _0x4ae00d=/^(?:input|select|textarea|button)$/i,_0x22e293=/^(?:a|area)$/i;
_0x16dfc6['fn']['extend']({
'prop':function(_0x5544ba,_0x9f5528){
return _0x44ddd7(this,_0x16dfc6['prop'],_0x5544ba,_0x9f5528,0x1<arguments['length']);

},'removeProp':function(_0x3efdad){
return this['each'](function(){
delete this[_0x16dfc6['propFix'][_0x3efdad]||_0x3efdad];

});

}
});
_0x16dfc6['extend']({
'prop':function(_0x416a03,_0x55a9f4,_0xe03db5){
var _0x1d937c,_0x415772,_0x15bce7=_0x416a03['nodeType'];
if(0x3!==_0x15bce7&&0x8!==_0x15bce7&&0x2!==_0x15bce7)return 0x1===_0x15bce7&&_0x16dfc6['isXMLDoc'](_0x416a03)||(_0x55a9f4=_0x16dfc6['propFix'][_0x55a9f4]||_0x55a9f4,_0x415772=_0x16dfc6['propHooks'][_0x55a9f4]),void 0x0!==_0xe03db5?_0x415772&&'set'in _0x415772&&void 0x0!==(_0x1d937c=_0x415772['set'](_0x416a03,_0xe03db5,_0x55a9f4))?_0x1d937c:_0x416a03[_0x55a9f4]=_0xe03db5:_0x415772&&'get'in _0x415772&&null!==(_0x1d937c=_0x415772['get'](_0x416a03,_0x55a9f4))?_0x1d937c:_0x416a03[_0x55a9f4];

},'propHooks':{
'tabIndex':{
'get':function(_0x30a4ab){
var _0x19a462=_0x16dfc6['find']['attr'](_0x30a4ab,'tabindex');
return _0x19a462?parseInt(_0x19a462,0xa):_0x4ae00d['test'](_0x30a4ab['nodeName'])||_0x22e293['test'](_0x30a4ab['nodeName'])&&_0x30a4ab['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x189b3b['optSelected']||(_0x16dfc6['propHooks']['selected']={
'get':function(_0x37d7e){
_0x37d7e=_0x37d7e['parentNode'];
return _0x37d7e&&_0x37d7e['parentNode']&&_0x37d7e['parentNode']['selectedIndex'],null;

},'set':function(_0x33e413){
_0x33e413=_0x33e413['parentNode'];
_0x33e413&&(_0x33e413['selectedIndex'],_0x33e413['parentNode']&&_0x33e413['parentNode']['selectedIndex']);

}
});
_0x16dfc6['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x16dfc6['propFix'][this['toLowerCase']()]=this;

});
_0x16dfc6['fn']['extend']({
'addClass':function(_0x1d9941){
var _0x4486f8,_0x5bc543,_0x34311b,_0x362c5a,_0x1d4640,_0x3db1e1,_0x3263d5=0x0;
if(_0x16dfc6['isFunction'](_0x1d9941))return this['each'](function(_0x187fb8){
_0x16dfc6(this)['addClass'](_0x1d9941['call'](this,_0x187fb8,_0xe46e05(this)));

});
if('string'==typeof _0x1d9941&&_0x1d9941)for(_0x4486f8=_0x1d9941['match'](_0x4bad65)||[];
_0x5bc543=this[_0x3263d5++];
)if(_0x362c5a=_0xe46e05(_0x5bc543),_0x34311b=0x1===_0x5bc543['nodeType']&&'\x20'+_0x52a1e6(_0x362c5a)+'\x20'){
for(_0x3db1e1=0x0;
_0x1d4640=_0x4486f8[_0x3db1e1++];
)0x0>_0x34311b['indexOf']('\x20'+_0x1d4640+'\x20')&&(_0x34311b+=_0x1d4640+'\x20');
_0x34311b=_0x52a1e6(_0x34311b);
_0x362c5a!==_0x34311b&&_0x5bc543['setAttribute']('class',_0x34311b);

}return this;

},'removeClass':function(_0x118a42){
var _0x4d8aee,_0x3ef64e,_0x4db1e1,_0x330cec,_0xaaa61f,_0x218e17,_0x4b658d=0x0;
if(_0x16dfc6['isFunction'](_0x118a42))return this['each'](function(_0x245903){
_0x16dfc6(this)['removeClass'](_0x118a42['call'](this,_0x245903,_0xe46e05(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x118a42&&_0x118a42)for(_0x4d8aee=_0x118a42['match'](_0x4bad65)||[];
_0x3ef64e=this[_0x4b658d++];
)if(_0x330cec=_0xe46e05(_0x3ef64e),_0x4db1e1=0x1===_0x3ef64e['nodeType']&&'\x20'+_0x52a1e6(_0x330cec)+'\x20'){
for(_0x218e17=0x0;
_0xaaa61f=_0x4d8aee[_0x218e17++];
)for(;
-0x1<_0x4db1e1['indexOf']('\x20'+_0xaaa61f+'\x20');
)_0x4db1e1=_0x4db1e1['replace']('\x20'+_0xaaa61f+'\x20','\x20');
_0x4db1e1=_0x52a1e6(_0x4db1e1);
_0x330cec!==_0x4db1e1&&_0x3ef64e['setAttribute']('class',_0x4db1e1);

}return this;

},'toggleClass':function(_0x18ee9f,_0x1c8535){
var _0x2abe57=typeof _0x18ee9f;
return'boolean'==typeof _0x1c8535&&'string'===_0x2abe57?_0x1c8535?this['addClass'](_0x18ee9f):this['removeClass'](_0x18ee9f):_0x16dfc6['isFunction'](_0x18ee9f)?this['each'](function(_0x1b3587){
_0x16dfc6(this)['toggleClass'](_0x18ee9f['call'](this,_0x1b3587,_0xe46e05(this),_0x1c8535),_0x1c8535);

}):this['each'](function(){
var _0x2ae75f,_0x3aa78e,_0x2ee260,_0x3fe9e3;
if('string'===_0x2abe57){
_0x3aa78e=0x0;
_0x2ee260=_0x16dfc6(this);
for(_0x3fe9e3=_0x18ee9f['match'](_0x4bad65)||[];
_0x2ae75f=_0x3fe9e3[_0x3aa78e++];
)_0x2ee260['hasClass'](_0x2ae75f)?_0x2ee260['removeClass'](_0x2ae75f):_0x2ee260['addClass'](_0x2ae75f);

}else void 0x0!==_0x18ee9f&&'boolean'!==_0x2abe57||(_0x2ae75f=_0xe46e05(this),_0x2ae75f&&_0x2a3ab0['set'](this,'__className__',_0x2ae75f),this['setAttribute']&&this['setAttribute']('class',_0x2ae75f||!0x1===_0x18ee9f?'':_0x2a3ab0['get'](this,'__className__')||''));

});

},'hasClass':function(_0x5f236e){
var _0x371310,_0x559fb4=0x0;
for(_0x5f236e='\x20'+_0x5f236e+'\x20';
_0x371310=this[_0x559fb4++];
)if(0x1===_0x371310['nodeType']&&-0x1<('\x20'+_0x52a1e6(_0xe46e05(_0x371310))+'\x20')['indexOf'](_0x5f236e))return!0x0;
return!0x1;

}
});
var _0x19ef42=/\r/g;
_0x16dfc6['fn']['extend']({
'val':function(_0x29ac3d){
var _0x3df236,_0x464d3b,_0x41f7b7,_0x3eba53=this[0x0];
if(arguments['length'])return _0x41f7b7=_0x16dfc6['isFunction'](_0x29ac3d),this['each'](function(_0x2d7311){
var _0x337d05;
0x1===this['nodeType']&&(_0x337d05=_0x41f7b7?_0x29ac3d['call'](this,_0x2d7311,_0x16dfc6(this)['val']()):_0x29ac3d,null==_0x337d05?_0x337d05='':'number'==typeof _0x337d05?_0x337d05+='':Array['isArray'](_0x337d05)&&(_0x337d05=_0x16dfc6['map'](_0x337d05,function(_0x484018){
return null==_0x484018?'':_0x484018+'';

})),_0x3df236=_0x16dfc6['valHooks'][this['type']]||_0x16dfc6['valHooks'][this['nodeName']['toLowerCase']()],_0x3df236&&'set'in _0x3df236&&void 0x0!==_0x3df236['set'](this,_0x337d05,'value')||(this['value']=_0x337d05));

});
if(_0x3eba53)return _0x3df236=_0x16dfc6['valHooks'][_0x3eba53['type']]||_0x16dfc6['valHooks'][_0x3eba53['nodeName']['toLowerCase']()],_0x3df236&&'get'in _0x3df236&&void 0x0!==(_0x464d3b=_0x3df236['get'](_0x3eba53,'value'))?_0x464d3b:(_0x464d3b=_0x3eba53['value'],'string'==typeof _0x464d3b?_0x464d3b['replace'](_0x19ef42,''):null==_0x464d3b?'':_0x464d3b);

}
});
_0x16dfc6['extend']({
'valHooks':{
'option':{
'get':function(_0x43b788){
var _0x3bc0b2=_0x16dfc6['find']['attr'](_0x43b788,'value');
return null!=_0x3bc0b2?_0x3bc0b2:_0x52a1e6(_0x16dfc6['text'](_0x43b788));

}
},'select':{
'get':function(_0x482297){
var _0x32faa9,_0x4b958a,_0x32883f=_0x482297['options'],_0x298918=_0x482297['selectedIndex'],_0x719714='select-one'===_0x482297['type'],_0x1f7a82=_0x719714?null:[],_0x2d2c43=_0x719714?_0x298918+0x1:_0x32883f['length'];
for(_0x4b958a=0x0>_0x298918?_0x2d2c43:_0x719714?_0x298918:0x0;
_0x4b958a<_0x2d2c43;
_0x4b958a++)if(_0x32faa9=_0x32883f[_0x4b958a],(_0x32faa9['selected']||_0x4b958a===_0x298918)&&!_0x32faa9['disabled']&&(!_0x32faa9['parentNode']['disabled']||!_0x133102(_0x32faa9['parentNode'],'optgroup'))){
if(_0x482297=_0x16dfc6(_0x32faa9)['val'](),_0x719714)return _0x482297;
_0x1f7a82['push'](_0x482297);

}return _0x1f7a82;

},'set':function(_0x34f613,_0x5e31cf){
for(var _0x3f3fc4,_0x5b4574,_0xb709fd=_0x34f613['options'],_0x185eef=_0x16dfc6['makeArray'](_0x5e31cf),_0x4b60f7=_0xb709fd['length'];
_0x4b60f7--;
)_0x5b4574=_0xb709fd[_0x4b60f7],(_0x5b4574['selected']=-0x1<_0x16dfc6['inArray'](_0x16dfc6['valHooks']['option']['get'](_0x5b4574),_0x185eef))&&(_0x3f3fc4=!0x0);
return _0x3f3fc4||(_0x34f613['selectedIndex']=-0x1),_0x185eef;

}
}
}
});
_0x16dfc6['each'](['radio','checkbox'],function(){
_0x16dfc6['valHooks'][this]={
'set':function(_0x3cf73e,_0x54f6ff){
if(Array['isArray'](_0x54f6ff))return _0x3cf73e['checked']=-0x1<_0x16dfc6['inArray'](_0x16dfc6(_0x3cf73e)['val'](),_0x54f6ff);

}
};
_0x189b3b['checkOn']||(_0x16dfc6['valHooks'][this]['get']=function(_0x5fd53b){
return null===_0x5fd53b['getAttribute']('value')?'on':_0x5fd53b['value'];

});

});
var _0x4705c2=/^(?:focusinfocus|focusoutblur)$/;
_0x16dfc6['extend'](_0x16dfc6['event'],{
'trigger':function(_0x1cfd8a,_0xf004a,_0x3cefe0,_0x2484d2){
var _0x329415,_0xbe52db,_0x1af2f5,_0x4fc41e,_0x4fdb59,_0x5f360d,_0x33fded,_0xe33acc=[_0x3cefe0||_0x11256a],_0x585c53=_0x2360d8['call'](_0x1cfd8a,'type')?_0x1cfd8a['type']:_0x1cfd8a;
_0x329415=_0x2360d8['call'](_0x1cfd8a,'namespace')?_0x1cfd8a['namespace']['split']('.'):[];
if(_0xbe52db=_0x1af2f5=_0x3cefe0=_0x3cefe0||_0x11256a,0x3!==_0x3cefe0['nodeType']&&0x8!==_0x3cefe0['nodeType']&&!_0x4705c2['test'](_0x585c53+_0x16dfc6['event']['triggered'])&&(-0x1<_0x585c53['indexOf']('.')&&(_0x329415=_0x585c53['split']('.'),_0x585c53=_0x329415['shift'](),_0x329415['sort']()),_0x4fdb59=0x0>_0x585c53['indexOf'](':')&&'on'+_0x585c53,_0x1cfd8a=_0x1cfd8a[_0x16dfc6['expando']]?_0x1cfd8a:new _0x16dfc6['Event'](_0x585c53,'object'==typeof _0x1cfd8a&&_0x1cfd8a),_0x1cfd8a['isTrigger']=_0x2484d2?0x2:0x3,_0x1cfd8a['namespace']=_0x329415['join']('.'),_0x1cfd8a['rnamespace']=_0x1cfd8a['namespace']?RegExp('(^|\x5c.)'+_0x329415['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x1cfd8a['result']=void 0x0,_0x1cfd8a['target']||(_0x1cfd8a['target']=_0x3cefe0),_0xf004a=null==_0xf004a?[_0x1cfd8a]:_0x16dfc6['makeArray'](_0xf004a,[_0x1cfd8a]),_0x33fded=_0x16dfc6['event']['special'][_0x585c53]||{

},_0x2484d2||!_0x33fded['trigger']||!0x1!==_0x33fded['trigger']['apply'](_0x3cefe0,_0xf004a))){
if(!_0x2484d2&&!_0x33fded['noBubble']&&!_0x16dfc6['isWindow'](_0x3cefe0)){
_0x4fc41e=_0x33fded['delegateType']||_0x585c53;
for(_0x4705c2['test'](_0x4fc41e+_0x585c53)||(_0xbe52db=_0xbe52db['parentNode']);
_0xbe52db;
_0xbe52db=_0xbe52db['parentNode'])_0xe33acc['push'](_0xbe52db),_0x1af2f5=_0xbe52db;
_0x1af2f5===(_0x3cefe0['ownerDocument']||_0x11256a)&&_0xe33acc['push'](_0x1af2f5['defaultView']||_0x1af2f5['parentWindow']||_0x55bedc);

}for(_0x329415=0x0;
(_0xbe52db=_0xe33acc[_0x329415++])&&!_0x1cfd8a['isPropagationStopped']();
)_0x1cfd8a['type']=0x1<_0x329415?_0x4fc41e:_0x33fded['bindType']||_0x585c53,(_0x5f360d=(_0x2a3ab0['get'](_0xbe52db,'events')||{

})[_0x1cfd8a['type']]&&_0x2a3ab0['get'](_0xbe52db,'handle'))&&_0x5f360d['apply'](_0xbe52db,_0xf004a),(_0x5f360d=_0x4fdb59&&_0xbe52db[_0x4fdb59])&&_0x5f360d['apply']&&_0x3d6fab(_0xbe52db)&&(_0x1cfd8a['result']=_0x5f360d['apply'](_0xbe52db,_0xf004a),!0x1===_0x1cfd8a['result']&&_0x1cfd8a['preventDefault']());
return _0x1cfd8a['type']=_0x585c53,_0x2484d2||_0x1cfd8a['isDefaultPrevented']()||_0x33fded['_default']&&!0x1!==_0x33fded['_default']['apply'](_0xe33acc['pop'](),_0xf004a)||!_0x3d6fab(_0x3cefe0)||_0x4fdb59&&_0x16dfc6['isFunction'](_0x3cefe0[_0x585c53])&&!_0x16dfc6['isWindow'](_0x3cefe0)&&(_0x1af2f5=_0x3cefe0[_0x4fdb59],_0x1af2f5&&(_0x3cefe0[_0x4fdb59]=null),_0x16dfc6['event']['triggered']=_0x585c53,_0x3cefe0[_0x585c53](),_0x16dfc6['event']['triggered']=void 0x0,_0x1af2f5&&(_0x3cefe0[_0x4fdb59]=_0x1af2f5)),_0x1cfd8a['result'];

}
},'simulate':function(_0x13d4d8,_0x7376e,_0x406e4b){
_0x13d4d8=_0x16dfc6['extend'](new _0x16dfc6['Event'](),_0x406e4b,{
'type':_0x13d4d8,'isSimulated':!0x0
});
_0x16dfc6['event']['trigger'](_0x13d4d8,null,_0x7376e);

}
});
_0x16dfc6['fn']['extend']({
'trigger':function(_0x2df482,_0x2c92e6){
return this['each'](function(){
_0x16dfc6['event']['trigger'](_0x2df482,_0x2c92e6,this);

});

},'triggerHandler':function(_0x19674e,_0x2a839c){
var _0x3006ae=this[0x0];
if(_0x3006ae)return _0x16dfc6['event']['trigger'](_0x19674e,_0x2a839c,_0x3006ae,!0x0);

}
});
_0x16dfc6['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x3fd074,_0x5b613b){
_0x16dfc6['fn'][_0x5b613b]=function(_0x527b50,_0x300800){
return 0x0<arguments['length']?this['on'](_0x5b613b,null,_0x527b50,_0x300800):this['trigger'](_0x5b613b);

};

});
_0x16dfc6['fn']['extend']({
'hover':function(_0x3c129c,_0x52f2b7){
return this['mouseenter'](_0x3c129c)['mouseleave'](_0x52f2b7||_0x3c129c);

}
});
_0x189b3b['focusin']='onfocusin'in _0x55bedc;
_0x189b3b['focusin']||_0x16dfc6['each']({
'focus':'focusin','blur':'focusout'
},function(_0x1f54b1,_0x497bda){
var _0x322332=function(_0x1ce673){
_0x16dfc6['event']['simulate'](_0x497bda,_0x1ce673['target'],_0x16dfc6['event']['fix'](_0x1ce673));

};
_0x16dfc6['event']['special'][_0x497bda]={
'setup':function(){
var _0x4d94c4=this['ownerDocument']||this,_0x4d4f4c=_0x2a3ab0['access'](_0x4d94c4,_0x497bda);
_0x4d4f4c||_0x4d94c4['addEventListener'](_0x1f54b1,_0x322332,!0x0);
_0x2a3ab0['access'](_0x4d94c4,_0x497bda,(_0x4d4f4c||0x0)+0x1);

},'teardown':function(){
var _0x457228=this['ownerDocument']||this,_0x188ed1=_0x2a3ab0['access'](_0x457228,_0x497bda)-0x1;
_0x188ed1?_0x2a3ab0['access'](_0x457228,_0x497bda,_0x188ed1):(_0x457228['removeEventListener'](_0x1f54b1,_0x322332,!0x0),_0x2a3ab0['remove'](_0x457228,_0x497bda));

}
};

});
var _0x1c4c4c=_0x55bedc['location'],_0x314b74=_0x16dfc6['now'](),_0x3d881d=/\?/;
_0x16dfc6['parseXML']=function(_0x302610){
var _0x1b312d;
if(!_0x302610||'string'!=typeof _0x302610)return null;
try{
_0x1b312d=new _0x55bedc['DOMParser']()['parseFromString'](_0x302610,'text/xml');

}catch(_0x4604e1){
_0x1b312d=void 0x0;

}return _0x1b312d&&!_0x1b312d['getElementsByTagName']('parsererror')['length']||_0x16dfc6['error']('Invalid\x20XML:\x20'+_0x302610),_0x1b312d;

};
var _0xee7d54=/\[\]$/,_0x565103=/\r?\n/g,_0xa2235c=/^(?:submit|button|image|reset|file)$/i,_0x495779=/^(?:input|select|textarea|keygen)/i;
_0x16dfc6['param']=function(_0x266f8f,_0x54cfc5){
var _0x232dc9,_0x1bbb9e=[],_0x455f38=function(_0x3d7195,_0x2468f3){
var _0x5e4b9e=_0x16dfc6['isFunction'](_0x2468f3)?_0x2468f3():_0x2468f3;
_0x1bbb9e[_0x1bbb9e['length']]=encodeURIComponent(_0x3d7195)+'='+encodeURIComponent(null==_0x5e4b9e?'':_0x5e4b9e);

};
if(Array['isArray'](_0x266f8f)||_0x266f8f['jquery']&&!_0x16dfc6['isPlainObject'](_0x266f8f))_0x16dfc6['each'](_0x266f8f,function(){
_0x455f38(this['name'],this['value']);

});
else for(_0x232dc9 in _0x266f8f)_0x855068(_0x232dc9,_0x266f8f[_0x232dc9],_0x54cfc5,_0x455f38);
return _0x1bbb9e['join']('&');

};
_0x16dfc6['fn']['extend']({
'serialize':function(){
return _0x16dfc6['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x30641a=_0x16dfc6['prop'](this,'elements');
return _0x30641a?_0x16dfc6['makeArray'](_0x30641a):this;

})['filter'](function(){
var _0x35cd76=this['type'];
return this['name']&&!_0x16dfc6(this)['is'](':disabled')&&_0x495779['test'](this['nodeName'])&&!_0xa2235c['test'](_0x35cd76)&&(this['checked']||!_0x910599['test'](_0x35cd76));

})['map'](function(_0x496ba0,_0x1d5270){
var _0x1b0f24=_0x16dfc6(this)['val']();
return null==_0x1b0f24?null:Array['isArray'](_0x1b0f24)?_0x16dfc6['map'](_0x1b0f24,function(_0x2a43ea){
return{
'name':_0x1d5270['name'],'value':_0x2a43ea['replace'](_0x565103,'\x0d\x0a')
};

}):{
'name':_0x1d5270['name'],'value':_0x1b0f24['replace'](_0x565103,'\x0d\x0a')
};

})['get']();

}
});
var _0x4f763b=/%20/g,_0x6e9f7a=/#.*$/,_0x921bef=/([?&])_=[^&]*/,_0x24fe4c=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x38a93b=/^(?:GET|HEAD)$/,_0x587eff=/^\/\//,_0x545258={

},_0x507730={

},_0xf1b6de='*/'['concat']('*'),_0x159e08=_0x11256a['createElement']('a');
_0x159e08['href']=_0x1c4c4c['href'];
_0x16dfc6['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x1c4c4c['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x1c4c4c['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0xf1b6de,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x16dfc6['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x38e37e,_0x419698){
return _0x419698?_0xc3e431(_0xc3e431(_0x38e37e,_0x16dfc6['ajaxSettings']),_0x419698):_0xc3e431(_0x16dfc6['ajaxSettings'],_0x38e37e);

},'ajaxPrefilter':_0x1bd9cb(_0x545258),'ajaxTransport':_0x1bd9cb(_0x507730),'ajax':function(_0x369553,_0x3a1721){
function _0x2ef6d9(_0x1c2ed4,_0x2128b4,_0x40179e,_0x2ffeea){
var _0x450dbc,_0x437429,_0x26fd9d,_0x1474f3,_0x3acda=_0x2128b4;
if(!_0x554a17){
_0x554a17=!0x0;
_0x4096f3&&_0x55bedc['clearTimeout'](_0x4096f3);
_0x659d28=void 0x0;
_0x48ac64=_0x2ffeea||'';
_0x471c9e['readyState']=0x0<_0x1c2ed4?0x4:0x0;
_0x2ffeea=0xc8<=_0x1c2ed4&&0x12c>_0x1c2ed4||0x130===_0x1c2ed4;
if(_0x40179e){
_0x26fd9d=_0x993604;
for(var _0x22ca56=_0x471c9e,_0x38c310,_0x288516,_0x1432c5,_0x447941,_0x435215=_0x26fd9d['contents'],_0x4b9e17=_0x26fd9d['dataTypes'];
'*'===_0x4b9e17[0x0];
)_0x4b9e17['shift'](),void 0x0===_0x38c310&&(_0x38c310=_0x26fd9d['mimeType']||_0x22ca56['getResponseHeader']('Content-Type'));
if(_0x38c310)for(_0x288516 in _0x435215)if(_0x435215[_0x288516]&&_0x435215[_0x288516]['test'](_0x38c310)){
_0x4b9e17['unshift'](_0x288516);
break;

}if(_0x4b9e17[0x0]in _0x40179e)_0x1432c5=_0x4b9e17[0x0];
else{
for(_0x288516 in _0x40179e){
if(!_0x4b9e17[0x0]||_0x26fd9d['converters'][_0x288516+'\x20'+_0x4b9e17[0x0]]){
_0x1432c5=_0x288516;
break;

}_0x447941||(_0x447941=_0x288516);

}_0x1432c5=_0x1432c5||_0x447941;

}_0x26fd9d=_0x40179e=_0x1432c5?(_0x1432c5!==_0x4b9e17[0x0]&&_0x4b9e17['unshift'](_0x1432c5),_0x40179e[_0x1432c5]):void 0x0;

}var _0x49c531;
_0x1a2ac2:{
_0x40179e=_0x993604;
_0x38c310=_0x26fd9d;
_0x288516=_0x471c9e;
_0x1432c5=_0x2ffeea;
var _0x21ec6d,_0x1e7ba4,_0x406c53;
_0x26fd9d={

};
_0x22ca56=_0x40179e['dataTypes']['slice']();
if(_0x22ca56[0x1])for(_0x21ec6d in _0x40179e['converters'])_0x26fd9d[_0x21ec6d['toLowerCase']()]=_0x40179e['converters'][_0x21ec6d];
for(_0x447941=_0x22ca56['shift']();
_0x447941;
)if(_0x40179e['responseFields'][_0x447941]&&(_0x288516[_0x40179e['responseFields'][_0x447941]]=_0x38c310),!_0x406c53&&_0x1432c5&&_0x40179e['dataFilter']&&(_0x38c310=_0x40179e['dataFilter'](_0x38c310,_0x40179e['dataType'])),_0x406c53=_0x447941,_0x447941=_0x22ca56['shift']())if('*'===_0x447941)_0x447941=_0x406c53;
else if('*'!==_0x406c53&&_0x406c53!==_0x447941){
if(_0x21ec6d=_0x26fd9d[_0x406c53+'\x20'+_0x447941]||_0x26fd9d['*\x20'+_0x447941],!_0x21ec6d)for(_0x49c531 in _0x26fd9d)if(_0x1e7ba4=_0x49c531['split']('\x20'),_0x1e7ba4[0x1]===_0x447941&&(_0x21ec6d=_0x26fd9d[_0x406c53+'\x20'+_0x1e7ba4[0x0]]||_0x26fd9d['*\x20'+_0x1e7ba4[0x0]])){
!0x0===_0x21ec6d?_0x21ec6d=_0x26fd9d[_0x49c531]:!0x0!==_0x26fd9d[_0x49c531]&&(_0x447941=_0x1e7ba4[0x0],_0x22ca56['unshift'](_0x1e7ba4[0x1]));
break;

}if(!0x0!==_0x21ec6d)if(_0x21ec6d&&_0x40179e['throws'])_0x38c310=_0x21ec6d(_0x38c310);
else try{
_0x38c310=_0x21ec6d(_0x38c310);

}catch(_0x220d0d){
_0x49c531={
'state':'parsererror','error':_0x21ec6d?_0x220d0d:'No\x20conversion\x20from\x20'+_0x406c53+'\x20to\x20'+_0x447941
};
break _0x1a2ac2;

}
}_0x49c531={
'state':'success','data':_0x38c310
};

}_0x26fd9d=_0x49c531;
_0x2ffeea?(_0x993604['ifModified']&&(_0x1474f3=_0x471c9e['getResponseHeader']('Last-Modified'),_0x1474f3&&(_0x16dfc6['lastModified'][_0x1ee9f3]=_0x1474f3),_0x1474f3=_0x471c9e['getResponseHeader']('etag'),_0x1474f3&&(_0x16dfc6['etag'][_0x1ee9f3]=_0x1474f3)),0xcc===_0x1c2ed4||'HEAD'===_0x993604['type']?_0x3acda='nocontent':0x130===_0x1c2ed4?_0x3acda='notmodified':(_0x3acda=_0x26fd9d['state'],_0x450dbc=_0x26fd9d['data'],_0x437429=_0x26fd9d['error'],_0x2ffeea=!_0x437429)):(_0x437429=_0x3acda,!_0x1c2ed4&&_0x3acda||(_0x3acda='error',0x0>_0x1c2ed4&&(_0x1c2ed4=0x0)));
_0x471c9e['status']=_0x1c2ed4;
_0x471c9e['statusText']=(_0x2128b4||_0x3acda)+'';
_0x2ffeea?_0x19e361['resolveWith'](_0xce2123,[_0x450dbc,_0x3acda,_0x471c9e]):_0x19e361['rejectWith'](_0xce2123,[_0x471c9e,_0x3acda,_0x437429]);
_0x471c9e['statusCode'](_0x37b196);
_0x37b196=void 0x0;
_0x12db8d&&_0x4de67a['trigger'](_0x2ffeea?'ajaxSuccess':'ajaxError',[_0x471c9e,_0x993604,_0x2ffeea?_0x450dbc:_0x437429]);
_0x4f2aff['fireWith'](_0xce2123,[_0x471c9e,_0x3acda]);
_0x12db8d&&(_0x4de67a['trigger']('ajaxComplete',[_0x471c9e,_0x993604]),--_0x16dfc6['active']||_0x16dfc6['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x369553&&(_0x3a1721=_0x369553,_0x369553=void 0x0);
_0x3a1721=_0x3a1721||{

};
var _0x659d28,_0x1ee9f3,_0x48ac64,_0x4cc822,_0x4096f3,_0x440718,_0x554a17,_0x12db8d,_0x54920e,_0x286a9f,_0x993604=_0x16dfc6['ajaxSetup']({

},_0x3a1721),_0xce2123=_0x993604['context']||_0x993604,_0x4de67a=_0x993604['context']&&(_0xce2123['nodeType']||_0xce2123['jquery'])?_0x16dfc6(_0xce2123):_0x16dfc6['event'],_0x19e361=_0x16dfc6['Deferred'](),_0x4f2aff=_0x16dfc6['Callbacks']('once\x20memory'),_0x37b196=_0x993604['statusCode']||{

},_0x2de76c={

},_0x3c9157={

},_0x4d4e0a='canceled',_0x471c9e={
'readyState':0x0,'getResponseHeader':function(_0x215845){
var _0x29788a;
if(_0x554a17){
if(!_0x4cc822)for(_0x4cc822={

};
_0x29788a=_0x24fe4c['exec'](_0x48ac64);
)_0x4cc822[_0x29788a[0x1]['toLowerCase']()]=_0x29788a[0x2];
_0x29788a=_0x4cc822[_0x215845['toLowerCase']()];

}return null==_0x29788a?null:_0x29788a;

},'getAllResponseHeaders':function(){
return _0x554a17?_0x48ac64:null;

},'setRequestHeader':function(_0x3c05ac,_0x44cb3d){
return null==_0x554a17&&(_0x3c05ac=_0x3c9157[_0x3c05ac['toLowerCase']()]=_0x3c9157[_0x3c05ac['toLowerCase']()]||_0x3c05ac,_0x2de76c[_0x3c05ac]=_0x44cb3d),this;

},'overrideMimeType':function(_0x50f538){
return null==_0x554a17&&(_0x993604['mimeType']=_0x50f538),this;

},'statusCode':function(_0x3082d4){
var _0x5c2f95;
if(_0x3082d4)if(_0x554a17)_0x471c9e['always'](_0x3082d4[_0x471c9e['status']]);
else for(_0x5c2f95 in _0x3082d4)_0x37b196[_0x5c2f95]=[_0x37b196[_0x5c2f95],_0x3082d4[_0x5c2f95]];
return this;

},'abort':function(_0x2017b3){
_0x2017b3=_0x2017b3||_0x4d4e0a;
return _0x659d28&&_0x659d28['abort'](_0x2017b3),_0x2ef6d9(0x0,_0x2017b3),this;

}
};
if(_0x19e361['promise'](_0x471c9e),_0x993604['url']=((_0x369553||_0x993604['url']||_0x1c4c4c['href'])+'')['replace'](_0x587eff,_0x1c4c4c['protocol']+'//'),_0x993604['type']=_0x3a1721['method']||_0x3a1721['type']||_0x993604['method']||_0x993604['type'],_0x993604['dataTypes']=(_0x993604['dataType']||'*')['toLowerCase']()['match'](_0x4bad65)||[''],null==_0x993604['crossDomain']){
_0x440718=_0x11256a['createElement']('a');
try{
_0x440718['href']=_0x993604['url'],_0x440718['href']=_0x440718['href'],_0x993604['crossDomain']=_0x159e08['protocol']+'//'+_0x159e08['host']!=_0x440718['protocol']+'//'+_0x440718['host'];

}catch(_0x5ba7cc){
_0x993604['crossDomain']=!0x0;

}
}if(_0x993604['data']&&_0x993604['processData']&&'string'!=typeof _0x993604['data']&&(_0x993604['data']=_0x16dfc6['param'](_0x993604['data'],_0x993604['traditional'])),_0x278a07(_0x545258,_0x993604,_0x3a1721,_0x471c9e),_0x554a17)return _0x471c9e;
(_0x12db8d=_0x16dfc6['event']&&_0x993604['global'])&&0x0===_0x16dfc6['active']++&&_0x16dfc6['event']['trigger']('ajaxStart');
_0x993604['type']=_0x993604['type']['toUpperCase']();
_0x993604['hasContent']=!_0x38a93b['test'](_0x993604['type']);
_0x1ee9f3=_0x993604['url']['replace'](_0x6e9f7a,'');
_0x993604['hasContent']?_0x993604['data']&&_0x993604['processData']&&0x0===(_0x993604['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x993604['data']=_0x993604['data']['replace'](_0x4f763b,'+')):(_0x286a9f=_0x993604['url']['slice'](_0x1ee9f3['length']),_0x993604['data']&&(_0x1ee9f3+=(_0x3d881d['test'](_0x1ee9f3)?'&':'?')+_0x993604['data'],delete _0x993604['data']),!0x1===_0x993604['cache']&&(_0x1ee9f3=_0x1ee9f3['replace'](_0x921bef,'$1'),_0x286a9f=(_0x3d881d['test'](_0x1ee9f3)?'&':'?')+'_='+_0x314b74++ +_0x286a9f),_0x993604['url']=_0x1ee9f3+_0x286a9f);
_0x993604['ifModified']&&(_0x16dfc6['lastModified'][_0x1ee9f3]&&_0x471c9e['setRequestHeader']('If-Modified-Since',_0x16dfc6['lastModified'][_0x1ee9f3]),_0x16dfc6['etag'][_0x1ee9f3]&&_0x471c9e['setRequestHeader']('If-None-Match',_0x16dfc6['etag'][_0x1ee9f3]));
(_0x993604['data']&&_0x993604['hasContent']&&!0x1!==_0x993604['contentType']||_0x3a1721['contentType'])&&_0x471c9e['setRequestHeader']('Content-Type',_0x993604['contentType']);
_0x471c9e['setRequestHeader']('Accept',_0x993604['dataTypes'][0x0]&&_0x993604['accepts'][_0x993604['dataTypes'][0x0]]?_0x993604['accepts'][_0x993604['dataTypes'][0x0]]+('*'!==_0x993604['dataTypes'][0x0]?',\x20'+_0xf1b6de+';
\x20q=0.01':''):_0x993604['accepts']['*']);
for(_0x54920e in _0x993604['headers'])_0x471c9e['setRequestHeader'](_0x54920e,_0x993604['headers'][_0x54920e]);
if(_0x993604['beforeSend']&&(!0x1===_0x993604['beforeSend']['call'](_0xce2123,_0x471c9e,_0x993604)||_0x554a17))return _0x471c9e['abort']();
if(_0x4d4e0a='abort',_0x4f2aff['add'](_0x993604['complete']),_0x471c9e['done'](_0x993604['success']),_0x471c9e['fail'](_0x993604['error']),_0x659d28=_0x278a07(_0x507730,_0x993604,_0x3a1721,_0x471c9e)){
if(_0x471c9e['readyState']=0x1,_0x12db8d&&_0x4de67a['trigger']('ajaxSend',[_0x471c9e,_0x993604]),_0x554a17)return _0x471c9e;
_0x993604['async']&&0x0<_0x993604['timeout']&&(_0x4096f3=_0x55bedc['setTimeout'](function(){
_0x471c9e['abort']('timeout');

},_0x993604['timeout']));
try{
_0x554a17=!0x1,_0x659d28['send'](_0x2de76c,_0x2ef6d9);

}catch(_0x10d2d2){
if(_0x554a17)throw _0x10d2d2;
_0x2ef6d9(-0x1,_0x10d2d2);

}
}else _0x2ef6d9(-0x1,'No\x20Transport');
return _0x471c9e;

},'getJSON':function(_0x462400,_0x4b7939,_0x3890d7){
return _0x16dfc6['get'](_0x462400,_0x4b7939,_0x3890d7,'json');

},'getScript':function(_0x527ec2,_0x43e172){
return _0x16dfc6['get'](_0x527ec2,void 0x0,_0x43e172,'script');

}
});
_0x16dfc6['each'](['get','post'],function(_0xfac58,_0x48c491){
_0x16dfc6[_0x48c491]=function(_0x243b71,_0x10a3be,_0xecedda,_0x3929e2){
return _0x16dfc6['isFunction'](_0x10a3be)&&(_0x3929e2=_0x3929e2||_0xecedda,_0xecedda=_0x10a3be,_0x10a3be=void 0x0),_0x16dfc6['ajax'](_0x16dfc6['extend']({
'url':_0x243b71,'type':_0x48c491,'dataType':_0x3929e2,'data':_0x10a3be,'success':_0xecedda
},_0x16dfc6['isPlainObject'](_0x243b71)&&_0x243b71));

};

});
_0x16dfc6['_evalUrl']=function(_0x2e01f6){
return _0x16dfc6['ajax']({
'url':_0x2e01f6,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x16dfc6['fn']['extend']({
'wrapAll':function(_0x9dceeb){
var _0x40f76;
return this[0x0]&&(_0x16dfc6['isFunction'](_0x9dceeb)&&(_0x9dceeb=_0x9dceeb['call'](this[0x0])),_0x40f76=_0x16dfc6(_0x9dceeb,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x40f76['insertBefore'](this[0x0]),_0x40f76['map'](function(){
for(var _0x4d1b7b=this;
_0x4d1b7b['firstElementChild'];
)_0x4d1b7b=_0x4d1b7b['firstElementChild'];
return _0x4d1b7b;

})['append'](this)),this;

},'wrapInner':function(_0x4910a0){
return _0x16dfc6['isFunction'](_0x4910a0)?this['each'](function(_0xe08541){
_0x16dfc6(this)['wrapInner'](_0x4910a0['call'](this,_0xe08541));

}):this['each'](function(){
var _0x4f1d3e=_0x16dfc6(this),_0x54dabd=_0x4f1d3e['contents']();
_0x54dabd['length']?_0x54dabd['wrapAll'](_0x4910a0):_0x4f1d3e['append'](_0x4910a0);

});

},'wrap':function(_0x5d6940){
var _0xa33317=_0x16dfc6['isFunction'](_0x5d6940);
return this['each'](function(_0x48cfda){
_0x16dfc6(this)['wrapAll'](_0xa33317?_0x5d6940['call'](this,_0x48cfda):_0x5d6940);

});

},'unwrap':function(_0x26e8fd){
return this['parent'](_0x26e8fd)['not']('body')['each'](function(){
_0x16dfc6(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x16dfc6['expr']['pseudos']['hidden']=function(_0x4e9c09){
return!_0x16dfc6['expr']['pseudos']['visible'](_0x4e9c09);

};
_0x16dfc6['expr']['pseudos']['visible']=function(_0x2bd4a2){
return!(!_0x2bd4a2['offsetWidth']&&!_0x2bd4a2['offsetHeight']&&!_0x2bd4a2['getClientRects']()['length']);

};
_0x16dfc6['ajaxSettings']['xhr']=function(){
try{
return new _0x55bedc['XMLHttpRequest']();

}catch(_0x5723d8){

}
};
var _0x4e29fd={
'0':0xc8,1223:0xcc
},_0x34bbdf=_0x16dfc6['ajaxSettings']['xhr']();
_0x189b3b['cors']=!!_0x34bbdf&&'withCredentials'in _0x34bbdf;
_0x189b3b['ajax']=_0x34bbdf=!!_0x34bbdf;
_0x16dfc6['ajaxTransport'](function(_0x26d6ba){
var _0x295c59,_0x401303;
if(_0x189b3b['cors']||_0x34bbdf&&!_0x26d6ba['crossDomain'])return{
'send':function(_0x575791,_0x5c30a4){
var _0x87bcf1,_0x38c07c=_0x26d6ba['xhr']();
if(_0x38c07c['open'](_0x26d6ba['type'],_0x26d6ba['url'],_0x26d6ba['async'],_0x26d6ba['username'],_0x26d6ba['password']),_0x26d6ba['xhrFields'])for(_0x87bcf1 in _0x26d6ba['xhrFields'])_0x38c07c[_0x87bcf1]=_0x26d6ba['xhrFields'][_0x87bcf1];
_0x26d6ba['mimeType']&&_0x38c07c['overrideMimeType']&&_0x38c07c['overrideMimeType'](_0x26d6ba['mimeType']);
_0x26d6ba['crossDomain']||_0x575791['X-Requested-With']||(_0x575791['X-Requested-With']='XMLHttpRequest');
for(_0x87bcf1 in _0x575791)_0x38c07c['setRequestHeader'](_0x87bcf1,_0x575791[_0x87bcf1]);
_0x295c59=function(_0x6d3586){
return function(){
_0x295c59&&(_0x295c59=_0x401303=_0x38c07c['onload']=_0x38c07c['onerror']=_0x38c07c['onabort']=_0x38c07c['onreadystatechange']=null,'abort'===_0x6d3586?_0x38c07c['abort']():'error'===_0x6d3586?'number'!=typeof _0x38c07c['status']?_0x5c30a4(0x0,'error'):_0x5c30a4(_0x38c07c['status'],_0x38c07c['statusText']):_0x5c30a4(_0x4e29fd[_0x38c07c['status']]||_0x38c07c['status'],_0x38c07c['statusText'],'text'!==(_0x38c07c['responseType']||'text')||'string'!=typeof _0x38c07c['responseText']?{
'binary':_0x38c07c['response']
}:{
'text':_0x38c07c['responseText']
},_0x38c07c['getAllResponseHeaders']()));

};

};
_0x38c07c['onload']=_0x295c59();
_0x401303=_0x38c07c['onerror']=_0x295c59('error');
void 0x0!==_0x38c07c['onabort']?_0x38c07c['onabort']=_0x401303:_0x38c07c['onreadystatechange']=function(){
0x4===_0x38c07c['readyState']&&_0x55bedc['setTimeout'](function(){
_0x295c59&&_0x401303();

});

};
_0x295c59=_0x295c59('abort');
try{
_0x38c07c['send'](_0x26d6ba['hasContent']&&_0x26d6ba['data']||null);

}catch(_0x11c4ee){
if(_0x295c59)throw _0x11c4ee;

}
},'abort':function(){
_0x295c59&&_0x295c59();

}
};

});
_0x16dfc6['ajaxPrefilter'](function(_0x30b126){
_0x30b126['crossDomain']&&(_0x30b126['contents']['script']=!0x1);

});
_0x16dfc6['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x396ac8){
return _0x16dfc6['globalEval'](_0x396ac8),_0x396ac8;

}
}
});
_0x16dfc6['ajaxPrefilter']('script',function(_0x209540){
void 0x0===_0x209540['cache']&&(_0x209540['cache']=!0x1);
_0x209540['crossDomain']&&(_0x209540['type']='GET');

});
_0x16dfc6['ajaxTransport']('script',function(_0x39006f){
if(_0x39006f['crossDomain']){
var _0x1d5fa0,_0x2a6f9f;
return{
'send':function(_0x2ccf6e,_0x1769ca){
_0x1d5fa0=_0x16dfc6('<script>')['prop']({
'charset':_0x39006f['scriptCharset'],'src':_0x39006f['url']
})['on']('load\x20error',_0x2a6f9f=function(_0x287c72){
_0x1d5fa0['remove']();
_0x2a6f9f=null;
_0x287c72&&_0x1769ca('error'===_0x287c72['type']?0x194:0xc8,_0x287c72['type']);

});
_0x11256a['head']['appendChild'](_0x1d5fa0[0x0]);

},'abort':function(){
_0x2a6f9f&&_0x2a6f9f();

}
};

}
});
var _0x261bc1=[],_0x6f1f54=/(=)\?(?=&|$)|\?\?/;
_0x16dfc6['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0xc07870=_0x261bc1['pop']()||_0x16dfc6['expando']+'_'+_0x314b74++;
return this[_0xc07870]=!0x0,_0xc07870;

}
});
_0x16dfc6['ajaxPrefilter']('json\x20jsonp',function(_0x67fce8,_0x3af87e,_0x1ea22e){
var _0x186338,_0x3e3733,_0x354458,_0x54d4b8=!0x1!==_0x67fce8['jsonp']&&(_0x6f1f54['test'](_0x67fce8['url'])?'url':'string'==typeof _0x67fce8['data']&&0x0===(_0x67fce8['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x6f1f54['test'](_0x67fce8['data'])&&'data');
if(_0x54d4b8||'jsonp'===_0x67fce8['dataTypes'][0x0])return _0x186338=_0x67fce8['jsonpCallback']=_0x16dfc6['isFunction'](_0x67fce8['jsonpCallback'])?_0x67fce8['jsonpCallback']():_0x67fce8['jsonpCallback'],_0x54d4b8?_0x67fce8[_0x54d4b8]=_0x67fce8[_0x54d4b8]['replace'](_0x6f1f54,'$1'+_0x186338):!0x1!==_0x67fce8['jsonp']&&(_0x67fce8['url']+=(_0x3d881d['test'](_0x67fce8['url'])?'&':'?')+_0x67fce8['jsonp']+'='+_0x186338),_0x67fce8['converters']['script\x20json']=function(){
return _0x354458||_0x16dfc6['error'](_0x186338+'\x20was\x20not\x20called'),_0x354458[0x0];

},_0x67fce8['dataTypes'][0x0]='json',_0x3e3733=_0x55bedc[_0x186338],_0x55bedc[_0x186338]=function(){
_0x354458=arguments;

},_0x1ea22e['always'](function(){
void 0x0===_0x3e3733?_0x16dfc6(_0x55bedc)['removeProp'](_0x186338):_0x55bedc[_0x186338]=_0x3e3733;
_0x67fce8[_0x186338]&&(_0x67fce8['jsonpCallback']=_0x3af87e['jsonpCallback'],_0x261bc1['push'](_0x186338));
_0x354458&&_0x16dfc6['isFunction'](_0x3e3733)&&_0x3e3733(_0x354458[0x0]);
_0x354458=_0x3e3733=void 0x0;

}),'script';

});
var _0x2edefc=_0x189b3b,_0x3647b4,_0x10edc1=_0x11256a['implementation']['createHTMLDocument']('')['body'];
_0x3647b4=(_0x10edc1['innerHTML']='<form></form><form></form>',0x2===_0x10edc1['childNodes']['length']);
_0x2edefc['createHTMLDocument']=_0x3647b4;
_0x16dfc6['parseHTML']=function(_0x6bfc3e,_0x38aa21,_0x19c76e){
if('string'!=typeof _0x6bfc3e)return[];
'boolean'==typeof _0x38aa21&&(_0x19c76e=_0x38aa21,_0x38aa21=!0x1);
var _0x421bc2,_0x4f6a68,_0x3967ec;
return _0x38aa21||(_0x189b3b['createHTMLDocument']?(_0x38aa21=_0x11256a['implementation']['createHTMLDocument'](''),_0x421bc2=_0x38aa21['createElement']('base'),_0x421bc2['href']=_0x11256a['location']['href'],_0x38aa21['head']['appendChild'](_0x421bc2)):_0x38aa21=_0x11256a),_0x4f6a68=_0x2b6038['exec'](_0x6bfc3e),_0x3967ec=!_0x19c76e&&[],_0x4f6a68?[_0x38aa21['createElement'](_0x4f6a68[0x1])]:(_0x4f6a68=_0x244996([_0x6bfc3e],_0x38aa21,_0x3967ec),_0x3967ec&&_0x3967ec['length']&&_0x16dfc6(_0x3967ec)['remove'](),_0x16dfc6['merge']([],_0x4f6a68['childNodes']));

};
_0x16dfc6['fn']['load']=function(_0x1092d6,_0x15f6d5,_0xeff4a7){
var _0x5c1026,_0x2ef671,_0x5b7c5a,_0x225a3a=this,_0x532955=_0x1092d6['indexOf']('\x20');
return-0x1<_0x532955&&(_0x5c1026=_0x52a1e6(_0x1092d6['slice'](_0x532955)),_0x1092d6=_0x1092d6['slice'](0x0,_0x532955)),_0x16dfc6['isFunction'](_0x15f6d5)?(_0xeff4a7=_0x15f6d5,_0x15f6d5=void 0x0):_0x15f6d5&&'object'==typeof _0x15f6d5&&(_0x2ef671='POST'),0x0<_0x225a3a['length']&&_0x16dfc6['ajax']({
'url':_0x1092d6,'type':_0x2ef671||'GET','dataType':'html','data':_0x15f6d5
})['done'](function(_0x5dc8a6){
_0x5b7c5a=arguments;
_0x225a3a['html'](_0x5c1026?_0x16dfc6('<div>')['append'](_0x16dfc6['parseHTML'](_0x5dc8a6))['find'](_0x5c1026):_0x5dc8a6);

})['always'](_0xeff4a7&&function(_0x3d311e,_0x5c6b88){
_0x225a3a['each'](function(){
_0xeff4a7['apply'](this,_0x5b7c5a||[_0x3d311e['responseText'],_0x5c6b88,_0x3d311e]);

});

}),this;

};
_0x16dfc6['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x1acfec,_0x59ee05){
_0x16dfc6['fn'][_0x59ee05]=function(_0x467529){
return this['on'](_0x59ee05,_0x467529);

};

});
_0x16dfc6['expr']['pseudos']['animated']=function(_0x222fae){
return _0x16dfc6['grep'](_0x16dfc6['timers'],function(_0x551f1b){
return _0x222fae===_0x551f1b['elem'];

})['length'];

};
_0x16dfc6['offset']={
'setOffset':function(_0x286b71,_0xf091e6,_0x283508){
var _0x527031,_0x11808c,_0x54677c,_0x3292fc,_0x5625b1,_0x1f827a,_0x97b0f4=_0x16dfc6['css'](_0x286b71,'position'),_0x4a05bb=_0x16dfc6(_0x286b71),_0x4ba823={

};
'static'===_0x97b0f4&&(_0x286b71['style']['position']='relative');
_0x5625b1=_0x4a05bb['offset']();
_0x54677c=_0x16dfc6['css'](_0x286b71,'top');
_0x1f827a=_0x16dfc6['css'](_0x286b71,'left');
('absolute'===_0x97b0f4||'fixed'===_0x97b0f4)&&-0x1<(_0x54677c+_0x1f827a)['indexOf']('auto')?(_0x527031=_0x4a05bb['position'](),_0x3292fc=_0x527031['top'],_0x11808c=_0x527031['left']):(_0x3292fc=parseFloat(_0x54677c)||0x0,_0x11808c=parseFloat(_0x1f827a)||0x0);
_0x16dfc6['isFunction'](_0xf091e6)&&(_0xf091e6=_0xf091e6['call'](_0x286b71,_0x283508,_0x16dfc6['extend']({

},_0x5625b1)));
null!=_0xf091e6['top']&&(_0x4ba823['top']=_0xf091e6['top']-_0x5625b1['top']+_0x3292fc);
null!=_0xf091e6['left']&&(_0x4ba823['left']=_0xf091e6['left']-_0x5625b1['left']+_0x11808c);
'using'in _0xf091e6?_0xf091e6['using']['call'](_0x286b71,_0x4ba823):_0x4a05bb['css'](_0x4ba823);

}
};
_0x16dfc6['fn']['extend']({
'offset':function(_0x1d2ff1){
if(arguments['length'])return void 0x0===_0x1d2ff1?this:this['each'](function(_0x1f50ac){
_0x16dfc6['offset']['setOffset'](this,_0x1d2ff1,_0x1f50ac);

});
var _0x124562,_0x1afe4b,_0x5e0a45,_0x1831a3,_0x22bfd6=this[0x0];
if(_0x22bfd6)return _0x22bfd6['getClientRects']()['length']?(_0x5e0a45=_0x22bfd6['getBoundingClientRect'](),_0x124562=_0x22bfd6['ownerDocument'],_0x1afe4b=_0x124562['documentElement'],_0x1831a3=_0x124562['defaultView'],{
'top':_0x5e0a45['top']+_0x1831a3['pageYOffset']-_0x1afe4b['clientTop'],'left':_0x5e0a45['left']+_0x1831a3['pageXOffset']-_0x1afe4b['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x13e2b1,_0x42a3a2,_0xd5f709=this[0x0],_0x1e2535={
'top':0x0,'left':0x0
};
return'fixed'===_0x16dfc6['css'](_0xd5f709,'position')?_0x42a3a2=_0xd5f709['getBoundingClientRect']():(_0x13e2b1=this['offsetParent'](),_0x42a3a2=this['offset'](),_0x133102(_0x13e2b1[0x0],'html')||(_0x1e2535=_0x13e2b1['offset']()),_0x1e2535={
'top':_0x1e2535['top']+_0x16dfc6['css'](_0x13e2b1[0x0],'borderTopWidth',!0x0),'left':_0x1e2535['left']+_0x16dfc6['css'](_0x13e2b1[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x42a3a2['top']-_0x1e2535['top']-_0x16dfc6['css'](_0xd5f709,'marginTop',!0x0),'left':_0x42a3a2['left']-_0x1e2535['left']-_0x16dfc6['css'](_0xd5f709,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x3873c7=this['offsetParent'];
_0x3873c7&&'static'===_0x16dfc6['css'](_0x3873c7,'position');
)_0x3873c7=_0x3873c7['offsetParent'];
return _0x3873c7||_0x35b1f2;

});

}
});
_0x16dfc6['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x23ce13,_0x1de656){
var _0x52d4b6='pageYOffset'===_0x1de656;
_0x16dfc6['fn'][_0x23ce13]=function(_0x5aae17){
return _0x44ddd7(this,function(_0x1d379b,_0x2d10c6,_0x482f3a){
var _0x2c9693;
return _0x16dfc6['isWindow'](_0x1d379b)?_0x2c9693=_0x1d379b:0x9===_0x1d379b['nodeType']&&(_0x2c9693=_0x1d379b['defaultView']),void 0x0===_0x482f3a?_0x2c9693?_0x2c9693[_0x1de656]:_0x1d379b[_0x2d10c6]:void(_0x2c9693?_0x2c9693['scrollTo'](_0x52d4b6?_0x2c9693['pageXOffset']:_0x482f3a,_0x52d4b6?_0x482f3a:_0x2c9693['pageYOffset']):_0x1d379b[_0x2d10c6]=_0x482f3a);

},_0x23ce13,_0x5aae17,arguments['length']);

};

});
_0x16dfc6['each'](['top','left'],function(_0x2efbc2,_0x9a6bd){
_0x16dfc6['cssHooks'][_0x9a6bd]=_0x4b9e7d(_0x189b3b['pixelPosition'],function(_0x3ba900,_0x3693c0){
if(_0x3693c0)return _0x3693c0=_0xe3632(_0x3ba900,_0x9a6bd),_0x4c3ac9['test'](_0x3693c0)?_0x16dfc6(_0x3ba900)['position']()[_0x9a6bd]+'px':_0x3693c0;

});

});
_0x16dfc6['each']({
'Height':'height','Width':'width'
},function(_0x27ab3c,_0x1bb05d){
_0x16dfc6['each']({
'padding':'inner'+_0x27ab3c,'content':_0x1bb05d,'':'outer'+_0x27ab3c
},function(_0x3283c6,_0x1f0eae){
_0x16dfc6['fn'][_0x1f0eae]=function(_0x6a206c,_0x8cdae2){
var _0x14fe9a=arguments['length']&&(_0x3283c6||'boolean'!=typeof _0x6a206c),_0x3298d9=_0x3283c6||(!0x0===_0x6a206c||!0x0===_0x8cdae2?'margin':'border');
return _0x44ddd7(this,function(_0x133628,_0x18e18c,_0x3973f8){
var _0x1558e2;
return _0x16dfc6['isWindow'](_0x133628)?0x0===_0x1f0eae['indexOf']('outer')?_0x133628['inner'+_0x27ab3c]:_0x133628['document']['documentElement']['client'+_0x27ab3c]:0x9===_0x133628['nodeType']?(_0x1558e2=_0x133628['documentElement'],Math['max'](_0x133628['body']['scroll'+_0x27ab3c],_0x1558e2['scroll'+_0x27ab3c],_0x133628['body']['offset'+_0x27ab3c],_0x1558e2['offset'+_0x27ab3c],_0x1558e2['client'+_0x27ab3c])):void 0x0===_0x3973f8?_0x16dfc6['css'](_0x133628,_0x18e18c,_0x3298d9):_0x16dfc6['style'](_0x133628,_0x18e18c,_0x3973f8,_0x3298d9);

},_0x1bb05d,_0x14fe9a?_0x6a206c:void 0x0,_0x14fe9a);

};

});

});
_0x16dfc6['fn']['extend']({
'bind':function(_0x4c79f2,_0x82f44a,_0x20d234){
return this['on'](_0x4c79f2,null,_0x82f44a,_0x20d234);

},'unbind':function(_0x3dbb55,_0x18f0cf){
return this['off'](_0x3dbb55,null,_0x18f0cf);

},'delegate':function(_0x2aaafa,_0x38edd5,_0x4c5e8a,_0x162727){
return this['on'](_0x38edd5,_0x2aaafa,_0x4c5e8a,_0x162727);

},'undelegate':function(_0x29d80d,_0xcd771d,_0x19f88c){
return 0x1===arguments['length']?this['off'](_0x29d80d,'**'):this['off'](_0xcd771d,_0x29d80d||'**',_0x19f88c);

}
});
_0x16dfc6['holdReady']=function(_0x15f877){
_0x15f877?_0x16dfc6['readyWait']++:_0x16dfc6['ready'](!0x0);

};
_0x16dfc6['isArray']=Array['isArray'];
_0x16dfc6['parseJSON']=JSON['parse'];
_0x16dfc6['nodeName']=_0x133102;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x16dfc6;

});
var _0x4a868a=_0x55bedc['jQuery'],_0x316228=_0x55bedc['$'];
return _0x16dfc6['noConflict']=function(_0x535f62){
return _0x55bedc['$']===_0x16dfc6&&(_0x55bedc['$']=_0x316228),_0x535f62&&_0x55bedc['jQuery']===_0x16dfc6&&(_0x55bedc['jQuery']=_0x4a868a),_0x16dfc6;

},_0x33ddd2||(_0x55bedc['jQuery']=_0x55bedc['$']=_0x16dfc6),_0x16dfc6;

});
function getInternetExplorerVersion(){
var _0x436b07=function(){
var _0x446492=!![];
return function(_0x248439,_0x5b5a60){
var _0x1bd9fa=_0x446492?function(){
if(_0x5b5a60){
var _0x31e3e0=_0x5b5a60['apply'](_0x248439,arguments);
_0x5b5a60=null;
return _0x31e3e0;

}
}:function(){

};
_0x446492=![];
return _0x1bd9fa;

};

}();
var _0x412b85=_0x436b07(this,function(){
var _0x5d9c63=function(){

};
var _0xa4dd06;
try{
var _0x482ea9=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0xa4dd06=_0x482ea9();

}catch(_0x1d3ff9){
_0xa4dd06=window;

}if(!_0xa4dd06['console']){
_0xa4dd06['console']=function(_0x485e15){
var _0x298073={

};
_0x298073['log']=_0x485e15;
_0x298073['warn']=_0x485e15;
_0x298073['debug']=_0x485e15;
_0x298073['info']=_0x485e15;
_0x298073['error']=_0x485e15;
_0x298073['exception']=_0x485e15;
_0x298073['table']=_0x485e15;
_0x298073['trace']=_0x485e15;
return _0x298073;

}(_0x5d9c63);

}else{
_0xa4dd06['console']['log']=_0x5d9c63;
_0xa4dd06['console']['warn']=_0x5d9c63;
_0xa4dd06['console']['debug']=_0x5d9c63;
_0xa4dd06['console']['info']=_0x5d9c63;
_0xa4dd06['console']['error']=_0x5d9c63;
_0xa4dd06['console']['exception']=_0x5d9c63;
_0xa4dd06['console']['table']=_0x5d9c63;
_0xa4dd06['console']['trace']=_0x5d9c63;

}
});
_0x412b85();
var _0x250613=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x250613=parseFloat(RegExp['$1']));
return _0x250613;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x5a4b4a){
for(var _0x29a282=window['location']['search']['substring'](0x1)['split']('&'),_0x14f962=0x0;
_0x14f962<_0x29a282['length'];
_0x14f962++){
var _0x21cb1a=_0x29a282[_0x14f962]['split']('=');
if(decodeURIComponent(_0x21cb1a[0x0])==_0x5a4b4a)return decodeURIComponent(_0x21cb1a[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x3f52c2,_0x31b527){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x31b527||null;
this['settings']={

};
for(var _0x223f91 in this['defaults'])this['settings'][_0x223f91]=this['defaults'][_0x223f91];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x3f52c2))for(var _0x339a70 in _0x3f52c2)this['settings'][_0x339a70]=_0x3f52c2[_0x339a70];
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
var _0x4ecf54=this,_0x56ed0c=this['settings'],_0x273a2a={

},_0x500533;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x273a2a=jukebox['Manager']['features']);
if(!0x0===_0x273a2a['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x25290e=function(_0x4735d0){
_0x4ecf54['__addToManager'](_0x4735d0);

};
this['context']['addEventListener']('canplaythrough',_0x25290e,!0x0);
window['setTimeout'](function(){
_0x4ecf54['context']['removeEventListener']('canplaythrough',_0x25290e,!0x0);
_0x25290e('timeout');

},_0x56ed0c['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x500533 in this['HTML5API'])this[_0x500533]=this['HTML5API'][_0x500533];
0x1<_0x273a2a['channels']?!0x0===_0x56ed0c['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x56ed0c['spritemap'][_0x56ed0c['autoplay']]&&this['play'](_0x56ed0c['autoplay']):0x1===_0x273a2a['channels']&&void 0x0!==_0x56ed0c['spritemap'][_0x56ed0c['autoplay']]&&(this['backgroundMusic']=_0x56ed0c['spritemap'][_0x56ed0c['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x56ed0c['autoplay']));
0x1==_0x273a2a['channels']&&!0x0!==_0x56ed0c['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x4ecf54['isPlaying']&&(_0x4ecf54['pause'](),_0x4ecf54['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x4ecf54['__wasAutoPaused']&&(_0x4ecf54['resume'](),delete _0x4ecf54['_wasAutoPaused']);

}));

}else if(!0x0===_0x273a2a['flashaudio']){
for(_0x500533 in this['FLASHAPI'])this[_0x500533]=this['FLASHAPI'][_0x500533];
_0x273a2a=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x56ed0c['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x273a2a);
!0x0===_0x56ed0c['autoplay']?this['play'](0x0):_0x56ed0c['spritemap'][_0x56ed0c['autoplay']]&&this['play'](_0x56ed0c['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x142c90){
var _0x481249,_0x2c662d=this['settings']['flashMediaElement'],_0x5e6d0c,_0x26b58f={
'flashvars':_0x142c90['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x481249=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x481249);
var _0x2ff299=document['createElement']('object');
_0x2ff299['id']='jukebox-flashstream-'+this['id'];
_0x2ff299['setAttribute']('type','application/x-shockwave-flash');
_0x2ff299['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x2ff299['setAttribute']('width','0');
_0x2ff299['setAttribute']('height','0');
_0x26b58f['movie']=_0x2c662d+'?x='+(Date['now']?Date['now']():+new Date());
_0x26b58f['flashvars']=_0x142c90['join']('&amp;
');
for(_0x5e6d0c in _0x26b58f)_0x142c90=document['createElement']('param'),_0x142c90['setAttribute']('name',_0x5e6d0c),_0x142c90['setAttribute']('value',_0x26b58f[_0x5e6d0c]),_0x2ff299['appendChild'](_0x142c90);
_0x481249['outerHTML']=_0x2ff299['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x481249=document['createElement']('embed');
_0x481249['id']='jukebox-flashstream-'+this['id'];
_0x481249['setAttribute']('type','application/x-shockwave-flash');
_0x481249['setAttribute']('width','100');
_0x481249['setAttribute']('height','100');
_0x26b58f['play']=!0x1;
_0x26b58f['loop']=!0x1;
_0x26b58f['src']=_0x2c662d+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x5e6d0c in _0x26b58f)_0x481249['setAttribute'](_0x5e6d0c,_0x26b58f[_0x5e6d0c]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x481249);
this['context']=_0x481249;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x5a79b1=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x5a79b1,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x5a79b1-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x5601ac,_0x218757){
if(null!==this['isPlaying']&&!0x0!==_0x218757)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x5601ac,this['id']);
else{
var _0x26c07f=this['settings']['spritemap'],_0x16d3b9;
if(void 0x0!==_0x26c07f[_0x5601ac])_0x16d3b9=_0x26c07f[_0x5601ac]['start'];
else if('number'===typeof _0x5601ac){
_0x16d3b9=_0x5601ac;
for(var _0x34d62a in _0x26c07f)if(_0x16d3b9>=_0x26c07f[_0x34d62a]['start']&&_0x16d3b9<=_0x26c07f[_0x34d62a]['end']){
_0x5601ac=_0x34d62a;
break;

}
}void 0x0!==_0x16d3b9&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x26c07f[_0x5601ac])&&(this['isPlaying']=this['settings']['spritemap'][_0x5601ac],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x16d3b9));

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

},'resume':function(_0x4a3b11){
_0x4a3b11='number'===typeof _0x4a3b11?_0x4a3b11:this['__lastPosition'];
if(null!==_0x4a3b11)return this['play'](_0x4a3b11),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x3b7c1d){
this['context']['volume']=_0x3b7c1d;
return 0.0001>Math['abs'](this['context']['volume']-_0x3b7c1d)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x331f08){
try{
return this['context']['currentTime']=_0x331f08,!0x0;

}catch(_0x2ad97e){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x2c946e){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x2c946e),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x2c785e){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x2c785e):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x949484){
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
for(var _0x20b582 in this['defaults'])this['settings'][_0x20b582]=this['defaults'][_0x20b582];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x949484))for(var _0x2f6202 in _0x949484)this['settings'][_0x2f6202]=_0x949484[_0x2f6202];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x23c53b=window['Audio']&&new Audio();
if(_0x23c53b&&_0x23c53b['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x1f3320=[{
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
}],_0x4d2b32,_0x4a116c,_0x1685a0=0x0,_0x51a44b=_0x1f3320['length'];
_0x1685a0<_0x51a44b;
_0x1685a0++)if(_0x4a116c=_0x1f3320[_0x1685a0]['e'],_0x1f3320[_0x1685a0]['m']['length']&&'object'===typeof _0x1f3320[_0x1685a0]['m'])for(var _0x2e8847=0x0,_0x4b36dc=_0x1f3320[_0x1685a0]['m']['length'];
_0x2e8847<_0x4b36dc;
_0x2e8847++)if(_0x4d2b32=_0x1f3320[_0x1685a0]['m'][_0x2e8847],''!==_0x23c53b['canPlayType'](_0x4d2b32)){
this['codecs'][_0x4a116c]=_0x4d2b32;
break;

}else this['codecs'][_0x4a116c]||(this['codecs'][_0x4a116c]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x23c53b['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x23c53b['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x28d977){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x3cf811){
return this['__players']&&void 0x0!==this['__players'][_0x3cf811]?this['__players'][_0x3cf811]:null;

},'__getClone':function(_0x54d98a,_0x4fa327){
for(var _0x3f871b in this['__clones']){
var _0x302c8c=this['__clones'][_0x3f871b];
if(null===_0x302c8c['isPlaying']&&_0x302c8c['origin']===_0x54d98a)return _0x302c8c;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x4fa327)){
_0x3f871b={

};
for(var _0x3d805f in _0x4fa327)_0x3f871b[_0x3d805f]=_0x4fa327[_0x3d805f];
_0x3f871b['autoplay']=!0x1;
_0x3d805f=new jukebox['Player'](_0x3f871b,_0x54d98a);
_0x3d805f['isClone']=!0x0;
_0x3d805f['wasReady']=!0x1;
return this['__clones'][_0x3d805f['id']]=_0x3d805f;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0xce7f18=this['__queue'][0x0],_0x42e866=this['__getPlayerById'](_0xce7f18['origin']);
if(null!==_0x42e866){
var _0xe21747=this['__getClone'](_0xce7f18['origin'],_0x42e866['settings']);
null!==_0xe21747&&(!0x0===this['features']['volume']&&(_0x42e866=this['__players'][_0xce7f18['origin']])&&_0xe21747['setVolume'](_0x42e866['getVolume']()),this['add'](_0xe21747),_0xe21747['play'](_0xce7f18['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0xe21747 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0xce7f18=this['__queue'][0x0],_0x42e866=this['__getPlayerById'](_0xce7f18['origin']),null!==_0x42e866&&_0x42e866['play'](_0xce7f18['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0xce7f18=this['__players'][_0xe21747],_0x42e866=_0xce7f18['getCurrentTime']()||0x0,_0xce7f18['isPlaying']&&!0x1===_0xce7f18['wasReady']?_0xce7f18['wasReady']=_0xce7f18['setCurrentTime'](_0xce7f18['isPlaying']['start']):_0xce7f18['isPlaying']&&!0x0===_0xce7f18['wasReady']?_0x42e866>_0xce7f18['isPlaying']['end']&&(!0x0===_0xce7f18['isPlaying']['loop']?_0xce7f18['play'](_0xce7f18['isPlaying']['start'],!0x0):_0xce7f18['stop']()):_0xce7f18['isClone']&&null===_0xce7f18['isPlaying']?this['remove'](_0xce7f18):void 0x0!==_0xce7f18['backgroundMusic']&&null===_0xce7f18['isPlaying']&&_0x42e866>_0xce7f18['backgroundMusic']['end']&&_0xce7f18['backgroundHackForiOS']();

},'getPlayableResource':function(_0x558401){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x558401)&&(_0x558401=[_0x558401]);
for(var _0x516182=0x0,_0x4dc864=_0x558401['length'];
_0x516182<_0x4dc864;
_0x516182++){
var _0x98a8bd=_0x558401[_0x516182],_0x46334a=_0x98a8bd['match'](/\.([^\.]*)$/)[0x1];
if(_0x46334a&&this['codecs'][_0x46334a])return _0x98a8bd;

}return null;

},'add':function(_0xb8eaef){
return _0xb8eaef instanceof jukebox['Player']&&void 0x0===this['__players'][_0xb8eaef['id']]?(this['__playersLength']++,this['__players'][_0xb8eaef['id']]=_0xb8eaef,!0x0):!0x1;

},'remove':function(_0xfcbf34){
return _0xfcbf34 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0xfcbf34['id']]?(this['__playersLength']--,delete this['__players'][_0xfcbf34['id']],!0x0):!0x1;

},'addToQueue':function(_0x5e74de,_0x24b043){
return('string'===typeof _0x5e74de||'number'===typeof _0x5e74de)&&void 0x0!==this['__players'][_0x24b043]?(this['__queue']['push']({
'pointer':_0x5e74de,'origin':_0x24b043
}),!0x0):!0x1;

}
};
(function(){
var _0x1fedf9=function(){
this['init']();

};
_0x1fedf9['prototype']={
'init':function(){
var _0x3d7924=this||_0x32add8;
_0x3d7924['_counter']=0x3e8;
_0x3d7924['_html5AudioPool']=[];
_0x3d7924['html5PoolSize']=0xa;
_0x3d7924['_codecs']={

};
_0x3d7924['_howls']=[];
_0x3d7924['_muted']=!0x1;
_0x3d7924['_volume']=0x1;
_0x3d7924['_canPlayEvent']='canplaythrough';
_0x3d7924['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x3d7924['masterGain']=null;
_0x3d7924['noAudio']=!0x1;
_0x3d7924['usingWebAudio']=!0x0;
_0x3d7924['autoSuspend']=!0x1;
_0x3d7924['ctx']=null;
_0x3d7924['autoUnlock']=!0x0;
_0x3d7924['_setup']();
return _0x3d7924;

},'volume':function(_0x6c25a3){
var _0x4dd411=this||_0x32add8;
_0x6c25a3=parseFloat(_0x6c25a3);
_0x4dd411['ctx']||_0x1dc7b7();
if('undefined'!==typeof _0x6c25a3&&0x0<=_0x6c25a3&&0x1>=_0x6c25a3){
_0x4dd411['_volume']=_0x6c25a3;
if(_0x4dd411['_muted'])return _0x4dd411;
_0x4dd411['usingWebAudio']&&_0x4dd411['masterGain']['gain']['setValueAtTime'](_0x6c25a3,_0x32add8['ctx']['currentTime']);
for(var _0xe857d6=0x0;
_0xe857d6<_0x4dd411['_howls']['length'];
_0xe857d6++)if(!_0x4dd411['_howls'][_0xe857d6]['_webAudio'])for(var _0x102c23=_0x4dd411['_howls'][_0xe857d6]['_getSoundIds'](),_0x2f7f0b=0x0;
_0x2f7f0b<_0x102c23['length'];
_0x2f7f0b++){
var _0x2c7046=_0x4dd411['_howls'][_0xe857d6]['_soundById'](_0x102c23[_0x2f7f0b]);
_0x2c7046&&_0x2c7046['_node']&&(_0x2c7046['_node']['volume']=_0x2c7046['_volume']*_0x6c25a3);

}return _0x4dd411;

}return _0x4dd411['_volume'];

},'mute':function(_0x53dee0){
var _0x2be533=this||_0x32add8;
_0x2be533['ctx']||_0x1dc7b7();
_0x2be533['_muted']=_0x53dee0;
_0x2be533['usingWebAudio']&&_0x2be533['masterGain']['gain']['setValueAtTime'](_0x53dee0?0x0:_0x2be533['_volume'],_0x32add8['ctx']['currentTime']);
for(var _0x1f35aa=0x0;
_0x1f35aa<_0x2be533['_howls']['length'];
_0x1f35aa++)if(!_0x2be533['_howls'][_0x1f35aa]['_webAudio'])for(var _0x42018f=_0x2be533['_howls'][_0x1f35aa]['_getSoundIds'](),_0x430a61=0x0;
_0x430a61<_0x42018f['length'];
_0x430a61++){
var _0xc29d36=_0x2be533['_howls'][_0x1f35aa]['_soundById'](_0x42018f[_0x430a61]);
_0xc29d36&&_0xc29d36['_node']&&(_0xc29d36['_node']['muted']=_0x53dee0?!0x0:_0xc29d36['_muted']);

}return _0x2be533;

},'stop':function(){
for(var _0x2e987e=this||_0x32add8,_0x3f0ad9=0x0;
_0x3f0ad9<_0x2e987e['_howls']['length'];
_0x3f0ad9++)_0x2e987e['_howls'][_0x3f0ad9]['stop']();
return _0x2e987e;

},'unload':function(){
for(var _0x1f5b92=this||_0x32add8,_0x28f32c=_0x1f5b92['_howls']['length']-0x1;
0x0<=_0x28f32c;
_0x28f32c--)_0x1f5b92['_howls'][_0x28f32c]['unload']();
_0x1f5b92['usingWebAudio']&&_0x1f5b92['ctx']&&'undefined'!==typeof _0x1f5b92['ctx']['close']&&(_0x1f5b92['ctx']['close'](),_0x1f5b92['ctx']=null,_0x1dc7b7());
return _0x1f5b92;

},'codecs':function(_0x5cef35){
return(this||_0x32add8)['_codecs'][_0x5cef35['replace'](/^x-/,'')];

},'_setup':function(){
var _0x463ea8=this||_0x32add8;
_0x463ea8['state']=_0x463ea8['ctx']?_0x463ea8['ctx']['state']||'suspended':'suspended';
_0x463ea8['_autoSuspend']();
if(!_0x463ea8['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x240fc2=new Audio();
'undefined'===typeof _0x240fc2['oncanplaythrough']&&(_0x463ea8['_canPlayEvent']='canplay');

}catch(_0x1f98c7){
_0x463ea8['noAudio']=!0x0;

}else _0x463ea8['noAudio']=!0x0;
try{
_0x240fc2=new Audio(),_0x240fc2['muted']&&(_0x463ea8['noAudio']=!0x0);

}catch(_0x37dc0a){

}_0x463ea8['noAudio']||_0x463ea8['_setupCodecs']();
return _0x463ea8;

},'_setupCodecs':function(){
var _0x59cd7c=this||_0x32add8,_0x370ab2=null;
try{
_0x370ab2='undefined'!==typeof Audio?new Audio():null;

}catch(_0x4d28e2){
return _0x59cd7c;

}if(!_0x370ab2||'function'!==typeof _0x370ab2['canPlayType'])return _0x59cd7c;
var _0x4df1be=_0x370ab2['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x3af11c=_0x59cd7c['_navigator']&&_0x59cd7c['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x3af11c=_0x3af11c&&0x21>parseInt(_0x3af11c[0x0]['split']('/')[0x1],0xa);
_0x59cd7c['_codecs']={
'mp3':!(_0x3af11c||!_0x4df1be&&!_0x370ab2['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x4df1be,'opus':!!_0x370ab2['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x370ab2['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x370ab2['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x370ab2['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x370ab2['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x370ab2['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x370ab2['canPlayType']('audio/x-m4a;
')||_0x370ab2['canPlayType']('audio/m4a;
')||_0x370ab2['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x370ab2['canPlayType']('audio/x-m4b;
')||_0x370ab2['canPlayType']('audio/m4b;
')||_0x370ab2['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x370ab2['canPlayType']('audio/x-mp4;
')||_0x370ab2['canPlayType']('audio/mp4;
')||_0x370ab2['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x370ab2['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x370ab2['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x370ab2['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x370ab2['canPlayType']('audio/x-flac;
')||_0x370ab2['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x59cd7c;

},'_unlockAudio':function(){
var _0x52ca86=this||_0x32add8;
if(!_0x52ca86['_audioUnlocked']&&_0x52ca86['ctx']){
_0x52ca86['_audioUnlocked']=!0x1;
_0x52ca86['autoUnlock']=!0x1;
!_0x52ca86['_mobileUnloaded']&&0xac44!==_0x52ca86['ctx']['sampleRate']&&(_0x52ca86['_mobileUnloaded']=!0x0,_0x52ca86['unload']());
_0x52ca86['_scratchBuffer']=_0x52ca86['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x2d13eb=function(){
for(;
_0x52ca86['_html5AudioPool']['length']<_0x52ca86['html5PoolSize'];
)try{
var _0x3eff25=new Audio();
_0x3eff25['_unlocked']=!0x0;
_0x52ca86['_releaseHtml5Audio'](_0x3eff25);

}catch(_0xf996d1){
_0x52ca86['noAudio']=!0x0;
break;

}for(_0x3eff25=0x0;
_0x3eff25<_0x52ca86['_howls']['length'];
_0x3eff25++)if(!_0x52ca86['_howls'][_0x3eff25]['_webAudio'])for(var _0xccca33=_0x52ca86['_howls'][_0x3eff25]['_getSoundIds'](),_0xc0122a=0x0;
_0xc0122a<_0xccca33['length'];
_0xc0122a++){
var _0x5148db=_0x52ca86['_howls'][_0x3eff25]['_soundById'](_0xccca33[_0xc0122a]);
_0x5148db&&_0x5148db['_node']&&!_0x5148db['_node']['_unlocked']&&(_0x5148db['_node']['_unlocked']=!0x0,_0x5148db['_node']['load']());

}_0x52ca86['_autoResume']();
var _0x2d7e16=_0x52ca86['ctx']['createBufferSource']();
_0x2d7e16['buffer']=_0x52ca86['_scratchBuffer'];
_0x2d7e16['connect'](_0x52ca86['ctx']['destination']);
'undefined'===typeof _0x2d7e16['start']?_0x2d7e16['noteOn'](0x0):_0x2d7e16['start'](0x0);
'function'===typeof _0x52ca86['ctx']['resume']&&_0x52ca86['ctx']['resume']();
_0x2d7e16['onended']=function(){
_0x2d7e16['disconnect'](0x0);
_0x52ca86['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x2d13eb,!0x0);
document['removeEventListener']('touchend',_0x2d13eb,!0x0);
document['removeEventListener']('click',_0x2d13eb,!0x0);
for(var _0x4bbe4e=0x0;
_0x4bbe4e<_0x52ca86['_howls']['length'];
_0x4bbe4e++)_0x52ca86['_howls'][_0x4bbe4e]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x2d13eb,!0x0);
document['addEventListener']('touchend',_0x2d13eb,!0x0);
document['addEventListener']('click',_0x2d13eb,!0x0);
return _0x52ca86;

}
},'_obtainHtml5Audio':function(){
var _0x38fe04=this||_0x32add8;
if(_0x38fe04['_html5AudioPool']['length'])return _0x38fe04['_html5AudioPool']['pop']();
(_0x38fe04=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x38fe04 instanceof Promise||'function'===typeof _0x38fe04['then'])&&_0x38fe04['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x343ce0){
var _0x5a15ab=this||_0x32add8;
_0x343ce0['_unlocked']&&_0x5a15ab['_html5AudioPool']['push'](_0x343ce0);
return _0x5a15ab;

},'_autoSuspend':function(){
var _0x168183=this;
if(_0x168183['autoSuspend']&&_0x168183['ctx']&&'undefined'!==typeof _0x168183['ctx']['suspend']&&_0x32add8['usingWebAudio']){
for(var _0x5e4eb6=0x0;
_0x5e4eb6<_0x168183['_howls']['length'];
_0x5e4eb6++)if(_0x168183['_howls'][_0x5e4eb6]['_webAudio'])for(var _0x3c4c52=0x0;
_0x3c4c52<_0x168183['_howls'][_0x5e4eb6]['_sounds']['length'];
_0x3c4c52++)if(!_0x168183['_howls'][_0x5e4eb6]['_sounds'][_0x3c4c52]['_paused'])return _0x168183;
_0x168183['_suspendTimer']&&clearTimeout(_0x168183['_suspendTimer']);
_0x168183['_suspendTimer']=setTimeout(function(){
if(_0x168183['autoSuspend']){
_0x168183['_suspendTimer']=null;
_0x168183['state']='suspending';
var _0x419baa=function(){
_0x168183['state']='suspended';
_0x168183['_resumeAfterSuspend']&&(delete _0x168183['_resumeAfterSuspend'],_0x168183['_autoResume']());

};
_0x168183['ctx']['suspend']()['then'](_0x419baa,_0x419baa);

}
},0x7530);
return _0x168183;

}
},'_autoResume':function(){
var _0x1a09ee=this;
if(_0x1a09ee['ctx']&&'undefined'!==typeof _0x1a09ee['ctx']['resume']&&_0x32add8['usingWebAudio'])return'running'===_0x1a09ee['state']&&'interrupted'!==_0x1a09ee['ctx']['state']&&_0x1a09ee['_suspendTimer']?(clearTimeout(_0x1a09ee['_suspendTimer']),_0x1a09ee['_suspendTimer']=null):'suspended'===_0x1a09ee['state']||'running'===_0x1a09ee['state']&&'interrupted'===_0x1a09ee['ctx']['state']?(_0x1a09ee['ctx']['resume']()['then'](function(){
_0x1a09ee['state']='running';
for(var _0x12811a=0x0;
_0x12811a<_0x1a09ee['_howls']['length'];
_0x12811a++)_0x1a09ee['_howls'][_0x12811a]['_emit']('resume');

}),_0x1a09ee['_suspendTimer']&&(clearTimeout(_0x1a09ee['_suspendTimer']),_0x1a09ee['_suspendTimer']=null)):'suspending'===_0x1a09ee['state']&&(_0x1a09ee['_resumeAfterSuspend']=!0x0),_0x1a09ee;

}
};
var _0x32add8=new _0x1fedf9(),_0x3a8159=function(_0x3c3726){
!_0x3c3726['src']||0x0===_0x3c3726['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x3c3726);

};
_0x3a8159['prototype']={
'init':function(_0x5d373c){
var _0x20680a=this;
_0x32add8['ctx']||_0x1dc7b7();
_0x20680a['_autoplay']=_0x5d373c['autoplay']||!0x1;
_0x20680a['_format']='string'!==typeof _0x5d373c['format']?_0x5d373c['format']:[_0x5d373c['format']];
_0x20680a['_html5']=_0x5d373c['html5']||!0x1;
_0x20680a['_muted']=_0x5d373c['mute']||!0x1;
_0x20680a['_loop']=_0x5d373c['loop']||!0x1;
_0x20680a['_pool']=_0x5d373c['pool']||0x5;
_0x20680a['_preload']='boolean'===typeof _0x5d373c['preload']||'metadata'===_0x5d373c['preload']?_0x5d373c['preload']:!0x0;
_0x20680a['_rate']=_0x5d373c['rate']||0x1;
_0x20680a['_sprite']=_0x5d373c['sprite']||{

};
_0x20680a['_src']='string'!==typeof _0x5d373c['src']?_0x5d373c['src']:[_0x5d373c['src']];
_0x20680a['_volume']=void 0x0!==_0x5d373c['volume']?_0x5d373c['volume']:0x1;
_0x20680a['_xhr']={
'method':_0x5d373c['xhr']&&_0x5d373c['xhr']['method']?_0x5d373c['xhr']['method']:'GET','headers':_0x5d373c['xhr']&&_0x5d373c['xhr']['headers']?_0x5d373c['xhr']['headers']:null,'withCredentials':_0x5d373c['xhr']&&_0x5d373c['xhr']['withCredentials']?_0x5d373c['xhr']['withCredentials']:!0x1
};
_0x20680a['_duration']=0x0;
_0x20680a['_state']='unloaded';
_0x20680a['_sounds']=[];
_0x20680a['_endTimers']={

};
_0x20680a['_queue']=[];
_0x20680a['_playLock']=!0x1;
_0x20680a['_onend']=_0x5d373c['onend']?[{
'fn':_0x5d373c['onend']
}]:[];
_0x20680a['_onfade']=_0x5d373c['onfade']?[{
'fn':_0x5d373c['onfade']
}]:[];
_0x20680a['_onload']=_0x5d373c['onload']?[{
'fn':_0x5d373c['onload']
}]:[];
_0x20680a['_onloaderror']=_0x5d373c['onloaderror']?[{
'fn':_0x5d373c['onloaderror']
}]:[];
_0x20680a['_onplayerror']=_0x5d373c['onplayerror']?[{
'fn':_0x5d373c['onplayerror']
}]:[];
_0x20680a['_onpause']=_0x5d373c['onpause']?[{
'fn':_0x5d373c['onpause']
}]:[];
_0x20680a['_onplay']=_0x5d373c['onplay']?[{
'fn':_0x5d373c['onplay']
}]:[];
_0x20680a['_onstop']=_0x5d373c['onstop']?[{
'fn':_0x5d373c['onstop']
}]:[];
_0x20680a['_onmute']=_0x5d373c['onmute']?[{
'fn':_0x5d373c['onmute']
}]:[];
_0x20680a['_onvolume']=_0x5d373c['onvolume']?[{
'fn':_0x5d373c['onvolume']
}]:[];
_0x20680a['_onrate']=_0x5d373c['onrate']?[{
'fn':_0x5d373c['onrate']
}]:[];
_0x20680a['_onseek']=_0x5d373c['onseek']?[{
'fn':_0x5d373c['onseek']
}]:[];
_0x20680a['_onunlock']=_0x5d373c['onunlock']?[{
'fn':_0x5d373c['onunlock']
}]:[];
_0x20680a['_onresume']=[];
_0x20680a['_webAudio']=_0x32add8['usingWebAudio']&&!_0x20680a['_html5'];
'undefined'!==typeof _0x32add8['ctx']&&_0x32add8['ctx']&&_0x32add8['autoUnlock']&&_0x32add8['_unlockAudio']();
_0x32add8['_howls']['push'](_0x20680a);
_0x20680a['_autoplay']&&_0x20680a['_queue']['push']({
'event':'play','action':function(){
_0x20680a['play']();

}
});
_0x20680a['_preload']&&'none'!==_0x20680a['_preload']&&_0x20680a['load']();
return _0x20680a;

},'load':function(){
var _0x473a0d=null;
if(_0x32add8['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x39703c=0x0;
_0x39703c<this['_src']['length'];
_0x39703c++){
var _0x28952c,_0x587a94;
if(this['_format']&&this['_format'][_0x39703c])_0x28952c=this['_format'][_0x39703c];
else{
_0x587a94=this['_src'][_0x39703c];
if('string'!==typeof _0x587a94){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x28952c=/^data:audio\/([^;
,]+);
/i['exec'](_0x587a94))||(_0x28952c=/\.([^.]+)$/['exec'](_0x587a94['split']('?',0x1)[0x0]));
_0x28952c&&(_0x28952c=_0x28952c[0x1]['toLowerCase']());

}_0x28952c||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x28952c&&_0x32add8['codecs'](_0x28952c)){
_0x473a0d=this['_src'][_0x39703c];
break;

}
}if(_0x473a0d){
this['_src']=_0x473a0d;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x473a0d['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x4c408e(this);
if(this['_webAudio']){
var _0x301632=this,_0x56946b=_0x301632['_src'];
if(_0x23281c[_0x56946b])_0x301632['_duration']=_0x23281c[_0x56946b]['duration'],_0x75d89f(_0x301632);
else if(/^data:[^;
]+;
base64,/['test'](_0x56946b)){
_0x473a0d=atob(_0x56946b['split'](',')[0x1]);
_0x39703c=new Uint8Array(_0x473a0d['length']);
for(_0x28952c=0x0;
_0x28952c<_0x473a0d['length'];
++_0x28952c)_0x39703c[_0x28952c]=_0x473a0d['charCodeAt'](_0x28952c);
_0xcfabb1(_0x39703c['buffer'],_0x301632);

}else{
var _0x428175=new XMLHttpRequest();
_0x428175['open'](_0x301632['_xhr']['method'],_0x56946b,!0x0);
_0x428175['withCredentials']=_0x301632['_xhr']['withCredentials'];
_0x428175['responseType']='arraybuffer';
_0x301632['_xhr']['headers']&&Object['keys'](_0x301632['_xhr']['headers'])['forEach'](function(_0x5f3b1f){
_0x428175['setRequestHeader'](_0x5f3b1f,_0x301632['_xhr']['headers'][_0x5f3b1f]);

});
_0x428175['onload']=function(){
var _0x569cb8=(_0x428175['status']+'')[0x0];
'0'!==_0x569cb8&&'2'!==_0x569cb8&&'3'!==_0x569cb8?_0x301632['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x428175['status']+'.'):_0xcfabb1(_0x428175['response'],_0x301632);

};
_0x428175['onerror']=function(){
_0x301632['_webAudio']&&(_0x301632['_html5']=!0x0,_0x301632['_webAudio']=!0x1,_0x301632['_sounds']=[],delete _0x23281c[_0x56946b],_0x301632['load']());

};
try{
_0x428175['send']();

}catch(_0x5238fc){
_0x428175['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x874cc9,_0x1da5c4){
var _0x1fe6c6=this,_0x44753c=null;
if('number'===typeof _0x874cc9)_0x44753c=_0x874cc9,_0x874cc9=null;
else{
if('string'===typeof _0x874cc9&&'loaded'===_0x1fe6c6['_state']&&!_0x1fe6c6['_sprite'][_0x874cc9])return null;
if('undefined'===typeof _0x874cc9&&(_0x874cc9='__default',!_0x1fe6c6['_playLock'])){
for(var _0x3094c6=0x0,_0x170f81=0x0;
_0x170f81<_0x1fe6c6['_sounds']['length'];
_0x170f81++)_0x1fe6c6['_sounds'][_0x170f81]['_paused']&&!_0x1fe6c6['_sounds'][_0x170f81]['_ended']&&(_0x3094c6++,_0x44753c=_0x1fe6c6['_sounds'][_0x170f81]['_id']);
0x1===_0x3094c6?_0x874cc9=null:_0x44753c=null;

}
}var _0x39b6d5=_0x44753c?_0x1fe6c6['_soundById'](_0x44753c):_0x1fe6c6['_inactiveSound']();
if(!_0x39b6d5)return null;
_0x44753c&&!_0x874cc9&&(_0x874cc9=_0x39b6d5['_sprite']||'__default');
if('loaded'!==_0x1fe6c6['_state']){
_0x39b6d5['_sprite']=_0x874cc9;
_0x39b6d5['_ended']=!0x1;
var _0x445f33=_0x39b6d5['_id'];
_0x1fe6c6['_queue']['push']({
'event':'play','action':function(){
_0x1fe6c6['play'](_0x445f33);

}
});
return _0x445f33;

}if(_0x44753c&&!_0x39b6d5['_paused'])return _0x1da5c4||_0x1fe6c6['_loadQueue']('play'),_0x39b6d5['_id'];
_0x1fe6c6['_webAudio']&&_0x32add8['_autoResume']();
var _0x4c217b=Math['max'](0x0,0x0<_0x39b6d5['_seek']?_0x39b6d5['_seek']:_0x1fe6c6['_sprite'][_0x874cc9][0x0]/0x3e8),_0xda83a5=Math['max'](0x0,(_0x1fe6c6['_sprite'][_0x874cc9][0x0]+_0x1fe6c6['_sprite'][_0x874cc9][0x1])/0x3e8-_0x4c217b),_0x36ee73=0x3e8*_0xda83a5/Math['abs'](_0x39b6d5['_rate']),_0x2649b3=_0x1fe6c6['_sprite'][_0x874cc9][0x0]/0x3e8,_0x328ef8=(_0x1fe6c6['_sprite'][_0x874cc9][0x0]+_0x1fe6c6['_sprite'][_0x874cc9][0x1])/0x3e8;
_0x39b6d5['_sprite']=_0x874cc9;
_0x39b6d5['_ended']=!0x1;
var _0x14e3bc=function(){
_0x39b6d5['_paused']=!0x1;
_0x39b6d5['_seek']=_0x4c217b;
_0x39b6d5['_start']=_0x2649b3;
_0x39b6d5['_stop']=_0x328ef8;
_0x39b6d5['_loop']=!(!_0x39b6d5['_loop']&&!_0x1fe6c6['_sprite'][_0x874cc9][0x2]);

};
if(_0x4c217b>=_0x328ef8)_0x1fe6c6['_ended'](_0x39b6d5);
else{
var _0x26f01c=_0x39b6d5['_node'];
if(_0x1fe6c6['_webAudio'])_0x44753c=function(){
_0x1fe6c6['_playLock']=!0x1;
_0x14e3bc();
_0x1fe6c6['_refreshBuffer'](_0x39b6d5);
_0x26f01c['gain']['setValueAtTime'](_0x39b6d5['_muted']||_0x1fe6c6['_muted']?0x0:_0x39b6d5['_volume'],_0x32add8['ctx']['currentTime']);
_0x39b6d5['_playStart']=_0x32add8['ctx']['currentTime'];
'undefined'===typeof _0x26f01c['bufferSource']['start']?_0x39b6d5['_loop']?_0x26f01c['bufferSource']['noteGrainOn'](0x0,_0x4c217b,0x15180):_0x26f01c['bufferSource']['noteGrainOn'](0x0,_0x4c217b,_0xda83a5):_0x39b6d5['_loop']?_0x26f01c['bufferSource']['start'](0x0,_0x4c217b,0x15180):_0x26f01c['bufferSource']['start'](0x0,_0x4c217b,_0xda83a5);
Infinity!==_0x36ee73&&(_0x1fe6c6['_endTimers'][_0x39b6d5['_id']]=setTimeout(_0x1fe6c6['_ended']['bind'](_0x1fe6c6,_0x39b6d5),_0x36ee73));
_0x1da5c4||setTimeout(function(){
_0x1fe6c6['_emit']('play',_0x39b6d5['_id']);
_0x1fe6c6['_loadQueue']();

},0x0);

},'running'===_0x32add8['state']&&'interrupted'!==_0x32add8['ctx']['state']?_0x44753c():(_0x1fe6c6['_playLock']=!0x0,_0x1fe6c6['once']('resume',_0x44753c),_0x1fe6c6['_clearTimer'](_0x39b6d5['_id']));
else{
var _0x53439d=function(){
_0x26f01c['currentTime']=_0x4c217b;
_0x26f01c['muted']=_0x39b6d5['_muted']||_0x1fe6c6['_muted']||_0x32add8['_muted']||_0x26f01c['muted'];
_0x26f01c['volume']=_0x39b6d5['_volume']*_0x32add8['volume']();
_0x26f01c['playbackRate']=_0x39b6d5['_rate'];
try{
var _0x1d8381=_0x26f01c['play']();
_0x1d8381&&'undefined'!==typeof Promise&&(_0x1d8381 instanceof Promise||'function'===typeof _0x1d8381['then'])?(_0x1fe6c6['_playLock']=!0x0,_0x14e3bc(),_0x1d8381['then'](function(){
_0x1fe6c6['_playLock']=!0x1;
_0x26f01c['_unlocked']=!0x0;
_0x1da5c4||(_0x1fe6c6['_emit']('play',_0x39b6d5['_id']),_0x1fe6c6['_loadQueue']());

})['catch'](function(){
_0x1fe6c6['_playLock']=!0x1;
_0x1fe6c6['_emit']('playerror',_0x39b6d5['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x39b6d5['_ended']=!0x0;
_0x39b6d5['_paused']=!0x0;

})):_0x1da5c4||(_0x1fe6c6['_playLock']=!0x1,_0x14e3bc(),_0x1fe6c6['_emit']('play',_0x39b6d5['_id']),_0x1fe6c6['_loadQueue']());
_0x26f01c['playbackRate']=_0x39b6d5['_rate'];
_0x26f01c['paused']?_0x1fe6c6['_emit']('playerror',_0x39b6d5['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x874cc9||_0x39b6d5['_loop']?_0x1fe6c6['_endTimers'][_0x39b6d5['_id']]=setTimeout(_0x1fe6c6['_ended']['bind'](_0x1fe6c6,_0x39b6d5),_0x36ee73):(_0x1fe6c6['_endTimers'][_0x39b6d5['_id']]=function(){
_0x1fe6c6['_ended'](_0x39b6d5);
_0x26f01c['removeEventListener']('ended',_0x1fe6c6['_endTimers'][_0x39b6d5['_id']],!0x1);

},_0x26f01c['addEventListener']('ended',_0x1fe6c6['_endTimers'][_0x39b6d5['_id']],!0x1));

}catch(_0xa82d92){
_0x1fe6c6['_emit']('playerror',_0x39b6d5['_id'],_0xa82d92);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x26f01c['src']&&(_0x26f01c['src']=_0x1fe6c6['_src'],_0x26f01c['load']());
_0x44753c=window&&window['ejecta']||!_0x26f01c['readyState']&&_0x32add8['_navigator']['isCocoonJS'];
if(0x3<=_0x26f01c['readyState']||_0x44753c)_0x53439d();
else{
_0x1fe6c6['_playLock']=!0x0;
var _0x5e308b=function(){
_0x53439d();
_0x26f01c['removeEventListener'](_0x32add8['_canPlayEvent'],_0x5e308b,!0x1);

};
_0x26f01c['addEventListener'](_0x32add8['_canPlayEvent'],_0x5e308b,!0x1);
_0x1fe6c6['_clearTimer'](_0x39b6d5['_id']);

}
}return _0x39b6d5['_id'];

}
},'pause':function(_0x453f00,_0x173f3f){
var _0x5168bc=this;
if('loaded'!==_0x5168bc['_state']||_0x5168bc['_playLock'])return _0x5168bc['_queue']['push']({
'event':'pause','action':function(){
_0x5168bc['pause'](_0x453f00);

}
}),_0x5168bc;
for(var _0x4c4047=_0x5168bc['_getSoundIds'](_0x453f00),_0x133ada=0x0;
_0x133ada<_0x4c4047['length'];
_0x133ada++){
_0x5168bc['_clearTimer'](_0x4c4047[_0x133ada]);
var _0x2eb1bd=_0x5168bc['_soundById'](_0x4c4047[_0x133ada]);
if(_0x2eb1bd&&!_0x2eb1bd['_paused']&&(_0x2eb1bd['_seek']=_0x5168bc['seek'](_0x4c4047[_0x133ada]),_0x2eb1bd['_rateSeek']=0x0,_0x2eb1bd['_paused']=!0x0,_0x5168bc['_stopFade'](_0x4c4047[_0x133ada]),_0x2eb1bd['_node']))if(_0x5168bc['_webAudio']){
if(!_0x2eb1bd['_node']['bufferSource'])continue;
'undefined'===typeof _0x2eb1bd['_node']['bufferSource']['stop']?_0x2eb1bd['_node']['bufferSource']['noteOff'](0x0):_0x2eb1bd['_node']['bufferSource']['stop'](0x0);
_0x5168bc['_cleanBuffer'](_0x2eb1bd['_node']);

}else(!isNaN(_0x2eb1bd['_node']['duration'])||Infinity===_0x2eb1bd['_node']['duration'])&&_0x2eb1bd['_node']['pause']();
_0x173f3f||_0x5168bc['_emit']('pause',_0x2eb1bd?_0x2eb1bd['_id']:null);

}return _0x5168bc;

},'stop':function(_0x2e5b6f,_0xed27b1){
var _0x5c4ab9=this;
if('loaded'!==_0x5c4ab9['_state']||_0x5c4ab9['_playLock'])return _0x5c4ab9['_queue']['push']({
'event':'stop','action':function(){
_0x5c4ab9['stop'](_0x2e5b6f);

}
}),_0x5c4ab9;
for(var _0x2c25e1=_0x5c4ab9['_getSoundIds'](_0x2e5b6f),_0xf85ca9=0x0;
_0xf85ca9<_0x2c25e1['length'];
_0xf85ca9++){
_0x5c4ab9['_clearTimer'](_0x2c25e1[_0xf85ca9]);
var _0x307d2e=_0x5c4ab9['_soundById'](_0x2c25e1[_0xf85ca9]);
if(_0x307d2e){
_0x307d2e['_seek']=_0x307d2e['_start']||0x0;
_0x307d2e['_rateSeek']=0x0;
_0x307d2e['_paused']=!0x0;
_0x307d2e['_ended']=!0x0;
_0x5c4ab9['_stopFade'](_0x2c25e1[_0xf85ca9]);
if(_0x307d2e['_node'])if(_0x5c4ab9['_webAudio'])_0x307d2e['_node']['bufferSource']&&('undefined'===typeof _0x307d2e['_node']['bufferSource']['stop']?_0x307d2e['_node']['bufferSource']['noteOff'](0x0):_0x307d2e['_node']['bufferSource']['stop'](0x0),_0x5c4ab9['_cleanBuffer'](_0x307d2e['_node']));
else if(!isNaN(_0x307d2e['_node']['duration'])||Infinity===_0x307d2e['_node']['duration'])_0x307d2e['_node']['currentTime']=_0x307d2e['_start']||0x0,_0x307d2e['_node']['pause'](),Infinity===_0x307d2e['_node']['duration']&&_0x5c4ab9['_clearSound'](_0x307d2e['_node']);
_0xed27b1||_0x5c4ab9['_emit']('stop',_0x307d2e['_id']);

}
}return _0x5c4ab9;

},'mute':function(_0xffc07,_0x226af3){
var _0x25cc7c=this;
if('loaded'!==_0x25cc7c['_state']||_0x25cc7c['_playLock'])return _0x25cc7c['_queue']['push']({
'event':'mute','action':function(){
_0x25cc7c['mute'](_0xffc07,_0x226af3);

}
}),_0x25cc7c;
if('undefined'===typeof _0x226af3)if('boolean'===typeof _0xffc07)_0x25cc7c['_muted']=_0xffc07;
else return _0x25cc7c['_muted'];
for(var _0x3f3e0d=_0x25cc7c['_getSoundIds'](_0x226af3),_0x297fb4=0x0;
_0x297fb4<_0x3f3e0d['length'];
_0x297fb4++){
var _0x4c20eb=_0x25cc7c['_soundById'](_0x3f3e0d[_0x297fb4]);
_0x4c20eb&&(_0x4c20eb['_muted']=_0xffc07,_0x4c20eb['_interval']&&_0x25cc7c['_stopFade'](_0x4c20eb['_id']),_0x25cc7c['_webAudio']&&_0x4c20eb['_node']?_0x4c20eb['_node']['gain']['setValueAtTime'](_0xffc07?0x0:_0x4c20eb['_volume'],_0x32add8['ctx']['currentTime']):_0x4c20eb['_node']&&(_0x4c20eb['_node']['muted']=_0x32add8['_muted']?!0x0:_0xffc07),_0x25cc7c['_emit']('mute',_0x4c20eb['_id']));

}return _0x25cc7c;

},'volume':function(){
var _0x10f55e=this,_0x2d8d36=arguments,_0x1dcb2c,_0x1e53f7;
if(0x0===_0x2d8d36['length'])return _0x10f55e['_volume'];
0x1===_0x2d8d36['length']||0x2===_0x2d8d36['length']&&'undefined'===typeof _0x2d8d36[0x1]?0x0<=_0x10f55e['_getSoundIds']()['indexOf'](_0x2d8d36[0x0])?_0x1e53f7=parseInt(_0x2d8d36[0x0],0xa):_0x1dcb2c=parseFloat(_0x2d8d36[0x0]):0x2<=_0x2d8d36['length']&&(_0x1dcb2c=parseFloat(_0x2d8d36[0x0]),_0x1e53f7=parseInt(_0x2d8d36[0x1],0xa));
var _0x2c38a7;
if('undefined'!==typeof _0x1dcb2c&&0x0<=_0x1dcb2c&&0x1>=_0x1dcb2c){
if('loaded'!==_0x10f55e['_state']||_0x10f55e['_playLock'])return _0x10f55e['_queue']['push']({
'event':'volume','action':function(){
_0x10f55e['volume']['apply'](_0x10f55e,_0x2d8d36);

}
}),_0x10f55e;
'undefined'===typeof _0x1e53f7&&(_0x10f55e['_volume']=_0x1dcb2c);
_0x1e53f7=_0x10f55e['_getSoundIds'](_0x1e53f7);
for(var _0x461703=0x0;
_0x461703<_0x1e53f7['length'];
_0x461703++)if(_0x2c38a7=_0x10f55e['_soundById'](_0x1e53f7[_0x461703]))_0x2c38a7['_volume']=_0x1dcb2c,_0x2d8d36[0x2]||_0x10f55e['_stopFade'](_0x1e53f7[_0x461703]),_0x10f55e['_webAudio']&&_0x2c38a7['_node']&&!_0x2c38a7['_muted']?_0x2c38a7['_node']['gain']['setValueAtTime'](_0x1dcb2c,_0x32add8['ctx']['currentTime']):_0x2c38a7['_node']&&!_0x2c38a7['_muted']&&(_0x2c38a7['_node']['volume']=_0x1dcb2c*_0x32add8['volume']()),_0x10f55e['_emit']('volume',_0x2c38a7['_id']);

}else return(_0x2c38a7=_0x1e53f7?_0x10f55e['_soundById'](_0x1e53f7):_0x10f55e['_sounds'][0x0])?_0x2c38a7['_volume']:0x0;
return _0x10f55e;

},'fade':function(_0x3d73f0,_0x1fff0d,_0xd06515,_0x3dbdde){
var _0x55b007=this;
if('loaded'!==_0x55b007['_state']||_0x55b007['_playLock'])return _0x55b007['_queue']['push']({
'event':'fade','action':function(){
_0x55b007['fade'](_0x3d73f0,_0x1fff0d,_0xd06515,_0x3dbdde);

}
}),_0x55b007;
_0x3d73f0=Math['min'](Math['max'](0x0,parseFloat(_0x3d73f0)),0x1);
_0x1fff0d=Math['min'](Math['max'](0x0,parseFloat(_0x1fff0d)),0x1);
_0xd06515=parseFloat(_0xd06515);
_0x55b007['volume'](_0x3d73f0,_0x3dbdde);
for(var _0xc4112a=_0x55b007['_getSoundIds'](_0x3dbdde),_0x405426=0x0;
_0x405426<_0xc4112a['length'];
_0x405426++){
var _0xc61705=_0x55b007['_soundById'](_0xc4112a[_0x405426]);
if(_0xc61705){
_0x3dbdde||_0x55b007['_stopFade'](_0xc4112a[_0x405426]);
if(_0x55b007['_webAudio']&&!_0xc61705['_muted']){
var _0x15b9a1=_0x32add8['ctx']['currentTime'],_0x140f88=_0x15b9a1+_0xd06515/0x3e8;
_0xc61705['_volume']=_0x3d73f0;
_0xc61705['_node']['gain']['setValueAtTime'](_0x3d73f0,_0x15b9a1);
_0xc61705['_node']['gain']['linearRampToValueAtTime'](_0x1fff0d,_0x140f88);

}_0x55b007['_startFadeInterval'](_0xc61705,_0x3d73f0,_0x1fff0d,_0xd06515,_0xc4112a[_0x405426],'undefined'===typeof _0x3dbdde);

}
}return _0x55b007;

},'_startFadeInterval':function(_0x480669,_0x1f04b1,_0x32a9f4,_0x55e47d,_0x132f86,_0x17ede3){
var _0x38db5c=this,_0x44289a=_0x1f04b1,_0x2ecf40=_0x32a9f4-_0x1f04b1;
_0x132f86=Math['abs'](_0x2ecf40/0.01);
_0x132f86=Math['max'](0x4,0x0<_0x132f86?_0x55e47d/_0x132f86:_0x55e47d);
var _0x391aad=Date['now']();
_0x480669['_fadeTo']=_0x32a9f4;
_0x480669['_interval']=setInterval(function(){
var _0x33ea40=(Date['now']()-_0x391aad)/_0x55e47d;
_0x391aad=Date['now']();
_0x44289a+=_0x2ecf40*_0x33ea40;
_0x44289a=0x0>_0x2ecf40?Math['max'](_0x32a9f4,_0x44289a):Math['min'](_0x32a9f4,_0x44289a);
_0x44289a=Math['round'](0x64*_0x44289a)/0x64;
_0x38db5c['_webAudio']?_0x480669['_volume']=_0x44289a:_0x38db5c['volume'](_0x44289a,_0x480669['_id'],!0x0);
_0x17ede3&&(_0x38db5c['_volume']=_0x44289a);
if(_0x32a9f4<_0x1f04b1&&_0x44289a<=_0x32a9f4||_0x32a9f4>_0x1f04b1&&_0x44289a>=_0x32a9f4)clearInterval(_0x480669['_interval']),_0x480669['_interval']=null,_0x480669['_fadeTo']=null,_0x38db5c['volume'](_0x32a9f4,_0x480669['_id']),_0x38db5c['_emit']('fade',_0x480669['_id']);

},_0x132f86);

},'_stopFade':function(_0x161a70){
var _0x2f8c7d=this['_soundById'](_0x161a70);
_0x2f8c7d&&_0x2f8c7d['_interval']&&(this['_webAudio']&&_0x2f8c7d['_node']['gain']['cancelScheduledValues'](_0x32add8['ctx']['currentTime']),clearInterval(_0x2f8c7d['_interval']),_0x2f8c7d['_interval']=null,this['volume'](_0x2f8c7d['_fadeTo'],_0x161a70),_0x2f8c7d['_fadeTo']=null,this['_emit']('fade',_0x161a70));
return this;

},'loop':function(){
var _0x9403bc=arguments,_0x20c7cf,_0x527fee;
if(0x0===_0x9403bc['length'])return this['_loop'];
if(0x1===_0x9403bc['length'])if('boolean'===typeof _0x9403bc[0x0])this['_loop']=_0x20c7cf=_0x9403bc[0x0];
else return(_0x9403bc=this['_soundById'](parseInt(_0x9403bc[0x0],0xa)))?_0x9403bc['_loop']:!0x1;
else 0x2===_0x9403bc['length']&&(_0x20c7cf=_0x9403bc[0x0],_0x527fee=parseInt(_0x9403bc[0x1],0xa));
_0x527fee=this['_getSoundIds'](_0x527fee);
for(var _0x53bc50=0x0;
_0x53bc50<_0x527fee['length'];
_0x53bc50++)if(_0x9403bc=this['_soundById'](_0x527fee[_0x53bc50]))if(_0x9403bc['_loop']=_0x20c7cf,this['_webAudio']&&_0x9403bc['_node']&&_0x9403bc['_node']['bufferSource']&&(_0x9403bc['_node']['bufferSource']['loop']=_0x20c7cf))_0x9403bc['_node']['bufferSource']['loopStart']=_0x9403bc['_start']||0x0,_0x9403bc['_node']['bufferSource']['loopEnd']=_0x9403bc['_stop'];
return this;

},'rate':function(){
var _0x138d1d=this,_0x38a2c9=arguments,_0x1cdff3,_0x22c857;
0x0===_0x38a2c9['length']?_0x22c857=_0x138d1d['_sounds'][0x0]['_id']:0x1===_0x38a2c9['length']?0x0<=_0x138d1d['_getSoundIds']()['indexOf'](_0x38a2c9[0x0])?_0x22c857=parseInt(_0x38a2c9[0x0],0xa):_0x1cdff3=parseFloat(_0x38a2c9[0x0]):0x2===_0x38a2c9['length']&&(_0x1cdff3=parseFloat(_0x38a2c9[0x0]),_0x22c857=parseInt(_0x38a2c9[0x1],0xa));
var _0x3b9c29;
if('number'===typeof _0x1cdff3){
if('loaded'!==_0x138d1d['_state']||_0x138d1d['_playLock'])return _0x138d1d['_queue']['push']({
'event':'rate','action':function(){
_0x138d1d['rate']['apply'](_0x138d1d,_0x38a2c9);

}
}),_0x138d1d;
'undefined'===typeof _0x22c857&&(_0x138d1d['_rate']=_0x1cdff3);
_0x22c857=_0x138d1d['_getSoundIds'](_0x22c857);
for(var _0x1faf20=0x0;
_0x1faf20<_0x22c857['length'];
_0x1faf20++)if(_0x3b9c29=_0x138d1d['_soundById'](_0x22c857[_0x1faf20])){
_0x138d1d['playing'](_0x22c857[_0x1faf20])&&(_0x3b9c29['_rateSeek']=_0x138d1d['seek'](_0x22c857[_0x1faf20]),_0x3b9c29['_playStart']=_0x138d1d['_webAudio']?_0x32add8['ctx']['currentTime']:_0x3b9c29['_playStart']);
_0x3b9c29['_rate']=_0x1cdff3;
_0x138d1d['_webAudio']&&_0x3b9c29['_node']&&_0x3b9c29['_node']['bufferSource']?_0x3b9c29['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x1cdff3,_0x32add8['ctx']['currentTime']):_0x3b9c29['_node']&&(_0x3b9c29['_node']['playbackRate']=_0x1cdff3);
var _0x199f13=_0x138d1d['seek'](_0x22c857[_0x1faf20]),_0x199f13=0x3e8*((_0x138d1d['_sprite'][_0x3b9c29['_sprite']][0x0]+_0x138d1d['_sprite'][_0x3b9c29['_sprite']][0x1])/0x3e8-_0x199f13)/Math['abs'](_0x3b9c29['_rate']);
if(_0x138d1d['_endTimers'][_0x22c857[_0x1faf20]]||!_0x3b9c29['_paused'])_0x138d1d['_clearTimer'](_0x22c857[_0x1faf20]),_0x138d1d['_endTimers'][_0x22c857[_0x1faf20]]=setTimeout(_0x138d1d['_ended']['bind'](_0x138d1d,_0x3b9c29),_0x199f13);
_0x138d1d['_emit']('rate',_0x3b9c29['_id']);

}
}else return(_0x3b9c29=_0x138d1d['_soundById'](_0x22c857))?_0x3b9c29['_rate']:_0x138d1d['_rate'];
return _0x138d1d;

},'seek':function(){
var _0x59e97a=this,_0x1a16bf=arguments,_0x2b08bf,_0x32f79e;
0x0===_0x1a16bf['length']?_0x32f79e=_0x59e97a['_sounds'][0x0]['_id']:0x1===_0x1a16bf['length']?0x0<=_0x59e97a['_getSoundIds']()['indexOf'](_0x1a16bf[0x0])?_0x32f79e=parseInt(_0x1a16bf[0x0],0xa):_0x59e97a['_sounds']['length']&&(_0x32f79e=_0x59e97a['_sounds'][0x0]['_id'],_0x2b08bf=parseFloat(_0x1a16bf[0x0])):0x2===_0x1a16bf['length']&&(_0x2b08bf=parseFloat(_0x1a16bf[0x0]),_0x32f79e=parseInt(_0x1a16bf[0x1],0xa));
if('undefined'===typeof _0x32f79e)return _0x59e97a;
if('loaded'!==_0x59e97a['_state']||_0x59e97a['_playLock'])return _0x59e97a['_queue']['push']({
'event':'seek','action':function(){
_0x59e97a['seek']['apply'](_0x59e97a,_0x1a16bf);

}
}),_0x59e97a;
var _0x2f6f78=_0x59e97a['_soundById'](_0x32f79e);
if(_0x2f6f78)if('number'===typeof _0x2b08bf&&0x0<=_0x2b08bf){
var _0x4efcee=_0x59e97a['playing'](_0x32f79e);
_0x4efcee&&_0x59e97a['pause'](_0x32f79e,!0x0);
_0x2f6f78['_seek']=_0x2b08bf;
_0x2f6f78['_ended']=!0x1;
_0x59e97a['_clearTimer'](_0x32f79e);
!_0x59e97a['_webAudio']&&_0x2f6f78['_node']&&!isNaN(_0x2f6f78['_node']['duration'])&&(_0x2f6f78['_node']['currentTime']=_0x2b08bf);
var _0x2ff4c5=function(){
_0x59e97a['_emit']('seek',_0x32f79e);
_0x4efcee&&_0x59e97a['play'](_0x32f79e,!0x0);

};
if(_0x4efcee&&!_0x59e97a['_webAudio']){
var _0x1a19cc=function(){
_0x59e97a['_playLock']?setTimeout(_0x1a19cc,0x0):_0x2ff4c5();

};
setTimeout(_0x1a19cc,0x0);

}else _0x2ff4c5();

}else return _0x59e97a['_webAudio']?(_0x2b08bf=_0x59e97a['playing'](_0x32f79e)?_0x32add8['ctx']['currentTime']-_0x2f6f78['_playStart']:0x0,_0x2f6f78['_seek']+((_0x2f6f78['_rateSeek']?_0x2f6f78['_rateSeek']-_0x2f6f78['_seek']:0x0)+_0x2b08bf*Math['abs'](_0x2f6f78['_rate']))):_0x2f6f78['_node']['currentTime'];
return _0x59e97a;

},'playing':function(_0xd52e8a){
if('number'===typeof _0xd52e8a)return(_0xd52e8a=this['_soundById'](_0xd52e8a))?!_0xd52e8a['_paused']:!0x1;
for(_0xd52e8a=0x0;
_0xd52e8a<this['_sounds']['length'];
_0xd52e8a++)if(!this['_sounds'][_0xd52e8a]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x4102da){
var _0x595ae5=this['_duration'];
(_0x4102da=this['_soundById'](_0x4102da))&&(_0x595ae5=this['_sprite'][_0x4102da['_sprite']][0x1]/0x3e8);
return _0x595ae5;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x468faf=this['_sounds'],_0x5c81f0=0x0;
_0x5c81f0<_0x468faf['length'];
_0x5c81f0++)_0x468faf[_0x5c81f0]['_paused']||this['stop'](_0x468faf[_0x5c81f0]['_id']),this['_webAudio']||(this['_clearSound'](_0x468faf[_0x5c81f0]['_node']),_0x468faf[_0x5c81f0]['_node']['removeEventListener']('error',_0x468faf[_0x5c81f0]['_errorFn'],!0x1),_0x468faf[_0x5c81f0]['_node']['removeEventListener'](_0x32add8['_canPlayEvent'],_0x468faf[_0x5c81f0]['_loadFn'],!0x1),_0x32add8['_releaseHtml5Audio'](_0x468faf[_0x5c81f0]['_node'])),delete _0x468faf[_0x5c81f0]['_node'],this['_clearTimer'](_0x468faf[_0x5c81f0]['_id']);
_0x5c81f0=_0x32add8['_howls']['indexOf'](this);
0x0<=_0x5c81f0&&_0x32add8['_howls']['splice'](_0x5c81f0,0x1);
_0x468faf=!0x0;
for(_0x5c81f0=0x0;
_0x5c81f0<_0x32add8['_howls']['length'];
_0x5c81f0++)if(_0x32add8['_howls'][_0x5c81f0]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x32add8['_howls'][_0x5c81f0]['_src'])){
_0x468faf=!0x1;
break;

}_0x23281c&&_0x468faf&&delete _0x23281c[this['_src']];
_0x32add8['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x40324c,_0x461b4e,_0x4393e4,_0x230cdd){
_0x40324c=this['_on'+_0x40324c];
'function'===typeof _0x461b4e&&_0x40324c['push'](_0x230cdd?{
'id':_0x4393e4,'fn':_0x461b4e,'once':_0x230cdd
}:{
'id':_0x4393e4,'fn':_0x461b4e
});
return this;

},'off':function(_0x94ad39,_0x29e8d6,_0x5272a0){
var _0x2b3b2f=this['_on'+_0x94ad39],_0x1fb4e3=0x0;
'number'===typeof _0x29e8d6&&(_0x5272a0=_0x29e8d6,_0x29e8d6=null);
if(_0x29e8d6||_0x5272a0)for(_0x1fb4e3=0x0;
_0x1fb4e3<_0x2b3b2f['length'];
_0x1fb4e3++){
if(_0x94ad39=_0x5272a0===_0x2b3b2f[_0x1fb4e3]['id'],_0x29e8d6===_0x2b3b2f[_0x1fb4e3]['fn']&&_0x94ad39||!_0x29e8d6&&_0x94ad39){
_0x2b3b2f['splice'](_0x1fb4e3,0x1);
break;

}
}else if(_0x94ad39)this['_on'+_0x94ad39]=[];
else{
_0x29e8d6=Object['keys'](this);
for(_0x1fb4e3=0x0;
_0x1fb4e3<_0x29e8d6['length'];
_0x1fb4e3++)0x0===_0x29e8d6[_0x1fb4e3]['indexOf']('_on')&&Array['isArray'](this[_0x29e8d6[_0x1fb4e3]])&&(this[_0x29e8d6[_0x1fb4e3]]=[]);

}return this;

},'once':function(_0x41a3f8,_0x4f339d,_0x540e50){
this['on'](_0x41a3f8,_0x4f339d,_0x540e50,0x1);
return this;

},'_emit':function(_0x26623f,_0x40986c,_0x5c2121){
for(var _0x586970=this['_on'+_0x26623f],_0x3aa658=_0x586970['length']-0x1;
0x0<=_0x3aa658;
_0x3aa658--)if(!_0x586970[_0x3aa658]['id']||_0x586970[_0x3aa658]['id']===_0x40986c||'load'===_0x26623f)setTimeout(function(_0x62b049){
_0x62b049['call'](this,_0x40986c,_0x5c2121);

}['bind'](this,_0x586970[_0x3aa658]['fn']),0x0),_0x586970[_0x3aa658]['once']&&this['off'](_0x26623f,_0x586970[_0x3aa658]['fn'],_0x586970[_0x3aa658]['id']);
this['_loadQueue'](_0x26623f);
return this;

},'_loadQueue':function(_0x456d38){
if(0x0<this['_queue']['length']){
var _0x357c9d=this['_queue'][0x0];
_0x357c9d['event']===_0x456d38&&(this['_queue']['shift'](),this['_loadQueue']());
_0x456d38||_0x357c9d['action']();

}return this;

},'_ended':function(_0x16600e){
var _0x42f934=_0x16600e['_sprite'];
if(!this['_webAudio']&&_0x16600e['_node']&&!_0x16600e['_node']['paused']&&!_0x16600e['_node']['ended']&&_0x16600e['_node']['currentTime']<_0x16600e['_stop'])return setTimeout(this['_ended']['bind'](this,_0x16600e),0x64),this;
_0x42f934=!(!_0x16600e['_loop']&&!this['_sprite'][_0x42f934][0x2]);
this['_emit']('end',_0x16600e['_id']);
!this['_webAudio']&&_0x42f934&&this['stop'](_0x16600e['_id'],!0x0)['play'](_0x16600e['_id']);
if(this['_webAudio']&&_0x42f934){
this['_emit']('play',_0x16600e['_id']);
_0x16600e['_seek']=_0x16600e['_start']||0x0;
_0x16600e['_rateSeek']=0x0;
_0x16600e['_playStart']=_0x32add8['ctx']['currentTime'];
var _0x3c1052=0x3e8*(_0x16600e['_stop']-_0x16600e['_start'])/Math['abs'](_0x16600e['_rate']);
this['_endTimers'][_0x16600e['_id']]=setTimeout(this['_ended']['bind'](this,_0x16600e),_0x3c1052);

}this['_webAudio']&&!_0x42f934&&(_0x16600e['_paused']=!0x0,_0x16600e['_ended']=!0x0,_0x16600e['_seek']=_0x16600e['_start']||0x0,_0x16600e['_rateSeek']=0x0,this['_clearTimer'](_0x16600e['_id']),this['_cleanBuffer'](_0x16600e['_node']),_0x32add8['_autoSuspend']());
!this['_webAudio']&&!_0x42f934&&this['stop'](_0x16600e['_id'],!0x0);
return this;

},'_clearTimer':function(_0x4a403e){
if(this['_endTimers'][_0x4a403e]){
if('function'!==typeof this['_endTimers'][_0x4a403e])clearTimeout(this['_endTimers'][_0x4a403e]);
else{
var _0x39bafe=this['_soundById'](_0x4a403e);
_0x39bafe&&_0x39bafe['_node']&&_0x39bafe['_node']['removeEventListener']('ended',this['_endTimers'][_0x4a403e],!0x1);

}delete this['_endTimers'][_0x4a403e];

}return this;

},'_soundById':function(_0xe261de){
for(var _0x1798e6=0x0;
_0x1798e6<this['_sounds']['length'];
_0x1798e6++)if(_0xe261de===this['_sounds'][_0x1798e6]['_id'])return this['_sounds'][_0x1798e6];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x222c8c=0x0;
_0x222c8c<this['_sounds']['length'];
_0x222c8c++)if(this['_sounds'][_0x222c8c]['_ended'])return this['_sounds'][_0x222c8c]['reset']();
return new _0x4c408e(this);

},'_drain':function(){
var _0x5b229a=this['_pool'],_0x481a9f=0x0,_0x13a623=0x0;
if(!(this['_sounds']['length']<_0x5b229a)){
for(_0x13a623=0x0;
_0x13a623<this['_sounds']['length'];
_0x13a623++)this['_sounds'][_0x13a623]['_ended']&&_0x481a9f++;
for(_0x13a623=this['_sounds']['length']-0x1;
0x0<=_0x13a623&&!(_0x481a9f<=_0x5b229a);
_0x13a623--)this['_sounds'][_0x13a623]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x13a623]['_node']&&this['_sounds'][_0x13a623]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x13a623,0x1),_0x481a9f--);

}
},'_getSoundIds':function(_0x3d6aa9){
if('undefined'===typeof _0x3d6aa9){
_0x3d6aa9=[];
for(var _0x4f0db4=0x0;
_0x4f0db4<this['_sounds']['length'];
_0x4f0db4++)_0x3d6aa9['push'](this['_sounds'][_0x4f0db4]['_id']);
return _0x3d6aa9;

}return[_0x3d6aa9];

},'_refreshBuffer':function(_0x1f7d90){
_0x1f7d90['_node']['bufferSource']=_0x32add8['ctx']['createBufferSource']();
_0x1f7d90['_node']['bufferSource']['buffer']=_0x23281c[this['_src']];
_0x1f7d90['_panner']?_0x1f7d90['_node']['bufferSource']['connect'](_0x1f7d90['_panner']):_0x1f7d90['_node']['bufferSource']['connect'](_0x1f7d90['_node']);
if(_0x1f7d90['_node']['bufferSource']['loop']=_0x1f7d90['_loop'])_0x1f7d90['_node']['bufferSource']['loopStart']=_0x1f7d90['_start']||0x0,_0x1f7d90['_node']['bufferSource']['loopEnd']=_0x1f7d90['_stop']||0x0;
_0x1f7d90['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x1f7d90['_rate'],_0x32add8['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x34e978){
var _0x258b4b=_0x32add8['_navigator']&&0x0<=_0x32add8['_navigator']['vendor']['indexOf']('Apple');
if(_0x32add8['_scratchBuffer']&&_0x34e978['bufferSource']&&(_0x34e978['bufferSource']['onended']=null,_0x34e978['bufferSource']['disconnect'](0x0),_0x258b4b))try{
_0x34e978['bufferSource']['buffer']=_0x32add8['_scratchBuffer'];

}catch(_0x5bd29e){

}_0x34e978['bufferSource']=null;
return this;

},'_clearSound':function(_0x296ee6){
/MSIE |Trident\//['test'](_0x32add8['_navigator']&&_0x32add8['_navigator']['userAgent'])||(_0x296ee6['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x4c408e=function(_0x488ff4){
this['_parent']=_0x488ff4;
this['init']();

};
_0x4c408e['prototype']={
'init':function(){
var _0x1efd56=this['_parent'];
this['_muted']=_0x1efd56['_muted'];
this['_loop']=_0x1efd56['_loop'];
this['_volume']=_0x1efd56['_volume'];
this['_rate']=_0x1efd56['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x32add8['_counter'];
_0x1efd56['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x24ad1a=this['_parent'],_0x8531ad=_0x32add8['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x24ad1a['_webAudio']?(this['_node']='undefined'===typeof _0x32add8['ctx']['createGain']?_0x32add8['ctx']['createGainNode']():_0x32add8['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x8531ad,_0x32add8['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x32add8['masterGain'])):_0x32add8['noAudio']||(this['_node']=_0x32add8['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x32add8['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x24ad1a['_src'],this['_node']['preload']=!0x0===_0x24ad1a['_preload']?'auto':_0x24ad1a['_preload'],this['_node']['volume']=_0x8531ad*_0x32add8['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x525d91=this['_parent'];
this['_muted']=_0x525d91['_muted'];
this['_loop']=_0x525d91['_loop'];
this['_volume']=_0x525d91['_volume'];
this['_rate']=_0x525d91['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x32add8['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x1a678a=this['_parent'];
_0x1a678a['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x1a678a['_sprite'])['length']&&(_0x1a678a['_sprite']={
'__default':[0x0,0x3e8*_0x1a678a['_duration']]
});
'loaded'!==_0x1a678a['_state']&&(_0x1a678a['_state']='loaded',_0x1a678a['_emit']('load'),_0x1a678a['_loadQueue']());
this['_node']['removeEventListener'](_0x32add8['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x23281c={

},_0xcfabb1=function(_0x1f9412,_0x22c8bf){
var _0x2f2bf0=function(){
_0x22c8bf['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x15b6d9=function(_0x949451){
_0x949451&&0x0<_0x22c8bf['_sounds']['length']?(_0x23281c[_0x22c8bf['_src']]=_0x949451,_0x75d89f(_0x22c8bf,_0x949451)):_0x2f2bf0();

};
'undefined'!==typeof Promise&&0x1===_0x32add8['ctx']['decodeAudioData']['length']?_0x32add8['ctx']['decodeAudioData'](_0x1f9412)['then'](_0x15b6d9)['catch'](_0x2f2bf0):_0x32add8['ctx']['decodeAudioData'](_0x1f9412,_0x15b6d9,_0x2f2bf0);

},_0x75d89f=function(_0x12a446,_0x3d610b){
_0x3d610b&&!_0x12a446['_duration']&&(_0x12a446['_duration']=_0x3d610b['duration']);
0x0===Object['keys'](_0x12a446['_sprite'])['length']&&(_0x12a446['_sprite']={
'__default':[0x0,0x3e8*_0x12a446['_duration']]
});
'loaded'!==_0x12a446['_state']&&(_0x12a446['_state']='loaded',_0x12a446['_emit']('load'),_0x12a446['_loadQueue']());

},_0x1dc7b7=function(){
if(_0x32add8['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x32add8['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x32add8['ctx']=new webkitAudioContext():_0x32add8['usingWebAudio']=!0x1;

}catch(_0x355815){
_0x32add8['usingWebAudio']=!0x1;

}_0x32add8['ctx']||(_0x32add8['usingWebAudio']=!0x1);
var _0x3a8268=/iP(hone|od|ad)/['test'](_0x32add8['_navigator']&&_0x32add8['_navigator']['platform']),_0x245eb1=_0x32add8['_navigator']&&_0x32add8['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x245eb1=_0x245eb1?parseInt(_0x245eb1[0x1],0xa):null;
_0x3a8268&&_0x245eb1&&0x9>_0x245eb1&&(_0x3a8268=/safari/['test'](_0x32add8['_navigator']&&_0x32add8['_navigator']['userAgent']['toLowerCase']()),_0x32add8['_navigator']&&!_0x3a8268&&(_0x32add8['usingWebAudio']=!0x1));
_0x32add8['usingWebAudio']&&(_0x32add8['masterGain']='undefined'===typeof _0x32add8['ctx']['createGain']?_0x32add8['ctx']['createGainNode']():_0x32add8['ctx']['createGain'](),_0x32add8['masterGain']['gain']['setValueAtTime'](_0x32add8['_muted']?0x0:_0x32add8['_volume'],_0x32add8['ctx']['currentTime']),_0x32add8['masterGain']['connect'](_0x32add8['ctx']['destination']));
_0x32add8['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x32add8,'Howl':_0x3a8159
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x32add8,exports['Howl']=_0x3a8159);
'undefined'!==typeof global?(global['HowlerGlobal']=_0x1fedf9,global['Howler']=_0x32add8,global['Howl']=_0x3a8159,global['Sound']=_0x4c408e):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x1fedf9,window['Howler']=_0x32add8,window['Howl']=_0x3a8159,window['Sound']=_0x4c408e);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x5832a7){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x41bccb=this['_howls']['length']-0x1;
0x0<=_0x41bccb;
_0x41bccb--)this['_howls'][_0x41bccb]['stereo'](_0x5832a7);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x25f2be,_0x1cd51e,_0x238434){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x1cd51e='number'!==typeof _0x1cd51e?this['_pos'][0x1]:_0x1cd51e;
_0x238434='number'!==typeof _0x238434?this['_pos'][0x2]:_0x238434;
if('number'===typeof _0x25f2be)this['_pos']=[_0x25f2be,_0x1cd51e,_0x238434],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x39541c,_0x17e515,_0xf2f2e3,_0x2d28a8,_0x534390,_0x2f51a1){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x585b88=this['_orientation'];
_0x17e515='number'!==typeof _0x17e515?_0x585b88[0x1]:_0x17e515;
_0xf2f2e3='number'!==typeof _0xf2f2e3?_0x585b88[0x2]:_0xf2f2e3;
_0x2d28a8='number'!==typeof _0x2d28a8?_0x585b88[0x3]:_0x2d28a8;
_0x534390='number'!==typeof _0x534390?_0x585b88[0x4]:_0x534390;
_0x2f51a1='number'!==typeof _0x2f51a1?_0x585b88[0x5]:_0x2f51a1;
if('number'===typeof _0x39541c)this['_orientation']=[_0x39541c,_0x17e515,_0xf2f2e3,_0x2d28a8,_0x534390,_0x2f51a1],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x39541c,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x17e515,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0xf2f2e3,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x2d28a8,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x534390,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x2f51a1,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x39541c,_0x17e515,_0xf2f2e3,_0x2d28a8,_0x534390,_0x2f51a1);
else return _0x585b88;
return this;

};
var _0x742aa8=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x191a45){
this['_orientation']=_0x191a45['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x191a45['stereo']||null;
this['_pos']=_0x191a45['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x191a45['coneInnerAngle']?_0x191a45['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x191a45['coneOuterAngle']?_0x191a45['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x191a45['coneOuterGain']?_0x191a45['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x191a45['distanceModel']?_0x191a45['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x191a45['maxDistance']?_0x191a45['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x191a45['panningModel']?_0x191a45['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x191a45['refDistance']?_0x191a45['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x191a45['rolloffFactor']?_0x191a45['rolloffFactor']:0x1
};
this['_onstereo']=_0x191a45['onstereo']?[{
'fn':_0x191a45['onstereo']
}]:[];
this['_onpos']=_0x191a45['onpos']?[{
'fn':_0x191a45['onpos']
}]:[];
this['_onorientation']=_0x191a45['onorientation']?[{
'fn':_0x191a45['onorientation']
}]:[];
return _0x742aa8['call'](this,_0x191a45);

};
Howl['prototype']['stereo']=function(_0x41bbce,_0x2b16cb){
var _0x514538=this;
if(!_0x514538['_webAudio'])return _0x514538;
if('loaded'!==_0x514538['_state'])return _0x514538['_queue']['push']({
'event':'stereo','action':function(){
_0x514538['stereo'](_0x41bbce,_0x2b16cb);

}
}),_0x514538;
var _0x572fd6='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x2b16cb)if('number'===typeof _0x41bbce)_0x514538['_stereo']=_0x41bbce,_0x514538['_pos']=[_0x41bbce,0x0,0x0];
else return _0x514538['_stereo'];
for(var _0x4d7b64=_0x514538['_getSoundIds'](_0x2b16cb),_0x8ef82e=0x0;
_0x8ef82e<_0x4d7b64['length'];
_0x8ef82e++){
var _0x2e580b=_0x514538['_soundById'](_0x4d7b64[_0x8ef82e]);
if(_0x2e580b)if('number'===typeof _0x41bbce)_0x2e580b['_stereo']=_0x41bbce,_0x2e580b['_pos']=[_0x41bbce,0x0,0x0],_0x2e580b['_node']&&(_0x2e580b['_pannerAttr']['panningModel']='equalpower',(!_0x2e580b['_panner']||!_0x2e580b['_panner']['pan'])&&_0x234e32(_0x2e580b,_0x572fd6),'spatial'===_0x572fd6?'undefined'!==typeof _0x2e580b['_panner']['positionX']?(_0x2e580b['_panner']['positionX']['setValueAtTime'](_0x41bbce,Howler['ctx']['currentTime']),_0x2e580b['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x2e580b['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x2e580b['_panner']['setPosition'](_0x41bbce,0x0,0x0):_0x2e580b['_panner']['pan']['setValueAtTime'](_0x41bbce,Howler['ctx']['currentTime'])),_0x514538['_emit']('stereo',_0x2e580b['_id']);
else return _0x2e580b['_stereo'];

}return _0x514538;

};
Howl['prototype']['pos']=function(_0x329cf3,_0x49c470,_0x1e089b,_0x18324c){
var _0xd774eb=this;
if(!_0xd774eb['_webAudio'])return _0xd774eb;
if('loaded'!==_0xd774eb['_state'])return _0xd774eb['_queue']['push']({
'event':'pos','action':function(){
_0xd774eb['pos'](_0x329cf3,_0x49c470,_0x1e089b,_0x18324c);

}
}),_0xd774eb;
_0x49c470='number'!==typeof _0x49c470?0x0:_0x49c470;
_0x1e089b='number'!==typeof _0x1e089b?-0.5:_0x1e089b;
if('undefined'===typeof _0x18324c)if('number'===typeof _0x329cf3)_0xd774eb['_pos']=[_0x329cf3,_0x49c470,_0x1e089b];
else return _0xd774eb['_pos'];
for(var _0x1e7772=_0xd774eb['_getSoundIds'](_0x18324c),_0xb2f059=0x0;
_0xb2f059<_0x1e7772['length'];
_0xb2f059++){
var _0x488ca8=_0xd774eb['_soundById'](_0x1e7772[_0xb2f059]);
if(_0x488ca8)if('number'===typeof _0x329cf3)_0x488ca8['_pos']=[_0x329cf3,_0x49c470,_0x1e089b],_0x488ca8['_node']&&((!_0x488ca8['_panner']||_0x488ca8['_panner']['pan'])&&_0x234e32(_0x488ca8,'spatial'),'undefined'!==typeof _0x488ca8['_panner']['positionX']?(_0x488ca8['_panner']['positionX']['setValueAtTime'](_0x329cf3,Howler['ctx']['currentTime']),_0x488ca8['_panner']['positionY']['setValueAtTime'](_0x49c470,Howler['ctx']['currentTime']),_0x488ca8['_panner']['positionZ']['setValueAtTime'](_0x1e089b,Howler['ctx']['currentTime'])):_0x488ca8['_panner']['setPosition'](_0x329cf3,_0x49c470,_0x1e089b)),_0xd774eb['_emit']('pos',_0x488ca8['_id']);
else return _0x488ca8['_pos'];

}return _0xd774eb;

};
Howl['prototype']['orientation']=function(_0x43b3f4,_0x86210,_0xb78bf9,_0x5adafe){
var _0x3c61d9=this;
if(!_0x3c61d9['_webAudio'])return _0x3c61d9;
if('loaded'!==_0x3c61d9['_state'])return _0x3c61d9['_queue']['push']({
'event':'orientation','action':function(){
_0x3c61d9['orientation'](_0x43b3f4,_0x86210,_0xb78bf9,_0x5adafe);

}
}),_0x3c61d9;
_0x86210='number'!==typeof _0x86210?_0x3c61d9['_orientation'][0x1]:_0x86210;
_0xb78bf9='number'!==typeof _0xb78bf9?_0x3c61d9['_orientation'][0x2]:_0xb78bf9;
if('undefined'===typeof _0x5adafe)if('number'===typeof _0x43b3f4)_0x3c61d9['_orientation']=[_0x43b3f4,_0x86210,_0xb78bf9];
else return _0x3c61d9['_orientation'];
for(var _0x1969ea=_0x3c61d9['_getSoundIds'](_0x5adafe),_0x100dcb=0x0;
_0x100dcb<_0x1969ea['length'];
_0x100dcb++){
var _0x29f39c=_0x3c61d9['_soundById'](_0x1969ea[_0x100dcb]);
if(_0x29f39c)if('number'===typeof _0x43b3f4)_0x29f39c['_orientation']=[_0x43b3f4,_0x86210,_0xb78bf9],_0x29f39c['_node']&&(_0x29f39c['_panner']||(_0x29f39c['_pos']||(_0x29f39c['_pos']=_0x3c61d9['_pos']||[0x0,0x0,-0.5]),_0x234e32(_0x29f39c,'spatial')),'undefined'!==typeof _0x29f39c['_panner']['orientationX']?(_0x29f39c['_panner']['orientationX']['setValueAtTime'](_0x43b3f4,Howler['ctx']['currentTime']),_0x29f39c['_panner']['orientationY']['setValueAtTime'](_0x86210,Howler['ctx']['currentTime']),_0x29f39c['_panner']['orientationZ']['setValueAtTime'](_0xb78bf9,Howler['ctx']['currentTime'])):_0x29f39c['_panner']['setOrientation'](_0x43b3f4,_0x86210,_0xb78bf9)),_0x3c61d9['_emit']('orientation',_0x29f39c['_id']);
else return _0x29f39c['_orientation'];

}return _0x3c61d9;

};
Howl['prototype']['pannerAttr']=function(){
var _0x401c28=arguments,_0x5bc2d6,_0x357f4c;
if(!this['_webAudio'])return this;
if(0x0===_0x401c28['length'])return this['_pannerAttr'];
if(0x1===_0x401c28['length'])if('object'===typeof _0x401c28[0x0])_0x5bc2d6=_0x401c28[0x0],'undefined'===typeof _0x357f4c&&(_0x5bc2d6['pannerAttr']||(_0x5bc2d6['pannerAttr']={
'coneInnerAngle':_0x5bc2d6['coneInnerAngle'],'coneOuterAngle':_0x5bc2d6['coneOuterAngle'],'coneOuterGain':_0x5bc2d6['coneOuterGain'],'distanceModel':_0x5bc2d6['distanceModel'],'maxDistance':_0x5bc2d6['maxDistance'],'refDistance':_0x5bc2d6['refDistance'],'rolloffFactor':_0x5bc2d6['rolloffFactor'],'panningModel':_0x5bc2d6['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x5bc2d6['pannerAttr']['coneInnerAngle']?_0x5bc2d6['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x5bc2d6['pannerAttr']['coneOuterAngle']?_0x5bc2d6['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x5bc2d6['pannerAttr']['coneOuterGain']?_0x5bc2d6['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x5bc2d6['pannerAttr']['distanceModel']?_0x5bc2d6['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x5bc2d6['pannerAttr']['maxDistance']?_0x5bc2d6['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x5bc2d6['pannerAttr']['refDistance']?_0x5bc2d6['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x5bc2d6['pannerAttr']['rolloffFactor']?_0x5bc2d6['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x5bc2d6['pannerAttr']['panningModel']?_0x5bc2d6['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x401c28=this['_soundById'](parseInt(_0x401c28[0x0],0xa)))?_0x401c28['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x401c28['length']&&(_0x5bc2d6=_0x401c28[0x0],_0x357f4c=parseInt(_0x401c28[0x1],0xa));
_0x357f4c=this['_getSoundIds'](_0x357f4c);
for(var _0x428aeb=0x0;
_0x428aeb<_0x357f4c['length'];
_0x428aeb++)if(_0x401c28=this['_soundById'](_0x357f4c[_0x428aeb])){
var _0x4fe678=_0x401c28['_pannerAttr'],_0x4fe678={
'coneInnerAngle':'undefined'!==typeof _0x5bc2d6['coneInnerAngle']?_0x5bc2d6['coneInnerAngle']:_0x4fe678['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x5bc2d6['coneOuterAngle']?_0x5bc2d6['coneOuterAngle']:_0x4fe678['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x5bc2d6['coneOuterGain']?_0x5bc2d6['coneOuterGain']:_0x4fe678['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x5bc2d6['distanceModel']?_0x5bc2d6['distanceModel']:_0x4fe678['distanceModel'],'maxDistance':'undefined'!==typeof _0x5bc2d6['maxDistance']?_0x5bc2d6['maxDistance']:_0x4fe678['maxDistance'],'refDistance':'undefined'!==typeof _0x5bc2d6['refDistance']?_0x5bc2d6['refDistance']:_0x4fe678['refDistance'],'rolloffFactor':'undefined'!==typeof _0x5bc2d6['rolloffFactor']?_0x5bc2d6['rolloffFactor']:_0x4fe678['rolloffFactor'],'panningModel':'undefined'!==typeof _0x5bc2d6['panningModel']?_0x5bc2d6['panningModel']:_0x4fe678['panningModel']
},_0x2ceabc=_0x401c28['_panner'];
_0x2ceabc?(_0x2ceabc['coneInnerAngle']=_0x4fe678['coneInnerAngle'],_0x2ceabc['coneOuterAngle']=_0x4fe678['coneOuterAngle'],_0x2ceabc['coneOuterGain']=_0x4fe678['coneOuterGain'],_0x2ceabc['distanceModel']=_0x4fe678['distanceModel'],_0x2ceabc['maxDistance']=_0x4fe678['maxDistance'],_0x2ceabc['refDistance']=_0x4fe678['refDistance'],_0x2ceabc['rolloffFactor']=_0x4fe678['rolloffFactor'],_0x2ceabc['panningModel']=_0x4fe678['panningModel']):(_0x401c28['_pos']||(_0x401c28['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x234e32(_0x401c28,'spatial'));

}return this;

};
var _0x4c6db1=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x13d661=this['_parent'];
this['_orientation']=_0x13d661['_orientation'];
this['_stereo']=_0x13d661['_stereo'];
this['_pos']=_0x13d661['_pos'];
this['_pannerAttr']=_0x13d661['_pannerAttr'];
_0x4c6db1['call'](this);
this['_stereo']?_0x13d661['stereo'](this['_stereo']):this['_pos']&&_0x13d661['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0xc16e6=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x3cda0c=this['_parent'];
this['_orientation']=_0x3cda0c['_orientation'];
this['_stereo']=_0x3cda0c['_stereo'];
this['_pos']=_0x3cda0c['_pos'];
this['_pannerAttr']=_0x3cda0c['_pannerAttr'];
this['_stereo']?_0x3cda0c['stereo'](this['_stereo']):this['_pos']?_0x3cda0c['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x3cda0c['_refreshBuffer'](this));
return _0xc16e6['call'](this);

};
var _0x234e32=function(_0x4890e6,_0x2c9118){
'spatial'===(_0x2c9118||'spatial')?(_0x4890e6['_panner']=Howler['ctx']['createPanner'](),_0x4890e6['_panner']['coneInnerAngle']=_0x4890e6['_pannerAttr']['coneInnerAngle'],_0x4890e6['_panner']['coneOuterAngle']=_0x4890e6['_pannerAttr']['coneOuterAngle'],_0x4890e6['_panner']['coneOuterGain']=_0x4890e6['_pannerAttr']['coneOuterGain'],_0x4890e6['_panner']['distanceModel']=_0x4890e6['_pannerAttr']['distanceModel'],_0x4890e6['_panner']['maxDistance']=_0x4890e6['_pannerAttr']['maxDistance'],_0x4890e6['_panner']['refDistance']=_0x4890e6['_pannerAttr']['refDistance'],_0x4890e6['_panner']['rolloffFactor']=_0x4890e6['_pannerAttr']['rolloffFactor'],_0x4890e6['_panner']['panningModel']=_0x4890e6['_pannerAttr']['panningModel'],'undefined'!==typeof _0x4890e6['_panner']['positionX']?(_0x4890e6['_panner']['positionX']['setValueAtTime'](_0x4890e6['_pos'][0x0],Howler['ctx']['currentTime']),_0x4890e6['_panner']['positionY']['setValueAtTime'](_0x4890e6['_pos'][0x1],Howler['ctx']['currentTime']),_0x4890e6['_panner']['positionZ']['setValueAtTime'](_0x4890e6['_pos'][0x2],Howler['ctx']['currentTime'])):_0x4890e6['_panner']['setPosition'](_0x4890e6['_pos'][0x0],_0x4890e6['_pos'][0x1],_0x4890e6['_pos'][0x2]),'undefined'!==typeof _0x4890e6['_panner']['orientationX']?(_0x4890e6['_panner']['orientationX']['setValueAtTime'](_0x4890e6['_orientation'][0x0],Howler['ctx']['currentTime']),_0x4890e6['_panner']['orientationY']['setValueAtTime'](_0x4890e6['_orientation'][0x1],Howler['ctx']['currentTime']),_0x4890e6['_panner']['orientationZ']['setValueAtTime'](_0x4890e6['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x4890e6['_panner']['setOrientation'](_0x4890e6['_orientation'][0x0],_0x4890e6['_orientation'][0x1],_0x4890e6['_orientation'][0x2])):(_0x4890e6['_panner']=Howler['ctx']['createStereoPanner'](),_0x4890e6['_panner']['pan']['setValueAtTime'](_0x4890e6['_stereo'],Howler['ctx']['currentTime']));
_0x4890e6['_panner']['connect'](_0x4890e6['_node']);
_0x4890e6['_paused']||_0x4890e6['_parent']['pause'](_0x4890e6['_id'],!0x0)['play'](_0x4890e6['_id'],!0x0);

};

}());
!function(_0x225a61,_0x35860f){
'object'==typeof exports&&'undefined'!=typeof module?_0x35860f():'function'==typeof define&&define['amd']?define(_0x35860f):_0x35860f();

}(0x0,function(){
function _0x470442(_0x3687f6){
var _0x3db0bb=this['constructor'];
return this['then'](function(_0x316d41){
return _0x3db0bb['resolve'](_0x3687f6())['then'](function(){
return _0x316d41;

});

},function(_0x5ed3e0){
return _0x3db0bb['resolve'](_0x3687f6())['then'](function(){
return _0x3db0bb['reject'](_0x5ed3e0);

});

});

}function _0x7d4777(){

}function _0x204c25(_0x5158e3){
if(!(this instanceof _0x204c25))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x5158e3)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x194305(_0x5158e3,this);

}function _0x3fd755(_0x47cf19,_0x760e60){
for(;
0x3===_0x47cf19['_state'];
)_0x47cf19=_0x47cf19['_value'];
0x0!==_0x47cf19['_state']?(_0x47cf19['_handled']=!0x0,_0x204c25['_immediateFn'](function(){
var _0x2fbc55=0x1===_0x47cf19['_state']?_0x760e60['onFulfilled']:_0x760e60['onRejected'];
if(null!==_0x2fbc55){
var _0x3d5ed6;
try{
_0x3d5ed6=_0x2fbc55(_0x47cf19['_value']);

}catch(_0x1370dd){
return void _0xe81ecf(_0x760e60['promise'],_0x1370dd);

}_0x577aa4(_0x760e60['promise'],_0x3d5ed6);

}else(0x1===_0x47cf19['_state']?_0x577aa4:_0xe81ecf)(_0x760e60['promise'],_0x47cf19['_value']);

})):_0x47cf19['_deferreds']['push'](_0x760e60);

}function _0x577aa4(_0x46898b,_0x228f3c){
try{
if(_0x228f3c===_0x46898b)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x228f3c&&('object'==typeof _0x228f3c||'function'==typeof _0x228f3c)){
var _0x2b1d2f=_0x228f3c['then'];
if(_0x228f3c instanceof _0x204c25)return _0x46898b['_state']=0x3,_0x46898b['_value']=_0x228f3c,void _0x19c667(_0x46898b);
if('function'==typeof _0x2b1d2f)return void _0x194305(function(){
_0x2b1d2f['apply'](_0x228f3c,arguments);

},_0x46898b);

}_0x46898b['_state']=0x1;
_0x46898b['_value']=_0x228f3c;
_0x19c667(_0x46898b);

}catch(_0x39fc29){
_0xe81ecf(_0x46898b,_0x39fc29);

}
}function _0xe81ecf(_0x490589,_0x25a048){
_0x490589['_state']=0x2;
_0x490589['_value']=_0x25a048;
_0x19c667(_0x490589);

}function _0x19c667(_0x2e209f){
0x2===_0x2e209f['_state']&&0x0===_0x2e209f['_deferreds']['length']&&_0x204c25['_immediateFn'](function(){
_0x2e209f['_handled']||_0x204c25['_unhandledRejectionFn'](_0x2e209f['_value']);

});
for(var _0x50a3d1=0x0,_0x28c6b3=_0x2e209f['_deferreds']['length'];
_0x28c6b3>_0x50a3d1;
_0x50a3d1++)_0x3fd755(_0x2e209f,_0x2e209f['_deferreds'][_0x50a3d1]);
_0x2e209f['_deferreds']=null;

}function _0x194305(_0x4fc40b,_0x43faae){
var _0x2f182d=!0x1;
try{
_0x4fc40b(function(_0x5bba37){
_0x2f182d||(_0x2f182d=!0x0,_0x577aa4(_0x43faae,_0x5bba37));

},function(_0x52ac86){
_0x2f182d||(_0x2f182d=!0x0,_0xe81ecf(_0x43faae,_0x52ac86));

});

}catch(_0x1876dc){
_0x2f182d||(_0x2f182d=!0x0,_0xe81ecf(_0x43faae,_0x1876dc));

}
}var _0x38b722=setTimeout;
_0x204c25['prototype']['catch']=function(_0x2759f6){
return this['then'](null,_0x2759f6);

};
_0x204c25['prototype']['then']=function(_0x597a0c,_0x2c82b2){
var _0x58ff46=new this['constructor'](_0x7d4777);
return _0x3fd755(this,new function(_0xe54589,_0x166c56,_0x310b7c){
this['onFulfilled']='function'==typeof _0xe54589?_0xe54589:null;
this['onRejected']='function'==typeof _0x166c56?_0x166c56:null;
this['promise']=_0x310b7c;

}(_0x597a0c,_0x2c82b2,_0x58ff46)),_0x58ff46;

};
_0x204c25['prototype']['finally']=_0x470442;
_0x204c25['all']=function(_0x347cca){
return new _0x204c25(function(_0x7e723d,_0x2e09b7){
function _0x3f2725(_0x43ded8,_0x460c52){
try{
if(_0x460c52&&('object'==typeof _0x460c52||'function'==typeof _0x460c52)){
var _0x16a81c=_0x460c52['then'];
if('function'==typeof _0x16a81c)return void _0x16a81c['call'](_0x460c52,function(_0xee713){
_0x3f2725(_0x43ded8,_0xee713);

},_0x2e09b7);

}_0x455e51[_0x43ded8]=_0x460c52;
0x0==--_0x3ec90b&&_0x7e723d(_0x455e51);

}catch(_0x598f56){
_0x2e09b7(_0x598f56);

}
}if(!_0x347cca||'undefined'==typeof _0x347cca['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x455e51=Array['prototype']['slice']['call'](_0x347cca);
if(0x0===_0x455e51['length'])return _0x7e723d([]);
for(var _0x3ec90b=_0x455e51['length'],_0x1aa495=0x0;
_0x455e51['length']>_0x1aa495;
_0x1aa495++)_0x3f2725(_0x1aa495,_0x455e51[_0x1aa495]);

});

};
_0x204c25['resolve']=function(_0x41442e){
return _0x41442e&&'object'==typeof _0x41442e&&_0x41442e['constructor']===_0x204c25?_0x41442e:new _0x204c25(function(_0x2d9cc6){
_0x2d9cc6(_0x41442e);

});

};
_0x204c25['reject']=function(_0x151f60){
return new _0x204c25(function(_0x2da8d1,_0x1322e9){
_0x1322e9(_0x151f60);

});

};
_0x204c25['race']=function(_0x2fe474){
return new _0x204c25(function(_0x53ef71,_0x5c0368){
for(var _0x54b15b=0x0,_0x32df39=_0x2fe474['length'];
_0x32df39>_0x54b15b;
_0x54b15b++)_0x2fe474[_0x54b15b]['then'](_0x53ef71,_0x5c0368);

});

};
_0x204c25['_immediateFn']='function'==typeof setImmediate&&function(_0x292140){
setImmediate(_0x292140);

}||function(_0x4aa632){
_0x38b722(_0x4aa632,0x0);

};
_0x204c25['_unhandledRejectionFn']=function(_0x1dfd8e){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x1dfd8e);

};
var _0x53421e=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x53421e?_0x53421e['Promise']['prototype']['finally']||(_0x53421e['Promise']['prototype']['finally']=_0x470442):_0x53421e['Promise']=_0x204c25;

});
(function(){
var _0x5c5c95=function(){
var _0x47be0b=!![];
return function(_0xeba256,_0x3f9b46){
var _0x5b2bf8=_0x47be0b?function(){
if(_0x3f9b46){
var _0x3c29f1=_0x3f9b46['apply'](_0xeba256,arguments);
_0x3f9b46=null;
return _0x3c29f1;

}
}:function(){

};
_0x47be0b=![];
return _0x5b2bf8;

};

}();
var _0x5df95e=_0x5c5c95(this,function(){
var _0xc817b5;
try{
var _0x20ac0a=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0xc817b5=_0x20ac0a();

}catch(_0x47f13b){
_0xc817b5=window;

}var _0x165258=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x5d677b=0x0;
_0x5d677b<0x3e8;
_0x5d677b--){
var _0x1cc18b=_0x5d677b>0x0;
switch(_0x1cc18b){
case!![]:return this['item']+'_'+this['value']+'_'+_0x5d677b;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x3a7244=new RegExp('[MizvGlpbIBhDRLpBbGYSGizPXgBxACYlqZpSRgEMISgTADLGHGNX]','g');
var _0x2042a2='cMdn-ifazcvGltpbIBohDry.RLpmarkBbGetYjSGizPXgsB.xcoAmCYlqZpSRgEMISgTADLGHGNX'['replace'](_0x3a7244,'')['split'](';
');
var _0x26e88f;
var _0x47f265;
var _0x389816;
var _0x3ae029;
for(var _0x3c66e6 in _0xc817b5){
if(_0x3c66e6['length']==0x8&&_0x3c66e6['charCodeAt'](0x7)==0x74&&_0x3c66e6['charCodeAt'](0x5)==0x65&&_0x3c66e6['charCodeAt'](0x3)==0x75&&_0x3c66e6['charCodeAt'](0x0)==0x64){
_0x26e88f=_0x3c66e6;
break;

}
}for(var _0x54a200 in _0xc817b5[_0x26e88f]){
if(_0x54a200['length']==0x6&&_0x54a200['charCodeAt'](0x5)==0x6e&&_0x54a200['charCodeAt'](0x0)==0x64){
_0x47f265=_0x54a200;
break;

}
}if(!('~'>_0x47f265)){
for(var _0x2bb435 in _0xc817b5[_0x26e88f]){
if(_0x2bb435['length']==0x8&&_0x2bb435['charCodeAt'](0x7)==0x6e&&_0x2bb435['charCodeAt'](0x0)==0x6c){
_0x389816=_0x2bb435;
break;

}
}for(var _0x106511 in _0xc817b5[_0x26e88f][_0x389816]){
if(_0x106511['length']==0x8&&_0x106511['charCodeAt'](0x7)==0x65&&_0x106511['charCodeAt'](0x0)==0x68){
_0x3ae029=_0x106511;
break;

}
}
}if(!_0x26e88f||!_0xc817b5[_0x26e88f]){
return;

}var _0x3f49ae=_0xc817b5[_0x26e88f][_0x47f265];
var _0xe3b191=!!_0xc817b5[_0x26e88f][_0x389816]&&_0xc817b5[_0x26e88f][_0x389816][_0x3ae029];
var _0x32afb7=_0x3f49ae||_0xe3b191;
if(!_0x32afb7){
return;

}var _0xfd92e=![];
for(var _0xee6b16=0x0;
_0xee6b16<_0x2042a2['length'];
_0xee6b16++){
var _0x47f265=_0x2042a2[_0xee6b16];
var _0x1aca98=_0x32afb7['length']-_0x47f265['length'];
var _0x1bc940=_0x32afb7['indexOf'](_0x47f265,_0x1aca98);
var _0x1601d7=_0x1bc940!==-0x1&&_0x1bc940===_0x1aca98;
if(_0x1601d7){
if(_0x32afb7['length']==_0x47f265['length']||_0x47f265['indexOf']('.')===0x0){
_0xfd92e=!![];

}
}
}else{
return;

}_0x165258();

});
_0x5df95e();
function _0x2dcad9(_0x42333a,_0x10b94c){
document['addEventListener']?_0x42333a['addEventListener']('scroll',_0x10b94c,!0x1):_0x42333a['attachEvent']('scroll',_0x10b94c);

}function _0x5bf419(_0x4f5d86){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x4f5d86));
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

}function _0x8517c8(_0x48b7f9,_0x11e930){
_0x48b7f9['a']['style']['cssText']='max-width:none;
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
font:'+_0x11e930+';
';

}function _0x31dfc1(_0x33aa6b){
var _0x1b9088=_0x33aa6b['a']['offsetWidth'],_0x3d72d1=_0x1b9088+0x64;
_0x33aa6b['f']['style']['width']=_0x3d72d1+'px';
_0x33aa6b['c']['scrollLeft']=_0x3d72d1;
_0x33aa6b['b']['scrollLeft']=_0x33aa6b['b']['scrollWidth']+0x64;
return _0x33aa6b['g']!==_0x1b9088?(_0x33aa6b['g']=_0x1b9088,!0x0):!0x1;

}function _0x348627(_0x4402c3,_0x186698){
function _0x1ff049(){
var _0xeacf2d=_0x540fe7;
_0x31dfc1(_0xeacf2d)&&_0xeacf2d['a']['parentNode']&&_0x186698(_0xeacf2d['g']);

}var _0x540fe7=_0x4402c3;
_0x2dcad9(_0x4402c3['b'],_0x1ff049);
_0x2dcad9(_0x4402c3['c'],_0x1ff049);
_0x31dfc1(_0x4402c3);

}function _0xc5b67b(_0x4ded56,_0x2f5630){
var _0x4e75f9=_0x2f5630||{

};
this['family']=_0x4ded56;
this['style']=_0x4e75f9['style']||'normal';
this['weight']=_0x4e75f9['weight']||'normal';
this['stretch']=_0x4e75f9['stretch']||'normal';

}function _0x49424b(){
null===_0x1a4ddf&&(_0x1a4ddf=!!document['fonts']);
return _0x1a4ddf;

}function _0x3e9542(){
if(null===_0x564035){
var _0x11a698=document['createElement']('div');
try{
_0x11a698['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x13f217){

}_0x564035=''!==_0x11a698['style']['font'];

}return _0x564035;

}function _0x215c67(_0x15b65f,_0x201ed4){
return[_0x15b65f['style'],_0x15b65f['weight'],_0x3e9542()?_0x15b65f['stretch']:'','100px',_0x201ed4]['join']('\x20');

}var _0x4bef5c=null,_0xfb6dd0=null,_0x564035=null,_0x1a4ddf=null;
_0xc5b67b['prototype']['load']=function(_0x2722ae,_0x5ad4a8){
var _0x3d695c=this,_0x3901b4=_0x2722ae||'BESbswy',_0x5656f9=0x0,_0x4d2eae=_0x5ad4a8||0xbb8,_0x4cfa2e=new Date()['getTime']();
return new Promise(function(_0x17260f,_0x44fa26){
var _0xc34dd2;
if(_0xc34dd2=_0x49424b())null===_0xfb6dd0&&(_0x49424b()&&/Apple/['test'](window['navigator']['vendor'])?(_0xc34dd2=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0xfb6dd0=!!_0xc34dd2&&0x25b>parseInt(_0xc34dd2[0x1],0xa)):_0xfb6dd0=!0x1),_0xc34dd2=!_0xfb6dd0;
if(_0xc34dd2){
_0xc34dd2=new Promise(function(_0x2f76c2,_0x598358){
function _0x2d01eb(){
new Date()['getTime']()-_0x4cfa2e>=_0x4d2eae?_0x598358(Error(''+_0x4d2eae+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x215c67(_0x3d695c,'\x22'+_0x3d695c['family']+'\x22'),_0x3901b4)['then'](function(_0x57f7b6){
0x1<=_0x57f7b6['length']?_0x2f76c2():setTimeout(_0x2d01eb,0x19);

},_0x598358);

}_0x2d01eb();

});
var _0x374e92=new Promise(function(_0x475fd3,_0x25958f){
_0x5656f9=setTimeout(function(){
_0x25958f(Error(''+_0x4d2eae+'ms\x20timeout\x20exceeded'));

},_0x4d2eae);

});
Promise['race']([_0x374e92,_0xc34dd2])['then'](function(){
clearTimeout(_0x5656f9);
_0x17260f(_0x3d695c);

},_0x44fa26);

}else{
var _0x58f639=function(){
function _0xac3df1(){
var _0x5b3898;
if(_0x5b3898=-0x1!=_0x1a2d0e&&-0x1!=_0x2924f3||-0x1!=_0x1a2d0e&&-0x1!=_0x51f69a||-0x1!=_0x2924f3&&-0x1!=_0x51f69a)(_0x5b3898=_0x1a2d0e!=_0x2924f3&&_0x1a2d0e!=_0x51f69a&&_0x2924f3!=_0x51f69a)||(null===_0x4bef5c&&(_0x5b3898=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x4bef5c=!!_0x5b3898&&(0x218>parseInt(_0x5b3898[0x1],0xa)||0x218===parseInt(_0x5b3898[0x1],0xa)&&0xb>=parseInt(_0x5b3898[0x2],0xa))),_0x5b3898=_0x4bef5c&&(_0x1a2d0e==_0x3e9acd&&_0x2924f3==_0x3e9acd&&_0x51f69a==_0x3e9acd||_0x1a2d0e==_0x38e7fd&&_0x2924f3==_0x38e7fd&&_0x51f69a==_0x38e7fd||_0x1a2d0e==_0x1dbb07&&_0x2924f3==_0x1dbb07&&_0x51f69a==_0x1dbb07)),_0x5b3898=!_0x5b3898;
_0x5b3898&&(_0x445447['parentNode']&&_0x445447['parentNode']['removeChild'](_0x445447),clearTimeout(_0x5656f9),_0x17260f(_0x3d695c));

}function _0xad16c0(){
if(new Date()['getTime']()-_0x4cfa2e>=_0x4d2eae)_0x445447['parentNode']&&_0x445447['parentNode']['removeChild'](_0x445447),_0x44fa26(Error(''+_0x4d2eae+'ms\x20timeout\x20exceeded'));
else{
var _0xdc4081=document['hidden'];
if(!0x0===_0xdc4081||void 0x0===_0xdc4081)_0x1a2d0e=_0x5f12be['a']['offsetWidth'],_0x2924f3=_0x3ea8e4['a']['offsetWidth'],_0x51f69a=_0x5d6f2a['a']['offsetWidth'],_0xac3df1();
_0x5656f9=setTimeout(_0xad16c0,0x32);

}
}var _0x5f12be=new _0x5bf419(_0x3901b4),_0x3ea8e4=new _0x5bf419(_0x3901b4),_0x5d6f2a=new _0x5bf419(_0x3901b4),_0x1a2d0e=-0x1,_0x2924f3=-0x1,_0x51f69a=-0x1,_0x3e9acd=-0x1,_0x38e7fd=-0x1,_0x1dbb07=-0x1,_0x445447=document['createElement']('div');
_0x445447['dir']='ltr';
_0x8517c8(_0x5f12be,_0x215c67(_0x3d695c,'sans-serif'));
_0x8517c8(_0x3ea8e4,_0x215c67(_0x3d695c,'serif'));
_0x8517c8(_0x5d6f2a,_0x215c67(_0x3d695c,'monospace'));
_0x445447['appendChild'](_0x5f12be['a']);
_0x445447['appendChild'](_0x3ea8e4['a']);
_0x445447['appendChild'](_0x5d6f2a['a']);
document['body']['appendChild'](_0x445447);
_0x3e9acd=_0x5f12be['a']['offsetWidth'];
_0x38e7fd=_0x3ea8e4['a']['offsetWidth'];
_0x1dbb07=_0x5d6f2a['a']['offsetWidth'];
_0xad16c0();
_0x348627(_0x5f12be,function(_0x23a8f0){
_0x1a2d0e=_0x23a8f0;
_0xac3df1();

});
_0x8517c8(_0x5f12be,_0x215c67(_0x3d695c,'\x22'+_0x3d695c['family']+'\x22,sans-serif'));
_0x348627(_0x3ea8e4,function(_0x3893d9){
_0x2924f3=_0x3893d9;
_0xac3df1();

});
_0x8517c8(_0x3ea8e4,_0x215c67(_0x3d695c,'\x22'+_0x3d695c['family']+'\x22,serif'));
_0x348627(_0x5d6f2a,function(_0x4a6d2b){
_0x51f69a=_0x4a6d2b;
_0xac3df1();

});
_0x8517c8(_0x5d6f2a,_0x215c67(_0x3d695c,'\x22'+_0x3d695c['family']+'\x22,monospace'));

};
document['body']?_0x58f639():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x1ce7eb(){
document['removeEventListener']('DOMContentLoaded',_0x1ce7eb);
_0x58f639();

}):document['attachEvent']('onreadystatechange',function _0x123940(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x123940),_0x58f639();

});

}
});

};
'object'===typeof module?module['exports']=_0xc5b67b:(window['FontFaceObserver']=_0xc5b67b,window['FontFaceObserver']['prototype']['load']=_0xc5b67b['prototype']['load']);

}());
(function(_0x21f4e6){
Number['prototype']['map']=function(_0x234b79,_0x483d20,_0x2ad3e7,_0x19d6fa){
return _0x2ad3e7+(_0x19d6fa-_0x2ad3e7)*((this-_0x234b79)/(_0x483d20-_0x234b79));

};
Number['prototype']['limit']=function(_0x30c5c3,_0x1b59bf){
return Math['min'](_0x1b59bf,Math['max'](_0x30c5c3,this));

};
Number['prototype']['round']=function(_0x2612e1){
_0x2612e1=Math['pow'](0xa,_0x2612e1||0x0);
return Math['round'](this*_0x2612e1)/_0x2612e1;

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
Array['prototype']['erase']=function(_0x5a75ac){
for(var _0x519f79=this['length'];
_0x519f79--;
)this[_0x519f79]===_0x5a75ac&&this['splice'](_0x519f79,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x28323b){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x1520ba=Array['prototype']['slice']['call'](arguments,0x1),_0x3f6a55=this,_0x173073=function(){

},_0x3424a4=function(){
return _0x3f6a55['apply'](this instanceof _0x173073&&_0x28323b?this:_0x28323b,_0x1520ba['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x173073['prototype']=this['prototype'];
_0x3424a4['prototype']=new _0x173073();
return _0x3424a4;

};
_0x21f4e6['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x21f4e6,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x21f4e6['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x14b0b8){
return'#'==_0x14b0b8['charAt'](0x0)?document['getElementById'](_0x14b0b8['substr'](0x1)):document['getElementsByTagName'](_0x14b0b8);

},'$new':function(_0x17f174){
return document['createElement'](_0x17f174);

},'copy':function(_0x24de17){
if(!_0x24de17||'object'!=typeof _0x24de17||_0x24de17 instanceof HTMLElement||_0x24de17 instanceof ig['Class'])return _0x24de17;
if(_0x24de17 instanceof Array)for(var _0x1ba383=[],_0x189fb2=0x0,_0x43c678=_0x24de17['length'];
_0x189fb2<_0x43c678;
_0x189fb2++)_0x1ba383[_0x189fb2]=ig['copy'](_0x24de17[_0x189fb2]);
else for(_0x189fb2 in(_0x1ba383={

},_0x24de17))_0x1ba383[_0x189fb2]=ig['copy'](_0x24de17[_0x189fb2]);
return _0x1ba383;

},'merge':function(_0xe687ae,_0x586bba){
for(var _0x200959 in _0x586bba){
var _0x39af09=_0x586bba[_0x200959];
if('object'!=typeof _0x39af09||_0x39af09 instanceof HTMLElement||_0x39af09 instanceof ig['Class']||null===_0x39af09)_0xe687ae[_0x200959]=_0x39af09;
else{
if(!_0xe687ae[_0x200959]||'object'!=typeof _0xe687ae[_0x200959])_0xe687ae[_0x200959]=_0x39af09 instanceof Array?[]:{

};
ig['merge'](_0xe687ae[_0x200959],_0x39af09);

}
}return _0xe687ae;

},'ksort':function(_0x2124e3){
if(!_0x2124e3||'object'!=typeof _0x2124e3)return[];
var _0xe7f54e=[],_0x20ea3e=[],_0x472928;
for(_0x472928 in _0x2124e3)_0xe7f54e['push'](_0x472928);
_0xe7f54e['sort']();
for(_0x472928=0x0;
_0x472928<_0xe7f54e['length'];
_0x472928++)_0x20ea3e['push'](_0x2124e3[_0xe7f54e[_0x472928]]);
return _0x20ea3e;

},'setVendorAttribute':function(_0x34ed40,_0xa9f79c,_0x4b217b){
var _0x1c6c7b=_0xa9f79c['charAt'](0x0)['toUpperCase']()+_0xa9f79c['substr'](0x1);
_0x34ed40[_0xa9f79c]='undefined'!==typeof _0x34ed40['imageSmoothingEnabled']?_0x34ed40['ms'+_0x1c6c7b]=_0x34ed40['moz'+_0x1c6c7b]=_0x34ed40['o'+_0x1c6c7b]=_0x4b217b:_0x34ed40['ms'+_0x1c6c7b]=_0x34ed40['moz'+_0x1c6c7b]=_0x34ed40['webkit'+_0x1c6c7b]=_0x34ed40['o'+_0x1c6c7b]=_0x4b217b;

},'getVendorAttribute':function(_0x52f343,_0x1fef6e){
var _0x2e5831=_0x1fef6e['charAt'](0x0)['toUpperCase']()+_0x1fef6e['substr'](0x1);
return'undefined'!==typeof _0x52f343['imageSmoothingEnabled']?_0x52f343[_0x1fef6e]||_0x52f343['ms'+_0x2e5831]||_0x52f343['moz'+_0x2e5831]||_0x52f343['o'+_0x2e5831]:_0x52f343[_0x1fef6e]||_0x52f343['ms'+_0x2e5831]||_0x52f343['moz'+_0x2e5831]||_0x52f343['webkit'+_0x2e5831]||_0x52f343['o'+_0x2e5831];

},'normalizeVendorAttribute':function(_0x129b8f,_0x41d8c7){
var _0x2d4cc7=ig['getVendorAttribute'](_0x129b8f,_0x41d8c7);
!_0x129b8f[_0x41d8c7]&&_0x2d4cc7&&(_0x129b8f[_0x41d8c7]=_0x2d4cc7);

},'getImagePixels':function(_0x3b18ef,_0x2626a7,_0x5887a2,_0x512b26,_0x4639ae){
var _0x5d12a9=ig['$new']('canvas');
_0x5d12a9['width']=_0x3b18ef['width'];
_0x5d12a9['height']=_0x3b18ef['height'];
var _0x3a2606=_0x5d12a9['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x5d12a9,_0x3a2606);
var _0x434aa5=ig['getVendorAttribute'](_0x3a2606,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x3a2606,'getImageDataHD');
var _0x4b94e4=_0x3b18ef['width']/_0x434aa5,_0x53bd78=_0x3b18ef['height']/_0x434aa5;
_0x5d12a9['width']=Math['ceil'](_0x4b94e4);
_0x5d12a9['height']=Math['ceil'](_0x53bd78);
_0x3a2606['drawImage'](_0x3b18ef,0x0,0x0,_0x4b94e4,_0x53bd78);
return 0x1===_0x434aa5?_0x3a2606['getImageData'](_0x2626a7,_0x5887a2,_0x512b26,_0x4639ae):_0x3a2606['getImageDataHD'](_0x2626a7,_0x5887a2,_0x512b26,_0x4639ae);

},'module':function(_0x1ff303){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x1ff303]&&ig['modules'][_0x1ff303]['body'])throw'Module\x20\x27'+_0x1ff303+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x1ff303,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x1ff303]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x5f1b28){
ig['_current']['body']=_0x5f1b28;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x5a739f){
ig['resources']['push'](_0x5a739f);

},'setNocache':function(_0x5a8a16){
ig['nocache']=_0x5a8a16?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0xcfcb2d,_0x4a12c4){
ig['modules'][_0xcfcb2d]={
'name':_0xcfcb2d,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x37052d=ig['prefix']+ig['lib']+_0xcfcb2d['replace'](/\./g,'/')+'.js'+ig['nocache'],_0xa3c31b=ig['$new']('script');
_0xa3c31b['type']='text/javascript';
_0xa3c31b['src']=_0x37052d;
_0xa3c31b['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0xa3c31b['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0xcfcb2d+'\x20at\x20'+_0x37052d+'\x20required\x20from\x20'+_0x4a12c4;

};
ig['$']('head')[0x0]['appendChild'](_0xa3c31b);

},'_execModules':function(){
for(var _0x171b13=!0x1,_0x4b0edd=0x0;
_0x4b0edd<ig['_loadQueue']['length'];
_0x4b0edd++){
for(var _0xb87014=ig['_loadQueue'][_0x4b0edd],_0x479b70=!0x0,_0x1f972c=0x0;
_0x1f972c<_0xb87014['requires']['length'];
_0x1f972c++){
var _0x1431e2=_0xb87014['requires'][_0x1f972c];
ig['modules'][_0x1431e2]?ig['modules'][_0x1431e2]['loaded']||(_0x479b70=!0x1):(_0x479b70=!0x1,ig['_loadScript'](_0x1431e2,_0xb87014['name']));

}_0x479b70&&_0xb87014['body']&&(ig['_loadQueue']['splice'](_0x4b0edd,0x1),_0xb87014['loaded']=!0x0,_0xb87014['body'](),_0x171b13=!0x0,_0x4b0edd--);

}if(_0x171b13)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x171b13=[];
for(_0x4b0edd=0x0;
_0x4b0edd<ig['_loadQueue']['length'];
_0x4b0edd++){
_0x479b70=[];
_0x1431e2=ig['_loadQueue'][_0x4b0edd]['requires'];
for(_0x1f972c=0x0;
_0x1f972c<_0x1431e2['length'];
_0x1f972c++)_0xb87014=ig['modules'][_0x1431e2[_0x1f972c]],(!_0xb87014||!_0xb87014['loaded'])&&_0x479b70['push'](_0x1431e2[_0x1f972c]);
_0x171b13['push'](ig['_loadQueue'][_0x4b0edd]['name']+'\x20(requires:\x20'+_0x479b70['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x171b13['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x21f4e6['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x21f4e6['innerWidth'],'height':_0x21f4e6['innerHeight']
};
ig['ua']['screen']={
'width':_0x21f4e6['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x21f4e6['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x21f4e6||_0x21f4e6['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x21f4e6['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x21f4e6,'requestAnimationFrame');
if(_0x21f4e6['requestAnimationFrame']){
var _0x5220b7=0x1,_0x5d565e={

};
_0x21f4e6['ig']['setAnimation']=function(_0x4d9ade,_0x82961c){
var _0x455646=_0x5220b7++;
_0x5d565e[_0x455646]=!0x0;
var _0x2c3191=function(){
_0x5d565e[_0x455646]&&(_0x21f4e6['requestAnimationFrame'](_0x2c3191,_0x82961c),_0x4d9ade());

};
_0x21f4e6['requestAnimationFrame'](_0x2c3191,_0x82961c);
return _0x455646;

};
_0x21f4e6['ig']['clearAnimation']=function(_0x5f564e){
delete _0x5d565e[_0x5f564e];

};

}else _0x21f4e6['ig']['setAnimation']=function(_0x2756d0){
return _0x21f4e6['setInterval'](_0x2756d0,0x3e8/0x3c);

},_0x21f4e6['ig']['clearAnimation']=function(_0x7738af){
_0x21f4e6['clearInterval'](_0x7738af);

};
var _0x25ed1a=!0x1,_0x42b917=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x429ae6=0x0;
_0x21f4e6['ig']['Class']=function(){

};
var _0x2f0ded=function(_0x1c1e36){
var _0x2d22d8=this['prototype'],_0x551eff={

},_0xdc9199;
for(_0xdc9199 in _0x1c1e36)'function'==typeof _0x1c1e36[_0xdc9199]&&'function'==typeof _0x2d22d8[_0xdc9199]&&_0x42b917['test'](_0x1c1e36[_0xdc9199])?(_0x551eff[_0xdc9199]=_0x2d22d8[_0xdc9199],_0x2d22d8[_0xdc9199]=function(_0x3faa59,_0x2abd94){
return function(){
var _0x5bf802=this['parent'];
this['parent']=_0x551eff[_0x3faa59];
var _0x2ad104=_0x2abd94['apply'](this,arguments);
this['parent']=_0x5bf802;
return _0x2ad104;

};

}(_0xdc9199,_0x1c1e36[_0xdc9199])):_0x2d22d8[_0xdc9199]=_0x1c1e36[_0xdc9199];

};
_0x21f4e6['ig']['Class']['extend']=function(_0x1d69be){
function _0x14d09e(){
if(!_0x25ed1a){
if(this['staticInstantiate']){
var _0x32c05b=this['staticInstantiate']['apply'](this,arguments);
if(_0x32c05b)return _0x32c05b;

}for(var _0x803ffc in this)'object'==typeof this[_0x803ffc]&&(this[_0x803ffc]=ig['copy'](this[_0x803ffc]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x2907de=this['prototype'];
_0x25ed1a=!0x0;
var _0xcab02b=new this();
_0x25ed1a=!0x1;
for(var _0x381b50 in _0x1d69be)_0xcab02b[_0x381b50]='function'==typeof _0x1d69be[_0x381b50]&&'function'==typeof _0x2907de[_0x381b50]&&_0x42b917['test'](_0x1d69be[_0x381b50])?function(_0x57bb31,_0x461641){
return function(){
var _0x59ce7a=this['parent'];
this['parent']=_0x2907de[_0x57bb31];
var _0x4b2f3e=_0x461641['apply'](this,arguments);
this['parent']=_0x59ce7a;
return _0x4b2f3e;

};

}(_0x381b50,_0x1d69be[_0x381b50]):_0x1d69be[_0x381b50];
_0x14d09e['prototype']=_0xcab02b;
_0x14d09e['prototype']['constructor']=_0x14d09e;
_0x14d09e['extend']=_0x21f4e6['ig']['Class']['extend'];
_0x14d09e['inject']=_0x2f0ded;
_0x14d09e['classId']=_0xcab02b['classId']=++_0x429ae6;
return _0x14d09e;

};
_0x21f4e6['ImpactMixin']&&ig['merge'](ig,_0x21f4e6['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x11b16b){
return ig['Image']['cache'][_0x11b16b]||null;

},'init':function(_0x5aacb6){
this['path']=_0x5aacb6;
this['load']();

},'load':function(_0x691a49){
this['loaded']?_0x691a49&&_0x691a49(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x691a49||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x21e9c5){
var _0x5ebb03=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0xb24a86=this['width']*_0x21e9c5,_0x3365cb=this['height']*_0x21e9c5,_0x2c74d9=ig['$new']('canvas');
_0x2c74d9['width']=_0xb24a86;
_0x2c74d9['height']=_0x3365cb;
for(var _0x13fc71=_0x2c74d9['getContext']('2d'),_0x361d17=_0x13fc71['getImageData'](0x0,0x0,_0xb24a86,_0x3365cb),_0x298902=0x0;
_0x298902<_0x3365cb;
_0x298902++)for(var _0x22e5e2=0x0;
_0x22e5e2<_0xb24a86;
_0x22e5e2++){
var _0x551efd=0x4*(Math['floor'](_0x298902/_0x21e9c5)*this['width']+Math['floor'](_0x22e5e2/_0x21e9c5)),_0x4bfcdc=0x4*(_0x298902*_0xb24a86+_0x22e5e2);
_0x361d17['data'][_0x4bfcdc]=_0x5ebb03['data'][_0x551efd];
_0x361d17['data'][_0x4bfcdc+0x1]=_0x5ebb03['data'][_0x551efd+0x1];
_0x361d17['data'][_0x4bfcdc+0x2]=_0x5ebb03['data'][_0x551efd+0x2];
_0x361d17['data'][_0x4bfcdc+0x3]=_0x5ebb03['data'][_0x551efd+0x3];

}_0x13fc71['putImageData'](_0x361d17,0x0,0x0);
this['data']=_0x2c74d9;

},'draw':function(_0x467036,_0x2c8ddf,_0x456338,_0xfe09f7,_0x4a473e,_0x3bd330){
if(this['loaded']){
var _0x1bd8f2=ig['system']['scale'];
_0x4a473e=(_0x4a473e?_0x4a473e:this['width'])*_0x1bd8f2;
_0x3bd330=(_0x3bd330?_0x3bd330:this['height'])*_0x1bd8f2;
ig['system']['context']['drawImage'](this['data'],_0x456338?_0x456338*_0x1bd8f2:0x0,_0xfe09f7?_0xfe09f7*_0x1bd8f2:0x0,_0x4a473e,_0x3bd330,ig['system']['getDrawPos'](_0x467036),ig['system']['getDrawPos'](_0x2c8ddf),_0x4a473e,_0x3bd330);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x2b0d45,_0x17af80,_0x510ed0,_0x38ada6,_0x189b0f,_0x545249,_0x3e25ff){
_0x189b0f=_0x189b0f?_0x189b0f:_0x38ada6;
if(this['loaded']&&!(_0x38ada6>this['width']||_0x189b0f>this['height'])){
var _0x4bffe3=ig['system']['scale'],_0x4f4d37=Math['floor'](_0x38ada6*_0x4bffe3),_0x20f4ea=Math['floor'](_0x189b0f*_0x4bffe3),_0x7bc0a4=_0x545249?-0x1:0x1,_0x2c1973=_0x3e25ff?-0x1:0x1;
if(_0x545249||_0x3e25ff)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x7bc0a4,_0x2c1973);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x510ed0*_0x38ada6)%this['width']*_0x4bffe3,Math['floor'](_0x510ed0*_0x38ada6/this['width'])*_0x189b0f*_0x4bffe3,_0x4f4d37,_0x20f4ea,ig['system']['getDrawPos'](_0x2b0d45)*_0x7bc0a4-(_0x545249?_0x4f4d37:0x0),ig['system']['getDrawPos'](_0x17af80)*_0x2c1973-(_0x3e25ff?_0x20f4ea:0x0),_0x4f4d37,_0x20f4ea);
(_0x545249||_0x3e25ff)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x23fd73 in ig['Image']['cache'])ig['Image']['cache'][_0x23fd73]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x1e167f){
this['_loadMetrics'](this['data']);
this['parent'](_0x1e167f);

},'widthForString':function(_0x51d2f2){
if(-0x1!==_0x51d2f2['indexOf']('\x0a')){
_0x51d2f2=_0x51d2f2['split']('\x0a');
for(var _0x570075=0x0,_0x38dc69=0x0;
_0x38dc69<_0x51d2f2['length'];
_0x38dc69++)_0x570075=Math['max'](_0x570075,this['_widthForLine'](_0x51d2f2[_0x38dc69]));
return _0x570075;

}return this['_widthForLine'](_0x51d2f2);

},'_widthForLine':function(_0x320acf){
for(var _0x59d2aa=0x0,_0x434867=0x0;
_0x434867<_0x320acf['length'];
_0x434867++)_0x59d2aa+=this['widthMap'][_0x320acf['charCodeAt'](_0x434867)-this['firstChar']]+this['letterSpacing'];
return _0x59d2aa;

},'heightForString':function(_0x545120){
return _0x545120['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x32baa2,_0x46c06c,_0x16e983,_0x26ea74){
'string'!=typeof _0x32baa2&&(_0x32baa2=_0x32baa2['toString']());
if(-0x1!==_0x32baa2['indexOf']('\x0a')){
_0x32baa2=_0x32baa2['split']('\x0a');
for(var _0xff706f=this['height']+this['lineSpacing'],_0x4cdc20=0x0;
_0x4cdc20<_0x32baa2['length'];
_0x4cdc20++)this['draw'](_0x32baa2[_0x4cdc20],_0x46c06c,_0x16e983+_0x4cdc20*_0xff706f,_0x26ea74);

}else{
if(_0x26ea74==ig['Font']['ALIGN']['RIGHT']||_0x26ea74==ig['Font']['ALIGN']['CENTER'])_0x4cdc20=this['_widthForLine'](_0x32baa2),_0x46c06c-=_0x26ea74==ig['Font']['ALIGN']['CENTER']?_0x4cdc20/0x2:_0x4cdc20;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x4cdc20=0x0;
_0x4cdc20<_0x32baa2['length'];
_0x4cdc20++)_0x26ea74=_0x32baa2['charCodeAt'](_0x4cdc20),_0x46c06c+=this['_drawChar'](_0x26ea74-this['firstChar'],_0x46c06c,_0x16e983);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x32baa2['length'];

}
},'_drawChar':function(_0x1faa1a,_0x2b2a31,_0x3d5e63){
if(!this['loaded']||0x0>_0x1faa1a||_0x1faa1a>=this['indices']['length'])return 0x0;
var _0x206ef9=ig['system']['scale'],_0x3e26c7=this['widthMap'][_0x1faa1a]*_0x206ef9,_0x1904f2=(this['height']-0x2)*_0x206ef9;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x1faa1a]*_0x206ef9,0x0,_0x3e26c7,_0x1904f2,ig['system']['getDrawPos'](_0x2b2a31),ig['system']['getDrawPos'](_0x3d5e63),_0x3e26c7,_0x1904f2);
return this['widthMap'][_0x1faa1a]+this['letterSpacing'];

},'_loadMetrics':function(_0x34b01d){
this['height']=_0x34b01d['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x25b64f=ig['getImagePixels'](_0x34b01d,0x0,_0x34b01d['height']-0x1,_0x34b01d['width'],0x1),_0x18188b=0x0,_0x1b1f6f=0x0,_0x4f4efb=0x0;
_0x4f4efb<_0x34b01d['width'];
_0x4f4efb++){
var _0x49513c=0x4*_0x4f4efb+0x3;
0x7f<_0x25b64f['data'][_0x49513c]?_0x1b1f6f++:0x80>_0x25b64f['data'][_0x49513c]&&_0x1b1f6f&&(this['widthMap']['push'](_0x1b1f6f),this['indices']['push'](_0x4f4efb-_0x1b1f6f),_0x18188b++,_0x1b1f6f=0x0);

}this['widthMap']['push'](_0x1b1f6f);
this['indices']['push'](_0x4f4efb-_0x1b1f6f);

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
for(var _0x55eb95=new Audio(),_0x33ee85=0x0;
_0x33ee85<ig['Sound']['use']['length'];
_0x33ee85++){
var _0x2e3a17=ig['Sound']['use'][_0x33ee85];
if(_0x55eb95['canPlayType'](_0x2e3a17['mime'])){
this['format']=_0x2e3a17;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x3d79f8,_0x31e72f,_0x3dfcfc){
var _0x3eeca2=ig['prefix']+_0x3d79f8['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x3d79f8]){
if(_0x31e72f&&this['clips'][_0x3d79f8]['length']<ig['Sound']['channels'])for(_0x31e72f=this['clips'][_0x3d79f8]['length'];
_0x31e72f<ig['Sound']['channels'];
_0x31e72f++){
var _0x3f3875=new Audio(_0x3eeca2);
_0x3f3875['load']();
this['clips'][_0x3d79f8]['push'](_0x3f3875);

}return this['clips'][_0x3d79f8][0x0];

}var _0x368cd9=new Audio(_0x3eeca2);
_0x3dfcfc&&(_0x368cd9['addEventListener']('canplaythrough',function _0x56ddd0(_0x56f521){
_0x368cd9['removeEventListener']('canplaythrough',_0x56ddd0,!0x1);
_0x3dfcfc(_0x3d79f8,!0x0,_0x56f521);

},!0x1),_0x368cd9['addEventListener']('error',function(_0x257f75){
_0x3dfcfc(_0x3d79f8,!0x1,_0x257f75);

},!0x1));
_0x368cd9['preload']='auto';
_0x368cd9['load']();
this['clips'][_0x3d79f8]=[_0x368cd9];
if(_0x31e72f)for(_0x31e72f=0x1;
_0x31e72f<ig['Sound']['channels'];
_0x31e72f++)_0x3f3875=new Audio(_0x3eeca2),_0x3f3875['load'](),this['clips'][_0x3d79f8]['push'](_0x3f3875);
return _0x368cd9;

},'get':function(_0x3f9480){
_0x3f9480=this['clips'][_0x3f9480];
for(var _0x2f0e2d=0x0,_0x193b64;
_0x193b64=_0x3f9480[_0x2f0e2d++];
)if(_0x193b64['paused']||_0x193b64['ended'])return _0x193b64['ended']&&(_0x193b64['currentTime']=0x0),_0x193b64;
_0x3f9480[0x0]['pause']();
_0x3f9480[0x0]['currentTime']=0x0;
return _0x3f9480[0x0];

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

},'add':function(_0x43041e,_0x367fd1){
if(ig['Sound']['enabled']){
var _0x5ddb98=ig['soundManager']['load'](_0x43041e instanceof ig['Sound']?_0x43041e['path']:_0x43041e,!0x1);
_0x5ddb98['loop']=this['_loop'];
_0x5ddb98['volume']=this['_volume'];
_0x5ddb98['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x5ddb98);
_0x367fd1&&(this['namedTracks'][_0x367fd1]=_0x5ddb98);
this['currentTrack']||(this['currentTrack']=_0x5ddb98);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x323fb6){
if(_0x323fb6&&this['namedTracks'][_0x323fb6])_0x323fb6=this['namedTracks'][_0x323fb6],_0x323fb6!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x323fb6);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x148f46){
this['_loop']=_0x148f46;
for(var _0x8db1f4 in this['tracks'])this['tracks'][_0x8db1f4]['loop']=_0x148f46;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0xc08476){
this['_volume']=_0xc08476['limit'](0x0,0x1);
for(var _0x41c065 in this['tracks'])this['tracks'][_0x41c065]['volume']=this['_volume'];

},'fadeOut':function(_0x3472cd){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x3472cd),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x3a82fa=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x3a82fa?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x3a82fa;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x53f706,_0x2b96b8){
this['path']=_0x53f706;
this['multiChannel']=!0x1!==_0x2b96b8;
this['load']();

},'load':function(_0x4d4974){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x4d4974):ig['addResource'](this):_0x4d4974&&_0x4d4974(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x320927,_0x1b0720){
this['gameClass']=_0x320927;
this['resources']=_0x1b0720;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x4cda30=0x0;
_0x4cda30<this['resources']['length'];
_0x4cda30++)this['_unloaded']['push'](this['resources'][_0x4cda30]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x5b9015=0x0;
_0x5b9015<this['resources']['length'];
_0x5b9015++)this['loadResource'](this['resources'][_0x5b9015]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x195327){
_0x195327['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x361771,_0x37b42d){
if(_0x37b42d)this['_unloaded']['erase'](_0x361771);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x361771;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x576447){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x576447||0x0;

},'set':function(_0x30181c){
this['target']=_0x30181c||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x51bc1a=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x51bc1a;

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
var _0x2534b9=Date['now']();
ig['Timer']['time']+=Math['min']((_0x2534b9-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x2534b9;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x1e37e1,_0x331039,_0x5aa561,_0x4798e1,_0x241776){
this['fps']=_0x331039;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x1e37e1);
this['resize'](_0x5aa561,_0x4798e1,_0x241776);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x581d45,_0xcc5b89,_0x1a8d18){
this['width']=_0x581d45;
this['height']=_0xcc5b89;
this['scale']=_0x1a8d18||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x2acee0){
this['running']?this['newGameClass']=_0x2acee0:this['setGameNow'](_0x2acee0);

},'setGameNow':function(_0x25c2dd){
ig['game']=new _0x25c2dd();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x1061f4){
if('function'==typeof _0x1061f4['run'])this['delegate']=_0x1061f4,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x5edce8){
this['context']['fillStyle']=_0x5edce8;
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
'AUTHENTIC':function(_0x499355){
return Math['round'](_0x499355)*this['scale'];

},'SMOOTH':function(_0x524e77){
return Math['round'](_0x524e77*this['scale']);

},'SUBPIXEL':function(_0x189262){
return _0x189262*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x2eedc9,_0x1d01da){
ig['setVendorAttribute'](_0x1d01da,'imageSmoothingEnabled',!0x1);
_0x2eedc9['style']['imageRendering']='-moz-crisp-edges';
_0x2eedc9['style']['imageRendering']='-o-crisp-edges';
_0x2eedc9['style']['imageRendering']='-webkit-optimize-contrast';
_0x2eedc9['style']['imageRendering']='crisp-edges';
_0x2eedc9['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x2b41a7,_0x73db4){
ig['setVendorAttribute'](_0x73db4,'imageSmoothingEnabled',!0x0);
_0x2b41a7['style']['imageRendering']='';
_0x2b41a7['style']['msInterpolationMode']='';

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
var _0x1f66ce=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x1f66ce,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x1f66ce,!0x1);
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

},'mousewheel':function(_0x54568d){
var _0x27b506=this['bindings'][0x0<(_0x54568d['wheelDelta']?_0x54568d['wheelDelta']:-0x1*_0x54568d['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x27b506&&(this['actions'][_0x27b506]=!0x0,this['presses'][_0x27b506]=!0x0,this['delayedKeyup'][_0x27b506]=!0x0,_0x54568d['stopPropagation'](),_0x54568d['preventDefault']());

},'mousemove':function(_0x28af1a){
var _0x4be95c=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4be95c=ig['system']['scale']*(_0x4be95c/ ig['system']['realWidth']),_0x2f43da={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2f43da=ig['system']['canvas']['getBoundingClientRect']());
_0x28af1a=_0x28af1a['touches']?_0x28af1a['touches'][0x0]:_0x28af1a;
this['mouse']['x']=(_0x28af1a['clientX']-_0x2f43da['left'])/_0x4be95c;
this['mouse']['y']=(_0x28af1a['clientY']-_0x2f43da['top'])/_0x4be95c;

},'contextmenu':function(_0x1817ea){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x1817ea['stopPropagation'](),_0x1817ea['preventDefault']());

},'keydown':function(_0x366529){
var _0x38075a=_0x366529['target']['tagName'];
if(!('INPUT'==_0x38075a||'TEXTAREA'==_0x38075a))if(_0x38075a='keydown'==_0x366529['type']?_0x366529['keyCode']:0x2==_0x366529['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x366529['type']||'mousedown'==_0x366529['type'])&&this['mousemove'](_0x366529),_0x38075a=this['bindings'][_0x38075a])this['actions'][_0x38075a]=!0x0,this['locks'][_0x38075a]||(this['presses'][_0x38075a]=!0x0,this['locks'][_0x38075a]=!0x0),_0x366529['stopPropagation'](),_0x366529['preventDefault']();

},'keyup':function(_0x32ebdc){
var _0x1562f8=_0x32ebdc['target']['tagName'];
if(!('INPUT'==_0x1562f8||'TEXTAREA'==_0x1562f8))if(_0x1562f8=this['bindings']['keyup'==_0x32ebdc['type']?_0x32ebdc['keyCode']:0x2==_0x32ebdc['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x1562f8]=!0x0,_0x32ebdc['stopPropagation'](),_0x32ebdc['preventDefault']();

},'devicemotion':function(_0x14e573){
this['accel']=_0x14e573['accelerationIncludingGravity'];

},'bind':function(_0x33f697,_0x422534){
0x0>_0x33f697?this['initMouse']():0x0<_0x33f697&&this['initKeyboard']();
this['bindings'][_0x33f697]=_0x422534;

},'bindTouch':function(_0x492b49,_0x5d5921){
var _0x4e909d=ig['$'](_0x492b49),_0xa2dac3=this;
_0x4e909d['addEventListener']('touchstart',function(_0x331438){
_0xa2dac3['touchStart'](_0x331438,_0x5d5921);

},!0x1);
_0x4e909d['addEventListener']('touchend',function(_0x28d0e5){
_0xa2dac3['touchEnd'](_0x28d0e5,_0x5d5921);

},!0x1);
_0x4e909d['addEventListener']('MSPointerDown',function(_0x2b0125){
_0xa2dac3['touchStart'](_0x2b0125,_0x5d5921);

},!0x1);
_0x4e909d['addEventListener']('MSPointerUp',function(_0x38d958){
_0xa2dac3['touchEnd'](_0x38d958,_0x5d5921);

},!0x1);

},'unbind':function(_0x3df099){
this['delayedKeyup'][this['bindings'][_0x3df099]]=!0x0;
this['bindings'][_0x3df099]=null;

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

},'state':function(_0x32567e){
return this['actions'][_0x32567e];

},'pressed':function(_0x1e6e4a){
return this['presses'][_0x1e6e4a];

},'released':function(_0x181b97){
return!!this['delayedKeyup'][_0x181b97];

},'clearPressed':function(){
for(var _0x14ae37 in this['delayedKeyup'])this['actions'][_0x14ae37]=!0x1,this['locks'][_0x14ae37]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x18b93d,_0x25041c){
this['actions'][_0x25041c]=!0x0;
this['presses'][_0x25041c]=!0x0;
_0x18b93d['stopPropagation']();
_0x18b93d['preventDefault']();
return!0x1;

},'touchEnd':function(_0x788e12,_0x27ddbc){
this['delayedKeyup'][_0x27ddbc]=!0x0;
_0x788e12['stopPropagation']();
_0x788e12['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x273b9e,_0x262449,_0x2a3731,_0x5d02a1,_0x12b5d6,_0x425cd7,_0x394f9e){
ig['system']=new ig['System'](_0x273b9e,_0x2a3731,_0x5d02a1,_0x12b5d6,_0x425cd7||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
new(_0x394f9e||ig['Loader'])(_0x262449,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x583b6b,_0x2085f2,_0x15becf){
this['width']=_0x2085f2;
this['height']=_0x15becf;
this['image']=new ig['Image'](_0x583b6b);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x59d706,_0x10c4ef,_0x186a6b,_0x15f5fd){
this['sheet']=_0x59d706;
this['pivot']={
'x':_0x59d706['width']/0x2,'y':_0x59d706['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x10c4ef;
this['sequence']=_0x186a6b;
this['stop']=!!_0x15f5fd;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x4018df){
this['timer']['set'](this['frameTime']*-_0x4018df-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x5947b7=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x5947b7/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x5947b7%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x3d54e0,_0x2b8c4e){
var _0x4936b5=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x3d54e0>ig['system']['width']||_0x2b8c4e>ig['system']['height']||(0x0>_0x3d54e0+_0x4936b5||0x0>_0x2b8c4e+_0x4936b5)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x3d54e0,_0x2b8c4e,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x3d54e0+this['pivot']['x']),ig['system']['getDrawPos'](_0x2b8c4e+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0xaefcb9,_0x15fbfa,_0x198505){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0xaefcb9;
this['pos']['y']=this['last']['y']=_0x15fbfa;
ig['merge'](this,_0x198505);

},'reset':function(_0x19ab84,_0x28acca,_0x404871){
var _0xa6189e=this['constructor']['prototype'];
this['pos']['x']=_0x19ab84;
this['pos']['y']=_0x28acca;
this['last']['x']=_0x19ab84;
this['last']['y']=_0x28acca;
this['vel']['x']=_0xa6189e['vel']['x'];
this['vel']['y']=_0xa6189e['vel']['y'];
this['accel']['x']=_0xa6189e['accel']['x'];
this['accel']['y']=_0xa6189e['accel']['y'];
this['health']=_0xa6189e['health'];
this['_killed']=_0xa6189e['_killed'];
this['standing']=_0xa6189e['standing'];
this['type']=_0xa6189e['type'];
this['checkAgainst']=_0xa6189e['checkAgainst'];
this['collides']=_0xa6189e['collides'];
ig['merge'](this,_0x404871);

},'addAnim':function(_0xc50b60,_0x45bdeb,_0x14eaa9,_0x50d66b){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0xc50b60+'\x20to.';
_0x45bdeb=new ig['Animation'](this['animSheet'],_0x45bdeb,_0x14eaa9,_0x50d66b);
this['anims'][_0xc50b60]=_0x45bdeb;
this['currentAnim']||(this['currentAnim']=_0x45bdeb);
return _0x45bdeb;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x527742=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x527742);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x3f5a0e,_0x5b65b6,_0x454247,_0x475d04){
return _0x5b65b6?(_0x3f5a0e+_0x5b65b6*ig['system']['tick'])['limit'](-_0x475d04,_0x475d04):_0x454247?(_0x5b65b6=_0x454247*ig['system']['tick'],0x0<_0x3f5a0e-_0x5b65b6?_0x3f5a0e-_0x5b65b6:0x0>_0x3f5a0e+_0x5b65b6?_0x3f5a0e+_0x5b65b6:0x0):_0x3f5a0e['limit'](-_0x475d04,_0x475d04);

},'handleMovementTrace':function(_0x4b63af){
this['standing']=!0x1;
_0x4b63af['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x4b63af['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x4b63af['collision']['slope']){
var _0xce2a75=_0x4b63af['collision']['slope'];
if(0x0<this['bounciness']){
var _0x373329=this['vel']['x']*_0xce2a75['nx']+this['vel']['y']*_0xce2a75['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0xce2a75['nx']*_0x373329)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0xce2a75['ny']*_0x373329)*this['bounciness'];

}else _0x373329=(this['vel']['x']*_0xce2a75['x']+this['vel']['y']*_0xce2a75['y'])/(_0xce2a75['x']*_0xce2a75['x']+_0xce2a75['y']*_0xce2a75['y']),this['vel']['x']=_0xce2a75['x']*_0x373329,this['vel']['y']=_0xce2a75['y']*_0x373329,_0xce2a75=Math['atan2'](_0xce2a75['x'],_0xce2a75['y']),_0xce2a75>this['slopeStanding']['min']&&_0xce2a75<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x4b63af['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x237c5e){
this['health']-=_0x237c5e;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x3189bb){
return!(this['pos']['x']>=_0x3189bb['pos']['x']+_0x3189bb['size']['x']||this['pos']['x']+this['size']['x']<=_0x3189bb['pos']['x']||this['pos']['y']>=_0x3189bb['pos']['y']+_0x3189bb['size']['y']||this['pos']['y']+this['size']['y']<=_0x3189bb['pos']['y']);

},'distanceTo':function(_0x94c136){
var _0x4bd485=this['pos']['x']+this['size']['x']/0x2-(_0x94c136['pos']['x']+_0x94c136['size']['x']/0x2);
_0x94c136=this['pos']['y']+this['size']['y']/0x2-(_0x94c136['pos']['y']+_0x94c136['size']['y']/0x2);
return Math['sqrt'](_0x4bd485*_0x4bd485+_0x94c136*_0x94c136);

},'angleTo':function(_0x4610c7){
return Math['atan2'](_0x4610c7['pos']['y']+_0x4610c7['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x4610c7['pos']['x']+_0x4610c7['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x21789e,_0x1bd0a6){
_0x21789e['checkAgainst']&_0x1bd0a6['type']&&_0x21789e['check'](_0x1bd0a6);
_0x1bd0a6['checkAgainst']&_0x21789e['type']&&_0x1bd0a6['check'](_0x21789e);
_0x21789e['collides']&&_0x1bd0a6['collides']&&_0x21789e['collides']+_0x1bd0a6['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x21789e,_0x1bd0a6);

};
ig['Entity']['solveCollision']=function(_0x37ca30,_0x14d44e){
var _0x415b2e=null;
if(_0x37ca30['collides']==ig['Entity']['COLLIDES']['LITE']||_0x14d44e['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x415b2e=_0x37ca30;
else if(_0x14d44e['collides']==ig['Entity']['COLLIDES']['LITE']||_0x37ca30['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x415b2e=_0x14d44e;
_0x37ca30['last']['x']+_0x37ca30['size']['x']>_0x14d44e['last']['x']&&_0x37ca30['last']['x']<_0x14d44e['last']['x']+_0x14d44e['size']['x']?(_0x37ca30['last']['y']<_0x14d44e['last']['y']?ig['Entity']['seperateOnYAxis'](_0x37ca30,_0x14d44e,_0x415b2e):ig['Entity']['seperateOnYAxis'](_0x14d44e,_0x37ca30,_0x415b2e),_0x37ca30['collideWith'](_0x14d44e,'y'),_0x14d44e['collideWith'](_0x37ca30,'y')):_0x37ca30['last']['y']+_0x37ca30['size']['y']>_0x14d44e['last']['y']&&_0x37ca30['last']['y']<_0x14d44e['last']['y']+_0x14d44e['size']['y']&&(_0x37ca30['last']['x']<_0x14d44e['last']['x']?ig['Entity']['seperateOnXAxis'](_0x37ca30,_0x14d44e,_0x415b2e):ig['Entity']['seperateOnXAxis'](_0x14d44e,_0x37ca30,_0x415b2e),_0x37ca30['collideWith'](_0x14d44e,'x'),_0x14d44e['collideWith'](_0x37ca30,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x604af4,_0x118cff,_0x3d6ad0){
var _0x4ecfcd=_0x604af4['pos']['x']+_0x604af4['size']['x']-_0x118cff['pos']['x'];
_0x3d6ad0?(_0x3d6ad0['vel']['x']=-_0x3d6ad0['vel']['x']*_0x3d6ad0['bounciness']+(_0x604af4===_0x3d6ad0?_0x118cff:_0x604af4)['vel']['x'],_0x118cff=ig['game']['collisionMap']['trace'](_0x3d6ad0['pos']['x'],_0x3d6ad0['pos']['y'],_0x3d6ad0==_0x604af4?-_0x4ecfcd:_0x4ecfcd,0x0,_0x3d6ad0['size']['x'],_0x3d6ad0['size']['y']),_0x3d6ad0['pos']['x']=_0x118cff['pos']['x']):(_0x3d6ad0=(_0x604af4['vel']['x']-_0x118cff['vel']['x'])/0x2,_0x604af4['vel']['x']=-_0x3d6ad0,_0x118cff['vel']['x']=_0x3d6ad0,_0x3d6ad0=ig['game']['collisionMap']['trace'](_0x604af4['pos']['x'],_0x604af4['pos']['y'],-_0x4ecfcd/0x2,0x0,_0x604af4['size']['x'],_0x604af4['size']['y']),_0x604af4['pos']['x']=Math['floor'](_0x3d6ad0['pos']['x']),_0x604af4=ig['game']['collisionMap']['trace'](_0x118cff['pos']['x'],_0x118cff['pos']['y'],_0x4ecfcd/0x2,0x0,_0x118cff['size']['x'],_0x118cff['size']['y']),_0x118cff['pos']['x']=Math['ceil'](_0x604af4['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x1e7157,_0x588681,_0x119044){
var _0xb7051f=_0x1e7157['pos']['y']+_0x1e7157['size']['y']-_0x588681['pos']['y'];
if(_0x119044){
_0x588681=_0x1e7157===_0x119044?_0x588681:_0x1e7157;
_0x119044['vel']['y']=-_0x119044['vel']['y']*_0x119044['bounciness']+_0x588681['vel']['y'];
var _0x5d6911=0x0;
_0x119044==_0x1e7157&&Math['abs'](_0x119044['vel']['y']-_0x588681['vel']['y'])<_0x119044['minBounceVelocity']&&(_0x119044['standing']=!0x0,_0x5d6911=_0x588681['vel']['x']*ig['system']['tick']);
_0x1e7157=ig['game']['collisionMap']['trace'](_0x119044['pos']['x'],_0x119044['pos']['y'],_0x5d6911,_0x119044==_0x1e7157?-_0xb7051f:_0xb7051f,_0x119044['size']['x'],_0x119044['size']['y']);
_0x119044['pos']['y']=_0x1e7157['pos']['y'];
_0x119044['pos']['x']=_0x1e7157['pos']['x'];

}else ig['game']['gravity']&&(_0x588681['standing']||0x0<_0x1e7157['vel']['y'])?(_0x119044=ig['game']['collisionMap']['trace'](_0x1e7157['pos']['x'],_0x1e7157['pos']['y'],0x0,-(_0x1e7157['pos']['y']+_0x1e7157['size']['y']-_0x588681['pos']['y']),_0x1e7157['size']['x'],_0x1e7157['size']['y']),_0x1e7157['pos']['y']=_0x119044['pos']['y'],0x0<_0x1e7157['bounciness']&&_0x1e7157['vel']['y']>_0x1e7157['minBounceVelocity']?_0x1e7157['vel']['y']*=-_0x1e7157['bounciness']:(_0x1e7157['standing']=!0x0,_0x1e7157['vel']['y']=0x0)):(_0x119044=(_0x1e7157['vel']['y']-_0x588681['vel']['y'])/0x2,_0x1e7157['vel']['y']=-_0x119044,_0x588681['vel']['y']=_0x119044,_0x5d6911=_0x588681['vel']['x']*ig['system']['tick'],_0x119044=ig['game']['collisionMap']['trace'](_0x1e7157['pos']['x'],_0x1e7157['pos']['y'],_0x5d6911,-_0xb7051f/0x2,_0x1e7157['size']['x'],_0x1e7157['size']['y']),_0x1e7157['pos']['y']=_0x119044['pos']['y'],_0x1e7157=ig['game']['collisionMap']['trace'](_0x588681['pos']['x'],_0x588681['pos']['y'],0x0,_0xb7051f/0x2,_0x588681['size']['x'],_0x588681['size']['y']),_0x588681['pos']['y']=_0x1e7157['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x396ba2,_0x5ee0cd){
this['tilesize']=_0x396ba2;
this['data']=_0x5ee0cd;
this['height']=_0x5ee0cd['length'];
this['width']=_0x5ee0cd[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x2f4133,_0x223360){
var _0x4aabcb=Math['floor'](_0x2f4133/this['tilesize']),_0x47658c=Math['floor'](_0x223360/this['tilesize']);
return 0x0<=_0x4aabcb&&_0x4aabcb<this['width']&&0x0<=_0x47658c&&_0x47658c<this['height']?this['data'][_0x47658c][_0x4aabcb]:0x0;

},'setTile':function(_0x5d0325,_0x170e17,_0x203ce5){
_0x5d0325=Math['floor'](_0x5d0325/this['tilesize']);
_0x170e17=Math['floor'](_0x170e17/this['tilesize']);
0x0<=_0x5d0325&&_0x5d0325<this['width']&&0x0<=_0x170e17&&_0x170e17<this['height']&&(this['data'][_0x170e17][_0x5d0325]=_0x203ce5);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x4f67a6,_0x2f95df,_0x2a1d35){
this['parent'](_0x4f67a6,_0x2f95df);
this['tiledef']=_0x2a1d35||ig['CollisionMap']['defaultTileDef'];
for(var _0x549835 in this['tiledef'])_0x549835|0x0>this['lastSlope']&&(this['lastSlope']=_0x549835|0x0);

},'trace':function(_0x45bff5,_0x34ac6f,_0x452797,_0x13908d,_0x370f6d,_0x952755){
var _0x2740d5={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x45bff5,'y':_0x34ac6f
},'tile':{
'x':0x0,'y':0x0
}
},_0x138b50=Math['ceil'](Math['max'](Math['abs'](_0x452797),Math['abs'](_0x13908d))/this['tilesize']);
if(0x1<_0x138b50)for(var _0x4ef253=_0x452797/_0x138b50,_0x1515dc=_0x13908d/_0x138b50,_0x5c6f32=0x0;
_0x5c6f32<_0x138b50&&(_0x4ef253||_0x1515dc)&&!(this['_traceStep'](_0x2740d5,_0x45bff5,_0x34ac6f,_0x4ef253,_0x1515dc,_0x370f6d,_0x952755,_0x452797,_0x13908d,_0x5c6f32),_0x45bff5=_0x2740d5['pos']['x'],_0x34ac6f=_0x2740d5['pos']['y'],_0x2740d5['collision']['x']&&(_0x452797=_0x4ef253=0x0),_0x2740d5['collision']['y']&&(_0x13908d=_0x1515dc=0x0),_0x2740d5['collision']['slope']);
_0x5c6f32++);
else this['_traceStep'](_0x2740d5,_0x45bff5,_0x34ac6f,_0x452797,_0x13908d,_0x370f6d,_0x952755,_0x452797,_0x13908d,0x0);
return _0x2740d5;

},'_traceStep':function(_0x14fc45,_0x4314f3,_0xfae84b,_0x4b5559,_0x1fd39b,_0x42ac10,_0x2563c3,_0x205699,_0x2d38da,_0x10326f){
_0x14fc45['pos']['x']+=_0x4b5559;
_0x14fc45['pos']['y']+=_0x1fd39b;
var _0x3937aa=0x0;
if(_0x4b5559){
var _0x4904e4=0x0<_0x4b5559?_0x42ac10:0x0,_0x43a964=0x0>_0x4b5559?this['tilesize']:0x0,_0x3937aa=Math['max'](Math['floor'](_0xfae84b/this['tilesize']),0x0),_0x495c67=Math['min'](Math['ceil']((_0xfae84b+_0x2563c3)/this['tilesize']),this['height']);
_0x4b5559=Math['floor']((_0x14fc45['pos']['x']+_0x4904e4)/this['tilesize']);
var _0x28de9f=Math['floor']((_0x4314f3+_0x4904e4)/this['tilesize']);
if(0x0<_0x10326f||_0x4b5559==_0x28de9f||0x0>_0x28de9f||_0x28de9f>=this['width'])_0x28de9f=-0x1;
if(0x0<=_0x4b5559&&_0x4b5559<this['width'])for(var _0x4ffd03=_0x3937aa;
_0x4ffd03<_0x495c67&&!(-0x1!=_0x28de9f&&(_0x3937aa=this['data'][_0x4ffd03][_0x28de9f],0x1<_0x3937aa&&_0x3937aa<=this['lastSlope']&&this['_checkTileDef'](_0x14fc45,_0x3937aa,_0x4314f3,_0xfae84b,_0x205699,_0x2d38da,_0x42ac10,_0x2563c3,_0x28de9f,_0x4ffd03)));
_0x4ffd03++)if(_0x3937aa=this['data'][_0x4ffd03][_0x4b5559],0x1==_0x3937aa||_0x3937aa>this['lastSlope']||0x1<_0x3937aa&&this['_checkTileDef'](_0x14fc45,_0x3937aa,_0x4314f3,_0xfae84b,_0x205699,_0x2d38da,_0x42ac10,_0x2563c3,_0x4b5559,_0x4ffd03)){
if(0x1<_0x3937aa&&_0x3937aa<=this['lastSlope']&&_0x14fc45['collision']['slope'])break;
_0x14fc45['collision']['x']=!0x0;
_0x14fc45['tile']['x']=_0x3937aa;
_0x4314f3=_0x14fc45['pos']['x']=_0x4b5559*this['tilesize']-_0x4904e4+_0x43a964;
_0x205699=0x0;
break;

}
}if(_0x1fd39b){
_0x4904e4=0x0<_0x1fd39b?_0x2563c3:0x0;
_0x1fd39b=0x0>_0x1fd39b?this['tilesize']:0x0;
_0x3937aa=Math['max'](Math['floor'](_0x14fc45['pos']['x']/this['tilesize']),0x0);
_0x43a964=Math['min'](Math['ceil']((_0x14fc45['pos']['x']+_0x42ac10)/this['tilesize']),this['width']);
_0x4ffd03=Math['floor']((_0x14fc45['pos']['y']+_0x4904e4)/this['tilesize']);
_0x495c67=Math['floor']((_0xfae84b+_0x4904e4)/this['tilesize']);
if(0x0<_0x10326f||_0x4ffd03==_0x495c67||0x0>_0x495c67||_0x495c67>=this['height'])_0x495c67=-0x1;
if(0x0<=_0x4ffd03&&_0x4ffd03<this['height'])for(_0x4b5559=_0x3937aa;
_0x4b5559<_0x43a964&&!(-0x1!=_0x495c67&&(_0x3937aa=this['data'][_0x495c67][_0x4b5559],0x1<_0x3937aa&&_0x3937aa<=this['lastSlope']&&this['_checkTileDef'](_0x14fc45,_0x3937aa,_0x4314f3,_0xfae84b,_0x205699,_0x2d38da,_0x42ac10,_0x2563c3,_0x4b5559,_0x495c67)));
_0x4b5559++)if(_0x3937aa=this['data'][_0x4ffd03][_0x4b5559],0x1==_0x3937aa||_0x3937aa>this['lastSlope']||0x1<_0x3937aa&&this['_checkTileDef'](_0x14fc45,_0x3937aa,_0x4314f3,_0xfae84b,_0x205699,_0x2d38da,_0x42ac10,_0x2563c3,_0x4b5559,_0x4ffd03)){
if(0x1<_0x3937aa&&_0x3937aa<=this['lastSlope']&&_0x14fc45['collision']['slope'])break;
_0x14fc45['collision']['y']=!0x0;
_0x14fc45['tile']['y']=_0x3937aa;
_0x14fc45['pos']['y']=_0x4ffd03*this['tilesize']-_0x4904e4+_0x1fd39b;
break;

}
}
},'_checkTileDef':function(_0x144de8,_0x29d0e0,_0x771919,_0x4914f1,_0x301a60,_0x4fb55a,_0x22a8d7,_0x5b1738,_0x5a3734,_0x4c8da0){
var _0xeda9c7=this['tiledef'][_0x29d0e0];
if(!_0xeda9c7)return!0x1;
_0x29d0e0=(_0xeda9c7[0x2]-_0xeda9c7[0x0])*this['tilesize'];
var _0x188737=(_0xeda9c7[0x3]-_0xeda9c7[0x1])*this['tilesize'],_0x5d0bd3=_0xeda9c7[0x4];
_0x22a8d7=_0x771919+_0x301a60+(0x0>_0x188737?_0x22a8d7:0x0)-(_0x5a3734+_0xeda9c7[0x0])*this['tilesize'];
_0x5b1738=_0x4914f1+_0x4fb55a+(0x0<_0x29d0e0?_0x5b1738:0x0)-(_0x4c8da0+_0xeda9c7[0x1])*this['tilesize'];
if(0x0<_0x29d0e0*_0x5b1738-_0x188737*_0x22a8d7){
if(0x0>_0x301a60*-_0x188737+_0x4fb55a*_0x29d0e0)return _0x5d0bd3;
_0x5a3734=Math['sqrt'](_0x29d0e0*_0x29d0e0+_0x188737*_0x188737);
_0x4c8da0=_0x188737/_0x5a3734;
_0x5a3734=-_0x29d0e0/_0x5a3734;
var _0x3ec0cd=_0x22a8d7*_0x4c8da0+_0x5b1738*_0x5a3734,_0xeda9c7=_0x4c8da0*_0x3ec0cd,_0x3ec0cd=_0x5a3734*_0x3ec0cd;
if(_0xeda9c7*_0xeda9c7+_0x3ec0cd*_0x3ec0cd>=_0x301a60*_0x301a60+_0x4fb55a*_0x4fb55a)return _0x5d0bd3||0.5>_0x29d0e0*(_0x5b1738-_0x4fb55a)-_0x188737*(_0x22a8d7-_0x301a60);
_0x144de8['pos']['x']=_0x771919+_0x301a60-_0xeda9c7;
_0x144de8['pos']['y']=_0x4914f1+_0x4fb55a-_0x3ec0cd;
_0x144de8['collision']['slope']={
'x':_0x29d0e0,'y':_0x188737,'nx':_0x4c8da0,'ny':_0x5a3734
};
return!0x0;

}return!0x1;

}
});
var _0x188c18=0x1/0x3,_0x206c6c=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x206c6c,!0x0],6:[0x0,_0x206c6c,0x1,_0x188c18,!0x0],7:[0x0,_0x188c18,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x206c6c,0x1,0x1,0x0,!0x0],43:[_0x188c18,0x1,_0x206c6c,0x0,!0x0],54:[0x0,0x1,_0x188c18,0x0,!0x0],27:[0x0,0x0,0x1,_0x188c18,!0x0],28:[0x0,_0x188c18,0x1,_0x206c6c,!0x0],29:[0x0,_0x206c6c,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x188c18,0x1,!0x0],44:[_0x188c18,0x0,_0x206c6c,0x1,!0x0],55:[_0x206c6c,0x0,0x1,0x1,!0x0],16:[0x1,_0x188c18,0x0,0x0,!0x0],17:[0x1,_0x206c6c,0x0,_0x188c18,!0x0],18:[0x1,0x1,0x0,_0x206c6c,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x188c18,0x1,0x0,0x0,!0x0],41:[_0x206c6c,0x1,_0x188c18,0x0,!0x0],52:[0x1,0x1,_0x206c6c,0x0,!0x0],38:[0x1,_0x206c6c,0x0,0x1,!0x0],39:[0x1,_0x188c18,0x0,_0x206c6c,!0x0],40:[0x1,0x0,0x0,_0x188c18,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x206c6c,0x1,!0x0],42:[_0x206c6c,0x0,_0x188c18,0x1,!0x0],53:[_0x188c18,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x58cb90,_0x863d10,_0x289e25,_0x1665dd){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x58cb90+_0x289e25,'y':_0x863d10+_0x1665dd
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

},'init':function(_0x2982ac,_0x128e11,_0x458690){
this['parent'](_0x2982ac,_0x128e11);
this['setTileset'](_0x458690);

},'setTileset':function(_0x350c35){
this['tilesetName']=_0x350c35 instanceof ig['Image']?_0x350c35['path']:_0x350c35;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x4e53fe,_0x48058d){
this['scroll']['x']=_0x4e53fe/this['distance'];
this['scroll']['y']=_0x48058d/this['distance'];

},'preRenderMapToChunks':function(){
var _0x17c0d1=this['width']*this['tilesize']*ig['system']['scale'],_0x122dd9=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x17c0d1,_0x122dd9),this['chunkSize']);
var _0x1de6c3=Math['ceil'](_0x17c0d1/this['chunkSize']),_0x13a3e3=Math['ceil'](_0x122dd9/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x106ee3=0x0;
_0x106ee3<_0x13a3e3;
_0x106ee3++){
this['preRenderedChunks'][_0x106ee3]=[];
for(var _0x22c46e=0x0;
_0x22c46e<_0x1de6c3;
_0x22c46e++)this['preRenderedChunks'][_0x106ee3][_0x22c46e]=this['preRenderChunk'](_0x22c46e,_0x106ee3,_0x22c46e==_0x1de6c3-0x1?_0x17c0d1-_0x22c46e*this['chunkSize']:this['chunkSize'],_0x106ee3==_0x13a3e3-0x1?_0x122dd9-_0x106ee3*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x221004,_0x1d7b54,_0x289fe5,_0x43f7ca){
var _0x3d36e8=_0x289fe5/this['tilesize']/ ig['system']['scale']+0x1,_0x57e87b=_0x43f7ca/this['tilesize']/ ig['system']['scale']+0x1,_0x19a58e=_0x221004*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0xdfc88d=_0x1d7b54*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x221004=Math['floor'](_0x221004*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x1d7b54=Math['floor'](_0x1d7b54*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0xcf5c7=ig['$new']('canvas');
_0xcf5c7['width']=_0x289fe5;
_0xcf5c7['height']=_0x43f7ca;
_0xcf5c7['retinaResolutionEnabled']=!0x1;
_0x43f7ca=_0xcf5c7['getContext']('2d');
ig['System']['scaleMode'](_0xcf5c7,_0x43f7ca);
_0x289fe5=ig['system']['context'];
ig['system']['context']=_0x43f7ca;
for(_0x43f7ca=0x0;
_0x43f7ca<_0x3d36e8;
_0x43f7ca++)for(var _0x370c00=0x0;
_0x370c00<_0x57e87b;
_0x370c00++)if(_0x43f7ca+_0x221004<this['width']&&_0x370c00+_0x1d7b54<this['height']){
var _0x3ec883=this['data'][_0x370c00+_0x1d7b54][_0x43f7ca+_0x221004];
_0x3ec883&&this['tiles']['drawTile'](_0x43f7ca*this['tilesize']-_0x19a58e,_0x370c00*this['tilesize']-_0xdfc88d,_0x3ec883-0x1,this['tilesize']);

}ig['system']['context']=_0x289fe5;
return _0xcf5c7;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x3e7c38=ig['system']['getDrawPos'](this['scroll']['x']),_0x2839da=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x516ee9=this['width']*this['tilesize']*ig['system']['scale'],_0x3e7c38=(_0x3e7c38%_0x516ee9+_0x516ee9)%_0x516ee9,_0x516ee9=this['height']*this['tilesize']*ig['system']['scale'],_0x2839da=(_0x2839da%_0x516ee9+_0x516ee9)%_0x516ee9;
var _0x516ee9=Math['max'](Math['floor'](_0x3e7c38/this['chunkSize']),0x0),_0x59ec38=Math['max'](Math['floor'](_0x2839da/this['chunkSize']),0x0),_0x2b8e52=Math['ceil']((_0x3e7c38+ig['system']['realWidth'])/this['chunkSize']),_0x4a542e=Math['ceil']((_0x2839da+ig['system']['realHeight'])/this['chunkSize']),_0x51a46f=this['preRenderedChunks'][0x0]['length'],_0x8e3954=this['preRenderedChunks']['length'];
this['repeat']||(_0x2b8e52=Math['min'](_0x2b8e52,_0x51a46f),_0x4a542e=Math['min'](_0x4a542e,_0x8e3954));
for(var _0x32af4b=0x0;
_0x59ec38<_0x4a542e;
_0x59ec38++){
for(var _0x48eb5c=0x0,_0x4b1300=_0x516ee9;
_0x4b1300<_0x2b8e52;
_0x4b1300++){
var _0x5047ee=this['preRenderedChunks'][_0x59ec38%_0x8e3954][_0x4b1300%_0x51a46f],_0x4ebe39=-_0x3e7c38+_0x4b1300*this['chunkSize']-_0x48eb5c,_0x1d9837=-_0x2839da+_0x59ec38*this['chunkSize']-_0x32af4b;
ig['system']['context']['drawImage'](_0x5047ee,_0x4ebe39,_0x1d9837);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x4ebe39,_0x1d9837,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x5047ee['width']<this['chunkSize']&&_0x4ebe39+_0x5047ee['width']<ig['system']['realWidth']&&(_0x48eb5c+=this['chunkSize']-_0x5047ee['width'],_0x2b8e52++);

}this['repeat']&&_0x5047ee['height']<this['chunkSize']&&_0x1d9837+_0x5047ee['height']<ig['system']['realHeight']&&(_0x32af4b+=this['chunkSize']-_0x5047ee['height'],_0x4a542e++);

}
},'drawTiled':function(){
for(var _0x1431aa=0x0,_0x27756b=null,_0x2ac65c=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x56d4bd=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x12fd35=this['scroll']['x']%this['tilesize'],_0x14d3b0=this['scroll']['y']%this['tilesize'],_0x25a146=-_0x12fd35-this['tilesize'],_0x12fd35=ig['system']['width']+this['tilesize']-_0x12fd35,_0x211be5=ig['system']['height']+this['tilesize']-_0x14d3b0,_0x4a1c1d=-0x1,_0x14d3b0=-_0x14d3b0-this['tilesize'];
_0x14d3b0<_0x211be5;
_0x4a1c1d++,_0x14d3b0+=this['tilesize']){
var _0x5cc169=_0x4a1c1d+_0x56d4bd;
if(_0x5cc169>=this['height']||0x0>_0x5cc169){
if(!this['repeat'])continue;
_0x5cc169=(_0x5cc169%this['height']+this['height'])%this['height'];

}for(var _0x2802e6=-0x1,_0x126228=_0x25a146;
_0x126228<_0x12fd35;
_0x2802e6++,_0x126228+=this['tilesize']){
_0x1431aa=_0x2802e6+_0x2ac65c;
if(_0x1431aa>=this['width']||0x0>_0x1431aa){
if(!this['repeat'])continue;
_0x1431aa=(_0x1431aa%this['width']+this['width'])%this['width'];

}if(_0x1431aa=this['data'][_0x5cc169][_0x1431aa])(_0x27756b=this['anims'][_0x1431aa-0x1])?_0x27756b['draw'](_0x126228,_0x14d3b0):this['tiles']['drawTile'](_0x126228,_0x14d3b0,_0x1431aa-0x1,this['tilesize']);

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

},'loadLevel':function(_0x153b55){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0xe58dd=0x0;
_0xe58dd<_0x153b55['entities']['length'];
_0xe58dd++){
var _0x5f110f=_0x153b55['entities'][_0xe58dd];
this['spawnEntity'](_0x5f110f['type'],_0x5f110f['x'],_0x5f110f['y'],_0x5f110f['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0xe58dd=0x0;
_0xe58dd<_0x153b55['layer']['length'];
_0xe58dd++)if(_0x5f110f=_0x153b55['layer'][_0xe58dd],'collision'==_0x5f110f['name'])this['collisionMap']=new ig['CollisionMap'](_0x5f110f['tilesize'],_0x5f110f['data']);
else{
var _0x5f31bd=new ig['BackgroundMap'](_0x5f110f['tilesize'],_0x5f110f['data'],_0x5f110f['tilesetName']);
_0x5f31bd['anims']=this['backgroundAnims'][_0x5f110f['tilesetName']]||{

};
_0x5f31bd['repeat']=_0x5f110f['repeat'];
_0x5f31bd['distance']=_0x5f110f['distance'];
_0x5f31bd['foreground']=!!_0x5f110f['foreground'];
_0x5f31bd['preRender']=!!_0x5f110f['preRender'];
_0x5f31bd['name']=_0x5f110f['name'];
this['backgroundMaps']['push'](_0x5f31bd);

}for(_0xe58dd=0x0;
_0xe58dd<this['entities']['length'];
_0xe58dd++)this['entities'][_0xe58dd]['ready']();

},'loadLevelDeferred':function(_0x5ca388){
this['_levelToLoad']=_0x5ca388;

},'getMapByName':function(_0xe171a7){
if('collision'==_0xe171a7)return this['collisionMap'];
for(var _0x68b903=0x0;
_0x68b903<this['backgroundMaps']['length'];
_0x68b903++)if(this['backgroundMaps'][_0x68b903]['name']==_0xe171a7)return this['backgroundMaps'][_0x68b903];
return null;

},'getEntityByName':function(_0x4f5a96){
return this['namedEntities'][_0x4f5a96];

},'getEntitiesByType':function(_0x294142){
_0x294142='string'===typeof _0x294142?ig['global'][_0x294142]:_0x294142;
for(var _0x4c21a1=[],_0x16354a=0x0;
_0x16354a<this['entities']['length'];
_0x16354a++){
var _0xe1f224=this['entities'][_0x16354a];
_0xe1f224 instanceof _0x294142&&!_0xe1f224['_killed']&&_0x4c21a1['push'](_0xe1f224);

}return _0x4c21a1;

},'spawnEntity':function(_0x41b6bc,_0x5b6fde,_0x1ffee1,_0x232c2c){
var _0x568532='string'===typeof _0x41b6bc?ig['global'][_0x41b6bc]:_0x41b6bc;
if(!_0x568532)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x41b6bc;
_0x41b6bc=new _0x568532(_0x5b6fde,_0x1ffee1,_0x232c2c||{

});
this['entities']['push'](_0x41b6bc);
_0x41b6bc['name']&&(this['namedEntities'][_0x41b6bc['name']]=_0x41b6bc);
return _0x41b6bc;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x42f4a8){
_0x42f4a8['name']&&delete this['namedEntities'][_0x42f4a8['name']];
_0x42f4a8['_killed']=!0x0;
_0x42f4a8['type']=ig['Entity']['TYPE']['NONE'];
_0x42f4a8['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x42f4a8['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x42f4a8);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x5d6943=0x0;
_0x5d6943<this['_deferredKill']['length'];
_0x5d6943++)this['_deferredKill'][_0x5d6943]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x5d6943]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x4c99c3 in this['backgroundAnims']){
var _0x5d6943=this['backgroundAnims'][_0x4c99c3],_0x5b2c4e;
for(_0x5b2c4e in _0x5d6943)_0x5d6943[_0x5b2c4e]['update']();

}
},'updateEntities':function(){
for(var _0x32986c=0x0;
_0x32986c<this['entities']['length'];
_0x32986c++){
var _0x5047d9=this['entities'][_0x32986c];
_0x5047d9['_killed']||_0x5047d9['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x306ec5;
for(_0x306ec5=0x0;
_0x306ec5<this['backgroundMaps']['length'];
_0x306ec5++){
var _0x538fdd=this['backgroundMaps'][_0x306ec5];
if(_0x538fdd['foreground'])break;
_0x538fdd['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x538fdd['draw']();

}this['drawEntities']();
for(_0x306ec5;
_0x306ec5<this['backgroundMaps']['length'];
_0x306ec5++)_0x538fdd=this['backgroundMaps'][_0x306ec5],_0x538fdd['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x538fdd['draw']();

},'drawEntities':function(){
for(var _0x458dbb=0x0;
_0x458dbb<this['entities']['length'];
_0x458dbb++)this['entities'][_0x458dbb]['draw']();

},'checkEntities':function(){
for(var _0x3a5eb1={

},_0x3dcfd8=0x0;
_0x3dcfd8<this['entities']['length'];
_0x3dcfd8++){
var _0x41b8df=this['entities'][_0x3dcfd8];
if(!(_0x41b8df['type']==ig['Entity']['TYPE']['NONE']&&_0x41b8df['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x41b8df['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x2759c6={

},_0x14d7d5=Math['floor'](_0x41b8df['pos']['y']/this['cellSize']),_0x456d82=Math['floor']((_0x41b8df['pos']['x']+_0x41b8df['size']['x'])/this['cellSize'])+0x1,_0x1f0dc5=Math['floor']((_0x41b8df['pos']['y']+_0x41b8df['size']['y'])/this['cellSize'])+0x1,_0x52039b=Math['floor'](_0x41b8df['pos']['x']/this['cellSize']);
_0x52039b<_0x456d82;
_0x52039b++)for(var _0x506c5d=_0x14d7d5;
_0x506c5d<_0x1f0dc5;
_0x506c5d++)if(_0x3a5eb1[_0x52039b])if(_0x3a5eb1[_0x52039b][_0x506c5d]){
for(var _0x3ca38b=_0x3a5eb1[_0x52039b][_0x506c5d],_0x15f712=0x0;
_0x15f712<_0x3ca38b['length'];
_0x15f712++)_0x41b8df['touches'](_0x3ca38b[_0x15f712])&&!_0x2759c6[_0x3ca38b[_0x15f712]['id']]&&(_0x2759c6[_0x3ca38b[_0x15f712]['id']]=!0x0,ig['Entity']['checkPair'](_0x41b8df,_0x3ca38b[_0x15f712]));
_0x3ca38b['push'](_0x41b8df);

}else _0x3a5eb1[_0x52039b][_0x506c5d]=[_0x41b8df];
else _0x3a5eb1[_0x52039b]={

},_0x3a5eb1[_0x52039b][_0x506c5d]=[_0x41b8df];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x4af162,_0x506702){
return _0x4af162['zIndex']-_0x506702['zIndex'];

},'POS_X':function(_0x2648bf,_0x3c5bd9){
return _0x2648bf['pos']['x']+_0x2648bf['size']['x']-(_0x3c5bd9['pos']['x']+_0x3c5bd9['size']['x']);

},'POS_Y':function(_0x1ff63f,_0x4449cd){
return _0x1ff63f['pos']['y']+_0x1ff63f['size']['y']-(_0x4449cd['pos']['y']+_0x4449cd['size']['y']);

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
'CRISP':function(_0x119784,_0xf4df14){
_0xf4df14['imageSmoothingEnabled']=_0xf4df14['msImageSmoothingEnabled']=_0xf4df14['mozImageSmoothingEnabled']=_0xf4df14['oImageSmoothingEnabled']=!0x1;
_0x119784['style']['imageRendering']='-moz-crisp-edges';
_0x119784['style']['imageRendering']='-o-crisp-edges';
_0x119784['style']['imageRendering']='-webkit-optimize-contrast';
_0x119784['style']['imageRendering']='crisp-edges';
_0x119784['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x1122d5,_0x17834f){
_0x17834f['imageSmoothingEnabled']=_0x17834f['msImageSmoothingEnabled']=_0x17834f['mozImageSmoothingEnabled']=_0x17834f['oImageSmoothingEnabled']=!0x0;
_0x1122d5['style']['imageRendering']='';
_0x1122d5['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0xb2e637=!0x1;
try{
_0xb2e637=window['self']!==window['top'],!0x1===_0xb2e637&&(_0xb2e637=0x0<window['frames']['length']);

}catch(_0x4e14b8){
_0xb2e637=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x5c1ae0){
var _0x4fcc55=_0x5c1ae0['target']['tagName'];
if(!('INPUT'==_0x4fcc55||'TEXTAREA'==_0x4fcc55))if(_0x4fcc55='keydown'==_0x5c1ae0['type']?_0x5c1ae0['keyCode']:0x2==_0x5c1ae0['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0xb2e637&&0x0>_0x4fcc55&&window['focus'](),('touchstart'==_0x5c1ae0['type']||'mousedown'==_0x5c1ae0['type'])&&this['mousemove'](_0x5c1ae0),_0x4fcc55=this['bindings'][_0x4fcc55])this['actions'][_0x4fcc55]=!0x0,this['locks'][_0x4fcc55]||(this['presses'][_0x4fcc55]=!0x0,this['locks'][_0x4fcc55]=!0x0),_0x5c1ae0['stopPropagation'](),_0x5c1ae0['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x5bfe01){
var _0x5436b2=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0xd3f84f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xd3f84f=ig['system']['canvas']['getBoundingClientRect']());
_0x5bfe01=_0x5bfe01['touches']?_0x5bfe01['touches'][0x0]:_0x5bfe01;
this['mouse']['x']=(_0x5bfe01['clientX']-_0xd3f84f['left'])/_0x5436b2;
this['mouse']['y']=(_0x5bfe01['clientY']-_0xd3f84f['top'])/_0x5436b2;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5bd164){

}
},'keyup':function(_0x5e744e){
var _0x406234=_0x5e744e['target']['tagName'];
if(!('INPUT'==_0x406234||'TEXTAREA'==_0x406234))if(_0x406234=this['bindings']['keyup'==_0x5e744e['type']?_0x5e744e['keyCode']:0x2==_0x5e744e['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x406234]=!0x0;
_0x5e744e['stopPropagation']();
_0x5e744e['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x21b5a6){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'leaguespartan','source':'media/fonts/leaguespartan-bold'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x1ea8d1=document['createElement']('style');
_0x1ea8d1['type']='text/css';
for(var _0x5a04ed='',_0x52e19c=0x0;
_0x52e19c<this['fonts']['length'];
_0x52e19c++)var _0x28bc3c=this['fonts'][_0x52e19c],_0x5a04ed=_0x5a04ed+('@font-face\x20{
font-family:\x20\x27'+_0x28bc3c['name']+'\x27;
src:\x20url(\x27'+_0x28bc3c['source']+'.otf\x27)\x20format(\x27OpenType\x27)
}');
_0x1ea8d1['appendChild'](document['createTextNode'](_0x5a04ed));
document['head']['appendChild'](_0x1ea8d1);

}
},'isValid':function(){
for(var _0x3cb860=0x0;
_0x3cb860<this['fonts']['length'];
_0x3cb860++)if(!this['_isValidName'](this['fonts'][_0x3cb860]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x4b296c){
return-0x1==_0x4b296c['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x5e7764,_0x2d0fae){
this['onload']=_0x5e7764;
this['onerror']=_0x2d0fae;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x5cf458=[],_0x23948f=0x0;
_0x23948f<this['fontInfo']['fonts']['length'];
_0x23948f++){
var _0x20af72=new FontFaceObserver(this['fontInfo']['fonts'][_0x23948f]['name']);
_0x5cf458['push'](_0x20af72['load']());

}Promise['all'](_0x5cf458)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x7d3353,_0x43ba4d,_0x2b3a21,_0x2c6bb2){
if(this['JQUERYAVAILABLE'])_0x7d3353['on'](_0x43ba4d,_0x2b3a21);
else _0x7d3353['addEventListener'](_0x43ba4d,_0x2b3a21,_0x2c6bb2);

},'create':function(_0x286140){
return this['JQUERYAVAILABLE']?$('<'+_0x286140+'>'):ig['$new'](_0x286140);

},'getElementByClass':function(_0x42916c){
return this['JQUERYAVAILABLE']?$('.'+_0x42916c):document['getElementsByClassName'](_0x42916c);

},'getElementById':function(_0x20b116){
return this['JQUERYAVAILABLE']?0x0<$(_0x20b116)['length']?$(_0x20b116):null:ig['$'](_0x20b116);

},'appendChild':function(_0x769b78,_0x1bc566){
this['JQUERYAVAILABLE']?_0x769b78['append'](_0x1bc566):_0x769b78['appendChild'](_0x1bc566);

},'appendToBody':function(_0x14a5e5){
this['JQUERYAVAILABLE']?$('body')['append'](_0x14a5e5):document['body']['appendChild'](_0x14a5e5);

},'resize':function(_0x3682f2,_0xfb2f56,_0x5d5460){
if(this['JQUERYAVAILABLE'])_0x3682f2['width'](_0xfb2f56['toFixed'](0x2)),_0x3682f2['height'](_0x5d5460['toFixed'](0x2));
else{
var _0x33a80b=_0x3682f2['style']['visibility'];
_0xfb2f56='width:'+_0xfb2f56['toFixed'](0x2)+'px;
\x20height:'+_0x5d5460['toFixed'](0x2)+'px;
';
this['attr'](_0x3682f2,'style',_0xfb2f56);
_0x3682f2['style']['visibility']=_0x33a80b;

}
},'resizeOffsetLeft':function(_0x19645f,_0x3d27b5,_0x3f5aa1,_0x3ca49e){
if(this['JQUERYAVAILABLE'])_0x19645f['width'](_0x3d27b5['toFixed'](0x2)),_0x19645f['height'](_0x3f5aa1['toFixed'](0x2)),_0x19645f['css']('left',_0x3ca49e);
else{
var _0x550321=_0x19645f['style']['visibility'];
_0x3d27b5='width:'+_0x3d27b5['toFixed'](0x2)+'px;
\x20height:'+_0x3f5aa1['toFixed'](0x2)+'px;
\x20left:\x20'+_0x3ca49e['toFixed'](0x2)+'px;
';
this['attr'](_0x19645f,'style',_0x3d27b5);
_0x19645f['style']['visibility']=_0x550321;

}
},'resizeOffset':function(_0x4893d3,_0xe3868d,_0x200de8,_0x51eed0,_0x4811aa){
if(this['JQUERYAVAILABLE'])_0x4893d3['width'](_0xe3868d['toFixed'](0x2)),_0x4893d3['height'](_0x200de8['toFixed'](0x2)),_0x4893d3['css']('left',_0x51eed0),_0x4893d3['css']('top',_0x4811aa);
else{
var _0x25c302=_0x4893d3['style']['visibility'];
_0xe3868d='width:'+_0xe3868d['toFixed'](0x2)+'px;
\x20height:'+_0x200de8['toFixed'](0x2)+'px;
\x20left:\x20'+_0x51eed0['toFixed'](0x2)+'px;
\x20top:\x20'+_0x4811aa['toFixed'](0x2)+'px;
';
this['attr'](_0x4893d3,'style',_0xe3868d);
_0x4893d3['style']['visibility']=_0x25c302;

}
},'css':function(_0x1395a4,_0x30d504){
if(this['JQUERYAVAILABLE'])_0x1395a4['css'](_0x30d504);
else{
var _0x42755e='',_0x2f8862;
for(_0x2f8862 in _0x30d504)_0x42755e+=_0x2f8862+':'+_0x30d504[_0x2f8862]+';
';
this['attr'](_0x1395a4,'style',_0x42755e);

}
},'getOffsets':function(_0x139c22){
return this['JQUERYAVAILABLE']?(_0x139c22=_0x139c22['offset'](),{
'left':_0x139c22['left'],'top':_0x139c22['top']
}):{
'left':_0x139c22['offsetLeft'],'top':_0x139c22['offsetTop']
};

},'attr':function(_0x2550d4,_0x3242a4,_0x42880e){
if('undefined'===typeof _0x42880e)return this['JQUERYAVAILABLE']?_0x2550d4['attr'](_0x3242a4):_0x2550d4['getAttribute'](_0x3242a4);
this['JQUERYAVAILABLE']?_0x2550d4['attr'](_0x3242a4,_0x42880e):_0x2550d4['setAttribute'](_0x3242a4,_0x42880e);

},'show':function(_0x12e881){
_0x12e881&&'undefined'!==typeof _0x12e881&&(this['JQUERYAVAILABLE']?(_0x12e881['show'](),_0x12e881['css']('visibility','visible')):_0x12e881&&(_0x12e881['style']?_0x12e881['style']['visibility']='visible':_0x12e881[0x0]&&(_0x12e881[0x0]['style']['visibility']='visible')));

},'hide':function(_0x3210c8){
_0x3210c8&&'undefined'!==typeof _0x3210c8&&(this['JQUERYAVAILABLE']?(_0x3210c8['hide'](),_0x3210c8['css']('visibility','hidden')):_0x3210c8&&(_0x3210c8['style']?_0x3210c8['style']['visibility']='hidden':_0x3210c8[0x0]&&(_0x3210c8[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x2b86ca){
for(var _0x26ccec=window['location']['search']['substring'](0x1)['split']('&'),_0x4101f4=0x0;
_0x4101f4<_0x26ccec['length'];
_0x4101f4++){
var _0x234d55=_0x26ccec[_0x4101f4]['split']('=');
if(decodeURIComponent(_0x234d55[0x0])==_0x2b86ca)return decodeURIComponent(_0x234d55[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x41a3b2=this['getQueryVariable']('device');
if(_0x41a3b2)switch(_0x41a3b2){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0xf4007f=this['getQueryVariable']('force-rotate');
if(_0xf4007f)switch(_0xf4007f){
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
Vector2=function(_0x420372,_0x35ada4){
this['x']=_0x420372||0x0;
this['y']=_0x35ada4||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x417f26){
typeof _0x417f26===this['valType']&&(this['y']=_0x417f26);
return this['y'];

},'col':function(_0x5422e2){
typeof _0x5422e2===this['valType']&&(this['x']=_0x5422e2);
return this['x'];

},'add':function(_0xf4710d){
_0xf4710d instanceof Vector2?(this['x']+=_0xf4710d['x'],this['y']+=_0xf4710d['y']):(this['x']+=_0xf4710d,this['y']+=_0xf4710d);
return this;

},'sub':function(_0x1ef132){
_0x1ef132 instanceof Vector2?(this['x']-=_0x1ef132['x'],this['y']-=_0x1ef132['y']):(this['x']-=_0x1ef132,this['y']-=_0x1ef132);
return this;

},'mul':function(_0xfce7dc){
_0xfce7dc instanceof Vector2?(this['x']*=_0xfce7dc['x'],this['y']*=_0xfce7dc['y']):(this['x']*=_0xfce7dc,this['y']*=_0xfce7dc);
return this;

},'div':function(_0x32c053){
_0x32c053 instanceof Vector2?(0x0!=_0x32c053['x']&&(this['x']/=_0x32c053['x']),0x0!=_0x32c053['y']&&(this['y']/=_0x32c053['y'])):0x0!=_0x32c053&&(this['x']/=_0x32c053,this['y']/=_0x32c053);
return this;

},'equals':function(_0x2c40ab){
return this['x']==_0x2c40ab['x']&&this['y']==_0x2c40ab['y'];

},'dot':function(_0x3c1ef4){
return this['x']*_0x3c1ef4['x']+this['y']*_0x3c1ef4['y'];

},'cross':function(_0x2a6574){
return this['x']*_0x2a6574['y']-this['y']*_0x2a6574['x'];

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

},'angleTo':function(_0x341b11){
return Math['acos'](this['dot'](_0x341b11)/(this['length']()*_0x341b11['length']()));

},'toArray':function(_0x42634d){
return[this['x'],this['y']]['slice'](0x0,_0x42634d||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x51c4a7,_0x34c00c){
this['x']=_0x51c4a7;
this['y']=_0x34c00c;
return this;

},'unit':function(){
var _0x5c4fdd=this['length']();
if(0x0<_0x5c4fdd)return new Vector2(this['x']/_0x5c4fdd,this['y']/_0x5c4fdd);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x1103ec=this['x'];
this['x']=-this['y'];
this['y']=_0x1103ec;
return this;

},'turnLeft':function(){
var _0x4b7753=this['x'];
this['x']=this['y'];
this['y']=-_0x4b7753;
return this;

},'rotate':function(_0x28f9b9){
var _0x3a4b85=this['clone']();
this['x']=_0x3a4b85['x']*Math['cos'](_0x28f9b9)-_0x3a4b85['y']*Math['sin'](_0x28f9b9);
this['y']=_0x3a4b85['x']*Math['sin'](_0x28f9b9)+_0x3a4b85['y']*Math['cos'](_0x28f9b9);
return this;

}
};
Vector2['negative']=function(_0x3ce993){
return new Vector2(-_0x3ce993['x'],-_0x3ce993['y']);

};
Vector2['add']=function(_0x589b82,_0x2f7895){
return _0x2f7895 instanceof Vector2?new Vector2(_0x589b82['x']+_0x2f7895['x'],_0x589b82['y']+_0x2f7895['y']):new Vector2(_0x589b82['x']+v,_0x589b82['y']+v);

};
Vector2['subtract']=function(_0x14380b,_0x23eeab){
return _0x23eeab instanceof Vector2?new Vector2(_0x14380b['x']-_0x23eeab['x'],_0x14380b['y']-_0x23eeab['y']):new Vector2(_0x14380b['x']-v,_0x14380b['y']-v);

};
Vector2['multiply']=function(_0x3be588,_0x2f8336){
return _0x2f8336 instanceof Vector2?new Vector2(_0x3be588['x']*_0x2f8336['x'],_0x3be588['y']*_0x2f8336['y']):new Vector2(_0x3be588['x']*v,_0x3be588['y']*v);

};
Vector2['divide']=function(_0x5e3bba,_0x1034f2){
return _0x1034f2 instanceof Vector2?new Vector2(_0x5e3bba['x']/_0x1034f2['x'],_0x5e3bba['y']/_0x1034f2['y']):new Vector2(_0x5e3bba['x']/v,_0x5e3bba['y']/v);

};
Vector2['equals']=function(_0x24a2d3,_0x47858e){
return _0x24a2d3['x']==_0x47858e['x']&&_0x24a2d3['y']==_0x47858e['y'];

};
Vector2['dot']=function(_0x3f1f76,_0x1f07f5){
return _0x3f1f76['x']*_0x1f07f5['x']+_0x3f1f76['y']*_0x1f07f5['y'];

};
Vector2['cross']=function(_0x27480c,_0xdf5874){
return _0x27480c['x']*_0xdf5874['y']-_0x27480c['y']*_0xdf5874['x'];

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
},'init':function(_0x2a7f08){
this['domHandler']=_0x2a7f08;
if('undefined'===typeof _0x2a7f08)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x11bcc2=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x11bcc2['x'],this['mobile']['actualSize']['y']/_0x11bcc2['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x3fb245=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x3fb245=_0x3fb245['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x11bcc2['x']*_0x3fb245;
this['mobile']['actualSize']['y']=_0x11bcc2['y']*_0x3fb245;
this['scaleRatioMultiplier']['x']=_0x3fb245;
this['scaleRatioMultiplier']['y']=_0x3fb245;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x11bcc2=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x11bcc2['x'],this['desktop']['actualSize']['y']/_0x11bcc2['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x3fb245=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x3fb245=_0x3fb245['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x11bcc2['x']*_0x3fb245,this['desktop']['actualSize']['y']=_0x11bcc2['y']*_0x3fb245,this['scaleRatioMultiplier']['x']=_0x3fb245,this['scaleRatioMultiplier']['y']=_0x3fb245);

},'resizeLayers':function(){
for(var _0x1bcb67=0x0;
_0x1bcb67<this['coreDivsToResize']['length'];
_0x1bcb67++){
var _0x47b326=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x1bcb67]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x11ca34=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x241a4f=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x11ca34&&(_0x11ca34=0x0);
0x0>_0x241a4f&&(_0x241a4f=0x0);
ig['domHandler']['resizeOffset'](_0x47b326,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x11ca34,_0x241a4f);
var _0x369183=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x47b326,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x369183=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x11ca34=Math['min'](_0x369183['x'],_0x369183['y']),_0x369183=this['mobile']['actualResolution']['y']*_0x11ca34,_0x2440b2=this['mobile']['actualResolution']['x']*_0x11ca34,_0x11ca34=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x369183/0x2),_0x241a4f=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x2440b2/0x2);
0x0>_0x11ca34&&(_0x11ca34=0x0);
0x0>_0x241a4f&&(_0x241a4f=0x0);
ig['domHandler']['resizeOffset'](_0x47b326,Math['floor'](_0x369183),Math['floor'](_0x2440b2),_0x11ca34,_0x241a4f);

}
}else ig['domHandler']['resize'](_0x47b326,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x47b326,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x11ca34=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x241a4f=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x11ca34&&(_0x11ca34=0x0),0x0>_0x241a4f&&(_0x241a4f=0x0),ig['domHandler']['resizeOffset'](_0x47b326,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x11ca34,_0x241a4f));

}for(var _0x1df5c0 in this['adsToResize'])_0x1bcb67=ig['domHandler']['getElementById']('#'+_0x1df5c0),_0x47b326=ig['domHandler']['getElementById']('#'+_0x1df5c0+'-Box'),_0x369183=(window['innerWidth']-this['adsToResize'][_0x1df5c0]['box-width'])/0x2+'px',_0x11ca34=(window['innerHeight']-this['adsToResize'][_0x1df5c0]['box-height'])/0x2+'px',_0x1bcb67&&ig['domHandler']['css'](_0x1bcb67,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x47b326&&ig['domHandler']['css'](_0x47b326,{
'left':_0x369183,'top':_0x11ca34
});
_0x1bcb67=ig['domHandler']['getElementById']('#canvas');
_0x47b326=ig['domHandler']['getOffsets'](_0x1bcb67);
_0x1bcb67=_0x47b326['left'];
_0x47b326=_0x47b326['top'];
_0x369183=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x1df5c0 in this['dynamicClickableEntityDivs']){
_0x11ca34=ig['domHandler']['getElementById']('#'+_0x1df5c0);
if(ig['ua']['mobile']){
var _0x2440b2=this['dynamicClickableEntityDivs'][_0x1df5c0]['entity_pos_x'],_0x1f78da=this['dynamicClickableEntityDivs'][_0x1df5c0]['entity_pos_y'],_0x53281e=this['dynamicClickableEntityDivs'][_0x1df5c0]['width'],_0x241a4f=this['dynamicClickableEntityDivs'][_0x1df5c0]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x2440b2=Math['floor'](_0x1bcb67+_0x2440b2*this['scaleRatioMultiplier']['x'])+'px',_0x1f78da=Math['floor'](_0x47b326+_0x1f78da*this['scaleRatioMultiplier']['y'])+'px',_0x53281e=Math['floor'](_0x53281e*this['scaleRatioMultiplier']['x'])+'px',_0x241a4f=Math['floor'](_0x241a4f*this['scaleRatioMultiplier']['y'])+'px'):(_0x2440b2=Math['floor'](_0x2440b2*this['sizeRatio']['x'])+'px',_0x1f78da=Math['floor'](_0x1f78da*this['sizeRatio']['y'])+'px',_0x53281e=Math['floor'](_0x53281e*this['sizeRatio']['x'])+'px',_0x241a4f=Math['floor'](_0x241a4f*this['sizeRatio']['y'])+'px');

}else _0x2440b2=this['dynamicClickableEntityDivs'][_0x1df5c0]['entity_pos_x'],_0x1f78da=this['dynamicClickableEntityDivs'][_0x1df5c0]['entity_pos_y'],_0x53281e=this['dynamicClickableEntityDivs'][_0x1df5c0]['width'],_0x241a4f=this['dynamicClickableEntityDivs'][_0x1df5c0]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x2440b2=Math['floor'](_0x2440b2*this['sizeRatio']['x'])+'px',_0x1f78da=Math['floor'](_0x1f78da*this['sizeRatio']['y'])+'px',_0x53281e=Math['floor'](_0x53281e*this['sizeRatio']['x'])+'px',_0x241a4f=Math['floor'](_0x241a4f*this['sizeRatio']['y'])+'px'):(_0x2440b2=Math['floor'](_0x1bcb67+_0x2440b2*this['scaleRatioMultiplier']['x'])+'px',_0x1f78da=Math['floor'](_0x47b326+_0x1f78da*this['scaleRatioMultiplier']['y'])+'px',_0x53281e=Math['floor'](_0x53281e*this['scaleRatioMultiplier']['x'])+'px',_0x241a4f=Math['floor'](_0x241a4f*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x11ca34,{
'float':'left','position':'absolute','left':_0x2440b2,'top':_0x1f78da,'width':_0x53281e,'height':_0x241a4f,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x1df5c0]['font-size']&&ig['domHandler']['css'](_0x11ca34,{
'font-size':this['dynamicClickableEntityDivs'][_0x1df5c0]['font-size']*_0x369183+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x29a119=!0x1,_0x29a119=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x591a3f=this['domHandler']['getElementById']('#orientate'),_0xe11ac3=this['domHandler']['getElementById']('#game');
_0x29a119?(this['domHandler']['show'](_0x591a3f),this['domHandler']['hide'](_0xe11ac3),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0xe11ac3),this['domHandler']['hide'](_0x591a3f),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x2c24ee in this['adsToResize']){
var _0x26154f=ig['domHandler']['getElementById']('#'+_0x2c24ee),_0x1a2c71=ig['domHandler']['getElementById']('#'+_0x2c24ee+'-Box'),_0x5d32a0=(window['innerWidth']-this['adsToResize'][_0x2c24ee]['box-width'])/0x2+'px',_0x556765=(window['innerHeight']-this['adsToResize'][_0x2c24ee]['box-height'])/0x2+'px';
_0x26154f&&ig['domHandler']['css'](_0x26154f,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x1a2c71&&ig['domHandler']['css'](_0x1a2c71,{
'left':_0x5d32a0,'top':_0x556765
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x3ed1fe){
_0x3ed1fe['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x5ab15a){
_0x5ab15a['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x34cb9e){
_0x34cb9e['preventDefault']();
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
document['ontouchmove']=function(_0x22d8a8){
window['scrollTo'](0x0,0x1);
_0x22d8a8['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x25e709=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x1a6e94='ontouchstart'in document['documentElement'];
if(_0x25e709&&_0x1a6e94){
var _0x4a1e8c=_0x25e709=!0x1,_0x36f3ad=0x0,_0x2aca61=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x25e709=!0x0);

}catch(_0x4ce8ac){

}try{
if(_0x25e709)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0xed3523){

}_0x25e709=document['head']||document['body'];
_0x1a6e94=document['createElement']('style');
_0x1a6e94['type']='text/css';
_0x1a6e94['styleSheet']?_0x1a6e94['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x1a6e94['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x25e709['appendChild'](_0x1a6e94);
try{
addEventListener('test',null,{
get 'passive'(){
_0x4a1e8c=!0x0;

}
});

}catch(_0x4a9a86){

}document['addEventListener']('touchstart',function(_0x29b86d){
0x1===_0x29b86d['touches']['length']&&(_0x36f3ad=_0x29b86d['touches'][0x0]['clientY'],_0x2aca61=0x0===window['pageYOffset']);

},!!_0x4a1e8c&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x80bacd){
var _0x1ee98e;
if(_0x1ee98e=_0x2aca61){
_0x2aca61=!0x1;
_0x1ee98e=_0x80bacd['touches'][0x0]['clientY'];
var _0x494a54=_0x1ee98e-_0x36f3ad;
_0x1ee98e=(_0x36f3ad=_0x1ee98e,0x0<_0x494a54);

}if(_0x1ee98e)return _0x80bacd['preventDefault']();

},!!_0x4a1e8c&&{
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
},'run':function(_0x23437e,_0x12802d){
if(this['apiAvailable'][_0x23437e])this['apiAvailable'][_0x23437e](_0x12802d);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0xc042f1){
this['debug']&&console['log']('play\x20sound\x20',_0xc042f1);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x4aae18){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x4aae18?this['stayMuteFlag']=!0x0:_0x4aae18&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x16005b){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x16005b?this['stayMuteFlag']=!0x1:_0x16005b&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x4c6b26,_0x8af494){
this['parent'](_0x4c6b26,_0x8af494);
for(var _0x21c8df in _0x4c6b26)this['soundList'][_0x21c8df]=_0x21c8df,ig['music']['add'](_0x4c6b26[_0x21c8df]['path']+'.*',_0x21c8df);
_0x8af494&&_0x8af494['loop']&&(ig['music']['loop']=_0x8af494['loop']);

},'play':function(_0x2745f9){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x2745f9?ig['music']['play'](_0x2745f9):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x4da7f4){
console['log']('impactmusic:',_0x4da7f4);
ig['music']['volume']=0x0>_0x4da7f4?0x0:isNaN(_0x4da7f4)?0x1:0x1<_0x4da7f4?0x1:_0x4da7f4;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x4103eb){
this['parent'](_0x4103eb);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x55562e){
this['parent'](_0x55562e);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x218651,_0x2f5712){
this['parent'](_0x218651,_0x2f5712);
for(var _0x1cd04f in _0x218651){
var _0x1bae7b=new ig['Sound'](_0x218651[_0x1cd04f]['path']+'.*');
this['soundList'][_0x1cd04f]=_0x1bae7b;

}
},'play':function(_0x48fde2){
this['stayMuteFlag']||('object'===typeof _0x48fde2?(console['log'](_0x48fde2+'\x20exists'),_0x48fde2['play']()):'string'===typeof _0x48fde2&&this['soundList'][_0x48fde2]['play']());

},'stop':function(_0x3253b2){
this['parent'](_0x3253b2);
_0x3253b2['stop']();

},'volume':function(_0x401dc3){
ig['soundManager']['volume']=0x0>_0x401dc3?0x0:isNaN(_0x401dc3)?0x1:0x1<_0x401dc3?0x1:_0x401dc3;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x39e55d){
this['parent'](_0x39e55d);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x1bc36d){
this['parent'](_0x1bc36d);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x4abf1f,_0x31b54c){
this['parent'](_0x4abf1f,_0x31b54c);
for(var _0xc31ba in _0x4abf1f){
var _0x19364a=_0x4abf1f[_0xc31ba]['path'],_0x19364a=new Howl({
'src':[_0x19364a+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x19364a+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0xc31ba]=_0x19364a;

}
},'play':function(_0x24fd3c){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x24fd3c?_0x24fd3c['play']():'string'===typeof _0x24fd3c&&this['soundList'][_0x24fd3c]['play']());

},'stop':function(_0x5e8fe0){
this['parent'](_0x5e8fe0);
'object'===typeof _0x5e8fe0?_0x5e8fe0['stop']():'string'===typeof _0x5e8fe0&&this['soundList'][_0x5e8fe0]['stop']();

},'volume':function(_0x344c76){
for(var _0x109746 in this['soundList']){
if(0x0>_0x344c76){
this['soundList'][_0x109746]['volume'](0x0);
break;

}isNaN(_0x344c76)?this['soundList'][_0x109746]['volume'](0x1):0x1<_0x344c76?this['soundList'][_0x109746]['volume'](0x1):this['soundList'][_0x109746]['volume'](_0x344c76);

}
},'getVolume':function(){
for(var _0x4b09ad in this['soundList'])return this['soundList'][_0x4b09ad]['volume']();

},'mute':function(_0x9be2ff){
this['parent'](_0x9be2ff);
Howler['mute'](!0x0);

},'unmute':function(_0xf36779){
this['parent'](_0xf36779);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x1c3972,_0x9d3e99){
this['parent'](_0x1c3972,_0x9d3e99);
for(var _0x5195c3 in _0x1c3972){
var _0xe308f3=_0x1c3972[_0x5195c3]['path'],_0xe308f3=new Howl({
'src':[_0xe308f3+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xe308f3+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x5195c3]=_0xe308f3;

}
},'play':function(_0x11cbf4){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x11cbf4)this['bgmPlaying']=!0x0,_0x11cbf4['play']();
else if('string'===typeof _0x11cbf4)this['bgmPlaying']=!0x0,this['soundList'][_0x11cbf4]['play']();
else for(var _0x46751f in this['soundList']){
this['soundList'][_0x46751f]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x368dc8){
this['parent'](_0x368dc8);
if(this['bgmPlaying']){
for(var _0x45500b in this['soundList'])this['soundList'][_0x45500b]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x100299){
console['log']('howler',_0x100299);
for(var _0x34b2a7 in this['soundList']){
if(0x0>_0x100299){
this['soundList'][_0x34b2a7]['volume'](0x0);
break;

}isNaN(_0x100299)?this['soundList'][_0x34b2a7]['volume'](0x1):0x1<_0x100299?this['soundList'][_0x34b2a7]['volume'](0x1):this['soundList'][_0x34b2a7]['volume'](_0x100299);

}
},'getVolume':function(){
for(var _0x514b42 in this['soundList'])return this['soundList'][_0x514b42]['volume']();

},'mute':function(_0x1a9fe6){
this['parent'](_0x1a9fe6);
Howler['mute'](!0x0);

},'unmute':function(_0x39aa9c){
this['parent'](_0x39aa9c);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x29a0fe,_0x3fc788){
this['parent'](_0x29a0fe,_0x3fc788);
for(var _0xea4e40 in _0x29a0fe){
this['soundList'][_0xea4e40]=_0xea4e40;
var _0x7b8e71=_0x29a0fe[_0xea4e40]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x7b8e71+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x7b8e71+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x29a0fe[_0xea4e40]['startMp3'],'end':_0x29a0fe[_0xea4e40]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x274bda){
console['log']('jukebox:',_0x274bda);
0x0>=_0x274bda?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x274bda)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x274bda?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x274bda);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x5f1b91){
this['parent'](_0x5f1b91);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x5eadae){
this['parent'](_0x5eadae);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x2a4de7){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x48f896){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x4cd46c){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x2a4de7));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x2a4de7,this['initWebAudio'](_0x2a4de7));

},'initWebAudio':function(_0x3f51ba){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x3a7e35='start',_0x14bed0='stop',_0x488b94=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x488b94['start']&&(_0x3a7e35='noteOn');
this['webaudio']['compatibility']['start']=_0x3a7e35;
'function'!==typeof _0x488b94['stop']&&(_0x14bed0='noteOff');
this['webaudio']['compatibility']['stop']=_0x14bed0;
for(var _0x109ac1 in _0x3f51ba){
this['soundList'][_0x109ac1]=_0x109ac1;
var _0x14bed0=_0x3f51ba[_0x109ac1]['path'],_0x3a7e35=_0x14bed0+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0xe6b6a3=_0x14bed0+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0xe6b6a3=_0x3a7e35):(_0x14bed0=navigator['userAgent']['toLowerCase'](),-0x1!=_0x14bed0['indexOf']('safari')&&-0x1>=_0x14bed0['indexOf']('chrome')&&(_0xe6b6a3=_0x3a7e35),_0x14bed0['indexOf']('win64')&&(_0xe6b6a3=_0x3a7e35));
var _0x44f794=new XMLHttpRequest();
_0x44f794['open']('GET',_0xe6b6a3,!0x0);
_0x44f794['responseType']='arraybuffer';
_0x44f794['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x44f794['response'],function(_0x5029a2){
this['webaudio']['buffer']=_0x5029a2;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0xe6b6a3+'\x22.');

});

}['bind'](this);
_0x44f794['send']();
if(0x4==_0x44f794['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x1f992b){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x3f51ba));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x4d1cca=function(){
var _0x335b46=webaudio['context'],_0x3a7172=_0x335b46['createBuffer'](0x1,0x1,0x5622),_0x4ed6d6=_0x335b46['createBufferSource']();
_0x4ed6d6['buffer']=_0x3a7172;
_0x4ed6d6['connect'](_0x335b46['destination']);
'undefined'===typeof _0x4ed6d6['start']?_0x4ed6d6['noteOn'](0x0):_0x4ed6d6['start'](0x0);
setTimeout(function(){
(_0x4ed6d6['playbackState']===_0x4ed6d6['PLAYING_STATE']||_0x4ed6d6['playbackState']===_0x4ed6d6['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x4d1cca,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x4d1cca,!0x1);

}
},'initHTML5Audio':function(_0x583d3a){
if(this['useHTML5Audio']&&this['audio']){
var _0x42d185=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x42d185['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x42d185['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x42d185['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x42d185['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x42d185['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x42d185['canPlayType']('audio/x-m4a;
')||_0x42d185['canPlayType']('audio/m4a;
')||_0x42d185['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x42d185['canPlayType']('audio/x-mp4;
')||_0x42d185['canPlayType']('audio/mp4;
')||_0x42d185['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x42d185['canPlayType']('audio/webm;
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
for(var _0x4bf635 in _0x583d3a){
this['soundList'][_0x4bf635]=_0x4bf635;
var _0x2941d1=_0x583d3a[_0x4bf635]['path'],_0x42d185=_0x2941d1+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x2941d1=_0x2941d1+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0xf30f1c=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0xf30f1c=_0x42d185:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0xf30f1c=_0x2941d1);
if(_0xf30f1c){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0xf30f1c=_0x2941d1):(_0x583d3a=navigator['userAgent']['toLowerCase'](),-0x1!=_0x583d3a['indexOf']('safari')&&-0x1>=_0x583d3a['indexOf']('chrome')&&(_0xf30f1c=_0x2941d1));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0xf30f1c;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0xf30f1c;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x4c3f0a=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x4c3f0a,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x4c3f0a,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x1e5cf2,_0x367236){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x367236&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x4e9866='start',_0x5e84d4='stop',_0x34a932=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x34a932['start']&&(_0x4e9866='noteOn');
this['webaudio']['compatibility']['start']=_0x4e9866;
'function'!==typeof _0x34a932['stop']&&(_0x5e84d4='noteOff');
this['webaudio']['compatibility']['stop']=_0x5e84d4;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x28850e){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x1e5cf2||isNaN(_0x1e5cf2))_0x1e5cf2=0x0,this['pausedTime']&&(_0x1e5cf2=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x1e5cf2,this['webaudio']['buffer']['duration']-_0x1e5cf2),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x1e5cf2));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x1e5cf2);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x49c151=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x1e5cf2)&&(_0x1e5cf2=0x0,this['pausedTime']&&(_0x1e5cf2=this['pausedTime'])),_0x4e9866=this['_duration']-_0x1e5cf2,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x3122cd=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x3122cd;

}this['play']();

}['bind'](this),0x3e8*_0x4e9866+this['playDelay']),0x4===_0x49c151['readyState']||!_0x49c151['readyState']&&navigator['isCocoonJS'])_0x49c151['readyState']=0x4,_0x49c151['currentTime']=_0x1e5cf2,_0x49c151['muted']=this['muteFlag']||_0x49c151['muted'],_0x49c151['volume']=this['_volume'],setTimeout(function(){
_0x49c151['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x1e26b6=function(){
typeof('function'==this['play'])&&(this['play'](),_0x49c151['removeEventListener']('canplaythrough',_0x1e26b6,!0x1));

}['bind'](this);
_0x49c151['addEventListener']('canplaythrough',_0x1e26b6,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x428a0e=this['audio'];
0x4==_0x428a0e['readyState']&&(this['pausedTime']=_0x428a0e['currentTime'],_0x428a0e['currentTime']=0x0,_0x428a0e['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x53d088){
if(isNaN(_0x53d088)||null==_0x53d088)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x53d088,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x41039c){
this['parent'](_0x41039c);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x85028a){
this['parent'](_0x85028a);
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
},'touchPaddle':{
'path':'media/audio/touchpaddle'
},'touchTable':{
'path':'media/audio/touchtable'
},'clickButton':{
'path':'media/audio/soundbutton'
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

},'muteSFX':function(_0x48eb5b){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x48eb5b);

},'muteBGM':function(_0x204401){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x204401);

},'unmuteSFX':function(_0x14b86e){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x14b86e);

},'unmuteBGM':function(_0x13891d){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x13891d);

},'muteAll':function(_0x5c3be){
this['muteSFX'](_0x5c3be);
this['muteBGM'](_0x5c3be);

},'unmuteAll':function(_0x254c91){
this['unlockWebAudio']();
this['unmuteSFX'](_0x254c91);
this['unmuteBGM'](_0x254c91);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x5c0a4e;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0xb831bc=this['bgmPlayer']['jukeboxPlayer'];
if(_0xb831bc){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x5c0a4e=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x1b1ef8=0.1;
ig['ua']['mobile']&&(_0x1b1ef8=0.115,ig['ua']['android']&&(_0x1b1ef8=0.45,_0x5c0a4e&&(_0x1b1ef8=0.3)));
_0xb831bc['settings']['spritemap']['music']&&(_0x5c0a4e=_0xb831bc['settings']['spritemap']['music']['end']-_0x1b1ef8,_0xb831bc['getCurrentTime']()>=_0x5c0a4e&&(_0x5c0a4e=_0xb831bc['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0xb831bc['play'](_0x5c0a4e,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x1b1ef8)):_0xb831bc['setCurrentTime'](_0x5c0a4e)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x5c0a4e=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x1b1ef8=0.1,ig['ua']['mobile']&&(_0x1b1ef8=0.115,ig['ua']['android']&&(_0x1b1ef8=0.45,_0x5c0a4e&&(_0x1b1ef8=0.3))),_0xb831bc=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0xb831bc=0.05),ig['music']['currentTrack']&&(_0x5c0a4e=ig['music']['currentTrack']['duration']-_0x1b1ef8,ig['music']['currentTrack']['currentTime']>=_0x5c0a4e&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0xb831bc,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x1b1ef8)):ig['music']['currentTrack']['currentTime']=_0xb831bc)));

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
var _0x2599e3=null;
this['browserPrefixes']['forEach'](function(_0x5a4a7b){
if(this['getHiddenPropertyName'](_0x5a4a7b)in document)return _0x2599e3=_0x5a4a7b;

}['bind'](this));
return _0x2599e3;

},'getHiddenPropertyName':function(_0x74794d){
return _0x74794d?_0x74794d+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x38c84c){
return(_0x38c84c?_0x38c84c:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x12d87c){
return _0x12d87c?_0x12d87c+'VisibilityState':'visibilityState';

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

},'focus':function(_0x15931f){
window['focus']&&_0x15931f&&window['focus']();

},'handleDelayedEvent':function(_0x2ac34a){
if(!this['hasView']()||'pause'===_0x2ac34a['type']||'pageHide'===_0x2ac34a['type']||'blur'===_0x2ac34a['type']||'focusout'===_0x2ac34a['type']){
if('blur'===_0x2ac34a['type']||'focusout'===_0x2ac34a['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x2ac34a);

}if('focus'===_0x2ac34a['type']||'focusin'===_0x2ac34a['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x2ac34a);

},'startDelayedEventHandler':function(_0x42dac1){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x382144){
this['handleDelayedEvent'](_0x382144);

}['bind'](this,_0x42dac1),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x42dac1):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x24f75d){
this['handleDelayedEvent'](_0x24f75d);

}['bind'](this,_0x42dac1),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x42dac1):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x378c97){
this['handleDelayedEvent'](_0x378c97);

}['bind'](this,_0x42dac1),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x42dac1);

},'onChange':function(_0x9b0da7){
this['startDelayedEventHandler'](_0x9b0da7);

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

},'isSet':function(_0x59ee0a){
return null!==this['get'](_0x59ee0a);

},'initUnset':function(_0x57f557,_0x4f00d8){
null===this['get'](_0x57f557)&&this['set'](_0x57f557,_0x4f00d8);

},'get':function(_0x3a5407){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x3a5407));

}catch(_0x52078b){
return window['localStorage']['getItem'](_0x3a5407);

}
},'getInt':function(_0x5441e3){
return~~this['get'](_0x5441e3);

},'getFloat':function(_0x4d4b91){
return parseFloat(this['get'](_0x4d4b91));

},'getBool':function(_0x2dd6f5){
return!!this['get'](_0x2dd6f5);

},'key':function(_0x51eedc){
return this['isCapable']()?window['localStorage']['key'](_0x51eedc):null;

},'set':function(_0x1958ed,_0x66bae9){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x1958ed,JSON['stringify'](_0x66bae9));

}catch(_0x4abb0b){
console['log'](_0x4abb0b);

}
},'setHighest':function(_0x592b09,_0x487641){
_0x487641>this['getFloat'](_0x592b09)&&this['set'](_0x592b09,_0x487641);

},'remove':function(_0x1af1d3){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x1af1d3);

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
for(var _0x195f3f in this['bindings']){
this[_0x195f3f]=_0x195f3f;
for(var _0x3dda5e=0x0;
_0x3dda5e<this['bindings'][_0x195f3f]['length'];
_0x3dda5e++)ig['input']['bind'](this['bindings'][_0x195f3f][_0x3dda5e],_0x195f3f);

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
for(var _0x3bb4ac in this['bindings']){
this[_0x3bb4ac]=_0x3bb4ac;
for(var _0x5e9644=0x0;
_0x5e9644<this['bindings'][_0x3bb4ac]['length'];
_0x5e9644++)ig['input']['bind'](this['bindings'][_0x3bb4ac][_0x5e9644],_0x3bb4ac);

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
var _0x23c93c=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x23c93c&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x23c93c;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x5576d6){
return'object'==typeof _0x5576d6?_0x5576d6['pressed']:0x1==_0x5576d6;

},'buttonDown':function(_0x2da499){
if(_0x2da499=this['bindings'][_0x2da499])this['states'][_0x2da499]=!0x0,this['downLocks'][_0x2da499]||(this['presses'][_0x2da499]=!0x0,this['downLocks'][_0x2da499]=!0x0);

},'buttonUp':function(_0x50b54f){
if((_0x50b54f=this['bindings'][_0x50b54f])&&this['downLocks'][_0x50b54f]&&!this['upLocks'][_0x50b54f])this['states'][_0x50b54f]=!0x1,this['releases'][_0x50b54f]=!0x0,this['upLocks'][_0x50b54f]=!0x0;

},'clearPressed':function(){
for(var _0x1a03b9 in this['releases'])this['states'][_0x1a03b9]=!0x1,this['downLocks'][_0x1a03b9]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x4b52a2,_0xc4d50a){
this['bindings'][_0x4b52a2]=_0xc4d50a;

},'unbind':function(_0x1a89de){
this['releases'][this['bindings'][_0x1a89de]]=!0x0;
this['bindings'][_0x1a89de]=null;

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

},'state':function(_0x3d6be0){
return this['states'][_0x3d6be0];

},'pressed':function(_0x26879b){
return this['presses'][_0x26879b];

},'released':function(_0x336450){
return this['releases'][_0x336450];

},'clamp':function(_0x222ce5,_0x312bb0,_0x2e77d3){
return _0x222ce5<_0x312bb0?_0x312bb0:_0x222ce5>_0x2e77d3?_0x2e77d3:_0x222ce5;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x223c1e in this['bindings']){
for(var _0x5772b9=!0x1,_0x1c663d=0x0;
_0x1c663d<this['list']['length'];
_0x1c663d++){
var _0x359fc1=this['list'][_0x1c663d];
if(_0x359fc1&&_0x359fc1['buttons']&&this['buttonPressed'](_0x359fc1['buttons'][_0x223c1e])){
_0x5772b9=!0x0;
break;

}
}_0x5772b9?this['buttonDown'](_0x223c1e):this['buttonUp'](_0x223c1e);

}for(_0x1c663d=0x0;
_0x1c663d<this['list']['length'];
_0x1c663d++)if((_0x359fc1=this['list'][_0x1c663d])&&_0x359fc1['axes']){
_0x223c1e=_0x359fc1['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x5772b9=_0x359fc1['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x274f67=_0x359fc1['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x359fc1=_0x359fc1['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x223c1e)?0x0:_0x223c1e;
this['leftStick']['y']+=isNaN(_0x5772b9)?0x0:_0x5772b9;
this['rightStick']['x']+=isNaN(_0x274f67)?0x0:_0x274f67;
this['rightStick']['y']+=isNaN(_0x359fc1)?0x0:_0x359fc1;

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
for(var _0x4714f7 in this['bindings'])for(var _0x4d27a5=0x0;
_0x4d27a5<this['bindings'][_0x4714f7]['length'];
_0x4d27a5++)ig['gamepadInput']['bind'](this['bindings'][_0x4714f7][_0x4d27a5],_0x4714f7);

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
for(var _0x4c7c96=[],_0x448ef6=0x0;
_0x448ef6<ig['multitouchInput']['touches']['length'];
_0x448ef6++){
var _0x4c9db0=ig['multitouchInput']['touches'][_0x448ef6];
_0x4c7c96['push']({
'x':_0x4c9db0['x'],'y':_0x4c9db0['y']
});

}return _0x4c7c96;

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

},'touchmove':function(_0x491406){
if(ig['ua']['touchDevice']){
var _0x385ca1=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4ab9f5=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x385ca1=ig['system']['scale']*(_0x385ca1/ ig['system']['realWidth']),_0x4ab9f5=ig['system']['scale']*(_0x4ab9f5/ ig['system']['realHeight']);
if(_0x491406['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x491406['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x5d8787={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5d8787=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x4d7799=0x0;
_0x4d7799<_0x491406['touches']['length'];
_0x4d7799++){
var _0x5a5bc6=_0x491406['touches'][_0x4d7799];
_0x5a5bc6&&this['touches']['push']({
'x':(_0x5a5bc6['clientX']-_0x5d8787['left'])/_0x385ca1,'y':(_0x5a5bc6['clientY']-_0x5d8787['top'])/_0x4ab9f5
});

}
}else this['windowMove'](_0x491406);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x55d85d){

}
},'touchdown':function(_0x7196a3){
var _0xd4fc0=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x153e2c=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0xd4fc0=ig['system']['scale']*(_0xd4fc0/ ig['system']['realWidth']),_0x153e2c=ig['system']['scale']*(_0x153e2c/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x7196a3);
else if(ig['ua']['touchDevice']&&_0x7196a3['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x7196a3['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0xad4956={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xad4956=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3e5347=0x0;
_0x3e5347<_0x7196a3['touches']['length'];
_0x3e5347++){
var _0x54c898=_0x7196a3['touches'][_0x3e5347];
_0x54c898&&this['touches']['push']({
'x':(_0x54c898['clientX']-_0xad4956['left'])/_0xd4fc0,'y':(_0x54c898['clientY']-_0xad4956['top'])/_0x153e2c
});

}
}
},'touchup':function(_0x42cd09){
var _0x4c08c1=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x4c08c1=ig['system']['scale']*(_0x4c08c1/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x42cd09);
else{
this['lastEventUp']=_0x42cd09;
var _0x4e3305={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4e3305=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x42cd09=(_0x42cd09['changedTouches'][0x0]['clientX']-_0x4e3305['left'])/_0x4c08c1;
for(_0x4c08c1=0x0;
_0x4c08c1<this['touches']['length'];
_0x4c08c1++)this['touches'][_0x4c08c1]['x']>=_0x42cd09-0x28&&this['touches'][_0x4c08c1]['x']<=_0x42cd09+0x28&&this['touches']['splice'](_0x4c08c1,0x1);

}
}ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x183d1f){

}
},'windowKeyDown':function(_0x342554){
var _0x7dd513=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x595376=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x7dd513=ig['system']['scale']*(_0x7dd513/ ig['system']['realWidth']),_0x595376=ig['system']['scale']*(_0x595376/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x4f8162={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4f8162=ig['system']['canvas']['getBoundingClientRect']());
_0x342554=_0x342554['changedTouches']?_0x342554['changedTouches']:[_0x342554];
for(var _0x10c908=0x0;
_0x10c908<_0x342554['length'];
++_0x10c908){
for(var _0x4b183a=_0x342554[_0x10c908],_0x3e476a='undefined'!=typeof _0x4b183a['identifier']?_0x4b183a['identifier']:'undefined'!=typeof _0x4b183a['pointerId']?_0x4b183a['pointerId']:0x1,_0x2c07f6=(_0x4b183a['clientX']-_0x4f8162['left'])/_0x7dd513,_0x4b183a=(_0x4b183a['clientY']-_0x4f8162['top'])/_0x595376,_0x2bd1a4=0x0;
_0x2bd1a4<this['touches']['length'];
++_0x2bd1a4)this['touches'][_0x2bd1a4]['identifier']==_0x3e476a&&this['touches']['splice'](_0x2bd1a4,0x1);
this['touches']['push']({
'x':_0x2c07f6,'y':_0x4b183a,'identifier':_0x3e476a
});

}for(_0x7dd513=0x0;
_0x7dd513<this['touches']['length'];
_0x7dd513++);

}
},'windowKeyUp':function(_0x2669c5){
_0x2669c5='undefined'!=typeof _0x2669c5['identifier']?_0x2669c5['identifier']:'undefined'!=typeof _0x2669c5['pointerId']?_0x2669c5['pointerId']:0x1;
for(var _0x405385=0x0;
_0x405385<this['touches']['length'];
++_0x405385)this['touches'][_0x405385]['identifier']==_0x2669c5&&this['touches']['splice'](_0x405385,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x39654){

}
},'windowMove':function(_0x133d9b){
var _0x57b9dc=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5d2f68=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x57b9dc=ig['system']['scale']*(_0x57b9dc/ ig['system']['realWidth']),_0x5d2f68=ig['system']['scale']*(_0x5d2f68/ ig['system']['realHeight']),_0x42438e={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x42438e=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x21925e='undefined'!=typeof _0x133d9b['identifier']?_0x133d9b['identifier']:'undefined'!=typeof _0x133d9b['pointerId']?_0x133d9b['pointerId']:0x1,_0x3eb48a=0x0;
_0x3eb48a<this['touches']['length'];
++_0x3eb48a)if(this['touches'][_0x3eb48a]['identifier']==_0x21925e){
var _0x178452=(_0x133d9b['clientY']-_0x42438e['top'])/_0x5d2f68;
this['touches'][_0x3eb48a]['x']=(_0x133d9b['clientX']-_0x42438e['left'])/_0x57b9dc;
this['touches'][_0x3eb48a]['y']=_0x178452;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x46fc5f){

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

},'initUnset':function(_0x2d03d8,_0x5b109a){
null===this['get'](_0x2d03d8)&&this['set'](_0x2d03d8,_0x5b109a);

},'set':function(_0x43012e,_0xb48770){
this['tempData'][_0x43012e]=JSON['stringify'](_0xb48770);

},'setHighest':function(_0x22ca93,_0xece85e){
_0xece85e>this['getFloat'](_0x22ca93)&&this['set'](_0x22ca93,_0xece85e);

},'get':function(_0x45e8ce){
return'undefined'==typeof this['tempData'][_0x45e8ce]?null:JSON['parse'](this['tempData'][_0x45e8ce]);

},'getInt':function(_0x2c2c81){
return~~this['get'](_0x2c2c81);

},'getFloat':function(_0x5d3e66){
return parseFloat(this['get'](_0x5d3e66));

},'getBool':function(_0x16e025){
return!!this['get'](_0x16e025);

},'isSet':function(_0x36fd44){
return null!==this['get'](_0x36fd44);

},'remove':function(_0x336651){
delete this['tempData'][_0x336651];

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

}catch(_0x4d4a27){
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

},'press':function(_0x301cd0){
return ig['input']['pressed'](_0x301cd0)||this['gamepad']&&this['gamepad']['press'](_0x301cd0)?!0x0:!0x1;

},'held':function(_0x4c8d43){
return ig['input']['state'](_0x4c8d43)||this['gamepad']&&this['gamepad']['state'](_0x4c8d43)?!0x0:!0x1;

},'release':function(_0x221517){
return ig['input']['released'](_0x221517)||this['gamepad']&&this['gamepad']['released'](_0x221517)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x491936,_0x387756,_0x5e2ee5,_0x1afdf1,_0x2fd54a){
return _0x491936['x']>_0x387756+_0x1afdf1||_0x491936['x']<_0x387756||_0x491936['y']>_0x5e2ee5+_0x2fd54a||_0x491936['y']<_0x5e2ee5?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x58c9ce){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x33670d){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x33670d);

},'storageGet':function(_0x825633){
return!this['localStorageSupport']?null:this['storage']['get'](_0x825633);

},'storageSet':function(_0xd29a6f,_0xc85470){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0xd29a6f,_0xc85470);

},'assert':function(_0x4a4e25,_0x5790de,_0x3723af){
if(_0x5790de!==_0x3723af)throw'actualValue:'+_0x5790de+'\x20not\x20equal\x20to\x20testValue:'+_0x3723af+'\x20at\x20'+_0x4a4e25;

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
'sound':0.5,'music':0.5,'level':0x1,'score':0x0,'tutorial':!0x0
};

};
ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

};
ig['Game']['prototype']['loadAll']=function(){
var _0x263b69=this['storage']['get'](this['storageName']);
if(null===_0x263b69||'undefined'===typeof _0x263b69)_0x263b69=this['initData']();
for(var _0x4ba0aa in _0x263b69)this['sessionData'][_0x4ba0aa]=_0x263b69[_0x4ba0aa];
this['storage']['set'](this['storageName'],_0x263b69);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x3c7e2f=this['storage']['get'](this['storageName']),_0x77e81d;
for(_0x77e81d in _0x3c7e2f)_0x3c7e2f[_0x77e81d]=this['sessionData'][_0x77e81d];
this['storage']['set'](this['storageName'],_0x3c7e2f);

};
ig['Game']['prototype']['load']=function(_0x5115a8){
return this['storage']['get'](this['storageName'])[_0x5115a8];

};
ig['Game']['prototype']['save']=function(_0x3f8324,_0x297574){
var _0x4fc753=this['storage']['get'](this['storageName']);
_0x4fc753[_0x3f8324]=_0x297574;
this['storage']['set'](this['storageName'],_0x4fc753);

};

});
ig['baked']=!0x0;
ig['module']('game.entities.text.loading')['requires']('impact.entity')['defines'](function(){
EntityTextLoading=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/text/loading.png',0xca,0x2b),'size':{
'x':0xca,'y':0x2b
},'init':function(_0x444832,_0x4e70a8,_0x4a9c67){
this['parent'](_0x444832,_0x4e70a8,_0x4a9c67);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation','impact.entity','game.entities.text.loading')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bg':new ig['Image']('media/graphics/sprites/background/background.png'),'splashDesktop':new ig['Image']('media/graphics/splash/desktop/title.png'),'splashMobile':new ig['Image']('media/graphics/splash/mobile/title.png'),'loadingFrameImage':new ig['Image']('media/graphics/sprites/loading/loading-frame.png'),'loadingBarImage':new ig['Image']('media/graphics/sprites/loading/loading-bar.png'),'loadingImage':new ig['Image']('media/graphics/sprites/loading/loading.png'),'loadingBarSize':{
'x':0x12f,'y':0x2c
},'loadingImageSize':{
'x':0xca,'y':0x2b
},'init':function(_0x5657d0,_0x4e7608){
this['parent'](_0x5657d0,_0x4e7608);
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0x1f3bd7){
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

}catch(_0x4bf188){
console['log'](_0x4bf188);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x1f3bd7&&_0x1f3bd7();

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
0x1<=this['_drawStatus']&&1.5>=this['_drawStatus']&&(this['_drawStatus']+=0.1);
0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop');
0x2>this['drawCheck']&&this['drawCheck']++;
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x174afd,_0x4131f8;
_0x4131f8=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
var _0xadffcb=ig['responsive']['fillScale'];
_0x174afd=0.5*ig['responsive']['width']-this['loadingBarSize']['x']/0x2;
ig['responsive']['drawScaledImage'](this['bg'],_0x4131f8['x'],_0x4131f8['y'],_0xadffcb,0x2*_0xadffcb,0.5,0.5);
ig['ua']['mobile']?(this['splashMobile']['draw'](_0x4131f8['x']-0.5*this['splashMobile']['width'],_0x4131f8['y']-this['splashMobile']['height']),_0x4131f8=_0x4131f8['y']-0.5*this['splashMobile']['height']+this['splashMobile']['height']):(ig['system']['width']>ig['system']['height']?ig['responsive']['drawScaledImage'](this['splashDesktop'],_0x4131f8['x'],_0x4131f8['y']-0x64,0.5*_0xadffcb,0.5*_0xadffcb,0.5,0.5):ig['responsive']['drawScaledImage'](this['splashDesktop'],_0x4131f8['x'],_0x4131f8['y']-0x64,0x1*_0xadffcb,0x1*_0xadffcb,0.5,0.5),_0x4131f8=_0x4131f8['y']+this['splashDesktop']['height']-this['splashDesktop']['height']/0x5);
this['loadingFrameImage']['draw'](_0x174afd,_0x4131f8,0x0,0x0,this['loadingBarSize']['x'],this['loadingBarSize']['y']);
this['loadingBarImage']['draw'](_0x174afd+0xa,_0x4131f8+0x9,0x0,0x0,this['loadingBarSize']['x']*this['_drawStatus'],this['loadingBarSize']['y']);
this['loadingImage']['draw'](0.5*ig['responsive']['width']-this['loadingImageSize']['x']/0x2,_0x4131f8+0x64,0x0,0x0,this['loadingImageSize']['x'],this['loadingImageSize']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x484d90){
for(var _0x1f8dfb=0x0;
_0x1f8dfb<this['length'];
++_0x1f8dfb)if(this[_0x1f8dfb]===_0x484d90)return _0x1f8dfb;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x2fe798=[],_0x2821a5=0x0;
_0x2821a5<this['tweens']['length'];
_0x2821a5++)this['tweens'][_0x2821a5]['update'](),this['tweens'][_0x2821a5]['complete']||_0x2fe798['push'](this['tweens'][_0x2821a5]);
this['tweens']=_0x2fe798;

}
};
ig['Entity']['prototype']['tween']=function(_0x17008e,_0x2eb6c5,_0x406d5f){
_0x17008e=new ig['Tween'](this,_0x17008e,_0x2eb6c5,_0x406d5f);
this['tweens']['push'](_0x17008e);
return _0x17008e;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x160afe=0x0;
_0x160afe<this['tweens']['length'];
_0x160afe++)this['tweens'][_0x160afe]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x41a35b=0x0;
_0x41a35b<this['tweens']['length'];
_0x41a35b++)this['tweens'][_0x41a35b]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x3ef807){
for(var _0x72a562=0x0;
_0x72a562<this['tweens']['length'];
_0x72a562++)this['tweens'][_0x72a562]['stop'](_0x3ef807);

};
ig['Tween']=function(_0x37f058,_0x399afb,_0x3d1eef,_0x493ce2){
var _0x27ae59={

},_0x303b5e={

},_0x25f0e1={

},_0x4c7430=0x0,_0x2366d2=!0x1,_0x1655a9=!0x1,_0x262253=!0x1;
this['duration']=_0x3d1eef;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x493ce2);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x3bec79){
_0x262253=_0x3bec79;

};
this['initEnd']=function(_0x2a5153,_0x2865fb,_0x306bcb){
if('object'!==typeof _0x2865fb[_0x2a5153])_0x306bcb[_0x2a5153]=_0x2865fb[_0x2a5153];
else for(subprop in _0x2865fb[_0x2a5153])_0x306bcb[_0x2a5153]||(_0x306bcb[_0x2a5153]={

}),this['initEnd'](subprop,_0x2865fb[_0x2a5153],_0x306bcb[_0x2a5153]);

};
this['initStart']=function(_0x3643bc,_0x36f49f,_0x136bd0,_0x41a697){
if('object'!==typeof _0x136bd0[_0x3643bc])'undefined'!==typeof _0x36f49f[_0x3643bc]&&(_0x41a697[_0x3643bc]=_0x136bd0[_0x3643bc]);
else for(subprop in _0x136bd0[_0x3643bc])_0x41a697[_0x3643bc]||(_0x41a697[_0x3643bc]={

}),'undefined'!==typeof _0x36f49f[_0x3643bc]&&this['initStart'](subprop,_0x36f49f[_0x3643bc],_0x136bd0[_0x3643bc],_0x41a697[_0x3643bc]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x4c7430=0x0;
-0x1==_0x37f058['tweens']['indexOf'](this)&&_0x37f058['tweens']['push'](this);
_0x1655a9=!0x0;
_0x2366d2=new ig['Timer']();
for(var _0x318736 in _0x399afb)this['initEnd'](_0x318736,_0x399afb,_0x303b5e);
for(_0x318736 in _0x303b5e)this['initStart'](_0x318736,_0x303b5e,_0x37f058,_0x27ae59),this['initDelta'](_0x318736,_0x25f0e1,_0x37f058,_0x303b5e);

};
this['initDelta']=function(_0x472136,_0x2bd7d0,_0x247962,_0x2d931f){
if('object'!==typeof _0x2d931f[_0x472136])_0x2bd7d0[_0x472136]=_0x2d931f[_0x472136]-_0x247962[_0x472136];
else for(subprop in _0x2d931f[_0x472136])_0x2bd7d0[_0x472136]||(_0x2bd7d0[_0x472136]={

}),this['initDelta'](subprop,_0x2bd7d0[_0x472136],_0x247962[_0x472136],_0x2d931f[_0x472136]);

};
this['propUpdate']=function(_0x103178,_0x2824e8,_0x1815f9,_0x1f4fb5,_0x4d4f2f){
if('object'!==typeof _0x1815f9[_0x103178])_0x2824e8[_0x103178]='undefined'!=typeof _0x1815f9[_0x103178]?_0x1815f9[_0x103178]+_0x1f4fb5[_0x103178]*_0x4d4f2f:_0x2824e8[_0x103178];
else for(subprop in _0x1815f9[_0x103178])this['propUpdate'](subprop,_0x2824e8[_0x103178],_0x1815f9[_0x103178],_0x1f4fb5[_0x103178],_0x4d4f2f);

};
this['propSet']=function(_0x37fd46,_0x5318b9,_0x2baf7d){
if('object'!==typeof _0x5318b9[_0x37fd46])_0x2baf7d[_0x37fd46]=_0x5318b9[_0x37fd46];
else for(subprop in _0x5318b9[_0x37fd46])_0x2baf7d[_0x37fd46]||(_0x2baf7d[_0x37fd46]={

}),this['propSet'](subprop,_0x5318b9[_0x37fd46],_0x2baf7d[_0x37fd46]);

};
this['update']=function(){
if(!_0x1655a9)return!0x1;
if(this['delay']){
if(_0x2366d2['delta']()<this['delay'])return;
this['delay']=0x0;
_0x2366d2['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x2f230d=(_0x2366d2['delta']()+_0x4c7430)/this['duration'],_0x2f230d=0x1<_0x2f230d?0x1:_0x2f230d,_0x3eed1f=this['easing'](_0x2f230d);
for(property in _0x25f0e1)this['propUpdate'](property,_0x37f058,_0x27ae59,_0x25f0e1,_0x3eed1f);
if(0x1<=_0x2f230d){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x262253&&_0x262253['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x27ae59)this['propSet'](property,_0x27ae59,_0x37f058);
_0x4c7430=0x0;
_0x2366d2['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x2f230d={

};
_0x3eed1f={

};
ig['merge'](_0x2f230d,_0x303b5e);
ig['merge'](_0x3eed1f,_0x27ae59);
ig['merge'](_0x27ae59,_0x2f230d);
ig['merge'](_0x303b5e,_0x3eed1f);
for(property in _0x303b5e)this['initDelta'](property,_0x25f0e1,_0x37f058,_0x303b5e);
_0x4c7430=0x0;
_0x2366d2['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x2366d2&&_0x2366d2['delta']&&(_0x4c7430+=_0x2366d2['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x2366d2&&_0x2366d2['reset']&&_0x2366d2['reset']();

};
this['stop']=function(_0xbeb983){
_0xbeb983&&(this['loop']=this['complete']=this['paused']=!0x1,_0x4c7430+=_0x3d1eef,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x38648b){
return _0x38648b;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x5b3e8f){
return _0x5b3e8f*_0x5b3e8f;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x16f847){
return-_0x16f847*(_0x16f847-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x7389c0){
return 0x1>(_0x7389c0*=0x2)?0.5*_0x7389c0*_0x7389c0:-0.5*(--_0x7389c0*(_0x7389c0-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x4a2849){
return _0x4a2849*_0x4a2849*_0x4a2849;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x40c698){
return--_0x40c698*_0x40c698*_0x40c698+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x3cfb2f){
return 0x1>(_0x3cfb2f*=0x2)?0.5*_0x3cfb2f*_0x3cfb2f*_0x3cfb2f:0.5*((_0x3cfb2f-=0x2)*_0x3cfb2f*_0x3cfb2f+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x549d95){
return _0x549d95*_0x549d95*_0x549d95*_0x549d95;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x1735cc){
return-(--_0x1735cc*_0x1735cc*_0x1735cc*_0x1735cc-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x2c616d){
return 0x1>(_0x2c616d*=0x2)?0.5*_0x2c616d*_0x2c616d*_0x2c616d*_0x2c616d:-0.5*((_0x2c616d-=0x2)*_0x2c616d*_0x2c616d*_0x2c616d-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x422d26){
return _0x422d26*_0x422d26*_0x422d26*_0x422d26*_0x422d26;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x51fa13){
return(_0x51fa13-=0x1)*_0x51fa13*_0x51fa13*_0x51fa13*_0x51fa13+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x5d2e7f){
return 0x1>(_0x5d2e7f*=0x2)?0.5*_0x5d2e7f*_0x5d2e7f*_0x5d2e7f*_0x5d2e7f*_0x5d2e7f:0.5*((_0x5d2e7f-=0x2)*_0x5d2e7f*_0x5d2e7f*_0x5d2e7f*_0x5d2e7f+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x1402cd){
return-Math['cos'](_0x1402cd*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x561878){
return Math['sin'](_0x561878*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0xfeb662){
return-0.5*(Math['cos'](Math['PI']*_0xfeb662)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x3cc67a){
return 0x0==_0x3cc67a?0x0:Math['pow'](0x2,0xa*(_0x3cc67a-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x496ee4){
return 0x1==_0x496ee4?0x1:-Math['pow'](0x2,-0xa*_0x496ee4)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0xf4c203){
return 0x0==_0xf4c203?0x0:0x1==_0xf4c203?0x1:0x1>(_0xf4c203*=0x2)?0.5*Math['pow'](0x2,0xa*(_0xf4c203-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0xf4c203-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x36012b){
return-(Math['sqrt'](0x1-_0x36012b*_0x36012b)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0xff9bf){
return Math['sqrt'](0x1- --_0xff9bf*_0xff9bf);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x343fc1){
return 0x1>(_0x343fc1/=0.5)?-0.5*(Math['sqrt'](0x1-_0x343fc1*_0x343fc1)-0x1):0.5*(Math['sqrt'](0x1-(_0x343fc1-=0x2)*_0x343fc1)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x481e80){
var _0x497948,_0x561b20=0.1,_0x5a6c1e=0.4;
if(0x0==_0x481e80)return 0x0;
if(0x1==_0x481e80)return 0x1;
_0x5a6c1e||(_0x5a6c1e=0.3);
!_0x561b20||0x1>_0x561b20?(_0x561b20=0x1,_0x497948=_0x5a6c1e/0x4):_0x497948=_0x5a6c1e/(0x2*Math['PI'])*Math['asin'](0x1/_0x561b20);
return-(_0x561b20*Math['pow'](0x2,0xa*(_0x481e80-=0x1))*Math['sin'](0x2*(_0x481e80-_0x497948)*Math['PI']/_0x5a6c1e));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x4ee526){
var _0x109afe,_0x2bfb0d=0.1,_0x1af559=0.4;
if(0x0==_0x4ee526)return 0x0;
if(0x1==_0x4ee526)return 0x1;
_0x1af559||(_0x1af559=0.3);
!_0x2bfb0d||0x1>_0x2bfb0d?(_0x2bfb0d=0x1,_0x109afe=_0x1af559/0x4):_0x109afe=_0x1af559/(0x2*Math['PI'])*Math['asin'](0x1/_0x2bfb0d);
return _0x2bfb0d*Math['pow'](0x2,-0xa*_0x4ee526)*Math['sin'](0x2*(_0x4ee526-_0x109afe)*Math['PI']/_0x1af559)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x45be21){
var _0x3b0951,_0x1785a7=0.1,_0x4f342f=0.4;
if(0x0==_0x45be21)return 0x0;
if(0x1==_0x45be21)return 0x1;
_0x4f342f||(_0x4f342f=0.3);
!_0x1785a7||0x1>_0x1785a7?(_0x1785a7=0x1,_0x3b0951=_0x4f342f/0x4):_0x3b0951=_0x4f342f/(0x2*Math['PI'])*Math['asin'](0x1/_0x1785a7);
return 0x1>(_0x45be21*=0x2)?-0.5*_0x1785a7*Math['pow'](0x2,0xa*(_0x45be21-=0x1))*Math['sin'](0x2*(_0x45be21-_0x3b0951)*Math['PI']/_0x4f342f):0.5*_0x1785a7*Math['pow'](0x2,-0xa*(_0x45be21-=0x1))*Math['sin'](0x2*(_0x45be21-_0x3b0951)*Math['PI']/_0x4f342f)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x5eba5c){
return _0x5eba5c*_0x5eba5c*(2.70158*_0x5eba5c-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x15735e){
return(_0x15735e-=0x1)*_0x15735e*(2.70158*_0x15735e+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0xa4cae5){
return 0x1>(_0xa4cae5*=0x2)?0.5*_0xa4cae5*_0xa4cae5*(3.5949095*_0xa4cae5-2.5949095):0.5*((_0xa4cae5-=0x2)*_0xa4cae5*(3.5949095*_0xa4cae5+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x150428){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x150428);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x268fc7){
return(_0x268fc7/=0x1)<0x1/2.75?7.5625*_0x268fc7*_0x268fc7:_0x268fc7<0x2/2.75?7.5625*(_0x268fc7-=1.5/2.75)*_0x268fc7+0.75:_0x268fc7<2.5/2.75?7.5625*(_0x268fc7-=2.25/2.75)*_0x268fc7+0.9375:7.5625*(_0x268fc7-=2.625/2.75)*_0x268fc7+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x34218e){
return 0.5>_0x34218e?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x34218e):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x34218e-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x1b958f,_0x476f5c){
var _0x2a547c=_0x1b958f['length']-0x1,_0x349a33=_0x2a547c*_0x476f5c,_0x5826b7=Math['floor'](_0x349a33),_0x487f58=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x476f5c?_0x487f58(_0x1b958f[0x0],_0x1b958f[0x1],_0x349a33):0x1<_0x476f5c?_0x487f58(_0x1b958f[_0x2a547c],_0x1b958f[_0x2a547c-0x1],_0x2a547c-_0x349a33):_0x487f58(_0x1b958f[_0x5826b7],_0x1b958f[_0x5826b7+0x1>_0x2a547c?_0x2a547c:_0x5826b7+0x1],_0x349a33-_0x5826b7);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0xd46f31){
this['standing']=!0x1;
_0xd46f31['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0xd46f31['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0xd46f31['collision']['slope']){
var _0x39ea20=_0xd46f31['collision']['slope'];
if(0x0<this['bounciness']){
var _0x5d68a1=this['vel']['x']*_0x39ea20['nx']+this['vel']['y']*_0x39ea20['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x39ea20['nx']*_0x5d68a1)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x39ea20['ny']*_0x5d68a1)*this['bounciness'];

}else _0x5d68a1=(this['vel']['x']*_0x39ea20['x']+this['vel']['y']*_0x39ea20['y'])/(_0x39ea20['x']*_0x39ea20['x']+_0x39ea20['y']*_0x39ea20['y']),this['vel']['x']=_0x39ea20['x']*_0x5d68a1,this['vel']['y']=_0x39ea20['y']*_0x5d68a1,_0x39ea20=Math['atan2'](_0x39ea20['x'],_0x39ea20['y']),_0x39ea20>this['slopeStanding']['min']&&_0x39ea20<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0xd46f31['pos']['x'];
this['pos']['y']=_0xd46f31['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x3c5f96){
for(var _0x8d61e=0x0;
_0x8d61e<this['length'];
++_0x8d61e)if(this[_0x8d61e]===_0x3c5f96)return _0x8d61e;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x63c662){
this['_tweens']['push'](_0x63c662);

},'remove':function(_0x47e753){
_0x47e753=this['_tweens']['indexOf'](_0x47e753);
-0x1!==_0x47e753&&this['_tweens']['splice'](_0x47e753,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x1bb9b0=0x0,_0x114ec5=null;
_0x1bb9b0<this['_tweens']['length'];
)_0x114ec5=this['_tweens'][_0x1bb9b0],_0x114ec5['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x114ec5),_0x114ec5['pause']()),_0x1bb9b0++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x4d479c=0x0;
_0x4d479c<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x4d479c]['resume'](),_0x4d479c++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x173ebc,_0x4fd684){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x4435ff=0x0;
for(_0x173ebc=void 0x0!==_0x173ebc?_0x173ebc:ig['game']['tweens']['now']();
_0x4435ff<this['_tweens']['length'];
)this['_tweens'][_0x4435ff]['update'](_0x173ebc)||_0x4fd684?_0x4435ff++:this['_tweens']['splice'](_0x4435ff,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x17a4e9){
this['_object']=_0x17a4e9;

},'to':function(_0x44dac1,_0x266047){
this['_valuesEnd']=_0x44dac1;
void 0x0!==_0x266047&&(this['_duration']=_0x266047);
return this;

},'start':function(_0x23c051){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x23c051?_0x23c051:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x5d2ddb in this['_valuesEnd']){
if(this['_valuesEnd'][_0x5d2ddb]instanceof Array){
if(0x0===this['_valuesEnd'][_0x5d2ddb]['length'])continue;
this['_valuesEnd'][_0x5d2ddb]=[this['_object'][_0x5d2ddb]]['concat'](this['_valuesEnd'][_0x5d2ddb]);

}void 0x0!==this['_object'][_0x5d2ddb]&&(this['_valuesStart'][_0x5d2ddb]=this['_object'][_0x5d2ddb],!0x1===this['_valuesStart'][_0x5d2ddb]instanceof Array&&(this['_valuesStart'][_0x5d2ddb]*=0x1),this['_valuesStartRepeat'][_0x5d2ddb]=this['_valuesStart'][_0x5d2ddb]||0x0);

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
var _0x1bdcec=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x1bdcec;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x28599c=0x0,_0x109421=this['_chainedTweens']['length'];
_0x28599c<_0x109421;
_0x28599c++)this['_chainedTweens'][_0x28599c]['stop']();

},'delay':function(_0x1d82b1){
this['_delayTime']=_0x1d82b1;
return this;

},'repeat':function(_0x12356d){
this['_repeat']=_0x12356d;
return this;

},'repeatDelay':function(_0x38641c){
this['_repeatDelayTime']=_0x38641c;
return this;

},'yoyo':function(_0x5942ed){
this['_yoyo']=_0x5942ed;
return this;

},'easing':function(_0x18d574){
this['_easingFunction']=_0x18d574;
return this;

},'interpolation':function(_0x21a2ce){
this['_interpolationFunction']=_0x21a2ce;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x14be13){
this['_onStartCallback']=_0x14be13;
return this;

},'onUpdate':function(_0x5c2722){
this['_onUpdateCallback']=_0x5c2722;
return this;

},'onComplete':function(_0x309878){
this['_onCompleteCallback']=_0x309878;
return this;

},'onStop':function(_0x435f0d){
this['_onStopCallback']=_0x435f0d;
return this;

},'onPause':function(_0x172394){
this['_onPauseCallback']=_0x172394;
return this;

},'onResume':function(_0xfa45fd){
this['_onResumeCallback']=_0xfa45fd;
return this;

},'update':function(_0x23d3a9){
var _0x1643d6,_0x5a92ec,_0x4f4dba;
if(_0x23d3a9<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x5a92ec=(_0x23d3a9-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x5a92ec=0x1<_0x5a92ec?0x1:_0x5a92ec;
_0x4f4dba=this['_easingFunction'](_0x5a92ec);
for(_0x1643d6 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x1643d6]){
var _0x4aa4e6=this['_valuesStart'][_0x1643d6]||0x0,_0x2da60f=this['_valuesEnd'][_0x1643d6];
_0x2da60f instanceof Array?this['_object'][_0x1643d6]=this['_interpolationFunction'](_0x2da60f,_0x4f4dba):('string'===typeof _0x2da60f&&(_0x2da60f='+'===_0x2da60f['charAt'](0x0)||'-'===_0x2da60f['charAt'](0x0)?_0x4aa4e6+parseFloat(_0x2da60f):parseFloat(_0x2da60f)),'number'===typeof _0x2da60f&&(this['_object'][_0x1643d6]=_0x4aa4e6+(_0x2da60f-_0x4aa4e6)*_0x4f4dba));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x4f4dba);
if(0x1===_0x5a92ec)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x1643d6 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x1643d6]&&(this['_valuesStartRepeat'][_0x1643d6]=_valuesStartRepeat[_0x1643d6]+parseFloat(_valuesEnd[_0x1643d6])),this['_yoyo']&&(_0x5a92ec=this['_valuesStartRepeat'][_0x1643d6],this['_valuesStartRepeat'][_0x1643d6]=this['_valuesEnd'][_0x1643d6],this['_valuesEnd'][_0x1643d6]=_0x5a92ec),this['_valuesStart'][_0x1643d6]=this['_valuesStartRepeat'][_0x1643d6];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x23d3a9+this['_repeatDelayTime']:_0x23d3a9+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x23d3a9=0x0;
for(_0x1643d6=this['_chainedTweens']['length'];
_0x23d3a9<_0x1643d6;
_0x23d3a9++)this['_chainedTweens'][_0x23d3a9]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x1e035e=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0xa7bd26,_0x5134e2){
var _0x4e9c42=_0xa7bd26['length']-0x1,_0x2f0fa8=_0x4e9c42*_0x5134e2,_0x1107fd=Math['floor'](_0x2f0fa8),_0x1a7cc0=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x5134e2?_0x1a7cc0(_0xa7bd26[0x0],_0xa7bd26[0x1],_0x2f0fa8):0x1<_0x5134e2?_0x1a7cc0(_0xa7bd26[_0x4e9c42],_0xa7bd26[_0x4e9c42-0x1],_0x4e9c42-_0x2f0fa8):_0x1a7cc0(_0xa7bd26[_0x1107fd],_0xa7bd26[_0x1107fd+0x1>_0x4e9c42?_0x4e9c42:_0x1107fd+0x1],_0x2f0fa8-_0x1107fd);

},'Bezier':function(_0x1b9f37,_0x57802e){
for(var _0x4a650d=0x0,_0x17c6a8=_0x1b9f37['length']-0x1,_0x5e612c=Math['pow'],_0x304edb=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x260885=0x0;
_0x260885<=_0x17c6a8;
_0x260885++)_0x4a650d+=_0x5e612c(0x1-_0x57802e,_0x17c6a8-_0x260885)*_0x5e612c(_0x57802e,_0x260885)*_0x1b9f37[_0x260885]*_0x304edb(_0x17c6a8,_0x260885);
return _0x4a650d;

},'CatmullRom':function(_0x2c9c1b,_0x543fc7){
var _0x1cc714=_0x2c9c1b['length']-0x1,_0xc7fde1=_0x1cc714*_0x543fc7,_0x2f2eaf=Math['floor'](_0xc7fde1),_0xf86de5=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x2c9c1b[0x0]===_0x2c9c1b[_0x1cc714]?(0x0>_0x543fc7&&(_0x2f2eaf=Math['floor'](_0xc7fde1=_0x1cc714*(0x1+_0x543fc7))),_0xf86de5(_0x2c9c1b[(_0x2f2eaf-0x1+_0x1cc714)%_0x1cc714],_0x2c9c1b[_0x2f2eaf],_0x2c9c1b[(_0x2f2eaf+0x1)%_0x1cc714],_0x2c9c1b[(_0x2f2eaf+0x2)%_0x1cc714],_0xc7fde1-_0x2f2eaf)):0x0>_0x543fc7?_0x2c9c1b[0x0]-(_0xf86de5(_0x2c9c1b[0x0],_0x2c9c1b[0x0],_0x2c9c1b[0x1],_0x2c9c1b[0x1],-_0xc7fde1)-_0x2c9c1b[0x0]):0x1<_0x543fc7?_0x2c9c1b[_0x1cc714]-(_0xf86de5(_0x2c9c1b[_0x1cc714],_0x2c9c1b[_0x1cc714],_0x2c9c1b[_0x1cc714-0x1],_0x2c9c1b[_0x1cc714-0x1],_0xc7fde1-_0x1cc714)-_0x2c9c1b[_0x1cc714]):_0xf86de5(_0x2c9c1b[_0x2f2eaf?_0x2f2eaf-0x1:0x0],_0x2c9c1b[_0x2f2eaf],_0x2c9c1b[_0x1cc714<_0x2f2eaf+0x1?_0x1cc714:_0x2f2eaf+0x1],_0x2c9c1b[_0x1cc714<_0x2f2eaf+0x2?_0x1cc714:_0x2f2eaf+0x2],_0xc7fde1-_0x2f2eaf);

},'Utils':{
'Linear':function(_0x57c720,_0x195968,_0x2cb7b3){
return(_0x195968-_0x57c720)*_0x2cb7b3+_0x57c720;

},'Bernstein':function(_0x4bf3d9,_0x2b32e7){
var _0x242e44=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x242e44(_0x4bf3d9)/_0x242e44(_0x2b32e7)/_0x242e44(_0x4bf3d9-_0x2b32e7);

},'Factorial':function(_0x335474){
var _0x223322=0x1;
if(_0x1e035e[_0x335474])return _0x1e035e[_0x335474];
for(var _0x38f8cc=_0x335474;
0x1<_0x38f8cc;
_0x38f8cc--)_0x223322*=_0x38f8cc;
return _0x1e035e[_0x335474]=_0x223322;

},'CatmullRom':function(_0x1af306,_0x410ee1,_0x2160f1,_0x377ba5,_0xebd205){
_0x1af306=0.5*(_0x2160f1-_0x1af306);
_0x377ba5=0.5*(_0x377ba5-_0x410ee1);
var _0x2afecd=_0xebd205*_0xebd205;
return(0x2*_0x410ee1-0x2*_0x2160f1+_0x1af306+_0x377ba5)*_0xebd205*_0x2afecd+(-0x3*_0x410ee1+0x3*_0x2160f1-0x2*_0x1af306-_0x377ba5)*_0x2afecd+_0x1af306*_0xebd205+_0x410ee1;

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

}var _0x5fe903=getQueryVariable('webview');
if(_0x5fe903)switch(_0x5fe903){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x5fe903=getQueryVariable('debug'))switch(_0x5fe903){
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
'init':function(_0x3a21aa,_0x5391ee){
this['game']=_0x3a21aa;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x5391ee);

},'loadLevel':function(_0x2f047d){
for(var _0x512d94 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x44cba5=ig['domHandler']['getElementById']('#'+_0x512d94);
ig['domHandler']['hide'](_0x44cba5);

}this['currentLevel']=_0x2f047d;
this['game']['loadLevel'](this['levels'][_0x2f047d]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x20238b){
this['currentLevel']=_0x20238b;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x20238b]);
return!0x0;

},'append':function(_0x57a2fb){
newLevels=[];
return'object'===typeof _0x57a2fb?(_0x57a2fb['constructor']===[]['constructor']?newLevels=_0x57a2fb:newLevels[0x0]=_0x57a2fb,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x199353){
var _0x7387a=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x199353&&(_0x7387a=i);
return 0x0<=_0x7387a?this['loadLevel'](_0x7387a):!0x1;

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

},'isSet':function(_0x592d8f){
return null!==this['get'](_0x592d8f);

},'initUnset':function(_0x28bb0e,_0xbf19f6){
null===this['get'](_0x28bb0e)&&this['set'](_0x28bb0e,_0xbf19f6);

},'get':function(_0x580f5e){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x580f5e));

}catch(_0x3d3671){
return window['localStorage']['getItem'](_0x580f5e);

}
},'getInt':function(_0x500d22){
return~~this['get'](_0x500d22);

},'getFloat':function(_0x3181c6){
return parseFloat(this['get'](_0x3181c6));

},'getBool':function(_0x23d8d1){
return!!this['get'](_0x23d8d1);

},'key':function(_0x131e01){
return this['isCapable']()?window['localStorage']['key'](_0x131e01):null;

},'set':function(_0x125480,_0x2020c1){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x125480,JSON['stringify'](_0x2020c1));

}catch(_0x5997a0){
console['log'](_0x5997a0);

}
},'setHighest':function(_0x1b756b,_0x5b46f8){
_0x5b46f8>this['getFloat'](_0x1b756b)&&this['set'](_0x1b756b,_0x5b46f8);

},'remove':function(_0x371505){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x371505);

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

}catch(_0x307ec0){

}
},'requestFullscreen':function(){
var _0x1ec487=document['documentElement'];
_0x1ec487['requestFullscreen']?_0x1ec487['requestFullscreen']():_0x1ec487['webkitRequestFullscreen']?_0x1ec487['webkitRequestFullscreen']():_0x1ec487['mozRequestFullScreen']?_0x1ec487['mozRequestFullScreen']():_0x1ec487['msRequestFullscreen']?_0x1ec487['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x318167){
var _0x19a176=ig['Fullscreen']['divs'],_0x2f9093;
for(_0x2f9093 in _0x19a176)_0x19a176=ig['domHandler']['getElementById']('#'+_0x2f9093),ig['domHandler']['hide'](_0x19a176);
return this['parent'](_0x318167);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x1d0f64=ig['Fullscreen']['divs'],_0xbdb438;
for(_0xbdb438 in _0x1d0f64){
var _0x1b9929=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x55c0b4=ig['domHandler']['getElementById']('#'+_0xbdb438),_0x3e9226=_0x1d0f64[_0xbdb438]['entity_pos_x'],_0x66aa32=_0x1d0f64[_0xbdb438]['entity_pos_y'],_0x5e792c=_0x1d0f64[_0xbdb438]['width'],_0x179165=_0x1d0f64[_0xbdb438]['height'],_0x476d2c=ig['domHandler']['getElementById']('#canvas'),_0x43f887=ig['domHandler']['getOffsets'](_0x476d2c);
ig['ua']['mobile']?(_0x476d2c=_0x43f887['left'],_0x43f887=_0x43f887['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x3e9226=Math['floor'](_0x476d2c+_0x3e9226*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x66aa32=Math['floor'](_0x43f887+_0x66aa32*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x5e792c=Math['floor'](_0x5e792c*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x179165=Math['floor'](_0x179165*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x3e9226=Math['floor'](_0x3e9226*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x66aa32=Math['floor'](_0x66aa32*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x5e792c=Math['floor'](_0x5e792c*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x179165=Math['floor'](_0x179165*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x476d2c=_0x43f887['left'],_0x43f887=_0x43f887['top'],_0x3e9226=Math['floor'](_0x476d2c+_0x3e9226*_0x1b9929)+'px',_0x66aa32=Math['floor'](_0x43f887+_0x66aa32*_0x1b9929)+'px',_0x5e792c=Math['floor'](_0x5e792c*_0x1b9929)+'px',_0x179165=Math['floor'](_0x179165*_0x1b9929)+'px');
ig['domHandler']['css'](_0x55c0b4,{
'float':'left','position':'absolute','left':_0x3e9226,'top':_0x66aa32,'width':_0x5e792c,'height':_0x179165,'z-index':0x3
});
_0x1d0f64[_0xbdb438]['font-size']&&ig['domHandler']['css'](_0x55c0b4,{
'font-size':_0x1d0f64[_0xbdb438]['font-size']*_0x1b9929+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x583d14,_0x50fe7a,_0x1df4d6){
this['parent'](_0x583d14,_0x50fe7a,_0x1df4d6);
ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'show':function(){
var _0x38d0d9=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x38d0d9&&ig['domHandler']['show'](_0x38d0d9);

},'hide':function(){
var _0x3cb505=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x3cb505&&ig['domHandler']['hide'](_0x3cb505);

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
var _0x186169=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x186169?(ig['domHandler']['show'](_0x186169),ig['domHandler']['attr'](_0x186169,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x3b5837,_0xedf944){
_0x3b5837=this['pos']['x'];
_0xedf944=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x3b5837&&this['prevPos']['y']===_0xedf944)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x3b5837,this['prevPos']['y']=_0xedf944);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x29ca46=this['identifier'],_0x146383=this['invisImagePath'],_0x4c9295=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x4c9295,'id',_0x29ca46);
ig['domHandler']['attr'](_0x4c9295,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x9e7e60=ig['domHandler']['create']('a'),_0x15cc7d=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x15cc7d,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x15cc7d,'src',_0x146383);
_0x146383=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x43edcc=ig['domHandler']['getElementById']('#canvas'),_0x43edcc=ig['domHandler']['getOffsets'](_0x43edcc),_0x586534=_0x43edcc['left'],_0x1e28ec=_0x43edcc['top'];
console['log'](_0x43edcc['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x43edcc=Math['floor'](_0x586534+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1e28ec=Math['floor'](_0x1e28ec+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x586534=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x146383=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x43edcc=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1e28ec=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x586534=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x146383=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x43edcc=ig['domHandler']['getElementById']('#canvas'),_0x43edcc=ig['domHandler']['getOffsets'](_0x43edcc),_0x586534=_0x43edcc['left'],_0x1e28ec=_0x43edcc['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x43edcc=Math['floor'](_0x586534+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1e28ec=Math['floor'](_0x1e28ec+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x586534=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x146383=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x43edcc=Math['floor'](_0x586534+this['pos']['x']*_0x146383)+'px',_0x1e28ec=Math['floor'](_0x1e28ec+this['pos']['y']*_0x146383)+'px',_0x586534=Math['floor'](this['size']['x']*_0x146383)+'px',_0x146383=Math['floor'](this['size']['y']*_0x146383)+'px');
ig['domHandler']['css'](_0x4c9295,{
'float':'left','position':'absolute','left':_0x43edcc,'top':_0x1e28ec,'width':_0x586534,'height':_0x146383,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x4c9295,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x9e7e60,_0x15cc7d);
ig['domHandler']['appendChild'](_0x4c9295,_0x9e7e60);
ig['domHandler']['appendToBody'](_0x4c9295);
ig['Fullscreen']['divs'][_0x29ca46]={

};
ig['Fullscreen']['divs'][_0x29ca46]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x29ca46]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x29ca46]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x29ca46]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x13e621,_0x195b45,_0x4d4403){
switch(_0x4d4403){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x13e621,_0x195b45);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x13e621,_0x195b45);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x13e621,_0x195b45);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x13e621,_0x195b45);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x13e621,_0x195b45);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x13e621,_0x195b45);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x13e621,_0x195b45);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x13e621,_0x195b45);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x13e621,_0x195b45);
default:return this['toAnchorDefault'](_0x13e621,_0x195b45);

}
},'toAnchorDefault':function(_0x5b9e57,_0xb4c0a){
return{
'x':_0x5b9e57+(this['width']-this['originalWidth'])/0x2,'y':_0xb4c0a+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x5ab560,_0x31907b){
return{
'x':_0x5ab560+this['halfWidth'],'y':_0x31907b+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x4f2517,_0xedc6ff){
return{
'x':_0x4f2517,'y':_0xedc6ff+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x4e6fc7,_0x1259b4){
return{
'x':_0x4e6fc7+this['halfWidth'],'y':_0x1259b4
};

},'toAnchorRightMiddle':function(_0x37cd8c,_0x386bf2){
return{
'x':_0x37cd8c+this['width'],'y':_0x386bf2+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x36e4b0,_0x173fab){
return{
'x':_0x36e4b0+this['halfWidth'],'y':_0x173fab+this['height']
};

},'toAnchorTopLeft':function(_0x42ec4a,_0x38cc85){
return{
'x':_0x42ec4a,'y':_0x38cc85
};

},'toAnchorBottomLeft':function(_0x4327bc,_0xbd5a34){
return{
'x':_0x4327bc,'y':_0xbd5a34+this['height']
};

},'toAnchorTopRight':function(_0x2d5068,_0x5e3a54){
return{
'x':_0x2d5068+this['width'],'y':_0x5e3a54
};

},'toAnchorBottomRight':function(_0x13c7bd,_0x28188b){
return{
'x':_0x13c7bd+this['width'],'y':_0x28188b+this['height']
};

},'drawScaledImage':function(_0x35ffa1,_0x3951c6,_0x1439cd,_0x452c54,_0x30ca78,_0x39d5a0,_0x23c456){
_0x39d5a0||(_0x39d5a0=0x0);
_0x23c456||(_0x23c456=0x0);
var _0x41be09=ig['system']['context'];
_0x41be09['save']();
_0x41be09['translate'](_0x3951c6,_0x1439cd);
(0x1!=_0x452c54||0x1!=_0x30ca78)&&_0x41be09['scale'](_0x452c54,_0x30ca78);
_0x35ffa1['draw'](-_0x35ffa1['width']*_0x39d5a0,-_0x35ffa1['height']*_0x23c456);
_0x41be09['restore']();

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
var _0x331c68=window['innerWidth'],_0x3d6ad9=window['innerHeight'],_0x392c2c=_0x331c68/_0x3d6ad9,_0x59ee67=this['originalResolution']['x']/this['originalResolution']['y'],_0x2c5c94=0x0,_0x39ff81=0x0;
this['windowSize']=new Vector2(_0x331c68,_0x3d6ad9);
_0x392c2c<_0x59ee67?(_0x2c5c94=this['originalResolution']['x'],_0x39ff81=_0x2c5c94/_0x392c2c,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x39ff81/this['originalResolution']['y']):(_0x39ff81=this['originalResolution']['y'],_0x2c5c94=_0x39ff81*_0x392c2c,ig['responsive']['scaleX']=_0x2c5c94/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1);
this['scaleRatioMultiplier']=new Vector2(_0x331c68/_0x2c5c94,_0x3d6ad9/_0x39ff81);
this['desktop']['actualResolution']=new Vector2(_0x2c5c94,_0x39ff81);
this['mobile']['actualResolution']=new Vector2(_0x2c5c94,_0x39ff81);
this['desktop']['actualSize']=new Vector2(_0x331c68,_0x3d6ad9);
this['mobile']['actualSize']=new Vector2(_0x331c68,_0x3d6ad9);
ig['responsive']['width']=_0x2c5c94;
ig['responsive']['height']=_0x39ff81;
ig['responsive']['halfWidth']=_0x2c5c94/0x2;
ig['responsive']['halfHeight']=_0x39ff81/0x2;
ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x20dc97=0x0;
_0x20dc97<this['coreDivsToResize']['length'];
_0x20dc97++){
var _0x2369dc=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x20dc97]),_0x287605=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x363d57=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x287605&&(_0x287605=0x0);
0x0>_0x363d57&&(_0x363d57=0x0);
ig['domHandler']['resizeOffset'](_0x2369dc,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x287605,_0x363d57);

}for(var _0x5b47d7 in this['adsToResize'])_0x20dc97=ig['domHandler']['getElementById']('#'+_0x5b47d7),_0x2369dc=ig['domHandler']['getElementById']('#'+_0x5b47d7+'-Box'),_0x287605=(window['innerWidth']-this['adsToResize'][_0x5b47d7]['box-width'])/0x2+'px',_0x363d57=(window['innerHeight']-this['adsToResize'][_0x5b47d7]['box-height'])/0x2+'px',_0x20dc97&&ig['domHandler']['css'](_0x20dc97,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x2369dc&&ig['domHandler']['css'](_0x2369dc,{
'left':_0x287605,'top':_0x363d57
});
_0x20dc97=ig['domHandler']['getElementById']('#canvas');
_0x2369dc=ig['domHandler']['getOffsets'](_0x20dc97);
_0x20dc97=_0x2369dc['left'];
_0x2369dc=_0x2369dc['top'];
_0x287605=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x5b47d7 in this['dynamicClickableEntityDivs'])_0x363d57=ig['domHandler']['getElementById']('#'+_0x5b47d7),ig['domHandler']['css'](_0x363d57,{
'float':'left','position':'absolute','left':Math['floor'](_0x20dc97+this['dynamicClickableEntityDivs'][_0x5b47d7]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x2369dc+this['dynamicClickableEntityDivs'][_0x5b47d7]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x5b47d7]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x5b47d7]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x5b47d7]['font-size']&&ig['domHandler']['css'](_0x363d57,{
'font-size':this['dynamicClickableEntityDivs'][_0x5b47d7]['font-size']*_0x287605+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();
ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x1fb43d=window['innerWidth'],_0x221196=window['innerHeight'],_0x3ab920=_0x1fb43d/_0x221196,_0x41b29f=ig['responsive']['originalWidth'],_0x1c713c=ig['responsive']['originalHeight'],_0x166d10=_0x41b29f/_0x1c713c,_0x4bc3a1=Math['max'](_0x41b29f,_0x1c713c);
ig['ua']['mobile']&&(_0x4bc3a1=0x280);
minSize=Math['min'](_0x41b29f,_0x1c713c);
_0x3ab920>_0x166d10?(_0x221196>_0x1c713c&&(_0x221196=_0x1c713c),_0x1fb43d=Math['floor'](window['innerWidth']/window['innerHeight']*_0x221196),_0x1fb43d>_0x4bc3a1&&(_0x1fb43d=_0x4bc3a1),_0x221196=Math['floor'](window['innerHeight']/window['innerWidth']*_0x1fb43d)):(_0x1fb43d>_0x41b29f&&(_0x1fb43d=_0x41b29f),_0x221196=Math['floor'](window['innerHeight']/window['innerWidth']*_0x1fb43d),_0x221196>_0x4bc3a1&&(_0x221196=_0x4bc3a1),_0x1fb43d=Math['floor'](window['innerWidth']/window['innerHeight']*_0x221196));
_0x41b29f=_0x3ab920=0x1;
window['innerWidth']>_0x4bc3a1&&(_0x3ab920=window['innerWidth']/_0x4bc3a1);
window['innerHeight']>_0x4bc3a1&&(_0x41b29f=window['innerHeight']/_0x4bc3a1);
wgl['system']['engine']['setSize'](_0x1fb43d,_0x221196);
wgl['system']['engine']['resize']();
wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x3ab920,_0x41b29f));
ig['gameScene']['zoomFactor']=0x1;
ig['ua']['mobile']&&minSize<_0x4bc3a1&&(ig['gameScene']['zoomFactor']=_0x4bc3a1/minSize);
ig['wglW']=_0x1fb43d;
ig['wglH']=_0x221196;
ig['wglInnerW']=window['innerWidth'];
ig['wglInnerH']=window['innerHeight'];
console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
});
ig['Entity']['inject']({
'init':function(_0x177b43,_0x39d1bc,_0x5c8fa4){
this['parent'](_0x177b43,_0x39d1bc,_0x5c8fa4);
this['anchorType']='none';
this['anchoredPositionX']=_0x177b43;
this['anchoredPositionY']=_0x39d1bc;

},'setAnchoredPosition':function(_0x46ecd9,_0x2a8e46,_0x14e473){
_0x14e473||(_0x14e473='default');
this['anchorType']=_0x14e473;
this['anchoredPositionX']=_0x46ecd9;
this['anchoredPositionY']=_0x2a8e46;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x66118f=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x66118f['x'];
this['pos']['y']=_0x66118f['y'];

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x5d4c23,_0xe89b8e,_0x228160,_0x5c82d6){
this['r']=_0x5d4c23||0x0;
this['g']=_0xe89b8e||0x0;
this['b']=_0x228160||0x0;
this['a']=_0x5c82d6||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x32f54b=this['r']['toString'](0x10),_0x2e2541=this['g']['toString'](0x10),_0x1a732f=this['b']['toString'](0x10);
0x2>_0x32f54b['length'];
)_0x32f54b='0'+_0x32f54b;
for(;
0x2>_0x2e2541['length'];
)_0x2e2541='0'+_0x2e2541;
for(;
0x2>_0x1a732f['length'];
)_0x1a732f='0'+_0x1a732f;
return'#'+_0x32f54b+_0x2e2541+_0x1a732f;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x184385,_0x337ffe,_0x1a1219){
this['parent'](_0x184385,_0x337ffe,_0x1a1219);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x184385=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x337ffe=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x184385['chain'](_0x337ffe);
_0x184385['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x5d28e2){
for(k in dynamicClickableEntityDivs)if(k==_0x5d28e2)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x319568,_0xa88aef,_0x351d49){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x319568)?(ig['game']['showOverlay']([_0x319568]),$('#'+_0x319568)['find']('[href]')['attr']('href',_0xa88aef)):this['createClickableOutboundLayer'](_0x319568,_0xa88aef,'media/graphics/misc/invisible.png',_0x351d49));

},'createClickableOutboundLayer':function(_0x4e4a78,_0x2de4bd,_0x23d54e,_0x4da035){
var _0x12f34e=ig['$new']('div');
_0x12f34e['id']=_0x4e4a78;
document['body']['appendChild'](_0x12f34e);
_0x12f34e=$('#'+_0x12f34e['id']);
_0x12f34e['css']('float','left');
_0x12f34e['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x45cf74=window['innerHeight']/mobileHeight,_0x54c2cb=window['innerWidth']/mobileWidth;
_0x12f34e['css']('left',this['pos']['x']*_0x54c2cb);
_0x12f34e['css']('top',this['pos']['y']*_0x45cf74);
_0x12f34e['css']('width',this['size']['x']*_0x54c2cb);
_0x12f34e['css']('height',this['size']['y']*_0x45cf74);

}else _0x45cf74=w/0x2-destW/0x2,_0x54c2cb=h/0x2-destH/0x2,console['log'](_0x45cf74,_0x54c2cb),_0x12f34e['css']('left',_0x45cf74+this['pos']['x']*multiplier),_0x12f34e['css']('top',_0x54c2cb+this['pos']['y']*multiplier),_0x12f34e['css']('width',this['size']['x']*multiplier),_0x12f34e['css']('height',this['size']['y']*multiplier);
_0x4da035?_0x12f34e['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x2de4bd+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x23d54e+'\x27></a>'):_0x12f34e['html']('<a\x20href=\x27'+_0x2de4bd+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x23d54e+'\x27></a>');
dynamicClickableEntityDivs[_0x4e4a78]={

};
dynamicClickableEntityDivs[_0x4e4a78]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x4e4a78]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x4e4a78]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x4e4a78]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'isEnabled':!0x0,'yOrigin':0x0,'checkCompleted':null,'releaseCallBack':null,'init':function(_0x3b7112,_0x2ab3b0,_0x4abe90){
this['parent'](_0x3b7112,_0x2ab3b0,_0x4abe90);
!ig['global']['wm']&&!isNaN(_0x4abe90['zIndex'])&&(this['zIndex']=_0x4abe90['zIndex']);
_0x3b7112=Math['floor'](0x100*Math['random']());
_0x2ab3b0=Math['floor'](0x100*Math['random']());
_0x4abe90=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x3b7112+','+_0x4abe90+','+_0x2ab3b0+',1)';

},'clicked':function(_0x2087e0){
if(!0x0==this['checkCompleted']||null==this['checkCompleted'])this['yOrigin']=this['anchoredPositionY'],this['anchoredPositionY']=this['yOrigin']+0x14,this['releaseCallBack']=_0x2087e0,this['checkCompleted']=!0x1;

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0xca5dc9){
this['pos']=new Vector2(_0xca5dc9['pos']['x'],_0xca5dc9['pos']['y']);
this['size']=new Vector2(_0xca5dc9['size']['x'],_0xca5dc9['size']['y']);
var _0xfff816='more-games',_0x4f47ee='www.google.com',_0x1c735a=!0x1;
_0xca5dc9['div_layer_name']&&(_0xfff816=_0xca5dc9['div_layer_name']);
_0xca5dc9['link']&&(_0x4f47ee=_0xca5dc9['link']);
_0xca5dc9['newWindow']&&(_0x1c735a=_0xca5dc9['newWindow']);
this['createClickableLayer'](_0xfff816,_0x4f47ee,_0x1c735a);

},'createClickableLayer':function(_0x4aa317,_0x13b4ac,_0x10601c){
this['identifier']=_0x4aa317;
var _0x3ad718=ig['domHandler']['getElementById']('#'+_0x4aa317);
_0x3ad718?(ig['domHandler']['show'](_0x3ad718),ig['domHandler']['attr'](_0x3ad718,'href',_0x13b4ac)):this['createClickableOutboundLayer'](_0x4aa317,_0x13b4ac,this['invisImagePath'],_0x10601c);

},'update':function(_0x47a740,_0x23c124){
this['pos']['x']===_0x47a740&&this['pos']['y']===_0x23c124||(this['pos']['x']=_0x47a740,this['pos']['y']=_0x23c124,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'updateSize':function(_0x2c28a4,_0x4f2267){
this['size']['x']=_0x2c28a4;
this['size']['y']=_0x4f2267;

},'createClickableOutboundLayer':function(_0x23d498,_0x538e87,_0x3c1f20,_0x4a0662){
var _0x9c6332=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x9c6332,'id',_0x23d498);
var _0x18fc9f=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x9c6332,'mousedown',function(_0x465260){
_0x465260['preventDefault']();

});
_0x4a0662?(ig['domHandler']['attr'](_0x18fc9f,'href',_0x538e87),ig['domHandler']['attr'](_0x18fc9f,'target','_blank')):ig['domHandler']['attr'](_0x18fc9f,'href',_0x538e87);
_0x538e87=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x538e87,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x538e87,'src',_0x3c1f20);
_0x3c1f20=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x4a0662=ig['domHandler']['getElementById']('#canvas');
_0x4a0662=ig['domHandler']['getOffsets'](_0x4a0662);
var _0x3f3cdb=_0x4a0662['left'],_0x26fc6f=_0x4a0662['top'];
console['log'](_0x4a0662['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x4a0662=Math['floor'](_0x3f3cdb+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x26fc6f=Math['floor'](_0x26fc6f+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x3f3cdb=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3c1f20=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x4a0662=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x26fc6f=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3f3cdb=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3c1f20=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x4a0662=ig['domHandler']['getElementById']('#canvas'),_0x4a0662=ig['domHandler']['getOffsets'](_0x4a0662),_0x3f3cdb=_0x4a0662['left'],_0x26fc6f=_0x4a0662['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x4a0662=Math['floor'](_0x3f3cdb+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x26fc6f=Math['floor'](_0x26fc6f+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3f3cdb=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3c1f20=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x4a0662=Math['floor'](_0x3f3cdb+this['pos']['x']*_0x3c1f20)+'px',_0x26fc6f=Math['floor'](_0x26fc6f+this['pos']['y']*_0x3c1f20)+'px',_0x3f3cdb=Math['floor'](this['size']['x']*_0x3c1f20)+'px',_0x3c1f20=Math['floor'](this['size']['y']*_0x3c1f20)+'px');
ig['domHandler']['css'](_0x9c6332,{
'float':'left','position':'absolute','left':_0x4a0662,'top':_0x26fc6f,'width':_0x3f3cdb,'height':_0x3c1f20,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x9c6332,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x18fc9f,_0x538e87);
ig['domHandler']['appendChild'](_0x9c6332,_0x18fc9f);
ig['domHandler']['appendToBody'](_0x9c6332);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x23d498]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x23d498]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x23d498]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x23d498]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x23d498]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x37660e,_0x47e427,_0x6d5508){
this['parent'](_0x37660e,_0x47e427,_0x6d5508);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x6d5508&&_0x6d5508['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x6d5508['div_layer_name']?_0x6d5508['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x4b24ab=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x4b24ab);

},'hide':function(){
var _0x5c9f34=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x5c9f34);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x505184,_0x23323d,_0x4e0ba8){
this['parent'](_0x505184,_0x23323d,_0x4e0ba8);
if(_0x4e0ba8)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x505184=_0x4e0ba8['div_layer_name'],console['log']('settings.centralize:',_0x4e0ba8['centralize']),_0x4e0ba8['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x505184='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x505184,'centralize':centralize
});

}catch(_0xdf850f){
console['log'](_0xdf850f);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/buttons/moregames-button.png',0x3c,0x3c),'size':{
'x':0x3c,'y':0x3c
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x1f7458,_0x3d32b0,_0x1b76ed){
this['parent'](_0x1f7458,_0x3d32b0,_0x1b76ed);
ig['global']['wm']||(this['div_layer_name']=_0x1b76ed['div_layer_name']?_0x1b76ed['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent']();
this['clickableLayer']['updateSize'](this['size']['x'],this['size']['y']);
this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x320d19=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x320d19&&ig['domHandler']['show'](_0x320d19);

},'hide':function(){
var _0xd31678=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0xd31678&&ig['domHandler']['hide'](_0xd31678);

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
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x3c5573,_0x4be112,_0x3d933e){
this['parent'](_0x3c5573,_0x4be112,_0x3d933e);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x5e194f){
console['log'](_0x5e194f);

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
var _0x25037b=ig['system']['context'];
_0x25037b['save']();
var _0x42236a=ig['system']['width']/0x2,_0x4ce213=ig['system']['height']/0x2;
_0x25037b['translate'](_0x42236a,_0x4ce213);
_0x25037b['rotate'](this['move']*Math['PI']/0xb4);
_0x25037b['beginPath']();
_0x25037b['moveTo'](0x0,0x0);
for(var _0x286c64=0x0,_0x32a13a=0x1;
0x30>=_0x32a13a;
_0x32a13a+=0x1)_0x25037b['lineTo'](0x0+0x320*Math['cos'](0x2*_0x32a13a*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x32a13a*Math['PI']/0x30)),_0x286c64++,0x2==_0x286c64&&(_0x286c64=0x0,_0x25037b['lineTo'](0x0,0x0));
_0x25037b['translate'](-_0x42236a,-_0x4ce213);
_0x42236a=_0x25037b['createRadialGradient'](_0x42236a,_0x4ce213,0x64,_0x42236a,_0x4ce213,0xfa);
_0x42236a['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x42236a['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x25037b['fillStyle']=_0x42236a;
_0x25037b['fill']();
_0x25037b['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x446e62,_0x7ef6d6,_0x21a90c){
this['parent'](_0x446e62,_0x7ef6d6,_0x21a90c);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3162ad){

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

}catch(_0x5803c0){
console['log'](_0x5803c0);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x429311=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x429311['addColorStop'](0x0,'#ffed94');
_0x429311['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x429311;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x4891d1){
this['objectArray']['push'](_0x4891d1);

},'clickObject':function(_0x1533a1){
this['isFirstPressed']&&'function'==typeof _0x1533a1['clicked']&&(_0x1533a1['clicked'](),this['addToClickedObjectList'](_0x1533a1));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x1533a1['clicking']&&_0x1533a1['clicking']();
this['isReleased']&&'function'==typeof _0x1533a1['released']&&(_0x1533a1['released'](),this['removeFromClickedObjectList'](_0x1533a1));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x3ba06b=null,_0x56dcd7=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x56dcd7&&(_0x56dcd7=this['objectArray'][a]['zIndex'],_0x3ba06b=this['objectArray'][a]);
if(null!=_0x3ba06b)null!=this['hoveringItem']?this['hoveringItem']!=_0x3ba06b&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x3ba06b['over']&&_0x3ba06b['over']()):'function'==typeof _0x3ba06b['over']&&_0x3ba06b['over'](),this['hoveringItem']=_0x3ba06b,this['clickObject'](_0x3ba06b),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x3ba06b=0x0;
_0x3ba06b<this['clickedObjectList']['length'];
_0x3ba06b++)_0x56dcd7=this['clickedObjectList'][_0x3ba06b],'function'==typeof _0x56dcd7['releasedOutside']&&_0x56dcd7['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x2a8896){
this['clickedObjectList']['push'](_0x2a8896);

},'removeFromClickedObjectList':function(_0x37f5fd){
for(var _0x57852f=[],_0x5cafef=0x0;
_0x5cafef<this['clickedObjectList']['length'];
_0x5cafef++){
var _0x566b1a=this['clickedObjectList'][_0x5cafef];
_0x566b1a!=_0x37f5fd&&_0x57852f['push'](_0x566b1a);

}this['clickedObjectList']=_0x57852f;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x749211,_0x322de8,_0x13d184){
this['parent'](_0x749211,_0x322de8,_0x13d184);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x173826,_0x54adfc,_0x2adc33){
this['parent'](_0x173826,_0x54adfc,_0x2adc33);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x360ca7){
for(k in dynamicClickableEntityDivs)if(k==_0x360ca7)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x550ff1,_0x12fddc,_0x38056c){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x550ff1)?(ig['game']['showOverlay']([_0x550ff1]),$('#'+_0x550ff1)['find']('[href]')['attr']('href',_0x12fddc)):this['createClickableOutboundLayer'](_0x550ff1,_0x12fddc,'media/graphics/misc/invisible.png',_0x38056c));

},'createClickableOutboundLayer':function(_0x51d25c,_0x571f05,_0x33e58b,_0x378d51){
var _0x58fcc9=ig['$new']('div');
_0x58fcc9['id']=_0x51d25c;
document['body']['appendChild'](_0x58fcc9);
$('#'+_0x58fcc9['id'])['css']('float','left');
$('#'+_0x58fcc9['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x58fcc9['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x58fcc9['id'])['css']('position','absolute');
var _0x53ac0c=w/0x2-destW/0x2,_0x2db001=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x58fcc9['id'])['css']('left',this['pos']['x']),$('#'+_0x58fcc9['id'])['css']('top',this['pos']['y'])):($('#'+_0x58fcc9['id'])['css']('left',_0x53ac0c+this['pos']['x']*multiplier),$('#'+_0x58fcc9['id'])['css']('top',_0x2db001+this['pos']['y']*multiplier));
_0x378d51?$('#'+_0x58fcc9['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x571f05+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x33e58b+'\x27></a>'):$('#'+_0x58fcc9['id'])['html']('<a\x20href=\x27'+_0x571f05+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x33e58b+'\x27></a>');
dynamicClickableEntityDivs[_0x51d25c]={

};
dynamicClickableEntityDivs[_0x51d25c]['width']=$('#'+_0x58fcc9['id'])['width']();
dynamicClickableEntityDivs[_0x51d25c]['height']=$('#'+_0x58fcc9['id'])['height']();
dynamicClickableEntityDivs[_0x51d25c]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x51d25c]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x72341e=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x72341e['length'];
i++)_0x72341e[i]!=this&&(_0x72341e[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x108732=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x108732['length'];
i++)_0x108732[i]!=this&&(_0x108732[i]['isSelected']=!0x1);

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
},'mutetest':!0x1,'name':'soundtest','init':function(_0x3285f2,_0x3f9f30,_0x239eed){
this['parent'](_0x3285f2,_0x3f9f30,_0x239eed);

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
'zIndex':0x1869f,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'init':function(_0x4f184b,_0x383175,_0x2b777e){
this['parent'](_0x4f184b,_0x383175,_0x2b777e);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x3769ce=ig['system']['context'];
_0x3769ce['fillStyle']=this['color']['getHex']();
_0x3769ce['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.test-control')['requires']('impact.entity','game.entities.test')['defines'](function(){
EntityTestControl=ig['Entity']['extend']({
'zIndex':0x1869f,'size':new Vector2(0x14,0x14),'testEnt':null,'tween':null,'init':function(_0x322e3d,_0x5b4be0,_0x2c762f){
this['parent'](_0x322e3d,_0x5b4be0,_0x2c762f);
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
},0x3e8)['easing'](ig['Tween']['Easing']['Bounce']['EaseInOut'])['onStart'](function(_0x79533a){
console['log']('Start',_0x79533a);
this['coordsTween']['pause']();

}['bind'](this))['onUpdate'](function(){
0.5<=this['coordsTween']['_currentElapsed']&&this['coordsTween']['stop']();

}['bind'](this))['onStop'](function(_0x4fb755){
console['log']('Stop',_0x4fb755);

}['bind'](this))['onComplete'](function(_0x1a761b){
console['log']('Complete',_0x1a761b);

}['bind'](this))['onPause'](function(_0x18c4c7){
console['log']('Pause',_0x18c4c7);
this['coordsTween']['resume']();

}['bind'](this))['onResume'](function(_0x34c296){
console['log']('Resume',_0x34c296);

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
var _0x7ef0ca=null;
for(buttonKey in this['tweenControlButtons'])_0x7ef0ca=this['tweenControlButtons'][buttonKey],_0x7ef0ca['name']=buttonKey,_0x7ef0ca['backgroundColor']=_0x7ef0ca['color']['getStyle'](),_0x7ef0ca['foregroundColor']=_0x7ef0ca['color']['getInvertedColor']()['getStyle'](),_0x7ef0ca['draw']=function(){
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
'type':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/play-button.png',0x3c,0x3c),'size':{
'x':0x3c,'y':0x3c
},'init':function(_0x44309a,_0x31a950,_0x121b12){
this['parent'](_0x44309a,_0x31a950,_0x121b12);
this['addAnim']('idle',0x1,[0x0]);

},'draw':function(){
this['parent']();

},'clicked':function(){
this['parent'](this['release']['bind'](this));

},'clicking':function(){

},'released':function(){

},'release':function(){
this['isEnabled']&&(ig['input']['actions']={

},ig['soundHandler']['sfxPlayer']['play']('clickButton'),ig['game']['titleController']['startTransitionOut']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-setting')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSetting=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/setting-button.png',0x3c,0x3c),'size':{
'x':0x3c,'y':0x3c
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x5e96f4,_0x3ce548,_0x105cb2){
this['parent'](_0x5e96f4,_0x3ce548,_0x105cb2);
this['addAnim']('iddle',0x1,[0x0]);

},'clicked':function(){
this['parent'](this['release']['bind'](this));

},'clicking':function(){

},'released':function(){

},'release':function(){
this['isEnabled']&&(ig['soundHandler']['sfxPlayer']['play']('clickButton'),ig['game']['titleController']['showSettingPanel']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.title')['requires']('impact.entity')['defines'](function(){
EntityTitle=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/title.png',0x11a,0xef),'size':{
'x':0x11a,'y':0xef
},'init':function(_0x454b35,_0x2489f9,_0x29bae6){
this['parent'](_0x454b35,_0x2489f9,_0x29bae6);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bg.background')['requires']('impact.entity')['defines'](function(){
EntityBackground=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/background/background.png',0x3c0,0x21c),'image':new ig['Image']('media/graphics/sprites/background/background.png'),'center':null,'fillScale':null,'init':function(_0xc3e50b,_0x7ad75c,_0x215b41){
this['parent'](_0xc3e50b,_0x7ad75c,_0x215b41);

},'draw':function(){
this['parent']();
var _0x29040e=ig['system']['context'];
_0x29040e['beginPath']();
_0x29040e['rect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
_0x29040e['fillStyle']='#f5ce4c';
_0x29040e['fill']();
_0x29040e['closePath']();
_0x29040e['fillStyle']='#000000';

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.popup-controller')['requires']('impact.entity')['defines'](function(){
EntityPopupController=ig['Entity']['extend']({
'childArr':[],'spawnEntity':function(_0x3cbfbf,_0x12c062,_0x32be6d,_0x2b9aef){
_0x3cbfbf=ig['game']['spawnEntity'](_0x3cbfbf,this['pos']['x']+_0x12c062,this['pos']['y']+_0x32be6d,_0x2b9aef);
_0x3cbfbf['childX']=_0x12c062;
_0x3cbfbf['childY']=_0x32be6d;
this['childArr']['push'](_0x3cbfbf);
return _0x3cbfbf;

},'kill':function(){
for(var _0x429abb=this['childArr']['length']-0x1;
0x0<=_0x429abb;
_0x429abb--)this['childArr']['pop']()['kill']();
this['childArr']=null;
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bg.panel')['requires']('impact.entity')['defines'](function(){
EntityPanel=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x13c,0x13b),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/background/panel.png',0x13c,0x13b),'init':function(_0x4857ef,_0x3b3e86,_0xedbb63){
this['parent'](_0x4857ef,_0x3b3e86,_0xedbb63);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-home')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonHome=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/home-button.png',0x3c,0x3c),'size':{
'x':0x3c,'y':0x3c
},'init':function(_0x1e1d26,_0x463c00,_0x121e0a){
this['parent'](_0x1e1d26,_0x463c00,_0x121e0a);
this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){
this['parent'](this['release']['bind'](this));

},'clicking':function(){

},'released':function(){

},'release':function(){
this['isEnabled']&&(ig['soundHandler']['sfxPlayer']['play']('clickButton'),ig['game']['titleController']?ig['game']['titleController']['hideSettingPanel']():ig['game']['gameController']&&ig['game']['gameController']['returnToTitle']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.icon-sound')['requires']('impact.entity')['defines'](function(){
EntityIconSound=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/icon-sound.png',0x2c,0x32),'size':new Vector2(0x2c,0x32),'init':function(_0xd405f3,_0x451f01,_0x48fd81){
this['parent'](_0xd405f3,_0x451f01,_0x48fd81);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.text')['requires']('impact.entity')['defines'](function(){
EntityText=ig['Entity']['extend']({
'text':'','size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(255,\x20255,\x20255,\x200.5)','zIndex':0x2710,'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x57a163,_0x3f645c,_0x134ec0){
this['parent'](_0x57a163,_0x3f645c,_0x134ec0);
'undefined'==typeof wm&&_0x134ec0&&(this['name']=_0x134ec0['name'],this['useLanguageFile']=_0x134ec0['useLanguageFile'],this['languageFileSectionName']=_0x134ec0['languageFileSectionName'],this['text']=eval(this['useLanguageFile'])?ig['game']['language']['selected'][this['languageFileSectionName']][_0x134ec0['text']]:_0x134ec0['text'],this['fontSize']=_0x134ec0['fontSize'],this['fontSize']||(this['fontSize']='24'),this['fontStyle']=_0x134ec0['fontStyle'],this['fontStyle']||(this['fontStyle']='Arial'),this['fontWeight']=_0x134ec0['fontWeight'],this['fontWeight']||(this['fontWeight']='bold'),this['fontColor']=_0x134ec0['fontColor'],this['fontColor']||(this['fontColor']='#fff'),this['backgroundBorderColor']=_0x134ec0['backgroundBorderColor'],this['backgroundColor']=_0x134ec0['backgroundColor'],this['backgroundHeight']=_0x134ec0['backgroundHeight']);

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
ig['module']('game.entities.ui.slider-knot')['requires']('impact.entity','game.entities.pointer')['defines'](function(){
EntitySliderKnot=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/knot.png',0x13,0x13),'size':{
'x':0x13,'y':0x13
},'pointer':null,'isHolding':!0x1,'minX':0x0,'maxX':0x0,'changeCallback':null,'sliderBar':null,'zIndex':0x17700,'scaleKnot':0x1,'init':function(_0x266188,_0x2c9e48,_0x530012){
this['parent'](_0x266188,_0x2c9e48,_0x530012);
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
this['isHolding']&&null!=this['pointer']&&(this['anchoredPositionX']=(null!=this['pointer']['pos']?this['pointer']['pos']['x']:this['pointer']['x'])-0.5*ig['responsive']['width']-0xa,this['checkLimit'](),(this['pointer']['isReleased']||'up'==this['pointer']['state'])&&this['released']());

},'checkLimit':function(){
this['anchoredPositionX']<this['minX']?this['anchoredPositionX']=this['minX']:this['anchoredPositionX']>this['maxX']&&(this['anchoredPositionX']=this['maxX']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.slider-frame')['requires']('impact.entity')['defines'](function(){
EntitySliderFrame=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/slider-frame.png',0x8c,0x4),'size':new Vector2(0x8c,0x4),'percentage':0x1,'init':function(_0x1fedda,_0x3f3a4f,_0x57d3f0){
this['parent'](_0x1fedda,_0x3f3a4f,_0x57d3f0);
this['addAnim']('idle',0x1,[0x0]);

},'draw':function(){
this['parent']();

},'updatePercentage':function(_0x43288a){
this['percentage']=_0x43288a;
0.01>=this['percentage']&&(this['percentage']=0.01);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bg.shadow-bg')['requires']('impact.entity')['defines'](function(){
EntityShadowBg=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'init':function(_0x106167,_0xb5dfc,_0x2435cc){
this['parent'](_0x106167,_0xb5dfc,_0x2435cc);

},'draw':function(){
this['parent']();
var _0x2af14b=ig['system']['context'];
_0x2af14b['fillStyle']='#000000';
_0x2af14b['globalAlpha']=0.7;
_0x2af14b['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
_0x2af14b['globalAlpha']=0x1;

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
},'init':function(_0x3407ac,_0x1ed582,_0x1021d2){
this['parent'](_0x3407ac,_0x1ed582,_0x1021d2);
this['_offset']['x']=this['offset']['x'];
this['_offset']['y']=this['offset']['y'];
this['_size']['x']=this['size']['x'];
this['_size']['y']=this['size']['y'];
this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x380ccf=ig['system']['context'];
_0x380ccf['save']();
_0x380ccf['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y']));
_0x380ccf['scale'](this['_scale']['x'],this['_scale']['y']);
null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0);
_0x380ccf['restore']();

},'setScale':function(_0x71ee5e,_0x3fda50){
var _0x12d229=this['size']['x'],_0x4cd127=this['size']['y'];
this['scale']['x']=_0x71ee5e||this['scale']['x'];
this['scale']['y']=_0x3fda50||this['scale']['y'];
this['_scale']['x']=this['scale']['x']/ ig['system']['scale'];
this['_scale']['y']=this['scale']['y']/ ig['system']['scale'];
this['offset']['x']=this['_offset']['x']*this['_scale']['x'];
this['offset']['y']=this['_offset']['y']*this['_scale']['y'];
this['size']['x']=this['_size']['x']*this['_scale']['x'];
this['size']['y']=this['_size']['y']*this['_scale']['y'];
this['pos']['x']+=(_0x12d229-this['size']['x'])/0x2;
this['pos']['y']+=(_0x4cd127-this['size']['y'])/0x2;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.text.settings')['requires']('impact.entity')['defines'](function(){
EntityTextSettings=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/text/settings.png',0xd8,0x33),'size':{
'x':0xd8,'y':0x33
},'init':function(_0x48c0af,_0x4de56c,_0x118bed){
this['parent'](_0x48c0af,_0x4de56c,_0x118bed);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.move.moveTo')['requires']('impact.entity')['defines'](function(){
EntityMoveTo=ig['Entity']['extend']({
'ent':[],'targetX':0x1f4,'targetY':0x1f4,'time':0x1,'checkCompleteCallBack':null,'index':0x4,'mode':'horizoltal','init':function(_0x346664,_0x3fc98f,_0x5d184c){
this['parent'](_0x346664,_0x3fc98f,_0x5d184c);
for(_0x346664=0x0;
_0x346664<this['ent']['length'];
_0x346664++)this['ent'][_0x346664]['maxVel']['x']=0x2710,this['ent'][_0x346664]['maxVel']['y']=0x2710;
this['startMove']();

},'startMove':function(){
if('vertical'==this['mode'])for(var _0x3bf892=0x0;
_0x3bf892<this['ent']['length'];
_0x3bf892++)this['ent'][_0x3bf892]['anchoredPositionY']+=this['index']*(0x1/this['time']);
else for(_0x3bf892=0x0;
_0x3bf892<this['ent']['length'];
_0x3bf892++)this['ent'][_0x3bf892]['anchoredPositionX']+=this['index']*(0x1/this['time']);

},'checkMove':function(){
var _0x1b9696=!0x1,_0x5c4ed9=0x0;
if('vertical'==this['mode']){
if(this['ent'][0x1]['pos']['y']+this['ent'][0x1]['size']['y']/0x2+this['index']*(0x1/this['time'])>=this['targetY']&&(_0x1b9696=!0x0,_0x5c4ed9=this['targetY']-(this['ent'][0x1]['pos']['y']+this['ent'][0x1]['size']['y']/0x2)),!0x0==_0x1b9696){
for(_0x1b9696=0x0;
_0x1b9696<this['ent']['length'];
_0x1b9696++)this['ent'][_0x1b9696]['anchoredPositionY']-=_0x5c4ed9;
this['index']=0x0;

}
}else if(this['ent'][0x1]['pos']['x']+this['ent'][0x1]['size']['x']/0x2+this['index']*(0x1/this['time'])>=this['targetX']&&(_0x1b9696=!0x0,_0x5c4ed9=this['targetX']-(this['ent'][0x1]['pos']['x']+this['ent'][0x1]['size']['x']/0x2)),!0x0==_0x1b9696){
for(_0x1b9696=0x0;
_0x1b9696<this['ent']['length'];
_0x1b9696++)this['ent'][_0x1b9696]['anchoredPositionX']-=_0x5c4ed9;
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
ig['module']('game.entities.controllers.setting-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.bg.panel','game.entities.buttons.button-home','game.entities.ui.icon-sound','game.entities.text','game.entities.ui.slider-knot','game.entities.ui.slider-frame','game.entities.bg.shadow-bg','plugins.scale','game.entities.text.settings','game.entities.move.moveTo')['defines'](function(){
EntitySettingController=EntityPopupController['extend']({
'currentMode':null,'currentOnPortraitMode':null,'init':function(_0x55d6fc,_0x49da71,_0x1a0225){
this['parent'](_0x55d6fc,_0x49da71,_0x1a0225);
this['spawnEntity'](EntityShadowBg,0x0,0x0,{

});
this['panel']=this['spawnEntity'](EntityPanel,-0x1f4,ig['system']['height']/0x2,{

});
this['soundIcon']=this['spawnEntity'](EntityIconSound,-0x1f4,ig['system']['height']/0x2,{

});
this['homeBtn']=this['spawnEntity'](EntityButtonHome,-0x1f4,ig['system']['height']/0x2,{

});
this['title']=this['spawnEntity'](EntityTextSettings,-0x1f4,ig['system']['height']/0x2,{

});
this['soundFrame']=this['spawnEntity'](EntitySliderFrame,-0x1f4,ig['system']['height']/0x2,{

});
this['soundKnot']=this['spawnEntity'](EntitySliderKnot,-0x1f4,ig['system']['height']/0x2,{
'minX':-0x28,'maxX':0x64,'changeCallback':this['changeSound']['bind'](this),'sliderBar':null
});
_0x55d6fc=ig['game']['getSoundVolume']();
ig['soundHandler']['sfxPlayer']['volume'](_0x55d6fc);
this['soundKnot']['anchoredPositionX']=this['soundKnot']['minX']+(this['soundKnot']['maxX']-this['soundKnot']['minX'])*_0x55d6fc;
ig['system']['width']>ig['system']['height']?(this['panel']['setScale'](0x2,0x2),this['soundIcon']['setScale'](0x2,0x2),this['homeBtn']['setScale'](0x2,0x2),this['soundFrame']['setScale'](0x2,0x2),this['title']['setScale'](1.3,1.3),this['soundKnot']['setScale'](0x2,0x2),this['panel']['setAnchoredPosition'](0.5*-this['panel']['size']['x']-0x1f4,0.5*-this['panel']['size']['y'],'center-middle'),this['title']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-this['title']['size']['x']/0x2,this['panel']['anchoredPositionY']+0.8*this['title']['size']['y'],'center-middle'),this['homeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['homeBtn']['size']['x'],this['panel']['anchoredPositionY']+this['panel']['size']['y']-1.7*this['homeBtn']['size']['y'],'center-middle'),this['soundIcon']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+0x5a,(this['title']['anchoredPositionY']+this['title']['size']['y']+this['homeBtn']['anchoredPositionY'])/0x2-this['soundIcon']['size']['y']/0x2,'center-middle'),this['soundFrame']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+this['soundIcon']['size']['x']+0x96,this['soundIcon']['anchoredPositionY']+this['soundIcon']['size']['y']/0x2-0x5,'center-middle')):(this['panel']['setScale'](1.5,1.5),this['soundIcon']['setScale'](1.5,1.5),this['homeBtn']['setScale'](1.5,1.5),this['soundFrame']['setScale'](1.5,1.5),this['title']['setScale'](1.3,1.3),this['soundKnot']['setScale'](0x2,0x2),this['panel']['setAnchoredPosition'](0.5*-this['panel']['size']['x']-0x1f4,0.5*-this['panel']['size']['y'],'center-middle'),this['title']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-this['title']['size']['x']/0x2,this['panel']['anchoredPositionY']+0.8*this['title']['size']['y'],'center-middle'),this['homeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['homeBtn']['size']['x'],this['panel']['anchoredPositionY']+this['panel']['size']['y']-1.7*this['homeBtn']['size']['y'],'center-middle'),this['soundIcon']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+0x46,(this['title']['anchoredPositionY']+this['title']['size']['y']+this['homeBtn']['anchoredPositionY'])/0x2-this['soundIcon']['size']['y']/0x2,'center-middle'),this['soundFrame']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+this['soundIcon']['size']['x']+0x78,this['soundIcon']['anchoredPositionY']+this['soundIcon']['size']['y']/0x2-0x5,'center-middle'));
this['soundKnot']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2+this['soundKnot']['anchoredPositionX'],this['soundFrame']['anchoredPositionY']-this['soundKnot']['size']['y']/0x2+this['soundFrame']['size']['y']/0x2,'center-middle');
this['soundKnot']['minX']=this['soundFrame']['anchoredPositionX'];
this['soundKnot']['maxX']=this['soundKnot']['minX']+this['soundFrame']['size']['x']-this['soundKnot']['size']['x']/0x2;
_0x55d6fc=ig['game']['getSoundVolume']();
this['soundKnot']['anchoredPositionX']=this['soundKnot']['minX']+(this['soundKnot']['maxX']-this['soundKnot']['minX'])*_0x55d6fc;
this['soundKnot']['minX']=this['soundFrame']['anchoredPositionX'];
this['soundKnot']['maxX']=this['soundKnot']['minX']+this['soundFrame']['size']['x']-this['soundKnot']['size']['x']/0x2;
this['currentOnPortraitMode']=this['currentMode']='a';

},'changeMusic':function(_0x503fa1){
ig['soundHandler']['bgmPlayer']['volume'](_0x503fa1);
ig['game']['setMusicVolume'](_0x503fa1);

},'changeSound':function(_0x162067){
ig['soundHandler']['sfxPlayer']['volume'](_0x162067);
ig['game']['setSoundVolume'](_0x162067);

},'update':function(){
this['parent']();
if(ig['ua']['mobile'])if(ig['system']['width']>ig['system']['height']&&(null==this['currentMode']||'vertical'==this['currentMode'])){
this['panel']['setScale'](0x2,0x2);
this['soundIcon']['setScale'](0x2,0x2);
this['homeBtn']['setScale'](0x2,0x2);
this['soundFrame']['setScale'](0x2,0x2);
this['title']['setScale'](1.3,1.3);
this['soundKnot']['setScale'](0x2,0x2);
this['panel']['setAnchoredPosition'](0.5*-this['panel']['size']['x'],0.5*-this['panel']['size']['y'],'center-middle');
this['title']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-this['title']['size']['x']/0x2,this['panel']['anchoredPositionY']+0.8*this['title']['size']['y'],'center-middle');
this['homeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['homeBtn']['size']['x'],this['panel']['anchoredPositionY']+this['panel']['size']['y']-1.7*this['homeBtn']['size']['y'],'center-middle');
this['soundIcon']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+0x5a,(this['title']['anchoredPositionY']+this['title']['size']['y']+this['homeBtn']['anchoredPositionY'])/0x2-this['soundIcon']['size']['y']/0x2,'center-middle');
this['soundFrame']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+this['soundIcon']['size']['x']+0x96,this['soundIcon']['anchoredPositionY']+this['soundIcon']['size']['y']/0x2-0x5,'center-middle');
this['soundKnot']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2+this['soundKnot']['anchoredPositionX'],this['soundFrame']['anchoredPositionY']-this['soundKnot']['size']['y']/0x2+this['soundFrame']['size']['y']/0x2,'center-middle');
this['soundKnot']['minX']=this['soundFrame']['anchoredPositionX'];
this['soundKnot']['maxX']=this['soundKnot']['minX']+this['soundFrame']['size']['x']-this['soundKnot']['size']['x']/0x2;
var _0x1c79b0=ig['game']['getSoundVolume']();
this['soundKnot']['anchoredPositionX']=this['soundKnot']['minX']+(this['soundKnot']['maxX']-this['soundKnot']['minX'])*_0x1c79b0;
this['currentMode']='horizontal';

}else{
if(ig['system']['width']<ig['system']['height']&&(null==this['currentMode']||'horizontal'==this['currentMode']))this['panel']['setScale'](1.5,1.5),this['soundIcon']['setScale'](1.5,1.5),this['homeBtn']['setScale'](1.5,1.5),this['soundFrame']['setScale'](1.5,1.5),this['title']['setScale'](1.3,1.3),this['soundKnot']['setScale'](0x2,0x2),this['panel']['setAnchoredPosition'](0.5*-this['panel']['size']['x'],0.5*-this['panel']['size']['y'],'center-middle'),this['title']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-this['title']['size']['x']/0x2,this['panel']['anchoredPositionY']+0.8*this['title']['size']['y'],'center-middle'),this['homeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['homeBtn']['size']['x'],this['panel']['anchoredPositionY']+this['panel']['size']['y']-1.7*this['homeBtn']['size']['y'],'center-middle'),this['soundIcon']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+0x46,(this['title']['anchoredPositionY']+this['title']['size']['y']+this['homeBtn']['anchoredPositionY'])/0x2-this['soundIcon']['size']['y']/0x2,'center-middle'),this['soundFrame']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+this['soundIcon']['size']['x']+0x78,this['soundIcon']['anchoredPositionY']+this['soundIcon']['size']['y']/0x2-0x5,'center-middle'),this['soundKnot']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2+this['soundKnot']['anchoredPositionX'],this['soundFrame']['anchoredPositionY']-this['soundKnot']['size']['y']/0x2+this['soundFrame']['size']['y']/0x2,'center-middle'),this['soundKnot']['minX']=this['soundFrame']['anchoredPositionX'],this['soundKnot']['maxX']=this['soundKnot']['minX']+this['soundFrame']['size']['x']-this['soundKnot']['size']['x']/0x2,_0x1c79b0=ig['game']['getSoundVolume'](),this['soundKnot']['anchoredPositionX']=this['soundKnot']['minX']+(this['soundKnot']['maxX']-this['soundKnot']['minX'])*_0x1c79b0,this['currentMode']='vertical';

}else if(ig['system']['width']>ig['system']['height']&&(null==this['currentOnPortraitMode']||'vertical'==this['currentOnPortraitMode']))this['panel']['setScale'](0x2,0x2),this['soundIcon']['setScale'](0x2,0x2),this['homeBtn']['setScale'](0x2,0x2),this['soundFrame']['setScale'](0x2,0x2),this['title']['setScale'](1.3,1.3),this['soundKnot']['setScale'](0x2,0x2),this['panel']['setAnchoredPosition'](0.5*-this['panel']['size']['x'],0.5*-this['panel']['size']['y'],'center-middle'),this['title']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-this['title']['size']['x']/0x2,this['panel']['anchoredPositionY']+0.8*this['title']['size']['y'],'center-middle'),this['homeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['homeBtn']['size']['x'],this['panel']['anchoredPositionY']+this['panel']['size']['y']-1.7*this['homeBtn']['size']['y'],'center-middle'),this['soundIcon']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+0x5a,(this['title']['anchoredPositionY']+this['title']['size']['y']+this['homeBtn']['anchoredPositionY'])/0x2-this['soundIcon']['size']['y']/0x2,'center-middle'),this['soundFrame']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+this['soundIcon']['size']['x']+0x96,this['soundIcon']['anchoredPositionY']+this['soundIcon']['size']['y']/0x2-0x5,'center-middle'),this['soundKnot']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2+this['soundKnot']['anchoredPositionX'],this['soundFrame']['anchoredPositionY']-this['soundKnot']['size']['y']/0x2+this['soundFrame']['size']['y']/0x2,'center-middle'),this['soundKnot']['minX']=this['soundFrame']['anchoredPositionX'],this['soundKnot']['maxX']=this['soundKnot']['minX']+this['soundFrame']['size']['x']-this['soundKnot']['size']['x']/0x2,_0x1c79b0=ig['game']['getSoundVolume'](),this['soundKnot']['anchoredPositionX']=this['soundKnot']['minX']+(this['soundKnot']['maxX']-this['soundKnot']['minX'])*_0x1c79b0,this['currentOnPortraitMode']='horizontal';
else if(ig['system']['width']<ig['system']['height']&&(null==this['currentOnPortraitMode']||'horizontal'==this['currentOnPortraitMode']))this['panel']['setScale'](1.5,1.5),this['soundIcon']['setScale'](1.5,1.5),this['homeBtn']['setScale'](1.5,1.5),this['soundFrame']['setScale'](1.5,1.5),this['title']['setScale'](1.3,1.3),this['soundKnot']['setScale'](0x2,0x2),this['panel']['setAnchoredPosition'](0.5*-this['panel']['size']['x'],0.5*-this['panel']['size']['y'],'center-middle'),this['title']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-this['title']['size']['x']/0x2,this['panel']['anchoredPositionY']+0.8*this['title']['size']['y'],'center-middle'),this['homeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['homeBtn']['size']['x'],this['panel']['anchoredPositionY']+this['panel']['size']['y']-1.7*this['homeBtn']['size']['y'],'center-middle'),this['soundIcon']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+0x46,(this['title']['anchoredPositionY']+this['title']['size']['y']+this['homeBtn']['anchoredPositionY'])/0x2-this['soundIcon']['size']['y']/0x2,'center-middle'),this['soundFrame']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+this['soundIcon']['size']['x']+0x78,this['soundIcon']['anchoredPositionY']+this['soundIcon']['size']['y']/0x2-0x5,'center-middle'),this['soundKnot']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2+this['soundKnot']['anchoredPositionX'],this['soundFrame']['anchoredPositionY']-this['soundKnot']['size']['y']/0x2+this['soundFrame']['size']['y']/0x2,'center-middle'),this['soundKnot']['minX']=this['soundFrame']['anchoredPositionX'],this['soundKnot']['maxX']=this['soundKnot']['minX']+this['soundFrame']['size']['x']-this['soundKnot']['size']['x']/0x2,_0x1c79b0=ig['game']['getSoundVolume'](),this['soundKnot']['anchoredPositionX']=this['soundKnot']['minX']+(this['soundKnot']['maxX']-this['soundKnot']['minX'])*_0x1c79b0,this['currentOnPortraitMode']='vertical';
this['soundKnot']['minX']=this['soundFrame']['anchoredPositionX'];
this['soundKnot']['maxX']=this['soundKnot']['minX']+this['soundFrame']['size']['x']-this['soundKnot']['size']['x']/0x2;

},'show':function(){
ig['game']['spawnEntity'](EntityMoveTo,0x0,0x0,{
'ent':[this['title'],this['panel'],this['homeBtn'],this['soundIcon'],this['soundFrame'],this['soundKnot']],'targetX':ig['system']['width']/0x2,'targetY':ig['system']['height']/0x2,'time':0.1,'checkCompleteCallBack':this['checkMoveComplete']['bind'](this),'mode':'horizoltal'
});

},'hide':function(_0x2400f7){
this['funcCallBack']=_0x2400f7;
this['isMoveComplete']=!0x1;
ig['game']['spawnEntity'](EntityMoveTo,0x0,0x0,{
'ent':[this['title'],this['panel'],this['homeBtn'],this['soundIcon'],this['soundFrame'],this['soundKnot']],'targetX':1.5*ig['system']['width'],'targetY':0.5*ig['system']['height'],'time':0.1,'checkCompleteCallBack':this['checkMoveComplete']['bind'](this),'mode':'horizoltal'
});

},'checkMoveComplete':function(){
this['currentOnPortraitMode']=this['currentMode']=null;
this['funcCallBack']&&this['funcCallBack']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.title-controller')['requires']('impact.entity','plugins.handlers.size-handler','game.entities.buttons.button-play','game.entities.buttons.button-setting','game.entities.ui.title','game.entities.buttons.button-more-games','game.entities.bg.background','game.entities.controllers.setting-controller')['defines'](function(){
EntityTitleController=ig['Entity']['extend']({
'playBtn':null,'moreBtn':null,'settingBtn':null,'fullscreenBtn':null,'settingPanel':null,'bgImg':new ig['Image']('media/graphics/sprites/background/background.png'),'currentMode':null,'mode':'landscape','init':function(_0x4f2eac,_0x214991,_0x3d4a3d){
this['parent'](_0x4f2eac,_0x214991,_0x3d4a3d);
ig['game']['gameController']=null;
ig['game']['titleController']=this;
this['fullscreenBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0x5,0x5,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen.png')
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

},'ready':function(){
this['parent']();

},'update':function(){
this['parent']();
0x2<=ig['game']['getEntitiesByType'](EntityPointer)['length']&&ig['game']['getEntitiesByType'](EntityPointer)[0x1]['kill']();
this['mode']=ig['ua']['mobile']?ig['system']['width']>ig['system']['height']?'mobileLandscape':'mobilePortrait':ig['system']['width']>ig['system']['height']?'desktopLandscape':'desktopPortrait';
this['mode']!=this['currentMode']&&(ig['system']['width']>ig['system']['height']?(this['titleLogo']['setScale'](0x2,0x2),this['playBtn']['setScale'](2.2,2.2),this['settingBtn']['setScale'](2.2,2.2),this['moreBtn']['setScale'](2.2,2.2)):(this['titleLogo']['setScale'](1.2,1.2),this['playBtn']['setScale'](1.2,1.2),this['settingBtn']['setScale'](1.2,1.2),this['moreBtn']['setScale'](1.2,1.2)),this['currentMode']=this['mode'],this['titleLogo']['setAnchoredPosition'](-this['titleLogo']['size']['x']/0x2,-(this['titleLogo']['size']['y']+1.5*this['playBtn']['size']['y']+this['playBtn']['size']['y'])/0x2,'center-middle'),_SETTINGS['MoreGames']['Enabled']?(this['playBtn']['setAnchoredPosition'](-this['playBtn']['size']['x']/0x2,1.5*this['playBtn']['size']['y'],'center-middle'),this['moreBtn']['setAnchoredPosition'](this['titleLogo']['anchoredPositionX'],1.5*this['playBtn']['size']['y'],'center-middle'),this['settingBtn']['setAnchoredPosition'](this['titleLogo']['anchoredPositionX']+this['titleLogo']['size']['x']-this['settingBtn']['size']['x'],1.5*this['playBtn']['size']['y'],'center-middle')):(this['playBtn']['setAnchoredPosition'](this['titleLogo']['anchoredPositionX']+this['playBtn']['size']['x']/0x2,1.5*this['playBtn']['size']['y'],'center-middle'),this['settingBtn']['setAnchoredPosition'](this['titleLogo']['anchoredPositionX']+this['titleLogo']['size']['x']-this['settingBtn']['size']['x']-this['settingBtn']['size']['x']/0x2,1.5*this['playBtn']['size']['y'],'center-middle')));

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
this['settingPanel']['hide'](this['killSettingPanel']['bind'](this));

},'killSettingPanel':function(){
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
'type':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/pause-button.png',0x3c,0x3c),'size':{
'x':0x3c,'y':0x3c
},'paddlePlayer':null,'isClicked':!0x1,'init':function(_0x53415d,_0x1e9938,_0x347ca6){
this['parent'](_0x53415d,_0x1e9938,_0x347ca6);
this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){
ig['game']['tutorialController']||(this['isClicked']=!0x0,this['parent'](this['release']['bind'](this)));

},'clicking':function(){

},'released':function(){

},'release':function(){
this['isEnabled']&&this['isClicked']&&(ig['soundHandler']['sfxPlayer']['play']('clickButton'),ig['game']['gameController']&&(this['isClicked']=!0x1,ig['game']['gameController']['showPausePanel']()));

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.table')['requires']('impact.entity')['defines'](function(){
EntityTable=ig['Entity']['extend']({
'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'widthTable':0x0,'heightTable':0x0,'lineWidthRetangle':0x14,'lineWidthStraightVer':0xa,'lineWidthStraightHor':0x6,'sizeStraightHor':0xd,'currentWidth':null,'currentHeight':null,'init':function(_0x2dcb0f,_0x43f71d,_0x27490a){
this['parent'](_0x2dcb0f,_0x43f71d,_0x27490a);
ig['ua']['mobile']?ig['system']['width']>ig['system']['height']?(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2):(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2,this['widthTable']>=ig['system']['width']-0x64&&(this['widthTable']=ig['system']['width']/0x2,this['heightTable']=0x2*this['widthTable'])):ig['system']['width']>ig['system']['height']?(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2):(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2,this['widthTable']>=ig['system']['width']-0x64&&(this['widthTable']=ig['system']['width']/1.5,this['heightTable']=0x2*this['widthTable']));
this['lineWidthRetangle']=0x1e;
this['lineWidthStraightVer']=0x14;
this['lineWidthStraightHor']=0x9;
this['sizeStraightHor']=0xd*1.7;
this['setAnchoredPosition'](-this['widthTable']/0x2,-this['heightTable']/0x2,'center-middle');

},'update':function(){
this['parent']();
this['widthTable']==this['currentWidth']&&this['heightTable']==this['currentHeight']&&null!=this['currentHeight']&&null!=this['currentWidth']||(ig['ua']['mobile']?ig['system']['width']>ig['system']['height']?(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2):(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2,this['widthTable']>=ig['system']['width']-0x64&&(this['widthTable']=ig['system']['width']/0x2,this['heightTable']=0x2*this['widthTable'])):ig['system']['width']>ig['system']['height']?(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2):(this['heightTable']=ig['system']['height'],this['heightTable']-=this['heightTable']/0x4,this['widthTable']=this['heightTable']/0x2,this['widthTable']>=ig['system']['width']-0x64&&(this['widthTable']=ig['system']['width']/1.5,this['heightTable']=0x2*this['widthTable'])),this['currentHeight']=this['heightTable'],this['currentWidth']=this['widthTable'],this['lineWidthRetangle']=0x1e,this['lineWidthStraightVer']=0x14,this['lineWidthStraightHor']=0x9,this['sizeStraightHor']=0xd*1.7,this['setAnchoredPosition'](-this['widthTable']/0x2,-this['heightTable']/0x2,'center-middle'));

},'draw':function(){
this['parent']();
var _0x168baa=ig['system']['context'];
_0x168baa['beginPath']();
_0x168baa['lineWidth']=''+this['lineWidthRetangle'];
_0x168baa['strokeStyle']='#000000';
_0x168baa['rect'](this['pos']['x'],this['pos']['y'],this['widthTable'],this['heightTable']);
_0x168baa['stroke']();
_0x168baa['beginPath']();
_0x168baa['fillStyle']='#ff7e5a';
_0x168baa['fillRect'](this['pos']['x'],this['pos']['y'],this['widthTable'],this['heightTable']);
_0x168baa['stroke']();
_0x168baa['beginPath']();
_0x168baa['lineWidth']=''+this['lineWidthStraightVer'];
_0x168baa['strokeStyle']='#ffa187';
_0x168baa['moveTo'](this['pos']['x']+this['widthTable']/0x2,this['pos']['y']);
_0x168baa['lineTo'](this['pos']['x']+this['widthTable']/0x2,this['pos']['y']+this['heightTable']);
_0x168baa['stroke']();
_0x168baa['beginPath']();
_0x168baa['lineWidth']=''+this['lineWidthStraightHor'];
_0x168baa['strokeStyle']='#000000';
_0x168baa['rect'](this['pos']['x']-this['lineWidthRetangle']/0x4,this['pos']['y']+this['heightTable']/0x2-this['sizeStraightHor']/0x2,this['widthTable']+this['lineWidthRetangle']/0x2,this['sizeStraightHor']);
_0x168baa['fillStyle']='#ffffff';
_0x168baa['fill']();
_0x168baa['stroke']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.meteor-effect')['requires']('impact.entity')['defines'](function(){
EntityMeteorEffect=ig['Entity']['extend']({
'length':0x0,'headPos':{
'x':0x0,'y':0x0
},'tailPos':{
'x':0x0,'y':0x0
},'posBall':{
'x':0x0,'y':0x0
},'prePosball':{
'x':0x0,'y':0x0
},'init':function(_0x2b6952,_0x141f26,_0x77a338){
this['parent'](_0x2b6952,_0x141f26,_0x77a338);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.effect-ball')['requires']('impact.entity')['defines'](function(){
EntityEffectBall=ig['Entity']['extend']({
'radius':0x0,'timeStartDrawEffect':0x0,'timeDrawEffect':0x0,'subGlobalAlpha':0x0,'scaleEffect':0x1,'type':0x0,'init':function(_0x153267,_0x305acd,_0xb360bd){
this['parent'](_0x153267,_0x305acd,_0xb360bd);
this['timeDrawEffect']=0.3;
this['radius']=_0xb360bd['radius'];
this['timeStartDrawEffect']=_0xb360bd['timeStart'];
this['scaleEffect']=_0xb360bd['scaleEffect'];
this['type']=Math['floor'](0x4*Math['random']()+0x1);

},'update':function(){
this['parent']();
(Date['now']()-this['timeStartDrawEffect'])/0x3e8>this['timeDrawEffect']&&this['kill']();
this['radius']+=0.5;

},'draw':function(){
this['parent']();
var _0x3af2f8=ig['system']['context'];
_0x3af2f8['globalAlpha']-=this['subGlobalAlpha'];
this['subGlobalAlpha']+=(0x1-this['subGlobalAlpha'])/(this['timeDrawEffect']/ ig['system']['tick']);
_0x3af2f8['beginPath']();
_0x3af2f8['lineWidth']='1';
switch(this['type']){
case 0x1:_0x3af2f8['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']+this['radius']);
_0x3af2f8['lineTo'](this['pos']['x']+this['radius']+0x19*this['scaleEffect'],this['pos']['y']+this['radius']+0xf*this['scaleEffect']);
_0x3af2f8['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']+this['radius']+0x19*this['scaleEffect']);
_0x3af2f8['moveTo'](this['pos']['x']-this['radius'],this['pos']['y']-this['radius']);
_0x3af2f8['lineTo'](this['pos']['x']-this['radius']-0x14*this['scaleEffect'],this['pos']['y']-this['radius']-0x5*this['scaleEffect']);
_0x3af2f8['lineTo'](this['pos']['x']-this['radius']-0xf*this['scaleEffect'],this['pos']['y']-this['radius']-0xf*this['scaleEffect']);
_0x3af2f8['moveTo'](this['pos']['x']-this['radius'],this['pos']['y']+this['radius']);
_0x3af2f8['lineTo'](this['pos']['x']-this['radius']-0x19*this['scaleEffect'],this['pos']['y']+this['radius']+0xa*this['scaleEffect']);
_0x3af2f8['lineTo'](this['pos']['x']-this['radius']-0x14*this['scaleEffect'],this['pos']['y']+this['radius']+0x14*this['scaleEffect']);
_0x3af2f8['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']-this['radius']);
_0x3af2f8['lineTo'](this['pos']['x']+this['radius']+0x1e*this['scaleEffect'],this['pos']['y']-this['radius']-0xf*this['scaleEffect']);
_0x3af2f8['lineTo'](this['pos']['x']+this['radius']+0x19*this['scaleEffect'],this['pos']['y']-this['radius']-0x19*this['scaleEffect']);
_0x3af2f8['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']);
_0x3af2f8['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']+0x5*this['scaleEffect']);
_0x3af2f8['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']-0x5*this['scaleEffect']);
break;
case 0x2:_0x3af2f8['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']+this['radius']);
_0x3af2f8['lineTo'](this['pos']['x']+this['radius']+0x19*this['scaleEffect'],this['pos']['y']+this['radius']+0xf*this['scaleEffect']);
_0x3af2f8['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']+this['radius']+0x19*this['scaleEffect']);
_0x3af2f8['moveTo'](this['pos']['x']-this['radius'],this['pos']['y']+this['radius']);
_0x3af2f8['lineTo'](this['pos']['x']-this['radius']-0x19*this['scaleEffect'],this['pos']['y']+this['radius']+0xa*this['scaleEffect']);
_0x3af2f8['lineTo'](this['pos']['x']-this['radius']-0x14*this['scaleEffect'],this['pos']['y']+this['radius']+0x14*this['scaleEffect']);
_0x3af2f8['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']);
_0x3af2f8['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']+0x5*this['scaleEffect']);
_0x3af2f8['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']-0x5*this['scaleEffect']);
break;
case 0x3:_0x3af2f8['moveTo'](this['pos']['x']-this['radius'],this['pos']['y']-this['radius']);
_0x3af2f8['lineTo'](this['pos']['x']-this['radius']-0x14*this['scaleEffect'],this['pos']['y']-this['radius']-0x5*this['scaleEffect']);
_0x3af2f8['lineTo'](this['pos']['x']-this['radius']-0xf*this['scaleEffect'],this['pos']['y']-this['radius']-0xf*this['scaleEffect']);
_0x3af2f8['moveTo'](this['pos']['x']-this['radius'],this['pos']['y']+this['radius']);
_0x3af2f8['lineTo'](this['pos']['x']-this['radius']-0x19*this['scaleEffect'],this['pos']['y']+this['radius']+0xa*this['scaleEffect']);
_0x3af2f8['lineTo'](this['pos']['x']-this['radius']-0x14*this['scaleEffect'],this['pos']['y']+this['radius']+0x14*this['scaleEffect']);
break;
case 0x4:_0x3af2f8['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']+this['radius']),_0x3af2f8['lineTo'](this['pos']['x']+this['radius']+0x19*this['scaleEffect'],this['pos']['y']+this['radius']+0xf*this['scaleEffect']),_0x3af2f8['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']+this['radius']+0x19*this['scaleEffect']),_0x3af2f8['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']-this['radius']),_0x3af2f8['lineTo'](this['pos']['x']+this['radius']+0x1e*this['scaleEffect'],this['pos']['y']-this['radius']-0xf*this['scaleEffect']),_0x3af2f8['lineTo'](this['pos']['x']+this['radius']+0x19*this['scaleEffect'],this['pos']['y']-this['radius']-0x19*this['scaleEffect']),_0x3af2f8['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']),_0x3af2f8['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']+0x5*this['scaleEffect']),_0x3af2f8['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']-0x5*this['scaleEffect']);

}_0x3af2f8['closePath']();
_0x3af2f8['fillStyle']='#000000';
_0x3af2f8['fill']();
_0x3af2f8['stroke']();
_0x3af2f8['globalAlpha']=0x1;
_0x3af2f8['fillStyle']='#ffffff';

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.ball')['requires']('impact.entity','game.entities.as.meteor-effect','game.entities.as.table','game.entities.as.effect-ball')['defines'](function(){
EntityBall=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'zIndex':0x834,'radius':0xa,'vector':{
'x':0x0,'y':0x0
},'size':{
'x':0x0,'y':0x0
},'center':{
'x':0x0,'y':0x0
},'turn':!0x0,'touchPaddle':!0x1,'maxRadius':0xd,'minRadius':0xa,'isToMin':!0x1,'isToMax':!0x0,'high':0x3,'timeFly':0x0,'allowEffect':!0x1,'isTouch':!0x1,'isTouchToHit':!0x1,'isInTable':!0x0,'table':null,'isInPlayer':!0x1,'isInCpu':!0x1,'numberTouch':0x0,'deltaRadius':0x0,'xOrigin':0x0,'yOrigin':0x0,'nextOne':!0x0,'isMove':!0x1,'isPause':!0x1,'currentPosition':'player','indexHight':0x1e,'scaleEffect':0.7,'lineWidthBall':0x5,'checkMobileHorizontalMode':!0x1,'checkMobileVerticalMode':!0x1,'currentMode':null,'currentOnPortraitMode':null,'anchoredX':0x0,'anchoredY':0x0,'curentResolution':0x0,'init':function(_0x183da5,_0x3a273a,_0x134c40){
this['parent'](_0x183da5,_0x3a273a,_0x134c40);
this['size']['x']=0x2*this['radius'];
this['size']['y']=0x2*this['radius'];
this['maxVel']['x']=0x7d0;
this['maxVel']['y']=0x7d0;
this['table']=ig['game']['getEntitiesByType'](EntityTable)[0x0];
this['xOrigin']=this['pos']['x'];
this['yOrigin']=this['pos']['y'];
ig['ua']['mobile']&&(this['radius']=0x19,this['size']['x']=0x2*this['radius'],this['size']['y']=0x2*this['radius'],this['minRadius']=this['radius'],this['maxRadius']=this['minRadius']+0xc,this['scaleEffect']=0x2,this['indexHight']=0x1e,this['lineWidthBall']*=0x2);
this['anchoredX']=ig['responsive']['halfWidth'];
this['anchoredY']=ig['responsive']['halfHeight']+this['table']['heightTable']/0x2;
this['curentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight'];

},'update':function(){
if(!this['isPause']){
this['parent']();
null==this['table']&&(this['table']=ig['game']['getEntitiesByType'](EntityTable)[0x0]);
if(ig['ua']['mobile']){
if(ig['system']['width']>ig['system']['height']&&('horizontal'!=this['currentMode']||null==this['currentMode']))this['checkMobileHorizontalMode']=!0x0,this['currentMode']='horizontal';
else if(ig['system']['width']<ig['system']['height']&&('vertical'!=this['currentMode']||null==this['currentMode']))this['checkMobileVerticalMode']=!0x0,this['currentMode']='vertical';
!0x0==this['checkMobileHorizontalMode']?(this['radius']=this['table']['widthTable']/0x19,this['size']['x']=0x2*this['radius'],this['size']['y']=0x2*this['radius'],this['minRadius']=this['radius'],this['maxRadius']=this['minRadius']+0x8,this['scaleEffect']=0x1,this['indexHight']=0x1e,this['lineWidthBall']=0x5,this['checkMobileHorizontalMode']=!0x1):!0x0==this['checkMobileVerticalMode']&&(this['radius']=this['table']['widthTable']/0x19,this['size']['x']=0x2*this['radius'],this['size']['y']=0x2*this['radius'],this['minRadius']=this['radius'],this['maxRadius']=this['minRadius']+0x8,this['scaleEffect']=0x1,this['indexHight']=0x1e,this['lineWidthBall']=0x5,this['checkMobileVerticalMode']=!0x1);

}else if(ig['system']['width']<ig['system']['height']&&(null==this['currentOnPortraitMode']||'vertical'==this['currentOnPortraitMode']))this['radius']=this['table']['widthTable']/0x19,this['size']['x']=0x2*this['radius'],this['size']['y']=0x2*this['radius'],this['minRadius']=this['radius'],this['maxRadius']=this['minRadius']+0xa,this['scaleEffect']=0x1,this['indexHight']=0x1e,this['lineWidthBall']=0x5,this['currentOnPortraitMode']='horizontal';
else if(ig['system']['width']>ig['system']['height']&&(null==this['currentOnPortraitMode']||'horizontal'==this['currentOnPortraitMode']))this['radius']=this['table']['widthTable']/0x19,this['size']['x']=0x2*this['radius'],this['size']['y']=0x2*this['radius'],this['minRadius']=this['radius'],this['maxRadius']=this['minRadius']+0xa,this['scaleEffect']=0x1,this['indexHight']=0x1e,this['lineWidthBall']=0x5,this['checkMobileHorizontalMode']=!0x1,this['currentOnPortraitMode']='vertical';
this['center']['x']=this['pos']['x'];
this['center']['y']=this['pos']['y'];
if(0x0!=this['vel']['x']||0x0!=this['vel']['y'])this['scaleBall'](),this['isMove']=!0x0;
!0x1==this['isMove']&&(this['pos']['x']=ig['system']['width']/0x2,this['pos']['y']=!0x0==this['turn']?this['table']['pos']['y']+this['table']['heightTable']-0x2*this['size']['y']:this['table']['pos']['y']+0x2*this['size']['y']);
this['checkBallInTable']();

}ig['responsive']['halfWidth']/ ig['responsive']['halfHeight']!=this['curentResolution']&&(this['pos']['x']=this['anchoredX']+ig['responsive']['halfWidth'],this['pos']['y']=this['anchoredY']+ig['responsive']['halfHeight'],this['curentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight']);
this['anchoredX']=this['pos']['x']-ig['responsive']['halfWidth'];
this['anchoredY']=this['pos']['y']-ig['responsive']['halfHeight'];

},'draw':function(){
this['parent']();
var _0xbe55ae=ig['system']['context'];
_0xbe55ae['beginPath']();
_0xbe55ae['lineWidth']=this['lineWidthBall'];
_0xbe55ae['strokeStyle']='#000000';
_0xbe55ae['arc'](this['pos']['x'],this['pos']['y'],this['radius'],0x0,0x2*Math['PI'],!0x1);
_0xbe55ae['fillStyle']='#ffffff';
_0xbe55ae['fill']();
_0xbe55ae['stroke']();
this['allowEffect']&&(this['allowEffect']=!0x1);

},'scaleBall':function(){
this['touchPaddle']&&(this['isToMax']=!0x0,this['touchPaddle']=this['isToMin']=!0x1);
this['isToMax']&&(this['radius']+=this['deltaRadius'],this['isToMax']=!0x0,this['isToMin']=!0x1);
this['isToMin']&&(this['radius']-=this['deltaRadius'],this['isToMin']=!0x0,this['isToMax']=!0x1);
this['radius']>=this['maxRadius']?(this['isToMin']=!0x0,this['isToMax']=!0x1):this['radius']<=this['minRadius']&&(this['isToMin']=!0x1,this['allowEffect']=this['isToMax']=!0x0);

},'checkBallInTable':function(){
if(null!=this['table']){
this['isInTable']=this['pos']['x']>=this['table']['pos']['x']-0x14&&this['pos']['x']<=this['table']['pos']['x']+this['table']['widthTable']+0x14&&this['pos']['y']>=this['table']['pos']['y']-0x14&&this['pos']['y']<=this['table']['pos']['y']+this['table']['heightTable']+0x14?!0x0:!0x1;
this['pos']['y']<this['table']['pos']['y']+this['table']['heightTable']/0x2?(this['isInCpu']=!0x0,this['isInPlayer']=!0x1):this['pos']['y']>this['table']['pos']['y']+this['table']['heightTable']/0x2+0x14&&(this['isInCpu']=!0x1,this['isInPlayer']=!0x0);
var _0x109576=!0x1;
'cpu'===this['currentPosition']&&!0x1==this['isInCpu']?(this['currentPosition']='player',_0x109576=!0x0):'player'===this['currentPosition']&&!0x1==this['isInPlayer']&&(this['currentPosition']='cpu',_0x109576=!0x0);
!0x0==_0x109576&&(this['numberTouch']=0x0);

}
},'resetPosition':function(){
(this['nextOne']=!this['nextOne'])?(this['pos']['x']=ig['responsive']['width']/0x2,this['pos']['y']=this['table']['pos']['y']+this['table']['heightTable']-0x3*this['size']['y'],this['turn']=!0x0):(this['pos']['x']=ig['responsive']['width']/0x2,this['pos']['y']=this['table']['pos']['y']+0x3*this['size']['y'],this['turn']=!0x1);
this['vel']['x']=0x0;
this['vel']['y']=0x0;
this['radius']=this['minRadius'];
this['high']=0x3;
this['isMove']=!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.paddle')['requires']('impact.entity','game.entities.as.ball','game.entities.as.table','plugins.scale')['defines'](function(){
EntityPaddle=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'zIndex':0x898,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/paddle.png',0x33,0x39),'size':{
'x':0x33,'y':0x39
},'isClicking':!0x0,'center':{
'x':0x0,'y':0x0
},'ball':null,'table':null,'shadow':null,'score':0x0,'coefficientScale':0x3,'currentMode':null,'checkMobileHorizontalMode':!0x1,'checkMobileVerticalMode':!0x1,'currentScale':null,'sizeX':0x0,'init':function(_0x49a6a8,_0x10f87f,_0x5649d5){
this['parent'](_0x49a6a8,_0x10f87f,_0x5649d5);
this['addAnim']('idle',0x1,[0x0]);
this['ball']=ig['game']['getEntitiesByType'](EntityBall)[0x0];
this['table']=ig['game']['getEntitiesByType'](EntityTable)[0x0];
this['sizeX']=this['size']['x'];

},'update':function(){
this['parent']();
this['coefficientScale']=this['table']['widthTable']/0x4/this['sizeX'];

},'updateCenter':function(){
this['center']['x']=this['pos']['x']+this['size']['x']/0x2;
this['center']['y']=this['pos']['y']+this['size']['y']/0x2;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.paddle-cpu')['requires']('impact.entity','game.entities.as.paddle','game.entities.as.ball')['defines'](function(){
EntityPaddleCpu=EntityPaddle['extend']({
'type':ig['Entity']['TYPE']['B'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/paddle-cpu.png',0x33,0x39),'size':{
'x':0x33,'y':0x39
},'center':{
'x':0x0,'y':0x0
},'yLimit':0x0,'allowEffect':!0x1,'score':0x0,'table':null,'checkToHit':!0x1,'isPause':!0x1,'scaleEffect':0.5,'startDrawEffect':0x0,'subGlobalAlpha':0x0,'posXEffect':0x0,'posYEffect':0x0,'radiusEffect':0xa,'anchoredX':0x0,'anchoredY':0x0,'curentResolution':0x0,'init':function(_0x560f80,_0x4f603c,_0x197f1e){
this['parent'](_0x560f80,_0x4f603c,_0x197f1e);
this['addAnim']('idle',0x1,[0x0]);
this['maxVel']['x']=0x3e8;
this['maxVel']['y']=0x3e8;
this['yLimit']=this['table']['anchoredPositionY'];
this['table']=ig['game']['getEntitiesByType'](EntityTable)[0x0];
this['anchoredX']=ig['responsive']['halfWidth'];
this['anchoredY']=ig['responsive']['halfHeight']+this['table']['heightTable']/0x2;
this['curentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight'];

},'update':function(){
this['isPause']||(this['parent'](),this['setScale'](this['coefficientScale'],this['coefficientScale']),this['scaleEffect']=0x1,this['updateCenter'](),this['vel']['x']=!0x0==this['ball']['turn']&&(this['ball']['pos']['x']<this['table']['pos']['x']-0x96||this['ball']['pos']['x']>this['table']['pos']['x']+this['table']['widthTable']+0x96)||0x0>this['ball']['pos']['x']||this['ball']['pos']['x']>ig['responsive']['width']?0x0:0xa*(this['ball']['pos']['x']-this['center']['x']),this['yLimit']=this['table']['pos']['y']-this['size']['y'],ig['ua']['mobile']&&(this['yLimit']=this['table']['pos']['y']-1.5*this['size']['y']),this['hitTheBall']());
ig['responsive']['halfWidth']/ ig['responsive']['halfHeight']!=this['curentResolution']&&(this['pos']['x']=this['anchoredX']+ig['responsive']['halfWidth'],this['pos']['y']=this['anchoredY']+ig['responsive']['halfHeight'],this['curentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight']);
this['anchoredX']=this['pos']['x']-ig['responsive']['halfWidth'];
this['anchoredY']=this['pos']['y']-ig['responsive']['halfHeight'];

},'check':function(){
!0x0!=this['ball']['turn']&&!(Math['sqrt']((this['center']['x']-this['ball']['pos']['x'])*(this['center']['x']-this['ball']['pos']['x'])+(this['center']['y']-this['ball']['pos']['y'])*(this['center']['y']-this['ball']['pos']['y']))>this['size']['x']/0x2+this['ball']['size']['x']/0x2)&&(ig['soundHandler']['sfxPlayer']['play']('touchPaddle'),this['forceOfCpuToBall'](),this['ball']['turn']=!0x0,this['allowEffect']=this['ball']['touchPaddle']=!0x0,this['ball']['isTouch']=!0x1,this['ball']['isTouchToHit']=!0x1,this['ball']['numberTouch']=0x0,this['checkToHit']=!0x1,this['startDrawEffect']=Date['now'](),this['subGlobalAlpha']=0x0,this['posXEffect']=this['ball']['pos']['x'],this['posYEffect']=this['center']['y'],this['radiusEffect']=0xa);

},'forceOfCpuToBall':function(){
var _0x1ee1ad=this['ball']['pos']['x'],_0x4c026d=this['ball']['pos']['y'],_0x14b574=this['table']['pos']['y'],_0x48b8f4=this['table']['pos']['x']-0xa,_0x1d679a=_0x48b8f4+this['table']['widthTable']+0xa,_0x2350f4=Math['floor'](_0x14b574+this['table']['heightTable']/0x2+0x46),_0x14b574=Math['floor'](_0x14b574+this['table']['heightTable']-0x64),_0x48b8f4=Math['floor'](Math['random']()*(_0x1d679a-_0x48b8f4+0x1))+_0x48b8f4,_0x1d679a=Math['floor'](Math['random']()*(_0x14b574-_0x2350f4+0x1))+_0x2350f4;
_0x1d679a<_0x2350f4&&(_0x1d679a=_0x2350f4);
_0x1d679a>_0x14b574&&(_0x1d679a=_0x14b574);
_0x2350f4=Math['floor'](0x9*Math['random']()+0x0);
_0x2350f4=0x1+0.1*_0x2350f4;
this['ball']['vel']['x']=(_0x48b8f4-_0x1ee1ad)*_0x2350f4;
this['ball']['vel']['y']=(_0x1d679a-_0x4c026d)*_0x2350f4;
this['ball']['deltaRadius']=(this['ball']['maxRadius']-this['ball']['minRadius']+(this['ball']['maxRadius']-this['ball']['radius']))/(0x1/_0x2350f4/ ig['system']['tick']);
this['ball']['timeFly']=0x1/_0x2350f4;
_0x1ee1ad>_0x48b8f4?0x0<this['ball']['vel']['x']&&(this['ball']['vel']['x']=-this['ball']['vel']['x']):0x0>this['ball']['vel']['x']&&(this['ball']['vel']['x']=-this['ball']['vel']['x']);

},'updateCenter':function(){
this['center']['x']=this['pos']['x']+this['size']['x']/0x2;
this['center']['y']=this['pos']['y']+this['size']['y']/0x2;

},'hitTheBall':function(){
this['ball']['isTouchToHit']&&this['ball']['isInCpu']&&this['ball']['isInTable']&&(this['checkToHit']=!0x0);
this['checkToHit']&&!this['ball']['turn']||!this['ball']['nextOne']&&!this['ball']['isMove']&&this['ball']['isInTable']?this['pos']['y']+=0x4:this['pos']['y']>this['yLimit']?this['pos']['y']-=0x3:this['pos']['y']<this['yLimit']&&(this['pos']['y']=this['yLimit']);

},'distance':function(_0x36b9f8,_0x53187b){
return Math['sqrt']((this['ball']['center']['x']-_0x53187b['x'])*(this['ball']['center']['x']-_0x53187b['x'])+(this['ball']['center']['y']-_0x53187b['y'])*(this['ball']['center']['y']-_0x53187b['y']));

},'draw':function(){
this['parent']();
this['drawEffect']();

},'drawEffect':function(){
if(!(0x64<Date['now']()-this['startDrawEffect'])){
var _0x3ed554=ig['system']['context'];
_0x3ed554['globalAlpha']-=this['subGlobalAlpha'];
this['subGlobalAlpha']+=(0x1-this['subGlobalAlpha'])/(0.1/ ig['system']['tick']);
this['radiusEffect']+=0x3;
_0x3ed554['beginPath']();
_0x3ed554['lineWidth']='1';
_0x3ed554['moveTo'](this['posXEffect'],this['posYEffect']+this['radiusEffect']+this['size']['y']/0x2);
_0x3ed554['lineTo'](this['posXEffect']-0x5*this['scaleEffect'],this['posYEffect']+this['radiusEffect']+this['size']['y']/0x2+0xf*this['scaleEffect']);
_0x3ed554['lineTo'](this['posXEffect']+0x5*this['scaleEffect'],this['posYEffect']+this['radiusEffect']+this['size']['y']/0x2+0xf*this['scaleEffect']);
_0x3ed554['moveTo'](this['posXEffect']-this['radiusEffect']-0x5*this['scaleEffect'],this['posYEffect']+this['radiusEffect']+this['size']['y']/0x2-0x5*this['scaleEffect']);
_0x3ed554['lineTo'](this['posXEffect']-this['radiusEffect']-0x14*this['scaleEffect'],this['posYEffect']+this['radiusEffect']+this['size']['y']/0x2+0x14*this['scaleEffect']);
_0x3ed554['lineTo'](this['posXEffect']-this['radiusEffect']-0x1e*this['scaleEffect'],this['posYEffect']+this['radiusEffect']+this['size']['y']/0x2+0xf*this['scaleEffect']);
_0x3ed554['moveTo'](this['posXEffect']+this['radiusEffect']+0x5*this['scaleEffect'],this['posYEffect']+this['radiusEffect']+this['size']['y']/0x2-0x5*this['scaleEffect']);
_0x3ed554['lineTo'](this['posXEffect']+this['radiusEffect']+0xa*this['scaleEffect'],this['posYEffect']+this['radiusEffect']+this['size']['y']/0x2+0x14*this['scaleEffect']);
_0x3ed554['lineTo'](this['posXEffect']+this['radiusEffect']+0x14*this['scaleEffect'],this['posYEffect']+this['radiusEffect']+this['size']['y']/0x2+0xf*this['scaleEffect']);
_0x3ed554['fillStyle']='#000000';
_0x3ed554['fill']();
_0x3ed554['stroke']();
_0x3ed554['globalAlpha']=0x1;
this['allowEffect']=!0x1;
_0x3ed554['fillStyle']='#ffffff';

}
},'resetPosition':function(){
this['pos']['y']=this['yLimit'];
this['pos']['x']=this['table']['pos']['x']+this['table']['widthTable']/0x2;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.paddle-player')['requires']('impact.entity','game.entities.as.paddle','game.entities.as.ball','game.entities.buttons.button-pause')['defines'](function(){
EntityPaddlePlayer=EntityPaddle['extend']({
'pointer':null,'isHolding':!0x1,'minX':-0xc8,'maxX':0xa0,'minY':0x14,'currentPos':{
'x':0x0,'y':0x0
},'collision':!0x1,'checkColision':!0x1,'allowEffect':!0x1,'score':0x0,'isPause':!0x1,'spinBall':null,'isHit':!0x1,'isSpin':!0x1,'scaleEffect':0.5,'startDrawEffect':0x0,'subGlobalAlpha':0x0,'posXEffect':0x0,'posYEffect':0x0,'radiusEffect':0xa,'isClick':!0x1,'checkk':!0x0,'anchoredX':0x0,'anchoredY':0x0,'curentResolution':0x0,'init':function(_0x341594,_0x4951dc,_0x2b64f8){
this['parent'](_0x341594,_0x4951dc,_0x2b64f8);
this['anchoredX']=this['anchoredPositionX'];
this['anchoredY']=this['anchoredPositionY'];
this['curentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight'];

},'clicked':function(){
this['isHolding']=!0x0;

},'released':function(){
this['isHolding']=!0x1;
this['pointer']=null;
this['checkk']=!0x0;

},'update':function(){
if(!this['isPause']){
this['parent']();
null==this['pointer']&&(this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0]);
this['setScale'](this['coefficientScale'],this['coefficientScale']);
this['scaleEffect']=0x1;
this['updateCenter']();
if(ig['input']['state']('click')){
this['isClick']=!0x0;
var _0x344ec3=ig['game']['getEntitiesByType'](EntityButtonPause)[0x0];
if(null!=this['pointer']){
if(this['pointer']['pos']['x']>_0x344ec3['pos']['x']&&this['pointer']['pos']['y']<_0x344ec3['pos']['y']+_0x344ec3['size']['y'])return;
if(this['checkk']){
this['checkk']=!0x1;
return;

}this['anchoredPositionX']=this['pointer']['pos']['x']-0.5*ig['responsive']['width']-this['size']['x']/0x2;
this['anchoredPositionY']=this['pointer']['pos']['y']-0.5*ig['responsive']['height']-this['size']['y']/0x2;
this['anchoredX']=this['anchoredPositionX'];
this['anchoredY']=this['anchoredPositionY'];

}
}this['spinToBall']();
this['checkLimit']();

}
},'checkLimit':function(){
this['anchoredPositionY']<this['minY']&&(this['anchoredPositionY']=this['minY']);

},'check':function(){
!0x1!=this['ball']['turn']&&this['collisionArea']()&&(ig['soundHandler']['sfxPlayer']['play']('touchPaddle'),this['forceOfPlayerToBall'](),this['ball']['turn']=!0x1,this['allowEffect']=this['ball']['touchPaddle']=!0x0,this['ball']['isTouch']=!0x1,this['ball']['isTouchToHit']=!0x1,this['ball']['numberTouch']=0x0,this['startDrawEffect']=Date['now'](),this['subGlobalAlpha']=0x0,this['posXEffect']=this['ball']['pos']['x'],this['posYEffect']=this['center']['y'],this['radiusEffect']=0xa);

},'collisionArea':function(){
return Math['sqrt']((this['ball']['center']['x']-this['center']['x'])*(this['ball']['center']['x']-this['center']['x'])+(this['ball']['center']['y']-this['center']['y'])*(this['ball']['center']['y']-this['center']['y']))<this['size']['y']/0x2?(this['checkColision']=!0x1,!0x0):!0x1;

},'draw':function(){
this['parent']();
this['drawEffect']();

},'forceOfPlayerToBall':function(){
var _0x5c7818=this['ball']['vel']['x'],_0x1a038e=this['ball']['vel']['y'],_0x5342f7=0x0,_0x1d4faf=0x0;
null!=this['pointer']&&(_0x5342f7=0x3*(this['pointer']['pos']['x']-this['center']['x']),_0x1d4faf=0x5*(this['pointer']['pos']['y']-this['center']['y']));
this['ball']['vel']['x']=_0x5c7818+_0x5342f7;
this['ball']['vel']['y']=-_0x1a038e+_0x1d4faf;
var _0x5c7818=this['table']['pos']['x']+this['table']['widthTable'],_0x1a038e=this['table']['pos']['x'],_0x5342f7=this['table']['pos']['y']+this['table']['heightTable']/0x2-0x64,_0x1d4faf=0.5,_0x1c6df2=this['ball']['pos']['y']+this['ball']['vel']['y']*_0x1d4faf,_0x444c49=Math['floor'](Math['random']()*(_0x5342f7-(this['table']['pos']['y']+0x64)+0x1))+(this['table']['pos']['y']+0x64);
_0x444c49>_0x5342f7&&(_0x444c49=_0x5342f7);
_0x1c6df2>_0x5342f7&&(this['ball']['vel']['y']-=(_0x1c6df2-_0x444c49)/_0x1d4faf);
this['ball']['pos']['x']+this['ball']['vel']['x']>_0x5c7818?this['ball']['vel']['x']=_0x5c7818-this['ball']['pos']['x']:this['ball']['pos']['x']+this['ball']['vel']['x']<_0x1a038e&&(this['ball']['vel']['x']=_0x1a038e-this['ball']['pos']['x']);
this['isHit']=!0x1;
this['ball']['pos']['y']+this['ball']['vel']['y']*_0x1d4faf<this['table']['pos']['y']+0x28&&(_0x1d4faf=0x1/0x3,this['ball']['vel']['y']=(this['table']['pos']['y']+0x28-this['ball']['pos']['y'])/_0x1d4faf,this['isHit']=!0x0);
this['ball']['deltaRadius']=(this['ball']['maxRadius']-this['ball']['minRadius']+(this['ball']['maxRadius']-this['ball']['radius']))/(_0x1d4faf/ ig['system']['tick']);
this['ball']['timeFly']=_0x1d4faf;

},'spinToBall':function(){
null!=this['pointer']&&(0x0>this['ball']['vel']['y']?(null==this['spinBall']&&0xf<Math['abs'](this['pointer']['pos']['x']-this['center']['x'])&&(this['spinBall']=0x0>this['pointer']['pos']['x']-this['center']['x']?'left':'right'),null!=this['spinBall']&&(this['ball']['vel']['x']='left'==this['spinBall']?this['ball']['vel']['x']-0xa:this['ball']['vel']['x']+0xa,this['isSpin']=!0x0)):(this['spinBall']=null,this['isSpin']=!0x1));

},'drawEffect':function(){
if(!(0x64<Date['now']()-this['startDrawEffect'])){
var _0x184d93=ig['system']['context'];
_0x184d93['globalAlpha']-=this['subGlobalAlpha'];
this['subGlobalAlpha']+=(0x1-this['subGlobalAlpha'])/(0.1/ ig['system']['tick']);
this['radiusEffect']+=0x3;
_0x184d93['beginPath']();
_0x184d93['lineWidth']='1';
_0x184d93['moveTo'](this['posXEffect'],this['posYEffect']-this['radiusEffect']-this['size']['y']/0x2);
_0x184d93['lineTo'](this['posXEffect']-0x5*this['scaleEffect'],this['posYEffect']-this['radiusEffect']-this['size']['y']/0x2-0xf*this['scaleEffect']);
_0x184d93['lineTo'](this['posXEffect']+0x5*this['scaleEffect'],this['posYEffect']-this['radiusEffect']-this['size']['y']/0x2-0xf*this['scaleEffect']);
_0x184d93['moveTo'](this['posXEffect']-this['radiusEffect']-0x5*this['scaleEffect'],this['posYEffect']-this['radiusEffect']-this['size']['y']/0x2+0x5*this['scaleEffect']);
_0x184d93['lineTo'](this['posXEffect']-this['radiusEffect']-0x14*this['scaleEffect'],this['posYEffect']-this['radiusEffect']-this['size']['y']/0x2-0x14*this['scaleEffect']);
_0x184d93['lineTo'](this['posXEffect']-this['radiusEffect']-0x1e*this['scaleEffect'],this['posYEffect']-this['radiusEffect']-this['size']['y']/0x2-0xf*this['scaleEffect']);
_0x184d93['moveTo'](this['posXEffect']+this['radiusEffect']+0x5*this['scaleEffect'],this['posYEffect']-this['radiusEffect']-this['size']['y']/0x2+0x5*this['scaleEffect']);
_0x184d93['lineTo'](this['posXEffect']+this['radiusEffect']+0xa*this['scaleEffect'],this['posYEffect']-this['radiusEffect']-this['size']['y']/0x2-0x14*this['scaleEffect']);
_0x184d93['lineTo'](this['posXEffect']+this['radiusEffect']+0x14*this['scaleEffect'],this['posYEffect']-this['radiusEffect']-this['size']['y']/0x2-0xf*this['scaleEffect']);
_0x184d93['fillStyle']='#000000';
_0x184d93['fill']();
_0x184d93['stroke']();
_0x184d93['globalAlpha']=0x1;
this['allowEffect']=!0x1;
_0x184d93['fillStyle']='#ffffff';

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.shadow')['requires']('impact.entity','game.entities.as.ball','game.entities.as.table','game.entities.as.effect-ball')['defines'](function(){
EntityShadow=ig['Entity']['extend']({
'radius':0xa,'minRadius':0x0,'ball':null,'coefficientParabol':0x0,'sub':0x0,'add':0x0,'highX':0x5,'coefficientScale':0x1f4,'table':null,'init':function(_0x6091c7,_0x33be32,_0x52ea13){
this['parent'](_0x6091c7,_0x33be32,_0x52ea13);
this['coefficientScale']=0x4b0;

},'update':function(){
this['parent']();
null==this['ball']&&(this['ball']=ig['game']['getEntitiesByType'](EntityBall)[0x0]);
null==this['table']&&(this['table']=ig['game']['getEntitiesByType'](EntityTable)[0x0]);
if(null!=this['ball']){
!0x1==this['ball']['isMove']&&!0x1==this['ball']['isInTable']&&(this['highX']=0x5);
if(!0x0==this['ball']['touchPaddle']||!0x1==this['ball']['isMove'])this['coefficientParabol']=0x0;
!0x1==this['ball']['isMove']&&(this['sub']=this['ball']['pos']['y']);

}
},'draw':function(){
this['parent']();
var _0x4fae88=ig['system']['context'];
if(null!=this['table']){
null!=this['ball']&&(this['radius']=0x1/Math['abs'](this['highX'])*this['coefficientScale'],this['radius']>this['ball']['minRadius']&&(this['radius']=this['ball']['minRadius']));
if(null!=this['ball']){
if(0x0==this['coefficientParabol']){
this['coefficientParabol']=this['ball']['timeFly']*this['ball']['vel']['y'];
this['coefficientParabol']=Math['abs'](this['coefficientParabol']);
var _0x24a546=this['highX']*this['coefficientParabol']/(this['highX']-this['coefficientParabol']);
!0x0==this['ball']['turn']?this['add']=-Math['abs'](_0x24a546):!0x1==this['ball']['turn']&&(this['add']=Math['abs'](_0x24a546));
this['sub']=this['ball']['pos']['y']+this['add'];
this['coefficientParabol']+=Math['abs'](this['add']);

}_0x4fae88['beginPath']();
_0x24a546=this['ball']['pos']['y'];
_0x24a546-=this['sub'];
_0x24a546=Math['abs'](_0x24a546);
0x0!=this['coefficientParabol']&&(this['highX']=-(0x1/this['coefficientParabol'])*_0x24a546*_0x24a546+_0x24a546,0x0>=this['highX']&&(this['sub']=this['ball']['pos']['y'],!0x0==this['ball']['isMove']&&(this['ball']['isInTable']&&!this['ball']['touchPaddle']&&ig['game']['spawnEntity'](EntityEffectBall,this['ball']['pos']['x'],this['ball']['pos']['y'],{
'radius':this['ball']['radius'],'timeStart':Date['now'](),'scaleEffect':this['ball']['scaleEffect']
}),this['ball']['isTouch']=!0x0,this['ball']['isTouchToHit']=!0x0,this['ball']['numberTouch']+=0x1,ig['soundHandler']['sfxPlayer']['play']('touchTable'))));
_0x4fae88['lineWidth']=0.1;
_0x4fae88['globalAlpha']=0.3;
_0x4fae88['strokeStyle']='#000000';
_0x4fae88['arc'](this['ball']['pos']['x']+this['highX']+this['ball']['size']['x']/0x2,this['ball']['pos']['y']+0x5,this['radius'],0x0,0x2*Math['PI'],!0x1);
_0x4fae88['fillStyle']='#000000';
_0x4fae88['fill']();
_0x4fae88['stroke']();
_0x4fae88['globalAlpha']=0x1;

}var _0x24a546=this['table']['pos']['x'],_0x50f3c9=this['table']['pos']['y'],_0x28947c=this['table']['widthTable'],_0x59e5c3=this['table']['heightTable'],_0x4eb04e=this['table']['lineWidthRetangle'];
_0x4fae88['beginPath']();
_0x4fae88['rect'](_0x24a546+_0x28947c+_0x4eb04e/0x2,0x0,ig['system']['width'],ig['system']['height']);
_0x4fae88['rect'](0x0,0x0,_0x24a546-_0x4eb04e/0x2,ig['system']['height']);
_0x4fae88['rect'](0x0,0x0,ig['system']['width'],_0x50f3c9-_0x4eb04e/0x2);
_0x4fae88['rect'](0x0,_0x50f3c9+_0x59e5c3+_0x4eb04e/0x2,ig['system']['width'],ig['system']['height']);
_0x4fae88['fillStyle']='#f5ce4c';
_0x4fae88['fill']();
_0x4fae88['closePath']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ball-trail')['requires']('impact.entity','game.entities.as.ball')['defines'](function(){
GameTrailNode=ig['Class']['extend']({
'x':0x0,'y':0x0,'time':0x0,'remainder':0x0,'prev':null,'next':null,'l':0x0,'w':0x1,'dx':0x0,'dy':0x0,'adx':0x0,'ady':0x0,'ndx':0x0,'ndy':0x0,'init':function(_0x3422c9,_0x195b5e,_0xbff5ac,_0x121f8f){
this['x']=_0x3422c9;
this['y']=_0x195b5e;
this['time']=_0xbff5ac;
this['remainder']=_0x121f8f;

},'setNext':function(_0x4d1b83){
this['next']=_0x4d1b83;
_0x4d1b83=this['next']['x']-this['x'];
var _0x3a1cea=this['next']['y']-this['y'],_0x4a03a7=Math['sqrt'](_0x4d1b83*_0x4d1b83+_0x3a1cea*_0x3a1cea);
this['l']=_0x4a03a7;
this['next']['l']=_0x4a03a7;
this['next']['dx']=_0x4d1b83/_0x4a03a7;
this['next']['dy']=_0x3a1cea/_0x4a03a7;
this['next']['ndx']=-this['next']['dy'];
this['next']['ndy']=this['next']['dx'];
this['prev']?(this['adx']=(this['dx']+this['next']['dx'])/0x2,this['ady']=(this['dy']+this['next']['dy'])/0x2,this['ndx']=-this['ady'],this['ndy']=this['adx']):(this['adx']=this['next']['dx'],this['ady']=this['next']['dy'],this['ndx']=-this['ady'],this['ndy']=this['adx'],this['dx']=this['next']['dx'],this['dy']=this['next']['dy']);

},'setPrev':function(_0x5d7b79){
this['prev']=_0x5d7b79;

}
});
EntityBallTrail=ig['Entity']['extend']({
'zIndex':0x7d0,'nodeList':[],'lineList':[],'pollInterval':0.01,'pollMaxDuration':0.15,'maxPollInterval':0.1,'nodeMinDistance':0x10,'chains':[],'enabled':!0x1,'ball':null,'anchoredX':0x0,'anchoredY':0x0,'curentResolution':0x0,'justedResolution':!0x1,'init':function(_0x1f57d6,_0x5d4d04,_0x9612f2){
this['parent'](_0x1f57d6,_0x5d4d04,_0x9612f2);
this['ball']=ig['game']['getEntitiesByType'](EntityBall)[0x0];
this['curentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight'];

},'draw':function(){
var _0x5e8cc6=ig['system']['context'];
_0x5e8cc6['save']();
for(var _0x537a51=0x0;
_0x537a51<this['lineList']['length'];
_0x537a51++)this['drawLineFromNodeList'](this['lineList'][_0x537a51]);
this['justedResolution']=!0x1;
if(ig['responsive']['halfWidth']/ ig['responsive']['halfHeight']!=this['curentResolution']){
if(null!=this['ball']){
this['anchoredX']=this['ball']['pos']['x']-this['nodeList'][this['nodeList']['length']-0x1]['x'];
this['anchoredY']=this['ball']['pos']['y']-this['nodeList'][this['nodeList']['length']-0x1]['y'];
for(_0x537a51=0x0;
_0x537a51<this['nodeList']['length'];
_0x537a51++)this['nodeList'][_0x537a51]['x']=this['anchoredX']+this['nodeList'][_0x537a51]['x'],this['nodeList'][_0x537a51]['y']=this['anchoredY']+this['nodeList'][_0x537a51]['y'];

}this['justedResolution']=!0x0;
this['curentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight'];

}this['drawLineFromNodeList'](this['nodeList']);
_0x5e8cc6['restore']();

},'update':function(){
for(var _0x47b341=ig['system']['clock']['delta'](),_0x6e3730=_0x47b341%this['pollInterval'];
0x0<this['nodeList']['length'];
){
var _0x387585=this['nodeList'][0x0];
if(_0x47b341-_0x6e3730-(_0x387585['time']-_0x387585['remainder'])>=this['pollMaxDuration'])this['nodeList']['splice'](0x0,0x1),0x0<this['nodeList']['length']&&this['nodeList'][0x0]['setPrev'](null);
else break;

}for(var _0x37f88a=0x0;
_0x37f88a<this['lineList']['length'];
){
for(var _0xb60e1c=this['lineList'][_0x37f88a];
0x0<_0xb60e1c['length'];
)if(_0x387585=_0xb60e1c[0x0],_0x47b341-_0x6e3730-(_0x387585['time']-_0x387585['remainder'])>=this['pollMaxDuration'])_0xb60e1c['splice'](0x0,0x1),0x0<_0xb60e1c['length']&&_0xb60e1c[0x0]['setPrev'](null);
else break;
0x0==_0xb60e1c['length']?this['lineList']['splice'](0x0,0x1):_0x37f88a++;

}if(!(0x0<this['nodeList']['length']&&(_0x37f88a=this['nodeList'][this['nodeList']['length']-0x1],_0x47b341-(_0x37f88a['time']-_0x37f88a['remainder'])<this['pollInterval'])))if(null!=this['ball']&&(_0x37f88a=this['ball']['center'],_0x387585=_0x37f88a['x'],_0xb60e1c=_0x37f88a['y'],!this['justedResolution'])){
if(0x0<this['nodeList']['length']){
var _0x37f88a=this['nodeList'][this['nodeList']['length']-0x1],_0x5e48e5=_0x387585-_0x37f88a['x'],_0x37f88a=_0xb60e1c-_0x37f88a['y'];
if(_0x5e48e5*_0x5e48e5+_0x37f88a*_0x37f88a<this['nodeMinDistance'])return;

}_0x47b341=new GameTrailNode(_0x387585,_0xb60e1c,_0x47b341,_0x6e3730);
0x0<this['nodeList']['length']&&(_0x37f88a=this['nodeList'][this['nodeList']['length']-0x1],_0x37f88a['setNext'](_0x47b341),_0x47b341['setPrev'](_0x37f88a));
this['nodeList']['push'](_0x47b341);

}
},'drawLineFromNodeList':function(_0x2d6b48){
if(_0x2d6b48&&!(0x1>=_0x2d6b48['length'])){
var _0x3894e0=ig['system']['context'];
_0x3894e0['save']();
_0x3894e0['lineWidth']=0x2;
_0x3894e0['strokeStyle']='rgba(255,255,255,0.5)';
if(null!=this['ball']){
for(var _0x26f29d=this['ball']['radius'],_0x228a66=0x0;
_0x228a66<_0x2d6b48['length'];
_0x228a66++){
var _0x3affd7=_0x2d6b48[_0x228a66],_0x232422=ig['system']['clock']['delta']()-_0x3affd7['time'],_0x232422=_0x232422/this['pollMaxDuration'];
0x1<_0x232422&&(_0x232422=0x1);
_0x232422=0x1-_0x232422;
_0x3affd7['t']=_0x232422;
_0x3affd7['w']=_0x26f29d*_0x232422;

}_0x3894e0['beginPath']();
_0x3affd7=_0x2d6b48[0x0];
_0x232422=_0x3affd7['x']-_0x3affd7['dx']*_0x3affd7['w'];
_0x3affd7=_0x3affd7['y']-_0x3affd7['dy']*_0x3affd7['w'];
_0x3894e0['moveTo'](_0x232422,_0x3affd7);
for(_0x228a66=0x0;
_0x228a66<_0x2d6b48['length']-0x1;
_0x228a66++)_0x3affd7=_0x2d6b48[_0x228a66],_0x232422=_0x3affd7['x']+_0x3affd7['ndx']*_0x3affd7['w'],_0x3affd7=_0x3affd7['y']+_0x3affd7['ndy']*_0x3affd7['w'],_0x3894e0['lineTo'](_0x232422,_0x3affd7);
_0x3affd7=_0x2d6b48[_0x2d6b48['length']-0x1];
_0x26f29d>_0x3affd7['l']&&(_0x26f29d=_0x3affd7['l']);
_0x232422=_0x3affd7['x']+_0x3affd7['ndx']*_0x3affd7['w']+_0x3affd7['dx']*_0x26f29d;
_0x3affd7=_0x3affd7['y']+_0x3affd7['ndy']*_0x3affd7['w']+_0x3affd7['dy']*_0x26f29d;
_0x3894e0['lineTo'](_0x232422,_0x3affd7);
_0x3affd7=_0x2d6b48[_0x2d6b48['length']-0x1];
_0x232422=_0x3affd7['x']+_0x3affd7['dx']*_0x3affd7['w'];
_0x3affd7=_0x3affd7['y']+_0x3affd7['dy']*_0x3affd7['w'];
_0x3894e0['lineTo'](_0x232422,_0x3affd7);
_0x3affd7=_0x2d6b48[_0x2d6b48['length']-0x1];
_0x232422=_0x3affd7['x']-_0x3affd7['ndx']*_0x3affd7['w']+_0x3affd7['dx']*_0x26f29d;
_0x3affd7=_0x3affd7['y']-_0x3affd7['ndy']*_0x3affd7['w']+_0x3affd7['dy']*_0x26f29d;
_0x3894e0['lineTo'](_0x232422,_0x3affd7);
for(_0x228a66=_0x2d6b48['length']-0x2;
0x0<=_0x228a66;
_0x228a66--)_0x3affd7=_0x2d6b48[_0x228a66],_0x232422=_0x3affd7['x']-_0x3affd7['ndx']*_0x3affd7['w'],_0x3affd7=_0x3affd7['y']-_0x3affd7['ndy']*_0x3affd7['w'],_0x3894e0['lineTo'](_0x232422,_0x3affd7);
_0x3894e0['closePath']();
_0x3894e0['fillStyle']='rgba(255,255,255,0.75)';
_0x3894e0['fill']();
if(null!=this['ball']){
_0x26f29d=this['ball']['radius']-0x5;
for(_0x228a66=0x0;
_0x228a66<_0x2d6b48['length'];
_0x228a66++)_0x3affd7=_0x2d6b48[_0x228a66],_0x232422=ig['system']['clock']['delta']()-_0x3affd7['time'],_0x232422/=this['pollMaxDuration'],0x1<_0x232422&&(_0x232422=0x1),_0x232422-=0x1,_0x3affd7['t']=_0x232422,_0x3affd7['w']=_0x26f29d*_0x232422*_0x232422;
_0x3894e0['beginPath']();
_0x3affd7=_0x2d6b48[0x0];
_0x232422=_0x3affd7['x']-_0x3affd7['dx']*_0x3affd7['w'];
_0x3affd7=_0x3affd7['y']-_0x3affd7['dy']*_0x3affd7['w'];
_0x3894e0['moveTo'](_0x232422,_0x3affd7);
for(_0x228a66=0x0;
_0x228a66<_0x2d6b48['length']-0x1;
_0x228a66++)_0x3affd7=_0x2d6b48[_0x228a66],_0x232422=_0x3affd7['x']+_0x3affd7['ndx']*_0x3affd7['w'],_0x3affd7=_0x3affd7['y']+_0x3affd7['ndy']*_0x3affd7['w'],_0x3894e0['lineTo'](_0x232422,_0x3affd7);
_0x3affd7=_0x2d6b48[_0x2d6b48['length']-0x1];
_0x26f29d>_0x3affd7['l']&&(_0x26f29d=_0x3affd7['l']);
_0x232422=_0x3affd7['x']+_0x3affd7['ndx']*_0x3affd7['w']+_0x3affd7['dx']*_0x26f29d;
_0x3affd7=_0x3affd7['y']+_0x3affd7['ndy']*_0x3affd7['w']+_0x3affd7['dy']*_0x26f29d;
_0x3894e0['lineTo'](_0x232422,_0x3affd7);
_0x3affd7=_0x2d6b48[_0x2d6b48['length']-0x1];
_0x232422=_0x3affd7['x']+0x0*_0x3affd7['dx'];
_0x3affd7=_0x3affd7['y']+0x0*_0x3affd7['dy'];
_0x3894e0['lineTo'](_0x232422,_0x3affd7);
_0x3affd7=_0x2d6b48[_0x2d6b48['length']-0x1];
_0x232422=_0x3affd7['x']-_0x3affd7['ndx']*_0x3affd7['w']+_0x3affd7['dx']*_0x26f29d;
_0x3affd7=_0x3affd7['y']-_0x3affd7['ndy']*_0x3affd7['w']+_0x3affd7['dy']*_0x26f29d;
_0x3894e0['lineTo'](_0x232422,_0x3affd7);
for(_0x228a66=_0x2d6b48['length']-0x2;
0x0<=_0x228a66;
_0x228a66--)_0x3affd7=_0x2d6b48[_0x228a66],_0x232422=_0x3affd7['x']-_0x3affd7['ndx']*_0x3affd7['w'],_0x3affd7=_0x3affd7['y']-_0x3affd7['ndy']*_0x3affd7['w'],_0x3894e0['lineTo'](_0x232422,_0x3affd7);
_0x3894e0['closePath']();
_0x3894e0['fillStyle']='rgb(255,255,255)';
_0x3894e0['fill']();
_0x3894e0['restore']();

}
}
}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-resume')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonResume=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/resume-button.png',0x3c,0x3c),'size':{
'x':0x3c,'y':0x3c
},'init':function(_0x4acb43,_0x338fad,_0x1de458){
this['parent'](_0x4acb43,_0x338fad,_0x1de458);
this['addAnim']('idle',0x1,[0x0]);

},'draw':function(){
this['parent']();

},'clicked':function(){
this['parent'](this['release']['bind'](this));

},'clicking':function(){

},'released':function(){

},'release':function(){
this['isEnabled']&&(ig['input']['actions']={

},ig['soundHandler']['sfxPlayer']['play']('clickButton'),ig['game']['gameController']&&ig['game']['gameController']['hidePausePanel']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.text.paused')['requires']('impact.entity')['defines'](function(){
EntityTextPaused=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/text/paused.png',0xc8,0x3d),'size':{
'x':0xc8,'y':0x3d
},'init':function(_0x1b9600,_0x30c966,_0x1e0dd7){
this['parent'](_0x1b9600,_0x30c966,_0x1e0dd7);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.pause-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.buttons.button-resume','game.entities.buttons.button-home','game.entities.bg.panel','game.entities.ui.icon-sound','game.entities.text','game.entities.ui.slider-knot','game.entities.ui.slider-frame','game.entities.bg.shadow-bg','game.entities.text.paused')['defines'](function(){
EntityPauseController=EntityPopupController['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'currentMode':null,'currentOnPortraitMode':null,'init':function(_0x2aad44,_0x5795b6,_0x3927f6){
this['parent'](_0x2aad44,_0x5795b6,_0x3927f6);
this['spawnEntity'](EntityShadowBg,0x0,0x0,{

});
this['panel']=this['spawnEntity'](EntityPanel,-0x1f4,ig['system']['height']/0x2,{

});
this['soundIcon']=this['spawnEntity'](EntityIconSound,-0x1f4,ig['system']['height']/0x2,{

});
this['homeBtn']=this['spawnEntity'](EntityButtonHome,-0x1f4,ig['system']['height']/0x2,{

});
this['resumeBtn']=this['spawnEntity'](EntityButtonResume,-0x1f4,ig['system']['height']/0x2,{

});
this['title']=this['spawnEntity'](EntityTextPaused,-0x1f4,ig['system']['height']/0x2,{

});
this['soundFrame']=this['spawnEntity'](EntitySliderFrame,-0x1f4,ig['system']['height']/0x2,{

});
this['soundKnot']=this['spawnEntity'](EntitySliderKnot,-0x1f4,ig['system']['height']/0x14,{
'minX':-0x28,'maxX':0x64,'changeCallback':this['changeSound']['bind'](this),'sliderBar':null
});
_0x2aad44=ig['game']['getSoundVolume']();
ig['soundHandler']['sfxPlayer']['volume'](_0x2aad44);
this['soundKnot']['anchoredPositionX']=this['soundKnot']['minX']+(this['soundKnot']['maxX']-this['soundKnot']['minX'])*_0x2aad44;
ig['system']['width']>ig['system']['height']?(this['panel']['setScale'](0x2,0x2),this['soundIcon']['setScale'](0x2,0x2),this['homeBtn']['setScale'](0x2,0x2),this['resumeBtn']['setScale'](0x2,0x2),this['soundFrame']['setScale'](0x2,0x2),this['title']['setScale'](1.1,1.1),this['soundKnot']['setScale'](0x2,0x2),this['panel']['setAnchoredPosition'](0.5*-this['panel']['size']['x']-0x1f4,0.5*-this['panel']['size']['y'],'center-middle'),this['title']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-this['title']['size']['x']/0x2,this['panel']['anchoredPositionY']+0.8*this['title']['size']['y'],'center-middle'),this['homeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0.3*this['panel']['size']['x']-this['homeBtn']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-1.7*this['homeBtn']['size']['y'],'center-middle'),this['resumeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0.7*this['panel']['size']['x']-this['resumeBtn']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-1.7*this['homeBtn']['size']['y'],'center-middle'),this['soundIcon']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+0x5a,(this['title']['anchoredPositionY']+this['title']['size']['y']+this['homeBtn']['anchoredPositionY'])/0x2-this['soundIcon']['size']['y']/0x2,'center-middle'),this['soundFrame']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+this['soundIcon']['size']['x']+0x96,this['soundIcon']['anchoredPositionY']+this['soundIcon']['size']['y']/0x2-0x5,'center-middle'),this['soundKnot']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2+this['soundKnot']['anchoredPositionX'],this['soundFrame']['anchoredPositionY']-this['soundKnot']['size']['y']/0x2+this['soundFrame']['size']['y']/0x2,'center-middle')):(this['panel']['setScale'](1.5,1.5),this['soundIcon']['setScale'](1.5,1.5),this['homeBtn']['setScale'](1.5,1.5),this['resumeBtn']['setScale'](1.5,1.5),this['soundFrame']['setScale'](1.5,1.5),this['title']['setScale'](1.1,1.1),this['soundKnot']['setScale'](0x2,0x2),this['panel']['setAnchoredPosition'](0.5*-this['panel']['size']['x']-0x1f4,0.5*-this['panel']['size']['y'],'center-middle'),this['title']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-this['title']['size']['x']/0x2,this['panel']['anchoredPositionY']+0.8*this['title']['size']['y'],'center-middle'),this['homeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0.3*this['panel']['size']['x']-this['homeBtn']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-1.7*this['homeBtn']['size']['y'],'center-middle'),this['resumeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0.7*this['panel']['size']['x']-this['resumeBtn']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-1.7*this['homeBtn']['size']['y'],'center-middle'),this['soundIcon']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+0x46,(this['title']['anchoredPositionY']+this['title']['size']['y']+this['homeBtn']['anchoredPositionY'])/0x2-this['soundIcon']['size']['y']/0x2,'center-middle'),this['soundFrame']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+this['soundIcon']['size']['x']+0x78,this['soundIcon']['anchoredPositionY']+this['soundIcon']['size']['y']/0x2-0x5,'center-middle'),this['soundKnot']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2+0x64,this['soundFrame']['anchoredPositionY']-this['soundKnot']['size']['y']/0x2+this['soundFrame']['size']['y']/0x2,'center-middle'));
this['soundKnot']['minX']=this['soundFrame']['anchoredPositionX'];
this['soundKnot']['maxX']=this['soundKnot']['minX']+this['soundFrame']['size']['x']-this['soundKnot']['size']['x']/0x2;
_0x2aad44=ig['game']['getSoundVolume']();
this['soundKnot']['anchoredPositionX']=this['soundKnot']['minX']+(this['soundKnot']['maxX']-this['soundKnot']['minX'])*_0x2aad44;
this['soundKnot']['minX']=this['soundFrame']['anchoredPositionX'];
this['soundKnot']['maxX']=this['soundKnot']['minX']+this['soundFrame']['size']['x']-this['soundKnot']['size']['x']/0x2;
this['currentOnPortraitMode']=this['currentMode']='a';

},'changeMusic':function(_0xa79485){
ig['soundHandler']['bgmPlayer']['volume'](_0xa79485);
ig['game']['setMusicVolume'](_0xa79485);

},'changeSound':function(_0x58836b){
ig['soundHandler']['sfxPlayer']['volume'](_0x58836b);
ig['game']['setSoundVolume'](_0x58836b);

},'update':function(){
this['parent']();
if(ig['ua']['mobile'])if(ig['system']['width']>ig['system']['height']&&(null==this['currentMode']||'vertical'==this['currentMode'])){
this['panel']['setScale'](0x2,0x2);
this['soundIcon']['setScale'](0x2,0x2);
this['homeBtn']['setScale'](0x2,0x2);
this['resumeBtn']['setScale'](0x2,0x2);
this['soundFrame']['setScale'](0x2,0x2);
this['title']['setScale'](1.1,1.1);
this['soundKnot']['setScale'](0x2,0x2);
this['panel']['setAnchoredPosition'](0.5*-this['panel']['size']['x'],0.5*-this['panel']['size']['y'],'center-middle');
this['title']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-this['title']['size']['x']/0x2,this['panel']['anchoredPositionY']+0.8*this['title']['size']['y'],'center-middle');
this['homeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0.3*this['panel']['size']['x']-this['homeBtn']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-1.7*this['homeBtn']['size']['y'],'center-middle');
this['resumeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0.7*this['panel']['size']['x']-this['resumeBtn']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-1.7*this['homeBtn']['size']['y'],'center-middle');
this['soundIcon']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+0x5a,(this['title']['anchoredPositionY']+this['title']['size']['y']+this['homeBtn']['anchoredPositionY'])/0x2-this['soundIcon']['size']['y']/0x2,'center-middle');
this['soundFrame']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+this['soundIcon']['size']['x']+0x96,this['soundIcon']['anchoredPositionY']+this['soundIcon']['size']['y']/0x2-0x5,'center-middle');
this['soundKnot']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2+this['soundKnot']['anchoredPositionX'],this['soundFrame']['anchoredPositionY']-this['soundKnot']['size']['y']/0x2+this['soundFrame']['size']['y']/0x2,'center-middle');
this['soundKnot']['minX']=this['soundFrame']['anchoredPositionX'];
this['soundKnot']['maxX']=this['soundKnot']['minX']+this['soundFrame']['size']['x']-this['soundKnot']['size']['x']/0x2;
var _0x3fa118=ig['game']['getSoundVolume']();
this['soundKnot']['anchoredPositionX']=this['soundKnot']['minX']+(this['soundKnot']['maxX']-this['soundKnot']['minX'])*_0x3fa118;
this['currentMode']='horizontal';

}else{
if(ig['system']['width']<ig['system']['height']&&(null==this['currentMode']||'horizontal'==this['currentMode']))this['panel']['setScale'](1.5,1.5),this['soundIcon']['setScale'](1.5,1.5),this['homeBtn']['setScale'](1.5,1.5),this['resumeBtn']['setScale'](1.5,1.5),this['soundFrame']['setScale'](1.5,1.5),this['title']['setScale'](1.1,1.1),this['soundKnot']['setScale'](0x2,0x2),this['panel']['setAnchoredPosition'](0.5*-this['panel']['size']['x'],0.5*-this['panel']['size']['y'],'center-middle'),this['title']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-this['title']['size']['x']/0x2,this['panel']['anchoredPositionY']+0.8*this['title']['size']['y'],'center-middle'),this['homeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0.3*this['panel']['size']['x']-this['homeBtn']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-1.7*this['homeBtn']['size']['y'],'center-middle'),this['resumeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0.7*this['panel']['size']['x']-this['resumeBtn']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-1.7*this['homeBtn']['size']['y'],'center-middle'),this['soundIcon']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+0x46,(this['title']['anchoredPositionY']+this['title']['size']['y']+this['homeBtn']['anchoredPositionY'])/0x2-this['soundIcon']['size']['y']/0x2,'center-middle'),this['soundFrame']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+this['soundIcon']['size']['x']+0x78,this['soundIcon']['anchoredPositionY']+this['soundIcon']['size']['y']/0x2-0x5,'center-middle'),this['soundKnot']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2+0x64,this['soundFrame']['anchoredPositionY']-this['soundKnot']['size']['y']/0x2+this['soundFrame']['size']['y']/0x2,'center-middle'),this['soundKnot']['minX']=this['soundFrame']['anchoredPositionX'],this['soundKnot']['maxX']=this['soundKnot']['minX']+this['soundFrame']['size']['x']-this['soundKnot']['size']['x']/0x2,_0x3fa118=ig['game']['getSoundVolume'](),this['soundKnot']['anchoredPositionX']=this['soundKnot']['minX']+(this['soundKnot']['maxX']-this['soundKnot']['minX'])*_0x3fa118,this['currentMode']='vertical';

}else if(ig['system']['width']>ig['system']['height']&&(null==this['currentOnPortraitMode']||'vertical'==this['currentOnPortraitMode']))this['panel']['setScale'](0x2,0x2),this['soundIcon']['setScale'](0x2,0x2),this['homeBtn']['setScale'](0x2,0x2),this['resumeBtn']['setScale'](0x2,0x2),this['soundFrame']['setScale'](0x2,0x2),this['title']['setScale'](1.1,1.1),this['soundKnot']['setScale'](0x2,0x2),this['panel']['setAnchoredPosition'](0.5*-this['panel']['size']['x'],0.5*-this['panel']['size']['y'],'center-middle'),this['title']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-this['title']['size']['x']/0x2,this['panel']['anchoredPositionY']+0.8*this['title']['size']['y'],'center-middle'),this['homeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0.3*this['panel']['size']['x']-this['homeBtn']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-1.7*this['homeBtn']['size']['y'],'center-middle'),this['resumeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0.7*this['panel']['size']['x']-this['resumeBtn']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-1.7*this['homeBtn']['size']['y'],'center-middle'),this['soundIcon']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+0x5a,(this['title']['anchoredPositionY']+this['title']['size']['y']+this['homeBtn']['anchoredPositionY'])/0x2-this['soundIcon']['size']['y']/0x2,'center-middle'),this['soundFrame']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+this['soundIcon']['size']['x']+0x96,this['soundIcon']['anchoredPositionY']+this['soundIcon']['size']['y']/0x2-0x5,'center-middle'),this['soundKnot']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2+this['soundKnot']['anchoredPositionX'],this['soundFrame']['anchoredPositionY']-this['soundKnot']['size']['y']/0x2+this['soundFrame']['size']['y']/0x2,'center-middle'),this['soundKnot']['minX']=this['soundFrame']['anchoredPositionX'],this['soundKnot']['maxX']=this['soundKnot']['minX']+this['soundFrame']['size']['x']-this['soundKnot']['size']['x']/0x2,_0x3fa118=ig['game']['getSoundVolume'](),this['soundKnot']['anchoredPositionX']=this['soundKnot']['minX']+(this['soundKnot']['maxX']-this['soundKnot']['minX'])*_0x3fa118,this['currentOnPortraitMode']='horizontal';
else if(ig['system']['width']<ig['system']['height']&&(null==this['currentOnPortraitMode']||'horizontal'==this['currentOnPortraitMode']))this['panel']['setScale'](1.5,1.5),this['soundIcon']['setScale'](1.5,1.5),this['homeBtn']['setScale'](1.5,1.5),this['resumeBtn']['setScale'](1.5,1.5),this['soundFrame']['setScale'](1.5,1.5),this['title']['setScale'](1.1,1.1),this['soundKnot']['setScale'](0x2,0x2),this['panel']['setAnchoredPosition'](0.5*-this['panel']['size']['x'],0.5*-this['panel']['size']['y'],'center-middle'),this['title']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-this['title']['size']['x']/0x2,this['panel']['anchoredPositionY']+0.8*this['title']['size']['y'],'center-middle'),this['homeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0.3*this['panel']['size']['x']-this['homeBtn']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-1.7*this['homeBtn']['size']['y'],'center-middle'),this['resumeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0.7*this['panel']['size']['x']-this['resumeBtn']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-1.7*this['homeBtn']['size']['y'],'center-middle'),this['soundIcon']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+0x46,(this['title']['anchoredPositionY']+this['title']['size']['y']+this['homeBtn']['anchoredPositionY'])/0x2-this['soundIcon']['size']['y']/0x2,'center-middle'),this['soundFrame']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-0.5*this['panel']['size']['x']+this['soundIcon']['size']['x']+0x78,this['soundIcon']['anchoredPositionY']+this['soundIcon']['size']['y']/0x2-0x5,'center-middle'),this['soundKnot']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2+0x64,this['soundFrame']['anchoredPositionY']-this['soundKnot']['size']['y']/0x2+this['soundFrame']['size']['y']/0x2,'center-middle'),this['soundKnot']['minX']=this['soundFrame']['anchoredPositionX'],this['soundKnot']['maxX']=this['soundKnot']['minX']+this['soundFrame']['size']['x']-this['soundKnot']['size']['x']/0x2,_0x3fa118=ig['game']['getSoundVolume'](),this['soundKnot']['anchoredPositionX']=this['soundKnot']['minX']+(this['soundKnot']['maxX']-this['soundKnot']['minX'])*_0x3fa118,this['currentOnPortraitMode']='vertical';
this['soundKnot']['minX']=this['soundFrame']['anchoredPositionX'];
this['soundKnot']['maxX']=this['soundKnot']['minX']+this['soundFrame']['size']['x']-this['soundKnot']['size']['x']/0x2;

},'show':function(){
ig['game']['spawnEntity'](EntityMoveTo,0x0,0x0,{
'ent':[this['title'],this['panel'],this['homeBtn'],this['resumeBtn'],this['soundIcon'],this['soundFrame'],this['soundKnot']],'targetX':ig['system']['width']/0x2,'targetY':ig['system']['height']/0x2,'time':0.1,'checkCompleteCallBack':this['checkMoveComplete']['bind'](this),'mode':'horizoltal'
});

},'hide':function(_0x53c235){
this['funcCallBack']=_0x53c235;
this['isMoveComplete']=!0x1;
ig['game']['spawnEntity'](EntityMoveTo,0x0,0x0,{
'ent':[this['title'],this['panel'],this['homeBtn'],this['resumeBtn'],this['soundIcon'],this['soundFrame'],this['soundKnot']],'targetX':1.5*ig['system']['width'],'targetY':0.5*ig['system']['height'],'time':0.1,'checkCompleteCallBack':this['checkMoveComplete']['bind'](this),'mode':'horizoltal'
});

},'checkMoveComplete':function(){
this['currentOnPortraitMode']=this['currentMode']=null;
this['funcCallBack']&&this['funcCallBack']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-replay')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonReplay=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/replay-button.png',0x3c,0x3c),'size':{
'x':0x3c,'y':0x3c
},'init':function(_0x3f2680,_0x44a57d,_0x21afb7){
this['parent'](_0x3f2680,_0x44a57d,_0x21afb7);
this['addAnim']('idle',0x1,[0x0]);

},'draw':function(){
this['parent']();

},'clicked':function(){
this['parent'](this['release']['bind'](this));

},'clicking':function(){

},'released':function(){

},'release':function(){
ig['input']['actions']={

};
this['isEnabled']&&(ig['soundHandler']['sfxPlayer']['play']('clickButton'),ig['game']['gameController']&&ig['game']['gameController']['replayGame']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.text.you-lost')['requires']('impact.entity')['defines'](function(){
EntityYouLost=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/text/you-lose.png',0xc9,0x2d),'size':{
'x':0xc9,'y':0x2d
},'init':function(_0xcffad8,_0xe62a30,_0x14b908){
this['parent'](_0xcffad8,_0xe62a30,_0x14b908);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.text.you-win')['requires']('impact.entity')['defines'](function(){
EntityYouWin=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/text/you-win.png',0xc8,0x31),'size':{
'x':0xc8,'y':0x31
},'init':function(_0x1c6456,_0x235864,_0x2633ed){
this['parent'](_0x1c6456,_0x235864,_0x2633ed);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.icon-cpu')['requires']('impact.entity')['defines'](function(){
EntityIconCpu=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/paddle-cpu.png',0x33,0x39),'size':new Vector2(0x33,0x39),'init':function(_0xda1b08,_0x51de36,_0x4d1896){
this['parent'](_0xda1b08,_0x51de36,_0x4d1896);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.icon-player')['requires']('impact.entity')['defines'](function(){
EntityIconPlayer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/paddle.png',0x33,0x39),'size':new Vector2(0x33,0x39),'init':function(_0x2c3ca7,_0xa939f3,_0x4d8dcb){
this['parent'](_0x2c3ca7,_0xa939f3,_0x4d8dcb);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.result-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.buttons.button-home','game.entities.text','game.entities.buttons.button-replay','game.entities.bg.shadow-bg','game.entities.text.you-lost','game.entities.text.you-win','game.entities.move.moveTo','game.entities.ui.icon-cpu','game.entities.ui.icon-player')['defines'](function(){
EntityResultController=EntityPopupController['extend']({
'win':!0x1,'title':null,'scCpu':0x0,'scPlayer':0x0,'zIndex':0xc350,'currentMode':null,'mode':'landscape','init':function(_0x4bfa85,_0xe0eec2,_0x3907b4){
this['parent'](_0x4bfa85,_0xe0eec2,_0x3907b4);
ig['game']['resultController']=this;
colorChange='#e8823d';
this['spawnEntity'](EntityShadowBg,0x0,0x0,{

});
this['panel']=this['spawnEntity'](EntityPanel,ig['system']['width']/0x2,-0x258,{

});
this['homeBtn']=this['spawnEntity'](EntityButtonHome,ig['system']['width']/0x2,-0x258,{

});
this['replayBtn']=this['spawnEntity'](EntityButtonReplay,ig['system']['width']/0x2,-0x258,{

});
this['title']=this['win']?this['spawnEntity'](EntityYouWin,ig['system']['width']/0x2,-0x258,{

}):this['spawnEntity'](EntityYouLost,ig['system']['width']/0x2,-0x258,{

});
this['scoreCpu']=this['spawnEntity'](EntityText,ig['system']['width']/0x2,-0x258,{
'fontStyle':'leaguespartan','fontSize':0x96,'text':this['scCpu'],'zIndex':0x9c40,'fontColor':colorChange
});
this['scorePlayer']=this['spawnEntity'](EntityText,ig['system']['width']/0x2,-0x258,{
'fontStyle':'leaguespartan','fontSize':0x96,'text':this['scPlayer'],'zIndex':0x9c40,'fontColor':colorChange
});
this['iconCpu']=this['spawnEntity'](EntityIconCpu,ig['system']['width']/0x2,-0x258,{

});
this['iconPlayer']=this['spawnEntity'](EntityIconPlayer,ig['system']['width']/0x2,-0x258,{

});
this['scCpu']>this['scPlayer']?(this['scoreCpu']['fontSize']=0x78,this['scorePlayer']['fontSize']=0x64,this['iconCpu']['setScale'](1.1,1.1),this['iconPlayer']['setScale'](0.8,0.8)):(this['scorePlayer']['fontSize']=0x78,this['scoreCpu']['fontSize']=0x64,this['iconCpu']['setScale'](0.8,0.8),this['iconPlayer']['setScale'](1.1,1.1));

},'update':function(){
this['parent']();
this['mode']=ig['ua']['mobile']?ig['system']['width']>ig['system']['height']?'mobileLandscape':'mobilePortrait':ig['system']['width']>ig['system']['height']?'desktopLandscape':'desktopPortrait';
this['mode']!=this['currentMode']&&(ig['system']['width']>ig['system']['height']?(this['panel']['setScale'](0x2,0x2),this['homeBtn']['setScale'](0x2,0x2),this['replayBtn']['setScale'](0x2,0x2),this['title']['setScale'](1.6,1.6),this['panel']['setAnchoredPosition'](0.5*-this['panel']['size']['x'],0x3*-this['panel']['size']['y'],'center-middle'),this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2,this['panel']['anchoredPositionY']+0.8*this['title']['size']['y'],'center-middle'),this['homeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0.3*this['panel']['size']['x']-this['homeBtn']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-1.7*this['homeBtn']['size']['y'],'center-middle'),this['replayBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0.7*this['panel']['size']['x']-this['replayBtn']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-1.7*this['replayBtn']['size']['y'],'center-middle'),this['iconCpu']['setAnchoredPosition'](this['homeBtn']['anchoredPositionX']+this['homeBtn']['size']['x']/0x2-this['iconCpu']['size']['x']/0x2,(this['title']['anchoredPositionY']+this['title']['size']['y']+this['homeBtn']['anchoredPositionY'])/0x2-(this['iconCpu']['size']['y']+0x14+this['scoreCpu']['fontSize'])/0x2,'center-middle'),this['iconPlayer']['setAnchoredPosition'](this['replayBtn']['anchoredPositionX']+this['replayBtn']['size']['x']/0x2-this['iconPlayer']['size']['x']/0x2,(this['title']['anchoredPositionY']+this['title']['size']['y']+this['replayBtn']['anchoredPositionY'])/0x2-(this['iconPlayer']['size']['y']+0x14+this['scorePlayer']['fontSize'])/0x2,'center-middle'),this['scoreCpu']['setAnchoredPosition'](this['homeBtn']['anchoredPositionX']+this['homeBtn']['size']['x']/0x2,this['iconCpu']['anchoredPositionY']+this['iconCpu']['size']['y']+this['scoreCpu']['fontSize']/0x2+0x23,'center-middle'),this['scorePlayer']['setAnchoredPosition'](this['replayBtn']['anchoredPositionX']+this['replayBtn']['size']['x']/0x2,this['iconPlayer']['anchoredPositionY']+this['iconPlayer']['size']['y']+this['scorePlayer']['fontSize']/0x2+0x23,'center-middle')):(this['panel']['setScale'](1.5,1.5),this['homeBtn']['setScale'](1.5,1.5),this['replayBtn']['setScale'](1.5,1.5),this['title']['setScale'](1.3,1.3),this['scCpu']>this['scPlayer']?(this['scoreCpu']['fontSize']=0x50,this['scorePlayer']['fontSize']=0x3c,this['iconCpu']['setScale'](0.9,0.9),this['iconPlayer']['setScale'](0.6,0.6)):(this['scorePlayer']['fontSize']=0x50,this['scoreCpu']['fontSize']=0x3c,this['iconCpu']['setScale'](0.6,0.6),this['iconPlayer']['setScale'](0.9,0.9)),this['panel']['setAnchoredPosition'](0.5*-this['panel']['size']['x'],0x3*-this['panel']['size']['y'],'center-middle'),this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2,this['panel']['anchoredPositionY']+0.8*this['title']['size']['y'],'center-middle'),this['homeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0.3*this['panel']['size']['x']-this['homeBtn']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-1.7*this['homeBtn']['size']['y'],'center-middle'),this['replayBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0.7*this['panel']['size']['x']-this['replayBtn']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-1.7*this['replayBtn']['size']['y'],'center-middle'),this['iconCpu']['setAnchoredPosition'](this['homeBtn']['anchoredPositionX']+this['homeBtn']['size']['x']/0x2-this['iconCpu']['size']['x']/0x2,(this['title']['anchoredPositionY']+this['title']['size']['y']+this['homeBtn']['anchoredPositionY'])/0x2-(this['iconCpu']['size']['y']+0x14+this['scoreCpu']['fontSize'])/0x2,'center-middle'),this['iconPlayer']['setAnchoredPosition'](this['replayBtn']['anchoredPositionX']+this['replayBtn']['size']['x']/0x2-this['iconPlayer']['size']['x']/0x2,(this['title']['anchoredPositionY']+this['title']['size']['y']+this['replayBtn']['anchoredPositionY'])/0x2-(this['iconPlayer']['size']['y']+0x14+this['scorePlayer']['fontSize'])/0x2,'center-middle'),this['scoreCpu']['setAnchoredPosition'](this['homeBtn']['anchoredPositionX']+this['homeBtn']['size']['x']/0x2,this['iconCpu']['anchoredPositionY']+this['iconCpu']['size']['y']+this['scoreCpu']['fontSize']/0x2+0x19,'center-middle'),this['scorePlayer']['setAnchoredPosition'](this['replayBtn']['anchoredPositionX']+this['replayBtn']['size']['x']/0x2,this['iconPlayer']['anchoredPositionY']+this['iconPlayer']['size']['y']+this['scorePlayer']['fontSize']/0x2+0x19,'center-middle')),this['currentMode']=this['mode']);

},'show':function(){
ig['game']['spawnEntity'](EntityMoveTo,0x0,0x0,{
'ent':[this['title'],this['panel'],this['homeBtn'],this['replayBtn'],this['scoreCpu'],this['scorePlayer'],this['iconCpu'],this['iconPlayer']],'targetX':ig['system']['width']/0x2,'targetY':ig['system']['height']/0x2,'time':0.1,'checkCompleteCallBack':this['checkMoveComplete']['bind'](this),'mode':'vertical'
});

},'hide':function(_0x2d41f1){
this['funcCallBack']=_0x2d41f1;
this['isMoveComplete']=!0x1;
ig['game']['spawnEntity'](EntityMoveTo,0x0,0x0,{
'ent':[this['title'],this['panel'],this['homeBtn'],this['replayBtn'],this['scoreCpu'],this['scorePlayer'],this['iconCpu'],this['iconPlayer']],'targetX':0.5*ig['system']['width'],'targetY':1.5*ig['system']['height'],'time':0.1,'checkCompleteCallBack':this['checkMoveComplete']['bind'](this),'mode':'vertical'
});

},'checkMoveComplete':function(){
this['funcCallBack']&&this['funcCallBack']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bg.panel-tutorial')['requires']('impact.entity')['defines'](function(){
EntityPanelTutorial=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x146,0x19d),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/background/panel-tutorial.png',0x146,0x19d),'init':function(_0x41522d,_0x115b64,_0x5ab08a){
this['parent'](_0x41522d,_0x115b64,_0x5ab08a);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-next')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonNext=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/next-button.png',0x72,0x1b),'size':{
'x':0x72,'y':0x1b
},'paddlePlayer':null,'init':function(_0x57cdc9,_0x4fe65f,_0x57c77d){
this['parent'](_0x57cdc9,_0x4fe65f,_0x57c77d);
this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){
this['parent'](this['release']['bind'](this));

},'clicking':function(){

},'released':function(){

},'release':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.tutorial-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.bg.panel-tutorial','game.entities.text','game.entities.buttons.button-next')['defines'](function(){
EntityTutorialController=EntityPopupController['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'next':0x1,'init':function(_0x5b701a,_0x2b579d,_0x4d03c6){
this['parent'](_0x5b701a,_0x2b579d,_0x4d03c6);
ig['game']['tutorialController']=this;
colorChange='#e8823d';
this['panelTutorial']=this['spawnEntity'](EntityPanelTutorial,-0x2bc,ig['system']['height']/0x2,{

});
this['howToPlay']=this['spawnEntity'](EntityText,-0x1f4,ig['system']['height']/0x2,{
'fontStyle':'leaguespartan','fontSize':0x28,'text':_STRINGS['Game']['HowToPlay'],'zIndex':0x9c40,'fontColor':colorChange
});
0x1==this['next']?(this['tutorial11']=this['spawnEntity'](EntityText,-0x2bc,ig['system']['width']/0x2,{
'fontStyle':'leaguespartan','fontSize':0x1e,'text':_STRINGS['Game']['Tutorial11'],'zIndex':0x9c40,'fontColor':colorChange
}),this['tutorial12']=this['spawnEntity'](EntityText,-0x2bc,ig['system']['width']/0x2,{
'fontStyle':'leaguespartan','fontSize':0x1e,'text':_STRINGS['Game']['Tutorial12'],'zIndex':0x9c40,'fontColor':colorChange
})):0x2==this['next']?(this['tutorial21']=this['spawnEntity'](EntityText,-0x2bc,ig['system']['width']/0x2,{
'fontStyle':'leaguespartan','fontSize':0x1e,'text':_STRINGS['Game']['Tutorial21'],'zIndex':0x9c40,'fontColor':colorChange
}),this['tutorial22']=this['spawnEntity'](EntityText,-0x2bc,ig['system']['width']/0x2,{
'fontStyle':'leaguespartan','fontSize':0x1e,'text':_STRINGS['Game']['Tutorial22'],'zIndex':0x9c40,'fontColor':colorChange
})):0x3==this['next']&&(this['tutorial31']=this['spawnEntity'](EntityText,-0x2bc,ig['system']['width']/0x2,{
'fontStyle':'leaguespartan','fontSize':0x1e,'text':_STRINGS['Game']['Tutorial31'],'zIndex':0x9c40,'fontColor':colorChange
}),this['tutorial32']=this['spawnEntity'](EntityText,-0x2bc,ig['system']['width']/0x2,{
'fontStyle':'leaguespartan','fontSize':0x1d,'text':_STRINGS['Game']['Tutorial32'],'zIndex':0x9c40,'fontColor':colorChange
}),this['tutorial33']=this['spawnEntity'](EntityText,-0x2bc,ig['system']['width']/0x2,{
'fontStyle':'leaguespartan','fontSize':0x1e,'text':_STRINGS['Game']['Tutorial33'],'zIndex':0x9c40,'fontColor':colorChange
}),this['nextBtn']=this['spawnEntity'](EntityButtonNext,-0x2bc,ig['system']['height']/0x2,{

}),this['nextBtn']['setScale'](1.5,1.5));
this['panelTutorial']['setScale'](1.4,1.4);
_0x5b701a=this['panelTutorial']['size']['x']/0x2;
this['panelTutorial']['setAnchoredPosition'](-_0x5b701a-0x2bc,-this['panelTutorial']['size']['y']/0x2,'center-middle');
this['howToPlay']['setAnchoredPosition'](this['panelTutorial']['anchoredPositionX']+_0x5b701a,this['panelTutorial']['anchoredPositionY']+0x32,'center-middle');
0x1==this['next']?(this['tutorial11']['setAnchoredPosition'](this['panelTutorial']['anchoredPositionX']+_0x5b701a,this['panelTutorial']['anchoredPositionY']+0xfa,'center-middle'),this['tutorial12']['setAnchoredPosition'](this['panelTutorial']['anchoredPositionX']+_0x5b701a,this['panelTutorial']['anchoredPositionY']+0x12c,'center-middle')):0x2==this['next']?(this['tutorial21']['setAnchoredPosition'](this['panelTutorial']['anchoredPositionX']+_0x5b701a,this['panelTutorial']['anchoredPositionY']+0xfa,'center-middle'),this['tutorial22']['setAnchoredPosition'](this['panelTutorial']['anchoredPositionX']+_0x5b701a,this['panelTutorial']['anchoredPositionY']+0x12c,'center-middle')):0x3==this['next']&&(this['tutorial31']['setAnchoredPosition'](this['panelTutorial']['anchoredPositionX']+_0x5b701a,this['panelTutorial']['anchoredPositionY']+0xc8,'center-middle'),this['tutorial32']['setAnchoredPosition'](this['panelTutorial']['anchoredPositionX']+_0x5b701a-0x5,this['panelTutorial']['anchoredPositionY']+0xfa,'center-middle'),this['tutorial33']['setAnchoredPosition'](this['panelTutorial']['anchoredPositionX']+_0x5b701a,this['panelTutorial']['anchoredPositionY']+0x12c,'center-middle'),this['nextBtn']['setAnchoredPosition'](this['panelTutorial']['anchoredPositionX']+_0x5b701a-this['nextBtn']['size']['x']/0x2,this['panelTutorial']['anchoredPositionY']+this['panelTutorial']['size']['y']-this['nextBtn']['size']['y']-0x32,'center-middle'));

},'update':function(){
this['parent']();
ig['input']['state']('click')&&(ig['input']['actions']={

},ig['soundHandler']['sfxPlayer']['play']('clickButton'),ig['game']['gameController']&&ig['game']['gameController']['hideTutorial']());

},'show':function(){
0x1==this['next']?ig['game']['spawnEntity'](EntityMoveTo,0x0,0x0,{
'ent':[this['howToPlay'],this['panelTutorial'],this['tutorial11'],this['tutorial12']],'targetX':ig['system']['width']/0x2,'targetY':ig['system']['height']/0x2,'time':0.1,'checkCompleteCallBack':this['checkMoveComplete']['bind'](this),'mode':'horizoltal'
}):0x2==this['next']?ig['game']['spawnEntity'](EntityMoveTo,0x0,0x0,{
'ent':[this['howToPlay'],this['panelTutorial'],this['tutorial21'],this['tutorial22']],'targetX':ig['system']['width']/0x2,'targetY':ig['system']['height']/0x2,'time':0.1,'checkCompleteCallBack':this['checkMoveComplete']['bind'](this),'mode':'horizoltal'
}):0x3==this['next']&&ig['game']['spawnEntity'](EntityMoveTo,0x0,0x0,{
'ent':[this['nextBtn'],this['panelTutorial'],this['howToPlay'],this['tutorial31'],this['tutorial32'],this['tutorial33']],'targetX':ig['system']['width']/0x2,'targetY':ig['system']['height']/0x2,'time':0.1,'checkCompleteCallBack':this['checkMoveComplete']['bind'](this),'mode':'horizoltal'
});

},'hide':function(_0x41d2f5){
this['funcCallBack']=_0x41d2f5;
this['isMoveComplete']=!0x1;
0x1==this['next']?ig['game']['spawnEntity'](EntityMoveTo,0x0,0x0,{
'ent':[this['nextBtn'],this['panelTutorial'],this['howToPlay'],this['tutorial11'],this['tutorial12']],'targetX':1.5*ig['system']['width'],'targetY':0.5*ig['system']['height'],'time':0.1,'checkCompleteCallBack':this['checkMoveComplete']['bind'](this),'mode':'horizoltal'
}):0x2==this['next']?ig['game']['spawnEntity'](EntityMoveTo,0x0,0x0,{
'ent':[this['nextBtn'],this['panelTutorial'],this['howToPlay'],this['tutorial21'],this['tutorial22']],'targetX':1.5*ig['system']['width'],'targetY':0.5*ig['system']['height'],'time':0.1,'checkCompleteCallBack':this['checkMoveComplete']['bind'](this),'mode':'horizoltal'
}):0x3==this['next']&&ig['game']['spawnEntity'](EntityMoveTo,0x0,0x0,{
'ent':[this['nextBtn'],this['panelTutorial'],this['howToPlay'],this['tutorial31'],this['tutorial32'],this['tutorial33']],'targetX':1.5*ig['system']['width'],'targetY':0.5*ig['system']['height'],'time':0.1,'checkCompleteCallBack':this['checkMoveComplete']['bind'](this),'mode':'horizoltal'
});

},'checkMoveComplete':function(){
this['funcCallBack']&&this['funcCallBack']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.shadow-paddle')['requires']('impact.entity','game.entities.as.paddle-player','game.entities.as.paddle-cpu','game.entities.as.table')['defines'](function(){
EntityShadowPaddle=ig['Entity']['extend']({
'paddlePlayer':null,'paddleCpu':null,'table':null,'init':function(_0x3cda4c,_0x56b99b,_0x51a507){
this['parent'](_0x3cda4c,_0x56b99b,_0x51a507);

},'update':function(){
this['parent']();
null==this['paddlePlayer']&&(this['paddlePlayer']=ig['game']['getEntitiesByType'](EntityPaddlePlayer)[0x0]);
null==this['paddleCpu']&&(this['paddleCpu']=ig['game']['getEntitiesByType'](EntityPaddleCpu)[0x0]);
null==this['table']&&(this['table']=ig['game']['getEntitiesByType'](EntityTable)[0x0]);

},'draw':function(){
this['parent']();
if(!(null==this['paddleCpu']||null==this['paddlePlayer']||null==this['table'])){
var _0x58db4c=ig['system']['context'],_0x183c58=this['table']['pos']['x'],_0x52f009=this['table']['pos']['y'],_0xa77efd=this['table']['widthTable'],_0x56e524=this['table']['heightTable'],_0x4ad01b=this['table']['lineWidthRetangle'];
_0x58db4c['beginPath']();
_0x58db4c['rect'](_0x183c58+_0xa77efd+_0x4ad01b/0x2,0x0,ig['system']['width'],ig['system']['height']);
_0x58db4c['rect'](0x0,0x0,_0x183c58-_0x4ad01b/0x2,ig['system']['height']);
_0x58db4c['rect'](0x0,0x0,ig['system']['width'],_0x52f009-_0x4ad01b/0x2);
_0x58db4c['rect'](0x0,_0x52f009+_0x56e524+_0x4ad01b/0x2,ig['system']['width'],ig['system']['height']);
_0x58db4c['fillStyle']='#f5ce4c';
_0x58db4c['fill']();
_0x58db4c['closePath']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','game.entities.bg.background','game.entities.buttons.button-pause','plugins.io.storage-manager','game.entities.test','game.entities.as.table','game.entities.as.ball','game.entities.as.paddle','game.entities.as.paddle-cpu','game.entities.as.paddle-player','game.entities.as.shadow','game.entities.ball-trail','game.entities.controllers.pause-controller','game.entities.controllers.result-controller','plugins.scale','game.entities.controllers.tutorial-controller','game.entities.as.shadow-paddle')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'pauseBtn':null,'isPause':!0x1,'pausePanel':null,'resultPanel':null,'tutorialPanel':null,'win':!0x0,'sizeOfScore':0x50,'timeNow':0x0,'isResetPosition':!0x1,'timeStartDrawScore':0x0,'textScoreCpu':null,'textScorePlayer':null,'subGlobalAlpha':0x0,'addGlobalAlpha':0.999,'timeShowScore':0x1f4,'timeStartShowResult':0x0,'isShowResult':!0x1,'nextTutorial':0x1,'currentMode':null,'mode':'landscape','init':function(_0x458abc,_0xe41ab,_0x68c42){
this['parent'](_0x458abc,_0xe41ab,_0x68c42);
ig['game']['titleController']=null;
ig['game']['gameController']=this;
ig['game']['tutorialController']=null;
ig['game']['resultController']=null;
ig['game']['spawnEntity'](EntityBackground,0x0,0x0,{

});
this['pauseBtn']=ig['game']['spawnEntity'](EntityButtonPause,ig['system']['width']+0x3c,0xa,{

});
this['table']=ig['game']['spawnEntity'](EntityTable,ig['system']['width']/0x2,0x0,{

});
this['shadow']=ig['game']['spawnEntity'](EntityShadow,0x2bc,0x190,{

});
this['ballTrail']=ig['game']['spawnEntity'](EntityBallTrail,0x258,0x50,{

});
this['ball']=ig['game']['spawnEntity'](EntityBall,ig['system']['width']/0x2,ig['system']['height']/0x2,{

});
this['paddlePlayer']=ig['game']['spawnEntity'](EntityPaddlePlayer,0x258,0x320,{

});
this['paddleCpu']=ig['game']['spawnEntity'](EntityPaddleCpu,0.5*ig['responsive']['width'],0x50,{

});
this['pauseBtn']['setAnchoredPosition'](-0x78,0xa,'top-right');
this['table']['setAnchoredPosition'](-this['table']['widthTable']/0x2,-this['table']['heightTable']/0x2,'center-middle');
this['paddlePlayer']['setAnchoredPosition'](-this['paddlePlayer']['size']['x']/0x2,this['table']['heightTable']/0x2+0x64,'center-middle');
ig['ua']['mobile']||(this['pauseBtn']['setScale'](0.7,0.7),this['pauseBtn']['setAnchoredPosition'](-0x50,0xa,'top-right'));

},'ready':function(){
this['parent']();

},'update':function(){
this['parent']();
!0x1==this['paddlePlayer']['isClick']&&this['paddlePlayer']['setAnchoredPosition'](-this['paddlePlayer']['size']['x']/0x2,this['table']['heightTable']/0x2,'center-middle');
this['mode']=ig['ua']['mobile']?ig['system']['width']>ig['system']['height']?'mobileLandscape':'mobilePortrait':'desktop';
this['mode']!=this['currentMode']&&(ig['ua']['mobile']?(this['paddlePlayer']['setScale'](1.8,1.8),this['paddleCpu']['setScale'](1.8,1.8),ig['system']['width']>ig['system']['height']?this['pauseBtn']['setScale'](1.5,1.5):this['pauseBtn']['setScale'](0x1,0x1)):(this['paddlePlayer']['setScale'](1.8,1.8),this['paddleCpu']['setScale'](1.8,1.8),this['pauseBtn']['setScale'](1.5,1.5)),this['pauseBtn']['setAnchoredPosition'](-this['pauseBtn']['size']['x']-this['pauseBtn']['size']['x']/0x4,this['pauseBtn']['size']['y']/0x4,'top-right'),this['currentMode']=this['mode']);
this['sizeOfScore']=this['table']['widthTable']/0x2;
this['isPause']||(this['score'](),0xa<=this['paddlePlayer']['score']?(this['win']=!0x0,0x0==this['timeStartShowResult']&&(this['timeStartShowResult']=Date['now']()),this['isShowResult']=!0x0,this['ball']['isPause']=!0x0):0xa<=this['paddleCpu']['score']&&(this['win']=!0x1,0x0==this['timeStartShowResult']&&(this['timeStartShowResult']=Date['now']()),this['isShowResult']=!0x0,this['ball']['isPause']=!0x0),!0x0==this['isShowResult']&&0x5dc<Date['now']()-this['timeStartShowResult']&&(this['isShowResult']=!0x1,this['timeStartShowResult']=0x0,this['showResultPanel']()),this['ballTrail']['ball']=!0x1==this['ball']['isMove']?null:this['ball'],ig['input']['state']('click')&&ig['game']['tutorialController']&&(ig['game']['tutorialController']=null));
!0x0==ig['game']['getStartTutorial']()&&this['showTutorial']();

},'draw':function(){
this['parent']();
var _0x40832d=this['table']['pos']['x']+this['table']['widthTable']/0x2,_0x1648d1=this['table']['pos']['y']+0.75*this['table']['heightTable']+(this['sizeOfScore']-this['sizeOfScore']/0x6)/0x2,_0x25122d=this['table']['pos']['y']+0.25*this['table']['heightTable']+(this['sizeOfScore']-this['sizeOfScore']/0x6)/0x2,_0x185924=this['paddleCpu']['score'],_0x1f66e1=this['paddlePlayer']['score'],_0x153f37=ig['system']['context'];
!0x1==this['ball']['isMove']&&(this['timeStartDrawScore']=Date['now'](),this['subGlobalAlpha']=0x0);
Date['now']()-this['timeStartDrawScore']<this['timeShowScore']?(0x0!=this['subGlobalAlpha']?(_0x153f37['globalAlpha']-=this['subGlobalAlpha'],this['addGlobalAlpha']=0.999):_0x153f37['globalAlpha']-=this['addGlobalAlpha'],this['subGlobalAlpha']+=(0x1-this['subGlobalAlpha'])/(this['timeShowScore']/0x3e8/ ig['system']['tick']),this['addGlobalAlpha']-=(0x1-(0x1-this['addGlobalAlpha']))/(0.5/ ig['system']['tick']),_0x153f37['beginPath'](),_0x153f37['textAlign']='center',_0x153f37['VerticalAlignment']='Center',_0x153f37['fillStyle']='#ffeae4',_0x153f37['font']=this['sizeOfScore']+'px\x20leaguespartan',_0x153f37['fillText'](_0x185924,_0x40832d,_0x25122d),_0x153f37['fillStyle']='#ffeae4',_0x153f37['font']=this['sizeOfScore']+'px\x20leaguespartan',_0x153f37['fillText'](_0x1f66e1,_0x40832d,_0x1648d1),_0x153f37['closePath'](),_0x153f37['globalAlpha']=0x1,_0x153f37['textAlign']='left'):(null!=this['textScoreCpu']&&(this['textScoreCpu']['kill'](),this['textScoreCpu']=null),null!=this['textScorePlayer']&&(this['textScorePlayer']['kill'](),this['textScorePlayer']=null));

},'score':function(){
var _0x162338=!0x1,_0x31cac2=!0x1;
this['ball']['turn']?this['ball']['turn']&&(this['ball']['isTouch']&&this['ball']['isInPlayer']&&0x2<=this['ball']['numberTouch']?_0x162338=!0x0:this['ball']['isTouch']&&!this['ball']['isInTable']?_0x31cac2=!0x0:this['ball']['isTouch']=!0x1):this['ball']['isTouch']&&this['ball']['isInCpu']&&0x2<=this['ball']['numberTouch']?_0x31cac2=!0x0:this['ball']['isTouch']&&!this['ball']['isInTable']?_0x162338=!0x0:this['ball']['isTouch']=!0x1;
_0x162338?(this['paddleCpu']['score']++,this['ball']['isTouch']=!0x1,this['ball']['numberTouch']=0x0,this['timeNow']=Date['now'](),this['isResetPosition']=!0x0):_0x31cac2&&(this['paddlePlayer']['score']++,this['ball']['isTouch']=!0x1,this['ball']['numberTouch']=0x0,this['timeNow']=Date['now'](),this['isResetPosition']=!0x0);
!0x0==this['isResetPosition']&&(!0x1==this['ball']['isPause']&&(this['ball']['isPause']=!0x0),this['ball']['isMove']=!0x1,this['paddleCpu']['isPause']=!0x0,this['resetPosition']());

},'resetPosition':function(){
0x5dc<=Date['now']()-this['timeNow']&&(this['ball']['resetPosition'](),this['isResetPosition']=this['ball']['isPause']=!0x1,this['paddleCpu']['resetPosition'](),this['paddleCpu']['isPause']=!0x1);

},'showPausePanel':function(){
this['isPause']=!0x0;
this['pauseBtn']['isEnabled']=!0x1;
this['ball']['isPause']=!0x0;
this['paddleCpu']['isPause']=!0x0;
this['paddlePlayer']['isPause']=!0x0;
this['paddlePlayer']['checkk']=!0x0;
this['pausePanel']=ig['game']['spawnEntity'](EntityPauseController,0x0,0x0,{

});
this['pausePanel']['show']();

},'hidePausePanel':function(){
this['isPause']=!0x1;
this['pauseBtn']['isEnabled']=!0x0;
this['ball']['isPause']=!0x1;
this['paddleCpu']['isPause']=!0x1;
this['paddlePlayer']['isPause']=!0x1;
this['pausePanel']['hide'](this['killPausePanel']['bind'](this));

},'killPausePanel':function(){
null!=this['pausePanel']&&this['pausePanel']['kill']();
this['pausePanel']=null;

},'showResultPanel':function(){
this['isPause']=!0x0;
this['pauseBtn']['isEnabled']=!0x1;
this['shadow']['kill']();
this['ball']['kill']();
this['ballTrail']['kill']();
this['paddleCpu']['kill']();
this['paddlePlayer']['kill']();
this['resultPanel']=ig['game']['spawnEntity'](EntityResultController,0x0,0x0,{
'win':this['win'],'scCpu':this['paddleCpu']['score'],'scPlayer':this['paddlePlayer']['score']
});
this['resultPanel']['show']();

},'returnToTitle':function(){
ig['game']['resultController']?this['resultPanel']['hide'](this['returnToTitleCallBack']['bind'](this)):this['returnToTitleCallBack']();

},'returnToTitleCallBack':function(){
ig['game']['director']['previousLevel']();

},'replayGame':function(){
this['resultPanel']['hide'](this['replayGameCallBack']['bind'](this));

},'replayGameCallBack':function(){
ig['game']['director']['reloadLevel']();

},'showTutorial':function(){
null==this['tutorialPanel']&&(this['isPause']=!0x0,this['pauseBtn']['isEnabled']=!0x1,this['ball']['isPause']=!0x0,this['paddleCpu']['isPause']=!0x0,this['paddlePlayer']['isPause']=!0x0,null==this['tutorialPanel']&&(this['tutorialPanel']=ig['game']['spawnEntity'](EntityTutorialController,0x0,0x0,{
'next':this['nextTutorial']
})),this['tutorialPanel']['show']());

},'hideTutorial':function(){
0x1==this['nextTutorial']?(this['nextTutorial']=0x2,this['tutorialPanel']['kill'](),this['tutorialPanel']=null,this['showTutorial']()):0x2==this['nextTutorial']?(this['nextTutorial']=0x3,this['tutorialPanel']['kill'](),this['tutorialPanel']=null,this['showTutorial']()):0x3==this['nextTutorial']&&(this['isPause']=!0x1,this['pauseBtn']['isEnabled']=!0x0,this['pauseBtn']['isClicked']=!0x1,this['ball']['isPause']=!0x1,this['paddleCpu']['isPause']=!0x1,this['paddlePlayer']['isPause']=!0x1,ig['game']['setStartTutorial'](!0x1),this['tutorialPanel']['hide'](this['killTutorial']['bind'](this)));

},'killTutorial':function(){
null!=this['tutorialPanel']&&this['tutorialPanel']['kill']();
this['tutorialPanel']=null;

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
'name':'MJS-Game','version':'1.0.0','frameworkVersion':'1.0.11','sessionData':{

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
'sound':0x1,'music':0x1,'level':0x1,'score':0x0,'tutorial':!![]
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x32db48=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x32db48,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x32db48);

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

}catch(_0x12cc40){
console['log'](_0x12cc40);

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

}catch(_0x2ad70c){
console['log'](_0x2ad70c);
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

},'showOverlay':function(_0x35ba1d){
for(i=0x0;
i<_0x35ba1d['length'];
i++){
if($('#'+_0x35ba1d[i]))$('#'+_0x35ba1d[i])['show']();
if(document['getElementById'](_0x35ba1d[i]))document['getElementById'](_0x35ba1d[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x136b7c){
for(i=0x0;
i<_0x136b7c['length'];
i++){
if($('#'+_0x136b7c[i]))$('#'+_0x136b7c[i])['hide']();
if(document['getElementById'](_0x136b7c[i]))document['getElementById'](_0x136b7c[i])['style']['visibility']='hidden';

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
for(var _0x24c88b=0x0;
_0x24c88b<this['entities']['length'];
_0x24c88b++){
if(this['entities'][_0x24c88b]['ignorePause']){
this['entities'][_0x24c88b]['update']();

}
}
},'checkWhilePaused':function(){
var _0x4c2a08={

};
for(var _0x7f2a13=0x0;
_0x7f2a13<this['entities']['length'];
_0x7f2a13++){
var _0x37a315=this['entities'][_0x7f2a13];
if(_0x37a315['ignorePause']){
if(_0x37a315['type']==ig['Entity']['TYPE']['NONE']&&_0x37a315['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x37a315['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x3f08f1={

},_0x37ad13=Math['floor'](_0x37a315['pos']['x']/this['cellSize']),_0x195233=Math['floor'](_0x37a315['pos']['y']/this['cellSize']),_0x4630be=Math['floor']((_0x37a315['pos']['x']+_0x37a315['size']['x'])/this['cellSize'])+0x1,_0x316000=Math['floor']((_0x37a315['pos']['y']+_0x37a315['size']['y'])/this['cellSize'])+0x1;
for(var _0x25881e=_0x37ad13;
_0x25881e<_0x4630be;
_0x25881e++){
for(var _0x29a14c=_0x195233;
_0x29a14c<_0x316000;
_0x29a14c++){
if(!_0x4c2a08[_0x25881e]){
_0x4c2a08[_0x25881e]={

};
_0x4c2a08[_0x25881e][_0x29a14c]=[_0x37a315];

}else if(!_0x4c2a08[_0x25881e][_0x29a14c]){
_0x4c2a08[_0x25881e][_0x29a14c]=[_0x37a315];

}else{
var _0x99de36=_0x4c2a08[_0x25881e][_0x29a14c];
for(var _0x92c1d7=0x0;
_0x92c1d7<_0x99de36['length'];
_0x92c1d7++){
if(_0x37a315['touches'](_0x99de36[_0x92c1d7])&&!_0x3f08f1[_0x99de36[_0x92c1d7]['id']]){
_0x3f08f1[_0x99de36[_0x92c1d7]['id']]=!![];
ig['Entity']['checkPair'](_0x37a315,_0x99de36[_0x92c1d7]);

}
}_0x99de36['push'](_0x37a315);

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

},'clearCanvas':function(_0x13400f,_0x1cbb8b,_0x3c0a86){
var _0x584695=_0x13400f['canvas'];
_0x13400f['clearRect'](0x0,0x0,_0x1cbb8b,_0x3c0a86);
_0x584695['style']['display']='none';
_0x584695['offsetHeight'];
_0x584695['style']['display']='inherit';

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
},'debugCL':function(_0x24caff){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x24caff);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x24caff);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x24caff);

}this['debugLine']++;

}console['log'](_0x24caff);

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
},'setSoundVolume':function(_0x1ab90f){
ig['game']['save']('sound',_0x1ab90f);

},'getSoundVolume':function(){
var _0x4e5c02=ig['game']['load']('sound');
if(_0x4e5c02==null)_0x4e5c02=0x1;
return _0x4e5c02;

},'setMusicVolume':function(_0x321098){
ig['game']['save']('music',_0x321098);

},'getMusicVolume':function(){
var _0x30b60c=ig['game']['load']('music');
if(_0x30b60c==null)_0x30b60c=0x1;
return _0x30b60c;

},'setStartTutorial':function(_0x3bd6f1){
ig['game']['save']('tutorial',_0x3bd6f1);

},'getStartTutorial':function(){
var _0x4a67c2=ig['game']['load']('tutorial');
if(_0x4a67c2==null)_0x4a67c2=!![];
return _0x4a67c2;

}
});
ig['domHandler']=null;
ig['domHandler']=new ig['DomHandler']();
ig['domHandler']['forcedDeviceDetection']();
ig['domHandler']['forcedDeviceRotation']();
ig['apiHandler']=new ig['ApiHandler']();
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x3dd4f1=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x3dd4f1,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x3dd4f1,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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

