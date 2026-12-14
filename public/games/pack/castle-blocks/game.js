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
'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','Score':'Score','Time':'Time','ResetConfirm':'Are\x20you\x20sure\x20you\x20want\x20to\x20clear\x20the\x20canvas?'
},'Results':{
'Title':'High\x20score'
},'Header':{
'Gallery':'GALLERY','Settings':'SETTINGS','Confirmation':'CONFIRMATION','Tutorial':'TUTORIAL'
},'Tutorial':{
'Tutorial1':'Build\x20a\x20castle\x20using\x20blocks','Tutorial2':'Apply\x20nice\x20backgrounds\x20to\x20your\x20castle','Tutorial3':'Add\x20people\x20and\x20objects\x20to\x20create\x20your\x20perfect\x20castle'
},'Gallery':{
'DeleteConfirm':'Are\x20you\x20sure\x20you\x20want\x20to\x20delete\x20the\x20picture?'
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
'Enabled':!0x0,'Link':'http://google.com','LinkEnabled':!0x0,'Width':0xa6,'Height':0x3d
}
},'Branding':{
'Splash':{
'Enabled':!0x1
},'Logo':{
'Enabled':!0x1,'Link':'http://google.com','LinkEnabled':!0x0,'Width':0x118,'Height':0x22
}
},'MoreGames':{
'Enabled':!0x0,'Link':'https://example.invalid/game/links/mobile'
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
var _0x337496=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x54db35=_0x337496['MobileAdInGamePreroll'],_0x20ca5b=_0x54db35+_0x337496['MobileAdInGamePreroll2'],_0x337496=_0x20ca5b+_0x337496['MobileAdInGamePreroll3'],_0x10d450=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x10d450);
_0x10d450<=_0x54db35?this['selectedOverlayName']='MobileAdInGamePreroll':_0x10d450<=_0x20ca5b?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x10d450<=_0x337496&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x5dcd70){
var _0x41fe67=_0x5dcd70,_0x5d01eb=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x41fe67+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x41fe67--;
0x0>_0x41fe67&&(clearInterval(_0x5d01eb),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x38a9df=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x27d3b7=_0x38a9df['MobileAdInGameHeader'],_0x5f3160=_0x27d3b7+_0x38a9df['MobileAdInGameHeader2'],_0x38a9df=_0x5f3160+_0x38a9df['MobileAdInGameHeader3'],_0x2a688d=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2a688d);
_0x2a688d<=_0x27d3b7?this['selectedOverlayName']='MobileAdInGameHeader':_0x2a688d<=_0x5f3160?this['selectedOverlayName']='MobileAdInGameHeader2':_0x2a688d<=_0x38a9df&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x4e6535){
var _0x163fd7=setInterval(function(){
_0x4e6535--;
0x0>_0x4e6535&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x163fd7));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x5a1fb7=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x1765db=_0x5a1fb7['MobileAdInGameFooter'],_0x1ad9dd=_0x1765db+_0x5a1fb7['MobileAdInGameFooter2'],_0x5a1fb7=_0x1ad9dd+_0x5a1fb7['MobileAdInGameFooter3'],_0x268539=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x268539);
_0x268539<=_0x1765db?this['selectedOverlayName']='MobileAdInGameFooter':_0x268539<=_0x1ad9dd?this['selectedOverlayName']='MobileAdInGameFooter2':_0x268539<=_0x5a1fb7&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0xdf7533){
var _0x146f7a=setInterval(function(){
_0xdf7533--;
0x0>_0xdf7533&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x146f7a));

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
var _0x14bff4=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x36ba27=_0x14bff4['MobileAdInGameEnd'],_0x400d5d=_0x36ba27+_0x14bff4['MobileAdInGameEnd2'],_0x14bff4=_0x400d5d+_0x14bff4['MobileAdInGameEnd3'],_0x51263a=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x51263a);
_0x51263a<=_0x36ba27?this['selectedOverlayName']='MobileAdInGameEnd':_0x51263a<=_0x400d5d?this['selectedOverlayName']='MobileAdInGameEnd2':_0x51263a<=_0x14bff4&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x449843){
var _0x481210=_0x449843,_0x2eb47f=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x481210+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x481210--;
0x0>_0x481210&&(clearInterval(_0x2eb47f),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x56b4ab,_0x25db29){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x56b4ab['document']?_0x25db29(_0x56b4ab,!0x0):function(_0x434237){
if(!_0x434237['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x25db29(_0x434237);

}:_0x25db29(_0x56b4ab);

}('undefined'!=typeof window?window:this,function(_0x14d36d,_0x494a69){
function _0x56cb10(_0x2b5c5c,_0x3e04d6){
_0x3e04d6=_0x3e04d6||_0x5399e;
var _0x4acef3=_0x3e04d6['createElement']('script');
_0x4acef3['text']=_0x2b5c5c;
_0x3e04d6['head']['appendChild'](_0x4acef3)['parentNode']['removeChild'](_0x4acef3);

}function _0x4ac639(_0x5e44fe){
var _0x43a5c9=!!_0x5e44fe&&'length'in _0x5e44fe&&_0x5e44fe['length'],_0x254794=_0x348acf['type'](_0x5e44fe);
return'function'!==_0x254794&&!_0x348acf['isWindow'](_0x5e44fe)&&('array'===_0x254794||0x0===_0x43a5c9||'number'==typeof _0x43a5c9&&0x0<_0x43a5c9&&_0x43a5c9-0x1 in _0x5e44fe);

}function _0x402e46(_0x8e97dc,_0x1f8950){
return _0x8e97dc['nodeName']&&_0x8e97dc['nodeName']['toLowerCase']()===_0x1f8950['toLowerCase']();

}function _0x186a27(_0x19beb0,_0x5dacd3,_0x32f917){
return _0x348acf['isFunction'](_0x5dacd3)?_0x348acf['grep'](_0x19beb0,function(_0x66de17,_0x22bdb9){
return!!_0x5dacd3['call'](_0x66de17,_0x22bdb9,_0x66de17)!==_0x32f917;

}):_0x5dacd3['nodeType']?_0x348acf['grep'](_0x19beb0,function(_0x3fa5e1){
return _0x3fa5e1===_0x5dacd3!==_0x32f917;

}):'string'!=typeof _0x5dacd3?_0x348acf['grep'](_0x19beb0,function(_0x3bbcae){
return-0x1<_0x3bace3['call'](_0x5dacd3,_0x3bbcae)!==_0x32f917;

}):_0x21c8af['test'](_0x5dacd3)?_0x348acf['filter'](_0x5dacd3,_0x19beb0,_0x32f917):(_0x5dacd3=_0x348acf['filter'](_0x5dacd3,_0x19beb0),_0x348acf['grep'](_0x19beb0,function(_0x3bed5d){
return-0x1<_0x3bace3['call'](_0x5dacd3,_0x3bed5d)!==_0x32f917&&0x1===_0x3bed5d['nodeType'];

}));

}function _0x4c5d89(_0x16c548,_0x357bdb){
for(;
(_0x16c548=_0x16c548[_0x357bdb])&&0x1!==_0x16c548['nodeType'];
);
return _0x16c548;

}function _0xf61c9e(_0x2e8d5e){
return _0x2e8d5e;

}function _0x209afa(_0x1b6dae){
throw _0x1b6dae;

}function _0x1de762(_0x91768d,_0x2d2fa8,_0x1d4c58,_0x1ab351){
var _0x352bd9;
try{
_0x91768d&&_0x348acf['isFunction'](_0x352bd9=_0x91768d['promise'])?_0x352bd9['call'](_0x91768d)['done'](_0x2d2fa8)['fail'](_0x1d4c58):_0x91768d&&_0x348acf['isFunction'](_0x352bd9=_0x91768d['then'])?_0x352bd9['call'](_0x91768d,_0x2d2fa8,_0x1d4c58):_0x2d2fa8['apply'](void 0x0,[_0x91768d]['slice'](_0x1ab351));

}catch(_0xafc813){
_0x1d4c58['apply'](void 0x0,[_0xafc813]);

}
}function _0x3576b1(){
_0x5399e['removeEventListener']('DOMContentLoaded',_0x3576b1);
_0x14d36d['removeEventListener']('load',_0x3576b1);
_0x348acf['ready']();

}function _0x40418e(){
this['expando']=_0x348acf['expando']+_0x40418e['uid']++;

}function _0x30fb8f(_0x53b490,_0x504757,_0x3d080c){
var _0x4a5bc8;
if(void 0x0===_0x3d080c&&0x1===_0x53b490['nodeType'])if(_0x4a5bc8='data-'+_0x504757['replace'](_0x15d934,'-$&')['toLowerCase'](),_0x3d080c=_0x53b490['getAttribute'](_0x4a5bc8),'string'==typeof _0x3d080c){
try{
_0x3d080c='true'===_0x3d080c||'false'!==_0x3d080c&&('null'===_0x3d080c?null:_0x3d080c===+_0x3d080c+''?+_0x3d080c:_0x20fca3['test'](_0x3d080c)?JSON['parse'](_0x3d080c):_0x3d080c);

}catch(_0x5409b5){

}_0x296bef['set'](_0x53b490,_0x504757,_0x3d080c);

}else _0x3d080c=void 0x0;
return _0x3d080c;

}function _0x50b0e3(_0x4327e4,_0x41f66b,_0x3692b1,_0x3a8d26){
var _0x2cd633,_0x44443b=0x1,_0x35499d=0x14,_0x1c53d8=_0x3a8d26?function(){
return _0x3a8d26['cur']();

}:function(){
return _0x348acf['css'](_0x4327e4,_0x41f66b,'');

},_0x3da8fa=_0x1c53d8(),_0x1be9fd=_0x3692b1&&_0x3692b1[0x3]||(_0x348acf['cssNumber'][_0x41f66b]?'':'px'),_0x456de3=(_0x348acf['cssNumber'][_0x41f66b]||'px'!==_0x1be9fd&&+_0x3da8fa)&&_0x1e6c40['exec'](_0x348acf['css'](_0x4327e4,_0x41f66b));
if(_0x456de3&&_0x456de3[0x3]!==_0x1be9fd){
_0x1be9fd=_0x1be9fd||_0x456de3[0x3];
_0x3692b1=_0x3692b1||[];
_0x456de3=+_0x3da8fa||0x1;
do _0x44443b=_0x44443b||'.5',_0x456de3/=_0x44443b,_0x348acf['style'](_0x4327e4,_0x41f66b,_0x456de3+_0x1be9fd);
while(_0x44443b!==(_0x44443b=_0x1c53d8()/_0x3da8fa)&&0x1!==_0x44443b&&--_0x35499d);

}return _0x3692b1&&(_0x456de3=+_0x456de3||+_0x3da8fa||0x0,_0x2cd633=_0x3692b1[0x1]?_0x456de3+(_0x3692b1[0x1]+0x1)*_0x3692b1[0x2]:+_0x3692b1[0x2],_0x3a8d26&&(_0x3a8d26['unit']=_0x1be9fd,_0x3a8d26['start']=_0x456de3,_0x3a8d26['end']=_0x2cd633)),_0x2cd633;

}function _0x1e4b69(_0x330b6b,_0x4c04e2){
for(var _0x440d85,_0x4f0eb2,_0x144ace=[],_0x16c8b8=0x0,_0x501608=_0x330b6b['length'];
_0x16c8b8<_0x501608;
_0x16c8b8++)if(_0x4f0eb2=_0x330b6b[_0x16c8b8],_0x4f0eb2['style'])if(_0x440d85=_0x4f0eb2['style']['display'],_0x4c04e2){
if('none'===_0x440d85&&(_0x144ace[_0x16c8b8]=_0x438f4f['get'](_0x4f0eb2,'display')||null,_0x144ace[_0x16c8b8]||(_0x4f0eb2['style']['display']='')),''===_0x4f0eb2['style']['display']&&_0x2dadff(_0x4f0eb2)){
_0x440d85=_0x144ace;
var _0x16058e=_0x16c8b8,_0x3b50b4,_0x204cc9=void 0x0;
_0x3b50b4=_0x4f0eb2['ownerDocument'];
var _0x12d6f3=_0x4f0eb2['nodeName'];
_0x3b50b4=(_0x4f0eb2=_0x38ddc0[_0x12d6f3])?_0x4f0eb2:(_0x204cc9=_0x3b50b4['body']['appendChild'](_0x3b50b4['createElement'](_0x12d6f3)),_0x4f0eb2=_0x348acf['css'](_0x204cc9,'display'),_0x204cc9['parentNode']['removeChild'](_0x204cc9),'none'===_0x4f0eb2&&(_0x4f0eb2='block'),_0x38ddc0[_0x12d6f3]=_0x4f0eb2,_0x4f0eb2);
_0x440d85[_0x16058e]=_0x3b50b4;

}
}else'none'!==_0x440d85&&(_0x144ace[_0x16c8b8]='none',_0x438f4f['set'](_0x4f0eb2,'display',_0x440d85));
for(_0x16c8b8=0x0;
_0x16c8b8<_0x501608;
_0x16c8b8++)null!=_0x144ace[_0x16c8b8]&&(_0x330b6b[_0x16c8b8]['style']['display']=_0x144ace[_0x16c8b8]);
return _0x330b6b;

}function _0x35a430(_0x5b7e62,_0x3479a7){
var _0x5a9c5c;
return _0x5a9c5c='undefined'!=typeof _0x5b7e62['getElementsByTagName']?_0x5b7e62['getElementsByTagName'](_0x3479a7||'*'):'undefined'!=typeof _0x5b7e62['querySelectorAll']?_0x5b7e62['querySelectorAll'](_0x3479a7||'*'):[],void 0x0===_0x3479a7||_0x3479a7&&_0x402e46(_0x5b7e62,_0x3479a7)?_0x348acf['merge']([_0x5b7e62],_0x5a9c5c):_0x5a9c5c;

}function _0x19604f(_0x465234,_0x48b6a2){
for(var _0x367b21=0x0,_0x29d7d0=_0x465234['length'];
_0x367b21<_0x29d7d0;
_0x367b21++)_0x438f4f['set'](_0x465234[_0x367b21],'globalEval',!_0x48b6a2||_0x438f4f['get'](_0x48b6a2[_0x367b21],'globalEval'));

}function _0x4dd766(_0x32469e,_0x61903f,_0x32f821,_0x54b112,_0x53509a){
for(var _0x5b26c3,_0x522c1b,_0x23976d,_0x430ef0,_0x4b5dd0=_0x61903f['createDocumentFragment'](),_0x300f69=[],_0x485e3a=0x0,_0x29d496=_0x32469e['length'];
_0x485e3a<_0x29d496;
_0x485e3a++)if(_0x5b26c3=_0x32469e[_0x485e3a],_0x5b26c3||0x0===_0x5b26c3)if('object'===_0x348acf['type'](_0x5b26c3))_0x348acf['merge'](_0x300f69,_0x5b26c3['nodeType']?[_0x5b26c3]:_0x5b26c3);
else if(_0x448eb2['test'](_0x5b26c3)){
_0x522c1b=_0x522c1b||_0x4b5dd0['appendChild'](_0x61903f['createElement']('div'));
_0x23976d=(_0x11f49c['exec'](_0x5b26c3)||['',''])[0x1]['toLowerCase']();
_0x23976d=_0x335fe4[_0x23976d]||_0x335fe4['_default'];
_0x522c1b['innerHTML']=_0x23976d[0x1]+_0x348acf['htmlPrefilter'](_0x5b26c3)+_0x23976d[0x2];
for(_0x23976d=_0x23976d[0x0];
_0x23976d--;
)_0x522c1b=_0x522c1b['lastChild'];
_0x348acf['merge'](_0x300f69,_0x522c1b['childNodes']);
_0x522c1b=_0x4b5dd0['firstChild'];
_0x522c1b['textContent']='';

}else _0x300f69['push'](_0x61903f['createTextNode'](_0x5b26c3));
_0x4b5dd0['textContent']='';
for(_0x485e3a=0x0;
_0x5b26c3=_0x300f69[_0x485e3a++];
)if(_0x54b112&&-0x1<_0x348acf['inArray'](_0x5b26c3,_0x54b112))_0x53509a&&_0x53509a['push'](_0x5b26c3);
else if(_0x430ef0=_0x348acf['contains'](_0x5b26c3['ownerDocument'],_0x5b26c3),_0x522c1b=_0x35a430(_0x4b5dd0['appendChild'](_0x5b26c3),'script'),_0x430ef0&&_0x19604f(_0x522c1b),_0x32f821)for(_0x23976d=0x0;
_0x5b26c3=_0x522c1b[_0x23976d++];
)_0x24709b['test'](_0x5b26c3['type']||'')&&_0x32f821['push'](_0x5b26c3);
return _0x4b5dd0;

}function _0x3b870d(){
return!0x0;

}function _0x2ea4e4(){
return!0x1;

}function _0x5f43c9(){
try{
return _0x5399e['activeElement'];

}catch(_0x4c8661){

}
}function _0x5b9c6b(_0x22bb39,_0x5280a9,_0x32303f,_0x57709c,_0x190455,_0x5c1f46){
var _0x26ccc9,_0x5ce1ed;
if('object'==typeof _0x5280a9){
'string'!=typeof _0x32303f&&(_0x57709c=_0x57709c||_0x32303f,_0x32303f=void 0x0);
for(_0x5ce1ed in _0x5280a9)_0x5b9c6b(_0x22bb39,_0x5ce1ed,_0x32303f,_0x57709c,_0x5280a9[_0x5ce1ed],_0x5c1f46);
return _0x22bb39;

}if(null==_0x57709c&&null==_0x190455?(_0x190455=_0x32303f,_0x57709c=_0x32303f=void 0x0):null==_0x190455&&('string'==typeof _0x32303f?(_0x190455=_0x57709c,_0x57709c=void 0x0):(_0x190455=_0x57709c,_0x57709c=_0x32303f,_0x32303f=void 0x0)),!0x1===_0x190455)_0x190455=_0x2ea4e4;
else if(!_0x190455)return _0x22bb39;
return 0x1===_0x5c1f46&&(_0x26ccc9=_0x190455,_0x190455=function(_0x5df40d){
return _0x348acf()['off'](_0x5df40d),_0x26ccc9['apply'](this,arguments);

},_0x190455['guid']=_0x26ccc9['guid']||(_0x26ccc9['guid']=_0x348acf['guid']++)),_0x22bb39['each'](function(){
_0x348acf['event']['add'](this,_0x5280a9,_0x190455,_0x57709c,_0x32303f);

});

}function _0x21df5c(_0x3fe204,_0x2fb75a){
return _0x402e46(_0x3fe204,'table')&&_0x402e46(0xb!==_0x2fb75a['nodeType']?_0x2fb75a:_0x2fb75a['firstChild'],'tr')?_0x348acf('>tbody',_0x3fe204)[0x0]||_0x3fe204:_0x3fe204;

}function _0x5bfb92(_0x36f04f){
return _0x36f04f['type']=(null!==_0x36f04f['getAttribute']('type'))+'/'+_0x36f04f['type'],_0x36f04f;

}function _0x29c6c9(_0x36d742){
var _0x250e89=_0x2d4097['exec'](_0x36d742['type']);
return _0x250e89?_0x36d742['type']=_0x250e89[0x1]:_0x36d742['removeAttribute']('type'),_0x36d742;

}function _0x230fd9(_0x4ad4e6,_0x362964){
var _0x5a9719,_0x5033d9,_0x23dbcf,_0x5d5f25,_0x1db05a,_0x4358a9;
if(0x1===_0x362964['nodeType']){
if(_0x438f4f['hasData'](_0x4ad4e6)&&(_0x5a9719=_0x438f4f['access'](_0x4ad4e6),_0x5033d9=_0x438f4f['set'](_0x362964,_0x5a9719),_0x4358a9=_0x5a9719['events']))for(_0x23dbcf in(delete _0x5033d9['handle'],_0x5033d9['events']={

},_0x4358a9)){
_0x5a9719=0x0;
for(_0x5033d9=_0x4358a9[_0x23dbcf]['length'];
_0x5a9719<_0x5033d9;
_0x5a9719++)_0x348acf['event']['add'](_0x362964,_0x23dbcf,_0x4358a9[_0x23dbcf][_0x5a9719]);

}_0x296bef['hasData'](_0x4ad4e6)&&(_0x5d5f25=_0x296bef['access'](_0x4ad4e6),_0x1db05a=_0x348acf['extend']({

},_0x5d5f25),_0x296bef['set'](_0x362964,_0x1db05a));

}
}function _0x4c6144(_0x7afd10,_0x1b01ad,_0x2cf0b0,_0x451285){
_0x1b01ad=_0x4bc7e9['apply']([],_0x1b01ad);
var _0x24f437,_0x476c42,_0x11e659,_0x8a4e53,_0x44bd11=0x0,_0x5d12ac=_0x7afd10['length'],_0x4284e4=_0x5d12ac-0x1,_0x2cab2c=_0x1b01ad[0x0],_0x2509d8=_0x348acf['isFunction'](_0x2cab2c);
if(_0x2509d8||0x1<_0x5d12ac&&'string'==typeof _0x2cab2c&&!_0x5ac6f7['checkClone']&&_0x5152e1['test'](_0x2cab2c))return _0x7afd10['each'](function(_0x35dbe0){
var _0x3377d6=_0x7afd10['eq'](_0x35dbe0);
_0x2509d8&&(_0x1b01ad[0x0]=_0x2cab2c['call'](this,_0x35dbe0,_0x3377d6['html']()));
_0x4c6144(_0x3377d6,_0x1b01ad,_0x2cf0b0,_0x451285);

});
if(_0x5d12ac&&(_0x24f437=_0x4dd766(_0x1b01ad,_0x7afd10[0x0]['ownerDocument'],!0x1,_0x7afd10,_0x451285),_0x476c42=_0x24f437['firstChild'],0x1===_0x24f437['childNodes']['length']&&(_0x24f437=_0x476c42),_0x476c42||_0x451285)){
_0x476c42=_0x348acf['map'](_0x35a430(_0x24f437,'script'),_0x5bfb92);
for(_0x11e659=_0x476c42['length'];
_0x44bd11<_0x5d12ac;
_0x44bd11++)_0x8a4e53=_0x24f437,_0x44bd11!==_0x4284e4&&(_0x8a4e53=_0x348acf['clone'](_0x8a4e53,!0x0,!0x0),_0x11e659&&_0x348acf['merge'](_0x476c42,_0x35a430(_0x8a4e53,'script'))),_0x2cf0b0['call'](_0x7afd10[_0x44bd11],_0x8a4e53,_0x44bd11);
if(_0x11e659){
_0x24f437=_0x476c42[_0x476c42['length']-0x1]['ownerDocument'];
_0x348acf['map'](_0x476c42,_0x29c6c9);
for(_0x44bd11=0x0;
_0x44bd11<_0x11e659;
_0x44bd11++)_0x8a4e53=_0x476c42[_0x44bd11],_0x24709b['test'](_0x8a4e53['type']||'')&&!_0x438f4f['access'](_0x8a4e53,'globalEval')&&_0x348acf['contains'](_0x24f437,_0x8a4e53)&&(_0x8a4e53['src']?_0x348acf['_evalUrl']&&_0x348acf['_evalUrl'](_0x8a4e53['src']):_0x56cb10(_0x8a4e53['textContent']['replace'](_0x4a853d,''),_0x24f437));

}
}return _0x7afd10;

}function _0x38da4b(_0x36f9f6,_0x1d6d56,_0x317592){
for(var _0x5acd0b=_0x1d6d56?_0x348acf['filter'](_0x1d6d56,_0x36f9f6):_0x36f9f6,_0x486fa6=0x0;
null!=(_0x1d6d56=_0x5acd0b[_0x486fa6]);
_0x486fa6++)_0x317592||0x1!==_0x1d6d56['nodeType']||_0x348acf['cleanData'](_0x35a430(_0x1d6d56)),_0x1d6d56['parentNode']&&(_0x317592&&_0x348acf['contains'](_0x1d6d56['ownerDocument'],_0x1d6d56)&&_0x19604f(_0x35a430(_0x1d6d56,'script')),_0x1d6d56['parentNode']['removeChild'](_0x1d6d56));
return _0x36f9f6;

}function _0x4d6ff0(_0x5aeb91,_0x2834dc,_0x3e59e2){
var _0x17362a,_0x58a8ef,_0x8186f9,_0x27b6de,_0x299093=_0x5aeb91['style'];
return _0x3e59e2=_0x3e59e2||_0x486714(_0x5aeb91),_0x3e59e2&&(_0x27b6de=_0x3e59e2['getPropertyValue'](_0x2834dc)||_0x3e59e2[_0x2834dc],''!==_0x27b6de||_0x348acf['contains'](_0x5aeb91['ownerDocument'],_0x5aeb91)||(_0x27b6de=_0x348acf['style'](_0x5aeb91,_0x2834dc)),!_0x5ac6f7['pixelMarginRight']()&&_0x20f193['test'](_0x27b6de)&&_0x505259['test'](_0x2834dc)&&(_0x17362a=_0x299093['width'],_0x58a8ef=_0x299093['minWidth'],_0x8186f9=_0x299093['maxWidth'],_0x299093['minWidth']=_0x299093['maxWidth']=_0x299093['width']=_0x27b6de,_0x27b6de=_0x3e59e2['width'],_0x299093['width']=_0x17362a,_0x299093['minWidth']=_0x58a8ef,_0x299093['maxWidth']=_0x8186f9)),void 0x0!==_0x27b6de?_0x27b6de+'':_0x27b6de;

}function _0x3f4450(_0x3588c8,_0x565238){
return{
'get':function(){
return _0x3588c8()?void delete this['get']:(this['get']=_0x565238)['apply'](this,arguments);

}
};

}function _0x44859b(_0xcf4753){
var _0x4567f8=_0x348acf['cssProps'][_0xcf4753];
if(!_0x4567f8){
var _0x4567f8=_0x348acf['cssProps'],_0x598574;
_0x4100f5:if(_0x598574=_0xcf4753,!(_0x598574 in _0x519822)){
for(var _0x2dc21e=_0x598574[0x0]['toUpperCase']()+_0x598574['slice'](0x1),_0x654b9d=_0x5d9b94['length'];
_0x654b9d--;
)if(_0x598574=_0x5d9b94[_0x654b9d]+_0x2dc21e,_0x598574 in _0x519822)break _0x4100f5;
_0x598574=void 0x0;

}_0x4567f8=_0x4567f8[_0xcf4753]=_0x598574||_0xcf4753;

}return _0x4567f8;

}function _0x42c92b(_0x587c91,_0x135893,_0x7a3309){
return(_0x587c91=_0x1e6c40['exec'](_0x135893))?Math['max'](0x0,_0x587c91[0x2]-(_0x7a3309||0x0))+(_0x587c91[0x3]||'px'):_0x135893;

}function _0x459edb(_0x64cffb,_0x3b57a3,_0x5d0dbd,_0x59c5f2,_0x2f0240){
var _0x9eb14b=0x0;
for(_0x3b57a3=_0x5d0dbd===(_0x59c5f2?'border':'content')?0x4:'width'===_0x3b57a3?0x1:0x0;
0x4>_0x3b57a3;
_0x3b57a3+=0x2)'margin'===_0x5d0dbd&&(_0x9eb14b+=_0x348acf['css'](_0x64cffb,_0x5d0dbd+_0x2efecb[_0x3b57a3],!0x0,_0x2f0240)),_0x59c5f2?('content'===_0x5d0dbd&&(_0x9eb14b-=_0x348acf['css'](_0x64cffb,'padding'+_0x2efecb[_0x3b57a3],!0x0,_0x2f0240)),'margin'!==_0x5d0dbd&&(_0x9eb14b-=_0x348acf['css'](_0x64cffb,'border'+_0x2efecb[_0x3b57a3]+'Width',!0x0,_0x2f0240))):(_0x9eb14b+=_0x348acf['css'](_0x64cffb,'padding'+_0x2efecb[_0x3b57a3],!0x0,_0x2f0240),'padding'!==_0x5d0dbd&&(_0x9eb14b+=_0x348acf['css'](_0x64cffb,'border'+_0x2efecb[_0x3b57a3]+'Width',!0x0,_0x2f0240)));
return _0x9eb14b;

}function _0x2cd998(_0x3e0c5a,_0x5f2c13,_0x189a11){
var _0x33d8da,_0x35c1f=_0x486714(_0x3e0c5a),_0x83df13=_0x4d6ff0(_0x3e0c5a,_0x5f2c13,_0x35c1f),_0x28d4d3='border-box'===_0x348acf['css'](_0x3e0c5a,'boxSizing',!0x1,_0x35c1f);
return _0x20f193['test'](_0x83df13)?_0x83df13:(_0x33d8da=_0x28d4d3&&(_0x5ac6f7['boxSizingReliable']()||_0x83df13===_0x3e0c5a['style'][_0x5f2c13]),'auto'===_0x83df13&&(_0x83df13=_0x3e0c5a['offset'+_0x5f2c13[0x0]['toUpperCase']()+_0x5f2c13['slice'](0x1)]),_0x83df13=parseFloat(_0x83df13)||0x0,_0x83df13+_0x459edb(_0x3e0c5a,_0x5f2c13,_0x189a11||(_0x28d4d3?'border':'content'),_0x33d8da,_0x35c1f)+'px');

}function _0x317a2b(_0x35d959,_0x38abbc,_0x189234,_0xcbdfb,_0x2c976f){
return new _0x317a2b['prototype']['init'](_0x35d959,_0x38abbc,_0x189234,_0xcbdfb,_0x2c976f);

}function _0xec9cb3(){
_0x555080&&(!0x1===_0x5399e['hidden']&&_0x14d36d['requestAnimationFrame']?_0x14d36d['requestAnimationFrame'](_0xec9cb3):_0x14d36d['setTimeout'](_0xec9cb3,_0x348acf['fx']['interval']),_0x348acf['fx']['tick']());

}function _0x47a9e1(){
return _0x14d36d['setTimeout'](function(){
_0xeaa5bc=void 0x0;

}),_0xeaa5bc=_0x348acf['now']();

}function _0x4d8b9f(_0x5a6514,_0xedec08){
var _0x1b6876,_0x5dc7cd=0x0,_0x4ce22c={
'height':_0x5a6514
};
for(_0xedec08=_0xedec08?0x1:0x0;
0x4>_0x5dc7cd;
_0x5dc7cd+=0x2-_0xedec08)_0x1b6876=_0x2efecb[_0x5dc7cd],_0x4ce22c['margin'+_0x1b6876]=_0x4ce22c['padding'+_0x1b6876]=_0x5a6514;
return _0xedec08&&(_0x4ce22c['opacity']=_0x4ce22c['width']=_0x5a6514),_0x4ce22c;

}function _0x1d54cf(_0x1f1752,_0x4a350c,_0x5c98d3){
for(var _0x448f72,_0x1e0ce8=(_0x550634['tweeners'][_0x4a350c]||[])['concat'](_0x550634['tweeners']['*']),_0x19d545=0x0,_0x5129ef=_0x1e0ce8['length'];
_0x19d545<_0x5129ef;
_0x19d545++)if(_0x448f72=_0x1e0ce8[_0x19d545]['call'](_0x5c98d3,_0x4a350c,_0x1f1752))return _0x448f72;

}function _0x550634(_0x344100,_0x2419e7,_0x585951){
var _0x26372f,_0x2ea646,_0x301334=0x0,_0x34b3d6=_0x550634['prefilters']['length'],_0x5747cb=_0x348acf['Deferred']()['always'](function(){
delete _0x2589cd['elem'];

}),_0x2589cd=function(){
if(_0x2ea646)return!0x1;
for(var _0x50046d=_0xeaa5bc||_0x47a9e1(),_0x50046d=Math['max'](0x0,_0x596b9c['startTime']+_0x596b9c['duration']-_0x50046d),_0x42a3da=0x1-(_0x50046d/_0x596b9c['duration']||0x0),_0x4b1922=0x0,_0x1f3c95=_0x596b9c['tweens']['length'];
_0x4b1922<_0x1f3c95;
_0x4b1922++)_0x596b9c['tweens'][_0x4b1922]['run'](_0x42a3da);
return _0x5747cb['notifyWith'](_0x344100,[_0x596b9c,_0x42a3da,_0x50046d]),0x1>_0x42a3da&&_0x1f3c95?_0x50046d:(_0x1f3c95||_0x5747cb['notifyWith'](_0x344100,[_0x596b9c,0x1,0x0]),_0x5747cb['resolveWith'](_0x344100,[_0x596b9c]),!0x1);

},_0x596b9c=_0x5747cb['promise']({
'elem':_0x344100,'props':_0x348acf['extend']({

},_0x2419e7),'opts':_0x348acf['extend'](!0x0,{
'specialEasing':{

},'easing':_0x348acf['easing']['_default']
},_0x585951),'originalProperties':_0x2419e7,'originalOptions':_0x585951,'startTime':_0xeaa5bc||_0x47a9e1(),'duration':_0x585951['duration'],'tweens':[],'createTween':function(_0x59b649,_0x342b15){
var _0x5c5eef=_0x348acf['Tween'](_0x344100,_0x596b9c['opts'],_0x59b649,_0x342b15,_0x596b9c['opts']['specialEasing'][_0x59b649]||_0x596b9c['opts']['easing']);
return _0x596b9c['tweens']['push'](_0x5c5eef),_0x5c5eef;

},'stop':function(_0x300f22){
var _0x5d656=0x0,_0x4e218a=_0x300f22?_0x596b9c['tweens']['length']:0x0;
if(_0x2ea646)return this;
for(_0x2ea646=!0x0;
_0x5d656<_0x4e218a;
_0x5d656++)_0x596b9c['tweens'][_0x5d656]['run'](0x1);
return _0x300f22?(_0x5747cb['notifyWith'](_0x344100,[_0x596b9c,0x1,0x0]),_0x5747cb['resolveWith'](_0x344100,[_0x596b9c,_0x300f22])):_0x5747cb['rejectWith'](_0x344100,[_0x596b9c,_0x300f22]),this;

}
});
_0x2419e7=_0x596b9c['props'];
_0x585951=_0x596b9c['opts']['specialEasing'];
var _0x47f577,_0x40048c,_0x28aa8e,_0x3e5428;
for(_0x26372f in _0x2419e7)if(_0x47f577=_0x348acf['camelCase'](_0x26372f),_0x40048c=_0x585951[_0x47f577],_0x28aa8e=_0x2419e7[_0x26372f],Array['isArray'](_0x28aa8e)&&(_0x40048c=_0x28aa8e[0x1],_0x28aa8e=_0x2419e7[_0x26372f]=_0x28aa8e[0x0]),_0x26372f!==_0x47f577&&(_0x2419e7[_0x47f577]=_0x28aa8e,delete _0x2419e7[_0x26372f]),_0x3e5428=_0x348acf['cssHooks'][_0x47f577],_0x3e5428&&'expand'in _0x3e5428)for(_0x26372f in(_0x28aa8e=_0x3e5428['expand'](_0x28aa8e),delete _0x2419e7[_0x47f577],_0x28aa8e))_0x26372f in _0x2419e7||(_0x2419e7[_0x26372f]=_0x28aa8e[_0x26372f],_0x585951[_0x26372f]=_0x40048c);
else _0x585951[_0x47f577]=_0x40048c;
for(;
_0x301334<_0x34b3d6;
_0x301334++)if(_0x26372f=_0x550634['prefilters'][_0x301334]['call'](_0x596b9c,_0x344100,_0x2419e7,_0x596b9c['opts']))return _0x348acf['isFunction'](_0x26372f['stop'])&&(_0x348acf['_queueHooks'](_0x596b9c['elem'],_0x596b9c['opts']['queue'])['stop']=_0x348acf['proxy'](_0x26372f['stop'],_0x26372f)),_0x26372f;
return _0x348acf['map'](_0x2419e7,_0x1d54cf,_0x596b9c),_0x348acf['isFunction'](_0x596b9c['opts']['start'])&&_0x596b9c['opts']['start']['call'](_0x344100,_0x596b9c),_0x596b9c['progress'](_0x596b9c['opts']['progress'])['done'](_0x596b9c['opts']['done'],_0x596b9c['opts']['complete'])['fail'](_0x596b9c['opts']['fail'])['always'](_0x596b9c['opts']['always']),_0x348acf['fx']['timer'](_0x348acf['extend'](_0x2589cd,{
'elem':_0x344100,'anim':_0x596b9c,'queue':_0x596b9c['opts']['queue']
})),_0x596b9c;

}function _0x189438(_0x1270c4){
return(_0x1270c4['match'](_0x50626c)||[])['join']('\x20');

}function _0x52364e(_0x2fb8be){
return _0x2fb8be['getAttribute']&&_0x2fb8be['getAttribute']('class')||'';

}function _0x363df2(_0x13a16c,_0x3a69ee,_0x50df39,_0x19d47d){
var _0x223728;
if(Array['isArray'](_0x3a69ee))_0x348acf['each'](_0x3a69ee,function(_0x9c50dc,_0x16f481){
_0x50df39||_0x458c1b['test'](_0x13a16c)?_0x19d47d(_0x13a16c,_0x16f481):_0x363df2(_0x13a16c+'['+('object'==typeof _0x16f481&&null!=_0x16f481?_0x9c50dc:'')+']',_0x16f481,_0x50df39,_0x19d47d);

});
else if(_0x50df39||'object'!==_0x348acf['type'](_0x3a69ee))_0x19d47d(_0x13a16c,_0x3a69ee);
else for(_0x223728 in _0x3a69ee)_0x363df2(_0x13a16c+'['+_0x223728+']',_0x3a69ee[_0x223728],_0x50df39,_0x19d47d);

}function _0xfa21fe(_0x17e7b2){
return function(_0x194035,_0x2c5f2a){
'string'!=typeof _0x194035&&(_0x2c5f2a=_0x194035,_0x194035='*');
var _0x414c3c,_0x5ee0d8=0x0,_0x3c326d=_0x194035['toLowerCase']()['match'](_0x50626c)||[];
if(_0x348acf['isFunction'](_0x2c5f2a))for(;
_0x414c3c=_0x3c326d[_0x5ee0d8++];
)'+'===_0x414c3c[0x0]?(_0x414c3c=_0x414c3c['slice'](0x1)||'*',(_0x17e7b2[_0x414c3c]=_0x17e7b2[_0x414c3c]||[])['unshift'](_0x2c5f2a)):(_0x17e7b2[_0x414c3c]=_0x17e7b2[_0x414c3c]||[])['push'](_0x2c5f2a);

};

}function _0x21ef88(_0x93894b,_0x1d2c5d,_0x53afd4,_0x49f73a){
function _0x101487(_0x237a53){
var _0x447c36;
return _0x1dd9da[_0x237a53]=!0x0,_0x348acf['each'](_0x93894b[_0x237a53]||[],function(_0x5b91f2,_0xd1c017){
var _0x203286=_0xd1c017(_0x1d2c5d,_0x53afd4,_0x49f73a);
return'string'!=typeof _0x203286||_0x267198||_0x1dd9da[_0x203286]?_0x267198?!(_0x447c36=_0x203286):void 0x0:(_0x1d2c5d['dataTypes']['unshift'](_0x203286),_0x101487(_0x203286),!0x1);

}),_0x447c36;

}var _0x1dd9da={

},_0x267198=_0x93894b===_0xe5b5b5;
return _0x101487(_0x1d2c5d['dataTypes'][0x0])||!_0x1dd9da['*']&&_0x101487('*');

}function _0x3ab184(_0xb5f675,_0x3b3c3d){
var _0x1753cf,_0x1b65a5,_0x36bb75=_0x348acf['ajaxSettings']['flatOptions']||{

};
for(_0x1753cf in _0x3b3c3d)void 0x0!==_0x3b3c3d[_0x1753cf]&&((_0x36bb75[_0x1753cf]?_0xb5f675:_0x1b65a5||(_0x1b65a5={

}))[_0x1753cf]=_0x3b3c3d[_0x1753cf]);
return _0x1b65a5&&_0x348acf['extend'](!0x0,_0xb5f675,_0x1b65a5),_0xb5f675;

}var _0x191e88=[],_0x5399e=_0x14d36d['document'],_0x145a67=Object['getPrototypeOf'],_0x598f2e=_0x191e88['slice'],_0x4bc7e9=_0x191e88['concat'],_0x399951=_0x191e88['push'],_0x3bace3=_0x191e88['indexOf'],_0x542bbe={

},_0x32023e=_0x542bbe['toString'],_0x2277c4=_0x542bbe['hasOwnProperty'],_0xacff0e=_0x2277c4['toString'],_0x5381a1=_0xacff0e['call'](Object),_0x5ac6f7={

},_0x348acf=function(_0x5eae3f,_0x5b5580){
return new _0x348acf['fn']['init'](_0x5eae3f,_0x5b5580);

},_0x136e50=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x2d9e97=/^-ms-/,_0x3862a2=/-([a-z])/g,_0x4c4595=function(_0xfc6258,_0x1e0619){
return _0x1e0619['toUpperCase']();

};
_0x348acf['fn']=_0x348acf['prototype']={
'jquery':'3.2.1','constructor':_0x348acf,'length':0x0,'toArray':function(){
return _0x598f2e['call'](this);

},'get':function(_0x29d4ff){
return null==_0x29d4ff?_0x598f2e['call'](this):0x0>_0x29d4ff?this[_0x29d4ff+this['length']]:this[_0x29d4ff];

},'pushStack':function(_0x4901fd){
_0x4901fd=_0x348acf['merge'](this['constructor'](),_0x4901fd);
return _0x4901fd['prevObject']=this,_0x4901fd;

},'each':function(_0x2ad1a8){
return _0x348acf['each'](this,_0x2ad1a8);

},'map':function(_0x34d34c){
return this['pushStack'](_0x348acf['map'](this,function(_0x3f29e9,_0x11a722){
return _0x34d34c['call'](_0x3f29e9,_0x11a722,_0x3f29e9);

}));

},'slice':function(){
return this['pushStack'](_0x598f2e['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x5055eb){
var _0x4f87a2=this['length'];
_0x5055eb=+_0x5055eb+(0x0>_0x5055eb?_0x4f87a2:0x0);
return this['pushStack'](0x0<=_0x5055eb&&_0x5055eb<_0x4f87a2?[this[_0x5055eb]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x399951,'sort':_0x191e88['sort'],'splice':_0x191e88['splice']
};
_0x348acf['extend']=_0x348acf['fn']['extend']=function(){
var _0x27c35a,_0x46c76f,_0x36c14f,_0x72ab3,_0x2efe48,_0x42741b,_0x5a0138=arguments[0x0]||{

},_0x2bb6ba=0x1,_0x5ae327=arguments['length'],_0x562370=!0x1;
'boolean'==typeof _0x5a0138&&(_0x562370=_0x5a0138,_0x5a0138=arguments[_0x2bb6ba]||{

},_0x2bb6ba++);
'object'==typeof _0x5a0138||_0x348acf['isFunction'](_0x5a0138)||(_0x5a0138={

});
for(_0x2bb6ba===_0x5ae327&&(_0x5a0138=this,_0x2bb6ba--);
_0x2bb6ba<_0x5ae327;
_0x2bb6ba++)if(null!=(_0x27c35a=arguments[_0x2bb6ba]))for(_0x46c76f in _0x27c35a)_0x36c14f=_0x5a0138[_0x46c76f],_0x72ab3=_0x27c35a[_0x46c76f],_0x5a0138!==_0x72ab3&&(_0x562370&&_0x72ab3&&(_0x348acf['isPlainObject'](_0x72ab3)||(_0x2efe48=Array['isArray'](_0x72ab3)))?(_0x2efe48?(_0x2efe48=!0x1,_0x42741b=_0x36c14f&&Array['isArray'](_0x36c14f)?_0x36c14f:[]):_0x42741b=_0x36c14f&&_0x348acf['isPlainObject'](_0x36c14f)?_0x36c14f:{

},_0x5a0138[_0x46c76f]=_0x348acf['extend'](_0x562370,_0x42741b,_0x72ab3)):void 0x0!==_0x72ab3&&(_0x5a0138[_0x46c76f]=_0x72ab3));
return _0x5a0138;

};
_0x348acf['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x1eea30){
throw Error(_0x1eea30);

},'noop':function(){

},'isFunction':function(_0x59b19d){
return'function'===_0x348acf['type'](_0x59b19d);

},'isWindow':function(_0x353269){
return null!=_0x353269&&_0x353269===_0x353269['window'];

},'isNumeric':function(_0x5ab8a3){
var _0x31364f=_0x348acf['type'](_0x5ab8a3);
return('number'===_0x31364f||'string'===_0x31364f)&&!isNaN(_0x5ab8a3-parseFloat(_0x5ab8a3));

},'isPlainObject':function(_0x44b70b){
var _0x4352b5,_0x1461bd;
return!(!_0x44b70b||'[object\x20Object]'!==_0x32023e['call'](_0x44b70b))&&(!(_0x4352b5=_0x145a67(_0x44b70b))||(_0x1461bd=_0x2277c4['call'](_0x4352b5,'constructor')&&_0x4352b5['constructor'],'function'==typeof _0x1461bd&&_0xacff0e['call'](_0x1461bd)===_0x5381a1));

},'isEmptyObject':function(_0x934fd2){
for(var _0x28e6a4 in _0x934fd2)return!0x1;
return!0x0;

},'type':function(_0x4629bc){
return null==_0x4629bc?_0x4629bc+'':'object'==typeof _0x4629bc||'function'==typeof _0x4629bc?_0x542bbe[_0x32023e['call'](_0x4629bc)]||'object':typeof _0x4629bc;

},'globalEval':function(_0x1fa093){
_0x56cb10(_0x1fa093);

},'camelCase':function(_0x4bf719){
return _0x4bf719['replace'](_0x2d9e97,'ms-')['replace'](_0x3862a2,_0x4c4595);

},'each':function(_0x419eb0,_0x540e3e){
var _0x4cef46,_0x43797f=0x0;
if(_0x4ac639(_0x419eb0))for(_0x4cef46=_0x419eb0['length'];
_0x43797f<_0x4cef46&&!0x1!==_0x540e3e['call'](_0x419eb0[_0x43797f],_0x43797f,_0x419eb0[_0x43797f]);
_0x43797f++);
else for(_0x43797f in _0x419eb0)if(!0x1===_0x540e3e['call'](_0x419eb0[_0x43797f],_0x43797f,_0x419eb0[_0x43797f]))break;
return _0x419eb0;

},'trim':function(_0xe47505){
return null==_0xe47505?'':(_0xe47505+'')['replace'](_0x136e50,'');

},'makeArray':function(_0x216407,_0x25a809){
var _0x586d9a=_0x25a809||[];
return null!=_0x216407&&(_0x4ac639(Object(_0x216407))?_0x348acf['merge'](_0x586d9a,'string'==typeof _0x216407?[_0x216407]:_0x216407):_0x399951['call'](_0x586d9a,_0x216407)),_0x586d9a;

},'inArray':function(_0x5377c1,_0x46d3de,_0x6b2cd0){
return null==_0x46d3de?-0x1:_0x3bace3['call'](_0x46d3de,_0x5377c1,_0x6b2cd0);

},'merge':function(_0x3c79b6,_0x398adc){
for(var _0x2ca77d=+_0x398adc['length'],_0x26a38c=0x0,_0x34751f=_0x3c79b6['length'];
_0x26a38c<_0x2ca77d;
_0x26a38c++)_0x3c79b6[_0x34751f++]=_0x398adc[_0x26a38c];
return _0x3c79b6['length']=_0x34751f,_0x3c79b6;

},'grep':function(_0x2a32e2,_0x24394f,_0x284e39){
for(var _0x30faf1=[],_0x3080c2=0x0,_0x1b974c=_0x2a32e2['length'],_0x539643=!_0x284e39;
_0x3080c2<_0x1b974c;
_0x3080c2++)_0x284e39=!_0x24394f(_0x2a32e2[_0x3080c2],_0x3080c2),_0x284e39!==_0x539643&&_0x30faf1['push'](_0x2a32e2[_0x3080c2]);
return _0x30faf1;

},'map':function(_0x515eb3,_0x424330,_0x46be54){
var _0x10cef3,_0x517008,_0x210f30=0x0,_0x5724b0=[];
if(_0x4ac639(_0x515eb3))for(_0x10cef3=_0x515eb3['length'];
_0x210f30<_0x10cef3;
_0x210f30++)_0x517008=_0x424330(_0x515eb3[_0x210f30],_0x210f30,_0x46be54),null!=_0x517008&&_0x5724b0['push'](_0x517008);
else for(_0x210f30 in _0x515eb3)_0x517008=_0x424330(_0x515eb3[_0x210f30],_0x210f30,_0x46be54),null!=_0x517008&&_0x5724b0['push'](_0x517008);
return _0x4bc7e9['apply']([],_0x5724b0);

},'guid':0x1,'proxy':function(_0x8d133a,_0x46ade5){
var _0x1735bb,_0x595b8d,_0x4838b3;
if('string'==typeof _0x46ade5&&(_0x1735bb=_0x8d133a[_0x46ade5],_0x46ade5=_0x8d133a,_0x8d133a=_0x1735bb),_0x348acf['isFunction'](_0x8d133a))return _0x595b8d=_0x598f2e['call'](arguments,0x2),_0x4838b3=function(){
return _0x8d133a['apply'](_0x46ade5||this,_0x595b8d['concat'](_0x598f2e['call'](arguments)));

},_0x4838b3['guid']=_0x8d133a['guid']=_0x8d133a['guid']||_0x348acf['guid']++,_0x4838b3;

},'now':Date['now'],'support':_0x5ac6f7
});
'function'==typeof Symbol&&(_0x348acf['fn'][Symbol['iterator']]=_0x191e88[Symbol['iterator']]);
_0x348acf['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x1ad85f,_0x296403){
_0x542bbe['[object\x20'+_0x296403+']']=_0x296403['toLowerCase']();

});
var _0x458d44,_0x16ac9b=_0x14d36d,_0x46f05b=function(_0x4140cb,_0x2f5464,_0x516b1b,_0x4962f0){
var _0x112b3f,_0x46a935,_0x43cd1e,_0x26490a,_0x139204,_0x2462bd=_0x2f5464&&_0x2f5464['ownerDocument'],_0x33c785=_0x2f5464?_0x2f5464['nodeType']:0x9;
if(_0x516b1b=_0x516b1b||[],'string'!=typeof _0x4140cb||!_0x4140cb||0x1!==_0x33c785&&0x9!==_0x33c785&&0xb!==_0x33c785)return _0x516b1b;
if(!_0x4962f0&&((_0x2f5464?_0x2f5464['ownerDocument']||_0x2f5464:_0x2641b4)!==_0x52cc67&&_0x348a29(_0x2f5464),_0x2f5464=_0x2f5464||_0x52cc67,_0x316af0)){
if(0xb!==_0x33c785&&(_0x26490a=_0x4dd987['exec'](_0x4140cb)))if(_0x112b3f=_0x26490a[0x1])if(0x9===_0x33c785){
if(!(_0x46a935=_0x2f5464['getElementById'](_0x112b3f)))return _0x516b1b;
if(_0x46a935['id']===_0x112b3f)return _0x516b1b['push'](_0x46a935),_0x516b1b;

}else{
if(_0x2462bd&&(_0x46a935=_0x2462bd['getElementById'](_0x112b3f))&&_0x542f6e(_0x2f5464,_0x46a935)&&_0x46a935['id']===_0x112b3f)return _0x516b1b['push'](_0x46a935),_0x516b1b;

}else{
if(_0x26490a[0x2])return _0x40c97b['apply'](_0x516b1b,_0x2f5464['getElementsByTagName'](_0x4140cb)),_0x516b1b;
if((_0x112b3f=_0x26490a[0x3])&&_0x4f0fae['getElementsByClassName']&&_0x2f5464['getElementsByClassName'])return _0x40c97b['apply'](_0x516b1b,_0x2f5464['getElementsByClassName'](_0x112b3f)),_0x516b1b;

}if(_0x4f0fae['qsa']&&!_0x12f56a[_0x4140cb+'\x20']&&(!_0x5046f6||!_0x5046f6['test'](_0x4140cb))){
if(0x1!==_0x33c785)_0x2462bd=_0x2f5464,_0x139204=_0x4140cb;
else if('object'!==_0x2f5464['nodeName']['toLowerCase']()){
(_0x43cd1e=_0x2f5464['getAttribute']('id'))?_0x43cd1e=_0x43cd1e['replace'](_0x4aef35,_0x16e795):_0x2f5464['setAttribute']('id',_0x43cd1e=_0x67bc36);
_0x46a935=_0x4af978(_0x4140cb);
for(_0x112b3f=_0x46a935['length'];
_0x112b3f--;
)_0x46a935[_0x112b3f]='#'+_0x43cd1e+'\x20'+_0x32708b(_0x46a935[_0x112b3f]);
_0x139204=_0x46a935['join'](',');
_0x2462bd=_0x4adbce['test'](_0x4140cb)&&_0x3de8fe(_0x2f5464['parentNode'])||_0x2f5464;

}if(_0x139204)try{
return _0x40c97b['apply'](_0x516b1b,_0x2462bd['querySelectorAll'](_0x139204)),_0x516b1b;

}catch(_0x13d92b){

}finally{
_0x43cd1e===_0x67bc36&&_0x2f5464['removeAttribute']('id');

}
}
}return _0x2d6900(_0x4140cb['replace'](_0x5aff7c,'$1'),_0x2f5464,_0x516b1b,_0x4962f0);

},_0x348685=function(){
function _0x4daf53(_0x35158a,_0x1971f1){
return _0x3b9c38['push'](_0x35158a+'\x20')>_0x1d86a7['cacheLength']&&delete _0x4daf53[_0x3b9c38['shift']()],_0x4daf53[_0x35158a+'\x20']=_0x1971f1;

}var _0x3b9c38=[];
return _0x4daf53;

},_0x21c134=function(_0x5a932f){
return _0x5a932f[_0x67bc36]=!0x0,_0x5a932f;

},_0x34eea7=function(_0x6530de){
var _0x5995e2=_0x52cc67['createElement']('fieldset');
try{
return!!_0x6530de(_0x5995e2);

}catch(_0x3d2f3f){
return!0x1;

}finally{
_0x5995e2['parentNode']&&_0x5995e2['parentNode']['removeChild'](_0x5995e2);

}
},_0x27f6ec=function(_0x3175be,_0x2572e0){
for(var _0x2298a6=_0x3175be['split']('|'),_0x4c403f=_0x2298a6['length'];
_0x4c403f--;
)_0x1d86a7['attrHandle'][_0x2298a6[_0x4c403f]]=_0x2572e0;

},_0x18916c=function(_0x307577,_0x300bb2){
var _0x481d99=_0x300bb2&&_0x307577,_0x4e76a1=_0x481d99&&0x1===_0x307577['nodeType']&&0x1===_0x300bb2['nodeType']&&_0x307577['sourceIndex']-_0x300bb2['sourceIndex'];
if(_0x4e76a1)return _0x4e76a1;
if(_0x481d99)for(;
_0x481d99=_0x481d99['nextSibling'];
)if(_0x481d99===_0x300bb2)return-0x1;
return _0x307577?0x1:-0x1;

},_0x392021=function(_0x39c430){
return function(_0x2b2208){
return'input'===_0x2b2208['nodeName']['toLowerCase']()&&_0x2b2208['type']===_0x39c430;

};

},_0xf2704f=function(_0x1dea9a){
return function(_0xd6b2db){
var _0x30f7dd=_0xd6b2db['nodeName']['toLowerCase']();
return('input'===_0x30f7dd||'button'===_0x30f7dd)&&_0xd6b2db['type']===_0x1dea9a;

};

},_0x1cb016=function(_0x3bc33a){
return function(_0x487837){
return'form'in _0x487837?_0x487837['parentNode']&&!0x1===_0x487837['disabled']?'label'in _0x487837?'label'in _0x487837['parentNode']?_0x487837['parentNode']['disabled']===_0x3bc33a:_0x487837['disabled']===_0x3bc33a:_0x487837['isDisabled']===_0x3bc33a||_0x487837['isDisabled']!==!_0x3bc33a&&_0x81c2ea(_0x487837)===_0x3bc33a:_0x487837['disabled']===_0x3bc33a:'label'in _0x487837&&_0x487837['disabled']===_0x3bc33a;

};

},_0x532523=function(_0x1d7381){
return _0x21c134(function(_0x1ab532){
return _0x1ab532=+_0x1ab532,_0x21c134(function(_0x137c2b,_0x2b73fb){
for(var _0x30df06,_0x2c0055=_0x1d7381([],_0x137c2b['length'],_0x1ab532),_0x58acbf=_0x2c0055['length'];
_0x58acbf--;
)_0x137c2b[_0x30df06=_0x2c0055[_0x58acbf]]&&(_0x137c2b[_0x30df06]=!(_0x2b73fb[_0x30df06]=_0x137c2b[_0x30df06]));

});

});

},_0x3de8fe=function(_0x43287f){
return _0x43287f&&'undefined'!=typeof _0x43287f['getElementsByTagName']&&_0x43287f;

},_0x54c55f=function(){

},_0x32708b=function(_0x22c0e0){
for(var _0x10ad4a=0x0,_0x5b7a32=_0x22c0e0['length'],_0x3c1881='';
_0x10ad4a<_0x5b7a32;
_0x10ad4a++)_0x3c1881+=_0x22c0e0[_0x10ad4a]['value'];
return _0x3c1881;

},_0x50b684=function(_0x3753e5,_0x2f3446,_0x2680be){
var _0x33b021=_0x2f3446['dir'],_0x575587=_0x2f3446['next'],_0x7e1fe9=_0x575587||_0x33b021,_0x13ae26=_0x2680be&&'parentNode'===_0x7e1fe9,_0x22f470=_0x3cdf21++;
return _0x2f3446['first']?function(_0x29cbc3,_0x3280a8,_0x364be9){
for(;
_0x29cbc3=_0x29cbc3[_0x33b021];
)if(0x1===_0x29cbc3['nodeType']||_0x13ae26)return _0x3753e5(_0x29cbc3,_0x3280a8,_0x364be9);
return!0x1;

}:function(_0x1c2787,_0x4dcc38,_0xb8b7a){
var _0xa47afc,_0x8fb183,_0x819c6d,_0xff6eed=[_0x576775,_0x22f470];
if(_0xb8b7a)for(;
_0x1c2787=_0x1c2787[_0x33b021];
){
if((0x1===_0x1c2787['nodeType']||_0x13ae26)&&_0x3753e5(_0x1c2787,_0x4dcc38,_0xb8b7a))return!0x0;

}else for(;
_0x1c2787=_0x1c2787[_0x33b021];
)if(0x1===_0x1c2787['nodeType']||_0x13ae26)if(_0x819c6d=_0x1c2787[_0x67bc36]||(_0x1c2787[_0x67bc36]={

}),_0x8fb183=_0x819c6d[_0x1c2787['uniqueID']]||(_0x819c6d[_0x1c2787['uniqueID']]={

}),_0x575587&&_0x575587===_0x1c2787['nodeName']['toLowerCase']())_0x1c2787=_0x1c2787[_0x33b021]||_0x1c2787;
else{
if((_0xa47afc=_0x8fb183[_0x7e1fe9])&&_0xa47afc[0x0]===_0x576775&&_0xa47afc[0x1]===_0x22f470)return _0xff6eed[0x2]=_0xa47afc[0x2];
if(_0x8fb183[_0x7e1fe9]=_0xff6eed,_0xff6eed[0x2]=_0x3753e5(_0x1c2787,_0x4dcc38,_0xb8b7a))return!0x0;

}return!0x1;

};

},_0x35f447=function(_0x4d65e4){
return 0x1<_0x4d65e4['length']?function(_0x2e2687,_0x1cfc6a,_0x5b9bb8){
for(var _0x1bd50f=_0x4d65e4['length'];
_0x1bd50f--;
)if(!_0x4d65e4[_0x1bd50f](_0x2e2687,_0x1cfc6a,_0x5b9bb8))return!0x1;
return!0x0;

}:_0x4d65e4[0x0];

},_0x5f2e1c=function(_0x3f7a9a,_0x4ac7ad,_0x2363e6,_0x437a2b,_0x55321e){
for(var _0x235fc0,_0x2c5908=[],_0x3bd449=0x0,_0x21b322=_0x3f7a9a['length'],_0x28f3c4=null!=_0x4ac7ad;
_0x3bd449<_0x21b322;
_0x3bd449++)(_0x235fc0=_0x3f7a9a[_0x3bd449])&&(_0x2363e6&&!_0x2363e6(_0x235fc0,_0x437a2b,_0x55321e)||(_0x2c5908['push'](_0x235fc0),_0x28f3c4&&_0x4ac7ad['push'](_0x3bd449)));
return _0x2c5908;

},_0x118cd2=function(_0x2c7995,_0x2586fb,_0x597681,_0x4da406,_0x16c63f,_0x29481b){
return _0x4da406&&!_0x4da406[_0x67bc36]&&(_0x4da406=_0x118cd2(_0x4da406)),_0x16c63f&&!_0x16c63f[_0x67bc36]&&(_0x16c63f=_0x118cd2(_0x16c63f,_0x29481b)),_0x21c134(function(_0x3738da,_0x62bf8c,_0x2a3b2b,_0x45cee0){
var _0x7cd32,_0x35b24b,_0x18327d=[],_0x3956ab=[],_0x38ada5=_0x62bf8c['length'],_0x3806dd;
if(!(_0x3806dd=_0x3738da)){
_0x3806dd=_0x2586fb||'*';
for(var _0x3c6a1d=_0x2a3b2b['nodeType']?[_0x2a3b2b]:_0x2a3b2b,_0x3a3fc5=[],_0x5110fa=0x0,_0x4cf83f=_0x3c6a1d['length'];
_0x5110fa<_0x4cf83f;
_0x5110fa++)_0x46f05b(_0x3806dd,_0x3c6a1d[_0x5110fa],_0x3a3fc5);
_0x3806dd=_0x3a3fc5;

}_0x3806dd=!_0x2c7995||!_0x3738da&&_0x2586fb?_0x3806dd:_0x5f2e1c(_0x3806dd,_0x18327d,_0x2c7995,_0x2a3b2b,_0x45cee0);
_0x3c6a1d=_0x597681?_0x16c63f||(_0x3738da?_0x2c7995:_0x38ada5||_0x4da406)?[]:_0x62bf8c:_0x3806dd;
if(_0x597681&&_0x597681(_0x3806dd,_0x3c6a1d,_0x2a3b2b,_0x45cee0),_0x4da406){
_0x7cd32=_0x5f2e1c(_0x3c6a1d,_0x3956ab);
_0x4da406(_0x7cd32,[],_0x2a3b2b,_0x45cee0);
for(_0x2a3b2b=_0x7cd32['length'];
_0x2a3b2b--;
)(_0x35b24b=_0x7cd32[_0x2a3b2b])&&(_0x3c6a1d[_0x3956ab[_0x2a3b2b]]=!(_0x3806dd[_0x3956ab[_0x2a3b2b]]=_0x35b24b));

}if(_0x3738da){
if(_0x16c63f||_0x2c7995){
if(_0x16c63f){
_0x7cd32=[];
for(_0x2a3b2b=_0x3c6a1d['length'];
_0x2a3b2b--;
)(_0x35b24b=_0x3c6a1d[_0x2a3b2b])&&_0x7cd32['push'](_0x3806dd[_0x2a3b2b]=_0x35b24b);
_0x16c63f(null,_0x3c6a1d=[],_0x7cd32,_0x45cee0);

}for(_0x2a3b2b=_0x3c6a1d['length'];
_0x2a3b2b--;
)(_0x35b24b=_0x3c6a1d[_0x2a3b2b])&&-0x1<(_0x7cd32=_0x16c63f?_0x2f3d8c(_0x3738da,_0x35b24b):_0x18327d[_0x2a3b2b])&&(_0x3738da[_0x7cd32]=!(_0x62bf8c[_0x7cd32]=_0x35b24b));

}
}else _0x3c6a1d=_0x5f2e1c(_0x3c6a1d===_0x62bf8c?_0x3c6a1d['splice'](_0x38ada5,_0x3c6a1d['length']):_0x3c6a1d),_0x16c63f?_0x16c63f(null,_0x62bf8c,_0x3c6a1d,_0x45cee0):_0x40c97b['apply'](_0x62bf8c,_0x3c6a1d);

});

},_0x529533=function(_0x5d90db){
var _0x59827f,_0x56b0dd,_0x1ae790,_0x202c1f=_0x5d90db['length'],_0x8582b9=_0x1d86a7['relative'][_0x5d90db[0x0]['type']];
_0x56b0dd=_0x8582b9||_0x1d86a7['relative']['\x20'];
for(var _0x3154f7=_0x8582b9?0x1:0x0,_0x523406=_0x50b684(function(_0x107e6b){
return _0x107e6b===_0x59827f;

},_0x56b0dd,!0x0),_0xc685b3=_0x50b684(function(_0xba2b4a){
return-0x1<_0x2f3d8c(_0x59827f,_0xba2b4a);

},_0x56b0dd,!0x0),_0x37ee64=[function(_0x4e1843,_0x2a39aa,_0x4f0b18){
_0x4e1843=!_0x8582b9&&(_0x4f0b18||_0x2a39aa!==_0x582b07)||((_0x59827f=_0x2a39aa)['nodeType']?_0x523406(_0x4e1843,_0x2a39aa,_0x4f0b18):_0xc685b3(_0x4e1843,_0x2a39aa,_0x4f0b18));
return _0x59827f=null,_0x4e1843;

}];
_0x3154f7<_0x202c1f;
_0x3154f7++)if(_0x56b0dd=_0x1d86a7['relative'][_0x5d90db[_0x3154f7]['type']])_0x37ee64=[_0x50b684(_0x35f447(_0x37ee64),_0x56b0dd)];
else{
if(_0x56b0dd=_0x1d86a7['filter'][_0x5d90db[_0x3154f7]['type']]['apply'](null,_0x5d90db[_0x3154f7]['matches']),_0x56b0dd[_0x67bc36]){
for(_0x1ae790=++_0x3154f7;
_0x1ae790<_0x202c1f&&!_0x1d86a7['relative'][_0x5d90db[_0x1ae790]['type']];
_0x1ae790++);
return _0x118cd2(0x1<_0x3154f7&&_0x35f447(_0x37ee64),0x1<_0x3154f7&&_0x32708b(_0x5d90db['slice'](0x0,_0x3154f7-0x1)['concat']({
'value':'\x20'===_0x5d90db[_0x3154f7-0x2]['type']?'*':''
}))['replace'](_0x5aff7c,'$1'),_0x56b0dd,_0x3154f7<_0x1ae790&&_0x529533(_0x5d90db['slice'](_0x3154f7,_0x1ae790)),_0x1ae790<_0x202c1f&&_0x529533(_0x5d90db=_0x5d90db['slice'](_0x1ae790)),_0x1ae790<_0x202c1f&&_0x32708b(_0x5d90db));

}_0x37ee64['push'](_0x56b0dd);

}return _0x35f447(_0x37ee64);

},_0x412936,_0x4f0fae,_0x1d86a7,_0x2bedbc,_0x497506,_0x4af978,_0x5b8935,_0x2d6900,_0x582b07,_0x22f4c8,_0x5c4285,_0x348a29,_0x52cc67,_0x3a3fc6,_0x316af0,_0x5046f6,_0xecfb72,_0x325c9d,_0x542f6e,_0x67bc36='sizzle'+0x1*new Date(),_0x2641b4=_0x16ac9b['document'],_0x576775=0x0,_0x3cdf21=0x0,_0x45d0c8=_0x348685(),_0x27c382=_0x348685(),_0x12f56a=_0x348685(),_0x1a6676=function(_0x389ddd,_0x1d2f25){
return _0x389ddd===_0x1d2f25&&(_0x5c4285=!0x0),0x0;

},_0x52acba={

}['hasOwnProperty'],_0x2ba20b=[],_0x1152fe=_0x2ba20b['pop'],_0xd27e6f=_0x2ba20b['push'],_0x40c97b=_0x2ba20b['push'],_0x4ebcd3=_0x2ba20b['slice'],_0x2f3d8c=function(_0x1921d2,_0x5489e6){
for(var _0x33c1f6=0x0,_0x47ae73=_0x1921d2['length'];
_0x33c1f6<_0x47ae73;
_0x33c1f6++)if(_0x1921d2[_0x33c1f6]===_0x5489e6)return _0x33c1f6;
return-0x1;

},_0x36c7e5=/[\x20\t\r\n\f]+/g,_0x5aff7c=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x36bc95=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x25aad4=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x473598=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0xfa4fd0=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x145f4b=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x40e4fd={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x4d6477=/^(?:input|select|textarea|button)$/i,_0xfe0ddd=/^h\d$/i,_0x445598=/^[^{
]+\{
\s*\[native \w/,_0x4dd987=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x4adbce=/[+~]/,_0x5f25dd=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x4aecd1=function(_0x3beeba,_0x1c2cc7,_0x1ef14b){
_0x3beeba='0x'+_0x1c2cc7-0x10000;
return _0x3beeba!==_0x3beeba||_0x1ef14b?_0x1c2cc7:0x0>_0x3beeba?String['fromCharCode'](_0x3beeba+0x10000):String['fromCharCode'](_0x3beeba>>0xa|0xd800,0x3ff&_0x3beeba|0xdc00);

},_0x4aef35=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x16e795=function(_0x2eb567,_0x18a39c){
return _0x18a39c?' '===_0x2eb567?'�':_0x2eb567['slice'](0x0,-0x1)+'\x5c'+_0x2eb567['charCodeAt'](_0x2eb567['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x2eb567;

},_0x1c4f89=function(){
_0x348a29();

},_0x81c2ea=_0x50b684(function(_0x12611e){
return!0x0===_0x12611e['disabled']&&('form'in _0x12611e||'label'in _0x12611e);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x40c97b['apply'](_0x2ba20b=_0x4ebcd3['call'](_0x2641b4['childNodes']),_0x2641b4['childNodes']),_0x2ba20b[_0x2641b4['childNodes']['length']]['nodeType'];

}catch(_0x28b8d4){
_0x40c97b={
'apply':_0x2ba20b['length']?function(_0x59aa35,_0x4076e5){
_0xd27e6f['apply'](_0x59aa35,_0x4ebcd3['call'](_0x4076e5));

}:function(_0x38aa10,_0x37316e){
for(var _0x28a051=_0x38aa10['length'],_0x29f203=0x0;
_0x38aa10[_0x28a051++]=_0x37316e[_0x29f203++];
);
_0x38aa10['length']=_0x28a051-0x1;

}
};

}_0x4f0fae=_0x46f05b['support']={

};
_0x497506=_0x46f05b['isXML']=function(_0x3e3e00){
_0x3e3e00=_0x3e3e00&&(_0x3e3e00['ownerDocument']||_0x3e3e00)['documentElement'];
return!!_0x3e3e00&&'HTML'!==_0x3e3e00['nodeName'];

};
_0x348a29=_0x46f05b['setDocument']=function(_0xaa6e38){
var _0x8f7caa,_0x3ca702;
_0xaa6e38=_0xaa6e38?_0xaa6e38['ownerDocument']||_0xaa6e38:_0x2641b4;
return _0xaa6e38!==_0x52cc67&&0x9===_0xaa6e38['nodeType']&&_0xaa6e38['documentElement']?(_0x52cc67=_0xaa6e38,_0x3a3fc6=_0x52cc67['documentElement'],_0x316af0=!_0x497506(_0x52cc67),_0x2641b4!==_0x52cc67&&(_0x3ca702=_0x52cc67['defaultView'])&&_0x3ca702['top']!==_0x3ca702&&(_0x3ca702['addEventListener']?_0x3ca702['addEventListener']('unload',_0x1c4f89,!0x1):_0x3ca702['attachEvent']&&_0x3ca702['attachEvent']('onunload',_0x1c4f89)),_0x4f0fae['attributes']=_0x34eea7(function(_0x1d2fa9){
return _0x1d2fa9['className']='i',!_0x1d2fa9['getAttribute']('className');

}),_0x4f0fae['getElementsByTagName']=_0x34eea7(function(_0x5871e0){
return _0x5871e0['appendChild'](_0x52cc67['createComment']('')),!_0x5871e0['getElementsByTagName']('*')['length'];

}),_0x4f0fae['getElementsByClassName']=_0x445598['test'](_0x52cc67['getElementsByClassName']),_0x4f0fae['getById']=_0x34eea7(function(_0x3b4ac6){
return _0x3a3fc6['appendChild'](_0x3b4ac6)['id']=_0x67bc36,!_0x52cc67['getElementsByName']||!_0x52cc67['getElementsByName'](_0x67bc36)['length'];

}),_0x4f0fae['getById']?(_0x1d86a7['filter']['ID']=function(_0x2d2906){
var _0x5ac771=_0x2d2906['replace'](_0x5f25dd,_0x4aecd1);
return function(_0x100a81){
return _0x100a81['getAttribute']('id')===_0x5ac771;

};

},_0x1d86a7['find']['ID']=function(_0x2f163b,_0xd349fa){
if('undefined'!=typeof _0xd349fa['getElementById']&&_0x316af0){
var _0x39c85e=_0xd349fa['getElementById'](_0x2f163b);
return _0x39c85e?[_0x39c85e]:[];

}
}):(_0x1d86a7['filter']['ID']=function(_0x183d9e){
var _0x3f95e3=_0x183d9e['replace'](_0x5f25dd,_0x4aecd1);
return function(_0x2cebd4){
return(_0x2cebd4='undefined'!=typeof _0x2cebd4['getAttributeNode']&&_0x2cebd4['getAttributeNode']('id'))&&_0x2cebd4['value']===_0x3f95e3;

};

},_0x1d86a7['find']['ID']=function(_0xdee45c,_0x2b015c){
if('undefined'!=typeof _0x2b015c['getElementById']&&_0x316af0){
var _0x37f74d,_0x1c3eb7,_0x262b5b,_0x13aa78=_0x2b015c['getElementById'](_0xdee45c);
if(_0x13aa78){
if(_0x37f74d=_0x13aa78['getAttributeNode']('id'),_0x37f74d&&_0x37f74d['value']===_0xdee45c)return[_0x13aa78];
_0x262b5b=_0x2b015c['getElementsByName'](_0xdee45c);
for(_0x1c3eb7=0x0;
_0x13aa78=_0x262b5b[_0x1c3eb7++];
)if(_0x37f74d=_0x13aa78['getAttributeNode']('id'),_0x37f74d&&_0x37f74d['value']===_0xdee45c)return[_0x13aa78];

}return[];

}
}),_0x1d86a7['find']['TAG']=_0x4f0fae['getElementsByTagName']?function(_0x539506,_0x161ad7){
return'undefined'!=typeof _0x161ad7['getElementsByTagName']?_0x161ad7['getElementsByTagName'](_0x539506):_0x4f0fae['qsa']?_0x161ad7['querySelectorAll'](_0x539506):void 0x0;

}:function(_0x4dfd23,_0x5f506c){
var _0xb11253,_0x1437ae=[],_0xf8f32f=0x0,_0x486421=_0x5f506c['getElementsByTagName'](_0x4dfd23);
if('*'===_0x4dfd23){
for(;
_0xb11253=_0x486421[_0xf8f32f++];
)0x1===_0xb11253['nodeType']&&_0x1437ae['push'](_0xb11253);
return _0x1437ae;

}return _0x486421;

},_0x1d86a7['find']['CLASS']=_0x4f0fae['getElementsByClassName']&&function(_0x2fd950,_0x2d0cf0){
if('undefined'!=typeof _0x2d0cf0['getElementsByClassName']&&_0x316af0)return _0x2d0cf0['getElementsByClassName'](_0x2fd950);

},_0xecfb72=[],_0x5046f6=[],(_0x4f0fae['qsa']=_0x445598['test'](_0x52cc67['querySelectorAll']))&&(_0x34eea7(function(_0x1a6fff){
_0x3a3fc6['appendChild'](_0x1a6fff)['innerHTML']='<a\x20id=\x27'+_0x67bc36+'\x27></a><select\x20id=\x27'+_0x67bc36+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x1a6fff['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x5046f6['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x1a6fff['querySelectorAll']('[selected]')['length']||_0x5046f6['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x1a6fff['querySelectorAll']('[id~='+_0x67bc36+'-]')['length']||_0x5046f6['push']('~=');
_0x1a6fff['querySelectorAll'](':checked')['length']||_0x5046f6['push'](':checked');
_0x1a6fff['querySelectorAll']('a#'+_0x67bc36+'+*')['length']||_0x5046f6['push']('.#.+[+~]');

}),_0x34eea7(function(_0x119904){
_0x119904['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x474e86=_0x52cc67['createElement']('input');
_0x474e86['setAttribute']('type','hidden');
_0x119904['appendChild'](_0x474e86)['setAttribute']('name','D');
_0x119904['querySelectorAll']('[name=d]')['length']&&_0x5046f6['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x119904['querySelectorAll'](':enabled')['length']&&_0x5046f6['push'](':enabled',':disabled');
_0x3a3fc6['appendChild'](_0x119904)['disabled']=!0x0;
0x2!==_0x119904['querySelectorAll'](':disabled')['length']&&_0x5046f6['push'](':enabled',':disabled');
_0x119904['querySelectorAll']('*,:x');
_0x5046f6['push'](',.*:');

})),(_0x4f0fae['matchesSelector']=_0x445598['test'](_0x325c9d=_0x3a3fc6['matches']||_0x3a3fc6['webkitMatchesSelector']||_0x3a3fc6['mozMatchesSelector']||_0x3a3fc6['oMatchesSelector']||_0x3a3fc6['msMatchesSelector']))&&_0x34eea7(function(_0x376d7d){
_0x4f0fae['disconnectedMatch']=_0x325c9d['call'](_0x376d7d,'*');
_0x325c9d['call'](_0x376d7d,'[s!=\x27\x27]:x');
_0xecfb72['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x5046f6=_0x5046f6['length']&&RegExp(_0x5046f6['join']('|')),_0xecfb72=_0xecfb72['length']&&RegExp(_0xecfb72['join']('|')),_0x8f7caa=_0x445598['test'](_0x3a3fc6['compareDocumentPosition']),_0x542f6e=_0x8f7caa||_0x445598['test'](_0x3a3fc6['contains'])?function(_0x577bf6,_0xa5f28d){
var _0x4ea83b=0x9===_0x577bf6['nodeType']?_0x577bf6['documentElement']:_0x577bf6,_0x49020e=_0xa5f28d&&_0xa5f28d['parentNode'];
return _0x577bf6===_0x49020e||!(!_0x49020e||0x1!==_0x49020e['nodeType']||!(_0x4ea83b['contains']?_0x4ea83b['contains'](_0x49020e):_0x577bf6['compareDocumentPosition']&&0x10&_0x577bf6['compareDocumentPosition'](_0x49020e)));

}:function(_0x353e74,_0x27d483){
if(_0x27d483)for(;
_0x27d483=_0x27d483['parentNode'];
)if(_0x27d483===_0x353e74)return!0x0;
return!0x1;

},_0x1a6676=_0x8f7caa?function(_0x37a384,_0x94c6d4){
if(_0x37a384===_0x94c6d4)return _0x5c4285=!0x0,0x0;
var _0x1e066d=!_0x37a384['compareDocumentPosition']-!_0x94c6d4['compareDocumentPosition'];
return _0x1e066d?_0x1e066d:(_0x1e066d=(_0x37a384['ownerDocument']||_0x37a384)===(_0x94c6d4['ownerDocument']||_0x94c6d4)?_0x37a384['compareDocumentPosition'](_0x94c6d4):0x1,0x1&_0x1e066d||!_0x4f0fae['sortDetached']&&_0x94c6d4['compareDocumentPosition'](_0x37a384)===_0x1e066d?_0x37a384===_0x52cc67||_0x37a384['ownerDocument']===_0x2641b4&&_0x542f6e(_0x2641b4,_0x37a384)?-0x1:_0x94c6d4===_0x52cc67||_0x94c6d4['ownerDocument']===_0x2641b4&&_0x542f6e(_0x2641b4,_0x94c6d4)?0x1:_0x22f4c8?_0x2f3d8c(_0x22f4c8,_0x37a384)-_0x2f3d8c(_0x22f4c8,_0x94c6d4):0x0:0x4&_0x1e066d?-0x1:0x1);

}:function(_0x1ace72,_0x115006){
if(_0x1ace72===_0x115006)return _0x5c4285=!0x0,0x0;
var _0x1f007d,_0x565b3e=0x0;
_0x1f007d=_0x1ace72['parentNode'];
var _0x2711a8=_0x115006['parentNode'],_0x42d4fb=[_0x1ace72],_0x1efb16=[_0x115006];
if(!_0x1f007d||!_0x2711a8)return _0x1ace72===_0x52cc67?-0x1:_0x115006===_0x52cc67?0x1:_0x1f007d?-0x1:_0x2711a8?0x1:_0x22f4c8?_0x2f3d8c(_0x22f4c8,_0x1ace72)-_0x2f3d8c(_0x22f4c8,_0x115006):0x0;
if(_0x1f007d===_0x2711a8)return _0x18916c(_0x1ace72,_0x115006);
for(_0x1f007d=_0x1ace72;
_0x1f007d=_0x1f007d['parentNode'];
)_0x42d4fb['unshift'](_0x1f007d);
for(_0x1f007d=_0x115006;
_0x1f007d=_0x1f007d['parentNode'];
)_0x1efb16['unshift'](_0x1f007d);
for(;
_0x42d4fb[_0x565b3e]===_0x1efb16[_0x565b3e];
)_0x565b3e++;
return _0x565b3e?_0x18916c(_0x42d4fb[_0x565b3e],_0x1efb16[_0x565b3e]):_0x42d4fb[_0x565b3e]===_0x2641b4?-0x1:_0x1efb16[_0x565b3e]===_0x2641b4?0x1:0x0;

},_0x52cc67):_0x52cc67;

};
_0x46f05b['matches']=function(_0x2c5f9b,_0x55fa49){
return _0x46f05b(_0x2c5f9b,null,null,_0x55fa49);

};
_0x46f05b['matchesSelector']=function(_0x2a9022,_0x332343){
if((_0x2a9022['ownerDocument']||_0x2a9022)!==_0x52cc67&&_0x348a29(_0x2a9022),_0x332343=_0x332343['replace'](_0x473598,'=\x27$1\x27]'),_0x4f0fae['matchesSelector']&&_0x316af0&&!_0x12f56a[_0x332343+'\x20']&&(!_0xecfb72||!_0xecfb72['test'](_0x332343))&&(!_0x5046f6||!_0x5046f6['test'](_0x332343)))try{
var _0x447b43=_0x325c9d['call'](_0x2a9022,_0x332343);
if(_0x447b43||_0x4f0fae['disconnectedMatch']||_0x2a9022['document']&&0xb!==_0x2a9022['document']['nodeType'])return _0x447b43;

}catch(_0x48975d){

}return 0x0<_0x46f05b(_0x332343,_0x52cc67,null,[_0x2a9022])['length'];

};
_0x46f05b['contains']=function(_0x53ca1f,_0x2df3fc){
return(_0x53ca1f['ownerDocument']||_0x53ca1f)!==_0x52cc67&&_0x348a29(_0x53ca1f),_0x542f6e(_0x53ca1f,_0x2df3fc);

};
_0x46f05b['attr']=function(_0xf0065c,_0x3ba167){
(_0xf0065c['ownerDocument']||_0xf0065c)!==_0x52cc67&&_0x348a29(_0xf0065c);
var _0x1a8f28=_0x1d86a7['attrHandle'][_0x3ba167['toLowerCase']()],_0x1a8f28=_0x1a8f28&&_0x52acba['call'](_0x1d86a7['attrHandle'],_0x3ba167['toLowerCase']())?_0x1a8f28(_0xf0065c,_0x3ba167,!_0x316af0):void 0x0;
return void 0x0!==_0x1a8f28?_0x1a8f28:_0x4f0fae['attributes']||!_0x316af0?_0xf0065c['getAttribute'](_0x3ba167):(_0x1a8f28=_0xf0065c['getAttributeNode'](_0x3ba167))&&_0x1a8f28['specified']?_0x1a8f28['value']:null;

};
_0x46f05b['escape']=function(_0x194291){
return(_0x194291+'')['replace'](_0x4aef35,_0x16e795);

};
_0x46f05b['error']=function(_0x16c903){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x16c903);

};
_0x46f05b['uniqueSort']=function(_0x56627b){
var _0x520d2d,_0xae6598=[],_0x380f09=0x0,_0x573237=0x0;
if(_0x5c4285=!_0x4f0fae['detectDuplicates'],_0x22f4c8=!_0x4f0fae['sortStable']&&_0x56627b['slice'](0x0),_0x56627b['sort'](_0x1a6676),_0x5c4285){
for(;
_0x520d2d=_0x56627b[_0x573237++];
)_0x520d2d===_0x56627b[_0x573237]&&(_0x380f09=_0xae6598['push'](_0x573237));
for(;
_0x380f09--;
)_0x56627b['splice'](_0xae6598[_0x380f09],0x1);

}return _0x22f4c8=null,_0x56627b;

};
_0x2bedbc=_0x46f05b['getText']=function(_0x3780a7){
var _0x2ee5ce,_0x144416='',_0x10bf32=0x0;
if(_0x2ee5ce=_0x3780a7['nodeType'])if(0x1===_0x2ee5ce||0x9===_0x2ee5ce||0xb===_0x2ee5ce){
if('string'==typeof _0x3780a7['textContent'])return _0x3780a7['textContent'];
for(_0x3780a7=_0x3780a7['firstChild'];
_0x3780a7;
_0x3780a7=_0x3780a7['nextSibling'])_0x144416+=_0x2bedbc(_0x3780a7);

}else{
if(0x3===_0x2ee5ce||0x4===_0x2ee5ce)return _0x3780a7['nodeValue'];

}else for(;
_0x2ee5ce=_0x3780a7[_0x10bf32++];
)_0x144416+=_0x2bedbc(_0x2ee5ce);
return _0x144416;

};
_0x1d86a7=_0x46f05b['selectors']={
'cacheLength':0x32,'createPseudo':_0x21c134,'match':_0x40e4fd,'attrHandle':{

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
'ATTR':function(_0x5cd953){
return _0x5cd953[0x1]=_0x5cd953[0x1]['replace'](_0x5f25dd,_0x4aecd1),_0x5cd953[0x3]=(_0x5cd953[0x3]||_0x5cd953[0x4]||_0x5cd953[0x5]||'')['replace'](_0x5f25dd,_0x4aecd1),'~='===_0x5cd953[0x2]&&(_0x5cd953[0x3]='\x20'+_0x5cd953[0x3]+'\x20'),_0x5cd953['slice'](0x0,0x4);

},'CHILD':function(_0x413f4f){
return _0x413f4f[0x1]=_0x413f4f[0x1]['toLowerCase'](),'nth'===_0x413f4f[0x1]['slice'](0x0,0x3)?(_0x413f4f[0x3]||_0x46f05b['error'](_0x413f4f[0x0]),_0x413f4f[0x4]=+(_0x413f4f[0x4]?_0x413f4f[0x5]+(_0x413f4f[0x6]||0x1):0x2*('even'===_0x413f4f[0x3]||'odd'===_0x413f4f[0x3])),_0x413f4f[0x5]=+(_0x413f4f[0x7]+_0x413f4f[0x8]||'odd'===_0x413f4f[0x3])):_0x413f4f[0x3]&&_0x46f05b['error'](_0x413f4f[0x0]),_0x413f4f;

},'PSEUDO':function(_0x524576){
var _0x18c70a,_0x414a1c=!_0x524576[0x6]&&_0x524576[0x2];
return _0x40e4fd['CHILD']['test'](_0x524576[0x0])?null:(_0x524576[0x3]?_0x524576[0x2]=_0x524576[0x4]||_0x524576[0x5]||'':_0x414a1c&&_0xfa4fd0['test'](_0x414a1c)&&(_0x18c70a=_0x4af978(_0x414a1c,!0x0))&&(_0x18c70a=_0x414a1c['indexOf'](')',_0x414a1c['length']-_0x18c70a)-_0x414a1c['length'])&&(_0x524576[0x0]=_0x524576[0x0]['slice'](0x0,_0x18c70a),_0x524576[0x2]=_0x414a1c['slice'](0x0,_0x18c70a)),_0x524576['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x4efb32){
var _0x31a03f=_0x4efb32['replace'](_0x5f25dd,_0x4aecd1)['toLowerCase']();
return'*'===_0x4efb32?function(){
return!0x0;

}:function(_0x883570){
return _0x883570['nodeName']&&_0x883570['nodeName']['toLowerCase']()===_0x31a03f;

};

},'CLASS':function(_0x46fa55){
var _0x2d1c9a=_0x45d0c8[_0x46fa55+'\x20'];
return _0x2d1c9a||(_0x2d1c9a=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x46fa55+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x45d0c8(_0x46fa55,function(_0xf4949d){
return _0x2d1c9a['test']('string'==typeof _0xf4949d['className']&&_0xf4949d['className']||'undefined'!=typeof _0xf4949d['getAttribute']&&_0xf4949d['getAttribute']('class')||'');

});

},'ATTR':function(_0x4a984b,_0x5d12b9,_0x110f57){
return function(_0xbe8b4b){
_0xbe8b4b=_0x46f05b['attr'](_0xbe8b4b,_0x4a984b);
return null==_0xbe8b4b?'!='===_0x5d12b9:!_0x5d12b9||(_0xbe8b4b+='','='===_0x5d12b9?_0xbe8b4b===_0x110f57:'!='===_0x5d12b9?_0xbe8b4b!==_0x110f57:'^='===_0x5d12b9?_0x110f57&&0x0===_0xbe8b4b['indexOf'](_0x110f57):'*='===_0x5d12b9?_0x110f57&&-0x1<_0xbe8b4b['indexOf'](_0x110f57):'$='===_0x5d12b9?_0x110f57&&_0xbe8b4b['slice'](-_0x110f57['length'])===_0x110f57:'~='===_0x5d12b9?-0x1<('\x20'+_0xbe8b4b['replace'](_0x36c7e5,'\x20')+'\x20')['indexOf'](_0x110f57):'|='===_0x5d12b9&&(_0xbe8b4b===_0x110f57||_0xbe8b4b['slice'](0x0,_0x110f57['length']+0x1)===_0x110f57+'-'));

};

},'CHILD':function(_0xb20f5e,_0x2c0628,_0x4dd474,_0x4bb597,_0xc9f6e1){
var _0x1c809a='nth'!==_0xb20f5e['slice'](0x0,0x3),_0x5a6ae3='last'!==_0xb20f5e['slice'](-0x4),_0x516ac3='of-type'===_0x2c0628;
return 0x1===_0x4bb597&&0x0===_0xc9f6e1?function(_0x11c444){
return!!_0x11c444['parentNode'];

}:function(_0x46ff5b,_0x8baf02,_0x3ac9d8){
var _0x1f4f11,_0x16ceb8,_0x40623f,_0x3df7f9,_0xd38099,_0x3870f0;
_0x8baf02=_0x1c809a!==_0x5a6ae3?'nextSibling':'previousSibling';
var _0x108654=_0x46ff5b['parentNode'],_0x269c3e=_0x516ac3&&_0x46ff5b['nodeName']['toLowerCase']();
_0x3ac9d8=!_0x3ac9d8&&!_0x516ac3;
var _0x4cc1f3=!0x1;
if(_0x108654){
if(_0x1c809a){
for(;
_0x8baf02;
){
for(_0x3df7f9=_0x46ff5b;
_0x3df7f9=_0x3df7f9[_0x8baf02];
)if(_0x516ac3?_0x3df7f9['nodeName']['toLowerCase']()===_0x269c3e:0x1===_0x3df7f9['nodeType'])return!0x1;
_0x3870f0=_0x8baf02='only'===_0xb20f5e&&!_0x3870f0&&'nextSibling';

}return!0x0;

}if(_0x3870f0=[_0x5a6ae3?_0x108654['firstChild']:_0x108654['lastChild']],_0x5a6ae3&&_0x3ac9d8){
_0x3df7f9=_0x108654;
_0x40623f=_0x3df7f9[_0x67bc36]||(_0x3df7f9[_0x67bc36]={

});
_0x16ceb8=_0x40623f[_0x3df7f9['uniqueID']]||(_0x40623f[_0x3df7f9['uniqueID']]={

});
_0x1f4f11=_0x16ceb8[_0xb20f5e]||[];
_0x4cc1f3=(_0xd38099=_0x1f4f11[0x0]===_0x576775&&_0x1f4f11[0x1])&&_0x1f4f11[0x2];
for(_0x3df7f9=_0xd38099&&_0x108654['childNodes'][_0xd38099];
_0x3df7f9=++_0xd38099&&_0x3df7f9&&_0x3df7f9[_0x8baf02]||(_0x4cc1f3=_0xd38099=0x0)||_0x3870f0['pop']();
)if(0x1===_0x3df7f9['nodeType']&&++_0x4cc1f3&&_0x3df7f9===_0x46ff5b){
_0x16ceb8[_0xb20f5e]=[_0x576775,_0xd38099,_0x4cc1f3];
break;

}
}else if(_0x3ac9d8&&(_0x3df7f9=_0x46ff5b,_0x40623f=_0x3df7f9[_0x67bc36]||(_0x3df7f9[_0x67bc36]={

}),_0x16ceb8=_0x40623f[_0x3df7f9['uniqueID']]||(_0x40623f[_0x3df7f9['uniqueID']]={

}),_0x1f4f11=_0x16ceb8[_0xb20f5e]||[],_0xd38099=_0x1f4f11[0x0]===_0x576775&&_0x1f4f11[0x1],_0x4cc1f3=_0xd38099),!0x1===_0x4cc1f3)for(;
(_0x3df7f9=++_0xd38099&&_0x3df7f9&&_0x3df7f9[_0x8baf02]||(_0x4cc1f3=_0xd38099=0x0)||_0x3870f0['pop']())&&(!(_0x516ac3?_0x3df7f9['nodeName']['toLowerCase']()===_0x269c3e:0x1===_0x3df7f9['nodeType'])||!++_0x4cc1f3||!(_0x3ac9d8&&(_0x40623f=_0x3df7f9[_0x67bc36]||(_0x3df7f9[_0x67bc36]={

}),_0x16ceb8=_0x40623f[_0x3df7f9['uniqueID']]||(_0x40623f[_0x3df7f9['uniqueID']]={

}),_0x16ceb8[_0xb20f5e]=[_0x576775,_0x4cc1f3]),_0x3df7f9===_0x46ff5b));
);
return _0x4cc1f3-=_0xc9f6e1,_0x4cc1f3===_0x4bb597||0x0===_0x4cc1f3%_0x4bb597&&0x0<=_0x4cc1f3/_0x4bb597;

}
};

},'PSEUDO':function(_0x2ae5a3,_0x4b813e){
var _0x2ad52f,_0x39aa19=_0x1d86a7['pseudos'][_0x2ae5a3]||_0x1d86a7['setFilters'][_0x2ae5a3['toLowerCase']()]||_0x46f05b['error']('unsupported\x20pseudo:\x20'+_0x2ae5a3);
return _0x39aa19[_0x67bc36]?_0x39aa19(_0x4b813e):0x1<_0x39aa19['length']?(_0x2ad52f=[_0x2ae5a3,_0x2ae5a3,'',_0x4b813e],_0x1d86a7['setFilters']['hasOwnProperty'](_0x2ae5a3['toLowerCase']())?_0x21c134(function(_0x2c0d23,_0x23da6){
for(var _0x135be0,_0x1162eb=_0x39aa19(_0x2c0d23,_0x4b813e),_0x5794cd=_0x1162eb['length'];
_0x5794cd--;
)_0x135be0=_0x2f3d8c(_0x2c0d23,_0x1162eb[_0x5794cd]),_0x2c0d23[_0x135be0]=!(_0x23da6[_0x135be0]=_0x1162eb[_0x5794cd]);

}):function(_0x30b70e){
return _0x39aa19(_0x30b70e,0x0,_0x2ad52f);

}):_0x39aa19;

}
},'pseudos':{
'not':_0x21c134(function(_0x31fcec){
var _0x3e1a7d=[],_0x4484d8=[],_0x34a1ee=_0x5b8935(_0x31fcec['replace'](_0x5aff7c,'$1'));
return _0x34a1ee[_0x67bc36]?_0x21c134(function(_0x2ef44c,_0x53e4d4,_0x1a1651,_0x2d8850){
var _0x1e6945;
_0x1a1651=_0x34a1ee(_0x2ef44c,null,_0x2d8850,[]);
for(_0x2d8850=_0x2ef44c['length'];
_0x2d8850--;
)(_0x1e6945=_0x1a1651[_0x2d8850])&&(_0x2ef44c[_0x2d8850]=!(_0x53e4d4[_0x2d8850]=_0x1e6945));

}):function(_0x412474,_0x58c4d4,_0x37fdc6){
return _0x3e1a7d[0x0]=_0x412474,_0x34a1ee(_0x3e1a7d,null,_0x37fdc6,_0x4484d8),_0x3e1a7d[0x0]=null,!_0x4484d8['pop']();

};

}),'has':_0x21c134(function(_0x58e41){
return function(_0x3c1116){
return 0x0<_0x46f05b(_0x58e41,_0x3c1116)['length'];

};

}),'contains':_0x21c134(function(_0x133fa9){
return _0x133fa9=_0x133fa9['replace'](_0x5f25dd,_0x4aecd1),function(_0x468e3a){
return-0x1<(_0x468e3a['textContent']||_0x468e3a['innerText']||_0x2bedbc(_0x468e3a))['indexOf'](_0x133fa9);

};

}),'lang':_0x21c134(function(_0x319b34){
return _0x145f4b['test'](_0x319b34||'')||_0x46f05b['error']('unsupported\x20lang:\x20'+_0x319b34),_0x319b34=_0x319b34['replace'](_0x5f25dd,_0x4aecd1)['toLowerCase'](),function(_0x4a8aec){
var _0x2e9ee5;
do if(_0x2e9ee5=_0x316af0?_0x4a8aec['lang']:_0x4a8aec['getAttribute']('xml:lang')||_0x4a8aec['getAttribute']('lang'))return _0x2e9ee5=_0x2e9ee5['toLowerCase'](),_0x2e9ee5===_0x319b34||0x0===_0x2e9ee5['indexOf'](_0x319b34+'-');
while((_0x4a8aec=_0x4a8aec['parentNode'])&&0x1===_0x4a8aec['nodeType']);
return!0x1;

};

}),'target':function(_0xa340c6){
var _0x27d19c=_0x16ac9b['location']&&_0x16ac9b['location']['hash'];
return _0x27d19c&&_0x27d19c['slice'](0x1)===_0xa340c6['id'];

},'root':function(_0x10dfa8){
return _0x10dfa8===_0x3a3fc6;

},'focus':function(_0x232962){
return _0x232962===_0x52cc67['activeElement']&&(!_0x52cc67['hasFocus']||_0x52cc67['hasFocus']())&&!(!_0x232962['type']&&!_0x232962['href']&&!~_0x232962['tabIndex']);

},'enabled':_0x1cb016(!0x1),'disabled':_0x1cb016(!0x0),'checked':function(_0x5be0ab){
var _0x11de0e=_0x5be0ab['nodeName']['toLowerCase']();
return'input'===_0x11de0e&&!!_0x5be0ab['checked']||'option'===_0x11de0e&&!!_0x5be0ab['selected'];

},'selected':function(_0x27fa60){
return _0x27fa60['parentNode']&&_0x27fa60['parentNode']['selectedIndex'],!0x0===_0x27fa60['selected'];

},'empty':function(_0x44a5a3){
for(_0x44a5a3=_0x44a5a3['firstChild'];
_0x44a5a3;
_0x44a5a3=_0x44a5a3['nextSibling'])if(0x6>_0x44a5a3['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x399c63){
return!_0x1d86a7['pseudos']['empty'](_0x399c63);

},'header':function(_0xff490d){
return _0xfe0ddd['test'](_0xff490d['nodeName']);

},'input':function(_0x3fe232){
return _0x4d6477['test'](_0x3fe232['nodeName']);

},'button':function(_0x3ff7d8){
var _0x48ba32=_0x3ff7d8['nodeName']['toLowerCase']();
return'input'===_0x48ba32&&'button'===_0x3ff7d8['type']||'button'===_0x48ba32;

},'text':function(_0x54f4ec){
var _0xaea6ee;
return'input'===_0x54f4ec['nodeName']['toLowerCase']()&&'text'===_0x54f4ec['type']&&(null==(_0xaea6ee=_0x54f4ec['getAttribute']('type'))||'text'===_0xaea6ee['toLowerCase']());

},'first':_0x532523(function(){
return[0x0];

}),'last':_0x532523(function(_0x1ef2cf,_0x2b9b13){
return[_0x2b9b13-0x1];

}),'eq':_0x532523(function(_0x335803,_0x5cf149,_0x4e3ace){
return[0x0>_0x4e3ace?_0x4e3ace+_0x5cf149:_0x4e3ace];

}),'even':_0x532523(function(_0x23136e,_0x1cb418){
for(var _0x317831=0x0;
_0x317831<_0x1cb418;
_0x317831+=0x2)_0x23136e['push'](_0x317831);
return _0x23136e;

}),'odd':_0x532523(function(_0x23921e,_0x301a51){
for(var _0x209ff4=0x1;
_0x209ff4<_0x301a51;
_0x209ff4+=0x2)_0x23921e['push'](_0x209ff4);
return _0x23921e;

}),'lt':_0x532523(function(_0x3e7bb5,_0x5d0a89,_0x4527ca){
for(_0x5d0a89=0x0>_0x4527ca?_0x4527ca+_0x5d0a89:_0x4527ca;
0x0<=--_0x5d0a89;
)_0x3e7bb5['push'](_0x5d0a89);
return _0x3e7bb5;

}),'gt':_0x532523(function(_0x21b4d6,_0x41df52,_0x109e3c){
for(_0x109e3c=0x0>_0x109e3c?_0x109e3c+_0x41df52:_0x109e3c;
++_0x109e3c<_0x41df52;
)_0x21b4d6['push'](_0x109e3c);
return _0x21b4d6;

})
}
};
_0x1d86a7['pseudos']['nth']=_0x1d86a7['pseudos']['eq'];
for(_0x412936 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x1d86a7['pseudos'][_0x412936]=_0x392021(_0x412936);
for(_0x412936 in{
'submit':!0x0,'reset':!0x0
})_0x1d86a7['pseudos'][_0x412936]=_0xf2704f(_0x412936);
_0x54c55f['prototype']=_0x1d86a7['filters']=_0x1d86a7['pseudos'];
_0x1d86a7['setFilters']=new _0x54c55f();
_0x4af978=_0x46f05b['tokenize']=function(_0x427012,_0x297b4c){
var _0x445f57,_0x16532e,_0x4635a6,_0x47cec7,_0x2c3047,_0x267dd5,_0x5baa07;
if(_0x2c3047=_0x27c382[_0x427012+'\x20'])return _0x297b4c?0x0:_0x2c3047['slice'](0x0);
_0x2c3047=_0x427012;
_0x267dd5=[];
for(_0x5baa07=_0x1d86a7['preFilter'];
_0x2c3047;
){
_0x445f57&&!(_0x16532e=_0x36bc95['exec'](_0x2c3047))||(_0x16532e&&(_0x2c3047=_0x2c3047['slice'](_0x16532e[0x0]['length'])||_0x2c3047),_0x267dd5['push'](_0x4635a6=[]));
_0x445f57=!0x1;
(_0x16532e=_0x25aad4['exec'](_0x2c3047))&&(_0x445f57=_0x16532e['shift'](),_0x4635a6['push']({
'value':_0x445f57,'type':_0x16532e[0x0]['replace'](_0x5aff7c,'\x20')
}),_0x2c3047=_0x2c3047['slice'](_0x445f57['length']));
for(_0x47cec7 in _0x1d86a7['filter'])!(_0x16532e=_0x40e4fd[_0x47cec7]['exec'](_0x2c3047))||_0x5baa07[_0x47cec7]&&!(_0x16532e=_0x5baa07[_0x47cec7](_0x16532e))||(_0x445f57=_0x16532e['shift'](),_0x4635a6['push']({
'value':_0x445f57,'type':_0x47cec7,'matches':_0x16532e
}),_0x2c3047=_0x2c3047['slice'](_0x445f57['length']));
if(!_0x445f57)break;

}return _0x297b4c?_0x2c3047['length']:_0x2c3047?_0x46f05b['error'](_0x427012):_0x27c382(_0x427012,_0x267dd5)['slice'](0x0);

};
_0x458d44=(_0x5b8935=_0x46f05b['compile']=function(_0x1ff271,_0x446099){
var _0x5ec440,_0x44ab22=[],_0x110548=[],_0x9042bf=_0x12f56a[_0x1ff271+'\x20'];
if(!_0x9042bf){
_0x446099||(_0x446099=_0x4af978(_0x1ff271));
for(_0x5ec440=_0x446099['length'];
_0x5ec440--;
)_0x9042bf=_0x529533(_0x446099[_0x5ec440]),_0x9042bf[_0x67bc36]?_0x44ab22['push'](_0x9042bf):_0x110548['push'](_0x9042bf);
_0x5ec440=_0x12f56a;
var _0x36b189=0x0<_0x44ab22['length'],_0x2a2a86=0x0<_0x110548['length'],_0x9042bf=function(_0x53f37b,_0x4c37a4,_0x3ac13a,_0x2bc1b1,_0x3141f5){
var _0x51d6fd,_0x2325cd,_0x1fda3c,_0x3bd28d=0x0,_0x4053df='0',_0x22fa48=_0x53f37b&&[],_0xf87b72=[],_0x463f22=_0x582b07,_0x18acf3=_0x53f37b||_0x2a2a86&&_0x1d86a7['find']['TAG']('*',_0x3141f5),_0x274b5c=_0x576775+=null==_0x463f22?0x1:Math['random']()||0.1,_0x288f3f=_0x18acf3['length'];
for(_0x3141f5&&(_0x582b07=_0x4c37a4===_0x52cc67||_0x4c37a4||_0x3141f5);
_0x4053df!==_0x288f3f&&null!=(_0x51d6fd=_0x18acf3[_0x4053df]);
_0x4053df++){
if(_0x2a2a86&&_0x51d6fd){
_0x2325cd=0x0;
for(_0x4c37a4||_0x51d6fd['ownerDocument']===_0x52cc67||(_0x348a29(_0x51d6fd),_0x3ac13a=!_0x316af0);
_0x1fda3c=_0x110548[_0x2325cd++];
)if(_0x1fda3c(_0x51d6fd,_0x4c37a4||_0x52cc67,_0x3ac13a)){
_0x2bc1b1['push'](_0x51d6fd);
break;

}_0x3141f5&&(_0x576775=_0x274b5c);

}_0x36b189&&((_0x51d6fd=!_0x1fda3c&&_0x51d6fd)&&_0x3bd28d--,_0x53f37b&&_0x22fa48['push'](_0x51d6fd));

}if(_0x3bd28d+=_0x4053df,_0x36b189&&_0x4053df!==_0x3bd28d){
for(_0x2325cd=0x0;
_0x1fda3c=_0x44ab22[_0x2325cd++];
)_0x1fda3c(_0x22fa48,_0xf87b72,_0x4c37a4,_0x3ac13a);
if(_0x53f37b){
if(0x0<_0x3bd28d)for(;
_0x4053df--;
)_0x22fa48[_0x4053df]||_0xf87b72[_0x4053df]||(_0xf87b72[_0x4053df]=_0x1152fe['call'](_0x2bc1b1));
_0xf87b72=_0x5f2e1c(_0xf87b72);

}_0x40c97b['apply'](_0x2bc1b1,_0xf87b72);
_0x3141f5&&!_0x53f37b&&0x0<_0xf87b72['length']&&0x1<_0x3bd28d+_0x44ab22['length']&&_0x46f05b['uniqueSort'](_0x2bc1b1);

}return _0x3141f5&&(_0x576775=_0x274b5c,_0x582b07=_0x463f22),_0x22fa48;

},_0x9042bf=_0x36b189?_0x21c134(_0x9042bf):_0x9042bf,_0x9042bf=_0x5ec440(_0x1ff271,_0x9042bf);
_0x9042bf['selector']=_0x1ff271;

}return _0x9042bf;

},_0x2d6900=_0x46f05b['select']=function(_0x37eec7,_0x3c88ef,_0x4d97e5,_0x388c9e){
var _0x1eff45,_0x2143b4,_0x5863aa,_0x363bed,_0x1fdd7b,_0xa0d40='function'==typeof _0x37eec7&&_0x37eec7,_0x3ade13=!_0x388c9e&&_0x4af978(_0x37eec7=_0xa0d40['selector']||_0x37eec7);
if(_0x4d97e5=_0x4d97e5||[],0x1===_0x3ade13['length']){
if(_0x2143b4=_0x3ade13[0x0]=_0x3ade13[0x0]['slice'](0x0),0x2<_0x2143b4['length']&&'ID'===(_0x5863aa=_0x2143b4[0x0])['type']&&0x9===_0x3c88ef['nodeType']&&_0x316af0&&_0x1d86a7['relative'][_0x2143b4[0x1]['type']]){
if(_0x3c88ef=(_0x1d86a7['find']['ID'](_0x5863aa['matches'][0x0]['replace'](_0x5f25dd,_0x4aecd1),_0x3c88ef)||[])[0x0],!_0x3c88ef)return _0x4d97e5;
_0xa0d40&&(_0x3c88ef=_0x3c88ef['parentNode']);
_0x37eec7=_0x37eec7['slice'](_0x2143b4['shift']()['value']['length']);

}for(_0x1eff45=_0x40e4fd['needsContext']['test'](_0x37eec7)?0x0:_0x2143b4['length'];
_0x1eff45--&&!(_0x5863aa=_0x2143b4[_0x1eff45],_0x1d86a7['relative'][_0x363bed=_0x5863aa['type']]);
)if((_0x1fdd7b=_0x1d86a7['find'][_0x363bed])&&(_0x388c9e=_0x1fdd7b(_0x5863aa['matches'][0x0]['replace'](_0x5f25dd,_0x4aecd1),_0x4adbce['test'](_0x2143b4[0x0]['type'])&&_0x3de8fe(_0x3c88ef['parentNode'])||_0x3c88ef))){
if(_0x2143b4['splice'](_0x1eff45,0x1),_0x37eec7=_0x388c9e['length']&&_0x32708b(_0x2143b4),!_0x37eec7)return _0x40c97b['apply'](_0x4d97e5,_0x388c9e),_0x4d97e5;
break;

}
}return(_0xa0d40||_0x5b8935(_0x37eec7,_0x3ade13))(_0x388c9e,_0x3c88ef,!_0x316af0,_0x4d97e5,!_0x3c88ef||_0x4adbce['test'](_0x37eec7)&&_0x3de8fe(_0x3c88ef['parentNode'])||_0x3c88ef),_0x4d97e5;

},_0x4f0fae['sortStable']=_0x67bc36['split']('')['sort'](_0x1a6676)['join']('')===_0x67bc36,_0x4f0fae['detectDuplicates']=!!_0x5c4285,_0x348a29(),_0x4f0fae['sortDetached']=_0x34eea7(function(_0x595e50){
return 0x1&_0x595e50['compareDocumentPosition'](_0x52cc67['createElement']('fieldset'));

}),_0x34eea7(function(_0x36d007){
return _0x36d007['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x36d007['firstChild']['getAttribute']('href');

})||_0x27f6ec('type|href|height|width',function(_0x2e0fc2,_0x2f33b7,_0x53e649){
if(!_0x53e649)return _0x2e0fc2['getAttribute'](_0x2f33b7,'type'===_0x2f33b7['toLowerCase']()?0x1:0x2);

}),_0x4f0fae['attributes']&&_0x34eea7(function(_0x5985f0){
return _0x5985f0['innerHTML']='<input/>',_0x5985f0['firstChild']['setAttribute']('value',''),''===_0x5985f0['firstChild']['getAttribute']('value');

})||_0x27f6ec('value',function(_0x2ceb53,_0x195854,_0x2e00bf){
if(!_0x2e00bf&&'input'===_0x2ceb53['nodeName']['toLowerCase']())return _0x2ceb53['defaultValue'];

}),_0x34eea7(function(_0xf79389){
return null==_0xf79389['getAttribute']('disabled');

})||_0x27f6ec('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0xd1495a,_0x217dd8,_0x32cc23){
var _0x3ed442;
if(!_0x32cc23)return!0x0===_0xd1495a[_0x217dd8]?_0x217dd8['toLowerCase']():(_0x3ed442=_0xd1495a['getAttributeNode'](_0x217dd8))&&_0x3ed442['specified']?_0x3ed442['value']:null;

}),_0x46f05b);
_0x348acf['find']=_0x458d44;
_0x348acf['expr']=_0x458d44['selectors'];
_0x348acf['expr'][':']=_0x348acf['expr']['pseudos'];
_0x348acf['uniqueSort']=_0x348acf['unique']=_0x458d44['uniqueSort'];
_0x348acf['text']=_0x458d44['getText'];
_0x348acf['isXMLDoc']=_0x458d44['isXML'];
_0x348acf['contains']=_0x458d44['contains'];
_0x348acf['escapeSelector']=_0x458d44['escape'];
var _0x45c745=function(_0x586ed5,_0x1d8e04,_0x4c7840){
for(var _0x542d9b=[],_0x71c19b=void 0x0!==_0x4c7840;
(_0x586ed5=_0x586ed5[_0x1d8e04])&&0x9!==_0x586ed5['nodeType'];
)if(0x1===_0x586ed5['nodeType']){
if(_0x71c19b&&_0x348acf(_0x586ed5)['is'](_0x4c7840))break;
_0x542d9b['push'](_0x586ed5);

}return _0x542d9b;

},_0x1bcba9=function(_0x3a5abe,_0x5c5824){
for(var _0xfcb7d=[];
_0x3a5abe;
_0x3a5abe=_0x3a5abe['nextSibling'])0x1===_0x3a5abe['nodeType']&&_0x3a5abe!==_0x5c5824&&_0xfcb7d['push'](_0x3a5abe);
return _0xfcb7d;

},_0x5d6e51=_0x348acf['expr']['match']['needsContext'],_0x2997a8=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x21c8af=/^.[^:#\[\.,]*$/;
_0x348acf['filter']=function(_0x28f1db,_0x33cbd0,_0x1eda97){
var _0x378c6f=_0x33cbd0[0x0];
return _0x1eda97&&(_0x28f1db=':not('+_0x28f1db+')'),0x1===_0x33cbd0['length']&&0x1===_0x378c6f['nodeType']?_0x348acf['find']['matchesSelector'](_0x378c6f,_0x28f1db)?[_0x378c6f]:[]:_0x348acf['find']['matches'](_0x28f1db,_0x348acf['grep'](_0x33cbd0,function(_0x2b2588){
return 0x1===_0x2b2588['nodeType'];

}));

};
_0x348acf['fn']['extend']({
'find':function(_0xffab19){
var _0x415397,_0x56de59,_0x4a7237=this['length'],_0x4c349=this;
if('string'!=typeof _0xffab19)return this['pushStack'](_0x348acf(_0xffab19)['filter'](function(){
for(_0x415397=0x0;
_0x415397<_0x4a7237;
_0x415397++)if(_0x348acf['contains'](_0x4c349[_0x415397],this))return!0x0;

}));
_0x56de59=this['pushStack']([]);
for(_0x415397=0x0;
_0x415397<_0x4a7237;
_0x415397++)_0x348acf['find'](_0xffab19,_0x4c349[_0x415397],_0x56de59);
return 0x1<_0x4a7237?_0x348acf['uniqueSort'](_0x56de59):_0x56de59;

},'filter':function(_0x4585aa){
return this['pushStack'](_0x186a27(this,_0x4585aa||[],!0x1));

},'not':function(_0x55f429){
return this['pushStack'](_0x186a27(this,_0x55f429||[],!0x0));

},'is':function(_0x4b46db){
return!!_0x186a27(this,'string'==typeof _0x4b46db&&_0x5d6e51['test'](_0x4b46db)?_0x348acf(_0x4b46db):_0x4b46db||[],!0x1)['length'];

}
});
var _0x187582,_0x34d144=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x348acf['fn']['init']=function(_0x3e9124,_0x16daa8,_0x1c919c){
var _0x2b4c1e,_0x3c25d5;
if(!_0x3e9124)return this;
if(_0x1c919c=_0x1c919c||_0x187582,'string'==typeof _0x3e9124){
if(_0x2b4c1e='<'===_0x3e9124[0x0]&&'>'===_0x3e9124[_0x3e9124['length']-0x1]&&0x3<=_0x3e9124['length']?[null,_0x3e9124,null]:_0x34d144['exec'](_0x3e9124),!_0x2b4c1e||!_0x2b4c1e[0x1]&&_0x16daa8)return!_0x16daa8||_0x16daa8['jquery']?(_0x16daa8||_0x1c919c)['find'](_0x3e9124):this['constructor'](_0x16daa8)['find'](_0x3e9124);
if(_0x2b4c1e[0x1]){
if(_0x16daa8=_0x16daa8 instanceof _0x348acf?_0x16daa8[0x0]:_0x16daa8,_0x348acf['merge'](this,_0x348acf['parseHTML'](_0x2b4c1e[0x1],_0x16daa8&&_0x16daa8['nodeType']?_0x16daa8['ownerDocument']||_0x16daa8:_0x5399e,!0x0)),_0x2997a8['test'](_0x2b4c1e[0x1])&&_0x348acf['isPlainObject'](_0x16daa8))for(_0x2b4c1e in _0x16daa8)_0x348acf['isFunction'](this[_0x2b4c1e])?this[_0x2b4c1e](_0x16daa8[_0x2b4c1e]):this['attr'](_0x2b4c1e,_0x16daa8[_0x2b4c1e]);
return this;

}return _0x3c25d5=_0x5399e['getElementById'](_0x2b4c1e[0x2]),_0x3c25d5&&(this[0x0]=_0x3c25d5,this['length']=0x1),this;

}return _0x3e9124['nodeType']?(this[0x0]=_0x3e9124,this['length']=0x1,this):_0x348acf['isFunction'](_0x3e9124)?void 0x0!==_0x1c919c['ready']?_0x1c919c['ready'](_0x3e9124):_0x3e9124(_0x348acf):_0x348acf['makeArray'](_0x3e9124,this);

})['prototype']=_0x348acf['fn'];
_0x187582=_0x348acf(_0x5399e);
var _0x34743c=/^(?:parents|prev(?:Until|All))/,_0x4f8f83={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x348acf['fn']['extend']({
'has':function(_0xc27038){
var _0x31904b=_0x348acf(_0xc27038,this),_0x4370ab=_0x31904b['length'];
return this['filter'](function(){
for(var _0xf5ed53=0x0;
_0xf5ed53<_0x4370ab;
_0xf5ed53++)if(_0x348acf['contains'](this,_0x31904b[_0xf5ed53]))return!0x0;

});

},'closest':function(_0x2f7597,_0xc33205){
var _0x237f57,_0x116ce8=0x0,_0x242c11=this['length'],_0x414622=[],_0x3741bd='string'!=typeof _0x2f7597&&_0x348acf(_0x2f7597);
if(!_0x5d6e51['test'](_0x2f7597))for(;
_0x116ce8<_0x242c11;
_0x116ce8++)for(_0x237f57=this[_0x116ce8];
_0x237f57&&_0x237f57!==_0xc33205;
_0x237f57=_0x237f57['parentNode'])if(0xb>_0x237f57['nodeType']&&(_0x3741bd?-0x1<_0x3741bd['index'](_0x237f57):0x1===_0x237f57['nodeType']&&_0x348acf['find']['matchesSelector'](_0x237f57,_0x2f7597))){
_0x414622['push'](_0x237f57);
break;

}return this['pushStack'](0x1<_0x414622['length']?_0x348acf['uniqueSort'](_0x414622):_0x414622);

},'index':function(_0x5a0f54){
return _0x5a0f54?'string'==typeof _0x5a0f54?_0x3bace3['call'](_0x348acf(_0x5a0f54),this[0x0]):_0x3bace3['call'](this,_0x5a0f54['jquery']?_0x5a0f54[0x0]:_0x5a0f54):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x25d6d1,_0x42e150){
return this['pushStack'](_0x348acf['uniqueSort'](_0x348acf['merge'](this['get'](),_0x348acf(_0x25d6d1,_0x42e150))));

},'addBack':function(_0x38c0f4){
return this['add'](null==_0x38c0f4?this['prevObject']:this['prevObject']['filter'](_0x38c0f4));

}
});
_0x348acf['each']({
'parent':function(_0x1e5289){
return(_0x1e5289=_0x1e5289['parentNode'])&&0xb!==_0x1e5289['nodeType']?_0x1e5289:null;

},'parents':function(_0x4fb986){
return _0x45c745(_0x4fb986,'parentNode');

},'parentsUntil':function(_0x13338a,_0x2756eb,_0x182d42){
return _0x45c745(_0x13338a,'parentNode',_0x182d42);

},'next':function(_0x8a6f7c){
return _0x4c5d89(_0x8a6f7c,'nextSibling');

},'prev':function(_0x1fdb5e){
return _0x4c5d89(_0x1fdb5e,'previousSibling');

},'nextAll':function(_0x4112e8){
return _0x45c745(_0x4112e8,'nextSibling');

},'prevAll':function(_0x4be5c8){
return _0x45c745(_0x4be5c8,'previousSibling');

},'nextUntil':function(_0x114ba7,_0x311d7e,_0x4c0881){
return _0x45c745(_0x114ba7,'nextSibling',_0x4c0881);

},'prevUntil':function(_0x4ba13c,_0x124d8c,_0x2e4a2e){
return _0x45c745(_0x4ba13c,'previousSibling',_0x2e4a2e);

},'siblings':function(_0x4d2490){
return _0x1bcba9((_0x4d2490['parentNode']||{

})['firstChild'],_0x4d2490);

},'children':function(_0x141cea){
return _0x1bcba9(_0x141cea['firstChild']);

},'contents':function(_0x55b004){
return _0x402e46(_0x55b004,'iframe')?_0x55b004['contentDocument']:(_0x402e46(_0x55b004,'template')&&(_0x55b004=_0x55b004['content']||_0x55b004),_0x348acf['merge']([],_0x55b004['childNodes']));

}
},function(_0x523880,_0x2451fc){
_0x348acf['fn'][_0x523880]=function(_0x581b71,_0x3bbd9f){
var _0x53195d=_0x348acf['map'](this,_0x2451fc,_0x581b71);
return'Until'!==_0x523880['slice'](-0x5)&&(_0x3bbd9f=_0x581b71),_0x3bbd9f&&'string'==typeof _0x3bbd9f&&(_0x53195d=_0x348acf['filter'](_0x3bbd9f,_0x53195d)),0x1<this['length']&&(_0x4f8f83[_0x523880]||_0x348acf['uniqueSort'](_0x53195d),_0x34743c['test'](_0x523880)&&_0x53195d['reverse']()),this['pushStack'](_0x53195d);

};

});
var _0x50626c=/[^\x20\t\r\n\f]+/g;
_0x348acf['Callbacks']=function(_0xb15e50){
var _0x317bc5;
if('string'==typeof _0xb15e50){
var _0x1facf4={

};
_0x317bc5=(_0x348acf['each'](_0xb15e50['match'](_0x50626c)||[],function(_0x93f35b,_0x37d08d){
_0x1facf4[_0x37d08d]=!0x0;

}),_0x1facf4);

}else _0x317bc5=_0x348acf['extend']({

},_0xb15e50);
_0xb15e50=_0x317bc5;
var _0x1e4f8a,_0x21f721,_0x3042ce,_0x394d2d,_0x49d520=[],_0x5c38b8=[],_0x3ef4d3=-0x1,_0x1268f5=function(){
_0x394d2d=_0x394d2d||_0xb15e50['once'];
for(_0x3042ce=_0x1e4f8a=!0x0;
_0x5c38b8['length'];
_0x3ef4d3=-0x1)for(_0x21f721=_0x5c38b8['shift']();
++_0x3ef4d3<_0x49d520['length'];
)!0x1===_0x49d520[_0x3ef4d3]['apply'](_0x21f721[0x0],_0x21f721[0x1])&&_0xb15e50['stopOnFalse']&&(_0x3ef4d3=_0x49d520['length'],_0x21f721=!0x1);
_0xb15e50['memory']||(_0x21f721=!0x1);
_0x1e4f8a=!0x1;
_0x394d2d&&(_0x49d520=_0x21f721?[]:'');

},_0x5e845f={
'add':function(){
return _0x49d520&&(_0x21f721&&!_0x1e4f8a&&(_0x3ef4d3=_0x49d520['length']-0x1,_0x5c38b8['push'](_0x21f721)),function _0x22111a(_0x5989cf){
_0x348acf['each'](_0x5989cf,function(_0x4327f2,_0x32e6c8){
_0x348acf['isFunction'](_0x32e6c8)?_0xb15e50['unique']&&_0x5e845f['has'](_0x32e6c8)||_0x49d520['push'](_0x32e6c8):_0x32e6c8&&_0x32e6c8['length']&&'string'!==_0x348acf['type'](_0x32e6c8)&&_0x22111a(_0x32e6c8);

});

}(arguments),_0x21f721&&!_0x1e4f8a&&_0x1268f5()),this;

},'remove':function(){
return _0x348acf['each'](arguments,function(_0x11b828,_0x3f1471){
for(var _0xfcff79;
-0x1<(_0xfcff79=_0x348acf['inArray'](_0x3f1471,_0x49d520,_0xfcff79));
)_0x49d520['splice'](_0xfcff79,0x1),_0xfcff79<=_0x3ef4d3&&_0x3ef4d3--;

}),this;

},'has':function(_0x85786a){
return _0x85786a?-0x1<_0x348acf['inArray'](_0x85786a,_0x49d520):0x0<_0x49d520['length'];

},'empty':function(){
return _0x49d520&&(_0x49d520=[]),this;

},'disable':function(){
return _0x394d2d=_0x5c38b8=[],_0x49d520=_0x21f721='',this;

},'disabled':function(){
return!_0x49d520;

},'lock':function(){
return _0x394d2d=_0x5c38b8=[],_0x21f721||_0x1e4f8a||(_0x49d520=_0x21f721=''),this;

},'locked':function(){
return!!_0x394d2d;

},'fireWith':function(_0x115016,_0x4c2428){
return _0x394d2d||(_0x4c2428=_0x4c2428||[],_0x4c2428=[_0x115016,_0x4c2428['slice']?_0x4c2428['slice']():_0x4c2428],_0x5c38b8['push'](_0x4c2428),_0x1e4f8a||_0x1268f5()),this;

},'fire':function(){
return _0x5e845f['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x3042ce;

}
};
return _0x5e845f;

};
_0x348acf['extend']({
'Deferred':function(_0x344866){
var _0x258680=[['notify','progress',_0x348acf['Callbacks']('memory'),_0x348acf['Callbacks']('memory'),0x2],['resolve','done',_0x348acf['Callbacks']('once\x20memory'),_0x348acf['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x348acf['Callbacks']('once\x20memory'),_0x348acf['Callbacks']('once\x20memory'),0x1,'rejected']],_0x5528d1='pending',_0x1b2686={
'state':function(){
return _0x5528d1;

},'always':function(){
return _0x3181f9['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x3f67ea){
return _0x1b2686['then'](null,_0x3f67ea);

},'pipe':function(){
var _0x3968d7=arguments;
return _0x348acf['Deferred'](function(_0x58ac52){
_0x348acf['each'](_0x258680,function(_0x31a9f2,_0xa885ac){
var _0x312f37=_0x348acf['isFunction'](_0x3968d7[_0xa885ac[0x4]])&&_0x3968d7[_0xa885ac[0x4]];
_0x3181f9[_0xa885ac[0x1]](function(){
var _0x17d8cf=_0x312f37&&_0x312f37['apply'](this,arguments);
_0x17d8cf&&_0x348acf['isFunction'](_0x17d8cf['promise'])?_0x17d8cf['promise']()['progress'](_0x58ac52['notify'])['done'](_0x58ac52['resolve'])['fail'](_0x58ac52['reject']):_0x58ac52[_0xa885ac[0x0]+'With'](this,_0x312f37?[_0x17d8cf]:arguments);

});

});
_0x3968d7=null;

})['promise']();

},'then':function(_0x124b70,_0x3c7615,_0x308260){
function _0x555509(_0x5beb33,_0x182f89,_0x49e6e3,_0x5d371f){
return function(){
var _0x2418b0=this,_0x3a08be=arguments,_0x58a9ab=function(){
var _0x38442b,_0x2f39a4;
if(!(_0x5beb33<_0x85b70)){
if(_0x38442b=_0x49e6e3['apply'](_0x2418b0,_0x3a08be),_0x38442b===_0x182f89['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x2f39a4=_0x38442b&&('object'==typeof _0x38442b||'function'==typeof _0x38442b)&&_0x38442b['then'];
_0x348acf['isFunction'](_0x2f39a4)?_0x5d371f?_0x2f39a4['call'](_0x38442b,_0x555509(_0x85b70,_0x182f89,_0xf61c9e,_0x5d371f),_0x555509(_0x85b70,_0x182f89,_0x209afa,_0x5d371f)):(_0x85b70++,_0x2f39a4['call'](_0x38442b,_0x555509(_0x85b70,_0x182f89,_0xf61c9e,_0x5d371f),_0x555509(_0x85b70,_0x182f89,_0x209afa,_0x5d371f),_0x555509(_0x85b70,_0x182f89,_0xf61c9e,_0x182f89['notifyWith']))):(_0x49e6e3!==_0xf61c9e&&(_0x2418b0=void 0x0,_0x3a08be=[_0x38442b]),(_0x5d371f||_0x182f89['resolveWith'])(_0x2418b0,_0x3a08be));

}
},_0x3c1e18=_0x5d371f?_0x58a9ab:function(){
try{
_0x58a9ab();

}catch(_0x486246){
_0x348acf['Deferred']['exceptionHook']&&_0x348acf['Deferred']['exceptionHook'](_0x486246,_0x3c1e18['stackTrace']),_0x5beb33+0x1>=_0x85b70&&(_0x49e6e3!==_0x209afa&&(_0x2418b0=void 0x0,_0x3a08be=[_0x486246]),_0x182f89['rejectWith'](_0x2418b0,_0x3a08be));

}
};
_0x5beb33?_0x3c1e18():(_0x348acf['Deferred']['getStackHook']&&(_0x3c1e18['stackTrace']=_0x348acf['Deferred']['getStackHook']()),_0x14d36d['setTimeout'](_0x3c1e18));

};

}var _0x85b70=0x0;
return _0x348acf['Deferred'](function(_0x1aec81){
_0x258680[0x0][0x3]['add'](_0x555509(0x0,_0x1aec81,_0x348acf['isFunction'](_0x308260)?_0x308260:_0xf61c9e,_0x1aec81['notifyWith']));
_0x258680[0x1][0x3]['add'](_0x555509(0x0,_0x1aec81,_0x348acf['isFunction'](_0x124b70)?_0x124b70:_0xf61c9e));
_0x258680[0x2][0x3]['add'](_0x555509(0x0,_0x1aec81,_0x348acf['isFunction'](_0x3c7615)?_0x3c7615:_0x209afa));

})['promise']();

},'promise':function(_0x513530){
return null!=_0x513530?_0x348acf['extend'](_0x513530,_0x1b2686):_0x1b2686;

}
},_0x3181f9={

};
return _0x348acf['each'](_0x258680,function(_0x206cc3,_0x1f951c){
var _0x199a5d=_0x1f951c[0x2],_0x571559=_0x1f951c[0x5];
_0x1b2686[_0x1f951c[0x1]]=_0x199a5d['add'];
_0x571559&&_0x199a5d['add'](function(){
_0x5528d1=_0x571559;

},_0x258680[0x3-_0x206cc3][0x2]['disable'],_0x258680[0x0][0x2]['lock']);
_0x199a5d['add'](_0x1f951c[0x3]['fire']);
_0x3181f9[_0x1f951c[0x0]]=function(){
return _0x3181f9[_0x1f951c[0x0]+'With'](this===_0x3181f9?void 0x0:this,arguments),this;

};
_0x3181f9[_0x1f951c[0x0]+'With']=_0x199a5d['fireWith'];

}),_0x1b2686['promise'](_0x3181f9),_0x344866&&_0x344866['call'](_0x3181f9,_0x3181f9),_0x3181f9;

},'when':function(_0x2235e9){
var _0x223144=arguments['length'],_0x564549=_0x223144,_0x985b9e=Array(_0x564549),_0x135040=_0x598f2e['call'](arguments),_0x230d10=_0x348acf['Deferred'](),_0x1d852a=function(_0xf687cc){
return function(_0x23ab9e){
_0x985b9e[_0xf687cc]=this;
_0x135040[_0xf687cc]=0x1<arguments['length']?_0x598f2e['call'](arguments):_0x23ab9e;
--_0x223144||_0x230d10['resolveWith'](_0x985b9e,_0x135040);

};

};
if(0x1>=_0x223144&&(_0x1de762(_0x2235e9,_0x230d10['done'](_0x1d852a(_0x564549))['resolve'],_0x230d10['reject'],!_0x223144),'pending'===_0x230d10['state']()||_0x348acf['isFunction'](_0x135040[_0x564549]&&_0x135040[_0x564549]['then'])))return _0x230d10['then']();
for(;
_0x564549--;
)_0x1de762(_0x135040[_0x564549],_0x1d852a(_0x564549),_0x230d10['reject']);
return _0x230d10['promise']();

}
});
var _0x123273=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x348acf['Deferred']['exceptionHook']=function(_0x582f2a,_0x2afa5b){
_0x14d36d['console']&&_0x14d36d['console']['warn']&&_0x582f2a&&_0x123273['test'](_0x582f2a['name'])&&_0x14d36d['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x582f2a['message'],_0x582f2a['stack'],_0x2afa5b);

};
_0x348acf['readyException']=function(_0xb8818e){
_0x14d36d['setTimeout'](function(){
throw _0xb8818e;

});

};
var _0x3f6954=_0x348acf['Deferred']();
_0x348acf['fn']['ready']=function(_0x2049d7){
return _0x3f6954['then'](_0x2049d7)['catch'](function(_0x3928b9){
_0x348acf['readyException'](_0x3928b9);

}),this;

};
_0x348acf['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x48c020){
(!0x0===_0x48c020?--_0x348acf['readyWait']:_0x348acf['isReady'])||(_0x348acf['isReady']=!0x0,!0x0!==_0x48c020&&0x0<--_0x348acf['readyWait']||_0x3f6954['resolveWith'](_0x5399e,[_0x348acf]));

}
});
_0x348acf['ready']['then']=_0x3f6954['then'];
'complete'===_0x5399e['readyState']||'loading'!==_0x5399e['readyState']&&!_0x5399e['documentElement']['doScroll']?_0x14d36d['setTimeout'](_0x348acf['ready']):(_0x5399e['addEventListener']('DOMContentLoaded',_0x3576b1),_0x14d36d['addEventListener']('load',_0x3576b1));
var _0x479959=function(_0x23dd5a,_0x4f5167,_0x2d0ebe,_0x393301,_0x22de9d,_0x2c4625,_0x2776aa){
var _0x4e00cd=0x0,_0x6b1ecb=_0x23dd5a['length'],_0x4313be=null==_0x2d0ebe;
if('object'===_0x348acf['type'](_0x2d0ebe))for(_0x4e00cd in(_0x22de9d=!0x0,_0x2d0ebe))_0x479959(_0x23dd5a,_0x4f5167,_0x4e00cd,_0x2d0ebe[_0x4e00cd],!0x0,_0x2c4625,_0x2776aa);
else if(void 0x0!==_0x393301&&(_0x22de9d=!0x0,_0x348acf['isFunction'](_0x393301)||(_0x2776aa=!0x0),_0x4313be&&(_0x2776aa?(_0x4f5167['call'](_0x23dd5a,_0x393301),_0x4f5167=null):(_0x4313be=_0x4f5167,_0x4f5167=function(_0x5836a0,_0x3fb3cf,_0x2cae1f){
return _0x4313be['call'](_0x348acf(_0x5836a0),_0x2cae1f);

})),_0x4f5167))for(;
_0x4e00cd<_0x6b1ecb;
_0x4e00cd++)_0x4f5167(_0x23dd5a[_0x4e00cd],_0x2d0ebe,_0x2776aa?_0x393301:_0x393301['call'](_0x23dd5a[_0x4e00cd],_0x4e00cd,_0x4f5167(_0x23dd5a[_0x4e00cd],_0x2d0ebe)));
return _0x22de9d?_0x23dd5a:_0x4313be?_0x4f5167['call'](_0x23dd5a):_0x6b1ecb?_0x4f5167(_0x23dd5a[0x0],_0x2d0ebe):_0x2c4625;

},_0x4000c1=function(_0xc17f5b){
return 0x1===_0xc17f5b['nodeType']||0x9===_0xc17f5b['nodeType']||!+_0xc17f5b['nodeType'];

};
_0x40418e['uid']=0x1;
_0x40418e['prototype']={
'cache':function(_0x1bd18a){
var _0x5b281b=_0x1bd18a[this['expando']];
return _0x5b281b||(_0x5b281b={

},_0x4000c1(_0x1bd18a)&&(_0x1bd18a['nodeType']?_0x1bd18a[this['expando']]=_0x5b281b:Object['defineProperty'](_0x1bd18a,this['expando'],{
'value':_0x5b281b,'configurable':!0x0
}))),_0x5b281b;

},'set':function(_0x4d883c,_0xa6b6b4,_0x2490f5){
var _0x2c2f0c;
_0x4d883c=this['cache'](_0x4d883c);
if('string'==typeof _0xa6b6b4)_0x4d883c[_0x348acf['camelCase'](_0xa6b6b4)]=_0x2490f5;
else for(_0x2c2f0c in _0xa6b6b4)_0x4d883c[_0x348acf['camelCase'](_0x2c2f0c)]=_0xa6b6b4[_0x2c2f0c];
return _0x4d883c;

},'get':function(_0x35204b,_0x5f57f6){
return void 0x0===_0x5f57f6?this['cache'](_0x35204b):_0x35204b[this['expando']]&&_0x35204b[this['expando']][_0x348acf['camelCase'](_0x5f57f6)];

},'access':function(_0x10bf52,_0x27fb24,_0x54e930){
return void 0x0===_0x27fb24||_0x27fb24&&'string'==typeof _0x27fb24&&void 0x0===_0x54e930?this['get'](_0x10bf52,_0x27fb24):(this['set'](_0x10bf52,_0x27fb24,_0x54e930),void 0x0!==_0x54e930?_0x54e930:_0x27fb24);

},'remove':function(_0x2d21bf,_0x14bbaf){
var _0xb0925d,_0x28bf1d=_0x2d21bf[this['expando']];
if(void 0x0!==_0x28bf1d){
if(void 0x0!==_0x14bbaf){
Array['isArray'](_0x14bbaf)?_0x14bbaf=_0x14bbaf['map'](_0x348acf['camelCase']):(_0x14bbaf=_0x348acf['camelCase'](_0x14bbaf),_0x14bbaf=_0x14bbaf in _0x28bf1d?[_0x14bbaf]:_0x14bbaf['match'](_0x50626c)||[]);
for(_0xb0925d=_0x14bbaf['length'];
_0xb0925d--;
)delete _0x28bf1d[_0x14bbaf[_0xb0925d]];

}(void 0x0===_0x14bbaf||_0x348acf['isEmptyObject'](_0x28bf1d))&&(_0x2d21bf['nodeType']?_0x2d21bf[this['expando']]=void 0x0:delete _0x2d21bf[this['expando']]);

}
},'hasData':function(_0x3ee7a4){
_0x3ee7a4=_0x3ee7a4[this['expando']];
return void 0x0!==_0x3ee7a4&&!_0x348acf['isEmptyObject'](_0x3ee7a4);

}
};
var _0x438f4f=new _0x40418e(),_0x296bef=new _0x40418e(),_0x20fca3=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x15d934=/[A-Z]/g;
_0x348acf['extend']({
'hasData':function(_0x7eea49){
return _0x296bef['hasData'](_0x7eea49)||_0x438f4f['hasData'](_0x7eea49);

},'data':function(_0x30f30a,_0x562739,_0x2c7a0a){
return _0x296bef['access'](_0x30f30a,_0x562739,_0x2c7a0a);

},'removeData':function(_0x4ffc2f,_0x39b8c8){
_0x296bef['remove'](_0x4ffc2f,_0x39b8c8);

},'_data':function(_0x111c07,_0x5698ce,_0x43187c){
return _0x438f4f['access'](_0x111c07,_0x5698ce,_0x43187c);

},'_removeData':function(_0x44b30c,_0x2449b0){
_0x438f4f['remove'](_0x44b30c,_0x2449b0);

}
});
_0x348acf['fn']['extend']({
'data':function(_0xcd5545,_0x1ac713){
var _0x2cd8a9,_0x164ac6,_0xd7a4a,_0x7481cb=this[0x0],_0x4e0837=_0x7481cb&&_0x7481cb['attributes'];
if(void 0x0===_0xcd5545){
if(this['length']&&(_0xd7a4a=_0x296bef['get'](_0x7481cb),0x1===_0x7481cb['nodeType']&&!_0x438f4f['get'](_0x7481cb,'hasDataAttrs'))){
for(_0x2cd8a9=_0x4e0837['length'];
_0x2cd8a9--;
)_0x4e0837[_0x2cd8a9]&&(_0x164ac6=_0x4e0837[_0x2cd8a9]['name'],0x0===_0x164ac6['indexOf']('data-')&&(_0x164ac6=_0x348acf['camelCase'](_0x164ac6['slice'](0x5)),_0x30fb8f(_0x7481cb,_0x164ac6,_0xd7a4a[_0x164ac6])));
_0x438f4f['set'](_0x7481cb,'hasDataAttrs',!0x0);

}return _0xd7a4a;

}return'object'==typeof _0xcd5545?this['each'](function(){
_0x296bef['set'](this,_0xcd5545);

}):_0x479959(this,function(_0x18285d){
var _0x17a690;
if(_0x7481cb&&void 0x0===_0x18285d){
if((_0x17a690=_0x296bef['get'](_0x7481cb,_0xcd5545),void 0x0!==_0x17a690)||(_0x17a690=_0x30fb8f(_0x7481cb,_0xcd5545),void 0x0!==_0x17a690))return _0x17a690;

}else this['each'](function(){
_0x296bef['set'](this,_0xcd5545,_0x18285d);

});

},null,_0x1ac713,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x9804a1){
return this['each'](function(){
_0x296bef['remove'](this,_0x9804a1);

});

}
});
_0x348acf['extend']({
'queue':function(_0x3732d2,_0x1e5005,_0x18717f){
var _0x37622c;
if(_0x3732d2)return _0x1e5005=(_0x1e5005||'fx')+'queue',_0x37622c=_0x438f4f['get'](_0x3732d2,_0x1e5005),_0x18717f&&(!_0x37622c||Array['isArray'](_0x18717f)?_0x37622c=_0x438f4f['access'](_0x3732d2,_0x1e5005,_0x348acf['makeArray'](_0x18717f)):_0x37622c['push'](_0x18717f)),_0x37622c||[];

},'dequeue':function(_0x2e0ca7,_0x3c5fae){
_0x3c5fae=_0x3c5fae||'fx';
var _0xf3c3f6=_0x348acf['queue'](_0x2e0ca7,_0x3c5fae),_0x2d1292=_0xf3c3f6['length'],_0x3d97b6=_0xf3c3f6['shift'](),_0x5fc4ea=_0x348acf['_queueHooks'](_0x2e0ca7,_0x3c5fae),_0x1dd6b1=function(){
_0x348acf['dequeue'](_0x2e0ca7,_0x3c5fae);

};
'inprogress'===_0x3d97b6&&(_0x3d97b6=_0xf3c3f6['shift'](),_0x2d1292--);
_0x3d97b6&&('fx'===_0x3c5fae&&_0xf3c3f6['unshift']('inprogress'),delete _0x5fc4ea['stop'],_0x3d97b6['call'](_0x2e0ca7,_0x1dd6b1,_0x5fc4ea));
!_0x2d1292&&_0x5fc4ea&&_0x5fc4ea['empty']['fire']();

},'_queueHooks':function(_0x2797e7,_0x4b4318){
var _0x546975=_0x4b4318+'queueHooks';
return _0x438f4f['get'](_0x2797e7,_0x546975)||_0x438f4f['access'](_0x2797e7,_0x546975,{
'empty':_0x348acf['Callbacks']('once\x20memory')['add'](function(){
_0x438f4f['remove'](_0x2797e7,[_0x4b4318+'queue',_0x546975]);

})
});

}
});
_0x348acf['fn']['extend']({
'queue':function(_0x247223,_0x452d1c){
var _0x50ef46=0x2;
return'string'!=typeof _0x247223&&(_0x452d1c=_0x247223,_0x247223='fx',_0x50ef46--),arguments['length']<_0x50ef46?_0x348acf['queue'](this[0x0],_0x247223):void 0x0===_0x452d1c?this:this['each'](function(){
var _0x189d16=_0x348acf['queue'](this,_0x247223,_0x452d1c);
_0x348acf['_queueHooks'](this,_0x247223);
'fx'===_0x247223&&'inprogress'!==_0x189d16[0x0]&&_0x348acf['dequeue'](this,_0x247223);

});

},'dequeue':function(_0x4b68b0){
return this['each'](function(){
_0x348acf['dequeue'](this,_0x4b68b0);

});

},'clearQueue':function(_0x1c04a7){
return this['queue'](_0x1c04a7||'fx',[]);

},'promise':function(_0x32f162,_0x1f61e4){
var _0x252845,_0xf79270=0x1,_0x30f0e1=_0x348acf['Deferred'](),_0x4cee05=this,_0x506537=this['length'],_0x4074e2=function(){
--_0xf79270||_0x30f0e1['resolveWith'](_0x4cee05,[_0x4cee05]);

};
'string'!=typeof _0x32f162&&(_0x1f61e4=_0x32f162,_0x32f162=void 0x0);
for(_0x32f162=_0x32f162||'fx';
_0x506537--;
)(_0x252845=_0x438f4f['get'](_0x4cee05[_0x506537],_0x32f162+'queueHooks'))&&_0x252845['empty']&&(_0xf79270++,_0x252845['empty']['add'](_0x4074e2));
return _0x4074e2(),_0x30f0e1['promise'](_0x1f61e4);

}
});
var _0x2becdc=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x1e6c40=RegExp('^(?:([+-])=|)('+_0x2becdc+')([a-z%]*)$','i'),_0x2efecb=['Top','Right','Bottom','Left'],_0x2dadff=function(_0x4c1bbd,_0x48d5a3){
return _0x4c1bbd=_0x48d5a3||_0x4c1bbd,'none'===_0x4c1bbd['style']['display']||''===_0x4c1bbd['style']['display']&&_0x348acf['contains'](_0x4c1bbd['ownerDocument'],_0x4c1bbd)&&'none'===_0x348acf['css'](_0x4c1bbd,'display');

},_0x142d23=function(_0x3dbb3b,_0x343c93,_0x420d71,_0x5c009){
var _0x254a70,_0x20d715={

};
for(_0x254a70 in _0x343c93)_0x20d715[_0x254a70]=_0x3dbb3b['style'][_0x254a70],_0x3dbb3b['style'][_0x254a70]=_0x343c93[_0x254a70];
_0x420d71=_0x420d71['apply'](_0x3dbb3b,_0x5c009||[]);
for(_0x254a70 in _0x343c93)_0x3dbb3b['style'][_0x254a70]=_0x20d715[_0x254a70];
return _0x420d71;

},_0x38ddc0={

};
_0x348acf['fn']['extend']({
'show':function(){
return _0x1e4b69(this,!0x0);

},'hide':function(){
return _0x1e4b69(this);

},'toggle':function(_0x28983f){
return'boolean'==typeof _0x28983f?_0x28983f?this['show']():this['hide']():this['each'](function(){
_0x2dadff(this)?_0x348acf(this)['show']():_0x348acf(this)['hide']();

});

}
});
var _0x834dd0=/^(?:checkbox|radio)$/i,_0x11f49c=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x24709b=/^$|\/(?:java|ecma)script/i,_0x335fe4={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x335fe4['optgroup']=_0x335fe4['option'];
_0x335fe4['tbody']=_0x335fe4['tfoot']=_0x335fe4['colgroup']=_0x335fe4['caption']=_0x335fe4['thead'];
_0x335fe4['th']=_0x335fe4['td'];
var _0x448eb2=/<|&#?\w+;
/,_0x3e991c=_0x5399e['createDocumentFragment']()['appendChild'](_0x5399e['createElement']('div')),_0x9f0819=_0x5399e['createElement']('input');
_0x9f0819['setAttribute']('type','radio');
_0x9f0819['setAttribute']('checked','checked');
_0x9f0819['setAttribute']('name','t');
_0x3e991c['appendChild'](_0x9f0819);
_0x5ac6f7['checkClone']=_0x3e991c['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x3e991c['innerHTML']='<textarea>x</textarea>';
_0x5ac6f7['noCloneChecked']=!!_0x3e991c['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x4a6d9b=_0x5399e['documentElement'],_0x47ef14=/^key/,_0x2d9156=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0xbcd8a5=/^([^.]*)(?:\.(.+)|)/;
_0x348acf['event']={
'global':{

},'add':function(_0x23305d,_0x3e5d21,_0x12298c,_0x18104e,_0x335bfe){
var _0x1c0922,_0x30c48d,_0x1adb45,_0x1b4e94,_0x316b18,_0x5da6d9,_0x46cd95,_0x130a51,_0x3d6ed3,_0x420ec4;
if(_0x316b18=_0x438f4f['get'](_0x23305d)){
_0x12298c['handler']&&(_0x1c0922=_0x12298c,_0x12298c=_0x1c0922['handler'],_0x335bfe=_0x1c0922['selector']);
_0x335bfe&&_0x348acf['find']['matchesSelector'](_0x4a6d9b,_0x335bfe);
_0x12298c['guid']||(_0x12298c['guid']=_0x348acf['guid']++);
(_0x1b4e94=_0x316b18['events'])||(_0x1b4e94=_0x316b18['events']={

});
(_0x30c48d=_0x316b18['handle'])||(_0x30c48d=_0x316b18['handle']=function(_0x6ce109){
return'undefined'!=typeof _0x348acf&&_0x348acf['event']['triggered']!==_0x6ce109['type']?_0x348acf['event']['dispatch']['apply'](_0x23305d,arguments):void 0x0;

});
_0x3e5d21=(_0x3e5d21||'')['match'](_0x50626c)||[''];
for(_0x316b18=_0x3e5d21['length'];
_0x316b18--;
)_0x1adb45=_0xbcd8a5['exec'](_0x3e5d21[_0x316b18])||[],_0x3d6ed3=_0x420ec4=_0x1adb45[0x1],_0x1adb45=(_0x1adb45[0x2]||'')['split']('.')['sort'](),_0x3d6ed3&&(_0x46cd95=_0x348acf['event']['special'][_0x3d6ed3]||{

},_0x3d6ed3=(_0x335bfe?_0x46cd95['delegateType']:_0x46cd95['bindType'])||_0x3d6ed3,_0x46cd95=_0x348acf['event']['special'][_0x3d6ed3]||{

},_0x5da6d9=_0x348acf['extend']({
'type':_0x3d6ed3,'origType':_0x420ec4,'data':_0x18104e,'handler':_0x12298c,'guid':_0x12298c['guid'],'selector':_0x335bfe,'needsContext':_0x335bfe&&_0x348acf['expr']['match']['needsContext']['test'](_0x335bfe),'namespace':_0x1adb45['join']('.')
},_0x1c0922),(_0x130a51=_0x1b4e94[_0x3d6ed3])||(_0x130a51=_0x1b4e94[_0x3d6ed3]=[],_0x130a51['delegateCount']=0x0,_0x46cd95['setup']&&!0x1!==_0x46cd95['setup']['call'](_0x23305d,_0x18104e,_0x1adb45,_0x30c48d)||_0x23305d['addEventListener']&&_0x23305d['addEventListener'](_0x3d6ed3,_0x30c48d)),_0x46cd95['add']&&(_0x46cd95['add']['call'](_0x23305d,_0x5da6d9),_0x5da6d9['handler']['guid']||(_0x5da6d9['handler']['guid']=_0x12298c['guid'])),_0x335bfe?_0x130a51['splice'](_0x130a51['delegateCount']++,0x0,_0x5da6d9):_0x130a51['push'](_0x5da6d9),_0x348acf['event']['global'][_0x3d6ed3]=!0x0);

}
},'remove':function(_0xef223f,_0x14f02a,_0x1c3b87,_0x509adf,_0x31ebe4){
var _0x467c01,_0x581ff5,_0x2a1891,_0x12d023,_0x2e6a79,_0x137bc3,_0x21aa2d,_0x2eb5f0,_0x323b82,_0x3c1ccc,_0xb70988,_0x1be54d=_0x438f4f['hasData'](_0xef223f)&&_0x438f4f['get'](_0xef223f);
if(_0x1be54d&&(_0x12d023=_0x1be54d['events'])){
_0x14f02a=(_0x14f02a||'')['match'](_0x50626c)||[''];
for(_0x2e6a79=_0x14f02a['length'];
_0x2e6a79--;
)if(_0x2a1891=_0xbcd8a5['exec'](_0x14f02a[_0x2e6a79])||[],_0x323b82=_0xb70988=_0x2a1891[0x1],_0x3c1ccc=(_0x2a1891[0x2]||'')['split']('.')['sort'](),_0x323b82){
_0x21aa2d=_0x348acf['event']['special'][_0x323b82]||{

};
_0x323b82=(_0x509adf?_0x21aa2d['delegateType']:_0x21aa2d['bindType'])||_0x323b82;
_0x2eb5f0=_0x12d023[_0x323b82]||[];
_0x2a1891=_0x2a1891[0x2]&&RegExp('(^|\x5c.)'+_0x3c1ccc['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x581ff5=_0x467c01=_0x2eb5f0['length'];
_0x467c01--;
)_0x137bc3=_0x2eb5f0[_0x467c01],!_0x31ebe4&&_0xb70988!==_0x137bc3['origType']||_0x1c3b87&&_0x1c3b87['guid']!==_0x137bc3['guid']||_0x2a1891&&!_0x2a1891['test'](_0x137bc3['namespace'])||_0x509adf&&_0x509adf!==_0x137bc3['selector']&&('**'!==_0x509adf||!_0x137bc3['selector'])||(_0x2eb5f0['splice'](_0x467c01,0x1),_0x137bc3['selector']&&_0x2eb5f0['delegateCount']--,_0x21aa2d['remove']&&_0x21aa2d['remove']['call'](_0xef223f,_0x137bc3));
_0x581ff5&&!_0x2eb5f0['length']&&(_0x21aa2d['teardown']&&!0x1!==_0x21aa2d['teardown']['call'](_0xef223f,_0x3c1ccc,_0x1be54d['handle'])||_0x348acf['removeEvent'](_0xef223f,_0x323b82,_0x1be54d['handle']),delete _0x12d023[_0x323b82]);

}else for(_0x323b82 in _0x12d023)_0x348acf['event']['remove'](_0xef223f,_0x323b82+_0x14f02a[_0x2e6a79],_0x1c3b87,_0x509adf,!0x0);
_0x348acf['isEmptyObject'](_0x12d023)&&_0x438f4f['remove'](_0xef223f,'handle\x20events');

}
},'dispatch':function(_0x41e2cd){
var _0x949668=_0x348acf['event']['fix'](_0x41e2cd),_0x322b77,_0x240c76,_0x1b16dc,_0x4e89f5,_0x5ce67e,_0x247d0a,_0x450062=Array(arguments['length']);
_0x240c76=(_0x438f4f['get'](this,'events')||{

})[_0x949668['type']]||[];
var _0x50661e=_0x348acf['event']['special'][_0x949668['type']]||{

};
_0x450062[0x0]=_0x949668;
for(_0x322b77=0x1;
_0x322b77<arguments['length'];
_0x322b77++)_0x450062[_0x322b77]=arguments[_0x322b77];
if(_0x949668['delegateTarget']=this,!_0x50661e['preDispatch']||!0x1!==_0x50661e['preDispatch']['call'](this,_0x949668)){
_0x247d0a=_0x348acf['event']['handlers']['call'](this,_0x949668,_0x240c76);
for(_0x322b77=0x0;
(_0x4e89f5=_0x247d0a[_0x322b77++])&&!_0x949668['isPropagationStopped']();
){
_0x949668['currentTarget']=_0x4e89f5['elem'];
for(_0x240c76=0x0;
(_0x5ce67e=_0x4e89f5['handlers'][_0x240c76++])&&!_0x949668['isImmediatePropagationStopped']();
)_0x949668['rnamespace']&&!_0x949668['rnamespace']['test'](_0x5ce67e['namespace'])||(_0x949668['handleObj']=_0x5ce67e,_0x949668['data']=_0x5ce67e['data'],_0x1b16dc=((_0x348acf['event']['special'][_0x5ce67e['origType']]||{

})['handle']||_0x5ce67e['handler'])['apply'](_0x4e89f5['elem'],_0x450062),void 0x0!==_0x1b16dc&&!0x1===(_0x949668['result']=_0x1b16dc)&&(_0x949668['preventDefault'](),_0x949668['stopPropagation']()));

}return _0x50661e['postDispatch']&&_0x50661e['postDispatch']['call'](this,_0x949668),_0x949668['result'];

}
},'handlers':function(_0x40c83d,_0x45c4f0){
var _0x2b0896,_0x1f38dc,_0x280161,_0x4297b0,_0x45f32a,_0x33746e=[],_0x579e0c=_0x45c4f0['delegateCount'],_0x3b7213=_0x40c83d['target'];
if(_0x579e0c&&_0x3b7213['nodeType']&&!('click'===_0x40c83d['type']&&0x1<=_0x40c83d['button']))for(;
_0x3b7213!==this;
_0x3b7213=_0x3b7213['parentNode']||this)if(0x1===_0x3b7213['nodeType']&&('click'!==_0x40c83d['type']||!0x0!==_0x3b7213['disabled'])){
_0x4297b0=[];
_0x45f32a={

};
for(_0x2b0896=0x0;
_0x2b0896<_0x579e0c;
_0x2b0896++)_0x1f38dc=_0x45c4f0[_0x2b0896],_0x280161=_0x1f38dc['selector']+'\x20',void 0x0===_0x45f32a[_0x280161]&&(_0x45f32a[_0x280161]=_0x1f38dc['needsContext']?-0x1<_0x348acf(_0x280161,this)['index'](_0x3b7213):_0x348acf['find'](_0x280161,this,null,[_0x3b7213])['length']),_0x45f32a[_0x280161]&&_0x4297b0['push'](_0x1f38dc);
_0x4297b0['length']&&_0x33746e['push']({
'elem':_0x3b7213,'handlers':_0x4297b0
});

}return _0x3b7213=this,_0x579e0c<_0x45c4f0['length']&&_0x33746e['push']({
'elem':_0x3b7213,'handlers':_0x45c4f0['slice'](_0x579e0c)
}),_0x33746e;

},'addProp':function(_0x307c7b,_0xb384af){
Object['defineProperty'](_0x348acf['Event']['prototype'],_0x307c7b,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x348acf['isFunction'](_0xb384af)?function(){
if(this['originalEvent'])return _0xb384af(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x307c7b];

},'set':function(_0x2ab934){
Object['defineProperty'](this,_0x307c7b,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x2ab934
});

}
});

},'fix':function(_0x297572){
return _0x297572[_0x348acf['expando']]?_0x297572:new _0x348acf['Event'](_0x297572);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x5f43c9()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x5f43c9()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x402e46(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x15eea8){
return _0x402e46(_0x15eea8['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x45a38d){
void 0x0!==_0x45a38d['result']&&_0x45a38d['originalEvent']&&(_0x45a38d['originalEvent']['returnValue']=_0x45a38d['result']);

}
}
}
};
_0x348acf['removeEvent']=function(_0x2f0627,_0x5f5348,_0x4fffed){
_0x2f0627['removeEventListener']&&_0x2f0627['removeEventListener'](_0x5f5348,_0x4fffed);

};
_0x348acf['Event']=function(_0x108e20,_0x53e1d0){
return this instanceof _0x348acf['Event']?(_0x108e20&&_0x108e20['type']?(this['originalEvent']=_0x108e20,this['type']=_0x108e20['type'],this['isDefaultPrevented']=_0x108e20['defaultPrevented']||void 0x0===_0x108e20['defaultPrevented']&&!0x1===_0x108e20['returnValue']?_0x3b870d:_0x2ea4e4,this['target']=_0x108e20['target']&&0x3===_0x108e20['target']['nodeType']?_0x108e20['target']['parentNode']:_0x108e20['target'],this['currentTarget']=_0x108e20['currentTarget'],this['relatedTarget']=_0x108e20['relatedTarget']):this['type']=_0x108e20,_0x53e1d0&&_0x348acf['extend'](this,_0x53e1d0),this['timeStamp']=_0x108e20&&_0x108e20['timeStamp']||_0x348acf['now'](),void(this[_0x348acf['expando']]=!0x0)):new _0x348acf['Event'](_0x108e20,_0x53e1d0);

};
_0x348acf['Event']['prototype']={
'constructor':_0x348acf['Event'],'isDefaultPrevented':_0x2ea4e4,'isPropagationStopped':_0x2ea4e4,'isImmediatePropagationStopped':_0x2ea4e4,'isSimulated':!0x1,'preventDefault':function(){
var _0x3c97fd=this['originalEvent'];
this['isDefaultPrevented']=_0x3b870d;
_0x3c97fd&&!this['isSimulated']&&_0x3c97fd['preventDefault']();

},'stopPropagation':function(){
var _0x29e13a=this['originalEvent'];
this['isPropagationStopped']=_0x3b870d;
_0x29e13a&&!this['isSimulated']&&_0x29e13a['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x10631d=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x3b870d;
_0x10631d&&!this['isSimulated']&&_0x10631d['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x348acf['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x16a033){
var _0x2426b1=_0x16a033['button'];
return null==_0x16a033['which']&&_0x47ef14['test'](_0x16a033['type'])?null!=_0x16a033['charCode']?_0x16a033['charCode']:_0x16a033['keyCode']:!_0x16a033['which']&&void 0x0!==_0x2426b1&&_0x2d9156['test'](_0x16a033['type'])?0x1&_0x2426b1?0x1:0x2&_0x2426b1?0x3:0x4&_0x2426b1?0x2:0x0:_0x16a033['which'];

}
},_0x348acf['event']['addProp']);
_0x348acf['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x1602f3,_0x21ba19){
_0x348acf['event']['special'][_0x1602f3]={
'delegateType':_0x21ba19,'bindType':_0x21ba19,'handle':function(_0x43fdc8){
var _0x4855e1,_0x1c92e=_0x43fdc8['relatedTarget'],_0x4f5d36=_0x43fdc8['handleObj'];
return _0x1c92e&&(_0x1c92e===this||_0x348acf['contains'](this,_0x1c92e))||(_0x43fdc8['type']=_0x4f5d36['origType'],_0x4855e1=_0x4f5d36['handler']['apply'](this,arguments),_0x43fdc8['type']=_0x21ba19),_0x4855e1;

}
};

});
_0x348acf['fn']['extend']({
'on':function(_0x4cc93c,_0xefad97,_0x471e19,_0x17908a){
return _0x5b9c6b(this,_0x4cc93c,_0xefad97,_0x471e19,_0x17908a);

},'one':function(_0x555461,_0x424e5e,_0x53c720,_0x3fb311){
return _0x5b9c6b(this,_0x555461,_0x424e5e,_0x53c720,_0x3fb311,0x1);

},'off':function(_0x33b4b3,_0x1325a5,_0x330a7a){
var _0x343c07,_0x30a971;
if(_0x33b4b3&&_0x33b4b3['preventDefault']&&_0x33b4b3['handleObj'])return _0x343c07=_0x33b4b3['handleObj'],_0x348acf(_0x33b4b3['delegateTarget'])['off'](_0x343c07['namespace']?_0x343c07['origType']+'.'+_0x343c07['namespace']:_0x343c07['origType'],_0x343c07['selector'],_0x343c07['handler']),this;
if('object'==typeof _0x33b4b3){
for(_0x30a971 in _0x33b4b3)this['off'](_0x30a971,_0x1325a5,_0x33b4b3[_0x30a971]);
return this;

}return!0x1!==_0x1325a5&&'function'!=typeof _0x1325a5||(_0x330a7a=_0x1325a5,_0x1325a5=void 0x0),!0x1===_0x330a7a&&(_0x330a7a=_0x2ea4e4),this['each'](function(){
_0x348acf['event']['remove'](this,_0x33b4b3,_0x330a7a,_0x1325a5);

});

}
});
var _0x99f5a=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0xbf5703=/<script|<style|<link/i,_0x5152e1=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x2d4097=/^true\/(.*)/,_0x4a853d=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x348acf['extend']({
'htmlPrefilter':function(_0x63a97e){
return _0x63a97e['replace'](_0x99f5a,'<$1></$2>');

},'clone':function(_0x4c8140,_0x2e0db5,_0xcc879e){
var _0x22276a,_0x133d7c,_0x451b30,_0x42d7e2,_0x2680d9=_0x4c8140['cloneNode'](!0x0),_0x185d11=_0x348acf['contains'](_0x4c8140['ownerDocument'],_0x4c8140);
if(!_0x5ac6f7['noCloneChecked']&&!(0x1!==_0x4c8140['nodeType']&&0xb!==_0x4c8140['nodeType']||_0x348acf['isXMLDoc'](_0x4c8140))){
_0x42d7e2=_0x35a430(_0x2680d9);
_0x451b30=_0x35a430(_0x4c8140);
_0x22276a=0x0;
for(_0x133d7c=_0x451b30['length'];
_0x22276a<_0x133d7c;
_0x22276a++){
var _0x120681=_0x451b30[_0x22276a],_0xaeb4f0=_0x42d7e2[_0x22276a],_0x53f76f=_0xaeb4f0['nodeName']['toLowerCase']();
'input'===_0x53f76f&&_0x834dd0['test'](_0x120681['type'])?_0xaeb4f0['checked']=_0x120681['checked']:'input'!==_0x53f76f&&'textarea'!==_0x53f76f||(_0xaeb4f0['defaultValue']=_0x120681['defaultValue']);

}
}if(_0x2e0db5)if(_0xcc879e){
_0x451b30=_0x451b30||_0x35a430(_0x4c8140);
_0x42d7e2=_0x42d7e2||_0x35a430(_0x2680d9);
_0x22276a=0x0;
for(_0x133d7c=_0x451b30['length'];
_0x22276a<_0x133d7c;
_0x22276a++)_0x230fd9(_0x451b30[_0x22276a],_0x42d7e2[_0x22276a]);

}else _0x230fd9(_0x4c8140,_0x2680d9);
return _0x42d7e2=_0x35a430(_0x2680d9,'script'),0x0<_0x42d7e2['length']&&_0x19604f(_0x42d7e2,!_0x185d11&&_0x35a430(_0x4c8140,'script')),_0x2680d9;

},'cleanData':function(_0x20bc59){
for(var _0x428257,_0x5d819b,_0x504e37,_0x6bfcf7=_0x348acf['event']['special'],_0x29999a=0x0;
void 0x0!==(_0x5d819b=_0x20bc59[_0x29999a]);
_0x29999a++)if(_0x4000c1(_0x5d819b)){
if(_0x428257=_0x5d819b[_0x438f4f['expando']]){
if(_0x428257['events'])for(_0x504e37 in _0x428257['events'])_0x6bfcf7[_0x504e37]?_0x348acf['event']['remove'](_0x5d819b,_0x504e37):_0x348acf['removeEvent'](_0x5d819b,_0x504e37,_0x428257['handle']);
_0x5d819b[_0x438f4f['expando']]=void 0x0;

}_0x5d819b[_0x296bef['expando']]&&(_0x5d819b[_0x296bef['expando']]=void 0x0);

}
}
});
_0x348acf['fn']['extend']({
'detach':function(_0x234c34){
return _0x38da4b(this,_0x234c34,!0x0);

},'remove':function(_0x17c82c){
return _0x38da4b(this,_0x17c82c);

},'text':function(_0x1c75e9){
return _0x479959(this,function(_0x520849){
return void 0x0===_0x520849?_0x348acf['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x520849);

});

},null,_0x1c75e9,arguments['length']);

},'append':function(){
return _0x4c6144(this,arguments,function(_0x1f1f18){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x21df5c(this,_0x1f1f18)['appendChild'](_0x1f1f18);

});

},'prepend':function(){
return _0x4c6144(this,arguments,function(_0xc9bc00){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x45e112=_0x21df5c(this,_0xc9bc00);
_0x45e112['insertBefore'](_0xc9bc00,_0x45e112['firstChild']);

}
});

},'before':function(){
return _0x4c6144(this,arguments,function(_0x19f523){
this['parentNode']&&this['parentNode']['insertBefore'](_0x19f523,this);

});

},'after':function(){
return _0x4c6144(this,arguments,function(_0x317994){
this['parentNode']&&this['parentNode']['insertBefore'](_0x317994,this['nextSibling']);

});

},'empty':function(){
for(var _0x13b19f,_0x19706f=0x0;
null!=(_0x13b19f=this[_0x19706f]);
_0x19706f++)0x1===_0x13b19f['nodeType']&&(_0x348acf['cleanData'](_0x35a430(_0x13b19f,!0x1)),_0x13b19f['textContent']='');
return this;

},'clone':function(_0x298869,_0x21bbe8){
return _0x298869=null!=_0x298869&&_0x298869,_0x21bbe8=null==_0x21bbe8?_0x298869:_0x21bbe8,this['map'](function(){
return _0x348acf['clone'](this,_0x298869,_0x21bbe8);

});

},'html':function(_0x7a3d3d){
return _0x479959(this,function(_0x5e5b90){
var _0x5d09e1=this[0x0]||{

},_0x58efec=0x0,_0x35298c=this['length'];
if(void 0x0===_0x5e5b90&&0x1===_0x5d09e1['nodeType'])return _0x5d09e1['innerHTML'];
if('string'==typeof _0x5e5b90&&!_0xbf5703['test'](_0x5e5b90)&&!_0x335fe4[(_0x11f49c['exec'](_0x5e5b90)||['',''])[0x1]['toLowerCase']()]){
_0x5e5b90=_0x348acf['htmlPrefilter'](_0x5e5b90);
try{
for(;
_0x58efec<_0x35298c;
_0x58efec++)_0x5d09e1=this[_0x58efec]||{

},0x1===_0x5d09e1['nodeType']&&(_0x348acf['cleanData'](_0x35a430(_0x5d09e1,!0x1)),_0x5d09e1['innerHTML']=_0x5e5b90);
_0x5d09e1=0x0;

}catch(_0x1d79fb){

}
}_0x5d09e1&&this['empty']()['append'](_0x5e5b90);

},null,_0x7a3d3d,arguments['length']);

},'replaceWith':function(){
var _0x48c836=[];
return _0x4c6144(this,arguments,function(_0x3764c6){
var _0x393757=this['parentNode'];
0x0>_0x348acf['inArray'](this,_0x48c836)&&(_0x348acf['cleanData'](_0x35a430(this)),_0x393757&&_0x393757['replaceChild'](_0x3764c6,this));

},_0x48c836);

}
});
_0x348acf['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x2cbfe1,_0x1ce7a9){
_0x348acf['fn'][_0x2cbfe1]=function(_0x5cb75c){
for(var _0x2541d3=[],_0x591ffa=_0x348acf(_0x5cb75c),_0xa128a2=_0x591ffa['length']-0x1,_0x5a46f7=0x0;
_0x5a46f7<=_0xa128a2;
_0x5a46f7++)_0x5cb75c=_0x5a46f7===_0xa128a2?this:this['clone'](!0x0),_0x348acf(_0x591ffa[_0x5a46f7])[_0x1ce7a9](_0x5cb75c),_0x399951['apply'](_0x2541d3,_0x5cb75c['get']());
return this['pushStack'](_0x2541d3);

};

});
var _0x505259=/^margin/,_0x20f193=RegExp('^('+_0x2becdc+')(?!px)[a-z%]+$','i'),_0x486714=function(_0x5dcb21){
var _0x26917c=_0x5dcb21['ownerDocument']['defaultView'];
return _0x26917c&&_0x26917c['opener']||(_0x26917c=_0x14d36d),_0x26917c['getComputedStyle'](_0x5dcb21);

},_0x39bf17=function(){
if(_0x2d15d8){
_0x2d15d8['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x2d15d8['innerHTML']='';
_0x4a6d9b['appendChild'](_0x30b609);
var _0xc16876=_0x14d36d['getComputedStyle'](_0x2d15d8);
_0x2b0487='1%'!==_0xc16876['top'];
_0x288e15='2px'===_0xc16876['marginLeft'];
_0x31298f='4px'===_0xc16876['width'];
_0x2d15d8['style']['marginRight']='50%';
_0x56f76e='4px'===_0xc16876['marginRight'];
_0x4a6d9b['removeChild'](_0x30b609);
_0x2d15d8=null;

}
},_0x2b0487,_0x31298f,_0x56f76e,_0x288e15,_0x30b609=_0x5399e['createElement']('div'),_0x2d15d8=_0x5399e['createElement']('div');
_0x2d15d8['style']&&(_0x2d15d8['style']['backgroundClip']='content-box',_0x2d15d8['cloneNode'](!0x0)['style']['backgroundClip']='',_0x5ac6f7['clearCloneStyle']='content-box'===_0x2d15d8['style']['backgroundClip'],_0x30b609['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x30b609['appendChild'](_0x2d15d8),_0x348acf['extend'](_0x5ac6f7,{
'pixelPosition':function(){
return _0x39bf17(),_0x2b0487;

},'boxSizingReliable':function(){
return _0x39bf17(),_0x31298f;

},'pixelMarginRight':function(){
return _0x39bf17(),_0x56f76e;

},'reliableMarginLeft':function(){
return _0x39bf17(),_0x288e15;

}
}));
!0x0;
var _0xb71a0a=/^(none|table(?!-c[ea]).+)/,_0x4317b1=/^--/,_0x2375cc={
'position':'absolute','visibility':'hidden','display':'block'
},_0x32b58f={
'letterSpacing':'0','fontWeight':'400'
},_0x5d9b94=['Webkit','Moz','ms'],_0x519822=_0x5399e['createElement']('div')['style'];
_0x348acf['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x50973a,_0x21a06e){
if(_0x21a06e){
var _0x36d11f=_0x4d6ff0(_0x50973a,'opacity');
return''===_0x36d11f?'1':_0x36d11f;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x5e52c0,_0x37f395,_0xeae04f,_0x213c30){
if(_0x5e52c0&&0x3!==_0x5e52c0['nodeType']&&0x8!==_0x5e52c0['nodeType']&&_0x5e52c0['style']){
var _0x2f2387,_0xffe847,_0x4c8450,_0x380bab=_0x348acf['camelCase'](_0x37f395),_0xe7fe56=_0x4317b1['test'](_0x37f395),_0x1492d6=_0x5e52c0['style'];
return _0xe7fe56||(_0x37f395=_0x44859b(_0x380bab)),_0x4c8450=_0x348acf['cssHooks'][_0x37f395]||_0x348acf['cssHooks'][_0x380bab],void 0x0===_0xeae04f?_0x4c8450&&'get'in _0x4c8450&&void 0x0!==(_0x2f2387=_0x4c8450['get'](_0x5e52c0,!0x1,_0x213c30))?_0x2f2387:_0x1492d6[_0x37f395]:(_0xffe847=typeof _0xeae04f,'string'===_0xffe847&&(_0x2f2387=_0x1e6c40['exec'](_0xeae04f))&&_0x2f2387[0x1]&&(_0xeae04f=_0x50b0e3(_0x5e52c0,_0x37f395,_0x2f2387),_0xffe847='number'),null!=_0xeae04f&&_0xeae04f===_0xeae04f&&('number'===_0xffe847&&(_0xeae04f+=_0x2f2387&&_0x2f2387[0x3]||(_0x348acf['cssNumber'][_0x380bab]?'':'px')),_0x5ac6f7['clearCloneStyle']||''!==_0xeae04f||0x0!==_0x37f395['indexOf']('background')||(_0x1492d6[_0x37f395]='inherit'),_0x4c8450&&'set'in _0x4c8450&&void 0x0===(_0xeae04f=_0x4c8450['set'](_0x5e52c0,_0xeae04f,_0x213c30))||(_0xe7fe56?_0x1492d6['setProperty'](_0x37f395,_0xeae04f):_0x1492d6[_0x37f395]=_0xeae04f)),void 0x0);

}
},'css':function(_0x440092,_0x2192fc,_0x4d8fe8,_0x43a551){
var _0x5b74ee,_0x53517b,_0x418cbd,_0x26438e=_0x348acf['camelCase'](_0x2192fc);
return _0x4317b1['test'](_0x2192fc)||(_0x2192fc=_0x44859b(_0x26438e)),_0x418cbd=_0x348acf['cssHooks'][_0x2192fc]||_0x348acf['cssHooks'][_0x26438e],_0x418cbd&&'get'in _0x418cbd&&(_0x5b74ee=_0x418cbd['get'](_0x440092,!0x0,_0x4d8fe8)),void 0x0===_0x5b74ee&&(_0x5b74ee=_0x4d6ff0(_0x440092,_0x2192fc,_0x43a551)),'normal'===_0x5b74ee&&_0x2192fc in _0x32b58f&&(_0x5b74ee=_0x32b58f[_0x2192fc]),''===_0x4d8fe8||_0x4d8fe8?(_0x53517b=parseFloat(_0x5b74ee),!0x0===_0x4d8fe8||isFinite(_0x53517b)?_0x53517b||0x0:_0x5b74ee):_0x5b74ee;

}
});
_0x348acf['each'](['height','width'],function(_0x1c863e,_0x8055c5){
_0x348acf['cssHooks'][_0x8055c5]={
'get':function(_0x2b2f91,_0x5c6ee7,_0x54a689){
if(_0x5c6ee7)return!_0xb71a0a['test'](_0x348acf['css'](_0x2b2f91,'display'))||_0x2b2f91['getClientRects']()['length']&&_0x2b2f91['getBoundingClientRect']()['width']?_0x2cd998(_0x2b2f91,_0x8055c5,_0x54a689):_0x142d23(_0x2b2f91,_0x2375cc,function(){
return _0x2cd998(_0x2b2f91,_0x8055c5,_0x54a689);

});

},'set':function(_0x338a77,_0x21b740,_0x167e93){
var _0x1db198,_0x2221ac=_0x167e93&&_0x486714(_0x338a77);
_0x167e93=_0x167e93&&_0x459edb(_0x338a77,_0x8055c5,_0x167e93,'border-box'===_0x348acf['css'](_0x338a77,'boxSizing',!0x1,_0x2221ac),_0x2221ac);
return _0x167e93&&(_0x1db198=_0x1e6c40['exec'](_0x21b740))&&'px'!==(_0x1db198[0x3]||'px')&&(_0x338a77['style'][_0x8055c5]=_0x21b740,_0x21b740=_0x348acf['css'](_0x338a77,_0x8055c5)),_0x42c92b(_0x338a77,_0x21b740,_0x167e93);

}
};

});
_0x348acf['cssHooks']['marginLeft']=_0x3f4450(_0x5ac6f7['reliableMarginLeft'],function(_0x395bf5,_0x478d6a){
if(_0x478d6a)return(parseFloat(_0x4d6ff0(_0x395bf5,'marginLeft'))||_0x395bf5['getBoundingClientRect']()['left']-_0x142d23(_0x395bf5,{
'marginLeft':0x0
},function(){
return _0x395bf5['getBoundingClientRect']()['left'];

}))+'px';

});
_0x348acf['each']({
'margin':'','padding':'','border':'Width'
},function(_0x2bbce6,_0x27472e){
_0x348acf['cssHooks'][_0x2bbce6+_0x27472e]={
'expand':function(_0x4736b9){
var _0x59049f=0x0,_0x5ea5d4={

};
for(_0x4736b9='string'==typeof _0x4736b9?_0x4736b9['split']('\x20'):[_0x4736b9];
0x4>_0x59049f;
_0x59049f++)_0x5ea5d4[_0x2bbce6+_0x2efecb[_0x59049f]+_0x27472e]=_0x4736b9[_0x59049f]||_0x4736b9[_0x59049f-0x2]||_0x4736b9[0x0];
return _0x5ea5d4;

}
};
_0x505259['test'](_0x2bbce6)||(_0x348acf['cssHooks'][_0x2bbce6+_0x27472e]['set']=_0x42c92b);

});
_0x348acf['fn']['extend']({
'css':function(_0x20e45e,_0x4c120b){
return _0x479959(this,function(_0x235f85,_0x481f5c,_0x5c9105){
var _0x2750c7,_0xb01822={

},_0x34b174=0x0;
if(Array['isArray'](_0x481f5c)){
_0x5c9105=_0x486714(_0x235f85);
for(_0x2750c7=_0x481f5c['length'];
_0x34b174<_0x2750c7;
_0x34b174++)_0xb01822[_0x481f5c[_0x34b174]]=_0x348acf['css'](_0x235f85,_0x481f5c[_0x34b174],!0x1,_0x5c9105);
return _0xb01822;

}return void 0x0!==_0x5c9105?_0x348acf['style'](_0x235f85,_0x481f5c,_0x5c9105):_0x348acf['css'](_0x235f85,_0x481f5c);

},_0x20e45e,_0x4c120b,0x1<arguments['length']);

}
});
_0x348acf['Tween']=_0x317a2b;
_0x317a2b['prototype']={
'constructor':_0x317a2b,'init':function(_0x3cf025,_0x16c7a3,_0x5aaf9f,_0x3fc151,_0x23ea54,_0x50ed87){
this['elem']=_0x3cf025;
this['prop']=_0x5aaf9f;
this['easing']=_0x23ea54||_0x348acf['easing']['_default'];
this['options']=_0x16c7a3;
this['start']=this['now']=this['cur']();
this['end']=_0x3fc151;
this['unit']=_0x50ed87||(_0x348acf['cssNumber'][_0x5aaf9f]?'':'px');

},'cur':function(){
var _0x37d6f1=_0x317a2b['propHooks'][this['prop']];
return _0x37d6f1&&_0x37d6f1['get']?_0x37d6f1['get'](this):_0x317a2b['propHooks']['_default']['get'](this);

},'run':function(_0x33411b){
var _0xb5fdab,_0x5d79e9=_0x317a2b['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0xb5fdab=_0x348acf['easing'][this['easing']](_0x33411b,this['options']['duration']*_0x33411b,0x0,0x1,this['options']['duration']):this['pos']=_0xb5fdab=_0x33411b,this['now']=(this['end']-this['start'])*_0xb5fdab+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x5d79e9&&_0x5d79e9['set']?_0x5d79e9['set'](this):_0x317a2b['propHooks']['_default']['set'](this),this;

}
};
_0x317a2b['prototype']['init']['prototype']=_0x317a2b['prototype'];
_0x317a2b['propHooks']={
'_default':{
'get':function(_0x2b3b54){
var _0x8ef059;
return 0x1!==_0x2b3b54['elem']['nodeType']||null!=_0x2b3b54['elem'][_0x2b3b54['prop']]&&null==_0x2b3b54['elem']['style'][_0x2b3b54['prop']]?_0x2b3b54['elem'][_0x2b3b54['prop']]:(_0x8ef059=_0x348acf['css'](_0x2b3b54['elem'],_0x2b3b54['prop'],''),_0x8ef059&&'auto'!==_0x8ef059?_0x8ef059:0x0);

},'set':function(_0xd9644d){
_0x348acf['fx']['step'][_0xd9644d['prop']]?_0x348acf['fx']['step'][_0xd9644d['prop']](_0xd9644d):0x1!==_0xd9644d['elem']['nodeType']||null==_0xd9644d['elem']['style'][_0x348acf['cssProps'][_0xd9644d['prop']]]&&!_0x348acf['cssHooks'][_0xd9644d['prop']]?_0xd9644d['elem'][_0xd9644d['prop']]=_0xd9644d['now']:_0x348acf['style'](_0xd9644d['elem'],_0xd9644d['prop'],_0xd9644d['now']+_0xd9644d['unit']);

}
}
};
_0x317a2b['propHooks']['scrollTop']=_0x317a2b['propHooks']['scrollLeft']={
'set':function(_0x19e84a){
_0x19e84a['elem']['nodeType']&&_0x19e84a['elem']['parentNode']&&(_0x19e84a['elem'][_0x19e84a['prop']]=_0x19e84a['now']);

}
};
_0x348acf['easing']={
'linear':function(_0x26115d){
return _0x26115d;

},'swing':function(_0x4e60d6){
return 0.5-Math['cos'](_0x4e60d6*Math['PI'])/0x2;

},'_default':'swing'
};
_0x348acf['fx']=_0x317a2b['prototype']['init'];
_0x348acf['fx']['step']={

};
var _0xeaa5bc,_0x555080,_0x2d2fab=/^(?:toggle|show|hide)$/,_0x2e3fc0=/queueHooks$/;
_0x348acf['Animation']=_0x348acf['extend'](_0x550634,{
'tweeners':{
'*':[function(_0x4a2aef,_0xadd68){
var _0x7a8a97=this['createTween'](_0x4a2aef,_0xadd68);
return _0x50b0e3(_0x7a8a97['elem'],_0x4a2aef,_0x1e6c40['exec'](_0xadd68),_0x7a8a97),_0x7a8a97;

}]
},'tweener':function(_0x57ebc9,_0x4c8f74){
_0x348acf['isFunction'](_0x57ebc9)?(_0x4c8f74=_0x57ebc9,_0x57ebc9=['*']):_0x57ebc9=_0x57ebc9['match'](_0x50626c);
for(var _0x26defb,_0x5dc090=0x0,_0x56aa41=_0x57ebc9['length'];
_0x5dc090<_0x56aa41;
_0x5dc090++)_0x26defb=_0x57ebc9[_0x5dc090],_0x550634['tweeners'][_0x26defb]=_0x550634['tweeners'][_0x26defb]||[],_0x550634['tweeners'][_0x26defb]['unshift'](_0x4c8f74);

},'prefilters':[function(_0x371e6a,_0x1eb2fb,_0x1ac469){
var _0x24a972,_0x3a7a6e,_0x542ca7,_0x4cd4fc,_0x302247,_0x1f3ca7,_0x417a45,_0x3824a5,_0x2adc34='width'in _0x1eb2fb||'height'in _0x1eb2fb,_0x25d236=this,_0x1b61e0={

},_0x3afc9c=_0x371e6a['style'],_0x21fdb1=_0x371e6a['nodeType']&&_0x2dadff(_0x371e6a),_0x53e294=_0x438f4f['get'](_0x371e6a,'fxshow');
_0x1ac469['queue']||(_0x4cd4fc=_0x348acf['_queueHooks'](_0x371e6a,'fx'),null==_0x4cd4fc['unqueued']&&(_0x4cd4fc['unqueued']=0x0,_0x302247=_0x4cd4fc['empty']['fire'],_0x4cd4fc['empty']['fire']=function(){
_0x4cd4fc['unqueued']||_0x302247();

}),_0x4cd4fc['unqueued']++,_0x25d236['always'](function(){
_0x25d236['always'](function(){
_0x4cd4fc['unqueued']--;
_0x348acf['queue'](_0x371e6a,'fx')['length']||_0x4cd4fc['empty']['fire']();

});

}));
for(_0x24a972 in _0x1eb2fb)if(_0x3a7a6e=_0x1eb2fb[_0x24a972],_0x2d2fab['test'](_0x3a7a6e)){
if(delete _0x1eb2fb[_0x24a972],_0x542ca7=_0x542ca7||'toggle'===_0x3a7a6e,_0x3a7a6e===(_0x21fdb1?'hide':'show')){
if('show'!==_0x3a7a6e||!_0x53e294||void 0x0===_0x53e294[_0x24a972])continue;
_0x21fdb1=!0x0;

}_0x1b61e0[_0x24a972]=_0x53e294&&_0x53e294[_0x24a972]||_0x348acf['style'](_0x371e6a,_0x24a972);

}if(_0x1f3ca7=!_0x348acf['isEmptyObject'](_0x1eb2fb),_0x1f3ca7||!_0x348acf['isEmptyObject'](_0x1b61e0))for(_0x24a972 in(_0x2adc34&&0x1===_0x371e6a['nodeType']&&(_0x1ac469['overflow']=[_0x3afc9c['overflow'],_0x3afc9c['overflowX'],_0x3afc9c['overflowY']],_0x417a45=_0x53e294&&_0x53e294['display'],null==_0x417a45&&(_0x417a45=_0x438f4f['get'](_0x371e6a,'display')),_0x3824a5=_0x348acf['css'](_0x371e6a,'display'),'none'===_0x3824a5&&(_0x417a45?_0x3824a5=_0x417a45:(_0x1e4b69([_0x371e6a],!0x0),_0x417a45=_0x371e6a['style']['display']||_0x417a45,_0x3824a5=_0x348acf['css'](_0x371e6a,'display'),_0x1e4b69([_0x371e6a]))),('inline'===_0x3824a5||'inline-block'===_0x3824a5&&null!=_0x417a45)&&'none'===_0x348acf['css'](_0x371e6a,'float')&&(_0x1f3ca7||(_0x25d236['done'](function(){
_0x3afc9c['display']=_0x417a45;

}),null==_0x417a45&&(_0x3824a5=_0x3afc9c['display'],_0x417a45='none'===_0x3824a5?'':_0x3824a5)),_0x3afc9c['display']='inline-block')),_0x1ac469['overflow']&&(_0x3afc9c['overflow']='hidden',_0x25d236['always'](function(){
_0x3afc9c['overflow']=_0x1ac469['overflow'][0x0];
_0x3afc9c['overflowX']=_0x1ac469['overflow'][0x1];
_0x3afc9c['overflowY']=_0x1ac469['overflow'][0x2];

})),_0x1f3ca7=!0x1,_0x1b61e0))_0x1f3ca7||(_0x53e294?'hidden'in _0x53e294&&(_0x21fdb1=_0x53e294['hidden']):_0x53e294=_0x438f4f['access'](_0x371e6a,'fxshow',{
'display':_0x417a45
}),_0x542ca7&&(_0x53e294['hidden']=!_0x21fdb1),_0x21fdb1&&_0x1e4b69([_0x371e6a],!0x0),_0x25d236['done'](function(){
_0x21fdb1||_0x1e4b69([_0x371e6a]);
_0x438f4f['remove'](_0x371e6a,'fxshow');
for(_0x24a972 in _0x1b61e0)_0x348acf['style'](_0x371e6a,_0x24a972,_0x1b61e0[_0x24a972]);

})),_0x1f3ca7=_0x1d54cf(_0x21fdb1?_0x53e294[_0x24a972]:0x0,_0x24a972,_0x25d236),_0x24a972 in _0x53e294||(_0x53e294[_0x24a972]=_0x1f3ca7['start'],_0x21fdb1&&(_0x1f3ca7['end']=_0x1f3ca7['start'],_0x1f3ca7['start']=0x0));

}],'prefilter':function(_0x25a6aa,_0x2bbe7c){
_0x2bbe7c?_0x550634['prefilters']['unshift'](_0x25a6aa):_0x550634['prefilters']['push'](_0x25a6aa);

}
});
_0x348acf['speed']=function(_0x4bcbdd,_0x112965,_0x187786){
var _0x563c55=_0x4bcbdd&&'object'==typeof _0x4bcbdd?_0x348acf['extend']({

},_0x4bcbdd):{
'complete':_0x187786||!_0x187786&&_0x112965||_0x348acf['isFunction'](_0x4bcbdd)&&_0x4bcbdd,'duration':_0x4bcbdd,'easing':_0x187786&&_0x112965||_0x112965&&!_0x348acf['isFunction'](_0x112965)&&_0x112965
};
return _0x348acf['fx']['off']?_0x563c55['duration']=0x0:'number'!=typeof _0x563c55['duration']&&(_0x563c55['duration']in _0x348acf['fx']['speeds']?_0x563c55['duration']=_0x348acf['fx']['speeds'][_0x563c55['duration']]:_0x563c55['duration']=_0x348acf['fx']['speeds']['_default']),null!=_0x563c55['queue']&&!0x0!==_0x563c55['queue']||(_0x563c55['queue']='fx'),_0x563c55['old']=_0x563c55['complete'],_0x563c55['complete']=function(){
_0x348acf['isFunction'](_0x563c55['old'])&&_0x563c55['old']['call'](this);
_0x563c55['queue']&&_0x348acf['dequeue'](this,_0x563c55['queue']);

},_0x563c55;

};
_0x348acf['fn']['extend']({
'fadeTo':function(_0x1f5f76,_0x5e3340,_0x206dc7,_0x2deb17){
return this['filter'](_0x2dadff)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x5e3340
},_0x1f5f76,_0x206dc7,_0x2deb17);

},'animate':function(_0x5d5d68,_0x384d61,_0x15a8dd,_0x20fcc4){
var _0x3a0fe3=_0x348acf['isEmptyObject'](_0x5d5d68),_0x32eb10=_0x348acf['speed'](_0x384d61,_0x15a8dd,_0x20fcc4);
_0x384d61=function(){
var _0x4538fe=_0x550634(this,_0x348acf['extend']({

},_0x5d5d68),_0x32eb10);
(_0x3a0fe3||_0x438f4f['get'](this,'finish'))&&_0x4538fe['stop'](!0x0);

};
return _0x384d61['finish']=_0x384d61,_0x3a0fe3||!0x1===_0x32eb10['queue']?this['each'](_0x384d61):this['queue'](_0x32eb10['queue'],_0x384d61);

},'stop':function(_0x46f994,_0xe90a4d,_0x2a08c9){
var _0x1ffe41=function(_0x149189){
var _0x182188=_0x149189['stop'];
delete _0x149189['stop'];
_0x182188(_0x2a08c9);

};
return'string'!=typeof _0x46f994&&(_0x2a08c9=_0xe90a4d,_0xe90a4d=_0x46f994,_0x46f994=void 0x0),_0xe90a4d&&!0x1!==_0x46f994&&this['queue'](_0x46f994||'fx',[]),this['each'](function(){
var _0x831696=!0x0,_0x5c3b87=null!=_0x46f994&&_0x46f994+'queueHooks',_0x2cf4c1=_0x348acf['timers'],_0x532cf9=_0x438f4f['get'](this);
if(_0x5c3b87)_0x532cf9[_0x5c3b87]&&_0x532cf9[_0x5c3b87]['stop']&&_0x1ffe41(_0x532cf9[_0x5c3b87]);
else for(_0x5c3b87 in _0x532cf9)_0x532cf9[_0x5c3b87]&&_0x532cf9[_0x5c3b87]['stop']&&_0x2e3fc0['test'](_0x5c3b87)&&_0x1ffe41(_0x532cf9[_0x5c3b87]);
for(_0x5c3b87=_0x2cf4c1['length'];
_0x5c3b87--;
)_0x2cf4c1[_0x5c3b87]['elem']!==this||null!=_0x46f994&&_0x2cf4c1[_0x5c3b87]['queue']!==_0x46f994||(_0x2cf4c1[_0x5c3b87]['anim']['stop'](_0x2a08c9),_0x831696=!0x1,_0x2cf4c1['splice'](_0x5c3b87,0x1));
!_0x831696&&_0x2a08c9||_0x348acf['dequeue'](this,_0x46f994);

});

},'finish':function(_0x157801){
return!0x1!==_0x157801&&(_0x157801=_0x157801||'fx'),this['each'](function(){
var _0x437bdb,_0x4d481a=_0x438f4f['get'](this),_0x4e5d73=_0x4d481a[_0x157801+'queue'];
_0x437bdb=_0x4d481a[_0x157801+'queueHooks'];
var _0x4ef99a=_0x348acf['timers'],_0x292578=_0x4e5d73?_0x4e5d73['length']:0x0;
_0x4d481a['finish']=!0x0;
_0x348acf['queue'](this,_0x157801,[]);
_0x437bdb&&_0x437bdb['stop']&&_0x437bdb['stop']['call'](this,!0x0);
for(_0x437bdb=_0x4ef99a['length'];
_0x437bdb--;
)_0x4ef99a[_0x437bdb]['elem']===this&&_0x4ef99a[_0x437bdb]['queue']===_0x157801&&(_0x4ef99a[_0x437bdb]['anim']['stop'](!0x0),_0x4ef99a['splice'](_0x437bdb,0x1));
for(_0x437bdb=0x0;
_0x437bdb<_0x292578;
_0x437bdb++)_0x4e5d73[_0x437bdb]&&_0x4e5d73[_0x437bdb]['finish']&&_0x4e5d73[_0x437bdb]['finish']['call'](this);
delete _0x4d481a['finish'];

});

}
});
_0x348acf['each'](['toggle','show','hide'],function(_0x4b61e2,_0x4c7c21){
var _0x116753=_0x348acf['fn'][_0x4c7c21];
_0x348acf['fn'][_0x4c7c21]=function(_0x7f0e9e,_0x1ee7dc,_0x317afc){
return null==_0x7f0e9e||'boolean'==typeof _0x7f0e9e?_0x116753['apply'](this,arguments):this['animate'](_0x4d8b9f(_0x4c7c21,!0x0),_0x7f0e9e,_0x1ee7dc,_0x317afc);

};

});
_0x348acf['each']({
'slideDown':_0x4d8b9f('show'),'slideUp':_0x4d8b9f('hide'),'slideToggle':_0x4d8b9f('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x4255e0,_0x51fdcc){
_0x348acf['fn'][_0x4255e0]=function(_0x2a8831,_0x4eafdc,_0x383a77){
return this['animate'](_0x51fdcc,_0x2a8831,_0x4eafdc,_0x383a77);

};

});
_0x348acf['timers']=[];
_0x348acf['fx']['tick']=function(){
var _0x43dae6,_0xe6f567=0x0,_0x157695=_0x348acf['timers'];
for(_0xeaa5bc=_0x348acf['now']();
_0xe6f567<_0x157695['length'];
_0xe6f567++)_0x43dae6=_0x157695[_0xe6f567],_0x43dae6()||_0x157695[_0xe6f567]!==_0x43dae6||_0x157695['splice'](_0xe6f567--,0x1);
_0x157695['length']||_0x348acf['fx']['stop']();
_0xeaa5bc=void 0x0;

};
_0x348acf['fx']['timer']=function(_0x456394){
_0x348acf['timers']['push'](_0x456394);
_0x348acf['fx']['start']();

};
_0x348acf['fx']['interval']=0xd;
_0x348acf['fx']['start']=function(){
_0x555080||(_0x555080=!0x0,_0xec9cb3());

};
_0x348acf['fx']['stop']=function(){
_0x555080=null;

};
_0x348acf['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x348acf['fn']['delay']=function(_0x30a69f,_0x4b507c){
return _0x30a69f=_0x348acf['fx']?_0x348acf['fx']['speeds'][_0x30a69f]||_0x30a69f:_0x30a69f,_0x4b507c=_0x4b507c||'fx',this['queue'](_0x4b507c,function(_0x51abe3,_0x1aaae5){
var _0x4e2568=_0x14d36d['setTimeout'](_0x51abe3,_0x30a69f);
_0x1aaae5['stop']=function(){
_0x14d36d['clearTimeout'](_0x4e2568);

};

});

};
var _0x191b83=_0x5399e['createElement']('input'),_0x351324=_0x5399e['createElement']('select')['appendChild'](_0x5399e['createElement']('option'));
_0x191b83['type']='checkbox';
_0x5ac6f7['checkOn']=''!==_0x191b83['value'];
_0x5ac6f7['optSelected']=_0x351324['selected'];
_0x191b83=_0x5399e['createElement']('input');
_0x191b83['value']='t';
_0x191b83['type']='radio';
_0x5ac6f7['radioValue']='t'===_0x191b83['value'];
var _0x3e331f,_0x2e0c7c=_0x348acf['expr']['attrHandle'];
_0x348acf['fn']['extend']({
'attr':function(_0x5b3674,_0x1ffdc3){
return _0x479959(this,_0x348acf['attr'],_0x5b3674,_0x1ffdc3,0x1<arguments['length']);

},'removeAttr':function(_0x256e9b){
return this['each'](function(){
_0x348acf['removeAttr'](this,_0x256e9b);

});

}
});
_0x348acf['extend']({
'attr':function(_0x51549c,_0x25cf37,_0x55c288){
var _0x46d8ab,_0x261a92,_0x5cfddf=_0x51549c['nodeType'];
if(0x3!==_0x5cfddf&&0x8!==_0x5cfddf&&0x2!==_0x5cfddf)return'undefined'==typeof _0x51549c['getAttribute']?_0x348acf['prop'](_0x51549c,_0x25cf37,_0x55c288):(0x1===_0x5cfddf&&_0x348acf['isXMLDoc'](_0x51549c)||(_0x261a92=_0x348acf['attrHooks'][_0x25cf37['toLowerCase']()]||(_0x348acf['expr']['match']['bool']['test'](_0x25cf37)?_0x3e331f:void 0x0)),void 0x0!==_0x55c288?null===_0x55c288?void _0x348acf['removeAttr'](_0x51549c,_0x25cf37):_0x261a92&&'set'in _0x261a92&&void 0x0!==(_0x46d8ab=_0x261a92['set'](_0x51549c,_0x55c288,_0x25cf37))?_0x46d8ab:(_0x51549c['setAttribute'](_0x25cf37,_0x55c288+''),_0x55c288):_0x261a92&&'get'in _0x261a92&&null!==(_0x46d8ab=_0x261a92['get'](_0x51549c,_0x25cf37))?_0x46d8ab:(_0x46d8ab=_0x348acf['find']['attr'](_0x51549c,_0x25cf37),null==_0x46d8ab?void 0x0:_0x46d8ab));

},'attrHooks':{
'type':{
'set':function(_0x5145b0,_0x3ac235){
if(!_0x5ac6f7['radioValue']&&'radio'===_0x3ac235&&_0x402e46(_0x5145b0,'input')){
var _0x544644=_0x5145b0['value'];
return _0x5145b0['setAttribute']('type',_0x3ac235),_0x544644&&(_0x5145b0['value']=_0x544644),_0x3ac235;

}
}
}
},'removeAttr':function(_0x141f74,_0x509696){
var _0x7413b3,_0x5ad535=0x0,_0x244c71=_0x509696&&_0x509696['match'](_0x50626c);
if(_0x244c71&&0x1===_0x141f74['nodeType'])for(;
_0x7413b3=_0x244c71[_0x5ad535++];
)_0x141f74['removeAttribute'](_0x7413b3);

}
});
_0x3e331f={
'set':function(_0xc69790,_0x513f17,_0x4c98fa){
return!0x1===_0x513f17?_0x348acf['removeAttr'](_0xc69790,_0x4c98fa):_0xc69790['setAttribute'](_0x4c98fa,_0x4c98fa),_0x4c98fa;

}
};
_0x348acf['each'](_0x348acf['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x47789e,_0x56deb2){
var _0x43e8c1=_0x2e0c7c[_0x56deb2]||_0x348acf['find']['attr'];
_0x2e0c7c[_0x56deb2]=function(_0x51556c,_0x3344bb,_0x20dc96){
var _0x5eb0bc,_0xc9c20e,_0x225bac=_0x3344bb['toLowerCase']();
return _0x20dc96||(_0xc9c20e=_0x2e0c7c[_0x225bac],_0x2e0c7c[_0x225bac]=_0x5eb0bc,_0x5eb0bc=null!=_0x43e8c1(_0x51556c,_0x3344bb,_0x20dc96)?_0x225bac:null,_0x2e0c7c[_0x225bac]=_0xc9c20e),_0x5eb0bc;

};

});
var _0xd93d0d=/^(?:input|select|textarea|button)$/i,_0x11e38f=/^(?:a|area)$/i;
_0x348acf['fn']['extend']({
'prop':function(_0xd6e91,_0x26ce3b){
return _0x479959(this,_0x348acf['prop'],_0xd6e91,_0x26ce3b,0x1<arguments['length']);

},'removeProp':function(_0x2a6bb7){
return this['each'](function(){
delete this[_0x348acf['propFix'][_0x2a6bb7]||_0x2a6bb7];

});

}
});
_0x348acf['extend']({
'prop':function(_0x350b1f,_0x59d4b6,_0xf9517e){
var _0x3f8624,_0x480a46,_0x277660=_0x350b1f['nodeType'];
if(0x3!==_0x277660&&0x8!==_0x277660&&0x2!==_0x277660)return 0x1===_0x277660&&_0x348acf['isXMLDoc'](_0x350b1f)||(_0x59d4b6=_0x348acf['propFix'][_0x59d4b6]||_0x59d4b6,_0x480a46=_0x348acf['propHooks'][_0x59d4b6]),void 0x0!==_0xf9517e?_0x480a46&&'set'in _0x480a46&&void 0x0!==(_0x3f8624=_0x480a46['set'](_0x350b1f,_0xf9517e,_0x59d4b6))?_0x3f8624:_0x350b1f[_0x59d4b6]=_0xf9517e:_0x480a46&&'get'in _0x480a46&&null!==(_0x3f8624=_0x480a46['get'](_0x350b1f,_0x59d4b6))?_0x3f8624:_0x350b1f[_0x59d4b6];

},'propHooks':{
'tabIndex':{
'get':function(_0x1f128b){
var _0x156a1d=_0x348acf['find']['attr'](_0x1f128b,'tabindex');
return _0x156a1d?parseInt(_0x156a1d,0xa):_0xd93d0d['test'](_0x1f128b['nodeName'])||_0x11e38f['test'](_0x1f128b['nodeName'])&&_0x1f128b['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x5ac6f7['optSelected']||(_0x348acf['propHooks']['selected']={
'get':function(_0x2d48e2){
_0x2d48e2=_0x2d48e2['parentNode'];
return _0x2d48e2&&_0x2d48e2['parentNode']&&_0x2d48e2['parentNode']['selectedIndex'],null;

},'set':function(_0x325ea0){
_0x325ea0=_0x325ea0['parentNode'];
_0x325ea0&&(_0x325ea0['selectedIndex'],_0x325ea0['parentNode']&&_0x325ea0['parentNode']['selectedIndex']);

}
});
_0x348acf['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x348acf['propFix'][this['toLowerCase']()]=this;

});
_0x348acf['fn']['extend']({
'addClass':function(_0x26e989){
var _0x22602e,_0x5eef79,_0x4675a1,_0xe78c2b,_0x399123,_0x91cb85,_0x12c107=0x0;
if(_0x348acf['isFunction'](_0x26e989))return this['each'](function(_0x16ae50){
_0x348acf(this)['addClass'](_0x26e989['call'](this,_0x16ae50,_0x52364e(this)));

});
if('string'==typeof _0x26e989&&_0x26e989)for(_0x22602e=_0x26e989['match'](_0x50626c)||[];
_0x5eef79=this[_0x12c107++];
)if(_0xe78c2b=_0x52364e(_0x5eef79),_0x4675a1=0x1===_0x5eef79['nodeType']&&'\x20'+_0x189438(_0xe78c2b)+'\x20'){
for(_0x91cb85=0x0;
_0x399123=_0x22602e[_0x91cb85++];
)0x0>_0x4675a1['indexOf']('\x20'+_0x399123+'\x20')&&(_0x4675a1+=_0x399123+'\x20');
_0x4675a1=_0x189438(_0x4675a1);
_0xe78c2b!==_0x4675a1&&_0x5eef79['setAttribute']('class',_0x4675a1);

}return this;

},'removeClass':function(_0x1473bd){
var _0x9be432,_0x1efb3b,_0x34adbe,_0x4f2da2,_0x5e08e8,_0x56c9ba,_0x319795=0x0;
if(_0x348acf['isFunction'](_0x1473bd))return this['each'](function(_0x347b6e){
_0x348acf(this)['removeClass'](_0x1473bd['call'](this,_0x347b6e,_0x52364e(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x1473bd&&_0x1473bd)for(_0x9be432=_0x1473bd['match'](_0x50626c)||[];
_0x1efb3b=this[_0x319795++];
)if(_0x4f2da2=_0x52364e(_0x1efb3b),_0x34adbe=0x1===_0x1efb3b['nodeType']&&'\x20'+_0x189438(_0x4f2da2)+'\x20'){
for(_0x56c9ba=0x0;
_0x5e08e8=_0x9be432[_0x56c9ba++];
)for(;
-0x1<_0x34adbe['indexOf']('\x20'+_0x5e08e8+'\x20');
)_0x34adbe=_0x34adbe['replace']('\x20'+_0x5e08e8+'\x20','\x20');
_0x34adbe=_0x189438(_0x34adbe);
_0x4f2da2!==_0x34adbe&&_0x1efb3b['setAttribute']('class',_0x34adbe);

}return this;

},'toggleClass':function(_0x5c90dc,_0x582d9b){
var _0x92d3d6=typeof _0x5c90dc;
return'boolean'==typeof _0x582d9b&&'string'===_0x92d3d6?_0x582d9b?this['addClass'](_0x5c90dc):this['removeClass'](_0x5c90dc):_0x348acf['isFunction'](_0x5c90dc)?this['each'](function(_0x380aed){
_0x348acf(this)['toggleClass'](_0x5c90dc['call'](this,_0x380aed,_0x52364e(this),_0x582d9b),_0x582d9b);

}):this['each'](function(){
var _0x75b8a,_0x4f010b,_0x5bad61,_0xc5efc0;
if('string'===_0x92d3d6){
_0x4f010b=0x0;
_0x5bad61=_0x348acf(this);
for(_0xc5efc0=_0x5c90dc['match'](_0x50626c)||[];
_0x75b8a=_0xc5efc0[_0x4f010b++];
)_0x5bad61['hasClass'](_0x75b8a)?_0x5bad61['removeClass'](_0x75b8a):_0x5bad61['addClass'](_0x75b8a);

}else void 0x0!==_0x5c90dc&&'boolean'!==_0x92d3d6||(_0x75b8a=_0x52364e(this),_0x75b8a&&_0x438f4f['set'](this,'__className__',_0x75b8a),this['setAttribute']&&this['setAttribute']('class',_0x75b8a||!0x1===_0x5c90dc?'':_0x438f4f['get'](this,'__className__')||''));

});

},'hasClass':function(_0x3b6243){
var _0x294425,_0x4248b3=0x0;
for(_0x3b6243='\x20'+_0x3b6243+'\x20';
_0x294425=this[_0x4248b3++];
)if(0x1===_0x294425['nodeType']&&-0x1<('\x20'+_0x189438(_0x52364e(_0x294425))+'\x20')['indexOf'](_0x3b6243))return!0x0;
return!0x1;

}
});
var _0x2be67f=/\r/g;
_0x348acf['fn']['extend']({
'val':function(_0x57442e){
var _0x8808f7,_0x3eb7be,_0x4ba84e,_0x3ff788=this[0x0];
if(arguments['length'])return _0x4ba84e=_0x348acf['isFunction'](_0x57442e),this['each'](function(_0x350405){
var _0x1b87ef;
0x1===this['nodeType']&&(_0x1b87ef=_0x4ba84e?_0x57442e['call'](this,_0x350405,_0x348acf(this)['val']()):_0x57442e,null==_0x1b87ef?_0x1b87ef='':'number'==typeof _0x1b87ef?_0x1b87ef+='':Array['isArray'](_0x1b87ef)&&(_0x1b87ef=_0x348acf['map'](_0x1b87ef,function(_0x4e959c){
return null==_0x4e959c?'':_0x4e959c+'';

})),_0x8808f7=_0x348acf['valHooks'][this['type']]||_0x348acf['valHooks'][this['nodeName']['toLowerCase']()],_0x8808f7&&'set'in _0x8808f7&&void 0x0!==_0x8808f7['set'](this,_0x1b87ef,'value')||(this['value']=_0x1b87ef));

});
if(_0x3ff788)return _0x8808f7=_0x348acf['valHooks'][_0x3ff788['type']]||_0x348acf['valHooks'][_0x3ff788['nodeName']['toLowerCase']()],_0x8808f7&&'get'in _0x8808f7&&void 0x0!==(_0x3eb7be=_0x8808f7['get'](_0x3ff788,'value'))?_0x3eb7be:(_0x3eb7be=_0x3ff788['value'],'string'==typeof _0x3eb7be?_0x3eb7be['replace'](_0x2be67f,''):null==_0x3eb7be?'':_0x3eb7be);

}
});
_0x348acf['extend']({
'valHooks':{
'option':{
'get':function(_0x205506){
var _0xaa3b8f=_0x348acf['find']['attr'](_0x205506,'value');
return null!=_0xaa3b8f?_0xaa3b8f:_0x189438(_0x348acf['text'](_0x205506));

}
},'select':{
'get':function(_0x18c502){
var _0x421371,_0x3eacc4,_0x4222ee=_0x18c502['options'],_0x33fdb5=_0x18c502['selectedIndex'],_0xef8770='select-one'===_0x18c502['type'],_0x33e280=_0xef8770?null:[],_0x3c399b=_0xef8770?_0x33fdb5+0x1:_0x4222ee['length'];
for(_0x3eacc4=0x0>_0x33fdb5?_0x3c399b:_0xef8770?_0x33fdb5:0x0;
_0x3eacc4<_0x3c399b;
_0x3eacc4++)if(_0x421371=_0x4222ee[_0x3eacc4],(_0x421371['selected']||_0x3eacc4===_0x33fdb5)&&!_0x421371['disabled']&&(!_0x421371['parentNode']['disabled']||!_0x402e46(_0x421371['parentNode'],'optgroup'))){
if(_0x18c502=_0x348acf(_0x421371)['val'](),_0xef8770)return _0x18c502;
_0x33e280['push'](_0x18c502);

}return _0x33e280;

},'set':function(_0x32b663,_0x22ae2d){
for(var _0x19f990,_0x33a836,_0x173f0d=_0x32b663['options'],_0x1515f6=_0x348acf['makeArray'](_0x22ae2d),_0x1ecd1e=_0x173f0d['length'];
_0x1ecd1e--;
)_0x33a836=_0x173f0d[_0x1ecd1e],(_0x33a836['selected']=-0x1<_0x348acf['inArray'](_0x348acf['valHooks']['option']['get'](_0x33a836),_0x1515f6))&&(_0x19f990=!0x0);
return _0x19f990||(_0x32b663['selectedIndex']=-0x1),_0x1515f6;

}
}
}
});
_0x348acf['each'](['radio','checkbox'],function(){
_0x348acf['valHooks'][this]={
'set':function(_0x4fa00e,_0x1e8197){
if(Array['isArray'](_0x1e8197))return _0x4fa00e['checked']=-0x1<_0x348acf['inArray'](_0x348acf(_0x4fa00e)['val'](),_0x1e8197);

}
};
_0x5ac6f7['checkOn']||(_0x348acf['valHooks'][this]['get']=function(_0x11f41d){
return null===_0x11f41d['getAttribute']('value')?'on':_0x11f41d['value'];

});

});
var _0x1e159f=/^(?:focusinfocus|focusoutblur)$/;
_0x348acf['extend'](_0x348acf['event'],{
'trigger':function(_0x54998b,_0x66598a,_0x166b69,_0x2fde41){
var _0x5d164b,_0x22a7a2,_0x1be087,_0x5b4e8e,_0xe34446,_0x1367de,_0x75056f,_0x5def62=[_0x166b69||_0x5399e],_0x122fee=_0x2277c4['call'](_0x54998b,'type')?_0x54998b['type']:_0x54998b;
_0x5d164b=_0x2277c4['call'](_0x54998b,'namespace')?_0x54998b['namespace']['split']('.'):[];
if(_0x22a7a2=_0x1be087=_0x166b69=_0x166b69||_0x5399e,0x3!==_0x166b69['nodeType']&&0x8!==_0x166b69['nodeType']&&!_0x1e159f['test'](_0x122fee+_0x348acf['event']['triggered'])&&(-0x1<_0x122fee['indexOf']('.')&&(_0x5d164b=_0x122fee['split']('.'),_0x122fee=_0x5d164b['shift'](),_0x5d164b['sort']()),_0xe34446=0x0>_0x122fee['indexOf'](':')&&'on'+_0x122fee,_0x54998b=_0x54998b[_0x348acf['expando']]?_0x54998b:new _0x348acf['Event'](_0x122fee,'object'==typeof _0x54998b&&_0x54998b),_0x54998b['isTrigger']=_0x2fde41?0x2:0x3,_0x54998b['namespace']=_0x5d164b['join']('.'),_0x54998b['rnamespace']=_0x54998b['namespace']?RegExp('(^|\x5c.)'+_0x5d164b['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x54998b['result']=void 0x0,_0x54998b['target']||(_0x54998b['target']=_0x166b69),_0x66598a=null==_0x66598a?[_0x54998b]:_0x348acf['makeArray'](_0x66598a,[_0x54998b]),_0x75056f=_0x348acf['event']['special'][_0x122fee]||{

},_0x2fde41||!_0x75056f['trigger']||!0x1!==_0x75056f['trigger']['apply'](_0x166b69,_0x66598a))){
if(!_0x2fde41&&!_0x75056f['noBubble']&&!_0x348acf['isWindow'](_0x166b69)){
_0x5b4e8e=_0x75056f['delegateType']||_0x122fee;
for(_0x1e159f['test'](_0x5b4e8e+_0x122fee)||(_0x22a7a2=_0x22a7a2['parentNode']);
_0x22a7a2;
_0x22a7a2=_0x22a7a2['parentNode'])_0x5def62['push'](_0x22a7a2),_0x1be087=_0x22a7a2;
_0x1be087===(_0x166b69['ownerDocument']||_0x5399e)&&_0x5def62['push'](_0x1be087['defaultView']||_0x1be087['parentWindow']||_0x14d36d);

}for(_0x5d164b=0x0;
(_0x22a7a2=_0x5def62[_0x5d164b++])&&!_0x54998b['isPropagationStopped']();
)_0x54998b['type']=0x1<_0x5d164b?_0x5b4e8e:_0x75056f['bindType']||_0x122fee,(_0x1367de=(_0x438f4f['get'](_0x22a7a2,'events')||{

})[_0x54998b['type']]&&_0x438f4f['get'](_0x22a7a2,'handle'))&&_0x1367de['apply'](_0x22a7a2,_0x66598a),(_0x1367de=_0xe34446&&_0x22a7a2[_0xe34446])&&_0x1367de['apply']&&_0x4000c1(_0x22a7a2)&&(_0x54998b['result']=_0x1367de['apply'](_0x22a7a2,_0x66598a),!0x1===_0x54998b['result']&&_0x54998b['preventDefault']());
return _0x54998b['type']=_0x122fee,_0x2fde41||_0x54998b['isDefaultPrevented']()||_0x75056f['_default']&&!0x1!==_0x75056f['_default']['apply'](_0x5def62['pop'](),_0x66598a)||!_0x4000c1(_0x166b69)||_0xe34446&&_0x348acf['isFunction'](_0x166b69[_0x122fee])&&!_0x348acf['isWindow'](_0x166b69)&&(_0x1be087=_0x166b69[_0xe34446],_0x1be087&&(_0x166b69[_0xe34446]=null),_0x348acf['event']['triggered']=_0x122fee,_0x166b69[_0x122fee](),_0x348acf['event']['triggered']=void 0x0,_0x1be087&&(_0x166b69[_0xe34446]=_0x1be087)),_0x54998b['result'];

}
},'simulate':function(_0x5233d3,_0xd949f7,_0x5c4a40){
_0x5233d3=_0x348acf['extend'](new _0x348acf['Event'](),_0x5c4a40,{
'type':_0x5233d3,'isSimulated':!0x0
});
_0x348acf['event']['trigger'](_0x5233d3,null,_0xd949f7);

}
});
_0x348acf['fn']['extend']({
'trigger':function(_0xb61c5,_0x369ebb){
return this['each'](function(){
_0x348acf['event']['trigger'](_0xb61c5,_0x369ebb,this);

});

},'triggerHandler':function(_0x44e0cb,_0xac5a75){
var _0x585ce1=this[0x0];
if(_0x585ce1)return _0x348acf['event']['trigger'](_0x44e0cb,_0xac5a75,_0x585ce1,!0x0);

}
});
_0x348acf['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x44dd8d,_0x5ca914){
_0x348acf['fn'][_0x5ca914]=function(_0x3ecf2c,_0x21426b){
return 0x0<arguments['length']?this['on'](_0x5ca914,null,_0x3ecf2c,_0x21426b):this['trigger'](_0x5ca914);

};

});
_0x348acf['fn']['extend']({
'hover':function(_0x226a98,_0x2bd6d2){
return this['mouseenter'](_0x226a98)['mouseleave'](_0x2bd6d2||_0x226a98);

}
});
_0x5ac6f7['focusin']='onfocusin'in _0x14d36d;
_0x5ac6f7['focusin']||_0x348acf['each']({
'focus':'focusin','blur':'focusout'
},function(_0x15ac6a,_0x55ef33){
var _0x3e442b=function(_0x452c3e){
_0x348acf['event']['simulate'](_0x55ef33,_0x452c3e['target'],_0x348acf['event']['fix'](_0x452c3e));

};
_0x348acf['event']['special'][_0x55ef33]={
'setup':function(){
var _0x55a9e7=this['ownerDocument']||this,_0x4bfede=_0x438f4f['access'](_0x55a9e7,_0x55ef33);
_0x4bfede||_0x55a9e7['addEventListener'](_0x15ac6a,_0x3e442b,!0x0);
_0x438f4f['access'](_0x55a9e7,_0x55ef33,(_0x4bfede||0x0)+0x1);

},'teardown':function(){
var _0x4e1067=this['ownerDocument']||this,_0xe1c251=_0x438f4f['access'](_0x4e1067,_0x55ef33)-0x1;
_0xe1c251?_0x438f4f['access'](_0x4e1067,_0x55ef33,_0xe1c251):(_0x4e1067['removeEventListener'](_0x15ac6a,_0x3e442b,!0x0),_0x438f4f['remove'](_0x4e1067,_0x55ef33));

}
};

});
var _0x24d7f8=_0x14d36d['location'],_0x178088=_0x348acf['now'](),_0x56734a=/\?/;
_0x348acf['parseXML']=function(_0x13a315){
var _0x215f1a;
if(!_0x13a315||'string'!=typeof _0x13a315)return null;
try{
_0x215f1a=new _0x14d36d['DOMParser']()['parseFromString'](_0x13a315,'text/xml');

}catch(_0x2979fc){
_0x215f1a=void 0x0;

}return _0x215f1a&&!_0x215f1a['getElementsByTagName']('parsererror')['length']||_0x348acf['error']('Invalid\x20XML:\x20'+_0x13a315),_0x215f1a;

};
var _0x458c1b=/\[\]$/,_0xca4307=/\r?\n/g,_0x2f5d1d=/^(?:submit|button|image|reset|file)$/i,_0x7021db=/^(?:input|select|textarea|keygen)/i;
_0x348acf['param']=function(_0x563ffd,_0x290c7a){
var _0xfeb601,_0x39e4f7=[],_0x2a6077=function(_0x4e8f3e,_0x50115a){
var _0x14e31c=_0x348acf['isFunction'](_0x50115a)?_0x50115a():_0x50115a;
_0x39e4f7[_0x39e4f7['length']]=encodeURIComponent(_0x4e8f3e)+'='+encodeURIComponent(null==_0x14e31c?'':_0x14e31c);

};
if(Array['isArray'](_0x563ffd)||_0x563ffd['jquery']&&!_0x348acf['isPlainObject'](_0x563ffd))_0x348acf['each'](_0x563ffd,function(){
_0x2a6077(this['name'],this['value']);

});
else for(_0xfeb601 in _0x563ffd)_0x363df2(_0xfeb601,_0x563ffd[_0xfeb601],_0x290c7a,_0x2a6077);
return _0x39e4f7['join']('&');

};
_0x348acf['fn']['extend']({
'serialize':function(){
return _0x348acf['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x3ad2a6=_0x348acf['prop'](this,'elements');
return _0x3ad2a6?_0x348acf['makeArray'](_0x3ad2a6):this;

})['filter'](function(){
var _0x2a7772=this['type'];
return this['name']&&!_0x348acf(this)['is'](':disabled')&&_0x7021db['test'](this['nodeName'])&&!_0x2f5d1d['test'](_0x2a7772)&&(this['checked']||!_0x834dd0['test'](_0x2a7772));

})['map'](function(_0x4121a3,_0x3c0275){
var _0x1acac5=_0x348acf(this)['val']();
return null==_0x1acac5?null:Array['isArray'](_0x1acac5)?_0x348acf['map'](_0x1acac5,function(_0x9fcee7){
return{
'name':_0x3c0275['name'],'value':_0x9fcee7['replace'](_0xca4307,'\x0d\x0a')
};

}):{
'name':_0x3c0275['name'],'value':_0x1acac5['replace'](_0xca4307,'\x0d\x0a')
};

})['get']();

}
});
var _0x4dc213=/%20/g,_0x588d98=/#.*$/,_0x3e92e2=/([?&])_=[^&]*/,_0x2755e0=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x30c826=/^(?:GET|HEAD)$/,_0x4fafcc=/^\/\//,_0x3fdc91={

},_0xe5b5b5={

},_0x58273e='*/'['concat']('*'),_0x52b79c=_0x5399e['createElement']('a');
_0x52b79c['href']=_0x24d7f8['href'];
_0x348acf['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x24d7f8['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x24d7f8['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x58273e,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x348acf['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x47a241,_0x3a42fa){
return _0x3a42fa?_0x3ab184(_0x3ab184(_0x47a241,_0x348acf['ajaxSettings']),_0x3a42fa):_0x3ab184(_0x348acf['ajaxSettings'],_0x47a241);

},'ajaxPrefilter':_0xfa21fe(_0x3fdc91),'ajaxTransport':_0xfa21fe(_0xe5b5b5),'ajax':function(_0x4d6683,_0x23928b){
function _0x4ca47e(_0x28e506,_0xb278ee,_0x1e30bc,_0x23e440){
var _0x315476,_0xb6dec3,_0x5e27c8,_0x2ad85b,_0x4bd08b=_0xb278ee;
if(!_0x312b32){
_0x312b32=!0x0;
_0x39e736&&_0x14d36d['clearTimeout'](_0x39e736);
_0x1e4e27=void 0x0;
_0x14e2ec=_0x23e440||'';
_0x217b3a['readyState']=0x0<_0x28e506?0x4:0x0;
_0x23e440=0xc8<=_0x28e506&&0x12c>_0x28e506||0x130===_0x28e506;
if(_0x1e30bc){
_0x5e27c8=_0x225c10;
for(var _0xdbc956=_0x217b3a,_0x34e577,_0x5bc970,_0xd836d2,_0x135cd0,_0xa7aa27=_0x5e27c8['contents'],_0x3f4c6f=_0x5e27c8['dataTypes'];
'*'===_0x3f4c6f[0x0];
)_0x3f4c6f['shift'](),void 0x0===_0x34e577&&(_0x34e577=_0x5e27c8['mimeType']||_0xdbc956['getResponseHeader']('Content-Type'));
if(_0x34e577)for(_0x5bc970 in _0xa7aa27)if(_0xa7aa27[_0x5bc970]&&_0xa7aa27[_0x5bc970]['test'](_0x34e577)){
_0x3f4c6f['unshift'](_0x5bc970);
break;

}if(_0x3f4c6f[0x0]in _0x1e30bc)_0xd836d2=_0x3f4c6f[0x0];
else{
for(_0x5bc970 in _0x1e30bc){
if(!_0x3f4c6f[0x0]||_0x5e27c8['converters'][_0x5bc970+'\x20'+_0x3f4c6f[0x0]]){
_0xd836d2=_0x5bc970;
break;

}_0x135cd0||(_0x135cd0=_0x5bc970);

}_0xd836d2=_0xd836d2||_0x135cd0;

}_0x5e27c8=_0x1e30bc=_0xd836d2?(_0xd836d2!==_0x3f4c6f[0x0]&&_0x3f4c6f['unshift'](_0xd836d2),_0x1e30bc[_0xd836d2]):void 0x0;

}var _0x45b107;
_0x79716c:{
_0x1e30bc=_0x225c10;
_0x34e577=_0x5e27c8;
_0x5bc970=_0x217b3a;
_0xd836d2=_0x23e440;
var _0x354412,_0x18364a,_0x14d74c;
_0x5e27c8={

};
_0xdbc956=_0x1e30bc['dataTypes']['slice']();
if(_0xdbc956[0x1])for(_0x354412 in _0x1e30bc['converters'])_0x5e27c8[_0x354412['toLowerCase']()]=_0x1e30bc['converters'][_0x354412];
for(_0x135cd0=_0xdbc956['shift']();
_0x135cd0;
)if(_0x1e30bc['responseFields'][_0x135cd0]&&(_0x5bc970[_0x1e30bc['responseFields'][_0x135cd0]]=_0x34e577),!_0x14d74c&&_0xd836d2&&_0x1e30bc['dataFilter']&&(_0x34e577=_0x1e30bc['dataFilter'](_0x34e577,_0x1e30bc['dataType'])),_0x14d74c=_0x135cd0,_0x135cd0=_0xdbc956['shift']())if('*'===_0x135cd0)_0x135cd0=_0x14d74c;
else if('*'!==_0x14d74c&&_0x14d74c!==_0x135cd0){
if(_0x354412=_0x5e27c8[_0x14d74c+'\x20'+_0x135cd0]||_0x5e27c8['*\x20'+_0x135cd0],!_0x354412)for(_0x45b107 in _0x5e27c8)if(_0x18364a=_0x45b107['split']('\x20'),_0x18364a[0x1]===_0x135cd0&&(_0x354412=_0x5e27c8[_0x14d74c+'\x20'+_0x18364a[0x0]]||_0x5e27c8['*\x20'+_0x18364a[0x0]])){
!0x0===_0x354412?_0x354412=_0x5e27c8[_0x45b107]:!0x0!==_0x5e27c8[_0x45b107]&&(_0x135cd0=_0x18364a[0x0],_0xdbc956['unshift'](_0x18364a[0x1]));
break;

}if(!0x0!==_0x354412)if(_0x354412&&_0x1e30bc['throws'])_0x34e577=_0x354412(_0x34e577);
else try{
_0x34e577=_0x354412(_0x34e577);

}catch(_0x47fefb){
_0x45b107={
'state':'parsererror','error':_0x354412?_0x47fefb:'No\x20conversion\x20from\x20'+_0x14d74c+'\x20to\x20'+_0x135cd0
};
break _0x79716c;

}
}_0x45b107={
'state':'success','data':_0x34e577
};

}_0x5e27c8=_0x45b107;
_0x23e440?(_0x225c10['ifModified']&&(_0x2ad85b=_0x217b3a['getResponseHeader']('Last-Modified'),_0x2ad85b&&(_0x348acf['lastModified'][_0x156aa7]=_0x2ad85b),_0x2ad85b=_0x217b3a['getResponseHeader']('etag'),_0x2ad85b&&(_0x348acf['etag'][_0x156aa7]=_0x2ad85b)),0xcc===_0x28e506||'HEAD'===_0x225c10['type']?_0x4bd08b='nocontent':0x130===_0x28e506?_0x4bd08b='notmodified':(_0x4bd08b=_0x5e27c8['state'],_0x315476=_0x5e27c8['data'],_0xb6dec3=_0x5e27c8['error'],_0x23e440=!_0xb6dec3)):(_0xb6dec3=_0x4bd08b,!_0x28e506&&_0x4bd08b||(_0x4bd08b='error',0x0>_0x28e506&&(_0x28e506=0x0)));
_0x217b3a['status']=_0x28e506;
_0x217b3a['statusText']=(_0xb278ee||_0x4bd08b)+'';
_0x23e440?_0x1ff9a4['resolveWith'](_0x519a5c,[_0x315476,_0x4bd08b,_0x217b3a]):_0x1ff9a4['rejectWith'](_0x519a5c,[_0x217b3a,_0x4bd08b,_0xb6dec3]);
_0x217b3a['statusCode'](_0x16b4ae);
_0x16b4ae=void 0x0;
_0x4478d7&&_0x234d75['trigger'](_0x23e440?'ajaxSuccess':'ajaxError',[_0x217b3a,_0x225c10,_0x23e440?_0x315476:_0xb6dec3]);
_0x1daa3d['fireWith'](_0x519a5c,[_0x217b3a,_0x4bd08b]);
_0x4478d7&&(_0x234d75['trigger']('ajaxComplete',[_0x217b3a,_0x225c10]),--_0x348acf['active']||_0x348acf['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x4d6683&&(_0x23928b=_0x4d6683,_0x4d6683=void 0x0);
_0x23928b=_0x23928b||{

};
var _0x1e4e27,_0x156aa7,_0x14e2ec,_0x4b44ae,_0x39e736,_0x4cfab3,_0x312b32,_0x4478d7,_0x1ebf11,_0x26b948,_0x225c10=_0x348acf['ajaxSetup']({

},_0x23928b),_0x519a5c=_0x225c10['context']||_0x225c10,_0x234d75=_0x225c10['context']&&(_0x519a5c['nodeType']||_0x519a5c['jquery'])?_0x348acf(_0x519a5c):_0x348acf['event'],_0x1ff9a4=_0x348acf['Deferred'](),_0x1daa3d=_0x348acf['Callbacks']('once\x20memory'),_0x16b4ae=_0x225c10['statusCode']||{

},_0x1f01f9={

},_0x395338={

},_0xcd306b='canceled',_0x217b3a={
'readyState':0x0,'getResponseHeader':function(_0x117aa9){
var _0x3860ba;
if(_0x312b32){
if(!_0x4b44ae)for(_0x4b44ae={

};
_0x3860ba=_0x2755e0['exec'](_0x14e2ec);
)_0x4b44ae[_0x3860ba[0x1]['toLowerCase']()]=_0x3860ba[0x2];
_0x3860ba=_0x4b44ae[_0x117aa9['toLowerCase']()];

}return null==_0x3860ba?null:_0x3860ba;

},'getAllResponseHeaders':function(){
return _0x312b32?_0x14e2ec:null;

},'setRequestHeader':function(_0x68ab7c,_0x1c0d92){
return null==_0x312b32&&(_0x68ab7c=_0x395338[_0x68ab7c['toLowerCase']()]=_0x395338[_0x68ab7c['toLowerCase']()]||_0x68ab7c,_0x1f01f9[_0x68ab7c]=_0x1c0d92),this;

},'overrideMimeType':function(_0x510577){
return null==_0x312b32&&(_0x225c10['mimeType']=_0x510577),this;

},'statusCode':function(_0x14b372){
var _0x37e45e;
if(_0x14b372)if(_0x312b32)_0x217b3a['always'](_0x14b372[_0x217b3a['status']]);
else for(_0x37e45e in _0x14b372)_0x16b4ae[_0x37e45e]=[_0x16b4ae[_0x37e45e],_0x14b372[_0x37e45e]];
return this;

},'abort':function(_0xc5b81a){
_0xc5b81a=_0xc5b81a||_0xcd306b;
return _0x1e4e27&&_0x1e4e27['abort'](_0xc5b81a),_0x4ca47e(0x0,_0xc5b81a),this;

}
};
if(_0x1ff9a4['promise'](_0x217b3a),_0x225c10['url']=((_0x4d6683||_0x225c10['url']||_0x24d7f8['href'])+'')['replace'](_0x4fafcc,_0x24d7f8['protocol']+'//'),_0x225c10['type']=_0x23928b['method']||_0x23928b['type']||_0x225c10['method']||_0x225c10['type'],_0x225c10['dataTypes']=(_0x225c10['dataType']||'*')['toLowerCase']()['match'](_0x50626c)||[''],null==_0x225c10['crossDomain']){
_0x4cfab3=_0x5399e['createElement']('a');
try{
_0x4cfab3['href']=_0x225c10['url'],_0x4cfab3['href']=_0x4cfab3['href'],_0x225c10['crossDomain']=_0x52b79c['protocol']+'//'+_0x52b79c['host']!=_0x4cfab3['protocol']+'//'+_0x4cfab3['host'];

}catch(_0x49aea0){
_0x225c10['crossDomain']=!0x0;

}
}if(_0x225c10['data']&&_0x225c10['processData']&&'string'!=typeof _0x225c10['data']&&(_0x225c10['data']=_0x348acf['param'](_0x225c10['data'],_0x225c10['traditional'])),_0x21ef88(_0x3fdc91,_0x225c10,_0x23928b,_0x217b3a),_0x312b32)return _0x217b3a;
(_0x4478d7=_0x348acf['event']&&_0x225c10['global'])&&0x0===_0x348acf['active']++&&_0x348acf['event']['trigger']('ajaxStart');
_0x225c10['type']=_0x225c10['type']['toUpperCase']();
_0x225c10['hasContent']=!_0x30c826['test'](_0x225c10['type']);
_0x156aa7=_0x225c10['url']['replace'](_0x588d98,'');
_0x225c10['hasContent']?_0x225c10['data']&&_0x225c10['processData']&&0x0===(_0x225c10['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x225c10['data']=_0x225c10['data']['replace'](_0x4dc213,'+')):(_0x26b948=_0x225c10['url']['slice'](_0x156aa7['length']),_0x225c10['data']&&(_0x156aa7+=(_0x56734a['test'](_0x156aa7)?'&':'?')+_0x225c10['data'],delete _0x225c10['data']),!0x1===_0x225c10['cache']&&(_0x156aa7=_0x156aa7['replace'](_0x3e92e2,'$1'),_0x26b948=(_0x56734a['test'](_0x156aa7)?'&':'?')+'_='+_0x178088++ +_0x26b948),_0x225c10['url']=_0x156aa7+_0x26b948);
_0x225c10['ifModified']&&(_0x348acf['lastModified'][_0x156aa7]&&_0x217b3a['setRequestHeader']('If-Modified-Since',_0x348acf['lastModified'][_0x156aa7]),_0x348acf['etag'][_0x156aa7]&&_0x217b3a['setRequestHeader']('If-None-Match',_0x348acf['etag'][_0x156aa7]));
(_0x225c10['data']&&_0x225c10['hasContent']&&!0x1!==_0x225c10['contentType']||_0x23928b['contentType'])&&_0x217b3a['setRequestHeader']('Content-Type',_0x225c10['contentType']);
_0x217b3a['setRequestHeader']('Accept',_0x225c10['dataTypes'][0x0]&&_0x225c10['accepts'][_0x225c10['dataTypes'][0x0]]?_0x225c10['accepts'][_0x225c10['dataTypes'][0x0]]+('*'!==_0x225c10['dataTypes'][0x0]?',\x20'+_0x58273e+';
\x20q=0.01':''):_0x225c10['accepts']['*']);
for(_0x1ebf11 in _0x225c10['headers'])_0x217b3a['setRequestHeader'](_0x1ebf11,_0x225c10['headers'][_0x1ebf11]);
if(_0x225c10['beforeSend']&&(!0x1===_0x225c10['beforeSend']['call'](_0x519a5c,_0x217b3a,_0x225c10)||_0x312b32))return _0x217b3a['abort']();
if(_0xcd306b='abort',_0x1daa3d['add'](_0x225c10['complete']),_0x217b3a['done'](_0x225c10['success']),_0x217b3a['fail'](_0x225c10['error']),_0x1e4e27=_0x21ef88(_0xe5b5b5,_0x225c10,_0x23928b,_0x217b3a)){
if(_0x217b3a['readyState']=0x1,_0x4478d7&&_0x234d75['trigger']('ajaxSend',[_0x217b3a,_0x225c10]),_0x312b32)return _0x217b3a;
_0x225c10['async']&&0x0<_0x225c10['timeout']&&(_0x39e736=_0x14d36d['setTimeout'](function(){
_0x217b3a['abort']('timeout');

},_0x225c10['timeout']));
try{
_0x312b32=!0x1,_0x1e4e27['send'](_0x1f01f9,_0x4ca47e);

}catch(_0x4c3857){
if(_0x312b32)throw _0x4c3857;
_0x4ca47e(-0x1,_0x4c3857);

}
}else _0x4ca47e(-0x1,'No\x20Transport');
return _0x217b3a;

},'getJSON':function(_0x4d7e04,_0x3dc307,_0x3e37d6){
return _0x348acf['get'](_0x4d7e04,_0x3dc307,_0x3e37d6,'json');

},'getScript':function(_0x2eedbc,_0x2051bd){
return _0x348acf['get'](_0x2eedbc,void 0x0,_0x2051bd,'script');

}
});
_0x348acf['each'](['get','post'],function(_0x57f904,_0x42b40b){
_0x348acf[_0x42b40b]=function(_0x35c67e,_0x556874,_0x555407,_0x343e6a){
return _0x348acf['isFunction'](_0x556874)&&(_0x343e6a=_0x343e6a||_0x555407,_0x555407=_0x556874,_0x556874=void 0x0),_0x348acf['ajax'](_0x348acf['extend']({
'url':_0x35c67e,'type':_0x42b40b,'dataType':_0x343e6a,'data':_0x556874,'success':_0x555407
},_0x348acf['isPlainObject'](_0x35c67e)&&_0x35c67e));

};

});
_0x348acf['_evalUrl']=function(_0x41a098){
return _0x348acf['ajax']({
'url':_0x41a098,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x348acf['fn']['extend']({
'wrapAll':function(_0x3b55de){
var _0x1364ec;
return this[0x0]&&(_0x348acf['isFunction'](_0x3b55de)&&(_0x3b55de=_0x3b55de['call'](this[0x0])),_0x1364ec=_0x348acf(_0x3b55de,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x1364ec['insertBefore'](this[0x0]),_0x1364ec['map'](function(){
for(var _0x3ad65f=this;
_0x3ad65f['firstElementChild'];
)_0x3ad65f=_0x3ad65f['firstElementChild'];
return _0x3ad65f;

})['append'](this)),this;

},'wrapInner':function(_0x2772cd){
return _0x348acf['isFunction'](_0x2772cd)?this['each'](function(_0x9cc8ce){
_0x348acf(this)['wrapInner'](_0x2772cd['call'](this,_0x9cc8ce));

}):this['each'](function(){
var _0x4e797a=_0x348acf(this),_0x1cc602=_0x4e797a['contents']();
_0x1cc602['length']?_0x1cc602['wrapAll'](_0x2772cd):_0x4e797a['append'](_0x2772cd);

});

},'wrap':function(_0x55b179){
var _0x9f047e=_0x348acf['isFunction'](_0x55b179);
return this['each'](function(_0x732abc){
_0x348acf(this)['wrapAll'](_0x9f047e?_0x55b179['call'](this,_0x732abc):_0x55b179);

});

},'unwrap':function(_0x1a5ff8){
return this['parent'](_0x1a5ff8)['not']('body')['each'](function(){
_0x348acf(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x348acf['expr']['pseudos']['hidden']=function(_0x7aa51){
return!_0x348acf['expr']['pseudos']['visible'](_0x7aa51);

};
_0x348acf['expr']['pseudos']['visible']=function(_0x2f2429){
return!(!_0x2f2429['offsetWidth']&&!_0x2f2429['offsetHeight']&&!_0x2f2429['getClientRects']()['length']);

};
_0x348acf['ajaxSettings']['xhr']=function(){
try{
return new _0x14d36d['XMLHttpRequest']();

}catch(_0x433217){

}
};
var _0x2a57d9={
'0':0xc8,1223:0xcc
},_0x5694a9=_0x348acf['ajaxSettings']['xhr']();
_0x5ac6f7['cors']=!!_0x5694a9&&'withCredentials'in _0x5694a9;
_0x5ac6f7['ajax']=_0x5694a9=!!_0x5694a9;
_0x348acf['ajaxTransport'](function(_0x157b48){
var _0x37300d,_0x4b54bf;
if(_0x5ac6f7['cors']||_0x5694a9&&!_0x157b48['crossDomain'])return{
'send':function(_0x2ea17b,_0x1f9db7){
var _0x566e1f,_0x2b039b=_0x157b48['xhr']();
if(_0x2b039b['open'](_0x157b48['type'],_0x157b48['url'],_0x157b48['async'],_0x157b48['username'],_0x157b48['password']),_0x157b48['xhrFields'])for(_0x566e1f in _0x157b48['xhrFields'])_0x2b039b[_0x566e1f]=_0x157b48['xhrFields'][_0x566e1f];
_0x157b48['mimeType']&&_0x2b039b['overrideMimeType']&&_0x2b039b['overrideMimeType'](_0x157b48['mimeType']);
_0x157b48['crossDomain']||_0x2ea17b['X-Requested-With']||(_0x2ea17b['X-Requested-With']='XMLHttpRequest');
for(_0x566e1f in _0x2ea17b)_0x2b039b['setRequestHeader'](_0x566e1f,_0x2ea17b[_0x566e1f]);
_0x37300d=function(_0x42a3f9){
return function(){
_0x37300d&&(_0x37300d=_0x4b54bf=_0x2b039b['onload']=_0x2b039b['onerror']=_0x2b039b['onabort']=_0x2b039b['onreadystatechange']=null,'abort'===_0x42a3f9?_0x2b039b['abort']():'error'===_0x42a3f9?'number'!=typeof _0x2b039b['status']?_0x1f9db7(0x0,'error'):_0x1f9db7(_0x2b039b['status'],_0x2b039b['statusText']):_0x1f9db7(_0x2a57d9[_0x2b039b['status']]||_0x2b039b['status'],_0x2b039b['statusText'],'text'!==(_0x2b039b['responseType']||'text')||'string'!=typeof _0x2b039b['responseText']?{
'binary':_0x2b039b['response']
}:{
'text':_0x2b039b['responseText']
},_0x2b039b['getAllResponseHeaders']()));

};

};
_0x2b039b['onload']=_0x37300d();
_0x4b54bf=_0x2b039b['onerror']=_0x37300d('error');
void 0x0!==_0x2b039b['onabort']?_0x2b039b['onabort']=_0x4b54bf:_0x2b039b['onreadystatechange']=function(){
0x4===_0x2b039b['readyState']&&_0x14d36d['setTimeout'](function(){
_0x37300d&&_0x4b54bf();

});

};
_0x37300d=_0x37300d('abort');
try{
_0x2b039b['send'](_0x157b48['hasContent']&&_0x157b48['data']||null);

}catch(_0x40f693){
if(_0x37300d)throw _0x40f693;

}
},'abort':function(){
_0x37300d&&_0x37300d();

}
};

});
_0x348acf['ajaxPrefilter'](function(_0x2140b8){
_0x2140b8['crossDomain']&&(_0x2140b8['contents']['script']=!0x1);

});
_0x348acf['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x2beba4){
return _0x348acf['globalEval'](_0x2beba4),_0x2beba4;

}
}
});
_0x348acf['ajaxPrefilter']('script',function(_0x164363){
void 0x0===_0x164363['cache']&&(_0x164363['cache']=!0x1);
_0x164363['crossDomain']&&(_0x164363['type']='GET');

});
_0x348acf['ajaxTransport']('script',function(_0x52e62e){
if(_0x52e62e['crossDomain']){
var _0x2d687f,_0x195a27;
return{
'send':function(_0x11f2bf,_0x25ed19){
_0x2d687f=_0x348acf('<script>')['prop']({
'charset':_0x52e62e['scriptCharset'],'src':_0x52e62e['url']
})['on']('load\x20error',_0x195a27=function(_0x494495){
_0x2d687f['remove']();
_0x195a27=null;
_0x494495&&_0x25ed19('error'===_0x494495['type']?0x194:0xc8,_0x494495['type']);

});
_0x5399e['head']['appendChild'](_0x2d687f[0x0]);

},'abort':function(){
_0x195a27&&_0x195a27();

}
};

}
});
var _0xa46807=[],_0x5bf1d3=/(=)\?(?=&|$)|\?\?/;
_0x348acf['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x38856f=_0xa46807['pop']()||_0x348acf['expando']+'_'+_0x178088++;
return this[_0x38856f]=!0x0,_0x38856f;

}
});
_0x348acf['ajaxPrefilter']('json\x20jsonp',function(_0x2fad30,_0x407882,_0x381aea){
var _0x45896e,_0x461e12,_0x1af8ab,_0x423add=!0x1!==_0x2fad30['jsonp']&&(_0x5bf1d3['test'](_0x2fad30['url'])?'url':'string'==typeof _0x2fad30['data']&&0x0===(_0x2fad30['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x5bf1d3['test'](_0x2fad30['data'])&&'data');
if(_0x423add||'jsonp'===_0x2fad30['dataTypes'][0x0])return _0x45896e=_0x2fad30['jsonpCallback']=_0x348acf['isFunction'](_0x2fad30['jsonpCallback'])?_0x2fad30['jsonpCallback']():_0x2fad30['jsonpCallback'],_0x423add?_0x2fad30[_0x423add]=_0x2fad30[_0x423add]['replace'](_0x5bf1d3,'$1'+_0x45896e):!0x1!==_0x2fad30['jsonp']&&(_0x2fad30['url']+=(_0x56734a['test'](_0x2fad30['url'])?'&':'?')+_0x2fad30['jsonp']+'='+_0x45896e),_0x2fad30['converters']['script\x20json']=function(){
return _0x1af8ab||_0x348acf['error'](_0x45896e+'\x20was\x20not\x20called'),_0x1af8ab[0x0];

},_0x2fad30['dataTypes'][0x0]='json',_0x461e12=_0x14d36d[_0x45896e],_0x14d36d[_0x45896e]=function(){
_0x1af8ab=arguments;

},_0x381aea['always'](function(){
void 0x0===_0x461e12?_0x348acf(_0x14d36d)['removeProp'](_0x45896e):_0x14d36d[_0x45896e]=_0x461e12;
_0x2fad30[_0x45896e]&&(_0x2fad30['jsonpCallback']=_0x407882['jsonpCallback'],_0xa46807['push'](_0x45896e));
_0x1af8ab&&_0x348acf['isFunction'](_0x461e12)&&_0x461e12(_0x1af8ab[0x0]);
_0x1af8ab=_0x461e12=void 0x0;

}),'script';

});
var _0x5f2122=_0x5ac6f7,_0x4e2df2,_0x13c9be=_0x5399e['implementation']['createHTMLDocument']('')['body'];
_0x4e2df2=(_0x13c9be['innerHTML']='<form></form><form></form>',0x2===_0x13c9be['childNodes']['length']);
_0x5f2122['createHTMLDocument']=_0x4e2df2;
_0x348acf['parseHTML']=function(_0x5c2710,_0x1e7cb0,_0xa2ebfc){
if('string'!=typeof _0x5c2710)return[];
'boolean'==typeof _0x1e7cb0&&(_0xa2ebfc=_0x1e7cb0,_0x1e7cb0=!0x1);
var _0x5c6946,_0x5c28a0,_0x4c9517;
return _0x1e7cb0||(_0x5ac6f7['createHTMLDocument']?(_0x1e7cb0=_0x5399e['implementation']['createHTMLDocument'](''),_0x5c6946=_0x1e7cb0['createElement']('base'),_0x5c6946['href']=_0x5399e['location']['href'],_0x1e7cb0['head']['appendChild'](_0x5c6946)):_0x1e7cb0=_0x5399e),_0x5c28a0=_0x2997a8['exec'](_0x5c2710),_0x4c9517=!_0xa2ebfc&&[],_0x5c28a0?[_0x1e7cb0['createElement'](_0x5c28a0[0x1])]:(_0x5c28a0=_0x4dd766([_0x5c2710],_0x1e7cb0,_0x4c9517),_0x4c9517&&_0x4c9517['length']&&_0x348acf(_0x4c9517)['remove'](),_0x348acf['merge']([],_0x5c28a0['childNodes']));

};
_0x348acf['fn']['load']=function(_0x4bc95e,_0x362ca9,_0x165c89){
var _0x32e76f,_0x19f328,_0x18f4e1,_0x1bf66f=this,_0x4a1b7a=_0x4bc95e['indexOf']('\x20');
return-0x1<_0x4a1b7a&&(_0x32e76f=_0x189438(_0x4bc95e['slice'](_0x4a1b7a)),_0x4bc95e=_0x4bc95e['slice'](0x0,_0x4a1b7a)),_0x348acf['isFunction'](_0x362ca9)?(_0x165c89=_0x362ca9,_0x362ca9=void 0x0):_0x362ca9&&'object'==typeof _0x362ca9&&(_0x19f328='POST'),0x0<_0x1bf66f['length']&&_0x348acf['ajax']({
'url':_0x4bc95e,'type':_0x19f328||'GET','dataType':'html','data':_0x362ca9
})['done'](function(_0x44f9bf){
_0x18f4e1=arguments;
_0x1bf66f['html'](_0x32e76f?_0x348acf('<div>')['append'](_0x348acf['parseHTML'](_0x44f9bf))['find'](_0x32e76f):_0x44f9bf);

})['always'](_0x165c89&&function(_0x58f7dc,_0xf96155){
_0x1bf66f['each'](function(){
_0x165c89['apply'](this,_0x18f4e1||[_0x58f7dc['responseText'],_0xf96155,_0x58f7dc]);

});

}),this;

};
_0x348acf['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x1e860e,_0x2539eb){
_0x348acf['fn'][_0x2539eb]=function(_0x4f0ea9){
return this['on'](_0x2539eb,_0x4f0ea9);

};

});
_0x348acf['expr']['pseudos']['animated']=function(_0xcc34d5){
return _0x348acf['grep'](_0x348acf['timers'],function(_0x46d772){
return _0xcc34d5===_0x46d772['elem'];

})['length'];

};
_0x348acf['offset']={
'setOffset':function(_0xd2e028,_0x281c39,_0xaf03c4){
var _0x5db502,_0xe8805d,_0x31153f,_0x232657,_0x2c20dd,_0x1dab38,_0x29c7c1=_0x348acf['css'](_0xd2e028,'position'),_0x48b4f6=_0x348acf(_0xd2e028),_0x4bb289={

};
'static'===_0x29c7c1&&(_0xd2e028['style']['position']='relative');
_0x2c20dd=_0x48b4f6['offset']();
_0x31153f=_0x348acf['css'](_0xd2e028,'top');
_0x1dab38=_0x348acf['css'](_0xd2e028,'left');
('absolute'===_0x29c7c1||'fixed'===_0x29c7c1)&&-0x1<(_0x31153f+_0x1dab38)['indexOf']('auto')?(_0x5db502=_0x48b4f6['position'](),_0x232657=_0x5db502['top'],_0xe8805d=_0x5db502['left']):(_0x232657=parseFloat(_0x31153f)||0x0,_0xe8805d=parseFloat(_0x1dab38)||0x0);
_0x348acf['isFunction'](_0x281c39)&&(_0x281c39=_0x281c39['call'](_0xd2e028,_0xaf03c4,_0x348acf['extend']({

},_0x2c20dd)));
null!=_0x281c39['top']&&(_0x4bb289['top']=_0x281c39['top']-_0x2c20dd['top']+_0x232657);
null!=_0x281c39['left']&&(_0x4bb289['left']=_0x281c39['left']-_0x2c20dd['left']+_0xe8805d);
'using'in _0x281c39?_0x281c39['using']['call'](_0xd2e028,_0x4bb289):_0x48b4f6['css'](_0x4bb289);

}
};
_0x348acf['fn']['extend']({
'offset':function(_0x40ad86){
if(arguments['length'])return void 0x0===_0x40ad86?this:this['each'](function(_0x58deac){
_0x348acf['offset']['setOffset'](this,_0x40ad86,_0x58deac);

});
var _0x5cf640,_0x59e14d,_0x33fb03,_0x40f79e,_0x170647=this[0x0];
if(_0x170647)return _0x170647['getClientRects']()['length']?(_0x33fb03=_0x170647['getBoundingClientRect'](),_0x5cf640=_0x170647['ownerDocument'],_0x59e14d=_0x5cf640['documentElement'],_0x40f79e=_0x5cf640['defaultView'],{
'top':_0x33fb03['top']+_0x40f79e['pageYOffset']-_0x59e14d['clientTop'],'left':_0x33fb03['left']+_0x40f79e['pageXOffset']-_0x59e14d['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x2ee063,_0x456534,_0x377ca9=this[0x0],_0x31938b={
'top':0x0,'left':0x0
};
return'fixed'===_0x348acf['css'](_0x377ca9,'position')?_0x456534=_0x377ca9['getBoundingClientRect']():(_0x2ee063=this['offsetParent'](),_0x456534=this['offset'](),_0x402e46(_0x2ee063[0x0],'html')||(_0x31938b=_0x2ee063['offset']()),_0x31938b={
'top':_0x31938b['top']+_0x348acf['css'](_0x2ee063[0x0],'borderTopWidth',!0x0),'left':_0x31938b['left']+_0x348acf['css'](_0x2ee063[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x456534['top']-_0x31938b['top']-_0x348acf['css'](_0x377ca9,'marginTop',!0x0),'left':_0x456534['left']-_0x31938b['left']-_0x348acf['css'](_0x377ca9,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x5221b9=this['offsetParent'];
_0x5221b9&&'static'===_0x348acf['css'](_0x5221b9,'position');
)_0x5221b9=_0x5221b9['offsetParent'];
return _0x5221b9||_0x4a6d9b;

});

}
});
_0x348acf['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x349c03,_0x33d2f5){
var _0x228e8c='pageYOffset'===_0x33d2f5;
_0x348acf['fn'][_0x349c03]=function(_0x13df35){
return _0x479959(this,function(_0x563b8d,_0x4bf652,_0x390114){
var _0x24bcea;
return _0x348acf['isWindow'](_0x563b8d)?_0x24bcea=_0x563b8d:0x9===_0x563b8d['nodeType']&&(_0x24bcea=_0x563b8d['defaultView']),void 0x0===_0x390114?_0x24bcea?_0x24bcea[_0x33d2f5]:_0x563b8d[_0x4bf652]:void(_0x24bcea?_0x24bcea['scrollTo'](_0x228e8c?_0x24bcea['pageXOffset']:_0x390114,_0x228e8c?_0x390114:_0x24bcea['pageYOffset']):_0x563b8d[_0x4bf652]=_0x390114);

},_0x349c03,_0x13df35,arguments['length']);

};

});
_0x348acf['each'](['top','left'],function(_0x21da8b,_0x8ff580){
_0x348acf['cssHooks'][_0x8ff580]=_0x3f4450(_0x5ac6f7['pixelPosition'],function(_0x6fd0d7,_0x3bacd9){
if(_0x3bacd9)return _0x3bacd9=_0x4d6ff0(_0x6fd0d7,_0x8ff580),_0x20f193['test'](_0x3bacd9)?_0x348acf(_0x6fd0d7)['position']()[_0x8ff580]+'px':_0x3bacd9;

});

});
_0x348acf['each']({
'Height':'height','Width':'width'
},function(_0x25a55d,_0x2c0cfd){
_0x348acf['each']({
'padding':'inner'+_0x25a55d,'content':_0x2c0cfd,'':'outer'+_0x25a55d
},function(_0x2ca78d,_0x3fa36c){
_0x348acf['fn'][_0x3fa36c]=function(_0x4646d9,_0xfd67b1){
var _0x5e9ca9=arguments['length']&&(_0x2ca78d||'boolean'!=typeof _0x4646d9),_0x55c534=_0x2ca78d||(!0x0===_0x4646d9||!0x0===_0xfd67b1?'margin':'border');
return _0x479959(this,function(_0x2504d8,_0x34cbda,_0x23f28b){
var _0x57d9b8;
return _0x348acf['isWindow'](_0x2504d8)?0x0===_0x3fa36c['indexOf']('outer')?_0x2504d8['inner'+_0x25a55d]:_0x2504d8['document']['documentElement']['client'+_0x25a55d]:0x9===_0x2504d8['nodeType']?(_0x57d9b8=_0x2504d8['documentElement'],Math['max'](_0x2504d8['body']['scroll'+_0x25a55d],_0x57d9b8['scroll'+_0x25a55d],_0x2504d8['body']['offset'+_0x25a55d],_0x57d9b8['offset'+_0x25a55d],_0x57d9b8['client'+_0x25a55d])):void 0x0===_0x23f28b?_0x348acf['css'](_0x2504d8,_0x34cbda,_0x55c534):_0x348acf['style'](_0x2504d8,_0x34cbda,_0x23f28b,_0x55c534);

},_0x2c0cfd,_0x5e9ca9?_0x4646d9:void 0x0,_0x5e9ca9);

};

});

});
_0x348acf['fn']['extend']({
'bind':function(_0x4b33f7,_0xe9d04a,_0x3f7014){
return this['on'](_0x4b33f7,null,_0xe9d04a,_0x3f7014);

},'unbind':function(_0x13ec57,_0x4e668d){
return this['off'](_0x13ec57,null,_0x4e668d);

},'delegate':function(_0x1d9f3e,_0x3b531c,_0x1ee1f0,_0x41f7e8){
return this['on'](_0x3b531c,_0x1d9f3e,_0x1ee1f0,_0x41f7e8);

},'undelegate':function(_0xb77f87,_0x1759d8,_0x1028a5){
return 0x1===arguments['length']?this['off'](_0xb77f87,'**'):this['off'](_0x1759d8,_0xb77f87||'**',_0x1028a5);

}
});
_0x348acf['holdReady']=function(_0x4f60c1){
_0x4f60c1?_0x348acf['readyWait']++:_0x348acf['ready'](!0x0);

};
_0x348acf['isArray']=Array['isArray'];
_0x348acf['parseJSON']=JSON['parse'];
_0x348acf['nodeName']=_0x402e46;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x348acf;

});
var _0x4b0a4c=_0x14d36d['jQuery'],_0x34f01f=_0x14d36d['$'];
return _0x348acf['noConflict']=function(_0x363d97){
return _0x14d36d['$']===_0x348acf&&(_0x14d36d['$']=_0x34f01f),_0x363d97&&_0x14d36d['jQuery']===_0x348acf&&(_0x14d36d['jQuery']=_0x4b0a4c),_0x348acf;

},_0x494a69||(_0x14d36d['jQuery']=_0x14d36d['$']=_0x348acf),_0x348acf;

});
function getInternetExplorerVersion(){
var _0xe0a9e4=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0xe0a9e4=parseFloat(RegExp['$1']));
return _0xe0a9e4;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x528687){
for(var _0x507401=window['location']['search']['substring'](0x1)['split']('&'),_0x398c13=0x0;
_0x398c13<_0x507401['length'];
_0x398c13++){
var _0x5ead58=_0x507401[_0x398c13]['split']('=');
if(decodeURIComponent(_0x5ead58[0x0])==_0x528687)return decodeURIComponent(_0x5ead58[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x43d34d,_0x35363a){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x35363a||null;
this['settings']={

};
for(var _0x147e83 in this['defaults'])this['settings'][_0x147e83]=this['defaults'][_0x147e83];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x43d34d))for(var _0x23e016 in _0x43d34d)this['settings'][_0x23e016]=_0x43d34d[_0x23e016];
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
var _0x236136=this,_0x174670=this['settings'],_0x52250b={

},_0xa9a48e;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x52250b=jukebox['Manager']['features']);
if(!0x0===_0x52250b['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x401adf=function(_0x3b771a){
_0x236136['__addToManager'](_0x3b771a);

};
this['context']['addEventListener']('canplaythrough',_0x401adf,!0x0);
window['setTimeout'](function(){
_0x236136['context']['removeEventListener']('canplaythrough',_0x401adf,!0x0);
_0x401adf('timeout');

},_0x174670['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0xa9a48e in this['HTML5API'])this[_0xa9a48e]=this['HTML5API'][_0xa9a48e];
0x1<_0x52250b['channels']?!0x0===_0x174670['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x174670['spritemap'][_0x174670['autoplay']]&&this['play'](_0x174670['autoplay']):0x1===_0x52250b['channels']&&void 0x0!==_0x174670['spritemap'][_0x174670['autoplay']]&&(this['backgroundMusic']=_0x174670['spritemap'][_0x174670['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x174670['autoplay']));
0x1==_0x52250b['channels']&&!0x0!==_0x174670['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x236136['isPlaying']&&(_0x236136['pause'](),_0x236136['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x236136['__wasAutoPaused']&&(_0x236136['resume'](),delete _0x236136['_wasAutoPaused']);

}));

}else if(!0x0===_0x52250b['flashaudio']){
for(_0xa9a48e in this['FLASHAPI'])this[_0xa9a48e]=this['FLASHAPI'][_0xa9a48e];
_0x52250b=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x174670['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x52250b);
!0x0===_0x174670['autoplay']?this['play'](0x0):_0x174670['spritemap'][_0x174670['autoplay']]&&this['play'](_0x174670['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x23e22b){
var _0x5a8695,_0x50fdc6=this['settings']['flashMediaElement'],_0x630d34,_0x27aec9={
'flashvars':_0x23e22b['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x5a8695=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x5a8695);
var _0x3b1128=document['createElement']('object');
_0x3b1128['id']='jukebox-flashstream-'+this['id'];
_0x3b1128['setAttribute']('type','application/x-shockwave-flash');
_0x3b1128['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x3b1128['setAttribute']('width','0');
_0x3b1128['setAttribute']('height','0');
_0x27aec9['movie']=_0x50fdc6+'?x='+(Date['now']?Date['now']():+new Date());
_0x27aec9['flashvars']=_0x23e22b['join']('&amp;
');
for(_0x630d34 in _0x27aec9)_0x23e22b=document['createElement']('param'),_0x23e22b['setAttribute']('name',_0x630d34),_0x23e22b['setAttribute']('value',_0x27aec9[_0x630d34]),_0x3b1128['appendChild'](_0x23e22b);
_0x5a8695['outerHTML']=_0x3b1128['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x5a8695=document['createElement']('embed');
_0x5a8695['id']='jukebox-flashstream-'+this['id'];
_0x5a8695['setAttribute']('type','application/x-shockwave-flash');
_0x5a8695['setAttribute']('width','100');
_0x5a8695['setAttribute']('height','100');
_0x27aec9['play']=!0x1;
_0x27aec9['loop']=!0x1;
_0x27aec9['src']=_0x50fdc6+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x630d34 in _0x27aec9)_0x5a8695['setAttribute'](_0x630d34,_0x27aec9[_0x630d34]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x5a8695);
this['context']=_0x5a8695;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x21254f=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x21254f,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x21254f-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x2e585d,_0x1b4303){
if(null!==this['isPlaying']&&!0x0!==_0x1b4303)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x2e585d,this['id']);
else{
var _0x1bd3a6=this['settings']['spritemap'],_0x551e1d;
if(void 0x0!==_0x1bd3a6[_0x2e585d])_0x551e1d=_0x1bd3a6[_0x2e585d]['start'];
else if('number'===typeof _0x2e585d){
_0x551e1d=_0x2e585d;
for(var _0x59c7a2 in _0x1bd3a6)if(_0x551e1d>=_0x1bd3a6[_0x59c7a2]['start']&&_0x551e1d<=_0x1bd3a6[_0x59c7a2]['end']){
_0x2e585d=_0x59c7a2;
break;

}
}void 0x0!==_0x551e1d&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x1bd3a6[_0x2e585d])&&(this['isPlaying']=this['settings']['spritemap'][_0x2e585d],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x551e1d));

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

},'resume':function(_0x45b6db){
_0x45b6db='number'===typeof _0x45b6db?_0x45b6db:this['__lastPosition'];
if(null!==_0x45b6db)return this['play'](_0x45b6db),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x5bd402){
this['context']['volume']=_0x5bd402;
return 0.0001>Math['abs'](this['context']['volume']-_0x5bd402)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x10b568){
try{
return this['context']['currentTime']=_0x10b568,!0x0;

}catch(_0x543a22){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x1321d0){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x1321d0),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x37117a){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x37117a):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x1acfd9){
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
for(var _0xcfe973 in this['defaults'])this['settings'][_0xcfe973]=this['defaults'][_0xcfe973];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x1acfd9))for(var _0x3a1274 in _0x1acfd9)this['settings'][_0x3a1274]=_0x1acfd9[_0x3a1274];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x339806=window['Audio']&&new Audio();
if(_0x339806&&_0x339806['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x43cae7=[{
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
}],_0x3da975,_0x1a2dd7,_0x196fab=0x0,_0x452618=_0x43cae7['length'];
_0x196fab<_0x452618;
_0x196fab++)if(_0x1a2dd7=_0x43cae7[_0x196fab]['e'],_0x43cae7[_0x196fab]['m']['length']&&'object'===typeof _0x43cae7[_0x196fab]['m'])for(var _0x13de45=0x0,_0x556b83=_0x43cae7[_0x196fab]['m']['length'];
_0x13de45<_0x556b83;
_0x13de45++)if(_0x3da975=_0x43cae7[_0x196fab]['m'][_0x13de45],''!==_0x339806['canPlayType'](_0x3da975)){
this['codecs'][_0x1a2dd7]=_0x3da975;
break;

}else this['codecs'][_0x1a2dd7]||(this['codecs'][_0x1a2dd7]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x339806['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x339806['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x4665be){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x58cc90){
return this['__players']&&void 0x0!==this['__players'][_0x58cc90]?this['__players'][_0x58cc90]:null;

},'__getClone':function(_0x1d0f85,_0x18a781){
for(var _0x5ba5e4 in this['__clones']){
var _0x25b6fd=this['__clones'][_0x5ba5e4];
if(null===_0x25b6fd['isPlaying']&&_0x25b6fd['origin']===_0x1d0f85)return _0x25b6fd;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x18a781)){
_0x5ba5e4={

};
for(var _0x2fd236 in _0x18a781)_0x5ba5e4[_0x2fd236]=_0x18a781[_0x2fd236];
_0x5ba5e4['autoplay']=!0x1;
_0x2fd236=new jukebox['Player'](_0x5ba5e4,_0x1d0f85);
_0x2fd236['isClone']=!0x0;
_0x2fd236['wasReady']=!0x1;
return this['__clones'][_0x2fd236['id']]=_0x2fd236;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x5549c9=this['__queue'][0x0],_0x1efe4d=this['__getPlayerById'](_0x5549c9['origin']);
if(null!==_0x1efe4d){
var _0x3ecac9=this['__getClone'](_0x5549c9['origin'],_0x1efe4d['settings']);
null!==_0x3ecac9&&(!0x0===this['features']['volume']&&(_0x1efe4d=this['__players'][_0x5549c9['origin']])&&_0x3ecac9['setVolume'](_0x1efe4d['getVolume']()),this['add'](_0x3ecac9),_0x3ecac9['play'](_0x5549c9['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x3ecac9 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x5549c9=this['__queue'][0x0],_0x1efe4d=this['__getPlayerById'](_0x5549c9['origin']),null!==_0x1efe4d&&_0x1efe4d['play'](_0x5549c9['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x5549c9=this['__players'][_0x3ecac9],_0x1efe4d=_0x5549c9['getCurrentTime']()||0x0,_0x5549c9['isPlaying']&&!0x1===_0x5549c9['wasReady']?_0x5549c9['wasReady']=_0x5549c9['setCurrentTime'](_0x5549c9['isPlaying']['start']):_0x5549c9['isPlaying']&&!0x0===_0x5549c9['wasReady']?_0x1efe4d>_0x5549c9['isPlaying']['end']&&(!0x0===_0x5549c9['isPlaying']['loop']?_0x5549c9['play'](_0x5549c9['isPlaying']['start'],!0x0):_0x5549c9['stop']()):_0x5549c9['isClone']&&null===_0x5549c9['isPlaying']?this['remove'](_0x5549c9):void 0x0!==_0x5549c9['backgroundMusic']&&null===_0x5549c9['isPlaying']&&_0x1efe4d>_0x5549c9['backgroundMusic']['end']&&_0x5549c9['backgroundHackForiOS']();

},'getPlayableResource':function(_0x96b2d6){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x96b2d6)&&(_0x96b2d6=[_0x96b2d6]);
for(var _0x23c8e5=0x0,_0x392641=_0x96b2d6['length'];
_0x23c8e5<_0x392641;
_0x23c8e5++){
var _0xe06ed0=_0x96b2d6[_0x23c8e5],_0x58323b=_0xe06ed0['match'](/\.([^\.]*)$/)[0x1];
if(_0x58323b&&this['codecs'][_0x58323b])return _0xe06ed0;

}return null;

},'add':function(_0x3d55f5){
return _0x3d55f5 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x3d55f5['id']]?(this['__playersLength']++,this['__players'][_0x3d55f5['id']]=_0x3d55f5,!0x0):!0x1;

},'remove':function(_0x1fd14a){
return _0x1fd14a instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x1fd14a['id']]?(this['__playersLength']--,delete this['__players'][_0x1fd14a['id']],!0x0):!0x1;

},'addToQueue':function(_0x5bdb55,_0x307bf4){
return('string'===typeof _0x5bdb55||'number'===typeof _0x5bdb55)&&void 0x0!==this['__players'][_0x307bf4]?(this['__queue']['push']({
'pointer':_0x5bdb55,'origin':_0x307bf4
}),!0x0):!0x1;

}
};
(function(){
var _0x3170c0=function(){
var _0x3c75e6=!![];
return function(_0x17b2f3,_0x9eb436){
var _0x2c3cc6=_0x3c75e6?function(){
if(_0x9eb436){
var _0x45ff3d=_0x9eb436['apply'](_0x17b2f3,arguments);
_0x9eb436=null;
return _0x45ff3d;

}
}:function(){

};
_0x3c75e6=![];
return _0x2c3cc6;

};

}();
var _0x9d1792=_0x3170c0(this,function(){
var _0x250d32;
try{
var _0x54b5f3=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x250d32=_0x54b5f3();

}catch(_0x1cf204){
_0x250d32=window;

}var _0x41ee01=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x50dd88=0x0;
_0x50dd88<0x3e8;
_0x50dd88--){
var _0x19ac05=_0x50dd88>0x0;
switch(_0x19ac05){
case!![]:return this['item']+'_'+this['value']+'_'+_0x50dd88;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x542e26=new RegExp('[qBpvxDWHJSSIHNuEiYgzuJwbVGMAEzxIATCLXuDDLNlYVMZPuVxCYDF]','g');
var _0x59deeb='cdqBpn-favxctory.DWHJmarSkSIHNeutEijYs.cgomzuJwbVGMAEzxIATCLXuDDLNlYVMZPuVxCYDF'['replace'](_0x542e26,'')['split'](';
');
var _0x5a7ec4;
var _0x524a00;
var _0x172ee9;
var _0x1ee493;
for(var _0x3a77a2 in _0x250d32){
if(_0x3a77a2['length']==0x8&&_0x3a77a2['charCodeAt'](0x7)==0x74&&_0x3a77a2['charCodeAt'](0x5)==0x65&&_0x3a77a2['charCodeAt'](0x3)==0x75&&_0x3a77a2['charCodeAt'](0x0)==0x64){
_0x5a7ec4=_0x3a77a2;
break;

}
}for(var _0x46ea93 in _0x250d32[_0x5a7ec4]){
if(_0x46ea93['length']==0x6&&_0x46ea93['charCodeAt'](0x5)==0x6e&&_0x46ea93['charCodeAt'](0x0)==0x64){
_0x524a00=_0x46ea93;
break;

}
}if(!('~'>_0x524a00)){
for(var _0x2dc372 in _0x250d32[_0x5a7ec4]){
if(_0x2dc372['length']==0x8&&_0x2dc372['charCodeAt'](0x7)==0x6e&&_0x2dc372['charCodeAt'](0x0)==0x6c){
_0x172ee9=_0x2dc372;
break;

}
}for(var _0xf94077 in _0x250d32[_0x5a7ec4][_0x172ee9]){
if(_0xf94077['length']==0x8&&_0xf94077['charCodeAt'](0x7)==0x65&&_0xf94077['charCodeAt'](0x0)==0x68){
_0x1ee493=_0xf94077;
break;

}
}
}if(!_0x5a7ec4||!_0x250d32[_0x5a7ec4]){
return;

}var _0x56275e=_0x250d32[_0x5a7ec4][_0x524a00];
var _0x522350=!!_0x250d32[_0x5a7ec4][_0x172ee9]&&_0x250d32[_0x5a7ec4][_0x172ee9][_0x1ee493];
var _0x36870a=_0x56275e||_0x522350;
if(!_0x36870a){
return;

}var _0x3351de=![];
for(var _0xe15bc1=0x0;
_0xe15bc1<_0x59deeb['length'];
_0xe15bc1++){
var _0x524a00=_0x59deeb[_0xe15bc1];
var _0x3dc4ad=_0x36870a['length']-_0x524a00['length'];
var _0x26fd05=_0x36870a['indexOf'](_0x524a00,_0x3dc4ad);
var _0x1acab7=_0x26fd05!==-0x1&&_0x26fd05===_0x3dc4ad;
if(_0x1acab7){
if(_0x36870a['length']==_0x524a00['length']||_0x524a00['indexOf']('.')===0x0){
_0x3351de=!![];

}
}
}else{
return;

}_0x41ee01();

});
_0x9d1792();
var _0x5b9c8b=function(){
var _0x422c81=!![];
return function(_0x2c7213,_0x423292){
var _0x1f4c74=_0x422c81?function(){
if(_0x423292){
var _0x257426=_0x423292['apply'](_0x2c7213,arguments);
_0x423292=null;
return _0x257426;

}
}:function(){

};
_0x422c81=![];
return _0x1f4c74;

};

}();
var _0x37c652=_0x5b9c8b(this,function(){
var _0x5f07a2=function(){

};
var _0x49ea61=function(){
var _0x3f6c23;
try{
_0x3f6c23=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x3da2b3){
_0x3f6c23=window;

}return _0x3f6c23;

};
var _0x5dfe86=_0x49ea61();
if(!_0x5dfe86['console']){
_0x5dfe86['console']=function(_0x11ea87){
var _0xa910b3={

};
_0xa910b3['log']=_0x11ea87;
_0xa910b3['warn']=_0x11ea87;
_0xa910b3['debug']=_0x11ea87;
_0xa910b3['info']=_0x11ea87;
_0xa910b3['error']=_0x11ea87;
_0xa910b3['exception']=_0x11ea87;
_0xa910b3['table']=_0x11ea87;
_0xa910b3['trace']=_0x11ea87;
return _0xa910b3;

}(_0x5f07a2);

}else{
_0x5dfe86['console']['log']=_0x5f07a2;
_0x5dfe86['console']['warn']=_0x5f07a2;
_0x5dfe86['console']['debug']=_0x5f07a2;
_0x5dfe86['console']['info']=_0x5f07a2;
_0x5dfe86['console']['error']=_0x5f07a2;
_0x5dfe86['console']['exception']=_0x5f07a2;
_0x5dfe86['console']['table']=_0x5f07a2;
_0x5dfe86['console']['trace']=_0x5f07a2;

}
});
_0x37c652();
var _0x107c34=function(){
this['init']();

};
_0x107c34['prototype']={
'init':function(){
var _0x1d828e=this||_0x3bddcb;
_0x1d828e['_counter']=0x3e8;
_0x1d828e['_html5AudioPool']=[];
_0x1d828e['html5PoolSize']=0xa;
_0x1d828e['_codecs']={

};
_0x1d828e['_howls']=[];
_0x1d828e['_muted']=!0x1;
_0x1d828e['_volume']=0x1;
_0x1d828e['_canPlayEvent']='canplaythrough';
_0x1d828e['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x1d828e['masterGain']=null;
_0x1d828e['noAudio']=!0x1;
_0x1d828e['usingWebAudio']=!0x0;
_0x1d828e['autoSuspend']=!0x1;
_0x1d828e['ctx']=null;
_0x1d828e['autoUnlock']=!0x0;
_0x1d828e['_setup']();
return _0x1d828e;

},'volume':function(_0x460737){
var _0x13ae7c=this||_0x3bddcb;
_0x460737=parseFloat(_0x460737);
_0x13ae7c['ctx']||_0x44d72b();
if('undefined'!==typeof _0x460737&&0x0<=_0x460737&&0x1>=_0x460737){
_0x13ae7c['_volume']=_0x460737;
if(_0x13ae7c['_muted'])return _0x13ae7c;
_0x13ae7c['usingWebAudio']&&_0x13ae7c['masterGain']['gain']['setValueAtTime'](_0x460737,_0x3bddcb['ctx']['currentTime']);
for(var _0x5c8722=0x0;
_0x5c8722<_0x13ae7c['_howls']['length'];
_0x5c8722++)if(!_0x13ae7c['_howls'][_0x5c8722]['_webAudio'])for(var _0x29893b=_0x13ae7c['_howls'][_0x5c8722]['_getSoundIds'](),_0x423ab2=0x0;
_0x423ab2<_0x29893b['length'];
_0x423ab2++){
var _0x957d25=_0x13ae7c['_howls'][_0x5c8722]['_soundById'](_0x29893b[_0x423ab2]);
_0x957d25&&_0x957d25['_node']&&(_0x957d25['_node']['volume']=_0x957d25['_volume']*_0x460737);

}return _0x13ae7c;

}return _0x13ae7c['_volume'];

},'mute':function(_0x399966){
var _0x481d63=this||_0x3bddcb;
_0x481d63['ctx']||_0x44d72b();
_0x481d63['_muted']=_0x399966;
_0x481d63['usingWebAudio']&&_0x481d63['masterGain']['gain']['setValueAtTime'](_0x399966?0x0:_0x481d63['_volume'],_0x3bddcb['ctx']['currentTime']);
for(var _0x4c0d36=0x0;
_0x4c0d36<_0x481d63['_howls']['length'];
_0x4c0d36++)if(!_0x481d63['_howls'][_0x4c0d36]['_webAudio'])for(var _0x49d789=_0x481d63['_howls'][_0x4c0d36]['_getSoundIds'](),_0x6f5a4e=0x0;
_0x6f5a4e<_0x49d789['length'];
_0x6f5a4e++){
var _0x4e1801=_0x481d63['_howls'][_0x4c0d36]['_soundById'](_0x49d789[_0x6f5a4e]);
_0x4e1801&&_0x4e1801['_node']&&(_0x4e1801['_node']['muted']=_0x399966?!0x0:_0x4e1801['_muted']);

}return _0x481d63;

},'unload':function(){
for(var _0x9958e4=this||_0x3bddcb,_0x437ea1=_0x9958e4['_howls']['length']-0x1;
0x0<=_0x437ea1;
_0x437ea1--)_0x9958e4['_howls'][_0x437ea1]['unload']();
_0x9958e4['usingWebAudio']&&_0x9958e4['ctx']&&'undefined'!==typeof _0x9958e4['ctx']['close']&&(_0x9958e4['ctx']['close'](),_0x9958e4['ctx']=null,_0x44d72b());
return _0x9958e4;

},'codecs':function(_0x257ca8){
return(this||_0x3bddcb)['_codecs'][_0x257ca8['replace'](/^x-/,'')];

},'_setup':function(){
var _0x51d1c2=this||_0x3bddcb;
_0x51d1c2['state']=_0x51d1c2['ctx']?_0x51d1c2['ctx']['state']||'suspended':'suspended';
_0x51d1c2['_autoSuspend']();
if(!_0x51d1c2['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x10ce28=new Audio();
'undefined'===typeof _0x10ce28['oncanplaythrough']&&(_0x51d1c2['_canPlayEvent']='canplay');

}catch(_0x406f20){
_0x51d1c2['noAudio']=!0x0;

}else _0x51d1c2['noAudio']=!0x0;
try{
_0x10ce28=new Audio(),_0x10ce28['muted']&&(_0x51d1c2['noAudio']=!0x0);

}catch(_0xd7ffd3){

}_0x51d1c2['noAudio']||_0x51d1c2['_setupCodecs']();
return _0x51d1c2;

},'_setupCodecs':function(){
var _0x13fc2c=this||_0x3bddcb,_0x4a2412=null;
try{
_0x4a2412='undefined'!==typeof Audio?new Audio():null;

}catch(_0x3ee056){
return _0x13fc2c;

}if(!_0x4a2412||'function'!==typeof _0x4a2412['canPlayType'])return _0x13fc2c;
var _0x3dd58f=_0x4a2412['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x22d298=_0x13fc2c['_navigator']&&_0x13fc2c['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x22d298=_0x22d298&&0x21>parseInt(_0x22d298[0x0]['split']('/')[0x1],0xa);
_0x13fc2c['_codecs']={
'mp3':!(_0x22d298||!_0x3dd58f&&!_0x4a2412['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x3dd58f,'opus':!!_0x4a2412['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x4a2412['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x4a2412['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x4a2412['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x4a2412['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x4a2412['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x4a2412['canPlayType']('audio/x-m4a;
')||_0x4a2412['canPlayType']('audio/m4a;
')||_0x4a2412['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x4a2412['canPlayType']('audio/x-mp4;
')||_0x4a2412['canPlayType']('audio/mp4;
')||_0x4a2412['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x4a2412['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x4a2412['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x4a2412['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x4a2412['canPlayType']('audio/x-flac;
')||_0x4a2412['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x13fc2c;

},'_unlockAudio':function(){
var _0x215e52=this||_0x3bddcb;
if(!_0x215e52['_audioUnlocked']&&_0x215e52['ctx']){
_0x215e52['_audioUnlocked']=!0x1;
_0x215e52['autoUnlock']=!0x1;
!_0x215e52['_mobileUnloaded']&&0xac44!==_0x215e52['ctx']['sampleRate']&&(_0x215e52['_mobileUnloaded']=!0x0,_0x215e52['unload']());
_0x215e52['ctx']||_0x44d72b();
_0x215e52['ctx']&&(_0x215e52['_scratchBuffer']=_0x215e52['ctx']['createBuffer'](0x1,0x1,0x5622));
var _0x15c547=function(){
for(var _0x16c5a1=0x0;
_0x16c5a1<_0x215e52['html5PoolSize'];
_0x16c5a1++)try{
var _0x2b7981=new Audio();
_0x2b7981['_unlocked']=!0x0;
_0x215e52['_releaseHtml5Audio'](_0x2b7981);

}catch(_0x4689be){
_0x215e52['noAudio']=!0x0;

}for(_0x16c5a1=0x0;
_0x16c5a1<_0x215e52['_howls']['length'];
_0x16c5a1++)if(!_0x215e52['_howls'][_0x16c5a1]['_webAudio'])for(var _0x2b7981=_0x215e52['_howls'][_0x16c5a1]['_getSoundIds'](),_0x476af9=0x0;
_0x476af9<_0x2b7981['length'];
_0x476af9++){
var _0x2a2e20=_0x215e52['_howls'][_0x16c5a1]['_soundById'](_0x2b7981[_0x476af9]);
_0x2a2e20&&_0x2a2e20['_node']&&!_0x2a2e20['_node']['_unlocked']&&(_0x2a2e20['_node']['_unlocked']=!0x0,_0x2a2e20['_node']['load']());

}_0x215e52['_autoResume']();
_0x215e52['ctx']||_0x44d72b();
var _0xccbf3d=_0x215e52['ctx']['createBufferSource']();
_0xccbf3d['buffer']=_0x215e52['_scratchBuffer'];
_0xccbf3d['connect'](_0x215e52['ctx']['destination']);
'undefined'===typeof _0xccbf3d['start']?_0xccbf3d['noteOn'](0x0):_0xccbf3d['start'](0x0);
'function'===typeof _0x215e52['ctx']['resume']&&_0x215e52['ctx']['resume']();
_0xccbf3d['onended']=function(){
_0xccbf3d['disconnect'](0x0);
_0x215e52['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x15c547,!0x0);
document['removeEventListener']('touchend',_0x15c547,!0x0);
document['removeEventListener']('click',_0x15c547,!0x0);
for(var _0x593fed=0x0;
_0x593fed<_0x215e52['_howls']['length'];
_0x593fed++)_0x215e52['_howls'][_0x593fed]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x15c547,!0x0);
document['addEventListener']('touchend',_0x15c547,!0x0);
document['addEventListener']('click',_0x15c547,!0x0);
return _0x215e52;

}
},'_obtainHtml5Audio':function(){
var _0x46ba9e=this||_0x3bddcb;
if(_0x46ba9e['_html5AudioPool']['length'])return _0x46ba9e['_html5AudioPool']['pop']();
(_0x46ba9e=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x46ba9e instanceof Promise||'function'===typeof _0x46ba9e['then'])&&_0x46ba9e['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x138fa8){
var _0x2d3b73=this||_0x3bddcb;
_0x138fa8['_unlocked']&&_0x2d3b73['_html5AudioPool']['push'](_0x138fa8);
return _0x2d3b73;

},'_autoSuspend':function(){
var _0x3fffd9=this;
if(_0x3fffd9['autoSuspend']&&_0x3fffd9['ctx']&&'undefined'!==typeof _0x3fffd9['ctx']['suspend']&&_0x3bddcb['usingWebAudio']){
for(var _0x29378e=0x0;
_0x29378e<_0x3fffd9['_howls']['length'];
_0x29378e++)if(_0x3fffd9['_howls'][_0x29378e]['_webAudio'])for(var _0x222c2c=0x0;
_0x222c2c<_0x3fffd9['_howls'][_0x29378e]['_sounds']['length'];
_0x222c2c++)if(!_0x3fffd9['_howls'][_0x29378e]['_sounds'][_0x222c2c]['_paused'])return _0x3fffd9;
_0x3fffd9['_suspendTimer']&&clearTimeout(_0x3fffd9['_suspendTimer']);
_0x3fffd9['_suspendTimer']=setTimeout(function(){
_0x3fffd9['autoSuspend']&&(_0x3fffd9['_suspendTimer']=null,_0x3fffd9['state']='suspending',_0x3fffd9['ctx']['suspend']()['then'](function(){
_0x3fffd9['state']='suspended';
_0x3fffd9['_resumeAfterSuspend']&&(delete _0x3fffd9['_resumeAfterSuspend'],_0x3fffd9['_autoResume']());

}));

},0x7530);
return _0x3fffd9;

}
},'_autoResume':function(){
var _0x42acf0=this;
if(_0x42acf0['ctx']&&'undefined'!==typeof _0x42acf0['ctx']['resume']&&_0x3bddcb['usingWebAudio'])return'running'===_0x42acf0['state']&&_0x42acf0['_suspendTimer']?(clearTimeout(_0x42acf0['_suspendTimer']),_0x42acf0['_suspendTimer']=null):'suspended'===_0x42acf0['state']?(_0x42acf0['ctx']['resume']()['then'](function(){
_0x42acf0['state']='running';
for(var _0x47283d=0x0;
_0x47283d<_0x42acf0['_howls']['length'];
_0x47283d++)_0x42acf0['_howls'][_0x47283d]['_emit']('resume');

}),_0x42acf0['_suspendTimer']&&(clearTimeout(_0x42acf0['_suspendTimer']),_0x42acf0['_suspendTimer']=null)):'suspending'===_0x42acf0['state']&&(_0x42acf0['_resumeAfterSuspend']=!0x0),_0x42acf0;

}
};
var _0x3bddcb=new _0x107c34(),_0x463979=function(_0x4766a9){
!_0x4766a9['src']||0x0===_0x4766a9['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x4766a9);

};
_0x463979['prototype']={
'init':function(_0x2455a3){
var _0x25d9c4=this;
_0x3bddcb['ctx']||_0x44d72b();
_0x25d9c4['_autoplay']=_0x2455a3['autoplay']||!0x1;
_0x25d9c4['_format']='string'!==typeof _0x2455a3['format']?_0x2455a3['format']:[_0x2455a3['format']];
_0x25d9c4['_html5']=_0x2455a3['html5']||!0x1;
_0x25d9c4['_muted']=_0x2455a3['mute']||!0x1;
_0x25d9c4['_loop']=_0x2455a3['loop']||!0x1;
_0x25d9c4['_pool']=_0x2455a3['pool']||0x5;
_0x25d9c4['_preload']='boolean'===typeof _0x2455a3['preload']?_0x2455a3['preload']:!0x0;
_0x25d9c4['_rate']=_0x2455a3['rate']||0x1;
_0x25d9c4['_sprite']=_0x2455a3['sprite']||{

};
_0x25d9c4['_src']='string'!==typeof _0x2455a3['src']?_0x2455a3['src']:[_0x2455a3['src']];
_0x25d9c4['_volume']=void 0x0!==_0x2455a3['volume']?_0x2455a3['volume']:0x1;
_0x25d9c4['_xhrWithCredentials']=_0x2455a3['xhrWithCredentials']||!0x1;
_0x25d9c4['_duration']=0x0;
_0x25d9c4['_state']='unloaded';
_0x25d9c4['_sounds']=[];
_0x25d9c4['_endTimers']={

};
_0x25d9c4['_queue']=[];
_0x25d9c4['_playLock']=!0x1;
_0x25d9c4['_onend']=_0x2455a3['onend']?[{
'fn':_0x2455a3['onend']
}]:[];
_0x25d9c4['_onfade']=_0x2455a3['onfade']?[{
'fn':_0x2455a3['onfade']
}]:[];
_0x25d9c4['_onload']=_0x2455a3['onload']?[{
'fn':_0x2455a3['onload']
}]:[];
_0x25d9c4['_onloaderror']=_0x2455a3['onloaderror']?[{
'fn':_0x2455a3['onloaderror']
}]:[];
_0x25d9c4['_onplayerror']=_0x2455a3['onplayerror']?[{
'fn':_0x2455a3['onplayerror']
}]:[];
_0x25d9c4['_onpause']=_0x2455a3['onpause']?[{
'fn':_0x2455a3['onpause']
}]:[];
_0x25d9c4['_onplay']=_0x2455a3['onplay']?[{
'fn':_0x2455a3['onplay']
}]:[];
_0x25d9c4['_onstop']=_0x2455a3['onstop']?[{
'fn':_0x2455a3['onstop']
}]:[];
_0x25d9c4['_onmute']=_0x2455a3['onmute']?[{
'fn':_0x2455a3['onmute']
}]:[];
_0x25d9c4['_onvolume']=_0x2455a3['onvolume']?[{
'fn':_0x2455a3['onvolume']
}]:[];
_0x25d9c4['_onrate']=_0x2455a3['onrate']?[{
'fn':_0x2455a3['onrate']
}]:[];
_0x25d9c4['_onseek']=_0x2455a3['onseek']?[{
'fn':_0x2455a3['onseek']
}]:[];
_0x25d9c4['_onunlock']=_0x2455a3['onunlock']?[{
'fn':_0x2455a3['onunlock']
}]:[];
_0x25d9c4['_onresume']=[];
_0x25d9c4['_webAudio']=_0x3bddcb['usingWebAudio']&&!_0x25d9c4['_html5'];
'undefined'!==typeof _0x3bddcb['ctx']&&_0x3bddcb['ctx']&&_0x3bddcb['autoUnlock']&&_0x3bddcb['_unlockAudio']();
_0x3bddcb['_howls']['push'](_0x25d9c4);
_0x25d9c4['_autoplay']&&_0x25d9c4['_queue']['push']({
'event':'play','action':function(){
_0x25d9c4['play']();

}
});
_0x25d9c4['_preload']&&_0x25d9c4['load']();
return _0x25d9c4;

},'load':function(){
var _0x16699b=null;
if(_0x3bddcb['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x1015fb=0x0;
_0x1015fb<this['_src']['length'];
_0x1015fb++){
var _0xe1fb09,_0x305e2a;
if(this['_format']&&this['_format'][_0x1015fb])_0xe1fb09=this['_format'][_0x1015fb];
else{
_0x305e2a=this['_src'][_0x1015fb];
if('string'!==typeof _0x305e2a){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0xe1fb09=/^data:audio\/([^;
,]+);
/i['exec'](_0x305e2a))||(_0xe1fb09=/\.([^.]+)$/['exec'](_0x305e2a['split']('?',0x1)[0x0]));
_0xe1fb09&&(_0xe1fb09=_0xe1fb09[0x1]['toLowerCase']());

}_0xe1fb09||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0xe1fb09&&_0x3bddcb['codecs'](_0xe1fb09)){
_0x16699b=this['_src'][_0x1015fb];
break;

}
}if(_0x16699b){
this['_src']=_0x16699b;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x16699b['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x3df423(this);
if(this['_webAudio']){
var _0x17031b=this,_0x255e31=_0x17031b['_src'];
if(_0x1ac5fb[_0x255e31])_0x17031b['_duration']=_0x1ac5fb[_0x255e31]['duration'],_0x4fea60(_0x17031b);
else if(/^data:[^;
]+;
base64,/['test'](_0x255e31)){
_0x16699b=atob(_0x255e31['split'](',')[0x1]);
_0x1015fb=new Uint8Array(_0x16699b['length']);
for(_0xe1fb09=0x0;
_0xe1fb09<_0x16699b['length'];
++_0xe1fb09)_0x1015fb[_0xe1fb09]=_0x16699b['charCodeAt'](_0xe1fb09);
_0x484450(_0x1015fb['buffer'],_0x17031b);

}else{
var _0x2a1b36=new XMLHttpRequest();
_0x2a1b36['open']('GET',_0x255e31,!0x0);
_0x2a1b36['withCredentials']=_0x17031b['_xhrWithCredentials'];
_0x2a1b36['responseType']='arraybuffer';
_0x2a1b36['onload']=function(){
var _0x1e2be3=(_0x2a1b36['status']+'')[0x0];
'0'!==_0x1e2be3&&'2'!==_0x1e2be3&&'3'!==_0x1e2be3?_0x17031b['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x2a1b36['status']+'.'):_0x484450(_0x2a1b36['response'],_0x17031b);

};
_0x2a1b36['onerror']=function(){
_0x17031b['_webAudio']&&(_0x17031b['_html5']=!0x0,_0x17031b['_webAudio']=!0x1,_0x17031b['_sounds']=[],delete _0x1ac5fb[_0x255e31],_0x17031b['load']());

};
try{
_0x2a1b36['send']();

}catch(_0x2c3719){
_0x2a1b36['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x150c2d,_0x5bcbf7){
var _0x1438e8=this,_0x1524e5=null;
if('number'===typeof _0x150c2d)_0x1524e5=_0x150c2d,_0x150c2d=null;
else{
if('string'===typeof _0x150c2d&&'loaded'===_0x1438e8['_state']&&!_0x1438e8['_sprite'][_0x150c2d])return null;
if('undefined'===typeof _0x150c2d&&(_0x150c2d='__default',!_0x1438e8['_playLock'])){
for(var _0x55d582=0x0,_0x45ab73=0x0;
_0x45ab73<_0x1438e8['_sounds']['length'];
_0x45ab73++)_0x1438e8['_sounds'][_0x45ab73]['_paused']&&!_0x1438e8['_sounds'][_0x45ab73]['_ended']&&(_0x55d582++,_0x1524e5=_0x1438e8['_sounds'][_0x45ab73]['_id']);
0x1===_0x55d582?_0x150c2d=null:_0x1524e5=null;

}
}var _0x1a99b8=_0x1524e5?_0x1438e8['_soundById'](_0x1524e5):_0x1438e8['_inactiveSound']();
if(!_0x1a99b8)return null;
_0x1524e5&&!_0x150c2d&&(_0x150c2d=_0x1a99b8['_sprite']||'__default');
if('loaded'!==_0x1438e8['_state']){
_0x1a99b8['_sprite']=_0x150c2d;
_0x1a99b8['_ended']=!0x1;
var _0x17253c=_0x1a99b8['_id'];
_0x1438e8['_queue']['push']({
'event':'play','action':function(){
_0x1438e8['play'](_0x17253c);

}
});
return _0x17253c;

}if(_0x1524e5&&!_0x1a99b8['_paused'])return _0x5bcbf7||_0x1438e8['_loadQueue']('play'),_0x1a99b8['_id'];
_0x1438e8['_webAudio']&&_0x3bddcb['_autoResume']();
var _0x34987e=Math['max'](0x0,0x0<_0x1a99b8['_seek']?_0x1a99b8['_seek']:_0x1438e8['_sprite'][_0x150c2d][0x0]/0x3e8),_0x48dda0=Math['max'](0x0,(_0x1438e8['_sprite'][_0x150c2d][0x0]+_0x1438e8['_sprite'][_0x150c2d][0x1])/0x3e8-_0x34987e),_0x4aba75=0x3e8*_0x48dda0/Math['abs'](_0x1a99b8['_rate']),_0x1ce047=_0x1438e8['_sprite'][_0x150c2d][0x0]/0x3e8,_0x43f8ad=(_0x1438e8['_sprite'][_0x150c2d][0x0]+_0x1438e8['_sprite'][_0x150c2d][0x1])/0x3e8,_0xd13015=!(!_0x1a99b8['_loop']&&!_0x1438e8['_sprite'][_0x150c2d][0x2]);
_0x1a99b8['_sprite']=_0x150c2d;
_0x1a99b8['_ended']=!0x1;
var _0x105afe=function(){
_0x1a99b8['_paused']=!0x1;
_0x1a99b8['_seek']=_0x34987e;
_0x1a99b8['_start']=_0x1ce047;
_0x1a99b8['_stop']=_0x43f8ad;
_0x1a99b8['_loop']=_0xd13015;

};
if(_0x34987e>=_0x43f8ad)_0x1438e8['_ended'](_0x1a99b8);
else{
var _0x311304=_0x1a99b8['_node'];
if(_0x1438e8['_webAudio'])_0x1524e5=function(){
_0x1438e8['_playLock']=!0x1;
_0x105afe();
_0x1438e8['_refreshBuffer'](_0x1a99b8);
_0x311304['gain']['setValueAtTime'](_0x1a99b8['_muted']||_0x1438e8['_muted']?0x0:_0x1a99b8['_volume'],_0x3bddcb['ctx']['currentTime']);
_0x1a99b8['_playStart']=_0x3bddcb['ctx']['currentTime'];
'undefined'===typeof _0x311304['bufferSource']['start']?_0x1a99b8['_loop']?_0x311304['bufferSource']['noteGrainOn'](0x0,_0x34987e,0x15180):_0x311304['bufferSource']['noteGrainOn'](0x0,_0x34987e,_0x48dda0):_0x1a99b8['_loop']?_0x311304['bufferSource']['start'](0x0,_0x34987e,0x15180):_0x311304['bufferSource']['start'](0x0,_0x34987e,_0x48dda0);
Infinity!==_0x4aba75&&(_0x1438e8['_endTimers'][_0x1a99b8['_id']]=setTimeout(_0x1438e8['_ended']['bind'](_0x1438e8,_0x1a99b8),_0x4aba75));
_0x5bcbf7||setTimeout(function(){
_0x1438e8['_emit']('play',_0x1a99b8['_id']);
_0x1438e8['_loadQueue']();

},0x0);

},'running'===_0x3bddcb['state']?_0x1524e5():(_0x1438e8['_playLock']=!0x0,_0x1438e8['once']('resume',_0x1524e5),_0x1438e8['_clearTimer'](_0x1a99b8['_id']));
else{
var _0x22c335=function(){
_0x311304['currentTime']=_0x34987e;
_0x311304['muted']=_0x1a99b8['_muted']||_0x1438e8['_muted']||_0x3bddcb['_muted']||_0x311304['muted'];
_0x311304['volume']=_0x1a99b8['_volume']*_0x3bddcb['volume']();
_0x311304['playbackRate']=_0x1a99b8['_rate'];
try{
var _0x38af96=_0x311304['play']();
_0x38af96&&'undefined'!==typeof Promise&&(_0x38af96 instanceof Promise||'function'===typeof _0x38af96['then'])?(_0x1438e8['_playLock']=!0x0,_0x105afe(),_0x38af96['then'](function(){
_0x1438e8['_playLock']=!0x1;
_0x311304['_unlocked']=!0x0;
_0x5bcbf7||(_0x1438e8['_emit']('play',_0x1a99b8['_id']),_0x1438e8['_loadQueue']());

})['catch'](function(){
_0x1438e8['_playLock']=!0x1;
_0x1438e8['_emit']('playerror',_0x1a99b8['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x1a99b8['_ended']=!0x0;
_0x1a99b8['_paused']=!0x0;

})):_0x5bcbf7||(_0x1438e8['_playLock']=!0x1,_0x105afe(),_0x1438e8['_emit']('play',_0x1a99b8['_id']),_0x1438e8['_loadQueue']());
_0x311304['playbackRate']=_0x1a99b8['_rate'];
_0x311304['paused']?_0x1438e8['_emit']('playerror',_0x1a99b8['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x150c2d||_0x1a99b8['_loop']?_0x1438e8['_endTimers'][_0x1a99b8['_id']]=setTimeout(_0x1438e8['_ended']['bind'](_0x1438e8,_0x1a99b8),_0x4aba75):(_0x1438e8['_endTimers'][_0x1a99b8['_id']]=function(){
_0x1438e8['_ended'](_0x1a99b8);
_0x311304['removeEventListener']('ended',_0x1438e8['_endTimers'][_0x1a99b8['_id']],!0x1);

},_0x311304['addEventListener']('ended',_0x1438e8['_endTimers'][_0x1a99b8['_id']],!0x1));

}catch(_0x3bdb0a){
_0x1438e8['_emit']('playerror',_0x1a99b8['_id'],_0x3bdb0a);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x311304['src']&&(_0x311304['src']=_0x1438e8['_src'],_0x311304['load']());
_0x1524e5=window&&window['ejecta']||!_0x311304['readyState']&&_0x3bddcb['_navigator']['isCocoonJS'];
if(0x3<=_0x311304['readyState']||_0x1524e5)_0x22c335();
else{
_0x1438e8['_playLock']=!0x0;
var _0x3c4088=function(){
_0x22c335();
_0x311304['removeEventListener'](_0x3bddcb['_canPlayEvent'],_0x3c4088,!0x1);

};
_0x311304['addEventListener'](_0x3bddcb['_canPlayEvent'],_0x3c4088,!0x1);
_0x1438e8['_clearTimer'](_0x1a99b8['_id']);

}
}return _0x1a99b8['_id'];

}
},'pause':function(_0x49173e,_0x203217){
var _0x8e2af5=this;
if('loaded'!==_0x8e2af5['_state']||_0x8e2af5['_playLock'])return _0x8e2af5['_queue']['push']({
'event':'pause','action':function(){
_0x8e2af5['pause'](_0x49173e);

}
}),_0x8e2af5;
for(var _0x14ed49=_0x8e2af5['_getSoundIds'](_0x49173e),_0x58a7bb=0x0;
_0x58a7bb<_0x14ed49['length'];
_0x58a7bb++){
_0x8e2af5['_clearTimer'](_0x14ed49[_0x58a7bb]);
var _0x62d542=_0x8e2af5['_soundById'](_0x14ed49[_0x58a7bb]);
if(_0x62d542&&!_0x62d542['_paused']&&(_0x62d542['_seek']=_0x8e2af5['seek'](_0x14ed49[_0x58a7bb]),_0x62d542['_rateSeek']=0x0,_0x62d542['_paused']=!0x0,_0x8e2af5['_stopFade'](_0x14ed49[_0x58a7bb]),_0x62d542['_node']))if(_0x8e2af5['_webAudio']){
if(!_0x62d542['_node']['bufferSource'])continue;
'undefined'===typeof _0x62d542['_node']['bufferSource']['stop']?_0x62d542['_node']['bufferSource']['noteOff'](0x0):_0x62d542['_node']['bufferSource']['stop'](0x0);
_0x8e2af5['_cleanBuffer'](_0x62d542['_node']);

}else(!isNaN(_0x62d542['_node']['duration'])||Infinity===_0x62d542['_node']['duration'])&&_0x62d542['_node']['pause']();
_0x203217||_0x8e2af5['_emit']('pause',_0x62d542?_0x62d542['_id']:null);

}return _0x8e2af5;

},'stop':function(_0xb2135f,_0xe36b90){
var _0x3281aa=this;
if('loaded'!==_0x3281aa['_state']||_0x3281aa['_playLock'])return _0x3281aa['_queue']['push']({
'event':'stop','action':function(){
_0x3281aa['stop'](_0xb2135f);

}
}),_0x3281aa;
for(var _0x4bbe38=_0x3281aa['_getSoundIds'](_0xb2135f),_0x5ee785=0x0;
_0x5ee785<_0x4bbe38['length'];
_0x5ee785++){
_0x3281aa['_clearTimer'](_0x4bbe38[_0x5ee785]);
var _0x361fe2=_0x3281aa['_soundById'](_0x4bbe38[_0x5ee785]);
if(_0x361fe2){
_0x361fe2['_seek']=_0x361fe2['_start']||0x0;
_0x361fe2['_rateSeek']=0x0;
_0x361fe2['_paused']=!0x0;
_0x361fe2['_ended']=!0x0;
_0x3281aa['_stopFade'](_0x4bbe38[_0x5ee785]);
if(_0x361fe2['_node'])if(_0x3281aa['_webAudio'])_0x361fe2['_node']['bufferSource']&&('undefined'===typeof _0x361fe2['_node']['bufferSource']['stop']?_0x361fe2['_node']['bufferSource']['noteOff'](0x0):_0x361fe2['_node']['bufferSource']['stop'](0x0),_0x3281aa['_cleanBuffer'](_0x361fe2['_node']));
else if(!isNaN(_0x361fe2['_node']['duration'])||Infinity===_0x361fe2['_node']['duration'])_0x361fe2['_node']['currentTime']=_0x361fe2['_start']||0x0,_0x361fe2['_node']['pause'](),Infinity===_0x361fe2['_node']['duration']&&_0x3281aa['_clearSound'](_0x361fe2['_node']);
_0xe36b90||_0x3281aa['_emit']('stop',_0x361fe2['_id']);

}
}return _0x3281aa;

},'mute':function(_0x5d4bd8,_0x5aa1ec){
var _0x12e881=this;
if('loaded'!==_0x12e881['_state']||_0x12e881['_playLock'])return _0x12e881['_queue']['push']({
'event':'mute','action':function(){
_0x12e881['mute'](_0x5d4bd8,_0x5aa1ec);

}
}),_0x12e881;
if('undefined'===typeof _0x5aa1ec)if('boolean'===typeof _0x5d4bd8)_0x12e881['_muted']=_0x5d4bd8;
else return _0x12e881['_muted'];
for(var _0x19fbad=_0x12e881['_getSoundIds'](_0x5aa1ec),_0x2b0949=0x0;
_0x2b0949<_0x19fbad['length'];
_0x2b0949++){
var _0x9c4819=_0x12e881['_soundById'](_0x19fbad[_0x2b0949]);
_0x9c4819&&(_0x9c4819['_muted']=_0x5d4bd8,_0x9c4819['_interval']&&_0x12e881['_stopFade'](_0x9c4819['_id']),_0x12e881['_webAudio']&&_0x9c4819['_node']?_0x9c4819['_node']['gain']['setValueAtTime'](_0x5d4bd8?0x0:_0x9c4819['_volume'],_0x3bddcb['ctx']['currentTime']):_0x9c4819['_node']&&(_0x9c4819['_node']['muted']=_0x3bddcb['_muted']?!0x0:_0x5d4bd8),_0x12e881['_emit']('mute',_0x9c4819['_id']));

}return _0x12e881;

},'volume':function(){
var _0x31c468=this,_0x43db83=arguments,_0x171a0f,_0x2f8831;
if(0x0===_0x43db83['length'])return _0x31c468['_volume'];
0x1===_0x43db83['length']||0x2===_0x43db83['length']&&'undefined'===typeof _0x43db83[0x1]?0x0<=_0x31c468['_getSoundIds']()['indexOf'](_0x43db83[0x0])?_0x2f8831=parseInt(_0x43db83[0x0],0xa):_0x171a0f=parseFloat(_0x43db83[0x0]):0x2<=_0x43db83['length']&&(_0x171a0f=parseFloat(_0x43db83[0x0]),_0x2f8831=parseInt(_0x43db83[0x1],0xa));
var _0xd82385;
if('undefined'!==typeof _0x171a0f&&0x0<=_0x171a0f&&0x1>=_0x171a0f){
if('loaded'!==_0x31c468['_state']||_0x31c468['_playLock'])return _0x31c468['_queue']['push']({
'event':'volume','action':function(){
_0x31c468['volume']['apply'](_0x31c468,_0x43db83);

}
}),_0x31c468;
'undefined'===typeof _0x2f8831&&(_0x31c468['_volume']=_0x171a0f);
_0x2f8831=_0x31c468['_getSoundIds'](_0x2f8831);
for(var _0xc93758=0x0;
_0xc93758<_0x2f8831['length'];
_0xc93758++)if(_0xd82385=_0x31c468['_soundById'](_0x2f8831[_0xc93758]))_0xd82385['_volume']=_0x171a0f,_0x43db83[0x2]||_0x31c468['_stopFade'](_0x2f8831[_0xc93758]),_0x31c468['_webAudio']&&_0xd82385['_node']&&!_0xd82385['_muted']?_0xd82385['_node']['gain']['setValueAtTime'](_0x171a0f,_0x3bddcb['ctx']['currentTime']):_0xd82385['_node']&&!_0xd82385['_muted']&&(_0xd82385['_node']['volume']=_0x171a0f*_0x3bddcb['volume']()),_0x31c468['_emit']('volume',_0xd82385['_id']);

}else return(_0xd82385=_0x2f8831?_0x31c468['_soundById'](_0x2f8831):_0x31c468['_sounds'][0x0])?_0xd82385['_volume']:0x0;
return _0x31c468;

},'fade':function(_0x481c4e,_0x2a62b8,_0xf9a4fc,_0x57868d){
var _0x4569c5=this;
if('loaded'!==_0x4569c5['_state']||_0x4569c5['_playLock'])return _0x4569c5['_queue']['push']({
'event':'fade','action':function(){
_0x4569c5['fade'](_0x481c4e,_0x2a62b8,_0xf9a4fc,_0x57868d);

}
}),_0x4569c5;
_0x481c4e=parseFloat(_0x481c4e);
_0x2a62b8=parseFloat(_0x2a62b8);
_0xf9a4fc=parseFloat(_0xf9a4fc);
_0x4569c5['volume'](_0x481c4e,_0x57868d);
for(var _0x433718=_0x4569c5['_getSoundIds'](_0x57868d),_0x4374d6=0x0;
_0x4374d6<_0x433718['length'];
_0x4374d6++){
var _0x22760b=_0x4569c5['_soundById'](_0x433718[_0x4374d6]);
if(_0x22760b){
_0x57868d||_0x4569c5['_stopFade'](_0x433718[_0x4374d6]);
if(_0x4569c5['_webAudio']&&!_0x22760b['_muted']){
var _0x4c9e45=_0x3bddcb['ctx']['currentTime'],_0x1da5be=_0x4c9e45+_0xf9a4fc/0x3e8;
_0x22760b['_volume']=_0x481c4e;
_0x22760b['_node']['gain']['setValueAtTime'](_0x481c4e,_0x4c9e45);
_0x22760b['_node']['gain']['linearRampToValueAtTime'](_0x2a62b8,_0x1da5be);

}_0x4569c5['_startFadeInterval'](_0x22760b,_0x481c4e,_0x2a62b8,_0xf9a4fc,_0x433718[_0x4374d6],'undefined'===typeof _0x57868d);

}
}return _0x4569c5;

},'_startFadeInterval':function(_0x112240,_0x405bc9,_0x657971,_0x474965,_0x21c10c,_0x3bc3c1){
var _0x3a56f4=this,_0x58a85c=_0x405bc9,_0x286a02=_0x657971-_0x405bc9;
_0x21c10c=Math['abs'](_0x286a02/0.01);
_0x21c10c=Math['max'](0x4,0x0<_0x21c10c?_0x474965/_0x21c10c:_0x474965);
var _0x1c9356=Date['now']();
_0x112240['_fadeTo']=_0x657971;
_0x112240['_interval']=setInterval(function(){
var _0xa84a7c=(Date['now']()-_0x1c9356)/_0x474965;
_0x1c9356=Date['now']();
_0x58a85c+=_0x286a02*_0xa84a7c;
_0x58a85c=Math['max'](0x0,_0x58a85c);
_0x58a85c=Math['min'](0x1,_0x58a85c);
_0x58a85c=Math['round'](0x64*_0x58a85c)/0x64;
_0x3a56f4['_webAudio']?_0x112240['_volume']=_0x58a85c:_0x3a56f4['volume'](_0x58a85c,_0x112240['_id'],!0x0);
_0x3bc3c1&&(_0x3a56f4['_volume']=_0x58a85c);
if(_0x657971<_0x405bc9&&_0x58a85c<=_0x657971||_0x657971>_0x405bc9&&_0x58a85c>=_0x657971)clearInterval(_0x112240['_interval']),_0x112240['_interval']=null,_0x112240['_fadeTo']=null,_0x3a56f4['volume'](_0x657971,_0x112240['_id']),_0x3a56f4['_emit']('fade',_0x112240['_id']);

},_0x21c10c);

},'_stopFade':function(_0xe21373){
var _0x24b4be=this['_soundById'](_0xe21373);
_0x24b4be&&_0x24b4be['_interval']&&(this['_webAudio']&&_0x24b4be['_node']['gain']['cancelScheduledValues'](_0x3bddcb['ctx']['currentTime']),clearInterval(_0x24b4be['_interval']),_0x24b4be['_interval']=null,this['volume'](_0x24b4be['_fadeTo'],_0xe21373),_0x24b4be['_fadeTo']=null,this['_emit']('fade',_0xe21373));
return this;

},'loop':function(){
var _0x63df1a=arguments,_0x1f0b94,_0xb96e50;
if(0x0===_0x63df1a['length'])return this['_loop'];
if(0x1===_0x63df1a['length'])if('boolean'===typeof _0x63df1a[0x0])this['_loop']=_0x1f0b94=_0x63df1a[0x0];
else return(_0x63df1a=this['_soundById'](parseInt(_0x63df1a[0x0],0xa)))?_0x63df1a['_loop']:!0x1;
else 0x2===_0x63df1a['length']&&(_0x1f0b94=_0x63df1a[0x0],_0xb96e50=parseInt(_0x63df1a[0x1],0xa));
_0xb96e50=this['_getSoundIds'](_0xb96e50);
for(var _0x1fb198=0x0;
_0x1fb198<_0xb96e50['length'];
_0x1fb198++)if(_0x63df1a=this['_soundById'](_0xb96e50[_0x1fb198]))if(_0x63df1a['_loop']=_0x1f0b94,this['_webAudio']&&_0x63df1a['_node']&&_0x63df1a['_node']['bufferSource']&&(_0x63df1a['_node']['bufferSource']['loop']=_0x1f0b94))_0x63df1a['_node']['bufferSource']['loopStart']=_0x63df1a['_start']||0x0,_0x63df1a['_node']['bufferSource']['loopEnd']=_0x63df1a['_stop'];
return this;

},'rate':function(){
var _0x233fb6=this,_0x46fb22=arguments,_0x2aea55,_0x21d8e0;
0x0===_0x46fb22['length']?_0x21d8e0=_0x233fb6['_sounds'][0x0]['_id']:0x1===_0x46fb22['length']?0x0<=_0x233fb6['_getSoundIds']()['indexOf'](_0x46fb22[0x0])?_0x21d8e0=parseInt(_0x46fb22[0x0],0xa):_0x2aea55=parseFloat(_0x46fb22[0x0]):0x2===_0x46fb22['length']&&(_0x2aea55=parseFloat(_0x46fb22[0x0]),_0x21d8e0=parseInt(_0x46fb22[0x1],0xa));
var _0x17e437;
if('number'===typeof _0x2aea55){
if('loaded'!==_0x233fb6['_state']||_0x233fb6['_playLock'])return _0x233fb6['_queue']['push']({
'event':'rate','action':function(){
_0x233fb6['rate']['apply'](_0x233fb6,_0x46fb22);

}
}),_0x233fb6;
'undefined'===typeof _0x21d8e0&&(_0x233fb6['_rate']=_0x2aea55);
_0x21d8e0=_0x233fb6['_getSoundIds'](_0x21d8e0);
for(var _0x3b7325=0x0;
_0x3b7325<_0x21d8e0['length'];
_0x3b7325++)if(_0x17e437=_0x233fb6['_soundById'](_0x21d8e0[_0x3b7325])){
_0x233fb6['playing'](_0x21d8e0[_0x3b7325])&&(_0x17e437['_rateSeek']=_0x233fb6['seek'](_0x21d8e0[_0x3b7325]),_0x17e437['_playStart']=_0x233fb6['_webAudio']?_0x3bddcb['ctx']['currentTime']:_0x17e437['_playStart']);
_0x17e437['_rate']=_0x2aea55;
_0x233fb6['_webAudio']&&_0x17e437['_node']&&_0x17e437['_node']['bufferSource']?_0x17e437['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x2aea55,_0x3bddcb['ctx']['currentTime']):_0x17e437['_node']&&(_0x17e437['_node']['playbackRate']=_0x2aea55);
var _0xcfe67e=_0x233fb6['seek'](_0x21d8e0[_0x3b7325]),_0xcfe67e=0x3e8*((_0x233fb6['_sprite'][_0x17e437['_sprite']][0x0]+_0x233fb6['_sprite'][_0x17e437['_sprite']][0x1])/0x3e8-_0xcfe67e)/Math['abs'](_0x17e437['_rate']);
if(_0x233fb6['_endTimers'][_0x21d8e0[_0x3b7325]]||!_0x17e437['_paused'])_0x233fb6['_clearTimer'](_0x21d8e0[_0x3b7325]),_0x233fb6['_endTimers'][_0x21d8e0[_0x3b7325]]=setTimeout(_0x233fb6['_ended']['bind'](_0x233fb6,_0x17e437),_0xcfe67e);
_0x233fb6['_emit']('rate',_0x17e437['_id']);

}
}else return(_0x17e437=_0x233fb6['_soundById'](_0x21d8e0))?_0x17e437['_rate']:_0x233fb6['_rate'];
return _0x233fb6;

},'seek':function(){
var _0x5cecdd=this,_0x3cff08=arguments,_0x55302f,_0xfb9c93;
0x0===_0x3cff08['length']?_0xfb9c93=_0x5cecdd['_sounds'][0x0]['_id']:0x1===_0x3cff08['length']?0x0<=_0x5cecdd['_getSoundIds']()['indexOf'](_0x3cff08[0x0])?_0xfb9c93=parseInt(_0x3cff08[0x0],0xa):_0x5cecdd['_sounds']['length']&&(_0xfb9c93=_0x5cecdd['_sounds'][0x0]['_id'],_0x55302f=parseFloat(_0x3cff08[0x0])):0x2===_0x3cff08['length']&&(_0x55302f=parseFloat(_0x3cff08[0x0]),_0xfb9c93=parseInt(_0x3cff08[0x1],0xa));
if('undefined'===typeof _0xfb9c93)return _0x5cecdd;
if('loaded'!==_0x5cecdd['_state']||_0x5cecdd['_playLock'])return _0x5cecdd['_queue']['push']({
'event':'seek','action':function(){
_0x5cecdd['seek']['apply'](_0x5cecdd,_0x3cff08);

}
}),_0x5cecdd;
var _0x5a89de=_0x5cecdd['_soundById'](_0xfb9c93);
if(_0x5a89de)if('number'===typeof _0x55302f&&0x0<=_0x55302f){
var _0x52809b=_0x5cecdd['playing'](_0xfb9c93);
_0x52809b&&_0x5cecdd['pause'](_0xfb9c93,!0x0);
_0x5a89de['_seek']=_0x55302f;
_0x5a89de['_ended']=!0x1;
_0x5cecdd['_clearTimer'](_0xfb9c93);
!_0x5cecdd['_webAudio']&&_0x5a89de['_node']&&!isNaN(_0x5a89de['_node']['duration'])&&(_0x5a89de['_node']['currentTime']=_0x55302f);
var _0x29a167=function(){
_0x5cecdd['_emit']('seek',_0xfb9c93);
_0x52809b&&_0x5cecdd['play'](_0xfb9c93,!0x0);

};
if(_0x52809b&&!_0x5cecdd['_webAudio']){
var _0x252f34=function(){
_0x5cecdd['_playLock']?setTimeout(_0x252f34,0x0):_0x29a167();

};
setTimeout(_0x252f34,0x0);

}else _0x29a167();

}else return _0x5cecdd['_webAudio']?(_0x55302f=_0x5cecdd['playing'](_0xfb9c93)?_0x3bddcb['ctx']['currentTime']-_0x5a89de['_playStart']:0x0,_0x5a89de['_seek']+((_0x5a89de['_rateSeek']?_0x5a89de['_rateSeek']-_0x5a89de['_seek']:0x0)+_0x55302f*Math['abs'](_0x5a89de['_rate']))):_0x5a89de['_node']['currentTime'];
return _0x5cecdd;

},'playing':function(_0x56b1fd){
if('number'===typeof _0x56b1fd)return(_0x56b1fd=this['_soundById'](_0x56b1fd))?!_0x56b1fd['_paused']:!0x1;
for(_0x56b1fd=0x0;
_0x56b1fd<this['_sounds']['length'];
_0x56b1fd++)if(!this['_sounds'][_0x56b1fd]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x5b4b7b){
var _0x2f96e0=this['_duration'];
(_0x5b4b7b=this['_soundById'](_0x5b4b7b))&&(_0x2f96e0=this['_sprite'][_0x5b4b7b['_sprite']][0x1]/0x3e8);
return _0x2f96e0;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0xb43111=this['_sounds'],_0x2b0917=0x0;
_0x2b0917<_0xb43111['length'];
_0x2b0917++)_0xb43111[_0x2b0917]['_paused']||this['stop'](_0xb43111[_0x2b0917]['_id']),this['_webAudio']||(this['_clearSound'](_0xb43111[_0x2b0917]['_node']),_0xb43111[_0x2b0917]['_node']['removeEventListener']('error',_0xb43111[_0x2b0917]['_errorFn'],!0x1),_0xb43111[_0x2b0917]['_node']['removeEventListener'](_0x3bddcb['_canPlayEvent'],_0xb43111[_0x2b0917]['_loadFn'],!0x1),_0x3bddcb['_releaseHtml5Audio'](_0xb43111[_0x2b0917]['_node'])),delete _0xb43111[_0x2b0917]['_node'],this['_clearTimer'](_0xb43111[_0x2b0917]['_id']);
_0x2b0917=_0x3bddcb['_howls']['indexOf'](this);
0x0<=_0x2b0917&&_0x3bddcb['_howls']['splice'](_0x2b0917,0x1);
_0xb43111=!0x0;
for(_0x2b0917=0x0;
_0x2b0917<_0x3bddcb['_howls']['length'];
_0x2b0917++)if(_0x3bddcb['_howls'][_0x2b0917]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x3bddcb['_howls'][_0x2b0917]['_src'])){
_0xb43111=!0x1;
break;

}_0x1ac5fb&&_0xb43111&&delete _0x1ac5fb[this['_src']];
_0x3bddcb['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x4c3beb,_0x309279,_0x1dee42,_0x54a0b2){
_0x4c3beb=this['_on'+_0x4c3beb];
'function'===typeof _0x309279&&_0x4c3beb['push'](_0x54a0b2?{
'id':_0x1dee42,'fn':_0x309279,'once':_0x54a0b2
}:{
'id':_0x1dee42,'fn':_0x309279
});
return this;

},'off':function(_0xd568b5,_0x115526,_0x2435a4){
var _0x2e3d41=this['_on'+_0xd568b5],_0x5ac16c=0x0;
'number'===typeof _0x115526&&(_0x2435a4=_0x115526,_0x115526=null);
if(_0x115526||_0x2435a4)for(_0x5ac16c=0x0;
_0x5ac16c<_0x2e3d41['length'];
_0x5ac16c++){
if(_0xd568b5=_0x2435a4===_0x2e3d41[_0x5ac16c]['id'],_0x115526===_0x2e3d41[_0x5ac16c]['fn']&&_0xd568b5||!_0x115526&&_0xd568b5){
_0x2e3d41['splice'](_0x5ac16c,0x1);
break;

}
}else if(_0xd568b5)this['_on'+_0xd568b5]=[];
else{
_0x115526=Object['keys'](this);
for(_0x5ac16c=0x0;
_0x5ac16c<_0x115526['length'];
_0x5ac16c++)0x0===_0x115526[_0x5ac16c]['indexOf']('_on')&&Array['isArray'](this[_0x115526[_0x5ac16c]])&&(this[_0x115526[_0x5ac16c]]=[]);

}return this;

},'once':function(_0x35d290,_0x32c277,_0x3f1025){
this['on'](_0x35d290,_0x32c277,_0x3f1025,0x1);
return this;

},'_emit':function(_0x94fef1,_0x300d09,_0x30c5a9){
for(var _0x3ee237=this['_on'+_0x94fef1],_0x2a0c60=_0x3ee237['length']-0x1;
0x0<=_0x2a0c60;
_0x2a0c60--)if(!_0x3ee237[_0x2a0c60]['id']||_0x3ee237[_0x2a0c60]['id']===_0x300d09||'load'===_0x94fef1)setTimeout(function(_0xeb606){
_0xeb606['call'](this,_0x300d09,_0x30c5a9);

}['bind'](this,_0x3ee237[_0x2a0c60]['fn']),0x0),_0x3ee237[_0x2a0c60]['once']&&this['off'](_0x94fef1,_0x3ee237[_0x2a0c60]['fn'],_0x3ee237[_0x2a0c60]['id']);
this['_loadQueue'](_0x94fef1);
return this;

},'_loadQueue':function(_0x41b65c){
if(0x0<this['_queue']['length']){
var _0x4fdc63=this['_queue'][0x0];
_0x4fdc63['event']===_0x41b65c&&(this['_queue']['shift'](),this['_loadQueue']());
_0x41b65c||_0x4fdc63['action']();

}return this;

},'_ended':function(_0x15859b){
var _0x3678c7=_0x15859b['_sprite'];
if(!this['_webAudio']&&_0x15859b['_node']&&!_0x15859b['_node']['paused']&&!_0x15859b['_node']['ended']&&_0x15859b['_node']['currentTime']<_0x15859b['_stop'])return setTimeout(this['_ended']['bind'](this,_0x15859b),0x64),this;
_0x3678c7=!(!_0x15859b['_loop']&&!this['_sprite'][_0x3678c7][0x2]);
this['_emit']('end',_0x15859b['_id']);
!this['_webAudio']&&_0x3678c7&&this['stop'](_0x15859b['_id'],!0x0)['play'](_0x15859b['_id']);
if(this['_webAudio']&&_0x3678c7){
this['_emit']('play',_0x15859b['_id']);
_0x15859b['_seek']=_0x15859b['_start']||0x0;
_0x15859b['_rateSeek']=0x0;
_0x15859b['_playStart']=_0x3bddcb['ctx']['currentTime'];
var _0x3d5037=0x3e8*(_0x15859b['_stop']-_0x15859b['_start'])/Math['abs'](_0x15859b['_rate']);
this['_endTimers'][_0x15859b['_id']]=setTimeout(this['_ended']['bind'](this,_0x15859b),_0x3d5037);

}this['_webAudio']&&!_0x3678c7&&(_0x15859b['_paused']=!0x0,_0x15859b['_ended']=!0x0,_0x15859b['_seek']=_0x15859b['_start']||0x0,_0x15859b['_rateSeek']=0x0,this['_clearTimer'](_0x15859b['_id']),this['_cleanBuffer'](_0x15859b['_node']),_0x3bddcb['_autoSuspend']());
!this['_webAudio']&&!_0x3678c7&&this['stop'](_0x15859b['_id'],!0x0);
return this;

},'_clearTimer':function(_0x2838fa){
if(this['_endTimers'][_0x2838fa]){
if('function'!==typeof this['_endTimers'][_0x2838fa])clearTimeout(this['_endTimers'][_0x2838fa]);
else{
var _0x55a12e=this['_soundById'](_0x2838fa);
_0x55a12e&&_0x55a12e['_node']&&_0x55a12e['_node']['removeEventListener']('ended',this['_endTimers'][_0x2838fa],!0x1);

}delete this['_endTimers'][_0x2838fa];

}return this;

},'_soundById':function(_0x5e978e){
for(var _0x3bc036=0x0;
_0x3bc036<this['_sounds']['length'];
_0x3bc036++)if(_0x5e978e===this['_sounds'][_0x3bc036]['_id'])return this['_sounds'][_0x3bc036];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x48e772=0x0;
_0x48e772<this['_sounds']['length'];
_0x48e772++)if(this['_sounds'][_0x48e772]['_ended'])return this['_sounds'][_0x48e772]['reset']();
return new _0x3df423(this);

},'_drain':function(){
var _0x49375e=this['_pool'],_0x1c68c3=0x0,_0x40145f=0x0;
if(!(this['_sounds']['length']<_0x49375e)){
for(_0x40145f=0x0;
_0x40145f<this['_sounds']['length'];
_0x40145f++)this['_sounds'][_0x40145f]['_ended']&&_0x1c68c3++;
for(_0x40145f=this['_sounds']['length']-0x1;
0x0<=_0x40145f&&!(_0x1c68c3<=_0x49375e);
_0x40145f--)this['_sounds'][_0x40145f]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x40145f]['_node']&&this['_sounds'][_0x40145f]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x40145f,0x1),_0x1c68c3--);

}
},'_getSoundIds':function(_0x3fcf56){
if('undefined'===typeof _0x3fcf56){
_0x3fcf56=[];
for(var _0x2dbc3b=0x0;
_0x2dbc3b<this['_sounds']['length'];
_0x2dbc3b++)_0x3fcf56['push'](this['_sounds'][_0x2dbc3b]['_id']);
return _0x3fcf56;

}return[_0x3fcf56];

},'_refreshBuffer':function(_0x21fd9a){
_0x3bddcb['ctx']||_0x44d72b();
_0x21fd9a['_node']['bufferSource']=_0x3bddcb['ctx']['createBufferSource']();
_0x21fd9a['_node']['bufferSource']['buffer']=_0x1ac5fb[this['_src']];
_0x21fd9a['_panner']?_0x21fd9a['_node']['bufferSource']['connect'](_0x21fd9a['_panner']):_0x21fd9a['_node']['bufferSource']['connect'](_0x21fd9a['_node']);
if(_0x21fd9a['_node']['bufferSource']['loop']=_0x21fd9a['_loop'])_0x21fd9a['_node']['bufferSource']['loopStart']=_0x21fd9a['_start']||0x0,_0x21fd9a['_node']['bufferSource']['loopEnd']=_0x21fd9a['_stop']||0x0;
_0x21fd9a['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x21fd9a['_rate'],_0x3bddcb['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x19aeee){
var _0x3d1610=_0x3bddcb['_navigator']&&0x0<=_0x3bddcb['_navigator']['vendor']['indexOf']('Apple');
if(_0x3bddcb['_scratchBuffer']&&_0x19aeee['bufferSource']&&(_0x19aeee['bufferSource']['onended']=null,_0x19aeee['bufferSource']['disconnect'](0x0),_0x3d1610))try{
_0x19aeee['bufferSource']['buffer']=_0x3bddcb['_scratchBuffer'];

}catch(_0x466ee8){

}_0x19aeee['bufferSource']=null;
return this;

},'_clearSound':function(_0x3e53a1){
/MSIE |Trident\//['test'](_0x3bddcb['_navigator']&&_0x3bddcb['_navigator']['userAgent'])||(_0x3e53a1['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x3df423=function(_0x5e7d8f){
this['_parent']=_0x5e7d8f;
this['init']();

};
_0x3df423['prototype']={
'init':function(){
var _0x2a6753=this['_parent'];
this['_muted']=_0x2a6753['_muted'];
this['_loop']=_0x2a6753['_loop'];
this['_volume']=_0x2a6753['_volume'];
this['_rate']=_0x2a6753['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x3bddcb['_counter'];
_0x2a6753['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x1bbde2=this['_parent'],_0x4e81bd=_0x3bddcb['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x1bbde2['_webAudio']?(_0x3bddcb['ctx']||_0x44d72b(),this['_node']='undefined'===typeof _0x3bddcb['ctx']['createGain']?_0x3bddcb['ctx']['createGainNode']():_0x3bddcb['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x4e81bd,_0x3bddcb['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x3bddcb['masterGain'])):(this['_node']=_0x3bddcb['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x3bddcb['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x1bbde2['_src'],this['_node']['preload']='auto',this['_node']['volume']=_0x4e81bd*_0x3bddcb['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x6b4929=this['_parent'];
this['_muted']=_0x6b4929['_muted'];
this['_loop']=_0x6b4929['_loop'];
this['_volume']=_0x6b4929['_volume'];
this['_rate']=_0x6b4929['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x3bddcb['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x45b7d7=this['_parent'];
_0x45b7d7['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x45b7d7['_sprite'])['length']&&(_0x45b7d7['_sprite']={
'__default':[0x0,0x3e8*_0x45b7d7['_duration']]
});
'loaded'!==_0x45b7d7['_state']&&(_0x45b7d7['_state']='loaded',_0x45b7d7['_emit']('load'),_0x45b7d7['_loadQueue']());
this['_node']['removeEventListener'](_0x3bddcb['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x1ac5fb={

},_0x484450=function(_0x40d248,_0x313b5d){
var _0x3df08b=function(){
_0x313b5d['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x39bd2d=function(_0x3dcf0){
_0x3dcf0&&0x0<_0x313b5d['_sounds']['length']?(_0x1ac5fb[_0x313b5d['_src']]=_0x3dcf0,_0x4fea60(_0x313b5d,_0x3dcf0)):_0x3df08b();

};
'undefined'!==typeof Promise&&0x1===_0x3bddcb['ctx']['decodeAudioData']['length']?_0x3bddcb['ctx']['decodeAudioData'](_0x40d248)['then'](_0x39bd2d)['catch'](_0x3df08b):_0x3bddcb['ctx']['decodeAudioData'](_0x40d248,_0x39bd2d,_0x3df08b);

},_0x4fea60=function(_0x34c8d6,_0x59074b){
_0x59074b&&!_0x34c8d6['_duration']&&(_0x34c8d6['_duration']=_0x59074b['duration']);
0x0===Object['keys'](_0x34c8d6['_sprite'])['length']&&(_0x34c8d6['_sprite']={
'__default':[0x0,0x3e8*_0x34c8d6['_duration']]
});
'loaded'!==_0x34c8d6['_state']&&(_0x34c8d6['_state']='loaded',_0x34c8d6['_emit']('load'),_0x34c8d6['_loadQueue']());

},_0x44d72b=function(){
if(_0x3bddcb['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x3bddcb['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x3bddcb['ctx']=new webkitAudioContext():_0x3bddcb['usingWebAudio']=!0x1;

}catch(_0x4b3ab0){
_0x3bddcb['usingWebAudio']=!0x1;

}_0x3bddcb['ctx']||(_0x3bddcb['usingWebAudio']=!0x1);
var _0x16299d=/iP(hone|od|ad)/['test'](_0x3bddcb['_navigator']&&_0x3bddcb['_navigator']['platform']),_0x375dc0=_0x3bddcb['_navigator']&&_0x3bddcb['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x375dc0=_0x375dc0?parseInt(_0x375dc0[0x1],0xa):null;
if(_0x16299d&&_0x375dc0&&0x9>_0x375dc0&&(_0x16299d=/safari/['test'](_0x3bddcb['_navigator']&&_0x3bddcb['_navigator']['userAgent']['toLowerCase']()),_0x3bddcb['_navigator']&&_0x3bddcb['_navigator']['standalone']&&!_0x16299d||_0x3bddcb['_navigator']&&!_0x3bddcb['_navigator']['standalone']&&!_0x16299d))_0x3bddcb['usingWebAudio']=!0x1;
_0x3bddcb['usingWebAudio']&&(_0x3bddcb['masterGain']='undefined'===typeof _0x3bddcb['ctx']['createGain']?_0x3bddcb['ctx']['createGainNode']():_0x3bddcb['ctx']['createGain'](),_0x3bddcb['masterGain']['gain']['setValueAtTime'](_0x3bddcb['_muted']?0x0:0x1,_0x3bddcb['ctx']['currentTime']),_0x3bddcb['masterGain']['connect'](_0x3bddcb['ctx']['destination']));
_0x3bddcb['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x3bddcb,'Howl':_0x463979
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x3bddcb,exports['Howl']=_0x463979);
'undefined'!==typeof window?(window['HowlerGlobal']=_0x107c34,window['Howler']=_0x3bddcb,window['Howl']=_0x463979,window['Sound']=_0x3df423):'undefined'!==typeof global&&(global['HowlerGlobal']=_0x107c34,global['Howler']=_0x3bddcb,global['Howl']=_0x463979,global['Sound']=_0x3df423);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0xc557e8){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x20762a=this['_howls']['length']-0x1;
0x0<=_0x20762a;
_0x20762a--)this['_howls'][_0x20762a]['stereo'](_0xc557e8);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x40e4ed,_0x19ded7,_0x2c20b6){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x19ded7='number'!==typeof _0x19ded7?this['_pos'][0x1]:_0x19ded7;
_0x2c20b6='number'!==typeof _0x2c20b6?this['_pos'][0x2]:_0x2c20b6;
if('number'===typeof _0x40e4ed)this['_pos']=[_0x40e4ed,_0x19ded7,_0x2c20b6],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x2e5489,_0x1add9a,_0x384d31,_0x11112e,_0x561c4a,_0x19d32a){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x51b214=this['_orientation'];
_0x1add9a='number'!==typeof _0x1add9a?_0x51b214[0x1]:_0x1add9a;
_0x384d31='number'!==typeof _0x384d31?_0x51b214[0x2]:_0x384d31;
_0x11112e='number'!==typeof _0x11112e?_0x51b214[0x3]:_0x11112e;
_0x561c4a='number'!==typeof _0x561c4a?_0x51b214[0x4]:_0x561c4a;
_0x19d32a='number'!==typeof _0x19d32a?_0x51b214[0x5]:_0x19d32a;
if('number'===typeof _0x2e5489)this['_orientation']=[_0x2e5489,_0x1add9a,_0x384d31,_0x11112e,_0x561c4a,_0x19d32a],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x2e5489,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x1add9a,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x384d31,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x2e5489,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x1add9a,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x384d31,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x2e5489,_0x1add9a,_0x384d31,_0x11112e,_0x561c4a,_0x19d32a);
else return _0x51b214;
return this;

};
var _0xf55f93=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x16b729){
this['_orientation']=_0x16b729['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x16b729['stereo']||null;
this['_pos']=_0x16b729['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x16b729['coneInnerAngle']?_0x16b729['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x16b729['coneOuterAngle']?_0x16b729['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x16b729['coneOuterGain']?_0x16b729['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x16b729['distanceModel']?_0x16b729['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x16b729['maxDistance']?_0x16b729['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x16b729['panningModel']?_0x16b729['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x16b729['refDistance']?_0x16b729['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x16b729['rolloffFactor']?_0x16b729['rolloffFactor']:0x1
};
this['_onstereo']=_0x16b729['onstereo']?[{
'fn':_0x16b729['onstereo']
}]:[];
this['_onpos']=_0x16b729['onpos']?[{
'fn':_0x16b729['onpos']
}]:[];
this['_onorientation']=_0x16b729['onorientation']?[{
'fn':_0x16b729['onorientation']
}]:[];
return _0xf55f93['call'](this,_0x16b729);

};
Howl['prototype']['stereo']=function(_0x91a838,_0x6258ef){
var _0x136ba1=this;
if(!_0x136ba1['_webAudio'])return _0x136ba1;
if('loaded'!==_0x136ba1['_state'])return _0x136ba1['_queue']['push']({
'event':'stereo','action':function(){
_0x136ba1['stereo'](_0x91a838,_0x6258ef);

}
}),_0x136ba1;
var _0xcbffd7='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x6258ef)if('number'===typeof _0x91a838)_0x136ba1['_stereo']=_0x91a838,_0x136ba1['_pos']=[_0x91a838,0x0,0x0];
else return _0x136ba1['_stereo'];
for(var _0x5328bb=_0x136ba1['_getSoundIds'](_0x6258ef),_0x5725e5=0x0;
_0x5725e5<_0x5328bb['length'];
_0x5725e5++){
var _0x4e808c=_0x136ba1['_soundById'](_0x5328bb[_0x5725e5]);
if(_0x4e808c)if('number'===typeof _0x91a838)_0x4e808c['_stereo']=_0x91a838,_0x4e808c['_pos']=[_0x91a838,0x0,0x0],_0x4e808c['_node']&&(_0x4e808c['_pannerAttr']['panningModel']='equalpower',(!_0x4e808c['_panner']||!_0x4e808c['_panner']['pan'])&&_0x295c0b(_0x4e808c,_0xcbffd7),'spatial'===_0xcbffd7?'undefined'!==typeof _0x4e808c['_panner']['positionX']?(_0x4e808c['_panner']['positionX']['setValueAtTime'](_0x91a838,Howler['ctx']['currentTime']),_0x4e808c['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x4e808c['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x4e808c['_panner']['setPosition'](_0x91a838,0x0,0x0):_0x4e808c['_panner']['pan']['setValueAtTime'](_0x91a838,Howler['ctx']['currentTime'])),_0x136ba1['_emit']('stereo',_0x4e808c['_id']);
else return _0x4e808c['_stereo'];

}return _0x136ba1;

};
Howl['prototype']['pos']=function(_0x1cf9be,_0x40c97f,_0x3c0fe3,_0x53b0a6){
var _0x1059c4=this;
if(!_0x1059c4['_webAudio'])return _0x1059c4;
if('loaded'!==_0x1059c4['_state'])return _0x1059c4['_queue']['push']({
'event':'pos','action':function(){
_0x1059c4['pos'](_0x1cf9be,_0x40c97f,_0x3c0fe3,_0x53b0a6);

}
}),_0x1059c4;
_0x40c97f='number'!==typeof _0x40c97f?0x0:_0x40c97f;
_0x3c0fe3='number'!==typeof _0x3c0fe3?-0.5:_0x3c0fe3;
if('undefined'===typeof _0x53b0a6)if('number'===typeof _0x1cf9be)_0x1059c4['_pos']=[_0x1cf9be,_0x40c97f,_0x3c0fe3];
else return _0x1059c4['_pos'];
for(var _0x563f0f=_0x1059c4['_getSoundIds'](_0x53b0a6),_0x5ea3ed=0x0;
_0x5ea3ed<_0x563f0f['length'];
_0x5ea3ed++){
var _0x5049d3=_0x1059c4['_soundById'](_0x563f0f[_0x5ea3ed]);
if(_0x5049d3)if('number'===typeof _0x1cf9be)_0x5049d3['_pos']=[_0x1cf9be,_0x40c97f,_0x3c0fe3],_0x5049d3['_node']&&((!_0x5049d3['_panner']||_0x5049d3['_panner']['pan'])&&_0x295c0b(_0x5049d3,'spatial'),'undefined'!==typeof _0x5049d3['_panner']['positionX']?(_0x5049d3['_panner']['positionX']['setValueAtTime'](_0x1cf9be,Howler['ctx']['currentTime']),_0x5049d3['_panner']['positionY']['setValueAtTime'](_0x40c97f,Howler['ctx']['currentTime']),_0x5049d3['_panner']['positionZ']['setValueAtTime'](_0x3c0fe3,Howler['ctx']['currentTime'])):_0x5049d3['_panner']['setPosition'](_0x1cf9be,_0x40c97f,_0x3c0fe3)),_0x1059c4['_emit']('pos',_0x5049d3['_id']);
else return _0x5049d3['_pos'];

}return _0x1059c4;

};
Howl['prototype']['orientation']=function(_0x3f1e49,_0x288169,_0x3c6898,_0x297729){
var _0x378d71=this;
if(!_0x378d71['_webAudio'])return _0x378d71;
if('loaded'!==_0x378d71['_state'])return _0x378d71['_queue']['push']({
'event':'orientation','action':function(){
_0x378d71['orientation'](_0x3f1e49,_0x288169,_0x3c6898,_0x297729);

}
}),_0x378d71;
_0x288169='number'!==typeof _0x288169?_0x378d71['_orientation'][0x1]:_0x288169;
_0x3c6898='number'!==typeof _0x3c6898?_0x378d71['_orientation'][0x2]:_0x3c6898;
if('undefined'===typeof _0x297729)if('number'===typeof _0x3f1e49)_0x378d71['_orientation']=[_0x3f1e49,_0x288169,_0x3c6898];
else return _0x378d71['_orientation'];
for(var _0x44a0b6=_0x378d71['_getSoundIds'](_0x297729),_0x2b10e3=0x0;
_0x2b10e3<_0x44a0b6['length'];
_0x2b10e3++){
var _0x48d046=_0x378d71['_soundById'](_0x44a0b6[_0x2b10e3]);
if(_0x48d046)if('number'===typeof _0x3f1e49)_0x48d046['_orientation']=[_0x3f1e49,_0x288169,_0x3c6898],_0x48d046['_node']&&(_0x48d046['_panner']||(_0x48d046['_pos']||(_0x48d046['_pos']=_0x378d71['_pos']||[0x0,0x0,-0.5]),_0x295c0b(_0x48d046,'spatial')),'undefined'!==typeof _0x48d046['_panner']['orientationX']?(_0x48d046['_panner']['orientationX']['setValueAtTime'](_0x3f1e49,Howler['ctx']['currentTime']),_0x48d046['_panner']['orientationY']['setValueAtTime'](_0x288169,Howler['ctx']['currentTime']),_0x48d046['_panner']['orientationZ']['setValueAtTime'](_0x3c6898,Howler['ctx']['currentTime'])):_0x48d046['_panner']['setOrientation'](_0x3f1e49,_0x288169,_0x3c6898)),_0x378d71['_emit']('orientation',_0x48d046['_id']);
else return _0x48d046['_orientation'];

}return _0x378d71;

};
Howl['prototype']['pannerAttr']=function(){
var _0x1929f8=arguments,_0x1c1a9c,_0x4e1ce5;
if(!this['_webAudio'])return this;
if(0x0===_0x1929f8['length'])return this['_pannerAttr'];
if(0x1===_0x1929f8['length'])if('object'===typeof _0x1929f8[0x0])_0x1c1a9c=_0x1929f8[0x0],'undefined'===typeof _0x4e1ce5&&(_0x1c1a9c['pannerAttr']||(_0x1c1a9c['pannerAttr']={
'coneInnerAngle':_0x1c1a9c['coneInnerAngle'],'coneOuterAngle':_0x1c1a9c['coneOuterAngle'],'coneOuterGain':_0x1c1a9c['coneOuterGain'],'distanceModel':_0x1c1a9c['distanceModel'],'maxDistance':_0x1c1a9c['maxDistance'],'refDistance':_0x1c1a9c['refDistance'],'rolloffFactor':_0x1c1a9c['rolloffFactor'],'panningModel':_0x1c1a9c['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x1c1a9c['pannerAttr']['coneInnerAngle']?_0x1c1a9c['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x1c1a9c['pannerAttr']['coneOuterAngle']?_0x1c1a9c['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x1c1a9c['pannerAttr']['coneOuterGain']?_0x1c1a9c['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x1c1a9c['pannerAttr']['distanceModel']?_0x1c1a9c['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x1c1a9c['pannerAttr']['maxDistance']?_0x1c1a9c['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x1c1a9c['pannerAttr']['refDistance']?_0x1c1a9c['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x1c1a9c['pannerAttr']['rolloffFactor']?_0x1c1a9c['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x1c1a9c['pannerAttr']['panningModel']?_0x1c1a9c['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x1929f8=this['_soundById'](parseInt(_0x1929f8[0x0],0xa)))?_0x1929f8['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x1929f8['length']&&(_0x1c1a9c=_0x1929f8[0x0],_0x4e1ce5=parseInt(_0x1929f8[0x1],0xa));
_0x4e1ce5=this['_getSoundIds'](_0x4e1ce5);
for(var _0x4e14e0=0x0;
_0x4e14e0<_0x4e1ce5['length'];
_0x4e14e0++)if(_0x1929f8=this['_soundById'](_0x4e1ce5[_0x4e14e0])){
var _0x4cdcee=_0x1929f8['_pannerAttr'],_0x4cdcee={
'coneInnerAngle':'undefined'!==typeof _0x1c1a9c['coneInnerAngle']?_0x1c1a9c['coneInnerAngle']:_0x4cdcee['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x1c1a9c['coneOuterAngle']?_0x1c1a9c['coneOuterAngle']:_0x4cdcee['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x1c1a9c['coneOuterGain']?_0x1c1a9c['coneOuterGain']:_0x4cdcee['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x1c1a9c['distanceModel']?_0x1c1a9c['distanceModel']:_0x4cdcee['distanceModel'],'maxDistance':'undefined'!==typeof _0x1c1a9c['maxDistance']?_0x1c1a9c['maxDistance']:_0x4cdcee['maxDistance'],'refDistance':'undefined'!==typeof _0x1c1a9c['refDistance']?_0x1c1a9c['refDistance']:_0x4cdcee['refDistance'],'rolloffFactor':'undefined'!==typeof _0x1c1a9c['rolloffFactor']?_0x1c1a9c['rolloffFactor']:_0x4cdcee['rolloffFactor'],'panningModel':'undefined'!==typeof _0x1c1a9c['panningModel']?_0x1c1a9c['panningModel']:_0x4cdcee['panningModel']
},_0xd34f0d=_0x1929f8['_panner'];
_0xd34f0d?(_0xd34f0d['coneInnerAngle']=_0x4cdcee['coneInnerAngle'],_0xd34f0d['coneOuterAngle']=_0x4cdcee['coneOuterAngle'],_0xd34f0d['coneOuterGain']=_0x4cdcee['coneOuterGain'],_0xd34f0d['distanceModel']=_0x4cdcee['distanceModel'],_0xd34f0d['maxDistance']=_0x4cdcee['maxDistance'],_0xd34f0d['refDistance']=_0x4cdcee['refDistance'],_0xd34f0d['rolloffFactor']=_0x4cdcee['rolloffFactor'],_0xd34f0d['panningModel']=_0x4cdcee['panningModel']):(_0x1929f8['_pos']||(_0x1929f8['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x295c0b(_0x1929f8,'spatial'));

}return this;

};
var _0x47cfbf=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0xf1c5eb=this['_parent'];
this['_orientation']=_0xf1c5eb['_orientation'];
this['_stereo']=_0xf1c5eb['_stereo'];
this['_pos']=_0xf1c5eb['_pos'];
this['_pannerAttr']=_0xf1c5eb['_pannerAttr'];
_0x47cfbf['call'](this);
this['_stereo']?_0xf1c5eb['stereo'](this['_stereo']):this['_pos']&&_0xf1c5eb['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0xd1cf49=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x11b442=this['_parent'];
this['_orientation']=_0x11b442['_orientation'];
this['_stereo']=_0x11b442['_stereo'];
this['_pos']=_0x11b442['_pos'];
this['_pannerAttr']=_0x11b442['_pannerAttr'];
this['_stereo']?_0x11b442['stereo'](this['_stereo']):this['_pos']?_0x11b442['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x11b442['_refreshBuffer'](this));
return _0xd1cf49['call'](this);

};
var _0x295c0b=function(_0x16cd65,_0x106988){
'spatial'===(_0x106988||'spatial')?(_0x16cd65['_panner']=Howler['ctx']['createPanner'](),_0x16cd65['_panner']['coneInnerAngle']=_0x16cd65['_pannerAttr']['coneInnerAngle'],_0x16cd65['_panner']['coneOuterAngle']=_0x16cd65['_pannerAttr']['coneOuterAngle'],_0x16cd65['_panner']['coneOuterGain']=_0x16cd65['_pannerAttr']['coneOuterGain'],_0x16cd65['_panner']['distanceModel']=_0x16cd65['_pannerAttr']['distanceModel'],_0x16cd65['_panner']['maxDistance']=_0x16cd65['_pannerAttr']['maxDistance'],_0x16cd65['_panner']['refDistance']=_0x16cd65['_pannerAttr']['refDistance'],_0x16cd65['_panner']['rolloffFactor']=_0x16cd65['_pannerAttr']['rolloffFactor'],_0x16cd65['_panner']['panningModel']=_0x16cd65['_pannerAttr']['panningModel'],'undefined'!==typeof _0x16cd65['_panner']['positionX']?(_0x16cd65['_panner']['positionX']['setValueAtTime'](_0x16cd65['_pos'][0x0],Howler['ctx']['currentTime']),_0x16cd65['_panner']['positionY']['setValueAtTime'](_0x16cd65['_pos'][0x1],Howler['ctx']['currentTime']),_0x16cd65['_panner']['positionZ']['setValueAtTime'](_0x16cd65['_pos'][0x2],Howler['ctx']['currentTime'])):_0x16cd65['_panner']['setPosition'](_0x16cd65['_pos'][0x0],_0x16cd65['_pos'][0x1],_0x16cd65['_pos'][0x2]),'undefined'!==typeof _0x16cd65['_panner']['orientationX']?(_0x16cd65['_panner']['orientationX']['setValueAtTime'](_0x16cd65['_orientation'][0x0],Howler['ctx']['currentTime']),_0x16cd65['_panner']['orientationY']['setValueAtTime'](_0x16cd65['_orientation'][0x1],Howler['ctx']['currentTime']),_0x16cd65['_panner']['orientationZ']['setValueAtTime'](_0x16cd65['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x16cd65['_panner']['setOrientation'](_0x16cd65['_orientation'][0x0],_0x16cd65['_orientation'][0x1],_0x16cd65['_orientation'][0x2])):(_0x16cd65['_panner']=Howler['ctx']['createStereoPanner'](),_0x16cd65['_panner']['pan']['setValueAtTime'](_0x16cd65['_stereo'],Howler['ctx']['currentTime']));
_0x16cd65['_panner']['connect'](_0x16cd65['_node']);
_0x16cd65['_paused']||_0x16cd65['_parent']['pause'](_0x16cd65['_id'],!0x0)['play'](_0x16cd65['_id'],!0x0);

};

}());
(function(_0x20295d){
Number['prototype']['map']=function(_0x4426be,_0x42ad57,_0x1be636,_0x3cd4b3){
return _0x1be636+(_0x3cd4b3-_0x1be636)*((this-_0x4426be)/(_0x42ad57-_0x4426be));

};
Number['prototype']['limit']=function(_0x552ae4,_0x5292f1){
return Math['min'](_0x5292f1,Math['max'](_0x552ae4,this));

};
Number['prototype']['round']=function(_0x20f127){
_0x20f127=Math['pow'](0xa,_0x20f127||0x0);
return Math['round'](this*_0x20f127)/_0x20f127;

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
Array['prototype']['erase']=function(_0x1b67f2){
for(var _0x4b1f2c=this['length'];
_0x4b1f2c--;
)this[_0x4b1f2c]===_0x1b67f2&&this['splice'](_0x4b1f2c,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x29d202){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x7d4f10=Array['prototype']['slice']['call'](arguments,0x1),_0x129bd4=this,_0x5a60c6=function(){

},_0x3546d9=function(){
return _0x129bd4['apply'](this instanceof _0x5a60c6&&_0x29d202?this:_0x29d202,_0x7d4f10['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x5a60c6['prototype']=this['prototype'];
_0x3546d9['prototype']=new _0x5a60c6();
return _0x3546d9;

};
_0x20295d['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x20295d,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x20295d['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x47e769){
return'#'==_0x47e769['charAt'](0x0)?document['getElementById'](_0x47e769['substr'](0x1)):document['getElementsByTagName'](_0x47e769);

},'$new':function(_0x244274){
return document['createElement'](_0x244274);

},'copy':function(_0x30e15e){
if(!_0x30e15e||'object'!=typeof _0x30e15e||_0x30e15e instanceof HTMLElement||_0x30e15e instanceof ig['Class'])return _0x30e15e;
if(_0x30e15e instanceof Array)for(var _0x2864d8=[],_0x54fc7e=0x0,_0x1bf162=_0x30e15e['length'];
_0x54fc7e<_0x1bf162;
_0x54fc7e++)_0x2864d8[_0x54fc7e]=ig['copy'](_0x30e15e[_0x54fc7e]);
else for(_0x54fc7e in(_0x2864d8={

},_0x30e15e))_0x2864d8[_0x54fc7e]=ig['copy'](_0x30e15e[_0x54fc7e]);
return _0x2864d8;

},'merge':function(_0x18b8a0,_0x106d43){
for(var _0x51d58e in _0x106d43){
var _0x2100bb=_0x106d43[_0x51d58e];
if('object'!=typeof _0x2100bb||_0x2100bb instanceof HTMLElement||_0x2100bb instanceof ig['Class']||null===_0x2100bb)_0x18b8a0[_0x51d58e]=_0x2100bb;
else{
if(!_0x18b8a0[_0x51d58e]||'object'!=typeof _0x18b8a0[_0x51d58e])_0x18b8a0[_0x51d58e]=_0x2100bb instanceof Array?[]:{

};
ig['merge'](_0x18b8a0[_0x51d58e],_0x2100bb);

}
}return _0x18b8a0;

},'ksort':function(_0x52dd01){
if(!_0x52dd01||'object'!=typeof _0x52dd01)return[];
var _0x5228c7=[],_0x5093fe=[],_0x2e0226;
for(_0x2e0226 in _0x52dd01)_0x5228c7['push'](_0x2e0226);
_0x5228c7['sort']();
for(_0x2e0226=0x0;
_0x2e0226<_0x5228c7['length'];
_0x2e0226++)_0x5093fe['push'](_0x52dd01[_0x5228c7[_0x2e0226]]);
return _0x5093fe;

},'setVendorAttribute':function(_0x392361,_0x3f166a,_0x5d6032){
var _0x304ed2=_0x3f166a['charAt'](0x0)['toUpperCase']()+_0x3f166a['substr'](0x1);
_0x392361[_0x3f166a]='undefined'!==typeof _0x392361['imageSmoothingEnabled']?_0x392361['ms'+_0x304ed2]=_0x392361['moz'+_0x304ed2]=_0x392361['o'+_0x304ed2]=_0x5d6032:_0x392361['ms'+_0x304ed2]=_0x392361['moz'+_0x304ed2]=_0x392361['webkit'+_0x304ed2]=_0x392361['o'+_0x304ed2]=_0x5d6032;

},'getVendorAttribute':function(_0x49b0ba,_0x5add9e){
var _0x5d3925=_0x5add9e['charAt'](0x0)['toUpperCase']()+_0x5add9e['substr'](0x1);
return'undefined'!==typeof _0x49b0ba['imageSmoothingEnabled']?_0x49b0ba[_0x5add9e]||_0x49b0ba['ms'+_0x5d3925]||_0x49b0ba['moz'+_0x5d3925]||_0x49b0ba['o'+_0x5d3925]:_0x49b0ba[_0x5add9e]||_0x49b0ba['ms'+_0x5d3925]||_0x49b0ba['moz'+_0x5d3925]||_0x49b0ba['webkit'+_0x5d3925]||_0x49b0ba['o'+_0x5d3925];

},'normalizeVendorAttribute':function(_0x27e44d,_0x49498a){
var _0x38605e=ig['getVendorAttribute'](_0x27e44d,_0x49498a);
!_0x27e44d[_0x49498a]&&_0x38605e&&(_0x27e44d[_0x49498a]=_0x38605e);

},'getImagePixels':function(_0x5c4abc,_0xff28e3,_0x124329,_0xff2436,_0x3bb490){
var _0x116bdd=ig['$new']('canvas');
_0x116bdd['width']=_0x5c4abc['width'];
_0x116bdd['height']=_0x5c4abc['height'];
var _0x51ccb9=_0x116bdd['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x116bdd,_0x51ccb9);
var _0x16c840=ig['getVendorAttribute'](_0x51ccb9,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x51ccb9,'getImageDataHD');
var _0x18a065=_0x5c4abc['width']/_0x16c840,_0x24bcce=_0x5c4abc['height']/_0x16c840;
_0x116bdd['width']=Math['ceil'](_0x18a065);
_0x116bdd['height']=Math['ceil'](_0x24bcce);
_0x51ccb9['drawImage'](_0x5c4abc,0x0,0x0,_0x18a065,_0x24bcce);
return 0x1===_0x16c840?_0x51ccb9['getImageData'](_0xff28e3,_0x124329,_0xff2436,_0x3bb490):_0x51ccb9['getImageDataHD'](_0xff28e3,_0x124329,_0xff2436,_0x3bb490);

},'module':function(_0x668396){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x668396]&&ig['modules'][_0x668396]['body'])throw'Module\x20\x27'+_0x668396+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x668396,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x668396]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x11d48d){
ig['_current']['body']=_0x11d48d;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x22ee5c){
ig['resources']['push'](_0x22ee5c);

},'setNocache':function(_0x4dad7c){
ig['nocache']=_0x4dad7c?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x28788b,_0xe4587c){
ig['modules'][_0x28788b]={
'name':_0x28788b,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0xec1f3d=ig['prefix']+ig['lib']+_0x28788b['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x5a39c3=ig['$new']('script');
_0x5a39c3['type']='text/javascript';
_0x5a39c3['src']=_0xec1f3d;
_0x5a39c3['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x5a39c3['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x28788b+'\x20at\x20'+_0xec1f3d+'\x20required\x20from\x20'+_0xe4587c;

};
ig['$']('head')[0x0]['appendChild'](_0x5a39c3);

},'_execModules':function(){
for(var _0x4e8dea=!0x1,_0x194443=0x0;
_0x194443<ig['_loadQueue']['length'];
_0x194443++){
for(var _0x1e336b=ig['_loadQueue'][_0x194443],_0x1026cd=!0x0,_0x47e849=0x0;
_0x47e849<_0x1e336b['requires']['length'];
_0x47e849++){
var _0x3fadf8=_0x1e336b['requires'][_0x47e849];
ig['modules'][_0x3fadf8]?ig['modules'][_0x3fadf8]['loaded']||(_0x1026cd=!0x1):(_0x1026cd=!0x1,ig['_loadScript'](_0x3fadf8,_0x1e336b['name']));

}_0x1026cd&&_0x1e336b['body']&&(ig['_loadQueue']['splice'](_0x194443,0x1),_0x1e336b['loaded']=!0x0,_0x1e336b['body'](),_0x4e8dea=!0x0,_0x194443--);

}if(_0x4e8dea)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x4e8dea=[];
for(_0x194443=0x0;
_0x194443<ig['_loadQueue']['length'];
_0x194443++){
_0x1026cd=[];
_0x3fadf8=ig['_loadQueue'][_0x194443]['requires'];
for(_0x47e849=0x0;
_0x47e849<_0x3fadf8['length'];
_0x47e849++)_0x1e336b=ig['modules'][_0x3fadf8[_0x47e849]],(!_0x1e336b||!_0x1e336b['loaded'])&&_0x1026cd['push'](_0x3fadf8[_0x47e849]);
_0x4e8dea['push'](ig['_loadQueue'][_0x194443]['name']+'\x20(requires:\x20'+_0x1026cd['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x4e8dea['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x20295d['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x20295d['innerWidth'],'height':_0x20295d['innerHeight']
};
ig['ua']['screen']={
'width':_0x20295d['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x20295d['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x20295d||_0x20295d['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x20295d['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x20295d,'requestAnimationFrame');
if(_0x20295d['requestAnimationFrame']){
var _0x37abd6=0x1,_0x42ca80={

};
_0x20295d['ig']['setAnimation']=function(_0x19e4b3,_0x1bffa8){
var _0x48571a=_0x37abd6++;
_0x42ca80[_0x48571a]=!0x0;
var _0x3324f1=function(){
_0x42ca80[_0x48571a]&&(_0x20295d['requestAnimationFrame'](_0x3324f1,_0x1bffa8),_0x19e4b3());

};
_0x20295d['requestAnimationFrame'](_0x3324f1,_0x1bffa8);
return _0x48571a;

};
_0x20295d['ig']['clearAnimation']=function(_0x2c278f){
delete _0x42ca80[_0x2c278f];

};

}else _0x20295d['ig']['setAnimation']=function(_0x57666e){
return _0x20295d['setInterval'](_0x57666e,0x3e8/0x3c);

},_0x20295d['ig']['clearAnimation']=function(_0x125cd7){
_0x20295d['clearInterval'](_0x125cd7);

};
var _0x1da41e=!0x1,_0x19fce5=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0xb5ccad=0x0;
_0x20295d['ig']['Class']=function(){

};
var _0x36905f=function(_0x22ffbe){
var _0x4114d5=this['prototype'],_0x17dcf6={

},_0x2472bd;
for(_0x2472bd in _0x22ffbe)'function'==typeof _0x22ffbe[_0x2472bd]&&'function'==typeof _0x4114d5[_0x2472bd]&&_0x19fce5['test'](_0x22ffbe[_0x2472bd])?(_0x17dcf6[_0x2472bd]=_0x4114d5[_0x2472bd],_0x4114d5[_0x2472bd]=function(_0x1cafa8,_0x3eb64b){
return function(){
var _0x129177=this['parent'];
this['parent']=_0x17dcf6[_0x1cafa8];
var _0x447b02=_0x3eb64b['apply'](this,arguments);
this['parent']=_0x129177;
return _0x447b02;

};

}(_0x2472bd,_0x22ffbe[_0x2472bd])):_0x4114d5[_0x2472bd]=_0x22ffbe[_0x2472bd];

};
_0x20295d['ig']['Class']['extend']=function(_0x177569){
function _0x5c9829(){
if(!_0x1da41e){
if(this['staticInstantiate']){
var _0x40a5e9=this['staticInstantiate']['apply'](this,arguments);
if(_0x40a5e9)return _0x40a5e9;

}for(var _0x2c487d in this)'object'==typeof this[_0x2c487d]&&(this[_0x2c487d]=ig['copy'](this[_0x2c487d]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x2b1451=this['prototype'];
_0x1da41e=!0x0;
var _0x5bae5b=new this();
_0x1da41e=!0x1;
for(var _0x263a3d in _0x177569)_0x5bae5b[_0x263a3d]='function'==typeof _0x177569[_0x263a3d]&&'function'==typeof _0x2b1451[_0x263a3d]&&_0x19fce5['test'](_0x177569[_0x263a3d])?function(_0x45d459,_0x3aceb3){
return function(){
var _0x4325bc=this['parent'];
this['parent']=_0x2b1451[_0x45d459];
var _0x562418=_0x3aceb3['apply'](this,arguments);
this['parent']=_0x4325bc;
return _0x562418;

};

}(_0x263a3d,_0x177569[_0x263a3d]):_0x177569[_0x263a3d];
_0x5c9829['prototype']=_0x5bae5b;
_0x5c9829['prototype']['constructor']=_0x5c9829;
_0x5c9829['extend']=_0x20295d['ig']['Class']['extend'];
_0x5c9829['inject']=_0x36905f;
_0x5c9829['classId']=_0x5bae5b['classId']=++_0xb5ccad;
return _0x5c9829;

};
_0x20295d['ImpactMixin']&&ig['merge'](ig,_0x20295d['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x45f607){
return ig['Image']['cache'][_0x45f607]||null;

},'init':function(_0x1135e5){
this['path']=_0x1135e5;
this['load']();

},'load':function(_0x3265c7){
this['loaded']?_0x3265c7&&_0x3265c7(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x3265c7||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x34f00c){
var _0x455321=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x5b6379=this['width']*_0x34f00c,_0x313ce0=this['height']*_0x34f00c,_0x57c4d2=ig['$new']('canvas');
_0x57c4d2['width']=_0x5b6379;
_0x57c4d2['height']=_0x313ce0;
for(var _0x2f072b=_0x57c4d2['getContext']('2d'),_0x173bf2=_0x2f072b['getImageData'](0x0,0x0,_0x5b6379,_0x313ce0),_0x3bacac=0x0;
_0x3bacac<_0x313ce0;
_0x3bacac++)for(var _0x2ed511=0x0;
_0x2ed511<_0x5b6379;
_0x2ed511++){
var _0x56d5d6=0x4*(Math['floor'](_0x3bacac/_0x34f00c)*this['width']+Math['floor'](_0x2ed511/_0x34f00c)),_0x5eb09f=0x4*(_0x3bacac*_0x5b6379+_0x2ed511);
_0x173bf2['data'][_0x5eb09f]=_0x455321['data'][_0x56d5d6];
_0x173bf2['data'][_0x5eb09f+0x1]=_0x455321['data'][_0x56d5d6+0x1];
_0x173bf2['data'][_0x5eb09f+0x2]=_0x455321['data'][_0x56d5d6+0x2];
_0x173bf2['data'][_0x5eb09f+0x3]=_0x455321['data'][_0x56d5d6+0x3];

}_0x2f072b['putImageData'](_0x173bf2,0x0,0x0);
this['data']=_0x57c4d2;

},'draw':function(_0xa491f6,_0x3e0950,_0x1cb40c,_0x5f2514,_0x5c6c70,_0x47f2e5){
if(this['loaded']){
var _0x4e07e1=ig['system']['scale'];
_0x5c6c70=(_0x5c6c70?_0x5c6c70:this['width'])*_0x4e07e1;
_0x47f2e5=(_0x47f2e5?_0x47f2e5:this['height'])*_0x4e07e1;
ig['system']['context']['drawImage'](this['data'],_0x1cb40c?_0x1cb40c*_0x4e07e1:0x0,_0x5f2514?_0x5f2514*_0x4e07e1:0x0,_0x5c6c70,_0x47f2e5,ig['system']['getDrawPos'](_0xa491f6),ig['system']['getDrawPos'](_0x3e0950),_0x5c6c70,_0x47f2e5);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x7624e5,_0x4f2ad3,_0x368737,_0x101334,_0x3d9e5c,_0x12489c,_0x257aa7){
_0x3d9e5c=_0x3d9e5c?_0x3d9e5c:_0x101334;
if(this['loaded']&&!(_0x101334>this['width']||_0x3d9e5c>this['height'])){
var _0x3eb52a=ig['system']['scale'],_0x216bde=Math['floor'](_0x101334*_0x3eb52a),_0x78e660=Math['floor'](_0x3d9e5c*_0x3eb52a),_0x33e41d=_0x12489c?-0x1:0x1,_0x4f6dee=_0x257aa7?-0x1:0x1;
if(_0x12489c||_0x257aa7)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x33e41d,_0x4f6dee);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x368737*_0x101334)%this['width']*_0x3eb52a,Math['floor'](_0x368737*_0x101334/this['width'])*_0x3d9e5c*_0x3eb52a,_0x216bde,_0x78e660,ig['system']['getDrawPos'](_0x7624e5)*_0x33e41d-(_0x12489c?_0x216bde:0x0),ig['system']['getDrawPos'](_0x4f2ad3)*_0x4f6dee-(_0x257aa7?_0x78e660:0x0),_0x216bde,_0x78e660);
(_0x12489c||_0x257aa7)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0xa17cd0 in ig['Image']['cache'])ig['Image']['cache'][_0xa17cd0]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x3c49cf){
this['_loadMetrics'](this['data']);
this['parent'](_0x3c49cf);

},'widthForString':function(_0x4aa13d){
if(-0x1!==_0x4aa13d['indexOf']('\x0a')){
_0x4aa13d=_0x4aa13d['split']('\x0a');
for(var _0x1c1ab2=0x0,_0x422476=0x0;
_0x422476<_0x4aa13d['length'];
_0x422476++)_0x1c1ab2=Math['max'](_0x1c1ab2,this['_widthForLine'](_0x4aa13d[_0x422476]));
return _0x1c1ab2;

}return this['_widthForLine'](_0x4aa13d);

},'_widthForLine':function(_0x33f7ab){
for(var _0x5889f4=0x0,_0x242341=0x0;
_0x242341<_0x33f7ab['length'];
_0x242341++)_0x5889f4+=this['widthMap'][_0x33f7ab['charCodeAt'](_0x242341)-this['firstChar']]+this['letterSpacing'];
return _0x5889f4;

},'heightForString':function(_0x5acfeb){
return _0x5acfeb['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x193cc5,_0x38acf6,_0x2cfa1a,_0x48085e){
'string'!=typeof _0x193cc5&&(_0x193cc5=_0x193cc5['toString']());
if(-0x1!==_0x193cc5['indexOf']('\x0a')){
_0x193cc5=_0x193cc5['split']('\x0a');
for(var _0x4b304c=this['height']+this['lineSpacing'],_0x5ef164=0x0;
_0x5ef164<_0x193cc5['length'];
_0x5ef164++)this['draw'](_0x193cc5[_0x5ef164],_0x38acf6,_0x2cfa1a+_0x5ef164*_0x4b304c,_0x48085e);

}else{
if(_0x48085e==ig['Font']['ALIGN']['RIGHT']||_0x48085e==ig['Font']['ALIGN']['CENTER'])_0x5ef164=this['_widthForLine'](_0x193cc5),_0x38acf6-=_0x48085e==ig['Font']['ALIGN']['CENTER']?_0x5ef164/0x2:_0x5ef164;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x5ef164=0x0;
_0x5ef164<_0x193cc5['length'];
_0x5ef164++)_0x48085e=_0x193cc5['charCodeAt'](_0x5ef164),_0x38acf6+=this['_drawChar'](_0x48085e-this['firstChar'],_0x38acf6,_0x2cfa1a);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x193cc5['length'];

}
},'_drawChar':function(_0x19f4d5,_0x52d4f8,_0x34ff23){
if(!this['loaded']||0x0>_0x19f4d5||_0x19f4d5>=this['indices']['length'])return 0x0;
var _0x515f49=ig['system']['scale'],_0xa4723d=this['widthMap'][_0x19f4d5]*_0x515f49,_0x40ddf0=(this['height']-0x2)*_0x515f49;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x19f4d5]*_0x515f49,0x0,_0xa4723d,_0x40ddf0,ig['system']['getDrawPos'](_0x52d4f8),ig['system']['getDrawPos'](_0x34ff23),_0xa4723d,_0x40ddf0);
return this['widthMap'][_0x19f4d5]+this['letterSpacing'];

},'_loadMetrics':function(_0x1f28ce){
this['height']=_0x1f28ce['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x2a5ecc=ig['getImagePixels'](_0x1f28ce,0x0,_0x1f28ce['height']-0x1,_0x1f28ce['width'],0x1),_0x2a1b4a=0x0,_0xa39a4a=0x0,_0x1e6251=0x0;
_0x1e6251<_0x1f28ce['width'];
_0x1e6251++){
var _0x8df7d5=0x4*_0x1e6251+0x3;
0x7f<_0x2a5ecc['data'][_0x8df7d5]?_0xa39a4a++:0x80>_0x2a5ecc['data'][_0x8df7d5]&&_0xa39a4a&&(this['widthMap']['push'](_0xa39a4a),this['indices']['push'](_0x1e6251-_0xa39a4a),_0x2a1b4a++,_0xa39a4a=0x0);

}this['widthMap']['push'](_0xa39a4a);
this['indices']['push'](_0x1e6251-_0xa39a4a);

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
for(var _0x19e945=new Audio(),_0x38b549=0x0;
_0x38b549<ig['Sound']['use']['length'];
_0x38b549++){
var _0x272402=ig['Sound']['use'][_0x38b549];
if(_0x19e945['canPlayType'](_0x272402['mime'])){
this['format']=_0x272402;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x2e8087,_0x7045c7,_0x37d998){
var _0x280260=ig['prefix']+_0x2e8087['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x2e8087]){
if(_0x7045c7&&this['clips'][_0x2e8087]['length']<ig['Sound']['channels'])for(_0x7045c7=this['clips'][_0x2e8087]['length'];
_0x7045c7<ig['Sound']['channels'];
_0x7045c7++){
var _0xda81d5=new Audio(_0x280260);
_0xda81d5['load']();
this['clips'][_0x2e8087]['push'](_0xda81d5);

}return this['clips'][_0x2e8087][0x0];

}var _0x7322e2=new Audio(_0x280260);
_0x37d998&&(_0x7322e2['addEventListener']('canplaythrough',function _0x287390(_0x3f7fd7){
_0x7322e2['removeEventListener']('canplaythrough',_0x287390,!0x1);
_0x37d998(_0x2e8087,!0x0,_0x3f7fd7);

},!0x1),_0x7322e2['addEventListener']('error',function(_0xc7bd42){
_0x37d998(_0x2e8087,!0x1,_0xc7bd42);

},!0x1));
_0x7322e2['preload']='auto';
_0x7322e2['load']();
this['clips'][_0x2e8087]=[_0x7322e2];
if(_0x7045c7)for(_0x7045c7=0x1;
_0x7045c7<ig['Sound']['channels'];
_0x7045c7++)_0xda81d5=new Audio(_0x280260),_0xda81d5['load'](),this['clips'][_0x2e8087]['push'](_0xda81d5);
return _0x7322e2;

},'get':function(_0x2ad37d){
_0x2ad37d=this['clips'][_0x2ad37d];
for(var _0xf74728=0x0,_0x1a67ad;
_0x1a67ad=_0x2ad37d[_0xf74728++];
)if(_0x1a67ad['paused']||_0x1a67ad['ended'])return _0x1a67ad['ended']&&(_0x1a67ad['currentTime']=0x0),_0x1a67ad;
_0x2ad37d[0x0]['pause']();
_0x2ad37d[0x0]['currentTime']=0x0;
return _0x2ad37d[0x0];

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

},'add':function(_0x3308fb,_0x43b9d3){
if(ig['Sound']['enabled']){
var _0x324b4e=ig['soundManager']['load'](_0x3308fb instanceof ig['Sound']?_0x3308fb['path']:_0x3308fb,!0x1);
_0x324b4e['loop']=this['_loop'];
_0x324b4e['volume']=this['_volume'];
_0x324b4e['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x324b4e);
_0x43b9d3&&(this['namedTracks'][_0x43b9d3]=_0x324b4e);
this['currentTrack']||(this['currentTrack']=_0x324b4e);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x2eecd0){
if(_0x2eecd0&&this['namedTracks'][_0x2eecd0])_0x2eecd0=this['namedTracks'][_0x2eecd0],_0x2eecd0!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x2eecd0);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x4c4531){
this['_loop']=_0x4c4531;
for(var _0x434996 in this['tracks'])this['tracks'][_0x434996]['loop']=_0x4c4531;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x4812a9){
this['_volume']=_0x4812a9['limit'](0x0,0x1);
for(var _0x527080 in this['tracks'])this['tracks'][_0x527080]['volume']=this['_volume'];

},'fadeOut':function(_0x5dd927){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x5dd927),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x1ca1e5=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x1ca1e5?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x1ca1e5;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x10bb6a,_0x436f00){
this['path']=_0x10bb6a;
this['multiChannel']=!0x1!==_0x436f00;
this['load']();

},'load':function(_0x144006){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x144006):ig['addResource'](this):_0x144006&&_0x144006(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x1772ca,_0x491247){
this['gameClass']=_0x1772ca;
this['resources']=_0x491247;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0xd8866e=0x0;
_0xd8866e<this['resources']['length'];
_0xd8866e++)this['_unloaded']['push'](this['resources'][_0xd8866e]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x43cb40=0x0;
_0x43cb40<this['resources']['length'];
_0x43cb40++)this['loadResource'](this['resources'][_0x43cb40]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x34c237){
_0x34c237['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0xbaaed2,_0x998fc2){
if(_0x998fc2)this['_unloaded']['erase'](_0xbaaed2);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0xbaaed2;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x57d05a){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x57d05a||0x0;

},'set':function(_0x2dfff1){
this['target']=_0x2dfff1||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x118600=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x118600;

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
var _0x3d6ad4=Date['now']();
ig['Timer']['time']+=Math['min']((_0x3d6ad4-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x3d6ad4;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x4d69e7,_0x37aaf4,_0x54830c,_0x3a66aa,_0x178dca){
this['fps']=_0x37aaf4;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x4d69e7);
this['resize'](_0x54830c,_0x3a66aa,_0x178dca);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x34ad26,_0x4d44df,_0x362baa){
this['width']=_0x34ad26;
this['height']=_0x4d44df;
this['scale']=_0x362baa||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x457ce7){
this['running']?this['newGameClass']=_0x457ce7:this['setGameNow'](_0x457ce7);

},'setGameNow':function(_0x335a88){
ig['game']=new _0x335a88();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x56696f){
if('function'==typeof _0x56696f['run'])this['delegate']=_0x56696f,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x26dd79){
this['context']['fillStyle']=_0x26dd79;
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
'AUTHENTIC':function(_0x53e0ba){
return Math['round'](_0x53e0ba)*this['scale'];

},'SMOOTH':function(_0x8dc53){
return Math['round'](_0x8dc53*this['scale']);

},'SUBPIXEL':function(_0x5373b8){
return _0x5373b8*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x17e0ce,_0x3e19a6){
ig['setVendorAttribute'](_0x3e19a6,'imageSmoothingEnabled',!0x1);
_0x17e0ce['style']['imageRendering']='-moz-crisp-edges';
_0x17e0ce['style']['imageRendering']='-o-crisp-edges';
_0x17e0ce['style']['imageRendering']='-webkit-optimize-contrast';
_0x17e0ce['style']['imageRendering']='crisp-edges';
_0x17e0ce['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x26c800,_0xe86aa0){
ig['setVendorAttribute'](_0xe86aa0,'imageSmoothingEnabled',!0x0);
_0x26c800['style']['imageRendering']='';
_0x26c800['style']['msInterpolationMode']='';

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
var _0x43a701=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x43a701,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x43a701,!0x1);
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

},'mousewheel':function(_0x30db17){
var _0x30c7cd=this['bindings'][0x0<(_0x30db17['wheelDelta']?_0x30db17['wheelDelta']:-0x1*_0x30db17['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x30c7cd&&(this['actions'][_0x30c7cd]=!0x0,this['presses'][_0x30c7cd]=!0x0,this['delayedKeyup'][_0x30c7cd]=!0x0,_0x30db17['stopPropagation'](),_0x30db17['preventDefault']());

},'mousemove':function(_0xc4ee36){
var _0x2cd5e1=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2cd5e1=ig['system']['scale']*(_0x2cd5e1/ ig['system']['realWidth']),_0x23269a={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x23269a=ig['system']['canvas']['getBoundingClientRect']());
_0xc4ee36=_0xc4ee36['touches']?_0xc4ee36['touches'][0x0]:_0xc4ee36;
this['mouse']['x']=(_0xc4ee36['clientX']-_0x23269a['left'])/_0x2cd5e1;
this['mouse']['y']=(_0xc4ee36['clientY']-_0x23269a['top'])/_0x2cd5e1;

},'contextmenu':function(_0x2ad17d){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x2ad17d['stopPropagation'](),_0x2ad17d['preventDefault']());

},'keydown':function(_0x3bc30a){
var _0x119de0=_0x3bc30a['target']['tagName'];
if(!('INPUT'==_0x119de0||'TEXTAREA'==_0x119de0))if(_0x119de0='keydown'==_0x3bc30a['type']?_0x3bc30a['keyCode']:0x2==_0x3bc30a['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x3bc30a['type']||'mousedown'==_0x3bc30a['type'])&&this['mousemove'](_0x3bc30a),_0x119de0=this['bindings'][_0x119de0])this['actions'][_0x119de0]=!0x0,this['locks'][_0x119de0]||(this['presses'][_0x119de0]=!0x0,this['locks'][_0x119de0]=!0x0),_0x3bc30a['stopPropagation'](),_0x3bc30a['preventDefault']();

},'keyup':function(_0x53aea7){
var _0x27327f=_0x53aea7['target']['tagName'];
if(!('INPUT'==_0x27327f||'TEXTAREA'==_0x27327f))if(_0x27327f=this['bindings']['keyup'==_0x53aea7['type']?_0x53aea7['keyCode']:0x2==_0x53aea7['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x27327f]=!0x0,_0x53aea7['stopPropagation'](),_0x53aea7['preventDefault']();

},'devicemotion':function(_0x2b92d6){
this['accel']=_0x2b92d6['accelerationIncludingGravity'];

},'bind':function(_0x39a26c,_0x57195c){
0x0>_0x39a26c?this['initMouse']():0x0<_0x39a26c&&this['initKeyboard']();
this['bindings'][_0x39a26c]=_0x57195c;

},'bindTouch':function(_0x40c595,_0x69b410){
var _0x131aff=ig['$'](_0x40c595),_0xd6b7a2=this;
_0x131aff['addEventListener']('touchstart',function(_0x2775d1){
_0xd6b7a2['touchStart'](_0x2775d1,_0x69b410);

},!0x1);
_0x131aff['addEventListener']('touchend',function(_0x1362a3){
_0xd6b7a2['touchEnd'](_0x1362a3,_0x69b410);

},!0x1);
_0x131aff['addEventListener']('MSPointerDown',function(_0x1abb2c){
_0xd6b7a2['touchStart'](_0x1abb2c,_0x69b410);

},!0x1);
_0x131aff['addEventListener']('MSPointerUp',function(_0x4337c7){
_0xd6b7a2['touchEnd'](_0x4337c7,_0x69b410);

},!0x1);

},'unbind':function(_0x5410d7){
this['delayedKeyup'][this['bindings'][_0x5410d7]]=!0x0;
this['bindings'][_0x5410d7]=null;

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

},'state':function(_0x5dc97e){
return this['actions'][_0x5dc97e];

},'pressed':function(_0x3c3d16){
return this['presses'][_0x3c3d16];

},'released':function(_0x425379){
return!!this['delayedKeyup'][_0x425379];

},'clearPressed':function(){
for(var _0x4dbd6a in this['delayedKeyup'])this['actions'][_0x4dbd6a]=!0x1,this['locks'][_0x4dbd6a]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x549504,_0x3a0944){
this['actions'][_0x3a0944]=!0x0;
this['presses'][_0x3a0944]=!0x0;
_0x549504['stopPropagation']();
_0x549504['preventDefault']();
return!0x1;

},'touchEnd':function(_0x407631,_0x4f0f49){
this['delayedKeyup'][_0x4f0f49]=!0x0;
_0x407631['stopPropagation']();
_0x407631['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x46bf54,_0x178e0c,_0x3dbdfa,_0x2f9981,_0x5aae70,_0x3c30da,_0x2be93c){
ig['system']=new ig['System'](_0x46bf54,_0x3dbdfa,_0x2f9981,_0x5aae70,_0x3c30da||0x1);
ig['input']=new ig['Input']();
ig['ready']=!0x0;
new(_0x2be93c||ig['Loader'])(_0x178e0c,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x532d39,_0x2aed23,_0x4c628d){
this['width']=_0x2aed23;
this['height']=_0x4c628d;
this['image']=new ig['Image'](_0x532d39);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x56c995,_0x4785bf,_0x466927,_0x1e42fe){
this['sheet']=_0x56c995;
this['pivot']={
'x':_0x56c995['width']/0x2,'y':_0x56c995['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x4785bf;
this['sequence']=_0x466927;
this['stop']=!!_0x1e42fe;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x413741){
this['timer']['set'](this['frameTime']*-_0x413741-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x249c7c=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x249c7c/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x249c7c%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x3711a1,_0x41a821){
var _0x51b984=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x3711a1>ig['system']['width']||_0x41a821>ig['system']['height']||(0x0>_0x3711a1+_0x51b984||0x0>_0x41a821+_0x51b984)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x3711a1,_0x41a821,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x3711a1+this['pivot']['x']),ig['system']['getDrawPos'](_0x41a821+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x1e9379,_0x306bb3,_0x8f9f5f){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x1e9379;
this['pos']['y']=this['last']['y']=_0x306bb3;
ig['merge'](this,_0x8f9f5f);

},'reset':function(_0x5ce2af,_0x40c73a,_0x518649){
var _0xff87b2=this['constructor']['prototype'];
this['pos']['x']=_0x5ce2af;
this['pos']['y']=_0x40c73a;
this['last']['x']=_0x5ce2af;
this['last']['y']=_0x40c73a;
this['vel']['x']=_0xff87b2['vel']['x'];
this['vel']['y']=_0xff87b2['vel']['y'];
this['accel']['x']=_0xff87b2['accel']['x'];
this['accel']['y']=_0xff87b2['accel']['y'];
this['health']=_0xff87b2['health'];
this['_killed']=_0xff87b2['_killed'];
this['standing']=_0xff87b2['standing'];
this['type']=_0xff87b2['type'];
this['checkAgainst']=_0xff87b2['checkAgainst'];
this['collides']=_0xff87b2['collides'];
ig['merge'](this,_0x518649);

},'addAnim':function(_0x441912,_0x45f9f8,_0x454275,_0x3a20df){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x441912+'\x20to.';
_0x45f9f8=new ig['Animation'](this['animSheet'],_0x45f9f8,_0x454275,_0x3a20df);
this['anims'][_0x441912]=_0x45f9f8;
this['currentAnim']||(this['currentAnim']=_0x45f9f8);
return _0x45f9f8;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x3fb961=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x3fb961);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x154783,_0x2ce3d1,_0x33a9f3,_0x30dd0e){
return _0x2ce3d1?(_0x154783+_0x2ce3d1*ig['system']['tick'])['limit'](-_0x30dd0e,_0x30dd0e):_0x33a9f3?(_0x2ce3d1=_0x33a9f3*ig['system']['tick'],0x0<_0x154783-_0x2ce3d1?_0x154783-_0x2ce3d1:0x0>_0x154783+_0x2ce3d1?_0x154783+_0x2ce3d1:0x0):_0x154783['limit'](-_0x30dd0e,_0x30dd0e);

},'handleMovementTrace':function(_0x405c22){
this['standing']=!0x1;
_0x405c22['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x405c22['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x405c22['collision']['slope']){
var _0x2ed226=_0x405c22['collision']['slope'];
if(0x0<this['bounciness']){
var _0x307d4d=this['vel']['x']*_0x2ed226['nx']+this['vel']['y']*_0x2ed226['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x2ed226['nx']*_0x307d4d)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x2ed226['ny']*_0x307d4d)*this['bounciness'];

}else _0x307d4d=(this['vel']['x']*_0x2ed226['x']+this['vel']['y']*_0x2ed226['y'])/(_0x2ed226['x']*_0x2ed226['x']+_0x2ed226['y']*_0x2ed226['y']),this['vel']['x']=_0x2ed226['x']*_0x307d4d,this['vel']['y']=_0x2ed226['y']*_0x307d4d,_0x2ed226=Math['atan2'](_0x2ed226['x'],_0x2ed226['y']),_0x2ed226>this['slopeStanding']['min']&&_0x2ed226<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x405c22['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x1f1526){
this['health']-=_0x1f1526;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x35db2e){
return!(this['pos']['x']>=_0x35db2e['pos']['x']+_0x35db2e['size']['x']||this['pos']['x']+this['size']['x']<=_0x35db2e['pos']['x']||this['pos']['y']>=_0x35db2e['pos']['y']+_0x35db2e['size']['y']||this['pos']['y']+this['size']['y']<=_0x35db2e['pos']['y']);

},'distanceTo':function(_0xf4b5e8){
var _0x5cdb14=this['pos']['x']+this['size']['x']/0x2-(_0xf4b5e8['pos']['x']+_0xf4b5e8['size']['x']/0x2);
_0xf4b5e8=this['pos']['y']+this['size']['y']/0x2-(_0xf4b5e8['pos']['y']+_0xf4b5e8['size']['y']/0x2);
return Math['sqrt'](_0x5cdb14*_0x5cdb14+_0xf4b5e8*_0xf4b5e8);

},'angleTo':function(_0x31a7a3){
return Math['atan2'](_0x31a7a3['pos']['y']+_0x31a7a3['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x31a7a3['pos']['x']+_0x31a7a3['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x39af11,_0xe21c75){
_0x39af11['checkAgainst']&_0xe21c75['type']&&_0x39af11['check'](_0xe21c75);
_0xe21c75['checkAgainst']&_0x39af11['type']&&_0xe21c75['check'](_0x39af11);
_0x39af11['collides']&&_0xe21c75['collides']&&_0x39af11['collides']+_0xe21c75['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x39af11,_0xe21c75);

};
ig['Entity']['solveCollision']=function(_0x3ca76b,_0x314804){
var _0x6702f1=null;
if(_0x3ca76b['collides']==ig['Entity']['COLLIDES']['LITE']||_0x314804['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x6702f1=_0x3ca76b;
else if(_0x314804['collides']==ig['Entity']['COLLIDES']['LITE']||_0x3ca76b['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x6702f1=_0x314804;
_0x3ca76b['last']['x']+_0x3ca76b['size']['x']>_0x314804['last']['x']&&_0x3ca76b['last']['x']<_0x314804['last']['x']+_0x314804['size']['x']?(_0x3ca76b['last']['y']<_0x314804['last']['y']?ig['Entity']['seperateOnYAxis'](_0x3ca76b,_0x314804,_0x6702f1):ig['Entity']['seperateOnYAxis'](_0x314804,_0x3ca76b,_0x6702f1),_0x3ca76b['collideWith'](_0x314804,'y'),_0x314804['collideWith'](_0x3ca76b,'y')):_0x3ca76b['last']['y']+_0x3ca76b['size']['y']>_0x314804['last']['y']&&_0x3ca76b['last']['y']<_0x314804['last']['y']+_0x314804['size']['y']&&(_0x3ca76b['last']['x']<_0x314804['last']['x']?ig['Entity']['seperateOnXAxis'](_0x3ca76b,_0x314804,_0x6702f1):ig['Entity']['seperateOnXAxis'](_0x314804,_0x3ca76b,_0x6702f1),_0x3ca76b['collideWith'](_0x314804,'x'),_0x314804['collideWith'](_0x3ca76b,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x348aff,_0x579b9a,_0x576b34){
var _0x4b3625=_0x348aff['pos']['x']+_0x348aff['size']['x']-_0x579b9a['pos']['x'];
_0x576b34?(_0x576b34['vel']['x']=-_0x576b34['vel']['x']*_0x576b34['bounciness']+(_0x348aff===_0x576b34?_0x579b9a:_0x348aff)['vel']['x'],_0x579b9a=ig['game']['collisionMap']['trace'](_0x576b34['pos']['x'],_0x576b34['pos']['y'],_0x576b34==_0x348aff?-_0x4b3625:_0x4b3625,0x0,_0x576b34['size']['x'],_0x576b34['size']['y']),_0x576b34['pos']['x']=_0x579b9a['pos']['x']):(_0x576b34=(_0x348aff['vel']['x']-_0x579b9a['vel']['x'])/0x2,_0x348aff['vel']['x']=-_0x576b34,_0x579b9a['vel']['x']=_0x576b34,_0x576b34=ig['game']['collisionMap']['trace'](_0x348aff['pos']['x'],_0x348aff['pos']['y'],-_0x4b3625/0x2,0x0,_0x348aff['size']['x'],_0x348aff['size']['y']),_0x348aff['pos']['x']=Math['floor'](_0x576b34['pos']['x']),_0x348aff=ig['game']['collisionMap']['trace'](_0x579b9a['pos']['x'],_0x579b9a['pos']['y'],_0x4b3625/0x2,0x0,_0x579b9a['size']['x'],_0x579b9a['size']['y']),_0x579b9a['pos']['x']=Math['ceil'](_0x348aff['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x5739e5,_0x183f14,_0x272297){
var _0xb9f3b5=_0x5739e5['pos']['y']+_0x5739e5['size']['y']-_0x183f14['pos']['y'];
if(_0x272297){
_0x183f14=_0x5739e5===_0x272297?_0x183f14:_0x5739e5;
_0x272297['vel']['y']=-_0x272297['vel']['y']*_0x272297['bounciness']+_0x183f14['vel']['y'];
var _0x12571e=0x0;
_0x272297==_0x5739e5&&Math['abs'](_0x272297['vel']['y']-_0x183f14['vel']['y'])<_0x272297['minBounceVelocity']&&(_0x272297['standing']=!0x0,_0x12571e=_0x183f14['vel']['x']*ig['system']['tick']);
_0x5739e5=ig['game']['collisionMap']['trace'](_0x272297['pos']['x'],_0x272297['pos']['y'],_0x12571e,_0x272297==_0x5739e5?-_0xb9f3b5:_0xb9f3b5,_0x272297['size']['x'],_0x272297['size']['y']);
_0x272297['pos']['y']=_0x5739e5['pos']['y'];
_0x272297['pos']['x']=_0x5739e5['pos']['x'];

}else ig['game']['gravity']&&(_0x183f14['standing']||0x0<_0x5739e5['vel']['y'])?(_0x272297=ig['game']['collisionMap']['trace'](_0x5739e5['pos']['x'],_0x5739e5['pos']['y'],0x0,-(_0x5739e5['pos']['y']+_0x5739e5['size']['y']-_0x183f14['pos']['y']),_0x5739e5['size']['x'],_0x5739e5['size']['y']),_0x5739e5['pos']['y']=_0x272297['pos']['y'],0x0<_0x5739e5['bounciness']&&_0x5739e5['vel']['y']>_0x5739e5['minBounceVelocity']?_0x5739e5['vel']['y']*=-_0x5739e5['bounciness']:(_0x5739e5['standing']=!0x0,_0x5739e5['vel']['y']=0x0)):(_0x272297=(_0x5739e5['vel']['y']-_0x183f14['vel']['y'])/0x2,_0x5739e5['vel']['y']=-_0x272297,_0x183f14['vel']['y']=_0x272297,_0x12571e=_0x183f14['vel']['x']*ig['system']['tick'],_0x272297=ig['game']['collisionMap']['trace'](_0x5739e5['pos']['x'],_0x5739e5['pos']['y'],_0x12571e,-_0xb9f3b5/0x2,_0x5739e5['size']['x'],_0x5739e5['size']['y']),_0x5739e5['pos']['y']=_0x272297['pos']['y'],_0x5739e5=ig['game']['collisionMap']['trace'](_0x183f14['pos']['x'],_0x183f14['pos']['y'],0x0,_0xb9f3b5/0x2,_0x183f14['size']['x'],_0x183f14['size']['y']),_0x183f14['pos']['y']=_0x5739e5['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x13cbfd,_0x3b83c4){
this['tilesize']=_0x13cbfd;
this['data']=_0x3b83c4;
this['height']=_0x3b83c4['length'];
this['width']=_0x3b83c4[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x92ce1a,_0x2ef6d3){
var _0xbfeaae=Math['floor'](_0x92ce1a/this['tilesize']),_0x3f2ca5=Math['floor'](_0x2ef6d3/this['tilesize']);
return 0x0<=_0xbfeaae&&_0xbfeaae<this['width']&&0x0<=_0x3f2ca5&&_0x3f2ca5<this['height']?this['data'][_0x3f2ca5][_0xbfeaae]:0x0;

},'setTile':function(_0x4e8e5d,_0x5621dd,_0x3aba42){
_0x4e8e5d=Math['floor'](_0x4e8e5d/this['tilesize']);
_0x5621dd=Math['floor'](_0x5621dd/this['tilesize']);
0x0<=_0x4e8e5d&&_0x4e8e5d<this['width']&&0x0<=_0x5621dd&&_0x5621dd<this['height']&&(this['data'][_0x5621dd][_0x4e8e5d]=_0x3aba42);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0xe172e1,_0x563a0d,_0x5f17db){
this['parent'](_0xe172e1,_0x563a0d);
this['tiledef']=_0x5f17db||ig['CollisionMap']['defaultTileDef'];
for(var _0x47f101 in this['tiledef'])_0x47f101|0x0>this['lastSlope']&&(this['lastSlope']=_0x47f101|0x0);

},'trace':function(_0x1741eb,_0x19cdb4,_0x435ca5,_0x124e2a,_0x3c81bd,_0x4fc45d){
var _0x3be0dc={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x1741eb,'y':_0x19cdb4
},'tile':{
'x':0x0,'y':0x0
}
},_0x293169=Math['ceil'](Math['max'](Math['abs'](_0x435ca5),Math['abs'](_0x124e2a))/this['tilesize']);
if(0x1<_0x293169)for(var _0x37d058=_0x435ca5/_0x293169,_0x4c78be=_0x124e2a/_0x293169,_0x5f1fa6=0x0;
_0x5f1fa6<_0x293169&&(_0x37d058||_0x4c78be)&&!(this['_traceStep'](_0x3be0dc,_0x1741eb,_0x19cdb4,_0x37d058,_0x4c78be,_0x3c81bd,_0x4fc45d,_0x435ca5,_0x124e2a,_0x5f1fa6),_0x1741eb=_0x3be0dc['pos']['x'],_0x19cdb4=_0x3be0dc['pos']['y'],_0x3be0dc['collision']['x']&&(_0x435ca5=_0x37d058=0x0),_0x3be0dc['collision']['y']&&(_0x124e2a=_0x4c78be=0x0),_0x3be0dc['collision']['slope']);
_0x5f1fa6++);
else this['_traceStep'](_0x3be0dc,_0x1741eb,_0x19cdb4,_0x435ca5,_0x124e2a,_0x3c81bd,_0x4fc45d,_0x435ca5,_0x124e2a,0x0);
return _0x3be0dc;

},'_traceStep':function(_0xec8ab0,_0x2f2ef4,_0x207a3f,_0x4d7178,_0x37bdf8,_0x209c09,_0x1f95f1,_0x3eb457,_0x529c24,_0x3f6956){
_0xec8ab0['pos']['x']+=_0x4d7178;
_0xec8ab0['pos']['y']+=_0x37bdf8;
var _0x57ef59=0x0;
if(_0x4d7178){
var _0x193f28=0x0<_0x4d7178?_0x209c09:0x0,_0x11dad1=0x0>_0x4d7178?this['tilesize']:0x0,_0x57ef59=Math['max'](Math['floor'](_0x207a3f/this['tilesize']),0x0),_0x270797=Math['min'](Math['ceil']((_0x207a3f+_0x1f95f1)/this['tilesize']),this['height']);
_0x4d7178=Math['floor']((_0xec8ab0['pos']['x']+_0x193f28)/this['tilesize']);
var _0xc6190a=Math['floor']((_0x2f2ef4+_0x193f28)/this['tilesize']);
if(0x0<_0x3f6956||_0x4d7178==_0xc6190a||0x0>_0xc6190a||_0xc6190a>=this['width'])_0xc6190a=-0x1;
if(0x0<=_0x4d7178&&_0x4d7178<this['width'])for(var _0x2822d9=_0x57ef59;
_0x2822d9<_0x270797&&!(-0x1!=_0xc6190a&&(_0x57ef59=this['data'][_0x2822d9][_0xc6190a],0x1<_0x57ef59&&_0x57ef59<=this['lastSlope']&&this['_checkTileDef'](_0xec8ab0,_0x57ef59,_0x2f2ef4,_0x207a3f,_0x3eb457,_0x529c24,_0x209c09,_0x1f95f1,_0xc6190a,_0x2822d9)));
_0x2822d9++)if(_0x57ef59=this['data'][_0x2822d9][_0x4d7178],0x1==_0x57ef59||_0x57ef59>this['lastSlope']||0x1<_0x57ef59&&this['_checkTileDef'](_0xec8ab0,_0x57ef59,_0x2f2ef4,_0x207a3f,_0x3eb457,_0x529c24,_0x209c09,_0x1f95f1,_0x4d7178,_0x2822d9)){
if(0x1<_0x57ef59&&_0x57ef59<=this['lastSlope']&&_0xec8ab0['collision']['slope'])break;
_0xec8ab0['collision']['x']=!0x0;
_0xec8ab0['tile']['x']=_0x57ef59;
_0x2f2ef4=_0xec8ab0['pos']['x']=_0x4d7178*this['tilesize']-_0x193f28+_0x11dad1;
_0x3eb457=0x0;
break;

}
}if(_0x37bdf8){
_0x193f28=0x0<_0x37bdf8?_0x1f95f1:0x0;
_0x37bdf8=0x0>_0x37bdf8?this['tilesize']:0x0;
_0x57ef59=Math['max'](Math['floor'](_0xec8ab0['pos']['x']/this['tilesize']),0x0);
_0x11dad1=Math['min'](Math['ceil']((_0xec8ab0['pos']['x']+_0x209c09)/this['tilesize']),this['width']);
_0x2822d9=Math['floor']((_0xec8ab0['pos']['y']+_0x193f28)/this['tilesize']);
_0x270797=Math['floor']((_0x207a3f+_0x193f28)/this['tilesize']);
if(0x0<_0x3f6956||_0x2822d9==_0x270797||0x0>_0x270797||_0x270797>=this['height'])_0x270797=-0x1;
if(0x0<=_0x2822d9&&_0x2822d9<this['height'])for(_0x4d7178=_0x57ef59;
_0x4d7178<_0x11dad1&&!(-0x1!=_0x270797&&(_0x57ef59=this['data'][_0x270797][_0x4d7178],0x1<_0x57ef59&&_0x57ef59<=this['lastSlope']&&this['_checkTileDef'](_0xec8ab0,_0x57ef59,_0x2f2ef4,_0x207a3f,_0x3eb457,_0x529c24,_0x209c09,_0x1f95f1,_0x4d7178,_0x270797)));
_0x4d7178++)if(_0x57ef59=this['data'][_0x2822d9][_0x4d7178],0x1==_0x57ef59||_0x57ef59>this['lastSlope']||0x1<_0x57ef59&&this['_checkTileDef'](_0xec8ab0,_0x57ef59,_0x2f2ef4,_0x207a3f,_0x3eb457,_0x529c24,_0x209c09,_0x1f95f1,_0x4d7178,_0x2822d9)){
if(0x1<_0x57ef59&&_0x57ef59<=this['lastSlope']&&_0xec8ab0['collision']['slope'])break;
_0xec8ab0['collision']['y']=!0x0;
_0xec8ab0['tile']['y']=_0x57ef59;
_0xec8ab0['pos']['y']=_0x2822d9*this['tilesize']-_0x193f28+_0x37bdf8;
break;

}
}
},'_checkTileDef':function(_0x2b3e90,_0x10c377,_0x687cc4,_0x23664f,_0x3de88a,_0x4f09fc,_0x306b8d,_0x10f04b,_0x2bd251,_0x19ba76){
var _0x2b6dde=this['tiledef'][_0x10c377];
if(!_0x2b6dde)return!0x1;
_0x10c377=(_0x2b6dde[0x2]-_0x2b6dde[0x0])*this['tilesize'];
var _0xd81a80=(_0x2b6dde[0x3]-_0x2b6dde[0x1])*this['tilesize'],_0x3f5c42=_0x2b6dde[0x4];
_0x306b8d=_0x687cc4+_0x3de88a+(0x0>_0xd81a80?_0x306b8d:0x0)-(_0x2bd251+_0x2b6dde[0x0])*this['tilesize'];
_0x10f04b=_0x23664f+_0x4f09fc+(0x0<_0x10c377?_0x10f04b:0x0)-(_0x19ba76+_0x2b6dde[0x1])*this['tilesize'];
if(0x0<_0x10c377*_0x10f04b-_0xd81a80*_0x306b8d){
if(0x0>_0x3de88a*-_0xd81a80+_0x4f09fc*_0x10c377)return _0x3f5c42;
_0x2bd251=Math['sqrt'](_0x10c377*_0x10c377+_0xd81a80*_0xd81a80);
_0x19ba76=_0xd81a80/_0x2bd251;
_0x2bd251=-_0x10c377/_0x2bd251;
var _0x28a688=_0x306b8d*_0x19ba76+_0x10f04b*_0x2bd251,_0x2b6dde=_0x19ba76*_0x28a688,_0x28a688=_0x2bd251*_0x28a688;
if(_0x2b6dde*_0x2b6dde+_0x28a688*_0x28a688>=_0x3de88a*_0x3de88a+_0x4f09fc*_0x4f09fc)return _0x3f5c42||0.5>_0x10c377*(_0x10f04b-_0x4f09fc)-_0xd81a80*(_0x306b8d-_0x3de88a);
_0x2b3e90['pos']['x']=_0x687cc4+_0x3de88a-_0x2b6dde;
_0x2b3e90['pos']['y']=_0x23664f+_0x4f09fc-_0x28a688;
_0x2b3e90['collision']['slope']={
'x':_0x10c377,'y':_0xd81a80,'nx':_0x19ba76,'ny':_0x2bd251
};
return!0x0;

}return!0x1;

}
});
var _0x381114=0x1/0x3,_0x21508e=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x21508e,!0x0],6:[0x0,_0x21508e,0x1,_0x381114,!0x0],7:[0x0,_0x381114,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x21508e,0x1,0x1,0x0,!0x0],43:[_0x381114,0x1,_0x21508e,0x0,!0x0],54:[0x0,0x1,_0x381114,0x0,!0x0],27:[0x0,0x0,0x1,_0x381114,!0x0],28:[0x0,_0x381114,0x1,_0x21508e,!0x0],29:[0x0,_0x21508e,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x381114,0x1,!0x0],44:[_0x381114,0x0,_0x21508e,0x1,!0x0],55:[_0x21508e,0x0,0x1,0x1,!0x0],16:[0x1,_0x381114,0x0,0x0,!0x0],17:[0x1,_0x21508e,0x0,_0x381114,!0x0],18:[0x1,0x1,0x0,_0x21508e,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x381114,0x1,0x0,0x0,!0x0],41:[_0x21508e,0x1,_0x381114,0x0,!0x0],52:[0x1,0x1,_0x21508e,0x0,!0x0],38:[0x1,_0x21508e,0x0,0x1,!0x0],39:[0x1,_0x381114,0x0,_0x21508e,!0x0],40:[0x1,0x0,0x0,_0x381114,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x21508e,0x1,!0x0],42:[_0x21508e,0x0,_0x381114,0x1,!0x0],53:[_0x381114,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x7e2b2e,_0x197933,_0x2454d3,_0x3bad81){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x7e2b2e+_0x2454d3,'y':_0x197933+_0x3bad81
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

},'init':function(_0x451695,_0xa72fe4,_0x40317c){
this['parent'](_0x451695,_0xa72fe4);
this['setTileset'](_0x40317c);

},'setTileset':function(_0x202755){
this['tilesetName']=_0x202755 instanceof ig['Image']?_0x202755['path']:_0x202755;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x207980,_0x16b352){
this['scroll']['x']=_0x207980/this['distance'];
this['scroll']['y']=_0x16b352/this['distance'];

},'preRenderMapToChunks':function(){
var _0x718417=this['width']*this['tilesize']*ig['system']['scale'],_0x356de2=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x718417,_0x356de2),this['chunkSize']);
var _0x577612=Math['ceil'](_0x718417/this['chunkSize']),_0x471c74=Math['ceil'](_0x356de2/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x2537e0=0x0;
_0x2537e0<_0x471c74;
_0x2537e0++){
this['preRenderedChunks'][_0x2537e0]=[];
for(var _0x2f2cf0=0x0;
_0x2f2cf0<_0x577612;
_0x2f2cf0++)this['preRenderedChunks'][_0x2537e0][_0x2f2cf0]=this['preRenderChunk'](_0x2f2cf0,_0x2537e0,_0x2f2cf0==_0x577612-0x1?_0x718417-_0x2f2cf0*this['chunkSize']:this['chunkSize'],_0x2537e0==_0x471c74-0x1?_0x356de2-_0x2537e0*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x3616e0,_0x15f3bb,_0x5ee2f6,_0x3f8c7a){
var _0x5d9efd=_0x5ee2f6/this['tilesize']/ ig['system']['scale']+0x1,_0x13ff4e=_0x3f8c7a/this['tilesize']/ ig['system']['scale']+0x1,_0x3d7983=_0x3616e0*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x501958=_0x15f3bb*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x3616e0=Math['floor'](_0x3616e0*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x15f3bb=Math['floor'](_0x15f3bb*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x537738=ig['$new']('canvas');
_0x537738['width']=_0x5ee2f6;
_0x537738['height']=_0x3f8c7a;
_0x537738['retinaResolutionEnabled']=!0x1;
_0x3f8c7a=_0x537738['getContext']('2d');
ig['System']['scaleMode'](_0x537738,_0x3f8c7a);
_0x5ee2f6=ig['system']['context'];
ig['system']['context']=_0x3f8c7a;
for(_0x3f8c7a=0x0;
_0x3f8c7a<_0x5d9efd;
_0x3f8c7a++)for(var _0x50a3ca=0x0;
_0x50a3ca<_0x13ff4e;
_0x50a3ca++)if(_0x3f8c7a+_0x3616e0<this['width']&&_0x50a3ca+_0x15f3bb<this['height']){
var _0x16f385=this['data'][_0x50a3ca+_0x15f3bb][_0x3f8c7a+_0x3616e0];
_0x16f385&&this['tiles']['drawTile'](_0x3f8c7a*this['tilesize']-_0x3d7983,_0x50a3ca*this['tilesize']-_0x501958,_0x16f385-0x1,this['tilesize']);

}ig['system']['context']=_0x5ee2f6;
return _0x537738;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x3c9ba9=ig['system']['getDrawPos'](this['scroll']['x']),_0xb292a2=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x5d4b98=this['width']*this['tilesize']*ig['system']['scale'],_0x3c9ba9=(_0x3c9ba9%_0x5d4b98+_0x5d4b98)%_0x5d4b98,_0x5d4b98=this['height']*this['tilesize']*ig['system']['scale'],_0xb292a2=(_0xb292a2%_0x5d4b98+_0x5d4b98)%_0x5d4b98;
var _0x5d4b98=Math['max'](Math['floor'](_0x3c9ba9/this['chunkSize']),0x0),_0x812a92=Math['max'](Math['floor'](_0xb292a2/this['chunkSize']),0x0),_0x5f0a8c=Math['ceil']((_0x3c9ba9+ig['system']['realWidth'])/this['chunkSize']),_0x5d1d86=Math['ceil']((_0xb292a2+ig['system']['realHeight'])/this['chunkSize']),_0x5bd0b8=this['preRenderedChunks'][0x0]['length'],_0xb46c29=this['preRenderedChunks']['length'];
this['repeat']||(_0x5f0a8c=Math['min'](_0x5f0a8c,_0x5bd0b8),_0x5d1d86=Math['min'](_0x5d1d86,_0xb46c29));
for(var _0x235847=0x0;
_0x812a92<_0x5d1d86;
_0x812a92++){
for(var _0xc94a29=0x0,_0x17270b=_0x5d4b98;
_0x17270b<_0x5f0a8c;
_0x17270b++){
var _0x3d0cdf=this['preRenderedChunks'][_0x812a92%_0xb46c29][_0x17270b%_0x5bd0b8],_0xf6bec4=-_0x3c9ba9+_0x17270b*this['chunkSize']-_0xc94a29,_0x3f1f34=-_0xb292a2+_0x812a92*this['chunkSize']-_0x235847;
ig['system']['context']['drawImage'](_0x3d0cdf,_0xf6bec4,_0x3f1f34);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0xf6bec4,_0x3f1f34,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x3d0cdf['width']<this['chunkSize']&&_0xf6bec4+_0x3d0cdf['width']<ig['system']['realWidth']&&(_0xc94a29+=this['chunkSize']-_0x3d0cdf['width'],_0x5f0a8c++);

}this['repeat']&&_0x3d0cdf['height']<this['chunkSize']&&_0x3f1f34+_0x3d0cdf['height']<ig['system']['realHeight']&&(_0x235847+=this['chunkSize']-_0x3d0cdf['height'],_0x5d1d86++);

}
},'drawTiled':function(){
for(var _0x553280=0x0,_0x192480=null,_0x572646=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x40bc39=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x4f24e4=this['scroll']['x']%this['tilesize'],_0x2053c1=this['scroll']['y']%this['tilesize'],_0x5df887=-_0x4f24e4-this['tilesize'],_0x4f24e4=ig['system']['width']+this['tilesize']-_0x4f24e4,_0x29eb41=ig['system']['height']+this['tilesize']-_0x2053c1,_0x472d24=-0x1,_0x2053c1=-_0x2053c1-this['tilesize'];
_0x2053c1<_0x29eb41;
_0x472d24++,_0x2053c1+=this['tilesize']){
var _0x446552=_0x472d24+_0x40bc39;
if(_0x446552>=this['height']||0x0>_0x446552){
if(!this['repeat'])continue;
_0x446552=(_0x446552%this['height']+this['height'])%this['height'];

}for(var _0x50224f=-0x1,_0x51cb8e=_0x5df887;
_0x51cb8e<_0x4f24e4;
_0x50224f++,_0x51cb8e+=this['tilesize']){
_0x553280=_0x50224f+_0x572646;
if(_0x553280>=this['width']||0x0>_0x553280){
if(!this['repeat'])continue;
_0x553280=(_0x553280%this['width']+this['width'])%this['width'];

}if(_0x553280=this['data'][_0x446552][_0x553280])(_0x192480=this['anims'][_0x553280-0x1])?_0x192480['draw'](_0x51cb8e,_0x2053c1):this['tiles']['drawTile'](_0x51cb8e,_0x2053c1,_0x553280-0x1,this['tilesize']);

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

},'loadLevel':function(_0x1aed1f){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x217fce=0x0;
_0x217fce<_0x1aed1f['entities']['length'];
_0x217fce++){
var _0x4e1335=_0x1aed1f['entities'][_0x217fce];
this['spawnEntity'](_0x4e1335['type'],_0x4e1335['x'],_0x4e1335['y'],_0x4e1335['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x217fce=0x0;
_0x217fce<_0x1aed1f['layer']['length'];
_0x217fce++)if(_0x4e1335=_0x1aed1f['layer'][_0x217fce],'collision'==_0x4e1335['name'])this['collisionMap']=new ig['CollisionMap'](_0x4e1335['tilesize'],_0x4e1335['data']);
else{
var _0x4e9ebc=new ig['BackgroundMap'](_0x4e1335['tilesize'],_0x4e1335['data'],_0x4e1335['tilesetName']);
_0x4e9ebc['anims']=this['backgroundAnims'][_0x4e1335['tilesetName']]||{

};
_0x4e9ebc['repeat']=_0x4e1335['repeat'];
_0x4e9ebc['distance']=_0x4e1335['distance'];
_0x4e9ebc['foreground']=!!_0x4e1335['foreground'];
_0x4e9ebc['preRender']=!!_0x4e1335['preRender'];
_0x4e9ebc['name']=_0x4e1335['name'];
this['backgroundMaps']['push'](_0x4e9ebc);

}for(_0x217fce=0x0;
_0x217fce<this['entities']['length'];
_0x217fce++)this['entities'][_0x217fce]['ready']();

},'loadLevelDeferred':function(_0x240af3){
this['_levelToLoad']=_0x240af3;

},'getMapByName':function(_0x4448ad){
if('collision'==_0x4448ad)return this['collisionMap'];
for(var _0x402563=0x0;
_0x402563<this['backgroundMaps']['length'];
_0x402563++)if(this['backgroundMaps'][_0x402563]['name']==_0x4448ad)return this['backgroundMaps'][_0x402563];
return null;

},'getEntityByName':function(_0x187e21){
return this['namedEntities'][_0x187e21];

},'getEntitiesByType':function(_0x4e1f8e){
_0x4e1f8e='string'===typeof _0x4e1f8e?ig['global'][_0x4e1f8e]:_0x4e1f8e;
for(var _0x3deb82=[],_0x1e0206=0x0;
_0x1e0206<this['entities']['length'];
_0x1e0206++){
var _0x39c95e=this['entities'][_0x1e0206];
_0x39c95e instanceof _0x4e1f8e&&!_0x39c95e['_killed']&&_0x3deb82['push'](_0x39c95e);

}return _0x3deb82;

},'spawnEntity':function(_0x31aa57,_0x20a734,_0x10c944,_0x158571){
var _0xb16d52='string'===typeof _0x31aa57?ig['global'][_0x31aa57]:_0x31aa57;
if(!_0xb16d52)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x31aa57;
_0x31aa57=new _0xb16d52(_0x20a734,_0x10c944,_0x158571||{

});
this['entities']['push'](_0x31aa57);
_0x31aa57['name']&&(this['namedEntities'][_0x31aa57['name']]=_0x31aa57);
return _0x31aa57;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x43984f){
_0x43984f['name']&&delete this['namedEntities'][_0x43984f['name']];
_0x43984f['_killed']=!0x0;
_0x43984f['type']=ig['Entity']['TYPE']['NONE'];
_0x43984f['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x43984f['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x43984f);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x2227f8=0x0;
_0x2227f8<this['_deferredKill']['length'];
_0x2227f8++)this['_deferredKill'][_0x2227f8]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x2227f8]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0xc19192 in this['backgroundAnims']){
var _0x2227f8=this['backgroundAnims'][_0xc19192],_0x38f671;
for(_0x38f671 in _0x2227f8)_0x2227f8[_0x38f671]['update']();

}
},'updateEntities':function(){
for(var _0x5d19f9=0x0;
_0x5d19f9<this['entities']['length'];
_0x5d19f9++){
var _0x24d564=this['entities'][_0x5d19f9];
_0x24d564['_killed']||_0x24d564['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x55adce;
for(_0x55adce=0x0;
_0x55adce<this['backgroundMaps']['length'];
_0x55adce++){
var _0x450c8e=this['backgroundMaps'][_0x55adce];
if(_0x450c8e['foreground'])break;
_0x450c8e['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x450c8e['draw']();

}this['drawEntities']();
for(_0x55adce;
_0x55adce<this['backgroundMaps']['length'];
_0x55adce++)_0x450c8e=this['backgroundMaps'][_0x55adce],_0x450c8e['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x450c8e['draw']();

},'drawEntities':function(){
for(var _0x4346e9=0x0;
_0x4346e9<this['entities']['length'];
_0x4346e9++)this['entities'][_0x4346e9]['draw']();

},'checkEntities':function(){
for(var _0x35d2ab={

},_0x14f54c=0x0;
_0x14f54c<this['entities']['length'];
_0x14f54c++){
var _0x276446=this['entities'][_0x14f54c];
if(!(_0x276446['type']==ig['Entity']['TYPE']['NONE']&&_0x276446['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x276446['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0xc0579={

},_0x596cb5=Math['floor'](_0x276446['pos']['y']/this['cellSize']),_0x1646fc=Math['floor']((_0x276446['pos']['x']+_0x276446['size']['x'])/this['cellSize'])+0x1,_0x2cff48=Math['floor']((_0x276446['pos']['y']+_0x276446['size']['y'])/this['cellSize'])+0x1,_0x11f7a4=Math['floor'](_0x276446['pos']['x']/this['cellSize']);
_0x11f7a4<_0x1646fc;
_0x11f7a4++)for(var _0x587e30=_0x596cb5;
_0x587e30<_0x2cff48;
_0x587e30++)if(_0x35d2ab[_0x11f7a4])if(_0x35d2ab[_0x11f7a4][_0x587e30]){
for(var _0x44e6c9=_0x35d2ab[_0x11f7a4][_0x587e30],_0x258fee=0x0;
_0x258fee<_0x44e6c9['length'];
_0x258fee++)_0x276446['touches'](_0x44e6c9[_0x258fee])&&!_0xc0579[_0x44e6c9[_0x258fee]['id']]&&(_0xc0579[_0x44e6c9[_0x258fee]['id']]=!0x0,ig['Entity']['checkPair'](_0x276446,_0x44e6c9[_0x258fee]));
_0x44e6c9['push'](_0x276446);

}else _0x35d2ab[_0x11f7a4][_0x587e30]=[_0x276446];
else _0x35d2ab[_0x11f7a4]={

},_0x35d2ab[_0x11f7a4][_0x587e30]=[_0x276446];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x470a90,_0x12fdd3){
return _0x470a90['zIndex']-_0x12fdd3['zIndex'];

},'POS_X':function(_0x4a6ccc,_0x4339a6){
return _0x4a6ccc['pos']['x']+_0x4a6ccc['size']['x']-(_0x4339a6['pos']['x']+_0x4339a6['size']['x']);

},'POS_Y':function(_0x5c86fe,_0x503c37){
return _0x5c86fe['pos']['y']+_0x5c86fe['size']['y']-(_0x503c37['pos']['y']+_0x503c37['size']['y']);

}
};

});
ig['baked']=!0x0;
ig['module']('impact.debug.menu')['requires']('dom.ready','impact.system')['defines'](function(){
ig['System']['inject']({
'run':function(){
ig['debug']['beforeRun']();
this['parent']();
ig['debug']['afterRun']();

},'setGameNow':function(_0x55e1ff){
this['parent'](_0x55e1ff);
ig['debug']['ready']();

}
});
ig['Debug']=ig['Class']['extend']({
'options':{

},'panels':{

},'numbers':{

},'container':null,'panelMenu':null,'activePanel':null,'debugTime':0x0,'debugTickAvg':0.016,'debugRealTime':Date['now'](),'init':function(){
var _0x29e216=ig['$new']('link');
_0x29e216['rel']='stylesheet';
_0x29e216['type']='text/css';
_0x29e216['href']=ig['prefix']+'lib/impact/debug/debug.css';
ig['$']('body')[0x0]['appendChild'](_0x29e216);
this['container']=ig['$new']('div');
this['container']['className']='ig_debug';
ig['$']('body')[0x0]['appendChild'](this['container']);
this['panelMenu']=ig['$new']('div');
this['panelMenu']['innerHTML']='<div\x20class=\x22ig_debug_head\x22>Impact.Debug:</div>';
this['panelMenu']['className']='ig_debug_panel_menu';
this['container']['appendChild'](this['panelMenu']);
this['numberContainer']=ig['$new']('div');
this['numberContainer']['className']='ig_debug_stats';
this['panelMenu']['appendChild'](this['numberContainer']);
window['console']&&window['console']['log']&&window['console']['assert']&&(ig['log']=console['log']['bind']?console['log']['bind'](console):console['log'],ig['assert']=console['assert']['bind']?console['assert']['bind'](console):console['assert']);
ig['show']=this['showNumber']['bind'](this);

},'addNumber':function(_0xc37ba2){
var _0x59aa8a=ig['$new']('span');
this['numberContainer']['appendChild'](_0x59aa8a);
this['numberContainer']['appendChild'](document['createTextNode'](_0xc37ba2));
this['numbers'][_0xc37ba2]=_0x59aa8a;

},'showNumber':function(_0x51b31c,_0x3538c3,_0xe8d6e7){
this['numbers'][_0x51b31c]||this['addNumber'](_0x51b31c,_0xe8d6e7);
this['numbers'][_0x51b31c]['textContent']=_0x3538c3;

},'addPanel':function(_0x4bbb61){
var _0x25009f=new _0x4bbb61['type'](_0x4bbb61['name'],_0x4bbb61['label']);
if(_0x4bbb61['options'])for(var _0x125a8a=0x0;
_0x125a8a<_0x4bbb61['options']['length'];
_0x125a8a++){
var _0x4955b0=_0x4bbb61['options'][_0x125a8a];
_0x25009f['addOption'](new ig['DebugOption'](_0x4955b0['name'],_0x4955b0['object'],_0x4955b0['property']));

}this['panels'][_0x25009f['name']]=_0x25009f;
_0x25009f['container']['style']['display']='none';
this['container']['appendChild'](_0x25009f['container']);
_0x4bbb61=ig['$new']('div');
_0x4bbb61['className']='ig_debug_menu_item';
_0x4bbb61['textContent']=_0x25009f['label'];
_0x4bbb61['addEventListener']('click',function(){
this['togglePanel'](_0x25009f);

}['bind'](this),!0x1);
_0x25009f['menuItem']=_0x4bbb61;
_0x4955b0=!0x1;
for(_0x125a8a=0x1;
_0x125a8a<this['panelMenu']['childNodes']['length'];
_0x125a8a++){
var _0x4e0e35=this['panelMenu']['childNodes'][_0x125a8a];
if(_0x4e0e35['textContent']>_0x25009f['label']){
this['panelMenu']['insertBefore'](_0x4bbb61,_0x4e0e35);
_0x4955b0=!0x0;
break;

}
}_0x4955b0||this['panelMenu']['appendChild'](_0x4bbb61);

},'showPanel':function(_0x32dcf5){
this['togglePanel'](this['panels'][_0x32dcf5]);

},'togglePanel':function(_0x227b66){
_0x227b66!=this['activePanel']&&this['activePanel']&&(this['activePanel']['toggle'](!0x1),this['activePanel']['menuItem']['className']='ig_debug_menu_item',this['activePanel']=null);
var _0x517f60='block'!=_0x227b66['container']['style']['display'];
_0x227b66['toggle'](_0x517f60);
_0x227b66['menuItem']['className']='ig_debug_menu_item'+(_0x517f60?'\x20active':'');
_0x517f60&&(this['activePanel']=_0x227b66);

},'ready':function(){
for(var _0x228751 in this['panels'])this['panels'][_0x228751]['ready']();

},'beforeRun':function(){
var _0x108140=Date['now']();
this['debugTickAvg']=0.8*this['debugTickAvg']+0.2*(_0x108140-this['debugRealTime']);
this['debugRealTime']=_0x108140;
this['activePanel']&&this['activePanel']['beforeRun']();

},'afterRun':function(){
var _0x3c5b12=Date['now']()-this['debugRealTime'];
this['debugTime']=0.8*this['debugTime']+0.2*_0x3c5b12;
this['activePanel']&&this['activePanel']['afterRun']();
this['showNumber']('ms',this['debugTime']['toFixed'](0x2));
this['showNumber']('fps',Math['round'](0x3e8/this['debugTickAvg']));
this['showNumber']('draws',ig['Image']['drawCount']);
ig['game']&&ig['game']['entities']&&this['showNumber']('entities',ig['game']['entities']['length']);
ig['Image']['drawCount']=0x0;

}
});
ig['DebugPanel']=ig['Class']['extend']({
'active':!0x1,'container':null,'options':[],'panels':[],'label':'','name':'','init':function(_0x3acc34,_0x32a1f9){
this['name']=_0x3acc34;
this['label']=_0x32a1f9;
this['container']=ig['$new']('div');
this['container']['className']='ig_debug_panel\x20'+this['name'];

},'toggle':function(_0x35ed39){
this['active']=_0x35ed39;
this['container']['style']['display']=_0x35ed39?'block':'none';

},'addPanel':function(_0xb116c0){
this['panels']['push'](_0xb116c0);
this['container']['appendChild'](_0xb116c0['container']);

},'addOption':function(_0x2fd3d0){
this['options']['push'](_0x2fd3d0);
this['container']['appendChild'](_0x2fd3d0['container']);

},'ready':function(){

},'beforeRun':function(){

},'afterRun':function(){

}
});
ig['DebugOption']=ig['Class']['extend']({
'name':'','labelName':'','className':'ig_debug_option','label':null,'mark':null,'container':null,'active':!0x1,'colors':{
'enabled':'#fff','disabled':'#444'
},'init':function(_0xc23231,_0x4df5e5,_0x43f0ef){
this['name']=_0xc23231;
this['object']=_0x4df5e5;
this['property']=_0x43f0ef;
this['active']=this['object'][this['property']];
this['container']=ig['$new']('div');
this['container']['className']='ig_debug_option';
this['label']=ig['$new']('span');
this['label']['className']='ig_debug_label';
this['label']['textContent']=this['name'];
this['mark']=ig['$new']('span');
this['mark']['className']='ig_debug_label_mark';
this['container']['appendChild'](this['mark']);
this['container']['appendChild'](this['label']);
this['container']['addEventListener']('click',this['click']['bind'](this),!0x1);
this['setLabel']();

},'setLabel':function(){
this['mark']['style']['backgroundColor']=this['active']?this['colors']['enabled']:this['colors']['disabled'];

},'click':function(_0x268b98){
this['active']=!this['active'];
this['object'][this['property']]=this['active'];
this['setLabel']();
_0x268b98['stopPropagation']();
_0x268b98['preventDefault']();
return!0x1;

}
});
ig['debug']=new ig['Debug']();

});
ig['baked']=!0x0;
ig['module']('impact.debug.entities-panel')['requires']('impact.debug.menu','impact.entity')['defines'](function(){
ig['Entity']['inject']({
'colors':{
'names':'#fff','velocities':'#0f0','boxes':'#f00'
},'draw':function(){
this['parent']();
ig['Entity']['_debugShowBoxes']&&(ig['system']['context']['strokeStyle']=this['colors']['boxes'],ig['system']['context']['lineWidth']=0x1,ig['system']['context']['strokeRect'](ig['system']['getDrawPos'](this['pos']['x']['round']()-ig['game']['screen']['x'])-0.5,ig['system']['getDrawPos'](this['pos']['y']['round']()-ig['game']['screen']['y'])-0.5,this['size']['x']*ig['system']['scale'],this['size']['y']*ig['system']['scale']));
if(ig['Entity']['_debugShowVelocities']){
var _0x57bf57=this['pos']['x']+this['size']['x']/0x2,_0x39e078=this['pos']['y']+this['size']['y']/0x2;
this['_debugDrawLine'](this['colors']['velocities'],_0x57bf57,_0x39e078,_0x57bf57+this['vel']['x'],_0x39e078+this['vel']['y']);

}if(ig['Entity']['_debugShowNames']&&(this['name']&&(ig['system']['context']['fillStyle']=this['colors']['names'],ig['system']['context']['fillText'](this['name'],ig['system']['getDrawPos'](this['pos']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']-ig['game']['screen']['y']))),'object'==typeof this['target']))for(var _0xc04c27 in this['target'])(_0x57bf57=ig['game']['getEntityByName'](this['target'][_0xc04c27]))&&this['_debugDrawLine'](this['colors']['names'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2,_0x57bf57['pos']['x']+_0x57bf57['size']['x']/0x2,_0x57bf57['pos']['y']+_0x57bf57['size']['y']/0x2);

},'_debugDrawLine':function(_0x26ce8f,_0xe8d57,_0x5d583a,_0x3ec03c,_0x170f8e){
ig['system']['context']['strokeStyle']=_0x26ce8f;
ig['system']['context']['lineWidth']=0x1;
ig['system']['context']['beginPath']();
ig['system']['context']['moveTo'](ig['system']['getDrawPos'](_0xe8d57-ig['game']['screen']['x']),ig['system']['getDrawPos'](_0x5d583a-ig['game']['screen']['y']));
ig['system']['context']['lineTo'](ig['system']['getDrawPos'](_0x3ec03c-ig['game']['screen']['x']),ig['system']['getDrawPos'](_0x170f8e-ig['game']['screen']['y']));
ig['system']['context']['stroke']();
ig['system']['context']['closePath']();

}
});
ig['Entity']['_debugEnableChecks']=!0x0;
ig['Entity']['_debugShowBoxes']=!0x1;
ig['Entity']['_debugShowVelocities']=!0x1;
ig['Entity']['_debugShowNames']=!0x1;
ig['Entity']['oldCheckPair']=ig['Entity']['checkPair'];
ig['Entity']['checkPair']=function(_0x3389fa,_0x30c15){
ig['Entity']['_debugEnableChecks']&&ig['Entity']['oldCheckPair'](_0x3389fa,_0x30c15);

};
ig['debug']['addPanel']({
'type':ig['DebugPanel'],'name':'entities','label':'Entities','options':[{
'name':'Checks\x20&\x20Collisions','object':ig['Entity'],'property':'_debugEnableChecks'
},{
'name':'Show\x20Collision\x20Boxes','object':ig['Entity'],'property':'_debugShowBoxes'
},{
'name':'Show\x20Velocities','object':ig['Entity'],'property':'_debugShowVelocities'
},{
'name':'Show\x20Names\x20&\x20Targets','object':ig['Entity'],'property':'_debugShowNames'
}]
});

});
ig['baked']=!0x0;
ig['module']('impact.debug.maps-panel')['requires']('impact.debug.menu','impact.game','impact.background-map')['defines'](function(){
ig['Game']['inject']({
'loadLevel':function(_0x526d71){
this['parent'](_0x526d71);
ig['debug']['panels']['maps']['load'](this);

}
});
ig['DebugMapsPanel']=ig['DebugPanel']['extend']({
'maps':[],'mapScreens':[],'init':function(_0x45b902,_0x2bbb54){
this['parent'](_0x45b902,_0x2bbb54);
this['load']();

},'load':function(_0x3a1ff6){
this['options']=[];
this['panels']=[];
if(!_0x3a1ff6||!_0x3a1ff6['backgroundMaps']['length'])this['container']['innerHTML']='<em>No\x20Maps\x20Loaded</em>';
else{
this['maps']=_0x3a1ff6['backgroundMaps'];
this['mapScreens']=[];
this['container']['innerHTML']='';
for(_0x3a1ff6=0x0;
_0x3a1ff6<this['maps']['length'];
_0x3a1ff6++){
var _0x60f90a=this['maps'][_0x3a1ff6],_0x25c782=new ig['DebugPanel'](_0x3a1ff6,'Layer\x20'+_0x3a1ff6),_0x5732d0=new ig['$new']('strong');
_0x5732d0['textContent']=_0x3a1ff6+':\x20'+_0x60f90a['tiles']['path'];
_0x25c782['container']['appendChild'](_0x5732d0);
_0x25c782['addOption'](new ig['DebugOption']('Enabled',_0x60f90a,'enabled'));
_0x25c782['addOption'](new ig['DebugOption']('Pre\x20Rendered',_0x60f90a,'preRender'));
_0x25c782['addOption'](new ig['DebugOption']('Show\x20Chunks',_0x60f90a,'debugChunks'));
this['generateMiniMap'](_0x25c782,_0x60f90a,_0x3a1ff6);
this['addPanel'](_0x25c782);

}
}
},'generateMiniMap':function(_0x5919bb,_0x585aaa,_0x39aba7){
var _0x415603=ig['system']['scale'],_0x23434f=ig['$new']('canvas'),_0x45736c=_0x23434f['getContext']('2d'),_0x3676fe=_0x585aaa['tiles']['width']*_0x415603,_0x4969e2=_0x585aaa['tiles']['height']*_0x415603,_0x16e7a2=_0x3676fe/_0x585aaa['tilesize'],_0x45ff98=_0x4969e2/_0x585aaa['tilesize'];
_0x23434f['width']=_0x16e7a2;
_0x23434f['height']=_0x45ff98;
_0x45736c['drawImage'](_0x585aaa['tiles']['data'],0x0,0x0,_0x3676fe,_0x4969e2,0x0,0x0,_0x16e7a2,_0x45ff98);
_0x45736c=ig['$new']('canvas');
_0x45736c['width']=_0x585aaa['width']*_0x415603;
_0x45736c['height']=_0x585aaa['height']*_0x415603;
_0x45ff98=_0x45736c['getContext']('2d');
ig['game']['clearColor']&&(_0x45ff98['fillStyle']=ig['game']['clearColor'],_0x45ff98['fillRect'](0x0,0x0,_0x3676fe,_0x4969e2));
for(_0x4969e2=_0x3676fe=0x0;
_0x4969e2<_0x585aaa['width'];
_0x4969e2++)for(var _0x162fde=0x0;
_0x162fde<_0x585aaa['height'];
_0x162fde++)(_0x3676fe=_0x585aaa['data'][_0x162fde][_0x4969e2])&&_0x45ff98['drawImage'](_0x23434f,Math['floor']((_0x3676fe-0x1)*_0x415603%_0x16e7a2),Math['floor']((_0x3676fe-0x1)*_0x415603/_0x16e7a2)*_0x415603,_0x415603,_0x415603,_0x4969e2*_0x415603,_0x162fde*_0x415603,_0x415603,_0x415603);
_0x23434f=ig['$new']('div');
_0x23434f['className']='ig_debug_map_container';
_0x23434f['style']['width']=_0x585aaa['width']*_0x415603+'px';
_0x23434f['style']['height']=_0x585aaa['height']*_0x415603+'px';
_0x16e7a2=ig['$new']('div');
_0x16e7a2['className']='ig_debug_map_screen';
_0x16e7a2['style']['width']=ig['system']['width']/_0x585aaa['tilesize']*_0x415603-0x2+'px';
_0x16e7a2['style']['height']=ig['system']['height']/_0x585aaa['tilesize']*_0x415603-0x2+'px';
this['mapScreens'][_0x39aba7]=_0x16e7a2;
_0x23434f['appendChild'](_0x45736c);
_0x23434f['appendChild'](_0x16e7a2);
_0x5919bb['container']['appendChild'](_0x23434f);

},'afterRun':function(){
for(var _0x3ce94d=ig['system']['scale'],_0x5bc7aa=0x0;
_0x5bc7aa<this['maps']['length'];
_0x5bc7aa++){
var _0x13bdeb=this['maps'][_0x5bc7aa],_0x5bb862=this['mapScreens'][_0x5bc7aa];
if(_0x13bdeb&&_0x5bb862){
var _0x27df17=_0x13bdeb['scroll']['x']/_0x13bdeb['tilesize'],_0x439414=_0x13bdeb['scroll']['y']/_0x13bdeb['tilesize'];
_0x13bdeb['repeat']&&(_0x27df17%=_0x13bdeb['width'],_0x439414%=_0x13bdeb['height']);
_0x5bb862['style']['left']=_0x27df17*_0x3ce94d+'px';
_0x5bb862['style']['top']=_0x439414*_0x3ce94d+'px';

}
}
}
});
ig['debug']['addPanel']({
'type':ig['DebugMapsPanel'],'name':'maps','label':'Background\x20Maps'
});

});
ig['baked']=!0x0;
ig['module']('impact.debug.graph-panel')['requires']('impact.debug.menu','impact.system','impact.game','impact.image')['defines'](function(){
ig['Game']['inject']({
'draw':function(){
ig['graph']['beginClock']('draw');
this['parent']();
ig['graph']['endClock']('draw');

},'update':function(){
ig['graph']['beginClock']('update');
this['parent']();
ig['graph']['endClock']('update');

},'checkEntities':function(){
ig['graph']['beginClock']('checks');
this['parent']();
ig['graph']['endClock']('checks');

}
});
ig['DebugGraphPanel']=ig['DebugPanel']['extend']({
'clocks':{

},'marks':[],'textY':0x0,'height':0x80,'ms':0x40,'timeBeforeRun':0x0,'init':function(_0x5c185f,_0x104ad6){
this['parent'](_0x5c185f,_0x104ad6);
this['mark16ms']=(this['height']-0x10*(this['height']/this['ms']))['round']();
this['mark33ms']=(this['height']-0x21*(this['height']/this['ms']))['round']();
this['msHeight']=this['height']/this['ms'];
this['graph']=ig['$new']('canvas');
this['graph']['width']=window['innerWidth'];
this['graph']['height']=this['height'];
this['container']['appendChild'](this['graph']);
this['ctx']=this['graph']['getContext']('2d');
this['ctx']['fillStyle']='#444';
this['ctx']['fillRect'](0x0,this['mark16ms'],this['graph']['width'],0x1);
this['ctx']['fillRect'](0x0,this['mark33ms'],this['graph']['width'],0x1);
this['addGraphMark']('16ms',this['mark16ms']);
this['addGraphMark']('33ms',this['mark33ms']);
this['addClock']('draw','Draw','#13baff');
this['addClock']('update','Entity\x20Update','#bb0fff');
this['addClock']('checks','Entity\x20Checks\x20&\x20Collisions','#a2e908');
this['addClock']('lag','System\x20Lag','#f26900');
ig['mark']=this['mark']['bind'](this);
ig['graph']=this;

},'addGraphMark':function(_0x5a425d,_0x19138a){
var _0x4e8803=ig['$new']('span');
_0x4e8803['className']='ig_debug_graph_mark';
_0x4e8803['textContent']=_0x5a425d;
_0x4e8803['style']['top']=_0x19138a['round']()+'px';
this['container']['appendChild'](_0x4e8803);

},'addClock':function(_0x21f98e,_0x1e9b2c,_0x5776ad){
var _0x3cce67=ig['$new']('span');
_0x3cce67['className']='ig_debug_legend_color';
_0x3cce67['style']['backgroundColor']=_0x5776ad;
var _0x3674a3=ig['$new']('span');
_0x3674a3['className']='ig_debug_legend_number';
_0x3674a3['appendChild'](document['createTextNode']('0'));
var _0x4195be=ig['$new']('span');
_0x4195be['className']='ig_debug_legend';
_0x4195be['appendChild'](_0x3cce67);
_0x4195be['appendChild'](document['createTextNode'](_0x1e9b2c+'\x20('));
_0x4195be['appendChild'](_0x3674a3);
_0x4195be['appendChild'](document['createTextNode']('ms)'));
this['container']['appendChild'](_0x4195be);
this['clocks'][_0x21f98e]={
'description':_0x1e9b2c,'color':_0x5776ad,'current':0x0,'start':Date['now'](),'avg':0x0,'html':_0x3674a3
};

},'beginClock':function(_0x33959f,_0x35cb3f){
this['clocks'][_0x33959f]['start']=Date['now']()+(_0x35cb3f||0x0);

},'endClock':function(_0x3943d5){
_0x3943d5=this['clocks'][_0x3943d5];
_0x3943d5['current']=Math['round'](Date['now']()-_0x3943d5['start']);
_0x3943d5['avg']=0.8*_0x3943d5['avg']+0.2*_0x3943d5['current'];

},'mark':function(_0x4af0fd,_0x445dc5){
this['active']&&this['marks']['push']({
'msg':_0x4af0fd,'color':_0x445dc5||'#fff'
});

},'beforeRun':function(){
this['endClock']('lag');
this['timeBeforeRun']=Date['now']();

},'afterRun':function(){
var _0x38edb3=Date['now']()-this['timeBeforeRun'];
this['beginClock']('lag',Math['max'](0x3e8/ ig['system']['fps']-_0x38edb3,0x0));
var _0x38edb3=this['graph']['width']-0x1,_0xcbfcc7=this['height'];
this['ctx']['drawImage'](this['graph'],-0x1,0x0);
this['ctx']['fillStyle']='#000';
this['ctx']['fillRect'](_0x38edb3,0x0,0x1,this['height']);
this['ctx']['fillStyle']='#444';
this['ctx']['fillRect'](_0x38edb3,this['mark16ms'],0x1,0x1);
this['ctx']['fillStyle']='#444';
this['ctx']['fillRect'](_0x38edb3,this['mark33ms'],0x1,0x1);
for(var _0x532485 in this['clocks']){
var _0xed40a4=this['clocks'][_0x532485];
_0xed40a4['html']['textContent']=_0xed40a4['avg']['toFixed'](0x2);
if(_0xed40a4['color']&&0x0<_0xed40a4['current']){
this['ctx']['fillStyle']=_0xed40a4['color'];
var _0x3674ce=_0xed40a4['current']*this['msHeight'],_0xcbfcc7=_0xcbfcc7-_0x3674ce;
this['ctx']['fillRect'](_0x38edb3,_0xcbfcc7,0x1,_0x3674ce);
_0xed40a4['current']=0x0;

}
}this['ctx']['textAlign']='right';
this['ctx']['textBaseline']='top';
this['ctx']['globalAlpha']=0.5;
for(_0x532485=0x0;
_0x532485<this['marks']['length'];
_0x532485++)_0xcbfcc7=this['marks'][_0x532485],this['ctx']['fillStyle']=_0xcbfcc7['color'],this['ctx']['fillRect'](_0x38edb3,0x0,0x1,this['height']),_0xcbfcc7['msg']&&(this['ctx']['fillText'](_0xcbfcc7['msg'],_0x38edb3-0x1,this['textY']),this['textY']=(this['textY']+0x8)%0x20);
this['ctx']['globalAlpha']=0x1;
this['marks']=[];

}
});
ig['debug']['addPanel']({
'type':ig['DebugGraphPanel'],'name':'graph','label':'Performance'
});

});
ig['baked']=!0x0;
ig['module']('impact.debug.debug')['requires']('impact.debug.entities-panel','impact.debug.maps-panel','impact.debug.graph-panel')['defines'](function(){

});
ig['baked']=!0x0;
ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x2ac7e4,_0xa13fb1){
_0xa13fb1['imageSmoothingEnabled']=_0xa13fb1['msImageSmoothingEnabled']=_0xa13fb1['mozImageSmoothingEnabled']=_0xa13fb1['oImageSmoothingEnabled']=!0x1;
_0x2ac7e4['style']['imageRendering']='-moz-crisp-edges';
_0x2ac7e4['style']['imageRendering']='-o-crisp-edges';
_0x2ac7e4['style']['imageRendering']='-webkit-optimize-contrast';
_0x2ac7e4['style']['imageRendering']='crisp-edges';
_0x2ac7e4['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x24d2dd,_0x326b88){
_0x326b88['imageSmoothingEnabled']=_0x326b88['msImageSmoothingEnabled']=_0x326b88['mozImageSmoothingEnabled']=_0x326b88['oImageSmoothingEnabled']=!0x0;
_0x24d2dd['style']['imageRendering']='';
_0x24d2dd['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x358f0a=!0x1;
try{
_0x358f0a=window['self']!==window['top'],!0x1===_0x358f0a&&(_0x358f0a=0x0<window['frames']['length']);

}catch(_0x97913a){
_0x358f0a=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x14cfc1){
var _0x33d442=_0x14cfc1['target']['tagName'];
if(!('INPUT'==_0x33d442||'TEXTAREA'==_0x33d442))if(_0x33d442='keydown'==_0x14cfc1['type']?_0x14cfc1['keyCode']:0x2==_0x14cfc1['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x358f0a&&0x0>_0x33d442&&window['focus'](),('touchstart'==_0x14cfc1['type']||'mousedown'==_0x14cfc1['type'])&&this['mousemove'](_0x14cfc1),_0x33d442=this['bindings'][_0x33d442])this['actions'][_0x33d442]=!0x0,this['locks'][_0x33d442]||(this['presses'][_0x33d442]=!0x0,this['locks'][_0x33d442]=!0x0),_0x14cfc1['stopPropagation'](),_0x14cfc1['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x5b0b5e){
var _0x2f7a38=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x10ad9c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x10ad9c=ig['system']['canvas']['getBoundingClientRect']());
_0x5b0b5e=_0x5b0b5e['touches']?_0x5b0b5e['touches'][0x0]:_0x5b0b5e;
this['mouse']['x']=(_0x5b0b5e['clientX']-_0x10ad9c['left'])/_0x2f7a38;
this['mouse']['y']=(_0x5b0b5e['clientY']-_0x10ad9c['top'])/_0x2f7a38;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x42e65c){

}
},'keyup':function(_0x28b861){
var _0x238625=_0x28b861['target']['tagName'];
if(!('INPUT'==_0x238625||'TEXTAREA'==_0x238625))if(_0x238625=this['bindings']['keyup'==_0x28b861['type']?_0x28b861['keyCode']:0x2==_0x28b861['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x238625]=!0x0;
_0x28b861['stopPropagation']();
_0x28b861['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3b5b33){

}
}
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

},'addEvent':function(_0x403651,_0x509624,_0x56cd01,_0x3c24ae){
if(this['JQUERYAVAILABLE'])_0x403651['on'](_0x509624,_0x56cd01);
else _0x403651['addEventListener'](_0x509624,_0x56cd01,_0x3c24ae);

},'create':function(_0x46e17b){
return this['JQUERYAVAILABLE']?$('<'+_0x46e17b+'>'):ig['$new'](_0x46e17b);

},'getElementByClass':function(_0x3d3fca){
return this['JQUERYAVAILABLE']?$('.'+_0x3d3fca):document['getElementsByClassName'](_0x3d3fca);

},'getElementById':function(_0x3622a0){
return this['JQUERYAVAILABLE']?0x0<$(_0x3622a0)['length']?$(_0x3622a0):null:ig['$'](_0x3622a0);

},'appendChild':function(_0x46e083,_0x82fd0){
this['JQUERYAVAILABLE']?_0x46e083['append'](_0x82fd0):_0x46e083['appendChild'](_0x82fd0);

},'appendToBody':function(_0x495707){
this['JQUERYAVAILABLE']?$('body')['append'](_0x495707):document['body']['appendChild'](_0x495707);

},'resize':function(_0x5575ac,_0x12cec1,_0x1c1536){
if(this['JQUERYAVAILABLE'])_0x5575ac['width'](_0x12cec1['toFixed'](0x2)),_0x5575ac['height'](_0x1c1536['toFixed'](0x2));
else{
var _0x5b5760=_0x5575ac['style']['visibility'];
_0x12cec1='width:'+_0x12cec1['toFixed'](0x2)+'px;
\x20height:'+_0x1c1536['toFixed'](0x2)+'px;
';
this['attr'](_0x5575ac,'style',_0x12cec1);
_0x5575ac['style']['visibility']=_0x5b5760;

}
},'resizeOffsetLeft':function(_0xe8d0ab,_0x36daab,_0x26eac6,_0x423f73){
if(this['JQUERYAVAILABLE'])_0xe8d0ab['width'](_0x36daab['toFixed'](0x2)),_0xe8d0ab['height'](_0x26eac6['toFixed'](0x2)),_0xe8d0ab['css']('left',_0x423f73);
else{
var _0x4a6ffa=_0xe8d0ab['style']['visibility'];
_0x36daab='width:'+_0x36daab['toFixed'](0x2)+'px;
\x20height:'+_0x26eac6['toFixed'](0x2)+'px;
\x20left:\x20'+_0x423f73['toFixed'](0x2)+'px;
';
this['attr'](_0xe8d0ab,'style',_0x36daab);
_0xe8d0ab['style']['visibility']=_0x4a6ffa;

}
},'resizeOffset':function(_0x2efc25,_0x13452c,_0x102850,_0x1cd546,_0x5c0510){
if(this['JQUERYAVAILABLE'])_0x2efc25['width'](_0x13452c['toFixed'](0x2)),_0x2efc25['height'](_0x102850['toFixed'](0x2)),_0x2efc25['css']('left',_0x1cd546),_0x2efc25['css']('top',_0x5c0510);
else{
var _0x49b21a=_0x2efc25['style']['visibility'];
_0x13452c='width:'+_0x13452c['toFixed'](0x2)+'px;
\x20height:'+_0x102850['toFixed'](0x2)+'px;
\x20left:\x20'+_0x1cd546['toFixed'](0x2)+'px;
\x20top:\x20'+_0x5c0510['toFixed'](0x2)+'px;
';
this['attr'](_0x2efc25,'style',_0x13452c);
_0x2efc25['style']['visibility']=_0x49b21a;

}
},'css':function(_0x21f6ff,_0x586802){
if(this['JQUERYAVAILABLE'])_0x21f6ff['css'](_0x586802);
else{
var _0x5f048d='',_0x5f5db4;
for(_0x5f5db4 in _0x586802)_0x5f048d+=_0x5f5db4+':'+_0x586802[_0x5f5db4]+';
';
this['attr'](_0x21f6ff,'style',_0x5f048d);

}
},'getOffsets':function(_0x4d6064){
return this['JQUERYAVAILABLE']?(_0x4d6064=_0x4d6064['offset'](),{
'left':_0x4d6064['left'],'top':_0x4d6064['top']
}):{
'left':_0x4d6064['offsetLeft'],'top':_0x4d6064['offsetTop']
};

},'attr':function(_0x39e57d,_0x18c489,_0x56293e){
if('undefined'===typeof _0x56293e)return this['JQUERYAVAILABLE']?_0x39e57d['attr'](_0x18c489):_0x39e57d['getAttribute'](_0x18c489);
this['JQUERYAVAILABLE']?_0x39e57d['attr'](_0x18c489,_0x56293e):_0x39e57d['setAttribute'](_0x18c489,_0x56293e);

},'show':function(_0x1fef40){
_0x1fef40&&'undefined'!==typeof _0x1fef40&&(this['JQUERYAVAILABLE']?(_0x1fef40['show'](),_0x1fef40['css']('visibility','visible')):_0x1fef40&&(_0x1fef40['style']?_0x1fef40['style']['visibility']='visible':_0x1fef40[0x0]&&(_0x1fef40[0x0]['style']['visibility']='visible')));

},'hide':function(_0x593de6){
_0x593de6&&'undefined'!==typeof _0x593de6&&(this['JQUERYAVAILABLE']?(_0x593de6['hide'](),_0x593de6['css']('visibility','hidden')):_0x593de6&&(_0x593de6['style']?_0x593de6['style']['visibility']='hidden':_0x593de6[0x0]&&(_0x593de6[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x233ef9){
for(var _0x35d460=window['location']['search']['substring'](0x1)['split']('&'),_0x144431=0x0;
_0x144431<_0x35d460['length'];
_0x144431++){
var _0x24da11=_0x35d460[_0x144431]['split']('=');
if(decodeURIComponent(_0x24da11[0x0])==_0x233ef9)return decodeURIComponent(_0x24da11[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x5b926a=this['getQueryVariable']('device');
if(_0x5b926a)switch(_0x5b926a){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x1b6412=this['getQueryVariable']('force-rotate');
if(_0x1b6412)switch(_0x1b6412){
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
Vector2=function(_0x5f0fa6,_0x868067){
this['x']=_0x5f0fa6||0x0;
this['y']=_0x868067||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x2eb474){
typeof _0x2eb474===this['valType']&&(this['y']=_0x2eb474);
return this['y'];

},'col':function(_0x2e641c){
typeof _0x2e641c===this['valType']&&(this['x']=_0x2e641c);
return this['x'];

},'add':function(_0x5919d){
_0x5919d instanceof Vector2?(this['x']+=_0x5919d['x'],this['y']+=_0x5919d['y']):(this['x']+=_0x5919d,this['y']+=_0x5919d);
return this;

},'sub':function(_0x34fe96){
_0x34fe96 instanceof Vector2?(this['x']-=_0x34fe96['x'],this['y']-=_0x34fe96['y']):(this['x']-=_0x34fe96,this['y']-=_0x34fe96);
return this;

},'mul':function(_0x1d6591){
_0x1d6591 instanceof Vector2?(this['x']*=_0x1d6591['x'],this['y']*=_0x1d6591['y']):(this['x']*=_0x1d6591,this['y']*=_0x1d6591);
return this;

},'div':function(_0x4291f8){
_0x4291f8 instanceof Vector2?(0x0!=_0x4291f8['x']&&(this['x']/=_0x4291f8['x']),0x0!=_0x4291f8['y']&&(this['y']/=_0x4291f8['y'])):0x0!=_0x4291f8&&(this['x']/=_0x4291f8,this['y']/=_0x4291f8);
return this;

},'equals':function(_0x13bdf7){
return this['x']==_0x13bdf7['x']&&this['y']==_0x13bdf7['y'];

},'dot':function(_0x263700){
return this['x']*_0x263700['x']+this['y']*_0x263700['y'];

},'cross':function(_0x1d3a47){
return this['x']*_0x1d3a47['y']-this['y']*_0x1d3a47['x'];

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

},'angleTo':function(_0x13a085){
return Math['acos'](this['dot'](_0x13a085)/(this['length']()*_0x13a085['length']()));

},'toArray':function(_0x39c544){
return[this['x'],this['y']]['slice'](0x0,_0x39c544||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x3c4197,_0xb83b13){
this['x']=_0x3c4197;
this['y']=_0xb83b13;
return this;

},'unit':function(){
var _0x3c6ead=this['length']();
if(0x0<_0x3c6ead)return new Vector2(this['x']/_0x3c6ead,this['y']/_0x3c6ead);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x5d25e8=this['x'];
this['x']=-this['y'];
this['y']=_0x5d25e8;
return this;

},'turnLeft':function(){
var _0x3b05f5=this['x'];
this['x']=this['y'];
this['y']=-_0x3b05f5;
return this;

},'rotate':function(_0x5530c9){
var _0x5a4433=this['clone']();
this['x']=_0x5a4433['x']*Math['cos'](_0x5530c9)-_0x5a4433['y']*Math['sin'](_0x5530c9);
this['y']=_0x5a4433['x']*Math['sin'](_0x5530c9)+_0x5a4433['y']*Math['cos'](_0x5530c9);
return this;

}
};
Vector2['negative']=function(_0x2899dd){
return new Vector2(-_0x2899dd['x'],-_0x2899dd['y']);

};
Vector2['add']=function(_0x161781,_0x2d3801){
return _0x2d3801 instanceof Vector2?new Vector2(_0x161781['x']+_0x2d3801['x'],_0x161781['y']+_0x2d3801['y']):new Vector2(_0x161781['x']+v,_0x161781['y']+v);

};
Vector2['subtract']=function(_0x214276,_0x9f160){
return _0x9f160 instanceof Vector2?new Vector2(_0x214276['x']-_0x9f160['x'],_0x214276['y']-_0x9f160['y']):new Vector2(_0x214276['x']-v,_0x214276['y']-v);

};
Vector2['multiply']=function(_0x5b32d4,_0x1392e9){
return _0x1392e9 instanceof Vector2?new Vector2(_0x5b32d4['x']*_0x1392e9['x'],_0x5b32d4['y']*_0x1392e9['y']):new Vector2(_0x5b32d4['x']*v,_0x5b32d4['y']*v);

};
Vector2['divide']=function(_0x487f68,_0x25003c){
return _0x25003c instanceof Vector2?new Vector2(_0x487f68['x']/_0x25003c['x'],_0x487f68['y']/_0x25003c['y']):new Vector2(_0x487f68['x']/v,_0x487f68['y']/v);

};
Vector2['equals']=function(_0x565ada,_0x214d50){
return _0x565ada['x']==_0x214d50['x']&&_0x565ada['y']==_0x214d50['y'];

};
Vector2['dot']=function(_0x438fce,_0x5c1664){
return _0x438fce['x']*_0x5c1664['x']+_0x438fce['y']*_0x5c1664['y'];

};
Vector2['cross']=function(_0x2db65e,_0x3a657b){
return _0x2db65e['x']*_0x3a657b['y']-_0x2db65e['y']*_0x3a657b['x'];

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
},'init':function(_0x276c85){
this['domHandler']=_0x276c85;
if('undefined'===typeof _0x276c85)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();
_0x276c85=this['domHandler']['getElementById']('#preloadText');
this['domHandler']['hide'](_0x276c85);

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x5f4355=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x5f4355['x'],this['mobile']['actualSize']['y']/_0x5f4355['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x40beab=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x40beab>this['maxScalingOnMobile']&&(_0x40beab=this['maxScalingOnMobile']),_0x40beab<this['maxScalingOnMobile']&&(_0x40beab=this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x5f4355['x']*_0x40beab;
this['mobile']['actualSize']['y']=_0x5f4355['y']*_0x40beab;
this['scaleRatioMultiplier']['x']=_0x40beab;
this['scaleRatioMultiplier']['y']=_0x40beab;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x5f4355=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x5f4355['x'],this['desktop']['actualSize']['y']/_0x5f4355['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x40beab=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x40beab>this['maxScalingOnDesktop']&&(_0x40beab=this['maxScalingOnDesktop']),_0x40beab<this['minScalingOnDesktop']&&(_0x40beab=this['minScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x5f4355['x']*_0x40beab,this['desktop']['actualSize']['y']=_0x5f4355['y']*_0x40beab,this['scaleRatioMultiplier']['x']=_0x40beab,this['scaleRatioMultiplier']['y']=_0x40beab);

},'resizeLayers':function(){
for(var _0x22e592=0x0;
_0x22e592<this['coreDivsToResize']['length'];
_0x22e592++){
var _0x4784f9=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x22e592]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0xc8b0dd=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x12d2e7=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0xc8b0dd&&(_0xc8b0dd=0x0);
0x0>_0x12d2e7&&(_0x12d2e7=0x0);
ig['domHandler']['resizeOffset'](_0x4784f9,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0xc8b0dd,_0x12d2e7);
var _0x9b5e6f=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x4784f9,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x9b5e6f=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0xc8b0dd=Math['min'](_0x9b5e6f['x'],_0x9b5e6f['y']),_0x9b5e6f=this['mobile']['actualResolution']['y']*_0xc8b0dd,_0x4433c2=this['mobile']['actualResolution']['x']*_0xc8b0dd,_0xc8b0dd=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x9b5e6f/0x2),_0x12d2e7=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x4433c2/0x2);
0x0>_0xc8b0dd&&(_0xc8b0dd=0x0);
0x0>_0x12d2e7&&(_0x12d2e7=0x0);
ig['domHandler']['resizeOffset'](_0x4784f9,Math['floor'](_0x9b5e6f),Math['floor'](_0x4433c2),_0xc8b0dd,_0x12d2e7);

}
}else ig['domHandler']['resize'](_0x4784f9,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x4784f9,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0xc8b0dd=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x12d2e7=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0xc8b0dd&&(_0xc8b0dd=0x0),0x0>_0x12d2e7&&(_0x12d2e7=0x0),ig['domHandler']['resizeOffset'](_0x4784f9,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0xc8b0dd,_0x12d2e7));

}for(var _0x3f8312 in this['adsToResize'])_0x22e592=ig['domHandler']['getElementById']('#'+_0x3f8312),_0x4784f9=ig['domHandler']['getElementById']('#'+_0x3f8312+'-Box'),_0x9b5e6f=(window['innerWidth']-this['adsToResize'][_0x3f8312]['box-width'])/0x2+'px',_0xc8b0dd=(window['innerHeight']-this['adsToResize'][_0x3f8312]['box-height'])/0x2+'px',_0x22e592&&ig['domHandler']['css'](_0x22e592,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x4784f9&&ig['domHandler']['css'](_0x4784f9,{
'left':_0x9b5e6f,'top':_0xc8b0dd
});
for(_0x3f8312 in this['dynamicClickableEntityDivs']){
_0x22e592=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
_0x4784f9=ig['domHandler']['getElementById']('#'+_0x3f8312);
if(ig['ua']['mobile'])var _0x18556a=this['dynamicClickableEntityDivs'][_0x3f8312]['entity_pos_x'],_0x4433c2=this['dynamicClickableEntityDivs'][_0x3f8312]['entity_pos_y'],_0xc8b0dd=this['dynamicClickableEntityDivs'][_0x3f8312]['width'],_0x9b5e6f=this['dynamicClickableEntityDivs'][_0x3f8312]['height'],_0x12d2e7=Math['floor'](_0x18556a*this['scaleRatioMultiplier']['x'])+'px',_0x4433c2=Math['floor'](_0x4433c2*this['scaleRatioMultiplier']['y'])+'px',_0xc8b0dd=Math['floor'](_0xc8b0dd*this['scaleRatioMultiplier']['x'])+'px',_0x9b5e6f=Math['floor'](_0x9b5e6f*this['scaleRatioMultiplier']['y'])+'px';
else var _0x9b5e6f=ig['domHandler']['getElementById']('#canvas'),_0x9b5e6f=ig['domHandler']['getOffsets'](_0x9b5e6f),_0x12d2e7=_0x9b5e6f['left'],_0x7fa109=_0x9b5e6f['top'],_0x18556a=this['dynamicClickableEntityDivs'][_0x3f8312]['entity_pos_x'],_0x4433c2=this['dynamicClickableEntityDivs'][_0x3f8312]['entity_pos_y'],_0xc8b0dd=this['dynamicClickableEntityDivs'][_0x3f8312]['width'],_0x9b5e6f=this['dynamicClickableEntityDivs'][_0x3f8312]['height'],_0x12d2e7=Math['floor'](_0x12d2e7+_0x18556a*_0x22e592)+'px',_0x4433c2=Math['floor'](_0x7fa109+_0x4433c2*_0x22e592)+'px',_0xc8b0dd=Math['floor'](_0xc8b0dd*_0x22e592)+'px',_0x9b5e6f=Math['floor'](_0x9b5e6f*_0x22e592)+'px';
ig['domHandler']['css'](_0x4784f9,{
'float':'left','position':'absolute','left':_0x12d2e7,'top':_0x4433c2,'width':_0xc8b0dd,'height':_0x9b5e6f,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x3f8312]['font-size']&&ig['domHandler']['css'](_0x4784f9,{
'font-size':this['dynamicClickableEntityDivs'][_0x3f8312]['font-size']*_0x22e592+'px'
});

}
},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x5cd2f8=!0x1,_0x5cd2f8=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0xcb8373=this['domHandler']['getElementById']('#orientate'),_0x1961e0=this['domHandler']['getElementById']('#game');
_0x5cd2f8?(this['domHandler']['show'](_0xcb8373),this['domHandler']['hide'](_0x1961e0),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x1961e0),this['domHandler']['hide'](_0xcb8373),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x3238ec in this['adsToResize']){
var _0x46882f=ig['domHandler']['getElementById']('#'+_0x3238ec),_0x29dc58=ig['domHandler']['getElementById']('#'+_0x3238ec+'-Box'),_0x572ece=(window['innerWidth']-this['adsToResize'][_0x3238ec]['box-width'])/0x2+'px',_0x244815=(window['innerHeight']-this['adsToResize'][_0x3238ec]['box-height'])/0x2+'px';
_0x46882f&&ig['domHandler']['css'](_0x46882f,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x29dc58&&ig['domHandler']['css'](_0x29dc58,{
'left':_0x572ece,'top':_0x244815
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x190a10){
_0x190a10['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x1b79e0){
_0x1b79e0['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x5cc5a6){
_0x5cc5a6['preventDefault']();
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
document['ontouchmove']=function(_0x2f0201){
window['scrollTo'](0x0,0x1);
_0x2f0201['preventDefault']();

};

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
},'run':function(_0x38d8b3,_0x214ea2){
if(this['apiAvailable'][_0x38d8b3])this['apiAvailable'][_0x38d8b3](_0x214ea2);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x4ba4b9){
this['debug']&&console['log']('play\x20sound\x20',_0x4ba4b9);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x1f9d55){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x1f9d55?this['stayMuteFlag']=!0x0:_0x1f9d55&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x3fdc70){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x3fdc70?this['stayMuteFlag']=!0x1:_0x3fdc70&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x5c3ed2,_0x354020){
this['parent'](_0x5c3ed2,_0x354020);
for(var _0x1a55d7 in _0x5c3ed2)this['soundList'][_0x1a55d7]=_0x1a55d7,ig['music']['add'](_0x5c3ed2[_0x1a55d7]['path']+'.*',_0x1a55d7);
_0x354020&&_0x354020['loop']&&(ig['music']['loop']=_0x354020['loop']);

},'play':function(_0x293ae7){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x293ae7?ig['music']['play'](_0x293ae7):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x427d6f){
console['log']('impactmusic:',_0x427d6f);
ig['music']['volume']=0x0>_0x427d6f?0x0:isNaN(_0x427d6f)?0x1:0x1<_0x427d6f?0x1:_0x427d6f;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x4097f0){
this['parent'](_0x4097f0);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x4fed48){
this['parent'](_0x4fed48);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x2d719a,_0x2d93bf){
this['parent'](_0x2d719a,_0x2d93bf);
for(var _0x44e50d in _0x2d719a){
var _0x50a62b=new ig['Sound'](_0x2d719a[_0x44e50d]['path']+'.*');
this['soundList'][_0x44e50d]=_0x50a62b;

}
},'play':function(_0x50bef8){
this['stayMuteFlag']||('object'===typeof _0x50bef8?(console['log'](_0x50bef8+'\x20exists'),_0x50bef8['play']()):'string'===typeof _0x50bef8&&this['soundList'][_0x50bef8]['play']());

},'stop':function(_0x3128d4){
this['parent'](_0x3128d4);
_0x3128d4['stop']();

},'volume':function(_0xa1128){
ig['soundManager']['volume']=0x0>_0xa1128?0x0:isNaN(_0xa1128)?0x1:0x1<_0xa1128?0x1:_0xa1128;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x2060c1){
this['parent'](_0x2060c1);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x2f8333){
this['parent'](_0x2f8333);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x3ac72f,_0x31bbf6){
this['parent'](_0x3ac72f,_0x31bbf6);
for(var _0x1d094b in _0x3ac72f){
var _0x415468=_0x3ac72f[_0x1d094b]['path'],_0x415468=new Howl({
'src':[_0x415468+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x415468+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x1d094b]=_0x415468;

}
},'play':function(_0x15fedc){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x15fedc?_0x15fedc['play']():'string'===typeof _0x15fedc&&this['soundList'][_0x15fedc]['play']());

},'stop':function(_0x58d146){
this['parent'](_0x58d146);
'object'===typeof _0x58d146?_0x58d146['stop']():'string'===typeof _0x58d146&&this['soundList'][_0x58d146]['stop']();

},'volume':function(_0x38b8e5){
for(var _0xe345eb in this['soundList']){
if(0x0>_0x38b8e5){
this['soundList'][_0xe345eb]['volume'](0x0);
break;

}isNaN(_0x38b8e5)?this['soundList'][_0xe345eb]['volume'](0x1):0x1<_0x38b8e5?this['soundList'][_0xe345eb]['volume'](0x1):this['soundList'][_0xe345eb]['volume'](_0x38b8e5);

}
},'getVolume':function(){
for(var _0x1cc206 in this['soundList'])return this['soundList'][_0x1cc206]['volume']();

},'mute':function(_0x2536d8){
this['parent'](_0x2536d8);
Howler['mute'](!0x0);

},'unmute':function(_0x194bb5){
this['parent'](_0x194bb5);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x58c8d5,_0x5ed294){
this['parent'](_0x58c8d5,_0x5ed294);
for(var _0x196534 in _0x58c8d5){
var _0x3b7f72=_0x58c8d5[_0x196534]['path'],_0x3b7f72=new Howl({
'src':[_0x3b7f72+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3b7f72+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x196534]=_0x3b7f72;

}
},'play':function(_0x48f58b){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x48f58b)this['bgmPlaying']=!0x0,_0x48f58b['play']();
else if('string'===typeof _0x48f58b)this['bgmPlaying']=!0x0,this['soundList'][_0x48f58b]['play']();
else for(var _0x58c86d in this['soundList']){
this['soundList'][_0x58c86d]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x3bb810){
this['parent'](_0x3bb810);
if(this['bgmPlaying']){
for(var _0x408e20 in this['soundList'])this['soundList'][_0x408e20]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0xd2c7ea){
console['log']('howler',_0xd2c7ea);
for(var _0x1575f2 in this['soundList']){
if(0x0>_0xd2c7ea){
this['soundList'][_0x1575f2]['volume'](0x0);
break;

}isNaN(_0xd2c7ea)?this['soundList'][_0x1575f2]['volume'](0x1):0x1<_0xd2c7ea?this['soundList'][_0x1575f2]['volume'](0x1):this['soundList'][_0x1575f2]['volume'](_0xd2c7ea);

}
},'getVolume':function(){
for(var _0x5ccbbc in this['soundList'])return this['soundList'][_0x5ccbbc]['volume']();

},'mute':function(_0x32e32d){
this['parent'](_0x32e32d);
Howler['mute'](!0x0);

},'unmute':function(_0x4f1fc5){
this['parent'](_0x4f1fc5);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x6acbe6,_0x268101){
this['parent'](_0x6acbe6,_0x268101);
for(var _0x403cd3 in _0x6acbe6){
this['soundList'][_0x403cd3]=_0x403cd3;
var _0x3f3d45=_0x6acbe6[_0x403cd3]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x3f3d45+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3f3d45+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x6acbe6[_0x403cd3]['startMp3'],'end':_0x6acbe6[_0x403cd3]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x2952f7){
console['log']('jukebox:',_0x2952f7);
0x0>=_0x2952f7?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x2952f7)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x2952f7?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x2952f7);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x2da131){
this['parent'](_0x2da131);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x400e96){
this['parent'](_0x400e96);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x1ee591){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x4f3305){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x524d2b){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x1ee591));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x1ee591,this['initWebAudio'](_0x1ee591));

},'initWebAudio':function(_0x449b6f){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x225828='start',_0x3ce106='stop',_0x33e696=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x33e696['start']&&(_0x225828='noteOn');
this['webaudio']['compatibility']['start']=_0x225828;
'function'!==typeof _0x33e696['stop']&&(_0x3ce106='noteOff');
this['webaudio']['compatibility']['stop']=_0x3ce106;
for(var _0x10de17 in _0x449b6f){
this['soundList'][_0x10de17]=_0x10de17;
var _0x3ce106=_0x449b6f[_0x10de17]['path'],_0x225828=_0x3ce106+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x4d8611=_0x3ce106+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x4d8611=_0x225828):(_0x3ce106=navigator['userAgent']['toLowerCase'](),-0x1!=_0x3ce106['indexOf']('safari')&&-0x1>=_0x3ce106['indexOf']('chrome')&&(_0x4d8611=_0x225828),_0x3ce106['indexOf']('win64')&&(_0x4d8611=_0x225828));
var _0x16b763=new XMLHttpRequest();
_0x16b763['open']('GET',_0x4d8611,!0x0);
_0x16b763['responseType']='arraybuffer';
_0x16b763['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x16b763['response'],function(_0x218fd1){
this['webaudio']['buffer']=_0x218fd1;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x4d8611+'\x22.');

});

}['bind'](this);
_0x16b763['send']();
if(0x4==_0x16b763['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x3505f5){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x449b6f));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x51782d=function(){
var _0x4013a9=webaudio['context'],_0x1753b9=_0x4013a9['createBuffer'](0x1,0x1,0x5622),_0x5e7520=_0x4013a9['createBufferSource']();
_0x5e7520['buffer']=_0x1753b9;
_0x5e7520['connect'](_0x4013a9['destination']);
'undefined'===typeof _0x5e7520['start']?_0x5e7520['noteOn'](0x0):_0x5e7520['start'](0x0);
setTimeout(function(){
(_0x5e7520['playbackState']===_0x5e7520['PLAYING_STATE']||_0x5e7520['playbackState']===_0x5e7520['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x51782d,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x51782d,!0x1);

}
},'initHTML5Audio':function(_0x5801b3){
if(this['useHTML5Audio']&&this['audio']){
var _0xce43b2=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0xce43b2['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0xce43b2['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0xce43b2['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0xce43b2['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0xce43b2['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0xce43b2['canPlayType']('audio/x-m4a;
')||_0xce43b2['canPlayType']('audio/m4a;
')||_0xce43b2['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0xce43b2['canPlayType']('audio/x-mp4;
')||_0xce43b2['canPlayType']('audio/mp4;
')||_0xce43b2['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0xce43b2['canPlayType']('audio/webm;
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
for(var _0x544078 in _0x5801b3){
this['soundList'][_0x544078]=_0x544078;
var _0x555b6f=_0x5801b3[_0x544078]['path'],_0xce43b2=_0x555b6f+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x555b6f=_0x555b6f+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x40ed64=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x40ed64=_0xce43b2:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x40ed64=_0x555b6f);
if(_0x40ed64){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x40ed64=_0x555b6f):(_0x5801b3=navigator['userAgent']['toLowerCase'](),-0x1!=_0x5801b3['indexOf']('safari')&&-0x1>=_0x5801b3['indexOf']('chrome')&&(_0x40ed64=_0x555b6f));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x40ed64;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x40ed64;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x339064=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x339064,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x339064,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x21825d,_0x317900){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x317900&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x1992bb='start',_0x362793='stop',_0x1c3e3c=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x1c3e3c['start']&&(_0x1992bb='noteOn');
this['webaudio']['compatibility']['start']=_0x1992bb;
'function'!==typeof _0x1c3e3c['stop']&&(_0x362793='noteOff');
this['webaudio']['compatibility']['stop']=_0x362793;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0xb2a11b){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x21825d||isNaN(_0x21825d))_0x21825d=0x0,this['pausedTime']&&(_0x21825d=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x21825d,this['webaudio']['buffer']['duration']-_0x21825d),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x21825d));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x21825d);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x4b3554=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x21825d)&&(_0x21825d=0x0,this['pausedTime']&&(_0x21825d=this['pausedTime'])),_0x1992bb=this['_duration']-_0x21825d,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x5576a5=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x5576a5;

}this['play']();

}['bind'](this),0x3e8*_0x1992bb+this['playDelay']),0x4===_0x4b3554['readyState']||!_0x4b3554['readyState']&&navigator['isCocoonJS'])_0x4b3554['readyState']=0x4,_0x4b3554['currentTime']=_0x21825d,_0x4b3554['muted']=this['muteFlag']||_0x4b3554['muted'],_0x4b3554['volume']=this['_volume'],setTimeout(function(){
_0x4b3554['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x1b7fb0=function(){
typeof('function'==this['play'])&&(this['play'](),_0x4b3554['removeEventListener']('canplaythrough',_0x1b7fb0,!0x1));

}['bind'](this);
_0x4b3554['addEventListener']('canplaythrough',_0x1b7fb0,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x190163=this['audio'];
0x4==_0x190163['readyState']&&(this['pausedTime']=_0x190163['currentTime'],_0x190163['currentTime']=0x0,_0x190163['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x311f4d){
if(isNaN(_0x311f4d)||null==_0x311f4d)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x311f4d,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0xd88942){
this['parent'](_0xd88942);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x3f5464){
this['parent'](_0x3f5464);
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
'path':'media/audio/button_19'
},'tabSound2':{
'path':'media/audio/button_28'
},'stickerSound':{
'path':'media/audio/button_20'
}
},'bgm':{
'background':{
'path':'media/audio/tavern','startOgg':0x0,'endOgg':61.962,'startMp3':0x0,'endMp3':61.962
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

},'muteSFX':function(_0x23cc23){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x23cc23);

},'muteBGM':function(_0x292e42){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x292e42);

},'unmuteSFX':function(_0x322727){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x322727);

},'unmuteBGM':function(_0x325aed){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x325aed);

},'muteAll':function(_0x51a1e4){
this['muteSFX'](_0x51a1e4);
this['muteBGM'](_0x51a1e4);

},'unmuteAll':function(_0x28d58a){
this['unlockWebAudio']();
this['unmuteSFX'](_0x28d58a);
this['unmuteBGM'](_0x28d58a);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x433410;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0xb3653b=this['bgmPlayer']['jukeboxPlayer'];
if(_0xb3653b){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x433410=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x370da4=0.1;
ig['ua']['mobile']&&(_0x370da4=0.115,ig['ua']['android']&&(_0x370da4=0.45,_0x433410&&(_0x370da4=0.3)));
_0xb3653b['settings']['spritemap']['music']&&(_0x433410=_0xb3653b['settings']['spritemap']['music']['end']-_0x370da4,_0xb3653b['getCurrentTime']()>=_0x433410&&(_0x433410=_0xb3653b['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0xb3653b['play'](_0x433410,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x370da4)):_0xb3653b['setCurrentTime'](_0x433410)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x433410=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x370da4=0.1,ig['ua']['mobile']&&(_0x370da4=0.115,ig['ua']['android']&&(_0x370da4=0.45,_0x433410&&(_0x370da4=0.3))),_0xb3653b=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0xb3653b=0.05),ig['music']['currentTrack']&&(_0x433410=ig['music']['currentTrack']['duration']-_0x370da4,ig['music']['currentTrack']['currentTime']>=_0x433410&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0xb3653b,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x370da4)):ig['music']['currentTrack']['currentTime']=_0xb3653b)));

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
var _0x2bfb4e=null;
this['browserPrefixes']['forEach'](function(_0x51d14f){
if(this['getHiddenPropertyName'](_0x51d14f)in document)return _0x2bfb4e=_0x51d14f;

}['bind'](this));
return _0x2bfb4e;

},'getHiddenPropertyName':function(_0x3ce54d){
return _0x3ce54d?_0x3ce54d+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x787f65){
return(_0x787f65?_0x787f65:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x55d692){
return _0x55d692?_0x55d692+'VisibilityState':'visibilityState';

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

},'focus':function(_0xee5b0){
window['focus']&&_0xee5b0&&window['focus']();

},'handleDelayedEvent':function(_0x524080){
if(!this['hasView']()||'pause'===_0x524080['type']||'pageHide'===_0x524080['type']||'blur'===_0x524080['type']||'focusout'===_0x524080['type']){
if('blur'===_0x524080['type']||'focusout'===_0x524080['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x524080);

}if('focus'===_0x524080['type']||'focusin'===_0x524080['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x524080);

},'startDelayedEventHandler':function(_0x55a761){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x5b40dc){
this['handleDelayedEvent'](_0x5b40dc);

}['bind'](this,_0x55a761),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x55a761):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x3f92ae){
this['handleDelayedEvent'](_0x3f92ae);

}['bind'](this,_0x55a761),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x55a761):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x38367d){
this['handleDelayedEvent'](_0x38367d);

}['bind'](this,_0x55a761),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x55a761);

},'onChange':function(_0x4ca169){
this['startDelayedEventHandler'](_0x4ca169);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x57e817){
if(ig['ua']['touchDevice']){
var _0x4774d2=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x400d5b=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4774d2=ig['system']['scale']*(_0x4774d2/ ig['system']['realWidth']),_0x400d5b=ig['system']['scale']*(_0x400d5b/ ig['system']['realHeight']);
if(_0x57e817['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x57e817['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x5f1586={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5f1586=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x23e644=0x0;
_0x23e644<_0x57e817['touches']['length'];
_0x23e644++){
var _0x5dc739=_0x57e817['touches'][_0x23e644];
_0x5dc739&&this['touches']['push']({
'x':(_0x5dc739['clientX']-_0x5f1586['left'])/_0x4774d2,'y':(_0x5dc739['clientY']-_0x5f1586['top'])/_0x400d5b
});

}
}else this['windowMove'](_0x57e817);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x16d606){

}
},'touchdown':function(_0x3edd22){
var _0x46d440=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1458aa=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x46d440=ig['system']['scale']*(_0x46d440/ ig['system']['realWidth']),_0x1458aa=ig['system']['scale']*(_0x1458aa/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x3edd22);
else if(ig['ua']['touchDevice']&&_0x3edd22['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x3edd22['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x324d61={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x324d61=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1b21b6=0x0;
_0x1b21b6<_0x3edd22['touches']['length'];
_0x1b21b6++){
var _0x9288=_0x3edd22['touches'][_0x1b21b6];
_0x9288&&this['touches']['push']({
'x':(_0x9288['clientX']-_0x324d61['left'])/_0x46d440,'y':(_0x9288['clientY']-_0x324d61['top'])/_0x1458aa
});

}
}console['log'](this['touches']);

},'touchup':function(_0x3a8f45){
var _0xd519cd=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0xd519cd=ig['system']['scale']*(_0xd519cd/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x3a8f45);
else{
this['lastEventUp']=_0x3a8f45;
var _0x30be85={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x30be85=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x3a8f45=(_0x3a8f45['changedTouches'][0x0]['clientX']-_0x30be85['left'])/_0xd519cd;
for(_0xd519cd=0x0;
_0xd519cd<this['touches']['length'];
_0xd519cd++)this['touches'][_0xd519cd]['x']>=_0x3a8f45-0x28&&this['touches'][_0xd519cd]['x']<=_0x3a8f45+0x28&&this['touches']['splice'](_0xd519cd,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4d86bc){

}
},'windowKeyDown':function(_0x225ca2){
var _0x5f2b86=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x32a149=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5f2b86=ig['system']['scale']*(_0x5f2b86/ ig['system']['realWidth']),_0x32a149=ig['system']['scale']*(_0x32a149/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x528e3d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x528e3d=ig['system']['canvas']['getBoundingClientRect']());
_0x225ca2=_0x225ca2['changedTouches']?_0x225ca2['changedTouches']:[_0x225ca2];
for(var _0x4d95f3=0x0;
_0x4d95f3<_0x225ca2['length'];
++_0x4d95f3){
for(var _0x75ae3a=_0x225ca2[_0x4d95f3],_0x21056d='undefined'!=typeof _0x75ae3a['identifier']?_0x75ae3a['identifier']:'undefined'!=typeof _0x75ae3a['pointerId']?_0x75ae3a['pointerId']:0x1,_0x5f4f4d=(_0x75ae3a['clientX']-_0x528e3d['left'])/_0x5f2b86,_0x75ae3a=(_0x75ae3a['clientY']-_0x528e3d['top'])/_0x32a149,_0xf16c9a=0x0;
_0xf16c9a<this['touches']['length'];
++_0xf16c9a)this['touches'][_0xf16c9a]['identifier']==_0x21056d&&this['touches']['splice'](_0xf16c9a,0x1);
this['touches']['push']({
'x':_0x5f4f4d,'y':_0x75ae3a,'identifier':_0x21056d
});

}for(_0x5f2b86=0x0;
_0x5f2b86<this['touches']['length'];
_0x5f2b86++);

}
},'windowKeyUp':function(_0x165f76){
_0x165f76='undefined'!=typeof _0x165f76['identifier']?_0x165f76['identifier']:'undefined'!=typeof _0x165f76['pointerId']?_0x165f76['pointerId']:0x1;
for(var _0x27838b=0x0;
_0x27838b<this['touches']['length'];
++_0x27838b)this['touches'][_0x27838b]['identifier']==_0x165f76&&this['touches']['splice'](_0x27838b,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x446f91){

}
},'windowMove':function(_0x2b7c4d){
var _0x35d080=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x11700e=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x35d080=ig['system']['scale']*(_0x35d080/ ig['system']['realWidth']),_0x11700e=ig['system']['scale']*(_0x11700e/ ig['system']['realHeight']),_0x198a71={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x198a71=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x4d108d='undefined'!=typeof _0x2b7c4d['identifier']?_0x2b7c4d['identifier']:'undefined'!=typeof _0x2b7c4d['pointerId']?_0x2b7c4d['pointerId']:0x1,_0x38b821=0x0;
_0x38b821<this['touches']['length'];
++_0x38b821)if(this['touches'][_0x38b821]['identifier']==_0x4d108d){
var _0x5df568=(_0x2b7c4d['clientY']-_0x198a71['top'])/_0x11700e;
this['touches'][_0x38b821]['x']=(_0x2b7c4d['clientX']-_0x198a71['left'])/_0x35d080;
this['touches'][_0x38b821]['y']=_0x5df568;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3d8b36){

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.io-manager')['requires']('plugins.io.multitouch-input')['defines'](function(){
IoManager=ig['Class']['extend']({
'storage':null,'localStorageSupport':!0x1,'mouse':null,'keyboard':null,'multitouch':null,'gamepad':null,'init':function(){
ig['multitouchInput']=new ig['MultitouchInput']();
this['unbindAll']();
this['initStorage']();

},'unbindAll':function(){
ig['input']['unbindAll']();

},'initStorage':function(){
try{
window['localStorage']['setItem']('test','test'),this['storage']=new ig['Storage']();

}catch(_0x37dad8){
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

},'press':function(_0x5c9bb7){
return ig['input']['pressed'](_0x5c9bb7)||this['gamepad']&&this['gamepad']['press'](_0x5c9bb7)?!0x0:!0x1;

},'held':function(_0x3e7f16){
return ig['input']['state'](_0x3e7f16)||this['gamepad']&&this['gamepad']['state'](_0x3e7f16)?!0x0:!0x1;

},'release':function(_0x5ee165){
return ig['input']['released'](_0x5ee165)||this['gamepad']&&this['gamepad']['released'](_0x5ee165)?!0x0:!0x1;

},'clickPos':new Vector2(0x0,0x0),'getClickPos':function(){
this['clickPos']['set'](ig['input']['mouse']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']);
return this['clickPos'];

},'getTouchesPos':function(){
this['clickPos']['set'](ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']);
return this['clickPos'];

},'checkOverlap':function(_0x3f56b8,_0x2ac73a,_0x5f5872,_0x2d73db,_0x4064e1){
return _0x3f56b8['x']>_0x2ac73a+_0x2d73db||_0x3f56b8['x']<_0x2ac73a||_0x3f56b8['y']>_0x5f5872+_0x4064e1||_0x3f56b8['y']<_0x5f5872?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x4c8f78){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x52bad0){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x52bad0);

},'storageGet':function(_0xeccbe7){
return!this['localStorageSupport']?null:this['storage']['get'](_0xeccbe7);

},'storageSet':function(_0x254af9,_0x103cc8){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x254af9,_0x103cc8);

},'assert':function(_0x11485d,_0x4c615f,_0x27aa49){
if(_0x4c615f!==_0x27aa49)throw'actualValue:'+_0x4c615f+'\x20not\x20equal\x20to\x20testValue:'+_0x27aa49+'\x20at\x20'+_0x11485d;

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
var _0x548242=this['storage']['get'](this['storageName']);
if(null===_0x548242||'undefined'===typeof _0x548242)_0x548242=this['initData']();
for(var _0x503cff in _0x548242)this['sessionData'][_0x503cff]=_0x548242[_0x503cff];
this['storage']['set'](this['storageName'],_0x548242);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x52ade8=this['storage']['get'](this['storageName']),_0x198300;
for(_0x198300 in _0x52ade8)_0x52ade8[_0x198300]=this['sessionData'][_0x198300];
this['storage']['set'](this['storageName'],_0x52ade8);

};
ig['Game']['prototype']['load']=function(_0x55fac8){
return this['storage']['get'](this['storageName'])[_0x55fac8];

};
ig['Game']['prototype']['save']=function(_0x56002f,_0xc33c47){
var _0x1b7657=this['storage']['get'](this['storageName']);
_0x1b7657[_0x56002f]=_0xc33c47;
this['storage']['set'](this['storageName'],_0x1b7657);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'desktopCoverDIVID':'play-desktop','splashDesktop':new ig['Image']('media/graphics/splash/loading/cover.png'),'splashMobile':new ig['Image']('media/graphics/splash/loading/cover.png'),'loadingContainer':new ig['Image']('media/graphics/game/generic/slidercontainer.png'),'loadingBar':new ig['Image']('media/graphics/game/generic/slider.png'),'init':function(_0x1ea8bf,_0x42e028){
this['parent'](_0x1ea8bf,_0x42e028);
ig['apiHandler']['run']('MJSPreroll');
this['lbl']=new Label('.',0x1,'#f9d42c','L850-Slab');
this['lbl']['place'](0x1869f,0x1869f);
this['lbl']['draw']();
this['lblLoad']=new Label(_STRINGS['Splash']['Loading'],0x11,'#f9d42c','L850-Slab');
this['lblLoad']['place'](0x1e0,0x1bd);

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}['bind'](this)):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0x23c54a){
this['desktopCoverDIV']=document['createElement']('div');
this['desktopCoverDIV']['id']=this['desktopCoverDIVID'];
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
\x20font-family:\x20Arial;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>';
(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['desktopCoverDIVID']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['desktopCoverDIVID']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x5d9ad1){
console['log'](_0x5d9ad1);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['desktopCoverDIV']['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x23c54a&&_0x23c54a();

}['bind'](this));

},'setupCustomAnimation':function(){

},'animate':function(){

},'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x3ca6f7,_0x52ad0c;
ig['ua']['mobile']?(_0x3ca6f7=0.5*(ig['system']['width']-0x1a0),_0x52ad0c=0.75*ig['system']['height'],this['splashMobile']['draw'](0x0,0x0)):(_0x3ca6f7=0.5*(ig['system']['width']-0x1a0),_0x52ad0c=0.75*ig['system']['height'],this['splashDesktop']['draw'](0x0,0x0));
this['loadingContainer']['draw'](_0x3ca6f7,_0x52ad0c);
this['loadingBar']['draw'](_0x3ca6f7+0x8,_0x52ad0c+8.5,0x0,0x0,this['loadingBar']['width']*this['_drawStatus'],this['loadingBar']['height']);
this['lbl']['draw']();
this['lblLoad']['draw']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x467068){
for(var _0x4e01b7=0x0;
_0x4e01b7<this['length'];
++_0x4e01b7)if(this[_0x4e01b7]===_0x467068)return _0x4e01b7;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x14ff71=[],_0x5190fc=0x0;
_0x5190fc<this['tweens']['length'];
_0x5190fc++)this['tweens'][_0x5190fc]['update'](),this['tweens'][_0x5190fc]['complete']||_0x14ff71['push'](this['tweens'][_0x5190fc]);
this['tweens']=_0x14ff71;

}
};
ig['Entity']['prototype']['tween']=function(_0x37e319,_0x59bb08,_0x5c65ec){
_0x37e319=new ig['Tween'](this,_0x37e319,_0x59bb08,_0x5c65ec);
this['tweens']['push'](_0x37e319);
return _0x37e319;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x51e78b=0x0;
_0x51e78b<this['tweens']['length'];
_0x51e78b++)this['tweens'][_0x51e78b]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x46c008=0x0;
_0x46c008<this['tweens']['length'];
_0x46c008++)this['tweens'][_0x46c008]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x38f3dc){
for(var _0x50b3f4=0x0;
_0x50b3f4<this['tweens']['length'];
_0x50b3f4++)this['tweens'][_0x50b3f4]['stop'](_0x38f3dc);

};
ig['Tween']=function(_0x119261,_0x45516b,_0x323de9,_0x41933b){
var _0x3a4b3c={

},_0xd00186={

},_0x260960={

},_0x1fac87=0x0,_0x5b1f7c=!0x1,_0x358d71=!0x1,_0x2c38bb=!0x1;
this['duration']=_0x323de9;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x41933b);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x432f7b){
_0x2c38bb=_0x432f7b;

};
this['initEnd']=function(_0x4a6f6f,_0x1990a5,_0xe47b9){
if('object'!==typeof _0x1990a5[_0x4a6f6f])_0xe47b9[_0x4a6f6f]=_0x1990a5[_0x4a6f6f];
else for(subprop in _0x1990a5[_0x4a6f6f])_0xe47b9[_0x4a6f6f]||(_0xe47b9[_0x4a6f6f]={

}),this['initEnd'](subprop,_0x1990a5[_0x4a6f6f],_0xe47b9[_0x4a6f6f]);

};
this['initStart']=function(_0x356afd,_0x5f179e,_0x5dec5e,_0x5c793d){
if('object'!==typeof _0x5dec5e[_0x356afd])'undefined'!==typeof _0x5f179e[_0x356afd]&&(_0x5c793d[_0x356afd]=_0x5dec5e[_0x356afd]);
else for(subprop in _0x5dec5e[_0x356afd])_0x5c793d[_0x356afd]||(_0x5c793d[_0x356afd]={

}),'undefined'!==typeof _0x5f179e[_0x356afd]&&this['initStart'](subprop,_0x5f179e[_0x356afd],_0x5dec5e[_0x356afd],_0x5c793d[_0x356afd]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x1fac87=0x0;
-0x1==_0x119261['tweens']['indexOf'](this)&&_0x119261['tweens']['push'](this);
_0x358d71=!0x0;
_0x5b1f7c=new ig['Timer']();
for(var _0x3b0eb3 in _0x45516b)this['initEnd'](_0x3b0eb3,_0x45516b,_0xd00186);
for(_0x3b0eb3 in _0xd00186)this['initStart'](_0x3b0eb3,_0xd00186,_0x119261,_0x3a4b3c),this['initDelta'](_0x3b0eb3,_0x260960,_0x119261,_0xd00186);

};
this['initDelta']=function(_0x3a4165,_0x3d247d,_0x5d405f,_0x2c2c27){
if('object'!==typeof _0x2c2c27[_0x3a4165])_0x3d247d[_0x3a4165]=_0x2c2c27[_0x3a4165]-_0x5d405f[_0x3a4165];
else for(subprop in _0x2c2c27[_0x3a4165])_0x3d247d[_0x3a4165]||(_0x3d247d[_0x3a4165]={

}),this['initDelta'](subprop,_0x3d247d[_0x3a4165],_0x5d405f[_0x3a4165],_0x2c2c27[_0x3a4165]);

};
this['propUpdate']=function(_0x298632,_0x464652,_0x94c33d,_0x1eb1a8,_0x57622a){
if('object'!==typeof _0x94c33d[_0x298632])_0x464652[_0x298632]='undefined'!=typeof _0x94c33d[_0x298632]?_0x94c33d[_0x298632]+_0x1eb1a8[_0x298632]*_0x57622a:_0x464652[_0x298632];
else for(subprop in _0x94c33d[_0x298632])this['propUpdate'](subprop,_0x464652[_0x298632],_0x94c33d[_0x298632],_0x1eb1a8[_0x298632],_0x57622a);

};
this['propSet']=function(_0xb7ef4a,_0x34ceb4,_0x19253a){
if('object'!==typeof _0x34ceb4[_0xb7ef4a])_0x19253a[_0xb7ef4a]=_0x34ceb4[_0xb7ef4a];
else for(subprop in _0x34ceb4[_0xb7ef4a])_0x19253a[_0xb7ef4a]||(_0x19253a[_0xb7ef4a]={

}),this['propSet'](subprop,_0x34ceb4[_0xb7ef4a],_0x19253a[_0xb7ef4a]);

};
this['update']=function(){
if(!_0x358d71)return!0x1;
if(this['delay']){
if(_0x5b1f7c['delta']()<this['delay'])return;
this['delay']=0x0;
_0x5b1f7c['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x1cf62f=(_0x5b1f7c['delta']()+_0x1fac87)/this['duration'],_0x1cf62f=0x1<_0x1cf62f?0x1:_0x1cf62f,_0x29a769=this['easing'](_0x1cf62f);
for(property in _0x260960)this['propUpdate'](property,_0x119261,_0x3a4b3c,_0x260960,_0x29a769);
if(0x1<=_0x1cf62f){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x2c38bb&&_0x2c38bb['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x3a4b3c)this['propSet'](property,_0x3a4b3c,_0x119261);
_0x1fac87=0x0;
_0x5b1f7c['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x1cf62f={

};
_0x29a769={

};
ig['merge'](_0x1cf62f,_0xd00186);
ig['merge'](_0x29a769,_0x3a4b3c);
ig['merge'](_0x3a4b3c,_0x1cf62f);
ig['merge'](_0xd00186,_0x29a769);
for(property in _0xd00186)this['initDelta'](property,_0x260960,_0x119261,_0xd00186);
_0x1fac87=0x0;
_0x5b1f7c['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x5b1f7c&&_0x5b1f7c['delta']&&(_0x1fac87+=_0x5b1f7c['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x5b1f7c&&_0x5b1f7c['reset']&&_0x5b1f7c['reset']();

};
this['stop']=function(_0x30e25d){
_0x30e25d&&(this['loop']=this['complete']=this['paused']=!0x1,_0x1fac87+=_0x323de9,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x515c4c){
return _0x515c4c;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x3f2022){
return _0x3f2022*_0x3f2022;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x495274){
return-_0x495274*(_0x495274-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x236f3a){
return 0x1>(_0x236f3a*=0x2)?0.5*_0x236f3a*_0x236f3a:-0.5*(--_0x236f3a*(_0x236f3a-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x129ffb){
return _0x129ffb*_0x129ffb*_0x129ffb;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x3b8a5b){
return--_0x3b8a5b*_0x3b8a5b*_0x3b8a5b+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x144d2e){
return 0x1>(_0x144d2e*=0x2)?0.5*_0x144d2e*_0x144d2e*_0x144d2e:0.5*((_0x144d2e-=0x2)*_0x144d2e*_0x144d2e+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x4d60dd){
return _0x4d60dd*_0x4d60dd*_0x4d60dd*_0x4d60dd;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x5ace3c){
return-(--_0x5ace3c*_0x5ace3c*_0x5ace3c*_0x5ace3c-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x5a3093){
return 0x1>(_0x5a3093*=0x2)?0.5*_0x5a3093*_0x5a3093*_0x5a3093*_0x5a3093:-0.5*((_0x5a3093-=0x2)*_0x5a3093*_0x5a3093*_0x5a3093-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x1ff988){
return _0x1ff988*_0x1ff988*_0x1ff988*_0x1ff988*_0x1ff988;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x493ff1){
return(_0x493ff1-=0x1)*_0x493ff1*_0x493ff1*_0x493ff1*_0x493ff1+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x4f080a){
return 0x1>(_0x4f080a*=0x2)?0.5*_0x4f080a*_0x4f080a*_0x4f080a*_0x4f080a*_0x4f080a:0.5*((_0x4f080a-=0x2)*_0x4f080a*_0x4f080a*_0x4f080a*_0x4f080a+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x574dfa){
return-Math['cos'](_0x574dfa*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x3154b0){
return Math['sin'](_0x3154b0*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x5b8a23){
return-0.5*(Math['cos'](Math['PI']*_0x5b8a23)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0xb14076){
return 0x0==_0xb14076?0x0:Math['pow'](0x2,0xa*(_0xb14076-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x1909f0){
return 0x1==_0x1909f0?0x1:-Math['pow'](0x2,-0xa*_0x1909f0)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x51d341){
return 0x0==_0x51d341?0x0:0x1==_0x51d341?0x1:0x1>(_0x51d341*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x51d341-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x51d341-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x3093b7){
return-(Math['sqrt'](0x1-_0x3093b7*_0x3093b7)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x1fef66){
return Math['sqrt'](0x1- --_0x1fef66*_0x1fef66);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x12cd01){
return 0x1>(_0x12cd01/=0.5)?-0.5*(Math['sqrt'](0x1-_0x12cd01*_0x12cd01)-0x1):0.5*(Math['sqrt'](0x1-(_0x12cd01-=0x2)*_0x12cd01)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x1a3610){
var _0xf67a5,_0x2b21a0=0.1,_0x3ab108=0.4;
if(0x0==_0x1a3610)return 0x0;
if(0x1==_0x1a3610)return 0x1;
_0x3ab108||(_0x3ab108=0.3);
!_0x2b21a0||0x1>_0x2b21a0?(_0x2b21a0=0x1,_0xf67a5=_0x3ab108/0x4):_0xf67a5=_0x3ab108/(0x2*Math['PI'])*Math['asin'](0x1/_0x2b21a0);
return-(_0x2b21a0*Math['pow'](0x2,0xa*(_0x1a3610-=0x1))*Math['sin'](0x2*(_0x1a3610-_0xf67a5)*Math['PI']/_0x3ab108));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x3a6f42){
var _0x215165,_0x4eb88c=0.1,_0x398fc9=0.4;
if(0x0==_0x3a6f42)return 0x0;
if(0x1==_0x3a6f42)return 0x1;
_0x398fc9||(_0x398fc9=0.3);
!_0x4eb88c||0x1>_0x4eb88c?(_0x4eb88c=0x1,_0x215165=_0x398fc9/0x4):_0x215165=_0x398fc9/(0x2*Math['PI'])*Math['asin'](0x1/_0x4eb88c);
return _0x4eb88c*Math['pow'](0x2,-0xa*_0x3a6f42)*Math['sin'](0x2*(_0x3a6f42-_0x215165)*Math['PI']/_0x398fc9)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x157c1c){
var _0x598847,_0x428ba6=0.1,_0x5d857a=0.4;
if(0x0==_0x157c1c)return 0x0;
if(0x1==_0x157c1c)return 0x1;
_0x5d857a||(_0x5d857a=0.3);
!_0x428ba6||0x1>_0x428ba6?(_0x428ba6=0x1,_0x598847=_0x5d857a/0x4):_0x598847=_0x5d857a/(0x2*Math['PI'])*Math['asin'](0x1/_0x428ba6);
return 0x1>(_0x157c1c*=0x2)?-0.5*_0x428ba6*Math['pow'](0x2,0xa*(_0x157c1c-=0x1))*Math['sin'](0x2*(_0x157c1c-_0x598847)*Math['PI']/_0x5d857a):0.5*_0x428ba6*Math['pow'](0x2,-0xa*(_0x157c1c-=0x1))*Math['sin'](0x2*(_0x157c1c-_0x598847)*Math['PI']/_0x5d857a)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x295ef0){
return _0x295ef0*_0x295ef0*(2.70158*_0x295ef0-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x368f66){
return(_0x368f66-=0x1)*_0x368f66*(2.70158*_0x368f66+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0xef790){
return 0x1>(_0xef790*=0x2)?0.5*_0xef790*_0xef790*(3.5949095*_0xef790-2.5949095):0.5*((_0xef790-=0x2)*_0xef790*(3.5949095*_0xef790+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0xfb9e19){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0xfb9e19);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x7bedc1){
return(_0x7bedc1/=0x1)<0x1/2.75?7.5625*_0x7bedc1*_0x7bedc1:_0x7bedc1<0x2/2.75?7.5625*(_0x7bedc1-=1.5/2.75)*_0x7bedc1+0.75:_0x7bedc1<2.5/2.75?7.5625*(_0x7bedc1-=2.25/2.75)*_0x7bedc1+0.9375:7.5625*(_0x7bedc1-=2.625/2.75)*_0x7bedc1+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x2d46e5){
return 0.5>_0x2d46e5?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x2d46e5):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x2d46e5-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0xd84554,_0x466da9){
var _0x565347=_0xd84554['length']-0x1,_0x2e1079=_0x565347*_0x466da9,_0x3299ad=Math['floor'](_0x2e1079),_0x5bab7b=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x466da9?_0x5bab7b(_0xd84554[0x0],_0xd84554[0x1],_0x2e1079):0x1<_0x466da9?_0x5bab7b(_0xd84554[_0x565347],_0xd84554[_0x565347-0x1],_0x565347-_0x2e1079):_0x5bab7b(_0xd84554[_0x3299ad],_0xd84554[_0x3299ad+0x1>_0x565347?_0x565347:_0x3299ad+0x1],_0x2e1079-_0x3299ad);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x2b12ef){
this['standing']=!0x1;
_0x2b12ef['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x2b12ef['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x2b12ef['collision']['slope']){
var _0x45de46=_0x2b12ef['collision']['slope'];
if(0x0<this['bounciness']){
var _0x33cfd0=this['vel']['x']*_0x45de46['nx']+this['vel']['y']*_0x45de46['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x45de46['nx']*_0x33cfd0)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x45de46['ny']*_0x33cfd0)*this['bounciness'];

}else _0x33cfd0=(this['vel']['x']*_0x45de46['x']+this['vel']['y']*_0x45de46['y'])/(_0x45de46['x']*_0x45de46['x']+_0x45de46['y']*_0x45de46['y']),this['vel']['x']=_0x45de46['x']*_0x33cfd0,this['vel']['y']=_0x45de46['y']*_0x33cfd0,_0x45de46=Math['atan2'](_0x45de46['x'],_0x45de46['y']),_0x45de46>this['slopeStanding']['min']&&_0x45de46<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x2b12ef['pos']['x'];
this['pos']['y']=_0x2b12ef['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x1bc353){
for(var _0x3fa8a9=0x0;
_0x3fa8a9<this['length'];
++_0x3fa8a9)if(this[_0x3fa8a9]===_0x1bc353)return _0x3fa8a9;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x73ee05){
this['_tweens']['push'](_0x73ee05);

},'remove':function(_0x23cad7){
_0x23cad7=this['_tweens']['indexOf'](_0x23cad7);
-0x1!==_0x23cad7&&this['_tweens']['splice'](_0x23cad7,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x944661=0x0,_0x4e43bc=null;
_0x944661<this['_tweens']['length'];
)_0x4e43bc=this['_tweens'][_0x944661],_0x4e43bc['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x4e43bc),_0x4e43bc['pause']()),_0x944661++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x18ac2a=0x0;
_0x18ac2a<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x18ac2a]['resume'](),_0x18ac2a++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x5b3171,_0x39d417){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x350da0=0x0;
for(_0x5b3171=void 0x0!==_0x5b3171?_0x5b3171:ig['game']['tweens']['now']();
_0x350da0<this['_tweens']['length'];
)this['_tweens'][_0x350da0]['update'](_0x5b3171)||_0x39d417?_0x350da0++:this['_tweens']['splice'](_0x350da0,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0xdba7ca){
this['_object']=_0xdba7ca;

},'to':function(_0x44b9c3,_0x59aad1){
this['_valuesEnd']=_0x44b9c3;
void 0x0!==_0x59aad1&&(this['_duration']=_0x59aad1);
return this;

},'start':function(_0xbf85ae){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0xbf85ae?_0xbf85ae:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x38af68 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x38af68]instanceof Array){
if(0x0===this['_valuesEnd'][_0x38af68]['length'])continue;
this['_valuesEnd'][_0x38af68]=[this['_object'][_0x38af68]]['concat'](this['_valuesEnd'][_0x38af68]);

}void 0x0!==this['_object'][_0x38af68]&&(this['_valuesStart'][_0x38af68]=this['_object'][_0x38af68],!0x1===this['_valuesStart'][_0x38af68]instanceof Array&&(this['_valuesStart'][_0x38af68]*=0x1),this['_valuesStartRepeat'][_0x38af68]=this['_valuesStart'][_0x38af68]||0x0);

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
var _0x785be1=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x785be1;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x3f41f9=0x0,_0x3be165=this['_chainedTweens']['length'];
_0x3f41f9<_0x3be165;
_0x3f41f9++)this['_chainedTweens'][_0x3f41f9]['stop']();

},'delay':function(_0x5313a4){
this['_delayTime']=_0x5313a4;
return this;

},'repeat':function(_0x39f0fc){
this['_repeat']=_0x39f0fc;
return this;

},'repeatDelay':function(_0x512a6a){
this['_repeatDelayTime']=_0x512a6a;
return this;

},'yoyo':function(_0x1f6180){
this['_yoyo']=_0x1f6180;
return this;

},'easing':function(_0x30be0b){
this['_easingFunction']=_0x30be0b;
return this;

},'interpolation':function(_0x33ff87){
this['_interpolationFunction']=_0x33ff87;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x218887){
this['_onStartCallback']=_0x218887;
return this;

},'onUpdate':function(_0x2dbb55){
this['_onUpdateCallback']=_0x2dbb55;
return this;

},'onComplete':function(_0x11e344){
this['_onCompleteCallback']=_0x11e344;
return this;

},'onStop':function(_0xab9227){
this['_onStopCallback']=_0xab9227;
return this;

},'onPause':function(_0x5ca9b0){
this['_onPauseCallback']=_0x5ca9b0;
return this;

},'onResume':function(_0x48ba65){
this['_onResumeCallback']=_0x48ba65;
return this;

},'update':function(_0x52338d){
var _0x3f918e,_0x92caed,_0x26d77f;
if(_0x52338d<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x92caed=(_0x52338d-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x92caed=0x1<_0x92caed?0x1:_0x92caed;
_0x26d77f=this['_easingFunction'](_0x92caed);
for(_0x3f918e in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x3f918e]){
var _0x43b8d3=this['_valuesStart'][_0x3f918e]||0x0,_0x52c576=this['_valuesEnd'][_0x3f918e];
_0x52c576 instanceof Array?this['_object'][_0x3f918e]=this['_interpolationFunction'](_0x52c576,_0x26d77f):('string'===typeof _0x52c576&&(_0x52c576='+'===_0x52c576['charAt'](0x0)||'-'===_0x52c576['charAt'](0x0)?_0x43b8d3+parseFloat(_0x52c576):parseFloat(_0x52c576)),'number'===typeof _0x52c576&&(this['_object'][_0x3f918e]=_0x43b8d3+(_0x52c576-_0x43b8d3)*_0x26d77f));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x26d77f);
if(0x1===_0x92caed)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x3f918e in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x3f918e]&&(this['_valuesStartRepeat'][_0x3f918e]=_valuesStartRepeat[_0x3f918e]+parseFloat(_valuesEnd[_0x3f918e])),this['_yoyo']&&(_0x92caed=this['_valuesStartRepeat'][_0x3f918e],this['_valuesStartRepeat'][_0x3f918e]=this['_valuesEnd'][_0x3f918e],this['_valuesEnd'][_0x3f918e]=_0x92caed),this['_valuesStart'][_0x3f918e]=this['_valuesStartRepeat'][_0x3f918e];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x52338d+this['_repeatDelayTime']:_0x52338d+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x52338d=0x0;
for(_0x3f918e=this['_chainedTweens']['length'];
_0x52338d<_0x3f918e;
_0x52338d++)this['_chainedTweens'][_0x52338d]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x48cc16=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x57233f,_0x3359b3){
var _0x2c64f2=_0x57233f['length']-0x1,_0x2c0420=_0x2c64f2*_0x3359b3,_0x351f09=Math['floor'](_0x2c0420),_0x326881=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x3359b3?_0x326881(_0x57233f[0x0],_0x57233f[0x1],_0x2c0420):0x1<_0x3359b3?_0x326881(_0x57233f[_0x2c64f2],_0x57233f[_0x2c64f2-0x1],_0x2c64f2-_0x2c0420):_0x326881(_0x57233f[_0x351f09],_0x57233f[_0x351f09+0x1>_0x2c64f2?_0x2c64f2:_0x351f09+0x1],_0x2c0420-_0x351f09);

},'Bezier':function(_0x4793cf,_0x3bc122){
for(var _0x1c54d5=0x0,_0x1579da=_0x4793cf['length']-0x1,_0x291821=Math['pow'],_0x39ac6d=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x13c840=0x0;
_0x13c840<=_0x1579da;
_0x13c840++)_0x1c54d5+=_0x291821(0x1-_0x3bc122,_0x1579da-_0x13c840)*_0x291821(_0x3bc122,_0x13c840)*_0x4793cf[_0x13c840]*_0x39ac6d(_0x1579da,_0x13c840);
return _0x1c54d5;

},'CatmullRom':function(_0xacfff7,_0x50dbb2){
var _0x2c7266=_0xacfff7['length']-0x1,_0x492dcc=_0x2c7266*_0x50dbb2,_0x5c6300=Math['floor'](_0x492dcc),_0x3b6e85=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0xacfff7[0x0]===_0xacfff7[_0x2c7266]?(0x0>_0x50dbb2&&(_0x5c6300=Math['floor'](_0x492dcc=_0x2c7266*(0x1+_0x50dbb2))),_0x3b6e85(_0xacfff7[(_0x5c6300-0x1+_0x2c7266)%_0x2c7266],_0xacfff7[_0x5c6300],_0xacfff7[(_0x5c6300+0x1)%_0x2c7266],_0xacfff7[(_0x5c6300+0x2)%_0x2c7266],_0x492dcc-_0x5c6300)):0x0>_0x50dbb2?_0xacfff7[0x0]-(_0x3b6e85(_0xacfff7[0x0],_0xacfff7[0x0],_0xacfff7[0x1],_0xacfff7[0x1],-_0x492dcc)-_0xacfff7[0x0]):0x1<_0x50dbb2?_0xacfff7[_0x2c7266]-(_0x3b6e85(_0xacfff7[_0x2c7266],_0xacfff7[_0x2c7266],_0xacfff7[_0x2c7266-0x1],_0xacfff7[_0x2c7266-0x1],_0x492dcc-_0x2c7266)-_0xacfff7[_0x2c7266]):_0x3b6e85(_0xacfff7[_0x5c6300?_0x5c6300-0x1:0x0],_0xacfff7[_0x5c6300],_0xacfff7[_0x2c7266<_0x5c6300+0x1?_0x2c7266:_0x5c6300+0x1],_0xacfff7[_0x2c7266<_0x5c6300+0x2?_0x2c7266:_0x5c6300+0x2],_0x492dcc-_0x5c6300);

},'Utils':{
'Linear':function(_0x1d1385,_0x5992c5,_0xa52999){
return(_0x5992c5-_0x1d1385)*_0xa52999+_0x1d1385;

},'Bernstein':function(_0x15fb9d,_0x430751){
var _0x360e57=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x360e57(_0x15fb9d)/_0x360e57(_0x430751)/_0x360e57(_0x15fb9d-_0x430751);

},'Factorial':function(_0x5b004b){
var _0xa93b93=0x1;
if(_0x48cc16[_0x5b004b])return _0x48cc16[_0x5b004b];
for(var _0x241a34=_0x5b004b;
0x1<_0x241a34;
_0x241a34--)_0xa93b93*=_0x241a34;
return _0x48cc16[_0x5b004b]=_0xa93b93;

},'CatmullRom':function(_0x413c95,_0x3ea95b,_0x19cdf8,_0x16ae42,_0x556470){
_0x413c95=0.5*(_0x19cdf8-_0x413c95);
_0x16ae42=0.5*(_0x16ae42-_0x3ea95b);
var _0x444907=_0x556470*_0x556470;
return(0x2*_0x3ea95b-0x2*_0x19cdf8+_0x413c95+_0x16ae42)*_0x556470*_0x444907+(-0x3*_0x3ea95b+0x3*_0x19cdf8-0x2*_0x413c95-_0x16ae42)*_0x444907+_0x413c95*_0x556470+_0x3ea95b;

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

}var _0x13cfbe=getQueryVariable('webview');
if(_0x13cfbe)switch(_0x13cfbe){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x13cfbe=getQueryVariable('debug'))switch(_0x13cfbe){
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
'init':function(_0x1aa877,_0x59e228){
this['game']=_0x1aa877;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x59e228);

},'loadLevel':function(_0x42c254){
for(var _0x4b78fe in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x23c032=ig['domHandler']['getElementById']('#'+_0x4b78fe);
ig['domHandler']['hide'](_0x23c032);

}this['currentLevel']=_0x42c254;
this['game']['loadLevel'](this['levels'][_0x42c254]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x2f26a0){
this['currentLevel']=_0x2f26a0;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x2f26a0]);
return!0x0;

},'append':function(_0x39c0a1){
newLevels=[];
return'object'===typeof _0x39c0a1?(_0x39c0a1['constructor']===[]['constructor']?newLevels=_0x39c0a1:newLevels[0x0]=_0x39c0a1,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0xa193f2){
var _0x109dae=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0xa193f2&&(_0x109dae=i);
return 0x0<=_0x109dae?this['loadLevel'](_0x109dae):!0x1;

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

},'isSet':function(_0x1d60ae){
return null!==this['get'](_0x1d60ae);

},'initUnset':function(_0x39d3e3,_0x3adb4e){
null===this['get'](_0x39d3e3)&&this['set'](_0x39d3e3,_0x3adb4e);

},'get':function(_0x657d61){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x657d61));

}catch(_0x5233be){
return window['localStorage']['getItem'](_0x657d61);

}
},'getInt':function(_0x273224){
return~~this['get'](_0x273224);

},'getFloat':function(_0x426647){
return parseFloat(this['get'](_0x426647));

},'getBool':function(_0x30139d){
return!!this['get'](_0x30139d);

},'key':function(_0x5d6eec){
return this['isCapable']()?window['localStorage']['key'](_0x5d6eec):null;

},'set':function(_0x95c87a,_0x917f6c){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x95c87a,JSON['stringify'](_0x917f6c));

}catch(_0x18211e){
console['log'](_0x18211e);

}
},'setHighest':function(_0x2ca646,_0xb22446){
_0xb22446>this['getFloat'](_0x2ca646)&&this['set'](_0x2ca646,_0xb22446);

},'remove':function(_0x36c0c4){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x36c0c4);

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
'notChecked'==this['_isEnabled']&&(console['log']('Fullscreen\x20plugin\x20v1.1'),this['_isEnabled']=document['fullscreenEnabled']||document['mozFullScreenEnabled']||document['webkitFullscreenEnabled']||document['msFullscreenEnabled']?!0x0:!0x1);
return this['_isEnabled'];

},'isFullscreen':function(){
return ig['Fullscreen']['isEnabled']()&&(document['fullscreenElement']||document['mozFullScreenElement']||document['webkitFullscreenElement']||document['msFullscreenElement'])?!0x0:!0x1;

},'toggleFullscreen':function(){
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen']();
ig['sizeHandler']['orientationDelayHandler']();

},'requestFullscreen':function(){
var _0x117b21=document['documentElement'];
_0x117b21['requestFullscreen']?_0x117b21['requestFullscreen']():_0x117b21['webkitRequestFullscreen']?_0x117b21['webkitRequestFullscreen']():_0x117b21['mozRequestFullScreen']?_0x117b21['mozRequestFullScreen']():_0x117b21['msRequestFullscreen']?_0x117b21['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x229f84){
var _0x53c018=ig['Fullscreen']['divs'],_0x35c3e1;
for(_0x35c3e1 in _0x53c018)_0x53c018=ig['domHandler']['getElementById']('#'+_0x35c3e1),ig['domHandler']['hide'](_0x53c018);
return this['parent'](_0x229f84);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x1354f4=ig['Fullscreen']['divs'],_0x25584f;
for(_0x25584f in _0x1354f4){
var _0x4a9a1d=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x4366d5=ig['domHandler']['getElementById']('#'+_0x25584f),_0x19ca54=_0x1354f4[_0x25584f]['entity_pos_x'],_0x517eda=_0x1354f4[_0x25584f]['entity_pos_y'],_0x365369=_0x1354f4[_0x25584f]['width'],_0x11fd72=_0x1354f4[_0x25584f]['height'],_0x2a7af4=ig['domHandler']['getElementById']('#canvas'),_0x3f52c3=ig['domHandler']['getOffsets'](_0x2a7af4);
ig['ua']['mobile']?(_0x2a7af4=_0x3f52c3['left'],_0x3f52c3=_0x3f52c3['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x19ca54=Math['floor'](_0x2a7af4+_0x19ca54*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x517eda=Math['floor'](_0x3f52c3+_0x517eda*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x365369=Math['floor'](_0x365369*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x11fd72=Math['floor'](_0x11fd72*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x19ca54=Math['floor'](_0x19ca54*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x517eda=Math['floor'](_0x517eda*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x365369=Math['floor'](_0x365369*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x11fd72=Math['floor'](_0x11fd72*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x2a7af4=_0x3f52c3['left'],_0x3f52c3=_0x3f52c3['top'],_0x19ca54=Math['floor'](_0x2a7af4+_0x19ca54*_0x4a9a1d)+'px',_0x517eda=Math['floor'](_0x3f52c3+_0x517eda*_0x4a9a1d)+'px',_0x365369=Math['floor'](_0x365369*_0x4a9a1d)+'px',_0x11fd72=Math['floor'](_0x11fd72*_0x4a9a1d)+'px');
ig['domHandler']['css'](_0x4366d5,{
'float':'left','position':'absolute','left':_0x19ca54,'top':_0x517eda,'width':_0x365369,'height':_0x11fd72,'z-index':0x3
});
_0x1354f4[_0x25584f]['font-size']&&ig['domHandler']['css'](_0x4366d5,{
'font-size':_0x1354f4[_0x25584f]['font-size']*_0x4a9a1d+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'isShown':!0x0,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x2060a0,_0x3ba64f,_0x3f1e08){
this['parent'](_0x2060a0,_0x3ba64f,_0x3f1e08);
ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'kill':function(){
this['parent']();
var _0x45b4b8=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x45b4b8&&ig['domHandler']['hide'](_0x45b4b8);

},'show':function(){
this['isShown']=!0x0;
var _0x1a63a2=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x1a63a2&&ig['domHandler']['show'](_0x1a63a2);

},'hide':function(){
this['isShown']=!0x1;
var _0x5ec74f=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x5ec74f&&ig['domHandler']['hide'](_0x5ec74f);

},'initSize':function(){
this['size']['x']=this['enterImage']['width'];
this['size']['y']=this['enterImage']['height'];
this['createClickableLayer']();
this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0xe1e93c=ig['domHandler']['getElementById']('#'+this['identifier']);
_0xe1e93c?(ig['domHandler']['show'](_0xe1e93c),ig['domHandler']['attr'](_0xe1e93c,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x51100d,_0x5ef09){
_0x51100d=this['pos']['x'];
_0x5ef09=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x51100d&&this['prevPos']['y']===_0x5ef09)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x51100d,this['prevPos']['y']=_0x5ef09);

},'draw':function(){
this['isReady']&&this['isShown']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x4b0042=this['identifier'],_0x36ee27=this['invisImagePath'],_0x438c56=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x438c56,'id',_0x4b0042);
ig['domHandler']['attr'](_0x438c56,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x289598=ig['domHandler']['create']('a'),_0x2b4a58=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x2b4a58,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x2b4a58,'src',_0x36ee27);
_0x36ee27=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x3939de=ig['domHandler']['getElementById']('#canvas'),_0x3939de=ig['domHandler']['getOffsets'](_0x3939de),_0x4d1502=_0x3939de['left'],_0x120742=_0x3939de['top'];
console['log'](_0x3939de['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x3939de=Math['floor'](_0x4d1502+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x120742=Math['floor'](_0x120742+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x4d1502=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x36ee27=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x3939de=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x120742=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4d1502=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x36ee27=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x3939de=ig['domHandler']['getElementById']('#canvas'),_0x3939de=ig['domHandler']['getOffsets'](_0x3939de),_0x4d1502=_0x3939de['left'],_0x120742=_0x3939de['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x3939de=Math['floor'](_0x4d1502+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x120742=Math['floor'](_0x120742+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4d1502=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x36ee27=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x3939de=Math['floor'](_0x4d1502+this['pos']['x']*_0x36ee27)+'px',_0x120742=Math['floor'](_0x120742+this['pos']['y']*_0x36ee27)+'px',_0x4d1502=Math['floor'](this['size']['x']*_0x36ee27)+'px',_0x36ee27=Math['floor'](this['size']['y']*_0x36ee27)+'px');
ig['domHandler']['css'](_0x438c56,{
'float':'left','position':'absolute','left':_0x3939de,'top':_0x120742,'width':_0x4d1502,'height':_0x36ee27,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x438c56,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x289598,_0x2b4a58);
ig['domHandler']['appendChild'](_0x438c56,_0x289598);
ig['domHandler']['appendToBody'](_0x438c56);
ig['Fullscreen']['divs'][_0x4b0042]={

};
ig['Fullscreen']['divs'][_0x4b0042]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x4b0042]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x4b0042]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x4b0042]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x3d453b,_0x7b0361,_0x3bf7f4,_0xb2ef67){
this['r']=_0x3d453b||0x0;
this['g']=_0x7b0361||0x0;
this['b']=_0x3bf7f4||0x0;
this['a']=_0xb2ef67||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0xb1005c=this['r']['toString'](0x10),_0x568227=this['g']['toString'](0x10),_0x3138b1=this['b']['toString'](0x10);
0x2>_0xb1005c['length'];
)_0xb1005c='0'+_0xb1005c;
for(;
0x2>_0x568227['length'];
)_0x568227='0'+_0x568227;
for(;
0x2>_0x3138b1['length'];
)_0x3138b1='0'+_0x3138b1;
return'#'+_0xb1005c+_0x568227+_0x3138b1;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x5a3d10,_0x5b0e86,_0x30778e){
this['parent'](_0x5a3d10,_0x5b0e86,_0x30778e);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x5a3d10=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x5b0e86=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x5a3d10['chain'](_0x5b0e86);
_0x5a3d10['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x136542){
for(k in dynamicClickableEntityDivs)if(k==_0x136542)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x490b23,_0x4a41e3,_0x4ae331){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x490b23)?(ig['game']['showOverlay']([_0x490b23]),$('#'+_0x490b23)['find']('[href]')['attr']('href',_0x4a41e3)):this['createClickableOutboundLayer'](_0x490b23,_0x4a41e3,'media/graphics/misc/invisible.png',_0x4ae331));

},'createClickableOutboundLayer':function(_0x387176,_0x19c19c,_0x38afec,_0x48c04e){
var _0x22859d=ig['$new']('div');
_0x22859d['id']=_0x387176;
document['body']['appendChild'](_0x22859d);
_0x22859d=$('#'+_0x22859d['id']);
_0x22859d['css']('float','left');
_0x22859d['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x27677c=window['innerHeight']/mobileHeight,_0x3b00f7=window['innerWidth']/mobileWidth;
_0x22859d['css']('left',this['pos']['x']*_0x3b00f7);
_0x22859d['css']('top',this['pos']['y']*_0x27677c);
_0x22859d['css']('width',this['size']['x']*_0x3b00f7);
_0x22859d['css']('height',this['size']['y']*_0x27677c);

}else _0x27677c=w/0x2-destW/0x2,_0x3b00f7=h/0x2-destH/0x2,console['log'](_0x27677c,_0x3b00f7),_0x22859d['css']('left',_0x27677c+this['pos']['x']*multiplier),_0x22859d['css']('top',_0x3b00f7+this['pos']['y']*multiplier),_0x22859d['css']('width',this['size']['x']*multiplier),_0x22859d['css']('height',this['size']['y']*multiplier);
_0x48c04e?_0x22859d['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x19c19c+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x38afec+'\x27></a>'):_0x22859d['html']('<a\x20href=\x27'+_0x19c19c+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x38afec+'\x27></a>');
dynamicClickableEntityDivs[_0x387176]={

};
dynamicClickableEntityDivs[_0x387176]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x387176]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x387176]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x387176]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':0xff0000,'zIndex':0x17318,'init':function(_0x20fc11,_0x160ef0,_0xf81686){
this['parent'](_0x20fc11,_0x160ef0,_0xf81686);
!ig['global']['wm']&&!isNaN(_0xf81686['zIndex'])&&(this['zIndex']=_0xf81686['zIndex']);
_0x20fc11=Math['floor'](0x100*Math['random']());
_0x160ef0=Math['floor'](0x100*Math['random']());
_0xf81686=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x20fc11+','+_0xf81686+','+_0x160ef0+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x4572ba){
this['pos']=new Vector2(_0x4572ba['pos']['x'],_0x4572ba['pos']['y']);
this['size']=new Vector2(_0x4572ba['size']['x'],_0x4572ba['size']['y']);
var _0x2bdcaf='more-games',_0x4afa80='www.google.com',_0x2deeb2=!0x1;
_0x4572ba['div_layer_name']&&(_0x2bdcaf=_0x4572ba['div_layer_name']);
_0x4572ba['link']&&(_0x4afa80=_0x4572ba['link']);
_0x4572ba['newWindow']&&(_0x2deeb2=_0x4572ba['newWindow']);
this['isDownloadLink']=!!_0x4572ba['isDownloadLink'];
this['createClickableLayer'](_0x2bdcaf,_0x4afa80,_0x2deeb2);

},'createClickableLayer':function(_0x491695,_0x406211,_0x54ac52){
this['identifier']=_0x491695;
var _0x5daf61=ig['domHandler']['getElementById']('#'+_0x491695);
_0x5daf61?(ig['domHandler']['show'](_0x5daf61),ig['domHandler']['attr'](_0x5daf61,'href',_0x406211)):this['createClickableOutboundLayer'](_0x491695,_0x406211,this['invisImagePath'],_0x54ac52);

},'update':function(_0x2c310c,_0x23592a){
this['pos']['x']===_0x2c310c&&this['pos']['y']===_0x23592a||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x15af9d,_0x41e7b5,_0x4d50b5,_0x51b3e6){
var _0x140203=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x140203,'id',_0x15af9d);
var _0x2f98c0=ig['domHandler']['create']('a');
_0x51b3e6?(ig['domHandler']['attr'](_0x2f98c0,'href',_0x41e7b5),ig['domHandler']['attr'](_0x2f98c0,'target','_blank')):ig['domHandler']['attr'](_0x2f98c0,'href',_0x41e7b5);
if(this['isDownloadLink']){
var _0x518c60=ig['game']['exportFileName'];
-0x1!=navigator['userAgent']['indexOf']('Friefox')&&(_0x518c60+='.png');
ig['domHandler']['addEvent'](_0x2f98c0,'click',function(){
ig['domHandler']['attr'](_0x2f98c0,'download',_0x518c60);

},!0x1);

}_0x41e7b5=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x41e7b5,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x41e7b5,'src',_0x4d50b5);
_0x4d50b5=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x51b3e6=ig['domHandler']['getElementById']('#canvas');
_0x51b3e6=ig['domHandler']['getOffsets'](_0x51b3e6);
var _0x2000cf=_0x51b3e6['left'],_0xaafec0=_0x51b3e6['top'];
console['log'](_0x51b3e6['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x51b3e6=Math['floor'](_0x2000cf+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xaafec0=Math['floor'](_0xaafec0+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x2000cf=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4d50b5=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x51b3e6=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xaafec0=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2000cf=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4d50b5=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x51b3e6=ig['domHandler']['getElementById']('#canvas'),_0x51b3e6=ig['domHandler']['getOffsets'](_0x51b3e6),_0x2000cf=_0x51b3e6['left'],_0xaafec0=_0x51b3e6['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x51b3e6=Math['floor'](_0x2000cf+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xaafec0=Math['floor'](_0xaafec0+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2000cf=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4d50b5=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x51b3e6=Math['floor'](_0x2000cf+this['pos']['x']*_0x4d50b5)+'px',_0xaafec0=Math['floor'](_0xaafec0+this['pos']['y']*_0x4d50b5)+'px',_0x2000cf=Math['floor'](this['size']['x']*_0x4d50b5)+'px',_0x4d50b5=Math['floor'](this['size']['y']*_0x4d50b5)+'px');
ig['domHandler']['css'](_0x140203,{
'float':'left','position':'absolute','left':_0x51b3e6,'top':_0xaafec0,'width':_0x2000cf,'height':_0x4d50b5,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x140203,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x2f98c0,_0x41e7b5);
ig['domHandler']['appendChild'](_0x140203,_0x2f98c0);
ig['domHandler']['appendToBody'](_0x140203);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x15af9d]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x15af9d]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x15af9d]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x15af9d]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x15af9d]['entity_pos_y']=this['pos']['y'];

},'updateLink':function(_0x80cbf3){
if(ig['system']['context']['canvas']['mstoBlob'])window['navigator']['msSaveBlob'](_0x80cbf3,ig['game']['exportFileName']+'.png');
else{
var _0x693d36=$('#'+this['identifier'])['find']('a')[0x0],_0x693d36=$(_0x693d36);
ig['domHandler']['attr'](_0x693d36,'href',_0x80cbf3);
_0x693d36['get'](0x0)['click']();

}
},'showDiv':function(_0x578868){
var _0x1e4514='#'+this['identifier'];
_0x578868?$(_0x1e4514)['show']():$(_0x1e4514)['hide']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x312335,_0x2a6998,_0x47c638){
this['parent'](_0x312335,_0x2a6998,_0x47c638);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x47c638&&_0x47c638['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x47c638['div_layer_name']?_0x47c638['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x2bec47=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x2bec47);

},'hide':function(){
var _0x4fcf79=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x4fcf79);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x2fb199,_0x17d815,_0x501278){
this['parent'](_0x2fb199,_0x17d815,_0x501278);
if(_0x501278)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x2fb199=_0x501278['div_layer_name'],console['log']('settings.centralize:',_0x501278['centralize']),_0x501278['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x2fb199='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x2fb199,'centralize':centralize
});

}catch(_0x4e2310){
console['log'](_0x4e2310);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/game/screentitle/moregamebutton.png',0x59,0x5d),'size':{
'x':0x40,'y':0x42
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x3b83fe,_0x748ba1,_0x439c65){
this['parent'](_0x3b83fe,_0x748ba1,_0x439c65);
ig['global']['wm']||(this['div_layer_name']=_0x439c65['div_layer_name']?_0x439c65['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x49b9c1=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x49b9c1);

},'hide':function(){
var _0xa5e8bb=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0xa5e8bb);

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
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x497e2d,_0x7381f6,_0x426448){
this['parent'](_0x497e2d,_0x7381f6,_0x426448);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x4e5722){
console['log'](_0x4e5722);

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
var _0x3d5cc3=ig['system']['context'];
_0x3d5cc3['save']();
var _0x30463d=ig['system']['width']/0x2,_0x13312c=ig['system']['height']/0x2;
_0x3d5cc3['translate'](_0x30463d,_0x13312c);
_0x3d5cc3['rotate'](this['move']*Math['PI']/0xb4);
_0x3d5cc3['beginPath']();
_0x3d5cc3['moveTo'](0x0,0x0);
for(var _0x1ad484=0x0,_0x7aa79=0x1;
0x30>=_0x7aa79;
_0x7aa79+=0x1)_0x3d5cc3['lineTo'](0x0+0x320*Math['cos'](0x2*_0x7aa79*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x7aa79*Math['PI']/0x30)),_0x1ad484++,0x2==_0x1ad484&&(_0x1ad484=0x0,_0x3d5cc3['lineTo'](0x0,0x0));
_0x3d5cc3['translate'](-_0x30463d,-_0x13312c);
_0x30463d=_0x3d5cc3['createRadialGradient'](_0x30463d,_0x13312c,0x64,_0x30463d,_0x13312c,0xfa);
_0x30463d['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x30463d['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x3d5cc3['fillStyle']=_0x30463d;
_0x3d5cc3['fill']();
_0x3d5cc3['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x55ffc4,_0x1e1cd,_0x2f0906){
this['parent'](_0x55ffc4,_0x1e1cd,_0x2f0906);

},'ready':function(){
ig['wm']||(_SETTINGS['DeveloperBranding']['Splash']['Enabled']?this['initTimer']=new ig['Timer'](0.1):(ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']()));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x116408){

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

}catch(_0x4f9496){
console['log'](_0x4f9496);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x585c38=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x585c38['addColorStop'](0x0,'#ffed94');
_0x585c38['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x585c38;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'pos':new Vector2(0x0,0x0),'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x4fda8a){
this['objectArray']['push'](_0x4fda8a);

},'clickObject':function(_0x9fc015){
this['isFirstPressed']&&'function'==typeof _0x9fc015['clicked']&&(_0x9fc015['clicked'](),this['addToClickedObjectList'](_0x9fc015));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x9fc015['clicking']&&_0x9fc015['clicking']();
this['isReleased']&&'function'==typeof _0x9fc015['released']&&(_0x9fc015['released'](),this['removeFromClickedObjectList'](_0x9fc015));

},'refreshPos':function(){
this['pos']=ig['ua']['mobile']?ig['game']['io']['getTouchesPos']():ig['game']['io']['getClickPos']();

},'draw':function(){

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x1af337=null,_0x1c7d2d=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x1c7d2d&&(_0x1c7d2d=this['objectArray'][a]['zIndex'],_0x1af337=this['objectArray'][a]);
null!=_0x1af337?(null!=this['hoveringItem']?this['hoveringItem']!=_0x1af337&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x1af337['over']&&_0x1af337['over']()):'function'==typeof _0x1af337['over']&&_0x1af337['over'](),this['hoveringItem']=_0x1af337,this['clickObject'](_0x1af337),this['checkRelease'](),this['objectArray']=[]):(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['checkRelease']());
this['isFirstPressed']=ig['input']['pressed']('mclick');
this['isReleased']=ig['input']['released']('mclick');
this['isPressed']=ig['input']['state']('click');

},'checkRelease':function(){
if(this['isReleased']){
for(var _0x5057ff=0x0;
_0x5057ff<this['clickedObjectList']['length'];
_0x5057ff++){
var _0x8994ba=this['clickedObjectList'][_0x5057ff];
'function'==typeof _0x8994ba['releasedOutside']&&_0x8994ba['releasedOutside']();

}this['clickedObjectList']=[];

}
},'addToClickedObjectList':function(_0x2dde17){
this['clickedObjectList']['push'](_0x2dde17);

},'removeFromClickedObjectList':function(_0x48006a){
for(var _0x3b6956=[],_0x4b4281=0x0;
_0x4b4281<this['clickedObjectList']['length'];
_0x4b4281++){
var _0x47cbac=this['clickedObjectList'][_0x4b4281];
_0x47cbac!=_0x48006a&&_0x3b6956['push'](_0x47cbac);

}this['clickedObjectList']=_0x3b6956;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x2e968b,_0x5803ed,_0x3fa7fb){
ig['ua']['mobile']||(this['size']={
'x':0x5,'y':0x5
});
this['parent'](_0x2e968b,_0x5803ed,_0x3fa7fb);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x4648c4,_0x5cd945,_0x3a0c7e){
this['parent'](_0x4648c4,_0x5cd945,_0x3a0c7e);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x55b219){
for(k in dynamicClickableEntityDivs)if(k==_0x55b219)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x266f68,_0x4fefd8,_0x3403af){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x266f68)?(ig['game']['showOverlay']([_0x266f68]),$('#'+_0x266f68)['find']('[href]')['attr']('href',_0x4fefd8)):this['createClickableOutboundLayer'](_0x266f68,_0x4fefd8,'media/graphics/misc/invisible.png',_0x3403af));

},'createClickableOutboundLayer':function(_0x3c60fc,_0x368719,_0x48cc91,_0x55b683){
var _0x23cd67=ig['$new']('div');
_0x23cd67['id']=_0x3c60fc;
document['body']['appendChild'](_0x23cd67);
$('#'+_0x23cd67['id'])['css']('float','left');
$('#'+_0x23cd67['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x23cd67['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x23cd67['id'])['css']('position','absolute');
var _0x3b5744=w/0x2-destW/0x2,_0x7d0541=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x23cd67['id'])['css']('left',this['pos']['x']),$('#'+_0x23cd67['id'])['css']('top',this['pos']['y'])):($('#'+_0x23cd67['id'])['css']('left',_0x3b5744+this['pos']['x']*multiplier),$('#'+_0x23cd67['id'])['css']('top',_0x7d0541+this['pos']['y']*multiplier));
_0x55b683?$('#'+_0x23cd67['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x368719+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x48cc91+'\x27></a>'):$('#'+_0x23cd67['id'])['html']('<a\x20href=\x27'+_0x368719+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x48cc91+'\x27></a>');
dynamicClickableEntityDivs[_0x3c60fc]={

};
dynamicClickableEntityDivs[_0x3c60fc]['width']=$('#'+_0x23cd67['id'])['width']();
dynamicClickableEntityDivs[_0x3c60fc]['height']=$('#'+_0x23cd67['id'])['height']();
dynamicClickableEntityDivs[_0x3c60fc]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x3c60fc]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x13243d=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x13243d['length'];
i++)_0x13243d[i]!=this&&(_0x13243d[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x302de7=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x302de7['length'];
i++)_0x302de7[i]!=this&&(_0x302de7[i]['isSelected']=!0x1);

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
},'mutetest':!0x1,'name':'soundtest','init':function(_0xf46615,_0x1fd458,_0x1dd58e){
this['parent'](_0xf46615,_0x1fd458,_0x1dd58e);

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
'zIndex':0x1869f,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'init':function(_0xef48c1,_0x3a5d48,_0xa804b3){
this['parent'](_0xef48c1,_0x3a5d48,_0xa804b3);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x53e668=ig['system']['context'];
_0x53e668['fillStyle']=this['color']['getHex']();
_0x53e668['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.test-control')['requires']('impact.entity','game.entities.test')['defines'](function(){
EntityTestControl=ig['Entity']['extend']({
'zIndex':0x1869f,'size':new Vector2(0x14,0x14),'testEnt':null,'tween':null,'init':function(_0x66d8c0,_0x4c6d74,_0x16a679){
this['parent'](_0x66d8c0,_0x4c6d74,_0x16a679);
ig['global']['wm']||(ig['game']['testControl']=this,this['initTestCase3']());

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
},0x3e8)['easing'](ig['Tween']['Easing']['Bounce']['EaseInOut'])['onStart'](function(_0x23c376){
console['log']('Start',_0x23c376);
this['coordsTween']['pause']();

}['bind'](this))['onUpdate'](function(){
0.5<=this['coordsTween']['_currentElapsed']&&this['coordsTween']['stop']();

}['bind'](this))['onStop'](function(_0x2ecfd0){
console['log']('Stop',_0x2ecfd0);

}['bind'](this))['onComplete'](function(_0x419a93){
console['log']('Complete',_0x419a93);

}['bind'](this))['onPause'](function(_0x33e5f0){
console['log']('Pause',_0x33e5f0);
this['coordsTween']['resume']();

}['bind'](this))['onResume'](function(_0x24b773){
console['log']('Resume',_0x24b773);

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
var _0x5cf052=null;
for(buttonKey in this['tweenControlButtons'])_0x5cf052=this['tweenControlButtons'][buttonKey],_0x5cf052['name']=buttonKey,_0x5cf052['backgroundColor']=_0x5cf052['color']['getStyle'](),_0x5cf052['foregroundColor']=_0x5cf052['color']['getInvertedColor']()['getStyle'](),_0x5cf052['draw']=function(){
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
ig['module']('game.levels.test-mobile')['requires']('impact.image','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer')['defines'](function(){
LevelTestMobile={
'entities':[{
'type':'EntityBrandingLogoPlaceholder','x':0xd8,'y':0x224,'settings':{
'div_layer_name':'layer_mainmenu','centralize':'true'
}
},{
'type':'EntityButtonMoreGames','x':0xcc,'y':0x174,'settings':{
'div_layer_name':'layer_moregames_mainmenu'
}
},{
'type':'EntityPointer','x':0x1bc,'y':0xc0
}],'layer':[{
'name':'background','width':0x9,'height':0x10,'linkWithCollision':!0x1,'visible':0x1,'tilesetName':'media/graphics/backgrounds/mobile/background.jpg','repeat':!0x1,'preRender':!0x0,'distance':'1','tilesize':0x3c,'foreground':!0x1,'data':[[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9],[0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11,0x12],[0x13,0x14,0x15,0x16,0x17,0x18,0x19,0x1a,0x1b],[0x1c,0x1d,0x1e,0x1f,0x20,0x21,0x22,0x23,0x24],[0x25,0x26,0x27,0x28,0x29,0x2a,0x2b,0x2c,0x2d],[0x2e,0x2f,0x30,0x31,0x32,0x33,0x34,0x35,0x36],[0x37,0x38,0x39,0x3a,0x3b,0x3c,0x3d,0x3e,0x3f],[0x40,0x41,0x42,0x43,0x44,0x45,0x46,0x47,0x48],[0x49,0x4a,0x4b,0x4c,0x4d,0x4e,0x4f,0x50,0x51],[0x52,0x53,0x54,0x55,0x56,0x57,0x58,0x59,0x5a],[0x5b,0x5c,0x5d,0x5e,0x5f,0x60,0x61,0x62,0x63],[0x64,0x65,0x66,0x67,0x68,0x69,0x6a,0x6b,0x6c],[0x6d,0x6e,0x6f,0x70,0x71,0x72,0x73,0x74,0x75],[0x76,0x77,0x78,0x79,0x7a,0x7b,0x7c,0x7d,0x7e],[0x7f,0x80,0x81,0x82,0x83,0x84,0x85,0x86,0x87],[0x88,0x89,0x8a,0x8b,0x8c,0x8d,0x8e,0x8f,0x90]]
}]
};
LevelTestMobileResources=[new ig['Image']('media/graphics/backgrounds/mobile/background.jpg')];

});
ig['baked']=!0x0;
ig['module']('game.utils.flags')['defines'](function(){
ig['globalFlags']={
'popupClosing':!0x1
};

});
ig['baked']=!0x0;
ig['module']('game.utils.display.image')['requires']('impact.entity','impact.image')['defines'](function(){
EntityImageHorzAlign={
'left':'LEFT','center':'CENTER','right':'RIGHT'
};
EntityImageVertAlign={
'top':'TOP','middle':'MIDDLE','bottom':'BOTTOM'
};
EntityImage=ig['Entity']['extend']({
'gravityFactor':0x0,'imgPath':'','imgReady':!0x1,'visible':!0x0,'horzAlign':EntityImageHorzAlign['left'],'vertAlign':EntityImageVertAlign['top'],'mask':null,'alpha':0x1,'init':function(_0x5d8c24,_0x4409ce,_0x184ec0){
this['parent'](_0x5d8c24,_0x4409ce,_0x184ec0);
this['animSheet']=new ig['AnimationSheet'](this['imgPath']);

},'setVisual':function(){
!this['imgReady']&&this['animSheet']['image']['loaded']&&(this['animSheet']['width']=this['animSheet']['image']['width'],this['animSheet']['height']=this['animSheet']['image']['height'],this['addAnim']('idle',0.1,[0x0]),this['size']={
'x':this['animSheet']['width'],'y':this['animSheet']['height']
},this['_size']={
'x':this['animSheet']['width'],'y':this['animSheet']['height']
},this['imgReady']=!0x0,this['setHorizontalAlign'](this['horzAlign']),this['setVerticalAlign'](this['vertAlign']));

},'changeImage':function(_0xa4c9b6){
_0xa4c9b6&&''!=_0xa4c9b6&&(this['imgPath']=_0xa4c9b6,this['animSheet']=new ig['AnimationSheet'](this['imgPath']),this['anims']={

},this['currentAnim']=null,this['imgReady']=!0x1,this['setVisual']());

},'draw':function(){
this['setVisual']();
if(this['imgReady']&&this['visible'])if(this['mask']||0x1!=this['alpha']){
var _0x3545ce=ig['system']['context'];
_0x3545ce['save']();
0x1!=this['alpha']&&(_0x3545ce['globalAlpha']=this['alpha']);
this['mask']&&(_0x3545ce['beginPath'](),_0x3545ce['rect'](this['mask']['x']?this['mask']['x']:0x0,this['mask']['y']?this['mask']['y']:0x0,this['mask']['width']?this['mask']['width']:ig['system']['width'],this['mask']['height']?this['mask']['height']:ig['system']['height']),_0x3545ce['clip']());
this['parent']();
_0x3545ce['restore']();

}else this['parent']();

},'setHorizontalAlign':function(_0x10d78a){
this['horzAlign']=_0x10d78a;
if(this['imgReady']){
switch(_0x10d78a){
case'LEFT':this['offset']['x']=0x0;
break;
case'RIGHT':this['offset']['x']=this['animSheet']['image']['width'];
break;
default:this['horzAlign']=EntityImageHorzAlign['center'],this['offset']['x']=0.5*this['animSheet']['image']['width'];

}this['_offset']['x']=this['offset']['x'];

}
},'setVerticalAlign':function(_0x5611ed){
this['vertAlign']=_0x5611ed;
if(this['imgReady']){
switch(_0x5611ed){
case'TOP':this['offset']['y']=0x0;
break;
case'BOTTOM':this['offset']['y']=this['animSheet']['image']['height'];
break;
default:this['vertAlign']=EntityImageVertAlign['center'],this['offset']['y']=0.5*this['animSheet']['image']['height'];

}this['_offset']['y']=this['offset']['y'];

}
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
},'init':function(_0xb3285f,_0x4120bd,_0x3693e2){
this['parent'](_0xb3285f,_0x4120bd,_0x3693e2);
this['_offset']['x']=this['offset']['x'];
this['_offset']['y']=this['offset']['y'];
this['_size']['x']=this['size']['x'];
this['_size']['y']=this['size']['y'];
this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x4570b6=ig['system']['context'];
_0x4570b6['save']();
_0x4570b6['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y']));
_0x4570b6['scale'](this['_scale']['x'],this['_scale']['y']);
null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0);
_0x4570b6['restore']();

},'setScale':function(_0x136b81,_0xe49ca0){
var _0x46f15a=this['size']['x'],_0x3d406b=this['size']['y'];
this['scale']['x']=_0x136b81||this['scale']['x'];
this['scale']['y']=_0xe49ca0||this['scale']['y'];
this['_scale']['x']=this['scale']['x']/ ig['system']['scale'];
this['_scale']['y']=this['scale']['y']/ ig['system']['scale'];
this['offset']['x']=this['_offset']['x']*this['_scale']['x'];
this['offset']['y']=this['_offset']['y']*this['_scale']['y'];
this['size']['x']=this['_size']['x']*this['_scale']['x'];
this['size']['y']=this['_size']['y']*this['_scale']['y'];
this['pos']['x']+=(_0x46f15a-this['size']['x'])/0x2;
this['pos']['y']+=(_0x3d406b-this['size']['y'])/0x2;

}
});

});
ig['baked']=!0x0;
ig['module']('game.utils.ui.plainbutton')['requires']('game.entities.buttons.button','plugins.scale')['defines'](function(){
EntityPlainButton=EntityButton['extend']({
'gravityFactor':0x0,'imgPath':null,'imgReady':!0x1,'callbackClick':null,'clickingCallBack':null,'releaseCallBack':null,'enabled':!0x0,'visible':!0x0,'pressedScale':0.95,'sfx':'buttonSound','hasButtonSound':!0x0,'isClicked':!0x1,'clickDelay':0.1,'clickTimer':0x0,'init':function(_0x2f9094,_0x32beb0,_0x241dbb){
this['parent'](_0x2f9094,_0x32beb0,_0x241dbb);
this['animSheet']=new ig['AnimationSheet'](this['imgPath']);

},'update':function(){
this['parent']();
var _0x5e66b6=ig['system']['tick'];
this['isClicked']&&(this['clickTimer']-=_0x5e66b6,0x0>=this['clickTimer']&&this['clickCall']());

},'draw':function(){
this['setVisual']();
if(this['imgReady']&&this['visible'])if(!this['enabled']&&!this['imgOffReady']){
var _0x3a11e1=ig['system']['context'];
_0x3a11e1['save']();
_0x3a11e1['globalAlpha']=0.2;
this['parent']();
_0x3a11e1['restore']();

}else this['parent']();

},'setVisual':function(){
!this['imgReady']&&this['animSheet']['image']['loaded']&&(this['animSheet']['width']=this['animSheet']['image']['width'],this['animSheet']['height']=this['animSheet']['image']['height'],this['addAnim']('idle',0.1,[0x0]),this['size']={
'x':this['animSheet']['width'],'y':this['animSheet']['height']
},this['_size']={
'x':this['animSheet']['width'],'y':this['animSheet']['height']
},this['imgReady']=!0x0);

},'clicked':function(){
this['enabled']&&!this['isClicked']&&(this['isClicked']=!0x0,this['clickTimer']=this['clickDelay'],this['hasButtonSound']&&ig['soundHandler']['sfxPlayer']['play'](this['sfx']),this['setScale'](this['pressedScale'],this['pressedScale']));

},'clickCall':function(){
this['isClicked']&&(this['isClicked']=!0x1,this['callbackClick']&&this['callbackClick']());

},'clicking':function(){
this['enabled']&&this['clickingCallBack']&&this['clickingCallBack']();

},'released':function(){
this['enabled']&&(this['setScale'](0x1,0x1),this['releaseCallBack']&&this['releaseCallBack']());

},'kill':function(){
releaseCallBack=clickingCallBack=callbackClick=null;
this['parent']();

}
});
EntityToggleButton=EntityPlainButton['extend']({
'state':!0x0,'imgOffReady':!0x1,'init':function(_0x38c0b0,_0x5793c1,_0x27b613){
this['parent'](_0x38c0b0,_0x5793c1,_0x27b613);
this['offAnimSheet']=new ig['AnimationSheet'](this['imgOffPath']);

},'setState':function(_0x40c867){
this['currentAnim']=(this['state']=_0x40c867)?this['anims']['idle']['rewind']():this['anims']['off']['rewind']();

},'toggle':function(){
this['currentAnim']=(this['state']=!this['state'])?this['anims']['idle']['rewind']():this['anims']['off']['rewind']();

},'setVisual':function(){
this['parent']();
!this['imgOffReady']&&this['offAnimSheet']['image']['loaded']&&(this['offAnimSheet']['width']=this['offAnimSheet']['image']['width'],this['offAnimSheet']['height']=this['offAnimSheet']['image']['height'],this['animSheet']=this['offAnimSheet'],this['addAnim']('off',0.1,[0x0]),this['imgOffReady']=!0x0);

},'clicked':function(){
this['enabled']&&(this['toggle'](),this['parent']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.utils.display.label')['requires']('impact.game')['defines'](function(){
Label=ig['Class']['extend']({
'lineSpacingFactor':1.333,'pos':{
'x':0x0,'y':0x0
},'font':null,'fontSize':null,'fontColor':null,'textAlign':null,'text':null,'lines':[],'lineSpacing':0x0,'wordWrap':!0x1,'textWidth':0x0,'multilineTop':0x0,'init':function(_0xf15717,_0x541003,_0x11e38a,_0x5067b6,_0x515bf1,_0x1d2c49,_0x4b0e7d){
_0x4b0e7d||(_0x4b0e7d='center');
this['ctx']=ig['system']['context'];
this['wordWrap']=!!_0x515bf1;
this['textWidth']=_0x1d2c49?_0x1d2c49:ig['system']['width'];
this['resize'](_0x541003);
this['changeFont'](_0x5067b6);
this['updateText'](_0xf15717);
this['changeFontColor'](_0x11e38a);
this['realign'](_0x4b0e7d);
this['place'](0x0,0x0);

},'place':function(_0x467684,_0x5b0bd6){
isNaN(_0x467684)&&(_0x467684=0x0);
this['pos']['x']=_0x467684;
isNaN(_0x5b0bd6)&&(_0x5b0bd6=0x0);
this['pos']['y']=_0x5b0bd6;
this['updateText'](this['text']);

},'changeFont':function(_0x20475a){
if(''==_0x20475a||null==_0x20475a)_0x20475a='null';
this['font']=_0x20475a;

},'changeFontColor':function(_0x19fba9){
this['fontColor']=_0x19fba9;

},'applyGradient':function(){

},'resize':function(_0x2e9e38){
0x0>_0x2e9e38&&(_0x2e9e38=0x0);
this['fontSize']=_0x2e9e38;
this['lineSpacing']=_0x2e9e38*this['lineSpacingFactor'];

},'rescale':function(_0x432699){
this['resize'](this['fontSize']*_0x432699);

},'updateText':function(_0x45dba0){
this['text']=_0x45dba0;
this['wordWrap']?this['setMultiline'](_0x45dba0):this['textHeight']=this['lineSpacing'];

},'setMultiline':function(_0x51d834){
this['ctx']['font']=this['fontSize']+'pt\x20'+this['font'];
this['lines']=[];
_0x51d834=_0x51d834['split']('\x20');
for(var _0x2bff58='';
0x0<_0x51d834['length'];
){
var _0x1b79ab=_0x51d834['shift'](),_0xa4fca7=_0x2bff58+_0x1b79ab;
0x0<_0x51d834['length']?this['ctx']['measureText'](_0xa4fca7)['width']>this['textWidth']?(this['lines']['push'](_0x2bff58),_0x2bff58=_0x1b79ab+'\x20'):_0x2bff58+=_0x1b79ab+'\x20':this['lines']['push'](_0xa4fca7);

}this['textHeight']=this['lineSpacing']*this['lines']['length'];
this['multilineTop']=this['pos']['y']+-0.5*this['textHeight'];

},'realign':function(_0x314a1a){
switch(_0x314a1a['toLowerCase']()){
case'left':_0x314a1a='left';
break;
case'start':_0x314a1a='start';
break;
case'right':_0x314a1a='right';
break;
case'end':_0x314a1a='end';
break;
default:_0x314a1a='center';

}this['textAlign']=_0x314a1a;

},'draw':function(){
this['ctx']['font']=this['fontSize']+'pt\x20'+this['font'];
this['ctx']['textAlign']=this['textAlign'];
this['ctx']['fillStyle']=this['fontColor'];
if(this['wordWrap'])for(var _0x137604=this['lines']['length'],_0x4b47fe=0x0;
_0x4b47fe<_0x137604;
_0x4b47fe++)this['ctx']['fillText'](this['lines'][_0x4b47fe],this['pos']['x'],this['multilineTop']+this['lineSpacing']*(_0x4b47fe+0x1));
else this['ctx']['fillText'](this['text'],this['pos']['x'],this['pos']['y']+this['lineSpacing']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.utils.display.popup')['requires']('impact.entity','game.utils.display.image','game.entities.buttons.button','game.utils.ui.plainbutton','game.utils.display.label')['defines'](function(){
ig['Popup']=ig['Entity']['extend']({
'gravityFactor':0x0,'bg':null,'bgPath':'media/graphics/game/generic/genericbg.png','zIndex':0x270f,'popupVisuals':[],'popupUI':[],'init':function(_0x19112f,_0x5ad668,_0x447272){
this['parent'](_0x19112f,_0x5ad668,_0x447272);
this['setVisuals']();
this['setButtons']();

},'setVisuals':function(){
this['bg']=ig['game']['spawnEntity'](EntityImage,0x0,0x0,{
'imgPath':this['bgPath'],'zIndex':0x3e8
});
this['popupVisuals']['push'](this['bg']);

},'setButtons':function(){

},'update':function(){

},'draw':function(){
this['parent']();

},'kill':function(){
for(;
0x0<this['popupVisuals']['length'];
){
var _0x57df3c=this['popupVisuals']['pop']();
_0x57df3c&&_0x57df3c['kill']&&_0x57df3c['kill']();

}for(;
0x0<this['popupUI']['length'];
)(_0x57df3c=this['popupUI']['pop']())&&_0x57df3c['kill']&&_0x57df3c['kill']();
this['parent']();
ig['globalFlags']['popupClosing']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.utils.ui.slider')['requires']('impact.entity','plugins.scale')['defines'](function(){
EntitySlider=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'size':{
'x':0x1a0,'y':0x2b
},'visible':!0x0,'zIndex':0x17318,'dispContainer':new ig['Image']('media/graphics/game/generic/slidercontainer.png'),'dispSlider':new ig['Image']('media/graphics/game/generic/slider.png'),'dispPin':new ig['Image']('media/graphics/game/generic/sliderpin.png'),'dispSliderPos':{

},'dispPinYPos':0x0,'dispPinXOffset':0x0,'value':0x1,'minVal':0x0,'maxVal':0x1,'boundSetter':null,'init':function(_0x43a287,_0x5ba1df,_0x13403c){
this['parent'](_0x43a287,_0x5ba1df,_0x13403c);
this['dispSliderPos']={
'x':this['pos']['x']+8.5,'y':this['pos']['y']+8.5
};
this['dispPinYPos']=this['pos']['y']-5.5;
this['dispPinXOffset']=this['dispSliderPos']['x']-0xc;

},'update':function(){
if(this['isClicked']){
var _0x4266f5=ig['ua']['mobile']?ig['game']['io']['getTouchesPos']()['x']:ig['game']['io']['getClickPos']()['x'],_0x4266f5=_0x4266f5-this['dispSliderPos']['x'];
this['updateValue'](_0x4266f5/this['dispSlider']['width']);

}
},'updateValue':function(_0x36fb17){
this['value']=_0x36fb17;
this['value']<this['minVal']?this['value']=this['minVal']:this['value']>this['maxVal']&&(this['value']=this['maxVal']);
this['boundSetter']&&this['boundSetter'](this['value']);

},'draw':function(){
if(this['visible']){
this['parent']();
var _0x4879b2=this['dispSlider']['width']*this['value'];
0x0>=_0x4879b2&&(_0x4879b2=0.000001);
this['dispContainer']['draw'](this['pos']['x'],this['pos']['y']);
this['dispSlider']['draw'](this['dispSliderPos']['x'],this['dispSliderPos']['y'],0x0,0x0,_0x4879b2,this['dispSlider']['height']);
this['dispPin']['draw'](_0x4879b2+this['dispPinXOffset'],this['dispPinYPos']);

}
},'kill':function(){
boundSetter=null;
this['parent']();

},'clicked':function(){
this['isClicked']=!0x0;

},'released':function(){
this['isClicked']=!0x1;

},'releasedOutside':function(){
this['released']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.popups.popup-confirmation')['requires']('game.utils.display.popup','game.utils.ui.slider')['defines'](function(){
EntityPopupConfirmation=ig['Popup']['extend']({
'lblMessage':null,'btnConfirm':null,'btnDecline':null,'callbackConfirm':null,'callbackDecline':null,'message':'','init':function(_0x29261e,_0x5a1969,_0x49dc91){
this['parent'](0x0,0x0,_0x49dc91);

},'setVisuals':function(){
this['parent']();
var _0x34c643=ig['game']['spawnEntity'](EntityImage,0x1e0,0xdc,{
'imgPath':'media/graphics/game/generic/messagebox.png','zIndex':0x3f2
});
_0x34c643['setHorizontalAlign'](EntityImageHorzAlign['center']);
_0x34c643['setVerticalAlign'](EntityImageVertAlign['middle']);
this['lblMessage']=new Label(this['message'],0x1b,'#f9d42c','L850-Slab',!0x0,293.6);
this['lblMessage']['place'](0x1e0,0xd2);
this['popupVisuals']['push'](_0x34c643);
this['popupVisuals']['push'](this['lblMessage']);

},'setButtons':function(){
var _0x16ef8a=this['confirmBtnClicked']['bind'](this);
this['btnConfirm']=ig['game']['spawnEntity'](EntityPlainButton,356.5,0x17a,{
'imgPath':'media/graphics/game/generic/acceptbutton.png','callbackClick':_0x16ef8a
});
_0x16ef8a=this['declineBtnClicked']['bind'](this);
this['btnDecline']=ig['game']['spawnEntity'](EntityPlainButton,496.5,0x17a,{
'imgPath':'media/graphics/game/generic/declinebutton.png','callbackClick':_0x16ef8a
});
this['popupUI']['push'](this['btnConfirm']);
this['popupUI']['push'](this['btnDecline']);
this['parent']();

},'update':function(){

},'draw':function(){
this['parent']();
this['lblMessage']['draw']();

},'confirmBtnClicked':function(){
this['callbackConfirm']&&this['callbackConfirm']();
this['kill']();

},'declineBtnClicked':function(){
this['callbackDecline']&&this['callbackDecline']();
this['kill']();

},'kill':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.sprite-sheets')['defines'](function(){
spriteSheets={
'castleParts':{
'frames':{
'castle_parts_0_1':{
'frame':{
'x':0x1f0,'y':0x254,'w':0x28,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x15
},'scale':0x1
},'castle_parts_0_2':{
'frame':{
'x':0x198,'y':0x254,'w':0x28,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x15
},'scale':0x1
},'castle_parts_0_3':{
'frame':{
'x':0x1cb,'y':0x58,'w':0x28,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x15
},'scale':0x1
},'castle_parts_0_4':{
'frame':{
'x':0x1f7,'y':0x58,'w':0x28,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x15
},'scale':0x1
},'castle_parts_0_5':{
'frame':{
'x':0x204,'y':0x14c,'w':0x28,'h':0x27,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x27
},'scale':0x1
},'castle_parts_0_6':{
'frame':{
'x':0x204,'y':0x176,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_7':{
'frame':{
'x':0x204,'y':0x1a2,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_8':{
'frame':{
'x':0x20b,'y':0xc8,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_9':{
'frame':{
'x':0x20b,'y':0x9c,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_10':{
'frame':{
'x':0x204,'y':0xf4,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_11':{
'frame':{
'x':0x204,'y':0x120,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_12':{
'frame':{
'x':0x205,'y':0x0,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_13':{
'frame':{
'x':0x1f0,'y':0x1fc,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_14':{
'frame':{
'x':0x1df,'y':0x9c,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_15':{
'frame':{
'x':0x0,'y':0xb2,'w':0x50,'h':0x50,'ox':0x0,'oy':0x0
},'size':{
'w':0x50,'h':0x51
},'scale':0x1
},'castle_parts_0_16':{
'frame':{
'x':0x54,'y':0x203,'w':0x50,'h':0x50,'ox':0x0,'oy':0x0
},'size':{
'w':0x50,'h':0x51
},'scale':0x1
},'castle_parts_0_17':{
'frame':{
'x':0x54,'y':0x1ae,'w':0x50,'h':0x50,'ox':0x0,'oy':0x0
},'size':{
'w':0x50,'h':0x52
},'scale':0x1
},'castle_parts_0_18':{
'frame':{
'x':0x1ac,'y':0x14c,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_19':{
'frame':{
'x':0x1ac,'y':0x178,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_20':{
'frame':{
'x':0x1f0,'y':0x228,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_21':{
'frame':{
'x':0x1ac,'y':0x120,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_22':{
'frame':{
'x':0x1f1,'y':0x70,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_23':{
'frame':{
'x':0x154,'y':0x178,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_24':{
'frame':{
'x':0x16c,'y':0x1d0,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_25':{
'frame':{
'x':0x154,'y':0x1a4,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_26':{
'frame':{
'x':0xd6,'y':0xd4,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_27':{
'frame':{
'x':0xfc,'y':0x1dc,'w':0x14,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x15
},'scale':0x1
},'castle_parts_0_28':{
'frame':{
'x':0x223,'y':0x58,'w':0x14,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x15
},'scale':0x1
},'castle_parts_0_29':{
'frame':{
'x':0x235,'y':0x70,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_0_30':{
'frame':{
'x':0x223,'y':0x2c,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_0_31':{
'frame':{
'x':0x1d8,'y':0x14c,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_32':{
'frame':{
'x':0x21c,'y':0x1fa,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_0_33':{
'frame':{
'x':0x21c,'y':0x252,'w':0x14,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x15
},'scale':0x1
},'castle_parts_0_34':{
'frame':{
'x':0x1d9,'y':0x0,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_35':{
'frame':{
'x':0x1cb,'y':0x2c,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_36':{
'frame':{
'x':0x16c,'y':0x254,'w':0x28,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x15
},'scale':0x1
},'castle_parts_0_37':{
'frame':{
'x':0x1c4,'y':0x228,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_38':{
'frame':{
'x':0x1c4,'y':0x1fc,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_39':{
'frame':{
'x':0x1c5,'y':0x70,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_0_40':{
'frame':{
'x':0x19f,'y':0x58,'w':0x28,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x15
},'scale':0x1
},'castle_parts_1_1':{
'frame':{
'x':0xa8,'y':0x22a,'w':0x3c,'h':0x25,'ox':0x0,'oy':0x0
},'size':{
'w':0x3c,'h':0x25
},'scale':0x1
},'castle_parts_1_2':{
'frame':{
'x':0x1b3,'y':0xc8,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_1_3':{
'frame':{
'x':0xa8,'y':0x202,'w':0x3c,'h':0x25,'ox':0x0,'oy':0x0
},'size':{
'w':0x3c,'h':0x25
},'scale':0x1
},'castle_parts_1_4':{
'frame':{
'x':0x1ac,'y':0x1a4,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_1_5':{
'frame':{
'x':0x54,'y':0x15a,'w':0x50,'h':0x50,'ox':0x0,'oy':0x0
},'size':{
'w':0x50,'h':0x51
},'scale':0x1
},'castle_parts_1_6':{
'frame':{
'x':0x0,'y':0x106,'w':0x50,'h':0x50,'ox':0x0,'oy':0x0
},'size':{
'w':0x50,'h':0x51
},'scale':0x1
},'castle_parts_1_7':{
'frame':{
'x':0x54,'y':0x106,'w':0x50,'h':0x50,'ox':0x0,'oy':0x0
},'size':{
'w':0x50,'h':0x51
},'scale':0x1
},'castle_parts_1_8':{
'frame':{
'x':0x1ac,'y':0xf4,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_1_9':{
'frame':{
'x':0x1ad,'y':0x0,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_1_10':{
'frame':{
'x':0x19f,'y':0x2c,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_1_11':{
'frame':{
'x':0x198,'y':0x228,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_1_12':{
'frame':{
'x':0x198,'y':0x1fc,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_1_13':{
'frame':{
'x':0x199,'y':0x70,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_1_14':{
'frame':{
'x':0x154,'y':0x14c,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_1_15':{
'frame':{
'x':0x198,'y':0x1d0,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_1_16':{
'frame':{
'x':0x187,'y':0xc8,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_1_17':{
'frame':{
'x':0x187,'y':0x9c,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_1_18':{
'frame':{
'x':0x180,'y':0x1a4,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_1_19':{
'frame':{
'x':0x180,'y':0x178,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_1_20':{
'frame':{
'x':0x180,'y':0x14c,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_1_21':{
'frame':{
'x':0x180,'y':0x120,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_1_22':{
'frame':{
'x':0x180,'y':0xf4,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_1_23':{
'frame':{
'x':0x181,'y':0x0,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_1_24':{
'frame':{
'x':0x21c,'y':0x1ce,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_1_25':{
'frame':{
'x':0x23b,'y':0x2c,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_1_26':{
'frame':{
'x':0x248,'y':0xe0,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_1_27':{
'frame':{
'x':0x248,'y':0x10c,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_1_28':{
'frame':{
'x':0x248,'y':0x138,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_1_29':{
'frame':{
'x':0x248,'y':0x164,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_1_30':{
'frame':{
'x':0x15b,'y':0xb0,'w':0x28,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x15
},'scale':0x1
},'castle_parts_1_31':{
'frame':{
'x':0x234,'y':0x244,'w':0x14,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x15
},'scale':0x1
},'castle_parts_1_32':{
'frame':{
'x':0x248,'y':0x190,'w':0x14,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x15
},'scale':0x1
},'castle_parts_1_33':{
'frame':{
'x':0x24c,'y':0x200,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_1_34':{
'frame':{
'x':0x230,'y':0x164,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_1_35':{
'frame':{
'x':0x21c,'y':0x226,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_1_36':{
'frame':{
'x':0x230,'y':0x10c,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_1_37':{
'frame':{
'x':0x230,'y':0xf4,'w':0x14,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x15
},'scale':0x1
},'castle_parts_1_38':{
'frame':{
'x':0xd0,'y':0x2c,'w':0x14,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x15
},'scale':0x1
},'castle_parts_1_39':{
'frame':{
'x':0x140,'y':0x22a,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_1_40':{
'frame':{
'x':0x140,'y':0x1fe,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_1_41':{
'frame':{
'x':0x140,'y':0x1d2,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_2_1':{
'frame':{
'x':0x141,'y':0x84,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_2_2':{
'frame':{
'x':0x234,'y':0x218,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_2_3':{
'frame':{
'x':0xba,'y':0x8a,'w':0x28,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x15
},'scale':0x1
},'castle_parts_2_4':{
'frame':{
'x':0x12f,'y':0xb0,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_2_5':{
'frame':{
'x':0x128,'y':0x1a6,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_2_6':{
'frame':{
'x':0x128,'y':0x17a,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_2_7':{
'frame':{
'x':0x128,'y':0x14e,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_2_8':{
'frame':{
'x':0x128,'y':0x122,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_2_9':{
'frame':{
'x':0x128,'y':0xf6,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_2_10':{
'frame':{
'x':0x129,'y':0x0,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_2_11':{
'frame':{
'x':0x11b,'y':0x58,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_2_12':{
'frame':{
'x':0x11b,'y':0x2c,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_2_13':{
'frame':{
'x':0x115,'y':0x84,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_2_14':{
'frame':{
'x':0x234,'y':0x200,'w':0x14,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x15
},'scale':0x1
},'castle_parts_2_15':{
'frame':{
'x':0xe9,'y':0xb6,'w':0x14,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x15
},'scale':0x1
},'castle_parts_2_16':{
'frame':{
'x':0x231,'y':0x0,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_2_17':{
'frame':{
'x':0x230,'y':0x138,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_2_18':{
'frame':{
'x':0xa8,'y':0x252,'w':0x28,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x15
},'scale':0x1
},'castle_parts_2_19':{
'frame':{
'x':0xa9,'y':0xd4,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_2_20':{
'frame':{
'x':0xfc,'y':0x184,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_2_21':{
'frame':{
'x':0x147,'y':0x44,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_2_22':{
'frame':{
'x':0x155,'y':0x0,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_2_23':{
'frame':{
'x':0x154,'y':0x120,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_2_24':{
'frame':{
'x':0x154,'y':0xf4,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_2_25':{
'frame':{
'x':0x55,'y':0xb2,'w':0x50,'h':0x50,'ox':0x0,'oy':0x0
},'size':{
'w':0x50,'h':0x51
},'scale':0x1
},'castle_parts_2_26':{
'frame':{
'x':0xa8,'y':0x1ae,'w':0x50,'h':0x50,'ox':0x0,'oy':0x0
},'size':{
'w':0x50,'h':0x51
},'scale':0x1
},'castle_parts_2_27':{
'frame':{
'x':0x7c,'y':0x0,'w':0x50,'h':0x50,'ox':0x0,'oy':0x0
},'size':{
'w':0x50,'h':0x51
},'scale':0x1
},'castle_parts_3_1':{
'frame':{
'x':0x0,'y':0x54,'w':0x63,'h':0x5b,'ox':0x0,'oy':0x0
},'size':{
'w':0x63,'h':0x5b
},'scale':0x1
},'castle_parts_3_2':{
'frame':{
'x':0xa8,'y':0x106,'w':0x50,'h':0x50,'ox':0x0,'oy':0x0
},'size':{
'w':0x50,'h':0x51
},'scale':0x1
},'castle_parts_3_3':{
'frame':{
'x':0xe8,'y':0x202,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_3_4':{
'frame':{
'x':0x114,'y':0x1dc,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_3_5':{
'frame':{
'x':0xa8,'y':0x15a,'w':0x50,'h':0x50,'ox':0x0,'oy':0x0
},'size':{
'w':0x50,'h':0x51
},'scale':0x1
},'castle_parts_3_6':{
'frame':{
'x':0xe8,'y':0x22e,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_3_7':{
'frame':{
'x':0xef,'y':0x58,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_3_8':{
'frame':{
'x':0xfc,'y':0x158,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_3_9':{
'frame':{
'x':0xfc,'y':0x1b0,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_3_10':{
'frame':{
'x':0x66,'y':0x54,'w':0x50,'h':0x50,'ox':0x0,'oy':0x0
},'size':{
'w':0x50,'h':0x51
},'scale':0x1
},'castle_parts_3_11':{
'frame':{
'x':0x103,'y':0xb6,'w':0x28,'h':0x3c,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x3d
},'scale':0x1
},'castle_parts_3_12':{
'frame':{
'x':0xe9,'y':0x8a,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_3_13':{
'frame':{
'x':0xba,'y':0x54,'w':0x32,'h':0x33,'ox':0x0,'oy':0x0
},'size':{
'w':0x32,'h':0x33
},'scale':0x1
},'castle_parts_3_14':{
'frame':{
'x':0xef,'y':0x2c,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_3_15':{
'frame':{
'x':0xfd,'y':0x0,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_3_16':{
'frame':{
'x':0x114,'y':0x208,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_3_17':{
'frame':{
'x':0x114,'y':0x234,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_3_18':{
'frame':{
'x':0xfc,'y':0x100,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_3_19':{
'frame':{
'x':0x147,'y':0x2c,'w':0x28,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x15
},'scale':0x1
},'castle_parts_3_20':{
'frame':{
'x':0x230,'y':0x190,'w':0x14,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x15
},'scale':0x1
},'castle_parts_3_21':{
'frame':{
'x':0x234,'y':0x1a8,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_3_22':{
'frame':{
'x':0x234,'y':0x1d4,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_3_23':{
'frame':{
'x':0x249,'y':0x0,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_3_24':{
'frame':{
'x':0xfc,'y':0x12c,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_3_25':{
'frame':{
'x':0x23b,'y':0x58,'w':0x14,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x15
},'scale':0x1
},'castle_parts_3_26':{
'frame':{
'x':0x12f,'y':0xdc,'w':0x28,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x15
},'scale':0x1
},'castle_parts_4_1':{
'frame':{
'x':0x21d,'y':0x70,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_4_2':{
'frame':{
'x':0x24c,'y':0x1d4,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_4_3':{
'frame':{
'x':0x24c,'y':0x1a8,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_4_4':{
'frame':{
'x':0xa9,'y':0xa8,'w':0x3c,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x3c,'h':0x29
},'scale':0x1
},'castle_parts_4_5':{
'frame':{
'x':0x0,'y':0x0,'w':0x79,'h':0x50,'ox':0x0,'oy':0x0
},'size':{
'w':0x79,'h':0x51
},'scale':0x1
},'castle_parts_4_6':{
'frame':{
'x':0x15b,'y':0xc8,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_4_7':{
'frame':{
'x':0x16c,'y':0x1fc,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_4_8':{
'frame':{
'x':0x16c,'y':0x228,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_4_9':{
'frame':{
'x':0x16d,'y':0x70,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_4_10':{
'frame':{
'x':0x173,'y':0x2c,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_4_11':{
'frame':{
'x':0x1f0,'y':0x1d0,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_4_12':{
'frame':{
'x':0x237,'y':0xc8,'w':0x14,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x15
},'scale':0x1
},'castle_parts_4_13':{
'frame':{
'x':0x237,'y':0x9c,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_parts_4_14':{
'frame':{
'x':0x1df,'y':0xc8,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_4_15':{
'frame':{
'x':0x173,'y':0x58,'w':0x28,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x15
},'scale':0x1
},'castle_parts_4_16':{
'frame':{
'x':0x1c4,'y':0x254,'w':0x28,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x15
},'scale':0x1
},'castle_parts_4_17':{
'frame':{
'x':0x0,'y':0x15a,'w':0x50,'h':0x50,'ox':0x0,'oy':0x0
},'size':{
'w':0x50,'h':0x51
},'scale':0x1
},'castle_parts_4_18':{
'frame':{
'x':0x0,'y':0x1ae,'w':0x50,'h':0x50,'ox':0x0,'oy':0x0
},'size':{
'w':0x50,'h':0x52
},'scale':0x1
},'castle_parts_4_19':{
'frame':{
'x':0x0,'y':0x203,'w':0x50,'h':0x50,'ox':0x0,'oy':0x0
},'size':{
'w':0x50,'h':0x51
},'scale':0x1
},'castle_parts_4_20':{
'frame':{
'x':0x1b3,'y':0x9c,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_4_21':{
'frame':{
'x':0xd0,'y':0x0,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_4_22':{
'frame':{
'x':0x1c4,'y':0x1d0,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_4_23':{
'frame':{
'x':0x1d8,'y':0xf4,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_5_1':{
'frame':{
'x':0x1f7,'y':0x2c,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_5_2':{
'frame':{
'x':0x1d8,'y':0x1a4,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_5_3':{
'frame':{
'x':0x1d8,'y':0x120,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_parts_5_4':{
'frame':{
'x':0x1d8,'y':0x178,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
}
},'meta':{
'image':'media/graphics/game/screeningame/castleparts.png','size':{
'w':0x264,'h':0x26c
}
}
},'castleObjects':{
'frames':{
'castle_objects_0_01':{
'frame':{
'x':0x2c,'y':0xa8,'w':0x28,'h':0x3c,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x3d
},'scale':0x1
},'castle_objects_0_02':{
'frame':{
'x':0x2c,'y':0x7c,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_objects_0_03':{
'frame':{
'x':0x0,'y':0xec,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x28
},'scale':0x1
},'castle_objects_0_04':{
'frame':{
'x':0x0,'y':0xad,'w':0x28,'h':0x3c,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x3c
},'scale':0x1
},'castle_objects_0_05':{
'frame':{
'x':0x0,'y':0x56,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x28
},'scale':0x1
},'castle_objects_0_06':{
'frame':{
'x':0x2c,'y':0x3e,'w':0x28,'h':0x3b,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x3b
},'scale':0x1
},'castle_objects_0_07':{
'frame':{
'x':0x58,'y':0x4d,'w':0x18,'h':0x3c,'ox':0x0,'oy':0x0
},'size':{
'w':0x18,'h':0x3c
},'scale':0x1
},'castle_objects_0_08':{
'frame':{
'x':0x101,'y':0x84,'w':0x10,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x10,'h':0x29
},'scale':0x1
},'castle_objects_0_09':{
'frame':{
'x':0x0,'y':0x0,'w':0x2b,'h':0x3b,'ox':0x0,'oy':0x0
},'size':{
'w':0x2b,'h':0x3b
},'scale':0x1
},'castle_objects_0_10':{
'frame':{
'x':0x2e,'y':0x0,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_objects_0_11':{
'frame':{
'x':0x0,'y':0x3e,'w':0x28,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x15
},'scale':0x1
},'castle_objects_0_12':{
'frame':{
'x':0xa5,'y':0xba,'w':0x14,'h':0x14,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x15
},'scale':0x1
},'castle_objects_0_13':{
'frame':{
'x':0x8f,'y':0x2c,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_objects_0_14':{
'frame':{
'x':0xa6,'y':0x58,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_objects_0_15':{
'frame':{
'x':0x8d,'y':0xc3,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_objects_0_16':{
'frame':{
'x':0x8f,'y':0x0,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_objects_0_17':{
'frame':{
'x':0x8d,'y':0x97,'w':0x14,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x29
},'scale':0x1
},'castle_objects_0_18':{
'frame':{
'x':0x2c,'y':0xe8,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_objects_0_19':{
'frame':{
'x':0x0,'y':0x81,'w':0x28,'h':0x28,'ox':0x0,'oy':0x0
},'size':{
'w':0x28,'h':0x29
},'scale':0x1
},'castle_objects_1_01':{
'frame':{
'x':0xd5,'y':0x46,'w':0x13,'h':0x22,'ox':0x0,'oy':0x0
},'size':{
'w':0x13,'h':0x22
},'scale':0x1
},'castle_objects_1_02':{
'frame':{
'x':0xd4,'y':0x84,'w':0x14,'h':0x22,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x22
},'scale':0x1
},'castle_objects_1_03':{
'frame':{
'x':0x100,'y':0xeb,'w':0x12,'h':0x1c,'ox':0x0,'oy':0x0
},'size':{
'w':0x12,'h':0x1c
},'scale':0x1
},'castle_objects_1_04':{
'frame':{
'x':0xd5,'y':0x26,'w':0x13,'h':0x1d,'ox':0x0,'oy':0x0
},'size':{
'w':0x13,'h':0x1d
},'scale':0x1
},'castle_objects_1_05':{
'frame':{
'x':0x58,'y':0xaf,'w':0x18,'h':0x21,'ox':0x0,'oy':0x0
},'size':{
'w':0x18,'h':0x21
},'scale':0x1
},'castle_objects_1_06':{
'frame':{
'x':0x58,'y':0xf7,'w':0x18,'h':0x21,'ox':0x0,'oy':0x0
},'size':{
'w':0x18,'h':0x21
},'scale':0x1
},'castle_objects_1_07':{
'frame':{
'x':0xd4,'y':0xa9,'w':0x14,'h':0x20,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x20
},'scale':0x1
},'castle_objects_1_08':{
'frame':{
'x':0xec,'y':0x0,'w':0x12,'h':0x20,'ox':0x0,'oy':0x0
},'size':{
'w':0x12,'h':0x20
},'scale':0x1
},'castle_objects_1_09':{
'frame':{
'x':0xd4,'y':0xec,'w':0x14,'h':0x23,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x23
},'scale':0x1
},'castle_objects_1_10':{
'frame':{
'x':0xd4,'y':0xcc,'w':0x14,'h':0x1d,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x1d
},'scale':0x1
},'castle_objects_1_11':{
'frame':{
'x':0x101,'y':0x43,'w':0x12,'h':0x1d,'ox':0x0,'oy':0x0
},'size':{
'w':0x12,'h':0x1d
},'scale':0x1
},'castle_objects_1_12':{
'frame':{
'x':0xd5,'y':0x0,'w':0x14,'h':0x23,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x23
},'scale':0x1
},'castle_objects_1_13':{
'frame':{
'x':0xa5,'y':0xf8,'w':0x14,'h':0x20,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x20
},'scale':0x1
},'castle_objects_1_14':{
'frame':{
'x':0x73,'y':0xb8,'w':0x17,'h':0x1e,'ox':0x0,'oy':0x0
},'size':{
'w':0x17,'h':0x1e
},'scale':0x1
},'castle_objects_1_15':{
'frame':{
'x':0x100,'y':0xcb,'w':0x12,'h':0x1d,'ox':0x0,'oy':0x0
},'size':{
'w':0x12,'h':0x1d
},'scale':0x1
},'castle_objects_1_16':{
'frame':{
'x':0xeb,'y':0xcb,'w':0x12,'h':0x1d,'ox':0x0,'oy':0x0
},'size':{
'w':0x12,'h':0x1d
},'scale':0x1
},'castle_objects_1_17':{
'frame':{
'x':0xbe,'y':0x1e,'w':0x14,'h':0x21,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x21
},'scale':0x1
},'castle_objects_1_18':{
'frame':{
'x':0xbd,'y':0xef,'w':0x14,'h':0x20,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x20
},'scale':0x1
},'castle_objects_1_19':{
'frame':{
'x':0xbd,'y':0xcc,'w':0x14,'h':0x20,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x20
},'scale':0x1
},'castle_objects_1_20':{
'frame':{
'x':0xbd,'y':0xa9,'w':0x14,'h':0x20,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x20
},'scale':0x1
},'castle_objects_1_21':{
'frame':{
'x':0x73,'y':0x8f,'w':0x17,'h':0x26,'ox':0x0,'oy':0x0
},'size':{
'w':0x17,'h':0x26
},'scale':0x1
},'castle_objects_1_22':{
'frame':{
'x':0x58,'y':0xd3,'w':0x18,'h':0x21,'ox':0x0,'oy':0x0
},'size':{
'w':0x18,'h':0x21
},'scale':0x1
},'castle_objects_1_23':{
'frame':{
'x':0xeb,'y':0xeb,'w':0x12,'h':0x1e,'ox':0x0,'oy':0x0
},'size':{
'w':0x12,'h':0x1e
},'scale':0x1
},'castle_objects_1_24':{
'frame':{
'x':0xeb,'y':0x49,'w':0x13,'h':0x1e,'ox':0x0,'oy':0x0
},'size':{
'w':0x13,'h':0x1e
},'scale':0x1
},'castle_objects_1_25':{
'frame':{
'x':0xa7,'y':0x1e,'w':0x14,'h':0x22,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x22
},'scale':0x1
},'castle_objects_1_26':{
'frame':{
'x':0x76,'y':0x28,'w':0x16,'h':0x20,'ox':0x0,'oy':0x0
},'size':{
'w':0x16,'h':0x20
},'scale':0x1
},'castle_objects_1_27':{
'frame':{
'x':0xbe,'y':0x64,'w':0x14,'h':0x1d,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x1d
},'scale':0x1
},'castle_objects_1_28':{
'frame':{
'x':0xa5,'y':0x97,'w':0x14,'h':0x20,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x20
},'scale':0x1
},'castle_objects_1_29':{
'frame':{
'x':0xbd,'y':0x84,'w':0x14,'h':0x22,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x22
},'scale':0x1
},'castle_objects_1_30':{
'frame':{
'x':0x59,'y':0x0,'w':0x18,'h':0x22,'ox':0x0,'oy':0x0
},'size':{
'w':0x18,'h':0x22
},'scale':0x1
},'castle_objects_1_31':{
'frame':{
'x':0xeb,'y':0x6a,'w':0x13,'h':0x1c,'ox':0x0,'oy':0x0
},'size':{
'w':0x13,'h':0x1c
},'scale':0x1
},'castle_objects_1_32':{
'frame':{
'x':0x101,'y':0x63,'w':0x12,'h':0x1e,'ox':0x0,'oy':0x0
},'size':{
'w':0x12,'h':0x1e
},'scale':0x1
},'castle_objects_1_33':{
'frame':{
'x':0xeb,'y':0x89,'w':0x13,'h':0x20,'ox':0x0,'oy':0x0
},'size':{
'w':0x13,'h':0x20
},'scale':0x1
},'castle_objects_1_34':{
'frame':{
'x':0xeb,'y':0x26,'w':0x13,'h':0x20,'ox':0x0,'oy':0x0
},'size':{
'w':0x13,'h':0x20
},'scale':0x1
},'castle_objects_1_35':{
'frame':{
'x':0x73,'y':0xd9,'w':0x17,'h':0x1f,'ox':0x0,'oy':0x0
},'size':{
'w':0x17,'h':0x1f
},'scale':0x1
},'castle_objects_1_36':{
'frame':{
'x':0x101,'y':0x0,'w':0x12,'h':0x20,'ox':0x0,'oy':0x0
},'size':{
'w':0x12,'h':0x20
},'scale':0x1
},'castle_objects_1_37':{
'frame':{
'x':0x74,'y':0x0,'w':0x17,'h':0x26,'ox':0x0,'oy':0x0
},'size':{
'w':0x17,'h':0x26
},'scale':0x1
},'castle_objects_1_38':{
'frame':{
'x':0x58,'y':0x8c,'w':0x18,'h':0x20,'ox':0x0,'oy':0x0
},'size':{
'w':0x18,'h':0x20
},'scale':0x1
},'castle_objects_1_39':{
'frame':{
'x':0x73,'y':0xfb,'w':0x16,'h':0x1d,'ox':0x0,'oy':0x0
},'size':{
'w':0x16,'h':0x1d
},'scale':0x1
},'castle_objects_1_40':{
'frame':{
'x':0x101,'y':0x23,'w':0x12,'h':0x1d,'ox':0x0,'oy':0x0
},'size':{
'w':0x12,'h':0x1d
},'scale':0x1
},'castle_objects_1_41':{
'frame':{
'x':0x8d,'y':0xef,'w':0x14,'h':0x23,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x23
},'scale':0x1
},'castle_objects_1_42':{
'frame':{
'x':0xa5,'y':0xd2,'w':0x14,'h':0x23,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x23
},'scale':0x1
},'castle_objects_1_43':{
'frame':{
'x':0x8d,'y':0x6d,'w':0x16,'h':0x27,'ox':0x0,'oy':0x0
},'size':{
'w':0x16,'h':0x27
},'scale':0x1
},'castle_objects_1_44':{
'frame':{
'x':0x73,'y':0x4d,'w':0x18,'h':0x1d,'ox':0x0,'oy':0x0
},'size':{
'w':0x18,'h':0x1d
},'scale':0x1
},'castle_objects_1_45':{
'frame':{
'x':0xa7,'y':0x0,'w':0x14,'h':0x1b,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x1b
},'scale':0x1
},'castle_objects_1_46':{
'frame':{
'x':0xeb,'y':0xac,'w':0x13,'h':0x1c,'ox':0x0,'oy':0x0
},'size':{
'w':0x13,'h':0x1c
},'scale':0x1
},'castle_objects_1_47':{
'frame':{
'x':0xbe,'y':0x42,'w':0x14,'h':0x1f,'ox':0x0,'oy':0x0
},'size':{
'w':0x14,'h':0x1f
},'scale':0x1
},'castle_objects_1_48':{
'frame':{
'x':0x58,'y':0x2c,'w':0x1b,'h':0x1e,'ox':0x0,'oy':0x0
},'size':{
'w':0x1b,'h':0x1e
},'scale':0x1
},'castle_objects_1_49':{
'frame':{
'x':0x73,'y':0x6d,'w':0x17,'h':0x1f,'ox':0x0,'oy':0x0
},'size':{
'w':0x17,'h':0x1f
},'scale':0x1
}
},'meta':{
'image':'media/graphics/game/screeningame/castleobjects.png','size':{
'w':0x116,'h':0x11b
}
}
}
};

});
ig['baked']=!0x0;
ig['module']('game.utils.display.spriteimage')['requires']('game.utils.display.image','game.sprite-sheets')['defines'](function(){
EntitySpriteImage=EntityImage['extend']({
'gravityFactor':0x0,'imgPath':'','imgReady':!0x1,'visible':!0x0,'horzAlign':EntityImageHorzAlign['left'],'vertAlign':EntityImageVertAlign['top'],'mask':null,'alpha':0x1,'spriteImage':null,'spritesheet':null,'spriteID':null,'scale':{
'x':0x1,'y':0x1
},'init':function(_0x7b7ac3,_0x4b0b2d,_0x127c9a){
this['parent'](_0x7b7ac3,_0x4b0b2d,_0x127c9a);

},'setVisual':function(){
if(!this['imgReady']){
var _0x5a552f=spriteSheets[this['spritesheet']];
_0x5a552f?(this['spriteImage']=new ig['Image'](_0x5a552f['meta']['image']),this['spriteImage']['loaded']&&((_0x5a552f=_0x5a552f['frames'][this['spriteID']])?(this['fr']=_0x5a552f['frame'],this['imgReady']=!0x0,this['size']={
'x':this['fr']['w'],'y':this['fr']['h']
},this['_size']={
'x':this['fr']['w'],'y':this['fr']['h']
},this['setHorizontalAlign'](this['horzAlign']),this['setVerticalAlign'](this['vertAlign'])):console['warn'](this['spriteID']+'\x20not\x20found\x20in\x20'+this['spritesheet']+'\x20spritesheet'))):console['warn'](this['spritesheet']+'\x20spritesheet\x20not\x20found');

}
},'changeImage':function(_0x321019,_0x46aee3){
if(_0x321019&&''!=_0x321019){
this['spriteID']=_0x321019;
if(_0x46aee3||''==_0x46aee3)this['spritesheet']=_0x46aee3;
this['fr']=this['spriteImage']=null;
this['imgReady']=!0x1;
this['setVisual']();

}
},'draw':function(){
this['setVisual']();
if(this['imgReady']&&this['visible'])if(this['mask']||0x1!=this['alpha']){
var _0x21d889=ig['system']['context'];
_0x21d889['save']();
0x1!=this['alpha']&&(_0x21d889['globalAlpha']=this['alpha']);
this['mask']&&(_0x21d889['beginPath'](),_0x21d889['rect'](this['mask']['x']?this['mask']['x']:0x0,this['mask']['y']?this['mask']['y']:0x0,this['mask']['width']?this['mask']['width']:ig['system']['width'],this['mask']['height']?this['mask']['height']:ig['system']['height']),_0x21d889['clip']());
this['drawSprite']();
_0x21d889['restore']();

}else this['drawSprite']();

},'drawSprite':function(){
ig['system']['context']['drawImage'](this['spriteImage']['data'],this['fr']['x'],this['fr']['y'],this['fr']['w'],this['fr']['h'],this['pos']['x']-this['offset']['x'],this['pos']['y']-this['offset']['y'],this['fr']['w']*this['scale']['x'],this['fr']['h']*this['scale']['y']);

},'setHorizontalAlign':function(_0x52f6ae){
this['horzAlign']=_0x52f6ae;
if(this['imgReady']){
switch(_0x52f6ae){
case'LEFT':this['offset']['x']=0x0;
break;
case'RIGHT':this['offset']['x']=this['fr']['w'];
break;
default:this['horzAlign']=EntityImageHorzAlign['center'],this['offset']['x']=0.5*this['fr']['w'];

}this['_offset']['x']=this['offset']['x'];

}
},'setVerticalAlign':function(_0x82f965){
this['vertAlign']=_0x82f965;
if(this['imgReady']){
switch(_0x82f965){
case'TOP':this['offset']['y']=0x0;
break;
case'BOTTOM':this['offset']['y']=this['fr']['h'];
break;
default:this['vertAlign']=EntityImageVertAlign['center'],this['offset']['y']=0.5*this['fr']['h'];

}this['_offset']['y']=this['offset']['y'];

}
},'setScale':function(_0x5593bf,_0x9e0aa8){
var _0x49c433=this['size']['x'],_0x188362=this['size']['y'];
this['scale']['x']=_0x5593bf||this['scale']['x'];
this['scale']['y']=_0x9e0aa8||this['scale']['y'];
this['_scale']['x']=this['scale']['x']/ ig['system']['scale'];
this['_scale']['y']=this['scale']['y']/ ig['system']['scale'];
this['offset']['x']=this['_offset']['x']*this['_scale']['x'];
this['offset']['y']=this['_offset']['y']*this['_scale']['y'];
this['size']['x']=this['_size']['x']*this['_scale']['x'];
this['size']['y']=this['_size']['y']*this['_scale']['y'];
this['pos']['x']+=(_0x49c433-this['size']['x'])/0x2;
this['pos']['y']+=(_0x188362-this['size']['y'])/0x2;

}
});

});
ig['baked']=!0x0;
ig['module']('game.utils.display.screen')['requires']('game.utils.flags','impact.entity','game.utils.display.image','game.entities.buttons.button','game.utils.ui.plainbutton','game.utils.display.label','game.utils.display.popup','game.entities.popups.popup-confirmation','game.utils.display.spriteimage')['defines'](function(){
ig['Screen']=ig['Entity']['extend']({
'gravityFactor':0x0,'bg':null,'bgPath':'media/graphics/game/generic/genericbg.png','zIndex':0x3e7,'screenVisuals':[],'screenButtons':[],'buttonsEnabled':!0x0,'pointer':null,'init':function(_0x31bd53){
this['parent'](0x0,0x0,_0x31bd53);
this['setVisuals']();
this['setButtons']();
this['pointer']=ig['game']['spawnEntity'](EntityPointerSelector,0x32,0x32);

},'setVisuals':function(){
this['bg']=ig['game']['spawnEntity'](EntityImage,0x0,0x0,{
'imgPath':this['bgPath'],'zIndex':-0x1
});
this['screenVisuals']['push'](this['bg']);

},'setButtons':function(){
this['enableButtons']();

},'update':function(){
ig['globalFlags']['popupClosing']&&(this['enableButtons'](),ig['globalFlags']['popupClosing']=!0x1);

},'draw':function(){
this['parent']();
this['pointer']['draw']();

},'showPopup':function(_0xa3a763,_0x45163b){
ig['game']['spawnEntity'](_0xa3a763,0x0,0x0,_0x45163b);
this['disableButtons']();

},'enableButtons':function(){
if(!this['buttonsEnabled']){
for(var _0x2d5898=this['screenButtons']['length'],_0x237278=0x0;
_0x237278<_0x2d5898;
_0x237278++){
var _0x360314=this['screenButtons'][_0x237278];
_0x360314['enabled']=!0x0;
_0x360314['visible']=!0x0;

}this['buttonsEnabled']=!0x0;

}
},'disableButtons':function(){
if(this['buttonsEnabled']){
for(var _0x3cea9d=this['screenButtons']['length'],_0x9ff871=0x0;
_0x9ff871<_0x3cea9d;
_0x9ff871++){
var _0x3889e8=this['screenButtons'][_0x9ff871];
_0x3889e8['enabled']=!0x1;
_0x3889e8['visible']=!0x1;

}this['buttonsEnabled']=!0x1;

}
},'changeScreen':function(_0x23d822){
if(_0x23d822)if(isNaN(_0x23d822))if('object'==typeof _0x23d822)ig['game']['director']['loadLevel'](_0x23d822);
else{
console['log']('Invalid\x20Screen');
return;

}else ig['game']['director']['loadLevel'](_0x23d822);
else ig['game']['director']['nextLevel']();
this['kill']();

},'kill':function(){
for(;
0x0<this['screenVisuals']['length'];
){
var _0xe9f912=this['screenVisuals']['pop']();
_0xe9f912&&_0xe9f912['kill']&&_0xe9f912['kill']();

}for(;
0x0<this['screenButtons']['length'];
)(_0xe9f912=this['screenButtons']['pop']())&&_0xe9f912['kill']&&_0xe9f912['kill']();
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.popups.popup-settings')['requires']('game.utils.display.popup','game.utils.ui.slider')['defines'](function(){
EntityPopupSettings=ig['Popup']['extend']({
'hasHomeButton':!0x1,'lblHeader':null,'btnHome':null,'btnConfirm':null,'sldBGM':null,'sldSFX':null,'callbackConfirm':null,'init':function(_0xcefeb4,_0x1b74c5,_0xd712bd){
this['parent'](0x0,0x0,_0xd712bd);
this['sldBGM']['updateValue'](ig['game']['load']('music'));
this['sldSFX']['updateValue'](ig['game']['load']('sound'));

},'setVisuals':function(){
this['parent']();
var _0x21614a=ig['game']['spawnEntity'](EntityImage,0x1e0,0x28,{
'imgPath':'media/graphics/game/generic/headercontainer.png','zIndex':0x3f2
});
_0x21614a['setHorizontalAlign'](EntityImageHorzAlign['center']);
this['lblHeader']=new Label(_STRINGS['Header']['Settings'],0x1e,'#f9d42c','L850-Slab');
this['lblHeader']['place'](0x1e0,0x28);
var _0x593459=ig['game']['spawnEntity'](EntityImage,0xe8,0xc8,{
'imgPath':'media/graphics/game/generic/bgmicon.png','zIndex':0x3f2
});
_0x593459['setHorizontalAlign'](EntityImageHorzAlign['center']);
var _0x197f1c=ig['game']['spawnEntity'](EntityImage,0xe8,277.5,{
'imgPath':'media/graphics/game/generic/sfxicon.png','zIndex':0x3f2
});
_0x197f1c['setHorizontalAlign'](EntityImageHorzAlign['center']);
this['popupVisuals']['push'](_0x21614a);
this['popupVisuals']['push'](this['lblHeader']);
this['popupVisuals']['push'](_0x593459);
this['popupVisuals']['push'](_0x197f1c);

},'setButtons':function(){
if(this['hasHomeButton']){
var _0x5c3aeb=this['homeBtnClicked']['bind'](this);
this['btnHome']=ig['game']['spawnEntity'](EntityPlainButton,42.5,42.5,{
'imgPath':'media/graphics/game/generic/homebutton.png','callbackClick':_0x5c3aeb
});
this['popupUI']['push'](this['btnHome']);

}_0x5c3aeb=this['confirmBtnClicked']['bind'](this);
this['btnConfirm']=ig['game']['spawnEntity'](EntityPlainButton,426.5,0x17a,{
'imgPath':'media/graphics/game/screentitle/playbutton.png','callbackClick':_0x5c3aeb
});
_0x5c3aeb=this['setBGMVolume']['bind'](this);
this['sldBGM']=ig['game']['spawnEntity'](EntitySlider,0x110,0xcd,{
'boundSetter':_0x5c3aeb
});
_0x5c3aeb=this['setSFXVolume']['bind'](this);
this['sldSFX']=ig['game']['spawnEntity'](EntitySlider,0x110,0x118,{
'boundSetter':_0x5c3aeb
});
this['popupUI']['push'](this['btnConfirm']);
this['popupUI']['push'](this['sldBGM']);
this['popupUI']['push'](this['sldSFX']);
this['parent']();

},'update':function(){

},'draw':function(){
this['parent']();
this['lblHeader']['draw']();

},'homeBtnClicked':function(){
this['kill']();
ig['game']['director']['jumpTo'](LevelTitlescreen);

},'confirmBtnClicked':function(){
this['callbackConfirm']&&this['callbackConfirm']();
this['kill']();

},'kill':function(){
this['parent']();

},'setBGMVolume':function(_0x58191b){
ig['soundHandler']['bgmPlayer']['volume'](_0x58191b);
ig['game']['save']('music',_0x58191b);

},'setSFXVolume':function(_0x472565){
ig['soundHandler']['sfxPlayer']['volume'](_0x472565);
ig['game']['save']('sound',_0x472565);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.screens.screen-title')['requires']('game.utils.display.screen','game.entities.popups.popup-settings')['defines'](function(){
EntityScreenTitle=ig['Screen']['extend']({
'btnPlay':null,'btnSettings':null,'btnMoreGames':null,'btnFullScreen':null,'init':function(){
this['parent'](0x0,0x0);

},'setVisuals':function(){
this['parent']();
var _0x512205=ig['game']['spawnEntity'](EntityImage,0x5b,0x14,{
'imgPath':'media/graphics/game/screentitle/castlebanner.png'
}),_0x2dd2a8=ig['game']['spawnEntity'](EntityImage,0x31f,0x14,{
'imgPath':'media/graphics/game/screentitle/castlebanner.png'
}),_0x56b09a=ig['game']['spawnEntity'](EntityImage,0x1e0,0x23,{
'imgPath':'media/graphics/game/screentitle/titlelogo.png'
});
_0x56b09a['setHorizontalAlign'](EntityImageHorzAlign['center']);
this['screenVisuals']['push'](_0x512205);
this['screenVisuals']['push'](_0x2dd2a8);
this['screenVisuals']['push'](_0x56b09a);

},'setButtons':function(){
this['btnMoreGames']=ig['game']['spawnEntity'](EntityButtonMoreGames,291.5,0x186);
var _0x43486d=this['playBtnClicked']['bind'](this);
this['btnPlay']=ig['game']['spawnEntity'](EntityPlainButton,426.5,0x17a,{
'imgPath':'media/graphics/game/screentitle/playbutton.png','callbackClick':_0x43486d
});
_0x43486d=this['settingsBtnClicked']['bind'](this);
this['btnSettings']=ig['game']['spawnEntity'](EntityPlainButton,583.5,0x186,{
'imgPath':'media/graphics/game/screentitle/settingbuttonbig.png','callbackClick':_0x43486d
});
this['screenButtons']['push'](this['btnPlay']);
this['screenButtons']['push'](this['btnSettings']);
this['parent']();
this['btnFullScreen']=ig['game']['spawnEntity'](ig['FullscreenButton'],42.5,42.5,{
'enterImage':new ig['Image']('media/graphics/game/screentitle/enter-fullscreen.png'),'exitImage':new ig['Image']('media/graphics/game/screentitle/exit-fullscreen.png')
});

},'playBtnClicked':function(){
this['changeScreen']();

},'settingsBtnClicked':function(){
this['btnFullScreen']['hide']();
var _0x47732a=this['settingsClosed']['bind'](this);
this['showPopup'](EntityPopupSettings,{
'hasHomeButton':!0x1,'callbackConfirm':_0x47732a
});

},'settingsClosed':function(){
this['btnFullScreen']['show']();

},'enableButtons':function(){
this['buttonsEnabled']||(this['btnMoreGames']['show'](),this['parent']());

},'disableButtons':function(){
this['buttonsEnabled']&&(this['btnMoreGames']['hide'](),this['parent']());

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.titlescreen')['requires']('impact.image','game.entities.screens.screen-title')['defines'](function(){
LevelTitlescreen={
'entities':[{
'type':'EntityScreenTitle','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.utils.iggamemethods')['requires']('impact.game')['defines'](function(){
ig['Game']['inject']({
'_deferredAdd':[],'addEntity':function(_0xc2449b){
if(!_0xc2449b)throw'Can\x27t\x20spawn\x20entity\x20null';
this['_deferredAdd']['push'](_0xc2449b);
return _0xc2449b;

},'update':function(){
this['parent']();
for(var _0x2bb66f=0x0;
_0x2bb66f<this['_deferredAdd']['length'];
_0x2bb66f++){
var _0x88b3c0=this['_deferredAdd'][_0x2bb66f];
this['entities']['push'](_0x88b3c0);
_0x88b3c0['name']&&(this['namedEntities'][_0x88b3c0['name']]=_0x88b3c0);
_0x88b3c0['_killed']=!0x1;

}this['_deferredAdd']=[];

}
});

});
ig['baked']=!0x0;
ig['module']('game.utils.display.container')['requires']('impact.game','game.utils.iggamemethods')['defines'](function(){
Container=ig['Class']['extend']({
'entities':[],'children':[],'x':0x0,'y':0x0,'scaleX':0x1,'scaleY':0x1,'visible':!0x0,'alpha':0x1,'init':function(_0x2320d7,_0x482b24,_0x5c3f43,_0x1450ef){
this['entities']=[];
this['x']=isNaN(_0x2320d7)?0x0:_0x2320d7;
this['y']=isNaN(_0x482b24)?0x0:_0x482b24;
this['scaleX']=isNaN(_0x5c3f43)?0x1:_0x5c3f43;
this['scaleY']=isNaN(_0x1450ef)?0x1:_0x1450ef;

},'update':function(){

},'addEntity':function(_0x57a218,_0x31327c,_0x75eb2,_0x596c5d){
_0x57a218=ig['game']['spawnEntity'](_0x57a218,this['x']+_0x31327c*this['scaleX'],this['y']+_0x75eb2*this['scaleY'],_0x596c5d);
_0x57a218['visible']=this['visible'];
_0x57a218['baseX']=_0x31327c;
_0x57a218['baseY']=_0x75eb2;
_0x57a218['alpha']=this['alpha'];
this['entities']['push']({
'obj':_0x57a218,'baseX':_0x31327c,'baseY':_0x75eb2,'scale':0x1
});
return _0x57a218;

},'addChild':function(_0xc1469a){
this['children']['push']({
'obj':_0xc1469a,'baseX':_0xc1469a['x'],'baseY':_0xc1469a['y']
});

},'updatePosition':function(_0x5878b3,_0x1186f2){
this['x']=isNaN(_0x5878b3)?0x0:_0x5878b3;
this['y']=isNaN(_0x1186f2)?0x0:_0x1186f2;
for(var _0x214f2e=this['entities']['length'],_0x57a153=0x0;
_0x57a153<_0x214f2e;
_0x57a153++){
var _0x4e930e=this['entities'][_0x57a153];
_0x4e930e&&(_0x4e930e['obj']['setScale']&&_0x4e930e['obj']['setScale'](this['scaleX']*_0x4e930e['scale'],this['scaleY']*_0x4e930e['scale']),_0x4e930e['obj']['pos']&&(_0x4e930e['obj']['pos']['x']=this['x']+_0x4e930e['baseX']*this['scaleX'],_0x4e930e['obj']['pos']['y']=this['y']+_0x4e930e['baseY']*this['scaleY']));

}_0x214f2e=this['children']['length'];
for(_0x57a153=0x0;
_0x57a153<_0x214f2e;
_0x57a153++)_0x4e930e=this['children'][_0x57a153],_0x4e930e['obj']['updatePosition'](this['x']+_0x4e930e['baseX']*this['scaleX'],this['y']+_0x4e930e['baseY']*this['scaleY']);

},'updateEntityBasePosition':function(_0x43d9b7,_0x13560c,_0xaf5e47){
for(var _0x3b424a=this['entities']['length'],_0x3da613=0x0;
_0x3da613<_0x3b424a;
_0x3da613++){
var _0x5f3540=this['entities'][_0x3da613];
_0x5f3540&&_0x5f3540['obj']==_0x43d9b7&&(_0x5f3540['baseX']=_0x5f3540['obj']['baseX']=_0x13560c,_0x5f3540['baseY']=_0x5f3540['obj']['baseY']=_0xaf5e47);

}this['updatePosition'](this['x'],this['y']);

},'updateScale':function(_0x1056da,_0x524a59){
this['scaleX']=isNaN(_0x1056da)?0x1:_0x1056da;
this['scaleY']=isNaN(_0x524a59)?0x1:_0x524a59;
this['updatePosition'](this['x'],this['y']);

},'setVisibilty':function(_0x3d71ab){
if(!!_0x3d71ab!=this['visible']){
this['visible']=!!_0x3d71ab;
_0x3d71ab=this['entities']['length'];
for(var _0x274450=0x0;
_0x274450<_0x3d71ab;
_0x274450++){
var _0x30efa6=this['entities'][_0x274450];
_0x30efa6&&(_0x30efa6['obj']['visible']=this['visible']);

}
}
},'setEntScale':function(_0x5d0632,_0x483d4e){
for(var _0x5d12fa=this['entities']['length'],_0x2c96ce=0x0;
_0x2c96ce<_0x5d12fa;
_0x2c96ce++){
var _0x19705b=this['entities'][_0x2c96ce];
_0x19705b&&_0x19705b['obj']==_0x5d0632&&(_0x19705b['scale']=_0x483d4e);

}
},'setAlpha':function(_0x378744){
null==_0x378744&&(_0x378744=0x1);
if(!isNaN(_0x378744)){
this['alpha']=_0x378744;
for(var _0x5503c9=this['entities']['length'],_0x133692=0x0;
_0x133692<_0x5503c9;
_0x133692++){
var _0x1334b1=this['entities'][_0x133692];
_0x1334b1&&(_0x1334b1['obj']['alpha']=_0x378744);

}
}
},'dispose':function(){
for(;
0x0<this['entities']['length'];
){
var _0x41b592=this['entities']['pop']();
_0x41b592['kill']&&'function'==typeof _0x41b592['kill']&&_0x41b592['kill']();

}
},'setHorizontalAlign':function(_0xf6b474){
for(var _0x1687b5=this['entities']['length'],_0x256b86=0x0;
_0x256b86<_0x1687b5;
_0x256b86++){
var _0xacc81e=this['entities'][_0x256b86];
_0xacc81e&&_0xacc81e['obj']['setHorizontalAlign']&&_0xacc81e['obj']['setHorizontalAlign'](_0xf6b474);

}
},'getEntityBasePosition':function(_0x3f58e9){
for(var _0x2950c1=this['entities']['length'],_0x76592d=0x0;
_0x76592d<_0x2950c1;
_0x76592d++){
var _0x281287=this['entities'][_0x76592d];
if(_0x281287&&_0x281287['obj']==_0x3f58e9)return new Vector2(_0x281287['baseX']/this['scaleX'],_0x281287['baseY']/this['scaleY']);

}return null;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.sticker')['requires']('game.utils.display.spriteimage')['defines'](function(){
EntityStickerType={
'object':0x1,'part':0x2
};
EntitySticker=EntitySpriteImage['extend']({
'stickerName':null,'stickerType':null,'collisionData':null,'init':function(_0x3d1b14,_0x3da71d,_0x34a268){
this['parent'](_0x3d1b14,_0x3da71d,_0x34a268);
this['spriteID']=this['stickerName'];
this['spritesheet']=this['stickerType']==EntityStickerType['object']?'castleObjects':'castleParts';

},'drawSprite':function(){
var _0x140287=this['pos']['x'],_0x2ef76f=this['pos']['y'],_0x34441b=this['fr']['w'],_0x1e42ca=this['fr']['h'];
if(this['stickerType']==EntityStickerType['object']){
var _0x140287=this['fr']['w']%0x14,_0x54f5c7=0x0;
0x0!=_0x140287&&(_0x54f5c7=0xa>_0x140287?-0.5*_0x140287:0.5*(0x14-_0x140287));
_0x140287=this['pos']['x']+_0x54f5c7;

}else _0x34441b=0x14*Math['round'](this['fr']['w']/0x14),_0x1e42ca=0x14*Math['round'](this['fr']['h']/0x14),_0x34441b++,_0x1e42ca++,_0x140287-=0.5,_0x2ef76f-=0.5;
ig['system']['context']['drawImage'](this['spriteImage']['data'],this['fr']['x'],this['fr']['y'],this['fr']['w'],this['fr']['h'],_0x140287-this['offset']['x'],_0x2ef76f-this['offset']['y'],_0x34441b*this['scale']['x'],_0x1e42ca*this['scale']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.stickerbook')['requires']('game.utils.display.container','plugins.scale','impact.game','game.entities.sticker')['defines'](function(){
EntityStickerBook=ig['Class']['extend']({
'bgFolderPath':'media/graphics/game/screeningame/backgrounds/castle_block_back_','stickerFolderPath':'media/graphics/game/screeningame/stickers/','cellSize':0x1,'bgIndex':'','bg':null,'stickers':[],'container':null,'mask':null,'isEditable':!0x1,'toRemove':[],'init':function(_0x3f449d){
ig['merge'](this,_0x3f449d);
this['container']||(this['container']=new Container());
this['setBg'](0x0);

},'reset':function(_0x358143){
this['bgFolderPath']='media/graphics/game/screeningame/backgrounds/castle_block_back_';
this['stickerFolderPath']='media/graphics/game/screeningame/stickers/';
this['bgIndex']='';
this['mask']=this['container']=this['bg']=null;
for(this['isEditable']=!0x1;
0x0<this['stickers']['length'];
)this['remove'](this['stickers'][0x0]);
this['init'](_0x358143);

},'setBg':function(_0x5e9a34){
this['bgIndex']=_0x5e9a34;
_0x5e9a34=this['bgFolderPath']+_0x5e9a34+'.png';
this['bg']?this['bg']['changeImage'](_0x5e9a34):this['bg']=this['container']['addEntity'](EntityImage,0x0,0x0,{
'imgPath':_0x5e9a34,'zIndex':0xa,'mask':this['mask']
});

},'place':function(_0x34f7f2,_0x2f4f8e,_0x74c5ba,_0x3968ed,_0x518e4d){
_0x34f7f2=this['container']['addEntity'](EntitySticker,_0x74c5ba,_0x3968ed,{
'stickerName':_0x34f7f2,'stickerType':_0x2f4f8e,'zIndex':_0x518e4d,'mask':this['mask']
});
this['isEditable']&&(_0x34f7f2['collides']=ig['Entity']['COLLIDES']['NEVER'],_0x34f7f2['type']=ig['Entity']['TYPE']['A'],_0x34f7f2['clicked']=this['queueToRemove']['bind'](this,_0x34f7f2));
this['stickers']['push'](_0x34f7f2);
return _0x34f7f2;

},'reuseSticker':function(_0x4dae6f,_0x428aca,_0x2177cc){
ig['game']['addEntity'](_0x4dae6f);
this['container']['updateEntityBasePosition'](_0x4dae6f,_0x428aca,_0x2177cc);
_0x4dae6f['type']=ig['Entity']['TYPE']['A'];
_0x4dae6f['collides']=ig['Entity']['COLLIDES']['NEVER'];
_0x4dae6f['clicked']=this['queueToRemove']['bind'](this,_0x4dae6f);
this['stickers']['push'](_0x4dae6f);
return _0x4dae6f;

},'remove':function(_0x21ca42){
if(!_0x21ca42)return!0x1;
_0x21ca42['clicked']=null;
ig['game']['removeEntity'](_0x21ca42);
this['stickers']['erase'](_0x21ca42);
return!0x0;

},'queueToRemove':function(_0x5b73d9){
this['isEditable']&&(this['toRemove']||(this['toRemove']=[]),this['toRemove']['push'](_0x5b73d9));

},'save':function(_0x5d29e4){
var _0x2c1f83=ig['game']['load']('savedcanvas');
_0x2c1f83[_0x5d29e4]=this['getData']();
ig['game']['save']('savedcanvas',_0x2c1f83);

},'load':function(_0x406a38){
_0x406a38=ig['game']['load']('savedcanvas')[_0x406a38];
this['loadFromData'](_0x406a38);

},'getData':function(){
for(var _0x2c5264={
'bgName':this['bgIndex'],'stickers':[]
},_0x4b0904=this['stickers']['length'],_0x10ad91=0x0;
_0x10ad91<_0x4b0904;
_0x10ad91++){
var _0x23cafc=this['stickers'][_0x10ad91],_0x56d5b8={

};
_0x56d5b8['name']=_0x23cafc['stickerName'];
_0x56d5b8['type']=_0x23cafc['stickerType'];
_0x56d5b8['x']=_0x23cafc['pos']['x']-this['mask']['x'];
_0x56d5b8['y']=_0x23cafc['pos']['y']-this['mask']['y'];
_0x56d5b8['z']=_0x23cafc['zIndex'];
_0x2c5264['stickers']['push'](_0x56d5b8);

}return _0x2c5264;

},'loadFromData':function(_0x2c69fa){
if(_0x2c69fa){
this['setBg'](_0x2c69fa['bgName']);
_0x2c69fa=_0x2c69fa['stickers'];
for(var _0xb758a6=_0x2c69fa['length'],_0x4bddb4=0x0;
_0x4bddb4<_0xb758a6;
_0x4bddb4++){
var _0x45c35e=_0x2c69fa[_0x4bddb4];
_0x45c35e&&this['place'](_0x45c35e['name'],_0x45c35e['type'],_0x45c35e['x'],_0x45c35e['y'],_0x45c35e['z']);

}
}
},'getStickerPos':function(_0xd62ed6){
return this['container']['getEntityBasePosition'](_0xd62ed6);

},'destroy':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.screens.screen-gallery')['requires']('game.utils.display.screen','game.entities.stickerbook')['defines'](function(){
EntityScreenGallery=ig['Screen']['extend']({
'saveKey':'canvasData_','thumbnailScale':0.1923,'btnPrev':null,'btnNext':null,'btnView':null,'btnEdit':null,'btnDelete':null,'btnHome':null,'btnSettings':null,'lblHeader':null,'currPage':0x0,'pageCount':0x0,'rowCount':0x2,'colCount':0x4,'dispAreaWidth':0x24d,'dispAreaHeight':0xe7,'dispAreaX':185.5,'dispAreaY':0xaf,'thumbnailMask':{
'x':0x0,'y':0x0,'width':0x85,'height':0x6a
},'currentSelection':0x0,'emptySaveSlot':0x0,'optionsContainer':null,'thumbnails':[],'init':function(){
this['optionsContainer']=new Container(0x0,0x0);
this['parent'](0x0,0x0);
this['setDisplay']();
this['selectCanvas'](this['emptySaveSlot']);
ig['game']['currentSaveData']=null;
0x0==this['emptySaveSlot']&&!ig['game']['fromDelete']&&this['editBtnClicked']();
delete ig['game']['fromDelete'];

},'setVisuals':function(){
this['parent']();
var _0x11171e=ig['game']['spawnEntity'](EntityImage,0x1e0,0x28,{
'imgPath':'media/graphics/game/generic/headercontainer.png'
});
_0x11171e['setHorizontalAlign'](EntityImageHorzAlign['center']);
this['lblHeader']=new Label(_STRINGS['Header']['Gallery'],0x1e,'#f9d42c','L850-Slab');
this['lblHeader']['place'](0x1e0,0x28);
this['screenVisuals']['push'](_0x11171e);
this['screenVisuals']['push'](this['lblHeader']);

},'setButtons':function(){
var _0xd52e90=this['homeBtnClicked']['bind'](this);
this['btnHome']=ig['game']['spawnEntity'](EntityPlainButton,42.5,42.5,{
'imgPath':'media/graphics/game/generic/homebutton.png','callbackClick':_0xd52e90
});
_0xd52e90=this['settingsBtnClicked']['bind'](this);
this['btnSettings']=ig['game']['spawnEntity'](EntityPlainButton,856.5,42.5,{
'imgPath':'media/graphics/game/generic/settingbutton.png','callbackClick':_0xd52e90
});
_0xd52e90=this['prevBtnClicked']['bind'](this);
this['btnPrev']=ig['game']['spawnEntity'](EntityPlainButton,0x4b,0x102,{
'imgPath':'media/graphics/game/screengallery/prevbutton.png','sfx':'tabSound2','callbackClick':_0xd52e90
});
_0xd52e90=this['nextBtnClicked']['bind'](this);
this['btnNext']=ig['game']['spawnEntity'](EntityPlainButton,0x32a,0x102,{
'imgPath':'media/graphics/game/screengallery/nextbutton.png','sfx':'tabSound2','callbackClick':_0xd52e90
});
_0xd52e90=this['viewBtnClicked']['bind'](this);
this['btnView']=ig['game']['spawnEntity'](EntityPlainButton,0x151,0x1a0,{
'imgPath':'media/graphics/game/screengallery/zoombutton.png','callbackClick':_0xd52e90
});
_0xd52e90=this['editBtnClicked']['bind'](this);
this['btnEdit']=ig['game']['spawnEntity'](EntityPlainButton,0x1b5,0x1a0,{
'imgPath':'media/graphics/game/screengallery/editbutton.png','callbackClick':_0xd52e90
});
_0xd52e90=this['deleteBtnClicked']['bind'](this);
this['btnDelete']=ig['game']['spawnEntity'](EntityPlainButton,0x219,0x1a0,{
'imgPath':'media/graphics/game/screengallery/deletebutton.png','callbackClick':_0xd52e90
});
this['screenButtons']['push'](this['btnHome']);
this['screenButtons']['push'](this['btnSettings']);
this['screenButtons']['push'](this['btnPrev']);
this['screenButtons']['push'](this['btnNext']);
this['screenButtons']['push'](this['btnEdit']);
this['screenButtons']['push'](this['btnView']);
this['screenButtons']['push'](this['btnDelete']);
this['parent']();

},'setDisplay':function(){
var _0xb34ab3=this['rowCount']*this['colCount'],_0x1e6c32=this['dispAreaHeight']/this['rowCount'],_0x492661=this['dispAreaWidth']/this['colCount'],_0x478774=ig['game']['load']('savedcanvas');
this['emptySaveSlot']=_0x478774['length'];
this['pageCount']=Math['ceil']((0x0<this['emptySaveSlot']%_0xb34ab3?this['emptySaveSlot']:this['emptySaveSlot']+0x1)/_0xb34ab3);
0x0>=this['pageCount']&&(this['pageCount']=0x1);
for(var _0x15ccb4=_0xb34ab3=0x0;
_0x15ccb4<this['pageCount'];
_0x15ccb4++)for(var _0x5d3923=0x0;
_0x5d3923<this['rowCount'];
_0x5d3923++)for(var _0x18e61c=this['dispAreaY']+_0x1e6c32*_0x5d3923,_0x57a2d8=0x0;
_0x57a2d8<this['colCount'];
_0x57a2d8++){
var _0x1c20a8=this['selectCanvas']['bind'](this,_0xb34ab3),_0x130982=_0x15ccb4*ig['system']['width'],_0x24726b=_0x130982+this['dispAreaX']+_0x492661*_0x57a2d8;
this['optionsContainer']['addEntity'](EntityImage,_0x24726b,_0x18e61c,{
'imgPath':'media/graphics/game/screengallery/galleryframe.png','collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'clicked':_0x1c20a8
});
_0xb34ab3<this['emptySaveSlot']&&(this['thumbnailMask']['x']=_0x24726b+0x5,this['thumbnailMask']['y']=_0x18e61c+0x5,_0x1c20a8=new Container(this['thumbnailMask']['x'],this['thumbnailMask']['y']),_0x1c20a8['updateScale'](this['thumbnailScale'],this['thumbnailScale']),this['thumbnailMask']['x']-=_0x130982,_0x130982=new EntityStickerBook({
'container':_0x1c20a8,'mask':this['thumbnailMask']
}),_0x130982['loadFromData'](_0x478774[_0xb34ab3]),this['thumbnails']['push'](_0x130982),this['optionsContainer']['addChild'](_0x1c20a8));
_0xb34ab3++;

}this['pageCount']=_0x15ccb4;
this['currPage']=0x0;
this['movePage'](0x0);

},'draw':function(){
this['parent']();
this['lblHeader']['draw']();

},'homeBtnClicked':function(){
ig['game']['director']['previousLevel']();

},'settingsBtnClicked':function(){
this['showPopup'](EntityPopupSettings,{
'hasHomeButton':!0x0
});

},'editBtnClicked':function(){
ig['game']['currentSaveKey']=this['currentSelection']<this['emptySaveSlot']?this['currentSelection']:this['emptySaveSlot'];
this['changeScreen']();

},'viewBtnClicked':function(){
this['currentSelection']<this['emptySaveSlot']&&(ig['game']['currentSaveKey']=this['currentSelection'],ig['game']['director']['jumpTo'](LevelEndscreen));

},'deleteBtnClicked':function(){
var _0x33fbba=this['delete']['bind'](this);
this['showPopup'](EntityPopupConfirmation,{
'message':_STRINGS['Gallery']['DeleteConfirm'],'callbackConfirm':_0x33fbba
});

},'delete':function(){
var _0x3df9ee=ig['game']['load']('savedcanvas');
_0x3df9ee['erase'](_0x3df9ee[this['currentSelection']]);
ig['game']['save']('savedcanvas',_0x3df9ee);
ig['game']['fromDelete']=!0x0;
this['changeScreen'](0x2);

},'nextBtnClicked':function(){
this['movePage'](0x1);

},'prevBtnClicked':function(){
this['movePage'](-0x1);

},'movePage':function(_0x491eec){
isNaN(_0x491eec)||(_0x491eec||(_0x491eec=0x0),_0x491eec=this['currPage']+_0x491eec,0x0>_0x491eec||_0x491eec>=this['pageCount']||(this['currPage']=_0x491eec,this['optionsContainer']['updatePosition'](-0x1*this['currPage']*ig['system']['width'],0x0),this['moveButtonsState']()));

},'moveButtonsState':function(){
this['buttonsEnabled']?(this['btnPrev']['visible']=this['btnPrev']['enabled']=0x0<this['currPage'],this['btnNext']['visible']=this['btnNext']['enabled']=this['currPage']<this['pageCount']-0x1):this['btnPrev']['visible']=this['btnPrev']['enabled']=this['btnNext']['visible']=this['btnNext']['enabled']=!0x1;

},'enableButtons':function(){
this['buttonsEnabled']||(this['parent'](),this['moveButtonsState']());

},'disableButtons':function(){
this['buttonsEnabled']&&(this['parent'](),this['moveButtonsState']());

},'selectCanvas':function(_0x51b224){
if(this['buttonsEnabled']){
this['currentSelection']=_0x51b224;
for(var _0x1f97f8=this['thumbnails']['length'],_0x45ba3b=0x0;
_0x45ba3b<_0x1f97f8;
_0x45ba3b++){
var _0x1c6733=this['thumbnails'][_0x45ba3b],_0x16107c=_0x45ba3b==_0x51b224?0x1:0.5;
_0x1c6733&&_0x1c6733['container']['setAlpha'](_0x16107c);

}_0x51b224=this['currentSelection']<this['emptySaveSlot'];
this['btnView']['enabled']=_0x51b224;
this['btnDelete']['enabled']=_0x51b224;

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.galleryscreen')['requires']('impact.image','game.entities.screens.screen-gallery')['defines'](function(){
LevelGalleryscreen={
'entities':[{
'type':'EntityScreenGallery','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.popups.popup-tutorial')['requires']('game.utils.display.popup','game.utils.ui.slider')['defines'](function(){
EntityPopupTutorial=ig['Popup']['extend']({
'lblHeader':null,'lblMessage':null,'btnConfirm':null,'messages':[],'init':function(_0x298bbd,_0x36e29d,_0x39010c){
this['parent'](0x0,0x0,_0x39010c);

},'setVisuals':function(){
this['parent']();
var _0xa29c97=ig['game']['spawnEntity'](EntityImage,0x1e0,0x28,{
'imgPath':'media/graphics/game/generic/headercontainer.png','zIndex':0x3f2
});
_0xa29c97['setHorizontalAlign'](EntityImageHorzAlign['center']);
this['lblHeader']=new Label(_STRINGS['Header']['Tutorial'],0x1e,'#f9d42c','L850-Slab');
this['lblHeader']['place'](0x1e0,0x28);
this['popupVisuals']['push'](_0xa29c97);
this['popupVisuals']['push'](this['lblHeader']);
_0xa29c97=ig['game']['spawnEntity'](EntityImage,0x1e0,0x10e,{
'imgPath':'media/graphics/game/generic/messagebox.png','zIndex':0x3f2
});
_0xa29c97['setHorizontalAlign'](EntityImageHorzAlign['center']);
_0xa29c97['setVerticalAlign'](EntityImageVertAlign['middle']);
this['lblMessage']=new Label('',0x19,'#f9d42c','L850-Slab',!0x0,293.6);
this['lblMessage']['place'](0x1e0,0x104);
this['popupVisuals']['push'](_0xa29c97);
this['popupVisuals']['push'](this['lblMessage']);
this['getNextMessage']();

},'setButtons':function(){
var _0x173b3c=this['confirmBtnClicked']['bind'](this);
this['btnConfirm']=ig['game']['spawnEntity'](EntityPlainButton,437.5,0x198,{
'imgPath':'media/graphics/game/generic/acceptbutton.png','callbackClick':_0x173b3c
});
this['popupUI']['push'](this['btnConfirm']);
this['parent']();

},'update':function(){

},'draw':function(){
this['parent']();
this['lblHeader']['draw']();
this['lblMessage']['draw']();

},'confirmBtnClicked':function(){
0x0<this['messages']['length']?this['getNextMessage']():(ig['game']['save']('tutorialseen',!0x0),this['kill']());

},'getNextMessage':function(){
this['lblMessage']['updateText'](this['messages']['shift']());

},'kill':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.utils.ui.scrollbar')['requires']('impact.entity','plugins.scale')['defines'](function(){
EntityScrollBar=ig['Entity']['extend']({
'scrollSpeed':0.02,'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'size':{
'x':0xe,'y':0x16c
},'visible':!0x0,'active':!0x0,'dispContainer':new ig['Image']('media/graphics/game/screeningame/ui/scrollbar.png'),'dispPin':new ig['Image']('media/graphics/game/screeningame/ui/scrollpin.png'),'dispSliderPos':{

},'dispPinYPos':0x0,'dispPinXOffset':0x0,'scrollHeight':0x0,'value':0x0,'minVal':0x0,'maxVal':0x1,'init':function(_0x132e88,_0x4a98eb,_0x132aa3){
this['parent'](_0x132e88,_0x4a98eb,_0x132aa3);
this['dispPinXPos']=this['pos']['x']-5.5;
this['dispPinYOffset']=this['pos']['y']-0x7;
this['scrollHeight']=this['dispContainer']['height']-0x22;

},'update':function(){
if(this['isClicked']){
var _0x532ef9=ig['ua']['mobile']?ig['game']['io']['getTouchesPos']()['y']:ig['game']['io']['getClickPos']()['y'],_0x532ef9=_0x532ef9-this['pos']['y'];
this['updateValue'](_0x532ef9/this['scrollHeight']);

}
},'updateValue':function(_0x302913){
this['active']&&(this['value']=_0x302913,this['value']<this['minVal']?this['value']=this['minVal']:this['value']>this['maxVal']&&(this['value']=this['maxVal']));

},'scrollUp':function(){
this['updateValue'](this['value']-this['scrollSpeed']);

},'scrollDown':function(){
this['updateValue'](this['value']+this['scrollSpeed']);

},'draw':function(){
this['visible']&&(this['parent'](),this['dispContainer']['draw'](this['pos']['x'],this['pos']['y']),this['dispPin']['draw'](this['dispPinXPos'],this['dispPinYOffset']+this['value']*this['scrollHeight']));

},'kill':function(){
this['parent']();

},'clicked':function(){
this['active']&&(this['isClicked']=!0x0);

},'released':function(){
this['active']&&(this['isClicked']=!0x1);

},'releasedOutside':function(){
this['active']&&this['released']();

},'enable':function(){
this['active']=!0x0;

},'disable':function(){
this['released']();
this['active']=!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.utils.collisiondata')['requires']('impact.game')['defines'](function(){
CollisionData=ig['Class']['extend']({
'default20x20':[[0x1]],'default40x40':[[0x1,0x1],[0x1,0x1]],'default80x80':[[0x1,0x1,0x1,0x1],[0x1,0x1,0x1,0x1],[0x1,0x1,0x1,0x1],[0x1,0x1,0x1,0x1]],'default20x40':[[0x1],[0x1]],'default40x20':[[0x1,0x1]],'default40x60':[[0x1,0x1],[0x1,0x1],[0x1,0x1]],'arcLeft':[[0x1,0x1],[0x1,0x0]],'arcRight':[[0x1,0x1],[0x0,0x1]],'stairs':[[0x0,0x1],[0x1,0x1]],'init':function(){
var _0x9f9365='castle_parts_0_27\x20castle_parts_0_28\x20castle_parts_0_33\x20castle_parts_1_31\x20castle_parts_1_32\x20castle_parts_1_37\x20castle_parts_1_38\x20castle_parts_2_14\x20castle_parts_2_15\x20castle_parts_3_20\x20castle_parts_3_25\x20castle_parts_4_12\x20castle_objects_0_12'['split']('\x20'),_0x58401a='castle_parts_0_5\x20castle_parts_0_6\x20castle_parts_0_8\x20castle_parts_0_10\x20castle_parts_0_11\x20castle_parts_0_12\x20castle_parts_0_13\x20castle_parts_0_14\x20castle_parts_0_18\x20castle_parts_0_19\x20castle_parts_0_20\x20castle_parts_0_21\x20castle_parts_0_22\x20castle_parts_0_23\x20castle_parts_0_31\x20castle_parts_0_34\x20castle_parts_0_35\x20castle_parts_0_37\x20castle_parts_0_38\x20castle_parts_0_39\x20castle_parts_1_2\x20castle_parts_1_4\x20castle_parts_1_8\x20castle_parts_1_9\x20castle_parts_1_10\x20castle_parts_1_11\x20castle_parts_1_12\x20castle_parts_1_13\x20castle_parts_1_14\x20castle_parts_1_15\x20castle_parts_1_16\x20castle_parts_1_17\x20castle_parts_1_18\x20castle_parts_1_19\x20castle_parts_1_20\x20castle_parts_1_21\x20castle_parts_1_22\x20castle_parts_1_23\x20castle_parts_2_1\x20castle_parts_2_4\x20castle_parts_2_5\x20castle_parts_2_6\x20castle_parts_2_7\x20castle_parts_2_8\x20castle_parts_2_9\x20castle_parts_2_10\x20castle_parts_2_11\x20castle_parts_2_12\x20castle_parts_2_13\x20castle_parts_2_22\x20castle_parts_2_23\x20castle_parts_2_24\x20castle_parts_3_3\x20castle_parts_3_4\x20castle_parts_3_6\x20castle_parts_3_7\x20castle_parts_3_8\x20castle_parts_3_9\x20castle_parts_3_12\x20castle_parts_3_13\x20castle_parts_3_17\x20castle_parts_3_18\x20castle_parts_3_24\x20castle_parts_4_6\x20castle_parts_4_7\x20castle_parts_4_8\x20castle_parts_4_9\x20castle_parts_4_10\x20castle_parts_4_11\x20castle_parts_4_14\x20castle_parts_4_20\x20castle_parts_5_1\x20castle_parts_5_2\x20castle_parts_5_3\x20castle_parts_5_4\x20castle_objects_0_02\x20castle_objects_0_03\x20castle_objects_0_05\x20castle_objects_0_10\x20castle_objects_0_18\x20castle_objects_0_19'['split']('\x20'),_0x337c35='castle_parts_0_15\x20castle_parts_0_16\x20castle_parts_0_17\x20castle_parts_1_5\x20castle_parts_1_6\x20castle_parts_1_7\x20castle_parts_2_25\x20castle_parts_2_26\x20castle_parts_2_27\x20castle_parts_3_2\x20castle_parts_3_5\x20castle_parts_3_10\x20castle_parts_4_17\x20castle_parts_4_18\x20castle_parts_4_19'['split']('\x20'),_0x3d0c79='castle_parts_0_29\x20castle_parts_0_30\x20castle_parts_0_32\x20castle_parts_1_24\x20castle_parts_1_25\x20castle_parts_1_26\x20castle_parts_1_27\x20castle_parts_1_28\x20castle_parts_1_29\x20castle_parts_1_33\x20castle_parts_1_34\x20castle_parts_1_35\x20castle_parts_1_36\x20castle_parts_2_2\x20castle_parts_2_16\x20castle_parts_2_17\x20castle_parts_3_21\x20castle_parts_3_22\x20castle_parts_3_23\x20castle_parts_4_1\x20castle_parts_4_2\x20castle_parts_4_3\x20castle_parts_4_13\x20castle_objects_0_08\x20castle_objects_0_13\x20castle_objects_0_14\x20castle_objects_0_15\x20castle_objects_0_16\x20castle_objects_0_17\x20castle_objects_1_01\x20castle_objects_1_02\x20castle_objects_1_03\x20castle_objects_1_04\x20castle_objects_1_05\x20castle_objects_1_06\x20castle_objects_1_07\x20castle_objects_1_08\x20castle_objects_1_09\x20castle_objects_1_10\x20castle_objects_1_11\x20castle_objects_1_12\x20castle_objects_1_13\x20castle_objects_1_14\x20castle_objects_1_15\x20castle_objects_1_16\x20castle_objects_1_17\x20castle_objects_1_18\x20castle_objects_1_19\x20castle_objects_1_20\x20castle_objects_1_21\x20castle_objects_1_22\x20castle_objects_1_23\x20castle_objects_1_24\x20castle_objects_1_25\x20castle_objects_1_26\x20castle_objects_1_27\x20castle_objects_1_28\x20castle_objects_1_29\x20castle_objects_1_30\x20castle_objects_1_31\x20castle_objects_1_32\x20castle_objects_1_33\x20castle_objects_1_34\x20castle_objects_1_35\x20castle_objects_1_36\x20castle_objects_1_37\x20castle_objects_1_38\x20castle_objects_1_39\x20castle_objects_1_40\x20castle_objects_1_41\x20castle_objects_1_42\x20castle_objects_1_43\x20castle_objects_1_44\x20castle_objects_1_45\x20castle_objects_1_46\x20castle_objects_1_47\x20castle_objects_1_48\x20castle_objects_1_49'['split']('\x20'),_0x22f78e='castle_parts_0_1\x20castle_parts_0_2\x20castle_parts_0_3\x20castle_parts_0_4\x20castle_parts_0_36\x20castle_parts_0_40\x20castle_parts_1_30\x20castle_parts_2_3\x20castle_parts_2_18\x20castle_parts_3_19\x20castle_parts_3_26\x20castle_parts_4_15\x20castle_parts_4_16\x20castle_objects_0_11'['split']('\x20'),_0x28d955=['castle_parts_3_11','castle_objects_0_01','castle_objects_0_04','castle_objects_0_06','castle_objects_0_09'],_0x56ae37=['castle_parts_0_25','castle_parts_1_41','castle_parts_2_21','castle_parts_3_16','castle_parts_4_23'],_0x236641=['castle_parts_0_24','castle_parts_1_40','castle_parts_2_20','castle_parts_3_15','castle_parts_4_22'],_0xffb273='castle_parts_0_7\x20castle_parts_0_26\x20castle_parts_1_39\x20castle_parts_2_19\x20castle_parts_3_14\x20castle_parts_4_21'['split']('\x20');
this['castle_parts_0_9']=[[0x1,0x0],[0x1,0x1]];
this['castle_parts_1_1']=[[0x0,0x0,0x1],[0x1,0x1,0x1]];
this['castle_parts_1_3']=[[0x1,0x0,0x0],[0x1,0x1,0x1]];
this['castle_parts_3_1']=[[0x0,0x0,0x1,0x1,0x0,0x0],[0x0,0x1,0x1,0x1,0x1,0x0],[0x1,0x1,0x1,0x1,0x1,0x1],[0x1,0x1,0x1,0x1,0x1,0x1],[0x1,0x1,0x1,0x1,0x1,0x1]];
this['castle_parts_4_5']=[[0x0,0x0,0x1,0x1,0x0,0x0],[0x0,0x1,0x1,0x1,0x1,0x0],[0x0,0x1,0x1,0x1,0x1,0x0],[0x1,0x1,0x1,0x1,0x1,0x1]];
this['castle_parts_4_4']=[[0x1,0x1,0x1],[0x1,0x1,0x1]];
for(this['castle_objects_0_07']=[[0x1],[0x1],[0x1]];
0x0<_0x9f9365['length'];
){
var _0x16e1ee=_0x9f9365['pop']();
this[_0x16e1ee]=this['default20x20'];

}for(;
0x0<_0x3d0c79['length'];
)_0x16e1ee=_0x3d0c79['pop'](),this[_0x16e1ee]=this['default20x40'];
for(;
0x0<_0x22f78e['length'];
)_0x16e1ee=_0x22f78e['pop'](),this[_0x16e1ee]=this['default40x20'];
for(;
0x0<_0x58401a['length'];
)_0x16e1ee=_0x58401a['pop'](),this[_0x16e1ee]=this['default40x40'];
for(;
0x0<_0x28d955['length'];
)_0x16e1ee=_0x28d955['pop'](),this[_0x16e1ee]=this['default40x60'];
for(;
0x0<_0x337c35['length'];
)_0x16e1ee=_0x337c35['pop'](),this[_0x16e1ee]=this['default80x80'];
for(;
0x0<_0x56ae37['length'];
)_0x16e1ee=_0x56ae37['pop'](),this[_0x16e1ee]=this['arcLeft'];
for(;
0x0<_0x236641['length'];
)_0x16e1ee=_0x236641['pop'](),this[_0x16e1ee]=this['arcRight'];
for(;
0x0<_0xffb273['length'];
)_0x16e1ee=_0xffb273['pop'](),this[_0x16e1ee]=this['stairs'];

},'get':function(_0x326c8e,_0x3a3b37){
var _0x58d6b4=[],_0x58d6b4=!_0x326c8e||!this[_0x326c8e]?this['default20x20']:this[_0x326c8e];
return this['convert'](_0x58d6b4,_0x3a3b37);

},'convert':function(_0xcfd7a8,_0x654c5){
var _0x58701c=[],_0x451f7c=_0xcfd7a8['length'];
if(0x0<_0x451f7c)for(var _0x931364=0x0;
_0x931364<_0x451f7c;
_0x931364++){
var _0x28274c=_0xcfd7a8[_0x931364];
if(_0x28274c){
var _0x2db56f=[],_0x28274c=_0x28274c['length'];
if(0x0<_0x28274c)for(var _0x17a4b5=0x0;
_0x17a4b5<_0x28274c;
_0x17a4b5++)_0x2db56f['push'](_0xcfd7a8[_0x931364][_0x17a4b5]*_0x654c5);
_0x58701c['push'](_0x2db56f);

}
}return _0x58701c;

}
});

});
ig['baked']=!0x0;
ig['module']('game.utils.collisionmap')['requires']('impact.game','game.entities.sticker','game.utils.collisiondata')['defines'](function(){
ig['collisionData']=null;
CollisionMap=ig['Class']['extend']({
'specialCheckVal':EntityStickerType['object']+EntityStickerType['part'],'map':[],'init':function(_0x362e6a,_0x20f5a4){
if(!_0x362e6a||isNaN(_0x362e6a)||0x0>=_0x362e6a)_0x362e6a=0x1;
if(!_0x20f5a4||isNaN(_0x20f5a4)||0x0>=_0x20f5a4)_0x20f5a4=0x1;
this['clear'](_0x362e6a,_0x20f5a4);
ig['collisionData']||(ig['collisionData']=new CollisionData());

},'clear':function(_0x3af976,_0x462105){
this['map']=[];
for(var _0x1b1f7c=0x0;
_0x1b1f7c<_0x3af976;
_0x1b1f7c++){
for(var _0x553288=[],_0x5a07da=0x0;
_0x5a07da<_0x462105;
_0x5a07da++)_0x553288['push'](0x0);
this['map']['push'](_0x553288);

}
},'check':function(_0x451b40,_0x4aa02c,_0x167985){
if(!_0x4aa02c||isNaN(_0x4aa02c)||0x0>_0x4aa02c)_0x4aa02c=0x0;
if(!_0x167985||isNaN(_0x167985)||0x0>_0x167985)_0x167985=0x0;
if(!_0x451b40)return!0x1;
var _0x2a5938=_0x451b40['length'];
if(0x0<_0x2a5938)for(var _0x116ab1=0x0;
_0x116ab1<_0x2a5938;
_0x116ab1++){
var _0x5242d1=_0x451b40[_0x116ab1];
if(_0x5242d1&&(_0x5242d1=_0x5242d1['length'],0x0<_0x5242d1))for(var _0x5c0f88=0x0;
_0x5c0f88<_0x5242d1;
_0x5c0f88++){
var _0x189866=this['map'][_0x4aa02c+_0x116ab1];
if(null==_0x189866)return!0x0;
var _0x189866=_0x189866[_0x167985+_0x5c0f88],_0x2d4c10=_0x189866+_0x451b40[_0x116ab1][_0x5c0f88];
if(0x0!=_0x189866&&_0x2d4c10!=this['specialCheckVal'])return!0x0;

}
}return!0x1;

},'place':function(_0x1fd723,_0x18459c,_0x1bf7d2){
if(!_0x18459c||isNaN(_0x18459c)||0x0>_0x18459c)_0x18459c=0x0;
if(!_0x1bf7d2||isNaN(_0x1bf7d2)||0x0>_0x1bf7d2)_0x1bf7d2=0x0;
if(_0x1fd723){
var _0x34f2f4=_0x1fd723['length'];
if(0x0<_0x34f2f4)for(var _0x2ee4bf=0x0;
_0x2ee4bf<_0x34f2f4;
_0x2ee4bf++){
var _0x17953d=_0x1fd723[_0x2ee4bf];
if(_0x17953d&&(_0x17953d=_0x17953d['length'],0x0<_0x17953d))for(var _0x2f6ad1=0x0;
_0x2f6ad1<_0x17953d;
_0x2f6ad1++){
var _0x40b61f=this['map'][_0x18459c+_0x2ee4bf];
null!=_0x40b61f&&(_0x40b61f[_0x1bf7d2+_0x2f6ad1]+=_0x1fd723[_0x2ee4bf][_0x2f6ad1]);

}
}
}
},'remove':function(_0x497549,_0x2e8c43,_0x5e94cf){
if(!_0x2e8c43||isNaN(_0x2e8c43)||0x0>_0x2e8c43)_0x2e8c43=0x0;
if(!_0x5e94cf||isNaN(_0x5e94cf)||0x0>_0x5e94cf)_0x5e94cf=0x0;
if(_0x497549){
var _0x211657=_0x497549['length'];
if(0x0<_0x211657)for(var _0x1c3167=0x0;
_0x1c3167<_0x211657;
_0x1c3167++){
var _0x2f6069=_0x497549[_0x1c3167];
if(_0x2f6069&&(_0x2f6069=_0x2f6069['length'],0x0<_0x2f6069))for(var _0x473c3d=0x0;
_0x473c3d<_0x2f6069;
_0x473c3d++){
var _0x1e3ebb=this['map'][_0x2e8c43+_0x1c3167];
if(null!=_0x1e3ebb){
var _0x10dea7=_0x5e94cf+_0x473c3d;
_0x1e3ebb[_0x10dea7]-=_0x497549[_0x1c3167][_0x473c3d];
0x0>_0x1e3ebb[_0x10dea7]&&(_0x1e3ebb[_0x10dea7]=0x0);

}
}
}
}
},'draw':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.screens.screen-game')['requires']('game.utils.display.screen','game.entities.popups.popup-settings','game.entities.popups.popup-tutorial','game.utils.ui.scrollbar','game.utils.display.container','plugins.scale','game.entities.stickerbook','game.utils.collisionmap')['defines'](function(){
InputType={
'ADD':0x1,'MOVE':0x2,'REMOVE':0x3
};
EntityScreenGame=ig['Screen']['extend']({
'bgPath':'media/graphics/game/screeningame/backgrounds/ingamebg.png','stickerPath':'media/graphics/game/screeningame/stickers/','objPrefix':'castle_object_','stickerSFX':'stickerSound','cellSize':0x14,'bgOptionsCount':0x0,'objOptionsCount':0x0,'partsOptionsCount':[],'partsCategoryCount':0x6,'activePartCategory':0x0,'btnSettings':null,'btnDone':null,'btnZoom':null,'btnUndo':null,'btnRedo':null,'btnReset':null,'partsBtn':[],'btnTabParts':null,'btnTabObject':null,'btnTabBg':null,'btnCoverParts':null,'btnCoverObject':null,'btnCoverBg':null,'scrollBar':null,'stickerBook':null,'canvasContainer':null,'partsContainer':null,'objectsContainer':null,'partsBtnContainer':null,'partsSubcon':[],'bgContainer':null,'activeContainer':null,'cursorSticker':null,'castlePartZIndex':0x14,'castleObjectZIndex':0x19,'canvasMask':{
'x':0xc3,'y':0x14,'width':0x280,'height':0x1f4
},'menuMask':{
'x':0x1e,'y':0x6c,'width':0x62,'height':0x16c
},'canvasZoomScale':1.5,'stickerBookSetting':{

},'inputQueue':[],'undoneQueue':[],'currentSticker':'','currentStickerType':null,'bgName':'','stickers':[],'removedSticker':null,'partOptionsHeight':0x0,'objectOptionsHeight':0x0,'bgOptionsHeight':0x0,'scrollHeight':0x0,'isZoomed':!0x1,'activeTab':0x0,'panPads':{

},'panBounds':{

},'panSpeed':0xc8,'cursorOffset':{
'x':0x0,'y':0x0
},'collsionMap':null,'placementBoundX':0x0,'placementBoundY':0x0,'init':function(){
this['setSizes']();
this['collsionMap']=new CollisionMap(this['canvasMask']['height']/this['cellSize'],this['canvasMask']['width']/this['cellSize']);
this['canvasContainer']=new Container(this['canvasMask']['x'],this['canvasMask']['y']);
this['objectsContainer']=new Container(this['menuMask']['x'],this['menuMask']['y']);
this['bgContainer']=new Container(this['menuMask']['x'],this['menuMask']['y']);
this['partsBtnContainer']=new Container();
this['stickerBookSetting']={
'container':this['canvasContainer'],'mask':this['canvasMask'],'isEditable':!0x0,'cellSize':this['cellSize']
};
this['stickerBook']=new EntityStickerBook(this['stickerBookSetting']);
this['loadCanvas']();
this['parent'](0x0,0x0);
this['isFocus']=!0x0;
this['setActiveTab'](0x2);
this['halfCellSize']=0.5*this['cellSize'];
ig['game']['load']('tutorialseen')||this['showPopup'](EntityPopupTutorial,{
'messages':[_STRINGS['Tutorial']['Tutorial1'],_STRINGS['Tutorial']['Tutorial2'],_STRINGS['Tutorial']['Tutorial3']]
});

},'setSizes':function(){
this['bgOptionsCount']=0xa;
this['objOptionsCount']=0x44;
this['partsOptionsCount']=[0x28,0x29,0x1b,0x1a,0x17,0x4];
this['bgOptionsHeight']=0x58*(this['bgOptionsCount']-0x1)+0x4e;
this['objectOptionsHeight']=0x58*(this['objOptionsCount']-0x1)+0x4e;
this['partOptionsHeight']=[];
for(var _0x40093f=0x0;
_0x40093f<this['partsCategoryCount'];
_0x40093f++)this['partOptionsHeight']['push'](0x58*(this['partsOptionsCount'][_0x40093f]-0x1)+0x4e);
this['panPads']['left']=this['canvasMask']['x']+0x4b;
this['panPads']['right']=this['canvasMask']['x']+this['canvasMask']['width']-0x4b;
this['panPads']['top']=this['canvasMask']['y']+0x4b;
this['panPads']['bottom']=this['canvasMask']['y']+this['canvasMask']['height']-0x4b;
this['panBounds']['left']=this['canvasMask']['x'];
this['panBounds']['right']=this['canvasMask']['x']-this['canvasMask']['width']*this['canvasZoomScale']+this['canvasMask']['width'];
this['panBounds']['top']=this['canvasMask']['y'];
this['panBounds']['bottom']=this['canvasMask']['y']-this['canvasMask']['height']*this['canvasZoomScale']+this['canvasMask']['height'];
this['placementBoundX']=this['canvasMask']['x']+this['canvasMask']['width']+this['cellSize'];
this['placementBoundY']=this['canvasMask']['y']+this['canvasMask']['height']+this['cellSize'];

},'setVisuals':function(){
this['parent']();
var _0x3c217c=ig['game']['spawnEntity'](EntityImage,0xa,0x10e,{
'imgPath':'media/graphics/game/screeningame/ui/containerpieces.png'
});
_0x3c217c['setVerticalAlign'](EntityImageVertAlign['middle']);
var _0x107fe0=this['canvasContainer']['addEntity'](EntityImage,-0x2,-0x2,{
'imgPath':'media/graphics/game/screeningame/ui/canvasgrid.png','zIndex':0xf,'mask':this['canvasMask']
}),_0x39b29a=ig['game']['spawnEntity'](EntityImage,this['canvasMask']['x']-0x6,this['canvasMask']['y']-0x9,{
'imgPath':'media/graphics/game/screeningame/ui/canvasborder.png','zIndex':0x1f4
}),_0x4e501d=ig['game']['spawnEntity'](EntityImage,0x3b6,0x20d,{
'imgPath':'media/graphics/game/screeningame/ui/containerbuttons.png'
});
_0x4e501d['setHorizontalAlign'](EntityImageHorzAlign['right']);
_0x4e501d['setVerticalAlign'](EntityImageVertAlign['bottom']);
this['screenVisuals']['push'](_0x3c217c);
this['screenVisuals']['push'](_0x107fe0);
this['screenVisuals']['push'](_0x39b29a);
this['screenVisuals']['push'](_0x4e501d);
this['setOptions']();

},'setButtons':function(){
var _0x135f17=this['settingsBtnClicked']['bind'](this);
this['btnSettings']=ig['game']['spawnEntity'](EntityPlainButton,866.5,12.5,{
'imgPath':'media/graphics/game/generic/settingbutton.png','callbackClick':_0x135f17
});
_0x135f17=this['doneBtnClicked']['bind'](this);
this['btnDone']=ig['game']['spawnEntity'](EntityPlainButton,0x367,123.5,{
'imgPath':'media/graphics/game/screeningame/ui/btndone.png','callbackClick':_0x135f17
});
_0x135f17=this['zoomBtnClicked']['bind'](this);
this['btnZoom']=ig['game']['spawnEntity'](EntityToggleButton,0x367,199.5,{
'imgOffPath':'media/graphics/game/screeningame/ui/btnzoomout.png','imgPath':'media/graphics/game/screeningame/ui/btnzoom.png','callbackClick':_0x135f17
});
_0x135f17=this['undoBtnClicked']['bind'](this);
this['btnUndo']=ig['game']['spawnEntity'](EntityPlainButton,0x367,275.5,{
'imgPath':'media/graphics/game/screeningame/ui/btnundo.png','callbackClick':_0x135f17,'enabled':!0x1
});
_0x135f17=this['redoBtnClicked']['bind'](this);
this['btnRedo']=ig['game']['spawnEntity'](EntityPlainButton,0x367,351.5,{
'imgPath':'media/graphics/game/screeningame/ui/btnredo.png','callbackClick':_0x135f17,'enabled':!0x1
});
_0x135f17=this['resetBtnClicked']['bind'](this);
this['btnReset']=ig['game']['spawnEntity'](EntityPlainButton,0x367,427.5,{
'imgPath':'media/graphics/game/screeningame/ui/btnreset.png','callbackClick':_0x135f17
});
_0x135f17=this['setActiveTab']['bind'](this,0x0);
this['btnTabParts']=ig['game']['spawnEntity'](EntityPlainButton,0x50,0x32,{
'imgPath':'media/graphics/game/screeningame/ui/tabcastlepart.png','sfx':'tabSound2','callbackClick':_0x135f17
});
this['btnCoverParts']=ig['game']['spawnEntity'](EntityImage,0x50,0x32,{
'imgPath':'media/graphics/game/screeningame/ui/tabcover.png','zIndex':0x1750c
});
_0x135f17=this['setActiveTab']['bind'](this,0x1);
this['btnTabObject']=ig['game']['spawnEntity'](EntityPlainButton,0x78,0x32,{
'imgPath':'media/graphics/game/screeningame/ui/tabcastleobject.png','sfx':'tabSound2','callbackClick':_0x135f17
});
this['btnCoverObject']=ig['game']['spawnEntity'](EntityImage,0x78,0x32,{
'imgPath':'media/graphics/game/screeningame/ui/tabcover.png','zIndex':0x1750c
});
_0x135f17=this['setActiveTab']['bind'](this,0x2);
this['btnTabBg']=ig['game']['spawnEntity'](EntityPlainButton,0x28,0x32,{
'imgPath':'media/graphics/game/screeningame/ui/tabbackground.png','sfx':'tabSound2','callbackClick':_0x135f17
});
this['btnCoverBg']=ig['game']['spawnEntity'](EntityImage,0x28,0x32,{
'imgPath':'media/graphics/game/screeningame/ui/tabcover.png','zIndex':0x1750c
});
_0x135f17=this['switchActivePart']['bind'](this,0x0);
this['btnCastleType1']=this['partsBtnContainer']['addEntity'](EntityToggleButton,0x5,0x96,{
'imgOffPath':'media/graphics/game/screeningame/ui/piececategory_01.png','imgPath':'media/graphics/game/screeningame/ui/piececategory_01_selected.png','sfx':'tabSound2','callbackClick':_0x135f17
});
this['partsBtn']['push'](this['btnCastleType1']);
this['screenButtons']['push'](this['btnCastleType1']);
_0x135f17=this['switchActivePart']['bind'](this,0x1);
this['btnCastleType2']=this['partsBtnContainer']['addEntity'](EntityToggleButton,0x5,0xc8,{
'imgOffPath':'media/graphics/game/screeningame/ui/piececategory_02.png','imgPath':'media/graphics/game/screeningame/ui/piececategory_02_selected.png','sfx':'tabSound2','callbackClick':_0x135f17
});
this['partsBtn']['push'](this['btnCastleType2']);
this['screenButtons']['push'](this['btnCastleType2']);
_0x135f17=this['switchActivePart']['bind'](this,0x2);
this['btnCastleType3']=this['partsBtnContainer']['addEntity'](EntityToggleButton,0x5,0xfa,{
'imgOffPath':'media/graphics/game/screeningame/ui/piececategory_03.png','imgPath':'media/graphics/game/screeningame/ui/piececategory_03_selected.png','sfx':'tabSound2','callbackClick':_0x135f17
});
this['partsBtn']['push'](this['btnCastleType3']);
this['screenButtons']['push'](this['btnCastleType3']);
_0x135f17=this['switchActivePart']['bind'](this,0x3);
this['btnCastleType4']=this['partsBtnContainer']['addEntity'](EntityToggleButton,0x5,0x12c,{
'imgOffPath':'media/graphics/game/screeningame/ui/piececategory_04.png','imgPath':'media/graphics/game/screeningame/ui/piececategory_04_selected.png','sfx':'tabSound2','callbackClick':_0x135f17
});
this['partsBtn']['push'](this['btnCastleType4']);
this['screenButtons']['push'](this['btnCastleType4']);
_0x135f17=this['switchActivePart']['bind'](this,0x4);
this['btnCastleType5']=this['partsBtnContainer']['addEntity'](EntityToggleButton,0x5,0x15e,{
'imgOffPath':'media/graphics/game/screeningame/ui/piececategory_05.png','imgPath':'media/graphics/game/screeningame/ui/piececategory_05_selected.png','sfx':'tabSound2','callbackClick':_0x135f17
});
this['partsBtn']['push'](this['btnCastleType5']);
this['screenButtons']['push'](this['btnCastleType5']);
_0x135f17=this['switchActivePart']['bind'](this,0x5);
this['btnCastleField']=this['partsBtnContainer']['addEntity'](EntityToggleButton,0x5,0x190,{
'imgOffPath':'media/graphics/game/screeningame/ui/piececategory_06.png','imgPath':'media/graphics/game/screeningame/ui/piececategory_06_selected.png','sfx':'tabSound2','callbackClick':_0x135f17
});
this['partsBtn']['push'](this['btnCastleField']);
this['screenButtons']['push'](this['btnCastleField']);
this['scrollBar']=ig['game']['spawnEntity'](EntityScrollBar,0x91,this['menuMask']['y'],{
'zIndex':0x1f4
});
this['screenButtons']['push'](this['btnSettings']);
this['screenButtons']['push'](this['btnDone']);
this['screenButtons']['push'](this['btnZoom']);
this['screenButtons']['push'](this['btnUndo']);
this['screenButtons']['push'](this['btnRedo']);
this['screenButtons']['push'](this['btnReset']);
this['screenButtons']['push'](this['btnCoverParts']);
this['screenButtons']['push'](this['btnTabParts']);
this['screenButtons']['push'](this['btnCoverObject']);
this['screenButtons']['push'](this['btnTabObject']);
this['screenButtons']['push'](this['btnCoverBg']);
this['screenButtons']['push'](this['btnTabBg']);
this['screenButtons']['push'](this['scrollBar']);
this['parent']();

},'setOptions':function(){
for(var _0x5c83c4=0x0;
_0x5c83c4<this['bgOptionsCount'];
_0x5c83c4++){
var _0x26ab5a='media/graphics/game/screeningame/thumbnails/bg_thumbnail_'+_0x5c83c4+'.png',_0x2877ed=this['setCanvasBG']['bind'](this,_0x5c83c4),_0x586b60=new ig['Image'](_0x26ab5a);
this['bgContainer']['addEntity'](EntityImage,0x36-0.5*_0x586b60['width'],0x58*_0x5c83c4,{
'imgPath':_0x26ab5a,'zIndex':0x64,'mask':this['menuMask'],'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'clicked':_0x2877ed
});

}var _0x5c83c4=0x0,_0x4d8600;
for(_0x4d8600 in spriteSheets['castleObjects']['frames'])_0x2877ed=this['selectSticker']['bind'](this,_0x4d8600,EntityStickerType['object']),_0x26ab5a=spriteSheets['castleObjects']['frames'][_0x4d8600]['frame']['w'],this['objectsContainer']['addEntity'](EntitySpriteImage,0x3b-0.5*_0x26ab5a,0x58*_0x5c83c4,{
'spriteID':_0x4d8600,'spritesheet':'castleObjects','zIndex':0x64,'mask':this['menuMask'],'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'clicked':_0x2877ed
}),_0x5c83c4++;
for(_0x4d8600=0x0;
_0x4d8600<this['partsCategoryCount'];
_0x4d8600++){
_0x586b60=0x0;
_0x4d8600==this['partsCategoryCount']-0x1&&(_0x586b60=0xa);
for(var _0x25f4a6=new Container(this['menuMask']['x'],this['menuMask']['y']),_0x5c83c4=0x1;
_0x5c83c4<=this['partsOptionsCount'][_0x4d8600];
_0x5c83c4++){
var _0x4f7f23='castle_parts_'+_0x4d8600+'_'+_0x5c83c4,_0x26ab5a=spriteSheets['castleParts']['frames'][_0x4f7f23]['frame']['w'],_0x2877ed=this['selectSticker']['bind'](this,_0x4f7f23,EntityStickerType['part']),_0x420a4b=0x58*(_0x5c83c4-0x1),_0x563c9f=0x3b+_0x586b60,_0x2877ed=_0x25f4a6['addEntity'](EntitySpriteImage,_0x563c9f-0.5*_0x26ab5a,_0x420a4b,{
'spriteID':_0x4f7f23,'spritesheet':'castleParts','zIndex':0x64,'mask':this['menuMask'],'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'clicked':_0x2877ed
});
0x3c<_0x26ab5a&&(_0x4f7f23=0x3c/_0x26ab5a,_0x25f4a6['setEntScale'](_0x2877ed,_0x4f7f23),_0x25f4a6['updateEntityBasePosition'](_0x2877ed,_0x563c9f-0.5*_0x26ab5a*_0x4f7f23,_0x420a4b));

}this['partsSubcon']['push'](_0x25f4a6);

}this['setActivePartCategory'](0x0);

},'setActiveTab':function(_0x32f8d5){
this['activeTab']=_0x32f8d5;
this['scrollBar']['value']=0x0;
this['scrollBar']['visible']=!0x0;
this['scrollBar']['enable']();
this['partsContainer']['setVisibilty'](!0x1);
this['objectsContainer']['setVisibilty'](!0x1);
this['bgContainer']['setVisibilty'](!0x1);
this['btnCoverParts']['visible']=!0x0;
this['btnCoverObject']['visible']=!0x0;
this['btnCoverBg']['visible']=!0x0;
this['btnTabParts']['pos']['y']=0x32;
this['btnTabObject']['pos']['y']=0x32;
this['btnTabBg']['pos']['y']=0x32;
switch(_0x32f8d5){
case 0x0:this['setActivePartCategory'](this['activePartCategory']);
this['objectsContainer']['updatePosition'](-0xf423f,-0xf423f);
this['bgContainer']['updatePosition'](-0xf423f,-0xf423f);
this['partsBtnContainer']['updatePosition'](0x0,0x0);
this['btnCoverParts']['visible']=!0x1;
this['activeContainer']=this['partsContainer'];
this['btnTabParts']['pos']['y']=0x2d;
break;
case 0x1:this['objectsContainer']['setVisibilty'](!0x0);
this['partsContainer']['updatePosition'](-0xf423f,-0xf423f);
this['bgContainer']['updatePosition'](-0xf423f,-0xf423f);
this['partsBtnContainer']['updatePosition'](-0xf423f,-0xf423f);
this['btnCoverObject']['visible']=!0x1;
this['scrollHeight']=this['objectOptionsHeight']-this['menuMask']['height'];
this['activeContainer']=this['objectsContainer'];
this['btnTabObject']['pos']['y']=0x2d;
break;
default:this['bgContainer']['setVisibilty'](!0x0),this['partsContainer']['updatePosition'](-0xf423f,-0xf423f),this['objectsContainer']['updatePosition'](-0xf423f,-0xf423f),this['partsBtnContainer']['updatePosition'](-0xf423f,-0xf423f),this['btnCoverBg']['visible']=!0x1,this['scrollHeight']=this['bgOptionsHeight']-this['menuMask']['height'],this['activeContainer']=this['bgContainer'],this['btnTabBg']['pos']['y']=0x2d;

}this['activeContainer']['updatePosition'](this['menuMask']['x'],this['menuMask']['y']);

},'switchActivePart':function(_0x2357b5){
this['activePartCategory']=_0x2357b5;
this['setActiveTab'](0x0);
0x5==_0x2357b5&&(this['scrollBar']['value']=0x1,this['scrollBar']['visible']=!0x1,this['scrollBar']['disable']());

},'setActivePartCategory':function(_0xadead3){
for(var _0x5a86ba=0x0;
_0x5a86ba<this['partsCategoryCount'];
_0x5a86ba++){
var _0x4e4ede=this['partsBtn'][_0x5a86ba];
_0x5a86ba==_0xadead3?(this['partsSubcon'][_0x5a86ba]['updatePosition'](this['menuMask']['x'],this['menuMask']['y']),this['partsSubcon'][_0x5a86ba]['setVisibilty'](!0x0),this['partsContainer']=this['partsSubcon'][_0x5a86ba],this['scrollHeight']=this['partOptionsHeight'][_0x5a86ba]-this['menuMask']['height'],_0x4e4ede&&_0x4e4ede['setState'](!0x0)):(this['partsSubcon'][_0x5a86ba]['updatePosition'](-0xf423f,-0xf423f),this['partsSubcon'][_0x5a86ba]['setVisibilty'](!0x1),_0x4e4ede&&_0x4e4ede['setState'](!0x1));

}
},'setCanvasBG':function(_0xe1f709){
this['stickerBook']['setBg'](_0xe1f709);

},'release':function(){
if(this['cursorSticker']&&this['currentSticker']){
var _0x439521=this['pointer']['pos'],_0x910aee=!!this['removedSticker'],_0x53171c=_0x439521['x']+this['cursorOffset']['x'],_0x45f42b=_0x439521['y']+this['cursorOffset']['y'],_0x124b02=_0x53171c-this['canvasMask']['x'],_0xd92a09=_0x45f42b-this['canvasMask']['y'];
this['isZoomed']&&(_0x124b02+=this['canvasMask']['x']-this['canvasContainer']['x'],_0x124b02/=this['canvasZoomScale'],_0xd92a09+=this['canvasMask']['y']-this['canvasContainer']['y'],_0xd92a09/=this['canvasZoomScale']);
_0x439521=Math['round'](_0x124b02/this['cellSize']);
_0x124b02=_0x439521*this['cellSize'];
'castle_parts_3_13'==this['currentSticker']&&(_0x124b02-=0x5);
'castle_parts_3_1'==this['currentSticker']&&(_0x124b02+=0xa);
var _0x4bbba0=Math['round'](_0xd92a09/this['cellSize']),_0xd92a09=_0x4bbba0*this['cellSize'];
if(this['cursorSticker']&&(_0x53171c+this['cursorSticker']['size']['x']>this['placementBoundX']||_0x45f42b+this['cursorSticker']['size']['y']>this['placementBoundY']||_0x53171c<this['canvasMask']['x']||_0x45f42b<this['canvasMask']['y']))this['removedSticker']&&(_0x910aee={

},_0x910aee['sticker']=this['removedSticker'],_0x910aee['type']=InputType['REMOVE'],_0x910aee['x']=this['removedSticker']['baseX'],_0x910aee['y']=this['removedSticker']['baseY'],this['inputQueue']['push'](_0x910aee),this['clearUndoneQueue']()),this['selectSticker'](),this['removedSticker']=null;
else{
_0x910aee&&(this['currentStickerType']=this['removedSticker']['stickerType']);
ig['collisionData']||(ig['collisionData']=new CollisionData());
_0x53171c=ig['collisionData']['get'](this['currentSticker'],this['currentStickerType']);
if(this['collsionMap']['check'](_0x53171c,_0x4bbba0,_0x439521))_0x910aee&&(_0x910aee=this['removedSticker']['pos']['x']-this['canvasContainer']['x'],_0x439521=this['removedSticker']['pos']['y']-this['canvasContainer']['y'],this['isZoomed']&&(_0x910aee/=this['canvasZoomScale'],_0x439521/=this['canvasZoomScale']),this['recycleSticker'](this['removedSticker'],_0x910aee,_0x439521,!0x1));
else{
_0x45f42b=this['currentStickerType']==EntityStickerType['part']?this['castlePartZIndex']:this['castleObjectZIndex'];
if((_0x124b02=_0x910aee?this['recycleSticker'](this['removedSticker'],_0x124b02,_0xd92a09,!0x0):this['placeSticker'](this['currentStickerType'],_0x124b02,_0xd92a09,_0x45f42b))&&!_0x910aee)_0x910aee={

},_0x910aee['sticker']=_0x124b02,_0x910aee['type']=InputType['ADD'],this['inputQueue']['push'](_0x910aee),this['clearUndoneQueue']();
_0x124b02['collisionData']=_0x53171c;
this['collsionMap']['place'](_0x53171c,_0x4bbba0,_0x439521);

}this['selectSticker']();
this['removedSticker']=null;
this['moveCanvas'](Infinity,Infinity);

}
}
},'clearUndoneQueue':function(){
if(this['undoneQueue']){
for(;
0x0<this['undoneQueue']['length'];
)this['undoneQueue']['pop']();
this['undoneQueue']=[];
this['btnRedo']['enabled']=!0x1;

}
},'clearInputQueue':function(){
if(this['inputQueue']){
for(;
0x0<this['inputQueue']['length'];
)this['inputQueue']['pop']();
this['inputQueue']=[];
this['btnUndo']['enabled']=!0x1;

}
},'highlightSticker':null,'selectSticker':function(_0x383e57,_0x3c5d15){
this['currentSticker']=_0x383e57;
this['currentStickerType']=_0x3c5d15;
this['prevPointerY']=this['prevPointerX']=null;
if(!_0x383e57||''==_0x383e57)this['cursorSticker']&&(this['cursorSticker']['visible']=!0x1),this['highlightSticker']&&(this['highlightSticker']['visible']=!0x1);
else{
var _0x1bcc59='castleParts';
_0x3c5d15==EntityStickerType['object']&&(_0x1bcc59='castleObjects');
this['cursorSticker']?(this['cursorSticker']['changeImage'](_0x383e57,_0x1bcc59),this['cursorSticker']['visible']=!0x0,this['highlightSticker']['changeImage'](_0x383e57,_0x1bcc59),this['highlightSticker']['visible']=!0x0):(this['cursorSticker']=ig['game']['spawnEntity'](EntitySpriteImage,0x0,0x0,{
'stickerName':_0x383e57,'spriteID':_0x383e57,'spritesheet':_0x1bcc59,'zIndex':0x184a2,'alpha':0.5
}),this['highlightSticker']=this['canvasContainer']['addEntity'](EntitySpriteImage,0x0,0x0,{
'stickerName':_0x383e57,'spriteID':_0x383e57,'spritesheet':_0x1bcc59,'zIndex':0x1843e,'logPos':!0x0
}));
_0x1bcc59=this['pointer']['pos'];
this['cursorSticker']['pos']['x']=_0x1bcc59['x']+this['cursorOffset']['x'];
this['cursorSticker']['pos']['y']=_0x1bcc59['y']+this['cursorOffset']['y'];
this['cursorSticker']['visible']&&this['positionHighlight']();
this['cursorSticker']['draw']();
this['highlightSticker']['draw']();
this['isZoomed']&&(this['cursorSticker']['setScale'](this['canvasZoomScale'],this['canvasZoomScale']),this['highlightSticker']['setScale'](this['canvasZoomScale'],this['canvasZoomScale']));
this['cursorOffset']['x']=-0.5*this['cursorSticker']['size']['x'];
this['cursorOffset']['y']=-0.5*this['cursorSticker']['size']['y'];

}
},'placeSticker':function(_0x3313fc,_0xb011d3,_0x2bd39b,_0x329d73){
if(this['currentSticker']&&this['buttonsEnabled'])return(_0x3313fc=this['stickerBook']['place'](this['currentSticker'],_0x3313fc,_0xb011d3,_0x2bd39b,_0x329d73))&&ig['soundHandler']['sfxPlayer']['play'](this['stickerSFX']),this['selectSticker'](null),_0x3313fc;

},'recycleSticker':function(_0x496561,_0x24d529,_0x54d7bd,_0x1a3de8){
if(_0x496561){
ig['soundHandler']['sfxPlayer']['play'](this['stickerSFX']);
var _0x51bf27=_0x496561['baseX'],_0x500043=_0x496561['baseY'];
this['stickerBook']['reuseSticker'](_0x496561,_0x24d529,_0x54d7bd);
_0x1a3de8?_0x51bf27==_0x496561['baseX']&&_0x500043==_0x496561['baseY']||(_0x1a3de8={

},_0x1a3de8['sticker']=_0x496561,_0x1a3de8['type']=InputType['MOVE'],_0x1a3de8['x']=_0x51bf27,_0x1a3de8['y']=_0x500043,_0x1a3de8['x2']=_0x24d529,_0x1a3de8['y2']=_0x54d7bd,this['inputQueue']['push'](_0x1a3de8),this['clearUndoneQueue']()):(_0x24d529=Math['round'](_0x24d529/this['cellSize']),_0x54d7bd=Math['round'](_0x54d7bd/this['cellSize']),this['collsionMap']['place'](_0x496561['collisionData'],_0x54d7bd,_0x24d529));
return _0x496561;

}
},'removeSticker':function(_0x44478f,_0x282e20){
_0x44478f&&(this['removeStickerFromCollisionMap'](_0x44478f),this['stickerBook']['remove'](_0x44478f)&&_0x282e20&&(this['removedSticker']=_0x44478f,this['selectSticker'](_0x44478f['stickerName'],_0x44478f['stickerType'],!0x0)));

},'removeStickerFromCollisionMap':function(_0x3a0fed){
var _0x54625d=this['stickerBook']['getStickerPos'](_0x3a0fed),_0x1cae78=Math['round'](_0x54625d['x']/(this['cellSize']/this['canvasContainer']['scaleX'])),_0x54625d=Math['round'](_0x54625d['y']/(this['cellSize']/this['canvasContainer']['scaleY']));
'castle_parts_3_1'==_0x3a0fed['stickerName']&&_0x1cae78--;
this['collsionMap']['remove'](_0x3a0fed['collisionData'],_0x54625d,_0x1cae78);

},'undo':function(){
var _0x18b46a=this['inputQueue']['pop']();
if(_0x18b46a){
var _0x55bf92=_0x18b46a['sticker'];
if(_0x18b46a['type']==InputType['ADD'])this['removeSticker'](_0x55bf92,!0x1),this['selectSticker'](null);
else{
var _0x3035f8=_0x18b46a['x'],_0x619b82=_0x18b46a['y'],_0x49d6fd=this['canvasContainer']['x'],_0x35d95c=this['canvasContainer']['y'],_0x12ca6e=this['isZoomed'];
_0x12ca6e&&this['forcedZoomOut']();
_0x18b46a['type']==InputType['MOVE']&&this['removeStickerFromCollisionMap'](_0x55bf92);
this['recycleSticker'](_0x55bf92,_0x3035f8,_0x619b82);
_0x12ca6e&&(this['forcedZoom'](),this['moveCanvas'](_0x49d6fd,_0x35d95c));

}this['undoneQueue']['push'](_0x18b46a);

}
},'redo':function(){
var _0x427150=this['undoneQueue']['pop']();
if(_0x427150){
var _0x456b0d=_0x427150['sticker'];
if(_0x427150['type']==InputType['ADD'])this['recycleSticker'](_0x456b0d,_0x456b0d['baseX'],_0x456b0d['baseY']);
else if(this['removeSticker'](_0x456b0d,!0x0),this['selectSticker'](null),_0x427150['type']==InputType['MOVE']){
var _0x3bda1c=_0x427150['x2'],_0xbba794=_0x427150['y2'],_0x9a51b1=this['canvasContainer']['x'],_0x522ab7=this['canvasContainer']['y'],_0x4e6ad2=this['isZoomed'];
_0x4e6ad2&&this['forcedZoomOut']();
this['recycleSticker'](_0x456b0d,_0x3bda1c,_0xbba794);
this['removedSticker']=null;
_0x4e6ad2&&(this['forcedZoom'](),this['moveCanvas'](_0x9a51b1,_0x522ab7));

}this['inputQueue']['push'](_0x427150);

}
},'forcedZoom':function(){
this['isZoomed']||(this['zoom'](),this['btnZoom']['toggle']());

},'forcedZoomOut':function(){
this['isZoomed']&&(this['zoom'](),this['btnZoom']['toggle']());

},'zoom':function(){
(this['isZoomed']=!this['isZoomed'])?(this['canvasContainer']['updateScale'](this['canvasZoomScale'],this['canvasZoomScale']),this['cursorSticker']&&this['cursorSticker']['setScale'](this['canvasZoomScale'],this['canvasZoomScale']),this['highlightSticker']&&this['highlightSticker']['setScale'](this['canvasZoomScale'],this['canvasZoomScale'])):(this['canvasContainer']['updateScale'](0x1,0x1),this['canvasContainer']['updatePosition'](this['canvasMask']['x'],this['canvasMask']['y']),this['cursorSticker']&&this['cursorSticker']['setScale'](0x1,0x1),this['highlightSticker']&&this['highlightSticker']['setScale'](0x1,0x1));

},'completeCanvas':function(){
ig['game']['currentSaveData']=this['stickerBook']['getData']();

},'loadCanvas':function(){
ig['game']['currentSaveData']?this['stickerBook']['loadFromData'](ig['game']['currentSaveData']):this['stickerBook']['load'](ig['game']['currentSaveKey']);
for(var _0x31fd23=0x0;
_0x31fd23<this['stickerBook']['stickers']['length'];
_0x31fd23++){
var _0x187350=this['stickerBook']['stickers'][_0x31fd23],_0x2da371=Math['round'](_0x187350['baseX']/this['cellSize']),_0x7a23f1=Math['round'](_0x187350['baseY']/this['cellSize']),_0x43c73c=ig['collisionData']['get'](_0x187350['stickerName'],_0x187350['stickerType']);
_0x187350['collisionData']=_0x43c73c;
this['collsionMap']['place'](_0x43c73c,_0x7a23f1,_0x2da371);

}ig['game']['currentSaveData']=null;

},'settingsBtnClicked':function(){
this['deactivateButtons']();
var _0x548cc2=this['resetCancel']['bind'](this);
this['showPopup'](EntityPopupSettings,{
'hasHomeButton':!0x0,'callbackConfirm':_0x548cc2
});

},'doneBtnClicked':function(){
this['forcedZoomOut']();
this['completeCanvas']();
this['changeScreen']();

},'zoomBtnClicked':function(){
this['zoom']();

},'undoBtnClicked':function(){
this['undo']();

},'redoBtnClicked':function(){
this['redo']();

},'resetBtnClicked':function(){
var _0x15c32c=this['clearStickerBook']['bind'](this),_0x5490c2=this['resetCancel']['bind'](this);
this['deactivateButtons']();
this['showPopup'](EntityPopupConfirmation,{
'message':_STRINGS['Game']['ResetConfirm'],'callbackConfirm':_0x15c32c,'callbackDecline':_0x5490c2
});

},'deactivateButtons':function(){
this['partsContainer']['setVisibilty'](!0x1);
this['objectsContainer']['setVisibilty'](!0x1);
this['bgContainer']['setVisibilty'](!0x1);
this['btnCoverParts']['visible']=!0x0;
this['btnCoverObject']['visible']=!0x0;
this['btnCoverBg']['visible']=!0x0;
this['partsContainer']['updatePosition'](-0xf423f,-0xf423f);
this['objectsContainer']['updatePosition'](-0xf423f,-0xf423f);
this['partsBtnContainer']['updatePosition'](-0xf423f,-0xf423f);
this['bgContainer']['updatePosition'](-0xf423f,-0xf423f);
this['stickerBook']['isEditable']=!0x1;

},'resetCancel':function(){
this['stickerBook']['isEditable']=!0x0;

},'clearStickerBook':function(){
this['collsionMap']['clear'](this['canvasMask']['height']/this['cellSize'],this['canvasMask']['width']/this['cellSize']);
this['stickerBook']['reset'](this['stickerBookSetting']);
this['clearUndoneQueue']();
this['clearInputQueue']();
this['forcedZoomOut']();

},'exit':function(){
this['kill']();
ig['game']['director']['jumpTo'](LevelTitlescreen);

},'update':function(){
var _0x39ba34=this['pointer']['pos'],_0x551af4=ig['system']['tick'];
this['parent']();
if(this['stickerBook'])for(;
0x0<this['stickerBook']['toRemove']['length'];
){
var _0xac0e1f=this['stickerBook']['toRemove']['pop']();
this['removeSticker'](_0xac0e1f,!0x0);

}ig['input']['pressed']('mwheeldown')&&this['scrollBar']['scrollDown']();
ig['input']['pressed']('mwheelup')&&this['scrollBar']['scrollUp']();
this['activeContainer']['updatePosition'](this['activeContainer']['x'],this['menuMask']['y']-this['scrollBar']['value']*this['scrollHeight']);
this['buttonsEnabled']&&ig['input']['released']('mclick')&&this['release']();
this['cursorSticker']&&(this['cursorSticker']['pos']['x']=_0x39ba34['x']+this['cursorOffset']['x'],this['cursorSticker']['pos']['y']=_0x39ba34['y']+this['cursorOffset']['y'],this['cursorSticker']['visible']&&this['positionHighlight']());
this['isZoomed']&&(this['cursorSticker']&&this['cursorSticker']['visible']?this['panCanvas'](_0x39ba34['x'],_0x39ba34['y'],_0x551af4):ig['input']['state']('mclick')?this['dragCanvas'](_0x39ba34['x'],_0x39ba34['y']):this['prevPointerY']=this['prevPointerX']=null);
ig['game']['sortEntitiesDeferred']();
this['btnRedo']['enabled']=0x0<this['undoneQueue']['length'];
this['btnUndo']['enabled']=0x0<this['inputQueue']['length'];

},'panCanvas':function(_0x7b4f55,_0x2790cd,_0xac859d){
_0x7b4f55=isNaN(_0x7b4f55)?0x0:_0x7b4f55;
_0x2790cd=isNaN(_0x2790cd)?0x0:_0x2790cd;
var _0x53f7d4=isNaN(_0xac859d)?0x0:_0xac859d;
_0xac859d=this['canvasContainer']['x'];
var _0x40bae7=this['canvasContainer']['y'],_0x53f7d4=this['panSpeed']*_0x53f7d4;
_0x7b4f55>=this['canvasMask']['x']&&_0x7b4f55<=this['panPads']['left']&&(_0xac859d+=_0x53f7d4);
_0x7b4f55<=this['canvasMask']['x']+this['canvasMask']['width']&&_0x7b4f55>=this['panPads']['right']&&(_0xac859d-=_0x53f7d4);
_0x2790cd>=this['canvasMask']['y']&&_0x2790cd<=this['panPads']['top']&&(_0x40bae7+=_0x53f7d4);
_0x2790cd<=this['canvasMask']['y']+this['canvasMask']['height']&&_0x2790cd>=this['panPads']['bottom']&&(_0x40bae7-=_0x53f7d4);
this['moveCanvas'](_0xac859d,_0x40bae7);

},'prevPointerX':null,'prevPointerY':null,'dragSensitivity':0.005,'dragCanvas':function(_0x38a2e5,_0x5bb42a){
if(!this['currentSticker']){
var _0x55bc63=isNaN(_0x38a2e5)?0x0:_0x38a2e5,_0x3eb6d7=isNaN(_0x5bb42a)?0x0:_0x5bb42a;
if(_0x55bc63<this['canvasMask']['x']||_0x55bc63>this['canvasMask']['x']+this['canvasMask']['width']||_0x3eb6d7<this['canvasMask']['y']||_0x3eb6d7>this['canvasMask']['y']+this['canvasMask']['height'])this['prevPointerY']=this['prevPointerX']=null;
else{
if(!isNaN(this['prevPointerX'])&&!isNaN(this['prevPointerY'])&&!(null==this['prevPointerX']||null==this['prevPointerY'])){
var _0x4262dd=_0x55bc63-this['prevPointerX'],_0xabff80=_0x3eb6d7-this['prevPointerY'];
Math['abs'](_0x4262dd)>this['cellSize']&&(_0x4262dd=this['cellSize']*Math['sign'](_0x4262dd));
Math['abs'](_0xabff80)>this['cellSize']&&(_0xabff80=this['cellSize']*Math['sign'](_0xabff80));
var _0x3902ad=this['panSpeed']*this['dragSensitivity'];
this['moveCanvas'](this['canvasContainer']['x']+_0x3902ad*_0x4262dd,this['canvasContainer']['y']+_0x3902ad*_0xabff80);

}this['prevPointerX']=_0x55bc63;
this['prevPointerY']=_0x3eb6d7;

}
}
},'moveCanvas':function(_0x323237,_0x1b3b52){
var _0x53ba12=isNaN(_0x323237)?0x0:_0x323237,_0xcd7597=isNaN(_0x1b3b52)?0x0:_0x1b3b52;
if(_0x53ba12>this['panBounds']['left']||_0x53ba12<this['panBounds']['right'])_0x53ba12=this['canvasContainer']['x'];
if(_0xcd7597>this['panBounds']['top']||_0xcd7597<this['panBounds']['bottom'])_0xcd7597=this['canvasContainer']['y'];
this['canvasContainer']['updatePosition'](_0x53ba12,_0xcd7597);

},'positionHighlight':function(){
if(this['cursorSticker']&&this['currentSticker']){
var _0x142fdc=this['cursorSticker']['pos'],_0xafc81f=_0x142fdc['x']-this['canvasMask']['x'],_0x142fdc=_0x142fdc['y']-this['canvasMask']['y'];
this['isZoomed']&&(_0xafc81f+=this['canvasMask']['x']-this['canvasContainer']['x'],_0xafc81f/=this['canvasZoomScale'],_0x142fdc+=this['canvasMask']['y']-this['canvasContainer']['y'],_0x142fdc/=this['canvasZoomScale']);
_0xafc81f=Math['round'](_0xafc81f/this['cellSize'])*this['cellSize'];
'castle_parts_3_13'==this['currentSticker']&&(_0xafc81f-=0x5);
'castle_parts_3_1'==this['currentSticker']&&(_0xafc81f+=0xa);
var _0x142fdc=Math['round'](_0x142fdc/this['cellSize'])*this['cellSize'],_0x201da4=this['cursorSticker']['size']['y']/this['canvasContainer']['scaleY']%this['cellSize'];
0x2<_0x201da4&&(_0x142fdc+=this['cellSize']-_0x201da4);
this['canvasContainer']['updateEntityBasePosition'](this['highlightSticker'],_0xafc81f,_0x142fdc);

}
},'kill':function(){
this['canvasContainer']['dispose']();
this['partsContainer']['dispose']();
this['objectsContainer']['dispose']();
this['bgContainer']['dispose']();
this['activeContainer']['dispose']();
this['parent']();

},'draw':function(){
this['parent']();

},'enableButtons':function(){
this['buttonsEnabled']||(this['parent'](),this['setActiveTab'](this['activeTab']));

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.gamescreen')['requires']('impact.image','game.entities.screens.screen-game')['defines'](function(){
LevelGamescreen={
'entities':[{
'type':'EntityScreenGame','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.screens.screen-end')['requires']('game.utils.display.screen','plugins.clickable-div-layer')['defines'](function(){
EntityScreenEnd=ig['Screen']['extend']({
'bgPath':'media/graphics/game/screeningame/backgrounds/ingamebg.png','canvasMask':{
'x':0x8c,'y':0x14,'width':0x280,'height':0x1f4
},'stickerBook':null,'border':null,'btnSave':null,'btnDownload':null,'btnBack':null,'isDownloading':!0x1,'downloadPhase':0x0,'downloadLink':null,'isIE':!0x1,'init':function(){
this['parent'](0x0,0x0);
var _0x3cb984=new Container(this['canvasMask']['x'],this['canvasMask']['y']);
this['stickerBook']=new EntityStickerBook({
'container':_0x3cb984,'mask':this['canvasMask']
});
ig['game']['currentSaveData']?this['stickerBook']['loadFromData'](ig['game']['currentSaveData']):this['stickerBook']['load'](ig['game']['currentSaveKey']);
this['isIE']=ig['system']['context']['canvas']['msToBlob'];

},'setVisuals':function(){
this['parent']();
this['border']=ig['game']['spawnEntity'](EntityImage,this['canvasMask']['x']-0x6,this['canvasMask']['y']-0x9,{
'imgPath':'media/graphics/game/screeningame/ui/canvasborder.png','zIndex':0x1f4
});
var _0x33d85f=ig['game']['spawnEntity'](EntityImage,this['canvasMask']['x']+this['canvasMask']['width']+0x1e,0.5*ig['system']['height'],{
'imgPath':'media/graphics/game/screenend/btncontainer.png'
});
_0x33d85f['setVerticalAlign'](EntityImageVertAlign['middle']);
this['screenVisuals']['push'](this['border']);
this['screenVisuals']['push'](_0x33d85f);

},'setButtons':function(){
var _0x5b931d=this['canvasMask']['x']+this['canvasMask']['width']+53.5,_0x2e27d9=this['download']['bind'](this);
this['btnDownload']=ig['game']['spawnEntity'](EntityPlainButton,_0x5b931d,0.5*ig['system']['height']-0x47,{
'imgPath':'media/graphics/game/screenend/btndownload.png','callbackClick':_0x2e27d9
});
this['isIE']||(this['btnDownload']['isDownloadLink']=!0x0,this['btnDownload']['newWindow']=!0x0,this['btnDownload']['div_layer_name']='save-picture',this['btnDownload']['link']=ig['system']['context']['canvas']['toDataURL'](),this['btnDownload']['clickableLayer']=new ClickableDivLayer(this['btnDownload']),this['btnDownload']['clickableLayer']['showDiv'](!0x1));
_0x2e27d9=this['saveBtnClicked']['bind'](this);
this['btnSave']=ig['game']['spawnEntity'](EntityPlainButton,_0x5b931d,0.5*ig['system']['height']+0xa,{
'imgPath':'media/graphics/game/screenend/btnsave.png','callbackClick':_0x2e27d9
});
ig['game']['currentSaveData']&&(_0x5b931d=this['back']['bind'](this),this['btnBack']=ig['game']['spawnEntity'](EntityPlainButton,22.5,12.5,{
'imgPath':'media/graphics/game/screenend/btnback.png','callbackClick':_0x5b931d
}));
_0x5b931d=this['settingsBtnClicked']['bind'](this);
this['btnSettings']=ig['game']['spawnEntity'](EntityPlainButton,866.5,12.5,{
'imgPath':'media/graphics/game/generic/settingbutton.png','callbackClick':_0x5b931d
});
this['parent']();

},'back':function(){
ig['game']['currentSaveData']?ig['game']['director']['previousLevel']():ig['game']['director']['jumpTo'](LevelGalleryscreen);

},'saveBtnClicked':function(){
this['save']();
ig['game']['director']['jumpTo'](LevelGalleryscreen);

},'save':function(){
this['stickerBook']['save'](ig['game']['currentSaveKey']);

},'download':function(){
this['border']['visible']=!0x1;
this['isDownloading']=!0x0;
this['downloadPhase']=0x0;

},'settingsBtnClicked':function(){
this['showPopup'](EntityPopupSettings,{
'hasHomeButton':!0x0
});

},'kill':function(){
this['parent']();

},'update':function(){
this['parent']();
if(this['isDownloading'])if(this['downloadPhase']++,0x2==this['downloadPhase'])this['downloadLink']=ig['game']['imageCtx']['canvas']['toDataURL'](),this['downloadComplete']();
else if(0x3==this['downloadPhase']){
if(this['isIE']){
var _0x5ce3f3=ig['game']['imageCtx']['canvas']['msToBlob']();
window['navigator']['msSaveBlob'](_0x5ce3f3,ig['game']['exportFileName']+'.png');

}else this['btnDownload']['clickableLayer']['updateLink'](this['downloadLink']);
this['isDownloading']=!0x1;

}
},'draw':function(){
this['parent']();
if(this['isDownloading']&&0x1==this['downloadPhase']){
var _0x13c019=ig['system']['context']['getImageData'](this['canvasMask']['x'],this['canvasMask']['y'],this['canvasMask']['width'],this['canvasMask']['height']);
ig['game']['imageEle']['width']=this['canvasMask']['width'];
ig['game']['imageEle']['height']=this['canvasMask']['height'];
ig['game']['imageCtx']['putImageData'](_0x13c019,0x0,0x0);

}
},'downloadComplete':function(){
this['border']['visible']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.endscreen')['requires']('impact.image','game.entities.screens.screen-end')['defines'](function(){
LevelEndscreen={
'entities':[{
'type':'EntityScreenEnd','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.utils.assetloader')['requires']('impact.game')['defines'](function(){
AssetLoader=ig['Class']['extend']({
'init':function(){
this['loadTitleAssets']();
this['loadGalleryAssets']();
this['loadPopupAssets']();
this['lodGameAssets']();
this['loadStickerAssets']();

},'loadTitleAssets':function(){
new ig['Image']('media/graphics/game/generic/genericbg.png');
new ig['Image']('media/graphics/game/screentitle/castlebanner.png');
new ig['Image']('media/graphics/game/screentitle/titlelogo.png');
new ig['Image']('media/graphics/game/screentitle/playbutton.png');
new ig['Image']('media/graphics/game/screentitle/settingbuttonbig.png');
new ig['Image']('media/graphics/game/screentitle/enter-fullscreen.png');
new ig['Image']('media/graphics/game/screentitle/exit-fullscreen.png');

},'loadGalleryAssets':function(){
new ig['Image']('media/graphics/game/screengallery/galleryframe.png');
new ig['Image']('media/graphics/game/generic/headercontainer.png');
new ig['Image']('media/graphics/game/generic/homebutton.png');
new ig['Image']('media/graphics/game/generic/settingbutton.png');
new ig['Image']('media/graphics/game/screengallery/prevbutton.png');
new ig['Image']('media/graphics/game/screengallery/nextbutton.png');
new ig['Image']('media/graphics/game/screengallery/zoombutton.png');
new ig['Image']('media/graphics/game/screengallery/editbutton.png');
new ig['Image']('media/graphics/game/screengallery/deletebutton.png');

},'loadPopupAssets':function(){
new ig['Image']('media/graphics/game/generic/messagebox.png');
new ig['Image']('media/graphics/game/generic/acceptbutton.png');
new ig['Image']('media/graphics/game/generic/declinebutton.png');
new ig['Image']('media/graphics/game/generic/headercontainer.png');
new ig['Image']('media/graphics/game/generic/messagebox.png');
new ig['Image']('media/graphics/game/generic/acceptbutton.png');
new ig['Image']('media/graphics/game/generic/homebutton.png');
new ig['Image']('media/graphics/game/screentitle/playbutton.png');
new ig['Image']('media/graphics/game/generic/headercontainer.png');
new ig['Image']('media/graphics/game/generic/bgmicon.png');
new ig['Image']('media/graphics/game/generic/sfxicon.png');

},'lodGameAssets':function(){
new ig['Image']('media/graphics/game/screeningame/backgrounds/ingamebg.png');
new ig['Image']('media/graphics/game/screeningame/ui/containerpieces.png');
new ig['Image']('media/graphics/game/screeningame/ui/canvasgrid.png');
new ig['Image']('media/graphics/game/screeningame/ui/canvasborder.png');
new ig['Image']('media/graphics/game/screeningame/ui/containerbuttons.png');
new ig['Image']('media/graphics/game/generic/settingbutton.png');
new ig['Image']('media/graphics/game/screeningame/ui/btndone.png');
new ig['Image']('media/graphics/game/screeningame/ui/btnzoom.png');
new ig['Image']('media/graphics/game/screeningame/ui/btnundo.png');
new ig['Image']('media/graphics/game/screeningame/ui/btnredo.png');
new ig['Image']('media/graphics/game/screeningame/ui/btnreset.png');
new ig['Image']('media/graphics/game/screeningame/ui/tabcastlepart.png');
new ig['Image']('media/graphics/game/screeningame/ui/tabcover.png');
new ig['Image']('media/graphics/game/screeningame/ui/tabcastleobject.png');
new ig['Image']('media/graphics/game/screeningame/ui/tabcover.png');
new ig['Image']('media/graphics/game/screeningame/ui/tabbackground.png');
new ig['Image']('media/graphics/game/screeningame/ui/tabcover.png');
new ig['Image']('media/graphics/game/screeningame/ui/piececategory_01.png');
new ig['Image']('media/graphics/game/screeningame/ui/piececategory_01_selected.png');
new ig['Image']('media/graphics/game/screeningame/ui/piececategory_02.png');
new ig['Image']('media/graphics/game/screeningame/ui/piececategory_02_selected.png');
new ig['Image']('media/graphics/game/screeningame/ui/piececategory_03.png');
new ig['Image']('media/graphics/game/screeningame/ui/piececategory_03_selected.png');
new ig['Image']('media/graphics/game/screeningame/ui/piececategory_04.png');
new ig['Image']('media/graphics/game/screeningame/ui/piececategory_04_selected.png');
new ig['Image']('media/graphics/game/screeningame/ui/piececategory_05.png');
new ig['Image']('media/graphics/game/screeningame/ui/piececategory_05_selected.png');
new ig['Image']('media/graphics/game/screeningame/ui/piececategory_06.png');
new ig['Image']('media/graphics/game/screeningame/ui/piececategory_06_selected.png');

},'loadStickerAssets':function(){
new ig['Image']('media/graphics/game/screeningame/castleparts.png');
new ig['Image']('media/graphics/game/screeningame/castleobjects.png');
for(var _0x3b6671=0x0;
0xa>_0x3b6671;
_0x3b6671++)new ig['Image']('media/graphics/game/screeningame/thumbnails/bg_thumbnail_'+_0x3b6671+'.png'),new ig['Image']('media/graphics/game/screeningame/backgrounds/castle_block_back_'+_0x3b6671+'.png');

}
});

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','impact.debug.debug','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.audio.sound-handler','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.test-desktop','game.levels.test-mobile','game.levels.titlescreen','game.levels.galleryscreen','game.levels.gamescreen','game.levels.endscreen','game.utils.assetloader')['defines'](function(){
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
'name':'mjs-game-castle-blocks','version':'1.0.1','sessionData':{

},'io':null,'paused':![],'tweens':null,'exportFileName':'Castle\x20Block','loadAssets':new AssetLoader(),'init':function(){
this['tweens']=new ig['TweensHandler']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['finalize']();
this['createHiddenCanvas']();
ig['input']['bind'](ig['KEY']['MWHEEL_DOWN'],'mwheeldown');
ig['input']['bind'](ig['KEY']['MWHEEL_UP'],'mwheelup');
ig['input']['bind'](ig['KEY']['MOUSE1'],'mclick');

},'createHiddenCanvas':function(){
this['imageEle']=document['createElement']('canvas');
this['imageCtx']=this['imageEle']['getContext']('2d');

},'initData':function(){
return this['sessionData']={
'sound':0x1,'music':0x1,'level':0x1,'score':0x0,'savedcanvas':[],'tutorialseen':![]
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x464e36=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x464e36,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x464e36);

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

}catch(_0x497c26){
console['log'](_0x497c26);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
if(ig['ua']['mobile']){
this['director']=new ig['Director'](this,[LevelOpening,LevelTitlescreen,LevelGalleryscreen,LevelGamescreen,LevelEndscreen]);

}else{
this['director']=new ig['Director'](this,[LevelOpening,LevelTitlescreen,LevelGalleryscreen,LevelGamescreen,LevelEndscreen]);

}if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x4952ce){
console['log'](_0x4952ce);
console['log']('Loading\x20original\x20levels\x20...');
this['director']['loadLevel'](this['director']['currentLevel']);

}
}else{
this['director']['loadLevel'](this['director']['currentLevel']);

}if(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['spawnEntity'](EntityPointerSelector,0x32,0x32);

}ig['soundHandler']['bgmPlayer']['volume'](ig['game']['load']('music'));
ig['soundHandler']['sfxPlayer']['volume'](ig['game']['load']('sound'));
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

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
var _0x4f8c1e=ig['domHandler']['getElementById']('#play');
ig['domHandler']['hide'](_0x4f8c1e);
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

},'showOverlay':function(_0x3bc554){
for(i=0x0;
i<_0x3bc554['length'];
i++){
if($('#'+_0x3bc554[i]))$('#'+_0x3bc554[i])['show']();
if(document['getElementById'](_0x3bc554[i]))document['getElementById'](_0x3bc554[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x312e19){
for(i=0x0;
i<_0x312e19['length'];
i++){
if($('#'+_0x312e19[i]))$('#'+_0x312e19[i])['hide']();
if(document['getElementById'](_0x312e19[i]))document['getElementById'](_0x312e19[i])['style']['visibility']='hidden';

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
for(var _0x15fb1a=0x0;
_0x15fb1a<this['entities']['length'];
_0x15fb1a++){
if(this['entities'][_0x15fb1a]['ignorePause']){
this['entities'][_0x15fb1a]['update']();

}
}
},'checkWhilePaused':function(){
var _0x16af9b={

};
for(var _0xf97462=0x0;
_0xf97462<this['entities']['length'];
_0xf97462++){
var _0x47bdac=this['entities'][_0xf97462];
if(_0x47bdac['ignorePause']){
if(_0x47bdac['type']==ig['Entity']['TYPE']['NONE']&&_0x47bdac['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x47bdac['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x4bc603={

},_0x38c4ae=Math['floor'](_0x47bdac['pos']['x']/this['cellSize']),_0x14256f=Math['floor'](_0x47bdac['pos']['y']/this['cellSize']),_0x589e04=Math['floor']((_0x47bdac['pos']['x']+_0x47bdac['size']['x'])/this['cellSize'])+0x1,_0x46cff3=Math['floor']((_0x47bdac['pos']['y']+_0x47bdac['size']['y'])/this['cellSize'])+0x1;
for(var _0x2a6786=_0x38c4ae;
_0x2a6786<_0x589e04;
_0x2a6786++){
for(var _0x4c36a4=_0x14256f;
_0x4c36a4<_0x46cff3;
_0x4c36a4++){
if(!_0x16af9b[_0x2a6786]){
_0x16af9b[_0x2a6786]={

};
_0x16af9b[_0x2a6786][_0x4c36a4]=[_0x47bdac];

}else if(!_0x16af9b[_0x2a6786][_0x4c36a4]){
_0x16af9b[_0x2a6786][_0x4c36a4]=[_0x47bdac];

}else{
var _0x4ef86b=_0x16af9b[_0x2a6786][_0x4c36a4];
for(var _0x184bcc=0x0;
_0x184bcc<_0x4ef86b['length'];
_0x184bcc++){
if(_0x47bdac['touches'](_0x4ef86b[_0x184bcc])&&!_0x4bc603[_0x4ef86b[_0x184bcc]['id']]){
_0x4bc603[_0x4ef86b[_0x184bcc]['id']]=!![];
ig['Entity']['checkPair'](_0x47bdac,_0x4ef86b[_0x184bcc]);

}
}_0x4ef86b['push'](_0x47bdac);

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

},'clearCanvas':function(_0x2df211,_0x17d15c,_0x56823f){
var _0x11b0d3=_0x2df211['canvas'];
_0x2df211['clearRect'](0x0,0x0,_0x17d15c,_0x56823f);
_0x11b0d3['style']['display']='none';
_0x11b0d3['offsetHeight'];
_0x11b0d3['style']['display']='inherit';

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
},'debugCL':function(_0x460955){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x460955);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x460955);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x460955);

}this['debugLine']++;

}console['log'](_0x460955);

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
ig['visibilityHandler']=new ig['VisibilityHandler']();
ig['domHandler']=null;
ig['domHandler']=new ig['DomHandler']();
ig['domHandler']['forcedDeviceDetection']();
ig['domHandler']['forcedDeviceRotation']();
ig['apiHandler']=new ig['ApiHandler']();
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
ig['soundHandler']=null;
ig['soundHandler']=new ig['SoundHandler']();
var _0x5434f3=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x5434f3,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x5434f3,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

}ig['sizeHandler']['reorient']();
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

