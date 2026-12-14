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
'Settings':'SETTINGS','Tutorial':'USE\x20ARROW\x20KEYS\x20OR\x20SWIPE\x20TO\x20COMBINE\x20TILES'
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
var _0x321db9=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x108752=_0x321db9['MobileAdInGamePreroll'],_0x2ba830=_0x108752+_0x321db9['MobileAdInGamePreroll2'],_0x321db9=_0x2ba830+_0x321db9['MobileAdInGamePreroll3'],_0x277048=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x277048),_0x277048<=_0x108752?this['selectedOverlayName']='MobileAdInGamePreroll':_0x277048<=_0x2ba830?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x277048<=_0x321db9&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x833da7){
var _0x1792c9=_0x833da7,_0xebbdd9=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x1792c9+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x1792c9--,0x0>_0x1792c9&&(clearInterval(_0xebbdd9),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x3b02dc=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x310993=_0x3b02dc['MobileAdInGameHeader'],_0x3140ea=_0x310993+_0x3b02dc['MobileAdInGameHeader2'],_0x3b02dc=_0x3140ea+_0x3b02dc['MobileAdInGameHeader3'],_0x4c35a9=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4c35a9),_0x4c35a9<=_0x310993?this['selectedOverlayName']='MobileAdInGameHeader':_0x4c35a9<=_0x3140ea?this['selectedOverlayName']='MobileAdInGameHeader2':_0x4c35a9<=_0x3b02dc&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x5219b8){
var _0x14dbe7=setInterval(function(){
_0x5219b8--,0x0>_0x5219b8&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x14dbe7));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x2fd0ae=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x477e45=_0x2fd0ae['MobileAdInGameFooter'],_0x1a1caf=_0x477e45+_0x2fd0ae['MobileAdInGameFooter2'],_0x2fd0ae=_0x1a1caf+_0x2fd0ae['MobileAdInGameFooter3'],_0x411039=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x411039),_0x411039<=_0x477e45?this['selectedOverlayName']='MobileAdInGameFooter':_0x411039<=_0x1a1caf?this['selectedOverlayName']='MobileAdInGameFooter2':_0x411039<=_0x2fd0ae&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x8d2a62){
var _0x316554=setInterval(function(){
_0x8d2a62--,0x0>_0x8d2a62&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x316554));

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
var _0x54971f=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x2cef1b=_0x54971f['MobileAdInGameEnd'],_0x4eaee2=_0x2cef1b+_0x54971f['MobileAdInGameEnd2'],_0x54971f=_0x4eaee2+_0x54971f['MobileAdInGameEnd3'],_0x419f37=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x419f37),_0x419f37<=_0x2cef1b?this['selectedOverlayName']='MobileAdInGameEnd':_0x419f37<=_0x4eaee2?this['selectedOverlayName']='MobileAdInGameEnd2':_0x419f37<=_0x54971f&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x2665d4){
var _0x5def0a=_0x2665d4,_0x2126f4=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x5def0a+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x5def0a--,0x0>_0x5def0a&&(clearInterval(_0x2126f4),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x2a417b,_0x3fc609){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x2a417b['document']?_0x3fc609(_0x2a417b,!0x0):function(_0xaf8a1f){
if(!_0xaf8a1f['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x3fc609(_0xaf8a1f);

}:_0x3fc609(_0x2a417b);

}('undefined'!=typeof window?window:this,function(_0x1869b6,_0x46ffc2){
function _0x3e9235(_0x11126c,_0x52e834){
_0x52e834=_0x52e834||_0x241676;
var _0x474016=_0x52e834['createElement']('script');
_0x474016['text']=_0x11126c,_0x52e834['head']['appendChild'](_0x474016)['parentNode']['removeChild'](_0x474016);

}function _0x56017f(_0x2186e6){
var _0xdb6e5f=!!_0x2186e6&&'length'in _0x2186e6&&_0x2186e6['length'],_0x2f2d15=_0xea63e3['type'](_0x2186e6);
return'function'!==_0x2f2d15&&!_0xea63e3['isWindow'](_0x2186e6)&&('array'===_0x2f2d15||0x0===_0xdb6e5f||'number'==typeof _0xdb6e5f&&0x0<_0xdb6e5f&&_0xdb6e5f-0x1 in _0x2186e6);

}function _0x19eb27(_0xd8f3f9,_0x1bf38b){
return _0xd8f3f9['nodeName']&&_0xd8f3f9['nodeName']['toLowerCase']()===_0x1bf38b['toLowerCase']();

}function _0x319a28(_0x371a04,_0x476d5e,_0x55dcf5){
return _0xea63e3['isFunction'](_0x476d5e)?_0xea63e3['grep'](_0x371a04,function(_0x4fa717,_0x547338){
return!!_0x476d5e['call'](_0x4fa717,_0x547338,_0x4fa717)!==_0x55dcf5;

}):_0x476d5e['nodeType']?_0xea63e3['grep'](_0x371a04,function(_0x1188f3){
return _0x1188f3===_0x476d5e!==_0x55dcf5;

}):'string'!=typeof _0x476d5e?_0xea63e3['grep'](_0x371a04,function(_0x311fa4){
return-0x1<_0x46fccd['call'](_0x476d5e,_0x311fa4)!==_0x55dcf5;

}):_0xc481ff['test'](_0x476d5e)?_0xea63e3['filter'](_0x476d5e,_0x371a04,_0x55dcf5):(_0x476d5e=_0xea63e3['filter'](_0x476d5e,_0x371a04),_0xea63e3['grep'](_0x371a04,function(_0x3383cc){
return-0x1<_0x46fccd['call'](_0x476d5e,_0x3383cc)!==_0x55dcf5&&0x1===_0x3383cc['nodeType'];

}));

}function _0x2350c6(_0x39e8ce,_0x3a74bd){
for(;
(_0x39e8ce=_0x39e8ce[_0x3a74bd])&&0x1!==_0x39e8ce['nodeType'];
);
return _0x39e8ce;

}function _0x460ef3(_0x4e28bb){
return _0x4e28bb;

}function _0x4e875e(_0x3b41b8){
throw _0x3b41b8;

}function _0xda2c1b(_0x1c811b,_0x21c07f,_0x3297d7,_0x5edc05){
var _0x56bd5e;
try{
_0x1c811b&&_0xea63e3['isFunction'](_0x56bd5e=_0x1c811b['promise'])?_0x56bd5e['call'](_0x1c811b)['done'](_0x21c07f)['fail'](_0x3297d7):_0x1c811b&&_0xea63e3['isFunction'](_0x56bd5e=_0x1c811b['then'])?_0x56bd5e['call'](_0x1c811b,_0x21c07f,_0x3297d7):_0x21c07f['apply'](void 0x0,[_0x1c811b]['slice'](_0x5edc05));

}catch(_0x2b5a82){
_0x3297d7['apply'](void 0x0,[_0x2b5a82]);

}
}function _0x403e47(){
_0x241676['removeEventListener']('DOMContentLoaded',_0x403e47),_0x1869b6['removeEventListener']('load',_0x403e47),_0xea63e3['ready']();

}function _0xe60e9(){
this['expando']=_0xea63e3['expando']+_0xe60e9['uid']++;

}function _0x1d2b8d(_0x5ac938,_0x2b7247,_0x3f884c){
var _0x5e619d;
if(void 0x0===_0x3f884c&&0x1===_0x5ac938['nodeType']){
if(_0x5e619d='data-'+_0x2b7247['replace'](_0x4a758e,'-$&')['toLowerCase'](),_0x3f884c=_0x5ac938['getAttribute'](_0x5e619d),'string'==typeof _0x3f884c){
try{
_0x3f884c='true'===_0x3f884c||'false'!==_0x3f884c&&('null'===_0x3f884c?null:_0x3f884c===+_0x3f884c+''?+_0x3f884c:_0x3dc38f['test'](_0x3f884c)?JSON['parse'](_0x3f884c):_0x3f884c);

}catch(_0x56076e){

}_0x4398db['set'](_0x5ac938,_0x2b7247,_0x3f884c);

}else _0x3f884c=void 0x0;

}return _0x3f884c;

}function _0x39bb67(_0x20c5f7,_0x5dc7ec,_0x14462d,_0x2d77c7){
var _0x225c08,_0x444956=0x1,_0x5e7c6f=0x14,_0x555b15=_0x2d77c7?function(){
return _0x2d77c7['cur']();

}:function(){
return _0xea63e3['css'](_0x20c5f7,_0x5dc7ec,'');

},_0x287853=_0x555b15(),_0x1071dd=_0x14462d&&_0x14462d[0x3]||(_0xea63e3['cssNumber'][_0x5dc7ec]?'':'px'),_0x52cdcb=(_0xea63e3['cssNumber'][_0x5dc7ec]||'px'!==_0x1071dd&&+_0x287853)&&_0x876d4c['exec'](_0xea63e3['css'](_0x20c5f7,_0x5dc7ec));
if(_0x52cdcb&&_0x52cdcb[0x3]!==_0x1071dd){
_0x1071dd=_0x1071dd||_0x52cdcb[0x3],_0x14462d=_0x14462d||[],_0x52cdcb=+_0x287853||0x1;
do _0x444956=_0x444956||'.5',_0x52cdcb/=_0x444956,_0xea63e3['style'](_0x20c5f7,_0x5dc7ec,_0x52cdcb+_0x1071dd);
while(_0x444956!==(_0x444956=_0x555b15()/_0x287853)&&0x1!==_0x444956&&--_0x5e7c6f);

}return _0x14462d&&(_0x52cdcb=+_0x52cdcb||+_0x287853||0x0,_0x225c08=_0x14462d[0x1]?_0x52cdcb+(_0x14462d[0x1]+0x1)*_0x14462d[0x2]:+_0x14462d[0x2],_0x2d77c7&&(_0x2d77c7['unit']=_0x1071dd,_0x2d77c7['start']=_0x52cdcb,_0x2d77c7['end']=_0x225c08)),_0x225c08;

}function _0x47f496(_0x5b4428,_0x2ab647){
for(var _0x26b307,_0x1dbd74,_0x2d5543=[],_0x3d2e5b=0x0,_0x5efabd=_0x5b4428['length'];
_0x3d2e5b<_0x5efabd;
_0x3d2e5b++)if(_0x1dbd74=_0x5b4428[_0x3d2e5b],_0x1dbd74['style']){
if(_0x26b307=_0x1dbd74['style']['display'],_0x2ab647){
if('none'===_0x26b307&&(_0x2d5543[_0x3d2e5b]=_0xf08fec['get'](_0x1dbd74,'display')||null,_0x2d5543[_0x3d2e5b]||(_0x1dbd74['style']['display']='')),''===_0x1dbd74['style']['display']&&_0x5aebed(_0x1dbd74)){
_0x26b307=_0x2d5543;
var _0x16642c=_0x3d2e5b,_0x1473d7,_0x388130=void 0x0;
_0x1473d7=_0x1dbd74['ownerDocument'];
var _0x2b38ab=_0x1dbd74['nodeName'];
_0x1473d7=(_0x1dbd74=_0x2611d9[_0x2b38ab])?_0x1dbd74:(_0x388130=_0x1473d7['body']['appendChild'](_0x1473d7['createElement'](_0x2b38ab)),_0x1dbd74=_0xea63e3['css'](_0x388130,'display'),_0x388130['parentNode']['removeChild'](_0x388130),'none'===_0x1dbd74&&(_0x1dbd74='block'),_0x2611d9[_0x2b38ab]=_0x1dbd74,_0x1dbd74),_0x26b307[_0x16642c]=_0x1473d7;

}
}else'none'!==_0x26b307&&(_0x2d5543[_0x3d2e5b]='none',_0xf08fec['set'](_0x1dbd74,'display',_0x26b307));

}for(_0x3d2e5b=0x0;
_0x3d2e5b<_0x5efabd;
_0x3d2e5b++)null!=_0x2d5543[_0x3d2e5b]&&(_0x5b4428[_0x3d2e5b]['style']['display']=_0x2d5543[_0x3d2e5b]);
return _0x5b4428;

}function _0x2d3a88(_0x3947c4,_0x1e3faf){
var _0x4249f3;
return _0x4249f3='undefined'!=typeof _0x3947c4['getElementsByTagName']?_0x3947c4['getElementsByTagName'](_0x1e3faf||'*'):'undefined'!=typeof _0x3947c4['querySelectorAll']?_0x3947c4['querySelectorAll'](_0x1e3faf||'*'):[],void 0x0===_0x1e3faf||_0x1e3faf&&_0x19eb27(_0x3947c4,_0x1e3faf)?_0xea63e3['merge']([_0x3947c4],_0x4249f3):_0x4249f3;

}function _0x3746a5(_0x3b2c72,_0x4ed13b){
for(var _0x581822=0x0,_0x5e67a3=_0x3b2c72['length'];
_0x581822<_0x5e67a3;
_0x581822++)_0xf08fec['set'](_0x3b2c72[_0x581822],'globalEval',!_0x4ed13b||_0xf08fec['get'](_0x4ed13b[_0x581822],'globalEval'));

}function _0x2fb88a(_0x39b3ee,_0xfd9f52,_0x41b94c,_0x192aa0,_0x2be7c2){
for(var _0x42aeb0,_0x349312,_0x57b99c,_0x24ed1b,_0x2eb2d5=_0xfd9f52['createDocumentFragment'](),_0x3b19cb=[],_0x3ee84c=0x0,_0x22c73d=_0x39b3ee['length'];
_0x3ee84c<_0x22c73d;
_0x3ee84c++)if(_0x42aeb0=_0x39b3ee[_0x3ee84c],_0x42aeb0||0x0===_0x42aeb0){
if('object'===_0xea63e3['type'](_0x42aeb0))_0xea63e3['merge'](_0x3b19cb,_0x42aeb0['nodeType']?[_0x42aeb0]:_0x42aeb0);
else{
if(_0x5eb68c['test'](_0x42aeb0)){
_0x349312=_0x349312||_0x2eb2d5['appendChild'](_0xfd9f52['createElement']('div')),_0x57b99c=(_0x194255['exec'](_0x42aeb0)||['',''])[0x1]['toLowerCase'](),_0x57b99c=_0x39d759[_0x57b99c]||_0x39d759['_default'],_0x349312['innerHTML']=_0x57b99c[0x1]+_0xea63e3['htmlPrefilter'](_0x42aeb0)+_0x57b99c[0x2];
for(_0x57b99c=_0x57b99c[0x0];
_0x57b99c--;
)_0x349312=_0x349312['lastChild'];
_0xea63e3['merge'](_0x3b19cb,_0x349312['childNodes']),_0x349312=_0x2eb2d5['firstChild'],_0x349312['textContent']='';

}else _0x3b19cb['push'](_0xfd9f52['createTextNode'](_0x42aeb0));

}
}_0x2eb2d5['textContent']='';
for(_0x3ee84c=0x0;
_0x42aeb0=_0x3b19cb[_0x3ee84c++];
)if(_0x192aa0&&-0x1<_0xea63e3['inArray'](_0x42aeb0,_0x192aa0))_0x2be7c2&&_0x2be7c2['push'](_0x42aeb0);
else{
if(_0x24ed1b=_0xea63e3['contains'](_0x42aeb0['ownerDocument'],_0x42aeb0),_0x349312=_0x2d3a88(_0x2eb2d5['appendChild'](_0x42aeb0),'script'),_0x24ed1b&&_0x3746a5(_0x349312),_0x41b94c){
for(_0x57b99c=0x0;
_0x42aeb0=_0x349312[_0x57b99c++];
)_0x4dfb56['test'](_0x42aeb0['type']||'')&&_0x41b94c['push'](_0x42aeb0);

}
}return _0x2eb2d5;

}function _0x76699c(){
return!0x0;

}function _0x4ec09d(){
return!0x1;

}function _0x3bc8b5(){
try{
return _0x241676['activeElement'];

}catch(_0x2155d8){

}
}function _0x250957(_0x29ebf3,_0x359977,_0x259483,_0x48b2d8,_0x55a285,_0x4800c4){
var _0x231e66,_0x90afec;
if('object'==typeof _0x359977){
'string'!=typeof _0x259483&&(_0x48b2d8=_0x48b2d8||_0x259483,_0x259483=void 0x0);
for(_0x90afec in _0x359977)_0x250957(_0x29ebf3,_0x90afec,_0x259483,_0x48b2d8,_0x359977[_0x90afec],_0x4800c4);
return _0x29ebf3;

}if(null==_0x48b2d8&&null==_0x55a285?(_0x55a285=_0x259483,_0x48b2d8=_0x259483=void 0x0):null==_0x55a285&&('string'==typeof _0x259483?(_0x55a285=_0x48b2d8,_0x48b2d8=void 0x0):(_0x55a285=_0x48b2d8,_0x48b2d8=_0x259483,_0x259483=void 0x0)),!0x1===_0x55a285)_0x55a285=_0x4ec09d;
else{
if(!_0x55a285)return _0x29ebf3;

}return 0x1===_0x4800c4&&(_0x231e66=_0x55a285,_0x55a285=function(_0x4e1bb4){
return _0xea63e3()['off'](_0x4e1bb4),_0x231e66['apply'](this,arguments);

},_0x55a285['guid']=_0x231e66['guid']||(_0x231e66['guid']=_0xea63e3['guid']++)),_0x29ebf3['each'](function(){
_0xea63e3['event']['add'](this,_0x359977,_0x55a285,_0x48b2d8,_0x259483);

});

}function _0x477b2a(_0x2e42b4,_0x1f5c01){
return _0x19eb27(_0x2e42b4,'table')&&_0x19eb27(0xb!==_0x1f5c01['nodeType']?_0x1f5c01:_0x1f5c01['firstChild'],'tr')?_0xea63e3('>tbody',_0x2e42b4)[0x0]||_0x2e42b4:_0x2e42b4;

}function _0x49a6c1(_0x328341){
return _0x328341['type']=(null!==_0x328341['getAttribute']('type'))+'/'+_0x328341['type'],_0x328341;

}function _0x22280c(_0x2ab661){
var _0x5f4c8b=_0x384a46['exec'](_0x2ab661['type']);
return _0x5f4c8b?_0x2ab661['type']=_0x5f4c8b[0x1]:_0x2ab661['removeAttribute']('type'),_0x2ab661;

}function _0x408d64(_0x5f5c34,_0x517460){
var _0x48d122,_0x1ec3c1,_0x272ef9,_0x51f46a,_0x26966e,_0x102c57;
if(0x1===_0x517460['nodeType']){
if(_0xf08fec['hasData'](_0x5f5c34)&&(_0x48d122=_0xf08fec['access'](_0x5f5c34),_0x1ec3c1=_0xf08fec['set'](_0x517460,_0x48d122),_0x102c57=_0x48d122['events']))for(_0x272ef9 in(delete _0x1ec3c1['handle'],_0x1ec3c1['events']={

},_0x102c57)){
_0x48d122=0x0;
for(_0x1ec3c1=_0x102c57[_0x272ef9]['length'];
_0x48d122<_0x1ec3c1;
_0x48d122++)_0xea63e3['event']['add'](_0x517460,_0x272ef9,_0x102c57[_0x272ef9][_0x48d122]);

}_0x4398db['hasData'](_0x5f5c34)&&(_0x51f46a=_0x4398db['access'](_0x5f5c34),_0x26966e=_0xea63e3['extend']({

},_0x51f46a),_0x4398db['set'](_0x517460,_0x26966e));

}
}function _0x579143(_0x9dcf6c,_0x5dbb17,_0x19eadd,_0x1baa6a){
_0x5dbb17=_0x24df07['apply']([],_0x5dbb17);
var _0x1da88e,_0x1506bc,_0x3a6402,_0x4c2331,_0x915aed=0x0,_0x5f567d=_0x9dcf6c['length'],_0x149ed3=_0x5f567d-0x1,_0x1427b3=_0x5dbb17[0x0],_0xbc426=_0xea63e3['isFunction'](_0x1427b3);
if(_0xbc426||0x1<_0x5f567d&&'string'==typeof _0x1427b3&&!_0x277b6f['checkClone']&&_0x455594['test'](_0x1427b3))return _0x9dcf6c['each'](function(_0x19fbd6){
var _0x256a3b=_0x9dcf6c['eq'](_0x19fbd6);
_0xbc426&&(_0x5dbb17[0x0]=_0x1427b3['call'](this,_0x19fbd6,_0x256a3b['html']())),_0x579143(_0x256a3b,_0x5dbb17,_0x19eadd,_0x1baa6a);

});
if(_0x5f567d&&(_0x1da88e=_0x2fb88a(_0x5dbb17,_0x9dcf6c[0x0]['ownerDocument'],!0x1,_0x9dcf6c,_0x1baa6a),_0x1506bc=_0x1da88e['firstChild'],0x1===_0x1da88e['childNodes']['length']&&(_0x1da88e=_0x1506bc),_0x1506bc||_0x1baa6a)){
_0x1506bc=_0xea63e3['map'](_0x2d3a88(_0x1da88e,'script'),_0x49a6c1);
for(_0x3a6402=_0x1506bc['length'];
_0x915aed<_0x5f567d;
_0x915aed++)_0x4c2331=_0x1da88e,_0x915aed!==_0x149ed3&&(_0x4c2331=_0xea63e3['clone'](_0x4c2331,!0x0,!0x0),_0x3a6402&&_0xea63e3['merge'](_0x1506bc,_0x2d3a88(_0x4c2331,'script'))),_0x19eadd['call'](_0x9dcf6c[_0x915aed],_0x4c2331,_0x915aed);
if(_0x3a6402){
_0x1da88e=_0x1506bc[_0x1506bc['length']-0x1]['ownerDocument'],_0xea63e3['map'](_0x1506bc,_0x22280c);
for(_0x915aed=0x0;
_0x915aed<_0x3a6402;
_0x915aed++)_0x4c2331=_0x1506bc[_0x915aed],_0x4dfb56['test'](_0x4c2331['type']||'')&&!_0xf08fec['access'](_0x4c2331,'globalEval')&&_0xea63e3['contains'](_0x1da88e,_0x4c2331)&&(_0x4c2331['src']?_0xea63e3['_evalUrl']&&_0xea63e3['_evalUrl'](_0x4c2331['src']):_0x3e9235(_0x4c2331['textContent']['replace'](_0x226f74,''),_0x1da88e));

}
}return _0x9dcf6c;

}function _0x4712c2(_0x4ac972,_0x296ccd,_0x2d5523){
for(var _0x3d1dbb=_0x296ccd?_0xea63e3['filter'](_0x296ccd,_0x4ac972):_0x4ac972,_0x3429ac=0x0;
null!=(_0x296ccd=_0x3d1dbb[_0x3429ac]);
_0x3429ac++)_0x2d5523||0x1!==_0x296ccd['nodeType']||_0xea63e3['cleanData'](_0x2d3a88(_0x296ccd)),_0x296ccd['parentNode']&&(_0x2d5523&&_0xea63e3['contains'](_0x296ccd['ownerDocument'],_0x296ccd)&&_0x3746a5(_0x2d3a88(_0x296ccd,'script')),_0x296ccd['parentNode']['removeChild'](_0x296ccd));
return _0x4ac972;

}function _0x56ef89(_0x477c4b,_0x29cf67,_0x565442){
var _0x54e8e4,_0x2e41f5,_0x3b7770,_0x166db9,_0x5f05d6=_0x477c4b['style'];
return _0x565442=_0x565442||_0x52c327(_0x477c4b),_0x565442&&(_0x166db9=_0x565442['getPropertyValue'](_0x29cf67)||_0x565442[_0x29cf67],''!==_0x166db9||_0xea63e3['contains'](_0x477c4b['ownerDocument'],_0x477c4b)||(_0x166db9=_0xea63e3['style'](_0x477c4b,_0x29cf67)),!_0x277b6f['pixelMarginRight']()&&_0x2c027f['test'](_0x166db9)&&_0x1a3202['test'](_0x29cf67)&&(_0x54e8e4=_0x5f05d6['width'],_0x2e41f5=_0x5f05d6['minWidth'],_0x3b7770=_0x5f05d6['maxWidth'],_0x5f05d6['minWidth']=_0x5f05d6['maxWidth']=_0x5f05d6['width']=_0x166db9,_0x166db9=_0x565442['width'],_0x5f05d6['width']=_0x54e8e4,_0x5f05d6['minWidth']=_0x2e41f5,_0x5f05d6['maxWidth']=_0x3b7770)),void 0x0!==_0x166db9?_0x166db9+'':_0x166db9;

}function _0xbdd24b(_0x44305e,_0x4f6c33){
return{
'get':function(){
return _0x44305e()?void delete this['get']:(this['get']=_0x4f6c33)['apply'](this,arguments);

}
};

}function _0x5616f4(_0xeb89f){
var _0x5df739=_0xea63e3['cssProps'][_0xeb89f];
if(!_0x5df739){
var _0x5df739=_0xea63e3['cssProps'],_0x4901ee;
_0x40b6cb:if(_0x4901ee=_0xeb89f,!(_0x4901ee in _0x6572cb)){
for(var _0x520bbb=_0x4901ee[0x0]['toUpperCase']()+_0x4901ee['slice'](0x1),_0x1c083e=_0x57b2e['length'];
_0x1c083e--;
)if(_0x4901ee=_0x57b2e[_0x1c083e]+_0x520bbb,_0x4901ee in _0x6572cb)break _0x40b6cb;
_0x4901ee=void 0x0;

}_0x5df739=_0x5df739[_0xeb89f]=_0x4901ee||_0xeb89f;

}return _0x5df739;

}function _0xe5ec0c(_0x4bbc3d,_0x5f525b,_0x568305){
return(_0x4bbc3d=_0x876d4c['exec'](_0x5f525b))?Math['max'](0x0,_0x4bbc3d[0x2]-(_0x568305||0x0))+(_0x4bbc3d[0x3]||'px'):_0x5f525b;

}function _0x4c2d61(_0x216da2,_0x3e1420,_0x3eee69,_0x2048ab,_0x4da0b2){
var _0x5bf471=0x0;
for(_0x3e1420=_0x3eee69===(_0x2048ab?'border':'content')?0x4:'width'===_0x3e1420?0x1:0x0;
0x4>_0x3e1420;
_0x3e1420+=0x2)'margin'===_0x3eee69&&(_0x5bf471+=_0xea63e3['css'](_0x216da2,_0x3eee69+_0x18e893[_0x3e1420],!0x0,_0x4da0b2)),_0x2048ab?('content'===_0x3eee69&&(_0x5bf471-=_0xea63e3['css'](_0x216da2,'padding'+_0x18e893[_0x3e1420],!0x0,_0x4da0b2)),'margin'!==_0x3eee69&&(_0x5bf471-=_0xea63e3['css'](_0x216da2,'border'+_0x18e893[_0x3e1420]+'Width',!0x0,_0x4da0b2))):(_0x5bf471+=_0xea63e3['css'](_0x216da2,'padding'+_0x18e893[_0x3e1420],!0x0,_0x4da0b2),'padding'!==_0x3eee69&&(_0x5bf471+=_0xea63e3['css'](_0x216da2,'border'+_0x18e893[_0x3e1420]+'Width',!0x0,_0x4da0b2)));
return _0x5bf471;

}function _0x4832ce(_0x4a64c9,_0x2a5f47,_0x3eaff3){
var _0x314be5,_0x20f45a=_0x52c327(_0x4a64c9),_0x9f67cb=_0x56ef89(_0x4a64c9,_0x2a5f47,_0x20f45a),_0x5afb92='border-box'===_0xea63e3['css'](_0x4a64c9,'boxSizing',!0x1,_0x20f45a);
return _0x2c027f['test'](_0x9f67cb)?_0x9f67cb:(_0x314be5=_0x5afb92&&(_0x277b6f['boxSizingReliable']()||_0x9f67cb===_0x4a64c9['style'][_0x2a5f47]),'auto'===_0x9f67cb&&(_0x9f67cb=_0x4a64c9['offset'+_0x2a5f47[0x0]['toUpperCase']()+_0x2a5f47['slice'](0x1)]),_0x9f67cb=parseFloat(_0x9f67cb)||0x0,_0x9f67cb+_0x4c2d61(_0x4a64c9,_0x2a5f47,_0x3eaff3||(_0x5afb92?'border':'content'),_0x314be5,_0x20f45a)+'px');

}function _0x458d8f(_0x59fde5,_0x1e67de,_0x2c75a5,_0xdea0ef,_0x17273b){
return new _0x458d8f['prototype']['init'](_0x59fde5,_0x1e67de,_0x2c75a5,_0xdea0ef,_0x17273b);

}function _0x54322d(){
_0x46ada5&&(!0x1===_0x241676['hidden']&&_0x1869b6['requestAnimationFrame']?_0x1869b6['requestAnimationFrame'](_0x54322d):_0x1869b6['setTimeout'](_0x54322d,_0xea63e3['fx']['interval']),_0xea63e3['fx']['tick']());

}function _0x5eb668(){
return _0x1869b6['setTimeout'](function(){
_0x409297=void 0x0;

}),_0x409297=_0xea63e3['now']();

}function _0x9fb5a9(_0x45e6ab,_0x48f96f){
var _0x4efcac,_0x50a274=0x0,_0x4adfed={
'height':_0x45e6ab
};
for(_0x48f96f=_0x48f96f?0x1:0x0;
0x4>_0x50a274;
_0x50a274+=0x2-_0x48f96f)_0x4efcac=_0x18e893[_0x50a274],_0x4adfed['margin'+_0x4efcac]=_0x4adfed['padding'+_0x4efcac]=_0x45e6ab;
return _0x48f96f&&(_0x4adfed['opacity']=_0x4adfed['width']=_0x45e6ab),_0x4adfed;

}function _0x3568e8(_0x15cea1,_0x2b2f6e,_0x1af742){
for(var _0x376266,_0x5da6d1=(_0x6d9808['tweeners'][_0x2b2f6e]||[])['concat'](_0x6d9808['tweeners']['*']),_0x30baa6=0x0,_0xb5f19e=_0x5da6d1['length'];
_0x30baa6<_0xb5f19e;
_0x30baa6++)if(_0x376266=_0x5da6d1[_0x30baa6]['call'](_0x1af742,_0x2b2f6e,_0x15cea1))return _0x376266;

}function _0x6d9808(_0x1f7294,_0x549186,_0xd286da){
var _0xd7a11,_0x409975,_0x527a23=0x0,_0x27db4f=_0x6d9808['prefilters']['length'],_0x254fbc=_0xea63e3['Deferred']()['always'](function(){
delete _0x50d0d3['elem'];

}),_0x50d0d3=function(){
if(_0x409975)return!0x1;
for(var _0x22a7de=_0x409297||_0x5eb668(),_0x22a7de=Math['max'](0x0,_0x38a915['startTime']+_0x38a915['duration']-_0x22a7de),_0x9a0e8e=0x1-(_0x22a7de/_0x38a915['duration']||0x0),_0x164301=0x0,_0x25b628=_0x38a915['tweens']['length'];
_0x164301<_0x25b628;
_0x164301++)_0x38a915['tweens'][_0x164301]['run'](_0x9a0e8e);
return _0x254fbc['notifyWith'](_0x1f7294,[_0x38a915,_0x9a0e8e,_0x22a7de]),0x1>_0x9a0e8e&&_0x25b628?_0x22a7de:(_0x25b628||_0x254fbc['notifyWith'](_0x1f7294,[_0x38a915,0x1,0x0]),_0x254fbc['resolveWith'](_0x1f7294,[_0x38a915]),!0x1);

},_0x38a915=_0x254fbc['promise']({
'elem':_0x1f7294,'props':_0xea63e3['extend']({

},_0x549186),'opts':_0xea63e3['extend'](!0x0,{
'specialEasing':{

},'easing':_0xea63e3['easing']['_default']
},_0xd286da),'originalProperties':_0x549186,'originalOptions':_0xd286da,'startTime':_0x409297||_0x5eb668(),'duration':_0xd286da['duration'],'tweens':[],'createTween':function(_0x42e5c9,_0x27da29){
var _0x3b79b6=_0xea63e3['Tween'](_0x1f7294,_0x38a915['opts'],_0x42e5c9,_0x27da29,_0x38a915['opts']['specialEasing'][_0x42e5c9]||_0x38a915['opts']['easing']);
return _0x38a915['tweens']['push'](_0x3b79b6),_0x3b79b6;

},'stop':function(_0x19b93c){
var _0x5656fc=0x0,_0x35e6c0=_0x19b93c?_0x38a915['tweens']['length']:0x0;
if(_0x409975)return this;
for(_0x409975=!0x0;
_0x5656fc<_0x35e6c0;
_0x5656fc++)_0x38a915['tweens'][_0x5656fc]['run'](0x1);
return _0x19b93c?(_0x254fbc['notifyWith'](_0x1f7294,[_0x38a915,0x1,0x0]),_0x254fbc['resolveWith'](_0x1f7294,[_0x38a915,_0x19b93c])):_0x254fbc['rejectWith'](_0x1f7294,[_0x38a915,_0x19b93c]),this;

}
});
_0x549186=_0x38a915['props'],_0xd286da=_0x38a915['opts']['specialEasing'];
var _0x2822da,_0x54e1b5,_0x5f384e,_0x219c20;
for(_0xd7a11 in _0x549186)if(_0x2822da=_0xea63e3['camelCase'](_0xd7a11),_0x54e1b5=_0xd286da[_0x2822da],_0x5f384e=_0x549186[_0xd7a11],Array['isArray'](_0x5f384e)&&(_0x54e1b5=_0x5f384e[0x1],_0x5f384e=_0x549186[_0xd7a11]=_0x5f384e[0x0]),_0xd7a11!==_0x2822da&&(_0x549186[_0x2822da]=_0x5f384e,delete _0x549186[_0xd7a11]),_0x219c20=_0xea63e3['cssHooks'][_0x2822da],_0x219c20&&'expand'in _0x219c20){
for(_0xd7a11 in(_0x5f384e=_0x219c20['expand'](_0x5f384e),delete _0x549186[_0x2822da],_0x5f384e))_0xd7a11 in _0x549186||(_0x549186[_0xd7a11]=_0x5f384e[_0xd7a11],_0xd286da[_0xd7a11]=_0x54e1b5);

}else _0xd286da[_0x2822da]=_0x54e1b5;
for(;
_0x527a23<_0x27db4f;
_0x527a23++)if(_0xd7a11=_0x6d9808['prefilters'][_0x527a23]['call'](_0x38a915,_0x1f7294,_0x549186,_0x38a915['opts']))return _0xea63e3['isFunction'](_0xd7a11['stop'])&&(_0xea63e3['_queueHooks'](_0x38a915['elem'],_0x38a915['opts']['queue'])['stop']=_0xea63e3['proxy'](_0xd7a11['stop'],_0xd7a11)),_0xd7a11;
return _0xea63e3['map'](_0x549186,_0x3568e8,_0x38a915),_0xea63e3['isFunction'](_0x38a915['opts']['start'])&&_0x38a915['opts']['start']['call'](_0x1f7294,_0x38a915),_0x38a915['progress'](_0x38a915['opts']['progress'])['done'](_0x38a915['opts']['done'],_0x38a915['opts']['complete'])['fail'](_0x38a915['opts']['fail'])['always'](_0x38a915['opts']['always']),_0xea63e3['fx']['timer'](_0xea63e3['extend'](_0x50d0d3,{
'elem':_0x1f7294,'anim':_0x38a915,'queue':_0x38a915['opts']['queue']
})),_0x38a915;

}function _0x9e1dda(_0x2383b5){
return(_0x2383b5['match'](_0x483563)||[])['join']('\x20');

}function _0x455faa(_0x2f8ce0){
return _0x2f8ce0['getAttribute']&&_0x2f8ce0['getAttribute']('class')||'';

}function _0x31f058(_0x315d2e,_0x55e4c7,_0x548081,_0x27d6e2){
var _0x517112;
if(Array['isArray'](_0x55e4c7))_0xea63e3['each'](_0x55e4c7,function(_0x57d9ca,_0x5c2e0b){
_0x548081||_0x59f00b['test'](_0x315d2e)?_0x27d6e2(_0x315d2e,_0x5c2e0b):_0x31f058(_0x315d2e+'['+('object'==typeof _0x5c2e0b&&null!=_0x5c2e0b?_0x57d9ca:'')+']',_0x5c2e0b,_0x548081,_0x27d6e2);

});
else{
if(_0x548081||'object'!==_0xea63e3['type'](_0x55e4c7))_0x27d6e2(_0x315d2e,_0x55e4c7);
else{
for(_0x517112 in _0x55e4c7)_0x31f058(_0x315d2e+'['+_0x517112+']',_0x55e4c7[_0x517112],_0x548081,_0x27d6e2);

}
}
}function _0x26e548(_0x4807b6){
return function(_0x3bbb5f,_0x4ac1ca){
'string'!=typeof _0x3bbb5f&&(_0x4ac1ca=_0x3bbb5f,_0x3bbb5f='*');
var _0x3d32e9,_0x16c324=0x0,_0x54c497=_0x3bbb5f['toLowerCase']()['match'](_0x483563)||[];
if(_0xea63e3['isFunction'](_0x4ac1ca)){
for(;
_0x3d32e9=_0x54c497[_0x16c324++];
)'+'===_0x3d32e9[0x0]?(_0x3d32e9=_0x3d32e9['slice'](0x1)||'*',(_0x4807b6[_0x3d32e9]=_0x4807b6[_0x3d32e9]||[])['unshift'](_0x4ac1ca)):(_0x4807b6[_0x3d32e9]=_0x4807b6[_0x3d32e9]||[])['push'](_0x4ac1ca);

}
};

}function _0x2e2c2e(_0x26fd61,_0x4719b9,_0x5950b0,_0x127bfc){
function _0x8ebbaa(_0x10ad93){
var _0x1fe8f6;
return _0x279b82[_0x10ad93]=!0x0,_0xea63e3['each'](_0x26fd61[_0x10ad93]||[],function(_0x4f7efc,_0x492dc9){
var _0x61dc87=_0x492dc9(_0x4719b9,_0x5950b0,_0x127bfc);
return'string'!=typeof _0x61dc87||_0x5994d0||_0x279b82[_0x61dc87]?_0x5994d0?!(_0x1fe8f6=_0x61dc87):void 0x0:(_0x4719b9['dataTypes']['unshift'](_0x61dc87),_0x8ebbaa(_0x61dc87),!0x1);

}),_0x1fe8f6;

}var _0x279b82={

},_0x5994d0=_0x26fd61===_0x554e04;
return _0x8ebbaa(_0x4719b9['dataTypes'][0x0])||!_0x279b82['*']&&_0x8ebbaa('*');

}function _0x4c792d(_0x3f2bf0,_0x142fbe){
var _0x12f1da,_0x278bc0,_0x189baf=_0xea63e3['ajaxSettings']['flatOptions']||{

};
for(_0x12f1da in _0x142fbe)void 0x0!==_0x142fbe[_0x12f1da]&&((_0x189baf[_0x12f1da]?_0x3f2bf0:_0x278bc0||(_0x278bc0={

}))[_0x12f1da]=_0x142fbe[_0x12f1da]);
return _0x278bc0&&_0xea63e3['extend'](!0x0,_0x3f2bf0,_0x278bc0),_0x3f2bf0;

}var _0x1b5ba9=[],_0x241676=_0x1869b6['document'],_0x1c7706=Object['getPrototypeOf'],_0x4ada30=_0x1b5ba9['slice'],_0x24df07=_0x1b5ba9['concat'],_0x59fb9e=_0x1b5ba9['push'],_0x46fccd=_0x1b5ba9['indexOf'],_0x51bb66={

},_0x14a6d2=_0x51bb66['toString'],_0x3cd84b=_0x51bb66['hasOwnProperty'],_0x39f820=_0x3cd84b['toString'],_0x5d0fa4=_0x39f820['call'](Object),_0x277b6f={

},_0xea63e3=function(_0x4805c0,_0x1a1bfd){
return new _0xea63e3['fn']['init'](_0x4805c0,_0x1a1bfd);

},_0x363ff6=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x4df6f4=/^-ms-/,_0x15d8ad=/-([a-z])/g,_0x4bfc85=function(_0x4d2960,_0xcad0ec){
return _0xcad0ec['toUpperCase']();

};
_0xea63e3['fn']=_0xea63e3['prototype']={
'jquery':'3.2.1','constructor':_0xea63e3,'length':0x0,'toArray':function(){
return _0x4ada30['call'](this);

},'get':function(_0x2627da){
return null==_0x2627da?_0x4ada30['call'](this):0x0>_0x2627da?this[_0x2627da+this['length']]:this[_0x2627da];

},'pushStack':function(_0x55aa81){
return _0x55aa81=_0xea63e3['merge'](this['constructor'](),_0x55aa81),(_0x55aa81['prevObject']=this,_0x55aa81);

},'each':function(_0x312875){
return _0xea63e3['each'](this,_0x312875);

},'map':function(_0x2e26ea){
return this['pushStack'](_0xea63e3['map'](this,function(_0x4f4392,_0x5a15b9){
return _0x2e26ea['call'](_0x4f4392,_0x5a15b9,_0x4f4392);

}));

},'slice':function(){
return this['pushStack'](_0x4ada30['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x66fb2f){
var _0x322f25=this['length'];
return _0x66fb2f=+_0x66fb2f+(0x0>_0x66fb2f?_0x322f25:0x0),this['pushStack'](0x0<=_0x66fb2f&&_0x66fb2f<_0x322f25?[this[_0x66fb2f]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x59fb9e,'sort':_0x1b5ba9['sort'],'splice':_0x1b5ba9['splice']
},_0xea63e3['extend']=_0xea63e3['fn']['extend']=function(){
var _0x42e065,_0xc5d0e1,_0x22efcd,_0x55c9fc,_0x1ca0d2,_0x5ee213,_0x18602f=arguments[0x0]||{

},_0x4a279f=0x1,_0xeca95=arguments['length'],_0x1125a8=!0x1;
'boolean'==typeof _0x18602f&&(_0x1125a8=_0x18602f,_0x18602f=arguments[_0x4a279f]||{

},_0x4a279f++),'object'==typeof _0x18602f||_0xea63e3['isFunction'](_0x18602f)||(_0x18602f={

});
for(_0x4a279f===_0xeca95&&(_0x18602f=this,_0x4a279f--);
_0x4a279f<_0xeca95;
_0x4a279f++)if(null!=(_0x42e065=arguments[_0x4a279f])){
for(_0xc5d0e1 in _0x42e065)_0x22efcd=_0x18602f[_0xc5d0e1],_0x55c9fc=_0x42e065[_0xc5d0e1],_0x18602f!==_0x55c9fc&&(_0x1125a8&&_0x55c9fc&&(_0xea63e3['isPlainObject'](_0x55c9fc)||(_0x1ca0d2=Array['isArray'](_0x55c9fc)))?(_0x1ca0d2?(_0x1ca0d2=!0x1,_0x5ee213=_0x22efcd&&Array['isArray'](_0x22efcd)?_0x22efcd:[]):_0x5ee213=_0x22efcd&&_0xea63e3['isPlainObject'](_0x22efcd)?_0x22efcd:{

},_0x18602f[_0xc5d0e1]=_0xea63e3['extend'](_0x1125a8,_0x5ee213,_0x55c9fc)):void 0x0!==_0x55c9fc&&(_0x18602f[_0xc5d0e1]=_0x55c9fc));

}return _0x18602f;

},_0xea63e3['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x49c259){
throw Error(_0x49c259);

},'noop':function(){

},'isFunction':function(_0x389da2){
return'function'===_0xea63e3['type'](_0x389da2);

},'isWindow':function(_0x4f7f1f){
return null!=_0x4f7f1f&&_0x4f7f1f===_0x4f7f1f['window'];

},'isNumeric':function(_0x24e1d5){
var _0x3c2fb3=_0xea63e3['type'](_0x24e1d5);
return('number'===_0x3c2fb3||'string'===_0x3c2fb3)&&!isNaN(_0x24e1d5-parseFloat(_0x24e1d5));

},'isPlainObject':function(_0x10f5ca){
var _0x1525cf,_0x3b4d12;
return!(!_0x10f5ca||'[object\x20Object]'!==_0x14a6d2['call'](_0x10f5ca))&&(!(_0x1525cf=_0x1c7706(_0x10f5ca))||(_0x3b4d12=_0x3cd84b['call'](_0x1525cf,'constructor')&&_0x1525cf['constructor'],'function'==typeof _0x3b4d12&&_0x39f820['call'](_0x3b4d12)===_0x5d0fa4));

},'isEmptyObject':function(_0x5cfaf9){
for(var _0x839db6 in _0x5cfaf9)return!0x1;
return!0x0;

},'type':function(_0x2b2bd8){
return null==_0x2b2bd8?_0x2b2bd8+'':'object'==typeof _0x2b2bd8||'function'==typeof _0x2b2bd8?_0x51bb66[_0x14a6d2['call'](_0x2b2bd8)]||'object':typeof _0x2b2bd8;

},'globalEval':function(_0x372ece){
_0x3e9235(_0x372ece);

},'camelCase':function(_0x1b81fe){
return _0x1b81fe['replace'](_0x4df6f4,'ms-')['replace'](_0x15d8ad,_0x4bfc85);

},'each':function(_0x4b6e6c,_0x556bf9){
var _0xf914ef,_0x56eb9a=0x0;
if(_0x56017f(_0x4b6e6c)){
for(_0xf914ef=_0x4b6e6c['length'];
_0x56eb9a<_0xf914ef&&!0x1!==_0x556bf9['call'](_0x4b6e6c[_0x56eb9a],_0x56eb9a,_0x4b6e6c[_0x56eb9a]);
_0x56eb9a++);

}else{
for(_0x56eb9a in _0x4b6e6c)if(!0x1===_0x556bf9['call'](_0x4b6e6c[_0x56eb9a],_0x56eb9a,_0x4b6e6c[_0x56eb9a]))break;

}return _0x4b6e6c;

},'trim':function(_0x435026){
return null==_0x435026?'':(_0x435026+'')['replace'](_0x363ff6,'');

},'makeArray':function(_0x2f1289,_0x5cfad6){
var _0xe14936=_0x5cfad6||[];
return null!=_0x2f1289&&(_0x56017f(Object(_0x2f1289))?_0xea63e3['merge'](_0xe14936,'string'==typeof _0x2f1289?[_0x2f1289]:_0x2f1289):_0x59fb9e['call'](_0xe14936,_0x2f1289)),_0xe14936;

},'inArray':function(_0x13f483,_0x591dc0,_0x36a80e){
return null==_0x591dc0?-0x1:_0x46fccd['call'](_0x591dc0,_0x13f483,_0x36a80e);

},'merge':function(_0x4a369c,_0x3187a4){
for(var _0x59fb52=+_0x3187a4['length'],_0x56f2c8=0x0,_0x2e294e=_0x4a369c['length'];
_0x56f2c8<_0x59fb52;
_0x56f2c8++)_0x4a369c[_0x2e294e++]=_0x3187a4[_0x56f2c8];
return _0x4a369c['length']=_0x2e294e,_0x4a369c;

},'grep':function(_0x4e6467,_0x22f886,_0x1c2029){
for(var _0x940987=[],_0x395cb8=0x0,_0x15d696=_0x4e6467['length'],_0x467fa9=!_0x1c2029;
_0x395cb8<_0x15d696;
_0x395cb8++)_0x1c2029=!_0x22f886(_0x4e6467[_0x395cb8],_0x395cb8),_0x1c2029!==_0x467fa9&&_0x940987['push'](_0x4e6467[_0x395cb8]);
return _0x940987;

},'map':function(_0x2c8925,_0x469cd8,_0x106a5a){
var _0x26335c,_0x30d619,_0x6fa560=0x0,_0x1a850c=[];
if(_0x56017f(_0x2c8925)){
for(_0x26335c=_0x2c8925['length'];
_0x6fa560<_0x26335c;
_0x6fa560++)_0x30d619=_0x469cd8(_0x2c8925[_0x6fa560],_0x6fa560,_0x106a5a),null!=_0x30d619&&_0x1a850c['push'](_0x30d619);

}else{
for(_0x6fa560 in _0x2c8925)_0x30d619=_0x469cd8(_0x2c8925[_0x6fa560],_0x6fa560,_0x106a5a),null!=_0x30d619&&_0x1a850c['push'](_0x30d619);

}return _0x24df07['apply']([],_0x1a850c);

},'guid':0x1,'proxy':function(_0x32696b,_0xc70542){
var _0x27fcac,_0x25dfb3,_0x21e6ab;
if('string'==typeof _0xc70542&&(_0x27fcac=_0x32696b[_0xc70542],_0xc70542=_0x32696b,_0x32696b=_0x27fcac),_0xea63e3['isFunction'](_0x32696b))return _0x25dfb3=_0x4ada30['call'](arguments,0x2),_0x21e6ab=function(){
return _0x32696b['apply'](_0xc70542||this,_0x25dfb3['concat'](_0x4ada30['call'](arguments)));

},_0x21e6ab['guid']=_0x32696b['guid']=_0x32696b['guid']||_0xea63e3['guid']++,_0x21e6ab;

},'now':Date['now'],'support':_0x277b6f
}),'function'==typeof Symbol&&(_0xea63e3['fn'][Symbol['iterator']]=_0x1b5ba9[Symbol['iterator']]),_0xea63e3['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x30809c,_0x5ab23e){
_0x51bb66['[object\x20'+_0x5ab23e+']']=_0x5ab23e['toLowerCase']();

});
var _0x43d413,_0x4831e8=_0x1869b6,_0x2ebf23=function(_0x1ffdb4,_0x102446,_0x565a84,_0x505f68){
var _0xd1b0bc,_0x28748e,_0x4b616c,_0x2c2a0b,_0x2fb64c,_0x5ee1d0=_0x102446&&_0x102446['ownerDocument'],_0x3539c2=_0x102446?_0x102446['nodeType']:0x9;
if(_0x565a84=_0x565a84||[],'string'!=typeof _0x1ffdb4||!_0x1ffdb4||0x1!==_0x3539c2&&0x9!==_0x3539c2&&0xb!==_0x3539c2)return _0x565a84;
if(!_0x505f68&&((_0x102446?_0x102446['ownerDocument']||_0x102446:_0x231ea7)!==_0x4ce74a&&_0xff831c(_0x102446),_0x102446=_0x102446||_0x4ce74a,_0x17ef4d)){
if(0xb!==_0x3539c2&&(_0x2c2a0b=_0x189d75['exec'](_0x1ffdb4))){
if(_0xd1b0bc=_0x2c2a0b[0x1]){
if(0x9===_0x3539c2){
if(!(_0x28748e=_0x102446['getElementById'](_0xd1b0bc)))return _0x565a84;
if(_0x28748e['id']===_0xd1b0bc)return _0x565a84['push'](_0x28748e),_0x565a84;

}else{
if(_0x5ee1d0&&(_0x28748e=_0x5ee1d0['getElementById'](_0xd1b0bc))&&_0x3a12dd(_0x102446,_0x28748e)&&_0x28748e['id']===_0xd1b0bc)return _0x565a84['push'](_0x28748e),_0x565a84;

}
}else{
if(_0x2c2a0b[0x2])return _0x5e3e58['apply'](_0x565a84,_0x102446['getElementsByTagName'](_0x1ffdb4)),_0x565a84;
if((_0xd1b0bc=_0x2c2a0b[0x3])&&_0x380a96['getElementsByClassName']&&_0x102446['getElementsByClassName'])return _0x5e3e58['apply'](_0x565a84,_0x102446['getElementsByClassName'](_0xd1b0bc)),_0x565a84;

}
}if(_0x380a96['qsa']&&!_0x1c461b[_0x1ffdb4+'\x20']&&(!_0x2f193c||!_0x2f193c['test'](_0x1ffdb4))){
if(0x1!==_0x3539c2)_0x5ee1d0=_0x102446,_0x2fb64c=_0x1ffdb4;
else{
if('object'!==_0x102446['nodeName']['toLowerCase']()){
(_0x4b616c=_0x102446['getAttribute']('id'))?_0x4b616c=_0x4b616c['replace'](_0xda1d94,_0x2b1033):_0x102446['setAttribute']('id',_0x4b616c=_0x43cb4d),_0x28748e=_0x2fd339(_0x1ffdb4);
for(_0xd1b0bc=_0x28748e['length'];
_0xd1b0bc--;
)_0x28748e[_0xd1b0bc]='#'+_0x4b616c+'\x20'+_0x691dcd(_0x28748e[_0xd1b0bc]);
_0x2fb64c=_0x28748e['join'](','),_0x5ee1d0=_0x2b4534['test'](_0x1ffdb4)&&_0x3010fc(_0x102446['parentNode'])||_0x102446;

}
}if(_0x2fb64c)try{
return _0x5e3e58['apply'](_0x565a84,_0x5ee1d0['querySelectorAll'](_0x2fb64c)),_0x565a84;

}catch(_0x4bb5aa){

}finally{
_0x4b616c===_0x43cb4d&&_0x102446['removeAttribute']('id');

}
}
}return _0x1967b7(_0x1ffdb4['replace'](_0x156a92,'$1'),_0x102446,_0x565a84,_0x505f68);

},_0x4d6b27=function(){
function _0x43bd10(_0x2c2a7f,_0x2a024d){
return _0x34c112['push'](_0x2c2a7f+'\x20')>_0xd80792['cacheLength']&&delete _0x43bd10[_0x34c112['shift']()],_0x43bd10[_0x2c2a7f+'\x20']=_0x2a024d;

}var _0x34c112=[];
return _0x43bd10;

},_0x50de85=function(_0x2e8501){
return _0x2e8501[_0x43cb4d]=!0x0,_0x2e8501;

},_0x316ce7=function(_0x148f81){
var _0x2898aa=_0x4ce74a['createElement']('fieldset');
try{
return!!_0x148f81(_0x2898aa);

}catch(_0x3154d7){
return!0x1;

}finally{
_0x2898aa['parentNode']&&_0x2898aa['parentNode']['removeChild'](_0x2898aa);

}
},_0x5dbb49=function(_0x30f0d2,_0x46765e){
for(var _0x2a0ae7=_0x30f0d2['split']('|'),_0x3ecbbb=_0x2a0ae7['length'];
_0x3ecbbb--;
)_0xd80792['attrHandle'][_0x2a0ae7[_0x3ecbbb]]=_0x46765e;

},_0x38cadb=function(_0x4b0c17,_0x24c422){
var _0x2f851c=_0x24c422&&_0x4b0c17,_0x3e2cd3=_0x2f851c&&0x1===_0x4b0c17['nodeType']&&0x1===_0x24c422['nodeType']&&_0x4b0c17['sourceIndex']-_0x24c422['sourceIndex'];
if(_0x3e2cd3)return _0x3e2cd3;
if(_0x2f851c){
for(;
_0x2f851c=_0x2f851c['nextSibling'];
)if(_0x2f851c===_0x24c422)return-0x1;

}return _0x4b0c17?0x1:-0x1;

},_0x538a5a=function(_0x524ec0){
return function(_0x2a084c){
return'input'===_0x2a084c['nodeName']['toLowerCase']()&&_0x2a084c['type']===_0x524ec0;

};

},_0x3f2a86=function(_0x4d941c){
return function(_0x397b7b){
var _0x39ed19=_0x397b7b['nodeName']['toLowerCase']();
return('input'===_0x39ed19||'button'===_0x39ed19)&&_0x397b7b['type']===_0x4d941c;

};

},_0x479914=function(_0x110ca9){
return function(_0x5d1cd9){
return'form'in _0x5d1cd9?_0x5d1cd9['parentNode']&&!0x1===_0x5d1cd9['disabled']?'label'in _0x5d1cd9?'label'in _0x5d1cd9['parentNode']?_0x5d1cd9['parentNode']['disabled']===_0x110ca9:_0x5d1cd9['disabled']===_0x110ca9:_0x5d1cd9['isDisabled']===_0x110ca9||_0x5d1cd9['isDisabled']!==!_0x110ca9&&_0x2c4180(_0x5d1cd9)===_0x110ca9:_0x5d1cd9['disabled']===_0x110ca9:'label'in _0x5d1cd9&&_0x5d1cd9['disabled']===_0x110ca9;

};

},_0x34e18a=function(_0x63d633){
return _0x50de85(function(_0x4b9181){
return _0x4b9181=+_0x4b9181,_0x50de85(function(_0x56dd5c,_0x49586e){
for(var _0x3f0546,_0xe2e3b7=_0x63d633([],_0x56dd5c['length'],_0x4b9181),_0x1b7458=_0xe2e3b7['length'];
_0x1b7458--;
)_0x56dd5c[_0x3f0546=_0xe2e3b7[_0x1b7458]]&&(_0x56dd5c[_0x3f0546]=!(_0x49586e[_0x3f0546]=_0x56dd5c[_0x3f0546]));

});

});

},_0x3010fc=function(_0x454324){
return _0x454324&&'undefined'!=typeof _0x454324['getElementsByTagName']&&_0x454324;

},_0xf56240=function(){

},_0x691dcd=function(_0x41bc56){
for(var _0x1c23bd=0x0,_0x3a506b=_0x41bc56['length'],_0x49540a='';
_0x1c23bd<_0x3a506b;
_0x1c23bd++)_0x49540a+=_0x41bc56[_0x1c23bd]['value'];
return _0x49540a;

},_0x5c9e7d=function(_0x11e77a,_0x2997c8,_0x38acb2){
var _0xd987f9=_0x2997c8['dir'],_0x487c12=_0x2997c8['next'],_0x3276ba=_0x487c12||_0xd987f9,_0x331b73=_0x38acb2&&'parentNode'===_0x3276ba,_0xcc18d1=_0x3973b1++;
return _0x2997c8['first']?function(_0x486617,_0xe3c724,_0x5a2487){
for(;
_0x486617=_0x486617[_0xd987f9];
)if(0x1===_0x486617['nodeType']||_0x331b73)return _0x11e77a(_0x486617,_0xe3c724,_0x5a2487);
return!0x1;

}:function(_0x540205,_0x1edb53,_0x46befe){
var _0x94d1ad,_0x1e26ef,_0x423730,_0x1413e1=[_0x42c1bf,_0xcc18d1];
if(_0x46befe)for(;
_0x540205=_0x540205[_0xd987f9];
){
if((0x1===_0x540205['nodeType']||_0x331b73)&&_0x11e77a(_0x540205,_0x1edb53,_0x46befe))return!0x0;

}else{
for(;
_0x540205=_0x540205[_0xd987f9];
)if(0x1===_0x540205['nodeType']||_0x331b73){
if(_0x423730=_0x540205[_0x43cb4d]||(_0x540205[_0x43cb4d]={

}),_0x1e26ef=_0x423730[_0x540205['uniqueID']]||(_0x423730[_0x540205['uniqueID']]={

}),_0x487c12&&_0x487c12===_0x540205['nodeName']['toLowerCase']())_0x540205=_0x540205[_0xd987f9]||_0x540205;
else{
if((_0x94d1ad=_0x1e26ef[_0x3276ba])&&_0x94d1ad[0x0]===_0x42c1bf&&_0x94d1ad[0x1]===_0xcc18d1)return _0x1413e1[0x2]=_0x94d1ad[0x2];
if(_0x1e26ef[_0x3276ba]=_0x1413e1,_0x1413e1[0x2]=_0x11e77a(_0x540205,_0x1edb53,_0x46befe))return!0x0;

}
}
}return!0x1;

};

},_0x4d76d6=function(_0x9f43fa){
return 0x1<_0x9f43fa['length']?function(_0x2e7f15,_0x466d4a,_0x7abc42){
for(var _0x488828=_0x9f43fa['length'];
_0x488828--;
)if(!_0x9f43fa[_0x488828](_0x2e7f15,_0x466d4a,_0x7abc42))return!0x1;
return!0x0;

}:_0x9f43fa[0x0];

},_0x52c0b6=function(_0xe18b6e,_0x17132d,_0x2a752a,_0x8905d,_0x350f8b){
for(var _0x17c2e3,_0x567401=[],_0x2902c9=0x0,_0x52f066=_0xe18b6e['length'],_0x2c7eae=null!=_0x17132d;
_0x2902c9<_0x52f066;
_0x2902c9++)(_0x17c2e3=_0xe18b6e[_0x2902c9])&&(_0x2a752a&&!_0x2a752a(_0x17c2e3,_0x8905d,_0x350f8b)||(_0x567401['push'](_0x17c2e3),_0x2c7eae&&_0x17132d['push'](_0x2902c9)));
return _0x567401;

},_0x2f3420=function(_0x4e56ee,_0xd71181,_0x114d1d,_0x8681f2,_0x4b2862,_0x16eda2){
return _0x8681f2&&!_0x8681f2[_0x43cb4d]&&(_0x8681f2=_0x2f3420(_0x8681f2)),_0x4b2862&&!_0x4b2862[_0x43cb4d]&&(_0x4b2862=_0x2f3420(_0x4b2862,_0x16eda2)),_0x50de85(function(_0x58e781,_0x1fbc15,_0x58e3e1,_0x35a981){
var _0x206453,_0x2c6bcd,_0x1eb7ef=[],_0xe2ad29=[],_0x43161a=_0x1fbc15['length'],_0x314713;
if(!(_0x314713=_0x58e781)){
_0x314713=_0xd71181||'*';
for(var _0x389ffc=_0x58e3e1['nodeType']?[_0x58e3e1]:_0x58e3e1,_0x5e4806=[],_0x7e6a12=0x0,_0x496647=_0x389ffc['length'];
_0x7e6a12<_0x496647;
_0x7e6a12++)_0x2ebf23(_0x314713,_0x389ffc[_0x7e6a12],_0x5e4806);
_0x314713=_0x5e4806;

}_0x314713=!_0x4e56ee||!_0x58e781&&_0xd71181?_0x314713:_0x52c0b6(_0x314713,_0x1eb7ef,_0x4e56ee,_0x58e3e1,_0x35a981),_0x389ffc=_0x114d1d?_0x4b2862||(_0x58e781?_0x4e56ee:_0x43161a||_0x8681f2)?[]:_0x1fbc15:_0x314713;
if(_0x114d1d&&_0x114d1d(_0x314713,_0x389ffc,_0x58e3e1,_0x35a981),_0x8681f2){
_0x206453=_0x52c0b6(_0x389ffc,_0xe2ad29),_0x8681f2(_0x206453,[],_0x58e3e1,_0x35a981);
for(_0x58e3e1=_0x206453['length'];
_0x58e3e1--;
)(_0x2c6bcd=_0x206453[_0x58e3e1])&&(_0x389ffc[_0xe2ad29[_0x58e3e1]]=!(_0x314713[_0xe2ad29[_0x58e3e1]]=_0x2c6bcd));

}if(_0x58e781){
if(_0x4b2862||_0x4e56ee){
if(_0x4b2862){
_0x206453=[];
for(_0x58e3e1=_0x389ffc['length'];
_0x58e3e1--;
)(_0x2c6bcd=_0x389ffc[_0x58e3e1])&&_0x206453['push'](_0x314713[_0x58e3e1]=_0x2c6bcd);
_0x4b2862(null,_0x389ffc=[],_0x206453,_0x35a981);

}for(_0x58e3e1=_0x389ffc['length'];
_0x58e3e1--;
)(_0x2c6bcd=_0x389ffc[_0x58e3e1])&&-0x1<(_0x206453=_0x4b2862?_0x222606(_0x58e781,_0x2c6bcd):_0x1eb7ef[_0x58e3e1])&&(_0x58e781[_0x206453]=!(_0x1fbc15[_0x206453]=_0x2c6bcd));

}
}else _0x389ffc=_0x52c0b6(_0x389ffc===_0x1fbc15?_0x389ffc['splice'](_0x43161a,_0x389ffc['length']):_0x389ffc),_0x4b2862?_0x4b2862(null,_0x1fbc15,_0x389ffc,_0x35a981):_0x5e3e58['apply'](_0x1fbc15,_0x389ffc);

});

},_0x15a81c=function(_0x4cf264){
var _0x57ae46,_0x552fc9,_0x52915f,_0x6f9f6e=_0x4cf264['length'],_0x39f224=_0xd80792['relative'][_0x4cf264[0x0]['type']];
_0x552fc9=_0x39f224||_0xd80792['relative']['\x20'];
for(var _0x17cd5c=_0x39f224?0x1:0x0,_0x2285d8=_0x5c9e7d(function(_0x4c6fd5){
return _0x4c6fd5===_0x57ae46;

},_0x552fc9,!0x0),_0xcdfe35=_0x5c9e7d(function(_0x5d16f1){
return-0x1<_0x222606(_0x57ae46,_0x5d16f1);

},_0x552fc9,!0x0),_0x2c4b36=[function(_0x518562,_0x30bb0d,_0x6f752a){
return _0x518562=!_0x39f224&&(_0x6f752a||_0x30bb0d!==_0x19a949)||((_0x57ae46=_0x30bb0d)['nodeType']?_0x2285d8(_0x518562,_0x30bb0d,_0x6f752a):_0xcdfe35(_0x518562,_0x30bb0d,_0x6f752a)),(_0x57ae46=null,_0x518562);

}];
_0x17cd5c<_0x6f9f6e;
_0x17cd5c++)if(_0x552fc9=_0xd80792['relative'][_0x4cf264[_0x17cd5c]['type']])_0x2c4b36=[_0x5c9e7d(_0x4d76d6(_0x2c4b36),_0x552fc9)];
else{
if(_0x552fc9=_0xd80792['filter'][_0x4cf264[_0x17cd5c]['type']]['apply'](null,_0x4cf264[_0x17cd5c]['matches']),_0x552fc9[_0x43cb4d]){
for(_0x52915f=++_0x17cd5c;
_0x52915f<_0x6f9f6e&&!_0xd80792['relative'][_0x4cf264[_0x52915f]['type']];
_0x52915f++);
return _0x2f3420(0x1<_0x17cd5c&&_0x4d76d6(_0x2c4b36),0x1<_0x17cd5c&&_0x691dcd(_0x4cf264['slice'](0x0,_0x17cd5c-0x1)['concat']({
'value':'\x20'===_0x4cf264[_0x17cd5c-0x2]['type']?'*':''
}))['replace'](_0x156a92,'$1'),_0x552fc9,_0x17cd5c<_0x52915f&&_0x15a81c(_0x4cf264['slice'](_0x17cd5c,_0x52915f)),_0x52915f<_0x6f9f6e&&_0x15a81c(_0x4cf264=_0x4cf264['slice'](_0x52915f)),_0x52915f<_0x6f9f6e&&_0x691dcd(_0x4cf264));

}_0x2c4b36['push'](_0x552fc9);

}return _0x4d76d6(_0x2c4b36);

},_0x460f7b,_0x380a96,_0xd80792,_0x1eac6f,_0x3d731b,_0x2fd339,_0x4f7af6,_0x1967b7,_0x19a949,_0x5bfa07,_0x33dddb,_0xff831c,_0x4ce74a,_0x5a082b,_0x17ef4d,_0x2f193c,_0x36ae77,_0x13866a,_0x3a12dd,_0x43cb4d='sizzle'+0x1*new Date(),_0x231ea7=_0x4831e8['document'],_0x42c1bf=0x0,_0x3973b1=0x0,_0x5bf647=_0x4d6b27(),_0x373600=_0x4d6b27(),_0x1c461b=_0x4d6b27(),_0x56206a=function(_0x2d286a,_0x230272){
return _0x2d286a===_0x230272&&(_0x33dddb=!0x0),0x0;

},_0x350d48={

}['hasOwnProperty'],_0x1733cd=[],_0x2ad1b0=_0x1733cd['pop'],_0x57dc26=_0x1733cd['push'],_0x5e3e58=_0x1733cd['push'],_0x2497fb=_0x1733cd['slice'],_0x222606=function(_0x1e1b2a,_0xb99740){
for(var _0x1d3322=0x0,_0x49eb32=_0x1e1b2a['length'];
_0x1d3322<_0x49eb32;
_0x1d3322++)if(_0x1e1b2a[_0x1d3322]===_0xb99740)return _0x1d3322;
return-0x1;

},_0x348723=/[\x20\t\r\n\f]+/g,_0x156a92=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x2c1923=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x5c87ba=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x45265b=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x106ce1=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x54deda=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x1ad675={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x25d3fa=/^(?:input|select|textarea|button)$/i,_0x22d1e6=/^h\d$/i,_0x3c2ca1=/^[^{
]+\{
\s*\[native \w/,_0x189d75=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x2b4534=/[+~]/,_0x5e3743=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0xc9c55b=function(_0x3cef2d,_0x3ed311,_0x448d43){
return _0x3cef2d='0x'+_0x3ed311-0x10000,_0x3cef2d!==_0x3cef2d||_0x448d43?_0x3ed311:0x0>_0x3cef2d?String['fromCharCode'](_0x3cef2d+0x10000):String['fromCharCode'](_0x3cef2d>>0xa|0xd800,0x3ff&_0x3cef2d|0xdc00);

},_0xda1d94=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x2b1033=function(_0x234a2e,_0x3b58f6){
return _0x3b58f6?'\x00'===_0x234a2e?'�':_0x234a2e['slice'](0x0,-0x1)+'\x5c'+_0x234a2e['charCodeAt'](_0x234a2e['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x234a2e;

},_0x29f156=function(){
_0xff831c();

},_0x2c4180=_0x5c9e7d(function(_0x37da32){
return!0x0===_0x37da32['disabled']&&('form'in _0x37da32||'label'in _0x37da32);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x5e3e58['apply'](_0x1733cd=_0x2497fb['call'](_0x231ea7['childNodes']),_0x231ea7['childNodes']),_0x1733cd[_0x231ea7['childNodes']['length']]['nodeType'];

}catch(_0x3c0480){
_0x5e3e58={
'apply':_0x1733cd['length']?function(_0x1fe1b0,_0x27ad8c){
_0x57dc26['apply'](_0x1fe1b0,_0x2497fb['call'](_0x27ad8c));

}:function(_0x4e7634,_0x3012f0){
for(var _0x2ee404=_0x4e7634['length'],_0xf7389a=0x0;
_0x4e7634[_0x2ee404++]=_0x3012f0[_0xf7389a++];
);
_0x4e7634['length']=_0x2ee404-0x1;

}
};

}_0x380a96=_0x2ebf23['support']={

},_0x3d731b=_0x2ebf23['isXML']=function(_0x262e6b){
return _0x262e6b=_0x262e6b&&(_0x262e6b['ownerDocument']||_0x262e6b)['documentElement'],!!_0x262e6b&&'HTML'!==_0x262e6b['nodeName'];

},_0xff831c=_0x2ebf23['setDocument']=function(_0x37ec15){
var _0x4b9a3d,_0x5d32c2;
return _0x37ec15=_0x37ec15?_0x37ec15['ownerDocument']||_0x37ec15:_0x231ea7,_0x37ec15!==_0x4ce74a&&0x9===_0x37ec15['nodeType']&&_0x37ec15['documentElement']?(_0x4ce74a=_0x37ec15,_0x5a082b=_0x4ce74a['documentElement'],_0x17ef4d=!_0x3d731b(_0x4ce74a),_0x231ea7!==_0x4ce74a&&(_0x5d32c2=_0x4ce74a['defaultView'])&&_0x5d32c2['top']!==_0x5d32c2&&(_0x5d32c2['addEventListener']?_0x5d32c2['addEventListener']('unload',_0x29f156,!0x1):_0x5d32c2['attachEvent']&&_0x5d32c2['attachEvent']('onunload',_0x29f156)),_0x380a96['attributes']=_0x316ce7(function(_0x18a92a){
return _0x18a92a['className']='i',!_0x18a92a['getAttribute']('className');

}),_0x380a96['getElementsByTagName']=_0x316ce7(function(_0x375292){
return _0x375292['appendChild'](_0x4ce74a['createComment']('')),!_0x375292['getElementsByTagName']('*')['length'];

}),_0x380a96['getElementsByClassName']=_0x3c2ca1['test'](_0x4ce74a['getElementsByClassName']),_0x380a96['getById']=_0x316ce7(function(_0x571b82){
return _0x5a082b['appendChild'](_0x571b82)['id']=_0x43cb4d,!_0x4ce74a['getElementsByName']||!_0x4ce74a['getElementsByName'](_0x43cb4d)['length'];

}),_0x380a96['getById']?(_0xd80792['filter']['ID']=function(_0x3bce05){
var _0x37fd53=_0x3bce05['replace'](_0x5e3743,_0xc9c55b);
return function(_0x4d5444){
return _0x4d5444['getAttribute']('id')===_0x37fd53;

};

},_0xd80792['find']['ID']=function(_0x1a0986,_0xb9f74f){
if('undefined'!=typeof _0xb9f74f['getElementById']&&_0x17ef4d){
var _0x62b153=_0xb9f74f['getElementById'](_0x1a0986);
return _0x62b153?[_0x62b153]:[];

}
}):(_0xd80792['filter']['ID']=function(_0x2c6a88){
var _0x30ac2b=_0x2c6a88['replace'](_0x5e3743,_0xc9c55b);
return function(_0x2d8e68){
return(_0x2d8e68='undefined'!=typeof _0x2d8e68['getAttributeNode']&&_0x2d8e68['getAttributeNode']('id'))&&_0x2d8e68['value']===_0x30ac2b;

};

},_0xd80792['find']['ID']=function(_0x2d1f43,_0x168c8a){
if('undefined'!=typeof _0x168c8a['getElementById']&&_0x17ef4d){
var _0x4dacbf,_0x107058,_0x1e6607,_0x343607=_0x168c8a['getElementById'](_0x2d1f43);
if(_0x343607){
if(_0x4dacbf=_0x343607['getAttributeNode']('id'),_0x4dacbf&&_0x4dacbf['value']===_0x2d1f43)return[_0x343607];
_0x1e6607=_0x168c8a['getElementsByName'](_0x2d1f43);
for(_0x107058=0x0;
_0x343607=_0x1e6607[_0x107058++];
)if(_0x4dacbf=_0x343607['getAttributeNode']('id'),_0x4dacbf&&_0x4dacbf['value']===_0x2d1f43)return[_0x343607];

}return[];

}
}),_0xd80792['find']['TAG']=_0x380a96['getElementsByTagName']?function(_0x518075,_0x194278){
return'undefined'!=typeof _0x194278['getElementsByTagName']?_0x194278['getElementsByTagName'](_0x518075):_0x380a96['qsa']?_0x194278['querySelectorAll'](_0x518075):void 0x0;

}:function(_0x1ff3c2,_0x2329d9){
var _0x24187d,_0x1c0785=[],_0x28b8b2=0x0,_0x5ccc2e=_0x2329d9['getElementsByTagName'](_0x1ff3c2);
if('*'===_0x1ff3c2){
for(;
_0x24187d=_0x5ccc2e[_0x28b8b2++];
)0x1===_0x24187d['nodeType']&&_0x1c0785['push'](_0x24187d);
return _0x1c0785;

}return _0x5ccc2e;

},_0xd80792['find']['CLASS']=_0x380a96['getElementsByClassName']&&function(_0x54f7f9,_0x1b4eff){
if('undefined'!=typeof _0x1b4eff['getElementsByClassName']&&_0x17ef4d)return _0x1b4eff['getElementsByClassName'](_0x54f7f9);

},_0x36ae77=[],_0x2f193c=[],(_0x380a96['qsa']=_0x3c2ca1['test'](_0x4ce74a['querySelectorAll']))&&(_0x316ce7(function(_0x19ff06){
_0x5a082b['appendChild'](_0x19ff06)['innerHTML']='<a\x20id=\x27'+_0x43cb4d+'\x27></a><select\x20id=\x27'+_0x43cb4d+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x19ff06['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x2f193c['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x19ff06['querySelectorAll']('[selected]')['length']||_0x2f193c['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x19ff06['querySelectorAll']('[id~='+_0x43cb4d+'-]')['length']||_0x2f193c['push']('~='),_0x19ff06['querySelectorAll'](':checked')['length']||_0x2f193c['push'](':checked'),_0x19ff06['querySelectorAll']('a#'+_0x43cb4d+'+*')['length']||_0x2f193c['push']('.#.+[+~]');

}),_0x316ce7(function(_0x18de11){
_0x18de11['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x50f3a3=_0x4ce74a['createElement']('input');
_0x50f3a3['setAttribute']('type','hidden'),_0x18de11['appendChild'](_0x50f3a3)['setAttribute']('name','D'),_0x18de11['querySelectorAll']('[name=d]')['length']&&_0x2f193c['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x18de11['querySelectorAll'](':enabled')['length']&&_0x2f193c['push'](':enabled',':disabled'),_0x5a082b['appendChild'](_0x18de11)['disabled']=!0x0,0x2!==_0x18de11['querySelectorAll'](':disabled')['length']&&_0x2f193c['push'](':enabled',':disabled'),_0x18de11['querySelectorAll']('*,:x'),_0x2f193c['push'](',.*:');

})),(_0x380a96['matchesSelector']=_0x3c2ca1['test'](_0x13866a=_0x5a082b['matches']||_0x5a082b['webkitMatchesSelector']||_0x5a082b['mozMatchesSelector']||_0x5a082b['oMatchesSelector']||_0x5a082b['msMatchesSelector']))&&_0x316ce7(function(_0xc938dd){
_0x380a96['disconnectedMatch']=_0x13866a['call'](_0xc938dd,'*'),_0x13866a['call'](_0xc938dd,'[s!=\x27\x27]:x'),_0x36ae77['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x2f193c=_0x2f193c['length']&&RegExp(_0x2f193c['join']('|')),_0x36ae77=_0x36ae77['length']&&RegExp(_0x36ae77['join']('|')),_0x4b9a3d=_0x3c2ca1['test'](_0x5a082b['compareDocumentPosition']),_0x3a12dd=_0x4b9a3d||_0x3c2ca1['test'](_0x5a082b['contains'])?function(_0x44fabd,_0x585f2b){
var _0x4fa38f=0x9===_0x44fabd['nodeType']?_0x44fabd['documentElement']:_0x44fabd,_0x565d87=_0x585f2b&&_0x585f2b['parentNode'];
return _0x44fabd===_0x565d87||!(!_0x565d87||0x1!==_0x565d87['nodeType']||!(_0x4fa38f['contains']?_0x4fa38f['contains'](_0x565d87):_0x44fabd['compareDocumentPosition']&&0x10&_0x44fabd['compareDocumentPosition'](_0x565d87)));

}:function(_0x23e25a,_0x376587){
if(_0x376587){
for(;
_0x376587=_0x376587['parentNode'];
)if(_0x376587===_0x23e25a)return!0x0;

}return!0x1;

},_0x56206a=_0x4b9a3d?function(_0x5bb772,_0x4a1197){
if(_0x5bb772===_0x4a1197)return _0x33dddb=!0x0,0x0;
var _0x561015=!_0x5bb772['compareDocumentPosition']-!_0x4a1197['compareDocumentPosition'];
return _0x561015?_0x561015:(_0x561015=(_0x5bb772['ownerDocument']||_0x5bb772)===(_0x4a1197['ownerDocument']||_0x4a1197)?_0x5bb772['compareDocumentPosition'](_0x4a1197):0x1,0x1&_0x561015||!_0x380a96['sortDetached']&&_0x4a1197['compareDocumentPosition'](_0x5bb772)===_0x561015?_0x5bb772===_0x4ce74a||_0x5bb772['ownerDocument']===_0x231ea7&&_0x3a12dd(_0x231ea7,_0x5bb772)?-0x1:_0x4a1197===_0x4ce74a||_0x4a1197['ownerDocument']===_0x231ea7&&_0x3a12dd(_0x231ea7,_0x4a1197)?0x1:_0x5bfa07?_0x222606(_0x5bfa07,_0x5bb772)-_0x222606(_0x5bfa07,_0x4a1197):0x0:0x4&_0x561015?-0x1:0x1);

}:function(_0x5d51dd,_0x49c37c){
if(_0x5d51dd===_0x49c37c)return _0x33dddb=!0x0,0x0;
var _0x54f379,_0x5f4520=0x0;
_0x54f379=_0x5d51dd['parentNode'];
var _0x2b2fb0=_0x49c37c['parentNode'],_0x55759d=[_0x5d51dd],_0x565678=[_0x49c37c];
if(!_0x54f379||!_0x2b2fb0)return _0x5d51dd===_0x4ce74a?-0x1:_0x49c37c===_0x4ce74a?0x1:_0x54f379?-0x1:_0x2b2fb0?0x1:_0x5bfa07?_0x222606(_0x5bfa07,_0x5d51dd)-_0x222606(_0x5bfa07,_0x49c37c):0x0;
if(_0x54f379===_0x2b2fb0)return _0x38cadb(_0x5d51dd,_0x49c37c);
for(_0x54f379=_0x5d51dd;
_0x54f379=_0x54f379['parentNode'];
)_0x55759d['unshift'](_0x54f379);
for(_0x54f379=_0x49c37c;
_0x54f379=_0x54f379['parentNode'];
)_0x565678['unshift'](_0x54f379);
for(;
_0x55759d[_0x5f4520]===_0x565678[_0x5f4520];
)_0x5f4520++;
return _0x5f4520?_0x38cadb(_0x55759d[_0x5f4520],_0x565678[_0x5f4520]):_0x55759d[_0x5f4520]===_0x231ea7?-0x1:_0x565678[_0x5f4520]===_0x231ea7?0x1:0x0;

},_0x4ce74a):_0x4ce74a;

},_0x2ebf23['matches']=function(_0x4d2828,_0x56d56d){
return _0x2ebf23(_0x4d2828,null,null,_0x56d56d);

},_0x2ebf23['matchesSelector']=function(_0x3ca81f,_0x959768){
if((_0x3ca81f['ownerDocument']||_0x3ca81f)!==_0x4ce74a&&_0xff831c(_0x3ca81f),_0x959768=_0x959768['replace'](_0x45265b,'=\x27$1\x27]'),_0x380a96['matchesSelector']&&_0x17ef4d&&!_0x1c461b[_0x959768+'\x20']&&(!_0x36ae77||!_0x36ae77['test'](_0x959768))&&(!_0x2f193c||!_0x2f193c['test'](_0x959768)))try{
var _0x2e967e=_0x13866a['call'](_0x3ca81f,_0x959768);
if(_0x2e967e||_0x380a96['disconnectedMatch']||_0x3ca81f['document']&&0xb!==_0x3ca81f['document']['nodeType'])return _0x2e967e;

}catch(_0x466f37){

}return 0x0<_0x2ebf23(_0x959768,_0x4ce74a,null,[_0x3ca81f])['length'];

},_0x2ebf23['contains']=function(_0x7feb99,_0x147196){
return(_0x7feb99['ownerDocument']||_0x7feb99)!==_0x4ce74a&&_0xff831c(_0x7feb99),_0x3a12dd(_0x7feb99,_0x147196);

},_0x2ebf23['attr']=function(_0x1d575f,_0x49fdcc){
(_0x1d575f['ownerDocument']||_0x1d575f)!==_0x4ce74a&&_0xff831c(_0x1d575f);
var _0x4498b2=_0xd80792['attrHandle'][_0x49fdcc['toLowerCase']()],_0x4498b2=_0x4498b2&&_0x350d48['call'](_0xd80792['attrHandle'],_0x49fdcc['toLowerCase']())?_0x4498b2(_0x1d575f,_0x49fdcc,!_0x17ef4d):void 0x0;
return void 0x0!==_0x4498b2?_0x4498b2:_0x380a96['attributes']||!_0x17ef4d?_0x1d575f['getAttribute'](_0x49fdcc):(_0x4498b2=_0x1d575f['getAttributeNode'](_0x49fdcc))&&_0x4498b2['specified']?_0x4498b2['value']:null;

},_0x2ebf23['escape']=function(_0x30f7f8){
return(_0x30f7f8+'')['replace'](_0xda1d94,_0x2b1033);

},_0x2ebf23['error']=function(_0x3d48e8){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x3d48e8);

},_0x2ebf23['uniqueSort']=function(_0x37aa52){
var _0x2be0dc,_0x2dda13=[],_0x428617=0x0,_0xca1cb5=0x0;
if(_0x33dddb=!_0x380a96['detectDuplicates'],_0x5bfa07=!_0x380a96['sortStable']&&_0x37aa52['slice'](0x0),_0x37aa52['sort'](_0x56206a),_0x33dddb){
for(;
_0x2be0dc=_0x37aa52[_0xca1cb5++];
)_0x2be0dc===_0x37aa52[_0xca1cb5]&&(_0x428617=_0x2dda13['push'](_0xca1cb5));
for(;
_0x428617--;
)_0x37aa52['splice'](_0x2dda13[_0x428617],0x1);

}return _0x5bfa07=null,_0x37aa52;

},_0x1eac6f=_0x2ebf23['getText']=function(_0x39a094){
var _0x41aa6f,_0x571928='',_0x5d78ab=0x0;
if(_0x41aa6f=_0x39a094['nodeType']){
if(0x1===_0x41aa6f||0x9===_0x41aa6f||0xb===_0x41aa6f){
if('string'==typeof _0x39a094['textContent'])return _0x39a094['textContent'];
for(_0x39a094=_0x39a094['firstChild'];
_0x39a094;
_0x39a094=_0x39a094['nextSibling'])_0x571928+=_0x1eac6f(_0x39a094);

}else{
if(0x3===_0x41aa6f||0x4===_0x41aa6f)return _0x39a094['nodeValue'];

}
}else{
for(;
_0x41aa6f=_0x39a094[_0x5d78ab++];
)_0x571928+=_0x1eac6f(_0x41aa6f);

}return _0x571928;

},_0xd80792=_0x2ebf23['selectors']={
'cacheLength':0x32,'createPseudo':_0x50de85,'match':_0x1ad675,'attrHandle':{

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
'ATTR':function(_0x5828bf){
return _0x5828bf[0x1]=_0x5828bf[0x1]['replace'](_0x5e3743,_0xc9c55b),_0x5828bf[0x3]=(_0x5828bf[0x3]||_0x5828bf[0x4]||_0x5828bf[0x5]||'')['replace'](_0x5e3743,_0xc9c55b),'~='===_0x5828bf[0x2]&&(_0x5828bf[0x3]='\x20'+_0x5828bf[0x3]+'\x20'),_0x5828bf['slice'](0x0,0x4);

},'CHILD':function(_0x137bbe){
return _0x137bbe[0x1]=_0x137bbe[0x1]['toLowerCase'](),'nth'===_0x137bbe[0x1]['slice'](0x0,0x3)?(_0x137bbe[0x3]||_0x2ebf23['error'](_0x137bbe[0x0]),_0x137bbe[0x4]=+(_0x137bbe[0x4]?_0x137bbe[0x5]+(_0x137bbe[0x6]||0x1):0x2*('even'===_0x137bbe[0x3]||'odd'===_0x137bbe[0x3])),_0x137bbe[0x5]=+(_0x137bbe[0x7]+_0x137bbe[0x8]||'odd'===_0x137bbe[0x3])):_0x137bbe[0x3]&&_0x2ebf23['error'](_0x137bbe[0x0]),_0x137bbe;

},'PSEUDO':function(_0x3981a6){
var _0x4c958c,_0x179992=!_0x3981a6[0x6]&&_0x3981a6[0x2];
return _0x1ad675['CHILD']['test'](_0x3981a6[0x0])?null:(_0x3981a6[0x3]?_0x3981a6[0x2]=_0x3981a6[0x4]||_0x3981a6[0x5]||'':_0x179992&&_0x106ce1['test'](_0x179992)&&(_0x4c958c=_0x2fd339(_0x179992,!0x0))&&(_0x4c958c=_0x179992['indexOf'](')',_0x179992['length']-_0x4c958c)-_0x179992['length'])&&(_0x3981a6[0x0]=_0x3981a6[0x0]['slice'](0x0,_0x4c958c),_0x3981a6[0x2]=_0x179992['slice'](0x0,_0x4c958c)),_0x3981a6['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x4f8b15){
var _0x2bb9db=_0x4f8b15['replace'](_0x5e3743,_0xc9c55b)['toLowerCase']();
return'*'===_0x4f8b15?function(){
return!0x0;

}:function(_0x326183){
return _0x326183['nodeName']&&_0x326183['nodeName']['toLowerCase']()===_0x2bb9db;

};

},'CLASS':function(_0x59e849){
var _0x205901=_0x5bf647[_0x59e849+'\x20'];
return _0x205901||(_0x205901=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x59e849+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x5bf647(_0x59e849,function(_0x897325){
return _0x205901['test']('string'==typeof _0x897325['className']&&_0x897325['className']||'undefined'!=typeof _0x897325['getAttribute']&&_0x897325['getAttribute']('class')||'');

});

},'ATTR':function(_0xbaf392,_0x131383,_0xfad595){
return function(_0x2b5825){
return _0x2b5825=_0x2ebf23['attr'](_0x2b5825,_0xbaf392),null==_0x2b5825?'!='===_0x131383:!_0x131383||(_0x2b5825+='','='===_0x131383?_0x2b5825===_0xfad595:'!='===_0x131383?_0x2b5825!==_0xfad595:'^='===_0x131383?_0xfad595&&0x0===_0x2b5825['indexOf'](_0xfad595):'*='===_0x131383?_0xfad595&&-0x1<_0x2b5825['indexOf'](_0xfad595):'$='===_0x131383?_0xfad595&&_0x2b5825['slice'](-_0xfad595['length'])===_0xfad595:'~='===_0x131383?-0x1<('\x20'+_0x2b5825['replace'](_0x348723,'\x20')+'\x20')['indexOf'](_0xfad595):'|='===_0x131383&&(_0x2b5825===_0xfad595||_0x2b5825['slice'](0x0,_0xfad595['length']+0x1)===_0xfad595+'-'));

};

},'CHILD':function(_0x262ce3,_0x130842,_0x178c35,_0x1d54cc,_0x57dffc){
var _0x4adf74='nth'!==_0x262ce3['slice'](0x0,0x3),_0x4ef143='last'!==_0x262ce3['slice'](-0x4),_0x4643d2='of-type'===_0x130842;
return 0x1===_0x1d54cc&&0x0===_0x57dffc?function(_0x498e6f){
return!!_0x498e6f['parentNode'];

}:function(_0x413a97,_0x402172,_0x16b1cf){
var _0x5550f9,_0x2e41a6,_0x423d8b,_0x565444,_0x32416e,_0x2e02b3;
_0x402172=_0x4adf74!==_0x4ef143?'nextSibling':'previousSibling';
var _0x2a9f41=_0x413a97['parentNode'],_0xd9a7ad=_0x4643d2&&_0x413a97['nodeName']['toLowerCase']();
_0x16b1cf=!_0x16b1cf&&!_0x4643d2;
var _0x1fd8b1=!0x1;
if(_0x2a9f41){
if(_0x4adf74){
for(;
_0x402172;
){
for(_0x565444=_0x413a97;
_0x565444=_0x565444[_0x402172];
)if(_0x4643d2?_0x565444['nodeName']['toLowerCase']()===_0xd9a7ad:0x1===_0x565444['nodeType'])return!0x1;
_0x2e02b3=_0x402172='only'===_0x262ce3&&!_0x2e02b3&&'nextSibling';

}return!0x0;

}if(_0x2e02b3=[_0x4ef143?_0x2a9f41['firstChild']:_0x2a9f41['lastChild']],_0x4ef143&&_0x16b1cf){
_0x565444=_0x2a9f41,_0x423d8b=_0x565444[_0x43cb4d]||(_0x565444[_0x43cb4d]={

}),_0x2e41a6=_0x423d8b[_0x565444['uniqueID']]||(_0x423d8b[_0x565444['uniqueID']]={

}),_0x5550f9=_0x2e41a6[_0x262ce3]||[],_0x1fd8b1=(_0x32416e=_0x5550f9[0x0]===_0x42c1bf&&_0x5550f9[0x1])&&_0x5550f9[0x2];
for(_0x565444=_0x32416e&&_0x2a9f41['childNodes'][_0x32416e];
_0x565444=++_0x32416e&&_0x565444&&_0x565444[_0x402172]||(_0x1fd8b1=_0x32416e=0x0)||_0x2e02b3['pop']();
)if(0x1===_0x565444['nodeType']&&++_0x1fd8b1&&_0x565444===_0x413a97){
_0x2e41a6[_0x262ce3]=[_0x42c1bf,_0x32416e,_0x1fd8b1];
break;

}
}else{
if(_0x16b1cf&&(_0x565444=_0x413a97,_0x423d8b=_0x565444[_0x43cb4d]||(_0x565444[_0x43cb4d]={

}),_0x2e41a6=_0x423d8b[_0x565444['uniqueID']]||(_0x423d8b[_0x565444['uniqueID']]={

}),_0x5550f9=_0x2e41a6[_0x262ce3]||[],_0x32416e=_0x5550f9[0x0]===_0x42c1bf&&_0x5550f9[0x1],_0x1fd8b1=_0x32416e),!0x1===_0x1fd8b1){
for(;
(_0x565444=++_0x32416e&&_0x565444&&_0x565444[_0x402172]||(_0x1fd8b1=_0x32416e=0x0)||_0x2e02b3['pop']())&&(!(_0x4643d2?_0x565444['nodeName']['toLowerCase']()===_0xd9a7ad:0x1===_0x565444['nodeType'])||!++_0x1fd8b1||!(_0x16b1cf&&(_0x423d8b=_0x565444[_0x43cb4d]||(_0x565444[_0x43cb4d]={

}),_0x2e41a6=_0x423d8b[_0x565444['uniqueID']]||(_0x423d8b[_0x565444['uniqueID']]={

}),_0x2e41a6[_0x262ce3]=[_0x42c1bf,_0x1fd8b1]),_0x565444===_0x413a97));
);

}
}return _0x1fd8b1-=_0x57dffc,_0x1fd8b1===_0x1d54cc||0x0===_0x1fd8b1%_0x1d54cc&&0x0<=_0x1fd8b1/_0x1d54cc;

}
};

},'PSEUDO':function(_0x1465d7,_0x22625c){
var _0xbb69d5,_0x6ccc19=_0xd80792['pseudos'][_0x1465d7]||_0xd80792['setFilters'][_0x1465d7['toLowerCase']()]||_0x2ebf23['error']('unsupported\x20pseudo:\x20'+_0x1465d7);
return _0x6ccc19[_0x43cb4d]?_0x6ccc19(_0x22625c):0x1<_0x6ccc19['length']?(_0xbb69d5=[_0x1465d7,_0x1465d7,'',_0x22625c],_0xd80792['setFilters']['hasOwnProperty'](_0x1465d7['toLowerCase']())?_0x50de85(function(_0x29ab1a,_0x57c5cd){
for(var _0x4f7c37,_0x4d1845=_0x6ccc19(_0x29ab1a,_0x22625c),_0x491ca1=_0x4d1845['length'];
_0x491ca1--;
)_0x4f7c37=_0x222606(_0x29ab1a,_0x4d1845[_0x491ca1]),_0x29ab1a[_0x4f7c37]=!(_0x57c5cd[_0x4f7c37]=_0x4d1845[_0x491ca1]);

}):function(_0x3a16e9){
return _0x6ccc19(_0x3a16e9,0x0,_0xbb69d5);

}):_0x6ccc19;

}
},'pseudos':{
'not':_0x50de85(function(_0x3e53a9){
var _0x4a0eb4=[],_0x447595=[],_0x3c77a2=_0x4f7af6(_0x3e53a9['replace'](_0x156a92,'$1'));
return _0x3c77a2[_0x43cb4d]?_0x50de85(function(_0x33c63,_0x10dfd4,_0x5ab170,_0x4e5441){
var _0x1b1666;
_0x5ab170=_0x3c77a2(_0x33c63,null,_0x4e5441,[]);
for(_0x4e5441=_0x33c63['length'];
_0x4e5441--;
)(_0x1b1666=_0x5ab170[_0x4e5441])&&(_0x33c63[_0x4e5441]=!(_0x10dfd4[_0x4e5441]=_0x1b1666));

}):function(_0x3994e8,_0x39c202,_0x9a7a55){
return _0x4a0eb4[0x0]=_0x3994e8,_0x3c77a2(_0x4a0eb4,null,_0x9a7a55,_0x447595),_0x4a0eb4[0x0]=null,!_0x447595['pop']();

};

}),'has':_0x50de85(function(_0x5e0f01){
return function(_0x222b6d){
return 0x0<_0x2ebf23(_0x5e0f01,_0x222b6d)['length'];

};

}),'contains':_0x50de85(function(_0x55dfe2){
return _0x55dfe2=_0x55dfe2['replace'](_0x5e3743,_0xc9c55b),function(_0x4f2c10){
return-0x1<(_0x4f2c10['textContent']||_0x4f2c10['innerText']||_0x1eac6f(_0x4f2c10))['indexOf'](_0x55dfe2);

};

}),'lang':_0x50de85(function(_0xcfb9a8){
return _0x54deda['test'](_0xcfb9a8||'')||_0x2ebf23['error']('unsupported\x20lang:\x20'+_0xcfb9a8),_0xcfb9a8=_0xcfb9a8['replace'](_0x5e3743,_0xc9c55b)['toLowerCase'](),function(_0xafa649){
var _0x430482;
do if(_0x430482=_0x17ef4d?_0xafa649['lang']:_0xafa649['getAttribute']('xml:lang')||_0xafa649['getAttribute']('lang'))return _0x430482=_0x430482['toLowerCase'](),_0x430482===_0xcfb9a8||0x0===_0x430482['indexOf'](_0xcfb9a8+'-');
while((_0xafa649=_0xafa649['parentNode'])&&0x1===_0xafa649['nodeType']);
return!0x1;

};

}),'target':function(_0xfa053c){
var _0x84e64c=_0x4831e8['location']&&_0x4831e8['location']['hash'];
return _0x84e64c&&_0x84e64c['slice'](0x1)===_0xfa053c['id'];

},'root':function(_0x456702){
return _0x456702===_0x5a082b;

},'focus':function(_0x5d9a7e){
return _0x5d9a7e===_0x4ce74a['activeElement']&&(!_0x4ce74a['hasFocus']||_0x4ce74a['hasFocus']())&&!(!_0x5d9a7e['type']&&!_0x5d9a7e['href']&&!~_0x5d9a7e['tabIndex']);

},'enabled':_0x479914(!0x1),'disabled':_0x479914(!0x0),'checked':function(_0x1d54c1){
var _0x5e55b4=_0x1d54c1['nodeName']['toLowerCase']();
return'input'===_0x5e55b4&&!!_0x1d54c1['checked']||'option'===_0x5e55b4&&!!_0x1d54c1['selected'];

},'selected':function(_0x32b78b){
return _0x32b78b['parentNode']&&_0x32b78b['parentNode']['selectedIndex'],!0x0===_0x32b78b['selected'];

},'empty':function(_0x56f472){
for(_0x56f472=_0x56f472['firstChild'];
_0x56f472;
_0x56f472=_0x56f472['nextSibling'])if(0x6>_0x56f472['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x24bc89){
return!_0xd80792['pseudos']['empty'](_0x24bc89);

},'header':function(_0x3dc9f7){
return _0x22d1e6['test'](_0x3dc9f7['nodeName']);

},'input':function(_0x365713){
return _0x25d3fa['test'](_0x365713['nodeName']);

},'button':function(_0x10f647){
var _0x4d6cea=_0x10f647['nodeName']['toLowerCase']();
return'input'===_0x4d6cea&&'button'===_0x10f647['type']||'button'===_0x4d6cea;

},'text':function(_0x1312a6){
var _0x3ccec3;
return'input'===_0x1312a6['nodeName']['toLowerCase']()&&'text'===_0x1312a6['type']&&(null==(_0x3ccec3=_0x1312a6['getAttribute']('type'))||'text'===_0x3ccec3['toLowerCase']());

},'first':_0x34e18a(function(){
return[0x0];

}),'last':_0x34e18a(function(_0x391ded,_0x2090ca){
return[_0x2090ca-0x1];

}),'eq':_0x34e18a(function(_0x35ed28,_0x4b6b0a,_0x578049){
return[0x0>_0x578049?_0x578049+_0x4b6b0a:_0x578049];

}),'even':_0x34e18a(function(_0x1154ba,_0x48f14e){
for(var _0x285563=0x0;
_0x285563<_0x48f14e;
_0x285563+=0x2)_0x1154ba['push'](_0x285563);
return _0x1154ba;

}),'odd':_0x34e18a(function(_0xc0388b,_0x59d254){
for(var _0x55453b=0x1;
_0x55453b<_0x59d254;
_0x55453b+=0x2)_0xc0388b['push'](_0x55453b);
return _0xc0388b;

}),'lt':_0x34e18a(function(_0x4c6f41,_0x22112d,_0x4243ae){
for(_0x22112d=0x0>_0x4243ae?_0x4243ae+_0x22112d:_0x4243ae;
0x0<=--_0x22112d;
)_0x4c6f41['push'](_0x22112d);
return _0x4c6f41;

}),'gt':_0x34e18a(function(_0x4982f9,_0x2e7e08,_0x1583e9){
for(_0x1583e9=0x0>_0x1583e9?_0x1583e9+_0x2e7e08:_0x1583e9;
++_0x1583e9<_0x2e7e08;
)_0x4982f9['push'](_0x1583e9);
return _0x4982f9;

})
}
},_0xd80792['pseudos']['nth']=_0xd80792['pseudos']['eq'];
for(_0x460f7b in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0xd80792['pseudos'][_0x460f7b]=_0x538a5a(_0x460f7b);
for(_0x460f7b in{
'submit':!0x0,'reset':!0x0
})_0xd80792['pseudos'][_0x460f7b]=_0x3f2a86(_0x460f7b);
_0xf56240['prototype']=_0xd80792['filters']=_0xd80792['pseudos'],_0xd80792['setFilters']=new _0xf56240(),_0x2fd339=_0x2ebf23['tokenize']=function(_0x50ccda,_0x580706){
var _0xe95012,_0x4f12da,_0x58f255,_0x732370,_0x3c2bc4,_0x31a814,_0x2cb8bf;
if(_0x3c2bc4=_0x373600[_0x50ccda+'\x20'])return _0x580706?0x0:_0x3c2bc4['slice'](0x0);
_0x3c2bc4=_0x50ccda,_0x31a814=[];
for(_0x2cb8bf=_0xd80792['preFilter'];
_0x3c2bc4;
){
_0xe95012&&!(_0x4f12da=_0x2c1923['exec'](_0x3c2bc4))||(_0x4f12da&&(_0x3c2bc4=_0x3c2bc4['slice'](_0x4f12da[0x0]['length'])||_0x3c2bc4),_0x31a814['push'](_0x58f255=[])),_0xe95012=!0x1,(_0x4f12da=_0x5c87ba['exec'](_0x3c2bc4))&&(_0xe95012=_0x4f12da['shift'](),_0x58f255['push']({
'value':_0xe95012,'type':_0x4f12da[0x0]['replace'](_0x156a92,'\x20')
}),_0x3c2bc4=_0x3c2bc4['slice'](_0xe95012['length']));
for(_0x732370 in _0xd80792['filter'])!(_0x4f12da=_0x1ad675[_0x732370]['exec'](_0x3c2bc4))||_0x2cb8bf[_0x732370]&&!(_0x4f12da=_0x2cb8bf[_0x732370](_0x4f12da))||(_0xe95012=_0x4f12da['shift'](),_0x58f255['push']({
'value':_0xe95012,'type':_0x732370,'matches':_0x4f12da
}),_0x3c2bc4=_0x3c2bc4['slice'](_0xe95012['length']));
if(!_0xe95012)break;

}return _0x580706?_0x3c2bc4['length']:_0x3c2bc4?_0x2ebf23['error'](_0x50ccda):_0x373600(_0x50ccda,_0x31a814)['slice'](0x0);

},_0x43d413=(_0x4f7af6=_0x2ebf23['compile']=function(_0xaa2f57,_0x289452){
var _0x555e99,_0x4dc3fe=[],_0x3dea25=[],_0x126455=_0x1c461b[_0xaa2f57+'\x20'];
if(!_0x126455){
_0x289452||(_0x289452=_0x2fd339(_0xaa2f57));
for(_0x555e99=_0x289452['length'];
_0x555e99--;
)_0x126455=_0x15a81c(_0x289452[_0x555e99]),_0x126455[_0x43cb4d]?_0x4dc3fe['push'](_0x126455):_0x3dea25['push'](_0x126455);
_0x555e99=_0x1c461b;
var _0x2de835=0x0<_0x4dc3fe['length'],_0x2132b5=0x0<_0x3dea25['length'],_0x126455=function(_0x268653,_0x126153,_0x22d4b3,_0xa5b406,_0x4b0319){
var _0x54790f,_0x1ed671,_0x4ba948,_0x223ae4=0x0,_0x2c94c3='0',_0x4e1b88=_0x268653&&[],_0x52c936=[],_0x5ec46a=_0x19a949,_0x10b8ae=_0x268653||_0x2132b5&&_0xd80792['find']['TAG']('*',_0x4b0319),_0x5a2220=_0x42c1bf+=null==_0x5ec46a?0x1:Math['random']()||0.1,_0x44922b=_0x10b8ae['length'];
for(_0x4b0319&&(_0x19a949=_0x126153===_0x4ce74a||_0x126153||_0x4b0319);
_0x2c94c3!==_0x44922b&&null!=(_0x54790f=_0x10b8ae[_0x2c94c3]);
_0x2c94c3++){
if(_0x2132b5&&_0x54790f){
_0x1ed671=0x0;
for(_0x126153||_0x54790f['ownerDocument']===_0x4ce74a||(_0xff831c(_0x54790f),_0x22d4b3=!_0x17ef4d);
_0x4ba948=_0x3dea25[_0x1ed671++];
)if(_0x4ba948(_0x54790f,_0x126153||_0x4ce74a,_0x22d4b3)){
_0xa5b406['push'](_0x54790f);
break;

}_0x4b0319&&(_0x42c1bf=_0x5a2220);

}_0x2de835&&((_0x54790f=!_0x4ba948&&_0x54790f)&&_0x223ae4--,_0x268653&&_0x4e1b88['push'](_0x54790f));

}if(_0x223ae4+=_0x2c94c3,_0x2de835&&_0x2c94c3!==_0x223ae4){
for(_0x1ed671=0x0;
_0x4ba948=_0x4dc3fe[_0x1ed671++];
)_0x4ba948(_0x4e1b88,_0x52c936,_0x126153,_0x22d4b3);
if(_0x268653){
if(0x0<_0x223ae4){
for(;
_0x2c94c3--;
)_0x4e1b88[_0x2c94c3]||_0x52c936[_0x2c94c3]||(_0x52c936[_0x2c94c3]=_0x2ad1b0['call'](_0xa5b406));

}_0x52c936=_0x52c0b6(_0x52c936);

}_0x5e3e58['apply'](_0xa5b406,_0x52c936),_0x4b0319&&!_0x268653&&0x0<_0x52c936['length']&&0x1<_0x223ae4+_0x4dc3fe['length']&&_0x2ebf23['uniqueSort'](_0xa5b406);

}return _0x4b0319&&(_0x42c1bf=_0x5a2220,_0x19a949=_0x5ec46a),_0x4e1b88;

},_0x126455=_0x2de835?_0x50de85(_0x126455):_0x126455,_0x126455=_0x555e99(_0xaa2f57,_0x126455);
_0x126455['selector']=_0xaa2f57;

}return _0x126455;

},_0x1967b7=_0x2ebf23['select']=function(_0x1b519c,_0x379a57,_0x461f4a,_0x257f3d){
var _0x1ca7e8,_0x2a29d3,_0x362683,_0x34647d,_0x25e993,_0x4dfd42='function'==typeof _0x1b519c&&_0x1b519c,_0x310349=!_0x257f3d&&_0x2fd339(_0x1b519c=_0x4dfd42['selector']||_0x1b519c);
if(_0x461f4a=_0x461f4a||[],0x1===_0x310349['length']){
if(_0x2a29d3=_0x310349[0x0]=_0x310349[0x0]['slice'](0x0),0x2<_0x2a29d3['length']&&'ID'===(_0x362683=_0x2a29d3[0x0])['type']&&0x9===_0x379a57['nodeType']&&_0x17ef4d&&_0xd80792['relative'][_0x2a29d3[0x1]['type']]){
if(_0x379a57=(_0xd80792['find']['ID'](_0x362683['matches'][0x0]['replace'](_0x5e3743,_0xc9c55b),_0x379a57)||[])[0x0],!_0x379a57)return _0x461f4a;
_0x4dfd42&&(_0x379a57=_0x379a57['parentNode']),_0x1b519c=_0x1b519c['slice'](_0x2a29d3['shift']()['value']['length']);

}for(_0x1ca7e8=_0x1ad675['needsContext']['test'](_0x1b519c)?0x0:_0x2a29d3['length'];
_0x1ca7e8--&&!(_0x362683=_0x2a29d3[_0x1ca7e8],_0xd80792['relative'][_0x34647d=_0x362683['type']]);
)if((_0x25e993=_0xd80792['find'][_0x34647d])&&(_0x257f3d=_0x25e993(_0x362683['matches'][0x0]['replace'](_0x5e3743,_0xc9c55b),_0x2b4534['test'](_0x2a29d3[0x0]['type'])&&_0x3010fc(_0x379a57['parentNode'])||_0x379a57))){
if(_0x2a29d3['splice'](_0x1ca7e8,0x1),_0x1b519c=_0x257f3d['length']&&_0x691dcd(_0x2a29d3),!_0x1b519c)return _0x5e3e58['apply'](_0x461f4a,_0x257f3d),_0x461f4a;
break;

}
}return(_0x4dfd42||_0x4f7af6(_0x1b519c,_0x310349))(_0x257f3d,_0x379a57,!_0x17ef4d,_0x461f4a,!_0x379a57||_0x2b4534['test'](_0x1b519c)&&_0x3010fc(_0x379a57['parentNode'])||_0x379a57),_0x461f4a;

},_0x380a96['sortStable']=_0x43cb4d['split']('')['sort'](_0x56206a)['join']('')===_0x43cb4d,_0x380a96['detectDuplicates']=!!_0x33dddb,_0xff831c(),_0x380a96['sortDetached']=_0x316ce7(function(_0x249248){
return 0x1&_0x249248['compareDocumentPosition'](_0x4ce74a['createElement']('fieldset'));

}),_0x316ce7(function(_0xa21143){
return _0xa21143['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0xa21143['firstChild']['getAttribute']('href');

})||_0x5dbb49('type|href|height|width',function(_0x13603d,_0x63652c,_0x116ed1){
if(!_0x116ed1)return _0x13603d['getAttribute'](_0x63652c,'type'===_0x63652c['toLowerCase']()?0x1:0x2);

}),_0x380a96['attributes']&&_0x316ce7(function(_0x554753){
return _0x554753['innerHTML']='<input/>',_0x554753['firstChild']['setAttribute']('value',''),''===_0x554753['firstChild']['getAttribute']('value');

})||_0x5dbb49('value',function(_0xc79cab,_0x1ef571,_0x276440){
if(!_0x276440&&'input'===_0xc79cab['nodeName']['toLowerCase']())return _0xc79cab['defaultValue'];

}),_0x316ce7(function(_0x42a048){
return null==_0x42a048['getAttribute']('disabled');

})||_0x5dbb49('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x3ee8d0,_0xb6c49b,_0x2d81db){
var _0x14fce0;
if(!_0x2d81db)return!0x0===_0x3ee8d0[_0xb6c49b]?_0xb6c49b['toLowerCase']():(_0x14fce0=_0x3ee8d0['getAttributeNode'](_0xb6c49b))&&_0x14fce0['specified']?_0x14fce0['value']:null;

}),_0x2ebf23),_0xea63e3['find']=_0x43d413,_0xea63e3['expr']=_0x43d413['selectors'],_0xea63e3['expr'][':']=_0xea63e3['expr']['pseudos'],_0xea63e3['uniqueSort']=_0xea63e3['unique']=_0x43d413['uniqueSort'],_0xea63e3['text']=_0x43d413['getText'],_0xea63e3['isXMLDoc']=_0x43d413['isXML'],_0xea63e3['contains']=_0x43d413['contains'],_0xea63e3['escapeSelector']=_0x43d413['escape'];
var _0x23d21c=function(_0x26a9b2,_0x47ff11,_0x47cd21){
for(var _0x49a541=[],_0x31a577=void 0x0!==_0x47cd21;
(_0x26a9b2=_0x26a9b2[_0x47ff11])&&0x9!==_0x26a9b2['nodeType'];
)if(0x1===_0x26a9b2['nodeType']){
if(_0x31a577&&_0xea63e3(_0x26a9b2)['is'](_0x47cd21))break;
_0x49a541['push'](_0x26a9b2);

}return _0x49a541;

},_0x351e9b=function(_0x54bede,_0x5973c6){
for(var _0x4e32e5=[];
_0x54bede;
_0x54bede=_0x54bede['nextSibling'])0x1===_0x54bede['nodeType']&&_0x54bede!==_0x5973c6&&_0x4e32e5['push'](_0x54bede);
return _0x4e32e5;

},_0x2b871a=_0xea63e3['expr']['match']['needsContext'],_0x42ae4c=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0xc481ff=/^.[^:#\[\.,]*$/;
_0xea63e3['filter']=function(_0x41bebc,_0x9a8911,_0x24d9f9){
var _0x361c36=_0x9a8911[0x0];
return _0x24d9f9&&(_0x41bebc=':not('+_0x41bebc+')'),0x1===_0x9a8911['length']&&0x1===_0x361c36['nodeType']?_0xea63e3['find']['matchesSelector'](_0x361c36,_0x41bebc)?[_0x361c36]:[]:_0xea63e3['find']['matches'](_0x41bebc,_0xea63e3['grep'](_0x9a8911,function(_0x11d0ce){
return 0x1===_0x11d0ce['nodeType'];

}));

},_0xea63e3['fn']['extend']({
'find':function(_0x3d2b18){
var _0x597284,_0x5b2444,_0x312a38=this['length'],_0x5d3533=this;
if('string'!=typeof _0x3d2b18)return this['pushStack'](_0xea63e3(_0x3d2b18)['filter'](function(){
for(_0x597284=0x0;
_0x597284<_0x312a38;
_0x597284++)if(_0xea63e3['contains'](_0x5d3533[_0x597284],this))return!0x0;

}));
_0x5b2444=this['pushStack']([]);
for(_0x597284=0x0;
_0x597284<_0x312a38;
_0x597284++)_0xea63e3['find'](_0x3d2b18,_0x5d3533[_0x597284],_0x5b2444);
return 0x1<_0x312a38?_0xea63e3['uniqueSort'](_0x5b2444):_0x5b2444;

},'filter':function(_0x259835){
return this['pushStack'](_0x319a28(this,_0x259835||[],!0x1));

},'not':function(_0x219050){
return this['pushStack'](_0x319a28(this,_0x219050||[],!0x0));

},'is':function(_0x14a1b5){
return!!_0x319a28(this,'string'==typeof _0x14a1b5&&_0x2b871a['test'](_0x14a1b5)?_0xea63e3(_0x14a1b5):_0x14a1b5||[],!0x1)['length'];

}
});
var _0x474e30,_0x1cbf0d=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0xea63e3['fn']['init']=function(_0x4845cb,_0x22a9fe,_0x23569f){
var _0x39b43b,_0x447727;
if(!_0x4845cb)return this;
if(_0x23569f=_0x23569f||_0x474e30,'string'==typeof _0x4845cb){
if(_0x39b43b='<'===_0x4845cb[0x0]&&'>'===_0x4845cb[_0x4845cb['length']-0x1]&&0x3<=_0x4845cb['length']?[null,_0x4845cb,null]:_0x1cbf0d['exec'](_0x4845cb),!_0x39b43b||!_0x39b43b[0x1]&&_0x22a9fe)return!_0x22a9fe||_0x22a9fe['jquery']?(_0x22a9fe||_0x23569f)['find'](_0x4845cb):this['constructor'](_0x22a9fe)['find'](_0x4845cb);
if(_0x39b43b[0x1]){
if(_0x22a9fe=_0x22a9fe instanceof _0xea63e3?_0x22a9fe[0x0]:_0x22a9fe,_0xea63e3['merge'](this,_0xea63e3['parseHTML'](_0x39b43b[0x1],_0x22a9fe&&_0x22a9fe['nodeType']?_0x22a9fe['ownerDocument']||_0x22a9fe:_0x241676,!0x0)),_0x42ae4c['test'](_0x39b43b[0x1])&&_0xea63e3['isPlainObject'](_0x22a9fe)){
for(_0x39b43b in _0x22a9fe)_0xea63e3['isFunction'](this[_0x39b43b])?this[_0x39b43b](_0x22a9fe[_0x39b43b]):this['attr'](_0x39b43b,_0x22a9fe[_0x39b43b]);

}return this;

}return _0x447727=_0x241676['getElementById'](_0x39b43b[0x2]),_0x447727&&(this[0x0]=_0x447727,this['length']=0x1),this;

}return _0x4845cb['nodeType']?(this[0x0]=_0x4845cb,this['length']=0x1,this):_0xea63e3['isFunction'](_0x4845cb)?void 0x0!==_0x23569f['ready']?_0x23569f['ready'](_0x4845cb):_0x4845cb(_0xea63e3):_0xea63e3['makeArray'](_0x4845cb,this);

})['prototype']=_0xea63e3['fn'],_0x474e30=_0xea63e3(_0x241676);
var _0x2709fa=/^(?:parents|prev(?:Until|All))/,_0x19c2f5={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0xea63e3['fn']['extend']({
'has':function(_0x4f309c){
var _0x32fd32=_0xea63e3(_0x4f309c,this),_0x29a194=_0x32fd32['length'];
return this['filter'](function(){
for(var _0x2e377b=0x0;
_0x2e377b<_0x29a194;
_0x2e377b++)if(_0xea63e3['contains'](this,_0x32fd32[_0x2e377b]))return!0x0;

});

},'closest':function(_0x59ac7f,_0x363c57){
var _0x19159f,_0x472b24=0x0,_0x5c38d5=this['length'],_0x436aef=[],_0x5bdb98='string'!=typeof _0x59ac7f&&_0xea63e3(_0x59ac7f);
if(!_0x2b871a['test'](_0x59ac7f)){
for(;
_0x472b24<_0x5c38d5;
_0x472b24++)for(_0x19159f=this[_0x472b24];
_0x19159f&&_0x19159f!==_0x363c57;
_0x19159f=_0x19159f['parentNode'])if(0xb>_0x19159f['nodeType']&&(_0x5bdb98?-0x1<_0x5bdb98['index'](_0x19159f):0x1===_0x19159f['nodeType']&&_0xea63e3['find']['matchesSelector'](_0x19159f,_0x59ac7f))){
_0x436aef['push'](_0x19159f);
break;

}
}return this['pushStack'](0x1<_0x436aef['length']?_0xea63e3['uniqueSort'](_0x436aef):_0x436aef);

},'index':function(_0xacfea0){
return _0xacfea0?'string'==typeof _0xacfea0?_0x46fccd['call'](_0xea63e3(_0xacfea0),this[0x0]):_0x46fccd['call'](this,_0xacfea0['jquery']?_0xacfea0[0x0]:_0xacfea0):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x5dd9dd,_0x4b9cfb){
return this['pushStack'](_0xea63e3['uniqueSort'](_0xea63e3['merge'](this['get'](),_0xea63e3(_0x5dd9dd,_0x4b9cfb))));

},'addBack':function(_0x35abaa){
return this['add'](null==_0x35abaa?this['prevObject']:this['prevObject']['filter'](_0x35abaa));

}
}),_0xea63e3['each']({
'parent':function(_0x35243f){
return(_0x35243f=_0x35243f['parentNode'])&&0xb!==_0x35243f['nodeType']?_0x35243f:null;

},'parents':function(_0x243749){
return _0x23d21c(_0x243749,'parentNode');

},'parentsUntil':function(_0x87ab2e,_0x3570d6,_0x474a45){
return _0x23d21c(_0x87ab2e,'parentNode',_0x474a45);

},'next':function(_0x471937){
return _0x2350c6(_0x471937,'nextSibling');

},'prev':function(_0x6925cf){
return _0x2350c6(_0x6925cf,'previousSibling');

},'nextAll':function(_0x344b41){
return _0x23d21c(_0x344b41,'nextSibling');

},'prevAll':function(_0x1ec030){
return _0x23d21c(_0x1ec030,'previousSibling');

},'nextUntil':function(_0x4ce5f4,_0x1fb5e9,_0x4c1d89){
return _0x23d21c(_0x4ce5f4,'nextSibling',_0x4c1d89);

},'prevUntil':function(_0x1bd57c,_0x4ba287,_0x5e634e){
return _0x23d21c(_0x1bd57c,'previousSibling',_0x5e634e);

},'siblings':function(_0x38213e){
return _0x351e9b((_0x38213e['parentNode']||{

})['firstChild'],_0x38213e);

},'children':function(_0x579b25){
return _0x351e9b(_0x579b25['firstChild']);

},'contents':function(_0x8eecdb){
return _0x19eb27(_0x8eecdb,'iframe')?_0x8eecdb['contentDocument']:(_0x19eb27(_0x8eecdb,'template')&&(_0x8eecdb=_0x8eecdb['content']||_0x8eecdb),_0xea63e3['merge']([],_0x8eecdb['childNodes']));

}
},function(_0xe3b816,_0x3e6526){
_0xea63e3['fn'][_0xe3b816]=function(_0x11e114,_0x4585e6){
var _0x63df37=_0xea63e3['map'](this,_0x3e6526,_0x11e114);
return'Until'!==_0xe3b816['slice'](-0x5)&&(_0x4585e6=_0x11e114),_0x4585e6&&'string'==typeof _0x4585e6&&(_0x63df37=_0xea63e3['filter'](_0x4585e6,_0x63df37)),0x1<this['length']&&(_0x19c2f5[_0xe3b816]||_0xea63e3['uniqueSort'](_0x63df37),_0x2709fa['test'](_0xe3b816)&&_0x63df37['reverse']()),this['pushStack'](_0x63df37);

};

});
var _0x483563=/[^\x20\t\r\n\f]+/g;
_0xea63e3['Callbacks']=function(_0x2c7d1a){
var _0x2c0a6e;
if('string'==typeof _0x2c7d1a){
var _0x5c712a={

};
_0x2c0a6e=(_0xea63e3['each'](_0x2c7d1a['match'](_0x483563)||[],function(_0x355ce5,_0x3f371d){
_0x5c712a[_0x3f371d]=!0x0;

}),_0x5c712a);

}else _0x2c0a6e=_0xea63e3['extend']({

},_0x2c7d1a);
_0x2c7d1a=_0x2c0a6e;
var _0x416a30,_0x25ce95,_0x38673b,_0x34a25e,_0xe46173=[],_0x500b50=[],_0x1aa9b4=-0x1,_0x442e57=function(){
_0x34a25e=_0x34a25e||_0x2c7d1a['once'];
for(_0x38673b=_0x416a30=!0x0;
_0x500b50['length'];
_0x1aa9b4=-0x1)for(_0x25ce95=_0x500b50['shift']();
++_0x1aa9b4<_0xe46173['length'];
)!0x1===_0xe46173[_0x1aa9b4]['apply'](_0x25ce95[0x0],_0x25ce95[0x1])&&_0x2c7d1a['stopOnFalse']&&(_0x1aa9b4=_0xe46173['length'],_0x25ce95=!0x1);
_0x2c7d1a['memory']||(_0x25ce95=!0x1),_0x416a30=!0x1,_0x34a25e&&(_0xe46173=_0x25ce95?[]:'');

},_0x2924fb={
'add':function(){
return _0xe46173&&(_0x25ce95&&!_0x416a30&&(_0x1aa9b4=_0xe46173['length']-0x1,_0x500b50['push'](_0x25ce95)),function _0x7c5542(_0x332da8){
_0xea63e3['each'](_0x332da8,function(_0x228ba3,_0x15d5d6){
_0xea63e3['isFunction'](_0x15d5d6)?_0x2c7d1a['unique']&&_0x2924fb['has'](_0x15d5d6)||_0xe46173['push'](_0x15d5d6):_0x15d5d6&&_0x15d5d6['length']&&'string'!==_0xea63e3['type'](_0x15d5d6)&&_0x7c5542(_0x15d5d6);

});

}(arguments),_0x25ce95&&!_0x416a30&&_0x442e57()),this;

},'remove':function(){
return _0xea63e3['each'](arguments,function(_0xff4690,_0x595034){
for(var _0x2f45ba;
-0x1<(_0x2f45ba=_0xea63e3['inArray'](_0x595034,_0xe46173,_0x2f45ba));
)_0xe46173['splice'](_0x2f45ba,0x1),_0x2f45ba<=_0x1aa9b4&&_0x1aa9b4--;

}),this;

},'has':function(_0x3b4662){
return _0x3b4662?-0x1<_0xea63e3['inArray'](_0x3b4662,_0xe46173):0x0<_0xe46173['length'];

},'empty':function(){
return _0xe46173&&(_0xe46173=[]),this;

},'disable':function(){
return _0x34a25e=_0x500b50=[],_0xe46173=_0x25ce95='',this;

},'disabled':function(){
return!_0xe46173;

},'lock':function(){
return _0x34a25e=_0x500b50=[],_0x25ce95||_0x416a30||(_0xe46173=_0x25ce95=''),this;

},'locked':function(){
return!!_0x34a25e;

},'fireWith':function(_0xbdc1ff,_0x128187){
return _0x34a25e||(_0x128187=_0x128187||[],_0x128187=[_0xbdc1ff,_0x128187['slice']?_0x128187['slice']():_0x128187],_0x500b50['push'](_0x128187),_0x416a30||_0x442e57()),this;

},'fire':function(){
return _0x2924fb['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x38673b;

}
};
return _0x2924fb;

},_0xea63e3['extend']({
'Deferred':function(_0x4ed644){
var _0x13469c=[['notify','progress',_0xea63e3['Callbacks']('memory'),_0xea63e3['Callbacks']('memory'),0x2],['resolve','done',_0xea63e3['Callbacks']('once\x20memory'),_0xea63e3['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0xea63e3['Callbacks']('once\x20memory'),_0xea63e3['Callbacks']('once\x20memory'),0x1,'rejected']],_0x50a496='pending',_0x450395={
'state':function(){
return _0x50a496;

},'always':function(){
return _0x26b4c3['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x141963){
return _0x450395['then'](null,_0x141963);

},'pipe':function(){
var _0x21bac9=arguments;
return _0xea63e3['Deferred'](function(_0x553a82){
_0xea63e3['each'](_0x13469c,function(_0x3537fd,_0x232b74){
var _0x3dfc0c=_0xea63e3['isFunction'](_0x21bac9[_0x232b74[0x4]])&&_0x21bac9[_0x232b74[0x4]];
_0x26b4c3[_0x232b74[0x1]](function(){
var _0x28622a=_0x3dfc0c&&_0x3dfc0c['apply'](this,arguments);
_0x28622a&&_0xea63e3['isFunction'](_0x28622a['promise'])?_0x28622a['promise']()['progress'](_0x553a82['notify'])['done'](_0x553a82['resolve'])['fail'](_0x553a82['reject']):_0x553a82[_0x232b74[0x0]+'With'](this,_0x3dfc0c?[_0x28622a]:arguments);

});

}),_0x21bac9=null;

})['promise']();

},'then':function(_0x113815,_0x2cba4a,_0x4a135d){
function _0x12a865(_0x4117d9,_0x1137e1,_0x43c747,_0x19ef22){
return function(){
var _0x5edd76=this,_0x3e2158=arguments,_0x3a0d60=function(){
var _0x288453,_0x3c0a85;
if(!(_0x4117d9<_0x26a6c2)){
if(_0x288453=_0x43c747['apply'](_0x5edd76,_0x3e2158),_0x288453===_0x1137e1['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x3c0a85=_0x288453&&('object'==typeof _0x288453||'function'==typeof _0x288453)&&_0x288453['then'],_0xea63e3['isFunction'](_0x3c0a85)?_0x19ef22?_0x3c0a85['call'](_0x288453,_0x12a865(_0x26a6c2,_0x1137e1,_0x460ef3,_0x19ef22),_0x12a865(_0x26a6c2,_0x1137e1,_0x4e875e,_0x19ef22)):(_0x26a6c2++,_0x3c0a85['call'](_0x288453,_0x12a865(_0x26a6c2,_0x1137e1,_0x460ef3,_0x19ef22),_0x12a865(_0x26a6c2,_0x1137e1,_0x4e875e,_0x19ef22),_0x12a865(_0x26a6c2,_0x1137e1,_0x460ef3,_0x1137e1['notifyWith']))):(_0x43c747!==_0x460ef3&&(_0x5edd76=void 0x0,_0x3e2158=[_0x288453]),(_0x19ef22||_0x1137e1['resolveWith'])(_0x5edd76,_0x3e2158));

}
},_0xa90d07=_0x19ef22?_0x3a0d60:function(){
try{
_0x3a0d60();

}catch(_0x2f11fa){
_0xea63e3['Deferred']['exceptionHook']&&_0xea63e3['Deferred']['exceptionHook'](_0x2f11fa,_0xa90d07['stackTrace']),_0x4117d9+0x1>=_0x26a6c2&&(_0x43c747!==_0x4e875e&&(_0x5edd76=void 0x0,_0x3e2158=[_0x2f11fa]),_0x1137e1['rejectWith'](_0x5edd76,_0x3e2158));

}
};
_0x4117d9?_0xa90d07():(_0xea63e3['Deferred']['getStackHook']&&(_0xa90d07['stackTrace']=_0xea63e3['Deferred']['getStackHook']()),_0x1869b6['setTimeout'](_0xa90d07));

};

}var _0x26a6c2=0x0;
return _0xea63e3['Deferred'](function(_0x3f6d59){
_0x13469c[0x0][0x3]['add'](_0x12a865(0x0,_0x3f6d59,_0xea63e3['isFunction'](_0x4a135d)?_0x4a135d:_0x460ef3,_0x3f6d59['notifyWith'])),_0x13469c[0x1][0x3]['add'](_0x12a865(0x0,_0x3f6d59,_0xea63e3['isFunction'](_0x113815)?_0x113815:_0x460ef3)),_0x13469c[0x2][0x3]['add'](_0x12a865(0x0,_0x3f6d59,_0xea63e3['isFunction'](_0x2cba4a)?_0x2cba4a:_0x4e875e));

})['promise']();

},'promise':function(_0x54565a){
return null!=_0x54565a?_0xea63e3['extend'](_0x54565a,_0x450395):_0x450395;

}
},_0x26b4c3={

};
return _0xea63e3['each'](_0x13469c,function(_0x50ae21,_0x272858){
var _0x8a8cc8=_0x272858[0x2],_0x2dae13=_0x272858[0x5];
_0x450395[_0x272858[0x1]]=_0x8a8cc8['add'],_0x2dae13&&_0x8a8cc8['add'](function(){
_0x50a496=_0x2dae13;

},_0x13469c[0x3-_0x50ae21][0x2]['disable'],_0x13469c[0x0][0x2]['lock']),_0x8a8cc8['add'](_0x272858[0x3]['fire']),_0x26b4c3[_0x272858[0x0]]=function(){
return _0x26b4c3[_0x272858[0x0]+'With'](this===_0x26b4c3?void 0x0:this,arguments),this;

},_0x26b4c3[_0x272858[0x0]+'With']=_0x8a8cc8['fireWith'];

}),_0x450395['promise'](_0x26b4c3),_0x4ed644&&_0x4ed644['call'](_0x26b4c3,_0x26b4c3),_0x26b4c3;

},'when':function(_0x6522ce){
var _0x14cea9=arguments['length'],_0x57e402=_0x14cea9,_0x170181=Array(_0x57e402),_0x5e7b09=_0x4ada30['call'](arguments),_0xb251a1=_0xea63e3['Deferred'](),_0x5462e6=function(_0x9f7e74){
return function(_0x4ad1d9){
_0x170181[_0x9f7e74]=this,_0x5e7b09[_0x9f7e74]=0x1<arguments['length']?_0x4ada30['call'](arguments):_0x4ad1d9,--_0x14cea9||_0xb251a1['resolveWith'](_0x170181,_0x5e7b09);

};

};
if(0x1>=_0x14cea9&&(_0xda2c1b(_0x6522ce,_0xb251a1['done'](_0x5462e6(_0x57e402))['resolve'],_0xb251a1['reject'],!_0x14cea9),'pending'===_0xb251a1['state']()||_0xea63e3['isFunction'](_0x5e7b09[_0x57e402]&&_0x5e7b09[_0x57e402]['then'])))return _0xb251a1['then']();
for(;
_0x57e402--;
)_0xda2c1b(_0x5e7b09[_0x57e402],_0x5462e6(_0x57e402),_0xb251a1['reject']);
return _0xb251a1['promise']();

}
});
var _0x3d4409=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0xea63e3['Deferred']['exceptionHook']=function(_0x3df68b,_0xc5484e){
_0x1869b6['console']&&_0x1869b6['console']['warn']&&_0x3df68b&&_0x3d4409['test'](_0x3df68b['name'])&&_0x1869b6['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x3df68b['message'],_0x3df68b['stack'],_0xc5484e);

},_0xea63e3['readyException']=function(_0x666eca){
_0x1869b6['setTimeout'](function(){
throw _0x666eca;

});

};
var _0xf92412=_0xea63e3['Deferred']();
_0xea63e3['fn']['ready']=function(_0x258044){
return _0xf92412['then'](_0x258044)['catch'](function(_0x4f1d0e){
_0xea63e3['readyException'](_0x4f1d0e);

}),this;

},_0xea63e3['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x493b1e){
(!0x0===_0x493b1e?--_0xea63e3['readyWait']:_0xea63e3['isReady'])||(_0xea63e3['isReady']=!0x0,!0x0!==_0x493b1e&&0x0<--_0xea63e3['readyWait']||_0xf92412['resolveWith'](_0x241676,[_0xea63e3]));

}
}),_0xea63e3['ready']['then']=_0xf92412['then'],'complete'===_0x241676['readyState']||'loading'!==_0x241676['readyState']&&!_0x241676['documentElement']['doScroll']?_0x1869b6['setTimeout'](_0xea63e3['ready']):(_0x241676['addEventListener']('DOMContentLoaded',_0x403e47),_0x1869b6['addEventListener']('load',_0x403e47));
var _0x1254f8=function(_0x450f03,_0x5b4df5,_0x269940,_0x5eacb7,_0x4ea5f3,_0x5cdf01,_0x20f244){
var _0x5c6b2d=0x0,_0x5f47e3=_0x450f03['length'],_0x2a14cb=null==_0x269940;
if('object'===_0xea63e3['type'](_0x269940)){
for(_0x5c6b2d in(_0x4ea5f3=!0x0,_0x269940))_0x1254f8(_0x450f03,_0x5b4df5,_0x5c6b2d,_0x269940[_0x5c6b2d],!0x0,_0x5cdf01,_0x20f244);

}else{
if(void 0x0!==_0x5eacb7&&(_0x4ea5f3=!0x0,_0xea63e3['isFunction'](_0x5eacb7)||(_0x20f244=!0x0),_0x2a14cb&&(_0x20f244?(_0x5b4df5['call'](_0x450f03,_0x5eacb7),_0x5b4df5=null):(_0x2a14cb=_0x5b4df5,_0x5b4df5=function(_0x4677f6,_0x1a602e,_0x4c63c0){
return _0x2a14cb['call'](_0xea63e3(_0x4677f6),_0x4c63c0);

})),_0x5b4df5)){
for(;
_0x5c6b2d<_0x5f47e3;
_0x5c6b2d++)_0x5b4df5(_0x450f03[_0x5c6b2d],_0x269940,_0x20f244?_0x5eacb7:_0x5eacb7['call'](_0x450f03[_0x5c6b2d],_0x5c6b2d,_0x5b4df5(_0x450f03[_0x5c6b2d],_0x269940)));

}
}return _0x4ea5f3?_0x450f03:_0x2a14cb?_0x5b4df5['call'](_0x450f03):_0x5f47e3?_0x5b4df5(_0x450f03[0x0],_0x269940):_0x5cdf01;

},_0xed8456=function(_0x4d824b){
return 0x1===_0x4d824b['nodeType']||0x9===_0x4d824b['nodeType']||!+_0x4d824b['nodeType'];

};
_0xe60e9['uid']=0x1,_0xe60e9['prototype']={
'cache':function(_0x19d9dd){
var _0x6adc22=_0x19d9dd[this['expando']];
return _0x6adc22||(_0x6adc22={

},_0xed8456(_0x19d9dd)&&(_0x19d9dd['nodeType']?_0x19d9dd[this['expando']]=_0x6adc22:Object['defineProperty'](_0x19d9dd,this['expando'],{
'value':_0x6adc22,'configurable':!0x0
}))),_0x6adc22;

},'set':function(_0x4ba691,_0x184d36,_0x337d00){
var _0x3a8e7e;
_0x4ba691=this['cache'](_0x4ba691);
if('string'==typeof _0x184d36)_0x4ba691[_0xea63e3['camelCase'](_0x184d36)]=_0x337d00;
else{
for(_0x3a8e7e in _0x184d36)_0x4ba691[_0xea63e3['camelCase'](_0x3a8e7e)]=_0x184d36[_0x3a8e7e];

}return _0x4ba691;

},'get':function(_0x51378a,_0x332f4a){
return void 0x0===_0x332f4a?this['cache'](_0x51378a):_0x51378a[this['expando']]&&_0x51378a[this['expando']][_0xea63e3['camelCase'](_0x332f4a)];

},'access':function(_0x3659fb,_0x8f244b,_0x1c4b94){
return void 0x0===_0x8f244b||_0x8f244b&&'string'==typeof _0x8f244b&&void 0x0===_0x1c4b94?this['get'](_0x3659fb,_0x8f244b):(this['set'](_0x3659fb,_0x8f244b,_0x1c4b94),void 0x0!==_0x1c4b94?_0x1c4b94:_0x8f244b);

},'remove':function(_0x2dbb10,_0x3de21a){
var _0x50e1d8,_0x20e2e8=_0x2dbb10[this['expando']];
if(void 0x0!==_0x20e2e8){
if(void 0x0!==_0x3de21a){
Array['isArray'](_0x3de21a)?_0x3de21a=_0x3de21a['map'](_0xea63e3['camelCase']):(_0x3de21a=_0xea63e3['camelCase'](_0x3de21a),_0x3de21a=_0x3de21a in _0x20e2e8?[_0x3de21a]:_0x3de21a['match'](_0x483563)||[]);
for(_0x50e1d8=_0x3de21a['length'];
_0x50e1d8--;
)delete _0x20e2e8[_0x3de21a[_0x50e1d8]];

}(void 0x0===_0x3de21a||_0xea63e3['isEmptyObject'](_0x20e2e8))&&(_0x2dbb10['nodeType']?_0x2dbb10[this['expando']]=void 0x0:delete _0x2dbb10[this['expando']]);

}
},'hasData':function(_0x109144){
return _0x109144=_0x109144[this['expando']],void 0x0!==_0x109144&&!_0xea63e3['isEmptyObject'](_0x109144);

}
};
var _0xf08fec=new _0xe60e9(),_0x4398db=new _0xe60e9(),_0x3dc38f=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x4a758e=/[A-Z]/g;
_0xea63e3['extend']({
'hasData':function(_0x3e4a99){
return _0x4398db['hasData'](_0x3e4a99)||_0xf08fec['hasData'](_0x3e4a99);

},'data':function(_0x3cb5ef,_0x2ad4e8,_0x13e638){
return _0x4398db['access'](_0x3cb5ef,_0x2ad4e8,_0x13e638);

},'removeData':function(_0x1412cc,_0x4a4b0a){
_0x4398db['remove'](_0x1412cc,_0x4a4b0a);

},'_data':function(_0x2fd697,_0x5177e1,_0x431d4c){
return _0xf08fec['access'](_0x2fd697,_0x5177e1,_0x431d4c);

},'_removeData':function(_0x5f2529,_0x22b548){
_0xf08fec['remove'](_0x5f2529,_0x22b548);

}
}),_0xea63e3['fn']['extend']({
'data':function(_0x139cdb,_0x1b031d){
var _0x1fbeff,_0x2c0fd5,_0x37a39d,_0x481f48=this[0x0],_0x1fd0c5=_0x481f48&&_0x481f48['attributes'];
if(void 0x0===_0x139cdb){
if(this['length']&&(_0x37a39d=_0x4398db['get'](_0x481f48),0x1===_0x481f48['nodeType']&&!_0xf08fec['get'](_0x481f48,'hasDataAttrs'))){
for(_0x1fbeff=_0x1fd0c5['length'];
_0x1fbeff--;
)_0x1fd0c5[_0x1fbeff]&&(_0x2c0fd5=_0x1fd0c5[_0x1fbeff]['name'],0x0===_0x2c0fd5['indexOf']('data-')&&(_0x2c0fd5=_0xea63e3['camelCase'](_0x2c0fd5['slice'](0x5)),_0x1d2b8d(_0x481f48,_0x2c0fd5,_0x37a39d[_0x2c0fd5])));
_0xf08fec['set'](_0x481f48,'hasDataAttrs',!0x0);

}return _0x37a39d;

}return'object'==typeof _0x139cdb?this['each'](function(){
_0x4398db['set'](this,_0x139cdb);

}):_0x1254f8(this,function(_0x44af8b){
var _0x27a6fb;
if(_0x481f48&&void 0x0===_0x44af8b){
if((_0x27a6fb=_0x4398db['get'](_0x481f48,_0x139cdb),void 0x0!==_0x27a6fb)||(_0x27a6fb=_0x1d2b8d(_0x481f48,_0x139cdb),void 0x0!==_0x27a6fb))return _0x27a6fb;

}else this['each'](function(){
_0x4398db['set'](this,_0x139cdb,_0x44af8b);

});

},null,_0x1b031d,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x2cc557){
return this['each'](function(){
_0x4398db['remove'](this,_0x2cc557);

});

}
}),_0xea63e3['extend']({
'queue':function(_0x1021e1,_0x5e1f7c,_0x52db0f){
var _0x112f9a;
if(_0x1021e1)return _0x5e1f7c=(_0x5e1f7c||'fx')+'queue',_0x112f9a=_0xf08fec['get'](_0x1021e1,_0x5e1f7c),_0x52db0f&&(!_0x112f9a||Array['isArray'](_0x52db0f)?_0x112f9a=_0xf08fec['access'](_0x1021e1,_0x5e1f7c,_0xea63e3['makeArray'](_0x52db0f)):_0x112f9a['push'](_0x52db0f)),_0x112f9a||[];

},'dequeue':function(_0x30af8a,_0x3ee924){
_0x3ee924=_0x3ee924||'fx';
var _0x584ce1=_0xea63e3['queue'](_0x30af8a,_0x3ee924),_0xd57769=_0x584ce1['length'],_0xb543d3=_0x584ce1['shift'](),_0x1019e7=_0xea63e3['_queueHooks'](_0x30af8a,_0x3ee924),_0xf1da2=function(){
_0xea63e3['dequeue'](_0x30af8a,_0x3ee924);

};
'inprogress'===_0xb543d3&&(_0xb543d3=_0x584ce1['shift'](),_0xd57769--),_0xb543d3&&('fx'===_0x3ee924&&_0x584ce1['unshift']('inprogress'),delete _0x1019e7['stop'],_0xb543d3['call'](_0x30af8a,_0xf1da2,_0x1019e7)),!_0xd57769&&_0x1019e7&&_0x1019e7['empty']['fire']();

},'_queueHooks':function(_0x74dcfa,_0x59d33c){
var _0xc1610d=_0x59d33c+'queueHooks';
return _0xf08fec['get'](_0x74dcfa,_0xc1610d)||_0xf08fec['access'](_0x74dcfa,_0xc1610d,{
'empty':_0xea63e3['Callbacks']('once\x20memory')['add'](function(){
_0xf08fec['remove'](_0x74dcfa,[_0x59d33c+'queue',_0xc1610d]);

})
});

}
}),_0xea63e3['fn']['extend']({
'queue':function(_0x3da730,_0xda2052){
var _0x4ff986=0x2;
return'string'!=typeof _0x3da730&&(_0xda2052=_0x3da730,_0x3da730='fx',_0x4ff986--),arguments['length']<_0x4ff986?_0xea63e3['queue'](this[0x0],_0x3da730):void 0x0===_0xda2052?this:this['each'](function(){
var _0x3d6f6d=_0xea63e3['queue'](this,_0x3da730,_0xda2052);
_0xea63e3['_queueHooks'](this,_0x3da730),'fx'===_0x3da730&&'inprogress'!==_0x3d6f6d[0x0]&&_0xea63e3['dequeue'](this,_0x3da730);

});

},'dequeue':function(_0x30f6f3){
return this['each'](function(){
_0xea63e3['dequeue'](this,_0x30f6f3);

});

},'clearQueue':function(_0x3b810c){
return this['queue'](_0x3b810c||'fx',[]);

},'promise':function(_0xa91b7a,_0x490fa0){
var _0x5d768c,_0x556d02=0x1,_0x32c400=_0xea63e3['Deferred'](),_0x1c5bc8=this,_0x23fdcb=this['length'],_0x523e8d=function(){
--_0x556d02||_0x32c400['resolveWith'](_0x1c5bc8,[_0x1c5bc8]);

};
'string'!=typeof _0xa91b7a&&(_0x490fa0=_0xa91b7a,_0xa91b7a=void 0x0);
for(_0xa91b7a=_0xa91b7a||'fx';
_0x23fdcb--;
)(_0x5d768c=_0xf08fec['get'](_0x1c5bc8[_0x23fdcb],_0xa91b7a+'queueHooks'))&&_0x5d768c['empty']&&(_0x556d02++,_0x5d768c['empty']['add'](_0x523e8d));
return _0x523e8d(),_0x32c400['promise'](_0x490fa0);

}
});
var _0x30e247=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x876d4c=RegExp('^(?:([+-])=|)('+_0x30e247+')([a-z%]*)$','i'),_0x18e893=['Top','Right','Bottom','Left'],_0x5aebed=function(_0x46f981,_0x29509e){
return _0x46f981=_0x29509e||_0x46f981,'none'===_0x46f981['style']['display']||''===_0x46f981['style']['display']&&_0xea63e3['contains'](_0x46f981['ownerDocument'],_0x46f981)&&'none'===_0xea63e3['css'](_0x46f981,'display');

},_0xb9b337=function(_0xb64c96,_0x40eb7a,_0x1fa719,_0x4283fb){
var _0x38e410,_0x176e2f={

};
for(_0x38e410 in _0x40eb7a)_0x176e2f[_0x38e410]=_0xb64c96['style'][_0x38e410],_0xb64c96['style'][_0x38e410]=_0x40eb7a[_0x38e410];
_0x1fa719=_0x1fa719['apply'](_0xb64c96,_0x4283fb||[]);
for(_0x38e410 in _0x40eb7a)_0xb64c96['style'][_0x38e410]=_0x176e2f[_0x38e410];
return _0x1fa719;

},_0x2611d9={

};
_0xea63e3['fn']['extend']({
'show':function(){
return _0x47f496(this,!0x0);

},'hide':function(){
return _0x47f496(this);

},'toggle':function(_0x261943){
return'boolean'==typeof _0x261943?_0x261943?this['show']():this['hide']():this['each'](function(){
_0x5aebed(this)?_0xea63e3(this)['show']():_0xea63e3(this)['hide']();

});

}
});
var _0x17f1e6=/^(?:checkbox|radio)$/i,_0x194255=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x4dfb56=/^$|\/(?:java|ecma)script/i,_0x39d759={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x39d759['optgroup']=_0x39d759['option'],_0x39d759['tbody']=_0x39d759['tfoot']=_0x39d759['colgroup']=_0x39d759['caption']=_0x39d759['thead'],_0x39d759['th']=_0x39d759['td'];
var _0x5eb68c=/<|&#?\w+;
/,_0x3e30a8=_0x241676['createDocumentFragment']()['appendChild'](_0x241676['createElement']('div')),_0x4f56dc=_0x241676['createElement']('input');
_0x4f56dc['setAttribute']('type','radio'),_0x4f56dc['setAttribute']('checked','checked'),_0x4f56dc['setAttribute']('name','t'),_0x3e30a8['appendChild'](_0x4f56dc),_0x277b6f['checkClone']=_0x3e30a8['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x3e30a8['innerHTML']='<textarea>x</textarea>',_0x277b6f['noCloneChecked']=!!_0x3e30a8['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x477171=_0x241676['documentElement'],_0x302fc0=/^key/,_0x5bbd4d=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x2f8a8d=/^([^.]*)(?:\.(.+)|)/;
_0xea63e3['event']={
'global':{

},'add':function(_0x348533,_0x48d7b4,_0x205e74,_0x593bb5,_0x351378){
var _0x20b5a2,_0x43ad0b,_0x4f3130,_0x2e8476,_0x23477e,_0x3898a9,_0x1b6897,_0x5ec3af,_0x277cd7,_0x46b9d8;
if(_0x23477e=_0xf08fec['get'](_0x348533)){
_0x205e74['handler']&&(_0x20b5a2=_0x205e74,_0x205e74=_0x20b5a2['handler'],_0x351378=_0x20b5a2['selector']),_0x351378&&_0xea63e3['find']['matchesSelector'](_0x477171,_0x351378),_0x205e74['guid']||(_0x205e74['guid']=_0xea63e3['guid']++),(_0x2e8476=_0x23477e['events'])||(_0x2e8476=_0x23477e['events']={

}),(_0x43ad0b=_0x23477e['handle'])||(_0x43ad0b=_0x23477e['handle']=function(_0x3e3320){
return'undefined'!=typeof _0xea63e3&&_0xea63e3['event']['triggered']!==_0x3e3320['type']?_0xea63e3['event']['dispatch']['apply'](_0x348533,arguments):void 0x0;

}),_0x48d7b4=(_0x48d7b4||'')['match'](_0x483563)||[''];
for(_0x23477e=_0x48d7b4['length'];
_0x23477e--;
)_0x4f3130=_0x2f8a8d['exec'](_0x48d7b4[_0x23477e])||[],_0x277cd7=_0x46b9d8=_0x4f3130[0x1],_0x4f3130=(_0x4f3130[0x2]||'')['split']('.')['sort'](),_0x277cd7&&(_0x1b6897=_0xea63e3['event']['special'][_0x277cd7]||{

},_0x277cd7=(_0x351378?_0x1b6897['delegateType']:_0x1b6897['bindType'])||_0x277cd7,_0x1b6897=_0xea63e3['event']['special'][_0x277cd7]||{

},_0x3898a9=_0xea63e3['extend']({
'type':_0x277cd7,'origType':_0x46b9d8,'data':_0x593bb5,'handler':_0x205e74,'guid':_0x205e74['guid'],'selector':_0x351378,'needsContext':_0x351378&&_0xea63e3['expr']['match']['needsContext']['test'](_0x351378),'namespace':_0x4f3130['join']('.')
},_0x20b5a2),(_0x5ec3af=_0x2e8476[_0x277cd7])||(_0x5ec3af=_0x2e8476[_0x277cd7]=[],_0x5ec3af['delegateCount']=0x0,_0x1b6897['setup']&&!0x1!==_0x1b6897['setup']['call'](_0x348533,_0x593bb5,_0x4f3130,_0x43ad0b)||_0x348533['addEventListener']&&_0x348533['addEventListener'](_0x277cd7,_0x43ad0b)),_0x1b6897['add']&&(_0x1b6897['add']['call'](_0x348533,_0x3898a9),_0x3898a9['handler']['guid']||(_0x3898a9['handler']['guid']=_0x205e74['guid'])),_0x351378?_0x5ec3af['splice'](_0x5ec3af['delegateCount']++,0x0,_0x3898a9):_0x5ec3af['push'](_0x3898a9),_0xea63e3['event']['global'][_0x277cd7]=!0x0);

}
},'remove':function(_0x4588eb,_0x42b066,_0x49a46d,_0x433bbd,_0x5de739){
var _0x29dad6,_0x2728e9,_0x104a72,_0x3b0213,_0x4ecebb,_0x33dd75,_0x51b75e,_0x2695ac,_0x201adb,_0x49e7e2,_0x1dd971,_0x5c1559=_0xf08fec['hasData'](_0x4588eb)&&_0xf08fec['get'](_0x4588eb);
if(_0x5c1559&&(_0x3b0213=_0x5c1559['events'])){
_0x42b066=(_0x42b066||'')['match'](_0x483563)||[''];
for(_0x4ecebb=_0x42b066['length'];
_0x4ecebb--;
)if(_0x104a72=_0x2f8a8d['exec'](_0x42b066[_0x4ecebb])||[],_0x201adb=_0x1dd971=_0x104a72[0x1],_0x49e7e2=(_0x104a72[0x2]||'')['split']('.')['sort'](),_0x201adb){
_0x51b75e=_0xea63e3['event']['special'][_0x201adb]||{

},_0x201adb=(_0x433bbd?_0x51b75e['delegateType']:_0x51b75e['bindType'])||_0x201adb,_0x2695ac=_0x3b0213[_0x201adb]||[],_0x104a72=_0x104a72[0x2]&&RegExp('(^|\x5c.)'+_0x49e7e2['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x2728e9=_0x29dad6=_0x2695ac['length'];
_0x29dad6--;
)_0x33dd75=_0x2695ac[_0x29dad6],!_0x5de739&&_0x1dd971!==_0x33dd75['origType']||_0x49a46d&&_0x49a46d['guid']!==_0x33dd75['guid']||_0x104a72&&!_0x104a72['test'](_0x33dd75['namespace'])||_0x433bbd&&_0x433bbd!==_0x33dd75['selector']&&('**'!==_0x433bbd||!_0x33dd75['selector'])||(_0x2695ac['splice'](_0x29dad6,0x1),_0x33dd75['selector']&&_0x2695ac['delegateCount']--,_0x51b75e['remove']&&_0x51b75e['remove']['call'](_0x4588eb,_0x33dd75));
_0x2728e9&&!_0x2695ac['length']&&(_0x51b75e['teardown']&&!0x1!==_0x51b75e['teardown']['call'](_0x4588eb,_0x49e7e2,_0x5c1559['handle'])||_0xea63e3['removeEvent'](_0x4588eb,_0x201adb,_0x5c1559['handle']),delete _0x3b0213[_0x201adb]);

}else{
for(_0x201adb in _0x3b0213)_0xea63e3['event']['remove'](_0x4588eb,_0x201adb+_0x42b066[_0x4ecebb],_0x49a46d,_0x433bbd,!0x0);

}_0xea63e3['isEmptyObject'](_0x3b0213)&&_0xf08fec['remove'](_0x4588eb,'handle\x20events');

}
},'dispatch':function(_0x423a77){
var _0x4c9a3f=_0xea63e3['event']['fix'](_0x423a77),_0x97c893,_0xe1d544,_0x5799a1,_0x5335fa,_0x10e02f,_0x2a4a47,_0x938f35=Array(arguments['length']);
_0xe1d544=(_0xf08fec['get'](this,'events')||{

})[_0x4c9a3f['type']]||[];
var _0x1d79b7=_0xea63e3['event']['special'][_0x4c9a3f['type']]||{

};
_0x938f35[0x0]=_0x4c9a3f;
for(_0x97c893=0x1;
_0x97c893<arguments['length'];
_0x97c893++)_0x938f35[_0x97c893]=arguments[_0x97c893];
if(_0x4c9a3f['delegateTarget']=this,!_0x1d79b7['preDispatch']||!0x1!==_0x1d79b7['preDispatch']['call'](this,_0x4c9a3f)){
_0x2a4a47=_0xea63e3['event']['handlers']['call'](this,_0x4c9a3f,_0xe1d544);
for(_0x97c893=0x0;
(_0x5335fa=_0x2a4a47[_0x97c893++])&&!_0x4c9a3f['isPropagationStopped']();
){
_0x4c9a3f['currentTarget']=_0x5335fa['elem'];
for(_0xe1d544=0x0;
(_0x10e02f=_0x5335fa['handlers'][_0xe1d544++])&&!_0x4c9a3f['isImmediatePropagationStopped']();
)_0x4c9a3f['rnamespace']&&!_0x4c9a3f['rnamespace']['test'](_0x10e02f['namespace'])||(_0x4c9a3f['handleObj']=_0x10e02f,_0x4c9a3f['data']=_0x10e02f['data'],_0x5799a1=((_0xea63e3['event']['special'][_0x10e02f['origType']]||{

})['handle']||_0x10e02f['handler'])['apply'](_0x5335fa['elem'],_0x938f35),void 0x0!==_0x5799a1&&!0x1===(_0x4c9a3f['result']=_0x5799a1)&&(_0x4c9a3f['preventDefault'](),_0x4c9a3f['stopPropagation']()));

}return _0x1d79b7['postDispatch']&&_0x1d79b7['postDispatch']['call'](this,_0x4c9a3f),_0x4c9a3f['result'];

}
},'handlers':function(_0x439f71,_0x420649){
var _0x38c89e,_0x1c0d93,_0x1e6e08,_0x4a443b,_0x3c16c9,_0x14cfe9=[],_0xd00cd3=_0x420649['delegateCount'],_0xc4507c=_0x439f71['target'];
if(_0xd00cd3&&_0xc4507c['nodeType']&&!('click'===_0x439f71['type']&&0x1<=_0x439f71['button'])){
for(;
_0xc4507c!==this;
_0xc4507c=_0xc4507c['parentNode']||this)if(0x1===_0xc4507c['nodeType']&&('click'!==_0x439f71['type']||!0x0!==_0xc4507c['disabled'])){
_0x4a443b=[],_0x3c16c9={

};
for(_0x38c89e=0x0;
_0x38c89e<_0xd00cd3;
_0x38c89e++)_0x1c0d93=_0x420649[_0x38c89e],_0x1e6e08=_0x1c0d93['selector']+'\x20',void 0x0===_0x3c16c9[_0x1e6e08]&&(_0x3c16c9[_0x1e6e08]=_0x1c0d93['needsContext']?-0x1<_0xea63e3(_0x1e6e08,this)['index'](_0xc4507c):_0xea63e3['find'](_0x1e6e08,this,null,[_0xc4507c])['length']),_0x3c16c9[_0x1e6e08]&&_0x4a443b['push'](_0x1c0d93);
_0x4a443b['length']&&_0x14cfe9['push']({
'elem':_0xc4507c,'handlers':_0x4a443b
});

}
}return _0xc4507c=this,_0xd00cd3<_0x420649['length']&&_0x14cfe9['push']({
'elem':_0xc4507c,'handlers':_0x420649['slice'](_0xd00cd3)
}),_0x14cfe9;

},'addProp':function(_0x6e1d61,_0x14367f){
Object['defineProperty'](_0xea63e3['Event']['prototype'],_0x6e1d61,{
'enumerable':!0x0,'configurable':!0x0,'get':_0xea63e3['isFunction'](_0x14367f)?function(){
if(this['originalEvent'])return _0x14367f(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x6e1d61];

},'set':function(_0xccebf8){
Object['defineProperty'](this,_0x6e1d61,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0xccebf8
});

}
});

},'fix':function(_0x3b07ee){
return _0x3b07ee[_0xea63e3['expando']]?_0x3b07ee:new _0xea63e3['Event'](_0x3b07ee);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x3bc8b5()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x3bc8b5()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x19eb27(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x19ca7a){
return _0x19eb27(_0x19ca7a['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x11f1e8){
void 0x0!==_0x11f1e8['result']&&_0x11f1e8['originalEvent']&&(_0x11f1e8['originalEvent']['returnValue']=_0x11f1e8['result']);

}
}
}
},_0xea63e3['removeEvent']=function(_0x3af329,_0x5beb58,_0xb2575f){
_0x3af329['removeEventListener']&&_0x3af329['removeEventListener'](_0x5beb58,_0xb2575f);

},_0xea63e3['Event']=function(_0x1794f3,_0x4aaf47){
return this instanceof _0xea63e3['Event']?(_0x1794f3&&_0x1794f3['type']?(this['originalEvent']=_0x1794f3,this['type']=_0x1794f3['type'],this['isDefaultPrevented']=_0x1794f3['defaultPrevented']||void 0x0===_0x1794f3['defaultPrevented']&&!0x1===_0x1794f3['returnValue']?_0x76699c:_0x4ec09d,this['target']=_0x1794f3['target']&&0x3===_0x1794f3['target']['nodeType']?_0x1794f3['target']['parentNode']:_0x1794f3['target'],this['currentTarget']=_0x1794f3['currentTarget'],this['relatedTarget']=_0x1794f3['relatedTarget']):this['type']=_0x1794f3,_0x4aaf47&&_0xea63e3['extend'](this,_0x4aaf47),this['timeStamp']=_0x1794f3&&_0x1794f3['timeStamp']||_0xea63e3['now'](),void(this[_0xea63e3['expando']]=!0x0)):new _0xea63e3['Event'](_0x1794f3,_0x4aaf47);

},_0xea63e3['Event']['prototype']={
'constructor':_0xea63e3['Event'],'isDefaultPrevented':_0x4ec09d,'isPropagationStopped':_0x4ec09d,'isImmediatePropagationStopped':_0x4ec09d,'isSimulated':!0x1,'preventDefault':function(){
var _0x1945cb=this['originalEvent'];
this['isDefaultPrevented']=_0x76699c,_0x1945cb&&!this['isSimulated']&&_0x1945cb['preventDefault']();

},'stopPropagation':function(){
var _0x3356b0=this['originalEvent'];
this['isPropagationStopped']=_0x76699c,_0x3356b0&&!this['isSimulated']&&_0x3356b0['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x1983a5=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x76699c,_0x1983a5&&!this['isSimulated']&&_0x1983a5['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0xea63e3['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0xd061b5){
var _0xa4e7a6=_0xd061b5['button'];
return null==_0xd061b5['which']&&_0x302fc0['test'](_0xd061b5['type'])?null!=_0xd061b5['charCode']?_0xd061b5['charCode']:_0xd061b5['keyCode']:!_0xd061b5['which']&&void 0x0!==_0xa4e7a6&&_0x5bbd4d['test'](_0xd061b5['type'])?0x1&_0xa4e7a6?0x1:0x2&_0xa4e7a6?0x3:0x4&_0xa4e7a6?0x2:0x0:_0xd061b5['which'];

}
},_0xea63e3['event']['addProp']),_0xea63e3['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x37209f,_0x1888bd){
_0xea63e3['event']['special'][_0x37209f]={
'delegateType':_0x1888bd,'bindType':_0x1888bd,'handle':function(_0x257ec5){
var _0x3d0b62,_0x41a027=_0x257ec5['relatedTarget'],_0x316ff9=_0x257ec5['handleObj'];
return _0x41a027&&(_0x41a027===this||_0xea63e3['contains'](this,_0x41a027))||(_0x257ec5['type']=_0x316ff9['origType'],_0x3d0b62=_0x316ff9['handler']['apply'](this,arguments),_0x257ec5['type']=_0x1888bd),_0x3d0b62;

}
};

}),_0xea63e3['fn']['extend']({
'on':function(_0x16cc78,_0x43f6d9,_0x40e87f,_0x1346fb){
return _0x250957(this,_0x16cc78,_0x43f6d9,_0x40e87f,_0x1346fb);

},'one':function(_0x52af5a,_0xe7f2eb,_0x5d3c49,_0x56adcc){
return _0x250957(this,_0x52af5a,_0xe7f2eb,_0x5d3c49,_0x56adcc,0x1);

},'off':function(_0x40175f,_0x28f8bd,_0x4f88c3){
var _0x4a02fe,_0xf437ee;
if(_0x40175f&&_0x40175f['preventDefault']&&_0x40175f['handleObj'])return _0x4a02fe=_0x40175f['handleObj'],_0xea63e3(_0x40175f['delegateTarget'])['off'](_0x4a02fe['namespace']?_0x4a02fe['origType']+'.'+_0x4a02fe['namespace']:_0x4a02fe['origType'],_0x4a02fe['selector'],_0x4a02fe['handler']),this;
if('object'==typeof _0x40175f){
for(_0xf437ee in _0x40175f)this['off'](_0xf437ee,_0x28f8bd,_0x40175f[_0xf437ee]);
return this;

}return!0x1!==_0x28f8bd&&'function'!=typeof _0x28f8bd||(_0x4f88c3=_0x28f8bd,_0x28f8bd=void 0x0),!0x1===_0x4f88c3&&(_0x4f88c3=_0x4ec09d),this['each'](function(){
_0xea63e3['event']['remove'](this,_0x40175f,_0x4f88c3,_0x28f8bd);

});

}
});
var _0x1367fd=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x38d591=/<script|<style|<link/i,_0x455594=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x384a46=/^true\/(.*)/,_0x226f74=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0xea63e3['extend']({
'htmlPrefilter':function(_0x462e92){
return _0x462e92['replace'](_0x1367fd,'<$1></$2>');

},'clone':function(_0x4a2c0b,_0x581e9d,_0x111349){
var _0x40ba66,_0x1b0b35,_0x5eb105,_0x9f45f6,_0x17e3e1=_0x4a2c0b['cloneNode'](!0x0),_0x2b458c=_0xea63e3['contains'](_0x4a2c0b['ownerDocument'],_0x4a2c0b);
if(!_0x277b6f['noCloneChecked']&&!(0x1!==_0x4a2c0b['nodeType']&&0xb!==_0x4a2c0b['nodeType']||_0xea63e3['isXMLDoc'](_0x4a2c0b))){
_0x9f45f6=_0x2d3a88(_0x17e3e1),_0x5eb105=_0x2d3a88(_0x4a2c0b),_0x40ba66=0x0;
for(_0x1b0b35=_0x5eb105['length'];
_0x40ba66<_0x1b0b35;
_0x40ba66++){
var _0x46ad04=_0x5eb105[_0x40ba66],_0x371745=_0x9f45f6[_0x40ba66],_0x13590a=_0x371745['nodeName']['toLowerCase']();
'input'===_0x13590a&&_0x17f1e6['test'](_0x46ad04['type'])?_0x371745['checked']=_0x46ad04['checked']:'input'!==_0x13590a&&'textarea'!==_0x13590a||(_0x371745['defaultValue']=_0x46ad04['defaultValue']);

}
}if(_0x581e9d){
if(_0x111349){
_0x5eb105=_0x5eb105||_0x2d3a88(_0x4a2c0b),_0x9f45f6=_0x9f45f6||_0x2d3a88(_0x17e3e1),_0x40ba66=0x0;
for(_0x1b0b35=_0x5eb105['length'];
_0x40ba66<_0x1b0b35;
_0x40ba66++)_0x408d64(_0x5eb105[_0x40ba66],_0x9f45f6[_0x40ba66]);

}else _0x408d64(_0x4a2c0b,_0x17e3e1);

}return _0x9f45f6=_0x2d3a88(_0x17e3e1,'script'),0x0<_0x9f45f6['length']&&_0x3746a5(_0x9f45f6,!_0x2b458c&&_0x2d3a88(_0x4a2c0b,'script')),_0x17e3e1;

},'cleanData':function(_0x40c1a4){
for(var _0x5bf805,_0x299b46,_0x7b98f2,_0x18a1d1=_0xea63e3['event']['special'],_0x29d518=0x0;
void 0x0!==(_0x299b46=_0x40c1a4[_0x29d518]);
_0x29d518++)if(_0xed8456(_0x299b46)){
if(_0x5bf805=_0x299b46[_0xf08fec['expando']]){
if(_0x5bf805['events']){
for(_0x7b98f2 in _0x5bf805['events'])_0x18a1d1[_0x7b98f2]?_0xea63e3['event']['remove'](_0x299b46,_0x7b98f2):_0xea63e3['removeEvent'](_0x299b46,_0x7b98f2,_0x5bf805['handle']);

}_0x299b46[_0xf08fec['expando']]=void 0x0;

}_0x299b46[_0x4398db['expando']]&&(_0x299b46[_0x4398db['expando']]=void 0x0);

}
}
}),_0xea63e3['fn']['extend']({
'detach':function(_0x3b79bd){
return _0x4712c2(this,_0x3b79bd,!0x0);

},'remove':function(_0x46664a){
return _0x4712c2(this,_0x46664a);

},'text':function(_0xd9b67f){
return _0x1254f8(this,function(_0x5ac5ac){
return void 0x0===_0x5ac5ac?_0xea63e3['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x5ac5ac);

});

},null,_0xd9b67f,arguments['length']);

},'append':function(){
return _0x579143(this,arguments,function(_0x4be6a3){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x477b2a(this,_0x4be6a3)['appendChild'](_0x4be6a3);

});

},'prepend':function(){
return _0x579143(this,arguments,function(_0x564ad1){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x33e33d=_0x477b2a(this,_0x564ad1);
_0x33e33d['insertBefore'](_0x564ad1,_0x33e33d['firstChild']);

}
});

},'before':function(){
return _0x579143(this,arguments,function(_0x4edc35){
this['parentNode']&&this['parentNode']['insertBefore'](_0x4edc35,this);

});

},'after':function(){
return _0x579143(this,arguments,function(_0x38fb35){
this['parentNode']&&this['parentNode']['insertBefore'](_0x38fb35,this['nextSibling']);

});

},'empty':function(){
for(var _0x23e63a,_0x329b4f=0x0;
null!=(_0x23e63a=this[_0x329b4f]);
_0x329b4f++)0x1===_0x23e63a['nodeType']&&(_0xea63e3['cleanData'](_0x2d3a88(_0x23e63a,!0x1)),_0x23e63a['textContent']='');
return this;

},'clone':function(_0x33b64a,_0x19bf14){
return _0x33b64a=null!=_0x33b64a&&_0x33b64a,_0x19bf14=null==_0x19bf14?_0x33b64a:_0x19bf14,this['map'](function(){
return _0xea63e3['clone'](this,_0x33b64a,_0x19bf14);

});

},'html':function(_0x171318){
return _0x1254f8(this,function(_0x11f808){
var _0x1eea72=this[0x0]||{

},_0x2dea48=0x0,_0x35aaa6=this['length'];
if(void 0x0===_0x11f808&&0x1===_0x1eea72['nodeType'])return _0x1eea72['innerHTML'];
if('string'==typeof _0x11f808&&!_0x38d591['test'](_0x11f808)&&!_0x39d759[(_0x194255['exec'](_0x11f808)||['',''])[0x1]['toLowerCase']()]){
_0x11f808=_0xea63e3['htmlPrefilter'](_0x11f808);
try{
for(;
_0x2dea48<_0x35aaa6;
_0x2dea48++)_0x1eea72=this[_0x2dea48]||{

},0x1===_0x1eea72['nodeType']&&(_0xea63e3['cleanData'](_0x2d3a88(_0x1eea72,!0x1)),_0x1eea72['innerHTML']=_0x11f808);
_0x1eea72=0x0;

}catch(_0xf80df6){

}
}_0x1eea72&&this['empty']()['append'](_0x11f808);

},null,_0x171318,arguments['length']);

},'replaceWith':function(){
var _0x5d15ae=[];
return _0x579143(this,arguments,function(_0x10f52d){
var _0x1a3760=this['parentNode'];
0x0>_0xea63e3['inArray'](this,_0x5d15ae)&&(_0xea63e3['cleanData'](_0x2d3a88(this)),_0x1a3760&&_0x1a3760['replaceChild'](_0x10f52d,this));

},_0x5d15ae);

}
}),_0xea63e3['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x183b77,_0x5575a6){
_0xea63e3['fn'][_0x183b77]=function(_0x59ad66){
for(var _0x576b2e=[],_0x4f9de2=_0xea63e3(_0x59ad66),_0x1a43e1=_0x4f9de2['length']-0x1,_0x4a3e48=0x0;
_0x4a3e48<=_0x1a43e1;
_0x4a3e48++)_0x59ad66=_0x4a3e48===_0x1a43e1?this:this['clone'](!0x0),_0xea63e3(_0x4f9de2[_0x4a3e48])[_0x5575a6](_0x59ad66),_0x59fb9e['apply'](_0x576b2e,_0x59ad66['get']());
return this['pushStack'](_0x576b2e);

};

});
var _0x1a3202=/^margin/,_0x2c027f=RegExp('^('+_0x30e247+')(?!px)[a-z%]+$','i'),_0x52c327=function(_0x5cd909){
var _0x4efa2d=_0x5cd909['ownerDocument']['defaultView'];
return _0x4efa2d&&_0x4efa2d['opener']||(_0x4efa2d=_0x1869b6),_0x4efa2d['getComputedStyle'](_0x5cd909);

},_0xaf1bb8=function(){
if(_0x4705cf){
_0x4705cf['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x4705cf['innerHTML']='',_0x477171['appendChild'](_0xbe28c0);
var _0xe3196b=_0x1869b6['getComputedStyle'](_0x4705cf);
_0x448962='1%'!==_0xe3196b['top'],_0x43eb48='2px'===_0xe3196b['marginLeft'],_0x43f2dd='4px'===_0xe3196b['width'],_0x4705cf['style']['marginRight']='50%',_0x46e9e5='4px'===_0xe3196b['marginRight'],_0x477171['removeChild'](_0xbe28c0),_0x4705cf=null;

}
},_0x448962,_0x43f2dd,_0x46e9e5,_0x43eb48,_0xbe28c0=_0x241676['createElement']('div'),_0x4705cf=_0x241676['createElement']('div');
_0x4705cf['style']&&(_0x4705cf['style']['backgroundClip']='content-box',_0x4705cf['cloneNode'](!0x0)['style']['backgroundClip']='',_0x277b6f['clearCloneStyle']='content-box'===_0x4705cf['style']['backgroundClip'],_0xbe28c0['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0xbe28c0['appendChild'](_0x4705cf),_0xea63e3['extend'](_0x277b6f,{
'pixelPosition':function(){
return _0xaf1bb8(),_0x448962;

},'boxSizingReliable':function(){
return _0xaf1bb8(),_0x43f2dd;

},'pixelMarginRight':function(){
return _0xaf1bb8(),_0x46e9e5;

},'reliableMarginLeft':function(){
return _0xaf1bb8(),_0x43eb48;

}
})),!0x0;
var _0x27520e=/^(none|table(?!-c[ea]).+)/,_0x1e02b9=/^--/,_0x1d5a25={
'position':'absolute','visibility':'hidden','display':'block'
},_0x312465={
'letterSpacing':'0','fontWeight':'400'
},_0x57b2e=['Webkit','Moz','ms'],_0x6572cb=_0x241676['createElement']('div')['style'];
_0xea63e3['extend']({
'cssHooks':{
'opacity':{
'get':function(_0xf58d2c,_0x7d5eab){
if(_0x7d5eab){
var _0x1c55b4=_0x56ef89(_0xf58d2c,'opacity');
return''===_0x1c55b4?'1':_0x1c55b4;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x3d93aa,_0x58d7da,_0x17361e,_0x1bd8e0){
if(_0x3d93aa&&0x3!==_0x3d93aa['nodeType']&&0x8!==_0x3d93aa['nodeType']&&_0x3d93aa['style']){
var _0x438f20,_0x3d4fc3,_0x2c0e7f,_0x7abc7c=_0xea63e3['camelCase'](_0x58d7da),_0x150330=_0x1e02b9['test'](_0x58d7da),_0x2de584=_0x3d93aa['style'];
return _0x150330||(_0x58d7da=_0x5616f4(_0x7abc7c)),_0x2c0e7f=_0xea63e3['cssHooks'][_0x58d7da]||_0xea63e3['cssHooks'][_0x7abc7c],void 0x0===_0x17361e?_0x2c0e7f&&'get'in _0x2c0e7f&&void 0x0!==(_0x438f20=_0x2c0e7f['get'](_0x3d93aa,!0x1,_0x1bd8e0))?_0x438f20:_0x2de584[_0x58d7da]:(_0x3d4fc3=typeof _0x17361e,'string'===_0x3d4fc3&&(_0x438f20=_0x876d4c['exec'](_0x17361e))&&_0x438f20[0x1]&&(_0x17361e=_0x39bb67(_0x3d93aa,_0x58d7da,_0x438f20),_0x3d4fc3='number'),null!=_0x17361e&&_0x17361e===_0x17361e&&('number'===_0x3d4fc3&&(_0x17361e+=_0x438f20&&_0x438f20[0x3]||(_0xea63e3['cssNumber'][_0x7abc7c]?'':'px')),_0x277b6f['clearCloneStyle']||''!==_0x17361e||0x0!==_0x58d7da['indexOf']('background')||(_0x2de584[_0x58d7da]='inherit'),_0x2c0e7f&&'set'in _0x2c0e7f&&void 0x0===(_0x17361e=_0x2c0e7f['set'](_0x3d93aa,_0x17361e,_0x1bd8e0))||(_0x150330?_0x2de584['setProperty'](_0x58d7da,_0x17361e):_0x2de584[_0x58d7da]=_0x17361e)),void 0x0);

}
},'css':function(_0x1f9841,_0x3193b6,_0x826aed,_0xef9b0d){
var _0x4a4879,_0x556dd5,_0x39fc0c,_0xfad152=_0xea63e3['camelCase'](_0x3193b6);
return _0x1e02b9['test'](_0x3193b6)||(_0x3193b6=_0x5616f4(_0xfad152)),_0x39fc0c=_0xea63e3['cssHooks'][_0x3193b6]||_0xea63e3['cssHooks'][_0xfad152],_0x39fc0c&&'get'in _0x39fc0c&&(_0x4a4879=_0x39fc0c['get'](_0x1f9841,!0x0,_0x826aed)),void 0x0===_0x4a4879&&(_0x4a4879=_0x56ef89(_0x1f9841,_0x3193b6,_0xef9b0d)),'normal'===_0x4a4879&&_0x3193b6 in _0x312465&&(_0x4a4879=_0x312465[_0x3193b6]),''===_0x826aed||_0x826aed?(_0x556dd5=parseFloat(_0x4a4879),!0x0===_0x826aed||isFinite(_0x556dd5)?_0x556dd5||0x0:_0x4a4879):_0x4a4879;

}
}),_0xea63e3['each'](['height','width'],function(_0x330337,_0x23939a){
_0xea63e3['cssHooks'][_0x23939a]={
'get':function(_0x5488ac,_0x125471,_0x464f9d){
if(_0x125471)return!_0x27520e['test'](_0xea63e3['css'](_0x5488ac,'display'))||_0x5488ac['getClientRects']()['length']&&_0x5488ac['getBoundingClientRect']()['width']?_0x4832ce(_0x5488ac,_0x23939a,_0x464f9d):_0xb9b337(_0x5488ac,_0x1d5a25,function(){
return _0x4832ce(_0x5488ac,_0x23939a,_0x464f9d);

});

},'set':function(_0x146151,_0xd103e5,_0x223ca6){
var _0x4cd796,_0x4253d8=_0x223ca6&&_0x52c327(_0x146151);
return _0x223ca6=_0x223ca6&&_0x4c2d61(_0x146151,_0x23939a,_0x223ca6,'border-box'===_0xea63e3['css'](_0x146151,'boxSizing',!0x1,_0x4253d8),_0x4253d8),(_0x223ca6&&(_0x4cd796=_0x876d4c['exec'](_0xd103e5))&&'px'!==(_0x4cd796[0x3]||'px')&&(_0x146151['style'][_0x23939a]=_0xd103e5,_0xd103e5=_0xea63e3['css'](_0x146151,_0x23939a)),_0xe5ec0c(_0x146151,_0xd103e5,_0x223ca6));

}
};

}),_0xea63e3['cssHooks']['marginLeft']=_0xbdd24b(_0x277b6f['reliableMarginLeft'],function(_0x33c0ac,_0x47e896){
if(_0x47e896)return(parseFloat(_0x56ef89(_0x33c0ac,'marginLeft'))||_0x33c0ac['getBoundingClientRect']()['left']-_0xb9b337(_0x33c0ac,{
'marginLeft':0x0
},function(){
return _0x33c0ac['getBoundingClientRect']()['left'];

}))+'px';

}),_0xea63e3['each']({
'margin':'','padding':'','border':'Width'
},function(_0xd180d6,_0x3f4b73){
_0xea63e3['cssHooks'][_0xd180d6+_0x3f4b73]={
'expand':function(_0x44e5dc){
var _0x3e11c4=0x0,_0x2a149c={

};
for(_0x44e5dc='string'==typeof _0x44e5dc?_0x44e5dc['split']('\x20'):[_0x44e5dc];
0x4>_0x3e11c4;
_0x3e11c4++)_0x2a149c[_0xd180d6+_0x18e893[_0x3e11c4]+_0x3f4b73]=_0x44e5dc[_0x3e11c4]||_0x44e5dc[_0x3e11c4-0x2]||_0x44e5dc[0x0];
return _0x2a149c;

}
},_0x1a3202['test'](_0xd180d6)||(_0xea63e3['cssHooks'][_0xd180d6+_0x3f4b73]['set']=_0xe5ec0c);

}),_0xea63e3['fn']['extend']({
'css':function(_0x164ed7,_0x704aab){
return _0x1254f8(this,function(_0x11e0be,_0x1ac6c1,_0x46da06){
var _0xa0ad2d,_0xe93b04={

},_0x11848e=0x0;
if(Array['isArray'](_0x1ac6c1)){
_0x46da06=_0x52c327(_0x11e0be);
for(_0xa0ad2d=_0x1ac6c1['length'];
_0x11848e<_0xa0ad2d;
_0x11848e++)_0xe93b04[_0x1ac6c1[_0x11848e]]=_0xea63e3['css'](_0x11e0be,_0x1ac6c1[_0x11848e],!0x1,_0x46da06);
return _0xe93b04;

}return void 0x0!==_0x46da06?_0xea63e3['style'](_0x11e0be,_0x1ac6c1,_0x46da06):_0xea63e3['css'](_0x11e0be,_0x1ac6c1);

},_0x164ed7,_0x704aab,0x1<arguments['length']);

}
}),_0xea63e3['Tween']=_0x458d8f,_0x458d8f['prototype']={
'constructor':_0x458d8f,'init':function(_0x5b10f7,_0x15b846,_0x1233db,_0x47e99f,_0x112c35,_0x237b57){
this['elem']=_0x5b10f7,this['prop']=_0x1233db,this['easing']=_0x112c35||_0xea63e3['easing']['_default'],this['options']=_0x15b846,this['start']=this['now']=this['cur'](),this['end']=_0x47e99f,this['unit']=_0x237b57||(_0xea63e3['cssNumber'][_0x1233db]?'':'px');

},'cur':function(){
var _0x8b7041=_0x458d8f['propHooks'][this['prop']];
return _0x8b7041&&_0x8b7041['get']?_0x8b7041['get'](this):_0x458d8f['propHooks']['_default']['get'](this);

},'run':function(_0x6ad8e){
var _0x11931e,_0x5ecf8b=_0x458d8f['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x11931e=_0xea63e3['easing'][this['easing']](_0x6ad8e,this['options']['duration']*_0x6ad8e,0x0,0x1,this['options']['duration']):this['pos']=_0x11931e=_0x6ad8e,this['now']=(this['end']-this['start'])*_0x11931e+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x5ecf8b&&_0x5ecf8b['set']?_0x5ecf8b['set'](this):_0x458d8f['propHooks']['_default']['set'](this),this;

}
},_0x458d8f['prototype']['init']['prototype']=_0x458d8f['prototype'],_0x458d8f['propHooks']={
'_default':{
'get':function(_0x35ffb3){
var _0x4c4d75;
return 0x1!==_0x35ffb3['elem']['nodeType']||null!=_0x35ffb3['elem'][_0x35ffb3['prop']]&&null==_0x35ffb3['elem']['style'][_0x35ffb3['prop']]?_0x35ffb3['elem'][_0x35ffb3['prop']]:(_0x4c4d75=_0xea63e3['css'](_0x35ffb3['elem'],_0x35ffb3['prop'],''),_0x4c4d75&&'auto'!==_0x4c4d75?_0x4c4d75:0x0);

},'set':function(_0x1dade4){
_0xea63e3['fx']['step'][_0x1dade4['prop']]?_0xea63e3['fx']['step'][_0x1dade4['prop']](_0x1dade4):0x1!==_0x1dade4['elem']['nodeType']||null==_0x1dade4['elem']['style'][_0xea63e3['cssProps'][_0x1dade4['prop']]]&&!_0xea63e3['cssHooks'][_0x1dade4['prop']]?_0x1dade4['elem'][_0x1dade4['prop']]=_0x1dade4['now']:_0xea63e3['style'](_0x1dade4['elem'],_0x1dade4['prop'],_0x1dade4['now']+_0x1dade4['unit']);

}
}
},_0x458d8f['propHooks']['scrollTop']=_0x458d8f['propHooks']['scrollLeft']={
'set':function(_0x1b844){
_0x1b844['elem']['nodeType']&&_0x1b844['elem']['parentNode']&&(_0x1b844['elem'][_0x1b844['prop']]=_0x1b844['now']);

}
},_0xea63e3['easing']={
'linear':function(_0x5d22a0){
return _0x5d22a0;

},'swing':function(_0x37e0dc){
return 0.5-Math['cos'](_0x37e0dc*Math['PI'])/0x2;

},'_default':'swing'
},_0xea63e3['fx']=_0x458d8f['prototype']['init'],_0xea63e3['fx']['step']={

};
var _0x409297,_0x46ada5,_0x4319d9=/^(?:toggle|show|hide)$/,_0x443e1f=/queueHooks$/;
_0xea63e3['Animation']=_0xea63e3['extend'](_0x6d9808,{
'tweeners':{
'*':[function(_0x31417d,_0x1ec73a){
var _0x5d18ee=this['createTween'](_0x31417d,_0x1ec73a);
return _0x39bb67(_0x5d18ee['elem'],_0x31417d,_0x876d4c['exec'](_0x1ec73a),_0x5d18ee),_0x5d18ee;

}]
},'tweener':function(_0x3e5e63,_0x45796a){
_0xea63e3['isFunction'](_0x3e5e63)?(_0x45796a=_0x3e5e63,_0x3e5e63=['*']):_0x3e5e63=_0x3e5e63['match'](_0x483563);
for(var _0x1eef8a,_0xdbb659=0x0,_0x4efe33=_0x3e5e63['length'];
_0xdbb659<_0x4efe33;
_0xdbb659++)_0x1eef8a=_0x3e5e63[_0xdbb659],_0x6d9808['tweeners'][_0x1eef8a]=_0x6d9808['tweeners'][_0x1eef8a]||[],_0x6d9808['tweeners'][_0x1eef8a]['unshift'](_0x45796a);

},'prefilters':[function(_0x4a30b1,_0x5ce884,_0x2253b6){
var _0x4d146f,_0x209eee,_0x2faf1c,_0x476a56,_0x2fa972,_0x35a09a,_0x248c84,_0x1d0ad,_0x2d5ab9='width'in _0x5ce884||'height'in _0x5ce884,_0x28fb95=this,_0x34075f={

},_0x68fd33=_0x4a30b1['style'],_0x14dd80=_0x4a30b1['nodeType']&&_0x5aebed(_0x4a30b1),_0x50d275=_0xf08fec['get'](_0x4a30b1,'fxshow');
_0x2253b6['queue']||(_0x476a56=_0xea63e3['_queueHooks'](_0x4a30b1,'fx'),null==_0x476a56['unqueued']&&(_0x476a56['unqueued']=0x0,_0x2fa972=_0x476a56['empty']['fire'],_0x476a56['empty']['fire']=function(){
_0x476a56['unqueued']||_0x2fa972();

}),_0x476a56['unqueued']++,_0x28fb95['always'](function(){
_0x28fb95['always'](function(){
_0x476a56['unqueued']--,_0xea63e3['queue'](_0x4a30b1,'fx')['length']||_0x476a56['empty']['fire']();

});

}));
for(_0x4d146f in _0x5ce884)if(_0x209eee=_0x5ce884[_0x4d146f],_0x4319d9['test'](_0x209eee)){
if(delete _0x5ce884[_0x4d146f],_0x2faf1c=_0x2faf1c||'toggle'===_0x209eee,_0x209eee===(_0x14dd80?'hide':'show')){
if('show'!==_0x209eee||!_0x50d275||void 0x0===_0x50d275[_0x4d146f])continue;
_0x14dd80=!0x0;

}_0x34075f[_0x4d146f]=_0x50d275&&_0x50d275[_0x4d146f]||_0xea63e3['style'](_0x4a30b1,_0x4d146f);

}if(_0x35a09a=!_0xea63e3['isEmptyObject'](_0x5ce884),_0x35a09a||!_0xea63e3['isEmptyObject'](_0x34075f)){
for(_0x4d146f in(_0x2d5ab9&&0x1===_0x4a30b1['nodeType']&&(_0x2253b6['overflow']=[_0x68fd33['overflow'],_0x68fd33['overflowX'],_0x68fd33['overflowY']],_0x248c84=_0x50d275&&_0x50d275['display'],null==_0x248c84&&(_0x248c84=_0xf08fec['get'](_0x4a30b1,'display')),_0x1d0ad=_0xea63e3['css'](_0x4a30b1,'display'),'none'===_0x1d0ad&&(_0x248c84?_0x1d0ad=_0x248c84:(_0x47f496([_0x4a30b1],!0x0),_0x248c84=_0x4a30b1['style']['display']||_0x248c84,_0x1d0ad=_0xea63e3['css'](_0x4a30b1,'display'),_0x47f496([_0x4a30b1]))),('inline'===_0x1d0ad||'inline-block'===_0x1d0ad&&null!=_0x248c84)&&'none'===_0xea63e3['css'](_0x4a30b1,'float')&&(_0x35a09a||(_0x28fb95['done'](function(){
_0x68fd33['display']=_0x248c84;

}),null==_0x248c84&&(_0x1d0ad=_0x68fd33['display'],_0x248c84='none'===_0x1d0ad?'':_0x1d0ad)),_0x68fd33['display']='inline-block')),_0x2253b6['overflow']&&(_0x68fd33['overflow']='hidden',_0x28fb95['always'](function(){
_0x68fd33['overflow']=_0x2253b6['overflow'][0x0],_0x68fd33['overflowX']=_0x2253b6['overflow'][0x1],_0x68fd33['overflowY']=_0x2253b6['overflow'][0x2];

})),_0x35a09a=!0x1,_0x34075f))_0x35a09a||(_0x50d275?'hidden'in _0x50d275&&(_0x14dd80=_0x50d275['hidden']):_0x50d275=_0xf08fec['access'](_0x4a30b1,'fxshow',{
'display':_0x248c84
}),_0x2faf1c&&(_0x50d275['hidden']=!_0x14dd80),_0x14dd80&&_0x47f496([_0x4a30b1],!0x0),_0x28fb95['done'](function(){
_0x14dd80||_0x47f496([_0x4a30b1]),_0xf08fec['remove'](_0x4a30b1,'fxshow');
for(_0x4d146f in _0x34075f)_0xea63e3['style'](_0x4a30b1,_0x4d146f,_0x34075f[_0x4d146f]);

})),_0x35a09a=_0x3568e8(_0x14dd80?_0x50d275[_0x4d146f]:0x0,_0x4d146f,_0x28fb95),_0x4d146f in _0x50d275||(_0x50d275[_0x4d146f]=_0x35a09a['start'],_0x14dd80&&(_0x35a09a['end']=_0x35a09a['start'],_0x35a09a['start']=0x0));

}
}],'prefilter':function(_0x534fa6,_0x3d530d){
_0x3d530d?_0x6d9808['prefilters']['unshift'](_0x534fa6):_0x6d9808['prefilters']['push'](_0x534fa6);

}
}),_0xea63e3['speed']=function(_0x502d11,_0x5ad06c,_0x5db37a){
var _0x2a23bc=_0x502d11&&'object'==typeof _0x502d11?_0xea63e3['extend']({

},_0x502d11):{
'complete':_0x5db37a||!_0x5db37a&&_0x5ad06c||_0xea63e3['isFunction'](_0x502d11)&&_0x502d11,'duration':_0x502d11,'easing':_0x5db37a&&_0x5ad06c||_0x5ad06c&&!_0xea63e3['isFunction'](_0x5ad06c)&&_0x5ad06c
};
return _0xea63e3['fx']['off']?_0x2a23bc['duration']=0x0:'number'!=typeof _0x2a23bc['duration']&&(_0x2a23bc['duration']in _0xea63e3['fx']['speeds']?_0x2a23bc['duration']=_0xea63e3['fx']['speeds'][_0x2a23bc['duration']]:_0x2a23bc['duration']=_0xea63e3['fx']['speeds']['_default']),null!=_0x2a23bc['queue']&&!0x0!==_0x2a23bc['queue']||(_0x2a23bc['queue']='fx'),_0x2a23bc['old']=_0x2a23bc['complete'],_0x2a23bc['complete']=function(){
_0xea63e3['isFunction'](_0x2a23bc['old'])&&_0x2a23bc['old']['call'](this),_0x2a23bc['queue']&&_0xea63e3['dequeue'](this,_0x2a23bc['queue']);

},_0x2a23bc;

},_0xea63e3['fn']['extend']({
'fadeTo':function(_0x5d2eae,_0x434e6f,_0x597872,_0x3a211e){
return this['filter'](_0x5aebed)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x434e6f
},_0x5d2eae,_0x597872,_0x3a211e);

},'animate':function(_0x1614e5,_0x3586cb,_0x48e253,_0x30cf18){
var _0x3f9b3e=_0xea63e3['isEmptyObject'](_0x1614e5),_0x2c695b=_0xea63e3['speed'](_0x3586cb,_0x48e253,_0x30cf18);
return _0x3586cb=function(){
var _0x29262a=_0x6d9808(this,_0xea63e3['extend']({

},_0x1614e5),_0x2c695b);
(_0x3f9b3e||_0xf08fec['get'](this,'finish'))&&_0x29262a['stop'](!0x0);

},(_0x3586cb['finish']=_0x3586cb,_0x3f9b3e||!0x1===_0x2c695b['queue']?this['each'](_0x3586cb):this['queue'](_0x2c695b['queue'],_0x3586cb));

},'stop':function(_0x2cf442,_0x5711f8,_0xb5e055){
var _0x12571a=function(_0x4dfd6c){
var _0x4fd81a=_0x4dfd6c['stop'];
delete _0x4dfd6c['stop'],_0x4fd81a(_0xb5e055);

};
return'string'!=typeof _0x2cf442&&(_0xb5e055=_0x5711f8,_0x5711f8=_0x2cf442,_0x2cf442=void 0x0),_0x5711f8&&!0x1!==_0x2cf442&&this['queue'](_0x2cf442||'fx',[]),this['each'](function(){
var _0x59cb78=!0x0,_0x371416=null!=_0x2cf442&&_0x2cf442+'queueHooks',_0x4deb9f=_0xea63e3['timers'],_0x577ba4=_0xf08fec['get'](this);
if(_0x371416)_0x577ba4[_0x371416]&&_0x577ba4[_0x371416]['stop']&&_0x12571a(_0x577ba4[_0x371416]);
else{
for(_0x371416 in _0x577ba4)_0x577ba4[_0x371416]&&_0x577ba4[_0x371416]['stop']&&_0x443e1f['test'](_0x371416)&&_0x12571a(_0x577ba4[_0x371416]);

}for(_0x371416=_0x4deb9f['length'];
_0x371416--;
)_0x4deb9f[_0x371416]['elem']!==this||null!=_0x2cf442&&_0x4deb9f[_0x371416]['queue']!==_0x2cf442||(_0x4deb9f[_0x371416]['anim']['stop'](_0xb5e055),_0x59cb78=!0x1,_0x4deb9f['splice'](_0x371416,0x1));
!_0x59cb78&&_0xb5e055||_0xea63e3['dequeue'](this,_0x2cf442);

});

},'finish':function(_0x592d29){
return!0x1!==_0x592d29&&(_0x592d29=_0x592d29||'fx'),this['each'](function(){
var _0x4a593a,_0x175439=_0xf08fec['get'](this),_0x4b8487=_0x175439[_0x592d29+'queue'];
_0x4a593a=_0x175439[_0x592d29+'queueHooks'];
var _0x5d8e87=_0xea63e3['timers'],_0x504771=_0x4b8487?_0x4b8487['length']:0x0;
_0x175439['finish']=!0x0,_0xea63e3['queue'](this,_0x592d29,[]),_0x4a593a&&_0x4a593a['stop']&&_0x4a593a['stop']['call'](this,!0x0);
for(_0x4a593a=_0x5d8e87['length'];
_0x4a593a--;
)_0x5d8e87[_0x4a593a]['elem']===this&&_0x5d8e87[_0x4a593a]['queue']===_0x592d29&&(_0x5d8e87[_0x4a593a]['anim']['stop'](!0x0),_0x5d8e87['splice'](_0x4a593a,0x1));
for(_0x4a593a=0x0;
_0x4a593a<_0x504771;
_0x4a593a++)_0x4b8487[_0x4a593a]&&_0x4b8487[_0x4a593a]['finish']&&_0x4b8487[_0x4a593a]['finish']['call'](this);
delete _0x175439['finish'];

});

}
}),_0xea63e3['each'](['toggle','show','hide'],function(_0x5ad01a,_0x107e3b){
var _0x3ae71d=_0xea63e3['fn'][_0x107e3b];
_0xea63e3['fn'][_0x107e3b]=function(_0xfac74a,_0x287e15,_0x392521){
return null==_0xfac74a||'boolean'==typeof _0xfac74a?_0x3ae71d['apply'](this,arguments):this['animate'](_0x9fb5a9(_0x107e3b,!0x0),_0xfac74a,_0x287e15,_0x392521);

};

}),_0xea63e3['each']({
'slideDown':_0x9fb5a9('show'),'slideUp':_0x9fb5a9('hide'),'slideToggle':_0x9fb5a9('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x41e511,_0x7e245c){
_0xea63e3['fn'][_0x41e511]=function(_0xb997d6,_0x390cf3,_0x134571){
return this['animate'](_0x7e245c,_0xb997d6,_0x390cf3,_0x134571);

};

}),_0xea63e3['timers']=[],_0xea63e3['fx']['tick']=function(){
var _0x5def7e,_0x1f74b6=0x0,_0x2cd83b=_0xea63e3['timers'];
for(_0x409297=_0xea63e3['now']();
_0x1f74b6<_0x2cd83b['length'];
_0x1f74b6++)_0x5def7e=_0x2cd83b[_0x1f74b6],_0x5def7e()||_0x2cd83b[_0x1f74b6]!==_0x5def7e||_0x2cd83b['splice'](_0x1f74b6--,0x1);
_0x2cd83b['length']||_0xea63e3['fx']['stop'](),_0x409297=void 0x0;

},_0xea63e3['fx']['timer']=function(_0x511bb1){
_0xea63e3['timers']['push'](_0x511bb1),_0xea63e3['fx']['start']();

},_0xea63e3['fx']['interval']=0xd,_0xea63e3['fx']['start']=function(){
_0x46ada5||(_0x46ada5=!0x0,_0x54322d());

},_0xea63e3['fx']['stop']=function(){
_0x46ada5=null;

},_0xea63e3['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0xea63e3['fn']['delay']=function(_0x32639e,_0x4f0111){
return _0x32639e=_0xea63e3['fx']?_0xea63e3['fx']['speeds'][_0x32639e]||_0x32639e:_0x32639e,_0x4f0111=_0x4f0111||'fx',this['queue'](_0x4f0111,function(_0x30c5e5,_0x15b72a){
var _0x35cb42=_0x1869b6['setTimeout'](_0x30c5e5,_0x32639e);
_0x15b72a['stop']=function(){
_0x1869b6['clearTimeout'](_0x35cb42);

};

});

};
var _0x260fe6=_0x241676['createElement']('input'),_0x3cf00a=_0x241676['createElement']('select')['appendChild'](_0x241676['createElement']('option'));
_0x260fe6['type']='checkbox',_0x277b6f['checkOn']=''!==_0x260fe6['value'],_0x277b6f['optSelected']=_0x3cf00a['selected'],_0x260fe6=_0x241676['createElement']('input'),_0x260fe6['value']='t',_0x260fe6['type']='radio',_0x277b6f['radioValue']='t'===_0x260fe6['value'];
var _0x265ea3,_0x5835c9=_0xea63e3['expr']['attrHandle'];
_0xea63e3['fn']['extend']({
'attr':function(_0x1d1048,_0x5257ef){
return _0x1254f8(this,_0xea63e3['attr'],_0x1d1048,_0x5257ef,0x1<arguments['length']);

},'removeAttr':function(_0xd2e11){
return this['each'](function(){
_0xea63e3['removeAttr'](this,_0xd2e11);

});

}
}),_0xea63e3['extend']({
'attr':function(_0x24a35d,_0x4283c6,_0x1a974b){
var _0x3fcea9,_0xba2309,_0x3569f3=_0x24a35d['nodeType'];
if(0x3!==_0x3569f3&&0x8!==_0x3569f3&&0x2!==_0x3569f3)return'undefined'==typeof _0x24a35d['getAttribute']?_0xea63e3['prop'](_0x24a35d,_0x4283c6,_0x1a974b):(0x1===_0x3569f3&&_0xea63e3['isXMLDoc'](_0x24a35d)||(_0xba2309=_0xea63e3['attrHooks'][_0x4283c6['toLowerCase']()]||(_0xea63e3['expr']['match']['bool']['test'](_0x4283c6)?_0x265ea3:void 0x0)),void 0x0!==_0x1a974b?null===_0x1a974b?void _0xea63e3['removeAttr'](_0x24a35d,_0x4283c6):_0xba2309&&'set'in _0xba2309&&void 0x0!==(_0x3fcea9=_0xba2309['set'](_0x24a35d,_0x1a974b,_0x4283c6))?_0x3fcea9:(_0x24a35d['setAttribute'](_0x4283c6,_0x1a974b+''),_0x1a974b):_0xba2309&&'get'in _0xba2309&&null!==(_0x3fcea9=_0xba2309['get'](_0x24a35d,_0x4283c6))?_0x3fcea9:(_0x3fcea9=_0xea63e3['find']['attr'](_0x24a35d,_0x4283c6),null==_0x3fcea9?void 0x0:_0x3fcea9));

},'attrHooks':{
'type':{
'set':function(_0x123356,_0x1f8404){
if(!_0x277b6f['radioValue']&&'radio'===_0x1f8404&&_0x19eb27(_0x123356,'input')){
var _0x4cf6c3=_0x123356['value'];
return _0x123356['setAttribute']('type',_0x1f8404),_0x4cf6c3&&(_0x123356['value']=_0x4cf6c3),_0x1f8404;

}
}
}
},'removeAttr':function(_0x55a437,_0x51c590){
var _0x437121,_0x4c0147=0x0,_0x5f5be1=_0x51c590&&_0x51c590['match'](_0x483563);
if(_0x5f5be1&&0x1===_0x55a437['nodeType']){
for(;
_0x437121=_0x5f5be1[_0x4c0147++];
)_0x55a437['removeAttribute'](_0x437121);

}
}
}),_0x265ea3={
'set':function(_0xc8d068,_0x52e4da,_0x27ad5c){
return!0x1===_0x52e4da?_0xea63e3['removeAttr'](_0xc8d068,_0x27ad5c):_0xc8d068['setAttribute'](_0x27ad5c,_0x27ad5c),_0x27ad5c;

}
},_0xea63e3['each'](_0xea63e3['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x47bf64,_0x19cc1e){
var _0x3db750=_0x5835c9[_0x19cc1e]||_0xea63e3['find']['attr'];
_0x5835c9[_0x19cc1e]=function(_0x2e905e,_0x527dbe,_0x28f066){
var _0x4eec58,_0x5788d1,_0x4d7abe=_0x527dbe['toLowerCase']();
return _0x28f066||(_0x5788d1=_0x5835c9[_0x4d7abe],_0x5835c9[_0x4d7abe]=_0x4eec58,_0x4eec58=null!=_0x3db750(_0x2e905e,_0x527dbe,_0x28f066)?_0x4d7abe:null,_0x5835c9[_0x4d7abe]=_0x5788d1),_0x4eec58;

};

});
var _0x1796f1=/^(?:input|select|textarea|button)$/i,_0x445ef6=/^(?:a|area)$/i;
_0xea63e3['fn']['extend']({
'prop':function(_0x4794b2,_0x53a853){
return _0x1254f8(this,_0xea63e3['prop'],_0x4794b2,_0x53a853,0x1<arguments['length']);

},'removeProp':function(_0x3816bf){
return this['each'](function(){
delete this[_0xea63e3['propFix'][_0x3816bf]||_0x3816bf];

});

}
}),_0xea63e3['extend']({
'prop':function(_0x2a4924,_0x3671db,_0x29efc3){
var _0xc5a2b3,_0x574aff,_0x44f176=_0x2a4924['nodeType'];
if(0x3!==_0x44f176&&0x8!==_0x44f176&&0x2!==_0x44f176)return 0x1===_0x44f176&&_0xea63e3['isXMLDoc'](_0x2a4924)||(_0x3671db=_0xea63e3['propFix'][_0x3671db]||_0x3671db,_0x574aff=_0xea63e3['propHooks'][_0x3671db]),void 0x0!==_0x29efc3?_0x574aff&&'set'in _0x574aff&&void 0x0!==(_0xc5a2b3=_0x574aff['set'](_0x2a4924,_0x29efc3,_0x3671db))?_0xc5a2b3:_0x2a4924[_0x3671db]=_0x29efc3:_0x574aff&&'get'in _0x574aff&&null!==(_0xc5a2b3=_0x574aff['get'](_0x2a4924,_0x3671db))?_0xc5a2b3:_0x2a4924[_0x3671db];

},'propHooks':{
'tabIndex':{
'get':function(_0x3db39b){
var _0x594c0d=_0xea63e3['find']['attr'](_0x3db39b,'tabindex');
return _0x594c0d?parseInt(_0x594c0d,0xa):_0x1796f1['test'](_0x3db39b['nodeName'])||_0x445ef6['test'](_0x3db39b['nodeName'])&&_0x3db39b['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x277b6f['optSelected']||(_0xea63e3['propHooks']['selected']={
'get':function(_0x320085){
return _0x320085=_0x320085['parentNode'],(_0x320085&&_0x320085['parentNode']&&_0x320085['parentNode']['selectedIndex'],null);

},'set':function(_0x570cb9){
_0x570cb9=_0x570cb9['parentNode'],_0x570cb9&&(_0x570cb9['selectedIndex'],_0x570cb9['parentNode']&&_0x570cb9['parentNode']['selectedIndex']);

}
}),_0xea63e3['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0xea63e3['propFix'][this['toLowerCase']()]=this;

}),_0xea63e3['fn']['extend']({
'addClass':function(_0x28a8bf){
var _0x27df6e,_0xe08f11,_0x142283,_0x138622,_0x4295a3,_0x13f064,_0x1667b6=0x0;
if(_0xea63e3['isFunction'](_0x28a8bf))return this['each'](function(_0x3910b1){
_0xea63e3(this)['addClass'](_0x28a8bf['call'](this,_0x3910b1,_0x455faa(this)));

});
if('string'==typeof _0x28a8bf&&_0x28a8bf){
for(_0x27df6e=_0x28a8bf['match'](_0x483563)||[];
_0xe08f11=this[_0x1667b6++];
)if(_0x138622=_0x455faa(_0xe08f11),_0x142283=0x1===_0xe08f11['nodeType']&&'\x20'+_0x9e1dda(_0x138622)+'\x20'){
for(_0x13f064=0x0;
_0x4295a3=_0x27df6e[_0x13f064++];
)0x0>_0x142283['indexOf']('\x20'+_0x4295a3+'\x20')&&(_0x142283+=_0x4295a3+'\x20');
_0x142283=_0x9e1dda(_0x142283),_0x138622!==_0x142283&&_0xe08f11['setAttribute']('class',_0x142283);

}
}return this;

},'removeClass':function(_0x32e450){
var _0x41e702,_0x5b2a63,_0x34fa54,_0x4241c3,_0x1411ca,_0x184f44,_0xcc9f76=0x0;
if(_0xea63e3['isFunction'](_0x32e450))return this['each'](function(_0x1dee27){
_0xea63e3(this)['removeClass'](_0x32e450['call'](this,_0x1dee27,_0x455faa(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x32e450&&_0x32e450){
for(_0x41e702=_0x32e450['match'](_0x483563)||[];
_0x5b2a63=this[_0xcc9f76++];
)if(_0x4241c3=_0x455faa(_0x5b2a63),_0x34fa54=0x1===_0x5b2a63['nodeType']&&'\x20'+_0x9e1dda(_0x4241c3)+'\x20'){
for(_0x184f44=0x0;
_0x1411ca=_0x41e702[_0x184f44++];
)for(;
-0x1<_0x34fa54['indexOf']('\x20'+_0x1411ca+'\x20');
)_0x34fa54=_0x34fa54['replace']('\x20'+_0x1411ca+'\x20','\x20');
_0x34fa54=_0x9e1dda(_0x34fa54),_0x4241c3!==_0x34fa54&&_0x5b2a63['setAttribute']('class',_0x34fa54);

}
}return this;

},'toggleClass':function(_0x133b9b,_0x5e7f7f){
var _0x460fbe=typeof _0x133b9b;
return'boolean'==typeof _0x5e7f7f&&'string'===_0x460fbe?_0x5e7f7f?this['addClass'](_0x133b9b):this['removeClass'](_0x133b9b):_0xea63e3['isFunction'](_0x133b9b)?this['each'](function(_0x3289a4){
_0xea63e3(this)['toggleClass'](_0x133b9b['call'](this,_0x3289a4,_0x455faa(this),_0x5e7f7f),_0x5e7f7f);

}):this['each'](function(){
var _0x3f498c,_0x269a9b,_0x59564a,_0x2a5b8d;
if('string'===_0x460fbe){
_0x269a9b=0x0,_0x59564a=_0xea63e3(this);
for(_0x2a5b8d=_0x133b9b['match'](_0x483563)||[];
_0x3f498c=_0x2a5b8d[_0x269a9b++];
)_0x59564a['hasClass'](_0x3f498c)?_0x59564a['removeClass'](_0x3f498c):_0x59564a['addClass'](_0x3f498c);

}else void 0x0!==_0x133b9b&&'boolean'!==_0x460fbe||(_0x3f498c=_0x455faa(this),_0x3f498c&&_0xf08fec['set'](this,'__className__',_0x3f498c),this['setAttribute']&&this['setAttribute']('class',_0x3f498c||!0x1===_0x133b9b?'':_0xf08fec['get'](this,'__className__')||''));

});

},'hasClass':function(_0x126346){
var _0x339c74,_0x4b9013=0x0;
for(_0x126346='\x20'+_0x126346+'\x20';
_0x339c74=this[_0x4b9013++];
)if(0x1===_0x339c74['nodeType']&&-0x1<('\x20'+_0x9e1dda(_0x455faa(_0x339c74))+'\x20')['indexOf'](_0x126346))return!0x0;
return!0x1;

}
});
var _0x4a0a20=/\r/g;
_0xea63e3['fn']['extend']({
'val':function(_0x4cca0d){
var _0x2f0a47,_0x39e732,_0x49ea96,_0x3f93d7=this[0x0];
if(arguments['length'])return _0x49ea96=_0xea63e3['isFunction'](_0x4cca0d),this['each'](function(_0x235569){
var _0x2d4bcd;
0x1===this['nodeType']&&(_0x2d4bcd=_0x49ea96?_0x4cca0d['call'](this,_0x235569,_0xea63e3(this)['val']()):_0x4cca0d,null==_0x2d4bcd?_0x2d4bcd='':'number'==typeof _0x2d4bcd?_0x2d4bcd+='':Array['isArray'](_0x2d4bcd)&&(_0x2d4bcd=_0xea63e3['map'](_0x2d4bcd,function(_0x3e31ba){
return null==_0x3e31ba?'':_0x3e31ba+'';

})),_0x2f0a47=_0xea63e3['valHooks'][this['type']]||_0xea63e3['valHooks'][this['nodeName']['toLowerCase']()],_0x2f0a47&&'set'in _0x2f0a47&&void 0x0!==_0x2f0a47['set'](this,_0x2d4bcd,'value')||(this['value']=_0x2d4bcd));

});
if(_0x3f93d7)return _0x2f0a47=_0xea63e3['valHooks'][_0x3f93d7['type']]||_0xea63e3['valHooks'][_0x3f93d7['nodeName']['toLowerCase']()],_0x2f0a47&&'get'in _0x2f0a47&&void 0x0!==(_0x39e732=_0x2f0a47['get'](_0x3f93d7,'value'))?_0x39e732:(_0x39e732=_0x3f93d7['value'],'string'==typeof _0x39e732?_0x39e732['replace'](_0x4a0a20,''):null==_0x39e732?'':_0x39e732);

}
}),_0xea63e3['extend']({
'valHooks':{
'option':{
'get':function(_0x293903){
var _0x5779a2=_0xea63e3['find']['attr'](_0x293903,'value');
return null!=_0x5779a2?_0x5779a2:_0x9e1dda(_0xea63e3['text'](_0x293903));

}
},'select':{
'get':function(_0x1932de){
var _0x1088c4,_0x2ce7ab,_0x3aff71=_0x1932de['options'],_0xc25b5d=_0x1932de['selectedIndex'],_0x4df537='select-one'===_0x1932de['type'],_0x1ad98f=_0x4df537?null:[],_0x1ebd5b=_0x4df537?_0xc25b5d+0x1:_0x3aff71['length'];
for(_0x2ce7ab=0x0>_0xc25b5d?_0x1ebd5b:_0x4df537?_0xc25b5d:0x0;
_0x2ce7ab<_0x1ebd5b;
_0x2ce7ab++)if(_0x1088c4=_0x3aff71[_0x2ce7ab],(_0x1088c4['selected']||_0x2ce7ab===_0xc25b5d)&&!_0x1088c4['disabled']&&(!_0x1088c4['parentNode']['disabled']||!_0x19eb27(_0x1088c4['parentNode'],'optgroup'))){
if(_0x1932de=_0xea63e3(_0x1088c4)['val'](),_0x4df537)return _0x1932de;
_0x1ad98f['push'](_0x1932de);

}return _0x1ad98f;

},'set':function(_0x2a66f1,_0x436c83){
for(var _0xcd625,_0x503d1c,_0xf6b9a5=_0x2a66f1['options'],_0x500ce5=_0xea63e3['makeArray'](_0x436c83),_0x5b897f=_0xf6b9a5['length'];
_0x5b897f--;
)_0x503d1c=_0xf6b9a5[_0x5b897f],(_0x503d1c['selected']=-0x1<_0xea63e3['inArray'](_0xea63e3['valHooks']['option']['get'](_0x503d1c),_0x500ce5))&&(_0xcd625=!0x0);
return _0xcd625||(_0x2a66f1['selectedIndex']=-0x1),_0x500ce5;

}
}
}
}),_0xea63e3['each'](['radio','checkbox'],function(){
_0xea63e3['valHooks'][this]={
'set':function(_0x3cddf0,_0x20f5d3){
if(Array['isArray'](_0x20f5d3))return _0x3cddf0['checked']=-0x1<_0xea63e3['inArray'](_0xea63e3(_0x3cddf0)['val'](),_0x20f5d3);

}
},_0x277b6f['checkOn']||(_0xea63e3['valHooks'][this]['get']=function(_0x58c374){
return null===_0x58c374['getAttribute']('value')?'on':_0x58c374['value'];

});

});
var _0x460447=/^(?:focusinfocus|focusoutblur)$/;
_0xea63e3['extend'](_0xea63e3['event'],{
'trigger':function(_0x3f6ab0,_0x2695f6,_0x341fa6,_0x123b4c){
var _0x5119ba,_0x54bb1c,_0x44cfc0,_0x4505ed,_0x3b0549,_0x311fad,_0x4a97c7,_0x2492b6=[_0x341fa6||_0x241676],_0x3f5f5e=_0x3cd84b['call'](_0x3f6ab0,'type')?_0x3f6ab0['type']:_0x3f6ab0;
_0x5119ba=_0x3cd84b['call'](_0x3f6ab0,'namespace')?_0x3f6ab0['namespace']['split']('.'):[];
if(_0x54bb1c=_0x44cfc0=_0x341fa6=_0x341fa6||_0x241676,0x3!==_0x341fa6['nodeType']&&0x8!==_0x341fa6['nodeType']&&!_0x460447['test'](_0x3f5f5e+_0xea63e3['event']['triggered'])&&(-0x1<_0x3f5f5e['indexOf']('.')&&(_0x5119ba=_0x3f5f5e['split']('.'),_0x3f5f5e=_0x5119ba['shift'](),_0x5119ba['sort']()),_0x3b0549=0x0>_0x3f5f5e['indexOf'](':')&&'on'+_0x3f5f5e,_0x3f6ab0=_0x3f6ab0[_0xea63e3['expando']]?_0x3f6ab0:new _0xea63e3['Event'](_0x3f5f5e,'object'==typeof _0x3f6ab0&&_0x3f6ab0),_0x3f6ab0['isTrigger']=_0x123b4c?0x2:0x3,_0x3f6ab0['namespace']=_0x5119ba['join']('.'),_0x3f6ab0['rnamespace']=_0x3f6ab0['namespace']?RegExp('(^|\x5c.)'+_0x5119ba['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x3f6ab0['result']=void 0x0,_0x3f6ab0['target']||(_0x3f6ab0['target']=_0x341fa6),_0x2695f6=null==_0x2695f6?[_0x3f6ab0]:_0xea63e3['makeArray'](_0x2695f6,[_0x3f6ab0]),_0x4a97c7=_0xea63e3['event']['special'][_0x3f5f5e]||{

},_0x123b4c||!_0x4a97c7['trigger']||!0x1!==_0x4a97c7['trigger']['apply'](_0x341fa6,_0x2695f6))){
if(!_0x123b4c&&!_0x4a97c7['noBubble']&&!_0xea63e3['isWindow'](_0x341fa6)){
_0x4505ed=_0x4a97c7['delegateType']||_0x3f5f5e;
for(_0x460447['test'](_0x4505ed+_0x3f5f5e)||(_0x54bb1c=_0x54bb1c['parentNode']);
_0x54bb1c;
_0x54bb1c=_0x54bb1c['parentNode'])_0x2492b6['push'](_0x54bb1c),_0x44cfc0=_0x54bb1c;
_0x44cfc0===(_0x341fa6['ownerDocument']||_0x241676)&&_0x2492b6['push'](_0x44cfc0['defaultView']||_0x44cfc0['parentWindow']||_0x1869b6);

}for(_0x5119ba=0x0;
(_0x54bb1c=_0x2492b6[_0x5119ba++])&&!_0x3f6ab0['isPropagationStopped']();
)_0x3f6ab0['type']=0x1<_0x5119ba?_0x4505ed:_0x4a97c7['bindType']||_0x3f5f5e,(_0x311fad=(_0xf08fec['get'](_0x54bb1c,'events')||{

})[_0x3f6ab0['type']]&&_0xf08fec['get'](_0x54bb1c,'handle'))&&_0x311fad['apply'](_0x54bb1c,_0x2695f6),(_0x311fad=_0x3b0549&&_0x54bb1c[_0x3b0549])&&_0x311fad['apply']&&_0xed8456(_0x54bb1c)&&(_0x3f6ab0['result']=_0x311fad['apply'](_0x54bb1c,_0x2695f6),!0x1===_0x3f6ab0['result']&&_0x3f6ab0['preventDefault']());
return _0x3f6ab0['type']=_0x3f5f5e,_0x123b4c||_0x3f6ab0['isDefaultPrevented']()||_0x4a97c7['_default']&&!0x1!==_0x4a97c7['_default']['apply'](_0x2492b6['pop'](),_0x2695f6)||!_0xed8456(_0x341fa6)||_0x3b0549&&_0xea63e3['isFunction'](_0x341fa6[_0x3f5f5e])&&!_0xea63e3['isWindow'](_0x341fa6)&&(_0x44cfc0=_0x341fa6[_0x3b0549],_0x44cfc0&&(_0x341fa6[_0x3b0549]=null),_0xea63e3['event']['triggered']=_0x3f5f5e,_0x341fa6[_0x3f5f5e](),_0xea63e3['event']['triggered']=void 0x0,_0x44cfc0&&(_0x341fa6[_0x3b0549]=_0x44cfc0)),_0x3f6ab0['result'];

}
},'simulate':function(_0x27fb42,_0x483195,_0x3b054f){
_0x27fb42=_0xea63e3['extend'](new _0xea63e3['Event'](),_0x3b054f,{
'type':_0x27fb42,'isSimulated':!0x0
}),_0xea63e3['event']['trigger'](_0x27fb42,null,_0x483195);

}
}),_0xea63e3['fn']['extend']({
'trigger':function(_0x42b0d,_0x2d802b){
return this['each'](function(){
_0xea63e3['event']['trigger'](_0x42b0d,_0x2d802b,this);

});

},'triggerHandler':function(_0x151656,_0x105fb2){
var _0xdbed36=this[0x0];
if(_0xdbed36)return _0xea63e3['event']['trigger'](_0x151656,_0x105fb2,_0xdbed36,!0x0);

}
}),_0xea63e3['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x2cec17,_0x3aa768){
_0xea63e3['fn'][_0x3aa768]=function(_0xa86f31,_0x587257){
return 0x0<arguments['length']?this['on'](_0x3aa768,null,_0xa86f31,_0x587257):this['trigger'](_0x3aa768);

};

}),_0xea63e3['fn']['extend']({
'hover':function(_0x489ddc,_0x5cc4b1){
return this['mouseenter'](_0x489ddc)['mouseleave'](_0x5cc4b1||_0x489ddc);

}
}),_0x277b6f['focusin']='onfocusin'in _0x1869b6,_0x277b6f['focusin']||_0xea63e3['each']({
'focus':'focusin','blur':'focusout'
},function(_0x53631e,_0x41c562){
var _0xba0c43=function(_0x14df66){
_0xea63e3['event']['simulate'](_0x41c562,_0x14df66['target'],_0xea63e3['event']['fix'](_0x14df66));

};
_0xea63e3['event']['special'][_0x41c562]={
'setup':function(){
var _0x119bb9=this['ownerDocument']||this,_0x2a174b=_0xf08fec['access'](_0x119bb9,_0x41c562);
_0x2a174b||_0x119bb9['addEventListener'](_0x53631e,_0xba0c43,!0x0),_0xf08fec['access'](_0x119bb9,_0x41c562,(_0x2a174b||0x0)+0x1);

},'teardown':function(){
var _0x2369cf=this['ownerDocument']||this,_0x3083c2=_0xf08fec['access'](_0x2369cf,_0x41c562)-0x1;
_0x3083c2?_0xf08fec['access'](_0x2369cf,_0x41c562,_0x3083c2):(_0x2369cf['removeEventListener'](_0x53631e,_0xba0c43,!0x0),_0xf08fec['remove'](_0x2369cf,_0x41c562));

}
};

});
var _0x450268=_0x1869b6['location'],_0x225c40=_0xea63e3['now'](),_0x1dd53b=/\?/;
_0xea63e3['parseXML']=function(_0x1ba10a){
var _0x2c51f9;
if(!_0x1ba10a||'string'!=typeof _0x1ba10a)return null;
try{
_0x2c51f9=new _0x1869b6['DOMParser']()['parseFromString'](_0x1ba10a,'text/xml');

}catch(_0x2e0031){
_0x2c51f9=void 0x0;

}return _0x2c51f9&&!_0x2c51f9['getElementsByTagName']('parsererror')['length']||_0xea63e3['error']('Invalid\x20XML:\x20'+_0x1ba10a),_0x2c51f9;

};
var _0x59f00b=/\[\]$/,_0x5dce24=/\r?\n/g,_0x3147d2=/^(?:submit|button|image|reset|file)$/i,_0x127913=/^(?:input|select|textarea|keygen)/i;
_0xea63e3['param']=function(_0x164fe6,_0x42b618){
var _0x719ac8,_0x80b751=[],_0xba3dc6=function(_0x566bfd,_0x2b1703){
var _0x57a4f8=_0xea63e3['isFunction'](_0x2b1703)?_0x2b1703():_0x2b1703;
_0x80b751[_0x80b751['length']]=encodeURIComponent(_0x566bfd)+'='+encodeURIComponent(null==_0x57a4f8?'':_0x57a4f8);

};
if(Array['isArray'](_0x164fe6)||_0x164fe6['jquery']&&!_0xea63e3['isPlainObject'](_0x164fe6))_0xea63e3['each'](_0x164fe6,function(){
_0xba3dc6(this['name'],this['value']);

});
else{
for(_0x719ac8 in _0x164fe6)_0x31f058(_0x719ac8,_0x164fe6[_0x719ac8],_0x42b618,_0xba3dc6);

}return _0x80b751['join']('&');

},_0xea63e3['fn']['extend']({
'serialize':function(){
return _0xea63e3['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x4d75bf=_0xea63e3['prop'](this,'elements');
return _0x4d75bf?_0xea63e3['makeArray'](_0x4d75bf):this;

})['filter'](function(){
var _0x1c1e68=this['type'];
return this['name']&&!_0xea63e3(this)['is'](':disabled')&&_0x127913['test'](this['nodeName'])&&!_0x3147d2['test'](_0x1c1e68)&&(this['checked']||!_0x17f1e6['test'](_0x1c1e68));

})['map'](function(_0x718c42,_0x3b900b){
var _0x1b835f=_0xea63e3(this)['val']();
return null==_0x1b835f?null:Array['isArray'](_0x1b835f)?_0xea63e3['map'](_0x1b835f,function(_0x38f67a){
return{
'name':_0x3b900b['name'],'value':_0x38f67a['replace'](_0x5dce24,'\x0d\x0a')
};

}):{
'name':_0x3b900b['name'],'value':_0x1b835f['replace'](_0x5dce24,'\x0d\x0a')
};

})['get']();

}
});
var _0x5c9b76=/%20/g,_0x10450b=/#.*$/,_0x2df199=/([?&])_=[^&]*/,_0x342eb6=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x4dc600=/^(?:GET|HEAD)$/,_0xa725c3=/^\/\//,_0xb96eb3={

},_0x554e04={

},_0xe74bf='*/'['concat']('*'),_0x14be72=_0x241676['createElement']('a');
_0x14be72['href']=_0x450268['href'],_0xea63e3['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x450268['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x450268['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0xe74bf,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0xea63e3['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x320b6c,_0x41b3b2){
return _0x41b3b2?_0x4c792d(_0x4c792d(_0x320b6c,_0xea63e3['ajaxSettings']),_0x41b3b2):_0x4c792d(_0xea63e3['ajaxSettings'],_0x320b6c);

},'ajaxPrefilter':_0x26e548(_0xb96eb3),'ajaxTransport':_0x26e548(_0x554e04),'ajax':function(_0x260bb7,_0x4a90a8){
function _0x47d8a3(_0x393881,_0x2ce5f2,_0x308d84,_0x2d4649){
var _0x805f50,_0x3b58fc,_0x243c29,_0xc7f1fb,_0x558ab7=_0x2ce5f2;
if(!_0x535a64){
_0x535a64=!0x0,_0x591534&&_0x1869b6['clearTimeout'](_0x591534),_0x1f0fb9=void 0x0,_0x4b5dab=_0x2d4649||'',_0x2fd177['readyState']=0x0<_0x393881?0x4:0x0,_0x2d4649=0xc8<=_0x393881&&0x12c>_0x393881||0x130===_0x393881;
if(_0x308d84){
_0x243c29=_0x5cdcc6;
for(var _0x5bf015=_0x2fd177,_0x4e1385,_0x3cc4f2,_0x303016,_0x5cd6cd,_0x201e81=_0x243c29['contents'],_0x21663d=_0x243c29['dataTypes'];
'*'===_0x21663d[0x0];
)_0x21663d['shift'](),void 0x0===_0x4e1385&&(_0x4e1385=_0x243c29['mimeType']||_0x5bf015['getResponseHeader']('Content-Type'));
if(_0x4e1385){
for(_0x3cc4f2 in _0x201e81)if(_0x201e81[_0x3cc4f2]&&_0x201e81[_0x3cc4f2]['test'](_0x4e1385)){
_0x21663d['unshift'](_0x3cc4f2);
break;

}
}if(_0x21663d[0x0]in _0x308d84)_0x303016=_0x21663d[0x0];
else{
for(_0x3cc4f2 in _0x308d84){
if(!_0x21663d[0x0]||_0x243c29['converters'][_0x3cc4f2+'\x20'+_0x21663d[0x0]]){
_0x303016=_0x3cc4f2;
break;

}_0x5cd6cd||(_0x5cd6cd=_0x3cc4f2);

}_0x303016=_0x303016||_0x5cd6cd;

}_0x243c29=_0x308d84=_0x303016?(_0x303016!==_0x21663d[0x0]&&_0x21663d['unshift'](_0x303016),_0x308d84[_0x303016]):void 0x0;

}var _0x4bec67;
_0x42a5e4:{
_0x308d84=_0x5cdcc6,_0x4e1385=_0x243c29,_0x3cc4f2=_0x2fd177,_0x303016=_0x2d4649;
var _0x4dd85c,_0x32d751,_0x7d60cb;
_0x243c29={

},_0x5bf015=_0x308d84['dataTypes']['slice']();
if(_0x5bf015[0x1]){
for(_0x4dd85c in _0x308d84['converters'])_0x243c29[_0x4dd85c['toLowerCase']()]=_0x308d84['converters'][_0x4dd85c];

}for(_0x5cd6cd=_0x5bf015['shift']();
_0x5cd6cd;
)if(_0x308d84['responseFields'][_0x5cd6cd]&&(_0x3cc4f2[_0x308d84['responseFields'][_0x5cd6cd]]=_0x4e1385),!_0x7d60cb&&_0x303016&&_0x308d84['dataFilter']&&(_0x4e1385=_0x308d84['dataFilter'](_0x4e1385,_0x308d84['dataType'])),_0x7d60cb=_0x5cd6cd,_0x5cd6cd=_0x5bf015['shift']()){
if('*'===_0x5cd6cd)_0x5cd6cd=_0x7d60cb;
else{
if('*'!==_0x7d60cb&&_0x7d60cb!==_0x5cd6cd){
if(_0x4dd85c=_0x243c29[_0x7d60cb+'\x20'+_0x5cd6cd]||_0x243c29['*\x20'+_0x5cd6cd],!_0x4dd85c){
for(_0x4bec67 in _0x243c29)if(_0x32d751=_0x4bec67['split']('\x20'),_0x32d751[0x1]===_0x5cd6cd&&(_0x4dd85c=_0x243c29[_0x7d60cb+'\x20'+_0x32d751[0x0]]||_0x243c29['*\x20'+_0x32d751[0x0]])){
!0x0===_0x4dd85c?_0x4dd85c=_0x243c29[_0x4bec67]:!0x0!==_0x243c29[_0x4bec67]&&(_0x5cd6cd=_0x32d751[0x0],_0x5bf015['unshift'](_0x32d751[0x1]));
break;

}
}if(!0x0!==_0x4dd85c){
if(_0x4dd85c&&_0x308d84['throws'])_0x4e1385=_0x4dd85c(_0x4e1385);
else try{
_0x4e1385=_0x4dd85c(_0x4e1385);

}catch(_0x4926c6){
_0x4bec67={
'state':'parsererror','error':_0x4dd85c?_0x4926c6:'No\x20conversion\x20from\x20'+_0x7d60cb+'\x20to\x20'+_0x5cd6cd
};
break _0x42a5e4;

}
}
}
}
}_0x4bec67={
'state':'success','data':_0x4e1385
};

}_0x243c29=_0x4bec67,_0x2d4649?(_0x5cdcc6['ifModified']&&(_0xc7f1fb=_0x2fd177['getResponseHeader']('Last-Modified'),_0xc7f1fb&&(_0xea63e3['lastModified'][_0x1ee1ac]=_0xc7f1fb),_0xc7f1fb=_0x2fd177['getResponseHeader']('etag'),_0xc7f1fb&&(_0xea63e3['etag'][_0x1ee1ac]=_0xc7f1fb)),0xcc===_0x393881||'HEAD'===_0x5cdcc6['type']?_0x558ab7='nocontent':0x130===_0x393881?_0x558ab7='notmodified':(_0x558ab7=_0x243c29['state'],_0x805f50=_0x243c29['data'],_0x3b58fc=_0x243c29['error'],_0x2d4649=!_0x3b58fc)):(_0x3b58fc=_0x558ab7,!_0x393881&&_0x558ab7||(_0x558ab7='error',0x0>_0x393881&&(_0x393881=0x0))),_0x2fd177['status']=_0x393881,_0x2fd177['statusText']=(_0x2ce5f2||_0x558ab7)+'',_0x2d4649?_0x1b0713['resolveWith'](_0x35e3bf,[_0x805f50,_0x558ab7,_0x2fd177]):_0x1b0713['rejectWith'](_0x35e3bf,[_0x2fd177,_0x558ab7,_0x3b58fc]),_0x2fd177['statusCode'](_0x577193),_0x577193=void 0x0,_0x2e5049&&_0x5ae064['trigger'](_0x2d4649?'ajaxSuccess':'ajaxError',[_0x2fd177,_0x5cdcc6,_0x2d4649?_0x805f50:_0x3b58fc]),_0xec8347['fireWith'](_0x35e3bf,[_0x2fd177,_0x558ab7]),_0x2e5049&&(_0x5ae064['trigger']('ajaxComplete',[_0x2fd177,_0x5cdcc6]),--_0xea63e3['active']||_0xea63e3['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x260bb7&&(_0x4a90a8=_0x260bb7,_0x260bb7=void 0x0),_0x4a90a8=_0x4a90a8||{

};
var _0x1f0fb9,_0x1ee1ac,_0x4b5dab,_0x3c9e94,_0x591534,_0x1406ad,_0x535a64,_0x2e5049,_0x4fa730,_0x4bce18,_0x5cdcc6=_0xea63e3['ajaxSetup']({

},_0x4a90a8),_0x35e3bf=_0x5cdcc6['context']||_0x5cdcc6,_0x5ae064=_0x5cdcc6['context']&&(_0x35e3bf['nodeType']||_0x35e3bf['jquery'])?_0xea63e3(_0x35e3bf):_0xea63e3['event'],_0x1b0713=_0xea63e3['Deferred'](),_0xec8347=_0xea63e3['Callbacks']('once\x20memory'),_0x577193=_0x5cdcc6['statusCode']||{

},_0x5f1f9d={

},_0x2c8a1c={

},_0x5a5f67='canceled',_0x2fd177={
'readyState':0x0,'getResponseHeader':function(_0x104334){
var _0x17b398;
if(_0x535a64){
if(!_0x3c9e94){
for(_0x3c9e94={

};
_0x17b398=_0x342eb6['exec'](_0x4b5dab);
)_0x3c9e94[_0x17b398[0x1]['toLowerCase']()]=_0x17b398[0x2];

}_0x17b398=_0x3c9e94[_0x104334['toLowerCase']()];

}return null==_0x17b398?null:_0x17b398;

},'getAllResponseHeaders':function(){
return _0x535a64?_0x4b5dab:null;

},'setRequestHeader':function(_0x50af14,_0x41df0a){
return null==_0x535a64&&(_0x50af14=_0x2c8a1c[_0x50af14['toLowerCase']()]=_0x2c8a1c[_0x50af14['toLowerCase']()]||_0x50af14,_0x5f1f9d[_0x50af14]=_0x41df0a),this;

},'overrideMimeType':function(_0xe2253){
return null==_0x535a64&&(_0x5cdcc6['mimeType']=_0xe2253),this;

},'statusCode':function(_0x2f41f4){
var _0x281a9f;
if(_0x2f41f4){
if(_0x535a64)_0x2fd177['always'](_0x2f41f4[_0x2fd177['status']]);
else{
for(_0x281a9f in _0x2f41f4)_0x577193[_0x281a9f]=[_0x577193[_0x281a9f],_0x2f41f4[_0x281a9f]];

}
}return this;

},'abort':function(_0x6e68e5){
return _0x6e68e5=_0x6e68e5||_0x5a5f67,(_0x1f0fb9&&_0x1f0fb9['abort'](_0x6e68e5),_0x47d8a3(0x0,_0x6e68e5),this);

}
};
if(_0x1b0713['promise'](_0x2fd177),_0x5cdcc6['url']=((_0x260bb7||_0x5cdcc6['url']||_0x450268['href'])+'')['replace'](_0xa725c3,_0x450268['protocol']+'//'),_0x5cdcc6['type']=_0x4a90a8['method']||_0x4a90a8['type']||_0x5cdcc6['method']||_0x5cdcc6['type'],_0x5cdcc6['dataTypes']=(_0x5cdcc6['dataType']||'*')['toLowerCase']()['match'](_0x483563)||[''],null==_0x5cdcc6['crossDomain']){
_0x1406ad=_0x241676['createElement']('a');
try{
_0x1406ad['href']=_0x5cdcc6['url'],_0x1406ad['href']=_0x1406ad['href'],_0x5cdcc6['crossDomain']=_0x14be72['protocol']+'//'+_0x14be72['host']!=_0x1406ad['protocol']+'//'+_0x1406ad['host'];

}catch(_0x4467a9){
_0x5cdcc6['crossDomain']=!0x0;

}
}if(_0x5cdcc6['data']&&_0x5cdcc6['processData']&&'string'!=typeof _0x5cdcc6['data']&&(_0x5cdcc6['data']=_0xea63e3['param'](_0x5cdcc6['data'],_0x5cdcc6['traditional'])),_0x2e2c2e(_0xb96eb3,_0x5cdcc6,_0x4a90a8,_0x2fd177),_0x535a64)return _0x2fd177;
(_0x2e5049=_0xea63e3['event']&&_0x5cdcc6['global'])&&0x0===_0xea63e3['active']++&&_0xea63e3['event']['trigger']('ajaxStart'),_0x5cdcc6['type']=_0x5cdcc6['type']['toUpperCase'](),_0x5cdcc6['hasContent']=!_0x4dc600['test'](_0x5cdcc6['type']),_0x1ee1ac=_0x5cdcc6['url']['replace'](_0x10450b,''),_0x5cdcc6['hasContent']?_0x5cdcc6['data']&&_0x5cdcc6['processData']&&0x0===(_0x5cdcc6['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x5cdcc6['data']=_0x5cdcc6['data']['replace'](_0x5c9b76,'+')):(_0x4bce18=_0x5cdcc6['url']['slice'](_0x1ee1ac['length']),_0x5cdcc6['data']&&(_0x1ee1ac+=(_0x1dd53b['test'](_0x1ee1ac)?'&':'?')+_0x5cdcc6['data'],delete _0x5cdcc6['data']),!0x1===_0x5cdcc6['cache']&&(_0x1ee1ac=_0x1ee1ac['replace'](_0x2df199,'$1'),_0x4bce18=(_0x1dd53b['test'](_0x1ee1ac)?'&':'?')+'_='+_0x225c40++ +_0x4bce18),_0x5cdcc6['url']=_0x1ee1ac+_0x4bce18),_0x5cdcc6['ifModified']&&(_0xea63e3['lastModified'][_0x1ee1ac]&&_0x2fd177['setRequestHeader']('If-Modified-Since',_0xea63e3['lastModified'][_0x1ee1ac]),_0xea63e3['etag'][_0x1ee1ac]&&_0x2fd177['setRequestHeader']('If-None-Match',_0xea63e3['etag'][_0x1ee1ac])),(_0x5cdcc6['data']&&_0x5cdcc6['hasContent']&&!0x1!==_0x5cdcc6['contentType']||_0x4a90a8['contentType'])&&_0x2fd177['setRequestHeader']('Content-Type',_0x5cdcc6['contentType']),_0x2fd177['setRequestHeader']('Accept',_0x5cdcc6['dataTypes'][0x0]&&_0x5cdcc6['accepts'][_0x5cdcc6['dataTypes'][0x0]]?_0x5cdcc6['accepts'][_0x5cdcc6['dataTypes'][0x0]]+('*'!==_0x5cdcc6['dataTypes'][0x0]?',\x20'+_0xe74bf+';
\x20q=0.01':''):_0x5cdcc6['accepts']['*']);
for(_0x4fa730 in _0x5cdcc6['headers'])_0x2fd177['setRequestHeader'](_0x4fa730,_0x5cdcc6['headers'][_0x4fa730]);
if(_0x5cdcc6['beforeSend']&&(!0x1===_0x5cdcc6['beforeSend']['call'](_0x35e3bf,_0x2fd177,_0x5cdcc6)||_0x535a64))return _0x2fd177['abort']();
if(_0x5a5f67='abort',_0xec8347['add'](_0x5cdcc6['complete']),_0x2fd177['done'](_0x5cdcc6['success']),_0x2fd177['fail'](_0x5cdcc6['error']),_0x1f0fb9=_0x2e2c2e(_0x554e04,_0x5cdcc6,_0x4a90a8,_0x2fd177)){
if(_0x2fd177['readyState']=0x1,_0x2e5049&&_0x5ae064['trigger']('ajaxSend',[_0x2fd177,_0x5cdcc6]),_0x535a64)return _0x2fd177;
_0x5cdcc6['async']&&0x0<_0x5cdcc6['timeout']&&(_0x591534=_0x1869b6['setTimeout'](function(){
_0x2fd177['abort']('timeout');

},_0x5cdcc6['timeout']));
try{
_0x535a64=!0x1,_0x1f0fb9['send'](_0x5f1f9d,_0x47d8a3);

}catch(_0x3418e9){
if(_0x535a64)throw _0x3418e9;
_0x47d8a3(-0x1,_0x3418e9);

}
}else _0x47d8a3(-0x1,'No\x20Transport');
return _0x2fd177;

},'getJSON':function(_0x22e38b,_0x42d380,_0x232f87){
return _0xea63e3['get'](_0x22e38b,_0x42d380,_0x232f87,'json');

},'getScript':function(_0x18a0e6,_0x42e077){
return _0xea63e3['get'](_0x18a0e6,void 0x0,_0x42e077,'script');

}
}),_0xea63e3['each'](['get','post'],function(_0x29c083,_0xe8eaa4){
_0xea63e3[_0xe8eaa4]=function(_0x29edb7,_0x342334,_0x1d225d,_0x2ea6fe){
return _0xea63e3['isFunction'](_0x342334)&&(_0x2ea6fe=_0x2ea6fe||_0x1d225d,_0x1d225d=_0x342334,_0x342334=void 0x0),_0xea63e3['ajax'](_0xea63e3['extend']({
'url':_0x29edb7,'type':_0xe8eaa4,'dataType':_0x2ea6fe,'data':_0x342334,'success':_0x1d225d
},_0xea63e3['isPlainObject'](_0x29edb7)&&_0x29edb7));

};

}),_0xea63e3['_evalUrl']=function(_0x26acc1){
return _0xea63e3['ajax']({
'url':_0x26acc1,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0xea63e3['fn']['extend']({
'wrapAll':function(_0x1467ae){
var _0x15538a;
return this[0x0]&&(_0xea63e3['isFunction'](_0x1467ae)&&(_0x1467ae=_0x1467ae['call'](this[0x0])),_0x15538a=_0xea63e3(_0x1467ae,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x15538a['insertBefore'](this[0x0]),_0x15538a['map'](function(){
for(var _0x215d46=this;
_0x215d46['firstElementChild'];
)_0x215d46=_0x215d46['firstElementChild'];
return _0x215d46;

})['append'](this)),this;

},'wrapInner':function(_0x22d81d){
return _0xea63e3['isFunction'](_0x22d81d)?this['each'](function(_0x9bb271){
_0xea63e3(this)['wrapInner'](_0x22d81d['call'](this,_0x9bb271));

}):this['each'](function(){
var _0x5cfa00=_0xea63e3(this),_0x2c5427=_0x5cfa00['contents']();
_0x2c5427['length']?_0x2c5427['wrapAll'](_0x22d81d):_0x5cfa00['append'](_0x22d81d);

});

},'wrap':function(_0x1f549b){
var _0x2cbc8f=_0xea63e3['isFunction'](_0x1f549b);
return this['each'](function(_0x5d2dce){
_0xea63e3(this)['wrapAll'](_0x2cbc8f?_0x1f549b['call'](this,_0x5d2dce):_0x1f549b);

});

},'unwrap':function(_0x2a1bdb){
return this['parent'](_0x2a1bdb)['not']('body')['each'](function(){
_0xea63e3(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0xea63e3['expr']['pseudos']['hidden']=function(_0x5d180c){
return!_0xea63e3['expr']['pseudos']['visible'](_0x5d180c);

},_0xea63e3['expr']['pseudos']['visible']=function(_0x911cba){
return!(!_0x911cba['offsetWidth']&&!_0x911cba['offsetHeight']&&!_0x911cba['getClientRects']()['length']);

},_0xea63e3['ajaxSettings']['xhr']=function(){
try{
return new _0x1869b6['XMLHttpRequest']();

}catch(_0x9fc268){

}
};
var _0x555ed5={
'0':0xc8,0x4c7:0xcc
},_0x4121d6=_0xea63e3['ajaxSettings']['xhr']();
_0x277b6f['cors']=!!_0x4121d6&&'withCredentials'in _0x4121d6,_0x277b6f['ajax']=_0x4121d6=!!_0x4121d6,_0xea63e3['ajaxTransport'](function(_0x2434d0){
var _0xc8f488,_0x439080;
if(_0x277b6f['cors']||_0x4121d6&&!_0x2434d0['crossDomain'])return{
'send':function(_0x5ddbee,_0x23ab0e){
var _0x3deb01,_0x16eadd=_0x2434d0['xhr']();
if(_0x16eadd['open'](_0x2434d0['type'],_0x2434d0['url'],_0x2434d0['async'],_0x2434d0['username'],_0x2434d0['password']),_0x2434d0['xhrFields']){
for(_0x3deb01 in _0x2434d0['xhrFields'])_0x16eadd[_0x3deb01]=_0x2434d0['xhrFields'][_0x3deb01];

}_0x2434d0['mimeType']&&_0x16eadd['overrideMimeType']&&_0x16eadd['overrideMimeType'](_0x2434d0['mimeType']),_0x2434d0['crossDomain']||_0x5ddbee['X-Requested-With']||(_0x5ddbee['X-Requested-With']='XMLHttpRequest');
for(_0x3deb01 in _0x5ddbee)_0x16eadd['setRequestHeader'](_0x3deb01,_0x5ddbee[_0x3deb01]);
_0xc8f488=function(_0x12c19b){
return function(){
_0xc8f488&&(_0xc8f488=_0x439080=_0x16eadd['onload']=_0x16eadd['onerror']=_0x16eadd['onabort']=_0x16eadd['onreadystatechange']=null,'abort'===_0x12c19b?_0x16eadd['abort']():'error'===_0x12c19b?'number'!=typeof _0x16eadd['status']?_0x23ab0e(0x0,'error'):_0x23ab0e(_0x16eadd['status'],_0x16eadd['statusText']):_0x23ab0e(_0x555ed5[_0x16eadd['status']]||_0x16eadd['status'],_0x16eadd['statusText'],'text'!==(_0x16eadd['responseType']||'text')||'string'!=typeof _0x16eadd['responseText']?{
'binary':_0x16eadd['response']
}:{
'text':_0x16eadd['responseText']
},_0x16eadd['getAllResponseHeaders']()));

};

},_0x16eadd['onload']=_0xc8f488(),_0x439080=_0x16eadd['onerror']=_0xc8f488('error'),void 0x0!==_0x16eadd['onabort']?_0x16eadd['onabort']=_0x439080:_0x16eadd['onreadystatechange']=function(){
0x4===_0x16eadd['readyState']&&_0x1869b6['setTimeout'](function(){
_0xc8f488&&_0x439080();

});

},_0xc8f488=_0xc8f488('abort');
try{
_0x16eadd['send'](_0x2434d0['hasContent']&&_0x2434d0['data']||null);

}catch(_0x2cb6e0){
if(_0xc8f488)throw _0x2cb6e0;

}
},'abort':function(){
_0xc8f488&&_0xc8f488();

}
};

}),_0xea63e3['ajaxPrefilter'](function(_0x9b2bd9){
_0x9b2bd9['crossDomain']&&(_0x9b2bd9['contents']['script']=!0x1);

}),_0xea63e3['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0xb9f820){
return _0xea63e3['globalEval'](_0xb9f820),_0xb9f820;

}
}
}),_0xea63e3['ajaxPrefilter']('script',function(_0x524fee){
void 0x0===_0x524fee['cache']&&(_0x524fee['cache']=!0x1),_0x524fee['crossDomain']&&(_0x524fee['type']='GET');

}),_0xea63e3['ajaxTransport']('script',function(_0x11a243){
if(_0x11a243['crossDomain']){
var _0xea724d,_0x56ae63;
return{
'send':function(_0x317c9a,_0x387b47){
_0xea724d=_0xea63e3('<script>')['prop']({
'charset':_0x11a243['scriptCharset'],'src':_0x11a243['url']
})['on']('load\x20error',_0x56ae63=function(_0xb9f6cc){
_0xea724d['remove'](),_0x56ae63=null,_0xb9f6cc&&_0x387b47('error'===_0xb9f6cc['type']?0x194:0xc8,_0xb9f6cc['type']);

}),_0x241676['head']['appendChild'](_0xea724d[0x0]);

},'abort':function(){
_0x56ae63&&_0x56ae63();

}
};

}
});
var _0x5e304a=[],_0x1b7244=/(=)\?(?=&|$)|\?\?/;
_0xea63e3['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x34a8d1=_0x5e304a['pop']()||_0xea63e3['expando']+'_'+_0x225c40++;
return this[_0x34a8d1]=!0x0,_0x34a8d1;

}
}),_0xea63e3['ajaxPrefilter']('json\x20jsonp',function(_0xa5e3cd,_0x5456a7,_0x10d7c5){
var _0x1d1595,_0x588934,_0x3d9d15,_0x10e013=!0x1!==_0xa5e3cd['jsonp']&&(_0x1b7244['test'](_0xa5e3cd['url'])?'url':'string'==typeof _0xa5e3cd['data']&&0x0===(_0xa5e3cd['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x1b7244['test'](_0xa5e3cd['data'])&&'data');
if(_0x10e013||'jsonp'===_0xa5e3cd['dataTypes'][0x0])return _0x1d1595=_0xa5e3cd['jsonpCallback']=_0xea63e3['isFunction'](_0xa5e3cd['jsonpCallback'])?_0xa5e3cd['jsonpCallback']():_0xa5e3cd['jsonpCallback'],_0x10e013?_0xa5e3cd[_0x10e013]=_0xa5e3cd[_0x10e013]['replace'](_0x1b7244,'$1'+_0x1d1595):!0x1!==_0xa5e3cd['jsonp']&&(_0xa5e3cd['url']+=(_0x1dd53b['test'](_0xa5e3cd['url'])?'&':'?')+_0xa5e3cd['jsonp']+'='+_0x1d1595),_0xa5e3cd['converters']['script\x20json']=function(){
return _0x3d9d15||_0xea63e3['error'](_0x1d1595+'\x20was\x20not\x20called'),_0x3d9d15[0x0];

},_0xa5e3cd['dataTypes'][0x0]='json',_0x588934=_0x1869b6[_0x1d1595],_0x1869b6[_0x1d1595]=function(){
_0x3d9d15=arguments;

},_0x10d7c5['always'](function(){
void 0x0===_0x588934?_0xea63e3(_0x1869b6)['removeProp'](_0x1d1595):_0x1869b6[_0x1d1595]=_0x588934,_0xa5e3cd[_0x1d1595]&&(_0xa5e3cd['jsonpCallback']=_0x5456a7['jsonpCallback'],_0x5e304a['push'](_0x1d1595)),_0x3d9d15&&_0xea63e3['isFunction'](_0x588934)&&_0x588934(_0x3d9d15[0x0]),_0x3d9d15=_0x588934=void 0x0;

}),'script';

});
var _0x2f687a=_0x277b6f,_0x44e05c,_0x1b7844=_0x241676['implementation']['createHTMLDocument']('')['body'];
_0x44e05c=(_0x1b7844['innerHTML']='<form></form><form></form>',0x2===_0x1b7844['childNodes']['length']),_0x2f687a['createHTMLDocument']=_0x44e05c,_0xea63e3['parseHTML']=function(_0x3df128,_0xaf4d39,_0xc3d4c5){
if('string'!=typeof _0x3df128)return[];
'boolean'==typeof _0xaf4d39&&(_0xc3d4c5=_0xaf4d39,_0xaf4d39=!0x1);
var _0x256359,_0x7fbbe9,_0x2e5776;
return _0xaf4d39||(_0x277b6f['createHTMLDocument']?(_0xaf4d39=_0x241676['implementation']['createHTMLDocument'](''),_0x256359=_0xaf4d39['createElement']('base'),_0x256359['href']=_0x241676['location']['href'],_0xaf4d39['head']['appendChild'](_0x256359)):_0xaf4d39=_0x241676),_0x7fbbe9=_0x42ae4c['exec'](_0x3df128),_0x2e5776=!_0xc3d4c5&&[],_0x7fbbe9?[_0xaf4d39['createElement'](_0x7fbbe9[0x1])]:(_0x7fbbe9=_0x2fb88a([_0x3df128],_0xaf4d39,_0x2e5776),_0x2e5776&&_0x2e5776['length']&&_0xea63e3(_0x2e5776)['remove'](),_0xea63e3['merge']([],_0x7fbbe9['childNodes']));

},_0xea63e3['fn']['load']=function(_0x1918d8,_0x200d7b,_0x5550c9){
var _0x1351bf,_0x4efc17,_0x1ffac8,_0x3ae11a=this,_0x34c071=_0x1918d8['indexOf']('\x20');
return-0x1<_0x34c071&&(_0x1351bf=_0x9e1dda(_0x1918d8['slice'](_0x34c071)),_0x1918d8=_0x1918d8['slice'](0x0,_0x34c071)),_0xea63e3['isFunction'](_0x200d7b)?(_0x5550c9=_0x200d7b,_0x200d7b=void 0x0):_0x200d7b&&'object'==typeof _0x200d7b&&(_0x4efc17='POST'),0x0<_0x3ae11a['length']&&_0xea63e3['ajax']({
'url':_0x1918d8,'type':_0x4efc17||'GET','dataType':'html','data':_0x200d7b
})['done'](function(_0x2315ca){
_0x1ffac8=arguments,_0x3ae11a['html'](_0x1351bf?_0xea63e3('<div>')['append'](_0xea63e3['parseHTML'](_0x2315ca))['find'](_0x1351bf):_0x2315ca);

})['always'](_0x5550c9&&function(_0x317e6f,_0x2a336f){
_0x3ae11a['each'](function(){
_0x5550c9['apply'](this,_0x1ffac8||[_0x317e6f['responseText'],_0x2a336f,_0x317e6f]);

});

}),this;

},_0xea63e3['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x2e67eb,_0x477b34){
_0xea63e3['fn'][_0x477b34]=function(_0xe393c0){
return this['on'](_0x477b34,_0xe393c0);

};

}),_0xea63e3['expr']['pseudos']['animated']=function(_0x4b02f3){
return _0xea63e3['grep'](_0xea63e3['timers'],function(_0x547089){
return _0x4b02f3===_0x547089['elem'];

})['length'];

},_0xea63e3['offset']={
'setOffset':function(_0x221621,_0x5dd99f,_0x27ee3d){
var _0x1c976d,_0x4a3598,_0x4209a5,_0x4dcc30,_0x51fc66,_0x27bbc1,_0x3771b9=_0xea63e3['css'](_0x221621,'position'),_0xba1c85=_0xea63e3(_0x221621),_0x4ba015={

};
'static'===_0x3771b9&&(_0x221621['style']['position']='relative'),_0x51fc66=_0xba1c85['offset'](),_0x4209a5=_0xea63e3['css'](_0x221621,'top'),_0x27bbc1=_0xea63e3['css'](_0x221621,'left'),('absolute'===_0x3771b9||'fixed'===_0x3771b9)&&-0x1<(_0x4209a5+_0x27bbc1)['indexOf']('auto')?(_0x1c976d=_0xba1c85['position'](),_0x4dcc30=_0x1c976d['top'],_0x4a3598=_0x1c976d['left']):(_0x4dcc30=parseFloat(_0x4209a5)||0x0,_0x4a3598=parseFloat(_0x27bbc1)||0x0),_0xea63e3['isFunction'](_0x5dd99f)&&(_0x5dd99f=_0x5dd99f['call'](_0x221621,_0x27ee3d,_0xea63e3['extend']({

},_0x51fc66))),null!=_0x5dd99f['top']&&(_0x4ba015['top']=_0x5dd99f['top']-_0x51fc66['top']+_0x4dcc30),null!=_0x5dd99f['left']&&(_0x4ba015['left']=_0x5dd99f['left']-_0x51fc66['left']+_0x4a3598),'using'in _0x5dd99f?_0x5dd99f['using']['call'](_0x221621,_0x4ba015):_0xba1c85['css'](_0x4ba015);

}
},_0xea63e3['fn']['extend']({
'offset':function(_0xa798b6){
if(arguments['length'])return void 0x0===_0xa798b6?this:this['each'](function(_0x1d7a81){
_0xea63e3['offset']['setOffset'](this,_0xa798b6,_0x1d7a81);

});
var _0x520ea7,_0xba252d,_0x34bf7d,_0x31c170,_0x24b73d=this[0x0];
if(_0x24b73d)return _0x24b73d['getClientRects']()['length']?(_0x34bf7d=_0x24b73d['getBoundingClientRect'](),_0x520ea7=_0x24b73d['ownerDocument'],_0xba252d=_0x520ea7['documentElement'],_0x31c170=_0x520ea7['defaultView'],{
'top':_0x34bf7d['top']+_0x31c170['pageYOffset']-_0xba252d['clientTop'],'left':_0x34bf7d['left']+_0x31c170['pageXOffset']-_0xba252d['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0xf39927,_0x4a60fa,_0x2ff566=this[0x0],_0x58a72a={
'top':0x0,'left':0x0
};
return'fixed'===_0xea63e3['css'](_0x2ff566,'position')?_0x4a60fa=_0x2ff566['getBoundingClientRect']():(_0xf39927=this['offsetParent'](),_0x4a60fa=this['offset'](),_0x19eb27(_0xf39927[0x0],'html')||(_0x58a72a=_0xf39927['offset']()),_0x58a72a={
'top':_0x58a72a['top']+_0xea63e3['css'](_0xf39927[0x0],'borderTopWidth',!0x0),'left':_0x58a72a['left']+_0xea63e3['css'](_0xf39927[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x4a60fa['top']-_0x58a72a['top']-_0xea63e3['css'](_0x2ff566,'marginTop',!0x0),'left':_0x4a60fa['left']-_0x58a72a['left']-_0xea63e3['css'](_0x2ff566,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x124016=this['offsetParent'];
_0x124016&&'static'===_0xea63e3['css'](_0x124016,'position');
)_0x124016=_0x124016['offsetParent'];
return _0x124016||_0x477171;

});

}
}),_0xea63e3['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x5e7ec3,_0x542d83){
var _0x2ab1e4='pageYOffset'===_0x542d83;
_0xea63e3['fn'][_0x5e7ec3]=function(_0x104fc0){
return _0x1254f8(this,function(_0x35433e,_0x515f9b,_0x44c018){
var _0x3cea9d;
return _0xea63e3['isWindow'](_0x35433e)?_0x3cea9d=_0x35433e:0x9===_0x35433e['nodeType']&&(_0x3cea9d=_0x35433e['defaultView']),void 0x0===_0x44c018?_0x3cea9d?_0x3cea9d[_0x542d83]:_0x35433e[_0x515f9b]:void(_0x3cea9d?_0x3cea9d['scrollTo'](_0x2ab1e4?_0x3cea9d['pageXOffset']:_0x44c018,_0x2ab1e4?_0x44c018:_0x3cea9d['pageYOffset']):_0x35433e[_0x515f9b]=_0x44c018);

},_0x5e7ec3,_0x104fc0,arguments['length']);

};

}),_0xea63e3['each'](['top','left'],function(_0x542cdb,_0x1c4ee4){
_0xea63e3['cssHooks'][_0x1c4ee4]=_0xbdd24b(_0x277b6f['pixelPosition'],function(_0x1c5b99,_0x84ea7c){
if(_0x84ea7c)return _0x84ea7c=_0x56ef89(_0x1c5b99,_0x1c4ee4),_0x2c027f['test'](_0x84ea7c)?_0xea63e3(_0x1c5b99)['position']()[_0x1c4ee4]+'px':_0x84ea7c;

});

}),_0xea63e3['each']({
'Height':'height','Width':'width'
},function(_0x3c1ed6,_0x2ee013){
_0xea63e3['each']({
'padding':'inner'+_0x3c1ed6,'content':_0x2ee013,'':'outer'+_0x3c1ed6
},function(_0x21ee8e,_0x1000b2){
_0xea63e3['fn'][_0x1000b2]=function(_0x1a7414,_0x995123){
var _0x2579de=arguments['length']&&(_0x21ee8e||'boolean'!=typeof _0x1a7414),_0x2e7727=_0x21ee8e||(!0x0===_0x1a7414||!0x0===_0x995123?'margin':'border');
return _0x1254f8(this,function(_0x2dc2d8,_0x1dcf24,_0x58c88a){
var _0x34d064;
return _0xea63e3['isWindow'](_0x2dc2d8)?0x0===_0x1000b2['indexOf']('outer')?_0x2dc2d8['inner'+_0x3c1ed6]:_0x2dc2d8['document']['documentElement']['client'+_0x3c1ed6]:0x9===_0x2dc2d8['nodeType']?(_0x34d064=_0x2dc2d8['documentElement'],Math['max'](_0x2dc2d8['body']['scroll'+_0x3c1ed6],_0x34d064['scroll'+_0x3c1ed6],_0x2dc2d8['body']['offset'+_0x3c1ed6],_0x34d064['offset'+_0x3c1ed6],_0x34d064['client'+_0x3c1ed6])):void 0x0===_0x58c88a?_0xea63e3['css'](_0x2dc2d8,_0x1dcf24,_0x2e7727):_0xea63e3['style'](_0x2dc2d8,_0x1dcf24,_0x58c88a,_0x2e7727);

},_0x2ee013,_0x2579de?_0x1a7414:void 0x0,_0x2579de);

};

});

}),_0xea63e3['fn']['extend']({
'bind':function(_0x1f4744,_0x4f03bd,_0x2c299c){
return this['on'](_0x1f4744,null,_0x4f03bd,_0x2c299c);

},'unbind':function(_0x1914b2,_0x2f28a9){
return this['off'](_0x1914b2,null,_0x2f28a9);

},'delegate':function(_0x3b52b7,_0x189cc6,_0x22748a,_0x3aa450){
return this['on'](_0x189cc6,_0x3b52b7,_0x22748a,_0x3aa450);

},'undelegate':function(_0x3515d2,_0x454b0e,_0x59a56b){
return 0x1===arguments['length']?this['off'](_0x3515d2,'**'):this['off'](_0x454b0e,_0x3515d2||'**',_0x59a56b);

}
}),_0xea63e3['holdReady']=function(_0x8cfdaf){
_0x8cfdaf?_0xea63e3['readyWait']++:_0xea63e3['ready'](!0x0);

},_0xea63e3['isArray']=Array['isArray'],_0xea63e3['parseJSON']=JSON['parse'],_0xea63e3['nodeName']=_0x19eb27,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0xea63e3;

});
var _0x1d7faa=_0x1869b6['jQuery'],_0x44d5f6=_0x1869b6['$'];
return _0xea63e3['noConflict']=function(_0x3d9bc2){
return _0x1869b6['$']===_0xea63e3&&(_0x1869b6['$']=_0x44d5f6),_0x3d9bc2&&_0x1869b6['jQuery']===_0xea63e3&&(_0x1869b6['jQuery']=_0x1d7faa),_0xea63e3;

},_0x46ffc2||(_0x1869b6['jQuery']=_0x1869b6['$']=_0xea63e3),_0xea63e3;

});
function getInternetExplorerVersion(){
var _0x46b9f1=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x46b9f1=parseFloat(RegExp['$1'])),_0x46b9f1;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x1c191e){
for(var _0x1ece25=window['location']['search']['substring'](0x1)['split']('&'),_0x3a8c5b=0x0;
_0x3a8c5b<_0x1ece25['length'];
_0x3a8c5b++){
var _0x2bea1e=_0x1ece25[_0x3a8c5b]['match'](/([^=]+?)=(.+)/);
if(_0x2bea1e&&decodeURIComponent(_0x2bea1e[0x1])==_0x1c191e)return decodeURIComponent(_0x2bea1e[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0xdb6b8b,_0x57ee0f){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x57ee0f||null,this['settings']={

};
for(var _0x35b77d in this['defaults'])this['settings'][_0x35b77d]=this['defaults'][_0x35b77d];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0xdb6b8b)){
for(var _0x45219a in _0xdb6b8b)this['settings'][_0x45219a]=_0xdb6b8b[_0x45219a];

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
var _0x2e8c4f=this,_0x3c7da9=this['settings'],_0x462002={

},_0x577c6a;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x462002=jukebox['Manager']['features']);
if(!0x0===_0x462002['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x428bde=function(_0xc4e870){
_0x2e8c4f['__addToManager'](_0xc4e870);

};
this['context']['addEventListener']('canplaythrough',_0x428bde,!0x0),window['setTimeout'](function(){
_0x2e8c4f['context']['removeEventListener']('canplaythrough',_0x428bde,!0x0),_0x428bde('timeout');

},_0x3c7da9['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x577c6a in this['HTML5API'])this[_0x577c6a]=this['HTML5API'][_0x577c6a];
0x1<_0x462002['channels']?!0x0===_0x3c7da9['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x3c7da9['spritemap'][_0x3c7da9['autoplay']]&&this['play'](_0x3c7da9['autoplay']):0x1===_0x462002['channels']&&void 0x0!==_0x3c7da9['spritemap'][_0x3c7da9['autoplay']]&&(this['backgroundMusic']=_0x3c7da9['spritemap'][_0x3c7da9['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x3c7da9['autoplay'])),0x1==_0x462002['channels']&&!0x0!==_0x3c7da9['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x2e8c4f['isPlaying']&&(_0x2e8c4f['pause'](),_0x2e8c4f['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x2e8c4f['__wasAutoPaused']&&(_0x2e8c4f['resume'](),delete _0x2e8c4f['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x462002['flashaudio']){
for(_0x577c6a in this['FLASHAPI'])this[_0x577c6a]=this['FLASHAPI'][_0x577c6a];
_0x462002=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x3c7da9['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x462002),!0x0===_0x3c7da9['autoplay']?this['play'](0x0):_0x3c7da9['spritemap'][_0x3c7da9['autoplay']]&&this['play'](_0x3c7da9['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x1a07fc){
var _0x10a2de,_0x12fe2b=this['settings']['flashMediaElement'],_0x4470c4,_0x421c4b={
'flashvars':_0x1a07fc['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x10a2de=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x10a2de);
var _0x56c1da=document['createElement']('object');
_0x56c1da['id']='jukebox-flashstream-'+this['id'],_0x56c1da['setAttribute']('type','application/x-shockwave-flash'),_0x56c1da['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x56c1da['setAttribute']('width','0'),_0x56c1da['setAttribute']('height','0'),_0x421c4b['movie']=_0x12fe2b+'?x='+(Date['now']?Date['now']():+new Date()),_0x421c4b['flashvars']=_0x1a07fc['join']('&amp;
');
for(_0x4470c4 in _0x421c4b)_0x1a07fc=document['createElement']('param'),_0x1a07fc['setAttribute']('name',_0x4470c4),_0x1a07fc['setAttribute']('value',_0x421c4b[_0x4470c4]),_0x56c1da['appendChild'](_0x1a07fc);
_0x10a2de['outerHTML']=_0x56c1da['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x10a2de=document['createElement']('embed'),_0x10a2de['id']='jukebox-flashstream-'+this['id'],_0x10a2de['setAttribute']('type','application/x-shockwave-flash'),_0x10a2de['setAttribute']('width','100'),_0x10a2de['setAttribute']('height','100'),_0x421c4b['play']=!0x1,_0x421c4b['loop']=!0x1,_0x421c4b['src']=_0x12fe2b+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x4470c4 in _0x421c4b)_0x10a2de['setAttribute'](_0x4470c4,_0x421c4b[_0x4470c4]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x10a2de),this['context']=_0x10a2de;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x4c5fdf=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x4c5fdf,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x4c5fdf-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x451454,_0x2b7616){
if(null!==this['isPlaying']&&!0x0!==_0x2b7616)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x451454,this['id']);
else{
var _0x416cb8=this['settings']['spritemap'],_0x3f76d2;
if(void 0x0!==_0x416cb8[_0x451454])_0x3f76d2=_0x416cb8[_0x451454]['start'];
else{
if('number'===typeof _0x451454){
_0x3f76d2=_0x451454;
for(var _0x37c524 in _0x416cb8)if(_0x3f76d2>=_0x416cb8[_0x37c524]['start']&&_0x3f76d2<=_0x416cb8[_0x37c524]['end']){
_0x451454=_0x37c524;
break;

}
}
}void 0x0!==_0x3f76d2&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x416cb8[_0x451454])&&(this['isPlaying']=this['settings']['spritemap'][_0x451454],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x3f76d2));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x5c191b){
_0x5c191b='number'===typeof _0x5c191b?_0x5c191b:this['__lastPosition'];
if(null!==_0x5c191b)return this['play'](_0x5c191b),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x1d0d34){
return this['context']['volume']=_0x1d0d34,0.0001>Math['abs'](this['context']['volume']-_0x1d0d34)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x4b217c){
try{
return this['context']['currentTime']=_0x4b217c,!0x0;

}catch(_0x3ee0c9){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x5c1467){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x5c1467),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0xde7dec){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0xde7dec):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x25feec){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x1c8665 in this['defaults'])this['settings'][_0x1c8665]=this['defaults'][_0x1c8665];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x25feec)){
for(var _0xfbb1aa in _0x25feec)this['settings'][_0xfbb1aa]=_0x25feec[_0xfbb1aa];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x10641e=window['Audio']&&new Audio();
if(_0x10641e&&_0x10641e['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x2a6b83=[{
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
}],_0x298139,_0x5b5aca,_0xcc36cd=0x0,_0x4e2306=_0x2a6b83['length'];
_0xcc36cd<_0x4e2306;
_0xcc36cd++)if(_0x5b5aca=_0x2a6b83[_0xcc36cd]['e'],_0x2a6b83[_0xcc36cd]['m']['length']&&'object'===typeof _0x2a6b83[_0xcc36cd]['m']){
for(var _0x4f26ed=0x0,_0x5d13bd=_0x2a6b83[_0xcc36cd]['m']['length'];
_0x4f26ed<_0x5d13bd;
_0x4f26ed++)if(_0x298139=_0x2a6b83[_0xcc36cd]['m'][_0x4f26ed],''!==_0x10641e['canPlayType'](_0x298139)){
this['codecs'][_0x5b5aca]=_0x298139;
break;

}else this['codecs'][_0x5b5aca]||(this['codecs'][_0x5b5aca]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x10641e['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x10641e['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x576980){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x1caccd){
return this['__players']&&void 0x0!==this['__players'][_0x1caccd]?this['__players'][_0x1caccd]:null;

},'__getClone':function(_0x15c8c2,_0x1a5928){
for(var _0x1c2a91 in this['__clones']){
var _0x281777=this['__clones'][_0x1c2a91];
if(null===_0x281777['isPlaying']&&_0x281777['origin']===_0x15c8c2)return _0x281777;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x1a5928)){
_0x1c2a91={

};
for(var _0x420ce1 in _0x1a5928)_0x1c2a91[_0x420ce1]=_0x1a5928[_0x420ce1];
return _0x1c2a91['autoplay']=!0x1,_0x420ce1=new jukebox['Player'](_0x1c2a91,_0x15c8c2),_0x420ce1['isClone']=!0x0,_0x420ce1['wasReady']=!0x1,this['__clones'][_0x420ce1['id']]=_0x420ce1;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x328e9a=this['__queue'][0x0],_0x2321ff=this['__getPlayerById'](_0x328e9a['origin']);
if(null!==_0x2321ff){
var _0x54eba6=this['__getClone'](_0x328e9a['origin'],_0x2321ff['settings']);
null!==_0x54eba6&&(!0x0===this['features']['volume']&&(_0x2321ff=this['__players'][_0x328e9a['origin']])&&_0x54eba6['setVolume'](_0x2321ff['getVolume']()),this['add'](_0x54eba6),_0x54eba6['play'](_0x328e9a['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x54eba6 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x328e9a=this['__queue'][0x0],_0x2321ff=this['__getPlayerById'](_0x328e9a['origin']),null!==_0x2321ff&&_0x2321ff['play'](_0x328e9a['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x328e9a=this['__players'][_0x54eba6],_0x2321ff=_0x328e9a['getCurrentTime']()||0x0,_0x328e9a['isPlaying']&&!0x1===_0x328e9a['wasReady']?_0x328e9a['wasReady']=_0x328e9a['setCurrentTime'](_0x328e9a['isPlaying']['start']):_0x328e9a['isPlaying']&&!0x0===_0x328e9a['wasReady']?_0x2321ff>_0x328e9a['isPlaying']['end']&&(!0x0===_0x328e9a['isPlaying']['loop']?_0x328e9a['play'](_0x328e9a['isPlaying']['start'],!0x0):_0x328e9a['stop']()):_0x328e9a['isClone']&&null===_0x328e9a['isPlaying']?this['remove'](_0x328e9a):void 0x0!==_0x328e9a['backgroundMusic']&&null===_0x328e9a['isPlaying']&&_0x2321ff>_0x328e9a['backgroundMusic']['end']&&_0x328e9a['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x257aff){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x257aff)&&(_0x257aff=[_0x257aff]);
for(var _0x1440b8=0x0,_0x5510df=_0x257aff['length'];
_0x1440b8<_0x5510df;
_0x1440b8++){
var _0x211740=_0x257aff[_0x1440b8],_0x355a30=_0x211740['match'](/\.([^\.]*)$/)[0x1];
if(_0x355a30&&this['codecs'][_0x355a30])return _0x211740;

}return null;

},'add':function(_0x583ac1){
return _0x583ac1 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x583ac1['id']]?(this['__playersLength']++,this['__players'][_0x583ac1['id']]=_0x583ac1,!0x0):!0x1;

},'remove':function(_0x533b10){
return _0x533b10 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x533b10['id']]?(this['__playersLength']--,delete this['__players'][_0x533b10['id']],!0x0):!0x1;

},'addToQueue':function(_0x2fd30a,_0x296dc7){
return('string'===typeof _0x2fd30a||'number'===typeof _0x2fd30a)&&void 0x0!==this['__players'][_0x296dc7]?(this['__queue']['push']({
'pointer':_0x2fd30a,'origin':_0x296dc7
}),!0x0):!0x1;

}
},(function(){
var _0x45956b=function(){
this['init']();

};
_0x45956b['prototype']={
'init':function(){
var _0x22075a=this||_0x593c7c;
return _0x22075a['_counter']=0x3e8,_0x22075a['_html5AudioPool']=[],_0x22075a['html5PoolSize']=0xa,_0x22075a['_codecs']={

},_0x22075a['_howls']=[],_0x22075a['_muted']=!0x1,_0x22075a['_volume']=0x1,_0x22075a['_canPlayEvent']='canplaythrough',_0x22075a['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x22075a['masterGain']=null,_0x22075a['noAudio']=!0x1,_0x22075a['usingWebAudio']=!0x0,_0x22075a['autoSuspend']=!0x1,_0x22075a['ctx']=null,_0x22075a['autoUnlock']=!0x0,_0x22075a['_setup'](),_0x22075a;

},'volume':function(_0x2e5388){
var _0x386fff=this||_0x593c7c;
_0x2e5388=parseFloat(_0x2e5388),_0x386fff['ctx']||_0x3c7853();
if('undefined'!==typeof _0x2e5388&&0x0<=_0x2e5388&&0x1>=_0x2e5388){
_0x386fff['_volume']=_0x2e5388;
if(_0x386fff['_muted'])return _0x386fff;
_0x386fff['usingWebAudio']&&_0x386fff['masterGain']['gain']['setValueAtTime'](_0x2e5388,_0x593c7c['ctx']['currentTime']);
for(var _0x4066d2=0x0;
_0x4066d2<_0x386fff['_howls']['length'];
_0x4066d2++)if(!_0x386fff['_howls'][_0x4066d2]['_webAudio'])for(var _0x2b39a2=_0x386fff['_howls'][_0x4066d2]['_getSoundIds'](),_0xd68392=0x0;
_0xd68392<_0x2b39a2['length'];
_0xd68392++){
var _0x37fc82=_0x386fff['_howls'][_0x4066d2]['_soundById'](_0x2b39a2[_0xd68392]);
_0x37fc82&&_0x37fc82['_node']&&(_0x37fc82['_node']['volume']=_0x37fc82['_volume']*_0x2e5388);

}return _0x386fff;

}return _0x386fff['_volume'];

},'mute':function(_0x533d6c){
var _0x80a03c=this||_0x593c7c;
_0x80a03c['ctx']||_0x3c7853(),_0x80a03c['_muted']=_0x533d6c,_0x80a03c['usingWebAudio']&&_0x80a03c['masterGain']['gain']['setValueAtTime'](_0x533d6c?0x0:_0x80a03c['_volume'],_0x593c7c['ctx']['currentTime']);
for(var _0x22b567=0x0;
_0x22b567<_0x80a03c['_howls']['length'];
_0x22b567++)if(!_0x80a03c['_howls'][_0x22b567]['_webAudio'])for(var _0x5673b6=_0x80a03c['_howls'][_0x22b567]['_getSoundIds'](),_0x4b87a9=0x0;
_0x4b87a9<_0x5673b6['length'];
_0x4b87a9++){
var _0x24a715=_0x80a03c['_howls'][_0x22b567]['_soundById'](_0x5673b6[_0x4b87a9]);
_0x24a715&&_0x24a715['_node']&&(_0x24a715['_node']['muted']=_0x533d6c?!0x0:_0x24a715['_muted']);

}return _0x80a03c;

},'stop':function(){
for(var _0x1f7e58=this||_0x593c7c,_0x29c0a8=0x0;
_0x29c0a8<_0x1f7e58['_howls']['length'];
_0x29c0a8++)_0x1f7e58['_howls'][_0x29c0a8]['stop']();
return _0x1f7e58;

},'unload':function(){
for(var _0x571bb4=this||_0x593c7c,_0x9b942f=_0x571bb4['_howls']['length']-0x1;
0x0<=_0x9b942f;
_0x9b942f--)_0x571bb4['_howls'][_0x9b942f]['unload']();
return _0x571bb4['usingWebAudio']&&_0x571bb4['ctx']&&'undefined'!==typeof _0x571bb4['ctx']['close']&&(_0x571bb4['ctx']['close'](),_0x571bb4['ctx']=null,_0x3c7853()),_0x571bb4;

},'codecs':function(_0x48bbc9){
return(this||_0x593c7c)['_codecs'][_0x48bbc9['replace'](/^x-/,'')];

},'_setup':function(){
var _0x916faa=this||_0x593c7c;
_0x916faa['state']=_0x916faa['ctx']?_0x916faa['ctx']['state']||'suspended':'suspended',_0x916faa['_autoSuspend']();
if(!_0x916faa['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x3565d3=new Audio();
'undefined'===typeof _0x3565d3['oncanplaythrough']&&(_0x916faa['_canPlayEvent']='canplay');

}catch(_0x365ccb){
_0x916faa['noAudio']=!0x0;

}else _0x916faa['noAudio']=!0x0;

}try{
_0x3565d3=new Audio(),_0x3565d3['muted']&&(_0x916faa['noAudio']=!0x0);

}catch(_0x43addf){

}return _0x916faa['noAudio']||_0x916faa['_setupCodecs'](),_0x916faa;

},'_setupCodecs':function(){
var _0x10281c=this||_0x593c7c,_0x44c7a8=null;
try{
_0x44c7a8='undefined'!==typeof Audio?new Audio():null;

}catch(_0x2e79b5){
return _0x10281c;

}if(!_0x44c7a8||'function'!==typeof _0x44c7a8['canPlayType'])return _0x10281c;
var _0x2a77d6=_0x44c7a8['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x13ce8e=_0x10281c['_navigator']&&_0x10281c['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x13ce8e=_0x13ce8e&&0x21>parseInt(_0x13ce8e[0x0]['split']('/')[0x1],0xa);
return _0x10281c['_codecs']={
'mp3':!(_0x13ce8e||!_0x2a77d6&&!_0x44c7a8['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x2a77d6,'opus':!!_0x44c7a8['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x44c7a8['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x44c7a8['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x44c7a8['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x44c7a8['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x44c7a8['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x44c7a8['canPlayType']('audio/x-m4a;
')||_0x44c7a8['canPlayType']('audio/m4a;
')||_0x44c7a8['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x44c7a8['canPlayType']('audio/x-m4b;
')||_0x44c7a8['canPlayType']('audio/m4b;
')||_0x44c7a8['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x44c7a8['canPlayType']('audio/x-mp4;
')||_0x44c7a8['canPlayType']('audio/mp4;
')||_0x44c7a8['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x44c7a8['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x44c7a8['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x44c7a8['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x44c7a8['canPlayType']('audio/x-flac;
')||_0x44c7a8['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x10281c;

},'_unlockAudio':function(){
var _0x2a062c=this||_0x593c7c;
if(!_0x2a062c['_audioUnlocked']&&_0x2a062c['ctx']){
_0x2a062c['_audioUnlocked']=!0x1,_0x2a062c['autoUnlock']=!0x1,!_0x2a062c['_mobileUnloaded']&&0xac44!==_0x2a062c['ctx']['sampleRate']&&(_0x2a062c['_mobileUnloaded']=!0x0,_0x2a062c['unload']()),_0x2a062c['_scratchBuffer']=_0x2a062c['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x44413a=function(){
for(;
_0x2a062c['_html5AudioPool']['length']<_0x2a062c['html5PoolSize'];
)try{
var _0x2c2720=new Audio();
_0x2c2720['_unlocked']=!0x0,_0x2a062c['_releaseHtml5Audio'](_0x2c2720);

}catch(_0x242779){
_0x2a062c['noAudio']=!0x0;
break;

}for(_0x2c2720=0x0;
_0x2c2720<_0x2a062c['_howls']['length'];
_0x2c2720++)if(!_0x2a062c['_howls'][_0x2c2720]['_webAudio'])for(var _0x535e34=_0x2a062c['_howls'][_0x2c2720]['_getSoundIds'](),_0x5b72c9=0x0;
_0x5b72c9<_0x535e34['length'];
_0x5b72c9++){
var _0x1bdc02=_0x2a062c['_howls'][_0x2c2720]['_soundById'](_0x535e34[_0x5b72c9]);
_0x1bdc02&&_0x1bdc02['_node']&&!_0x1bdc02['_node']['_unlocked']&&(_0x1bdc02['_node']['_unlocked']=!0x0,_0x1bdc02['_node']['load']());

}_0x2a062c['_autoResume']();
var _0x2c8796=_0x2a062c['ctx']['createBufferSource']();
_0x2c8796['buffer']=_0x2a062c['_scratchBuffer'],_0x2c8796['connect'](_0x2a062c['ctx']['destination']),'undefined'===typeof _0x2c8796['start']?_0x2c8796['noteOn'](0x0):_0x2c8796['start'](0x0),'function'===typeof _0x2a062c['ctx']['resume']&&_0x2a062c['ctx']['resume'](),_0x2c8796['onended']=function(){
_0x2c8796['disconnect'](0x0),_0x2a062c['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x44413a,!0x0),document['removeEventListener']('touchend',_0x44413a,!0x0),document['removeEventListener']('click',_0x44413a,!0x0);
for(var _0x931654=0x0;
_0x931654<_0x2a062c['_howls']['length'];
_0x931654++)_0x2a062c['_howls'][_0x931654]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x44413a,!0x0),document['addEventListener']('touchend',_0x44413a,!0x0),document['addEventListener']('click',_0x44413a,!0x0),_0x2a062c;

}
},'_obtainHtml5Audio':function(){
var _0x2b81b3=this||_0x593c7c;
if(_0x2b81b3['_html5AudioPool']['length'])return _0x2b81b3['_html5AudioPool']['pop']();
return(_0x2b81b3=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x2b81b3 instanceof Promise||'function'===typeof _0x2b81b3['then'])&&_0x2b81b3['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x2faab8){
var _0x5f3d38=this||_0x593c7c;
return _0x2faab8['_unlocked']&&_0x5f3d38['_html5AudioPool']['push'](_0x2faab8),_0x5f3d38;

},'_autoSuspend':function(){
var _0x25fa3d=this;
if(_0x25fa3d['autoSuspend']&&_0x25fa3d['ctx']&&'undefined'!==typeof _0x25fa3d['ctx']['suspend']&&_0x593c7c['usingWebAudio']){
for(var _0x274795=0x0;
_0x274795<_0x25fa3d['_howls']['length'];
_0x274795++)if(_0x25fa3d['_howls'][_0x274795]['_webAudio']){
for(var _0x499340=0x0;
_0x499340<_0x25fa3d['_howls'][_0x274795]['_sounds']['length'];
_0x499340++)if(!_0x25fa3d['_howls'][_0x274795]['_sounds'][_0x499340]['_paused'])return _0x25fa3d;

}return _0x25fa3d['_suspendTimer']&&clearTimeout(_0x25fa3d['_suspendTimer']),_0x25fa3d['_suspendTimer']=setTimeout(function(){
if(_0x25fa3d['autoSuspend']){
_0x25fa3d['_suspendTimer']=null,_0x25fa3d['state']='suspending';
var _0xfc0f54=function(){
_0x25fa3d['state']='suspended',_0x25fa3d['_resumeAfterSuspend']&&(delete _0x25fa3d['_resumeAfterSuspend'],_0x25fa3d['_autoResume']());

};
_0x25fa3d['ctx']['suspend']()['then'](_0xfc0f54,_0xfc0f54);

}
},0x7530),_0x25fa3d;

}
},'_autoResume':function(){
var _0x279bf5=this;
if(_0x279bf5['ctx']&&'undefined'!==typeof _0x279bf5['ctx']['resume']&&_0x593c7c['usingWebAudio'])return'running'===_0x279bf5['state']&&'interrupted'!==_0x279bf5['ctx']['state']&&_0x279bf5['_suspendTimer']?(clearTimeout(_0x279bf5['_suspendTimer']),_0x279bf5['_suspendTimer']=null):'suspended'===_0x279bf5['state']||'running'===_0x279bf5['state']&&'interrupted'===_0x279bf5['ctx']['state']?(_0x279bf5['ctx']['resume']()['then'](function(){
_0x279bf5['state']='running';
for(var _0x1e94a7=0x0;
_0x1e94a7<_0x279bf5['_howls']['length'];
_0x1e94a7++)_0x279bf5['_howls'][_0x1e94a7]['_emit']('resume');

}),_0x279bf5['_suspendTimer']&&(clearTimeout(_0x279bf5['_suspendTimer']),_0x279bf5['_suspendTimer']=null)):'suspending'===_0x279bf5['state']&&(_0x279bf5['_resumeAfterSuspend']=!0x0),_0x279bf5;

}
};
var _0x593c7c=new _0x45956b(),_0x5616f9=function(_0x36d999){
!_0x36d999['src']||0x0===_0x36d999['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x36d999);

};
_0x5616f9['prototype']={
'init':function(_0x17d645){
var _0x22b53a=this;
return _0x593c7c['ctx']||_0x3c7853(),_0x22b53a['_autoplay']=_0x17d645['autoplay']||!0x1,_0x22b53a['_format']='string'!==typeof _0x17d645['format']?_0x17d645['format']:[_0x17d645['format']],_0x22b53a['_html5']=_0x17d645['html5']||!0x1,_0x22b53a['_muted']=_0x17d645['mute']||!0x1,_0x22b53a['_loop']=_0x17d645['loop']||!0x1,_0x22b53a['_pool']=_0x17d645['pool']||0x5,_0x22b53a['_preload']='boolean'===typeof _0x17d645['preload']||'metadata'===_0x17d645['preload']?_0x17d645['preload']:!0x0,_0x22b53a['_rate']=_0x17d645['rate']||0x1,_0x22b53a['_sprite']=_0x17d645['sprite']||{

},_0x22b53a['_src']='string'!==typeof _0x17d645['src']?_0x17d645['src']:[_0x17d645['src']],_0x22b53a['_volume']=void 0x0!==_0x17d645['volume']?_0x17d645['volume']:0x1,_0x22b53a['_xhr']={
'method':_0x17d645['xhr']&&_0x17d645['xhr']['method']?_0x17d645['xhr']['method']:'GET','headers':_0x17d645['xhr']&&_0x17d645['xhr']['headers']?_0x17d645['xhr']['headers']:null,'withCredentials':_0x17d645['xhr']&&_0x17d645['xhr']['withCredentials']?_0x17d645['xhr']['withCredentials']:!0x1
},_0x22b53a['_duration']=0x0,_0x22b53a['_state']='unloaded',_0x22b53a['_sounds']=[],_0x22b53a['_endTimers']={

},_0x22b53a['_queue']=[],_0x22b53a['_playLock']=!0x1,_0x22b53a['_onend']=_0x17d645['onend']?[{
'fn':_0x17d645['onend']
}]:[],_0x22b53a['_onfade']=_0x17d645['onfade']?[{
'fn':_0x17d645['onfade']
}]:[],_0x22b53a['_onload']=_0x17d645['onload']?[{
'fn':_0x17d645['onload']
}]:[],_0x22b53a['_onloaderror']=_0x17d645['onloaderror']?[{
'fn':_0x17d645['onloaderror']
}]:[],_0x22b53a['_onplayerror']=_0x17d645['onplayerror']?[{
'fn':_0x17d645['onplayerror']
}]:[],_0x22b53a['_onpause']=_0x17d645['onpause']?[{
'fn':_0x17d645['onpause']
}]:[],_0x22b53a['_onplay']=_0x17d645['onplay']?[{
'fn':_0x17d645['onplay']
}]:[],_0x22b53a['_onstop']=_0x17d645['onstop']?[{
'fn':_0x17d645['onstop']
}]:[],_0x22b53a['_onmute']=_0x17d645['onmute']?[{
'fn':_0x17d645['onmute']
}]:[],_0x22b53a['_onvolume']=_0x17d645['onvolume']?[{
'fn':_0x17d645['onvolume']
}]:[],_0x22b53a['_onrate']=_0x17d645['onrate']?[{
'fn':_0x17d645['onrate']
}]:[],_0x22b53a['_onseek']=_0x17d645['onseek']?[{
'fn':_0x17d645['onseek']
}]:[],_0x22b53a['_onunlock']=_0x17d645['onunlock']?[{
'fn':_0x17d645['onunlock']
}]:[],_0x22b53a['_onresume']=[],_0x22b53a['_webAudio']=_0x593c7c['usingWebAudio']&&!_0x22b53a['_html5'],'undefined'!==typeof _0x593c7c['ctx']&&_0x593c7c['ctx']&&_0x593c7c['autoUnlock']&&_0x593c7c['_unlockAudio'](),_0x593c7c['_howls']['push'](_0x22b53a),_0x22b53a['_autoplay']&&_0x22b53a['_queue']['push']({
'event':'play','action':function(){
_0x22b53a['play']();

}
}),_0x22b53a['_preload']&&'none'!==_0x22b53a['_preload']&&_0x22b53a['load'](),_0x22b53a;

},'load':function(){
var _0x434e79=null;
if(_0x593c7c['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x484394=0x0;
_0x484394<this['_src']['length'];
_0x484394++){
var _0x57106b,_0x4e5dd3;
if(this['_format']&&this['_format'][_0x484394])_0x57106b=this['_format'][_0x484394];
else{
_0x4e5dd3=this['_src'][_0x484394];
if('string'!==typeof _0x4e5dd3){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x57106b=/^data:audio\/([^;
,]+);
/i['exec'](_0x4e5dd3))||(_0x57106b=/\.([^.]+)$/['exec'](_0x4e5dd3['split']('?',0x1)[0x0])),_0x57106b&&(_0x57106b=_0x57106b[0x1]['toLowerCase']());

}_0x57106b||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x57106b&&_0x593c7c['codecs'](_0x57106b)){
_0x434e79=this['_src'][_0x484394];
break;

}
}if(_0x434e79){
this['_src']=_0x434e79,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x434e79['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x4f41f8(this);
if(this['_webAudio']){
var _0x1f2b0f=this,_0x23c802=_0x1f2b0f['_src'];
if(_0x4a6903[_0x23c802])_0x1f2b0f['_duration']=_0x4a6903[_0x23c802]['duration'],_0x2a599a(_0x1f2b0f);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x23c802)){
_0x434e79=atob(_0x23c802['split'](',')[0x1]),_0x484394=new Uint8Array(_0x434e79['length']);
for(_0x57106b=0x0;
_0x57106b<_0x434e79['length'];
++_0x57106b)_0x484394[_0x57106b]=_0x434e79['charCodeAt'](_0x57106b);
_0x42d9cf(_0x484394['buffer'],_0x1f2b0f);

}else{
var _0x72d9e5=new XMLHttpRequest();
_0x72d9e5['open'](_0x1f2b0f['_xhr']['method'],_0x23c802,!0x0),_0x72d9e5['withCredentials']=_0x1f2b0f['_xhr']['withCredentials'],_0x72d9e5['responseType']='arraybuffer',_0x1f2b0f['_xhr']['headers']&&Object['keys'](_0x1f2b0f['_xhr']['headers'])['forEach'](function(_0x1ea204){
_0x72d9e5['setRequestHeader'](_0x1ea204,_0x1f2b0f['_xhr']['headers'][_0x1ea204]);

}),_0x72d9e5['onload']=function(){
var _0x1aaf3e=(_0x72d9e5['status']+'')[0x0];
'0'!==_0x1aaf3e&&'2'!==_0x1aaf3e&&'3'!==_0x1aaf3e?_0x1f2b0f['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x72d9e5['status']+'.'):_0x42d9cf(_0x72d9e5['response'],_0x1f2b0f);

},_0x72d9e5['onerror']=function(){
_0x1f2b0f['_webAudio']&&(_0x1f2b0f['_html5']=!0x0,_0x1f2b0f['_webAudio']=!0x1,_0x1f2b0f['_sounds']=[],delete _0x4a6903[_0x23c802],_0x1f2b0f['load']());

};
try{
_0x72d9e5['send']();

}catch(_0x2aff3a){
_0x72d9e5['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x228db7,_0x34bc5a){
var _0x1a933e=this,_0x58adee=null;
if('number'===typeof _0x228db7)_0x58adee=_0x228db7,_0x228db7=null;
else{
if('string'===typeof _0x228db7&&'loaded'===_0x1a933e['_state']&&!_0x1a933e['_sprite'][_0x228db7])return null;
if('undefined'===typeof _0x228db7&&(_0x228db7='__default',!_0x1a933e['_playLock'])){
for(var _0x3900b4=0x0,_0x11e245=0x0;
_0x11e245<_0x1a933e['_sounds']['length'];
_0x11e245++)_0x1a933e['_sounds'][_0x11e245]['_paused']&&!_0x1a933e['_sounds'][_0x11e245]['_ended']&&(_0x3900b4++,_0x58adee=_0x1a933e['_sounds'][_0x11e245]['_id']);
0x1===_0x3900b4?_0x228db7=null:_0x58adee=null;

}
}var _0x193d0f=_0x58adee?_0x1a933e['_soundById'](_0x58adee):_0x1a933e['_inactiveSound']();
if(!_0x193d0f)return null;
_0x58adee&&!_0x228db7&&(_0x228db7=_0x193d0f['_sprite']||'__default');
if('loaded'!==_0x1a933e['_state']){
_0x193d0f['_sprite']=_0x228db7,_0x193d0f['_ended']=!0x1;
var _0x3853b1=_0x193d0f['_id'];
return _0x1a933e['_queue']['push']({
'event':'play','action':function(){
_0x1a933e['play'](_0x3853b1);

}
}),_0x3853b1;

}if(_0x58adee&&!_0x193d0f['_paused'])return _0x34bc5a||_0x1a933e['_loadQueue']('play'),_0x193d0f['_id'];
_0x1a933e['_webAudio']&&_0x593c7c['_autoResume']();
var _0x3d1cd8=Math['max'](0x0,0x0<_0x193d0f['_seek']?_0x193d0f['_seek']:_0x1a933e['_sprite'][_0x228db7][0x0]/0x3e8),_0x19e6b8=Math['max'](0x0,(_0x1a933e['_sprite'][_0x228db7][0x0]+_0x1a933e['_sprite'][_0x228db7][0x1])/0x3e8-_0x3d1cd8),_0x3cf5ad=0x3e8*_0x19e6b8/Math['abs'](_0x193d0f['_rate']),_0x49071e=_0x1a933e['_sprite'][_0x228db7][0x0]/0x3e8,_0x3f9622=(_0x1a933e['_sprite'][_0x228db7][0x0]+_0x1a933e['_sprite'][_0x228db7][0x1])/0x3e8;
_0x193d0f['_sprite']=_0x228db7,_0x193d0f['_ended']=!0x1;
var _0x323fcb=function(){
_0x193d0f['_paused']=!0x1,_0x193d0f['_seek']=_0x3d1cd8,_0x193d0f['_start']=_0x49071e,_0x193d0f['_stop']=_0x3f9622,_0x193d0f['_loop']=!(!_0x193d0f['_loop']&&!_0x1a933e['_sprite'][_0x228db7][0x2]);

};
if(_0x3d1cd8>=_0x3f9622)_0x1a933e['_ended'](_0x193d0f);
else{
var _0x1a1f51=_0x193d0f['_node'];
if(_0x1a933e['_webAudio'])_0x58adee=function(){
_0x1a933e['_playLock']=!0x1,_0x323fcb(),_0x1a933e['_refreshBuffer'](_0x193d0f),_0x1a1f51['gain']['setValueAtTime'](_0x193d0f['_muted']||_0x1a933e['_muted']?0x0:_0x193d0f['_volume'],_0x593c7c['ctx']['currentTime']),_0x193d0f['_playStart']=_0x593c7c['ctx']['currentTime'],'undefined'===typeof _0x1a1f51['bufferSource']['start']?_0x193d0f['_loop']?_0x1a1f51['bufferSource']['noteGrainOn'](0x0,_0x3d1cd8,0x15180):_0x1a1f51['bufferSource']['noteGrainOn'](0x0,_0x3d1cd8,_0x19e6b8):_0x193d0f['_loop']?_0x1a1f51['bufferSource']['start'](0x0,_0x3d1cd8,0x15180):_0x1a1f51['bufferSource']['start'](0x0,_0x3d1cd8,_0x19e6b8),Infinity!==_0x3cf5ad&&(_0x1a933e['_endTimers'][_0x193d0f['_id']]=setTimeout(_0x1a933e['_ended']['bind'](_0x1a933e,_0x193d0f),_0x3cf5ad)),_0x34bc5a||setTimeout(function(){
_0x1a933e['_emit']('play',_0x193d0f['_id']),_0x1a933e['_loadQueue']();

},0x0);

},'running'===_0x593c7c['state']&&'interrupted'!==_0x593c7c['ctx']['state']?_0x58adee():(_0x1a933e['_playLock']=!0x0,_0x1a933e['once']('resume',_0x58adee),_0x1a933e['_clearTimer'](_0x193d0f['_id']));
else{
var _0x1052c0=function(){
_0x1a1f51['currentTime']=_0x3d1cd8,_0x1a1f51['muted']=_0x193d0f['_muted']||_0x1a933e['_muted']||_0x593c7c['_muted']||_0x1a1f51['muted'],_0x1a1f51['volume']=_0x193d0f['_volume']*_0x593c7c['volume'](),_0x1a1f51['playbackRate']=_0x193d0f['_rate'];
try{
var _0x17e5d3=_0x1a1f51['play']();
_0x17e5d3&&'undefined'!==typeof Promise&&(_0x17e5d3 instanceof Promise||'function'===typeof _0x17e5d3['then'])?(_0x1a933e['_playLock']=!0x0,_0x323fcb(),_0x17e5d3['then'](function(){
_0x1a933e['_playLock']=!0x1,_0x1a1f51['_unlocked']=!0x0,_0x34bc5a||(_0x1a933e['_emit']('play',_0x193d0f['_id']),_0x1a933e['_loadQueue']());

})['catch'](function(){
_0x1a933e['_playLock']=!0x1,_0x1a933e['_emit']('playerror',_0x193d0f['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x193d0f['_ended']=!0x0,_0x193d0f['_paused']=!0x0;

})):_0x34bc5a||(_0x1a933e['_playLock']=!0x1,_0x323fcb(),_0x1a933e['_emit']('play',_0x193d0f['_id']),_0x1a933e['_loadQueue']()),_0x1a1f51['playbackRate']=_0x193d0f['_rate'],_0x1a1f51['paused']?_0x1a933e['_emit']('playerror',_0x193d0f['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x228db7||_0x193d0f['_loop']?_0x1a933e['_endTimers'][_0x193d0f['_id']]=setTimeout(_0x1a933e['_ended']['bind'](_0x1a933e,_0x193d0f),_0x3cf5ad):(_0x1a933e['_endTimers'][_0x193d0f['_id']]=function(){
_0x1a933e['_ended'](_0x193d0f),_0x1a1f51['removeEventListener']('ended',_0x1a933e['_endTimers'][_0x193d0f['_id']],!0x1);

},_0x1a1f51['addEventListener']('ended',_0x1a933e['_endTimers'][_0x193d0f['_id']],!0x1));

}catch(_0x2c7726){
_0x1a933e['_emit']('playerror',_0x193d0f['_id'],_0x2c7726);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x1a1f51['src']&&(_0x1a1f51['src']=_0x1a933e['_src'],_0x1a1f51['load']()),_0x58adee=window&&window['ejecta']||!_0x1a1f51['readyState']&&_0x593c7c['_navigator']['isCocoonJS'];
if(0x3<=_0x1a1f51['readyState']||_0x58adee)_0x1052c0();
else{
_0x1a933e['_playLock']=!0x0;
var _0xc0cf0d=function(){
_0x1052c0(),_0x1a1f51['removeEventListener'](_0x593c7c['_canPlayEvent'],_0xc0cf0d,!0x1);

};
_0x1a1f51['addEventListener'](_0x593c7c['_canPlayEvent'],_0xc0cf0d,!0x1),_0x1a933e['_clearTimer'](_0x193d0f['_id']);

}
}return _0x193d0f['_id'];

}
},'pause':function(_0x81905b,_0x5da7fd){
var _0x340cad=this;
if('loaded'!==_0x340cad['_state']||_0x340cad['_playLock'])return _0x340cad['_queue']['push']({
'event':'pause','action':function(){
_0x340cad['pause'](_0x81905b);

}
}),_0x340cad;
for(var _0x55f8ad=_0x340cad['_getSoundIds'](_0x81905b),_0x45af0c=0x0;
_0x45af0c<_0x55f8ad['length'];
_0x45af0c++){
_0x340cad['_clearTimer'](_0x55f8ad[_0x45af0c]);
var _0x20c69d=_0x340cad['_soundById'](_0x55f8ad[_0x45af0c]);
if(_0x20c69d&&!_0x20c69d['_paused']&&(_0x20c69d['_seek']=_0x340cad['seek'](_0x55f8ad[_0x45af0c]),_0x20c69d['_rateSeek']=0x0,_0x20c69d['_paused']=!0x0,_0x340cad['_stopFade'](_0x55f8ad[_0x45af0c]),_0x20c69d['_node'])){
if(_0x340cad['_webAudio']){
if(!_0x20c69d['_node']['bufferSource'])continue;
'undefined'===typeof _0x20c69d['_node']['bufferSource']['stop']?_0x20c69d['_node']['bufferSource']['noteOff'](0x0):_0x20c69d['_node']['bufferSource']['stop'](0x0),_0x340cad['_cleanBuffer'](_0x20c69d['_node']);

}else(!isNaN(_0x20c69d['_node']['duration'])||Infinity===_0x20c69d['_node']['duration'])&&_0x20c69d['_node']['pause']();

}_0x5da7fd||_0x340cad['_emit']('pause',_0x20c69d?_0x20c69d['_id']:null);

}return _0x340cad;

},'stop':function(_0x2570e9,_0x37f3d4){
var _0x19c5b2=this;
if('loaded'!==_0x19c5b2['_state']||_0x19c5b2['_playLock'])return _0x19c5b2['_queue']['push']({
'event':'stop','action':function(){
_0x19c5b2['stop'](_0x2570e9);

}
}),_0x19c5b2;
for(var _0x58892d=_0x19c5b2['_getSoundIds'](_0x2570e9),_0x52c6ff=0x0;
_0x52c6ff<_0x58892d['length'];
_0x52c6ff++){
_0x19c5b2['_clearTimer'](_0x58892d[_0x52c6ff]);
var _0x22c22d=_0x19c5b2['_soundById'](_0x58892d[_0x52c6ff]);
if(_0x22c22d){
_0x22c22d['_seek']=_0x22c22d['_start']||0x0,_0x22c22d['_rateSeek']=0x0,_0x22c22d['_paused']=!0x0,_0x22c22d['_ended']=!0x0,_0x19c5b2['_stopFade'](_0x58892d[_0x52c6ff]);
if(_0x22c22d['_node']){
if(_0x19c5b2['_webAudio'])_0x22c22d['_node']['bufferSource']&&('undefined'===typeof _0x22c22d['_node']['bufferSource']['stop']?_0x22c22d['_node']['bufferSource']['noteOff'](0x0):_0x22c22d['_node']['bufferSource']['stop'](0x0),_0x19c5b2['_cleanBuffer'](_0x22c22d['_node']));
else{
if(!isNaN(_0x22c22d['_node']['duration'])||Infinity===_0x22c22d['_node']['duration'])_0x22c22d['_node']['currentTime']=_0x22c22d['_start']||0x0,_0x22c22d['_node']['pause'](),Infinity===_0x22c22d['_node']['duration']&&_0x19c5b2['_clearSound'](_0x22c22d['_node']);

}
}_0x37f3d4||_0x19c5b2['_emit']('stop',_0x22c22d['_id']);

}
}return _0x19c5b2;

},'mute':function(_0x4da132,_0x49ef67){
var _0x37771c=this;
if('loaded'!==_0x37771c['_state']||_0x37771c['_playLock'])return _0x37771c['_queue']['push']({
'event':'mute','action':function(){
_0x37771c['mute'](_0x4da132,_0x49ef67);

}
}),_0x37771c;
if('undefined'===typeof _0x49ef67){
if('boolean'===typeof _0x4da132)_0x37771c['_muted']=_0x4da132;
else return _0x37771c['_muted'];

}for(var _0x45a377=_0x37771c['_getSoundIds'](_0x49ef67),_0x360c70=0x0;
_0x360c70<_0x45a377['length'];
_0x360c70++){
var _0x44e92d=_0x37771c['_soundById'](_0x45a377[_0x360c70]);
_0x44e92d&&(_0x44e92d['_muted']=_0x4da132,_0x44e92d['_interval']&&_0x37771c['_stopFade'](_0x44e92d['_id']),_0x37771c['_webAudio']&&_0x44e92d['_node']?_0x44e92d['_node']['gain']['setValueAtTime'](_0x4da132?0x0:_0x44e92d['_volume'],_0x593c7c['ctx']['currentTime']):_0x44e92d['_node']&&(_0x44e92d['_node']['muted']=_0x593c7c['_muted']?!0x0:_0x4da132),_0x37771c['_emit']('mute',_0x44e92d['_id']));

}return _0x37771c;

},'volume':function(){
var _0x3a1741=this,_0x50729d=arguments,_0x24fc02,_0x4815ae;
if(0x0===_0x50729d['length'])return _0x3a1741['_volume'];
0x1===_0x50729d['length']||0x2===_0x50729d['length']&&'undefined'===typeof _0x50729d[0x1]?0x0<=_0x3a1741['_getSoundIds']()['indexOf'](_0x50729d[0x0])?_0x4815ae=parseInt(_0x50729d[0x0],0xa):_0x24fc02=parseFloat(_0x50729d[0x0]):0x2<=_0x50729d['length']&&(_0x24fc02=parseFloat(_0x50729d[0x0]),_0x4815ae=parseInt(_0x50729d[0x1],0xa));
var _0x391339;
if('undefined'!==typeof _0x24fc02&&0x0<=_0x24fc02&&0x1>=_0x24fc02){
if('loaded'!==_0x3a1741['_state']||_0x3a1741['_playLock'])return _0x3a1741['_queue']['push']({
'event':'volume','action':function(){
_0x3a1741['volume']['apply'](_0x3a1741,_0x50729d);

}
}),_0x3a1741;
'undefined'===typeof _0x4815ae&&(_0x3a1741['_volume']=_0x24fc02),_0x4815ae=_0x3a1741['_getSoundIds'](_0x4815ae);
for(var _0x848bf5=0x0;
_0x848bf5<_0x4815ae['length'];
_0x848bf5++)if(_0x391339=_0x3a1741['_soundById'](_0x4815ae[_0x848bf5]))_0x391339['_volume']=_0x24fc02,_0x50729d[0x2]||_0x3a1741['_stopFade'](_0x4815ae[_0x848bf5]),_0x3a1741['_webAudio']&&_0x391339['_node']&&!_0x391339['_muted']?_0x391339['_node']['gain']['setValueAtTime'](_0x24fc02,_0x593c7c['ctx']['currentTime']):_0x391339['_node']&&!_0x391339['_muted']&&(_0x391339['_node']['volume']=_0x24fc02*_0x593c7c['volume']()),_0x3a1741['_emit']('volume',_0x391339['_id']);

}else return(_0x391339=_0x4815ae?_0x3a1741['_soundById'](_0x4815ae):_0x3a1741['_sounds'][0x0])?_0x391339['_volume']:0x0;
return _0x3a1741;

},'fade':function(_0x49b522,_0x8536bb,_0x57fff9,_0xe3fe2){
var _0x5404df=this;
if('loaded'!==_0x5404df['_state']||_0x5404df['_playLock'])return _0x5404df['_queue']['push']({
'event':'fade','action':function(){
_0x5404df['fade'](_0x49b522,_0x8536bb,_0x57fff9,_0xe3fe2);

}
}),_0x5404df;
_0x49b522=Math['min'](Math['max'](0x0,parseFloat(_0x49b522)),0x1),_0x8536bb=Math['min'](Math['max'](0x0,parseFloat(_0x8536bb)),0x1),_0x57fff9=parseFloat(_0x57fff9),_0x5404df['volume'](_0x49b522,_0xe3fe2);
for(var _0x43f308=_0x5404df['_getSoundIds'](_0xe3fe2),_0x2ae294=0x0;
_0x2ae294<_0x43f308['length'];
_0x2ae294++){
var _0x13ef04=_0x5404df['_soundById'](_0x43f308[_0x2ae294]);
if(_0x13ef04){
_0xe3fe2||_0x5404df['_stopFade'](_0x43f308[_0x2ae294]);
if(_0x5404df['_webAudio']&&!_0x13ef04['_muted']){
var _0x1ea740=_0x593c7c['ctx']['currentTime'],_0x55381a=_0x1ea740+_0x57fff9/0x3e8;
_0x13ef04['_volume']=_0x49b522,_0x13ef04['_node']['gain']['setValueAtTime'](_0x49b522,_0x1ea740),_0x13ef04['_node']['gain']['linearRampToValueAtTime'](_0x8536bb,_0x55381a);

}_0x5404df['_startFadeInterval'](_0x13ef04,_0x49b522,_0x8536bb,_0x57fff9,_0x43f308[_0x2ae294],'undefined'===typeof _0xe3fe2);

}
}return _0x5404df;

},'_startFadeInterval':function(_0x2b393a,_0x218ef3,_0x37a67e,_0x398a17,_0x126a36,_0x100c9d){
var _0x32674b=this,_0x22ec11=_0x218ef3,_0x1990ce=_0x37a67e-_0x218ef3;
_0x126a36=Math['abs'](_0x1990ce/0.01),_0x126a36=Math['max'](0x4,0x0<_0x126a36?_0x398a17/_0x126a36:_0x398a17);
var _0x2834ef=Date['now']();
_0x2b393a['_fadeTo']=_0x37a67e,_0x2b393a['_interval']=setInterval(function(){
var _0x3f6671=(Date['now']()-_0x2834ef)/_0x398a17;
_0x2834ef=Date['now'](),_0x22ec11+=_0x1990ce*_0x3f6671,_0x22ec11=0x0>_0x1990ce?Math['max'](_0x37a67e,_0x22ec11):Math['min'](_0x37a67e,_0x22ec11),_0x22ec11=Math['round'](0x64*_0x22ec11)/0x64,_0x32674b['_webAudio']?_0x2b393a['_volume']=_0x22ec11:_0x32674b['volume'](_0x22ec11,_0x2b393a['_id'],!0x0),_0x100c9d&&(_0x32674b['_volume']=_0x22ec11);
if(_0x37a67e<_0x218ef3&&_0x22ec11<=_0x37a67e||_0x37a67e>_0x218ef3&&_0x22ec11>=_0x37a67e)clearInterval(_0x2b393a['_interval']),_0x2b393a['_interval']=null,_0x2b393a['_fadeTo']=null,_0x32674b['volume'](_0x37a67e,_0x2b393a['_id']),_0x32674b['_emit']('fade',_0x2b393a['_id']);

},_0x126a36);

},'_stopFade':function(_0x3b6ae0){
var _0x2a5e91=this['_soundById'](_0x3b6ae0);
return _0x2a5e91&&_0x2a5e91['_interval']&&(this['_webAudio']&&_0x2a5e91['_node']['gain']['cancelScheduledValues'](_0x593c7c['ctx']['currentTime']),clearInterval(_0x2a5e91['_interval']),_0x2a5e91['_interval']=null,this['volume'](_0x2a5e91['_fadeTo'],_0x3b6ae0),_0x2a5e91['_fadeTo']=null,this['_emit']('fade',_0x3b6ae0)),this;

},'loop':function(){
var _0x550d9e=arguments,_0x149bcc,_0x25697c;
if(0x0===_0x550d9e['length'])return this['_loop'];
if(0x1===_0x550d9e['length']){
if('boolean'===typeof _0x550d9e[0x0])this['_loop']=_0x149bcc=_0x550d9e[0x0];
else return(_0x550d9e=this['_soundById'](parseInt(_0x550d9e[0x0],0xa)))?_0x550d9e['_loop']:!0x1;

}else 0x2===_0x550d9e['length']&&(_0x149bcc=_0x550d9e[0x0],_0x25697c=parseInt(_0x550d9e[0x1],0xa));
_0x25697c=this['_getSoundIds'](_0x25697c);
for(var _0x2182f8=0x0;
_0x2182f8<_0x25697c['length'];
_0x2182f8++)if(_0x550d9e=this['_soundById'](_0x25697c[_0x2182f8])){
if(_0x550d9e['_loop']=_0x149bcc,this['_webAudio']&&_0x550d9e['_node']&&_0x550d9e['_node']['bufferSource']&&(_0x550d9e['_node']['bufferSource']['loop']=_0x149bcc))_0x550d9e['_node']['bufferSource']['loopStart']=_0x550d9e['_start']||0x0,_0x550d9e['_node']['bufferSource']['loopEnd']=_0x550d9e['_stop'];

}return this;

},'rate':function(){
var _0x21fd17=this,_0x36b43a=arguments,_0x6fbdfe,_0x34a9eb;
0x0===_0x36b43a['length']?_0x34a9eb=_0x21fd17['_sounds'][0x0]['_id']:0x1===_0x36b43a['length']?0x0<=_0x21fd17['_getSoundIds']()['indexOf'](_0x36b43a[0x0])?_0x34a9eb=parseInt(_0x36b43a[0x0],0xa):_0x6fbdfe=parseFloat(_0x36b43a[0x0]):0x2===_0x36b43a['length']&&(_0x6fbdfe=parseFloat(_0x36b43a[0x0]),_0x34a9eb=parseInt(_0x36b43a[0x1],0xa));
var _0x111f28;
if('number'===typeof _0x6fbdfe){
if('loaded'!==_0x21fd17['_state']||_0x21fd17['_playLock'])return _0x21fd17['_queue']['push']({
'event':'rate','action':function(){
_0x21fd17['rate']['apply'](_0x21fd17,_0x36b43a);

}
}),_0x21fd17;
'undefined'===typeof _0x34a9eb&&(_0x21fd17['_rate']=_0x6fbdfe),_0x34a9eb=_0x21fd17['_getSoundIds'](_0x34a9eb);
for(var _0x134291=0x0;
_0x134291<_0x34a9eb['length'];
_0x134291++)if(_0x111f28=_0x21fd17['_soundById'](_0x34a9eb[_0x134291])){
_0x21fd17['playing'](_0x34a9eb[_0x134291])&&(_0x111f28['_rateSeek']=_0x21fd17['seek'](_0x34a9eb[_0x134291]),_0x111f28['_playStart']=_0x21fd17['_webAudio']?_0x593c7c['ctx']['currentTime']:_0x111f28['_playStart']),_0x111f28['_rate']=_0x6fbdfe,_0x21fd17['_webAudio']&&_0x111f28['_node']&&_0x111f28['_node']['bufferSource']?_0x111f28['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x6fbdfe,_0x593c7c['ctx']['currentTime']):_0x111f28['_node']&&(_0x111f28['_node']['playbackRate']=_0x6fbdfe);
var _0x3e7e35=_0x21fd17['seek'](_0x34a9eb[_0x134291]),_0x3e7e35=0x3e8*((_0x21fd17['_sprite'][_0x111f28['_sprite']][0x0]+_0x21fd17['_sprite'][_0x111f28['_sprite']][0x1])/0x3e8-_0x3e7e35)/Math['abs'](_0x111f28['_rate']);
if(_0x21fd17['_endTimers'][_0x34a9eb[_0x134291]]||!_0x111f28['_paused'])_0x21fd17['_clearTimer'](_0x34a9eb[_0x134291]),_0x21fd17['_endTimers'][_0x34a9eb[_0x134291]]=setTimeout(_0x21fd17['_ended']['bind'](_0x21fd17,_0x111f28),_0x3e7e35);
_0x21fd17['_emit']('rate',_0x111f28['_id']);

}
}else return(_0x111f28=_0x21fd17['_soundById'](_0x34a9eb))?_0x111f28['_rate']:_0x21fd17['_rate'];
return _0x21fd17;

},'seek':function(){
var _0x2001ab=this,_0x25061f=arguments,_0x3034ab,_0x369303;
0x0===_0x25061f['length']?_0x369303=_0x2001ab['_sounds'][0x0]['_id']:0x1===_0x25061f['length']?0x0<=_0x2001ab['_getSoundIds']()['indexOf'](_0x25061f[0x0])?_0x369303=parseInt(_0x25061f[0x0],0xa):_0x2001ab['_sounds']['length']&&(_0x369303=_0x2001ab['_sounds'][0x0]['_id'],_0x3034ab=parseFloat(_0x25061f[0x0])):0x2===_0x25061f['length']&&(_0x3034ab=parseFloat(_0x25061f[0x0]),_0x369303=parseInt(_0x25061f[0x1],0xa));
if('undefined'===typeof _0x369303)return _0x2001ab;
if('loaded'!==_0x2001ab['_state']||_0x2001ab['_playLock'])return _0x2001ab['_queue']['push']({
'event':'seek','action':function(){
_0x2001ab['seek']['apply'](_0x2001ab,_0x25061f);

}
}),_0x2001ab;
var _0x45279c=_0x2001ab['_soundById'](_0x369303);
if(_0x45279c){
if('number'===typeof _0x3034ab&&0x0<=_0x3034ab){
var _0x34080f=_0x2001ab['playing'](_0x369303);
_0x34080f&&_0x2001ab['pause'](_0x369303,!0x0),_0x45279c['_seek']=_0x3034ab,_0x45279c['_ended']=!0x1,_0x2001ab['_clearTimer'](_0x369303),!_0x2001ab['_webAudio']&&_0x45279c['_node']&&!isNaN(_0x45279c['_node']['duration'])&&(_0x45279c['_node']['currentTime']=_0x3034ab);
var _0x2df358=function(){
_0x2001ab['_emit']('seek',_0x369303),_0x34080f&&_0x2001ab['play'](_0x369303,!0x0);

};
if(_0x34080f&&!_0x2001ab['_webAudio']){
var _0x1a5f04=function(){
_0x2001ab['_playLock']?setTimeout(_0x1a5f04,0x0):_0x2df358();

};
setTimeout(_0x1a5f04,0x0);

}else _0x2df358();

}else return _0x2001ab['_webAudio']?(_0x3034ab=_0x2001ab['playing'](_0x369303)?_0x593c7c['ctx']['currentTime']-_0x45279c['_playStart']:0x0,_0x45279c['_seek']+((_0x45279c['_rateSeek']?_0x45279c['_rateSeek']-_0x45279c['_seek']:0x0)+_0x3034ab*Math['abs'](_0x45279c['_rate']))):_0x45279c['_node']['currentTime'];

}return _0x2001ab;

},'playing':function(_0x20f52f){
if('number'===typeof _0x20f52f)return(_0x20f52f=this['_soundById'](_0x20f52f))?!_0x20f52f['_paused']:!0x1;
for(_0x20f52f=0x0;
_0x20f52f<this['_sounds']['length'];
_0x20f52f++)if(!this['_sounds'][_0x20f52f]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x2fa1e2){
var _0x13e768=this['_duration'];
return(_0x2fa1e2=this['_soundById'](_0x2fa1e2))&&(_0x13e768=this['_sprite'][_0x2fa1e2['_sprite']][0x1]/0x3e8),_0x13e768;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x182835=this['_sounds'],_0x3a1191=0x0;
_0x3a1191<_0x182835['length'];
_0x3a1191++)_0x182835[_0x3a1191]['_paused']||this['stop'](_0x182835[_0x3a1191]['_id']),this['_webAudio']||(this['_clearSound'](_0x182835[_0x3a1191]['_node']),_0x182835[_0x3a1191]['_node']['removeEventListener']('error',_0x182835[_0x3a1191]['_errorFn'],!0x1),_0x182835[_0x3a1191]['_node']['removeEventListener'](_0x593c7c['_canPlayEvent'],_0x182835[_0x3a1191]['_loadFn'],!0x1),_0x593c7c['_releaseHtml5Audio'](_0x182835[_0x3a1191]['_node'])),delete _0x182835[_0x3a1191]['_node'],this['_clearTimer'](_0x182835[_0x3a1191]['_id']);
_0x3a1191=_0x593c7c['_howls']['indexOf'](this),0x0<=_0x3a1191&&_0x593c7c['_howls']['splice'](_0x3a1191,0x1),_0x182835=!0x0;
for(_0x3a1191=0x0;
_0x3a1191<_0x593c7c['_howls']['length'];
_0x3a1191++)if(_0x593c7c['_howls'][_0x3a1191]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x593c7c['_howls'][_0x3a1191]['_src'])){
_0x182835=!0x1;
break;

}return _0x4a6903&&_0x182835&&delete _0x4a6903[this['_src']],_0x593c7c['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x4e6f61,_0x3fa8f1,_0x5c7c3e,_0x535aa1){
return _0x4e6f61=this['_on'+_0x4e6f61],'function'===typeof _0x3fa8f1&&_0x4e6f61['push'](_0x535aa1?{
'id':_0x5c7c3e,'fn':_0x3fa8f1,'once':_0x535aa1
}:{
'id':_0x5c7c3e,'fn':_0x3fa8f1
}),this;

},'off':function(_0x28acab,_0xf34d91,_0x3331b1){
var _0x3076c9=this['_on'+_0x28acab],_0x59f8f5=0x0;
'number'===typeof _0xf34d91&&(_0x3331b1=_0xf34d91,_0xf34d91=null);
if(_0xf34d91||_0x3331b1)for(_0x59f8f5=0x0;
_0x59f8f5<_0x3076c9['length'];
_0x59f8f5++){
if(_0x28acab=_0x3331b1===_0x3076c9[_0x59f8f5]['id'],_0xf34d91===_0x3076c9[_0x59f8f5]['fn']&&_0x28acab||!_0xf34d91&&_0x28acab){
_0x3076c9['splice'](_0x59f8f5,0x1);
break;

}
}else{
if(_0x28acab)this['_on'+_0x28acab]=[];
else{
_0xf34d91=Object['keys'](this);
for(_0x59f8f5=0x0;
_0x59f8f5<_0xf34d91['length'];
_0x59f8f5++)0x0===_0xf34d91[_0x59f8f5]['indexOf']('_on')&&Array['isArray'](this[_0xf34d91[_0x59f8f5]])&&(this[_0xf34d91[_0x59f8f5]]=[]);

}
}return this;

},'once':function(_0x110c34,_0x45d66d,_0x3814d6){
return this['on'](_0x110c34,_0x45d66d,_0x3814d6,0x1),this;

},'_emit':function(_0x28d649,_0x4568af,_0x56df45){
for(var _0x1be1b4=this['_on'+_0x28d649],_0xc1f4a8=_0x1be1b4['length']-0x1;
0x0<=_0xc1f4a8;
_0xc1f4a8--)if(!_0x1be1b4[_0xc1f4a8]['id']||_0x1be1b4[_0xc1f4a8]['id']===_0x4568af||'load'===_0x28d649)setTimeout(function(_0x50f935){
_0x50f935['call'](this,_0x4568af,_0x56df45);

}['bind'](this,_0x1be1b4[_0xc1f4a8]['fn']),0x0),_0x1be1b4[_0xc1f4a8]['once']&&this['off'](_0x28d649,_0x1be1b4[_0xc1f4a8]['fn'],_0x1be1b4[_0xc1f4a8]['id']);
return this['_loadQueue'](_0x28d649),this;

},'_loadQueue':function(_0x5a6963){
if(0x0<this['_queue']['length']){
var _0x72bea5=this['_queue'][0x0];
_0x72bea5['event']===_0x5a6963&&(this['_queue']['shift'](),this['_loadQueue']()),_0x5a6963||_0x72bea5['action']();

}return this;

},'_ended':function(_0x586582){
var _0x51b209=_0x586582['_sprite'];
if(!this['_webAudio']&&_0x586582['_node']&&!_0x586582['_node']['paused']&&!_0x586582['_node']['ended']&&_0x586582['_node']['currentTime']<_0x586582['_stop'])return setTimeout(this['_ended']['bind'](this,_0x586582),0x64),this;
_0x51b209=!(!_0x586582['_loop']&&!this['_sprite'][_0x51b209][0x2]),this['_emit']('end',_0x586582['_id']),!this['_webAudio']&&_0x51b209&&this['stop'](_0x586582['_id'],!0x0)['play'](_0x586582['_id']);
if(this['_webAudio']&&_0x51b209){
this['_emit']('play',_0x586582['_id']),_0x586582['_seek']=_0x586582['_start']||0x0,_0x586582['_rateSeek']=0x0,_0x586582['_playStart']=_0x593c7c['ctx']['currentTime'];
var _0x2c8bed=0x3e8*(_0x586582['_stop']-_0x586582['_start'])/Math['abs'](_0x586582['_rate']);
this['_endTimers'][_0x586582['_id']]=setTimeout(this['_ended']['bind'](this,_0x586582),_0x2c8bed);

}return this['_webAudio']&&!_0x51b209&&(_0x586582['_paused']=!0x0,_0x586582['_ended']=!0x0,_0x586582['_seek']=_0x586582['_start']||0x0,_0x586582['_rateSeek']=0x0,this['_clearTimer'](_0x586582['_id']),this['_cleanBuffer'](_0x586582['_node']),_0x593c7c['_autoSuspend']()),!this['_webAudio']&&!_0x51b209&&this['stop'](_0x586582['_id'],!0x0),this;

},'_clearTimer':function(_0x3c4ea2){
if(this['_endTimers'][_0x3c4ea2]){
if('function'!==typeof this['_endTimers'][_0x3c4ea2])clearTimeout(this['_endTimers'][_0x3c4ea2]);
else{
var _0x56d445=this['_soundById'](_0x3c4ea2);
_0x56d445&&_0x56d445['_node']&&_0x56d445['_node']['removeEventListener']('ended',this['_endTimers'][_0x3c4ea2],!0x1);

}delete this['_endTimers'][_0x3c4ea2];

}return this;

},'_soundById':function(_0x4ac4a2){
for(var _0x5c4ec3=0x0;
_0x5c4ec3<this['_sounds']['length'];
_0x5c4ec3++)if(_0x4ac4a2===this['_sounds'][_0x5c4ec3]['_id'])return this['_sounds'][_0x5c4ec3];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x297432=0x0;
_0x297432<this['_sounds']['length'];
_0x297432++)if(this['_sounds'][_0x297432]['_ended'])return this['_sounds'][_0x297432]['reset']();
return new _0x4f41f8(this);

},'_drain':function(){
var _0x40072c=this['_pool'],_0x2a004d=0x0,_0x49ab49=0x0;
if(!(this['_sounds']['length']<_0x40072c)){
for(_0x49ab49=0x0;
_0x49ab49<this['_sounds']['length'];
_0x49ab49++)this['_sounds'][_0x49ab49]['_ended']&&_0x2a004d++;
for(_0x49ab49=this['_sounds']['length']-0x1;
0x0<=_0x49ab49&&!(_0x2a004d<=_0x40072c);
_0x49ab49--)this['_sounds'][_0x49ab49]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x49ab49]['_node']&&this['_sounds'][_0x49ab49]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x49ab49,0x1),_0x2a004d--);

}
},'_getSoundIds':function(_0x2bc34f){
if('undefined'===typeof _0x2bc34f){
_0x2bc34f=[];
for(var _0x40c907=0x0;
_0x40c907<this['_sounds']['length'];
_0x40c907++)_0x2bc34f['push'](this['_sounds'][_0x40c907]['_id']);
return _0x2bc34f;

}return[_0x2bc34f];

},'_refreshBuffer':function(_0x341eb8){
_0x341eb8['_node']['bufferSource']=_0x593c7c['ctx']['createBufferSource'](),_0x341eb8['_node']['bufferSource']['buffer']=_0x4a6903[this['_src']],_0x341eb8['_panner']?_0x341eb8['_node']['bufferSource']['connect'](_0x341eb8['_panner']):_0x341eb8['_node']['bufferSource']['connect'](_0x341eb8['_node']);
if(_0x341eb8['_node']['bufferSource']['loop']=_0x341eb8['_loop'])_0x341eb8['_node']['bufferSource']['loopStart']=_0x341eb8['_start']||0x0,_0x341eb8['_node']['bufferSource']['loopEnd']=_0x341eb8['_stop']||0x0;
return _0x341eb8['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x341eb8['_rate'],_0x593c7c['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x9b1a6){
var _0x2c0611=_0x593c7c['_navigator']&&0x0<=_0x593c7c['_navigator']['vendor']['indexOf']('Apple');
if(_0x593c7c['_scratchBuffer']&&_0x9b1a6['bufferSource']&&(_0x9b1a6['bufferSource']['onended']=null,_0x9b1a6['bufferSource']['disconnect'](0x0),_0x2c0611))try{
_0x9b1a6['bufferSource']['buffer']=_0x593c7c['_scratchBuffer'];

}catch(_0x3c7185){

}return _0x9b1a6['bufferSource']=null,this;

},'_clearSound':function(_0x3c46e9){
/MSIE |Trident\//['test'](_0x593c7c['_navigator']&&_0x593c7c['_navigator']['userAgent'])||(_0x3c46e9['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x4f41f8=function(_0x50ef76){
this['_parent']=_0x50ef76,this['init']();

};
_0x4f41f8['prototype']={
'init':function(){
var _0x2cfe86=this['_parent'];
return this['_muted']=_0x2cfe86['_muted'],this['_loop']=_0x2cfe86['_loop'],this['_volume']=_0x2cfe86['_volume'],this['_rate']=_0x2cfe86['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x593c7c['_counter'],_0x2cfe86['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x5dc425=this['_parent'],_0x25c147=_0x593c7c['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x5dc425['_webAudio']?(this['_node']='undefined'===typeof _0x593c7c['ctx']['createGain']?_0x593c7c['ctx']['createGainNode']():_0x593c7c['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x25c147,_0x593c7c['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x593c7c['masterGain'])):_0x593c7c['noAudio']||(this['_node']=_0x593c7c['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x593c7c['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x5dc425['_src'],this['_node']['preload']=!0x0===_0x5dc425['_preload']?'auto':_0x5dc425['_preload'],this['_node']['volume']=_0x25c147*_0x593c7c['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x109296=this['_parent'];
return this['_muted']=_0x109296['_muted'],this['_loop']=_0x109296['_loop'],this['_volume']=_0x109296['_volume'],this['_rate']=_0x109296['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x593c7c['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x100083=this['_parent'];
_0x100083['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x100083['_sprite'])['length']&&(_0x100083['_sprite']={
'__default':[0x0,0x3e8*_0x100083['_duration']]
}),'loaded'!==_0x100083['_state']&&(_0x100083['_state']='loaded',_0x100083['_emit']('load'),_0x100083['_loadQueue']()),this['_node']['removeEventListener'](_0x593c7c['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x4a6903={

},_0x42d9cf=function(_0x4a4208,_0x42cef9){
var _0x4d42c4=function(){
_0x42cef9['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x3a9524=function(_0x74c630){
_0x74c630&&0x0<_0x42cef9['_sounds']['length']?(_0x4a6903[_0x42cef9['_src']]=_0x74c630,_0x2a599a(_0x42cef9,_0x74c630)):_0x4d42c4();

};
'undefined'!==typeof Promise&&0x1===_0x593c7c['ctx']['decodeAudioData']['length']?_0x593c7c['ctx']['decodeAudioData'](_0x4a4208)['then'](_0x3a9524)['catch'](_0x4d42c4):_0x593c7c['ctx']['decodeAudioData'](_0x4a4208,_0x3a9524,_0x4d42c4);

},_0x2a599a=function(_0x1a4d05,_0x5a3903){
_0x5a3903&&!_0x1a4d05['_duration']&&(_0x1a4d05['_duration']=_0x5a3903['duration']),0x0===Object['keys'](_0x1a4d05['_sprite'])['length']&&(_0x1a4d05['_sprite']={
'__default':[0x0,0x3e8*_0x1a4d05['_duration']]
}),'loaded'!==_0x1a4d05['_state']&&(_0x1a4d05['_state']='loaded',_0x1a4d05['_emit']('load'),_0x1a4d05['_loadQueue']());

},_0x3c7853=function(){
if(_0x593c7c['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x593c7c['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x593c7c['ctx']=new webkitAudioContext():_0x593c7c['usingWebAudio']=!0x1;

}catch(_0x309fa1){
_0x593c7c['usingWebAudio']=!0x1;

}_0x593c7c['ctx']||(_0x593c7c['usingWebAudio']=!0x1);
var _0x4a182a=/iP(hone|od|ad)/['test'](_0x593c7c['_navigator']&&_0x593c7c['_navigator']['platform']),_0x40ddb5=_0x593c7c['_navigator']&&_0x593c7c['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x40ddb5=_0x40ddb5?parseInt(_0x40ddb5[0x1],0xa):null;
_0x4a182a&&_0x40ddb5&&0x9>_0x40ddb5&&(_0x4a182a=/safari/['test'](_0x593c7c['_navigator']&&_0x593c7c['_navigator']['userAgent']['toLowerCase']()),_0x593c7c['_navigator']&&!_0x4a182a&&(_0x593c7c['usingWebAudio']=!0x1)),_0x593c7c['usingWebAudio']&&(_0x593c7c['masterGain']='undefined'===typeof _0x593c7c['ctx']['createGain']?_0x593c7c['ctx']['createGainNode']():_0x593c7c['ctx']['createGain'](),_0x593c7c['masterGain']['gain']['setValueAtTime'](_0x593c7c['_muted']?0x0:_0x593c7c['_volume'],_0x593c7c['ctx']['currentTime']),_0x593c7c['masterGain']['connect'](_0x593c7c['ctx']['destination'])),_0x593c7c['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x593c7c,'Howl':_0x5616f9
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x593c7c,exports['Howl']=_0x5616f9),'undefined'!==typeof global?(global['HowlerGlobal']=_0x45956b,global['Howler']=_0x593c7c,global['Howl']=_0x5616f9,global['Sound']=_0x4f41f8):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x45956b,window['Howler']=_0x593c7c,window['Howl']=_0x5616f9,window['Sound']=_0x4f41f8);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x5aba59){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x2dc773=this['_howls']['length']-0x1;
0x0<=_0x2dc773;
_0x2dc773--)this['_howls'][_0x2dc773]['stereo'](_0x5aba59);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x9f13bb,_0x5a15c6,_0x2756d5){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x5a15c6='number'!==typeof _0x5a15c6?this['_pos'][0x1]:_0x5a15c6,_0x2756d5='number'!==typeof _0x2756d5?this['_pos'][0x2]:_0x2756d5;
if('number'===typeof _0x9f13bb)this['_pos']=[_0x9f13bb,_0x5a15c6,_0x2756d5],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x25665d,_0x46069e,_0x2db023,_0x4b3465,_0xcd6f95,_0x36b9d6){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x584a5e=this['_orientation'];
_0x46069e='number'!==typeof _0x46069e?_0x584a5e[0x1]:_0x46069e,_0x2db023='number'!==typeof _0x2db023?_0x584a5e[0x2]:_0x2db023,_0x4b3465='number'!==typeof _0x4b3465?_0x584a5e[0x3]:_0x4b3465,_0xcd6f95='number'!==typeof _0xcd6f95?_0x584a5e[0x4]:_0xcd6f95,_0x36b9d6='number'!==typeof _0x36b9d6?_0x584a5e[0x5]:_0x36b9d6;
if('number'===typeof _0x25665d)this['_orientation']=[_0x25665d,_0x46069e,_0x2db023,_0x4b3465,_0xcd6f95,_0x36b9d6],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x25665d,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x46069e,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x2db023,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x4b3465,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0xcd6f95,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x36b9d6,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x25665d,_0x46069e,_0x2db023,_0x4b3465,_0xcd6f95,_0x36b9d6);
else return _0x584a5e;
return this;

};
var _0x51a28f=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x28d6e7){
return this['_orientation']=_0x28d6e7['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x28d6e7['stereo']||null,this['_pos']=_0x28d6e7['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x28d6e7['coneInnerAngle']?_0x28d6e7['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x28d6e7['coneOuterAngle']?_0x28d6e7['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x28d6e7['coneOuterGain']?_0x28d6e7['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x28d6e7['distanceModel']?_0x28d6e7['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x28d6e7['maxDistance']?_0x28d6e7['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x28d6e7['panningModel']?_0x28d6e7['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x28d6e7['refDistance']?_0x28d6e7['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x28d6e7['rolloffFactor']?_0x28d6e7['rolloffFactor']:0x1
},this['_onstereo']=_0x28d6e7['onstereo']?[{
'fn':_0x28d6e7['onstereo']
}]:[],this['_onpos']=_0x28d6e7['onpos']?[{
'fn':_0x28d6e7['onpos']
}]:[],this['_onorientation']=_0x28d6e7['onorientation']?[{
'fn':_0x28d6e7['onorientation']
}]:[],_0x51a28f['call'](this,_0x28d6e7);

},Howl['prototype']['stereo']=function(_0x49452a,_0x2a24ba){
var _0xc455ca=this;
if(!_0xc455ca['_webAudio'])return _0xc455ca;
if('loaded'!==_0xc455ca['_state'])return _0xc455ca['_queue']['push']({
'event':'stereo','action':function(){
_0xc455ca['stereo'](_0x49452a,_0x2a24ba);

}
}),_0xc455ca;
var _0xed79de='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x2a24ba){
if('number'===typeof _0x49452a)_0xc455ca['_stereo']=_0x49452a,_0xc455ca['_pos']=[_0x49452a,0x0,0x0];
else return _0xc455ca['_stereo'];

}for(var _0x3e467f=_0xc455ca['_getSoundIds'](_0x2a24ba),_0x27ba6e=0x0;
_0x27ba6e<_0x3e467f['length'];
_0x27ba6e++){
var _0x125ac8=_0xc455ca['_soundById'](_0x3e467f[_0x27ba6e]);
if(_0x125ac8){
if('number'===typeof _0x49452a)_0x125ac8['_stereo']=_0x49452a,_0x125ac8['_pos']=[_0x49452a,0x0,0x0],_0x125ac8['_node']&&(_0x125ac8['_pannerAttr']['panningModel']='equalpower',(!_0x125ac8['_panner']||!_0x125ac8['_panner']['pan'])&&_0x54fb6d(_0x125ac8,_0xed79de),'spatial'===_0xed79de?'undefined'!==typeof _0x125ac8['_panner']['positionX']?(_0x125ac8['_panner']['positionX']['setValueAtTime'](_0x49452a,Howler['ctx']['currentTime']),_0x125ac8['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x125ac8['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x125ac8['_panner']['setPosition'](_0x49452a,0x0,0x0):_0x125ac8['_panner']['pan']['setValueAtTime'](_0x49452a,Howler['ctx']['currentTime'])),_0xc455ca['_emit']('stereo',_0x125ac8['_id']);
else return _0x125ac8['_stereo'];

}
}return _0xc455ca;

},Howl['prototype']['pos']=function(_0x7f3b56,_0x100033,_0x4b2a5d,_0x1632e8){
var _0x454070=this;
if(!_0x454070['_webAudio'])return _0x454070;
if('loaded'!==_0x454070['_state'])return _0x454070['_queue']['push']({
'event':'pos','action':function(){
_0x454070['pos'](_0x7f3b56,_0x100033,_0x4b2a5d,_0x1632e8);

}
}),_0x454070;
_0x100033='number'!==typeof _0x100033?0x0:_0x100033,_0x4b2a5d='number'!==typeof _0x4b2a5d?-0.5:_0x4b2a5d;
if('undefined'===typeof _0x1632e8){
if('number'===typeof _0x7f3b56)_0x454070['_pos']=[_0x7f3b56,_0x100033,_0x4b2a5d];
else return _0x454070['_pos'];

}for(var _0xd60e34=_0x454070['_getSoundIds'](_0x1632e8),_0x2291b5=0x0;
_0x2291b5<_0xd60e34['length'];
_0x2291b5++){
var _0x1e5281=_0x454070['_soundById'](_0xd60e34[_0x2291b5]);
if(_0x1e5281){
if('number'===typeof _0x7f3b56)_0x1e5281['_pos']=[_0x7f3b56,_0x100033,_0x4b2a5d],_0x1e5281['_node']&&((!_0x1e5281['_panner']||_0x1e5281['_panner']['pan'])&&_0x54fb6d(_0x1e5281,'spatial'),'undefined'!==typeof _0x1e5281['_panner']['positionX']?(_0x1e5281['_panner']['positionX']['setValueAtTime'](_0x7f3b56,Howler['ctx']['currentTime']),_0x1e5281['_panner']['positionY']['setValueAtTime'](_0x100033,Howler['ctx']['currentTime']),_0x1e5281['_panner']['positionZ']['setValueAtTime'](_0x4b2a5d,Howler['ctx']['currentTime'])):_0x1e5281['_panner']['setPosition'](_0x7f3b56,_0x100033,_0x4b2a5d)),_0x454070['_emit']('pos',_0x1e5281['_id']);
else return _0x1e5281['_pos'];

}
}return _0x454070;

},Howl['prototype']['orientation']=function(_0x437376,_0x2ae47e,_0x595cfd,_0x383b4d){
var _0x411fa0=this;
if(!_0x411fa0['_webAudio'])return _0x411fa0;
if('loaded'!==_0x411fa0['_state'])return _0x411fa0['_queue']['push']({
'event':'orientation','action':function(){
_0x411fa0['orientation'](_0x437376,_0x2ae47e,_0x595cfd,_0x383b4d);

}
}),_0x411fa0;
_0x2ae47e='number'!==typeof _0x2ae47e?_0x411fa0['_orientation'][0x1]:_0x2ae47e,_0x595cfd='number'!==typeof _0x595cfd?_0x411fa0['_orientation'][0x2]:_0x595cfd;
if('undefined'===typeof _0x383b4d){
if('number'===typeof _0x437376)_0x411fa0['_orientation']=[_0x437376,_0x2ae47e,_0x595cfd];
else return _0x411fa0['_orientation'];

}for(var _0x362e5=_0x411fa0['_getSoundIds'](_0x383b4d),_0x228d16=0x0;
_0x228d16<_0x362e5['length'];
_0x228d16++){
var _0x2f4080=_0x411fa0['_soundById'](_0x362e5[_0x228d16]);
if(_0x2f4080){
if('number'===typeof _0x437376)_0x2f4080['_orientation']=[_0x437376,_0x2ae47e,_0x595cfd],_0x2f4080['_node']&&(_0x2f4080['_panner']||(_0x2f4080['_pos']||(_0x2f4080['_pos']=_0x411fa0['_pos']||[0x0,0x0,-0.5]),_0x54fb6d(_0x2f4080,'spatial')),'undefined'!==typeof _0x2f4080['_panner']['orientationX']?(_0x2f4080['_panner']['orientationX']['setValueAtTime'](_0x437376,Howler['ctx']['currentTime']),_0x2f4080['_panner']['orientationY']['setValueAtTime'](_0x2ae47e,Howler['ctx']['currentTime']),_0x2f4080['_panner']['orientationZ']['setValueAtTime'](_0x595cfd,Howler['ctx']['currentTime'])):_0x2f4080['_panner']['setOrientation'](_0x437376,_0x2ae47e,_0x595cfd)),_0x411fa0['_emit']('orientation',_0x2f4080['_id']);
else return _0x2f4080['_orientation'];

}
}return _0x411fa0;

},Howl['prototype']['pannerAttr']=function(){
var _0x936c6e=arguments,_0x23ea6b,_0x159eed;
if(!this['_webAudio'])return this;
if(0x0===_0x936c6e['length'])return this['_pannerAttr'];
if(0x1===_0x936c6e['length']){
if('object'===typeof _0x936c6e[0x0])_0x23ea6b=_0x936c6e[0x0],'undefined'===typeof _0x159eed&&(_0x23ea6b['pannerAttr']||(_0x23ea6b['pannerAttr']={
'coneInnerAngle':_0x23ea6b['coneInnerAngle'],'coneOuterAngle':_0x23ea6b['coneOuterAngle'],'coneOuterGain':_0x23ea6b['coneOuterGain'],'distanceModel':_0x23ea6b['distanceModel'],'maxDistance':_0x23ea6b['maxDistance'],'refDistance':_0x23ea6b['refDistance'],'rolloffFactor':_0x23ea6b['rolloffFactor'],'panningModel':_0x23ea6b['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x23ea6b['pannerAttr']['coneInnerAngle']?_0x23ea6b['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x23ea6b['pannerAttr']['coneOuterAngle']?_0x23ea6b['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x23ea6b['pannerAttr']['coneOuterGain']?_0x23ea6b['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x23ea6b['pannerAttr']['distanceModel']?_0x23ea6b['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x23ea6b['pannerAttr']['maxDistance']?_0x23ea6b['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x23ea6b['pannerAttr']['refDistance']?_0x23ea6b['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x23ea6b['pannerAttr']['rolloffFactor']?_0x23ea6b['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x23ea6b['pannerAttr']['panningModel']?_0x23ea6b['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x936c6e=this['_soundById'](parseInt(_0x936c6e[0x0],0xa)))?_0x936c6e['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x936c6e['length']&&(_0x23ea6b=_0x936c6e[0x0],_0x159eed=parseInt(_0x936c6e[0x1],0xa));
_0x159eed=this['_getSoundIds'](_0x159eed);
for(var _0x5b3da6=0x0;
_0x5b3da6<_0x159eed['length'];
_0x5b3da6++)if(_0x936c6e=this['_soundById'](_0x159eed[_0x5b3da6])){
var _0xc6d124=_0x936c6e['_pannerAttr'],_0xc6d124={
'coneInnerAngle':'undefined'!==typeof _0x23ea6b['coneInnerAngle']?_0x23ea6b['coneInnerAngle']:_0xc6d124['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x23ea6b['coneOuterAngle']?_0x23ea6b['coneOuterAngle']:_0xc6d124['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x23ea6b['coneOuterGain']?_0x23ea6b['coneOuterGain']:_0xc6d124['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x23ea6b['distanceModel']?_0x23ea6b['distanceModel']:_0xc6d124['distanceModel'],'maxDistance':'undefined'!==typeof _0x23ea6b['maxDistance']?_0x23ea6b['maxDistance']:_0xc6d124['maxDistance'],'refDistance':'undefined'!==typeof _0x23ea6b['refDistance']?_0x23ea6b['refDistance']:_0xc6d124['refDistance'],'rolloffFactor':'undefined'!==typeof _0x23ea6b['rolloffFactor']?_0x23ea6b['rolloffFactor']:_0xc6d124['rolloffFactor'],'panningModel':'undefined'!==typeof _0x23ea6b['panningModel']?_0x23ea6b['panningModel']:_0xc6d124['panningModel']
},_0x52d330=_0x936c6e['_panner'];
_0x52d330?(_0x52d330['coneInnerAngle']=_0xc6d124['coneInnerAngle'],_0x52d330['coneOuterAngle']=_0xc6d124['coneOuterAngle'],_0x52d330['coneOuterGain']=_0xc6d124['coneOuterGain'],_0x52d330['distanceModel']=_0xc6d124['distanceModel'],_0x52d330['maxDistance']=_0xc6d124['maxDistance'],_0x52d330['refDistance']=_0xc6d124['refDistance'],_0x52d330['rolloffFactor']=_0xc6d124['rolloffFactor'],_0x52d330['panningModel']=_0xc6d124['panningModel']):(_0x936c6e['_pos']||(_0x936c6e['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x54fb6d(_0x936c6e,'spatial'));

}return this;

};
var _0xfc7b83=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x4ed71b=this['_parent'];
this['_orientation']=_0x4ed71b['_orientation'],this['_stereo']=_0x4ed71b['_stereo'],this['_pos']=_0x4ed71b['_pos'],this['_pannerAttr']=_0x4ed71b['_pannerAttr'],_0xfc7b83['call'](this),this['_stereo']?_0x4ed71b['stereo'](this['_stereo']):this['_pos']&&_0x4ed71b['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x29c5a8=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x30dd6c=this['_parent'];
return this['_orientation']=_0x30dd6c['_orientation'],this['_stereo']=_0x30dd6c['_stereo'],this['_pos']=_0x30dd6c['_pos'],this['_pannerAttr']=_0x30dd6c['_pannerAttr'],this['_stereo']?_0x30dd6c['stereo'](this['_stereo']):this['_pos']?_0x30dd6c['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x30dd6c['_refreshBuffer'](this)),_0x29c5a8['call'](this);

};
var _0x54fb6d=function(_0x2447b8,_0x2b33a9){
'spatial'===(_0x2b33a9||'spatial')?(_0x2447b8['_panner']=Howler['ctx']['createPanner'](),_0x2447b8['_panner']['coneInnerAngle']=_0x2447b8['_pannerAttr']['coneInnerAngle'],_0x2447b8['_panner']['coneOuterAngle']=_0x2447b8['_pannerAttr']['coneOuterAngle'],_0x2447b8['_panner']['coneOuterGain']=_0x2447b8['_pannerAttr']['coneOuterGain'],_0x2447b8['_panner']['distanceModel']=_0x2447b8['_pannerAttr']['distanceModel'],_0x2447b8['_panner']['maxDistance']=_0x2447b8['_pannerAttr']['maxDistance'],_0x2447b8['_panner']['refDistance']=_0x2447b8['_pannerAttr']['refDistance'],_0x2447b8['_panner']['rolloffFactor']=_0x2447b8['_pannerAttr']['rolloffFactor'],_0x2447b8['_panner']['panningModel']=_0x2447b8['_pannerAttr']['panningModel'],'undefined'!==typeof _0x2447b8['_panner']['positionX']?(_0x2447b8['_panner']['positionX']['setValueAtTime'](_0x2447b8['_pos'][0x0],Howler['ctx']['currentTime']),_0x2447b8['_panner']['positionY']['setValueAtTime'](_0x2447b8['_pos'][0x1],Howler['ctx']['currentTime']),_0x2447b8['_panner']['positionZ']['setValueAtTime'](_0x2447b8['_pos'][0x2],Howler['ctx']['currentTime'])):_0x2447b8['_panner']['setPosition'](_0x2447b8['_pos'][0x0],_0x2447b8['_pos'][0x1],_0x2447b8['_pos'][0x2]),'undefined'!==typeof _0x2447b8['_panner']['orientationX']?(_0x2447b8['_panner']['orientationX']['setValueAtTime'](_0x2447b8['_orientation'][0x0],Howler['ctx']['currentTime']),_0x2447b8['_panner']['orientationY']['setValueAtTime'](_0x2447b8['_orientation'][0x1],Howler['ctx']['currentTime']),_0x2447b8['_panner']['orientationZ']['setValueAtTime'](_0x2447b8['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x2447b8['_panner']['setOrientation'](_0x2447b8['_orientation'][0x0],_0x2447b8['_orientation'][0x1],_0x2447b8['_orientation'][0x2])):(_0x2447b8['_panner']=Howler['ctx']['createStereoPanner'](),_0x2447b8['_panner']['pan']['setValueAtTime'](_0x2447b8['_stereo'],Howler['ctx']['currentTime'])),_0x2447b8['_panner']['connect'](_0x2447b8['_node']),_0x2447b8['_paused']||_0x2447b8['_parent']['pause'](_0x2447b8['_id'],!0x0)['play'](_0x2447b8['_id'],!0x0);

};

}()),!function(_0x3c7e5a,_0x4fae6f){
'object'==typeof exports&&'undefined'!=typeof module?_0x4fae6f():'function'==typeof define&&define['amd']?define(_0x4fae6f):_0x4fae6f();

}(0x0,function(){
function _0x51da26(_0x3697dc){
var _0x21eb62=this['constructor'];
return this['then'](function(_0xb66b8a){
return _0x21eb62['resolve'](_0x3697dc())['then'](function(){
return _0xb66b8a;

});

},function(_0xd3435a){
return _0x21eb62['resolve'](_0x3697dc())['then'](function(){
return _0x21eb62['reject'](_0xd3435a);

});

});

}function _0x2f7210(){

}function _0x4006e2(_0x3b7c6c){
if(!(this instanceof _0x4006e2))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x3b7c6c)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x6dcf89(_0x3b7c6c,this);

}function _0x10cb2d(_0x1de2aa,_0xaa254d){
for(;
0x3===_0x1de2aa['_state'];
)_0x1de2aa=_0x1de2aa['_value'];
0x0!==_0x1de2aa['_state']?(_0x1de2aa['_handled']=!0x0,_0x4006e2['_immediateFn'](function(){
var _0x407b99=0x1===_0x1de2aa['_state']?_0xaa254d['onFulfilled']:_0xaa254d['onRejected'];
if(null!==_0x407b99){
var _0x7e25a7;
try{
_0x7e25a7=_0x407b99(_0x1de2aa['_value']);

}catch(_0x3008f8){
return void _0x390aab(_0xaa254d['promise'],_0x3008f8);

}_0x20b108(_0xaa254d['promise'],_0x7e25a7);

}else(0x1===_0x1de2aa['_state']?_0x20b108:_0x390aab)(_0xaa254d['promise'],_0x1de2aa['_value']);

})):_0x1de2aa['_deferreds']['push'](_0xaa254d);

}function _0x20b108(_0x3b3ad5,_0x3d5068){
try{
if(_0x3d5068===_0x3b3ad5)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x3d5068&&('object'==typeof _0x3d5068||'function'==typeof _0x3d5068)){
var _0x468797=_0x3d5068['then'];
if(_0x3d5068 instanceof _0x4006e2)return _0x3b3ad5['_state']=0x3,_0x3b3ad5['_value']=_0x3d5068,void _0x1263e4(_0x3b3ad5);
if('function'==typeof _0x468797)return void _0x6dcf89(function(){
_0x468797['apply'](_0x3d5068,arguments);

},_0x3b3ad5);

}_0x3b3ad5['_state']=0x1,_0x3b3ad5['_value']=_0x3d5068,_0x1263e4(_0x3b3ad5);

}catch(_0x400b0a){
_0x390aab(_0x3b3ad5,_0x400b0a);

}
}function _0x390aab(_0xbdea31,_0x2986b9){
_0xbdea31['_state']=0x2,_0xbdea31['_value']=_0x2986b9,_0x1263e4(_0xbdea31);

}function _0x1263e4(_0xb8afdc){
0x2===_0xb8afdc['_state']&&0x0===_0xb8afdc['_deferreds']['length']&&_0x4006e2['_immediateFn'](function(){
_0xb8afdc['_handled']||_0x4006e2['_unhandledRejectionFn'](_0xb8afdc['_value']);

});
for(var _0xf98214=0x0,_0x3824dc=_0xb8afdc['_deferreds']['length'];
_0x3824dc>_0xf98214;
_0xf98214++)_0x10cb2d(_0xb8afdc,_0xb8afdc['_deferreds'][_0xf98214]);
_0xb8afdc['_deferreds']=null;

}function _0x6dcf89(_0x3e8b4b,_0x4e4be6){
var _0x1bc2ef=!0x1;
try{
_0x3e8b4b(function(_0x334c32){
_0x1bc2ef||(_0x1bc2ef=!0x0,_0x20b108(_0x4e4be6,_0x334c32));

},function(_0x41c286){
_0x1bc2ef||(_0x1bc2ef=!0x0,_0x390aab(_0x4e4be6,_0x41c286));

});

}catch(_0x8bc206){
_0x1bc2ef||(_0x1bc2ef=!0x0,_0x390aab(_0x4e4be6,_0x8bc206));

}
}var _0x4e2ddc=setTimeout;
_0x4006e2['prototype']['catch']=function(_0x21a571){
return this['then'](null,_0x21a571);

},_0x4006e2['prototype']['then']=function(_0x23bc71,_0x14cac1){
var _0x47e076=new this['constructor'](_0x2f7210);
return _0x10cb2d(this,new function(_0xa10c42,_0x206c6b,_0x33ba95){
this['onFulfilled']='function'==typeof _0xa10c42?_0xa10c42:null,this['onRejected']='function'==typeof _0x206c6b?_0x206c6b:null,this['promise']=_0x33ba95;

}(_0x23bc71,_0x14cac1,_0x47e076)),_0x47e076;

},_0x4006e2['prototype']['finally']=_0x51da26,_0x4006e2['all']=function(_0x139de9){
return new _0x4006e2(function(_0x37ca82,_0x368fd8){
function _0x952ec8(_0x415eda,_0x52efdf){
try{
if(_0x52efdf&&('object'==typeof _0x52efdf||'function'==typeof _0x52efdf)){
var _0x3304f4=_0x52efdf['then'];
if('function'==typeof _0x3304f4)return void _0x3304f4['call'](_0x52efdf,function(_0x5eae5b){
_0x952ec8(_0x415eda,_0x5eae5b);

},_0x368fd8);

}_0x41a9b5[_0x415eda]=_0x52efdf,0x0==--_0x2dd241&&_0x37ca82(_0x41a9b5);

}catch(_0x7a0de5){
_0x368fd8(_0x7a0de5);

}
}if(!_0x139de9||'undefined'==typeof _0x139de9['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x41a9b5=Array['prototype']['slice']['call'](_0x139de9);
if(0x0===_0x41a9b5['length'])return _0x37ca82([]);
for(var _0x2dd241=_0x41a9b5['length'],_0x4d1003=0x0;
_0x41a9b5['length']>_0x4d1003;
_0x4d1003++)_0x952ec8(_0x4d1003,_0x41a9b5[_0x4d1003]);

});

},_0x4006e2['resolve']=function(_0x5e3a4c){
return _0x5e3a4c&&'object'==typeof _0x5e3a4c&&_0x5e3a4c['constructor']===_0x4006e2?_0x5e3a4c:new _0x4006e2(function(_0x1b6b65){
_0x1b6b65(_0x5e3a4c);

});

},_0x4006e2['reject']=function(_0x166892){
return new _0x4006e2(function(_0x379d0e,_0x4ce18d){
_0x4ce18d(_0x166892);

});

},_0x4006e2['race']=function(_0x2f1b06){
return new _0x4006e2(function(_0x26aa71,_0x4b6d63){
for(var _0x2c65ba=0x0,_0x1d6d79=_0x2f1b06['length'];
_0x1d6d79>_0x2c65ba;
_0x2c65ba++)_0x2f1b06[_0x2c65ba]['then'](_0x26aa71,_0x4b6d63);

});

},_0x4006e2['_immediateFn']='function'==typeof setImmediate&&function(_0x4ebb51){
setImmediate(_0x4ebb51);

}||function(_0x1d8bdb){
_0x4e2ddc(_0x1d8bdb,0x0);

},_0x4006e2['_unhandledRejectionFn']=function(_0x390274){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x390274);

};
var _0x55c59d=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x55c59d?_0x55c59d['Promise']['prototype']['finally']||(_0x55c59d['Promise']['prototype']['finally']=_0x51da26):_0x55c59d['Promise']=_0x4006e2;

}),(function(){
var _0x552472=(function(){
var _0x3eb27f=!![];
return function(_0x44c3ed,_0x479138){
var _0x167776=_0x3eb27f?function(){
if(_0x479138){
var _0x5aeaae=_0x479138['apply'](_0x44c3ed,arguments);
return _0x479138=null,_0x5aeaae;

}
}:function(){

};
return _0x3eb27f=![],_0x167776;

};

}()),_0x4af677=_0x552472(this,function(){
var _0xb9f727;
try{
var _0x32df7f=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0xb9f727=_0x32df7f();

}catch(_0x3a1b6a){
_0xb9f727=window;

}var _0x558011=new RegExp('[lVhXRJblQzquCqJbNCCALWLCFUuiBGiiZCADvvHEwHIxpHxRlZi]','g'),_0xdef79a='cdnlV-hfXacRJtoblQrzy.maqruCqJbkeNCtjCAs.cLWLoCFmUuiBGiiZCADvvHEwHIxpHxRlZi'['replace'](_0x558011,'')['split'](';
'),_0x43f081,_0x6ff81b,_0x3fea50,_0xa5492,_0x31ad03=function(_0x4fed2e,_0x11de86,_0x328e98){
if(_0x4fed2e['length']!=_0x11de86)return![];
for(var _0x437665=0x0;
_0x437665<_0x11de86;
_0x437665++){
for(var _0x4c4363=0x0;
_0x4c4363<_0x328e98['length'];
_0x4c4363+=0x2){
if(_0x437665==_0x328e98[_0x4c4363]&&_0x4fed2e['charCodeAt'](_0x437665)!=_0x328e98[_0x4c4363+0x1])return![];

}
}return!![];

},_0x1e2737=function(_0x3a05ce,_0xd2f0d3,_0x48e407){
return _0x31ad03(_0xd2f0d3,_0x48e407,_0x3a05ce);

},_0x214c4a=function(_0x1ffeb2,_0x4b9ad2,_0x5ad2e8){
return _0x1e2737(_0x4b9ad2,_0x1ffeb2,_0x5ad2e8);

},_0x5d71c2=function(_0x4a589f,_0x4f1c31,_0x81c0c){
return _0x214c4a(_0x4f1c31,_0x81c0c,_0x4a589f);

};
for(var _0x41e9bf in _0xb9f727){
if(_0x31ad03(_0x41e9bf,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x43f081=_0x41e9bf;
break;

}
}for(var _0x1d8b17 in _0xb9f727[_0x43f081]){
if(_0x5d71c2(0x6,_0x1d8b17,[0x5,0x6e,0x0,0x64])){
_0x6ff81b=_0x1d8b17;
break;

}
}for(var _0x4e5e08 in _0xb9f727[_0x43f081]){
if(_0x214c4a(_0x4e5e08,[0x7,0x6e,0x0,0x6c],0x8)){
_0x3fea50=_0x4e5e08;
break;

}
}if(!('~'>_0x6ff81b))for(var _0x36fceb in _0xb9f727[_0x43f081][_0x3fea50]){
if(_0x1e2737([0x7,0x65,0x0,0x68],_0x36fceb,0x8)){
_0xa5492=_0x36fceb;
break;

}
}if(!_0x43f081||!_0xb9f727[_0x43f081])return;
var _0x18984b=_0xb9f727[_0x43f081][_0x6ff81b],_0x124dfc=!!_0xb9f727[_0x43f081][_0x3fea50]&&_0xb9f727[_0x43f081][_0x3fea50][_0xa5492],_0x4ac6cb=_0x18984b||_0x124dfc;
if(!_0x4ac6cb)return;
var _0x133132=![];
for(var _0x30eb48=0x0;
_0x30eb48<_0xdef79a['length'];
_0x30eb48++){
var _0x6ff81b=_0xdef79a[_0x30eb48],_0x175999=_0x6ff81b[0x0]===String['fromCharCode'](0x2e)?_0x6ff81b['slice'](0x1):_0x6ff81b,_0x338b26=_0x4ac6cb['length']-_0x175999['length'],_0x1af967=_0x4ac6cb['indexOf'](_0x175999,_0x338b26),_0x61469f=_0x1af967!==-0x1&&_0x1af967===_0x338b26;
_0x61469f&&((_0x4ac6cb['length']==_0x6ff81b['length']||_0x6ff81b['indexOf']('.')===0x0)&&(_0x133132=!![]));

}if(!_0x133132){
var _0x4a5e16=new RegExp('[OQOsAMyQNIFMAYfrYzpvNzmVMCvEXwc]','g'),_0x1786f2='aOQboOusAMytQN:blaIFMAYfnkrYzpvNzmVMCvEXwc'['replace'](_0x4a5e16,'');
_0xb9f727[_0x43f081][_0x3fea50]=_0x1786f2;

}
});
_0x4af677();
var _0xe73e99=(function(){
var _0x5ec48e=!![];
return function(_0xedad3a,_0x283c35){
var _0x1f54a8=_0x5ec48e?function(){
if(_0x283c35){
var _0x12b3fb=_0x283c35['apply'](_0xedad3a,arguments);
return _0x283c35=null,_0x12b3fb;

}
}:function(){

};
return _0x5ec48e=![],_0x1f54a8;

};

}()),_0x426f2b=_0xe73e99(this,function(){
var _0x60d783;
try{
var _0x3eba40=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x60d783=_0x3eba40();

}catch(_0x2eb92c){
_0x60d783=window;

}var _0x49d768=_0x60d783['console']=_0x60d783['console']||{

},_0x25379b=['log','warn','info','error','exception','table','trace'];
for(var _0x33cba0=0x0;
_0x33cba0<_0x25379b['length'];
_0x33cba0++){
var _0x2526ce=_0xe73e99['constructor']['prototype']['bind'](_0xe73e99),_0x184ef7=_0x25379b[_0x33cba0],_0x138b2c=_0x49d768[_0x184ef7]||_0x2526ce;
_0x2526ce['__proto__']=_0xe73e99['bind'](_0xe73e99),_0x2526ce['toString']=_0x138b2c['toString']['bind'](_0x138b2c),_0x49d768[_0x184ef7]=_0x2526ce;

}
});
_0x426f2b();
function _0x1b4333(_0x2db6f0,_0x2c027c){
document['addEventListener']?_0x2db6f0['addEventListener']('scroll',_0x2c027c,!0x1):_0x2db6f0['attachEvent']('scroll',_0x2c027c);

}function _0x50baf8(_0x2abd3d){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x2abd3d)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x13f221(_0x4efda7,_0x55dfba){
_0x4efda7['a']['style']['cssText']='max-width:none;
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
font:'+_0x55dfba+';
';

}function _0x189ee4(_0x1fede4){
var _0x5ca51e=_0x1fede4['a']['offsetWidth'],_0x1c28f2=_0x5ca51e+0x64;
return _0x1fede4['f']['style']['width']=_0x1c28f2+'px',_0x1fede4['c']['scrollLeft']=_0x1c28f2,_0x1fede4['b']['scrollLeft']=_0x1fede4['b']['scrollWidth']+0x64,_0x1fede4['g']!==_0x5ca51e?(_0x1fede4['g']=_0x5ca51e,!0x0):!0x1;

}function _0x5d7845(_0x155318,_0x580221){
function _0x571aef(){
var _0x176f01=_0x18c00d;
_0x189ee4(_0x176f01)&&_0x176f01['a']['parentNode']&&_0x580221(_0x176f01['g']);

}var _0x18c00d=_0x155318;
_0x1b4333(_0x155318['b'],_0x571aef),_0x1b4333(_0x155318['c'],_0x571aef),_0x189ee4(_0x155318);

}function _0x106951(_0x351251,_0x174d9e){
var _0x5e7895=_0x174d9e||{

};
this['family']=_0x351251,this['style']=_0x5e7895['style']||'normal',this['weight']=_0x5e7895['weight']||'normal',this['stretch']=_0x5e7895['stretch']||'normal';

}function _0x64cd00(){
return null===_0x1e621e&&(_0x1e621e=!!document['fonts']),_0x1e621e;

}function _0x19e7d2(){
if(null===_0x388291){
var _0x466a3e=document['createElement']('div');
try{
_0x466a3e['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x444e08){

}_0x388291=''!==_0x466a3e['style']['font'];

}return _0x388291;

}function _0x2f005b(_0x5a1427,_0x3a5512){
return[_0x5a1427['style'],_0x5a1427['weight'],_0x19e7d2()?_0x5a1427['stretch']:'','100px',_0x3a5512]['join']('\x20');

}var _0x577a29=null,_0x1a9a8d=null,_0x388291=null,_0x1e621e=null;
_0x106951['prototype']['load']=function(_0x2e07f4,_0x2d36f0){
var _0x4cbbfb=this,_0x526d2d=_0x2e07f4||'BESbswy',_0xc8b0a6=0x0,_0x3ae174=_0x2d36f0||0xbb8,_0x571476=new Date()['getTime']();
return new Promise(function(_0x1803ba,_0x4fa3dc){
var _0x279882;
if(_0x279882=_0x64cd00())null===_0x1a9a8d&&(_0x64cd00()&&/Apple/['test'](window['navigator']['vendor'])?(_0x279882=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x1a9a8d=!!_0x279882&&0x25b>parseInt(_0x279882[0x1],0xa)):_0x1a9a8d=!0x1),_0x279882=!_0x1a9a8d;
if(_0x279882){
_0x279882=new Promise(function(_0x1d1446,_0xbcf4df){
function _0x4fcde7(){
new Date()['getTime']()-_0x571476>=_0x3ae174?_0xbcf4df(Error(''+_0x3ae174+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x2f005b(_0x4cbbfb,'\x22'+_0x4cbbfb['family']+'\x22'),_0x526d2d)['then'](function(_0x2214fc){
0x1<=_0x2214fc['length']?_0x1d1446():setTimeout(_0x4fcde7,0x19);

},_0xbcf4df);

}_0x4fcde7();

});
var _0x24c92b=new Promise(function(_0x5576cb,_0x440f7c){
_0xc8b0a6=setTimeout(function(){
_0x440f7c(Error(''+_0x3ae174+'ms\x20timeout\x20exceeded'));

},_0x3ae174);

});
Promise['race']([_0x24c92b,_0x279882])['then'](function(){
clearTimeout(_0xc8b0a6),_0x1803ba(_0x4cbbfb);

},_0x4fa3dc);

}else{
var _0x5c424a=function(){
function _0x518efc(){
var _0x21e93a;
if(_0x21e93a=-0x1!=_0x3c5993&&-0x1!=_0x1573c7||-0x1!=_0x3c5993&&-0x1!=_0x200e92||-0x1!=_0x1573c7&&-0x1!=_0x200e92)(_0x21e93a=_0x3c5993!=_0x1573c7&&_0x3c5993!=_0x200e92&&_0x1573c7!=_0x200e92)||(null===_0x577a29&&(_0x21e93a=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x577a29=!!_0x21e93a&&(0x218>parseInt(_0x21e93a[0x1],0xa)||0x218===parseInt(_0x21e93a[0x1],0xa)&&0xb>=parseInt(_0x21e93a[0x2],0xa))),_0x21e93a=_0x577a29&&(_0x3c5993==_0x47b486&&_0x1573c7==_0x47b486&&_0x200e92==_0x47b486||_0x3c5993==_0x272302&&_0x1573c7==_0x272302&&_0x200e92==_0x272302||_0x3c5993==_0x19dc04&&_0x1573c7==_0x19dc04&&_0x200e92==_0x19dc04)),_0x21e93a=!_0x21e93a;
_0x21e93a&&(_0x2e4f51['parentNode']&&_0x2e4f51['parentNode']['removeChild'](_0x2e4f51),clearTimeout(_0xc8b0a6),_0x1803ba(_0x4cbbfb));

}function _0xfa2fbc(){
if(new Date()['getTime']()-_0x571476>=_0x3ae174)_0x2e4f51['parentNode']&&_0x2e4f51['parentNode']['removeChild'](_0x2e4f51),_0x4fa3dc(Error(''+_0x3ae174+'ms\x20timeout\x20exceeded'));
else{
var _0x19452e=document['hidden'];
if(!0x0===_0x19452e||void 0x0===_0x19452e)_0x3c5993=_0x174f0e['a']['offsetWidth'],_0x1573c7=_0x129f5a['a']['offsetWidth'],_0x200e92=_0x4ebe60['a']['offsetWidth'],_0x518efc();
_0xc8b0a6=setTimeout(_0xfa2fbc,0x32);

}
}var _0x174f0e=new _0x50baf8(_0x526d2d),_0x129f5a=new _0x50baf8(_0x526d2d),_0x4ebe60=new _0x50baf8(_0x526d2d),_0x3c5993=-0x1,_0x1573c7=-0x1,_0x200e92=-0x1,_0x47b486=-0x1,_0x272302=-0x1,_0x19dc04=-0x1,_0x2e4f51=document['createElement']('div');
_0x2e4f51['dir']='ltr',_0x13f221(_0x174f0e,_0x2f005b(_0x4cbbfb,'sans-serif')),_0x13f221(_0x129f5a,_0x2f005b(_0x4cbbfb,'serif')),_0x13f221(_0x4ebe60,_0x2f005b(_0x4cbbfb,'monospace')),_0x2e4f51['appendChild'](_0x174f0e['a']),_0x2e4f51['appendChild'](_0x129f5a['a']),_0x2e4f51['appendChild'](_0x4ebe60['a']),document['body']['appendChild'](_0x2e4f51),_0x47b486=_0x174f0e['a']['offsetWidth'],_0x272302=_0x129f5a['a']['offsetWidth'],_0x19dc04=_0x4ebe60['a']['offsetWidth'],_0xfa2fbc(),_0x5d7845(_0x174f0e,function(_0x51a87e){
_0x3c5993=_0x51a87e,_0x518efc();

}),_0x13f221(_0x174f0e,_0x2f005b(_0x4cbbfb,'\x22'+_0x4cbbfb['family']+'\x22,sans-serif')),_0x5d7845(_0x129f5a,function(_0x5f101d){
_0x1573c7=_0x5f101d,_0x518efc();

}),_0x13f221(_0x129f5a,_0x2f005b(_0x4cbbfb,'\x22'+_0x4cbbfb['family']+'\x22,serif')),_0x5d7845(_0x4ebe60,function(_0x5c6e5a){
_0x200e92=_0x5c6e5a,_0x518efc();

}),_0x13f221(_0x4ebe60,_0x2f005b(_0x4cbbfb,'\x22'+_0x4cbbfb['family']+'\x22,monospace'));

};
document['body']?_0x5c424a():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0xc8514f(){
document['removeEventListener']('DOMContentLoaded',_0xc8514f),_0x5c424a();

}):document['attachEvent']('onreadystatechange',function _0x37a77f(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x37a77f),_0x5c424a();

});

}
});

},'object'===typeof module?module['exports']=_0x106951:(window['FontFaceObserver']=_0x106951,window['FontFaceObserver']['prototype']['load']=_0x106951['prototype']['load']);

}()),function(_0x274785){
Number['prototype']['map']=function(_0x1dadf9,_0x381797,_0x5ebc7f,_0x209cd0){
return _0x5ebc7f+(_0x209cd0-_0x5ebc7f)*((this-_0x1dadf9)/(_0x381797-_0x1dadf9));

},Number['prototype']['limit']=function(_0xf88dd8,_0xb81c7b){
return Math['min'](_0xb81c7b,Math['max'](_0xf88dd8,this));

},Number['prototype']['round']=function(_0x50b317){
return _0x50b317=Math['pow'](0xa,_0x50b317||0x0),Math['round'](this*_0x50b317)/_0x50b317;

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
'value':function(_0x3c41c3){
for(var _0x3e9b99=this['length'];
_0x3e9b99--;
)this[_0x3e9b99]===_0x3c41c3&&this['splice'](_0x3e9b99,0x1);
return this;

}
}),Object['defineProperty'](Array['prototype'],'random',{
'value':function(){
return this[Math['floor'](Math['random']()*this['length'])];

}
}),Function['prototype']['bind']=Function['prototype']['bind']||function(_0x4e8331){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x5715df=Array['prototype']['slice']['call'](arguments,0x1),_0x552b94=this,_0x40fb15=function(){

},_0x4cdcb7=function(){
return _0x552b94['apply'](this instanceof _0x40fb15&&_0x4e8331?this:_0x4e8331,_0x5715df['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x40fb15['prototype']=this['prototype'],_0x4cdcb7['prototype']=new _0x40fb15(),_0x4cdcb7;

},_0x274785['ig']={
'game':null,'debug':null,'version':'1.24','global':_0x274785,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x274785['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x95d579){
return'#'==_0x95d579['charAt'](0x0)?document['getElementById'](_0x95d579['substr'](0x1)):document['getElementsByTagName'](_0x95d579);

},'$new':function(_0x45e73e){
return document['createElement'](_0x45e73e);

},'copy':function(_0x410d00){
if(!_0x410d00||'object'!=typeof _0x410d00||_0x410d00 instanceof HTMLElement||_0x410d00 instanceof ig['Class'])return _0x410d00;
if(_0x410d00 instanceof Array){
for(var _0x54de14=[],_0x2db835=0x0,_0x5558ad=_0x410d00['length'];
_0x2db835<_0x5558ad;
_0x2db835++)_0x54de14[_0x2db835]=ig['copy'](_0x410d00[_0x2db835]);

}else{
for(_0x2db835 in(_0x54de14={

},_0x410d00))_0x54de14[_0x2db835]=ig['copy'](_0x410d00[_0x2db835]);

}return _0x54de14;

},'merge':function(_0xc2361d,_0x300c82){
for(var _0x4f9291 in _0x300c82){
var _0x548dc5=_0x300c82[_0x4f9291];
if('object'!=typeof _0x548dc5||_0x548dc5 instanceof HTMLElement||_0x548dc5 instanceof ig['Class']||null===_0x548dc5)_0xc2361d[_0x4f9291]=_0x548dc5;
else{
if(!_0xc2361d[_0x4f9291]||'object'!=typeof _0xc2361d[_0x4f9291])_0xc2361d[_0x4f9291]=_0x548dc5 instanceof Array?[]:{

};
ig['merge'](_0xc2361d[_0x4f9291],_0x548dc5);

}
}return _0xc2361d;

},'ksort':function(_0x4d61af){
if(!_0x4d61af||'object'!=typeof _0x4d61af)return[];
var _0x32f1c9=[],_0x2c8ef9=[],_0x2ead5d;
for(_0x2ead5d in _0x4d61af)_0x32f1c9['push'](_0x2ead5d);
_0x32f1c9['sort']();
for(_0x2ead5d=0x0;
_0x2ead5d<_0x32f1c9['length'];
_0x2ead5d++)_0x2c8ef9['push'](_0x4d61af[_0x32f1c9[_0x2ead5d]]);
return _0x2c8ef9;

},'setVendorAttribute':function(_0x4b5c8d,_0x1023bc,_0x30af22){
var _0x2bebb6=_0x1023bc['charAt'](0x0)['toUpperCase']()+_0x1023bc['substr'](0x1);
_0x4b5c8d[_0x1023bc]=_0x4b5c8d['ms'+_0x2bebb6]=_0x4b5c8d['moz'+_0x2bebb6]=_0x4b5c8d['webkit'+_0x2bebb6]=_0x4b5c8d['o'+_0x2bebb6]=_0x30af22;

},'getVendorAttribute':function(_0x1d614d,_0xae2a32){
var _0x346b6f=_0xae2a32['charAt'](0x0)['toUpperCase']()+_0xae2a32['substr'](0x1);
return _0x1d614d[_0xae2a32]||_0x1d614d['ms'+_0x346b6f]||_0x1d614d['moz'+_0x346b6f]||_0x1d614d['webkit'+_0x346b6f]||_0x1d614d['o'+_0x346b6f];

},'normalizeVendorAttribute':function(_0x64f413,_0x123c27){
var _0x20017f=ig['getVendorAttribute'](_0x64f413,_0x123c27);
!_0x64f413[_0x123c27]&&_0x20017f&&(_0x64f413[_0x123c27]=_0x20017f);

},'getImagePixels':function(_0x2be825,_0x374890,_0x273dc4,_0x23fe8b,_0x10387a){
var _0x32df9e=ig['$new']('canvas');
_0x32df9e['width']=_0x2be825['width'],_0x32df9e['height']=_0x2be825['height'];
var _0x2acfee=_0x32df9e['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x32df9e,_0x2acfee);
var _0x17c6d5=ig['getVendorAttribute'](_0x2acfee,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x2acfee,'getImageDataHD');
var _0x502865=_0x2be825['width']/_0x17c6d5,_0x3bd4df=_0x2be825['height']/_0x17c6d5;
return _0x32df9e['width']=Math['ceil'](_0x502865),_0x32df9e['height']=Math['ceil'](_0x3bd4df),_0x2acfee['drawImage'](_0x2be825,0x0,0x0,_0x502865,_0x3bd4df),0x1===_0x17c6d5?_0x2acfee['getImageData'](_0x374890,_0x273dc4,_0x23fe8b,_0x10387a):_0x2acfee['getImageDataHD'](_0x374890,_0x273dc4,_0x23fe8b,_0x10387a);

},'module':function(_0x5c59bc){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x5c59bc]&&ig['modules'][_0x5c59bc]['body'])throw'Module\x20\x27'+_0x5c59bc+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x5c59bc,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x5c59bc]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x9eb55b){
ig['_current']['body']=_0x9eb55b,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x173e38){
ig['resources']['push'](_0x173e38);

},'setNocache':function(_0x83487b){
ig['nocache']=_0x83487b?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x5c28ae,_0x476123){
ig['modules'][_0x5c28ae]={
'name':_0x5c28ae,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x3091fa=ig['prefix']+ig['lib']+_0x5c28ae['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x3f0c2a=ig['$new']('script');
_0x3f0c2a['type']='text/javascript',_0x3f0c2a['src']=_0x3091fa,_0x3f0c2a['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x3f0c2a['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x5c28ae+'\x20at\x20'+_0x3091fa+'\x20required\x20from\x20'+_0x476123;

},ig['$']('head')[0x0]['appendChild'](_0x3f0c2a);

},'_execModules':function(){
for(var _0x591236=!0x1,_0x43680f=0x0;
_0x43680f<ig['_loadQueue']['length'];
_0x43680f++){
for(var _0x17f4b4=ig['_loadQueue'][_0x43680f],_0x25aa4f=!0x0,_0x18f535=0x0;
_0x18f535<_0x17f4b4['requires']['length'];
_0x18f535++){
var _0x37726c=_0x17f4b4['requires'][_0x18f535];
ig['modules'][_0x37726c]?ig['modules'][_0x37726c]['loaded']||(_0x25aa4f=!0x1):(_0x25aa4f=!0x1,ig['_loadScript'](_0x37726c,_0x17f4b4['name']));

}_0x25aa4f&&_0x17f4b4['body']&&(ig['_loadQueue']['splice'](_0x43680f,0x1),_0x17f4b4['loaded']=!0x0,_0x17f4b4['body'](),_0x591236=!0x0,_0x43680f--);

}if(_0x591236)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x591236=[];
for(_0x43680f=0x0;
_0x43680f<ig['_loadQueue']['length'];
_0x43680f++){
_0x25aa4f=[],_0x37726c=ig['_loadQueue'][_0x43680f]['requires'];
for(_0x18f535=0x0;
_0x18f535<_0x37726c['length'];
_0x18f535++)_0x17f4b4=ig['modules'][_0x37726c[_0x18f535]],(!_0x17f4b4||!_0x17f4b4['loaded'])&&_0x25aa4f['push'](_0x37726c[_0x18f535]);
_0x591236['push'](ig['_loadQueue'][_0x43680f]['name']+'\x20(requires:\x20'+_0x25aa4f['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x591236['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x274785['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x274785['innerWidth'],'height':_0x274785['innerHeight']
},ig['ua']['screen']={
'width':_0x274785['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x274785['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone|iPod/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['winPhone']||/mobile/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x274785||_0x274785['navigator']['msMaxTouchPoints'];

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x274785['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x274785,'requestAnimationFrame');
if(_0x274785['requestAnimationFrame']){
var _0x12082f=0x1,_0x202f34={

};
_0x274785['ig']['setAnimation']=function(_0x53ae90){
var _0x58ce59=_0x12082f++;
_0x202f34[_0x58ce59]=!0x0;
var _0x477f4d=function(){
_0x202f34[_0x58ce59]&&(_0x274785['requestAnimationFrame'](_0x477f4d),_0x53ae90());

};
return _0x274785['requestAnimationFrame'](_0x477f4d),_0x58ce59;

},_0x274785['ig']['clearAnimation']=function(_0x5f598b){
delete _0x202f34[_0x5f598b];

};

}else _0x274785['ig']['setAnimation']=function(_0x2a8ea9){
return _0x274785['setInterval'](_0x2a8ea9,0x3e8/0x3c);

},_0x274785['ig']['clearAnimation']=function(_0x436c09){
_0x274785['clearInterval'](_0x436c09);

};
var _0xd28700=!0x1,_0x1f0103=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x10dc7b=0x0;
_0x274785['ig']['Class']=function(){

};
var _0x1b741a=function(_0x273344){
var _0x285559=this['prototype'],_0xc25482={

},_0x3ca5ed;
for(_0x3ca5ed in _0x273344)'function'==typeof _0x273344[_0x3ca5ed]&&'function'==typeof _0x285559[_0x3ca5ed]&&_0x1f0103['test'](_0x273344[_0x3ca5ed])?(_0xc25482[_0x3ca5ed]=_0x285559[_0x3ca5ed],_0x285559[_0x3ca5ed]=function(_0x3cd159,_0x564775){
return function(){
var _0x580f99=this['parent'];
this['parent']=_0xc25482[_0x3cd159];
var _0x3e3176=_0x564775['apply'](this,arguments);
return this['parent']=_0x580f99,_0x3e3176;

};

}(_0x3ca5ed,_0x273344[_0x3ca5ed])):_0x285559[_0x3ca5ed]=_0x273344[_0x3ca5ed];

};
_0x274785['ig']['Class']['extend']=function(_0x3c8742){
function _0x471ff0(){
if(!_0xd28700){
if(this['staticInstantiate']){
var _0x1776e3=this['staticInstantiate']['apply'](this,arguments);
if(_0x1776e3)return _0x1776e3;

}for(var _0x16f02a in this)'object'==typeof this[_0x16f02a]&&(this[_0x16f02a]=ig['copy'](this[_0x16f02a]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x2e80c2=this['prototype'];
_0xd28700=!0x0;
var _0x14c063=new this();
_0xd28700=!0x1;
for(var _0x19dd9e in _0x3c8742)_0x14c063[_0x19dd9e]='function'==typeof _0x3c8742[_0x19dd9e]&&'function'==typeof _0x2e80c2[_0x19dd9e]&&_0x1f0103['test'](_0x3c8742[_0x19dd9e])?function(_0x578cb3,_0x8ec536){
return function(){
var _0x17561a=this['parent'];
this['parent']=_0x2e80c2[_0x578cb3];
var _0x5779d4=_0x8ec536['apply'](this,arguments);
return this['parent']=_0x17561a,_0x5779d4;

};

}(_0x19dd9e,_0x3c8742[_0x19dd9e]):_0x3c8742[_0x19dd9e];
return _0x471ff0['prototype']=_0x14c063,_0x471ff0['prototype']['constructor']=_0x471ff0,_0x471ff0['extend']=_0x274785['ig']['Class']['extend'],_0x471ff0['inject']=_0x1b741a,_0x471ff0['classId']=_0x14c063['classId']=++_0x10dc7b,_0x471ff0;

},_0x274785['ImpactMixin']&&ig['merge'](ig,_0x274785['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x2bff19){
return ig['Image']['cache'][_0x2bff19]||null;

},'init':function(_0x1d5955){
this['path']=_0x1d5955,this['load']();

},'load':function(_0x2b7640){
this['loaded']?_0x2b7640&&_0x2b7640(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x2b7640||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x18bbd8){
var _0x18f637=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0xa7228d=this['width']*_0x18bbd8,_0x1afdac=this['height']*_0x18bbd8,_0x41f541=ig['$new']('canvas');
_0x41f541['width']=_0xa7228d,_0x41f541['height']=_0x1afdac;
for(var _0x531635=_0x41f541['getContext']('2d'),_0xc0fa6d=_0x531635['getImageData'](0x0,0x0,_0xa7228d,_0x1afdac),_0x43dec2=0x0;
_0x43dec2<_0x1afdac;
_0x43dec2++)for(var _0x3ab847=0x0;
_0x3ab847<_0xa7228d;
_0x3ab847++){
var _0x363251=0x4*(Math['floor'](_0x43dec2/_0x18bbd8)*this['width']+Math['floor'](_0x3ab847/_0x18bbd8)),_0x5ae2a3=0x4*(_0x43dec2*_0xa7228d+_0x3ab847);
_0xc0fa6d['data'][_0x5ae2a3]=_0x18f637['data'][_0x363251],_0xc0fa6d['data'][_0x5ae2a3+0x1]=_0x18f637['data'][_0x363251+0x1],_0xc0fa6d['data'][_0x5ae2a3+0x2]=_0x18f637['data'][_0x363251+0x2],_0xc0fa6d['data'][_0x5ae2a3+0x3]=_0x18f637['data'][_0x363251+0x3];

}_0x531635['putImageData'](_0xc0fa6d,0x0,0x0),this['data']=_0x41f541;

},'draw':function(_0x2dd2a9,_0x19bc4a,_0xf2508a,_0xad960b,_0x2c5c03,_0x160d42){
if(this['loaded']){
var _0x1582f6=ig['system']['scale'];
_0x2c5c03=(_0x2c5c03?_0x2c5c03:this['width'])*_0x1582f6,_0x160d42=(_0x160d42?_0x160d42:this['height'])*_0x1582f6,ig['system']['context']['drawImage'](this['data'],_0xf2508a?_0xf2508a*_0x1582f6:0x0,_0xad960b?_0xad960b*_0x1582f6:0x0,_0x2c5c03,_0x160d42,ig['system']['getDrawPos'](_0x2dd2a9),ig['system']['getDrawPos'](_0x19bc4a),_0x2c5c03,_0x160d42),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x1b6328,_0x25253c,_0x2b8c52,_0x3d62a5,_0x142d61,_0x492789,_0x1506d7){
_0x142d61=_0x142d61?_0x142d61:_0x3d62a5;
if(this['loaded']&&!(_0x3d62a5>this['width']||_0x142d61>this['height'])){
var _0x4fc841=ig['system']['scale'],_0x4c11ce=Math['floor'](_0x3d62a5*_0x4fc841),_0x4450b8=Math['floor'](_0x142d61*_0x4fc841),_0x21a146=_0x492789?-0x1:0x1,_0x1054be=_0x1506d7?-0x1:0x1;
if(_0x492789||_0x1506d7)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x21a146,_0x1054be);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x2b8c52*_0x3d62a5)%this['width']*_0x4fc841,Math['floor'](_0x2b8c52*_0x3d62a5/this['width'])*_0x142d61*_0x4fc841,_0x4c11ce,_0x4450b8,ig['system']['getDrawPos'](_0x1b6328)*_0x21a146-(_0x492789?_0x4c11ce:0x0),ig['system']['getDrawPos'](_0x25253c)*_0x1054be-(_0x1506d7?_0x4450b8:0x0),_0x4c11ce,_0x4450b8),(_0x492789||_0x1506d7)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0xaf578 in ig['Image']['cache'])ig['Image']['cache'][_0xaf578]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x29c322){
this['_loadMetrics'](this['data']),this['parent'](_0x29c322),this['height']-=0x2;

},'widthForString':function(_0x4615c3){
if(-0x1!==_0x4615c3['indexOf']('\x0a')){
_0x4615c3=_0x4615c3['split']('\x0a');
for(var _0x1bff0a=0x0,_0x5e2374=0x0;
_0x5e2374<_0x4615c3['length'];
_0x5e2374++)_0x1bff0a=Math['max'](_0x1bff0a,this['_widthForLine'](_0x4615c3[_0x5e2374]));
return _0x1bff0a;

}return this['_widthForLine'](_0x4615c3);

},'_widthForLine':function(_0x127b2e){
for(var _0x890991=0x0,_0x82a631=0x0;
_0x82a631<_0x127b2e['length'];
_0x82a631++)_0x890991+=this['widthMap'][_0x127b2e['charCodeAt'](_0x82a631)-this['firstChar']];
return 0x0<_0x127b2e['length']&&(_0x890991+=this['letterSpacing']*(_0x127b2e['length']-0x1)),_0x890991;

},'heightForString':function(_0x5cfd2d){
return _0x5cfd2d['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0xeb1a0f,_0x4ab86c,_0x3be04a,_0x35fd55){
'string'!=typeof _0xeb1a0f&&(_0xeb1a0f=_0xeb1a0f['toString']());
if(-0x1!==_0xeb1a0f['indexOf']('\x0a')){
_0xeb1a0f=_0xeb1a0f['split']('\x0a');
for(var _0x277b33=this['height']+this['lineSpacing'],_0x1dafed=0x0;
_0x1dafed<_0xeb1a0f['length'];
_0x1dafed++)this['draw'](_0xeb1a0f[_0x1dafed],_0x4ab86c,_0x3be04a+_0x1dafed*_0x277b33,_0x35fd55);

}else{
if(_0x35fd55==ig['Font']['ALIGN']['RIGHT']||_0x35fd55==ig['Font']['ALIGN']['CENTER'])_0x1dafed=this['_widthForLine'](_0xeb1a0f),_0x4ab86c-=_0x35fd55==ig['Font']['ALIGN']['CENTER']?_0x1dafed/0x2:_0x1dafed;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x1dafed=0x0;
_0x1dafed<_0xeb1a0f['length'];
_0x1dafed++)_0x35fd55=_0xeb1a0f['charCodeAt'](_0x1dafed),_0x4ab86c+=this['_drawChar'](_0x35fd55-this['firstChar'],_0x4ab86c,_0x3be04a);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0xeb1a0f['length'];

}
},'_drawChar':function(_0x41e964,_0x470162,_0x28556e){
if(!this['loaded']||0x0>_0x41e964||_0x41e964>=this['indices']['length'])return 0x0;
var _0x5b90e6=ig['system']['scale'],_0xbf56e8=this['widthMap'][_0x41e964]*_0x5b90e6,_0x47764c=this['height']*_0x5b90e6;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x41e964]*_0x5b90e6,0x0,_0xbf56e8,_0x47764c,ig['system']['getDrawPos'](_0x470162),ig['system']['getDrawPos'](_0x28556e),_0xbf56e8,_0x47764c),this['widthMap'][_0x41e964]+this['letterSpacing'];

},'_loadMetrics':function(_0x49f61b){
this['widthMap']=[],this['indices']=[];
for(var _0x48ab83=ig['getImagePixels'](_0x49f61b,0x0,_0x49f61b['height']-0x1,_0x49f61b['width'],0x1),_0x5c98ee=0x0,_0xb59c32=0x0;
_0xb59c32<_0x49f61b['width'];
_0xb59c32++){
var _0x78e1a7=0x4*_0xb59c32+0x3;
0x7f<_0x48ab83['data'][_0x78e1a7]?_0x5c98ee++:0x80>_0x48ab83['data'][_0x78e1a7]&&_0x5c98ee&&(this['widthMap']['push'](_0x5c98ee),this['indices']['push'](_0xb59c32-_0x5c98ee),_0x5c98ee=0x0);

}this['widthMap']['push'](_0x5c98ee),this['indices']['push'](_0xb59c32-_0x5c98ee);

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
for(var _0x14e0ba=new Audio(),_0x44944d=0x0;
_0x44944d<ig['Sound']['use']['length'];
_0x44944d++){
var _0x43301c=ig['Sound']['use'][_0x44944d];
if(_0x14e0ba['canPlayType'](_0x43301c['mime'])){
this['format']=_0x43301c;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1),ig['Sound']['enabled']&&ig['Sound']['useWebAudio']&&(this['audioContext']=new AudioContext(),this['boundWebAudioUnlock']=this['unlockWebAudio']['bind'](this),ig['system']['canvas']['addEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1));

}
},'unlockWebAudio':function(){
ig['system']['canvas']['removeEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['removeEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1);
var _0x4b4c8e=this['audioContext']['createBuffer'](0x1,0x1,0x5622),_0x3e90b2=this['audioContext']['createBufferSource']();
_0x3e90b2['buffer']=_0x4b4c8e,_0x3e90b2['connect'](this['audioContext']['destination']),_0x3e90b2['start'](0x0);

},'load':function(_0x35899e,_0x43c34d,_0xb7cf11){
return _0x43c34d&&ig['Sound']['useWebAudio']?this['loadWebAudio'](_0x35899e,_0x43c34d,_0xb7cf11):this['loadHTML5Audio'](_0x35899e,_0x43c34d,_0xb7cf11);

},'loadWebAudio':function(_0x4e90ed,_0x246dfc,_0x3e39d5){
_0x246dfc=ig['prefix']+_0x4e90ed['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x4e90ed])return this['clips'][_0x4e90ed];
var _0x40e9a2=new ig['Sound']['WebAudioSource']();
this['clips'][_0x4e90ed]=_0x40e9a2;
var _0x25d950=new XMLHttpRequest();
_0x25d950['open']('GET',_0x246dfc,!0x0),_0x25d950['responseType']='arraybuffer';
var _0x133b9a=this;
return _0x25d950['onload']=function(_0x3261dc){
_0x133b9a['audioContext']['decodeAudioData'](_0x25d950['response'],function(_0x28808e){
_0x40e9a2['buffer']=_0x28808e,_0x3e39d5&&_0x3e39d5(_0x4e90ed,!0x0,_0x3261dc);

},function(_0x2bea2d){
_0x3e39d5&&_0x3e39d5(_0x4e90ed,!0x1,_0x2bea2d);

});

},_0x25d950['onerror']=function(_0xc10adb){
_0x3e39d5&&_0x3e39d5(_0x4e90ed,!0x1,_0xc10adb);

},_0x25d950['send'](),_0x40e9a2;

},'loadHTML5Audio':function(_0x5b01f1,_0x245245,_0x387526){
var _0x10678d=ig['prefix']+_0x5b01f1['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x5b01f1]){
if(this['clips'][_0x5b01f1]instanceof ig['Sound']['WebAudioSource'])return this['clips'][_0x5b01f1];
if(_0x245245&&this['clips'][_0x5b01f1]['length']<ig['Sound']['channels'])for(_0x245245=this['clips'][_0x5b01f1]['length'];
_0x245245<ig['Sound']['channels'];
_0x245245++){
var _0x197364=new Audio(_0x10678d);
_0x197364['load'](),this['clips'][_0x5b01f1]['push'](_0x197364);

}return this['clips'][_0x5b01f1][0x0];

}var _0x3030bc=new Audio(_0x10678d);
_0x387526&&(ig['ua']['mobile']?setTimeout(function(){
_0x387526(_0x5b01f1,!0x0,null);

},0x0):(_0x3030bc['addEventListener']('canplaythrough',function _0x580cce(_0x10c3d7){
_0x3030bc['removeEventListener']('canplaythrough',_0x580cce,!0x1),_0x387526(_0x5b01f1,!0x0,_0x10c3d7);

},!0x1),_0x3030bc['addEventListener']('error',function(_0x3430e4){
_0x387526(_0x5b01f1,!0x1,_0x3430e4);

},!0x1))),_0x3030bc['preload']='auto',_0x3030bc['load'](),this['clips'][_0x5b01f1]=[_0x3030bc];
if(_0x245245){
for(_0x245245=0x1;
_0x245245<ig['Sound']['channels'];
_0x245245++)_0x197364=new Audio(_0x10678d),_0x197364['load'](),this['clips'][_0x5b01f1]['push'](_0x197364);

}return _0x3030bc;

},'get':function(_0x3ae262){
if((_0x3ae262=this['clips'][_0x3ae262])&&_0x3ae262 instanceof ig['Sound']['WebAudioSource'])return _0x3ae262;
for(var _0x395613=0x0,_0xe1ad82;
_0xe1ad82=_0x3ae262[_0x395613++];
)if(_0xe1ad82['paused']||_0xe1ad82['ended'])return _0xe1ad82['ended']&&(_0xe1ad82['currentTime']=0x0),_0xe1ad82;
return _0x3ae262[0x0]['pause'](),_0x3ae262[0x0]['currentTime']=0x0,_0x3ae262[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
});

},'add':function(_0x29f6a5,_0x2c8993){
if(ig['Sound']['enabled']){
var _0x10a8a5=_0x29f6a5 instanceof ig['Sound']?_0x29f6a5['path']:_0x29f6a5,_0x55bd98=ig['soundManager']['load'](_0x10a8a5,!0x1);
if(_0x55bd98 instanceof ig['Sound']['WebAudioSource'])throw ig['system']['stopRunLoop'](),'Sound\x20\x27'+_0x10a8a5+'\x27\x20loaded\x20as\x20Multichannel\x20but\x20used\x20for\x20Music.\x20Set\x20the\x20multiChannel\x20param\x20to\x20false\x20when\x20loading,\x20e.g.:\x20new\x20ig.Sound(path,\x20false)';
_0x55bd98['loop']=this['_loop'],_0x55bd98['volume']=this['_volume'],_0x55bd98['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x55bd98),_0x2c8993&&(this['namedTracks'][_0x2c8993]=_0x55bd98),this['currentTrack']||(this['currentTrack']=_0x55bd98);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x1ce72b){
if(_0x1ce72b&&this['namedTracks'][_0x1ce72b])_0x1ce72b=this['namedTracks'][_0x1ce72b],_0x1ce72b!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x1ce72b);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x36cd53){
this['_loop']=_0x36cd53;
for(var _0x1cc5b9 in this['tracks'])this['tracks'][_0x1cc5b9]['loop']=_0x36cd53;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x3dc825){
this['_volume']=_0x3dc825['limit'](0x0,0x1);
for(var _0x15a742 in this['tracks'])this['tracks'][_0x15a742]['volume']=this['_volume'];

},'fadeOut':function(_0x3ba3c2){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['_fadeTimer']=new ig['Timer'](_0x3ba3c2),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x79dc4c=this['_fadeTimer']['delta']()['map'](-this['_fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x79dc4c?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x79dc4c;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'_loop':!0x1,'init':function(_0x2fec34,_0x5d00d8){
this['path']=_0x2fec34,this['multiChannel']=!0x1!==_0x5d00d8,Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
}),this['load']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x58d786){
this['_loop']=_0x58d786,this['currentClip']&&(this['currentClip']['loop']=_0x58d786);

},'load':function(_0x6c95ef){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x6c95ef):ig['addResource'](this):_0x6c95ef&&_0x6c95ef(this['path'],!0x0);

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
var _0x4f0f04=ig['soundManager']['audioContext']['createBufferSource']();
_0x4f0f04['buffer']=this['buffer'],_0x4f0f04['connect'](this['gain']),_0x4f0f04['loop']=this['_loop'];
var _0x3269fa=this;
this['sources']['push'](_0x4f0f04),_0x4f0f04['onended']=function(){
_0x3269fa['sources']['erase'](_0x4f0f04);

},_0x4f0f04['start'](0x0);

}
},'pause':function(){
for(var _0x4c427c=0x0;
_0x4c427c<this['sources']['length'];
_0x4c427c++)try{
this['sources'][_0x4c427c]['stop']();

}catch(_0x1b6dcd){

}
},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x3256ca){
this['_loop']=_0x3256ca;
for(var _0x48e392=0x0;
_0x48e392<this['sources']['length'];
_0x48e392++)this['sources'][_0x48e392]['loop']=_0x3256ca;

},'getVolume':function(){
return this['gain']['gain']['value'];

},'setVolume':function(_0x304c9e){
this['gain']['gain']['value']=_0x304c9e;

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x16fb46,_0x1fdfff){
this['gameClass']=_0x16fb46,this['resources']=_0x1fdfff,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x38615d=0x0;
_0x38615d<this['resources']['length'];
_0x38615d++)this['_unloaded']['push'](this['resources'][_0x38615d]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x4efca1=0x0;
_0x4efca1<this['resources']['length'];
_0x4efca1++)this['loadResource'](this['resources'][_0x4efca1]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x484081){
_0x484081['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']),ig['system']['setGame'](this['gameClass']));

},'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
var _0x5c0635=ig['system']['scale'],_0x4213a1=(0.6*ig['system']['width'])['floor'](),_0x271a67=(0.1*ig['system']['height'])['floor'](),_0x16109e=(0.5*ig['system']['width']-_0x4213a1/0x2)['floor'](),_0x2c42f9=(0.5*ig['system']['height']-_0x271a67/0x2)['floor']();
ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x16109e*_0x5c0635,_0x2c42f9*_0x5c0635,_0x4213a1*_0x5c0635,_0x271a67*_0x5c0635),ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](_0x16109e*_0x5c0635+_0x5c0635,_0x2c42f9*_0x5c0635+_0x5c0635,_0x4213a1*_0x5c0635-_0x5c0635-_0x5c0635,_0x271a67*_0x5c0635-_0x5c0635-_0x5c0635),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x16109e*_0x5c0635,_0x2c42f9*_0x5c0635,_0x4213a1*_0x5c0635*this['_drawStatus'],_0x271a67*_0x5c0635);

},'_loadCallback':function(_0x430a58,_0x33e926){
if(_0x33e926)this['_unloaded']['erase'](_0x430a58);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x430a58;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x5c0ef9){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x5c0ef9||0x0;

},'set':function(_0x44fa25){
this['target']=_0x44fa25||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x357f41=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x357f41;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x240c95=Date['now']();
ig['Timer']['time']+=Math['min']((_0x240c95-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x240c95;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x5e5e4d,_0x309ff8,_0x4cf5fd,_0x53a35b,_0x56f301){
this['fps']=_0x309ff8,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x5e5e4d),this['resize'](_0x4cf5fd,_0x53a35b,_0x56f301),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x10e953,_0x3e6d4d,_0x409f59){
this['width']=_0x10e953,this['height']=_0x3e6d4d,this['scale']=_0x409f59||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x4962a9){
this['running']?this['newGameClass']=_0x4962a9:this['setGameNow'](_0x4962a9);

},'setGameNow':function(_0x4d6699){
ig['game']=new _0x4d6699(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x472e15){
if('function'==typeof _0x472e15['run'])this['delegate']=_0x472e15,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x58313f){
this['context']['fillStyle']=_0x58313f,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x1a83d7){
return Math['round'](_0x1a83d7)*this['scale'];

},'SMOOTH':function(_0x485892){
return Math['round'](_0x485892*this['scale']);

},'SUBPIXEL':function(_0x5749db){
return _0x5749db*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x2404ad,_0x545a19){
ig['setVendorAttribute'](_0x545a19,'imageSmoothingEnabled',!0x1),_0x2404ad['style']['imageRendering']='-moz-crisp-edges',_0x2404ad['style']['imageRendering']='-o-crisp-edges',_0x2404ad['style']['imageRendering']='-webkit-optimize-contrast',_0x2404ad['style']['imageRendering']='crisp-edges',_0x2404ad['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x59a66f,_0x138f2d){
ig['setVendorAttribute'](_0x138f2d,'imageSmoothingEnabled',!0x0),_0x59a66f['style']['imageRendering']='',_0x59a66f['style']['msInterpolationMode']='';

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

},'mousewheel':function(_0x210622){
var _0xd5ef3a=this['bindings'][0x0>_0x210622['deltaY']?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0xd5ef3a&&(this['actions'][_0xd5ef3a]=!0x0,this['presses'][_0xd5ef3a]=!0x0,this['delayedKeyup'][_0xd5ef3a]=!0x0,_0x210622['stopPropagation'](),_0x210622['preventDefault']());

},'mousemove':function(_0x5420d0){
var _0x1c520a=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']),_0xf062c6={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xf062c6=ig['system']['canvas']['getBoundingClientRect']()),_0x5420d0=_0x5420d0['touches']?_0x5420d0['touches'][0x0]:_0x5420d0,this['mouse']['x']=(_0x5420d0['clientX']-_0xf062c6['left'])/_0x1c520a,this['mouse']['y']=(_0x5420d0['clientY']-_0xf062c6['top'])/_0x1c520a;

},'contextmenu':function(_0x1a1344){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x1a1344['stopPropagation'](),_0x1a1344['preventDefault']());

},'keydown':function(_0xcd4f4d){
var _0x49e7c1=_0xcd4f4d['target']['tagName'];
if(!('INPUT'==_0x49e7c1||'TEXTAREA'==_0x49e7c1)){
if(_0x49e7c1='keydown'==_0xcd4f4d['type']?_0xcd4f4d['keyCode']:0x2==_0xcd4f4d['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],0x0>_0x49e7c1&&!ig['ua']['mobile']&&window['focus'](),('touchstart'==_0xcd4f4d['type']||'mousedown'==_0xcd4f4d['type'])&&this['mousemove'](_0xcd4f4d),_0x49e7c1=this['bindings'][_0x49e7c1])this['actions'][_0x49e7c1]=!0x0,this['locks'][_0x49e7c1]||(this['presses'][_0x49e7c1]=!0x0,this['locks'][_0x49e7c1]=!0x0),_0xcd4f4d['preventDefault']();

}
},'keyup':function(_0x276177){
var _0x5cab62=_0x276177['target']['tagName'];
if(!('INPUT'==_0x5cab62||'TEXTAREA'==_0x5cab62)){
if(_0x5cab62=this['bindings']['keyup'==_0x276177['type']?_0x276177['keyCode']:0x2==_0x276177['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x5cab62]=!0x0,_0x276177['preventDefault']();

}
},'devicemotion':function(_0x52f5bc){
this['accel']=_0x52f5bc['accelerationIncludingGravity'];

},'bind':function(_0x838273,_0x133c7d){
0x0>_0x838273?this['initMouse']():0x0<_0x838273&&this['initKeyboard'](),this['bindings'][_0x838273]=_0x133c7d;

},'bindTouch':function(_0x37f2ed,_0x59894c){
var _0x11f7c5=ig['$'](_0x37f2ed),_0x17d490=this;
_0x11f7c5['addEventListener']('touchstart',function(_0x2fcac9){
_0x17d490['touchStart'](_0x2fcac9,_0x59894c);

},!0x1),_0x11f7c5['addEventListener']('touchend',function(_0x13492f){
_0x17d490['touchEnd'](_0x13492f,_0x59894c);

},!0x1),_0x11f7c5['addEventListener']('MSPointerDown',function(_0xfa7ccf){
_0x17d490['touchStart'](_0xfa7ccf,_0x59894c);

},!0x1),_0x11f7c5['addEventListener']('MSPointerUp',function(_0x1b162d){
_0x17d490['touchEnd'](_0x1b162d,_0x59894c);

},!0x1);

},'unbind':function(_0x26f9b1){
this['delayedKeyup'][this['bindings'][_0x26f9b1]]=!0x0,this['bindings'][_0x26f9b1]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x6f998e){
return this['actions'][_0x6f998e];

},'pressed':function(_0x586929){
return this['presses'][_0x586929];

},'released':function(_0x47a150){
return!!this['delayedKeyup'][_0x47a150];

},'clearPressed':function(){
for(var _0x3a0d7e in this['delayedKeyup'])this['actions'][_0x3a0d7e]=!0x1,this['locks'][_0x3a0d7e]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x5a7f95,_0x2e12fd){
return this['actions'][_0x2e12fd]=!0x0,this['presses'][_0x2e12fd]=!0x0,_0x5a7f95['stopPropagation'](),_0x5a7f95['preventDefault'](),!0x1;

},'touchEnd':function(_0x495553,_0x32014c){
return this['delayedKeyup'][_0x32014c]=!0x0,_0x495553['stopPropagation'](),_0x495553['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x46750c,_0x140f20,_0x72156b,_0x64023,_0x16bdbf,_0x40e4ce,_0x9a9f27){
ig['system']=new ig['System'](_0x46750c,_0x72156b,_0x64023,_0x16bdbf,_0x40e4ce||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x9a9f27||ig['Loader'])(_0x140f20,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x58d40c,_0x29f615,_0x2be1f3){
this['width']=_0x29f615,this['height']=_0x2be1f3,this['image']=new ig['Image'](_0x58d40c);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frameTime':0x0,'frame':0x0,'tile':0x0,'stop':!0x1,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x532940,_0x59612d,_0x3f9235,_0xb66cc8){
this['sheet']=_0x532940,this['pivot']={
'x':_0x532940['width']/0x2,'y':_0x532940['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x59612d,this['sequence']=_0x3f9235,this['stop']=!!_0xb66cc8,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x11a1f9){
this['timer']['set'](this['frameTime']*-_0x11a1f9-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x379ba2=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x379ba2/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x379ba2%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x280478,_0x4f3f25){
var _0x18f524=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x280478>ig['system']['width']||_0x4f3f25>ig['system']['height']||(0x0>_0x280478+_0x18f524||0x0>_0x4f3f25+_0x18f524)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x280478,_0x4f3f25,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x280478+this['pivot']['x']),ig['system']['getDrawPos'](_0x4f3f25+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x4daef1,_0x30b30f,_0x2a0860){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x4daef1,this['pos']['y']=this['last']['y']=_0x30b30f,ig['merge'](this,_0x2a0860);

},'reset':function(_0x1174f1,_0x4e8ce8,_0x1f704c){
var _0x4ec09b=this['constructor']['prototype'];
this['pos']['x']=_0x1174f1,this['pos']['y']=_0x4e8ce8,this['last']['x']=_0x1174f1,this['last']['y']=_0x4e8ce8,this['vel']['x']=_0x4ec09b['vel']['x'],this['vel']['y']=_0x4ec09b['vel']['y'],this['accel']['x']=_0x4ec09b['accel']['x'],this['accel']['y']=_0x4ec09b['accel']['y'],this['health']=_0x4ec09b['health'],this['_killed']=_0x4ec09b['_killed'],this['standing']=_0x4ec09b['standing'],this['type']=_0x4ec09b['type'],this['checkAgainst']=_0x4ec09b['checkAgainst'],this['collides']=_0x4ec09b['collides'],ig['merge'](this,_0x1f704c);

},'addAnim':function(_0x1d2587,_0xebf3e5,_0x370f62,_0x4f8a9d){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x1d2587+'\x20to.';
return _0xebf3e5=new ig['Animation'](this['animSheet'],_0xebf3e5,_0x370f62,_0x4f8a9d),this['anims'][_0x1d2587]=_0xebf3e5,this['currentAnim']||(this['currentAnim']=_0xebf3e5),_0xebf3e5;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x3ebc98=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x3ebc98),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x9a5dbe,_0x5785d4,_0x3df024,_0x4bf03b){
return _0x5785d4?(_0x9a5dbe+_0x5785d4*ig['system']['tick'])['limit'](-_0x4bf03b,_0x4bf03b):_0x3df024?(_0x5785d4=_0x3df024*ig['system']['tick'],0x0<_0x9a5dbe-_0x5785d4?_0x9a5dbe-_0x5785d4:0x0>_0x9a5dbe+_0x5785d4?_0x9a5dbe+_0x5785d4:0x0):_0x9a5dbe['limit'](-_0x4bf03b,_0x4bf03b);

},'handleMovementTrace':function(_0x570ada){
this['standing']=!0x1,_0x570ada['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x570ada['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x570ada['collision']['slope']){
var _0x3102f8=_0x570ada['collision']['slope'];
if(0x0<this['bounciness']){
var _0x213999=this['vel']['x']*_0x3102f8['nx']+this['vel']['y']*_0x3102f8['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x3102f8['nx']*_0x213999)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x3102f8['ny']*_0x213999)*this['bounciness'];

}else _0x213999=(this['vel']['x']*_0x3102f8['x']+this['vel']['y']*_0x3102f8['y'])/(_0x3102f8['x']*_0x3102f8['x']+_0x3102f8['y']*_0x3102f8['y']),this['vel']['x']=_0x3102f8['x']*_0x213999,this['vel']['y']=_0x3102f8['y']*_0x213999,_0x3102f8=Math['atan2'](_0x3102f8['x'],_0x3102f8['y']),_0x3102f8>this['slopeStanding']['min']&&_0x3102f8<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x570ada['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0xc118ef){
this['health']-=_0xc118ef,0x0>=this['health']&&this['kill']();

},'touches':function(_0x56df6f){
return!(this['pos']['x']>=_0x56df6f['pos']['x']+_0x56df6f['size']['x']||this['pos']['x']+this['size']['x']<=_0x56df6f['pos']['x']||this['pos']['y']>=_0x56df6f['pos']['y']+_0x56df6f['size']['y']||this['pos']['y']+this['size']['y']<=_0x56df6f['pos']['y']);

},'distanceTo':function(_0x4a0db6){
var _0x598d48=this['pos']['x']+this['size']['x']/0x2-(_0x4a0db6['pos']['x']+_0x4a0db6['size']['x']/0x2);
return _0x4a0db6=this['pos']['y']+this['size']['y']/0x2-(_0x4a0db6['pos']['y']+_0x4a0db6['size']['y']/0x2),Math['sqrt'](_0x598d48*_0x598d48+_0x4a0db6*_0x4a0db6);

},'angleTo':function(_0x177aea){
return Math['atan2'](_0x177aea['pos']['y']+_0x177aea['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x177aea['pos']['x']+_0x177aea['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x146463,_0x5bb41a){
_0x146463['checkAgainst']&_0x5bb41a['type']&&_0x146463['check'](_0x5bb41a),_0x5bb41a['checkAgainst']&_0x146463['type']&&_0x5bb41a['check'](_0x146463),_0x146463['collides']&&_0x5bb41a['collides']&&_0x146463['collides']+_0x5bb41a['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x146463,_0x5bb41a);

},ig['Entity']['solveCollision']=function(_0x4e55b9,_0x3e3eb7){
var _0x4e0820=null;
if(_0x4e55b9['collides']==ig['Entity']['COLLIDES']['LITE']||_0x3e3eb7['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4e0820=_0x4e55b9;
else{
if(_0x3e3eb7['collides']==ig['Entity']['COLLIDES']['LITE']||_0x4e55b9['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4e0820=_0x3e3eb7;

}_0x4e55b9['last']['x']+_0x4e55b9['size']['x']>_0x3e3eb7['last']['x']&&_0x4e55b9['last']['x']<_0x3e3eb7['last']['x']+_0x3e3eb7['size']['x']?(_0x4e55b9['last']['y']<_0x3e3eb7['last']['y']?ig['Entity']['seperateOnYAxis'](_0x4e55b9,_0x3e3eb7,_0x4e0820):ig['Entity']['seperateOnYAxis'](_0x3e3eb7,_0x4e55b9,_0x4e0820),_0x4e55b9['collideWith'](_0x3e3eb7,'y'),_0x3e3eb7['collideWith'](_0x4e55b9,'y')):_0x4e55b9['last']['y']+_0x4e55b9['size']['y']>_0x3e3eb7['last']['y']&&_0x4e55b9['last']['y']<_0x3e3eb7['last']['y']+_0x3e3eb7['size']['y']&&(_0x4e55b9['last']['x']<_0x3e3eb7['last']['x']?ig['Entity']['seperateOnXAxis'](_0x4e55b9,_0x3e3eb7,_0x4e0820):ig['Entity']['seperateOnXAxis'](_0x3e3eb7,_0x4e55b9,_0x4e0820),_0x4e55b9['collideWith'](_0x3e3eb7,'x'),_0x3e3eb7['collideWith'](_0x4e55b9,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x104c8f,_0x4f771c,_0x2c3273){
var _0x453099=_0x104c8f['pos']['x']+_0x104c8f['size']['x']-_0x4f771c['pos']['x'];
_0x2c3273?(_0x2c3273['vel']['x']=-_0x2c3273['vel']['x']*_0x2c3273['bounciness']+(_0x104c8f===_0x2c3273?_0x4f771c:_0x104c8f)['vel']['x'],_0x4f771c=ig['game']['collisionMap']['trace'](_0x2c3273['pos']['x'],_0x2c3273['pos']['y'],_0x2c3273==_0x104c8f?-_0x453099:_0x453099,0x0,_0x2c3273['size']['x'],_0x2c3273['size']['y']),_0x2c3273['pos']['x']=_0x4f771c['pos']['x']):(_0x2c3273=(_0x104c8f['vel']['x']-_0x4f771c['vel']['x'])/0x2,_0x104c8f['vel']['x']=-_0x2c3273,_0x4f771c['vel']['x']=_0x2c3273,_0x2c3273=ig['game']['collisionMap']['trace'](_0x104c8f['pos']['x'],_0x104c8f['pos']['y'],-_0x453099/0x2,0x0,_0x104c8f['size']['x'],_0x104c8f['size']['y']),_0x104c8f['pos']['x']=Math['floor'](_0x2c3273['pos']['x']),_0x104c8f=ig['game']['collisionMap']['trace'](_0x4f771c['pos']['x'],_0x4f771c['pos']['y'],_0x453099/0x2,0x0,_0x4f771c['size']['x'],_0x4f771c['size']['y']),_0x4f771c['pos']['x']=Math['ceil'](_0x104c8f['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x9ce75d,_0x21f7bb,_0x4c77f3){
var _0x53cbe6=_0x9ce75d['pos']['y']+_0x9ce75d['size']['y']-_0x21f7bb['pos']['y'];
if(_0x4c77f3){
_0x21f7bb=_0x9ce75d===_0x4c77f3?_0x21f7bb:_0x9ce75d,_0x4c77f3['vel']['y']=-_0x4c77f3['vel']['y']*_0x4c77f3['bounciness']+_0x21f7bb['vel']['y'];
var _0x540282=0x0;
_0x4c77f3==_0x9ce75d&&Math['abs'](_0x4c77f3['vel']['y']-_0x21f7bb['vel']['y'])<_0x4c77f3['minBounceVelocity']&&(_0x4c77f3['standing']=!0x0,_0x540282=_0x21f7bb['vel']['x']*ig['system']['tick']),_0x9ce75d=ig['game']['collisionMap']['trace'](_0x4c77f3['pos']['x'],_0x4c77f3['pos']['y'],_0x540282,_0x4c77f3==_0x9ce75d?-_0x53cbe6:_0x53cbe6,_0x4c77f3['size']['x'],_0x4c77f3['size']['y']),_0x4c77f3['pos']['y']=_0x9ce75d['pos']['y'],_0x4c77f3['pos']['x']=_0x9ce75d['pos']['x'];

}else ig['game']['gravity']&&(_0x21f7bb['standing']||0x0<_0x9ce75d['vel']['y'])?(_0x4c77f3=ig['game']['collisionMap']['trace'](_0x9ce75d['pos']['x'],_0x9ce75d['pos']['y'],0x0,-(_0x9ce75d['pos']['y']+_0x9ce75d['size']['y']-_0x21f7bb['pos']['y']),_0x9ce75d['size']['x'],_0x9ce75d['size']['y']),_0x9ce75d['pos']['y']=_0x4c77f3['pos']['y'],0x0<_0x9ce75d['bounciness']&&_0x9ce75d['vel']['y']>_0x9ce75d['minBounceVelocity']?_0x9ce75d['vel']['y']*=-_0x9ce75d['bounciness']:(_0x9ce75d['standing']=!0x0,_0x9ce75d['vel']['y']=0x0)):(_0x4c77f3=(_0x9ce75d['vel']['y']-_0x21f7bb['vel']['y'])/0x2,_0x9ce75d['vel']['y']=-_0x4c77f3,_0x21f7bb['vel']['y']=_0x4c77f3,_0x540282=_0x21f7bb['vel']['x']*ig['system']['tick'],_0x4c77f3=ig['game']['collisionMap']['trace'](_0x9ce75d['pos']['x'],_0x9ce75d['pos']['y'],_0x540282,-_0x53cbe6/0x2,_0x9ce75d['size']['x'],_0x9ce75d['size']['y']),_0x9ce75d['pos']['y']=_0x4c77f3['pos']['y'],_0x9ce75d=ig['game']['collisionMap']['trace'](_0x21f7bb['pos']['x'],_0x21f7bb['pos']['y'],0x0,_0x53cbe6/0x2,_0x21f7bb['size']['x'],_0x21f7bb['size']['y']),_0x21f7bb['pos']['y']=_0x9ce75d['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'pxWidth':0x1,'pxHeight':0x1,'data':[[]],'name':null,'init':function(_0x30f5ac,_0x343828){
this['tilesize']=_0x30f5ac,this['data']=_0x343828,this['height']=_0x343828['length'],this['width']=_0x343828[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x5c94c5,_0x4051a3){
var _0x4a04b9=Math['floor'](_0x5c94c5/this['tilesize']),_0x1b6d40=Math['floor'](_0x4051a3/this['tilesize']);
return 0x0<=_0x4a04b9&&_0x4a04b9<this['width']&&0x0<=_0x1b6d40&&_0x1b6d40<this['height']?this['data'][_0x1b6d40][_0x4a04b9]:0x0;

},'setTile':function(_0x17df5b,_0x3b7e40,_0x5ec2ce){
_0x17df5b=Math['floor'](_0x17df5b/this['tilesize']),_0x3b7e40=Math['floor'](_0x3b7e40/this['tilesize']),0x0<=_0x17df5b&&_0x17df5b<this['width']&&0x0<=_0x3b7e40&&_0x3b7e40<this['height']&&(this['data'][_0x3b7e40][_0x17df5b]=_0x5ec2ce);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x1fb8ea,_0x2a4bd4,_0x50b801){
this['parent'](_0x1fb8ea,_0x2a4bd4),this['tiledef']=_0x50b801||ig['CollisionMap']['defaultTileDef'];
for(var _0xad6e6d in this['tiledef'])_0xad6e6d|0x0>this['lastSlope']&&(this['lastSlope']=_0xad6e6d|0x0);

},'trace':function(_0x1ad3ba,_0x994576,_0xa04e84,_0x306e74,_0x1192c0,_0x56626c){
var _0x3e42c7={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x1ad3ba,'y':_0x994576
},'tile':{
'x':0x0,'y':0x0
}
},_0x414562=Math['ceil']((Math['max'](Math['abs'](_0xa04e84),Math['abs'](_0x306e74))+0.1)/this['tilesize']);
if(0x1<_0x414562){
for(var _0x1c0114=_0xa04e84/_0x414562,_0x61ee7b=_0x306e74/_0x414562,_0x5a8faf=0x0;
_0x5a8faf<_0x414562&&(_0x1c0114||_0x61ee7b)&&!(this['_traceStep'](_0x3e42c7,_0x1ad3ba,_0x994576,_0x1c0114,_0x61ee7b,_0x1192c0,_0x56626c,_0xa04e84,_0x306e74,_0x5a8faf),_0x1ad3ba=_0x3e42c7['pos']['x'],_0x994576=_0x3e42c7['pos']['y'],_0x3e42c7['collision']['x']&&(_0xa04e84=_0x1c0114=0x0),_0x3e42c7['collision']['y']&&(_0x306e74=_0x61ee7b=0x0),_0x3e42c7['collision']['slope']);
_0x5a8faf++);

}else this['_traceStep'](_0x3e42c7,_0x1ad3ba,_0x994576,_0xa04e84,_0x306e74,_0x1192c0,_0x56626c,_0xa04e84,_0x306e74,0x0);
return _0x3e42c7;

},'_traceStep':function(_0x167e8c,_0x237091,_0x430d16,_0x3fb86f,_0x190dca,_0x424c94,_0x1d1f8a,_0x32f255,_0x2b502c,_0x59648c){
_0x167e8c['pos']['x']+=_0x3fb86f,_0x167e8c['pos']['y']+=_0x190dca;
var _0x55f744=0x0;
if(_0x3fb86f){
var _0x1f6fa8=0x0<_0x3fb86f?_0x424c94:0x0,_0x3981e5=0x0>_0x3fb86f?this['tilesize']:0x0,_0x55f744=Math['max'](Math['floor'](_0x430d16/this['tilesize']),0x0),_0x1d0c15=Math['min'](Math['ceil']((_0x430d16+_0x1d1f8a)/this['tilesize']),this['height']);
_0x3fb86f=Math['floor']((_0x167e8c['pos']['x']+_0x1f6fa8)/this['tilesize']);
var _0x2ec2d3=Math['floor']((_0x237091+_0x1f6fa8)/this['tilesize']);
if(0x0<_0x59648c||_0x3fb86f==_0x2ec2d3||0x0>_0x2ec2d3||_0x2ec2d3>=this['width'])_0x2ec2d3=-0x1;
if(0x0<=_0x3fb86f&&_0x3fb86f<this['width']){
for(var _0x2596bd=_0x55f744;
_0x2596bd<_0x1d0c15&&!(-0x1!=_0x2ec2d3&&(_0x55f744=this['data'][_0x2596bd][_0x2ec2d3],0x1<_0x55f744&&_0x55f744<=this['lastSlope']&&this['_checkTileDef'](_0x167e8c,_0x55f744,_0x237091,_0x430d16,_0x32f255,_0x2b502c,_0x424c94,_0x1d1f8a,_0x2ec2d3,_0x2596bd)));
_0x2596bd++)if(_0x55f744=this['data'][_0x2596bd][_0x3fb86f],0x1==_0x55f744||_0x55f744>this['lastSlope']||0x1<_0x55f744&&this['_checkTileDef'](_0x167e8c,_0x55f744,_0x237091,_0x430d16,_0x32f255,_0x2b502c,_0x424c94,_0x1d1f8a,_0x3fb86f,_0x2596bd)){
if(0x1<_0x55f744&&_0x55f744<=this['lastSlope']&&_0x167e8c['collision']['slope'])break;
_0x167e8c['collision']['x']=!0x0,_0x167e8c['tile']['x']=_0x55f744,_0x237091=_0x167e8c['pos']['x']=_0x3fb86f*this['tilesize']-_0x1f6fa8+_0x3981e5,_0x32f255=0x0;
break;

}
}
}if(_0x190dca){
_0x1f6fa8=0x0<_0x190dca?_0x1d1f8a:0x0,_0x190dca=0x0>_0x190dca?this['tilesize']:0x0,_0x55f744=Math['max'](Math['floor'](_0x167e8c['pos']['x']/this['tilesize']),0x0),_0x3981e5=Math['min'](Math['ceil']((_0x167e8c['pos']['x']+_0x424c94)/this['tilesize']),this['width']),_0x2596bd=Math['floor']((_0x167e8c['pos']['y']+_0x1f6fa8)/this['tilesize']),_0x1d0c15=Math['floor']((_0x430d16+_0x1f6fa8)/this['tilesize']);
if(0x0<_0x59648c||_0x2596bd==_0x1d0c15||0x0>_0x1d0c15||_0x1d0c15>=this['height'])_0x1d0c15=-0x1;
if(0x0<=_0x2596bd&&_0x2596bd<this['height']){
for(_0x3fb86f=_0x55f744;
_0x3fb86f<_0x3981e5&&!(-0x1!=_0x1d0c15&&(_0x55f744=this['data'][_0x1d0c15][_0x3fb86f],0x1<_0x55f744&&_0x55f744<=this['lastSlope']&&this['_checkTileDef'](_0x167e8c,_0x55f744,_0x237091,_0x430d16,_0x32f255,_0x2b502c,_0x424c94,_0x1d1f8a,_0x3fb86f,_0x1d0c15)));
_0x3fb86f++)if(_0x55f744=this['data'][_0x2596bd][_0x3fb86f],0x1==_0x55f744||_0x55f744>this['lastSlope']||0x1<_0x55f744&&this['_checkTileDef'](_0x167e8c,_0x55f744,_0x237091,_0x430d16,_0x32f255,_0x2b502c,_0x424c94,_0x1d1f8a,_0x3fb86f,_0x2596bd)){
if(0x1<_0x55f744&&_0x55f744<=this['lastSlope']&&_0x167e8c['collision']['slope'])break;
_0x167e8c['collision']['y']=!0x0,_0x167e8c['tile']['y']=_0x55f744,_0x167e8c['pos']['y']=_0x2596bd*this['tilesize']-_0x1f6fa8+_0x190dca;
break;

}
}
}
},'_checkTileDef':function(_0x146353,_0x10b8eb,_0x3c58d4,_0x20b0ce,_0x1b799a,_0xfe521a,_0x1a0576,_0x55e178,_0x55f46c,_0x2b9a9d){
var _0x31fa97=this['tiledef'][_0x10b8eb];
if(!_0x31fa97)return!0x1;
_0x10b8eb=(_0x31fa97[0x2]-_0x31fa97[0x0])*this['tilesize'];
var _0x1d76a0=(_0x31fa97[0x3]-_0x31fa97[0x1])*this['tilesize'],_0xb6d9cf=_0x31fa97[0x4];
_0x1a0576=_0x3c58d4+_0x1b799a+(0x0>_0x1d76a0?_0x1a0576:0x0)-(_0x55f46c+_0x31fa97[0x0])*this['tilesize'],_0x55e178=_0x20b0ce+_0xfe521a+(0x0<_0x10b8eb?_0x55e178:0x0)-(_0x2b9a9d+_0x31fa97[0x1])*this['tilesize'];
if(0x0<_0x10b8eb*_0x55e178-_0x1d76a0*_0x1a0576){
if(0x0>_0x1b799a*-_0x1d76a0+_0xfe521a*_0x10b8eb)return _0xb6d9cf;
_0x55f46c=Math['sqrt'](_0x10b8eb*_0x10b8eb+_0x1d76a0*_0x1d76a0),_0x2b9a9d=_0x1d76a0/_0x55f46c,_0x55f46c=-_0x10b8eb/_0x55f46c;
var _0x5ef980=_0x1a0576*_0x2b9a9d+_0x55e178*_0x55f46c,_0x31fa97=_0x2b9a9d*_0x5ef980,_0x5ef980=_0x55f46c*_0x5ef980;
if(_0x31fa97*_0x31fa97+_0x5ef980*_0x5ef980>=_0x1b799a*_0x1b799a+_0xfe521a*_0xfe521a)return _0xb6d9cf||0.5>_0x10b8eb*(_0x55e178-_0xfe521a)-_0x1d76a0*(_0x1a0576-_0x1b799a);
return _0x146353['pos']['x']=_0x3c58d4+_0x1b799a-_0x31fa97,_0x146353['pos']['y']=_0x20b0ce+_0xfe521a-_0x5ef980,_0x146353['collision']['slope']={
'x':_0x10b8eb,'y':_0x1d76a0,'nx':_0x2b9a9d,'ny':_0x55f46c
},!0x0;

}return!0x1;

}
});
var _0x1984a0=0x1/0x3,_0x1ac2b8=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x1ac2b8,!0x0],0x6:[0x0,_0x1ac2b8,0x1,_0x1984a0,!0x0],0x7:[0x0,_0x1984a0,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x1ac2b8,0x1,0x1,0x0,!0x0],0x2b:[_0x1984a0,0x1,_0x1ac2b8,0x0,!0x0],0x36:[0x0,0x1,_0x1984a0,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x1984a0,!0x0],0x1c:[0x0,_0x1984a0,0x1,_0x1ac2b8,!0x0],0x1d:[0x0,_0x1ac2b8,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x1984a0,0x1,!0x0],0x2c:[_0x1984a0,0x0,_0x1ac2b8,0x1,!0x0],0x37:[_0x1ac2b8,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x1984a0,0x0,0x0,!0x0],0x11:[0x1,_0x1ac2b8,0x0,_0x1984a0,!0x0],0x12:[0x1,0x1,0x0,_0x1ac2b8,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x1984a0,0x1,0x0,0x0,!0x0],0x29:[_0x1ac2b8,0x1,_0x1984a0,0x0,!0x0],0x34:[0x1,0x1,_0x1ac2b8,0x0,!0x0],0x26:[0x1,_0x1ac2b8,0x0,0x1,!0x0],0x27:[0x1,_0x1984a0,0x0,_0x1ac2b8,!0x0],0x28:[0x1,0x0,0x0,_0x1984a0,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x1ac2b8,0x1,!0x0],0x2a:[_0x1ac2b8,0x0,_0x1984a0,0x1,!0x0],0x35:[_0x1984a0,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x18af27,_0x57530e,_0x3a522f,_0xdd172a){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x18af27+_0x3a522f,'y':_0x57530e+_0xdd172a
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

},'init':function(_0x43c5e3,_0x142204,_0x4929b0){
this['parent'](_0x43c5e3,_0x142204),this['setTileset'](_0x4929b0);

},'setTileset':function(_0x17e446){
this['tilesetName']=_0x17e446 instanceof ig['Image']?_0x17e446['path']:_0x17e446,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x5a741c,_0x4659eb){
this['scroll']['x']=_0x5a741c/this['distance'],this['scroll']['y']=_0x4659eb/this['distance'];

},'preRenderMapToChunks':function(){
var _0x40b887=this['width']*this['tilesize']*ig['system']['scale'],_0x26e6fd=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x40b887,_0x26e6fd),this['chunkSize']);
var _0x1ffcf8=Math['ceil'](_0x40b887/this['chunkSize']),_0x1d8d13=Math['ceil'](_0x26e6fd/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x1db706=0x0;
_0x1db706<_0x1d8d13;
_0x1db706++){
this['preRenderedChunks'][_0x1db706]=[];
for(var _0x473a93=0x0;
_0x473a93<_0x1ffcf8;
_0x473a93++)this['preRenderedChunks'][_0x1db706][_0x473a93]=this['preRenderChunk'](_0x473a93,_0x1db706,_0x473a93==_0x1ffcf8-0x1?_0x40b887-_0x473a93*this['chunkSize']:this['chunkSize'],_0x1db706==_0x1d8d13-0x1?_0x26e6fd-_0x1db706*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x4855c7,_0x3e5e9f,_0x136aef,_0x14e177){
var _0x487c06=_0x136aef/this['tilesize']/ ig['system']['scale']+0x1,_0x4e49e5=_0x14e177/this['tilesize']/ ig['system']['scale']+0x1,_0xbd5820=_0x4855c7*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x1b7ee6=_0x3e5e9f*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x4855c7=Math['floor'](_0x4855c7*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x4967ba=Math['floor'](_0x3e5e9f*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x3e5e9f=ig['$new']('canvas'),_0x3e5e9f['width']=_0x136aef,_0x3e5e9f['height']=_0x14e177,_0x3e5e9f['retinaResolutionEnabled']=!0x1,_0x14e177=_0x3e5e9f['getContext']('2d'),ig['System']['scaleMode'](_0x3e5e9f,_0x14e177),_0x136aef=ig['system']['context'],ig['system']['context']=_0x14e177;
for(_0x14e177=0x0;
_0x14e177<_0x487c06;
_0x14e177++)for(var _0x45c7ea=0x0;
_0x45c7ea<_0x4e49e5;
_0x45c7ea++)if(_0x14e177+_0x4855c7<this['width']&&_0x45c7ea+_0x4967ba<this['height']){
var _0x4098c6=this['data'][_0x45c7ea+_0x4967ba][_0x14e177+_0x4855c7];
_0x4098c6&&this['tiles']['drawTile'](_0x14e177*this['tilesize']-_0xbd5820,_0x45c7ea*this['tilesize']-_0x1b7ee6,_0x4098c6-0x1,this['tilesize']);

}return ig['system']['context']=_0x136aef,_0x487c06=new Image(),_0x487c06['src']=_0x3e5e9f['toDataURL'](),_0x487c06['width']=_0x3e5e9f['width'],_0x487c06['height']=_0x3e5e9f['height'],_0x487c06;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x191863=ig['system']['getDrawPos'](this['scroll']['x']),_0x35a8be=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x1d7232=this['width']*this['tilesize']*ig['system']['scale'],_0x191863=(_0x191863%_0x1d7232+_0x1d7232)%_0x1d7232,_0x1d7232=this['height']*this['tilesize']*ig['system']['scale'],_0x35a8be=(_0x35a8be%_0x1d7232+_0x1d7232)%_0x1d7232;
var _0x1d7232=Math['max'](Math['floor'](_0x191863/this['chunkSize']),0x0),_0x47ff5f=Math['max'](Math['floor'](_0x35a8be/this['chunkSize']),0x0),_0x2ab908=Math['ceil']((_0x191863+ig['system']['realWidth'])/this['chunkSize']),_0x4aa95c=Math['ceil']((_0x35a8be+ig['system']['realHeight'])/this['chunkSize']),_0x27498a=this['preRenderedChunks'][0x0]['length'],_0xf15a97=this['preRenderedChunks']['length'];
this['repeat']||(_0x2ab908=Math['min'](_0x2ab908,_0x27498a),_0x4aa95c=Math['min'](_0x4aa95c,_0xf15a97));
for(var _0x20fe7a=0x0,_0x279858=_0x47ff5f;
_0x279858<_0x4aa95c;
_0x279858++){
for(var _0x40854a=0x0,_0xbcfcc8=_0x1d7232;
_0xbcfcc8<_0x2ab908;
_0xbcfcc8++){
var _0x26edd2=this['preRenderedChunks'][_0x279858%_0xf15a97][_0xbcfcc8%_0x27498a],_0xbe84fe=-_0x191863+_0xbcfcc8*this['chunkSize']-_0x40854a,_0x1d2781=-_0x35a8be+_0x279858*this['chunkSize']-_0x20fe7a;
ig['system']['context']['drawImage'](_0x26edd2,_0xbe84fe,_0x1d2781),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0xbe84fe,_0x1d2781,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x26edd2['width']<this['chunkSize']&&_0xbe84fe+_0x26edd2['width']<ig['system']['realWidth']&&(_0x40854a+=this['chunkSize']-_0x26edd2['width'],_0x279858==_0x47ff5f&&_0x2ab908++);

}this['repeat']&&_0x26edd2['height']<this['chunkSize']&&_0x1d2781+_0x26edd2['height']<ig['system']['realHeight']&&(_0x20fe7a+=this['chunkSize']-_0x26edd2['height'],_0x4aa95c++);

}
},'drawTiled':function(){
for(var _0x4b7205=0x0,_0x2753ba=null,_0x180718=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x115657=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x5cfa4d=this['scroll']['x']%this['tilesize'],_0x566eb4=this['scroll']['y']%this['tilesize'],_0x48329b=-_0x5cfa4d-this['tilesize'],_0x5cfa4d=ig['system']['width']+this['tilesize']-_0x5cfa4d,_0x1ea151=ig['system']['height']+this['tilesize']-_0x566eb4,_0x2d4b27=-0x1,_0x566eb4=-_0x566eb4-this['tilesize'];
_0x566eb4<_0x1ea151;
_0x2d4b27++,_0x566eb4+=this['tilesize']){
var _0x10daee=_0x2d4b27+_0x115657;
if(_0x10daee>=this['height']||0x0>_0x10daee){
if(!this['repeat'])continue;
_0x10daee=(_0x10daee%this['height']+this['height'])%this['height'];

}for(var _0x18f179=-0x1,_0x1f5520=_0x48329b;
_0x1f5520<_0x5cfa4d;
_0x18f179++,_0x1f5520+=this['tilesize']){
_0x4b7205=_0x18f179+_0x180718;
if(_0x4b7205>=this['width']||0x0>_0x4b7205){
if(!this['repeat'])continue;
_0x4b7205=(_0x4b7205%this['width']+this['width'])%this['width'];

}if(_0x4b7205=this['data'][_0x10daee][_0x4b7205])(_0x2753ba=this['anims'][_0x4b7205-0x1])?_0x2753ba['draw'](_0x1f5520,_0x566eb4):this['tiles']['drawTile'](_0x1f5520,_0x566eb4,_0x4b7205-0x1,this['tilesize']);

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

},'loadLevel':function(_0x2361e4){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x56ee8e=0x0;
_0x56ee8e<_0x2361e4['entities']['length'];
_0x56ee8e++){
var _0x488833=_0x2361e4['entities'][_0x56ee8e];
this['spawnEntity'](_0x488833['type'],_0x488833['x'],_0x488833['y'],_0x488833['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x56ee8e=0x0;
_0x56ee8e<_0x2361e4['layer']['length'];
_0x56ee8e++)if(_0x488833=_0x2361e4['layer'][_0x56ee8e],'collision'==_0x488833['name'])this['collisionMap']=new ig['CollisionMap'](_0x488833['tilesize'],_0x488833['data']);
else{
var _0x56349e=new ig['BackgroundMap'](_0x488833['tilesize'],_0x488833['data'],_0x488833['tilesetName']);
_0x56349e['anims']=this['backgroundAnims'][_0x488833['tilesetName']]||{

},_0x56349e['repeat']=_0x488833['repeat'],_0x56349e['distance']=_0x488833['distance'],_0x56349e['foreground']=!!_0x488833['foreground'],_0x56349e['preRender']=!!_0x488833['preRender'],_0x56349e['name']=_0x488833['name'],this['backgroundMaps']['push'](_0x56349e);

}for(_0x56ee8e=0x0;
_0x56ee8e<this['entities']['length'];
_0x56ee8e++)this['entities'][_0x56ee8e]['ready']();

},'loadLevelDeferred':function(_0x53ac8b){
this['_levelToLoad']=_0x53ac8b;

},'getMapByName':function(_0x2cc29e){
if('collision'==_0x2cc29e)return this['collisionMap'];
for(var _0x55af71=0x0;
_0x55af71<this['backgroundMaps']['length'];
_0x55af71++)if(this['backgroundMaps'][_0x55af71]['name']==_0x2cc29e)return this['backgroundMaps'][_0x55af71];
return null;

},'getEntityByName':function(_0x5af73e){
return this['namedEntities'][_0x5af73e];

},'getEntitiesByType':function(_0x35ca88){
_0x35ca88='string'===typeof _0x35ca88?ig['global'][_0x35ca88]:_0x35ca88;
for(var _0x3e3ec8=[],_0xb70223=0x0;
_0xb70223<this['entities']['length'];
_0xb70223++){
var _0x350778=this['entities'][_0xb70223];
_0x350778 instanceof _0x35ca88&&!_0x350778['_killed']&&_0x3e3ec8['push'](_0x350778);

}return _0x3e3ec8;

},'spawnEntity':function(_0x2bbfa6,_0xc6ca9f,_0x286299,_0x19f06e){
var _0x8f590f='string'===typeof _0x2bbfa6?ig['global'][_0x2bbfa6]:_0x2bbfa6;
if(!_0x8f590f)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x2bbfa6;
return _0x2bbfa6=new _0x8f590f(_0xc6ca9f,_0x286299,_0x19f06e||{

}),this['entities']['push'](_0x2bbfa6),_0x2bbfa6['name']&&(this['namedEntities'][_0x2bbfa6['name']]=_0x2bbfa6),_0x2bbfa6;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x20252f){
_0x20252f['name']&&delete this['namedEntities'][_0x20252f['name']],_0x20252f['_killed']=!0x0,_0x20252f['type']=ig['Entity']['TYPE']['NONE'],_0x20252f['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x20252f['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x20252f);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x1b0515=0x0;
_0x1b0515<this['_deferredKill']['length'];
_0x1b0515++)this['_deferredKill'][_0x1b0515]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x1b0515]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x259119 in this['backgroundAnims']){
var _0x1b0515=this['backgroundAnims'][_0x259119],_0x54da96;
for(_0x54da96 in _0x1b0515)_0x1b0515[_0x54da96]['update']();

}
},'updateEntities':function(){
for(var _0x434116=0x0;
_0x434116<this['entities']['length'];
_0x434116++){
var _0x338e56=this['entities'][_0x434116];
_0x338e56['_killed']||_0x338e56['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x457ec0;
for(_0x457ec0=0x0;
_0x457ec0<this['backgroundMaps']['length'];
_0x457ec0++){
var _0x201ce9=this['backgroundMaps'][_0x457ec0];
if(_0x201ce9['foreground'])break;
_0x201ce9['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x201ce9['draw']();

}this['drawEntities']();
for(_0x457ec0;
_0x457ec0<this['backgroundMaps']['length'];
_0x457ec0++)_0x201ce9=this['backgroundMaps'][_0x457ec0],_0x201ce9['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x201ce9['draw']();

},'drawEntities':function(){
for(var _0x4a615b=0x0;
_0x4a615b<this['entities']['length'];
_0x4a615b++)this['entities'][_0x4a615b]['draw']();

},'checkEntities':function(){
for(var _0x430ec9={

},_0x12451b=0x0;
_0x12451b<this['entities']['length'];
_0x12451b++){
var _0x42d4e1=this['entities'][_0x12451b];
if(!(_0x42d4e1['type']==ig['Entity']['TYPE']['NONE']&&_0x42d4e1['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x42d4e1['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x1e051e={

},_0x1b9ead=Math['floor'](_0x42d4e1['pos']['y']/this['cellSize']),_0x3197ec=Math['floor']((_0x42d4e1['pos']['x']+_0x42d4e1['size']['x'])/this['cellSize'])+0x1,_0x5e9bda=Math['floor']((_0x42d4e1['pos']['y']+_0x42d4e1['size']['y'])/this['cellSize'])+0x1,_0x106173=Math['floor'](_0x42d4e1['pos']['x']/this['cellSize']);
_0x106173<_0x3197ec;
_0x106173++)for(var _0x479e61=_0x1b9ead;
_0x479e61<_0x5e9bda;
_0x479e61++)if(_0x430ec9[_0x106173]){
if(_0x430ec9[_0x106173][_0x479e61]){
for(var _0x3e516b=_0x430ec9[_0x106173][_0x479e61],_0xf7d99c=0x0;
_0xf7d99c<_0x3e516b['length'];
_0xf7d99c++)_0x42d4e1['touches'](_0x3e516b[_0xf7d99c])&&!_0x1e051e[_0x3e516b[_0xf7d99c]['id']]&&(_0x1e051e[_0x3e516b[_0xf7d99c]['id']]=!0x0,ig['Entity']['checkPair'](_0x42d4e1,_0x3e516b[_0xf7d99c]));
_0x3e516b['push'](_0x42d4e1);

}else _0x430ec9[_0x106173][_0x479e61]=[_0x42d4e1];

}else _0x430ec9[_0x106173]={

},_0x430ec9[_0x106173][_0x479e61]=[_0x42d4e1];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x5098d7,_0x207d16){
return _0x5098d7['zIndex']-_0x207d16['zIndex'];

},'POS_X':function(_0x2e6221,_0x28999b){
return _0x2e6221['pos']['x']+_0x2e6221['size']['x']-(_0x28999b['pos']['x']+_0x28999b['size']['x']);

},'POS_Y':function(_0x1a205d,_0x5be3f7){
return _0x1a205d['pos']['y']+_0x1a205d['size']['y']-(_0x5be3f7['pos']['y']+_0x5be3f7['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.system','impact.impact')['defines'](function(){
ig['System']['inject']({
'fps':0x3c
}),ig['system']&&(ig['system']['fps']=0x3c),ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x1e932b=0x1,_0x2996c7={

};
window['ig']['setAnimation']=function(_0x5c1dea,_0x3127ca){
var _0x2f3ec3=_0x1e932b++;
_0x2996c7[_0x2f3ec3]=!0x0;
var _0x525cd1=0x3e8/0x3c,_0x58b6ca=0x3c,_0x67e161=0x0,_0x31d6fd=0x0,_0xe5868e=0x0,_0x27a3c2=0x0,_0x147faa=function(){
_0x2996c7[_0x2f3ec3]&&(timestamp=Date['now'](),_0x31d6fd=_0x67e161,_0x67e161=timestamp,_0x27a3c2=_0x67e161-_0x31d6fd,_0x58b6ca=0.8*_0x58b6ca+0.2*(0x3e8/_0x27a3c2),0x3c<_0x58b6ca&&0x3f<=_0x58b6ca?(_0xe5868e=Math['min'](Math['max'](0x2*_0x525cd1+_0x31d6fd-timestamp,0x0),_0x525cd1),setTimeout(function(){
window['requestAnimationFrame'](_0x147faa,_0x3127ca);

},_0xe5868e),_0x5c1dea(timestamp)):(window['requestAnimationFrame'](_0x147faa,_0x3127ca),_0x5c1dea()));

};
return window['requestAnimationFrame'](_0x147faa,_0x3127ca),_0x2f3ec3;

},window['ig']['clearAnimation']=function(_0x23ff23){
delete _0x2996c7[_0x23ff23];

};

}else window['ig']['setAnimation']=function(_0x53dd45){
return window['setInterval'](_0x53dd45,0x3e8/0x3c);

},window['ig']['clearAnimation']=function(_0x6c9509){
window['clearInterval'](_0x6c9509);

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x5d9950=Date['now'](),_0x149dd0=(_0x5d9950-ig['Timer']['_last'])/0x3e8;
0x0>_0x149dd0&&(_0x149dd0=0x0),ig['Timer']['time']+=Math['min'](_0x149dd0,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x5d9950;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['requires']('impact.impact')['defines'](function(){
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0xc20bf3,_0x2acf74){
_0x2acf74['imageSmoothingEnabled']=_0x2acf74['msImageSmoothingEnabled']=_0x2acf74['mozImageSmoothingEnabled']=_0x2acf74['oImageSmoothingEnabled']=!0x1,_0xc20bf3['style']['imageRendering']='-moz-crisp-edges',_0xc20bf3['style']['imageRendering']='-o-crisp-edges',_0xc20bf3['style']['imageRendering']='-webkit-optimize-contrast',_0xc20bf3['style']['imageRendering']='crisp-edges',_0xc20bf3['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0xd8fc08,_0x558ec5){
_0x558ec5['imageSmoothingEnabled']=_0x558ec5['msImageSmoothingEnabled']=_0x558ec5['oImageSmoothingEnabled']=!0x0,_0xd8fc08['style']['imageRendering']='',_0xd8fc08['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x11aff4=!0x1;
try{
_0x11aff4=window['self']!==window['top'],!0x1===_0x11aff4&&(_0x11aff4=0x0<window['frames']['length']);

}catch(_0x3069d0){
_0x11aff4=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x478782){
var _0x413fc7=_0x478782['target']['tagName'];
if(!('INPUT'==_0x413fc7||'TEXTAREA'==_0x413fc7)){
if(_0x413fc7='keydown'==_0x478782['type']?_0x478782['keyCode']:0x2==_0x478782['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x11aff4&&0x0>_0x413fc7&&window['focus'](),('touchstart'==_0x478782['type']||'mousedown'==_0x478782['type'])&&this['mousemove'](_0x478782),_0x413fc7=this['bindings'][_0x413fc7])this['actions'][_0x413fc7]=!0x0,this['locks'][_0x413fc7]||(this['presses'][_0x413fc7]=!0x0,this['locks'][_0x413fc7]=!0x0),_0x478782['stopPropagation'](),_0x478782['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'initMouse':function(){
this['parent'](),ig['system']['canvas']['addEventListener']('mouseleave',this['mouseleave']['bind'](this),!0x1);

},'mousemove':function(_0x42647c){
this['parent'](_0x42647c);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4131a0){

}
},'mouseleave':function(){
this['clearState']('click');

},'keyup':function(_0x4ea58a){
this['parent'](_0x4ea58a);
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5447dd){

}
},'clearState':function(_0x59861d){
this['actions'][_0x59861d]=!0x1;

},'clearAllState':function(){
for(var _0x5c7ae5 in this['actions'])this['clearState'](_0x5c7ae5);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x1132e1,_0x2c7588){
this['x']=_0x1132e1||0x0,this['y']=_0x2c7588||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x518233){
return typeof _0x518233===this['valType']&&(this['y']=_0x518233),this['y'];

},'col':function(_0x2d829b){
return typeof _0x2d829b===this['valType']&&(this['x']=_0x2d829b),this['x'];

},'add':function(_0x493fe5){
return _0x493fe5 instanceof Vector2?(this['x']+=_0x493fe5['x'],this['y']+=_0x493fe5['y']):(this['x']+=_0x493fe5,this['y']+=_0x493fe5),this;

},'sub':function(_0x3774f9){
return _0x3774f9 instanceof Vector2?(this['x']-=_0x3774f9['x'],this['y']-=_0x3774f9['y']):(this['x']-=_0x3774f9,this['y']-=_0x3774f9),this;

},'mul':function(_0x37583e){
return _0x37583e instanceof Vector2?(this['x']*=_0x37583e['x'],this['y']*=_0x37583e['y']):(this['x']*=_0x37583e,this['y']*=_0x37583e),this;

},'div':function(_0x419d56){
return _0x419d56 instanceof Vector2?(0x0!=_0x419d56['x']&&(this['x']/=_0x419d56['x']),0x0!=_0x419d56['y']&&(this['y']/=_0x419d56['y'])):0x0!=_0x419d56&&(this['x']/=_0x419d56,this['y']/=_0x419d56),this;

},'equals':function(_0x35bd29){
return this['x']==_0x35bd29['x']&&this['y']==_0x35bd29['y'];

},'dot':function(_0x52181c){
return this['x']*_0x52181c['x']+this['y']*_0x52181c['y'];

},'cross':function(_0x2368cb){
return this['x']*_0x2368cb['y']-this['y']*_0x2368cb['x'];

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

},'angleTo':function(_0x57d331){
return Math['acos'](this['dot'](_0x57d331)/(this['length']()*_0x57d331['length']()));

},'toArray':function(_0x2caed8){
return[this['x'],this['y']]['slice'](0x0,_0x2caed8||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x705537,_0x31ea7d){
return this['x']=_0x705537,this['y']=_0x31ea7d,this;

},'unit':function(){
var _0x54d901=this['length']();
if(0x0<_0x54d901)return new Vector2(this['x']/_0x54d901,this['y']/_0x54d901);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x347dad=this['x'];
return this['x']=-this['y'],this['y']=_0x347dad,this;

},'turnLeft':function(){
var _0x5e0ebd=this['x'];
return this['x']=this['y'],this['y']=-_0x5e0ebd,this;

},'rotate':function(_0x22113f){
var _0x1d4da9=this['clone']();
return this['x']=_0x1d4da9['x']*Math['cos'](_0x22113f)-_0x1d4da9['y']*Math['sin'](_0x22113f),this['y']=_0x1d4da9['x']*Math['sin'](_0x22113f)+_0x1d4da9['y']*Math['cos'](_0x22113f),this;

}
},Vector2['negative']=function(_0x2f9247){
return new Vector2(-_0x2f9247['x'],-_0x2f9247['y']);

},Vector2['add']=function(_0x3426a0,_0x40c730){
return _0x40c730 instanceof Vector2?new Vector2(_0x3426a0['x']+_0x40c730['x'],_0x3426a0['y']+_0x40c730['y']):new Vector2(_0x3426a0['x']+_0x40c730,_0x3426a0['y']+_0x40c730);

},Vector2['subtract']=function(_0x1734ad,_0x15f7e7){
return _0x15f7e7 instanceof Vector2?new Vector2(_0x1734ad['x']-_0x15f7e7['x'],_0x1734ad['y']-_0x15f7e7['y']):new Vector2(_0x1734ad['x']-_0x15f7e7,_0x1734ad['y']-_0x15f7e7);

},Vector2['multiply']=function(_0x2a5349,_0x531bba){
return _0x531bba instanceof Vector2?new Vector2(_0x2a5349['x']*_0x531bba['x'],_0x2a5349['y']*_0x531bba['y']):new Vector2(_0x2a5349['x']*_0x531bba,_0x2a5349['y']*_0x531bba);

},Vector2['divide']=function(_0x3ac7f4,_0x347107){
return _0x347107 instanceof Vector2?new Vector2(_0x3ac7f4['x']/_0x347107['x'],_0x3ac7f4['y']/_0x347107['y']):new Vector2(_0x3ac7f4['x']/_0x347107,_0x3ac7f4['y']/_0x347107);

},Vector2['equals']=function(_0x168b47,_0x3ba002){
return _0x168b47['x']==_0x3ba002['x']&&_0x168b47['y']==_0x3ba002['y'];

},Vector2['dot']=function(_0x19194c,_0x551efd){
return _0x19194c['x']*_0x551efd['x']+_0x19194c['y']*_0x551efd['y'];

},Vector2['cross']=function(_0xcb9c25,_0x39141e){
return _0xcb9c25['x']*_0x39141e['y']-_0xcb9c25['y']*_0x39141e['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x353bcf,_0x51730b,_0x52a691,_0x3db6dc){
this['r']=_0x353bcf||0x0,this['g']=_0x51730b||0x0,this['b']=_0x52a691||0x0,this['a']=_0x3db6dc||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x39fea5=this['r']['toString'](0x10),_0x56f898=this['g']['toString'](0x10),_0x111b6c=this['b']['toString'](0x10);
0x2>_0x39fea5['length'];
)_0x39fea5='0'+_0x39fea5;
for(;
0x2>_0x56f898['length'];
)_0x56f898='0'+_0x56f898;
for(;
0x2>_0x111b6c['length'];
)_0x111b6c='0'+_0x111b6c;
return'#'+_0x39fea5+_0x56f898+_0x111b6c;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'bahnschrift','source':'media/fonts/bahnschrift'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x5237ff=document['createElement']('style');
_0x5237ff['type']='text/css';
for(var _0x2037d2='',_0x1ed7d7=0x0;
_0x1ed7d7<this['fonts']['length'];
_0x1ed7d7++)var _0x52225e=this['fonts'][_0x1ed7d7],_0x2037d2=_0x2037d2+('@font-face\x20{
font-family:\x20\x27'+_0x52225e['name']+'\x27;
src:\x20url(\x27'+_0x52225e['source']+'.eot\x27);
src:\x20url(\x27'+_0x52225e['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x52225e['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x52225e['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x52225e['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x52225e['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x5237ff['appendChild'](document['createTextNode'](_0x2037d2)),document['head']['appendChild'](_0x5237ff);

}
},'isValid':function(){
for(var _0x26c2c4=0x0;
_0x26c2c4<this['fonts']['length'];
_0x26c2c4++)if(!this['_isValidName'](this['fonts'][_0x26c2c4]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x21bc6d){
return-0x1==_0x21bc6d['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x52d084,_0x3a50b7){
this['onload']=_0x52d084,this['onerror']=_0x3a50b7;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x5b0ee4=[],_0x244aa1=0x0;
_0x244aa1<this['fontInfo']['fonts']['length'];
_0x244aa1++){
var _0x29269a=new FontFaceObserver(this['fontInfo']['fonts'][_0x244aa1]['name']);
_0x5b0ee4['push'](_0x29269a['load']());

}Promise['all'](_0x5b0ee4)['then'](this['onload'])['catch'](this['onerror']);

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
'version':'1.1.2','JQUERYAVAILABLE':!0x1,'init':function(){
this['JQUERYAVAILABLE']=this['_jqueryAvailable']();

},'_jqueryAvailable':function(){
return'undefined'!==typeof jQuery;

},'addEvent':function(_0x5901cd,_0x17d1b2,_0x218a0a,_0x22547c){
if(this['JQUERYAVAILABLE'])_0x5901cd['on'](_0x17d1b2,_0x218a0a);
else _0x5901cd['addEventListener'](_0x17d1b2,_0x218a0a,_0x22547c);

},'create':function(_0x4f686d){
return this['JQUERYAVAILABLE']?$('<'+_0x4f686d+'>'):ig['$new'](_0x4f686d);

},'getElementByClass':function(_0x207b08){
return this['JQUERYAVAILABLE']?$('.'+_0x207b08):document['getElementsByClassName'](_0x207b08);

},'getElementById':function(_0x27bdba){
return this['JQUERYAVAILABLE']?0x0<$(_0x27bdba)['length']?$(_0x27bdba):null:ig['$'](_0x27bdba);

},'appendChild':function(_0x1576f4,_0x51da39){
this['JQUERYAVAILABLE']?_0x1576f4['append'](_0x51da39):_0x1576f4['appendChild'](_0x51da39);

},'appendToBody':function(_0x53fcc3){
this['JQUERYAVAILABLE']?$('body')['append'](_0x53fcc3):document['body']['appendChild'](_0x53fcc3);

},'appendToHead':function(_0x4d60a6){
this['JQUERYAVAILABLE']?$('head')['append'](_0x4d60a6):document['head']['appendChild'](_0x4d60a6);

},'removeChild':function(_0x136816,_0x38acf9){
this['JQUERYAVAILABLE']?_0x136816['remove'](_0x38acf9):_0x136816['removeChild'](_0x38acf9);

},'removeFromBody':function(_0x269001){
this['JQUERYAVAILABLE']?$(_0x269001)['remove']():document['body']['removeChild'](_0x269001);

},'removeFromHead':function(_0x149e27){
this['JQUERYAVAILABLE']?$(_0x149e27)['remove']():document['head']['removeChild'](_0x149e27);

},'text':function(_0x28ea60,_0x21be6d){
this['JQUERYAVAILABLE']?_0x28ea60['text'](_0x21be6d):_0x28ea60['innerText']=_0x21be6d;

},'val':function(_0x560450,_0x265fc9){
this['JQUERYAVAILABLE']?_0x560450['val'](_0x265fc9):_0x560450['value']=_0x265fc9;

},'getVal':function(_0x34e8f4){
return this['JQUERYAVAILABLE']?_0x34e8f4['val']():_0x34e8f4['value'];

},'getAttr':function(_0x5c2ce3,_0x2b0df9){
return this['JQUERYAVAILABLE']?_0x5c2ce3['attr'](_0x2b0df9):_0x5c2ce3['getAttribute'](_0x2b0df9);

},'getText':function(_0x31a38d){
return this['JQUERYAVAILABLE']?_0x31a38d['text']():_0x31a38d['innerText'];

},'html':function(_0x1c1d94,_0x4bd245){
this['JQUERYAVAILABLE']?_0x1c1d94['html'](_0x4bd245):_0x1c1d94['innerHTML']=_0x4bd245;

},'resize':function(_0x24681a,_0x327947,_0x477a14){
if(this['JQUERYAVAILABLE'])_0x24681a['width'](_0x327947['toFixed'](0x2)),_0x24681a['height'](_0x477a14['toFixed'](0x2));
else{
var _0xc2f770=_0x24681a['style']['visibility'];
_0x327947='width:'+_0x327947['toFixed'](0x2)+'px;
\x20height:'+_0x477a14['toFixed'](0x2)+'px;
',this['attr'](_0x24681a,'style',_0x327947),_0x24681a['style']['visibility']=_0xc2f770;

}
},'resizeOffsetLeft':function(_0x3ff365,_0x5f0f60,_0x16821f,_0x192fdb){
if(this['JQUERYAVAILABLE'])_0x3ff365['width'](_0x5f0f60['toFixed'](0x2)),_0x3ff365['height'](_0x16821f['toFixed'](0x2)),_0x3ff365['css']('left',_0x192fdb);
else{
var _0x4086c7=_0x3ff365['style']['visibility'];
_0x5f0f60='width:'+_0x5f0f60['toFixed'](0x2)+'px;
\x20height:'+_0x16821f['toFixed'](0x2)+'px;
\x20left:\x20'+_0x192fdb['toFixed'](0x2)+'px;
',this['attr'](_0x3ff365,'style',_0x5f0f60),_0x3ff365['style']['visibility']=_0x4086c7;

}
},'resizeOffset':function(_0x129384,_0x92d768,_0x4620af,_0x199b7e,_0xa4b914){
if(this['JQUERYAVAILABLE'])_0x129384['width'](_0x92d768['toFixed'](0x2)),_0x129384['height'](_0x4620af['toFixed'](0x2)),_0x129384['css']('left',_0x199b7e),_0x129384['css']('top',_0xa4b914);
else{
var _0x10e88f=_0x129384['style']['visibility'];
_0x92d768='width:'+_0x92d768['toFixed'](0x2)+'px;
\x20height:'+_0x4620af['toFixed'](0x2)+'px;
\x20left:\x20'+_0x199b7e['toFixed'](0x2)+'px;
\x20top:\x20'+_0xa4b914['toFixed'](0x2)+'px;
',this['attr'](_0x129384,'style',_0x92d768),_0x129384['style']['visibility']=_0x10e88f;

}
},'css':function(_0xc64c67,_0x33c321){
if(this['JQUERYAVAILABLE'])_0xc64c67['css'](_0x33c321);
else{
var _0x4ce562='',_0x357c2b;
for(_0x357c2b in _0x33c321)_0x4ce562+=_0x357c2b+':'+_0x33c321[_0x357c2b]+';
';
this['attr'](_0xc64c67,'style',_0x4ce562);

}
},'getOffsets':function(_0x4ad2fb){
return this['JQUERYAVAILABLE']?(_0x4ad2fb=_0x4ad2fb['offset'](),{
'left':_0x4ad2fb['left'],'top':_0x4ad2fb['top']
}):{
'left':_0x4ad2fb['offsetLeft'],'top':_0x4ad2fb['offsetTop']
};

},'attr':function(_0x5eb1f2,_0x217ece,_0x1ae565){
if('undefined'===typeof _0x1ae565)return this['JQUERYAVAILABLE']?_0x5eb1f2['attr'](_0x217ece):_0x5eb1f2['getAttribute'](_0x217ece);
this['JQUERYAVAILABLE']?_0x5eb1f2['attr'](_0x217ece,_0x1ae565):_0x5eb1f2['setAttribute'](_0x217ece,_0x1ae565);

},'show':function(_0x219871){
_0x219871&&'undefined'!==typeof _0x219871&&(this['JQUERYAVAILABLE']?(_0x219871['show'](),_0x219871['css']('visibility','visible')):_0x219871&&(_0x219871['style']?_0x219871['style']['visibility']='visible':_0x219871[0x0]&&(_0x219871[0x0]['style']['visibility']='visible')));

},'hide':function(_0x122c82){
_0x122c82&&'undefined'!==typeof _0x122c82&&(this['JQUERYAVAILABLE']?(_0x122c82['hide'](),_0x122c82['css']('visibility','hidden')):_0x122c82&&(_0x122c82['style']?_0x122c82['style']['visibility']='hidden':_0x122c82[0x0]&&(_0x122c82[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x1af831){
for(var _0x45aca7=window['location']['search']['substring'](0x1)['split']('&'),_0x2bff6f=0x0;
_0x2bff6f<_0x45aca7['length'];
_0x2bff6f++){
var _0x135c95=_0x45aca7[_0x2bff6f]['match'](/([^=]+?)=(.+)/);
if(_0x135c95&&decodeURIComponent(_0x135c95[0x1])==_0x1af831)return decodeURIComponent(_0x135c95[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x39b11e=this['getQueryVariable']('device');
if(_0x39b11e)switch(_0x39b11e){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x45a6b7=this['getQueryVariable']('force-rotate');
if(_0x45a6b7)switch(_0x45a6b7){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
},'setZIndex':function(_0x19d944,_0x1f887f){
this['JQUERYAVAILABLE']?_0x19d944['css']('zIndex',_0x1f887f):_0x19d944&&(_0x19d944['style']?_0x19d944['style']['zIndex']=_0x1f887f:_0x19d944[0x0]&&(_0x19d944[0x0]['style']['zIndex']=_0x1f887f));

}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x0,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x640,0x640)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x640,0x640)
},'windowSize':new Vector2(window['innerWidth'],window['innerHeight']),'scaleRatioMultiplier':new Vector2(0x1,0x1),'sizeRatio':new Vector2(0x1,0x1),'scale':0x1,'domHandler':null,'dynamicClickableEntityDivs':{

},'coreDivsToResize':['#canvas','#play'],'adsToResize':{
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
},'init':function(_0xb323eb){
this['domHandler']=_0xb323eb;
if('undefined'===typeof _0xb323eb)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x2694b5=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x2694b5['x'],this['mobile']['actualSize']['y']/_0x2694b5['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x18dcf8=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x18dcf8=_0x18dcf8['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x2694b5['x']*_0x18dcf8,this['mobile']['actualSize']['y']=_0x2694b5['y']*_0x18dcf8,this['scaleRatioMultiplier']['x']=_0x18dcf8,this['scaleRatioMultiplier']['y']=_0x18dcf8;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x2694b5=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x2694b5['x'],this['desktop']['actualSize']['y']/_0x2694b5['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x18dcf8=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x18dcf8=_0x18dcf8['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x2694b5['x']*_0x18dcf8,this['desktop']['actualSize']['y']=_0x2694b5['y']*_0x18dcf8,this['scaleRatioMultiplier']['x']=_0x18dcf8,this['scaleRatioMultiplier']['y']=_0x18dcf8);

},'resizeLayers':function(){
for(var _0x3c82ce=0x0;
_0x3c82ce<this['coreDivsToResize']['length'];
_0x3c82ce++){
var _0x34e013=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x3c82ce]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x18cbf0=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x14ba22=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x18cbf0&&(_0x18cbf0=0x0),0x0>_0x14ba22&&(_0x14ba22=0x0),ig['domHandler']['resizeOffset'](_0x34e013,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x18cbf0,_0x14ba22);
var _0x397952=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x34e013,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x397952=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x18cbf0=Math['min'](_0x397952['x'],_0x397952['y']),_0x397952=this['mobile']['actualResolution']['y']*_0x18cbf0,_0x5a07b1=this['mobile']['actualResolution']['x']*_0x18cbf0,_0x18cbf0=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x397952/0x2),_0x14ba22=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x5a07b1/0x2);
0x0>_0x18cbf0&&(_0x18cbf0=0x0),0x0>_0x14ba22&&(_0x14ba22=0x0),ig['domHandler']['resizeOffset'](_0x34e013,Math['floor'](_0x397952),Math['floor'](_0x5a07b1),_0x18cbf0,_0x14ba22);

}
}
}else ig['domHandler']['resize'](_0x34e013,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x34e013,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x18cbf0=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x14ba22=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x18cbf0&&(_0x18cbf0=0x0),0x0>_0x14ba22&&(_0x14ba22=0x0),ig['domHandler']['resizeOffset'](_0x34e013,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x18cbf0,_0x14ba22));

}for(var _0x5846d6 in this['adsToResize'])_0x3c82ce=ig['domHandler']['getElementById']('#'+_0x5846d6),_0x34e013=ig['domHandler']['getElementById']('#'+_0x5846d6+'-Box'),_0x397952=(window['innerWidth']-this['adsToResize'][_0x5846d6]['box-width'])/0x2+'px',_0x18cbf0=(window['innerHeight']-this['adsToResize'][_0x5846d6]['box-height'])/0x2+'px',_0x3c82ce&&ig['domHandler']['css'](_0x3c82ce,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x34e013&&ig['domHandler']['css'](_0x34e013,{
'left':_0x397952,'top':_0x18cbf0
});
_0x3c82ce=ig['domHandler']['getElementById']('#canvas'),_0x34e013=ig['domHandler']['getOffsets'](_0x3c82ce),_0x3c82ce=_0x34e013['left'],_0x34e013=_0x34e013['top'],_0x397952=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x5846d6 in this['dynamicClickableEntityDivs'])_0x18cbf0=ig['domHandler']['getElementById']('#'+_0x5846d6),ig['domHandler']['css'](_0x18cbf0,{
'float':'left','position':'absolute','left':Math['floor'](_0x3c82ce+this['dynamicClickableEntityDivs'][_0x5846d6]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x34e013+this['dynamicClickableEntityDivs'][_0x5846d6]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x5846d6]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x5846d6]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x5846d6]['font-size']&&ig['domHandler']['css'](_0x18cbf0,{
'font-size':this['dynamicClickableEntityDivs'][_0x5846d6]['font-size']*_0x397952+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...'),this['resize'](),ig['ua']['mobile']&&this['resizeAds']();

},'resizeAds':function(){
for(var _0x576cb2 in this['adsToResize']){
var _0x5d3e90=ig['domHandler']['getElementById']('#'+_0x576cb2),_0x235916=ig['domHandler']['getElementById']('#'+_0x576cb2+'-Box'),_0x506e93=(window['innerWidth']-this['adsToResize'][_0x576cb2]['box-width'])/0x2+'px',_0x1227ad=(window['innerHeight']-this['adsToResize'][_0x576cb2]['box-height'])/0x2+'px';
_0x5d3e90&&ig['domHandler']['css'](_0x5d3e90,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x235916&&ig['domHandler']['css'](_0x235916,{
'left':_0x506e93,'top':_0x1227ad
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x53ccc3){
return _0x53ccc3['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x45d02a){
return _0x45d02a['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x15d5e0){
return _0x15d5e0['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x4c7723){
window['scrollTo'](0x0,0x1),_0x4c7723['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0xce0a7=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x38c7eb='ontouchstart'in document['documentElement'];
if(_0xce0a7&&_0x38c7eb){
var _0x725641=_0xce0a7=!0x1,_0x2add4b=0x0,_0x5489e6=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0xce0a7=!0x0);

}catch(_0x144a72){

}try{
if(_0xce0a7)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x3cf7ae){

}_0xce0a7=document['head']||document['body'],_0x38c7eb=document['createElement']('style'),_0x38c7eb['type']='text/css',_0x38c7eb['styleSheet']?_0x38c7eb['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x38c7eb['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0xce0a7['appendChild'](_0x38c7eb);
try{
addEventListener('test',null,{
get 'passive'(){
_0x725641=!0x0;

}
});

}catch(_0x5e48ac){

}document['addEventListener']('touchstart',function(_0x1052c3){
0x1===_0x1052c3['touches']['length']&&(_0x2add4b=_0x1052c3['touches'][0x0]['clientY'],_0x5489e6=0x0===window['pageYOffset']);

},!!_0x725641&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x15d4c0){
var _0x512022;
if(_0x512022=_0x5489e6){
_0x5489e6=!0x1,_0x512022=_0x15d4c0['touches'][0x0]['clientY'];
var _0x3fe0aa=_0x512022-_0x2add4b;
_0x512022=(_0x2add4b=_0x512022,0x0<_0x3fe0aa);

}if(_0x512022)return _0x15d4c0['preventDefault']();

},!!_0x725641&&{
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
},'run':function(_0x11f3e5,_0x4d4ecd){
if(this['apiAvailable'][_0x11f3e5])this['apiAvailable'][_0x11f3e5](_0x4d4ecd);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0xfe437){
this['debug']&&console['log']('play\x20sound\x20',_0xfe437);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x429b76){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x429b76?this['stayMuteFlag']=!0x0:_0x429b76&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x149030){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x149030?this['stayMuteFlag']=!0x1:_0x149030&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x52b93e,_0x8e871e){
this['parent'](_0x52b93e,_0x8e871e);
for(var _0x5d1ef7 in _0x52b93e)this['soundList'][_0x5d1ef7]=_0x5d1ef7,ig['music']['add'](_0x52b93e[_0x5d1ef7]['path']+'.*',_0x5d1ef7);
_0x8e871e&&_0x8e871e['loop']&&(ig['music']['loop']=_0x8e871e['loop']);

},'play':function(_0x52923d){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x52923d?ig['music']['play'](_0x52923d):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x587fc2){
console['log']('impactmusic:',_0x587fc2),ig['music']['volume']=0x0>_0x587fc2?0x0:isNaN(_0x587fc2)?0x1:0x1<_0x587fc2?0x1:_0x587fc2;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x4d11f3){
this['parent'](_0x4d11f3),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x13c2ff){
this['parent'](_0x13c2ff),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0xb440f8,_0x3fb1ea){
this['parent'](_0xb440f8,_0x3fb1ea);
for(var _0x1694de in _0xb440f8){
var _0x5bc9ec=new ig['Sound'](_0xb440f8[_0x1694de]['path']+'.*');
this['soundList'][_0x1694de]=_0x5bc9ec;

}
},'play':function(_0x2d742b){
this['stayMuteFlag']||('object'===typeof _0x2d742b?(console['log'](_0x2d742b+'\x20exists'),_0x2d742b['play']()):'string'===typeof _0x2d742b&&this['soundList'][_0x2d742b]['play']());

},'stop':function(_0x3eddd5){
this['parent'](_0x3eddd5),_0x3eddd5['stop']();

},'volume':function(_0x195f42){
ig['soundManager']['volume']=0x0>_0x195f42?0x0:isNaN(_0x195f42)?0x1:0x1<_0x195f42?0x1:_0x195f42;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x12c3f5){
this['parent'](_0x12c3f5),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x5da103){
this['parent'](_0x5da103),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x3b3335,_0x1c37ee){
this['parent'](_0x3b3335,_0x1c37ee);
for(var _0x42dd78 in _0x3b3335){
var _0x4452e1=_0x3b3335[_0x42dd78]['path'],_0x4452e1=new Howl({
'src':[_0x4452e1+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x4452e1+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x42dd78]=_0x4452e1;

}
},'play':function(_0x46afe9){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x46afe9?_0x46afe9['play']():'string'===typeof _0x46afe9&&this['soundList'][_0x46afe9]['play']());

},'stop':function(_0x3da89a){
this['parent'](_0x3da89a),'object'===typeof _0x3da89a?_0x3da89a['stop']():'string'===typeof _0x3da89a&&this['soundList'][_0x3da89a]['stop']();

},'volume':function(_0x39d1ce){
for(var _0x665aac in this['soundList']){
if(0x0>_0x39d1ce){
this['soundList'][_0x665aac]['volume'](0x0);
break;

}isNaN(_0x39d1ce)?this['soundList'][_0x665aac]['volume'](0x1):0x1<_0x39d1ce?this['soundList'][_0x665aac]['volume'](0x1):this['soundList'][_0x665aac]['volume'](_0x39d1ce);

}
},'getVolume':function(){
for(var _0x5afc7c in this['soundList'])return this['soundList'][_0x5afc7c]['volume']();

},'mute':function(_0x2c4bef){
this['parent'](_0x2c4bef),Howler['mute'](!0x0);

},'unmute':function(_0x58e4b2){
this['parent'](_0x58e4b2),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x1eee90,_0x32d861){
this['parent'](_0x1eee90,_0x32d861);
for(var _0x2e3711 in _0x1eee90){
var _0x1f0ddb=_0x1eee90[_0x2e3711]['path'],_0x1f0ddb=new Howl({
'src':[_0x1f0ddb+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x1f0ddb+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x2e3711]=_0x1f0ddb;

}
},'play':function(_0x582d8d){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x582d8d)this['bgmPlaying']=!0x0,_0x582d8d['play']();
else{
if('string'===typeof _0x582d8d)this['bgmPlaying']=!0x0,this['soundList'][_0x582d8d]['play']();
else for(var _0x47dbe2 in this['soundList']){
this['soundList'][_0x47dbe2]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x420bcd){
this['parent'](_0x420bcd);
if(this['bgmPlaying']){
for(var _0x5e6203 in this['soundList'])this['soundList'][_0x5e6203]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x117370){
console['log']('howler',_0x117370);
for(var _0x130782 in this['soundList']){
if(0x0>_0x117370){
this['soundList'][_0x130782]['volume'](0x0);
break;

}isNaN(_0x117370)?this['soundList'][_0x130782]['volume'](0x1):0x1<_0x117370?this['soundList'][_0x130782]['volume'](0x1):this['soundList'][_0x130782]['volume'](_0x117370);

}
},'getVolume':function(){
for(var _0x1d5d85 in this['soundList'])return this['soundList'][_0x1d5d85]['volume']();

},'mute':function(_0x329631){
this['parent'](_0x329631),Howler['mute'](!0x0);

},'unmute':function(_0x405403){
this['parent'](_0x405403),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x566be5,_0x1c7c6c){
this['parent'](_0x566be5,_0x1c7c6c);
for(var _0x5bc6ef in _0x566be5){
this['soundList'][_0x5bc6ef]=_0x5bc6ef;
var _0x4a7d00=_0x566be5[_0x5bc6ef]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x4a7d00+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x4a7d00+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x566be5[_0x5bc6ef]['startMp3'],'end':_0x566be5[_0x5bc6ef]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x152dc8){
console['log']('jukebox:',_0x152dc8),0x0>=_0x152dc8?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x152dc8)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x152dc8?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x152dc8);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x969a6d){
this['parent'](_0x969a6d),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x1faf9c){
this['parent'](_0x1faf9c),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x4215b4){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x32bb60){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x46c125){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x4215b4));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x4215b4,this['initWebAudio'](_0x4215b4));

},'initWebAudio':function(_0x4e7f35){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0xc8a64c='start',_0x5f20e5='stop',_0x43ea77=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x43ea77['start']&&(_0xc8a64c='noteOn'),this['webaudio']['compatibility']['start']=_0xc8a64c,'function'!==typeof _0x43ea77['stop']&&(_0x5f20e5='noteOff'),this['webaudio']['compatibility']['stop']=_0x5f20e5;
for(var _0x3a4ea6 in _0x4e7f35){
this['soundList'][_0x3a4ea6]=_0x3a4ea6;
var _0x5f20e5=_0x4e7f35[_0x3a4ea6]['path'],_0xc8a64c=_0x5f20e5+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x164478=_0x5f20e5+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x164478=_0xc8a64c):(_0x5f20e5=navigator['userAgent']['toLowerCase'](),-0x1!=_0x5f20e5['indexOf']('safari')&&-0x1>=_0x5f20e5['indexOf']('chrome')&&(_0x164478=_0xc8a64c),_0x5f20e5['indexOf']('win64')&&(_0x164478=_0xc8a64c));
var _0x206404=new XMLHttpRequest();
_0x206404['open']('GET',_0x164478,!0x0),_0x206404['responseType']='arraybuffer',_0x206404['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x206404['response'],function(_0x16a4c0){
this['webaudio']['buffer']=_0x16a4c0,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x164478+'\x22.');

});

}['bind'](this),_0x206404['send']();
if(0x4==_0x206404['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x1139d2){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x4e7f35));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x17dcf9=function(){
var _0x4e4ddc=webaudio['context'],_0x30e751=_0x4e4ddc['createBuffer'](0x1,0x1,0x5622),_0x4dada8=_0x4e4ddc['createBufferSource']();
_0x4dada8['buffer']=_0x30e751,_0x4dada8['connect'](_0x4e4ddc['destination']),'undefined'===typeof _0x4dada8['start']?_0x4dada8['noteOn'](0x0):_0x4dada8['start'](0x0),setTimeout(function(){
(_0x4dada8['playbackState']===_0x4dada8['PLAYING_STATE']||_0x4dada8['playbackState']===_0x4dada8['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x17dcf9,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x17dcf9,!0x1);

}
},'initHTML5Audio':function(_0x34e999){
if(this['useHTML5Audio']&&this['audio']){
var _0x25880a=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x25880a['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x25880a['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x25880a['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x25880a['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x25880a['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x25880a['canPlayType']('audio/x-m4a;
')||_0x25880a['canPlayType']('audio/m4a;
')||_0x25880a['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x25880a['canPlayType']('audio/x-mp4;
')||_0x25880a['canPlayType']('audio/mp4;
')||_0x25880a['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x25880a['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x9145a6 in _0x34e999){
this['soundList'][_0x9145a6]=_0x9145a6;
var _0x2ea51d=_0x34e999[_0x9145a6]['path'],_0x25880a=_0x2ea51d+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x2ea51d=_0x2ea51d+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x466671=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x466671=_0x25880a:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x466671=_0x2ea51d);
if(_0x466671){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x466671=_0x2ea51d):(_0x34e999=navigator['userAgent']['toLowerCase'](),-0x1!=_0x34e999['indexOf']('safari')&&-0x1>=_0x34e999['indexOf']('chrome')&&(_0x466671=_0x2ea51d)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x466671,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x466671,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x2d6091=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x2d6091,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x2d6091,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x2a2d48,_0x4e1aaa){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x4e1aaa&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x1af8d9='start',_0x1efd52='stop',_0xe0fe46=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0xe0fe46['start']&&(_0x1af8d9='noteOn'),this['webaudio']['compatibility']['start']=_0x1af8d9,'function'!==typeof _0xe0fe46['stop']&&(_0x1efd52='noteOff'),this['webaudio']['compatibility']['stop']=_0x1efd52,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x1e4ac7){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x2a2d48||isNaN(_0x2a2d48))_0x2a2d48=0x0,this['pausedTime']&&(_0x2a2d48=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x2a2d48,this['webaudio']['buffer']['duration']-_0x2a2d48),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x2a2d48));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x2a2d48);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x3a59c8=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x2a2d48)&&(_0x2a2d48=0x0,this['pausedTime']&&(_0x2a2d48=this['pausedTime'])),_0x1af8d9=this['_duration']-_0x2a2d48,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x26338e=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x26338e;

}this['play']();

}['bind'](this),0x3e8*_0x1af8d9+this['playDelay']),0x4===_0x3a59c8['readyState']||!_0x3a59c8['readyState']&&navigator['isCocoonJS'])_0x3a59c8['readyState']=0x4,_0x3a59c8['currentTime']=_0x2a2d48,_0x3a59c8['muted']=this['muteFlag']||_0x3a59c8['muted'],_0x3a59c8['volume']=this['_volume'],setTimeout(function(){
_0x3a59c8['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x11351d=function(){
typeof('function'==this['play'])&&(this['play'](),_0x3a59c8['removeEventListener']('canplaythrough',_0x11351d,!0x1));

}['bind'](this);
_0x3a59c8['addEventListener']('canplaythrough',_0x11351d,!0x1);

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
var _0x1d5f45=this['audio'];
0x4==_0x1d5f45['readyState']&&(this['pausedTime']=_0x1d5f45['currentTime'],_0x1d5f45['currentTime']=0x0,_0x1d5f45['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x241445){
if(isNaN(_0x241445)||null==_0x241445)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x241445,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x1dc0e7){
this['parent'](_0x1dc0e7),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x102256){
this['parent'](_0x102256),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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
},'click':{
'path':'media/audio/play/click'
},'move':{
'path':'media/audio/play/tile-move'
},'merging':{
'path':'media/audio/play/tile-merge'
},'gameover':{
'path':'media/audio/play/gameover'
}
},'bgm':{
'background':{
'path':'media/audio/puzzle-game','startOgg':0x0,'endOgg':21.463,'startMp3':0x0,'endMp3':21.463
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

},'muteSFX':function(_0x3bd50a){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x3bd50a);

},'muteBGM':function(_0x4801bf){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x4801bf);

},'unmuteSFX':function(_0x4a13a){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x4a13a);

},'unmuteBGM':function(_0x26a3be){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x26a3be);

},'muteAll':function(_0x5b8d46){
this['muteSFX'](_0x5b8d46),this['muteBGM'](_0x5b8d46);

},'unmuteAll':function(_0x350fc2){
this['unlockWebAudio'](),this['unmuteSFX'](_0x350fc2),this['unmuteBGM'](_0x350fc2);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x49b4ef;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x5df8ea=this['bgmPlayer']['jukeboxPlayer'];
if(_0x5df8ea){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x49b4ef=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x30ea26=0.1;
ig['ua']['mobile']&&(_0x30ea26=0.115,ig['ua']['android']&&(_0x30ea26=0.45,_0x49b4ef&&(_0x30ea26=0.3))),_0x5df8ea['settings']['spritemap']['music']&&(_0x49b4ef=_0x5df8ea['settings']['spritemap']['music']['end']-_0x30ea26,_0x5df8ea['getCurrentTime']()>=_0x49b4ef&&(_0x49b4ef=_0x5df8ea['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x5df8ea['play'](_0x49b4ef,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x30ea26)):_0x5df8ea['setCurrentTime'](_0x49b4ef)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x49b4ef=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x30ea26=0.1,ig['ua']['mobile']&&(_0x30ea26=0.115,ig['ua']['android']&&(_0x30ea26=0.45,_0x49b4ef&&(_0x30ea26=0.3))),_0x5df8ea=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x5df8ea=0.05),ig['music']['currentTrack']&&(_0x49b4ef=ig['music']['currentTrack']['duration']-_0x30ea26,ig['music']['currentTrack']['currentTime']>=_0x49b4ef&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x5df8ea,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x30ea26)):ig['music']['currentTrack']['currentTime']=_0x5df8ea)));

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.visibility-handler')['requires']('plugins.audio.sound-handler')['defines'](function(){
ig['VisibilityHandler']=ig['Class']['extend']({
'version':'1.1.2','config':{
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
var _0x436df8=null;
return this['browserPrefixes']['forEach'](function(_0x38d47d){
if(this['getHiddenPropertyName'](_0x38d47d)in document)return _0x436df8=_0x38d47d;

}['bind'](this)),_0x436df8;

},'getHiddenPropertyName':function(_0x23776b){
return _0x23776b?_0x23776b+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x960b0a){
return(_0x960b0a?_0x960b0a:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x446ba3){
return _0x446ba3?_0x446ba3+'VisibilityState':'visibilityState';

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

},'focus':function(_0x5ddf60){
window['focus']&&_0x5ddf60&&(document['activeElement']&&'function'===typeof document['activeElement']['blur']&&document['activeElement']['blur'](),window['focus']());

},'handleDelayedEvent':function(_0x5d05ad){
if(!this['hasView']()||'pause'===_0x5d05ad['type']||'pageHide'===_0x5d05ad['type']||'blur'===_0x5d05ad['type']||'focusout'===_0x5d05ad['type']){
if('blur'===_0x5d05ad['type']||'focusout'===_0x5d05ad['type']){
var _0x4dee7d=_0x5d05ad['path']||_0x5d05ad['composedPath']&&_0x5d05ad['composedPath']();
if(_0x4dee7d&&0x2<_0x4dee7d['length']||_0x5d05ad['srcElement']&&('INPUT'===_0x5d05ad['srcElement']['tagName']||'TEXTAREA'===_0x5d05ad['srcElement']['tagName']))return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x5d05ad);

}if('focus'===_0x5d05ad['type']||'focusin'===_0x5d05ad['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x5d05ad);

},'startDelayedEventHandler':function(_0x34074b){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x1d89d3){
this['handleDelayedEvent'](_0x1d89d3);

}['bind'](this,_0x34074b),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x34074b):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x2b6134){
this['handleDelayedEvent'](_0x2b6134);

}['bind'](this,_0x34074b),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x34074b):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x404ce9){
this['handleDelayedEvent'](_0x404ce9);

}['bind'](this,_0x34074b),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x34074b);

},'onChange':function(_0x235109){
this['startDelayedEventHandler'](_0x235109);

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

},'isSet':function(_0x22a59f){
return null!==this['get'](_0x22a59f);

},'initUnset':function(_0x5d46e5,_0x3536df){
null===this['get'](_0x5d46e5)&&this['set'](_0x5d46e5,_0x3536df);

},'get':function(_0x323fa9){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x323fa9));

}catch(_0x4266e4){
return window['localStorage']['getItem'](_0x323fa9);

}
},'getInt':function(_0x35404e){
return~~this['get'](_0x35404e);

},'getFloat':function(_0x2cdb8f){
return parseFloat(this['get'](_0x2cdb8f));

},'getBool':function(_0x3682c7){
return!!this['get'](_0x3682c7);

},'key':function(_0x4b07ce){
return this['isCapable']()?window['localStorage']['key'](_0x4b07ce):null;

},'set':function(_0x2ceb3c,_0x4a4d14){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x2ceb3c,JSON['stringify'](_0x4a4d14));

}catch(_0x59e2a0){
console['log'](_0x59e2a0);

}
},'setHighest':function(_0x892a0b,_0xf255dd){
_0xf255dd>this['getFloat'](_0x892a0b)&&this['set'](_0x892a0b,_0xf255dd);

},'remove':function(_0x23e4fd){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x23e4fd);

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
for(var _0xec0d89 in this['bindings']){
this[_0xec0d89]=_0xec0d89;
for(var _0x1418c8=0x0;
_0x1418c8<this['bindings'][_0xec0d89]['length'];
_0x1418c8++)ig['input']['bind'](this['bindings'][_0xec0d89][_0x1418c8],_0xec0d89);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
var _0x526aa4=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']);
return this['pos']['set'](ig['input']['mouse']['x']*_0x526aa4/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']*_0x526aa4/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos']['clone']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'PREVENT_PAGE_SCROLLING_OVER_IFRAME':[ig['KEY']['UP_ARROW'],ig['KEY']['DOWN_ARROW'],ig['KEY']['LEFT_ARROW'],ig['KEY']['RIGHT_ARROW'],ig['KEY']['PAGE_UP'],ig['KEY']['PAGE_DOWN']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'moveup':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'movedown':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW']]
},'init':function(){
for(var _0x1ba731 in this['bindings']){
this[_0x1ba731]=_0x1ba731;
for(var _0x56ccda=0x0;
_0x56ccda<this['bindings'][_0x1ba731]['length'];
_0x56ccda++)ig['input']['bind'](this['bindings'][_0x1ba731][_0x56ccda],_0x1ba731);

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
var _0x43ed1e=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x43ed1e&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x43ed1e;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x2a55a2){
return'object'==typeof _0x2a55a2?_0x2a55a2['pressed']:0x1==_0x2a55a2;

},'buttonDown':function(_0x62179d){
if(_0x62179d=this['bindings'][_0x62179d])this['states'][_0x62179d]=!0x0,this['downLocks'][_0x62179d]||(this['presses'][_0x62179d]=!0x0,this['downLocks'][_0x62179d]=!0x0);

},'buttonUp':function(_0x25089a){
if((_0x25089a=this['bindings'][_0x25089a])&&this['downLocks'][_0x25089a]&&!this['upLocks'][_0x25089a])this['states'][_0x25089a]=!0x1,this['releases'][_0x25089a]=!0x0,this['upLocks'][_0x25089a]=!0x0;

},'clearPressed':function(){
for(var _0x2bbed8 in this['releases'])this['states'][_0x2bbed8]=!0x1,this['downLocks'][_0x2bbed8]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x14a47e,_0x464a23){
this['bindings'][_0x14a47e]=_0x464a23;

},'unbind':function(_0x156879){
this['releases'][this['bindings'][_0x156879]]=!0x0,this['bindings'][_0x156879]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x4f0ee0){
return this['states'][_0x4f0ee0];

},'pressed':function(_0x42f00b){
return this['presses'][_0x42f00b];

},'released':function(_0x3afe0e){
return this['releases'][_0x3afe0e];

},'clamp':function(_0x491744,_0x425467,_0x77fb69){
return _0x491744<_0x425467?_0x425467:_0x491744>_0x77fb69?_0x77fb69:_0x491744;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x459f75 in this['bindings']){
for(var _0x486f78=!0x1,_0x40d0a9=0x0;
_0x40d0a9<this['list']['length'];
_0x40d0a9++){
var _0x4cc170=this['list'][_0x40d0a9];
if(_0x4cc170&&_0x4cc170['buttons']&&this['buttonPressed'](_0x4cc170['buttons'][_0x459f75])){
_0x486f78=!0x0;
break;

}
}_0x486f78?this['buttonDown'](_0x459f75):this['buttonUp'](_0x459f75);

}for(_0x40d0a9=0x0;
_0x40d0a9<this['list']['length'];
_0x40d0a9++)if((_0x4cc170=this['list'][_0x40d0a9])&&_0x4cc170['axes']){
_0x459f75=_0x4cc170['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x486f78=_0x4cc170['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x17d660=_0x4cc170['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x4cc170=_0x4cc170['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x459f75)?0x0:_0x459f75,this['leftStick']['y']+=isNaN(_0x486f78)?0x0:_0x486f78,this['rightStick']['x']+=isNaN(_0x17d660)?0x0:_0x17d660,this['rightStick']['y']+=isNaN(_0x4cc170)?0x0:_0x4cc170;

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
for(var _0x70ca55 in this['bindings'])for(var _0xbfe122=0x0;
_0xbfe122<this['bindings'][_0x70ca55]['length'];
_0xbfe122++)ig['gamepadInput']['bind'](this['bindings'][_0x70ca55][_0xbfe122],_0x70ca55);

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
for(var _0x1e6156=[],_0x3df4f9=0x0;
_0x3df4f9<ig['multitouchInput']['touches']['length'];
_0x3df4f9++){
var _0x250514=ig['multitouchInput']['touches'][_0x3df4f9];
_0x1e6156['push']({
'x':_0x250514['x'],'y':_0x250514['y']
});

}return _0x1e6156;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x4e9683){
if(ig['ua']['touchDevice']){
var _0x3a3776=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3ce299=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x3a3776=ig['system']['scale']*(_0x3a3776/ ig['system']['realWidth']),_0x3ce299=ig['system']['scale']*(_0x3ce299/ ig['system']['realHeight']);
if(_0x4e9683['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x4e9683['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x2d47a3={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2d47a3=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x168de0=0x0;
_0x168de0<_0x4e9683['touches']['length'];
_0x168de0++){
var _0xab74a8=_0x4e9683['touches'][_0x168de0];
_0xab74a8&&this['touches']['push']({
'x':(_0xab74a8['clientX']-_0x2d47a3['left'])/_0x3a3776,'y':(_0xab74a8['clientY']-_0x2d47a3['top'])/_0x3ce299
});

}
}else this['windowMove'](_0x4e9683);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4548f5){

}
},'touchdown':function(_0x3e60bd){
var _0x9ab415=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x20e2e1=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x9ab415=ig['system']['scale']*(_0x9ab415/ ig['system']['realWidth']),_0x20e2e1=ig['system']['scale']*(_0x20e2e1/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x3e60bd);
else{
if(ig['ua']['touchDevice']&&_0x3e60bd['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x3e60bd['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x42b71f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x42b71f=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3bd4f6=0x0;
_0x3bd4f6<_0x3e60bd['touches']['length'];
_0x3bd4f6++){
var _0x440d55=_0x3e60bd['touches'][_0x3bd4f6];
_0x440d55&&this['touches']['push']({
'x':(_0x440d55['clientX']-_0x42b71f['left'])/_0x9ab415,'y':(_0x440d55['clientY']-_0x42b71f['top'])/_0x20e2e1
});

}
}
}
},'touchup':function(_0x2bcfb2){
var _0x4bd797=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x4bd797=ig['system']['scale']*(_0x4bd797/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x2bcfb2);
else{
this['lastEventUp']=_0x2bcfb2;
var _0x58a4e8={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x58a4e8=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x2bcfb2=(_0x2bcfb2['changedTouches'][0x0]['clientX']-_0x58a4e8['left'])/_0x4bd797;
for(_0x4bd797=0x0;
_0x4bd797<this['touches']['length'];
_0x4bd797++)this['touches'][_0x4bd797]['x']>=_0x2bcfb2-0x28&&this['touches'][_0x4bd797]['x']<=_0x2bcfb2+0x28&&this['touches']['splice'](_0x4bd797,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x15475f){

}
},'windowKeyDown':function(_0x57cf53){
var _0x2827ab=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x20d90d=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2827ab=ig['system']['scale']*(_0x2827ab/ ig['system']['realWidth']),_0x20d90d=ig['system']['scale']*(_0x20d90d/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x6b95b0={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x6b95b0=ig['system']['canvas']['getBoundingClientRect']()),_0x57cf53=_0x57cf53['changedTouches']?_0x57cf53['changedTouches']:[_0x57cf53];
for(var _0x58aae9=0x0;
_0x58aae9<_0x57cf53['length'];
++_0x58aae9){
for(var _0x388109=_0x57cf53[_0x58aae9],_0x55a343='undefined'!=typeof _0x388109['identifier']?_0x388109['identifier']:'undefined'!=typeof _0x388109['pointerId']?_0x388109['pointerId']:0x1,_0x3e9724=(_0x388109['clientX']-_0x6b95b0['left'])/_0x2827ab,_0x388109=(_0x388109['clientY']-_0x6b95b0['top'])/_0x20d90d,_0x313624=0x0;
_0x313624<this['touches']['length'];
++_0x313624)this['touches'][_0x313624]['identifier']==_0x55a343&&this['touches']['splice'](_0x313624,0x1);
this['touches']['push']({
'x':_0x3e9724,'y':_0x388109,'identifier':_0x55a343
});

}for(_0x2827ab=0x0;
_0x2827ab<this['touches']['length'];
_0x2827ab++);

}
},'windowKeyUp':function(_0x2a2e05){
_0x2a2e05='undefined'!=typeof _0x2a2e05['identifier']?_0x2a2e05['identifier']:'undefined'!=typeof _0x2a2e05['pointerId']?_0x2a2e05['pointerId']:0x1;
for(var _0x505a83=0x0;
_0x505a83<this['touches']['length'];
++_0x505a83)this['touches'][_0x505a83]['identifier']==_0x2a2e05&&this['touches']['splice'](_0x505a83,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x45bdea){

}
},'windowMove':function(_0x18f554){
var _0x4207c8=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5454e5=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4207c8=ig['system']['scale']*(_0x4207c8/ ig['system']['realWidth']),_0x5454e5=ig['system']['scale']*(_0x5454e5/ ig['system']['realHeight']),_0x4c42ab={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4c42ab=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x1fa6de='undefined'!=typeof _0x18f554['identifier']?_0x18f554['identifier']:'undefined'!=typeof _0x18f554['pointerId']?_0x18f554['pointerId']:0x1,_0x5bb2a3=0x0;
_0x5bb2a3<this['touches']['length'];
++_0x5bb2a3)if(this['touches'][_0x5bb2a3]['identifier']==_0x1fa6de){
var _0x599818=(_0x18f554['clientY']-_0x4c42ab['top'])/_0x5454e5;
this['touches'][_0x5bb2a3]['x']=(_0x18f554['clientX']-_0x4c42ab['left'])/_0x4207c8,this['touches'][_0x5bb2a3]['y']=_0x599818;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x16e5f2){

}
},'clear':function(){
for(var _0x4df31c=0x0;
_0x4df31c<this['released']['length'];
++_0x4df31c)this['released'][_0x4df31c]&&(this['released']['splice'](_0x4df31c,0x1),_0x4df31c--);

},'pollMultitouch':function(_0x2de3d5){
!this['multitouchCapable']&&0x1<_0x2de3d5&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x3e2c60,_0x41b794){
for(var _0x1c0f47=0x0;
_0x1c0f47<_0x41b794['length'];
_0x1c0f47++)for(var _0xe3f8b8=0x0;
_0xe3f8b8<_0x3e2c60['length'];
_0xe3f8b8++)_0x3e2c60[_0xe3f8b8]['identifier']===_0x41b794[_0x1c0f47]['identifier']&&(_0x3e2c60['splice'](_0xe3f8b8,0x1),_0xe3f8b8--);

},'updateSizeProperties':function(){
var _0x593bcb=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2ebc7b=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x593bcb/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x2ebc7b/ ig['system']['realHeight']);

},'upgrade':function(_0x38281b,_0x534cc2,_0x3e374e){
var _0x163fed={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x163fed=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x437595=(_0x3e374e['clientX']-_0x163fed['left'])/this['scaleX'],_0x163fed=(_0x3e374e['clientY']-_0x163fed['top'])/this['scaleY'],_0xee224a=0x0;
_0xee224a<_0x38281b['length'];
_0xee224a++)if(void 0x0!==typeof _0x38281b[_0xee224a]['identifier']&&void 0x0!==typeof _0x3e374e['identifier']&&_0x3e374e['identifier']===_0x38281b[_0xee224a]['identifier']){
_0x38281b['splice'](_0xee224a,0x1),_0x534cc2['push']({
'identifier':_0x3e374e['identifier'],'x':_0x437595,'y':_0x163fed
});
break;

}
},'updateArray':function(_0x49266f,_0x26306d){
var _0x7f0630={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x7f0630=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x5c9ecd=(_0x26306d['clientX']-_0x7f0630['left'])/this['scaleX'],_0x7f0630=(_0x26306d['clientY']-_0x7f0630['top'])/this['scaleY'],_0x1c2011=0x0;
_0x1c2011<_0x49266f['length'];
_0x1c2011++)if(void 0x0!==typeof _0x49266f[_0x1c2011]['identifier']&&void 0x0!==typeof _0x26306d['identifier']&&_0x26306d['identifier']===_0x49266f[_0x1c2011]['identifier']){
_0x49266f[_0x1c2011]['x']=_0x5c9ecd,_0x49266f[_0x1c2011]['y']=_0x7f0630;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x39797b,_0x2d2919){
null===this['get'](_0x39797b)&&this['set'](_0x39797b,_0x2d2919);

},'set':function(_0x697423,_0xa3e747){
this['tempData'][_0x697423]=JSON['stringify'](_0xa3e747);

},'setHighest':function(_0x5cd8b6,_0x316d64){
_0x316d64>this['getFloat'](_0x5cd8b6)&&this['set'](_0x5cd8b6,_0x316d64);

},'get':function(_0x212f3f){
return'undefined'==typeof this['tempData'][_0x212f3f]?null:JSON['parse'](this['tempData'][_0x212f3f]);

},'getInt':function(_0x1b33f0){
return~~this['get'](_0x1b33f0);

},'getFloat':function(_0x3ed3fa){
return parseFloat(this['get'](_0x3ed3fa));

},'getBool':function(_0x3e25ce){
return!!this['get'](_0x3e25ce);

},'isSet':function(_0x2c16b7){
return null!==this['get'](_0x2c16b7);

},'remove':function(_0x5cf090){
delete this['tempData'][_0x5cf090];

},'clear':function(){
this['tempData']={

};

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.io-manager')['requires']('plugins.io.storage','plugins.io.mouse','plugins.io.keyboard','plugins.io.gamepad','plugins.io.multitouch','plugins.io.multitouch-input','plugins.io.gamepad-input','plugins.io.fake-storage')['defines'](function(){
IoManager=ig['Class']['extend']({
'version':'1.0.0','storage':null,'localStorageSupport':!0x1,'mouse':null,'keyboard':null,'multitouch':null,'gamepad':null,'init':function(){
ig['multitouchInput']=new ig['MultitouchInput'](),ig['gamepadInput']=new ig['GamepadInput'](),this['unbindAll'](),this['initStorage'](),this['initMouse'](),this['initKeyboard'](),this['initMultitouch']();

},'unbindAll':function(){
ig['input']['unbindAll'](),ig['gamepadInput']['unbindAll']();

},'initStorage':function(){
try{
window['localStorage']['setItem']('test','test'),window['localStorage']['removeItem']('test'),this['storage']=new ig['Storage']();

}catch(_0x19ae4c){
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

},'press':function(_0x534f90){
return ig['input']['pressed'](_0x534f90)||this['gamepad']&&this['gamepad']['press'](_0x534f90)?!0x0:!0x1;

},'held':function(_0x391cc1){
return ig['input']['state'](_0x391cc1)||this['gamepad']&&this['gamepad']['state'](_0x391cc1)?!0x0:!0x1;

},'release':function(_0x39d34e){
return ig['input']['released'](_0x39d34e)||this['gamepad']&&this['gamepad']['released'](_0x39d34e)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x46a26a,_0x4e67d7,_0x1cfb4b,_0xadd483,_0x26608b){
return _0x46a26a['x']>_0x4e67d7+_0xadd483||_0x46a26a['x']<_0x4e67d7||_0x46a26a['y']>_0x1cfb4b+_0x26608b||_0x46a26a['y']<_0x1cfb4b?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x5611fc){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x5f4f4b){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x5f4f4b):null;

},'storageGet':function(_0x314ad5){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x314ad5):null;

},'storageSet':function(_0xdb2141,_0x7668f2){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0xdb2141,_0x7668f2):null;

},'assert':function(_0x123a40,_0x5dbfea,_0x224723){
if(_0x5dbfea!==_0x224723)throw'actualValue:'+_0x5dbfea+'\x20not\x20equal\x20to\x20testValue:'+_0x224723+'\x20at\x20'+_0x123a40;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.storage-manager')['requires']('impact.game','plugins.io.io-manager')['defines'](function(){
ig['Game']['prototype']['name']='MJS-Game',ig['Game']['prototype']['version']='1.0.0',ig['Game']['prototype']['sessionData']={

},ig['Game']['prototype']['initData']=function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x64
};

},ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

},ig['Game']['prototype']['loadAll']=function(){
var _0x5a6f79=this['storage']['get'](this['storageName']);
if(null===_0x5a6f79||'undefined'===typeof _0x5a6f79)_0x5a6f79=this['initData']();
for(var _0x4bdfab in _0x5a6f79)this['sessionData'][_0x4bdfab]=_0x5a6f79[_0x4bdfab];
this['storage']['set'](this['storageName'],_0x5a6f79);

},ig['Game']['prototype']['saveAll']=function(){
var _0x361481=this['storage']['get'](this['storageName']),_0x1a0a5a;
for(_0x1a0a5a in _0x361481)_0x361481[_0x1a0a5a]=this['sessionData'][_0x1a0a5a];
this['storage']['set'](this['storageName'],_0x361481);

},ig['Game']['prototype']['load']=function(_0x4df813){
return this['storage']['get'](this['storageName'])[_0x4df813];

},ig['Game']['prototype']['save']=function(_0xe21ced,_0x4128d0){
var _0x369ca5=this['storage']['get'](this['storageName']);
_0x369ca5[_0xe21ced]=_0x4128d0,this['storage']['set'](this['storageName'],_0x369ca5);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','splashDesktop':new ig['Image']('media/graphics/sprites/bg2.png'),'splashMobile':new ig['Image']('media/graphics/sprites/bg2.png'),'loadingBg':new ig['Image']('media/graphics/sprites/loading-bg.png'),'loadingFill':new ig['Image']('media/graphics/sprites/loading.png'),'customAnim':new ig['AnimationSheet']('media/graphics/splash/loading/anim.png',0x100,0xa0),'init':function(_0x4dde5b,_0x219e9f){
this['parent'](_0x4dde5b,_0x219e9f),this['setupCustomAnimation'](),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['_endParent']=this['parent'],this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass']);

}['bind'](this)):(this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass'])),this['draw']();

},'tapToStartDiv':function(_0x2b8b74){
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
\x20font-family:\x20bahnschrift;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>',(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x10f4d7){
console['log'](_0x10f4d7);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x2b8b74&&_0x2b8b74();

});

}
},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'],this['animWidth']=this['customAnim']['width'],this['customAnim']=new ig['Animation'](this['customAnim'],0.025,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]);

},'animate':function(){
ig['Timer']['step']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x4fa622=ig['system']['scale'];
ig['ua']['mobile']?this['splashMobile']['draw'](ig['system']['width']/0x2-this['splashDesktop']['width']/0x2,ig['system']['height']/0x2-this['splashDesktop']['height']/0x2):this['splashDesktop']['draw'](ig['system']['width']/0x2-this['splashDesktop']['width']/0x2,ig['system']['height']/0x2-this['splashDesktop']['height']/0x2),this['splashDesktop']['draw'](ig['system']['width']/0x2-0x2*(this['splashDesktop']['width']/0x2),ig['system']['height']/0x2-this['splashDesktop']['height']/0x2),this['splashDesktop']['draw'](ig['system']['width']/0x2+this['splashDesktop']['width']/0x2,ig['system']['height']/0x2-this['splashDesktop']['height']/0x2),ig['system']['context']['drawImage'](this['loadingBg']['data'],0x0,0x0,this['loadingBg']['width'],this['loadingBg']['height'],ig['system']['width']/0x2-this['loadingBg']['width']/0x2,0.67*ig['system']['height'],this['loadingBg']['width']*_0x4fa622,this['loadingBg']['height']*_0x4fa622),ig['system']['context']['drawImage'](this['loadingFill']['data'],0x0,0x0,this['loadingFill']['width'],this['loadingFill']['height'],ig['system']['width']/0x2-this['loadingFill']['width']/0x2,0.67*ig['system']['height'],this['loadingFill']['width']*_0x4fa622*this['_drawStatus'],this['loadingFill']['height']*_0x4fa622),this['animate'](),ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['font']='16px\x20bahnschrift';
var _0x4fa622=_STRINGS['Splash']['Loading'],_0x3c6389,_0x4f4358;
ig['system']['context']['measureText'](_0x4fa622),ig['system']['context']['font']='bold\x2014px\x20bahnschrift',ig['system']['context']['fillStyle']='#926E76',_0x4fa622=_STRINGS['Splash']['Loading'],_0x3c6389=ig['system']['width']/0x2-1.5*ig['system']['context']['measureText'](_0x4fa622)['width'],_0x4f4358=0.6*ig['system']['height'],ig['system']['context']['font']='50px\x20bahnschrift',ig['system']['context']['fillText'](_0x4fa622,_0x3c6389,_0x4f4358),_0x4fa622=_STRINGS['Splash']['LogoLine2'],ig['system']['context']['measureText'](_0x4fa622),this['drawVersion']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x51cbc2=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x51cbc2['save'](),_0x51cbc2['textBaseline']='bottom',_0x51cbc2['textAlign']='left',_0x51cbc2['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x51cbc2['fillStyle']=fillStyle||'#ffffff',_0x51cbc2['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x51cbc2['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x2921df){
for(var _0xc168e=0x0;
_0xc168e<this['length'];
++_0xc168e)if(this[_0xc168e]===_0x2921df)return _0xc168e;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x586f49=[],_0x3ad7fc=0x0;
_0x3ad7fc<this['tweens']['length'];
_0x3ad7fc++)this['tweens'][_0x3ad7fc]['update'](),this['tweens'][_0x3ad7fc]['complete']||_0x586f49['push'](this['tweens'][_0x3ad7fc]);
this['tweens']=_0x586f49;

}
},ig['Entity']['prototype']['tween']=function(_0x161791,_0x2cbf30,_0x3a6bf0){
return _0x161791=new ig['Tween'](this,_0x161791,_0x2cbf30,_0x3a6bf0),this['tweens']['push'](_0x161791),_0x161791;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x1274f0=0x0;
_0x1274f0<this['tweens']['length'];
_0x1274f0++)this['tweens'][_0x1274f0]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x4196f8=0x0;
_0x4196f8<this['tweens']['length'];
_0x4196f8++)this['tweens'][_0x4196f8]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x4cdac9){
for(var _0x5f0fd2=0x0;
_0x5f0fd2<this['tweens']['length'];
_0x5f0fd2++)this['tweens'][_0x5f0fd2]['stop'](_0x4cdac9);

},ig['Tween']=function(_0x258205,_0x155dfb,_0x53d950,_0x426a19){
var _0x498afe={

},_0x269cbe={

},_0x46a99f={

},_0x2a2823=0x0,_0x5afc8b=!0x1,_0x11b5bd=!0x1,_0x108602=!0x1;
this['duration']=_0x53d950,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x426a19),this['loopNum']=this['loopCount'],this['chain']=function(_0x14a6bb){
_0x108602=_0x14a6bb;

},this['initEnd']=function(_0x1c3404,_0x306c4f,_0x26b9f0){
if('object'!==typeof _0x306c4f[_0x1c3404])_0x26b9f0[_0x1c3404]=_0x306c4f[_0x1c3404];
else{
for(subprop in _0x306c4f[_0x1c3404])_0x26b9f0[_0x1c3404]||(_0x26b9f0[_0x1c3404]={

}),this['initEnd'](subprop,_0x306c4f[_0x1c3404],_0x26b9f0[_0x1c3404]);

}
},this['initStart']=function(_0x30679c,_0x12253a,_0x47f632,_0x3103a0){
if('object'!==typeof _0x47f632[_0x30679c])'undefined'!==typeof _0x12253a[_0x30679c]&&(_0x3103a0[_0x30679c]=_0x47f632[_0x30679c]);
else{
for(subprop in _0x47f632[_0x30679c])_0x3103a0[_0x30679c]||(_0x3103a0[_0x30679c]={

}),'undefined'!==typeof _0x12253a[_0x30679c]&&this['initStart'](subprop,_0x12253a[_0x30679c],_0x47f632[_0x30679c],_0x3103a0[_0x30679c]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x2a2823=0x0,-0x1==_0x258205['tweens']['indexOf'](this)&&_0x258205['tweens']['push'](this),_0x11b5bd=!0x0,_0x5afc8b=new ig['Timer']();
for(var _0x375c3f in _0x155dfb)this['initEnd'](_0x375c3f,_0x155dfb,_0x269cbe);
for(_0x375c3f in _0x269cbe)this['initStart'](_0x375c3f,_0x269cbe,_0x258205,_0x498afe),this['initDelta'](_0x375c3f,_0x46a99f,_0x258205,_0x269cbe);

},this['initDelta']=function(_0x2adf27,_0x200b07,_0x219312,_0x142e61){
if('object'!==typeof _0x142e61[_0x2adf27])_0x200b07[_0x2adf27]=_0x142e61[_0x2adf27]-_0x219312[_0x2adf27];
else{
for(subprop in _0x142e61[_0x2adf27])_0x200b07[_0x2adf27]||(_0x200b07[_0x2adf27]={

}),this['initDelta'](subprop,_0x200b07[_0x2adf27],_0x219312[_0x2adf27],_0x142e61[_0x2adf27]);

}
},this['propUpdate']=function(_0x4f93c2,_0x35956e,_0x3d3b62,_0x543271,_0x28b0f0){
if('object'!==typeof _0x3d3b62[_0x4f93c2])_0x35956e[_0x4f93c2]='undefined'!=typeof _0x3d3b62[_0x4f93c2]?_0x3d3b62[_0x4f93c2]+_0x543271[_0x4f93c2]*_0x28b0f0:_0x35956e[_0x4f93c2];
else{
for(subprop in _0x3d3b62[_0x4f93c2])this['propUpdate'](subprop,_0x35956e[_0x4f93c2],_0x3d3b62[_0x4f93c2],_0x543271[_0x4f93c2],_0x28b0f0);

}
},this['propSet']=function(_0xad6c10,_0x115d08,_0x41e06d){
if('object'!==typeof _0x115d08[_0xad6c10])_0x41e06d[_0xad6c10]=_0x115d08[_0xad6c10];
else{
for(subprop in _0x115d08[_0xad6c10])_0x41e06d[_0xad6c10]||(_0x41e06d[_0xad6c10]={

}),this['propSet'](subprop,_0x115d08[_0xad6c10],_0x41e06d[_0xad6c10]);

}
},this['update']=function(){
if(!_0x11b5bd)return!0x1;
if(this['delay']){
if(_0x5afc8b['delta']()<this['delay'])return;
this['delay']=0x0,_0x5afc8b['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x4b56bb=(_0x5afc8b['delta']()+_0x2a2823)/this['duration'],_0x4b56bb=0x1<_0x4b56bb?0x1:_0x4b56bb,_0x2947f8=this['easing'](_0x4b56bb);
for(property in _0x46a99f)this['propUpdate'](property,_0x258205,_0x498afe,_0x46a99f,_0x2947f8);
if(0x1<=_0x4b56bb){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x108602&&_0x108602['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x498afe)this['propSet'](property,_0x498afe,_0x258205);
_0x2a2823=0x0,_0x5afc8b['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x4b56bb={

},_0x2947f8={

},ig['merge'](_0x4b56bb,_0x269cbe),ig['merge'](_0x2947f8,_0x498afe),ig['merge'](_0x498afe,_0x4b56bb),ig['merge'](_0x269cbe,_0x2947f8);
for(property in _0x269cbe)this['initDelta'](property,_0x46a99f,_0x258205,_0x269cbe);
_0x2a2823=0x0,_0x5afc8b['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x5afc8b&&_0x5afc8b['delta']&&(_0x2a2823+=_0x5afc8b['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x5afc8b&&_0x5afc8b['reset']&&_0x5afc8b['reset']();

},this['stop']=function(_0x301b4d){
_0x301b4d&&(this['loop']=this['complete']=this['paused']=!0x1,_0x2a2823+=_0x53d950,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x2a0dab){
return _0x2a0dab;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x51bca9){
return _0x51bca9*_0x51bca9;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x371c89){
return-_0x371c89*(_0x371c89-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x3ce349){
return 0x1>(_0x3ce349*=0x2)?0.5*_0x3ce349*_0x3ce349:-0.5*(--_0x3ce349*(_0x3ce349-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0xefbb20){
return _0xefbb20*_0xefbb20*_0xefbb20;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x40cf30){
return--_0x40cf30*_0x40cf30*_0x40cf30+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x55622f){
return 0x1>(_0x55622f*=0x2)?0.5*_0x55622f*_0x55622f*_0x55622f:0.5*((_0x55622f-=0x2)*_0x55622f*_0x55622f+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x5db41d){
return _0x5db41d*_0x5db41d*_0x5db41d*_0x5db41d;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x76ea84){
return-(--_0x76ea84*_0x76ea84*_0x76ea84*_0x76ea84-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x5100fd){
return 0x1>(_0x5100fd*=0x2)?0.5*_0x5100fd*_0x5100fd*_0x5100fd*_0x5100fd:-0.5*((_0x5100fd-=0x2)*_0x5100fd*_0x5100fd*_0x5100fd-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x2034bc){
return _0x2034bc*_0x2034bc*_0x2034bc*_0x2034bc*_0x2034bc;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x3c89db){
return(_0x3c89db-=0x1)*_0x3c89db*_0x3c89db*_0x3c89db*_0x3c89db+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x41749c){
return 0x1>(_0x41749c*=0x2)?0.5*_0x41749c*_0x41749c*_0x41749c*_0x41749c*_0x41749c:0.5*((_0x41749c-=0x2)*_0x41749c*_0x41749c*_0x41749c*_0x41749c+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x5bfd3d){
return-Math['cos'](_0x5bfd3d*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x26fa1f){
return Math['sin'](_0x26fa1f*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x382644){
return-0.5*(Math['cos'](Math['PI']*_0x382644)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x283744){
return 0x0==_0x283744?0x0:Math['pow'](0x2,0xa*(_0x283744-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x2957fa){
return 0x1==_0x2957fa?0x1:-Math['pow'](0x2,-0xa*_0x2957fa)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x24b578){
return 0x0==_0x24b578?0x0:0x1==_0x24b578?0x1:0x1>(_0x24b578*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x24b578-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x24b578-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x5413bf){
return-(Math['sqrt'](0x1-_0x5413bf*_0x5413bf)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x50ece4){
return Math['sqrt'](0x1- --_0x50ece4*_0x50ece4);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x582728){
return 0x1>(_0x582728/=0.5)?-0.5*(Math['sqrt'](0x1-_0x582728*_0x582728)-0x1):0.5*(Math['sqrt'](0x1-(_0x582728-=0x2)*_0x582728)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x21c843){
var _0x441f88,_0x38e006=0.1,_0x1d8252=0.4;
if(0x0==_0x21c843)return 0x0;
if(0x1==_0x21c843)return 0x1;
return _0x1d8252||(_0x1d8252=0.3),!_0x38e006||0x1>_0x38e006?(_0x38e006=0x1,_0x441f88=_0x1d8252/0x4):_0x441f88=_0x1d8252/(0x2*Math['PI'])*Math['asin'](0x1/_0x38e006),-(_0x38e006*Math['pow'](0x2,0xa*(_0x21c843-=0x1))*Math['sin'](0x2*(_0x21c843-_0x441f88)*Math['PI']/_0x1d8252));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x48d198){
var _0x1620b2,_0xcb8fc7=0.1,_0x228a97=0.4;
if(0x0==_0x48d198)return 0x0;
if(0x1==_0x48d198)return 0x1;
return _0x228a97||(_0x228a97=0.3),!_0xcb8fc7||0x1>_0xcb8fc7?(_0xcb8fc7=0x1,_0x1620b2=_0x228a97/0x4):_0x1620b2=_0x228a97/(0x2*Math['PI'])*Math['asin'](0x1/_0xcb8fc7),_0xcb8fc7*Math['pow'](0x2,-0xa*_0x48d198)*Math['sin'](0x2*(_0x48d198-_0x1620b2)*Math['PI']/_0x228a97)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x49732b){
var _0x44a6ef,_0x1ccbd8=0.1,_0x1ba84f=0.4;
if(0x0==_0x49732b)return 0x0;
if(0x1==_0x49732b)return 0x1;
return _0x1ba84f||(_0x1ba84f=0.3),!_0x1ccbd8||0x1>_0x1ccbd8?(_0x1ccbd8=0x1,_0x44a6ef=_0x1ba84f/0x4):_0x44a6ef=_0x1ba84f/(0x2*Math['PI'])*Math['asin'](0x1/_0x1ccbd8),0x1>(_0x49732b*=0x2)?-0.5*_0x1ccbd8*Math['pow'](0x2,0xa*(_0x49732b-=0x1))*Math['sin'](0x2*(_0x49732b-_0x44a6ef)*Math['PI']/_0x1ba84f):0.5*_0x1ccbd8*Math['pow'](0x2,-0xa*(_0x49732b-=0x1))*Math['sin'](0x2*(_0x49732b-_0x44a6ef)*Math['PI']/_0x1ba84f)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x11ce77){
return _0x11ce77*_0x11ce77*(2.70158*_0x11ce77-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x224e37){
return(_0x224e37-=0x1)*_0x224e37*(2.70158*_0x224e37+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x5099a9){
return 0x1>(_0x5099a9*=0x2)?0.5*_0x5099a9*_0x5099a9*(3.5949095*_0x5099a9-2.5949095):0.5*((_0x5099a9-=0x2)*_0x5099a9*(3.5949095*_0x5099a9+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x43f3b1){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x43f3b1);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x2bf759){
return(_0x2bf759/=0x1)<0x1/2.75?7.5625*_0x2bf759*_0x2bf759:_0x2bf759<0x2/2.75?7.5625*(_0x2bf759-=1.5/2.75)*_0x2bf759+0.75:_0x2bf759<2.5/2.75?7.5625*(_0x2bf759-=2.25/2.75)*_0x2bf759+0.9375:7.5625*(_0x2bf759-=2.625/2.75)*_0x2bf759+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x244f52){
return 0.5>_0x244f52?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x244f52):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x244f52-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x5acf17,_0x300941){
var _0x2f9dbc=_0x5acf17['length']-0x1,_0x369730=_0x2f9dbc*_0x300941,_0xf0f1d=Math['floor'](_0x369730),_0x15a481=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x300941?_0x15a481(_0x5acf17[0x0],_0x5acf17[0x1],_0x369730):0x1<_0x300941?_0x15a481(_0x5acf17[_0x2f9dbc],_0x5acf17[_0x2f9dbc-0x1],_0x2f9dbc-_0x369730):_0x15a481(_0x5acf17[_0xf0f1d],_0x5acf17[_0xf0f1d+0x1>_0x2f9dbc?_0x2f9dbc:_0xf0f1d+0x1],_0x369730-_0xf0f1d);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x29b1bf){
this['standing']=!0x1,_0x29b1bf['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x29b1bf['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x29b1bf['collision']['slope']){
var _0x2c0ef4=_0x29b1bf['collision']['slope'];
if(0x0<this['bounciness']){
var _0x4dddcf=this['vel']['x']*_0x2c0ef4['nx']+this['vel']['y']*_0x2c0ef4['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x2c0ef4['nx']*_0x4dddcf)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x2c0ef4['ny']*_0x4dddcf)*this['bounciness'];

}else _0x4dddcf=(this['vel']['x']*_0x2c0ef4['x']+this['vel']['y']*_0x2c0ef4['y'])/(_0x2c0ef4['x']*_0x2c0ef4['x']+_0x2c0ef4['y']*_0x2c0ef4['y']),this['vel']['x']=_0x2c0ef4['x']*_0x4dddcf,this['vel']['y']=_0x2c0ef4['y']*_0x4dddcf,_0x2c0ef4=Math['atan2'](_0x2c0ef4['x'],_0x2c0ef4['y']),_0x2c0ef4>this['slopeStanding']['min']&&_0x2c0ef4<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x29b1bf['pos']['x'],this['pos']['y']=_0x29b1bf['pos']['y'];

},'update':function(){
this['parent'](),null!==this['clickableLayer']&&'undefined'!==typeof this['clickableLayer']&&null!==this['clickableLayer']['update']&&'function'===typeof this['clickableLayer']['update']&&this['clickableLayer']['update'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x34f698){
for(var _0x182b3d=0x0;
_0x182b3d<this['length'];
++_0x182b3d)if(this[_0x182b3d]===_0x34f698)return _0x182b3d;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x466a96){
this['_tweens']['push'](_0x466a96);

},'remove':function(_0x56e601){
_0x56e601=this['_tweens']['indexOf'](_0x56e601),-0x1!==_0x56e601&&this['_tweens']['splice'](_0x56e601,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x1f0c7a=0x0,_0x431ada=null;
_0x1f0c7a<this['_tweens']['length'];
)_0x431ada=this['_tweens'][_0x1f0c7a],_0x431ada['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x431ada),_0x431ada['pause']()),_0x1f0c7a++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0xa3d029=0x0;
_0xa3d029<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0xa3d029]['resume'](),_0xa3d029++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x2afa3e,_0x6a0e7f){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x21ce86=0x0;
for(_0x2afa3e=void 0x0!==_0x2afa3e?_0x2afa3e:ig['game']['tweens']['now']();
_0x21ce86<this['_tweens']['length'];
)this['_tweens'][_0x21ce86]['update'](_0x2afa3e)||_0x6a0e7f?_0x21ce86++:this['_tweens']['splice'](_0x21ce86,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x404bfc){
this['_object']=_0x404bfc;

},'to':function(_0x46f51e,_0x22d99f){
return this['_valuesEnd']=_0x46f51e,void 0x0!==_0x22d99f&&(this['_duration']=_0x22d99f),this;

},'start':function(_0x590f0b){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x590f0b?_0x590f0b:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x359f4e in this['_valuesEnd']){
if(this['_valuesEnd'][_0x359f4e]instanceof Array){
if(0x0===this['_valuesEnd'][_0x359f4e]['length'])continue;
this['_valuesEnd'][_0x359f4e]=[this['_object'][_0x359f4e]]['concat'](this['_valuesEnd'][_0x359f4e]);

}void 0x0!==this['_object'][_0x359f4e]&&(this['_valuesStart'][_0x359f4e]=this['_object'][_0x359f4e],!0x1===this['_valuesStart'][_0x359f4e]instanceof Array&&(this['_valuesStart'][_0x359f4e]*=0x1),this['_valuesStartRepeat'][_0x359f4e]=this['_valuesStart'][_0x359f4e]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x2c09d2=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x2c09d2,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x1c2987=0x0,_0x118387=this['_chainedTweens']['length'];
_0x1c2987<_0x118387;
_0x1c2987++)this['_chainedTweens'][_0x1c2987]['stop']();

},'delay':function(_0x4f3805){
return this['_delayTime']=_0x4f3805,this;

},'repeat':function(_0x49289c){
return this['_repeat']=_0x49289c,this;

},'repeatDelay':function(_0x372ae5){
return this['_repeatDelayTime']=_0x372ae5,this;

},'yoyo':function(_0x5df6ad){
return this['_yoyo']=_0x5df6ad,this;

},'easing':function(_0x1654a0){
return this['_easingFunction']=_0x1654a0,this;

},'interpolation':function(_0xa7623f){
return this['_interpolationFunction']=_0xa7623f,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x546c2d){
return this['_onStartCallback']=_0x546c2d,this;

},'onUpdate':function(_0x117c18){
return this['_onUpdateCallback']=_0x117c18,this;

},'onComplete':function(_0x523533){
return this['_onCompleteCallback']=_0x523533,this;

},'onStop':function(_0x451e85){
return this['_onStopCallback']=_0x451e85,this;

},'onPause':function(_0x2dc0d0){
return this['_onPauseCallback']=_0x2dc0d0,this;

},'onResume':function(_0x19328d){
return this['_onResumeCallback']=_0x19328d,this;

},'update':function(_0x5b4c8f){
var _0x4b7fe1,_0x23ce65,_0x8a217;
if(_0x5b4c8f<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x23ce65=(_0x5b4c8f-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x23ce65=0x1<_0x23ce65?0x1:_0x23ce65,_0x8a217=this['_easingFunction'](_0x23ce65);
for(_0x4b7fe1 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x4b7fe1]){
var _0x1ef7d5=this['_valuesStart'][_0x4b7fe1]||0x0,_0x497e11=this['_valuesEnd'][_0x4b7fe1];
_0x497e11 instanceof Array?this['_object'][_0x4b7fe1]=this['_interpolationFunction'](_0x497e11,_0x8a217):('string'===typeof _0x497e11&&(_0x497e11='+'===_0x497e11['charAt'](0x0)||'-'===_0x497e11['charAt'](0x0)?_0x1ef7d5+parseFloat(_0x497e11):parseFloat(_0x497e11)),'number'===typeof _0x497e11&&(this['_object'][_0x4b7fe1]=_0x1ef7d5+(_0x497e11-_0x1ef7d5)*_0x8a217));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x8a217);
if(0x1===_0x23ce65){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x4b7fe1 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x4b7fe1]&&(this['_valuesStartRepeat'][_0x4b7fe1]=_valuesStartRepeat[_0x4b7fe1]+parseFloat(_valuesEnd[_0x4b7fe1])),this['_yoyo']&&(_0x23ce65=this['_valuesStartRepeat'][_0x4b7fe1],this['_valuesStartRepeat'][_0x4b7fe1]=this['_valuesEnd'][_0x4b7fe1],this['_valuesEnd'][_0x4b7fe1]=_0x23ce65),this['_valuesStart'][_0x4b7fe1]=this['_valuesStartRepeat'][_0x4b7fe1];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x5b4c8f+this['_repeatDelayTime']:_0x5b4c8f+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x5b4c8f=0x0;
for(_0x4b7fe1=this['_chainedTweens']['length'];
_0x5b4c8f<_0x4b7fe1;
_0x5b4c8f++)this['_chainedTweens'][_0x5b4c8f]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x58f124=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x13d0e4,_0x446a4c){
var _0x3d516c=_0x13d0e4['length']-0x1,_0x54c573=_0x3d516c*_0x446a4c,_0x930234=Math['floor'](_0x54c573),_0x1b1feb=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x446a4c?_0x1b1feb(_0x13d0e4[0x0],_0x13d0e4[0x1],_0x54c573):0x1<_0x446a4c?_0x1b1feb(_0x13d0e4[_0x3d516c],_0x13d0e4[_0x3d516c-0x1],_0x3d516c-_0x54c573):_0x1b1feb(_0x13d0e4[_0x930234],_0x13d0e4[_0x930234+0x1>_0x3d516c?_0x3d516c:_0x930234+0x1],_0x54c573-_0x930234);

},'Bezier':function(_0x367035,_0x2808ed){
for(var _0x478b1f=0x0,_0x5d83ba=_0x367035['length']-0x1,_0x47c702=Math['pow'],_0x1e8dfa=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x3f3137=0x0;
_0x3f3137<=_0x5d83ba;
_0x3f3137++)_0x478b1f+=_0x47c702(0x1-_0x2808ed,_0x5d83ba-_0x3f3137)*_0x47c702(_0x2808ed,_0x3f3137)*_0x367035[_0x3f3137]*_0x1e8dfa(_0x5d83ba,_0x3f3137);
return _0x478b1f;

},'CatmullRom':function(_0x38a28e,_0x31d3f8){
var _0x3003db=_0x38a28e['length']-0x1,_0x6f096d=_0x3003db*_0x31d3f8,_0x2363a2=Math['floor'](_0x6f096d),_0x408097=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x38a28e[0x0]===_0x38a28e[_0x3003db]?(0x0>_0x31d3f8&&(_0x2363a2=Math['floor'](_0x6f096d=_0x3003db*(0x1+_0x31d3f8))),_0x408097(_0x38a28e[(_0x2363a2-0x1+_0x3003db)%_0x3003db],_0x38a28e[_0x2363a2],_0x38a28e[(_0x2363a2+0x1)%_0x3003db],_0x38a28e[(_0x2363a2+0x2)%_0x3003db],_0x6f096d-_0x2363a2)):0x0>_0x31d3f8?_0x38a28e[0x0]-(_0x408097(_0x38a28e[0x0],_0x38a28e[0x0],_0x38a28e[0x1],_0x38a28e[0x1],-_0x6f096d)-_0x38a28e[0x0]):0x1<_0x31d3f8?_0x38a28e[_0x3003db]-(_0x408097(_0x38a28e[_0x3003db],_0x38a28e[_0x3003db],_0x38a28e[_0x3003db-0x1],_0x38a28e[_0x3003db-0x1],_0x6f096d-_0x3003db)-_0x38a28e[_0x3003db]):_0x408097(_0x38a28e[_0x2363a2?_0x2363a2-0x1:0x0],_0x38a28e[_0x2363a2],_0x38a28e[_0x3003db<_0x2363a2+0x1?_0x3003db:_0x2363a2+0x1],_0x38a28e[_0x3003db<_0x2363a2+0x2?_0x3003db:_0x2363a2+0x2],_0x6f096d-_0x2363a2);

},'Utils':{
'Linear':function(_0x23517e,_0x4de356,_0x2088b2){
return(_0x4de356-_0x23517e)*_0x2088b2+_0x23517e;

},'Bernstein':function(_0xe89eb8,_0xc96f53){
var _0x301549=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x301549(_0xe89eb8)/_0x301549(_0xc96f53)/_0x301549(_0xe89eb8-_0xc96f53);

},'Factorial':function(_0x538679){
var _0x3296bb=0x1;
if(_0x58f124[_0x538679])return _0x58f124[_0x538679];
for(var _0x1000fd=_0x538679;
0x1<_0x1000fd;
_0x1000fd--)_0x3296bb*=_0x1000fd;
return _0x58f124[_0x538679]=_0x3296bb;

},'CatmullRom':function(_0x2ae708,_0x286dbb,_0x152433,_0x24422e,_0x2ce242){
_0x2ae708=0.5*(_0x152433-_0x2ae708),_0x24422e=0.5*(_0x24422e-_0x286dbb);
var _0x3f6946=_0x2ce242*_0x2ce242;
return(0x2*_0x286dbb-0x2*_0x152433+_0x2ae708+_0x24422e)*_0x2ce242*_0x3f6946+(-0x3*_0x286dbb+0x3*_0x152433-0x2*_0x2ae708-_0x24422e)*_0x3f6946+_0x2ae708*_0x2ce242+_0x286dbb;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x513e8a=getQueryVariable('webview');
if(_0x513e8a)switch(_0x513e8a){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x513e8a=getQueryVariable('debug'))switch(_0x513e8a){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x3f5b10,_0x404c0f){
this['game']=_0x3f5b10,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x404c0f);

},'loadLevel':function(_0xb1d411){
for(var _0x5828c9 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x3e3f8c=ig['domHandler']['getElementById']('#'+_0x5828c9);
ig['domHandler']['hide'](_0x3e3f8c);

}return this['currentLevel']=_0xb1d411,this['game']['loadLevel'](this['levels'][_0xb1d411]),!0x0;

},'loadLevelWithoutEntities':function(_0x31d92e){
return this['currentLevel']=_0x31d92e,this['game']['loadLevelWithoutEntities'](this['levels'][_0x31d92e]),!0x0;

},'append':function(_0x3940af){
return newLevels=[],'object'===typeof _0x3940af?(_0x3940af['constructor']===[]['constructor']?newLevels=_0x3940af:newLevels[0x0]=_0x3940af,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x5b638a){
var _0x69176a=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x5b638a&&(_0x69176a=i);
return 0x0<=_0x69176a?this['loadLevel'](_0x69176a):!0x1;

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

},'isSet':function(_0x5725d1){
return null!==this['get'](_0x5725d1);

},'initUnset':function(_0x561213,_0x95a351){
null===this['get'](_0x561213)&&this['set'](_0x561213,_0x95a351);

},'get':function(_0x3dd700){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x3dd700));

}catch(_0x1e417a){
return window['localStorage']['getItem'](_0x3dd700);

}
},'getInt':function(_0x5ab87){
return~~this['get'](_0x5ab87);

},'getFloat':function(_0x28af7a){
return parseFloat(this['get'](_0x28af7a));

},'getBool':function(_0x3d7911){
return!!this['get'](_0x3d7911);

},'key':function(_0x1838e4){
return this['isCapable']()?window['localStorage']['key'](_0x1838e4):null;

},'set':function(_0x59a10e,_0x4d1619){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x59a10e,JSON['stringify'](_0x4d1619));

}catch(_0x37ecda){
console['log'](_0x37ecda);

}
},'setHighest':function(_0x304036,_0x54444c){
_0x54444c>this['getFloat'](_0x304036)&&this['set'](_0x304036,_0x54444c);

},'remove':function(_0x168a42){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x168a42);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.fullscreen')['requires']('impact.entity','plugins.handlers.size-handler','plugins.director')['defines'](function(){
ig['Fullscreen']={
'version':'1.0.0','enableFullscreenButton':!0x0,'_isEnabled':'notChecked','isEnabled':function(){
return'notChecked'==this['_isEnabled']&&(this['_isEnabled']=document['fullscreenEnabled']||document['mozFullScreenEnabled']||document['webkitFullscreenEnabled']||document['msFullscreenEnabled']?!0x0:!0x1),this['_isEnabled'];

},'isFullscreen':function(){
return ig['Fullscreen']['isEnabled']()&&(document['fullscreenElement']||document['mozFullScreenElement']||document['webkitFullscreenElement']||document['msFullscreenElement'])?!0x0:!0x1;

},'toggleFullscreen':function(){
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen'](),ig['sizeHandler']['orientationDelayHandler']();
if(ig&&ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x147b32){

}
},'requestFullscreen':function(){
var _0x428cd1=document['documentElement'];
_0x428cd1['requestFullscreen']?_0x428cd1['requestFullscreen']():_0x428cd1['webkitRequestFullscreen']?_0x428cd1['webkitRequestFullscreen']():_0x428cd1['mozRequestFullScreen']?_0x428cd1['mozRequestFullScreen']():_0x428cd1['msRequestFullscreen']?_0x428cd1['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x439601){
var _0x2de5ae=ig['Fullscreen']['divs'],_0x24d82d;
for(_0x24d82d in _0x2de5ae)_0x2de5ae=ig['domHandler']['getElementById']('#'+_0x24d82d),ig['domHandler']['hide'](_0x2de5ae);
return this['parent'](_0x439601);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x16c49f=ig['Fullscreen']['divs'],_0x238dd2;
for(_0x238dd2 in _0x16c49f){
var _0x194533=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x56f16a=ig['domHandler']['getElementById']('#'+_0x238dd2),_0x3a3307=_0x16c49f[_0x238dd2]['entity_pos_x'],_0x30d945=_0x16c49f[_0x238dd2]['entity_pos_y'],_0x37351f=_0x16c49f[_0x238dd2]['width'],_0x3c3003=_0x16c49f[_0x238dd2]['height'],_0x520f33=ig['domHandler']['getElementById']('#canvas'),_0x12da69=ig['domHandler']['getOffsets'](_0x520f33);
ig['ua']['mobile']?(_0x520f33=_0x12da69['left'],_0x12da69=_0x12da69['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x3a3307=Math['floor'](_0x520f33+_0x3a3307*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x30d945=Math['floor'](_0x12da69+_0x30d945*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x37351f=Math['floor'](_0x37351f*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3c3003=Math['floor'](_0x3c3003*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x3a3307=Math['floor'](_0x3a3307*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x30d945=Math['floor'](_0x30d945*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x37351f=Math['floor'](_0x37351f*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3c3003=Math['floor'](_0x3c3003*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x520f33=_0x12da69['left'],_0x12da69=_0x12da69['top'],_0x3a3307=Math['floor'](_0x520f33+_0x3a3307*_0x194533)+'px',_0x30d945=Math['floor'](_0x12da69+_0x30d945*_0x194533)+'px',_0x37351f=Math['floor'](_0x37351f*_0x194533)+'px',_0x3c3003=Math['floor'](_0x3c3003*_0x194533)+'px'),ig['domHandler']['css'](_0x56f16a,{
'float':'left','position':'absolute','left':_0x3a3307,'top':_0x30d945,'width':_0x37351f,'height':_0x3c3003,'z-index':0x3
}),_0x16c49f[_0x238dd2]['font-size']&&ig['domHandler']['css'](_0x56f16a,{
'font-size':_0x16c49f[_0x238dd2]['font-size']*_0x194533+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'isShown':!0x0,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x4afb42,_0x2c39b4,_0x50f08d){
this['parent'](_0x4afb42,_0x2c39b4,_0x50f08d),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'kill':function(){
this['parent']();
var _0xa2e6f4=ig['domHandler']['getElementById']('#'+this['identifier']);
_0xa2e6f4&&ig['domHandler']['hide'](_0xa2e6f4);

},'show':function(){
this['isShown']=!0x0;
var _0x253004=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x253004&&ig['domHandler']['show'](_0x253004);

},'hide':function(){
this['isShown']=!0x1;
var _0x2d1bf8=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x2d1bf8&&ig['domHandler']['hide'](_0x2d1bf8);

},'initSize':function(){
this['size']['x']=this['enterImage']['width'],this['size']['y']=this['enterImage']['height'],this['createClickableLayer'](),this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x5768d1=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x5768d1?(ig['domHandler']['show'](_0x5768d1),ig['domHandler']['attr'](_0x5768d1,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x35dc2a,_0x4370ab){
_0x35dc2a=this['pos']['x'],_0x4370ab=this['pos']['y'];
if(this['isReady']&&!(this['prevPos']['x']===_0x35dc2a&&this['prevPos']['y']===_0x4370ab)){
ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'];
var _0x352c1f=ig['domHandler']['getElementById']('#'+this['identifier']);
this['updateCSS'](_0x352c1f),this['prevPos']['x']=_0x35dc2a,this['prevPos']['y']=_0x4370ab;

}
},'draw':function(){
this['isReady']&&this['isShown']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x2a0f4e=this['identifier'],_0x3cad87=this['invisImagePath'],_0x11db26=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x11db26,'id',_0x2a0f4e),ig['domHandler']['attr'](_0x11db26,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x55daa2=ig['domHandler']['create']('a'),_0x34a9d1=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x34a9d1,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x34a9d1,'src',_0x3cad87),ig['domHandler']['addEvent'](_0x11db26,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x55daa2,_0x34a9d1),ig['domHandler']['appendChild'](_0x11db26,_0x55daa2),ig['domHandler']['appendToBody'](_0x11db26),ig['Fullscreen']['divs'][_0x2a0f4e]={

},ig['Fullscreen']['divs'][_0x2a0f4e]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x2a0f4e]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x2a0f4e]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x2a0f4e]['entity_pos_y']=this['pos']['y'],this['updateCSS'](_0x11db26);

},'updateCSS':function(_0xa254c1){
var _0x5d628e=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x28dc10=ig['domHandler']['getElementById']('#canvas'),_0x28dc10=ig['domHandler']['getOffsets'](_0x28dc10),_0x4e2f8a=_0x28dc10['left'],_0x6ca724=_0x28dc10['top'];
console['log'](_0x28dc10['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x28dc10=Math['floor'](_0x4e2f8a+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x6ca724=Math['floor'](_0x6ca724+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x4e2f8a=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5d628e=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x28dc10=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x6ca724=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4e2f8a=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5d628e=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x28dc10=ig['domHandler']['getElementById']('#canvas'),_0x28dc10=ig['domHandler']['getOffsets'](_0x28dc10),_0x4e2f8a=_0x28dc10['left'],_0x6ca724=_0x28dc10['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x28dc10=Math['floor'](_0x4e2f8a+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x6ca724=Math['floor'](_0x6ca724+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4e2f8a=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5d628e=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x28dc10=Math['floor'](_0x4e2f8a+this['pos']['x']*_0x5d628e)+'px',_0x6ca724=Math['floor'](_0x6ca724+this['pos']['y']*_0x5d628e)+'px',_0x4e2f8a=Math['floor'](this['size']['x']*_0x5d628e)+'px',_0x5d628e=Math['floor'](this['size']['y']*_0x5d628e)+'px');
ig['domHandler']['css'](_0xa254c1,{
'float':'left','position':'absolute','left':_0x28dc10,'top':_0x6ca724,'width':_0x4e2f8a,'height':_0x5d628e,'z-index':0x3
});

}
});

}),ig['baked']=!0x0,ig['module']('game.plugin')['requires']('plugins.handlers.size-handler','impact.game','impact.entity','plugins.director')['defines'](function(){
ig['SizeHandler']['inject']({
'minH':0x398,'minW':0x2d0,'portraitMode':!0x0,'sizeCalcs':function(){
var _0x3dc160=window['innerWidth'],_0x2630cf=window['innerHeight'],_0x237e0e,_0x12bc1b;
this['r0']=this['minW']/this['minH'],_0x3dc160/_0x2630cf<this['r0']?(_0x237e0e=this['minW'],_0x12bc1b=Math['round'](_0x237e0e/_0x3dc160*_0x2630cf)):(_0x12bc1b=this['minH'],_0x237e0e=Math['round'](_0x12bc1b/_0x2630cf*_0x3dc160)),ig['system']&&(this['dx']=(ig['system']['width']-_0x237e0e)/0x2,this['dy']=(ig['system']['height']-_0x12bc1b)/0x2,ig['system']['resize'](_0x237e0e,_0x12bc1b,this['scale'])),this['windowSize']=new Vector2(_0x3dc160,_0x2630cf),this['scaleRatioMultiplier']=new Vector2(_0x3dc160/_0x237e0e,_0x2630cf/_0x12bc1b),this['desktop']['actualResolution']=new Vector2(_0x3dc160,_0x2630cf),this['mobile']['actualResolution']=new Vector2(_0x3dc160,_0x2630cf),this['desktop']['actualSize']=new Vector2(_0x3dc160,_0x2630cf),this['mobile']['actualSize']=new Vector2(_0x3dc160,_0x2630cf),ig['game']?(ig['game']['midX']=ig['system']['width']/0x2,ig['game']['midY']=ig['system']['height']/0x2,ig['game']['screen']['x']+=this['dx'],ig['game']['screen']['y']+=this['dy'],ig['game']['update'](),ig['game']['draw'](),this['repositionEntities']()):ig['loader']&&ig['loader']['draw']();

},'repositionEntities':function(){
if(ig['game'])for(var _0xc7bbea=0x0,_0x19f457=ig['game']['entities']['length'];
_0xc7bbea<_0x19f457;
_0xc7bbea++){
var _0x15c6bb=ig['game']['entities'][_0xc7bbea];
_0x15c6bb&&'function'===typeof _0x15c6bb['repos']&&_0x15c6bb['repos']();

}
}
}),ig['Game']['inject']({
'update':function(){
this['parent']();
if(ig['input']['pressed']('click')){
for(var _0x1e9ee9=null,_0x168535=this['entities']['length']-0x1;
-0x1<_0x168535;
_0x168535--){
var _0x312db4=this['entities'][_0x168535];
if(_0x312db4['isClickable']&&_0x312db4['underPointer']()&&(!_0x1e9ee9||_0x1e9ee9['zIndex']<_0x312db4['zIndex']))_0x1e9ee9=_0x312db4;

}_0x1e9ee9&&'function'===typeof _0x1e9ee9['clicked']&&_0x1e9ee9['clicked']();

}if(ig['input']['released']('click')){
_0x1e9ee9=null;
for(_0x168535=this['entities']['length']-0x1;
-0x1<_0x168535;
_0x168535--)if(_0x312db4=this['entities'][_0x168535],_0x312db4['isClickable']&&_0x312db4['underPointer']()&&(!_0x1e9ee9||_0x1e9ee9['zIndex']<_0x312db4['zIndex']))_0x1e9ee9=_0x312db4;
_0x1e9ee9&&'function'===typeof _0x1e9ee9['released']&&_0x1e9ee9['released']();

}
}
}),ig['Entity']['inject']({
'isClickable':!0x1,'zIndex':0x1,'size':{
'x':0x3c,'y':0x3c
},'underPointer':function(){
var _0x411a14=ig['game']['io']['getClickPos']();
return this['containPoint']({
'x':_0x411a14['x']+ig['game']['screen']['x'],'y':_0x411a14['y']+ig['game']['screen']['y']
});

},'containPoint':function(_0xb8570c){
var _0xddfff0=this['pos']['x'],_0x4dbb09=_0xddfff0+this['size']['x'],_0x1a8e91=this['pos']['y'],_0x2dd2dc=_0x1a8e91+this['size']['y'];
return _0xb8570c['x']>_0xddfff0&&_0xb8570c['x']<_0x4dbb09&&_0xb8570c['y']>_0x1a8e91&&_0xb8570c['y']<_0x2dd2dc;

},'midX':function(){
return this['pos']['x']+this['size']['x']/0x2;

},'midY':function(){
return this['pos']['y']+this['size']['y']/0x2;

},'rightX':function(){
return this['pos']['x']+this['size']['x'];

},'bottomY':function(){
return this['pos']['y']+this['size']['y'];

},'center':function(){
return{
'x':this['midX'](),'y':this['midY']()
};

}
}),ig['Image']['inject']({
'drawScale':function(_0x26385a,_0x5ecf34,_0x1a04c6,_0x43ade3){
this['loaded']&&(ig['system']['context']['drawImage'](this['data'],0x0,0x0,this['width'],this['height'],_0x26385a,_0x5ecf34,_0x1a04c6,_0x43ade3),ig['Image']['drawCount']++);

}
}),EntityOverlay=ig['Entity']['extend']({
'zIndex':0x64,'alpha':0x0,'fadeOut':function(){
this['alpha']=0x1,this['tween']({
'alpha':0x0
},0.12,{
'delay':0.12,'onComplete':function(){
this['kill']();

}['bind'](this)
})['start']();

},'fadeIn':function(_0x4425b3){
this['alpha']=0x0,this['tween']({
'alpha':0x1
},0.12,{
'onComplete':function(){
'function'===typeof _0x4425b3&&_0x4425b3();

}['bind'](this)
})['start']();

},'draw':function(){

}
}),ig['Director']['inject']({
'loadLevel':function(_0xe50bb7){
var _0x4ee918=ig['game']['spawnEntity'](EntityOverlay,0x0,0x0);
return _0x4ee918['fadeIn'](function(){
_0x4ee918['kill'](),this['loadLevelOri'](_0xe50bb7),_0x4ee918=ig['game']['spawnEntity'](EntityOverlay,0x0,0x0),_0x4ee918['fadeOut']();

}['bind'](this)),!0x0;

},'loadLevelOri':function(_0x362aa8){
var _0x4af4cf=ig['Fullscreen']['divs'],_0x32126a;
for(_0x32126a in _0x4af4cf)_0x4af4cf=ig['domHandler']['getElementById']('#'+_0x32126a),ig['domHandler']['hide'](_0x4af4cf);
for(_0x32126a in ig['sizeHandler']['dynamicClickableEntityDivs'])_0x4af4cf=ig['domHandler']['getElementById']('#'+_0x32126a),ig['domHandler']['hide'](_0x4af4cf);
return this['currentLevel']=_0x362aa8,this['game']['loadLevel'](this['levels'][_0x362aa8]),!0x0;

}
}),ig['util']={
'pi2':0x2*Math['PI'],'pio2':Math['PI']/0x2,'lerp':function(_0x256e4e,_0x5499fc,_0xd8d5a6){
return _0xd8d5a6=0x0>_0xd8d5a6?0x0:_0xd8d5a6,_0x256e4e+(_0x5499fc-_0x256e4e)*(0x1<_0xd8d5a6?0x1:_0xd8d5a6);

},'drawImageScaled':function(_0x11ae3d){
ig['system']['context']['drawImage'](_0x11ae3d['data'],0x0,0x0,_0x11ae3d['width'],_0x11ae3d['height'],0x0,0x0,ig['system']['width'],ig['system']['height']);

},'distanceBetweenPoints':function(_0xe970e8,_0x7b9b7a){
return Math['sqrt'](Math['pow'](_0xe970e8['x']-_0x7b9b7a['x'],0x2)+Math['pow'](_0xe970e8['y']-_0x7b9b7a['y'],0x2));

},'distanceBetween':function(_0x40659a,_0x1f90ed,_0x10aa5a,_0x4b4738){
return Math['sqrt'](Math['pow'](_0x10aa5a-_0x40659a,0x2)+Math['pow'](_0x4b4738-_0x1f90ed,0x2));

},'angleBetweenPoints':function(_0x5038f7,_0x204a2d){
return Math['atan2'](_0x204a2d['y']-_0x5038f7['y'],_0x204a2d['x']-_0x5038f7['x']);

},'angleBetween':function(_0x11ee78,_0x23b0e3,_0x5bc573,_0x19123b){
return Math['atan2'](_0x19123b-_0x23b0e3,_0x5bc573-_0x11ee78);

},'toRad':function(_0x40c189){
return _0x40c189/0xb4*Math['PI'];

},'toDeg':function(_0x5148f2){
return 0xb4*(_0x5148f2/Math['PI']);

},'rBetween':function(_0x48827b,_0x33af55){
return _0x48827b+Math['random']()*(_0x33af55-_0x48827b);

},'iBetween':function(_0x58ff58,_0x44fcc7){
return _0x58ff58+Math['floor'](Math['random']()*(_0x44fcc7-_0x58ff58+0x1));

},'containPoint':function(_0x2eadc4,_0x243209){
for(var _0x541c14,_0xf080d1=0x0;
_0xf080d1<_0x2eadc4['length'];
_0xf080d1++){
var _0x209421=_0xf080d1+0x1;
_0x209421==_0x2eadc4['length']&&(_0x209421=0x0);
var _0xf5c87d=_0x2eadc4[_0xf080d1],_0x209421=_0x2eadc4[_0x209421],_0xf5c87d=(_0x243209['y']-_0xf5c87d['y'])*(_0x209421['x']-_0xf5c87d['x'])-(_0x243209['x']-_0xf5c87d['x'])*(_0x209421['y']-_0xf5c87d['y']);
if(0x0==_0xf5c87d)break;
if(0x0===_0xf080d1)_0x541c14=_0xf5c87d;
else{
if(0x0>_0x541c14*_0xf5c87d)return!0x1;

}
}return!0x0;

},'normalizeAngle':function(_0x51c942){
return _0x51c942-=Math['floor'](_0x51c942/ ig['util']['pi2'])*ig['util']['pi2'],0x0>_0x51c942&&(_0x51c942+=ig['util']['pi2']),_0x51c942;

},'pick':function(_0x4b1571){
var _0x5b4219=Math['floor'](Math['random']()*_0x4b1571['length']);
return _0x4b1571['splice'](_0x5b4219,0x1)[0x0];

}
},ig['poly']={
'raycast':function(_0x2519f9,_0x5f511f,_0x5130f0){
for(var _0x835f1a=[],_0x5a783b=0x0;
_0x5a783b<_0x2519f9['length'];
_0x5a783b++){
var _0x3b70a8=_0x5a783b+0x1;
_0x3b70a8==_0x2519f9['length']&&(_0x3b70a8=0x0),_0x3b70a8=this['raycastLine'](_0x5f511f,_0x5130f0,_0x2519f9[_0x5a783b],_0x2519f9[_0x3b70a8]),0x1==_0x3b70a8['length']&&_0x835f1a['push'](_0x3b70a8[0x0]);

}return _0x835f1a;

},'linesIntersect':function(_0x3f2e49,_0x82e4db,_0x1c5df9,_0x4f4e52){
var _0x2e3a43=(_0x3f2e49['x']-_0x82e4db['x'])*(_0x1c5df9['y']-_0x4f4e52['y'])-(_0x3f2e49['y']-_0x82e4db['y'])*(_0x1c5df9['x']-_0x4f4e52['x']);
if(0x0==_0x2e3a43)return!0x1;
var _0x4e8797=_0x3f2e49['x']*_0x82e4db['y']-_0x3f2e49['y']*_0x82e4db['x'],_0x199736=_0x1c5df9['x']*_0x4f4e52['y']-_0x1c5df9['y']*_0x4f4e52['x'];
return{
'x':(_0x4e8797*(_0x1c5df9['x']-_0x4f4e52['x'])-(_0x3f2e49['x']-_0x82e4db['x'])*_0x199736)/_0x2e3a43,'y':(_0x4e8797*(_0x1c5df9['y']-_0x4f4e52['y'])-(_0x3f2e49['y']-_0x82e4db['y'])*_0x199736)/_0x2e3a43
};

},'raycastLine':function(_0x1b607e,_0x1650dd,_0x1e69f2,_0x1f94f7){
var _0x43694b=this['linesIntersect'](_0x1b607e,_0x1650dd,_0x1e69f2,_0x1f94f7),_0x3ea98c=[];
if(_0x43694b){
var _0x1e8ca2,_0x116a2d;
_0x1e69f2['x']==_0x1f94f7['x']?(_0x116a2d=_0x43694b['y'],_0x1e69f2['y']<_0x1f94f7['y']?(_0x1e8ca2=_0x1e69f2['y'],_0x1e69f2=_0x1f94f7['y']):(_0x1e8ca2=_0x1f94f7['y'],_0x1e69f2=_0x1e69f2['y'])):(_0x116a2d=_0x43694b['x'],_0x1e69f2['x']<_0x1f94f7['x']?(_0x1e8ca2=_0x1e69f2['x'],_0x1e69f2=_0x1f94f7['x']):(_0x1e8ca2=_0x1f94f7['x'],_0x1e69f2=_0x1e69f2['x']));
var _0xb61313;
_0x1b607e['x']==_0x1650dd['x']?(_0xb61313=_0x43694b['y'],_0x1b607e['y']<_0x1650dd['y']?(_0x1f94f7=_0x1b607e['y'],_0x1b607e=_0x1650dd['y']):(_0x1f94f7=_0x1650dd['y'],_0x1b607e=_0x1b607e['y'])):(_0xb61313=_0x43694b['x'],_0x1b607e['x']<_0x1650dd['x']?(_0x1f94f7=_0x1b607e['x'],_0x1b607e=_0x1650dd['x']):(_0x1f94f7=_0x1650dd['x'],_0x1b607e=_0x1b607e['x'])),_0x116a2d>=_0x1e8ca2&&_0x116a2d<=_0x1e69f2&&(_0xb61313>=_0x1f94f7&&_0xb61313<=_0x1b607e)&&_0x3ea98c['push'](_0x43694b);

}return _0x3ea98c;

},'pointInPoly':function(_0x3d536c,_0x5a318e){
for(var _0x51ff4f=!0x1,_0x3e47e5=_0x5a318e[0x0]['x'],_0x3f1408=_0x5a318e[0x0]['x'],_0x5bdc7c=_0x5a318e[0x0]['y'],_0x1a144b=_0x5a318e[0x0]['y'],_0x3f51e7=0x1;
_0x3f51e7<_0x5a318e['length'];
_0x3f51e7++)var _0x8219fb=_0x5a318e[_0x3f51e7],_0x3e47e5=Math['min'](_0x8219fb['x'],_0x3e47e5),_0x3f1408=Math['max'](_0x8219fb['x'],_0x3f1408),_0x5bdc7c=Math['min'](_0x8219fb['y'],_0x5bdc7c),_0x1a144b=Math['max'](_0x8219fb['y'],_0x1a144b);
if(_0x3d536c['x']<_0x3e47e5||_0x3d536c['x']>_0x3f1408||_0x3d536c['y']<_0x5bdc7c||_0x3d536c['y']>_0x1a144b)return!0x1;
_0x3e47e5=0x0,_0x3f1408=_0x5a318e['length']-0x1,_0x3e47e5;
for(_0x3f1408;
_0x3e47e5<_0x5a318e['length'];
_0x3f1408=_0x3e47e5++)_0x5a318e[_0x3e47e5]['y']>_0x3d536c['y']!=_0x5a318e[_0x3f1408]['y']>_0x3d536c['y']&&_0x3d536c['x']<(_0x5a318e[_0x3f1408]['x']-_0x5a318e[_0x3e47e5]['x'])*(_0x3d536c['y']-_0x5a318e[_0x3e47e5]['y'])/(_0x5a318e[_0x3f1408]['y']-_0x5a318e[_0x3e47e5]['y'])+_0x5a318e[_0x3e47e5]['x']&&(_0x51ff4f=!_0x51ff4f);
return _0x51ff4f;

},'compareDist':function(_0xeead81,_0x4110fd,_0x4b4288){
return _0x4110fd=Math['pow'](_0x4110fd['x']-_0xeead81['x'],0x2)+Math['pow'](_0x4110fd['y']-_0xeead81['y'],0x2),_0xeead81=Math['pow'](_0x4b4288['x']-_0xeead81['x'],0x2)+Math['pow'](_0x4b4288['y']-_0xeead81['y'],0x2),_0x4110fd<_0xeead81;

},'clamp':function(_0x4f83fe,_0x561378,_0x363825){
return Math['max'](_0x561378,Math['min'](_0x363825,_0x4f83fe));

},'circleVsRect':function(_0x2bbe3f,_0xc22ff3){
var _0x1e7b60=this['clamp'](_0x2bbe3f['x'],_0xc22ff3['x'],_0xc22ff3['x']+_0xc22ff3['w']),_0x589c4c=this['clamp'](_0x2bbe3f['y'],_0xc22ff3['y'],_0xc22ff3['y']+_0xc22ff3['h']),_0x1e7b60=_0x2bbe3f['x']-_0x1e7b60,_0x589c4c=_0x2bbe3f['y']-_0x589c4c;
return _0x1e7b60*_0x1e7b60+_0x589c4c*_0x589c4c<_0x2bbe3f['r']*_0x2bbe3f['r'];

}
},ig['drawUtil']={
'fontStyle':function(_0x273b3d,_0xf3e81a,_0x5d0d1a){
var _0x54cd7b=ig['system']['context'];
_0x54cd7b['font']=_0x273b3d,_0x54cd7b['fillStyle']=_0xf3e81a,_0x54cd7b['textAlign']=_0x5d0d1a;

},'strokeStyle':function(_0x350375,_0x37dab4){
var _0xe2ba5c=ig['system']['context'];
_0xe2ba5c['strokeStyle']=_0x350375,_0xe2ba5c['lineWidth']=_0x37dab4;

},'clearScreen':function(_0x323f0d){
var _0x4ca18f=ig['system']['context'];
_0x4ca18f['fillStyle']=_0x323f0d,_0x4ca18f['clearRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'fillScreen':function(_0x3297fd){
var _0x523ad3=ig['system']['context'];
_0x523ad3['fillStyle']=_0x3297fd,_0x523ad3['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'roundRect':function(_0x1356f8,_0x55f79b,_0x25ab43,_0x2ae801,_0x5616bc){
var _0x54e789=ig['system']['context'];
return _0x54e789['beginPath'](),_0x54e789['moveTo'](_0x1356f8+_0x5616bc,_0x55f79b),_0x54e789['arcTo'](_0x1356f8+_0x25ab43,_0x55f79b,_0x1356f8+_0x25ab43,_0x55f79b+_0x2ae801,_0x5616bc),_0x54e789['arcTo'](_0x1356f8+_0x25ab43,_0x55f79b+_0x2ae801,_0x1356f8,_0x55f79b+_0x2ae801,_0x5616bc),_0x54e789['arcTo'](_0x1356f8,_0x55f79b+_0x2ae801,_0x1356f8,_0x55f79b,_0x5616bc),_0x54e789['arcTo'](_0x1356f8,_0x55f79b,_0x1356f8+_0x25ab43,_0x55f79b,_0x5616bc),_0x54e789['closePath'](),_0x54e789;

}
};

}),this['START_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('plugins.branding.splash')['requires']('impact.impact','impact.entity')['defines'](function(){
ig['BrandingSplash']=ig['Class']['extend']({
'init':function(){
ig['game']['spawnEntity'](EntityBranding,0x0,0x0),console['log']('spawn\x20branding');

}
}),EntityBranding=ig['Entity']['extend']({
'autoUpdateScale':!0x1,'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x4b577b,_0x264df2,_0x218d9a){
this['parent'](_0x4b577b,_0x264df2,_0x218d9a),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x4b577b=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x264df2=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x4b577b['chain'](_0x264df2),_0x4b577b['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x4073bc){
for(k in dynamicClickableEntityDivs)if(k==_0x4073bc)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x87d0c,_0x20046b,_0x2e8dd6){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x87d0c)?(ig['game']['showOverlay']([_0x87d0c]),$('#'+_0x87d0c)['find']('[href]')['attr']('href',_0x20046b)):this['createClickableOutboundLayer'](_0x87d0c,_0x20046b,'media/graphics/misc/invisible.png',_0x2e8dd6));

},'createClickableOutboundLayer':function(_0x25145c,_0x382a62,_0x1b7e2e,_0x3515cf){
var _0x144a75=ig['$new']('div');
_0x144a75['id']=_0x25145c,document['body']['appendChild'](_0x144a75),_0x144a75=$('#'+_0x144a75['id']),_0x144a75['css']('float','left'),_0x144a75['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x4268be=window['innerHeight']/mobileHeight,_0x303ef0=window['innerWidth']/mobileWidth;
_0x144a75['css']('left',this['pos']['x']*_0x303ef0),_0x144a75['css']('top',this['pos']['y']*_0x4268be),_0x144a75['css']('width',this['size']['x']*_0x303ef0),_0x144a75['css']('height',this['size']['y']*_0x4268be);

}else _0x4268be=w/0x2-destW/0x2,_0x303ef0=h/0x2-destH/0x2,console['log'](_0x4268be,_0x303ef0),_0x144a75['css']('left',_0x4268be+this['pos']['x']*multiplier),_0x144a75['css']('top',_0x303ef0+this['pos']['y']*multiplier),_0x144a75['css']('width',this['size']['x']*multiplier),_0x144a75['css']('height',this['size']['y']*multiplier);
_0x3515cf?_0x144a75['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x382a62+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1b7e2e+'\x27></a>'):_0x144a75['html']('<a\x20href=\x27'+_0x382a62+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1b7e2e+'\x27></a>'),dynamicClickableEntityDivs[_0x25145c]={

},dynamicClickableEntityDivs[_0x25145c]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x25145c]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x25145c]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x25145c]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x4c97fb,_0x40ab8a,_0x59845d){
this['parent'](_0x4c97fb,_0x40ab8a,_0x59845d),this['_parent']&&(this['zIndex']=this['_parent']['zIndex']+0xa),this['zIndex']=this['btnZIndex']||this['zIndex'],this['btnImage']&&(this['size']={
'x':this['btnImage']['width'],'y':this['btnImage']['height']
},this['animSheet']=new ig['AnimationSheet'](this['btnImage']['path'],this['size']['x'],this['size']['y']),this['addAnim']('idle',0x1,[0x0],!0x0));

},'clicked':function(){
if(this['onClicked'])this['onClicked']();

},'released':function(){
if(this['onReleased'])this['onReleased']();

},'shakeEffect':function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':-0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0x0
},0x32)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){

}['bind'](this))['start']();

}['bind'](this))['start']();

}['bind'](this))['start']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'version':'1.0.0','pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x5a7172){
this['pos']=new Vector2(_0x5a7172['pos']['x'],_0x5a7172['pos']['y']),this['size']=new Vector2(_0x5a7172['size']['x'],_0x5a7172['size']['y']);
var _0x1e03ff='more-games',_0x3d797d='https://example.invalid',_0x31926b=!0x1;
_0x5a7172['div_layer_name']&&(_0x1e03ff=_0x5a7172['div_layer_name']),_0x5a7172['link']&&(_0x3d797d=_0x5a7172['link']),_0x5a7172['newWindow']&&(_0x31926b=_0x5a7172['newWindow']),this['createClickableLayer'](_0x1e03ff,_0x3d797d,_0x31926b);

},'createClickableLayer':function(_0x334ded,_0x53ede0,_0x3de8bb){
this['identifier']=_0x334ded;
var _0x5a7833=ig['domHandler']['getElementById']('#'+_0x334ded);
_0x5a7833?(ig['domHandler']['show'](_0x5a7833),ig['domHandler']['attr'](_0x5a7833,'href',_0x53ede0)):this['createClickableOutboundLayer'](_0x334ded,_0x53ede0,this['invisImagePath'],_0x3de8bb);

},'update':function(_0x3cf5a8,_0x434e71,_0xbc8bf1,_0x45aa9d){
this['pos']['x']===_0x3cf5a8&&this['pos']['y']===_0x434e71&&this['size']['x']===_0xbc8bf1&&this['size']['y']===_0x45aa9d||(this['pos']['x']=_0x3cf5a8,this['pos']['y']=_0x434e71,this['size']['x']=_0xbc8bf1,this['size']['y']=_0x45aa9d,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],_0x3cf5a8=ig['domHandler']['getElementById']('#'+this['identifier']),this['updateCSS'](_0x3cf5a8));

},'createClickableOutboundLayer':function(_0x244918,_0x47b310,_0x4e1d41,_0x5e6952){
var _0x4d5e8c=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x4d5e8c,'id',_0x244918);
var _0x5588e9=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x4d5e8c,'mousedown',function(_0xe75e1e){
_0xe75e1e['preventDefault']();

}),_0x5e6952?(ig['domHandler']['attr'](_0x5588e9,'href',_0x47b310),ig['domHandler']['attr'](_0x5588e9,'target','_blank')):ig['domHandler']['attr'](_0x5588e9,'href',_0x47b310),_0x47b310=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x47b310,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x47b310,'src',_0x4e1d41),ig['domHandler']['addEvent'](_0x4d5e8c,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x5588e9,_0x47b310),ig['domHandler']['appendChild'](_0x4d5e8c,_0x5588e9),ig['domHandler']['appendToBody'](_0x4d5e8c),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x244918]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x244918]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x244918]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x244918]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x244918]['entity_pos_y']=this['pos']['y'],this['updateCSS'](_0x4d5e8c);

},'updateCSS':function(_0x4a9fcf){
var _0x33262e=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x37c8a3=ig['domHandler']['getElementById']('#canvas'),_0x31f420=ig['domHandler']['getOffsets'](_0x37c8a3),_0x37c8a3=_0x31f420['left'],_0x31f420=_0x31f420['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x37c8a3=Math['floor'](_0x37c8a3+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x31f420=Math['floor'](_0x31f420+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x1e0376=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x33262e=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x37c8a3=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x31f420=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1e0376=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x33262e=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x37c8a3=ig['domHandler']['getElementById']('#canvas'),_0x31f420=ig['domHandler']['getOffsets'](_0x37c8a3),_0x37c8a3=_0x31f420['left'],_0x31f420=_0x31f420['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x37c8a3=Math['floor'](_0x37c8a3+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x31f420=Math['floor'](_0x31f420+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1e0376=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x33262e=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x37c8a3=Math['floor'](_0x37c8a3+this['pos']['x']*_0x33262e)+'px',_0x31f420=Math['floor'](_0x31f420+this['pos']['y']*_0x33262e)+'px',_0x1e0376=Math['floor'](this['size']['x']*_0x33262e)+'px',_0x33262e=Math['floor'](this['size']['y']*_0x33262e)+'px');
ig['domHandler']['css'](_0x4a9fcf,{
'float':'left','position':'absolute','left':_0x37c8a3,'top':_0x31f420,'width':_0x1e0376,'height':_0x33262e,'z-index':0x3
});

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x4eb530,_0x416494,_0xac9acb){
this['parent'](_0x4eb530,_0x416494,_0xac9acb);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0xac9acb&&_0xac9acb['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0xac9acb['div_layer_name']?_0xac9acb['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x461df6=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x461df6);

},'hide':function(){
var _0x269561=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x269561);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x79684,_0xe872e8,_0x57bb27){
this['parent'](_0x79684,_0xe872e8,_0x57bb27);
if(_0x57bb27)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x79684=_0x57bb27['div_layer_name'],console['log']('settings.centralize:',_0x57bb27['centralize']),_0x57bb27['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x79684='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x79684,'centralize':centralize
});

}catch(_0x35ca0f){
console['log'](_0x35ca0f);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'image':new ig['Image']('media/graphics/sprites/btn-more-games.png'),'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','fontSize':0x24,'enabled':!0x0,'scale':{
'x':0x1,'y':0x1
},'init':function(_0xcc8b90,_0xbaf1b8,_0xb0ca22){
ig['global']['wm']||(this['text']=_STRINGS['Game']['MoreGames']),this['parent'](_0xcc8b90,_0xbaf1b8,_0xb0ca22),this['size']={
'x':this['image']['width'],'y':this['image']['height']
},this['pos']={
'x':ig['system']['width']/0x2-this['size']['x']/0x2+ig['game']['screen']['x'],'y':ig['system']['height']/0x2+ig['game']['screen']['y']
},this['halfSize']={
'x':this['size']['x']/0x2,'y':this['size']['y']/0x2
},ig['global']['wm']||(this['div_layer_name']=_0xb0ca22['div_layer_name']?_0xb0ca22['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['animSheet']=new ig['AnimationSheet'](this['image']['path'],this['image']['width'],this['image']['height']),this['addAnim']('idle',0.05,[0x0],!0x0),_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this),this['repos'](),ig['sizeHandler']['resizeLayers']()):this['kill']());

},'show':function(){
var _0x315dd5=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x315dd5&&ig['domHandler']['show'](_0x315dd5);

},'hide':function(){
var _0x350d0b=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x350d0b&&ig['domHandler']['hide'](_0x350d0b);

},'repos':function(){
this['pos']['x']=ig['game']['midX']-this['size']['x']/0x2,this['pos']['y']=ig['game']['midY']+0x82,this['clickableLayer']&&this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'draw':function(){
if(this['enabled']){
var _0x210c7d=ig['system']['context'];
_0x210c7d['save'](),_0x210c7d['translate'](ig['system']['getDrawPos'](this['pos']['x']+this['halfSize']['x']),ig['system']['getDrawPos'](this['pos']['y']+this['halfSize']['y'])),_0x210c7d['scale'](this['scale']['x'],this['scale']['y']),this['image']['draw'](-this['halfSize']['x'],-this['halfSize']['y']),_0x210c7d['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'name':'pointer','check':function(_0xf347cf){
this['objectArray']['push'](_0xf347cf);

},'clickObject':function(_0x1ba543){
this['isFirstPressed']&&'function'==typeof _0x1ba543['clicked']&&(_0x1ba543['clicked'](),this['addToClickedObjectList'](_0x1ba543)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x1ba543['clicking']&&_0x1ba543['clicking'](),this['isReleased']&&'function'==typeof _0x1ba543['released']&&(_0x1ba543['released'](),this['removeFromClickedObjectList'](_0x1ba543));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos'](),this['pos']['x']+=ig['game']['screen']['x'],this['pos']['y']+=ig['game']['screen']['y'],this['pos']['x']-=0.5*this['size']['x'],this['pos']['y']-=0.5*this['size']['y'];

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x38d102=null,_0x33e34f=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x33e34f&&(_0x33e34f=this['objectArray'][a]['zIndex'],_0x38d102=this['objectArray'][a]);
if(null!=_0x38d102)null!=this['hoveringItem']?this['hoveringItem']!=_0x38d102&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x38d102['over']&&_0x38d102['over']()):'function'==typeof _0x38d102['over']&&_0x38d102['over'](),this['hoveringItem']=_0x38d102,this['clickObject'](_0x38d102),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x38d102=0x0;
_0x38d102<this['clickedObjectList']['length'];
_0x38d102++)_0x33e34f=this['clickedObjectList'][_0x38d102],'function'==typeof _0x33e34f['releasedOutside']&&_0x33e34f['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x3595e7){
this['clickedObjectList']['push'](_0x3595e7);

},'removeFromClickedObjectList':function(_0x27f447){
for(var _0x476753=[],_0x2476bb=0x0;
_0x2476bb<this['clickedObjectList']['length'];
_0x2476bb++){
var _0x21349d=this['clickedObjectList'][_0x2476bb];
_0x21349d!=_0x27f447&&_0x476753['push'](_0x21349d);

}this['clickedObjectList']=_0x476753;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x3e8bb2,_0x563d51,_0x2e4024){
this['parent'](_0x3e8bb2,_0x563d51,_0x2e4024);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x36c80c,_0x341ce1,_0xc3c31e){
this['parent'](_0x36c80c,_0x341ce1,_0xc3c31e),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x4d77fc){
for(k in dynamicClickableEntityDivs)if(k==_0x4d77fc)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x4c6226,_0x32a86f,_0x13d140){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x4c6226)?(ig['game']['showOverlay']([_0x4c6226]),$('#'+_0x4c6226)['find']('[href]')['attr']('href',_0x32a86f)):this['createClickableOutboundLayer'](_0x4c6226,_0x32a86f,'media/graphics/misc/invisible.png',_0x13d140));

},'createClickableOutboundLayer':function(_0xbb922a,_0x45b552,_0x47a30b,_0x4dc7f3){
var _0x3691c0=ig['$new']('div');
_0x3691c0['id']=_0xbb922a,document['body']['appendChild'](_0x3691c0),$('#'+_0x3691c0['id'])['css']('float','left'),$('#'+_0x3691c0['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x3691c0['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x3691c0['id'])['css']('position','absolute');
var _0xd958a6=w/0x2-destW/0x2,_0x7c2d27=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x3691c0['id'])['css']('left',this['pos']['x']),$('#'+_0x3691c0['id'])['css']('top',this['pos']['y'])):($('#'+_0x3691c0['id'])['css']('left',_0xd958a6+this['pos']['x']*multiplier),$('#'+_0x3691c0['id'])['css']('top',_0x7c2d27+this['pos']['y']*multiplier)),_0x4dc7f3?$('#'+_0x3691c0['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x45b552+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x47a30b+'\x27></a>'):$('#'+_0x3691c0['id'])['html']('<a\x20href=\x27'+_0x45b552+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x47a30b+'\x27></a>'),dynamicClickableEntityDivs[_0xbb922a]={

},dynamicClickableEntityDivs[_0xbb922a]['width']=$('#'+_0x3691c0['id'])['width'](),dynamicClickableEntityDivs[_0xbb922a]['height']=$('#'+_0x3691c0['id'])['height'](),dynamicClickableEntityDivs[_0xbb922a]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0xbb922a]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x191413=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x191413['length'];
i++)_0x191413[i]!=this&&(_0x191413[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x4ef65d=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x4ef65d['length'];
i++)_0x4ef65d[i]!=this&&(_0x4ef65d[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x27e41f,_0x2bb14c,_0x20e21c){
this['parent'](_0x27e41f,_0x2bb14c,_0x20e21c),console['log']('Opening\x20v1.0.4'),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['logoCacheSize']=Math['round'](0x2*logoSize),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x534142,_0x1d2e24,_0x4038cc,_0x336b20,_0x332801){
return _0x534142={
'x':_0x1d2e24,'y':_0x4038cc,'width':_0x336b20,'height':_0x332801,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x534142
},this['objects']['push'](_0x534142),_0x534142;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0xa22c85=ig['system']['tick'];
_0xa22c85>0x1/0x3c&&(_0xa22c85=0x1/0x3c),this['updateLocalTween'](_0xa22c85),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2a0952){

}
},'addLocalDelayedCall':function(_0x4ef1b5,_0x5eae04){
this['addLocalTweenTo'](null,{

},_0x4ef1b5,this['easeNone'],0x0,_0x5eae04);

},'addLocalTweenTo':function(_0x1a822d,_0x304c96,_0x402340,_0x530c39,_0x2f250a,_0x153fc4){
'undefined'==typeof _0x2f250a&&(_0x2f250a=0x0),'undefined'==typeof _0x530c39&&(_0x530c39=this['easeNone']),'undefined'==typeof _0x153fc4&&(_0x153fc4=null),_0x402340={
'obj':_0x1a822d,'endProperties':_0x304c96,'duration':_0x402340,'easing':_0x530c39,'delay':_0x2f250a,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x153fc4
};
for(var _0x3dedd5 in _0x304c96)Object['hasOwnProperty']['call'](_0x304c96,_0x3dedd5)&&(_0x402340['startProperties'][_0x3dedd5]=_0x1a822d[_0x3dedd5],_0x402340['deltaProperties'][_0x3dedd5]=_0x304c96[_0x3dedd5]-_0x1a822d[_0x3dedd5]);
this['localTweens']['push'](_0x402340);

},'updateLocalTween':function(_0x48ae78){
for(var _0x41f117=0x0;
_0x41f117<this['localTweens']['length'];
_0x41f117++){
var _0x17a824=this['localTweens'][_0x41f117];
if(0x0<_0x17a824['delay'])_0x17a824['delay']-=_0x48ae78;
else{
_0x17a824['elapsed']+=_0x48ae78;
for(var _0x229eb1 in _0x17a824['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x17a824['deltaProperties'],_0x229eb1)){
var _0x359737=_0x17a824['deltaProperties'][_0x229eb1],_0x1c6f97=_0x17a824['startProperties'][_0x229eb1],_0x2e77e8=_0x17a824['easing'],_0x23b365=_0x17a824['elapsed']/_0x17a824['duration'];
0x1<_0x23b365&&(_0x23b365=0x1),_0x23b365=_0x2e77e8(_0x23b365),_0x17a824['obj'][_0x229eb1]=_0x1c6f97+_0x359737*_0x23b365;

}if(_0x17a824['elapsed']>=_0x17a824['duration']&&(this['localTweens']['splice'](_0x41f117,0x1),_0x41f117--,_0x17a824['onComplete']))_0x17a824['onComplete']();

}
}
},'quadOut':function(_0x5592b5){
return-_0x5592b5*(_0x5592b5-0x2);

},'quartOut':function(_0x487a13){
return-(--_0x487a13*_0x487a13*_0x487a13*_0x487a13-0x1);

},'backOut':function(_0xd0fe3a){
return(_0xd0fe3a-=0x1)*_0xd0fe3a*(2.70158*_0xd0fe3a+1.70158)+0x1;

},'easeNone':function(_0x5bf578){
return _0x5bf578;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x1a5306=ig['system']['context'];
_0x1a5306['fillStyle']='#ffffff',_0x1a5306['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x1a5306=0x0;
_0x1a5306<this['objects']['length'];
_0x1a5306++){
var _0xa6eddb=this['objects'][_0x1a5306];
0x1<_0xa6eddb['alpha']&&(_0xa6eddb['alpha']=0x1);
if(0x0!=_0xa6eddb['scaleX']&&0x0!=_0xa6eddb['scaleY']&&0x0<_0xa6eddb['alpha'])this[_0xa6eddb['drawFunctionName']](_0xa6eddb);

}
}
},'drawLogoShield':function(_0x33a1ae){
if(!this['logoCanvas']){
this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=this['logoCacheSize'],this['logoCanvas']['height']=this['logoCacheSize'];
var _0x417478=this['logoCanvas']['getContext']('2d'),_0x57e253=this['logoCacheSize'],_0x4d8152=this['logoCacheSize'],_0x81a02a=0x0,_0x51db77=0x0;
_0x417478['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x417478['save'](),_0x417478['fillStyle']='#e35026',_0x417478['beginPath'](),_0x417478['moveTo'](_0x81a02a+0.06*_0x57e253,_0x51db77),_0x417478['lineTo'](_0x81a02a+0.94*_0x57e253,_0x51db77),_0x417478['lineTo'](_0x81a02a+0.86*_0x57e253,_0x51db77+0.89*_0x4d8152),_0x417478['lineTo'](_0x81a02a+0.5*_0x57e253,_0x51db77+_0x4d8152),_0x417478['lineTo'](_0x81a02a+0.14*_0x57e253,_0x51db77+0.89*_0x4d8152),_0x417478['closePath'](),_0x417478['fill'](),_0x417478['fillStyle']='#ee652b',_0x417478['beginPath'](),_0x417478['moveTo'](_0x81a02a+0.5*_0x57e253,_0x51db77+0.07*_0x4d8152),_0x417478['lineTo'](_0x81a02a+0.86*_0x57e253,_0x51db77+0.07*_0x4d8152),_0x417478['lineTo'](_0x81a02a+0.79*_0x57e253,_0x51db77+0.84*_0x4d8152),_0x417478['lineTo'](_0x81a02a+0.5*_0x57e253,_0x51db77+0.92*_0x4d8152),_0x417478['closePath'](),_0x417478['fill'](),_0x417478['restore']();

}_0x57e253=_0x33a1ae['width']*_0x33a1ae['scaleX'],_0x4d8152=_0x33a1ae['height']*_0x33a1ae['scaleY'],_0x81a02a=ig['system']['width']/0x2+_0x33a1ae['x']-_0x57e253/0x2,_0x51db77=ig['system']['height']/0x2+_0x33a1ae['y']-_0x4d8152/0x2,_0x417478=ig['system']['context'],_0x417478['globalAlpha']=_0x33a1ae['alpha'],_0x417478['drawImage'](this['logoCanvas'],0x0,0x0,this['logoCacheSize'],this['logoCacheSize'],_0x81a02a,_0x51db77,_0x57e253,_0x4d8152),_0x417478['globalAlpha']=0x1;

},'drawLetterM':function(_0x14026a){
if(!this['mCanvas']){
this['mCanvas']=ig['$new']('canvas'),this['mCanvas']['width']=this['logoCacheSize'],this['mCanvas']['height']=this['logoCacheSize'];
var _0x135e1a=this['mCanvas']['getContext']('2d'),_0x158d6a=this['logoCacheSize'],_0x587766=this['logoCacheSize'],_0x4ecf68=0x0,_0x5bd19c=0x0;
_0x135e1a['save'](),_0x135e1a['fillStyle']='#ffffff',_0x135e1a['beginPath'](),_0x135e1a['moveTo'](_0x4ecf68+0.25*_0x158d6a,_0x5bd19c+0.2*_0x587766),_0x135e1a['lineTo'](_0x4ecf68+0.4*_0x158d6a,_0x5bd19c+0.2*_0x587766),_0x135e1a['lineTo'](_0x4ecf68+0.5*_0x158d6a,_0x5bd19c+0.37*_0x587766),_0x135e1a['lineTo'](_0x4ecf68+0.6*_0x158d6a,_0x5bd19c+0.2*_0x587766),_0x135e1a['lineTo'](_0x4ecf68+0.75*_0x158d6a,_0x5bd19c+0.2*_0x587766),_0x135e1a['lineTo'](_0x4ecf68+0.75*_0x158d6a,_0x5bd19c+0.7*_0x587766),_0x135e1a['lineTo'](_0x4ecf68+0.6*_0x158d6a,_0x5bd19c+0.7*_0x587766),_0x135e1a['lineTo'](_0x4ecf68+0.6*_0x158d6a,_0x5bd19c+0.45*_0x587766),_0x135e1a['lineTo'](_0x4ecf68+0.5*_0x158d6a,_0x5bd19c+0.63*_0x587766),_0x135e1a['lineTo'](_0x4ecf68+0.4*_0x158d6a,_0x5bd19c+0.45*_0x587766),_0x135e1a['lineTo'](_0x4ecf68+0.4*_0x158d6a,_0x5bd19c+0.7*_0x587766),_0x135e1a['lineTo'](_0x4ecf68+0.25*_0x158d6a,_0x5bd19c+0.7*_0x587766),_0x135e1a['closePath'](),_0x135e1a['fill'](),_0x135e1a['restore']();

}_0x135e1a=ig['system']['context'],_0x158d6a=_0x14026a['width']*_0x14026a['scaleX'],_0x587766=_0x14026a['height']*_0x14026a['scaleY'],_0x4ecf68=ig['system']['width']/0x2+_0x14026a['x']-_0x158d6a/0x2,_0x5bd19c=ig['system']['height']/0x2+_0x14026a['y']-_0x587766/0x2,_0x135e1a['globalAlpha']=_0x14026a['alpha'],_0x135e1a['drawImage'](this['mCanvas'],0x0,0x0,this['logoCacheSize'],this['logoCacheSize'],_0x4ecf68,_0x5bd19c,_0x158d6a,_0x587766),_0x135e1a['globalAlpha']=0x1;

},'drawText':function(_0x4a2d13){
if(ig['splashLogoFontLoaded']){
var _0x31c964=ig['system']['context'],_0x525ac6=_0x4a2d13['height']*_0x4a2d13['scaleY'],_0xc15333=ig['system']['width']/0x2+_0x4a2d13['x'],_0x4c2084=ig['system']['height']/0x2+_0x4a2d13['y'];
_0x31c964['save'](),_0x31c964['globalAlpha']=_0x4a2d13['alpha'],_0x4a2d13=Math['round'](0x73/0x98*_0x525ac6);
var _0x5e62b3=Math['round'](0x3e/0x98*_0x525ac6);
_0x31c964['textAlign']='left',_0x31c964['fillStyle']='#316198',_0x31c964['font']=_0x4a2d13+'px\x20logofont',_0x31c964_0x31c964['font']=_0x5e62b3+'px\x20logofont',_0x31c964['fillText']('HTML5\x20gaming\x20solutions',_0xc15333-0.02*_0x5e62b3,_0x4c2084+_0x525ac6-0.1*_0x5e62b3),_0x31c964['globalAlpha']=0x1,_0x31c964['restore']();

}
},'drawCover':function(_0x17f28b){
var _0x4818a8=ig['system']['context'],_0x197657=ig['system']['width']/0x2+_0x17f28b['x'],_0x2d8da4=ig['system']['height']/0x2+_0x17f28b['y'];
_0x4818a8['save'](),_0x4818a8['globalAlpha']=_0x17f28b['alpha'],_0x4818a8['fillStyle']='#ffffff',_0x4818a8['fillRect'](_0x197657-ig['system']['width']/0x2,_0x2d8da4-this['logoCacheSize']/0x2,ig['system']['width']/0x2,this['logoCacheSize']),_0x4818a8['globalAlpha']=0x1,_0x4818a8['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x54deff=function(_0x38f5a5,_0x2d529a){
document['addEventListener']?_0x38f5a5['addEventListener']('scroll',_0x2d529a,!0x1):_0x38f5a5['attachEvent']('scroll',_0x2d529a);

},_0x49404a=function(_0xd05a73){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0xd05a73)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x704508=function(_0x43365b,_0x47b87a){
_0x43365b['a']['style']['cssText']='max-width:none;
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
font:'+_0x47b87a+';
';

},_0x3ba9a2=function(_0x24e3ac){
var _0x1725b6=_0x24e3ac['a']['offsetWidth'],_0x5731b1=_0x1725b6+0x64;
return _0x24e3ac['f']['style']['width']=_0x5731b1+'px',_0x24e3ac['c']['scrollLeft']=_0x5731b1,_0x24e3ac['b']['scrollLeft']=_0x24e3ac['b']['scrollWidth']+0x64,_0x24e3ac['g']!==_0x1725b6?(_0x24e3ac['g']=_0x1725b6,!0x0):!0x1;

},_0x35bb0c=function(_0x35083b,_0x48e778){
function _0x5321a3(){
var _0x177a53=_0x362740;
_0x3ba9a2(_0x177a53)&&_0x177a53['a']['parentNode']&&_0x48e778(_0x177a53['g']);

}var _0x362740=_0x35083b;
_0x54deff(_0x35083b['b'],_0x5321a3),_0x54deff(_0x35083b['c'],_0x5321a3),_0x3ba9a2(_0x35083b);

},_0x1c2be8=function(_0xf25e11,_0x54321e){
var _0x5d9ac5=_0x54321e||{

};
this['family']=_0xf25e11,this['style']=_0x5d9ac5['style']||'normal',this['weight']=_0x5d9ac5['weight']||'normal',this['stretch']=_0x5d9ac5['stretch']||'normal';

},_0x53b8d0=function(){
return null===_0x3ce67f&&(_0x3ce67f=!!document['fonts']),_0x3ce67f;

},_0xed71fa=function(){
if(null===_0x3d5bcc){
var _0x3d5244=document['createElement']('div');
try{
_0x3d5244['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x279b88){

}_0x3d5bcc=''!==_0x3d5244['style']['font'];

}return _0x3d5bcc;

},_0x21e703=function(_0x2e783c,_0xd00b29){
return[_0x2e783c['style'],_0x2e783c['weight'],_0xed71fa()?_0x2e783c['stretch']:'','100px',_0xd00b29]['join']('\x20');

},_0x411e55=null,_0x34201f=null,_0x3d5bcc=null,_0x3ce67f=null;
_0x1c2be8['prototype']['load']=function(_0x2b7b35,_0x1a6e01){
var _0x15a95b=this,_0x159431=_0x2b7b35||'BESbswy',_0x48a2c0=0x0,_0x7d666=_0x1a6e01||0xbb8,_0x2bdc68=new Date()['getTime']();
return new Promise(function(_0x4d657e,_0x56f9a8){
var _0x579b42;
if(_0x579b42=_0x53b8d0())null===_0x34201f&&(_0x53b8d0()&&/Apple/['test'](window['navigator']['vendor'])?(_0x579b42=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x34201f=!!_0x579b42&&0x25b>parseInt(_0x579b42[0x1],0xa)):_0x34201f=!0x1),_0x579b42=!_0x34201f;
if(_0x579b42){
_0x579b42=new Promise(function(_0x3abd7e,_0x28facc){
function _0x572c80(){
new Date()['getTime']()-_0x2bdc68>=_0x7d666?_0x28facc(Error(''+_0x7d666+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x21e703(_0x15a95b,'\x22'+_0x15a95b['family']+'\x22'),_0x159431)['then'](function(_0x4125db){
0x1<=_0x4125db['length']?_0x3abd7e():setTimeout(_0x572c80,0x19);

},_0x28facc);

}_0x572c80();

});
var _0x54c077=new Promise(function(_0x39bf9d,_0x1e9565){
_0x48a2c0=setTimeout(function(){
_0x1e9565(Error(''+_0x7d666+'ms\x20timeout\x20exceeded'));

},_0x7d666);

});
Promise['race']([_0x54c077,_0x579b42])['then'](function(){
clearTimeout(_0x48a2c0),_0x4d657e(_0x15a95b);

},_0x56f9a8);

}else{
var _0x5db8ca=function(){
function _0x244a2d(){
var _0x2af11d;
if(_0x2af11d=-0x1!=_0x474981&&-0x1!=_0x12b1a0||-0x1!=_0x474981&&-0x1!=_0x4e77d6||-0x1!=_0x12b1a0&&-0x1!=_0x4e77d6)(_0x2af11d=_0x474981!=_0x12b1a0&&_0x474981!=_0x4e77d6&&_0x12b1a0!=_0x4e77d6)||(null===_0x411e55&&(_0x2af11d=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x411e55=!!_0x2af11d&&(0x218>parseInt(_0x2af11d[0x1],0xa)||0x218===parseInt(_0x2af11d[0x1],0xa)&&0xb>=parseInt(_0x2af11d[0x2],0xa))),_0x2af11d=_0x411e55&&(_0x474981==_0x2d991c&&_0x12b1a0==_0x2d991c&&_0x4e77d6==_0x2d991c||_0x474981==_0x1e02af&&_0x12b1a0==_0x1e02af&&_0x4e77d6==_0x1e02af||_0x474981==_0x2cfb1f&&_0x12b1a0==_0x2cfb1f&&_0x4e77d6==_0x2cfb1f)),_0x2af11d=!_0x2af11d;
_0x2af11d&&(_0x21f56c['parentNode']&&_0x21f56c['parentNode']['removeChild'](_0x21f56c),clearTimeout(_0x48a2c0),_0x4d657e(_0x15a95b));

}function _0x4a24a1(){
if(new Date()['getTime']()-_0x2bdc68>=_0x7d666)_0x21f56c['parentNode']&&_0x21f56c['parentNode']['removeChild'](_0x21f56c),_0x56f9a8(Error(''+_0x7d666+'ms\x20timeout\x20exceeded'));
else{
var _0x1d2608=document['hidden'];
if(!0x0===_0x1d2608||void 0x0===_0x1d2608)_0x474981=_0x650163['a']['offsetWidth'],_0x12b1a0=_0x545710['a']['offsetWidth'],_0x4e77d6=_0x3e8766['a']['offsetWidth'],_0x244a2d();
_0x48a2c0=setTimeout(_0x4a24a1,0x32);

}
}var _0x650163=new _0x49404a(_0x159431),_0x545710=new _0x49404a(_0x159431),_0x3e8766=new _0x49404a(_0x159431),_0x474981=-0x1,_0x12b1a0=-0x1,_0x4e77d6=-0x1,_0x2d991c=-0x1,_0x1e02af=-0x1,_0x2cfb1f=-0x1,_0x21f56c=document['createElement']('div');
_0x21f56c['dir']='ltr',_0x704508(_0x650163,_0x21e703(_0x15a95b,'sans-serif')),_0x704508(_0x545710,_0x21e703(_0x15a95b,'serif')),_0x704508(_0x3e8766,_0x21e703(_0x15a95b,'monospace')),_0x21f56c['appendChild'](_0x650163['a']),_0x21f56c['appendChild'](_0x545710['a']),_0x21f56c['appendChild'](_0x3e8766['a']),document['body']['appendChild'](_0x21f56c),_0x2d991c=_0x650163['a']['offsetWidth'],_0x1e02af=_0x545710['a']['offsetWidth'],_0x2cfb1f=_0x3e8766['a']['offsetWidth'],_0x4a24a1(),_0x35bb0c(_0x650163,function(_0x5792a6){
_0x474981=_0x5792a6,_0x244a2d();

}),_0x704508(_0x650163,_0x21e703(_0x15a95b,'\x22'+_0x15a95b['family']+'\x22,sans-serif')),_0x35bb0c(_0x545710,function(_0x45dee1){
_0x12b1a0=_0x45dee1,_0x244a2d();

}),_0x704508(_0x545710,_0x21e703(_0x15a95b,'\x22'+_0x15a95b['family']+'\x22,serif')),_0x35bb0c(_0x3e8766,function(_0x3bffa9){
_0x4e77d6=_0x3bffa9,_0x244a2d();

}),_0x704508(_0x3e8766,_0x21e703(_0x15a95b,'\x22'+_0x15a95b['family']+'\x22,monospace'));

};
document['body']?_0x5db8ca():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x4f42c7(){
document['removeEventListener']('DOMContentLoaded',_0x4f42c7),_0x5db8ca();

}):document['attachEvent']('onreadystatechange',function _0x3f3943(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x3f3943),_0x5db8ca();

});

}
});

},'object'===typeof module?module['exports']=_0x1c2be8:(window['FontFaceObserver']=_0x1c2be8,window['FontFaceObserver']['prototype']['load']=_0x1c2be8['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x1c2be8=document['createElement']('style'),_0x1c2be8['type']='text/css',_0x1c2be8['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x1c2be8),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-play')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityButtonPlay=EntityButton['extend']({
'playBtnImage':new ig['Image']('media/graphics/sprites/btn-play.png'),'isClick':!0x1,'init':function(_0x5325f8,_0x906920,_0x22a36b){
_0x22a36b['btnImage']=this['playBtnImage'],this['parent'](_0x5325f8,_0x906920,_0x22a36b),this['pos']={
'x':ig['system']['width']/0x2-this['size']['x']/0x2+ig['game']['screen']['x'],'y':ig['system']['height']/0x2+ig['game']['screen']['y']
};

},'onClicked':function(){

},'onReleased':function(){
!this['controller']['settings']['isOn']&&!this['isClick']&&(ig['soundHandler']['sfxPlayer']['play']('click'),this['isClick']=!0x0,this['shakeEffect']());

},'repos':function(){
this['pos']={
'x':ig['system']['width']/0x2-this['size']['x']/0x2+ig['game']['screen']['x'],'y':ig['system']['height']/0x2+ig['game']['screen']['y']
};

},'shakeEffect':function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':-0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0x0
},0x32)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
this['controller']['btnMoreGames']['hide'](),this['controller']['buttonFullscreen']['hide'](),this['controller']['jumpToIngame'](),this['controller']['btnSettings']['kill']();

}['bind'](this))['start']();

}['bind'](this))['start']();

}['bind'](this))['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-settings')['requires']('impact.entity')['defines'](function(){
EntityButtonSettings=EntityButton['extend']({
'settingBtnImagee':new ig['Image']('media/graphics/sprites/settings.png'),'isClick':!0x1,'init':function(_0x3038d2,_0x210771,_0x1c739d){
_0x1c739d['btnImage']=this['settingBtnImagee'],this['parent'](_0x3038d2,_0x210771,_0x1c739d),this['pos']={
'x':ig['system']['width']-this['size']['x']-0x14+ig['game']['screen']['x'],'y':0x14+ig['game']['screen']['y']
};

},'onClicked':function(){
if(!this['isClick']&&(!this['controller']['settings']||!this['controller']['settings']['isOn']))this['isClick']=!0x0,ig['soundHandler']['sfxPlayer']['play']('click'),this['shakeEffect']();

},'repos':function(){
console['log']('repos\x20settings'),this['pos']={
'x':ig['system']['width']-this['size']['x']-0x14+ig['game']['screen']['x'],'y':0x14+ig['game']['screen']['y']
};

},'shakeEffect':function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':-0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0x0
},0x32)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
this['controller']['btnMoreGames']['hide'](),this['controller']['spawnSettingPanel'](),this['isClick']=!0x1;

}['bind'](this))['start']();

}['bind'](this))['start']();

}['bind'](this))['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-home')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityButtonHome=EntityButton['extend']({
'homeBtnImage':new ig['Image']('media/graphics/sprites/btn-home.png'),'isClick':!0x1,'init':function(_0xa06abc,_0x4c71ee,_0x210ec0){
_0x210ec0['btnImage']=this['homeBtnImage'],this['parent'](_0xa06abc,_0x4c71ee,_0x210ec0);

},'update':function(){
this['parent']();

},'onClicked':function(){
this['isClick']||(ig['soundHandler']['sfxPlayer']['play']('click'),this['isClick']=!0x0,this['controller']['disableButton'](),this['shakeEffect']());

},'shakeEffect':function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':-0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0x0
},0x32)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
'ingame\x20controller'==this['controller']['name']&&this['controller']['returnMainMenu'](),'main\x20controller'==this['controller']['name']&&(this['controller']['tweenOutSettingPanel'](),this['controller']['btnMoreGames']['show']());

}['bind'](this))['start']();

}['bind'](this))['start']();

}['bind'](this))['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-music')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityButtonMusic=EntityButton['extend']({
'btnImage':new ig['Image']('media/graphics/sprites/btn-on.png'),'btnImage2':new ig['Image']('media/graphics/sprites/btn-off.png'),'isClick':!0x1,'init':function(_0x42c1f4,_0x537a5a,_0x494d9c){
_0x494d9c=_0x494d9c||{

},_0x494d9c['btnImage']=this['btnImage'],this['parent'](_0x42c1f4,_0x537a5a,_0x494d9c),ig['game']['load']('music'),this['size']={
'x':this['btnImage']['width'],'y':this['btnImage']['height']
},this['animSheet']=new ig['AnimationSheet'](this['btnImage']['path'],this['size']['x'],this['size']['y']),this['addAnim']('enabled',0x1,[0x0],!0x0),this['animSheet']=new ig['AnimationSheet'](this['btnImage2']['path'],this['size']['x'],this['size']['y']),this['addAnim']('disabled',0x1,[0x0],!0x0),this['currentAnim']=this['anims']['enabled'],ig['soundHandler']['checkBGM']()&&(this['currentAnim']=this['anims']['disabled']);

},'update':function(){

},'draw':function(){
this['parent']();

},'onClicked':function(){

},'onClicking':function(){

},'onReleased':function(){
this['isClick']||(ig['soundHandler']['sfxPlayer']['play']('click'),this['isClick']=!0x0,this['shakeEffect']());

},'shakeEffect':function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':-0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0x0
},0x32)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
ig['soundHandler']['checkBGM']()?(ig['soundHandler']['unmuteBGM'](!0x0),ig['game']['save']('music',!0x0)):(ig['soundHandler']['muteBGM'](!0x0),ig['game']['save']('music',!0x1)),this['currentAnim']=ig['soundHandler']['checkBGM']()?this['anims']['disabled']:this['anims']['enabled'],this['isClick']=!0x1;

}['bind'](this))['start']();

}['bind'](this))['start']();

}['bind'](this))['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-audio')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityButtonAudio=EntityButton['extend']({
'isOn':!0x0,'btnImage':new ig['Image']('media/graphics/sprites/btn-on.png'),'btnImage2':new ig['Image']('media/graphics/sprites/btn-off.png'),'isClick':!0x1,'init':function(_0x1ff9b6,_0x5360b1,_0x178fee){
_0x178fee=_0x178fee||{

},_0x178fee['btnImage']=this['btnImage'],this['parent'](_0x1ff9b6,_0x5360b1,_0x178fee),this['size']={
'x':this['btnImage']['width'],'y':this['btnImage']['height']
},this['animSheet']=new ig['AnimationSheet'](this['btnImage']['path'],this['size']['x'],this['size']['y']),this['addAnim']('enabled',0x1,[0x0],!0x0),this['animSheet']=new ig['AnimationSheet'](this['btnImage2']['path'],this['size']['x'],this['size']['y']),this['addAnim']('disabled',0x1,[0x0],!0x0),this['currentAnim']=this['anims']['enabled'],ig['soundHandler']['checkSFX']()&&(this['isOn']=!0x1,this['currentAnim']=this['anims']['disabled']);

},'update':function(){

},'draw':function(){
this['parent']();

},'onClicked':function(){

},'onClicking':function(){

},'onReleased':function(){
this['isClick']||(this['isOn']=!this['isOn'],this['isClick']=!0x0,ig['soundHandler']['sfxPlayer']['play']('click'),this['shakeEffect']());

},'toggleSFX':function(){
!0x0==ig['soundHandler']['checkSFX']()?(ig['soundHandler']['unmuteSFX'](!0x0),ig['game']['save']('sound',!0x0)):(ig['soundHandler']['muteSFX'](!0x0),ig['game']['save']('sound',!0x1)),this['isOn']=!ig['soundHandler']['checkSFX']();

},'shakeEffect':function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':-0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0x0
},0x32)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
this['toggleSFX'](),this['currentAnim']=this['isOn']?this['anims']['enabled']:this['anims']['disabled'],this['isClick']=!0x1;

}['bind'](this))['start']();

}['bind'](this))['start']();

}['bind'](this))['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.panel.settings')['requires']('impact.entity','game.entities.buttons.button-home','game.entities.buttons.button-music','game.entities.buttons.button-audio')['defines'](function(){
EntitySettings=ig['Entity']['extend']({
'isOn':!0x0,'tweenY':0x0,'alpha':0x0,'musicImage':new ig['Image']('media/graphics/sprites/icon-music.png'),'sfxImage':new ig['Image']('media/graphics/sprites/icon-sound.png'),'panelImage':new ig['Image']('media/graphics/sprites/popup.png'),'init':function(_0x335991,_0x1e8a14,_0x5d1a3f){
this['parent'](_0x335991,_0x1e8a14,_0x5d1a3f),this['zIndex']=_0x5d1a3f['zIndex'],this['size']={
'x':0x21a,'y':0x219
},this['pos']={
'x':ig['system']['width']/0x2-this['size']['x']/0x2+ig['game']['screen']['x'],'y':ig['system']['height']/0x2-this['size']['y']/0x2+ig['game']['screen']['y']
},this['tween']({
'alpha':0.3
},0.5)['start'](),this['btnHome']=ig['game']['spawnEntity'](EntityButtonHome,this['pos']['x']+this['size']['x']/0x2-59.5+ig['game']['screen']['x'],this['pos']['y']+this['size']['y']-0xc8+ig['game']['screen']['y'],{
'controller':this['controller'],'zIndex':this['zIndex']+0xa
}),this['btnMusic']=ig['game']['spawnEntity'](EntityButtonMusic,this['pos']['x']+this['size']['x']/0x2-38.5*0.3+ig['game']['screen']['x'],this['pos']['y']+this['size']['y']/0x2-105.5+ig['game']['screen']['y'],{
'zIndex':this['zIndex']+0xa
}),this['btnAudio']=ig['game']['spawnEntity'](EntityButtonAudio,this['pos']['x']+this['size']['x']/0x2-38.5*0.3+ig['game']['screen']['x'],this['pos']['y']+this['size']['y']/0x2+ig['game']['screen']['y'],{
'zIndex':this['zIndex']+0xa
}),ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent'](),this['btnHome']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2-1.5*(this['btnHome']['size']['x']/0x2),'y':this['pos']['y']+this['size']['y']/0x2+0x7d
},this['btnMusic']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2-0.3*(this['btnMusic']['size']['x']/0x2),'y':this['pos']['y']+this['size']['y']/0x2-105.5
},this['btnAudio']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2-0.3*(this['btnAudio']['size']['x']/0x2),'y':this['pos']['y']+this['size']['y']/0x2
};

},'repos':function(){
this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2+ig['game']['screen']['x'],this['pos']['y']=ig['system']['height']/0x2-this['size']['y']/0x2+ig['game']['screen']['y'];

},'tweenOut':function(){
this['tween']({
'pos':{
'y':this['pos']['y']+0x7d0
},'tweenY':0x7d0,'alpha':0x0
},0.5,{
'onComplete':function(){
this['btnHome']['kill'](),this['btnMusic']['kill'](),this['btnAudio']['kill'](),this['kill'](),this['isOn']=!0x1;

}['bind'](this)
})['start']();

},'draw':function(){
this['parent']();
var _0x54cf1b=ig['system']['context'];
_0x54cf1b['save'](),_0x54cf1b['fillStyle']='black',_0x54cf1b['globalAlpha']=this['alpha'],_0x54cf1b['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x54cf1b['globalAlpha']=0x1,this['panelImage']['draw'](ig['system']['width']/0x2-this['size']['x']/0x2,ig['system']['height']/0x2-this['size']['y']/0x2+this['tweenY']),_0x54cf1b['fillStyle']='black',_0x54cf1b['font']='bold\x2080px\x20bahnschrift',_0x54cf1b['textAlign']='center',_0x54cf1b['fillText'](_STRINGS['Game']['Settings'],ig['system']['width']/0x2-this['size']['x']/0x2+this['size']['x']/0x2,ig['system']['height']/0x2-this['size']['y']/0x2+0x50+this['tweenY']),this['musicImage']['draw'](ig['system']['width']/0x2-this['size']['x']/0x2+1.5*this['musicImage']['width'],ig['system']['height']/0x2-1.4*this['musicImage']['height']+this['tweenY']),this['sfxImage']['draw'](ig['system']['width']/0x2-this['size']['x']/0x2+1.5*this['sfxImage']['width'],ig['system']['height']/0x2+this['tweenY']),_0x54cf1b['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.main-controller')['requires']('impact.entity','game.entities.buttons.button-more-games','game.entities.buttons.button-play','game.entities.buttons.button-settings','game.entities.panel.settings')['defines'](function(){
EntityMainController=ig['Entity']['extend']({
'name':'main\x20controller','alpha':0x0,'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png'),'titleImage':new ig['Image']('media/graphics/sprites/title.png'),'bgImage':new ig['Image']('media/graphics/sprites/bg2.png'),'init':function(_0x1ee43c,_0x357be8,_0x58720a){
this['parent'](_0x1ee43c,_0x357be8,_0x58720a),this['buttonFullscreen']=ig['game']['spawnEntity'](ig['FullscreenButton'],0x14,0x14,{
'enterImage':this['enterImage'],'exitImage':this['exitImage']
}),this['btnPlay']=ig['game']['spawnEntity'](EntityButtonPlay,0x0,0x0,{
'controller':this
}),this['btnSettings']=ig['game']['spawnEntity'](EntityButtonSettings,0x0,0x0,{
'controller':this
}),this['btnMoreGames']=ig['game']['spawnEntity'](EntityButtonMoreGames,0x0,0x0,{
'controller':this
}),ig['game']['main']=this;

},'update':function(){
this['parent']();

},'spawnSettingPanel':function(){
this['settings']=ig['game']['spawnEntity'](EntitySettings,0x0,0x0,{
'controller':this,'zIndex':this['btnSettings']['zIndex']+0xa
});

},'tweenOutSettingPanel':function(){
this['settings']['tweenOut']();

},'disableButton':function(){
this['settings']['btnMusic']['isClick']=!0x0,this['settings']['btnAudio']['isClick']=!0x0;

},'jumpToIngame':function(){
this['btnPlay']['kill'](),this['btnMoreGames']['kill'](),this['buttonFullscreen']['kill'](),this['tween']({
'alpha':0x1
},0.5,{
'onComplete':function(){
ig['game']['loadLevel'](LevelInGame);

}['bind'](this)
})['start']();

},'draw':function(){
this['parent']();
var _0x5e6732=ig['system']['height']/0x2-0x96,_0x38b8b2=ig['system']['context'];
_0x38b8b2['save'](),_0x38b8b2['fillStyle']='#926E76',this['bgImage']['draw'](ig['system']['width']/0x2-this['bgImage']['width']/0x2,ig['system']['height']/0x2-this['bgImage']['height']/0x2),_0x38b8b2['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']/0x2-this['bgImage']['height']/0x2+0xa),_0x38b8b2['fillRect'](0x0,ig['system']['height']/0x2+this['bgImage']['height']/0x2,ig['system']['width'],ig['system']['height']/0x2-this['bgImage']['height']/0x2),this['bgImage']['draw'](ig['system']['width']/0x2-this['bgImage']['width'],ig['system']['height']/0x2-this['bgImage']['height']/0x2),this['bgImage']['draw'](ig['system']['width']/0x2+this['bgImage']['width']/0x2,ig['system']['height']/0x2-this['bgImage']['height']/0x2),this['titleImage']['draw'](ig['system']['width']/0x2-0.5*this['titleImage']['width'],_0x5e6732-0.5*this['titleImage']['height']),_0x38b8b2['fillStyle']='black',_0x38b8b2['globalAlpha']=this['alpha'],_0x38b8b2['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x38b8b2['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.main')['requires']('impact.image','game.entities.controller.main-controller','game.entities.pointer-selector')['defines'](function(){
LevelMain={
'entities':[{
'type':'EntityMainController','x':0x0,'y':0x0
},{
'type':'EntityPointerSelector','x':0x32,'y':0x32
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-paused')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityButtonPaused=EntityButton['extend']({
'zIndex':0x7d0,'name':'button\x20pause','pausedBtnImage':new ig['Image']('media/graphics/sprites/btn-pause.png'),'isClick':!0x1,'init':function(_0x3650ae,_0x4f5053,_0x376bc1){
_0x376bc1['btnImage']=this['pausedBtnImage'],this['parent'](_0x3650ae,_0x4f5053,_0x376bc1),this['pos']={
'x':ig['system']['width']-this['size']['x']-0x14,'y':0x14
},this['paddle']=ig['game']['getEntityByName']((this['isRight']?'right':'left')+'\x20paddle');

},'update':function(){
this['parent']();

},'repos':function(){
this['pos']['x']=ig['system']['width']+ig['game']['screen']['x']-this['size']['x']-0x14,this['pos']['y']=0x14+ig['game']['screen']['y'];

},'onClicked':function(){
if(!this['controller']['gameOverPanel']||!this['controller']['gameOverPanel']['isOn']){
if(!this['isClick']&&(!this['controller']['pausedPanel']||!this['controller']['pausedPanel']['isOn']))ig['soundHandler']['sfxPlayer']['play']('click'),this['isClick']=!0x0,this['shakeEffect']();

}
},'onReleased':function(){

},'shakeEffect':function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':-0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0x0
},0x32)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
this['controller']['spawnPausePanel'](),this['isClick']=!0x1;

}['bind'](this))['start']();

}['bind'](this))['start']();

}['bind'](this))['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-replay')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityButtonReplay=EntityButton['extend']({
'zIndex':0x7d0,'replayBtnImage':new ig['Image']('media/graphics/sprites/btn-replay.png'),'isClick':!0x1,'init':function(_0x29bf98,_0x9dbda2,_0xd4de93){
_0xd4de93['btnImage']=this['replayBtnImage'],this['parent'](_0x29bf98,_0x9dbda2,_0xd4de93);

},'clicked':function(){
this['isClick']||(ig['soundHandler']['sfxPlayer']['play']('click'),this['isClick']=!0x0,this['controller']['disableButton'](),this['shakeEffect']());

},'shakeEffect':function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':-0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0x0
},0x32)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
this['controller']['gameOverPanel']&&this['controller']['tweenOutGameOverPanel'](),this['controller']['pausedPanel']&&ig['game']['loadLevel'](LevelInGame);

}['bind'](this))['start']();

}['bind'](this))['start']();

}['bind'](this))['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-revive')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityButtonRevive=EntityButton['extend']({
'isClick':!0x1,'init':function(_0x546698,_0x327363,_0xc04691){
_0xc04691['btnImage']=this['playBtnImage'],this['parent'](_0x546698,_0x327363,_0xc04691);

},'draw':function(){
this['parent']();
var _0x318808=ig['system']['context'];
_0x318808['save'](),_0x318808['fillStyle']='#27B573',_0x318808['font']='bold\x2030px\x20arial',_0x318808['textAlign']='center',_0x318808['fillText']('REVIVE',ig['system']['width']/0x2,ig['system']['height']/0x2+0x15e-0x85),_0x318808['restore']();

},'onClicked':function(){

},'onReleased':function(){
this['isClick']||(ig['soundHandler']['sfxPlayer']['play']('click'),this['isClick']=!0x0,this['shakeEffect']());

},'shakeEffect':function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':-0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0x0
},0x32)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
ig['game']['controller']['revive'](),this['isClick']=!0x1;

}['bind'](this))['start']();

}['bind'](this))['start']();

}['bind'](this))['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.panel.game-over')['requires']('impact.entity','game.entities.buttons.button-replay','game.entities.buttons.button-home','game.entities.buttons.button-revive')['defines'](function(){
EntityGameOver=ig['Entity']['extend']({
'zIndex':0x4b0,'gravityFactor':0x0,'isOn':!0x0,'alpha':0x0,'tweenY':0x0,'panelImage':new ig['Image']('media/graphics/sprites/gameover-popup.png'),'scoreImage':new ig['Image']('media/graphics/sprites/score-popup.png'),'bestImage':new ig['Image']('media/graphics/sprites/best-popup.png'),'init':function(_0x32d803,_0x9cd409,_0x5c04db){
this['parent'](_0x32d803,_0x9cd409,_0x5c04db),ig['soundHandler']['sfxPlayer']['play']('gameover'),this['controller']['eventPressing']=!0x0,this['best']=ig['game']['load']('score'),this['best']<this['controller']['score']&&(ig['game']['save']('score',this['controller']['score']),this['best']=ig['game']['load']('score')),this['size']={
'x':0x21a,'y':0x219
},this['pos']={
'x':ig['system']['width']/0x2-this['size']['x']/0x2+ig['game']['screen']['x'],'y':ig['system']['height']/0x2-this['size']['y']/0x2+ig['game']['screen']['y']
},this['btnReplay']=ig['game']['spawnEntity'](EntityButtonReplay,this['pos']['x']+this['size']['x']/0x2+ig['game']['screen']['x'],this['pos']['y']+this['size']['y']-0x96+ig['game']['screen']['y'],{
'controller':this['controller']
}),this['btnHome']=ig['game']['spawnEntity'](EntityButtonHome,this['pos']['x']+this['size']['x']/0x2-107.8+ig['game']['screen']['x'],this['pos']['y']+this['size']['y']-0x96+ig['game']['screen']['y'],{
'controller':this['controller']
}),this['tween']({
'alpha':0.3
},0.5)['start'](),ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent'](),this['btnHome']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2-1.4*this['btnHome']['size']['x'],'y':this['pos']['y']+this['size']['y']-0x96
},this['btnReplay']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2,'y':this['pos']['y']+this['size']['y']-0x96
};

},'repos':function(){
this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2+ig['game']['screen']['x'],this['pos']['y']=ig['system']['height']/0x2-this['size']['y']/0x2+ig['game']['screen']['y'];

},'tweenOut':function(){
this['tween']({
'pos':{
'y':this['pos']['y']+0x7d0
},'tweenY':0x7d0,'alpha':0x0
},0.5,{
'onComplete':function(){
this['isOn']=!0x1,ig['game']['loadLevel'](LevelInGame);

}['bind'](this)
})['start']();

},'draw':function(){
this['parent']();
var _0x240930=ig['system']['context'];
_0x240930['save'](),_0x240930['fillStyle']='black',_0x240930['globalAlpha']=this['alpha'],_0x240930['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x240930['globalAlpha']=0x1,this['panelImage']['draw'](ig['system']['width']/0x2-this['size']['x']/0x2,ig['system']['height']/0x2-this['size']['y']/0x2+this['tweenY']),this['scoreImage']['draw'](ig['system']['width']/0x2-1.15*(this['scoreImage']['width']/0x2),ig['system']['height']/0x2-1.5*this['scoreImage']['height']+this['tweenY']),this['bestImage']['draw'](ig['system']['width']/0x2-1.15*(this['bestImage']['width']/0x2),ig['system']['height']/0x2-0x1e+this['tweenY']),_0x240930['fillStyle']='#3B2313',_0x240930['textAlign']='center',_0x240930['font']='40px\x20bahnschrift',_0x240930['fillText'](this['controller']['score'],ig['system']['width']/0x2-0xf,ig['system']['height']/0x2-this['size']['y']/0x2+0xd0+this['tweenY']),_0x240930['fillText'](this['best'],ig['system']['width']/0x2-0xf,ig['system']['height']/0x2-this['size']['y']/0x2+0x148+this['tweenY']),_0x240930['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.grid')['requires']('impact.entity')['defines'](function(){
EntityGrid=ig['Entity']['extend']({
'zIndex':0x3e8,'boardImage':new ig['Image']('media/graphics/sprites/board.png'),'tileEmptyImage':new ig['Image']('media/graphics/sprites/tile-empty.png'),'size':{
'x':0x2bc,'y':0x2bc
},'init':function(_0x5cf7f7,_0x4f42c9,_0x25198e){
this['parent'](_0x5cf7f7,_0x4f42c9,_0x25198e),this['pos']={
'x':ig['system']['width']/0x2-this['size']['x']/0x2,'y':ig['system']['height']/0x2-this['size']['y']/0x2
};

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x582ddf=0x0,_0x4eead4=0x0,_0x567d89=ig['system']['width']/0x2-this['size']['x']/0x2,_0x8318e9=ig['system']['height']/0x2-this['size']['y']/0x2,_0x442134=ig['system']['context'];
_0x442134['save'](),this['boardImage']['draw'](_0x567d89,_0x8318e9);
for(var _0x1bf48b=0x0;
0x10>_0x1bf48b;
_0x1bf48b++)0x4==_0x1bf48b&&(_0x582ddf=0x0,_0x4eead4=0xaa),0x8==_0x1bf48b&&(_0x582ddf=0x0,_0x4eead4+=0xaa),0xc==_0x1bf48b&&(_0x582ddf=0x0,_0x4eead4+=0xaa),this['tileEmptyImage']['draw'](_0x567d89+0x14+_0x582ddf,_0x8318e9+0x14+_0x4eead4),_0x582ddf+=0xaa;
_0x442134['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.square')['requires']('impact.entity')['defines'](function(){
EntitySquare=ig['Entity']['extend']({
'zIndex':0x3e8,'value':0x2,'doubleValue':!0x1,'size':{
'x':0x96,'y':0x96
},'alpha':0x0,'alphaText':0x0,'timeScale':0.3,'textSize':0x64,'textSizeTmp':0x64,'isTween':!0x1,'isDecreaseTxtSize':!0x1,'n':0x1,'valueMark':0x64,'bgColor':'#FDD0A8','textColor':'#76321B','posTmp':{
'x':0x0,'y':0x0
},'init':function(_0x447dc9,_0x3f9fb4,_0x2e702e){
this['parent'](_0x447dc9,_0x3f9fb4,_0x2e702e),this['posTmp']={
'x':this['pos']['x'],'y':this['pos']['y']
},this['tween']({
'alpha':0x1
},this['timeScale'])['start']();

},'update':function(){
this['parent']();

},'repos':function(){

},'tweenX':function(_0x2c6e50){
this['tween']({
'pos':{
'x':this['controller']['grid']['pos']['x']+0x14+0xaa*_0x2c6e50
}
},0.095,{
'onComplete':function(){

}['bind'](this)
})['start']();

},'tweenY':function(_0x3243a0){
this['tween']({
'pos':{
'y':this['controller']['grid']['pos']['y']+0x14+0xaa*_0x3243a0
}
},0.095,{
'onComplete':function(){

}['bind'](this)
})['start']();

},'draw':function(){
this['parent']();
var _0x2c3f7f=ig['system']['context'];
_0x2c3f7f['save'](),_0x2c3f7f['fillStyle']=this['bgColor'],_0x2c3f7f['globalAlpha']=this['alpha'],_0x2c3f7f['fillRect'](this['pos']['x']-ig['game']['screen']['x'],this['pos']['y']-ig['game']['screen']['y'],this['size']['x'],this['size']['y']),_0x2c3f7f['fillStyle']=this['textColor'],0x1<this['value']/this['valueMark']&&!this['isDecreaseTxtSize']&&(this['isDecreaseTxtSize']=!0x0,this['textSizeTmp']=this['textSize']=0x64-0x14*this['n'],this['valueMark']*=0xa,0x4>this['n']&&(this['n']+=0x1)),this['doubleValue']&&!this['isTween']&&(this['isTween']=!0x0,this['doubleValue']=!0x1,0x80==this['value']&&console['log'](this['textSizeTmp']),this['tween']({
'textSize':0x0
},0.04,{
'onComplete':function(){
this['tween']({
'textSize':this['textSizeTmp']
},0.04,{
'onComplete':function(){
this['isTween']=!0x1;

}['bind'](this)
})['start']();

}['bind'](this)
})['start']()),_0x2c3f7f['font']='bold\x20'+this['textSize']+'px\x20bahnschrift',_0x2c3f7f['textAlign']='center',_0x2c3f7f['fillText'](this['value'],this['pos']['x']+this['size']['x']/0x2-ig['game']['screen']['x'],this['pos']['y']+this['size']['y']/0x2+0.35*this['textSize']-ig['game']['screen']['y']),_0x2c3f7f['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.ingame-controller')['requires']('impact.entity','game.entities.buttons.button-paused','game.entities.panel.game-over','game.entities.ingame.grid','game.entities.ingame.square')['defines'](function(){
EntityIngameController=ig['Entity']['extend']({
'name':'ingame\x20controller','alpha':0x1,'square':[],'score':0x0,'best':0x0,'sizeTxt':0x1e,'timeScale':0.3,'isPlaySfx':!0x1,'eventPressing':!0x1,'pausedPanel':null,'gameOverPanel':null,'bgImage':new ig['Image']('media/graphics/sprites/bg.png'),'bestImage':new ig['Image']('media/graphics/sprites/best-score.png'),'scoreImage':new ig['Image']('media/graphics/sprites/score.png'),'isClick':!0x1,'isStart':!0x1,'init':function(_0x148fda,_0x573b71,_0x4c41ce){
this['parent'](_0x148fda,_0x573b71,_0x4c41ce),this['tween']({
'alpha':0x0
},0.5)['start'](),this['tween']({
'sizeTxt':0x1c
},0.8,{
'loop':ig['Tween']['Loop']['Reverse']
})['start'](),this['btnPause']=ig['game']['spawnEntity'](EntityButtonPaused,0x0,0x0,{
'controller':this
}),this['grid']=ig['game']['spawnEntity'](EntityGrid,0x0,0x0,{
'controller':this
}),this['generateSquare'](),this['generateSquare'](),ig['game']['sortEntitiesDeferred']();

},'generateSquare':function(){
var _0x1ade06=Math['floor'](0x4*Math['random']())+0x0,_0x426f14=Math['floor'](0x4*Math['random']())+0x0,_0x1ade06=this['grid']['pos']['x']+0x14+0xaa*_0x1ade06,_0x426f14=this['grid']['pos']['y']+0x14+0xaa*_0x426f14,_0x33a083=this['square']['map'](function(_0x35e4f1){
return''+_0x35e4f1['posTmp']['x']+'\x20'+_0x35e4f1['posTmp']['y'];

});
do _0x1ade06=Math['floor'](0x4*Math['random']())+0x0,_0x426f14=Math['floor'](0x4*Math['random']())+0x0,_0x1ade06=this['grid']['pos']['x']+0x14+0xaa*_0x1ade06,_0x426f14=this['grid']['pos']['y']+0x14+0xaa*_0x426f14;
while(_0x33a083['includes'](''+_0x1ade06+'\x20'+_0x426f14));
0x8==this['square']['length']&&(this['timeScale']=0.2),0xb==this['square']['length']&&(this['timeScale']=0.1),_0x33a083=ig['game']['spawnEntity'](EntitySquare,_0x1ade06,_0x426f14,{
'controller':this,'value':0x2,'timeScale':this['timeScale']
}),this['square']['push'](_0x33a083);

},'update':function(){
this['parent'](),ig['game']['io']['press']('click')&&!this['isClick']&&(this['isClick']=!0x0,this['mousePos']=ig['game']['io']['getClickPos']());
if(ig['game']['io']['release']('click')&&null==this['gameOverPanel']&&null==this['pausedPanel']&&this['isClick']){
this['mouseLastPos']=ig['game']['io']['getLastClickPos'](),this['movement']=!0x1,this['mouseLastPos']['x']<this['mousePos']['x']-0x1e&&this['mouseLastPos']['y']>this['mousePos']['y']-0x50&&(this['mouseLastPos']['y']<this['mousePos']['y']+0x50&&!this['eventPressing'])&&(this['isStart']||(this['isStart']=!0x0),this['eventPressing']=!0x0,this['moveLeft']()),this['mouseLastPos']['x']>this['mousePos']['x']+0x1e&&this['mouseLastPos']['y']>this['mousePos']['y']-0x50&&(this['mouseLastPos']['y']<this['mousePos']['y']+0x50&&!this['eventPressing'])&&(this['isStart']||(this['isStart']=!0x0),this['eventPressing']=!0x0,this['moveRight']()),this['mouseLastPos']['y']>this['mousePos']['y']+0x1e&&this['mouseLastPos']['x']<this['mousePos']['x']+0x82&&(this['mouseLastPos']['x']>this['mousePos']['x']-0x82&&!this['eventPressing'])&&(this['isStart']||(this['isStart']=!0x0),this['eventPressing']=!0x0,this['moveDown']()),this['mouseLastPos']['y']<this['mousePos']['y']-0x1e&&this['mouseLastPos']['x']<this['mousePos']['x']+0x82&&(this['mouseLastPos']['x']>this['mousePos']['x']-0x82&&!this['eventPressing'])&&(this['isStart']||(this['isStart']=!0x0),this['eventPressing']=!0x0,this['moveUp']());
try{
setTimeout(function(){
for(var _0x16b243=[],_0x3eec3d=0x0;
_0x3eec3d<this['square']['length'];
_0x3eec3d++)for(var _0x44dee2=0x0;
_0x44dee2<this['square']['length'];
_0x44dee2++)_0x3eec3d!=_0x44dee2&&this['square'][_0x3eec3d]['posTmp']['x']==this['square'][_0x44dee2]['posTmp']['x']&&this['square'][_0x3eec3d]['posTmp']['y']==this['square'][_0x44dee2]['posTmp']['y']&&(this['requireForBgm']=!0x0,_0x16b243['find'](function(_0x20211b){
return _0x20211b['posTmp']['x']==this['square'][_0x3eec3d]['posTmp']['x']&&_0x20211b['posTmp']['y']==this['square'][_0x3eec3d]['posTmp']['y'];

}['bind'](this))||(_0x16b243['push'](this['square'][_0x3eec3d]),this['square'][_0x44dee2]['isDecreaseTxtSize']=!0x1,this['square'][_0x44dee2]['value']*=0x2,this['square'][_0x44dee2]['valueMark']=this['square'][_0x3eec3d]['valueMark'],this['square'][_0x44dee2]['doubleValue']=!0x0,this['score']+=this['square'][_0x44dee2]['value'],0x4==this['square'][_0x44dee2]['value']&&(this['square'][_0x44dee2]['bgColor']='#F79C8F'),0x8==this['square'][_0x44dee2]['value']&&(this['square'][_0x44dee2]['bgColor']='#F26E67'),0x10==this['square'][_0x44dee2]['value']&&(this['square'][_0x44dee2]['bgColor']='#BD5464'),this['square'][_0x3eec3d]['kill'](),this['square']['splice'](_0x3eec3d,0x1)));
this['requireForBgm']&&(ig['soundHandler']['sfxPlayer']['play']('merging'),this['requireForBgm']=!0x1);
if(0x10==this['square']['length']){
var _0x4a35e0=!0x0;
this['square']['forEach'](function(_0x4cfbce){
var _0x40ecf3=this['square']['find'](function(_0x1870bc){
return _0x4cfbce['posTmp']['x']==_0x1870bc['posTmp']['x']&&_0x4cfbce['posTmp']['y']-0xaa==_0x1870bc['posTmp']['y'];

}['bind'](this)),_0x31009e=this['square']['find'](function(_0x23d4bb){
return _0x4cfbce['posTmp']['x']+0xaa==_0x23d4bb['posTmp']['x']&&_0x4cfbce['posTmp']['y']==_0x23d4bb['posTmp']['y'];

}['bind'](this)),_0x360ceb=this['square']['find'](function(_0x207ec4){
return _0x4cfbce['posTmp']['x']==_0x207ec4['posTmp']['x']&&_0x4cfbce['posTmp']['y']+0xaa==_0x207ec4['posTmp']['y'];

}['bind'](this)),_0x5e632f=this['square']['find'](function(_0x3ae825){
return _0x4cfbce['posTmp']['x']-0xaa==_0x3ae825['posTmp']['x']&&_0x4cfbce['posTmp']['y']==_0x3ae825['posTmp']['y'];

}['bind'](this));
if(_0x40ecf3&&_0x40ecf3['value']==_0x4cfbce['value']||_0x31009e&&_0x31009e['value']==_0x4cfbce['value']||_0x360ceb&&_0x360ceb['value']==_0x4cfbce['value']||_0x5e632f&&_0x5e632f['value']==_0x4cfbce['value'])_0x4a35e0=!0x1;

}['bind'](this)),_0x4a35e0&&(this['gameOverPanel']=ig['game']['spawnEntity'](EntityGameOver,0x0,0x0,{
'controller':this
}));

}
}['bind'](this),0x8);

}catch(_0x488906){
console['log'](_0x488906);

}this['movement']&&this['generateSquare'](),this['isClick']=this['eventPressing']=!0x1;

}if(ig['game']['io']['press']('moveup')&&null==this['pausedPanel']&&null==this['gameOverPanel']||ig['game']['io']['press']('movedown')&&null==this['pausedPanel']&&null==this['gameOverPanel']||ig['game']['io']['press']('moveleft')&&null==this['pausedPanel']&&null==this['gameOverPanel']||ig['game']['io']['press']('moveright')&&null==this['pausedPanel']&&null==this['gameOverPanel']){
this['isStart']||(this['isStart']=!0x0),this['movement']=!0x1,ig['game']['io']['press']('moveup')&&!this['eventPressing']&&(this['eventPressing']=!0x0,this['moveUp']()),ig['game']['io']['press']('movedown')&&!this['eventPressing']&&(this['eventPressing']=!0x0,this['moveDown']()),ig['game']['io']['press']('moveleft')&&!this['eventPressing']&&(this['eventPressing']=!0x0,this['moveLeft']()),ig['game']['io']['press']('moveright')&&!this['eventPressing']&&(this['eventPressing']=!0x0,this['moveRight']());
try{
setTimeout(function(){
for(var _0x35205b=[],_0x47abe0=0x0;
_0x47abe0<this['square']['length'];
_0x47abe0++)for(var _0x5cc3f1=0x0;
_0x5cc3f1<this['square']['length'];
_0x5cc3f1++)_0x47abe0!=_0x5cc3f1&&this['square'][_0x47abe0]['posTmp']['x']==this['square'][_0x5cc3f1]['posTmp']['x']&&this['square'][_0x47abe0]['posTmp']['y']==this['square'][_0x5cc3f1]['posTmp']['y']&&(this['requireForBgm']=!0x0,_0x35205b['find'](function(_0x418ae2){
return _0x418ae2['posTmp']['x']==this['square'][_0x47abe0]['posTmp']['x']&&_0x418ae2['posTmp']['y']==this['square'][_0x47abe0]['posTmp']['y'];

}['bind'](this))||(_0x35205b['push'](this['square'][_0x47abe0]),this['square'][_0x5cc3f1]['isDecreaseTxtSize']=!0x1,this['square'][_0x5cc3f1]['value']*=0x2,this['square'][_0x5cc3f1]['valueMark']=this['square'][_0x47abe0]['valueMark'],this['square'][_0x5cc3f1]['doubleValue']=!0x0,this['score']+=this['square'][_0x5cc3f1]['value'],0x4==this['square'][_0x5cc3f1]['value']&&(this['square'][_0x5cc3f1]['bgColor']='#F79C8F'),0x8==this['square'][_0x5cc3f1]['value']&&(this['square'][_0x5cc3f1]['bgColor']='#F26E67'),0x10==this['square'][_0x5cc3f1]['value']&&(this['square'][_0x5cc3f1]['bgColor']='#BD5464'),this['square'][_0x47abe0]['kill'](),this['square']['splice'](_0x47abe0,0x1)));
this['requireForBgm']&&(ig['soundHandler']['sfxPlayer']['play']('merging'),this['requireForBgm']=!0x1);
if(0x10==this['square']['length']){
var _0x45b99c=!0x0;
this['square']['forEach'](function(_0x543228){
var _0x27c66d=this['square']['find'](function(_0xe8b329){
return _0x543228['posTmp']['x']==_0xe8b329['posTmp']['x']&&_0x543228['posTmp']['y']-0xaa==_0xe8b329['posTmp']['y'];

}['bind'](this)),_0x371b08=this['square']['find'](function(_0x1dd697){
return _0x543228['posTmp']['x']+0xaa==_0x1dd697['posTmp']['x']&&_0x543228['posTmp']['y']==_0x1dd697['posTmp']['y'];

}['bind'](this)),_0x306b1c=this['square']['find'](function(_0x1d6c21){
return _0x543228['posTmp']['x']==_0x1d6c21['posTmp']['x']&&_0x543228['posTmp']['y']+0xaa==_0x1d6c21['posTmp']['y'];

}['bind'](this)),_0x2e9f8b=this['square']['find'](function(_0x31caae){
return _0x543228['posTmp']['x']-0xaa==_0x31caae['posTmp']['x']&&_0x543228['posTmp']['y']==_0x31caae['posTmp']['y'];

}['bind'](this));
if(_0x27c66d&&_0x27c66d['value']==_0x543228['value']||_0x371b08&&_0x371b08['value']==_0x543228['value']||_0x306b1c&&_0x306b1c['value']==_0x543228['value']||_0x2e9f8b&&_0x2e9f8b['value']==_0x543228['value'])_0x45b99c=!0x1;

}['bind'](this)),_0x45b99c&&(this['gameOverPanel']=ig['game']['spawnEntity'](EntityGameOver,0x0,0x0,{
'controller':this
}));

}
}['bind'](this),0x8);

}catch(_0x58856f){
console['log'](_0x58856f);

}this['movement']&&this['generateSquare'](),this['eventPressing']=!0x1;

}
},'moveLeft':function(){
for(var _0x3848dc=this['grid']['pos']['y']+0x14;
_0x3848dc<=this['grid']['pos']['y']+0x14+0x1fe;
_0x3848dc+=0xaa)for(var _0xd29285=['free','free','free','free'],_0xaeb3c7=this['grid']['pos']['x']+0x14;
_0xaeb3c7<=this['grid']['pos']['x']+0x14+0x1fe;
_0xaeb3c7+=0xaa)this['square']['forEach'](function(_0x17b1fd){
if(_0x17b1fd['posTmp']['y']==_0x3848dc&&_0x17b1fd['posTmp']['x']==_0xaeb3c7){
var _0x5aa54c=-0x1==_0xd29285['indexOf']('occupied')?_0xd29285['indexOf']('free'):_0xd29285['indexOf']('occupied'),_0x58ead8=_0x17b1fd['posTmp']['x'];
if(_0x5aa54c==_0xd29285['indexOf']('free'))_0x17b1fd['posTmp']['x']!=this['grid']['pos']['x']+0x14+0xaa*_0x5aa54c&&(this['reqForMoveSfx']=!0x0),_0x17b1fd['posTmp']['x']=this['grid']['pos']['x']+0x14+0xaa*_0x5aa54c,_0x17b1fd['tweenX'](_0x5aa54c),_0xd29285[_0x5aa54c]='occupied';
else{
if(_0x5aa54c==_0xd29285['indexOf']('occupied')){
var _0x24dc3b=this['square']['find'](function(_0x41afc5){
return _0x41afc5['posTmp']['x']==this['grid']['pos']['x']+0x14+0xaa*_0x5aa54c&&_0x41afc5['posTmp']['y']==_0x3848dc;

}['bind'](this));
_0x24dc3b&&_0x24dc3b['value']==_0x17b1fd['value']?(_0x17b1fd['posTmp']['x']!=this['grid']['pos']['x']+0x14+0xaa*_0x5aa54c&&(this['reqForMoveSfx']=!0x0),_0x17b1fd['posTmp']['x']=this['grid']['pos']['x']+0x14+0xaa*_0x5aa54c,_0x17b1fd['tweenX'](_0x5aa54c),_0xd29285[_0x5aa54c]='blocked'):(_0x17b1fd['posTmp']['x']!=this['grid']['pos']['x']+0x14+0xaa*(_0x5aa54c+0x1)&&(this['reqForMoveSfx']=!0x0),_0x17b1fd['posTmp']['x']=this['grid']['pos']['x']+0x14+0xaa*(_0x5aa54c+0x1),_0x17b1fd['tweenX'](_0x5aa54c+0x1),_0xd29285[_0x5aa54c]='blocked',_0xd29285[_0x5aa54c+0x1]='occupied');

}
}_0x17b1fd['posTmp']['x']!=_0x58ead8&&(this['movement']=!0x0);

}
}['bind'](this));
this['reqForMoveSfx']&&(ig['soundHandler']['sfxPlayer']['play']('move'),this['reqForMoveSfx']=!0x1);

},'moveRight':function(){
for(var _0x45c33c=this['grid']['pos']['y']+0x14;
_0x45c33c<=this['grid']['pos']['y']+0x14+0x1fe;
_0x45c33c+=0xaa)for(var _0x351f10=['free','free','free','free'],_0x5ea1d2=this['grid']['pos']['x']+0x14+0x1fe;
0x0<=_0x5ea1d2;
_0x5ea1d2-=0xaa)this['square']['forEach'](function(_0x17d5c7){
if(_0x17d5c7['posTmp']['y']==_0x45c33c&&_0x17d5c7['posTmp']['x']==_0x5ea1d2){
var _0x249b7b=-0x1==_0x351f10['lastIndexOf']('occupied')?_0x351f10['lastIndexOf']('free'):_0x351f10['lastIndexOf']('occupied'),_0x3e6701=_0x17d5c7['posTmp']['x'];
if(_0x249b7b==_0x351f10['lastIndexOf']('free'))_0x17d5c7['posTmp']['x']!=this['grid']['pos']['x']+0x14+0xaa*_0x249b7b&&(this['reqForMoveSfx']=!0x0),_0x17d5c7['posTmp']['x']=this['grid']['pos']['x']+0x14+0xaa*_0x249b7b,_0x17d5c7['tweenX'](_0x249b7b),_0x351f10[_0x249b7b]='occupied';
else{
if(_0x249b7b==_0x351f10['lastIndexOf']('occupied')){
var _0x14878f=this['square']['find'](function(_0x365122){
return _0x365122['posTmp']['x']==this['grid']['pos']['x']+0x14+0xaa*_0x249b7b&&_0x365122['pos']['y']==_0x45c33c;

}['bind'](this));
_0x14878f&&_0x14878f['value']==_0x17d5c7['value']?(_0x17d5c7['posTmp']['x']!=this['grid']['pos']['x']+0x14+0xaa*_0x249b7b&&(this['reqForMoveSfx']=!0x0),_0x17d5c7['posTmp']['x']=this['grid']['pos']['x']+0x14+0xaa*_0x249b7b,_0x17d5c7['tweenX'](_0x249b7b),_0x351f10[_0x249b7b]='blocked'):(_0x17d5c7['posTmp']['x']!=this['grid']['pos']['x']+0x14+0xaa*(_0x249b7b-0x1)&&(this['reqForMoveSfx']=!0x0),_0x17d5c7['posTmp']['x']=this['grid']['pos']['x']+0x14+0xaa*(_0x249b7b-0x1),_0x17d5c7['tweenX'](_0x249b7b-0x1),_0x351f10[_0x249b7b]='blocked',_0x351f10[_0x249b7b-0x1]='occupied');

}
}_0x17d5c7['posTmp']['x']!=_0x3e6701&&(this['movement']=!0x0);

}
}['bind'](this));
this['reqForMoveSfx']&&(ig['soundHandler']['sfxPlayer']['play']('move'),this['reqForMoveSfx']=!0x1);

},'moveDown':function(){
for(var _0x1658be=this['grid']['pos']['x']+0x14;
_0x1658be<=this['grid']['pos']['x']+0x14+0x1fe;
_0x1658be+=0xaa)for(var _0x523343=['free','free','free','free'],_0x55c3a4=this['grid']['pos']['y']+0x14+0x1fe;
0x0<=_0x55c3a4;
_0x55c3a4-=0xaa)this['square']['forEach'](function(_0x3e8cab){
if(_0x3e8cab['posTmp']['x']==_0x1658be&&_0x3e8cab['posTmp']['y']==_0x55c3a4){
var _0x375f18=-0x1==_0x523343['lastIndexOf']('occupied')?_0x523343['lastIndexOf']('free'):_0x523343['lastIndexOf']('occupied'),_0x372120=_0x3e8cab['posTmp']['y'];
if(_0x375f18==_0x523343['lastIndexOf']('free'))_0x3e8cab['posTmp']['y']!=this['grid']['pos']['y']+0x14+0xaa*_0x375f18&&(this['reqForMoveSfx']=!0x0),_0x3e8cab['posTmp']['y']=this['grid']['pos']['y']+0x14+0xaa*_0x375f18,_0x3e8cab['tweenY'](_0x375f18),_0x523343[_0x375f18]='occupied';
else{
if(_0x375f18==_0x523343['lastIndexOf']('occupied')){
var _0x406c4f=this['square']['find'](function(_0x3ec973){
return _0x3ec973['posTmp']['y']==this['grid']['pos']['y']+0x14+0xaa*_0x375f18&&_0x3ec973['posTmp']['x']==_0x1658be;

}['bind'](this));
_0x406c4f&&_0x406c4f['value']==_0x3e8cab['value']?(_0x3e8cab['posTmp']['y']!=this['grid']['pos']['y']+0x14+0xaa*_0x375f18&&(this['reqForMoveSfx']=!0x0),_0x3e8cab['posTmp']['y']=this['grid']['pos']['y']+0x14+0xaa*_0x375f18,_0x3e8cab['tweenY'](_0x375f18),_0x523343[_0x375f18]='blocked'):(_0x3e8cab['posTmp']['y']!=this['grid']['pos']['y']+0x14+0xaa*(_0x375f18-0x1)&&(this['reqForMoveSfx']=!0x0),_0x3e8cab['posTmp']['y']=this['grid']['pos']['y']+0x14+0xaa*(_0x375f18-0x1),_0x3e8cab['tweenY'](_0x375f18-0x1),_0x523343[_0x375f18]='blocked',_0x523343[_0x375f18-0x1]='occupied');

}
}_0x3e8cab['posTmp']['y']!=_0x372120&&(this['movement']=!0x0);

}
}['bind'](this));
this['reqForMoveSfx']&&(ig['soundHandler']['sfxPlayer']['play']('move'),this['reqForMoveSfx']=!0x1);

},'moveUp':function(){
for(var _0x1472fe=this['grid']['pos']['x']+0x14;
_0x1472fe<=this['grid']['pos']['x']+0x14+0x1fe;
_0x1472fe+=0xaa)for(var _0x5a2e84=['free','free','free','free'],_0x57a822=this['grid']['pos']['y']+0x14;
_0x57a822<=this['grid']['pos']['y']+0x14+0x1fe;
_0x57a822+=0xaa)this['square']['forEach'](function(_0x2522a8){
if(_0x2522a8['posTmp']['x']==_0x1472fe&&_0x2522a8['posTmp']['y']==_0x57a822){
var _0x22c1e4=-0x1==_0x5a2e84['indexOf']('occupied')?_0x5a2e84['indexOf']('free'):_0x5a2e84['indexOf']('occupied'),_0x40d68d=_0x2522a8['posTmp']['y'];
if(_0x22c1e4==_0x5a2e84['indexOf']('free'))_0x2522a8['posTmp']['y']!=this['grid']['pos']['y']+0x14+0xaa*_0x22c1e4&&(this['reqForMoveSfx']=!0x0),_0x2522a8['posTmp']['y']=this['grid']['pos']['y']+0x14+0xaa*_0x22c1e4,_0x2522a8['tweenY'](_0x22c1e4),_0x5a2e84[_0x22c1e4]='occupied';
else{
if(_0x22c1e4==_0x5a2e84['indexOf']('occupied')){
var _0x3ad9f5=this['square']['find'](function(_0x363bfb){
return _0x363bfb['posTmp']['y']==this['grid']['pos']['y']+0x14+0xaa*_0x22c1e4&&_0x363bfb['posTmp']['x']==_0x1472fe;

}['bind'](this));
_0x3ad9f5&&_0x3ad9f5['value']==_0x2522a8['value']?(_0x2522a8['posTmp']['y']!=this['grid']['pos']['y']+0x14+0xaa*_0x22c1e4&&(this['reqForMoveSfx']=!0x0),_0x2522a8['posTmp']['y']=this['grid']['pos']['y']+0x14+0xaa*_0x22c1e4,_0x2522a8['tweenY'](_0x22c1e4),_0x5a2e84[_0x22c1e4]='blocked'):(_0x2522a8['posTmp']['y']!=this['grid']['pos']['y']+0x14+0xaa*(_0x22c1e4+0x1)&&(this['reqForMoveSfx']=!0x0),_0x2522a8['posTmp']['y']=this['grid']['pos']['y']+0x14+0xaa*(_0x22c1e4+0x1),_0x2522a8['tweenY'](_0x22c1e4+0x1),_0x5a2e84[_0x22c1e4]='blocked',_0x5a2e84[_0x22c1e4+0x1]='occupied');

}
}_0x2522a8['posTmp']['y']!=_0x40d68d&&(this['movement']=!0x0);

}
}['bind'](this));
this['reqForMoveSfx']&&(ig['soundHandler']['sfxPlayer']['play']('move'),this['reqForMoveSfx']=!0x1);

},'returnMainMenu':function(){
ig['game']['loadLevel'](LevelMain);

},'spawnPausePanel':function(){
this['pausedPanel']=ig['game']['spawnEntity'](EntityPaused,0x0,0x0,{
'controller':this
});

},'disableButton':function(){
this['pausedPanel']&&this['pausedPanel']['isOn']?(this['pausedPanel']['btnResume']['isClick']=!0x0,this['pausedPanel']['btnReplay']['isClick']=!0x0,this['pausedPanel']['btnHome']['isClick']=!0x0,this['pausedPanel']['btnMusic']['isClick']=!0x0,this['pausedPanel']['btnAudio']['isClick']=!0x0):this['gameOverPanel']&&this['gameOverPanel']['isOn']&&(this['gameOverPanel']['btnReplay']['isClick']=!0x0,this['gameOverPanel']['btnHome']['isClick']=!0x0);

},'tweenOutPausePanel':function(){
this['pausedPanel']['tweenOut'](),this['pausedPanel']=null;

},'tweenOutGameOverPanel':function(){
this['gameOverPanel']['tweenOut']();

},'draw':function(){
this['parent']();
var _0x5087bd=ig['system']['context'];
_0x5087bd['save'](),_0x5087bd['fillStyle']='#FAFBDE',this['bgImage']['draw'](ig['system']['width']/0x2-this['bgImage']['width']/0x2,ig['system']['height']/0x2-this['bgImage']['height']/0x2),_0x5087bd['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']/0x2-this['bgImage']['height']/0x2+0xa),_0x5087bd['fillRect'](0x0,ig['system']['height']/0x2+this['bgImage']['height']/0x2,ig['system']['width'],ig['system']['height']/0x2-this['bgImage']['height']/0x2),this['bgImage']['draw'](ig['system']['width']/0x2-this['bgImage']['width'],ig['system']['height']/0x2-this['bgImage']['height']/0x2),this['bgImage']['draw'](ig['system']['width']/0x2+this['bgImage']['width']/0x2,ig['system']['height']/0x2-this['bgImage']['height']/0x2),this['scoreImage']['draw'](0x14,0xa),1.43>window['innerWidth']/window['innerHeight']?this['bestImage']['draw'](0x14+this['scoreImage']['width']+0x32,0xd):this['bestImage']['draw'](0x14,0xa+this['scoreImage']['height']+0x32),_0x5087bd['globalAlpha']=this['alpha'],_0x5087bd['fillStyle']='#76321B',_0x5087bd['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x5087bd['globalAlpha']=0x1,_0x5087bd['font']='bold\x2035px\x20bahnschrift',_0x5087bd['textAlign']='center',_0x5087bd['fillText'](this['score'],0x14+this['scoreImage']['width']/0x2,0xa+1.5*this['scoreImage']['height']),1.43>window['innerWidth']/window['innerHeight']?_0x5087bd['fillText'](this['best'],0x14+this['bestImage']['width']+0x32+this['bestImage']['width']/0x2,0xa+1.5*this['scoreImage']['height']):_0x5087bd['fillText'](this['best'],0x14+this['bestImage']['width']/0x2,0x2*this['scoreImage']['height']+0x5a),this['isStart']||(_0x5087bd['font']='bold\x20'+this['sizeTxt']+'px\x20bahnschrift',_0x5087bd['fillText'](_STRINGS['Game']['Tutorial'],ig['system']['width']/0x2,this['grid']['pos']['y']+this['grid']['size']['y']+0x32-ig['game']['screen']['y'])),_0x5087bd['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-resume')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityButtonResume=EntityButton['extend']({
'btnImage':new ig['Image']('media/graphics/sprites/btn-resume.png'),'isClick':!0x1,'init':function(_0x4f893f,_0x7ad5e3,_0x3d6158){
_0x3d6158=_0x3d6158||{

},_0x3d6158['btnImage']=this['btnImage'],this['parent'](_0x4f893f,_0x7ad5e3,_0x3d6158);

},'update':function(){
this['parent']();

},'onClicked':function(){
this['isClick']||(ig['soundHandler']['sfxPlayer']['play']('click'),this['isClick']=!0x0,this['controller']['disableButton'](),this['shakeEffect']());

},'onClicking':function(){

},'onReleased':function(){

},'shakeEffect':function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':-0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0x0
},0x32)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
this['controller']['tweenOutPausePanel']();

}['bind'](this))['start']();

}['bind'](this))['start']();

}['bind'](this))['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.panel.paused')['requires']('impact.entity','game.entities.buttons.button-replay','game.entities.buttons.button-home','game.entities.buttons.button-music','game.entities.buttons.button-audio','game.entities.buttons.button-resume')['defines'](function(){
EntityPaused=ig['Entity']['extend']({
'zIndex':0x4b0,'isOn':!0x0,'alpha':0x0,'tweenY':0x0,'isOn':!0x0,'gravityFactor':0x0,'musicImage':new ig['Image']('media/graphics/sprites/icon-music.png'),'sfxImage':new ig['Image']('media/graphics/sprites/icon-sound.png'),'panelImage':new ig['Image']('media/graphics/sprites/paused-popup.png'),'init':function(_0xc88900,_0x1d1c90,_0x46f32c){
this['parent'](_0xc88900,_0x1d1c90,_0x46f32c),this['best']=ig['game']['load']('score'),this['size']={
'x':0x21a,'y':0x219
},this['pos']={
'x':ig['system']['width']/0x2-this['size']['x']/0x2+ig['game']['screen']['x'],'y':ig['system']['height']/0x2-this['size']['y']/0x2+ig['game']['screen']['y']
},this['tween']({
'alpha':0.3
},0.5)['start'](),this['btnResume']=ig['game']['spawnEntity'](EntityButtonResume,this['pos']['x']+this['size']['x']/0x2-57.75+ig['game']['screen']['x'],this['pos']['y']+this['size']['y']/0x2+0x7d+ig['game']['screen']['y'],{
'controller':this['controller']
}),this['btnReplay']=ig['game']['spawnEntity'](EntityButtonReplay,this['pos']['x']+this['size']['x']/0x2+0x4d+ig['game']['screen']['x'],this['pos']['y']+this['size']['y']/0x2+0x7d+ig['game']['screen']['y'],{
'controller':this['controller']
}),this['btnHome']=ig['game']['spawnEntity'](EntityButtonHome,this['pos']['x']+this['size']['x']/0x2-192.5+ig['game']['screen']['x'],this['pos']['y']+this['size']['y']/0x2+0x7d+ig['game']['screen']['y'],{
'controller':this['controller']
}),this['btnMusic']=ig['game']['spawnEntity'](EntityButtonMusic,this['pos']['x']+this['size']['x']/0x2-38.5*0.3+ig['game']['screen']['x'],this['pos']['y']+this['size']['y']/0x2-105.5+ig['game']['screen']['y']),this['btnAudio']=ig['game']['spawnEntity'](EntityButtonAudio,this['pos']['x']+this['size']['x']/0x2-38.5*0.3+ig['game']['screen']['x'],this['pos']['y']+this['size']['y']/0x2+ig['game']['screen']['y']),ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent'](),this['btnHome']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2-2.5*this['btnHome']['size']['x'],'y':this['pos']['y']+this['size']['y']/0x2+0x7d
},this['btnReplay']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2+this['btnReplay']['size']['x'],'y':this['pos']['y']+this['size']['y']/0x2+0x7d
},this['btnResume']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2-1.5*(this['btnResume']['size']['x']/0x2),'y':this['pos']['y']+this['size']['y']/0x2+0x7d
},this['btnMusic']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2-0.3*(this['btnMusic']['size']['x']/0x2),'y':this['pos']['y']+this['size']['y']/0x2-105.5
},this['btnAudio']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2-0.3*(this['btnAudio']['size']['x']/0x2),'y':this['pos']['y']+this['size']['y']/0x2
};

},'repos':function(){
this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2+ig['game']['screen']['x'],this['pos']['y']=ig['system']['height']/0x2-this['size']['y']/0x2+ig['game']['screen']['y'];

},'draw':function(){
this['parent']();
var _0x55027f=ig['system']['context'];
_0x55027f['save'](),_0x55027f['fillStyle']='black',_0x55027f['globalAlpha']=this['alpha'],_0x55027f['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x55027f['globalAlpha']=0x1,this['panelImage']['draw'](ig['system']['width']/0x2-this['size']['x']/0x2,ig['system']['height']/0x2-this['size']['y']/0x2+this['tweenY']),_0x55027f['fillStyle']='black',_0x55027f['font']='bold\x2080px\x20bahnschrift',_0x55027f['textAlign']='center',this['musicImage']['draw'](ig['system']['width']/0x2-this['size']['x']/0x2+1.5*this['musicImage']['width'],ig['system']['height']/0x2-1.4*this['musicImage']['height']+this['tweenY']),this['sfxImage']['draw'](ig['system']['width']/0x2-this['size']['x']/0x2+1.5*this['sfxImage']['width'],ig['system']['height']/0x2+this['tweenY']),_0x55027f['restore']();

},'tweenOut':function(){
this['tween']({
'pos':{
'y':this['pos']['y']+0x7d0
},'tweenY':0x7d0,'alpha':0x0
},0.5,{
'onComplete':function(){
this['btnResume']['kill'](),this['btnReplay']['kill'](),this['btnHome']['kill'](),this['btnMusic']['kill'](),this['btnAudio']['kill'](),this['kill'](),this['isOn']=!0x1;

}['bind'](this)
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.ingame')['requires']('impact.image','game.entities.controller.ingame-controller','game.entities.pointer-selector','game.entities.panel.game-over','game.entities.panel.paused')['defines'](function(){
LevelInGame={
'entities':[{
'type':'EntityIngameController','x':0x0,'y':0x0
},{
'type':'EntityPointerSelector','x':0x32,'y':0x32
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','game.plugin','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.main','game.levels.ingame')['defines'](function(){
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
'name':'2048-Forever','version':'1.0.0','frameworkVersion':'1.1.2','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['loadAudio'](),ig['sizeHandler']['resize']();
var _0x1f59db=ig['game']['load']('music');
if(!_0x1f59db)ig['soundHandler']['muteBGM']();
var _0x2e7d6c=ig['game']['load']('sound');
if(!_0x2e7d6c)ig['soundHandler']['muteSFX']();
this['finalize']();

},'initData':function(){
return this['sessionData']={
'sound':!![],'music':!![],'level':0x1,'score':0x0
};

},'loadAudio':function(){
!this['sessionData']['sound']?(ig['soundHandler']['sfxPlayer']['mute'](),ig['soundHandler']['sfxPlayer']['volume'](0.5)):(ig['soundHandler']['sfxPlayer']['unmute'](),ig['soundHandler']['sfxPlayer']['volume'](0.5)),!this['sessionData']['music']?(ig['soundHandler']['bgmPlayer']['mute'](),ig['soundHandler']['bgmPlayer']['volume'](0.2)):ig['soundHandler']['bgmPlayer']['volume'](0.2);

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x32e2fe=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x32e2fe,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x32e2fe);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x4ca9e1){
console['log'](_0x4ca9e1);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats'](),this['director']=new ig['Director'](this,[LevelOpening,LevelMain]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x4dcaa8){
console['log'](_0x4dcaa8),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);
(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled'])&&this['spawnEntity'](EntityPointerSelector,0x32,0x32);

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

},'showOverlay':function(_0x216d37){
for(i=0x0;
i<_0x216d37['length'];
i++){
if($('#'+_0x216d37[i]))$('#'+_0x216d37[i])['show']();
if(document['getElementById'](_0x216d37[i]))document['getElementById'](_0x216d37[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x466c8b){
for(i=0x0;
i<_0x466c8b['length'];
i++){
if($('#'+_0x466c8b[i]))$('#'+_0x466c8b[i])['hide']();
if(document['getElementById'](_0x466c8b[i]))document['getElementById'](_0x466c8b[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x4fc691=0x0;
_0x4fc691<this['entities']['length'];
_0x4fc691++){
this['entities'][_0x4fc691]['ignorePause']&&this['entities'][_0x4fc691]['update']();

}
},'checkWhilePaused':function(){
var _0xe5a07c={

};
for(var _0x31323b=0x0;
_0x31323b<this['entities']['length'];
_0x31323b++){
var _0x2fb1ef=this['entities'][_0x31323b];
if(_0x2fb1ef['ignorePause']){
if(_0x2fb1ef['type']==ig['Entity']['TYPE']['NONE']&&_0x2fb1ef['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x2fb1ef['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x2ef0a6={

},_0x372f79=Math['floor'](_0x2fb1ef['pos']['x']/this['cellSize']),_0x225f80=Math['floor'](_0x2fb1ef['pos']['y']/this['cellSize']),_0x292317=Math['floor']((_0x2fb1ef['pos']['x']+_0x2fb1ef['size']['x'])/this['cellSize'])+0x1,_0x31d387=Math['floor']((_0x2fb1ef['pos']['y']+_0x2fb1ef['size']['y'])/this['cellSize'])+0x1;
for(var _0x666a17=_0x372f79;
_0x666a17<_0x292317;
_0x666a17++){
for(var _0x2be761=_0x225f80;
_0x2be761<_0x31d387;
_0x2be761++){
if(!_0xe5a07c[_0x666a17])_0xe5a07c[_0x666a17]={

},_0xe5a07c[_0x666a17][_0x2be761]=[_0x2fb1ef];
else{
if(!_0xe5a07c[_0x666a17][_0x2be761])_0xe5a07c[_0x666a17][_0x2be761]=[_0x2fb1ef];
else{
var _0x434bef=_0xe5a07c[_0x666a17][_0x2be761];
for(var _0x1b662e=0x0;
_0x1b662e<_0x434bef['length'];
_0x1b662e++){
_0x2fb1ef['touches'](_0x434bef[_0x1b662e])&&!_0x2ef0a6[_0x434bef[_0x1b662e]['id']]&&(_0x2ef0a6[_0x434bef[_0x1b662e]['id']]=!![],ig['Entity']['checkPair'](_0x2fb1ef,_0x434bef[_0x1b662e]));

}_0x434bef['push'](_0x2fb1ef);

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
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x4ff177,_0x5027be,_0x22813e){
var _0x2fc192=_0x4ff177['canvas'];
_0x4ff177['clearRect'](0x0,0x0,_0x5027be,_0x22813e),_0x2fc192['style']['display']='none',_0x2fc192['offsetHeight'],_0x2fc192['style']['display']='inherit';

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
},'debugCL':function(_0x5c7afe){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x5c7afe)):(this['debug']['length']<0x32?this['debug']['push'](_0x5c7afe):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x5c7afe)),this['debugLine']++),console['log'](_0x5c7afe);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'drawVersion':function(){
if(typeof _SETTINGS['Versioning']!=='undefined'&&_SETTINGS['Versioning']!==null){
if(_SETTINGS['Versioning']['DrawVersion']){
var _0x22a209=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x22a209['save'](),_0x22a209['textBaseline']='bottom',_0x22a209['textAlign']='left',_0x22a209['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x22a209['fillStyle']=fillStyle||'#ffffff',_0x22a209['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x22a209['restore']();

}
}
}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x5df80f=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x5df80f,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x5df80f,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
