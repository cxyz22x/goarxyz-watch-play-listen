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
},'Title':{
'Play':'PLAY','Settings':'SETTINGS','MoreGames':'MORE\x20GAMES'
},'Settings':{
'Header':'SETTINGS','Header2':'PAUSED','BGM':'BGM\x20%i','SFX':'SFX\x20%i','On':'ON','Off':'OFF'
},'Game':{
'Ready':'READY!','Set':'SET!','Go':'GO!','Meters':'%im','LowFuel':'LOW\x20FUEL','FuelEmpty':'FUEL\x20EMPTY','Distance':'DISTANCE','Health':'HEALTH','UnitDistance':{
'meters':{
'conversion':0x1,'unit':'m'
},'miles':{
'conversion':0x140,'unit':'mi'
},'kilometers':{
'conversion':0x3e8,'unit':'km'
}
},'UnitSpeed':{
'meter-per-second':{
'conversion':0x1,'unit':'m/s'
},'miles-per-hour':{
'conversion':2.237,'unit':'mph'
}
}
},'Results':{
'GameOver':'GAME\x20OVER','Score':'SCORE','Best':'BEST'
},'RewardedVideo':{
'MoreFuel':'MORE\x20FUEL?','Yes':'YES','No':'NO','Successful':'Reward\x20successful!','NotAvailable':'Reward\x20is\x20not\x20available,\x20please\x20try\x20again\x20later'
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
'Enabled':!0x1
},'Logo':{
'Enabled':!0x1,'Link':'http://google.com','LinkEnabled':!0x1,'NewWindow':!0x0,'Width':0xa6,'Height':0x3d
}
},'Branding':{
'Splash':{
'Enabled':!0x1
},'Logo':{
'Enabled':!0x0,'Link':'http://google.com','LinkEnabled':!0x1,'NewWindow':!0x0,'Width':0xa6,'Height':0x3d
}
},'MoreGames':{
'Enabled':!0x0,'Link':'','NewWindow':!0x0
},'TapToStartAudioUnlock':{
'Enabled':!0x1
},'Versioning':{
'Version':'1.0.0','Build':'116','DisplayLog':!0x0,'DrawVersion':!0x0,'FontSize':'16px','FontFamily':'Arial','FillStyle':'#000000'
},'RewardedVideo':{
'Enabled':!0x1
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
var _0x2816af=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x5bea8e=_0x2816af['MobileAdInGamePreroll'],_0x55336f=_0x5bea8e+_0x2816af['MobileAdInGamePreroll2'],_0x2816af=_0x55336f+_0x2816af['MobileAdInGamePreroll3'],_0x2ac284=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2ac284),_0x2ac284<=_0x5bea8e?this['selectedOverlayName']='MobileAdInGamePreroll':_0x2ac284<=_0x55336f?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x2ac284<=_0x2816af&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0xf31cf8){
var _0x37a853=_0xf31cf8,_0x501dde=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x37a853+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x37a853--,0x0>_0x37a853&&(clearInterval(_0x501dde),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x217db3=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x1836d8=_0x217db3['MobileAdInGameHeader'],_0xa7b004=_0x1836d8+_0x217db3['MobileAdInGameHeader2'],_0x217db3=_0xa7b004+_0x217db3['MobileAdInGameHeader3'],_0x1841bf=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x1841bf),_0x1841bf<=_0x1836d8?this['selectedOverlayName']='MobileAdInGameHeader':_0x1841bf<=_0xa7b004?this['selectedOverlayName']='MobileAdInGameHeader2':_0x1841bf<=_0x217db3&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x109ac0){
var _0x30d3c6=setInterval(function(){
_0x109ac0--,0x0>_0x109ac0&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x30d3c6));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x54222b=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x2d5ed9=_0x54222b['MobileAdInGameFooter'],_0x187271=_0x2d5ed9+_0x54222b['MobileAdInGameFooter2'],_0x54222b=_0x187271+_0x54222b['MobileAdInGameFooter3'],_0x41f391=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x41f391),_0x41f391<=_0x2d5ed9?this['selectedOverlayName']='MobileAdInGameFooter':_0x41f391<=_0x187271?this['selectedOverlayName']='MobileAdInGameFooter2':_0x41f391<=_0x54222b&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x116a62){
var _0x20b765=setInterval(function(){
_0x116a62--,0x0>_0x116a62&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x20b765));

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
var _0x2b8340=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x4e2f0a=_0x2b8340['MobileAdInGameEnd'],_0x225d02=_0x4e2f0a+_0x2b8340['MobileAdInGameEnd2'],_0x2b8340=_0x225d02+_0x2b8340['MobileAdInGameEnd3'],_0x465b66=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x465b66),_0x465b66<=_0x4e2f0a?this['selectedOverlayName']='MobileAdInGameEnd':_0x465b66<=_0x225d02?this['selectedOverlayName']='MobileAdInGameEnd2':_0x465b66<=_0x2b8340&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x206361){
var _0x4fe79a=_0x206361,_0x4bf1fd=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x4fe79a+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x4fe79a--,0x0>_0x4fe79a&&(clearInterval(_0x4bf1fd),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x40c8d7,_0x2e66f1){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x40c8d7['document']?_0x2e66f1(_0x40c8d7,!0x0):function(_0x57e0e0){
if(!_0x57e0e0['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x2e66f1(_0x57e0e0);

}:_0x2e66f1(_0x40c8d7);

}('undefined'!=typeof window?window:this,function(_0x27690e,_0x3be2b1){
function _0x3fed28(_0xa8274e,_0x385e2a){
_0x385e2a=_0x385e2a||_0x1f8041;
var _0x5d5384=_0x385e2a['createElement']('script');
_0x5d5384['text']=_0xa8274e,_0x385e2a['head']['appendChild'](_0x5d5384)['parentNode']['removeChild'](_0x5d5384);

}function _0x1d27f7(_0x55ec9d){
var _0x2e240e=!!_0x55ec9d&&'length'in _0x55ec9d&&_0x55ec9d['length'],_0x476e4c=_0x4b878f['type'](_0x55ec9d);
return'function'!==_0x476e4c&&!_0x4b878f['isWindow'](_0x55ec9d)&&('array'===_0x476e4c||0x0===_0x2e240e||'number'==typeof _0x2e240e&&0x0<_0x2e240e&&_0x2e240e-0x1 in _0x55ec9d);

}function _0x10e8f5(_0x516f5f,_0x3e8774){
return _0x516f5f['nodeName']&&_0x516f5f['nodeName']['toLowerCase']()===_0x3e8774['toLowerCase']();

}function _0xcb55f1(_0x418239,_0x1b844c,_0xd12450){
return _0x4b878f['isFunction'](_0x1b844c)?_0x4b878f['grep'](_0x418239,function(_0x515429,_0x191007){
return!!_0x1b844c['call'](_0x515429,_0x191007,_0x515429)!==_0xd12450;

}):_0x1b844c['nodeType']?_0x4b878f['grep'](_0x418239,function(_0x2520fe){
return _0x2520fe===_0x1b844c!==_0xd12450;

}):'string'!=typeof _0x1b844c?_0x4b878f['grep'](_0x418239,function(_0x55924b){
return-0x1<_0x28e10f['call'](_0x1b844c,_0x55924b)!==_0xd12450;

}):_0x13ccd0['test'](_0x1b844c)?_0x4b878f['filter'](_0x1b844c,_0x418239,_0xd12450):(_0x1b844c=_0x4b878f['filter'](_0x1b844c,_0x418239),_0x4b878f['grep'](_0x418239,function(_0x3b3585){
return-0x1<_0x28e10f['call'](_0x1b844c,_0x3b3585)!==_0xd12450&&0x1===_0x3b3585['nodeType'];

}));

}function _0x2c78ea(_0x12079e,_0x29f622){
for(;
(_0x12079e=_0x12079e[_0x29f622])&&0x1!==_0x12079e['nodeType'];
);
return _0x12079e;

}function _0x26bdbb(_0x3cf3e3){
return _0x3cf3e3;

}function _0x1c511b(_0xa5a25){
throw _0xa5a25;

}function _0x39831f(_0x378fc5,_0x35159e,_0x2fa850,_0x4c088b){
var _0x443936;
try{
_0x378fc5&&_0x4b878f['isFunction'](_0x443936=_0x378fc5['promise'])?_0x443936['call'](_0x378fc5)['done'](_0x35159e)['fail'](_0x2fa850):_0x378fc5&&_0x4b878f['isFunction'](_0x443936=_0x378fc5['then'])?_0x443936['call'](_0x378fc5,_0x35159e,_0x2fa850):_0x35159e['apply'](void 0x0,[_0x378fc5]['slice'](_0x4c088b));

}catch(_0xa6cb7a){
_0x2fa850['apply'](void 0x0,[_0xa6cb7a]);

}
}function _0xb4ba8b(){
_0x1f8041['removeEventListener']('DOMContentLoaded',_0xb4ba8b),_0x27690e['removeEventListener']('load',_0xb4ba8b),_0x4b878f['ready']();

}function _0x19a130(){
this['expando']=_0x4b878f['expando']+_0x19a130['uid']++;

}function _0x52a8c6(_0x2a0160,_0x1cb6fd,_0x313c20){
var _0x3b1613;
if(void 0x0===_0x313c20&&0x1===_0x2a0160['nodeType']){
if(_0x3b1613='data-'+_0x1cb6fd['replace'](_0x4f1def,'-$&')['toLowerCase'](),_0x313c20=_0x2a0160['getAttribute'](_0x3b1613),'string'==typeof _0x313c20){
try{
_0x313c20='true'===_0x313c20||'false'!==_0x313c20&&('null'===_0x313c20?null:_0x313c20===+_0x313c20+''?+_0x313c20:_0x2177c8['test'](_0x313c20)?JSON['parse'](_0x313c20):_0x313c20);

}catch(_0xe9ebb2){

}_0x7d510e['set'](_0x2a0160,_0x1cb6fd,_0x313c20);

}else _0x313c20=void 0x0;

}return _0x313c20;

}function _0x546b5d(_0x1df789,_0x3926b5,_0x2e9bb0,_0x4b99fa){
var _0x34338e,_0x39154a=0x1,_0x1bdf09=0x14,_0xfdcb8=_0x4b99fa?function(){
return _0x4b99fa['cur']();

}:function(){
return _0x4b878f['css'](_0x1df789,_0x3926b5,'');

},_0x108964=_0xfdcb8(),_0x114738=_0x2e9bb0&&_0x2e9bb0[0x3]||(_0x4b878f['cssNumber'][_0x3926b5]?'':'px'),_0x58f93d=(_0x4b878f['cssNumber'][_0x3926b5]||'px'!==_0x114738&&+_0x108964)&&_0x308f67['exec'](_0x4b878f['css'](_0x1df789,_0x3926b5));
if(_0x58f93d&&_0x58f93d[0x3]!==_0x114738){
_0x114738=_0x114738||_0x58f93d[0x3],_0x2e9bb0=_0x2e9bb0||[],_0x58f93d=+_0x108964||0x1;
do _0x39154a=_0x39154a||'.5',_0x58f93d/=_0x39154a,_0x4b878f['style'](_0x1df789,_0x3926b5,_0x58f93d+_0x114738);
while(_0x39154a!==(_0x39154a=_0xfdcb8()/_0x108964)&&0x1!==_0x39154a&&--_0x1bdf09);

}return _0x2e9bb0&&(_0x58f93d=+_0x58f93d||+_0x108964||0x0,_0x34338e=_0x2e9bb0[0x1]?_0x58f93d+(_0x2e9bb0[0x1]+0x1)*_0x2e9bb0[0x2]:+_0x2e9bb0[0x2],_0x4b99fa&&(_0x4b99fa['unit']=_0x114738,_0x4b99fa['start']=_0x58f93d,_0x4b99fa['end']=_0x34338e)),_0x34338e;

}function _0x4ee696(_0x3c3ea3,_0x3f94a0){
for(var _0x48c2f1,_0x4779c9,_0xb07e1=[],_0xa5108d=0x0,_0x1e9ee6=_0x3c3ea3['length'];
_0xa5108d<_0x1e9ee6;
_0xa5108d++)if(_0x4779c9=_0x3c3ea3[_0xa5108d],_0x4779c9['style']){
if(_0x48c2f1=_0x4779c9['style']['display'],_0x3f94a0){
if('none'===_0x48c2f1&&(_0xb07e1[_0xa5108d]=_0x27e6c7['get'](_0x4779c9,'display')||null,_0xb07e1[_0xa5108d]||(_0x4779c9['style']['display']='')),''===_0x4779c9['style']['display']&&_0x50bc3e(_0x4779c9)){
_0x48c2f1=_0xb07e1;
var _0x20c2d8=_0xa5108d,_0x55da4b,_0x1488f4=void 0x0;
_0x55da4b=_0x4779c9['ownerDocument'];
var _0x3c62fd=_0x4779c9['nodeName'];
_0x55da4b=(_0x4779c9=_0x25d4bd[_0x3c62fd])?_0x4779c9:(_0x1488f4=_0x55da4b['body']['appendChild'](_0x55da4b['createElement'](_0x3c62fd)),_0x4779c9=_0x4b878f['css'](_0x1488f4,'display'),_0x1488f4['parentNode']['removeChild'](_0x1488f4),'none'===_0x4779c9&&(_0x4779c9='block'),_0x25d4bd[_0x3c62fd]=_0x4779c9,_0x4779c9),_0x48c2f1[_0x20c2d8]=_0x55da4b;

}
}else'none'!==_0x48c2f1&&(_0xb07e1[_0xa5108d]='none',_0x27e6c7['set'](_0x4779c9,'display',_0x48c2f1));

}for(_0xa5108d=0x0;
_0xa5108d<_0x1e9ee6;
_0xa5108d++)null!=_0xb07e1[_0xa5108d]&&(_0x3c3ea3[_0xa5108d]['style']['display']=_0xb07e1[_0xa5108d]);
return _0x3c3ea3;

}function _0x1cdf60(_0x32f30f,_0x6bf4b8){
var _0x2b71da;
return _0x2b71da='undefined'!=typeof _0x32f30f['getElementsByTagName']?_0x32f30f['getElementsByTagName'](_0x6bf4b8||'*'):'undefined'!=typeof _0x32f30f['querySelectorAll']?_0x32f30f['querySelectorAll'](_0x6bf4b8||'*'):[],void 0x0===_0x6bf4b8||_0x6bf4b8&&_0x10e8f5(_0x32f30f,_0x6bf4b8)?_0x4b878f['merge']([_0x32f30f],_0x2b71da):_0x2b71da;

}function _0x5cd0ad(_0x250ba4,_0x4d81c9){
for(var _0x4c3d7c=0x0,_0x3e5ac2=_0x250ba4['length'];
_0x4c3d7c<_0x3e5ac2;
_0x4c3d7c++)_0x27e6c7['set'](_0x250ba4[_0x4c3d7c],'globalEval',!_0x4d81c9||_0x27e6c7['get'](_0x4d81c9[_0x4c3d7c],'globalEval'));

}function _0x430bac(_0x446c16,_0x869ff2,_0x3eb158,_0x143c1a,_0x35e137){
for(var _0x8978b1,_0x5c22f5,_0x469da2,_0x215a76,_0x411377=_0x869ff2['createDocumentFragment'](),_0x5523ec=[],_0x34574a=0x0,_0x575a9c=_0x446c16['length'];
_0x34574a<_0x575a9c;
_0x34574a++)if(_0x8978b1=_0x446c16[_0x34574a],_0x8978b1||0x0===_0x8978b1){
if('object'===_0x4b878f['type'](_0x8978b1))_0x4b878f['merge'](_0x5523ec,_0x8978b1['nodeType']?[_0x8978b1]:_0x8978b1);
else{
if(_0x3e48cd['test'](_0x8978b1)){
_0x5c22f5=_0x5c22f5||_0x411377['appendChild'](_0x869ff2['createElement']('div')),_0x469da2=(_0x5ed093['exec'](_0x8978b1)||['',''])[0x1]['toLowerCase'](),_0x469da2=_0x1a1f5c[_0x469da2]||_0x1a1f5c['_default'],_0x5c22f5['innerHTML']=_0x469da2[0x1]+_0x4b878f['htmlPrefilter'](_0x8978b1)+_0x469da2[0x2];
for(_0x469da2=_0x469da2[0x0];
_0x469da2--;
)_0x5c22f5=_0x5c22f5['lastChild'];
_0x4b878f['merge'](_0x5523ec,_0x5c22f5['childNodes']),_0x5c22f5=_0x411377['firstChild'],_0x5c22f5['textContent']='';

}else _0x5523ec['push'](_0x869ff2['createTextNode'](_0x8978b1));

}
}_0x411377['textContent']='';
for(_0x34574a=0x0;
_0x8978b1=_0x5523ec[_0x34574a++];
)if(_0x143c1a&&-0x1<_0x4b878f['inArray'](_0x8978b1,_0x143c1a))_0x35e137&&_0x35e137['push'](_0x8978b1);
else{
if(_0x215a76=_0x4b878f['contains'](_0x8978b1['ownerDocument'],_0x8978b1),_0x5c22f5=_0x1cdf60(_0x411377['appendChild'](_0x8978b1),'script'),_0x215a76&&_0x5cd0ad(_0x5c22f5),_0x3eb158){
for(_0x469da2=0x0;
_0x8978b1=_0x5c22f5[_0x469da2++];
)_0x3996ff['test'](_0x8978b1['type']||'')&&_0x3eb158['push'](_0x8978b1);

}
}return _0x411377;

}function _0xe4f902(){
return!0x0;

}function _0xd83fd3(){
return!0x1;

}function _0x2cbada(){
try{
return _0x1f8041['activeElement'];

}catch(_0x28b5b6){

}
}function _0x425f2(_0xe481a9,_0x9fef5a,_0x2e776a,_0xd71ef8,_0x5734d1,_0x1253a4){
var _0x48a882,_0x1531d9;
if('object'==typeof _0x9fef5a){
'string'!=typeof _0x2e776a&&(_0xd71ef8=_0xd71ef8||_0x2e776a,_0x2e776a=void 0x0);
for(_0x1531d9 in _0x9fef5a)_0x425f2(_0xe481a9,_0x1531d9,_0x2e776a,_0xd71ef8,_0x9fef5a[_0x1531d9],_0x1253a4);
return _0xe481a9;

}if(null==_0xd71ef8&&null==_0x5734d1?(_0x5734d1=_0x2e776a,_0xd71ef8=_0x2e776a=void 0x0):null==_0x5734d1&&('string'==typeof _0x2e776a?(_0x5734d1=_0xd71ef8,_0xd71ef8=void 0x0):(_0x5734d1=_0xd71ef8,_0xd71ef8=_0x2e776a,_0x2e776a=void 0x0)),!0x1===_0x5734d1)_0x5734d1=_0xd83fd3;
else{
if(!_0x5734d1)return _0xe481a9;

}return 0x1===_0x1253a4&&(_0x48a882=_0x5734d1,_0x5734d1=function(_0x5dc652){
return _0x4b878f()['off'](_0x5dc652),_0x48a882['apply'](this,arguments);

},_0x5734d1['guid']=_0x48a882['guid']||(_0x48a882['guid']=_0x4b878f['guid']++)),_0xe481a9['each'](function(){
_0x4b878f['event']['add'](this,_0x9fef5a,_0x5734d1,_0xd71ef8,_0x2e776a);

});

}function _0x1b301f(_0x1bdd6c,_0x2eb110){
return _0x10e8f5(_0x1bdd6c,'table')&&_0x10e8f5(0xb!==_0x2eb110['nodeType']?_0x2eb110:_0x2eb110['firstChild'],'tr')?_0x4b878f('>tbody',_0x1bdd6c)[0x0]||_0x1bdd6c:_0x1bdd6c;

}function _0x29e1ac(_0x451d85){
return _0x451d85['type']=(null!==_0x451d85['getAttribute']('type'))+'/'+_0x451d85['type'],_0x451d85;

}function _0x4960e9(_0x3b9ccb){
var _0xf10f1c=_0x534725['exec'](_0x3b9ccb['type']);
return _0xf10f1c?_0x3b9ccb['type']=_0xf10f1c[0x1]:_0x3b9ccb['removeAttribute']('type'),_0x3b9ccb;

}function _0x233a64(_0x1622c0,_0xa0a3b7){
var _0x509565,_0x20a790,_0x1c2210,_0x48b78a,_0x27fb50,_0x8b248e;
if(0x1===_0xa0a3b7['nodeType']){
if(_0x27e6c7['hasData'](_0x1622c0)&&(_0x509565=_0x27e6c7['access'](_0x1622c0),_0x20a790=_0x27e6c7['set'](_0xa0a3b7,_0x509565),_0x8b248e=_0x509565['events']))for(_0x1c2210 in(delete _0x20a790['handle'],_0x20a790['events']={

},_0x8b248e)){
_0x509565=0x0;
for(_0x20a790=_0x8b248e[_0x1c2210]['length'];
_0x509565<_0x20a790;
_0x509565++)_0x4b878f['event']['add'](_0xa0a3b7,_0x1c2210,_0x8b248e[_0x1c2210][_0x509565]);

}_0x7d510e['hasData'](_0x1622c0)&&(_0x48b78a=_0x7d510e['access'](_0x1622c0),_0x27fb50=_0x4b878f['extend']({

},_0x48b78a),_0x7d510e['set'](_0xa0a3b7,_0x27fb50));

}
}function _0x501d74(_0x1826be,_0x56c4fe,_0x334259,_0x2be076){
_0x56c4fe=_0x4db39b['apply']([],_0x56c4fe);
var _0x59c587,_0x5806f,_0x4185c3,_0x213144,_0x5bab1c=0x0,_0x25870e=_0x1826be['length'],_0x2e0cce=_0x25870e-0x1,_0x181c76=_0x56c4fe[0x0],_0x3130fb=_0x4b878f['isFunction'](_0x181c76);
if(_0x3130fb||0x1<_0x25870e&&'string'==typeof _0x181c76&&!_0x5ad9e2['checkClone']&&_0x185345['test'](_0x181c76))return _0x1826be['each'](function(_0x10eccb){
var _0xcf46d2=_0x1826be['eq'](_0x10eccb);
_0x3130fb&&(_0x56c4fe[0x0]=_0x181c76['call'](this,_0x10eccb,_0xcf46d2['html']())),_0x501d74(_0xcf46d2,_0x56c4fe,_0x334259,_0x2be076);

});
if(_0x25870e&&(_0x59c587=_0x430bac(_0x56c4fe,_0x1826be[0x0]['ownerDocument'],!0x1,_0x1826be,_0x2be076),_0x5806f=_0x59c587['firstChild'],0x1===_0x59c587['childNodes']['length']&&(_0x59c587=_0x5806f),_0x5806f||_0x2be076)){
_0x5806f=_0x4b878f['map'](_0x1cdf60(_0x59c587,'script'),_0x29e1ac);
for(_0x4185c3=_0x5806f['length'];
_0x5bab1c<_0x25870e;
_0x5bab1c++)_0x213144=_0x59c587,_0x5bab1c!==_0x2e0cce&&(_0x213144=_0x4b878f['clone'](_0x213144,!0x0,!0x0),_0x4185c3&&_0x4b878f['merge'](_0x5806f,_0x1cdf60(_0x213144,'script'))),_0x334259['call'](_0x1826be[_0x5bab1c],_0x213144,_0x5bab1c);
if(_0x4185c3){
_0x59c587=_0x5806f[_0x5806f['length']-0x1]['ownerDocument'],_0x4b878f['map'](_0x5806f,_0x4960e9);
for(_0x5bab1c=0x0;
_0x5bab1c<_0x4185c3;
_0x5bab1c++)_0x213144=_0x5806f[_0x5bab1c],_0x3996ff['test'](_0x213144['type']||'')&&!_0x27e6c7['access'](_0x213144,'globalEval')&&_0x4b878f['contains'](_0x59c587,_0x213144)&&(_0x213144['src']?_0x4b878f['_evalUrl']&&_0x4b878f['_evalUrl'](_0x213144['src']):_0x3fed28(_0x213144['textContent']['replace'](_0x28917b,''),_0x59c587));

}
}return _0x1826be;

}function _0x311b41(_0x27167f,_0x2d2026,_0xe15958){
for(var _0x2acc9a=_0x2d2026?_0x4b878f['filter'](_0x2d2026,_0x27167f):_0x27167f,_0x327456=0x0;
null!=(_0x2d2026=_0x2acc9a[_0x327456]);
_0x327456++)_0xe15958||0x1!==_0x2d2026['nodeType']||_0x4b878f['cleanData'](_0x1cdf60(_0x2d2026)),_0x2d2026['parentNode']&&(_0xe15958&&_0x4b878f['contains'](_0x2d2026['ownerDocument'],_0x2d2026)&&_0x5cd0ad(_0x1cdf60(_0x2d2026,'script')),_0x2d2026['parentNode']['removeChild'](_0x2d2026));
return _0x27167f;

}function _0x4e523f(_0x175f30,_0xf03cdb,_0x51dd54){
var _0x5abb71,_0x466508,_0x541cb3,_0xdc01c9,_0x3d2303=_0x175f30['style'];
return _0x51dd54=_0x51dd54||_0x53e34a(_0x175f30),_0x51dd54&&(_0xdc01c9=_0x51dd54['getPropertyValue'](_0xf03cdb)||_0x51dd54[_0xf03cdb],''!==_0xdc01c9||_0x4b878f['contains'](_0x175f30['ownerDocument'],_0x175f30)||(_0xdc01c9=_0x4b878f['style'](_0x175f30,_0xf03cdb)),!_0x5ad9e2['pixelMarginRight']()&&_0x427b1a['test'](_0xdc01c9)&&_0xc4cfb['test'](_0xf03cdb)&&(_0x5abb71=_0x3d2303['width'],_0x466508=_0x3d2303['minWidth'],_0x541cb3=_0x3d2303['maxWidth'],_0x3d2303['minWidth']=_0x3d2303['maxWidth']=_0x3d2303['width']=_0xdc01c9,_0xdc01c9=_0x51dd54['width'],_0x3d2303['width']=_0x5abb71,_0x3d2303['minWidth']=_0x466508,_0x3d2303['maxWidth']=_0x541cb3)),void 0x0!==_0xdc01c9?_0xdc01c9+'':_0xdc01c9;

}function _0x4413bd(_0xb946b4,_0x459f4b){
return{
'get':function(){
return _0xb946b4()?void delete this['get']:(this['get']=_0x459f4b)['apply'](this,arguments);

}
};

}function _0x11f5d1(_0x3ca5a6){
var _0x5e7436=_0x4b878f['cssProps'][_0x3ca5a6];
if(!_0x5e7436){
var _0x5e7436=_0x4b878f['cssProps'],_0xadb5a8;
_0x205b1c:if(_0xadb5a8=_0x3ca5a6,!(_0xadb5a8 in _0x55d210)){
for(var _0x1c8b31=_0xadb5a8[0x0]['toUpperCase']()+_0xadb5a8['slice'](0x1),_0x1cf227=_0x2785c1['length'];
_0x1cf227--;
)if(_0xadb5a8=_0x2785c1[_0x1cf227]+_0x1c8b31,_0xadb5a8 in _0x55d210)break _0x205b1c;
_0xadb5a8=void 0x0;

}_0x5e7436=_0x5e7436[_0x3ca5a6]=_0xadb5a8||_0x3ca5a6;

}return _0x5e7436;

}function _0x74eb38(_0x957c5d,_0x45d690,_0x1d7684){
return(_0x957c5d=_0x308f67['exec'](_0x45d690))?Math['max'](0x0,_0x957c5d[0x2]-(_0x1d7684||0x0))+(_0x957c5d[0x3]||'px'):_0x45d690;

}function _0x1df832(_0x4e68c3,_0x2c8dc1,_0x278a0f,_0xe88df,_0x27707c){
var _0x4d38ca=0x0;
for(_0x2c8dc1=_0x278a0f===(_0xe88df?'border':'content')?0x4:'width'===_0x2c8dc1?0x1:0x0;
0x4>_0x2c8dc1;
_0x2c8dc1+=0x2)'margin'===_0x278a0f&&(_0x4d38ca+=_0x4b878f['css'](_0x4e68c3,_0x278a0f+_0x11046e[_0x2c8dc1],!0x0,_0x27707c)),_0xe88df?('content'===_0x278a0f&&(_0x4d38ca-=_0x4b878f['css'](_0x4e68c3,'padding'+_0x11046e[_0x2c8dc1],!0x0,_0x27707c)),'margin'!==_0x278a0f&&(_0x4d38ca-=_0x4b878f['css'](_0x4e68c3,'border'+_0x11046e[_0x2c8dc1]+'Width',!0x0,_0x27707c))):(_0x4d38ca+=_0x4b878f['css'](_0x4e68c3,'padding'+_0x11046e[_0x2c8dc1],!0x0,_0x27707c),'padding'!==_0x278a0f&&(_0x4d38ca+=_0x4b878f['css'](_0x4e68c3,'border'+_0x11046e[_0x2c8dc1]+'Width',!0x0,_0x27707c)));
return _0x4d38ca;

}function _0x53dedc(_0x490182,_0x287abf,_0x3792ea){
var _0x34008f,_0xddf3dc=_0x53e34a(_0x490182),_0x4f60a9=_0x4e523f(_0x490182,_0x287abf,_0xddf3dc),_0x26ea2d='border-box'===_0x4b878f['css'](_0x490182,'boxSizing',!0x1,_0xddf3dc);
return _0x427b1a['test'](_0x4f60a9)?_0x4f60a9:(_0x34008f=_0x26ea2d&&(_0x5ad9e2['boxSizingReliable']()||_0x4f60a9===_0x490182['style'][_0x287abf]),'auto'===_0x4f60a9&&(_0x4f60a9=_0x490182['offset'+_0x287abf[0x0]['toUpperCase']()+_0x287abf['slice'](0x1)]),_0x4f60a9=parseFloat(_0x4f60a9)||0x0,_0x4f60a9+_0x1df832(_0x490182,_0x287abf,_0x3792ea||(_0x26ea2d?'border':'content'),_0x34008f,_0xddf3dc)+'px');

}function _0x3d69d7(_0x2d4829,_0x1b2709,_0x13c0ce,_0x287251,_0x2fc7ee){
return new _0x3d69d7['prototype']['init'](_0x2d4829,_0x1b2709,_0x13c0ce,_0x287251,_0x2fc7ee);

}function _0x249ed0(){
_0x14e36f&&(!0x1===_0x1f8041['hidden']&&_0x27690e['requestAnimationFrame']?_0x27690e['requestAnimationFrame'](_0x249ed0):_0x27690e['setTimeout'](_0x249ed0,_0x4b878f['fx']['interval']),_0x4b878f['fx']['tick']());

}function _0x6c2529(){
return _0x27690e['setTimeout'](function(){
_0x156f21=void 0x0;

}),_0x156f21=_0x4b878f['now']();

}function _0x54520d(_0x43ef2f,_0x47b651){
var _0x2f77a7,_0x591a87=0x0,_0x5bf82f={
'height':_0x43ef2f
};
for(_0x47b651=_0x47b651?0x1:0x0;
0x4>_0x591a87;
_0x591a87+=0x2-_0x47b651)_0x2f77a7=_0x11046e[_0x591a87],_0x5bf82f['margin'+_0x2f77a7]=_0x5bf82f['padding'+_0x2f77a7]=_0x43ef2f;
return _0x47b651&&(_0x5bf82f['opacity']=_0x5bf82f['width']=_0x43ef2f),_0x5bf82f;

}function _0x177735(_0x488464,_0x43f2a1,_0x345fad){
for(var _0x2a6561,_0x4a17cf=(_0x1d5ee6['tweeners'][_0x43f2a1]||[])['concat'](_0x1d5ee6['tweeners']['*']),_0x3369fe=0x0,_0x10887e=_0x4a17cf['length'];
_0x3369fe<_0x10887e;
_0x3369fe++)if(_0x2a6561=_0x4a17cf[_0x3369fe]['call'](_0x345fad,_0x43f2a1,_0x488464))return _0x2a6561;

}function _0x1d5ee6(_0xac57f3,_0x28969b,_0xd87605){
var _0x3a7655,_0xfd62e6,_0x64bbc7=0x0,_0x17827b=_0x1d5ee6['prefilters']['length'],_0x1be05c=_0x4b878f['Deferred']()['always'](function(){
delete _0x27ee0e['elem'];

}),_0x27ee0e=function(){
if(_0xfd62e6)return!0x1;
for(var _0x55b15f=_0x156f21||_0x6c2529(),_0x55b15f=Math['max'](0x0,_0x246cb5['startTime']+_0x246cb5['duration']-_0x55b15f),_0x5afac3=0x1-(_0x55b15f/_0x246cb5['duration']||0x0),_0x2e98ae=0x0,_0x31335f=_0x246cb5['tweens']['length'];
_0x2e98ae<_0x31335f;
_0x2e98ae++)_0x246cb5['tweens'][_0x2e98ae]['run'](_0x5afac3);
return _0x1be05c['notifyWith'](_0xac57f3,[_0x246cb5,_0x5afac3,_0x55b15f]),0x1>_0x5afac3&&_0x31335f?_0x55b15f:(_0x31335f||_0x1be05c['notifyWith'](_0xac57f3,[_0x246cb5,0x1,0x0]),_0x1be05c['resolveWith'](_0xac57f3,[_0x246cb5]),!0x1);

},_0x246cb5=_0x1be05c['promise']({
'elem':_0xac57f3,'props':_0x4b878f['extend']({

},_0x28969b),'opts':_0x4b878f['extend'](!0x0,{
'specialEasing':{

},'easing':_0x4b878f['easing']['_default']
},_0xd87605),'originalProperties':_0x28969b,'originalOptions':_0xd87605,'startTime':_0x156f21||_0x6c2529(),'duration':_0xd87605['duration'],'tweens':[],'createTween':function(_0x1abec8,_0x5be4af){
var _0x4ea1e4=_0x4b878f['Tween'](_0xac57f3,_0x246cb5['opts'],_0x1abec8,_0x5be4af,_0x246cb5['opts']['specialEasing'][_0x1abec8]||_0x246cb5['opts']['easing']);
return _0x246cb5['tweens']['push'](_0x4ea1e4),_0x4ea1e4;

},'stop':function(_0xa29275){
var _0x991fb0=0x0,_0x153bc7=_0xa29275?_0x246cb5['tweens']['length']:0x0;
if(_0xfd62e6)return this;
for(_0xfd62e6=!0x0;
_0x991fb0<_0x153bc7;
_0x991fb0++)_0x246cb5['tweens'][_0x991fb0]['run'](0x1);
return _0xa29275?(_0x1be05c['notifyWith'](_0xac57f3,[_0x246cb5,0x1,0x0]),_0x1be05c['resolveWith'](_0xac57f3,[_0x246cb5,_0xa29275])):_0x1be05c['rejectWith'](_0xac57f3,[_0x246cb5,_0xa29275]),this;

}
});
_0x28969b=_0x246cb5['props'],_0xd87605=_0x246cb5['opts']['specialEasing'];
var _0x59aee9,_0x3e9c0a,_0x398a23,_0x524496;
for(_0x3a7655 in _0x28969b)if(_0x59aee9=_0x4b878f['camelCase'](_0x3a7655),_0x3e9c0a=_0xd87605[_0x59aee9],_0x398a23=_0x28969b[_0x3a7655],Array['isArray'](_0x398a23)&&(_0x3e9c0a=_0x398a23[0x1],_0x398a23=_0x28969b[_0x3a7655]=_0x398a23[0x0]),_0x3a7655!==_0x59aee9&&(_0x28969b[_0x59aee9]=_0x398a23,delete _0x28969b[_0x3a7655]),_0x524496=_0x4b878f['cssHooks'][_0x59aee9],_0x524496&&'expand'in _0x524496){
for(_0x3a7655 in(_0x398a23=_0x524496['expand'](_0x398a23),delete _0x28969b[_0x59aee9],_0x398a23))_0x3a7655 in _0x28969b||(_0x28969b[_0x3a7655]=_0x398a23[_0x3a7655],_0xd87605[_0x3a7655]=_0x3e9c0a);

}else _0xd87605[_0x59aee9]=_0x3e9c0a;
for(;
_0x64bbc7<_0x17827b;
_0x64bbc7++)if(_0x3a7655=_0x1d5ee6['prefilters'][_0x64bbc7]['call'](_0x246cb5,_0xac57f3,_0x28969b,_0x246cb5['opts']))return _0x4b878f['isFunction'](_0x3a7655['stop'])&&(_0x4b878f['_queueHooks'](_0x246cb5['elem'],_0x246cb5['opts']['queue'])['stop']=_0x4b878f['proxy'](_0x3a7655['stop'],_0x3a7655)),_0x3a7655;
return _0x4b878f['map'](_0x28969b,_0x177735,_0x246cb5),_0x4b878f['isFunction'](_0x246cb5['opts']['start'])&&_0x246cb5['opts']['start']['call'](_0xac57f3,_0x246cb5),_0x246cb5['progress'](_0x246cb5['opts']['progress'])['done'](_0x246cb5['opts']['done'],_0x246cb5['opts']['complete'])['fail'](_0x246cb5['opts']['fail'])['always'](_0x246cb5['opts']['always']),_0x4b878f['fx']['timer'](_0x4b878f['extend'](_0x27ee0e,{
'elem':_0xac57f3,'anim':_0x246cb5,'queue':_0x246cb5['opts']['queue']
})),_0x246cb5;

}function _0x320933(_0x490d51){
return(_0x490d51['match'](_0x129fbe)||[])['join']('\x20');

}function _0x462f61(_0x446ddb){
return _0x446ddb['getAttribute']&&_0x446ddb['getAttribute']('class')||'';

}function _0x10d2d0(_0x2a8f61,_0x431fdd,_0x2467bb,_0x5b6e63){
var _0x179db0;
if(Array['isArray'](_0x431fdd))_0x4b878f['each'](_0x431fdd,function(_0x13b470,_0x16bffc){
_0x2467bb||_0xb5d98b['test'](_0x2a8f61)?_0x5b6e63(_0x2a8f61,_0x16bffc):_0x10d2d0(_0x2a8f61+'['+('object'==typeof _0x16bffc&&null!=_0x16bffc?_0x13b470:'')+']',_0x16bffc,_0x2467bb,_0x5b6e63);

});
else{
if(_0x2467bb||'object'!==_0x4b878f['type'](_0x431fdd))_0x5b6e63(_0x2a8f61,_0x431fdd);
else{
for(_0x179db0 in _0x431fdd)_0x10d2d0(_0x2a8f61+'['+_0x179db0+']',_0x431fdd[_0x179db0],_0x2467bb,_0x5b6e63);

}
}
}function _0xe41d95(_0x513b89){
return function(_0x39ec62,_0x40b511){
'string'!=typeof _0x39ec62&&(_0x40b511=_0x39ec62,_0x39ec62='*');
var _0x153d91,_0x4b3aac=0x0,_0x153b9=_0x39ec62['toLowerCase']()['match'](_0x129fbe)||[];
if(_0x4b878f['isFunction'](_0x40b511)){
for(;
_0x153d91=_0x153b9[_0x4b3aac++];
)'+'===_0x153d91[0x0]?(_0x153d91=_0x153d91['slice'](0x1)||'*',(_0x513b89[_0x153d91]=_0x513b89[_0x153d91]||[])['unshift'](_0x40b511)):(_0x513b89[_0x153d91]=_0x513b89[_0x153d91]||[])['push'](_0x40b511);

}
};

}function _0x581b4c(_0x4eb9a3,_0xf45b1d,_0x29c90d,_0x478318){
function _0x188f6e(_0xd7ae9e){
var _0xcd0280;
return _0x59f34e[_0xd7ae9e]=!0x0,_0x4b878f['each'](_0x4eb9a3[_0xd7ae9e]||[],function(_0x257001,_0x595704){
var _0x2c08e7=_0x595704(_0xf45b1d,_0x29c90d,_0x478318);
return'string'!=typeof _0x2c08e7||_0x2172d7||_0x59f34e[_0x2c08e7]?_0x2172d7?!(_0xcd0280=_0x2c08e7):void 0x0:(_0xf45b1d['dataTypes']['unshift'](_0x2c08e7),_0x188f6e(_0x2c08e7),!0x1);

}),_0xcd0280;

}var _0x59f34e={

},_0x2172d7=_0x4eb9a3===_0x35ad22;
return _0x188f6e(_0xf45b1d['dataTypes'][0x0])||!_0x59f34e['*']&&_0x188f6e('*');

}function _0x205f69(_0x30c006,_0x283a96){
var _0x5955b2,_0x293489,_0x85512e=_0x4b878f['ajaxSettings']['flatOptions']||{

};
for(_0x5955b2 in _0x283a96)void 0x0!==_0x283a96[_0x5955b2]&&((_0x85512e[_0x5955b2]?_0x30c006:_0x293489||(_0x293489={

}))[_0x5955b2]=_0x283a96[_0x5955b2]);
return _0x293489&&_0x4b878f['extend'](!0x0,_0x30c006,_0x293489),_0x30c006;

}var _0xedc40c=[],_0x1f8041=_0x27690e['document'],_0x5757f7=Object['getPrototypeOf'],_0x38d0ca=_0xedc40c['slice'],_0x4db39b=_0xedc40c['concat'],_0x3308d2=_0xedc40c['push'],_0x28e10f=_0xedc40c['indexOf'],_0x8fd3f1={

},_0x1253e9=_0x8fd3f1['toString'],_0x2d0510=_0x8fd3f1['hasOwnProperty'],_0x445aad=_0x2d0510['toString'],_0x4617d2=_0x445aad['call'](Object),_0x5ad9e2={

},_0x4b878f=function(_0x41baa2,_0x3efaf2){
return new _0x4b878f['fn']['init'](_0x41baa2,_0x3efaf2);

},_0x547d76=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x2d12b5=/^-ms-/,_0x456ab7=/-([a-z])/g,_0x511b39=function(_0x15bd25,_0x2b94f8){
return _0x2b94f8['toUpperCase']();

};
_0x4b878f['fn']=_0x4b878f['prototype']={
'jquery':'3.2.1','constructor':_0x4b878f,'length':0x0,'toArray':function(){
return _0x38d0ca['call'](this);

},'get':function(_0x2d636b){
return null==_0x2d636b?_0x38d0ca['call'](this):0x0>_0x2d636b?this[_0x2d636b+this['length']]:this[_0x2d636b];

},'pushStack':function(_0x44e0aa){
return _0x44e0aa=_0x4b878f['merge'](this['constructor'](),_0x44e0aa),(_0x44e0aa['prevObject']=this,_0x44e0aa);

},'each':function(_0x47f42c){
return _0x4b878f['each'](this,_0x47f42c);

},'map':function(_0x1eefb2){
return this['pushStack'](_0x4b878f['map'](this,function(_0x5c80bb,_0x58e044){
return _0x1eefb2['call'](_0x5c80bb,_0x58e044,_0x5c80bb);

}));

},'slice':function(){
return this['pushStack'](_0x38d0ca['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x2b7e5b){
var _0x5148bf=this['length'];
return _0x2b7e5b=+_0x2b7e5b+(0x0>_0x2b7e5b?_0x5148bf:0x0),this['pushStack'](0x0<=_0x2b7e5b&&_0x2b7e5b<_0x5148bf?[this[_0x2b7e5b]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x3308d2,'sort':_0xedc40c['sort'],'splice':_0xedc40c['splice']
},_0x4b878f['extend']=_0x4b878f['fn']['extend']=function(){
var _0x1546a6,_0x5d838a,_0x12dba1,_0x172bc7,_0x12e8fc,_0x2918fd,_0x411b81=arguments[0x0]||{

},_0x8137ea=0x1,_0x373519=arguments['length'],_0x51f2fa=!0x1;
'boolean'==typeof _0x411b81&&(_0x51f2fa=_0x411b81,_0x411b81=arguments[_0x8137ea]||{

},_0x8137ea++),'object'==typeof _0x411b81||_0x4b878f['isFunction'](_0x411b81)||(_0x411b81={

});
for(_0x8137ea===_0x373519&&(_0x411b81=this,_0x8137ea--);
_0x8137ea<_0x373519;
_0x8137ea++)if(null!=(_0x1546a6=arguments[_0x8137ea])){
for(_0x5d838a in _0x1546a6)_0x12dba1=_0x411b81[_0x5d838a],_0x172bc7=_0x1546a6[_0x5d838a],_0x411b81!==_0x172bc7&&(_0x51f2fa&&_0x172bc7&&(_0x4b878f['isPlainObject'](_0x172bc7)||(_0x12e8fc=Array['isArray'](_0x172bc7)))?(_0x12e8fc?(_0x12e8fc=!0x1,_0x2918fd=_0x12dba1&&Array['isArray'](_0x12dba1)?_0x12dba1:[]):_0x2918fd=_0x12dba1&&_0x4b878f['isPlainObject'](_0x12dba1)?_0x12dba1:{

},_0x411b81[_0x5d838a]=_0x4b878f['extend'](_0x51f2fa,_0x2918fd,_0x172bc7)):void 0x0!==_0x172bc7&&(_0x411b81[_0x5d838a]=_0x172bc7));

}return _0x411b81;

},_0x4b878f['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x4158ac){
throw Error(_0x4158ac);

},'noop':function(){

},'isFunction':function(_0x96059){
return'function'===_0x4b878f['type'](_0x96059);

},'isWindow':function(_0x46736b){
return null!=_0x46736b&&_0x46736b===_0x46736b['window'];

},'isNumeric':function(_0x126178){
var _0x571fcb=_0x4b878f['type'](_0x126178);
return('number'===_0x571fcb||'string'===_0x571fcb)&&!isNaN(_0x126178-parseFloat(_0x126178));

},'isPlainObject':function(_0x43ce50){
var _0x1b1c7,_0x4bb3aa;
return!(!_0x43ce50||'[object\x20Object]'!==_0x1253e9['call'](_0x43ce50))&&(!(_0x1b1c7=_0x5757f7(_0x43ce50))||(_0x4bb3aa=_0x2d0510['call'](_0x1b1c7,'constructor')&&_0x1b1c7['constructor'],'function'==typeof _0x4bb3aa&&_0x445aad['call'](_0x4bb3aa)===_0x4617d2));

},'isEmptyObject':function(_0x1425ee){
for(var _0x3b3018 in _0x1425ee)return!0x1;
return!0x0;

},'type':function(_0x37e582){
return null==_0x37e582?_0x37e582+'':'object'==typeof _0x37e582||'function'==typeof _0x37e582?_0x8fd3f1[_0x1253e9['call'](_0x37e582)]||'object':typeof _0x37e582;

},'globalEval':function(_0xb4225a){
_0x3fed28(_0xb4225a);

},'camelCase':function(_0x1decb1){
return _0x1decb1['replace'](_0x2d12b5,'ms-')['replace'](_0x456ab7,_0x511b39);

},'each':function(_0x11fb70,_0x50dfab){
var _0x5d540e,_0x4ce100=0x0;
if(_0x1d27f7(_0x11fb70)){
for(_0x5d540e=_0x11fb70['length'];
_0x4ce100<_0x5d540e&&!0x1!==_0x50dfab['call'](_0x11fb70[_0x4ce100],_0x4ce100,_0x11fb70[_0x4ce100]);
_0x4ce100++);

}else{
for(_0x4ce100 in _0x11fb70)if(!0x1===_0x50dfab['call'](_0x11fb70[_0x4ce100],_0x4ce100,_0x11fb70[_0x4ce100]))break;

}return _0x11fb70;

},'trim':function(_0x3cd71b){
return null==_0x3cd71b?'':(_0x3cd71b+'')['replace'](_0x547d76,'');

},'makeArray':function(_0x41d711,_0x49c6d0){
var _0x8afa7c=_0x49c6d0||[];
return null!=_0x41d711&&(_0x1d27f7(Object(_0x41d711))?_0x4b878f['merge'](_0x8afa7c,'string'==typeof _0x41d711?[_0x41d711]:_0x41d711):_0x3308d2['call'](_0x8afa7c,_0x41d711)),_0x8afa7c;

},'inArray':function(_0x8fcca,_0x187f38,_0x2cee30){
return null==_0x187f38?-0x1:_0x28e10f['call'](_0x187f38,_0x8fcca,_0x2cee30);

},'merge':function(_0x6d50d2,_0x560bdc){
for(var _0x212dd4=+_0x560bdc['length'],_0x56c4e6=0x0,_0x46f9b1=_0x6d50d2['length'];
_0x56c4e6<_0x212dd4;
_0x56c4e6++)_0x6d50d2[_0x46f9b1++]=_0x560bdc[_0x56c4e6];
return _0x6d50d2['length']=_0x46f9b1,_0x6d50d2;

},'grep':function(_0x46bb1f,_0x38fb35,_0x488494){
for(var _0x8d33d=[],_0x369227=0x0,_0x2c1906=_0x46bb1f['length'],_0x3cfd32=!_0x488494;
_0x369227<_0x2c1906;
_0x369227++)_0x488494=!_0x38fb35(_0x46bb1f[_0x369227],_0x369227),_0x488494!==_0x3cfd32&&_0x8d33d['push'](_0x46bb1f[_0x369227]);
return _0x8d33d;

},'map':function(_0x472f68,_0x59ec75,_0x217a32){
var _0x1f074d,_0x3909f2,_0x595abf=0x0,_0x11e602=[];
if(_0x1d27f7(_0x472f68)){
for(_0x1f074d=_0x472f68['length'];
_0x595abf<_0x1f074d;
_0x595abf++)_0x3909f2=_0x59ec75(_0x472f68[_0x595abf],_0x595abf,_0x217a32),null!=_0x3909f2&&_0x11e602['push'](_0x3909f2);

}else{
for(_0x595abf in _0x472f68)_0x3909f2=_0x59ec75(_0x472f68[_0x595abf],_0x595abf,_0x217a32),null!=_0x3909f2&&_0x11e602['push'](_0x3909f2);

}return _0x4db39b['apply']([],_0x11e602);

},'guid':0x1,'proxy':function(_0x78f9ff,_0xc688c1){
var _0x4d3f82,_0x476eb5,_0x46a52f;
if('string'==typeof _0xc688c1&&(_0x4d3f82=_0x78f9ff[_0xc688c1],_0xc688c1=_0x78f9ff,_0x78f9ff=_0x4d3f82),_0x4b878f['isFunction'](_0x78f9ff))return _0x476eb5=_0x38d0ca['call'](arguments,0x2),_0x46a52f=function(){
return _0x78f9ff['apply'](_0xc688c1||this,_0x476eb5['concat'](_0x38d0ca['call'](arguments)));

},_0x46a52f['guid']=_0x78f9ff['guid']=_0x78f9ff['guid']||_0x4b878f['guid']++,_0x46a52f;

},'now':Date['now'],'support':_0x5ad9e2
}),'function'==typeof Symbol&&(_0x4b878f['fn'][Symbol['iterator']]=_0xedc40c[Symbol['iterator']]),_0x4b878f['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x1376c0,_0x4cf9fd){
_0x8fd3f1['[object\x20'+_0x4cf9fd+']']=_0x4cf9fd['toLowerCase']();

});
var _0x5c3830,_0x2e1a72=_0x27690e,_0x32de44=function(_0x3b90a5,_0x5b105f,_0xe591ca,_0x37fd70){
var _0x98788c,_0xed0109,_0x4956a8,_0x556b22,_0x23e9c1,_0x2fe411=_0x5b105f&&_0x5b105f['ownerDocument'],_0x519433=_0x5b105f?_0x5b105f['nodeType']:0x9;
if(_0xe591ca=_0xe591ca||[],'string'!=typeof _0x3b90a5||!_0x3b90a5||0x1!==_0x519433&&0x9!==_0x519433&&0xb!==_0x519433)return _0xe591ca;
if(!_0x37fd70&&((_0x5b105f?_0x5b105f['ownerDocument']||_0x5b105f:_0x5ed38e)!==_0x47d070&&_0x3a2e86(_0x5b105f),_0x5b105f=_0x5b105f||_0x47d070,_0x38090a)){
if(0xb!==_0x519433&&(_0x556b22=_0x5a1aa5['exec'](_0x3b90a5))){
if(_0x98788c=_0x556b22[0x1]){
if(0x9===_0x519433){
if(!(_0xed0109=_0x5b105f['getElementById'](_0x98788c)))return _0xe591ca;
if(_0xed0109['id']===_0x98788c)return _0xe591ca['push'](_0xed0109),_0xe591ca;

}else{
if(_0x2fe411&&(_0xed0109=_0x2fe411['getElementById'](_0x98788c))&&_0x28a603(_0x5b105f,_0xed0109)&&_0xed0109['id']===_0x98788c)return _0xe591ca['push'](_0xed0109),_0xe591ca;

}
}else{
if(_0x556b22[0x2])return _0x1199f3['apply'](_0xe591ca,_0x5b105f['getElementsByTagName'](_0x3b90a5)),_0xe591ca;
if((_0x98788c=_0x556b22[0x3])&&_0x2ee7ed['getElementsByClassName']&&_0x5b105f['getElementsByClassName'])return _0x1199f3['apply'](_0xe591ca,_0x5b105f['getElementsByClassName'](_0x98788c)),_0xe591ca;

}
}if(_0x2ee7ed['qsa']&&!_0x429057[_0x3b90a5+'\x20']&&(!_0x295c71||!_0x295c71['test'](_0x3b90a5))){
if(0x1!==_0x519433)_0x2fe411=_0x5b105f,_0x23e9c1=_0x3b90a5;
else{
if('object'!==_0x5b105f['nodeName']['toLowerCase']()){
(_0x4956a8=_0x5b105f['getAttribute']('id'))?_0x4956a8=_0x4956a8['replace'](_0x10bcd8,_0x3315ef):_0x5b105f['setAttribute']('id',_0x4956a8=_0x52bd84),_0xed0109=_0x4b31f8(_0x3b90a5);
for(_0x98788c=_0xed0109['length'];
_0x98788c--;
)_0xed0109[_0x98788c]='#'+_0x4956a8+'\x20'+_0x242e39(_0xed0109[_0x98788c]);
_0x23e9c1=_0xed0109['join'](','),_0x2fe411=_0xfdc990['test'](_0x3b90a5)&&_0x4567a5(_0x5b105f['parentNode'])||_0x5b105f;

}
}if(_0x23e9c1)try{
return _0x1199f3['apply'](_0xe591ca,_0x2fe411['querySelectorAll'](_0x23e9c1)),_0xe591ca;

}catch(_0x4a60b8){

}finally{
_0x4956a8===_0x52bd84&&_0x5b105f['removeAttribute']('id');

}
}
}return _0x59c25f(_0x3b90a5['replace'](_0x109e72,'$1'),_0x5b105f,_0xe591ca,_0x37fd70);

},_0xdf9aad=function(){
function _0x5b7222(_0xadd8e7,_0x4b1853){
return _0x491ee1['push'](_0xadd8e7+'\x20')>_0x1a797e['cacheLength']&&delete _0x5b7222[_0x491ee1['shift']()],_0x5b7222[_0xadd8e7+'\x20']=_0x4b1853;

}var _0x491ee1=[];
return _0x5b7222;

},_0x27408b=function(_0x3af5d9){
return _0x3af5d9[_0x52bd84]=!0x0,_0x3af5d9;

},_0x1125ce=function(_0x78f16c){
var _0x30bc99=_0x47d070['createElement']('fieldset');
try{
return!!_0x78f16c(_0x30bc99);

}catch(_0x204621){
return!0x1;

}finally{
_0x30bc99['parentNode']&&_0x30bc99['parentNode']['removeChild'](_0x30bc99);

}
},_0x2b8d52=function(_0x5b89f7,_0x558000){
for(var _0x29359f=_0x5b89f7['split']('|'),_0x55d61b=_0x29359f['length'];
_0x55d61b--;
)_0x1a797e['attrHandle'][_0x29359f[_0x55d61b]]=_0x558000;

},_0x8ba0d6=function(_0x3799b8,_0x377d96){
var _0x2f604a=_0x377d96&&_0x3799b8,_0x282787=_0x2f604a&&0x1===_0x3799b8['nodeType']&&0x1===_0x377d96['nodeType']&&_0x3799b8['sourceIndex']-_0x377d96['sourceIndex'];
if(_0x282787)return _0x282787;
if(_0x2f604a){
for(;
_0x2f604a=_0x2f604a['nextSibling'];
)if(_0x2f604a===_0x377d96)return-0x1;

}return _0x3799b8?0x1:-0x1;

},_0x4eb55e=function(_0x3e9379){
return function(_0x54f9be){
return'input'===_0x54f9be['nodeName']['toLowerCase']()&&_0x54f9be['type']===_0x3e9379;

};

},_0xe03615=function(_0x22507d){
return function(_0x1f569b){
var _0x3eb18a=_0x1f569b['nodeName']['toLowerCase']();
return('input'===_0x3eb18a||'button'===_0x3eb18a)&&_0x1f569b['type']===_0x22507d;

};

},_0x2f8e04=function(_0x38d982){
return function(_0x7dc0b7){
return'form'in _0x7dc0b7?_0x7dc0b7['parentNode']&&!0x1===_0x7dc0b7['disabled']?'label'in _0x7dc0b7?'label'in _0x7dc0b7['parentNode']?_0x7dc0b7['parentNode']['disabled']===_0x38d982:_0x7dc0b7['disabled']===_0x38d982:_0x7dc0b7['isDisabled']===_0x38d982||_0x7dc0b7['isDisabled']!==!_0x38d982&&_0x3e66b2(_0x7dc0b7)===_0x38d982:_0x7dc0b7['disabled']===_0x38d982:'label'in _0x7dc0b7&&_0x7dc0b7['disabled']===_0x38d982;

};

},_0xad41d=function(_0x3ba4a8){
return _0x27408b(function(_0x27d4fc){
return _0x27d4fc=+_0x27d4fc,_0x27408b(function(_0x1544bc,_0x435efd){
for(var _0x1ad4f8,_0x4b380b=_0x3ba4a8([],_0x1544bc['length'],_0x27d4fc),_0x4a554c=_0x4b380b['length'];
_0x4a554c--;
)_0x1544bc[_0x1ad4f8=_0x4b380b[_0x4a554c]]&&(_0x1544bc[_0x1ad4f8]=!(_0x435efd[_0x1ad4f8]=_0x1544bc[_0x1ad4f8]));

});

});

},_0x4567a5=function(_0x70782a){
return _0x70782a&&'undefined'!=typeof _0x70782a['getElementsByTagName']&&_0x70782a;

},_0x2c86ae=function(){

},_0x242e39=function(_0x20a36c){
for(var _0x58a8b2=0x0,_0x53e0b3=_0x20a36c['length'],_0x4156a7='';
_0x58a8b2<_0x53e0b3;
_0x58a8b2++)_0x4156a7+=_0x20a36c[_0x58a8b2]['value'];
return _0x4156a7;

},_0x8a02ce=function(_0x43ce20,_0x49bdad,_0x546d67){
var _0x13c596=_0x49bdad['dir'],_0x372a2f=_0x49bdad['next'],_0x238cad=_0x372a2f||_0x13c596,_0x560de5=_0x546d67&&'parentNode'===_0x238cad,_0xab2aff=_0x21dcfc++;
return _0x49bdad['first']?function(_0x40ebf5,_0x20dbc5,_0x2f3f40){
for(;
_0x40ebf5=_0x40ebf5[_0x13c596];
)if(0x1===_0x40ebf5['nodeType']||_0x560de5)return _0x43ce20(_0x40ebf5,_0x20dbc5,_0x2f3f40);
return!0x1;

}:function(_0x2197b6,_0x2418a9,_0x10403f){
var _0x1cee16,_0x4f6d9a,_0x851561,_0x1719ad=[_0xd2a1a5,_0xab2aff];
if(_0x10403f)for(;
_0x2197b6=_0x2197b6[_0x13c596];
){
if((0x1===_0x2197b6['nodeType']||_0x560de5)&&_0x43ce20(_0x2197b6,_0x2418a9,_0x10403f))return!0x0;

}else{
for(;
_0x2197b6=_0x2197b6[_0x13c596];
)if(0x1===_0x2197b6['nodeType']||_0x560de5){
if(_0x851561=_0x2197b6[_0x52bd84]||(_0x2197b6[_0x52bd84]={

}),_0x4f6d9a=_0x851561[_0x2197b6['uniqueID']]||(_0x851561[_0x2197b6['uniqueID']]={

}),_0x372a2f&&_0x372a2f===_0x2197b6['nodeName']['toLowerCase']())_0x2197b6=_0x2197b6[_0x13c596]||_0x2197b6;
else{
if((_0x1cee16=_0x4f6d9a[_0x238cad])&&_0x1cee16[0x0]===_0xd2a1a5&&_0x1cee16[0x1]===_0xab2aff)return _0x1719ad[0x2]=_0x1cee16[0x2];
if(_0x4f6d9a[_0x238cad]=_0x1719ad,_0x1719ad[0x2]=_0x43ce20(_0x2197b6,_0x2418a9,_0x10403f))return!0x0;

}
}
}return!0x1;

};

},_0x5199a6=function(_0x5d0ee6){
return 0x1<_0x5d0ee6['length']?function(_0x23c74a,_0x45ba7c,_0x5612ee){
for(var _0x506229=_0x5d0ee6['length'];
_0x506229--;
)if(!_0x5d0ee6[_0x506229](_0x23c74a,_0x45ba7c,_0x5612ee))return!0x1;
return!0x0;

}:_0x5d0ee6[0x0];

},_0x19a009=function(_0x2b5ddd,_0x110736,_0x554b66,_0x3188ef,_0x58a45c){
for(var _0x24a887,_0x14836a=[],_0x535464=0x0,_0x13f598=_0x2b5ddd['length'],_0x1a7e39=null!=_0x110736;
_0x535464<_0x13f598;
_0x535464++)(_0x24a887=_0x2b5ddd[_0x535464])&&(_0x554b66&&!_0x554b66(_0x24a887,_0x3188ef,_0x58a45c)||(_0x14836a['push'](_0x24a887),_0x1a7e39&&_0x110736['push'](_0x535464)));
return _0x14836a;

},_0x85c209=function(_0x13160c,_0x5bfd4c,_0x52b69b,_0x2e45fe,_0xc19ce7,_0x15129e){
return _0x2e45fe&&!_0x2e45fe[_0x52bd84]&&(_0x2e45fe=_0x85c209(_0x2e45fe)),_0xc19ce7&&!_0xc19ce7[_0x52bd84]&&(_0xc19ce7=_0x85c209(_0xc19ce7,_0x15129e)),_0x27408b(function(_0x3c952a,_0x461230,_0x56c89c,_0x56e833){
var _0xd54040,_0x242183,_0x23b68f=[],_0x1641d7=[],_0x29390c=_0x461230['length'],_0x7fd0fe;
if(!(_0x7fd0fe=_0x3c952a)){
_0x7fd0fe=_0x5bfd4c||'*';
for(var _0x174a36=_0x56c89c['nodeType']?[_0x56c89c]:_0x56c89c,_0x35af64=[],_0x5a94fd=0x0,_0x7f4d97=_0x174a36['length'];
_0x5a94fd<_0x7f4d97;
_0x5a94fd++)_0x32de44(_0x7fd0fe,_0x174a36[_0x5a94fd],_0x35af64);
_0x7fd0fe=_0x35af64;

}_0x7fd0fe=!_0x13160c||!_0x3c952a&&_0x5bfd4c?_0x7fd0fe:_0x19a009(_0x7fd0fe,_0x23b68f,_0x13160c,_0x56c89c,_0x56e833),_0x174a36=_0x52b69b?_0xc19ce7||(_0x3c952a?_0x13160c:_0x29390c||_0x2e45fe)?[]:_0x461230:_0x7fd0fe;
if(_0x52b69b&&_0x52b69b(_0x7fd0fe,_0x174a36,_0x56c89c,_0x56e833),_0x2e45fe){
_0xd54040=_0x19a009(_0x174a36,_0x1641d7),_0x2e45fe(_0xd54040,[],_0x56c89c,_0x56e833);
for(_0x56c89c=_0xd54040['length'];
_0x56c89c--;
)(_0x242183=_0xd54040[_0x56c89c])&&(_0x174a36[_0x1641d7[_0x56c89c]]=!(_0x7fd0fe[_0x1641d7[_0x56c89c]]=_0x242183));

}if(_0x3c952a){
if(_0xc19ce7||_0x13160c){
if(_0xc19ce7){
_0xd54040=[];
for(_0x56c89c=_0x174a36['length'];
_0x56c89c--;
)(_0x242183=_0x174a36[_0x56c89c])&&_0xd54040['push'](_0x7fd0fe[_0x56c89c]=_0x242183);
_0xc19ce7(null,_0x174a36=[],_0xd54040,_0x56e833);

}for(_0x56c89c=_0x174a36['length'];
_0x56c89c--;
)(_0x242183=_0x174a36[_0x56c89c])&&-0x1<(_0xd54040=_0xc19ce7?_0x22c925(_0x3c952a,_0x242183):_0x23b68f[_0x56c89c])&&(_0x3c952a[_0xd54040]=!(_0x461230[_0xd54040]=_0x242183));

}
}else _0x174a36=_0x19a009(_0x174a36===_0x461230?_0x174a36['splice'](_0x29390c,_0x174a36['length']):_0x174a36),_0xc19ce7?_0xc19ce7(null,_0x461230,_0x174a36,_0x56e833):_0x1199f3['apply'](_0x461230,_0x174a36);

});

},_0x25d28f=function(_0x28e423){
var _0xa52178,_0x3f1d24,_0x40a101,_0x17b1f6=_0x28e423['length'],_0x4c571b=_0x1a797e['relative'][_0x28e423[0x0]['type']];
_0x3f1d24=_0x4c571b||_0x1a797e['relative']['\x20'];
for(var _0xc68e58=_0x4c571b?0x1:0x0,_0x87f923=_0x8a02ce(function(_0x2624e7){
return _0x2624e7===_0xa52178;

},_0x3f1d24,!0x0),_0x8c877a=_0x8a02ce(function(_0x41928f){
return-0x1<_0x22c925(_0xa52178,_0x41928f);

},_0x3f1d24,!0x0),_0x19da22=[function(_0x5947ee,_0x2e0d0c,_0x106efe){
return _0x5947ee=!_0x4c571b&&(_0x106efe||_0x2e0d0c!==_0x3e662c)||((_0xa52178=_0x2e0d0c)['nodeType']?_0x87f923(_0x5947ee,_0x2e0d0c,_0x106efe):_0x8c877a(_0x5947ee,_0x2e0d0c,_0x106efe)),(_0xa52178=null,_0x5947ee);

}];
_0xc68e58<_0x17b1f6;
_0xc68e58++)if(_0x3f1d24=_0x1a797e['relative'][_0x28e423[_0xc68e58]['type']])_0x19da22=[_0x8a02ce(_0x5199a6(_0x19da22),_0x3f1d24)];
else{
if(_0x3f1d24=_0x1a797e['filter'][_0x28e423[_0xc68e58]['type']]['apply'](null,_0x28e423[_0xc68e58]['matches']),_0x3f1d24[_0x52bd84]){
for(_0x40a101=++_0xc68e58;
_0x40a101<_0x17b1f6&&!_0x1a797e['relative'][_0x28e423[_0x40a101]['type']];
_0x40a101++);
return _0x85c209(0x1<_0xc68e58&&_0x5199a6(_0x19da22),0x1<_0xc68e58&&_0x242e39(_0x28e423['slice'](0x0,_0xc68e58-0x1)['concat']({
'value':'\x20'===_0x28e423[_0xc68e58-0x2]['type']?'*':''
}))['replace'](_0x109e72,'$1'),_0x3f1d24,_0xc68e58<_0x40a101&&_0x25d28f(_0x28e423['slice'](_0xc68e58,_0x40a101)),_0x40a101<_0x17b1f6&&_0x25d28f(_0x28e423=_0x28e423['slice'](_0x40a101)),_0x40a101<_0x17b1f6&&_0x242e39(_0x28e423));

}_0x19da22['push'](_0x3f1d24);

}return _0x5199a6(_0x19da22);

},_0x1b6b4d,_0x2ee7ed,_0x1a797e,_0xf9a42e,_0x312fad,_0x4b31f8,_0x17a14c,_0x59c25f,_0x3e662c,_0x992860,_0x518dea,_0x3a2e86,_0x47d070,_0x179781,_0x38090a,_0x295c71,_0x19d3e5,_0x35fee7,_0x28a603,_0x52bd84='sizzle'+0x1*new Date(),_0x5ed38e=_0x2e1a72['document'],_0xd2a1a5=0x0,_0x21dcfc=0x0,_0x29b5ef=_0xdf9aad(),_0x48e8b2=_0xdf9aad(),_0x429057=_0xdf9aad(),_0x1bdc80=function(_0x430dcf,_0x1142b9){
return _0x430dcf===_0x1142b9&&(_0x518dea=!0x0),0x0;

},_0x5113cd={

}['hasOwnProperty'],_0x66ee66=[],_0xd6ea51=_0x66ee66['pop'],_0x2d876b=_0x66ee66['push'],_0x1199f3=_0x66ee66['push'],_0x44f557=_0x66ee66['slice'],_0x22c925=function(_0x1824e1,_0x3e090c){
for(var _0x32aca9=0x0,_0x29c9f1=_0x1824e1['length'];
_0x32aca9<_0x29c9f1;
_0x32aca9++)if(_0x1824e1[_0x32aca9]===_0x3e090c)return _0x32aca9;
return-0x1;

},_0x2ab207=/[\x20\t\r\n\f]+/g,_0x109e72=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x5e52bd=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x395c47=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x391af9=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x46c278=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x45f291=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x5a48cf={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x193ca8=/^(?:input|select|textarea|button)$/i,_0x1108b3=/^h\d$/i,_0x573edb=/^[^{
]+\{
\s*\[native \w/,_0x5a1aa5=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0xfdc990=/[+~]/,_0x75d9a0=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0xfbc60a=function(_0x141a00,_0x2f3b92,_0x14e955){
return _0x141a00='0x'+_0x2f3b92-0x10000,_0x141a00!==_0x141a00||_0x14e955?_0x2f3b92:0x0>_0x141a00?String['fromCharCode'](_0x141a00+0x10000):String['fromCharCode'](_0x141a00>>0xa|0xd800,0x3ff&_0x141a00|0xdc00);

},_0x10bcd8=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x3315ef=function(_0x27d554,_0x58985b){
return _0x58985b?'\x00'===_0x27d554?'�':_0x27d554['slice'](0x0,-0x1)+'\x5c'+_0x27d554['charCodeAt'](_0x27d554['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x27d554;

},_0x2c1194=function(){
_0x3a2e86();

},_0x3e66b2=_0x8a02ce(function(_0x24a3bc){
return!0x0===_0x24a3bc['disabled']&&('form'in _0x24a3bc||'label'in _0x24a3bc);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x1199f3['apply'](_0x66ee66=_0x44f557['call'](_0x5ed38e['childNodes']),_0x5ed38e['childNodes']),_0x66ee66[_0x5ed38e['childNodes']['length']]['nodeType'];

}catch(_0x480d8c){
_0x1199f3={
'apply':_0x66ee66['length']?function(_0x3a4ad4,_0x4b1ad0){
_0x2d876b['apply'](_0x3a4ad4,_0x44f557['call'](_0x4b1ad0));

}:function(_0xfc5a6,_0x4c54fe){
for(var _0x37c5bd=_0xfc5a6['length'],_0x255f75=0x0;
_0xfc5a6[_0x37c5bd++]=_0x4c54fe[_0x255f75++];
);
_0xfc5a6['length']=_0x37c5bd-0x1;

}
};

}_0x2ee7ed=_0x32de44['support']={

},_0x312fad=_0x32de44['isXML']=function(_0x27e08e){
return _0x27e08e=_0x27e08e&&(_0x27e08e['ownerDocument']||_0x27e08e)['documentElement'],!!_0x27e08e&&'HTML'!==_0x27e08e['nodeName'];

},_0x3a2e86=_0x32de44['setDocument']=function(_0x5b4e73){
var _0xfa80f5,_0x12adec;
return _0x5b4e73=_0x5b4e73?_0x5b4e73['ownerDocument']||_0x5b4e73:_0x5ed38e,_0x5b4e73!==_0x47d070&&0x9===_0x5b4e73['nodeType']&&_0x5b4e73['documentElement']?(_0x47d070=_0x5b4e73,_0x179781=_0x47d070['documentElement'],_0x38090a=!_0x312fad(_0x47d070),_0x5ed38e!==_0x47d070&&(_0x12adec=_0x47d070['defaultView'])&&_0x12adec['top']!==_0x12adec&&(_0x12adec['addEventListener']?_0x12adec['addEventListener']('unload',_0x2c1194,!0x1):_0x12adec['attachEvent']&&_0x12adec['attachEvent']('onunload',_0x2c1194)),_0x2ee7ed['attributes']=_0x1125ce(function(_0x35c911){
return _0x35c911['className']='i',!_0x35c911['getAttribute']('className');

}),_0x2ee7ed['getElementsByTagName']=_0x1125ce(function(_0x1052d5){
return _0x1052d5['appendChild'](_0x47d070['createComment']('')),!_0x1052d5['getElementsByTagName']('*')['length'];

}),_0x2ee7ed['getElementsByClassName']=_0x573edb['test'](_0x47d070['getElementsByClassName']),_0x2ee7ed['getById']=_0x1125ce(function(_0x3453e3){
return _0x179781['appendChild'](_0x3453e3)['id']=_0x52bd84,!_0x47d070['getElementsByName']||!_0x47d070['getElementsByName'](_0x52bd84)['length'];

}),_0x2ee7ed['getById']?(_0x1a797e['filter']['ID']=function(_0x4b847c){
var _0x2dc50a=_0x4b847c['replace'](_0x75d9a0,_0xfbc60a);
return function(_0x1c3821){
return _0x1c3821['getAttribute']('id')===_0x2dc50a;

};

},_0x1a797e['find']['ID']=function(_0x4bcab0,_0x21ca75){
if('undefined'!=typeof _0x21ca75['getElementById']&&_0x38090a){
var _0x429eb6=_0x21ca75['getElementById'](_0x4bcab0);
return _0x429eb6?[_0x429eb6]:[];

}
}):(_0x1a797e['filter']['ID']=function(_0x37b3b8){
var _0x6f59d4=_0x37b3b8['replace'](_0x75d9a0,_0xfbc60a);
return function(_0x3d9ec1){
return(_0x3d9ec1='undefined'!=typeof _0x3d9ec1['getAttributeNode']&&_0x3d9ec1['getAttributeNode']('id'))&&_0x3d9ec1['value']===_0x6f59d4;

};

},_0x1a797e['find']['ID']=function(_0x20dd2c,_0x291a37){
if('undefined'!=typeof _0x291a37['getElementById']&&_0x38090a){
var _0x375f8d,_0xb15e5b,_0x477313,_0x55e61a=_0x291a37['getElementById'](_0x20dd2c);
if(_0x55e61a){
if(_0x375f8d=_0x55e61a['getAttributeNode']('id'),_0x375f8d&&_0x375f8d['value']===_0x20dd2c)return[_0x55e61a];
_0x477313=_0x291a37['getElementsByName'](_0x20dd2c);
for(_0xb15e5b=0x0;
_0x55e61a=_0x477313[_0xb15e5b++];
)if(_0x375f8d=_0x55e61a['getAttributeNode']('id'),_0x375f8d&&_0x375f8d['value']===_0x20dd2c)return[_0x55e61a];

}return[];

}
}),_0x1a797e['find']['TAG']=_0x2ee7ed['getElementsByTagName']?function(_0x245b28,_0x1878c1){
return'undefined'!=typeof _0x1878c1['getElementsByTagName']?_0x1878c1['getElementsByTagName'](_0x245b28):_0x2ee7ed['qsa']?_0x1878c1['querySelectorAll'](_0x245b28):void 0x0;

}:function(_0x351432,_0x3a5e37){
var _0x4b6270,_0xe6a74c=[],_0x12ea1d=0x0,_0x440eb2=_0x3a5e37['getElementsByTagName'](_0x351432);
if('*'===_0x351432){
for(;
_0x4b6270=_0x440eb2[_0x12ea1d++];
)0x1===_0x4b6270['nodeType']&&_0xe6a74c['push'](_0x4b6270);
return _0xe6a74c;

}return _0x440eb2;

},_0x1a797e['find']['CLASS']=_0x2ee7ed['getElementsByClassName']&&function(_0x23b42f,_0x3ea276){
if('undefined'!=typeof _0x3ea276['getElementsByClassName']&&_0x38090a)return _0x3ea276['getElementsByClassName'](_0x23b42f);

},_0x19d3e5=[],_0x295c71=[],(_0x2ee7ed['qsa']=_0x573edb['test'](_0x47d070['querySelectorAll']))&&(_0x1125ce(function(_0x12815e){
_0x179781['appendChild'](_0x12815e)['innerHTML']='<a\x20id=\x27'+_0x52bd84+'\x27></a><select\x20id=\x27'+_0x52bd84+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x12815e['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x295c71['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x12815e['querySelectorAll']('[selected]')['length']||_0x295c71['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x12815e['querySelectorAll']('[id~='+_0x52bd84+'-]')['length']||_0x295c71['push']('~='),_0x12815e['querySelectorAll'](':checked')['length']||_0x295c71['push'](':checked'),_0x12815e['querySelectorAll']('a#'+_0x52bd84+'+*')['length']||_0x295c71['push']('.#.+[+~]');

}),_0x1125ce(function(_0x27bed8){
_0x27bed8['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x558062=_0x47d070['createElement']('input');
_0x558062['setAttribute']('type','hidden'),_0x27bed8['appendChild'](_0x558062)['setAttribute']('name','D'),_0x27bed8['querySelectorAll']('[name=d]')['length']&&_0x295c71['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x27bed8['querySelectorAll'](':enabled')['length']&&_0x295c71['push'](':enabled',':disabled'),_0x179781['appendChild'](_0x27bed8)['disabled']=!0x0,0x2!==_0x27bed8['querySelectorAll'](':disabled')['length']&&_0x295c71['push'](':enabled',':disabled'),_0x27bed8['querySelectorAll']('*,:x'),_0x295c71['push'](',.*:');

})),(_0x2ee7ed['matchesSelector']=_0x573edb['test'](_0x35fee7=_0x179781['matches']||_0x179781['webkitMatchesSelector']||_0x179781['mozMatchesSelector']||_0x179781['oMatchesSelector']||_0x179781['msMatchesSelector']))&&_0x1125ce(function(_0x4e9fa3){
_0x2ee7ed['disconnectedMatch']=_0x35fee7['call'](_0x4e9fa3,'*'),_0x35fee7['call'](_0x4e9fa3,'[s!=\x27\x27]:x'),_0x19d3e5['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x295c71=_0x295c71['length']&&RegExp(_0x295c71['join']('|')),_0x19d3e5=_0x19d3e5['length']&&RegExp(_0x19d3e5['join']('|')),_0xfa80f5=_0x573edb['test'](_0x179781['compareDocumentPosition']),_0x28a603=_0xfa80f5||_0x573edb['test'](_0x179781['contains'])?function(_0xd3e5bb,_0x43d192){
var _0x3ac43c=0x9===_0xd3e5bb['nodeType']?_0xd3e5bb['documentElement']:_0xd3e5bb,_0x1feebb=_0x43d192&&_0x43d192['parentNode'];
return _0xd3e5bb===_0x1feebb||!(!_0x1feebb||0x1!==_0x1feebb['nodeType']||!(_0x3ac43c['contains']?_0x3ac43c['contains'](_0x1feebb):_0xd3e5bb['compareDocumentPosition']&&0x10&_0xd3e5bb['compareDocumentPosition'](_0x1feebb)));

}:function(_0x4cffe2,_0x2557fd){
if(_0x2557fd){
for(;
_0x2557fd=_0x2557fd['parentNode'];
)if(_0x2557fd===_0x4cffe2)return!0x0;

}return!0x1;

},_0x1bdc80=_0xfa80f5?function(_0x108e61,_0x7ce0a3){
if(_0x108e61===_0x7ce0a3)return _0x518dea=!0x0,0x0;
var _0x1acfa7=!_0x108e61['compareDocumentPosition']-!_0x7ce0a3['compareDocumentPosition'];
return _0x1acfa7?_0x1acfa7:(_0x1acfa7=(_0x108e61['ownerDocument']||_0x108e61)===(_0x7ce0a3['ownerDocument']||_0x7ce0a3)?_0x108e61['compareDocumentPosition'](_0x7ce0a3):0x1,0x1&_0x1acfa7||!_0x2ee7ed['sortDetached']&&_0x7ce0a3['compareDocumentPosition'](_0x108e61)===_0x1acfa7?_0x108e61===_0x47d070||_0x108e61['ownerDocument']===_0x5ed38e&&_0x28a603(_0x5ed38e,_0x108e61)?-0x1:_0x7ce0a3===_0x47d070||_0x7ce0a3['ownerDocument']===_0x5ed38e&&_0x28a603(_0x5ed38e,_0x7ce0a3)?0x1:_0x992860?_0x22c925(_0x992860,_0x108e61)-_0x22c925(_0x992860,_0x7ce0a3):0x0:0x4&_0x1acfa7?-0x1:0x1);

}:function(_0x454bad,_0x5d8dc1){
if(_0x454bad===_0x5d8dc1)return _0x518dea=!0x0,0x0;
var _0x2a0a6d,_0x3edd3b=0x0;
_0x2a0a6d=_0x454bad['parentNode'];
var _0x111f01=_0x5d8dc1['parentNode'],_0x1ab680=[_0x454bad],_0x2483cc=[_0x5d8dc1];
if(!_0x2a0a6d||!_0x111f01)return _0x454bad===_0x47d070?-0x1:_0x5d8dc1===_0x47d070?0x1:_0x2a0a6d?-0x1:_0x111f01?0x1:_0x992860?_0x22c925(_0x992860,_0x454bad)-_0x22c925(_0x992860,_0x5d8dc1):0x0;
if(_0x2a0a6d===_0x111f01)return _0x8ba0d6(_0x454bad,_0x5d8dc1);
for(_0x2a0a6d=_0x454bad;
_0x2a0a6d=_0x2a0a6d['parentNode'];
)_0x1ab680['unshift'](_0x2a0a6d);
for(_0x2a0a6d=_0x5d8dc1;
_0x2a0a6d=_0x2a0a6d['parentNode'];
)_0x2483cc['unshift'](_0x2a0a6d);
for(;
_0x1ab680[_0x3edd3b]===_0x2483cc[_0x3edd3b];
)_0x3edd3b++;
return _0x3edd3b?_0x8ba0d6(_0x1ab680[_0x3edd3b],_0x2483cc[_0x3edd3b]):_0x1ab680[_0x3edd3b]===_0x5ed38e?-0x1:_0x2483cc[_0x3edd3b]===_0x5ed38e?0x1:0x0;

},_0x47d070):_0x47d070;

},_0x32de44['matches']=function(_0x53e0c2,_0x21d6fe){
return _0x32de44(_0x53e0c2,null,null,_0x21d6fe);

},_0x32de44['matchesSelector']=function(_0x1c8913,_0x57d9a1){
if((_0x1c8913['ownerDocument']||_0x1c8913)!==_0x47d070&&_0x3a2e86(_0x1c8913),_0x57d9a1=_0x57d9a1['replace'](_0x391af9,'=\x27$1\x27]'),_0x2ee7ed['matchesSelector']&&_0x38090a&&!_0x429057[_0x57d9a1+'\x20']&&(!_0x19d3e5||!_0x19d3e5['test'](_0x57d9a1))&&(!_0x295c71||!_0x295c71['test'](_0x57d9a1)))try{
var _0x38a389=_0x35fee7['call'](_0x1c8913,_0x57d9a1);
if(_0x38a389||_0x2ee7ed['disconnectedMatch']||_0x1c8913['document']&&0xb!==_0x1c8913['document']['nodeType'])return _0x38a389;

}catch(_0x4bf2be){

}return 0x0<_0x32de44(_0x57d9a1,_0x47d070,null,[_0x1c8913])['length'];

},_0x32de44['contains']=function(_0x3278fe,_0x1e5000){
return(_0x3278fe['ownerDocument']||_0x3278fe)!==_0x47d070&&_0x3a2e86(_0x3278fe),_0x28a603(_0x3278fe,_0x1e5000);

},_0x32de44['attr']=function(_0x52de02,_0x589556){
(_0x52de02['ownerDocument']||_0x52de02)!==_0x47d070&&_0x3a2e86(_0x52de02);
var _0x3ba92f=_0x1a797e['attrHandle'][_0x589556['toLowerCase']()],_0x3ba92f=_0x3ba92f&&_0x5113cd['call'](_0x1a797e['attrHandle'],_0x589556['toLowerCase']())?_0x3ba92f(_0x52de02,_0x589556,!_0x38090a):void 0x0;
return void 0x0!==_0x3ba92f?_0x3ba92f:_0x2ee7ed['attributes']||!_0x38090a?_0x52de02['getAttribute'](_0x589556):(_0x3ba92f=_0x52de02['getAttributeNode'](_0x589556))&&_0x3ba92f['specified']?_0x3ba92f['value']:null;

},_0x32de44['escape']=function(_0x4807e5){
return(_0x4807e5+'')['replace'](_0x10bcd8,_0x3315ef);

},_0x32de44['error']=function(_0x17f513){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x17f513);

},_0x32de44['uniqueSort']=function(_0x9620da){
var _0x1f5ec5,_0x2ccf8f=[],_0x522701=0x0,_0x1715ef=0x0;
if(_0x518dea=!_0x2ee7ed['detectDuplicates'],_0x992860=!_0x2ee7ed['sortStable']&&_0x9620da['slice'](0x0),_0x9620da['sort'](_0x1bdc80),_0x518dea){
for(;
_0x1f5ec5=_0x9620da[_0x1715ef++];
)_0x1f5ec5===_0x9620da[_0x1715ef]&&(_0x522701=_0x2ccf8f['push'](_0x1715ef));
for(;
_0x522701--;
)_0x9620da['splice'](_0x2ccf8f[_0x522701],0x1);

}return _0x992860=null,_0x9620da;

},_0xf9a42e=_0x32de44['getText']=function(_0x258d6b){
var _0x373a3e,_0x31bdbf='',_0x4a7272=0x0;
if(_0x373a3e=_0x258d6b['nodeType']){
if(0x1===_0x373a3e||0x9===_0x373a3e||0xb===_0x373a3e){
if('string'==typeof _0x258d6b['textContent'])return _0x258d6b['textContent'];
for(_0x258d6b=_0x258d6b['firstChild'];
_0x258d6b;
_0x258d6b=_0x258d6b['nextSibling'])_0x31bdbf+=_0xf9a42e(_0x258d6b);

}else{
if(0x3===_0x373a3e||0x4===_0x373a3e)return _0x258d6b['nodeValue'];

}
}else{
for(;
_0x373a3e=_0x258d6b[_0x4a7272++];
)_0x31bdbf+=_0xf9a42e(_0x373a3e);

}return _0x31bdbf;

},_0x1a797e=_0x32de44['selectors']={
'cacheLength':0x32,'createPseudo':_0x27408b,'match':_0x5a48cf,'attrHandle':{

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
'ATTR':function(_0x292fbd){
return _0x292fbd[0x1]=_0x292fbd[0x1]['replace'](_0x75d9a0,_0xfbc60a),_0x292fbd[0x3]=(_0x292fbd[0x3]||_0x292fbd[0x4]||_0x292fbd[0x5]||'')['replace'](_0x75d9a0,_0xfbc60a),'~='===_0x292fbd[0x2]&&(_0x292fbd[0x3]='\x20'+_0x292fbd[0x3]+'\x20'),_0x292fbd['slice'](0x0,0x4);

},'CHILD':function(_0x4f9782){
return _0x4f9782[0x1]=_0x4f9782[0x1]['toLowerCase'](),'nth'===_0x4f9782[0x1]['slice'](0x0,0x3)?(_0x4f9782[0x3]||_0x32de44['error'](_0x4f9782[0x0]),_0x4f9782[0x4]=+(_0x4f9782[0x4]?_0x4f9782[0x5]+(_0x4f9782[0x6]||0x1):0x2*('even'===_0x4f9782[0x3]||'odd'===_0x4f9782[0x3])),_0x4f9782[0x5]=+(_0x4f9782[0x7]+_0x4f9782[0x8]||'odd'===_0x4f9782[0x3])):_0x4f9782[0x3]&&_0x32de44['error'](_0x4f9782[0x0]),_0x4f9782;

},'PSEUDO':function(_0x3d9a41){
var _0x250cf7,_0x2bbdc7=!_0x3d9a41[0x6]&&_0x3d9a41[0x2];
return _0x5a48cf['CHILD']['test'](_0x3d9a41[0x0])?null:(_0x3d9a41[0x3]?_0x3d9a41[0x2]=_0x3d9a41[0x4]||_0x3d9a41[0x5]||'':_0x2bbdc7&&_0x46c278['test'](_0x2bbdc7)&&(_0x250cf7=_0x4b31f8(_0x2bbdc7,!0x0))&&(_0x250cf7=_0x2bbdc7['indexOf'](')',_0x2bbdc7['length']-_0x250cf7)-_0x2bbdc7['length'])&&(_0x3d9a41[0x0]=_0x3d9a41[0x0]['slice'](0x0,_0x250cf7),_0x3d9a41[0x2]=_0x2bbdc7['slice'](0x0,_0x250cf7)),_0x3d9a41['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x1620c1){
var _0x3a2eff=_0x1620c1['replace'](_0x75d9a0,_0xfbc60a)['toLowerCase']();
return'*'===_0x1620c1?function(){
return!0x0;

}:function(_0x23d341){
return _0x23d341['nodeName']&&_0x23d341['nodeName']['toLowerCase']()===_0x3a2eff;

};

},'CLASS':function(_0x1cd34d){
var _0x2454ac=_0x29b5ef[_0x1cd34d+'\x20'];
return _0x2454ac||(_0x2454ac=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x1cd34d+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x29b5ef(_0x1cd34d,function(_0x10929c){
return _0x2454ac['test']('string'==typeof _0x10929c['className']&&_0x10929c['className']||'undefined'!=typeof _0x10929c['getAttribute']&&_0x10929c['getAttribute']('class')||'');

});

},'ATTR':function(_0x38e181,_0xd9bd9c,_0x5b79ce){
return function(_0x5bdc66){
return _0x5bdc66=_0x32de44['attr'](_0x5bdc66,_0x38e181),null==_0x5bdc66?'!='===_0xd9bd9c:!_0xd9bd9c||(_0x5bdc66+='','='===_0xd9bd9c?_0x5bdc66===_0x5b79ce:'!='===_0xd9bd9c?_0x5bdc66!==_0x5b79ce:'^='===_0xd9bd9c?_0x5b79ce&&0x0===_0x5bdc66['indexOf'](_0x5b79ce):'*='===_0xd9bd9c?_0x5b79ce&&-0x1<_0x5bdc66['indexOf'](_0x5b79ce):'$='===_0xd9bd9c?_0x5b79ce&&_0x5bdc66['slice'](-_0x5b79ce['length'])===_0x5b79ce:'~='===_0xd9bd9c?-0x1<('\x20'+_0x5bdc66['replace'](_0x2ab207,'\x20')+'\x20')['indexOf'](_0x5b79ce):'|='===_0xd9bd9c&&(_0x5bdc66===_0x5b79ce||_0x5bdc66['slice'](0x0,_0x5b79ce['length']+0x1)===_0x5b79ce+'-'));

};

},'CHILD':function(_0x27a575,_0xbd2198,_0x3eb333,_0xd77611,_0x6c34cd){
var _0x5bb395='nth'!==_0x27a575['slice'](0x0,0x3),_0x403ea3='last'!==_0x27a575['slice'](-0x4),_0x1d4259='of-type'===_0xbd2198;
return 0x1===_0xd77611&&0x0===_0x6c34cd?function(_0xe01de1){
return!!_0xe01de1['parentNode'];

}:function(_0x6ef94,_0x4b4d48,_0x215ff9){
var _0x23e373,_0x2d34e6,_0xb04889,_0x5d5337,_0x2216ac,_0x303af9;
_0x4b4d48=_0x5bb395!==_0x403ea3?'nextSibling':'previousSibling';
var _0x37e38b=_0x6ef94['parentNode'],_0xf8716d=_0x1d4259&&_0x6ef94['nodeName']['toLowerCase']();
_0x215ff9=!_0x215ff9&&!_0x1d4259;
var _0x22cb20=!0x1;
if(_0x37e38b){
if(_0x5bb395){
for(;
_0x4b4d48;
){
for(_0x5d5337=_0x6ef94;
_0x5d5337=_0x5d5337[_0x4b4d48];
)if(_0x1d4259?_0x5d5337['nodeName']['toLowerCase']()===_0xf8716d:0x1===_0x5d5337['nodeType'])return!0x1;
_0x303af9=_0x4b4d48='only'===_0x27a575&&!_0x303af9&&'nextSibling';

}return!0x0;

}if(_0x303af9=[_0x403ea3?_0x37e38b['firstChild']:_0x37e38b['lastChild']],_0x403ea3&&_0x215ff9){
_0x5d5337=_0x37e38b,_0xb04889=_0x5d5337[_0x52bd84]||(_0x5d5337[_0x52bd84]={

}),_0x2d34e6=_0xb04889[_0x5d5337['uniqueID']]||(_0xb04889[_0x5d5337['uniqueID']]={

}),_0x23e373=_0x2d34e6[_0x27a575]||[],_0x22cb20=(_0x2216ac=_0x23e373[0x0]===_0xd2a1a5&&_0x23e373[0x1])&&_0x23e373[0x2];
for(_0x5d5337=_0x2216ac&&_0x37e38b['childNodes'][_0x2216ac];
_0x5d5337=++_0x2216ac&&_0x5d5337&&_0x5d5337[_0x4b4d48]||(_0x22cb20=_0x2216ac=0x0)||_0x303af9['pop']();
)if(0x1===_0x5d5337['nodeType']&&++_0x22cb20&&_0x5d5337===_0x6ef94){
_0x2d34e6[_0x27a575]=[_0xd2a1a5,_0x2216ac,_0x22cb20];
break;

}
}else{
if(_0x215ff9&&(_0x5d5337=_0x6ef94,_0xb04889=_0x5d5337[_0x52bd84]||(_0x5d5337[_0x52bd84]={

}),_0x2d34e6=_0xb04889[_0x5d5337['uniqueID']]||(_0xb04889[_0x5d5337['uniqueID']]={

}),_0x23e373=_0x2d34e6[_0x27a575]||[],_0x2216ac=_0x23e373[0x0]===_0xd2a1a5&&_0x23e373[0x1],_0x22cb20=_0x2216ac),!0x1===_0x22cb20){
for(;
(_0x5d5337=++_0x2216ac&&_0x5d5337&&_0x5d5337[_0x4b4d48]||(_0x22cb20=_0x2216ac=0x0)||_0x303af9['pop']())&&(!(_0x1d4259?_0x5d5337['nodeName']['toLowerCase']()===_0xf8716d:0x1===_0x5d5337['nodeType'])||!++_0x22cb20||!(_0x215ff9&&(_0xb04889=_0x5d5337[_0x52bd84]||(_0x5d5337[_0x52bd84]={

}),_0x2d34e6=_0xb04889[_0x5d5337['uniqueID']]||(_0xb04889[_0x5d5337['uniqueID']]={

}),_0x2d34e6[_0x27a575]=[_0xd2a1a5,_0x22cb20]),_0x5d5337===_0x6ef94));
);

}
}return _0x22cb20-=_0x6c34cd,_0x22cb20===_0xd77611||0x0===_0x22cb20%_0xd77611&&0x0<=_0x22cb20/_0xd77611;

}
};

},'PSEUDO':function(_0x3c8643,_0x2ee5ef){
var _0x37b1f2,_0x28e99c=_0x1a797e['pseudos'][_0x3c8643]||_0x1a797e['setFilters'][_0x3c8643['toLowerCase']()]||_0x32de44['error']('unsupported\x20pseudo:\x20'+_0x3c8643);
return _0x28e99c[_0x52bd84]?_0x28e99c(_0x2ee5ef):0x1<_0x28e99c['length']?(_0x37b1f2=[_0x3c8643,_0x3c8643,'',_0x2ee5ef],_0x1a797e['setFilters']['hasOwnProperty'](_0x3c8643['toLowerCase']())?_0x27408b(function(_0x12d66c,_0x49ae13){
for(var _0xaf198,_0x26609a=_0x28e99c(_0x12d66c,_0x2ee5ef),_0x3c53ee=_0x26609a['length'];
_0x3c53ee--;
)_0xaf198=_0x22c925(_0x12d66c,_0x26609a[_0x3c53ee]),_0x12d66c[_0xaf198]=!(_0x49ae13[_0xaf198]=_0x26609a[_0x3c53ee]);

}):function(_0x2735e4){
return _0x28e99c(_0x2735e4,0x0,_0x37b1f2);

}):_0x28e99c;

}
},'pseudos':{
'not':_0x27408b(function(_0x422cb3){
var _0x5b49ca=[],_0x2a1f84=[],_0x2ec4c1=_0x17a14c(_0x422cb3['replace'](_0x109e72,'$1'));
return _0x2ec4c1[_0x52bd84]?_0x27408b(function(_0x1b8eb8,_0x3f2b68,_0xc257a2,_0x3a7786){
var _0x537363;
_0xc257a2=_0x2ec4c1(_0x1b8eb8,null,_0x3a7786,[]);
for(_0x3a7786=_0x1b8eb8['length'];
_0x3a7786--;
)(_0x537363=_0xc257a2[_0x3a7786])&&(_0x1b8eb8[_0x3a7786]=!(_0x3f2b68[_0x3a7786]=_0x537363));

}):function(_0x392cf4,_0x403cef,_0x6143aa){
return _0x5b49ca[0x0]=_0x392cf4,_0x2ec4c1(_0x5b49ca,null,_0x6143aa,_0x2a1f84),_0x5b49ca[0x0]=null,!_0x2a1f84['pop']();

};

}),'has':_0x27408b(function(_0x46f899){
return function(_0x4e9692){
return 0x0<_0x32de44(_0x46f899,_0x4e9692)['length'];

};

}),'contains':_0x27408b(function(_0x45fcff){
return _0x45fcff=_0x45fcff['replace'](_0x75d9a0,_0xfbc60a),function(_0x5c5363){
return-0x1<(_0x5c5363['textContent']||_0x5c5363['innerText']||_0xf9a42e(_0x5c5363))['indexOf'](_0x45fcff);

};

}),'lang':_0x27408b(function(_0x18457a){
return _0x45f291['test'](_0x18457a||'')||_0x32de44['error']('unsupported\x20lang:\x20'+_0x18457a),_0x18457a=_0x18457a['replace'](_0x75d9a0,_0xfbc60a)['toLowerCase'](),function(_0x2a9965){
var _0x206fb9;
do if(_0x206fb9=_0x38090a?_0x2a9965['lang']:_0x2a9965['getAttribute']('xml:lang')||_0x2a9965['getAttribute']('lang'))return _0x206fb9=_0x206fb9['toLowerCase'](),_0x206fb9===_0x18457a||0x0===_0x206fb9['indexOf'](_0x18457a+'-');
while((_0x2a9965=_0x2a9965['parentNode'])&&0x1===_0x2a9965['nodeType']);
return!0x1;

};

}),'target':function(_0x35e6f6){
var _0x1ab218=_0x2e1a72['location']&&_0x2e1a72['location']['hash'];
return _0x1ab218&&_0x1ab218['slice'](0x1)===_0x35e6f6['id'];

},'root':function(_0x29a7ac){
return _0x29a7ac===_0x179781;

},'focus':function(_0x45ad7e){
return _0x45ad7e===_0x47d070['activeElement']&&(!_0x47d070['hasFocus']||_0x47d070['hasFocus']())&&!(!_0x45ad7e['type']&&!_0x45ad7e['href']&&!~_0x45ad7e['tabIndex']);

},'enabled':_0x2f8e04(!0x1),'disabled':_0x2f8e04(!0x0),'checked':function(_0xe72207){
var _0x59d417=_0xe72207['nodeName']['toLowerCase']();
return'input'===_0x59d417&&!!_0xe72207['checked']||'option'===_0x59d417&&!!_0xe72207['selected'];

},'selected':function(_0x443be1){
return _0x443be1['parentNode']&&_0x443be1['parentNode']['selectedIndex'],!0x0===_0x443be1['selected'];

},'empty':function(_0x44b5f2){
for(_0x44b5f2=_0x44b5f2['firstChild'];
_0x44b5f2;
_0x44b5f2=_0x44b5f2['nextSibling'])if(0x6>_0x44b5f2['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x3ae7bb){
return!_0x1a797e['pseudos']['empty'](_0x3ae7bb);

},'header':function(_0x190a3a){
return _0x1108b3['test'](_0x190a3a['nodeName']);

},'input':function(_0x54565d){
return _0x193ca8['test'](_0x54565d['nodeName']);

},'button':function(_0x1f8cbb){
var _0xbdf232=_0x1f8cbb['nodeName']['toLowerCase']();
return'input'===_0xbdf232&&'button'===_0x1f8cbb['type']||'button'===_0xbdf232;

},'text':function(_0x5c4142){
var _0xa280a3;
return'input'===_0x5c4142['nodeName']['toLowerCase']()&&'text'===_0x5c4142['type']&&(null==(_0xa280a3=_0x5c4142['getAttribute']('type'))||'text'===_0xa280a3['toLowerCase']());

},'first':_0xad41d(function(){
return[0x0];

}),'last':_0xad41d(function(_0x4c2576,_0x538f85){
return[_0x538f85-0x1];

}),'eq':_0xad41d(function(_0x165655,_0x511670,_0x2cc6d9){
return[0x0>_0x2cc6d9?_0x2cc6d9+_0x511670:_0x2cc6d9];

}),'even':_0xad41d(function(_0x350b31,_0x219b1a){
for(var _0x1242bd=0x0;
_0x1242bd<_0x219b1a;
_0x1242bd+=0x2)_0x350b31['push'](_0x1242bd);
return _0x350b31;

}),'odd':_0xad41d(function(_0x338e89,_0x4f09c6){
for(var _0x585fdc=0x1;
_0x585fdc<_0x4f09c6;
_0x585fdc+=0x2)_0x338e89['push'](_0x585fdc);
return _0x338e89;

}),'lt':_0xad41d(function(_0x144b7c,_0x24f467,_0x113951){
for(_0x24f467=0x0>_0x113951?_0x113951+_0x24f467:_0x113951;
0x0<=--_0x24f467;
)_0x144b7c['push'](_0x24f467);
return _0x144b7c;

}),'gt':_0xad41d(function(_0x4f9ca6,_0x2d71fb,_0xdecc49){
for(_0xdecc49=0x0>_0xdecc49?_0xdecc49+_0x2d71fb:_0xdecc49;
++_0xdecc49<_0x2d71fb;
)_0x4f9ca6['push'](_0xdecc49);
return _0x4f9ca6;

})
}
},_0x1a797e['pseudos']['nth']=_0x1a797e['pseudos']['eq'];
for(_0x1b6b4d in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x1a797e['pseudos'][_0x1b6b4d]=_0x4eb55e(_0x1b6b4d);
for(_0x1b6b4d in{
'submit':!0x0,'reset':!0x0
})_0x1a797e['pseudos'][_0x1b6b4d]=_0xe03615(_0x1b6b4d);
_0x2c86ae['prototype']=_0x1a797e['filters']=_0x1a797e['pseudos'],_0x1a797e['setFilters']=new _0x2c86ae(),_0x4b31f8=_0x32de44['tokenize']=function(_0x21ad6d,_0x5d685e){
var _0x5cc8f8,_0x7e731a,_0x3b6178,_0x52ea29,_0x942838,_0x48857d,_0x2b3e41;
if(_0x942838=_0x48e8b2[_0x21ad6d+'\x20'])return _0x5d685e?0x0:_0x942838['slice'](0x0);
_0x942838=_0x21ad6d,_0x48857d=[];
for(_0x2b3e41=_0x1a797e['preFilter'];
_0x942838;
){
_0x5cc8f8&&!(_0x7e731a=_0x5e52bd['exec'](_0x942838))||(_0x7e731a&&(_0x942838=_0x942838['slice'](_0x7e731a[0x0]['length'])||_0x942838),_0x48857d['push'](_0x3b6178=[])),_0x5cc8f8=!0x1,(_0x7e731a=_0x395c47['exec'](_0x942838))&&(_0x5cc8f8=_0x7e731a['shift'](),_0x3b6178['push']({
'value':_0x5cc8f8,'type':_0x7e731a[0x0]['replace'](_0x109e72,'\x20')
}),_0x942838=_0x942838['slice'](_0x5cc8f8['length']));
for(_0x52ea29 in _0x1a797e['filter'])!(_0x7e731a=_0x5a48cf[_0x52ea29]['exec'](_0x942838))||_0x2b3e41[_0x52ea29]&&!(_0x7e731a=_0x2b3e41[_0x52ea29](_0x7e731a))||(_0x5cc8f8=_0x7e731a['shift'](),_0x3b6178['push']({
'value':_0x5cc8f8,'type':_0x52ea29,'matches':_0x7e731a
}),_0x942838=_0x942838['slice'](_0x5cc8f8['length']));
if(!_0x5cc8f8)break;

}return _0x5d685e?_0x942838['length']:_0x942838?_0x32de44['error'](_0x21ad6d):_0x48e8b2(_0x21ad6d,_0x48857d)['slice'](0x0);

},_0x5c3830=(_0x17a14c=_0x32de44['compile']=function(_0x26e5ad,_0x2b4de7){
var _0xf47ed4,_0x391d64=[],_0x440517=[],_0x328271=_0x429057[_0x26e5ad+'\x20'];
if(!_0x328271){
_0x2b4de7||(_0x2b4de7=_0x4b31f8(_0x26e5ad));
for(_0xf47ed4=_0x2b4de7['length'];
_0xf47ed4--;
)_0x328271=_0x25d28f(_0x2b4de7[_0xf47ed4]),_0x328271[_0x52bd84]?_0x391d64['push'](_0x328271):_0x440517['push'](_0x328271);
_0xf47ed4=_0x429057;
var _0x205ffd=0x0<_0x391d64['length'],_0xb197e5=0x0<_0x440517['length'],_0x328271=function(_0x1fa853,_0x37d1f2,_0x3f7207,_0x3b3910,_0x592f3c){
var _0x72c548,_0x1006ef,_0x77213b,_0x4b7bff=0x0,_0x556137='0',_0x533653=_0x1fa853&&[],_0x3e8474=[],_0xf4ad09=_0x3e662c,_0x1cfdd3=_0x1fa853||_0xb197e5&&_0x1a797e['find']['TAG']('*',_0x592f3c),_0xa8f4b0=_0xd2a1a5+=null==_0xf4ad09?0x1:Math['random']()||0.1,_0x4a5c32=_0x1cfdd3['length'];
for(_0x592f3c&&(_0x3e662c=_0x37d1f2===_0x47d070||_0x37d1f2||_0x592f3c);
_0x556137!==_0x4a5c32&&null!=(_0x72c548=_0x1cfdd3[_0x556137]);
_0x556137++){
if(_0xb197e5&&_0x72c548){
_0x1006ef=0x0;
for(_0x37d1f2||_0x72c548['ownerDocument']===_0x47d070||(_0x3a2e86(_0x72c548),_0x3f7207=!_0x38090a);
_0x77213b=_0x440517[_0x1006ef++];
)if(_0x77213b(_0x72c548,_0x37d1f2||_0x47d070,_0x3f7207)){
_0x3b3910['push'](_0x72c548);
break;

}_0x592f3c&&(_0xd2a1a5=_0xa8f4b0);

}_0x205ffd&&((_0x72c548=!_0x77213b&&_0x72c548)&&_0x4b7bff--,_0x1fa853&&_0x533653['push'](_0x72c548));

}if(_0x4b7bff+=_0x556137,_0x205ffd&&_0x556137!==_0x4b7bff){
for(_0x1006ef=0x0;
_0x77213b=_0x391d64[_0x1006ef++];
)_0x77213b(_0x533653,_0x3e8474,_0x37d1f2,_0x3f7207);
if(_0x1fa853){
if(0x0<_0x4b7bff){
for(;
_0x556137--;
)_0x533653[_0x556137]||_0x3e8474[_0x556137]||(_0x3e8474[_0x556137]=_0xd6ea51['call'](_0x3b3910));

}_0x3e8474=_0x19a009(_0x3e8474);

}_0x1199f3['apply'](_0x3b3910,_0x3e8474),_0x592f3c&&!_0x1fa853&&0x0<_0x3e8474['length']&&0x1<_0x4b7bff+_0x391d64['length']&&_0x32de44['uniqueSort'](_0x3b3910);

}return _0x592f3c&&(_0xd2a1a5=_0xa8f4b0,_0x3e662c=_0xf4ad09),_0x533653;

},_0x328271=_0x205ffd?_0x27408b(_0x328271):_0x328271,_0x328271=_0xf47ed4(_0x26e5ad,_0x328271);
_0x328271['selector']=_0x26e5ad;

}return _0x328271;

},_0x59c25f=_0x32de44['select']=function(_0x35330c,_0x494f0e,_0x2ca4af,_0x3ac800){
var _0x540997,_0x45f76f,_0x2fa3cd,_0x1da4eb,_0x1b14d4,_0x3c7a75='function'==typeof _0x35330c&&_0x35330c,_0x12e998=!_0x3ac800&&_0x4b31f8(_0x35330c=_0x3c7a75['selector']||_0x35330c);
if(_0x2ca4af=_0x2ca4af||[],0x1===_0x12e998['length']){
if(_0x45f76f=_0x12e998[0x0]=_0x12e998[0x0]['slice'](0x0),0x2<_0x45f76f['length']&&'ID'===(_0x2fa3cd=_0x45f76f[0x0])['type']&&0x9===_0x494f0e['nodeType']&&_0x38090a&&_0x1a797e['relative'][_0x45f76f[0x1]['type']]){
if(_0x494f0e=(_0x1a797e['find']['ID'](_0x2fa3cd['matches'][0x0]['replace'](_0x75d9a0,_0xfbc60a),_0x494f0e)||[])[0x0],!_0x494f0e)return _0x2ca4af;
_0x3c7a75&&(_0x494f0e=_0x494f0e['parentNode']),_0x35330c=_0x35330c['slice'](_0x45f76f['shift']()['value']['length']);

}for(_0x540997=_0x5a48cf['needsContext']['test'](_0x35330c)?0x0:_0x45f76f['length'];
_0x540997--&&!(_0x2fa3cd=_0x45f76f[_0x540997],_0x1a797e['relative'][_0x1da4eb=_0x2fa3cd['type']]);
)if((_0x1b14d4=_0x1a797e['find'][_0x1da4eb])&&(_0x3ac800=_0x1b14d4(_0x2fa3cd['matches'][0x0]['replace'](_0x75d9a0,_0xfbc60a),_0xfdc990['test'](_0x45f76f[0x0]['type'])&&_0x4567a5(_0x494f0e['parentNode'])||_0x494f0e))){
if(_0x45f76f['splice'](_0x540997,0x1),_0x35330c=_0x3ac800['length']&&_0x242e39(_0x45f76f),!_0x35330c)return _0x1199f3['apply'](_0x2ca4af,_0x3ac800),_0x2ca4af;
break;

}
}return(_0x3c7a75||_0x17a14c(_0x35330c,_0x12e998))(_0x3ac800,_0x494f0e,!_0x38090a,_0x2ca4af,!_0x494f0e||_0xfdc990['test'](_0x35330c)&&_0x4567a5(_0x494f0e['parentNode'])||_0x494f0e),_0x2ca4af;

},_0x2ee7ed['sortStable']=_0x52bd84['split']('')['sort'](_0x1bdc80)['join']('')===_0x52bd84,_0x2ee7ed['detectDuplicates']=!!_0x518dea,_0x3a2e86(),_0x2ee7ed['sortDetached']=_0x1125ce(function(_0x268a41){
return 0x1&_0x268a41['compareDocumentPosition'](_0x47d070['createElement']('fieldset'));

}),_0x1125ce(function(_0x479a6a){
return _0x479a6a['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x479a6a['firstChild']['getAttribute']('href');

})||_0x2b8d52('type|href|height|width',function(_0x1045a,_0x308867,_0x233b1f){
if(!_0x233b1f)return _0x1045a['getAttribute'](_0x308867,'type'===_0x308867['toLowerCase']()?0x1:0x2);

}),_0x2ee7ed['attributes']&&_0x1125ce(function(_0x233aa1){
return _0x233aa1['innerHTML']='<input/>',_0x233aa1['firstChild']['setAttribute']('value',''),''===_0x233aa1['firstChild']['getAttribute']('value');

})||_0x2b8d52('value',function(_0x237595,_0x117988,_0x45c99f){
if(!_0x45c99f&&'input'===_0x237595['nodeName']['toLowerCase']())return _0x237595['defaultValue'];

}),_0x1125ce(function(_0x2c4fc8){
return null==_0x2c4fc8['getAttribute']('disabled');

})||_0x2b8d52('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x8e6ca1,_0x370902,_0x1724ec){
var _0x3f7568;
if(!_0x1724ec)return!0x0===_0x8e6ca1[_0x370902]?_0x370902['toLowerCase']():(_0x3f7568=_0x8e6ca1['getAttributeNode'](_0x370902))&&_0x3f7568['specified']?_0x3f7568['value']:null;

}),_0x32de44),_0x4b878f['find']=_0x5c3830,_0x4b878f['expr']=_0x5c3830['selectors'],_0x4b878f['expr'][':']=_0x4b878f['expr']['pseudos'],_0x4b878f['uniqueSort']=_0x4b878f['unique']=_0x5c3830['uniqueSort'],_0x4b878f['text']=_0x5c3830['getText'],_0x4b878f['isXMLDoc']=_0x5c3830['isXML'],_0x4b878f['contains']=_0x5c3830['contains'],_0x4b878f['escapeSelector']=_0x5c3830['escape'];
var _0x1659bc=function(_0x3d2db4,_0x272023,_0x345fde){
for(var _0x38197b=[],_0x9a5e06=void 0x0!==_0x345fde;
(_0x3d2db4=_0x3d2db4[_0x272023])&&0x9!==_0x3d2db4['nodeType'];
)if(0x1===_0x3d2db4['nodeType']){
if(_0x9a5e06&&_0x4b878f(_0x3d2db4)['is'](_0x345fde))break;
_0x38197b['push'](_0x3d2db4);

}return _0x38197b;

},_0x2f7c73=function(_0x14c4b2,_0x5de34c){
for(var _0x58993d=[];
_0x14c4b2;
_0x14c4b2=_0x14c4b2['nextSibling'])0x1===_0x14c4b2['nodeType']&&_0x14c4b2!==_0x5de34c&&_0x58993d['push'](_0x14c4b2);
return _0x58993d;

},_0x329c77=_0x4b878f['expr']['match']['needsContext'],_0x1ab370=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x13ccd0=/^.[^:#\[\.,]*$/;
_0x4b878f['filter']=function(_0x67ec51,_0x16f1b3,_0x4c73b0){
var _0x33e287=_0x16f1b3[0x0];
return _0x4c73b0&&(_0x67ec51=':not('+_0x67ec51+')'),0x1===_0x16f1b3['length']&&0x1===_0x33e287['nodeType']?_0x4b878f['find']['matchesSelector'](_0x33e287,_0x67ec51)?[_0x33e287]:[]:_0x4b878f['find']['matches'](_0x67ec51,_0x4b878f['grep'](_0x16f1b3,function(_0x58da9b){
return 0x1===_0x58da9b['nodeType'];

}));

},_0x4b878f['fn']['extend']({
'find':function(_0x2f1078){
var _0x4cf40d,_0x949492,_0x4dd1be=this['length'],_0x533abf=this;
if('string'!=typeof _0x2f1078)return this['pushStack'](_0x4b878f(_0x2f1078)['filter'](function(){
for(_0x4cf40d=0x0;
_0x4cf40d<_0x4dd1be;
_0x4cf40d++)if(_0x4b878f['contains'](_0x533abf[_0x4cf40d],this))return!0x0;

}));
_0x949492=this['pushStack']([]);
for(_0x4cf40d=0x0;
_0x4cf40d<_0x4dd1be;
_0x4cf40d++)_0x4b878f['find'](_0x2f1078,_0x533abf[_0x4cf40d],_0x949492);
return 0x1<_0x4dd1be?_0x4b878f['uniqueSort'](_0x949492):_0x949492;

},'filter':function(_0x2eaa41){
return this['pushStack'](_0xcb55f1(this,_0x2eaa41||[],!0x1));

},'not':function(_0x1c8bba){
return this['pushStack'](_0xcb55f1(this,_0x1c8bba||[],!0x0));

},'is':function(_0x29d796){
return!!_0xcb55f1(this,'string'==typeof _0x29d796&&_0x329c77['test'](_0x29d796)?_0x4b878f(_0x29d796):_0x29d796||[],!0x1)['length'];

}
});
var _0x29f390,_0x206356=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x4b878f['fn']['init']=function(_0x328e96,_0x148527,_0x4d791e){
var _0x4d2934,_0x197788;
if(!_0x328e96)return this;
if(_0x4d791e=_0x4d791e||_0x29f390,'string'==typeof _0x328e96){
if(_0x4d2934='<'===_0x328e96[0x0]&&'>'===_0x328e96[_0x328e96['length']-0x1]&&0x3<=_0x328e96['length']?[null,_0x328e96,null]:_0x206356['exec'](_0x328e96),!_0x4d2934||!_0x4d2934[0x1]&&_0x148527)return!_0x148527||_0x148527['jquery']?(_0x148527||_0x4d791e)['find'](_0x328e96):this['constructor'](_0x148527)['find'](_0x328e96);
if(_0x4d2934[0x1]){
if(_0x148527=_0x148527 instanceof _0x4b878f?_0x148527[0x0]:_0x148527,_0x4b878f['merge'](this,_0x4b878f['parseHTML'](_0x4d2934[0x1],_0x148527&&_0x148527['nodeType']?_0x148527['ownerDocument']||_0x148527:_0x1f8041,!0x0)),_0x1ab370['test'](_0x4d2934[0x1])&&_0x4b878f['isPlainObject'](_0x148527)){
for(_0x4d2934 in _0x148527)_0x4b878f['isFunction'](this[_0x4d2934])?this[_0x4d2934](_0x148527[_0x4d2934]):this['attr'](_0x4d2934,_0x148527[_0x4d2934]);

}return this;

}return _0x197788=_0x1f8041['getElementById'](_0x4d2934[0x2]),_0x197788&&(this[0x0]=_0x197788,this['length']=0x1),this;

}return _0x328e96['nodeType']?(this[0x0]=_0x328e96,this['length']=0x1,this):_0x4b878f['isFunction'](_0x328e96)?void 0x0!==_0x4d791e['ready']?_0x4d791e['ready'](_0x328e96):_0x328e96(_0x4b878f):_0x4b878f['makeArray'](_0x328e96,this);

})['prototype']=_0x4b878f['fn'],_0x29f390=_0x4b878f(_0x1f8041);
var _0x78dd80=/^(?:parents|prev(?:Until|All))/,_0x34e0f5={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x4b878f['fn']['extend']({
'has':function(_0x3df1cf){
var _0x47089f=_0x4b878f(_0x3df1cf,this),_0x3cc9bb=_0x47089f['length'];
return this['filter'](function(){
for(var _0x240d12=0x0;
_0x240d12<_0x3cc9bb;
_0x240d12++)if(_0x4b878f['contains'](this,_0x47089f[_0x240d12]))return!0x0;

});

},'closest':function(_0x3956fb,_0x417ca6){
var _0x209884,_0x15d597=0x0,_0x54ca53=this['length'],_0x147b78=[],_0x1d9e18='string'!=typeof _0x3956fb&&_0x4b878f(_0x3956fb);
if(!_0x329c77['test'](_0x3956fb)){
for(;
_0x15d597<_0x54ca53;
_0x15d597++)for(_0x209884=this[_0x15d597];
_0x209884&&_0x209884!==_0x417ca6;
_0x209884=_0x209884['parentNode'])if(0xb>_0x209884['nodeType']&&(_0x1d9e18?-0x1<_0x1d9e18['index'](_0x209884):0x1===_0x209884['nodeType']&&_0x4b878f['find']['matchesSelector'](_0x209884,_0x3956fb))){
_0x147b78['push'](_0x209884);
break;

}
}return this['pushStack'](0x1<_0x147b78['length']?_0x4b878f['uniqueSort'](_0x147b78):_0x147b78);

},'index':function(_0x3b2cf1){
return _0x3b2cf1?'string'==typeof _0x3b2cf1?_0x28e10f['call'](_0x4b878f(_0x3b2cf1),this[0x0]):_0x28e10f['call'](this,_0x3b2cf1['jquery']?_0x3b2cf1[0x0]:_0x3b2cf1):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x532cc8,_0x35d0b7){
return this['pushStack'](_0x4b878f['uniqueSort'](_0x4b878f['merge'](this['get'](),_0x4b878f(_0x532cc8,_0x35d0b7))));

},'addBack':function(_0x5b8a2d){
return this['add'](null==_0x5b8a2d?this['prevObject']:this['prevObject']['filter'](_0x5b8a2d));

}
}),_0x4b878f['each']({
'parent':function(_0x5bb668){
return(_0x5bb668=_0x5bb668['parentNode'])&&0xb!==_0x5bb668['nodeType']?_0x5bb668:null;

},'parents':function(_0x548e08){
return _0x1659bc(_0x548e08,'parentNode');

},'parentsUntil':function(_0x568242,_0x3c6ace,_0x86e151){
return _0x1659bc(_0x568242,'parentNode',_0x86e151);

},'next':function(_0x450170){
return _0x2c78ea(_0x450170,'nextSibling');

},'prev':function(_0x1ac10d){
return _0x2c78ea(_0x1ac10d,'previousSibling');

},'nextAll':function(_0x5ebe5c){
return _0x1659bc(_0x5ebe5c,'nextSibling');

},'prevAll':function(_0x2e2036){
return _0x1659bc(_0x2e2036,'previousSibling');

},'nextUntil':function(_0x64dbe0,_0x2cf57f,_0x55ad86){
return _0x1659bc(_0x64dbe0,'nextSibling',_0x55ad86);

},'prevUntil':function(_0x3d0cce,_0x54bda5,_0x2ddecb){
return _0x1659bc(_0x3d0cce,'previousSibling',_0x2ddecb);

},'siblings':function(_0x42b82b){
return _0x2f7c73((_0x42b82b['parentNode']||{

})['firstChild'],_0x42b82b);

},'children':function(_0x47e792){
return _0x2f7c73(_0x47e792['firstChild']);

},'contents':function(_0x526739){
return _0x10e8f5(_0x526739,'iframe')?_0x526739['contentDocument']:(_0x10e8f5(_0x526739,'template')&&(_0x526739=_0x526739['content']||_0x526739),_0x4b878f['merge']([],_0x526739['childNodes']));

}
},function(_0x2fcaa9,_0x3d46f3){
_0x4b878f['fn'][_0x2fcaa9]=function(_0x153c02,_0x36b17b){
var _0x49b859=_0x4b878f['map'](this,_0x3d46f3,_0x153c02);
return'Until'!==_0x2fcaa9['slice'](-0x5)&&(_0x36b17b=_0x153c02),_0x36b17b&&'string'==typeof _0x36b17b&&(_0x49b859=_0x4b878f['filter'](_0x36b17b,_0x49b859)),0x1<this['length']&&(_0x34e0f5[_0x2fcaa9]||_0x4b878f['uniqueSort'](_0x49b859),_0x78dd80['test'](_0x2fcaa9)&&_0x49b859['reverse']()),this['pushStack'](_0x49b859);

};

});
var _0x129fbe=/[^\x20\t\r\n\f]+/g;
_0x4b878f['Callbacks']=function(_0x5a89ff){
var _0x56fc9d;
if('string'==typeof _0x5a89ff){
var _0x2f9ae3={

};
_0x56fc9d=(_0x4b878f['each'](_0x5a89ff['match'](_0x129fbe)||[],function(_0x52248a,_0xc23ce7){
_0x2f9ae3[_0xc23ce7]=!0x0;

}),_0x2f9ae3);

}else _0x56fc9d=_0x4b878f['extend']({

},_0x5a89ff);
_0x5a89ff=_0x56fc9d;
var _0x3c74ec,_0x37fa47,_0x11a02d,_0x37cd49,_0xa1648c=[],_0x183708=[],_0x4da7f6=-0x1,_0x22955b=function(){
_0x37cd49=_0x37cd49||_0x5a89ff['once'];
for(_0x11a02d=_0x3c74ec=!0x0;
_0x183708['length'];
_0x4da7f6=-0x1)for(_0x37fa47=_0x183708['shift']();
++_0x4da7f6<_0xa1648c['length'];
)!0x1===_0xa1648c[_0x4da7f6]['apply'](_0x37fa47[0x0],_0x37fa47[0x1])&&_0x5a89ff['stopOnFalse']&&(_0x4da7f6=_0xa1648c['length'],_0x37fa47=!0x1);
_0x5a89ff['memory']||(_0x37fa47=!0x1),_0x3c74ec=!0x1,_0x37cd49&&(_0xa1648c=_0x37fa47?[]:'');

},_0x25198b={
'add':function(){
return _0xa1648c&&(_0x37fa47&&!_0x3c74ec&&(_0x4da7f6=_0xa1648c['length']-0x1,_0x183708['push'](_0x37fa47)),function _0x175780(_0x457282){
_0x4b878f['each'](_0x457282,function(_0x432205,_0x49ebd9){
_0x4b878f['isFunction'](_0x49ebd9)?_0x5a89ff['unique']&&_0x25198b['has'](_0x49ebd9)||_0xa1648c['push'](_0x49ebd9):_0x49ebd9&&_0x49ebd9['length']&&'string'!==_0x4b878f['type'](_0x49ebd9)&&_0x175780(_0x49ebd9);

});

}(arguments),_0x37fa47&&!_0x3c74ec&&_0x22955b()),this;

},'remove':function(){
return _0x4b878f['each'](arguments,function(_0x50d163,_0xa5f127){
for(var _0xe284ef;
-0x1<(_0xe284ef=_0x4b878f['inArray'](_0xa5f127,_0xa1648c,_0xe284ef));
)_0xa1648c['splice'](_0xe284ef,0x1),_0xe284ef<=_0x4da7f6&&_0x4da7f6--;

}),this;

},'has':function(_0x33295a){
return _0x33295a?-0x1<_0x4b878f['inArray'](_0x33295a,_0xa1648c):0x0<_0xa1648c['length'];

},'empty':function(){
return _0xa1648c&&(_0xa1648c=[]),this;

},'disable':function(){
return _0x37cd49=_0x183708=[],_0xa1648c=_0x37fa47='',this;

},'disabled':function(){
return!_0xa1648c;

},'lock':function(){
return _0x37cd49=_0x183708=[],_0x37fa47||_0x3c74ec||(_0xa1648c=_0x37fa47=''),this;

},'locked':function(){
return!!_0x37cd49;

},'fireWith':function(_0x1ed6c4,_0x5c7d1f){
return _0x37cd49||(_0x5c7d1f=_0x5c7d1f||[],_0x5c7d1f=[_0x1ed6c4,_0x5c7d1f['slice']?_0x5c7d1f['slice']():_0x5c7d1f],_0x183708['push'](_0x5c7d1f),_0x3c74ec||_0x22955b()),this;

},'fire':function(){
return _0x25198b['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x11a02d;

}
};
return _0x25198b;

},_0x4b878f['extend']({
'Deferred':function(_0x227072){
var _0x41bdf1=[['notify','progress',_0x4b878f['Callbacks']('memory'),_0x4b878f['Callbacks']('memory'),0x2],['resolve','done',_0x4b878f['Callbacks']('once\x20memory'),_0x4b878f['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x4b878f['Callbacks']('once\x20memory'),_0x4b878f['Callbacks']('once\x20memory'),0x1,'rejected']],_0x41a2a8='pending',_0x16d9be={
'state':function(){
return _0x41a2a8;

},'always':function(){
return _0x29c9f9['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x299fe0){
return _0x16d9be['then'](null,_0x299fe0);

},'pipe':function(){
var _0x134674=arguments;
return _0x4b878f['Deferred'](function(_0x350b11){
_0x4b878f['each'](_0x41bdf1,function(_0x41f855,_0x4fadc2){
var _0x3124b4=_0x4b878f['isFunction'](_0x134674[_0x4fadc2[0x4]])&&_0x134674[_0x4fadc2[0x4]];
_0x29c9f9[_0x4fadc2[0x1]](function(){
var _0x5e4078=_0x3124b4&&_0x3124b4['apply'](this,arguments);
_0x5e4078&&_0x4b878f['isFunction'](_0x5e4078['promise'])?_0x5e4078['promise']()['progress'](_0x350b11['notify'])['done'](_0x350b11['resolve'])['fail'](_0x350b11['reject']):_0x350b11[_0x4fadc2[0x0]+'With'](this,_0x3124b4?[_0x5e4078]:arguments);

});

}),_0x134674=null;

})['promise']();

},'then':function(_0x379ffb,_0x1e13f1,_0x879911){
function _0x161dc4(_0x42f1c3,_0x5af242,_0x38acaf,_0x99b5ed){
return function(){
var _0x63a934=this,_0x48932f=arguments,_0x185e6a=function(){
var _0xea26c9,_0x3f811f;
if(!(_0x42f1c3<_0x4945a1)){
if(_0xea26c9=_0x38acaf['apply'](_0x63a934,_0x48932f),_0xea26c9===_0x5af242['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x3f811f=_0xea26c9&&('object'==typeof _0xea26c9||'function'==typeof _0xea26c9)&&_0xea26c9['then'],_0x4b878f['isFunction'](_0x3f811f)?_0x99b5ed?_0x3f811f['call'](_0xea26c9,_0x161dc4(_0x4945a1,_0x5af242,_0x26bdbb,_0x99b5ed),_0x161dc4(_0x4945a1,_0x5af242,_0x1c511b,_0x99b5ed)):(_0x4945a1++,_0x3f811f['call'](_0xea26c9,_0x161dc4(_0x4945a1,_0x5af242,_0x26bdbb,_0x99b5ed),_0x161dc4(_0x4945a1,_0x5af242,_0x1c511b,_0x99b5ed),_0x161dc4(_0x4945a1,_0x5af242,_0x26bdbb,_0x5af242['notifyWith']))):(_0x38acaf!==_0x26bdbb&&(_0x63a934=void 0x0,_0x48932f=[_0xea26c9]),(_0x99b5ed||_0x5af242['resolveWith'])(_0x63a934,_0x48932f));

}
},_0x1e1050=_0x99b5ed?_0x185e6a:function(){
try{
_0x185e6a();

}catch(_0x4bd09c){
_0x4b878f['Deferred']['exceptionHook']&&_0x4b878f['Deferred']['exceptionHook'](_0x4bd09c,_0x1e1050['stackTrace']),_0x42f1c3+0x1>=_0x4945a1&&(_0x38acaf!==_0x1c511b&&(_0x63a934=void 0x0,_0x48932f=[_0x4bd09c]),_0x5af242['rejectWith'](_0x63a934,_0x48932f));

}
};
_0x42f1c3?_0x1e1050():(_0x4b878f['Deferred']['getStackHook']&&(_0x1e1050['stackTrace']=_0x4b878f['Deferred']['getStackHook']()),_0x27690e['setTimeout'](_0x1e1050));

};

}var _0x4945a1=0x0;
return _0x4b878f['Deferred'](function(_0x23cbcc){
_0x41bdf1[0x0][0x3]['add'](_0x161dc4(0x0,_0x23cbcc,_0x4b878f['isFunction'](_0x879911)?_0x879911:_0x26bdbb,_0x23cbcc['notifyWith'])),_0x41bdf1[0x1][0x3]['add'](_0x161dc4(0x0,_0x23cbcc,_0x4b878f['isFunction'](_0x379ffb)?_0x379ffb:_0x26bdbb)),_0x41bdf1[0x2][0x3]['add'](_0x161dc4(0x0,_0x23cbcc,_0x4b878f['isFunction'](_0x1e13f1)?_0x1e13f1:_0x1c511b));

})['promise']();

},'promise':function(_0x79607f){
return null!=_0x79607f?_0x4b878f['extend'](_0x79607f,_0x16d9be):_0x16d9be;

}
},_0x29c9f9={

};
return _0x4b878f['each'](_0x41bdf1,function(_0x583358,_0x564497){
var _0x12c3bc=_0x564497[0x2],_0x233d46=_0x564497[0x5];
_0x16d9be[_0x564497[0x1]]=_0x12c3bc['add'],_0x233d46&&_0x12c3bc['add'](function(){
_0x41a2a8=_0x233d46;

},_0x41bdf1[0x3-_0x583358][0x2]['disable'],_0x41bdf1[0x0][0x2]['lock']),_0x12c3bc['add'](_0x564497[0x3]['fire']),_0x29c9f9[_0x564497[0x0]]=function(){
return _0x29c9f9[_0x564497[0x0]+'With'](this===_0x29c9f9?void 0x0:this,arguments),this;

},_0x29c9f9[_0x564497[0x0]+'With']=_0x12c3bc['fireWith'];

}),_0x16d9be['promise'](_0x29c9f9),_0x227072&&_0x227072['call'](_0x29c9f9,_0x29c9f9),_0x29c9f9;

},'when':function(_0x47e467){
var _0x241fdc=arguments['length'],_0xd8f983=_0x241fdc,_0x4fed0a=Array(_0xd8f983),_0x18bcb8=_0x38d0ca['call'](arguments),_0x4693b2=_0x4b878f['Deferred'](),_0x87b18f=function(_0x3ed3ab){
return function(_0x404cc3){
_0x4fed0a[_0x3ed3ab]=this,_0x18bcb8[_0x3ed3ab]=0x1<arguments['length']?_0x38d0ca['call'](arguments):_0x404cc3,--_0x241fdc||_0x4693b2['resolveWith'](_0x4fed0a,_0x18bcb8);

};

};
if(0x1>=_0x241fdc&&(_0x39831f(_0x47e467,_0x4693b2['done'](_0x87b18f(_0xd8f983))['resolve'],_0x4693b2['reject'],!_0x241fdc),'pending'===_0x4693b2['state']()||_0x4b878f['isFunction'](_0x18bcb8[_0xd8f983]&&_0x18bcb8[_0xd8f983]['then'])))return _0x4693b2['then']();
for(;
_0xd8f983--;
)_0x39831f(_0x18bcb8[_0xd8f983],_0x87b18f(_0xd8f983),_0x4693b2['reject']);
return _0x4693b2['promise']();

}
});
var _0x4a3a2e=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x4b878f['Deferred']['exceptionHook']=function(_0x32aa0d,_0x5c473a){
_0x27690e['console']&&_0x27690e['console']['warn']&&_0x32aa0d&&_0x4a3a2e['test'](_0x32aa0d['name'])&&_0x27690e['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x32aa0d['message'],_0x32aa0d['stack'],_0x5c473a);

},_0x4b878f['readyException']=function(_0x5a052f){
_0x27690e['setTimeout'](function(){
throw _0x5a052f;

});

};
var _0x4ed866=_0x4b878f['Deferred']();
_0x4b878f['fn']['ready']=function(_0x312f50){
return _0x4ed866['then'](_0x312f50)['catch'](function(_0x407d26){
_0x4b878f['readyException'](_0x407d26);

}),this;

},_0x4b878f['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x30f231){
(!0x0===_0x30f231?--_0x4b878f['readyWait']:_0x4b878f['isReady'])||(_0x4b878f['isReady']=!0x0,!0x0!==_0x30f231&&0x0<--_0x4b878f['readyWait']||_0x4ed866['resolveWith'](_0x1f8041,[_0x4b878f]));

}
}),_0x4b878f['ready']['then']=_0x4ed866['then'],'complete'===_0x1f8041['readyState']||'loading'!==_0x1f8041['readyState']&&!_0x1f8041['documentElement']['doScroll']?_0x27690e['setTimeout'](_0x4b878f['ready']):(_0x1f8041['addEventListener']('DOMContentLoaded',_0xb4ba8b),_0x27690e['addEventListener']('load',_0xb4ba8b));
var _0x1b3fd1=function(_0x3866b2,_0x2d1003,_0x285602,_0x3d7a4a,_0x1bb251,_0x528e6a,_0x2071e6){
var _0x11b39b=0x0,_0x16f528=_0x3866b2['length'],_0x5d8636=null==_0x285602;
if('object'===_0x4b878f['type'](_0x285602)){
for(_0x11b39b in(_0x1bb251=!0x0,_0x285602))_0x1b3fd1(_0x3866b2,_0x2d1003,_0x11b39b,_0x285602[_0x11b39b],!0x0,_0x528e6a,_0x2071e6);

}else{
if(void 0x0!==_0x3d7a4a&&(_0x1bb251=!0x0,_0x4b878f['isFunction'](_0x3d7a4a)||(_0x2071e6=!0x0),_0x5d8636&&(_0x2071e6?(_0x2d1003['call'](_0x3866b2,_0x3d7a4a),_0x2d1003=null):(_0x5d8636=_0x2d1003,_0x2d1003=function(_0x4af34a,_0x13aa2b,_0x5554db){
return _0x5d8636['call'](_0x4b878f(_0x4af34a),_0x5554db);

})),_0x2d1003)){
for(;
_0x11b39b<_0x16f528;
_0x11b39b++)_0x2d1003(_0x3866b2[_0x11b39b],_0x285602,_0x2071e6?_0x3d7a4a:_0x3d7a4a['call'](_0x3866b2[_0x11b39b],_0x11b39b,_0x2d1003(_0x3866b2[_0x11b39b],_0x285602)));

}
}return _0x1bb251?_0x3866b2:_0x5d8636?_0x2d1003['call'](_0x3866b2):_0x16f528?_0x2d1003(_0x3866b2[0x0],_0x285602):_0x528e6a;

},_0x14af17=function(_0x52810b){
return 0x1===_0x52810b['nodeType']||0x9===_0x52810b['nodeType']||!+_0x52810b['nodeType'];

};
_0x19a130['uid']=0x1,_0x19a130['prototype']={
'cache':function(_0x4daa23){
var _0x5f5095=_0x4daa23[this['expando']];
return _0x5f5095||(_0x5f5095={

},_0x14af17(_0x4daa23)&&(_0x4daa23['nodeType']?_0x4daa23[this['expando']]=_0x5f5095:Object['defineProperty'](_0x4daa23,this['expando'],{
'value':_0x5f5095,'configurable':!0x0
}))),_0x5f5095;

},'set':function(_0x54edc5,_0x48abd5,_0x3487f4){
var _0x1a91de;
_0x54edc5=this['cache'](_0x54edc5);
if('string'==typeof _0x48abd5)_0x54edc5[_0x4b878f['camelCase'](_0x48abd5)]=_0x3487f4;
else{
for(_0x1a91de in _0x48abd5)_0x54edc5[_0x4b878f['camelCase'](_0x1a91de)]=_0x48abd5[_0x1a91de];

}return _0x54edc5;

},'get':function(_0xb84c23,_0x32f90f){
return void 0x0===_0x32f90f?this['cache'](_0xb84c23):_0xb84c23[this['expando']]&&_0xb84c23[this['expando']][_0x4b878f['camelCase'](_0x32f90f)];

},'access':function(_0x285575,_0x145453,_0x147891){
return void 0x0===_0x145453||_0x145453&&'string'==typeof _0x145453&&void 0x0===_0x147891?this['get'](_0x285575,_0x145453):(this['set'](_0x285575,_0x145453,_0x147891),void 0x0!==_0x147891?_0x147891:_0x145453);

},'remove':function(_0x18558d,_0x5c9e4c){
var _0x107f1c,_0x5b6e38=_0x18558d[this['expando']];
if(void 0x0!==_0x5b6e38){
if(void 0x0!==_0x5c9e4c){
Array['isArray'](_0x5c9e4c)?_0x5c9e4c=_0x5c9e4c['map'](_0x4b878f['camelCase']):(_0x5c9e4c=_0x4b878f['camelCase'](_0x5c9e4c),_0x5c9e4c=_0x5c9e4c in _0x5b6e38?[_0x5c9e4c]:_0x5c9e4c['match'](_0x129fbe)||[]);
for(_0x107f1c=_0x5c9e4c['length'];
_0x107f1c--;
)delete _0x5b6e38[_0x5c9e4c[_0x107f1c]];

}(void 0x0===_0x5c9e4c||_0x4b878f['isEmptyObject'](_0x5b6e38))&&(_0x18558d['nodeType']?_0x18558d[this['expando']]=void 0x0:delete _0x18558d[this['expando']]);

}
},'hasData':function(_0x4027bf){
return _0x4027bf=_0x4027bf[this['expando']],void 0x0!==_0x4027bf&&!_0x4b878f['isEmptyObject'](_0x4027bf);

}
};
var _0x27e6c7=new _0x19a130(),_0x7d510e=new _0x19a130(),_0x2177c8=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x4f1def=/[A-Z]/g;
_0x4b878f['extend']({
'hasData':function(_0x3054c4){
return _0x7d510e['hasData'](_0x3054c4)||_0x27e6c7['hasData'](_0x3054c4);

},'data':function(_0x317de5,_0x359632,_0x1b25b5){
return _0x7d510e['access'](_0x317de5,_0x359632,_0x1b25b5);

},'removeData':function(_0xc0701a,_0x2f9d33){
_0x7d510e['remove'](_0xc0701a,_0x2f9d33);

},'_data':function(_0x43ae78,_0x2ebcd0,_0x928b5){
return _0x27e6c7['access'](_0x43ae78,_0x2ebcd0,_0x928b5);

},'_removeData':function(_0x1753ed,_0xa90722){
_0x27e6c7['remove'](_0x1753ed,_0xa90722);

}
}),_0x4b878f['fn']['extend']({
'data':function(_0x402d47,_0x317e8a){
var _0x10e555,_0x2ea1d5,_0x229d36,_0x2ff4d4=this[0x0],_0x1bd2e6=_0x2ff4d4&&_0x2ff4d4['attributes'];
if(void 0x0===_0x402d47){
if(this['length']&&(_0x229d36=_0x7d510e['get'](_0x2ff4d4),0x1===_0x2ff4d4['nodeType']&&!_0x27e6c7['get'](_0x2ff4d4,'hasDataAttrs'))){
for(_0x10e555=_0x1bd2e6['length'];
_0x10e555--;
)_0x1bd2e6[_0x10e555]&&(_0x2ea1d5=_0x1bd2e6[_0x10e555]['name'],0x0===_0x2ea1d5['indexOf']('data-')&&(_0x2ea1d5=_0x4b878f['camelCase'](_0x2ea1d5['slice'](0x5)),_0x52a8c6(_0x2ff4d4,_0x2ea1d5,_0x229d36[_0x2ea1d5])));
_0x27e6c7['set'](_0x2ff4d4,'hasDataAttrs',!0x0);

}return _0x229d36;

}return'object'==typeof _0x402d47?this['each'](function(){
_0x7d510e['set'](this,_0x402d47);

}):_0x1b3fd1(this,function(_0xfea5a1){
var _0x4e8a74;
if(_0x2ff4d4&&void 0x0===_0xfea5a1){
if((_0x4e8a74=_0x7d510e['get'](_0x2ff4d4,_0x402d47),void 0x0!==_0x4e8a74)||(_0x4e8a74=_0x52a8c6(_0x2ff4d4,_0x402d47),void 0x0!==_0x4e8a74))return _0x4e8a74;

}else this['each'](function(){
_0x7d510e['set'](this,_0x402d47,_0xfea5a1);

});

},null,_0x317e8a,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x2267ed){
return this['each'](function(){
_0x7d510e['remove'](this,_0x2267ed);

});

}
}),_0x4b878f['extend']({
'queue':function(_0xf51456,_0x52a03e,_0x2a4fd4){
var _0x2cfe1a;
if(_0xf51456)return _0x52a03e=(_0x52a03e||'fx')+'queue',_0x2cfe1a=_0x27e6c7['get'](_0xf51456,_0x52a03e),_0x2a4fd4&&(!_0x2cfe1a||Array['isArray'](_0x2a4fd4)?_0x2cfe1a=_0x27e6c7['access'](_0xf51456,_0x52a03e,_0x4b878f['makeArray'](_0x2a4fd4)):_0x2cfe1a['push'](_0x2a4fd4)),_0x2cfe1a||[];

},'dequeue':function(_0x20f126,_0x3e3bef){
_0x3e3bef=_0x3e3bef||'fx';
var _0x9931f=_0x4b878f['queue'](_0x20f126,_0x3e3bef),_0x173a95=_0x9931f['length'],_0x219e6b=_0x9931f['shift'](),_0x268140=_0x4b878f['_queueHooks'](_0x20f126,_0x3e3bef),_0xa649b5=function(){
_0x4b878f['dequeue'](_0x20f126,_0x3e3bef);

};
'inprogress'===_0x219e6b&&(_0x219e6b=_0x9931f['shift'](),_0x173a95--),_0x219e6b&&('fx'===_0x3e3bef&&_0x9931f['unshift']('inprogress'),delete _0x268140['stop'],_0x219e6b['call'](_0x20f126,_0xa649b5,_0x268140)),!_0x173a95&&_0x268140&&_0x268140['empty']['fire']();

},'_queueHooks':function(_0xaee0d6,_0x297fd1){
var _0x2e1be8=_0x297fd1+'queueHooks';
return _0x27e6c7['get'](_0xaee0d6,_0x2e1be8)||_0x27e6c7['access'](_0xaee0d6,_0x2e1be8,{
'empty':_0x4b878f['Callbacks']('once\x20memory')['add'](function(){
_0x27e6c7['remove'](_0xaee0d6,[_0x297fd1+'queue',_0x2e1be8]);

})
});

}
}),_0x4b878f['fn']['extend']({
'queue':function(_0x2881a1,_0x758b15){
var _0x22115e=0x2;
return'string'!=typeof _0x2881a1&&(_0x758b15=_0x2881a1,_0x2881a1='fx',_0x22115e--),arguments['length']<_0x22115e?_0x4b878f['queue'](this[0x0],_0x2881a1):void 0x0===_0x758b15?this:this['each'](function(){
var _0x1347bf=_0x4b878f['queue'](this,_0x2881a1,_0x758b15);
_0x4b878f['_queueHooks'](this,_0x2881a1),'fx'===_0x2881a1&&'inprogress'!==_0x1347bf[0x0]&&_0x4b878f['dequeue'](this,_0x2881a1);

});

},'dequeue':function(_0x1c4e4d){
return this['each'](function(){
_0x4b878f['dequeue'](this,_0x1c4e4d);

});

},'clearQueue':function(_0x3149f4){
return this['queue'](_0x3149f4||'fx',[]);

},'promise':function(_0x226ef2,_0x37deb5){
var _0x29d03b,_0x14d8f5=0x1,_0x4f01dd=_0x4b878f['Deferred'](),_0x355b4e=this,_0x5f1bae=this['length'],_0x4403fd=function(){
--_0x14d8f5||_0x4f01dd['resolveWith'](_0x355b4e,[_0x355b4e]);

};
'string'!=typeof _0x226ef2&&(_0x37deb5=_0x226ef2,_0x226ef2=void 0x0);
for(_0x226ef2=_0x226ef2||'fx';
_0x5f1bae--;
)(_0x29d03b=_0x27e6c7['get'](_0x355b4e[_0x5f1bae],_0x226ef2+'queueHooks'))&&_0x29d03b['empty']&&(_0x14d8f5++,_0x29d03b['empty']['add'](_0x4403fd));
return _0x4403fd(),_0x4f01dd['promise'](_0x37deb5);

}
});
var _0x3157df=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x308f67=RegExp('^(?:([+-])=|)('+_0x3157df+')([a-z%]*)$','i'),_0x11046e=['Top','Right','Bottom','Left'],_0x50bc3e=function(_0x50e0bb,_0x375361){
return _0x50e0bb=_0x375361||_0x50e0bb,'none'===_0x50e0bb['style']['display']||''===_0x50e0bb['style']['display']&&_0x4b878f['contains'](_0x50e0bb['ownerDocument'],_0x50e0bb)&&'none'===_0x4b878f['css'](_0x50e0bb,'display');

},_0x6ecbd4=function(_0x7005f4,_0x5b8519,_0x3127aa,_0x1388f9){
var _0x566d22,_0x49c053={

};
for(_0x566d22 in _0x5b8519)_0x49c053[_0x566d22]=_0x7005f4['style'][_0x566d22],_0x7005f4['style'][_0x566d22]=_0x5b8519[_0x566d22];
_0x3127aa=_0x3127aa['apply'](_0x7005f4,_0x1388f9||[]);
for(_0x566d22 in _0x5b8519)_0x7005f4['style'][_0x566d22]=_0x49c053[_0x566d22];
return _0x3127aa;

},_0x25d4bd={

};
_0x4b878f['fn']['extend']({
'show':function(){
return _0x4ee696(this,!0x0);

},'hide':function(){
return _0x4ee696(this);

},'toggle':function(_0x1eac8f){
return'boolean'==typeof _0x1eac8f?_0x1eac8f?this['show']():this['hide']():this['each'](function(){
_0x50bc3e(this)?_0x4b878f(this)['show']():_0x4b878f(this)['hide']();

});

}
});
var _0x47e267=/^(?:checkbox|radio)$/i,_0x5ed093=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x3996ff=/^$|\/(?:java|ecma)script/i,_0x1a1f5c={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x1a1f5c['optgroup']=_0x1a1f5c['option'],_0x1a1f5c['tbody']=_0x1a1f5c['tfoot']=_0x1a1f5c['colgroup']=_0x1a1f5c['caption']=_0x1a1f5c['thead'],_0x1a1f5c['th']=_0x1a1f5c['td'];
var _0x3e48cd=/<|&#?\w+;
/,_0x4eecd0=_0x1f8041['createDocumentFragment']()['appendChild'](_0x1f8041['createElement']('div')),_0x4789ac=_0x1f8041['createElement']('input');
_0x4789ac['setAttribute']('type','radio'),_0x4789ac['setAttribute']('checked','checked'),_0x4789ac['setAttribute']('name','t'),_0x4eecd0['appendChild'](_0x4789ac),_0x5ad9e2['checkClone']=_0x4eecd0['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x4eecd0['innerHTML']='<textarea>x</textarea>',_0x5ad9e2['noCloneChecked']=!!_0x4eecd0['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x12987f=_0x1f8041['documentElement'],_0x4c5b4c=/^key/,_0x52e3e2=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x53e012=/^([^.]*)(?:\.(.+)|)/;
_0x4b878f['event']={
'global':{

},'add':function(_0x17b33c,_0x31fa7a,_0x2deb77,_0x6a97f8,_0x4703ae){
var _0x223ac2,_0x249d5f,_0x149b12,_0x19814f,_0x4e94ae,_0x10778e,_0x413f34,_0x93cdd4,_0x363fe1,_0x2b3f9d;
if(_0x4e94ae=_0x27e6c7['get'](_0x17b33c)){
_0x2deb77['handler']&&(_0x223ac2=_0x2deb77,_0x2deb77=_0x223ac2['handler'],_0x4703ae=_0x223ac2['selector']),_0x4703ae&&_0x4b878f['find']['matchesSelector'](_0x12987f,_0x4703ae),_0x2deb77['guid']||(_0x2deb77['guid']=_0x4b878f['guid']++),(_0x19814f=_0x4e94ae['events'])||(_0x19814f=_0x4e94ae['events']={

}),(_0x249d5f=_0x4e94ae['handle'])||(_0x249d5f=_0x4e94ae['handle']=function(_0x2d30aa){
return'undefined'!=typeof _0x4b878f&&_0x4b878f['event']['triggered']!==_0x2d30aa['type']?_0x4b878f['event']['dispatch']['apply'](_0x17b33c,arguments):void 0x0;

}),_0x31fa7a=(_0x31fa7a||'')['match'](_0x129fbe)||[''];
for(_0x4e94ae=_0x31fa7a['length'];
_0x4e94ae--;
)_0x149b12=_0x53e012['exec'](_0x31fa7a[_0x4e94ae])||[],_0x363fe1=_0x2b3f9d=_0x149b12[0x1],_0x149b12=(_0x149b12[0x2]||'')['split']('.')['sort'](),_0x363fe1&&(_0x413f34=_0x4b878f['event']['special'][_0x363fe1]||{

},_0x363fe1=(_0x4703ae?_0x413f34['delegateType']:_0x413f34['bindType'])||_0x363fe1,_0x413f34=_0x4b878f['event']['special'][_0x363fe1]||{

},_0x10778e=_0x4b878f['extend']({
'type':_0x363fe1,'origType':_0x2b3f9d,'data':_0x6a97f8,'handler':_0x2deb77,'guid':_0x2deb77['guid'],'selector':_0x4703ae,'needsContext':_0x4703ae&&_0x4b878f['expr']['match']['needsContext']['test'](_0x4703ae),'namespace':_0x149b12['join']('.')
},_0x223ac2),(_0x93cdd4=_0x19814f[_0x363fe1])||(_0x93cdd4=_0x19814f[_0x363fe1]=[],_0x93cdd4['delegateCount']=0x0,_0x413f34['setup']&&!0x1!==_0x413f34['setup']['call'](_0x17b33c,_0x6a97f8,_0x149b12,_0x249d5f)||_0x17b33c['addEventListener']&&_0x17b33c['addEventListener'](_0x363fe1,_0x249d5f)),_0x413f34['add']&&(_0x413f34['add']['call'](_0x17b33c,_0x10778e),_0x10778e['handler']['guid']||(_0x10778e['handler']['guid']=_0x2deb77['guid'])),_0x4703ae?_0x93cdd4['splice'](_0x93cdd4['delegateCount']++,0x0,_0x10778e):_0x93cdd4['push'](_0x10778e),_0x4b878f['event']['global'][_0x363fe1]=!0x0);

}
},'remove':function(_0x11a7b0,_0x43ce29,_0x2afaf4,_0x15607f,_0x278d70){
var _0x5b90c6,_0x878cfe,_0x5e35ba,_0x3a4ccf,_0x113d1f,_0x646830,_0x224033,_0x1a7ddf,_0x2a955f,_0x21c8a6,_0x53051f,_0x2f06f6=_0x27e6c7['hasData'](_0x11a7b0)&&_0x27e6c7['get'](_0x11a7b0);
if(_0x2f06f6&&(_0x3a4ccf=_0x2f06f6['events'])){
_0x43ce29=(_0x43ce29||'')['match'](_0x129fbe)||[''];
for(_0x113d1f=_0x43ce29['length'];
_0x113d1f--;
)if(_0x5e35ba=_0x53e012['exec'](_0x43ce29[_0x113d1f])||[],_0x2a955f=_0x53051f=_0x5e35ba[0x1],_0x21c8a6=(_0x5e35ba[0x2]||'')['split']('.')['sort'](),_0x2a955f){
_0x224033=_0x4b878f['event']['special'][_0x2a955f]||{

},_0x2a955f=(_0x15607f?_0x224033['delegateType']:_0x224033['bindType'])||_0x2a955f,_0x1a7ddf=_0x3a4ccf[_0x2a955f]||[],_0x5e35ba=_0x5e35ba[0x2]&&RegExp('(^|\x5c.)'+_0x21c8a6['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x878cfe=_0x5b90c6=_0x1a7ddf['length'];
_0x5b90c6--;
)_0x646830=_0x1a7ddf[_0x5b90c6],!_0x278d70&&_0x53051f!==_0x646830['origType']||_0x2afaf4&&_0x2afaf4['guid']!==_0x646830['guid']||_0x5e35ba&&!_0x5e35ba['test'](_0x646830['namespace'])||_0x15607f&&_0x15607f!==_0x646830['selector']&&('**'!==_0x15607f||!_0x646830['selector'])||(_0x1a7ddf['splice'](_0x5b90c6,0x1),_0x646830['selector']&&_0x1a7ddf['delegateCount']--,_0x224033['remove']&&_0x224033['remove']['call'](_0x11a7b0,_0x646830));
_0x878cfe&&!_0x1a7ddf['length']&&(_0x224033['teardown']&&!0x1!==_0x224033['teardown']['call'](_0x11a7b0,_0x21c8a6,_0x2f06f6['handle'])||_0x4b878f['removeEvent'](_0x11a7b0,_0x2a955f,_0x2f06f6['handle']),delete _0x3a4ccf[_0x2a955f]);

}else{
for(_0x2a955f in _0x3a4ccf)_0x4b878f['event']['remove'](_0x11a7b0,_0x2a955f+_0x43ce29[_0x113d1f],_0x2afaf4,_0x15607f,!0x0);

}_0x4b878f['isEmptyObject'](_0x3a4ccf)&&_0x27e6c7['remove'](_0x11a7b0,'handle\x20events');

}
},'dispatch':function(_0x1af5df){
var _0x43b124=_0x4b878f['event']['fix'](_0x1af5df),_0x25b78e,_0x1768ef,_0x1f7d3f,_0x2c2259,_0x21cb62,_0x2f7602,_0x3157c2=Array(arguments['length']);
_0x1768ef=(_0x27e6c7['get'](this,'events')||{

})[_0x43b124['type']]||[];
var _0x403afd=_0x4b878f['event']['special'][_0x43b124['type']]||{

};
_0x3157c2[0x0]=_0x43b124;
for(_0x25b78e=0x1;
_0x25b78e<arguments['length'];
_0x25b78e++)_0x3157c2[_0x25b78e]=arguments[_0x25b78e];
if(_0x43b124['delegateTarget']=this,!_0x403afd['preDispatch']||!0x1!==_0x403afd['preDispatch']['call'](this,_0x43b124)){
_0x2f7602=_0x4b878f['event']['handlers']['call'](this,_0x43b124,_0x1768ef);
for(_0x25b78e=0x0;
(_0x2c2259=_0x2f7602[_0x25b78e++])&&!_0x43b124['isPropagationStopped']();
){
_0x43b124['currentTarget']=_0x2c2259['elem'];
for(_0x1768ef=0x0;
(_0x21cb62=_0x2c2259['handlers'][_0x1768ef++])&&!_0x43b124['isImmediatePropagationStopped']();
)_0x43b124['rnamespace']&&!_0x43b124['rnamespace']['test'](_0x21cb62['namespace'])||(_0x43b124['handleObj']=_0x21cb62,_0x43b124['data']=_0x21cb62['data'],_0x1f7d3f=((_0x4b878f['event']['special'][_0x21cb62['origType']]||{

})['handle']||_0x21cb62['handler'])['apply'](_0x2c2259['elem'],_0x3157c2),void 0x0!==_0x1f7d3f&&!0x1===(_0x43b124['result']=_0x1f7d3f)&&(_0x43b124['preventDefault'](),_0x43b124['stopPropagation']()));

}return _0x403afd['postDispatch']&&_0x403afd['postDispatch']['call'](this,_0x43b124),_0x43b124['result'];

}
},'handlers':function(_0x2f74c2,_0x23edeb){
var _0x51ffd4,_0xd879fe,_0x346b7a,_0x93d9f0,_0x1b14c5,_0x1745d1=[],_0x37b36b=_0x23edeb['delegateCount'],_0x5b92f6=_0x2f74c2['target'];
if(_0x37b36b&&_0x5b92f6['nodeType']&&!('click'===_0x2f74c2['type']&&0x1<=_0x2f74c2['button'])){
for(;
_0x5b92f6!==this;
_0x5b92f6=_0x5b92f6['parentNode']||this)if(0x1===_0x5b92f6['nodeType']&&('click'!==_0x2f74c2['type']||!0x0!==_0x5b92f6['disabled'])){
_0x93d9f0=[],_0x1b14c5={

};
for(_0x51ffd4=0x0;
_0x51ffd4<_0x37b36b;
_0x51ffd4++)_0xd879fe=_0x23edeb[_0x51ffd4],_0x346b7a=_0xd879fe['selector']+'\x20',void 0x0===_0x1b14c5[_0x346b7a]&&(_0x1b14c5[_0x346b7a]=_0xd879fe['needsContext']?-0x1<_0x4b878f(_0x346b7a,this)['index'](_0x5b92f6):_0x4b878f['find'](_0x346b7a,this,null,[_0x5b92f6])['length']),_0x1b14c5[_0x346b7a]&&_0x93d9f0['push'](_0xd879fe);
_0x93d9f0['length']&&_0x1745d1['push']({
'elem':_0x5b92f6,'handlers':_0x93d9f0
});

}
}return _0x5b92f6=this,_0x37b36b<_0x23edeb['length']&&_0x1745d1['push']({
'elem':_0x5b92f6,'handlers':_0x23edeb['slice'](_0x37b36b)
}),_0x1745d1;

},'addProp':function(_0x1271c4,_0x2e2e84){
Object['defineProperty'](_0x4b878f['Event']['prototype'],_0x1271c4,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x4b878f['isFunction'](_0x2e2e84)?function(){
if(this['originalEvent'])return _0x2e2e84(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x1271c4];

},'set':function(_0x19873f){
Object['defineProperty'](this,_0x1271c4,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x19873f
});

}
});

},'fix':function(_0x148152){
return _0x148152[_0x4b878f['expando']]?_0x148152:new _0x4b878f['Event'](_0x148152);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x2cbada()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x2cbada()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x10e8f5(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x56de5a){
return _0x10e8f5(_0x56de5a['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x290c8c){
void 0x0!==_0x290c8c['result']&&_0x290c8c['originalEvent']&&(_0x290c8c['originalEvent']['returnValue']=_0x290c8c['result']);

}
}
}
},_0x4b878f['removeEvent']=function(_0x3500cb,_0x581005,_0x3da522){
_0x3500cb['removeEventListener']&&_0x3500cb['removeEventListener'](_0x581005,_0x3da522);

},_0x4b878f['Event']=function(_0x167feb,_0x2a34e2){
return this instanceof _0x4b878f['Event']?(_0x167feb&&_0x167feb['type']?(this['originalEvent']=_0x167feb,this['type']=_0x167feb['type'],this['isDefaultPrevented']=_0x167feb['defaultPrevented']||void 0x0===_0x167feb['defaultPrevented']&&!0x1===_0x167feb['returnValue']?_0xe4f902:_0xd83fd3,this['target']=_0x167feb['target']&&0x3===_0x167feb['target']['nodeType']?_0x167feb['target']['parentNode']:_0x167feb['target'],this['currentTarget']=_0x167feb['currentTarget'],this['relatedTarget']=_0x167feb['relatedTarget']):this['type']=_0x167feb,_0x2a34e2&&_0x4b878f['extend'](this,_0x2a34e2),this['timeStamp']=_0x167feb&&_0x167feb['timeStamp']||_0x4b878f['now'](),void(this[_0x4b878f['expando']]=!0x0)):new _0x4b878f['Event'](_0x167feb,_0x2a34e2);

},_0x4b878f['Event']['prototype']={
'constructor':_0x4b878f['Event'],'isDefaultPrevented':_0xd83fd3,'isPropagationStopped':_0xd83fd3,'isImmediatePropagationStopped':_0xd83fd3,'isSimulated':!0x1,'preventDefault':function(){
var _0x199618=this['originalEvent'];
this['isDefaultPrevented']=_0xe4f902,_0x199618&&!this['isSimulated']&&_0x199618['preventDefault']();

},'stopPropagation':function(){
var _0x411f9e=this['originalEvent'];
this['isPropagationStopped']=_0xe4f902,_0x411f9e&&!this['isSimulated']&&_0x411f9e['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x3efe1b=this['originalEvent'];
this['isImmediatePropagationStopped']=_0xe4f902,_0x3efe1b&&!this['isSimulated']&&_0x3efe1b['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x4b878f['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x305a1e){
var _0x5f30d5=_0x305a1e['button'];
return null==_0x305a1e['which']&&_0x4c5b4c['test'](_0x305a1e['type'])?null!=_0x305a1e['charCode']?_0x305a1e['charCode']:_0x305a1e['keyCode']:!_0x305a1e['which']&&void 0x0!==_0x5f30d5&&_0x52e3e2['test'](_0x305a1e['type'])?0x1&_0x5f30d5?0x1:0x2&_0x5f30d5?0x3:0x4&_0x5f30d5?0x2:0x0:_0x305a1e['which'];

}
},_0x4b878f['event']['addProp']),_0x4b878f['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x3a8dfd,_0x316ead){
_0x4b878f['event']['special'][_0x3a8dfd]={
'delegateType':_0x316ead,'bindType':_0x316ead,'handle':function(_0x271ebf){
var _0x11de6d,_0x577a7b=_0x271ebf['relatedTarget'],_0x2e8a64=_0x271ebf['handleObj'];
return _0x577a7b&&(_0x577a7b===this||_0x4b878f['contains'](this,_0x577a7b))||(_0x271ebf['type']=_0x2e8a64['origType'],_0x11de6d=_0x2e8a64['handler']['apply'](this,arguments),_0x271ebf['type']=_0x316ead),_0x11de6d;

}
};

}),_0x4b878f['fn']['extend']({
'on':function(_0x38ed72,_0x1f1b1e,_0x29cf91,_0x506ed8){
return _0x425f2(this,_0x38ed72,_0x1f1b1e,_0x29cf91,_0x506ed8);

},'one':function(_0x558fa0,_0x42f4bb,_0x11d02d,_0x4ea82f){
return _0x425f2(this,_0x558fa0,_0x42f4bb,_0x11d02d,_0x4ea82f,0x1);

},'off':function(_0x326a75,_0x4bb7e5,_0x2e52a6){
var _0x357481,_0x27e28b;
if(_0x326a75&&_0x326a75['preventDefault']&&_0x326a75['handleObj'])return _0x357481=_0x326a75['handleObj'],_0x4b878f(_0x326a75['delegateTarget'])['off'](_0x357481['namespace']?_0x357481['origType']+'.'+_0x357481['namespace']:_0x357481['origType'],_0x357481['selector'],_0x357481['handler']),this;
if('object'==typeof _0x326a75){
for(_0x27e28b in _0x326a75)this['off'](_0x27e28b,_0x4bb7e5,_0x326a75[_0x27e28b]);
return this;

}return!0x1!==_0x4bb7e5&&'function'!=typeof _0x4bb7e5||(_0x2e52a6=_0x4bb7e5,_0x4bb7e5=void 0x0),!0x1===_0x2e52a6&&(_0x2e52a6=_0xd83fd3),this['each'](function(){
_0x4b878f['event']['remove'](this,_0x326a75,_0x2e52a6,_0x4bb7e5);

});

}
});
var _0x2c748b=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x2cdb52=/<script|<style|<link/i,_0x185345=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x534725=/^true\/(.*)/,_0x28917b=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x4b878f['extend']({
'htmlPrefilter':function(_0x4a13a5){
return _0x4a13a5['replace'](_0x2c748b,'<$1></$2>');

},'clone':function(_0x4918bd,_0x453e46,_0x5020aa){
var _0x25f7e5,_0x8c67d5,_0x30bf94,_0x23be7f,_0x182cd6=_0x4918bd['cloneNode'](!0x0),_0x42f57e=_0x4b878f['contains'](_0x4918bd['ownerDocument'],_0x4918bd);
if(!_0x5ad9e2['noCloneChecked']&&!(0x1!==_0x4918bd['nodeType']&&0xb!==_0x4918bd['nodeType']||_0x4b878f['isXMLDoc'](_0x4918bd))){
_0x23be7f=_0x1cdf60(_0x182cd6),_0x30bf94=_0x1cdf60(_0x4918bd),_0x25f7e5=0x0;
for(_0x8c67d5=_0x30bf94['length'];
_0x25f7e5<_0x8c67d5;
_0x25f7e5++){
var _0x53dfa0=_0x30bf94[_0x25f7e5],_0xca51ad=_0x23be7f[_0x25f7e5],_0x4dca82=_0xca51ad['nodeName']['toLowerCase']();
'input'===_0x4dca82&&_0x47e267['test'](_0x53dfa0['type'])?_0xca51ad['checked']=_0x53dfa0['checked']:'input'!==_0x4dca82&&'textarea'!==_0x4dca82||(_0xca51ad['defaultValue']=_0x53dfa0['defaultValue']);

}
}if(_0x453e46){
if(_0x5020aa){
_0x30bf94=_0x30bf94||_0x1cdf60(_0x4918bd),_0x23be7f=_0x23be7f||_0x1cdf60(_0x182cd6),_0x25f7e5=0x0;
for(_0x8c67d5=_0x30bf94['length'];
_0x25f7e5<_0x8c67d5;
_0x25f7e5++)_0x233a64(_0x30bf94[_0x25f7e5],_0x23be7f[_0x25f7e5]);

}else _0x233a64(_0x4918bd,_0x182cd6);

}return _0x23be7f=_0x1cdf60(_0x182cd6,'script'),0x0<_0x23be7f['length']&&_0x5cd0ad(_0x23be7f,!_0x42f57e&&_0x1cdf60(_0x4918bd,'script')),_0x182cd6;

},'cleanData':function(_0x3263d8){
for(var _0x54816d,_0xad5525,_0x46704f,_0x483fbe=_0x4b878f['event']['special'],_0x2cad01=0x0;
void 0x0!==(_0xad5525=_0x3263d8[_0x2cad01]);
_0x2cad01++)if(_0x14af17(_0xad5525)){
if(_0x54816d=_0xad5525[_0x27e6c7['expando']]){
if(_0x54816d['events']){
for(_0x46704f in _0x54816d['events'])_0x483fbe[_0x46704f]?_0x4b878f['event']['remove'](_0xad5525,_0x46704f):_0x4b878f['removeEvent'](_0xad5525,_0x46704f,_0x54816d['handle']);

}_0xad5525[_0x27e6c7['expando']]=void 0x0;

}_0xad5525[_0x7d510e['expando']]&&(_0xad5525[_0x7d510e['expando']]=void 0x0);

}
}
}),_0x4b878f['fn']['extend']({
'detach':function(_0x5acc77){
return _0x311b41(this,_0x5acc77,!0x0);

},'remove':function(_0x209e0a){
return _0x311b41(this,_0x209e0a);

},'text':function(_0x1055cd){
return _0x1b3fd1(this,function(_0x2ef0bc){
return void 0x0===_0x2ef0bc?_0x4b878f['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x2ef0bc);

});

},null,_0x1055cd,arguments['length']);

},'append':function(){
return _0x501d74(this,arguments,function(_0x1d4346){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x1b301f(this,_0x1d4346)['appendChild'](_0x1d4346);

});

},'prepend':function(){
return _0x501d74(this,arguments,function(_0x2cd11c){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x570c6a=_0x1b301f(this,_0x2cd11c);
_0x570c6a['insertBefore'](_0x2cd11c,_0x570c6a['firstChild']);

}
});

},'before':function(){
return _0x501d74(this,arguments,function(_0x3038de){
this['parentNode']&&this['parentNode']['insertBefore'](_0x3038de,this);

});

},'after':function(){
return _0x501d74(this,arguments,function(_0x2bbee6){
this['parentNode']&&this['parentNode']['insertBefore'](_0x2bbee6,this['nextSibling']);

});

},'empty':function(){
for(var _0x22bc5b,_0x3a7345=0x0;
null!=(_0x22bc5b=this[_0x3a7345]);
_0x3a7345++)0x1===_0x22bc5b['nodeType']&&(_0x4b878f['cleanData'](_0x1cdf60(_0x22bc5b,!0x1)),_0x22bc5b['textContent']='');
return this;

},'clone':function(_0x3776ef,_0xc118d1){
return _0x3776ef=null!=_0x3776ef&&_0x3776ef,_0xc118d1=null==_0xc118d1?_0x3776ef:_0xc118d1,this['map'](function(){
return _0x4b878f['clone'](this,_0x3776ef,_0xc118d1);

});

},'html':function(_0x192865){
return _0x1b3fd1(this,function(_0x41ac4b){
var _0x1a6fe3=this[0x0]||{

},_0x4c696e=0x0,_0x4d4831=this['length'];
if(void 0x0===_0x41ac4b&&0x1===_0x1a6fe3['nodeType'])return _0x1a6fe3['innerHTML'];
if('string'==typeof _0x41ac4b&&!_0x2cdb52['test'](_0x41ac4b)&&!_0x1a1f5c[(_0x5ed093['exec'](_0x41ac4b)||['',''])[0x1]['toLowerCase']()]){
_0x41ac4b=_0x4b878f['htmlPrefilter'](_0x41ac4b);
try{
for(;
_0x4c696e<_0x4d4831;
_0x4c696e++)_0x1a6fe3=this[_0x4c696e]||{

},0x1===_0x1a6fe3['nodeType']&&(_0x4b878f['cleanData'](_0x1cdf60(_0x1a6fe3,!0x1)),_0x1a6fe3['innerHTML']=_0x41ac4b);
_0x1a6fe3=0x0;

}catch(_0x8fe194){

}
}_0x1a6fe3&&this['empty']()['append'](_0x41ac4b);

},null,_0x192865,arguments['length']);

},'replaceWith':function(){
var _0x52257d=[];
return _0x501d74(this,arguments,function(_0x3f05ab){
var _0xa73e2e=this['parentNode'];
0x0>_0x4b878f['inArray'](this,_0x52257d)&&(_0x4b878f['cleanData'](_0x1cdf60(this)),_0xa73e2e&&_0xa73e2e['replaceChild'](_0x3f05ab,this));

},_0x52257d);

}
}),_0x4b878f['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x451755,_0x44bc35){
_0x4b878f['fn'][_0x451755]=function(_0x264a23){
for(var _0x363539=[],_0x582539=_0x4b878f(_0x264a23),_0x5c6130=_0x582539['length']-0x1,_0x152eb8=0x0;
_0x152eb8<=_0x5c6130;
_0x152eb8++)_0x264a23=_0x152eb8===_0x5c6130?this:this['clone'](!0x0),_0x4b878f(_0x582539[_0x152eb8])[_0x44bc35](_0x264a23),_0x3308d2['apply'](_0x363539,_0x264a23['get']());
return this['pushStack'](_0x363539);

};

});
var _0xc4cfb=/^margin/,_0x427b1a=RegExp('^('+_0x3157df+')(?!px)[a-z%]+$','i'),_0x53e34a=function(_0x3b94f0){
var _0x13581b=_0x3b94f0['ownerDocument']['defaultView'];
return _0x13581b&&_0x13581b['opener']||(_0x13581b=_0x27690e),_0x13581b['getComputedStyle'](_0x3b94f0);

},_0x11e63c=function(){
if(_0x4b242c){
_0x4b242c['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x4b242c['innerHTML']='',_0x12987f['appendChild'](_0x20bfba);
var _0x32353a=_0x27690e['getComputedStyle'](_0x4b242c);
_0x7ce6ff='1%'!==_0x32353a['top'],_0x38b7bf='2px'===_0x32353a['marginLeft'],_0x6dfbbf='4px'===_0x32353a['width'],_0x4b242c['style']['marginRight']='50%',_0x4e970b='4px'===_0x32353a['marginRight'],_0x12987f['removeChild'](_0x20bfba),_0x4b242c=null;

}
},_0x7ce6ff,_0x6dfbbf,_0x4e970b,_0x38b7bf,_0x20bfba=_0x1f8041['createElement']('div'),_0x4b242c=_0x1f8041['createElement']('div');
_0x4b242c['style']&&(_0x4b242c['style']['backgroundClip']='content-box',_0x4b242c['cloneNode'](!0x0)['style']['backgroundClip']='',_0x5ad9e2['clearCloneStyle']='content-box'===_0x4b242c['style']['backgroundClip'],_0x20bfba['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x20bfba['appendChild'](_0x4b242c),_0x4b878f['extend'](_0x5ad9e2,{
'pixelPosition':function(){
return _0x11e63c(),_0x7ce6ff;

},'boxSizingReliable':function(){
return _0x11e63c(),_0x6dfbbf;

},'pixelMarginRight':function(){
return _0x11e63c(),_0x4e970b;

},'reliableMarginLeft':function(){
return _0x11e63c(),_0x38b7bf;

}
})),!0x0;
var _0x3701cd=/^(none|table(?!-c[ea]).+)/,_0x418b91=/^--/,_0x2b033d={
'position':'absolute','visibility':'hidden','display':'block'
},_0x3847fa={
'letterSpacing':'0','fontWeight':'400'
},_0x2785c1=['Webkit','Moz','ms'],_0x55d210=_0x1f8041['createElement']('div')['style'];
_0x4b878f['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x121838,_0x569532){
if(_0x569532){
var _0x5a7e66=_0x4e523f(_0x121838,'opacity');
return''===_0x5a7e66?'1':_0x5a7e66;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x1e6ce7,_0x495899,_0x51c061,_0x465038){
if(_0x1e6ce7&&0x3!==_0x1e6ce7['nodeType']&&0x8!==_0x1e6ce7['nodeType']&&_0x1e6ce7['style']){
var _0x4472d9,_0x3b74c9,_0xe14c19,_0x39af8c=_0x4b878f['camelCase'](_0x495899),_0x55456e=_0x418b91['test'](_0x495899),_0x4e999e=_0x1e6ce7['style'];
return _0x55456e||(_0x495899=_0x11f5d1(_0x39af8c)),_0xe14c19=_0x4b878f['cssHooks'][_0x495899]||_0x4b878f['cssHooks'][_0x39af8c],void 0x0===_0x51c061?_0xe14c19&&'get'in _0xe14c19&&void 0x0!==(_0x4472d9=_0xe14c19['get'](_0x1e6ce7,!0x1,_0x465038))?_0x4472d9:_0x4e999e[_0x495899]:(_0x3b74c9=typeof _0x51c061,'string'===_0x3b74c9&&(_0x4472d9=_0x308f67['exec'](_0x51c061))&&_0x4472d9[0x1]&&(_0x51c061=_0x546b5d(_0x1e6ce7,_0x495899,_0x4472d9),_0x3b74c9='number'),null!=_0x51c061&&_0x51c061===_0x51c061&&('number'===_0x3b74c9&&(_0x51c061+=_0x4472d9&&_0x4472d9[0x3]||(_0x4b878f['cssNumber'][_0x39af8c]?'':'px')),_0x5ad9e2['clearCloneStyle']||''!==_0x51c061||0x0!==_0x495899['indexOf']('background')||(_0x4e999e[_0x495899]='inherit'),_0xe14c19&&'set'in _0xe14c19&&void 0x0===(_0x51c061=_0xe14c19['set'](_0x1e6ce7,_0x51c061,_0x465038))||(_0x55456e?_0x4e999e['setProperty'](_0x495899,_0x51c061):_0x4e999e[_0x495899]=_0x51c061)),void 0x0);

}
},'css':function(_0x4a105b,_0x20ca73,_0x191ec8,_0x534432){
var _0x1ea746,_0x4e52f8,_0x938234,_0x4d86c1=_0x4b878f['camelCase'](_0x20ca73);
return _0x418b91['test'](_0x20ca73)||(_0x20ca73=_0x11f5d1(_0x4d86c1)),_0x938234=_0x4b878f['cssHooks'][_0x20ca73]||_0x4b878f['cssHooks'][_0x4d86c1],_0x938234&&'get'in _0x938234&&(_0x1ea746=_0x938234['get'](_0x4a105b,!0x0,_0x191ec8)),void 0x0===_0x1ea746&&(_0x1ea746=_0x4e523f(_0x4a105b,_0x20ca73,_0x534432)),'normal'===_0x1ea746&&_0x20ca73 in _0x3847fa&&(_0x1ea746=_0x3847fa[_0x20ca73]),''===_0x191ec8||_0x191ec8?(_0x4e52f8=parseFloat(_0x1ea746),!0x0===_0x191ec8||isFinite(_0x4e52f8)?_0x4e52f8||0x0:_0x1ea746):_0x1ea746;

}
}),_0x4b878f['each'](['height','width'],function(_0x784d2d,_0x327d4c){
_0x4b878f['cssHooks'][_0x327d4c]={
'get':function(_0x229ff6,_0x51f2c1,_0x56c37e){
if(_0x51f2c1)return!_0x3701cd['test'](_0x4b878f['css'](_0x229ff6,'display'))||_0x229ff6['getClientRects']()['length']&&_0x229ff6['getBoundingClientRect']()['width']?_0x53dedc(_0x229ff6,_0x327d4c,_0x56c37e):_0x6ecbd4(_0x229ff6,_0x2b033d,function(){
return _0x53dedc(_0x229ff6,_0x327d4c,_0x56c37e);

});

},'set':function(_0x27b42b,_0x3dadb5,_0x464028){
var _0x20f6db,_0x5227da=_0x464028&&_0x53e34a(_0x27b42b);
return _0x464028=_0x464028&&_0x1df832(_0x27b42b,_0x327d4c,_0x464028,'border-box'===_0x4b878f['css'](_0x27b42b,'boxSizing',!0x1,_0x5227da),_0x5227da),(_0x464028&&(_0x20f6db=_0x308f67['exec'](_0x3dadb5))&&'px'!==(_0x20f6db[0x3]||'px')&&(_0x27b42b['style'][_0x327d4c]=_0x3dadb5,_0x3dadb5=_0x4b878f['css'](_0x27b42b,_0x327d4c)),_0x74eb38(_0x27b42b,_0x3dadb5,_0x464028));

}
};

}),_0x4b878f['cssHooks']['marginLeft']=_0x4413bd(_0x5ad9e2['reliableMarginLeft'],function(_0x5e82dc,_0x3a396d){
if(_0x3a396d)return(parseFloat(_0x4e523f(_0x5e82dc,'marginLeft'))||_0x5e82dc['getBoundingClientRect']()['left']-_0x6ecbd4(_0x5e82dc,{
'marginLeft':0x0
},function(){
return _0x5e82dc['getBoundingClientRect']()['left'];

}))+'px';

}),_0x4b878f['each']({
'margin':'','padding':'','border':'Width'
},function(_0x31def0,_0x49d79c){
_0x4b878f['cssHooks'][_0x31def0+_0x49d79c]={
'expand':function(_0x1a1168){
var _0x592543=0x0,_0x344992={

};
for(_0x1a1168='string'==typeof _0x1a1168?_0x1a1168['split']('\x20'):[_0x1a1168];
0x4>_0x592543;
_0x592543++)_0x344992[_0x31def0+_0x11046e[_0x592543]+_0x49d79c]=_0x1a1168[_0x592543]||_0x1a1168[_0x592543-0x2]||_0x1a1168[0x0];
return _0x344992;

}
},_0xc4cfb['test'](_0x31def0)||(_0x4b878f['cssHooks'][_0x31def0+_0x49d79c]['set']=_0x74eb38);

}),_0x4b878f['fn']['extend']({
'css':function(_0x57171d,_0x1639c6){
return _0x1b3fd1(this,function(_0x35411d,_0x569ee3,_0xa1bb31){
var _0x429a3d,_0x591e4b={

},_0x267458=0x0;
if(Array['isArray'](_0x569ee3)){
_0xa1bb31=_0x53e34a(_0x35411d);
for(_0x429a3d=_0x569ee3['length'];
_0x267458<_0x429a3d;
_0x267458++)_0x591e4b[_0x569ee3[_0x267458]]=_0x4b878f['css'](_0x35411d,_0x569ee3[_0x267458],!0x1,_0xa1bb31);
return _0x591e4b;

}return void 0x0!==_0xa1bb31?_0x4b878f['style'](_0x35411d,_0x569ee3,_0xa1bb31):_0x4b878f['css'](_0x35411d,_0x569ee3);

},_0x57171d,_0x1639c6,0x1<arguments['length']);

}
}),_0x4b878f['Tween']=_0x3d69d7,_0x3d69d7['prototype']={
'constructor':_0x3d69d7,'init':function(_0x2f81cd,_0x2b0057,_0x3145a1,_0x385b11,_0x3f1419,_0x1c9292){
this['elem']=_0x2f81cd,this['prop']=_0x3145a1,this['easing']=_0x3f1419||_0x4b878f['easing']['_default'],this['options']=_0x2b0057,this['start']=this['now']=this['cur'](),this['end']=_0x385b11,this['unit']=_0x1c9292||(_0x4b878f['cssNumber'][_0x3145a1]?'':'px');

},'cur':function(){
var _0x50e371=_0x3d69d7['propHooks'][this['prop']];
return _0x50e371&&_0x50e371['get']?_0x50e371['get'](this):_0x3d69d7['propHooks']['_default']['get'](this);

},'run':function(_0x596457){
var _0x481a58,_0x4c10dc=_0x3d69d7['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x481a58=_0x4b878f['easing'][this['easing']](_0x596457,this['options']['duration']*_0x596457,0x0,0x1,this['options']['duration']):this['pos']=_0x481a58=_0x596457,this['now']=(this['end']-this['start'])*_0x481a58+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x4c10dc&&_0x4c10dc['set']?_0x4c10dc['set'](this):_0x3d69d7['propHooks']['_default']['set'](this),this;

}
},_0x3d69d7['prototype']['init']['prototype']=_0x3d69d7['prototype'],_0x3d69d7['propHooks']={
'_default':{
'get':function(_0x8c77db){
var _0x305423;
return 0x1!==_0x8c77db['elem']['nodeType']||null!=_0x8c77db['elem'][_0x8c77db['prop']]&&null==_0x8c77db['elem']['style'][_0x8c77db['prop']]?_0x8c77db['elem'][_0x8c77db['prop']]:(_0x305423=_0x4b878f['css'](_0x8c77db['elem'],_0x8c77db['prop'],''),_0x305423&&'auto'!==_0x305423?_0x305423:0x0);

},'set':function(_0x3828a1){
_0x4b878f['fx']['step'][_0x3828a1['prop']]?_0x4b878f['fx']['step'][_0x3828a1['prop']](_0x3828a1):0x1!==_0x3828a1['elem']['nodeType']||null==_0x3828a1['elem']['style'][_0x4b878f['cssProps'][_0x3828a1['prop']]]&&!_0x4b878f['cssHooks'][_0x3828a1['prop']]?_0x3828a1['elem'][_0x3828a1['prop']]=_0x3828a1['now']:_0x4b878f['style'](_0x3828a1['elem'],_0x3828a1['prop'],_0x3828a1['now']+_0x3828a1['unit']);

}
}
},_0x3d69d7['propHooks']['scrollTop']=_0x3d69d7['propHooks']['scrollLeft']={
'set':function(_0x128e5f){
_0x128e5f['elem']['nodeType']&&_0x128e5f['elem']['parentNode']&&(_0x128e5f['elem'][_0x128e5f['prop']]=_0x128e5f['now']);

}
},_0x4b878f['easing']={
'linear':function(_0x30f9db){
return _0x30f9db;

},'swing':function(_0x4451b5){
return 0.5-Math['cos'](_0x4451b5*Math['PI'])/0x2;

},'_default':'swing'
},_0x4b878f['fx']=_0x3d69d7['prototype']['init'],_0x4b878f['fx']['step']={

};
var _0x156f21,_0x14e36f,_0x4124ed=/^(?:toggle|show|hide)$/,_0x25f169=/queueHooks$/;
_0x4b878f['Animation']=_0x4b878f['extend'](_0x1d5ee6,{
'tweeners':{
'*':[function(_0x2450cd,_0x58ac1a){
var _0x33130e=this['createTween'](_0x2450cd,_0x58ac1a);
return _0x546b5d(_0x33130e['elem'],_0x2450cd,_0x308f67['exec'](_0x58ac1a),_0x33130e),_0x33130e;

}]
},'tweener':function(_0x4119a7,_0x31a26f){
_0x4b878f['isFunction'](_0x4119a7)?(_0x31a26f=_0x4119a7,_0x4119a7=['*']):_0x4119a7=_0x4119a7['match'](_0x129fbe);
for(var _0x297f91,_0x772406=0x0,_0x731849=_0x4119a7['length'];
_0x772406<_0x731849;
_0x772406++)_0x297f91=_0x4119a7[_0x772406],_0x1d5ee6['tweeners'][_0x297f91]=_0x1d5ee6['tweeners'][_0x297f91]||[],_0x1d5ee6['tweeners'][_0x297f91]['unshift'](_0x31a26f);

},'prefilters':[function(_0x192455,_0x252ccc,_0x5caaa6){
var _0xf95b91,_0x3d6552,_0x17c3e7,_0x20455d,_0x4c9c21,_0x4d6375,_0x1b6573,_0x4043cd,_0x55981d='width'in _0x252ccc||'height'in _0x252ccc,_0x555988=this,_0x128a97={

},_0x2154f8=_0x192455['style'],_0x3811ef=_0x192455['nodeType']&&_0x50bc3e(_0x192455),_0x5c418e=_0x27e6c7['get'](_0x192455,'fxshow');
_0x5caaa6['queue']||(_0x20455d=_0x4b878f['_queueHooks'](_0x192455,'fx'),null==_0x20455d['unqueued']&&(_0x20455d['unqueued']=0x0,_0x4c9c21=_0x20455d['empty']['fire'],_0x20455d['empty']['fire']=function(){
_0x20455d['unqueued']||_0x4c9c21();

}),_0x20455d['unqueued']++,_0x555988['always'](function(){
_0x555988['always'](function(){
_0x20455d['unqueued']--,_0x4b878f['queue'](_0x192455,'fx')['length']||_0x20455d['empty']['fire']();

});

}));
for(_0xf95b91 in _0x252ccc)if(_0x3d6552=_0x252ccc[_0xf95b91],_0x4124ed['test'](_0x3d6552)){
if(delete _0x252ccc[_0xf95b91],_0x17c3e7=_0x17c3e7||'toggle'===_0x3d6552,_0x3d6552===(_0x3811ef?'hide':'show')){
if('show'!==_0x3d6552||!_0x5c418e||void 0x0===_0x5c418e[_0xf95b91])continue;
_0x3811ef=!0x0;

}_0x128a97[_0xf95b91]=_0x5c418e&&_0x5c418e[_0xf95b91]||_0x4b878f['style'](_0x192455,_0xf95b91);

}if(_0x4d6375=!_0x4b878f['isEmptyObject'](_0x252ccc),_0x4d6375||!_0x4b878f['isEmptyObject'](_0x128a97)){
for(_0xf95b91 in(_0x55981d&&0x1===_0x192455['nodeType']&&(_0x5caaa6['overflow']=[_0x2154f8['overflow'],_0x2154f8['overflowX'],_0x2154f8['overflowY']],_0x1b6573=_0x5c418e&&_0x5c418e['display'],null==_0x1b6573&&(_0x1b6573=_0x27e6c7['get'](_0x192455,'display')),_0x4043cd=_0x4b878f['css'](_0x192455,'display'),'none'===_0x4043cd&&(_0x1b6573?_0x4043cd=_0x1b6573:(_0x4ee696([_0x192455],!0x0),_0x1b6573=_0x192455['style']['display']||_0x1b6573,_0x4043cd=_0x4b878f['css'](_0x192455,'display'),_0x4ee696([_0x192455]))),('inline'===_0x4043cd||'inline-block'===_0x4043cd&&null!=_0x1b6573)&&'none'===_0x4b878f['css'](_0x192455,'float')&&(_0x4d6375||(_0x555988['done'](function(){
_0x2154f8['display']=_0x1b6573;

}),null==_0x1b6573&&(_0x4043cd=_0x2154f8['display'],_0x1b6573='none'===_0x4043cd?'':_0x4043cd)),_0x2154f8['display']='inline-block')),_0x5caaa6['overflow']&&(_0x2154f8['overflow']='hidden',_0x555988['always'](function(){
_0x2154f8['overflow']=_0x5caaa6['overflow'][0x0],_0x2154f8['overflowX']=_0x5caaa6['overflow'][0x1],_0x2154f8['overflowY']=_0x5caaa6['overflow'][0x2];

})),_0x4d6375=!0x1,_0x128a97))_0x4d6375||(_0x5c418e?'hidden'in _0x5c418e&&(_0x3811ef=_0x5c418e['hidden']):_0x5c418e=_0x27e6c7['access'](_0x192455,'fxshow',{
'display':_0x1b6573
}),_0x17c3e7&&(_0x5c418e['hidden']=!_0x3811ef),_0x3811ef&&_0x4ee696([_0x192455],!0x0),_0x555988['done'](function(){
_0x3811ef||_0x4ee696([_0x192455]),_0x27e6c7['remove'](_0x192455,'fxshow');
for(_0xf95b91 in _0x128a97)_0x4b878f['style'](_0x192455,_0xf95b91,_0x128a97[_0xf95b91]);

})),_0x4d6375=_0x177735(_0x3811ef?_0x5c418e[_0xf95b91]:0x0,_0xf95b91,_0x555988),_0xf95b91 in _0x5c418e||(_0x5c418e[_0xf95b91]=_0x4d6375['start'],_0x3811ef&&(_0x4d6375['end']=_0x4d6375['start'],_0x4d6375['start']=0x0));

}
}],'prefilter':function(_0xa6078b,_0x16ca3f){
_0x16ca3f?_0x1d5ee6['prefilters']['unshift'](_0xa6078b):_0x1d5ee6['prefilters']['push'](_0xa6078b);

}
}),_0x4b878f['speed']=function(_0x403f8e,_0x22e4b4,_0x57b17c){
var _0x9af9b6=_0x403f8e&&'object'==typeof _0x403f8e?_0x4b878f['extend']({

},_0x403f8e):{
'complete':_0x57b17c||!_0x57b17c&&_0x22e4b4||_0x4b878f['isFunction'](_0x403f8e)&&_0x403f8e,'duration':_0x403f8e,'easing':_0x57b17c&&_0x22e4b4||_0x22e4b4&&!_0x4b878f['isFunction'](_0x22e4b4)&&_0x22e4b4
};
return _0x4b878f['fx']['off']?_0x9af9b6['duration']=0x0:'number'!=typeof _0x9af9b6['duration']&&(_0x9af9b6['duration']in _0x4b878f['fx']['speeds']?_0x9af9b6['duration']=_0x4b878f['fx']['speeds'][_0x9af9b6['duration']]:_0x9af9b6['duration']=_0x4b878f['fx']['speeds']['_default']),null!=_0x9af9b6['queue']&&!0x0!==_0x9af9b6['queue']||(_0x9af9b6['queue']='fx'),_0x9af9b6['old']=_0x9af9b6['complete'],_0x9af9b6['complete']=function(){
_0x4b878f['isFunction'](_0x9af9b6['old'])&&_0x9af9b6['old']['call'](this),_0x9af9b6['queue']&&_0x4b878f['dequeue'](this,_0x9af9b6['queue']);

},_0x9af9b6;

},_0x4b878f['fn']['extend']({
'fadeTo':function(_0x16865e,_0x45bf78,_0x14bf0a,_0x6fe2be){
return this['filter'](_0x50bc3e)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x45bf78
},_0x16865e,_0x14bf0a,_0x6fe2be);

},'animate':function(_0x51e51e,_0x146251,_0x36b940,_0x5f538c){
var _0xc5ef09=_0x4b878f['isEmptyObject'](_0x51e51e),_0x2f6d92=_0x4b878f['speed'](_0x146251,_0x36b940,_0x5f538c);
return _0x146251=function(){
var _0x146286=_0x1d5ee6(this,_0x4b878f['extend']({

},_0x51e51e),_0x2f6d92);
(_0xc5ef09||_0x27e6c7['get'](this,'finish'))&&_0x146286['stop'](!0x0);

},(_0x146251['finish']=_0x146251,_0xc5ef09||!0x1===_0x2f6d92['queue']?this['each'](_0x146251):this['queue'](_0x2f6d92['queue'],_0x146251));

},'stop':function(_0x5fb2a6,_0x4003c7,_0x38e77f){
var _0x38f5a5=function(_0x1405ce){
var _0x33e39b=_0x1405ce['stop'];
delete _0x1405ce['stop'],_0x33e39b(_0x38e77f);

};
return'string'!=typeof _0x5fb2a6&&(_0x38e77f=_0x4003c7,_0x4003c7=_0x5fb2a6,_0x5fb2a6=void 0x0),_0x4003c7&&!0x1!==_0x5fb2a6&&this['queue'](_0x5fb2a6||'fx',[]),this['each'](function(){
var _0x19e283=!0x0,_0xe5a07c=null!=_0x5fb2a6&&_0x5fb2a6+'queueHooks',_0x19ced1=_0x4b878f['timers'],_0xc5aca0=_0x27e6c7['get'](this);
if(_0xe5a07c)_0xc5aca0[_0xe5a07c]&&_0xc5aca0[_0xe5a07c]['stop']&&_0x38f5a5(_0xc5aca0[_0xe5a07c]);
else{
for(_0xe5a07c in _0xc5aca0)_0xc5aca0[_0xe5a07c]&&_0xc5aca0[_0xe5a07c]['stop']&&_0x25f169['test'](_0xe5a07c)&&_0x38f5a5(_0xc5aca0[_0xe5a07c]);

}for(_0xe5a07c=_0x19ced1['length'];
_0xe5a07c--;
)_0x19ced1[_0xe5a07c]['elem']!==this||null!=_0x5fb2a6&&_0x19ced1[_0xe5a07c]['queue']!==_0x5fb2a6||(_0x19ced1[_0xe5a07c]['anim']['stop'](_0x38e77f),_0x19e283=!0x1,_0x19ced1['splice'](_0xe5a07c,0x1));
!_0x19e283&&_0x38e77f||_0x4b878f['dequeue'](this,_0x5fb2a6);

});

},'finish':function(_0x36cfea){
return!0x1!==_0x36cfea&&(_0x36cfea=_0x36cfea||'fx'),this['each'](function(){
var _0x2464bf,_0x12050e=_0x27e6c7['get'](this),_0x5f56fc=_0x12050e[_0x36cfea+'queue'];
_0x2464bf=_0x12050e[_0x36cfea+'queueHooks'];
var _0x49d158=_0x4b878f['timers'],_0x3ad3ad=_0x5f56fc?_0x5f56fc['length']:0x0;
_0x12050e['finish']=!0x0,_0x4b878f['queue'](this,_0x36cfea,[]),_0x2464bf&&_0x2464bf['stop']&&_0x2464bf['stop']['call'](this,!0x0);
for(_0x2464bf=_0x49d158['length'];
_0x2464bf--;
)_0x49d158[_0x2464bf]['elem']===this&&_0x49d158[_0x2464bf]['queue']===_0x36cfea&&(_0x49d158[_0x2464bf]['anim']['stop'](!0x0),_0x49d158['splice'](_0x2464bf,0x1));
for(_0x2464bf=0x0;
_0x2464bf<_0x3ad3ad;
_0x2464bf++)_0x5f56fc[_0x2464bf]&&_0x5f56fc[_0x2464bf]['finish']&&_0x5f56fc[_0x2464bf]['finish']['call'](this);
delete _0x12050e['finish'];

});

}
}),_0x4b878f['each'](['toggle','show','hide'],function(_0x62294f,_0xd248be){
var _0x1ed54e=_0x4b878f['fn'][_0xd248be];
_0x4b878f['fn'][_0xd248be]=function(_0x54d581,_0x3c394c,_0x3f6d07){
return null==_0x54d581||'boolean'==typeof _0x54d581?_0x1ed54e['apply'](this,arguments):this['animate'](_0x54520d(_0xd248be,!0x0),_0x54d581,_0x3c394c,_0x3f6d07);

};

}),_0x4b878f['each']({
'slideDown':_0x54520d('show'),'slideUp':_0x54520d('hide'),'slideToggle':_0x54520d('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x2d78f1,_0x56a0ce){
_0x4b878f['fn'][_0x2d78f1]=function(_0x3f230b,_0x4229b8,_0x405d09){
return this['animate'](_0x56a0ce,_0x3f230b,_0x4229b8,_0x405d09);

};

}),_0x4b878f['timers']=[],_0x4b878f['fx']['tick']=function(){
var _0x4e5958,_0x3879f3=0x0,_0x18e676=_0x4b878f['timers'];
for(_0x156f21=_0x4b878f['now']();
_0x3879f3<_0x18e676['length'];
_0x3879f3++)_0x4e5958=_0x18e676[_0x3879f3],_0x4e5958()||_0x18e676[_0x3879f3]!==_0x4e5958||_0x18e676['splice'](_0x3879f3--,0x1);
_0x18e676['length']||_0x4b878f['fx']['stop'](),_0x156f21=void 0x0;

},_0x4b878f['fx']['timer']=function(_0x25fc30){
_0x4b878f['timers']['push'](_0x25fc30),_0x4b878f['fx']['start']();

},_0x4b878f['fx']['interval']=0xd,_0x4b878f['fx']['start']=function(){
_0x14e36f||(_0x14e36f=!0x0,_0x249ed0());

},_0x4b878f['fx']['stop']=function(){
_0x14e36f=null;

},_0x4b878f['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x4b878f['fn']['delay']=function(_0x15705e,_0x4f80dd){
return _0x15705e=_0x4b878f['fx']?_0x4b878f['fx']['speeds'][_0x15705e]||_0x15705e:_0x15705e,_0x4f80dd=_0x4f80dd||'fx',this['queue'](_0x4f80dd,function(_0x333419,_0x394bd9){
var _0x47ece0=_0x27690e['setTimeout'](_0x333419,_0x15705e);
_0x394bd9['stop']=function(){
_0x27690e['clearTimeout'](_0x47ece0);

};

});

};
var _0xff0b=_0x1f8041['createElement']('input'),_0x26c9fd=_0x1f8041['createElement']('select')['appendChild'](_0x1f8041['createElement']('option'));
_0xff0b['type']='checkbox',_0x5ad9e2['checkOn']=''!==_0xff0b['value'],_0x5ad9e2['optSelected']=_0x26c9fd['selected'],_0xff0b=_0x1f8041['createElement']('input'),_0xff0b['value']='t',_0xff0b['type']='radio',_0x5ad9e2['radioValue']='t'===_0xff0b['value'];
var _0x479b8c,_0x46a3f1=_0x4b878f['expr']['attrHandle'];
_0x4b878f['fn']['extend']({
'attr':function(_0x131016,_0x416f1e){
return _0x1b3fd1(this,_0x4b878f['attr'],_0x131016,_0x416f1e,0x1<arguments['length']);

},'removeAttr':function(_0x2a867f){
return this['each'](function(){
_0x4b878f['removeAttr'](this,_0x2a867f);

});

}
}),_0x4b878f['extend']({
'attr':function(_0x26d7e6,_0x3b9100,_0x410c86){
var _0x5b7dd0,_0x38cfcb,_0x220b9b=_0x26d7e6['nodeType'];
if(0x3!==_0x220b9b&&0x8!==_0x220b9b&&0x2!==_0x220b9b)return'undefined'==typeof _0x26d7e6['getAttribute']?_0x4b878f['prop'](_0x26d7e6,_0x3b9100,_0x410c86):(0x1===_0x220b9b&&_0x4b878f['isXMLDoc'](_0x26d7e6)||(_0x38cfcb=_0x4b878f['attrHooks'][_0x3b9100['toLowerCase']()]||(_0x4b878f['expr']['match']['bool']['test'](_0x3b9100)?_0x479b8c:void 0x0)),void 0x0!==_0x410c86?null===_0x410c86?void _0x4b878f['removeAttr'](_0x26d7e6,_0x3b9100):_0x38cfcb&&'set'in _0x38cfcb&&void 0x0!==(_0x5b7dd0=_0x38cfcb['set'](_0x26d7e6,_0x410c86,_0x3b9100))?_0x5b7dd0:(_0x26d7e6['setAttribute'](_0x3b9100,_0x410c86+''),_0x410c86):_0x38cfcb&&'get'in _0x38cfcb&&null!==(_0x5b7dd0=_0x38cfcb['get'](_0x26d7e6,_0x3b9100))?_0x5b7dd0:(_0x5b7dd0=_0x4b878f['find']['attr'](_0x26d7e6,_0x3b9100),null==_0x5b7dd0?void 0x0:_0x5b7dd0));

},'attrHooks':{
'type':{
'set':function(_0x2c86e1,_0x80b954){
if(!_0x5ad9e2['radioValue']&&'radio'===_0x80b954&&_0x10e8f5(_0x2c86e1,'input')){
var _0x393644=_0x2c86e1['value'];
return _0x2c86e1['setAttribute']('type',_0x80b954),_0x393644&&(_0x2c86e1['value']=_0x393644),_0x80b954;

}
}
}
},'removeAttr':function(_0x2f9296,_0x2b4c2a){
var _0x4d8827,_0x383c3c=0x0,_0x24ce71=_0x2b4c2a&&_0x2b4c2a['match'](_0x129fbe);
if(_0x24ce71&&0x1===_0x2f9296['nodeType']){
for(;
_0x4d8827=_0x24ce71[_0x383c3c++];
)_0x2f9296['removeAttribute'](_0x4d8827);

}
}
}),_0x479b8c={
'set':function(_0x3fd2bf,_0xba0796,_0x2ef01e){
return!0x1===_0xba0796?_0x4b878f['removeAttr'](_0x3fd2bf,_0x2ef01e):_0x3fd2bf['setAttribute'](_0x2ef01e,_0x2ef01e),_0x2ef01e;

}
},_0x4b878f['each'](_0x4b878f['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x1c63ec,_0x3ee707){
var _0x366141=_0x46a3f1[_0x3ee707]||_0x4b878f['find']['attr'];
_0x46a3f1[_0x3ee707]=function(_0x268367,_0xa7c73c,_0x4bc562){
var _0x40b78e,_0xa5892a,_0x3d919b=_0xa7c73c['toLowerCase']();
return _0x4bc562||(_0xa5892a=_0x46a3f1[_0x3d919b],_0x46a3f1[_0x3d919b]=_0x40b78e,_0x40b78e=null!=_0x366141(_0x268367,_0xa7c73c,_0x4bc562)?_0x3d919b:null,_0x46a3f1[_0x3d919b]=_0xa5892a),_0x40b78e;

};

});
var _0x1fb526=/^(?:input|select|textarea|button)$/i,_0x49d6b8=/^(?:a|area)$/i;
_0x4b878f['fn']['extend']({
'prop':function(_0x204af3,_0x30d477){
return _0x1b3fd1(this,_0x4b878f['prop'],_0x204af3,_0x30d477,0x1<arguments['length']);

},'removeProp':function(_0x8e8173){
return this['each'](function(){
delete this[_0x4b878f['propFix'][_0x8e8173]||_0x8e8173];

});

}
}),_0x4b878f['extend']({
'prop':function(_0x72ddf9,_0x1d0b22,_0x2bc464){
var _0x2c44de,_0x2fdad2,_0x2f91f8=_0x72ddf9['nodeType'];
if(0x3!==_0x2f91f8&&0x8!==_0x2f91f8&&0x2!==_0x2f91f8)return 0x1===_0x2f91f8&&_0x4b878f['isXMLDoc'](_0x72ddf9)||(_0x1d0b22=_0x4b878f['propFix'][_0x1d0b22]||_0x1d0b22,_0x2fdad2=_0x4b878f['propHooks'][_0x1d0b22]),void 0x0!==_0x2bc464?_0x2fdad2&&'set'in _0x2fdad2&&void 0x0!==(_0x2c44de=_0x2fdad2['set'](_0x72ddf9,_0x2bc464,_0x1d0b22))?_0x2c44de:_0x72ddf9[_0x1d0b22]=_0x2bc464:_0x2fdad2&&'get'in _0x2fdad2&&null!==(_0x2c44de=_0x2fdad2['get'](_0x72ddf9,_0x1d0b22))?_0x2c44de:_0x72ddf9[_0x1d0b22];

},'propHooks':{
'tabIndex':{
'get':function(_0x16f95f){
var _0x277840=_0x4b878f['find']['attr'](_0x16f95f,'tabindex');
return _0x277840?parseInt(_0x277840,0xa):_0x1fb526['test'](_0x16f95f['nodeName'])||_0x49d6b8['test'](_0x16f95f['nodeName'])&&_0x16f95f['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x5ad9e2['optSelected']||(_0x4b878f['propHooks']['selected']={
'get':function(_0x343bf8){
return _0x343bf8=_0x343bf8['parentNode'],(_0x343bf8&&_0x343bf8['parentNode']&&_0x343bf8['parentNode']['selectedIndex'],null);

},'set':function(_0x2603fe){
_0x2603fe=_0x2603fe['parentNode'],_0x2603fe&&(_0x2603fe['selectedIndex'],_0x2603fe['parentNode']&&_0x2603fe['parentNode']['selectedIndex']);

}
}),_0x4b878f['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x4b878f['propFix'][this['toLowerCase']()]=this;

}),_0x4b878f['fn']['extend']({
'addClass':function(_0x31bdca){
var _0xb374ef,_0x4122ab,_0x18a84f,_0x4dfaba,_0x1865ae,_0x3e58be,_0x4b9076=0x0;
if(_0x4b878f['isFunction'](_0x31bdca))return this['each'](function(_0x6476d5){
_0x4b878f(this)['addClass'](_0x31bdca['call'](this,_0x6476d5,_0x462f61(this)));

});
if('string'==typeof _0x31bdca&&_0x31bdca){
for(_0xb374ef=_0x31bdca['match'](_0x129fbe)||[];
_0x4122ab=this[_0x4b9076++];
)if(_0x4dfaba=_0x462f61(_0x4122ab),_0x18a84f=0x1===_0x4122ab['nodeType']&&'\x20'+_0x320933(_0x4dfaba)+'\x20'){
for(_0x3e58be=0x0;
_0x1865ae=_0xb374ef[_0x3e58be++];
)0x0>_0x18a84f['indexOf']('\x20'+_0x1865ae+'\x20')&&(_0x18a84f+=_0x1865ae+'\x20');
_0x18a84f=_0x320933(_0x18a84f),_0x4dfaba!==_0x18a84f&&_0x4122ab['setAttribute']('class',_0x18a84f);

}
}return this;

},'removeClass':function(_0x5f2bc5){
var _0x14e452,_0x4dd15c,_0x5931ea,_0x334009,_0x107409,_0x51194a,_0x554100=0x0;
if(_0x4b878f['isFunction'](_0x5f2bc5))return this['each'](function(_0x1403b5){
_0x4b878f(this)['removeClass'](_0x5f2bc5['call'](this,_0x1403b5,_0x462f61(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x5f2bc5&&_0x5f2bc5){
for(_0x14e452=_0x5f2bc5['match'](_0x129fbe)||[];
_0x4dd15c=this[_0x554100++];
)if(_0x334009=_0x462f61(_0x4dd15c),_0x5931ea=0x1===_0x4dd15c['nodeType']&&'\x20'+_0x320933(_0x334009)+'\x20'){
for(_0x51194a=0x0;
_0x107409=_0x14e452[_0x51194a++];
)for(;
-0x1<_0x5931ea['indexOf']('\x20'+_0x107409+'\x20');
)_0x5931ea=_0x5931ea['replace']('\x20'+_0x107409+'\x20','\x20');
_0x5931ea=_0x320933(_0x5931ea),_0x334009!==_0x5931ea&&_0x4dd15c['setAttribute']('class',_0x5931ea);

}
}return this;

},'toggleClass':function(_0x4c0c0b,_0x5d10c8){
var _0x345725=typeof _0x4c0c0b;
return'boolean'==typeof _0x5d10c8&&'string'===_0x345725?_0x5d10c8?this['addClass'](_0x4c0c0b):this['removeClass'](_0x4c0c0b):_0x4b878f['isFunction'](_0x4c0c0b)?this['each'](function(_0x106b1f){
_0x4b878f(this)['toggleClass'](_0x4c0c0b['call'](this,_0x106b1f,_0x462f61(this),_0x5d10c8),_0x5d10c8);

}):this['each'](function(){
var _0x4b348a,_0x56b47f,_0x4c66b2,_0x4fda4d;
if('string'===_0x345725){
_0x56b47f=0x0,_0x4c66b2=_0x4b878f(this);
for(_0x4fda4d=_0x4c0c0b['match'](_0x129fbe)||[];
_0x4b348a=_0x4fda4d[_0x56b47f++];
)_0x4c66b2['hasClass'](_0x4b348a)?_0x4c66b2['removeClass'](_0x4b348a):_0x4c66b2['addClass'](_0x4b348a);

}else void 0x0!==_0x4c0c0b&&'boolean'!==_0x345725||(_0x4b348a=_0x462f61(this),_0x4b348a&&_0x27e6c7['set'](this,'__className__',_0x4b348a),this['setAttribute']&&this['setAttribute']('class',_0x4b348a||!0x1===_0x4c0c0b?'':_0x27e6c7['get'](this,'__className__')||''));

});

},'hasClass':function(_0x55b818){
var _0x1edddd,_0x4b832c=0x0;
for(_0x55b818='\x20'+_0x55b818+'\x20';
_0x1edddd=this[_0x4b832c++];
)if(0x1===_0x1edddd['nodeType']&&-0x1<('\x20'+_0x320933(_0x462f61(_0x1edddd))+'\x20')['indexOf'](_0x55b818))return!0x0;
return!0x1;

}
});
var _0x334f9f=/\r/g;
_0x4b878f['fn']['extend']({
'val':function(_0x21b4af){
var _0x30636e,_0x9605e5,_0x52120d,_0x45a679=this[0x0];
if(arguments['length'])return _0x52120d=_0x4b878f['isFunction'](_0x21b4af),this['each'](function(_0x1f2d6c){
var _0x4934a3;
0x1===this['nodeType']&&(_0x4934a3=_0x52120d?_0x21b4af['call'](this,_0x1f2d6c,_0x4b878f(this)['val']()):_0x21b4af,null==_0x4934a3?_0x4934a3='':'number'==typeof _0x4934a3?_0x4934a3+='':Array['isArray'](_0x4934a3)&&(_0x4934a3=_0x4b878f['map'](_0x4934a3,function(_0x3b6096){
return null==_0x3b6096?'':_0x3b6096+'';

})),_0x30636e=_0x4b878f['valHooks'][this['type']]||_0x4b878f['valHooks'][this['nodeName']['toLowerCase']()],_0x30636e&&'set'in _0x30636e&&void 0x0!==_0x30636e['set'](this,_0x4934a3,'value')||(this['value']=_0x4934a3));

});
if(_0x45a679)return _0x30636e=_0x4b878f['valHooks'][_0x45a679['type']]||_0x4b878f['valHooks'][_0x45a679['nodeName']['toLowerCase']()],_0x30636e&&'get'in _0x30636e&&void 0x0!==(_0x9605e5=_0x30636e['get'](_0x45a679,'value'))?_0x9605e5:(_0x9605e5=_0x45a679['value'],'string'==typeof _0x9605e5?_0x9605e5['replace'](_0x334f9f,''):null==_0x9605e5?'':_0x9605e5);

}
}),_0x4b878f['extend']({
'valHooks':{
'option':{
'get':function(_0x2a785e){
var _0x17a5c9=_0x4b878f['find']['attr'](_0x2a785e,'value');
return null!=_0x17a5c9?_0x17a5c9:_0x320933(_0x4b878f['text'](_0x2a785e));

}
},'select':{
'get':function(_0x517f6e){
var _0x1c27e2,_0x1e65e1,_0xe713fb=_0x517f6e['options'],_0x4e8e99=_0x517f6e['selectedIndex'],_0x3915fb='select-one'===_0x517f6e['type'],_0x54dad0=_0x3915fb?null:[],_0x38996b=_0x3915fb?_0x4e8e99+0x1:_0xe713fb['length'];
for(_0x1e65e1=0x0>_0x4e8e99?_0x38996b:_0x3915fb?_0x4e8e99:0x0;
_0x1e65e1<_0x38996b;
_0x1e65e1++)if(_0x1c27e2=_0xe713fb[_0x1e65e1],(_0x1c27e2['selected']||_0x1e65e1===_0x4e8e99)&&!_0x1c27e2['disabled']&&(!_0x1c27e2['parentNode']['disabled']||!_0x10e8f5(_0x1c27e2['parentNode'],'optgroup'))){
if(_0x517f6e=_0x4b878f(_0x1c27e2)['val'](),_0x3915fb)return _0x517f6e;
_0x54dad0['push'](_0x517f6e);

}return _0x54dad0;

},'set':function(_0x5e82f6,_0x111aa7){
for(var _0x5cdc57,_0x40c4ac,_0x582b6e=_0x5e82f6['options'],_0x4d841f=_0x4b878f['makeArray'](_0x111aa7),_0x84fe93=_0x582b6e['length'];
_0x84fe93--;
)_0x40c4ac=_0x582b6e[_0x84fe93],(_0x40c4ac['selected']=-0x1<_0x4b878f['inArray'](_0x4b878f['valHooks']['option']['get'](_0x40c4ac),_0x4d841f))&&(_0x5cdc57=!0x0);
return _0x5cdc57||(_0x5e82f6['selectedIndex']=-0x1),_0x4d841f;

}
}
}
}),_0x4b878f['each'](['radio','checkbox'],function(){
_0x4b878f['valHooks'][this]={
'set':function(_0xe332cb,_0x29274a){
if(Array['isArray'](_0x29274a))return _0xe332cb['checked']=-0x1<_0x4b878f['inArray'](_0x4b878f(_0xe332cb)['val'](),_0x29274a);

}
},_0x5ad9e2['checkOn']||(_0x4b878f['valHooks'][this]['get']=function(_0x4f23eb){
return null===_0x4f23eb['getAttribute']('value')?'on':_0x4f23eb['value'];

});

});
var _0xe4eae3=/^(?:focusinfocus|focusoutblur)$/;
_0x4b878f['extend'](_0x4b878f['event'],{
'trigger':function(_0x32d898,_0x158188,_0x5ed77f,_0x2fef20){
var _0x160a69,_0x571cd3,_0x3644e0,_0x4abba6,_0x4af68f,_0xfba7c5,_0x4fadf0,_0x202138=[_0x5ed77f||_0x1f8041],_0x45d91c=_0x2d0510['call'](_0x32d898,'type')?_0x32d898['type']:_0x32d898;
_0x160a69=_0x2d0510['call'](_0x32d898,'namespace')?_0x32d898['namespace']['split']('.'):[];
if(_0x571cd3=_0x3644e0=_0x5ed77f=_0x5ed77f||_0x1f8041,0x3!==_0x5ed77f['nodeType']&&0x8!==_0x5ed77f['nodeType']&&!_0xe4eae3['test'](_0x45d91c+_0x4b878f['event']['triggered'])&&(-0x1<_0x45d91c['indexOf']('.')&&(_0x160a69=_0x45d91c['split']('.'),_0x45d91c=_0x160a69['shift'](),_0x160a69['sort']()),_0x4af68f=0x0>_0x45d91c['indexOf'](':')&&'on'+_0x45d91c,_0x32d898=_0x32d898[_0x4b878f['expando']]?_0x32d898:new _0x4b878f['Event'](_0x45d91c,'object'==typeof _0x32d898&&_0x32d898),_0x32d898['isTrigger']=_0x2fef20?0x2:0x3,_0x32d898['namespace']=_0x160a69['join']('.'),_0x32d898['rnamespace']=_0x32d898['namespace']?RegExp('(^|\x5c.)'+_0x160a69['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x32d898['result']=void 0x0,_0x32d898['target']||(_0x32d898['target']=_0x5ed77f),_0x158188=null==_0x158188?[_0x32d898]:_0x4b878f['makeArray'](_0x158188,[_0x32d898]),_0x4fadf0=_0x4b878f['event']['special'][_0x45d91c]||{

},_0x2fef20||!_0x4fadf0['trigger']||!0x1!==_0x4fadf0['trigger']['apply'](_0x5ed77f,_0x158188))){
if(!_0x2fef20&&!_0x4fadf0['noBubble']&&!_0x4b878f['isWindow'](_0x5ed77f)){
_0x4abba6=_0x4fadf0['delegateType']||_0x45d91c;
for(_0xe4eae3['test'](_0x4abba6+_0x45d91c)||(_0x571cd3=_0x571cd3['parentNode']);
_0x571cd3;
_0x571cd3=_0x571cd3['parentNode'])_0x202138['push'](_0x571cd3),_0x3644e0=_0x571cd3;
_0x3644e0===(_0x5ed77f['ownerDocument']||_0x1f8041)&&_0x202138['push'](_0x3644e0['defaultView']||_0x3644e0['parentWindow']||_0x27690e);

}for(_0x160a69=0x0;
(_0x571cd3=_0x202138[_0x160a69++])&&!_0x32d898['isPropagationStopped']();
)_0x32d898['type']=0x1<_0x160a69?_0x4abba6:_0x4fadf0['bindType']||_0x45d91c,(_0xfba7c5=(_0x27e6c7['get'](_0x571cd3,'events')||{

})[_0x32d898['type']]&&_0x27e6c7['get'](_0x571cd3,'handle'))&&_0xfba7c5['apply'](_0x571cd3,_0x158188),(_0xfba7c5=_0x4af68f&&_0x571cd3[_0x4af68f])&&_0xfba7c5['apply']&&_0x14af17(_0x571cd3)&&(_0x32d898['result']=_0xfba7c5['apply'](_0x571cd3,_0x158188),!0x1===_0x32d898['result']&&_0x32d898['preventDefault']());
return _0x32d898['type']=_0x45d91c,_0x2fef20||_0x32d898['isDefaultPrevented']()||_0x4fadf0['_default']&&!0x1!==_0x4fadf0['_default']['apply'](_0x202138['pop'](),_0x158188)||!_0x14af17(_0x5ed77f)||_0x4af68f&&_0x4b878f['isFunction'](_0x5ed77f[_0x45d91c])&&!_0x4b878f['isWindow'](_0x5ed77f)&&(_0x3644e0=_0x5ed77f[_0x4af68f],_0x3644e0&&(_0x5ed77f[_0x4af68f]=null),_0x4b878f['event']['triggered']=_0x45d91c,_0x5ed77f[_0x45d91c](),_0x4b878f['event']['triggered']=void 0x0,_0x3644e0&&(_0x5ed77f[_0x4af68f]=_0x3644e0)),_0x32d898['result'];

}
},'simulate':function(_0x5bd3d6,_0x50cbe7,_0x13e9c2){
_0x5bd3d6=_0x4b878f['extend'](new _0x4b878f['Event'](),_0x13e9c2,{
'type':_0x5bd3d6,'isSimulated':!0x0
}),_0x4b878f['event']['trigger'](_0x5bd3d6,null,_0x50cbe7);

}
}),_0x4b878f['fn']['extend']({
'trigger':function(_0x29ae5f,_0x5ec2a2){
return this['each'](function(){
_0x4b878f['event']['trigger'](_0x29ae5f,_0x5ec2a2,this);

});

},'triggerHandler':function(_0x38de34,_0x3bad7b){
var _0x28a209=this[0x0];
if(_0x28a209)return _0x4b878f['event']['trigger'](_0x38de34,_0x3bad7b,_0x28a209,!0x0);

}
}),_0x4b878f['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x283965,_0x524c59){
_0x4b878f['fn'][_0x524c59]=function(_0x5c59d4,_0x54038a){
return 0x0<arguments['length']?this['on'](_0x524c59,null,_0x5c59d4,_0x54038a):this['trigger'](_0x524c59);

};

}),_0x4b878f['fn']['extend']({
'hover':function(_0x5be3d0,_0x159724){
return this['mouseenter'](_0x5be3d0)['mouseleave'](_0x159724||_0x5be3d0);

}
}),_0x5ad9e2['focusin']='onfocusin'in _0x27690e,_0x5ad9e2['focusin']||_0x4b878f['each']({
'focus':'focusin','blur':'focusout'
},function(_0x35e02b,_0x4356a7){
var _0x2cc979=function(_0x1654f8){
_0x4b878f['event']['simulate'](_0x4356a7,_0x1654f8['target'],_0x4b878f['event']['fix'](_0x1654f8));

};
_0x4b878f['event']['special'][_0x4356a7]={
'setup':function(){
var _0x927225=this['ownerDocument']||this,_0x54d83e=_0x27e6c7['access'](_0x927225,_0x4356a7);
_0x54d83e||_0x927225['addEventListener'](_0x35e02b,_0x2cc979,!0x0),_0x27e6c7['access'](_0x927225,_0x4356a7,(_0x54d83e||0x0)+0x1);

},'teardown':function(){
var _0x1e10b4=this['ownerDocument']||this,_0x1ee088=_0x27e6c7['access'](_0x1e10b4,_0x4356a7)-0x1;
_0x1ee088?_0x27e6c7['access'](_0x1e10b4,_0x4356a7,_0x1ee088):(_0x1e10b4['removeEventListener'](_0x35e02b,_0x2cc979,!0x0),_0x27e6c7['remove'](_0x1e10b4,_0x4356a7));

}
};

});
var _0xa02a3b=_0x27690e['location'],_0x533d01=_0x4b878f['now'](),_0x440c9a=/\?/;
_0x4b878f['parseXML']=function(_0x207797){
var _0xe03b9d;
if(!_0x207797||'string'!=typeof _0x207797)return null;
try{
_0xe03b9d=new _0x27690e['DOMParser']()['parseFromString'](_0x207797,'text/xml');

}catch(_0x303ca4){
_0xe03b9d=void 0x0;

}return _0xe03b9d&&!_0xe03b9d['getElementsByTagName']('parsererror')['length']||_0x4b878f['error']('Invalid\x20XML:\x20'+_0x207797),_0xe03b9d;

};
var _0xb5d98b=/\[\]$/,_0x47037f=/\r?\n/g,_0x14eb27=/^(?:submit|button|image|reset|file)$/i,_0x3a3a8a=/^(?:input|select|textarea|keygen)/i;
_0x4b878f['param']=function(_0x382432,_0x42606a){
var _0xad1b95,_0x4ce2ba=[],_0x137762=function(_0x294747,_0x1c76b1){
var _0x57639a=_0x4b878f['isFunction'](_0x1c76b1)?_0x1c76b1():_0x1c76b1;
_0x4ce2ba[_0x4ce2ba['length']]=encodeURIComponent(_0x294747)+'='+encodeURIComponent(null==_0x57639a?'':_0x57639a);

};
if(Array['isArray'](_0x382432)||_0x382432['jquery']&&!_0x4b878f['isPlainObject'](_0x382432))_0x4b878f['each'](_0x382432,function(){
_0x137762(this['name'],this['value']);

});
else{
for(_0xad1b95 in _0x382432)_0x10d2d0(_0xad1b95,_0x382432[_0xad1b95],_0x42606a,_0x137762);

}return _0x4ce2ba['join']('&');

},_0x4b878f['fn']['extend']({
'serialize':function(){
return _0x4b878f['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x40ee93=_0x4b878f['prop'](this,'elements');
return _0x40ee93?_0x4b878f['makeArray'](_0x40ee93):this;

})['filter'](function(){
var _0x483b7f=this['type'];
return this['name']&&!_0x4b878f(this)['is'](':disabled')&&_0x3a3a8a['test'](this['nodeName'])&&!_0x14eb27['test'](_0x483b7f)&&(this['checked']||!_0x47e267['test'](_0x483b7f));

})['map'](function(_0x4559a7,_0x3c9363){
var _0x608562=_0x4b878f(this)['val']();
return null==_0x608562?null:Array['isArray'](_0x608562)?_0x4b878f['map'](_0x608562,function(_0x114b89){
return{
'name':_0x3c9363['name'],'value':_0x114b89['replace'](_0x47037f,'\x0d\x0a')
};

}):{
'name':_0x3c9363['name'],'value':_0x608562['replace'](_0x47037f,'\x0d\x0a')
};

})['get']();

}
});
var _0x8448e6=/%20/g,_0x49440d=/#.*$/,_0xc7844e=/([?&])_=[^&]*/,_0x506295=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x16659a=/^(?:GET|HEAD)$/,_0x5747f8=/^\/\//,_0x478180={

},_0x35ad22={

},_0x480861='*/'['concat']('*'),_0x20ed17=_0x1f8041['createElement']('a');
_0x20ed17['href']=_0xa02a3b['href'],_0x4b878f['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0xa02a3b['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0xa02a3b['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x480861,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x4b878f['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x109d7a,_0x5d986b){
return _0x5d986b?_0x205f69(_0x205f69(_0x109d7a,_0x4b878f['ajaxSettings']),_0x5d986b):_0x205f69(_0x4b878f['ajaxSettings'],_0x109d7a);

},'ajaxPrefilter':_0xe41d95(_0x478180),'ajaxTransport':_0xe41d95(_0x35ad22),'ajax':function(_0x145f4a,_0x1489b4){
function _0x5bd11b(_0x292bfb,_0x50fe01,_0x48f16c,_0x3db7f4){
var _0xce3fcb,_0x4787af,_0x297814,_0x27a753,_0x441493=_0x50fe01;
if(!_0x2aeac0){
_0x2aeac0=!0x0,_0x375904&&_0x27690e['clearTimeout'](_0x375904),_0x12a128=void 0x0,_0x7c1847=_0x3db7f4||'',_0x5059a3['readyState']=0x0<_0x292bfb?0x4:0x0,_0x3db7f4=0xc8<=_0x292bfb&&0x12c>_0x292bfb||0x130===_0x292bfb;
if(_0x48f16c){
_0x297814=_0x1bfca8;
for(var _0x478212=_0x5059a3,_0x3f0d67,_0x183553,_0x1acdc6,_0x2eda97,_0x5d7a7c=_0x297814['contents'],_0x1a0934=_0x297814['dataTypes'];
'*'===_0x1a0934[0x0];
)_0x1a0934['shift'](),void 0x0===_0x3f0d67&&(_0x3f0d67=_0x297814['mimeType']||_0x478212['getResponseHeader']('Content-Type'));
if(_0x3f0d67){
for(_0x183553 in _0x5d7a7c)if(_0x5d7a7c[_0x183553]&&_0x5d7a7c[_0x183553]['test'](_0x3f0d67)){
_0x1a0934['unshift'](_0x183553);
break;

}
}if(_0x1a0934[0x0]in _0x48f16c)_0x1acdc6=_0x1a0934[0x0];
else{
for(_0x183553 in _0x48f16c){
if(!_0x1a0934[0x0]||_0x297814['converters'][_0x183553+'\x20'+_0x1a0934[0x0]]){
_0x1acdc6=_0x183553;
break;

}_0x2eda97||(_0x2eda97=_0x183553);

}_0x1acdc6=_0x1acdc6||_0x2eda97;

}_0x297814=_0x48f16c=_0x1acdc6?(_0x1acdc6!==_0x1a0934[0x0]&&_0x1a0934['unshift'](_0x1acdc6),_0x48f16c[_0x1acdc6]):void 0x0;

}var _0x2618fb;
_0x4b7813:{
_0x48f16c=_0x1bfca8,_0x3f0d67=_0x297814,_0x183553=_0x5059a3,_0x1acdc6=_0x3db7f4;
var _0x2c8602,_0xe24dba,_0x5720c2;
_0x297814={

},_0x478212=_0x48f16c['dataTypes']['slice']();
if(_0x478212[0x1]){
for(_0x2c8602 in _0x48f16c['converters'])_0x297814[_0x2c8602['toLowerCase']()]=_0x48f16c['converters'][_0x2c8602];

}for(_0x2eda97=_0x478212['shift']();
_0x2eda97;
)if(_0x48f16c['responseFields'][_0x2eda97]&&(_0x183553[_0x48f16c['responseFields'][_0x2eda97]]=_0x3f0d67),!_0x5720c2&&_0x1acdc6&&_0x48f16c['dataFilter']&&(_0x3f0d67=_0x48f16c['dataFilter'](_0x3f0d67,_0x48f16c['dataType'])),_0x5720c2=_0x2eda97,_0x2eda97=_0x478212['shift']()){
if('*'===_0x2eda97)_0x2eda97=_0x5720c2;
else{
if('*'!==_0x5720c2&&_0x5720c2!==_0x2eda97){
if(_0x2c8602=_0x297814[_0x5720c2+'\x20'+_0x2eda97]||_0x297814['*\x20'+_0x2eda97],!_0x2c8602){
for(_0x2618fb in _0x297814)if(_0xe24dba=_0x2618fb['split']('\x20'),_0xe24dba[0x1]===_0x2eda97&&(_0x2c8602=_0x297814[_0x5720c2+'\x20'+_0xe24dba[0x0]]||_0x297814['*\x20'+_0xe24dba[0x0]])){
!0x0===_0x2c8602?_0x2c8602=_0x297814[_0x2618fb]:!0x0!==_0x297814[_0x2618fb]&&(_0x2eda97=_0xe24dba[0x0],_0x478212['unshift'](_0xe24dba[0x1]));
break;

}
}if(!0x0!==_0x2c8602){
if(_0x2c8602&&_0x48f16c['throws'])_0x3f0d67=_0x2c8602(_0x3f0d67);
else try{
_0x3f0d67=_0x2c8602(_0x3f0d67);

}catch(_0x336660){
_0x2618fb={
'state':'parsererror','error':_0x2c8602?_0x336660:'No\x20conversion\x20from\x20'+_0x5720c2+'\x20to\x20'+_0x2eda97
};
break _0x4b7813;

}
}
}
}
}_0x2618fb={
'state':'success','data':_0x3f0d67
};

}_0x297814=_0x2618fb,_0x3db7f4?(_0x1bfca8['ifModified']&&(_0x27a753=_0x5059a3['getResponseHeader']('Last-Modified'),_0x27a753&&(_0x4b878f['lastModified'][_0x36bf90]=_0x27a753),_0x27a753=_0x5059a3['getResponseHeader']('etag'),_0x27a753&&(_0x4b878f['etag'][_0x36bf90]=_0x27a753)),0xcc===_0x292bfb||'HEAD'===_0x1bfca8['type']?_0x441493='nocontent':0x130===_0x292bfb?_0x441493='notmodified':(_0x441493=_0x297814['state'],_0xce3fcb=_0x297814['data'],_0x4787af=_0x297814['error'],_0x3db7f4=!_0x4787af)):(_0x4787af=_0x441493,!_0x292bfb&&_0x441493||(_0x441493='error',0x0>_0x292bfb&&(_0x292bfb=0x0))),_0x5059a3['status']=_0x292bfb,_0x5059a3['statusText']=(_0x50fe01||_0x441493)+'',_0x3db7f4?_0x519540['resolveWith'](_0x441caa,[_0xce3fcb,_0x441493,_0x5059a3]):_0x519540['rejectWith'](_0x441caa,[_0x5059a3,_0x441493,_0x4787af]),_0x5059a3['statusCode'](_0x2cd833),_0x2cd833=void 0x0,_0x269580&&_0x5d24e0['trigger'](_0x3db7f4?'ajaxSuccess':'ajaxError',[_0x5059a3,_0x1bfca8,_0x3db7f4?_0xce3fcb:_0x4787af]),_0x511458['fireWith'](_0x441caa,[_0x5059a3,_0x441493]),_0x269580&&(_0x5d24e0['trigger']('ajaxComplete',[_0x5059a3,_0x1bfca8]),--_0x4b878f['active']||_0x4b878f['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x145f4a&&(_0x1489b4=_0x145f4a,_0x145f4a=void 0x0),_0x1489b4=_0x1489b4||{

};
var _0x12a128,_0x36bf90,_0x7c1847,_0x1a16f1,_0x375904,_0x5d53ec,_0x2aeac0,_0x269580,_0x23b3eb,_0x4bccc2,_0x1bfca8=_0x4b878f['ajaxSetup']({

},_0x1489b4),_0x441caa=_0x1bfca8['context']||_0x1bfca8,_0x5d24e0=_0x1bfca8['context']&&(_0x441caa['nodeType']||_0x441caa['jquery'])?_0x4b878f(_0x441caa):_0x4b878f['event'],_0x519540=_0x4b878f['Deferred'](),_0x511458=_0x4b878f['Callbacks']('once\x20memory'),_0x2cd833=_0x1bfca8['statusCode']||{

},_0x5c9c3a={

},_0x1e5eff={

},_0x58ffbd='canceled',_0x5059a3={
'readyState':0x0,'getResponseHeader':function(_0x109701){
var _0x49aba4;
if(_0x2aeac0){
if(!_0x1a16f1){
for(_0x1a16f1={

};
_0x49aba4=_0x506295['exec'](_0x7c1847);
)_0x1a16f1[_0x49aba4[0x1]['toLowerCase']()]=_0x49aba4[0x2];

}_0x49aba4=_0x1a16f1[_0x109701['toLowerCase']()];

}return null==_0x49aba4?null:_0x49aba4;

},'getAllResponseHeaders':function(){
return _0x2aeac0?_0x7c1847:null;

},'setRequestHeader':function(_0x1e6b5a,_0x1515b2){
return null==_0x2aeac0&&(_0x1e6b5a=_0x1e5eff[_0x1e6b5a['toLowerCase']()]=_0x1e5eff[_0x1e6b5a['toLowerCase']()]||_0x1e6b5a,_0x5c9c3a[_0x1e6b5a]=_0x1515b2),this;

},'overrideMimeType':function(_0x2d80bb){
return null==_0x2aeac0&&(_0x1bfca8['mimeType']=_0x2d80bb),this;

},'statusCode':function(_0x506fc8){
var _0x449d5d;
if(_0x506fc8){
if(_0x2aeac0)_0x5059a3['always'](_0x506fc8[_0x5059a3['status']]);
else{
for(_0x449d5d in _0x506fc8)_0x2cd833[_0x449d5d]=[_0x2cd833[_0x449d5d],_0x506fc8[_0x449d5d]];

}
}return this;

},'abort':function(_0x18dee3){
return _0x18dee3=_0x18dee3||_0x58ffbd,(_0x12a128&&_0x12a128['abort'](_0x18dee3),_0x5bd11b(0x0,_0x18dee3),this);

}
};
if(_0x519540['promise'](_0x5059a3),_0x1bfca8['url']=((_0x145f4a||_0x1bfca8['url']||_0xa02a3b['href'])+'')['replace'](_0x5747f8,_0xa02a3b['protocol']+'//'),_0x1bfca8['type']=_0x1489b4['method']||_0x1489b4['type']||_0x1bfca8['method']||_0x1bfca8['type'],_0x1bfca8['dataTypes']=(_0x1bfca8['dataType']||'*')['toLowerCase']()['match'](_0x129fbe)||[''],null==_0x1bfca8['crossDomain']){
_0x5d53ec=_0x1f8041['createElement']('a');
try{
_0x5d53ec['href']=_0x1bfca8['url'],_0x5d53ec['href']=_0x5d53ec['href'],_0x1bfca8['crossDomain']=_0x20ed17['protocol']+'//'+_0x20ed17['host']!=_0x5d53ec['protocol']+'//'+_0x5d53ec['host'];

}catch(_0x5b08e9){
_0x1bfca8['crossDomain']=!0x0;

}
}if(_0x1bfca8['data']&&_0x1bfca8['processData']&&'string'!=typeof _0x1bfca8['data']&&(_0x1bfca8['data']=_0x4b878f['param'](_0x1bfca8['data'],_0x1bfca8['traditional'])),_0x581b4c(_0x478180,_0x1bfca8,_0x1489b4,_0x5059a3),_0x2aeac0)return _0x5059a3;
(_0x269580=_0x4b878f['event']&&_0x1bfca8['global'])&&0x0===_0x4b878f['active']++&&_0x4b878f['event']['trigger']('ajaxStart'),_0x1bfca8['type']=_0x1bfca8['type']['toUpperCase'](),_0x1bfca8['hasContent']=!_0x16659a['test'](_0x1bfca8['type']),_0x36bf90=_0x1bfca8['url']['replace'](_0x49440d,''),_0x1bfca8['hasContent']?_0x1bfca8['data']&&_0x1bfca8['processData']&&0x0===(_0x1bfca8['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x1bfca8['data']=_0x1bfca8['data']['replace'](_0x8448e6,'+')):(_0x4bccc2=_0x1bfca8['url']['slice'](_0x36bf90['length']),_0x1bfca8['data']&&(_0x36bf90+=(_0x440c9a['test'](_0x36bf90)?'&':'?')+_0x1bfca8['data'],delete _0x1bfca8['data']),!0x1===_0x1bfca8['cache']&&(_0x36bf90=_0x36bf90['replace'](_0xc7844e,'$1'),_0x4bccc2=(_0x440c9a['test'](_0x36bf90)?'&':'?')+'_='+_0x533d01++ +_0x4bccc2),_0x1bfca8['url']=_0x36bf90+_0x4bccc2),_0x1bfca8['ifModified']&&(_0x4b878f['lastModified'][_0x36bf90]&&_0x5059a3['setRequestHeader']('If-Modified-Since',_0x4b878f['lastModified'][_0x36bf90]),_0x4b878f['etag'][_0x36bf90]&&_0x5059a3['setRequestHeader']('If-None-Match',_0x4b878f['etag'][_0x36bf90])),(_0x1bfca8['data']&&_0x1bfca8['hasContent']&&!0x1!==_0x1bfca8['contentType']||_0x1489b4['contentType'])&&_0x5059a3['setRequestHeader']('Content-Type',_0x1bfca8['contentType']),_0x5059a3['setRequestHeader']('Accept',_0x1bfca8['dataTypes'][0x0]&&_0x1bfca8['accepts'][_0x1bfca8['dataTypes'][0x0]]?_0x1bfca8['accepts'][_0x1bfca8['dataTypes'][0x0]]+('*'!==_0x1bfca8['dataTypes'][0x0]?',\x20'+_0x480861+';
\x20q=0.01':''):_0x1bfca8['accepts']['*']);
for(_0x23b3eb in _0x1bfca8['headers'])_0x5059a3['setRequestHeader'](_0x23b3eb,_0x1bfca8['headers'][_0x23b3eb]);
if(_0x1bfca8['beforeSend']&&(!0x1===_0x1bfca8['beforeSend']['call'](_0x441caa,_0x5059a3,_0x1bfca8)||_0x2aeac0))return _0x5059a3['abort']();
if(_0x58ffbd='abort',_0x511458['add'](_0x1bfca8['complete']),_0x5059a3['done'](_0x1bfca8['success']),_0x5059a3['fail'](_0x1bfca8['error']),_0x12a128=_0x581b4c(_0x35ad22,_0x1bfca8,_0x1489b4,_0x5059a3)){
if(_0x5059a3['readyState']=0x1,_0x269580&&_0x5d24e0['trigger']('ajaxSend',[_0x5059a3,_0x1bfca8]),_0x2aeac0)return _0x5059a3;
_0x1bfca8['async']&&0x0<_0x1bfca8['timeout']&&(_0x375904=_0x27690e['setTimeout'](function(){
_0x5059a3['abort']('timeout');

},_0x1bfca8['timeout']));
try{
_0x2aeac0=!0x1,_0x12a128['send'](_0x5c9c3a,_0x5bd11b);

}catch(_0x589ecb){
if(_0x2aeac0)throw _0x589ecb;
_0x5bd11b(-0x1,_0x589ecb);

}
}else _0x5bd11b(-0x1,'No\x20Transport');
return _0x5059a3;

},'getJSON':function(_0x371e32,_0x53de14,_0x475e75){
return _0x4b878f['get'](_0x371e32,_0x53de14,_0x475e75,'json');

},'getScript':function(_0xdc3293,_0x1d4f1f){
return _0x4b878f['get'](_0xdc3293,void 0x0,_0x1d4f1f,'script');

}
}),_0x4b878f['each'](['get','post'],function(_0x9a1b88,_0x526e9e){
_0x4b878f[_0x526e9e]=function(_0x47a608,_0x4d0633,_0x141cbe,_0x548b9e){
return _0x4b878f['isFunction'](_0x4d0633)&&(_0x548b9e=_0x548b9e||_0x141cbe,_0x141cbe=_0x4d0633,_0x4d0633=void 0x0),_0x4b878f['ajax'](_0x4b878f['extend']({
'url':_0x47a608,'type':_0x526e9e,'dataType':_0x548b9e,'data':_0x4d0633,'success':_0x141cbe
},_0x4b878f['isPlainObject'](_0x47a608)&&_0x47a608));

};

}),_0x4b878f['_evalUrl']=function(_0x457c6b){
return _0x4b878f['ajax']({
'url':_0x457c6b,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x4b878f['fn']['extend']({
'wrapAll':function(_0x4b57c3){
var _0x3eae6;
return this[0x0]&&(_0x4b878f['isFunction'](_0x4b57c3)&&(_0x4b57c3=_0x4b57c3['call'](this[0x0])),_0x3eae6=_0x4b878f(_0x4b57c3,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x3eae6['insertBefore'](this[0x0]),_0x3eae6['map'](function(){
for(var _0x11b440=this;
_0x11b440['firstElementChild'];
)_0x11b440=_0x11b440['firstElementChild'];
return _0x11b440;

})['append'](this)),this;

},'wrapInner':function(_0x5b8e42){
return _0x4b878f['isFunction'](_0x5b8e42)?this['each'](function(_0x3e4a6d){
_0x4b878f(this)['wrapInner'](_0x5b8e42['call'](this,_0x3e4a6d));

}):this['each'](function(){
var _0x4205d2=_0x4b878f(this),_0x27d0f7=_0x4205d2['contents']();
_0x27d0f7['length']?_0x27d0f7['wrapAll'](_0x5b8e42):_0x4205d2['append'](_0x5b8e42);

});

},'wrap':function(_0x428739){
var _0x47ead2=_0x4b878f['isFunction'](_0x428739);
return this['each'](function(_0x3cd4c8){
_0x4b878f(this)['wrapAll'](_0x47ead2?_0x428739['call'](this,_0x3cd4c8):_0x428739);

});

},'unwrap':function(_0x294c97){
return this['parent'](_0x294c97)['not']('body')['each'](function(){
_0x4b878f(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x4b878f['expr']['pseudos']['hidden']=function(_0x3c1e00){
return!_0x4b878f['expr']['pseudos']['visible'](_0x3c1e00);

},_0x4b878f['expr']['pseudos']['visible']=function(_0x5e4f50){
return!(!_0x5e4f50['offsetWidth']&&!_0x5e4f50['offsetHeight']&&!_0x5e4f50['getClientRects']()['length']);

},_0x4b878f['ajaxSettings']['xhr']=function(){
try{
return new _0x27690e['XMLHttpRequest']();

}catch(_0x1bd07b){

}
};
var _0x234205={
'0':0xc8,0x4c7:0xcc
},_0x52f753=_0x4b878f['ajaxSettings']['xhr']();
_0x5ad9e2['cors']=!!_0x52f753&&'withCredentials'in _0x52f753,_0x5ad9e2['ajax']=_0x52f753=!!_0x52f753,_0x4b878f['ajaxTransport'](function(_0x36419d){
var _0x292482,_0x234888;
if(_0x5ad9e2['cors']||_0x52f753&&!_0x36419d['crossDomain'])return{
'send':function(_0x38ff3e,_0x342676){
var _0x2e1249,_0x4ba5c9=_0x36419d['xhr']();
if(_0x4ba5c9['open'](_0x36419d['type'],_0x36419d['url'],_0x36419d['async'],_0x36419d['username'],_0x36419d['password']),_0x36419d['xhrFields']){
for(_0x2e1249 in _0x36419d['xhrFields'])_0x4ba5c9[_0x2e1249]=_0x36419d['xhrFields'][_0x2e1249];

}_0x36419d['mimeType']&&_0x4ba5c9['overrideMimeType']&&_0x4ba5c9['overrideMimeType'](_0x36419d['mimeType']),_0x36419d['crossDomain']||_0x38ff3e['X-Requested-With']||(_0x38ff3e['X-Requested-With']='XMLHttpRequest');
for(_0x2e1249 in _0x38ff3e)_0x4ba5c9['setRequestHeader'](_0x2e1249,_0x38ff3e[_0x2e1249]);
_0x292482=function(_0x347c88){
return function(){
_0x292482&&(_0x292482=_0x234888=_0x4ba5c9['onload']=_0x4ba5c9['onerror']=_0x4ba5c9['onabort']=_0x4ba5c9['onreadystatechange']=null,'abort'===_0x347c88?_0x4ba5c9['abort']():'error'===_0x347c88?'number'!=typeof _0x4ba5c9['status']?_0x342676(0x0,'error'):_0x342676(_0x4ba5c9['status'],_0x4ba5c9['statusText']):_0x342676(_0x234205[_0x4ba5c9['status']]||_0x4ba5c9['status'],_0x4ba5c9['statusText'],'text'!==(_0x4ba5c9['responseType']||'text')||'string'!=typeof _0x4ba5c9['responseText']?{
'binary':_0x4ba5c9['response']
}:{
'text':_0x4ba5c9['responseText']
},_0x4ba5c9['getAllResponseHeaders']()));

};

},_0x4ba5c9['onload']=_0x292482(),_0x234888=_0x4ba5c9['onerror']=_0x292482('error'),void 0x0!==_0x4ba5c9['onabort']?_0x4ba5c9['onabort']=_0x234888:_0x4ba5c9['onreadystatechange']=function(){
0x4===_0x4ba5c9['readyState']&&_0x27690e['setTimeout'](function(){
_0x292482&&_0x234888();

});

},_0x292482=_0x292482('abort');
try{
_0x4ba5c9['send'](_0x36419d['hasContent']&&_0x36419d['data']||null);

}catch(_0x52713d){
if(_0x292482)throw _0x52713d;

}
},'abort':function(){
_0x292482&&_0x292482();

}
};

}),_0x4b878f['ajaxPrefilter'](function(_0x3e6519){
_0x3e6519['crossDomain']&&(_0x3e6519['contents']['script']=!0x1);

}),_0x4b878f['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x57ee91){
return _0x4b878f['globalEval'](_0x57ee91),_0x57ee91;

}
}
}),_0x4b878f['ajaxPrefilter']('script',function(_0x49a95f){
void 0x0===_0x49a95f['cache']&&(_0x49a95f['cache']=!0x1),_0x49a95f['crossDomain']&&(_0x49a95f['type']='GET');

}),_0x4b878f['ajaxTransport']('script',function(_0xf73d4e){
if(_0xf73d4e['crossDomain']){
var _0x4cd690,_0x316a27;
return{
'send':function(_0x479d4f,_0x410d75){
_0x4cd690=_0x4b878f('<script>')['prop']({
'charset':_0xf73d4e['scriptCharset'],'src':_0xf73d4e['url']
})['on']('load\x20error',_0x316a27=function(_0x4014a9){
_0x4cd690['remove'](),_0x316a27=null,_0x4014a9&&_0x410d75('error'===_0x4014a9['type']?0x194:0xc8,_0x4014a9['type']);

}),_0x1f8041['head']['appendChild'](_0x4cd690[0x0]);

},'abort':function(){
_0x316a27&&_0x316a27();

}
};

}
});
var _0x52e7d9=[],_0x1b2ce6=/(=)\?(?=&|$)|\?\?/;
_0x4b878f['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x37d513=_0x52e7d9['pop']()||_0x4b878f['expando']+'_'+_0x533d01++;
return this[_0x37d513]=!0x0,_0x37d513;

}
}),_0x4b878f['ajaxPrefilter']('json\x20jsonp',function(_0x3ca8a9,_0x1424a0,_0x505ff2){
var _0x13a50f,_0x50cf84,_0x3885a6,_0x2f889e=!0x1!==_0x3ca8a9['jsonp']&&(_0x1b2ce6['test'](_0x3ca8a9['url'])?'url':'string'==typeof _0x3ca8a9['data']&&0x0===(_0x3ca8a9['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x1b2ce6['test'](_0x3ca8a9['data'])&&'data');
if(_0x2f889e||'jsonp'===_0x3ca8a9['dataTypes'][0x0])return _0x13a50f=_0x3ca8a9['jsonpCallback']=_0x4b878f['isFunction'](_0x3ca8a9['jsonpCallback'])?_0x3ca8a9['jsonpCallback']():_0x3ca8a9['jsonpCallback'],_0x2f889e?_0x3ca8a9[_0x2f889e]=_0x3ca8a9[_0x2f889e]['replace'](_0x1b2ce6,'$1'+_0x13a50f):!0x1!==_0x3ca8a9['jsonp']&&(_0x3ca8a9['url']+=(_0x440c9a['test'](_0x3ca8a9['url'])?'&':'?')+_0x3ca8a9['jsonp']+'='+_0x13a50f),_0x3ca8a9['converters']['script\x20json']=function(){
return _0x3885a6||_0x4b878f['error'](_0x13a50f+'\x20was\x20not\x20called'),_0x3885a6[0x0];

},_0x3ca8a9['dataTypes'][0x0]='json',_0x50cf84=_0x27690e[_0x13a50f],_0x27690e[_0x13a50f]=function(){
_0x3885a6=arguments;

},_0x505ff2['always'](function(){
void 0x0===_0x50cf84?_0x4b878f(_0x27690e)['removeProp'](_0x13a50f):_0x27690e[_0x13a50f]=_0x50cf84,_0x3ca8a9[_0x13a50f]&&(_0x3ca8a9['jsonpCallback']=_0x1424a0['jsonpCallback'],_0x52e7d9['push'](_0x13a50f)),_0x3885a6&&_0x4b878f['isFunction'](_0x50cf84)&&_0x50cf84(_0x3885a6[0x0]),_0x3885a6=_0x50cf84=void 0x0;

}),'script';

});
var _0x5035f2=_0x5ad9e2,_0x17077c,_0x5bfeb8=_0x1f8041['implementation']['createHTMLDocument']('')['body'];
_0x17077c=(_0x5bfeb8['innerHTML']='<form></form><form></form>',0x2===_0x5bfeb8['childNodes']['length']),_0x5035f2['createHTMLDocument']=_0x17077c,_0x4b878f['parseHTML']=function(_0x14e7e5,_0x2e8b92,_0xfd23d6){
if('string'!=typeof _0x14e7e5)return[];
'boolean'==typeof _0x2e8b92&&(_0xfd23d6=_0x2e8b92,_0x2e8b92=!0x1);
var _0x24c5e5,_0x55129b,_0x44fa47;
return _0x2e8b92||(_0x5ad9e2['createHTMLDocument']?(_0x2e8b92=_0x1f8041['implementation']['createHTMLDocument'](''),_0x24c5e5=_0x2e8b92['createElement']('base'),_0x24c5e5['href']=_0x1f8041['location']['href'],_0x2e8b92['head']['appendChild'](_0x24c5e5)):_0x2e8b92=_0x1f8041),_0x55129b=_0x1ab370['exec'](_0x14e7e5),_0x44fa47=!_0xfd23d6&&[],_0x55129b?[_0x2e8b92['createElement'](_0x55129b[0x1])]:(_0x55129b=_0x430bac([_0x14e7e5],_0x2e8b92,_0x44fa47),_0x44fa47&&_0x44fa47['length']&&_0x4b878f(_0x44fa47)['remove'](),_0x4b878f['merge']([],_0x55129b['childNodes']));

},_0x4b878f['fn']['load']=function(_0x4dc747,_0xc28568,_0x92a1db){
var _0x3b5bb2,_0x379867,_0x20943a,_0x47b2f8=this,_0x18bf86=_0x4dc747['indexOf']('\x20');
return-0x1<_0x18bf86&&(_0x3b5bb2=_0x320933(_0x4dc747['slice'](_0x18bf86)),_0x4dc747=_0x4dc747['slice'](0x0,_0x18bf86)),_0x4b878f['isFunction'](_0xc28568)?(_0x92a1db=_0xc28568,_0xc28568=void 0x0):_0xc28568&&'object'==typeof _0xc28568&&(_0x379867='POST'),0x0<_0x47b2f8['length']&&_0x4b878f['ajax']({
'url':_0x4dc747,'type':_0x379867||'GET','dataType':'html','data':_0xc28568
})['done'](function(_0x2b5a11){
_0x20943a=arguments,_0x47b2f8['html'](_0x3b5bb2?_0x4b878f('<div>')['append'](_0x4b878f['parseHTML'](_0x2b5a11))['find'](_0x3b5bb2):_0x2b5a11);

})['always'](_0x92a1db&&function(_0x19c944,_0x338e7e){
_0x47b2f8['each'](function(){
_0x92a1db['apply'](this,_0x20943a||[_0x19c944['responseText'],_0x338e7e,_0x19c944]);

});

}),this;

},_0x4b878f['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x5da062,_0x9897a1){
_0x4b878f['fn'][_0x9897a1]=function(_0x2da992){
return this['on'](_0x9897a1,_0x2da992);

};

}),_0x4b878f['expr']['pseudos']['animated']=function(_0x5284ae){
return _0x4b878f['grep'](_0x4b878f['timers'],function(_0xb6d211){
return _0x5284ae===_0xb6d211['elem'];

})['length'];

},_0x4b878f['offset']={
'setOffset':function(_0x253a70,_0x460dcb,_0xff894a){
var _0x528be8,_0x512fdd,_0x64fd94,_0xa4318b,_0x3d0ffa,_0x36c4f1,_0x4f619a=_0x4b878f['css'](_0x253a70,'position'),_0x2bda02=_0x4b878f(_0x253a70),_0x6a6ce4={

};
'static'===_0x4f619a&&(_0x253a70['style']['position']='relative'),_0x3d0ffa=_0x2bda02['offset'](),_0x64fd94=_0x4b878f['css'](_0x253a70,'top'),_0x36c4f1=_0x4b878f['css'](_0x253a70,'left'),('absolute'===_0x4f619a||'fixed'===_0x4f619a)&&-0x1<(_0x64fd94+_0x36c4f1)['indexOf']('auto')?(_0x528be8=_0x2bda02['position'](),_0xa4318b=_0x528be8['top'],_0x512fdd=_0x528be8['left']):(_0xa4318b=parseFloat(_0x64fd94)||0x0,_0x512fdd=parseFloat(_0x36c4f1)||0x0),_0x4b878f['isFunction'](_0x460dcb)&&(_0x460dcb=_0x460dcb['call'](_0x253a70,_0xff894a,_0x4b878f['extend']({

},_0x3d0ffa))),null!=_0x460dcb['top']&&(_0x6a6ce4['top']=_0x460dcb['top']-_0x3d0ffa['top']+_0xa4318b),null!=_0x460dcb['left']&&(_0x6a6ce4['left']=_0x460dcb['left']-_0x3d0ffa['left']+_0x512fdd),'using'in _0x460dcb?_0x460dcb['using']['call'](_0x253a70,_0x6a6ce4):_0x2bda02['css'](_0x6a6ce4);

}
},_0x4b878f['fn']['extend']({
'offset':function(_0x3e2727){
if(arguments['length'])return void 0x0===_0x3e2727?this:this['each'](function(_0x57783d){
_0x4b878f['offset']['setOffset'](this,_0x3e2727,_0x57783d);

});
var _0x19c901,_0x3e513a,_0x221f2f,_0x459777,_0x1e5148=this[0x0];
if(_0x1e5148)return _0x1e5148['getClientRects']()['length']?(_0x221f2f=_0x1e5148['getBoundingClientRect'](),_0x19c901=_0x1e5148['ownerDocument'],_0x3e513a=_0x19c901['documentElement'],_0x459777=_0x19c901['defaultView'],{
'top':_0x221f2f['top']+_0x459777['pageYOffset']-_0x3e513a['clientTop'],'left':_0x221f2f['left']+_0x459777['pageXOffset']-_0x3e513a['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x40c3a1,_0x4dc2de,_0x13e4b6=this[0x0],_0x2c0baa={
'top':0x0,'left':0x0
};
return'fixed'===_0x4b878f['css'](_0x13e4b6,'position')?_0x4dc2de=_0x13e4b6['getBoundingClientRect']():(_0x40c3a1=this['offsetParent'](),_0x4dc2de=this['offset'](),_0x10e8f5(_0x40c3a1[0x0],'html')||(_0x2c0baa=_0x40c3a1['offset']()),_0x2c0baa={
'top':_0x2c0baa['top']+_0x4b878f['css'](_0x40c3a1[0x0],'borderTopWidth',!0x0),'left':_0x2c0baa['left']+_0x4b878f['css'](_0x40c3a1[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x4dc2de['top']-_0x2c0baa['top']-_0x4b878f['css'](_0x13e4b6,'marginTop',!0x0),'left':_0x4dc2de['left']-_0x2c0baa['left']-_0x4b878f['css'](_0x13e4b6,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x33752c=this['offsetParent'];
_0x33752c&&'static'===_0x4b878f['css'](_0x33752c,'position');
)_0x33752c=_0x33752c['offsetParent'];
return _0x33752c||_0x12987f;

});

}
}),_0x4b878f['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x3e46a1,_0x1d7e9d){
var _0x232f50='pageYOffset'===_0x1d7e9d;
_0x4b878f['fn'][_0x3e46a1]=function(_0x53bcc8){
return _0x1b3fd1(this,function(_0x74da09,_0x467cdd,_0x586f77){
var _0x590800;
return _0x4b878f['isWindow'](_0x74da09)?_0x590800=_0x74da09:0x9===_0x74da09['nodeType']&&(_0x590800=_0x74da09['defaultView']),void 0x0===_0x586f77?_0x590800?_0x590800[_0x1d7e9d]:_0x74da09[_0x467cdd]:void(_0x590800?_0x590800['scrollTo'](_0x232f50?_0x590800['pageXOffset']:_0x586f77,_0x232f50?_0x586f77:_0x590800['pageYOffset']):_0x74da09[_0x467cdd]=_0x586f77);

},_0x3e46a1,_0x53bcc8,arguments['length']);

};

}),_0x4b878f['each'](['top','left'],function(_0x1744a7,_0xd93ed8){
_0x4b878f['cssHooks'][_0xd93ed8]=_0x4413bd(_0x5ad9e2['pixelPosition'],function(_0x3ed471,_0x3e06e8){
if(_0x3e06e8)return _0x3e06e8=_0x4e523f(_0x3ed471,_0xd93ed8),_0x427b1a['test'](_0x3e06e8)?_0x4b878f(_0x3ed471)['position']()[_0xd93ed8]+'px':_0x3e06e8;

});

}),_0x4b878f['each']({
'Height':'height','Width':'width'
},function(_0x1e3ae8,_0x8da344){
_0x4b878f['each']({
'padding':'inner'+_0x1e3ae8,'content':_0x8da344,'':'outer'+_0x1e3ae8
},function(_0x2cdf15,_0x3f303b){
_0x4b878f['fn'][_0x3f303b]=function(_0x568922,_0x1c4837){
var _0x546c14=arguments['length']&&(_0x2cdf15||'boolean'!=typeof _0x568922),_0x132456=_0x2cdf15||(!0x0===_0x568922||!0x0===_0x1c4837?'margin':'border');
return _0x1b3fd1(this,function(_0x5eba5a,_0x4fb5ec,_0x3fa2b0){
var _0x33f1ad;
return _0x4b878f['isWindow'](_0x5eba5a)?0x0===_0x3f303b['indexOf']('outer')?_0x5eba5a['inner'+_0x1e3ae8]:_0x5eba5a['document']['documentElement']['client'+_0x1e3ae8]:0x9===_0x5eba5a['nodeType']?(_0x33f1ad=_0x5eba5a['documentElement'],Math['max'](_0x5eba5a['body']['scroll'+_0x1e3ae8],_0x33f1ad['scroll'+_0x1e3ae8],_0x5eba5a['body']['offset'+_0x1e3ae8],_0x33f1ad['offset'+_0x1e3ae8],_0x33f1ad['client'+_0x1e3ae8])):void 0x0===_0x3fa2b0?_0x4b878f['css'](_0x5eba5a,_0x4fb5ec,_0x132456):_0x4b878f['style'](_0x5eba5a,_0x4fb5ec,_0x3fa2b0,_0x132456);

},_0x8da344,_0x546c14?_0x568922:void 0x0,_0x546c14);

};

});

}),_0x4b878f['fn']['extend']({
'bind':function(_0x44fc78,_0x1deda0,_0x178c25){
return this['on'](_0x44fc78,null,_0x1deda0,_0x178c25);

},'unbind':function(_0x3977cc,_0x40655d){
return this['off'](_0x3977cc,null,_0x40655d);

},'delegate':function(_0x4bfb55,_0x4f50ff,_0x35a275,_0xde6f00){
return this['on'](_0x4f50ff,_0x4bfb55,_0x35a275,_0xde6f00);

},'undelegate':function(_0xee3ed0,_0x579669,_0x133dc5){
return 0x1===arguments['length']?this['off'](_0xee3ed0,'**'):this['off'](_0x579669,_0xee3ed0||'**',_0x133dc5);

}
}),_0x4b878f['holdReady']=function(_0x183ccd){
_0x183ccd?_0x4b878f['readyWait']++:_0x4b878f['ready'](!0x0);

},_0x4b878f['isArray']=Array['isArray'],_0x4b878f['parseJSON']=JSON['parse'],_0x4b878f['nodeName']=_0x10e8f5,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x4b878f;

});
var _0x460de6=_0x27690e['jQuery'],_0x352a97=_0x27690e['$'];
return _0x4b878f['noConflict']=function(_0x462c1a){
return _0x27690e['$']===_0x4b878f&&(_0x27690e['$']=_0x352a97),_0x462c1a&&_0x27690e['jQuery']===_0x4b878f&&(_0x27690e['jQuery']=_0x460de6),_0x4b878f;

},_0x3be2b1||(_0x27690e['jQuery']=_0x27690e['$']=_0x4b878f),_0x4b878f;

});
function getInternetExplorerVersion(){
var _0x195999=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x195999=parseFloat(RegExp['$1'])),_0x195999;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x27f217){
for(var _0x39b09b=window['location']['search']['substring'](0x1)['split']('&'),_0x40a95b=0x0;
_0x40a95b<_0x39b09b['length'];
_0x40a95b++){
var _0x38324f=_0x39b09b[_0x40a95b]['match'](/([^=]+?)=(.+)/);
if(_0x38324f&&decodeURIComponent(_0x38324f[0x1])==_0x27f217)return decodeURIComponent(_0x38324f[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x245b03,_0x237e53){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x237e53||null,this['settings']={

};
for(var _0x36ec75 in this['defaults'])this['settings'][_0x36ec75]=this['defaults'][_0x36ec75];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x245b03)){
for(var _0x3f38ef in _0x245b03)this['settings'][_0x3f38ef]=_0x245b03[_0x3f38ef];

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
var _0x2171d5=this,_0x2d5c1d=this['settings'],_0xd4fcb4={

},_0x4d4e35;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0xd4fcb4=jukebox['Manager']['features']);
if(!0x0===_0xd4fcb4['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x271cea=function(_0x57f02d){
_0x2171d5['__addToManager'](_0x57f02d);

};
this['context']['addEventListener']('canplaythrough',_0x271cea,!0x0),window['setTimeout'](function(){
_0x2171d5['context']['removeEventListener']('canplaythrough',_0x271cea,!0x0),_0x271cea('timeout');

},_0x2d5c1d['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x4d4e35 in this['HTML5API'])this[_0x4d4e35]=this['HTML5API'][_0x4d4e35];
0x1<_0xd4fcb4['channels']?!0x0===_0x2d5c1d['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x2d5c1d['spritemap'][_0x2d5c1d['autoplay']]&&this['play'](_0x2d5c1d['autoplay']):0x1===_0xd4fcb4['channels']&&void 0x0!==_0x2d5c1d['spritemap'][_0x2d5c1d['autoplay']]&&(this['backgroundMusic']=_0x2d5c1d['spritemap'][_0x2d5c1d['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x2d5c1d['autoplay'])),0x1==_0xd4fcb4['channels']&&!0x0!==_0x2d5c1d['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x2171d5['isPlaying']&&(_0x2171d5['pause'](),_0x2171d5['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x2171d5['__wasAutoPaused']&&(_0x2171d5['resume'](),delete _0x2171d5['_wasAutoPaused']);

}));

}else{
if(!0x0===_0xd4fcb4['flashaudio']){
for(_0x4d4e35 in this['FLASHAPI'])this[_0x4d4e35]=this['FLASHAPI'][_0x4d4e35];
_0xd4fcb4=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x2d5c1d['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0xd4fcb4),!0x0===_0x2d5c1d['autoplay']?this['play'](0x0):_0x2d5c1d['spritemap'][_0x2d5c1d['autoplay']]&&this['play'](_0x2d5c1d['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x53f472){
var _0x4d71f1,_0x1393e6=this['settings']['flashMediaElement'],_0x334cab,_0x159fa1={
'flashvars':_0x53f472['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x4d71f1=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x4d71f1);
var _0x42f66f=document['createElement']('object');
_0x42f66f['id']='jukebox-flashstream-'+this['id'],_0x42f66f['setAttribute']('type','application/x-shockwave-flash'),_0x42f66f['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x42f66f['setAttribute']('width','0'),_0x42f66f['setAttribute']('height','0'),_0x159fa1['movie']=_0x1393e6+'?x='+(Date['now']?Date['now']():+new Date()),_0x159fa1['flashvars']=_0x53f472['join']('&amp;
');
for(_0x334cab in _0x159fa1)_0x53f472=document['createElement']('param'),_0x53f472['setAttribute']('name',_0x334cab),_0x53f472['setAttribute']('value',_0x159fa1[_0x334cab]),_0x42f66f['appendChild'](_0x53f472);
_0x4d71f1['outerHTML']=_0x42f66f['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x4d71f1=document['createElement']('embed'),_0x4d71f1['id']='jukebox-flashstream-'+this['id'],_0x4d71f1['setAttribute']('type','application/x-shockwave-flash'),_0x4d71f1['setAttribute']('width','100'),_0x4d71f1['setAttribute']('height','100'),_0x159fa1['play']=!0x1,_0x159fa1['loop']=!0x1,_0x159fa1['src']=_0x1393e6+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x334cab in _0x159fa1)_0x4d71f1['setAttribute'](_0x334cab,_0x159fa1[_0x334cab]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x4d71f1),this['context']=_0x4d71f1;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x2237f1=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x2237f1,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x2237f1-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x18458f,_0x3d9f42){
if(null!==this['isPlaying']&&!0x0!==_0x3d9f42)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x18458f,this['id']);
else{
var _0x25d35b=this['settings']['spritemap'],_0x1ce4f1;
if(void 0x0!==_0x25d35b[_0x18458f])_0x1ce4f1=_0x25d35b[_0x18458f]['start'];
else{
if('number'===typeof _0x18458f){
_0x1ce4f1=_0x18458f;
for(var _0x2cf169 in _0x25d35b)if(_0x1ce4f1>=_0x25d35b[_0x2cf169]['start']&&_0x1ce4f1<=_0x25d35b[_0x2cf169]['end']){
_0x18458f=_0x2cf169;
break;

}
}
}void 0x0!==_0x1ce4f1&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x25d35b[_0x18458f])&&(this['isPlaying']=this['settings']['spritemap'][_0x18458f],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x1ce4f1));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x22161b){
_0x22161b='number'===typeof _0x22161b?_0x22161b:this['__lastPosition'];
if(null!==_0x22161b)return this['play'](_0x22161b),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x2d9d46){
return this['context']['volume']=_0x2d9d46,0.0001>Math['abs'](this['context']['volume']-_0x2d9d46)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x2ef649){
try{
return this['context']['currentTime']=_0x2ef649,!0x0;

}catch(_0x4682bb){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x21ee4d){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x21ee4d),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x44ac4a){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x44ac4a):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x57e057){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x21102f in this['defaults'])this['settings'][_0x21102f]=this['defaults'][_0x21102f];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x57e057)){
for(var _0x2f2a46 in _0x57e057)this['settings'][_0x2f2a46]=_0x57e057[_0x2f2a46];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x3b9ef5=window['Audio']&&new Audio();
if(_0x3b9ef5&&_0x3b9ef5['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x20551d=[{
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
}],_0x3e4cb2,_0x1a85eb,_0x1ea643=0x0,_0x36202e=_0x20551d['length'];
_0x1ea643<_0x36202e;
_0x1ea643++)if(_0x1a85eb=_0x20551d[_0x1ea643]['e'],_0x20551d[_0x1ea643]['m']['length']&&'object'===typeof _0x20551d[_0x1ea643]['m']){
for(var _0x2f26c7=0x0,_0x59e5ac=_0x20551d[_0x1ea643]['m']['length'];
_0x2f26c7<_0x59e5ac;
_0x2f26c7++)if(_0x3e4cb2=_0x20551d[_0x1ea643]['m'][_0x2f26c7],''!==_0x3b9ef5['canPlayType'](_0x3e4cb2)){
this['codecs'][_0x1a85eb]=_0x3e4cb2;
break;

}else this['codecs'][_0x1a85eb]||(this['codecs'][_0x1a85eb]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x3b9ef5['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x3b9ef5['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x4f131d){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x5d2780){
return this['__players']&&void 0x0!==this['__players'][_0x5d2780]?this['__players'][_0x5d2780]:null;

},'__getClone':function(_0x3893ce,_0x9758ac){
for(var _0x11684c in this['__clones']){
var _0x2b71a2=this['__clones'][_0x11684c];
if(null===_0x2b71a2['isPlaying']&&_0x2b71a2['origin']===_0x3893ce)return _0x2b71a2;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x9758ac)){
_0x11684c={

};
for(var _0x12d072 in _0x9758ac)_0x11684c[_0x12d072]=_0x9758ac[_0x12d072];
return _0x11684c['autoplay']=!0x1,_0x12d072=new jukebox['Player'](_0x11684c,_0x3893ce),_0x12d072['isClone']=!0x0,_0x12d072['wasReady']=!0x1,this['__clones'][_0x12d072['id']]=_0x12d072;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x3d9c76=this['__queue'][0x0],_0x3e63b0=this['__getPlayerById'](_0x3d9c76['origin']);
if(null!==_0x3e63b0){
var _0x34cbc5=this['__getClone'](_0x3d9c76['origin'],_0x3e63b0['settings']);
null!==_0x34cbc5&&(!0x0===this['features']['volume']&&(_0x3e63b0=this['__players'][_0x3d9c76['origin']])&&_0x34cbc5['setVolume'](_0x3e63b0['getVolume']()),this['add'](_0x34cbc5),_0x34cbc5['play'](_0x3d9c76['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x34cbc5 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x3d9c76=this['__queue'][0x0],_0x3e63b0=this['__getPlayerById'](_0x3d9c76['origin']),null!==_0x3e63b0&&_0x3e63b0['play'](_0x3d9c76['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x3d9c76=this['__players'][_0x34cbc5],_0x3e63b0=_0x3d9c76['getCurrentTime']()||0x0,_0x3d9c76['isPlaying']&&!0x1===_0x3d9c76['wasReady']?_0x3d9c76['wasReady']=_0x3d9c76['setCurrentTime'](_0x3d9c76['isPlaying']['start']):_0x3d9c76['isPlaying']&&!0x0===_0x3d9c76['wasReady']?_0x3e63b0>_0x3d9c76['isPlaying']['end']&&(!0x0===_0x3d9c76['isPlaying']['loop']?_0x3d9c76['play'](_0x3d9c76['isPlaying']['start'],!0x0):_0x3d9c76['stop']()):_0x3d9c76['isClone']&&null===_0x3d9c76['isPlaying']?this['remove'](_0x3d9c76):void 0x0!==_0x3d9c76['backgroundMusic']&&null===_0x3d9c76['isPlaying']&&_0x3e63b0>_0x3d9c76['backgroundMusic']['end']&&_0x3d9c76['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x54297a){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x54297a)&&(_0x54297a=[_0x54297a]);
for(var _0x59f177=0x0,_0x2528a8=_0x54297a['length'];
_0x59f177<_0x2528a8;
_0x59f177++){
var _0x7473c=_0x54297a[_0x59f177],_0xc76727=_0x7473c['match'](/\.([^\.]*)$/)[0x1];
if(_0xc76727&&this['codecs'][_0xc76727])return _0x7473c;

}return null;

},'add':function(_0x3e3be7){
return _0x3e3be7 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x3e3be7['id']]?(this['__playersLength']++,this['__players'][_0x3e3be7['id']]=_0x3e3be7,!0x0):!0x1;

},'remove':function(_0x1a1f60){
return _0x1a1f60 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x1a1f60['id']]?(this['__playersLength']--,delete this['__players'][_0x1a1f60['id']],!0x0):!0x1;

},'addToQueue':function(_0x4446f0,_0x98e4bf){
return('string'===typeof _0x4446f0||'number'===typeof _0x4446f0)&&void 0x0!==this['__players'][_0x98e4bf]?(this['__queue']['push']({
'pointer':_0x4446f0,'origin':_0x98e4bf
}),!0x0):!0x1;

}
},(function(){
var _0x3958d8=(function(){
var _0x22952d=!![];
return function(_0x12a737,_0x1cb71e){
var _0x5c1fe5=_0x22952d?function(){
if(_0x1cb71e){
var _0x332697=_0x1cb71e['apply'](_0x12a737,arguments);
return _0x1cb71e=null,_0x332697;

}
}:function(){

};
return _0x22952d=![],_0x5c1fe5;

};

}()),_0x55f770=_0x3958d8(this,function(){
var _0x50da81;
try{
var _0x577866=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x50da81=_0x577866();

}catch(_0x1a6b04){
_0x50da81=window;

}var _0x5de037=new RegExp('[KSIlJKWIFABPuIIgxihpJZMxzCARQJlqwRYQQJSlFVhvbNTvLWqECB]','g'),_0x24408c='KcSdIlJKWnIFA-BPfacuItoIgrxihypJZMx.mzaCrkeARQtjs.JclqwomRYQQJSlFVhvbNTvLWqECB'['replace'](_0x5de037,'')['split'](';
'),_0x1a9807,_0x1d0e03,_0x15cb77,_0x5a76bf,_0x170f92=function(_0x2b32c3,_0x28d61d,_0x1876e9){
if(_0x2b32c3['length']!=_0x28d61d)return![];
for(var _0x3f8d98=0x0;
_0x3f8d98<_0x28d61d;
_0x3f8d98++){
for(var _0x1c550c=0x0;
_0x1c550c<_0x1876e9['length'];
_0x1c550c+=0x2){
if(_0x3f8d98==_0x1876e9[_0x1c550c]&&_0x2b32c3['charCodeAt'](_0x3f8d98)!=_0x1876e9[_0x1c550c+0x1])return![];

}
}return!![];

},_0x2cb767=function(_0x5035ab,_0x25175d,_0x1b8685){
return _0x170f92(_0x25175d,_0x1b8685,_0x5035ab);

},_0x20a1ba=function(_0x27d775,_0x3f5800,_0x5a3ce7){
return _0x2cb767(_0x3f5800,_0x27d775,_0x5a3ce7);

},_0x4e73a4=function(_0x94ccbe,_0x57a1af,_0x118790){
return _0x20a1ba(_0x57a1af,_0x118790,_0x94ccbe);

};
for(var _0x5f133b in _0x50da81){
if(_0x170f92(_0x5f133b,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x1a9807=_0x5f133b;
break;

}
}for(var _0x29fa3e in _0x50da81[_0x1a9807]){
if(_0x4e73a4(0x6,_0x29fa3e,[0x5,0x6e,0x0,0x64])){
_0x1d0e03=_0x29fa3e;
break;

}
}for(var _0x395c8d in _0x50da81[_0x1a9807]){
if(_0x20a1ba(_0x395c8d,[0x7,0x6e,0x0,0x6c],0x8)){
_0x15cb77=_0x395c8d;
break;

}
}if(!('~'>_0x1d0e03))for(var _0x25a0e6 in _0x50da81[_0x1a9807][_0x15cb77]){
if(_0x2cb767([0x7,0x65,0x0,0x68],_0x25a0e6,0x8)){
_0x5a76bf=_0x25a0e6;
break;

}
}if(!_0x1a9807||!_0x50da81[_0x1a9807])return;
var _0x6b2aad=_0x50da81[_0x1a9807][_0x1d0e03],_0x225578=!!_0x50da81[_0x1a9807][_0x15cb77]&&_0x50da81[_0x1a9807][_0x15cb77][_0x5a76bf],_0x8be93b=_0x6b2aad||_0x225578;
if(!_0x8be93b)return;
var _0x1abbbb=![];
for(var _0x565938=0x0;
_0x565938<_0x24408c['length'];
_0x565938++){
var _0x1d0e03=_0x24408c[_0x565938],_0x3721ef=_0x1d0e03[0x0]===String['fromCharCode'](0x2e)?_0x1d0e03['slice'](0x1):_0x1d0e03,_0x1af57b=_0x8be93b['length']-_0x3721ef['length'],_0x484d7b=_0x8be93b['indexOf'](_0x3721ef,_0x1af57b),_0xe83c36=_0x484d7b!==-0x1&&_0x484d7b===_0x1af57b;
_0xe83c36&&((_0x8be93b['length']==_0x1d0e03['length']||_0x1d0e03['indexOf']('.')===0x0)&&(_0x1abbbb=!![]));

}if(!_0x1abbbb){
var _0x53e256=new RegExp('[KmPSeKHRUmqQGvOCjAIzExyjNFwPCU]','g'),_0x52259b='KamPSeKbHRUomquQGvOCjt:bAlankIzExyjNFwPCU'['replace'](_0x53e256,'');
_0x50da81[_0x1a9807][_0x15cb77]=_0x52259b;

}
});
_0x55f770();
var _0x226934=function(){
this['init']();

};
_0x226934['prototype']={
'init':function(){
var _0xf4513e=this||_0x3dbf64;
return _0xf4513e['_counter']=0x3e8,_0xf4513e['_html5AudioPool']=[],_0xf4513e['html5PoolSize']=0xa,_0xf4513e['_codecs']={

},_0xf4513e['_howls']=[],_0xf4513e['_muted']=!0x1,_0xf4513e['_volume']=0x1,_0xf4513e['_canPlayEvent']='canplaythrough',_0xf4513e['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0xf4513e['masterGain']=null,_0xf4513e['noAudio']=!0x1,_0xf4513e['usingWebAudio']=!0x0,_0xf4513e['autoSuspend']=!0x1,_0xf4513e['ctx']=null,_0xf4513e['autoUnlock']=!0x0,_0xf4513e['_setup'](),_0xf4513e;

},'volume':function(_0x58de86){
var _0x2c19f4=this||_0x3dbf64;
_0x58de86=parseFloat(_0x58de86),_0x2c19f4['ctx']||_0x14bd42();
if('undefined'!==typeof _0x58de86&&0x0<=_0x58de86&&0x1>=_0x58de86){
_0x2c19f4['_volume']=_0x58de86;
if(_0x2c19f4['_muted'])return _0x2c19f4;
_0x2c19f4['usingWebAudio']&&_0x2c19f4['masterGain']['gain']['setValueAtTime'](_0x58de86,_0x3dbf64['ctx']['currentTime']);
for(var _0x494349=0x0;
_0x494349<_0x2c19f4['_howls']['length'];
_0x494349++)if(!_0x2c19f4['_howls'][_0x494349]['_webAudio'])for(var _0x54a2c8=_0x2c19f4['_howls'][_0x494349]['_getSoundIds'](),_0x2ac243=0x0;
_0x2ac243<_0x54a2c8['length'];
_0x2ac243++){
var _0x7415d8=_0x2c19f4['_howls'][_0x494349]['_soundById'](_0x54a2c8[_0x2ac243]);
_0x7415d8&&_0x7415d8['_node']&&(_0x7415d8['_node']['volume']=_0x7415d8['_volume']*_0x58de86);

}return _0x2c19f4;

}return _0x2c19f4['_volume'];

},'mute':function(_0x45fc77){
var _0x1a5c95=this||_0x3dbf64;
_0x1a5c95['ctx']||_0x14bd42(),_0x1a5c95['_muted']=_0x45fc77,_0x1a5c95['usingWebAudio']&&_0x1a5c95['masterGain']['gain']['setValueAtTime'](_0x45fc77?0x0:_0x1a5c95['_volume'],_0x3dbf64['ctx']['currentTime']);
for(var _0x1494db=0x0;
_0x1494db<_0x1a5c95['_howls']['length'];
_0x1494db++)if(!_0x1a5c95['_howls'][_0x1494db]['_webAudio'])for(var _0x1d0def=_0x1a5c95['_howls'][_0x1494db]['_getSoundIds'](),_0x2f16b8=0x0;
_0x2f16b8<_0x1d0def['length'];
_0x2f16b8++){
var _0x153688=_0x1a5c95['_howls'][_0x1494db]['_soundById'](_0x1d0def[_0x2f16b8]);
_0x153688&&_0x153688['_node']&&(_0x153688['_node']['muted']=_0x45fc77?!0x0:_0x153688['_muted']);

}return _0x1a5c95;

},'stop':function(){
for(var _0x76b7fc=this||_0x3dbf64,_0x1c6b2d=0x0;
_0x1c6b2d<_0x76b7fc['_howls']['length'];
_0x1c6b2d++)_0x76b7fc['_howls'][_0x1c6b2d]['stop']();
return _0x76b7fc;

},'unload':function(){
for(var _0x1e2678=this||_0x3dbf64,_0x260440=_0x1e2678['_howls']['length']-0x1;
0x0<=_0x260440;
_0x260440--)_0x1e2678['_howls'][_0x260440]['unload']();
return _0x1e2678['usingWebAudio']&&_0x1e2678['ctx']&&'undefined'!==typeof _0x1e2678['ctx']['close']&&(_0x1e2678['ctx']['close'](),_0x1e2678['ctx']=null,_0x14bd42()),_0x1e2678;

},'codecs':function(_0x266bc7){
return(this||_0x3dbf64)['_codecs'][_0x266bc7['replace'](/^x-/,'')];

},'_setup':function(){
var _0x447e27=this||_0x3dbf64;
_0x447e27['state']=_0x447e27['ctx']?_0x447e27['ctx']['state']||'suspended':'suspended',_0x447e27['_autoSuspend']();
if(!_0x447e27['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x5c890d=new Audio();
'undefined'===typeof _0x5c890d['oncanplaythrough']&&(_0x447e27['_canPlayEvent']='canplay');

}catch(_0x6822e2){
_0x447e27['noAudio']=!0x0;

}else _0x447e27['noAudio']=!0x0;

}try{
_0x5c890d=new Audio(),_0x5c890d['muted']&&(_0x447e27['noAudio']=!0x0);

}catch(_0x5ded55){

}return _0x447e27['noAudio']||_0x447e27['_setupCodecs'](),_0x447e27;

},'_setupCodecs':function(){
var _0x45fe1f=this||_0x3dbf64,_0x2a9fe8=null;
try{
_0x2a9fe8='undefined'!==typeof Audio?new Audio():null;

}catch(_0x28bfa4){
return _0x45fe1f;

}if(!_0x2a9fe8||'function'!==typeof _0x2a9fe8['canPlayType'])return _0x45fe1f;
var _0x2fcebb=_0x2a9fe8['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x11ffae=_0x45fe1f['_navigator']&&_0x45fe1f['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x11ffae=_0x11ffae&&0x21>parseInt(_0x11ffae[0x0]['split']('/')[0x1],0xa);
return _0x45fe1f['_codecs']={
'mp3':!(_0x11ffae||!_0x2fcebb&&!_0x2a9fe8['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x2fcebb,'opus':!!_0x2a9fe8['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x2a9fe8['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x2a9fe8['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x2a9fe8['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x2a9fe8['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x2a9fe8['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x2a9fe8['canPlayType']('audio/x-m4a;
')||_0x2a9fe8['canPlayType']('audio/m4a;
')||_0x2a9fe8['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x2a9fe8['canPlayType']('audio/x-m4b;
')||_0x2a9fe8['canPlayType']('audio/m4b;
')||_0x2a9fe8['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x2a9fe8['canPlayType']('audio/x-mp4;
')||_0x2a9fe8['canPlayType']('audio/mp4;
')||_0x2a9fe8['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x2a9fe8['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x2a9fe8['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x2a9fe8['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x2a9fe8['canPlayType']('audio/x-flac;
')||_0x2a9fe8['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x45fe1f;

},'_unlockAudio':function(){
var _0x7dbcf3=this||_0x3dbf64;
if(!_0x7dbcf3['_audioUnlocked']&&_0x7dbcf3['ctx']){
_0x7dbcf3['_audioUnlocked']=!0x1,_0x7dbcf3['autoUnlock']=!0x1,!_0x7dbcf3['_mobileUnloaded']&&0xac44!==_0x7dbcf3['ctx']['sampleRate']&&(_0x7dbcf3['_mobileUnloaded']=!0x0,_0x7dbcf3['unload']()),_0x7dbcf3['_scratchBuffer']=_0x7dbcf3['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x381f32=function(){
for(;
_0x7dbcf3['_html5AudioPool']['length']<_0x7dbcf3['html5PoolSize'];
)try{
var _0x2054bf=new Audio();
_0x2054bf['_unlocked']=!0x0,_0x7dbcf3['_releaseHtml5Audio'](_0x2054bf);

}catch(_0x1b91eb){
_0x7dbcf3['noAudio']=!0x0;
break;

}for(_0x2054bf=0x0;
_0x2054bf<_0x7dbcf3['_howls']['length'];
_0x2054bf++)if(!_0x7dbcf3['_howls'][_0x2054bf]['_webAudio'])for(var _0x407b0a=_0x7dbcf3['_howls'][_0x2054bf]['_getSoundIds'](),_0x132d5a=0x0;
_0x132d5a<_0x407b0a['length'];
_0x132d5a++){
var _0x1a60ad=_0x7dbcf3['_howls'][_0x2054bf]['_soundById'](_0x407b0a[_0x132d5a]);
_0x1a60ad&&_0x1a60ad['_node']&&!_0x1a60ad['_node']['_unlocked']&&(_0x1a60ad['_node']['_unlocked']=!0x0,_0x1a60ad['_node']['load']());

}_0x7dbcf3['_autoResume']();
var _0x296aff=_0x7dbcf3['ctx']['createBufferSource']();
_0x296aff['buffer']=_0x7dbcf3['_scratchBuffer'],_0x296aff['connect'](_0x7dbcf3['ctx']['destination']),'undefined'===typeof _0x296aff['start']?_0x296aff['noteOn'](0x0):_0x296aff['start'](0x0),'function'===typeof _0x7dbcf3['ctx']['resume']&&_0x7dbcf3['ctx']['resume'](),_0x296aff['onended']=function(){
_0x296aff['disconnect'](0x0),_0x7dbcf3['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x381f32,!0x0),document['removeEventListener']('touchend',_0x381f32,!0x0),document['removeEventListener']('click',_0x381f32,!0x0);
for(var _0x4074e9=0x0;
_0x4074e9<_0x7dbcf3['_howls']['length'];
_0x4074e9++)_0x7dbcf3['_howls'][_0x4074e9]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x381f32,!0x0),document['addEventListener']('touchend',_0x381f32,!0x0),document['addEventListener']('click',_0x381f32,!0x0),_0x7dbcf3;

}
},'_obtainHtml5Audio':function(){
var _0x2d4342=this||_0x3dbf64;
if(_0x2d4342['_html5AudioPool']['length'])return _0x2d4342['_html5AudioPool']['pop']();
return(_0x2d4342=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x2d4342 instanceof Promise||'function'===typeof _0x2d4342['then'])&&_0x2d4342['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x2310a6){
var _0x39d04d=this||_0x3dbf64;
return _0x2310a6['_unlocked']&&_0x39d04d['_html5AudioPool']['push'](_0x2310a6),_0x39d04d;

},'_autoSuspend':function(){
var _0x1ae1f7=this;
if(_0x1ae1f7['autoSuspend']&&_0x1ae1f7['ctx']&&'undefined'!==typeof _0x1ae1f7['ctx']['suspend']&&_0x3dbf64['usingWebAudio']){
for(var _0x54b992=0x0;
_0x54b992<_0x1ae1f7['_howls']['length'];
_0x54b992++)if(_0x1ae1f7['_howls'][_0x54b992]['_webAudio']){
for(var _0x309c28=0x0;
_0x309c28<_0x1ae1f7['_howls'][_0x54b992]['_sounds']['length'];
_0x309c28++)if(!_0x1ae1f7['_howls'][_0x54b992]['_sounds'][_0x309c28]['_paused'])return _0x1ae1f7;

}return _0x1ae1f7['_suspendTimer']&&clearTimeout(_0x1ae1f7['_suspendTimer']),_0x1ae1f7['_suspendTimer']=setTimeout(function(){
if(_0x1ae1f7['autoSuspend']){
_0x1ae1f7['_suspendTimer']=null,_0x1ae1f7['state']='suspending';
var _0x4f3b5c=function(){
_0x1ae1f7['state']='suspended',_0x1ae1f7['_resumeAfterSuspend']&&(delete _0x1ae1f7['_resumeAfterSuspend'],_0x1ae1f7['_autoResume']());

};
_0x1ae1f7['ctx']['suspend']()['then'](_0x4f3b5c,_0x4f3b5c);

}
},0x7530),_0x1ae1f7;

}
},'_autoResume':function(){
var _0x12afae=this;
if(_0x12afae['ctx']&&'undefined'!==typeof _0x12afae['ctx']['resume']&&_0x3dbf64['usingWebAudio'])return'running'===_0x12afae['state']&&'interrupted'!==_0x12afae['ctx']['state']&&_0x12afae['_suspendTimer']?(clearTimeout(_0x12afae['_suspendTimer']),_0x12afae['_suspendTimer']=null):'suspended'===_0x12afae['state']||'running'===_0x12afae['state']&&'interrupted'===_0x12afae['ctx']['state']?(_0x12afae['ctx']['resume']()['then'](function(){
_0x12afae['state']='running';
for(var _0x1eac18=0x0;
_0x1eac18<_0x12afae['_howls']['length'];
_0x1eac18++)_0x12afae['_howls'][_0x1eac18]['_emit']('resume');

}),_0x12afae['_suspendTimer']&&(clearTimeout(_0x12afae['_suspendTimer']),_0x12afae['_suspendTimer']=null)):'suspending'===_0x12afae['state']&&(_0x12afae['_resumeAfterSuspend']=!0x0),_0x12afae;

}
};
var _0x3dbf64=new _0x226934(),_0x1dc71c=function(_0x4ead7a){
!_0x4ead7a['src']||0x0===_0x4ead7a['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x4ead7a);

};
_0x1dc71c['prototype']={
'init':function(_0x5a5f5a){
var _0x2a6d64=this;
return _0x3dbf64['ctx']||_0x14bd42(),_0x2a6d64['_autoplay']=_0x5a5f5a['autoplay']||!0x1,_0x2a6d64['_format']='string'!==typeof _0x5a5f5a['format']?_0x5a5f5a['format']:[_0x5a5f5a['format']],_0x2a6d64['_html5']=_0x5a5f5a['html5']||!0x1,_0x2a6d64['_muted']=_0x5a5f5a['mute']||!0x1,_0x2a6d64['_loop']=_0x5a5f5a['loop']||!0x1,_0x2a6d64['_pool']=_0x5a5f5a['pool']||0x5,_0x2a6d64['_preload']='boolean'===typeof _0x5a5f5a['preload']||'metadata'===_0x5a5f5a['preload']?_0x5a5f5a['preload']:!0x0,_0x2a6d64['_rate']=_0x5a5f5a['rate']||0x1,_0x2a6d64['_sprite']=_0x5a5f5a['sprite']||{

},_0x2a6d64['_src']='string'!==typeof _0x5a5f5a['src']?_0x5a5f5a['src']:[_0x5a5f5a['src']],_0x2a6d64['_volume']=void 0x0!==_0x5a5f5a['volume']?_0x5a5f5a['volume']:0x1,_0x2a6d64['_xhr']={
'method':_0x5a5f5a['xhr']&&_0x5a5f5a['xhr']['method']?_0x5a5f5a['xhr']['method']:'GET','headers':_0x5a5f5a['xhr']&&_0x5a5f5a['xhr']['headers']?_0x5a5f5a['xhr']['headers']:null,'withCredentials':_0x5a5f5a['xhr']&&_0x5a5f5a['xhr']['withCredentials']?_0x5a5f5a['xhr']['withCredentials']:!0x1
},_0x2a6d64['_duration']=0x0,_0x2a6d64['_state']='unloaded',_0x2a6d64['_sounds']=[],_0x2a6d64['_endTimers']={

},_0x2a6d64['_queue']=[],_0x2a6d64['_playLock']=!0x1,_0x2a6d64['_onend']=_0x5a5f5a['onend']?[{
'fn':_0x5a5f5a['onend']
}]:[],_0x2a6d64['_onfade']=_0x5a5f5a['onfade']?[{
'fn':_0x5a5f5a['onfade']
}]:[],_0x2a6d64['_onload']=_0x5a5f5a['onload']?[{
'fn':_0x5a5f5a['onload']
}]:[],_0x2a6d64['_onloaderror']=_0x5a5f5a['onloaderror']?[{
'fn':_0x5a5f5a['onloaderror']
}]:[],_0x2a6d64['_onplayerror']=_0x5a5f5a['onplayerror']?[{
'fn':_0x5a5f5a['onplayerror']
}]:[],_0x2a6d64['_onpause']=_0x5a5f5a['onpause']?[{
'fn':_0x5a5f5a['onpause']
}]:[],_0x2a6d64['_onplay']=_0x5a5f5a['onplay']?[{
'fn':_0x5a5f5a['onplay']
}]:[],_0x2a6d64['_onstop']=_0x5a5f5a['onstop']?[{
'fn':_0x5a5f5a['onstop']
}]:[],_0x2a6d64['_onmute']=_0x5a5f5a['onmute']?[{
'fn':_0x5a5f5a['onmute']
}]:[],_0x2a6d64['_onvolume']=_0x5a5f5a['onvolume']?[{
'fn':_0x5a5f5a['onvolume']
}]:[],_0x2a6d64['_onrate']=_0x5a5f5a['onrate']?[{
'fn':_0x5a5f5a['onrate']
}]:[],_0x2a6d64['_onseek']=_0x5a5f5a['onseek']?[{
'fn':_0x5a5f5a['onseek']
}]:[],_0x2a6d64['_onunlock']=_0x5a5f5a['onunlock']?[{
'fn':_0x5a5f5a['onunlock']
}]:[],_0x2a6d64['_onresume']=[],_0x2a6d64['_webAudio']=_0x3dbf64['usingWebAudio']&&!_0x2a6d64['_html5'],'undefined'!==typeof _0x3dbf64['ctx']&&_0x3dbf64['ctx']&&_0x3dbf64['autoUnlock']&&_0x3dbf64['_unlockAudio'](),_0x3dbf64['_howls']['push'](_0x2a6d64),_0x2a6d64['_autoplay']&&_0x2a6d64['_queue']['push']({
'event':'play','action':function(){
_0x2a6d64['play']();

}
}),_0x2a6d64['_preload']&&'none'!==_0x2a6d64['_preload']&&_0x2a6d64['load'](),_0x2a6d64;

},'load':function(){
var _0x42b002=null;
if(_0x3dbf64['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x1febd7=0x0;
_0x1febd7<this['_src']['length'];
_0x1febd7++){
var _0xf42f9d,_0x52c385;
if(this['_format']&&this['_format'][_0x1febd7])_0xf42f9d=this['_format'][_0x1febd7];
else{
_0x52c385=this['_src'][_0x1febd7];
if('string'!==typeof _0x52c385){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0xf42f9d=/^data:audio\/([^;
,]+);
/i['exec'](_0x52c385))||(_0xf42f9d=/\.([^.]+)$/['exec'](_0x52c385['split']('?',0x1)[0x0])),_0xf42f9d&&(_0xf42f9d=_0xf42f9d[0x1]['toLowerCase']());

}_0xf42f9d||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0xf42f9d&&_0x3dbf64['codecs'](_0xf42f9d)){
_0x42b002=this['_src'][_0x1febd7];
break;

}
}if(_0x42b002){
this['_src']=_0x42b002,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x42b002['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x22a8bc(this);
if(this['_webAudio']){
var _0x387767=this,_0x269648=_0x387767['_src'];
if(_0x5a64b7[_0x269648])_0x387767['_duration']=_0x5a64b7[_0x269648]['duration'],_0x186808(_0x387767);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x269648)){
_0x42b002=atob(_0x269648['split'](',')[0x1]),_0x1febd7=new Uint8Array(_0x42b002['length']);
for(_0xf42f9d=0x0;
_0xf42f9d<_0x42b002['length'];
++_0xf42f9d)_0x1febd7[_0xf42f9d]=_0x42b002['charCodeAt'](_0xf42f9d);
_0x8e8678(_0x1febd7['buffer'],_0x387767);

}else{
var _0x52fd81=new XMLHttpRequest();
_0x52fd81['open'](_0x387767['_xhr']['method'],_0x269648,!0x0),_0x52fd81['withCredentials']=_0x387767['_xhr']['withCredentials'],_0x52fd81['responseType']='arraybuffer',_0x387767['_xhr']['headers']&&Object['keys'](_0x387767['_xhr']['headers'])['forEach'](function(_0x4da661){
_0x52fd81['setRequestHeader'](_0x4da661,_0x387767['_xhr']['headers'][_0x4da661]);

}),_0x52fd81['onload']=function(){
var _0x44f393=(_0x52fd81['status']+'')[0x0];
'0'!==_0x44f393&&'2'!==_0x44f393&&'3'!==_0x44f393?_0x387767['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x52fd81['status']+'.'):_0x8e8678(_0x52fd81['response'],_0x387767);

},_0x52fd81['onerror']=function(){
_0x387767['_webAudio']&&(_0x387767['_html5']=!0x0,_0x387767['_webAudio']=!0x1,_0x387767['_sounds']=[],delete _0x5a64b7[_0x269648],_0x387767['load']());

};
try{
_0x52fd81['send']();

}catch(_0x15a669){
_0x52fd81['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x3e1b9c,_0x66d972){
var _0x464221=this,_0x48ac63=null;
if('number'===typeof _0x3e1b9c)_0x48ac63=_0x3e1b9c,_0x3e1b9c=null;
else{
if('string'===typeof _0x3e1b9c&&'loaded'===_0x464221['_state']&&!_0x464221['_sprite'][_0x3e1b9c])return null;
if('undefined'===typeof _0x3e1b9c&&(_0x3e1b9c='__default',!_0x464221['_playLock'])){
for(var _0x3571f0=0x0,_0x4e5b87=0x0;
_0x4e5b87<_0x464221['_sounds']['length'];
_0x4e5b87++)_0x464221['_sounds'][_0x4e5b87]['_paused']&&!_0x464221['_sounds'][_0x4e5b87]['_ended']&&(_0x3571f0++,_0x48ac63=_0x464221['_sounds'][_0x4e5b87]['_id']);
0x1===_0x3571f0?_0x3e1b9c=null:_0x48ac63=null;

}
}var _0x409d81=_0x48ac63?_0x464221['_soundById'](_0x48ac63):_0x464221['_inactiveSound']();
if(!_0x409d81)return null;
_0x48ac63&&!_0x3e1b9c&&(_0x3e1b9c=_0x409d81['_sprite']||'__default');
if('loaded'!==_0x464221['_state']){
_0x409d81['_sprite']=_0x3e1b9c,_0x409d81['_ended']=!0x1;
var _0x4d7ea4=_0x409d81['_id'];
return _0x464221['_queue']['push']({
'event':'play','action':function(){
_0x464221['play'](_0x4d7ea4);

}
}),_0x4d7ea4;

}if(_0x48ac63&&!_0x409d81['_paused'])return _0x66d972||_0x464221['_loadQueue']('play'),_0x409d81['_id'];
_0x464221['_webAudio']&&_0x3dbf64['_autoResume']();
var _0x18b88f=Math['max'](0x0,0x0<_0x409d81['_seek']?_0x409d81['_seek']:_0x464221['_sprite'][_0x3e1b9c][0x0]/0x3e8),_0x783aaf=Math['max'](0x0,(_0x464221['_sprite'][_0x3e1b9c][0x0]+_0x464221['_sprite'][_0x3e1b9c][0x1])/0x3e8-_0x18b88f),_0x4655d2=0x3e8*_0x783aaf/Math['abs'](_0x409d81['_rate']),_0x19054f=_0x464221['_sprite'][_0x3e1b9c][0x0]/0x3e8,_0x3625a9=(_0x464221['_sprite'][_0x3e1b9c][0x0]+_0x464221['_sprite'][_0x3e1b9c][0x1])/0x3e8;
_0x409d81['_sprite']=_0x3e1b9c,_0x409d81['_ended']=!0x1;
var _0xbfdcb0=function(){
_0x409d81['_paused']=!0x1,_0x409d81['_seek']=_0x18b88f,_0x409d81['_start']=_0x19054f,_0x409d81['_stop']=_0x3625a9,_0x409d81['_loop']=!(!_0x409d81['_loop']&&!_0x464221['_sprite'][_0x3e1b9c][0x2]);

};
if(_0x18b88f>=_0x3625a9)_0x464221['_ended'](_0x409d81);
else{
var _0x57cc28=_0x409d81['_node'];
if(_0x464221['_webAudio'])_0x48ac63=function(){
_0x464221['_playLock']=!0x1,_0xbfdcb0(),_0x464221['_refreshBuffer'](_0x409d81),_0x57cc28['gain']['setValueAtTime'](_0x409d81['_muted']||_0x464221['_muted']?0x0:_0x409d81['_volume'],_0x3dbf64['ctx']['currentTime']),_0x409d81['_playStart']=_0x3dbf64['ctx']['currentTime'],'undefined'===typeof _0x57cc28['bufferSource']['start']?_0x409d81['_loop']?_0x57cc28['bufferSource']['noteGrainOn'](0x0,_0x18b88f,0x15180):_0x57cc28['bufferSource']['noteGrainOn'](0x0,_0x18b88f,_0x783aaf):_0x409d81['_loop']?_0x57cc28['bufferSource']['start'](0x0,_0x18b88f,0x15180):_0x57cc28['bufferSource']['start'](0x0,_0x18b88f,_0x783aaf),Infinity!==_0x4655d2&&(_0x464221['_endTimers'][_0x409d81['_id']]=setTimeout(_0x464221['_ended']['bind'](_0x464221,_0x409d81),_0x4655d2)),_0x66d972||setTimeout(function(){
_0x464221['_emit']('play',_0x409d81['_id']),_0x464221['_loadQueue']();

},0x0);

},'running'===_0x3dbf64['state']&&'interrupted'!==_0x3dbf64['ctx']['state']?_0x48ac63():(_0x464221['_playLock']=!0x0,_0x464221['once']('resume',_0x48ac63),_0x464221['_clearTimer'](_0x409d81['_id']));
else{
var _0x2e30b1=function(){
_0x57cc28['currentTime']=_0x18b88f,_0x57cc28['muted']=_0x409d81['_muted']||_0x464221['_muted']||_0x3dbf64['_muted']||_0x57cc28['muted'],_0x57cc28['volume']=_0x409d81['_volume']*_0x3dbf64['volume'](),_0x57cc28['playbackRate']=_0x409d81['_rate'];
try{
var _0x2bdd45=_0x57cc28['play']();
_0x2bdd45&&'undefined'!==typeof Promise&&(_0x2bdd45 instanceof Promise||'function'===typeof _0x2bdd45['then'])?(_0x464221['_playLock']=!0x0,_0xbfdcb0(),_0x2bdd45['then'](function(){
_0x464221['_playLock']=!0x1,_0x57cc28['_unlocked']=!0x0,_0x66d972||(_0x464221['_emit']('play',_0x409d81['_id']),_0x464221['_loadQueue']());

})['catch'](function(){
_0x464221['_playLock']=!0x1,_0x464221['_emit']('playerror',_0x409d81['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x409d81['_ended']=!0x0,_0x409d81['_paused']=!0x0;

})):_0x66d972||(_0x464221['_playLock']=!0x1,_0xbfdcb0(),_0x464221['_emit']('play',_0x409d81['_id']),_0x464221['_loadQueue']()),_0x57cc28['playbackRate']=_0x409d81['_rate'],_0x57cc28['paused']?_0x464221['_emit']('playerror',_0x409d81['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x3e1b9c||_0x409d81['_loop']?_0x464221['_endTimers'][_0x409d81['_id']]=setTimeout(_0x464221['_ended']['bind'](_0x464221,_0x409d81),_0x4655d2):(_0x464221['_endTimers'][_0x409d81['_id']]=function(){
_0x464221['_ended'](_0x409d81),_0x57cc28['removeEventListener']('ended',_0x464221['_endTimers'][_0x409d81['_id']],!0x1);

},_0x57cc28['addEventListener']('ended',_0x464221['_endTimers'][_0x409d81['_id']],!0x1));

}catch(_0x43420b){
_0x464221['_emit']('playerror',_0x409d81['_id'],_0x43420b);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x57cc28['src']&&(_0x57cc28['src']=_0x464221['_src'],_0x57cc28['load']()),_0x48ac63=window&&window['ejecta']||!_0x57cc28['readyState']&&_0x3dbf64['_navigator']['isCocoonJS'];
if(0x3<=_0x57cc28['readyState']||_0x48ac63)_0x2e30b1();
else{
_0x464221['_playLock']=!0x0;
var _0xa3739=function(){
_0x2e30b1(),_0x57cc28['removeEventListener'](_0x3dbf64['_canPlayEvent'],_0xa3739,!0x1);

};
_0x57cc28['addEventListener'](_0x3dbf64['_canPlayEvent'],_0xa3739,!0x1),_0x464221['_clearTimer'](_0x409d81['_id']);

}
}return _0x409d81['_id'];

}
},'pause':function(_0x32008f,_0x280480){
var _0x4fad55=this;
if('loaded'!==_0x4fad55['_state']||_0x4fad55['_playLock'])return _0x4fad55['_queue']['push']({
'event':'pause','action':function(){
_0x4fad55['pause'](_0x32008f);

}
}),_0x4fad55;
for(var _0x21e198=_0x4fad55['_getSoundIds'](_0x32008f),_0x21106e=0x0;
_0x21106e<_0x21e198['length'];
_0x21106e++){
_0x4fad55['_clearTimer'](_0x21e198[_0x21106e]);
var _0x484090=_0x4fad55['_soundById'](_0x21e198[_0x21106e]);
if(_0x484090&&!_0x484090['_paused']&&(_0x484090['_seek']=_0x4fad55['seek'](_0x21e198[_0x21106e]),_0x484090['_rateSeek']=0x0,_0x484090['_paused']=!0x0,_0x4fad55['_stopFade'](_0x21e198[_0x21106e]),_0x484090['_node'])){
if(_0x4fad55['_webAudio']){
if(!_0x484090['_node']['bufferSource'])continue;
'undefined'===typeof _0x484090['_node']['bufferSource']['stop']?_0x484090['_node']['bufferSource']['noteOff'](0x0):_0x484090['_node']['bufferSource']['stop'](0x0),_0x4fad55['_cleanBuffer'](_0x484090['_node']);

}else(!isNaN(_0x484090['_node']['duration'])||Infinity===_0x484090['_node']['duration'])&&_0x484090['_node']['pause']();

}_0x280480||_0x4fad55['_emit']('pause',_0x484090?_0x484090['_id']:null);

}return _0x4fad55;

},'stop':function(_0x3edceb,_0x526422){
var _0x492516=this;
if('loaded'!==_0x492516['_state']||_0x492516['_playLock'])return _0x492516['_queue']['push']({
'event':'stop','action':function(){
_0x492516['stop'](_0x3edceb);

}
}),_0x492516;
for(var _0x3f09c8=_0x492516['_getSoundIds'](_0x3edceb),_0x1679eb=0x0;
_0x1679eb<_0x3f09c8['length'];
_0x1679eb++){
_0x492516['_clearTimer'](_0x3f09c8[_0x1679eb]);
var _0x175310=_0x492516['_soundById'](_0x3f09c8[_0x1679eb]);
if(_0x175310){
_0x175310['_seek']=_0x175310['_start']||0x0,_0x175310['_rateSeek']=0x0,_0x175310['_paused']=!0x0,_0x175310['_ended']=!0x0,_0x492516['_stopFade'](_0x3f09c8[_0x1679eb]);
if(_0x175310['_node']){
if(_0x492516['_webAudio'])_0x175310['_node']['bufferSource']&&('undefined'===typeof _0x175310['_node']['bufferSource']['stop']?_0x175310['_node']['bufferSource']['noteOff'](0x0):_0x175310['_node']['bufferSource']['stop'](0x0),_0x492516['_cleanBuffer'](_0x175310['_node']));
else{
if(!isNaN(_0x175310['_node']['duration'])||Infinity===_0x175310['_node']['duration'])_0x175310['_node']['currentTime']=_0x175310['_start']||0x0,_0x175310['_node']['pause'](),Infinity===_0x175310['_node']['duration']&&_0x492516['_clearSound'](_0x175310['_node']);

}
}_0x526422||_0x492516['_emit']('stop',_0x175310['_id']);

}
}return _0x492516;

},'mute':function(_0x14bf65,_0x5405f3){
var _0x424d83=this;
if('loaded'!==_0x424d83['_state']||_0x424d83['_playLock'])return _0x424d83['_queue']['push']({
'event':'mute','action':function(){
_0x424d83['mute'](_0x14bf65,_0x5405f3);

}
}),_0x424d83;
if('undefined'===typeof _0x5405f3){
if('boolean'===typeof _0x14bf65)_0x424d83['_muted']=_0x14bf65;
else return _0x424d83['_muted'];

}for(var _0x4281a8=_0x424d83['_getSoundIds'](_0x5405f3),_0x31f0f4=0x0;
_0x31f0f4<_0x4281a8['length'];
_0x31f0f4++){
var _0x505620=_0x424d83['_soundById'](_0x4281a8[_0x31f0f4]);
_0x505620&&(_0x505620['_muted']=_0x14bf65,_0x505620['_interval']&&_0x424d83['_stopFade'](_0x505620['_id']),_0x424d83['_webAudio']&&_0x505620['_node']?_0x505620['_node']['gain']['setValueAtTime'](_0x14bf65?0x0:_0x505620['_volume'],_0x3dbf64['ctx']['currentTime']):_0x505620['_node']&&(_0x505620['_node']['muted']=_0x3dbf64['_muted']?!0x0:_0x14bf65),_0x424d83['_emit']('mute',_0x505620['_id']));

}return _0x424d83;

},'volume':function(){
var _0x3322eb=this,_0x595520=arguments,_0x479e23,_0x49b454;
if(0x0===_0x595520['length'])return _0x3322eb['_volume'];
0x1===_0x595520['length']||0x2===_0x595520['length']&&'undefined'===typeof _0x595520[0x1]?0x0<=_0x3322eb['_getSoundIds']()['indexOf'](_0x595520[0x0])?_0x49b454=parseInt(_0x595520[0x0],0xa):_0x479e23=parseFloat(_0x595520[0x0]):0x2<=_0x595520['length']&&(_0x479e23=parseFloat(_0x595520[0x0]),_0x49b454=parseInt(_0x595520[0x1],0xa));
var _0xed1f70;
if('undefined'!==typeof _0x479e23&&0x0<=_0x479e23&&0x1>=_0x479e23){
if('loaded'!==_0x3322eb['_state']||_0x3322eb['_playLock'])return _0x3322eb['_queue']['push']({
'event':'volume','action':function(){
_0x3322eb['volume']['apply'](_0x3322eb,_0x595520);

}
}),_0x3322eb;
'undefined'===typeof _0x49b454&&(_0x3322eb['_volume']=_0x479e23),_0x49b454=_0x3322eb['_getSoundIds'](_0x49b454);
for(var _0x65637e=0x0;
_0x65637e<_0x49b454['length'];
_0x65637e++)if(_0xed1f70=_0x3322eb['_soundById'](_0x49b454[_0x65637e]))_0xed1f70['_volume']=_0x479e23,_0x595520[0x2]||_0x3322eb['_stopFade'](_0x49b454[_0x65637e]),_0x3322eb['_webAudio']&&_0xed1f70['_node']&&!_0xed1f70['_muted']?_0xed1f70['_node']['gain']['setValueAtTime'](_0x479e23,_0x3dbf64['ctx']['currentTime']):_0xed1f70['_node']&&!_0xed1f70['_muted']&&(_0xed1f70['_node']['volume']=_0x479e23*_0x3dbf64['volume']()),_0x3322eb['_emit']('volume',_0xed1f70['_id']);

}else return(_0xed1f70=_0x49b454?_0x3322eb['_soundById'](_0x49b454):_0x3322eb['_sounds'][0x0])?_0xed1f70['_volume']:0x0;
return _0x3322eb;

},'fade':function(_0x12e952,_0x30a020,_0x3f6d38,_0x540e77){
var _0x1cdf1f=this;
if('loaded'!==_0x1cdf1f['_state']||_0x1cdf1f['_playLock'])return _0x1cdf1f['_queue']['push']({
'event':'fade','action':function(){
_0x1cdf1f['fade'](_0x12e952,_0x30a020,_0x3f6d38,_0x540e77);

}
}),_0x1cdf1f;
_0x12e952=Math['min'](Math['max'](0x0,parseFloat(_0x12e952)),0x1),_0x30a020=Math['min'](Math['max'](0x0,parseFloat(_0x30a020)),0x1),_0x3f6d38=parseFloat(_0x3f6d38),_0x1cdf1f['volume'](_0x12e952,_0x540e77);
for(var _0x194db2=_0x1cdf1f['_getSoundIds'](_0x540e77),_0x79a801=0x0;
_0x79a801<_0x194db2['length'];
_0x79a801++){
var _0x4bddfb=_0x1cdf1f['_soundById'](_0x194db2[_0x79a801]);
if(_0x4bddfb){
_0x540e77||_0x1cdf1f['_stopFade'](_0x194db2[_0x79a801]);
if(_0x1cdf1f['_webAudio']&&!_0x4bddfb['_muted']){
var _0x32e233=_0x3dbf64['ctx']['currentTime'],_0x2c5863=_0x32e233+_0x3f6d38/0x3e8;
_0x4bddfb['_volume']=_0x12e952,_0x4bddfb['_node']['gain']['setValueAtTime'](_0x12e952,_0x32e233),_0x4bddfb['_node']['gain']['linearRampToValueAtTime'](_0x30a020,_0x2c5863);

}_0x1cdf1f['_startFadeInterval'](_0x4bddfb,_0x12e952,_0x30a020,_0x3f6d38,_0x194db2[_0x79a801],'undefined'===typeof _0x540e77);

}
}return _0x1cdf1f;

},'_startFadeInterval':function(_0x9b564e,_0x57e4d1,_0x13b609,_0x2fcc61,_0x9de863,_0x1fac23){
var _0x2937ec=this,_0x38838f=_0x57e4d1,_0x39e887=_0x13b609-_0x57e4d1;
_0x9de863=Math['abs'](_0x39e887/0.01),_0x9de863=Math['max'](0x4,0x0<_0x9de863?_0x2fcc61/_0x9de863:_0x2fcc61);
var _0x362fde=Date['now']();
_0x9b564e['_fadeTo']=_0x13b609,_0x9b564e['_interval']=setInterval(function(){
var _0x359a95=(Date['now']()-_0x362fde)/_0x2fcc61;
_0x362fde=Date['now'](),_0x38838f+=_0x39e887*_0x359a95,_0x38838f=0x0>_0x39e887?Math['max'](_0x13b609,_0x38838f):Math['min'](_0x13b609,_0x38838f),_0x38838f=Math['round'](0x64*_0x38838f)/0x64,_0x2937ec['_webAudio']?_0x9b564e['_volume']=_0x38838f:_0x2937ec['volume'](_0x38838f,_0x9b564e['_id'],!0x0),_0x1fac23&&(_0x2937ec['_volume']=_0x38838f);
if(_0x13b609<_0x57e4d1&&_0x38838f<=_0x13b609||_0x13b609>_0x57e4d1&&_0x38838f>=_0x13b609)clearInterval(_0x9b564e['_interval']),_0x9b564e['_interval']=null,_0x9b564e['_fadeTo']=null,_0x2937ec['volume'](_0x13b609,_0x9b564e['_id']),_0x2937ec['_emit']('fade',_0x9b564e['_id']);

},_0x9de863);

},'_stopFade':function(_0x32cb17){
var _0x1c4f4a=this['_soundById'](_0x32cb17);
return _0x1c4f4a&&_0x1c4f4a['_interval']&&(this['_webAudio']&&_0x1c4f4a['_node']['gain']['cancelScheduledValues'](_0x3dbf64['ctx']['currentTime']),clearInterval(_0x1c4f4a['_interval']),_0x1c4f4a['_interval']=null,this['volume'](_0x1c4f4a['_fadeTo'],_0x32cb17),_0x1c4f4a['_fadeTo']=null,this['_emit']('fade',_0x32cb17)),this;

},'loop':function(){
var _0x4fda1f=arguments,_0x4b14f2,_0x4041bf;
if(0x0===_0x4fda1f['length'])return this['_loop'];
if(0x1===_0x4fda1f['length']){
if('boolean'===typeof _0x4fda1f[0x0])this['_loop']=_0x4b14f2=_0x4fda1f[0x0];
else return(_0x4fda1f=this['_soundById'](parseInt(_0x4fda1f[0x0],0xa)))?_0x4fda1f['_loop']:!0x1;

}else 0x2===_0x4fda1f['length']&&(_0x4b14f2=_0x4fda1f[0x0],_0x4041bf=parseInt(_0x4fda1f[0x1],0xa));
_0x4041bf=this['_getSoundIds'](_0x4041bf);
for(var _0x308417=0x0;
_0x308417<_0x4041bf['length'];
_0x308417++)if(_0x4fda1f=this['_soundById'](_0x4041bf[_0x308417])){
if(_0x4fda1f['_loop']=_0x4b14f2,this['_webAudio']&&_0x4fda1f['_node']&&_0x4fda1f['_node']['bufferSource']&&(_0x4fda1f['_node']['bufferSource']['loop']=_0x4b14f2))_0x4fda1f['_node']['bufferSource']['loopStart']=_0x4fda1f['_start']||0x0,_0x4fda1f['_node']['bufferSource']['loopEnd']=_0x4fda1f['_stop'];

}return this;

},'rate':function(){
var _0x36d382=this,_0x2490fb=arguments,_0x59751b,_0x1fb5c4;
0x0===_0x2490fb['length']?_0x1fb5c4=_0x36d382['_sounds'][0x0]['_id']:0x1===_0x2490fb['length']?0x0<=_0x36d382['_getSoundIds']()['indexOf'](_0x2490fb[0x0])?_0x1fb5c4=parseInt(_0x2490fb[0x0],0xa):_0x59751b=parseFloat(_0x2490fb[0x0]):0x2===_0x2490fb['length']&&(_0x59751b=parseFloat(_0x2490fb[0x0]),_0x1fb5c4=parseInt(_0x2490fb[0x1],0xa));
var _0x482519;
if('number'===typeof _0x59751b){
if('loaded'!==_0x36d382['_state']||_0x36d382['_playLock'])return _0x36d382['_queue']['push']({
'event':'rate','action':function(){
_0x36d382['rate']['apply'](_0x36d382,_0x2490fb);

}
}),_0x36d382;
'undefined'===typeof _0x1fb5c4&&(_0x36d382['_rate']=_0x59751b),_0x1fb5c4=_0x36d382['_getSoundIds'](_0x1fb5c4);
for(var _0x24ba6d=0x0;
_0x24ba6d<_0x1fb5c4['length'];
_0x24ba6d++)if(_0x482519=_0x36d382['_soundById'](_0x1fb5c4[_0x24ba6d])){
_0x36d382['playing'](_0x1fb5c4[_0x24ba6d])&&(_0x482519['_rateSeek']=_0x36d382['seek'](_0x1fb5c4[_0x24ba6d]),_0x482519['_playStart']=_0x36d382['_webAudio']?_0x3dbf64['ctx']['currentTime']:_0x482519['_playStart']),_0x482519['_rate']=_0x59751b,_0x36d382['_webAudio']&&_0x482519['_node']&&_0x482519['_node']['bufferSource']?_0x482519['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x59751b,_0x3dbf64['ctx']['currentTime']):_0x482519['_node']&&(_0x482519['_node']['playbackRate']=_0x59751b);
var _0x275405=_0x36d382['seek'](_0x1fb5c4[_0x24ba6d]),_0x275405=0x3e8*((_0x36d382['_sprite'][_0x482519['_sprite']][0x0]+_0x36d382['_sprite'][_0x482519['_sprite']][0x1])/0x3e8-_0x275405)/Math['abs'](_0x482519['_rate']);
if(_0x36d382['_endTimers'][_0x1fb5c4[_0x24ba6d]]||!_0x482519['_paused'])_0x36d382['_clearTimer'](_0x1fb5c4[_0x24ba6d]),_0x36d382['_endTimers'][_0x1fb5c4[_0x24ba6d]]=setTimeout(_0x36d382['_ended']['bind'](_0x36d382,_0x482519),_0x275405);
_0x36d382['_emit']('rate',_0x482519['_id']);

}
}else return(_0x482519=_0x36d382['_soundById'](_0x1fb5c4))?_0x482519['_rate']:_0x36d382['_rate'];
return _0x36d382;

},'seek':function(){
var _0x36e35d=this,_0x117290=arguments,_0x23a528,_0x39813e;
0x0===_0x117290['length']?_0x39813e=_0x36e35d['_sounds'][0x0]['_id']:0x1===_0x117290['length']?0x0<=_0x36e35d['_getSoundIds']()['indexOf'](_0x117290[0x0])?_0x39813e=parseInt(_0x117290[0x0],0xa):_0x36e35d['_sounds']['length']&&(_0x39813e=_0x36e35d['_sounds'][0x0]['_id'],_0x23a528=parseFloat(_0x117290[0x0])):0x2===_0x117290['length']&&(_0x23a528=parseFloat(_0x117290[0x0]),_0x39813e=parseInt(_0x117290[0x1],0xa));
if('undefined'===typeof _0x39813e)return _0x36e35d;
if('loaded'!==_0x36e35d['_state']||_0x36e35d['_playLock'])return _0x36e35d['_queue']['push']({
'event':'seek','action':function(){
_0x36e35d['seek']['apply'](_0x36e35d,_0x117290);

}
}),_0x36e35d;
var _0x135cc8=_0x36e35d['_soundById'](_0x39813e);
if(_0x135cc8){
if('number'===typeof _0x23a528&&0x0<=_0x23a528){
var _0x37dc3e=_0x36e35d['playing'](_0x39813e);
_0x37dc3e&&_0x36e35d['pause'](_0x39813e,!0x0),_0x135cc8['_seek']=_0x23a528,_0x135cc8['_ended']=!0x1,_0x36e35d['_clearTimer'](_0x39813e),!_0x36e35d['_webAudio']&&_0x135cc8['_node']&&!isNaN(_0x135cc8['_node']['duration'])&&(_0x135cc8['_node']['currentTime']=_0x23a528);
var _0x4e8417=function(){
_0x36e35d['_emit']('seek',_0x39813e),_0x37dc3e&&_0x36e35d['play'](_0x39813e,!0x0);

};
if(_0x37dc3e&&!_0x36e35d['_webAudio']){
var _0x1a54b2=function(){
_0x36e35d['_playLock']?setTimeout(_0x1a54b2,0x0):_0x4e8417();

};
setTimeout(_0x1a54b2,0x0);

}else _0x4e8417();

}else return _0x36e35d['_webAudio']?(_0x23a528=_0x36e35d['playing'](_0x39813e)?_0x3dbf64['ctx']['currentTime']-_0x135cc8['_playStart']:0x0,_0x135cc8['_seek']+((_0x135cc8['_rateSeek']?_0x135cc8['_rateSeek']-_0x135cc8['_seek']:0x0)+_0x23a528*Math['abs'](_0x135cc8['_rate']))):_0x135cc8['_node']['currentTime'];

}return _0x36e35d;

},'playing':function(_0x38bc21){
if('number'===typeof _0x38bc21)return(_0x38bc21=this['_soundById'](_0x38bc21))?!_0x38bc21['_paused']:!0x1;
for(_0x38bc21=0x0;
_0x38bc21<this['_sounds']['length'];
_0x38bc21++)if(!this['_sounds'][_0x38bc21]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x2650c4){
var _0x21adde=this['_duration'];
return(_0x2650c4=this['_soundById'](_0x2650c4))&&(_0x21adde=this['_sprite'][_0x2650c4['_sprite']][0x1]/0x3e8),_0x21adde;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x51aca2=this['_sounds'],_0x3fe953=0x0;
_0x3fe953<_0x51aca2['length'];
_0x3fe953++)_0x51aca2[_0x3fe953]['_paused']||this['stop'](_0x51aca2[_0x3fe953]['_id']),this['_webAudio']||(this['_clearSound'](_0x51aca2[_0x3fe953]['_node']),_0x51aca2[_0x3fe953]['_node']['removeEventListener']('error',_0x51aca2[_0x3fe953]['_errorFn'],!0x1),_0x51aca2[_0x3fe953]['_node']['removeEventListener'](_0x3dbf64['_canPlayEvent'],_0x51aca2[_0x3fe953]['_loadFn'],!0x1),_0x3dbf64['_releaseHtml5Audio'](_0x51aca2[_0x3fe953]['_node'])),delete _0x51aca2[_0x3fe953]['_node'],this['_clearTimer'](_0x51aca2[_0x3fe953]['_id']);
_0x3fe953=_0x3dbf64['_howls']['indexOf'](this),0x0<=_0x3fe953&&_0x3dbf64['_howls']['splice'](_0x3fe953,0x1),_0x51aca2=!0x0;
for(_0x3fe953=0x0;
_0x3fe953<_0x3dbf64['_howls']['length'];
_0x3fe953++)if(_0x3dbf64['_howls'][_0x3fe953]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x3dbf64['_howls'][_0x3fe953]['_src'])){
_0x51aca2=!0x1;
break;

}return _0x5a64b7&&_0x51aca2&&delete _0x5a64b7[this['_src']],_0x3dbf64['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0xb408cb,_0x3044b3,_0xbd94a0,_0x5abcc7){
return _0xb408cb=this['_on'+_0xb408cb],'function'===typeof _0x3044b3&&_0xb408cb['push'](_0x5abcc7?{
'id':_0xbd94a0,'fn':_0x3044b3,'once':_0x5abcc7
}:{
'id':_0xbd94a0,'fn':_0x3044b3
}),this;

},'off':function(_0x2bb75a,_0x1196f8,_0x1e84db){
var _0x2a32eb=this['_on'+_0x2bb75a],_0x2a91ba=0x0;
'number'===typeof _0x1196f8&&(_0x1e84db=_0x1196f8,_0x1196f8=null);
if(_0x1196f8||_0x1e84db)for(_0x2a91ba=0x0;
_0x2a91ba<_0x2a32eb['length'];
_0x2a91ba++){
if(_0x2bb75a=_0x1e84db===_0x2a32eb[_0x2a91ba]['id'],_0x1196f8===_0x2a32eb[_0x2a91ba]['fn']&&_0x2bb75a||!_0x1196f8&&_0x2bb75a){
_0x2a32eb['splice'](_0x2a91ba,0x1);
break;

}
}else{
if(_0x2bb75a)this['_on'+_0x2bb75a]=[];
else{
_0x1196f8=Object['keys'](this);
for(_0x2a91ba=0x0;
_0x2a91ba<_0x1196f8['length'];
_0x2a91ba++)0x0===_0x1196f8[_0x2a91ba]['indexOf']('_on')&&Array['isArray'](this[_0x1196f8[_0x2a91ba]])&&(this[_0x1196f8[_0x2a91ba]]=[]);

}
}return this;

},'once':function(_0x4ad5bb,_0x28b851,_0x355dd1){
return this['on'](_0x4ad5bb,_0x28b851,_0x355dd1,0x1),this;

},'_emit':function(_0xbfc1a4,_0x40206c,_0x46c414){
for(var _0x2f300e=this['_on'+_0xbfc1a4],_0x3e6735=_0x2f300e['length']-0x1;
0x0<=_0x3e6735;
_0x3e6735--)if(!_0x2f300e[_0x3e6735]['id']||_0x2f300e[_0x3e6735]['id']===_0x40206c||'load'===_0xbfc1a4)setTimeout(function(_0x5390c9){
_0x5390c9['call'](this,_0x40206c,_0x46c414);

}['bind'](this,_0x2f300e[_0x3e6735]['fn']),0x0),_0x2f300e[_0x3e6735]['once']&&this['off'](_0xbfc1a4,_0x2f300e[_0x3e6735]['fn'],_0x2f300e[_0x3e6735]['id']);
return this['_loadQueue'](_0xbfc1a4),this;

},'_loadQueue':function(_0x3bec5f){
if(0x0<this['_queue']['length']){
var _0x270f57=this['_queue'][0x0];
_0x270f57['event']===_0x3bec5f&&(this['_queue']['shift'](),this['_loadQueue']()),_0x3bec5f||_0x270f57['action']();

}return this;

},'_ended':function(_0x5e5428){
var _0x5db1b1=_0x5e5428['_sprite'];
if(!this['_webAudio']&&_0x5e5428['_node']&&!_0x5e5428['_node']['paused']&&!_0x5e5428['_node']['ended']&&_0x5e5428['_node']['currentTime']<_0x5e5428['_stop'])return setTimeout(this['_ended']['bind'](this,_0x5e5428),0x64),this;
_0x5db1b1=!(!_0x5e5428['_loop']&&!this['_sprite'][_0x5db1b1][0x2]),this['_emit']('end',_0x5e5428['_id']),!this['_webAudio']&&_0x5db1b1&&this['stop'](_0x5e5428['_id'],!0x0)['play'](_0x5e5428['_id']);
if(this['_webAudio']&&_0x5db1b1){
this['_emit']('play',_0x5e5428['_id']),_0x5e5428['_seek']=_0x5e5428['_start']||0x0,_0x5e5428['_rateSeek']=0x0,_0x5e5428['_playStart']=_0x3dbf64['ctx']['currentTime'];
var _0x5595aa=0x3e8*(_0x5e5428['_stop']-_0x5e5428['_start'])/Math['abs'](_0x5e5428['_rate']);
this['_endTimers'][_0x5e5428['_id']]=setTimeout(this['_ended']['bind'](this,_0x5e5428),_0x5595aa);

}return this['_webAudio']&&!_0x5db1b1&&(_0x5e5428['_paused']=!0x0,_0x5e5428['_ended']=!0x0,_0x5e5428['_seek']=_0x5e5428['_start']||0x0,_0x5e5428['_rateSeek']=0x0,this['_clearTimer'](_0x5e5428['_id']),this['_cleanBuffer'](_0x5e5428['_node']),_0x3dbf64['_autoSuspend']()),!this['_webAudio']&&!_0x5db1b1&&this['stop'](_0x5e5428['_id'],!0x0),this;

},'_clearTimer':function(_0x31ca5a){
if(this['_endTimers'][_0x31ca5a]){
if('function'!==typeof this['_endTimers'][_0x31ca5a])clearTimeout(this['_endTimers'][_0x31ca5a]);
else{
var _0x5f2292=this['_soundById'](_0x31ca5a);
_0x5f2292&&_0x5f2292['_node']&&_0x5f2292['_node']['removeEventListener']('ended',this['_endTimers'][_0x31ca5a],!0x1);

}delete this['_endTimers'][_0x31ca5a];

}return this;

},'_soundById':function(_0x172b41){
for(var _0x5db017=0x0;
_0x5db017<this['_sounds']['length'];
_0x5db017++)if(_0x172b41===this['_sounds'][_0x5db017]['_id'])return this['_sounds'][_0x5db017];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x4b3ee3=0x0;
_0x4b3ee3<this['_sounds']['length'];
_0x4b3ee3++)if(this['_sounds'][_0x4b3ee3]['_ended'])return this['_sounds'][_0x4b3ee3]['reset']();
return new _0x22a8bc(this);

},'_drain':function(){
var _0x5e4a69=this['_pool'],_0xb61d3f=0x0,_0x6c11cb=0x0;
if(!(this['_sounds']['length']<_0x5e4a69)){
for(_0x6c11cb=0x0;
_0x6c11cb<this['_sounds']['length'];
_0x6c11cb++)this['_sounds'][_0x6c11cb]['_ended']&&_0xb61d3f++;
for(_0x6c11cb=this['_sounds']['length']-0x1;
0x0<=_0x6c11cb&&!(_0xb61d3f<=_0x5e4a69);
_0x6c11cb--)this['_sounds'][_0x6c11cb]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x6c11cb]['_node']&&this['_sounds'][_0x6c11cb]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x6c11cb,0x1),_0xb61d3f--);

}
},'_getSoundIds':function(_0x5a0e8f){
if('undefined'===typeof _0x5a0e8f){
_0x5a0e8f=[];
for(var _0x1eeb45=0x0;
_0x1eeb45<this['_sounds']['length'];
_0x1eeb45++)_0x5a0e8f['push'](this['_sounds'][_0x1eeb45]['_id']);
return _0x5a0e8f;

}return[_0x5a0e8f];

},'_refreshBuffer':function(_0x3f8cbb){
_0x3f8cbb['_node']['bufferSource']=_0x3dbf64['ctx']['createBufferSource'](),_0x3f8cbb['_node']['bufferSource']['buffer']=_0x5a64b7[this['_src']],_0x3f8cbb['_panner']?_0x3f8cbb['_node']['bufferSource']['connect'](_0x3f8cbb['_panner']):_0x3f8cbb['_node']['bufferSource']['connect'](_0x3f8cbb['_node']);
if(_0x3f8cbb['_node']['bufferSource']['loop']=_0x3f8cbb['_loop'])_0x3f8cbb['_node']['bufferSource']['loopStart']=_0x3f8cbb['_start']||0x0,_0x3f8cbb['_node']['bufferSource']['loopEnd']=_0x3f8cbb['_stop']||0x0;
return _0x3f8cbb['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x3f8cbb['_rate'],_0x3dbf64['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x28ab14){
var _0x1f109a=_0x3dbf64['_navigator']&&0x0<=_0x3dbf64['_navigator']['vendor']['indexOf']('Apple');
if(_0x3dbf64['_scratchBuffer']&&_0x28ab14['bufferSource']&&(_0x28ab14['bufferSource']['onended']=null,_0x28ab14['bufferSource']['disconnect'](0x0),_0x1f109a))try{
_0x28ab14['bufferSource']['buffer']=_0x3dbf64['_scratchBuffer'];

}catch(_0x36282a){

}return _0x28ab14['bufferSource']=null,this;

},'_clearSound':function(_0x2951f5){
/MSIE |Trident\//['test'](_0x3dbf64['_navigator']&&_0x3dbf64['_navigator']['userAgent'])||(_0x2951f5['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x22a8bc=function(_0x216ae6){
this['_parent']=_0x216ae6,this['init']();

};
_0x22a8bc['prototype']={
'init':function(){
var _0x213fa3=this['_parent'];
return this['_muted']=_0x213fa3['_muted'],this['_loop']=_0x213fa3['_loop'],this['_volume']=_0x213fa3['_volume'],this['_rate']=_0x213fa3['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x3dbf64['_counter'],_0x213fa3['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x3b5f69=this['_parent'],_0x1c7082=_0x3dbf64['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x3b5f69['_webAudio']?(this['_node']='undefined'===typeof _0x3dbf64['ctx']['createGain']?_0x3dbf64['ctx']['createGainNode']():_0x3dbf64['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x1c7082,_0x3dbf64['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x3dbf64['masterGain'])):_0x3dbf64['noAudio']||(this['_node']=_0x3dbf64['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x3dbf64['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x3b5f69['_src'],this['_node']['preload']=!0x0===_0x3b5f69['_preload']?'auto':_0x3b5f69['_preload'],this['_node']['volume']=_0x1c7082*_0x3dbf64['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x311f1f=this['_parent'];
return this['_muted']=_0x311f1f['_muted'],this['_loop']=_0x311f1f['_loop'],this['_volume']=_0x311f1f['_volume'],this['_rate']=_0x311f1f['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x3dbf64['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0xed8724=this['_parent'];
_0xed8724['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0xed8724['_sprite'])['length']&&(_0xed8724['_sprite']={
'__default':[0x0,0x3e8*_0xed8724['_duration']]
}),'loaded'!==_0xed8724['_state']&&(_0xed8724['_state']='loaded',_0xed8724['_emit']('load'),_0xed8724['_loadQueue']()),this['_node']['removeEventListener'](_0x3dbf64['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x5a64b7={

},_0x8e8678=function(_0xb73f2e,_0x99da6){
var _0x5c8aa2=function(){
_0x99da6['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x152c3f=function(_0x3691be){
_0x3691be&&0x0<_0x99da6['_sounds']['length']?(_0x5a64b7[_0x99da6['_src']]=_0x3691be,_0x186808(_0x99da6,_0x3691be)):_0x5c8aa2();

};
'undefined'!==typeof Promise&&0x1===_0x3dbf64['ctx']['decodeAudioData']['length']?_0x3dbf64['ctx']['decodeAudioData'](_0xb73f2e)['then'](_0x152c3f)['catch'](_0x5c8aa2):_0x3dbf64['ctx']['decodeAudioData'](_0xb73f2e,_0x152c3f,_0x5c8aa2);

},_0x186808=function(_0x4a4329,_0x54c567){
_0x54c567&&!_0x4a4329['_duration']&&(_0x4a4329['_duration']=_0x54c567['duration']),0x0===Object['keys'](_0x4a4329['_sprite'])['length']&&(_0x4a4329['_sprite']={
'__default':[0x0,0x3e8*_0x4a4329['_duration']]
}),'loaded'!==_0x4a4329['_state']&&(_0x4a4329['_state']='loaded',_0x4a4329['_emit']('load'),_0x4a4329['_loadQueue']());

},_0x14bd42=function(){
if(_0x3dbf64['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x3dbf64['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x3dbf64['ctx']=new webkitAudioContext():_0x3dbf64['usingWebAudio']=!0x1;

}catch(_0x3647ef){
_0x3dbf64['usingWebAudio']=!0x1;

}_0x3dbf64['ctx']||(_0x3dbf64['usingWebAudio']=!0x1);
var _0x362108=/iP(hone|od|ad)/['test'](_0x3dbf64['_navigator']&&_0x3dbf64['_navigator']['platform']),_0x220a82=_0x3dbf64['_navigator']&&_0x3dbf64['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x220a82=_0x220a82?parseInt(_0x220a82[0x1],0xa):null;
_0x362108&&_0x220a82&&0x9>_0x220a82&&(_0x362108=/safari/['test'](_0x3dbf64['_navigator']&&_0x3dbf64['_navigator']['userAgent']['toLowerCase']()),_0x3dbf64['_navigator']&&!_0x362108&&(_0x3dbf64['usingWebAudio']=!0x1)),_0x3dbf64['usingWebAudio']&&(_0x3dbf64['masterGain']='undefined'===typeof _0x3dbf64['ctx']['createGain']?_0x3dbf64['ctx']['createGainNode']():_0x3dbf64['ctx']['createGain'](),_0x3dbf64['masterGain']['gain']['setValueAtTime'](_0x3dbf64['_muted']?0x0:_0x3dbf64['_volume'],_0x3dbf64['ctx']['currentTime']),_0x3dbf64['masterGain']['connect'](_0x3dbf64['ctx']['destination'])),_0x3dbf64['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x3dbf64,'Howl':_0x1dc71c
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x3dbf64,exports['Howl']=_0x1dc71c),'undefined'!==typeof global?(global['HowlerGlobal']=_0x226934,global['Howler']=_0x3dbf64,global['Howl']=_0x1dc71c,global['Sound']=_0x22a8bc):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x226934,window['Howler']=_0x3dbf64,window['Howl']=_0x1dc71c,window['Sound']=_0x22a8bc);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x4daea0){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x3283f5=this['_howls']['length']-0x1;
0x0<=_0x3283f5;
_0x3283f5--)this['_howls'][_0x3283f5]['stereo'](_0x4daea0);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x4ddb2d,_0x583e88,_0x2dd1e7){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x583e88='number'!==typeof _0x583e88?this['_pos'][0x1]:_0x583e88,_0x2dd1e7='number'!==typeof _0x2dd1e7?this['_pos'][0x2]:_0x2dd1e7;
if('number'===typeof _0x4ddb2d)this['_pos']=[_0x4ddb2d,_0x583e88,_0x2dd1e7],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x13fea4,_0x38f4b7,_0x2ef21e,_0x11523d,_0x1e3158,_0x32bc9f){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0xffd8cb=this['_orientation'];
_0x38f4b7='number'!==typeof _0x38f4b7?_0xffd8cb[0x1]:_0x38f4b7,_0x2ef21e='number'!==typeof _0x2ef21e?_0xffd8cb[0x2]:_0x2ef21e,_0x11523d='number'!==typeof _0x11523d?_0xffd8cb[0x3]:_0x11523d,_0x1e3158='number'!==typeof _0x1e3158?_0xffd8cb[0x4]:_0x1e3158,_0x32bc9f='number'!==typeof _0x32bc9f?_0xffd8cb[0x5]:_0x32bc9f;
if('number'===typeof _0x13fea4)this['_orientation']=[_0x13fea4,_0x38f4b7,_0x2ef21e,_0x11523d,_0x1e3158,_0x32bc9f],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x13fea4,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x38f4b7,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x2ef21e,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x11523d,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x1e3158,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x32bc9f,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x13fea4,_0x38f4b7,_0x2ef21e,_0x11523d,_0x1e3158,_0x32bc9f);
else return _0xffd8cb;
return this;

};
var _0x185c29=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x49bda1){
return this['_orientation']=_0x49bda1['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x49bda1['stereo']||null,this['_pos']=_0x49bda1['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x49bda1['coneInnerAngle']?_0x49bda1['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x49bda1['coneOuterAngle']?_0x49bda1['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x49bda1['coneOuterGain']?_0x49bda1['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x49bda1['distanceModel']?_0x49bda1['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x49bda1['maxDistance']?_0x49bda1['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x49bda1['panningModel']?_0x49bda1['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x49bda1['refDistance']?_0x49bda1['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x49bda1['rolloffFactor']?_0x49bda1['rolloffFactor']:0x1
},this['_onstereo']=_0x49bda1['onstereo']?[{
'fn':_0x49bda1['onstereo']
}]:[],this['_onpos']=_0x49bda1['onpos']?[{
'fn':_0x49bda1['onpos']
}]:[],this['_onorientation']=_0x49bda1['onorientation']?[{
'fn':_0x49bda1['onorientation']
}]:[],_0x185c29['call'](this,_0x49bda1);

},Howl['prototype']['stereo']=function(_0x8b689a,_0x4c5aa0){
var _0x29a291=this;
if(!_0x29a291['_webAudio'])return _0x29a291;
if('loaded'!==_0x29a291['_state'])return _0x29a291['_queue']['push']({
'event':'stereo','action':function(){
_0x29a291['stereo'](_0x8b689a,_0x4c5aa0);

}
}),_0x29a291;
var _0x5be3f6='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x4c5aa0){
if('number'===typeof _0x8b689a)_0x29a291['_stereo']=_0x8b689a,_0x29a291['_pos']=[_0x8b689a,0x0,0x0];
else return _0x29a291['_stereo'];

}for(var _0x1c656a=_0x29a291['_getSoundIds'](_0x4c5aa0),_0x241d1d=0x0;
_0x241d1d<_0x1c656a['length'];
_0x241d1d++){
var _0x457e9d=_0x29a291['_soundById'](_0x1c656a[_0x241d1d]);
if(_0x457e9d){
if('number'===typeof _0x8b689a)_0x457e9d['_stereo']=_0x8b689a,_0x457e9d['_pos']=[_0x8b689a,0x0,0x0],_0x457e9d['_node']&&(_0x457e9d['_pannerAttr']['panningModel']='equalpower',(!_0x457e9d['_panner']||!_0x457e9d['_panner']['pan'])&&_0x11de40(_0x457e9d,_0x5be3f6),'spatial'===_0x5be3f6?'undefined'!==typeof _0x457e9d['_panner']['positionX']?(_0x457e9d['_panner']['positionX']['setValueAtTime'](_0x8b689a,Howler['ctx']['currentTime']),_0x457e9d['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x457e9d['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x457e9d['_panner']['setPosition'](_0x8b689a,0x0,0x0):_0x457e9d['_panner']['pan']['setValueAtTime'](_0x8b689a,Howler['ctx']['currentTime'])),_0x29a291['_emit']('stereo',_0x457e9d['_id']);
else return _0x457e9d['_stereo'];

}
}return _0x29a291;

},Howl['prototype']['pos']=function(_0x5584dc,_0x31d687,_0x4a7f55,_0x31c1c3){
var _0x319ea3=this;
if(!_0x319ea3['_webAudio'])return _0x319ea3;
if('loaded'!==_0x319ea3['_state'])return _0x319ea3['_queue']['push']({
'event':'pos','action':function(){
_0x319ea3['pos'](_0x5584dc,_0x31d687,_0x4a7f55,_0x31c1c3);

}
}),_0x319ea3;
_0x31d687='number'!==typeof _0x31d687?0x0:_0x31d687,_0x4a7f55='number'!==typeof _0x4a7f55?-0.5:_0x4a7f55;
if('undefined'===typeof _0x31c1c3){
if('number'===typeof _0x5584dc)_0x319ea3['_pos']=[_0x5584dc,_0x31d687,_0x4a7f55];
else return _0x319ea3['_pos'];

}for(var _0x1c356d=_0x319ea3['_getSoundIds'](_0x31c1c3),_0x2c30f4=0x0;
_0x2c30f4<_0x1c356d['length'];
_0x2c30f4++){
var _0x4ef275=_0x319ea3['_soundById'](_0x1c356d[_0x2c30f4]);
if(_0x4ef275){
if('number'===typeof _0x5584dc)_0x4ef275['_pos']=[_0x5584dc,_0x31d687,_0x4a7f55],_0x4ef275['_node']&&((!_0x4ef275['_panner']||_0x4ef275['_panner']['pan'])&&_0x11de40(_0x4ef275,'spatial'),'undefined'!==typeof _0x4ef275['_panner']['positionX']?(_0x4ef275['_panner']['positionX']['setValueAtTime'](_0x5584dc,Howler['ctx']['currentTime']),_0x4ef275['_panner']['positionY']['setValueAtTime'](_0x31d687,Howler['ctx']['currentTime']),_0x4ef275['_panner']['positionZ']['setValueAtTime'](_0x4a7f55,Howler['ctx']['currentTime'])):_0x4ef275['_panner']['setPosition'](_0x5584dc,_0x31d687,_0x4a7f55)),_0x319ea3['_emit']('pos',_0x4ef275['_id']);
else return _0x4ef275['_pos'];

}
}return _0x319ea3;

},Howl['prototype']['orientation']=function(_0x2c0a12,_0x55729c,_0x53632d,_0x326c34){
var _0x1305b3=this;
if(!_0x1305b3['_webAudio'])return _0x1305b3;
if('loaded'!==_0x1305b3['_state'])return _0x1305b3['_queue']['push']({
'event':'orientation','action':function(){
_0x1305b3['orientation'](_0x2c0a12,_0x55729c,_0x53632d,_0x326c34);

}
}),_0x1305b3;
_0x55729c='number'!==typeof _0x55729c?_0x1305b3['_orientation'][0x1]:_0x55729c,_0x53632d='number'!==typeof _0x53632d?_0x1305b3['_orientation'][0x2]:_0x53632d;
if('undefined'===typeof _0x326c34){
if('number'===typeof _0x2c0a12)_0x1305b3['_orientation']=[_0x2c0a12,_0x55729c,_0x53632d];
else return _0x1305b3['_orientation'];

}for(var _0x29e480=_0x1305b3['_getSoundIds'](_0x326c34),_0x318238=0x0;
_0x318238<_0x29e480['length'];
_0x318238++){
var _0x5e1877=_0x1305b3['_soundById'](_0x29e480[_0x318238]);
if(_0x5e1877){
if('number'===typeof _0x2c0a12)_0x5e1877['_orientation']=[_0x2c0a12,_0x55729c,_0x53632d],_0x5e1877['_node']&&(_0x5e1877['_panner']||(_0x5e1877['_pos']||(_0x5e1877['_pos']=_0x1305b3['_pos']||[0x0,0x0,-0.5]),_0x11de40(_0x5e1877,'spatial')),'undefined'!==typeof _0x5e1877['_panner']['orientationX']?(_0x5e1877['_panner']['orientationX']['setValueAtTime'](_0x2c0a12,Howler['ctx']['currentTime']),_0x5e1877['_panner']['orientationY']['setValueAtTime'](_0x55729c,Howler['ctx']['currentTime']),_0x5e1877['_panner']['orientationZ']['setValueAtTime'](_0x53632d,Howler['ctx']['currentTime'])):_0x5e1877['_panner']['setOrientation'](_0x2c0a12,_0x55729c,_0x53632d)),_0x1305b3['_emit']('orientation',_0x5e1877['_id']);
else return _0x5e1877['_orientation'];

}
}return _0x1305b3;

},Howl['prototype']['pannerAttr']=function(){
var _0x35cf86=arguments,_0x3400c3,_0x2193e1;
if(!this['_webAudio'])return this;
if(0x0===_0x35cf86['length'])return this['_pannerAttr'];
if(0x1===_0x35cf86['length']){
if('object'===typeof _0x35cf86[0x0])_0x3400c3=_0x35cf86[0x0],'undefined'===typeof _0x2193e1&&(_0x3400c3['pannerAttr']||(_0x3400c3['pannerAttr']={
'coneInnerAngle':_0x3400c3['coneInnerAngle'],'coneOuterAngle':_0x3400c3['coneOuterAngle'],'coneOuterGain':_0x3400c3['coneOuterGain'],'distanceModel':_0x3400c3['distanceModel'],'maxDistance':_0x3400c3['maxDistance'],'refDistance':_0x3400c3['refDistance'],'rolloffFactor':_0x3400c3['rolloffFactor'],'panningModel':_0x3400c3['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x3400c3['pannerAttr']['coneInnerAngle']?_0x3400c3['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x3400c3['pannerAttr']['coneOuterAngle']?_0x3400c3['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x3400c3['pannerAttr']['coneOuterGain']?_0x3400c3['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x3400c3['pannerAttr']['distanceModel']?_0x3400c3['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x3400c3['pannerAttr']['maxDistance']?_0x3400c3['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x3400c3['pannerAttr']['refDistance']?_0x3400c3['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x3400c3['pannerAttr']['rolloffFactor']?_0x3400c3['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x3400c3['pannerAttr']['panningModel']?_0x3400c3['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x35cf86=this['_soundById'](parseInt(_0x35cf86[0x0],0xa)))?_0x35cf86['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x35cf86['length']&&(_0x3400c3=_0x35cf86[0x0],_0x2193e1=parseInt(_0x35cf86[0x1],0xa));
_0x2193e1=this['_getSoundIds'](_0x2193e1);
for(var _0x4f37e1=0x0;
_0x4f37e1<_0x2193e1['length'];
_0x4f37e1++)if(_0x35cf86=this['_soundById'](_0x2193e1[_0x4f37e1])){
var _0x1ade6d=_0x35cf86['_pannerAttr'],_0x1ade6d={
'coneInnerAngle':'undefined'!==typeof _0x3400c3['coneInnerAngle']?_0x3400c3['coneInnerAngle']:_0x1ade6d['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x3400c3['coneOuterAngle']?_0x3400c3['coneOuterAngle']:_0x1ade6d['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x3400c3['coneOuterGain']?_0x3400c3['coneOuterGain']:_0x1ade6d['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x3400c3['distanceModel']?_0x3400c3['distanceModel']:_0x1ade6d['distanceModel'],'maxDistance':'undefined'!==typeof _0x3400c3['maxDistance']?_0x3400c3['maxDistance']:_0x1ade6d['maxDistance'],'refDistance':'undefined'!==typeof _0x3400c3['refDistance']?_0x3400c3['refDistance']:_0x1ade6d['refDistance'],'rolloffFactor':'undefined'!==typeof _0x3400c3['rolloffFactor']?_0x3400c3['rolloffFactor']:_0x1ade6d['rolloffFactor'],'panningModel':'undefined'!==typeof _0x3400c3['panningModel']?_0x3400c3['panningModel']:_0x1ade6d['panningModel']
},_0x12c27c=_0x35cf86['_panner'];
_0x12c27c?(_0x12c27c['coneInnerAngle']=_0x1ade6d['coneInnerAngle'],_0x12c27c['coneOuterAngle']=_0x1ade6d['coneOuterAngle'],_0x12c27c['coneOuterGain']=_0x1ade6d['coneOuterGain'],_0x12c27c['distanceModel']=_0x1ade6d['distanceModel'],_0x12c27c['maxDistance']=_0x1ade6d['maxDistance'],_0x12c27c['refDistance']=_0x1ade6d['refDistance'],_0x12c27c['rolloffFactor']=_0x1ade6d['rolloffFactor'],_0x12c27c['panningModel']=_0x1ade6d['panningModel']):(_0x35cf86['_pos']||(_0x35cf86['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x11de40(_0x35cf86,'spatial'));

}return this;

};
var _0x4b32b2=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x5b853c=this['_parent'];
this['_orientation']=_0x5b853c['_orientation'],this['_stereo']=_0x5b853c['_stereo'],this['_pos']=_0x5b853c['_pos'],this['_pannerAttr']=_0x5b853c['_pannerAttr'],_0x4b32b2['call'](this),this['_stereo']?_0x5b853c['stereo'](this['_stereo']):this['_pos']&&_0x5b853c['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x4d971a=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x2d4168=this['_parent'];
return this['_orientation']=_0x2d4168['_orientation'],this['_stereo']=_0x2d4168['_stereo'],this['_pos']=_0x2d4168['_pos'],this['_pannerAttr']=_0x2d4168['_pannerAttr'],this['_stereo']?_0x2d4168['stereo'](this['_stereo']):this['_pos']?_0x2d4168['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x2d4168['_refreshBuffer'](this)),_0x4d971a['call'](this);

};
var _0x11de40=function(_0xd6503a,_0x2502c6){
'spatial'===(_0x2502c6||'spatial')?(_0xd6503a['_panner']=Howler['ctx']['createPanner'](),_0xd6503a['_panner']['coneInnerAngle']=_0xd6503a['_pannerAttr']['coneInnerAngle'],_0xd6503a['_panner']['coneOuterAngle']=_0xd6503a['_pannerAttr']['coneOuterAngle'],_0xd6503a['_panner']['coneOuterGain']=_0xd6503a['_pannerAttr']['coneOuterGain'],_0xd6503a['_panner']['distanceModel']=_0xd6503a['_pannerAttr']['distanceModel'],_0xd6503a['_panner']['maxDistance']=_0xd6503a['_pannerAttr']['maxDistance'],_0xd6503a['_panner']['refDistance']=_0xd6503a['_pannerAttr']['refDistance'],_0xd6503a['_panner']['rolloffFactor']=_0xd6503a['_pannerAttr']['rolloffFactor'],_0xd6503a['_panner']['panningModel']=_0xd6503a['_pannerAttr']['panningModel'],'undefined'!==typeof _0xd6503a['_panner']['positionX']?(_0xd6503a['_panner']['positionX']['setValueAtTime'](_0xd6503a['_pos'][0x0],Howler['ctx']['currentTime']),_0xd6503a['_panner']['positionY']['setValueAtTime'](_0xd6503a['_pos'][0x1],Howler['ctx']['currentTime']),_0xd6503a['_panner']['positionZ']['setValueAtTime'](_0xd6503a['_pos'][0x2],Howler['ctx']['currentTime'])):_0xd6503a['_panner']['setPosition'](_0xd6503a['_pos'][0x0],_0xd6503a['_pos'][0x1],_0xd6503a['_pos'][0x2]),'undefined'!==typeof _0xd6503a['_panner']['orientationX']?(_0xd6503a['_panner']['orientationX']['setValueAtTime'](_0xd6503a['_orientation'][0x0],Howler['ctx']['currentTime']),_0xd6503a['_panner']['orientationY']['setValueAtTime'](_0xd6503a['_orientation'][0x1],Howler['ctx']['currentTime']),_0xd6503a['_panner']['orientationZ']['setValueAtTime'](_0xd6503a['_orientation'][0x2],Howler['ctx']['currentTime'])):_0xd6503a['_panner']['setOrientation'](_0xd6503a['_orientation'][0x0],_0xd6503a['_orientation'][0x1],_0xd6503a['_orientation'][0x2])):(_0xd6503a['_panner']=Howler['ctx']['createStereoPanner'](),_0xd6503a['_panner']['pan']['setValueAtTime'](_0xd6503a['_stereo'],Howler['ctx']['currentTime'])),_0xd6503a['_panner']['connect'](_0xd6503a['_node']),_0xd6503a['_paused']||_0xd6503a['_parent']['pause'](_0xd6503a['_id'],!0x0)['play'](_0xd6503a['_id'],!0x0);

};

}()),!function(_0x14f26c,_0x440545){
'object'==typeof exports&&'undefined'!=typeof module?_0x440545():'function'==typeof define&&define['amd']?define(_0x440545):_0x440545();

}(0x0,function(){
function _0x4bc053(_0x25a49e){
var _0x4e3a3a=this['constructor'];
return this['then'](function(_0x9b4946){
return _0x4e3a3a['resolve'](_0x25a49e())['then'](function(){
return _0x9b4946;

});

},function(_0x164e7a){
return _0x4e3a3a['resolve'](_0x25a49e())['then'](function(){
return _0x4e3a3a['reject'](_0x164e7a);

});

});

}function _0x5899e9(){

}function _0x42bea1(_0x6f4b5e){
if(!(this instanceof _0x42bea1))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x6f4b5e)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x4c7672(_0x6f4b5e,this);

}function _0x2df420(_0x5ab5b6,_0x13e1cd){
for(;
0x3===_0x5ab5b6['_state'];
)_0x5ab5b6=_0x5ab5b6['_value'];
0x0!==_0x5ab5b6['_state']?(_0x5ab5b6['_handled']=!0x0,_0x42bea1['_immediateFn'](function(){
var _0xe20916=0x1===_0x5ab5b6['_state']?_0x13e1cd['onFulfilled']:_0x13e1cd['onRejected'];
if(null!==_0xe20916){
var _0x35037c;
try{
_0x35037c=_0xe20916(_0x5ab5b6['_value']);

}catch(_0x5ef2c6){
return void _0x41b740(_0x13e1cd['promise'],_0x5ef2c6);

}_0x1ff159(_0x13e1cd['promise'],_0x35037c);

}else(0x1===_0x5ab5b6['_state']?_0x1ff159:_0x41b740)(_0x13e1cd['promise'],_0x5ab5b6['_value']);

})):_0x5ab5b6['_deferreds']['push'](_0x13e1cd);

}function _0x1ff159(_0x2e2191,_0x10d979){
try{
if(_0x10d979===_0x2e2191)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x10d979&&('object'==typeof _0x10d979||'function'==typeof _0x10d979)){
var _0x1ec747=_0x10d979['then'];
if(_0x10d979 instanceof _0x42bea1)return _0x2e2191['_state']=0x3,_0x2e2191['_value']=_0x10d979,void _0x1edba8(_0x2e2191);
if('function'==typeof _0x1ec747)return void _0x4c7672(function(){
_0x1ec747['apply'](_0x10d979,arguments);

},_0x2e2191);

}_0x2e2191['_state']=0x1,_0x2e2191['_value']=_0x10d979,_0x1edba8(_0x2e2191);

}catch(_0x23d9fd){
_0x41b740(_0x2e2191,_0x23d9fd);

}
}function _0x41b740(_0x468789,_0x10b323){
_0x468789['_state']=0x2,_0x468789['_value']=_0x10b323,_0x1edba8(_0x468789);

}function _0x1edba8(_0x184361){
0x2===_0x184361['_state']&&0x0===_0x184361['_deferreds']['length']&&_0x42bea1['_immediateFn'](function(){
_0x184361['_handled']||_0x42bea1['_unhandledRejectionFn'](_0x184361['_value']);

});
for(var _0x1f1c47=0x0,_0x29c4fc=_0x184361['_deferreds']['length'];
_0x29c4fc>_0x1f1c47;
_0x1f1c47++)_0x2df420(_0x184361,_0x184361['_deferreds'][_0x1f1c47]);
_0x184361['_deferreds']=null;

}function _0x4c7672(_0x202750,_0x27b9ed){
var _0x583097=!0x1;
try{
_0x202750(function(_0x483a8c){
_0x583097||(_0x583097=!0x0,_0x1ff159(_0x27b9ed,_0x483a8c));

},function(_0x22cfa0){
_0x583097||(_0x583097=!0x0,_0x41b740(_0x27b9ed,_0x22cfa0));

});

}catch(_0x202b22){
_0x583097||(_0x583097=!0x0,_0x41b740(_0x27b9ed,_0x202b22));

}
}var _0x346da8=setTimeout;
_0x42bea1['prototype']['catch']=function(_0x2316f6){
return this['then'](null,_0x2316f6);

},_0x42bea1['prototype']['then']=function(_0x364cfc,_0x56fca2){
var _0x3062cb=new this['constructor'](_0x5899e9);
return _0x2df420(this,new function(_0x30bb22,_0x4e2a31,_0x407d62){
this['onFulfilled']='function'==typeof _0x30bb22?_0x30bb22:null,this['onRejected']='function'==typeof _0x4e2a31?_0x4e2a31:null,this['promise']=_0x407d62;

}(_0x364cfc,_0x56fca2,_0x3062cb)),_0x3062cb;

},_0x42bea1['prototype']['finally']=_0x4bc053,_0x42bea1['all']=function(_0x2642f4){
return new _0x42bea1(function(_0x205968,_0x277b31){
function _0x476c25(_0x1df6a1,_0x2c6aaa){
try{
if(_0x2c6aaa&&('object'==typeof _0x2c6aaa||'function'==typeof _0x2c6aaa)){
var _0x411bdd=_0x2c6aaa['then'];
if('function'==typeof _0x411bdd)return void _0x411bdd['call'](_0x2c6aaa,function(_0x3866b0){
_0x476c25(_0x1df6a1,_0x3866b0);

},_0x277b31);

}_0x27b9f5[_0x1df6a1]=_0x2c6aaa,0x0==--_0x1fbc16&&_0x205968(_0x27b9f5);

}catch(_0x2ba3aa){
_0x277b31(_0x2ba3aa);

}
}if(!_0x2642f4||'undefined'==typeof _0x2642f4['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x27b9f5=Array['prototype']['slice']['call'](_0x2642f4);
if(0x0===_0x27b9f5['length'])return _0x205968([]);
for(var _0x1fbc16=_0x27b9f5['length'],_0x52a0f9=0x0;
_0x27b9f5['length']>_0x52a0f9;
_0x52a0f9++)_0x476c25(_0x52a0f9,_0x27b9f5[_0x52a0f9]);

});

},_0x42bea1['resolve']=function(_0x14b24f){
return _0x14b24f&&'object'==typeof _0x14b24f&&_0x14b24f['constructor']===_0x42bea1?_0x14b24f:new _0x42bea1(function(_0x258167){
_0x258167(_0x14b24f);

});

},_0x42bea1['reject']=function(_0x5de39f){
return new _0x42bea1(function(_0x20a3bb,_0x21e437){
_0x21e437(_0x5de39f);

});

},_0x42bea1['race']=function(_0x62c7a5){
return new _0x42bea1(function(_0x3075c4,_0x90091a){
for(var _0xfdc7a8=0x0,_0x3c6612=_0x62c7a5['length'];
_0x3c6612>_0xfdc7a8;
_0xfdc7a8++)_0x62c7a5[_0xfdc7a8]['then'](_0x3075c4,_0x90091a);

});

},_0x42bea1['_immediateFn']='function'==typeof setImmediate&&function(_0xe8f111){
setImmediate(_0xe8f111);

}||function(_0x21ce20){
_0x346da8(_0x21ce20,0x0);

},_0x42bea1['_unhandledRejectionFn']=function(_0x4d9a71){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x4d9a71);

};
var _0x1e6724=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x1e6724?_0x1e6724['Promise']['prototype']['finally']||(_0x1e6724['Promise']['prototype']['finally']=_0x4bc053):_0x1e6724['Promise']=_0x42bea1;

}),(function(){
var _0x1f9961=(function(){
var _0x2e5694=!![];
return function(_0x3f7f34,_0x2e6298){
var _0xe43bfd=_0x2e5694?function(){
if(_0x2e6298){
var _0x51f569=_0x2e6298['apply'](_0x3f7f34,arguments);
return _0x2e6298=null,_0x51f569;

}
}:function(){

};
return _0x2e5694=![],_0xe43bfd;

};

}()),_0x1f3068=_0x1f9961(this,function(){
var _0x2a7c4b=function(){
var _0xd0a3d5;
try{
_0xd0a3d5=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x3e4a80){
_0xd0a3d5=window;

}return _0xd0a3d5;

},_0xb4a146=_0x2a7c4b(),_0x3b6735=_0xb4a146['console']=_0xb4a146['console']||{

},_0x20d3ae=['log','warn','info','error','exception','table','trace'];
for(var _0x82885d=0x0;
_0x82885d<_0x20d3ae['length'];
_0x82885d++){
var _0xd472a7=_0x1f9961['constructor']['prototype']['bind'](_0x1f9961),_0x1ce2b9=_0x20d3ae[_0x82885d],_0x2ffde9=_0x3b6735[_0x1ce2b9]||_0xd472a7;
_0xd472a7['__proto__']=_0x1f9961['bind'](_0x1f9961),_0xd472a7['toString']=_0x2ffde9['toString']['bind'](_0x2ffde9),_0x3b6735[_0x1ce2b9]=_0xd472a7;

}
});
_0x1f3068();
function _0x21aee4(_0x377709,_0x365bee){
document['addEventListener']?_0x377709['addEventListener']('scroll',_0x365bee,!0x1):_0x377709['attachEvent']('scroll',_0x365bee);

}function _0x5aa932(_0x1905a6){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x1905a6)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x27f1c0(_0x2137ac,_0x115a23){
_0x2137ac['a']['style']['cssText']='max-width:none;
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
font:'+_0x115a23+';
';

}function _0x40a62f(_0xc48598){
var _0x581082=_0xc48598['a']['offsetWidth'],_0x297fb1=_0x581082+0x64;
return _0xc48598['f']['style']['width']=_0x297fb1+'px',_0xc48598['c']['scrollLeft']=_0x297fb1,_0xc48598['b']['scrollLeft']=_0xc48598['b']['scrollWidth']+0x64,_0xc48598['g']!==_0x581082?(_0xc48598['g']=_0x581082,!0x0):!0x1;

}function _0x4158a8(_0x50da18,_0x113cdf){
function _0xfe9b28(){
var _0x3a5afa=_0x5bee37;
_0x40a62f(_0x3a5afa)&&_0x3a5afa['a']['parentNode']&&_0x113cdf(_0x3a5afa['g']);

}var _0x5bee37=_0x50da18;
_0x21aee4(_0x50da18['b'],_0xfe9b28),_0x21aee4(_0x50da18['c'],_0xfe9b28),_0x40a62f(_0x50da18);

}function _0x10b3ee(_0x296b00,_0xca83fe){
var _0x2b683a=_0xca83fe||{

};
this['family']=_0x296b00,this['style']=_0x2b683a['style']||'normal',this['weight']=_0x2b683a['weight']||'normal',this['stretch']=_0x2b683a['stretch']||'normal';

}function _0xadcf4(){
return null===_0x4eab80&&(_0x4eab80=!!document['fonts']),_0x4eab80;

}function _0x2c8d3e(){
if(null===_0x541662){
var _0x324716=document['createElement']('div');
try{
_0x324716['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x514e8c){

}_0x541662=''!==_0x324716['style']['font'];

}return _0x541662;

}function _0x1b639d(_0x111dba,_0x366ff5){
return[_0x111dba['style'],_0x111dba['weight'],_0x2c8d3e()?_0x111dba['stretch']:'','100px',_0x366ff5]['join']('\x20');

}var _0x2a4776=null,_0x41ec29=null,_0x541662=null,_0x4eab80=null;
_0x10b3ee['prototype']['load']=function(_0x16257c,_0x2925b1){
var _0x1f7dad=this,_0x41372a=_0x16257c||'BESbswy',_0x11c9bf=0x0,_0xb61323=_0x2925b1||0xbb8,_0xd30b13=new Date()['getTime']();
return new Promise(function(_0x1ac902,_0x4272a5){
var _0x14ad9a;
if(_0x14ad9a=_0xadcf4())null===_0x41ec29&&(_0xadcf4()&&/Apple/['test'](window['navigator']['vendor'])?(_0x14ad9a=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x41ec29=!!_0x14ad9a&&0x25b>parseInt(_0x14ad9a[0x1],0xa)):_0x41ec29=!0x1),_0x14ad9a=!_0x41ec29;
if(_0x14ad9a){
_0x14ad9a=new Promise(function(_0x5adba9,_0x416ad3){
function _0x1b92c2(){
new Date()['getTime']()-_0xd30b13>=_0xb61323?_0x416ad3(Error(''+_0xb61323+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x1b639d(_0x1f7dad,'\x22'+_0x1f7dad['family']+'\x22'),_0x41372a)['then'](function(_0xfcce87){
0x1<=_0xfcce87['length']?_0x5adba9():setTimeout(_0x1b92c2,0x19);

},_0x416ad3);

}_0x1b92c2();

});
var _0x1542b1=new Promise(function(_0x269d6e,_0x1394e5){
_0x11c9bf=setTimeout(function(){
_0x1394e5(Error(''+_0xb61323+'ms\x20timeout\x20exceeded'));

},_0xb61323);

});
Promise['race']([_0x1542b1,_0x14ad9a])['then'](function(){
clearTimeout(_0x11c9bf),_0x1ac902(_0x1f7dad);

},_0x4272a5);

}else{
var _0x47762a=function(){
function _0x4e06f0(){
var _0x395d06;
if(_0x395d06=-0x1!=_0x8fb983&&-0x1!=_0x464511||-0x1!=_0x8fb983&&-0x1!=_0x478695||-0x1!=_0x464511&&-0x1!=_0x478695)(_0x395d06=_0x8fb983!=_0x464511&&_0x8fb983!=_0x478695&&_0x464511!=_0x478695)||(null===_0x2a4776&&(_0x395d06=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x2a4776=!!_0x395d06&&(0x218>parseInt(_0x395d06[0x1],0xa)||0x218===parseInt(_0x395d06[0x1],0xa)&&0xb>=parseInt(_0x395d06[0x2],0xa))),_0x395d06=_0x2a4776&&(_0x8fb983==_0x3e7531&&_0x464511==_0x3e7531&&_0x478695==_0x3e7531||_0x8fb983==_0x4fb563&&_0x464511==_0x4fb563&&_0x478695==_0x4fb563||_0x8fb983==_0x13ffbd&&_0x464511==_0x13ffbd&&_0x478695==_0x13ffbd)),_0x395d06=!_0x395d06;
_0x395d06&&(_0x2e702d['parentNode']&&_0x2e702d['parentNode']['removeChild'](_0x2e702d),clearTimeout(_0x11c9bf),_0x1ac902(_0x1f7dad));

}function _0x4bac92(){
if(new Date()['getTime']()-_0xd30b13>=_0xb61323)_0x2e702d['parentNode']&&_0x2e702d['parentNode']['removeChild'](_0x2e702d),_0x4272a5(Error(''+_0xb61323+'ms\x20timeout\x20exceeded'));
else{
var _0x5be064=document['hidden'];
if(!0x0===_0x5be064||void 0x0===_0x5be064)_0x8fb983=_0x137a07['a']['offsetWidth'],_0x464511=_0x4e76bc['a']['offsetWidth'],_0x478695=_0x2dac59['a']['offsetWidth'],_0x4e06f0();
_0x11c9bf=setTimeout(_0x4bac92,0x32);

}
}var _0x137a07=new _0x5aa932(_0x41372a),_0x4e76bc=new _0x5aa932(_0x41372a),_0x2dac59=new _0x5aa932(_0x41372a),_0x8fb983=-0x1,_0x464511=-0x1,_0x478695=-0x1,_0x3e7531=-0x1,_0x4fb563=-0x1,_0x13ffbd=-0x1,_0x2e702d=document['createElement']('div');
_0x2e702d['dir']='ltr',_0x27f1c0(_0x137a07,_0x1b639d(_0x1f7dad,'sans-serif')),_0x27f1c0(_0x4e76bc,_0x1b639d(_0x1f7dad,'serif')),_0x27f1c0(_0x2dac59,_0x1b639d(_0x1f7dad,'monospace')),_0x2e702d['appendChild'](_0x137a07['a']),_0x2e702d['appendChild'](_0x4e76bc['a']),_0x2e702d['appendChild'](_0x2dac59['a']),document['body']['appendChild'](_0x2e702d),_0x3e7531=_0x137a07['a']['offsetWidth'],_0x4fb563=_0x4e76bc['a']['offsetWidth'],_0x13ffbd=_0x2dac59['a']['offsetWidth'],_0x4bac92(),_0x4158a8(_0x137a07,function(_0x58ca93){
_0x8fb983=_0x58ca93,_0x4e06f0();

}),_0x27f1c0(_0x137a07,_0x1b639d(_0x1f7dad,'\x22'+_0x1f7dad['family']+'\x22,sans-serif')),_0x4158a8(_0x4e76bc,function(_0x5c1d4e){
_0x464511=_0x5c1d4e,_0x4e06f0();

}),_0x27f1c0(_0x4e76bc,_0x1b639d(_0x1f7dad,'\x22'+_0x1f7dad['family']+'\x22,serif')),_0x4158a8(_0x2dac59,function(_0x25a3d8){
_0x478695=_0x25a3d8,_0x4e06f0();

}),_0x27f1c0(_0x2dac59,_0x1b639d(_0x1f7dad,'\x22'+_0x1f7dad['family']+'\x22,monospace'));

};
document['body']?_0x47762a():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x30cedc(){
document['removeEventListener']('DOMContentLoaded',_0x30cedc),_0x47762a();

}):document['attachEvent']('onreadystatechange',function _0x173438(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x173438),_0x47762a();

});

}
});

},'object'===typeof module?module['exports']=_0x10b3ee:(window['FontFaceObserver']=_0x10b3ee,window['FontFaceObserver']['prototype']['load']=_0x10b3ee['prototype']['load']);

}()),function(_0xdf8dfa){
Number['prototype']['map']=function(_0x409349,_0x5dab1d,_0x33fe39,_0x3765b2){
return _0x33fe39+(_0x3765b2-_0x33fe39)*((this-_0x409349)/(_0x5dab1d-_0x409349));

},Number['prototype']['limit']=function(_0x317c5a,_0x4867d9){
return Math['min'](_0x4867d9,Math['max'](_0x317c5a,this));

},Number['prototype']['round']=function(_0x2f8663){
return _0x2f8663=Math['pow'](0xa,_0x2f8663||0x0),Math['round'](this*_0x2f8663)/_0x2f8663;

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

},Array['prototype']['erase']=function(_0x164a0c){
for(var _0x3d6b7c=this['length'];
_0x3d6b7c--;
)this[_0x3d6b7c]===_0x164a0c&&this['splice'](_0x3d6b7c,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0x411340){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x485663=Array['prototype']['slice']['call'](arguments,0x1),_0x10bb69=this,_0x29e11f=function(){

},_0x159219=function(){
return _0x10bb69['apply'](this instanceof _0x29e11f&&_0x411340?this:_0x411340,_0x485663['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x29e11f['prototype']=this['prototype'],_0x159219['prototype']=new _0x29e11f(),_0x159219;

},_0xdf8dfa['ig']={
'game':null,'debug':null,'version':'1.23','global':_0xdf8dfa,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0xdf8dfa['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x1caa27){
return'#'==_0x1caa27['charAt'](0x0)?document['getElementById'](_0x1caa27['substr'](0x1)):document['getElementsByTagName'](_0x1caa27);

},'$new':function(_0xc73a6c){
return document['createElement'](_0xc73a6c);

},'copy':function(_0x3621c3){
if(!_0x3621c3||'object'!=typeof _0x3621c3||_0x3621c3 instanceof HTMLElement||_0x3621c3 instanceof ig['Class'])return _0x3621c3;
if(_0x3621c3 instanceof Array){
for(var _0xc4e3f1=[],_0x3399b2=0x0,_0x324219=_0x3621c3['length'];
_0x3399b2<_0x324219;
_0x3399b2++)_0xc4e3f1[_0x3399b2]=ig['copy'](_0x3621c3[_0x3399b2]);

}else{
for(_0x3399b2 in(_0xc4e3f1={

},_0x3621c3))_0xc4e3f1[_0x3399b2]=ig['copy'](_0x3621c3[_0x3399b2]);

}return _0xc4e3f1;

},'merge':function(_0x6006fe,_0x56d1f2){
for(var _0xa8a7ca in _0x56d1f2){
var _0x37586b=_0x56d1f2[_0xa8a7ca];
if('object'!=typeof _0x37586b||_0x37586b instanceof HTMLElement||_0x37586b instanceof ig['Class']||null===_0x37586b)_0x6006fe[_0xa8a7ca]=_0x37586b;
else{
if(!_0x6006fe[_0xa8a7ca]||'object'!=typeof _0x6006fe[_0xa8a7ca])_0x6006fe[_0xa8a7ca]=_0x37586b instanceof Array?[]:{

};
ig['merge'](_0x6006fe[_0xa8a7ca],_0x37586b);

}
}return _0x6006fe;

},'ksort':function(_0x487c6e){
if(!_0x487c6e||'object'!=typeof _0x487c6e)return[];
var _0x46249e=[],_0x473790=[],_0x1176cf;
for(_0x1176cf in _0x487c6e)_0x46249e['push'](_0x1176cf);
_0x46249e['sort']();
for(_0x1176cf=0x0;
_0x1176cf<_0x46249e['length'];
_0x1176cf++)_0x473790['push'](_0x487c6e[_0x46249e[_0x1176cf]]);
return _0x473790;

},'setVendorAttribute':function(_0xc3d84b,_0x35f00c,_0x4f6871){
var _0x5f9298=_0x35f00c['charAt'](0x0)['toUpperCase']()+_0x35f00c['substr'](0x1);
_0xc3d84b[_0x35f00c]='undefined'!==typeof _0xc3d84b['imageSmoothingEnabled']?_0xc3d84b['ms'+_0x5f9298]=_0xc3d84b['moz'+_0x5f9298]=_0xc3d84b['o'+_0x5f9298]=_0x4f6871:_0xc3d84b['ms'+_0x5f9298]=_0xc3d84b['moz'+_0x5f9298]=_0xc3d84b['webkit'+_0x5f9298]=_0xc3d84b['o'+_0x5f9298]=_0x4f6871;

},'getVendorAttribute':function(_0x3b5338,_0x56e784){
var _0x158dbd=_0x56e784['charAt'](0x0)['toUpperCase']()+_0x56e784['substr'](0x1);
return'undefined'!==typeof _0x3b5338['imageSmoothingEnabled']?_0x3b5338[_0x56e784]||_0x3b5338['ms'+_0x158dbd]||_0x3b5338['moz'+_0x158dbd]||_0x3b5338['o'+_0x158dbd]:_0x3b5338[_0x56e784]||_0x3b5338['ms'+_0x158dbd]||_0x3b5338['moz'+_0x158dbd]||_0x3b5338['webkit'+_0x158dbd]||_0x3b5338['o'+_0x158dbd];

},'normalizeVendorAttribute':function(_0x1d3c73,_0x2bb8fe){
var _0x331203=ig['getVendorAttribute'](_0x1d3c73,_0x2bb8fe);
!_0x1d3c73[_0x2bb8fe]&&_0x331203&&(_0x1d3c73[_0x2bb8fe]=_0x331203);

},'getImagePixels':function(_0x3076d3,_0x1d13a9,_0x768694,_0x3a4853,_0x52d47d){
var _0x3267a3=ig['$new']('canvas');
_0x3267a3['width']=_0x3076d3['width'],_0x3267a3['height']=_0x3076d3['height'];
var _0x27ca01=_0x3267a3['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x3267a3,_0x27ca01);
var _0x4062aa=ig['getVendorAttribute'](_0x27ca01,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x27ca01,'getImageDataHD');
var _0x46892d=_0x3076d3['width']/_0x4062aa,_0x545bff=_0x3076d3['height']/_0x4062aa;
return _0x3267a3['width']=Math['ceil'](_0x46892d),_0x3267a3['height']=Math['ceil'](_0x545bff),_0x27ca01['drawImage'](_0x3076d3,0x0,0x0,_0x46892d,_0x545bff),0x1===_0x4062aa?_0x27ca01['getImageData'](_0x1d13a9,_0x768694,_0x3a4853,_0x52d47d):_0x27ca01['getImageDataHD'](_0x1d13a9,_0x768694,_0x3a4853,_0x52d47d);

},'module':function(_0x59f50e){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x59f50e]&&ig['modules'][_0x59f50e]['body'])throw'Module\x20\x27'+_0x59f50e+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x59f50e,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x59f50e]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x1fde89){
ig['_current']['body']=_0x1fde89,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0xc48e47){
ig['resources']['push'](_0xc48e47);

},'setNocache':function(_0x43eac9){
ig['nocache']=_0x43eac9?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x55cb47,_0x116bf4){
ig['modules'][_0x55cb47]={
'name':_0x55cb47,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x3b26a6=ig['prefix']+ig['lib']+_0x55cb47['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x38674d=ig['$new']('script');
_0x38674d['type']='text/javascript',_0x38674d['src']=_0x3b26a6,_0x38674d['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x38674d['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x55cb47+'\x20at\x20'+_0x3b26a6+'\x20required\x20from\x20'+_0x116bf4;

},ig['$']('head')[0x0]['appendChild'](_0x38674d);

},'_execModules':function(){
for(var _0x57ecf6=!0x1,_0x1b20cb=0x0;
_0x1b20cb<ig['_loadQueue']['length'];
_0x1b20cb++){
for(var _0x525109=ig['_loadQueue'][_0x1b20cb],_0x3aed42=!0x0,_0x2e9a70=0x0;
_0x2e9a70<_0x525109['requires']['length'];
_0x2e9a70++){
var _0x1309aa=_0x525109['requires'][_0x2e9a70];
ig['modules'][_0x1309aa]?ig['modules'][_0x1309aa]['loaded']||(_0x3aed42=!0x1):(_0x3aed42=!0x1,ig['_loadScript'](_0x1309aa,_0x525109['name']));

}_0x3aed42&&_0x525109['body']&&(ig['_loadQueue']['splice'](_0x1b20cb,0x1),_0x525109['loaded']=!0x0,_0x525109['body'](),_0x57ecf6=!0x0,_0x1b20cb--);

}if(_0x57ecf6)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x57ecf6=[];
for(_0x1b20cb=0x0;
_0x1b20cb<ig['_loadQueue']['length'];
_0x1b20cb++){
_0x3aed42=[],_0x1309aa=ig['_loadQueue'][_0x1b20cb]['requires'];
for(_0x2e9a70=0x0;
_0x2e9a70<_0x1309aa['length'];
_0x2e9a70++)_0x525109=ig['modules'][_0x1309aa[_0x2e9a70]],(!_0x525109||!_0x525109['loaded'])&&_0x3aed42['push'](_0x1309aa[_0x2e9a70]);
_0x57ecf6['push'](ig['_loadQueue'][_0x1b20cb]['name']+'\x20(requires:\x20'+_0x3aed42['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x57ecf6['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0xdf8dfa['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0xdf8dfa['innerWidth'],'height':_0xdf8dfa['innerHeight']
},ig['ua']['screen']={
'width':_0xdf8dfa['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0xdf8dfa['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0xdf8dfa||_0xdf8dfa['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0xdf8dfa['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0xdf8dfa,'requestAnimationFrame');
if(_0xdf8dfa['requestAnimationFrame']){
var _0x5d89a8=0x1,_0x265c99={

};
_0xdf8dfa['ig']['setAnimation']=function(_0x514a18){
var _0x4297ac=_0x5d89a8++;
_0x265c99[_0x4297ac]=!0x0;
var _0x9e5a94=function(){
_0x265c99[_0x4297ac]&&(_0xdf8dfa['requestAnimationFrame'](_0x9e5a94),_0x514a18());

};
return _0xdf8dfa['requestAnimationFrame'](_0x9e5a94),_0x4297ac;

},_0xdf8dfa['ig']['clearAnimation']=function(_0x2e95d2){
delete _0x265c99[_0x2e95d2];

};

}else _0xdf8dfa['ig']['setAnimation']=function(_0x8b6672){
return _0xdf8dfa['setInterval'](_0x8b6672,0x3e8/0x3c);

},_0xdf8dfa['ig']['clearAnimation']=function(_0x44df52){
_0xdf8dfa['clearInterval'](_0x44df52);

};
var _0x41e043=!0x1,_0x4e29ff=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x1d55e7=0x0;
_0xdf8dfa['ig']['Class']=function(){

};
var _0x473328=function(_0xa36215){
var _0x4b938b=this['prototype'],_0x8925f8={

},_0x171a73;
for(_0x171a73 in _0xa36215)'function'==typeof _0xa36215[_0x171a73]&&'function'==typeof _0x4b938b[_0x171a73]&&_0x4e29ff['test'](_0xa36215[_0x171a73])?(_0x8925f8[_0x171a73]=_0x4b938b[_0x171a73],_0x4b938b[_0x171a73]=function(_0x500b15,_0x2d824){
return function(){
var _0x45010e=this['parent'];
this['parent']=_0x8925f8[_0x500b15];
var _0x30df45=_0x2d824['apply'](this,arguments);
return this['parent']=_0x45010e,_0x30df45;

};

}(_0x171a73,_0xa36215[_0x171a73])):_0x4b938b[_0x171a73]=_0xa36215[_0x171a73];

};
_0xdf8dfa['ig']['Class']['extend']=function(_0x5d7b6a){
function _0x319b51(){
if(!_0x41e043){
if(this['staticInstantiate']){
var _0x226513=this['staticInstantiate']['apply'](this,arguments);
if(_0x226513)return _0x226513;

}for(var _0x29e941 in this)'object'==typeof this[_0x29e941]&&(this[_0x29e941]=ig['copy'](this[_0x29e941]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x1d0c83=this['prototype'];
_0x41e043=!0x0;
var _0xbfa2ab=new this();
_0x41e043=!0x1;
for(var _0x416f6e in _0x5d7b6a)_0xbfa2ab[_0x416f6e]='function'==typeof _0x5d7b6a[_0x416f6e]&&'function'==typeof _0x1d0c83[_0x416f6e]&&_0x4e29ff['test'](_0x5d7b6a[_0x416f6e])?function(_0x60238d,_0x2a0c90){
return function(){
var _0x89a727=this['parent'];
this['parent']=_0x1d0c83[_0x60238d];
var _0x52833c=_0x2a0c90['apply'](this,arguments);
return this['parent']=_0x89a727,_0x52833c;

};

}(_0x416f6e,_0x5d7b6a[_0x416f6e]):_0x5d7b6a[_0x416f6e];
return _0x319b51['prototype']=_0xbfa2ab,_0x319b51['prototype']['constructor']=_0x319b51,_0x319b51['extend']=_0xdf8dfa['ig']['Class']['extend'],_0x319b51['inject']=_0x473328,_0x319b51['classId']=_0xbfa2ab['classId']=++_0x1d55e7,_0x319b51;

},_0xdf8dfa['ImpactMixin']&&ig['merge'](ig,_0xdf8dfa['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x5876d7){
return ig['Image']['cache'][_0x5876d7]||null;

},'init':function(_0x37bc9b){
this['path']=_0x37bc9b,this['load']();

},'load':function(_0x5c4389){
this['loaded']?_0x5c4389&&_0x5c4389(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x5c4389||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x2c7bae){
var _0x23ba0c=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x203cd4=this['width']*_0x2c7bae,_0x23d13a=this['height']*_0x2c7bae,_0x341404=ig['$new']('canvas');
_0x341404['width']=_0x203cd4,_0x341404['height']=_0x23d13a;
for(var _0x95618a=_0x341404['getContext']('2d'),_0x504205=_0x95618a['getImageData'](0x0,0x0,_0x203cd4,_0x23d13a),_0x23f0fc=0x0;
_0x23f0fc<_0x23d13a;
_0x23f0fc++)for(var _0x43e391=0x0;
_0x43e391<_0x203cd4;
_0x43e391++){
var _0x2f461a=0x4*(Math['floor'](_0x23f0fc/_0x2c7bae)*this['width']+Math['floor'](_0x43e391/_0x2c7bae)),_0x5bf338=0x4*(_0x23f0fc*_0x203cd4+_0x43e391);
_0x504205['data'][_0x5bf338]=_0x23ba0c['data'][_0x2f461a],_0x504205['data'][_0x5bf338+0x1]=_0x23ba0c['data'][_0x2f461a+0x1],_0x504205['data'][_0x5bf338+0x2]=_0x23ba0c['data'][_0x2f461a+0x2],_0x504205['data'][_0x5bf338+0x3]=_0x23ba0c['data'][_0x2f461a+0x3];

}_0x95618a['putImageData'](_0x504205,0x0,0x0),this['data']=_0x341404;

},'draw':function(_0x56f916,_0x537671,_0x37bbfd,_0x18f724,_0x462843,_0x5f2f4c){
if(this['loaded']){
var _0x4dd4b9=ig['system']['scale'];
_0x462843=(_0x462843?_0x462843:this['width'])*_0x4dd4b9,_0x5f2f4c=(_0x5f2f4c?_0x5f2f4c:this['height'])*_0x4dd4b9,ig['system']['context']['drawImage'](this['data'],_0x37bbfd?_0x37bbfd*_0x4dd4b9:0x0,_0x18f724?_0x18f724*_0x4dd4b9:0x0,_0x462843,_0x5f2f4c,ig['system']['getDrawPos'](_0x56f916),ig['system']['getDrawPos'](_0x537671),_0x462843,_0x5f2f4c),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x1f6096,_0x315663,_0x379adf,_0x8b0014,_0x1e08a0,_0xa9c265,_0x237ee0){
_0x1e08a0=_0x1e08a0?_0x1e08a0:_0x8b0014;
if(this['loaded']&&!(_0x8b0014>this['width']||_0x1e08a0>this['height'])){
var _0x4db471=ig['system']['scale'],_0x4271f9=Math['floor'](_0x8b0014*_0x4db471),_0x113427=Math['floor'](_0x1e08a0*_0x4db471),_0x548873=_0xa9c265?-0x1:0x1,_0x3108f2=_0x237ee0?-0x1:0x1;
if(_0xa9c265||_0x237ee0)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x548873,_0x3108f2);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x379adf*_0x8b0014)%this['width']*_0x4db471,Math['floor'](_0x379adf*_0x8b0014/this['width'])*_0x1e08a0*_0x4db471,_0x4271f9,_0x113427,ig['system']['getDrawPos'](_0x1f6096)*_0x548873-(_0xa9c265?_0x4271f9:0x0),ig['system']['getDrawPos'](_0x315663)*_0x3108f2-(_0x237ee0?_0x113427:0x0),_0x4271f9,_0x113427),(_0xa9c265||_0x237ee0)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x19627d in ig['Image']['cache'])ig['Image']['cache'][_0x19627d]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x4d1e15){
this['_loadMetrics'](this['data']),this['parent'](_0x4d1e15);

},'widthForString':function(_0x114660){
if(-0x1!==_0x114660['indexOf']('\x0a')){
_0x114660=_0x114660['split']('\x0a');
for(var _0x39b993=0x0,_0x387647=0x0;
_0x387647<_0x114660['length'];
_0x387647++)_0x39b993=Math['max'](_0x39b993,this['_widthForLine'](_0x114660[_0x387647]));
return _0x39b993;

}return this['_widthForLine'](_0x114660);

},'_widthForLine':function(_0x23fac1){
for(var _0x1dd28e=0x0,_0x505375=0x0;
_0x505375<_0x23fac1['length'];
_0x505375++)_0x1dd28e+=this['widthMap'][_0x23fac1['charCodeAt'](_0x505375)-this['firstChar']]+this['letterSpacing'];
return _0x1dd28e;

},'heightForString':function(_0x1a6120){
return _0x1a6120['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x5677bc,_0xd175a6,_0x4ddc04,_0x534b6c){
'string'!=typeof _0x5677bc&&(_0x5677bc=_0x5677bc['toString']());
if(-0x1!==_0x5677bc['indexOf']('\x0a')){
_0x5677bc=_0x5677bc['split']('\x0a');
for(var _0x3b9fed=this['height']+this['lineSpacing'],_0x2064ad=0x0;
_0x2064ad<_0x5677bc['length'];
_0x2064ad++)this['draw'](_0x5677bc[_0x2064ad],_0xd175a6,_0x4ddc04+_0x2064ad*_0x3b9fed,_0x534b6c);

}else{
if(_0x534b6c==ig['Font']['ALIGN']['RIGHT']||_0x534b6c==ig['Font']['ALIGN']['CENTER'])_0x2064ad=this['_widthForLine'](_0x5677bc),_0xd175a6-=_0x534b6c==ig['Font']['ALIGN']['CENTER']?_0x2064ad/0x2:_0x2064ad;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x2064ad=0x0;
_0x2064ad<_0x5677bc['length'];
_0x2064ad++)_0x534b6c=_0x5677bc['charCodeAt'](_0x2064ad),_0xd175a6+=this['_drawChar'](_0x534b6c-this['firstChar'],_0xd175a6,_0x4ddc04);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x5677bc['length'];

}
},'_drawChar':function(_0x534132,_0x4821ac,_0x3d68e4){
if(!this['loaded']||0x0>_0x534132||_0x534132>=this['indices']['length'])return 0x0;
var _0x15ce4e=ig['system']['scale'],_0x14d53c=this['widthMap'][_0x534132]*_0x15ce4e,_0x53fddf=(this['height']-0x2)*_0x15ce4e;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x534132]*_0x15ce4e,0x0,_0x14d53c,_0x53fddf,ig['system']['getDrawPos'](_0x4821ac),ig['system']['getDrawPos'](_0x3d68e4),_0x14d53c,_0x53fddf),this['widthMap'][_0x534132]+this['letterSpacing'];

},'_loadMetrics':function(_0x5c3f78){
this['height']=_0x5c3f78['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0x4182b5=ig['getImagePixels'](_0x5c3f78,0x0,_0x5c3f78['height']-0x1,_0x5c3f78['width'],0x1),_0x2fb73e=0x0,_0x58b77b=0x0,_0x26c1b4=0x0;
_0x26c1b4<_0x5c3f78['width'];
_0x26c1b4++){
var _0x20e503=0x4*_0x26c1b4+0x3;
0x7f<_0x4182b5['data'][_0x20e503]?_0x58b77b++:0x80>_0x4182b5['data'][_0x20e503]&&_0x58b77b&&(this['widthMap']['push'](_0x58b77b),this['indices']['push'](_0x26c1b4-_0x58b77b),_0x2fb73e++,_0x58b77b=0x0);

}this['widthMap']['push'](_0x58b77b),this['indices']['push'](_0x26c1b4-_0x58b77b);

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
for(var _0x4e3695=new Audio(),_0x44efb2=0x0;
_0x44efb2<ig['Sound']['use']['length'];
_0x44efb2++){
var _0x30ee=ig['Sound']['use'][_0x44efb2];
if(_0x4e3695['canPlayType'](_0x30ee['mime'])){
this['format']=_0x30ee;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0xd33955,_0x3a862f,_0x576ca9){
var _0x3e266b=ig['prefix']+_0xd33955['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0xd33955]){
if(_0x3a862f&&this['clips'][_0xd33955]['length']<ig['Sound']['channels'])for(_0x3a862f=this['clips'][_0xd33955]['length'];
_0x3a862f<ig['Sound']['channels'];
_0x3a862f++){
var _0x1da78c=new Audio(_0x3e266b);
_0x1da78c['load'](),this['clips'][_0xd33955]['push'](_0x1da78c);

}return this['clips'][_0xd33955][0x0];

}var _0x31be74=new Audio(_0x3e266b);
_0x576ca9&&(_0x31be74['addEventListener']('canplaythrough',function _0x1e95c7(_0x19b1ab){
_0x31be74['removeEventListener']('canplaythrough',_0x1e95c7,!0x1),_0x576ca9(_0xd33955,!0x0,_0x19b1ab);

},!0x1),_0x31be74['addEventListener']('error',function(_0x37e6c2){
_0x576ca9(_0xd33955,!0x1,_0x37e6c2);

},!0x1)),_0x31be74['preload']='auto',_0x31be74['load'](),this['clips'][_0xd33955]=[_0x31be74];
if(_0x3a862f){
for(_0x3a862f=0x1;
_0x3a862f<ig['Sound']['channels'];
_0x3a862f++)_0x1da78c=new Audio(_0x3e266b),_0x1da78c['load'](),this['clips'][_0xd33955]['push'](_0x1da78c);

}return _0x31be74;

},'get':function(_0x5c7a40){
_0x5c7a40=this['clips'][_0x5c7a40];
for(var _0x120dae=0x0,_0x1a95af;
_0x1a95af=_0x5c7a40[_0x120dae++];
)if(_0x1a95af['paused']||_0x1a95af['ended'])return _0x1a95af['ended']&&(_0x1a95af['currentTime']=0x0),_0x1a95af;
return _0x5c7a40[0x0]['pause'](),_0x5c7a40[0x0]['currentTime']=0x0,_0x5c7a40[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x32de52,_0x602fe2){
if(ig['Sound']['enabled']){
var _0x1ab6d7=ig['soundManager']['load'](_0x32de52 instanceof ig['Sound']?_0x32de52['path']:_0x32de52,!0x1);
_0x1ab6d7['loop']=this['_loop'],_0x1ab6d7['volume']=this['_volume'],_0x1ab6d7['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x1ab6d7),_0x602fe2&&(this['namedTracks'][_0x602fe2]=_0x1ab6d7),this['currentTrack']||(this['currentTrack']=_0x1ab6d7);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x56d5d2){
if(_0x56d5d2&&this['namedTracks'][_0x56d5d2])_0x56d5d2=this['namedTracks'][_0x56d5d2],_0x56d5d2!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x56d5d2);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x2abcf5){
this['_loop']=_0x2abcf5;
for(var _0xfb3c57 in this['tracks'])this['tracks'][_0xfb3c57]['loop']=_0x2abcf5;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x38638e){
this['_volume']=_0x38638e['limit'](0x0,0x1);
for(var _0x49e6b7 in this['tracks'])this['tracks'][_0x49e6b7]['volume']=this['_volume'];

},'fadeOut':function(_0x3dfcd7){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x3dfcd7),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x513474=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x513474?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x513474;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x5212d8,_0x3930cf){
this['path']=_0x5212d8,this['multiChannel']=!0x1!==_0x3930cf,this['load']();

},'load':function(_0x4dfce3){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x4dfce3):ig['addResource'](this):_0x4dfce3&&_0x4dfce3(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x1edf99,_0x8ded9c){
this['gameClass']=_0x1edf99,this['resources']=_0x8ded9c,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x34b3b1=0x0;
_0x34b3b1<this['resources']['length'];
_0x34b3b1++)this['_unloaded']['push'](this['resources'][_0x34b3b1]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x2fcc6f=0x0;
_0x2fcc6f<this['resources']['length'];
_0x2fcc6f++)this['loadResource'](this['resources'][_0x2fcc6f]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x4acf1e){
_0x4acf1e['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x171b47,_0x306e79){
if(_0x306e79)this['_unloaded']['erase'](_0x171b47);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x171b47;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x4e7685){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x4e7685||0x0;

},'set':function(_0xc1d3bc){
this['target']=_0xc1d3bc||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x2a1ee5=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x2a1ee5;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x703eb=Date['now']();
ig['Timer']['time']+=Math['min']((_0x703eb-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x703eb;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x4797f0,_0x51a322,_0x337e02,_0x172ab3,_0x77cd75){
this['fps']=_0x51a322,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x4797f0),this['resize'](_0x337e02,_0x172ab3,_0x77cd75),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x271e5e,_0x59af84,_0x19d4c3){
this['width']=_0x271e5e,this['height']=_0x59af84,this['scale']=_0x19d4c3||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x47ed7b){
this['running']?this['newGameClass']=_0x47ed7b:this['setGameNow'](_0x47ed7b);

},'setGameNow':function(_0x1611e9){
ig['game']=new _0x1611e9(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x5f55ed){
if('function'==typeof _0x5f55ed['run'])this['delegate']=_0x5f55ed,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x4245ce){
this['context']['fillStyle']=_0x4245ce,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x210228){
return Math['round'](_0x210228)*this['scale'];

},'SMOOTH':function(_0x5ce163){
return Math['round'](_0x5ce163*this['scale']);

},'SUBPIXEL':function(_0xc022ce){
return _0xc022ce*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x1a711c,_0xa170d0){
ig['setVendorAttribute'](_0xa170d0,'imageSmoothingEnabled',!0x1),_0x1a711c['style']['imageRendering']='-moz-crisp-edges',_0x1a711c['style']['imageRendering']='-o-crisp-edges',_0x1a711c['style']['imageRendering']='-webkit-optimize-contrast',_0x1a711c['style']['imageRendering']='crisp-edges',_0x1a711c['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x36db9c,_0xcd55da){
ig['setVendorAttribute'](_0xcd55da,'imageSmoothingEnabled',!0x0),_0x36db9c['style']['imageRendering']='',_0x36db9c['style']['msInterpolationMode']='';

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
var _0x4b6a99=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('wheel',_0x4b6a99,!0x1),ig['system']['canvas']['addEventListener']('mousewheel',_0x4b6a99,!0x1),ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x4b6a99,!0x1),ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1),ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none');

}
},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1);

},'mousewheel':function(_0x5f1846){
var _0x340299=this['bindings'][0x0<(_0x5f1846['wheelDelta']?_0x5f1846['wheelDelta']:-0x1*_0x5f1846['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x340299&&(this['actions'][_0x340299]=!0x0,this['presses'][_0x340299]=!0x0,this['delayedKeyup'][_0x340299]=!0x0,_0x5f1846['stopPropagation'](),_0x5f1846['preventDefault']());

},'mousemove':function(_0x3cf979){
var _0x3f6dd8=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3f6dd8=ig['system']['scale']*(_0x3f6dd8/ ig['system']['realWidth']),_0x16c99d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x16c99d=ig['system']['canvas']['getBoundingClientRect']()),_0x3cf979=_0x3cf979['touches']?_0x3cf979['touches'][0x0]:_0x3cf979,this['mouse']['x']=(_0x3cf979['clientX']-_0x16c99d['left'])/_0x3f6dd8,this['mouse']['y']=(_0x3cf979['clientY']-_0x16c99d['top'])/_0x3f6dd8;

},'contextmenu':function(_0x4a0020){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x4a0020['stopPropagation'](),_0x4a0020['preventDefault']());

},'keydown':function(_0x286944){
var _0x22a926=_0x286944['target']['tagName'];
if(!('INPUT'==_0x22a926||'TEXTAREA'==_0x22a926)){
if(_0x22a926='keydown'==_0x286944['type']?_0x286944['keyCode']:0x2==_0x286944['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x286944['type']||'mousedown'==_0x286944['type'])&&this['mousemove'](_0x286944),_0x22a926=this['bindings'][_0x22a926])this['actions'][_0x22a926]=!0x0,this['locks'][_0x22a926]||(this['presses'][_0x22a926]=!0x0,this['locks'][_0x22a926]=!0x0),_0x286944['stopPropagation'](),_0x286944['preventDefault']();

}
},'keyup':function(_0x3290ad){
var _0x378fe6=_0x3290ad['target']['tagName'];
if(!('INPUT'==_0x378fe6||'TEXTAREA'==_0x378fe6)){
if(_0x378fe6=this['bindings']['keyup'==_0x3290ad['type']?_0x3290ad['keyCode']:0x2==_0x3290ad['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x378fe6]=!0x0,_0x3290ad['stopPropagation'](),_0x3290ad['preventDefault']();

}
},'devicemotion':function(_0x1fdced){
this['accel']=_0x1fdced['accelerationIncludingGravity'];

},'bind':function(_0x7d7306,_0x275a75){
0x0>_0x7d7306?this['initMouse']():0x0<_0x7d7306&&this['initKeyboard'](),this['bindings'][_0x7d7306]=_0x275a75;

},'bindTouch':function(_0x423a1d,_0x2360b7){
var _0x26258e=ig['$'](_0x423a1d),_0xbffede=this;
_0x26258e['addEventListener']('touchstart',function(_0x157e32){
_0xbffede['touchStart'](_0x157e32,_0x2360b7);

},!0x1),_0x26258e['addEventListener']('touchend',function(_0x1f7fbe){
_0xbffede['touchEnd'](_0x1f7fbe,_0x2360b7);

},!0x1),_0x26258e['addEventListener']('MSPointerDown',function(_0x4c011d){
_0xbffede['touchStart'](_0x4c011d,_0x2360b7);

},!0x1),_0x26258e['addEventListener']('MSPointerUp',function(_0x135c13){
_0xbffede['touchEnd'](_0x135c13,_0x2360b7);

},!0x1);

},'unbind':function(_0x1d8258){
this['delayedKeyup'][this['bindings'][_0x1d8258]]=!0x0,this['bindings'][_0x1d8258]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x2381f0){
return this['actions'][_0x2381f0];

},'pressed':function(_0x1987a5){
return this['presses'][_0x1987a5];

},'released':function(_0x145a4d){
return!!this['delayedKeyup'][_0x145a4d];

},'clearPressed':function(){
for(var _0x2853dd in this['delayedKeyup'])this['actions'][_0x2853dd]=!0x1,this['locks'][_0x2853dd]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x3256c6,_0x1d12f0){
return this['actions'][_0x1d12f0]=!0x0,this['presses'][_0x1d12f0]=!0x0,_0x3256c6['stopPropagation'](),_0x3256c6['preventDefault'](),!0x1;

},'touchEnd':function(_0x4a5511,_0x25dd48){
return this['delayedKeyup'][_0x25dd48]=!0x0,_0x4a5511['stopPropagation'](),_0x4a5511['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x524bb6,_0x615e03,_0x3316ef,_0x1b8806,_0x4efabd,_0x250b4f,_0x52c88d){
ig['system']=new ig['System'](_0x524bb6,_0x3316ef,_0x1b8806,_0x4efabd,_0x250b4f||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x52c88d||ig['Loader'])(_0x615e03,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x34a583,_0x2fbe54,_0x51520d){
this['width']=_0x2fbe54,this['height']=_0x51520d,this['image']=new ig['Image'](_0x34a583);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0xaf49e0,_0x9675ee,_0xdf310a,_0x3552cb){
this['sheet']=_0xaf49e0,this['pivot']={
'x':_0xaf49e0['width']/0x2,'y':_0xaf49e0['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x9675ee,this['sequence']=_0xdf310a,this['stop']=!!_0x3552cb,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x1c1593){
this['timer']['set'](this['frameTime']*-_0x1c1593-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x580815=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x580815/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x580815%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x3b1dbd,_0x3358d7){
var _0x36a806=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x3b1dbd>ig['system']['width']||_0x3358d7>ig['system']['height']||(0x0>_0x3b1dbd+_0x36a806||0x0>_0x3358d7+_0x36a806)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x3b1dbd,_0x3358d7,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x3b1dbd+this['pivot']['x']),ig['system']['getDrawPos'](_0x3358d7+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x51a57c,_0x262ee4,_0x4d62f7){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x51a57c,this['pos']['y']=this['last']['y']=_0x262ee4,ig['merge'](this,_0x4d62f7);

},'reset':function(_0x51fb9a,_0x357ece,_0x3a0c8a){
var _0x34bcbf=this['constructor']['prototype'];
this['pos']['x']=_0x51fb9a,this['pos']['y']=_0x357ece,this['last']['x']=_0x51fb9a,this['last']['y']=_0x357ece,this['vel']['x']=_0x34bcbf['vel']['x'],this['vel']['y']=_0x34bcbf['vel']['y'],this['accel']['x']=_0x34bcbf['accel']['x'],this['accel']['y']=_0x34bcbf['accel']['y'],this['health']=_0x34bcbf['health'],this['_killed']=_0x34bcbf['_killed'],this['standing']=_0x34bcbf['standing'],this['type']=_0x34bcbf['type'],this['checkAgainst']=_0x34bcbf['checkAgainst'],this['collides']=_0x34bcbf['collides'],ig['merge'](this,_0x3a0c8a);

},'addAnim':function(_0x509c87,_0x1f7840,_0x1dee73,_0x6a5d0a){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x509c87+'\x20to.';
return _0x1f7840=new ig['Animation'](this['animSheet'],_0x1f7840,_0x1dee73,_0x6a5d0a),this['anims'][_0x509c87]=_0x1f7840,this['currentAnim']||(this['currentAnim']=_0x1f7840),_0x1f7840;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x384173=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x384173),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x282fe4,_0x1b4bf6,_0x37326f,_0x14c198){
return _0x1b4bf6?(_0x282fe4+_0x1b4bf6*ig['system']['tick'])['limit'](-_0x14c198,_0x14c198):_0x37326f?(_0x1b4bf6=_0x37326f*ig['system']['tick'],0x0<_0x282fe4-_0x1b4bf6?_0x282fe4-_0x1b4bf6:0x0>_0x282fe4+_0x1b4bf6?_0x282fe4+_0x1b4bf6:0x0):_0x282fe4['limit'](-_0x14c198,_0x14c198);

},'handleMovementTrace':function(_0x290227){
this['standing']=!0x1,_0x290227['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x290227['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x290227['collision']['slope']){
var _0x33152c=_0x290227['collision']['slope'];
if(0x0<this['bounciness']){
var _0x272966=this['vel']['x']*_0x33152c['nx']+this['vel']['y']*_0x33152c['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x33152c['nx']*_0x272966)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x33152c['ny']*_0x272966)*this['bounciness'];

}else _0x272966=(this['vel']['x']*_0x33152c['x']+this['vel']['y']*_0x33152c['y'])/(_0x33152c['x']*_0x33152c['x']+_0x33152c['y']*_0x33152c['y']),this['vel']['x']=_0x33152c['x']*_0x272966,this['vel']['y']=_0x33152c['y']*_0x272966,_0x33152c=Math['atan2'](_0x33152c['x'],_0x33152c['y']),_0x33152c>this['slopeStanding']['min']&&_0x33152c<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x290227['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x33a643){
this['health']-=_0x33a643,0x0>=this['health']&&this['kill']();

},'touches':function(_0xe302){
return!(this['pos']['x']>=_0xe302['pos']['x']+_0xe302['size']['x']||this['pos']['x']+this['size']['x']<=_0xe302['pos']['x']||this['pos']['y']>=_0xe302['pos']['y']+_0xe302['size']['y']||this['pos']['y']+this['size']['y']<=_0xe302['pos']['y']);

},'distanceTo':function(_0x186351){
var _0xad80a3=this['pos']['x']+this['size']['x']/0x2-(_0x186351['pos']['x']+_0x186351['size']['x']/0x2);
return _0x186351=this['pos']['y']+this['size']['y']/0x2-(_0x186351['pos']['y']+_0x186351['size']['y']/0x2),Math['sqrt'](_0xad80a3*_0xad80a3+_0x186351*_0x186351);

},'angleTo':function(_0xb24f8e){
return Math['atan2'](_0xb24f8e['pos']['y']+_0xb24f8e['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0xb24f8e['pos']['x']+_0xb24f8e['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x344792,_0x48fc4c){
_0x344792['checkAgainst']&_0x48fc4c['type']&&_0x344792['check'](_0x48fc4c),_0x48fc4c['checkAgainst']&_0x344792['type']&&_0x48fc4c['check'](_0x344792),_0x344792['collides']&&_0x48fc4c['collides']&&_0x344792['collides']+_0x48fc4c['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x344792,_0x48fc4c);

},ig['Entity']['solveCollision']=function(_0x2f127b,_0x5ab6ca){
var _0x4176b9=null;
if(_0x2f127b['collides']==ig['Entity']['COLLIDES']['LITE']||_0x5ab6ca['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4176b9=_0x2f127b;
else{
if(_0x5ab6ca['collides']==ig['Entity']['COLLIDES']['LITE']||_0x2f127b['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4176b9=_0x5ab6ca;

}_0x2f127b['last']['x']+_0x2f127b['size']['x']>_0x5ab6ca['last']['x']&&_0x2f127b['last']['x']<_0x5ab6ca['last']['x']+_0x5ab6ca['size']['x']?(_0x2f127b['last']['y']<_0x5ab6ca['last']['y']?ig['Entity']['seperateOnYAxis'](_0x2f127b,_0x5ab6ca,_0x4176b9):ig['Entity']['seperateOnYAxis'](_0x5ab6ca,_0x2f127b,_0x4176b9),_0x2f127b['collideWith'](_0x5ab6ca,'y'),_0x5ab6ca['collideWith'](_0x2f127b,'y')):_0x2f127b['last']['y']+_0x2f127b['size']['y']>_0x5ab6ca['last']['y']&&_0x2f127b['last']['y']<_0x5ab6ca['last']['y']+_0x5ab6ca['size']['y']&&(_0x2f127b['last']['x']<_0x5ab6ca['last']['x']?ig['Entity']['seperateOnXAxis'](_0x2f127b,_0x5ab6ca,_0x4176b9):ig['Entity']['seperateOnXAxis'](_0x5ab6ca,_0x2f127b,_0x4176b9),_0x2f127b['collideWith'](_0x5ab6ca,'x'),_0x5ab6ca['collideWith'](_0x2f127b,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x1bee7f,_0x373c59,_0x32ad37){
var _0x55078a=_0x1bee7f['pos']['x']+_0x1bee7f['size']['x']-_0x373c59['pos']['x'];
_0x32ad37?(_0x32ad37['vel']['x']=-_0x32ad37['vel']['x']*_0x32ad37['bounciness']+(_0x1bee7f===_0x32ad37?_0x373c59:_0x1bee7f)['vel']['x'],_0x373c59=ig['game']['collisionMap']['trace'](_0x32ad37['pos']['x'],_0x32ad37['pos']['y'],_0x32ad37==_0x1bee7f?-_0x55078a:_0x55078a,0x0,_0x32ad37['size']['x'],_0x32ad37['size']['y']),_0x32ad37['pos']['x']=_0x373c59['pos']['x']):(_0x32ad37=(_0x1bee7f['vel']['x']-_0x373c59['vel']['x'])/0x2,_0x1bee7f['vel']['x']=-_0x32ad37,_0x373c59['vel']['x']=_0x32ad37,_0x32ad37=ig['game']['collisionMap']['trace'](_0x1bee7f['pos']['x'],_0x1bee7f['pos']['y'],-_0x55078a/0x2,0x0,_0x1bee7f['size']['x'],_0x1bee7f['size']['y']),_0x1bee7f['pos']['x']=Math['floor'](_0x32ad37['pos']['x']),_0x1bee7f=ig['game']['collisionMap']['trace'](_0x373c59['pos']['x'],_0x373c59['pos']['y'],_0x55078a/0x2,0x0,_0x373c59['size']['x'],_0x373c59['size']['y']),_0x373c59['pos']['x']=Math['ceil'](_0x1bee7f['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x5ddff3,_0x5ba8ef,_0x28bc79){
var _0x420559=_0x5ddff3['pos']['y']+_0x5ddff3['size']['y']-_0x5ba8ef['pos']['y'];
if(_0x28bc79){
_0x5ba8ef=_0x5ddff3===_0x28bc79?_0x5ba8ef:_0x5ddff3,_0x28bc79['vel']['y']=-_0x28bc79['vel']['y']*_0x28bc79['bounciness']+_0x5ba8ef['vel']['y'];
var _0x3600c0=0x0;
_0x28bc79==_0x5ddff3&&Math['abs'](_0x28bc79['vel']['y']-_0x5ba8ef['vel']['y'])<_0x28bc79['minBounceVelocity']&&(_0x28bc79['standing']=!0x0,_0x3600c0=_0x5ba8ef['vel']['x']*ig['system']['tick']),_0x5ddff3=ig['game']['collisionMap']['trace'](_0x28bc79['pos']['x'],_0x28bc79['pos']['y'],_0x3600c0,_0x28bc79==_0x5ddff3?-_0x420559:_0x420559,_0x28bc79['size']['x'],_0x28bc79['size']['y']),_0x28bc79['pos']['y']=_0x5ddff3['pos']['y'],_0x28bc79['pos']['x']=_0x5ddff3['pos']['x'];

}else ig['game']['gravity']&&(_0x5ba8ef['standing']||0x0<_0x5ddff3['vel']['y'])?(_0x28bc79=ig['game']['collisionMap']['trace'](_0x5ddff3['pos']['x'],_0x5ddff3['pos']['y'],0x0,-(_0x5ddff3['pos']['y']+_0x5ddff3['size']['y']-_0x5ba8ef['pos']['y']),_0x5ddff3['size']['x'],_0x5ddff3['size']['y']),_0x5ddff3['pos']['y']=_0x28bc79['pos']['y'],0x0<_0x5ddff3['bounciness']&&_0x5ddff3['vel']['y']>_0x5ddff3['minBounceVelocity']?_0x5ddff3['vel']['y']*=-_0x5ddff3['bounciness']:(_0x5ddff3['standing']=!0x0,_0x5ddff3['vel']['y']=0x0)):(_0x28bc79=(_0x5ddff3['vel']['y']-_0x5ba8ef['vel']['y'])/0x2,_0x5ddff3['vel']['y']=-_0x28bc79,_0x5ba8ef['vel']['y']=_0x28bc79,_0x3600c0=_0x5ba8ef['vel']['x']*ig['system']['tick'],_0x28bc79=ig['game']['collisionMap']['trace'](_0x5ddff3['pos']['x'],_0x5ddff3['pos']['y'],_0x3600c0,-_0x420559/0x2,_0x5ddff3['size']['x'],_0x5ddff3['size']['y']),_0x5ddff3['pos']['y']=_0x28bc79['pos']['y'],_0x5ddff3=ig['game']['collisionMap']['trace'](_0x5ba8ef['pos']['x'],_0x5ba8ef['pos']['y'],0x0,_0x420559/0x2,_0x5ba8ef['size']['x'],_0x5ba8ef['size']['y']),_0x5ba8ef['pos']['y']=_0x5ddff3['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x3fe395,_0x53b14d){
this['tilesize']=_0x3fe395,this['data']=_0x53b14d,this['height']=_0x53b14d['length'],this['width']=_0x53b14d[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x45338c,_0x13c81e){
var _0x5af647=Math['floor'](_0x45338c/this['tilesize']),_0xf9dd34=Math['floor'](_0x13c81e/this['tilesize']);
return 0x0<=_0x5af647&&_0x5af647<this['width']&&0x0<=_0xf9dd34&&_0xf9dd34<this['height']?this['data'][_0xf9dd34][_0x5af647]:0x0;

},'setTile':function(_0x117e41,_0x1340e1,_0x424677){
_0x117e41=Math['floor'](_0x117e41/this['tilesize']),_0x1340e1=Math['floor'](_0x1340e1/this['tilesize']),0x0<=_0x117e41&&_0x117e41<this['width']&&0x0<=_0x1340e1&&_0x1340e1<this['height']&&(this['data'][_0x1340e1][_0x117e41]=_0x424677);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x587725,_0x5a8e7d,_0x3757ba){
this['parent'](_0x587725,_0x5a8e7d),this['tiledef']=_0x3757ba||ig['CollisionMap']['defaultTileDef'];
for(var _0x38c2a5 in this['tiledef'])_0x38c2a5|0x0>this['lastSlope']&&(this['lastSlope']=_0x38c2a5|0x0);

},'trace':function(_0x4f7102,_0x480780,_0x27f05c,_0x50a052,_0x31914c,_0x474699){
var _0x437415={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x4f7102,'y':_0x480780
},'tile':{
'x':0x0,'y':0x0
}
},_0x27b4ba=Math['ceil'](Math['max'](Math['abs'](_0x27f05c),Math['abs'](_0x50a052))/this['tilesize']);
if(0x1<_0x27b4ba){
for(var _0x25d212=_0x27f05c/_0x27b4ba,_0x3004bb=_0x50a052/_0x27b4ba,_0x11a607=0x0;
_0x11a607<_0x27b4ba&&(_0x25d212||_0x3004bb)&&!(this['_traceStep'](_0x437415,_0x4f7102,_0x480780,_0x25d212,_0x3004bb,_0x31914c,_0x474699,_0x27f05c,_0x50a052,_0x11a607),_0x4f7102=_0x437415['pos']['x'],_0x480780=_0x437415['pos']['y'],_0x437415['collision']['x']&&(_0x27f05c=_0x25d212=0x0),_0x437415['collision']['y']&&(_0x50a052=_0x3004bb=0x0),_0x437415['collision']['slope']);
_0x11a607++);

}else this['_traceStep'](_0x437415,_0x4f7102,_0x480780,_0x27f05c,_0x50a052,_0x31914c,_0x474699,_0x27f05c,_0x50a052,0x0);
return _0x437415;

},'_traceStep':function(_0x5c7fc,_0x559e88,_0x503d42,_0x18026e,_0x4090d7,_0x56a093,_0x26ec00,_0x274cc4,_0x17656b,_0x4279b6){
_0x5c7fc['pos']['x']+=_0x18026e,_0x5c7fc['pos']['y']+=_0x4090d7;
var _0x3ba301=0x0;
if(_0x18026e){
var _0x4f0381=0x0<_0x18026e?_0x56a093:0x0,_0x136a96=0x0>_0x18026e?this['tilesize']:0x0,_0x3ba301=Math['max'](Math['floor'](_0x503d42/this['tilesize']),0x0),_0x2572d3=Math['min'](Math['ceil']((_0x503d42+_0x26ec00)/this['tilesize']),this['height']);
_0x18026e=Math['floor']((_0x5c7fc['pos']['x']+_0x4f0381)/this['tilesize']);
var _0x54b639=Math['floor']((_0x559e88+_0x4f0381)/this['tilesize']);
if(0x0<_0x4279b6||_0x18026e==_0x54b639||0x0>_0x54b639||_0x54b639>=this['width'])_0x54b639=-0x1;
if(0x0<=_0x18026e&&_0x18026e<this['width']){
for(var _0x1e4fb2=_0x3ba301;
_0x1e4fb2<_0x2572d3&&!(-0x1!=_0x54b639&&(_0x3ba301=this['data'][_0x1e4fb2][_0x54b639],0x1<_0x3ba301&&_0x3ba301<=this['lastSlope']&&this['_checkTileDef'](_0x5c7fc,_0x3ba301,_0x559e88,_0x503d42,_0x274cc4,_0x17656b,_0x56a093,_0x26ec00,_0x54b639,_0x1e4fb2)));
_0x1e4fb2++)if(_0x3ba301=this['data'][_0x1e4fb2][_0x18026e],0x1==_0x3ba301||_0x3ba301>this['lastSlope']||0x1<_0x3ba301&&this['_checkTileDef'](_0x5c7fc,_0x3ba301,_0x559e88,_0x503d42,_0x274cc4,_0x17656b,_0x56a093,_0x26ec00,_0x18026e,_0x1e4fb2)){
if(0x1<_0x3ba301&&_0x3ba301<=this['lastSlope']&&_0x5c7fc['collision']['slope'])break;
_0x5c7fc['collision']['x']=!0x0,_0x5c7fc['tile']['x']=_0x3ba301,_0x559e88=_0x5c7fc['pos']['x']=_0x18026e*this['tilesize']-_0x4f0381+_0x136a96,_0x274cc4=0x0;
break;

}
}
}if(_0x4090d7){
_0x4f0381=0x0<_0x4090d7?_0x26ec00:0x0,_0x4090d7=0x0>_0x4090d7?this['tilesize']:0x0,_0x3ba301=Math['max'](Math['floor'](_0x5c7fc['pos']['x']/this['tilesize']),0x0),_0x136a96=Math['min'](Math['ceil']((_0x5c7fc['pos']['x']+_0x56a093)/this['tilesize']),this['width']),_0x1e4fb2=Math['floor']((_0x5c7fc['pos']['y']+_0x4f0381)/this['tilesize']),_0x2572d3=Math['floor']((_0x503d42+_0x4f0381)/this['tilesize']);
if(0x0<_0x4279b6||_0x1e4fb2==_0x2572d3||0x0>_0x2572d3||_0x2572d3>=this['height'])_0x2572d3=-0x1;
if(0x0<=_0x1e4fb2&&_0x1e4fb2<this['height']){
for(_0x18026e=_0x3ba301;
_0x18026e<_0x136a96&&!(-0x1!=_0x2572d3&&(_0x3ba301=this['data'][_0x2572d3][_0x18026e],0x1<_0x3ba301&&_0x3ba301<=this['lastSlope']&&this['_checkTileDef'](_0x5c7fc,_0x3ba301,_0x559e88,_0x503d42,_0x274cc4,_0x17656b,_0x56a093,_0x26ec00,_0x18026e,_0x2572d3)));
_0x18026e++)if(_0x3ba301=this['data'][_0x1e4fb2][_0x18026e],0x1==_0x3ba301||_0x3ba301>this['lastSlope']||0x1<_0x3ba301&&this['_checkTileDef'](_0x5c7fc,_0x3ba301,_0x559e88,_0x503d42,_0x274cc4,_0x17656b,_0x56a093,_0x26ec00,_0x18026e,_0x1e4fb2)){
if(0x1<_0x3ba301&&_0x3ba301<=this['lastSlope']&&_0x5c7fc['collision']['slope'])break;
_0x5c7fc['collision']['y']=!0x0,_0x5c7fc['tile']['y']=_0x3ba301,_0x5c7fc['pos']['y']=_0x1e4fb2*this['tilesize']-_0x4f0381+_0x4090d7;
break;

}
}
}
},'_checkTileDef':function(_0x19b6d7,_0xb5f5fb,_0x4b3333,_0x2fa8f1,_0xcb53e8,_0x412a42,_0x27c479,_0x43af8f,_0x211b52,_0x30939b){
var _0x418d21=this['tiledef'][_0xb5f5fb];
if(!_0x418d21)return!0x1;
_0xb5f5fb=(_0x418d21[0x2]-_0x418d21[0x0])*this['tilesize'];
var _0x4622fc=(_0x418d21[0x3]-_0x418d21[0x1])*this['tilesize'],_0x58e785=_0x418d21[0x4];
_0x27c479=_0x4b3333+_0xcb53e8+(0x0>_0x4622fc?_0x27c479:0x0)-(_0x211b52+_0x418d21[0x0])*this['tilesize'],_0x43af8f=_0x2fa8f1+_0x412a42+(0x0<_0xb5f5fb?_0x43af8f:0x0)-(_0x30939b+_0x418d21[0x1])*this['tilesize'];
if(0x0<_0xb5f5fb*_0x43af8f-_0x4622fc*_0x27c479){
if(0x0>_0xcb53e8*-_0x4622fc+_0x412a42*_0xb5f5fb)return _0x58e785;
_0x211b52=Math['sqrt'](_0xb5f5fb*_0xb5f5fb+_0x4622fc*_0x4622fc),_0x30939b=_0x4622fc/_0x211b52,_0x211b52=-_0xb5f5fb/_0x211b52;
var _0x228df8=_0x27c479*_0x30939b+_0x43af8f*_0x211b52,_0x418d21=_0x30939b*_0x228df8,_0x228df8=_0x211b52*_0x228df8;
if(_0x418d21*_0x418d21+_0x228df8*_0x228df8>=_0xcb53e8*_0xcb53e8+_0x412a42*_0x412a42)return _0x58e785||0.5>_0xb5f5fb*(_0x43af8f-_0x412a42)-_0x4622fc*(_0x27c479-_0xcb53e8);
return _0x19b6d7['pos']['x']=_0x4b3333+_0xcb53e8-_0x418d21,_0x19b6d7['pos']['y']=_0x2fa8f1+_0x412a42-_0x228df8,_0x19b6d7['collision']['slope']={
'x':_0xb5f5fb,'y':_0x4622fc,'nx':_0x30939b,'ny':_0x211b52
},!0x0;

}return!0x1;

}
});
var _0x5b1f91=0x1/0x3,_0x43a886=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x43a886,!0x0],0x6:[0x0,_0x43a886,0x1,_0x5b1f91,!0x0],0x7:[0x0,_0x5b1f91,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x43a886,0x1,0x1,0x0,!0x0],0x2b:[_0x5b1f91,0x1,_0x43a886,0x0,!0x0],0x36:[0x0,0x1,_0x5b1f91,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x5b1f91,!0x0],0x1c:[0x0,_0x5b1f91,0x1,_0x43a886,!0x0],0x1d:[0x0,_0x43a886,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x5b1f91,0x1,!0x0],0x2c:[_0x5b1f91,0x0,_0x43a886,0x1,!0x0],0x37:[_0x43a886,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x5b1f91,0x0,0x0,!0x0],0x11:[0x1,_0x43a886,0x0,_0x5b1f91,!0x0],0x12:[0x1,0x1,0x0,_0x43a886,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x5b1f91,0x1,0x0,0x0,!0x0],0x29:[_0x43a886,0x1,_0x5b1f91,0x0,!0x0],0x34:[0x1,0x1,_0x43a886,0x0,!0x0],0x26:[0x1,_0x43a886,0x0,0x1,!0x0],0x27:[0x1,_0x5b1f91,0x0,_0x43a886,!0x0],0x28:[0x1,0x0,0x0,_0x5b1f91,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x43a886,0x1,!0x0],0x2a:[_0x43a886,0x0,_0x5b1f91,0x1,!0x0],0x35:[_0x5b1f91,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x4e8989,_0x23685c,_0x45e3b0,_0x2456c9){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x4e8989+_0x45e3b0,'y':_0x23685c+_0x2456c9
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

},'init':function(_0x270eea,_0x4e39ad,_0x201647){
this['parent'](_0x270eea,_0x4e39ad),this['setTileset'](_0x201647);

},'setTileset':function(_0x407ea7){
this['tilesetName']=_0x407ea7 instanceof ig['Image']?_0x407ea7['path']:_0x407ea7,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x4d0c7c,_0x270e40){
this['scroll']['x']=_0x4d0c7c/this['distance'],this['scroll']['y']=_0x270e40/this['distance'];

},'preRenderMapToChunks':function(){
var _0x3b7fa2=this['width']*this['tilesize']*ig['system']['scale'],_0x21fe78=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x3b7fa2,_0x21fe78),this['chunkSize']);
var _0x3180d1=Math['ceil'](_0x3b7fa2/this['chunkSize']),_0xc2153f=Math['ceil'](_0x21fe78/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x9c092f=0x0;
_0x9c092f<_0xc2153f;
_0x9c092f++){
this['preRenderedChunks'][_0x9c092f]=[];
for(var _0x3fc585=0x0;
_0x3fc585<_0x3180d1;
_0x3fc585++)this['preRenderedChunks'][_0x9c092f][_0x3fc585]=this['preRenderChunk'](_0x3fc585,_0x9c092f,_0x3fc585==_0x3180d1-0x1?_0x3b7fa2-_0x3fc585*this['chunkSize']:this['chunkSize'],_0x9c092f==_0xc2153f-0x1?_0x21fe78-_0x9c092f*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0xf3e199,_0xcbfc3a,_0x5655e9,_0x4e6d55){
var _0x3291f6=_0x5655e9/this['tilesize']/ ig['system']['scale']+0x1,_0x2949d3=_0x4e6d55/this['tilesize']/ ig['system']['scale']+0x1,_0x3f2787=_0xf3e199*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x40857c=_0xcbfc3a*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0xf3e199=Math['floor'](_0xf3e199*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0xcbfc3a=Math['floor'](_0xcbfc3a*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x52e19d=ig['$new']('canvas');
_0x52e19d['width']=_0x5655e9,_0x52e19d['height']=_0x4e6d55,_0x52e19d['retinaResolutionEnabled']=!0x1,_0x4e6d55=_0x52e19d['getContext']('2d'),ig['System']['scaleMode'](_0x52e19d,_0x4e6d55),_0x5655e9=ig['system']['context'],ig['system']['context']=_0x4e6d55;
for(_0x4e6d55=0x0;
_0x4e6d55<_0x3291f6;
_0x4e6d55++)for(var _0xbdb0d7=0x0;
_0xbdb0d7<_0x2949d3;
_0xbdb0d7++)if(_0x4e6d55+_0xf3e199<this['width']&&_0xbdb0d7+_0xcbfc3a<this['height']){
var _0xfc7d8f=this['data'][_0xbdb0d7+_0xcbfc3a][_0x4e6d55+_0xf3e199];
_0xfc7d8f&&this['tiles']['drawTile'](_0x4e6d55*this['tilesize']-_0x3f2787,_0xbdb0d7*this['tilesize']-_0x40857c,_0xfc7d8f-0x1,this['tilesize']);

}return ig['system']['context']=_0x5655e9,_0x52e19d;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x1eb33a=ig['system']['getDrawPos'](this['scroll']['x']),_0x1c6567=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x66084f=this['width']*this['tilesize']*ig['system']['scale'],_0x1eb33a=(_0x1eb33a%_0x66084f+_0x66084f)%_0x66084f,_0x66084f=this['height']*this['tilesize']*ig['system']['scale'],_0x1c6567=(_0x1c6567%_0x66084f+_0x66084f)%_0x66084f;
var _0x66084f=Math['max'](Math['floor'](_0x1eb33a/this['chunkSize']),0x0),_0x2c1956=Math['max'](Math['floor'](_0x1c6567/this['chunkSize']),0x0),_0x4e1179=Math['ceil']((_0x1eb33a+ig['system']['realWidth'])/this['chunkSize']),_0x45c861=Math['ceil']((_0x1c6567+ig['system']['realHeight'])/this['chunkSize']),_0x582a42=this['preRenderedChunks'][0x0]['length'],_0x25efe4=this['preRenderedChunks']['length'];
this['repeat']||(_0x4e1179=Math['min'](_0x4e1179,_0x582a42),_0x45c861=Math['min'](_0x45c861,_0x25efe4));
for(var _0x4ea530=0x0;
_0x2c1956<_0x45c861;
_0x2c1956++){
for(var _0x45c38f=0x0,_0x1b867c=_0x66084f;
_0x1b867c<_0x4e1179;
_0x1b867c++){
var _0x2e976f=this['preRenderedChunks'][_0x2c1956%_0x25efe4][_0x1b867c%_0x582a42],_0x2cbd3e=-_0x1eb33a+_0x1b867c*this['chunkSize']-_0x45c38f,_0x52730e=-_0x1c6567+_0x2c1956*this['chunkSize']-_0x4ea530;
ig['system']['context']['drawImage'](_0x2e976f,_0x2cbd3e,_0x52730e),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x2cbd3e,_0x52730e,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x2e976f['width']<this['chunkSize']&&_0x2cbd3e+_0x2e976f['width']<ig['system']['realWidth']&&(_0x45c38f+=this['chunkSize']-_0x2e976f['width'],_0x4e1179++);

}this['repeat']&&_0x2e976f['height']<this['chunkSize']&&_0x52730e+_0x2e976f['height']<ig['system']['realHeight']&&(_0x4ea530+=this['chunkSize']-_0x2e976f['height'],_0x45c861++);

}
},'drawTiled':function(){
for(var _0x134943=0x0,_0x2c9f87=null,_0x2f19f7=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x959c50=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x2f0971=this['scroll']['x']%this['tilesize'],_0x151d8e=this['scroll']['y']%this['tilesize'],_0x5df025=-_0x2f0971-this['tilesize'],_0x2f0971=ig['system']['width']+this['tilesize']-_0x2f0971,_0x819e4a=ig['system']['height']+this['tilesize']-_0x151d8e,_0x1f5920=-0x1,_0x151d8e=-_0x151d8e-this['tilesize'];
_0x151d8e<_0x819e4a;
_0x1f5920++,_0x151d8e+=this['tilesize']){
var _0x1c0018=_0x1f5920+_0x959c50;
if(_0x1c0018>=this['height']||0x0>_0x1c0018){
if(!this['repeat'])continue;
_0x1c0018=(_0x1c0018%this['height']+this['height'])%this['height'];

}for(var _0x5a5a67=-0x1,_0x569d63=_0x5df025;
_0x569d63<_0x2f0971;
_0x5a5a67++,_0x569d63+=this['tilesize']){
_0x134943=_0x5a5a67+_0x2f19f7;
if(_0x134943>=this['width']||0x0>_0x134943){
if(!this['repeat'])continue;
_0x134943=(_0x134943%this['width']+this['width'])%this['width'];

}if(_0x134943=this['data'][_0x1c0018][_0x134943])(_0x2c9f87=this['anims'][_0x134943-0x1])?_0x2c9f87['draw'](_0x569d63,_0x151d8e):this['tiles']['drawTile'](_0x569d63,_0x151d8e,_0x134943-0x1,this['tilesize']);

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

},'loadLevel':function(_0x5eb215){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x2bb6ac=0x0;
_0x2bb6ac<_0x5eb215['entities']['length'];
_0x2bb6ac++){
var _0x2a7db4=_0x5eb215['entities'][_0x2bb6ac];
this['spawnEntity'](_0x2a7db4['type'],_0x2a7db4['x'],_0x2a7db4['y'],_0x2a7db4['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x2bb6ac=0x0;
_0x2bb6ac<_0x5eb215['layer']['length'];
_0x2bb6ac++)if(_0x2a7db4=_0x5eb215['layer'][_0x2bb6ac],'collision'==_0x2a7db4['name'])this['collisionMap']=new ig['CollisionMap'](_0x2a7db4['tilesize'],_0x2a7db4['data']);
else{
var _0x3c6608=new ig['BackgroundMap'](_0x2a7db4['tilesize'],_0x2a7db4['data'],_0x2a7db4['tilesetName']);
_0x3c6608['anims']=this['backgroundAnims'][_0x2a7db4['tilesetName']]||{

},_0x3c6608['repeat']=_0x2a7db4['repeat'],_0x3c6608['distance']=_0x2a7db4['distance'],_0x3c6608['foreground']=!!_0x2a7db4['foreground'],_0x3c6608['preRender']=!!_0x2a7db4['preRender'],_0x3c6608['name']=_0x2a7db4['name'],this['backgroundMaps']['push'](_0x3c6608);

}for(_0x2bb6ac=0x0;
_0x2bb6ac<this['entities']['length'];
_0x2bb6ac++)this['entities'][_0x2bb6ac]['ready']();

},'loadLevelDeferred':function(_0x4cb8cc){
this['_levelToLoad']=_0x4cb8cc;

},'getMapByName':function(_0xd9803d){
if('collision'==_0xd9803d)return this['collisionMap'];
for(var _0x11410d=0x0;
_0x11410d<this['backgroundMaps']['length'];
_0x11410d++)if(this['backgroundMaps'][_0x11410d]['name']==_0xd9803d)return this['backgroundMaps'][_0x11410d];
return null;

},'getEntityByName':function(_0x3e3f44){
return this['namedEntities'][_0x3e3f44];

},'getEntitiesByType':function(_0x4e5772){
_0x4e5772='string'===typeof _0x4e5772?ig['global'][_0x4e5772]:_0x4e5772;
for(var _0x3676b8=[],_0x4f5b26=0x0;
_0x4f5b26<this['entities']['length'];
_0x4f5b26++){
var _0xcf829a=this['entities'][_0x4f5b26];
_0xcf829a instanceof _0x4e5772&&!_0xcf829a['_killed']&&_0x3676b8['push'](_0xcf829a);

}return _0x3676b8;

},'spawnEntity':function(_0xc89cd1,_0x385969,_0x3229d1,_0x28e10a){
var _0x457fc0='string'===typeof _0xc89cd1?ig['global'][_0xc89cd1]:_0xc89cd1;
if(!_0x457fc0)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0xc89cd1;
return _0xc89cd1=new _0x457fc0(_0x385969,_0x3229d1,_0x28e10a||{

}),this['entities']['push'](_0xc89cd1),_0xc89cd1['name']&&(this['namedEntities'][_0xc89cd1['name']]=_0xc89cd1),_0xc89cd1;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x532dd4){
_0x532dd4['name']&&delete this['namedEntities'][_0x532dd4['name']],_0x532dd4['_killed']=!0x0,_0x532dd4['type']=ig['Entity']['TYPE']['NONE'],_0x532dd4['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x532dd4['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x532dd4);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0xdbf865=0x0;
_0xdbf865<this['_deferredKill']['length'];
_0xdbf865++)this['_deferredKill'][_0xdbf865]['erase'](),this['entities']['erase'](this['_deferredKill'][_0xdbf865]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x5d48c6 in this['backgroundAnims']){
var _0xdbf865=this['backgroundAnims'][_0x5d48c6],_0x2507a2;
for(_0x2507a2 in _0xdbf865)_0xdbf865[_0x2507a2]['update']();

}
},'updateEntities':function(){
for(var _0x17169e=0x0;
_0x17169e<this['entities']['length'];
_0x17169e++){
var _0x506747=this['entities'][_0x17169e];
_0x506747['_killed']||_0x506747['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x283774;
for(_0x283774=0x0;
_0x283774<this['backgroundMaps']['length'];
_0x283774++){
var _0x2e199b=this['backgroundMaps'][_0x283774];
if(_0x2e199b['foreground'])break;
_0x2e199b['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x2e199b['draw']();

}this['drawEntities']();
for(_0x283774;
_0x283774<this['backgroundMaps']['length'];
_0x283774++)_0x2e199b=this['backgroundMaps'][_0x283774],_0x2e199b['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x2e199b['draw']();

},'drawEntities':function(){
for(var _0x298eb4=0x0;
_0x298eb4<this['entities']['length'];
_0x298eb4++)this['entities'][_0x298eb4]['draw']();

},'checkEntities':function(){
for(var _0x54a2e8={

},_0x1e9554=0x0;
_0x1e9554<this['entities']['length'];
_0x1e9554++){
var _0x198530=this['entities'][_0x1e9554];
if(!(_0x198530['type']==ig['Entity']['TYPE']['NONE']&&_0x198530['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x198530['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x13f500={

},_0x1d91f7=Math['floor'](_0x198530['pos']['y']/this['cellSize']),_0x13224d=Math['floor']((_0x198530['pos']['x']+_0x198530['size']['x'])/this['cellSize'])+0x1,_0x3f1433=Math['floor']((_0x198530['pos']['y']+_0x198530['size']['y'])/this['cellSize'])+0x1,_0x4f8fa4=Math['floor'](_0x198530['pos']['x']/this['cellSize']);
_0x4f8fa4<_0x13224d;
_0x4f8fa4++)for(var _0x4f4453=_0x1d91f7;
_0x4f4453<_0x3f1433;
_0x4f4453++)if(_0x54a2e8[_0x4f8fa4]){
if(_0x54a2e8[_0x4f8fa4][_0x4f4453]){
for(var _0x5121d2=_0x54a2e8[_0x4f8fa4][_0x4f4453],_0x56d431=0x0;
_0x56d431<_0x5121d2['length'];
_0x56d431++)_0x198530['touches'](_0x5121d2[_0x56d431])&&!_0x13f500[_0x5121d2[_0x56d431]['id']]&&(_0x13f500[_0x5121d2[_0x56d431]['id']]=!0x0,ig['Entity']['checkPair'](_0x198530,_0x5121d2[_0x56d431]));
_0x5121d2['push'](_0x198530);

}else _0x54a2e8[_0x4f8fa4][_0x4f4453]=[_0x198530];

}else _0x54a2e8[_0x4f8fa4]={

},_0x54a2e8[_0x4f8fa4][_0x4f4453]=[_0x198530];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x50d6e2,_0x4c1b54){
return _0x50d6e2['zIndex']-_0x4c1b54['zIndex'];

},'POS_X':function(_0x27c6eb,_0xa553e1){
return _0x27c6eb['pos']['x']+_0x27c6eb['size']['x']-(_0xa553e1['pos']['x']+_0xa553e1['size']['x']);

},'POS_Y':function(_0x1e7844,_0x3c5022){
return _0x1e7844['pos']['y']+_0x1e7844['size']['y']-(_0x3c5022['pos']['y']+_0x3c5022['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.impact')['defines'](function(){
ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x4f5f63=0x1,_0x39a37e={

};
window['ig']['setAnimation']=function(_0x133051){
var _0x45f798=_0x4f5f63++;
_0x39a37e[_0x45f798]=!0x0;
var _0x571276=ig['system']['fps']||0x3c;
performance['now']();
var _0x19ba8a=function(_0x2aeff7){
if(_0x39a37e[_0x45f798]){
window['requestAnimationFrame'](_0x19ba8a);
for(_0x133051();
performance['now']()-_0x2aeff7<0x3e8/_0x571276;
);

}
};
return window['requestAnimationFrame'](_0x19ba8a),_0x45f798;

},window['ig']['clearAnimation']=function(_0x31e4d9){
delete _0x39a37e[_0x31e4d9];

};

}
}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x322882=Date['now'](),_0x3c2324=(_0x322882-ig['Timer']['_last'])/0x3e8;
0x0>_0x3c2324&&(_0x3c2324=0x0),ig['Timer']['time']+=Math['min'](_0x3c2324,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x322882;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['defines'](function(){
ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['mobile'];

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x29ecba,_0x1f7cc5){
_0x1f7cc5['imageSmoothingEnabled']=_0x1f7cc5['msImageSmoothingEnabled']=_0x1f7cc5['mozImageSmoothingEnabled']=_0x1f7cc5['oImageSmoothingEnabled']=!0x1,_0x29ecba['style']['imageRendering']='-moz-crisp-edges',_0x29ecba['style']['imageRendering']='-o-crisp-edges',_0x29ecba['style']['imageRendering']='-webkit-optimize-contrast',_0x29ecba['style']['imageRendering']='crisp-edges',_0x29ecba['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x5943e2,_0x284fa9){
_0x284fa9['imageSmoothingEnabled']=_0x284fa9['msImageSmoothingEnabled']=_0x284fa9['mozImageSmoothingEnabled']=_0x284fa9['oImageSmoothingEnabled']=!0x0,_0x5943e2['style']['imageRendering']='',_0x5943e2['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x1209e8=!0x1;
try{
_0x1209e8=window['self']!==window['top'],!0x1===_0x1209e8&&(_0x1209e8=0x0<window['frames']['length']);

}catch(_0x56d29b){
_0x1209e8=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x2dded4){
var _0x1804ac=_0x2dded4['target']['tagName'];
if(!('INPUT'==_0x1804ac||'TEXTAREA'==_0x1804ac)){
if(_0x1804ac='keydown'==_0x2dded4['type']?_0x2dded4['keyCode']:0x2==_0x2dded4['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x1209e8&&0x0>_0x1804ac&&window['focus'](),('touchstart'==_0x2dded4['type']||'mousedown'==_0x2dded4['type'])&&this['mousemove'](_0x2dded4),_0x1804ac=this['bindings'][_0x1804ac])this['actions'][_0x1804ac]=!0x0,this['locks'][_0x1804ac]||(this['presses'][_0x1804ac]=!0x0,this['locks'][_0x1804ac]=!0x0),_0x2dded4['stopPropagation'](),_0x2dded4['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'initMouse':function(){
this['parent'](),ig['system']['canvas']['addEventListener']('mouseleave',this['mouseleave']['bind'](this),!0x1);

},'mousemove':function(_0x32b7f2){
var _0x43db35=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x50920c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x50920c=ig['system']['canvas']['getBoundingClientRect']()),_0x32b7f2=_0x32b7f2['touches']?_0x32b7f2['touches'][0x0]:_0x32b7f2,this['mouse']['x']=(_0x32b7f2['clientX']-_0x50920c['left'])/_0x43db35,this['mouse']['y']=(_0x32b7f2['clientY']-_0x50920c['top'])/_0x43db35;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4dc8fe){

}
},'mouseleave':function(){
this['clearState']('click');

},'keyup':function(_0x2d9abc){
var _0x2bc8c7=_0x2d9abc['target']['tagName'];
if(!('INPUT'==_0x2bc8c7||'TEXTAREA'==_0x2bc8c7)){
if(_0x2bc8c7=this['bindings']['keyup'==_0x2d9abc['type']?_0x2d9abc['keyCode']:0x2==_0x2d9abc['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
if(this['delayedKeyup'][_0x2bc8c7]=!0x0,_0x2d9abc['stopPropagation'](),_0x2d9abc['preventDefault'](),ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x346650){

}
}
},'clearState':function(_0x475479){
this['actions'][_0x475479]=!0x1;

},'clearAllState':function(){
for(var _0xb9957c in this['actions'])this['clearState'](_0xb9957c);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.steering-wheel')['defines'](function(){
ig['WHEELKEY']={
'AXIS0':0x0,'AXIS1':0x1,'AXIS2':0x2,'AXIS3':0x3,'AXIS4':0x4,'AXIS5':0x5,'AXIS6':0x6,'AXIS7':0x7,'AXIS8':0x8,'AXIS9':0x9,'B0':0x0,'B1':0x1,'B2':0x2,'B3':0x3,'B4':0x4,'B5':0x5,'B6':0x6,'B7':0x7,'B8':0x8,'B9':0x9,'B10':0xa,'B11':0xb,'B12':0xc
},ig['SteeringWheelInput']=ig['Class']['extend']({
'isInit':!0x1,'isSupported':!0x1,'list':[],'bindings':{

},'states':{

},'presses':{

},'releases':{

},'downLocks':{

},'upLocks':{

},'steering':0x0,'brake':0x1,'accelerator':0x1,'steeringIndex':-0x1,'start':function(){
this['isInit']||(this['isInit']=!0x0,this['gamePadConnected']=this['gamePadConnected']['bind'](this),this['gamePadDisconnected']=this['gamePadDisconnected']['bind'](this),window['addEventListener']('gamepadconnected',this['gamePadConnected']),window['addEventListener']('gamepaddisconnected',this['gamePadDisconnected']));

},'gamePadConnected':function(){
console['log']('A\x20gamepad\x20connected:');
var _0xedca96=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0xedca96&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
var _0x1594fd=this['findSteeringWheelIndex'](this['list']);
this['isSupported']=_0xedca96&&0x0<=_0x1594fd;

},'gamePadDisconnected':function(){
console['log']('A\x20gamepad\x20disconnected:'),this['isSupported']=!0x1;

},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x13e8f2){
return'object'==typeof _0x13e8f2?_0x13e8f2['pressed']:0x1==_0x13e8f2;

},'buttonDown':function(_0x392aaf){
console['log'](_0x392aaf);
if(_0x392aaf=this['bindings'][_0x392aaf])this['states'][_0x392aaf]=!0x0,this['downLocks'][_0x392aaf]||(this['presses'][_0x392aaf]=!0x0,this['downLocks'][_0x392aaf]=!0x0);

},'buttonUp':function(_0x2e681a){
if((_0x2e681a=this['bindings'][_0x2e681a])&&this['downLocks'][_0x2e681a]&&!this['upLocks'][_0x2e681a])this['states'][_0x2e681a]=!0x1,this['releases'][_0x2e681a]=!0x0,this['upLocks'][_0x2e681a]=!0x0;

},'clearPressed':function(){
for(var _0x5a71f8 in this['releases'])this['states'][_0x5a71f8]=!0x1,this['downLocks'][_0x5a71f8]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x505503,_0x558132){
this['bindings'][_0x505503]=_0x558132;

},'unbind':function(_0x554865){
this['releases'][this['bindings'][_0x554865]]=!0x0,this['bindings'][_0x554865]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x223a15){
return this['states'][_0x223a15];

},'pressed':function(_0x4a4121){
return this['presses'][_0x4a4121];

},'released':function(_0x431c6c){
return this['releases'][_0x431c6c];

},'clamp':function(_0xa81170,_0x3f60aa,_0x8b53f4){
return _0xa81170<_0x3f60aa?_0x3f60aa:_0xa81170>_0x8b53f4?_0x8b53f4:_0xa81170;

},'findSteeringWheelIndex':function(_0x1d6039){
for(var _0x406f97=-0x1,_0x27ff73=0x0;
_0x27ff73<_0x1d6039['length'];
_0x27ff73++)if(_0x1d6039[_0x27ff73]&&'standard'!==_0x1d6039[_0x27ff73]['mapping']){
_0x406f97=_0x27ff73;
break;

}return _0x406f97;

},'poll':function(){
if(this['isSupported']&&(this['accelerator']=this['steering']=this['brake']=0x0,this['list']=navigator['getGamepads'](),!(0x0>this['steeringIndex']&&(this['steeringIndex']=this['findSteeringWheelIndex'](this['list']),0x0>this['steeringIndex'])))){
for(var _0x185292 in this['bindings']){
var _0x4c4e05=this['list'][this['steeringIndex']];
_0x4c4e05&&_0x4c4e05['buttons']&&(this['buttonPressed'](_0x4c4e05['buttons'][_0x185292])?this['buttonDown'](_0x185292):this['buttonUp'](_0x185292));

}_0x4c4e05=this['list'][this['steeringIndex']],_0x185292=_0x4c4e05['axes'][ig['WHEELKEY']['AXIS0']];
var _0x1bea19=_0x4c4e05['axes'][ig['WHEELKEY']['AXIS1']];
this['accelerator']=_0x4c4e05['axes'][ig['WHEELKEY']['AXIS5']],this['steering']=_0x185292,this['brake']=_0x1bea19,this['accelerator']=this['clamp'](this['accelerator'],-0x1,0x1),this['steering']=this['clamp'](this['steering'],-0x1,0x1),this['brake']=this['clamp'](this['brake'],-0x1,0x1);

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x105dab,_0x2be52a){
this['x']=_0x105dab||0x0,this['y']=_0x2be52a||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x143f66){
return typeof _0x143f66===this['valType']&&(this['y']=_0x143f66),this['y'];

},'col':function(_0x254877){
return typeof _0x254877===this['valType']&&(this['x']=_0x254877),this['x'];

},'add':function(_0x5eef54){
return _0x5eef54 instanceof Vector2?(this['x']+=_0x5eef54['x'],this['y']+=_0x5eef54['y']):(this['x']+=_0x5eef54,this['y']+=_0x5eef54),this;

},'sub':function(_0x531d43){
return _0x531d43 instanceof Vector2?(this['x']-=_0x531d43['x'],this['y']-=_0x531d43['y']):(this['x']-=_0x531d43,this['y']-=_0x531d43),this;

},'mul':function(_0x42c066){
return _0x42c066 instanceof Vector2?(this['x']*=_0x42c066['x'],this['y']*=_0x42c066['y']):(this['x']*=_0x42c066,this['y']*=_0x42c066),this;

},'div':function(_0x4190c5){
return _0x4190c5 instanceof Vector2?(0x0!=_0x4190c5['x']&&(this['x']/=_0x4190c5['x']),0x0!=_0x4190c5['y']&&(this['y']/=_0x4190c5['y'])):0x0!=_0x4190c5&&(this['x']/=_0x4190c5,this['y']/=_0x4190c5),this;

},'equals':function(_0x4d9c86){
return this['x']==_0x4d9c86['x']&&this['y']==_0x4d9c86['y'];

},'dot':function(_0x798628){
return this['x']*_0x798628['x']+this['y']*_0x798628['y'];

},'cross':function(_0x351e91){
return this['x']*_0x351e91['y']-this['y']*_0x351e91['x'];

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

},'angleTo':function(_0x4fff3d){
return Math['acos'](this['dot'](_0x4fff3d)/(this['length']()*_0x4fff3d['length']()));

},'toArray':function(_0x4a6f6b){
return[this['x'],this['y']]['slice'](0x0,_0x4a6f6b||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x4dcb67,_0x2f52b1){
return this['x']=_0x4dcb67,this['y']=_0x2f52b1,this;

},'unit':function(){
var _0x51cb6d=this['length']();
if(0x0<_0x51cb6d)return new Vector2(this['x']/_0x51cb6d,this['y']/_0x51cb6d);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x4cabb4=this['x'];
return this['x']=-this['y'],this['y']=_0x4cabb4,this;

},'turnLeft':function(){
var _0x2840d5=this['x'];
return this['x']=this['y'],this['y']=-_0x2840d5,this;

},'rotate':function(_0x30505b){
var _0x40adc9=this['clone']();
return this['x']=_0x40adc9['x']*Math['cos'](_0x30505b)-_0x40adc9['y']*Math['sin'](_0x30505b),this['y']=_0x40adc9['x']*Math['sin'](_0x30505b)+_0x40adc9['y']*Math['cos'](_0x30505b),this;

}
},Vector2['negative']=function(_0x26e1cf){
return new Vector2(-_0x26e1cf['x'],-_0x26e1cf['y']);

},Vector2['add']=function(_0x46d4bf,_0x36e079){
return _0x36e079 instanceof Vector2?new Vector2(_0x46d4bf['x']+_0x36e079['x'],_0x46d4bf['y']+_0x36e079['y']):new Vector2(_0x46d4bf['x']+v,_0x46d4bf['y']+v);

},Vector2['subtract']=function(_0x47c753,_0x2cca71){
return _0x2cca71 instanceof Vector2?new Vector2(_0x47c753['x']-_0x2cca71['x'],_0x47c753['y']-_0x2cca71['y']):new Vector2(_0x47c753['x']-v,_0x47c753['y']-v);

},Vector2['multiply']=function(_0x4a049d,_0xbf8776){
return _0xbf8776 instanceof Vector2?new Vector2(_0x4a049d['x']*_0xbf8776['x'],_0x4a049d['y']*_0xbf8776['y']):new Vector2(_0x4a049d['x']*v,_0x4a049d['y']*v);

},Vector2['divide']=function(_0x4221b2,_0x497a2e){
return _0x497a2e instanceof Vector2?new Vector2(_0x4221b2['x']/_0x497a2e['x'],_0x4221b2['y']/_0x497a2e['y']):new Vector2(_0x4221b2['x']/v,_0x4221b2['y']/v);

},Vector2['equals']=function(_0x392a3b,_0x2032ab){
return _0x392a3b['x']==_0x2032ab['x']&&_0x392a3b['y']==_0x2032ab['y'];

},Vector2['dot']=function(_0x42b8c9,_0x435ced){
return _0x42b8c9['x']*_0x435ced['x']+_0x42b8c9['y']*_0x435ced['y'];

},Vector2['cross']=function(_0x2391ef,_0x5dd6bd){
return _0x2391ef['x']*_0x5dd6bd['y']-_0x2391ef['y']*_0x5dd6bd['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x1a0503,_0x4ee974,_0x2bf9c0,_0x2b8083){
this['r']=_0x1a0503||0x0,this['g']=_0x4ee974||0x0,this['b']=_0x2bf9c0||0x0,this['a']=_0x2b8083||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x4d13b0=this['r']['toString'](0x10),_0x2d4e0e=this['g']['toString'](0x10),_0x3a197c=this['b']['toString'](0x10);
0x2>_0x4d13b0['length'];
)_0x4d13b0='0'+_0x4d13b0;
for(;
0x2>_0x2d4e0e['length'];
)_0x2d4e0e='0'+_0x2d4e0e;
for(;
0x2>_0x3a197c['length'];
)_0x3a197c='0'+_0x3a197c;
return'#'+_0x4d13b0+_0x2d4e0e+_0x3a197c;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'entsani','source':'media/fonts/entsani/entsani'
},{
'name':'roboto','source':'media/fonts/roboto-condensed-medium/roboto-condensed-medium'
},{
'name':'text-font','source':'media/fonts/toxigenesis/toxigenesis-bd'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x35c8a6=document['createElement']('style');
_0x35c8a6['type']='text/css';
for(var _0xfc5ac9='',_0x6a8735=0x0;
_0x6a8735<this['fonts']['length'];
_0x6a8735++)var _0x137814=this['fonts'][_0x6a8735],_0xfc5ac9=_0xfc5ac9+('@font-face\x20{
font-family:\x20\x27'+_0x137814['name']+'\x27;
src:\x20url(\x27'+_0x137814['source']+'.eot\x27);
src:\x20url(\x27'+_0x137814['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x137814['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x137814['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x137814['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x137814['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x35c8a6['appendChild'](document['createTextNode'](_0xfc5ac9)),document['head']['appendChild'](_0x35c8a6);

}
},'isValid':function(){
for(var _0x1c8780=0x0;
_0x1c8780<this['fonts']['length'];
_0x1c8780++)if(!this['_isValidName'](this['fonts'][_0x1c8780]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x245653){
return-0x1==_0x245653['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x454f66,_0x5c620e){
this['onload']=_0x454f66,this['onerror']=_0x5c620e;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x5d8195=[],_0xbb133c=0x0;
_0xbb133c<this['fontInfo']['fonts']['length'];
_0xbb133c++){
var _0x236c51=new FontFaceObserver(this['fontInfo']['fonts'][_0xbb133c]['name']);
_0x5d8195['push'](_0x236c51['load']());

}Promise['all'](_0x5d8195)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x46e75f,_0x111a2b,_0x2ea1aa,_0xdd7969){
if(this['JQUERYAVAILABLE'])_0x46e75f['on'](_0x111a2b,_0x2ea1aa);
else _0x46e75f['addEventListener'](_0x111a2b,_0x2ea1aa,_0xdd7969);

},'create':function(_0x1557ca){
return this['JQUERYAVAILABLE']?$('<'+_0x1557ca+'>'):ig['$new'](_0x1557ca);

},'getElementByClass':function(_0x5ce3c7){
return this['JQUERYAVAILABLE']?$('.'+_0x5ce3c7):document['getElementsByClassName'](_0x5ce3c7);

},'getElementById':function(_0x370f8b){
return this['JQUERYAVAILABLE']?0x0<$(_0x370f8b)['length']?$(_0x370f8b):null:ig['$'](_0x370f8b);

},'appendChild':function(_0x2bbca9,_0x5d29e7){
this['JQUERYAVAILABLE']?_0x2bbca9['append'](_0x5d29e7):_0x2bbca9['appendChild'](_0x5d29e7);

},'appendToBody':function(_0x5d2015){
this['JQUERYAVAILABLE']?$('body')['append'](_0x5d2015):document['body']['appendChild'](_0x5d2015);

},'resize':function(_0x51f26b,_0x346fdf,_0x228e7d){
if(this['JQUERYAVAILABLE'])_0x51f26b['width'](_0x346fdf['toFixed'](0x2)),_0x51f26b['height'](_0x228e7d['toFixed'](0x2));
else{
var _0x339d53=_0x51f26b['style']['visibility'];
_0x346fdf='width:'+_0x346fdf['toFixed'](0x2)+'px;
\x20height:'+_0x228e7d['toFixed'](0x2)+'px;
',this['attr'](_0x51f26b,'style',_0x346fdf),_0x51f26b['style']['visibility']=_0x339d53;

}
},'resizeOffsetLeft':function(_0x5b3003,_0x3ad3b2,_0x2a884a,_0x1f8e18){
if(this['JQUERYAVAILABLE'])_0x5b3003['width'](_0x3ad3b2['toFixed'](0x2)),_0x5b3003['height'](_0x2a884a['toFixed'](0x2)),_0x5b3003['css']('left',_0x1f8e18);
else{
var _0x8c07bf=_0x5b3003['style']['visibility'];
_0x3ad3b2='width:'+_0x3ad3b2['toFixed'](0x2)+'px;
\x20height:'+_0x2a884a['toFixed'](0x2)+'px;
\x20left:\x20'+_0x1f8e18['toFixed'](0x2)+'px;
',this['attr'](_0x5b3003,'style',_0x3ad3b2),_0x5b3003['style']['visibility']=_0x8c07bf;

}
},'resizeOffset':function(_0x4282a1,_0x2220e9,_0x5b600c,_0x315863,_0xc6feb9){
if(this['JQUERYAVAILABLE'])_0x4282a1['width'](_0x2220e9['toFixed'](0x2)),_0x4282a1['height'](_0x5b600c['toFixed'](0x2)),_0x4282a1['css']('left',_0x315863),_0x4282a1['css']('top',_0xc6feb9);
else{
var _0x235885=_0x4282a1['style']['visibility'];
_0x2220e9='width:'+_0x2220e9['toFixed'](0x2)+'px;
\x20height:'+_0x5b600c['toFixed'](0x2)+'px;
\x20left:\x20'+_0x315863['toFixed'](0x2)+'px;
\x20top:\x20'+_0xc6feb9['toFixed'](0x2)+'px;
',this['attr'](_0x4282a1,'style',_0x2220e9),_0x4282a1['style']['visibility']=_0x235885;

}
},'css':function(_0x1d1abd,_0x42d36e){
if(this['JQUERYAVAILABLE'])_0x1d1abd['css'](_0x42d36e);
else{
var _0x59ab24='',_0x480b4f;
for(_0x480b4f in _0x42d36e)_0x59ab24+=_0x480b4f+':'+_0x42d36e[_0x480b4f]+';
';
this['attr'](_0x1d1abd,'style',_0x59ab24);

}
},'getOffsets':function(_0x3150fb){
return this['JQUERYAVAILABLE']?(_0x3150fb=_0x3150fb['offset'](),{
'left':_0x3150fb['left'],'top':_0x3150fb['top']
}):{
'left':_0x3150fb['offsetLeft'],'top':_0x3150fb['offsetTop']
};

},'attr':function(_0x579c13,_0x3c466b,_0x4289bc){
if('undefined'===typeof _0x4289bc)return this['JQUERYAVAILABLE']?_0x579c13['attr'](_0x3c466b):_0x579c13['getAttribute'](_0x3c466b);
this['JQUERYAVAILABLE']?_0x579c13['attr'](_0x3c466b,_0x4289bc):_0x579c13['setAttribute'](_0x3c466b,_0x4289bc);

},'show':function(_0x2fbcfe){
_0x2fbcfe&&'undefined'!==typeof _0x2fbcfe&&(this['JQUERYAVAILABLE']?(_0x2fbcfe['show'](),_0x2fbcfe['css']('visibility','visible')):_0x2fbcfe&&(_0x2fbcfe['style']?_0x2fbcfe['style']['visibility']='visible':_0x2fbcfe[0x0]&&(_0x2fbcfe[0x0]['style']['visibility']='visible')));

},'hide':function(_0xdbe04d){
_0xdbe04d&&'undefined'!==typeof _0xdbe04d&&(this['JQUERYAVAILABLE']?(_0xdbe04d['hide'](),_0xdbe04d['css']('visibility','hidden')):_0xdbe04d&&(_0xdbe04d['style']?_0xdbe04d['style']['visibility']='hidden':_0xdbe04d[0x0]&&(_0xdbe04d[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x1ee53a){
for(var _0x5e5c02=window['location']['search']['substring'](0x1)['split']('&'),_0xc8ba7e=0x0;
_0xc8ba7e<_0x5e5c02['length'];
_0xc8ba7e++){
var _0x59083f=_0x5e5c02[_0xc8ba7e]['match'](/([^=]+?)=(.+)/);
if(_0x59083f&&decodeURIComponent(_0x59083f[0x1])==_0x1ee53a)return decodeURIComponent(_0x59083f[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x487a5f=this['getQueryVariable']('device');
if(_0x487a5f)switch(_0x487a5f){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x40abaf=this['getQueryVariable']('force-rotate');
if(_0x40abaf)switch(_0x40abaf){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x1,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x500,0x2d0)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x500,0x2d0)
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
},'init':function(_0x590d29){
this['domHandler']=_0x590d29;
if('undefined'===typeof _0x590d29)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix'](),$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0xac5729=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0xac5729['x'],this['mobile']['actualSize']['y']/_0xac5729['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x11968f=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x11968f=_0x11968f['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0xac5729['x']*_0x11968f,this['mobile']['actualSize']['y']=_0xac5729['y']*_0x11968f,this['scaleRatioMultiplier']['x']=_0x11968f,this['scaleRatioMultiplier']['y']=_0x11968f;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0xac5729=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0xac5729['x'],this['desktop']['actualSize']['y']/_0xac5729['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x11968f=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x11968f=_0x11968f['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0xac5729['x']*_0x11968f,this['desktop']['actualSize']['y']=_0xac5729['y']*_0x11968f,this['scaleRatioMultiplier']['x']=_0x11968f,this['scaleRatioMultiplier']['y']=_0x11968f);

},'resizeLayers':function(){
for(var _0x3944a8=0x0;
_0x3944a8<this['coreDivsToResize']['length'];
_0x3944a8++){
var _0x4c2070=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x3944a8]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x4e2f19=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x3ea6dc=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x4e2f19&&(_0x4e2f19=0x0),0x0>_0x3ea6dc&&(_0x3ea6dc=0x0),ig['domHandler']['resizeOffset'](_0x4c2070,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x4e2f19,_0x3ea6dc);
var _0x114d86=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x4c2070,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x114d86=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x4e2f19=Math['min'](_0x114d86['x'],_0x114d86['y']),_0x114d86=this['mobile']['actualResolution']['y']*_0x4e2f19,_0x350ec8=this['mobile']['actualResolution']['x']*_0x4e2f19,_0x4e2f19=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x114d86/0x2),_0x3ea6dc=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x350ec8/0x2);
0x0>_0x4e2f19&&(_0x4e2f19=0x0),0x0>_0x3ea6dc&&(_0x3ea6dc=0x0),ig['domHandler']['resizeOffset'](_0x4c2070,Math['floor'](_0x114d86),Math['floor'](_0x350ec8),_0x4e2f19,_0x3ea6dc);

}
}
}else ig['domHandler']['resize'](_0x4c2070,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x4c2070,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x4e2f19=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x3ea6dc=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x4e2f19&&(_0x4e2f19=0x0),0x0>_0x3ea6dc&&(_0x3ea6dc=0x0),ig['domHandler']['resizeOffset'](_0x4c2070,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x4e2f19,_0x3ea6dc));

}for(var _0x18b5b1 in this['adsToResize'])_0x3944a8=ig['domHandler']['getElementById']('#'+_0x18b5b1),_0x4c2070=ig['domHandler']['getElementById']('#'+_0x18b5b1+'-Box'),_0x114d86=(window['innerWidth']-this['adsToResize'][_0x18b5b1]['box-width'])/0x2+'px',_0x4e2f19=(window['innerHeight']-this['adsToResize'][_0x18b5b1]['box-height'])/0x2+'px',_0x3944a8&&ig['domHandler']['css'](_0x3944a8,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x4c2070&&ig['domHandler']['css'](_0x4c2070,{
'left':_0x114d86,'top':_0x4e2f19
});
_0x3944a8=ig['domHandler']['getElementById']('#canvas'),_0x4c2070=ig['domHandler']['getOffsets'](_0x3944a8),_0x3944a8=_0x4c2070['left'],_0x4c2070=_0x4c2070['top'],_0x114d86=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x18b5b1 in this['dynamicClickableEntityDivs']){
_0x4e2f19=ig['domHandler']['getElementById']('#'+_0x18b5b1);
if(ig['ua']['mobile']){
var _0x350ec8=this['dynamicClickableEntityDivs'][_0x18b5b1]['entity_pos_x'],_0x3baaee=this['dynamicClickableEntityDivs'][_0x18b5b1]['entity_pos_y'],_0x4867e3=this['dynamicClickableEntityDivs'][_0x18b5b1]['width'],_0x3ea6dc=this['dynamicClickableEntityDivs'][_0x18b5b1]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x350ec8=Math['floor'](_0x3944a8+_0x350ec8*this['scaleRatioMultiplier']['x'])+'px',_0x3baaee=Math['floor'](_0x4c2070+_0x3baaee*this['scaleRatioMultiplier']['y'])+'px',_0x4867e3=Math['floor'](_0x4867e3*this['scaleRatioMultiplier']['x'])+'px',_0x3ea6dc=Math['floor'](_0x3ea6dc*this['scaleRatioMultiplier']['y'])+'px'):(_0x350ec8=Math['floor'](_0x350ec8*this['sizeRatio']['x'])+'px',_0x3baaee=Math['floor'](_0x3baaee*this['sizeRatio']['y'])+'px',_0x4867e3=Math['floor'](_0x4867e3*this['sizeRatio']['x'])+'px',_0x3ea6dc=Math['floor'](_0x3ea6dc*this['sizeRatio']['y'])+'px');

}else _0x350ec8=this['dynamicClickableEntityDivs'][_0x18b5b1]['entity_pos_x'],_0x3baaee=this['dynamicClickableEntityDivs'][_0x18b5b1]['entity_pos_y'],_0x4867e3=this['dynamicClickableEntityDivs'][_0x18b5b1]['width'],_0x3ea6dc=this['dynamicClickableEntityDivs'][_0x18b5b1]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x350ec8=Math['floor'](_0x350ec8*this['sizeRatio']['x'])+'px',_0x3baaee=Math['floor'](_0x3baaee*this['sizeRatio']['y'])+'px',_0x4867e3=Math['floor'](_0x4867e3*this['sizeRatio']['x'])+'px',_0x3ea6dc=Math['floor'](_0x3ea6dc*this['sizeRatio']['y'])+'px'):(_0x350ec8=Math['floor'](_0x3944a8+_0x350ec8*this['scaleRatioMultiplier']['x'])+'px',_0x3baaee=Math['floor'](_0x4c2070+_0x3baaee*this['scaleRatioMultiplier']['y'])+'px',_0x4867e3=Math['floor'](_0x4867e3*this['scaleRatioMultiplier']['x'])+'px',_0x3ea6dc=Math['floor'](_0x3ea6dc*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x4e2f19,{
'float':'left','position':'absolute','left':_0x350ec8,'top':_0x3baaee,'width':_0x4867e3,'height':_0x3ea6dc,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x18b5b1]['font-size']&&ig['domHandler']['css'](_0x4e2f19,{
'font-size':this['dynamicClickableEntityDivs'][_0x18b5b1]['font-size']*_0x114d86+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
window['globalResizeEvent']&&window['globalResizeEvent'](),this['sizeCalcs'](),this['resizeLayers'](),window['globalResizeEvent']&&window['globalResizeEvent']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x2dd7f2=!0x1,_0x2dd7f2=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x531951=this['domHandler']['getElementById']('#orientate'),_0x3d6b15=this['domHandler']['getElementById']('#game');
_0x2dd7f2?(this['domHandler']['show'](_0x531951),this['domHandler']['hide'](_0x3d6b15),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x3d6b15),this['domHandler']['hide'](_0x531951),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}!0x1==ig['ua']['mobile']?this['resize']():(this['resize'](),this['resizeAds']());

},'resizeAds':function(){
for(var _0x2e854c in this['adsToResize']){
var _0x57ff60=ig['domHandler']['getElementById']('#'+_0x2e854c),_0x1bdb8b=ig['domHandler']['getElementById']('#'+_0x2e854c+'-Box'),_0x56694a=(window['innerWidth']-this['adsToResize'][_0x2e854c]['box-width'])/0x2+'px',_0x2472f7=(window['innerHeight']-this['adsToResize'][_0x2e854c]['box-height'])/0x2+'px';
_0x57ff60&&ig['domHandler']['css'](_0x57ff60,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x1bdb8b&&ig['domHandler']['css'](_0x1bdb8b,{
'left':_0x56694a,'top':_0x2472f7
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x49eaec){
return _0x49eaec['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x2f8512){
return _0x2f8512['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x1996f1){
return _0x1996f1['preventDefault'](),!0x1;

},!0x1));

},'orientationInterval':null,'orientationTimeout':null,'orientationHandler':function(){
this['reorient'](),window['scrollTo'](0x0,0x1);

},'orientationDelayHandler':function(){
null==this['orientationInterval']&&(this['orientationInterval']=window['setInterval'](this['orientationHandler']['bind'](this),0x64)),null==this['orientationTimeout']&&(this['orientationTimeout']=window['setTimeout'](function(){
this['clearAllIntervals']();

}['bind'](this),0x7d0));

},'orientationDelayHandler2':function(){
null==this['orientationTimeout']&&(this['orientationTimeout']=window['setTimeout'](function(){
this['orientationHandler'](),this['clearAllIntervals']();

}['bind'](this),0x1f4));

},'clearAllIntervals':function(){
window['clearInterval'](this['orientationInterval']),this['orientationInterval']=null,window['clearTimeout'](this['orientationTimeout']),this['orientationTimeout']=null;

},'eventListenerSetup':function(){
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this)),window['addEventListener']('orientationchange',this['orientationDelayHandler2']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler2']['bind'](this))),document['ontouchmove']=function(_0x383516){
window['scrollTo'](0x0,0x1),_0x383516['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x19bf7e=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x137b62='ontouchstart'in document['documentElement'];
if(_0x19bf7e&&_0x137b62){
var _0x321818=_0x19bf7e=!0x1,_0x12c1e7=0x0,_0x47d35a=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x19bf7e=!0x0);

}catch(_0x595c5a){

}try{
if(_0x19bf7e)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x177186){

}_0x19bf7e=document['head']||document['body'],_0x137b62=document['createElement']('style'),_0x137b62['type']='text/css',_0x137b62['styleSheet']?_0x137b62['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x137b62['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x19bf7e['appendChild'](_0x137b62);
try{
addEventListener('test',null,{
get 'passive'(){
_0x321818=!0x0;

}
});

}catch(_0x24fd6a){

}document['addEventListener']('touchstart',function(_0x9eb0b4){
0x1===_0x9eb0b4['touches']['length']&&(_0x12c1e7=_0x9eb0b4['touches'][0x0]['clientY'],_0x47d35a=0x0===window['pageYOffset']);

},!!_0x321818&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x10969d){
var _0x4b4b8b;
if(_0x4b4b8b=_0x47d35a){
_0x47d35a=!0x1,_0x4b4b8b=_0x10969d['touches'][0x0]['clientY'];
var _0x233793=_0x4b4b8b-_0x12c1e7;
_0x4b4b8b=(_0x12c1e7=_0x4b4b8b,0x0<_0x233793);

}if(_0x4b4b8b)return _0x10969d['preventDefault']();

},!!_0x321818&&{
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
},'run':function(_0x1139a6,_0x276e9c){
if(this['apiAvailable'][_0x1139a6])this['apiAvailable'][_0x1139a6](_0x276e9c);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x998e3a){
this['debug']&&console['log']('play\x20sound\x20',_0x998e3a);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x44dcf4){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x44dcf4?this['stayMuteFlag']=!0x0:_0x44dcf4&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x441a72){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x441a72?this['stayMuteFlag']=!0x1:_0x441a72&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x5e0024,_0x4e4461){
this['parent'](_0x5e0024,_0x4e4461);
for(var _0x27ea4a in _0x5e0024)this['soundList'][_0x27ea4a]=_0x27ea4a,ig['music']['add'](_0x5e0024[_0x27ea4a]['path']+'.*',_0x27ea4a);
_0x4e4461&&_0x4e4461['loop']&&(ig['music']['loop']=_0x4e4461['loop']);

},'play':function(_0x35d683){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x35d683?ig['music']['play'](_0x35d683):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x264e09){
console['log']('impactmusic:',_0x264e09),ig['music']['volume']=0x0>_0x264e09?0x0:isNaN(_0x264e09)?0x1:0x1<_0x264e09?0x1:_0x264e09;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x1199fd){
this['parent'](_0x1199fd),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x2d3ab5){
this['parent'](_0x2d3ab5),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x49771e,_0x165dd0){
this['parent'](_0x49771e,_0x165dd0);
for(var _0x16b299 in _0x49771e){
var _0x40f528=new ig['Sound'](_0x49771e[_0x16b299]['path']+'.*');
this['soundList'][_0x16b299]=_0x40f528;

}
},'play':function(_0x40b210){
this['stayMuteFlag']||('object'===typeof _0x40b210?(console['log'](_0x40b210+'\x20exists'),_0x40b210['play']()):'string'===typeof _0x40b210&&this['soundList'][_0x40b210]['play']());

},'stop':function(_0x425c61){
this['parent'](_0x425c61),_0x425c61['stop']();

},'volume':function(_0x43fced){
ig['soundManager']['volume']=0x0>_0x43fced?0x0:isNaN(_0x43fced)?0x1:0x1<_0x43fced?0x1:_0x43fced;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x467698){
this['parent'](_0x467698),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0xde9e80){
this['parent'](_0xde9e80),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0xbe009c,_0x1a8e11){
this['parent'](_0xbe009c,_0x1a8e11);
for(var _0x34a2d7 in _0xbe009c){
var _0x20f4c5=_0xbe009c[_0x34a2d7]['path'],_0x20f4c5=new Howl({
'src':[_0x20f4c5+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x20f4c5+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x34a2d7]=_0x20f4c5;

}
},'play':function(_0x9068d2){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x9068d2?_0x9068d2['play']():'string'===typeof _0x9068d2&&this['soundList'][_0x9068d2]['play']());

},'stop':function(_0x500a15){
this['parent'](_0x500a15),'object'===typeof _0x500a15?_0x500a15['stop']():'string'===typeof _0x500a15&&this['soundList'][_0x500a15]['stop']();

},'volume':function(_0x52fe3f){
for(var _0x55fb25 in this['soundList']){
if(0x0>_0x52fe3f){
this['soundList'][_0x55fb25]['volume'](0x0);
break;

}isNaN(_0x52fe3f)?this['soundList'][_0x55fb25]['volume'](0x1):0x1<_0x52fe3f?this['soundList'][_0x55fb25]['volume'](0x1):this['soundList'][_0x55fb25]['volume'](_0x52fe3f);

}
},'getVolume':function(){
for(var _0x1a3349 in this['soundList'])return this['soundList'][_0x1a3349]['volume']();

},'mute':function(_0x368cc2){
this['parent'](_0x368cc2),Howler['mute'](!0x0);

},'unmute':function(_0x551566){
this['parent'](_0x551566),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x5a0ddc,_0x4ab586){
this['parent'](_0x5a0ddc,_0x4ab586);
for(var _0x4d5883 in _0x5a0ddc){
var _0xf14e7f=_0x5a0ddc[_0x4d5883]['path'],_0xf14e7f=new Howl({
'src':[_0xf14e7f+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xf14e7f+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x4d5883]=_0xf14e7f;

}
},'play':function(_0x7e4bb8){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x7e4bb8)this['bgmPlaying']=!0x0,_0x7e4bb8['play']();
else{
if('string'===typeof _0x7e4bb8)this['bgmPlaying']=!0x0,this['soundList'][_0x7e4bb8]['play']();
else for(var _0x3fdb38 in this['soundList']){
this['soundList'][_0x3fdb38]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x253dd9){
this['parent'](_0x253dd9);
if(this['bgmPlaying']){
for(var _0x258002 in this['soundList'])this['soundList'][_0x258002]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x9a12d9){
console['log']('howler',_0x9a12d9);
for(var _0x5b6f3a in this['soundList']){
if(0x0>_0x9a12d9){
this['soundList'][_0x5b6f3a]['volume'](0x0);
break;

}isNaN(_0x9a12d9)?this['soundList'][_0x5b6f3a]['volume'](0x1):0x1<_0x9a12d9?this['soundList'][_0x5b6f3a]['volume'](0x1):this['soundList'][_0x5b6f3a]['volume'](_0x9a12d9);

}
},'getVolume':function(){
for(var _0x48a143 in this['soundList'])return this['soundList'][_0x48a143]['volume']();

},'mute':function(_0x3bf57e){
this['parent'](_0x3bf57e),Howler['mute'](!0x0);

},'unmute':function(_0x37692c){
this['parent'](_0x37692c),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x34d953,_0x411acd){
this['parent'](_0x34d953,_0x411acd);
for(var _0x418555 in _0x34d953){
this['soundList'][_0x418555]=_0x418555;
var _0x138ff3=_0x34d953[_0x418555]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x138ff3+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x138ff3+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x34d953[_0x418555]['startMp3'],'end':_0x34d953[_0x418555]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x5a4c2d){
console['log']('jukebox:',_0x5a4c2d),0x0>=_0x5a4c2d?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x5a4c2d)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x5a4c2d?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x5a4c2d);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0xf36fba){
this['parent'](_0xf36fba),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x46ca4a){
this['parent'](_0x46ca4a),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x46d707){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x3eb7ba){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x28c7b8){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x46d707));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x46d707,this['initWebAudio'](_0x46d707));

},'initWebAudio':function(_0x231578){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x2f4282='start',_0x322980='stop',_0x215cb7=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x215cb7['start']&&(_0x2f4282='noteOn'),this['webaudio']['compatibility']['start']=_0x2f4282,'function'!==typeof _0x215cb7['stop']&&(_0x322980='noteOff'),this['webaudio']['compatibility']['stop']=_0x322980;
for(var _0x1499ae in _0x231578){
this['soundList'][_0x1499ae]=_0x1499ae;
var _0x322980=_0x231578[_0x1499ae]['path'],_0x2f4282=_0x322980+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x34f988=_0x322980+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x34f988=_0x2f4282):(_0x322980=navigator['userAgent']['toLowerCase'](),-0x1!=_0x322980['indexOf']('safari')&&-0x1>=_0x322980['indexOf']('chrome')&&(_0x34f988=_0x2f4282),_0x322980['indexOf']('win64')&&(_0x34f988=_0x2f4282));
var _0x53d93e=new XMLHttpRequest();
_0x53d93e['open']('GET',_0x34f988,!0x0),_0x53d93e['responseType']='arraybuffer',_0x53d93e['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x53d93e['response'],function(_0x49fba1){
this['webaudio']['buffer']=_0x49fba1,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x34f988+'\x22.');

});

}['bind'](this),_0x53d93e['send']();
if(0x4==_0x53d93e['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0xd6359d){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x231578));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x387df2=function(){
var _0x2c5a98=webaudio['context'],_0x56c1b0=_0x2c5a98['createBuffer'](0x1,0x1,0x5622),_0x230446=_0x2c5a98['createBufferSource']();
_0x230446['buffer']=_0x56c1b0,_0x230446['connect'](_0x2c5a98['destination']),'undefined'===typeof _0x230446['start']?_0x230446['noteOn'](0x0):_0x230446['start'](0x0),setTimeout(function(){
(_0x230446['playbackState']===_0x230446['PLAYING_STATE']||_0x230446['playbackState']===_0x230446['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x387df2,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x387df2,!0x1);

}
},'initHTML5Audio':function(_0x5e9680){
if(this['useHTML5Audio']&&this['audio']){
var _0x144336=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x144336['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x144336['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x144336['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x144336['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x144336['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x144336['canPlayType']('audio/x-m4a;
')||_0x144336['canPlayType']('audio/m4a;
')||_0x144336['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x144336['canPlayType']('audio/x-mp4;
')||_0x144336['canPlayType']('audio/mp4;
')||_0x144336['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x144336['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x3d899c in _0x5e9680){
this['soundList'][_0x3d899c]=_0x3d899c;
var _0x15ec4f=_0x5e9680[_0x3d899c]['path'],_0x144336=_0x15ec4f+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x15ec4f=_0x15ec4f+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x1a2b20=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x1a2b20=_0x144336:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x1a2b20=_0x15ec4f);
if(_0x1a2b20){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x1a2b20=_0x15ec4f):(_0x5e9680=navigator['userAgent']['toLowerCase'](),-0x1!=_0x5e9680['indexOf']('safari')&&-0x1>=_0x5e9680['indexOf']('chrome')&&(_0x1a2b20=_0x15ec4f)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x1a2b20,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x1a2b20,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x29aafd=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x29aafd,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x29aafd,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x573260,_0x1c586e){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x1c586e&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x1e22dc='start',_0xd6b307='stop',_0x39dccf=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x39dccf['start']&&(_0x1e22dc='noteOn'),this['webaudio']['compatibility']['start']=_0x1e22dc,'function'!==typeof _0x39dccf['stop']&&(_0xd6b307='noteOff'),this['webaudio']['compatibility']['stop']=_0xd6b307,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x511344){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x573260||isNaN(_0x573260))_0x573260=0x0,this['pausedTime']&&(_0x573260=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x573260,this['webaudio']['buffer']['duration']-_0x573260),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x573260));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x573260);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x40fdb8=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x573260)&&(_0x573260=0x0,this['pausedTime']&&(_0x573260=this['pausedTime'])),_0x1e22dc=this['_duration']-_0x573260,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x4cc5d5=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x4cc5d5;

}this['play']();

}['bind'](this),0x3e8*_0x1e22dc+this['playDelay']),0x4===_0x40fdb8['readyState']||!_0x40fdb8['readyState']&&navigator['isCocoonJS'])_0x40fdb8['readyState']=0x4,_0x40fdb8['currentTime']=_0x573260,_0x40fdb8['muted']=this['muteFlag']||_0x40fdb8['muted'],_0x40fdb8['volume']=this['_volume'],setTimeout(function(){
_0x40fdb8['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x87eb7e=function(){
typeof('function'==this['play'])&&(this['play'](),_0x40fdb8['removeEventListener']('canplaythrough',_0x87eb7e,!0x1));

}['bind'](this);
_0x40fdb8['addEventListener']('canplaythrough',_0x87eb7e,!0x1);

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
var _0x570666=this['audio'];
0x4==_0x570666['readyState']&&(this['pausedTime']=_0x570666['currentTime'],_0x570666['currentTime']=0x0,_0x570666['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0xb075fa){
if(isNaN(_0xb075fa)||null==_0xb075fa)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0xb075fa,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x2f0777){
this['parent'](_0x2f0777),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x4c2834){
this['parent'](_0x4c2834),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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
'path':'media/audio/game/button'
},'buttonSwoosh':{
'path':'media/audio/game/button-swoosh'
},'screenSwoosh':{
'path':'media/audio/game/screen-swoosh'
},'popupSwing':{
'path':'media/audio/game/popup-swing'
},'carLoop':{
'path':'media/audio/game/car-loop'
},'carBump':{
'path':'media/audio/game/car-bump'
},'carBoost':{
'path':'media/audio/game/car-boost'
},'readySetGo':{
'path':'media/audio/game/ready-set-go'
},'rev1':{
'path':'media/audio/game/rev1'
},'rev2':{
'path':'media/audio/game/rev2'
},'rev3':{
'path':'media/audio/game/rev3'
},'rev4':{
'path':'media/audio/game/rev4'
},'finish':{
'path':'media/audio/game/finish'
},'fuel':{
'path':'media/audio/game/fuel'
},'postgame':{
'path':'media/audio/game/postgame'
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

},'muteSFX':function(_0x2d2c15){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x2d2c15);

},'muteBGM':function(_0x594f64){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x594f64);

},'unmuteSFX':function(_0x7ad557){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x7ad557);

},'unmuteBGM':function(_0x327e8c){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x327e8c);

},'muteAll':function(_0x55d3f0){
this['muteSFX'](_0x55d3f0),this['muteBGM'](_0x55d3f0);

},'unmuteAll':function(_0x503803){
this['unlockWebAudio'](),this['unmuteSFX'](_0x503803),this['unmuteBGM'](_0x503803);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x331702;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x38d87f=this['bgmPlayer']['jukeboxPlayer'];
if(_0x38d87f){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x331702=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x12942e=0.1;
ig['ua']['mobile']&&(_0x12942e=0.115,ig['ua']['android']&&(_0x12942e=0.45,_0x331702&&(_0x12942e=0.3))),_0x38d87f['settings']['spritemap']['music']&&(_0x331702=_0x38d87f['settings']['spritemap']['music']['end']-_0x12942e,_0x38d87f['getCurrentTime']()>=_0x331702&&(_0x331702=_0x38d87f['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x38d87f['play'](_0x331702,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x12942e)):_0x38d87f['setCurrentTime'](_0x331702)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x331702=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x12942e=0.1,ig['ua']['mobile']&&(_0x12942e=0.115,ig['ua']['android']&&(_0x12942e=0.45,_0x331702&&(_0x12942e=0.3))),_0x38d87f=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x38d87f=0.05),ig['music']['currentTrack']&&(_0x331702=ig['music']['currentTrack']['duration']-_0x12942e,ig['music']['currentTrack']['currentTime']>=_0x331702&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x38d87f,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x12942e)):ig['music']['currentTrack']['currentTime']=_0x38d87f)));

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
var _0x4439d9=null;
return this['browserPrefixes']['forEach'](function(_0x3edd25){
if(this['getHiddenPropertyName'](_0x3edd25)in document)return _0x4439d9=_0x3edd25;

}['bind'](this)),_0x4439d9;

},'getHiddenPropertyName':function(_0x319b67){
return _0x319b67?_0x319b67+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x2b455b){
return(_0x2b455b?_0x2b455b:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x573ad4){
return _0x573ad4?_0x573ad4+'VisibilityState':'visibilityState';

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

},'focus':function(_0x181649){
window['focus']&&_0x181649&&window['focus']();

},'handleDelayedEvent':function(_0x2c6efc){
if(!this['hasView']()||'pause'===_0x2c6efc['type']||'pageHide'===_0x2c6efc['type']||'blur'===_0x2c6efc['type']||'focusout'===_0x2c6efc['type']){
if('blur'===_0x2c6efc['type']||'focusout'===_0x2c6efc['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x2c6efc);

}if('focus'===_0x2c6efc['type']||'focusin'===_0x2c6efc['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x2c6efc);

},'startDelayedEventHandler':function(_0x2859dc){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x45c21e){
this['handleDelayedEvent'](_0x45c21e);

}['bind'](this,_0x2859dc),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x2859dc):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0xc09b92){
this['handleDelayedEvent'](_0xc09b92);

}['bind'](this,_0x2859dc),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x2859dc):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x240d14){
this['handleDelayedEvent'](_0x240d14);

}['bind'](this,_0x2859dc),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x2859dc);

},'onChange':function(_0x58e98d){
this['startDelayedEventHandler'](_0x58e98d);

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

},'isSet':function(_0x5ba493){
return null!==this['get'](_0x5ba493);

},'initUnset':function(_0x5ad027,_0x36b2b0){
null===this['get'](_0x5ad027)&&this['set'](_0x5ad027,_0x36b2b0);

},'get':function(_0x48be97){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x48be97));

}catch(_0x598017){
return window['localStorage']['getItem'](_0x48be97);

}
},'getInt':function(_0x510b82){
return~~this['get'](_0x510b82);

},'getFloat':function(_0x51e125){
return parseFloat(this['get'](_0x51e125));

},'getBool':function(_0x23111f){
return!!this['get'](_0x23111f);

},'key':function(_0x1f0423){
return this['isCapable']()?window['localStorage']['key'](_0x1f0423):null;

},'set':function(_0x37719f,_0xf99869){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x37719f,JSON['stringify'](_0xf99869));

}catch(_0x2d14a8){
console['log'](_0x2d14a8);

}
},'setHighest':function(_0x681265,_0x4e3698){
_0x4e3698>this['getFloat'](_0x681265)&&this['set'](_0x681265,_0x4e3698);

},'remove':function(_0x16416c){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x16416c);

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
for(var _0x11c070 in this['bindings']){
this[_0x11c070]=_0x11c070;
for(var _0x36bf46=0x0;
_0x36bf46<this['bindings'][_0x11c070]['length'];
_0x36bf46++)ig['input']['bind'](this['bindings'][_0x11c070][_0x36bf46],_0x11c070);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
return this['pos']['set'](ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos']['clone']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x2377d4 in this['bindings']){
this[_0x2377d4]=_0x2377d4;
for(var _0x4f86e8=0x0;
_0x4f86e8<this['bindings'][_0x2377d4]['length'];
_0x4f86e8++)ig['input']['bind'](this['bindings'][_0x2377d4][_0x4f86e8],_0x2377d4);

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
var _0x5dd5f6=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x5dd5f6&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x5dd5f6;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x5654ae){
return'object'==typeof _0x5654ae?_0x5654ae['pressed']:0x1==_0x5654ae;

},'buttonDown':function(_0x3d5992){
if(_0x3d5992=this['bindings'][_0x3d5992])this['states'][_0x3d5992]=!0x0,this['downLocks'][_0x3d5992]||(this['presses'][_0x3d5992]=!0x0,this['downLocks'][_0x3d5992]=!0x0);

},'buttonUp':function(_0xbd9ade){
if((_0xbd9ade=this['bindings'][_0xbd9ade])&&this['downLocks'][_0xbd9ade]&&!this['upLocks'][_0xbd9ade])this['states'][_0xbd9ade]=!0x1,this['releases'][_0xbd9ade]=!0x0,this['upLocks'][_0xbd9ade]=!0x0;

},'clearPressed':function(){
for(var _0x27b302 in this['releases'])this['states'][_0x27b302]=!0x1,this['downLocks'][_0x27b302]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0xb82331,_0x496bea){
this['bindings'][_0xb82331]=_0x496bea;

},'unbind':function(_0x748fe5){
this['releases'][this['bindings'][_0x748fe5]]=!0x0,this['bindings'][_0x748fe5]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x7509b6){
return this['states'][_0x7509b6];

},'pressed':function(_0x3efccd){
return this['presses'][_0x3efccd];

},'released':function(_0x707b01){
return this['releases'][_0x707b01];

},'clamp':function(_0xdc56f2,_0x107295,_0x407ca0){
return _0xdc56f2<_0x107295?_0x107295:_0xdc56f2>_0x407ca0?_0x407ca0:_0xdc56f2;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x557e0c in this['bindings']){
for(var _0x53e388=!0x1,_0x4aa14b=0x0;
_0x4aa14b<this['list']['length'];
_0x4aa14b++){
var _0x5a2f86=this['list'][_0x4aa14b];
if(_0x5a2f86&&_0x5a2f86['buttons']&&this['buttonPressed'](_0x5a2f86['buttons'][_0x557e0c])){
_0x53e388=!0x0;
break;

}
}_0x53e388?this['buttonDown'](_0x557e0c):this['buttonUp'](_0x557e0c);

}for(_0x4aa14b=0x0;
_0x4aa14b<this['list']['length'];
_0x4aa14b++)if((_0x5a2f86=this['list'][_0x4aa14b])&&_0x5a2f86['axes']){
_0x557e0c=_0x5a2f86['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x53e388=_0x5a2f86['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x523f24=_0x5a2f86['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x5a2f86=_0x5a2f86['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x557e0c)?0x0:_0x557e0c,this['leftStick']['y']+=isNaN(_0x53e388)?0x0:_0x53e388,this['rightStick']['x']+=isNaN(_0x523f24)?0x0:_0x523f24,this['rightStick']['y']+=isNaN(_0x5a2f86)?0x0:_0x5a2f86;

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
for(var _0x1cd2e7 in this['bindings'])for(var _0x6e261e=0x0;
_0x6e261e<this['bindings'][_0x1cd2e7]['length'];
_0x6e261e++)ig['gamepadInput']['bind'](this['bindings'][_0x1cd2e7][_0x6e261e],_0x1cd2e7);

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
for(var _0x5732c2=[],_0xed1856=0x0;
_0xed1856<ig['multitouchInput']['touches']['length'];
_0xed1856++){
var _0x37fedd=ig['multitouchInput']['touches'][_0xed1856];
_0x5732c2['push']({
'x':_0x37fedd['x'],'y':_0x37fedd['y']
});

}return _0x5732c2;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x3cb5b8){
if(ig['ua']['touchDevice']){
var _0x1b743d=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1b556c=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1b743d=ig['system']['scale']*(_0x1b743d/ ig['system']['realWidth']),_0x1b556c=ig['system']['scale']*(_0x1b556c/ ig['system']['realHeight']);
if(_0x3cb5b8['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x3cb5b8['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x17011e={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x17011e=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x126953=0x0;
_0x126953<_0x3cb5b8['touches']['length'];
_0x126953++){
var _0xdcd4e6=_0x3cb5b8['touches'][_0x126953];
_0xdcd4e6&&this['touches']['push']({
'x':(_0xdcd4e6['clientX']-_0x17011e['left'])/_0x1b743d,'y':(_0xdcd4e6['clientY']-_0x17011e['top'])/_0x1b556c
});

}
}else this['windowMove'](_0x3cb5b8);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5dc38b){

}
},'touchdown':function(_0x382edf){
var _0x2a267d=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3650b3=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2a267d=ig['system']['scale']*(_0x2a267d/ ig['system']['realWidth']),_0x3650b3=ig['system']['scale']*(_0x3650b3/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x382edf);
else{
if(ig['ua']['touchDevice']&&_0x382edf['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x382edf['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x2c9ac9={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2c9ac9=ig['system']['canvas']['getBoundingClientRect']());
for(var _0xc7db7d=0x0;
_0xc7db7d<_0x382edf['touches']['length'];
_0xc7db7d++){
var _0x2a886b=_0x382edf['touches'][_0xc7db7d];
_0x2a886b&&this['touches']['push']({
'x':(_0x2a886b['clientX']-_0x2c9ac9['left'])/_0x2a267d,'y':(_0x2a886b['clientY']-_0x2c9ac9['top'])/_0x3650b3
});

}
}
}
},'touchup':function(_0x14a635){
var _0x478b49=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x478b49=ig['system']['scale']*(_0x478b49/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x14a635);
else{
this['lastEventUp']=_0x14a635;
var _0x5a8c57={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5a8c57=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x14a635=(_0x14a635['changedTouches'][0x0]['clientX']-_0x5a8c57['left'])/_0x478b49;
for(_0x478b49=0x0;
_0x478b49<this['touches']['length'];
_0x478b49++)this['touches'][_0x478b49]['x']>=_0x14a635-0x28&&this['touches'][_0x478b49]['x']<=_0x14a635+0x28&&this['touches']['splice'](_0x478b49,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x349b07){

}
},'windowKeyDown':function(_0x143b11){
var _0x499066=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1a80ea=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x499066=ig['system']['scale']*(_0x499066/ ig['system']['realWidth']),_0x1a80ea=ig['system']['scale']*(_0x1a80ea/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x4604e1={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4604e1=ig['system']['canvas']['getBoundingClientRect']()),_0x143b11=_0x143b11['changedTouches']?_0x143b11['changedTouches']:[_0x143b11];
for(var _0x5a3a48=0x0;
_0x5a3a48<_0x143b11['length'];
++_0x5a3a48){
for(var _0x44e2cb=_0x143b11[_0x5a3a48],_0x4ebf08='undefined'!=typeof _0x44e2cb['identifier']?_0x44e2cb['identifier']:'undefined'!=typeof _0x44e2cb['pointerId']?_0x44e2cb['pointerId']:0x1,_0x525c2c=(_0x44e2cb['clientX']-_0x4604e1['left'])/_0x499066,_0x44e2cb=(_0x44e2cb['clientY']-_0x4604e1['top'])/_0x1a80ea,_0x13f644=0x0;
_0x13f644<this['touches']['length'];
++_0x13f644)this['touches'][_0x13f644]['identifier']==_0x4ebf08&&this['touches']['splice'](_0x13f644,0x1);
this['touches']['push']({
'x':_0x525c2c,'y':_0x44e2cb,'identifier':_0x4ebf08
});

}for(_0x499066=0x0;
_0x499066<this['touches']['length'];
_0x499066++);

}
},'windowKeyUp':function(_0x587609){
_0x587609='undefined'!=typeof _0x587609['identifier']?_0x587609['identifier']:'undefined'!=typeof _0x587609['pointerId']?_0x587609['pointerId']:0x1;
for(var _0x4ec822=0x0;
_0x4ec822<this['touches']['length'];
++_0x4ec822)this['touches'][_0x4ec822]['identifier']==_0x587609&&this['touches']['splice'](_0x4ec822,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5d7f98){

}
},'windowMove':function(_0x96d940){
var _0x49605a=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x404d26=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x49605a=ig['system']['scale']*(_0x49605a/ ig['system']['realWidth']),_0x404d26=ig['system']['scale']*(_0x404d26/ ig['system']['realHeight']),_0x3f6c1c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3f6c1c=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x12921d='undefined'!=typeof _0x96d940['identifier']?_0x96d940['identifier']:'undefined'!=typeof _0x96d940['pointerId']?_0x96d940['pointerId']:0x1,_0x3494af=0x0;
_0x3494af<this['touches']['length'];
++_0x3494af)if(this['touches'][_0x3494af]['identifier']==_0x12921d){
var _0x359376=(_0x96d940['clientY']-_0x3f6c1c['top'])/_0x404d26;
this['touches'][_0x3494af]['x']=(_0x96d940['clientX']-_0x3f6c1c['left'])/_0x49605a,this['touches'][_0x3494af]['y']=_0x359376;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x19ff4c){

}
},'clear':function(){
for(var _0x18adcc=0x0;
_0x18adcc<this['released']['length'];
++_0x18adcc)this['released'][_0x18adcc]&&(this['released']['splice'](_0x18adcc,0x1),_0x18adcc--);

},'pollMultitouch':function(_0xfef918){
!this['multitouchCapable']&&0x1<_0xfef918&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x49ab9c,_0x41dd8c){
for(var _0x385e82=0x0;
_0x385e82<_0x41dd8c['length'];
_0x385e82++)for(var _0x5c6206=0x0;
_0x5c6206<_0x49ab9c['length'];
_0x5c6206++)_0x49ab9c[_0x5c6206]['identifier']===_0x41dd8c[_0x385e82]['identifier']&&(_0x49ab9c['splice'](_0x5c6206,0x1),_0x5c6206--);

},'updateSizeProperties':function(){
var _0xd16d0c=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1a4778=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0xd16d0c/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x1a4778/ ig['system']['realHeight']);

},'upgrade':function(_0x48107a,_0x2f0d20,_0x2eb74d){
var _0x5464e9={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5464e9=ig['system']['canvas']['getBoundingClientRect']());
for(var _0xb2d84e=(_0x2eb74d['clientX']-_0x5464e9['left'])/this['scaleX'],_0x5464e9=(_0x2eb74d['clientY']-_0x5464e9['top'])/this['scaleY'],_0x253590=0x0;
_0x253590<_0x48107a['length'];
_0x253590++)if(void 0x0!==typeof _0x48107a[_0x253590]['identifier']&&void 0x0!==typeof _0x2eb74d['identifier']&&_0x2eb74d['identifier']===_0x48107a[_0x253590]['identifier']){
_0x48107a['splice'](_0x253590,0x1),_0x2f0d20['push']({
'identifier':_0x2eb74d['identifier'],'x':_0xb2d84e,'y':_0x5464e9
});
break;

}
},'updateArray':function(_0x3bf47d,_0x42d915){
var _0x57d676={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x57d676=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x45a790=(_0x42d915['clientX']-_0x57d676['left'])/this['scaleX'],_0x57d676=(_0x42d915['clientY']-_0x57d676['top'])/this['scaleY'],_0x1a6567=0x0;
_0x1a6567<_0x3bf47d['length'];
_0x1a6567++)if(void 0x0!==typeof _0x3bf47d[_0x1a6567]['identifier']&&void 0x0!==typeof _0x42d915['identifier']&&_0x42d915['identifier']===_0x3bf47d[_0x1a6567]['identifier']){
_0x3bf47d[_0x1a6567]['x']=_0x45a790,_0x3bf47d[_0x1a6567]['y']=_0x57d676;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x19e24b,_0x532113){
null===this['get'](_0x19e24b)&&this['set'](_0x19e24b,_0x532113);

},'set':function(_0x155a66,_0x21ce35){
this['tempData'][_0x155a66]=JSON['stringify'](_0x21ce35);

},'setHighest':function(_0x36cfa8,_0x279522){
_0x279522>this['getFloat'](_0x36cfa8)&&this['set'](_0x36cfa8,_0x279522);

},'get':function(_0x13b681){
return'undefined'==typeof this['tempData'][_0x13b681]?null:JSON['parse'](this['tempData'][_0x13b681]);

},'getInt':function(_0x4020d2){
return~~this['get'](_0x4020d2);

},'getFloat':function(_0x517939){
return parseFloat(this['get'](_0x517939));

},'getBool':function(_0x59de22){
return!!this['get'](_0x59de22);

},'isSet':function(_0x181b25){
return null!==this['get'](_0x181b25);

},'remove':function(_0xd921bf){
delete this['tempData'][_0xd921bf];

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

}catch(_0x1c2689){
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

},'press':function(_0x384432){
return ig['input']['pressed'](_0x384432)||this['gamepad']&&this['gamepad']['press'](_0x384432)?!0x0:!0x1;

},'held':function(_0x342673){
return ig['input']['state'](_0x342673)||this['gamepad']&&this['gamepad']['state'](_0x342673)?!0x0:!0x1;

},'release':function(_0x4bba34){
return ig['input']['released'](_0x4bba34)||this['gamepad']&&this['gamepad']['released'](_0x4bba34)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x269d2d,_0x248bc1,_0x3c6725,_0x380bda,_0x493754){
return _0x269d2d['x']>_0x248bc1+_0x380bda||_0x269d2d['x']<_0x248bc1||_0x269d2d['y']>_0x3c6725+_0x493754||_0x269d2d['y']<_0x3c6725?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x3bcce7){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x29d189){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x29d189):null;

},'storageGet':function(_0x4cce79){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x4cce79):null;

},'storageSet':function(_0x28aa52,_0x5d8796){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x28aa52,_0x5d8796):null;

},'assert':function(_0x511287,_0x374e55,_0x20d051){
if(_0x374e55!==_0x20d051)throw'actualValue:'+_0x374e55+'\x20not\x20equal\x20to\x20testValue:'+_0x20d051+'\x20at\x20'+_0x511287;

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
var _0x10c0f4=this['storage']['get'](this['storageName']);
if(null===_0x10c0f4||'undefined'===typeof _0x10c0f4)_0x10c0f4=this['initData']();
for(var _0x5cd53a in _0x10c0f4)this['sessionData'][_0x5cd53a]=_0x10c0f4[_0x5cd53a];
this['storage']['set'](this['storageName'],_0x10c0f4);

},ig['Game']['prototype']['saveAll']=function(){
var _0x3ed5ae=this['storage']['get'](this['storageName']),_0x26b936;
for(_0x26b936 in _0x3ed5ae)_0x3ed5ae[_0x26b936]=this['sessionData'][_0x26b936];
this['storage']['set'](this['storageName'],_0x3ed5ae);

},ig['Game']['prototype']['load']=function(_0x1796f6){
return this['storage']['get'](this['storageName'])[_0x1796f6];

},ig['Game']['prototype']['save']=function(_0x281adf,_0x3feaa7){
var _0x45a99a=this['storage']['get'](this['storageName']);
_0x45a99a[_0x281adf]=_0x3feaa7,this['storage']['set'](this['storageName'],_0x45a99a);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','titleLoading':new ig['Image']('media/graphics/ui/title/title-logo.png'),'loadingBar':new ig['Image']('media/graphics/splash/loading-bar.png'),'gradientColorStop1':'#2582BB','gradientColorStop2':'#00092A','titleBackground':new ig['Image']('media/graphics/ui/title/title-background.png'),'init':function(_0x332cd8,_0x5d57d7){
this['parent'](_0x332cd8,_0x5d57d7),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent'](),this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame),this['draw']();

},'tapToStartDiv':function(_0x1c4a89){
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
\x20font-family:\x20archivo-black;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>',(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x34466e){
console['log'](_0x34466e);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x1c4a89&&_0x1c4a89();

});

}
},'animate':function(){
ig['Timer']['step']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#a9d2a9',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['font']='27px\x20roboto',ig['system']['context']['fillText']('roboto',-0x64,-0x64),ig['system']['context']['font']='27px\x20entsani',ig['system']['context']['fillText']('entsani',-0x64,-0x64),ig['system']['context']['save']();
var _0x11fea7=1.7<ig['responsive']['scaleY']?1.7:ig['responsive']['scaleY'],_0x27adc5=-0x48,_0x26e557=0x90;
0x1<ig['responsive']['scaleX']&&(_0x11fea7=1.6<ig['responsive']['scaleX']?1.6:ig['responsive']['scaleX'],_0x27adc5=-0x32,_0x26e557=0x82),this['drawBackground'](ig['system']['context']),ig['system']['context']['translate'](0.5*ig['system']['width'],0.5*ig['system']['height']),ig['system']['context']['scale'](_0x11fea7,_0x11fea7),this['titleLoading']['draw'](0.5*-this['titleLoading']['width'],_0x27adc5*_0x11fea7-0.5*this['titleLoading']['height']),ig['system']['context']['globalAlpha']=0.2,this['loadingBar']['draw'](0.5*-this['loadingBar']['width'],_0x26e557*_0x11fea7-0.5*this['loadingBar']['height']),ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['rect'](0.5*-this['loadingBar']['width'],_0x26e557*_0x11fea7-0.5*this['loadingBar']['height'],this['loadingBar']['width']*this['_drawStatus'],this['loadingBar']['height']),ig['system']['context']['clip'](),this['loadingBar']['draw'](0.5*-this['loadingBar']['width'],_0x26e557*_0x11fea7-0.5*this['loadingBar']['height']),ig['system']['context']['restore'](),this['drawVersion']();

},'drawBackground':function(_0x12fdfd){
_0x12fdfd['save']();
var _0x3363e6=ig['system']['height']/this['titleBackground']['height'],_0x52079=this['titleBackground']['width']*_0x3363e6,_0x4ae710=this['titleBackground']['height']*_0x3363e6,_0x2f47b4=0.4*_0x52079>ig['system']['width']?ig['system']['width']/0x2-0x3ca*_0x3363e6:ig['system']['width']-_0x52079,_0x184dc7=0x0;
_0x52079<ig['system']['width']?(_0x3363e6=ig['system']['width']/this['titleBackground']['width'],_0x52079=this['titleBackground']['width']*_0x3363e6,_0x4ae710=this['titleBackground']['height']*_0x3363e6,_0x2f47b4=ig['system']['width']-_0x52079,_0x184dc7=ig['system']['height']<_0x4ae710/0x2?-_0x4ae710/0x2:ig['system']['height']-_0x4ae710):0.2*_0x52079>ig['system']['width']&&(_0x2f47b4=ig['system']['width']/0x2-0x3d4*_0x3363e6),_0x12fdfd['drawImage'](this['titleBackground']['data'],_0x2f47b4,_0x184dc7,_0x52079,_0x4ae710),_0x12fdfd['restore']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x412f80=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x412f80['save'](),_0x412f80['textBaseline']='bottom',_0x412f80['textAlign']='left',_0x412f80['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x412f80['fillStyle']=fillStyle||'#ffffff',_0x412f80['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x412f80['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0xc9b2a9){
for(var _0x38a125=0x0;
_0x38a125<this['length'];
++_0x38a125)if(this[_0x38a125]===_0xc9b2a9)return _0x38a125;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x2db2e4=[],_0x1f86a0=0x0;
_0x1f86a0<this['tweens']['length'];
_0x1f86a0++)this['tweens'][_0x1f86a0]['update'](),this['tweens'][_0x1f86a0]['complete']||_0x2db2e4['push'](this['tweens'][_0x1f86a0]);
this['tweens']=_0x2db2e4;

}
},ig['Entity']['prototype']['tween']=function(_0x10180c,_0x4fda14,_0x674d6a){
return _0x10180c=new ig['Tween'](this,_0x10180c,_0x4fda14,_0x674d6a),this['tweens']['push'](_0x10180c),_0x10180c;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x340ef5=0x0;
_0x340ef5<this['tweens']['length'];
_0x340ef5++)this['tweens'][_0x340ef5]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x264a8a=0x0;
_0x264a8a<this['tweens']['length'];
_0x264a8a++)this['tweens'][_0x264a8a]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x2ad0de){
for(var _0x5689ea=0x0;
_0x5689ea<this['tweens']['length'];
_0x5689ea++)this['tweens'][_0x5689ea]['stop'](_0x2ad0de);

},ig['Tween']=function(_0x5ddf99,_0x5e0980,_0x2ba9b3,_0x5c065a){
var _0x4be451={

},_0x54eb38={

},_0x36f6dd={

},_0x2869bd=0x0,_0x1e38d7=!0x1,_0x1c68ea=!0x1,_0x4406cb=!0x1;
this['duration']=_0x2ba9b3,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x5c065a),this['loopNum']=this['loopCount'],this['chain']=function(_0x3d32ec){
_0x4406cb=_0x3d32ec;

},this['initEnd']=function(_0x28259d,_0x1f96ed,_0x22c4ea){
if('object'!==typeof _0x1f96ed[_0x28259d])_0x22c4ea[_0x28259d]=_0x1f96ed[_0x28259d];
else{
for(subprop in _0x1f96ed[_0x28259d])_0x22c4ea[_0x28259d]||(_0x22c4ea[_0x28259d]={

}),this['initEnd'](subprop,_0x1f96ed[_0x28259d],_0x22c4ea[_0x28259d]);

}
},this['initStart']=function(_0x14702f,_0x2c5848,_0x25de03,_0x400260){
if('object'!==typeof _0x25de03[_0x14702f])'undefined'!==typeof _0x2c5848[_0x14702f]&&(_0x400260[_0x14702f]=_0x25de03[_0x14702f]);
else{
for(subprop in _0x25de03[_0x14702f])_0x400260[_0x14702f]||(_0x400260[_0x14702f]={

}),'undefined'!==typeof _0x2c5848[_0x14702f]&&this['initStart'](subprop,_0x2c5848[_0x14702f],_0x25de03[_0x14702f],_0x400260[_0x14702f]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x2869bd=0x0,-0x1==_0x5ddf99['tweens']['indexOf'](this)&&_0x5ddf99['tweens']['push'](this),_0x1c68ea=!0x0,_0x1e38d7=new ig['Timer']();
for(var _0x212425 in _0x5e0980)this['initEnd'](_0x212425,_0x5e0980,_0x54eb38);
for(_0x212425 in _0x54eb38)this['initStart'](_0x212425,_0x54eb38,_0x5ddf99,_0x4be451),this['initDelta'](_0x212425,_0x36f6dd,_0x5ddf99,_0x54eb38);

},this['initDelta']=function(_0x5ac933,_0x1c7238,_0x50859f,_0x218e58){
if('object'!==typeof _0x218e58[_0x5ac933])_0x1c7238[_0x5ac933]=_0x218e58[_0x5ac933]-_0x50859f[_0x5ac933];
else{
for(subprop in _0x218e58[_0x5ac933])_0x1c7238[_0x5ac933]||(_0x1c7238[_0x5ac933]={

}),this['initDelta'](subprop,_0x1c7238[_0x5ac933],_0x50859f[_0x5ac933],_0x218e58[_0x5ac933]);

}
},this['propUpdate']=function(_0xc74e69,_0x46d1f7,_0x476567,_0x542b23,_0x1fb6f9){
if('object'!==typeof _0x476567[_0xc74e69])_0x46d1f7[_0xc74e69]='undefined'!=typeof _0x476567[_0xc74e69]?_0x476567[_0xc74e69]+_0x542b23[_0xc74e69]*_0x1fb6f9:_0x46d1f7[_0xc74e69];
else{
for(subprop in _0x476567[_0xc74e69])this['propUpdate'](subprop,_0x46d1f7[_0xc74e69],_0x476567[_0xc74e69],_0x542b23[_0xc74e69],_0x1fb6f9);

}
},this['propSet']=function(_0xbd0d9e,_0x2fe51c,_0x4db54a){
if('object'!==typeof _0x2fe51c[_0xbd0d9e])_0x4db54a[_0xbd0d9e]=_0x2fe51c[_0xbd0d9e];
else{
for(subprop in _0x2fe51c[_0xbd0d9e])_0x4db54a[_0xbd0d9e]||(_0x4db54a[_0xbd0d9e]={

}),this['propSet'](subprop,_0x2fe51c[_0xbd0d9e],_0x4db54a[_0xbd0d9e]);

}
},this['update']=function(){
if(!_0x1c68ea)return!0x1;
if(this['delay']){
if(_0x1e38d7['delta']()<this['delay'])return;
this['delay']=0x0,_0x1e38d7['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x4310ec=(_0x1e38d7['delta']()+_0x2869bd)/this['duration'],_0x4310ec=0x1<_0x4310ec?0x1:_0x4310ec,_0x263756=this['easing'](_0x4310ec);
for(property in _0x36f6dd)this['propUpdate'](property,_0x5ddf99,_0x4be451,_0x36f6dd,_0x263756);
if(0x1<=_0x4310ec){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x4406cb&&_0x4406cb['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x4be451)this['propSet'](property,_0x4be451,_0x5ddf99);
_0x2869bd=0x0,_0x1e38d7['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x4310ec={

},_0x263756={

},ig['merge'](_0x4310ec,_0x54eb38),ig['merge'](_0x263756,_0x4be451),ig['merge'](_0x4be451,_0x4310ec),ig['merge'](_0x54eb38,_0x263756);
for(property in _0x54eb38)this['initDelta'](property,_0x36f6dd,_0x5ddf99,_0x54eb38);
_0x2869bd=0x0,_0x1e38d7['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x1e38d7&&_0x1e38d7['delta']&&(_0x2869bd+=_0x1e38d7['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x1e38d7&&_0x1e38d7['reset']&&_0x1e38d7['reset']();

},this['stop']=function(_0x3e36f4){
_0x3e36f4&&(this['loop']=this['complete']=this['paused']=!0x1,_0x2869bd+=_0x2ba9b3,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x3458ac){
return _0x3458ac;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x102fae){
return _0x102fae*_0x102fae;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x5372b4){
return-_0x5372b4*(_0x5372b4-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x5bc21e){
return 0x1>(_0x5bc21e*=0x2)?0.5*_0x5bc21e*_0x5bc21e:-0.5*(--_0x5bc21e*(_0x5bc21e-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x512767){
return _0x512767*_0x512767*_0x512767;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x11e8ca){
return--_0x11e8ca*_0x11e8ca*_0x11e8ca+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x49c0f5){
return 0x1>(_0x49c0f5*=0x2)?0.5*_0x49c0f5*_0x49c0f5*_0x49c0f5:0.5*((_0x49c0f5-=0x2)*_0x49c0f5*_0x49c0f5+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x3a48f7){
return _0x3a48f7*_0x3a48f7*_0x3a48f7*_0x3a48f7;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x436dd1){
return-(--_0x436dd1*_0x436dd1*_0x436dd1*_0x436dd1-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x6c048e){
return 0x1>(_0x6c048e*=0x2)?0.5*_0x6c048e*_0x6c048e*_0x6c048e*_0x6c048e:-0.5*((_0x6c048e-=0x2)*_0x6c048e*_0x6c048e*_0x6c048e-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x5ed974){
return _0x5ed974*_0x5ed974*_0x5ed974*_0x5ed974*_0x5ed974;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x16fa71){
return(_0x16fa71-=0x1)*_0x16fa71*_0x16fa71*_0x16fa71*_0x16fa71+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x304882){
return 0x1>(_0x304882*=0x2)?0.5*_0x304882*_0x304882*_0x304882*_0x304882*_0x304882:0.5*((_0x304882-=0x2)*_0x304882*_0x304882*_0x304882*_0x304882+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x178b3c){
return-Math['cos'](_0x178b3c*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x51b1e8){
return Math['sin'](_0x51b1e8*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x153df3){
return-0.5*(Math['cos'](Math['PI']*_0x153df3)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x5111e4){
return 0x0==_0x5111e4?0x0:Math['pow'](0x2,0xa*(_0x5111e4-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x23a0d3){
return 0x1==_0x23a0d3?0x1:-Math['pow'](0x2,-0xa*_0x23a0d3)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x423a88){
return 0x0==_0x423a88?0x0:0x1==_0x423a88?0x1:0x1>(_0x423a88*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x423a88-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x423a88-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x3c2475){
return-(Math['sqrt'](0x1-_0x3c2475*_0x3c2475)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x21c552){
return Math['sqrt'](0x1- --_0x21c552*_0x21c552);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x3885c0){
return 0x1>(_0x3885c0/=0.5)?-0.5*(Math['sqrt'](0x1-_0x3885c0*_0x3885c0)-0x1):0.5*(Math['sqrt'](0x1-(_0x3885c0-=0x2)*_0x3885c0)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x10394b){
var _0x379dbc,_0x1c401d=0.1,_0x2a6535=0.4;
if(0x0==_0x10394b)return 0x0;
if(0x1==_0x10394b)return 0x1;
return _0x2a6535||(_0x2a6535=0.3),!_0x1c401d||0x1>_0x1c401d?(_0x1c401d=0x1,_0x379dbc=_0x2a6535/0x4):_0x379dbc=_0x2a6535/(0x2*Math['PI'])*Math['asin'](0x1/_0x1c401d),-(_0x1c401d*Math['pow'](0x2,0xa*(_0x10394b-=0x1))*Math['sin'](0x2*(_0x10394b-_0x379dbc)*Math['PI']/_0x2a6535));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x186823){
var _0x584901,_0x381f6d=0.1,_0x556452=0.4;
if(0x0==_0x186823)return 0x0;
if(0x1==_0x186823)return 0x1;
return _0x556452||(_0x556452=0.3),!_0x381f6d||0x1>_0x381f6d?(_0x381f6d=0x1,_0x584901=_0x556452/0x4):_0x584901=_0x556452/(0x2*Math['PI'])*Math['asin'](0x1/_0x381f6d),_0x381f6d*Math['pow'](0x2,-0xa*_0x186823)*Math['sin'](0x2*(_0x186823-_0x584901)*Math['PI']/_0x556452)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x289a89){
var _0x5ef08a,_0x29fdba=0.1,_0x1e2988=0.4;
if(0x0==_0x289a89)return 0x0;
if(0x1==_0x289a89)return 0x1;
return _0x1e2988||(_0x1e2988=0.3),!_0x29fdba||0x1>_0x29fdba?(_0x29fdba=0x1,_0x5ef08a=_0x1e2988/0x4):_0x5ef08a=_0x1e2988/(0x2*Math['PI'])*Math['asin'](0x1/_0x29fdba),0x1>(_0x289a89*=0x2)?-0.5*_0x29fdba*Math['pow'](0x2,0xa*(_0x289a89-=0x1))*Math['sin'](0x2*(_0x289a89-_0x5ef08a)*Math['PI']/_0x1e2988):0.5*_0x29fdba*Math['pow'](0x2,-0xa*(_0x289a89-=0x1))*Math['sin'](0x2*(_0x289a89-_0x5ef08a)*Math['PI']/_0x1e2988)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x196d68){
return _0x196d68*_0x196d68*(2.70158*_0x196d68-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x4923be){
return(_0x4923be-=0x1)*_0x4923be*(2.70158*_0x4923be+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x4f96a2){
return 0x1>(_0x4f96a2*=0x2)?0.5*_0x4f96a2*_0x4f96a2*(3.5949095*_0x4f96a2-2.5949095):0.5*((_0x4f96a2-=0x2)*_0x4f96a2*(3.5949095*_0x4f96a2+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x56dbcd){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x56dbcd);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x42d1b3){
return(_0x42d1b3/=0x1)<0x1/2.75?7.5625*_0x42d1b3*_0x42d1b3:_0x42d1b3<0x2/2.75?7.5625*(_0x42d1b3-=1.5/2.75)*_0x42d1b3+0.75:_0x42d1b3<2.5/2.75?7.5625*(_0x42d1b3-=2.25/2.75)*_0x42d1b3+0.9375:7.5625*(_0x42d1b3-=2.625/2.75)*_0x42d1b3+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x4f2e10){
return 0.5>_0x4f2e10?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x4f2e10):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x4f2e10-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x5373c4,_0x945130){
var _0x1fecf7=_0x5373c4['length']-0x1,_0x43be52=_0x1fecf7*_0x945130,_0x22b8df=Math['floor'](_0x43be52),_0x395172=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x945130?_0x395172(_0x5373c4[0x0],_0x5373c4[0x1],_0x43be52):0x1<_0x945130?_0x395172(_0x5373c4[_0x1fecf7],_0x5373c4[_0x1fecf7-0x1],_0x1fecf7-_0x43be52):_0x395172(_0x5373c4[_0x22b8df],_0x5373c4[_0x22b8df+0x1>_0x1fecf7?_0x1fecf7:_0x22b8df+0x1],_0x43be52-_0x22b8df);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x39f8c7){
this['standing']=!0x1,_0x39f8c7['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x39f8c7['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x39f8c7['collision']['slope']){
var _0x220a95=_0x39f8c7['collision']['slope'];
if(0x0<this['bounciness']){
var _0x1dba58=this['vel']['x']*_0x220a95['nx']+this['vel']['y']*_0x220a95['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x220a95['nx']*_0x1dba58)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x220a95['ny']*_0x1dba58)*this['bounciness'];

}else _0x1dba58=(this['vel']['x']*_0x220a95['x']+this['vel']['y']*_0x220a95['y'])/(_0x220a95['x']*_0x220a95['x']+_0x220a95['y']*_0x220a95['y']),this['vel']['x']=_0x220a95['x']*_0x1dba58,this['vel']['y']=_0x220a95['y']*_0x1dba58,_0x220a95=Math['atan2'](_0x220a95['x'],_0x220a95['y']),_0x220a95>this['slopeStanding']['min']&&_0x220a95<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x39f8c7['pos']['x'],this['pos']['y']=_0x39f8c7['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x4dbb8b){
for(var _0x37a276=0x0;
_0x37a276<this['length'];
++_0x37a276)if(this[_0x37a276]===_0x4dbb8b)return _0x37a276;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x116128){
this['_tweens']['push'](_0x116128);

},'remove':function(_0x15e9f6){
_0x15e9f6=this['_tweens']['indexOf'](_0x15e9f6),-0x1!==_0x15e9f6&&this['_tweens']['splice'](_0x15e9f6,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x30200f=0x0,_0x3c53e0=null;
_0x30200f<this['_tweens']['length'];
)_0x3c53e0=this['_tweens'][_0x30200f],_0x3c53e0['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x3c53e0),_0x3c53e0['pause']()),_0x30200f++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x5e6fd1=0x0;
_0x5e6fd1<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x5e6fd1]['resume'](),_0x5e6fd1++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x155abd,_0x29b21f){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x58dc2c=0x0;
for(_0x155abd=void 0x0!==_0x155abd?_0x155abd:ig['game']['tweens']['now']();
_0x58dc2c<this['_tweens']['length'];
)this['_tweens'][_0x58dc2c]['update'](_0x155abd)||_0x29b21f?_0x58dc2c++:this['_tweens']['splice'](_0x58dc2c,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x5692bb){
this['_object']=_0x5692bb;

},'to':function(_0x5dc418,_0x5ace38){
return this['_valuesEnd']=_0x5dc418,void 0x0!==_0x5ace38&&(this['_duration']=_0x5ace38),this;

},'start':function(_0x274406){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x274406?_0x274406:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x56ed83 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x56ed83]instanceof Array){
if(0x0===this['_valuesEnd'][_0x56ed83]['length'])continue;
this['_valuesEnd'][_0x56ed83]=[this['_object'][_0x56ed83]]['concat'](this['_valuesEnd'][_0x56ed83]);

}void 0x0!==this['_object'][_0x56ed83]&&(this['_valuesStart'][_0x56ed83]=this['_object'][_0x56ed83],!0x1===this['_valuesStart'][_0x56ed83]instanceof Array&&(this['_valuesStart'][_0x56ed83]*=0x1),this['_valuesStartRepeat'][_0x56ed83]=this['_valuesStart'][_0x56ed83]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x2efc98=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x2efc98,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x3b00c2=0x0,_0xc84ef7=this['_chainedTweens']['length'];
_0x3b00c2<_0xc84ef7;
_0x3b00c2++)this['_chainedTweens'][_0x3b00c2]['stop']();

},'delay':function(_0x1dd7fb){
return this['_delayTime']=_0x1dd7fb,this;

},'repeat':function(_0x19133a){
return this['_repeat']=_0x19133a,this;

},'repeatDelay':function(_0x5ab679){
return this['_repeatDelayTime']=_0x5ab679,this;

},'yoyo':function(_0x544f3e){
return this['_yoyo']=_0x544f3e,this;

},'easing':function(_0x38c4c7){
return this['_easingFunction']=_0x38c4c7,this;

},'interpolation':function(_0x5a1d73){
return this['_interpolationFunction']=_0x5a1d73,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x55a474){
return this['_onStartCallback']=_0x55a474,this;

},'onUpdate':function(_0x47247a){
return this['_onUpdateCallback']=_0x47247a,this;

},'onComplete':function(_0x3d5ac8){
return this['_onCompleteCallback']=_0x3d5ac8,this;

},'onStop':function(_0x14b6af){
return this['_onStopCallback']=_0x14b6af,this;

},'onPause':function(_0x17410c){
return this['_onPauseCallback']=_0x17410c,this;

},'onResume':function(_0x3fdf3a){
return this['_onResumeCallback']=_0x3fdf3a,this;

},'update':function(_0x16f4a3){
var _0x32c3db,_0x379c55,_0x292571;
if(_0x16f4a3<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x379c55=(_0x16f4a3-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x379c55=0x1<_0x379c55?0x1:_0x379c55,_0x292571=this['_easingFunction'](_0x379c55);
for(_0x32c3db in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x32c3db]){
var _0x3b9113=this['_valuesStart'][_0x32c3db]||0x0,_0x19ac3e=this['_valuesEnd'][_0x32c3db];
_0x19ac3e instanceof Array?this['_object'][_0x32c3db]=this['_interpolationFunction'](_0x19ac3e,_0x292571):('string'===typeof _0x19ac3e&&(_0x19ac3e='+'===_0x19ac3e['charAt'](0x0)||'-'===_0x19ac3e['charAt'](0x0)?_0x3b9113+parseFloat(_0x19ac3e):parseFloat(_0x19ac3e)),'number'===typeof _0x19ac3e&&(this['_object'][_0x32c3db]=_0x3b9113+(_0x19ac3e-_0x3b9113)*_0x292571));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x292571);
if(0x1===_0x379c55){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x32c3db in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x32c3db]&&(this['_valuesStartRepeat'][_0x32c3db]=_valuesStartRepeat[_0x32c3db]+parseFloat(_valuesEnd[_0x32c3db])),this['_yoyo']&&(_0x379c55=this['_valuesStartRepeat'][_0x32c3db],this['_valuesStartRepeat'][_0x32c3db]=this['_valuesEnd'][_0x32c3db],this['_valuesEnd'][_0x32c3db]=_0x379c55),this['_valuesStart'][_0x32c3db]=this['_valuesStartRepeat'][_0x32c3db];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x16f4a3+this['_repeatDelayTime']:_0x16f4a3+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x16f4a3=0x0;
for(_0x32c3db=this['_chainedTweens']['length'];
_0x16f4a3<_0x32c3db;
_0x16f4a3++)this['_chainedTweens'][_0x16f4a3]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x4c234e=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x510b33,_0x4f1983){
var _0x3360b6=_0x510b33['length']-0x1,_0x34d5bd=_0x3360b6*_0x4f1983,_0x59edd5=Math['floor'](_0x34d5bd),_0x389f64=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x4f1983?_0x389f64(_0x510b33[0x0],_0x510b33[0x1],_0x34d5bd):0x1<_0x4f1983?_0x389f64(_0x510b33[_0x3360b6],_0x510b33[_0x3360b6-0x1],_0x3360b6-_0x34d5bd):_0x389f64(_0x510b33[_0x59edd5],_0x510b33[_0x59edd5+0x1>_0x3360b6?_0x3360b6:_0x59edd5+0x1],_0x34d5bd-_0x59edd5);

},'Bezier':function(_0x3f21bf,_0x597b0b){
for(var _0x1bc154=0x0,_0x4be98c=_0x3f21bf['length']-0x1,_0xfa638e=Math['pow'],_0x41c716=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x15685f=0x0;
_0x15685f<=_0x4be98c;
_0x15685f++)_0x1bc154+=_0xfa638e(0x1-_0x597b0b,_0x4be98c-_0x15685f)*_0xfa638e(_0x597b0b,_0x15685f)*_0x3f21bf[_0x15685f]*_0x41c716(_0x4be98c,_0x15685f);
return _0x1bc154;

},'CatmullRom':function(_0x1ed854,_0x4fada2){
var _0x15f023=_0x1ed854['length']-0x1,_0x2e1d82=_0x15f023*_0x4fada2,_0x43ec15=Math['floor'](_0x2e1d82),_0x298836=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x1ed854[0x0]===_0x1ed854[_0x15f023]?(0x0>_0x4fada2&&(_0x43ec15=Math['floor'](_0x2e1d82=_0x15f023*(0x1+_0x4fada2))),_0x298836(_0x1ed854[(_0x43ec15-0x1+_0x15f023)%_0x15f023],_0x1ed854[_0x43ec15],_0x1ed854[(_0x43ec15+0x1)%_0x15f023],_0x1ed854[(_0x43ec15+0x2)%_0x15f023],_0x2e1d82-_0x43ec15)):0x0>_0x4fada2?_0x1ed854[0x0]-(_0x298836(_0x1ed854[0x0],_0x1ed854[0x0],_0x1ed854[0x1],_0x1ed854[0x1],-_0x2e1d82)-_0x1ed854[0x0]):0x1<_0x4fada2?_0x1ed854[_0x15f023]-(_0x298836(_0x1ed854[_0x15f023],_0x1ed854[_0x15f023],_0x1ed854[_0x15f023-0x1],_0x1ed854[_0x15f023-0x1],_0x2e1d82-_0x15f023)-_0x1ed854[_0x15f023]):_0x298836(_0x1ed854[_0x43ec15?_0x43ec15-0x1:0x0],_0x1ed854[_0x43ec15],_0x1ed854[_0x15f023<_0x43ec15+0x1?_0x15f023:_0x43ec15+0x1],_0x1ed854[_0x15f023<_0x43ec15+0x2?_0x15f023:_0x43ec15+0x2],_0x2e1d82-_0x43ec15);

},'Utils':{
'Linear':function(_0x515c06,_0x5106a8,_0x32b634){
return(_0x5106a8-_0x515c06)*_0x32b634+_0x515c06;

},'Bernstein':function(_0x5cbe1f,_0x4fc08a){
var _0x32b517=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x32b517(_0x5cbe1f)/_0x32b517(_0x4fc08a)/_0x32b517(_0x5cbe1f-_0x4fc08a);

},'Factorial':function(_0xdc81c5){
var _0x1b1cbc=0x1;
if(_0x4c234e[_0xdc81c5])return _0x4c234e[_0xdc81c5];
for(var _0x21091c=_0xdc81c5;
0x1<_0x21091c;
_0x21091c--)_0x1b1cbc*=_0x21091c;
return _0x4c234e[_0xdc81c5]=_0x1b1cbc;

},'CatmullRom':function(_0x4fac58,_0x22f6a9,_0x5c4647,_0x5d14d5,_0x50df8f){
_0x4fac58=0.5*(_0x5c4647-_0x4fac58),_0x5d14d5=0.5*(_0x5d14d5-_0x22f6a9);
var _0x2310b8=_0x50df8f*_0x50df8f;
return(0x2*_0x22f6a9-0x2*_0x5c4647+_0x4fac58+_0x5d14d5)*_0x50df8f*_0x2310b8+(-0x3*_0x22f6a9+0x3*_0x5c4647-0x2*_0x4fac58-_0x5d14d5)*_0x2310b8+_0x4fac58*_0x50df8f+_0x22f6a9;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x4f056c=getQueryVariable('webview');
if(_0x4f056c)switch(_0x4f056c){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x4f056c=getQueryVariable('debug'))switch(_0x4f056c){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x16388e,_0x184458){
this['game']=_0x16388e,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x184458);

},'loadLevel':function(_0x2f8d81){
for(var _0x208bf5 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x126ce5=ig['domHandler']['getElementById']('#'+_0x208bf5);
ig['domHandler']['hide'](_0x126ce5);

}return this['currentLevel']=_0x2f8d81,this['game']['loadLevel'](this['levels'][_0x2f8d81]),!0x0;

},'loadLevelWithoutEntities':function(_0x22a261){
return this['currentLevel']=_0x22a261,this['game']['loadLevelWithoutEntities'](this['levels'][_0x22a261]),!0x0;

},'append':function(_0x5b299e){
return newLevels=[],'object'===typeof _0x5b299e?(_0x5b299e['constructor']===[]['constructor']?newLevels=_0x5b299e:newLevels[0x0]=_0x5b299e,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x212801){
var _0x3d032d=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x212801&&(_0x3d032d=i);
return 0x0<=_0x3d032d?this['loadLevel'](_0x3d032d):!0x1;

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

},'isSet':function(_0xeef103){
return null!==this['get'](_0xeef103);

},'initUnset':function(_0x41d326,_0x18c3ce){
null===this['get'](_0x41d326)&&this['set'](_0x41d326,_0x18c3ce);

},'get':function(_0x4891f4){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x4891f4));

}catch(_0x1f9e2a){
return window['localStorage']['getItem'](_0x4891f4);

}
},'getInt':function(_0x2c3d11){
return~~this['get'](_0x2c3d11);

},'getFloat':function(_0x1d64bf){
return parseFloat(this['get'](_0x1d64bf));

},'getBool':function(_0x475589){
return!!this['get'](_0x475589);

},'key':function(_0x16c060){
return this['isCapable']()?window['localStorage']['key'](_0x16c060):null;

},'set':function(_0x271ea5,_0x51b5bc){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x271ea5,JSON['stringify'](_0x51b5bc));

}catch(_0x255c3f){
console['log'](_0x255c3f);

}
},'setHighest':function(_0x22a099,_0x359056){
_0x359056>this['getFloat'](_0x22a099)&&this['set'](_0x22a099,_0x359056);

},'remove':function(_0x111ed9){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x111ed9);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.fullscreen')['requires']('impact.entity','plugins.handlers.size-handler','plugins.director')['defines'](function(){
ig['Fullscreen']={
'enableFullscreenButton':!0x0,'_isEnabled':'notChecked','isEnabled':function(){
return'notChecked'==this['_isEnabled']&&(console['log']('Fullscreen\x20plugin\x20v1.1'),this['_isEnabled']=document['fullscreenEnabled']||document['mozFullScreenEnabled']||document['webkitFullscreenEnabled']||document['msFullscreenEnabled']?!0x0:!0x1),this['_isEnabled'];

},'isFullscreen':function(){
return ig['Fullscreen']['isEnabled']()&&(document['fullscreenElement']||document['mozFullScreenElement']||document['webkitFullscreenElement']||document['msFullscreenElement'])?!0x0:!0x1;

},'toggleFullscreen':function(){
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen'](),ig['sizeHandler']['orientationDelayHandler']();

},'requestFullscreen':function(){
var _0x2c71b5=document['documentElement'];
_0x2c71b5['requestFullscreen']?_0x2c71b5['requestFullscreen']():_0x2c71b5['webkitRequestFullscreen']?_0x2c71b5['webkitRequestFullscreen']():_0x2c71b5['mozRequestFullScreen']?_0x2c71b5['mozRequestFullScreen']():_0x2c71b5['msRequestFullscreen']?_0x2c71b5['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0xac3bad){
var _0xd81081=ig['Fullscreen']['divs'],_0x16ac2b;
for(_0x16ac2b in _0xd81081)_0xd81081=ig['domHandler']['getElementById']('#'+_0x16ac2b),ig['domHandler']['hide'](_0xd81081);
return this['parent'](_0xac3bad);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x64bfb2=ig['Fullscreen']['divs'],_0x1c8387;
for(_0x1c8387 in _0x64bfb2){
var _0xb0cd6f=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x1984fd=ig['domHandler']['getElementById']('#'+_0x1c8387),_0xc0fb84=_0x64bfb2[_0x1c8387]['entity_pos_x'],_0x979c8c=_0x64bfb2[_0x1c8387]['entity_pos_y'],_0x171bd7=_0x64bfb2[_0x1c8387]['width'],_0x2f1a19=_0x64bfb2[_0x1c8387]['height'],_0xdabb01=ig['domHandler']['getElementById']('#canvas'),_0x1d68ec=ig['domHandler']['getOffsets'](_0xdabb01);
ig['ua']['mobile']?(_0xdabb01=_0x1d68ec['left'],_0x1d68ec=_0x1d68ec['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0xc0fb84=Math['floor'](_0xdabb01+_0xc0fb84*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x979c8c=Math['floor'](_0x1d68ec+_0x979c8c*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x171bd7=Math['floor'](_0x171bd7*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2f1a19=Math['floor'](_0x2f1a19*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0xc0fb84=Math['floor'](_0xc0fb84*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x979c8c=Math['floor'](_0x979c8c*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x171bd7=Math['floor'](_0x171bd7*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2f1a19=Math['floor'](_0x2f1a19*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0xdabb01=_0x1d68ec['left'],_0x1d68ec=_0x1d68ec['top'],_0xc0fb84=Math['floor'](_0xdabb01+_0xc0fb84*_0xb0cd6f)+'px',_0x979c8c=Math['floor'](_0x1d68ec+_0x979c8c*_0xb0cd6f)+'px',_0x171bd7=Math['floor'](_0x171bd7*_0xb0cd6f)+'px',_0x2f1a19=Math['floor'](_0x2f1a19*_0xb0cd6f)+'px'),ig['domHandler']['css'](_0x1984fd,{
'float':'left','position':'absolute','left':_0xc0fb84,'top':_0x979c8c,'width':_0x171bd7,'height':_0x2f1a19,'z-index':0x3
}),_0x64bfb2[_0x1c8387]['font-size']&&ig['domHandler']['css'](_0x1984fd,{
'font-size':_0x64bfb2[_0x1c8387]['font-size']*_0xb0cd6f+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'isShown':!0x0,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'alpha':0x1,'scale':{
'x':0x1,'y':0x1
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x49cd56,_0x18fc5a,_0xbf1007){
this['parent'](_0x49cd56,_0x18fc5a,_0xbf1007),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'updateButtonScaling':function(_0x513927,_0x3dd567){
this['scaleX0']!=_0x513927&&(this['scaleX0']=_0x513927,this['scaleY0']=_0x3dd567||_0x513927,this['scaleX1']=0.9*this['scaleX0'],this['scaleY1']=0.9*this['scaleY0'],this['scaleX2']=1.04*this['scaleX0'],this['scaleY2']=1.04*this['scaleY0'],this['scaleX3']=1.1*this['scaleX0'],this['scaleY3']=1.1*this['scaleY0'],this['scale']['x']=this['scaleX0'],this['scale']['y']=this['scaleY0'],this['size']['x']=this['enterImage']['width']*this['scaleX0'],this['size']['y']=this['enterImage']['height']*this['scaleY0']);

},'kill':function(){
this['parent']();
var _0x4fe3a5=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x4fe3a5&&ig['domHandler']['hide'](_0x4fe3a5);

},'show':function(){
this['isShown']=!0x0;
var _0x5928ba=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x5928ba&&ig['domHandler']['show'](_0x5928ba);

},'hide':function(){
this['isShown']=!0x1;
var _0x336752=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x336752&&ig['domHandler']['hide'](_0x336752);

},'initSize':function(){
this['size']['x']=this['enterImage']['width'],this['size']['y']=this['enterImage']['height'],this['createClickableLayer'](),this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x52aef5=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x52aef5?(ig['domHandler']['show'](_0x52aef5),ig['domHandler']['attr'](_0x52aef5,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0xc32db3,_0x3c5d33){
this['parent'](),_0xc32db3=this['pos']['x'],_0x3c5d33=this['pos']['y'],this['isReady']&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0xc32db3,this['prevPos']['y']=_0x3c5d33);

},'offsetX':0x0,'offsetY':0x0,'draw':function(){
if(!0x1!=this['isShown']){
var _0xe85634=ig['system']['context'];
_0xe85634['translate'](this['pos']['x']+this['offsetX']+this['size']['x']/0x2,this['pos']['y']+this['offsetY']+this['size']['y']/0x2),_0xe85634['scale'](this['scale']['x'],this['scale']['y']),_0xe85634['globalAlpha']=this['alpha'],ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](-this['exitImage']['width']/0x2,-this['exitImage']['height']/0x2):this['enterImage']['draw'](-this['enterImage']['width']/0x2,-this['enterImage']['height']/0x2),_0xe85634['globalAlpha']=0x1,_0xe85634['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),this['parent']();

}
},'createClickableOutboundLayer':function(){
var _0x1aac2a=this['identifier'],_0x344131=this['invisImagePath'],_0x1349b6=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x1349b6,'id',_0x1aac2a),ig['domHandler']['attr'](_0x1349b6,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x25ca53=ig['domHandler']['create']('a'),_0x376568=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x376568,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x376568,'src',_0x344131),_0x344131=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0xde3d60=ig['domHandler']['getElementById']('#canvas'),_0x51f1e1=ig['domHandler']['getOffsets'](_0xde3d60),_0xde3d60=_0x51f1e1['left'],_0x51f1e1=_0x51f1e1['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0xde3d60=Math['floor'](_0xde3d60+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x51f1e1=Math['floor'](_0x51f1e1+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x1cb797=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x344131=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0xde3d60=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x51f1e1=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1cb797=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x344131=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0xde3d60=ig['domHandler']['getElementById']('#canvas'),_0x51f1e1=ig['domHandler']['getOffsets'](_0xde3d60),_0xde3d60=_0x51f1e1['left'],_0x51f1e1=_0x51f1e1['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0xde3d60=Math['floor'](_0xde3d60+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x51f1e1=Math['floor'](_0x51f1e1+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1cb797=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x344131=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0xde3d60=Math['floor'](_0xde3d60+this['pos']['x']*_0x344131)+'px',_0x51f1e1=Math['floor'](_0x51f1e1+this['pos']['y']*_0x344131)+'px',_0x1cb797=Math['floor'](this['size']['x']*_0x344131)+'px',_0x344131=Math['floor'](this['size']['y']*_0x344131)+'px');
ig['domHandler']['css'](_0x1349b6,{
'float':'left','position':'absolute','left':_0xde3d60,'top':_0x51f1e1,'width':_0x1cb797,'height':_0x344131,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x1349b6,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x25ca53,_0x376568),ig['domHandler']['appendChild'](_0x1349b6,_0x25ca53),ig['domHandler']['appendToBody'](_0x1349b6),ig['Fullscreen']['divs'][_0x1aac2a]={

},ig['Fullscreen']['divs'][_0x1aac2a]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x1aac2a]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x1aac2a]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x1aac2a]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x2b7e79,_0x56567a,_0xecb9da){
switch(_0xecb9da){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x2b7e79,_0x56567a);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x2b7e79,_0x56567a);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x2b7e79,_0x56567a);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x2b7e79,_0x56567a);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x2b7e79,_0x56567a);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x2b7e79,_0x56567a);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x2b7e79,_0x56567a);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x2b7e79,_0x56567a);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x2b7e79,_0x56567a);
default:return this['toAnchorDefault'](_0x2b7e79,_0x56567a);

}
},'toAnchorDefault':function(_0x2bfeaf,_0x5bfec9){
return{
'x':_0x2bfeaf+(this['width']-this['originalWidth'])/0x2,'y':_0x5bfec9+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x3e122c,_0x4cdc9){
return{
'x':_0x3e122c+this['halfWidth'],'y':_0x4cdc9+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x43d53c,_0x344718){
return{
'x':_0x43d53c,'y':_0x344718+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x2c6150,_0x35356c){
return{
'x':_0x2c6150+this['halfWidth'],'y':_0x35356c
};

},'toAnchorRightMiddle':function(_0x2514de,_0x224cbe){
return{
'x':_0x2514de+this['width'],'y':_0x224cbe+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0xd7e957,_0x1700d5){
return{
'x':_0xd7e957+this['halfWidth'],'y':_0x1700d5+this['height']
};

},'toAnchorTopLeft':function(_0x272111,_0x1bc1e9){
return{
'x':_0x272111,'y':_0x1bc1e9
};

},'toAnchorBottomLeft':function(_0x5ba127,_0x3de1c9){
return{
'x':_0x5ba127,'y':_0x3de1c9+this['height']
};

},'toAnchorTopRight':function(_0x362222,_0x3b2c55){
return{
'x':_0x362222+this['width'],'y':_0x3b2c55
};

},'toAnchorBottomRight':function(_0x1b0fd9,_0x4d6d24){
return{
'x':_0x1b0fd9+this['width'],'y':_0x4d6d24+this['height']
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

},'drawScaledImage':function(_0x3dc063,_0xd614a2,_0x64ea33,_0x47b150,_0x207500,_0xec4dde,_0x1a0586){
_0xec4dde||(_0xec4dde=0x0),_0x1a0586||(_0x1a0586=0x0);
var _0x3d8bbd=ig['system']['context'];
_0x3d8bbd['save'](),_0x3d8bbd['translate'](_0xd614a2,_0x64ea33),(0x1!=_0x47b150||0x1!=_0x207500)&&_0x3d8bbd['scale'](_0x47b150,_0x207500),_0x3dc063['draw'](-_0x3dc063['width']*_0xec4dde,-_0x3dc063['height']*_0x1a0586),_0x3d8bbd['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
console['log']('Responsive\x20Plugin\x201.4'),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x3aa6ed=window['innerWidth'],_0x1eee45=window['innerHeight'],_0x17cad4=_0x3aa6ed/_0x1eee45,_0x108463=this['originalResolution']['x']/this['originalResolution']['y'],_0xc8b5e0=0x0,_0x379b83=0x0;
this['windowSize']=new Vector2(_0x3aa6ed,_0x1eee45),_0x17cad4<_0x108463?(_0xc8b5e0=this['originalResolution']['x'],_0x379b83=_0xc8b5e0/_0x17cad4,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x379b83/this['originalResolution']['y']):(_0x379b83=this['originalResolution']['y'],_0xc8b5e0=_0x379b83*_0x17cad4,ig['responsive']['scaleX']=_0xc8b5e0/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x3aa6ed/_0xc8b5e0,_0x1eee45/_0x379b83),this['desktop']['actualResolution']=new Vector2(_0xc8b5e0,_0x379b83),this['mobile']['actualResolution']=new Vector2(_0xc8b5e0,_0x379b83),this['desktop']['actualSize']=new Vector2(_0x3aa6ed,_0x1eee45),this['mobile']['actualSize']=new Vector2(_0x3aa6ed,_0x1eee45),ig['responsive']['width']=_0xc8b5e0,ig['responsive']['height']=_0x379b83,ig['responsive']['halfWidth']=_0xc8b5e0/0x2,ig['responsive']['halfHeight']=_0x379b83/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
var _0x3cacd7,_0xc50475,_0x18d3fe,_0x7a5881;
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x15b5e4=0x0;
_0x15b5e4<this['coreDivsToResize']['length'];
_0x15b5e4++){
var _0x58e459=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x15b5e4]),_0x36fc64=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x4d0d90=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x36fc64&&(_0x36fc64=0x0),0x0>_0x4d0d90&&(_0x4d0d90=0x0),ig['domHandler']['resizeOffset'](_0x58e459,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x36fc64,_0x4d0d90);

}for(var _0x387e8b in this['adsToResize'])_0x15b5e4=ig['domHandler']['getElementById']('#'+_0x387e8b),_0x58e459=ig['domHandler']['getElementById']('#'+_0x387e8b+'-Box'),_0x36fc64=(window['innerWidth']-this['adsToResize'][_0x387e8b]['box-width'])/0x2+'px',_0x4d0d90=(window['innerHeight']-this['adsToResize'][_0x387e8b]['box-height'])/0x2+'px',_0x15b5e4&&ig['domHandler']['css'](_0x15b5e4,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x58e459&&ig['domHandler']['css'](_0x58e459,{
'left':_0x36fc64,'top':_0x4d0d90
});
_0x15b5e4=ig['domHandler']['getElementById']('#canvas'),_0x58e459=ig['domHandler']['getOffsets'](_0x15b5e4),_0x15b5e4=_0x58e459['left'],_0x58e459=_0x58e459['top'],_0x36fc64=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x387e8b in this['dynamicClickableEntityDivs'])_0x4d0d90=ig['domHandler']['getElementById']('#'+_0x387e8b),_0x7a5881=this['dynamicClickableEntityDivs'][_0x387e8b]['entity_pos_x'],_0x18d3fe=this['dynamicClickableEntityDivs'][_0x387e8b]['entity_pos_y'],_0xc50475=this['dynamicClickableEntityDivs'][_0x387e8b]['width'],_0x3cacd7=this['dynamicClickableEntityDivs'][_0x387e8b]['height'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x7a5881=Math['floor'](_0x15b5e4+_0x7a5881*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x18d3fe=Math['floor'](_0x58e459+_0x18d3fe*ig['sizeHandler']['sizeRatio']['y'])+'px',_0xc50475=Math['floor'](_0xc50475*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3cacd7=Math['floor'](_0x3cacd7*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x7a5881=Math['floor'](_0x15b5e4+_0x7a5881*_0x36fc64)+'px',_0x18d3fe=Math['floor'](_0x58e459+_0x18d3fe*_0x36fc64)+'px',_0xc50475=Math['floor'](_0xc50475*_0x36fc64)+'px',_0x3cacd7=Math['floor'](_0x3cacd7*_0x36fc64)+'px'),ig['domHandler']['css'](_0x4d0d90,{
'float':'left','position':'absolute','left':_0x7a5881,'top':_0x18d3fe,'width':_0xc50475,'height':_0x3cacd7,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x387e8b]['font-size']&&ig['domHandler']['css'](_0x4d0d90,{
'font-size':this['dynamicClickableEntityDivs'][_0x387e8b]['font-size']*_0x36fc64+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'isResizing':!0x1,'reorient':function(){
this['isResizing']=!0x0,ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),('undefined'!==typeof BABYLON||window['BABYLON'])&&this['resizeBabylon']();
if(ig['game']){
if(ig['game']['onResizeScreen'])ig['game']['onResizeScreen']();
ig['game']['update'](),ig['game']['draw'](),this['isResizing']=!0x1;

}
},'resizeBabylon':function(){
var _0x406d7b=window['innerWidth'],_0x2ff249=window['innerHeight'],_0x47f3fb=_0x406d7b/_0x2ff249,_0x17ce3c=ig['responsive']['originalWidth'],_0x861cef=ig['responsive']['originalHeight'],_0x27ec4b=_0x17ce3c/_0x861cef,_0x3c1820=Math['max'](_0x17ce3c,_0x861cef);
ig['ua']['mobile']&&(_0x3c1820=0x280),minSize=Math['min'](_0x17ce3c,_0x861cef),_0x47f3fb>_0x27ec4b?(_0x2ff249>_0x861cef&&(_0x2ff249=_0x861cef),_0x406d7b=Math['floor'](window['innerWidth']/window['innerHeight']*_0x2ff249),_0x406d7b>_0x3c1820&&(_0x406d7b=_0x3c1820),_0x2ff249=Math['floor'](window['innerHeight']/window['innerWidth']*_0x406d7b)):(_0x406d7b>_0x17ce3c&&(_0x406d7b=_0x17ce3c),_0x2ff249=Math['floor'](window['innerHeight']/window['innerWidth']*_0x406d7b),_0x2ff249>_0x3c1820&&(_0x2ff249=_0x3c1820),_0x406d7b=Math['floor'](window['innerWidth']/window['innerHeight']*_0x2ff249)),_0x17ce3c=_0x47f3fb=0x1,window['innerWidth']>_0x3c1820&&(_0x47f3fb=window['innerWidth']/_0x3c1820),window['innerHeight']>_0x3c1820&&(_0x17ce3c=window['innerHeight']/_0x3c1820),wgl['system']['engine']['setSize'](_0x406d7b,_0x2ff249),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x47f3fb,_0x17ce3c)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x3c1820&&(ig['gameScene']['zoomFactor']=_0x3c1820/minSize),ig['wglW']=_0x406d7b,ig['wglH']=_0x2ff249,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x4e2128,_0x51a7c9,_0xa74558){
this['parent'](_0x4e2128,_0x51a7c9,_0xa74558),!this['anchorType']&&!_0xa74558['anchorType']&&(this['anchorType']='none'),this['anchoredPositionX']=_0x4e2128,this['anchoredPositionY']=_0x51a7c9;

},'setAnchoredPosition':function(_0xa955f5,_0x236c3c,_0x56e217){
_0x56e217||(_0x56e217='default'),this['anchorType']=_0x56e217,this['anchoredPositionX']=_0xa955f5,this['anchoredPositionY']=_0x236c3c;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x3e05f0=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x3e05f0['x'],this['pos']['y']=_0x3e05f0['y'];

}
}
});

}),ig['baked']=!0x0,ig['module']('game.image-handler')['defines'](function(){
ig['ImageHandler']=ig['Class']['extend']({
'image':null,'scalePoints':null,'zIndex':0x1,'scale':0x1,'fillScale':0x1,'rotate':0x0,'scaleType':'fillScale','init':function(_0x3f33f5){
Object['entries'](_0x3f33f5)['forEach'](function(_0x5e4736){
this[_0x5e4736[0x0]]=_0x5e4736[0x1];

}['bind'](this)),this['ctx']=ig['system']['context'],this['respondScale']=ig['responsive'][this['scaleType']],this['size']={
'x':this['image']['width']*this['respondScale'],'y':this['image']['height']*this['respondScale']
};

},'draw':function(_0x4b3c8b,_0x53c0c6,_0x40c55c){
if(null!=this['image']){
void 0x0==_0x53c0c6&&(_0x53c0c6={
'x':0x0,'y':0x0
}),void 0x0==_0x40c55c&&(_0x40c55c={
'x':0x0,'y':0x0
}),this['windowSize']={
'x':window['innerWidth'],'y':window['innerHeight']
};
if(this['scalePoints']&&(this['windowSize']['x']<this['windowSize']['y']&&this['windowSize']['x']>=this['scalePoints']['x']||this['windowSize']['x']>this['windowSize']['y']&&this['windowSize']['y']>=this['scalePoints']['y']))this['respondScale']=ig['responsive'][this['scaleType']];
this['size']={
'x':this['image']['width']*this['respondScale'],'y':this['image']['height']*this['respondScale']
},this['ctx']['save'](),this['ctx']['translate'](_0x53c0c6['x'],_0x53c0c6['y']),this['ctx']['scale'](this['respondScale'],this['respondScale']),this['ctx']['translate'](_0x40c55c['x'],_0x40c55c['y']),this['ctx']['scale'](this['scale'],this['scale']),this['ctx']['rotate'](this['rotate']*(Math['PI']/0xb4)),this['image']['draw'](_0x4b3c8b['x'],_0x4b3c8b['y']),this['ctx']['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.canvas-elements')['requires']('impact.entity')['defines'](function(){
ig['CanvasElements']={

},ig['CanvasElements']['utils']={

},ig['CanvasElements']['isDebugging']=!0x1,ig['CanvasElements']['utils']['setShadowStyles']=function(_0x4b6c4c,_0x3c0116){
if(_0x4b6c4c['shadowColor'])for(var _0x297d30=['shadowColor','shadowOffsetX','shadowOffsetX','shadowBlur'],_0xaefdb3=0x0;
_0xaefdb3<_0x297d30['length'];
_0xaefdb3++){
var _0x7e94d8=_0x297d30[_0xaefdb3];
_0x4b6c4c[_0x7e94d8]&&(_0x3c0116[_0x7e94d8]=_0x4b6c4c[_0x7e94d8]);

}
},ig['CanvasElements']['utils']['setFillAndStrokeStyles']=function(_0x1452b3,_0x1cccd0){
_0x1cccd0['globalAlpha']=void 0x0==_0x1452b3['globalAlpha']?0x1:_0x1452b3['globalAlpha'],_0x1452b3['fillStyle']&&(_0x1cccd0['fillStyle']=_0x1452b3['fillStyle']);
if(_0x1452b3['strokeStyle']){
_0x1452b3['setLineDash']&&_0x1cccd0['setLineDash'](_0x1452b3['setLineDash']);
for(var _0x3aeb0b='strokeStyle\x20lineCap\x20lineDashOffset\x20lineJoin\x20lineWidth\x20meterLimit'['split']('\x20'),_0xf06325=0x0;
_0xf06325<_0x3aeb0b['length'];
_0xf06325++){
var _0x2cf668=_0x3aeb0b[_0xf06325];
_0x1452b3[_0x2cf668]&&(_0x1cccd0[_0x2cf668]=_0x1452b3[_0x2cf668]);

}
}
},ig['CanvasElements']['utils']['setTextStyles']=function(_0x1342f5,_0x1bee44){
var _0xe8248d=_0x1342f5['text']||'TEXT',_0x1e0f4d=void 0x0==_0x1342f5['wordSpacing']?'0px':_0x1342f5['wordSpacing']+'px',_0x3a6b5d=void 0x0==_0x1342f5['letterSpacing']?'0px':_0x1342f5['letterSpacing']+'px',_0x4deb49=_0x1342f5['textAlign']||'left';
_0x1bee44['font']=(_0x1342f5['fontWeight']||'normal')+'\x20'+(_0x1342f5['fontSize']+'px'||'25px')+'\x20'+(_0x1342f5['fontFamily']||'sans-serif'),_0x1bee44['wordSpacing']=_0x1e0f4d,_0x1bee44['letterSpacing']=_0x3a6b5d,_0x1bee44['textAlign']=_0x4deb49,_0x1e0f4d=['fontKerning','fontStretch','fontVariantCaps','textBaseline','textRendering'];
for(_0x3a6b5d=0x0;
_0x3a6b5d<_0x1e0f4d['length'];
_0x3a6b5d++)_0x4deb49=_0x1e0f4d[_0x3a6b5d],_0x1342f5[_0x4deb49]&&(_0x1bee44[_0x4deb49]=_0x1342f5[_0x4deb49]);
return _0x1bee44['textBaseline']='top',_0x1bee44['measureText'](_0xe8248d);

},ig['CanvasElements']['utils']['getWrapTextProperties']=function(_0x5ddb7c,_0x2275cb){
var _0xc36de1=_0x5ddb7c['text']||'Lorem\x20ipsum\x20dolor\x20sit\x20amet,\x20consectetuer\x20adipiscing\x20elit.\x20Aenean\x20commodo\x20ligula\x20eget\x20dolor.';
ig['CanvasElements']['utils']['setTextStyles'](_0x5ddb7c,_0x2275cb);
for(var _0x4d3672=_0x5ddb7c['wrapWidth']||0x1f4,_0x37bec5=_0x5ddb7c['lineHeight']||_0x5ddb7c['fontSize'],_0x49f0a3=(void 0x0==_0x5ddb7c['isWrapLetter']?0x0:_0x5ddb7c['isWrapLetter'])?'':'\x20',_0xc36de1=_0xc36de1['split'](_0x49f0a3),_0x2fe17c=[],_0x82d31a=0x0,_0x2ca0de=0x1;
0x0<_0xc36de1['length']&&_0x2ca0de<=_0xc36de1['length'];
){
for(var _0x32a3e9=_0xc36de1['slice'](0x0,_0x2ca0de)['join'](_0x49f0a3),_0x2205f2={

},_0xa62f3c=0x0;
_0xa62f3c<Object['keys'](_0x5ddb7c)['length'];
_0xa62f3c++){
var _0x4ca5b2=Object['keys'](_0x5ddb7c)[_0xa62f3c];
_0x2205f2[_0x4ca5b2]=_0x5ddb7c[_0x4ca5b2];

}_0x2205f2['text']=_0x32a3e9,ig['CanvasElements']['utils']['setTextStyles'](_0x2205f2,_0x2275cb)['width']>_0x4d3672?(0x1==_0x2ca0de&&(_0x2ca0de=0x2),_0x32a3e9=_0xc36de1['slice'](0x0,_0x2ca0de-0x1)['join'](_0x49f0a3),_0x2fe17c['push'](_0x32a3e9),_0x82d31a++,_0xc36de1=_0xc36de1['splice'](_0x2ca0de-0x1),_0x2ca0de=0x1):_0x2ca0de++;

}return 0x0<_0x2ca0de&&(_0x82d31a++,_0x32a3e9=_0xc36de1['join'](_0x49f0a3),_0x2fe17c['push'](_0x32a3e9)),{
'widthPerLine':[],'highestWidth':_0x4d3672,'textLines':_0x2fe17c,'fontHeight':_0x37bec5,'textLinesHeight':_0x37bec5*_0x82d31a,'size':{
'x':_0x4d3672,'y':_0x37bec5*_0x82d31a
}
};

},ig['CanvasElements']['utils']['getTextProperties']=function(_0x23a01d,_0x56d2df){
for(var _0x116fdb=_0x23a01d['text']['split']('<br>'),_0x3b4379={

},_0x35f7ec=0x0;
_0x35f7ec<Object['keys'](_0x23a01d)['length'];
_0x35f7ec++){
var _0x1c8ee8=Object['keys'](_0x23a01d)[_0x35f7ec];
_0x3b4379[_0x1c8ee8]=_0x23a01d[_0x1c8ee8];

}_0x3b4379['text']=_0x116fdb[0x0];
for(var _0x3b4379=ig['CanvasElements']['utils']['setTextStyles'](_0x3b4379,_0x56d2df),_0x35f7ec=_0x23a01d['lineHeight']||_0x23a01d['fontSize'],_0x2f84f5={
'widthPerLine':[],'highestWidth':0x0,'textLines':_0x116fdb,'fontHeight':_0x35f7ec,'textLinesHeight':_0x35f7ec*_0x116fdb['length']
},_0x35f7ec=0x0;
_0x35f7ec<_0x116fdb['length'];
_0x35f7ec++){
for(var _0x3b4379={

},_0x107a7a=0x0;
_0x107a7a<Object['keys'](_0x23a01d)['length'];
_0x107a7a++)_0x1c8ee8=Object['keys'](_0x23a01d)[_0x107a7a],_0x3b4379[_0x1c8ee8]=_0x23a01d[_0x1c8ee8];
_0x3b4379['text']=_0x116fdb[_0x35f7ec],_0x3b4379=ig['CanvasElements']['utils']['setTextStyles'](_0x3b4379,_0x56d2df),_0x2f84f5['widthPerLine']['push'](_0x3b4379['width']);

}return _0x2f84f5['widthPerLine']['sort'](function(_0x176ec0,_0x56410a){
return _0x56410a-_0x176ec0;

}),_0x2f84f5['highestWidth']=_0x2f84f5['widthPerLine'][0x0],_0x2f84f5['size']={
'x':_0x2f84f5['highestWidth'],'y':_0x2f84f5['textLinesHeight']
},_0x2f84f5;

},ig['CanvasElements']['utils']['colorOverlay']=function(_0x52326f,_0x51cdc7){
if(_0x52326f['colorOverlay']){
var _0x43ca03=_0x52326f['position']||{
'x':0x0,'y':0x0
},_0xab84d7=_0x52326f['dWidth']||_0x52326f['image']['width'],_0x343404=_0x52326f['dHeight']||_0x52326f['image']['height'];
_0x51cdc7['fillStyle']=_0x52326f['colorOverlay'],_0x51cdc7['fillRect'](_0x43ca03['x'],_0x43ca03['y'],_0xab84d7,_0x343404),_0x51cdc7['globalCompositeOperation']='destination-atop';

}
},ig['CanvasElements']['utils']['setTransform']=function(_0x224571,_0x93d2b0){
var _0x2e4d56=void 0x0==_0x224571['rotate']?0x0:_0x224571['rotate'],_0x2972da=void 0x0==_0x224571['scale']?0x1:_0x224571['scale'],_0x5ac838=_0x224571['position']||{
'x':0x0,'y':0x0
},_0x441056=_0x224571['scaleX'],_0x161d1a=_0x224571['scaleY'],_0x2c9f4f=_0x224571['skewX'],_0x596cad=_0x224571['skewY'],_0x18da18=_0x224571['flipX']||0x1,_0x40cd36=_0x224571['flipY']||0x1;
_0x441056||_0x161d1a||_0x2c9f4f||_0x596cad?_0x93d2b0['transform']((_0x441056||0x1)*_0x18da18,(_0x596cad||0x0)*(Math['PI']/0xb4),(_0x2c9f4f||0x0)*(Math['PI']/0xb4),(_0x161d1a||0x1)*_0x40cd36,_0x5ac838['x'],_0x5ac838['x']):(_0x93d2b0['translate'](_0x5ac838['x'],_0x5ac838['y']),_0x93d2b0['scale'](_0x2972da,_0x2972da)),_0x93d2b0['rotate'](_0x2e4d56*(Math['PI']/0xb4));

},ig['CanvasElements']['utils']['getBoundingBox']=function(_0xe447f6){
if(0x0==_0xe447f6['length'])throw Error('Points\x20array\x20cannot\x20be\x20empty.');
for(var _0x2387d6=Infinity,_0x3b8310=Infinity,_0x4d273d=-Infinity,_0x134dae=-Infinity,_0x3f7ebc=0x0;
_0x3f7ebc<_0xe447f6['length'];
_0x3f7ebc++){
var _0x8b520c=_0xe447f6[_0x3f7ebc]['x'],_0x4acd57=_0xe447f6[_0x3f7ebc]['y'];
_0x8b520c<_0x2387d6&&(_0x2387d6=_0x8b520c),_0x4acd57<_0x3b8310&&(_0x3b8310=_0x4acd57),_0x8b520c>_0x4d273d&&(_0x4d273d=_0x8b520c),_0x4acd57>_0x134dae&&(_0x134dae=_0x4acd57);

}return _0xe447f6={
'x':_0x4d273d-_0x2387d6,'y':_0x134dae-_0x3b8310
},{
'size':_0xe447f6,'minPos':{
'x':_0x2387d6,'y':_0x3b8310
},'maxPos':{
'x':_0x4d273d,'y':_0x134dae
},'pivotPoint':{
'topLeft':{
'x':0x0,'y':0x0
},'topRight':{
'x':_0xe447f6['x'],'y':0x0
},'botLeft':{
'x':0x0,'y':_0xe447f6['y']
},'botRight':{
'x':_0xe447f6['x'],'y':_0xe447f6['y']
},'center':{
'x':_0xe447f6['x']/0x2,'y':_0xe447f6['y']/0x2
},'leftCenter':{
'x':0x0,'y':_0xe447f6['y']/0x2
},'rightCenter':{
'x':_0xe447f6['x'],'y':_0xe447f6['y']/0x2
},'topCenter':{
'x':_0xe447f6['x']/0x2,'y':0x0
},'botCenter':{
'x':_0xe447f6['x']/0x2,'y':_0xe447f6['y']
}
}
};

},ig['CanvasElements']['utils']['editMode']=ig['Class']['extend']({
'points':[{
'x':0x0,'y':0x0
},{
'x':0x64,'y':0x64
},{
'x':0x0,'y':0xc8
}],'circleSize':0x1e,'circleRadius':0xf,'pointIndex':null,'init':function(_0x4a4b7b){
_0x4a4b7b&&Object['entries'](_0x4a4b7b)['forEach'](function(_0x5ec62e){
this[_0x5ec62e[0x0]]=_0x5ec62e[0x1];

}['bind'](this)),this['circleRadius']=this['circleSize']/0x2,this['ctx']=ig['system']['context'],this['pointer']=void 0x0==ig['game']['getEntitiesByType']('EntityPointer')[0x0]?ig['game']['spawnEntity'](EntityPointer,0x0,0x0):ig['game']['getEntitiesByType']('EntityPointer')[0x0],this['offCanvas']=new ig['CanvasElements']['utils']['offscreenCanvas'](this['circleSize'],this['circleSize']),this['offCanvas2']=new ig['CanvasElements']['utils']['offscreenCanvas'](this['circleSize'],this['circleSize']),this['drawCircleOnce'](),this['circleImage']=this['offCanvas']['getImageBitmap'](),this['circleImage2']=this['offCanvas2']['getImageBitmap']();

},'getDistanceBy':function(_0x360ef9,_0x3d1953){
return Math['sqrt'](Math['pow'](_0x360ef9['x']-_0x3d1953['x'],0x2)+Math['pow'](_0x360ef9['y']-_0x3d1953['y'],0x2));

},'getPointIndex':function(_0x1284bd){
this['getDistanceBy'](this['pointer']['pos'],this['points'][_0x1284bd])<this['circleRadius']&&null==this['pointIndex']&&this['pointer']['isPressed']&&(this['pointIndex']=_0x1284bd),this['pointIndex']==_0x1284bd&&!0x0==this['pointer']['isPressed']&&(this['points'][_0x1284bd]=this['pointer']['pos']),this['pointIndex']==_0x1284bd&&!0x1==this['pointer']['isPressed']&&(this['pointIndex']=null,console['log'](JSON['stringify'](this['points'])));

},'draw':function(){
this['ctx']['save'](),this['ctx']['translate'](-this['circleRadius'],-this['circleRadius']);
for(var _0x406bfb=0x0;
_0x406bfb<this['points']['length'];
_0x406bfb++)this['getPointIndex'](_0x406bfb),ig['CanvasElements']['drawImage']({
'image':_0x406bfb==this['pointIndex']?this['circleImage']:this['circleImage2'],'position':this['points'][_0x406bfb]
});
this['ctx']['restore']();

},'drawCircleOnce':function(){
ig['CanvasElements']['drawArc']({
'position':{
'x':this['circleRadius'],'y':this['circleRadius']
},'radius':this['circleRadius'],'globalAlpha':0x1,'fillStyle':'yellow','endAngle':0x168
},this['offCanvas']['context']),ig['CanvasElements']['drawArc']({
'position':{
'x':this['circleRadius'],'y':this['circleRadius']
},'radius':this['circleRadius'],'globalAlpha':0.5,'fillStyle':'yellow','endAngle':0x168
},this['offCanvas2']['context']);

}
}),ig['CanvasElements']['utils']['offscreenCanvas']=ig['Class']['extend']({
'isImageBitmap':!0x0,'isDestroyed':!0x1,'init':function(_0xd1aa1c,_0x4bfc41){
this['size']={
'x':_0xd1aa1c||ig['system']['width'],'y':_0x4bfc41||ig['system']['height']
},void 0x0==window['OffscreenCanvas']?(this['canvas']=document['createElement']('canvas'),this['canvas']['width']=this['size']['x'],this['canvas']['height']=this['size']['y']):this['canvas']=new OffscreenCanvas(this['size']['x'],this['size']['y']),this['context']=this['canvas']['getContext']('2d');

},'resize':function(_0x4767f0,_0x390f6d){
this['size']={
'x':_0x4767f0||ig['system']['width'],'y':_0x390f6d||ig['system']['height']
},this['canvas']['width']=this['size']['x'],this['canvas']['height']=this['size']['y'];

},'clearDraw':function(){
this['context']['clearRect'](0x0,0x0,this['size']['x'],this['size']['y']);

},'getImageBitmap':function(){
return this['imageBitmap']&&void 0x0!=this['imageBitmap']['close']&&(this['imageBitmap']['close'](),this['imageBitmap']=null),void 0x0!=this['canvas']['transferToImageBitmap']?(this['imageBitmap']=this['canvas']['transferToImageBitmap'](),this['isImageBitmap']=!0x0):(this['imageBitmap']=this['canvas'],this['isImageBitmap']=!0x1),this['imageBitmap'];

},'destroy':function(){
'object'===typeof this['canvas']&&null!==this['canvas']&&!0x1==this['isDestroyed']&&(this['imageBitmap']&&void 0x0!=this['imageBitmap']['close']&&(this['imageBitmap']['close'](),this['imageBitmap']=null),this['canvas']['width']=0x0,this['canvas']['height']=0x0,this['canvas']=null,delete this['canvas'],this['isDestroyed']=!0x0);

}
}),ig['CanvasElements']['drawBox']=function(_0x36e7ac,_0x36fcb2){
_0x36fcb2=void 0x0==_0x36fcb2?ig['system']['context']:_0x36fcb2;
var _0x59cb80={
'position':_0x36e7ac['position']||{
'x':0x0,'y':0x0
},'size':_0x36e7ac['size']||{
'x':0x64,'y':0x64
},'radii':_0x36e7ac['radii'],'initDraw':_0x36e7ac['initDraw'],'postDraw':_0x36e7ac['postDraw'],'borderRadius':void 0x0==_0x36e7ac['borderRadius']?0x0:_0x36e7ac['borderRadius'],'isDrawPath':void 0x0==_0x36e7ac['isDrawPath']?!0x0:_0x36e7ac['isDrawPath'],'lineWidth':void 0x0==_0x36e7ac['lineWidth']?0x0:_0x36e7ac['lineWidth']
},_0x3f2062=function(_0x4fd7f1,_0x2f7309){
void 0x0!=_0x36fcb2['roundRect']&&0x1<=_0x59cb80['borderRadius']?_0x36fcb2['roundRect'](_0x59cb80['position']['x']+_0x4fd7f1,_0x59cb80['position']['y']+_0x4fd7f1,_0x59cb80['size']['x']+_0x2f7309,_0x59cb80['size']['y']+_0x2f7309,_0x59cb80['radii']||_0x59cb80['borderRadius']):_0x36fcb2['rect'](_0x59cb80['position']['x']+_0x4fd7f1,_0x59cb80['position']['y']+_0x4fd7f1,_0x59cb80['size']['x']+_0x2f7309,_0x59cb80['size']['y']+_0x2f7309);

};
_0x36fcb2['save'](),ig['CanvasElements']['utils']['setFillAndStrokeStyles'](_0x36e7ac,_0x36fcb2),_0x59cb80['initDraw']&&_0x59cb80['initDraw'](_0x36fcb2),!0x0==_0x59cb80['isDrawPath']?(_0x36e7ac['fillStyle']&&(_0x36fcb2['beginPath'](),_0x3f2062(_0x59cb80['lineWidth']/0x2,-_0x59cb80['lineWidth']),_0x36fcb2['fill'](),_0x36fcb2['closePath']()),_0x36e7ac['strokeStyle']&&(_0x36fcb2['beginPath'](),_0x3f2062(_0x59cb80['lineWidth']/0x2,-_0x59cb80['lineWidth']),_0x36fcb2['stroke'](),_0x36fcb2['closePath']())):(_0x36e7ac['fillStyle']&&_0x36fcb2['fillRect'](_0x59cb80['position']['x'],_0x59cb80['position']['y'],_0x59cb80['size']['x'],_0x59cb80['size']['y']),_0x36e7ac['strokeStyle']&&(_0x3f2062=_0x36e7ac['lineWidth']/0x2,_0x36fcb2['strokeRect'](_0x59cb80['position']['x']+_0x3f2062,_0x59cb80['position']['y']+_0x3f2062,_0x59cb80['size']['x']-_0x3f2062,_0x59cb80['size']['y']-_0x3f2062))),_0x59cb80['postDraw']&&_0x59cb80['postDraw'](_0x36fcb2),_0x36fcb2['restore']();

},ig['CanvasElements']['drawText']=function(_0x4cc059,_0x49602b){
_0x49602b=void 0x0==_0x49602b?ig['system']['context']:_0x49602b;
var _0x547ddd={
'initDraw':_0x4cc059['initDraw'],'postDraw':_0x4cc059['postDraw'],'position':_0x4cc059['position']||{
'x':0x0,'y':0x0
},'wrapWidth':_0x4cc059['wrapWidth']||0x1f4,'textAlign':_0x4cc059['textAlign']||'left','isWrapText':void 0x0==_0x4cc059['isWrapText']?!0x1:_0x4cc059['isWrapText'],'isWrapLetter':void 0x0==_0x4cc059['isWrapLetter']?!0x1:_0x4cc059['isWrapLetter'],'fontSize':void 0x0==_0x4cc059['fontSize']?0x19:_0x4cc059['fontSize'],'shadowColor':_0x4cc059['shadowColor']||null,'shadowPosition':_0x4cc059['shadowPosition']||{
'x':0x5,'y':0x5
},'shadowAlpha':void 0x0==_0x4cc059['shadowAlpha']?0.75:_0x4cc059['shadowAlpha']
},_0x2c3583=ig['CanvasElements']['utils'][_0x547ddd['isWrapText']||_0x547ddd['isWrapLetter']?'getWrapTextProperties':'getTextProperties'](_0x4cc059,_0x49602b),_0x195c47=function(_0x35588d,_0x518c17,_0x371149){
ig['CanvasElements']['utils']['setFillAndStrokeStyles'](_0x518c17,_0x35588d);
for(var _0x18a551=0x0;
_0x18a551<_0x2c3583['textLines']['length'];
_0x18a551++){
var _0x7ff2b4=_0x2c3583['textLines'][_0x18a551],_0x203876=_0x547ddd['position']['x']+_0x35688b+_0x371149['x'],_0x1b75a9=_0x547ddd['position']['y']+_0x2c3583['fontHeight']*_0x18a551+_0x371149['y'];
_0x518c17['fillStyle']&&_0x35588d['fillText'](_0x7ff2b4,_0x203876,_0x1b75a9),_0x518c17['strokeStyle']&&_0x35588d['strokeText'](_0x7ff2b4,_0x203876,_0x1b75a9);

}
};
_0x49602b['save'](),_0x547ddd['initDraw']&&_0x547ddd['initDraw'](_0x49602b,_0x2c3583);
var _0x35688b=0x0;
switch(_0x547ddd['textAlign']){
case'center':_0x35688b=_0x2c3583['highestWidth']/0x2;
break;
case'right':_0x35688b=_0x2c3583['highestWidth'];

}if(_0x547ddd['shadowColor']){
var _0xd1a1eb=JSON['parse'](JSON['stringify'](_0x4cc059));
_0xd1a1eb['fillStyle']&&(_0xd1a1eb['fillStyle']=_0x547ddd['shadowColor']),_0xd1a1eb['strokeStyle']&&(_0xd1a1eb['strokeStyle']=_0x547ddd['shadowColor']),_0xd1a1eb['globalAlpha']=_0x547ddd['shadowAlpha'],_0x195c47(_0x49602b,_0xd1a1eb,_0x547ddd['shadowPosition']);

}return _0x195c47(_0x49602b,_0x4cc059,{
'x':0x0,'y':0x0
}),_0x547ddd['postDraw']&&_0x547ddd['postDraw'](_0x49602b,_0x2c3583),_0x49602b['restore'](),!0x0==ig['CanvasElements']['isDebugging']&&ig['CanvasElements']['drawBox']({
'size':_0x2c3583['size'],'position':_0x547ddd['position'],'strokeStyle':'cyan','lineWidth':0xa,'globalAlpha':0.5
}),_0x2c3583;

},ig['CanvasElements']['drawImage']=function(_0x3e24ca,_0x1a2104){
_0x1a2104=void 0x0==_0x1a2104?ig['system']['context']:_0x1a2104;
var _0x450ce3={
'image':_0x3e24ca['image']||null,'position':_0x3e24ca['position']||{
'x':0x0,'y':0x0
},'globalAlpha':_0x3e24ca['globalAlpha']||0x1,'initDraw':_0x3e24ca['initDraw'],'postDraw':_0x3e24ca['postDraw'],'sx':void 0x0==_0x3e24ca['sx']?0x0:_0x3e24ca['sx'],'sy':void 0x0==_0x3e24ca['sy']?0x0:_0x3e24ca['sy'],'dx':void 0x0==_0x3e24ca['dx']?null:_0x3e24ca['dx'],'dy':void 0x0==_0x3e24ca['dy']?null:_0x3e24ca['dy'],'sWidth':_0x3e24ca['sWidth']||_0x3e24ca['image']['width'],'sHeight':_0x3e24ca['sHeight']||_0x3e24ca['image']['height'],'dWidth':_0x3e24ca['dWidth']||_0x3e24ca['image']['width'],'dHeight':_0x3e24ca['dHeight']||_0x3e24ca['image']['height']
};
_0x1a2104['save'](),_0x1a2104['globalAlpha']=_0x450ce3['globalAlpha'],ig['CanvasElements']['utils']['colorOverlay'](_0x3e24ca,_0x1a2104),_0x450ce3['initDraw']&&_0x450ce3['initDraw'](_0x1a2104),_0x1a2104['drawImage'](_0x450ce3['image']['data']||_0x450ce3['image'],_0x450ce3['sx'],_0x450ce3['sy'],_0x450ce3['sWidth'],_0x450ce3['sHeight'],_0x450ce3['dx']||_0x450ce3['position']['x'],_0x450ce3['dy']||_0x450ce3['position']['y'],_0x450ce3['dWidth'],_0x450ce3['dHeight']),_0x450ce3['postDraw']&&_0x450ce3['postDraw'](_0x1a2104),_0x1a2104['restore']();

},ig['CanvasElements']['drawArc']=function(_0x5c58ce,_0xe35863){
_0xe35863=void 0x0==_0xe35863?ig['system']['context']:_0xe35863;
var _0x5e782f=_0x5c58ce['position']||{
'x':0x0,'y':0x0
},_0x5e782f={
'x':_0x5e782f['x'],'y':_0x5e782f['y'],'radius':_0x5c58ce['radius']||0x64,'startAngle':_0x5c58ce['startAngle']||0x0,'endAngle':_0x5c58ce['endAngle']||0xb4,'initDraw':_0x5c58ce['initDraw'],'postDraw':_0x5c58ce['postDraw'],'isClosePath':void 0x0==_0x5c58ce['isClosePath']?!0x0:_0x5c58ce['isClosePath'],'antiClockwise':void 0x0==_0x5c58ce['antiClockwise']?!0x1:_0x5c58ce['antiClockwise']
};
_0xe35863['save'](),_0x5e782f['initDraw']&&_0x5e782f['initDraw'](_0xe35863),_0xe35863['beginPath'](),ig['CanvasElements']['utils']['setFillAndStrokeStyles'](_0x5c58ce,_0xe35863),_0xe35863['arc'](_0x5e782f['x'],_0x5e782f['y'],_0x5e782f['radius'],_0x5e782f['startAngle']*(Math['PI']/0xb4),_0x5e782f['endAngle']*(Math['PI']/0xb4),_0x5e782f['antiClockwise']),_0x5e782f['isClosePath']&&_0xe35863['closePath'](),_0x5c58ce['fillStyle']&&_0xe35863['fill'](),_0x5c58ce['strokeStyle']&&_0xe35863['stroke'](),_0x5e782f['postDraw']&&_0x5e782f['postDraw'](_0xe35863),_0xe35863['restore']();

},ig['CanvasElements']['drawPolygon']=function(_0x3a60c6,_0x144e70){
_0x144e70=void 0x0==_0x144e70?ig['system']['context']:_0x144e70;
var _0x3da640={
'initDraw':_0x3a60c6['initDraw'],'postDraw':_0x3a60c6['postDraw'],'pivot':_0x3a60c6['pivot']||'topLeft','position':_0x3a60c6['position'],'points':_0x3a60c6['points']||[{
'x':0x0,'y':0x0
},{
'x':0x64,'y':0x64
},{
'x':0x0,'y':0xc8
}],'isClosePath':void 0x0==_0x3a60c6['isClosePath']?!0x0:_0x3a60c6['isClosePath']
},_0x143526=ig['CanvasElements']['utils']['getBoundingBox'](_0x3da640['points']);
_0x144e70['save'](),_0x3da640['initDraw']&&_0x3da640['initDraw'](_0x144e70,_0x143526),_0x144e70['beginPath'](),ig['CanvasElements']['utils']['setFillAndStrokeStyles'](_0x3a60c6,_0x144e70),_0x144e70['translate'](_0x143526['pivotPoint'][_0x3da640['pivot']]['x'],_0x143526['pivotPoint'][_0x3da640['pivot']]['y']);
for(var _0x3a1f31=0x0;
_0x3a1f31<_0x3da640['points']['length'];
_0x3a1f31++){
var _0x2c9ec6=_0x3da640['points'][_0x3a1f31];
0x0==_0x3a1f31?_0x144e70['moveTo'](_0x2c9ec6['x']-_0x143526['pivotPoint'][_0x3da640['pivot']]['x'],_0x2c9ec6['y']-_0x143526['pivotPoint'][_0x3da640['pivot']]['y']):_0x144e70['lineTo'](_0x2c9ec6['x']-_0x143526['pivotPoint'][_0x3da640['pivot']]['x'],_0x2c9ec6['y']-_0x143526['pivotPoint'][_0x3da640['pivot']]['y']);

}return _0x3da640['isClosePath']&&_0x144e70['closePath'](),_0x3a60c6['fillStyle']&&_0x144e70['fill'](),_0x3a60c6['strokeStyle']&&_0x144e70['stroke'](),_0x3da640['postDraw']&&_0x3da640['postDraw'](_0x144e70,_0x143526),_0x144e70['restore'](),!0x0==ig['CanvasElements']['isDebugging']&&ig['CanvasElements']['drawBox']({
'size':_0x143526['size'],'position':_0x3da640['position']||{
'x':_0x143526['minPos']['x'],'y':_0x143526['minPos']['y']
},'strokeStyle':'cyan','lineWidth':0xa,'globalAlpha':0.5
}),_0x143526;

},EntityCanvasElement=ig['Entity']['extend']({
'name':'EntityCanvasElement','type':ig['Entity']['TYPE']['NONE'],'zIndex':0x64,'padding':0x14,'offCanvas':null,'imageBitmap':null,'backgroundObject':null,'isDestroyed':!0x1,'ignorePause':!0x0,'isVisible':!0x0,'isCloseAllBitmaps':!0x1,'pointerEvent':!0x1,'elements':[],'elementsData':{

},'size':{
'x':0x0,'y':0x0
},'position':{
'x':0x0,'y':0x0
},'pivotPoint':{
'x':0x0,'y':0x0
},'elementBiggestSize':{
'x':0x0,'y':0x0
},'alpha':0x1,'scale':0x1,'rotate':0x0,'pivot':'center','onClicked':null,'onClicking':null,'onReleased':null,'onLeave':null,'onOver':null,'onReleasedOutside':null,'registeredPointerEvents':'onClicked\x20onClicking\x20onReleased\x20onLeave\x20onOver\x20onReleasedOutside'['split']('\x20'),'init':function(_0x382741,_0x352b57,_0x23e0e7){
this['parent'](_0x382741,_0x352b57,_0x23e0e7),_0x23e0e7&&Object['entries'](_0x23e0e7)['forEach'](function(_0x3c0571){
this[_0x3c0571[0x0]]=_0x3c0571[0x1],this['registeredPointerEvents']['some'](function(_0x336c7f){
return _0x336c7f==_0x3c0571[0x0];

})&&(this['_pointerEvent']=!0x0,this['setPointerEvent'](!0x0));

}['bind'](this));
if(this['onInit'])this['onInit'](this);
this['pointer']=void 0x0==ig['game']['getEntitiesByType']('EntityPointer')[0x0]?ig['game']['spawnEntity'](EntityPointer,0x0,0x0):ig['game']['getEntitiesByType']('EntityPointer')[0x0],this['prevSize']={
'x':this['size']['x'],'y':this['size']['y']
},this['pos']={
'x':_0x382741,'y':_0x352b57
},this['ctx']=ig['system']['context'],this['drawElements'](),this['setPivot']();
if(this['onPostInit'])this['onPostInit'](this);
ig['game']['sortEntitiesDeferred']();

},'isElementDraw':!0x0,'draw':function(){
if(!(null==this['imageBitmap']||!0x1==this['isVisible']||0x0==this['alpha'])){
this['ctx']['save'](),this['drawTransform'](this['pos']),ig['CanvasElements']['drawImage']({
'image':this['imageBitmap'],'dx':-this['pivotPoint']['x'],'dy':-this['pivotPoint']['y'],'globalAlpha':this['alpha']
});
if(!0x0==this['isElementDraw']){
this['isElementDraw']=!0x1;
for(var _0x1f807d=0x0;
_0x1f807d<this['elements']['length'];
_0x1f807d++){
var _0x2a1624=this['elements'][_0x1f807d];
!0x0!=_0x2a1624['setAsBackground']&&_0x2a1624['isEditMode']&&this['elementsData'][_0x1f807d]['editMode']&&(this['elementsData'][_0x1f807d]['settings']=Object['assign'](this['elementsData'][_0x1f807d]['settings'],{
'points':this['elementsData'][_0x1f807d]['editMode']['points']
}),ig['CanvasElements'][_0x2a1624['type']](this['elementsData'][_0x1f807d]['settings']),this['elementsData'][_0x1f807d]['editMode']['draw'](),this['isElementDraw']=!0x0);

}
}this['ctx']['restore'](),!0x0==ig['CanvasElements']['isDebugging']&&(this['ctx']['save'](),ig['CanvasElements']['drawBox']({
'size':this['size'],'position':this['pos'],'strokeStyle':'cyan','lineWidth':0xa,'globalAlpha':0.5
}),_0x1f807d={
'x':0x14,'y':0x14
},ig['CanvasElements']['drawBox']({
'position':{
'x':this['pos']['x']+this['pivotPoint']['x']-_0x1f807d['x']/0x2,'y':this['pos']['y']+this['pivotPoint']['y']-_0x1f807d['x']/0x2
},'size':_0x1f807d,'fillStyle':'red','globalAlpha':0.75
}),this['ctx']['restore']());

}
},'setVisible':function(_0x30eca1){
this['isVisible']=_0x30eca1,this['_pointerEvent']&&this['setPointerEvent'](_0x30eca1);

},'setPointerEvent':function(_0x25c2dc){
this['pointerEvent']=_0x25c2dc,this['type']=!0x0==_0x25c2dc?ig['Entity']['TYPE']['B']:ig['Entity']['TYPE']['NONE'];

},'clicked':function(){
if(this['onClicked']&&this['isVisible'])this['onClicked'](this);

},'clicking':function(){
if(this['onClicking']&&this['isVisible'])this['onClicking'](this);

},'released':function(){
if(this['onReleased']&&this['isVisible'])this['onReleased'](this);

},'leave':function(){
if(this['onLeave']&&this['isVisible'])this['onLeave'](this);

},'over':function(){
if(this['onOver']&&this['isVisible'])this['onOver'](this);

},'releasedOutside':function(){
if(this['onReleasedOutside']&&this['isVisible'])this['onReleasedOutside'](this);

},'drawTransform':function(_0x354b53){
this['ctx']['translate'](Math['floor'](_0x354b53['x']+this['pivotPoint']['x']),Math['floor'](_0x354b53['y']+this['pivotPoint']['y'])),this['ctx']['scale'](this['scale'],this['scale']),this['ctx']['rotate'](this['rotate']*(Math['PI']/0xb4));

},'setPivot':function(_0x27b589){
this['pivot']=void 0x0==_0x27b589?this['pivot']:_0x27b589,this['pivotPoint']={
'x':0x0,'y':0x0
},_0x27b589=this['pivot']['split']('-');
for(var _0x453933=0x0;
_0x453933<_0x27b589['length'];
_0x453933++){
'left'==_0x27b589[_0x453933]&&(this['pivotPoint']['x']=0x0),'top'==_0x27b589[_0x453933]&&(this['pivotPoint']['y']=0x0),'right'==_0x27b589[_0x453933]&&(this['pivotPoint']['x']=this['size']['x']),'bot'==_0x27b589[_0x453933]&&(this['pivotPoint']['y']=this['size']['y']);
if('mid'==_0x27b589[_0x453933]){
var _0x2d4f53=0x0==_0x453933?'y':'x';
this['pivotPoint'][_0x2d4f53]=this['size'][_0x2d4f53]/0x2;

}'center'==_0x27b589[_0x453933]&&(this['pivotPoint']['x']=this['size']['x']/0x2,this['pivotPoint']['y']=this['size']['y']/0x2);

}
},'redrawAll':function(_0x3dd5ed){
if(!0x0==this['isCloseAllBitmaps'])console['log']('Set\x20isCloseAllBitmaps\x20to\x20false\x20to\x20use\x20redrawAll\x20method');
else{
for(var _0x4a544e=0x0;
_0x4a544e<_0x3dd5ed['length'];
_0x4a544e++)null==_0x3dd5ed[_0x4a544e]['id']&&(_0x3dd5ed[_0x4a544e]['id']=_0x4a544e),_0x4a544e<_0x3dd5ed['length']-0x1?this['redraw'](_0x3dd5ed[_0x4a544e],!0x0):this['redraw'](_0x3dd5ed[_0x4a544e],!0x1);

}
},'redraw':function(_0x5a677b,_0x53da08){
_0x53da08=void 0x0==_0x53da08?!0x1:_0x53da08;
if(!0x0==this['isCloseAllBitmaps'])console['log']('Set\x20isCloseAllBitmaps\x20to\x20false\x20to\x20use\x20redraw\x20method');
else{
if(null==_0x5a677b['id'])console['log']('Property\x20\x27id\x27\x20not\x20found');
else{
for(var _0x1d2fce=null,_0x45c4c6=0x0;
_0x45c4c6<this['elements']['length'];
_0x45c4c6++)if(this['elements'][_0x45c4c6]['id']&&this['elements'][_0x45c4c6]['id']==_0x5a677b['id']){
_0x1d2fce=this['elements'][_0x45c4c6];
break;

}null==_0x1d2fce&&this['elements'][_0x5a677b['id']]&&(_0x1d2fce=this['elements'][_0x5a677b['id']]),null==_0x1d2fce?console['log']('Element\x20not\x20found'):(Object['entries'](_0x5a677b)['forEach'](function(_0x309f28){
_0x1d2fce[_0x309f28[0x0]]=_0x309f28[0x1];

}['bind'](this)),!0x0==_0x1d2fce['setAsBackground']&&0x2<=this['elements']['length']?(Object['entries'](_0x1d2fce)['forEach'](function(_0x4bf6c1){
this['backgroundObject'][_0x4bf6c1[0x0]]=_0x4bf6c1[0x1];

}['bind'](this)),_0x5a677b['size']&&this['backgroundObject']&&(this['backgroundObject']['prevSize']={
'x':this['backgroundObject']['size']['x'],'y':this['backgroundObject']['size']['y']
})):(this['elementsData'][_0x1d2fce['index']]=this[_0x1d2fce['type']](_0x1d2fce,this['elementsData'][_0x1d2fce['index']]),this['backgroundObject']&&(this['backgroundObject']['size']={
'x':this['backgroundObject']['prevSize']['x'],'y':this['backgroundObject']['prevSize']['y']
})),!0x1==_0x53da08&&(this['size']={
'x':this['prevSize']['x'],'y':this['prevSize']['y']
},this['getEntitySizeOnElements'](),this['drawBackgroundElement'](this['backgroundObject']),this['drawElementsBitmap'](),this['setPivot']()));

}
}
},'drawElements':function(){
this['elements']['forEach'](function(_0x2e5d00,_0x5ec379){
!0x0==_0x2e5d00['setAsBackground']&&0x2<=this['elements']['length']?(_0x2e5d00['index']=_0x5ec379,_0x2e5d00['prevSize']={
'x':_0x2e5d00['size']['x'],'y':_0x2e5d00['size']['y']
},this['backgroundObject']=JSON['parse'](JSON['stringify'](_0x2e5d00))):(_0x2e5d00['index']=_0x5ec379,this['elementsData'][_0x5ec379]=this[_0x2e5d00['type']](_0x2e5d00,this['elementsData'][_0x5ec379]),_0x2e5d00['isEditMode']&&(this['elementsData'][_0x5ec379]['editMode']=new ig['CanvasElements']['utils']['editMode']({
'points':_0x2e5d00['points']
})));

}['bind'](this)),this['getEntitySizeOnElements'](),this['drawBackgroundElement'](this['backgroundObject']),this['drawElementsBitmap']();

},'getEntitySizeOnElements':function(){
this['elementBiggestSize']={
'x':0x0,'y':0x0
};
var _0x15ca86=0x0;
Object['entries'](this['elementsData'])['forEach'](function(_0x34f732){
if(!0x0!=_0x34f732[0x1]['settings']['setAsBackground']){
var _0x5aed2b=_0x34f732[0x1]['size']['x']*_0x34f732[0x1]['size']['y'];
_0x5aed2b>_0x15ca86&&(_0x15ca86=_0x5aed2b,this['elementBiggestSize']={
'x':_0x34f732[0x1]['size']['x'],'y':_0x34f732[0x1]['size']['y']
});

}
}['bind'](this));
if(this['backgroundObject']&&this['backgroundObject']['size'])var _0x10a5f4=this['backgroundObject']['size']['x']*this['backgroundObject']['size']['y'];
var _0x3cbd8b=this['size']['x']*this['size']['y'],_0xad0cba=this['elementBiggestSize']['x']*this['elementBiggestSize']['y'],_0x186fa7=null;
_0xad0cba>_0x3cbd8b?_0x186fa7=_0x10a5f4&&_0x10a5f4>_0xad0cba?'backgroundObject':'elementBiggestSize':_0x10a5f4&&_0x10a5f4>_0x3cbd8b&&(_0x186fa7='backgroundObject'),'elementBiggestSize'==_0x186fa7?this['size']={
'x':this[_0x186fa7]['x']+0x2*this['padding'],'y':this[_0x186fa7]['y']+0x2*this['padding']
}:'backgroundObject'==_0x186fa7&&(this['size']={
'x':this['backgroundObject']['size']['x']+0x2*this['padding'],'y':this['backgroundObject']['size']['y']+0x2*this['padding']
});

},'drawBackgroundElement':function(_0x24fcc1){
0x2<=this['elements']['length']&&_0x24fcc1&&(_0x24fcc1['size']={
'x':this['size']['x'],'y':this['size']['y']
},this['elementsData'][_0x24fcc1['index']]=this[_0x24fcc1['type']](_0x24fcc1,this['elementsData'][_0x24fcc1['index']]));

},'drawElementsBitmap':function(){
this['offCanvas']?(this['offCanvas']['clearDraw'](),this['offCanvas']['resize'](this['size']['x'],this['size']['y'])):this['offCanvas']=new ig['CanvasElements']['utils']['offscreenCanvas'](this['size']['x'],this['size']['y']);
for(var _0x2d19f5=0x0;
_0x2d19f5<this['elements']['length'];
_0x2d19f5++){
var _0x5ba0f3=this['elements'][_0x2d19f5],_0xf4a70=this['elementsData'][_0x2d19f5];
void 0x0==_0x5ba0f3['offsetPosition']&&(_0x5ba0f3['offsetPosition']={
'x':0x0,'y':0x0
});
if(void 0x0==_0x5ba0f3['anchorPositionType'])_0x5ba0f3['anchorPosition']={
'x':this['padding'],'y':this['padding']
};
else{
_0x5ba0f3['anchorPosition']={
'x':0x0,'y':0x0
};
for(var _0xc959b1=_0x5ba0f3['anchorPositionType']['split']('-'),_0x477744=0x0;
_0x477744<_0xc959b1['length'];
_0x477744++){
'top'==_0xc959b1[_0x477744]&&(_0x5ba0f3['anchorPosition']['y']+=this['padding']),'left'==_0xc959b1[_0x477744]&&(_0x5ba0f3['anchorPosition']['x']+=this['padding']),'right'==_0xc959b1[_0x477744]&&(_0x5ba0f3['anchorPosition']['x']+=this['size']['x']-_0xf4a70['size']['x']-this['padding']),'bot'==_0xc959b1[_0x477744]&&(_0x5ba0f3['anchorPosition']['y']+=this['size']['y']-_0xf4a70['size']['y']-this['padding']);
if('mid'==_0xc959b1[_0x477744]){
var _0xae5e2a=0x0==_0x477744?'y':'x';
_0x5ba0f3['anchorPosition'][_0xae5e2a]+=this['size'][_0xae5e2a]/0x2-_0xf4a70['size'][_0xae5e2a]/0x2;

}'center'==_0xc959b1[_0x477744]&&(_0x5ba0f3['anchorPosition']['x']=this['size']['x']/0x2-_0xf4a70['size']['x']/0x2,_0x5ba0f3['anchorPosition']['y']=this['size']['y']/0x2-_0xf4a70['size']['y']/0x2);

}
}_0xf4a70=!0x0==_0x5ba0f3['setAsBackground']?{
'x':0x0,'y':0x0
}:{
'x':_0x5ba0f3['offsetPosition']['x']+_0x5ba0f3['anchorPosition']['x'],'y':_0x5ba0f3['offsetPosition']['y']+_0x5ba0f3['anchorPosition']['y']
},!0x0!=_0x5ba0f3['isEditMode']&&ig['CanvasElements']['drawImage']({
'image':this['elementsData'][_0x2d19f5]['imageBitmap'],'position':_0xf4a70
},this['offCanvas']['context']),!0x0==this['isCloseAllBitmaps']&&this['elementsData'][_0x2d19f5]['imageBitmap']['close']();

}this['imageBitmap']=this['offCanvas']['getImageBitmap']();

},'reuseOffCanvas':function(_0x55e294,_0x49c712){
var _0xadac6b=null;
return _0x55e294?(_0x55e294['offCanvas']['clearDraw'](),_0x55e294['offCanvas']['resize'](_0x49c712['x'],_0x49c712['y']),_0xadac6b=_0x55e294['offCanvas']):_0xadac6b=new ig['CanvasElements']['utils']['offscreenCanvas'](_0x49c712['x'],_0x49c712['y']),_0xadac6b;

},'drawArc':function(_0x3f34fc,_0x88ced){
var _0x4785f7=_0x3f34fc['lineWidth']||0x0,_0x2a2faf={
'x':0x2*_0x3f34fc['radius']+0x2*(_0x4785f7/0x2),'y':0x2*_0x3f34fc['radius']+0x2*(_0x4785f7/0x2)
},_0x4785f7=this['reuseOffCanvas'](_0x88ced,_0x2a2faf);
return _0x4785f7['context']['save'](),_0x4785f7['context']['translate'](_0x2a2faf['x']/0x2,_0x2a2faf['y']/0x2),ig['CanvasElements']['drawArc'](_0x3f34fc,_0x4785f7['context']),_0x4785f7['context']['restore'](),_0x2a2faf=_0x4785f7['getImageBitmap'](),{
'settings':JSON['parse'](JSON['stringify'](_0x3f34fc)),'offCanvas':_0x4785f7,'imageBitmap':_0x2a2faf,'size':{
'x':_0x2a2faf['width'],'y':_0x2a2faf['height']
}
};

},'drawPolygon':function(_0x370dd2,_0x478b97){
var _0x4578b4=_0x370dd2['lineWidth']||0x0,_0x3de24b=ig['CanvasElements']['utils']['getBoundingBox'](_0x370dd2['points']),_0x3ff3cc=this['reuseOffCanvas'](_0x478b97,{
'x':_0x3de24b['size']['x']+0x2*_0x4578b4,'y':_0x3de24b['size']['y']+0x2*_0x4578b4
});
return _0x3ff3cc['context']['save'](),_0x3ff3cc['context']['translate'](-_0x3de24b['minPos']['x']+_0x4578b4,-_0x3de24b['minPos']['y']+_0x4578b4),ig['CanvasElements']['drawPolygon'](_0x370dd2,_0x3ff3cc['context']),_0x3ff3cc['context']['restore'](),_0x4578b4=_0x3ff3cc['getImageBitmap'](),{
'settings':JSON['parse'](JSON['stringify'](_0x370dd2)),'offCanvas':_0x3ff3cc,'boundingBox':_0x3de24b,'imageBitmap':_0x4578b4,'size':{
'x':_0x4578b4['width'],'y':_0x4578b4['height']
}
};

},'drawBox':function(_0x5cf399,_0x1feba0){
var _0x4a3cd1=this['reuseOffCanvas'](_0x1feba0,_0x5cf399['size']||{
'x':0x64,'y':0x64
});
ig['CanvasElements']['drawBox'](_0x5cf399,_0x4a3cd1['context']);
var _0x11b3eb=_0x4a3cd1['getImageBitmap']();
return{
'settings':JSON['parse'](JSON['stringify'](_0x5cf399)),'offCanvas':_0x4a3cd1,'imageBitmap':_0x11b3eb,'size':{
'x':_0x11b3eb['width'],'y':_0x11b3eb['height']
}
};

},'drawText':function(_0x3438da,_0x130f1b){
var _0x53528d=this['reuseOffCanvas'](_0x130f1b,_0x3438da['size']||{
'x':this['size']['x'],'y':this['size']['y']
}),_0x383d09=ig['CanvasElements']['drawText'](_0x3438da,_0x53528d['context']),_0x3862f1=_0x53528d['getImageBitmap']();
return{
'settings':JSON['parse'](JSON['stringify'](_0x3438da)),'offCanvas':_0x53528d,'imageBitmap':_0x3862f1,'textProperties':_0x383d09,'size':{
'x':_0x383d09['size']['x'],'y':_0x383d09['size']['y']
}
};

},'drawImage':function(_0x5a4868,_0x30e52c){
var _0x3f1f8d=this['reuseOffCanvas'](_0x30e52c,{
'x':_0x5a4868['dWidth']||_0x5a4868['image']['width'],'y':_0x5a4868['dHeight']||_0x5a4868['image']['height']
});
ig['CanvasElements']['drawImage'](_0x5a4868,_0x3f1f8d['context']);
var _0x18fe7e=_0x3f1f8d['getImageBitmap']();
return{
'settings':JSON['parse'](JSON['stringify'](_0x5a4868)),'offCanvas':_0x3f1f8d,'imageBitmap':_0x18fe7e,'size':{
'x':_0x18fe7e['width'],'y':_0x18fe7e['height']
}
};

},'destroy':function(){
!0x1==this['isDestroyed']&&(this['isDestroyed']=!0x0,this['point']&&this['point']['kill'](),this['kill'](),this['offCanvas']['destroy'](),Object['values'](this['elementsData'])['forEach'](function(_0xe413df){
_0xe413df['offCanvas']['destroy']();

}));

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x254cb6,_0x26b1d1,_0x55d533){
this['parent'](_0x254cb6,_0x26b1d1,_0x55d533),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x254cb6=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x26b1d1=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x254cb6['chain'](_0x26b1d1),_0x254cb6['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x442b24){
for(k in dynamicClickableEntityDivs)if(k==_0x442b24)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x1161bf,_0x37d750,_0x2a5478){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x1161bf)?(ig['game']['showOverlay']([_0x1161bf]),$('#'+_0x1161bf)['find']('[href]')['attr']('href',_0x37d750)):this['createClickableOutboundLayer'](_0x1161bf,_0x37d750,'media/graphics/misc/invisible.png',_0x2a5478));

},'createClickableOutboundLayer':function(_0x31dbec,_0x2e70f0,_0x5eeaf9,_0xadd432){
var _0x4e37c4=ig['$new']('div');
_0x4e37c4['id']=_0x31dbec,document['body']['appendChild'](_0x4e37c4),_0x4e37c4=$('#'+_0x4e37c4['id']),_0x4e37c4['css']('float','left'),_0x4e37c4['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x10f3b0=window['innerHeight']/mobileHeight,_0x3fc917=window['innerWidth']/mobileWidth;
_0x4e37c4['css']('left',this['pos']['x']*_0x3fc917),_0x4e37c4['css']('top',this['pos']['y']*_0x10f3b0),_0x4e37c4['css']('width',this['size']['x']*_0x3fc917),_0x4e37c4['css']('height',this['size']['y']*_0x10f3b0);

}else _0x10f3b0=w/0x2-destW/0x2,_0x3fc917=h/0x2-destH/0x2,console['log'](_0x10f3b0,_0x3fc917),_0x4e37c4['css']('left',_0x10f3b0+this['pos']['x']*multiplier),_0x4e37c4['css']('top',_0x3fc917+this['pos']['y']*multiplier),_0x4e37c4['css']('width',this['size']['x']*multiplier),_0x4e37c4['css']('height',this['size']['y']*multiplier);
_0xadd432?_0x4e37c4['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x2e70f0+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5eeaf9+'\x27></a>'):_0x4e37c4['html']('<a\x20href=\x27'+_0x2e70f0+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5eeaf9+'\x27></a>'),dynamicClickableEntityDivs[_0x31dbec]={

},dynamicClickableEntityDivs[_0x31dbec]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x31dbec]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x31dbec]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x31dbec]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x474263,_0x337ad0,_0x10de22){
this['parent'](_0x474263,_0x337ad0,_0x10de22),!ig['global']['wm']&&!isNaN(_0x10de22['zIndex'])&&(this['zIndex']=_0x10de22['zIndex']),_0x474263=Math['floor'](0x100*Math['random']()),_0x337ad0=Math['floor'](0x100*Math['random']()),_0x10de22=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x474263+','+_0x10de22+','+_0x337ad0+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x4003fb){
this['entity']=_0x4003fb,this['pos']=new Vector2(_0x4003fb['pos']['x'],_0x4003fb['pos']['y']),this['size']=new Vector2(_0x4003fb['size']['x'],_0x4003fb['size']['y']);
var _0x1f5435='more-games',_0x3aa900='www.google.com',_0x3bc5be=!0x1;
_0x4003fb['div_layer_name']&&(_0x1f5435=_0x4003fb['div_layer_name']),_0x4003fb['link']&&(_0x3aa900=_0x4003fb['link']),_0x4003fb['newWindow']&&(_0x3bc5be=_0x4003fb['newWindow']),this['createClickableLayer'](_0x1f5435,_0x3aa900,_0x3bc5be),$(window)['resize'](function(){

}['bind'](this)),window['globalResizeEvent']=function(){
this['updateElement']();

}['bind'](this);

},'createClickableLayer':function(_0x5c5121,_0x24168c,_0x5a8ad1){
this['identifier']=_0x5c5121;
var _0x1a951a=ig['domHandler']['getElementById']('#'+_0x5c5121);
_0x1a951a?(ig['domHandler']['show'](_0x1a951a),ig['domHandler']['attr'](_0x1a951a,'href',_0x24168c)):this['createClickableOutboundLayer'](_0x5c5121,_0x24168c,this['invisImagePath'],_0x5a8ad1);

},'updateElement':function(){
this['pos']=new Vector2(this['entity']['pos']['x'],this['entity']['pos']['y']),this['size']=new Vector2(this['entity']['size']['x'],this['entity']['size']['y']),ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'];

},'update':function(_0x54656b,_0x4ccad7){
this['pos']['x']===_0x54656b&&this['pos']['y']===_0x4ccad7||this['updateElement'](this['pos'],this['size']);

},'createClickableOutboundLayer':function(_0x3caac6,_0x480506,_0x47f0fc,_0xa5d7c6){
var _0xa4b16e,_0x36d5f4,_0x221448=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x221448,'id',_0x3caac6);
var _0x37f750=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x221448,'mousedown',function(_0x19fa91){
_0x19fa91['preventDefault']();

}),_0xa5d7c6?(ig['domHandler']['attr'](_0x37f750,'href',_0x480506),ig['domHandler']['attr'](_0x37f750,'target','_blank')):ig['domHandler']['attr'](_0x37f750,'href',_0x480506),_0x480506=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x480506,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x480506,'src',_0x47f0fc),_0x47f0fc=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0xa5d7c6=ig['domHandler']['getElementById']('#canvas'),_0xa4b16e=ig['domHandler']['getOffsets'](_0xa5d7c6),_0xa5d7c6=_0xa4b16e['left'],_0xa4b16e=_0xa4b16e['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0xa5d7c6=Math['floor'](_0xa5d7c6+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x36d5f4=Math['floor'](_0xa4b16e+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0xa4b16e=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x47f0fc=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0xa5d7c6=Math['floor'](_0xa5d7c6+this['pos']['x']*_0x47f0fc)+'px',_0x36d5f4=Math['floor'](_0xa4b16e+this['pos']['y']*_0x47f0fc)+'px',_0xa4b16e=Math['floor'](this['size']['x']*_0x47f0fc)+'px',_0x47f0fc=Math['floor'](this['size']['y']*_0x47f0fc)+'px'),ig['domHandler']['css'](_0x221448,{
'float':'left','position':'absolute','left':_0xa5d7c6,'top':_0x36d5f4,'width':_0xa4b16e,'height':_0x47f0fc,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x221448,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x37f750,_0x480506),ig['domHandler']['appendChild'](_0x221448,_0x37f750),ig['domHandler']['appendToBody'](_0x221448),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3caac6]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3caac6]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3caac6]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3caac6]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3caac6]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x3aef9a,_0x417c0d,_0x56c3a6){
this['parent'](_0x3aef9a,_0x417c0d,_0x56c3a6);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x56c3a6&&_0x56c3a6['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x56c3a6['div_layer_name']?_0x56c3a6['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x3b2674=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x3b2674);

},'hide':function(){
var _0x463f2e=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x463f2e);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0xf1022d,_0x2ad192,_0x5c8889){
this['parent'](_0xf1022d,_0x2ad192,_0x5c8889);
if(_0x5c8889)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0xf1022d=_0x5c8889['div_layer_name'],console['log']('settings.centralize:',_0x5c8889['centralize']),_0x5c8889['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0xf1022d='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0xf1022d,'centralize':centralize
});

}catch(_0x55940b){
console['log'](_0x55940b);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-generic')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButtonGeneric=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'layer':0x0,'isClicked':!0x1,'enabled':!0x0,'withText':!0x1,'isNotControls':!0x0,'isOver':!0x1,'isVisible':!0x0,'responsive':!0x1,'anchor':'top-left','scale':{
'x':0x1,'y':0x1
},'offsetX':0x0,'offsetY':0x0,'alpha':0x1,'ignorePause':!0x0,'init':function(_0x55f5e6,_0x357608,_0x52c651){
this['offsetY']=this['offsetX']=0x0,this['parent'](_0x55f5e6,_0x357608,_0x52c651),this['pos']=new Vector2(_0x55f5e6,_0x357608),this['initPos']=this['pos']['clone'](),this['callback']=_0x52c651['callback'],this['idleImage']=_0x52c651['idleImage'],this['clickImage']=_0x52c651['clickImage'],this['overlay']=_0x52c651['overlay'],this['currentImage']=_0x52c651['idleImage'],this['size']['x']=this['currentImage']['width'],this['size']['y']=this['currentImage']['height'],this['imageSize']={
'x':this['size']['x'],'y':this['size']['y']
},this['tweenEnabled']=this['overlayEnabled']=!0x1,this['layer']=ig['game']['currentLayer'],this['zIndex']=null==_0x52c651['zIndex']?ig['game']['currentLayer']+0x3:_0x52c651['zIndex'],this['updateButtonScaling'](this['scale']['x'],this['scale']['y']);

},'updateButtonScaling':function(_0x368979,_0x5b86aa){
this['scaleX0']!=_0x368979&&(this['scaleX0']=_0x368979,this['scaleY0']=_0x5b86aa||_0x368979,this['scaleX1']=0.9*this['scaleX0'],this['scaleY1']=0.9*this['scaleY0'],this['scaleX2']=1.04*this['scaleX0'],this['scaleY2']=1.04*this['scaleY0'],this['scaleX3']=1.1*this['scaleX0'],this['scaleY3']=1.1*this['scaleY0'],this['scale']['x']=this['scaleX0'],this['scale']['y']=this['scaleY0'],this['size']['x']=this['currentImage']['width']*this['scaleX0'],this['size']['y']=this['currentImage']['height']*this['scaleY0']);

},'updateIdleImage':function(_0x56a5d1){
this['idleImage']!=_0x56a5d1&&(this['currentImage']=this['idleImage']=_0x56a5d1,this['size']['x']=0x1*this['currentImage']['width'],this['size']['y']=0x1*this['currentImage']['height'],this['imageSize']={
'x':this['currentImage']['width'],'y':this['currentImage']['height']
});

},'ready':function(){
this['parent'](),this['clickTime']=ig['system']['clock']['delta']();

},'clicked':function(){
if(!0x1!=this['isVisible']){
var _0x3ba94d=this['clickTime'];
this['clickTime']=ig['system']['clock']['delta'](),!(0.1>this['clickTime']-_0x3ba94d)&&this['enabled']&&ig['game']['currentLayer']==this['layer']&&(this['isClicked']=!0x0,ig['soundHandler']['sfxPlayer']['play']('button'),null!=this['clickImage']&&(this['currentImage']=this['clickImage']),this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX1'],'y':this['scaleY1']
}
},0.025),this['tweenScale']['start']());

}
},'clicking':function(){

},'released':function(){
!0x1!=this['isVisible']&&this['isClicked']&&this['enabled']&&(this['currentImage']=this['idleImage'],this['isClicked']=!0x1,this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX0'],'y':this['scaleY0']
}
},0.025,{
'onComplete':function(){
ig['domHandler']['getElementById']('#canvas')['css']('cursor','default'),this['buttonCallback']();

}['bind'](this)
}),this['tweenScale']['start']());

},'leave':function(){
this['enabled']&&(this['isOver']=this['isClicked']=!0x1,ig['domHandler']['getElementById']('#canvas')['css']('cursor','default'),this['scale']['x']=this['scaleX0'],this['scale']['y']=this['scaleY0']);

},'over':function(){
ig['game']['currentLayer']==this['layer']&&this['enabled']&&(ig['domHandler']['getElementById']('#canvas')['css']('cursor','pointer'),this['isOver']=!0x0,this['scale']['x']=this['scaleX2'],this['scale']['y']=this['scaleY2']);

},'update':function(){
if(!this['_killed']&&(this['parent'](),this['responsive']&&ig['sizeHandler']['isResizing'])){
var _0x52b629=ig['responsive']['toAnchor'](this['initPos']['x'],this['initPos']['y'],this['anchor']);
this['pos']['x']=_0x52b629['x'],this['pos']['y']=_0x52b629['y'];

}
},'enableOverlay':function(){
this['overlayEnabled']=!0x0;

},'disableOverlay':function(){
this['overlayEnabled']=!0x1;

},'updateOverlay':function(_0x42469b){
this['overlay']=_0x42469b;

},'draw':function(){
if(!0x1!=this['isVisible']){
var _0x4c0e8e=ig['system']['context'];
_0x4c0e8e['translate'](this['pos']['x']+this['offsetX']+this['size']['x']/0x2,this['pos']['y']+this['offsetY']+this['size']['y']/0x2),_0x4c0e8e['scale'](this['scale']['x'],this['scale']['y']),_0x4c0e8e['globalAlpha']=this['alpha'],this['currentImage']&&this['currentImage']['draw'](-this['imageSize']['x']/0x2,-this['imageSize']['y']/0x2),this['withText']&&this['drawText'](),this['icon']&&this['icon']['draw'](this['iconPos']['x']-this['imageSize']['x']/0x2,this['iconPos']['y']-this['imageSize']['y']/0x2),_0x4c0e8e['globalAlpha']=0x1,_0x4c0e8e['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),this['parent']();

}
},'addText':function(_0x70d3f3){
this['withText']&&this['textFormat']['text']==_0x70d3f3['text']||(this['withText']=!0x0,this['updateTextFormat'](_0x70d3f3));

},'addIcon':function(_0x11ad35,_0x55e6d5,_0x501fce){
this['icon']=_0x11ad35,this['iconPos']={
'x':0x0,'y':0x0
},this['iconPos']['x']=_0x55e6d5,this['iconPos']['y']=_0x501fce;

},'removeText':function(){
this['withText']=!0x1;

},'updateTextFormat':function(_0x55763a){
this['textFormat']={
'align':_0x55763a['align']?_0x55763a['align']:'center','verticalAlign':_0x55763a['verticalAlign']?_0x55763a['verticalAlign']:'middle','font':_0x55763a['font']?_0x55763a['font']:'36px\x20roboto','fillStyle':_0x55763a['fillStyle']?_0x55763a['fillStyle']:'#FFFFFF','text':_0x55763a['text']?_0x55763a['text']:'DEFAULT','lineWidth':_0x55763a['lineWidth']?_0x55763a['lineWidth']:0x0,'strokeStyle':_0x55763a['strokeStyle']?_0x55763a['strokeStyle']:'#000000','strokeOffset':_0x55763a['strokeOffset']?_0x55763a['strokeOffset']:{
'x':0x0,'y':0x0
},'x':_0x55763a['offset']?_0x55763a['offset']['x']:0x0,'y':_0x55763a['offset']?_0x55763a['offset']['y']:0x0
};

},'drawText':function(){
ig['system']['context']['textAlign']=this['textFormat']['align'],ig['system']['context']['textBaseline']=this['textFormat']['verticalAlign'],ig['system']['context']['font']=this['textFormat']['font'],ig['system']['context']['fillStyle']=this['textFormat']['fillStyle'],ig['system']['context']['lineWidth']=0x0,ig['system']['context']['fillText'](this['textFormat']['text'],this['textFormat']['x']|0x0,this['textFormat']['y']+0x5|0x0);

},'updateText':function(_0xfd1fe){
null!=this['textFormat']&&(this['textFormat']['text']=_0xfd1fe);

},'buttonCallback':function(){
null!=this['callback']&&this['callback']();

},'enableTween':function(){
this['tweenEnabled']=!0x0,this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX3'],'y':this['scaleY3']
}
},0.3,{
'loop':ig['Tween']['Loop']['Reverse']
}),this['tweenScale']['start']();

},'disableTween':function(){
this['tweenEnabled']=!0x1,null!=this['tweenScale']&&(this['tweenScale']['stop'](),this['tweenScale']=null),this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX0'],'y':this['scaleY0']
}
},0.1),this['tweenScale']['start']();

},'enable':function(_0x126ddd){
if(!this['enabled']||!_0x126ddd)this['enabled']=_0x126ddd,this['isOver']=!0x1;

},'setToUnclickable':function(){
this['type']=ig['Entity']['TYPE']['NONE'];

},'setToClickable':function(){
this['type']=ig['Entity']['TYPE']['A'];

},'kill':function(){
this['parent'](),this['killed']=!0x0,this['tweenScale']&&this['tweenScale']['stop'](),this['scaleY2']=this['scaleX2']=this['scaleY1']=this['scaleX1']=this['scaleY0']=this['scaleX0']=this['layer']=this['size']=this['currentImage']=this['clickImage']=this['idleImage']=this['callback']=this['offsetY']=this['offsetX']=this['tweenScale']=null;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button-generic','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButtonGeneric['extend']({
'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x1a0798,_0x39acfa,_0x1a2468){
this['parent'](_0x1a0798,_0x39acfa,_0x1a2468),this['pos']['x']-=0.5*this['size']['x'],this['pos']['y']-=0.5*this['size']['y'],ig['global']['wm']||(_0x1a2468['div_layer_name']?(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),this['div_layer_name']=_0x1a2468['div_layer_name']):this['div_layer_name']='more-games',_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'enable':function(_0x1f3b5e){
_0x1f3b5e?this['show']():this['hide']();
if(!this['enabled']||!_0x1f3b5e)this['enabled']=_0x1f3b5e,this['isOver']=!0x1;

},'show':function(){
var _0x5b8150=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x5b8150&&ig['domHandler']['show'](_0x5b8150);

},'hide':function(){
var _0x984c95=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x984c95&&ig['domHandler']['hide'](_0x984c95);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x5a4fe5){
this['objectArray']['push'](_0x5a4fe5);

},'clickObject':function(_0x1acb5b){
this['isFirstPressed']&&'function'==typeof _0x1acb5b['clicked']&&(_0x1acb5b['clicked'](),this['addToClickedObjectList'](_0x1acb5b)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x1acb5b['clicking']&&_0x1acb5b['clicking'](),this['isReleased']&&'function'==typeof _0x1acb5b['released']&&(_0x1acb5b['released'](),this['removeFromClickedObjectList'](_0x1acb5b));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x1836f1=null,_0x34cf8d=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x34cf8d&&(_0x34cf8d=this['objectArray'][a]['zIndex'],_0x1836f1=this['objectArray'][a]);
if(null!=_0x1836f1)null!=this['hoveringItem']?this['hoveringItem']!=_0x1836f1&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x1836f1['over']&&_0x1836f1['over']()):'function'==typeof _0x1836f1['over']&&_0x1836f1['over'](),this['hoveringItem']=_0x1836f1,this['clickObject'](_0x1836f1),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x1836f1=0x0;
_0x1836f1<this['clickedObjectList']['length'];
_0x1836f1++)_0x34cf8d=this['clickedObjectList'][_0x1836f1],'function'==typeof _0x34cf8d['releasedOutside']&&_0x34cf8d['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x2b3db6){
this['clickedObjectList']['push'](_0x2b3db6);

},'removeFromClickedObjectList':function(_0x481dbf){
for(var _0x53a93f=[],_0x43ae87=0x0;
_0x43ae87<this['clickedObjectList']['length'];
_0x43ae87++){
var _0x3fe7b6=this['clickedObjectList'][_0x43ae87];
_0x3fe7b6!=_0x481dbf&&_0x53a93f['push'](_0x3fe7b6);

}this['clickedObjectList']=_0x53a93f;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x216f67,_0x4c9dc5,_0x2b89a0){
this['parent'](_0x216f67,_0x4c9dc5,_0x2b89a0);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x4e6198,_0x192794,_0x443d43){
this['parent'](_0x4e6198,_0x192794,_0x443d43),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x1ceaf8){
for(k in dynamicClickableEntityDivs)if(k==_0x1ceaf8)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x29ec0f,_0x15dc71,_0x22a767){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x29ec0f)?(ig['game']['showOverlay']([_0x29ec0f]),$('#'+_0x29ec0f)['find']('[href]')['attr']('href',_0x15dc71)):this['createClickableOutboundLayer'](_0x29ec0f,_0x15dc71,'media/graphics/misc/invisible.png',_0x22a767));

},'createClickableOutboundLayer':function(_0x3f14a4,_0xdbee78,_0x221f43,_0x1db5b9){
var _0x168982=ig['$new']('div');
_0x168982['id']=_0x3f14a4,document['body']['appendChild'](_0x168982),$('#'+_0x168982['id'])['css']('float','left'),$('#'+_0x168982['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x168982['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x168982['id'])['css']('position','absolute');
var _0xff17b7=w/0x2-destW/0x2,_0x44091c=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x168982['id'])['css']('left',this['pos']['x']),$('#'+_0x168982['id'])['css']('top',this['pos']['y'])):($('#'+_0x168982['id'])['css']('left',_0xff17b7+this['pos']['x']*multiplier),$('#'+_0x168982['id'])['css']('top',_0x44091c+this['pos']['y']*multiplier)),_0x1db5b9?$('#'+_0x168982['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0xdbee78+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x221f43+'\x27></a>'):$('#'+_0x168982['id'])['html']('<a\x20href=\x27'+_0xdbee78+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x221f43+'\x27></a>'),dynamicClickableEntityDivs[_0x3f14a4]={

},dynamicClickableEntityDivs[_0x3f14a4]['width']=$('#'+_0x168982['id'])['width'](),dynamicClickableEntityDivs[_0x3f14a4]['height']=$('#'+_0x168982['id'])['height'](),dynamicClickableEntityDivs[_0x3f14a4]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x3f14a4]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x2bc2bc=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x2bc2bc['length'];
i++)_0x2bc2bc[i]!=this&&(_0x2bc2bc[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x27a312=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x27a312['length'];
i++)_0x27a312[i]!=this&&(_0x27a312[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.transitions.grid')['defines'](function(){
Grid=ig['Class']['extend']({
'init':function(){
this['gridPos']={
'x':0x0,'y':0x0
},this['gridHSpeed']=-0x64,this['gridVSpeed']=0x14,this['gridWidth']=0x514,this['gridHeight']=0x320,this['prevAlpha']=0x1,this['gradientColorStop1']='#38AEF8',this['gradientColorStop2']='#8EDDFE';

},'update':function(){
this['gridPos']['x']+=ig['system']['tick']*this['gridHSpeed'],this['gridPos']['y']+=ig['system']['tick']*this['gridVSpeed'],this['gridPos']['x']<-this['gridWidth']&&(this['gridPos']['x']+=this['gridWidth']),this['gridPos']['y']>this['gridHeight']&&(this['gridPos']['y']-=this['gridHeight']);

},'draw':function(_0x325860,_0x49ace9){
this['prevAlpha']=ig['system']['context']['globalAlpha'],ig['system']['context']['globalAlpha']=_0x325860;
for(var _0x1bd6b8=~~(ig['system']['width']/_0x49ace9['width'])+0x1,_0x394d29=~~(ig['system']['height']/_0x49ace9['height'])+0x1,_0x1bd6b8=_0x394d29>_0x1bd6b8?_0x394d29:_0x1bd6b8,_0x2652b2=_0x394d29=0x0,_0x5ea596=0x0;
_0x5ea596<_0x1bd6b8;
_0x5ea596++)_0x49ace9['draw'](this['gridPos']['x']+_0x394d29,this['gridPos']['y']+_0x2652b2),_0x49ace9['draw'](this['gridPos']['x']+_0x394d29+this['gridWidth'],this['gridPos']['y']+_0x2652b2),_0x49ace9['draw'](this['gridPos']['x']+_0x394d29,this['gridPos']['y']-this['gridHeight']+_0x2652b2),_0x49ace9['draw'](this['gridPos']['x']+_0x394d29+this['gridWidth'],this['gridPos']['y']-this['gridHeight']+_0x2652b2),0x1<ig['responsive']['scaleY']?_0x2652b2+=_0x49ace9['height']:_0x394d29+=_0x49ace9['width'];
ig['system']['context']['globalAlpha']=this['prevAlpha'];

}
});

}),ig['baked']=!0x0,ig['module']('game.data.level-data')['defines'](function(){
LevelData=ig['Class']['extend']({
'road':{
'LENGTH':{
'NONE':0x0,'SHORT':0x19,'MEDIUM':0x32,'LONG':0x50
},'HILL':{
'NONE':0x0,'LOW':0xa,'MEDIUM':0x14,'HIGH':0x1e
},'CURVE':{
'NONE':0x0,'EASY':0x2,'MEDIUM':0x4,'HARD':0x6
}
},'speedUpSizeOffset':0.28,'levelData':[],'enabledTracks':[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa],'track1':[[0xa,0x0,0x0],[0x19,0x0,0x0],[0x19,-0x4,0xa],[0x32,0x4,0x0],[0x19,0x4,-0x14],[0x19,-0x4,0xa],[0x19,0x4,0xa],[0x19,-0x4,0x0],[0x19,-0x4,-0x14],[0x19,0x4,0xa],[0x19,0x0,0x0]],'track2':[[0xa,0x0,0x0],[0x19,0x0,0x0],[0x32,-0x4,0x1e],[0x32,0x4,-0xa],[0x19,0x0,-0xa],[0x32,-0x2,0x14],[0x32,0x6,-0xa],[0x19,0x2,-0xa],[0x32,-0x4,0xa],[0x19,0x4,0xa],[0x32,-0x2,-0x1e]],'track3':[[0xa,0x0,0x0],[0x19,0x0,-0x1e],[0x32,0x2,0x1e],[0x32,-0x2,0x1e],[0x19,-0x2,-0x1e],[0x19,0x0,-0x1e],[0x19,0x2,0x1e],[0x32,-0x2,0x1e],[0x32,0x6,-0x1e],[0x19,0x6,-0x1e],[0x32,-0x6,0x1e],[0x32,-0x4,0x14],[0x19,0x0,-0x1e],[0x32,0x2,0xa]],'track4':[[0xa,0x0,0x0],[0x19,0x0,-0x1e],[0x19,0x2,0x1e],[0x32,0x4,-0x1e],[0x32,-0x2,0x1e],[0x32,0x2,-0x1e],[0x32,-0x6,0x1e],[0x32,0x6,-0x1e],[0x32,-0x6,0x1e],[0x32,-0x4,0x0],[0x32,0x6,0x1e],[0x19,-0x2,-0x1e]],'track5':[[0xa,0x0,0x0],[0x19,0x2,0xa],[0x19,0x2,0x1e],[0x32,-0x4,0x1e],[0x32,0x4,-0x1e],[0x50,0x4,-0x1e],[0x32,-0x6,0x1e],[0x19,-0x6,0x1e],[0x32,0x6,-0x1e],[0x19,-0x4,0x14],[0x32,-0x6,-0x1e],[0x32,0x2,-0x1e]],'track6':[[0xa,0x0,0x0],[0x19,-0x2,0x14],[0x19,-0x6,0x0],[0x19,-0x6,-0x14],[0x32,0x6,-0x14],[0x19,0x4,0x0],[0x19,-0x6,0xa],[0x32,0x6,0x1e],[0x19,-0x4,-0xa],[0x19,0x6,-0x14],[0x19,-0x6,0x0],[0x32,-0x6,-0x14],[0x19,0x2,0x1e],[0x32,0x6,-0xa],[0x19,-0x6,0xa]],'track7':[[0xa,0x0,0x0],[0x19,0x2,0xa],[0x19,0x4,0x14],[0x32,-0x4,0x0],[0x19,-0x4,-0xa],[0x19,-0x2,-0x1e],[0x19,0x6,0x1e],[0x32,0x4,-0x1e],[0x19,-0x4,0x0],[0x19,-0x6,0x0],[0x19,0x6,0x0],[0x32,0x6,-0x14],[0x19,-0x6,0x1e],[0x19,-0x6,-0x14],[0x19,0x6,0x1e],[0x32,-0x4,-0xa]],'track8':[[0xa,0x0,0x0],[0x19,-0x2,0x14],[0x19,-0x6,-0x1e],[0x19,-0x6,0xa],[0x32,0x6,-0x14],[0x19,0x4,0x1e],[0x19,-0x6,-0xa],[0x32,0x6,0x1e],[0x19,0x4,-0x1e],[0x50,-0x6,0x14],[0x19,0x4,-0x14],[0x19,-0x6,0xa],[0x50,0x6,-0xa],[0x19,-0x6,0x14],[0x19,-0x6,-0x14]],'track9':[[0xa,0x0,0x0],[0x19,0x4,0x0],[0x32,-0x4,0x1e],[0x50,0x6,0x0],[0x50,-0x6,-0x14],[0x32,0x6,0x14],[0x19,-0x4,0x14],[0x19,-0x6,0x14],[0x50,0x6,-0x1e],[0x19,-0x4,0x0],[0x19,-0x6,-0x14],[0x19,-0x6,-0x14],[0x19,0x2,0x14],[0x32,-0x2,-0x14]],'track10':[[0xa,0x0,0x0],[0x19,-0x6,0x14],[0x19,0x4,0x1e],[0x19,-0x2,0xa],[0x32,0x6,-0x1e],[0x19,-0x6,-0x1e],[0x19,-0x4,-0x14],[0x32,-0x6,0x0],[0x50,0x6,0xa],[0x19,-0x6,-0x14],[0x32,0x6,0xa],[0x32,-0x6,-0xa],[0x19,-0x6,0x0],[0x19,0x6,0x14],[0x19,0x4,0xa]],'trackDefault':[[0xa,0x0,0x0],[0x19,0x0,0x0],[0x32,-0x4,0x1e],[0x32,0x4,-0xa],[0x19,0x0,-0xa],[0x32,-0x2,0x14],[0x32,0x6,-0xa],[0x19,0x2,-0xa],[0x32,-0x4,0xa],[0x19,0x4,0xa],[0x32,-0x2,-0x1e]],'speedUpStartingSegmentSpawnPos':0x78,'speedUpSegmentSpawnDistance':0x6e,'fuelStartingSegmentPos':0xb4,'fuelSegmentSpawnDistance':0xb4,'init':function(){
this['segmentLength']=0xc8,this['roadRotation']=0x0,this['groundSlice']=0x10,this['groundSliceCount']=0x0,this['initLevels']();

},'initLevels':function(){
for(var _0x12013f=0x0;
_0x12013f<this['enabledTracks']['length'];
_0x12013f++)this['initLevel'](this['enabledTracks'][_0x12013f]);

},'getTotalEnabledTracks':function(){
return this['enabledTracks']['length'];

},'resetTempData':function(){
this['tempSegments']=[],this['groundSliceCount']=this['roadRotation']=0x0,this['tempEndLineDistance']=this['tempEndLineSegment']=null,this['tempTrackLength']=0x0;

},'initLevel':function(_0x5ae10c){
var _0x1bebcf={

};
this['resetTempData'](),this['initRoad'](_0x5ae10c),_0x1bebcf['segments']=this['tempSegments'],_0x1bebcf['endLineSegment']=this['tempEndLineSegment'],_0x1bebcf['endLineDistance']=this['tempEndLineDistance'],_0x1bebcf['trackLength']=this['tempTrackLength'],this['levelData']['push'](_0x1bebcf);

},'initRoad':function(_0x4b283c){
_0x4b283c=this['trackDefault'];
for(var _0xb037c8,_0x43d759=0x0;
_0x43d759<_0x4b283c['length'];
_0x43d759++)_0xb037c8=_0x4b283c[_0x43d759],this['addSegmentData'](_0xb037c8[0x0],_0xb037c8[0x1],_0xb037c8[0x2]);
this['setEndLineSegment'](),this['tempTrackLength']=this['tempSegments']['length']*this['segmentLength'];

},'initSpeedUp':function(){
for(var _0x272389=this['speedUpStartingSegmentSpawnPos'];
_0x272389<this['tempEndLineSegment']['index'];
_0x272389+=this['speedUpSegmentSpawnDistance'])this['addSpeedUp'](_0x272389,-0.5+Math['random'](0x64));

},'addSegmentData':function(_0x30222a,_0x34e987,_0x296dfa){
this['addRoad'](_0x30222a,_0x30222a,_0x30222a,_0x34e987,_0x296dfa);

},'addStraight':function(_0x37caa4){
_0x37caa4=_0x37caa4||this['road']['LENGTH']['MEDIUM'],this['addRoad'](_0x37caa4,_0x37caa4,_0x37caa4,0x0);

},'addHillCurve':function(_0x22e568,_0x3aa04b,_0x1fcec8){
_0x22e568=_0x22e568||this['road']['LENGTH']['MEDIUM'],_0x3aa04b=_0x3aa04b||this['road']['CURVE']['MEDIUM'],this['addRoad'](_0x22e568,_0x22e568,_0x22e568,_0x3aa04b,_0x1fcec8||0x0);

},'addHill':function(_0x7f3d34,_0x1af1d3){
_0x7f3d34=_0x7f3d34||this['road']['LENGTH']['MEDIUM'],_0x1af1d3=_0x1af1d3||this['road']['HILL']['MEDIUM'],this['addRoad'](_0x7f3d34,_0x7f3d34,_0x7f3d34,0x0,_0x1af1d3);

},'addCurve':function(_0xfd2249,_0x8ee304){
_0xfd2249=_0xfd2249||this['road']['LENGTH']['MEDIUM'],_0x8ee304=_0x8ee304||this['road']['CURVE']['MEDIUM'],this['addRoad'](_0xfd2249,_0xfd2249,_0xfd2249,_0x8ee304);

},'addDownhillToEnd':function(_0x175202){
_0x175202=_0x175202||0xc8,this['addRoad'](_0x175202,_0x175202,_0x175202,-this['road']['CURVE']['EASY'],-this['lastY']()/this['segmentLength']);

},'addLowRollingHills':function(_0x318384,_0x1348be){
_0x318384=_0x318384||this['road']['LENGTH']['SHORT'],_0x1348be=_0x1348be||this['road']['HILL']['LOW'],this['addRoad'](_0x318384,_0x318384,_0x318384,0x0,_0x1348be/0x2),this['addRoad'](_0x318384,_0x318384,_0x318384,0x0,-_0x1348be),this['addRoad'](_0x318384,_0x318384,_0x318384,0x0,_0x1348be),this['addRoad'](_0x318384,_0x318384,_0x318384,0x0,0x0),this['addRoad'](_0x318384,_0x318384,_0x318384,0x0,_0x1348be/0x2),this['addRoad'](_0x318384,_0x318384,_0x318384,0x0,0x0);

},'addSCurves':function(){
this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],-this['road']['CURVE']['EASY']),this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['CURVE']['MEDIUM']),this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['CURVE']['EASY']),this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],-this['road']['CURVE']['EASY']),this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],-this['road']['CURVE']['MEDIUM']);

},'addRoad':function(_0x1cdc44,_0x38dbcf,_0x118ac7,_0x3dce34,_0xed9dc0){
var _0x1220f9=this['lastY']();
_0xed9dc0=_0x1220f9+this['toInt'](_0xed9dc0,0x0)*this['segmentLength'];
var _0x2ccbd7,_0x1fa392=_0x1cdc44+_0x38dbcf+_0x118ac7;
for(_0x2ccbd7=0x0;
_0x2ccbd7<_0x1cdc44;
_0x2ccbd7++)this['addSegment'](this['easeIn'](0x0,_0x3dce34,_0x2ccbd7/_0x1cdc44),this['easeInOut'](_0x1220f9,_0xed9dc0,_0x2ccbd7/_0x1fa392));
for(_0x2ccbd7=0x0;
_0x2ccbd7<_0x38dbcf;
_0x2ccbd7++)this['addSegment'](_0x3dce34,this['easeInOut'](_0x1220f9,_0xed9dc0,(_0x1cdc44+_0x2ccbd7)/_0x1fa392));
for(_0x2ccbd7=0x0;
_0x2ccbd7<_0x118ac7;
_0x2ccbd7++)this['addSegment'](this['easeInOut'](_0x3dce34,0x0,_0x2ccbd7/_0x118ac7),this['easeInOut'](_0x1220f9,_0xed9dc0,(_0x1cdc44+_0x38dbcf+_0x2ccbd7)/_0x1fa392));

},'addSpeedUp':function(_0x299fec,_0x345e3f){
_0x299fec-=0x5;
if(this['tempSegments']['length']>_0x299fec+0x3){
for(var _0x221445=0x0;
0x5>_0x221445;
_0x221445++)this['tempSegments'][_0x299fec+_0x221445]['speedUpData']['enabled']=!0x0,this['tempSegments'][_0x299fec+_0x221445]['speedUpData']['sliceCount']=0x4-_0x221445,this['tempSegments'][_0x299fec+_0x221445]['speedUpData']['offset']=_0x345e3f,this['tempSegments'][_0x299fec+_0x221445]['speedUpData']['minOffset']=_0x345e3f-this['speedUpSizeOffset'],this['tempSegments'][_0x299fec+_0x221445]['speedUpData']['maxOffset']=_0x345e3f+this['speedUpSizeOffset'];

}
},'addSpeedUp2':function(_0xd768e8,_0x2bbcaa,_0x96670d){
_0xd768e8-=0x5;
for(var _0x39404f=0x0;
0x5>_0x39404f;
_0x39404f++)_0x96670d[_0xd768e8+_0x39404f]['speedUpData']['enabled']=!0x0,_0x96670d[_0xd768e8+_0x39404f]['speedUpData']['sliceCount']=0x4-_0x39404f,_0x96670d[_0xd768e8+_0x39404f]['speedUpData']['offset']=_0x2bbcaa,_0x96670d[_0xd768e8+_0x39404f]['speedUpData']['minOffset']=_0x2bbcaa-this['speedUpSizeOffset'],_0x96670d[_0xd768e8+_0x39404f]['speedUpData']['maxOffset']=_0x2bbcaa+this['speedUpSizeOffset'];

},'addSegment':function(_0x5da872,_0x462c9b){
var _0xf53f6f=this['tempSegments']['length'];
this['roadRotation']+=0.24544562015*_0x5da872,this['tempSegments']['push']({
'index':_0xf53f6f,'p1':{
'world':{
'y':this['lastY'](),'z':_0xf53f6f*this['segmentLength']
},'camera':{

},'screen':{

}
},'p2':{
'world':{
'y':_0x462c9b,'z':(_0xf53f6f+0x1)*this['segmentLength']
},'camera':{

},'screen':{

}
},'sprites':[],'cars':[],'smokes':[],'speedups':[],'collectibles':[],'curve':_0x5da872,'segmentRotation':this['roadRotation'],'groundSliceCount':this['groundSliceCount'],'speedUpData':{
'enabled':!0x1,'sliceCount':0x0,'offset':0x0
}
}),this['groundSliceCount']--,0x0>this['groundSliceCount']&&(this['groundSliceCount']=this['groundSlice']-0x1);

},'setEndLineSegment':function(){
this['tempEndLineSegment']=this['tempSegments'][this['tempSegments']['length']-0x1],this['tempEndLineDistance']=this['tempEndLineSegment']['index']*this['segmentLength'];

},'lastY':function(){
return 0x0==this['tempSegments']['length']?0x0:this['tempSegments'][this['tempSegments']['length']-0x1]['p2']['world']['y'];

},'toInt':function(_0x108e58,_0x481873){
if(null!==_0x108e58){
var _0x321f69=parseInt(_0x108e58,0xa);
if(!isNaN(_0x321f69))return _0x321f69;

}return this['toInt'](_0x481873,0x0);

},'easeIn':function(_0x4e1f89,_0x5301b4,_0x3a1766){
return _0x4e1f89+(_0x5301b4-_0x4e1f89)*Math['pow'](_0x3a1766,0x2);

},'easeOut':function(_0x51087e,_0x40f4a5,_0xa31089){
return _0x51087e+(_0x40f4a5-_0x51087e)*(0x1-Math['pow'](0x1-_0xa31089,0x2));

},'easeInOut':function(_0x5ac02e,_0x4f0c21,_0x39f034){
return _0x5ac02e+(_0x4f0c21-_0x5ac02e)*(-Math['cos'](_0x39f034*Math['PI'])/0x2+0.5);

},'getFixedPRN':function(_0x14a979,_0x2f150e){
var _0x1a4c84=0x64*_0x14a979+_0x2f150e+0x6d2b79f5,_0x1a4c84=Math['imul'](_0x1a4c84^_0x1a4c84>>>0xf,_0x1a4c84|0x1),_0x1a4c84=_0x1a4c84^_0x1a4c84+Math['imul'](_0x1a4c84^_0x1a4c84>>>0x7,_0x1a4c84|0x3d);
return((_0x1a4c84^_0x1a4c84>>>0xe)>>>0x0)/0x100000000;

},'getLevelData':function(_0x1abd11){
if(_0x1abd11<=this['levelData']['length']&&0x0<_0x1abd11){
_0x1abd11=this['levelData'][_0x1abd11-0x1];
for(var _0xf982b6={
'segments':[],'endLineSegment':null,'endLineDistance':null,'trackLength':0x0
},_0x50c9bb=0x0;
_0x50c9bb<_0x1abd11['segments']['length'];
_0x50c9bb++)_0xf982b6['segments']['push']({
'index':_0x50c9bb,'p1':{
'world':{
'y':_0x1abd11['segments'][_0x50c9bb]['p1']['world']['y'],'z':_0x1abd11['segments'][_0x50c9bb]['p1']['world']['z']
},'camera':{

},'screen':{

}
},'p2':{
'world':{
'y':_0x1abd11['segments'][_0x50c9bb]['p2']['world']['y'],'z':_0x1abd11['segments'][_0x50c9bb]['p2']['world']['z']
},'camera':{

},'screen':{

}
},'sprites':[],'cars':[],'smokes':[],'speedups':[],'collectibles':[],'curve':_0x1abd11['segments'][_0x50c9bb]['curve'],'segmentRotation':_0x1abd11['segments'][_0x50c9bb]['segmentRotation'],'groundSliceCount':_0x1abd11['segments'][_0x50c9bb]['groundSliceCount'],'speedUpData':{
'enabled':!0x1,'sliceCount':0x0,'offset':0x0
}
});
return _0xf982b6['endLineSegment']=_0xf982b6['segments'][_0xf982b6['segments']['length']-0x1],_0xf982b6['endLineDistance']=_0x1abd11['endLineDistance'],_0xf982b6['trackLength']=_0x1abd11['trackLength'],_0xf982b6;

}return null;

},'resetSegments':function(_0x4040f9){
for(var _0x199552=0x0;
_0x199552<_0x4040f9['length'];
_0x199552++)_0x4040f9[_0x199552]['sprites']=[],_0x4040f9[_0x199552]['cars']=[],_0x4040f9[_0x199552]['smokes']=[],_0x4040f9[_0x199552]['speedups']=[],_0x4040f9[_0x199552]['collectibles']=[];

},'copyLevel':function(_0x4991e0,_0x410003){
for(var _0x33d886={
'segments':[],'endLineSegment':null,'endLineDistance':null,'trackLength':0x0
},_0x39596a=0x0;
_0x39596a<_0x4991e0['segments']['length'];
_0x39596a++)_0x33d886['segments']['push']({
'index':_0x410003['index']+0x1+_0x39596a,'p1':{
'world':{
'y':_0x410003['p2']['world']['y']+_0x4991e0['segments'][_0x39596a]['p1']['world']['y'],'z':_0x410003['p2']['world']['z']+_0x39596a*this['segmentLength']
},'camera':{

},'screen':{

}
},'p2':{
'world':{
'y':_0x410003['p2']['world']['y']+_0x4991e0['segments'][_0x39596a]['p2']['world']['y'],'z':_0x410003['p2']['world']['z']+(_0x39596a+0x1)*this['segmentLength']
},'camera':{

},'screen':{

}
},'sprites':[],'cars':[],'smokes':[],'speedups':[],'collectibles':[],'curve':_0x4991e0['segments'][_0x39596a]['curve']+_0x410003['curve'],'segmentRotation':_0x4991e0['segments'][_0x39596a]['segmentRotation']+_0x410003['segmentRotation'],'groundSliceCount':_0x4991e0['segments'][_0x39596a]['groundSliceCount'],'speedUpData':{
'enabled':!0x1,'sliceCount':0x0,'offset':0x0
}
});
return _0x33d886['endLineSegment']=_0x33d886['segments'][_0x33d886['segments']['length']-0x1],_0x33d886['endLineDistance']=_0x4991e0['endLineDistance'],_0x33d886['trackLength']=_0x4991e0['trackLength'],_0x33d886;

},'getNextLevel':function(_0x56cec9,_0x5dce50){
return this['copyLevel'](this['levelData'][_0x56cec9-0x1],_0x5dce50);

},'initSpeedUpPlatform':function(_0x3e1674,_0x23fbe2){
for(var _0x8ec245=_0x23fbe2;
_0x8ec245<_0x3e1674['length'];
_0x8ec245++)_0x8ec245<this['speedUpStartingSegmentSpawnPos']||0x0==(_0x8ec245-this['speedUpStartingSegmentSpawnPos'])%this['speedUpSegmentSpawnDistance']&&this['addSpeedUp2'](_0x8ec245,-0.5+Math['random'](),_0x3e1674);

},'getFuelSpawnPoints':function(_0xe89790,_0x43710c){
return this['getSpawnPoints'](_0xe89790,_0x43710c,this['fuelStartingSegmentPos'],this['fuelSegmentSpawnDistance']);

},'getSpawnPoints':function(_0x3715a4,_0x1e3399,_0x14c604,_0xc1c427){
for(var _0x229757=[];
_0x1e3399<_0x3715a4;
_0x1e3399++)0x0==(_0x1e3399-_0x14c604)%_0xc1c427&&0x0<=_0x1e3399-_0x14c604&&_0x229757['push'](_0x1e3399);
return _0x229757;

}
});

}),ig['baked']=!0x0,ig['module']('game.utilities.name-and-avatar')['defines'](function(){
NameAndAvatar=ig['Class']['extend']({
'BOT_NAMES':'Adam\x20amanda19\x20ashley91\x20Astroboy\x20Ava\x20Bender\x20Brian\x20bubbles\x20C-3PO\x20caroline\x20cody95\x20DaviD\x20DIANE\x20Dracoola\x20EDI\x20eric108\x20EVE\x20F3LIX\x20GLaDOS\x20HAL-9000\x20james07\x20jeanxo\x20Jessica\x20Johnny5\x20JoycE\x20julie404\x20KAT13\x20KEVIN\x20Kira\x20KITT\x20lisa\x20michael\x20nic0le\x20nich0las\x20REbEcCa\x20rose\x20RuSSeLL\x20scott\x20SHODAN\x20Siri\x20steven\x20Teddy\x20Tedomi\x20THOR\x20tinacook\x20WALL-E\x20Zorro\x20Abe\x20Abraham\x20Abigail\x20Alex\x20Alexander\x20Adelaide\x20Arch\x20Archie\x20Allie\x20Alice\x20Augustus\x20Barbara\x20Bart\x20Bartholomew\x20Becky\x20Cager\x20Bella\x20Isabella\x20Chan\x20Elizabeth\x20Con\x20Cornelius\x20Beth\x20Cuddy\x20Betty\x20Cyrus\x20Richard\x20Derrick\x20Barney\x20Sabrina\x20Robert\x20Carrie\x20Dyer\x20Cassie\x20Cassandra\x20Cindy\x20Cynthia\x20Luciana\x20Fanny\x20Nathaniel\x20Clara\x20Clarinda\x20Fate\x20Cleophas\x20Fred\x20Frederick\x20Connie\x20Constance\x20Eugene\x20Crece\x20Gus\x20August\x20Harold\x20Henry\x20Philadelphia\x20Hamilton\x20Damaris\x20Hank\x20Dolly\x20Dorothy\x20Harry\x20Theodosia\x20Edie\x20Isaac\x20Ellen\x20Eleanor\x20Jack\x20Jackson\x20John\x20Jacob\x20Marietta\x20Jeremy\x20Jerry\x20Gerald\x20Jude\x20Frankie\x20Frances\x20Flora\x20Hezekiah\x20Kit\x20Christopher\x20Larry\x20Lawrence\x20Virginia\x20Malcolm\x20Nate\x20Edwin\x20Edward\x20Harriet\x20Newton\x20Ollie\x20Oliver\x20Hermione\x20Patrick\x20Aquilla\x20Quill\x20Jenny\x20Jane\x20Janet\x20Rias\x20Zachariah\x20Judy\x20Sandy\x20Julie\x20Julia\x20Kate\x20Kathleen\x20Tad\x20Christina\x20Ming\x20Kitty\x20Azariah\x20Ismael\x20Virgil\x20Theo\x20William\x20Angeline\x20Wiley\x20Olive\x20Charlotte\x20Lollie\x20Amanda\x20Mary\x20Margaret\x20Martha\x20Amelia\x20Jemima\x20Mini\x20Anna\x20Agnes\x20Helen\x20Nancy\x20Joan\x20Phil\x20Rana\x20Ratna\x20Monica\x20Irene\x20Cecily\x20Susan\x20Susannah\x20Natalie\x20Zaha\x20Song\x20Dijk\x20Dipsi\x20Lala\x20Karim\x20Paul\x20Whyne\x20Riawan\x20Ridwan\x20Kamil'['split']('\x20'),'NO_AVAILABLE_NAME':'NO\x20AVAILABLE\x20NAME','init':function(){
this['resetAvailableNames']();

},'resetAvailableNames':function(){
this['availableNameIndex']=[];
for(var _0x2eb3b7=0x0;
_0x2eb3b7<this['BOT_NAMES']['length'];
_0x2eb3b7++)this['availableNameIndex']['push'](_0x2eb3b7);

},'getRandomName':function(){
return this['BOT_NAMES'][Math['floor'](Math['random']()*this['BOT_NAMES']['length'])];

},'getNonRepeatingRandomName':function(){
if(0x0<this['availableNameIndex']['length']){
randomIndex=Math['floor'](Math['random']()*this['availableNameIndex']['length']);
var _0x5a86b0=this['BOT_NAMES'][this['availableNameIndex'][randomIndex]];
return this['availableNameIndex']['splice'](randomIndex,0x1),_0x5a86b0;

}return this['NO_AVAILABLE_NAME'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x231dd,_0x4fed2c,_0x33f341){
this['parent'](_0x231dd,_0x4fed2c,_0x33f341),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x1821fb,_0x4a98c4,_0x3c13aa,_0x598612,_0x144e4c){
return _0x1821fb={
'x':_0x4a98c4,'y':_0x3c13aa,'width':_0x598612,'height':_0x144e4c,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x1821fb
},this['objects']['push'](_0x1821fb),_0x1821fb;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x3850c0=ig['system']['tick'];
_0x3850c0>0x1/0x3c&&(_0x3850c0=0x1/0x3c),this['updateLocalTween'](_0x3850c0),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4287a8){

}
},'addLocalDelayedCall':function(_0x535cbc,_0x139626){
this['addLocalTweenTo'](null,{

},_0x535cbc,this['easeNone'],0x0,_0x139626);

},'addLocalTweenTo':function(_0x20de9c,_0x1907f8,_0x1dfdcc,_0x7c76c5,_0x14f242,_0x32580a){
'undefined'==typeof _0x14f242&&(_0x14f242=0x0),'undefined'==typeof _0x7c76c5&&(_0x7c76c5=this['easeNone']),'undefined'==typeof _0x32580a&&(_0x32580a=null),_0x1dfdcc={
'obj':_0x20de9c,'endProperties':_0x1907f8,'duration':_0x1dfdcc,'easing':_0x7c76c5,'delay':_0x14f242,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x32580a
};
for(var _0x2680bb in _0x1907f8)Object['hasOwnProperty']['call'](_0x1907f8,_0x2680bb)&&(_0x1dfdcc['startProperties'][_0x2680bb]=_0x20de9c[_0x2680bb],_0x1dfdcc['deltaProperties'][_0x2680bb]=_0x1907f8[_0x2680bb]-_0x20de9c[_0x2680bb]);
this['localTweens']['push'](_0x1dfdcc);

},'updateLocalTween':function(_0x192199){
for(var _0x49bffe=0x0;
_0x49bffe<this['localTweens']['length'];
_0x49bffe++){
var _0x51e9f0=this['localTweens'][_0x49bffe];
if(0x0<_0x51e9f0['delay'])_0x51e9f0['delay']-=_0x192199;
else{
_0x51e9f0['elapsed']+=_0x192199;
for(var _0xd7d01d in _0x51e9f0['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x51e9f0['deltaProperties'],_0xd7d01d)){
var _0x10d0fb=_0x51e9f0['deltaProperties'][_0xd7d01d],_0x9f7726=_0x51e9f0['startProperties'][_0xd7d01d],_0x1701aa=_0x51e9f0['easing'],_0x115e4b=_0x51e9f0['elapsed']/_0x51e9f0['duration'];
0x1<_0x115e4b&&(_0x115e4b=0x1),_0x115e4b=_0x1701aa(_0x115e4b),_0x51e9f0['obj'][_0xd7d01d]=_0x9f7726+_0x10d0fb*_0x115e4b;

}if(_0x51e9f0['elapsed']>=_0x51e9f0['duration']&&(this['localTweens']['splice'](_0x49bffe,0x1),_0x49bffe--,_0x51e9f0['onComplete']))_0x51e9f0['onComplete']();

}
}
},'quadOut':function(_0x37a55f){
return-_0x37a55f*(_0x37a55f-0x2);

},'quartOut':function(_0x2693da){
return-(--_0x2693da*_0x2693da*_0x2693da*_0x2693da-0x1);

},'backOut':function(_0x509f77){
return(_0x509f77-=0x1)*_0x509f77*(2.70158*_0x509f77+1.70158)+0x1;

},'easeNone':function(_0x31cac4){
return _0x31cac4;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x1930c5=ig['system']['context'];
_0x1930c5['fillStyle']='#ffffff',_0x1930c5['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x1930c5=0x0;
_0x1930c5<this['objects']['length'];
_0x1930c5++){
var _0x2b5e65=this['objects'][_0x1930c5];
0x1<_0x2b5e65['alpha']&&(_0x2b5e65['alpha']=0x1);
if(0x0!=_0x2b5e65['scaleX']&&0x0!=_0x2b5e65['scaleY']&&0x0<_0x2b5e65['alpha'])this[_0x2b5e65['drawFunctionName']](_0x2b5e65);

}
}
},'drawLogoShield':function(_0x3abbd0){
this['logoCanvas']||(this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=0x2*Math['max'](ig['system']['width'],ig['system']['height']),this['logoCanvas']['height']=0x2*Math['max'](ig['system']['width'],ig['system']['height']));
var _0x57ed4f=this['logoCanvas']['getContext']('2d'),_0x200adf=_0x3abbd0['width']*_0x3abbd0['scaleX'],_0x24d0fc=_0x3abbd0['height']*_0x3abbd0['scaleY'],_0x16733c=0x0,_0x490d41=0x0;
_0x57ed4f['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x57ed4f['save'](),_0x57ed4f['fillStyle']='#e35026',_0x57ed4f['beginPath'](),_0x57ed4f['moveTo'](_0x16733c+0.06*_0x200adf,_0x490d41),_0x57ed4f['lineTo'](_0x16733c+0.94*_0x200adf,_0x490d41),_0x57ed4f['lineTo'](_0x16733c+0.86*_0x200adf,_0x490d41+0.89*_0x24d0fc),_0x57ed4f['lineTo'](_0x16733c+0.5*_0x200adf,_0x490d41+_0x24d0fc),_0x57ed4f['lineTo'](_0x16733c+0.14*_0x200adf,_0x490d41+0.89*_0x24d0fc),_0x57ed4f['closePath'](),_0x57ed4f['fill'](),_0x57ed4f['fillStyle']='#ee652b',_0x57ed4f['beginPath'](),_0x57ed4f['moveTo'](_0x16733c+0.5*_0x200adf,_0x490d41+0.07*_0x24d0fc),_0x57ed4f['lineTo'](_0x16733c+0.86*_0x200adf,_0x490d41+0.07*_0x24d0fc),_0x57ed4f['lineTo'](_0x16733c+0.79*_0x200adf,_0x490d41+0.84*_0x24d0fc),_0x57ed4f['lineTo'](_0x16733c+0.5*_0x200adf,_0x490d41+0.92*_0x24d0fc),_0x57ed4f['closePath'](),_0x57ed4f['fill'](),_0x57ed4f['restore'](),_0x16733c=ig['system']['width']/0x2+_0x3abbd0['x']-_0x200adf/0x2,_0x490d41=ig['system']['height']/0x2+_0x3abbd0['y']-_0x24d0fc/0x2,_0x57ed4f=ig['system']['context'],_0x57ed4f['globalAlpha']=_0x3abbd0['alpha'],_0x57ed4f['drawImage'](this['logoCanvas'],0x0,0x0,_0x200adf,_0x24d0fc,_0x16733c,_0x490d41,_0x200adf,_0x24d0fc),_0x57ed4f['globalAlpha']=0x1;

},'drawLetterM':function(_0x105326){
var _0x339500=ig['system']['context'],_0xb8e2f6=_0x105326['width']*_0x105326['scaleX'],_0x1f9a79=_0x105326['height']*_0x105326['scaleY'],_0x25e1d9=ig['system']['width']/0x2+_0x105326['x']-_0xb8e2f6/0x2,_0x12f9cb=ig['system']['height']/0x2+_0x105326['y']-_0x1f9a79/0x2;
_0x339500['save'](),_0x339500['globalAlpha']=_0x105326['alpha'],_0x339500['fillStyle']='#ffffff',_0x339500['beginPath'](),_0x339500['moveTo'](_0x25e1d9+0.25*_0xb8e2f6,_0x12f9cb+0.2*_0x1f9a79),_0x339500['lineTo'](_0x25e1d9+0.4*_0xb8e2f6,_0x12f9cb+0.2*_0x1f9a79),_0x339500['lineTo'](_0x25e1d9+0.5*_0xb8e2f6,_0x12f9cb+0.37*_0x1f9a79),_0x339500['lineTo'](_0x25e1d9+0.6*_0xb8e2f6,_0x12f9cb+0.2*_0x1f9a79),_0x339500['lineTo'](_0x25e1d9+0.75*_0xb8e2f6,_0x12f9cb+0.2*_0x1f9a79),_0x339500['lineTo'](_0x25e1d9+0.75*_0xb8e2f6,_0x12f9cb+0.7*_0x1f9a79),_0x339500['lineTo'](_0x25e1d9+0.6*_0xb8e2f6,_0x12f9cb+0.7*_0x1f9a79),_0x339500['lineTo'](_0x25e1d9+0.6*_0xb8e2f6,_0x12f9cb+0.45*_0x1f9a79),_0x339500['lineTo'](_0x25e1d9+0.5*_0xb8e2f6,_0x12f9cb+0.63*_0x1f9a79),_0x339500['lineTo'](_0x25e1d9+0.4*_0xb8e2f6,_0x12f9cb+0.45*_0x1f9a79),_0x339500['lineTo'](_0x25e1d9+0.4*_0xb8e2f6,_0x12f9cb+0.7*_0x1f9a79),_0x339500['lineTo'](_0x25e1d9+0.25*_0xb8e2f6,_0x12f9cb+0.7*_0x1f9a79),_0x339500['closePath'](),_0x339500['fill'](),_0x339500['globalAlpha']=0x1,_0x339500['restore']();

},'drawText':function(_0x28a400){
if(ig['splashLogoFontLoaded']){
var _0x1a5222=ig['system']['context'],_0x3495d7=_0x28a400['height']*_0x28a400['scaleY'],_0x149780=ig['system']['width']/0x2+_0x28a400['x'],_0x3555fd=ig['system']['height']/0x2+_0x28a400['y'];
_0x1a5222['save'](),_0x1a5222['globalAlpha']=_0x28a400['alpha'],_0x28a400=Math['round'](0x73/0x98*_0x3495d7);
var _0x4b7778=Math['round'](0x3e/0x98*_0x3495d7);
_0x1a5222['textAlign']='left',_0x1a5222['fillStyle']='#316198',_0x1a5222['font']=_0x28a400+'px\x20logofont',_0x1a5222_0x1a5222['font']=_0x4b7778+'px\x20logofont',_0x1a5222['fillText']('HTML5\x20gaming\x20solutions',_0x149780-0.02*_0x4b7778,_0x3555fd+_0x3495d7-0.1*_0x4b7778),_0x1a5222['globalAlpha']=0x1,_0x1a5222['restore']();

}
},'drawCover':function(_0x256753){
var _0x3d8d80=ig['system']['context'],_0x10ec41=ig['system']['width']/0x2+_0x256753['x'];
_0x3d8d80['save'](),_0x3d8d80['globalAlpha']=_0x256753['alpha'],_0x3d8d80['fillStyle']='#ffffff',_0x3d8d80['fillRect'](_0x10ec41-ig['system']['width'],0x0,ig['system']['width'],ig['system']['height']),_0x3d8d80['globalAlpha']=0x1,_0x3d8d80['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x283a36=function(_0xab2285,_0x6fe570){
document['addEventListener']?_0xab2285['addEventListener']('scroll',_0x6fe570,!0x1):_0xab2285['attachEvent']('scroll',_0x6fe570);

},_0x4688d7=function(_0xc74736){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0xc74736)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x22e1bf=function(_0x2a7597,_0x46e565){
_0x2a7597['a']['style']['cssText']='max-width:none;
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
font:'+_0x46e565+';
';

},_0x3ac3b9=function(_0x3b8320){
var _0x9ceda8=_0x3b8320['a']['offsetWidth'],_0xe4d583=_0x9ceda8+0x64;
return _0x3b8320['f']['style']['width']=_0xe4d583+'px',_0x3b8320['c']['scrollLeft']=_0xe4d583,_0x3b8320['b']['scrollLeft']=_0x3b8320['b']['scrollWidth']+0x64,_0x3b8320['g']!==_0x9ceda8?(_0x3b8320['g']=_0x9ceda8,!0x0):!0x1;

},_0x472574=function(_0xfd3536,_0x3e9338){
function _0x4c13cb(){
var _0x5e4f85=_0x35c19c;
_0x3ac3b9(_0x5e4f85)&&_0x5e4f85['a']['parentNode']&&_0x3e9338(_0x5e4f85['g']);

}var _0x35c19c=_0xfd3536;
_0x283a36(_0xfd3536['b'],_0x4c13cb),_0x283a36(_0xfd3536['c'],_0x4c13cb),_0x3ac3b9(_0xfd3536);

},_0x4286e8=function(_0x44e537,_0x1db55f){
var _0x5bfe7b=_0x1db55f||{

};
this['family']=_0x44e537,this['style']=_0x5bfe7b['style']||'normal',this['weight']=_0x5bfe7b['weight']||'normal',this['stretch']=_0x5bfe7b['stretch']||'normal';

},_0x19d494=function(){
return null===_0x2406f1&&(_0x2406f1=!!document['fonts']),_0x2406f1;

},_0x4d3030=function(){
if(null===_0xb76790){
var _0x954f1b=document['createElement']('div');
try{
_0x954f1b['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x4a7c67){

}_0xb76790=''!==_0x954f1b['style']['font'];

}return _0xb76790;

},_0x1b8871=function(_0x33decc,_0x1caff5){
return[_0x33decc['style'],_0x33decc['weight'],_0x4d3030()?_0x33decc['stretch']:'','100px',_0x1caff5]['join']('\x20');

},_0x1cff01=null,_0x58de10=null,_0xb76790=null,_0x2406f1=null;
_0x4286e8['prototype']['load']=function(_0x18be27,_0xae87c2){
var _0x1dc3eb=this,_0x313400=_0x18be27||'BESbswy',_0x2f35ae=0x0,_0x2a2a4d=_0xae87c2||0xbb8,_0x58446f=new Date()['getTime']();
return new Promise(function(_0x204b4f,_0x47ec04){
var _0x144c3c;
if(_0x144c3c=_0x19d494())null===_0x58de10&&(_0x19d494()&&/Apple/['test'](window['navigator']['vendor'])?(_0x144c3c=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x58de10=!!_0x144c3c&&0x25b>parseInt(_0x144c3c[0x1],0xa)):_0x58de10=!0x1),_0x144c3c=!_0x58de10;
if(_0x144c3c){
_0x144c3c=new Promise(function(_0x38afb4,_0x43464c){
function _0x319e8a(){
new Date()['getTime']()-_0x58446f>=_0x2a2a4d?_0x43464c(Error(''+_0x2a2a4d+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x1b8871(_0x1dc3eb,'\x22'+_0x1dc3eb['family']+'\x22'),_0x313400)['then'](function(_0x26af5a){
0x1<=_0x26af5a['length']?_0x38afb4():setTimeout(_0x319e8a,0x19);

},_0x43464c);

}_0x319e8a();

});
var _0x2add89=new Promise(function(_0xec53f9,_0x58863f){
_0x2f35ae=setTimeout(function(){
_0x58863f(Error(''+_0x2a2a4d+'ms\x20timeout\x20exceeded'));

},_0x2a2a4d);

});
Promise['race']([_0x2add89,_0x144c3c])['then'](function(){
clearTimeout(_0x2f35ae),_0x204b4f(_0x1dc3eb);

},_0x47ec04);

}else{
var _0x5db1ca=function(){
function _0x45d58b(){
var _0x1d682a;
if(_0x1d682a=-0x1!=_0x5d0952&&-0x1!=_0x213386||-0x1!=_0x5d0952&&-0x1!=_0x4b5758||-0x1!=_0x213386&&-0x1!=_0x4b5758)(_0x1d682a=_0x5d0952!=_0x213386&&_0x5d0952!=_0x4b5758&&_0x213386!=_0x4b5758)||(null===_0x1cff01&&(_0x1d682a=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x1cff01=!!_0x1d682a&&(0x218>parseInt(_0x1d682a[0x1],0xa)||0x218===parseInt(_0x1d682a[0x1],0xa)&&0xb>=parseInt(_0x1d682a[0x2],0xa))),_0x1d682a=_0x1cff01&&(_0x5d0952==_0xfaae6e&&_0x213386==_0xfaae6e&&_0x4b5758==_0xfaae6e||_0x5d0952==_0x673f1f&&_0x213386==_0x673f1f&&_0x4b5758==_0x673f1f||_0x5d0952==_0x13a686&&_0x213386==_0x13a686&&_0x4b5758==_0x13a686)),_0x1d682a=!_0x1d682a;
_0x1d682a&&(_0x1547a2['parentNode']&&_0x1547a2['parentNode']['removeChild'](_0x1547a2),clearTimeout(_0x2f35ae),_0x204b4f(_0x1dc3eb));

}function _0xff0258(){
if(new Date()['getTime']()-_0x58446f>=_0x2a2a4d)_0x1547a2['parentNode']&&_0x1547a2['parentNode']['removeChild'](_0x1547a2),_0x47ec04(Error(''+_0x2a2a4d+'ms\x20timeout\x20exceeded'));
else{
var _0x5ae332=document['hidden'];
if(!0x0===_0x5ae332||void 0x0===_0x5ae332)_0x5d0952=_0x21df0a['a']['offsetWidth'],_0x213386=_0x45b8ec['a']['offsetWidth'],_0x4b5758=_0x1b340e['a']['offsetWidth'],_0x45d58b();
_0x2f35ae=setTimeout(_0xff0258,0x32);

}
}var _0x21df0a=new _0x4688d7(_0x313400),_0x45b8ec=new _0x4688d7(_0x313400),_0x1b340e=new _0x4688d7(_0x313400),_0x5d0952=-0x1,_0x213386=-0x1,_0x4b5758=-0x1,_0xfaae6e=-0x1,_0x673f1f=-0x1,_0x13a686=-0x1,_0x1547a2=document['createElement']('div');
_0x1547a2['dir']='ltr',_0x22e1bf(_0x21df0a,_0x1b8871(_0x1dc3eb,'sans-serif')),_0x22e1bf(_0x45b8ec,_0x1b8871(_0x1dc3eb,'serif')),_0x22e1bf(_0x1b340e,_0x1b8871(_0x1dc3eb,'monospace')),_0x1547a2['appendChild'](_0x21df0a['a']),_0x1547a2['appendChild'](_0x45b8ec['a']),_0x1547a2['appendChild'](_0x1b340e['a']),document['body']['appendChild'](_0x1547a2),_0xfaae6e=_0x21df0a['a']['offsetWidth'],_0x673f1f=_0x45b8ec['a']['offsetWidth'],_0x13a686=_0x1b340e['a']['offsetWidth'],_0xff0258(),_0x472574(_0x21df0a,function(_0x58e829){
_0x5d0952=_0x58e829,_0x45d58b();

}),_0x22e1bf(_0x21df0a,_0x1b8871(_0x1dc3eb,'\x22'+_0x1dc3eb['family']+'\x22,sans-serif')),_0x472574(_0x45b8ec,function(_0x1fefaf){
_0x213386=_0x1fefaf,_0x45d58b();

}),_0x22e1bf(_0x45b8ec,_0x1b8871(_0x1dc3eb,'\x22'+_0x1dc3eb['family']+'\x22,serif')),_0x472574(_0x1b340e,function(_0x6b0efd){
_0x4b5758=_0x6b0efd,_0x45d58b();

}),_0x22e1bf(_0x1b340e,_0x1b8871(_0x1dc3eb,'\x22'+_0x1dc3eb['family']+'\x22,monospace'));

};
document['body']?_0x5db1ca():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x10c979(){
document['removeEventListener']('DOMContentLoaded',_0x10c979),_0x5db1ca();

}):document['attachEvent']('onreadystatechange',function _0x47a862(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x47a862),_0x5db1ca();

});

}
});

},'object'===typeof module?module['exports']=_0x4286e8:(window['FontFaceObserver']=_0x4286e8,window['FontFaceObserver']['prototype']['load']=_0x4286e8['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x4286e8=document['createElement']('style'),_0x4286e8['type']='text/css',_0x4286e8['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x4286e8),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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

}),ig['baked']=!0x0,ig['module']('game.entities.popups.settings')['requires']('impact.entity','game.entities.buttons.button-generic')['defines'](function(){
EntitySettings=ig['Entity']['extend']({
'init':function(_0x4a96ea,_0x7403ad,_0x27cdc8){
this['parent'](_0x4a96ea,_0x7403ad,_0x27cdc8),this['ctx']=ig['system']['context'],this['container']=ig['game']['images']['popup'],this['buttonResumeImage']=ig['game']['images']['buttonResume'],this['buttonOnImage']=ig['game']['images']['buttonBlank'],this['buttonOffImage']=ig['game']['images']['buttonOffBlank'],this['callback']=_0x27cdc8['callback'],this['callbackOkay']=this['callbackOkay']['bind'](this),this['callbackBGM']=this['callbackBGM']['bind'](this),this['callbackSFX']=this['callbackSFX']['bind'](this),this['animateInCompleted']=this['animateInCompleted']['bind'](this),this['animateOutCompleted']=this['animateOutCompleted']['bind'](this),this['zIndex']=ig['game']['entitiesZIndex']['Popup']+0xa,this['size']={
'x':this['container']['width'],'y':this['container']['height']
},this['containerPos']={
'x':0.5*ig['system']['width']-0.5*this['size']['x'],'y':0.5*ig['system']['height']-0.5*this['size']['y']
},this['alpha']=0x0,this['killed']=!0x1,this['bgmText']=_STRINGS['Settings']['BGM'],this['sfxText']=_STRINGS['Settings']['SFX'],this['textFormat']={
'align':'center','fontSize':0x28,'font':'40px\x20text-font','fillStyle':'#63d277','text':_STRINGS['Settings']['Header'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.5*this['size']['y']
},this['resize'](),this['buttonOkay']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonResumeImage'],'clickImage':null,'callback':this['callbackOkay'],'zIndex':this['zIndex']+0x2
}),this['buttonOkay']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonOkay']['size']['x'],this['buttonOkay']['pos']['y']=this['containerPos']['y']+0.84*this['size']['y']-0.5*this['buttonOkay']['size']['y'],this['buttonBGM']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':0x0!=ig['game']['load']('music')?this['buttonOnImage']:this['buttonOffImage'],'clickImage':null,'callback':this['callbackBGM'],'zIndex':this['zIndex']+0x3
}),this['buttonBGM']['addText']({
'text':this['bgmText'],'fontSize':0x1e,'font':'normal\x2030px\x20text-font','fillStyle':'#1e1f26'
}),this['buttonBGM']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonBGM']['size']['x'],this['buttonBGM']['pos']['y']=this['containerPos']['y']+0.33*this['size']['y']-0.5*this['buttonBGM']['size']['y'],this['buttonSFX']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':0x0!=ig['game']['load']('sound')?this['buttonOnImage']:this['buttonOffImage'],'clickImage':null,'callback':this['callbackSFX'],'zIndex':this['zIndex']+0x3
}),this['buttonSFX']['addText']({
'text':this['sfxText'],'fontSize':0x1e,'font':'normal\x2030px\x20text-font','fillStyle':'#1e1f26'
}),this['buttonSFX']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonBGM']['size']['x'],this['buttonSFX']['pos']['y']=this['containerPos']['y']+0.57*this['size']['y']-0.5*this['buttonBGM']['size']['y'],this['buttonOkay']['enable'](!0x1),this['buttonBGM']['enable'](!0x1),this['buttonSFX']['enable'](!0x1),this['updateBGMButtonText'](),this['updateSFXButtonText'](),ig['game']['sortEntitiesDeferred'](),this['animateIn']();

},'resize':function(){
this['gradient']=ig['system']['context']['createRadialGradient'](0.5*ig['system']['width'],0.5*ig['system']['height'],0.3*ig['system']['height'],0.5*ig['system']['width'],0.5*ig['system']['height'],ig['system']['height']),this['gradient']['addColorStop'](0x0,'rgba(0,\x200,\x200,\x200)'),this['gradient']['addColorStop'](0x1,'rgba(0,\x200,\x200,\x200.8)');

},'draw':function(){
this['killed']||(ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['fillStyle']=this['gradient'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['drawContainer'](ig['system']['context']),ig['system']['context']['globalAlpha']=0x1);

},'drawContainer':function(_0x4a0ff6){
var _0x3f6393=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
_0x4a0ff6['translate'](this['pos']['x']+this['containerPos']['x']+this['container']['width']/0x2,this['pos']['y']+this['containerPos']['y']+this['container']['height']/0x2),_0x4a0ff6['scale'](_0x3f6393,_0x3f6393),this['container']['draw'](-this['container']['width']/0x2,-this['container']['height']/0x2),this['drawText'](_0x3f6393),_0x4a0ff6['resetTransform']();

},'drawText':function(){
ig['system']['context']['save'](),ig['system']['context']['textAlign']=this['textFormat']['align'],ig['system']['context']['textBaseline']='middle',ig['system']['context']['font']=this['textFormat']['font'],ig['system']['context']['fillStyle']=this['textFormat']['fillStyle'],ig['system']['context']['lineWidth']=0x0,ig['system']['context']['fillText'](this['textFormat']['text'],0x0,-this['container']['height']/0x2+this['textFormat']['fontSize']+0xf),ig['system']['context']['restore']();

},'update':function(){
this['parent'](),this['containerPos']={
'x':0.5*ig['system']['width']-0.5*this['size']['x'],'y':0.5*ig['system']['height']-0.5*this['size']['y']
},this['textFormat']['x']=this['containerPos']['x']+0.5*this['size']['x'],this['textFormat']['y']=this['containerPos']['y']+0.5*this['size']['y'],this['killed']||(this['updateButton'](),this['buttonOkay']['offsetY']=this['pos']['y'],this['buttonBGM']['offsetY']=this['pos']['y'],this['buttonSFX']['offsetY']=this['pos']['y'],this['buttonOkay']['alpha']=this['alpha'],this['buttonBGM']['alpha']=this['alpha'],this['buttonSFX']['alpha']=this['alpha']);

},'updateButton':function(){
var _0x11dca1=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
this['buttonOkay']['updateButtonScaling'](_0x11dca1,_0x11dca1),this['buttonBGM']['updateButtonScaling'](_0x11dca1,_0x11dca1),this['buttonSFX']['updateButtonScaling'](_0x11dca1,_0x11dca1);
var _0x142f47=ig['system']['height']/0x2;
this['buttonOkay']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonOkay']['size']['x'],this['buttonOkay']['pos']['y']=_0x142f47+0x7d*_0x11dca1,this['buttonBGM']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonBGM']['size']['x'],this['buttonBGM']['pos']['y']=_0x142f47-0x5a*_0x11dca1,this['buttonSFX']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonBGM']['size']['x'],this['buttonSFX']['pos']['y']=this['buttonBGM']['pos']['y']+0x6e*_0x11dca1;

},'callbackOkay':function(){
this['disableButtons'](),this['animateOut']();

},'callbackBGM':function(){
this['updateBGM']();

},'callbackSFX':function(){
this['updateSFX']();

},'updateBGM':function(){
var _0x46832c;
_0x46832c=0x0!=ig['game']['load']('music')?0x0:0.8,ig['game']['save']('music',_0x46832c),ig['soundHandler']['bgmPlayer']['volume'](_0x46832c),this['updateBGMButtonText']();

},'updateSFX':function(){
var _0x3c70ab;
_0x3c70ab=0x0!=ig['game']['load']('sound')?0x0:0.8,ig['game']['save']('sound',_0x3c70ab),ig['soundHandler']['sfxPlayer']['volume'](_0x3c70ab),this['updateSFXButtonText']();

},'updateBGMButtonText':function(){
0x0!=ig['game']['load']('music')?(this['buttonBGM']['updateText'](this['bgmText']['replace']('%i',_STRINGS['Settings']['On'])),this['buttonBGM']['idleImage']=this['buttonOffImage']):(this['buttonBGM']['updateText'](this['bgmText']['replace']('%i',_STRINGS['Settings']['Off'])),this['buttonBGM']['idleImage']=this['buttonOnImage']);

},'updateSFXButtonText':function(){
0x0!=ig['game']['load']('sound')?(this['buttonSFX']['updateText'](this['sfxText']['replace']('%i',_STRINGS['Settings']['On'])),this['buttonSFX']['idleImage']=this['buttonOffImage']):(this['buttonSFX']['updateText'](this['sfxText']['replace']('%i',_STRINGS['Settings']['Off'])),this['buttonSFX']['idleImage']=this['buttonOnImage']);

},'animateIn':function(){
ig['soundHandler']['sfxPlayer']['play']('popupSwing'),this['pos']['y']=0x64,this['tween']({
'pos':{
'x':0x0,'y':0x0
},'alpha':0x1
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateInCompleted']
})['start']();

},'animateInCompleted':function(){
this['enableButtons']();

},'enableButtons':function(){
this['buttonOkay']['enable'](!0x0),this['buttonBGM']['enable'](!0x0),this['buttonSFX']['enable'](!0x0);

},'disableButtons':function(){
this['buttonOkay']['enable'](!0x1),this['buttonBGM']['enable'](!0x1),this['buttonSFX']['enable'](!0x1);

},'animateOut':function(){
ig['soundHandler']['sfxPlayer']['play']('popupSwing'),this['tween']({
'pos':{
'x':0x0,'y':0x64
},'alpha':0x0
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOutCompleted']
})['start']();

},'animateOutCompleted':function(){
this['callback']();

},'kill':function(){
this['killed']=!0x0,this['buttonOkay']['kill'](),this['buttonOkay']=null,this['buttonBGM']['kill'](),this['buttonBGM']=null,this['buttonSFX']['kill'](),this['animateOutCompleted']=this['animateInCompleted']=this['callbackOkay']=this['callback']=this['containerPos']=this['buttonSFX']=null,this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.title-controller')['requires']('impact.entity','game.entities.buttons.button-generic','game.entities.buttons.button-more-games','game.entities.popups.settings')['defines'](function(){
EntityTitleController=ig['Entity']['extend']({
'init':function(_0x480160,_0x2c3115,_0x33a641){
this['parent'](_0x480160,_0x2c3115,_0x33a641),this['titleLogo']=ig['game']['images']['titleLogo'],this['titleBackground']=ig['game']['images']['titleBackground'],this['titleLoading']=ig['game']['images']['titleLoading'],this['loadingBar']=ig['game']['images']['loadingBar'],this['buttonIdleImage']=ig['game']['images']['buttonBlank296x105'],this['buttonExpand']=ig['game']['images']['buttonExpand'],this['buttonShrink']=ig['game']['images']['buttonShrink'],this['buttonSettingsImage']=ig['game']['images']['buttonSettings'],this['buttonMoreGamesImage']=ig['game']['images']['buttonMoreGames'],this['zIndex']=ig['game']['entitiesZIndex']['Controller'],this['continueAnimatIn1']=this['continueAnimatIn1']['bind'](this),this['continueAnimatIn2']=this['continueAnimatIn2']['bind'](this),this['callbackPlay']=this['callbackPlay']['bind'](this),this['callbackSettings']=this['callbackSettings']['bind'](this),this['continueAnimatOut1']=this['continueAnimatOut1']['bind'](this),this['continueAnimatOut2']=this['continueAnimatOut2']['bind'](this),this['continueAnimatOut3']=this['continueAnimatOut3']['bind'](this),this['callbackRemoveSettings']=this['callbackRemoveSettings']['bind'](this),this['titleLogoPos']={
'x':0.34*ig['system']['width'],'y':0.24*ig['system']['height']-0.5*this['titleLogo']['height']
},this['titleLogoAlpha']=0x0,this['loadingBarAlpha']=0x1,this['trackRotation']=-0xa,this['gridAlpha']=0x0,this['buttonPlay']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonIdleImage'],'clickImage':null,'callback':this['callbackPlay'],'zIndex':this['zIndex']+0x3
}),this['buttonPlay']['pos']['x']=0.34*ig['system']['width']-0.5*this['buttonPlay']['size']['x'],this['buttonPlay']['pos']['y']=0.5*ig['system']['height']-0.5*this['buttonPlay']['size']['y'],this['buttonPlay']['alpha']=0x0,this['buttonPlay']['offsetY']=0x64,this['buttonPlay']['addText']({
'text':_STRINGS['Title']['Play'],'fillStyle':'#63d277'
}),this['buttonPlay']['enable'](!0x1),this['buttonSettings']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonSettingsImage'],'clickImage':null,'callback':this['callbackSettings'],'zIndex':this['zIndex']+0x3
}),this['buttonSettings']['pos']['x']=ig['system']['width']-(this['buttonSettings']['size']['x']/0x2+0xa),this['buttonSettings']['pos']['y']=-0x50,this['buttonSettings']['alpha']=0x0,this['buttonSettings']['offsetY']=0x64,this['buttonSettings']['enable'](!0x1),this['resize'](),this['buttonFullscreen']=ig['game']['spawnEntity'](ig['FullscreenButton'],0x14,0x14,{
'enterImage':this['buttonExpand'],'exitImage':this['buttonShrink']
}),this['buttonFullscreen']['alpha']=0x0,this['titleLoadingPos']={
'x':0.5*ig['system']['width']-0.5*this['titleLoading']['width'],'y':0.4*ig['system']['height']-0.5*this['titleLoading']['height']
},this['loadingBarPos']={
'x':0.5*ig['system']['width']-0.5*this['loadingBar']['width'],'y':0.7*ig['system']['height']-0.5*this['loadingBar']['height']
},_SETTINGS['MoreGames']['Enabled']&&(this['buttonMoreGames']=ig['game']['spawnEntity'](EntityButtonMoreGames,0.34*ig['system']['width'],0.7*ig['system']['height'],{
'idleImage':this['buttonMoreGamesImage'],'clickImage':null,'zIndex':this['zIndex']+0x3
}),this['buttonMoreGames']['pos']['x']=0x14,this['buttonMoreGames']['pos']['y']=0x0,this['buttonMoreGames']['alpha']=0x0,this['buttonMoreGames']['enable'](!0x1),this['buttonMoreGames']['clickableLayer']['updateElement'](),setTimeout(function(){
ig['sizeHandler']['resize']();

},0x1f4)),this['titleLogoDrawHandler']=new ig['ImageHandler']({
'image':this['titleLogo'],'scalePoints':{
'x':0x204,'y':0x1e0
},'zIndex':this['zIndex'],'scale':0.75
}),ig['game']['gameEnded']=!0x1;

},'resize':function(){

},'ready':function(){
this['parent'](),ig['game']['firstLoad']&&!_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&!_SETTINGS['Branding']['Splash']['Enabled']?(ig['game']['firstLoad']=!0x1,this['animateIn']()):(this['titleLogoAlpha']=this['loadingBarAlpha']=0x0,this['alternateAnimateIn']());

},'update':function(){
this['parent'](),this['updateElements']();

},'isTweening':!0x0,'updateElements':function(){
this['titleLoadingPos']={
'x':0.5*ig['system']['width']-0.5*this['titleLoading']['width'],'y':0.4*ig['system']['height']-0.5*this['titleLoading']['height']
},this['loadingBarPos']={
'x':0.5*ig['system']['width']-0.5*this['loadingBar']['width'],'y':0.7*ig['system']['height']-0.5*this['loadingBar']['height']
},this['titleLogoPos']={
'x':0.34*ig['system']['width'],'y':0.4*ig['system']['height']-0.5*this['titleLogo']['height']
};
var _0x578ff7=0.34*ig['system']['width']-0.5*this['buttonPlay']['size']['x'];
1.7<ig['responsive']['scaleY']&&(this['titleLogoPos']['x']=ig['system']['width']/0x2,this['titleLogoPos']['y']=0.25*ig['system']['height']-0.5*this['titleLogo']['height'],_0x578ff7=0.5*ig['system']['width']-0.5*this['buttonPlay']['size']['x']);
var _0x1dd05a=0x3<ig['responsive']['scaleY']?0x3:ig['responsive']['scaleY']-0.2;
this['buttonPlay']['updateButtonScaling'](_0x1dd05a,_0x1dd05a),this['buttonPlay']['pos']['x']=_0x578ff7,this['buttonPlay']['pos']['y']=0.5*ig['system']['height'],_0x1dd05a=0x2<ig['responsive']['scaleY']?1.7:ig['responsive']['scaleY']-0.3,this['buttonSettings']['updateButtonScaling'](_0x1dd05a,_0x1dd05a),this['buttonSettings']['pos']['x']=ig['system']['width']-(this['buttonSettings']['size']['x']+0xa),this['buttonFullscreen']['updateButtonScaling'](_0x1dd05a,_0x1dd05a),!0x0==_SETTINGS['MoreGames']['Enabled']&&(this['buttonMoreGames']['updateButtonScaling'](_0x1dd05a,_0x1dd05a),this['buttonMoreGames']['pos']['y']=this['buttonFullscreen']['pos']['y']+this['buttonFullscreen']['size']['y']+0xa,this['buttonMoreGames']['clickableLayer']['updateElement']());

},'draw':function(){
this['parent'](),this['drawBackground'](ig['system']['context']),ig['system']['context']['globalAlpha']=0x1-this['titleLogoAlpha'],0x0<this['loadingBarAlpha']&&(ig['system']['context']['globalAlpha']=this['loadingBarAlpha'],ig['system']['context']['globalAlpha']=0x1),ig['system']['context']['globalAlpha']=this['titleLogoAlpha'],this['drawTitle'](ig['system']['context']),ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['globalAlpha']=this['gridAlpha'],ig['system']['context']['fillStyle']=this['grd'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'isSettingShow':!0x1,'drawTitle':function(_0x22409a){
if(!0x0!=this['isSettingShow']){
_0x22409a['save']();
var _0x395f22=1.5<ig['responsive']['scaleY']?0x1+ig['responsive']['scaleY']-1.7:0.8;
1.9<_0x395f22&&(_0x395f22=1.9),_0x22409a['translate'](this['titleLogoPos']['x'],this['titleLogoPos']['y']),_0x22409a['scale'](_0x395f22,_0x395f22),this['titleLogo']['draw'](-this['titleLogo']['width']/0x2,0x0),_0x22409a['restore']();

}
},'drawBackground':function(_0x103234){
_0x103234['save']();
var _0x1bfc77=ig['system']['height']/this['titleBackground']['height'],_0x58b7d3=this['titleBackground']['width']*_0x1bfc77;
h=this['titleBackground']['height']*_0x1bfc77,x=0.4*_0x58b7d3>ig['system']['width']?ig['system']['width']/0x2-0x3ca*_0x1bfc77:ig['system']['width']-_0x58b7d3,y=0x0,_0x58b7d3<ig['system']['width']?(_0x1bfc77=ig['system']['width']/this['titleBackground']['width'],_0x58b7d3=this['titleBackground']['width']*_0x1bfc77,h=this['titleBackground']['height']*_0x1bfc77,x=ig['system']['width']-_0x58b7d3,y=ig['system']['height']<h/0x2?-h/0x2:ig['system']['height']-h):0.2*_0x58b7d3>ig['system']['width']&&(x=ig['system']['width']/0x2-0x3d4*_0x1bfc77),_0x103234['drawImage'](this['titleBackground']['data'],x,y,_0x58b7d3,h),_0x103234['restore']();

},'setButtonsVisible':function(_0x3fe16a){
this['buttonPlay']['isVisible']=_0x3fe16a,this['buttonSettings']['isVisible']=_0x3fe16a,_SETTINGS['MoreGames']['Enabled']&&(this['buttonMoreGames']['isVisible']=_0x3fe16a),_0x3fe16a?(this['buttonFullscreen']['show'](),_SETTINGS['MoreGames']['Enabled']&&this['buttonMoreGames']['show']()):(this['buttonFullscreen']['hide'](),_SETTINGS['MoreGames']['Enabled']&&this['buttonMoreGames']['hide']());

},'enableButtons':function(){
this['buttonPlay']['enable'](!0x0),this['buttonSettings']['enable'](!0x0),_SETTINGS['MoreGames']['Enabled']&&this['buttonMoreGames']['enable'](!0x0),this['isTweening']=!0x1;

},'disableButtons':function(){
this['buttonPlay']['enable'](!0x1),this['buttonSettings']['enable'](!0x1),_SETTINGS['MoreGames']['Enabled']&&this['buttonMoreGames']['enable'](!0x1);

},'animateIn':function(){
this['isTweening']=!0x0,this['animationTween']=this['tween']({
'loadingBarAlpha':0x0,'titleLogoAlpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueAnimatIn1']
}),this['animationTween']['start']();

},'alternateAnimateIn':function(){
this['isTweening']=!0x0,this['animationTween']=this['tween']({
'titleLogoAlpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueAnimatIn1']
}),this['animationTween']['start']();

},'continueAnimatIn1':function(){
this['buttonPlay']['pos']['y']+=0x64,this['buttonSettings']['pos']['y']+=0x64,this['animateButtonPlay'](),this['animateButtonFullScreen'](),this['tween']({

},0.1,{
'onComplete':this['animateButtonSettings']['bind'](this)
})['start'](),_SETTINGS['MoreGames']['Enabled']&&(this['buttonMoreGames']['pos']['y']+=0x64,this['tween']({

},0.2,{
'onComplete':this['animateButtonMoreGames']['bind'](this)
})['start']());

},'continueAnimatIn2':function(){
this['enableButtons']();

},'animateButtonFullScreen':function(){
this['buttonFullscreen']['tween']({
'alpha':0x1
},0.5,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut']
})['start']();

},'animateButtonPlay':function(){
this['animateButtonIn'](this['buttonPlay']);

},'animateButtonSettings':function(){
this['animateButtonIn'](this['buttonSettings'],_SETTINGS['MoreGames']['Enabled']?null:this['continueAnimatIn2']);

},'animateButtonMoreGames':function(){
this['animateButtonIn'](this['buttonMoreGames'],this['continueAnimatIn2']);

},'animateOut':function(){
ig['soundHandler']['sfxPlayer']['play']('screenSwoosh'),this['animationTween']=this['tween']({
'titleLogoAlpha':0x0
},0.6,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut']
}),this['animationTween']['start'](),this['buttonFullscreen']['tween']({
'alpha':0x0
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut']
})['start'](),this['animateButtonOut'](this['buttonPlay']),this['animateButtonOut'](this['buttonSettings']),_SETTINGS['MoreGames']['Enabled']&&this['animateButtonOut'](this['buttonMoreGames']),this['continueAnimatOut1']();

},'continueAnimatOut1':function(){
this['animationTween']=this['tween']({
'gridAlpha':0x1
},0.6,{
'onComplete':this['continueAnimatOut2']
}),this['animationTween']['start']();

},'continueAnimatOut2':function(){
this['animationTween']=this['tween']({

},0.3,{
'onComplete':this['continueAnimatOut3']
}),this['animationTween']['start']();

},'continueAnimatOut3':function(){
ig['game']['director']['nextLevel']();

},'animateButtonIn':function(_0x318477,_0x58e5d7){
this['animateButton'](_0x318477,_0x58e5d7,0x1,0x0);

},'animateButtonOut':function(_0x1e7299,_0x275d13){
this['animateButton'](_0x1e7299,_0x275d13,0x0,0x64);

},'animateButton':function(_0x4efcf9,_0x5df56e,_0x4acd90,_0x25c69d){
ig['soundHandler']['sfxPlayer']['play']('buttonSwoosh'),_0x4efcf9['tween']({
'alpha':_0x4acd90,'offsetY':_0x25c69d
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':_0x5df56e
})['start']();

},'initNextLevel':function(){
ig['game']['director']['nextLevel']();

},'callbackPlay':function(){
this['animateOut'](),this['disableButtons']();

},'callbackSettings':function(){
this['disableButtons'](),this['popupSettings']=ig['game']['spawnEntity'](EntitySettings,0x0,0x0,{
'callback':this['callbackRemoveSettings']
}),this['setButtonsVisible'](!0x1),this['isSettingShow']=!0x0;

},'callbackRemoveSettings':function(){
this['popupSettings']['kill'](),this['popupSettings']=null,this['setButtonsVisible'](!0x0),this['enableButtons'](),this['isSettingShow']=!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.title')['requires']('impact.image','game.entities.controllers.title-controller','game.entities.pointer')['defines'](function(){
LevelTitle={
'entities':[{
'type':'EntityTitleController','x':0x29c,'y':0xe0
},{
'type':'EntityPointer','x':0x218,'y':0xc8
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.slider')['requires']('impact.entity')['defines'](function(){
EntitySlider=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'layer':0x0,'isClicked':!0x1,'enabled':!0x0,'withText':!0x1,'isNotControls':!0x0,'isOver':!0x1,'scale':{
'x':0x1,'y':0x1
},'alpha':0x1,'ignorePause':!0x0,'init':function(_0x34202d,_0x123c28,_0x2e084b){
this['parent'](_0x34202d,_0x123c28,_0x2e084b),this['size']['x']=_0x2e084b['width'],this['size']['y']=_0x2e084b['height'],this['zIndex']=_0x2e084b['zIndex'],this['fillPercent']=_0x2e084b['percent'],this['callbackFillPercentUpdated']=_0x2e084b['callbackFillPercentUpdated'],this['layer']=ig['game']['currentLayer'],this['mainCircle']={
'radius':0.5*this['size']['y'],'x':0.5*this['size']['y'],'y':0.5*this['size']['y'],'fill':'#0026FF'
},this['rect']={
'x':this['mainCircle']['radius'],'y':0.1*this['size']['y'],'width':this['size']['x']-0x2*this['mainCircle']['radius'],'height':0.8*this['size']['y'],'fill':'#007F0E'
},this['leftCircle']={
'x':this['rect']['x'],'y':0.5*this['size']['y'],'radius':0.8*this['mainCircle']['radius'],'fill':'#007F0E'
},this['rightCircle']={
'x':this['rect']['x']+this['rect']['width'],'y':0.5*this['size']['y'],'radius':0.8*this['mainCircle']['radius'],'fill':'#007F0E'
},this['mainCircle']['minX']=this['leftCircle']['x'],this['mainCircle']['maxX']=this['rightCircle']['x'],this['clickPos']={
'x':0x0,'y':0x0
},this['prevClickPos']={
'x':0x0,'y':0x0
},this['mainCircle']['x']=this['mainCircle']['minX']+(this['mainCircle']['maxX']-this['mainCircle']['minX'])*this['fillPercent'],this['enableSlider']=!0x1,this['disableSlider']['bind'](this),window['addEventListener']('mouseout',this['disableSlider']);

},'disableSlider':function(){
this['enableSlider']&&(this['enableSlider']=!0x1,this['callbackUpdateSliderVal']());

},'ready':function(){
this['parent'](),this['pointer']=ig['game']['getEntitiesByType']('EntityPointer')[0x0],this['clickTime']=ig['system']['clock']['delta']();

},'clicked':function(){
var _0x1153ec=this['clickTime'];
this['clickTime']=ig['system']['clock']['delta'](),!(0.1>this['clickTime']-_0x1153ec)&&this['enabled']&&ig['game']['currentLayer']==this['layer']&&(this['enableSlider']=this['isClicked']=!0x0,this['updateSliderPos']());

},'updateSliderPos':function(){
this['clickPos']['x']=this['pointer']['pos']['x']-this['pos']['x'],this['clickPos']['x']<this['mainCircle']['minX']?this['clickPos']['x']=this['mainCircle']['minX']:this['clickPos']['x']>this['mainCircle']['maxX']&&(this['clickPos']['x']=this['mainCircle']['maxX']),this['clickPos']['x']!=this['prevClickPos']['x']&&(this['prevClickPos']['x']=this['clickPos']['x'],this['fillPercent']=(this['clickPos']['x']-this['mainCircle']['minX'])/(this['mainCircle']['maxX']-this['mainCircle']['minX']),this['mainCircle']['x']=this['clickPos']['x'],this['callbackFillPercentUpdated'](this['fillPercent']));

},'clicking':function(){

},'released':function(){
this['isClicked']&&this['enabled']&&(this['enableSlider']=this['isClicked']=!0x1,ig['domHandler']['getElementById']('#canvas')['css']('cursor','default'));

},'leave':function(){
this['enabled']&&(this['isOver']=this['isClicked']=!0x1,ig['domHandler']['getElementById']('#canvas')['css']('cursor','default'));

},'over':function(){
ig['game']['currentLayer']==this['layer']&&this['enabled']&&(ig['domHandler']['getElementById']('#canvas')['css']('cursor','pointer'),this['isOver']=!0x0);

},'update':function(){
this['_killed']||(this['parent'](),ig['input']['state']('click')&&this['enableSlider']?this['updateSliderPos']():this['enableSlider']&&this['disableSlider']());

},'draw':function(){
this['parent']();
var _0x24f629=ig['system']['context'];
_0x24f629['save'](),_0x24f629['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()),ig['system']['getDrawPos'](this['pos']['y']['round']())),ig['system']['context']['fillStyle']='#000000',ig['system']['context']['strokeStyle']=this['rect']['fill'],ig['system']['context']['lineWidth']=0x2,ig['system']['context']['beginPath'](),ig['system']['context']['arc'](this['leftCircle']['x'],this['leftCircle']['y'],this['leftCircle']['radius'],0.5*Math['PI'],1.5*Math['PI']),ig['system']['context']['rect'](this['rect']['x'],this['rect']['y'],this['rect']['width'],this['rect']['height']),ig['system']['context']['arc'](this['rightCircle']['x'],this['rightCircle']['y'],this['rightCircle']['radius'],1.5*Math['PI'],2.5*Math['PI']),ig['system']['context']['stroke'](),ig['system']['context']['fill'](),ig['system']['context']['fillStyle']=this['rect']['fill'],ig['system']['context']['beginPath'](),ig['system']['context']['arc'](this['leftCircle']['x'],this['leftCircle']['y'],this['leftCircle']['radius'],0.5*Math['PI'],1.5*Math['PI']),ig['system']['context']['rect'](this['rect']['x'],this['rect']['y'],this['rect']['width']*this['fillPercent'],this['rect']['height']),ig['system']['context']['fill'](),ig['system']['context']['beginPath'](),ig['system']['context']['fillStyle']=this['mainCircle']['fill'],ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['arc'](this['mainCircle']['x'],this['mainCircle']['y'],this['mainCircle']['radius'],0x0,0x2*Math['PI']),ig['system']['context']['stroke'](),ig['system']['context']['fill'](),_0x24f629['restore']();

},'enable':function(_0x3d79e4){
if(!this['enabled']||!_0x3d79e4)this['enabled']=_0x3d79e4,this['isOver']=!0x1;

},'setToUnclickable':function(){
this['type']=ig['Entity']['TYPE']['NONE'];

},'setToClickable':function(){
this['type']=ig['Entity']['TYPE']['A'];

},'kill':function(){
this['parent'](),window['removeEventListener']('mouseout',this['disableSlider']),this['killed']=!0x0,this['tweenScale']&&this['tweenScale']['stop'](),this['layer']=this['size']=this['currentImage']=this['clickImage']=this['idleImage']=this['callback']=this['tweenScale']=null;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.debug-slider')['requires']('impact.entity','game.entities.buttons.slider')['defines'](function(){
EntityDebugSlider=ig['Entity']['extend']({
'init':function(_0x1ede65,_0x1ac8d0,_0x514ab3){
this['parent'](_0x1ede65,_0x1ac8d0,_0x514ab3),this['zIndex']=ig['game']['entitiesZIndex']['Debug']+0x1,this['text']=_0x514ab3['text'],this['minVal']=_0x514ab3['minVal'],this['maxVal']=_0x514ab3['maxVal'],this['currentVal']=_0x514ab3['initValue'],this['range']=this['maxVal']-this['minVal'],this['callbackUpdateDebugVal']=_0x514ab3['callbackUpdateDebugVal'],this['callbackFillPercentUpdated']=this['callbackFillPercentUpdated']['bind'](this),this['callbackUpdateSliderVal']=this['callbackUpdateSliderVal']['bind'](this),this['slider']=ig['game']['spawnEntity'](EntitySlider,this['pos']['x']+0x64,this['pos']['y'],{
'width':0xbe,'height':0x12,'zIndex':this['zIndex']+0x1,'percent':(this['currentVal']-this['minVal'])/(this['maxVal']-this['minVal']),'callbackFillPercentUpdated':this['callbackFillPercentUpdated'],'callbackUpdateSliderVal':this['callbackUpdateSliderVal']
}),this['textFormat']={
'align':'center','font':'10px\x20archivo-black','fillStyle':'#00ff00','text':this['text'],'x':0x32,'y':0x4
},this['textFormatVal']={
'align':'center','font':'10px\x20archivo-black','fillStyle':'#00ff00','text':'('+this['currentVal']+')','x':0x32,'y':0x14
},this['callbackUpdateSliderVal']();

},'update':function(){
this['parent']();

},'draw':function(){
this['parent'](),ig['system']['context']['save'](),ig['system']['context']['translate'](this['textFormat']['x']+this['pos']['x'],this['textFormat']['y']+this['pos']['y']),ig['system']['context']['textAlign']=this['textFormat']['align'],ig['system']['context']['font']=this['textFormat']['font'],ig['system']['context']['fillStyle']=this['textFormat']['fillStyle'],ig['system']['context']['fillText'](this['textFormat']['text'],0x0,0x0),ig['system']['context']['restore'](),ig['system']['context']['save'](),ig['system']['context']['translate'](this['textFormatVal']['x']+this['pos']['x'],this['textFormatVal']['y']+this['pos']['y']),ig['system']['context']['textAlign']=this['textFormatVal']['align'],ig['system']['context']['font']=this['textFormatVal']['font'],ig['system']['context']['fillStyle']=this['textFormatVal']['fillStyle'],ig['system']['context']['fillText'](this['textFormatVal']['text'],0x0,0x0),ig['system']['context']['restore']();

},'callbackFillPercentUpdated':function(_0x4fcbe9){
this['currentVal']=Math['floor'](_0x4fcbe9*this['range'])+this['minVal'],this['textFormatVal']['text']='('+this['currentVal']+')';

},'callbackUpdateSliderVal':function(){
this['callbackUpdateDebugVal'](this['currentVal']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.debug-control')['requires']('impact.entity','game.entities.buttons.debug-slider')['defines'](function(){
EntityDebugControl=ig['Entity']['extend']({
'init':function(_0x24aacb,_0x5376d9,_0x415d70){
this['parent'](_0x24aacb,_0x5376d9,_0x415d70),this['zIndex']=ig['game']['entitiesZIndex']['Debug'],this['road']=_0x415d70['road'],this['callbackDebugUpdateRoadWidth']=_0x415d70['callbackDebugUpdateRoadWidth'],this['callbackDebugUpdateCameraHeight']=_0x415d70['callbackDebugUpdateCameraHeight'],this['callbackDebugUpdateDrawDistance']=_0x415d70['callbackDebugUpdateDrawDistance'],this['callbackDebugUpdateFieldOfView']=_0x415d70['callbackDebugUpdateFieldOfView'],this['callbackDebugUpdateFogDensity']=_0x415d70['callbackDebugUpdateFogDensity'],this['callbackUpdateSlider1Val']=this['callbackUpdateSlider1Val']['bind'](this),this['callbackUpdateSlider2Val']=this['callbackUpdateSlider2Val']['bind'](this),this['callbackUpdateSlider3Val']=this['callbackUpdateSlider3Val']['bind'](this),this['callbackUpdateSlider4Val']=this['callbackUpdateSlider4Val']['bind'](this),this['callbackUpdateSlider5Val']=this['callbackUpdateSlider5Val']['bind'](this),this['slider1']=ig['game']['spawnEntity'](EntityDebugSlider,0x0,0x1e,{
'text':'Road\x20Width','minVal':0x1f4,'maxVal':0xbb8,'initValue':this['road']['roadWidth'],'callbackUpdateDebugVal':this['callbackUpdateSlider1Val']
}),this['slider2']=ig['game']['spawnEntity'](EntityDebugSlider,0x0,0x46,{
'text':'Camera\x20Height','minVal':0x1f4,'maxVal':0x1388,'initValue':this['road']['cameraHeight'],'callbackUpdateDebugVal':this['callbackUpdateSlider2Val']
}),this['slider3']=ig['game']['spawnEntity'](EntityDebugSlider,0x0,0x6e,{
'text':'Draw\x20Distance','minVal':0x64,'maxVal':0x1f4,'initValue':this['road']['drawDistance'],'callbackUpdateDebugVal':this['callbackUpdateSlider3Val']
}),this['slider4']=ig['game']['spawnEntity'](EntityDebugSlider,0x0,0x96,{
'text':'Field\x20of\x20View','minVal':0x50,'maxVal':0x8c,'initValue':this['road']['fieldOfView'],'callbackUpdateDebugVal':this['callbackUpdateSlider4Val']
}),this['slider5']=ig['game']['spawnEntity'](EntityDebugSlider,0x0,0xbe,{
'text':'Fog','minVal':0x0,'maxVal':0x32,'initValue':this['road']['fogDensity'],'callbackUpdateDebugVal':this['callbackUpdateSlider5Val']
}),this['textFormat']={
'align':'left','font':'12px\x20archivo-black','fillStyle':'#00ff00','text':'DEBUG','x':0x4,'y':0xe
};

},'clicked':function(){
console['log']('clicked');

},'clicking':function(){
console['log']('clicking');

},'update':function(){
this['parent']();

},'draw':function(){
this['parent'](),ig['system']['context']['strokeStyle']='#00ff00',ig['system']['context']['lineWidth']=0x1,ig['system']['context']['strokeRect'](0x0,0x0,0x12c,0xf0),ig['system']['context']['fillStyle']='#00000055',ig['system']['context']['fillRect'](0x0,0x0,0x12c,0xf0),ig['system']['context']['save'](),ig['system']['context']['translate'](this['textFormat']['x'],this['textFormat']['y']),ig['system']['context']['textAlign']=this['textFormat']['align'],ig['system']['context']['font']=this['textFormat']['font'],ig['system']['context']['fillStyle']=this['textFormat']['fillStyle'],ig['system']['context']['fillText'](this['textFormat']['text'],0x0,0x0),ig['system']['context']['restore']();

},'callbackUpdateSlider1Val':function(_0x27ca67){
this['callbackDebugUpdateRoadWidth'](_0x27ca67);

},'callbackUpdateSlider2Val':function(_0x5df5b1){
this['callbackDebugUpdateCameraHeight'](_0x5df5b1);

},'callbackUpdateSlider3Val':function(_0x1017ba){
this['callbackDebugUpdateDrawDistance'](_0x1017ba);

},'callbackUpdateSlider4Val':function(_0x403c06){
this['callbackDebugUpdateFieldOfView'](_0x403c06);

},'callbackUpdateSlider5Val':function(_0x1ef712){
this['callbackDebugUpdateFogDensity'](_0x1ef712);

}
});

}),ig['baked']=!0x0,ig['module']('game.util-math')['requires']('impact.entity')['defines'](function(){
ig['utilMath']={
'getPercentageInRange':function(_0xd1a073,_0x7f15b0,_0x322553){
return _0x7f15b0===_0xd1a073?0x0:(_0x322553-_0xd1a073)/(_0x7f15b0-_0xd1a073);

},'removeDuplicates':function(_0x2f975b){
return _0x2f975b=new Set(_0x2f975b),Array['from'](_0x2f975b);

},'simplifyRatio':function(_0x3be59f,_0x38c330){
function _0x58968c(_0x47a64a,_0x107588){
return!_0x107588?_0x47a64a:_0x58968c(_0x107588,_0x47a64a%_0x107588);

}if(0x0===_0x38c330)console['log']('Division\x20by\x20zero\x20is\x20not\x20allowed');
else{
var _0x573469=_0x58968c(_0x3be59f,_0x38c330);
return[_0x3be59f/_0x573469,_0x38c330/_0x573469];

}
},'getMidpoint':function(_0x366ecf,_0x22bcd5){
return{
'x':(_0x366ecf['x']+_0x22bcd5['x'])/0x2,'y':(_0x366ecf['y']+_0x22bcd5['y'])/0x2
};

},'containsPoint':function(_0x24e1e7,_0x41a2fa){
for(var _0x271958=0x0,_0xbc0f8=0x0;
_0xbc0f8<_0x24e1e7['length'];
_0xbc0f8++){
var _0x171c2e=_0xbc0f8+0x1;
_0x171c2e==_0x24e1e7['length']&&(_0x171c2e=0x0);
var _0x23b89e=_0x24e1e7[_0xbc0f8],_0x171c2e=_0x24e1e7[_0x171c2e],_0x23b89e=(_0x41a2fa['y']-_0x23b89e['y'])*(_0x171c2e['x']-_0x23b89e['x'])-(_0x41a2fa['x']-_0x23b89e['x'])*(_0x171c2e['y']-_0x23b89e['y']);
if(0x0==_0x23b89e)break;
if(0x0===_0xbc0f8)_0x271958=_0x23b89e;
else{
if(0x0>_0x271958*_0x23b89e)return!0x1;

}
}return!0x0;

},'lineIntersect':function(_0x2a97a5,_0x3f3174,_0x1d91dc,_0x26a462){
var _0x11d2c4=(_0x26a462['y']-_0x1d91dc['y'])*(_0x3f3174['x']-_0x2a97a5['x'])-(_0x26a462['x']-_0x1d91dc['x'])*(_0x3f3174['y']-_0x2a97a5['y']);
if(0x0===_0x11d2c4)return!0x1;
return _0x26a462=((_0x26a462['x']-_0x1d91dc['x'])*(_0x2a97a5['y']-_0x1d91dc['y'])-(_0x26a462['y']-_0x1d91dc['y'])*(_0x2a97a5['x']-_0x1d91dc['x']))/_0x11d2c4,_0x1d91dc=((_0x3f3174['x']-_0x2a97a5['x'])*(_0x2a97a5['y']-_0x1d91dc['y'])-(_0x3f3174['y']-_0x2a97a5['y'])*(_0x2a97a5['x']-_0x1d91dc['x']))/_0x11d2c4,0x0<=_0x26a462&&0x1>=_0x26a462&&0x0<=_0x1d91dc&&0x1>=_0x1d91dc?{
'x':_0x2a97a5['x']+_0x26a462*(_0x3f3174['x']-_0x2a97a5['x']),'y':_0x2a97a5['y']+_0x26a462*(_0x3f3174['y']-_0x2a97a5['y'])
}:!0x1;

},'moveTowards':function(_0x5ce474,_0x2dfdb9,_0x213b17){
return Math['abs'](_0x2dfdb9-_0x5ce474)<=_0x213b17?_0x2dfdb9:_0x5ce474+Math['sign'](_0x2dfdb9-_0x5ce474)*_0x213b17;

},'moveAngle':function(_0x48fa6c,_0x4f95ad,_0x5db635){
_0x48fa6c=(_0x48fa6c%0x168+0x168)%0x168,_0x4f95ad=(_0x4f95ad%0x168+0x168)%0x168;
var _0x163d8c=_0x4f95ad-_0x48fa6c;
return 0xb4<_0x163d8c?_0x163d8c-=0x168:-0xb4>_0x163d8c&&(_0x163d8c+=0x168),Math['abs'](_0x163d8c)<=_0x5db635?_0x4f95ad:0x0<_0x163d8c?(_0x48fa6c+_0x5db635)%0x168:(_0x48fa6c-_0x5db635+0x168)%0x168;

},'rotateAround':function(_0x22fce1,_0x101af3,_0x1522aa){
var _0x496d19=_0x101af3*Math['PI']/0xb4;
return _0x101af3=_0x1522aa*Math['cos'](_0x496d19)+_0x22fce1['x'],_0x22fce1=_0x1522aa*Math['sin'](_0x496d19)+_0x22fce1['y'],{
'x':_0x101af3,'y':_0x22fce1
};

},'countEveryNth':function(_0x2e49ef,_0xca384b){
return 0x0==_0x2e49ef%_0xca384b?!0x0:!0x1;

},'axisAlignedBoundingBox':function(_0x133a39,_0x4bcf78,_0xf27798){
var _0x5b0400=_0x133a39['x']+_0x133a39['width']+(_0xf27798||0x0)>=_0x4bcf78['x']&&_0x133a39['x']<=_0x4bcf78['x']+_0x4bcf78['width']+(_0xf27798||0x0);
return _0x133a39=_0x133a39['y']+_0x133a39['height']+(_0xf27798||0x0)>=_0x4bcf78['y']&&_0x133a39['y']<=_0x4bcf78['y']+_0x4bcf78['height']+(_0xf27798||0x0),{
'col':_0x5b0400&&_0x133a39,'colX':_0x5b0400,'colY':_0x133a39
};

},'moveOnDirection':function(_0x35169e,_0x3b4507){
var _0x3a0664=_0x35169e*(Math['PI']/0xb4),_0x3939f5=_0x3b4507*Math['cos'](_0x3a0664),_0x3a0664=_0x3b4507*Math['sin'](_0x3a0664);
return{
'x':_0x3939f5,'y':_0x3a0664
};

},'getDistanceBy':function(_0xa32fd5,_0x402131){
return Math['sqrt'](Math['pow'](_0xa32fd5['x']-_0x402131['x'],0x2)+Math['pow'](_0xa32fd5['y']-_0x402131['y'],0x2));

},'getAngleBy':function(_0x4ecaeb,_0x1414cf){
return Math['atan2'](_0x1414cf['y']-_0x4ecaeb['y'],_0x1414cf['x']-_0x4ecaeb['x'])*(0xb4/Math['PI']);

},'getAngleBy2':function(_0x4e981f,_0x4edf29){
return(0xb4*Math['atan2'](_0x4edf29['y']-_0x4e981f['y'],-(_0x4edf29['x']-_0x4e981f['x']))/Math['PI']+0x168)%0x168;

},'lerp':function(_0x5d9512,_0x40b752,_0x1f3386){
return 0x0>_0x1f3386?_0x1f3386=0x0:0x1<_0x1f3386&&(_0x1f3386=0x1),_0x5d9512+(_0x40b752-_0x5d9512)*_0x1f3386;

},'random':{
'UUID':function(_0x4ead52){
_0x4ead52='undefined'===typeof _0x4ead52?0x6:_0x4ead52;
var _0x512187=new Date()['getTime'](),_0x4cc1f5='xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'['replace'](/[xy]/g,function(_0x5990bf){
var _0x47b461=(_0x512187+0x10*Math['random']())%0x10|0x0;
return _0x512187=Math['floor'](_0x512187/0x10),('x'===_0x5990bf?_0x47b461:_0x47b461&0x3|0x8)['toString'](0x10);

});
return _0x4cc1f5=_0x4cc1f5['replace'](/-/g,'')['substring'](0x0,_0x4ead52);

},'arrayOrder':function(_0x32a5a7){
for(var _0x213edd=_0x32a5a7['length']-0x1;
0x0<_0x213edd;
_0x213edd--){
var _0x90fbeb=Math['floor'](Math['random']()*(_0x213edd+0x1)),_0xf37598=_0x32a5a7[_0x213edd];
_0x32a5a7[_0x213edd]=_0x32a5a7[_0x90fbeb],_0x32a5a7[_0x90fbeb]=_0xf37598;

}return _0x32a5a7;

},'float':function(_0x54ea89,_0x5e0dad){
return Math['random']()*(_0x5e0dad-_0x54ea89)+_0x54ea89;

},'int':function(_0x2ddf2f,_0x1efc2b){
return _0x2ddf2f+Math['floor'](Math['random']()*(_0x1efc2b-_0x2ddf2f+0x1));

},'inArray':function(_0x5d1a5f){
var _0x2ecf0f=Math['floor'](Math['random']()*_0x5d1a5f['length']);
return _0x5d1a5f[_0x2ecf0f];

},'pointOnRadius':function(_0x15b70c,_0x1e3419,_0x31e433,_0x4fecff){
_0x31e433=void 0x0!==_0x31e433?_0x31e433*Math['PI']/0xb4:0x0,_0x4fecff=void 0x0!==_0x4fecff?_0x4fecff*Math['PI']/0xb4:0x2*Math['PI'];
if(_0x31e433>_0x4fecff){
var _0x4d0ff3=_0x31e433;
_0x31e433=_0x4fecff,_0x4fecff=_0x4d0ff3;

}return _0x4fecff=Math['random']()*(_0x4fecff-_0x31e433)+_0x31e433,_0x31e433=Math['cos'](_0x4fecff)*_0x15b70c+_0x1e3419['x'],_0x15b70c=Math['sin'](_0x4fecff)*_0x15b70c+_0x1e3419['y'],{
'x':_0x31e433,'y':_0x15b70c
};

}
}
};

}),ig['baked']=!0x0,ig['module']('game.entities.game.road')['requires']('impact.entity','game.util-math')['defines'](function(){
EntityRoad=ig['Entity']['extend']({
'init':function(_0x493c63,_0x418ef7,_0x912072){
this['parent'](_0x493c63,_0x418ef7,_0x912072),this['groundImage']=ig['game']['images']['groundImage'],this['buildingsImages']=ig['game']['images']['buildingsImages'],this['roadWall']=ig['game']['images']['roadWall'],ig['game']['road']=this,this['callbackDrawPlayer']=_0x912072['callbackDrawPlayer'],this['callbackRoadCurveUpdate']=_0x912072['callbackRoadCurveUpdate'],this['callbackAddedNextTrack']=_0x912072['callbackAddedNextTrack'],this['callbackSpawnCollectibles']=_0x912072['callbackSpawnCollectibles'],this['ctx']=_0x912072['ctxt'];

},'initialize':function(){
this['initProps'](),this['initRoad'](),this['initSprites'](),this['connectNextTrack'](this['endLineSegment']);

},'initProps':function(){
this['fps']=0x3c,this['step']=0x1/this['fps'],this['width']=0x578,this['halfWidth']=0.5*this['width'],this['height']=0x26c,this['halfHeight']=0.5*this['height'],this['segments']=[],this['roadWidth']=this['baseRoadWidth']=0xbb8,this['segmentLength']=ig['game']['levelData']['segmentLength'],this['fieldOfView']=0x8c,this['cameraHeight']=0x320,this['cameraDepth']=0x1/Math['tan'](this['fieldOfView']/0x2*Math['PI']/0xb4),this['drawDistance']=0x12c,this['playerZ']=this['cameraHeight']*this['cameraDepth'],this['fogDensity']=1.5,this['fogDistance']=0x46,this['noFogDistance']=this['drawDistance']-this['fogDistance'],this['position']=0x78,this['maxSpeed']=0.5*(this['segmentLength']/this['step']),this['centrifugal']=0.01,this['prodOfHalfWidthAndRoadWidth']=this['halfWidth']*this['roadWidth'],this['maxy']=this['height']+0x1f4,this['systemHalfWidth']=0.5*ig['system']['width'],this['groundDrawHeight']=0x1,this['grassFill']='#82bd8c',this['groundSlice']=ig['game']['levelData']['groundSlice'],this['groundSliceHeight']=this['groundImage']['height']/this['groundSlice'],this['backgroundXPos']=this['roadRotation']=0x0,this['laneOffset']=[-0.67,0x0,0.67],this['raceEnded']=!0x1,this['trackEnds']=[],this['trackSegmentsLength']=[0x0],this['initializedSpriteSegmentLength']=0x0,this['tracks']=[];

},'updateTrackCount':function(){
0x0==this['tracks']['length']&&(this['tracks']=this['tracks']['concat'](ig['game']['levelData']['enabledTracks']));
var _0x127988=Math['floor'](Math['random']()*this['tracks']['length']);
ig['game']['trackCount']=this['tracks'][_0x127988],this['tracks']['splice'](_0x127988,0x1);

},'initRoad':function(){
this['updateTrackCount']();
var _0x5ee9c4=ig['game']['levelData']['getLevelData'](ig['game']['trackCount']);
this['segments']=_0x5ee9c4['segments'],ig['game']['levelData']['initSpeedUpPlatform'](this['segments'],0x0),this['trackLength']=_0x5ee9c4['trackLength'],this['callbackSpawnCollectibles'](this['segments']['length'],0x0),this['endLineSegment']=_0x5ee9c4['endLineSegment'],this['trackEnds']['push'](this['trackLength']),this['trackSegmentsLength']['push'](this['segments']['length']),this['position']=this['initialPosition']=0x9c4;

},'getDistanceTravelledInMeters':function(){
return Math['floor']((this['position']-this['initialPosition'])/0x12c);

},'connectNextTrack':function(_0x2ea8ed){
this['updateTrackCount']();
var _0x33d50e=ig['game']['levelData']['getNextLevel'](ig['game']['trackCount'],_0x2ea8ed);
this['initializedSpriteSegmentLength']=this['segments']['length'],this['segments']=this['segments']['concat'](_0x33d50e['segments']),ig['game']['levelData']['initSpeedUpPlatform'](this['segments'],_0x2ea8ed['index']),this['trackLength']+=_0x33d50e['trackLength'],this['callbackSpawnCollectibles'](this['segments']['length'],_0x2ea8ed['index']),this['trackEnds']['push'](this['trackLength']),this['trackSegmentsLength']['push'](this['segments']['length']),this['endLineSegment']=_0x33d50e['endLineSegment'],this['initSprites']();

},'initSprites':function(){
this['addBuildings']();

},'addBuildings':function(){
for(var _0x46c839=this['initializedSpriteSegmentLength'],_0x1c023c=this['initializedSpriteSegmentLength'];
_0x1c023c<this['segments']['length'];
)this['addSprite'](_0x1c023c,this['roadWall'],-1.2,0x0,0.4,!0x1,-0.15),this['addSprite'](_0x1c023c,this['roadWall'],1.2,0x0,0.4,!0x0,-0.15),_0x1c023c+=0x2;
for(;
_0x46c839<this['segments']['length'];
)this['addSprite'](_0x46c839,ig['game']['images']['streetLight'],-1.25,0x0,0.3,!0x0),this['addSprite'](_0x46c839,ig['game']['images']['streetLight'],1.25,0x0,0.3,!0x1),_0x1c023c=ig['utilMath']['random']['int'](0x0,this['buildingsImages']['length']-0x1),this['addSprite'](_0x46c839+0x2,this['buildingsImages'][_0x1c023c],0x2,0xa*_0x46c839,1.5,!0x1),_0x1c023c=ig['utilMath']['random']['int'](0x0,this['buildingsImages']['length']-0x1),this['addSprite'](_0x46c839+0x2,this['buildingsImages'][_0x1c023c],-0x2,0xa*_0x46c839,1.5,!0x0),_0x1c023c=ig['utilMath']['random']['int'](0x0,this['buildingsImages']['length']-0x1),this['addSprite'](_0x46c839+0x3,this['buildingsImages'][_0x1c023c],0x3,0xa*_0x46c839,2.5,!0x1),_0x1c023c=ig['utilMath']['random']['int'](0x0,this['buildingsImages']['length']-0x1),this['addSprite'](_0x46c839+0x3,this['buildingsImages'][_0x1c023c],-0x3,0xa*_0x46c839,2.5,!0x0),_0x46c839+=0x14;

},'addTrees':function(){
for(var _0x4b011a=this['initializedSpriteSegmentLength'];
_0x4b011a<this['segments']['length']-0x3;
)this['addSprite'](_0x4b011a,this['getRamdomTreeImage'](),offsetX,0x0,0x1),_0x4b011a+=0x4;

},'addSprite':function(_0x2348e7,_0x5db10d,_0x572229,_0x416d30,_0x2ec748,_0xef8beb,_0x248081){
this['segments'][_0x2348e7]['sprites']['push']({
'image':_0x5db10d,'offsetX':_0x572229,'offsetY':_0x416d30,'scale':_0x2ec748,'flip':_0xef8beb,'skewX':_0x248081
});

},'setCharacterProperties':function(_0x54c021){
this['characterScale']=_0x54c021,this['spriteScale']=this['characterScale']*this['prodOfHalfWidthAndRoadWidth'];

},'updatePos':function(){
this['pos']['x']=ig['system']['width']/0x2-this['width']/0x2,this['pos']['y']=0x0,this['systemHalfWidth']=0.5*ig['system']['width'];

},'onResize':function(){
this['cameraHeight']=0x5dc,this['playerZ']=this['cameraHeight']*this['cameraDepth'];

},'renderRoad':function(_0x2f988c){
var _0x204da3=this['findSegment'](this['position']),_0x579c4c=this['percentRemaining'](this['position']);
this['playerY']=this['interpolate'](this['playerSegment']['p1']['world']['y'],this['playerSegment']['p2']['world']['y'],this['playerPercent']);
var _0x20f8ad=-(_0x204da3['curve']*_0x579c4c),_0x3666d1=0x0,_0x4bc24b=this['maxy'];
this['initialCameraX']=_0x2f988c*this['roadWidth'],this['initialCameraY']=this['playerY']+this['cameraHeight'];
var _0x3c09e7,_0x50d776;
this['ctx']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),this['drawHorizon']();
for(_0x579c4c=0x0;
_0x579c4c<this['drawDistance'];
_0x579c4c++)_0x3c09e7=this['segments'][(_0x204da3['index']+_0x579c4c)%this['segments']['length']],_0x3c09e7['looped']=_0x3c09e7['index']<_0x204da3['index'],_0x3c09e7['fog']=this['exponentialFog'](_0x579c4c/this['drawDistance']),_0x3c09e7['clip']=_0x4bc24b+0x1,this['project'](_0x3c09e7['p1'],this['initialCameraX']-_0x3666d1,this['initialCameraY'],this['position']-(_0x3c09e7['looped']?this['trackLength']:0x0)),this['project'](_0x3c09e7['p2'],this['initialCameraX']-_0x3666d1-_0x20f8ad,this['initialCameraY'],this['position']-(_0x3c09e7['looped']?this['trackLength']:0x0)),_0x3666d1+=_0x20f8ad,_0x20f8ad+=_0x3c09e7['curve'],_0x3c09e7['p1']['camera']['z']<=this['cameraDepth']||_0x3c09e7['p2']['screen']['y']>=_0x4bc24b||(this['segment'](this['ctx'],_0x3c09e7['p1']['screen']['x'],_0x3c09e7['p1']['screen']['y'],_0x3c09e7['p1']['screen']['w'],_0x3c09e7['p2']['screen']['x'],_0x3c09e7['p2']['screen']['y'],_0x3c09e7['p2']['screen']['w'],_0x3c09e7['fog'],_0x3c09e7['groundSliceCount'],_0x3c09e7['speedUpData'],this['endLineSegment']['index']-_0x3c09e7['index']),_0x4bc24b=_0x3c09e7['p2']['screen']['y']);
for(_0x579c4c=this['drawDistance']-0x1;
0x0<_0x579c4c;
_0x579c4c--){
_0x3c09e7=this['segments'][(_0x204da3['index']+_0x579c4c)%this['segments']['length']];
for(i=0x0;
i<_0x3c09e7['collectibles']['length'];
i++)collectible=_0x3c09e7['collectibles'][i],this['project2'](collectible['p'],this['interpolate'](_0x3c09e7['p1']['camera']['x'],_0x3c09e7['p2']['camera']['x'],collectible['percent']),this['interpolate'](_0x3c09e7['p1']['camera']['y'],_0x3c09e7['p2']['camera']['y'],collectible['percent']),this['interpolate'](_0x3c09e7['p1']['camera']['z'],_0x3c09e7['p2']['camera']['z'],collectible['percent'])),_0x3666d1=collectible['p']['scale'],_0x4bc24b=collectible['p']['screenX']+_0x3666d1*this['prodOfHalfWidthAndRoadWidth']*(collectible['offset']-0.08*(_0x2f988c-collectible['offset'])),_0x50d776=collectible['p']['screenY'],this['drawCollectibleShadow'](_0x3666d1,_0x4bc24b,_0x50d776,_0x3c09e7['clip']);

}for(_0x579c4c=this['drawDistance']-0x1;
0x0<_0x579c4c;
_0x579c4c--){
_0x3c09e7=this['segments'][(_0x204da3['index']+_0x579c4c)%this['segments']['length']],this['ctx']['globalAlpha']=_0x3c09e7['fog'];
for(i=0x0;
i<_0x3c09e7['sprites']['length'];
i++)_0x20f8ad=_0x3c09e7['sprites'][i],_0x3666d1=_0x3c09e7['p1']['screen']['scale']*_0x20f8ad['scale'],_0x4bc24b=_0x3c09e7['p1']['screen']['x']+_0x3c09e7['p1']['screen']['scale']*_0x20f8ad['offsetX']*this['prodOfHalfWidthAndRoadWidth'],_0x50d776=_0x3c09e7['p1']['screen']['y'],this['drawSprite'](_0x20f8ad['image'],_0x3666d1,_0x4bc24b,_0x50d776,_0x3c09e7['clip'],_0x20f8ad['flip'],_0x20f8ad['skewX']);
for(i=0x0;
i<_0x3c09e7['collectibles']['length'];
i++)collectible=_0x3c09e7['collectibles'][i],this['project2'](collectible['p'],this['interpolate'](_0x3c09e7['p1']['camera']['x'],_0x3c09e7['p2']['camera']['x'],collectible['percent']),this['interpolate'](_0x3c09e7['p1']['camera']['y'],_0x3c09e7['p2']['camera']['y'],collectible['percent']),this['interpolate'](_0x3c09e7['p1']['camera']['z'],_0x3c09e7['p2']['camera']['z'],collectible['percent'])),_0x3666d1=collectible['p']['scale'],_0x4bc24b=collectible['p']['screenX']+_0x3666d1*this['prodOfHalfWidthAndRoadWidth']*(collectible['offset']-0.08*(_0x2f988c-collectible['offset'])),_0x50d776=collectible['p']['screenY']-0x186a0*_0x3666d1,this['drawCollectible'](collectible,this['ctx'],_0x3666d1,_0x4bc24b,_0x50d776,_0x3c09e7['clip'],_0x3c09e7['fog']);
for(i=0x0;
i<_0x3c09e7['cars']['length'];
i++)car=_0x3c09e7['cars'][i],this['project2'](car['p'],this['interpolate'](_0x3c09e7['p1']['camera']['x'],_0x3c09e7['p2']['camera']['x'],car['percent']),this['interpolate'](_0x3c09e7['p1']['camera']['y'],_0x3c09e7['p2']['camera']['y'],car['percent']),this['interpolate'](_0x3c09e7['p1']['camera']['z'],_0x3c09e7['p2']['camera']['z'],car['percent'])),_0x3666d1=car['p']['scale'],_0x4bc24b=car['p']['screenX']+_0x3666d1*this['prodOfHalfWidthAndRoadWidth']*(car['offset']-0.08*(_0x2f988c-car['offset'])),_0x50d776=car['p']['screenY'],this['drawCar'](car,this['ctx'],_0x3666d1,_0x4bc24b,_0x50d776,_0x3c09e7['clip'],_0x3c09e7['fog']);
_0x3c09e7==this['playerSegment']&&this['callbackDrawPlayer']();
for(i=0x0;
i<_0x3c09e7['smokes']['length'];
i++)_0x20f8ad=_0x3c09e7['smokes'][i],_0x3666d1=_0x3c09e7['p1']['screen']['scale']*_0x20f8ad['scale'],_0x4bc24b=_0x3c09e7['p1']['screen']['x']+_0x3c09e7['p1']['screen']['scale']*_0x20f8ad['offsetX']*this['prodOfHalfWidthAndRoadWidth'],_0x50d776=_0x3c09e7['p1']['screen']['y']+_0x20f8ad['offsetY']*_0x3c09e7['p1']['screen']['scale'],this['drawSmoke'](_0x20f8ad['image'],_0x3666d1,_0x4bc24b,_0x50d776,_0x3c09e7['clip'],_0x20f8ad['alpha']*_0x3c09e7['fog']);
this['ctx']['globalAlpha']=0x1;

}
},'project':function(_0x5b4a3d,_0x5ae0ab,_0x493c7c,_0x37d2f6){
_0x5b4a3d['camera']['x']=(_0x5b4a3d['world']['x']||0x0)-_0x5ae0ab,_0x5b4a3d['camera']['y']=(_0x5b4a3d['world']['y']||0x0)-_0x493c7c,_0x5b4a3d['camera']['z']=(_0x5b4a3d['world']['z']||0x0)-_0x37d2f6,_0x5b4a3d['screen']['scale']=this['cameraDepth']/_0x5b4a3d['camera']['z'],_0x5b4a3d['screen']['x']=this['pos']['x']+Math['round'](this['halfWidth']+_0x5b4a3d['screen']['scale']*_0x5b4a3d['camera']['x']*this['halfWidth'])|0x0,_0x5b4a3d['screen']['y']=this['pos']['y']+Math['round'](this['halfHeight']-_0x5b4a3d['screen']['scale']*_0x5b4a3d['camera']['y']*this['halfHeight'])|0x0,_0x5b4a3d['screen']['w']=Math['round'](_0x5b4a3d['screen']['scale']*this['prodOfHalfWidthAndRoadWidth'])|0x0;

},'project2':function(_0x1d6e65,_0x445f62,_0x19867e,_0x48b39a){
_0x1d6e65['scale']=this['cameraDepth']/_0x48b39a,_0x1d6e65['screenX']=this['pos']['x']+Math['round'](this['halfWidth']+_0x1d6e65['scale']*_0x445f62*this['halfWidth'])|0x0,_0x1d6e65['screenY']=this['pos']['y']+Math['round'](this['halfHeight']-_0x1d6e65['scale']*_0x19867e*this['halfHeight'])|0x0;

},'segment':function(_0x289e16,_0x4fc69b,_0x10c660,_0x2af953,_0x44c217,_0x3a1b7c,_0x29cd35,_0x53b6e3,_0x557c65,_0xeee40d,_0x414a65){
_0x289e16['globalAlpha']=_0x53b6e3,this['ground'](_0x289e16,_0x4fc69b-_0x2af953,_0x10c660,_0x4fc69b+_0x2af953,_0x44c217+_0x29cd35,_0x3a1b7c,_0x44c217-_0x29cd35,_0x557c65,_0xeee40d,_0x414a65),_0x289e16['globalAlpha']=0x1;

},'drawSideWalk':function(_0x362084,_0x443c88,_0x2f4e04,_0x4f7042){
var _0xc6f535=_0x443c88['x']-_0x443c88['w'],_0x50181d=_0x443c88['x']+_0x443c88['w'];
_0x443c88=_0x443c88['y'];
var _0x5e5813=_0x443c88-_0x2f4e04['y'],_0x578f57=_0xc6f535-(_0x2f4e04['x']-_0x2f4e04['w']);
_0x2f4e04=_0x50181d-(_0x2f4e04['x']+_0x2f4e04['w']);
var _0x3c0c8b=0x0;
_0x4f7042*=this['groundSliceHeight'];
for(var _0x1dc48a,_0x584862,_0x3ab8e7,_0x877284=0x1;
_0x877284<=_0x5e5813;
_0x877284++)if(_0x3c0c8b=_0x877284/_0x5e5813,_0x1dc48a=_0xc6f535-_0x578f57*_0x3c0c8b,_0x584862=_0x443c88-_0x877284,_0x3ab8e7=_0x50181d-_0x2f4e04*_0x3c0c8b-_0x1dc48a,imageY=this['groundSliceHeight']*(0x1-_0x3c0c8b),!(_0x584862>ig['system']['height'])){
_0x362084['save']();
for(_0x3c0c8b=0x1;
0x6>_0x3c0c8b;
_0x3c0c8b++)_0x362084['drawImage'](this['roadWall']['data'],0x0,_0x4f7042+imageY,this['roadWall']['width'],0x1,_0x1dc48a-_0x3ab8e7*_0x3c0c8b,_0x584862,_0x3ab8e7,this['groundDrawHeight']),_0x362084['drawImage'](this['roadWall']['data'],0x0,_0x4f7042+imageY,this['roadWall']['width'],0x1,_0x1dc48a+_0x3ab8e7*_0x3c0c8b,_0x584862,_0x3ab8e7,this['groundDrawHeight']);
_0x362084['restore']();

}
},'ground':function(_0x4711e0,_0x514eb8,_0xa25cd1,_0x1e3cea,_0x3de97d,_0x1fb896,_0x35a145,_0x456178){
_0x1fb896=_0xa25cd1-_0x1fb896,_0x35a145=_0x514eb8-_0x35a145,_0x3de97d=_0x1e3cea-_0x3de97d;
var _0x12b21d=0x0;
_0x456178=_0x456178*this['groundSliceHeight']|0x0;
for(var _0x112bec,_0x1f4be4,_0x2ad698,_0x58d537=0x1;
_0x58d537<=_0x1fb896;
_0x58d537++)_0x12b21d=_0x58d537/_0x1fb896,_0x112bec=_0x514eb8-_0x35a145*_0x12b21d|0x0,_0x1f4be4=_0xa25cd1-_0x58d537|0x0,_0x2ad698=_0x1e3cea-_0x3de97d*_0x12b21d-_0x112bec|0x0,imageY=this['groundSliceHeight']*(0x1-_0x12b21d),_0x1f4be4>ig['system']['height']||_0x4711e0['drawImage'](this['groundImage']['data'],0x0,_0x456178+imageY|0x0,this['groundImage']['width'],0x1,_0x112bec,_0x1f4be4,_0x2ad698,this['groundDrawHeight']);

},'drawSprite':function(_0x573504,_0x99b003,_0x348622,_0x4fe0dd,_0x4c83c9,_0x2367ee,_0x269f0d){
_0x269f0d=void 0x0==_0x269f0d?0x0:_0x269f0d,_0x99b003*=this['spriteScale'];
var _0x43fbb0=_0x573504['width']*_0x99b003;
_0x99b003*=_0x573504['height'],_0x4fe0dd-=_0x99b003,_0x4c83c9=_0x4c83c9?Math['max'](0x0,_0x4fe0dd+_0x99b003-_0x4c83c9):0x0;
var _0x4e49a5=_0x573504['height']-_0x573504['height']*_0x4c83c9/_0x99b003|0x0;
_0x4c83c9<_0x99b003&&0x0<_0x4e49a5&&(this['ctx']['setTransform'](_0x2367ee?-0x1:0x1,_0x269f0d,0x0,0x1,_0x348622|0x0,_0x4fe0dd|0x0),this['ctx']['drawImage'](_0x573504['data'],0x0,0x0,_0x573504['width'],_0x4e49a5,-(0.5*_0x43fbb0)|0x0,0x0,_0x43fbb0|0x0,_0x99b003-_0x4c83c9|0x0));

},'drawCollectibleShadow':function(_0x3366e1,_0x2fbbfe,_0x1c5bf9,_0x1c4ba4){
var _0xff4018=0x13880*_0x3366e1;
_0x3366e1*=0x9c40,_0x1c4ba4>=_0x1c5bf9&&(this['ctx']['fillStyle']='#00000022',this['ctx']['beginPath'](),this['ctx']['ellipse'](_0x2fbbfe,_0x1c5bf9,_0xff4018,_0x3366e1,0x0,0x0,0x2*Math['PI']),this['ctx']['fill'](),this['ctx']['restore']());

},'drawPlayer':function(_0x17c248){
var _0x50a29a=this['playerSegment'];
this['project2'](_0x17c248['p'],this['interpolate'](_0x50a29a['p1']['camera']['x'],_0x50a29a['p2']['camera']['x'],_0x17c248['percent']),this['interpolate'](_0x50a29a['p1']['camera']['y'],_0x50a29a['p2']['camera']['y'],_0x17c248['percent']),this['interpolate'](_0x50a29a['p1']['camera']['z'],_0x50a29a['p2']['camera']['z'],_0x17c248['percent'])),_0x17c248['drawPlayer'](_0x17c248['p']['scale']*this['spriteScale']/1.7254901960784312);

},'drawCar':function(_0x4b1fe1,_0x570c94,_0x5f461e,_0x2fa1e5,_0x36810d,_0x34ae17){
_0x5f461e*=this['spriteScale'];
var _0x12ffac=_0x4b1fe1['scaleSize']['x']*_0x5f461e;
_0x5f461e*=_0x4b1fe1['scaleSize']['y'],_0x36810d-=0.94*_0x5f461e,_0x34ae17=_0x34ae17?Math['max'](0x0,_0x36810d+_0x5f461e-_0x34ae17):0x0;
var _0x12b0b1=_0x4b1fe1['currentFrame']%_0x4b1fe1['spriteColumnCount']*_0x4b1fe1['frameSize']['x']|0x0,_0x5201ae=Math['floor'](_0x4b1fe1['currentFrame']/_0x4b1fe1['spriteColumnCount'])*_0x4b1fe1['frameSize']['y']|0x0,_0x7d0351=_0x4b1fe1['frameSize']['x'],_0x332320=_0x4b1fe1['frameSize']['y']-_0x4b1fe1['frameSize']['y']*_0x34ae17/_0x5f461e|0x0;
if(_0x34ae17<_0x5f461e&&0x0<_0x332320&&!0x0==_0x4b1fe1['isVisible']){
var _0x5ed1fe=_0x4b1fe1['shake']*(_0x12ffac/_0x4b1fe1['frameSize']['x']);
this['ctx']['save'](),this['ctx']['setTransform'](0x1,0x0,0x0,0x1,_0x2fa1e5+_0x5ed1fe|0x0,_0x36810d+_0x5ed1fe|0x0),_0x570c94['drawImage'](_0x4b1fe1['currentSpriteFrame']['data'],_0x12b0b1,_0x5201ae,_0x7d0351,_0x332320,-(0.5*_0x12ffac)|0x0,0x0,_0x12ffac|0x0,_0x5f461e-_0x34ae17|0x0),this['ctx']['restore']();

}
},'drawCollectible':function(_0x524aad,_0x468d10,_0x2fe6dd,_0x11bdda,_0x52cd92,_0x57d1b8){
_0x2fe6dd*=this['spriteScale'];
var _0x66cf12=_0x524aad['scaleSize']['x']*_0x2fe6dd;
_0x2fe6dd*=_0x524aad['scaleSize']['y'],_0x52cd92-=_0x2fe6dd,_0x57d1b8=_0x57d1b8?Math['max'](0x0,_0x52cd92+_0x2fe6dd-_0x57d1b8):0x0;
var _0x149e93=_0x524aad['currentFrame']%_0x524aad['spriteColumnCount']*_0x524aad['frameSize']['x']|0x0,_0x192696=Math['floor'](_0x524aad['currentFrame']/_0x524aad['spriteColumnCount'])*_0x524aad['frameSize']['y']|0x0,_0x1b9276=_0x524aad['frameSize']['x'],_0x8c85e0=_0x524aad['frameSize']['y']-_0x524aad['frameSize']['y']*_0x57d1b8/_0x2fe6dd|0x0;
_0x57d1b8<_0x2fe6dd&&0x0<_0x8c85e0&&(this['ctx']['setTransform'](0x1,0x0,0x0,0x1,_0x11bdda|0x0,_0x52cd92|0x0),_0x468d10['drawImage'](_0x524aad['currentSpriteFrame']['data'],_0x149e93,_0x192696,_0x1b9276,_0x8c85e0,-(0.5*_0x66cf12)|0x0,0x0,_0x66cf12|0x0,_0x2fe6dd-_0x57d1b8|0x0),_0x468d10['resetTransform'](),_0x468d10['fillStyle']='#000000',_0x468d10['fillRect'](_0x524aad['pos']['x'],_0x524aad['pos']['y'],_0x524aad['size']['x'],_0x524aad['size']['y']));

},'drawSmoke':function(_0x2b6a60,_0x476b4e,_0x523252,_0x12c9e1,_0xb5f151,_0x3e812b){
_0x476b4e*=this['spriteScale'];
var _0x52c3b7=_0x2b6a60['width']*_0x476b4e;
_0x476b4e*=_0x2b6a60['height'],_0xb5f151=_0xb5f151?Math['max'](0x0,_0x12c9e1-_0xb5f151):0x0;
var _0x4e1c6c=_0x2b6a60['height']-_0x2b6a60['height']*_0xb5f151/_0x476b4e;
_0xb5f151<_0x476b4e&&0x0<_0x4e1c6c&&(this['ctx']['setTransform'](0x1,0x0,0x0,0x1,_0x523252|0x0,_0x12c9e1-0.5*_0x476b4e|0x0),this['ctx']['globalAlpha']=_0x3e812b,this['ctx']['drawImage'](_0x2b6a60['data'],0x0,0x0,_0x2b6a60['width'],_0x4e1c6c,0.5*-_0x52c3b7,0.5*-_0x476b4e,_0x52c3b7,_0x476b4e-_0xb5f151));

},'drawHorizon':function(){
this['ctx']['fillStyle']=this['grassFill'],this['ctx']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'findSegment':function(_0x285d31){
return this['segments'][(_0x285d31/this['segmentLength']|0x0)%this['segments']['length']];

},'increase':function(_0x3611f5,_0x184334,_0xe0cb4c){
for(_0x3611f5+=_0x184334;
_0x3611f5>=_0xe0cb4c;
)_0x3611f5-=_0xe0cb4c;
for(;
0x0>_0x3611f5;
)_0x3611f5+=_0xe0cb4c;
return _0x3611f5;

},'updateCharacter':function(_0x526258){
var _0x10ea1a=ig['system']['tick']*_0x526258['getSpeed']();
this['position']=this['increase2'](this['position'],_0x10ea1a),_0x526258['z']=this['position']+this['playerZ'],_0x526258['x']=this['systemHalfWidth']+0.2*_0x526258['roadPosX']*this['roadWidth'],_0x526258['percent']=this['percentRemaining'](_0x526258['z']),this['playerPercent']=_0x526258['percent'],_0x10ea1a=this['findSegment'](_0x526258['z']),this['playerSegment']!=_0x10ea1a&&(this['playerSegment']=_0x10ea1a,_0x526258['setFrontSegment'](this['getFrontSegment'](this['playerSegment'])),_0x526258['setRearSegment'](this['getRearSegment'](this['playerSegment']))),this['callbackRoadCurveUpdate'](this['playerSegment']['curve'],this['centrifugal']);

},'updateTrack':function(){
if(this['position']>=this['trackEnds'][0x0]){
this['trackEnds']['splice'](0x0,0x1),this['connectNextTrack'](this['endLineSegment']);
var _0x1f2109=this['trackSegmentsLength'][0x0];
this['trackSegmentsLength']['splice'](0x0,0x1),this['callbackAddedNextTrack'](_0x1f2109);

}
},'checkEndLine':function(_0x4e66df){
!this['raceEnded']&&this['playerSegment']['index']>=this['endLineSegment']['index']&&(this['raceEnded']=!0x0,_0x4e66df['finish']());

},'getPlayerSegmentCount':function(){
return Math['floor']((this['position']+this['playerZ'])/this['segmentLength'])%this['segments']['length'];

},'getPlayerY':function(){
return this['interpolate'](this['playerSegment']['p1']['world']['y'],this['playerSegment']['p2']['world']['y'],this['playerPercent']);

},'getRoadRotation':function(){
return this['playerSegment']['segmentRotation']%0x168;

},'increase':function(_0x5cf1d3,_0x107202,_0x392d66){
for(_0x5cf1d3+=_0x107202;
_0x5cf1d3>=_0x392d66;
)_0x5cf1d3-=_0x392d66;
for(;
0x0>_0x5cf1d3;
)_0x5cf1d3+=_0x392d66;
return _0x5cf1d3;

},'increase2':function(_0x495d41,_0x5215c3){
return _0x495d41+_0x5215c3;

},'enemyCarUpdate':function(_0x1a4018){
_0x1a4018['movementUpdate'](this['trackLength']),_0x1a4018['percent']=this['percentRemaining'](_0x1a4018['z']),_0x1a4018['x']=this['systemHalfWidth']+0.2*_0x1a4018['offset']*this['roadWidth'];
var _0x557e2e=this['findSegment'](_0x1a4018['z']);
_0x1a4018['getSegment']()!=_0x557e2e&&(_0x1a4018['setFrontSegment'](this['getFrontSegment'](_0x557e2e)),_0x1a4018['setRearSegment'](this['getRearSegment'](_0x557e2e)),_0x1a4018['updateSegment'](_0x557e2e));

},'getSegments':function(){
return this['segments'];

},'getSegment':function(_0x4e8480){
return this['segments'][_0x4e8480];

},'getFrontSegment':function(_0xc4bbb4){
return this['getSegment']((_0xc4bbb4['index']+0x2)%this['segments']['length']);

},'getRearSegment':function(_0x4c2cb7){
return this['getSegment']((_0x4c2cb7['index']+0x1)%this['segments']['length']);

},'getTrackLength':function(){
return this['trackLength'];

},'getForemostTrackEnd':function(){
return this['trackEnds'][0x0];

},'debugUpdateRoadWidth':function(_0x2409e7){
this['updateRoadWidth'](_0x2409e7);

},'updateRoadWidth':function(_0x488eed){
this['roadWidth']=_0x488eed,this['prodOfHalfWidthAndRoadWidth']=this['halfWidth']*this['roadWidth'];

},'debugUpdateCameraHeight':function(_0xb4e175){
this['cameraHeight']=_0xb4e175,this['playerZ']=this['cameraHeight']*this['cameraDepth'];

},'debugUpdateDrawDistance':function(_0x45824f){
this['drawDistance']=_0x45824f;

},'debugUpdateFieldofView':function(_0x174252){
this['fieldOfView']=_0x174252,this['cameraDepth']=0x1/Math['tan'](this['fieldOfView']/0x2*Math['PI']/0xb4),this['playerZ']=this['cameraHeight']*this['cameraDepth'];

},'debugUpdateFogDensity':function(_0x263a36){
this['fogDensity']=_0x263a36;

},'rumbleWidth':function(_0x309315,_0x225da5){
return _0x309315/Math['max'](0x4,1.5*_0x225da5);

},'getRoadWidth':function(_0x2bddc9,_0xd0edd8){
return 0x2*_0x2bddc9/_0xd0edd8;

},'laneMarkerWidth':function(_0x4b865a,_0x102186){
return _0x4b865a/Math['max'](0x20,0x8*_0x102186);

},'sideMarkerWidth':function(_0x27fb65,_0x3b7863){
return _0x27fb65/Math['max'](0x20,0x8*_0x3b7863);

},'sideShadowWidth':function(_0x3c7060){
return 0.28*_0x3c7060;

},'exponentialFog':function(_0x2232cc){
return 0x1/Math['pow'](Math['E'],_0x2232cc*_0x2232cc*this['fogDensity']);

},'randomChoice':function(_0x47336d){
return _0x47336d[this['randomInt'](0x0,_0x47336d['length']-0x1)];

},'interpolate':function(_0xba050b,_0x3ff81f,_0xdd22d8){
return _0xba050b+(_0x3ff81f-_0xba050b)*_0xdd22d8;

},'percentRemaining':function(_0x523ecb){
return _0x523ecb%this['segmentLength']/this['segmentLength'];

},'randomInt':function(_0x17e5bb,_0x17bab9){
return Math['round'](this['interpolate'](_0x17e5bb,_0x17bab9,Math['random']()));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.dashboard')['requires']('impact.entity','game.util-math')['defines'](function(){
EntityDashboard=ig['Entity']['extend']({
'zIndex':0xfa,'manager':null,'brokenGlassAlpha':0x0,'scale':0x1,'_curDir':0x0,'wheelRot':0x0,'init':function(_0x336642,_0x43a48e,_0x427b54){
this['parent'](_0x336642,_0x43a48e,_0x427b54),this['ctx']=ig['system']['context'],this['brokenGlassImage']=ig['game']['images']['brokenGlass'],this['brokenGlassImageHandler']=new ig['ImageHandler']({
'image':this['brokenGlassImage'],'scalePoints':new Vector2(0x0,0x0)
}),this['wheelImage']=ig['game']['images']['wheel'],this['wheelImageHandler']=new ig['ImageHandler']({
'image':this['wheelImage'],'scalePoints':new Vector2(0x0,0x0)
}),this['carInteriorImage']=ig['game']['images']['carInterior'],this['carInteriorScale']=0x1,ig['ua']['mobile']&&(this['carInteriorImage']=ig['game']['images']['carInterior2'],this['carInteriorScale']=0x2),this['carInteriorImageHandler']=new ig['ImageHandler']({
'image':this['carInteriorImage'],'scalePoints':new Vector2(0x0,0x0),'scale':this['carInteriorScale']
}),_0x427b54&&(this['manager']=void 0x0==_0x427b54['manager']?this['manager']:_0x427b54['manager']),this['setWheelRotateIdle'](),ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();
if(this['_curDir']!=this['manager']['currentDirection']&&0x0==this['manager']['touchControlDirection'])switch(this['_curDir']=this['manager']['currentDirection'],this['_curDir']){
case 0x0:this['setWheelRotateIdle']();
break;
case 0x1:this['setWheelRotate'](-0x1);
break;
case 0x2:this['setWheelRotate'](0x1);

}else 0x0!=this['manager']['touchControlDirection']&&this['setWheelManualRotate']();
this['wheelImageHandler']&&(this['wheelImageHandler']['rotate']=this['wheelRot']);

},'draw':function(){
var _0xfded2=0x0;
0x258>=window['innerWidth']&&(_0xfded2=0x64),this['ctx']['save'](),this['ctx']['globalAlpha']=this['brokenGlassAlpha'],this['brokenGlassImageHandler']['draw'](new Vector2(-this['brokenGlassImage']['width']/0x2,-this['brokenGlassImage']['height']/0x2),new Vector2(ig['system']['width']/0x2,ig['system']['height']/0x2),new Vector2(_0xfded2,0x0)),this['ctx']['restore'](),this['ctx']['save'](),this['carInteriorImageHandler']['draw'](new Vector2(-this['carInteriorImage']['width']/0x2,-this['carInteriorImage']['height']/0x2),new Vector2(ig['system']['width']/0x2,ig['system']['height']/0x2),new Vector2(_0xfded2,0x0)),this['wheelImageHandler']['draw'](new Vector2(-this['wheelImage']['width']/0x2,-this['wheelImage']['height']/0x2),new Vector2(ig['system']['width']/0x2,ig['system']['height']/0x2),new Vector2(-0xf0+_0xfded2,0x96)),this['manager']['map']&&(this['manager']['map']['pos']=new Vector2(ig['system']['width']/0x2,ig['system']['height']/0x2)),this['ctx']['restore'](),this['drawFPS']();

},'setWheelManualRotate':function(){
this['wheelRot']=ig['utilMath']['lerp'](0x0,0x28*(0x1==this['manager']['touchControlDirection']?-0x1:0x1),this['manager']['touchSpeedPercentage']);

},'drawFPS':function(){
var _0x16a464=ig['system']['context'];
_0x16a464['save']();
var _0x31e373=this['carInteriorImageHandler']['respondScale'];
_0x16a464['translate'](0x0,ig['system']['height']),_0x16a464['scale'](_0x31e373,_0x31e373),_0x16a464['translate'](0x32,-0x3c),ig['CanvasElements']['drawText']({
'text':'FPS:\x20'+(ig['game']['fps']||0x0),'fontSize':0x23,'fontWeight':'bold','fontFamily':'arial','position':new Vector2(0x0,0x0),'fillStyle':'white','strokeStyle':'black','lineWidth':0x2
},_0x16a464),_0x16a464['restore']();

},'blinkOutBrokenGlass':function(){
this['tween']({
'brokenGlassAlpha':0x0
},0.125,{
'loop':ig['Tween']['Loop']['Reverse'],'easing':ig['Tween']['Easing']['Sinusoidal']['EaseInOut'],'loopCount':0x4
})['start']();

},'setWheelRotate':function(_0x37468c){
this['wheelIdle']&&this['wheelIdle']['stop'](),this['wheelRotate']&&this['wheelRotate']['stop'](),this['wheelIdleTransition']&&this['wheelIdleTransition']['stop'](),this['wheelRotate']=this['tween']({
'wheelRot':0x28*_0x37468c
},0.75,{
'easing':ig['Tween']['Easing']['Back']['EaseOut']
}),this['wheelRotate']['start']();

},'setWheelRotateIdle':function(){
this['wheelRotate']&&this['wheelRotate']['stop'](),this['wheelIdleTransition']=this['tween']({
'wheelRot':-0x5
},0x1,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
0x0==this['_curDir']&&(this['wheelIdle']=this['tween']({
'wheelRot':0x5
},0x2,{
'loop':ig['Tween']['Loop']['Reverse'],'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
}),this['wheelIdle']['start']());

}['bind'](this)
}),this['wheelIdleTransition']['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.car-life')['requires']('impact.entity')['defines'](function(){
EntityCarLife=ig['Entity']['extend']({
'pos':new Vector2(0x0,0x0),'ctx':null,'zIndex':0xfa,'scale':0x1,'alpha':0x0,'lifeCount':0x3,'_lifeCount':0x0,'lifeAlpha':[0x1,0x1,0x1],'init':function(_0x216f4d,_0x588d2f,_0x41d38e){
this['parent'](_0x216f4d,_0x588d2f,_0x41d38e),this['ctx']=ig['system']['context'],this['containerImage']=ig['game']['images']['lifeContainer'],this['lifeBar']=ig['game']['images']['lifeBar'],this['containerImageHandler']=new ig['ImageHandler']({
'image':this['containerImage'],'zIndex':this['zIndex'],'scalePoints':new Vector2(0x1c2,0x0)
}),this['pos']=new Vector2(0x88,0x14),_0x41d38e&&(this['manager']=void 0x0==_0x41d38e['manager']?this['manager']:_0x41d38e['manager']),this['lifeBarSize']=new Vector2(this['lifeBar']['width'],this['lifeBar']['height']),this['_lifeCount']=this['lifeCount'],this['tween']({
'alpha':0x1
},0.25,{
'delay':0x1
})['start'](),ig['game']['sortEntitiesDeferred']();

},'isVisible':!0x0,'draw':function(){
!0x1!=this['isVisible']&&(this['ctx']['save'](),this['ctx']['globalAlpha']=this['alpha'],this['containerImageHandler']['draw'](this['pos']),this['drawTexts'](),this['drawLife'](-this['lifeBarSize']['x'],this['alpha']*this['lifeAlpha'][0x0]),this['drawLife'](0x0,this['alpha']*this['lifeAlpha'][0x1]),this['drawLife'](this['lifeBarSize']['x'],this['alpha']*this['lifeAlpha'][0x2]),this['ctx']['restore']());

},'drawLife':function(_0x526417,_0x39217a){
if(!(0x0>=_0x39217a)){
var _0x23f8cb=this['containerImageHandler'];
this['ctx']['save'](),this['ctx']['scale'](_0x23f8cb['respondScale'],_0x23f8cb['respondScale']),_0x23f8cb=this['lifeBarSize'],_0x23f8cb=new Vector2(this['pos']['x']+this['containerImage']['width']/0x2-_0x23f8cb['x']/0x2+_0x526417,this['pos']['y']+this['containerImage']['height']/1.4-_0x23f8cb['y']/0x2),this['ctx']['globalAlpha']=_0x39217a,this['lifeBar']['draw'](_0x23f8cb['x'],_0x23f8cb['y']),this['ctx']['restore']();

}
},'drawTexts':function(){
var _0x2cdada=this['containerImageHandler'];
this['ctx']['save'](),this['ctx']['scale'](_0x2cdada['respondScale'],_0x2cdada['respondScale']),ig['CanvasElements']['drawText']({
'globalAlpha':this['alpha'],'text':_STRINGS['Game']['Health'],'fontSize':0xa,'fillStyle':'#63d277','fontFamily':'text-font','position':new Vector2(this['pos']['x']+this['containerImage']['width']/0x2+0xa,this['pos']['y']+0x12),'initDraw':function(_0x5ef2c0,_0x3cf6fa){
_0x5ef2c0['translate'](-_0x3cf6fa['size']['x']/0x2,0x0);

}['bind'](this)
},this['ctx']),this['ctx']['restore']();

},'animateIcon':function(_0xd10e70){
if(!(-0x1>=_0xd10e70)){
var _0x31c9ef={
'lifeAlpha':[this['lifeAlpha'][0x0],this['lifeAlpha'][0x1],this['lifeAlpha'][0x2]]
};
_0x31c9ef['lifeAlpha'][_0xd10e70]=0x0,this['tween'](_0x31c9ef,0.25,{
'loop':ig['Tween']['Loop']['Reverse'],'loopCount':0x4
})['start']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.character')['requires']('impact.entity','game.entities.game.dashboard','game.entities.game.car-life')['defines'](function(){
EntityCharacter=ig['Entity']['extend']({
'Direction':{
'STRAIGHT':0x0,'LEFT':0x1,'RIGHT':0x2
},'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['B'],'finished':!0x1,'finishTime':null,'CollisionSide':{
'FRONT':0x0,'BACK':0x1,'LEFT':0x2,'RIGHT':0x3
},'accelerating':!0x1,'player':!0x0,'name':_STRINGS['Results']['Player'],'currentRank':0x0,'carBoostSFXDuration':0x1,'p':{

},'map':null,'isVulnerable':!0x0,'speedometer':null,'init':function(_0x15d925,_0x155ce9,_0x3799e0){
this['parent'](_0x15d925,_0x155ce9,_0x3799e0),this['initProps'](_0x3799e0),this['maxSpeed']=0x7530,this['speedUpTimer']=new ig['Timer'](this['speedUpLimit']),this['carBoostSFXTimer']=new ig['Timer'](this['carBoostSFXDuration']),this['dashboard']=ig['game']['spawnEntity'](EntityDashboard,0x0,0x0,{
'manager':this
}),this['lifeCounter']=ig['game']['spawnEntity'](EntityCarLife,0x0,0x0,{
'manager':this
}),this['speedometer']=this['initSpeedometer'](this['maxSpeed']),this['speedUp'](),ig['game']['player']=this;

},'initSpeedometer':function(_0x2d8072){
var _0x4f6397=null;
return{
'start':function(){
_0x4f6397=0x0;

},'stop':function(){
_0x4f6397=null;

},'getCurrentSpeed':function(){
if(null==_0x4f6397)return 0x1388;
return _0x4f6397+=0x1,_0x2d8072*(0x1-Math['exp'](-0.025*(_0x4f6397/0x3c)));

}
};

},'onCollideFront':function(){
!0x0==this['isVulnerable']&&(this['lifeCounter']['lifeCount']-=0x1,this['lifeCounter']['animateIcon'](this['lifeCounter']['lifeCount']),this['isVulnerable']=!0x1,this['dashboard']['brokenGlassAlpha']=0x1,0x0>=this['lifeCounter']['lifeCount']?(this['fuel']=this['lifeCounter']['lifeCount']=0x0,this['speedometer']['stop']()):(this['tween']({

},0x1,{
'onComplete':function(){
this['isVulnerable']=!0x0,this['dashboard']['blinkOutBrokenGlass']();

}['bind'](this)
})['start'](),this['speedometer']['start']()));

},'initProps':function(_0x340726){
this['ctx']=_0x340726['ctxt'],this['zIndex']=ig['game']['entitiesZIndex']['Game'],this['manager']=_0x340726['manager'],this['callbackSpawnSmoke']=_0x340726['callbackSpawnSmoke'],this['callbackShake']=_0x340726['callbackShake'],this['collisionEnabled']=!0x1,this['fuelFrameWidth']=0x104,this['fuelFrameHeight']=0xf4,this['numberOfFuelFrames']=0xc,this['animFuelFrame']=this['currentFuelFrame']=0x0,this['fuelAnimeSpeed']=0x14,this['fuelColumnCount']=0x6,this['fuelIconAnimating']=!0x1,this['fuelAnimationVerticalSpeed']=0xc8,this['fuelAnimationAlphaOutSpeed']=0x2,this['fuelAnimationY']=this['fuelAnimationAlpha']=0x0,this['fuel']=this['maxFuel']=0x64,this['fuelConsumptionSpeed']=0x3,this['collectibleFuelVal']=0x19,this['rvFuelVal']=0x46,this['frameSize']={
'x':0x129,'y':0xa0
},this['spriteColumnCount']=0x3,this['currentFrame']=0x5,this['currentLap']=0x1,this['baseLength']=0x64,this['baseWidth']=0x9b,this['length']=this['baseLength'],this['width']=this['baseWidth'],this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
},this['currentDirection']=this['touchControlDirection']=this['Direction']['STRAIGHT'],this['speedUpEnabled']=!0x1,this['speedUpSpeedMultiplier']=1.2,this['speedUpLimit']=0x5,this['gameSpeedMultiplier']=0x1,this['rearSegment']=this['frontSegment']=null,this['gameWidth']=_0x340726['gameWidth'],this['gameHalfWidth']=0.5*this['gameWidth'],this['gameHeight']=_0x340726['gameHeight'],this['gameResolution']=_0x340726['gameResolution'],this['gameRoadWidth']=_0x340726['gameRoadWidth'],this['gameCameraDepth']=_0x340726['gameCameraDepth'],this['gamePlayerZ']=_0x340726['gamePlayerZ'],this['baseMaxSpeed']=_0x340726['maxSpeed'],this['maxSlowSpeed']=0.6*this['maxSpeed'],this['speedUpAdditionalSpeed']=this['baseMaxSpeed']*this['speedUpSpeedMultiplier']-this['baseMaxSpeed'],this['accel']=this['baseAccel']=this['baseMaxSpeed']/0x7,this['decel']=0.2*this['baseMaxSpeed'],this['x']=this['z']=0x0,this['noFuelDecel']=0.6*this['baseMaxSpeed'],this['currentRank']=0x9,this['currentSpeed']=0x0,this['horizontalPercentMovementSpeed']=0x8,this['horizontalMovementPercent']=0x0,this['horLimit']=this['laneLimit']=0.8,this['slowSideLane']=0.96*this['laneLimit'],this['roadPosX']=0.35,this['scale']={
'x':0.5,'y':0.5
},this['characterScale']=0.34*(0x1/(this['frameSize']['x']*this['scale']['x'])),this['cameraScale']=this['gameCameraDepth']/this['gamePlayerZ'],this['drawScale']=this['gameHalfWidth']*this['characterScale']*this['gameRoadWidth'],this['destScale']=this['cameraScale']*this['scale']['x']*this['drawScale'],this['initialDestSize']={
'w':this['frameSize']['x']*this['destScale']|0x0,'h':this['frameSize']['y']*this['destScale']|0x0,'wHalf':0.5*this['frameSize']['x']*this['destScale']|0x0
},this['initialDestPos']={
'x':this['gameHalfWidth'],'y':this['gameHeight']-this['initialDestSize']['h']
},this['smokeDelay']=0.1,this['smokeTimer']=new ig['Timer'](this['smokeDelay']),this['shakeduration']=this['shake']=0x0,this['shakeSpeed']=0x78,this['collided']=this['onCollision']=!0x1,this['currentCollisionSide']=null,this['paused']=!0x1,ig['soundHandler']['sfxPlayer']['soundList']['carLoop']['_loop']=!0x0;

},'onResize':function(_0x57077f){
this['gameCameraDepth']=_0x57077f['cameraDepth'],this['gamePlayerZ']=_0x57077f['playerZ'],this['cameraScale']=this['gameCameraDepth']/this['gamePlayerZ'],this['drawScale']=this['gameHalfWidth']*this['characterScale']*this['gameRoadWidth'],this['destScale']=this['cameraScale']*this['scale']['x']*this['drawScale'],this['initialDestSize']={
'w':this['frameSize']['x']*this['destScale']|0x0,'h':this['frameSize']['y']*this['destScale']|0x0,'wHalf':0.5*this['frameSize']['x']*this['destScale']|0x0
},this['initialDestPos']={
'x':this['gameHalfWidth'],'y':this['gameHeight']-this['initialDestSize']['h']
},_0x57077f['spriteScale']=this['characterScale']*_0x57077f['prodOfHalfWidthAndRoadWidth'];

},'update':function(){
this['parent'](),this['paused']||(this['fuelAnimationUpdate'](),this['shakeduration']+=this['shakeSpeed']*ig['system']['tick'],this['shake']=Math['sin'](this['shakeduration']),!0x1==this['accelerating']?this['speedometer']['start']():(this['speedometer']&&0x0<this['fuel']&&(this['currentSpeed']=this['speedometer']['getCurrentSpeed']()),this['horizontalMovementUpdate'](),this['speedUpUpdate'](),this['accelerationUpdate']()));

},'updateProp':function(_0x4222af){
this['gameWidth']=_0x4222af['width'],this['gameHalfWidth']=0.5*this['gameWidth'],this['gameHeight']=_0x4222af['height'],this['drawScale']=this['gameHalfWidth']*this['characterScale']*this['gameRoadWidth'],this['destScale']=this['cameraScale']*this['scale']['x']*this['drawScale'],this['initialDestSize']={
'w':this['frameSize']['x']*this['destScale']|0x0,'h':this['frameSize']['y']*this['destScale']|0x0,'wHalf':0.5*this['frameSize']['x']*this['destScale']|0x0
},this['initialDestPos']={
'x':this['gameHalfWidth'],'y':this['gameHeight']-this['initialDestSize']['h']
};

},'fuelUpdate':function(){
0x0<this['fuel']&&(this['fuel']-=this['fuelConsumptionSpeed']*this['gameSpeedMultiplier']*ig['system']['tick'],0x0>=this['fuel']&&(this['fuel']=0x0),this['callbackFuelPercentUpdate'](this['fuel']/this['maxFuel']));

},'enableCollision':function(){
this['collisionEnabled']=!0x0;

},'touchAndKeyboardControlUpdate':function(){
if(this['currentDirection']!=this['Direction']['LEFT']&&(ig['input']['pressed']('left')||this['touchControlDirection']==this['Direction']['LEFT']))this['currentDirection']=this['Direction']['LEFT'];
else{
if(this['currentDirection']!=this['Direction']['RIGHT']&&(ig['input']['pressed']('right')||this['touchControlDirection']==this['Direction']['RIGHT']))this['currentDirection']=this['Direction']['RIGHT'];

}this['currentDirection']==this['Direction']['LEFT']&&!ig['input']['state']('left')&&this['touchControlDirection']!=this['Direction']['LEFT']?(this['horizontalMovementPercent']=-0.7,this['currentDirection']=this['Direction']['STRAIGHT']):this['currentDirection']==this['Direction']['RIGHT']&&!ig['input']['state']('right')&&this['touchControlDirection']!=this['Direction']['RIGHT']&&(this['horizontalMovementPercent']=0.7,this['currentDirection']=this['Direction']['STRAIGHT']),this['currentDirection']==this['Direction']['STRAIGHT']&&0x0!=this['horizontalMovementPercent']?0x0<this['horizontalMovementPercent']?(this['horizontalMovementPercent']+=-this['horizontalPercentMovementSpeed']*ig['system']['tick'],0x0>this['horizontalMovementPercent']&&(this['horizontalMovementPercent']=0x0)):(this['horizontalMovementPercent']+=this['horizontalPercentMovementSpeed']*ig['system']['tick'],0x0<this['horizontalMovementPercent']&&(this['horizontalMovementPercent']=0x0)):this['currentDirection']==this['Direction']['LEFT']&&-0x1!=this['horizontalMovementPercent']?(this['horizontalMovementPercent']+=-this['horizontalPercentMovementSpeed']*ig['system']['tick'],-0x1>this['horizontalMovementPercent']&&(this['horizontalMovementPercent']=-0x1)):this['currentDirection']==this['Direction']['RIGHT']&&0x1!=this['horizontalMovementPercent']&&(this['horizontalMovementPercent']+=this['horizontalPercentMovementSpeed']*ig['system']['tick'],0x1<this['horizontalMovementPercent']&&(this['horizontalMovementPercent']=0x1));

},'steeringWheelUpdate':function(){
ig['steeringWheel']['poll'](),this['horizontalMovementPercent']=ig['steeringWheel']['steering'],ig['steeringWheel']['clearPressed']();

},'horizontalMovementUpdate':function(){
ig['steeringWheel']['isSupported']?this['steeringWheelUpdate']():this['touchAndKeyboardControlUpdate'](),this['roadPosX']+=1.4*(this['horizontalMovementPercent']*this['currentSpeed']/this['baseMaxSpeed']*(0x0==this['touchControlDirection']?0x1:this['touchSpeedPercentage']))*this['gameSpeedMultiplier']*ig['system']['tick'],this['currentFrame']=0x0==this['horizontalMovementPercent']?0x5:0x0<this['horizontalMovementPercent']?0x5-Math['floor'](0x4*Math['abs'](this['horizontalMovementPercent'])):0x5+Math['floor'](0x4*Math['abs'](this['horizontalMovementPercent'])),this['collided']?(this['currentCollisionSide']==this['CollisionSide']['LEFT']&&this['roadPosX']<this['horLimit']?(this['roadPosX']=this['horLimit'],0x0>this['horizontalMovementPercent']&&(this['currentFrame']=0x7)):this['currentCollisionSide']==this['CollisionSide']['RIGHT']&&this['roadPosX']>this['horLimit']&&(this['roadPosX']=this['horLimit'],0x0<this['horizontalMovementPercent']&&(this['currentFrame']=0x3)),this['currentCollisionSide']=null):this['roadPosX']<-this['laneLimit']?(this['roadPosX']=-this['laneLimit'],0x0>this['horizontalMovementPercent']&&(this['currentFrame']=0x7)):this['roadPosX']>this['laneLimit']&&(this['roadPosX']=this['laneLimit'],0x0<this['horizontalMovementPercent']&&(this['currentFrame']=0x3));

},'speedUpUpdate':function(){
this['speedUpEnabled']&&0x0<=this['speedUpTimer']['delta']()&&(this['speedUpEnabled']=!0x1,this['accel']=this['baseAccel']);

},'accelerationUpdate':function(){
0x0>=this['fuel']&&(this['currentSpeed']=this['decceleration'](this['currentSpeed'],this['noFuelDecel'],ig['system']['tick']),this['currentSpeed']=this['limit'](this['currentSpeed'],0x0,this['maxSpeed'])),this['collided']?(this['onCollision']=!0x0,this['collided']=!0x1):this['onCollision']=!0x1;

},'updateCollisionBox':function(_0xca8096){
this['length']=this['baseLength']*_0xca8096,this['width']=this['baseWidth']*_0xca8096,this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
};

},'startAcceleration':function(){
this['accelerating']=!0x0,ig['soundHandler']['sfxPlayer']['play']('carLoop');

},'pause':function(){
this['paused']=!0x0,this['speedUpTimer']['pause']();

},'resume':function(){
this['paused']=!0x1,this['speedUpTimer']['unpause']();

},'curveUpdate':function(_0x421be3,_0xe299b1){
this['roadPosX']-=0x18*(_0x421be3*_0xe299b1*(this['currentSpeed']/this['baseMaxSpeed'])*ig['system']['tick'])*this['gameSpeedMultiplier'];

},'updateHitbox':function(_0x16af19){
this['pos']['x']=this['x']-this['halfWidth'],this['pos']['y']=this['z']%_0x16af19;

},'getSmokeOffset':function(){
return 0x5==this['currentFrame']?0x0:0x5>this['currentFrame']?0.06*-(0x1-this['currentFrame']/0x4):0.06*((this['currentFrame']-0x5)/0x4);

},'getSegment':function(){
return this['segment'];

},'getSpeed':function(){
return this['currentSpeed']*this['gameSpeedMultiplier'];

},'acceleration':function(_0x28444a,_0x3c6fe4,_0x5a0c04){
return _0x28444a+_0x3c6fe4*_0x5a0c04;

},'decceleration':function(_0x116f59,_0x3c5686,_0x444c55){
return _0x116f59-_0x3c5686*_0x444c55;

},'limit':function(_0x964abb,_0x3f7e29,_0x129459){
return Math['max'](_0x3f7e29,Math['min'](_0x964abb,_0x129459));

},'drawPlayer':function(_0x133c26){
void 0x0==_0x133c26&&(_0x133c26=0x1),this['drawSprite'](_0x133c26);

},'drawSprite':function(_0x289758){
this['ctx']['setTransform'](0x1,0x0,0x0,0x1,ig['system']['width']/0x2+this['shake']|0x0,this['initialDestPos']['y']+this['shake']|0x0),this['ctx']['drawImage'](this['image']['data'],this['currentFrame']%this['spriteColumnCount']*this['frameSize']['x']|0x0,Math['floor'](this['currentFrame']/this['spriteColumnCount'])*this['frameSize']['y']|0x0,this['frameSize']['x'],this['frameSize']['y'],-this['initialDestSize']['wHalf']*_0x289758,0x0,this['initialDestSize']['w']*_0x289758,this['initialDestSize']['h']*_0x289758),this['drawFuelIcon'](_0x289758);

},'drawFuelIcon':function(_0x2e383f){
this['fuelIconAnimating']&&(this['ctx']['globalAlpha']=this['fuelAnimationAlpha'],this['ctx']['drawImage'](this['fuelIcon']['data'],this['currentFuelFrame']%this['fuelColumnCount']*this['fuelFrameWidth'],Math['floor'](this['currentFuelFrame']/this['fuelColumnCount'])*this['fuelFrameHeight'],this['fuelFrameWidth'],this['fuelFrameHeight'],0.25*-this['fuelFrameWidth']*_0x2e383f,(this['fuelAnimationY']-this['fuelFrameHeight']/0x2)*_0x2e383f,0.5*this['fuelFrameWidth']*_0x2e383f,0.5*this['fuelFrameHeight']*_0x2e383f),this['ctx']['globalAlpha']=0x1);

},'touchSpeedPercentage':0x0,'moveLeft':function(_0x528150){
this['touchControlDirection']=this['Direction']['LEFT'],this['touchSpeedPercentage']=_0x528150;

},'moveRight':function(_0x44d493){
this['touchControlDirection']=this['Direction']['RIGHT'],this['touchSpeedPercentage']=_0x44d493;

},'moveStraight':function(){
this['touchControlDirection']=this['Direction']['STRAIGHT'],this['touchSpeedPercentage']=0x0;

},'check':function(_0x40459c){
this['collisionEnabled']&&(_0x40459c instanceof EntityCollectible?_0x40459c['isCollected']()||_0x40459c['collect']():(this['collided']=!0x0,_0x40459c['pos']['y']+_0x40459c['size']['y']-0xa<this['pos']['y']&&(this['currentCollisionSide']=this['CollisionSide']['BACK']),_0x40459c['pos']['y']>this['pos']['y']+this['size']['y']-0x64?(this['onCollideFront'](),this['slowDown'](_0x40459c['currentSpeed']),this['currentCollisionSide']=this['CollisionSide']['FRONT']):_0x40459c['pos']['x']<this['pos']['x']?(this['horLimit']=_0x40459c['offset']+0.21,this['currentCollisionSide']=this['CollisionSide']['LEFT']):(this['horLimit']=_0x40459c['offset']-0.21,this['currentCollisionSide']=this['CollisionSide']['RIGHT']),!this['onCollision']&&this['currentCollisionSide']!=this['CollisionSide']['BACK']&&(ig['soundHandler']['sfxPlayer']['play']('carBump'),this['callbackShake']())));

},'slowDown':function(_0x4c5aa9){
this['currentSpeed']=0.84*_0x4c5aa9;

},'speedUp':function(){
0x0<this['carBoostSFXTimer']['delta']()&&this['carBoostSFXTimer']['reset'](),this['speedUpEnabled']=!0x0,this['accel']=this['baseAccel']*this['speedUpSpeedMultiplier'],this['speedUpTimer']['reset']();

},'getSpeedUpMaxPercentage':function(){
return this['currentSpeed']<=this['baseMaxSpeed']?0x0:(this['currentSpeed']-this['baseMaxSpeed'])/this['speedUpAdditionalSpeed'];

},'setRank':function(_0x31bef5){
_0x31bef5!=this['currentRank']&&(this['currentRank']=_0x31bef5);

},'stopCarLoopSFX':function(){
ig['soundHandler']['sfxPlayer']['stop']('carLoop');

},'resumeCarLoopSFX':function(){
ig['soundHandler']['sfxPlayer']['play']('carLoop');

},'setFrontSegment':function(_0x5ab1d8){
this['frontSegment']=_0x5ab1d8;

},'setRearSegment':function(_0x3e5b12){
this['rearSegment']=_0x3e5b12;

},'getCharacterRank':function(){
return this['currentRank']+0x1;

},'finish':function(){
this['finished']=!0x0;

},'setFinishTime':function(_0x543626){
this['finishTime']=_0x543626;

},'getFinishTime':function(){
return this['finishTime'];

},'getSegmentIndex':function(){
return this['segment']['index'];

},'addFuel':function(){
this['fuel']+=this['collectibleFuelVal'],this['fuel']>this['maxFuel']&&(this['fuel']=this['maxFuel']),this['animateFuelIcon']();

},'addRVFuel':function(){
this['fuel']+=this['rvFuelVal'],this['fuel']>this['maxFuel']&&(this['fuel']=this['maxFuel']),this['animateFuelIcon']();

},'noFuel':function(){
return 0x0==this['fuel'];

},'isMoving':function(){
return 0x0<this['currentSpeed'];

},'animateFuelIcon':function(){
this['fuelIconAnimating']=!0x0,this['fuelAnimationAlpha']=0x1,this['fuelAnimationY']=0x0;

},'fuelAnimationUpdate':function(){
this['fuelIconAnimating']&&(this['animFuelFrame']+=this['fuelAnimeSpeed']*ig['system']['tick'],this['animFuelFrame']>=this['numberOfFuelFrames']&&(this['animFuelFrame']-=this['numberOfFuelFrames']),this['currentFuelFrame']=Math['floor'](this['animFuelFrame']),this['fuelAnimationY']-=this['fuelAnimationVerticalSpeed']*ig['system']['tick'],this['fuelAnimationAlpha']-=this['fuelAnimationAlphaOutSpeed']*ig['system']['tick'],0x0>=this['fuelAnimationAlpha']&&(this['fuelAnimationAlpha']=0x0,this['fuelIconAnimating']=!0x1));

},'updateGameRoadWidth':function(_0x4da8a7){
this['gameRoadWidth']=_0x4da8a7,this['drawScale']=this['gameHalfWidth']*this['characterScale']*this['gameRoadWidth'],this['destScale']=this['cameraScale']*this['scale']['x']*this['drawScale'],this['initialDestSize']['w']=this['frameSize']['x']*this['destScale']|0x0,this['initialDestSize']['h']=this['frameSize']['y']*this['destScale']|0x0,this['initialDestSize']['wHalf']=0.5*this['initialDestSize']['w']|0x0,this['initialDestPos']['x']=this['gameHalfWidth'],this['initialDestPos']['y']=this['gameHeight']-this['initialDestSize']['h'];

},'interpolate':function(_0x1dfcfe,_0x232d2b,_0x7ec576){
return _0x1dfcfe+(_0x232d2b-_0x1dfcfe)*_0x7ec576;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.lens-flare')['requires']('impact.entity')['defines'](function(){
EntityLensFlare=ig['Entity']['extend']({
'init':function(_0x36a96f,_0x312d3d,_0x568930){
this['parent'](_0x36a96f,_0x312d3d,_0x568930),this['flareImage1']=ig['game']['images']['flareImage1'],this['flareImage2']=ig['game']['images']['flareImage2'],this['flareImage3']=ig['game']['images']['flareImage3'],this['flareImage4']=ig['game']['images']['flareImage4'],this['flareImage5']=ig['game']['images']['flareImage5'],this['flareImage6']=ig['game']['images']['flareImage6'],this['flareImage7']=ig['game']['images']['flareImage7'],this['zIndex']=ig['game']['entitiesZIndex']['Game']+0xa,this['baseMainPoint']={
'x':0.5*ig['system']['width'],'y':0.15*ig['system']['height']
},this['mainPoint']={
'x':this['baseMainPoint']['x'],'y':this['baseMainPoint']['y']
},this['rotationOffset']=-0x1e+0x3c*Math['random'](),this['baseTargetPoint']={
'x':0.45*ig['system']['width'],'y':0.8*ig['system']['height']
},this['targetPoint']={
'x':this['baseTargetPoint']['x'],'y':this['baseTargetPoint']['y']
},this['mainPointHorLength']=0x32,this['targetHorLength']=this['mainPointVerLength']=0xa,this['midPoint']={
'x':0.5*ig['system']['width'],'y':0.5*ig['system']['height']
},this['flareRadius']=Math['sqrt'](Math['pow'](this['targetPoint']['x']-this['mainPoint']['x'],0x2)+Math['pow'](this['targetPoint']['y']-this['mainPoint']['y'],0x2)),this['newFlareAngle']=this['flareAngle']=Math['atan2'](this['targetPoint']['y']-this['mainPoint']['y'],this['targetPoint']['x']-this['mainPoint']['x']),this['flares']=[{
'image':this['flareImage1'],'alpha':0.5,'x':0xc8,'y':-0x8c,'p':0.2,'drawX':0x0,'drawY':0x0
},{
'image':this['flareImage2'],'alpha':0.5,'x':-0x32,'y':-0x8c,'p':0.4,'drawX':0x0,'drawY':0x0
},{
'image':this['flareImage3'],'alpha':0.5,'x':0x28,'y':0x28,'p':0.4,'drawX':0x0,'drawY':0x0
},{
'image':this['flareImage4'],'alpha':0.5,'x':0x28,'y':-0x140,'p':1.2,'drawX':0x0,'drawY':0x0
},{
'image':this['flareImage5'],'alpha':0.5,'x':-0x1e,'y':-0x208,'p':1.6,'drawX':0x0,'drawY':0x0
},{
'image':this['flareImage6'],'alpha':0.5,'x':-0x1e,'y':-0x2d0,'p':2.4,'drawX':0x0,'drawY':0x0
},{
'image':this['flareImage7'],'alpha':0.5,'x':0xa0,'y':-0x398,'p':2.4,'drawX':0x0,'drawY':0x0
}],this['cosAngle']=Math['cos'](this['flareAngle']),this['sinAngle']=Math['sin'](this['flareAngle']);

},'update':function(){
this['parent'](),this['newFlareAngle']=Math['atan2'](this['targetPoint']['y']-this['mainPoint']['y'],this['targetPoint']['x']-this['mainPoint']['x']),this['flareRadius']=Math['sqrt'](Math['pow'](this['targetPoint']['x']-this['mainPoint']['x'],0x2)+Math['pow'](this['targetPoint']['y']-this['mainPoint']['y'],0x2)),this['newFlareAngle']!=this['flareAngle']&&(this['flareAngle']=this['newFlareAngle'],this['cosAngle']=Math['cos'](this['flareAngle']),this['sinAngle']=Math['sin'](this['flareAngle'])),this['updateFlares']();

},'updateFlares':function(){
for(var _0x1522c8=0x0;
_0x1522c8<this['flares']['length'];
_0x1522c8++){
var _0x1aadeb=this['flares'][_0x1522c8];
_0x1aadeb['drawX']=this['mainPoint']['x']+this['cosAngle']*this['flareRadius']*_0x1aadeb['p']+_0x1aadeb['x'],_0x1aadeb['drawY']=this['mainPoint']['y']+this['sinAngle']*this['flareRadius']*_0x1aadeb['p']+_0x1aadeb['y'];

}
},'updatePos':function(_0x3974df,_0x1b5d76,_0x8684a){
this['roadRotation']=(_0x8684a+this['rotationOffset'])*Math['PI']/0xb4,this['mainPoint']['x']=this['baseMainPoint']['x']-_0x3974df*this['mainPointHorLength']-0x2bc*Math['sin'](this['roadRotation']),this['mainPoint']['y']=this['baseMainPoint']['y']+_0x1b5d76/0xbb8*this['mainPointVerLength']-0xc8*Math['sin'](this['roadRotation']),this['targetPoint']['x']=this['baseTargetPoint']['x'],this['targetPoint']['y']=this['baseTargetPoint']['y'];

},'draw':function(){
this['parent']();

},'parentDraw':function(_0xc941c6){
if(!(0x0>Math['cos'](this['roadRotation']))){
var _0x35fe69=0x0,_0x31512f=Math['abs'](Math['sin'](this['roadRotation']));
0.2>_0x31512f&&(_0x35fe69=(0.2-_0x31512f)/0.2),0x0!=_0x35fe69&&(_0xc941c6['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),this['drawFlares'](_0xc941c6,_0x35fe69),_0xc941c6['globalAlpha']=0x1);

}
},'drawFlares':function(_0x4048f9,_0xc7c5c2){
for(var _0x1771c8=0x0;
_0x1771c8<this['flares']['length'];
_0x1771c8++){
var _0x6a2d03=this['flares'][_0x1771c8];
_0x4048f9['globalAlpha']=_0xc7c5c2*_0x6a2d03['alpha'],_0x4048f9['drawImage'](_0x6a2d03['image']['data'],_0x6a2d03['drawX']-0.5*_0x6a2d03['image']['width'],_0x6a2d03['drawY']-0.5*_0x6a2d03['image']['height']);

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.map')['requires']('impact.entity')['defines'](function(){
EntityMap=ig['Entity']['extend']({
'pos':{
'x':0x0,'y':0x0
},'posOffset':{
'x':0x0,'y':0x96
},'init':function(_0x4b0ece,_0x2500cb,_0x3a20a6){
this['parent'](_0x4b0ece,_0x2500cb,_0x3a20a6),this['gridGradientColorStop1']='#b8d9ce',this['gridGradientColorStop2']='#23333c',this['trackFill']='white',this['enemyCarFill']='#b3e6bc',this['mapBG']=this['enemyCarOutline']='#23333c',this['mapBGTop']=ig['game']['images']['mapBGTop'],this['arrow']=ig['game']['images']['mapArrow'],this['enemyCars']=_0x3a20a6['enemyCars'],this['character']=_0x3a20a6['character'],this['ctx']=ig['system']['context'],this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['roadSegments']=_0x3a20a6['roadSegments'],this['endSegment']=_0x3a20a6['endSegment'],this['size']={
'x':this['mapBGTop']['width'],'y':this['mapBGTop']['height']
},this['mapPoints']=[{
'x':0x0,'y':0x12c
},{
'x':0x0,'y':0x0
}],this['alpha']=0x1,this['gridSize']=0x2d,this['gridCount']=0xc,this['gridLength']=this['gridSize']*this['gridCount'],this['prevPos']={
'x':this['pos']['x'],'y':this['pos']['y']
},this['maxY']=this['minY']=this['maxX']=this['minX']=this['gridPosY']=this['gridPosX']=0x0;
for(_0x4b0ece=0x2;
_0x4b0ece<this['roadSegments']['length'];
_0x4b0ece++)_0x2500cb=this['roadSegments'][_0x4b0ece]['segmentRotation']*(Math['PI']/0xb4),this['mapPoints']['push']({
'x':this['mapPoints'][_0x4b0ece-0x1]['x']+Math['sin'](_0x2500cb),'y':this['mapPoints'][_0x4b0ece-0x1]['y']-Math['cos'](_0x2500cb),'rotation':_0x2500cb
}),this['updateXY'](this['mapPoints'][_0x4b0ece]);
this['horLength']=this['maxX']-this['minX'],this['verLength']=this['maxY']-this['minY'],this['sizeRatio']=this['size']['x']/this['size']['y'],this['mapRatio']=this['horLength']/this['verLength'],this['mapSizeMultiplier']=0x1,this['mapPos']={
'x':this['pos']['x']+0.5*this['size']['x'],'y':this['pos']['y']+0.5*this['size']['y']
},this['mapSegmentClip']=this['charRoadPosX']=this['pSegmentCount']=0x0,this['resize']();

},'trackUpdate':function(_0x4566ad,_0x271a2f){
this['roadSegments']=_0x4566ad,this['mapSegmentClip']=_0x271a2f,this['mapPoints']=[{
'x':0x0,'y':0x12c
},{
'x':0x0,'y':0x0
}];
for(var _0x374511=0x2;
_0x374511<this['roadSegments']['length'];
_0x374511++){
var _0x228e31=this['roadSegments'][_0x374511]['segmentRotation']*(Math['PI']/0xb4);
this['mapPoints']['push']({
'x':this['mapPoints'][_0x374511-0x1]['x']+Math['sin'](_0x228e31),'y':this['mapPoints'][_0x374511-0x1]['y']-Math['cos'](_0x228e31),'rotation':_0x228e31
}),this['updateXY'](this['mapPoints'][_0x374511]);

}
},'updateXY':function(_0x1fb518){
this['minX']>_0x1fb518['x']?this['minX']=_0x1fb518['x']:this['maxX']<_0x1fb518['x']&&(this['maxX']=_0x1fb518['x']),this['minY']>_0x1fb518['y']?this['minY']=_0x1fb518['y']:this['maxY']<_0x1fb518['y']&&(this['maxY']=_0x1fb518['y']);

},'updateScale':function(_0x2db03a){
this['scale']=_0x2db03a;

},'resize':function(){
this['updateScale'](ig['responsive']['scaleY']),this['updateGradientAndGridStartingPos']();

},'update':function(){
this['parent']();
if(this['prevPos']['x']!=this['pos']['x']||this['prevPos']['y']!=this['pos']['y'])this['prevPos']['x']=this['pos']['x'],this['prevPos']['y']=this['pos']['y'],this['updateGradientAndGridStartingPos']();

},'updateGradientAndGridStartingPos':function(){
this['grd']=ig['system']['context']['createRadialGradient'](0x0,0x0,0x0,0x0,0x0,this['size']['x']/0x2),this['grd']['addColorStop'](0.4,this['gridGradientColorStop1']),this['grd']['addColorStop'](0.9,this['gridGradientColorStop2']),this['gridHorStartingPos']={
'x':0.5*-this['gridLength'],'y':0.5*-this['gridLength']+this['gridSize']
},this['gridVerStartingPos']={
'x':0.5*-this['gridLength']+this['gridSize'],'y':0.5*-this['gridLength']
},this['mapPos']={
'x':0x0,'y':0x0
};

},'drawGrid':function(_0x47aeb1,_0x39d474){
ig['system']['context']['save'](),ig['system']['context']['lineWidth']=0x2,ig['system']['context']['strokeStyle']=this['grd'];
var _0x48f61f=Math['sqrt'](Math['pow'](this['mapPoints'][this['pSegmentCount']]['x'],0x2)+Math['pow'](this['mapPoints'][this['pSegmentCount']]['y'],0x2)),_0x26f96f=Math['atan'](this['mapPoints'][this['pSegmentCount']]['x']/this['mapPoints'][this['pSegmentCount']]['y']);
this['gridPosX']=-_0x48f61f*Math['sin'](0.523599-_0x26f96f),this['gridPosY']=_0x48f61f*Math['cos'](0.523599-_0x26f96f),0x0<this['mapPoints'][this['pSegmentCount']]['y']&&(this['gridPosY']=-this['gridPosY'],this['gridPosX']=-this['gridPosX']);
for(_0x48f61f=0x0;
_0x48f61f<this['gridCount']-0x1;
_0x48f61f++)ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['gridHorStartingPos']['x']+_0x47aeb1+this['gridPosX']%this['gridSize'],this['gridHorStartingPos']['y']+_0x39d474+_0x48f61f*this['gridSize']+this['gridPosY']%this['gridSize']),ig['system']['context']['lineTo'](this['gridHorStartingPos']['x']+_0x47aeb1+this['gridLength']+this['gridPosX']%this['gridSize'],this['gridHorStartingPos']['y']+_0x39d474+_0x48f61f*this['gridSize']+this['gridPosY']%this['gridSize']),ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['gridVerStartingPos']['x']+_0x47aeb1+_0x48f61f*this['gridSize']+this['gridPosX']%this['gridSize'],this['gridVerStartingPos']['y']+_0x39d474+this['gridPosY']%this['gridSize']),ig['system']['context']['lineTo'](this['gridVerStartingPos']['x']+_0x47aeb1+_0x48f61f*this['gridSize']+this['gridPosX']%this['gridSize'],this['gridVerStartingPos']['y']+_0x39d474+this['gridLength']+this['gridPosY']%this['gridSize']),ig['system']['context']['stroke'](),ig['system']['context']['closePath']();
ig['system']['context']['restore']();

},'updateCarPos':function(_0x536fdf,_0x8b67b7){
this['pSegmentCount']=_0x536fdf,this['charRoadPosX']=_0x8b67b7;

},'draw':function(){
var _0x64fddb=0x0;
0x258>=window['innerWidth']&&(_0x64fddb=0x64),this['posOffset']['x']=_0x64fddb,this['parent'](),this['ctx']['save'](),this['ctx']['globalAlpha']=0x1;
var _0x64fddb=this['size']['x']/0x2,_0x306bf2=this['size']['y']/0x2;
this['ctx']['translate'](this['pos']['x'],this['pos']['y']),this['ctx']['scale'](ig['responsive']['fillScale'],ig['responsive']['fillScale']),this['ctx']['translate'](this['posOffset']['x'],this['posOffset']['y']),this['ctx']['beginPath'](),this['ctx']['save'](),this['ctx']['fillStyle']=this['mapBG'],this['ctx']['lineWidth']=0x5,this['ctx']['moveTo'](-_0x64fddb+0x5,-_0x306bf2+0x5),this['ctx']['lineTo'](-_0x64fddb+0xd6,-_0x306bf2+0x5),this['ctx']['lineTo'](-_0x64fddb+0xd2,-_0x306bf2+0x7d),this['ctx']['lineTo'](-_0x64fddb,-_0x306bf2+0x7d),this['ctx']['fill'](),this['ctx']['restore'](),this['ctx']['clip'](),this['drawGrid'](0x0,0x0),this['ctx']['translate'](this['mapPos']['x'],this['mapPos']['y']),this['ctx']['rotate'](0.523599),this['ctx']['translate'](-this['mapPos']['x'],-this['mapPos']['y']),this['ctx']['translate'](this['mapPos']['x']-this['mapPoints'][this['pSegmentCount']]['x'],this['mapPos']['y']-this['mapPoints'][this['pSegmentCount']]['y']),this['ctx']['strokeStyle']=this['trackFill'],this['ctx']['lineWidth']=0x16*this['mapSizeMultiplier'],this['ctx']['beginPath'](),this['ctx']['moveTo'](this['mapPoints'][this['mapSegmentClip']]['x'],this['mapPoints'][this['mapSegmentClip']]['y']);
for(_0x4edc7a=this['mapSegmentClip']+0x1;
_0x4edc7a<this['mapPoints']['length']-0x2;
_0x4edc7a++)this['ctx']['lineTo'](this['mapPoints'][_0x4edc7a]['x']*this['mapSizeMultiplier'],this['mapPoints'][_0x4edc7a]['y']*this['mapSizeMultiplier']);
this['ctx']['stroke']();
for(var _0x4edc7a=0x0;
_0x4edc7a<this['enemyCars']['length'];
_0x4edc7a++){
var _0x24f7cc=this['enemyCars'][_0x4edc7a],_0x21126c=_0x24f7cc['getSegmentIndex']();
_0x21126c<this['mapSegmentClip']||(_0x21126c=this['mapPoints'][_0x21126c],this['ctx']['globalAlpha']=0x1*_0x24f7cc['alpha'],this['ctx']['fillStyle']=this['enemyCarFill'],this['ctx']['strokeStyle']=this['enemyCarOutline'],this['ctx']['lineWidth']=0x2,this['ctx']['beginPath'](),this['ctx']['arc'](_0x21126c['x']*this['mapSizeMultiplier']+0xc*Math['cos'](_0x21126c['rotation'])*_0x24f7cc['offset'],_0x21126c['y']*this['mapSizeMultiplier']+0xc*Math['sin'](_0x21126c['rotation'])*_0x24f7cc['offset'],0x7*this['mapSizeMultiplier'],0x0,0x2*Math['PI']),this['ctx']['fill'](),this['ctx']['stroke']());

}this['ctx']['globalAlpha']=0x1,this['ctx']['translate'](this['mapPoints'][this['pSegmentCount']]['x']*this['mapSizeMultiplier']+0xc*Math['cos'](this['mapPoints'][this['pSegmentCount']]['rotation'])*this['charRoadPosX'],this['mapPoints'][this['pSegmentCount']]['y']*this['mapSizeMultiplier']+0xc*Math['sin'](this['mapPoints'][this['pSegmentCount']]['rotation'])*this['charRoadPosX']),this['ctx']['rotate'](this['mapPoints'][this['pSegmentCount']]['rotation']),this['arrow']['draw'](0.5*-this['arrow']['width'],0.5*-this['arrow']['height']),this['ctx']['restore'](),this['ctx']['globalAlpha']=0x1,this['ctx']['translate'](this['pos']['x'],this['pos']['y']),this['ctx']['scale'](ig['responsive']['fillScale'],ig['responsive']['fillScale']),this['ctx']['translate'](this['posOffset']['x'],this['posOffset']['y']),this['mapBGTop']['draw'](-_0x64fddb,-_0x306bf2),this['ctx']['globalAlpha']=0x1,this['ctx']['resetTransform'](),this['drawSpeedIndicator']();

},'drawSpeedIndicator':function(){
this['ctx']['save'](),this['ctx']['translate'](this['pos']['x'],this['pos']['y']),this['ctx']['scale'](ig['responsive']['fillScale'],ig['responsive']['fillScale']),this['ctx']['translate'](this['posOffset']['x'],this['posOffset']['y']),this['ctx']['fillStyle']='#63d277',this['ctx']['font']='normal\x2015px\x20text-font',this['ctx']['textAlign']='right';
var _0x5386b7=_STRINGS['Game']['UnitSpeed']['miles-per-hour']['unit'],_0x26d4be=Math['round'](ig['game']['player']['currentSpeed']/0x12c*_STRINGS['Game']['UnitSpeed']['miles-per-hour']['conversion']);
this['ctx']['fillText'](_0x26d4be+'\x20'+_0x5386b7,0x5a,0x28),this['ctx']['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.enemy')['requires']('impact.entity')['defines'](function(){
EntityEnemy=ig['Entity']['extend']({
'Direction':{
'STRAIGHT':0x0,'LEFT':0x1,'RIGHT':0x2
},'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['B'],'accelerating':!0x1,'finished':!0x1,'isVisible':!0x0,'finishTime':null,'p':{

},'CollisionSide':{
'FRONT':0x0,'BACK':0x1,'LEFT':0x2,'RIGHT':0x3
},'player':!0x1,'init':function(_0xe99770,_0x203ec7,_0x19430e){
this['parent'](_0xe99770,_0x203ec7,_0x19430e),this['cars']=ig['game']['images']['carsArray'],this['initProps'](_0x19430e),this['speedUpTimer']=new ig['Timer'](this['speedUpLimit']);

},'initProps':function(_0x1646fa){
this['ctx']=_0x1646fa['ctxt'],this['callbackSpawnSmoke']=_0x1646fa['callbackSpawnSmoke'],this['carCount']=_0x1646fa['carCount'],this['repositionCarToTheFront']=_0x1646fa['repositionCarToTheFront'],this['continueAlphaAnimation']=this['continueAlphaAnimation']['bind'](this),this['alphaAnimationCompleted']=this['alphaAnimationCompleted']['bind'](this),this['name']=_0x1646fa['name'],this['animatingAlpha']=!0x1,this['currentLap']=this['alpha']=0x1,this['totalLaps']=_0x1646fa['totalLaps'],this['spriteSheetColumns']=0x4,this['spriteSheetRows']=0x3,this['maxFrameCount']=0xa,this['currentSpriteFrame']=this['cars'][this['carCount']%this['cars']['length']],this['zIndex']=ig['game']['entitiesZIndex']['Game'],this['size']={
'x':this['currentSpriteFrame']['width']/this['spriteSheetColumns'],'y':this['currentSpriteFrame']['height']/this['spriteSheetRows']
},this['frameSize']={
'x':this['size']['x'],'y':this['size']['y']
},this['spriteColumnCount']=0x4,this['currentFrame']=0x0,this['frameCount']=0x2,this['rearSegment']=this['frontSegment']=this['currentSegment']=null,this['speedUpEnabled']=!0x1,this['speedUpSpeedMultiplier']=1.1,this['speedUpLimit']=0x3,this['gameSpeedMultiplier']=0x1,this['currentCollisionSide']=null,this['baseLength']=0x186,this['baseWidth']=0x9b,this['length']=this['baseLength'],this['width']=this['baseWidth'],this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['playerX']=0x0,this['size']={
'x':this['width'],'y':this['length']
},this['currentDirection']=this['Direction']['STRAIGHT'],this['z']=_0x1646fa['z'],this['smokeZDistance']=0xa,this['smokeZ']=this['z']+this['smokeZDistance'],this['offset']=_0x1646fa['offset'],this['offsetLimit']=0.6,this['targetOffset']=this['offset'],this['percent']=0x0,this['scale']=0.8,this['scaleSize']={
'x':this['frameSize']['x']*this['scale'],'y':this['frameSize']['y']*this['scale']
},this['maxSpeed']=this['baseMaxSpeed']=_0x1646fa['maxSpeed'],this['accel']=this['baseAccel']=this['baseMaxSpeed']/0x6,this['decel']=0.5*this['baseMaxSpeed'],this['currentSpeed']=0x0,this['horizontalPercentMovementSpeed']=0xa,this['horizontalMovementPercent']=0x0,this['smokeDelay']=0.01,this['smokeTimer']=new ig['Timer'](this['smokeDelay']),this['shakeduration']=this['shake']=this['roadPosX']=0x0,this['shakeSpeed']=0x78,this['paused']=this['collided']=this['slowedDown']=!0x1,this['loop']=0x0,this['laneChangeMinDelay']=0x1,this['laneChangeMaxDelay']=0x3,this['currentLaneChangeDelay']=0x0,this['horSpeed']=0.2,this['changingLane']=!0x1,this['updateLaneChangeDelay'](),this['changeLaneTimer']=new ig['Timer'](this['currentLaneChangeDelay']);

},'updateCollisionBox':function(_0x525ef8){
this['length']=this['baseLength']*_0x525ef8,this['width']=this['baseWidth']*_0x525ef8,this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
};

},'startAcceleration':function(){
this['accelerating']=!0x0;

},'updateLaneChangeDelay':function(){
this['currentLaneChangeDelay']=this['laneChangeMinDelay']+Math['random']()*(this['laneChangeMaxDelay']-this['laneChangeMinDelay']);

},'pause':function(){
this['animationTween']&&this['animationTween']['pause'](),this['paused']=!0x0;

},'resume':function(){
this['animationTween']&&this['animationTween']['resume'](),this['paused']=!0x1;

},'smokeUpdate':function(){
0x0<this['smokeTimer']['delta']()&&(this['callbackSpawnSmoke'](this['z']-0x64,this['offset']+this['getSmokeOffset']()),this['smokeTimer']['reset']());

},'getSmokeOffset':function(){
return 0x0;

},'speedUpUpdate':function(){
this['speedUpEnabled']&&0x0<=this['speedUpTimer']['delta']()&&(this['speedUpEnabled']=!0x1,this['accel']=this['baseAccel']),!this['speedUpEnabled']&&this['maxSpeed']!=this['baseMaxSpeed']&&(this['maxSpeed']-=0.05*this['baseMaxSpeed'],this['maxSpeed']<this['baseMaxSpeed']&&(this['maxSpeed']=this['baseMaxSpeed']));

},'movementUpdate':function(){
this['speedUpUpdate'](),this['z']=this['increase'](this['z'],ig['system']['tick']*this['getSpeed']());

},'curveUpdate':function(_0x40118b,_0x209e8f){
this['roadPosX']-=_0x40118b*_0x209e8f*(this['currentSpeed']/this['baseMaxSpeed']);

},'updateHitbox':function(_0x15cff7){
this['pos']['x']=this['x']-this['halfWidth'],this['pos']['y']=this['z']%_0x15cff7,!this['finished']&&Math['floor'](this['z']/_0x15cff7)>this['currentLap']&&(this['currentLap']=Math['floor'](this['z']/_0x15cff7),this['currentLap']>this['totalLaps']&&this['finish']());

},'update':function(){
this['parent'](),this['paused']||(this['shakeduration']+=this['shakeSpeed']*ig['system']['tick'],this['shake']=Math['sin'](this['shakeduration']),this['accelerating']&&(this['changeLaneCheck'](),this['changeLaneUpdate'](),this['accelerationUpdate'](),this['smokeUpdate'](),this['checkPlayer']()));

},'changeLaneCheck':function(){
!this['changingLane']&&0x0<=this['changeLaneTimer']['delta']()&&(this['changingLane']=!0x0,0.4>=Math['random']()?(this['targetOffset']=this['playerX'],this['targetOffset']<-this['offsetLimit']?this['targetOffset']=-this['offsetLimit']:this['targetOffset']>this['offsetLimit']&&(this['targetOffset']=this['offsetLimit'])):this['targetOffset']=-this['offsetLimit']+0x2*Math['random']()*this['offsetLimit']);

},'changeLaneUpdate':function(){
if(this['changingLane']&&this['offset']!=this['targetOffset']){
var _0x1191c8=this['currentSpeed']/this['baseMaxSpeed']*ig['system']['tick']*this['horSpeed']*this['gameSpeedMultiplier'];
this['offset']<this['targetOffset']?(this['offset']+=_0x1191c8,this['offset']>this['targetOffset']&&(this['offset']=this['targetOffset'],this['resetChangeLaneHandler']())):(this['offset']-=_0x1191c8,this['offset']<this['targetOffset']&&(this['offset']=this['targetOffset'],this['resetChangeLaneHandler']()));

}
},'resetChangeLaneHandler':function(){
this['updateLaneChangeDelay'](),this['changeLaneTimer']['set'](this['currentLaneChangeDelay']),this['changingLane']=!0x1;

},'getCurrentSpeed':function(){

},'getSpeed':function(){
return this['currentSpeed']*this['gameSpeedMultiplier'];

},'accelerationUpdate':function(){
this['slowedDown']?this['slowedDown']=!0x1:this['currentSpeed']<this['maxSpeed']?(this['currentSpeed']=this['acceleration'](this['currentSpeed'],this['accel'],ig['system']['tick']),this['currentSpeed']=this['limit'](this['currentSpeed'],0x0,this['maxSpeed'])):this['currentSpeed']>this['maxSpeed']&&(this['currentSpeed']=this['acceleration'](this['currentSpeed'],0.5*-this['accel'],ig['system']['tick'])),this['collided']=!0x1;

},'slowDown':function(_0x2142b6){
this['currentSpeed']=0.9*_0x2142b6;

},'acceleration':function(_0x3fbc71,_0x1d1bac,_0x408b0f){
return _0x3fbc71+_0x1d1bac*_0x408b0f;

},'limit':function(_0x555fd5,_0x105b6f,_0x344710){
return Math['max'](_0x105b6f,Math['min'](_0x555fd5,_0x344710));

},'updateSpriteFrame':function(_0x72f58b){
this['playerX']=_0x72f58b,_0x72f58b=(this['offset']-_0x72f58b)/0.8,0x1<_0x72f58b?_0x72f58b=0x1:-0x1>_0x72f58b&&(_0x72f58b=-0x1),this['currentFrame']=0x0==_0x72f58b?0x5:0x0>_0x72f58b?0x5-Math['floor'](0x4*Math['abs'](_0x72f58b)):0x5+Math['floor'](0x4*Math['abs'](_0x72f58b)),this['offset']<this['targetOffset']?(this['currentFrame']-=0x1,0x0>this['currentFrame']&&(this['currentFrame']=0x0)):this['offset']>this['targetOffset']&&(this['currentFrame']+=0x1,this['currentFrame']>this['maxFrameCount']-0x1&&(this['currentFrame']=this['maxFrameCount']-0x1));

},'draw':function(){
this['parent']();

},'check':function(_0x1d01c0){
_0x1d01c0 instanceof EntityCollectible||(this['collided']=!0x0,_0x1d01c0['pos']['y']>this['pos']['y']+this['size']['y']-0x64?(this['slowDown'](_0x1d01c0['currentSpeed']),this['currentCollisionSide']=this['CollisionSide']['FRONT']):_0x1d01c0['pos']['y']+_0x1d01c0['size']['y']-0xa<this['pos']['y']?this['currentCollisionSide']=this['CollisionSide']['BACK']:this['horizontalCollision']());

},'checkPlayer':function(){
ig['game']['player']&&(this['isVisible']=this['pos']['y']+this['size']['y']>ig['game']['player']['pos']['y']+ig['game']['player']['size']['y']?!0x0:!0x1);

},'horizontalCollision':function(){
this['changingLane']&&(this['targetOffset']=this['offset'],this['resetChangeLaneHandler']());

},'increase':function(_0x2653fe,_0x536c85){
return _0x2653fe+_0x536c85;

},'speedUp':function(){
this['speedUpEnabled']=!0x0,this['maxSpeed']=this['baseMaxSpeed']*this['speedUpSpeedMultiplier'],this['accel']=this['baseAccel']*this['speedUpSpeedMultiplier'],this['speedUpTimer']['reset']();

},'getSegment':function(){
return this['currentSegment'];

},'setSegment':function(_0x1eac79){
this['currentSegment']=_0x1eac79,this['currentSegment']['cars']['push'](this);

},'updateSegment':function(_0x2280bb){
this['currentSegment']['cars']['splice'](this['currentSegment']['cars']['indexOf'](this),0x1),this['currentSegment']=_0x2280bb,this['currentSegment']['cars']['push'](this);

},'setFrontSegment':function(_0x3f4754){
this['frontSegment']=_0x3f4754;

},'setRearSegment':function(_0x3d127c){
this['rearSegment']=_0x3d127c;

},'getSegmentIndex':function(){
return this['currentSegment']['index'];

},'finish':function(){
this['finished']=!0x0;

},'setFinishTime':function(_0x70af9a){
this['finishTime']=_0x70af9a;

},'getFinishTime':function(){
return this['finishTime'];

},'startAlphaAnimation':function(){
this['animatingAlpha']=!0x0,this['animationTween']&&this['animationTween']['stop'](),this['animationTween']=this['tween']({
'alpha':0x0
},0.6,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueAlphaAnimation']
}),this['animationTween']['start']();

},'continueAlphaAnimation':function(){
this['repositionCarToTheFront'](this),this['animationTween']=this['tween']({
'alpha':0x1
},0.6,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['alphaAnimationCompleted']
}),this['animationTween']['start']();

},'alphaAnimationCompleted':function(){
this['animationTween']&&this['animationTween']['stop'](),this['animationTween']=null,this['animatingAlpha']=!0x1;

},'isAnimating':function(){
return this['animatingAlpha'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.smoke')['requires']('impact.entity')['defines'](function(){
EntitySmoke=ig['Entity']['extend']({
'init':function(_0x5152dd,_0x30bed6,_0x2249f4){
this['parent'](_0x5152dd,_0x30bed6,_0x2249f4),this['initProps'](_0x2249f4);

},'initProps':function(_0x3a087e){
this['ctx']=_0x3a087e['ctxt'],this['zIndex']=ig['game']['entitiesZIndex']['Game'],this['size']={
'x':this['image']['width'],'y':this['image']['height']
},this['z']=_0x3a087e['z'],this['offsetX']=_0x3a087e['offsetX']||0x0,this['percent']=this['offsetY']=0x0,this['startScale']=this['scale']=0.15,this['duration']=this['startAlpha']=this['alpha']=0x1,this['smokeTimer']=new ig['Timer'](this['duration']),this['maxSpeed']=this['baseMaxSpeed']=_0x3a087e['maxSpeed'],this['animating']=!0x0,this['paused']=!0x1;

},'reset':function(_0x1139ed,_0x4e98c2){
this['z']=_0x1139ed,this['offsetX']=_0x4e98c2['x']||0x0,this['alpha']=0.75,this['animating']=!0x0,this['smokeTimer']['reset'](),this['paused']=!0x1;

},'movementUpdate':function(){
this['z']+=ig['system']['tick']*this['maxSpeed'];

},'curveUpdate':function(_0x501831,_0x3bfaec){
this['roadPosX']-=_0x501831*_0x3bfaec*(this['currentSpeed']/this['baseMaxSpeed']);

},'update':function(){
this['parent'](),this['animating']&&(0x0>this['smokeTimer']['delta']()?(this['alpha']=-this['smokeTimer']['delta']()/this['duration']*this['startAlpha'],this['scale']=-this['smokeTimer']['delta']()/this['duration']*this['startScale']):(this['alpha']=0x0,this['stop']()));

},'stop':function(){
this['animating']=!0x1,this['callbackReturnSmoke'](this);

},'getCurrentSpeed':function(){

},'getSpeed':function(){
return this['currentSpeed'];

},'accelerationUpdate':function(){
this['currentSpeed']<this['maxSpeed']?(this['currentSpeed']=this['acceleration'](this['currentSpeed'],this['accel'],ig['system']['tick']),this['currentSpeed']=this['limit'](this['currentSpeed'],0x0,this['maxSpeed'])):this['currentSpeed']>this['maxSpeed']&&(this['currentSpeed']=this['acceleration'](this['currentSpeed'],0.5*-this['accel'],ig['system']['tick']));

},'acceleration':function(_0x16f8f1,_0x580bc4,_0x268d3b){
return _0x16f8f1+_0x580bc4*_0x268d3b;

},'limit':function(_0x25b2e5,_0x42321a,_0xaabd59){
return Math['max'](_0x42321a,Math['min'](_0x25b2e5,_0xaabd59));

},'updateSpriteFrame':function(_0x5a937b){
_0x5a937b=(this['offset']-_0x5a937b)/0.8,0x1<_0x5a937b?_0x5a937b=0x1:-0x1>_0x5a937b&&(_0x5a937b=-0x1),this['currentFrame']=0x0==_0x5a937b?0x5:0x0>_0x5a937b?0x5-Math['floor'](0x4*Math['abs'](_0x5a937b)):0x5+Math['floor'](0x4*Math['abs'](_0x5a937b));

},'draw':function(){
this['parent']();

},'pause':function(){
this['paused']=!0x0,this['smokeTimer']['pause']();

},'resume':function(){
this['paused']=!0x1,this['smokeTimer']['unpause']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.pause')['requires']('impact.entity','game.entities.popups.settings','game.entities.buttons.button-generic')['defines'](function(){
EntityPause=EntitySettings['extend']({
'PauseInputs':{
'RESUME':0x0,'RETRY':0x1,'HOME':0x2
},'init':function(_0x417531,_0x1d52f1,_0x2b3bfd){
this['parent'](_0x417531,_0x1d52f1,_0x2b3bfd),this['buttonHomeImage']=ig['game']['images']['buttonHome'],this['buttonRetryImage']=ig['game']['images']['buttonRetry'],this['currentPauseInput']=null,this['callbackHome']=this['callbackHome']['bind'](this),this['callbackRetry']=this['callbackRetry']['bind'](this),this['buttonHome']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonHomeImage'],'clickImage':null,'callback':this['callbackHome'],'zIndex':this['zIndex']+0x2
}),this['buttonHome']['pos']['x']=this['containerPos']['x']+0.75*this['size']['x']-0.5*this['buttonHome']['size']['x'],this['buttonHome']['pos']['y']=this['containerPos']['y']+0.84*this['size']['y']-0.5*this['buttonHome']['size']['y'],this['buttonRetry']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonRetryImage'],'clickImage':null,'callback':this['callbackRetry'],'zIndex':this['zIndex']+0x2
}),this['buttonRetry']['pos']['x']=this['containerPos']['x']+0.25*this['size']['x']-0.5*this['buttonRetry']['size']['x'],this['buttonRetry']['pos']['y']=this['containerPos']['y']+0.84*this['size']['y']-0.5*this['buttonRetry']['size']['y'],this['buttonHome']['enable'](!0x1),this['buttonRetry']['enable'](!0x1),this['transition']=!0x1,this['transitionAlpha']=0x0,this['textFormat']={
'align':'center','fontSize':0x28,'font':'40px\x20text-font','fillStyle':'#63d277','text':_STRINGS['Settings']['Header2'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.5*this['size']['y']
};

},'resize':function(){
this['parent']();

},'update':function(){
this['killed']||(this['buttonHome']['offsetY']=this['pos']['y'],this['buttonRetry']['offsetY']=this['pos']['y'],this['buttonHome']['alpha']=this['alpha'],this['buttonRetry']['alpha']=this['alpha']),this['parent']();

},'updateButton':function(){
if(!this['killed']){
this['parent']();
var _0x6b11bf=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
this['buttonHome']['updateButtonScaling'](_0x6b11bf,_0x6b11bf),this['buttonRetry']['updateButtonScaling'](_0x6b11bf,_0x6b11bf);
var _0x553442=ig['system']['height']/0x2,_0x2721a8=ig['system']['width']/0x2;
this['buttonHome']['pos']['x']=_0x2721a8+0x78*_0x6b11bf-0.5*this['buttonHome']['size']['x'],this['buttonHome']['pos']['y']=_0x553442+0x7d*_0x6b11bf,this['buttonRetry']['pos']['x']=_0x2721a8-0x78*_0x6b11bf-0.5*this['buttonRetry']['size']['x'],this['buttonRetry']['pos']['y']=_0x553442+0x7d*_0x6b11bf;

}
},'draw':function(){
this['killed']||(ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['fillStyle']=this['gradient'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['transition']&&(ig['system']['context']['globalAlpha']=this['transitionAlpha'],ig['system']['context']['fillStyle']=this['transitionGrd'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['globalAlpha']=this['alpha']),this['drawContainer'](ig['system']['context']),ig['system']['context']['globalAlpha']=0x1);

},'enableButtons':function(){
this['parent'](),this['buttonHome']['enable'](!0x0),this['buttonRetry']['enable'](!0x0);

},'disableButtons':function(){
this['parent'](),this['buttonHome']['enable'](!0x1),this['buttonRetry']['enable'](!0x1);

},'callbackOkay':function(){
this['currentPauseInput']=this['PauseInputs']['RESUME'],this['parent']();

},'callbackHome':function(){
this['currentPauseInput']=this['PauseInputs']['HOME'],this['disableButtons'](),this['animateOut']();

},'callbackRetry':function(){
this['currentPauseInput']=this['PauseInputs']['RETRY'],this['disableButtons'](),this['animateTransition']();

},'animateOutCompleted':function(){
this['currentPauseInput']==this['PauseInputs']['RESUME']?this['callback']():this['currentPauseInput']==this['PauseInputs']['RETRY']?ig['game']['director']['reloadLevel']():ig['game']['director']['jumpTo'](LevelTitle);

},'animateTransition':function(){
this['transition']=!0x0,this['tween']({
'pos':{
'x':0x0,'y':0x64
},'alpha':0x0,'transitionAlpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['tween']({

},0.6,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOutCompleted']
})['start']();

},'kill':function(){
this['buttonRetry']['kill'](),this['buttonRetry']=null,this['buttonHome']['kill'](),this['buttonHome']=null,this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.speedup-lines')['requires']('impact.entity')['defines'](function(){
EntitySpeedupLines=ig['Entity']['extend']({
'init':function(_0x2ba6cd,_0x4c69fc,_0x4f6e51){
this['parent'](_0x2ba6cd,_0x4c69fc,_0x4f6e51),this['initProps']();

},'initProps':function(){
this['enabled']=!0x0,this['paused']=!0x1,this['alpha']=0x1,this['cw']=ig['system']['width'],this['ch']=ig['system']['height'],this['numberOfLines']=0x0,this['maxNumberOfLines']=0xc8,this['minLife']=0x1f4,this['maxLife']=0x384,this['minSpeed']=0x4,this['maxSpeed']=0x6,this['minAlpha']=0.5,this['maxAlpha']=0x1,this['minSize']=0x28,this['maxSize']=0x3c,this['minInRad']=0x64,this['maxInRad']=0x96,this['fillColor']='black',this['lines']=[];
for(var _0x3647ba=0x0;
_0x3647ba<this['maxNumberOfLines'];
_0x3647ba++){
var _0x1581cc=this['createLineObject']();
_0x1581cc['xx']=Math['cos'](_0x1581cc['angle']),_0x1581cc['xy']=Math['sin'](_0x1581cc['angle']),this['lines']['push'](_0x1581cc);

}this['midPoint']={
'x':0.5*this['cw'],'y':0.5*this['ch']
};

},'update':function(){
this['parent'](),this['numberOfLines']=Math['round'](ig['game']['player']['currentSpeed']/0x12c*_STRINGS['Game']['UnitSpeed']['miles-per-hour']['conversion']),0x14>this['numberOfLines']?this['numberOfLines']=0x0:this['numberOfLines']>=this['maxNumberOfLines']&&(this['numberOfLines']=this['maxNumberOfLines']),this['midPoint']={
'x':0.5*ig['system']['width'],'y':0.5*ig['system']['height']
};
for(var _0x428ffd=0x0;
_0x428ffd<this['numberOfLines'];
_0x428ffd++)this['updateLine'](this['lines'][_0x428ffd]),0.1>this['lines'][_0x428ffd]['alpha']&&this['resetLine'](this['lines'][_0x428ffd]);

},'draw':function(){
this['parent']();
if(this['enabled']){
var _0x183d53=ig['system']['context'];
_0x183d53['fillStyle']=this['fillColor'];
for(var _0x170963=0x0;
_0x170963<this['numberOfLines'];
_0x170963++)this['drawLine'](_0x183d53,this['lines'][_0x170963]);
_0x183d53['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),_0x183d53['globalAlpha']=0x1;

}
},'updateLine':function(_0x225554){
this['paused']||(_0x225554['curLife']-=_0x225554['speed'],_0x225554['inRadius']+=0x4*_0x225554['speed'],_0x225554['alpha']*=_0x225554['curLife']/_0x225554['life'],_0x225554['size']*=_0x225554['curLife']/_0x225554['life']);

},'drawLine':function(_0x149543,_0x52dcc8){
_0x149543['setTransform'](_0x52dcc8['xx'],_0x52dcc8['xy'],-_0x52dcc8['xy'],_0x52dcc8['xx'],this['midPoint']['x'],this['midPoint']['y']),_0x149543['scale'](ig['responsive']['scaleY'],ig['responsive']['scaleY']),_0x149543['beginPath'](),_0x149543['moveTo'](0x0,_0x52dcc8['inRadius']),_0x149543['lineTo'](_0x52dcc8['size'],_0x52dcc8['outRadius']),_0x149543['lineTo'](-_0x52dcc8['size'],_0x52dcc8['outRadius']),_0x149543['globalAlpha']=_0x52dcc8['alpha']*this['alpha'],_0x149543['fill']();

},'rand':function(_0x4ebccf,_0x1a715c){
return _0x4ebccf+Math['random']()*(_0x1a715c-_0x4ebccf);

},'createLineObject':function(){
var _0x418f05=this['rand'](this['minLife'],this['maxLife']);
return{
'speed':this['rand'](this['minSpeed'],this['maxSpeed']),'life':_0x418f05,'curLife':_0x418f05,'alpha':this['rand'](this['minAlpha'],this['maxAlpha']),'angle':Math['PI']*this['rand'](0x0,0x2),'size':this['rand'](this['minSize'],this['maxSize']),'inRadius':this['rand'](this['minInRad'],this['maxInRad']),'outRadius':this['cw']
};

},'resetLine':function(_0x35fc97){
var _0x18533e=this['rand'](this['minLife'],this['maxLife']);
_0x35fc97['speed']=this['rand'](this['minSpeed'],this['maxSpeed']),_0x35fc97['life']=_0x18533e,_0x35fc97['curLife']=_0x18533e,_0x35fc97['alpha']=this['rand'](this['minAlpha'],this['maxAlpha']),_0x35fc97['angle']=Math['PI']*this['rand'](0x0,0x2),_0x35fc97['size']=this['rand'](this['minSize'],this['maxSize']),_0x35fc97['inRadius']=this['rand'](this['minInRad'],this['maxInRad']),_0x35fc97['outRadius']=this['cw'],_0x35fc97['xx']=Math['cos'](_0x35fc97['angle']),_0x35fc97['xy']=Math['sin'](_0x35fc97['angle']);

},'enable':function(){
this['enabled']=!0x0;

},'disable':function(){
this['enabled']=!0x1;

},'pause':function(){
this['paused']=!0x0;

},'resume':function(){
this['paused']=!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.interactive-box')['requires']('impact.entity')['defines'](function(){
EntityInteractiveBox=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'layer':0x0,'enabled':!0x0,'scale':{
'x':0x1,'y':0x1
},'alpha':0x1,'init':function(_0x55437f,_0x13679d,_0x3eda83){
this['parent'](_0x55437f,_0x13679d,_0x3eda83),_0x3eda83&&(this['callbackPressed']=_0x3eda83['callbackPressed'],this['callbackReleased']=_0x3eda83['callbackReleased']),this['size']=_0x3eda83['size'];

},'setIgnorePause':function(_0x5ebc21){
this['ignorePause']=_0x5ebc21;

},'ready':function(){
this['parent']();

},'clicked':function(){
this['callbackPressed']();

},'clicking':function(){
this['callbackPressed']();

},'released':function(){
this['callbackReleased']&&this['callbackReleased']();

},'leave':function(){
this['callbackReleased']&&this['callbackReleased']();

},'over':function(){

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'callback':function(){

},'disable':function(){
this['type']=ig['Entity']['TYPE']['NONE'];

},'enable':function(){
this['type']=ig['Entity']['TYPE']['A'];

},'kill':function(){
this['layer']=this['size']=this['callback']=null,this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.tutorial')['requires']('impact.entity')['defines'](function(){
EntityTutorial=ig['Entity']['extend']({
'init':function(_0xc30cf0,_0x5730d9,_0x547fdb){
this['parent'](_0xc30cf0,_0x5730d9,_0x547fdb),this['image']=ig['game']['images']['tutorialImage'],this['callbackRemoveTutorial']=_0x547fdb['callbackRemoveTutorial'],this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['scale']=0.5,this['alpha']=0x1,this['rotation']=0.02*-Math['PI'],this['size']={
'x':this['image']['width'],'y':this['image']['height']
},this['halfSize']={
'x':0.5*this['image']['width']|0x0,'y':0.5*this['image']['height']|0x0
};

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
if(!(ig['ua']['mobile']||0x0==this['alpha'])){
var _0x79e5dd=Math['cos'](this['rotation'])*this['scale'],_0x27efd2=Math['sin'](this['rotation'])*this['scale'];
ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['setTransform'](_0x79e5dd,_0x27efd2,-_0x27efd2,_0x79e5dd,this['pos']['x']+this['halfSize']['x']|0x0,this['pos']['y']+this['halfSize']['y']|0x0),this['image']['draw'](-this['halfSize']['x'],-this['halfSize']['y']),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),ig['system']['context']['globalAlpha']=0x1;

}
},'animate':function(){
this['tween']({
'alpha':0x1,'scale':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['tweenAnim']=this['tween']({
'rotation':0.02*Math['PI']
},0.2,{
'loop':0x2,'loopCount':0xc,'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOut']['bind'](this)
}),this['tweenAnim']['start']();

},'animateOut':function(){
this['tweenAnim']=this['tween']({
'alpha':0x0,'scale':0.5
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['callbackRemoveTutorial']
}),this['tweenAnim']['start']();

},'pause':function(){
this['tweenAnim']&&this['tweenAnim']['pause']();

},'resume':function(){
this['tweenAnim']&&this['tweenAnim']['resume']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.ready-set-go-indicator')['requires']('impact.entity')['defines'](function(){
EntityReadySetGoIndicator=ig['Entity']['extend']({
'init':function(_0x4a443e,_0x1f599b,_0x3556fe){
this['parent'](_0x4a443e,_0x1f599b,_0x3556fe),this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['scale']=0.5,this['alpha']=0x0,this['callbackReadySetGoAnimationCompleted']=_0x3556fe['callbackReadySetGoAnimationCompleted'],this['initProps']();

},'startCountdownAnimation':function(){
ig['soundHandler']['sfxPlayer']['play']('rev1'),this['animationTween']=this['tween']({
'scale':0x1,'alpha':0x1
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueCountdownAnimation1']['bind'](this)
}),this['animationTween']['start']();

},'continueCountdownAnimation1':function(){
this['animationTween']=this['tween']({
'scale':0.5,'alpha':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseIn'],'onComplete':this['continueCountdownAnimation2']['bind'](this),'delay':0.45
}),this['animationTween']['start']();

},'continueCountdownAnimation2':function(){
ig['soundHandler']['sfxPlayer']['play']('rev2'),this['textFormatShadow']['text']=_STRINGS['Game']['Set'],this['textFormat']['text']=_STRINGS['Game']['Set'],this['animationTween']=this['tween']({
'scale':0x1,'alpha':0x1
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueCountdownAnimation3']['bind'](this)
}),this['animationTween']['start']();

},'continueCountdownAnimation3':function(){
ig['soundHandler']['sfxPlayer']['play']('rev4'),this['animationTween']=this['tween']({
'scale':0.5,'alpha':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseIn'],'onComplete':this['continueCountdownAnimation4']['bind'](this),'delay':0.45
}),this['animationTween']['start']();

},'continueCountdownAnimation4':function(){
this['textFormat']['text']=_STRINGS['Game']['Go'],this['textFormatShadow']['text']=_STRINGS['Game']['Go'],ig['soundHandler']['sfxPlayer']['play']('rev3'),this['animationTween']=this['tween']({
'scale':0x1,'alpha':0x1
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueCountdownAnimation5']['bind'](this)
}),this['animationTween']['start']();

},'continueCountdownAnimation5':function(){
this['callbackReadySetGoAnimationCompleted'](),this['animationTween']=this['tween']({

},0.5,{
'onComplete':this['continueCountdownAnimation6']['bind'](this)
}),this['animationTween']['start']();

},'continueCountdownAnimation6':function(){
this['animationTween']=this['tween']({
'scale':0.5,'alpha':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseIn']
}),this['animationTween']['start']();

},'initProps':function(){
this['textFormatShadow']={
'align':'center','font':'100px\x20text-font','fillStyle':'#ffffff','text':_STRINGS['Game']['Ready'],'x':0x0,'y':0x0,'lineWidth':0xa,'strokeStyle':'#011B3B','strokeOffset':{
'x':0x0,'y':0x0
}
},this['textFormat']={
'align':'center','font':'100px\x20text-font','fillStyle':'#63d277','text':_STRINGS['Game']['Ready'],'x':0x0,'y':0x0,'lineWidth':0xa,'strokeStyle':'#1e1f26','strokeOffset':{
'x':0x0,'y':0x0
}
};

},'update':function(){
this['parent'](),this['pos']['x']=ig['system']['width']/0x2,this['pos']['y']=0.4*ig['system']['height'];

},'draw':function(){
this['parent']();
if(0x0!=this['alpha']){
var _0x37c53e=2.15<ig['responsive']['scaleY']?2.15:ig['responsive']['scaleY'];
ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['setTransform'](this['scale'],0x0,0x0,this['scale'],this['pos']['x']+this['textFormat']['x']|0x0,this['pos']['y']+this['textFormat']['y']|0x0),ig['system']['context']['scale'](_0x37c53e,_0x37c53e),this['drawText'](this['textFormatShadow']),this['drawText'](this['textFormat']),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),ig['system']['context']['globalAlpha']=0x1;

}
},'drawText':function(_0x1ad524){
ig['system']['context']['save'](),ig['system']['context']['textAlign']=_0x1ad524['align'],ig['system']['context']['font']=_0x1ad524['font'],ig['system']['context']['fillStyle']=_0x1ad524['fillStyle'],ig['system']['context']['lineWidth']=_0x1ad524['lineWidth'],ig['system']['context']['strokeStyle']=_0x1ad524['strokeStyle'],ig['system']['context']['strokeText'](_0x1ad524['text'],_0x1ad524['strokeOffset']['y']|0x0,_0x1ad524['strokeOffset']['y']|0x0),ig['system']['context']['fillText'](_0x1ad524['text'],0x0,0x0),ig['system']['context']['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.fuel-indicator')['requires']('impact.entity')['defines'](function(){
EntityFuelIndicator=ig['Entity']['extend']({
'size':{
'x':0x0,'y':0x0
},'init':function(_0x36d65b,_0x30f4a9,_0x4fbf90){
this['parent'](_0x36d65b,_0x30f4a9,_0x4fbf90),this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['animPercent']=this['percent']=this['alpha']=this['scale']=0x1,this['animSpeed']=0.3,this['resize']();

},'resize':function(){
var _0xe1dbfb=ig['responsive']['scaleY'];
this['pos']['x']=ig['system']['width']/0x2,this['pos']['y']=0x3c*_0xe1dbfb,this['maxResponsiveScale']=_0xe1dbfb;

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'updatePercent':function(_0x36f1f5){
this['percent']=_0x36f1f5;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.game-over')['requires']('impact.entity','game.entities.buttons.button-generic')['defines'](function(){
EntityGameOver=ig['Entity']['extend']({
'GameOverInputs':{
'RETRY':0x0,'HOME':0x1
},'init':function(_0x2b3b78,_0x1d0139,_0x5f17d2){
this['parent'](_0x2b3b78,_0x1d0139,_0x5f17d2),this['container']=ig['game']['images']['popup'],this['buttonRetryImage']=ig['game']['images']['buttonRetry'],this['buttonHomeImage']=ig['game']['images']['buttonHome'],this['grid']=ig['game']['images']['grid'],this['score']=_0x5f17d2['score'],this['unitSymbol']=_0x5f17d2['unitSymbol'],this['callbackRetry']=this['callbackRetry']['bind'](this),this['callbackHome']=this['callbackHome']['bind'](this),this['animateInCompleted']=this['animateInCompleted']['bind'](this),this['animateOutCompleted']=this['animateOutCompleted']['bind'](this),this['highScore']=ig['game']['load']('highScore');
if(null==this['highScore']||this['highScore']<this['score'])this['highScore']=this['score'],ig['game']['save']('highScore',this['highScore']);
this['currentGameOverInput']=null,this['zIndex']=ig['game']['entitiesZIndex']['Popup']+0xa,this['size']={
'x':this['container']['width'],'y':this['container']['height']
},this['containerPos']={
'x':0.5*ig['system']['width']-0.5*this['size']['x'],'y':0.5*ig['system']['height']-0.5*this['size']['y']
},this['alpha']=0x0,this['transition']=this['killed']=!0x1,this['transitionAlpha']=0x0,this['textFormat']={
'align':'center','font':'40px\x20text-font','fillStyle':'#63d277','text':_STRINGS['Results']['GameOver'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.5*this['size']['y']
},this['scoreTextFormat']={
'align':'center','font':'34px\x20text-font','fillStyle':'white','text':_STRINGS['Results']['Score'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.34*this['size']['y']
},this['scoreValTextFormat']={
'align':'center','font':'50px\x20text-font','fillStyle':'#63d277','text':this['score']['toLocaleString']()+'\x20'+this['unitSymbol'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.47*this['size']['y']
},this['bestTextFormat']={
'align':'center','font':'34px\x20text-font','fillStyle':'white','text':_STRINGS['Results']['Best'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.58*this['size']['y']
},this['bestValTextFormat']={
'align':'center','font':'50px\x20text-font','fillStyle':'#63d277','text':this['highScore']['toLocaleString']()+'\x20'+this['unitSymbol'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.68*this['size']['y']
},this['buttonRetry']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonRetryImage'],'clickImage':null,'callback':this['callbackRetry'],'zIndex':this['zIndex']+0x2
}),this['buttonRetry']['pos']['x']=this['containerPos']['x']+0.3*this['size']['x']-0.5*this['buttonRetry']['size']['x'],this['buttonRetry']['pos']['y']=this['containerPos']['y']+0.84*this['size']['y']-0.5*this['buttonRetry']['size']['y'],this['buttonHome']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonHomeImage'],'clickImage':null,'callback':this['callbackHome'],'zIndex':this['zIndex']+0x2
}),this['buttonHome']['pos']['x']=this['containerPos']['x']+0.7*this['size']['x']-0.5*this['buttonHome']['size']['x'],this['buttonHome']['pos']['y']=this['containerPos']['y']+0.84*this['size']['y']-0.5*this['buttonHome']['size']['y'],this['buttonRetry']['enable'](!0x1),this['buttonHome']['enable'](!0x1),this['initGradient'](),ig['game']['sortEntitiesDeferred'](),this['animateIn']();

},'draw':function(){
this['killed']||(ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['fillStyle']=this['gradient'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['drawContainer'](ig['system']['context']),this['drawText'](this['textFormat']),this['drawText'](this['scoreTextFormat']),this['drawText'](this['bestTextFormat']),this['drawText'](this['scoreValTextFormat']),this['drawText'](this['bestValTextFormat']),ig['system']['context']['resetTransform'](),ig['system']['context']['globalAlpha']=0x1);

},'update':function(){
this['parent'](),this['killed']||(this['containerPos']={
'x':0.5*ig['system']['width']-0.5*this['size']['x'],'y':0.5*ig['system']['height']-0.5*this['size']['y']
},this['textFormat']['x']=this['containerPos']['x']+0.5*this['size']['x'],this['textFormat']['y']=0.5*-this['container']['height']+0x32,this['scoreTextFormat']['x']=this['containerPos']['x']+0.5*this['size']['x'],this['scoreTextFormat']['y']=0.2*-this['container']['height'],this['scoreValTextFormat']['x']=this['containerPos']['x']+0.5*this['size']['x'],this['scoreValTextFormat']['y']=0.09*-this['container']['height']-0x5,this['bestTextFormat']['x']=this['containerPos']['x']+0.5*this['size']['x'],this['bestTextFormat']['y']=0.04*this['container']['height']+0x14,this['bestValTextFormat']['x']=this['containerPos']['x']+0.5*this['size']['x'],this['bestValTextFormat']['y']=0.14*this['container']['height']+0x12,this['updateButton'](),this['buttonRetry']['offsetY']=this['pos']['y']-0x14,this['buttonRetry']['alpha']=this['alpha'],this['buttonHome']['offsetY']=this['pos']['y']-0x14,this['buttonHome']['alpha']=this['alpha']);

},'initGradient':function(){
this['gradient']=ig['system']['context']['createRadialGradient'](0.5*ig['system']['width'],0.5*ig['system']['height'],0.3*ig['system']['height'],0.5*ig['system']['width'],0.5*ig['system']['height'],ig['system']['height']),this['gradient']['addColorStop'](0x0,'rgba(0,\x200,\x200,\x200)'),this['gradient']['addColorStop'](0x1,'rgba(0,\x200,\x200,\x200.8)');

},'updateButton':function(){
var _0x523e28=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
this['buttonHome']['updateButtonScaling'](_0x523e28,_0x523e28),this['buttonRetry']['updateButtonScaling'](_0x523e28,_0x523e28);
var _0x590b69=ig['system']['height']/0x2,_0x555e77=0x3c*_0x523e28;
this['buttonHome']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-_0x555e77-0.5*this['buttonHome']['size']['x']-0x19,this['buttonHome']['pos']['y']=_0x590b69+0x96*_0x523e28,this['buttonRetry']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']+_0x555e77-0.5*this['buttonRetry']['size']['x']+0x19,this['buttonRetry']['pos']['y']=_0x590b69+0x96*_0x523e28;

},'drawText':function(_0x5a8ab0){
ig['system']['context']['save'](),ig['system']['context']['textAlign']=_0x5a8ab0['align'],ig['system']['context']['textBaseline']='middle',ig['system']['context']['font']=_0x5a8ab0['font'],ig['system']['context']['fillStyle']=_0x5a8ab0['fillStyle'],ig['system']['context']['fillText'](_0x5a8ab0['text'],0x0,_0x5a8ab0['y']),ig['system']['context']['restore']();

},'drawContainer':function(_0x4f277c){
var _0x14d531=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
_0x4f277c['translate'](this['pos']['x']+this['containerPos']['x']+this['container']['width']/0x2,this['pos']['y']+this['containerPos']['y']+this['container']['height']/0x2),_0x4f277c['scale'](_0x14d531,_0x14d531),this['container']['draw'](-this['container']['width']/0x2,-this['container']['height']/0x2);

},'callbackOkay':function(){
this['disableButtons'](),this['animateOut']();

},'animateIn':function(){
ig['soundHandler']['sfxPlayer']['play']('popupSwing'),this['pos']['y']=0x64,this['tween']({
'pos':{
'x':0x0,'y':0x0
},'alpha':0x1
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateInCompleted']
})['start']();

},'animateInCompleted':function(){
this['enableButtons']();

},'enableButtons':function(){
this['buttonRetry']['enable'](!0x0),this['buttonHome']['enable'](!0x0);

},'disableButtons':function(){
this['buttonRetry']['enable'](!0x1),this['buttonHome']['enable'](!0x1);

},'animateOut':function(){
ig['soundHandler']['sfxPlayer']['play']('popupSwing'),this['tween']({
'pos':{
'x':0x0,'y':0x64
},'alpha':0x0
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOutCompleted']
})['start']();

},'animateOutCompleted':function(){
this['currentGameOverInput']==this['GameOverInputs']['RETRY']?ig['game']['director']['reloadLevel']():ig['game']['director']['jumpTo'](LevelTitle);

},'kill':function(){
this['killed']=!0x0,this['buttonRetry']['kill'](),this['buttonRetry']=null,this['buttonHome']['kill'](),this['animateOutCompleted']=this['animateInCompleted']=this['callbackOkay']=this['callback']=this['textFormat']=this['containerPos']=this['size']=this['buttonHome']=null,this['parent']();

},'animateTransition':function(){
this['transition']=!0x0,this['tween']({
'pos':{
'x':0x0,'y':0x64
},'alpha':0x0,'transitionAlpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['tween']({

},0.6,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOutCompleted']
})['start']();

},'callbackRetry':function(){
this['currentGameOverInput']=this['GameOverInputs']['RETRY'],this['disableButtons'](),this['animateTransition']();

},'callbackHome':function(){
this['currentGameOverInput']=this['GameOverInputs']['HOME'],this['disableButtons'](),this['animateOut']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.collectible')['requires']('impact.entity')['defines'](function(){
EntityCollectible=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['B'],'p':{

},'init':function(_0x27bb99,_0x1040a3,_0x71cfea){
this['parent'](_0x27bb99,_0x1040a3,_0x71cfea),this['initProps'](_0x71cfea),this['speedUpTimer']=new ig['Timer'](this['speedUpLimit']);

},'initProps':function(_0x3a951c){
this['ctx']=_0x3a951c['ctxt'],this['collected']=!0x1,this['currentSpriteFrame']=this['collectibleImage'],this['zIndex']=ig['game']['entitiesZIndex']['Game'],this['frameSize']={
'x':0x104,'y':0xf4
},this['spriteColumnCount']=0x6,this['animFrame']=this['currentFrame']=0x0,this['animSpeed']=0xa,this['maxFrame']=0xc,this['currentSegment']=null,this['baseLength']=0x64,this['baseWidth']=0x1e,this['length']=this['baseLength'],this['width']=this['baseWidth'],this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
},this['z']=_0x3a951c['z'],this['percent']=0.5,this['scale']=0.4,this['scaleSize']={
'x':this['frameSize']['x']*this['scale'],'y':this['frameSize']['y']*this['scale']
},this['paused']=!0x1;

},'updateCollisionBox':function(_0x306a51){
this['length']=this['baseLength']*_0x306a51,this['width']=this['baseWidth']*_0x306a51,this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
};

},'pause':function(){
this['paused']=!0x0;

},'resume':function(){
this['paused']=!0x1;

},'updateHitbox':function(_0x53632b){
this['x']=0.5*ig['system']['width']+0.2*this['offset']*ig['game']['road']['roadWidth'],this['pos']['x']=this['x']-this['halfWidth'],this['pos']['y']=this['z']%_0x53632b;

},'update':function(){
this['parent'](),!this['collected']&&!this['paused']&&(this['animFrame']+=this['animSpeed']*ig['system']['tick'],this['animFrame']>=this['maxFrame']&&(this['animFrame']-=this['maxFrame']),this['currentFrame']=Math['floor'](this['animFrame']));

},'getSegment':function(){
return this['currentSegment'];

},'setSegment':function(_0x194c1e){
this['currentSegment']=_0x194c1e,this['currentSegment']['collectibles']['push'](this);

},'updateSegment':function(_0x73fb8f){
this['currentSegment']['cars']['splice'](this['currentSegment']['cars']['indexOf'](this),0x1),this['currentSegment']=_0x73fb8f,this['currentSegment']['cars']['push'](this);

},'getSegmentIndex':function(){
return this['currentSegment']['index'];

},'collect':function(){
this['collected']=!0x0,ig['soundHandler']['sfxPlayer']['play']('fuel'),this['currentSegment']['collectibles']['splice'](this['currentSegment']['collectibles']['indexOf'](this),0x1),this['callbackCollectibleCollected'](this);

},'isCollected':function(){
return this['collected'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.distance-indicator')['requires']('impact.entity')['defines'](function(){
EntityDistanceIndicator=ig['Entity']['extend']({
'init':function(_0x31347d,_0x49aa39,_0x1e8b67){
this['parent'](_0x31347d,_0x49aa39,_0x1e8b67),_0x1e8b67&&(this['character']=_0x1e8b67['character']),this['ctx']=ig['system']['context'],this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['containerImage']=ig['game']['images']['distanceContainer'],this['containerImageHandler']=new ig['ImageHandler']({
'image':this['containerImage'],'zIndex':this['zIndex'],'scalePoints':new Vector2(0x1c2,0x0)
}),this['alpha']=this['scale']=0x1,this['pos']=new Vector2(0x14,0x14),this['currentDistance']=0x0,this['currentConvertUnit']='miles',this['unitSymbol']=_STRINGS['Game']['UnitDistance'][this['currentConvertUnit']]['unit'],this['distanceText']='0.00\x20'+this['unitSymbol'];

},'update':function(){
this['parent']();

},'isVisible':!0x0,'draw':function(){
!0x1!=this['isVisible']&&(this['parent'](),this['ctx']['save'](),this['ctx']['globalAlpha']=this['alpha'],this['containerImageHandler']['draw'](this['pos']),this['drawTexts'](),this['ctx']['restore']());

},'drawTexts':function(){
var _0x1421ca=this['containerImageHandler'];
this['ctx']['save'](),this['ctx']['scale'](_0x1421ca['respondScale'],_0x1421ca['respondScale']),ig['CanvasElements']['drawText']({
'globalAlpha':this['alpha'],'text':_STRINGS['Game']['Distance'],'fontSize':0xa,'fillStyle':'#63d277','fontFamily':'text-font','position':new Vector2(this['pos']['x']+this['containerImage']['width']/0x2+0xa,this['pos']['y']+0x12),'initDraw':function(_0x9cf82c,_0x5dc918){
_0x9cf82c['translate'](-_0x5dc918['size']['x']/0x2,0x0);

}['bind'](this)
},this['ctx']),ig['CanvasElements']['drawText']({
'globalAlpha':this['alpha'],'text':this['distanceText'],'fontSize':0x14,'fillStyle':'#63d277','fontFamily':'text-font','position':new Vector2(this['pos']['x']+this['containerImage']['width']/0x2,this['pos']['y']+0x32),'initDraw':function(_0x89503a,_0x6576bf){
_0x89503a['translate'](-_0x6576bf['size']['x']/0x2,0x0);

}['bind'](this)
},this['ctx']),this['ctx']['restore']();

},'updateDistance':function(_0x233923){
_0x233923!=this['currentDistance']&&(this['currentDistance']=_0x233923,this['distanceText']=this['convertUnit'](this['currentConvertUnit']));

},'convertUnit':function(_0xb810af){
_0xb810af=_STRINGS['Game']['UnitDistance'][_0xb810af]['conversion'];
var _0x49e30a=(this['currentDistance']/_0xb810af)['toFixed'](0x2);
return this[this['unitSymbol']]=99.99>=_0x49e30a?_0x49e30a:Math['round'](this['currentDistance']/_0xb810af)['toLocaleString'](),this['distanceText']=this[this['unitSymbol']]+'\x20'+this['unitSymbol'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.rv-prompt')['requires']('impact.entity','game.entities.buttons.button-generic')['defines'](function(){
EntityRVPrompt=ig['Entity']['extend']({
'GameOverInputs':{
'YES':0x0,'NO':0x1
},'init':function(_0x46c363,_0x2c7eac,_0x40fbce){
this['parent'](_0x46c363,_0x2c7eac,_0x40fbce),this['callbackRVPrompt']=_0x40fbce['callbackRVPrompt'],this['callbackYes']=this['callbackYes']['bind'](this),this['callbackNo']=this['callbackNo']['bind'](this),this['animateInCompleted']=this['animateInCompleted']['bind'](this),this['animateOutCompleted']=this['animateOutCompleted']['bind'](this),this['currentGameOverInput']=null,this['zIndex']=ig['game']['entitiesZIndex']['Popup']+0xa,this['size']={
'x':this['container']['width'],'y':this['container']['height']
},this['containerPos']={
'x':0.5*ig['system']['width']-0.5*this['size']['x'],'y':0.5*ig['system']['height']-0.5*this['size']['y']
},this['alpha']=0x0,this['transition']=this['killed']=!0x1,this['transitionAlpha']=0x0,this['textFormat']={
'align':'center','font':'56px\x20roboto','fillStyle':'white','text':_STRINGS['RewardedVideo']['MoreFuel'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.26*this['size']['y']
},this['resize'](),this['buttonYes']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonImage'],'clickImage':null,'callback':this['callbackYes'],'zIndex':this['zIndex']+0x2
}),this['buttonYes']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonYes']['size']['x'],this['buttonYes']['pos']['y']=this['containerPos']['y']+0.46*this['size']['y']-0.5*this['buttonYes']['size']['y'],this['buttonYes']['addText']({
'text':_STRINGS['RewardedVideo']['Yes']
}),this['buttonYes']['addIcon'](this['rvIcon'],-0x14,0xc),this['buttonNo']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonImage'],'clickImage':null,'callback':this['callbackNo'],'zIndex':this['zIndex']+0x2
}),this['buttonNo']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonNo']['size']['x'],this['buttonNo']['pos']['y']=this['containerPos']['y']+0.76*this['size']['y']-0.5*this['buttonNo']['size']['y'],this['buttonNo']['addText']({
'text':_STRINGS['RewardedVideo']['No']
}),this['buttonYes']['enable'](!0x1),this['buttonNo']['enable'](!0x1),ig['game']['sortEntitiesDeferred'](),this['animateIn']();

},'resize':function(){
this['transitionGrd']=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']),this['transitionGrd']['addColorStop'](0x0,ig['game']['transitionGrid']['gradientColorStop1']),this['transitionGrd']['addColorStop'](0x1,ig['game']['transitionGrid']['gradientColorStop2']),this['gradient']=ig['system']['context']['createRadialGradient'](0.5*ig['system']['width'],0.5*ig['system']['height'],0.3*ig['system']['height'],0.5*ig['system']['width'],0.5*ig['system']['height'],ig['system']['height']),this['gradient']['addColorStop'](0x0,'rgba(0,\x200,\x200,\x200)'),this['gradient']['addColorStop'](0x1,'rgba(0,\x200,\x200,\x200.8)');

},'draw':function(){
this['killed']||(ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['fillStyle']=this['gradient'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['drawContainer'](ig['system']['context']),this['drawText'](this['textFormat']),ig['system']['context']['resetTransform'](),this['transition']&&(ig['system']['context']['globalAlpha']=this['transitionAlpha'],ig['system']['context']['fillStyle']=this['transitionGrd'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['game']['transitionGrid']['draw'](this['transitionGrd'],this['grid']),ig['system']['context']['globalAlpha']=this['alpha']),ig['system']['context']['globalAlpha']=0x1);

},'update':function(){
this['parent'](),this['containerPos']={
'x':0.5*ig['system']['width']-0.5*this['size']['x'],'y':0.5*ig['system']['height']-0.5*this['size']['y']
},this['textFormat']['x']=this['containerPos']['x']+0.5*this['size']['x'],this['textFormat']['y']=0.3*-this['container']['height'],this['killed']||(this['transition']&&ig['game']['transitionGrid']['update'](),this['updateButton'](),this['buttonYes']['offsetY']=this['pos']['y'],this['buttonYes']['alpha']=this['alpha'],this['buttonNo']['offsetY']=this['pos']['y'],this['buttonNo']['alpha']=this['alpha']);

},'updateButton':function(){
var _0x242054=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
this['buttonNo']['updateButtonScaling'](_0x242054,_0x242054),this['buttonYes']['updateButtonScaling'](_0x242054,_0x242054);
var _0x473e1c=ig['system']['height']/0x2;
this['buttonYes']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonYes']['size']['x'],this['buttonYes']['pos']['y']=_0x473e1c-0x32*_0x242054,this['buttonNo']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonNo']['size']['x'],this['buttonNo']['pos']['y']=_0x473e1c+0x32*_0x242054;

},'drawText':function(_0xb7b3fa){
ig['system']['context']['textAlign']=_0xb7b3fa['align'],ig['system']['context']['textBaseline']='middle',ig['system']['context']['font']=_0xb7b3fa['font'],ig['system']['context']['fillStyle']=_0xb7b3fa['fillStyle'],ig['system']['context']['fillText'](_0xb7b3fa['text'],0x0,_0xb7b3fa['y']);

},'drawContainer':function(_0x58c797){
var _0x449403=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
_0x58c797['translate'](this['pos']['x']+this['containerPos']['x']+this['container']['width']/0x2,this['pos']['y']+this['containerPos']['y']+this['container']['height']/0x2),_0x58c797['scale'](_0x449403,_0x449403),this['container']['draw'](-this['container']['width']/0x2,-this['container']['height']/0x2);

},'callbackOkay':function(){
this['disableButtons'](),this['animateOut']();

},'animateIn':function(){
ig['soundHandler']['sfxPlayer']['play']('popupSwing'),this['pos']['y']=0x64,this['tween']({
'pos':{
'x':0x0,'y':0x0
},'alpha':0x1
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateInCompleted']
})['start']();

},'animateInCompleted':function(){
this['enableButtons']();

},'enableButtons':function(){
this['buttonYes']['enable'](!0x0),this['buttonNo']['enable'](!0x0);

},'disableButtons':function(){
this['buttonYes']['enable'](!0x1),this['buttonNo']['enable'](!0x1);

},'animateOut':function(){
ig['soundHandler']['sfxPlayer']['play']('popupSwing'),this['tween']({
'pos':{
'x':0x0,'y':0x64
},'alpha':0x0
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOutCompleted']
})['start']();

},'animateOutCompleted':function(){
this['callbackRVPrompt'](this['currentGameOverInput']==this['GameOverInputs']['YES']);

},'kill':function(){
this['killed']=!0x0,this['buttonYes']['kill'](),this['buttonYes']=null,this['buttonNo']['kill'](),this['animateOutCompleted']=this['animateInCompleted']=this['callbackOkay']=this['callback']=this['buttonNo']=null,this['parent']();

},'animateTransition':function(){
this['transition']=!0x0,this['tween']({
'pos':{
'x':0x0,'y':0x64
},'alpha':0x0,'transitionAlpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['tween']({

},0.6,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOutCompleted']
})['start']();

},'callbackYes':function(){
this['currentGameOverInput']=this['GameOverInputs']['YES'],this['disableButtons'](),this['animateOut']();

},'callbackNo':function(){
this['currentGameOverInput']=this['GameOverInputs']['NO'],this['disableButtons'](),this['animateOut']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.rv-message')['requires']('impact.entity','game.entities.buttons.button-generic')['defines'](function(){
EntityRVMessage=ig['Entity']['extend']({
'init':function(_0x5c5812,_0x5a126c,_0x1a2518){
this['parent'](_0x5c5812,_0x5a126c,_0x1a2518),this['zIndex']=ig['game']['entitiesZIndex']['RVMessage'],this['callbackRVMessage']=_0x1a2518['callbackRVMessage'],this['animateInCompleted']=this['animateInCompleted']['bind'](this),this['animateOutCompleted']=this['animateOutCompleted']['bind'](this),this['successful']=_0x1a2518['successful'],this['animateOutDelay']=0x2,this['textFormat']={
'align':'center','font':'52px\x20roboto','fillStyle':'#053AEC','text':this['successful']?_STRINGS['RewardedVideo']['Successful']:_STRINGS['RewardedVideo']['NotAvailable'],'x':0.5*ig['system']['width'],'y':0.5*ig['system']['height'],'lineWidth':0x3,'strokeStyle':'#ffffff','strokeOffset':{
'x':0x0,'y':0x0
}
},this['alpha']=0x0,ig['game']['sortEntitiesDeferred'](),this['animateIn']();

},'draw':function(){
this['killed']||(ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['fillStyle']='rgba(0,\x200,\x200,\x200.2)',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['drawText'](this['textFormat']),ig['system']['context']['globalAlpha']=0x1);

},'update':function(){
this['parent'](),this['textFormat']['x']=ig['system']['width']/0x2,this['textFormat']['y']=ig['system']['height']/0x2;

},'drawText':function(_0x574e11){
var _0x491347=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
ig['system']['context']['save'](),ig['system']['context']['translate'](this['pos']['x']+_0x574e11['x'],this['pos']['y']+_0x574e11['y']),ig['system']['context']['scale'](_0x491347,_0x491347),ig['system']['context']['textAlign']=_0x574e11['align'],ig['system']['context']['font']=_0x574e11['font'],ig['system']['context']['textBaseline']='middle',ig['system']['context']['fillStyle']=_0x574e11['fillStyle'],ig['system']['context']['lineWidth']=_0x574e11['lineWidth'],ig['system']['context']['strokeStyle']=_0x574e11['strokeStyle'],ig['system']['context']['strokeText'](_0x574e11['text'],_0x574e11['strokeOffset']['y']|0x0,_0x574e11['strokeOffset']['y']|0x0),ig['system']['context']['fillText'](_0x574e11['text'],0x0,0x0),ig['system']['context']['restore']();

},'callbackOkay':function(){
this['disableButtons'](),this['animateOut']();

},'animateIn':function(){
this['tween']({
'alpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateInCompleted']
})['start']();

},'animateInCompleted':function(){
this['animateOut']();

},'animateOut':function(){
this['tween']({
'alpha':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOutCompleted'],'delay':this['animateOutDelay']
})['start']();

},'animateOutCompleted':function(){
this['callbackRVMessage'](this['successful']);

},'kill':function(){
this['killed']=!0x0,this['animateOutCompleted']=this['animateInCompleted']=this['callbackOkay']=this['callback']=this['size']=null,this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.low-fuel-indicator')['requires']('impact.entity')['defines'](function(){
EntityLowFuelIndicator=ig['Entity']['extend']({
'init':function(_0x146dd4,_0x253fa5,_0x1b5af8){
this['parent'](_0x146dd4,_0x253fa5,_0x1b5af8),this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['scale']=0x1,this['alpha']=0x0,this['startBlinkAnim']=this['startBlinkAnim']['bind'](this),this['continueBlinkAnim1']=this['continueBlinkAnim1']['bind'](this),this['continueBlinkAnim2']=this['continueBlinkAnim2']['bind'](this),this['textFormat']={
'align':'center','font':'22px\x20roboto','fillStyle':'#ffffff','text':_STRINGS['Game']['LowFuel'],'x':0x0,'y':0x0,'lineWidth':0x3,'strokeStyle':'#0E1323','strokeOffset':{
'x':0x0,'y':0x0
}
},this['blinkAnimationEnabled']=!0x1,this['resize']();

},'resize':function(){
this['maxResponsiveScale']=this['manager']['maxResponsiveScale'],this['pos']['x']=this['manager']['pos']['x']+0x1e*this['maxResponsiveScale'],this['pos']['y']=this['manager']['pos']['y'];

},'update':function(){
this['parent']();

},'draw':function(){
this['parent'](),this['drawText'](this['textFormat']);

},'drawText':function(_0x12f538){
ig['system']['context']['setTransform'](this['scale'],0x0,0x0,this['scale'],this['pos']['x']+this['offset']['x']+_0x12f538['x']|0x0,this['pos']['y']+this['offset']['y']+_0x12f538['y']|0x0),ig['system']['context']['scale'](this['maxResponsiveScale'],this['maxResponsiveScale']),ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['textAlign']=_0x12f538['align'],ig['system']['context']['font']=_0x12f538['font'],ig['system']['context']['textBaseline']='middle',ig['system']['context']['fillStyle']=_0x12f538['fillStyle'],ig['system']['context']['lineWidth']=_0x12f538['lineWidth'],ig['system']['context']['strokeStyle']=_0x12f538['strokeStyle'],ig['system']['context']['strokeText'](_0x12f538['text'],_0x12f538['x']+_0x12f538['strokeOffset']['y']|0x0,_0x12f538['y']+_0x12f538['strokeOffset']['y']|0x0),ig['system']['context']['fillText'](_0x12f538['text'],0x0,0x0),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),ig['system']['context']['globalAlpha']=0x1;

},'isAnimating':function(){
return this['blinkAnimationEnabled'];

},'startBlinkAnim':function(){
this['blinkAnimationEnabled']=!0x0,this['textFormat']['text']=_STRINGS['Game']['LowFuel'],this['alpha']=0x0,this['continueBlinkAnim1']();

},'continueBlinkAnim1':function(){
this['alphaTweenAnim']=this['tween']({
'alpha':0x1
},0.3,{
'onComplete':this['continueBlinkAnim2']
}),this['alphaTweenAnim']['start']();

},'continueBlinkAnim2':function(){
this['alphaTweenAnim']=this['tween']({
'alpha':0x0
},0.3,{
'onComplete':this['continueBlinkAnim1'],'delay':0.6
}),this['alphaTweenAnim']['start']();

},'stopBlinkAnim':function(){
this['blinkAnimationEnabled']=!0x1,this['alphaTweenAnim']&&this['alphaTweenAnim']['stop'](),0x0!=this['alpha']&&(this['alphaTweenAnim']=this['tween']({
'alpha':0x0
},0.3,{

}),this['alphaTweenAnim']['start']());

},'showEmptyFuel':function(){
this['blinkAnimationEnabled']=!0x1,this['alphaTweenAnim']&&this['alphaTweenAnim']['stop'](),this['alphaTweenAnim']=null,this['textFormat']['text']=_STRINGS['Game']['FuelEmpty'],this['alpha']=0x1;

},'pause':function(){
this['alphaTweenAnim']&&this['alphaTweenAnim']['pause']();

},'resume':function(){
this['alphaTweenAnim']&&this['alphaTweenAnim']['resume']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.collectible-fuel')['requires']('impact.entity','game.entities.game.collectible')['defines'](function(){
EntityCollectibleFuel=EntityCollectible['extend']({
'init':function(_0x29932c,_0x456426,_0x109123){
this['parent'](_0x29932c,_0x456426,_0x109123);

},'initProps':function(_0x20f75d){
this['parent'](_0x20f75d),this['frameSize']={
'x':0x104,'y':0xf4
},this['spriteColumnCount']=0x6,this['animFrame']=this['currentFrame']=0x0,this['animSpeed']=0xa,this['maxFrame']=0xc,this['baseLength']=0x64,this['baseWidth']=0x1e,this['length']=this['baseLength'],this['width']=this['baseWidth'],this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
},this['scaleSize']={
'x':this['frameSize']['x']*this['scale'],'y':this['frameSize']['y']*this['scale']
};

},'collect':function(){
this['parent'](),ig['soundHandler']['sfxPlayer']['play']('fuel');

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','game.entities.debug-control','game.entities.game.road','game.entities.game.character','game.entities.game.lens-flare','game.entities.game.map','game.entities.game.enemy','game.entities.game.smoke','game.entities.buttons.button-generic','game.entities.popups.pause','game.entities.game.speedup-lines','game.entities.buttons.interactive-box','game.entities.game.tutorial','game.entities.game.ready-set-go-indicator','game.entities.game.fuel-indicator','game.entities.popups.game-over','game.entities.game.collectible','game.entities.game.distance-indicator','game.entities.popups.rv-prompt','game.entities.popups.rv-message','game.entities.game.low-fuel-indicator','game.entities.game.collectible-fuel')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'GameState':{
'PAUSE':0x0,'PLAYING':0x1,'RACEENDED':0x2
},'init':function(_0x212ea7,_0x3a98c5,_0x3bacee){
this['parent'](_0x212ea7,_0x3a98c5,_0x3bacee),this['buttonPauseImage']=ig['game']['images']['buttonPause'],ig['game']['gameController']=this,this['bindFunctions'](),this['initProps'](),this['initGameCanvas'](),this['initEntities'](),this['gameTimer']=new ig['Timer'](0x0),this['resize']();

},'initProps':function(){
ig['game']['gameEnded']=!0x1,this['debugControlEnabled']=ig['game']['rewardPrompted']=!0x1,this['zIndex']=ig['game']['entitiesZIndex']['Controller'],this['currentState']=this['GameState']['PLAYING'],this['numberOfLaps']=0x1,this['rotation']=0x0,this['overlayAlpha']=0x1,this['shaking']=!0x1,this['shakeDuration']=0.6,this['shakeCount']=0xe,this['shakeIntensity']=this['currentShakeTweenVal']=0x0,this['minShakeIntensityLimit']=0x2,this['currentShakeIntensitylimit']=this['maxShakeIntensityLimit']=0x8,this['zoomAnimEnabled']=!0x1,this['additionalRoadWidth']=0x0,this['gameSpeedMultiplier']=0x1,this['fakeFinishTimeBase']=0x32,this['fakeFinishTimeRange']=0x28a,this['stretchLength']=0x32,this['canvasRotationPoint']={
'x':ig['system']['halfWidth'],'y':ig['responsive']['originalHeight']
},this['enemyCarStartingZ']=0x1770,this['enemyCarZIncrement']=0x1388,this['enemyCarDistanceAllowanceToRespawn']=0x61a8,this['collectibles']=[],this['leftCanvasStretchData']={
'x':-this['canvasRotationPoint']['x']-this['stretchLength']+0x1,'y':-this['canvasRotationPoint']['y'],'width':this['stretchLength'],'height':ig['system']['height']
},this['rightCanvasStretchData']={
'x':ig['system']['width']-0x1-this['canvasRotationPoint']['x'],'y':-this['canvasRotationPoint']['y'],'width':ig['system']['width']+this['stretchLength'],'height':ig['system']['height'],'sx':ig['system']['width']-0x1
},this['bottomCanvasStretchData']={
'x':-this['canvasRotationPoint']['x'],'y':ig['system']['height']-0x1-this['canvasRotationPoint']['y'],'width':ig['system']['width'],'height':this['stretchLength'],'sy':ig['system']['height']-0x1
},this['topCanvasStretchData']={
'x':-this['canvasRotationPoint']['x'],'y':-this['stretchLength']+0x1-this['canvasRotationPoint']['y'],'width':ig['system']['width'],'height':this['stretchLength']
};

},'bindFunctions':function(){
this['continueAnimatIn1']=this['continueAnimatIn1']['bind'](this),this['callbackSpawnSmoke']=this['callbackSpawnSmoke']['bind'](this),this['callbackSpawnCharacterSmoke']=this['callbackSpawnCharacterSmoke']['bind'](this),this['callbackReturnSmoke']=this['callbackReturnSmoke']['bind'](this),this['callbackDrawPlayer']=this['callbackDrawPlayer']['bind'](this),this['callbackPause']=this['callbackPause']['bind'](this),this['callbackRemovePause']=this['callbackRemovePause']['bind'](this),this['callbackShake']=this['callbackShake']['bind'](this),this['callbackShakeAnimationCompleted']=this['callbackShakeAnimationCompleted']['bind'](this),this['callbackReadySetGoAnimationCompleted']=this['callbackReadySetGoAnimationCompleted']['bind'](this),this['callbackFuelPercentUpdate']=this['callbackFuelPercentUpdate']['bind'](this),this['callbackCollectibleFuelCollected']=this['callbackCollectibleFuelCollected']['bind'](this),this['callbackAddedNextTrack']=this['callbackAddedNextTrack']['bind'](this),this['callbackSpawnCollectibles']=this['callbackSpawnCollectibles']['bind'](this),this['repositionCarToTheFront']=this['repositionCarToTheFront']['bind'](this),this['callbackRVPrompt']=this['callbackRVPrompt']['bind'](this),this['callbackRVMessage']=this['callbackRVMessage']['bind'](this);

},'initGameCanvas':function(){
this['cvst']=document['createElement']('canvas'),this['cvst']['width']=ig['system']['width'],this['cvst']['height']=ig['system']['height'],this['ctxt']=this['cvst']['getContext']('2d');

},'initEntities':function(){
this['road']=ig['game']['spawnEntity'](EntityRoad,0x0,0x0,{
'callbackRoadCurveUpdate':this['callbackRoadCurveUpdate']['bind'](this),'callbackDrawPlayer':this['callbackDrawPlayer'],'ctxt':this['ctxt'],'callbackAddedNextTrack':this['callbackAddedNextTrack'],'callbackSpawnCollectibles':this['callbackSpawnCollectibles']
}),this['road']['initialize'](),this['initCars'](),this['road']['setCharacterProperties'](this['character']['characterScale']),this['road']['updateCharacter'](this['character']),this['buttonPause']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonPauseImage'],'clickImage':null,'callback':this['callbackPause'],'zIndex':ig['game']['entitiesZIndex']['UI']
}),this['buttonPause']['alpha']=0x0,this['updatePauseButtonSize'](),this['screenButton']=ig['game']['spawnEntity'](EntityInteractiveBox,0x0,0x0,{
'size':{
'x':ig['system']['width'],'y':ig['system']['height']
},'callbackPressed':this['callbackPressed']['bind'](this),'callbackReleased':this['callbackReleased']['bind'](this)
}),this['screenButton']['disable'](),this['map']=ig['game']['spawnEntity'](EntityMap,ig['system']['width']-0x12c,0x14,{
'roadSegments':this['road']['getSegments'](),'endSegment':this['road']['endLineSegment'],'enemyCars':this['enemyCars'],'character':this['character']
}),this['map']['alpha']=0x0,this['character']['map']=this['map'],this['lensFlare']=ig['game']['spawnEntity'](EntityLensFlare,0x0,0x0),this['speedUpLines']=ig['game']['spawnEntity'](EntitySpeedupLines,0x0,0x0,{
'zIndex':ig['game']['entitiesZIndex']['Game']+0xb
}),this['speedUpLines']['enable'](),this['fuelIndicator']=ig['game']['spawnEntity'](EntityFuelIndicator,0x0,0x0),this['fuelIndicator']['alpha']=0x0,this['distanceIndicator']=ig['game']['spawnEntity'](EntityDistanceIndicator,0x0,0x0,{
'manager':this['fuelIndicator'],'character':this['character']
}),this['distanceIndicator']['alpha']=0x0,this['readySetGoIndicator']=ig['game']['spawnEntity'](EntityReadySetGoIndicator,0x0,0x0,{
'callbackReadySetGoAnimationCompleted':this['callbackReadySetGoAnimationCompleted']
}),this['readySetGoIndicator']['pos']['x']=0.5*ig['system']['width'],this['readySetGoIndicator']['pos']['y']=0.5*ig['system']['height'],this['tutorial']=ig['game']['spawnEntity'](EntityTutorial,0x0,0x0,{
'callbackRemoveTutorial':this['callbackRemoveTutorial']['bind'](this)
}),this['tutorial']['pos']['x']=0.8*ig['system']['width']-0.5*this['tutorial']['size']['x'],this['tutorial']['pos']['y']=0.78*ig['system']['height']-0.5*this['tutorial']['size']['y'],this['tutorial']['alpha']=0x0,this['lowFuelIndicator']=ig['game']['spawnEntity'](EntityLowFuelIndicator,0x0,0x0,{
'manager':this['fuelIndicator']
}),this['disableButtons'](),this['debugControlEnabled']&&(this['debug']=ig['game']['spawnEntity'](EntityDebugControl,0x0,0x0,{
'callbackDebugUpdateRoadWidth':this['callbackDebugUpdateRoadWidth']['bind'](this),'callbackDebugUpdateCameraHeight':this['callbackDebugUpdateCameraHeight']['bind'](this),'callbackDebugUpdateDrawDistance':this['callbackDebugUpdateDrawDistance']['bind'](this),'callbackDebugUpdateFieldOfView':this['callbackDebugUpdateFieldOfView']['bind'](this),'callbackDebugUpdateFogDensity':this['callbackDebugUpdateFogDensity']['bind'](this),'road':this['road']
}));

},'initCars':function(){
this['smokes']=[],this['freeSmokes']=[],this['cars']=[],this['character']=ig['game']['spawnEntity'](EntityCharacter,0x0,0x0,{
'gameWidth':this['road']['width'],'gameHeight':this['road']['height'],'gameResolution':this['road']['resolution'],'gameRoadWidth':this['road']['roadWidth'],'gameCameraDepth':this['road']['cameraDepth'],'gamePlayerZ':this['road']['playerZ'],'maxSpeed':this['road']['maxSpeed'],'ctxt':this['ctxt'],'callbackSpawnSmoke':this['callbackSpawnCharacterSmoke'],'callbackShake':this['callbackShake'],'callbackFuelPercentUpdate':this['callbackFuelPercentUpdate'],'manager':this
}),this['initEnemyCars'](),this['initCarRankings']();

},'initEnemyCars':function(){
this['numberOfEnemyCars']=0xe,this['currentCarNumber']=this['numberOfEnemyCars']+0x1,this['enemyCars']=[];
for(var _0x4e1903=[],_0xcc9f84=this['enemyCarStartingZ'],_0x582557=this['enemyCarZIncrement'],_0x265ca2=0.95*this['road']['maxSpeed'],_0x3f7615=0x0;
_0x3f7615<this['numberOfEnemyCars'];
_0x3f7615++)_0x4e1903['push'](_0x3f7615+0x1);
for(_0x3f7615=0x0;
_0x3f7615<this['numberOfEnemyCars'];
_0x3f7615++){
var _0xd076d3=Math['floor'](Math['random']()*_0x4e1903['length']),_0xd076d3=_0x4e1903['splice'](_0xd076d3,0x1)[0x0],_0xd076d3=ig['game']['spawnEntity'](EntityEnemy,0x0,0x0,{
'z':_0xcc9f84+_0x3f7615*_0x582557,'callbackSpawnSmoke':this['callbackSpawnSmoke'],'maxSpeed':_0x265ca2+0x0*_0x3f7615,'offset':0x0==_0x3f7615%0x2?-0.35:0.35,'carCount':_0xd076d3,'repositionCarToTheFront':this['repositionCarToTheFront'],'name':'\x20','totalLaps':0x0
});
_0xd076d3['setSegment'](this['road']['findSegment'](_0xd076d3['z'])),_0xd076d3['setFrontSegment'](this['road']['getFrontSegment'](_0xd076d3['getSegment']())),_0xd076d3['setRearSegment'](this['road']['getRearSegment'](_0xd076d3['getSegment']())),this['enemyCars']['push'](_0xd076d3);

}
},'isSpawnFuel':!0x1,'spawnFuel':function(_0x19d61e){
this['isSpawnFuel']=!this['isSpawnFuel'],!0x1!=this['isSpawnFuel']&&(_0x19d61e=ig['game']['spawnEntity'](EntityCollectibleFuel,0x0,0x0,{
'z':_0x19d61e*this['road']['segmentLength'],'offset':-0.5+Math['random'](),'callbackCollectibleCollected':this['callbackCollectibleFuelCollected']
}),_0x19d61e['setSegment'](this['road']['findSegment'](_0x19d61e['z'])),_0x19d61e['x']=0.5*ig['system']['width']+0.2*_0x19d61e['offset']*this['road']['roadWidth'],_0x19d61e['updateHitbox'](this['road']['trackLength']),this['collectibles']['push'](_0x19d61e));

},'initCarRankings':function(){
this['carRankings']=[];
for(var _0x711006=0x0;
_0x711006<this['enemyCars']['length'];
_0x711006++)this['carRankings']['push'](this['enemyCars'][_0x711006]);
this['carRankings']['push'](this['character']);

},'ready':function(){
this['parent'](),this['animateIn']();

},'startRace':function(){
this['enableButtons'](),this['character']['startAcceleration'](),this['character']['enableCollision'](),this['startEnemyCarsAcceleration'](),this['gameTimer']['reset']();

},'startEnemyCarsAcceleration':function(){
for(var _0x3df42c=0x0;
_0x3df42c<this['enemyCars']['length'];
_0x3df42c++)this['enemyCars'][_0x3df42c]['startAcceleration']();

},'pauseSmokes':function(){
for(var _0x442c73=0x0;
_0x442c73<this['smokes']['length'];
_0x442c73++)this['smokes'][_0x442c73]['pause']();

},'resumeSmokes':function(){
for(var _0x4aac82=0x0;
_0x4aac82<this['smokes']['length'];
_0x4aac82++)this['smokes'][_0x4aac82]['resume']();

},'pauseEnemyCars':function(){
for(var _0x3bc9fc=0x0;
_0x3bc9fc<this['enemyCars']['length'];
_0x3bc9fc++)this['enemyCars'][_0x3bc9fc]['pause']();

},'resumeEnemyCars':function(){
for(var _0x2966a0=0x0;
_0x2966a0<this['enemyCars']['length'];
_0x2966a0++)this['enemyCars'][_0x2966a0]['resume']();

},'pauseCollectibles':function(){
for(var _0xb8b7c8=0x0;
_0xb8b7c8<this['collectibles']['length'];
_0xb8b7c8++)this['collectibles'][_0xb8b7c8]['pause']();

},'resumeCollectibles':function(){
for(var _0x415bba=0x0;
_0x415bba<this['collectibles']['length'];
_0x415bba++)this['collectibles'][_0x415bba]['resume']();

},'checkCollision':function(){
this['character']['updateHitbox'](this['road']['trackLength']);
for(var _0x5e6a21=this['enemyCars']['length']-0x1;
0x0<=_0x5e6a21;
_0x5e6a21--)this['enemyCars'][_0x5e6a21]['updateHitbox'](this['road']['trackLength']);
if(!ig['game']['gameEnded']){
this['checkSpeedUpCollision'](this['character']['frontSegment']['speedUpData'],this['character']['roadPosX'])||this['checkSpeedUpCollision'](this['character']['rearSegment']['speedUpData'],this['character']['roadPosX']);
for(_0x5e6a21=this['enemyCars']['length']-0x1;
0x0<=_0x5e6a21;
_0x5e6a21--){
var _0x59a2d9=this['enemyCars'][_0x5e6a21];
(this['checkSpeedUpCollision'](_0x59a2d9['frontSegment']['speedUpData'],_0x59a2d9['offset'])||this['checkSpeedUpCollision'](_0x59a2d9['rearSegment']['speedUpData'],_0x59a2d9['offset']))&&_0x59a2d9['speedUp']();

}
}
},'checkSpeedUpCollision':function(_0x5de348,_0x11ea67){
return _0x5de348['enabled']&&_0x5de348['minOffset']<=_0x11ea67&&_0x5de348['maxOffset']>=_0x11ea67?!0x0:!0x1;

},'spawnSmoke':function(_0x1b608d,_0x22cb0d){
var _0x5d9002;
0x0>_0x1b608d||(0x0==this['freeSmokes']['length']?_0x5d9002=ig['game']['spawnEntity'](EntitySmoke,0x0,0x0,{
'z':_0x1b608d,'offsetX':_0x22cb0d['x'],'offsetY':_0x22cb0d['y'],'callbackReturnSmoke':this['callbackReturnSmoke']
}):(_0x5d9002=this['freeSmokes']['pop'](),_0x5d9002['reset'](_0x1b608d,_0x22cb0d)),this['road']['findSegment'](_0x5d9002['z'])['smokes']['push'](_0x5d9002),this['smokes']['push'](_0x5d9002));

},'animateZoom':function(){
this['zoomAnimEnabled']=!0x0,this['animationTween']=this['tween']({
'additionalRoadWidth':0x3e8,'gameSpeedMultiplier':0.2
},1.8,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueAnimateZoom1']['bind'](this)
}),this['animationTween']['start']();

},'continueAnimateZoom1':function(){
this['animationTween']=this['tween']({
'additionalRoadWidth':0x0,'gameSpeedMultiplier':0x1
},1.8,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseIn'],'onComplete':this['continueAnimateZoom2']['bind'](this)
}),this['animationTween']['start']();

},'continueAnimateZoom2':function(){
this['zoomAnimEnabled']=!0x1;

},'callbackSpawnSmoke':function(){

},'callbackSpawnCharacterSmoke':function(){

},'callbackReturnSmoke':function(_0x36447a){
var _0x4bdc8c=this['smokes']['indexOf'](_0x36447a);
-0x1!=_0x4bdc8c&&this['smokes']['splice'](_0x4bdc8c,0x1);
var _0x40aff4=this['road']['findSegment'](_0x36447a['z']),_0x4bdc8c=_0x40aff4['smokes']['indexOf'](_0x36447a);
-0x1!=_0x4bdc8c&&_0x40aff4['smokes']['splice'](_0x4bdc8c,0x1),this['freeSmokes']['push'](_0x36447a);

},'update':function(){
this['parent'](),this['road']['updatePos'](),this['character']['updateProp'](this['road']),this['currentState']==this['GameState']['PLAYING']&&(this['shaking']&&(this['shakeIntensity']=this['currentShakeIntensitylimit']*Math['sin'](this['currentShakeTweenVal'])),this['carRankingUpdate'](),this['road']['updateCharacter'](this['character']),this['road']['updateTrack'](),this['updateDistance'](),this['updateEnemyCars'](),this['map']['updateCarPos'](this['road']['getPlayerSegmentCount'](),this['character']['roadPosX']),this['lensFlare']['updatePos'](this['character']['roadPosX'],this['road']['getPlayerY'](),this['road']['getRoadRotation']()),this['checkCollision'](),this['charFuelCheck']());

},'resize':function(){
this['cvst']['width']=ig['system']['width'],this['cvst']['height']=ig['system']['height'],this['road']['onResize'](),this['character']['onResize'](this['road']),this['tutorial']&&(this['tutorial']['pos']['x']=0.8*ig['system']['width']-0.5*this['tutorial']['size']['x'],this['tutorial']['pos']['y']=0.78*ig['system']['height']-0.5*this['tutorial']['size']['y']),this['updatePauseButtonSize'](),this['screenButton']['size']['x']=ig['system']['width'],this['screenButton']['size']['y']=ig['system']['height'];
for(var _0x2ad2ad=0x0;
_0x2ad2ad<this['collectibles']['length'];
_0x2ad2ad++)this['collectibles'][_0x2ad2ad]['updateHitbox'](this['road']['trackLength']);

},'updatePauseButtonSize':function(){
var _0xe6f1c=0x3<ig['responsive']['scaleY']?2.5:ig['responsive']['scaleY']-0.5,_0xe6f1c=0x2<ig['responsive']['scaleY']?1.7:ig['responsive']['scaleY']-0.3;
this['buttonPause']['updateButtonScaling'](_0xe6f1c,_0xe6f1c),this['buttonPause']['pos']['x']=ig['system']['width']-this['buttonPause']['size']['x']-0x23*_0xe6f1c,this['buttonPause']['pos']['y']=0x23*_0xe6f1c;

},'charFuelCheck':function(){
this['character']['noFuel']()&&!this['character']['isMoving']()&&this['endRace'](!0x0);

},'updateDistance':function(){
this['distanceIndicator']['updateDistance'](this['road']['getDistanceTravelledInMeters']());

},'carRankingUpdate':function(){
ig['game']['gameEnded']||(this['carRankings']['sort'](function(_0x25fa02,_0x190e11){
return _0x190e11['z']+this['road']['trackLength']-(_0x25fa02['z']+this['road']['trackLength']);

}['bind'](this)),this['character']['setRank'](this['carRankings']['indexOf'](this['character'])));

},'updateEnemyCars':function(){
for(var _0x1015e1=this['enemyCars']['length']-0x1;
0x0<=_0x1015e1;
_0x1015e1--){
var _0x1d2c56=this['enemyCars'][_0x1015e1];
this['road']['enemyCarUpdate'](_0x1d2c56),_0x1d2c56['updateSpriteFrame'](this['character']['roadPosX']),!_0x1d2c56['isAnimating']()&&_0x1d2c56['z']<this['character']['z']-this['enemyCarDistanceAllowanceToRespawn']&&_0x1d2c56['startAlphaAnimation']();

}
},'repositionCarToTheFront':function(_0x30dfe3){
_0x30dfe3['z']=this['carRankings'][0x0]['z']+this['enemyCarZIncrement'];

},'speedupLinesUpdate':function(){
var _0x871764=this['character']['getSpeedUpMaxPercentage']();
0x0==_0x871764&&this['speedUpLines']['enabled']?this['speedUpLines']['disable']():0x0<_0x871764&&(this['speedUpLines']['enabled']||this['speedUpLines']['enable'](),this['speedUpLines']['alpha']=_0x871764);

},'callbackDrawPlayer':function(){

},'draw':function(){
this['parent'](),this['ctxt']['clearRect'](0x0,0x0,this['cvst']['width'],this['cvst']['height']),this['road']['renderRoad'](this['character']['roadPosX']),this['lensFlare']['parentDraw'](this['ctxt']),this['drawGameCanvas']();

},'drawGameCanvas':function(){
var _0x1df833=Math['cos'](this['rotation']),_0x12f100=Math['sin'](this['rotation']);
this['stretchLength']=0x32*(Math['floor'](ig['system']['width']/ ig['responsive']['originalWidth'])+0x1),this['canvasRotationPoint']['x']=ig['system']['width']/0x2,this['leftCanvasStretchData']={
'x':-this['canvasRotationPoint']['x']-this['stretchLength']+0x1,'y':-this['canvasRotationPoint']['y'],'width':this['stretchLength'],'height':ig['system']['height']
},this['rightCanvasStretchData']={
'x':ig['system']['width']-0x1-this['canvasRotationPoint']['x'],'y':-this['canvasRotationPoint']['y'],'width':ig['system']['width']+this['stretchLength'],'height':ig['system']['height'],'sx':ig['system']['width']-0x1
},this['bottomCanvasStretchData']={
'x':-this['canvasRotationPoint']['x'],'y':ig['system']['height']-0x1-this['canvasRotationPoint']['y'],'width':ig['system']['width'],'height':this['stretchLength'],'sy':ig['system']['height']-0x1
},this['topCanvasStretchData']={
'x':-this['canvasRotationPoint']['x'],'y':-this['stretchLength']+0x1-this['canvasRotationPoint']['y'],'width':ig['system']['width'],'height':this['stretchLength']
},ig['system']['context']['setTransform'](_0x1df833,_0x12f100,-_0x12f100,_0x1df833,ig['system']['width']/0x2+this['shakeIntensity'],ig['system']['height']+this['shakeIntensity']),ig['system']['context']['scale'](ig['responsive']['scaleY'],ig['responsive']['scaleY']),ig['system']['context']['setTransform'](_0x1df833,_0x12f100,-_0x12f100,_0x1df833,ig['system']['width']/0x2+this['shakeIntensity'],ig['system']['height']+this['shakeIntensity']),ig['system']['context']['scale'](ig['responsive']['scaleY'],ig['responsive']['scaleY']),ig['system']['context']['drawImage'](this['cvst'],0x0,0x0,0x1,ig['system']['height'],this['leftCanvasStretchData']['x'],this['leftCanvasStretchData']['y'],this['leftCanvasStretchData']['width'],this['leftCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],this['rightCanvasStretchData']['sx'],0x0,0x1,ig['system']['height'],this['rightCanvasStretchData']['x'],this['rightCanvasStretchData']['y'],this['rightCanvasStretchData']['width'],this['rightCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],0x0,0x1,ig['system']['width'],0x1,this['topCanvasStretchData']['x'],this['topCanvasStretchData']['y'],this['topCanvasStretchData']['width'],this['topCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],0x0,this['bottomCanvasStretchData']['sy'],ig['system']['width'],0x1,this['bottomCanvasStretchData']['x'],this['bottomCanvasStretchData']['y'],this['bottomCanvasStretchData']['width'],this['bottomCanvasStretchData']['height']),this['shaking']&&(ig['system']['context']['drawImage'](this['cvst'],0x0,0x0,0x1,0x1,this['leftCanvasStretchData']['x'],this['topCanvasStretchData']['y'],this['leftCanvasStretchData']['width'],this['topCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],this['rightCanvasStretchData']['sx'],0x0,0x1,0x1,this['rightCanvasStretchData']['x'],this['topCanvasStretchData']['y'],this['rightCanvasStretchData']['width'],this['topCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],0x0,this['bottomCanvasStretchData']['sy'],0x1,0x1,this['leftCanvasStretchData']['x'],this['bottomCanvasStretchData']['y'],this['leftCanvasStretchData']['width'],this['bottomCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],this['rightCanvasStretchData']['sx'],this['bottomCanvasStretchData']['sy'],0x1,0x1,this['rightCanvasStretchData']['x'],this['bottomCanvasStretchData']['y'],this['rightCanvasStretchData']['width'],this['bottomCanvasStretchData']['height'])),ig['system']['context']['drawImage'](this['cvst'],-ig['system']['width']/0x2,-this['canvasRotationPoint']['y']),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),0x0!=this['overlayAlpha']&&(ig['system']['context']['globalAlpha']=this['overlayAlpha'],ig['system']['context']['fillStyle']=this['grd'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['globalAlpha']=0x1);

},'animateIn':function(){
this['animationTween']=this['tween']({
'overlayAlpha':0x0
},0x1,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['continueAnimatIn1']
}),this['animationTween']['start']();

},'enableButtons':function(){
this['buttonPause']['enable'](!0x0),this['screenButton']['enable']();

},'disableButtons':function(){
this['buttonPause']['enable'](!0x1),this['screenButton']['disable']();

},'continueAnimatIn1':function(){
ig['soundHandler']['sfxPlayer']['play']('readySetGo'),this['buttonPause']['tween']({
'alpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['map']['tween']({
'alpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['fuelIndicator']['tween']({
'alpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['distanceIndicator']['tween']({
'alpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['tutorial']['animate'](),this['readySetGoIndicator']['startCountdownAnimation']();

},'callbackDebugUpdateRoadWidth':function(_0x5e785e){
this['road']['debugUpdateRoadWidth'](_0x5e785e),this['character']['gameRoadWidth']=this['road']['roadWidth'],this['character']['updateCollisionBox'](this['road']['roadWidth']/this['road']['baseRoadWidth']);
for(_0x5e785e=0x0;
_0x5e785e<this['enemyCars']['length'];
_0x5e785e++)this['enemyCars'][_0x5e785e]['updateCollisionBox'](this['road']['roadWidth']/this['road']['baseRoadWidth']);

},'callbackDebugUpdateCameraHeight':function(_0x2732bb){
this['road']['debugUpdateCameraHeight'](_0x2732bb),this['character']['gamePlayerZ']=this['road']['playerZ'];

},'callbackDebugUpdateDrawDistance':function(_0x1e10a1){
this['road']['debugUpdateDrawDistance'](_0x1e10a1);

},'callbackDebugUpdateFieldOfView':function(_0x4541e9){
this['road']['debugUpdateFieldofView'](_0x4541e9);

},'callbackDebugUpdateFogDensity':function(_0x3d7ff0){
this['road']['debugUpdateFogDensity'](_0x3d7ff0);

},'callbackRoadCurveUpdate':function(_0x56f6d4,_0x352f28){
this['character']['curveUpdate'](_0x56f6d4,_0x352f28);

},'endRace':function(_0xe2bfae){
ig['game']['gameEnded']||(this['currentState']=this['GameState']['RACEENDED'],ig['game']['gameEnded']=!0x0,this['character']['stopCarLoopSFX'](),this['disableButtons'](),this['pause'](),_0xe2bfae&&this['spawnGameOverScreen']());

},'callbackRVPrompt':function(_0x111e37){
this['popupRVPrompt']['kill'](),this['popupRVPrompt']=null,_0x111e37?ig['game']['showRewardedVideo']():(ig['game']['gameEnded']=!0x1,this['resume']());

},'callbackRVMessage':function(_0x24d85e){
this['popupRVMessage']['kill'](),this['popupRVMessage']=null,_0x24d85e?this['grantRVReward']():this['spawnGameOverScreen']();

},'grantRVReward':function(){
this['character']['addRVFuel'](),ig['soundHandler']['sfxPlayer']['play']('fuel'),this['lowFuelIndicator']['stopBlinkAnim'](),ig['game']['gameEnded']=!0x1,this['resume']();

},'showRVSuccessfulMessage':function(){
this['popupRVMessage']=ig['game']['spawnEntity'](EntityRVMessage,0x0,0x0,{
'successful':!0x0,'callbackRVMessage':this['callbackRVMessage']
});

},'showRVNotAvailableMessage':function(){
this['popupRVMessage']=ig['game']['spawnEntity'](EntityRVMessage,0x0,0x0,{
'successful':!0x1,'callbackRVMessage':this['callbackRVMessage']
});

},'spawnRVPrompt':function(){
ig['soundHandler']['sfxPlayer']['play']('postgame'),ig['game']['rewardPrompted']=!0x0,this['popupRVPrompt']=ig['game']['spawnEntity'](EntityRVPrompt,0x0,0x0,{
'callbackRVPrompt':this['callbackRVPrompt']
});

},'spawnGameOverScreen':function(){
ig['soundHandler']['sfxPlayer']['play']('finish'),this['popupGameOver']=ig['game']['spawnEntity'](EntityGameOver,0x0,0x0,{
'score':parseFloat(this['distanceIndicator']['distanceText']),'unitSymbol':this['distanceIndicator']['unitSymbol']
});

},'updateCarsWithoutTime':function(){
for(var _0x3f52c1=this['carRankings'][0x0]['getFinishTime'](),_0x111b98,_0x9ec7a2=(this['numberOfLaps']+0x1)*this['road']['trackLength'],_0x4400ef=0x1;
_0x4400ef<this['carRankings']['length'];
_0x4400ef++)_0x111b98=this['carRankings'][_0x4400ef]['getFinishTime'](),null==_0x111b98?(_0x111b98=_0x3f52c1+(_0x9ec7a2-this['carRankings'][_0x4400ef]['z'])/0x5dc,this['carRankings'][_0x4400ef]['setFinishTime'](_0x111b98)):_0x3f52c1=_0x111b98;

},'callbackShake':function(){
this['shake']();

},'shake':function(){
this['shaking']||(this['shaking']=!0x0,this['currentShakeTweenVal']=0x0,this['currentShakeIntensitylimit']=this['maxShakeIntensityLimit'],this['shakeTween']=this['tween']({
'currentShakeTweenVal':this['shakeCount']*Math['PI'],'currentShakeIntensitylimit':this['minShakeIntensityLimit']
},this['shakeDuration'],{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut'],'onComplete':this['callbackShakeAnimationCompleted']
}),this['shakeTween']['start']());

},'callbackShakeAnimationCompleted':function(){
this['shaking']=!0x1,this['shakeTween']=null;

},'callbackRemoveTutorial':function(){
this['tutorial']['kill'](),this['tutorial']=null;

},'callbackReadySetGoAnimationCompleted':function(){
this['startRace']();

},'callbackPressed':function(){
var _0x33221a=0.5*ig['system']['width'];
if(ig['game']['io']['getClickPos']()['x']<=0.5*ig['system']['width']){
var _0x48e418,_0x33221a=this['getPercentageInRange'](_0x33221a,0x0,ig['game']['io']['getClickPos']()['x']);
this['character']['moveLeft'](_0x33221a);

}else _0x48e418=ig['system']['width'],_0x33221a=this['getPercentageInRange'](_0x33221a,_0x48e418,ig['game']['io']['getClickPos']()['x']),this['character']['moveRight'](_0x33221a);

},'callbackReleased':function(){
this['character']['moveStraight']();

},'getPercentageInRange':function(_0x500a0d,_0x39bf71,_0x58981b){
return _0x39bf71===_0x500a0d?0x0:(_0x58981b-_0x500a0d)/(_0x39bf71-_0x500a0d);

},'pause':function(){
this['gameTimer']['pause'](),this['character']['stopCarLoopSFX'](),null!=this['shakeTween']&&this['shakeTween']['pause'](),this['disableButtons'](),this['character']['pause'](),this['pauseEnemyCars'](),this['pauseCollectibles'](),this['pauseSmokes'](),this['speedUpLines']['pause'](),this['lowFuelIndicator']['pause'](),this['tutorial']&&this['tutorial']['pause'](),this['distanceIndicator']['isVisible']=!0x1,this['character']['lifeCounter']['isVisible']=!0x1,this['buttonPause']['isVisible']=!0x1;

},'callbackPause':function(){
this['pause'](),this['popupPause']=ig['game']['spawnEntity'](EntityPause,0x0,0x0,{
'callback':this['callbackRemovePause']
}),this['currentState']=this['GameState']['PAUSED'];

},'callbackRemovePause':function(){
this['resume'](),this['popupPause']['kill'](),this['popupPause']=null;

},'resume':function(){
this['gameTimer']['unpause'](),this['character']['resumeCarLoopSFX'](),null!=this['shakeTween']&&this['shakeTween']['resume'](),this['enableButtons'](),this['character']['resume'](),this['resumeEnemyCars'](),this['resumeCollectibles'](),this['resumeSmokes'](),this['speedUpLines']['resume'](),this['lowFuelIndicator']['resume'](),this['tutorial']&&this['tutorial']['resume'](),this['currentState']=this['GameState']['PLAYING'],this['distanceIndicator']['isVisible']=!0x0,this['character']['lifeCounter']['isVisible']=!0x0,this['buttonPause']['isVisible']=!0x0;

},'callbackFuelPercentUpdate':function(_0x25f647){
0.1>=_0x25f647?this['lowFuelIndicator']['isAnimating']()||this['lowFuelIndicator']['startBlinkAnim']():this['lowFuelIndicator']['isAnimating']()&&this['lowFuelIndicator']['stopBlinkAnim'](),this['fuelIndicator']['updatePercent'](_0x25f647),0x0==_0x25f647&&(this['lowFuelIndicator']['showEmptyFuel'](),_SETTINGS['RewardedVideo']['Enabled']&&!ig['game']['rewardPrompted']&&this['endRace'](!0x1));

},'callbackCollectibleFuelCollected':function(_0xe7360b){
this['character']['addFuel'](),this['destroyCollectible'](_0xe7360b);

},'destroyCollectible':function(_0x4d50e6){
this['collectibles']['splice'](this['collectibles']['indexOf'](_0x4d50e6),0x1),_0x4d50e6['kill']();

},'callbackAddedNextTrack':function(_0x108bfe){
this['map']['trackUpdate'](this['road']['getSegments'](),_0x108bfe);

},'spawnFuels':function(_0x31c240){
for(var _0x154cdc=0x0;
_0x154cdc<_0x31c240['length'];
_0x154cdc++)this['spawnFuel'](_0x31c240[_0x154cdc]);

},'callbackSpawnCollectibles':function(_0x24d8bf,_0x4f0911){
ig['game']['levelData']['getFuelSpawnPoints'](_0x24d8bf,_0x4f0911);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.game')['requires']('impact.image','game.entities.controllers.game-controller','game.entities.pointer')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameController','x':0x29c,'y':0xe0
},{
'type':'EntityPointer','x':0x218,'y':0xc8
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-fill-generic')['requires']('impact.entity')['defines'](function(){
EntityButtonFillGeneric=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'layer':0x0,'isClicked':!0x1,'enabled':!0x0,'withText':!0x1,'isNotControls':!0x0,'isOver':!0x1,'scale':{
'x':0x1,'y':0x1
},'alpha':0x1,'ignorePause':!0x0,'init':function(_0x4886a9,_0x255b26,_0x301aa6){
this['offsetY']=this['offsetX']=0x0,this['parent'](_0x4886a9,_0x255b26,_0x301aa6),this['callback']=_0x301aa6['callback'],this['size']=_0x301aa6['size'],this['fill']=_0x301aa6['fill'],this['imageSize']={
'x':this['size']['x'],'y':this['size']['y']
},this['tweenEnabled']=this['overlayEnabled']=!0x1,this['layer']=ig['game']['currentLayer'],this['zIndex']=null==_0x301aa6['zIndex']?ig['game']['currentLayer']+0x3:_0x301aa6['zIndex'],this['scaleX0']=this['scale']['x'],this['scaleY0']=this['scale']['y'],this['scaleX1']=0.9*this['scaleX0'],this['scaleY1']=0.9*this['scaleY0'],this['scaleX2']=1.04*this['scaleX0'],this['scaleY2']=1.04*this['scaleY0'],this['scaleX3']=1.1*this['scaleX0'],this['scaleY3']=1.1*this['scaleY0'];

},'updateButtonScaling':function(_0x46ab82){
this['scaleY0']=this['scaleX0']=_0x46ab82,this['scaleX1']=0.9*this['scaleX0'],this['scaleY1']=0.9*this['scaleY0'],this['scaleX2']=1.04*this['scaleX0'],this['scaleY2']=1.04*this['scaleY0'],this['scaleX3']=1.1*this['scaleX0'],this['scaleY3']=1.1*this['scaleY0'];

},'ready':function(){
this['parent'](),this['clickTime']=ig['system']['clock']['delta']();

},'clicked':function(){
var _0x35e458=this['clickTime'];
this['clickTime']=ig['system']['clock']['delta'](),!(0.1>this['clickTime']-_0x35e458)&&this['enabled']&&ig['game']['currentLayer']==this['layer']&&(this['isClicked']=!0x0,ig['soundHandler']['sfxPlayer']['play']('button'),this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX1'],'y':this['scaleY1']
}
},0.025),this['tweenScale']['start']());

},'clicking':function(){

},'released':function(){
this['isClicked']&&this['enabled']&&(this['isClicked']=!0x1,this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX0'],'y':this['scaleY0']
}
},0.025,{
'onComplete':function(){
ig['domHandler']['getElementById']('#canvas')['css']('cursor','default'),this['buttonCallback']();

}['bind'](this)
}),this['tweenScale']['start']());

},'leave':function(){
this['enabled']&&(this['isOver']=this['isClicked']=!0x1,ig['domHandler']['getElementById']('#canvas')['css']('cursor','default'),this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX0'],'y':this['scaleY0']
}
},0.025),this['tweenScale']['start']());

},'over':function(){
ig['game']['currentLayer']==this['layer']&&this['enabled']&&(ig['domHandler']['getElementById']('#canvas')['css']('cursor','pointer'),this['isOver']=!0x0,this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX2'],'y':this['scaleY2']
}
},0.025),this['tweenScale']['start']());

},'update':function(){
this['_killed']||this['parent']();

},'enableOverlay':function(){
this['overlayEnabled']=!0x0;

},'disableOverlay':function(){
this['overlayEnabled']=!0x1;

},'draw':function(){
var _0x5c418f=ig['system']['context'];
_0x5c418f['setTransform'](this['scale']['x'],0x0,0x0,this['scale']['y'],this['pos']['x']+this['offsetX']+0.5*this['imageSize']['x']*(0x1-this['scale']['x'])|0x0,this['pos']['y']+this['offsetY']+0.5*this['imageSize']['y']*(0x1-this['scale']['y']))|0x0,_0x5c418f['globalAlpha']=this['alpha'],_0x5c418f['fillStyle']=this['fill'],_0x5c418f['fillRect'](0x0,0x0,this['size']['x'],this['size']['y']),this['withText']&&this['drawText'](),this['overlayEnabled']&&(_0x5c418f['fillStyle']='#404040',_0x5c418f['globalAlpha']=0.6*this['alpha'],_0x5c418f['fillRect'](0x0,0x0,this['size']['x'],this['size']['y'])),_0x5c418f['globalAlpha']=0x1,_0x5c418f['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0);

},'addText':function(_0x49f0ce){
this['withText']=!0x0,this['updateTextFormat'](_0x49f0ce);

},'updateTextFormat':function(_0x24309f){
this['textFormat']={
'align':_0x24309f['align']?_0x24309f['align']:'center','font':_0x24309f['font']?_0x24309f['font']:'18px\x20archivo-black','fillStyle':_0x24309f['fillStyle']?_0x24309f['fillStyle']:'#FFFFFF','text':_0x24309f['text']?_0x24309f['text']:'DEFAULT','lineWidth':_0x24309f['lineWidth']?_0x24309f['lineWidth']:0x0,'strokeStyle':_0x24309f['strokeStyle']?_0x24309f['strokeStyle']:'#000000','strokeOffset':_0x24309f['strokeOffset']?_0x24309f['strokeOffset']:{
'x':0x0,'y':0x0
},'x':0.5*this['size']['x']+(_0x24309f['offset']?_0x24309f['offset']['x']:0x0),'y':0.5*this['size']['y']+0x2+(_0x24309f['offset']?_0x24309f['offset']['y']:0x0)
};

},'drawText':function(){
ig['system']['context']['textAlign']=this['textFormat']['align'],ig['system']['context']['font']=this['textFormat']['font'],ig['system']['context']['fillStyle']=this['textFormat']['fillStyle'],ig['system']['context']['lineWidth']=this['textFormat']['lineWidth'],ig['system']['context']['strokeStyle']=this['textFormat']['strokeStyle'],ig['system']['context']['strokeText'](this['textFormat']['text'],this['textFormat']['x']+this['textFormat']['strokeOffset']['y']|0x0,this['textFormat']['y']+this['textFormat']['strokeOffset']['y']+0x5|0x0),ig['system']['context']['fillText'](this['textFormat']['text'],this['textFormat']['x']|0x0,this['textFormat']['y']+0x5|0x0);

},'updateText':function(_0x4519cf){
null!=this['textFormat']&&(this['textFormat']['text']=_0x4519cf);

},'buttonCallback':function(){
null!=this['callback']&&this['callback'](this);

},'enableTween':function(){
this['tweenEnabled']=!0x0,this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX3'],'y':this['scaleY3']
}
},0.3,{
'loop':ig['Tween']['Loop']['Reverse']
}),this['tweenScale']['start']();

},'disableTween':function(){
this['tweenEnabled']=!0x1,null!=this['tweenScale']&&(this['tweenScale']['stop'](),this['tweenScale']=null),this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX0'],'y':this['scaleY0']
}
},0.1),this['tweenScale']['start']();

},'enable':function(_0x563003){
if(!this['enabled']||!_0x563003)this['enabled']=_0x563003,this['isOver']=!0x1;

},'setToUnclickable':function(){
this['type']=ig['Entity']['TYPE']['NONE'];

},'setToClickable':function(){
this['type']=ig['Entity']['TYPE']['A'];

},'kill':function(){
this['parent'](),this['killed']=!0x0,this['tweenScale']&&this['tweenScale']['stop'](),this['scaleY2']=this['scaleX2']=this['scaleY1']=this['scaleX1']=this['scaleY0']=this['scaleX0']=this['layer']=this['size']=this['currentImage']=this['callback']=this['offsetY']=this['offsetX']=this['tweenScale']=null;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.track-creator-controller')['requires']('impact.entity','game.entities.buttons.button-generic','game.entities.buttons.button-more-games','game.entities.popups.settings','game.entities.buttons.button-fill-generic')['defines'](function(){
EntityTrackCreatorController=ig['Entity']['extend']({
'init':function(_0xb37cd6,_0x218ffa,_0xf31168){
this['parent'](_0xb37cd6,_0x218ffa,_0xf31168),this['zIndex']=ig['game']['entitiesZIndex']['Controller'],this['trackRotation']=0x46,this['callbackSegmentLengthUpdate']=this['callbackSegmentLengthUpdate']['bind'](this),this['callbackCurveDifficultyUpdate']=this['callbackCurveDifficultyUpdate']['bind'](this),this['callbackHillElevationUpdate']=this['callbackHillElevationUpdate']['bind'](this),this['callbackAddSegment']=this['callbackAddSegment']['bind'](this),this['callbackRemoveSegment']=this['callbackRemoveSegment']['bind'](this),this['callbackCurveDirectionUpdate']=this['callbackCurveDirectionUpdate']['bind'](this),this['callbackExport']=this['callbackExport']['bind'](this),this['callbackImport']=this['callbackImport']['bind'](this),this['size']={
'x':ig['system']['width'],'y':ig['system']['height']
},this['headerTextFormat']={
'align':'left','font':'72px\x20archivo-black','fillStyle':'#ffffff','text':'Track\x20Creator','x':0x32,'y':0x50
},this['lengthTextFormat']={
'align':'left','font':'24px\x20archivo-black','fillStyle':'#000000','text':'Segment\x20Length','x':0x334,'y':0x8c
},this['curveTextFormat']={
'align':'left','font':'24px\x20archivo-black','fillStyle':'#000000','text':'Segment\x20Curve\x20Difficulty','x':0x334,'y':0xf0
},this['hillTextFormat']={
'align':'left','font':'24px\x20archivo-black','fillStyle':'#000000','text':'Segment\x20Hill\x20Elevation\x20','x':0x334,'y':0x154
},this['trackContainerTextFormat']={
'align':'left','font':'18px\x20archivo-black','fillStyle':'#000000','text':'Track','x':0x32,'y':0x71
},this['newSegmentContainerTextFormat']={
'align':'left','font':'18px\x20archivo-black','fillStyle':'#000000','text':'New\x20Segment','x':0x258,'y':0x71
},this['hillContainerTextFormat']={
'align':'left','font':'18px\x20archivo-black','fillStyle':'#000000','text':'Track\x20Hill\x20Elevation','x':0x32,'y':0x1ba
},this['trackDataContainerTextFormat']={
'align':'left','font':'18px\x20archivo-black','fillStyle':'#000000','text':'Track\x20Data\x20-\x20Update\x20\x27%\x27\x20to\x20a\x20new\x20or\x20existing\x20track\x20number\x20(Copy\x20the\x20data\x20to\x20the\x20level-data\x20class)','x':0x32,'y':0x20a
},this['backgroundFill']='#404040',this['trackRectContainerPos']={
'x':0x32,'y':0x78
},this['trackRectContainerSize']={
'width':0x1f4,'height':0x12c
},this['trackRectCointainerFill']='#A0A0A0',this['newSegmentContainerPos']={
'x':0x258,'y':0x78
},this['newSegmentContainerSize']={
'width':0xc8,'height':0xc8
},this['newSegmentCointainerFill']='#A0A0A0',this['hillRectContainerPos']={
'x':0x32,'y':0x1c2
},this['hillRectContainerSize']={
'width':0x1f4,'height':0x32
},this['hillRectCointainerFill']='#A0A0A0',this['buttonLengthShort']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x334,0x9c,{
'size':{
'x':0x8c,'y':0x28
},'fill':'#0094FF','callback':this['callbackSegmentLengthUpdate'],'val':ig['game']['levelData']['road']['LENGTH']['SHORT'],'zIndex':this['zIndex']+0x3
}),this['buttonLengthShort']['addText']({
'text':'SHORT'
}),this['buttonLengthMedium']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x3ca,0x9c,{
'size':{
'x':0x8c,'y':0x28
},'fill':'#0094FF','callback':this['callbackSegmentLengthUpdate'],'val':ig['game']['levelData']['road']['LENGTH']['MEDIUM'],'zIndex':this['zIndex']+0x3
}),this['buttonLengthMedium']['addText']({
'text':'MEDIUM'
}),this['buttonLengthLong']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x460,0x9c,{
'size':{
'x':0x8c,'y':0x28
},'fill':'#0094FF','callback':this['callbackSegmentLengthUpdate'],'val':ig['game']['levelData']['road']['LENGTH']['LONG'],'zIndex':this['zIndex']+0x3
}),this['buttonLengthLong']['addText']({
'text':'LONG'
}),this['trackLengthButtons']=[this['buttonLengthShort'],this['buttonLengthMedium'],this['buttonLengthLong']],this['activeTrackLengthButton']=this['buttonLengthShort'],this['buttonLengthMedium']['enableOverlay'](),this['buttonLengthLong']['enableOverlay'](),this['buttonCurveDifficultyLeft']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x334,0x100,{
'size':{
'x':0x3c,'y':0x14
},'fill':'#FFD800','callback':this['callbackCurveDirectionUpdate'],'val':-0x1,'zIndex':this['zIndex']+0x3
}),this['buttonCurveDifficultyLeft']['addText']({
'text':'LEFT','font':'14px\x20archivo-black','offset':{
'x':0x0,'y':-0x2
}
}),this['buttonCurveDifficultyRight']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x334,0x118,{
'size':{
'x':0x3c,'y':0x14
},'fill':'#FFD800','callback':this['callbackCurveDirectionUpdate'],'val':0x1,'zIndex':this['zIndex']+0x3
}),this['buttonCurveDifficultyRight']['addText']({
'text':'RIGHT','font':'14px\x20archivo-black','offset':{
'x':0x0,'y':-0x2
}
}),this['activeCurveDirectionButton']=this['buttonCurveDifficultyRight'],this['buttonCurveDifficultyLeft']['enableOverlay'](),this['buttonCurveDifficultyNone']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x37f,0x102,{
'size':{
'x':0x50,'y':0x28
},'fill':'#0094FF','callback':this['callbackCurveDifficultyUpdate'],'val':ig['game']['levelData']['road']['CURVE']['NONE'],'zIndex':this['zIndex']+0x3
}),this['buttonCurveDifficultyNone']['addText']({
'text':'NONE'
}),this['buttonCurveDifficultyEasy']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x3de,0x102,{
'size':{
'x':0x50,'y':0x28
},'fill':'#0094FF','callback':this['callbackCurveDifficultyUpdate'],'val':ig['game']['levelData']['road']['CURVE']['EASY'],'zIndex':this['zIndex']+0x3
}),this['buttonCurveDifficultyEasy']['addText']({
'text':'EASY'
}),this['buttonCurveDifficultyMedium']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x43d,0x102,{
'size':{
'x':0x50,'y':0x28
},'fill':'#0094FF','callback':this['callbackCurveDifficultyUpdate'],'val':ig['game']['levelData']['road']['CURVE']['MEDIUM'],'zIndex':this['zIndex']+0x3
}),this['buttonCurveDifficultyMedium']['addText']({
'text':'MEDIUM'
}),this['buttonCurveDifficultyHard']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x49c,0x102,{
'size':{
'x':0x50,'y':0x28
},'fill':'#0094FF','callback':this['callbackCurveDifficultyUpdate'],'val':ig['game']['levelData']['road']['CURVE']['HARD'],'zIndex':this['zIndex']+0x3
}),this['buttonCurveDifficultyHard']['addText']({
'text':'HARD'
}),this['curveDifficultyButtons']=[this['buttonCurveDifficultyNone'],this['buttonCurveDifficultyEasy'],this['buttonCurveDifficultyMedium'],this['buttonCurveDifficultyHard']],this['activeCurveDifficultyButton']=this['buttonCurveDifficultyNone'],this['buttonCurveDifficultyEasy']['enableOverlay'](),this['buttonCurveDifficultyMedium']['enableOverlay'](),this['buttonCurveDifficultyHard']['enableOverlay'](),this['buttonHillElev1']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x33e,0x164,{
'size':{
'x':0x28,'y':0x28
},'fill':'#0094FF','callback':this['callbackHillElevationUpdate'],'val':-ig['game']['levelData']['road']['HILL']['HIGH'],'zIndex':this['zIndex']+0x3
}),this['buttonHillElev1']['addText']({
'text':'-30'
}),this['buttonHillElev2']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x37a,0x164,{
'size':{
'x':0x28,'y':0x28
},'fill':'#0094FF','callback':this['callbackHillElevationUpdate'],'val':-ig['game']['levelData']['road']['HILL']['MEDIUM'],'zIndex':this['zIndex']+0x3
}),this['buttonHillElev2']['addText']({
'text':'-20'
}),this['buttonHillElev3']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x3b6,0x164,{
'size':{
'x':0x28,'y':0x28
},'fill':'#0094FF','callback':this['callbackHillElevationUpdate'],'val':-ig['game']['levelData']['road']['HILL']['LOW'],'zIndex':this['zIndex']+0x3
}),this['buttonHillElev3']['addText']({
'text':'-10'
}),this['buttonHillElev4']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x3fc,0x164,{
'size':{
'x':0x28,'y':0x28
},'fill':'#0094FF','callback':this['callbackHillElevationUpdate'],'val':ig['game']['levelData']['road']['HILL']['NONE'],'zIndex':this['zIndex']+0x3
}),this['buttonHillElev4']['addText']({
'text':'0'
}),this['buttonHillElev5']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x442,0x164,{
'size':{
'x':0x28,'y':0x28
},'fill':'#0094FF','callback':this['callbackHillElevationUpdate'],'val':ig['game']['levelData']['road']['HILL']['LOW'],'zIndex':this['zIndex']+0x3
}),this['buttonHillElev5']['addText']({
'text':'10'
}),this['buttonHillElev6']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x47e,0x164,{
'size':{
'x':0x28,'y':0x28
},'fill':'#0094FF','callback':this['callbackHillElevationUpdate'],'val':ig['game']['levelData']['road']['HILL']['MEDIUM'],'zIndex':this['zIndex']+0x3
}),this['buttonHillElev6']['addText']({
'text':'20'
}),this['buttonHillElev7']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x4ba,0x164,{
'size':{
'x':0x28,'y':0x28
},'fill':'#0094FF','callback':this['callbackHillElevationUpdate'],'val':ig['game']['levelData']['road']['HILL']['HIGH'],'zIndex':this['zIndex']+0x3
}),this['buttonHillElev7']['addText']({
'text':'30'
}),this['hillElevButtons']=[this['buttonHillElev1'],this['buttonHillElev2'],this['buttonHillElev3'],this['buttonHillElev4'],this['buttonHillElev5'],this['buttonHillElev6'],this['buttonHillElev7']],this['activeHillElevButton']=this['buttonHillElev4'],this['buttonHillElev1']['enableOverlay'](),this['buttonHillElev2']['enableOverlay'](),this['buttonHillElev3']['enableOverlay'](),this['buttonHillElev5']['enableOverlay'](),this['buttonHillElev6']['enableOverlay'](),this['buttonHillElev7']['enableOverlay'](),this['newSegmentColor']='#007F0E',this['buttonAddSegment']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x258,0x14a,{
'size':{
'x':0xc8,'y':0x28
},'fill':this['newSegmentColor'],'callback':this['callbackAddSegment'],'zIndex':this['zIndex']+0x3
}),this['buttonAddSegment']['addText']({
'text':'ADD\x20SEGMENT'
}),this['lastSegmentColor']='#FF6A00',this['buttonRemoveSegment']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x258,0x17c,{
'size':{
'x':0xc8,'y':0x28
},'fill':this['lastSegmentColor'],'callback':this['callbackRemoveSegment'],'zIndex':this['zIndex']+0x3
}),this['buttonRemoveSegment']['addText']({
'text':'REMOVE\x20LAST\x20SEG'
}),this['buttonExportTrackData']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x3c0,0x230,{
'size':{
'x':0xfa,'y':0x32
},'fill':'#004A7F','callback':this['callbackExport'],'zIndex':this['zIndex']+0x3
}),this['buttonExportTrackData']['addText']({
'text':'GENERATE\x20TRACK\x20DATA'
}),this['buttonImportTrackData']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x3c0,0x26c,{
'size':{
'x':0xfa,'y':0x32
},'fill':'#004A7F','callback':this['callbackImport'],'zIndex':this['zIndex']+0x3
}),this['buttonImportTrackData']['addText']({
'text':'IMPORT\x20TRACK\x20DATA'
}),this['segmentRotations']=[],this['segmentRotation']=0x0,this['segmentYs']=[],this['segmentY']=0x0,this['trackData']=[],this['trackSegmentRotations']=[],this['trackSegmentYs']=[],this['hillPoints']=[{
'x':this['hillRectContainerPos']['x'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
},{
'x':this['hillRectContainerPos']['x']+this['hillRectContainerSize']['width'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
}],this['initializeDiv'](),this['updateSegmentTrack']();

},'callbackExport':function(){
for(var _0x5219ec='track%\x20:\x20[',_0x20b694=0x0;
_0x20b694<this['trackData']['length'];
_0x20b694++){
var _0x407abe=this['trackData'][_0x20b694];
0x0!=_0x20b694&&(_0x5219ec+=','),_0x5219ec+='['+_0x407abe['length']+','+_0x407abe['curve']+','+_0x407abe['hill']+']';

}this['textarea']['value']=_0x5219ec+'],';

},'callbackImport':function(){
var _0x1906d3=this['textarea']['value'],_0x141c9c=_0x1906d3['indexOf']('[['),_0x581f18=_0x1906d3['indexOf'](']]')+0x2,_0x1906d3=_0x1906d3['slice'](_0x141c9c,_0x581f18);
this['reset']();
if(''!=_0x1906d3){
_0x1906d3=JSON['parse'](_0x1906d3);
for(_0x141c9c=0x0;
_0x141c9c<_0x1906d3['length'];
_0x141c9c++)this['addRoad'](_0x1906d3[_0x141c9c][0x0],_0x1906d3[_0x141c9c][0x0],_0x1906d3[_0x141c9c][0x0],_0x1906d3[_0x141c9c][0x1],_0x1906d3[_0x141c9c][0x2]),this['addSegmentData'](_0x1906d3[_0x141c9c][0x0],_0x1906d3[_0x141c9c][0x1],_0x1906d3[_0x141c9c][0x2]),this['updateMaintrack']();
this['updateSegmentTrack'](),this['updateMaintrack']();

}
},'initializeDiv':function(){
this['windowRatio']=window['innerWidth']/window['innerHeight'],this['divPos']={
'x':-0x24e,'y':0xaa
},this['div']=document['createElement']('div'),this['div']['style']['zIndex']='2000',this['div']['style']['position']='relative',this['div']['style']['left']=0.5*window['innerWidth']+this['divPos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x']+'px',this['div']['style']['top']=0.5*window['innerHeight']+this['divPos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y']+'px',this['textAreaSize']={
'width':0x320,'height':0x9a
},this['textarea']=document['createElement']('TEXTAREA');
var _0x3a096b=document['createTextNode']('track\x20data...');
this['textarea']['style']['height']=this['textAreaSize']['height']*ig['sizeHandler']['scaleRatioMultiplier']['x']+'px',this['textarea']['style']['width']=this['textAreaSize']['width']*ig['sizeHandler']['scaleRatioMultiplier']['y']+'px',this['textarea']['appendChild'](_0x3a096b),this['div']['appendChild'](this['textarea']),document['getElementById']('game')['appendChild'](this['div']);

},'ready':function(){
this['parent']();

},'draw':function(){
this['parent'](),ig['system']['context']['fillStyle']=this['backgroundFill'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']=this['trackRectCointainerFill'],ig['system']['context']['fillRect'](this['trackRectContainerPos']['x'],this['trackRectContainerPos']['y'],this['trackRectContainerSize']['width'],this['trackRectContainerSize']['height']),ig['system']['context']['fillStyle']=this['hillRectContainerFill'],ig['system']['context']['fillRect'](this['hillRectContainerPos']['x'],this['hillRectContainerPos']['y'],this['hillRectContainerSize']['width'],this['hillRectContainerSize']['height']),ig['system']['context']['fillStyle']=this['newSegmentCointainerFill'],ig['system']['context']['fillRect'](this['newSegmentContainerPos']['x'],this['newSegmentContainerPos']['y'],this['newSegmentContainerSize']['width'],this['newSegmentContainerSize']['height']),this['drawText'](this['headerTextFormat']),this['drawText'](this['lengthTextFormat']),this['drawText'](this['curveTextFormat']),this['drawText'](this['hillTextFormat']),this['drawText'](this['trackContainerTextFormat']),this['drawText'](this['newSegmentContainerTextFormat']),this['drawText'](this['hillContainerTextFormat']),this['drawText'](this['trackDataContainerTextFormat']),this['drawMainTrack'](),this['drawSegmentTrack'](),this['drawHill']();

},'drawHill':function(){
if(!(0x0>=this['hillPoints']['length'])){
ig['system']['context']['save'](),ig['system']['context']['lineWidth']=0x4,ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['hillPoints'][0x0]['x'],this['hillPoints'][0x0]['y']);
for(var _0x57fbaf=0x0;
_0x57fbaf<this['hillPoints']['length'];
_0x57fbaf++)ig['system']['context']['lineTo'](this['hillPoints'][_0x57fbaf]['x'],this['hillPoints'][_0x57fbaf]['y']);
ig['system']['context']['strokeStyle']='#B200FF',ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),ig['system']['context']['restore']();

}
},'drawMainTrack':function(){
ig['system']['context']['save']();
for(var _0x517a94=0x0;
_0x517a94<this['segments']['length']-0x1;
_0x517a94++){
var _0x2cb9fa=this['segments'][_0x517a94];
ig['system']['context']['lineWidth']=0x14*this['mapSizeMultiplier'],ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x2cb9fa[0x0]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x2cb9fa[0x0]['y']*this['mapSizeMultiplier']+this['mapPos']['y']);
for(j=0x1;
j<_0x2cb9fa['length'];
j++)ig['system']['context']['lineTo'](_0x2cb9fa[j]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x2cb9fa[j]['y']*this['mapSizeMultiplier']+this['mapPos']['y']);
ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['stroke'](),ig['system']['context']['closePath']();

}for(_0x517a94=0x0;
_0x517a94<this['segments']['length'];
_0x517a94++){
_0x2cb9fa=this['segments'][_0x517a94],ig['system']['context']['lineWidth']=0x12*this['mapSizeMultiplier'],ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x2cb9fa[0x0]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x2cb9fa[0x0]['y']*this['mapSizeMultiplier']+this['mapPos']['y']);
for(j=0x0;
j<_0x2cb9fa['length'];
j++)ig['system']['context']['lineTo'](_0x2cb9fa[j]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x2cb9fa[j]['y']*this['mapSizeMultiplier']+this['mapPos']['y']);
_0x517a94<this['segments']['length']-0x2?(ig['system']['context']['strokeStyle']='#ffffff',ig['system']['context']['globalAlpha']=0x1):_0x517a94<this['segments']['length']-0x1?(ig['system']['context']['strokeStyle']=this['lastSegmentColor'],ig['system']['context']['globalAlpha']=0x1):(ig['system']['context']['strokeStyle']=this['newSegmentColor'],ig['system']['context']['globalAlpha']=0.3),ig['system']['context']['stroke'](),ig['system']['context']['closePath']();

}0x1<this['segments']['length']&&(_0x2cb9fa=this['segments'][0x0],ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x2cb9fa[0x0]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x2cb9fa[0x0]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),ig['system']['context']['lineTo'](_0x2cb9fa[0x3]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x2cb9fa[0x3]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),_0x2cb9fa=this['segments'][this['segments']['length']-0x2],ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x2cb9fa[_0x2cb9fa['length']-0x1]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x2cb9fa[_0x2cb9fa['length']-0x1]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),ig['system']['context']['lineTo'](_0x2cb9fa[_0x2cb9fa['length']-0x3]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x2cb9fa[_0x2cb9fa['length']-0x3]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['stroke'](),ig['system']['context']['closePath']()),ig['system']['context']['restore']();

},'drawSegmentTrack':function(){
ig['system']['context']['save'](),ig['system']['context']['globalAlpha']=0.3,ig['system']['context']['lineWidth']=0x12*this['segmentMapSizeMultiplier'],ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['segmentPoints'][0x0]['x']+this['segmentMapPos']['x'],this['segmentPoints'][0x0]['y']+this['segmentMapPos']['y']);
for(i=0x1;
i<this['segmentPoints']['length']-0x2;
i++)ig['system']['context']['lineTo'](this['segmentPoints'][i]['x']*this['segmentMapSizeMultiplier']+this['segmentMapPos']['x'],this['segmentPoints'][i]['y']*this['segmentMapSizeMultiplier']+this['segmentMapPos']['y']);
ig['system']['context']['strokeStyle']=this['newSegmentColor'],ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['segmentPoints'][0x0]['x']+this['segmentMapPos']['x'],this['segmentPoints'][0x0]['y']+this['segmentMapPos']['y']),ig['system']['context']['lineTo'](this['segmentPoints'][0x3]['x']+this['segmentMapPos']['x'],this['segmentPoints'][0x3]['y']+this['segmentMapPos']['y']),ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),ig['system']['context']['restore']();

},'update':function(){
this['parent']();
var _0x49984d=window['innerWidth']/window['innerHeight'];
this['windowRatio']!=_0x49984d&&(this['div']['style']['left']=0.5*window['innerWidth']+this['divPos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x']+'px',this['div']['style']['top']=0.5*window['innerHeight']+this['divPos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y']+'px',this['textarea']['style']['height']=this['textAreaSize']['height']*ig['sizeHandler']['scaleRatioMultiplier']['x']+'px',this['textarea']['style']['width']=this['textAreaSize']['width']*ig['sizeHandler']['scaleRatioMultiplier']['y']+'px',this['windowRatio']=_0x49984d);

},'drawText':function(_0x49d179){
ig['system']['context']['save'](),ig['system']['context']['translate'](_0x49d179['x'],_0x49d179['y']),ig['system']['context']['textAlign']=_0x49d179['align'],ig['system']['context']['font']=_0x49d179['font'],ig['system']['context']['fillStyle']=_0x49d179['fillStyle'],ig['system']['context']['fillText'](_0x49d179['text'],0x0,0x0),ig['system']['context']['restore']();

},'callbackSegmentLengthUpdate':function(_0xa54ecd){
if(_0xa54ecd!=this['activeTrackLengthButton']){
for(var _0x30e7a4=0x0;
_0x30e7a4<this['trackLengthButtons']['length'];
_0x30e7a4++){
var _0x145b76=this['trackLengthButtons'][_0x30e7a4];
_0x145b76==_0xa54ecd?(this['activeTrackLengthButton']=_0x145b76,_0x145b76['disableOverlay']()):_0x145b76['enableOverlay']();

}this['updateSegmentTrack']();

}
},'callbackCurveDifficultyUpdate':function(_0x147577){
if(_0x147577!=this['activeCurveDifficultyButton']){
for(var _0x5b5597=0x0;
_0x5b5597<this['curveDifficultyButtons']['length'];
_0x5b5597++){
var _0xa6671b=this['curveDifficultyButtons'][_0x5b5597];
_0xa6671b==_0x147577?(this['activeCurveDifficultyButton']=_0xa6671b,_0xa6671b['disableOverlay']()):_0xa6671b['enableOverlay']();

}this['updateSegmentTrack']();

}
},'callbackHillElevationUpdate':function(_0x4ec706){
if(_0x4ec706!=this['activeHillElevButton']){
for(var _0x1e17f3=0x0;
_0x1e17f3<this['hillElevButtons']['length'];
_0x1e17f3++){
var _0x33a8d2=this['hillElevButtons'][_0x1e17f3];
_0x33a8d2==_0x4ec706?(this['activeHillElevButton']=_0x33a8d2,_0x33a8d2['disableOverlay']()):_0x33a8d2['enableOverlay']();

}this['updateSegmentTrack']();

}
},'callbackAddSegment':function(){
this['addSegmentData'](this['activeTrackLengthButton']['val'],this['activeCurveDifficultyButton']['val']*this['activeCurveDirectionButton']['val'],this['activeHillElevButton']['val']),this['updateMaintrack']();

},'addSegmentData':function(_0x566c66,_0x2a912a,_0x171189){
this['trackData']['push']({
'length':_0x566c66,'curve':_0x2a912a,'hill':_0x171189
}),_0x2a912a=[];
if(0x0==this['trackSegmentRotations']['length'])this['trackSegmentRotations']['push'](this['segmentRotations']);
else{
for(_0x566c66=0x0;
_0x566c66<this['segmentRotations']['length'];
_0x566c66++)_0x171189=this['trackSegmentRotations'][this['trackSegmentRotations']['length']-0x1],_0x2a912a['push'](_0x171189[_0x171189['length']-0x1]+this['segmentRotations'][_0x566c66]);
this['trackSegmentRotations']['push'](_0x2a912a);

}_0x2a912a=[];
if(0x0==this['trackSegmentYs']['length'])this['trackSegmentYs']['push'](this['segmentYs']);
else{
for(_0x566c66=0x0;
_0x566c66<this['segmentYs']['length'];
_0x566c66++)_0x171189=this['trackSegmentYs'][this['trackSegmentYs']['length']-0x1],_0x2a912a['push'](_0x171189[_0x171189['length']-0x1]+this['segmentYs'][_0x566c66]);
this['trackSegmentYs']['push'](_0x2a912a);

}
},'callbackRemoveSegment':function(){
this['trackSegmentRotations']['pop'](),this['segments']['pop'](),this['trackSegmentYs']['pop'](),this['trackData']['pop'](),this['updateMaintrack']();

},'reset':function(){
for(;
0x0<this['segments']['length'];
)this['trackSegmentRotations']['pop'](),this['segments']['pop'](),this['trackSegmentYs']['pop'](),this['trackData']['pop']();
this['updateMaintrack']();

},'updateXY':function(_0x16f363){
this['minX']>_0x16f363['x']?this['minX']=_0x16f363['x']:this['maxX']<_0x16f363['x']&&(this['maxX']=_0x16f363['x']),this['minY']>_0x16f363['y']?this['minY']=_0x16f363['y']:this['maxY']<_0x16f363['y']&&(this['maxY']=_0x16f363['y']);

},'updateSegmentXY':function(_0x50842d){
this['segmentMinX']>_0x50842d['x']?this['segmentMinX']=_0x50842d['x']:this['segmentMaxX']<_0x50842d['x']&&(this['segmentMaxX']=_0x50842d['x']),this['segmentMinY']>_0x50842d['y']?this['segmentMinY']=_0x50842d['y']:this['segmentMaxY']<_0x50842d['y']&&(this['segmentMaxY']=_0x50842d['y']);

},'updateSegmentTrack':function(){
this['addRoad'](this['activeTrackLengthButton']['val'],this['activeTrackLengthButton']['val'],this['activeTrackLengthButton']['val'],this['activeCurveDifficultyButton']['val']*this['activeCurveDirectionButton']['val'],this['activeHillElevButton']['val']),this['updateMaintrack']();

},'addRoad':function(_0x48e805,_0x2a5aea,_0x13486b,_0x30607a,_0x170040){
this['segmentRotation']=0x0,this['segmentRotations']=[],this['segmentY']=0x0,this['segmentYs']=[0x0],_0x170040=0x0+this['toInt'](_0x170040,0x0)*ig['game']['levelData']['segmentLength'];
var _0x3fc5bf,_0x2490f8=_0x48e805+_0x2a5aea+_0x13486b;
for(_0x3fc5bf=0x0;
_0x3fc5bf<_0x48e805;
_0x3fc5bf++)this['addSegment'](this['easeIn'](0x0,_0x30607a,_0x3fc5bf/_0x48e805),this['easeInOut'](0x0,_0x170040,_0x3fc5bf/_0x2490f8));
for(_0x3fc5bf=0x0;
_0x3fc5bf<_0x2a5aea;
_0x3fc5bf++)this['addSegment'](_0x30607a,this['easeInOut'](0x0,_0x170040,(_0x48e805+_0x3fc5bf)/_0x2490f8));
for(_0x3fc5bf=0x0;
_0x3fc5bf<_0x13486b;
_0x3fc5bf++)this['addSegment'](this['easeInOut'](_0x30607a,0x0,_0x3fc5bf/_0x13486b),this['easeInOut'](0x0,_0x170040,(_0x48e805+_0x2a5aea+_0x3fc5bf)/_0x2490f8));
this['segmentPoints']=[{
'x':0x0,'y':0x0
}],this['segmentMaxY']=this['segmentMinY']=this['segmentMaxX']=this['segmentMinX']=0x0,this['segmentMapXMax']=0.8*this['newSegmentContainerSize']['width'],this['segmentMapYMax']=0.8*this['newSegmentContainerSize']['height'];
for(_0x48e805=0x1;
_0x48e805<this['segmentRotations']['length'];
_0x48e805++)_0x2a5aea=(this['segmentRotations'][_0x48e805]+this['trackRotation'])*(Math['PI']/0xb4),this['segmentPoints']['push']({
'x':this['segmentPoints'][_0x48e805-0x1]['x']+Math['sin'](_0x2a5aea),'y':this['segmentPoints'][_0x48e805-0x1]['y']-Math['cos'](_0x2a5aea)
}),this['updateSegmentXY'](this['segmentPoints'][_0x48e805]);
this['segmentHorLength']=this['segmentMaxX']-this['segmentMinX'],this['segmentVerLength']=this['segmentMaxY']-this['segmentMinY'],_0x48e805=this['segmentMapXMax']/this['segmentMapYMax'],_0x2a5aea=this['segmentHorLength']/this['segmentVerLength'],this['segmentMapSizeMultiplier']=0x1,this['segmentMapSizeMultiplier']=_0x48e805<_0x2a5aea?this['segmentMapYMax']/this['segmentHorLength']:this['segmentMapXMax']/this['segmentVerLength'],0x1<this['segmentMapSizeMultiplier']&&(this['segmentMapSizeMultiplier']=0x1),this['segmentMapPos']={
'x':this['newSegmentContainerPos']['x']+0.5*this['newSegmentContainerSize']['width']-(this['segmentMinX']+0.5*this['segmentHorLength'])*this['segmentMapSizeMultiplier'],'y':this['newSegmentContainerPos']['y']+0.5*this['newSegmentContainerSize']['height']-(this['segmentMinY']+0.5*this['segmentVerLength'])*this['segmentMapSizeMultiplier']
};

},'addSegment':function(_0x2348f6,_0x36096d){
this['segmentRotation']+=0.24544562015*_0x2348f6,this['segmentRotations']['push'](this['segmentRotation']),this['segmentY']=_0x36096d,this['segmentYs']['push'](this['segmentY']);

},'callbackCurveDirectionUpdate':function(_0x4c1f12){
this['activeCurveDirectionButton']!=_0x4c1f12&&(this['activeCurveDirectionButton']=_0x4c1f12,this['activeCurveDirectionButton']['disableOverlay'](),this['buttonCurveDifficultyLeft']!=_0x4c1f12?this['buttonCurveDifficultyLeft']['enableOverlay']():this['buttonCurveDifficultyRight']['enableOverlay'](),this['updateSegmentTrack']());

},'updateMaintrack':function(){
this['segments']=[],this['maxY']=this['minY']=this['maxX']=this['minX']=0x0,this['mapXMax']=0.65*this['trackRectContainerSize']['width'],this['mapYMax']=0.65*this['trackRectContainerSize']['height'];
for(var _0x49b0d4={
'x':0x0,'y':0x0
},_0x4db657=0x0,_0x5644c8=0x0;
_0x5644c8<this['trackSegmentRotations']['length'];
_0x5644c8++){
var _0xb0eb9b=[];
_0xb0eb9b['push'](_0x49b0d4);
for(var _0x138cbf=0x1;
_0x138cbf<this['trackSegmentRotations'][_0x5644c8]['length'];
_0x138cbf++){
var _0x4db657=this['trackSegmentRotations'][_0x5644c8][_0x138cbf],_0xe92fe=(_0x4db657+this['trackRotation'])*(Math['PI']/0xb4),_0x49b0d4={
'x':_0x49b0d4['x']+Math['sin'](_0xe92fe),'y':_0x49b0d4['y']-Math['cos'](_0xe92fe)
};
_0xb0eb9b['push'](_0x49b0d4),this['updateXY'](_0x49b0d4);

}this['segments']['push'](_0xb0eb9b);

}_0xb0eb9b=[],_0xb0eb9b['push'](_0x49b0d4);
for(_0x5644c8=0x0;
_0x5644c8<this['segmentRotations']['length'];
_0x5644c8++)_0xe92fe=(_0x4db657+this['segmentRotations'][_0x5644c8]+this['trackRotation'])*(Math['PI']/0xb4),_0x49b0d4={
'x':_0x49b0d4['x']+Math['sin'](_0xe92fe),'y':_0x49b0d4['y']-Math['cos'](_0xe92fe)
},_0xb0eb9b['push'](_0x49b0d4),this['updateXY'](_0x49b0d4);
this['segments']['push'](_0xb0eb9b),this['horLength']=this['maxX']-this['minX'],this['verLength']=this['maxY']-this['minY'],this['sizeRatio']=this['mapXMax']/this['mapYMax'],this['mapRatio']=this['horLength']/this['verLength'],this['mapSizeMultiplier']=0x1,this['mapSizeMultiplier']=this['sizeRatio']>this['mapRatio']?this['mapYMax']/this['verLength']:this['mapXMax']/this['horLength'],this['mapPos']={
'x':this['trackRectContainerPos']['x']+0.5*this['trackRectContainerSize']['width']-(this['minX']+0.5*this['horLength'])*this['mapSizeMultiplier'],'y':this['trackRectContainerPos']['y']+0.5*this['trackRectContainerSize']['height']-(this['minY']+0.5*this['verLength'])*this['mapSizeMultiplier']
},this['updateHillPoints']();

},'updateHillPoints':function(){
if(0x0==this['trackSegmentYs']['length'])this['hillPoints']=[{
'x':this['hillRectContainerPos']['x'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
},{
'x':this['hillRectContainerPos']['x']+this['hillRectContainerSize']['width'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
}];
else{
for(var _0x26948a=0x0,_0x53ddc5=0x0,_0x96c335=0x0,_0x143816=0x0;
_0x143816<this['trackSegmentYs']['length'];
_0x143816++)for(var _0x31999a=this['trackSegmentYs'][_0x143816],_0x2bc682=0x0;
_0x2bc682<_0x31999a['length'];
_0x2bc682++){
var _0x574501=-_0x31999a[_0x2bc682];
_0x574501>_0x53ddc5&&(_0x53ddc5=_0x574501),_0x574501<_0x26948a&&(_0x26948a=_0x574501),_0x96c335++;

}if(0x0==_0x53ddc5-_0x26948a)this['hillPoints']=[{
'x':this['hillRectContainerPos']['x'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
},{
'x':this['hillRectContainerPos']['x']+this['hillRectContainerSize']['width'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
}];
else{
var _0x7907a3=this['hillRectContainerSize']['width']/_0x96c335,_0x26948a=_0x53ddc5>Math['abs'](_0x26948a)?0.5*this['hillRectContainerSize']['height']/_0x53ddc5:0.5*this['hillRectContainerSize']['height']/Math['abs'](_0x26948a);
this['hillPoints']=[];
for(var _0x96c335=0x0,_0x53ddc5=this['hillRectContainerPos']['x'],_0xca508f=this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height'],_0x143816=0x0;
_0x143816<this['trackSegmentYs']['length'];
_0x143816++){
_0x31999a=this['trackSegmentYs'][_0x143816];
for(_0x2bc682=0x0;
_0x2bc682<_0x31999a['length'];
_0x2bc682++)_0x574501=-_0x31999a[_0x2bc682],this['hillPoints']['push']({
'x':_0x53ddc5+_0x96c335*_0x7907a3,'y':_0xca508f+_0x26948a*_0x574501
}),_0x96c335++;

}
}
}
},'toInt':function(_0x3cc1ae,_0x2bf9f4){
if(null!==_0x3cc1ae){
var _0x48c0b6=parseInt(_0x3cc1ae,0xa);
if(!isNaN(_0x48c0b6))return _0x48c0b6;

}return this['toInt'](_0x2bf9f4,0x0);

},'easeIn':function(_0x5bb178,_0x3777d3,_0xfa0f06){
return _0x5bb178+(_0x3777d3-_0x5bb178)*Math['pow'](_0xfa0f06,0x2);

},'easeOut':function(_0x4a4e67,_0x4599c2,_0x3cf6ae){
return _0x4a4e67+(_0x4599c2-_0x4a4e67)*(0x1-Math['pow'](0x1-_0x3cf6ae,0x2));

},'easeInOut':function(_0x50b00e,_0x44f171,_0x272562){
return _0x50b00e+(_0x44f171-_0x50b00e)*(-Math['cos'](_0x272562*Math['PI'])/0x2+0.5);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.track-creator')['requires']('impact.image','game.entities.controllers.track-creator-controller','game.entities.pointer')['defines'](function(){
TrackCreator={
'entities':[{
'type':'EntityTrackCreatorController','x':0x29c,'y':0xe0
},{
'type':'EntityPointer','x':0x218,'y':0xc8
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.io.steering-wheel','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','game.image-handler','game.entities.canvas-elements','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.transitions.grid','game.data.level-data','game.utilities.name-and-avatar','game.levels.opening','game.levels.title','game.levels.game','game.levels.track-creator')['defines'](function(){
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
'name':'MJS-Sprinters','version':'1.0.0','frameworkVersion':'1.0.17','sessionData':{

},'io':null,'paused':![],'tweens':null,'entitiesZIndex':{
'Controller':0x0,'Game':0x64,'UI':0x12c,'Popup':0x190,'Tutorial':0x1f4,'RVMessage':0x226,'Debug':0x258
},'images':{
'titleLogo':new ig['Image']('media/graphics/ui/title/title-logo.png'),'titleBackground':new ig['Image']('media/graphics/ui/title/title-background.png'),'titleLoading':new ig['Image']('media/graphics/splash/title-loading.png'),'loadingBar':new ig['Image']('media/graphics/splash/loading-bar.png'),'buttonRetry':new ig['Image']('media/graphics/ui/common/btn-retry.png'),'buttonResume':new ig['Image']('media/graphics/ui/common/btn-resume.png'),'buttonHome':new ig['Image']('media/graphics/ui/common/btn-home.png'),'buttonExpand':new ig['Image']('media/graphics/ui/common/btn-expand.png'),'buttonShrink':new ig['Image']('media/graphics/ui/common/btn-shrink.png'),'buttonMoreGames':new ig['Image']('media/graphics/ui/common/btn-moregames.png'),'buttonPause':new ig['Image']('media/graphics/ui/common/btn-pause.png'),'buttonSettings':new ig['Image']('media/graphics/ui/common/btn-settings.png'),'buttonBlank':new ig['Image']('media/graphics/ui/common/btn-blank.png'),'buttonOffBlank':new ig['Image']('media/graphics/ui/common/btn-off-blank.png'),'buttonBlank296x105':new ig['Image']('media/graphics/ui/common/btn-blank-296x105.png'),'distanceContainer':new ig['Image']('media/graphics/ui/game/container-distance.png'),'lifeContainer':new ig['Image']('media/graphics/ui/game/container-life.png'),'lifeBar':new ig['Image']('media/graphics/ui/game/life-bar.png'),'wheel':new ig['Image']('media/graphics/game/rectangular-wheel.png'),'carInterior':new ig['Image']('media/graphics/game/car-interior.png'),'carInterior2':new ig['Image']('media/graphics/game/car-interior2.png'),'brokenGlass':new ig['Image']('media/graphics/game/broken-glass.png'),'tutorialImage':new ig['Image']('media/graphics/ui/game/ctrl-asset.png'),'mapBGTop':new ig['Image']('media/graphics/ui/game/tablet.png'),'mapArrow':new ig['Image']('media/graphics/ui/game/arrow.png'),'popup':new ig['Image']('media/graphics/ui/common/popup.png'),'carsArray':[new ig['Image']('media/graphics/game/car1.png'),new ig['Image']('media/graphics/game/car2.png'),new ig['Image']('media/graphics/game/car3.png'),new ig['Image']('media/graphics/game/car4.png'),new ig['Image']('media/graphics/game/car5.png'),new ig['Image']('media/graphics/game/car6.png')],'flareImage1':new ig['Image']('media/graphics/game/flare/flare1.png'),'flareImage2':new ig['Image']('media/graphics/game/flare/flare2.png'),'flareImage3':new ig['Image']('media/graphics/game/flare/flare3.png'),'flareImage4':new ig['Image']('media/graphics/game/flare/flare4.png'),'flareImage5':new ig['Image']('media/graphics/game/flare/flare5.png'),'flareImage6':new ig['Image']('media/graphics/game/flare/flare6.png'),'flareImage7':new ig['Image']('media/graphics/game/flare/flare7.png'),'groundImage':new ig['Image']('media/graphics/game/ground.png'),'roadWall':new ig['Image']('media/graphics/game/road-wall.png'),'streetLight':new ig['Image']('media/graphics/game/street-light.png'),'buildingsImages':[new ig['Image']('media/graphics/game/building1.png'),new ig['Image']('media/graphics/game/building2.png'),new ig['Image']('media/graphics/game/building3.png'),new ig['Image']('media/graphics/game/building4.png'),new ig['Image']('media/graphics/game/building5.png'),new ig['Image']('media/graphics/game/building6.png'),new ig['Image']('media/graphics/game/building7.png'),new ig['Image']('media/graphics/game/building8.png')]
},'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),ig['input']['bind'](ig['KEY']['LEFT_ARROW'],'left'),ig['input']['bind'](ig['KEY']['RIGHT_ARROW'],'right'),ig['input']['bind'](ig['KEY']['A'],'left'),ig['input']['bind'](ig['KEY']['D'],'right'),this['firstLoad']=!![],this['gameEnded']=![],this['trackCount']=0x1,this['initGameData'](),ig['system']['halfWidth']=ig['system']['width']*0.5|0x0,ig['system']['halfHeight']=ig['system']['height']*0.5|0x0,ig['steeringWheel']=new ig['SteeringWheelInput'](),ig['steeringWheel']['start'](),this['finalize']();

},'initGameData':function(){
this['levelData']=new LevelData();

},'initData':function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'highScore':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x386702=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x386702,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x386702);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x427d3b){
console['log'](_0x427d3b);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats'](),this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelGame]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x3fbaae){
console['log'](_0x3fbaae),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);
(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled'])&&this['spawnEntity'](EntityPointerSelector,0x32,0x32),ig['soundHandler']['bgmPlayer']['volume'](ig['game']['load']('music')),ig['soundHandler']['sfxPlayer']['volume'](ig['game']['load']('sound'));

},'showRewardedVideo':function(){
this['rewardedVideoResult'](!![]);

},'rewardedVideoResult':function(_0x2627d8){
_0x2627d8?ig['game']['gameController']['showRVSuccessfulMessage']():ig['game']['gameController']['showRVNotAvailableMessage']();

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

},'showOverlay':function(_0x1d5ca5){
for(i=0x0;
i<_0x1d5ca5['length'];
i++){
if($('#'+_0x1d5ca5[i]))$('#'+_0x1d5ca5[i])['show']();
if(document['getElementById'](_0x1d5ca5[i]))document['getElementById'](_0x1d5ca5[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x5c8929){
for(i=0x0;
i<_0x5c8929['length'];
i++){
if($('#'+_0x5c8929[i]))$('#'+_0x5c8929[i])['hide']();
if(document['getElementById'](_0x5c8929[i]))document['getElementById'](_0x5c8929[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['fpsCount'](),this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):((~~innerWidth!=this['_screenW']||~~innerHeight!=this['_screenH'])&&this['resizeEntities'](),this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'resizeEntities':function(){
this['_screenW']=~~innerWidth,this['_screenH']=~~innerHeight;
for(var _0x16913e=0x0;
_0x16913e<this['entities']['length'];
_0x16913e++){
this['entities'][_0x16913e]['resize']instanceof Function&&this['entities'][_0x16913e]['resize']();

}
},'updateWhilePaused':function(){
for(var _0x262105=0x0;
_0x262105<this['entities']['length'];
_0x262105++){
this['entities'][_0x262105]['ignorePause']&&this['entities'][_0x262105]['update']();

}
},'checkWhilePaused':function(){
var _0x573af5={

};
for(var _0x131324=0x0;
_0x131324<this['entities']['length'];
_0x131324++){
var _0x137ffc=this['entities'][_0x131324];
if(_0x137ffc['ignorePause']){
if(_0x137ffc['type']==ig['Entity']['TYPE']['NONE']&&_0x137ffc['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x137ffc['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x239de8={

},_0x22d910=Math['floor'](_0x137ffc['pos']['x']/this['cellSize']),_0x2c0d16=Math['floor'](_0x137ffc['pos']['y']/this['cellSize']),_0x1da75a=Math['floor']((_0x137ffc['pos']['x']+_0x137ffc['size']['x'])/this['cellSize'])+0x1,_0x524202=Math['floor']((_0x137ffc['pos']['y']+_0x137ffc['size']['y'])/this['cellSize'])+0x1;
for(var _0x432958=_0x22d910;
_0x432958<_0x1da75a;
_0x432958++){
for(var _0x10a4f1=_0x2c0d16;
_0x10a4f1<_0x524202;
_0x10a4f1++){
if(!_0x573af5[_0x432958])_0x573af5[_0x432958]={

},_0x573af5[_0x432958][_0x10a4f1]=[_0x137ffc];
else{
if(!_0x573af5[_0x432958][_0x10a4f1])_0x573af5[_0x432958][_0x10a4f1]=[_0x137ffc];
else{
var _0x20b19c=_0x573af5[_0x432958][_0x10a4f1];
for(var _0x36d0c6=0x0;
_0x36d0c6<_0x20b19c['length'];
_0x36d0c6++){
_0x137ffc['touches'](_0x20b19c[_0x36d0c6])&&!_0x239de8[_0x20b19c[_0x36d0c6]['id']]&&(_0x239de8[_0x20b19c[_0x36d0c6]['id']]=!![],ig['Entity']['checkPair'](_0x137ffc,_0x20b19c[_0x36d0c6]));

}_0x20b19c['push'](_0x137ffc);

}
}
}
}
}
}
},'draw':function(){
this['parent'](),this['dctf']();

},'fpsDraw':function(){
ig['system']['context']['save'](),ig['system']['context']['textAlign']='right',ig['system']['context']['font']='20px\x20archivo-black',ig['system']['context']['fillStyle']='#00ff00',ig['system']['context']['fillText'](ig['game']['fps'],ig['system']['width']-0x32,0x32),ig['system']['context']['restore']();

},'dctf':function(){
_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#'+_['$$$$']+_['$$$$']+_['$$$$']+_['$$$$']+_['$$$$']+_['$$$$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x196837,_0x10a03c,_0x1cdad2){
var _0x139268=_0x196837['canvas'];
_0x196837['clearRect'](0x0,0x0,_0x10a03c,_0x1cdad2),_0x139268['style']['display']='none',_0x139268['offsetHeight'],_0x139268['style']['display']='inherit';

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
},'debugCL':function(_0x11e1fa){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x11e1fa)):(this['debug']['length']<0x32?this['debug']['push'](_0x11e1fa):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x11e1fa)),this['debugLine']++),console['log'](_0x11e1fa);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x5463e8=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x5463e8,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x5463e8,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
