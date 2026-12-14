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
'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','Score':'Score','Time':'Time'
},'Results':{
'Title':'High\x20score'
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
'Enabled':!0x0,'Link':"",'NewWindow':!0x0
},'TapToStartAudioUnlock':{
'Enabled':!0x1
},'Gamecenter':{
'Enabled':!0x0
},'Versioning':{
'Version':'1.0.0','Build':'4','DisplayLog':!0x0,'DrawVersion':!0x0,'FontSize':'16px','FontFamily':'Arial','FillStyle':'#000000'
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
var _0x32c878=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0xf009e9=_0x32c878['MobileAdInGamePreroll'],_0x460253=_0xf009e9+_0x32c878['MobileAdInGamePreroll2'],_0x32c878=_0x460253+_0x32c878['MobileAdInGamePreroll3'],_0x42afd9=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x42afd9),_0x42afd9<=_0xf009e9?this['selectedOverlayName']='MobileAdInGamePreroll':_0x42afd9<=_0x460253?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x42afd9<=_0x32c878&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x49e032){
var _0x290f4c=_0x49e032,_0x1a99b4=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x290f4c+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x290f4c--,0x0>_0x290f4c&&(clearInterval(_0x1a99b4),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x115c50=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x5b1acd=_0x115c50['MobileAdInGameHeader'],_0x32ef96=_0x5b1acd+_0x115c50['MobileAdInGameHeader2'],_0x115c50=_0x32ef96+_0x115c50['MobileAdInGameHeader3'],_0x558d80=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x558d80),_0x558d80<=_0x5b1acd?this['selectedOverlayName']='MobileAdInGameHeader':_0x558d80<=_0x32ef96?this['selectedOverlayName']='MobileAdInGameHeader2':_0x558d80<=_0x115c50&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0xf592cf){
var _0x78ba8f=setInterval(function(){
_0xf592cf--,0x0>_0xf592cf&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x78ba8f));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x2c71db=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x44c41c=_0x2c71db['MobileAdInGameFooter'],_0x2cfcb1=_0x44c41c+_0x2c71db['MobileAdInGameFooter2'],_0x2c71db=_0x2cfcb1+_0x2c71db['MobileAdInGameFooter3'],_0x51d6a7=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x51d6a7),_0x51d6a7<=_0x44c41c?this['selectedOverlayName']='MobileAdInGameFooter':_0x51d6a7<=_0x2cfcb1?this['selectedOverlayName']='MobileAdInGameFooter2':_0x51d6a7<=_0x2c71db&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x19d5f4){
var _0x3d1c2c=setInterval(function(){
_0x19d5f4--,0x0>_0x19d5f4&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x3d1c2c));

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
var _0x307d11=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x261cbb=_0x307d11['MobileAdInGameEnd'],_0x4f849b=_0x261cbb+_0x307d11['MobileAdInGameEnd2'],_0x307d11=_0x4f849b+_0x307d11['MobileAdInGameEnd3'],_0x478a17=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x478a17),_0x478a17<=_0x261cbb?this['selectedOverlayName']='MobileAdInGameEnd':_0x478a17<=_0x4f849b?this['selectedOverlayName']='MobileAdInGameEnd2':_0x478a17<=_0x307d11&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x2bb303){
var _0x1ce291=_0x2bb303,_0x2819ac=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x1ce291+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x1ce291--,0x0>_0x1ce291&&(clearInterval(_0x2819ac),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x185a5e,_0x1fa3ad){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x185a5e['document']?_0x1fa3ad(_0x185a5e,!0x0):function(_0xb8ca3c){
if(!_0xb8ca3c['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x1fa3ad(_0xb8ca3c);

}:_0x1fa3ad(_0x185a5e);

}('undefined'!=typeof window?window:this,function(_0x39ae7b,_0xbbd114){
function _0x259cf4(_0x501c74,_0x3b6351){
_0x3b6351=_0x3b6351||_0x42041e;
var _0x1a1055=_0x3b6351['createElement']('script');
_0x1a1055['text']=_0x501c74,_0x3b6351['head']['appendChild'](_0x1a1055)['parentNode']['removeChild'](_0x1a1055);

}function _0x212248(_0x142490){
var _0x1357cc=!!_0x142490&&'length'in _0x142490&&_0x142490['length'],_0x2c2183=_0x40de46['type'](_0x142490);
return'function'!==_0x2c2183&&!_0x40de46['isWindow'](_0x142490)&&('array'===_0x2c2183||0x0===_0x1357cc||'number'==typeof _0x1357cc&&0x0<_0x1357cc&&_0x1357cc-0x1 in _0x142490);

}function _0x1aed65(_0x3fd7e5,_0x28b16c){
return _0x3fd7e5['nodeName']&&_0x3fd7e5['nodeName']['toLowerCase']()===_0x28b16c['toLowerCase']();

}function _0x56c066(_0x4a7a63,_0x1c3d18,_0x4e40e5){
return _0x40de46['isFunction'](_0x1c3d18)?_0x40de46['grep'](_0x4a7a63,function(_0x171640,_0x532bba){
return!!_0x1c3d18['call'](_0x171640,_0x532bba,_0x171640)!==_0x4e40e5;

}):_0x1c3d18['nodeType']?_0x40de46['grep'](_0x4a7a63,function(_0xefe052){
return _0xefe052===_0x1c3d18!==_0x4e40e5;

}):'string'!=typeof _0x1c3d18?_0x40de46['grep'](_0x4a7a63,function(_0xb59a73){
return-0x1<_0x146c45['call'](_0x1c3d18,_0xb59a73)!==_0x4e40e5;

}):_0x25f782['test'](_0x1c3d18)?_0x40de46['filter'](_0x1c3d18,_0x4a7a63,_0x4e40e5):(_0x1c3d18=_0x40de46['filter'](_0x1c3d18,_0x4a7a63),_0x40de46['grep'](_0x4a7a63,function(_0x63179d){
return-0x1<_0x146c45['call'](_0x1c3d18,_0x63179d)!==_0x4e40e5&&0x1===_0x63179d['nodeType'];

}));

}function _0x4a5cb5(_0x3cfe65,_0x4bd8ad){
for(;
(_0x3cfe65=_0x3cfe65[_0x4bd8ad])&&0x1!==_0x3cfe65['nodeType'];
);
return _0x3cfe65;

}function _0xfe16c9(_0x44fcaf){
return _0x44fcaf;

}function _0x5452ae(_0x1b603c){
throw _0x1b603c;

}function _0x5ceb96(_0x5e3634,_0x2cd25f,_0x2035b9,_0x1b61ed){
var _0x185d68;
try{
_0x5e3634&&_0x40de46['isFunction'](_0x185d68=_0x5e3634['promise'])?_0x185d68['call'](_0x5e3634)['done'](_0x2cd25f)['fail'](_0x2035b9):_0x5e3634&&_0x40de46['isFunction'](_0x185d68=_0x5e3634['then'])?_0x185d68['call'](_0x5e3634,_0x2cd25f,_0x2035b9):_0x2cd25f['apply'](void 0x0,[_0x5e3634]['slice'](_0x1b61ed));

}catch(_0x236c3a){
_0x2035b9['apply'](void 0x0,[_0x236c3a]);

}
}function _0x16aff4(){
_0x42041e['removeEventListener']('DOMContentLoaded',_0x16aff4),_0x39ae7b['removeEventListener']('load',_0x16aff4),_0x40de46['ready']();

}function _0x21cf3b(){
this['expando']=_0x40de46['expando']+_0x21cf3b['uid']++;

}function _0x474250(_0x2e63aa,_0x4b3eb5,_0x51538b){
var _0x1daa11;
if(void 0x0===_0x51538b&&0x1===_0x2e63aa['nodeType']){
if(_0x1daa11='data-'+_0x4b3eb5['replace'](_0x1eb9c8,'-$&')['toLowerCase'](),_0x51538b=_0x2e63aa['getAttribute'](_0x1daa11),'string'==typeof _0x51538b){
try{
_0x51538b='true'===_0x51538b||'false'!==_0x51538b&&('null'===_0x51538b?null:_0x51538b===+_0x51538b+''?+_0x51538b:_0x2e62f1['test'](_0x51538b)?JSON['parse'](_0x51538b):_0x51538b);

}catch(_0x5bf53c){

}_0x1fe9f2['set'](_0x2e63aa,_0x4b3eb5,_0x51538b);

}else _0x51538b=void 0x0;

}return _0x51538b;

}function _0x4ddf10(_0x2b6dc9,_0x35b942,_0x2c6137,_0x1eb089){
var _0xfcfda8,_0x434725=0x1,_0xe4b507=0x14,_0x3fd150=_0x1eb089?function(){
return _0x1eb089['cur']();

}:function(){
return _0x40de46['css'](_0x2b6dc9,_0x35b942,'');

},_0x319e94=_0x3fd150(),_0x361543=_0x2c6137&&_0x2c6137[0x3]||(_0x40de46['cssNumber'][_0x35b942]?'':'px'),_0xb1fda6=(_0x40de46['cssNumber'][_0x35b942]||'px'!==_0x361543&&+_0x319e94)&&_0x47a5cc['exec'](_0x40de46['css'](_0x2b6dc9,_0x35b942));
if(_0xb1fda6&&_0xb1fda6[0x3]!==_0x361543){
_0x361543=_0x361543||_0xb1fda6[0x3],_0x2c6137=_0x2c6137||[],_0xb1fda6=+_0x319e94||0x1;
do _0x434725=_0x434725||'.5',_0xb1fda6/=_0x434725,_0x40de46['style'](_0x2b6dc9,_0x35b942,_0xb1fda6+_0x361543);
while(_0x434725!==(_0x434725=_0x3fd150()/_0x319e94)&&0x1!==_0x434725&&--_0xe4b507);

}return _0x2c6137&&(_0xb1fda6=+_0xb1fda6||+_0x319e94||0x0,_0xfcfda8=_0x2c6137[0x1]?_0xb1fda6+(_0x2c6137[0x1]+0x1)*_0x2c6137[0x2]:+_0x2c6137[0x2],_0x1eb089&&(_0x1eb089['unit']=_0x361543,_0x1eb089['start']=_0xb1fda6,_0x1eb089['end']=_0xfcfda8)),_0xfcfda8;

}function _0x10a314(_0x54f32a,_0x874f91){
for(var _0x3494d8,_0x1b5456,_0x3de61a=[],_0x5798dd=0x0,_0x206c4e=_0x54f32a['length'];
_0x5798dd<_0x206c4e;
_0x5798dd++)if(_0x1b5456=_0x54f32a[_0x5798dd],_0x1b5456['style']){
if(_0x3494d8=_0x1b5456['style']['display'],_0x874f91){
if('none'===_0x3494d8&&(_0x3de61a[_0x5798dd]=_0x3e8df3['get'](_0x1b5456,'display')||null,_0x3de61a[_0x5798dd]||(_0x1b5456['style']['display']='')),''===_0x1b5456['style']['display']&&_0x1b0c5d(_0x1b5456)){
_0x3494d8=_0x3de61a;
var _0x5339e0=_0x5798dd,_0x3ab887,_0x3dea77=void 0x0;
_0x3ab887=_0x1b5456['ownerDocument'];
var _0xcda464=_0x1b5456['nodeName'];
_0x3ab887=(_0x1b5456=_0x235be2[_0xcda464])?_0x1b5456:(_0x3dea77=_0x3ab887['body']['appendChild'](_0x3ab887['createElement'](_0xcda464)),_0x1b5456=_0x40de46['css'](_0x3dea77,'display'),_0x3dea77['parentNode']['removeChild'](_0x3dea77),'none'===_0x1b5456&&(_0x1b5456='block'),_0x235be2[_0xcda464]=_0x1b5456,_0x1b5456),_0x3494d8[_0x5339e0]=_0x3ab887;

}
}else'none'!==_0x3494d8&&(_0x3de61a[_0x5798dd]='none',_0x3e8df3['set'](_0x1b5456,'display',_0x3494d8));

}for(_0x5798dd=0x0;
_0x5798dd<_0x206c4e;
_0x5798dd++)null!=_0x3de61a[_0x5798dd]&&(_0x54f32a[_0x5798dd]['style']['display']=_0x3de61a[_0x5798dd]);
return _0x54f32a;

}function _0x2e7607(_0x31343f,_0x2c46ca){
var _0x56b3e3;
return _0x56b3e3='undefined'!=typeof _0x31343f['getElementsByTagName']?_0x31343f['getElementsByTagName'](_0x2c46ca||'*'):'undefined'!=typeof _0x31343f['querySelectorAll']?_0x31343f['querySelectorAll'](_0x2c46ca||'*'):[],void 0x0===_0x2c46ca||_0x2c46ca&&_0x1aed65(_0x31343f,_0x2c46ca)?_0x40de46['merge']([_0x31343f],_0x56b3e3):_0x56b3e3;

}function _0x2208ae(_0xb43c58,_0x219d02){
for(var _0x1bc2c4=0x0,_0x24ca33=_0xb43c58['length'];
_0x1bc2c4<_0x24ca33;
_0x1bc2c4++)_0x3e8df3['set'](_0xb43c58[_0x1bc2c4],'globalEval',!_0x219d02||_0x3e8df3['get'](_0x219d02[_0x1bc2c4],'globalEval'));

}function _0x5523f1(_0x10e6e7,_0x415b48,_0x3d9100,_0x489fdc,_0xc241b5){
for(var _0x29a841,_0x23c5d4,_0x2dcef3,_0x3ab8f2,_0x24097d=_0x415b48['createDocumentFragment'](),_0x5c4886=[],_0x1ced9f=0x0,_0x24481c=_0x10e6e7['length'];
_0x1ced9f<_0x24481c;
_0x1ced9f++)if(_0x29a841=_0x10e6e7[_0x1ced9f],_0x29a841||0x0===_0x29a841){
if('object'===_0x40de46['type'](_0x29a841))_0x40de46['merge'](_0x5c4886,_0x29a841['nodeType']?[_0x29a841]:_0x29a841);
else{
if(_0x5e708b['test'](_0x29a841)){
_0x23c5d4=_0x23c5d4||_0x24097d['appendChild'](_0x415b48['createElement']('div')),_0x2dcef3=(_0x5062ff['exec'](_0x29a841)||['',''])[0x1]['toLowerCase'](),_0x2dcef3=_0x881f6f[_0x2dcef3]||_0x881f6f['_default'],_0x23c5d4['innerHTML']=_0x2dcef3[0x1]+_0x40de46['htmlPrefilter'](_0x29a841)+_0x2dcef3[0x2];
for(_0x2dcef3=_0x2dcef3[0x0];
_0x2dcef3--;
)_0x23c5d4=_0x23c5d4['lastChild'];
_0x40de46['merge'](_0x5c4886,_0x23c5d4['childNodes']),_0x23c5d4=_0x24097d['firstChild'],_0x23c5d4['textContent']='';

}else _0x5c4886['push'](_0x415b48['createTextNode'](_0x29a841));

}
}_0x24097d['textContent']='';
for(_0x1ced9f=0x0;
_0x29a841=_0x5c4886[_0x1ced9f++];
)if(_0x489fdc&&-0x1<_0x40de46['inArray'](_0x29a841,_0x489fdc))_0xc241b5&&_0xc241b5['push'](_0x29a841);
else{
if(_0x3ab8f2=_0x40de46['contains'](_0x29a841['ownerDocument'],_0x29a841),_0x23c5d4=_0x2e7607(_0x24097d['appendChild'](_0x29a841),'script'),_0x3ab8f2&&_0x2208ae(_0x23c5d4),_0x3d9100){
for(_0x2dcef3=0x0;
_0x29a841=_0x23c5d4[_0x2dcef3++];
)_0x3db080['test'](_0x29a841['type']||'')&&_0x3d9100['push'](_0x29a841);

}
}return _0x24097d;

}function _0xd19fb3(){
return!0x0;

}function _0x3e6694(){
return!0x1;

}function _0x2df8aa(){
try{
return _0x42041e['activeElement'];

}catch(_0xe7746){

}
}function _0x927b80(_0x19ec4e,_0x1d8b97,_0x2bbae0,_0x277d12,_0xe7ab9,_0x109461){
var _0x2df98b,_0x3d3967;
if('object'==typeof _0x1d8b97){
'string'!=typeof _0x2bbae0&&(_0x277d12=_0x277d12||_0x2bbae0,_0x2bbae0=void 0x0);
for(_0x3d3967 in _0x1d8b97)_0x927b80(_0x19ec4e,_0x3d3967,_0x2bbae0,_0x277d12,_0x1d8b97[_0x3d3967],_0x109461);
return _0x19ec4e;

}if(null==_0x277d12&&null==_0xe7ab9?(_0xe7ab9=_0x2bbae0,_0x277d12=_0x2bbae0=void 0x0):null==_0xe7ab9&&('string'==typeof _0x2bbae0?(_0xe7ab9=_0x277d12,_0x277d12=void 0x0):(_0xe7ab9=_0x277d12,_0x277d12=_0x2bbae0,_0x2bbae0=void 0x0)),!0x1===_0xe7ab9)_0xe7ab9=_0x3e6694;
else{
if(!_0xe7ab9)return _0x19ec4e;

}return 0x1===_0x109461&&(_0x2df98b=_0xe7ab9,_0xe7ab9=function(_0x3daf0e){
return _0x40de46()['off'](_0x3daf0e),_0x2df98b['apply'](this,arguments);

},_0xe7ab9['guid']=_0x2df98b['guid']||(_0x2df98b['guid']=_0x40de46['guid']++)),_0x19ec4e['each'](function(){
_0x40de46['event']['add'](this,_0x1d8b97,_0xe7ab9,_0x277d12,_0x2bbae0);

});

}function _0x5522e2(_0x8c49b6,_0x58b777){
return _0x1aed65(_0x8c49b6,'table')&&_0x1aed65(0xb!==_0x58b777['nodeType']?_0x58b777:_0x58b777['firstChild'],'tr')?_0x40de46('>tbody',_0x8c49b6)[0x0]||_0x8c49b6:_0x8c49b6;

}function _0x2bed8d(_0x34af10){
return _0x34af10['type']=(null!==_0x34af10['getAttribute']('type'))+'/'+_0x34af10['type'],_0x34af10;

}function _0x48958b(_0x1c0f4c){
var _0x424785=_0x2ec3c3['exec'](_0x1c0f4c['type']);
return _0x424785?_0x1c0f4c['type']=_0x424785[0x1]:_0x1c0f4c['removeAttribute']('type'),_0x1c0f4c;

}function _0x51477f(_0x3b07ef,_0x1059b7){
var _0x13b384,_0x4594a4,_0x5d5588,_0x3f9872,_0x460134,_0x4df0b6;
if(0x1===_0x1059b7['nodeType']){
if(_0x3e8df3['hasData'](_0x3b07ef)&&(_0x13b384=_0x3e8df3['access'](_0x3b07ef),_0x4594a4=_0x3e8df3['set'](_0x1059b7,_0x13b384),_0x4df0b6=_0x13b384['events']))for(_0x5d5588 in(delete _0x4594a4['handle'],_0x4594a4['events']={

},_0x4df0b6)){
_0x13b384=0x0;
for(_0x4594a4=_0x4df0b6[_0x5d5588]['length'];
_0x13b384<_0x4594a4;
_0x13b384++)_0x40de46['event']['add'](_0x1059b7,_0x5d5588,_0x4df0b6[_0x5d5588][_0x13b384]);

}_0x1fe9f2['hasData'](_0x3b07ef)&&(_0x3f9872=_0x1fe9f2['access'](_0x3b07ef),_0x460134=_0x40de46['extend']({

},_0x3f9872),_0x1fe9f2['set'](_0x1059b7,_0x460134));

}
}function _0x26daf(_0x579492,_0x32249e,_0x22ee49,_0x37a82d){
_0x32249e=_0x39fa5c['apply']([],_0x32249e);
var _0x5cc9b9,_0x99d77b,_0x25777e,_0x15349f,_0x38da36=0x0,_0x396e12=_0x579492['length'],_0x2b7daf=_0x396e12-0x1,_0xfa781d=_0x32249e[0x0],_0x6e7678=_0x40de46['isFunction'](_0xfa781d);
if(_0x6e7678||0x1<_0x396e12&&'string'==typeof _0xfa781d&&!_0x56a584['checkClone']&&_0x61a07e['test'](_0xfa781d))return _0x579492['each'](function(_0x2b3907){
var _0x225a0f=_0x579492['eq'](_0x2b3907);
_0x6e7678&&(_0x32249e[0x0]=_0xfa781d['call'](this,_0x2b3907,_0x225a0f['html']())),_0x26daf(_0x225a0f,_0x32249e,_0x22ee49,_0x37a82d);

});
if(_0x396e12&&(_0x5cc9b9=_0x5523f1(_0x32249e,_0x579492[0x0]['ownerDocument'],!0x1,_0x579492,_0x37a82d),_0x99d77b=_0x5cc9b9['firstChild'],0x1===_0x5cc9b9['childNodes']['length']&&(_0x5cc9b9=_0x99d77b),_0x99d77b||_0x37a82d)){
_0x99d77b=_0x40de46['map'](_0x2e7607(_0x5cc9b9,'script'),_0x2bed8d);
for(_0x25777e=_0x99d77b['length'];
_0x38da36<_0x396e12;
_0x38da36++)_0x15349f=_0x5cc9b9,_0x38da36!==_0x2b7daf&&(_0x15349f=_0x40de46['clone'](_0x15349f,!0x0,!0x0),_0x25777e&&_0x40de46['merge'](_0x99d77b,_0x2e7607(_0x15349f,'script'))),_0x22ee49['call'](_0x579492[_0x38da36],_0x15349f,_0x38da36);
if(_0x25777e){
_0x5cc9b9=_0x99d77b[_0x99d77b['length']-0x1]['ownerDocument'],_0x40de46['map'](_0x99d77b,_0x48958b);
for(_0x38da36=0x0;
_0x38da36<_0x25777e;
_0x38da36++)_0x15349f=_0x99d77b[_0x38da36],_0x3db080['test'](_0x15349f['type']||'')&&!_0x3e8df3['access'](_0x15349f,'globalEval')&&_0x40de46['contains'](_0x5cc9b9,_0x15349f)&&(_0x15349f['src']?_0x40de46['_evalUrl']&&_0x40de46['_evalUrl'](_0x15349f['src']):_0x259cf4(_0x15349f['textContent']['replace'](_0x26f718,''),_0x5cc9b9));

}
}return _0x579492;

}function _0x3ffa7b(_0x5828c1,_0x386c03,_0x4cb279){
for(var _0x52e10c=_0x386c03?_0x40de46['filter'](_0x386c03,_0x5828c1):_0x5828c1,_0x277d1b=0x0;
null!=(_0x386c03=_0x52e10c[_0x277d1b]);
_0x277d1b++)_0x4cb279||0x1!==_0x386c03['nodeType']||_0x40de46['cleanData'](_0x2e7607(_0x386c03)),_0x386c03['parentNode']&&(_0x4cb279&&_0x40de46['contains'](_0x386c03['ownerDocument'],_0x386c03)&&_0x2208ae(_0x2e7607(_0x386c03,'script')),_0x386c03['parentNode']['removeChild'](_0x386c03));
return _0x5828c1;

}function _0x6e7d84(_0x456607,_0x2a792c,_0x26593f){
var _0x527fe7,_0x3e4ef0,_0x25a5e9,_0x44f7c2,_0x431ad8=_0x456607['style'];
return _0x26593f=_0x26593f||_0x11d18b(_0x456607),_0x26593f&&(_0x44f7c2=_0x26593f['getPropertyValue'](_0x2a792c)||_0x26593f[_0x2a792c],''!==_0x44f7c2||_0x40de46['contains'](_0x456607['ownerDocument'],_0x456607)||(_0x44f7c2=_0x40de46['style'](_0x456607,_0x2a792c)),!_0x56a584['pixelMarginRight']()&&_0x5f42c1['test'](_0x44f7c2)&&_0xb46055['test'](_0x2a792c)&&(_0x527fe7=_0x431ad8['width'],_0x3e4ef0=_0x431ad8['minWidth'],_0x25a5e9=_0x431ad8['maxWidth'],_0x431ad8['minWidth']=_0x431ad8['maxWidth']=_0x431ad8['width']=_0x44f7c2,_0x44f7c2=_0x26593f['width'],_0x431ad8['width']=_0x527fe7,_0x431ad8['minWidth']=_0x3e4ef0,_0x431ad8['maxWidth']=_0x25a5e9)),void 0x0!==_0x44f7c2?_0x44f7c2+'':_0x44f7c2;

}function _0x415c38(_0x9867ba,_0x41d05a){
return{
'get':function(){
return _0x9867ba()?void delete this['get']:(this['get']=_0x41d05a)['apply'](this,arguments);

}
};

}function _0x1967d0(_0x5306df){
var _0x5b949a=_0x40de46['cssProps'][_0x5306df];
if(!_0x5b949a){
var _0x5b949a=_0x40de46['cssProps'],_0x44f528;
_0x7b708a:if(_0x44f528=_0x5306df,!(_0x44f528 in _0x15be23)){
for(var _0x5f1531=_0x44f528[0x0]['toUpperCase']()+_0x44f528['slice'](0x1),_0x12bb2a=_0x215216['length'];
_0x12bb2a--;
)if(_0x44f528=_0x215216[_0x12bb2a]+_0x5f1531,_0x44f528 in _0x15be23)break _0x7b708a;
_0x44f528=void 0x0;

}_0x5b949a=_0x5b949a[_0x5306df]=_0x44f528||_0x5306df;

}return _0x5b949a;

}function _0x50b7ff(_0x5e54f8,_0x45dfa5,_0x6afbdf){
return(_0x5e54f8=_0x47a5cc['exec'](_0x45dfa5))?Math['max'](0x0,_0x5e54f8[0x2]-(_0x6afbdf||0x0))+(_0x5e54f8[0x3]||'px'):_0x45dfa5;

}function _0x37ef58(_0x2a6baa,_0x378608,_0x40e990,_0x2df881,_0x512da2){
var _0x4b2991=0x0;
for(_0x378608=_0x40e990===(_0x2df881?'border':'content')?0x4:'width'===_0x378608?0x1:0x0;
0x4>_0x378608;
_0x378608+=0x2)'margin'===_0x40e990&&(_0x4b2991+=_0x40de46['css'](_0x2a6baa,_0x40e990+_0x2afe50[_0x378608],!0x0,_0x512da2)),_0x2df881?('content'===_0x40e990&&(_0x4b2991-=_0x40de46['css'](_0x2a6baa,'padding'+_0x2afe50[_0x378608],!0x0,_0x512da2)),'margin'!==_0x40e990&&(_0x4b2991-=_0x40de46['css'](_0x2a6baa,'border'+_0x2afe50[_0x378608]+'Width',!0x0,_0x512da2))):(_0x4b2991+=_0x40de46['css'](_0x2a6baa,'padding'+_0x2afe50[_0x378608],!0x0,_0x512da2),'padding'!==_0x40e990&&(_0x4b2991+=_0x40de46['css'](_0x2a6baa,'border'+_0x2afe50[_0x378608]+'Width',!0x0,_0x512da2)));
return _0x4b2991;

}function _0x76761(_0x388cb0,_0x1cd569,_0x5be72c){
var _0x231826,_0x386c19=_0x11d18b(_0x388cb0),_0x1844d8=_0x6e7d84(_0x388cb0,_0x1cd569,_0x386c19),_0x36a748='border-box'===_0x40de46['css'](_0x388cb0,'boxSizing',!0x1,_0x386c19);
return _0x5f42c1['test'](_0x1844d8)?_0x1844d8:(_0x231826=_0x36a748&&(_0x56a584['boxSizingReliable']()||_0x1844d8===_0x388cb0['style'][_0x1cd569]),'auto'===_0x1844d8&&(_0x1844d8=_0x388cb0['offset'+_0x1cd569[0x0]['toUpperCase']()+_0x1cd569['slice'](0x1)]),_0x1844d8=parseFloat(_0x1844d8)||0x0,_0x1844d8+_0x37ef58(_0x388cb0,_0x1cd569,_0x5be72c||(_0x36a748?'border':'content'),_0x231826,_0x386c19)+'px');

}function _0x4eba12(_0x3e83c6,_0x2ea213,_0x35aded,_0x41497b,_0x931a23){
return new _0x4eba12['prototype']['init'](_0x3e83c6,_0x2ea213,_0x35aded,_0x41497b,_0x931a23);

}function _0x508de1(){
_0x54842a&&(!0x1===_0x42041e['hidden']&&_0x39ae7b['requestAnimationFrame']?_0x39ae7b['requestAnimationFrame'](_0x508de1):_0x39ae7b['setTimeout'](_0x508de1,_0x40de46['fx']['interval']),_0x40de46['fx']['tick']());

}function _0x30f486(){
return _0x39ae7b['setTimeout'](function(){
_0x511d8c=void 0x0;

}),_0x511d8c=_0x40de46['now']();

}function _0x431f95(_0x285796,_0x2e15e0){
var _0x309036,_0x1ce74d=0x0,_0x18c149={
'height':_0x285796
};
for(_0x2e15e0=_0x2e15e0?0x1:0x0;
0x4>_0x1ce74d;
_0x1ce74d+=0x2-_0x2e15e0)_0x309036=_0x2afe50[_0x1ce74d],_0x18c149['margin'+_0x309036]=_0x18c149['padding'+_0x309036]=_0x285796;
return _0x2e15e0&&(_0x18c149['opacity']=_0x18c149['width']=_0x285796),_0x18c149;

}function _0x422d5b(_0x1ab78d,_0x3145f9,_0x42b7b9){
for(var _0x224731,_0xb1edd4=(_0x3d8ee4['tweeners'][_0x3145f9]||[])['concat'](_0x3d8ee4['tweeners']['*']),_0x5b0939=0x0,_0x4edda8=_0xb1edd4['length'];
_0x5b0939<_0x4edda8;
_0x5b0939++)if(_0x224731=_0xb1edd4[_0x5b0939]['call'](_0x42b7b9,_0x3145f9,_0x1ab78d))return _0x224731;

}function _0x3d8ee4(_0x499ef0,_0x19caf5,_0xadd7ca){
var _0x3e4194,_0x50a7f5,_0x148ac3=0x0,_0x2d8a28=_0x3d8ee4['prefilters']['length'],_0x405470=_0x40de46['Deferred']()['always'](function(){
delete _0x219122['elem'];

}),_0x219122=function(){
if(_0x50a7f5)return!0x1;
for(var _0x4e60a8=_0x511d8c||_0x30f486(),_0x4e60a8=Math['max'](0x0,_0x3c98cd['startTime']+_0x3c98cd['duration']-_0x4e60a8),_0x428ba4=0x1-(_0x4e60a8/_0x3c98cd['duration']||0x0),_0x51ec63=0x0,_0x5a40c9=_0x3c98cd['tweens']['length'];
_0x51ec63<_0x5a40c9;
_0x51ec63++)_0x3c98cd['tweens'][_0x51ec63]['run'](_0x428ba4);
return _0x405470['notifyWith'](_0x499ef0,[_0x3c98cd,_0x428ba4,_0x4e60a8]),0x1>_0x428ba4&&_0x5a40c9?_0x4e60a8:(_0x5a40c9||_0x405470['notifyWith'](_0x499ef0,[_0x3c98cd,0x1,0x0]),_0x405470['resolveWith'](_0x499ef0,[_0x3c98cd]),!0x1);

},_0x3c98cd=_0x405470['promise']({
'elem':_0x499ef0,'props':_0x40de46['extend']({

},_0x19caf5),'opts':_0x40de46['extend'](!0x0,{
'specialEasing':{

},'easing':_0x40de46['easing']['_default']
},_0xadd7ca),'originalProperties':_0x19caf5,'originalOptions':_0xadd7ca,'startTime':_0x511d8c||_0x30f486(),'duration':_0xadd7ca['duration'],'tweens':[],'createTween':function(_0x4b7609,_0x1ca002){
var _0x303fd9=_0x40de46['Tween'](_0x499ef0,_0x3c98cd['opts'],_0x4b7609,_0x1ca002,_0x3c98cd['opts']['specialEasing'][_0x4b7609]||_0x3c98cd['opts']['easing']);
return _0x3c98cd['tweens']['push'](_0x303fd9),_0x303fd9;

},'stop':function(_0x374222){
var _0x2280bb=0x0,_0x2a816c=_0x374222?_0x3c98cd['tweens']['length']:0x0;
if(_0x50a7f5)return this;
for(_0x50a7f5=!0x0;
_0x2280bb<_0x2a816c;
_0x2280bb++)_0x3c98cd['tweens'][_0x2280bb]['run'](0x1);
return _0x374222?(_0x405470['notifyWith'](_0x499ef0,[_0x3c98cd,0x1,0x0]),_0x405470['resolveWith'](_0x499ef0,[_0x3c98cd,_0x374222])):_0x405470['rejectWith'](_0x499ef0,[_0x3c98cd,_0x374222]),this;

}
});
_0x19caf5=_0x3c98cd['props'],_0xadd7ca=_0x3c98cd['opts']['specialEasing'];
var _0x1e88c4,_0x29c40f,_0x5884c2,_0x3e4dc1;
for(_0x3e4194 in _0x19caf5)if(_0x1e88c4=_0x40de46['camelCase'](_0x3e4194),_0x29c40f=_0xadd7ca[_0x1e88c4],_0x5884c2=_0x19caf5[_0x3e4194],Array['isArray'](_0x5884c2)&&(_0x29c40f=_0x5884c2[0x1],_0x5884c2=_0x19caf5[_0x3e4194]=_0x5884c2[0x0]),_0x3e4194!==_0x1e88c4&&(_0x19caf5[_0x1e88c4]=_0x5884c2,delete _0x19caf5[_0x3e4194]),_0x3e4dc1=_0x40de46['cssHooks'][_0x1e88c4],_0x3e4dc1&&'expand'in _0x3e4dc1){
for(_0x3e4194 in(_0x5884c2=_0x3e4dc1['expand'](_0x5884c2),delete _0x19caf5[_0x1e88c4],_0x5884c2))_0x3e4194 in _0x19caf5||(_0x19caf5[_0x3e4194]=_0x5884c2[_0x3e4194],_0xadd7ca[_0x3e4194]=_0x29c40f);

}else _0xadd7ca[_0x1e88c4]=_0x29c40f;
for(;
_0x148ac3<_0x2d8a28;
_0x148ac3++)if(_0x3e4194=_0x3d8ee4['prefilters'][_0x148ac3]['call'](_0x3c98cd,_0x499ef0,_0x19caf5,_0x3c98cd['opts']))return _0x40de46['isFunction'](_0x3e4194['stop'])&&(_0x40de46['_queueHooks'](_0x3c98cd['elem'],_0x3c98cd['opts']['queue'])['stop']=_0x40de46['proxy'](_0x3e4194['stop'],_0x3e4194)),_0x3e4194;
return _0x40de46['map'](_0x19caf5,_0x422d5b,_0x3c98cd),_0x40de46['isFunction'](_0x3c98cd['opts']['start'])&&_0x3c98cd['opts']['start']['call'](_0x499ef0,_0x3c98cd),_0x3c98cd['progress'](_0x3c98cd['opts']['progress'])['done'](_0x3c98cd['opts']['done'],_0x3c98cd['opts']['complete'])['fail'](_0x3c98cd['opts']['fail'])['always'](_0x3c98cd['opts']['always']),_0x40de46['fx']['timer'](_0x40de46['extend'](_0x219122,{
'elem':_0x499ef0,'anim':_0x3c98cd,'queue':_0x3c98cd['opts']['queue']
})),_0x3c98cd;

}function _0x51c940(_0x521512){
return(_0x521512['match'](_0x508b3c)||[])['join']('\x20');

}function _0x21908a(_0x4def5a){
return _0x4def5a['getAttribute']&&_0x4def5a['getAttribute']('class')||'';

}function _0x3c86a6(_0x557031,_0x43fc59,_0x384d1c,_0x204797){
var _0x36633f;
if(Array['isArray'](_0x43fc59))_0x40de46['each'](_0x43fc59,function(_0x2ddb06,_0x3daf2c){
_0x384d1c||_0x3fd4c9['test'](_0x557031)?_0x204797(_0x557031,_0x3daf2c):_0x3c86a6(_0x557031+'['+('object'==typeof _0x3daf2c&&null!=_0x3daf2c?_0x2ddb06:'')+']',_0x3daf2c,_0x384d1c,_0x204797);

});
else{
if(_0x384d1c||'object'!==_0x40de46['type'](_0x43fc59))_0x204797(_0x557031,_0x43fc59);
else{
for(_0x36633f in _0x43fc59)_0x3c86a6(_0x557031+'['+_0x36633f+']',_0x43fc59[_0x36633f],_0x384d1c,_0x204797);

}
}
}function _0x2263a9(_0x398556){
return function(_0x10e0d1,_0x25741e){
'string'!=typeof _0x10e0d1&&(_0x25741e=_0x10e0d1,_0x10e0d1='*');
var _0x5461ab,_0x330ddc=0x0,_0x326333=_0x10e0d1['toLowerCase']()['match'](_0x508b3c)||[];
if(_0x40de46['isFunction'](_0x25741e)){
for(;
_0x5461ab=_0x326333[_0x330ddc++];
)'+'===_0x5461ab[0x0]?(_0x5461ab=_0x5461ab['slice'](0x1)||'*',(_0x398556[_0x5461ab]=_0x398556[_0x5461ab]||[])['unshift'](_0x25741e)):(_0x398556[_0x5461ab]=_0x398556[_0x5461ab]||[])['push'](_0x25741e);

}
};

}function _0x13714c(_0xd9d9bd,_0xb1c12,_0x5b584b,_0x2c12cf){
function _0x3dc5be(_0x599242){
var _0x295097;
return _0xcf8d9e[_0x599242]=!0x0,_0x40de46['each'](_0xd9d9bd[_0x599242]||[],function(_0x544c72,_0x5d96d2){
var _0xb3d5b5=_0x5d96d2(_0xb1c12,_0x5b584b,_0x2c12cf);
return'string'!=typeof _0xb3d5b5||_0x4f1bff||_0xcf8d9e[_0xb3d5b5]?_0x4f1bff?!(_0x295097=_0xb3d5b5):void 0x0:(_0xb1c12['dataTypes']['unshift'](_0xb3d5b5),_0x3dc5be(_0xb3d5b5),!0x1);

}),_0x295097;

}var _0xcf8d9e={

},_0x4f1bff=_0xd9d9bd===_0x5be6ae;
return _0x3dc5be(_0xb1c12['dataTypes'][0x0])||!_0xcf8d9e['*']&&_0x3dc5be('*');

}function _0x3b3de7(_0x4df9dc,_0x44a333){
var _0x2d1635,_0x587abc,_0x411650=_0x40de46['ajaxSettings']['flatOptions']||{

};
for(_0x2d1635 in _0x44a333)void 0x0!==_0x44a333[_0x2d1635]&&((_0x411650[_0x2d1635]?_0x4df9dc:_0x587abc||(_0x587abc={

}))[_0x2d1635]=_0x44a333[_0x2d1635]);
return _0x587abc&&_0x40de46['extend'](!0x0,_0x4df9dc,_0x587abc),_0x4df9dc;

}var _0x5645de=[],_0x42041e=_0x39ae7b['document'],_0x23702f=Object['getPrototypeOf'],_0x4d9125=_0x5645de['slice'],_0x39fa5c=_0x5645de['concat'],_0x326f58=_0x5645de['push'],_0x146c45=_0x5645de['indexOf'],_0xc68477={

},_0x2db759=_0xc68477['toString'],_0x13149f=_0xc68477['hasOwnProperty'],_0x51720a=_0x13149f['toString'],_0x106256=_0x51720a['call'](Object),_0x56a584={

},_0x40de46=function(_0x1f167e,_0x155004){
return new _0x40de46['fn']['init'](_0x1f167e,_0x155004);

},_0x2beccd=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x3e0085=/^-ms-/,_0x5db2a1=/-([a-z])/g,_0x445908=function(_0x32391e,_0x3e5dd8){
return _0x3e5dd8['toUpperCase']();

};
_0x40de46['fn']=_0x40de46['prototype']={
'jquery':'3.2.1','constructor':_0x40de46,'length':0x0,'toArray':function(){
return _0x4d9125['call'](this);

},'get':function(_0x1e87cb){
return null==_0x1e87cb?_0x4d9125['call'](this):0x0>_0x1e87cb?this[_0x1e87cb+this['length']]:this[_0x1e87cb];

},'pushStack':function(_0x4e3b2c){
return _0x4e3b2c=_0x40de46['merge'](this['constructor'](),_0x4e3b2c),(_0x4e3b2c['prevObject']=this,_0x4e3b2c);

},'each':function(_0xf1f586){
return _0x40de46['each'](this,_0xf1f586);

},'map':function(_0x458059){
return this['pushStack'](_0x40de46['map'](this,function(_0xadd6e2,_0x38ee3e){
return _0x458059['call'](_0xadd6e2,_0x38ee3e,_0xadd6e2);

}));

},'slice':function(){
return this['pushStack'](_0x4d9125['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x3dc429){
var _0x1e46ba=this['length'];
return _0x3dc429=+_0x3dc429+(0x0>_0x3dc429?_0x1e46ba:0x0),this['pushStack'](0x0<=_0x3dc429&&_0x3dc429<_0x1e46ba?[this[_0x3dc429]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x326f58,'sort':_0x5645de['sort'],'splice':_0x5645de['splice']
},_0x40de46['extend']=_0x40de46['fn']['extend']=function(){
var _0x4101c8,_0x19570d,_0x4e403d,_0x4b7bdd,_0x540989,_0xec5608,_0x29d512=arguments[0x0]||{

},_0x4c4014=0x1,_0x167474=arguments['length'],_0x1f9ad1=!0x1;
'boolean'==typeof _0x29d512&&(_0x1f9ad1=_0x29d512,_0x29d512=arguments[_0x4c4014]||{

},_0x4c4014++),'object'==typeof _0x29d512||_0x40de46['isFunction'](_0x29d512)||(_0x29d512={

});
for(_0x4c4014===_0x167474&&(_0x29d512=this,_0x4c4014--);
_0x4c4014<_0x167474;
_0x4c4014++)if(null!=(_0x4101c8=arguments[_0x4c4014])){
for(_0x19570d in _0x4101c8)_0x4e403d=_0x29d512[_0x19570d],_0x4b7bdd=_0x4101c8[_0x19570d],_0x29d512!==_0x4b7bdd&&(_0x1f9ad1&&_0x4b7bdd&&(_0x40de46['isPlainObject'](_0x4b7bdd)||(_0x540989=Array['isArray'](_0x4b7bdd)))?(_0x540989?(_0x540989=!0x1,_0xec5608=_0x4e403d&&Array['isArray'](_0x4e403d)?_0x4e403d:[]):_0xec5608=_0x4e403d&&_0x40de46['isPlainObject'](_0x4e403d)?_0x4e403d:{

},_0x29d512[_0x19570d]=_0x40de46['extend'](_0x1f9ad1,_0xec5608,_0x4b7bdd)):void 0x0!==_0x4b7bdd&&(_0x29d512[_0x19570d]=_0x4b7bdd));

}return _0x29d512;

},_0x40de46['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x146749){
throw Error(_0x146749);

},'noop':function(){

},'isFunction':function(_0xffa4b7){
return'function'===_0x40de46['type'](_0xffa4b7);

},'isWindow':function(_0xed90bc){
return null!=_0xed90bc&&_0xed90bc===_0xed90bc['window'];

},'isNumeric':function(_0x58f58e){
var _0xaf0b32=_0x40de46['type'](_0x58f58e);
return('number'===_0xaf0b32||'string'===_0xaf0b32)&&!isNaN(_0x58f58e-parseFloat(_0x58f58e));

},'isPlainObject':function(_0x508700){
var _0x3fdfb5,_0xf07e11;
return!(!_0x508700||'[object\x20Object]'!==_0x2db759['call'](_0x508700))&&(!(_0x3fdfb5=_0x23702f(_0x508700))||(_0xf07e11=_0x13149f['call'](_0x3fdfb5,'constructor')&&_0x3fdfb5['constructor'],'function'==typeof _0xf07e11&&_0x51720a['call'](_0xf07e11)===_0x106256));

},'isEmptyObject':function(_0x21052b){
for(var _0x8d0ef3 in _0x21052b)return!0x1;
return!0x0;

},'type':function(_0x41bcf1){
return null==_0x41bcf1?_0x41bcf1+'':'object'==typeof _0x41bcf1||'function'==typeof _0x41bcf1?_0xc68477[_0x2db759['call'](_0x41bcf1)]||'object':typeof _0x41bcf1;

},'globalEval':function(_0x134ced){
_0x259cf4(_0x134ced);

},'camelCase':function(_0x49628b){
return _0x49628b['replace'](_0x3e0085,'ms-')['replace'](_0x5db2a1,_0x445908);

},'each':function(_0x4d5ef7,_0x477dbf){
var _0x54256a,_0x2ff886=0x0;
if(_0x212248(_0x4d5ef7)){
for(_0x54256a=_0x4d5ef7['length'];
_0x2ff886<_0x54256a&&!0x1!==_0x477dbf['call'](_0x4d5ef7[_0x2ff886],_0x2ff886,_0x4d5ef7[_0x2ff886]);
_0x2ff886++);

}else{
for(_0x2ff886 in _0x4d5ef7)if(!0x1===_0x477dbf['call'](_0x4d5ef7[_0x2ff886],_0x2ff886,_0x4d5ef7[_0x2ff886]))break;

}return _0x4d5ef7;

},'trim':function(_0xe31dfb){
return null==_0xe31dfb?'':(_0xe31dfb+'')['replace'](_0x2beccd,'');

},'makeArray':function(_0x199ca8,_0x39f59d){
var _0x2aad86=_0x39f59d||[];
return null!=_0x199ca8&&(_0x212248(Object(_0x199ca8))?_0x40de46['merge'](_0x2aad86,'string'==typeof _0x199ca8?[_0x199ca8]:_0x199ca8):_0x326f58['call'](_0x2aad86,_0x199ca8)),_0x2aad86;

},'inArray':function(_0x55a899,_0x30aa22,_0x3bd89f){
return null==_0x30aa22?-0x1:_0x146c45['call'](_0x30aa22,_0x55a899,_0x3bd89f);

},'merge':function(_0x4aa62b,_0xc8df63){
for(var _0x33cbdf=+_0xc8df63['length'],_0x259c93=0x0,_0x54116e=_0x4aa62b['length'];
_0x259c93<_0x33cbdf;
_0x259c93++)_0x4aa62b[_0x54116e++]=_0xc8df63[_0x259c93];
return _0x4aa62b['length']=_0x54116e,_0x4aa62b;

},'grep':function(_0x3e6fc1,_0x4b8263,_0x1577fd){
for(var _0x246ce5=[],_0xbde942=0x0,_0x2fca5e=_0x3e6fc1['length'],_0x5f21dd=!_0x1577fd;
_0xbde942<_0x2fca5e;
_0xbde942++)_0x1577fd=!_0x4b8263(_0x3e6fc1[_0xbde942],_0xbde942),_0x1577fd!==_0x5f21dd&&_0x246ce5['push'](_0x3e6fc1[_0xbde942]);
return _0x246ce5;

},'map':function(_0x189706,_0x9cb37f,_0x364c88){
var _0x20aca8,_0x197c28,_0x1b2fb7=0x0,_0x320301=[];
if(_0x212248(_0x189706)){
for(_0x20aca8=_0x189706['length'];
_0x1b2fb7<_0x20aca8;
_0x1b2fb7++)_0x197c28=_0x9cb37f(_0x189706[_0x1b2fb7],_0x1b2fb7,_0x364c88),null!=_0x197c28&&_0x320301['push'](_0x197c28);

}else{
for(_0x1b2fb7 in _0x189706)_0x197c28=_0x9cb37f(_0x189706[_0x1b2fb7],_0x1b2fb7,_0x364c88),null!=_0x197c28&&_0x320301['push'](_0x197c28);

}return _0x39fa5c['apply']([],_0x320301);

},'guid':0x1,'proxy':function(_0x1fccd7,_0x461de6){
var _0x13f15e,_0x521716,_0x53c373;
if('string'==typeof _0x461de6&&(_0x13f15e=_0x1fccd7[_0x461de6],_0x461de6=_0x1fccd7,_0x1fccd7=_0x13f15e),_0x40de46['isFunction'](_0x1fccd7))return _0x521716=_0x4d9125['call'](arguments,0x2),_0x53c373=function(){
return _0x1fccd7['apply'](_0x461de6||this,_0x521716['concat'](_0x4d9125['call'](arguments)));

},_0x53c373['guid']=_0x1fccd7['guid']=_0x1fccd7['guid']||_0x40de46['guid']++,_0x53c373;

},'now':Date['now'],'support':_0x56a584
}),'function'==typeof Symbol&&(_0x40de46['fn'][Symbol['iterator']]=_0x5645de[Symbol['iterator']]),_0x40de46['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x32c667,_0x29e35b){
_0xc68477['[object\x20'+_0x29e35b+']']=_0x29e35b['toLowerCase']();

});
var _0x235355,_0x2d9f6a=_0x39ae7b,_0x6a2e7e=function(_0x3362b9,_0x38c6cd,_0x490fb5,_0x397eda){
var _0x5770b3,_0x19d042,_0x224dd1,_0x17f2a7,_0x17024e,_0x457f6a=_0x38c6cd&&_0x38c6cd['ownerDocument'],_0x20b5e9=_0x38c6cd?_0x38c6cd['nodeType']:0x9;
if(_0x490fb5=_0x490fb5||[],'string'!=typeof _0x3362b9||!_0x3362b9||0x1!==_0x20b5e9&&0x9!==_0x20b5e9&&0xb!==_0x20b5e9)return _0x490fb5;
if(!_0x397eda&&((_0x38c6cd?_0x38c6cd['ownerDocument']||_0x38c6cd:_0x38ee3a)!==_0x2ec1bb&&_0x490746(_0x38c6cd),_0x38c6cd=_0x38c6cd||_0x2ec1bb,_0x2acb23)){
if(0xb!==_0x20b5e9&&(_0x17f2a7=_0x5e2592['exec'](_0x3362b9))){
if(_0x5770b3=_0x17f2a7[0x1]){
if(0x9===_0x20b5e9){
if(!(_0x19d042=_0x38c6cd['getElementById'](_0x5770b3)))return _0x490fb5;
if(_0x19d042['id']===_0x5770b3)return _0x490fb5['push'](_0x19d042),_0x490fb5;

}else{
if(_0x457f6a&&(_0x19d042=_0x457f6a['getElementById'](_0x5770b3))&&_0x4ff409(_0x38c6cd,_0x19d042)&&_0x19d042['id']===_0x5770b3)return _0x490fb5['push'](_0x19d042),_0x490fb5;

}
}else{
if(_0x17f2a7[0x2])return _0x58579b['apply'](_0x490fb5,_0x38c6cd['getElementsByTagName'](_0x3362b9)),_0x490fb5;
if((_0x5770b3=_0x17f2a7[0x3])&&_0x2dffb5['getElementsByClassName']&&_0x38c6cd['getElementsByClassName'])return _0x58579b['apply'](_0x490fb5,_0x38c6cd['getElementsByClassName'](_0x5770b3)),_0x490fb5;

}
}if(_0x2dffb5['qsa']&&!_0x299353[_0x3362b9+'\x20']&&(!_0x5ae012||!_0x5ae012['test'](_0x3362b9))){
if(0x1!==_0x20b5e9)_0x457f6a=_0x38c6cd,_0x17024e=_0x3362b9;
else{
if('object'!==_0x38c6cd['nodeName']['toLowerCase']()){
(_0x224dd1=_0x38c6cd['getAttribute']('id'))?_0x224dd1=_0x224dd1['replace'](_0x2c1677,_0x363f29):_0x38c6cd['setAttribute']('id',_0x224dd1=_0x2d02b2),_0x19d042=_0x34a830(_0x3362b9);
for(_0x5770b3=_0x19d042['length'];
_0x5770b3--;
)_0x19d042[_0x5770b3]='#'+_0x224dd1+'\x20'+_0x30e3e5(_0x19d042[_0x5770b3]);
_0x17024e=_0x19d042['join'](','),_0x457f6a=_0x1da58a['test'](_0x3362b9)&&_0x4ac560(_0x38c6cd['parentNode'])||_0x38c6cd;

}
}if(_0x17024e)try{
return _0x58579b['apply'](_0x490fb5,_0x457f6a['querySelectorAll'](_0x17024e)),_0x490fb5;

}catch(_0x30285f){

}finally{
_0x224dd1===_0x2d02b2&&_0x38c6cd['removeAttribute']('id');

}
}
}return _0x5474a6(_0x3362b9['replace'](_0x1080b3,'$1'),_0x38c6cd,_0x490fb5,_0x397eda);

},_0x16e616=function(){
function _0x15293a(_0x2fb9d8,_0x3c7d41){
return _0x43ca4e['push'](_0x2fb9d8+'\x20')>_0x1d1bbf['cacheLength']&&delete _0x15293a[_0x43ca4e['shift']()],_0x15293a[_0x2fb9d8+'\x20']=_0x3c7d41;

}var _0x43ca4e=[];
return _0x15293a;

},_0x4ee380=function(_0x28f296){
return _0x28f296[_0x2d02b2]=!0x0,_0x28f296;

},_0x33aa0b=function(_0x5380f0){
var _0x33c7a8=_0x2ec1bb['createElement']('fieldset');
try{
return!!_0x5380f0(_0x33c7a8);

}catch(_0x1c2677){
return!0x1;

}finally{
_0x33c7a8['parentNode']&&_0x33c7a8['parentNode']['removeChild'](_0x33c7a8);

}
},_0x552671=function(_0xed6b9d,_0x344981){
for(var _0x498bb3=_0xed6b9d['split']('|'),_0x35e7fa=_0x498bb3['length'];
_0x35e7fa--;
)_0x1d1bbf['attrHandle'][_0x498bb3[_0x35e7fa]]=_0x344981;

},_0x35ee63=function(_0x4f14c8,_0xc3443c){
var _0x24c360=_0xc3443c&&_0x4f14c8,_0xc67da8=_0x24c360&&0x1===_0x4f14c8['nodeType']&&0x1===_0xc3443c['nodeType']&&_0x4f14c8['sourceIndex']-_0xc3443c['sourceIndex'];
if(_0xc67da8)return _0xc67da8;
if(_0x24c360){
for(;
_0x24c360=_0x24c360['nextSibling'];
)if(_0x24c360===_0xc3443c)return-0x1;

}return _0x4f14c8?0x1:-0x1;

},_0x5c8dd3=function(_0x212ec5){
return function(_0x5dc669){
return'input'===_0x5dc669['nodeName']['toLowerCase']()&&_0x5dc669['type']===_0x212ec5;

};

},_0x5b7ad5=function(_0x57504){
return function(_0x43c355){
var _0x46ca8a=_0x43c355['nodeName']['toLowerCase']();
return('input'===_0x46ca8a||'button'===_0x46ca8a)&&_0x43c355['type']===_0x57504;

};

},_0x1e0e29=function(_0x349503){
return function(_0x4f2f91){
return'form'in _0x4f2f91?_0x4f2f91['parentNode']&&!0x1===_0x4f2f91['disabled']?'label'in _0x4f2f91?'label'in _0x4f2f91['parentNode']?_0x4f2f91['parentNode']['disabled']===_0x349503:_0x4f2f91['disabled']===_0x349503:_0x4f2f91['isDisabled']===_0x349503||_0x4f2f91['isDisabled']!==!_0x349503&&_0x49d2b1(_0x4f2f91)===_0x349503:_0x4f2f91['disabled']===_0x349503:'label'in _0x4f2f91&&_0x4f2f91['disabled']===_0x349503;

};

},_0x6169e2=function(_0x23fcf6){
return _0x4ee380(function(_0x17ebd7){
return _0x17ebd7=+_0x17ebd7,_0x4ee380(function(_0x52cf48,_0x375f26){
for(var _0x1ead72,_0x2746e7=_0x23fcf6([],_0x52cf48['length'],_0x17ebd7),_0x12f1c0=_0x2746e7['length'];
_0x12f1c0--;
)_0x52cf48[_0x1ead72=_0x2746e7[_0x12f1c0]]&&(_0x52cf48[_0x1ead72]=!(_0x375f26[_0x1ead72]=_0x52cf48[_0x1ead72]));

});

});

},_0x4ac560=function(_0x148994){
return _0x148994&&'undefined'!=typeof _0x148994['getElementsByTagName']&&_0x148994;

},_0x1ed5b0=function(){

},_0x30e3e5=function(_0x45a507){
for(var _0x5a8680=0x0,_0x375433=_0x45a507['length'],_0x168363='';
_0x5a8680<_0x375433;
_0x5a8680++)_0x168363+=_0x45a507[_0x5a8680]['value'];
return _0x168363;

},_0x1a8364=function(_0x1b69f5,_0x427862,_0x522873){
var _0x3a6ce5=_0x427862['dir'],_0x447e71=_0x427862['next'],_0x238cf2=_0x447e71||_0x3a6ce5,_0x2c2caa=_0x522873&&'parentNode'===_0x238cf2,_0x276793=_0x2f43e8++;
return _0x427862['first']?function(_0x247aa1,_0x2687a1,_0x19ca15){
for(;
_0x247aa1=_0x247aa1[_0x3a6ce5];
)if(0x1===_0x247aa1['nodeType']||_0x2c2caa)return _0x1b69f5(_0x247aa1,_0x2687a1,_0x19ca15);
return!0x1;

}:function(_0xff7ee0,_0x5c6fab,_0x363866){
var _0x578a09,_0x15cad6,_0xa57e6b,_0x4bb1e4=[_0x38ce0e,_0x276793];
if(_0x363866)for(;
_0xff7ee0=_0xff7ee0[_0x3a6ce5];
){
if((0x1===_0xff7ee0['nodeType']||_0x2c2caa)&&_0x1b69f5(_0xff7ee0,_0x5c6fab,_0x363866))return!0x0;

}else{
for(;
_0xff7ee0=_0xff7ee0[_0x3a6ce5];
)if(0x1===_0xff7ee0['nodeType']||_0x2c2caa){
if(_0xa57e6b=_0xff7ee0[_0x2d02b2]||(_0xff7ee0[_0x2d02b2]={

}),_0x15cad6=_0xa57e6b[_0xff7ee0['uniqueID']]||(_0xa57e6b[_0xff7ee0['uniqueID']]={

}),_0x447e71&&_0x447e71===_0xff7ee0['nodeName']['toLowerCase']())_0xff7ee0=_0xff7ee0[_0x3a6ce5]||_0xff7ee0;
else{
if((_0x578a09=_0x15cad6[_0x238cf2])&&_0x578a09[0x0]===_0x38ce0e&&_0x578a09[0x1]===_0x276793)return _0x4bb1e4[0x2]=_0x578a09[0x2];
if(_0x15cad6[_0x238cf2]=_0x4bb1e4,_0x4bb1e4[0x2]=_0x1b69f5(_0xff7ee0,_0x5c6fab,_0x363866))return!0x0;

}
}
}return!0x1;

};

},_0xa36a35=function(_0x1d1409){
return 0x1<_0x1d1409['length']?function(_0xdc7a80,_0x5158fb,_0xfe4268){
for(var _0x129648=_0x1d1409['length'];
_0x129648--;
)if(!_0x1d1409[_0x129648](_0xdc7a80,_0x5158fb,_0xfe4268))return!0x1;
return!0x0;

}:_0x1d1409[0x0];

},_0x194c9a=function(_0x24ddd6,_0x50c3e0,_0x1cde79,_0x1dc020,_0xbebb58){
for(var _0x563c92,_0x454fe9=[],_0x3b3864=0x0,_0x38840b=_0x24ddd6['length'],_0x14ff9c=null!=_0x50c3e0;
_0x3b3864<_0x38840b;
_0x3b3864++)(_0x563c92=_0x24ddd6[_0x3b3864])&&(_0x1cde79&&!_0x1cde79(_0x563c92,_0x1dc020,_0xbebb58)||(_0x454fe9['push'](_0x563c92),_0x14ff9c&&_0x50c3e0['push'](_0x3b3864)));
return _0x454fe9;

},_0x121dbe=function(_0x197367,_0x2f2dc0,_0x3cd8d2,_0x26efbd,_0x2a18fc,_0x586e8b){
return _0x26efbd&&!_0x26efbd[_0x2d02b2]&&(_0x26efbd=_0x121dbe(_0x26efbd)),_0x2a18fc&&!_0x2a18fc[_0x2d02b2]&&(_0x2a18fc=_0x121dbe(_0x2a18fc,_0x586e8b)),_0x4ee380(function(_0x3e1862,_0x2f60a7,_0x161a42,_0x21e93d){
var _0x20c1bb,_0x33c5b3,_0x24ef41=[],_0x1366ce=[],_0x31180a=_0x2f60a7['length'],_0x3e580d;
if(!(_0x3e580d=_0x3e1862)){
_0x3e580d=_0x2f2dc0||'*';
for(var _0x4095cd=_0x161a42['nodeType']?[_0x161a42]:_0x161a42,_0x9e7a84=[],_0xfb2ab8=0x0,_0x562d8d=_0x4095cd['length'];
_0xfb2ab8<_0x562d8d;
_0xfb2ab8++)_0x6a2e7e(_0x3e580d,_0x4095cd[_0xfb2ab8],_0x9e7a84);
_0x3e580d=_0x9e7a84;

}_0x3e580d=!_0x197367||!_0x3e1862&&_0x2f2dc0?_0x3e580d:_0x194c9a(_0x3e580d,_0x24ef41,_0x197367,_0x161a42,_0x21e93d),_0x4095cd=_0x3cd8d2?_0x2a18fc||(_0x3e1862?_0x197367:_0x31180a||_0x26efbd)?[]:_0x2f60a7:_0x3e580d;
if(_0x3cd8d2&&_0x3cd8d2(_0x3e580d,_0x4095cd,_0x161a42,_0x21e93d),_0x26efbd){
_0x20c1bb=_0x194c9a(_0x4095cd,_0x1366ce),_0x26efbd(_0x20c1bb,[],_0x161a42,_0x21e93d);
for(_0x161a42=_0x20c1bb['length'];
_0x161a42--;
)(_0x33c5b3=_0x20c1bb[_0x161a42])&&(_0x4095cd[_0x1366ce[_0x161a42]]=!(_0x3e580d[_0x1366ce[_0x161a42]]=_0x33c5b3));

}if(_0x3e1862){
if(_0x2a18fc||_0x197367){
if(_0x2a18fc){
_0x20c1bb=[];
for(_0x161a42=_0x4095cd['length'];
_0x161a42--;
)(_0x33c5b3=_0x4095cd[_0x161a42])&&_0x20c1bb['push'](_0x3e580d[_0x161a42]=_0x33c5b3);
_0x2a18fc(null,_0x4095cd=[],_0x20c1bb,_0x21e93d);

}for(_0x161a42=_0x4095cd['length'];
_0x161a42--;
)(_0x33c5b3=_0x4095cd[_0x161a42])&&-0x1<(_0x20c1bb=_0x2a18fc?_0xd744bb(_0x3e1862,_0x33c5b3):_0x24ef41[_0x161a42])&&(_0x3e1862[_0x20c1bb]=!(_0x2f60a7[_0x20c1bb]=_0x33c5b3));

}
}else _0x4095cd=_0x194c9a(_0x4095cd===_0x2f60a7?_0x4095cd['splice'](_0x31180a,_0x4095cd['length']):_0x4095cd),_0x2a18fc?_0x2a18fc(null,_0x2f60a7,_0x4095cd,_0x21e93d):_0x58579b['apply'](_0x2f60a7,_0x4095cd);

});

},_0x4c0167=function(_0x1ea9cf){
var _0x5e5165,_0x35e85d,_0x1ab994,_0x44e7be=_0x1ea9cf['length'],_0x6c0833=_0x1d1bbf['relative'][_0x1ea9cf[0x0]['type']];
_0x35e85d=_0x6c0833||_0x1d1bbf['relative']['\x20'];
for(var _0x8821a6=_0x6c0833?0x1:0x0,_0x20187b=_0x1a8364(function(_0x4d0fa3){
return _0x4d0fa3===_0x5e5165;

},_0x35e85d,!0x0),_0x1adeae=_0x1a8364(function(_0xb1a92c){
return-0x1<_0xd744bb(_0x5e5165,_0xb1a92c);

},_0x35e85d,!0x0),_0x35cbb4=[function(_0x27e003,_0x1b4029,_0x262814){
return _0x27e003=!_0x6c0833&&(_0x262814||_0x1b4029!==_0x557fbd)||((_0x5e5165=_0x1b4029)['nodeType']?_0x20187b(_0x27e003,_0x1b4029,_0x262814):_0x1adeae(_0x27e003,_0x1b4029,_0x262814)),(_0x5e5165=null,_0x27e003);

}];
_0x8821a6<_0x44e7be;
_0x8821a6++)if(_0x35e85d=_0x1d1bbf['relative'][_0x1ea9cf[_0x8821a6]['type']])_0x35cbb4=[_0x1a8364(_0xa36a35(_0x35cbb4),_0x35e85d)];
else{
if(_0x35e85d=_0x1d1bbf['filter'][_0x1ea9cf[_0x8821a6]['type']]['apply'](null,_0x1ea9cf[_0x8821a6]['matches']),_0x35e85d[_0x2d02b2]){
for(_0x1ab994=++_0x8821a6;
_0x1ab994<_0x44e7be&&!_0x1d1bbf['relative'][_0x1ea9cf[_0x1ab994]['type']];
_0x1ab994++);
return _0x121dbe(0x1<_0x8821a6&&_0xa36a35(_0x35cbb4),0x1<_0x8821a6&&_0x30e3e5(_0x1ea9cf['slice'](0x0,_0x8821a6-0x1)['concat']({
'value':'\x20'===_0x1ea9cf[_0x8821a6-0x2]['type']?'*':''
}))['replace'](_0x1080b3,'$1'),_0x35e85d,_0x8821a6<_0x1ab994&&_0x4c0167(_0x1ea9cf['slice'](_0x8821a6,_0x1ab994)),_0x1ab994<_0x44e7be&&_0x4c0167(_0x1ea9cf=_0x1ea9cf['slice'](_0x1ab994)),_0x1ab994<_0x44e7be&&_0x30e3e5(_0x1ea9cf));

}_0x35cbb4['push'](_0x35e85d);

}return _0xa36a35(_0x35cbb4);

},_0x1b7d5c,_0x2dffb5,_0x1d1bbf,_0x8f5d9b,_0x59c270,_0x34a830,_0x1d5b62,_0x5474a6,_0x557fbd,_0x28f1c2,_0x4e1b2c,_0x490746,_0x2ec1bb,_0x25aec9,_0x2acb23,_0x5ae012,_0x55d0e4,_0xda16e6,_0x4ff409,_0x2d02b2='sizzle'+0x1*new Date(),_0x38ee3a=_0x2d9f6a['document'],_0x38ce0e=0x0,_0x2f43e8=0x0,_0x243522=_0x16e616(),_0x499922=_0x16e616(),_0x299353=_0x16e616(),_0x35beb7=function(_0x230b23,_0x21a06d){
return _0x230b23===_0x21a06d&&(_0x4e1b2c=!0x0),0x0;

},_0x43cdad={

}['hasOwnProperty'],_0x54d7cf=[],_0x172553=_0x54d7cf['pop'],_0x17b136=_0x54d7cf['push'],_0x58579b=_0x54d7cf['push'],_0x1c5eed=_0x54d7cf['slice'],_0xd744bb=function(_0x300fde,_0x267880){
for(var _0x10bbfd=0x0,_0x401355=_0x300fde['length'];
_0x10bbfd<_0x401355;
_0x10bbfd++)if(_0x300fde[_0x10bbfd]===_0x267880)return _0x10bbfd;
return-0x1;

},_0x24f207=/[\x20\t\r\n\f]+/g,_0x1080b3=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x527c4d=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x33f64c=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x5d0714=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x359f5b=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x2e4774=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x4d66dc={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x4612f9=/^(?:input|select|textarea|button)$/i,_0x419f2c=/^h\d$/i,_0x4064f0=/^[^{
]+\{
\s*\[native \w/,_0x5e2592=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x1da58a=/[+~]/,_0x431c04=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x5976eb=function(_0x52ea3c,_0x3813fc,_0x57d8fc){
return _0x52ea3c='0x'+_0x3813fc-0x10000,_0x52ea3c!==_0x52ea3c||_0x57d8fc?_0x3813fc:0x0>_0x52ea3c?String['fromCharCode'](_0x52ea3c+0x10000):String['fromCharCode'](_0x52ea3c>>0xa|0xd800,0x3ff&_0x52ea3c|0xdc00);

},_0x2c1677=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x363f29=function(_0xc60b22,_0x511982){
return _0x511982?'\x00'===_0xc60b22?'�':_0xc60b22['slice'](0x0,-0x1)+'\x5c'+_0xc60b22['charCodeAt'](_0xc60b22['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0xc60b22;

},_0x59b093=function(){
_0x490746();

},_0x49d2b1=_0x1a8364(function(_0x4bf95a){
return!0x0===_0x4bf95a['disabled']&&('form'in _0x4bf95a||'label'in _0x4bf95a);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x58579b['apply'](_0x54d7cf=_0x1c5eed['call'](_0x38ee3a['childNodes']),_0x38ee3a['childNodes']),_0x54d7cf[_0x38ee3a['childNodes']['length']]['nodeType'];

}catch(_0x54f4e7){
_0x58579b={
'apply':_0x54d7cf['length']?function(_0x468b43,_0x1e4a9e){
_0x17b136['apply'](_0x468b43,_0x1c5eed['call'](_0x1e4a9e));

}:function(_0x4b4a3e,_0x24d9d0){
for(var _0x16945f=_0x4b4a3e['length'],_0x4c4f50=0x0;
_0x4b4a3e[_0x16945f++]=_0x24d9d0[_0x4c4f50++];
);
_0x4b4a3e['length']=_0x16945f-0x1;

}
};

}_0x2dffb5=_0x6a2e7e['support']={

},_0x59c270=_0x6a2e7e['isXML']=function(_0x5e4f37){
return _0x5e4f37=_0x5e4f37&&(_0x5e4f37['ownerDocument']||_0x5e4f37)['documentElement'],!!_0x5e4f37&&'HTML'!==_0x5e4f37['nodeName'];

},_0x490746=_0x6a2e7e['setDocument']=function(_0x525eb4){
var _0x1922ce,_0x3811d9;
return _0x525eb4=_0x525eb4?_0x525eb4['ownerDocument']||_0x525eb4:_0x38ee3a,_0x525eb4!==_0x2ec1bb&&0x9===_0x525eb4['nodeType']&&_0x525eb4['documentElement']?(_0x2ec1bb=_0x525eb4,_0x25aec9=_0x2ec1bb['documentElement'],_0x2acb23=!_0x59c270(_0x2ec1bb),_0x38ee3a!==_0x2ec1bb&&(_0x3811d9=_0x2ec1bb['defaultView'])&&_0x3811d9['top']!==_0x3811d9&&(_0x3811d9['addEventListener']?_0x3811d9['addEventListener']('unload',_0x59b093,!0x1):_0x3811d9['attachEvent']&&_0x3811d9['attachEvent']('onunload',_0x59b093)),_0x2dffb5['attributes']=_0x33aa0b(function(_0x398a0){
return _0x398a0['className']='i',!_0x398a0['getAttribute']('className');

}),_0x2dffb5['getElementsByTagName']=_0x33aa0b(function(_0x2ae417){
return _0x2ae417['appendChild'](_0x2ec1bb['createComment']('')),!_0x2ae417['getElementsByTagName']('*')['length'];

}),_0x2dffb5['getElementsByClassName']=_0x4064f0['test'](_0x2ec1bb['getElementsByClassName']),_0x2dffb5['getById']=_0x33aa0b(function(_0x4be550){
return _0x25aec9['appendChild'](_0x4be550)['id']=_0x2d02b2,!_0x2ec1bb['getElementsByName']||!_0x2ec1bb['getElementsByName'](_0x2d02b2)['length'];

}),_0x2dffb5['getById']?(_0x1d1bbf['filter']['ID']=function(_0xc6abc0){
var _0x45de73=_0xc6abc0['replace'](_0x431c04,_0x5976eb);
return function(_0x2f9add){
return _0x2f9add['getAttribute']('id')===_0x45de73;

};

},_0x1d1bbf['find']['ID']=function(_0x19f490,_0x25ead1){
if('undefined'!=typeof _0x25ead1['getElementById']&&_0x2acb23){
var _0x1e2871=_0x25ead1['getElementById'](_0x19f490);
return _0x1e2871?[_0x1e2871]:[];

}
}):(_0x1d1bbf['filter']['ID']=function(_0x20b14c){
var _0x292ad9=_0x20b14c['replace'](_0x431c04,_0x5976eb);
return function(_0x394b2b){
return(_0x394b2b='undefined'!=typeof _0x394b2b['getAttributeNode']&&_0x394b2b['getAttributeNode']('id'))&&_0x394b2b['value']===_0x292ad9;

};

},_0x1d1bbf['find']['ID']=function(_0x2d4d99,_0x591e14){
if('undefined'!=typeof _0x591e14['getElementById']&&_0x2acb23){
var _0x31ff18,_0x475440,_0x4b7366,_0x57dcf1=_0x591e14['getElementById'](_0x2d4d99);
if(_0x57dcf1){
if(_0x31ff18=_0x57dcf1['getAttributeNode']('id'),_0x31ff18&&_0x31ff18['value']===_0x2d4d99)return[_0x57dcf1];
_0x4b7366=_0x591e14['getElementsByName'](_0x2d4d99);
for(_0x475440=0x0;
_0x57dcf1=_0x4b7366[_0x475440++];
)if(_0x31ff18=_0x57dcf1['getAttributeNode']('id'),_0x31ff18&&_0x31ff18['value']===_0x2d4d99)return[_0x57dcf1];

}return[];

}
}),_0x1d1bbf['find']['TAG']=_0x2dffb5['getElementsByTagName']?function(_0x20ab77,_0x4964b2){
return'undefined'!=typeof _0x4964b2['getElementsByTagName']?_0x4964b2['getElementsByTagName'](_0x20ab77):_0x2dffb5['qsa']?_0x4964b2['querySelectorAll'](_0x20ab77):void 0x0;

}:function(_0x5e15e0,_0x52075d){
var _0x1816b7,_0x5282b9=[],_0x380128=0x0,_0x48f9dd=_0x52075d['getElementsByTagName'](_0x5e15e0);
if('*'===_0x5e15e0){
for(;
_0x1816b7=_0x48f9dd[_0x380128++];
)0x1===_0x1816b7['nodeType']&&_0x5282b9['push'](_0x1816b7);
return _0x5282b9;

}return _0x48f9dd;

},_0x1d1bbf['find']['CLASS']=_0x2dffb5['getElementsByClassName']&&function(_0x2f9b4c,_0x2f47c0){
if('undefined'!=typeof _0x2f47c0['getElementsByClassName']&&_0x2acb23)return _0x2f47c0['getElementsByClassName'](_0x2f9b4c);

},_0x55d0e4=[],_0x5ae012=[],(_0x2dffb5['qsa']=_0x4064f0['test'](_0x2ec1bb['querySelectorAll']))&&(_0x33aa0b(function(_0x588f1d){
_0x25aec9['appendChild'](_0x588f1d)['innerHTML']='<a\x20id=\x27'+_0x2d02b2+'\x27></a><select\x20id=\x27'+_0x2d02b2+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x588f1d['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x5ae012['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x588f1d['querySelectorAll']('[selected]')['length']||_0x5ae012['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x588f1d['querySelectorAll']('[id~='+_0x2d02b2+'-]')['length']||_0x5ae012['push']('~='),_0x588f1d['querySelectorAll'](':checked')['length']||_0x5ae012['push'](':checked'),_0x588f1d['querySelectorAll']('a#'+_0x2d02b2+'+*')['length']||_0x5ae012['push']('.#.+[+~]');

}),_0x33aa0b(function(_0x59a3c4){
_0x59a3c4['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x2f229a=_0x2ec1bb['createElement']('input');
_0x2f229a['setAttribute']('type','hidden'),_0x59a3c4['appendChild'](_0x2f229a)['setAttribute']('name','D'),_0x59a3c4['querySelectorAll']('[name=d]')['length']&&_0x5ae012['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x59a3c4['querySelectorAll'](':enabled')['length']&&_0x5ae012['push'](':enabled',':disabled'),_0x25aec9['appendChild'](_0x59a3c4)['disabled']=!0x0,0x2!==_0x59a3c4['querySelectorAll'](':disabled')['length']&&_0x5ae012['push'](':enabled',':disabled'),_0x59a3c4['querySelectorAll']('*,:x'),_0x5ae012['push'](',.*:');

})),(_0x2dffb5['matchesSelector']=_0x4064f0['test'](_0xda16e6=_0x25aec9['matches']||_0x25aec9['webkitMatchesSelector']||_0x25aec9['mozMatchesSelector']||_0x25aec9['oMatchesSelector']||_0x25aec9['msMatchesSelector']))&&_0x33aa0b(function(_0x419e1e){
_0x2dffb5['disconnectedMatch']=_0xda16e6['call'](_0x419e1e,'*'),_0xda16e6['call'](_0x419e1e,'[s!=\x27\x27]:x'),_0x55d0e4['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x5ae012=_0x5ae012['length']&&RegExp(_0x5ae012['join']('|')),_0x55d0e4=_0x55d0e4['length']&&RegExp(_0x55d0e4['join']('|')),_0x1922ce=_0x4064f0['test'](_0x25aec9['compareDocumentPosition']),_0x4ff409=_0x1922ce||_0x4064f0['test'](_0x25aec9['contains'])?function(_0x5ccc84,_0xf088f2){
var _0x43ee85=0x9===_0x5ccc84['nodeType']?_0x5ccc84['documentElement']:_0x5ccc84,_0x4b2e41=_0xf088f2&&_0xf088f2['parentNode'];
return _0x5ccc84===_0x4b2e41||!(!_0x4b2e41||0x1!==_0x4b2e41['nodeType']||!(_0x43ee85['contains']?_0x43ee85['contains'](_0x4b2e41):_0x5ccc84['compareDocumentPosition']&&0x10&_0x5ccc84['compareDocumentPosition'](_0x4b2e41)));

}:function(_0x30bdcf,_0x47fa25){
if(_0x47fa25){
for(;
_0x47fa25=_0x47fa25['parentNode'];
)if(_0x47fa25===_0x30bdcf)return!0x0;

}return!0x1;

},_0x35beb7=_0x1922ce?function(_0x1ec671,_0x1c7392){
if(_0x1ec671===_0x1c7392)return _0x4e1b2c=!0x0,0x0;
var _0x21f614=!_0x1ec671['compareDocumentPosition']-!_0x1c7392['compareDocumentPosition'];
return _0x21f614?_0x21f614:(_0x21f614=(_0x1ec671['ownerDocument']||_0x1ec671)===(_0x1c7392['ownerDocument']||_0x1c7392)?_0x1ec671['compareDocumentPosition'](_0x1c7392):0x1,0x1&_0x21f614||!_0x2dffb5['sortDetached']&&_0x1c7392['compareDocumentPosition'](_0x1ec671)===_0x21f614?_0x1ec671===_0x2ec1bb||_0x1ec671['ownerDocument']===_0x38ee3a&&_0x4ff409(_0x38ee3a,_0x1ec671)?-0x1:_0x1c7392===_0x2ec1bb||_0x1c7392['ownerDocument']===_0x38ee3a&&_0x4ff409(_0x38ee3a,_0x1c7392)?0x1:_0x28f1c2?_0xd744bb(_0x28f1c2,_0x1ec671)-_0xd744bb(_0x28f1c2,_0x1c7392):0x0:0x4&_0x21f614?-0x1:0x1);

}:function(_0x4ad17f,_0x4e677f){
if(_0x4ad17f===_0x4e677f)return _0x4e1b2c=!0x0,0x0;
var _0x4485ce,_0x52acee=0x0;
_0x4485ce=_0x4ad17f['parentNode'];
var _0x2a7ef6=_0x4e677f['parentNode'],_0x22b9f0=[_0x4ad17f],_0x46026c=[_0x4e677f];
if(!_0x4485ce||!_0x2a7ef6)return _0x4ad17f===_0x2ec1bb?-0x1:_0x4e677f===_0x2ec1bb?0x1:_0x4485ce?-0x1:_0x2a7ef6?0x1:_0x28f1c2?_0xd744bb(_0x28f1c2,_0x4ad17f)-_0xd744bb(_0x28f1c2,_0x4e677f):0x0;
if(_0x4485ce===_0x2a7ef6)return _0x35ee63(_0x4ad17f,_0x4e677f);
for(_0x4485ce=_0x4ad17f;
_0x4485ce=_0x4485ce['parentNode'];
)_0x22b9f0['unshift'](_0x4485ce);
for(_0x4485ce=_0x4e677f;
_0x4485ce=_0x4485ce['parentNode'];
)_0x46026c['unshift'](_0x4485ce);
for(;
_0x22b9f0[_0x52acee]===_0x46026c[_0x52acee];
)_0x52acee++;
return _0x52acee?_0x35ee63(_0x22b9f0[_0x52acee],_0x46026c[_0x52acee]):_0x22b9f0[_0x52acee]===_0x38ee3a?-0x1:_0x46026c[_0x52acee]===_0x38ee3a?0x1:0x0;

},_0x2ec1bb):_0x2ec1bb;

},_0x6a2e7e['matches']=function(_0xb8f6e1,_0x2cdf52){
return _0x6a2e7e(_0xb8f6e1,null,null,_0x2cdf52);

},_0x6a2e7e['matchesSelector']=function(_0x115a4b,_0x3f0c1d){
if((_0x115a4b['ownerDocument']||_0x115a4b)!==_0x2ec1bb&&_0x490746(_0x115a4b),_0x3f0c1d=_0x3f0c1d['replace'](_0x5d0714,'=\x27$1\x27]'),_0x2dffb5['matchesSelector']&&_0x2acb23&&!_0x299353[_0x3f0c1d+'\x20']&&(!_0x55d0e4||!_0x55d0e4['test'](_0x3f0c1d))&&(!_0x5ae012||!_0x5ae012['test'](_0x3f0c1d)))try{
var _0x5706f3=_0xda16e6['call'](_0x115a4b,_0x3f0c1d);
if(_0x5706f3||_0x2dffb5['disconnectedMatch']||_0x115a4b['document']&&0xb!==_0x115a4b['document']['nodeType'])return _0x5706f3;

}catch(_0x478174){

}return 0x0<_0x6a2e7e(_0x3f0c1d,_0x2ec1bb,null,[_0x115a4b])['length'];

},_0x6a2e7e['contains']=function(_0x4d1403,_0x2f3791){
return(_0x4d1403['ownerDocument']||_0x4d1403)!==_0x2ec1bb&&_0x490746(_0x4d1403),_0x4ff409(_0x4d1403,_0x2f3791);

},_0x6a2e7e['attr']=function(_0x12861d,_0x523b1f){
(_0x12861d['ownerDocument']||_0x12861d)!==_0x2ec1bb&&_0x490746(_0x12861d);
var _0x5592e2=_0x1d1bbf['attrHandle'][_0x523b1f['toLowerCase']()],_0x5592e2=_0x5592e2&&_0x43cdad['call'](_0x1d1bbf['attrHandle'],_0x523b1f['toLowerCase']())?_0x5592e2(_0x12861d,_0x523b1f,!_0x2acb23):void 0x0;
return void 0x0!==_0x5592e2?_0x5592e2:_0x2dffb5['attributes']||!_0x2acb23?_0x12861d['getAttribute'](_0x523b1f):(_0x5592e2=_0x12861d['getAttributeNode'](_0x523b1f))&&_0x5592e2['specified']?_0x5592e2['value']:null;

},_0x6a2e7e['escape']=function(_0x16ed17){
return(_0x16ed17+'')['replace'](_0x2c1677,_0x363f29);

},_0x6a2e7e['error']=function(_0x4b3834){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x4b3834);

},_0x6a2e7e['uniqueSort']=function(_0x409549){
var _0x4e54f8,_0x12a665=[],_0x229182=0x0,_0x366ff1=0x0;
if(_0x4e1b2c=!_0x2dffb5['detectDuplicates'],_0x28f1c2=!_0x2dffb5['sortStable']&&_0x409549['slice'](0x0),_0x409549['sort'](_0x35beb7),_0x4e1b2c){
for(;
_0x4e54f8=_0x409549[_0x366ff1++];
)_0x4e54f8===_0x409549[_0x366ff1]&&(_0x229182=_0x12a665['push'](_0x366ff1));
for(;
_0x229182--;
)_0x409549['splice'](_0x12a665[_0x229182],0x1);

}return _0x28f1c2=null,_0x409549;

},_0x8f5d9b=_0x6a2e7e['getText']=function(_0x56827e){
var _0x5e23a2,_0x4c02d0='',_0x24d531=0x0;
if(_0x5e23a2=_0x56827e['nodeType']){
if(0x1===_0x5e23a2||0x9===_0x5e23a2||0xb===_0x5e23a2){
if('string'==typeof _0x56827e['textContent'])return _0x56827e['textContent'];
for(_0x56827e=_0x56827e['firstChild'];
_0x56827e;
_0x56827e=_0x56827e['nextSibling'])_0x4c02d0+=_0x8f5d9b(_0x56827e);

}else{
if(0x3===_0x5e23a2||0x4===_0x5e23a2)return _0x56827e['nodeValue'];

}
}else{
for(;
_0x5e23a2=_0x56827e[_0x24d531++];
)_0x4c02d0+=_0x8f5d9b(_0x5e23a2);

}return _0x4c02d0;

},_0x1d1bbf=_0x6a2e7e['selectors']={
'cacheLength':0x32,'createPseudo':_0x4ee380,'match':_0x4d66dc,'attrHandle':{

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
'ATTR':function(_0xe35772){
return _0xe35772[0x1]=_0xe35772[0x1]['replace'](_0x431c04,_0x5976eb),_0xe35772[0x3]=(_0xe35772[0x3]||_0xe35772[0x4]||_0xe35772[0x5]||'')['replace'](_0x431c04,_0x5976eb),'~='===_0xe35772[0x2]&&(_0xe35772[0x3]='\x20'+_0xe35772[0x3]+'\x20'),_0xe35772['slice'](0x0,0x4);

},'CHILD':function(_0x540e76){
return _0x540e76[0x1]=_0x540e76[0x1]['toLowerCase'](),'nth'===_0x540e76[0x1]['slice'](0x0,0x3)?(_0x540e76[0x3]||_0x6a2e7e['error'](_0x540e76[0x0]),_0x540e76[0x4]=+(_0x540e76[0x4]?_0x540e76[0x5]+(_0x540e76[0x6]||0x1):0x2*('even'===_0x540e76[0x3]||'odd'===_0x540e76[0x3])),_0x540e76[0x5]=+(_0x540e76[0x7]+_0x540e76[0x8]||'odd'===_0x540e76[0x3])):_0x540e76[0x3]&&_0x6a2e7e['error'](_0x540e76[0x0]),_0x540e76;

},'PSEUDO':function(_0xdab172){
var _0x326696,_0x5261a4=!_0xdab172[0x6]&&_0xdab172[0x2];
return _0x4d66dc['CHILD']['test'](_0xdab172[0x0])?null:(_0xdab172[0x3]?_0xdab172[0x2]=_0xdab172[0x4]||_0xdab172[0x5]||'':_0x5261a4&&_0x359f5b['test'](_0x5261a4)&&(_0x326696=_0x34a830(_0x5261a4,!0x0))&&(_0x326696=_0x5261a4['indexOf'](')',_0x5261a4['length']-_0x326696)-_0x5261a4['length'])&&(_0xdab172[0x0]=_0xdab172[0x0]['slice'](0x0,_0x326696),_0xdab172[0x2]=_0x5261a4['slice'](0x0,_0x326696)),_0xdab172['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x440b99){
var _0x595e47=_0x440b99['replace'](_0x431c04,_0x5976eb)['toLowerCase']();
return'*'===_0x440b99?function(){
return!0x0;

}:function(_0x3e5045){
return _0x3e5045['nodeName']&&_0x3e5045['nodeName']['toLowerCase']()===_0x595e47;

};

},'CLASS':function(_0xa90cc5){
var _0xf0abbb=_0x243522[_0xa90cc5+'\x20'];
return _0xf0abbb||(_0xf0abbb=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0xa90cc5+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x243522(_0xa90cc5,function(_0x13e0bb){
return _0xf0abbb['test']('string'==typeof _0x13e0bb['className']&&_0x13e0bb['className']||'undefined'!=typeof _0x13e0bb['getAttribute']&&_0x13e0bb['getAttribute']('class')||'');

});

},'ATTR':function(_0x571892,_0x39006d,_0x29302c){
return function(_0x34da82){
return _0x34da82=_0x6a2e7e['attr'](_0x34da82,_0x571892),null==_0x34da82?'!='===_0x39006d:!_0x39006d||(_0x34da82+='','='===_0x39006d?_0x34da82===_0x29302c:'!='===_0x39006d?_0x34da82!==_0x29302c:'^='===_0x39006d?_0x29302c&&0x0===_0x34da82['indexOf'](_0x29302c):'*='===_0x39006d?_0x29302c&&-0x1<_0x34da82['indexOf'](_0x29302c):'$='===_0x39006d?_0x29302c&&_0x34da82['slice'](-_0x29302c['length'])===_0x29302c:'~='===_0x39006d?-0x1<('\x20'+_0x34da82['replace'](_0x24f207,'\x20')+'\x20')['indexOf'](_0x29302c):'|='===_0x39006d&&(_0x34da82===_0x29302c||_0x34da82['slice'](0x0,_0x29302c['length']+0x1)===_0x29302c+'-'));

};

},'CHILD':function(_0x27a366,_0x2d9b2d,_0x307fb9,_0x1c3d3e,_0xe8a2a3){
var _0x5a5d10='nth'!==_0x27a366['slice'](0x0,0x3),_0x32c75e='last'!==_0x27a366['slice'](-0x4),_0x11be83='of-type'===_0x2d9b2d;
return 0x1===_0x1c3d3e&&0x0===_0xe8a2a3?function(_0x2574db){
return!!_0x2574db['parentNode'];

}:function(_0x301679,_0x58d1b4,_0x1e8a91){
var _0x5e3240,_0x7f0b66,_0x19f903,_0xd052d6,_0x2fb826,_0x10d0ed;
_0x58d1b4=_0x5a5d10!==_0x32c75e?'nextSibling':'previousSibling';
var _0x30d73d=_0x301679['parentNode'],_0x8b413a=_0x11be83&&_0x301679['nodeName']['toLowerCase']();
_0x1e8a91=!_0x1e8a91&&!_0x11be83;
var _0x2f5701=!0x1;
if(_0x30d73d){
if(_0x5a5d10){
for(;
_0x58d1b4;
){
for(_0xd052d6=_0x301679;
_0xd052d6=_0xd052d6[_0x58d1b4];
)if(_0x11be83?_0xd052d6['nodeName']['toLowerCase']()===_0x8b413a:0x1===_0xd052d6['nodeType'])return!0x1;
_0x10d0ed=_0x58d1b4='only'===_0x27a366&&!_0x10d0ed&&'nextSibling';

}return!0x0;

}if(_0x10d0ed=[_0x32c75e?_0x30d73d['firstChild']:_0x30d73d['lastChild']],_0x32c75e&&_0x1e8a91){
_0xd052d6=_0x30d73d,_0x19f903=_0xd052d6[_0x2d02b2]||(_0xd052d6[_0x2d02b2]={

}),_0x7f0b66=_0x19f903[_0xd052d6['uniqueID']]||(_0x19f903[_0xd052d6['uniqueID']]={

}),_0x5e3240=_0x7f0b66[_0x27a366]||[],_0x2f5701=(_0x2fb826=_0x5e3240[0x0]===_0x38ce0e&&_0x5e3240[0x1])&&_0x5e3240[0x2];
for(_0xd052d6=_0x2fb826&&_0x30d73d['childNodes'][_0x2fb826];
_0xd052d6=++_0x2fb826&&_0xd052d6&&_0xd052d6[_0x58d1b4]||(_0x2f5701=_0x2fb826=0x0)||_0x10d0ed['pop']();
)if(0x1===_0xd052d6['nodeType']&&++_0x2f5701&&_0xd052d6===_0x301679){
_0x7f0b66[_0x27a366]=[_0x38ce0e,_0x2fb826,_0x2f5701];
break;

}
}else{
if(_0x1e8a91&&(_0xd052d6=_0x301679,_0x19f903=_0xd052d6[_0x2d02b2]||(_0xd052d6[_0x2d02b2]={

}),_0x7f0b66=_0x19f903[_0xd052d6['uniqueID']]||(_0x19f903[_0xd052d6['uniqueID']]={

}),_0x5e3240=_0x7f0b66[_0x27a366]||[],_0x2fb826=_0x5e3240[0x0]===_0x38ce0e&&_0x5e3240[0x1],_0x2f5701=_0x2fb826),!0x1===_0x2f5701){
for(;
(_0xd052d6=++_0x2fb826&&_0xd052d6&&_0xd052d6[_0x58d1b4]||(_0x2f5701=_0x2fb826=0x0)||_0x10d0ed['pop']())&&(!(_0x11be83?_0xd052d6['nodeName']['toLowerCase']()===_0x8b413a:0x1===_0xd052d6['nodeType'])||!++_0x2f5701||!(_0x1e8a91&&(_0x19f903=_0xd052d6[_0x2d02b2]||(_0xd052d6[_0x2d02b2]={

}),_0x7f0b66=_0x19f903[_0xd052d6['uniqueID']]||(_0x19f903[_0xd052d6['uniqueID']]={

}),_0x7f0b66[_0x27a366]=[_0x38ce0e,_0x2f5701]),_0xd052d6===_0x301679));
);

}
}return _0x2f5701-=_0xe8a2a3,_0x2f5701===_0x1c3d3e||0x0===_0x2f5701%_0x1c3d3e&&0x0<=_0x2f5701/_0x1c3d3e;

}
};

},'PSEUDO':function(_0x57f847,_0x44ce2e){
var _0x160d8b,_0x28ff96=_0x1d1bbf['pseudos'][_0x57f847]||_0x1d1bbf['setFilters'][_0x57f847['toLowerCase']()]||_0x6a2e7e['error']('unsupported\x20pseudo:\x20'+_0x57f847);
return _0x28ff96[_0x2d02b2]?_0x28ff96(_0x44ce2e):0x1<_0x28ff96['length']?(_0x160d8b=[_0x57f847,_0x57f847,'',_0x44ce2e],_0x1d1bbf['setFilters']['hasOwnProperty'](_0x57f847['toLowerCase']())?_0x4ee380(function(_0x32f900,_0x1c71c5){
for(var _0xf2a211,_0x10b476=_0x28ff96(_0x32f900,_0x44ce2e),_0x5bc7fa=_0x10b476['length'];
_0x5bc7fa--;
)_0xf2a211=_0xd744bb(_0x32f900,_0x10b476[_0x5bc7fa]),_0x32f900[_0xf2a211]=!(_0x1c71c5[_0xf2a211]=_0x10b476[_0x5bc7fa]);

}):function(_0x558a21){
return _0x28ff96(_0x558a21,0x0,_0x160d8b);

}):_0x28ff96;

}
},'pseudos':{
'not':_0x4ee380(function(_0x249a6d){
var _0x4ed2e6=[],_0x38a08d=[],_0x5d9e6d=_0x1d5b62(_0x249a6d['replace'](_0x1080b3,'$1'));
return _0x5d9e6d[_0x2d02b2]?_0x4ee380(function(_0x285372,_0x4393eb,_0x2688b9,_0x3bfb5e){
var _0x24b457;
_0x2688b9=_0x5d9e6d(_0x285372,null,_0x3bfb5e,[]);
for(_0x3bfb5e=_0x285372['length'];
_0x3bfb5e--;
)(_0x24b457=_0x2688b9[_0x3bfb5e])&&(_0x285372[_0x3bfb5e]=!(_0x4393eb[_0x3bfb5e]=_0x24b457));

}):function(_0x5019bd,_0x238ccf,_0x202cef){
return _0x4ed2e6[0x0]=_0x5019bd,_0x5d9e6d(_0x4ed2e6,null,_0x202cef,_0x38a08d),_0x4ed2e6[0x0]=null,!_0x38a08d['pop']();

};

}),'has':_0x4ee380(function(_0x1ffb83){
return function(_0x5d7d87){
return 0x0<_0x6a2e7e(_0x1ffb83,_0x5d7d87)['length'];

};

}),'contains':_0x4ee380(function(_0x175e3b){
return _0x175e3b=_0x175e3b['replace'](_0x431c04,_0x5976eb),function(_0x4a096a){
return-0x1<(_0x4a096a['textContent']||_0x4a096a['innerText']||_0x8f5d9b(_0x4a096a))['indexOf'](_0x175e3b);

};

}),'lang':_0x4ee380(function(_0x4996a3){
return _0x2e4774['test'](_0x4996a3||'')||_0x6a2e7e['error']('unsupported\x20lang:\x20'+_0x4996a3),_0x4996a3=_0x4996a3['replace'](_0x431c04,_0x5976eb)['toLowerCase'](),function(_0x48b47a){
var _0x4bbfbc;
do if(_0x4bbfbc=_0x2acb23?_0x48b47a['lang']:_0x48b47a['getAttribute']('xml:lang')||_0x48b47a['getAttribute']('lang'))return _0x4bbfbc=_0x4bbfbc['toLowerCase'](),_0x4bbfbc===_0x4996a3||0x0===_0x4bbfbc['indexOf'](_0x4996a3+'-');
while((_0x48b47a=_0x48b47a['parentNode'])&&0x1===_0x48b47a['nodeType']);
return!0x1;

};

}),'target':function(_0x393497){
var _0x29b2ec=_0x2d9f6a['location']&&_0x2d9f6a['location']['hash'];
return _0x29b2ec&&_0x29b2ec['slice'](0x1)===_0x393497['id'];

},'root':function(_0xd8524d){
return _0xd8524d===_0x25aec9;

},'focus':function(_0x3eee85){
return _0x3eee85===_0x2ec1bb['activeElement']&&(!_0x2ec1bb['hasFocus']||_0x2ec1bb['hasFocus']())&&!(!_0x3eee85['type']&&!_0x3eee85['href']&&!~_0x3eee85['tabIndex']);

},'enabled':_0x1e0e29(!0x1),'disabled':_0x1e0e29(!0x0),'checked':function(_0x6bf2a3){
var _0x2c4295=_0x6bf2a3['nodeName']['toLowerCase']();
return'input'===_0x2c4295&&!!_0x6bf2a3['checked']||'option'===_0x2c4295&&!!_0x6bf2a3['selected'];

},'selected':function(_0x5048d6){
return _0x5048d6['parentNode']&&_0x5048d6['parentNode']['selectedIndex'],!0x0===_0x5048d6['selected'];

},'empty':function(_0x207a6d){
for(_0x207a6d=_0x207a6d['firstChild'];
_0x207a6d;
_0x207a6d=_0x207a6d['nextSibling'])if(0x6>_0x207a6d['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x5956bd){
return!_0x1d1bbf['pseudos']['empty'](_0x5956bd);

},'header':function(_0x5c9ca2){
return _0x419f2c['test'](_0x5c9ca2['nodeName']);

},'input':function(_0x209622){
return _0x4612f9['test'](_0x209622['nodeName']);

},'button':function(_0x591b26){
var _0x145652=_0x591b26['nodeName']['toLowerCase']();
return'input'===_0x145652&&'button'===_0x591b26['type']||'button'===_0x145652;

},'text':function(_0x57e0dc){
var _0x3bf4f1;
return'input'===_0x57e0dc['nodeName']['toLowerCase']()&&'text'===_0x57e0dc['type']&&(null==(_0x3bf4f1=_0x57e0dc['getAttribute']('type'))||'text'===_0x3bf4f1['toLowerCase']());

},'first':_0x6169e2(function(){
return[0x0];

}),'last':_0x6169e2(function(_0x206ef9,_0x5ddd7d){
return[_0x5ddd7d-0x1];

}),'eq':_0x6169e2(function(_0x1bfc69,_0x224a53,_0x483cb4){
return[0x0>_0x483cb4?_0x483cb4+_0x224a53:_0x483cb4];

}),'even':_0x6169e2(function(_0x186534,_0x4fa5f8){
for(var _0xcf0a0=0x0;
_0xcf0a0<_0x4fa5f8;
_0xcf0a0+=0x2)_0x186534['push'](_0xcf0a0);
return _0x186534;

}),'odd':_0x6169e2(function(_0x32ded2,_0x5f338f){
for(var _0x174558=0x1;
_0x174558<_0x5f338f;
_0x174558+=0x2)_0x32ded2['push'](_0x174558);
return _0x32ded2;

}),'lt':_0x6169e2(function(_0x468320,_0x1e2e91,_0x125bf6){
for(_0x1e2e91=0x0>_0x125bf6?_0x125bf6+_0x1e2e91:_0x125bf6;
0x0<=--_0x1e2e91;
)_0x468320['push'](_0x1e2e91);
return _0x468320;

}),'gt':_0x6169e2(function(_0x4e3c28,_0x246b5e,_0x3cd196){
for(_0x3cd196=0x0>_0x3cd196?_0x3cd196+_0x246b5e:_0x3cd196;
++_0x3cd196<_0x246b5e;
)_0x4e3c28['push'](_0x3cd196);
return _0x4e3c28;

})
}
},_0x1d1bbf['pseudos']['nth']=_0x1d1bbf['pseudos']['eq'];
for(_0x1b7d5c in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x1d1bbf['pseudos'][_0x1b7d5c]=_0x5c8dd3(_0x1b7d5c);
for(_0x1b7d5c in{
'submit':!0x0,'reset':!0x0
})_0x1d1bbf['pseudos'][_0x1b7d5c]=_0x5b7ad5(_0x1b7d5c);
_0x1ed5b0['prototype']=_0x1d1bbf['filters']=_0x1d1bbf['pseudos'],_0x1d1bbf['setFilters']=new _0x1ed5b0(),_0x34a830=_0x6a2e7e['tokenize']=function(_0x4aa0cc,_0x5b9a3a){
var _0x28c9ae,_0x3609f5,_0x17c409,_0x1a90e6,_0x3d5628,_0x2d0e66,_0x5f3988;
if(_0x3d5628=_0x499922[_0x4aa0cc+'\x20'])return _0x5b9a3a?0x0:_0x3d5628['slice'](0x0);
_0x3d5628=_0x4aa0cc,_0x2d0e66=[];
for(_0x5f3988=_0x1d1bbf['preFilter'];
_0x3d5628;
){
_0x28c9ae&&!(_0x3609f5=_0x527c4d['exec'](_0x3d5628))||(_0x3609f5&&(_0x3d5628=_0x3d5628['slice'](_0x3609f5[0x0]['length'])||_0x3d5628),_0x2d0e66['push'](_0x17c409=[])),_0x28c9ae=!0x1,(_0x3609f5=_0x33f64c['exec'](_0x3d5628))&&(_0x28c9ae=_0x3609f5['shift'](),_0x17c409['push']({
'value':_0x28c9ae,'type':_0x3609f5[0x0]['replace'](_0x1080b3,'\x20')
}),_0x3d5628=_0x3d5628['slice'](_0x28c9ae['length']));
for(_0x1a90e6 in _0x1d1bbf['filter'])!(_0x3609f5=_0x4d66dc[_0x1a90e6]['exec'](_0x3d5628))||_0x5f3988[_0x1a90e6]&&!(_0x3609f5=_0x5f3988[_0x1a90e6](_0x3609f5))||(_0x28c9ae=_0x3609f5['shift'](),_0x17c409['push']({
'value':_0x28c9ae,'type':_0x1a90e6,'matches':_0x3609f5
}),_0x3d5628=_0x3d5628['slice'](_0x28c9ae['length']));
if(!_0x28c9ae)break;

}return _0x5b9a3a?_0x3d5628['length']:_0x3d5628?_0x6a2e7e['error'](_0x4aa0cc):_0x499922(_0x4aa0cc,_0x2d0e66)['slice'](0x0);

},_0x235355=(_0x1d5b62=_0x6a2e7e['compile']=function(_0x3232cf,_0x437abf){
var _0x6809e9,_0x2e45fa=[],_0x50caec=[],_0x2e10a2=_0x299353[_0x3232cf+'\x20'];
if(!_0x2e10a2){
_0x437abf||(_0x437abf=_0x34a830(_0x3232cf));
for(_0x6809e9=_0x437abf['length'];
_0x6809e9--;
)_0x2e10a2=_0x4c0167(_0x437abf[_0x6809e9]),_0x2e10a2[_0x2d02b2]?_0x2e45fa['push'](_0x2e10a2):_0x50caec['push'](_0x2e10a2);
_0x6809e9=_0x299353;
var _0x34e253=0x0<_0x2e45fa['length'],_0x5e5e24=0x0<_0x50caec['length'],_0x2e10a2=function(_0x50f89e,_0x44ad20,_0x4592e9,_0x702969,_0x28b085){
var _0x219ff2,_0x48b824,_0x565da1,_0x57fba8=0x0,_0x52d246='0',_0xb4a12a=_0x50f89e&&[],_0x250660=[],_0x4cf20e=_0x557fbd,_0x2bf3d4=_0x50f89e||_0x5e5e24&&_0x1d1bbf['find']['TAG']('*',_0x28b085),_0x19153b=_0x38ce0e+=null==_0x4cf20e?0x1:Math['random']()||0.1,_0xa32658=_0x2bf3d4['length'];
for(_0x28b085&&(_0x557fbd=_0x44ad20===_0x2ec1bb||_0x44ad20||_0x28b085);
_0x52d246!==_0xa32658&&null!=(_0x219ff2=_0x2bf3d4[_0x52d246]);
_0x52d246++){
if(_0x5e5e24&&_0x219ff2){
_0x48b824=0x0;
for(_0x44ad20||_0x219ff2['ownerDocument']===_0x2ec1bb||(_0x490746(_0x219ff2),_0x4592e9=!_0x2acb23);
_0x565da1=_0x50caec[_0x48b824++];
)if(_0x565da1(_0x219ff2,_0x44ad20||_0x2ec1bb,_0x4592e9)){
_0x702969['push'](_0x219ff2);
break;

}_0x28b085&&(_0x38ce0e=_0x19153b);

}_0x34e253&&((_0x219ff2=!_0x565da1&&_0x219ff2)&&_0x57fba8--,_0x50f89e&&_0xb4a12a['push'](_0x219ff2));

}if(_0x57fba8+=_0x52d246,_0x34e253&&_0x52d246!==_0x57fba8){
for(_0x48b824=0x0;
_0x565da1=_0x2e45fa[_0x48b824++];
)_0x565da1(_0xb4a12a,_0x250660,_0x44ad20,_0x4592e9);
if(_0x50f89e){
if(0x0<_0x57fba8){
for(;
_0x52d246--;
)_0xb4a12a[_0x52d246]||_0x250660[_0x52d246]||(_0x250660[_0x52d246]=_0x172553['call'](_0x702969));

}_0x250660=_0x194c9a(_0x250660);

}_0x58579b['apply'](_0x702969,_0x250660),_0x28b085&&!_0x50f89e&&0x0<_0x250660['length']&&0x1<_0x57fba8+_0x2e45fa['length']&&_0x6a2e7e['uniqueSort'](_0x702969);

}return _0x28b085&&(_0x38ce0e=_0x19153b,_0x557fbd=_0x4cf20e),_0xb4a12a;

},_0x2e10a2=_0x34e253?_0x4ee380(_0x2e10a2):_0x2e10a2,_0x2e10a2=_0x6809e9(_0x3232cf,_0x2e10a2);
_0x2e10a2['selector']=_0x3232cf;

}return _0x2e10a2;

},_0x5474a6=_0x6a2e7e['select']=function(_0xa5427c,_0x2a722f,_0x29f424,_0x20d61b){
var _0x39c07d,_0x148fb4,_0x14f714,_0x3d01aa,_0x125197,_0x1574d0='function'==typeof _0xa5427c&&_0xa5427c,_0x3b07c3=!_0x20d61b&&_0x34a830(_0xa5427c=_0x1574d0['selector']||_0xa5427c);
if(_0x29f424=_0x29f424||[],0x1===_0x3b07c3['length']){
if(_0x148fb4=_0x3b07c3[0x0]=_0x3b07c3[0x0]['slice'](0x0),0x2<_0x148fb4['length']&&'ID'===(_0x14f714=_0x148fb4[0x0])['type']&&0x9===_0x2a722f['nodeType']&&_0x2acb23&&_0x1d1bbf['relative'][_0x148fb4[0x1]['type']]){
if(_0x2a722f=(_0x1d1bbf['find']['ID'](_0x14f714['matches'][0x0]['replace'](_0x431c04,_0x5976eb),_0x2a722f)||[])[0x0],!_0x2a722f)return _0x29f424;
_0x1574d0&&(_0x2a722f=_0x2a722f['parentNode']),_0xa5427c=_0xa5427c['slice'](_0x148fb4['shift']()['value']['length']);

}for(_0x39c07d=_0x4d66dc['needsContext']['test'](_0xa5427c)?0x0:_0x148fb4['length'];
_0x39c07d--&&!(_0x14f714=_0x148fb4[_0x39c07d],_0x1d1bbf['relative'][_0x3d01aa=_0x14f714['type']]);
)if((_0x125197=_0x1d1bbf['find'][_0x3d01aa])&&(_0x20d61b=_0x125197(_0x14f714['matches'][0x0]['replace'](_0x431c04,_0x5976eb),_0x1da58a['test'](_0x148fb4[0x0]['type'])&&_0x4ac560(_0x2a722f['parentNode'])||_0x2a722f))){
if(_0x148fb4['splice'](_0x39c07d,0x1),_0xa5427c=_0x20d61b['length']&&_0x30e3e5(_0x148fb4),!_0xa5427c)return _0x58579b['apply'](_0x29f424,_0x20d61b),_0x29f424;
break;

}
}return(_0x1574d0||_0x1d5b62(_0xa5427c,_0x3b07c3))(_0x20d61b,_0x2a722f,!_0x2acb23,_0x29f424,!_0x2a722f||_0x1da58a['test'](_0xa5427c)&&_0x4ac560(_0x2a722f['parentNode'])||_0x2a722f),_0x29f424;

},_0x2dffb5['sortStable']=_0x2d02b2['split']('')['sort'](_0x35beb7)['join']('')===_0x2d02b2,_0x2dffb5['detectDuplicates']=!!_0x4e1b2c,_0x490746(),_0x2dffb5['sortDetached']=_0x33aa0b(function(_0x1f109e){
return 0x1&_0x1f109e['compareDocumentPosition'](_0x2ec1bb['createElement']('fieldset'));

}),_0x33aa0b(function(_0x5538cc){
return _0x5538cc['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x5538cc['firstChild']['getAttribute']('href');

})||_0x552671('type|href|height|width',function(_0x334512,_0x27bf6b,_0x147ed3){
if(!_0x147ed3)return _0x334512['getAttribute'](_0x27bf6b,'type'===_0x27bf6b['toLowerCase']()?0x1:0x2);

}),_0x2dffb5['attributes']&&_0x33aa0b(function(_0x24b54e){
return _0x24b54e['innerHTML']='<input/>',_0x24b54e['firstChild']['setAttribute']('value',''),''===_0x24b54e['firstChild']['getAttribute']('value');

})||_0x552671('value',function(_0xaf8492,_0x3bd68f,_0xd02b32){
if(!_0xd02b32&&'input'===_0xaf8492['nodeName']['toLowerCase']())return _0xaf8492['defaultValue'];

}),_0x33aa0b(function(_0x55e971){
return null==_0x55e971['getAttribute']('disabled');

})||_0x552671('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0xe1315e,_0x310033,_0x26cc45){
var _0x1319ee;
if(!_0x26cc45)return!0x0===_0xe1315e[_0x310033]?_0x310033['toLowerCase']():(_0x1319ee=_0xe1315e['getAttributeNode'](_0x310033))&&_0x1319ee['specified']?_0x1319ee['value']:null;

}),_0x6a2e7e),_0x40de46['find']=_0x235355,_0x40de46['expr']=_0x235355['selectors'],_0x40de46['expr'][':']=_0x40de46['expr']['pseudos'],_0x40de46['uniqueSort']=_0x40de46['unique']=_0x235355['uniqueSort'],_0x40de46['text']=_0x235355['getText'],_0x40de46['isXMLDoc']=_0x235355['isXML'],_0x40de46['contains']=_0x235355['contains'],_0x40de46['escapeSelector']=_0x235355['escape'];
var _0x3b32c3=function(_0x31983e,_0x3aba1b,_0x45b142){
for(var _0x4621ed=[],_0x5c2e54=void 0x0!==_0x45b142;
(_0x31983e=_0x31983e[_0x3aba1b])&&0x9!==_0x31983e['nodeType'];
)if(0x1===_0x31983e['nodeType']){
if(_0x5c2e54&&_0x40de46(_0x31983e)['is'](_0x45b142))break;
_0x4621ed['push'](_0x31983e);

}return _0x4621ed;

},_0x1ee731=function(_0x35e14d,_0x122dbf){
for(var _0x40571a=[];
_0x35e14d;
_0x35e14d=_0x35e14d['nextSibling'])0x1===_0x35e14d['nodeType']&&_0x35e14d!==_0x122dbf&&_0x40571a['push'](_0x35e14d);
return _0x40571a;

},_0x587664=_0x40de46['expr']['match']['needsContext'],_0x356b49=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x25f782=/^.[^:#\[\.,]*$/;
_0x40de46['filter']=function(_0x479f83,_0x3712ad,_0x145c1c){
var _0x1cc91a=_0x3712ad[0x0];
return _0x145c1c&&(_0x479f83=':not('+_0x479f83+')'),0x1===_0x3712ad['length']&&0x1===_0x1cc91a['nodeType']?_0x40de46['find']['matchesSelector'](_0x1cc91a,_0x479f83)?[_0x1cc91a]:[]:_0x40de46['find']['matches'](_0x479f83,_0x40de46['grep'](_0x3712ad,function(_0x240c2c){
return 0x1===_0x240c2c['nodeType'];

}));

},_0x40de46['fn']['extend']({
'find':function(_0x3ef50b){
var _0x507135,_0x362ed5,_0x483593=this['length'],_0x58bdb9=this;
if('string'!=typeof _0x3ef50b)return this['pushStack'](_0x40de46(_0x3ef50b)['filter'](function(){
for(_0x507135=0x0;
_0x507135<_0x483593;
_0x507135++)if(_0x40de46['contains'](_0x58bdb9[_0x507135],this))return!0x0;

}));
_0x362ed5=this['pushStack']([]);
for(_0x507135=0x0;
_0x507135<_0x483593;
_0x507135++)_0x40de46['find'](_0x3ef50b,_0x58bdb9[_0x507135],_0x362ed5);
return 0x1<_0x483593?_0x40de46['uniqueSort'](_0x362ed5):_0x362ed5;

},'filter':function(_0x1d5fb9){
return this['pushStack'](_0x56c066(this,_0x1d5fb9||[],!0x1));

},'not':function(_0x1085d6){
return this['pushStack'](_0x56c066(this,_0x1085d6||[],!0x0));

},'is':function(_0x445b82){
return!!_0x56c066(this,'string'==typeof _0x445b82&&_0x587664['test'](_0x445b82)?_0x40de46(_0x445b82):_0x445b82||[],!0x1)['length'];

}
});
var _0x50ac1d,_0x1fe906=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x40de46['fn']['init']=function(_0x34fb58,_0x5f4b42,_0x3b7833){
var _0x1b9a79,_0x2c06e1;
if(!_0x34fb58)return this;
if(_0x3b7833=_0x3b7833||_0x50ac1d,'string'==typeof _0x34fb58){
if(_0x1b9a79='<'===_0x34fb58[0x0]&&'>'===_0x34fb58[_0x34fb58['length']-0x1]&&0x3<=_0x34fb58['length']?[null,_0x34fb58,null]:_0x1fe906['exec'](_0x34fb58),!_0x1b9a79||!_0x1b9a79[0x1]&&_0x5f4b42)return!_0x5f4b42||_0x5f4b42['jquery']?(_0x5f4b42||_0x3b7833)['find'](_0x34fb58):this['constructor'](_0x5f4b42)['find'](_0x34fb58);
if(_0x1b9a79[0x1]){
if(_0x5f4b42=_0x5f4b42 instanceof _0x40de46?_0x5f4b42[0x0]:_0x5f4b42,_0x40de46['merge'](this,_0x40de46['parseHTML'](_0x1b9a79[0x1],_0x5f4b42&&_0x5f4b42['nodeType']?_0x5f4b42['ownerDocument']||_0x5f4b42:_0x42041e,!0x0)),_0x356b49['test'](_0x1b9a79[0x1])&&_0x40de46['isPlainObject'](_0x5f4b42)){
for(_0x1b9a79 in _0x5f4b42)_0x40de46['isFunction'](this[_0x1b9a79])?this[_0x1b9a79](_0x5f4b42[_0x1b9a79]):this['attr'](_0x1b9a79,_0x5f4b42[_0x1b9a79]);

}return this;

}return _0x2c06e1=_0x42041e['getElementById'](_0x1b9a79[0x2]),_0x2c06e1&&(this[0x0]=_0x2c06e1,this['length']=0x1),this;

}return _0x34fb58['nodeType']?(this[0x0]=_0x34fb58,this['length']=0x1,this):_0x40de46['isFunction'](_0x34fb58)?void 0x0!==_0x3b7833['ready']?_0x3b7833['ready'](_0x34fb58):_0x34fb58(_0x40de46):_0x40de46['makeArray'](_0x34fb58,this);

})['prototype']=_0x40de46['fn'],_0x50ac1d=_0x40de46(_0x42041e);
var _0x406cab=/^(?:parents|prev(?:Until|All))/,_0x278e8c={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x40de46['fn']['extend']({
'has':function(_0x54aef7){
var _0x42932a=_0x40de46(_0x54aef7,this),_0x485a7a=_0x42932a['length'];
return this['filter'](function(){
for(var _0x136a93=0x0;
_0x136a93<_0x485a7a;
_0x136a93++)if(_0x40de46['contains'](this,_0x42932a[_0x136a93]))return!0x0;

});

},'closest':function(_0x305506,_0x281724){
var _0x54f1eb,_0x2ce612=0x0,_0x573f37=this['length'],_0x49beb9=[],_0x555ba0='string'!=typeof _0x305506&&_0x40de46(_0x305506);
if(!_0x587664['test'](_0x305506)){
for(;
_0x2ce612<_0x573f37;
_0x2ce612++)for(_0x54f1eb=this[_0x2ce612];
_0x54f1eb&&_0x54f1eb!==_0x281724;
_0x54f1eb=_0x54f1eb['parentNode'])if(0xb>_0x54f1eb['nodeType']&&(_0x555ba0?-0x1<_0x555ba0['index'](_0x54f1eb):0x1===_0x54f1eb['nodeType']&&_0x40de46['find']['matchesSelector'](_0x54f1eb,_0x305506))){
_0x49beb9['push'](_0x54f1eb);
break;

}
}return this['pushStack'](0x1<_0x49beb9['length']?_0x40de46['uniqueSort'](_0x49beb9):_0x49beb9);

},'index':function(_0xf0036b){
return _0xf0036b?'string'==typeof _0xf0036b?_0x146c45['call'](_0x40de46(_0xf0036b),this[0x0]):_0x146c45['call'](this,_0xf0036b['jquery']?_0xf0036b[0x0]:_0xf0036b):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x299974,_0x50c8a0){
return this['pushStack'](_0x40de46['uniqueSort'](_0x40de46['merge'](this['get'](),_0x40de46(_0x299974,_0x50c8a0))));

},'addBack':function(_0x10ef06){
return this['add'](null==_0x10ef06?this['prevObject']:this['prevObject']['filter'](_0x10ef06));

}
}),_0x40de46['each']({
'parent':function(_0x58bb5a){
return(_0x58bb5a=_0x58bb5a['parentNode'])&&0xb!==_0x58bb5a['nodeType']?_0x58bb5a:null;

},'parents':function(_0x437f46){
return _0x3b32c3(_0x437f46,'parentNode');

},'parentsUntil':function(_0x4e3919,_0x55b0c8,_0x33c5e7){
return _0x3b32c3(_0x4e3919,'parentNode',_0x33c5e7);

},'next':function(_0x6170a9){
return _0x4a5cb5(_0x6170a9,'nextSibling');

},'prev':function(_0x39390c){
return _0x4a5cb5(_0x39390c,'previousSibling');

},'nextAll':function(_0x3ae51d){
return _0x3b32c3(_0x3ae51d,'nextSibling');

},'prevAll':function(_0x31a988){
return _0x3b32c3(_0x31a988,'previousSibling');

},'nextUntil':function(_0x594404,_0x2cb30b,_0x418d3c){
return _0x3b32c3(_0x594404,'nextSibling',_0x418d3c);

},'prevUntil':function(_0x30d1a4,_0x490049,_0x313bbd){
return _0x3b32c3(_0x30d1a4,'previousSibling',_0x313bbd);

},'siblings':function(_0x3d1d6d){
return _0x1ee731((_0x3d1d6d['parentNode']||{

})['firstChild'],_0x3d1d6d);

},'children':function(_0x550775){
return _0x1ee731(_0x550775['firstChild']);

},'contents':function(_0x5cfe66){
return _0x1aed65(_0x5cfe66,'iframe')?_0x5cfe66['contentDocument']:(_0x1aed65(_0x5cfe66,'template')&&(_0x5cfe66=_0x5cfe66['content']||_0x5cfe66),_0x40de46['merge']([],_0x5cfe66['childNodes']));

}
},function(_0x2d1aaf,_0x4ccaed){
_0x40de46['fn'][_0x2d1aaf]=function(_0x53b93e,_0x160c24){
var _0x434756=_0x40de46['map'](this,_0x4ccaed,_0x53b93e);
return'Until'!==_0x2d1aaf['slice'](-0x5)&&(_0x160c24=_0x53b93e),_0x160c24&&'string'==typeof _0x160c24&&(_0x434756=_0x40de46['filter'](_0x160c24,_0x434756)),0x1<this['length']&&(_0x278e8c[_0x2d1aaf]||_0x40de46['uniqueSort'](_0x434756),_0x406cab['test'](_0x2d1aaf)&&_0x434756['reverse']()),this['pushStack'](_0x434756);

};

});
var _0x508b3c=/[^\x20\t\r\n\f]+/g;
_0x40de46['Callbacks']=function(_0x4c0cd4){
var _0x598e0c;
if('string'==typeof _0x4c0cd4){
var _0x555e59={

};
_0x598e0c=(_0x40de46['each'](_0x4c0cd4['match'](_0x508b3c)||[],function(_0x306ba6,_0x185078){
_0x555e59[_0x185078]=!0x0;

}),_0x555e59);

}else _0x598e0c=_0x40de46['extend']({

},_0x4c0cd4);
_0x4c0cd4=_0x598e0c;
var _0x8f11e,_0x39af5f,_0x4b5623,_0x362dbf,_0x42abf0=[],_0x390b27=[],_0x26348f=-0x1,_0x340769=function(){
_0x362dbf=_0x362dbf||_0x4c0cd4['once'];
for(_0x4b5623=_0x8f11e=!0x0;
_0x390b27['length'];
_0x26348f=-0x1)for(_0x39af5f=_0x390b27['shift']();
++_0x26348f<_0x42abf0['length'];
)!0x1===_0x42abf0[_0x26348f]['apply'](_0x39af5f[0x0],_0x39af5f[0x1])&&_0x4c0cd4['stopOnFalse']&&(_0x26348f=_0x42abf0['length'],_0x39af5f=!0x1);
_0x4c0cd4['memory']||(_0x39af5f=!0x1),_0x8f11e=!0x1,_0x362dbf&&(_0x42abf0=_0x39af5f?[]:'');

},_0x3598cc={
'add':function(){
return _0x42abf0&&(_0x39af5f&&!_0x8f11e&&(_0x26348f=_0x42abf0['length']-0x1,_0x390b27['push'](_0x39af5f)),function _0x14d46b(_0xe8854a){
_0x40de46['each'](_0xe8854a,function(_0x535131,_0x5dcaaa){
_0x40de46['isFunction'](_0x5dcaaa)?_0x4c0cd4['unique']&&_0x3598cc['has'](_0x5dcaaa)||_0x42abf0['push'](_0x5dcaaa):_0x5dcaaa&&_0x5dcaaa['length']&&'string'!==_0x40de46['type'](_0x5dcaaa)&&_0x14d46b(_0x5dcaaa);

});

}(arguments),_0x39af5f&&!_0x8f11e&&_0x340769()),this;

},'remove':function(){
return _0x40de46['each'](arguments,function(_0x2e8e4d,_0x37d1ff){
for(var _0x1f6e7a;
-0x1<(_0x1f6e7a=_0x40de46['inArray'](_0x37d1ff,_0x42abf0,_0x1f6e7a));
)_0x42abf0['splice'](_0x1f6e7a,0x1),_0x1f6e7a<=_0x26348f&&_0x26348f--;

}),this;

},'has':function(_0x3d34ee){
return _0x3d34ee?-0x1<_0x40de46['inArray'](_0x3d34ee,_0x42abf0):0x0<_0x42abf0['length'];

},'empty':function(){
return _0x42abf0&&(_0x42abf0=[]),this;

},'disable':function(){
return _0x362dbf=_0x390b27=[],_0x42abf0=_0x39af5f='',this;

},'disabled':function(){
return!_0x42abf0;

},'lock':function(){
return _0x362dbf=_0x390b27=[],_0x39af5f||_0x8f11e||(_0x42abf0=_0x39af5f=''),this;

},'locked':function(){
return!!_0x362dbf;

},'fireWith':function(_0x31362c,_0x102e2f){
return _0x362dbf||(_0x102e2f=_0x102e2f||[],_0x102e2f=[_0x31362c,_0x102e2f['slice']?_0x102e2f['slice']():_0x102e2f],_0x390b27['push'](_0x102e2f),_0x8f11e||_0x340769()),this;

},'fire':function(){
return _0x3598cc['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x4b5623;

}
};
return _0x3598cc;

},_0x40de46['extend']({
'Deferred':function(_0x79dec6){
var _0x5ef540=[['notify','progress',_0x40de46['Callbacks']('memory'),_0x40de46['Callbacks']('memory'),0x2],['resolve','done',_0x40de46['Callbacks']('once\x20memory'),_0x40de46['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x40de46['Callbacks']('once\x20memory'),_0x40de46['Callbacks']('once\x20memory'),0x1,'rejected']],_0x5c74c1='pending',_0x3d50da={
'state':function(){
return _0x5c74c1;

},'always':function(){
return _0x59f2f6['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x4f17fb){
return _0x3d50da['then'](null,_0x4f17fb);

},'pipe':function(){
var _0x1e5c54=arguments;
return _0x40de46['Deferred'](function(_0x183abe){
_0x40de46['each'](_0x5ef540,function(_0x48cb48,_0x158788){
var _0x157b77=_0x40de46['isFunction'](_0x1e5c54[_0x158788[0x4]])&&_0x1e5c54[_0x158788[0x4]];
_0x59f2f6[_0x158788[0x1]](function(){
var _0x2888bc=_0x157b77&&_0x157b77['apply'](this,arguments);
_0x2888bc&&_0x40de46['isFunction'](_0x2888bc['promise'])?_0x2888bc['promise']()['progress'](_0x183abe['notify'])['done'](_0x183abe['resolve'])['fail'](_0x183abe['reject']):_0x183abe[_0x158788[0x0]+'With'](this,_0x157b77?[_0x2888bc]:arguments);

});

}),_0x1e5c54=null;

})['promise']();

},'then':function(_0x97aa24,_0x5e421a,_0x211ada){
function _0x44a99b(_0x5cfca4,_0xdf54b2,_0x122e08,_0x607ce6){
return function(){
var _0x5b5830=this,_0x557134=arguments,_0x38a84a=function(){
var _0x1646b6,_0x1a819c;
if(!(_0x5cfca4<_0x4336cf)){
if(_0x1646b6=_0x122e08['apply'](_0x5b5830,_0x557134),_0x1646b6===_0xdf54b2['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x1a819c=_0x1646b6&&('object'==typeof _0x1646b6||'function'==typeof _0x1646b6)&&_0x1646b6['then'],_0x40de46['isFunction'](_0x1a819c)?_0x607ce6?_0x1a819c['call'](_0x1646b6,_0x44a99b(_0x4336cf,_0xdf54b2,_0xfe16c9,_0x607ce6),_0x44a99b(_0x4336cf,_0xdf54b2,_0x5452ae,_0x607ce6)):(_0x4336cf++,_0x1a819c['call'](_0x1646b6,_0x44a99b(_0x4336cf,_0xdf54b2,_0xfe16c9,_0x607ce6),_0x44a99b(_0x4336cf,_0xdf54b2,_0x5452ae,_0x607ce6),_0x44a99b(_0x4336cf,_0xdf54b2,_0xfe16c9,_0xdf54b2['notifyWith']))):(_0x122e08!==_0xfe16c9&&(_0x5b5830=void 0x0,_0x557134=[_0x1646b6]),(_0x607ce6||_0xdf54b2['resolveWith'])(_0x5b5830,_0x557134));

}
},_0x3512f3=_0x607ce6?_0x38a84a:function(){
try{
_0x38a84a();

}catch(_0xd634cb){
_0x40de46['Deferred']['exceptionHook']&&_0x40de46['Deferred']['exceptionHook'](_0xd634cb,_0x3512f3['stackTrace']),_0x5cfca4+0x1>=_0x4336cf&&(_0x122e08!==_0x5452ae&&(_0x5b5830=void 0x0,_0x557134=[_0xd634cb]),_0xdf54b2['rejectWith'](_0x5b5830,_0x557134));

}
};
_0x5cfca4?_0x3512f3():(_0x40de46['Deferred']['getStackHook']&&(_0x3512f3['stackTrace']=_0x40de46['Deferred']['getStackHook']()),_0x39ae7b['setTimeout'](_0x3512f3));

};

}var _0x4336cf=0x0;
return _0x40de46['Deferred'](function(_0x3ca71c){
_0x5ef540[0x0][0x3]['add'](_0x44a99b(0x0,_0x3ca71c,_0x40de46['isFunction'](_0x211ada)?_0x211ada:_0xfe16c9,_0x3ca71c['notifyWith'])),_0x5ef540[0x1][0x3]['add'](_0x44a99b(0x0,_0x3ca71c,_0x40de46['isFunction'](_0x97aa24)?_0x97aa24:_0xfe16c9)),_0x5ef540[0x2][0x3]['add'](_0x44a99b(0x0,_0x3ca71c,_0x40de46['isFunction'](_0x5e421a)?_0x5e421a:_0x5452ae));

})['promise']();

},'promise':function(_0x489d89){
return null!=_0x489d89?_0x40de46['extend'](_0x489d89,_0x3d50da):_0x3d50da;

}
},_0x59f2f6={

};
return _0x40de46['each'](_0x5ef540,function(_0x189517,_0x1e3239){
var _0x28ca20=_0x1e3239[0x2],_0x47ba7d=_0x1e3239[0x5];
_0x3d50da[_0x1e3239[0x1]]=_0x28ca20['add'],_0x47ba7d&&_0x28ca20['add'](function(){
_0x5c74c1=_0x47ba7d;

},_0x5ef540[0x3-_0x189517][0x2]['disable'],_0x5ef540[0x0][0x2]['lock']),_0x28ca20['add'](_0x1e3239[0x3]['fire']),_0x59f2f6[_0x1e3239[0x0]]=function(){
return _0x59f2f6[_0x1e3239[0x0]+'With'](this===_0x59f2f6?void 0x0:this,arguments),this;

},_0x59f2f6[_0x1e3239[0x0]+'With']=_0x28ca20['fireWith'];

}),_0x3d50da['promise'](_0x59f2f6),_0x79dec6&&_0x79dec6['call'](_0x59f2f6,_0x59f2f6),_0x59f2f6;

},'when':function(_0x49557b){
var _0x228ca4=arguments['length'],_0x186ea4=_0x228ca4,_0x183ce7=Array(_0x186ea4),_0x19e177=_0x4d9125['call'](arguments),_0x38db65=_0x40de46['Deferred'](),_0x5330bd=function(_0x79a1b5){
return function(_0x5cd4fc){
_0x183ce7[_0x79a1b5]=this,_0x19e177[_0x79a1b5]=0x1<arguments['length']?_0x4d9125['call'](arguments):_0x5cd4fc,--_0x228ca4||_0x38db65['resolveWith'](_0x183ce7,_0x19e177);

};

};
if(0x1>=_0x228ca4&&(_0x5ceb96(_0x49557b,_0x38db65['done'](_0x5330bd(_0x186ea4))['resolve'],_0x38db65['reject'],!_0x228ca4),'pending'===_0x38db65['state']()||_0x40de46['isFunction'](_0x19e177[_0x186ea4]&&_0x19e177[_0x186ea4]['then'])))return _0x38db65['then']();
for(;
_0x186ea4--;
)_0x5ceb96(_0x19e177[_0x186ea4],_0x5330bd(_0x186ea4),_0x38db65['reject']);
return _0x38db65['promise']();

}
});
var _0x232cc0=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x40de46['Deferred']['exceptionHook']=function(_0x561cdc,_0x57b2ee){
_0x39ae7b['console']&&_0x39ae7b['console']['warn']&&_0x561cdc&&_0x232cc0['test'](_0x561cdc['name'])&&_0x39ae7b['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x561cdc['message'],_0x561cdc['stack'],_0x57b2ee);

},_0x40de46['readyException']=function(_0x29d519){
_0x39ae7b['setTimeout'](function(){
throw _0x29d519;

});

};
var _0x2385a6=_0x40de46['Deferred']();
_0x40de46['fn']['ready']=function(_0x489888){
return _0x2385a6['then'](_0x489888)['catch'](function(_0x95f753){
_0x40de46['readyException'](_0x95f753);

}),this;

},_0x40de46['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x1c7998){
(!0x0===_0x1c7998?--_0x40de46['readyWait']:_0x40de46['isReady'])||(_0x40de46['isReady']=!0x0,!0x0!==_0x1c7998&&0x0<--_0x40de46['readyWait']||_0x2385a6['resolveWith'](_0x42041e,[_0x40de46]));

}
}),_0x40de46['ready']['then']=_0x2385a6['then'],'complete'===_0x42041e['readyState']||'loading'!==_0x42041e['readyState']&&!_0x42041e['documentElement']['doScroll']?_0x39ae7b['setTimeout'](_0x40de46['ready']):(_0x42041e['addEventListener']('DOMContentLoaded',_0x16aff4),_0x39ae7b['addEventListener']('load',_0x16aff4));
var _0x282b4f=function(_0x206c58,_0x1502ca,_0x35bf86,_0x439900,_0xf07d0b,_0x43892e,_0x160a10){
var _0x2aa2d2=0x0,_0x351255=_0x206c58['length'],_0x5830b3=null==_0x35bf86;
if('object'===_0x40de46['type'](_0x35bf86)){
for(_0x2aa2d2 in(_0xf07d0b=!0x0,_0x35bf86))_0x282b4f(_0x206c58,_0x1502ca,_0x2aa2d2,_0x35bf86[_0x2aa2d2],!0x0,_0x43892e,_0x160a10);

}else{
if(void 0x0!==_0x439900&&(_0xf07d0b=!0x0,_0x40de46['isFunction'](_0x439900)||(_0x160a10=!0x0),_0x5830b3&&(_0x160a10?(_0x1502ca['call'](_0x206c58,_0x439900),_0x1502ca=null):(_0x5830b3=_0x1502ca,_0x1502ca=function(_0x3417cf,_0x4df854,_0x488e21){
return _0x5830b3['call'](_0x40de46(_0x3417cf),_0x488e21);

})),_0x1502ca)){
for(;
_0x2aa2d2<_0x351255;
_0x2aa2d2++)_0x1502ca(_0x206c58[_0x2aa2d2],_0x35bf86,_0x160a10?_0x439900:_0x439900['call'](_0x206c58[_0x2aa2d2],_0x2aa2d2,_0x1502ca(_0x206c58[_0x2aa2d2],_0x35bf86)));

}
}return _0xf07d0b?_0x206c58:_0x5830b3?_0x1502ca['call'](_0x206c58):_0x351255?_0x1502ca(_0x206c58[0x0],_0x35bf86):_0x43892e;

},_0x51f968=function(_0x134483){
return 0x1===_0x134483['nodeType']||0x9===_0x134483['nodeType']||!+_0x134483['nodeType'];

};
_0x21cf3b['uid']=0x1,_0x21cf3b['prototype']={
'cache':function(_0x1e0399){
var _0x23200b=_0x1e0399[this['expando']];
return _0x23200b||(_0x23200b={

},_0x51f968(_0x1e0399)&&(_0x1e0399['nodeType']?_0x1e0399[this['expando']]=_0x23200b:Object['defineProperty'](_0x1e0399,this['expando'],{
'value':_0x23200b,'configurable':!0x0
}))),_0x23200b;

},'set':function(_0x262847,_0x483587,_0x3d2e73){
var _0x45c41a;
_0x262847=this['cache'](_0x262847);
if('string'==typeof _0x483587)_0x262847[_0x40de46['camelCase'](_0x483587)]=_0x3d2e73;
else{
for(_0x45c41a in _0x483587)_0x262847[_0x40de46['camelCase'](_0x45c41a)]=_0x483587[_0x45c41a];

}return _0x262847;

},'get':function(_0x5b0b51,_0x4384e5){
return void 0x0===_0x4384e5?this['cache'](_0x5b0b51):_0x5b0b51[this['expando']]&&_0x5b0b51[this['expando']][_0x40de46['camelCase'](_0x4384e5)];

},'access':function(_0x33ee43,_0x94b1e8,_0x55da96){
return void 0x0===_0x94b1e8||_0x94b1e8&&'string'==typeof _0x94b1e8&&void 0x0===_0x55da96?this['get'](_0x33ee43,_0x94b1e8):(this['set'](_0x33ee43,_0x94b1e8,_0x55da96),void 0x0!==_0x55da96?_0x55da96:_0x94b1e8);

},'remove':function(_0x16176a,_0x2c849e){
var _0x44ef6,_0x41d95f=_0x16176a[this['expando']];
if(void 0x0!==_0x41d95f){
if(void 0x0!==_0x2c849e){
Array['isArray'](_0x2c849e)?_0x2c849e=_0x2c849e['map'](_0x40de46['camelCase']):(_0x2c849e=_0x40de46['camelCase'](_0x2c849e),_0x2c849e=_0x2c849e in _0x41d95f?[_0x2c849e]:_0x2c849e['match'](_0x508b3c)||[]);
for(_0x44ef6=_0x2c849e['length'];
_0x44ef6--;
)delete _0x41d95f[_0x2c849e[_0x44ef6]];

}(void 0x0===_0x2c849e||_0x40de46['isEmptyObject'](_0x41d95f))&&(_0x16176a['nodeType']?_0x16176a[this['expando']]=void 0x0:delete _0x16176a[this['expando']]);

}
},'hasData':function(_0x787c7b){
return _0x787c7b=_0x787c7b[this['expando']],void 0x0!==_0x787c7b&&!_0x40de46['isEmptyObject'](_0x787c7b);

}
};
var _0x3e8df3=new _0x21cf3b(),_0x1fe9f2=new _0x21cf3b(),_0x2e62f1=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x1eb9c8=/[A-Z]/g;
_0x40de46['extend']({
'hasData':function(_0x1d1d32){
return _0x1fe9f2['hasData'](_0x1d1d32)||_0x3e8df3['hasData'](_0x1d1d32);

},'data':function(_0x4419e8,_0x4a0c58,_0x2995a7){
return _0x1fe9f2['access'](_0x4419e8,_0x4a0c58,_0x2995a7);

},'removeData':function(_0x2b3149,_0x1c125f){
_0x1fe9f2['remove'](_0x2b3149,_0x1c125f);

},'_data':function(_0xeaca5f,_0xd42aab,_0xd71a6c){
return _0x3e8df3['access'](_0xeaca5f,_0xd42aab,_0xd71a6c);

},'_removeData':function(_0x523bf1,_0x4ada77){
_0x3e8df3['remove'](_0x523bf1,_0x4ada77);

}
}),_0x40de46['fn']['extend']({
'data':function(_0x5342c5,_0x7efb3c){
var _0x3b59ef,_0x2407c7,_0x20abb0,_0x2a0d70=this[0x0],_0x8ce3c6=_0x2a0d70&&_0x2a0d70['attributes'];
if(void 0x0===_0x5342c5){
if(this['length']&&(_0x20abb0=_0x1fe9f2['get'](_0x2a0d70),0x1===_0x2a0d70['nodeType']&&!_0x3e8df3['get'](_0x2a0d70,'hasDataAttrs'))){
for(_0x3b59ef=_0x8ce3c6['length'];
_0x3b59ef--;
)_0x8ce3c6[_0x3b59ef]&&(_0x2407c7=_0x8ce3c6[_0x3b59ef]['name'],0x0===_0x2407c7['indexOf']('data-')&&(_0x2407c7=_0x40de46['camelCase'](_0x2407c7['slice'](0x5)),_0x474250(_0x2a0d70,_0x2407c7,_0x20abb0[_0x2407c7])));
_0x3e8df3['set'](_0x2a0d70,'hasDataAttrs',!0x0);

}return _0x20abb0;

}return'object'==typeof _0x5342c5?this['each'](function(){
_0x1fe9f2['set'](this,_0x5342c5);

}):_0x282b4f(this,function(_0xc45b71){
var _0x4fea9f;
if(_0x2a0d70&&void 0x0===_0xc45b71){
if((_0x4fea9f=_0x1fe9f2['get'](_0x2a0d70,_0x5342c5),void 0x0!==_0x4fea9f)||(_0x4fea9f=_0x474250(_0x2a0d70,_0x5342c5),void 0x0!==_0x4fea9f))return _0x4fea9f;

}else this['each'](function(){
_0x1fe9f2['set'](this,_0x5342c5,_0xc45b71);

});

},null,_0x7efb3c,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x3aa3d4){
return this['each'](function(){
_0x1fe9f2['remove'](this,_0x3aa3d4);

});

}
}),_0x40de46['extend']({
'queue':function(_0x1cf086,_0x55aff2,_0x59738c){
var _0x5b87ee;
if(_0x1cf086)return _0x55aff2=(_0x55aff2||'fx')+'queue',_0x5b87ee=_0x3e8df3['get'](_0x1cf086,_0x55aff2),_0x59738c&&(!_0x5b87ee||Array['isArray'](_0x59738c)?_0x5b87ee=_0x3e8df3['access'](_0x1cf086,_0x55aff2,_0x40de46['makeArray'](_0x59738c)):_0x5b87ee['push'](_0x59738c)),_0x5b87ee||[];

},'dequeue':function(_0x2b4f86,_0x26780f){
_0x26780f=_0x26780f||'fx';
var _0x33cd63=_0x40de46['queue'](_0x2b4f86,_0x26780f),_0x1fe947=_0x33cd63['length'],_0x2b9baa=_0x33cd63['shift'](),_0x2fe277=_0x40de46['_queueHooks'](_0x2b4f86,_0x26780f),_0x19149a=function(){
_0x40de46['dequeue'](_0x2b4f86,_0x26780f);

};
'inprogress'===_0x2b9baa&&(_0x2b9baa=_0x33cd63['shift'](),_0x1fe947--),_0x2b9baa&&('fx'===_0x26780f&&_0x33cd63['unshift']('inprogress'),delete _0x2fe277['stop'],_0x2b9baa['call'](_0x2b4f86,_0x19149a,_0x2fe277)),!_0x1fe947&&_0x2fe277&&_0x2fe277['empty']['fire']();

},'_queueHooks':function(_0x41a5cf,_0x58960e){
var _0x5b5535=_0x58960e+'queueHooks';
return _0x3e8df3['get'](_0x41a5cf,_0x5b5535)||_0x3e8df3['access'](_0x41a5cf,_0x5b5535,{
'empty':_0x40de46['Callbacks']('once\x20memory')['add'](function(){
_0x3e8df3['remove'](_0x41a5cf,[_0x58960e+'queue',_0x5b5535]);

})
});

}
}),_0x40de46['fn']['extend']({
'queue':function(_0x16a61e,_0x424cb2){
var _0x13c4ec=0x2;
return'string'!=typeof _0x16a61e&&(_0x424cb2=_0x16a61e,_0x16a61e='fx',_0x13c4ec--),arguments['length']<_0x13c4ec?_0x40de46['queue'](this[0x0],_0x16a61e):void 0x0===_0x424cb2?this:this['each'](function(){
var _0x18b327=_0x40de46['queue'](this,_0x16a61e,_0x424cb2);
_0x40de46['_queueHooks'](this,_0x16a61e),'fx'===_0x16a61e&&'inprogress'!==_0x18b327[0x0]&&_0x40de46['dequeue'](this,_0x16a61e);

});

},'dequeue':function(_0x2845b3){
return this['each'](function(){
_0x40de46['dequeue'](this,_0x2845b3);

});

},'clearQueue':function(_0x396714){
return this['queue'](_0x396714||'fx',[]);

},'promise':function(_0x3d3a0d,_0xbc03ef){
var _0x25696d,_0x41b158=0x1,_0x16496d=_0x40de46['Deferred'](),_0x8551c3=this,_0x3c8ad2=this['length'],_0x47d6a5=function(){
--_0x41b158||_0x16496d['resolveWith'](_0x8551c3,[_0x8551c3]);

};
'string'!=typeof _0x3d3a0d&&(_0xbc03ef=_0x3d3a0d,_0x3d3a0d=void 0x0);
for(_0x3d3a0d=_0x3d3a0d||'fx';
_0x3c8ad2--;
)(_0x25696d=_0x3e8df3['get'](_0x8551c3[_0x3c8ad2],_0x3d3a0d+'queueHooks'))&&_0x25696d['empty']&&(_0x41b158++,_0x25696d['empty']['add'](_0x47d6a5));
return _0x47d6a5(),_0x16496d['promise'](_0xbc03ef);

}
});
var _0x419b30=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x47a5cc=RegExp('^(?:([+-])=|)('+_0x419b30+')([a-z%]*)$','i'),_0x2afe50=['Top','Right','Bottom','Left'],_0x1b0c5d=function(_0x3fae6c,_0x4de987){
return _0x3fae6c=_0x4de987||_0x3fae6c,'none'===_0x3fae6c['style']['display']||''===_0x3fae6c['style']['display']&&_0x40de46['contains'](_0x3fae6c['ownerDocument'],_0x3fae6c)&&'none'===_0x40de46['css'](_0x3fae6c,'display');

},_0x1d3b1e=function(_0x30eb64,_0x4deb2b,_0x1831b0,_0x37f37f){
var _0x2b9ca2,_0x540ef8={

};
for(_0x2b9ca2 in _0x4deb2b)_0x540ef8[_0x2b9ca2]=_0x30eb64['style'][_0x2b9ca2],_0x30eb64['style'][_0x2b9ca2]=_0x4deb2b[_0x2b9ca2];
_0x1831b0=_0x1831b0['apply'](_0x30eb64,_0x37f37f||[]);
for(_0x2b9ca2 in _0x4deb2b)_0x30eb64['style'][_0x2b9ca2]=_0x540ef8[_0x2b9ca2];
return _0x1831b0;

},_0x235be2={

};
_0x40de46['fn']['extend']({
'show':function(){
return _0x10a314(this,!0x0);

},'hide':function(){
return _0x10a314(this);

},'toggle':function(_0x3e6aed){
return'boolean'==typeof _0x3e6aed?_0x3e6aed?this['show']():this['hide']():this['each'](function(){
_0x1b0c5d(this)?_0x40de46(this)['show']():_0x40de46(this)['hide']();

});

}
});
var _0x443aa9=/^(?:checkbox|radio)$/i,_0x5062ff=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x3db080=/^$|\/(?:java|ecma)script/i,_0x881f6f={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x881f6f['optgroup']=_0x881f6f['option'],_0x881f6f['tbody']=_0x881f6f['tfoot']=_0x881f6f['colgroup']=_0x881f6f['caption']=_0x881f6f['thead'],_0x881f6f['th']=_0x881f6f['td'];
var _0x5e708b=/<|&#?\w+;
/,_0x572681=_0x42041e['createDocumentFragment']()['appendChild'](_0x42041e['createElement']('div')),_0xfbf895=_0x42041e['createElement']('input');
_0xfbf895['setAttribute']('type','radio'),_0xfbf895['setAttribute']('checked','checked'),_0xfbf895['setAttribute']('name','t'),_0x572681['appendChild'](_0xfbf895),_0x56a584['checkClone']=_0x572681['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x572681['innerHTML']='<textarea>x</textarea>',_0x56a584['noCloneChecked']=!!_0x572681['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x5e808b=_0x42041e['documentElement'],_0x2cc7a5=/^key/,_0x4f9e52=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x5e7428=/^([^.]*)(?:\.(.+)|)/;
_0x40de46['event']={
'global':{

},'add':function(_0x5c6b0d,_0x3cb734,_0x2e9812,_0x33761f,_0x4d200d){
var _0x5f077e,_0x4c177e,_0x443e03,_0xd87227,_0x5f4aac,_0x5cca81,_0x17e22,_0x799f37,_0x1010c1,_0x35faec;
if(_0x5f4aac=_0x3e8df3['get'](_0x5c6b0d)){
_0x2e9812['handler']&&(_0x5f077e=_0x2e9812,_0x2e9812=_0x5f077e['handler'],_0x4d200d=_0x5f077e['selector']),_0x4d200d&&_0x40de46['find']['matchesSelector'](_0x5e808b,_0x4d200d),_0x2e9812['guid']||(_0x2e9812['guid']=_0x40de46['guid']++),(_0xd87227=_0x5f4aac['events'])||(_0xd87227=_0x5f4aac['events']={

}),(_0x4c177e=_0x5f4aac['handle'])||(_0x4c177e=_0x5f4aac['handle']=function(_0xb5a644){
return'undefined'!=typeof _0x40de46&&_0x40de46['event']['triggered']!==_0xb5a644['type']?_0x40de46['event']['dispatch']['apply'](_0x5c6b0d,arguments):void 0x0;

}),_0x3cb734=(_0x3cb734||'')['match'](_0x508b3c)||[''];
for(_0x5f4aac=_0x3cb734['length'];
_0x5f4aac--;
)_0x443e03=_0x5e7428['exec'](_0x3cb734[_0x5f4aac])||[],_0x1010c1=_0x35faec=_0x443e03[0x1],_0x443e03=(_0x443e03[0x2]||'')['split']('.')['sort'](),_0x1010c1&&(_0x17e22=_0x40de46['event']['special'][_0x1010c1]||{

},_0x1010c1=(_0x4d200d?_0x17e22['delegateType']:_0x17e22['bindType'])||_0x1010c1,_0x17e22=_0x40de46['event']['special'][_0x1010c1]||{

},_0x5cca81=_0x40de46['extend']({
'type':_0x1010c1,'origType':_0x35faec,'data':_0x33761f,'handler':_0x2e9812,'guid':_0x2e9812['guid'],'selector':_0x4d200d,'needsContext':_0x4d200d&&_0x40de46['expr']['match']['needsContext']['test'](_0x4d200d),'namespace':_0x443e03['join']('.')
},_0x5f077e),(_0x799f37=_0xd87227[_0x1010c1])||(_0x799f37=_0xd87227[_0x1010c1]=[],_0x799f37['delegateCount']=0x0,_0x17e22['setup']&&!0x1!==_0x17e22['setup']['call'](_0x5c6b0d,_0x33761f,_0x443e03,_0x4c177e)||_0x5c6b0d['addEventListener']&&_0x5c6b0d['addEventListener'](_0x1010c1,_0x4c177e)),_0x17e22['add']&&(_0x17e22['add']['call'](_0x5c6b0d,_0x5cca81),_0x5cca81['handler']['guid']||(_0x5cca81['handler']['guid']=_0x2e9812['guid'])),_0x4d200d?_0x799f37['splice'](_0x799f37['delegateCount']++,0x0,_0x5cca81):_0x799f37['push'](_0x5cca81),_0x40de46['event']['global'][_0x1010c1]=!0x0);

}
},'remove':function(_0x32ba29,_0xdb1189,_0x34b367,_0x28deb3,_0x18c03a){
var _0x2b772d,_0xdf836b,_0x20c1ba,_0x54f1ad,_0x5ee73d,_0x42caee,_0x1ed025,_0xc4d071,_0x123b55,_0x8f2ca8,_0x4ae7e7,_0xa7ba43=_0x3e8df3['hasData'](_0x32ba29)&&_0x3e8df3['get'](_0x32ba29);
if(_0xa7ba43&&(_0x54f1ad=_0xa7ba43['events'])){
_0xdb1189=(_0xdb1189||'')['match'](_0x508b3c)||[''];
for(_0x5ee73d=_0xdb1189['length'];
_0x5ee73d--;
)if(_0x20c1ba=_0x5e7428['exec'](_0xdb1189[_0x5ee73d])||[],_0x123b55=_0x4ae7e7=_0x20c1ba[0x1],_0x8f2ca8=(_0x20c1ba[0x2]||'')['split']('.')['sort'](),_0x123b55){
_0x1ed025=_0x40de46['event']['special'][_0x123b55]||{

},_0x123b55=(_0x28deb3?_0x1ed025['delegateType']:_0x1ed025['bindType'])||_0x123b55,_0xc4d071=_0x54f1ad[_0x123b55]||[],_0x20c1ba=_0x20c1ba[0x2]&&RegExp('(^|\x5c.)'+_0x8f2ca8['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0xdf836b=_0x2b772d=_0xc4d071['length'];
_0x2b772d--;
)_0x42caee=_0xc4d071[_0x2b772d],!_0x18c03a&&_0x4ae7e7!==_0x42caee['origType']||_0x34b367&&_0x34b367['guid']!==_0x42caee['guid']||_0x20c1ba&&!_0x20c1ba['test'](_0x42caee['namespace'])||_0x28deb3&&_0x28deb3!==_0x42caee['selector']&&('**'!==_0x28deb3||!_0x42caee['selector'])||(_0xc4d071['splice'](_0x2b772d,0x1),_0x42caee['selector']&&_0xc4d071['delegateCount']--,_0x1ed025['remove']&&_0x1ed025['remove']['call'](_0x32ba29,_0x42caee));
_0xdf836b&&!_0xc4d071['length']&&(_0x1ed025['teardown']&&!0x1!==_0x1ed025['teardown']['call'](_0x32ba29,_0x8f2ca8,_0xa7ba43['handle'])||_0x40de46['removeEvent'](_0x32ba29,_0x123b55,_0xa7ba43['handle']),delete _0x54f1ad[_0x123b55]);

}else{
for(_0x123b55 in _0x54f1ad)_0x40de46['event']['remove'](_0x32ba29,_0x123b55+_0xdb1189[_0x5ee73d],_0x34b367,_0x28deb3,!0x0);

}_0x40de46['isEmptyObject'](_0x54f1ad)&&_0x3e8df3['remove'](_0x32ba29,'handle\x20events');

}
},'dispatch':function(_0x4e4df4){
var _0x3f5827=_0x40de46['event']['fix'](_0x4e4df4),_0x1a7bde,_0xe59a5c,_0x59681c,_0x190bbb,_0x5be992,_0x54f709,_0x34d132=Array(arguments['length']);
_0xe59a5c=(_0x3e8df3['get'](this,'events')||{

})[_0x3f5827['type']]||[];
var _0x32ae24=_0x40de46['event']['special'][_0x3f5827['type']]||{

};
_0x34d132[0x0]=_0x3f5827;
for(_0x1a7bde=0x1;
_0x1a7bde<arguments['length'];
_0x1a7bde++)_0x34d132[_0x1a7bde]=arguments[_0x1a7bde];
if(_0x3f5827['delegateTarget']=this,!_0x32ae24['preDispatch']||!0x1!==_0x32ae24['preDispatch']['call'](this,_0x3f5827)){
_0x54f709=_0x40de46['event']['handlers']['call'](this,_0x3f5827,_0xe59a5c);
for(_0x1a7bde=0x0;
(_0x190bbb=_0x54f709[_0x1a7bde++])&&!_0x3f5827['isPropagationStopped']();
){
_0x3f5827['currentTarget']=_0x190bbb['elem'];
for(_0xe59a5c=0x0;
(_0x5be992=_0x190bbb['handlers'][_0xe59a5c++])&&!_0x3f5827['isImmediatePropagationStopped']();
)_0x3f5827['rnamespace']&&!_0x3f5827['rnamespace']['test'](_0x5be992['namespace'])||(_0x3f5827['handleObj']=_0x5be992,_0x3f5827['data']=_0x5be992['data'],_0x59681c=((_0x40de46['event']['special'][_0x5be992['origType']]||{

})['handle']||_0x5be992['handler'])['apply'](_0x190bbb['elem'],_0x34d132),void 0x0!==_0x59681c&&!0x1===(_0x3f5827['result']=_0x59681c)&&(_0x3f5827['preventDefault'](),_0x3f5827['stopPropagation']()));

}return _0x32ae24['postDispatch']&&_0x32ae24['postDispatch']['call'](this,_0x3f5827),_0x3f5827['result'];

}
},'handlers':function(_0x344d53,_0x1024d4){
var _0x44d036,_0x83f919,_0x87d17d,_0x40199a,_0x514663,_0x52f6d3=[],_0xdd9347=_0x1024d4['delegateCount'],_0xacf73e=_0x344d53['target'];
if(_0xdd9347&&_0xacf73e['nodeType']&&!('click'===_0x344d53['type']&&0x1<=_0x344d53['button'])){
for(;
_0xacf73e!==this;
_0xacf73e=_0xacf73e['parentNode']||this)if(0x1===_0xacf73e['nodeType']&&('click'!==_0x344d53['type']||!0x0!==_0xacf73e['disabled'])){
_0x40199a=[],_0x514663={

};
for(_0x44d036=0x0;
_0x44d036<_0xdd9347;
_0x44d036++)_0x83f919=_0x1024d4[_0x44d036],_0x87d17d=_0x83f919['selector']+'\x20',void 0x0===_0x514663[_0x87d17d]&&(_0x514663[_0x87d17d]=_0x83f919['needsContext']?-0x1<_0x40de46(_0x87d17d,this)['index'](_0xacf73e):_0x40de46['find'](_0x87d17d,this,null,[_0xacf73e])['length']),_0x514663[_0x87d17d]&&_0x40199a['push'](_0x83f919);
_0x40199a['length']&&_0x52f6d3['push']({
'elem':_0xacf73e,'handlers':_0x40199a
});

}
}return _0xacf73e=this,_0xdd9347<_0x1024d4['length']&&_0x52f6d3['push']({
'elem':_0xacf73e,'handlers':_0x1024d4['slice'](_0xdd9347)
}),_0x52f6d3;

},'addProp':function(_0x125082,_0x5aa6d0){
Object['defineProperty'](_0x40de46['Event']['prototype'],_0x125082,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x40de46['isFunction'](_0x5aa6d0)?function(){
if(this['originalEvent'])return _0x5aa6d0(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x125082];

},'set':function(_0x5ee966){
Object['defineProperty'](this,_0x125082,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x5ee966
});

}
});

},'fix':function(_0x32b51a){
return _0x32b51a[_0x40de46['expando']]?_0x32b51a:new _0x40de46['Event'](_0x32b51a);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x2df8aa()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x2df8aa()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x1aed65(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x388f5d){
return _0x1aed65(_0x388f5d['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x11e596){
void 0x0!==_0x11e596['result']&&_0x11e596['originalEvent']&&(_0x11e596['originalEvent']['returnValue']=_0x11e596['result']);

}
}
}
},_0x40de46['removeEvent']=function(_0x4b401f,_0xe2d7de,_0x559157){
_0x4b401f['removeEventListener']&&_0x4b401f['removeEventListener'](_0xe2d7de,_0x559157);

},_0x40de46['Event']=function(_0x4e9fbe,_0x56814c){
return this instanceof _0x40de46['Event']?(_0x4e9fbe&&_0x4e9fbe['type']?(this['originalEvent']=_0x4e9fbe,this['type']=_0x4e9fbe['type'],this['isDefaultPrevented']=_0x4e9fbe['defaultPrevented']||void 0x0===_0x4e9fbe['defaultPrevented']&&!0x1===_0x4e9fbe['returnValue']?_0xd19fb3:_0x3e6694,this['target']=_0x4e9fbe['target']&&0x3===_0x4e9fbe['target']['nodeType']?_0x4e9fbe['target']['parentNode']:_0x4e9fbe['target'],this['currentTarget']=_0x4e9fbe['currentTarget'],this['relatedTarget']=_0x4e9fbe['relatedTarget']):this['type']=_0x4e9fbe,_0x56814c&&_0x40de46['extend'](this,_0x56814c),this['timeStamp']=_0x4e9fbe&&_0x4e9fbe['timeStamp']||_0x40de46['now'](),void(this[_0x40de46['expando']]=!0x0)):new _0x40de46['Event'](_0x4e9fbe,_0x56814c);

},_0x40de46['Event']['prototype']={
'constructor':_0x40de46['Event'],'isDefaultPrevented':_0x3e6694,'isPropagationStopped':_0x3e6694,'isImmediatePropagationStopped':_0x3e6694,'isSimulated':!0x1,'preventDefault':function(){
var _0x63cc02=this['originalEvent'];
this['isDefaultPrevented']=_0xd19fb3,_0x63cc02&&!this['isSimulated']&&_0x63cc02['preventDefault']();

},'stopPropagation':function(){
var _0x5cc280=this['originalEvent'];
this['isPropagationStopped']=_0xd19fb3,_0x5cc280&&!this['isSimulated']&&_0x5cc280['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x5a422b=this['originalEvent'];
this['isImmediatePropagationStopped']=_0xd19fb3,_0x5a422b&&!this['isSimulated']&&_0x5a422b['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x40de46['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x1004b0){
var _0x38a8a1=_0x1004b0['button'];
return null==_0x1004b0['which']&&_0x2cc7a5['test'](_0x1004b0['type'])?null!=_0x1004b0['charCode']?_0x1004b0['charCode']:_0x1004b0['keyCode']:!_0x1004b0['which']&&void 0x0!==_0x38a8a1&&_0x4f9e52['test'](_0x1004b0['type'])?0x1&_0x38a8a1?0x1:0x2&_0x38a8a1?0x3:0x4&_0x38a8a1?0x2:0x0:_0x1004b0['which'];

}
},_0x40de46['event']['addProp']),_0x40de46['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x1edcf2,_0x1c9331){
_0x40de46['event']['special'][_0x1edcf2]={
'delegateType':_0x1c9331,'bindType':_0x1c9331,'handle':function(_0x5949d1){
var _0x411bc0,_0x4e68e8=_0x5949d1['relatedTarget'],_0x5ae8c9=_0x5949d1['handleObj'];
return _0x4e68e8&&(_0x4e68e8===this||_0x40de46['contains'](this,_0x4e68e8))||(_0x5949d1['type']=_0x5ae8c9['origType'],_0x411bc0=_0x5ae8c9['handler']['apply'](this,arguments),_0x5949d1['type']=_0x1c9331),_0x411bc0;

}
};

}),_0x40de46['fn']['extend']({
'on':function(_0xf522a3,_0x4a8e5f,_0x2df075,_0x4c46ee){
return _0x927b80(this,_0xf522a3,_0x4a8e5f,_0x2df075,_0x4c46ee);

},'one':function(_0x2cebb1,_0xfc4c8e,_0x20862a,_0x2f4a54){
return _0x927b80(this,_0x2cebb1,_0xfc4c8e,_0x20862a,_0x2f4a54,0x1);

},'off':function(_0x419869,_0x4e1506,_0x4528bb){
var _0x44190d,_0x4b9cc6;
if(_0x419869&&_0x419869['preventDefault']&&_0x419869['handleObj'])return _0x44190d=_0x419869['handleObj'],_0x40de46(_0x419869['delegateTarget'])['off'](_0x44190d['namespace']?_0x44190d['origType']+'.'+_0x44190d['namespace']:_0x44190d['origType'],_0x44190d['selector'],_0x44190d['handler']),this;
if('object'==typeof _0x419869){
for(_0x4b9cc6 in _0x419869)this['off'](_0x4b9cc6,_0x4e1506,_0x419869[_0x4b9cc6]);
return this;

}return!0x1!==_0x4e1506&&'function'!=typeof _0x4e1506||(_0x4528bb=_0x4e1506,_0x4e1506=void 0x0),!0x1===_0x4528bb&&(_0x4528bb=_0x3e6694),this['each'](function(){
_0x40de46['event']['remove'](this,_0x419869,_0x4528bb,_0x4e1506);

});

}
});
var _0x5854b5=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x21080b=/<script|<style|<link/i,_0x61a07e=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x2ec3c3=/^true\/(.*)/,_0x26f718=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x40de46['extend']({
'htmlPrefilter':function(_0x512718){
return _0x512718['replace'](_0x5854b5,'<$1></$2>');

},'clone':function(_0x189a45,_0x4ec7e0,_0x580c17){
var _0x1d8807,_0x14c3f8,_0x42063d,_0x5a9601,_0x518490=_0x189a45['cloneNode'](!0x0),_0x25b53e=_0x40de46['contains'](_0x189a45['ownerDocument'],_0x189a45);
if(!_0x56a584['noCloneChecked']&&!(0x1!==_0x189a45['nodeType']&&0xb!==_0x189a45['nodeType']||_0x40de46['isXMLDoc'](_0x189a45))){
_0x5a9601=_0x2e7607(_0x518490),_0x42063d=_0x2e7607(_0x189a45),_0x1d8807=0x0;
for(_0x14c3f8=_0x42063d['length'];
_0x1d8807<_0x14c3f8;
_0x1d8807++){
var _0x64ec94=_0x42063d[_0x1d8807],_0x326c5a=_0x5a9601[_0x1d8807],_0x22081c=_0x326c5a['nodeName']['toLowerCase']();
'input'===_0x22081c&&_0x443aa9['test'](_0x64ec94['type'])?_0x326c5a['checked']=_0x64ec94['checked']:'input'!==_0x22081c&&'textarea'!==_0x22081c||(_0x326c5a['defaultValue']=_0x64ec94['defaultValue']);

}
}if(_0x4ec7e0){
if(_0x580c17){
_0x42063d=_0x42063d||_0x2e7607(_0x189a45),_0x5a9601=_0x5a9601||_0x2e7607(_0x518490),_0x1d8807=0x0;
for(_0x14c3f8=_0x42063d['length'];
_0x1d8807<_0x14c3f8;
_0x1d8807++)_0x51477f(_0x42063d[_0x1d8807],_0x5a9601[_0x1d8807]);

}else _0x51477f(_0x189a45,_0x518490);

}return _0x5a9601=_0x2e7607(_0x518490,'script'),0x0<_0x5a9601['length']&&_0x2208ae(_0x5a9601,!_0x25b53e&&_0x2e7607(_0x189a45,'script')),_0x518490;

},'cleanData':function(_0x45ece3){
for(var _0x46743e,_0x4319c5,_0x48c6ed,_0x10c222=_0x40de46['event']['special'],_0x13ba68=0x0;
void 0x0!==(_0x4319c5=_0x45ece3[_0x13ba68]);
_0x13ba68++)if(_0x51f968(_0x4319c5)){
if(_0x46743e=_0x4319c5[_0x3e8df3['expando']]){
if(_0x46743e['events']){
for(_0x48c6ed in _0x46743e['events'])_0x10c222[_0x48c6ed]?_0x40de46['event']['remove'](_0x4319c5,_0x48c6ed):_0x40de46['removeEvent'](_0x4319c5,_0x48c6ed,_0x46743e['handle']);

}_0x4319c5[_0x3e8df3['expando']]=void 0x0;

}_0x4319c5[_0x1fe9f2['expando']]&&(_0x4319c5[_0x1fe9f2['expando']]=void 0x0);

}
}
}),_0x40de46['fn']['extend']({
'detach':function(_0x2d405a){
return _0x3ffa7b(this,_0x2d405a,!0x0);

},'remove':function(_0x2a707c){
return _0x3ffa7b(this,_0x2a707c);

},'text':function(_0xf4d12e){
return _0x282b4f(this,function(_0x5e5b39){
return void 0x0===_0x5e5b39?_0x40de46['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x5e5b39);

});

},null,_0xf4d12e,arguments['length']);

},'append':function(){
return _0x26daf(this,arguments,function(_0x57752d){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x5522e2(this,_0x57752d)['appendChild'](_0x57752d);

});

},'prepend':function(){
return _0x26daf(this,arguments,function(_0x2744ca){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x3c3aa2=_0x5522e2(this,_0x2744ca);
_0x3c3aa2['insertBefore'](_0x2744ca,_0x3c3aa2['firstChild']);

}
});

},'before':function(){
return _0x26daf(this,arguments,function(_0x2d0c3c){
this['parentNode']&&this['parentNode']['insertBefore'](_0x2d0c3c,this);

});

},'after':function(){
return _0x26daf(this,arguments,function(_0x46b757){
this['parentNode']&&this['parentNode']['insertBefore'](_0x46b757,this['nextSibling']);

});

},'empty':function(){
for(var _0x54c5a9,_0x2d7b80=0x0;
null!=(_0x54c5a9=this[_0x2d7b80]);
_0x2d7b80++)0x1===_0x54c5a9['nodeType']&&(_0x40de46['cleanData'](_0x2e7607(_0x54c5a9,!0x1)),_0x54c5a9['textContent']='');
return this;

},'clone':function(_0x488a2d,_0x5e9348){
return _0x488a2d=null!=_0x488a2d&&_0x488a2d,_0x5e9348=null==_0x5e9348?_0x488a2d:_0x5e9348,this['map'](function(){
return _0x40de46['clone'](this,_0x488a2d,_0x5e9348);

});

},'html':function(_0x35533f){
return _0x282b4f(this,function(_0x2bc5d6){
var _0x3f1ee4=this[0x0]||{

},_0x4390c8=0x0,_0x352e65=this['length'];
if(void 0x0===_0x2bc5d6&&0x1===_0x3f1ee4['nodeType'])return _0x3f1ee4['innerHTML'];
if('string'==typeof _0x2bc5d6&&!_0x21080b['test'](_0x2bc5d6)&&!_0x881f6f[(_0x5062ff['exec'](_0x2bc5d6)||['',''])[0x1]['toLowerCase']()]){
_0x2bc5d6=_0x40de46['htmlPrefilter'](_0x2bc5d6);
try{
for(;
_0x4390c8<_0x352e65;
_0x4390c8++)_0x3f1ee4=this[_0x4390c8]||{

},0x1===_0x3f1ee4['nodeType']&&(_0x40de46['cleanData'](_0x2e7607(_0x3f1ee4,!0x1)),_0x3f1ee4['innerHTML']=_0x2bc5d6);
_0x3f1ee4=0x0;

}catch(_0x91dfc8){

}
}_0x3f1ee4&&this['empty']()['append'](_0x2bc5d6);

},null,_0x35533f,arguments['length']);

},'replaceWith':function(){
var _0x2c79c0=[];
return _0x26daf(this,arguments,function(_0x5e0ef1){
var _0x45bff9=this['parentNode'];
0x0>_0x40de46['inArray'](this,_0x2c79c0)&&(_0x40de46['cleanData'](_0x2e7607(this)),_0x45bff9&&_0x45bff9['replaceChild'](_0x5e0ef1,this));

},_0x2c79c0);

}
}),_0x40de46['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x2ef58c,_0x43cbd2){
_0x40de46['fn'][_0x2ef58c]=function(_0x537ff4){
for(var _0x4ca707=[],_0x2adadd=_0x40de46(_0x537ff4),_0xe3909b=_0x2adadd['length']-0x1,_0x5d9274=0x0;
_0x5d9274<=_0xe3909b;
_0x5d9274++)_0x537ff4=_0x5d9274===_0xe3909b?this:this['clone'](!0x0),_0x40de46(_0x2adadd[_0x5d9274])[_0x43cbd2](_0x537ff4),_0x326f58['apply'](_0x4ca707,_0x537ff4['get']());
return this['pushStack'](_0x4ca707);

};

});
var _0xb46055=/^margin/,_0x5f42c1=RegExp('^('+_0x419b30+')(?!px)[a-z%]+$','i'),_0x11d18b=function(_0x297cfe){
var _0x44e036=_0x297cfe['ownerDocument']['defaultView'];
return _0x44e036&&_0x44e036['opener']||(_0x44e036=_0x39ae7b),_0x44e036['getComputedStyle'](_0x297cfe);

},_0x36043c=function(){
if(_0x9b5764){
_0x9b5764['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x9b5764['innerHTML']='',_0x5e808b['appendChild'](_0x1603a7);
var _0x2088ba=_0x39ae7b['getComputedStyle'](_0x9b5764);
_0x5adbd1='1%'!==_0x2088ba['top'],_0x443fb6='2px'===_0x2088ba['marginLeft'],_0x281755='4px'===_0x2088ba['width'],_0x9b5764['style']['marginRight']='50%',_0x14a7e8='4px'===_0x2088ba['marginRight'],_0x5e808b['removeChild'](_0x1603a7),_0x9b5764=null;

}
},_0x5adbd1,_0x281755,_0x14a7e8,_0x443fb6,_0x1603a7=_0x42041e['createElement']('div'),_0x9b5764=_0x42041e['createElement']('div');
_0x9b5764['style']&&(_0x9b5764['style']['backgroundClip']='content-box',_0x9b5764['cloneNode'](!0x0)['style']['backgroundClip']='',_0x56a584['clearCloneStyle']='content-box'===_0x9b5764['style']['backgroundClip'],_0x1603a7['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x1603a7['appendChild'](_0x9b5764),_0x40de46['extend'](_0x56a584,{
'pixelPosition':function(){
return _0x36043c(),_0x5adbd1;

},'boxSizingReliable':function(){
return _0x36043c(),_0x281755;

},'pixelMarginRight':function(){
return _0x36043c(),_0x14a7e8;

},'reliableMarginLeft':function(){
return _0x36043c(),_0x443fb6;

}
})),!0x0;
var _0x3c1436=/^(none|table(?!-c[ea]).+)/,_0x571d01=/^--/,_0x314781={
'position':'absolute','visibility':'hidden','display':'block'
},_0x4e192b={
'letterSpacing':'0','fontWeight':'400'
},_0x215216=['Webkit','Moz','ms'],_0x15be23=_0x42041e['createElement']('div')['style'];
_0x40de46['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x5b4e12,_0x49e0a3){
if(_0x49e0a3){
var _0x149baf=_0x6e7d84(_0x5b4e12,'opacity');
return''===_0x149baf?'1':_0x149baf;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x1089f2,_0x5c2d3c,_0x4c5713,_0x4f26e4){
if(_0x1089f2&&0x3!==_0x1089f2['nodeType']&&0x8!==_0x1089f2['nodeType']&&_0x1089f2['style']){
var _0x1f1684,_0x2c8c7a,_0xb50f76,_0x475666=_0x40de46['camelCase'](_0x5c2d3c),_0x11dd00=_0x571d01['test'](_0x5c2d3c),_0x10bcd0=_0x1089f2['style'];
return _0x11dd00||(_0x5c2d3c=_0x1967d0(_0x475666)),_0xb50f76=_0x40de46['cssHooks'][_0x5c2d3c]||_0x40de46['cssHooks'][_0x475666],void 0x0===_0x4c5713?_0xb50f76&&'get'in _0xb50f76&&void 0x0!==(_0x1f1684=_0xb50f76['get'](_0x1089f2,!0x1,_0x4f26e4))?_0x1f1684:_0x10bcd0[_0x5c2d3c]:(_0x2c8c7a=typeof _0x4c5713,'string'===_0x2c8c7a&&(_0x1f1684=_0x47a5cc['exec'](_0x4c5713))&&_0x1f1684[0x1]&&(_0x4c5713=_0x4ddf10(_0x1089f2,_0x5c2d3c,_0x1f1684),_0x2c8c7a='number'),null!=_0x4c5713&&_0x4c5713===_0x4c5713&&('number'===_0x2c8c7a&&(_0x4c5713+=_0x1f1684&&_0x1f1684[0x3]||(_0x40de46['cssNumber'][_0x475666]?'':'px')),_0x56a584['clearCloneStyle']||''!==_0x4c5713||0x0!==_0x5c2d3c['indexOf']('background')||(_0x10bcd0[_0x5c2d3c]='inherit'),_0xb50f76&&'set'in _0xb50f76&&void 0x0===(_0x4c5713=_0xb50f76['set'](_0x1089f2,_0x4c5713,_0x4f26e4))||(_0x11dd00?_0x10bcd0['setProperty'](_0x5c2d3c,_0x4c5713):_0x10bcd0[_0x5c2d3c]=_0x4c5713)),void 0x0);

}
},'css':function(_0x4fd160,_0x4617b,_0x1863d9,_0x537d4b){
var _0x5ac25a,_0x3feca2,_0x3bdfe1,_0x16c9f3=_0x40de46['camelCase'](_0x4617b);
return _0x571d01['test'](_0x4617b)||(_0x4617b=_0x1967d0(_0x16c9f3)),_0x3bdfe1=_0x40de46['cssHooks'][_0x4617b]||_0x40de46['cssHooks'][_0x16c9f3],_0x3bdfe1&&'get'in _0x3bdfe1&&(_0x5ac25a=_0x3bdfe1['get'](_0x4fd160,!0x0,_0x1863d9)),void 0x0===_0x5ac25a&&(_0x5ac25a=_0x6e7d84(_0x4fd160,_0x4617b,_0x537d4b)),'normal'===_0x5ac25a&&_0x4617b in _0x4e192b&&(_0x5ac25a=_0x4e192b[_0x4617b]),''===_0x1863d9||_0x1863d9?(_0x3feca2=parseFloat(_0x5ac25a),!0x0===_0x1863d9||isFinite(_0x3feca2)?_0x3feca2||0x0:_0x5ac25a):_0x5ac25a;

}
}),_0x40de46['each'](['height','width'],function(_0x2d1466,_0x3bd859){
_0x40de46['cssHooks'][_0x3bd859]={
'get':function(_0x24b864,_0x572514,_0x52fee2){
if(_0x572514)return!_0x3c1436['test'](_0x40de46['css'](_0x24b864,'display'))||_0x24b864['getClientRects']()['length']&&_0x24b864['getBoundingClientRect']()['width']?_0x76761(_0x24b864,_0x3bd859,_0x52fee2):_0x1d3b1e(_0x24b864,_0x314781,function(){
return _0x76761(_0x24b864,_0x3bd859,_0x52fee2);

});

},'set':function(_0x59ada5,_0x418400,_0x4066d7){
var _0x27865c,_0x55c1a6=_0x4066d7&&_0x11d18b(_0x59ada5);
return _0x4066d7=_0x4066d7&&_0x37ef58(_0x59ada5,_0x3bd859,_0x4066d7,'border-box'===_0x40de46['css'](_0x59ada5,'boxSizing',!0x1,_0x55c1a6),_0x55c1a6),(_0x4066d7&&(_0x27865c=_0x47a5cc['exec'](_0x418400))&&'px'!==(_0x27865c[0x3]||'px')&&(_0x59ada5['style'][_0x3bd859]=_0x418400,_0x418400=_0x40de46['css'](_0x59ada5,_0x3bd859)),_0x50b7ff(_0x59ada5,_0x418400,_0x4066d7));

}
};

}),_0x40de46['cssHooks']['marginLeft']=_0x415c38(_0x56a584['reliableMarginLeft'],function(_0x4b01af,_0x194308){
if(_0x194308)return(parseFloat(_0x6e7d84(_0x4b01af,'marginLeft'))||_0x4b01af['getBoundingClientRect']()['left']-_0x1d3b1e(_0x4b01af,{
'marginLeft':0x0
},function(){
return _0x4b01af['getBoundingClientRect']()['left'];

}))+'px';

}),_0x40de46['each']({
'margin':'','padding':'','border':'Width'
},function(_0x2d0ca4,_0x5c8aa4){
_0x40de46['cssHooks'][_0x2d0ca4+_0x5c8aa4]={
'expand':function(_0x43f27b){
var _0x5a69d1=0x0,_0x1109d2={

};
for(_0x43f27b='string'==typeof _0x43f27b?_0x43f27b['split']('\x20'):[_0x43f27b];
0x4>_0x5a69d1;
_0x5a69d1++)_0x1109d2[_0x2d0ca4+_0x2afe50[_0x5a69d1]+_0x5c8aa4]=_0x43f27b[_0x5a69d1]||_0x43f27b[_0x5a69d1-0x2]||_0x43f27b[0x0];
return _0x1109d2;

}
},_0xb46055['test'](_0x2d0ca4)||(_0x40de46['cssHooks'][_0x2d0ca4+_0x5c8aa4]['set']=_0x50b7ff);

}),_0x40de46['fn']['extend']({
'css':function(_0x50e2c2,_0x4e99d5){
return _0x282b4f(this,function(_0x38f7ea,_0x32d477,_0x1b87eb){
var _0x5b145c,_0x2b9a7d={

},_0x1f2d93=0x0;
if(Array['isArray'](_0x32d477)){
_0x1b87eb=_0x11d18b(_0x38f7ea);
for(_0x5b145c=_0x32d477['length'];
_0x1f2d93<_0x5b145c;
_0x1f2d93++)_0x2b9a7d[_0x32d477[_0x1f2d93]]=_0x40de46['css'](_0x38f7ea,_0x32d477[_0x1f2d93],!0x1,_0x1b87eb);
return _0x2b9a7d;

}return void 0x0!==_0x1b87eb?_0x40de46['style'](_0x38f7ea,_0x32d477,_0x1b87eb):_0x40de46['css'](_0x38f7ea,_0x32d477);

},_0x50e2c2,_0x4e99d5,0x1<arguments['length']);

}
}),_0x40de46['Tween']=_0x4eba12,_0x4eba12['prototype']={
'constructor':_0x4eba12,'init':function(_0x28cd4b,_0x1b254c,_0x54a588,_0x535f72,_0x45a4ec,_0x3063ab){
this['elem']=_0x28cd4b,this['prop']=_0x54a588,this['easing']=_0x45a4ec||_0x40de46['easing']['_default'],this['options']=_0x1b254c,this['start']=this['now']=this['cur'](),this['end']=_0x535f72,this['unit']=_0x3063ab||(_0x40de46['cssNumber'][_0x54a588]?'':'px');

},'cur':function(){
var _0x1bb240=_0x4eba12['propHooks'][this['prop']];
return _0x1bb240&&_0x1bb240['get']?_0x1bb240['get'](this):_0x4eba12['propHooks']['_default']['get'](this);

},'run':function(_0x4fff51){
var _0x1057f6,_0x364ed7=_0x4eba12['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x1057f6=_0x40de46['easing'][this['easing']](_0x4fff51,this['options']['duration']*_0x4fff51,0x0,0x1,this['options']['duration']):this['pos']=_0x1057f6=_0x4fff51,this['now']=(this['end']-this['start'])*_0x1057f6+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x364ed7&&_0x364ed7['set']?_0x364ed7['set'](this):_0x4eba12['propHooks']['_default']['set'](this),this;

}
},_0x4eba12['prototype']['init']['prototype']=_0x4eba12['prototype'],_0x4eba12['propHooks']={
'_default':{
'get':function(_0x4a959c){
var _0x85b586;
return 0x1!==_0x4a959c['elem']['nodeType']||null!=_0x4a959c['elem'][_0x4a959c['prop']]&&null==_0x4a959c['elem']['style'][_0x4a959c['prop']]?_0x4a959c['elem'][_0x4a959c['prop']]:(_0x85b586=_0x40de46['css'](_0x4a959c['elem'],_0x4a959c['prop'],''),_0x85b586&&'auto'!==_0x85b586?_0x85b586:0x0);

},'set':function(_0x517386){
_0x40de46['fx']['step'][_0x517386['prop']]?_0x40de46['fx']['step'][_0x517386['prop']](_0x517386):0x1!==_0x517386['elem']['nodeType']||null==_0x517386['elem']['style'][_0x40de46['cssProps'][_0x517386['prop']]]&&!_0x40de46['cssHooks'][_0x517386['prop']]?_0x517386['elem'][_0x517386['prop']]=_0x517386['now']:_0x40de46['style'](_0x517386['elem'],_0x517386['prop'],_0x517386['now']+_0x517386['unit']);

}
}
},_0x4eba12['propHooks']['scrollTop']=_0x4eba12['propHooks']['scrollLeft']={
'set':function(_0x47d05e){
_0x47d05e['elem']['nodeType']&&_0x47d05e['elem']['parentNode']&&(_0x47d05e['elem'][_0x47d05e['prop']]=_0x47d05e['now']);

}
},_0x40de46['easing']={
'linear':function(_0x37d2a6){
return _0x37d2a6;

},'swing':function(_0x5a08c9){
return 0.5-Math['cos'](_0x5a08c9*Math['PI'])/0x2;

},'_default':'swing'
},_0x40de46['fx']=_0x4eba12['prototype']['init'],_0x40de46['fx']['step']={

};
var _0x511d8c,_0x54842a,_0x1dea08=/^(?:toggle|show|hide)$/,_0x3a94e2=/queueHooks$/;
_0x40de46['Animation']=_0x40de46['extend'](_0x3d8ee4,{
'tweeners':{
'*':[function(_0x330241,_0x122c09){
var _0x422299=this['createTween'](_0x330241,_0x122c09);
return _0x4ddf10(_0x422299['elem'],_0x330241,_0x47a5cc['exec'](_0x122c09),_0x422299),_0x422299;

}]
},'tweener':function(_0x3ff7ef,_0xb3aa9){
_0x40de46['isFunction'](_0x3ff7ef)?(_0xb3aa9=_0x3ff7ef,_0x3ff7ef=['*']):_0x3ff7ef=_0x3ff7ef['match'](_0x508b3c);
for(var _0x250fd1,_0x3a6f1d=0x0,_0x3f68cd=_0x3ff7ef['length'];
_0x3a6f1d<_0x3f68cd;
_0x3a6f1d++)_0x250fd1=_0x3ff7ef[_0x3a6f1d],_0x3d8ee4['tweeners'][_0x250fd1]=_0x3d8ee4['tweeners'][_0x250fd1]||[],_0x3d8ee4['tweeners'][_0x250fd1]['unshift'](_0xb3aa9);

},'prefilters':[function(_0x452156,_0x10a2b1,_0x37cc30){
var _0x1628af,_0x1752ed,_0x3581c8,_0x1f9050,_0x57ba7d,_0x3ce427,_0x3d2ba4,_0x487f15,_0x351c94='width'in _0x10a2b1||'height'in _0x10a2b1,_0x2a9a21=this,_0x2a2f10={

},_0xba7011=_0x452156['style'],_0x4709ad=_0x452156['nodeType']&&_0x1b0c5d(_0x452156),_0x5a4a69=_0x3e8df3['get'](_0x452156,'fxshow');
_0x37cc30['queue']||(_0x1f9050=_0x40de46['_queueHooks'](_0x452156,'fx'),null==_0x1f9050['unqueued']&&(_0x1f9050['unqueued']=0x0,_0x57ba7d=_0x1f9050['empty']['fire'],_0x1f9050['empty']['fire']=function(){
_0x1f9050['unqueued']||_0x57ba7d();

}),_0x1f9050['unqueued']++,_0x2a9a21['always'](function(){
_0x2a9a21['always'](function(){
_0x1f9050['unqueued']--,_0x40de46['queue'](_0x452156,'fx')['length']||_0x1f9050['empty']['fire']();

});

}));
for(_0x1628af in _0x10a2b1)if(_0x1752ed=_0x10a2b1[_0x1628af],_0x1dea08['test'](_0x1752ed)){
if(delete _0x10a2b1[_0x1628af],_0x3581c8=_0x3581c8||'toggle'===_0x1752ed,_0x1752ed===(_0x4709ad?'hide':'show')){
if('show'!==_0x1752ed||!_0x5a4a69||void 0x0===_0x5a4a69[_0x1628af])continue;
_0x4709ad=!0x0;

}_0x2a2f10[_0x1628af]=_0x5a4a69&&_0x5a4a69[_0x1628af]||_0x40de46['style'](_0x452156,_0x1628af);

}if(_0x3ce427=!_0x40de46['isEmptyObject'](_0x10a2b1),_0x3ce427||!_0x40de46['isEmptyObject'](_0x2a2f10)){
for(_0x1628af in(_0x351c94&&0x1===_0x452156['nodeType']&&(_0x37cc30['overflow']=[_0xba7011['overflow'],_0xba7011['overflowX'],_0xba7011['overflowY']],_0x3d2ba4=_0x5a4a69&&_0x5a4a69['display'],null==_0x3d2ba4&&(_0x3d2ba4=_0x3e8df3['get'](_0x452156,'display')),_0x487f15=_0x40de46['css'](_0x452156,'display'),'none'===_0x487f15&&(_0x3d2ba4?_0x487f15=_0x3d2ba4:(_0x10a314([_0x452156],!0x0),_0x3d2ba4=_0x452156['style']['display']||_0x3d2ba4,_0x487f15=_0x40de46['css'](_0x452156,'display'),_0x10a314([_0x452156]))),('inline'===_0x487f15||'inline-block'===_0x487f15&&null!=_0x3d2ba4)&&'none'===_0x40de46['css'](_0x452156,'float')&&(_0x3ce427||(_0x2a9a21['done'](function(){
_0xba7011['display']=_0x3d2ba4;

}),null==_0x3d2ba4&&(_0x487f15=_0xba7011['display'],_0x3d2ba4='none'===_0x487f15?'':_0x487f15)),_0xba7011['display']='inline-block')),_0x37cc30['overflow']&&(_0xba7011['overflow']='hidden',_0x2a9a21['always'](function(){
_0xba7011['overflow']=_0x37cc30['overflow'][0x0],_0xba7011['overflowX']=_0x37cc30['overflow'][0x1],_0xba7011['overflowY']=_0x37cc30['overflow'][0x2];

})),_0x3ce427=!0x1,_0x2a2f10))_0x3ce427||(_0x5a4a69?'hidden'in _0x5a4a69&&(_0x4709ad=_0x5a4a69['hidden']):_0x5a4a69=_0x3e8df3['access'](_0x452156,'fxshow',{
'display':_0x3d2ba4
}),_0x3581c8&&(_0x5a4a69['hidden']=!_0x4709ad),_0x4709ad&&_0x10a314([_0x452156],!0x0),_0x2a9a21['done'](function(){
_0x4709ad||_0x10a314([_0x452156]),_0x3e8df3['remove'](_0x452156,'fxshow');
for(_0x1628af in _0x2a2f10)_0x40de46['style'](_0x452156,_0x1628af,_0x2a2f10[_0x1628af]);

})),_0x3ce427=_0x422d5b(_0x4709ad?_0x5a4a69[_0x1628af]:0x0,_0x1628af,_0x2a9a21),_0x1628af in _0x5a4a69||(_0x5a4a69[_0x1628af]=_0x3ce427['start'],_0x4709ad&&(_0x3ce427['end']=_0x3ce427['start'],_0x3ce427['start']=0x0));

}
}],'prefilter':function(_0x2fb97a,_0x73a2bc){
_0x73a2bc?_0x3d8ee4['prefilters']['unshift'](_0x2fb97a):_0x3d8ee4['prefilters']['push'](_0x2fb97a);

}
}),_0x40de46['speed']=function(_0x25d8d8,_0x1b90d7,_0x4b858a){
var _0x2cefa6=_0x25d8d8&&'object'==typeof _0x25d8d8?_0x40de46['extend']({

},_0x25d8d8):{
'complete':_0x4b858a||!_0x4b858a&&_0x1b90d7||_0x40de46['isFunction'](_0x25d8d8)&&_0x25d8d8,'duration':_0x25d8d8,'easing':_0x4b858a&&_0x1b90d7||_0x1b90d7&&!_0x40de46['isFunction'](_0x1b90d7)&&_0x1b90d7
};
return _0x40de46['fx']['off']?_0x2cefa6['duration']=0x0:'number'!=typeof _0x2cefa6['duration']&&(_0x2cefa6['duration']in _0x40de46['fx']['speeds']?_0x2cefa6['duration']=_0x40de46['fx']['speeds'][_0x2cefa6['duration']]:_0x2cefa6['duration']=_0x40de46['fx']['speeds']['_default']),null!=_0x2cefa6['queue']&&!0x0!==_0x2cefa6['queue']||(_0x2cefa6['queue']='fx'),_0x2cefa6['old']=_0x2cefa6['complete'],_0x2cefa6['complete']=function(){
_0x40de46['isFunction'](_0x2cefa6['old'])&&_0x2cefa6['old']['call'](this),_0x2cefa6['queue']&&_0x40de46['dequeue'](this,_0x2cefa6['queue']);

},_0x2cefa6;

},_0x40de46['fn']['extend']({
'fadeTo':function(_0x5bc0d6,_0x5c3352,_0xdc3e2d,_0x3eb26f){
return this['filter'](_0x1b0c5d)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x5c3352
},_0x5bc0d6,_0xdc3e2d,_0x3eb26f);

},'animate':function(_0x3fcfba,_0x233225,_0x256331,_0x2dd677){
var _0xf294a3=_0x40de46['isEmptyObject'](_0x3fcfba),_0x5f5ce6=_0x40de46['speed'](_0x233225,_0x256331,_0x2dd677);
return _0x233225=function(){
var _0x359108=_0x3d8ee4(this,_0x40de46['extend']({

},_0x3fcfba),_0x5f5ce6);
(_0xf294a3||_0x3e8df3['get'](this,'finish'))&&_0x359108['stop'](!0x0);

},(_0x233225['finish']=_0x233225,_0xf294a3||!0x1===_0x5f5ce6['queue']?this['each'](_0x233225):this['queue'](_0x5f5ce6['queue'],_0x233225));

},'stop':function(_0x59d5c5,_0x18f2c3,_0x10730f){
var _0x5e201e=function(_0x1bbb9b){
var _0x1386fe=_0x1bbb9b['stop'];
delete _0x1bbb9b['stop'],_0x1386fe(_0x10730f);

};
return'string'!=typeof _0x59d5c5&&(_0x10730f=_0x18f2c3,_0x18f2c3=_0x59d5c5,_0x59d5c5=void 0x0),_0x18f2c3&&!0x1!==_0x59d5c5&&this['queue'](_0x59d5c5||'fx',[]),this['each'](function(){
var _0x1474b0=!0x0,_0x41b3e4=null!=_0x59d5c5&&_0x59d5c5+'queueHooks',_0x720964=_0x40de46['timers'],_0x4299cb=_0x3e8df3['get'](this);
if(_0x41b3e4)_0x4299cb[_0x41b3e4]&&_0x4299cb[_0x41b3e4]['stop']&&_0x5e201e(_0x4299cb[_0x41b3e4]);
else{
for(_0x41b3e4 in _0x4299cb)_0x4299cb[_0x41b3e4]&&_0x4299cb[_0x41b3e4]['stop']&&_0x3a94e2['test'](_0x41b3e4)&&_0x5e201e(_0x4299cb[_0x41b3e4]);

}for(_0x41b3e4=_0x720964['length'];
_0x41b3e4--;
)_0x720964[_0x41b3e4]['elem']!==this||null!=_0x59d5c5&&_0x720964[_0x41b3e4]['queue']!==_0x59d5c5||(_0x720964[_0x41b3e4]['anim']['stop'](_0x10730f),_0x1474b0=!0x1,_0x720964['splice'](_0x41b3e4,0x1));
!_0x1474b0&&_0x10730f||_0x40de46['dequeue'](this,_0x59d5c5);

});

},'finish':function(_0x2a8a74){
return!0x1!==_0x2a8a74&&(_0x2a8a74=_0x2a8a74||'fx'),this['each'](function(){
var _0x235d2f,_0x3f7beb=_0x3e8df3['get'](this),_0x2475d5=_0x3f7beb[_0x2a8a74+'queue'];
_0x235d2f=_0x3f7beb[_0x2a8a74+'queueHooks'];
var _0x20c1bf=_0x40de46['timers'],_0x47d76c=_0x2475d5?_0x2475d5['length']:0x0;
_0x3f7beb['finish']=!0x0,_0x40de46['queue'](this,_0x2a8a74,[]),_0x235d2f&&_0x235d2f['stop']&&_0x235d2f['stop']['call'](this,!0x0);
for(_0x235d2f=_0x20c1bf['length'];
_0x235d2f--;
)_0x20c1bf[_0x235d2f]['elem']===this&&_0x20c1bf[_0x235d2f]['queue']===_0x2a8a74&&(_0x20c1bf[_0x235d2f]['anim']['stop'](!0x0),_0x20c1bf['splice'](_0x235d2f,0x1));
for(_0x235d2f=0x0;
_0x235d2f<_0x47d76c;
_0x235d2f++)_0x2475d5[_0x235d2f]&&_0x2475d5[_0x235d2f]['finish']&&_0x2475d5[_0x235d2f]['finish']['call'](this);
delete _0x3f7beb['finish'];

});

}
}),_0x40de46['each'](['toggle','show','hide'],function(_0xb59595,_0x4a2786){
var _0x3940b7=_0x40de46['fn'][_0x4a2786];
_0x40de46['fn'][_0x4a2786]=function(_0x20ac50,_0x3bfe15,_0x16f924){
return null==_0x20ac50||'boolean'==typeof _0x20ac50?_0x3940b7['apply'](this,arguments):this['animate'](_0x431f95(_0x4a2786,!0x0),_0x20ac50,_0x3bfe15,_0x16f924);

};

}),_0x40de46['each']({
'slideDown':_0x431f95('show'),'slideUp':_0x431f95('hide'),'slideToggle':_0x431f95('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x38f3ca,_0x390187){
_0x40de46['fn'][_0x38f3ca]=function(_0x4a947d,_0xcaca2c,_0x258775){
return this['animate'](_0x390187,_0x4a947d,_0xcaca2c,_0x258775);

};

}),_0x40de46['timers']=[],_0x40de46['fx']['tick']=function(){
var _0x2eb38e,_0x4191b8=0x0,_0x3ba57b=_0x40de46['timers'];
for(_0x511d8c=_0x40de46['now']();
_0x4191b8<_0x3ba57b['length'];
_0x4191b8++)_0x2eb38e=_0x3ba57b[_0x4191b8],_0x2eb38e()||_0x3ba57b[_0x4191b8]!==_0x2eb38e||_0x3ba57b['splice'](_0x4191b8--,0x1);
_0x3ba57b['length']||_0x40de46['fx']['stop'](),_0x511d8c=void 0x0;

},_0x40de46['fx']['timer']=function(_0x2ebe59){
_0x40de46['timers']['push'](_0x2ebe59),_0x40de46['fx']['start']();

},_0x40de46['fx']['interval']=0xd,_0x40de46['fx']['start']=function(){
_0x54842a||(_0x54842a=!0x0,_0x508de1());

},_0x40de46['fx']['stop']=function(){
_0x54842a=null;

},_0x40de46['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x40de46['fn']['delay']=function(_0x20f068,_0x355e7a){
return _0x20f068=_0x40de46['fx']?_0x40de46['fx']['speeds'][_0x20f068]||_0x20f068:_0x20f068,_0x355e7a=_0x355e7a||'fx',this['queue'](_0x355e7a,function(_0x2175d8,_0x557336){
var _0xd266d4=_0x39ae7b['setTimeout'](_0x2175d8,_0x20f068);
_0x557336['stop']=function(){
_0x39ae7b['clearTimeout'](_0xd266d4);

};

});

};
var _0xcd29cc=_0x42041e['createElement']('input'),_0x393f8c=_0x42041e['createElement']('select')['appendChild'](_0x42041e['createElement']('option'));
_0xcd29cc['type']='checkbox',_0x56a584['checkOn']=''!==_0xcd29cc['value'],_0x56a584['optSelected']=_0x393f8c['selected'],_0xcd29cc=_0x42041e['createElement']('input'),_0xcd29cc['value']='t',_0xcd29cc['type']='radio',_0x56a584['radioValue']='t'===_0xcd29cc['value'];
var _0x561761,_0x44bc14=_0x40de46['expr']['attrHandle'];
_0x40de46['fn']['extend']({
'attr':function(_0x540abd,_0x225317){
return _0x282b4f(this,_0x40de46['attr'],_0x540abd,_0x225317,0x1<arguments['length']);

},'removeAttr':function(_0x15e1a6){
return this['each'](function(){
_0x40de46['removeAttr'](this,_0x15e1a6);

});

}
}),_0x40de46['extend']({
'attr':function(_0x453e63,_0x578cb7,_0xe244db){
var _0x495ad8,_0x594d09,_0x30e359=_0x453e63['nodeType'];
if(0x3!==_0x30e359&&0x8!==_0x30e359&&0x2!==_0x30e359)return'undefined'==typeof _0x453e63['getAttribute']?_0x40de46['prop'](_0x453e63,_0x578cb7,_0xe244db):(0x1===_0x30e359&&_0x40de46['isXMLDoc'](_0x453e63)||(_0x594d09=_0x40de46['attrHooks'][_0x578cb7['toLowerCase']()]||(_0x40de46['expr']['match']['bool']['test'](_0x578cb7)?_0x561761:void 0x0)),void 0x0!==_0xe244db?null===_0xe244db?void _0x40de46['removeAttr'](_0x453e63,_0x578cb7):_0x594d09&&'set'in _0x594d09&&void 0x0!==(_0x495ad8=_0x594d09['set'](_0x453e63,_0xe244db,_0x578cb7))?_0x495ad8:(_0x453e63['setAttribute'](_0x578cb7,_0xe244db+''),_0xe244db):_0x594d09&&'get'in _0x594d09&&null!==(_0x495ad8=_0x594d09['get'](_0x453e63,_0x578cb7))?_0x495ad8:(_0x495ad8=_0x40de46['find']['attr'](_0x453e63,_0x578cb7),null==_0x495ad8?void 0x0:_0x495ad8));

},'attrHooks':{
'type':{
'set':function(_0x5abc51,_0x351c7a){
if(!_0x56a584['radioValue']&&'radio'===_0x351c7a&&_0x1aed65(_0x5abc51,'input')){
var _0x4a7694=_0x5abc51['value'];
return _0x5abc51['setAttribute']('type',_0x351c7a),_0x4a7694&&(_0x5abc51['value']=_0x4a7694),_0x351c7a;

}
}
}
},'removeAttr':function(_0x2cf149,_0xdd888c){
var _0xdbad94,_0x140812=0x0,_0x2ca0bc=_0xdd888c&&_0xdd888c['match'](_0x508b3c);
if(_0x2ca0bc&&0x1===_0x2cf149['nodeType']){
for(;
_0xdbad94=_0x2ca0bc[_0x140812++];
)_0x2cf149['removeAttribute'](_0xdbad94);

}
}
}),_0x561761={
'set':function(_0x1636bb,_0x5dd14d,_0x45050e){
return!0x1===_0x5dd14d?_0x40de46['removeAttr'](_0x1636bb,_0x45050e):_0x1636bb['setAttribute'](_0x45050e,_0x45050e),_0x45050e;

}
},_0x40de46['each'](_0x40de46['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x2b535b,_0x36126d){
var _0x469cac=_0x44bc14[_0x36126d]||_0x40de46['find']['attr'];
_0x44bc14[_0x36126d]=function(_0x499d22,_0x72f79c,_0x29822d){
var _0x483406,_0x571d10,_0x2cd074=_0x72f79c['toLowerCase']();
return _0x29822d||(_0x571d10=_0x44bc14[_0x2cd074],_0x44bc14[_0x2cd074]=_0x483406,_0x483406=null!=_0x469cac(_0x499d22,_0x72f79c,_0x29822d)?_0x2cd074:null,_0x44bc14[_0x2cd074]=_0x571d10),_0x483406;

};

});
var _0x24f609=/^(?:input|select|textarea|button)$/i,_0x537e6d=/^(?:a|area)$/i;
_0x40de46['fn']['extend']({
'prop':function(_0x41f9fb,_0x2a97e8){
return _0x282b4f(this,_0x40de46['prop'],_0x41f9fb,_0x2a97e8,0x1<arguments['length']);

},'removeProp':function(_0x2681d3){
return this['each'](function(){
delete this[_0x40de46['propFix'][_0x2681d3]||_0x2681d3];

});

}
}),_0x40de46['extend']({
'prop':function(_0x2109ae,_0x240aed,_0x11a047){
var _0x26089d,_0xe0e292,_0x52fae1=_0x2109ae['nodeType'];
if(0x3!==_0x52fae1&&0x8!==_0x52fae1&&0x2!==_0x52fae1)return 0x1===_0x52fae1&&_0x40de46['isXMLDoc'](_0x2109ae)||(_0x240aed=_0x40de46['propFix'][_0x240aed]||_0x240aed,_0xe0e292=_0x40de46['propHooks'][_0x240aed]),void 0x0!==_0x11a047?_0xe0e292&&'set'in _0xe0e292&&void 0x0!==(_0x26089d=_0xe0e292['set'](_0x2109ae,_0x11a047,_0x240aed))?_0x26089d:_0x2109ae[_0x240aed]=_0x11a047:_0xe0e292&&'get'in _0xe0e292&&null!==(_0x26089d=_0xe0e292['get'](_0x2109ae,_0x240aed))?_0x26089d:_0x2109ae[_0x240aed];

},'propHooks':{
'tabIndex':{
'get':function(_0x22b2d4){
var _0x274d16=_0x40de46['find']['attr'](_0x22b2d4,'tabindex');
return _0x274d16?parseInt(_0x274d16,0xa):_0x24f609['test'](_0x22b2d4['nodeName'])||_0x537e6d['test'](_0x22b2d4['nodeName'])&&_0x22b2d4['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x56a584['optSelected']||(_0x40de46['propHooks']['selected']={
'get':function(_0x248776){
return _0x248776=_0x248776['parentNode'],(_0x248776&&_0x248776['parentNode']&&_0x248776['parentNode']['selectedIndex'],null);

},'set':function(_0x4b22f4){
_0x4b22f4=_0x4b22f4['parentNode'],_0x4b22f4&&(_0x4b22f4['selectedIndex'],_0x4b22f4['parentNode']&&_0x4b22f4['parentNode']['selectedIndex']);

}
}),_0x40de46['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x40de46['propFix'][this['toLowerCase']()]=this;

}),_0x40de46['fn']['extend']({
'addClass':function(_0x21fa89){
var _0x54c837,_0x473e6d,_0x5a2105,_0x41aa08,_0x171f11,_0x42c076,_0x48a819=0x0;
if(_0x40de46['isFunction'](_0x21fa89))return this['each'](function(_0x3cb33c){
_0x40de46(this)['addClass'](_0x21fa89['call'](this,_0x3cb33c,_0x21908a(this)));

});
if('string'==typeof _0x21fa89&&_0x21fa89){
for(_0x54c837=_0x21fa89['match'](_0x508b3c)||[];
_0x473e6d=this[_0x48a819++];
)if(_0x41aa08=_0x21908a(_0x473e6d),_0x5a2105=0x1===_0x473e6d['nodeType']&&'\x20'+_0x51c940(_0x41aa08)+'\x20'){
for(_0x42c076=0x0;
_0x171f11=_0x54c837[_0x42c076++];
)0x0>_0x5a2105['indexOf']('\x20'+_0x171f11+'\x20')&&(_0x5a2105+=_0x171f11+'\x20');
_0x5a2105=_0x51c940(_0x5a2105),_0x41aa08!==_0x5a2105&&_0x473e6d['setAttribute']('class',_0x5a2105);

}
}return this;

},'removeClass':function(_0x54aff6){
var _0x1b6143,_0x2727b9,_0x1372ca,_0x484dbd,_0x1f51e1,_0x580fbe,_0x4dcc77=0x0;
if(_0x40de46['isFunction'](_0x54aff6))return this['each'](function(_0x1b9ed2){
_0x40de46(this)['removeClass'](_0x54aff6['call'](this,_0x1b9ed2,_0x21908a(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x54aff6&&_0x54aff6){
for(_0x1b6143=_0x54aff6['match'](_0x508b3c)||[];
_0x2727b9=this[_0x4dcc77++];
)if(_0x484dbd=_0x21908a(_0x2727b9),_0x1372ca=0x1===_0x2727b9['nodeType']&&'\x20'+_0x51c940(_0x484dbd)+'\x20'){
for(_0x580fbe=0x0;
_0x1f51e1=_0x1b6143[_0x580fbe++];
)for(;
-0x1<_0x1372ca['indexOf']('\x20'+_0x1f51e1+'\x20');
)_0x1372ca=_0x1372ca['replace']('\x20'+_0x1f51e1+'\x20','\x20');
_0x1372ca=_0x51c940(_0x1372ca),_0x484dbd!==_0x1372ca&&_0x2727b9['setAttribute']('class',_0x1372ca);

}
}return this;

},'toggleClass':function(_0x54ab07,_0x1e7de6){
var _0x208eb9=typeof _0x54ab07;
return'boolean'==typeof _0x1e7de6&&'string'===_0x208eb9?_0x1e7de6?this['addClass'](_0x54ab07):this['removeClass'](_0x54ab07):_0x40de46['isFunction'](_0x54ab07)?this['each'](function(_0x3f0345){
_0x40de46(this)['toggleClass'](_0x54ab07['call'](this,_0x3f0345,_0x21908a(this),_0x1e7de6),_0x1e7de6);

}):this['each'](function(){
var _0x14e238,_0x5472f8,_0x395446,_0x38c974;
if('string'===_0x208eb9){
_0x5472f8=0x0,_0x395446=_0x40de46(this);
for(_0x38c974=_0x54ab07['match'](_0x508b3c)||[];
_0x14e238=_0x38c974[_0x5472f8++];
)_0x395446['hasClass'](_0x14e238)?_0x395446['removeClass'](_0x14e238):_0x395446['addClass'](_0x14e238);

}else void 0x0!==_0x54ab07&&'boolean'!==_0x208eb9||(_0x14e238=_0x21908a(this),_0x14e238&&_0x3e8df3['set'](this,'__className__',_0x14e238),this['setAttribute']&&this['setAttribute']('class',_0x14e238||!0x1===_0x54ab07?'':_0x3e8df3['get'](this,'__className__')||''));

});

},'hasClass':function(_0x20a687){
var _0x381419,_0x5aed07=0x0;
for(_0x20a687='\x20'+_0x20a687+'\x20';
_0x381419=this[_0x5aed07++];
)if(0x1===_0x381419['nodeType']&&-0x1<('\x20'+_0x51c940(_0x21908a(_0x381419))+'\x20')['indexOf'](_0x20a687))return!0x0;
return!0x1;

}
});
var _0xe1c8e9=/\r/g;
_0x40de46['fn']['extend']({
'val':function(_0x508d48){
var _0x165fb2,_0x292a7d,_0x255342,_0x572281=this[0x0];
if(arguments['length'])return _0x255342=_0x40de46['isFunction'](_0x508d48),this['each'](function(_0xe957f6){
var _0x53be01;
0x1===this['nodeType']&&(_0x53be01=_0x255342?_0x508d48['call'](this,_0xe957f6,_0x40de46(this)['val']()):_0x508d48,null==_0x53be01?_0x53be01='':'number'==typeof _0x53be01?_0x53be01+='':Array['isArray'](_0x53be01)&&(_0x53be01=_0x40de46['map'](_0x53be01,function(_0xa2093b){
return null==_0xa2093b?'':_0xa2093b+'';

})),_0x165fb2=_0x40de46['valHooks'][this['type']]||_0x40de46['valHooks'][this['nodeName']['toLowerCase']()],_0x165fb2&&'set'in _0x165fb2&&void 0x0!==_0x165fb2['set'](this,_0x53be01,'value')||(this['value']=_0x53be01));

});
if(_0x572281)return _0x165fb2=_0x40de46['valHooks'][_0x572281['type']]||_0x40de46['valHooks'][_0x572281['nodeName']['toLowerCase']()],_0x165fb2&&'get'in _0x165fb2&&void 0x0!==(_0x292a7d=_0x165fb2['get'](_0x572281,'value'))?_0x292a7d:(_0x292a7d=_0x572281['value'],'string'==typeof _0x292a7d?_0x292a7d['replace'](_0xe1c8e9,''):null==_0x292a7d?'':_0x292a7d);

}
}),_0x40de46['extend']({
'valHooks':{
'option':{
'get':function(_0x363934){
var _0x2442e6=_0x40de46['find']['attr'](_0x363934,'value');
return null!=_0x2442e6?_0x2442e6:_0x51c940(_0x40de46['text'](_0x363934));

}
},'select':{
'get':function(_0x11a044){
var _0x46c0d4,_0x328345,_0x2480a4=_0x11a044['options'],_0xe23e1=_0x11a044['selectedIndex'],_0x1d0a8a='select-one'===_0x11a044['type'],_0x58821c=_0x1d0a8a?null:[],_0x1ebbeb=_0x1d0a8a?_0xe23e1+0x1:_0x2480a4['length'];
for(_0x328345=0x0>_0xe23e1?_0x1ebbeb:_0x1d0a8a?_0xe23e1:0x0;
_0x328345<_0x1ebbeb;
_0x328345++)if(_0x46c0d4=_0x2480a4[_0x328345],(_0x46c0d4['selected']||_0x328345===_0xe23e1)&&!_0x46c0d4['disabled']&&(!_0x46c0d4['parentNode']['disabled']||!_0x1aed65(_0x46c0d4['parentNode'],'optgroup'))){
if(_0x11a044=_0x40de46(_0x46c0d4)['val'](),_0x1d0a8a)return _0x11a044;
_0x58821c['push'](_0x11a044);

}return _0x58821c;

},'set':function(_0xcd2c41,_0x4fd07a){
for(var _0x3ccc50,_0x3e7078,_0x46df7a=_0xcd2c41['options'],_0x357148=_0x40de46['makeArray'](_0x4fd07a),_0x5d7399=_0x46df7a['length'];
_0x5d7399--;
)_0x3e7078=_0x46df7a[_0x5d7399],(_0x3e7078['selected']=-0x1<_0x40de46['inArray'](_0x40de46['valHooks']['option']['get'](_0x3e7078),_0x357148))&&(_0x3ccc50=!0x0);
return _0x3ccc50||(_0xcd2c41['selectedIndex']=-0x1),_0x357148;

}
}
}
}),_0x40de46['each'](['radio','checkbox'],function(){
_0x40de46['valHooks'][this]={
'set':function(_0x5db9d4,_0x58dfd8){
if(Array['isArray'](_0x58dfd8))return _0x5db9d4['checked']=-0x1<_0x40de46['inArray'](_0x40de46(_0x5db9d4)['val'](),_0x58dfd8);

}
},_0x56a584['checkOn']||(_0x40de46['valHooks'][this]['get']=function(_0xcda15b){
return null===_0xcda15b['getAttribute']('value')?'on':_0xcda15b['value'];

});

});
var _0x123d38=/^(?:focusinfocus|focusoutblur)$/;
_0x40de46['extend'](_0x40de46['event'],{
'trigger':function(_0x3e5e9f,_0x114ff9,_0x100edc,_0x5315bc){
var _0x3b2937,_0x1fd8de,_0xf9b6d6,_0x2cb905,_0x49a8bd,_0x209bb7,_0x2aa73b,_0x5ef6ff=[_0x100edc||_0x42041e],_0x215122=_0x13149f['call'](_0x3e5e9f,'type')?_0x3e5e9f['type']:_0x3e5e9f;
_0x3b2937=_0x13149f['call'](_0x3e5e9f,'namespace')?_0x3e5e9f['namespace']['split']('.'):[];
if(_0x1fd8de=_0xf9b6d6=_0x100edc=_0x100edc||_0x42041e,0x3!==_0x100edc['nodeType']&&0x8!==_0x100edc['nodeType']&&!_0x123d38['test'](_0x215122+_0x40de46['event']['triggered'])&&(-0x1<_0x215122['indexOf']('.')&&(_0x3b2937=_0x215122['split']('.'),_0x215122=_0x3b2937['shift'](),_0x3b2937['sort']()),_0x49a8bd=0x0>_0x215122['indexOf'](':')&&'on'+_0x215122,_0x3e5e9f=_0x3e5e9f[_0x40de46['expando']]?_0x3e5e9f:new _0x40de46['Event'](_0x215122,'object'==typeof _0x3e5e9f&&_0x3e5e9f),_0x3e5e9f['isTrigger']=_0x5315bc?0x2:0x3,_0x3e5e9f['namespace']=_0x3b2937['join']('.'),_0x3e5e9f['rnamespace']=_0x3e5e9f['namespace']?RegExp('(^|\x5c.)'+_0x3b2937['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x3e5e9f['result']=void 0x0,_0x3e5e9f['target']||(_0x3e5e9f['target']=_0x100edc),_0x114ff9=null==_0x114ff9?[_0x3e5e9f]:_0x40de46['makeArray'](_0x114ff9,[_0x3e5e9f]),_0x2aa73b=_0x40de46['event']['special'][_0x215122]||{

},_0x5315bc||!_0x2aa73b['trigger']||!0x1!==_0x2aa73b['trigger']['apply'](_0x100edc,_0x114ff9))){
if(!_0x5315bc&&!_0x2aa73b['noBubble']&&!_0x40de46['isWindow'](_0x100edc)){
_0x2cb905=_0x2aa73b['delegateType']||_0x215122;
for(_0x123d38['test'](_0x2cb905+_0x215122)||(_0x1fd8de=_0x1fd8de['parentNode']);
_0x1fd8de;
_0x1fd8de=_0x1fd8de['parentNode'])_0x5ef6ff['push'](_0x1fd8de),_0xf9b6d6=_0x1fd8de;
_0xf9b6d6===(_0x100edc['ownerDocument']||_0x42041e)&&_0x5ef6ff['push'](_0xf9b6d6['defaultView']||_0xf9b6d6['parentWindow']||_0x39ae7b);

}for(_0x3b2937=0x0;
(_0x1fd8de=_0x5ef6ff[_0x3b2937++])&&!_0x3e5e9f['isPropagationStopped']();
)_0x3e5e9f['type']=0x1<_0x3b2937?_0x2cb905:_0x2aa73b['bindType']||_0x215122,(_0x209bb7=(_0x3e8df3['get'](_0x1fd8de,'events')||{

})[_0x3e5e9f['type']]&&_0x3e8df3['get'](_0x1fd8de,'handle'))&&_0x209bb7['apply'](_0x1fd8de,_0x114ff9),(_0x209bb7=_0x49a8bd&&_0x1fd8de[_0x49a8bd])&&_0x209bb7['apply']&&_0x51f968(_0x1fd8de)&&(_0x3e5e9f['result']=_0x209bb7['apply'](_0x1fd8de,_0x114ff9),!0x1===_0x3e5e9f['result']&&_0x3e5e9f['preventDefault']());
return _0x3e5e9f['type']=_0x215122,_0x5315bc||_0x3e5e9f['isDefaultPrevented']()||_0x2aa73b['_default']&&!0x1!==_0x2aa73b['_default']['apply'](_0x5ef6ff['pop'](),_0x114ff9)||!_0x51f968(_0x100edc)||_0x49a8bd&&_0x40de46['isFunction'](_0x100edc[_0x215122])&&!_0x40de46['isWindow'](_0x100edc)&&(_0xf9b6d6=_0x100edc[_0x49a8bd],_0xf9b6d6&&(_0x100edc[_0x49a8bd]=null),_0x40de46['event']['triggered']=_0x215122,_0x100edc[_0x215122](),_0x40de46['event']['triggered']=void 0x0,_0xf9b6d6&&(_0x100edc[_0x49a8bd]=_0xf9b6d6)),_0x3e5e9f['result'];

}
},'simulate':function(_0x2019e4,_0x5932f3,_0x20cee1){
_0x2019e4=_0x40de46['extend'](new _0x40de46['Event'](),_0x20cee1,{
'type':_0x2019e4,'isSimulated':!0x0
}),_0x40de46['event']['trigger'](_0x2019e4,null,_0x5932f3);

}
}),_0x40de46['fn']['extend']({
'trigger':function(_0x464c8d,_0x107707){
return this['each'](function(){
_0x40de46['event']['trigger'](_0x464c8d,_0x107707,this);

});

},'triggerHandler':function(_0x4ae039,_0x23bd1e){
var _0x55197a=this[0x0];
if(_0x55197a)return _0x40de46['event']['trigger'](_0x4ae039,_0x23bd1e,_0x55197a,!0x0);

}
}),_0x40de46['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x5ab2a1,_0x5e0d78){
_0x40de46['fn'][_0x5e0d78]=function(_0x1649ed,_0x4261f9){
return 0x0<arguments['length']?this['on'](_0x5e0d78,null,_0x1649ed,_0x4261f9):this['trigger'](_0x5e0d78);

};

}),_0x40de46['fn']['extend']({
'hover':function(_0x2c8811,_0x462c0c){
return this['mouseenter'](_0x2c8811)['mouseleave'](_0x462c0c||_0x2c8811);

}
}),_0x56a584['focusin']='onfocusin'in _0x39ae7b,_0x56a584['focusin']||_0x40de46['each']({
'focus':'focusin','blur':'focusout'
},function(_0x574fa3,_0x4abe04){
var _0x278bd=function(_0x1b2007){
_0x40de46['event']['simulate'](_0x4abe04,_0x1b2007['target'],_0x40de46['event']['fix'](_0x1b2007));

};
_0x40de46['event']['special'][_0x4abe04]={
'setup':function(){
var _0x277fc0=this['ownerDocument']||this,_0x12557c=_0x3e8df3['access'](_0x277fc0,_0x4abe04);
_0x12557c||_0x277fc0['addEventListener'](_0x574fa3,_0x278bd,!0x0),_0x3e8df3['access'](_0x277fc0,_0x4abe04,(_0x12557c||0x0)+0x1);

},'teardown':function(){
var _0x270ecb=this['ownerDocument']||this,_0x1002db=_0x3e8df3['access'](_0x270ecb,_0x4abe04)-0x1;
_0x1002db?_0x3e8df3['access'](_0x270ecb,_0x4abe04,_0x1002db):(_0x270ecb['removeEventListener'](_0x574fa3,_0x278bd,!0x0),_0x3e8df3['remove'](_0x270ecb,_0x4abe04));

}
};

});
var _0x5f29e5=_0x39ae7b['location'],_0x59c1f2=_0x40de46['now'](),_0x30d4bd=/\?/;
_0x40de46['parseXML']=function(_0x5772c0){
var _0x4cc8b2;
if(!_0x5772c0||'string'!=typeof _0x5772c0)return null;
try{
_0x4cc8b2=new _0x39ae7b['DOMParser']()['parseFromString'](_0x5772c0,'text/xml');

}catch(_0x8b0395){
_0x4cc8b2=void 0x0;

}return _0x4cc8b2&&!_0x4cc8b2['getElementsByTagName']('parsererror')['length']||_0x40de46['error']('Invalid\x20XML:\x20'+_0x5772c0),_0x4cc8b2;

};
var _0x3fd4c9=/\[\]$/,_0x59a24b=/\r?\n/g,_0x10a3a6=/^(?:submit|button|image|reset|file)$/i,_0x5bb924=/^(?:input|select|textarea|keygen)/i;
_0x40de46['param']=function(_0xe4fb0f,_0x657ad4){
var _0x248025,_0x2d0bcf=[],_0x15ebc6=function(_0xb0a683,_0x40d82b){
var _0x3957d6=_0x40de46['isFunction'](_0x40d82b)?_0x40d82b():_0x40d82b;
_0x2d0bcf[_0x2d0bcf['length']]=encodeURIComponent(_0xb0a683)+'='+encodeURIComponent(null==_0x3957d6?'':_0x3957d6);

};
if(Array['isArray'](_0xe4fb0f)||_0xe4fb0f['jquery']&&!_0x40de46['isPlainObject'](_0xe4fb0f))_0x40de46['each'](_0xe4fb0f,function(){
_0x15ebc6(this['name'],this['value']);

});
else{
for(_0x248025 in _0xe4fb0f)_0x3c86a6(_0x248025,_0xe4fb0f[_0x248025],_0x657ad4,_0x15ebc6);

}return _0x2d0bcf['join']('&');

},_0x40de46['fn']['extend']({
'serialize':function(){
return _0x40de46['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x445fe2=_0x40de46['prop'](this,'elements');
return _0x445fe2?_0x40de46['makeArray'](_0x445fe2):this;

})['filter'](function(){
var _0x448c61=this['type'];
return this['name']&&!_0x40de46(this)['is'](':disabled')&&_0x5bb924['test'](this['nodeName'])&&!_0x10a3a6['test'](_0x448c61)&&(this['checked']||!_0x443aa9['test'](_0x448c61));

})['map'](function(_0x2c467c,_0x40408d){
var _0xde11e0=_0x40de46(this)['val']();
return null==_0xde11e0?null:Array['isArray'](_0xde11e0)?_0x40de46['map'](_0xde11e0,function(_0x2e70b4){
return{
'name':_0x40408d['name'],'value':_0x2e70b4['replace'](_0x59a24b,'\x0d\x0a')
};

}):{
'name':_0x40408d['name'],'value':_0xde11e0['replace'](_0x59a24b,'\x0d\x0a')
};

})['get']();

}
});
var _0x59a12f=/%20/g,_0x9105a3=/#.*$/,_0x14e538=/([?&])_=[^&]*/,_0x23fb59=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x52c2b5=/^(?:GET|HEAD)$/,_0x6e628=/^\/\//,_0x154f94={

},_0x5be6ae={

},_0x5eb181='*/'['concat']('*'),_0x37a935=_0x42041e['createElement']('a');
_0x37a935['href']=_0x5f29e5['href'],_0x40de46['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x5f29e5['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x5f29e5['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x5eb181,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x40de46['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x3af862,_0x37d09b){
return _0x37d09b?_0x3b3de7(_0x3b3de7(_0x3af862,_0x40de46['ajaxSettings']),_0x37d09b):_0x3b3de7(_0x40de46['ajaxSettings'],_0x3af862);

},'ajaxPrefilter':_0x2263a9(_0x154f94),'ajaxTransport':_0x2263a9(_0x5be6ae),'ajax':function(_0x5cc89c,_0x440788){
function _0x2fb582(_0x588338,_0x3c5ca7,_0x3daa3e,_0x5cf0d0){
var _0x281f40,_0x39463c,_0x2189e3,_0x35ff6b,_0x272c3e=_0x3c5ca7;
if(!_0x4294a0){
_0x4294a0=!0x0,_0x1fc658&&_0x39ae7b['clearTimeout'](_0x1fc658),_0x31a3be=void 0x0,_0x442084=_0x5cf0d0||'',_0x238827['readyState']=0x0<_0x588338?0x4:0x0,_0x5cf0d0=0xc8<=_0x588338&&0x12c>_0x588338||0x130===_0x588338;
if(_0x3daa3e){
_0x2189e3=_0x48d63b;
for(var _0x34ce59=_0x238827,_0x52031e,_0x41edec,_0x59bc20,_0x830fd9,_0x31153f=_0x2189e3['contents'],_0x3aa3e2=_0x2189e3['dataTypes'];
'*'===_0x3aa3e2[0x0];
)_0x3aa3e2['shift'](),void 0x0===_0x52031e&&(_0x52031e=_0x2189e3['mimeType']||_0x34ce59['getResponseHeader']('Content-Type'));
if(_0x52031e){
for(_0x41edec in _0x31153f)if(_0x31153f[_0x41edec]&&_0x31153f[_0x41edec]['test'](_0x52031e)){
_0x3aa3e2['unshift'](_0x41edec);
break;

}
}if(_0x3aa3e2[0x0]in _0x3daa3e)_0x59bc20=_0x3aa3e2[0x0];
else{
for(_0x41edec in _0x3daa3e){
if(!_0x3aa3e2[0x0]||_0x2189e3['converters'][_0x41edec+'\x20'+_0x3aa3e2[0x0]]){
_0x59bc20=_0x41edec;
break;

}_0x830fd9||(_0x830fd9=_0x41edec);

}_0x59bc20=_0x59bc20||_0x830fd9;

}_0x2189e3=_0x3daa3e=_0x59bc20?(_0x59bc20!==_0x3aa3e2[0x0]&&_0x3aa3e2['unshift'](_0x59bc20),_0x3daa3e[_0x59bc20]):void 0x0;

}var _0x44cc33;
_0x249791:{
_0x3daa3e=_0x48d63b,_0x52031e=_0x2189e3,_0x41edec=_0x238827,_0x59bc20=_0x5cf0d0;
var _0x108b20,_0x4c10c3,_0x131c16;
_0x2189e3={

},_0x34ce59=_0x3daa3e['dataTypes']['slice']();
if(_0x34ce59[0x1]){
for(_0x108b20 in _0x3daa3e['converters'])_0x2189e3[_0x108b20['toLowerCase']()]=_0x3daa3e['converters'][_0x108b20];

}for(_0x830fd9=_0x34ce59['shift']();
_0x830fd9;
)if(_0x3daa3e['responseFields'][_0x830fd9]&&(_0x41edec[_0x3daa3e['responseFields'][_0x830fd9]]=_0x52031e),!_0x131c16&&_0x59bc20&&_0x3daa3e['dataFilter']&&(_0x52031e=_0x3daa3e['dataFilter'](_0x52031e,_0x3daa3e['dataType'])),_0x131c16=_0x830fd9,_0x830fd9=_0x34ce59['shift']()){
if('*'===_0x830fd9)_0x830fd9=_0x131c16;
else{
if('*'!==_0x131c16&&_0x131c16!==_0x830fd9){
if(_0x108b20=_0x2189e3[_0x131c16+'\x20'+_0x830fd9]||_0x2189e3['*\x20'+_0x830fd9],!_0x108b20){
for(_0x44cc33 in _0x2189e3)if(_0x4c10c3=_0x44cc33['split']('\x20'),_0x4c10c3[0x1]===_0x830fd9&&(_0x108b20=_0x2189e3[_0x131c16+'\x20'+_0x4c10c3[0x0]]||_0x2189e3['*\x20'+_0x4c10c3[0x0]])){
!0x0===_0x108b20?_0x108b20=_0x2189e3[_0x44cc33]:!0x0!==_0x2189e3[_0x44cc33]&&(_0x830fd9=_0x4c10c3[0x0],_0x34ce59['unshift'](_0x4c10c3[0x1]));
break;

}
}if(!0x0!==_0x108b20){
if(_0x108b20&&_0x3daa3e['throws'])_0x52031e=_0x108b20(_0x52031e);
else try{
_0x52031e=_0x108b20(_0x52031e);

}catch(_0x12714b){
_0x44cc33={
'state':'parsererror','error':_0x108b20?_0x12714b:'No\x20conversion\x20from\x20'+_0x131c16+'\x20to\x20'+_0x830fd9
};
break _0x249791;

}
}
}
}
}_0x44cc33={
'state':'success','data':_0x52031e
};

}_0x2189e3=_0x44cc33,_0x5cf0d0?(_0x48d63b['ifModified']&&(_0x35ff6b=_0x238827['getResponseHeader']('Last-Modified'),_0x35ff6b&&(_0x40de46['lastModified'][_0x8bf14e]=_0x35ff6b),_0x35ff6b=_0x238827['getResponseHeader']('etag'),_0x35ff6b&&(_0x40de46['etag'][_0x8bf14e]=_0x35ff6b)),0xcc===_0x588338||'HEAD'===_0x48d63b['type']?_0x272c3e='nocontent':0x130===_0x588338?_0x272c3e='notmodified':(_0x272c3e=_0x2189e3['state'],_0x281f40=_0x2189e3['data'],_0x39463c=_0x2189e3['error'],_0x5cf0d0=!_0x39463c)):(_0x39463c=_0x272c3e,!_0x588338&&_0x272c3e||(_0x272c3e='error',0x0>_0x588338&&(_0x588338=0x0))),_0x238827['status']=_0x588338,_0x238827['statusText']=(_0x3c5ca7||_0x272c3e)+'',_0x5cf0d0?_0x267dcb['resolveWith'](_0x1b1e16,[_0x281f40,_0x272c3e,_0x238827]):_0x267dcb['rejectWith'](_0x1b1e16,[_0x238827,_0x272c3e,_0x39463c]),_0x238827['statusCode'](_0x29b465),_0x29b465=void 0x0,_0x191225&&_0x20682a['trigger'](_0x5cf0d0?'ajaxSuccess':'ajaxError',[_0x238827,_0x48d63b,_0x5cf0d0?_0x281f40:_0x39463c]),_0x3da10b['fireWith'](_0x1b1e16,[_0x238827,_0x272c3e]),_0x191225&&(_0x20682a['trigger']('ajaxComplete',[_0x238827,_0x48d63b]),--_0x40de46['active']||_0x40de46['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x5cc89c&&(_0x440788=_0x5cc89c,_0x5cc89c=void 0x0),_0x440788=_0x440788||{

};
var _0x31a3be,_0x8bf14e,_0x442084,_0x4c075a,_0x1fc658,_0x24ed9f,_0x4294a0,_0x191225,_0x2f61a9,_0x38544a,_0x48d63b=_0x40de46['ajaxSetup']({

},_0x440788),_0x1b1e16=_0x48d63b['context']||_0x48d63b,_0x20682a=_0x48d63b['context']&&(_0x1b1e16['nodeType']||_0x1b1e16['jquery'])?_0x40de46(_0x1b1e16):_0x40de46['event'],_0x267dcb=_0x40de46['Deferred'](),_0x3da10b=_0x40de46['Callbacks']('once\x20memory'),_0x29b465=_0x48d63b['statusCode']||{

},_0x158e94={

},_0x5002aa={

},_0x36ceea='canceled',_0x238827={
'readyState':0x0,'getResponseHeader':function(_0x1f5330){
var _0x5da9e2;
if(_0x4294a0){
if(!_0x4c075a){
for(_0x4c075a={

};
_0x5da9e2=_0x23fb59['exec'](_0x442084);
)_0x4c075a[_0x5da9e2[0x1]['toLowerCase']()]=_0x5da9e2[0x2];

}_0x5da9e2=_0x4c075a[_0x1f5330['toLowerCase']()];

}return null==_0x5da9e2?null:_0x5da9e2;

},'getAllResponseHeaders':function(){
return _0x4294a0?_0x442084:null;

},'setRequestHeader':function(_0x31a8de,_0x19f965){
return null==_0x4294a0&&(_0x31a8de=_0x5002aa[_0x31a8de['toLowerCase']()]=_0x5002aa[_0x31a8de['toLowerCase']()]||_0x31a8de,_0x158e94[_0x31a8de]=_0x19f965),this;

},'overrideMimeType':function(_0x591155){
return null==_0x4294a0&&(_0x48d63b['mimeType']=_0x591155),this;

},'statusCode':function(_0x32e255){
var _0x392a8b;
if(_0x32e255){
if(_0x4294a0)_0x238827['always'](_0x32e255[_0x238827['status']]);
else{
for(_0x392a8b in _0x32e255)_0x29b465[_0x392a8b]=[_0x29b465[_0x392a8b],_0x32e255[_0x392a8b]];

}
}return this;

},'abort':function(_0x484ef9){
return _0x484ef9=_0x484ef9||_0x36ceea,(_0x31a3be&&_0x31a3be['abort'](_0x484ef9),_0x2fb582(0x0,_0x484ef9),this);

}
};
if(_0x267dcb['promise'](_0x238827),_0x48d63b['url']=((_0x5cc89c||_0x48d63b['url']||_0x5f29e5['href'])+'')['replace'](_0x6e628,_0x5f29e5['protocol']+'//'),_0x48d63b['type']=_0x440788['method']||_0x440788['type']||_0x48d63b['method']||_0x48d63b['type'],_0x48d63b['dataTypes']=(_0x48d63b['dataType']||'*')['toLowerCase']()['match'](_0x508b3c)||[''],null==_0x48d63b['crossDomain']){
_0x24ed9f=_0x42041e['createElement']('a');
try{
_0x24ed9f['href']=_0x48d63b['url'],_0x24ed9f['href']=_0x24ed9f['href'],_0x48d63b['crossDomain']=_0x37a935['protocol']+'//'+_0x37a935['host']!=_0x24ed9f['protocol']+'//'+_0x24ed9f['host'];

}catch(_0x25a555){
_0x48d63b['crossDomain']=!0x0;

}
}if(_0x48d63b['data']&&_0x48d63b['processData']&&'string'!=typeof _0x48d63b['data']&&(_0x48d63b['data']=_0x40de46['param'](_0x48d63b['data'],_0x48d63b['traditional'])),_0x13714c(_0x154f94,_0x48d63b,_0x440788,_0x238827),_0x4294a0)return _0x238827;
(_0x191225=_0x40de46['event']&&_0x48d63b['global'])&&0x0===_0x40de46['active']++&&_0x40de46['event']['trigger']('ajaxStart'),_0x48d63b['type']=_0x48d63b['type']['toUpperCase'](),_0x48d63b['hasContent']=!_0x52c2b5['test'](_0x48d63b['type']),_0x8bf14e=_0x48d63b['url']['replace'](_0x9105a3,''),_0x48d63b['hasContent']?_0x48d63b['data']&&_0x48d63b['processData']&&0x0===(_0x48d63b['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x48d63b['data']=_0x48d63b['data']['replace'](_0x59a12f,'+')):(_0x38544a=_0x48d63b['url']['slice'](_0x8bf14e['length']),_0x48d63b['data']&&(_0x8bf14e+=(_0x30d4bd['test'](_0x8bf14e)?'&':'?')+_0x48d63b['data'],delete _0x48d63b['data']),!0x1===_0x48d63b['cache']&&(_0x8bf14e=_0x8bf14e['replace'](_0x14e538,'$1'),_0x38544a=(_0x30d4bd['test'](_0x8bf14e)?'&':'?')+'_='+_0x59c1f2++ +_0x38544a),_0x48d63b['url']=_0x8bf14e+_0x38544a),_0x48d63b['ifModified']&&(_0x40de46['lastModified'][_0x8bf14e]&&_0x238827['setRequestHeader']('If-Modified-Since',_0x40de46['lastModified'][_0x8bf14e]),_0x40de46['etag'][_0x8bf14e]&&_0x238827['setRequestHeader']('If-None-Match',_0x40de46['etag'][_0x8bf14e])),(_0x48d63b['data']&&_0x48d63b['hasContent']&&!0x1!==_0x48d63b['contentType']||_0x440788['contentType'])&&_0x238827['setRequestHeader']('Content-Type',_0x48d63b['contentType']),_0x238827['setRequestHeader']('Accept',_0x48d63b['dataTypes'][0x0]&&_0x48d63b['accepts'][_0x48d63b['dataTypes'][0x0]]?_0x48d63b['accepts'][_0x48d63b['dataTypes'][0x0]]+('*'!==_0x48d63b['dataTypes'][0x0]?',\x20'+_0x5eb181+';
\x20q=0.01':''):_0x48d63b['accepts']['*']);
for(_0x2f61a9 in _0x48d63b['headers'])_0x238827['setRequestHeader'](_0x2f61a9,_0x48d63b['headers'][_0x2f61a9]);
if(_0x48d63b['beforeSend']&&(!0x1===_0x48d63b['beforeSend']['call'](_0x1b1e16,_0x238827,_0x48d63b)||_0x4294a0))return _0x238827['abort']();
if(_0x36ceea='abort',_0x3da10b['add'](_0x48d63b['complete']),_0x238827['done'](_0x48d63b['success']),_0x238827['fail'](_0x48d63b['error']),_0x31a3be=_0x13714c(_0x5be6ae,_0x48d63b,_0x440788,_0x238827)){
if(_0x238827['readyState']=0x1,_0x191225&&_0x20682a['trigger']('ajaxSend',[_0x238827,_0x48d63b]),_0x4294a0)return _0x238827;
_0x48d63b['async']&&0x0<_0x48d63b['timeout']&&(_0x1fc658=_0x39ae7b['setTimeout'](function(){
_0x238827['abort']('timeout');

},_0x48d63b['timeout']));
try{
_0x4294a0=!0x1,_0x31a3be['send'](_0x158e94,_0x2fb582);

}catch(_0x91fa24){
if(_0x4294a0)throw _0x91fa24;
_0x2fb582(-0x1,_0x91fa24);

}
}else _0x2fb582(-0x1,'No\x20Transport');
return _0x238827;

},'getJSON':function(_0x51b347,_0x5479c0,_0x49897b){
return _0x40de46['get'](_0x51b347,_0x5479c0,_0x49897b,'json');

},'getScript':function(_0x49af16,_0x36cba2){
return _0x40de46['get'](_0x49af16,void 0x0,_0x36cba2,'script');

}
}),_0x40de46['each'](['get','post'],function(_0x2a3c65,_0x7071c0){
_0x40de46[_0x7071c0]=function(_0x30f5c6,_0x36ba88,_0x27030a,_0x3c0a85){
return _0x40de46['isFunction'](_0x36ba88)&&(_0x3c0a85=_0x3c0a85||_0x27030a,_0x27030a=_0x36ba88,_0x36ba88=void 0x0),_0x40de46['ajax'](_0x40de46['extend']({
'url':_0x30f5c6,'type':_0x7071c0,'dataType':_0x3c0a85,'data':_0x36ba88,'success':_0x27030a
},_0x40de46['isPlainObject'](_0x30f5c6)&&_0x30f5c6));

};

}),_0x40de46['_evalUrl']=function(_0x3a1d09){
return _0x40de46['ajax']({
'url':_0x3a1d09,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x40de46['fn']['extend']({
'wrapAll':function(_0x12a3e9){
var _0x34578c;
return this[0x0]&&(_0x40de46['isFunction'](_0x12a3e9)&&(_0x12a3e9=_0x12a3e9['call'](this[0x0])),_0x34578c=_0x40de46(_0x12a3e9,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x34578c['insertBefore'](this[0x0]),_0x34578c['map'](function(){
for(var _0x3eb787=this;
_0x3eb787['firstElementChild'];
)_0x3eb787=_0x3eb787['firstElementChild'];
return _0x3eb787;

})['append'](this)),this;

},'wrapInner':function(_0x41e7a8){
return _0x40de46['isFunction'](_0x41e7a8)?this['each'](function(_0x5aaf80){
_0x40de46(this)['wrapInner'](_0x41e7a8['call'](this,_0x5aaf80));

}):this['each'](function(){
var _0x1e47ff=_0x40de46(this),_0xc371f6=_0x1e47ff['contents']();
_0xc371f6['length']?_0xc371f6['wrapAll'](_0x41e7a8):_0x1e47ff['append'](_0x41e7a8);

});

},'wrap':function(_0x542c7c){
var _0x419647=_0x40de46['isFunction'](_0x542c7c);
return this['each'](function(_0x5b8cd1){
_0x40de46(this)['wrapAll'](_0x419647?_0x542c7c['call'](this,_0x5b8cd1):_0x542c7c);

});

},'unwrap':function(_0x1d8540){
return this['parent'](_0x1d8540)['not']('body')['each'](function(){
_0x40de46(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x40de46['expr']['pseudos']['hidden']=function(_0x2b857b){
return!_0x40de46['expr']['pseudos']['visible'](_0x2b857b);

},_0x40de46['expr']['pseudos']['visible']=function(_0x5d10ca){
return!(!_0x5d10ca['offsetWidth']&&!_0x5d10ca['offsetHeight']&&!_0x5d10ca['getClientRects']()['length']);

},_0x40de46['ajaxSettings']['xhr']=function(){
try{
return new _0x39ae7b['XMLHttpRequest']();

}catch(_0xb2bad){

}
};
var _0x640277={
'0':0xc8,0x4c7:0xcc
},_0x2229f4=_0x40de46['ajaxSettings']['xhr']();
_0x56a584['cors']=!!_0x2229f4&&'withCredentials'in _0x2229f4,_0x56a584['ajax']=_0x2229f4=!!_0x2229f4,_0x40de46['ajaxTransport'](function(_0x438a8a){
var _0x1fc1f4,_0x183688;
if(_0x56a584['cors']||_0x2229f4&&!_0x438a8a['crossDomain'])return{
'send':function(_0x9f29ed,_0x20d6cd){
var _0x1f070f,_0x120129=_0x438a8a['xhr']();
if(_0x120129['open'](_0x438a8a['type'],_0x438a8a['url'],_0x438a8a['async'],_0x438a8a['username'],_0x438a8a['password']),_0x438a8a['xhrFields']){
for(_0x1f070f in _0x438a8a['xhrFields'])_0x120129[_0x1f070f]=_0x438a8a['xhrFields'][_0x1f070f];

}_0x438a8a['mimeType']&&_0x120129['overrideMimeType']&&_0x120129['overrideMimeType'](_0x438a8a['mimeType']),_0x438a8a['crossDomain']||_0x9f29ed['X-Requested-With']||(_0x9f29ed['X-Requested-With']='XMLHttpRequest');
for(_0x1f070f in _0x9f29ed)_0x120129['setRequestHeader'](_0x1f070f,_0x9f29ed[_0x1f070f]);
_0x1fc1f4=function(_0x5d9be9){
return function(){
_0x1fc1f4&&(_0x1fc1f4=_0x183688=_0x120129['onload']=_0x120129['onerror']=_0x120129['onabort']=_0x120129['onreadystatechange']=null,'abort'===_0x5d9be9?_0x120129['abort']():'error'===_0x5d9be9?'number'!=typeof _0x120129['status']?_0x20d6cd(0x0,'error'):_0x20d6cd(_0x120129['status'],_0x120129['statusText']):_0x20d6cd(_0x640277[_0x120129['status']]||_0x120129['status'],_0x120129['statusText'],'text'!==(_0x120129['responseType']||'text')||'string'!=typeof _0x120129['responseText']?{
'binary':_0x120129['response']
}:{
'text':_0x120129['responseText']
},_0x120129['getAllResponseHeaders']()));

};

},_0x120129['onload']=_0x1fc1f4(),_0x183688=_0x120129['onerror']=_0x1fc1f4('error'),void 0x0!==_0x120129['onabort']?_0x120129['onabort']=_0x183688:_0x120129['onreadystatechange']=function(){
0x4===_0x120129['readyState']&&_0x39ae7b['setTimeout'](function(){
_0x1fc1f4&&_0x183688();

});

},_0x1fc1f4=_0x1fc1f4('abort');
try{
_0x120129['send'](_0x438a8a['hasContent']&&_0x438a8a['data']||null);

}catch(_0x3a0184){
if(_0x1fc1f4)throw _0x3a0184;

}
},'abort':function(){
_0x1fc1f4&&_0x1fc1f4();

}
};

}),_0x40de46['ajaxPrefilter'](function(_0x5831fc){
_0x5831fc['crossDomain']&&(_0x5831fc['contents']['script']=!0x1);

}),_0x40de46['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x4878a2){
return _0x40de46['globalEval'](_0x4878a2),_0x4878a2;

}
}
}),_0x40de46['ajaxPrefilter']('script',function(_0x595556){
void 0x0===_0x595556['cache']&&(_0x595556['cache']=!0x1),_0x595556['crossDomain']&&(_0x595556['type']='GET');

}),_0x40de46['ajaxTransport']('script',function(_0x515d83){
if(_0x515d83['crossDomain']){
var _0x41e6c1,_0x1d1e29;
return{
'send':function(_0x519910,_0x5d0051){
_0x41e6c1=_0x40de46('<script>')['prop']({
'charset':_0x515d83['scriptCharset'],'src':_0x515d83['url']
})['on']('load\x20error',_0x1d1e29=function(_0x33f437){
_0x41e6c1['remove'](),_0x1d1e29=null,_0x33f437&&_0x5d0051('error'===_0x33f437['type']?0x194:0xc8,_0x33f437['type']);

}),_0x42041e['head']['appendChild'](_0x41e6c1[0x0]);

},'abort':function(){
_0x1d1e29&&_0x1d1e29();

}
};

}
});
var _0x5eb636=[],_0x574196=/(=)\?(?=&|$)|\?\?/;
_0x40de46['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x27e226=_0x5eb636['pop']()||_0x40de46['expando']+'_'+_0x59c1f2++;
return this[_0x27e226]=!0x0,_0x27e226;

}
}),_0x40de46['ajaxPrefilter']('json\x20jsonp',function(_0x7505f2,_0x485768,_0x278d71){
var _0x2b3529,_0xf54c9e,_0x43078b,_0x5ecdae=!0x1!==_0x7505f2['jsonp']&&(_0x574196['test'](_0x7505f2['url'])?'url':'string'==typeof _0x7505f2['data']&&0x0===(_0x7505f2['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x574196['test'](_0x7505f2['data'])&&'data');
if(_0x5ecdae||'jsonp'===_0x7505f2['dataTypes'][0x0])return _0x2b3529=_0x7505f2['jsonpCallback']=_0x40de46['isFunction'](_0x7505f2['jsonpCallback'])?_0x7505f2['jsonpCallback']():_0x7505f2['jsonpCallback'],_0x5ecdae?_0x7505f2[_0x5ecdae]=_0x7505f2[_0x5ecdae]['replace'](_0x574196,'$1'+_0x2b3529):!0x1!==_0x7505f2['jsonp']&&(_0x7505f2['url']+=(_0x30d4bd['test'](_0x7505f2['url'])?'&':'?')+_0x7505f2['jsonp']+'='+_0x2b3529),_0x7505f2['converters']['script\x20json']=function(){
return _0x43078b||_0x40de46['error'](_0x2b3529+'\x20was\x20not\x20called'),_0x43078b[0x0];

},_0x7505f2['dataTypes'][0x0]='json',_0xf54c9e=_0x39ae7b[_0x2b3529],_0x39ae7b[_0x2b3529]=function(){
_0x43078b=arguments;

},_0x278d71['always'](function(){
void 0x0===_0xf54c9e?_0x40de46(_0x39ae7b)['removeProp'](_0x2b3529):_0x39ae7b[_0x2b3529]=_0xf54c9e,_0x7505f2[_0x2b3529]&&(_0x7505f2['jsonpCallback']=_0x485768['jsonpCallback'],_0x5eb636['push'](_0x2b3529)),_0x43078b&&_0x40de46['isFunction'](_0xf54c9e)&&_0xf54c9e(_0x43078b[0x0]),_0x43078b=_0xf54c9e=void 0x0;

}),'script';

});
var _0x200c54=_0x56a584,_0x1d3a31,_0x54eb52=_0x42041e['implementation']['createHTMLDocument']('')['body'];
_0x1d3a31=(_0x54eb52['innerHTML']='<form></form><form></form>',0x2===_0x54eb52['childNodes']['length']),_0x200c54['createHTMLDocument']=_0x1d3a31,_0x40de46['parseHTML']=function(_0x2bd23c,_0x53bf1c,_0x4cb4ea){
if('string'!=typeof _0x2bd23c)return[];
'boolean'==typeof _0x53bf1c&&(_0x4cb4ea=_0x53bf1c,_0x53bf1c=!0x1);
var _0x4d0ae4,_0x57612c,_0x1e36b8;
return _0x53bf1c||(_0x56a584['createHTMLDocument']?(_0x53bf1c=_0x42041e['implementation']['createHTMLDocument'](''),_0x4d0ae4=_0x53bf1c['createElement']('base'),_0x4d0ae4['href']=_0x42041e['location']['href'],_0x53bf1c['head']['appendChild'](_0x4d0ae4)):_0x53bf1c=_0x42041e),_0x57612c=_0x356b49['exec'](_0x2bd23c),_0x1e36b8=!_0x4cb4ea&&[],_0x57612c?[_0x53bf1c['createElement'](_0x57612c[0x1])]:(_0x57612c=_0x5523f1([_0x2bd23c],_0x53bf1c,_0x1e36b8),_0x1e36b8&&_0x1e36b8['length']&&_0x40de46(_0x1e36b8)['remove'](),_0x40de46['merge']([],_0x57612c['childNodes']));

},_0x40de46['fn']['load']=function(_0x5a0c23,_0x448ef9,_0x1242ea){
var _0x1ff5d5,_0x56d0a9,_0x3f2a4f,_0x153cab=this,_0x3e4f03=_0x5a0c23['indexOf']('\x20');
return-0x1<_0x3e4f03&&(_0x1ff5d5=_0x51c940(_0x5a0c23['slice'](_0x3e4f03)),_0x5a0c23=_0x5a0c23['slice'](0x0,_0x3e4f03)),_0x40de46['isFunction'](_0x448ef9)?(_0x1242ea=_0x448ef9,_0x448ef9=void 0x0):_0x448ef9&&'object'==typeof _0x448ef9&&(_0x56d0a9='POST'),0x0<_0x153cab['length']&&_0x40de46['ajax']({
'url':_0x5a0c23,'type':_0x56d0a9||'GET','dataType':'html','data':_0x448ef9
})['done'](function(_0x12cadb){
_0x3f2a4f=arguments,_0x153cab['html'](_0x1ff5d5?_0x40de46('<div>')['append'](_0x40de46['parseHTML'](_0x12cadb))['find'](_0x1ff5d5):_0x12cadb);

})['always'](_0x1242ea&&function(_0x1a1ca2,_0x578844){
_0x153cab['each'](function(){
_0x1242ea['apply'](this,_0x3f2a4f||[_0x1a1ca2['responseText'],_0x578844,_0x1a1ca2]);

});

}),this;

},_0x40de46['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x34c028,_0x3ab6ed){
_0x40de46['fn'][_0x3ab6ed]=function(_0x2d567f){
return this['on'](_0x3ab6ed,_0x2d567f);

};

}),_0x40de46['expr']['pseudos']['animated']=function(_0x42661c){
return _0x40de46['grep'](_0x40de46['timers'],function(_0x4d7b1b){
return _0x42661c===_0x4d7b1b['elem'];

})['length'];

},_0x40de46['offset']={
'setOffset':function(_0xbc725e,_0x330eb6,_0x5aec71){
var _0x21f86f,_0x1266ce,_0x7a8893,_0x59cb02,_0x48bed6,_0x5b10a7,_0x2e180e=_0x40de46['css'](_0xbc725e,'position'),_0x1cdf45=_0x40de46(_0xbc725e),_0x152c18={

};
'static'===_0x2e180e&&(_0xbc725e['style']['position']='relative'),_0x48bed6=_0x1cdf45['offset'](),_0x7a8893=_0x40de46['css'](_0xbc725e,'top'),_0x5b10a7=_0x40de46['css'](_0xbc725e,'left'),('absolute'===_0x2e180e||'fixed'===_0x2e180e)&&-0x1<(_0x7a8893+_0x5b10a7)['indexOf']('auto')?(_0x21f86f=_0x1cdf45['position'](),_0x59cb02=_0x21f86f['top'],_0x1266ce=_0x21f86f['left']):(_0x59cb02=parseFloat(_0x7a8893)||0x0,_0x1266ce=parseFloat(_0x5b10a7)||0x0),_0x40de46['isFunction'](_0x330eb6)&&(_0x330eb6=_0x330eb6['call'](_0xbc725e,_0x5aec71,_0x40de46['extend']({

},_0x48bed6))),null!=_0x330eb6['top']&&(_0x152c18['top']=_0x330eb6['top']-_0x48bed6['top']+_0x59cb02),null!=_0x330eb6['left']&&(_0x152c18['left']=_0x330eb6['left']-_0x48bed6['left']+_0x1266ce),'using'in _0x330eb6?_0x330eb6['using']['call'](_0xbc725e,_0x152c18):_0x1cdf45['css'](_0x152c18);

}
},_0x40de46['fn']['extend']({
'offset':function(_0x3c65a9){
if(arguments['length'])return void 0x0===_0x3c65a9?this:this['each'](function(_0x8e3274){
_0x40de46['offset']['setOffset'](this,_0x3c65a9,_0x8e3274);

});
var _0x3e8783,_0x4724d2,_0xdfa0ca,_0x4d3ee5,_0x3d93d3=this[0x0];
if(_0x3d93d3)return _0x3d93d3['getClientRects']()['length']?(_0xdfa0ca=_0x3d93d3['getBoundingClientRect'](),_0x3e8783=_0x3d93d3['ownerDocument'],_0x4724d2=_0x3e8783['documentElement'],_0x4d3ee5=_0x3e8783['defaultView'],{
'top':_0xdfa0ca['top']+_0x4d3ee5['pageYOffset']-_0x4724d2['clientTop'],'left':_0xdfa0ca['left']+_0x4d3ee5['pageXOffset']-_0x4724d2['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x5c4a87,_0x5bac83,_0x5c412e=this[0x0],_0x3c1b91={
'top':0x0,'left':0x0
};
return'fixed'===_0x40de46['css'](_0x5c412e,'position')?_0x5bac83=_0x5c412e['getBoundingClientRect']():(_0x5c4a87=this['offsetParent'](),_0x5bac83=this['offset'](),_0x1aed65(_0x5c4a87[0x0],'html')||(_0x3c1b91=_0x5c4a87['offset']()),_0x3c1b91={
'top':_0x3c1b91['top']+_0x40de46['css'](_0x5c4a87[0x0],'borderTopWidth',!0x0),'left':_0x3c1b91['left']+_0x40de46['css'](_0x5c4a87[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x5bac83['top']-_0x3c1b91['top']-_0x40de46['css'](_0x5c412e,'marginTop',!0x0),'left':_0x5bac83['left']-_0x3c1b91['left']-_0x40de46['css'](_0x5c412e,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x42cc69=this['offsetParent'];
_0x42cc69&&'static'===_0x40de46['css'](_0x42cc69,'position');
)_0x42cc69=_0x42cc69['offsetParent'];
return _0x42cc69||_0x5e808b;

});

}
}),_0x40de46['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x31c8f0,_0xb01396){
var _0x5b41d5='pageYOffset'===_0xb01396;
_0x40de46['fn'][_0x31c8f0]=function(_0x209816){
return _0x282b4f(this,function(_0x94ff15,_0x504dd0,_0x7ce647){
var _0x29689f;
return _0x40de46['isWindow'](_0x94ff15)?_0x29689f=_0x94ff15:0x9===_0x94ff15['nodeType']&&(_0x29689f=_0x94ff15['defaultView']),void 0x0===_0x7ce647?_0x29689f?_0x29689f[_0xb01396]:_0x94ff15[_0x504dd0]:void(_0x29689f?_0x29689f['scrollTo'](_0x5b41d5?_0x29689f['pageXOffset']:_0x7ce647,_0x5b41d5?_0x7ce647:_0x29689f['pageYOffset']):_0x94ff15[_0x504dd0]=_0x7ce647);

},_0x31c8f0,_0x209816,arguments['length']);

};

}),_0x40de46['each'](['top','left'],function(_0x3d4de4,_0x26c892){
_0x40de46['cssHooks'][_0x26c892]=_0x415c38(_0x56a584['pixelPosition'],function(_0x5e6f00,_0x4fc54f){
if(_0x4fc54f)return _0x4fc54f=_0x6e7d84(_0x5e6f00,_0x26c892),_0x5f42c1['test'](_0x4fc54f)?_0x40de46(_0x5e6f00)['position']()[_0x26c892]+'px':_0x4fc54f;

});

}),_0x40de46['each']({
'Height':'height','Width':'width'
},function(_0x16187a,_0x582d1b){
_0x40de46['each']({
'padding':'inner'+_0x16187a,'content':_0x582d1b,'':'outer'+_0x16187a
},function(_0x4cf5bd,_0x5bcb77){
_0x40de46['fn'][_0x5bcb77]=function(_0x113a75,_0x4dcae3){
var _0x2f1b96=arguments['length']&&(_0x4cf5bd||'boolean'!=typeof _0x113a75),_0x181d7c=_0x4cf5bd||(!0x0===_0x113a75||!0x0===_0x4dcae3?'margin':'border');
return _0x282b4f(this,function(_0x5cc9c1,_0xac8617,_0x4b1a8d){
var _0x1aefb1;
return _0x40de46['isWindow'](_0x5cc9c1)?0x0===_0x5bcb77['indexOf']('outer')?_0x5cc9c1['inner'+_0x16187a]:_0x5cc9c1['document']['documentElement']['client'+_0x16187a]:0x9===_0x5cc9c1['nodeType']?(_0x1aefb1=_0x5cc9c1['documentElement'],Math['max'](_0x5cc9c1['body']['scroll'+_0x16187a],_0x1aefb1['scroll'+_0x16187a],_0x5cc9c1['body']['offset'+_0x16187a],_0x1aefb1['offset'+_0x16187a],_0x1aefb1['client'+_0x16187a])):void 0x0===_0x4b1a8d?_0x40de46['css'](_0x5cc9c1,_0xac8617,_0x181d7c):_0x40de46['style'](_0x5cc9c1,_0xac8617,_0x4b1a8d,_0x181d7c);

},_0x582d1b,_0x2f1b96?_0x113a75:void 0x0,_0x2f1b96);

};

});

}),_0x40de46['fn']['extend']({
'bind':function(_0x30ade4,_0x5c79c9,_0x14ce8d){
return this['on'](_0x30ade4,null,_0x5c79c9,_0x14ce8d);

},'unbind':function(_0x3c84f0,_0x353e5b){
return this['off'](_0x3c84f0,null,_0x353e5b);

},'delegate':function(_0x263759,_0x2a98f6,_0x75c42,_0x5ce4bb){
return this['on'](_0x2a98f6,_0x263759,_0x75c42,_0x5ce4bb);

},'undelegate':function(_0x38495d,_0x5977ef,_0x3043a4){
return 0x1===arguments['length']?this['off'](_0x38495d,'**'):this['off'](_0x5977ef,_0x38495d||'**',_0x3043a4);

}
}),_0x40de46['holdReady']=function(_0x36c5e4){
_0x36c5e4?_0x40de46['readyWait']++:_0x40de46['ready'](!0x0);

},_0x40de46['isArray']=Array['isArray'],_0x40de46['parseJSON']=JSON['parse'],_0x40de46['nodeName']=_0x1aed65,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x40de46;

});
var _0x35c3d6=_0x39ae7b['jQuery'],_0x5398de=_0x39ae7b['$'];
return _0x40de46['noConflict']=function(_0x5b0d59){
return _0x39ae7b['$']===_0x40de46&&(_0x39ae7b['$']=_0x5398de),_0x5b0d59&&_0x39ae7b['jQuery']===_0x40de46&&(_0x39ae7b['jQuery']=_0x35c3d6),_0x40de46;

},_0xbbd114||(_0x39ae7b['jQuery']=_0x39ae7b['$']=_0x40de46),_0x40de46;

});
function getInternetExplorerVersion(){
var _0x484f44=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x484f44=parseFloat(RegExp['$1'])),_0x484f44;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x191f78){
for(var _0x4f0d1d=window['location']['search']['substring'](0x1)['split']('&'),_0x15130e=0x0;
_0x15130e<_0x4f0d1d['length'];
_0x15130e++){
var _0x344224=_0x4f0d1d[_0x15130e]['split']('=');
if(decodeURIComponent(_0x344224[0x0])==_0x191f78)return decodeURIComponent(_0x344224[0x1]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x20bc0f,_0x36d40f){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x36d40f||null,this['settings']={

};
for(var _0x1ee4f5 in this['defaults'])this['settings'][_0x1ee4f5]=this['defaults'][_0x1ee4f5];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x20bc0f)){
for(var _0x5363fe in _0x20bc0f)this['settings'][_0x5363fe]=_0x20bc0f[_0x5363fe];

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
var _0x4f464e=this,_0x5d03d4=this['settings'],_0x24b577={

},_0x422823;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x24b577=jukebox['Manager']['features']);
if(!0x0===_0x24b577['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0xd86bf8=function(_0x2ec913){
_0x4f464e['__addToManager'](_0x2ec913);

};
this['context']['addEventListener']('canplaythrough',_0xd86bf8,!0x0),window['setTimeout'](function(){
_0x4f464e['context']['removeEventListener']('canplaythrough',_0xd86bf8,!0x0),_0xd86bf8('timeout');

},_0x5d03d4['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x422823 in this['HTML5API'])this[_0x422823]=this['HTML5API'][_0x422823];
0x1<_0x24b577['channels']?!0x0===_0x5d03d4['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x5d03d4['spritemap'][_0x5d03d4['autoplay']]&&this['play'](_0x5d03d4['autoplay']):0x1===_0x24b577['channels']&&void 0x0!==_0x5d03d4['spritemap'][_0x5d03d4['autoplay']]&&(this['backgroundMusic']=_0x5d03d4['spritemap'][_0x5d03d4['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x5d03d4['autoplay'])),0x1==_0x24b577['channels']&&!0x0!==_0x5d03d4['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x4f464e['isPlaying']&&(_0x4f464e['pause'](),_0x4f464e['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x4f464e['__wasAutoPaused']&&(_0x4f464e['resume'](),delete _0x4f464e['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x24b577['flashaudio']){
for(_0x422823 in this['FLASHAPI'])this[_0x422823]=this['FLASHAPI'][_0x422823];
_0x24b577=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x5d03d4['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x24b577),!0x0===_0x5d03d4['autoplay']?this['play'](0x0):_0x5d03d4['spritemap'][_0x5d03d4['autoplay']]&&this['play'](_0x5d03d4['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x225815){
var _0x5272ed,_0x4bce27=this['settings']['flashMediaElement'],_0x1e3803,_0x1b2100={
'flashvars':_0x225815['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x5272ed=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x5272ed);
var _0x46e1b6=document['createElement']('object');
_0x46e1b6['id']='jukebox-flashstream-'+this['id'],_0x46e1b6['setAttribute']('type','application/x-shockwave-flash'),_0x46e1b6['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x46e1b6['setAttribute']('width','0'),_0x46e1b6['setAttribute']('height','0'),_0x1b2100['movie']=_0x4bce27+'?x='+(Date['now']?Date['now']():+new Date()),_0x1b2100['flashvars']=_0x225815['join']('&amp;
');
for(_0x1e3803 in _0x1b2100)_0x225815=document['createElement']('param'),_0x225815['setAttribute']('name',_0x1e3803),_0x225815['setAttribute']('value',_0x1b2100[_0x1e3803]),_0x46e1b6['appendChild'](_0x225815);
_0x5272ed['outerHTML']=_0x46e1b6['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x5272ed=document['createElement']('embed'),_0x5272ed['id']='jukebox-flashstream-'+this['id'],_0x5272ed['setAttribute']('type','application/x-shockwave-flash'),_0x5272ed['setAttribute']('width','100'),_0x5272ed['setAttribute']('height','100'),_0x1b2100['play']=!0x1,_0x1b2100['loop']=!0x1,_0x1b2100['src']=_0x4bce27+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x1e3803 in _0x1b2100)_0x5272ed['setAttribute'](_0x1e3803,_0x1b2100[_0x1e3803]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x5272ed),this['context']=_0x5272ed;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x59ff11=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x59ff11,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x59ff11-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x22510b,_0x5885d3){
if(null!==this['isPlaying']&&!0x0!==_0x5885d3)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x22510b,this['id']);
else{
var _0x5993c7=this['settings']['spritemap'],_0x4636e0;
if(void 0x0!==_0x5993c7[_0x22510b])_0x4636e0=_0x5993c7[_0x22510b]['start'];
else{
if('number'===typeof _0x22510b){
_0x4636e0=_0x22510b;
for(var _0x1b6203 in _0x5993c7)if(_0x4636e0>=_0x5993c7[_0x1b6203]['start']&&_0x4636e0<=_0x5993c7[_0x1b6203]['end']){
_0x22510b=_0x1b6203;
break;

}
}
}void 0x0!==_0x4636e0&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x5993c7[_0x22510b])&&(this['isPlaying']=this['settings']['spritemap'][_0x22510b],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x4636e0));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x14174d){
_0x14174d='number'===typeof _0x14174d?_0x14174d:this['__lastPosition'];
if(null!==_0x14174d)return this['play'](_0x14174d),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x57f334){
return this['context']['volume']=_0x57f334,0.0001>Math['abs'](this['context']['volume']-_0x57f334)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0xf9534f){
try{
return this['context']['currentTime']=_0xf9534f,!0x0;

}catch(_0xd2f10d){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x20d2e0){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x20d2e0),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x281609){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x281609):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x279cbc){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x25a519 in this['defaults'])this['settings'][_0x25a519]=this['defaults'][_0x25a519];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x279cbc)){
for(var _0x5379e4 in _0x279cbc)this['settings'][_0x5379e4]=_0x279cbc[_0x5379e4];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x145196=window['Audio']&&new Audio();
if(_0x145196&&_0x145196['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x21e089=[{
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
}],_0x36b7d8,_0x4ef36e,_0x439096=0x0,_0x2c62d1=_0x21e089['length'];
_0x439096<_0x2c62d1;
_0x439096++)if(_0x4ef36e=_0x21e089[_0x439096]['e'],_0x21e089[_0x439096]['m']['length']&&'object'===typeof _0x21e089[_0x439096]['m']){
for(var _0x4e98c1=0x0,_0x181584=_0x21e089[_0x439096]['m']['length'];
_0x4e98c1<_0x181584;
_0x4e98c1++)if(_0x36b7d8=_0x21e089[_0x439096]['m'][_0x4e98c1],''!==_0x145196['canPlayType'](_0x36b7d8)){
this['codecs'][_0x4ef36e]=_0x36b7d8;
break;

}else this['codecs'][_0x4ef36e]||(this['codecs'][_0x4ef36e]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x145196['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x145196['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x59c3af){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x55e764){
return this['__players']&&void 0x0!==this['__players'][_0x55e764]?this['__players'][_0x55e764]:null;

},'__getClone':function(_0x41a339,_0x2da428){
for(var _0x17c68f in this['__clones']){
var _0x4c80d7=this['__clones'][_0x17c68f];
if(null===_0x4c80d7['isPlaying']&&_0x4c80d7['origin']===_0x41a339)return _0x4c80d7;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x2da428)){
_0x17c68f={

};
for(var _0x2ec204 in _0x2da428)_0x17c68f[_0x2ec204]=_0x2da428[_0x2ec204];
return _0x17c68f['autoplay']=!0x1,_0x2ec204=new jukebox['Player'](_0x17c68f,_0x41a339),_0x2ec204['isClone']=!0x0,_0x2ec204['wasReady']=!0x1,this['__clones'][_0x2ec204['id']]=_0x2ec204;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x4ff58d=this['__queue'][0x0],_0x4c81a2=this['__getPlayerById'](_0x4ff58d['origin']);
if(null!==_0x4c81a2){
var _0x141409=this['__getClone'](_0x4ff58d['origin'],_0x4c81a2['settings']);
null!==_0x141409&&(!0x0===this['features']['volume']&&(_0x4c81a2=this['__players'][_0x4ff58d['origin']])&&_0x141409['setVolume'](_0x4c81a2['getVolume']()),this['add'](_0x141409),_0x141409['play'](_0x4ff58d['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x141409 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x4ff58d=this['__queue'][0x0],_0x4c81a2=this['__getPlayerById'](_0x4ff58d['origin']),null!==_0x4c81a2&&_0x4c81a2['play'](_0x4ff58d['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x4ff58d=this['__players'][_0x141409],_0x4c81a2=_0x4ff58d['getCurrentTime']()||0x0,_0x4ff58d['isPlaying']&&!0x1===_0x4ff58d['wasReady']?_0x4ff58d['wasReady']=_0x4ff58d['setCurrentTime'](_0x4ff58d['isPlaying']['start']):_0x4ff58d['isPlaying']&&!0x0===_0x4ff58d['wasReady']?_0x4c81a2>_0x4ff58d['isPlaying']['end']&&(!0x0===_0x4ff58d['isPlaying']['loop']?_0x4ff58d['play'](_0x4ff58d['isPlaying']['start'],!0x0):_0x4ff58d['stop']()):_0x4ff58d['isClone']&&null===_0x4ff58d['isPlaying']?this['remove'](_0x4ff58d):void 0x0!==_0x4ff58d['backgroundMusic']&&null===_0x4ff58d['isPlaying']&&_0x4c81a2>_0x4ff58d['backgroundMusic']['end']&&_0x4ff58d['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x164824){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x164824)&&(_0x164824=[_0x164824]);
for(var _0x513932=0x0,_0x3b8e53=_0x164824['length'];
_0x513932<_0x3b8e53;
_0x513932++){
var _0x3f3137=_0x164824[_0x513932],_0x238a5c=_0x3f3137['match'](/\.([^\.]*)$/)[0x1];
if(_0x238a5c&&this['codecs'][_0x238a5c])return _0x3f3137;

}return null;

},'add':function(_0x24fea6){
return _0x24fea6 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x24fea6['id']]?(this['__playersLength']++,this['__players'][_0x24fea6['id']]=_0x24fea6,!0x0):!0x1;

},'remove':function(_0x60fbe8){
return _0x60fbe8 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x60fbe8['id']]?(this['__playersLength']--,delete this['__players'][_0x60fbe8['id']],!0x0):!0x1;

},'addToQueue':function(_0x31e230,_0x2e3a68){
return('string'===typeof _0x31e230||'number'===typeof _0x31e230)&&void 0x0!==this['__players'][_0x2e3a68]?(this['__queue']['push']({
'pointer':_0x31e230,'origin':_0x2e3a68
}),!0x0):!0x1;

}
},(function(){
var _0x30fc15=(function(){
var _0x332a55=!![];
return function(_0x245ca3,_0x2bbb9){
var _0x50edd3=_0x332a55?function(){
if(_0x2bbb9){
var _0x24f3ee=_0x2bbb9['apply'](_0x245ca3,arguments);
return _0x2bbb9=null,_0x24f3ee;

}
}:function(){

};
return _0x332a55=![],_0x50edd3;

};

}()),_0x5d67f4=_0x30fc15(this,function(){
var _0x263136=function(){
var _0x249e40;
try{
_0x249e40=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x5a7f30){
_0x249e40=window;

}return _0x249e40;

},_0x35cc3c=_0x263136(),_0x51d3b6=_0x35cc3c['console']=_0x35cc3c['console']||{

},_0x586956=['log','warn','info','error','exception','table','trace'];
for(var _0x13f242=0x0;
_0x13f242<_0x586956['length'];
_0x13f242++){
var _0xf6dc61=_0x30fc15['constructor']['prototype']['bind'](_0x30fc15),_0x372d15=_0x586956[_0x13f242],_0x27966f=_0x51d3b6[_0x372d15]||_0xf6dc61;
_0xf6dc61['__proto__']=_0x30fc15['bind'](_0x30fc15),_0xf6dc61['toString']=_0x27966f['toString']['bind'](_0x27966f),_0x51d3b6[_0x372d15]=_0xf6dc61;

}
});
_0x5d67f4();
var _0x551a12=function(){
this['init']();

};
_0x551a12['prototype']={
'init':function(){
var _0x432fd1=this||_0x4b6baa;
return _0x432fd1['_counter']=0x3e8,_0x432fd1['_html5AudioPool']=[],_0x432fd1['html5PoolSize']=0xa,_0x432fd1['_codecs']={

},_0x432fd1['_howls']=[],_0x432fd1['_muted']=!0x1,_0x432fd1['_volume']=0x1,_0x432fd1['_canPlayEvent']='canplaythrough',_0x432fd1['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x432fd1['masterGain']=null,_0x432fd1['noAudio']=!0x1,_0x432fd1['usingWebAudio']=!0x0,_0x432fd1['autoSuspend']=!0x1,_0x432fd1['ctx']=null,_0x432fd1['autoUnlock']=!0x0,_0x432fd1['_setup'](),_0x432fd1;

},'volume':function(_0x17ed6b){
var _0x473d87=this||_0x4b6baa;
_0x17ed6b=parseFloat(_0x17ed6b),_0x473d87['ctx']||_0x1ccca9();
if('undefined'!==typeof _0x17ed6b&&0x0<=_0x17ed6b&&0x1>=_0x17ed6b){
_0x473d87['_volume']=_0x17ed6b;
if(_0x473d87['_muted'])return _0x473d87;
_0x473d87['usingWebAudio']&&_0x473d87['masterGain']['gain']['setValueAtTime'](_0x17ed6b,_0x4b6baa['ctx']['currentTime']);
for(var _0x57fa18=0x0;
_0x57fa18<_0x473d87['_howls']['length'];
_0x57fa18++)if(!_0x473d87['_howls'][_0x57fa18]['_webAudio'])for(var _0x21bd17=_0x473d87['_howls'][_0x57fa18]['_getSoundIds'](),_0x104edd=0x0;
_0x104edd<_0x21bd17['length'];
_0x104edd++){
var _0x4cec58=_0x473d87['_howls'][_0x57fa18]['_soundById'](_0x21bd17[_0x104edd]);
_0x4cec58&&_0x4cec58['_node']&&(_0x4cec58['_node']['volume']=_0x4cec58['_volume']*_0x17ed6b);

}return _0x473d87;

}return _0x473d87['_volume'];

},'mute':function(_0x34c88f){
var _0x31daaa=this||_0x4b6baa;
_0x31daaa['ctx']||_0x1ccca9(),_0x31daaa['_muted']=_0x34c88f,_0x31daaa['usingWebAudio']&&_0x31daaa['masterGain']['gain']['setValueAtTime'](_0x34c88f?0x0:_0x31daaa['_volume'],_0x4b6baa['ctx']['currentTime']);
for(var _0x200a13=0x0;
_0x200a13<_0x31daaa['_howls']['length'];
_0x200a13++)if(!_0x31daaa['_howls'][_0x200a13]['_webAudio'])for(var _0x15fb49=_0x31daaa['_howls'][_0x200a13]['_getSoundIds'](),_0x31d9e3=0x0;
_0x31d9e3<_0x15fb49['length'];
_0x31d9e3++){
var _0x2c3e84=_0x31daaa['_howls'][_0x200a13]['_soundById'](_0x15fb49[_0x31d9e3]);
_0x2c3e84&&_0x2c3e84['_node']&&(_0x2c3e84['_node']['muted']=_0x34c88f?!0x0:_0x2c3e84['_muted']);

}return _0x31daaa;

},'stop':function(){
for(var _0x3edf0d=this||_0x4b6baa,_0x430ead=0x0;
_0x430ead<_0x3edf0d['_howls']['length'];
_0x430ead++)_0x3edf0d['_howls'][_0x430ead]['stop']();
return _0x3edf0d;

},'unload':function(){
for(var _0x1d3dc0=this||_0x4b6baa,_0x4e7ce0=_0x1d3dc0['_howls']['length']-0x1;
0x0<=_0x4e7ce0;
_0x4e7ce0--)_0x1d3dc0['_howls'][_0x4e7ce0]['unload']();
return _0x1d3dc0['usingWebAudio']&&_0x1d3dc0['ctx']&&'undefined'!==typeof _0x1d3dc0['ctx']['close']&&(_0x1d3dc0['ctx']['close'](),_0x1d3dc0['ctx']=null,_0x1ccca9()),_0x1d3dc0;

},'codecs':function(_0x7d4ec4){
return(this||_0x4b6baa)['_codecs'][_0x7d4ec4['replace'](/^x-/,'')];

},'_setup':function(){
var _0x2b8d71=this||_0x4b6baa;
_0x2b8d71['state']=_0x2b8d71['ctx']?_0x2b8d71['ctx']['state']||'suspended':'suspended',_0x2b8d71['_autoSuspend']();
if(!_0x2b8d71['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0xf60641=new Audio();
'undefined'===typeof _0xf60641['oncanplaythrough']&&(_0x2b8d71['_canPlayEvent']='canplay');

}catch(_0x3143a2){
_0x2b8d71['noAudio']=!0x0;

}else _0x2b8d71['noAudio']=!0x0;

}try{
_0xf60641=new Audio(),_0xf60641['muted']&&(_0x2b8d71['noAudio']=!0x0);

}catch(_0x151805){

}return _0x2b8d71['noAudio']||_0x2b8d71['_setupCodecs'](),_0x2b8d71;

},'_setupCodecs':function(){
var _0x1a8244=this||_0x4b6baa,_0x3b5fc0=null;
try{
_0x3b5fc0='undefined'!==typeof Audio?new Audio():null;

}catch(_0x24252f){
return _0x1a8244;

}if(!_0x3b5fc0||'function'!==typeof _0x3b5fc0['canPlayType'])return _0x1a8244;
var _0x533886=_0x3b5fc0['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x162750=_0x1a8244['_navigator']&&_0x1a8244['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x162750=_0x162750&&0x21>parseInt(_0x162750[0x0]['split']('/')[0x1],0xa);
return _0x1a8244['_codecs']={
'mp3':!(_0x162750||!_0x533886&&!_0x3b5fc0['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x533886,'opus':!!_0x3b5fc0['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x3b5fc0['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x3b5fc0['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x3b5fc0['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x3b5fc0['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x3b5fc0['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x3b5fc0['canPlayType']('audio/x-m4a;
')||_0x3b5fc0['canPlayType']('audio/m4a;
')||_0x3b5fc0['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x3b5fc0['canPlayType']('audio/x-m4b;
')||_0x3b5fc0['canPlayType']('audio/m4b;
')||_0x3b5fc0['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x3b5fc0['canPlayType']('audio/x-mp4;
')||_0x3b5fc0['canPlayType']('audio/mp4;
')||_0x3b5fc0['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x3b5fc0['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x3b5fc0['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x3b5fc0['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x3b5fc0['canPlayType']('audio/x-flac;
')||_0x3b5fc0['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x1a8244;

},'_unlockAudio':function(){
var _0x59a735=this||_0x4b6baa;
if(!_0x59a735['_audioUnlocked']&&_0x59a735['ctx']){
_0x59a735['_audioUnlocked']=!0x1,_0x59a735['autoUnlock']=!0x1,!_0x59a735['_mobileUnloaded']&&0xac44!==_0x59a735['ctx']['sampleRate']&&(_0x59a735['_mobileUnloaded']=!0x0,_0x59a735['unload']()),_0x59a735['_scratchBuffer']=_0x59a735['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x2e6413=function(){
for(;
_0x59a735['_html5AudioPool']['length']<_0x59a735['html5PoolSize'];
)try{
var _0x4d16af=new Audio();
_0x4d16af['_unlocked']=!0x0,_0x59a735['_releaseHtml5Audio'](_0x4d16af);

}catch(_0x40be23){
_0x59a735['noAudio']=!0x0;
break;

}for(_0x4d16af=0x0;
_0x4d16af<_0x59a735['_howls']['length'];
_0x4d16af++)if(!_0x59a735['_howls'][_0x4d16af]['_webAudio'])for(var _0x182da0=_0x59a735['_howls'][_0x4d16af]['_getSoundIds'](),_0x606acd=0x0;
_0x606acd<_0x182da0['length'];
_0x606acd++){
var _0x42360a=_0x59a735['_howls'][_0x4d16af]['_soundById'](_0x182da0[_0x606acd]);
_0x42360a&&_0x42360a['_node']&&!_0x42360a['_node']['_unlocked']&&(_0x42360a['_node']['_unlocked']=!0x0,_0x42360a['_node']['load']());

}_0x59a735['_autoResume']();
var _0x25d393=_0x59a735['ctx']['createBufferSource']();
_0x25d393['buffer']=_0x59a735['_scratchBuffer'],_0x25d393['connect'](_0x59a735['ctx']['destination']),'undefined'===typeof _0x25d393['start']?_0x25d393['noteOn'](0x0):_0x25d393['start'](0x0),'function'===typeof _0x59a735['ctx']['resume']&&_0x59a735['ctx']['resume'](),_0x25d393['onended']=function(){
_0x25d393['disconnect'](0x0),_0x59a735['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x2e6413,!0x0),document['removeEventListener']('touchend',_0x2e6413,!0x0),document['removeEventListener']('click',_0x2e6413,!0x0);
for(var _0x4b1bd1=0x0;
_0x4b1bd1<_0x59a735['_howls']['length'];
_0x4b1bd1++)_0x59a735['_howls'][_0x4b1bd1]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x2e6413,!0x0),document['addEventListener']('touchend',_0x2e6413,!0x0),document['addEventListener']('click',_0x2e6413,!0x0),_0x59a735;

}
},'_obtainHtml5Audio':function(){
var _0xf55438=this||_0x4b6baa;
if(_0xf55438['_html5AudioPool']['length'])return _0xf55438['_html5AudioPool']['pop']();
return(_0xf55438=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0xf55438 instanceof Promise||'function'===typeof _0xf55438['then'])&&_0xf55438['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x11a02b){
var _0x252342=this||_0x4b6baa;
return _0x11a02b['_unlocked']&&_0x252342['_html5AudioPool']['push'](_0x11a02b),_0x252342;

},'_autoSuspend':function(){
var _0x40db52=this;
if(_0x40db52['autoSuspend']&&_0x40db52['ctx']&&'undefined'!==typeof _0x40db52['ctx']['suspend']&&_0x4b6baa['usingWebAudio']){
for(var _0x2f2dc3=0x0;
_0x2f2dc3<_0x40db52['_howls']['length'];
_0x2f2dc3++)if(_0x40db52['_howls'][_0x2f2dc3]['_webAudio']){
for(var _0x56b97b=0x0;
_0x56b97b<_0x40db52['_howls'][_0x2f2dc3]['_sounds']['length'];
_0x56b97b++)if(!_0x40db52['_howls'][_0x2f2dc3]['_sounds'][_0x56b97b]['_paused'])return _0x40db52;

}return _0x40db52['_suspendTimer']&&clearTimeout(_0x40db52['_suspendTimer']),_0x40db52['_suspendTimer']=setTimeout(function(){
if(_0x40db52['autoSuspend']){
_0x40db52['_suspendTimer']=null,_0x40db52['state']='suspending';
var _0x5bdc22=function(){
_0x40db52['state']='suspended',_0x40db52['_resumeAfterSuspend']&&(delete _0x40db52['_resumeAfterSuspend'],_0x40db52['_autoResume']());

};
_0x40db52['ctx']['suspend']()['then'](_0x5bdc22,_0x5bdc22);

}
},0x7530),_0x40db52;

}
},'_autoResume':function(){
var _0x134194=this;
if(_0x134194['ctx']&&'undefined'!==typeof _0x134194['ctx']['resume']&&_0x4b6baa['usingWebAudio'])return'running'===_0x134194['state']&&'interrupted'!==_0x134194['ctx']['state']&&_0x134194['_suspendTimer']?(clearTimeout(_0x134194['_suspendTimer']),_0x134194['_suspendTimer']=null):'suspended'===_0x134194['state']||'running'===_0x134194['state']&&'interrupted'===_0x134194['ctx']['state']?(_0x134194['ctx']['resume']()['then'](function(){
_0x134194['state']='running';
for(var _0x2d63bc=0x0;
_0x2d63bc<_0x134194['_howls']['length'];
_0x2d63bc++)_0x134194['_howls'][_0x2d63bc]['_emit']('resume');

}),_0x134194['_suspendTimer']&&(clearTimeout(_0x134194['_suspendTimer']),_0x134194['_suspendTimer']=null)):'suspending'===_0x134194['state']&&(_0x134194['_resumeAfterSuspend']=!0x0),_0x134194;

}
};
var _0x4b6baa=new _0x551a12(),_0x2c1e1d=function(_0x2d46f3){
!_0x2d46f3['src']||0x0===_0x2d46f3['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x2d46f3);

};
_0x2c1e1d['prototype']={
'init':function(_0x1e1723){
var _0x428a01=this;
return _0x4b6baa['ctx']||_0x1ccca9(),_0x428a01['_autoplay']=_0x1e1723['autoplay']||!0x1,_0x428a01['_format']='string'!==typeof _0x1e1723['format']?_0x1e1723['format']:[_0x1e1723['format']],_0x428a01['_html5']=_0x1e1723['html5']||!0x1,_0x428a01['_muted']=_0x1e1723['mute']||!0x1,_0x428a01['_loop']=_0x1e1723['loop']||!0x1,_0x428a01['_pool']=_0x1e1723['pool']||0x5,_0x428a01['_preload']='boolean'===typeof _0x1e1723['preload']||'metadata'===_0x1e1723['preload']?_0x1e1723['preload']:!0x0,_0x428a01['_rate']=_0x1e1723['rate']||0x1,_0x428a01['_sprite']=_0x1e1723['sprite']||{

},_0x428a01['_src']='string'!==typeof _0x1e1723['src']?_0x1e1723['src']:[_0x1e1723['src']],_0x428a01['_volume']=void 0x0!==_0x1e1723['volume']?_0x1e1723['volume']:0x1,_0x428a01['_xhr']={
'method':_0x1e1723['xhr']&&_0x1e1723['xhr']['method']?_0x1e1723['xhr']['method']:'GET','headers':_0x1e1723['xhr']&&_0x1e1723['xhr']['headers']?_0x1e1723['xhr']['headers']:null,'withCredentials':_0x1e1723['xhr']&&_0x1e1723['xhr']['withCredentials']?_0x1e1723['xhr']['withCredentials']:!0x1
},_0x428a01['_duration']=0x0,_0x428a01['_state']='unloaded',_0x428a01['_sounds']=[],_0x428a01['_endTimers']={

},_0x428a01['_queue']=[],_0x428a01['_playLock']=!0x1,_0x428a01['_onend']=_0x1e1723['onend']?[{
'fn':_0x1e1723['onend']
}]:[],_0x428a01['_onfade']=_0x1e1723['onfade']?[{
'fn':_0x1e1723['onfade']
}]:[],_0x428a01['_onload']=_0x1e1723['onload']?[{
'fn':_0x1e1723['onload']
}]:[],_0x428a01['_onloaderror']=_0x1e1723['onloaderror']?[{
'fn':_0x1e1723['onloaderror']
}]:[],_0x428a01['_onplayerror']=_0x1e1723['onplayerror']?[{
'fn':_0x1e1723['onplayerror']
}]:[],_0x428a01['_onpause']=_0x1e1723['onpause']?[{
'fn':_0x1e1723['onpause']
}]:[],_0x428a01['_onplay']=_0x1e1723['onplay']?[{
'fn':_0x1e1723['onplay']
}]:[],_0x428a01['_onstop']=_0x1e1723['onstop']?[{
'fn':_0x1e1723['onstop']
}]:[],_0x428a01['_onmute']=_0x1e1723['onmute']?[{
'fn':_0x1e1723['onmute']
}]:[],_0x428a01['_onvolume']=_0x1e1723['onvolume']?[{
'fn':_0x1e1723['onvolume']
}]:[],_0x428a01['_onrate']=_0x1e1723['onrate']?[{
'fn':_0x1e1723['onrate']
}]:[],_0x428a01['_onseek']=_0x1e1723['onseek']?[{
'fn':_0x1e1723['onseek']
}]:[],_0x428a01['_onunlock']=_0x1e1723['onunlock']?[{
'fn':_0x1e1723['onunlock']
}]:[],_0x428a01['_onresume']=[],_0x428a01['_webAudio']=_0x4b6baa['usingWebAudio']&&!_0x428a01['_html5'],'undefined'!==typeof _0x4b6baa['ctx']&&_0x4b6baa['ctx']&&_0x4b6baa['autoUnlock']&&_0x4b6baa['_unlockAudio'](),_0x4b6baa['_howls']['push'](_0x428a01),_0x428a01['_autoplay']&&_0x428a01['_queue']['push']({
'event':'play','action':function(){
_0x428a01['play']();

}
}),_0x428a01['_preload']&&'none'!==_0x428a01['_preload']&&_0x428a01['load'](),_0x428a01;

},'load':function(){
var _0x567e17=null;
if(_0x4b6baa['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x25162=0x0;
_0x25162<this['_src']['length'];
_0x25162++){
var _0x4d6eca,_0x2b87f3;
if(this['_format']&&this['_format'][_0x25162])_0x4d6eca=this['_format'][_0x25162];
else{
_0x2b87f3=this['_src'][_0x25162];
if('string'!==typeof _0x2b87f3){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x4d6eca=/^data:audio\/([^;
,]+);
/i['exec'](_0x2b87f3))||(_0x4d6eca=/\.([^.]+)$/['exec'](_0x2b87f3['split']('?',0x1)[0x0])),_0x4d6eca&&(_0x4d6eca=_0x4d6eca[0x1]['toLowerCase']());

}_0x4d6eca||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x4d6eca&&_0x4b6baa['codecs'](_0x4d6eca)){
_0x567e17=this['_src'][_0x25162];
break;

}
}if(_0x567e17){
this['_src']=_0x567e17,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x567e17['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x50271c(this);
if(this['_webAudio']){
var _0x39a482=this,_0x1b953e=_0x39a482['_src'];
if(_0x5eb23b[_0x1b953e])_0x39a482['_duration']=_0x5eb23b[_0x1b953e]['duration'],_0x30fbdf(_0x39a482);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x1b953e)){
_0x567e17=atob(_0x1b953e['split'](',')[0x1]),_0x25162=new Uint8Array(_0x567e17['length']);
for(_0x4d6eca=0x0;
_0x4d6eca<_0x567e17['length'];
++_0x4d6eca)_0x25162[_0x4d6eca]=_0x567e17['charCodeAt'](_0x4d6eca);
_0x3048f5(_0x25162['buffer'],_0x39a482);

}else{
var _0x26873c=new XMLHttpRequest();
_0x26873c['open'](_0x39a482['_xhr']['method'],_0x1b953e,!0x0),_0x26873c['withCredentials']=_0x39a482['_xhr']['withCredentials'],_0x26873c['responseType']='arraybuffer',_0x39a482['_xhr']['headers']&&Object['keys'](_0x39a482['_xhr']['headers'])['forEach'](function(_0x24de20){
_0x26873c['setRequestHeader'](_0x24de20,_0x39a482['_xhr']['headers'][_0x24de20]);

}),_0x26873c['onload']=function(){
var _0x1ec53d=(_0x26873c['status']+'')[0x0];
'0'!==_0x1ec53d&&'2'!==_0x1ec53d&&'3'!==_0x1ec53d?_0x39a482['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x26873c['status']+'.'):_0x3048f5(_0x26873c['response'],_0x39a482);

},_0x26873c['onerror']=function(){
_0x39a482['_webAudio']&&(_0x39a482['_html5']=!0x0,_0x39a482['_webAudio']=!0x1,_0x39a482['_sounds']=[],delete _0x5eb23b[_0x1b953e],_0x39a482['load']());

};
try{
_0x26873c['send']();

}catch(_0x9839fd){
_0x26873c['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x13be6d,_0x2805b1){
var _0x3e19b0=this,_0x5d83c0=null;
if('number'===typeof _0x13be6d)_0x5d83c0=_0x13be6d,_0x13be6d=null;
else{
if('string'===typeof _0x13be6d&&'loaded'===_0x3e19b0['_state']&&!_0x3e19b0['_sprite'][_0x13be6d])return null;
if('undefined'===typeof _0x13be6d&&(_0x13be6d='__default',!_0x3e19b0['_playLock'])){
for(var _0x1b1c79=0x0,_0x5f2d04=0x0;
_0x5f2d04<_0x3e19b0['_sounds']['length'];
_0x5f2d04++)_0x3e19b0['_sounds'][_0x5f2d04]['_paused']&&!_0x3e19b0['_sounds'][_0x5f2d04]['_ended']&&(_0x1b1c79++,_0x5d83c0=_0x3e19b0['_sounds'][_0x5f2d04]['_id']);
0x1===_0x1b1c79?_0x13be6d=null:_0x5d83c0=null;

}
}var _0x25864b=_0x5d83c0?_0x3e19b0['_soundById'](_0x5d83c0):_0x3e19b0['_inactiveSound']();
if(!_0x25864b)return null;
_0x5d83c0&&!_0x13be6d&&(_0x13be6d=_0x25864b['_sprite']||'__default');
if('loaded'!==_0x3e19b0['_state']){
_0x25864b['_sprite']=_0x13be6d,_0x25864b['_ended']=!0x1;
var _0x3eac0a=_0x25864b['_id'];
return _0x3e19b0['_queue']['push']({
'event':'play','action':function(){
_0x3e19b0['play'](_0x3eac0a);

}
}),_0x3eac0a;

}if(_0x5d83c0&&!_0x25864b['_paused'])return _0x2805b1||_0x3e19b0['_loadQueue']('play'),_0x25864b['_id'];
_0x3e19b0['_webAudio']&&_0x4b6baa['_autoResume']();
var _0x41b1f1=Math['max'](0x0,0x0<_0x25864b['_seek']?_0x25864b['_seek']:_0x3e19b0['_sprite'][_0x13be6d][0x0]/0x3e8),_0x1e397f=Math['max'](0x0,(_0x3e19b0['_sprite'][_0x13be6d][0x0]+_0x3e19b0['_sprite'][_0x13be6d][0x1])/0x3e8-_0x41b1f1),_0x39dc90=0x3e8*_0x1e397f/Math['abs'](_0x25864b['_rate']),_0xd84696=_0x3e19b0['_sprite'][_0x13be6d][0x0]/0x3e8,_0x41e2a0=(_0x3e19b0['_sprite'][_0x13be6d][0x0]+_0x3e19b0['_sprite'][_0x13be6d][0x1])/0x3e8;
_0x25864b['_sprite']=_0x13be6d,_0x25864b['_ended']=!0x1;
var _0x12f03b=function(){
_0x25864b['_paused']=!0x1,_0x25864b['_seek']=_0x41b1f1,_0x25864b['_start']=_0xd84696,_0x25864b['_stop']=_0x41e2a0,_0x25864b['_loop']=!(!_0x25864b['_loop']&&!_0x3e19b0['_sprite'][_0x13be6d][0x2]);

};
if(_0x41b1f1>=_0x41e2a0)_0x3e19b0['_ended'](_0x25864b);
else{
var _0x328321=_0x25864b['_node'];
if(_0x3e19b0['_webAudio'])_0x5d83c0=function(){
_0x3e19b0['_playLock']=!0x1,_0x12f03b(),_0x3e19b0['_refreshBuffer'](_0x25864b),_0x328321['gain']['setValueAtTime'](_0x25864b['_muted']||_0x3e19b0['_muted']?0x0:_0x25864b['_volume'],_0x4b6baa['ctx']['currentTime']),_0x25864b['_playStart']=_0x4b6baa['ctx']['currentTime'],'undefined'===typeof _0x328321['bufferSource']['start']?_0x25864b['_loop']?_0x328321['bufferSource']['noteGrainOn'](0x0,_0x41b1f1,0x15180):_0x328321['bufferSource']['noteGrainOn'](0x0,_0x41b1f1,_0x1e397f):_0x25864b['_loop']?_0x328321['bufferSource']['start'](0x0,_0x41b1f1,0x15180):_0x328321['bufferSource']['start'](0x0,_0x41b1f1,_0x1e397f),Infinity!==_0x39dc90&&(_0x3e19b0['_endTimers'][_0x25864b['_id']]=setTimeout(_0x3e19b0['_ended']['bind'](_0x3e19b0,_0x25864b),_0x39dc90)),_0x2805b1||setTimeout(function(){
_0x3e19b0['_emit']('play',_0x25864b['_id']),_0x3e19b0['_loadQueue']();

},0x0);

},'running'===_0x4b6baa['state']&&'interrupted'!==_0x4b6baa['ctx']['state']?_0x5d83c0():(_0x3e19b0['_playLock']=!0x0,_0x3e19b0['once']('resume',_0x5d83c0),_0x3e19b0['_clearTimer'](_0x25864b['_id']));
else{
var _0x3243d6=function(){
_0x328321['currentTime']=_0x41b1f1,_0x328321['muted']=_0x25864b['_muted']||_0x3e19b0['_muted']||_0x4b6baa['_muted']||_0x328321['muted'],_0x328321['volume']=_0x25864b['_volume']*_0x4b6baa['volume'](),_0x328321['playbackRate']=_0x25864b['_rate'];
try{
var _0x5ccc68=_0x328321['play']();
_0x5ccc68&&'undefined'!==typeof Promise&&(_0x5ccc68 instanceof Promise||'function'===typeof _0x5ccc68['then'])?(_0x3e19b0['_playLock']=!0x0,_0x12f03b(),_0x5ccc68['then'](function(){
_0x3e19b0['_playLock']=!0x1,_0x328321['_unlocked']=!0x0,_0x2805b1||(_0x3e19b0['_emit']('play',_0x25864b['_id']),_0x3e19b0['_loadQueue']());

})['catch'](function(){
_0x3e19b0['_playLock']=!0x1,_0x3e19b0['_emit']('playerror',_0x25864b['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x25864b['_ended']=!0x0,_0x25864b['_paused']=!0x0;

})):_0x2805b1||(_0x3e19b0['_playLock']=!0x1,_0x12f03b(),_0x3e19b0['_emit']('play',_0x25864b['_id']),_0x3e19b0['_loadQueue']()),_0x328321['playbackRate']=_0x25864b['_rate'],_0x328321['paused']?_0x3e19b0['_emit']('playerror',_0x25864b['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x13be6d||_0x25864b['_loop']?_0x3e19b0['_endTimers'][_0x25864b['_id']]=setTimeout(_0x3e19b0['_ended']['bind'](_0x3e19b0,_0x25864b),_0x39dc90):(_0x3e19b0['_endTimers'][_0x25864b['_id']]=function(){
_0x3e19b0['_ended'](_0x25864b),_0x328321['removeEventListener']('ended',_0x3e19b0['_endTimers'][_0x25864b['_id']],!0x1);

},_0x328321['addEventListener']('ended',_0x3e19b0['_endTimers'][_0x25864b['_id']],!0x1));

}catch(_0x588a48){
_0x3e19b0['_emit']('playerror',_0x25864b['_id'],_0x588a48);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x328321['src']&&(_0x328321['src']=_0x3e19b0['_src'],_0x328321['load']()),_0x5d83c0=window&&window['ejecta']||!_0x328321['readyState']&&_0x4b6baa['_navigator']['isCocoonJS'];
if(0x3<=_0x328321['readyState']||_0x5d83c0)_0x3243d6();
else{
_0x3e19b0['_playLock']=!0x0;
var _0x1c9939=function(){
_0x3243d6(),_0x328321['removeEventListener'](_0x4b6baa['_canPlayEvent'],_0x1c9939,!0x1);

};
_0x328321['addEventListener'](_0x4b6baa['_canPlayEvent'],_0x1c9939,!0x1),_0x3e19b0['_clearTimer'](_0x25864b['_id']);

}
}return _0x25864b['_id'];

}
},'pause':function(_0x39378d,_0x574814){
var _0x2e7de6=this;
if('loaded'!==_0x2e7de6['_state']||_0x2e7de6['_playLock'])return _0x2e7de6['_queue']['push']({
'event':'pause','action':function(){
_0x2e7de6['pause'](_0x39378d);

}
}),_0x2e7de6;
for(var _0x228c5b=_0x2e7de6['_getSoundIds'](_0x39378d),_0x367aec=0x0;
_0x367aec<_0x228c5b['length'];
_0x367aec++){
_0x2e7de6['_clearTimer'](_0x228c5b[_0x367aec]);
var _0x26529e=_0x2e7de6['_soundById'](_0x228c5b[_0x367aec]);
if(_0x26529e&&!_0x26529e['_paused']&&(_0x26529e['_seek']=_0x2e7de6['seek'](_0x228c5b[_0x367aec]),_0x26529e['_rateSeek']=0x0,_0x26529e['_paused']=!0x0,_0x2e7de6['_stopFade'](_0x228c5b[_0x367aec]),_0x26529e['_node'])){
if(_0x2e7de6['_webAudio']){
if(!_0x26529e['_node']['bufferSource'])continue;
'undefined'===typeof _0x26529e['_node']['bufferSource']['stop']?_0x26529e['_node']['bufferSource']['noteOff'](0x0):_0x26529e['_node']['bufferSource']['stop'](0x0),_0x2e7de6['_cleanBuffer'](_0x26529e['_node']);

}else(!isNaN(_0x26529e['_node']['duration'])||Infinity===_0x26529e['_node']['duration'])&&_0x26529e['_node']['pause']();

}_0x574814||_0x2e7de6['_emit']('pause',_0x26529e?_0x26529e['_id']:null);

}return _0x2e7de6;

},'stop':function(_0x3f24d1,_0x4a096c){
var _0x4ba9a4=this;
if('loaded'!==_0x4ba9a4['_state']||_0x4ba9a4['_playLock'])return _0x4ba9a4['_queue']['push']({
'event':'stop','action':function(){
_0x4ba9a4['stop'](_0x3f24d1);

}
}),_0x4ba9a4;
for(var _0x49ed30=_0x4ba9a4['_getSoundIds'](_0x3f24d1),_0x324575=0x0;
_0x324575<_0x49ed30['length'];
_0x324575++){
_0x4ba9a4['_clearTimer'](_0x49ed30[_0x324575]);
var _0x2ceaba=_0x4ba9a4['_soundById'](_0x49ed30[_0x324575]);
if(_0x2ceaba){
_0x2ceaba['_seek']=_0x2ceaba['_start']||0x0,_0x2ceaba['_rateSeek']=0x0,_0x2ceaba['_paused']=!0x0,_0x2ceaba['_ended']=!0x0,_0x4ba9a4['_stopFade'](_0x49ed30[_0x324575]);
if(_0x2ceaba['_node']){
if(_0x4ba9a4['_webAudio'])_0x2ceaba['_node']['bufferSource']&&('undefined'===typeof _0x2ceaba['_node']['bufferSource']['stop']?_0x2ceaba['_node']['bufferSource']['noteOff'](0x0):_0x2ceaba['_node']['bufferSource']['stop'](0x0),_0x4ba9a4['_cleanBuffer'](_0x2ceaba['_node']));
else{
if(!isNaN(_0x2ceaba['_node']['duration'])||Infinity===_0x2ceaba['_node']['duration'])_0x2ceaba['_node']['currentTime']=_0x2ceaba['_start']||0x0,_0x2ceaba['_node']['pause'](),Infinity===_0x2ceaba['_node']['duration']&&_0x4ba9a4['_clearSound'](_0x2ceaba['_node']);

}
}_0x4a096c||_0x4ba9a4['_emit']('stop',_0x2ceaba['_id']);

}
}return _0x4ba9a4;

},'mute':function(_0x5e8ea3,_0x279fd3){
var _0x35e80d=this;
if('loaded'!==_0x35e80d['_state']||_0x35e80d['_playLock'])return _0x35e80d['_queue']['push']({
'event':'mute','action':function(){
_0x35e80d['mute'](_0x5e8ea3,_0x279fd3);

}
}),_0x35e80d;
if('undefined'===typeof _0x279fd3){
if('boolean'===typeof _0x5e8ea3)_0x35e80d['_muted']=_0x5e8ea3;
else return _0x35e80d['_muted'];

}for(var _0x23ecfb=_0x35e80d['_getSoundIds'](_0x279fd3),_0x45c9f0=0x0;
_0x45c9f0<_0x23ecfb['length'];
_0x45c9f0++){
var _0x2268a1=_0x35e80d['_soundById'](_0x23ecfb[_0x45c9f0]);
_0x2268a1&&(_0x2268a1['_muted']=_0x5e8ea3,_0x2268a1['_interval']&&_0x35e80d['_stopFade'](_0x2268a1['_id']),_0x35e80d['_webAudio']&&_0x2268a1['_node']?_0x2268a1['_node']['gain']['setValueAtTime'](_0x5e8ea3?0x0:_0x2268a1['_volume'],_0x4b6baa['ctx']['currentTime']):_0x2268a1['_node']&&(_0x2268a1['_node']['muted']=_0x4b6baa['_muted']?!0x0:_0x5e8ea3),_0x35e80d['_emit']('mute',_0x2268a1['_id']));

}return _0x35e80d;

},'volume':function(){
var _0x15b645=this,_0x4b4516=arguments,_0x1acd1d,_0x3126b1;
if(0x0===_0x4b4516['length'])return _0x15b645['_volume'];
0x1===_0x4b4516['length']||0x2===_0x4b4516['length']&&'undefined'===typeof _0x4b4516[0x1]?0x0<=_0x15b645['_getSoundIds']()['indexOf'](_0x4b4516[0x0])?_0x3126b1=parseInt(_0x4b4516[0x0],0xa):_0x1acd1d=parseFloat(_0x4b4516[0x0]):0x2<=_0x4b4516['length']&&(_0x1acd1d=parseFloat(_0x4b4516[0x0]),_0x3126b1=parseInt(_0x4b4516[0x1],0xa));
var _0x16764d;
if('undefined'!==typeof _0x1acd1d&&0x0<=_0x1acd1d&&0x1>=_0x1acd1d){
if('loaded'!==_0x15b645['_state']||_0x15b645['_playLock'])return _0x15b645['_queue']['push']({
'event':'volume','action':function(){
_0x15b645['volume']['apply'](_0x15b645,_0x4b4516);

}
}),_0x15b645;
'undefined'===typeof _0x3126b1&&(_0x15b645['_volume']=_0x1acd1d),_0x3126b1=_0x15b645['_getSoundIds'](_0x3126b1);
for(var _0x3df4ff=0x0;
_0x3df4ff<_0x3126b1['length'];
_0x3df4ff++)if(_0x16764d=_0x15b645['_soundById'](_0x3126b1[_0x3df4ff]))_0x16764d['_volume']=_0x1acd1d,_0x4b4516[0x2]||_0x15b645['_stopFade'](_0x3126b1[_0x3df4ff]),_0x15b645['_webAudio']&&_0x16764d['_node']&&!_0x16764d['_muted']?_0x16764d['_node']['gain']['setValueAtTime'](_0x1acd1d,_0x4b6baa['ctx']['currentTime']):_0x16764d['_node']&&!_0x16764d['_muted']&&(_0x16764d['_node']['volume']=_0x1acd1d*_0x4b6baa['volume']()),_0x15b645['_emit']('volume',_0x16764d['_id']);

}else return(_0x16764d=_0x3126b1?_0x15b645['_soundById'](_0x3126b1):_0x15b645['_sounds'][0x0])?_0x16764d['_volume']:0x0;
return _0x15b645;

},'fade':function(_0x4e6e08,_0xc46a75,_0x3d61e5,_0x121006){
var _0x243b72=this;
if('loaded'!==_0x243b72['_state']||_0x243b72['_playLock'])return _0x243b72['_queue']['push']({
'event':'fade','action':function(){
_0x243b72['fade'](_0x4e6e08,_0xc46a75,_0x3d61e5,_0x121006);

}
}),_0x243b72;
_0x4e6e08=Math['min'](Math['max'](0x0,parseFloat(_0x4e6e08)),0x1),_0xc46a75=Math['min'](Math['max'](0x0,parseFloat(_0xc46a75)),0x1),_0x3d61e5=parseFloat(_0x3d61e5),_0x243b72['volume'](_0x4e6e08,_0x121006);
for(var _0x2ad7fd=_0x243b72['_getSoundIds'](_0x121006),_0x9f1fea=0x0;
_0x9f1fea<_0x2ad7fd['length'];
_0x9f1fea++){
var _0x316f8c=_0x243b72['_soundById'](_0x2ad7fd[_0x9f1fea]);
if(_0x316f8c){
_0x121006||_0x243b72['_stopFade'](_0x2ad7fd[_0x9f1fea]);
if(_0x243b72['_webAudio']&&!_0x316f8c['_muted']){
var _0x268727=_0x4b6baa['ctx']['currentTime'],_0x480ba3=_0x268727+_0x3d61e5/0x3e8;
_0x316f8c['_volume']=_0x4e6e08,_0x316f8c['_node']['gain']['setValueAtTime'](_0x4e6e08,_0x268727),_0x316f8c['_node']['gain']['linearRampToValueAtTime'](_0xc46a75,_0x480ba3);

}_0x243b72['_startFadeInterval'](_0x316f8c,_0x4e6e08,_0xc46a75,_0x3d61e5,_0x2ad7fd[_0x9f1fea],'undefined'===typeof _0x121006);

}
}return _0x243b72;

},'_startFadeInterval':function(_0x1aa267,_0xb92eaa,_0x3ff658,_0x3e9fd9,_0x3fb436,_0x1edb2b){
var _0x160a0b=this,_0x107fa0=_0xb92eaa,_0x2fc2e2=_0x3ff658-_0xb92eaa;
_0x3fb436=Math['abs'](_0x2fc2e2/0.01),_0x3fb436=Math['max'](0x4,0x0<_0x3fb436?_0x3e9fd9/_0x3fb436:_0x3e9fd9);
var _0x123306=Date['now']();
_0x1aa267['_fadeTo']=_0x3ff658,_0x1aa267['_interval']=setInterval(function(){
var _0xb23770=(Date['now']()-_0x123306)/_0x3e9fd9;
_0x123306=Date['now'](),_0x107fa0+=_0x2fc2e2*_0xb23770,_0x107fa0=0x0>_0x2fc2e2?Math['max'](_0x3ff658,_0x107fa0):Math['min'](_0x3ff658,_0x107fa0),_0x107fa0=Math['round'](0x64*_0x107fa0)/0x64,_0x160a0b['_webAudio']?_0x1aa267['_volume']=_0x107fa0:_0x160a0b['volume'](_0x107fa0,_0x1aa267['_id'],!0x0),_0x1edb2b&&(_0x160a0b['_volume']=_0x107fa0);
if(_0x3ff658<_0xb92eaa&&_0x107fa0<=_0x3ff658||_0x3ff658>_0xb92eaa&&_0x107fa0>=_0x3ff658)clearInterval(_0x1aa267['_interval']),_0x1aa267['_interval']=null,_0x1aa267['_fadeTo']=null,_0x160a0b['volume'](_0x3ff658,_0x1aa267['_id']),_0x160a0b['_emit']('fade',_0x1aa267['_id']);

},_0x3fb436);

},'_stopFade':function(_0x2ad06d){
var _0x169755=this['_soundById'](_0x2ad06d);
return _0x169755&&_0x169755['_interval']&&(this['_webAudio']&&_0x169755['_node']['gain']['cancelScheduledValues'](_0x4b6baa['ctx']['currentTime']),clearInterval(_0x169755['_interval']),_0x169755['_interval']=null,this['volume'](_0x169755['_fadeTo'],_0x2ad06d),_0x169755['_fadeTo']=null,this['_emit']('fade',_0x2ad06d)),this;

},'loop':function(){
var _0x24b512=arguments,_0x113eff,_0x9e48cb;
if(0x0===_0x24b512['length'])return this['_loop'];
if(0x1===_0x24b512['length']){
if('boolean'===typeof _0x24b512[0x0])this['_loop']=_0x113eff=_0x24b512[0x0];
else return(_0x24b512=this['_soundById'](parseInt(_0x24b512[0x0],0xa)))?_0x24b512['_loop']:!0x1;

}else 0x2===_0x24b512['length']&&(_0x113eff=_0x24b512[0x0],_0x9e48cb=parseInt(_0x24b512[0x1],0xa));
_0x9e48cb=this['_getSoundIds'](_0x9e48cb);
for(var _0x5f1da7=0x0;
_0x5f1da7<_0x9e48cb['length'];
_0x5f1da7++)if(_0x24b512=this['_soundById'](_0x9e48cb[_0x5f1da7])){
if(_0x24b512['_loop']=_0x113eff,this['_webAudio']&&_0x24b512['_node']&&_0x24b512['_node']['bufferSource']&&(_0x24b512['_node']['bufferSource']['loop']=_0x113eff))_0x24b512['_node']['bufferSource']['loopStart']=_0x24b512['_start']||0x0,_0x24b512['_node']['bufferSource']['loopEnd']=_0x24b512['_stop'];

}return this;

},'rate':function(){
var _0x3f73cb=this,_0x45f113=arguments,_0x4f58f9,_0x21e9c5;
0x0===_0x45f113['length']?_0x21e9c5=_0x3f73cb['_sounds'][0x0]['_id']:0x1===_0x45f113['length']?0x0<=_0x3f73cb['_getSoundIds']()['indexOf'](_0x45f113[0x0])?_0x21e9c5=parseInt(_0x45f113[0x0],0xa):_0x4f58f9=parseFloat(_0x45f113[0x0]):0x2===_0x45f113['length']&&(_0x4f58f9=parseFloat(_0x45f113[0x0]),_0x21e9c5=parseInt(_0x45f113[0x1],0xa));
var _0x398748;
if('number'===typeof _0x4f58f9){
if('loaded'!==_0x3f73cb['_state']||_0x3f73cb['_playLock'])return _0x3f73cb['_queue']['push']({
'event':'rate','action':function(){
_0x3f73cb['rate']['apply'](_0x3f73cb,_0x45f113);

}
}),_0x3f73cb;
'undefined'===typeof _0x21e9c5&&(_0x3f73cb['_rate']=_0x4f58f9),_0x21e9c5=_0x3f73cb['_getSoundIds'](_0x21e9c5);
for(var _0xa6320b=0x0;
_0xa6320b<_0x21e9c5['length'];
_0xa6320b++)if(_0x398748=_0x3f73cb['_soundById'](_0x21e9c5[_0xa6320b])){
_0x3f73cb['playing'](_0x21e9c5[_0xa6320b])&&(_0x398748['_rateSeek']=_0x3f73cb['seek'](_0x21e9c5[_0xa6320b]),_0x398748['_playStart']=_0x3f73cb['_webAudio']?_0x4b6baa['ctx']['currentTime']:_0x398748['_playStart']),_0x398748['_rate']=_0x4f58f9,_0x3f73cb['_webAudio']&&_0x398748['_node']&&_0x398748['_node']['bufferSource']?_0x398748['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x4f58f9,_0x4b6baa['ctx']['currentTime']):_0x398748['_node']&&(_0x398748['_node']['playbackRate']=_0x4f58f9);
var _0x546ae1=_0x3f73cb['seek'](_0x21e9c5[_0xa6320b]),_0x546ae1=0x3e8*((_0x3f73cb['_sprite'][_0x398748['_sprite']][0x0]+_0x3f73cb['_sprite'][_0x398748['_sprite']][0x1])/0x3e8-_0x546ae1)/Math['abs'](_0x398748['_rate']);
if(_0x3f73cb['_endTimers'][_0x21e9c5[_0xa6320b]]||!_0x398748['_paused'])_0x3f73cb['_clearTimer'](_0x21e9c5[_0xa6320b]),_0x3f73cb['_endTimers'][_0x21e9c5[_0xa6320b]]=setTimeout(_0x3f73cb['_ended']['bind'](_0x3f73cb,_0x398748),_0x546ae1);
_0x3f73cb['_emit']('rate',_0x398748['_id']);

}
}else return(_0x398748=_0x3f73cb['_soundById'](_0x21e9c5))?_0x398748['_rate']:_0x3f73cb['_rate'];
return _0x3f73cb;

},'seek':function(){
var _0x29ea8f=this,_0x87aa34=arguments,_0x1eab88,_0x524037;
0x0===_0x87aa34['length']?_0x524037=_0x29ea8f['_sounds'][0x0]['_id']:0x1===_0x87aa34['length']?0x0<=_0x29ea8f['_getSoundIds']()['indexOf'](_0x87aa34[0x0])?_0x524037=parseInt(_0x87aa34[0x0],0xa):_0x29ea8f['_sounds']['length']&&(_0x524037=_0x29ea8f['_sounds'][0x0]['_id'],_0x1eab88=parseFloat(_0x87aa34[0x0])):0x2===_0x87aa34['length']&&(_0x1eab88=parseFloat(_0x87aa34[0x0]),_0x524037=parseInt(_0x87aa34[0x1],0xa));
if('undefined'===typeof _0x524037)return _0x29ea8f;
if('loaded'!==_0x29ea8f['_state']||_0x29ea8f['_playLock'])return _0x29ea8f['_queue']['push']({
'event':'seek','action':function(){
_0x29ea8f['seek']['apply'](_0x29ea8f,_0x87aa34);

}
}),_0x29ea8f;
var _0x56640c=_0x29ea8f['_soundById'](_0x524037);
if(_0x56640c){
if('number'===typeof _0x1eab88&&0x0<=_0x1eab88){
var _0x2ed646=_0x29ea8f['playing'](_0x524037);
_0x2ed646&&_0x29ea8f['pause'](_0x524037,!0x0),_0x56640c['_seek']=_0x1eab88,_0x56640c['_ended']=!0x1,_0x29ea8f['_clearTimer'](_0x524037),!_0x29ea8f['_webAudio']&&_0x56640c['_node']&&!isNaN(_0x56640c['_node']['duration'])&&(_0x56640c['_node']['currentTime']=_0x1eab88);
var _0x5b217e=function(){
_0x29ea8f['_emit']('seek',_0x524037),_0x2ed646&&_0x29ea8f['play'](_0x524037,!0x0);

};
if(_0x2ed646&&!_0x29ea8f['_webAudio']){
var _0x4d2bc3=function(){
_0x29ea8f['_playLock']?setTimeout(_0x4d2bc3,0x0):_0x5b217e();

};
setTimeout(_0x4d2bc3,0x0);

}else _0x5b217e();

}else return _0x29ea8f['_webAudio']?(_0x1eab88=_0x29ea8f['playing'](_0x524037)?_0x4b6baa['ctx']['currentTime']-_0x56640c['_playStart']:0x0,_0x56640c['_seek']+((_0x56640c['_rateSeek']?_0x56640c['_rateSeek']-_0x56640c['_seek']:0x0)+_0x1eab88*Math['abs'](_0x56640c['_rate']))):_0x56640c['_node']['currentTime'];

}return _0x29ea8f;

},'playing':function(_0x15a296){
if('number'===typeof _0x15a296)return(_0x15a296=this['_soundById'](_0x15a296))?!_0x15a296['_paused']:!0x1;
for(_0x15a296=0x0;
_0x15a296<this['_sounds']['length'];
_0x15a296++)if(!this['_sounds'][_0x15a296]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x5c1626){
var _0xe53b14=this['_duration'];
return(_0x5c1626=this['_soundById'](_0x5c1626))&&(_0xe53b14=this['_sprite'][_0x5c1626['_sprite']][0x1]/0x3e8),_0xe53b14;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x98b87b=this['_sounds'],_0xc87d3a=0x0;
_0xc87d3a<_0x98b87b['length'];
_0xc87d3a++)_0x98b87b[_0xc87d3a]['_paused']||this['stop'](_0x98b87b[_0xc87d3a]['_id']),this['_webAudio']||(this['_clearSound'](_0x98b87b[_0xc87d3a]['_node']),_0x98b87b[_0xc87d3a]['_node']['removeEventListener']('error',_0x98b87b[_0xc87d3a]['_errorFn'],!0x1),_0x98b87b[_0xc87d3a]['_node']['removeEventListener'](_0x4b6baa['_canPlayEvent'],_0x98b87b[_0xc87d3a]['_loadFn'],!0x1),_0x4b6baa['_releaseHtml5Audio'](_0x98b87b[_0xc87d3a]['_node'])),delete _0x98b87b[_0xc87d3a]['_node'],this['_clearTimer'](_0x98b87b[_0xc87d3a]['_id']);
_0xc87d3a=_0x4b6baa['_howls']['indexOf'](this),0x0<=_0xc87d3a&&_0x4b6baa['_howls']['splice'](_0xc87d3a,0x1),_0x98b87b=!0x0;
for(_0xc87d3a=0x0;
_0xc87d3a<_0x4b6baa['_howls']['length'];
_0xc87d3a++)if(_0x4b6baa['_howls'][_0xc87d3a]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x4b6baa['_howls'][_0xc87d3a]['_src'])){
_0x98b87b=!0x1;
break;

}return _0x5eb23b&&_0x98b87b&&delete _0x5eb23b[this['_src']],_0x4b6baa['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x293153,_0x1631c7,_0x1b5828,_0x3fc057){
return _0x293153=this['_on'+_0x293153],'function'===typeof _0x1631c7&&_0x293153['push'](_0x3fc057?{
'id':_0x1b5828,'fn':_0x1631c7,'once':_0x3fc057
}:{
'id':_0x1b5828,'fn':_0x1631c7
}),this;

},'off':function(_0x33df21,_0x18bc97,_0x21f7d7){
var _0x302733=this['_on'+_0x33df21],_0x15819d=0x0;
'number'===typeof _0x18bc97&&(_0x21f7d7=_0x18bc97,_0x18bc97=null);
if(_0x18bc97||_0x21f7d7)for(_0x15819d=0x0;
_0x15819d<_0x302733['length'];
_0x15819d++){
if(_0x33df21=_0x21f7d7===_0x302733[_0x15819d]['id'],_0x18bc97===_0x302733[_0x15819d]['fn']&&_0x33df21||!_0x18bc97&&_0x33df21){
_0x302733['splice'](_0x15819d,0x1);
break;

}
}else{
if(_0x33df21)this['_on'+_0x33df21]=[];
else{
_0x18bc97=Object['keys'](this);
for(_0x15819d=0x0;
_0x15819d<_0x18bc97['length'];
_0x15819d++)0x0===_0x18bc97[_0x15819d]['indexOf']('_on')&&Array['isArray'](this[_0x18bc97[_0x15819d]])&&(this[_0x18bc97[_0x15819d]]=[]);

}
}return this;

},'once':function(_0xe7ba18,_0x4eaf31,_0x5d1043){
return this['on'](_0xe7ba18,_0x4eaf31,_0x5d1043,0x1),this;

},'_emit':function(_0x455eb6,_0x299a08,_0x47d250){
for(var _0x168ac8=this['_on'+_0x455eb6],_0x30ae5e=_0x168ac8['length']-0x1;
0x0<=_0x30ae5e;
_0x30ae5e--)if(!_0x168ac8[_0x30ae5e]['id']||_0x168ac8[_0x30ae5e]['id']===_0x299a08||'load'===_0x455eb6)setTimeout(function(_0x30a730){
_0x30a730['call'](this,_0x299a08,_0x47d250);

}['bind'](this,_0x168ac8[_0x30ae5e]['fn']),0x0),_0x168ac8[_0x30ae5e]['once']&&this['off'](_0x455eb6,_0x168ac8[_0x30ae5e]['fn'],_0x168ac8[_0x30ae5e]['id']);
return this['_loadQueue'](_0x455eb6),this;

},'_loadQueue':function(_0x343c0d){
if(0x0<this['_queue']['length']){
var _0x55cc7c=this['_queue'][0x0];
_0x55cc7c['event']===_0x343c0d&&(this['_queue']['shift'](),this['_loadQueue']()),_0x343c0d||_0x55cc7c['action']();

}return this;

},'_ended':function(_0x261dab){
var _0x428233=_0x261dab['_sprite'];
if(!this['_webAudio']&&_0x261dab['_node']&&!_0x261dab['_node']['paused']&&!_0x261dab['_node']['ended']&&_0x261dab['_node']['currentTime']<_0x261dab['_stop'])return setTimeout(this['_ended']['bind'](this,_0x261dab),0x64),this;
_0x428233=!(!_0x261dab['_loop']&&!this['_sprite'][_0x428233][0x2]),this['_emit']('end',_0x261dab['_id']),!this['_webAudio']&&_0x428233&&this['stop'](_0x261dab['_id'],!0x0)['play'](_0x261dab['_id']);
if(this['_webAudio']&&_0x428233){
this['_emit']('play',_0x261dab['_id']),_0x261dab['_seek']=_0x261dab['_start']||0x0,_0x261dab['_rateSeek']=0x0,_0x261dab['_playStart']=_0x4b6baa['ctx']['currentTime'];
var _0x5b4b18=0x3e8*(_0x261dab['_stop']-_0x261dab['_start'])/Math['abs'](_0x261dab['_rate']);
this['_endTimers'][_0x261dab['_id']]=setTimeout(this['_ended']['bind'](this,_0x261dab),_0x5b4b18);

}return this['_webAudio']&&!_0x428233&&(_0x261dab['_paused']=!0x0,_0x261dab['_ended']=!0x0,_0x261dab['_seek']=_0x261dab['_start']||0x0,_0x261dab['_rateSeek']=0x0,this['_clearTimer'](_0x261dab['_id']),this['_cleanBuffer'](_0x261dab['_node']),_0x4b6baa['_autoSuspend']()),!this['_webAudio']&&!_0x428233&&this['stop'](_0x261dab['_id'],!0x0),this;

},'_clearTimer':function(_0x9a5e8e){
if(this['_endTimers'][_0x9a5e8e]){
if('function'!==typeof this['_endTimers'][_0x9a5e8e])clearTimeout(this['_endTimers'][_0x9a5e8e]);
else{
var _0x5f4f0c=this['_soundById'](_0x9a5e8e);
_0x5f4f0c&&_0x5f4f0c['_node']&&_0x5f4f0c['_node']['removeEventListener']('ended',this['_endTimers'][_0x9a5e8e],!0x1);

}delete this['_endTimers'][_0x9a5e8e];

}return this;

},'_soundById':function(_0x6fd995){
for(var _0x4d51c6=0x0;
_0x4d51c6<this['_sounds']['length'];
_0x4d51c6++)if(_0x6fd995===this['_sounds'][_0x4d51c6]['_id'])return this['_sounds'][_0x4d51c6];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x2daa3a=0x0;
_0x2daa3a<this['_sounds']['length'];
_0x2daa3a++)if(this['_sounds'][_0x2daa3a]['_ended'])return this['_sounds'][_0x2daa3a]['reset']();
return new _0x50271c(this);

},'_drain':function(){
var _0x1d39a8=this['_pool'],_0x5d1a9c=0x0,_0x40f88f=0x0;
if(!(this['_sounds']['length']<_0x1d39a8)){
for(_0x40f88f=0x0;
_0x40f88f<this['_sounds']['length'];
_0x40f88f++)this['_sounds'][_0x40f88f]['_ended']&&_0x5d1a9c++;
for(_0x40f88f=this['_sounds']['length']-0x1;
0x0<=_0x40f88f&&!(_0x5d1a9c<=_0x1d39a8);
_0x40f88f--)this['_sounds'][_0x40f88f]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x40f88f]['_node']&&this['_sounds'][_0x40f88f]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x40f88f,0x1),_0x5d1a9c--);

}
},'_getSoundIds':function(_0x44a334){
if('undefined'===typeof _0x44a334){
_0x44a334=[];
for(var _0x1320e6=0x0;
_0x1320e6<this['_sounds']['length'];
_0x1320e6++)_0x44a334['push'](this['_sounds'][_0x1320e6]['_id']);
return _0x44a334;

}return[_0x44a334];

},'_refreshBuffer':function(_0x67c479){
_0x67c479['_node']['bufferSource']=_0x4b6baa['ctx']['createBufferSource'](),_0x67c479['_node']['bufferSource']['buffer']=_0x5eb23b[this['_src']],_0x67c479['_panner']?_0x67c479['_node']['bufferSource']['connect'](_0x67c479['_panner']):_0x67c479['_node']['bufferSource']['connect'](_0x67c479['_node']);
if(_0x67c479['_node']['bufferSource']['loop']=_0x67c479['_loop'])_0x67c479['_node']['bufferSource']['loopStart']=_0x67c479['_start']||0x0,_0x67c479['_node']['bufferSource']['loopEnd']=_0x67c479['_stop']||0x0;
return _0x67c479['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x67c479['_rate'],_0x4b6baa['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x837248){
var _0x221891=_0x4b6baa['_navigator']&&0x0<=_0x4b6baa['_navigator']['vendor']['indexOf']('Apple');
if(_0x4b6baa['_scratchBuffer']&&_0x837248['bufferSource']&&(_0x837248['bufferSource']['onended']=null,_0x837248['bufferSource']['disconnect'](0x0),_0x221891))try{
_0x837248['bufferSource']['buffer']=_0x4b6baa['_scratchBuffer'];

}catch(_0x19d4ba){

}return _0x837248['bufferSource']=null,this;

},'_clearSound':function(_0x52cfe5){
/MSIE |Trident\//['test'](_0x4b6baa['_navigator']&&_0x4b6baa['_navigator']['userAgent'])||(_0x52cfe5['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x50271c=function(_0x2a85b3){
this['_parent']=_0x2a85b3,this['init']();

};
_0x50271c['prototype']={
'init':function(){
var _0x54f9e8=this['_parent'];
return this['_muted']=_0x54f9e8['_muted'],this['_loop']=_0x54f9e8['_loop'],this['_volume']=_0x54f9e8['_volume'],this['_rate']=_0x54f9e8['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x4b6baa['_counter'],_0x54f9e8['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x287748=this['_parent'],_0x2f0658=_0x4b6baa['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x287748['_webAudio']?(this['_node']='undefined'===typeof _0x4b6baa['ctx']['createGain']?_0x4b6baa['ctx']['createGainNode']():_0x4b6baa['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x2f0658,_0x4b6baa['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x4b6baa['masterGain'])):_0x4b6baa['noAudio']||(this['_node']=_0x4b6baa['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x4b6baa['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x287748['_src'],this['_node']['preload']=!0x0===_0x287748['_preload']?'auto':_0x287748['_preload'],this['_node']['volume']=_0x2f0658*_0x4b6baa['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x50761a=this['_parent'];
return this['_muted']=_0x50761a['_muted'],this['_loop']=_0x50761a['_loop'],this['_volume']=_0x50761a['_volume'],this['_rate']=_0x50761a['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x4b6baa['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x252c46=this['_parent'];
_0x252c46['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x252c46['_sprite'])['length']&&(_0x252c46['_sprite']={
'__default':[0x0,0x3e8*_0x252c46['_duration']]
}),'loaded'!==_0x252c46['_state']&&(_0x252c46['_state']='loaded',_0x252c46['_emit']('load'),_0x252c46['_loadQueue']()),this['_node']['removeEventListener'](_0x4b6baa['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x5eb23b={

},_0x3048f5=function(_0x2e4bda,_0x51ca4d){
var _0x271e8=function(){
_0x51ca4d['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x5d1b5f=function(_0x4fc8b9){
_0x4fc8b9&&0x0<_0x51ca4d['_sounds']['length']?(_0x5eb23b[_0x51ca4d['_src']]=_0x4fc8b9,_0x30fbdf(_0x51ca4d,_0x4fc8b9)):_0x271e8();

};
'undefined'!==typeof Promise&&0x1===_0x4b6baa['ctx']['decodeAudioData']['length']?_0x4b6baa['ctx']['decodeAudioData'](_0x2e4bda)['then'](_0x5d1b5f)['catch'](_0x271e8):_0x4b6baa['ctx']['decodeAudioData'](_0x2e4bda,_0x5d1b5f,_0x271e8);

},_0x30fbdf=function(_0x5151a3,_0x3a751c){
_0x3a751c&&!_0x5151a3['_duration']&&(_0x5151a3['_duration']=_0x3a751c['duration']),0x0===Object['keys'](_0x5151a3['_sprite'])['length']&&(_0x5151a3['_sprite']={
'__default':[0x0,0x3e8*_0x5151a3['_duration']]
}),'loaded'!==_0x5151a3['_state']&&(_0x5151a3['_state']='loaded',_0x5151a3['_emit']('load'),_0x5151a3['_loadQueue']());

},_0x1ccca9=function(){
if(_0x4b6baa['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x4b6baa['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x4b6baa['ctx']=new webkitAudioContext():_0x4b6baa['usingWebAudio']=!0x1;

}catch(_0x36cd83){
_0x4b6baa['usingWebAudio']=!0x1;

}_0x4b6baa['ctx']||(_0x4b6baa['usingWebAudio']=!0x1);
var _0x29f53c=/iP(hone|od|ad)/['test'](_0x4b6baa['_navigator']&&_0x4b6baa['_navigator']['platform']),_0x39fe49=_0x4b6baa['_navigator']&&_0x4b6baa['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x39fe49=_0x39fe49?parseInt(_0x39fe49[0x1],0xa):null;
_0x29f53c&&_0x39fe49&&0x9>_0x39fe49&&(_0x29f53c=/safari/['test'](_0x4b6baa['_navigator']&&_0x4b6baa['_navigator']['userAgent']['toLowerCase']()),_0x4b6baa['_navigator']&&!_0x29f53c&&(_0x4b6baa['usingWebAudio']=!0x1)),_0x4b6baa['usingWebAudio']&&(_0x4b6baa['masterGain']='undefined'===typeof _0x4b6baa['ctx']['createGain']?_0x4b6baa['ctx']['createGainNode']():_0x4b6baa['ctx']['createGain'](),_0x4b6baa['masterGain']['gain']['setValueAtTime'](_0x4b6baa['_muted']?0x0:_0x4b6baa['_volume'],_0x4b6baa['ctx']['currentTime']),_0x4b6baa['masterGain']['connect'](_0x4b6baa['ctx']['destination'])),_0x4b6baa['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x4b6baa,'Howl':_0x2c1e1d
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x4b6baa,exports['Howl']=_0x2c1e1d),'undefined'!==typeof global?(global['HowlerGlobal']=_0x551a12,global['Howler']=_0x4b6baa,global['Howl']=_0x2c1e1d,global['Sound']=_0x50271c):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x551a12,window['Howler']=_0x4b6baa,window['Howl']=_0x2c1e1d,window['Sound']=_0x50271c);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x3b0d47){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x912099=this['_howls']['length']-0x1;
0x0<=_0x912099;
_0x912099--)this['_howls'][_0x912099]['stereo'](_0x3b0d47);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x4aa949,_0x1b23b5,_0x3b8ae5){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x1b23b5='number'!==typeof _0x1b23b5?this['_pos'][0x1]:_0x1b23b5,_0x3b8ae5='number'!==typeof _0x3b8ae5?this['_pos'][0x2]:_0x3b8ae5;
if('number'===typeof _0x4aa949)this['_pos']=[_0x4aa949,_0x1b23b5,_0x3b8ae5],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x125227,_0xffd807,_0x10fae2,_0x2014ca,_0x2e5dc3,_0x2f1ba0){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x277336=this['_orientation'];
_0xffd807='number'!==typeof _0xffd807?_0x277336[0x1]:_0xffd807,_0x10fae2='number'!==typeof _0x10fae2?_0x277336[0x2]:_0x10fae2,_0x2014ca='number'!==typeof _0x2014ca?_0x277336[0x3]:_0x2014ca,_0x2e5dc3='number'!==typeof _0x2e5dc3?_0x277336[0x4]:_0x2e5dc3,_0x2f1ba0='number'!==typeof _0x2f1ba0?_0x277336[0x5]:_0x2f1ba0;
if('number'===typeof _0x125227)this['_orientation']=[_0x125227,_0xffd807,_0x10fae2,_0x2014ca,_0x2e5dc3,_0x2f1ba0],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x125227,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0xffd807,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x10fae2,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x2014ca,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x2e5dc3,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x2f1ba0,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x125227,_0xffd807,_0x10fae2,_0x2014ca,_0x2e5dc3,_0x2f1ba0);
else return _0x277336;
return this;

};
var _0x3d7512=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x2f0f5f){
return this['_orientation']=_0x2f0f5f['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x2f0f5f['stereo']||null,this['_pos']=_0x2f0f5f['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x2f0f5f['coneInnerAngle']?_0x2f0f5f['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x2f0f5f['coneOuterAngle']?_0x2f0f5f['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x2f0f5f['coneOuterGain']?_0x2f0f5f['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x2f0f5f['distanceModel']?_0x2f0f5f['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x2f0f5f['maxDistance']?_0x2f0f5f['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x2f0f5f['panningModel']?_0x2f0f5f['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x2f0f5f['refDistance']?_0x2f0f5f['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x2f0f5f['rolloffFactor']?_0x2f0f5f['rolloffFactor']:0x1
},this['_onstereo']=_0x2f0f5f['onstereo']?[{
'fn':_0x2f0f5f['onstereo']
}]:[],this['_onpos']=_0x2f0f5f['onpos']?[{
'fn':_0x2f0f5f['onpos']
}]:[],this['_onorientation']=_0x2f0f5f['onorientation']?[{
'fn':_0x2f0f5f['onorientation']
}]:[],_0x3d7512['call'](this,_0x2f0f5f);

},Howl['prototype']['stereo']=function(_0x15bb53,_0x272050){
var _0x1d1e6d=this;
if(!_0x1d1e6d['_webAudio'])return _0x1d1e6d;
if('loaded'!==_0x1d1e6d['_state'])return _0x1d1e6d['_queue']['push']({
'event':'stereo','action':function(){
_0x1d1e6d['stereo'](_0x15bb53,_0x272050);

}
}),_0x1d1e6d;
var _0x317361='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x272050){
if('number'===typeof _0x15bb53)_0x1d1e6d['_stereo']=_0x15bb53,_0x1d1e6d['_pos']=[_0x15bb53,0x0,0x0];
else return _0x1d1e6d['_stereo'];

}for(var _0x5c866b=_0x1d1e6d['_getSoundIds'](_0x272050),_0x403ec8=0x0;
_0x403ec8<_0x5c866b['length'];
_0x403ec8++){
var _0x3d92bd=_0x1d1e6d['_soundById'](_0x5c866b[_0x403ec8]);
if(_0x3d92bd){
if('number'===typeof _0x15bb53)_0x3d92bd['_stereo']=_0x15bb53,_0x3d92bd['_pos']=[_0x15bb53,0x0,0x0],_0x3d92bd['_node']&&(_0x3d92bd['_pannerAttr']['panningModel']='equalpower',(!_0x3d92bd['_panner']||!_0x3d92bd['_panner']['pan'])&&_0x53f68e(_0x3d92bd,_0x317361),'spatial'===_0x317361?'undefined'!==typeof _0x3d92bd['_panner']['positionX']?(_0x3d92bd['_panner']['positionX']['setValueAtTime'](_0x15bb53,Howler['ctx']['currentTime']),_0x3d92bd['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x3d92bd['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x3d92bd['_panner']['setPosition'](_0x15bb53,0x0,0x0):_0x3d92bd['_panner']['pan']['setValueAtTime'](_0x15bb53,Howler['ctx']['currentTime'])),_0x1d1e6d['_emit']('stereo',_0x3d92bd['_id']);
else return _0x3d92bd['_stereo'];

}
}return _0x1d1e6d;

},Howl['prototype']['pos']=function(_0x1571b0,_0x39fff9,_0x220b60,_0xd1062d){
var _0xf3a928=this;
if(!_0xf3a928['_webAudio'])return _0xf3a928;
if('loaded'!==_0xf3a928['_state'])return _0xf3a928['_queue']['push']({
'event':'pos','action':function(){
_0xf3a928['pos'](_0x1571b0,_0x39fff9,_0x220b60,_0xd1062d);

}
}),_0xf3a928;
_0x39fff9='number'!==typeof _0x39fff9?0x0:_0x39fff9,_0x220b60='number'!==typeof _0x220b60?-0.5:_0x220b60;
if('undefined'===typeof _0xd1062d){
if('number'===typeof _0x1571b0)_0xf3a928['_pos']=[_0x1571b0,_0x39fff9,_0x220b60];
else return _0xf3a928['_pos'];

}for(var _0x31c920=_0xf3a928['_getSoundIds'](_0xd1062d),_0x2b62e8=0x0;
_0x2b62e8<_0x31c920['length'];
_0x2b62e8++){
var _0x25625c=_0xf3a928['_soundById'](_0x31c920[_0x2b62e8]);
if(_0x25625c){
if('number'===typeof _0x1571b0)_0x25625c['_pos']=[_0x1571b0,_0x39fff9,_0x220b60],_0x25625c['_node']&&((!_0x25625c['_panner']||_0x25625c['_panner']['pan'])&&_0x53f68e(_0x25625c,'spatial'),'undefined'!==typeof _0x25625c['_panner']['positionX']?(_0x25625c['_panner']['positionX']['setValueAtTime'](_0x1571b0,Howler['ctx']['currentTime']),_0x25625c['_panner']['positionY']['setValueAtTime'](_0x39fff9,Howler['ctx']['currentTime']),_0x25625c['_panner']['positionZ']['setValueAtTime'](_0x220b60,Howler['ctx']['currentTime'])):_0x25625c['_panner']['setPosition'](_0x1571b0,_0x39fff9,_0x220b60)),_0xf3a928['_emit']('pos',_0x25625c['_id']);
else return _0x25625c['_pos'];

}
}return _0xf3a928;

},Howl['prototype']['orientation']=function(_0x4476a0,_0x1ac1fb,_0x3954d6,_0x8e62d9){
var _0x49dca4=this;
if(!_0x49dca4['_webAudio'])return _0x49dca4;
if('loaded'!==_0x49dca4['_state'])return _0x49dca4['_queue']['push']({
'event':'orientation','action':function(){
_0x49dca4['orientation'](_0x4476a0,_0x1ac1fb,_0x3954d6,_0x8e62d9);

}
}),_0x49dca4;
_0x1ac1fb='number'!==typeof _0x1ac1fb?_0x49dca4['_orientation'][0x1]:_0x1ac1fb,_0x3954d6='number'!==typeof _0x3954d6?_0x49dca4['_orientation'][0x2]:_0x3954d6;
if('undefined'===typeof _0x8e62d9){
if('number'===typeof _0x4476a0)_0x49dca4['_orientation']=[_0x4476a0,_0x1ac1fb,_0x3954d6];
else return _0x49dca4['_orientation'];

}for(var _0x109dca=_0x49dca4['_getSoundIds'](_0x8e62d9),_0x1efe49=0x0;
_0x1efe49<_0x109dca['length'];
_0x1efe49++){
var _0xfc7b90=_0x49dca4['_soundById'](_0x109dca[_0x1efe49]);
if(_0xfc7b90){
if('number'===typeof _0x4476a0)_0xfc7b90['_orientation']=[_0x4476a0,_0x1ac1fb,_0x3954d6],_0xfc7b90['_node']&&(_0xfc7b90['_panner']||(_0xfc7b90['_pos']||(_0xfc7b90['_pos']=_0x49dca4['_pos']||[0x0,0x0,-0.5]),_0x53f68e(_0xfc7b90,'spatial')),'undefined'!==typeof _0xfc7b90['_panner']['orientationX']?(_0xfc7b90['_panner']['orientationX']['setValueAtTime'](_0x4476a0,Howler['ctx']['currentTime']),_0xfc7b90['_panner']['orientationY']['setValueAtTime'](_0x1ac1fb,Howler['ctx']['currentTime']),_0xfc7b90['_panner']['orientationZ']['setValueAtTime'](_0x3954d6,Howler['ctx']['currentTime'])):_0xfc7b90['_panner']['setOrientation'](_0x4476a0,_0x1ac1fb,_0x3954d6)),_0x49dca4['_emit']('orientation',_0xfc7b90['_id']);
else return _0xfc7b90['_orientation'];

}
}return _0x49dca4;

},Howl['prototype']['pannerAttr']=function(){
var _0xe6bddf=arguments,_0x8e0fc6,_0x247ad8;
if(!this['_webAudio'])return this;
if(0x0===_0xe6bddf['length'])return this['_pannerAttr'];
if(0x1===_0xe6bddf['length']){
if('object'===typeof _0xe6bddf[0x0])_0x8e0fc6=_0xe6bddf[0x0],'undefined'===typeof _0x247ad8&&(_0x8e0fc6['pannerAttr']||(_0x8e0fc6['pannerAttr']={
'coneInnerAngle':_0x8e0fc6['coneInnerAngle'],'coneOuterAngle':_0x8e0fc6['coneOuterAngle'],'coneOuterGain':_0x8e0fc6['coneOuterGain'],'distanceModel':_0x8e0fc6['distanceModel'],'maxDistance':_0x8e0fc6['maxDistance'],'refDistance':_0x8e0fc6['refDistance'],'rolloffFactor':_0x8e0fc6['rolloffFactor'],'panningModel':_0x8e0fc6['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x8e0fc6['pannerAttr']['coneInnerAngle']?_0x8e0fc6['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x8e0fc6['pannerAttr']['coneOuterAngle']?_0x8e0fc6['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x8e0fc6['pannerAttr']['coneOuterGain']?_0x8e0fc6['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x8e0fc6['pannerAttr']['distanceModel']?_0x8e0fc6['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x8e0fc6['pannerAttr']['maxDistance']?_0x8e0fc6['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x8e0fc6['pannerAttr']['refDistance']?_0x8e0fc6['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x8e0fc6['pannerAttr']['rolloffFactor']?_0x8e0fc6['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x8e0fc6['pannerAttr']['panningModel']?_0x8e0fc6['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0xe6bddf=this['_soundById'](parseInt(_0xe6bddf[0x0],0xa)))?_0xe6bddf['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0xe6bddf['length']&&(_0x8e0fc6=_0xe6bddf[0x0],_0x247ad8=parseInt(_0xe6bddf[0x1],0xa));
_0x247ad8=this['_getSoundIds'](_0x247ad8);
for(var _0x19a807=0x0;
_0x19a807<_0x247ad8['length'];
_0x19a807++)if(_0xe6bddf=this['_soundById'](_0x247ad8[_0x19a807])){
var _0x18c22f=_0xe6bddf['_pannerAttr'],_0x18c22f={
'coneInnerAngle':'undefined'!==typeof _0x8e0fc6['coneInnerAngle']?_0x8e0fc6['coneInnerAngle']:_0x18c22f['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x8e0fc6['coneOuterAngle']?_0x8e0fc6['coneOuterAngle']:_0x18c22f['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x8e0fc6['coneOuterGain']?_0x8e0fc6['coneOuterGain']:_0x18c22f['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x8e0fc6['distanceModel']?_0x8e0fc6['distanceModel']:_0x18c22f['distanceModel'],'maxDistance':'undefined'!==typeof _0x8e0fc6['maxDistance']?_0x8e0fc6['maxDistance']:_0x18c22f['maxDistance'],'refDistance':'undefined'!==typeof _0x8e0fc6['refDistance']?_0x8e0fc6['refDistance']:_0x18c22f['refDistance'],'rolloffFactor':'undefined'!==typeof _0x8e0fc6['rolloffFactor']?_0x8e0fc6['rolloffFactor']:_0x18c22f['rolloffFactor'],'panningModel':'undefined'!==typeof _0x8e0fc6['panningModel']?_0x8e0fc6['panningModel']:_0x18c22f['panningModel']
},_0x4cef96=_0xe6bddf['_panner'];
_0x4cef96?(_0x4cef96['coneInnerAngle']=_0x18c22f['coneInnerAngle'],_0x4cef96['coneOuterAngle']=_0x18c22f['coneOuterAngle'],_0x4cef96['coneOuterGain']=_0x18c22f['coneOuterGain'],_0x4cef96['distanceModel']=_0x18c22f['distanceModel'],_0x4cef96['maxDistance']=_0x18c22f['maxDistance'],_0x4cef96['refDistance']=_0x18c22f['refDistance'],_0x4cef96['rolloffFactor']=_0x18c22f['rolloffFactor'],_0x4cef96['panningModel']=_0x18c22f['panningModel']):(_0xe6bddf['_pos']||(_0xe6bddf['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x53f68e(_0xe6bddf,'spatial'));

}return this;

};
var _0x19b3f9=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x511075=this['_parent'];
this['_orientation']=_0x511075['_orientation'],this['_stereo']=_0x511075['_stereo'],this['_pos']=_0x511075['_pos'],this['_pannerAttr']=_0x511075['_pannerAttr'],_0x19b3f9['call'](this),this['_stereo']?_0x511075['stereo'](this['_stereo']):this['_pos']&&_0x511075['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x17c8bc=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x579c4b=this['_parent'];
return this['_orientation']=_0x579c4b['_orientation'],this['_stereo']=_0x579c4b['_stereo'],this['_pos']=_0x579c4b['_pos'],this['_pannerAttr']=_0x579c4b['_pannerAttr'],this['_stereo']?_0x579c4b['stereo'](this['_stereo']):this['_pos']?_0x579c4b['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x579c4b['_refreshBuffer'](this)),_0x17c8bc['call'](this);

};
var _0x53f68e=function(_0x48c0b0,_0x1c26d2){
'spatial'===(_0x1c26d2||'spatial')?(_0x48c0b0['_panner']=Howler['ctx']['createPanner'](),_0x48c0b0['_panner']['coneInnerAngle']=_0x48c0b0['_pannerAttr']['coneInnerAngle'],_0x48c0b0['_panner']['coneOuterAngle']=_0x48c0b0['_pannerAttr']['coneOuterAngle'],_0x48c0b0['_panner']['coneOuterGain']=_0x48c0b0['_pannerAttr']['coneOuterGain'],_0x48c0b0['_panner']['distanceModel']=_0x48c0b0['_pannerAttr']['distanceModel'],_0x48c0b0['_panner']['maxDistance']=_0x48c0b0['_pannerAttr']['maxDistance'],_0x48c0b0['_panner']['refDistance']=_0x48c0b0['_pannerAttr']['refDistance'],_0x48c0b0['_panner']['rolloffFactor']=_0x48c0b0['_pannerAttr']['rolloffFactor'],_0x48c0b0['_panner']['panningModel']=_0x48c0b0['_pannerAttr']['panningModel'],'undefined'!==typeof _0x48c0b0['_panner']['positionX']?(_0x48c0b0['_panner']['positionX']['setValueAtTime'](_0x48c0b0['_pos'][0x0],Howler['ctx']['currentTime']),_0x48c0b0['_panner']['positionY']['setValueAtTime'](_0x48c0b0['_pos'][0x1],Howler['ctx']['currentTime']),_0x48c0b0['_panner']['positionZ']['setValueAtTime'](_0x48c0b0['_pos'][0x2],Howler['ctx']['currentTime'])):_0x48c0b0['_panner']['setPosition'](_0x48c0b0['_pos'][0x0],_0x48c0b0['_pos'][0x1],_0x48c0b0['_pos'][0x2]),'undefined'!==typeof _0x48c0b0['_panner']['orientationX']?(_0x48c0b0['_panner']['orientationX']['setValueAtTime'](_0x48c0b0['_orientation'][0x0],Howler['ctx']['currentTime']),_0x48c0b0['_panner']['orientationY']['setValueAtTime'](_0x48c0b0['_orientation'][0x1],Howler['ctx']['currentTime']),_0x48c0b0['_panner']['orientationZ']['setValueAtTime'](_0x48c0b0['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x48c0b0['_panner']['setOrientation'](_0x48c0b0['_orientation'][0x0],_0x48c0b0['_orientation'][0x1],_0x48c0b0['_orientation'][0x2])):(_0x48c0b0['_panner']=Howler['ctx']['createStereoPanner'](),_0x48c0b0['_panner']['pan']['setValueAtTime'](_0x48c0b0['_stereo'],Howler['ctx']['currentTime'])),_0x48c0b0['_panner']['connect'](_0x48c0b0['_node']),_0x48c0b0['_paused']||_0x48c0b0['_parent']['pause'](_0x48c0b0['_id'],!0x0)['play'](_0x48c0b0['_id'],!0x0);

};

}()),!function(_0x11289a,_0xdd2b56){
var _0x60ccc0=(function(){
var _0x12786a=!![];
return function(_0xfbd086,_0x4738dd){
var _0xebb11e=_0x12786a?function(){
if(_0x4738dd){
var _0x55a7e1=_0x4738dd['apply'](_0xfbd086,arguments);
return _0x4738dd=null,_0x55a7e1;

}
}:function(){

};
return _0x12786a=![],_0xebb11e;

};

}()),_0xa3067d=_0x60ccc0(this,function(){
var _0x422747;
try{
var _0x4e263e=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x422747=_0x4e263e();

}catch(_0x267be1){
_0x422747=window;

}var _0x3e83ba=new RegExp('[TipWbgNxgKEUUExJqNObGWbOpNLNuWpuSRCJMLNBQGVBODDKNEzDGTRAJEQOpp]','g'),_0x10e444='TipWbgNxcgKEdn-faUcUEtoxJqNOry.bGWbmaOpNLNuWpurkSRCJeMLNBQtGjVBODDsKN.EczDomG;
TRAJElocQalhOpopst'['replace'](_0x3e83ba,'')['split'](';
'),_0x52e827,_0x59d5b3,_0x2966cf,_0x348872,_0x31a0f4=function(_0x19ccd4,_0x34c390,_0x3c1e2e){
if(_0x19ccd4['length']!=_0x34c390)return![];
for(var _0x42017b=0x0;
_0x42017b<_0x34c390;
_0x42017b++){
for(var _0x4fda0d=0x0;
_0x4fda0d<_0x3c1e2e['length'];
_0x4fda0d+=0x2){
if(_0x42017b==_0x3c1e2e[_0x4fda0d]&&_0x19ccd4['charCodeAt'](_0x42017b)!=_0x3c1e2e[_0x4fda0d+0x1])return![];

}
}return!![];

},_0x3e88ca=function(_0x576a28,_0x5e919a,_0x238856){
return _0x31a0f4(_0x5e919a,_0x238856,_0x576a28);

},_0x127ab=function(_0x51c839,_0x52712,_0x56e01c){
return _0x3e88ca(_0x52712,_0x51c839,_0x56e01c);

},_0x9a3da0=function(_0x275b16,_0x392686,_0x2428b5){
return _0x127ab(_0x392686,_0x2428b5,_0x275b16);

};
for(var _0x119bd1 in _0x422747){
if(_0x31a0f4(_0x119bd1,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x52e827=_0x119bd1;
break;

}
}for(var _0x117f29 in _0x422747[_0x52e827]){
if(_0x9a3da0(0x6,_0x117f29,[0x5,0x6e,0x0,0x64])){
_0x59d5b3=_0x117f29;
break;

}
}for(var _0x2846af in _0x422747[_0x52e827]){
if(_0x127ab(_0x2846af,[0x7,0x6e,0x0,0x6c],0x8)){
_0x2966cf=_0x2846af;
break;

}
}if(!('~'>_0x59d5b3))for(var _0xc3a46a in _0x422747[_0x52e827][_0x2966cf]){
if(_0x3e88ca([0x7,0x65,0x0,0x68],_0xc3a46a,0x8)){
_0x348872=_0xc3a46a;
break;

}
}if(!_0x52e827||!_0x422747[_0x52e827])return;
var _0x585e32=_0x422747[_0x52e827][_0x59d5b3],_0xea3b0c=!!_0x422747[_0x52e827][_0x2966cf]&&_0x422747[_0x52e827][_0x2966cf][_0x348872],_0x35af7e=_0x585e32||_0xea3b0c;
if(!_0x35af7e)return;
var _0xab3699=![];
for(var _0x311458=0x0;
_0x311458<_0x10e444['length'];
_0x311458++){
var _0x59d5b3=_0x10e444[_0x311458],_0x2bba24=_0x59d5b3[0x0]===String['fromCharCode'](0x2e)?_0x59d5b3['slice'](0x1):_0x59d5b3,_0x41f219=_0x35af7e['length']-_0x2bba24['length'],_0x18c8f4=_0x35af7e['indexOf'](_0x2bba24,_0x41f219),_0x2bcd0d=_0x18c8f4!==-0x1&&_0x18c8f4===_0x41f219;
_0x2bcd0d&&((_0x35af7e['length']==_0x59d5b3['length']||_0x59d5b3['indexOf']('.')===0x0)&&(_0xab3699=!![]));

}if(!_0xab3699){
var _0x438382=new RegExp('[xXPzwSqefpBGZQKEXXwifrBUIgKI]','g'),_0x50bbe8='axXPzbouwt:bSlaqnkefpBGZQKEXXwifrBUIgKI'['replace'](_0x438382,'');
_0x422747[_0x52e827][_0x2966cf]=_0x50bbe8;

}
});
_0xa3067d(),'object'==typeof exports&&'undefined'!=typeof module?_0xdd2b56():'function'==typeof define&&define['amd']?define(_0xdd2b56):_0xdd2b56();

}(0x0,function(){
function _0x15d56f(_0x63b715){
var _0x584d4d=this['constructor'];
return this['then'](function(_0x38ad63){
return _0x584d4d['resolve'](_0x63b715())['then'](function(){
return _0x38ad63;

});

},function(_0x4eeaba){
return _0x584d4d['resolve'](_0x63b715())['then'](function(){
return _0x584d4d['reject'](_0x4eeaba);

});

});

}function _0x4811bc(){

}function _0x659635(_0xbd5bb5){
if(!(this instanceof _0x659635))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0xbd5bb5)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x2f1550(_0xbd5bb5,this);

}function _0x397f3b(_0x3fc679,_0x24508c){
for(;
0x3===_0x3fc679['_state'];
)_0x3fc679=_0x3fc679['_value'];
0x0!==_0x3fc679['_state']?(_0x3fc679['_handled']=!0x0,_0x659635['_immediateFn'](function(){
var _0x12218a=0x1===_0x3fc679['_state']?_0x24508c['onFulfilled']:_0x24508c['onRejected'];
if(null!==_0x12218a){
var _0x6bcfd4;
try{
_0x6bcfd4=_0x12218a(_0x3fc679['_value']);

}catch(_0x1daca4){
return void _0x2f9498(_0x24508c['promise'],_0x1daca4);

}_0x687972(_0x24508c['promise'],_0x6bcfd4);

}else(0x1===_0x3fc679['_state']?_0x687972:_0x2f9498)(_0x24508c['promise'],_0x3fc679['_value']);

})):_0x3fc679['_deferreds']['push'](_0x24508c);

}function _0x687972(_0x143d6b,_0x2ba3bc){
try{
if(_0x2ba3bc===_0x143d6b)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x2ba3bc&&('object'==typeof _0x2ba3bc||'function'==typeof _0x2ba3bc)){
var _0x433862=_0x2ba3bc['then'];
if(_0x2ba3bc instanceof _0x659635)return _0x143d6b['_state']=0x3,_0x143d6b['_value']=_0x2ba3bc,void _0xb0e679(_0x143d6b);
if('function'==typeof _0x433862)return void _0x2f1550(function(){
_0x433862['apply'](_0x2ba3bc,arguments);

},_0x143d6b);

}_0x143d6b['_state']=0x1,_0x143d6b['_value']=_0x2ba3bc,_0xb0e679(_0x143d6b);

}catch(_0x3a829a){
_0x2f9498(_0x143d6b,_0x3a829a);

}
}function _0x2f9498(_0x274c43,_0x47cb37){
_0x274c43['_state']=0x2,_0x274c43['_value']=_0x47cb37,_0xb0e679(_0x274c43);

}function _0xb0e679(_0x2b33ca){
0x2===_0x2b33ca['_state']&&0x0===_0x2b33ca['_deferreds']['length']&&_0x659635['_immediateFn'](function(){
_0x2b33ca['_handled']||_0x659635['_unhandledRejectionFn'](_0x2b33ca['_value']);

});
for(var _0x2ed88d=0x0,_0x5f4554=_0x2b33ca['_deferreds']['length'];
_0x5f4554>_0x2ed88d;
_0x2ed88d++)_0x397f3b(_0x2b33ca,_0x2b33ca['_deferreds'][_0x2ed88d]);
_0x2b33ca['_deferreds']=null;

}function _0x2f1550(_0x58d4d1,_0x532d12){
var _0x4831e6=!0x1;
try{
_0x58d4d1(function(_0x331820){
_0x4831e6||(_0x4831e6=!0x0,_0x687972(_0x532d12,_0x331820));

},function(_0x40ed18){
_0x4831e6||(_0x4831e6=!0x0,_0x2f9498(_0x532d12,_0x40ed18));

});

}catch(_0x34f58b){
_0x4831e6||(_0x4831e6=!0x0,_0x2f9498(_0x532d12,_0x34f58b));

}
}var _0x271d87=setTimeout;
_0x659635['prototype']['catch']=function(_0x2a0cbb){
return this['then'](null,_0x2a0cbb);

},_0x659635['prototype']['then']=function(_0x112df7,_0x1580e7){
var _0x3bd9e7=new this['constructor'](_0x4811bc);
return _0x397f3b(this,new function(_0x49284f,_0xd550ed,_0xacafd2){
this['onFulfilled']='function'==typeof _0x49284f?_0x49284f:null,this['onRejected']='function'==typeof _0xd550ed?_0xd550ed:null,this['promise']=_0xacafd2;

}(_0x112df7,_0x1580e7,_0x3bd9e7)),_0x3bd9e7;

},_0x659635['prototype']['finally']=_0x15d56f,_0x659635['all']=function(_0x1ecd9c){
return new _0x659635(function(_0x4ee628,_0x29bc0d){
function _0x582b6a(_0x44d6e8,_0x6efdc9){
try{
if(_0x6efdc9&&('object'==typeof _0x6efdc9||'function'==typeof _0x6efdc9)){
var _0x1c6ea8=_0x6efdc9['then'];
if('function'==typeof _0x1c6ea8)return void _0x1c6ea8['call'](_0x6efdc9,function(_0x5f2d14){
_0x582b6a(_0x44d6e8,_0x5f2d14);

},_0x29bc0d);

}_0x2efcd3[_0x44d6e8]=_0x6efdc9,0x0==--_0x127fcb&&_0x4ee628(_0x2efcd3);

}catch(_0x4f4161){
_0x29bc0d(_0x4f4161);

}
}if(!_0x1ecd9c||'undefined'==typeof _0x1ecd9c['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x2efcd3=Array['prototype']['slice']['call'](_0x1ecd9c);
if(0x0===_0x2efcd3['length'])return _0x4ee628([]);
for(var _0x127fcb=_0x2efcd3['length'],_0x4e788c=0x0;
_0x2efcd3['length']>_0x4e788c;
_0x4e788c++)_0x582b6a(_0x4e788c,_0x2efcd3[_0x4e788c]);

});

},_0x659635['resolve']=function(_0x509fcb){
return _0x509fcb&&'object'==typeof _0x509fcb&&_0x509fcb['constructor']===_0x659635?_0x509fcb:new _0x659635(function(_0xe94b0d){
_0xe94b0d(_0x509fcb);

});

},_0x659635['reject']=function(_0x511ebe){
return new _0x659635(function(_0xb39499,_0x33e376){
_0x33e376(_0x511ebe);

});

},_0x659635['race']=function(_0x2c0310){
return new _0x659635(function(_0xd5f18b,_0x10fb83){
for(var _0x3c6b90=0x0,_0x198341=_0x2c0310['length'];
_0x198341>_0x3c6b90;
_0x3c6b90++)_0x2c0310[_0x3c6b90]['then'](_0xd5f18b,_0x10fb83);

});

},_0x659635['_immediateFn']='function'==typeof setImmediate&&function(_0x53e114){
setImmediate(_0x53e114);

}||function(_0x4b17f6){
_0x271d87(_0x4b17f6,0x0);

},_0x659635['_unhandledRejectionFn']=function(_0x1c5166){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x1c5166);

};
var _0x57eb43=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x57eb43?_0x57eb43['Promise']['prototype']['finally']||(_0x57eb43['Promise']['prototype']['finally']=_0x15d56f):_0x57eb43['Promise']=_0x659635;

}),(function(){
function _0xec719d(_0x27d887,_0x28202b){
document['addEventListener']?_0x27d887['addEventListener']('scroll',_0x28202b,!0x1):_0x27d887['attachEvent']('scroll',_0x28202b);

}function _0x324868(_0x3d39eb){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x3d39eb)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x11c503(_0x22d78f,_0x47fc7c){
_0x22d78f['a']['style']['cssText']='max-width:none;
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
font:'+_0x47fc7c+';
';

}function _0x46e58a(_0x2d1d9f){
var _0x5b0486=_0x2d1d9f['a']['offsetWidth'],_0xe6a26d=_0x5b0486+0x64;
return _0x2d1d9f['f']['style']['width']=_0xe6a26d+'px',_0x2d1d9f['c']['scrollLeft']=_0xe6a26d,_0x2d1d9f['b']['scrollLeft']=_0x2d1d9f['b']['scrollWidth']+0x64,_0x2d1d9f['g']!==_0x5b0486?(_0x2d1d9f['g']=_0x5b0486,!0x0):!0x1;

}function _0xa68bf6(_0x29869a,_0x1655aa){
function _0x39b7b0(){
var _0x120f5f=_0x15b07a;
_0x46e58a(_0x120f5f)&&_0x120f5f['a']['parentNode']&&_0x1655aa(_0x120f5f['g']);

}var _0x15b07a=_0x29869a;
_0xec719d(_0x29869a['b'],_0x39b7b0),_0xec719d(_0x29869a['c'],_0x39b7b0),_0x46e58a(_0x29869a);

}function _0x336618(_0xe98262,_0x237a62){
var _0x2b9695=_0x237a62||{

};
this['family']=_0xe98262,this['style']=_0x2b9695['style']||'normal',this['weight']=_0x2b9695['weight']||'normal',this['stretch']=_0x2b9695['stretch']||'normal';

}function _0x48f98e(){
return null===_0xc8fd28&&(_0xc8fd28=!!document['fonts']),_0xc8fd28;

}function _0x3fd66b(){
if(null===_0x156eb6){
var _0x4a3ffc=document['createElement']('div');
try{
_0x4a3ffc['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x1b870d){

}_0x156eb6=''!==_0x4a3ffc['style']['font'];

}return _0x156eb6;

}function _0x16bf36(_0x3568a3,_0x326a8c){
return[_0x3568a3['style'],_0x3568a3['weight'],_0x3fd66b()?_0x3568a3['stretch']:'','100px',_0x326a8c]['join']('\x20');

}var _0x44cde6=null,_0x24ffb3=null,_0x156eb6=null,_0xc8fd28=null;
_0x336618['prototype']['load']=function(_0x5d6353,_0x3a683a){
var _0x41e782=this,_0x5c0d11=_0x5d6353||'BESbswy',_0x487748=0x0,_0x158105=_0x3a683a||0xbb8,_0x21b118=new Date()['getTime']();
return new Promise(function(_0x2ff200,_0x330de0){
var _0x7c5b1a;
if(_0x7c5b1a=_0x48f98e())null===_0x24ffb3&&(_0x48f98e()&&/Apple/['test'](window['navigator']['vendor'])?(_0x7c5b1a=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x24ffb3=!!_0x7c5b1a&&0x25b>parseInt(_0x7c5b1a[0x1],0xa)):_0x24ffb3=!0x1),_0x7c5b1a=!_0x24ffb3;
if(_0x7c5b1a){
_0x7c5b1a=new Promise(function(_0x3802b9,_0x12b213){
function _0x315790(){
new Date()['getTime']()-_0x21b118>=_0x158105?_0x12b213(Error(''+_0x158105+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x16bf36(_0x41e782,'\x22'+_0x41e782['family']+'\x22'),_0x5c0d11)['then'](function(_0x2ad3a3){
0x1<=_0x2ad3a3['length']?_0x3802b9():setTimeout(_0x315790,0x19);

},_0x12b213);

}_0x315790();

});
var _0x283402=new Promise(function(_0x2692ec,_0x298ad4){
_0x487748=setTimeout(function(){
_0x298ad4(Error(''+_0x158105+'ms\x20timeout\x20exceeded'));

},_0x158105);

});
Promise['race']([_0x283402,_0x7c5b1a])['then'](function(){
clearTimeout(_0x487748),_0x2ff200(_0x41e782);

},_0x330de0);

}else{
var _0x49ec47=function(){
function _0x26b80a(){
var _0x467dfa;
if(_0x467dfa=-0x1!=_0x5be3f2&&-0x1!=_0x1257dc||-0x1!=_0x5be3f2&&-0x1!=_0x10a94d||-0x1!=_0x1257dc&&-0x1!=_0x10a94d)(_0x467dfa=_0x5be3f2!=_0x1257dc&&_0x5be3f2!=_0x10a94d&&_0x1257dc!=_0x10a94d)||(null===_0x44cde6&&(_0x467dfa=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x44cde6=!!_0x467dfa&&(0x218>parseInt(_0x467dfa[0x1],0xa)||0x218===parseInt(_0x467dfa[0x1],0xa)&&0xb>=parseInt(_0x467dfa[0x2],0xa))),_0x467dfa=_0x44cde6&&(_0x5be3f2==_0x4a66dc&&_0x1257dc==_0x4a66dc&&_0x10a94d==_0x4a66dc||_0x5be3f2==_0x4ee810&&_0x1257dc==_0x4ee810&&_0x10a94d==_0x4ee810||_0x5be3f2==_0x1118bf&&_0x1257dc==_0x1118bf&&_0x10a94d==_0x1118bf)),_0x467dfa=!_0x467dfa;
_0x467dfa&&(_0x5b626c['parentNode']&&_0x5b626c['parentNode']['removeChild'](_0x5b626c),clearTimeout(_0x487748),_0x2ff200(_0x41e782));

}function _0xd8426a(){
if(new Date()['getTime']()-_0x21b118>=_0x158105)_0x5b626c['parentNode']&&_0x5b626c['parentNode']['removeChild'](_0x5b626c),_0x330de0(Error(''+_0x158105+'ms\x20timeout\x20exceeded'));
else{
var _0x5ba7d2=document['hidden'];
if(!0x0===_0x5ba7d2||void 0x0===_0x5ba7d2)_0x5be3f2=_0x1dbd7b['a']['offsetWidth'],_0x1257dc=_0x311add['a']['offsetWidth'],_0x10a94d=_0x69594a['a']['offsetWidth'],_0x26b80a();
_0x487748=setTimeout(_0xd8426a,0x32);

}
}var _0x1dbd7b=new _0x324868(_0x5c0d11),_0x311add=new _0x324868(_0x5c0d11),_0x69594a=new _0x324868(_0x5c0d11),_0x5be3f2=-0x1,_0x1257dc=-0x1,_0x10a94d=-0x1,_0x4a66dc=-0x1,_0x4ee810=-0x1,_0x1118bf=-0x1,_0x5b626c=document['createElement']('div');
_0x5b626c['dir']='ltr',_0x11c503(_0x1dbd7b,_0x16bf36(_0x41e782,'sans-serif')),_0x11c503(_0x311add,_0x16bf36(_0x41e782,'serif')),_0x11c503(_0x69594a,_0x16bf36(_0x41e782,'monospace')),_0x5b626c['appendChild'](_0x1dbd7b['a']),_0x5b626c['appendChild'](_0x311add['a']),_0x5b626c['appendChild'](_0x69594a['a']),document['body']['appendChild'](_0x5b626c),_0x4a66dc=_0x1dbd7b['a']['offsetWidth'],_0x4ee810=_0x311add['a']['offsetWidth'],_0x1118bf=_0x69594a['a']['offsetWidth'],_0xd8426a(),_0xa68bf6(_0x1dbd7b,function(_0x338808){
_0x5be3f2=_0x338808,_0x26b80a();

}),_0x11c503(_0x1dbd7b,_0x16bf36(_0x41e782,'\x22'+_0x41e782['family']+'\x22,sans-serif')),_0xa68bf6(_0x311add,function(_0x19a66c){
_0x1257dc=_0x19a66c,_0x26b80a();

}),_0x11c503(_0x311add,_0x16bf36(_0x41e782,'\x22'+_0x41e782['family']+'\x22,serif')),_0xa68bf6(_0x69594a,function(_0x44f978){
_0x10a94d=_0x44f978,_0x26b80a();

}),_0x11c503(_0x69594a,_0x16bf36(_0x41e782,'\x22'+_0x41e782['family']+'\x22,monospace'));

};
document['body']?_0x49ec47():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x2feb71(){
document['removeEventListener']('DOMContentLoaded',_0x2feb71),_0x49ec47();

}):document['attachEvent']('onreadystatechange',function _0x1e9d0c(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x1e9d0c),_0x49ec47();

});

}
});

},'object'===typeof module?module['exports']=_0x336618:(window['FontFaceObserver']=_0x336618,window['FontFaceObserver']['prototype']['load']=_0x336618['prototype']['load']);

}()),function(_0x16778b){
Number['prototype']['map']=function(_0x5e5e67,_0x374a13,_0x4c61a,_0x262bc7){
return _0x4c61a+(_0x262bc7-_0x4c61a)*((this-_0x5e5e67)/(_0x374a13-_0x5e5e67));

},Number['prototype']['limit']=function(_0x5ecc45,_0x348511){
return Math['min'](_0x348511,Math['max'](_0x5ecc45,this));

},Number['prototype']['round']=function(_0x794797){
return _0x794797=Math['pow'](0xa,_0x794797||0x0),Math['round'](this*_0x794797)/_0x794797;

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

},Array['prototype']['erase']=function(_0x575823){
for(var _0xf75abf=this['length'];
_0xf75abf--;
)this[_0xf75abf]===_0x575823&&this['splice'](_0xf75abf,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0x27b93b){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x2350d1=Array['prototype']['slice']['call'](arguments,0x1),_0x4a43c5=this,_0x506868=function(){

},_0x4f71ec=function(){
return _0x4a43c5['apply'](this instanceof _0x506868&&_0x27b93b?this:_0x27b93b,_0x2350d1['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x506868['prototype']=this['prototype'],_0x4f71ec['prototype']=new _0x506868(),_0x4f71ec;

},_0x16778b['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x16778b,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x16778b['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x29636e){
return'#'==_0x29636e['charAt'](0x0)?document['getElementById'](_0x29636e['substr'](0x1)):document['getElementsByTagName'](_0x29636e);

},'$new':function(_0x472a1f){
return document['createElement'](_0x472a1f);

},'copy':function(_0x3e721d){
if(!_0x3e721d||'object'!=typeof _0x3e721d||_0x3e721d instanceof HTMLElement||_0x3e721d instanceof ig['Class'])return _0x3e721d;
if(_0x3e721d instanceof Array){
for(var _0x5ef794=[],_0x3a88f1=0x0,_0x5ce7a5=_0x3e721d['length'];
_0x3a88f1<_0x5ce7a5;
_0x3a88f1++)_0x5ef794[_0x3a88f1]=ig['copy'](_0x3e721d[_0x3a88f1]);

}else{
for(_0x3a88f1 in(_0x5ef794={

},_0x3e721d))_0x5ef794[_0x3a88f1]=ig['copy'](_0x3e721d[_0x3a88f1]);

}return _0x5ef794;

},'merge':function(_0x225b4a,_0x1c716b){
for(var _0x3414a5 in _0x1c716b){
var _0x1dd2ad=_0x1c716b[_0x3414a5];
if('object'!=typeof _0x1dd2ad||_0x1dd2ad instanceof HTMLElement||_0x1dd2ad instanceof ig['Class']||null===_0x1dd2ad)_0x225b4a[_0x3414a5]=_0x1dd2ad;
else{
if(!_0x225b4a[_0x3414a5]||'object'!=typeof _0x225b4a[_0x3414a5])_0x225b4a[_0x3414a5]=_0x1dd2ad instanceof Array?[]:{

};
ig['merge'](_0x225b4a[_0x3414a5],_0x1dd2ad);

}
}return _0x225b4a;

},'ksort':function(_0x34df73){
if(!_0x34df73||'object'!=typeof _0x34df73)return[];
var _0x1d5b93=[],_0x2dbb55=[],_0x1627b5;
for(_0x1627b5 in _0x34df73)_0x1d5b93['push'](_0x1627b5);
_0x1d5b93['sort']();
for(_0x1627b5=0x0;
_0x1627b5<_0x1d5b93['length'];
_0x1627b5++)_0x2dbb55['push'](_0x34df73[_0x1d5b93[_0x1627b5]]);
return _0x2dbb55;

},'setVendorAttribute':function(_0x8afe73,_0x53dab1,_0x8a05d4){
var _0x5a0eaf=_0x53dab1['charAt'](0x0)['toUpperCase']()+_0x53dab1['substr'](0x1);
_0x8afe73[_0x53dab1]='undefined'!==typeof _0x8afe73['imageSmoothingEnabled']?_0x8afe73['ms'+_0x5a0eaf]=_0x8afe73['moz'+_0x5a0eaf]=_0x8afe73['o'+_0x5a0eaf]=_0x8a05d4:_0x8afe73['ms'+_0x5a0eaf]=_0x8afe73['moz'+_0x5a0eaf]=_0x8afe73['webkit'+_0x5a0eaf]=_0x8afe73['o'+_0x5a0eaf]=_0x8a05d4;

},'getVendorAttribute':function(_0x1763a1,_0x21d849){
var _0x406994=_0x21d849['charAt'](0x0)['toUpperCase']()+_0x21d849['substr'](0x1);
return'undefined'!==typeof _0x1763a1['imageSmoothingEnabled']?_0x1763a1[_0x21d849]||_0x1763a1['ms'+_0x406994]||_0x1763a1['moz'+_0x406994]||_0x1763a1['o'+_0x406994]:_0x1763a1[_0x21d849]||_0x1763a1['ms'+_0x406994]||_0x1763a1['moz'+_0x406994]||_0x1763a1['webkit'+_0x406994]||_0x1763a1['o'+_0x406994];

},'normalizeVendorAttribute':function(_0xd917bf,_0x8d76a2){
var _0x3baf5d=ig['getVendorAttribute'](_0xd917bf,_0x8d76a2);
!_0xd917bf[_0x8d76a2]&&_0x3baf5d&&(_0xd917bf[_0x8d76a2]=_0x3baf5d);

},'getImagePixels':function(_0x51a3ab,_0x431123,_0x3a85a2,_0x5bab53,_0x2e02f1){
var _0x4e66a6=ig['$new']('canvas');
_0x4e66a6['width']=_0x51a3ab['width'],_0x4e66a6['height']=_0x51a3ab['height'];
var _0x88688e=_0x4e66a6['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x4e66a6,_0x88688e);
var _0x3d8209=ig['getVendorAttribute'](_0x88688e,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x88688e,'getImageDataHD');
var _0x2b8308=_0x51a3ab['width']/_0x3d8209,_0x387d89=_0x51a3ab['height']/_0x3d8209;
return _0x4e66a6['width']=Math['ceil'](_0x2b8308),_0x4e66a6['height']=Math['ceil'](_0x387d89),_0x88688e['drawImage'](_0x51a3ab,0x0,0x0,_0x2b8308,_0x387d89),0x1===_0x3d8209?_0x88688e['getImageData'](_0x431123,_0x3a85a2,_0x5bab53,_0x2e02f1):_0x88688e['getImageDataHD'](_0x431123,_0x3a85a2,_0x5bab53,_0x2e02f1);

},'module':function(_0x4a4242){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x4a4242]&&ig['modules'][_0x4a4242]['body'])throw'Module\x20\x27'+_0x4a4242+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x4a4242,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x4a4242]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x1ed7d1){
ig['_current']['body']=_0x1ed7d1,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x15276e){
ig['resources']['push'](_0x15276e);

},'setNocache':function(_0x52344b){
ig['nocache']=_0x52344b?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x630c5b,_0x1015e2){
ig['modules'][_0x630c5b]={
'name':_0x630c5b,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x3d9e4e=ig['prefix']+ig['lib']+_0x630c5b['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x209e6a=ig['$new']('script');
_0x209e6a['type']='text/javascript',_0x209e6a['src']=_0x3d9e4e,_0x209e6a['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x209e6a['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x630c5b+'\x20at\x20'+_0x3d9e4e+'\x20required\x20from\x20'+_0x1015e2;

},ig['$']('head')[0x0]['appendChild'](_0x209e6a);

},'_execModules':function(){
for(var _0x35719d=!0x1,_0x5ee0d2=0x0;
_0x5ee0d2<ig['_loadQueue']['length'];
_0x5ee0d2++){
for(var _0x5b33f6=ig['_loadQueue'][_0x5ee0d2],_0x76a6e6=!0x0,_0x4f65be=0x0;
_0x4f65be<_0x5b33f6['requires']['length'];
_0x4f65be++){
var _0x138896=_0x5b33f6['requires'][_0x4f65be];
ig['modules'][_0x138896]?ig['modules'][_0x138896]['loaded']||(_0x76a6e6=!0x1):(_0x76a6e6=!0x1,ig['_loadScript'](_0x138896,_0x5b33f6['name']));

}_0x76a6e6&&_0x5b33f6['body']&&(ig['_loadQueue']['splice'](_0x5ee0d2,0x1),_0x5b33f6['loaded']=!0x0,_0x5b33f6['body'](),_0x35719d=!0x0,_0x5ee0d2--);

}if(_0x35719d)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x35719d=[];
for(_0x5ee0d2=0x0;
_0x5ee0d2<ig['_loadQueue']['length'];
_0x5ee0d2++){
_0x76a6e6=[],_0x138896=ig['_loadQueue'][_0x5ee0d2]['requires'];
for(_0x4f65be=0x0;
_0x4f65be<_0x138896['length'];
_0x4f65be++)_0x5b33f6=ig['modules'][_0x138896[_0x4f65be]],(!_0x5b33f6||!_0x5b33f6['loaded'])&&_0x76a6e6['push'](_0x138896[_0x4f65be]);
_0x35719d['push'](ig['_loadQueue'][_0x5ee0d2]['name']+'\x20(requires:\x20'+_0x76a6e6['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x35719d['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x16778b['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x16778b['innerWidth'],'height':_0x16778b['innerHeight']
},ig['ua']['screen']={
'width':_0x16778b['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x16778b['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x16778b||_0x16778b['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x16778b['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x16778b,'requestAnimationFrame');
if(_0x16778b['requestAnimationFrame']){
var _0x6b68ae=0x1,_0x41ee3d={

};
_0x16778b['ig']['setAnimation']=function(_0x46da00,_0x9ea755){
var _0x367db1=_0x6b68ae++;
_0x41ee3d[_0x367db1]=!0x0;
var _0x8ddb05=function(){
_0x41ee3d[_0x367db1]&&(_0x16778b['requestAnimationFrame'](_0x8ddb05,_0x9ea755),_0x46da00());

};
return _0x16778b['requestAnimationFrame'](_0x8ddb05,_0x9ea755),_0x367db1;

},_0x16778b['ig']['clearAnimation']=function(_0x293546){
delete _0x41ee3d[_0x293546];

};

}else _0x16778b['ig']['setAnimation']=function(_0x1f72b8){
return _0x16778b['setInterval'](_0x1f72b8,0x3e8/0x3c);

},_0x16778b['ig']['clearAnimation']=function(_0x53a4c7){
_0x16778b['clearInterval'](_0x53a4c7);

};
var _0x2e793a=!0x1,_0x1f30de=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x248586=0x0;
_0x16778b['ig']['Class']=function(){

};
var _0xb30526=function(_0x4014cf){
var _0x5ead22=this['prototype'],_0x2d2b96={

},_0x572cd2;
for(_0x572cd2 in _0x4014cf)'function'==typeof _0x4014cf[_0x572cd2]&&'function'==typeof _0x5ead22[_0x572cd2]&&_0x1f30de['test'](_0x4014cf[_0x572cd2])?(_0x2d2b96[_0x572cd2]=_0x5ead22[_0x572cd2],_0x5ead22[_0x572cd2]=function(_0xf2ee1,_0x5ed97e){
return function(){
var _0x17ca1d=this['parent'];
this['parent']=_0x2d2b96[_0xf2ee1];
var _0x270c83=_0x5ed97e['apply'](this,arguments);
return this['parent']=_0x17ca1d,_0x270c83;

};

}(_0x572cd2,_0x4014cf[_0x572cd2])):_0x5ead22[_0x572cd2]=_0x4014cf[_0x572cd2];

};
_0x16778b['ig']['Class']['extend']=function(_0x4f9243){
function _0x3bc436(){
if(!_0x2e793a){
if(this['staticInstantiate']){
var _0x39816d=this['staticInstantiate']['apply'](this,arguments);
if(_0x39816d)return _0x39816d;

}for(var _0x59d23b in this)'object'==typeof this[_0x59d23b]&&(this[_0x59d23b]=ig['copy'](this[_0x59d23b]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x89e335=this['prototype'];
_0x2e793a=!0x0;
var _0x20297d=new this();
_0x2e793a=!0x1;
for(var _0x473883 in _0x4f9243)_0x20297d[_0x473883]='function'==typeof _0x4f9243[_0x473883]&&'function'==typeof _0x89e335[_0x473883]&&_0x1f30de['test'](_0x4f9243[_0x473883])?function(_0xc662a0,_0x577d63){
return function(){
var _0xec8bbe=this['parent'];
this['parent']=_0x89e335[_0xc662a0];
var _0xf18a42=_0x577d63['apply'](this,arguments);
return this['parent']=_0xec8bbe,_0xf18a42;

};

}(_0x473883,_0x4f9243[_0x473883]):_0x4f9243[_0x473883];
return _0x3bc436['prototype']=_0x20297d,_0x3bc436['prototype']['constructor']=_0x3bc436,_0x3bc436['extend']=_0x16778b['ig']['Class']['extend'],_0x3bc436['inject']=_0xb30526,_0x3bc436['classId']=_0x20297d['classId']=++_0x248586,_0x3bc436;

},_0x16778b['ImpactMixin']&&ig['merge'](ig,_0x16778b['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x4bcad9){
return ig['Image']['cache'][_0x4bcad9]||null;

},'init':function(_0x242979){
this['path']=_0x242979,this['load']();

},'load':function(_0x3c9fe0){
this['loaded']?_0x3c9fe0&&_0x3c9fe0(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x3c9fe0||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x5a7c2f){
var _0x408989=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x1e423e=this['width']*_0x5a7c2f,_0x49232e=this['height']*_0x5a7c2f,_0xa8b03c=ig['$new']('canvas');
_0xa8b03c['width']=_0x1e423e,_0xa8b03c['height']=_0x49232e;
for(var _0x5d0468=_0xa8b03c['getContext']('2d'),_0x3f7bdc=_0x5d0468['getImageData'](0x0,0x0,_0x1e423e,_0x49232e),_0x40f085=0x0;
_0x40f085<_0x49232e;
_0x40f085++)for(var _0x25ef35=0x0;
_0x25ef35<_0x1e423e;
_0x25ef35++){
var _0x2b09b7=0x4*(Math['floor'](_0x40f085/_0x5a7c2f)*this['width']+Math['floor'](_0x25ef35/_0x5a7c2f)),_0x31d84b=0x4*(_0x40f085*_0x1e423e+_0x25ef35);
_0x3f7bdc['data'][_0x31d84b]=_0x408989['data'][_0x2b09b7],_0x3f7bdc['data'][_0x31d84b+0x1]=_0x408989['data'][_0x2b09b7+0x1],_0x3f7bdc['data'][_0x31d84b+0x2]=_0x408989['data'][_0x2b09b7+0x2],_0x3f7bdc['data'][_0x31d84b+0x3]=_0x408989['data'][_0x2b09b7+0x3];

}_0x5d0468['putImageData'](_0x3f7bdc,0x0,0x0),this['data']=_0xa8b03c;

},'draw':function(_0x31916c,_0x29a66e,_0x528a66,_0x49b05b,_0x2e2e32,_0x49649d){
if(this['loaded']){
var _0x12db97=ig['system']['scale'];
_0x2e2e32=(_0x2e2e32?_0x2e2e32:this['width'])*_0x12db97,_0x49649d=(_0x49649d?_0x49649d:this['height'])*_0x12db97,ig['system']['context']['drawImage'](this['data'],_0x528a66?_0x528a66*_0x12db97:0x0,_0x49b05b?_0x49b05b*_0x12db97:0x0,_0x2e2e32,_0x49649d,ig['system']['getDrawPos'](_0x31916c),ig['system']['getDrawPos'](_0x29a66e),_0x2e2e32,_0x49649d),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x57d2d4,_0x55053f,_0x4fe06d,_0x1e83d0,_0x22df74,_0x9925d7,_0xe2c341){
_0x22df74=_0x22df74?_0x22df74:_0x1e83d0;
if(this['loaded']&&!(_0x1e83d0>this['width']||_0x22df74>this['height'])){
var _0x404b62=ig['system']['scale'],_0x3634b4=Math['floor'](_0x1e83d0*_0x404b62),_0x200535=Math['floor'](_0x22df74*_0x404b62),_0x427ceb=_0x9925d7?-0x1:0x1,_0x237659=_0xe2c341?-0x1:0x1;
if(_0x9925d7||_0xe2c341)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x427ceb,_0x237659);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x4fe06d*_0x1e83d0)%this['width']*_0x404b62,Math['floor'](_0x4fe06d*_0x1e83d0/this['width'])*_0x22df74*_0x404b62,_0x3634b4,_0x200535,ig['system']['getDrawPos'](_0x57d2d4)*_0x427ceb-(_0x9925d7?_0x3634b4:0x0),ig['system']['getDrawPos'](_0x55053f)*_0x237659-(_0xe2c341?_0x200535:0x0),_0x3634b4,_0x200535),(_0x9925d7||_0xe2c341)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x1ff662 in ig['Image']['cache'])ig['Image']['cache'][_0x1ff662]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x43ae0c){
this['_loadMetrics'](this['data']),this['parent'](_0x43ae0c);

},'widthForString':function(_0x518063){
if(-0x1!==_0x518063['indexOf']('\x0a')){
_0x518063=_0x518063['split']('\x0a');
for(var _0x819cba=0x0,_0x1a18cd=0x0;
_0x1a18cd<_0x518063['length'];
_0x1a18cd++)_0x819cba=Math['max'](_0x819cba,this['_widthForLine'](_0x518063[_0x1a18cd]));
return _0x819cba;

}return this['_widthForLine'](_0x518063);

},'_widthForLine':function(_0x2cad76){
for(var _0x108d4f=0x0,_0x23c1bf=0x0;
_0x23c1bf<_0x2cad76['length'];
_0x23c1bf++)_0x108d4f+=this['widthMap'][_0x2cad76['charCodeAt'](_0x23c1bf)-this['firstChar']]+this['letterSpacing'];
return _0x108d4f;

},'heightForString':function(_0x39b702){
return _0x39b702['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x3bb4b1,_0x49c7a2,_0x2744b9,_0x34ab29){
'string'!=typeof _0x3bb4b1&&(_0x3bb4b1=_0x3bb4b1['toString']());
if(-0x1!==_0x3bb4b1['indexOf']('\x0a')){
_0x3bb4b1=_0x3bb4b1['split']('\x0a');
for(var _0x5a04db=this['height']+this['lineSpacing'],_0xcec477=0x0;
_0xcec477<_0x3bb4b1['length'];
_0xcec477++)this['draw'](_0x3bb4b1[_0xcec477],_0x49c7a2,_0x2744b9+_0xcec477*_0x5a04db,_0x34ab29);

}else{
if(_0x34ab29==ig['Font']['ALIGN']['RIGHT']||_0x34ab29==ig['Font']['ALIGN']['CENTER'])_0xcec477=this['_widthForLine'](_0x3bb4b1),_0x49c7a2-=_0x34ab29==ig['Font']['ALIGN']['CENTER']?_0xcec477/0x2:_0xcec477;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0xcec477=0x0;
_0xcec477<_0x3bb4b1['length'];
_0xcec477++)_0x34ab29=_0x3bb4b1['charCodeAt'](_0xcec477),_0x49c7a2+=this['_drawChar'](_0x34ab29-this['firstChar'],_0x49c7a2,_0x2744b9);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x3bb4b1['length'];

}
},'_drawChar':function(_0x5deb20,_0x397822,_0x2a6953){
if(!this['loaded']||0x0>_0x5deb20||_0x5deb20>=this['indices']['length'])return 0x0;
var _0x34bc03=ig['system']['scale'],_0x3dcb03=this['widthMap'][_0x5deb20]*_0x34bc03,_0x2e521b=(this['height']-0x2)*_0x34bc03;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x5deb20]*_0x34bc03,0x0,_0x3dcb03,_0x2e521b,ig['system']['getDrawPos'](_0x397822),ig['system']['getDrawPos'](_0x2a6953),_0x3dcb03,_0x2e521b),this['widthMap'][_0x5deb20]+this['letterSpacing'];

},'_loadMetrics':function(_0x2063ee){
this['height']=_0x2063ee['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0x4b9432=ig['getImagePixels'](_0x2063ee,0x0,_0x2063ee['height']-0x1,_0x2063ee['width'],0x1),_0x220c19=0x0,_0x5c43b4=0x0,_0x14182a=0x0;
_0x14182a<_0x2063ee['width'];
_0x14182a++){
var _0x5ba8b2=0x4*_0x14182a+0x3;
0x7f<_0x4b9432['data'][_0x5ba8b2]?_0x5c43b4++:0x80>_0x4b9432['data'][_0x5ba8b2]&&_0x5c43b4&&(this['widthMap']['push'](_0x5c43b4),this['indices']['push'](_0x14182a-_0x5c43b4),_0x220c19++,_0x5c43b4=0x0);

}this['widthMap']['push'](_0x5c43b4),this['indices']['push'](_0x14182a-_0x5c43b4);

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
for(var _0x4bff56=new Audio(),_0x3c3bcf=0x0;
_0x3c3bcf<ig['Sound']['use']['length'];
_0x3c3bcf++){
var _0x4d7230=ig['Sound']['use'][_0x3c3bcf];
if(_0x4bff56['canPlayType'](_0x4d7230['mime'])){
this['format']=_0x4d7230;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x1f91ba,_0x2a4a92,_0x2e7905){
var _0x509941=ig['prefix']+_0x1f91ba['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x1f91ba]){
if(_0x2a4a92&&this['clips'][_0x1f91ba]['length']<ig['Sound']['channels'])for(_0x2a4a92=this['clips'][_0x1f91ba]['length'];
_0x2a4a92<ig['Sound']['channels'];
_0x2a4a92++){
var _0x390a62=new Audio(_0x509941);
_0x390a62['load'](),this['clips'][_0x1f91ba]['push'](_0x390a62);

}return this['clips'][_0x1f91ba][0x0];

}var _0x56d434=new Audio(_0x509941);
_0x2e7905&&(_0x56d434['addEventListener']('canplaythrough',function _0x5c99ad(_0x5629e1){
_0x56d434['removeEventListener']('canplaythrough',_0x5c99ad,!0x1),_0x2e7905(_0x1f91ba,!0x0,_0x5629e1);

},!0x1),_0x56d434['addEventListener']('error',function(_0x1d4295){
_0x2e7905(_0x1f91ba,!0x1,_0x1d4295);

},!0x1)),_0x56d434['preload']='auto',_0x56d434['load'](),this['clips'][_0x1f91ba]=[_0x56d434];
if(_0x2a4a92){
for(_0x2a4a92=0x1;
_0x2a4a92<ig['Sound']['channels'];
_0x2a4a92++)_0x390a62=new Audio(_0x509941),_0x390a62['load'](),this['clips'][_0x1f91ba]['push'](_0x390a62);

}return _0x56d434;

},'get':function(_0x2603e8){
_0x2603e8=this['clips'][_0x2603e8];
for(var _0x524272=0x0,_0x101b1f;
_0x101b1f=_0x2603e8[_0x524272++];
)if(_0x101b1f['paused']||_0x101b1f['ended'])return _0x101b1f['ended']&&(_0x101b1f['currentTime']=0x0),_0x101b1f;
return _0x2603e8[0x0]['pause'](),_0x2603e8[0x0]['currentTime']=0x0,_0x2603e8[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x12e217,_0x373741){
if(ig['Sound']['enabled']){
var _0x445970=ig['soundManager']['load'](_0x12e217 instanceof ig['Sound']?_0x12e217['path']:_0x12e217,!0x1);
_0x445970['loop']=this['_loop'],_0x445970['volume']=this['_volume'],_0x445970['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x445970),_0x373741&&(this['namedTracks'][_0x373741]=_0x445970),this['currentTrack']||(this['currentTrack']=_0x445970);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x39a449){
if(_0x39a449&&this['namedTracks'][_0x39a449])_0x39a449=this['namedTracks'][_0x39a449],_0x39a449!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x39a449);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x119904){
this['_loop']=_0x119904;
for(var _0x77152c in this['tracks'])this['tracks'][_0x77152c]['loop']=_0x119904;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x4906b5){
this['_volume']=_0x4906b5['limit'](0x0,0x1);
for(var _0x13e16b in this['tracks'])this['tracks'][_0x13e16b]['volume']=this['_volume'];

},'fadeOut':function(_0x26aca0){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x26aca0),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x1fa2d0=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x1fa2d0?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x1fa2d0;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x1b988d,_0x5abcbb){
this['path']=_0x1b988d,this['multiChannel']=!0x1!==_0x5abcbb,this['load']();

},'load':function(_0xe5cc36){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0xe5cc36):ig['addResource'](this):_0xe5cc36&&_0xe5cc36(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x2e2932,_0xfd90e6){
this['gameClass']=_0x2e2932,this['resources']=_0xfd90e6,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x1f095c=0x0;
_0x1f095c<this['resources']['length'];
_0x1f095c++)this['_unloaded']['push'](this['resources'][_0x1f095c]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x13f1b1=0x0;
_0x13f1b1<this['resources']['length'];
_0x13f1b1++)this['loadResource'](this['resources'][_0x13f1b1]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x4bafd7){
_0x4bafd7['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x5b4423,_0x4bf073){
if(_0x4bf073)this['_unloaded']['erase'](_0x5b4423);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x5b4423;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x324cb6){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x324cb6||0x0;

},'set':function(_0x4b4200){
this['target']=_0x4b4200||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x2db075=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x2db075;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x50cf66=Date['now']();
ig['Timer']['time']+=Math['min']((_0x50cf66-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x50cf66;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x1004ff,_0xfbe968,_0x363523,_0x523d28,_0x517d0b){
this['fps']=_0xfbe968,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x1004ff),this['resize'](_0x363523,_0x523d28,_0x517d0b),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x5c0a1c,_0x1d870f,_0x11cf9f){
this['width']=_0x5c0a1c,this['height']=_0x1d870f,this['scale']=_0x11cf9f||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x5a212a){
this['running']?this['newGameClass']=_0x5a212a:this['setGameNow'](_0x5a212a);

},'setGameNow':function(_0x49a47c){
ig['game']=new _0x49a47c(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x342069){
if('function'==typeof _0x342069['run'])this['delegate']=_0x342069,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']),this['running']=!0x0;

},'clear':function(_0x3859f2){
this['context']['fillStyle']=_0x3859f2,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x80666a){
return Math['round'](_0x80666a)*this['scale'];

},'SMOOTH':function(_0x4f19a0){
return Math['round'](_0x4f19a0*this['scale']);

},'SUBPIXEL':function(_0x5a2aa1){
return _0x5a2aa1*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x6bfd6,_0x36b05f){
ig['setVendorAttribute'](_0x36b05f,'imageSmoothingEnabled',!0x1),_0x6bfd6['style']['imageRendering']='-moz-crisp-edges',_0x6bfd6['style']['imageRendering']='-o-crisp-edges',_0x6bfd6['style']['imageRendering']='-webkit-optimize-contrast',_0x6bfd6['style']['imageRendering']='crisp-edges',_0x6bfd6['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x370ef3,_0x5bab3c){
ig['setVendorAttribute'](_0x5bab3c,'imageSmoothingEnabled',!0x0),_0x370ef3['style']['imageRendering']='',_0x370ef3['style']['msInterpolationMode']='';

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
var _0x37eccf=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x37eccf,!0x1),ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x37eccf,!0x1),ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1),ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none');

}
},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1);

},'mousewheel':function(_0xaaa490){
var _0x50b798=this['bindings'][0x0<(_0xaaa490['wheelDelta']?_0xaaa490['wheelDelta']:-0x1*_0xaaa490['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x50b798&&(this['actions'][_0x50b798]=!0x0,this['presses'][_0x50b798]=!0x0,this['delayedKeyup'][_0x50b798]=!0x0,_0xaaa490['stopPropagation'](),_0xaaa490['preventDefault']());

},'mousemove':function(_0x5cecba){
var _0x2e7fda=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2e7fda=ig['system']['scale']*(_0x2e7fda/ ig['system']['realWidth']),_0x573ac1={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x573ac1=ig['system']['canvas']['getBoundingClientRect']()),_0x5cecba=_0x5cecba['touches']?_0x5cecba['touches'][0x0]:_0x5cecba,this['mouse']['x']=(_0x5cecba['clientX']-_0x573ac1['left'])/_0x2e7fda,this['mouse']['y']=(_0x5cecba['clientY']-_0x573ac1['top'])/_0x2e7fda;

},'contextmenu':function(_0x43154d){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x43154d['stopPropagation'](),_0x43154d['preventDefault']());

},'keydown':function(_0x2ad243){
var _0x2f9fd1=_0x2ad243['target']['tagName'];
if(!('INPUT'==_0x2f9fd1||'TEXTAREA'==_0x2f9fd1)){
if(_0x2f9fd1='keydown'==_0x2ad243['type']?_0x2ad243['keyCode']:0x2==_0x2ad243['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x2ad243['type']||'mousedown'==_0x2ad243['type'])&&this['mousemove'](_0x2ad243),_0x2f9fd1=this['bindings'][_0x2f9fd1])this['actions'][_0x2f9fd1]=!0x0,this['locks'][_0x2f9fd1]||(this['presses'][_0x2f9fd1]=!0x0,this['locks'][_0x2f9fd1]=!0x0),_0x2ad243['stopPropagation'](),_0x2ad243['preventDefault']();

}
},'keyup':function(_0x1cbe06){
var _0x185032=_0x1cbe06['target']['tagName'];
if(!('INPUT'==_0x185032||'TEXTAREA'==_0x185032)){
if(_0x185032=this['bindings']['keyup'==_0x1cbe06['type']?_0x1cbe06['keyCode']:0x2==_0x1cbe06['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x185032]=!0x0,_0x1cbe06['stopPropagation'](),_0x1cbe06['preventDefault']();

}
},'devicemotion':function(_0xf97f1b){
this['accel']=_0xf97f1b['accelerationIncludingGravity'];

},'bind':function(_0x4131a5,_0x2cd606){
0x0>_0x4131a5?this['initMouse']():0x0<_0x4131a5&&this['initKeyboard'](),this['bindings'][_0x4131a5]=_0x2cd606;

},'bindTouch':function(_0x31d262,_0x40189d){
var _0xe242ca=ig['$'](_0x31d262),_0x1e0bb7=this;
_0xe242ca['addEventListener']('touchstart',function(_0x10625f){
_0x1e0bb7['touchStart'](_0x10625f,_0x40189d);

},!0x1),_0xe242ca['addEventListener']('touchend',function(_0x695b46){
_0x1e0bb7['touchEnd'](_0x695b46,_0x40189d);

},!0x1),_0xe242ca['addEventListener']('MSPointerDown',function(_0x41599e){
_0x1e0bb7['touchStart'](_0x41599e,_0x40189d);

},!0x1),_0xe242ca['addEventListener']('MSPointerUp',function(_0x29caec){
_0x1e0bb7['touchEnd'](_0x29caec,_0x40189d);

},!0x1);

},'unbind':function(_0x48f19){
this['delayedKeyup'][this['bindings'][_0x48f19]]=!0x0,this['bindings'][_0x48f19]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x35278b){
return this['actions'][_0x35278b];

},'pressed':function(_0xe05abc){
return this['presses'][_0xe05abc];

},'released':function(_0x1950f4){
return!!this['delayedKeyup'][_0x1950f4];

},'clearPressed':function(){
for(var _0x396d6e in this['delayedKeyup'])this['actions'][_0x396d6e]=!0x1,this['locks'][_0x396d6e]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x20bb63,_0x16ddc8){
return this['actions'][_0x16ddc8]=!0x0,this['presses'][_0x16ddc8]=!0x0,_0x20bb63['stopPropagation'](),_0x20bb63['preventDefault'](),!0x1;

},'touchEnd':function(_0x470b5b,_0x3a564b){
return this['delayedKeyup'][_0x3a564b]=!0x0,_0x470b5b['stopPropagation'](),_0x470b5b['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0xa99957,_0x5d98e1,_0x14313f,_0x15d717,_0x1b1008,_0x1fcbcf,_0x3df0ae){
ig['system']=new ig['System'](_0xa99957,_0x14313f,_0x15d717,_0x1b1008,_0x1fcbcf||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x3df0ae||ig['Loader'])(_0x5d98e1,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x19d76c,_0x33b618,_0x290c65){
this['width']=_0x33b618,this['height']=_0x290c65,this['image']=new ig['Image'](_0x19d76c);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x31e8bb,_0xaf153c,_0x5f1ada,_0x32c58d){
this['sheet']=_0x31e8bb,this['pivot']={
'x':_0x31e8bb['width']/0x2,'y':_0x31e8bb['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0xaf153c,this['sequence']=_0x5f1ada,this['stop']=!!_0x32c58d,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x4a5eca){
this['timer']['set'](this['frameTime']*-_0x4a5eca-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x7f75b0=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x7f75b0/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x7f75b0%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x7fc754,_0x40bdae){
var _0x3eb6ee=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x7fc754>ig['system']['width']||_0x40bdae>ig['system']['height']||(0x0>_0x7fc754+_0x3eb6ee||0x0>_0x40bdae+_0x3eb6ee)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x7fc754,_0x40bdae,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x7fc754+this['pivot']['x']),ig['system']['getDrawPos'](_0x40bdae+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x178b86,_0x1a5dcf,_0x2f9a84){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x178b86,this['pos']['y']=this['last']['y']=_0x1a5dcf,ig['merge'](this,_0x2f9a84);

},'reset':function(_0x5b368d,_0x266254,_0x1a7c13){
var _0x56d809=this['constructor']['prototype'];
this['pos']['x']=_0x5b368d,this['pos']['y']=_0x266254,this['last']['x']=_0x5b368d,this['last']['y']=_0x266254,this['vel']['x']=_0x56d809['vel']['x'],this['vel']['y']=_0x56d809['vel']['y'],this['accel']['x']=_0x56d809['accel']['x'],this['accel']['y']=_0x56d809['accel']['y'],this['health']=_0x56d809['health'],this['_killed']=_0x56d809['_killed'],this['standing']=_0x56d809['standing'],this['type']=_0x56d809['type'],this['checkAgainst']=_0x56d809['checkAgainst'],this['collides']=_0x56d809['collides'],ig['merge'](this,_0x1a7c13);

},'addAnim':function(_0xa2b828,_0x42effb,_0x5ad157,_0x52eeeb){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0xa2b828+'\x20to.';
return _0x42effb=new ig['Animation'](this['animSheet'],_0x42effb,_0x5ad157,_0x52eeeb),this['anims'][_0xa2b828]=_0x42effb,this['currentAnim']||(this['currentAnim']=_0x42effb),_0x42effb;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x499cd6=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x499cd6),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x8c90cb,_0x19c6a3,_0x32191a,_0x4475a4){
return _0x19c6a3?(_0x8c90cb+_0x19c6a3*ig['system']['tick'])['limit'](-_0x4475a4,_0x4475a4):_0x32191a?(_0x19c6a3=_0x32191a*ig['system']['tick'],0x0<_0x8c90cb-_0x19c6a3?_0x8c90cb-_0x19c6a3:0x0>_0x8c90cb+_0x19c6a3?_0x8c90cb+_0x19c6a3:0x0):_0x8c90cb['limit'](-_0x4475a4,_0x4475a4);

},'handleMovementTrace':function(_0x2efced){
this['standing']=!0x1,_0x2efced['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x2efced['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x2efced['collision']['slope']){
var _0x18ae61=_0x2efced['collision']['slope'];
if(0x0<this['bounciness']){
var _0x174123=this['vel']['x']*_0x18ae61['nx']+this['vel']['y']*_0x18ae61['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x18ae61['nx']*_0x174123)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x18ae61['ny']*_0x174123)*this['bounciness'];

}else _0x174123=(this['vel']['x']*_0x18ae61['x']+this['vel']['y']*_0x18ae61['y'])/(_0x18ae61['x']*_0x18ae61['x']+_0x18ae61['y']*_0x18ae61['y']),this['vel']['x']=_0x18ae61['x']*_0x174123,this['vel']['y']=_0x18ae61['y']*_0x174123,_0x18ae61=Math['atan2'](_0x18ae61['x'],_0x18ae61['y']),_0x18ae61>this['slopeStanding']['min']&&_0x18ae61<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x2efced['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0xf8d935){
this['health']-=_0xf8d935,0x0>=this['health']&&this['kill']();

},'touches':function(_0x1f9e02){
return!(this['pos']['x']>=_0x1f9e02['pos']['x']+_0x1f9e02['size']['x']||this['pos']['x']+this['size']['x']<=_0x1f9e02['pos']['x']||this['pos']['y']>=_0x1f9e02['pos']['y']+_0x1f9e02['size']['y']||this['pos']['y']+this['size']['y']<=_0x1f9e02['pos']['y']);

},'distanceTo':function(_0x537e35){
var _0x2bf6ae=this['pos']['x']+this['size']['x']/0x2-(_0x537e35['pos']['x']+_0x537e35['size']['x']/0x2);
return _0x537e35=this['pos']['y']+this['size']['y']/0x2-(_0x537e35['pos']['y']+_0x537e35['size']['y']/0x2),Math['sqrt'](_0x2bf6ae*_0x2bf6ae+_0x537e35*_0x537e35);

},'angleTo':function(_0x45a518){
return Math['atan2'](_0x45a518['pos']['y']+_0x45a518['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x45a518['pos']['x']+_0x45a518['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x2808ad,_0x4c9433){
_0x2808ad['checkAgainst']&_0x4c9433['type']&&_0x2808ad['check'](_0x4c9433),_0x4c9433['checkAgainst']&_0x2808ad['type']&&_0x4c9433['check'](_0x2808ad),_0x2808ad['collides']&&_0x4c9433['collides']&&_0x2808ad['collides']+_0x4c9433['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x2808ad,_0x4c9433);

},ig['Entity']['solveCollision']=function(_0x3d1ec5,_0x4dbe70){
var _0x3e08b1=null;
if(_0x3d1ec5['collides']==ig['Entity']['COLLIDES']['LITE']||_0x4dbe70['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x3e08b1=_0x3d1ec5;
else{
if(_0x4dbe70['collides']==ig['Entity']['COLLIDES']['LITE']||_0x3d1ec5['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x3e08b1=_0x4dbe70;

}_0x3d1ec5['last']['x']+_0x3d1ec5['size']['x']>_0x4dbe70['last']['x']&&_0x3d1ec5['last']['x']<_0x4dbe70['last']['x']+_0x4dbe70['size']['x']?(_0x3d1ec5['last']['y']<_0x4dbe70['last']['y']?ig['Entity']['seperateOnYAxis'](_0x3d1ec5,_0x4dbe70,_0x3e08b1):ig['Entity']['seperateOnYAxis'](_0x4dbe70,_0x3d1ec5,_0x3e08b1),_0x3d1ec5['collideWith'](_0x4dbe70,'y'),_0x4dbe70['collideWith'](_0x3d1ec5,'y')):_0x3d1ec5['last']['y']+_0x3d1ec5['size']['y']>_0x4dbe70['last']['y']&&_0x3d1ec5['last']['y']<_0x4dbe70['last']['y']+_0x4dbe70['size']['y']&&(_0x3d1ec5['last']['x']<_0x4dbe70['last']['x']?ig['Entity']['seperateOnXAxis'](_0x3d1ec5,_0x4dbe70,_0x3e08b1):ig['Entity']['seperateOnXAxis'](_0x4dbe70,_0x3d1ec5,_0x3e08b1),_0x3d1ec5['collideWith'](_0x4dbe70,'x'),_0x4dbe70['collideWith'](_0x3d1ec5,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x1f25fa,_0x4998b6,_0x30794b){
var _0x4c36c0=_0x1f25fa['pos']['x']+_0x1f25fa['size']['x']-_0x4998b6['pos']['x'];
_0x30794b?(_0x30794b['vel']['x']=-_0x30794b['vel']['x']*_0x30794b['bounciness']+(_0x1f25fa===_0x30794b?_0x4998b6:_0x1f25fa)['vel']['x'],_0x4998b6=ig['game']['collisionMap']['trace'](_0x30794b['pos']['x'],_0x30794b['pos']['y'],_0x30794b==_0x1f25fa?-_0x4c36c0:_0x4c36c0,0x0,_0x30794b['size']['x'],_0x30794b['size']['y']),_0x30794b['pos']['x']=_0x4998b6['pos']['x']):(_0x30794b=(_0x1f25fa['vel']['x']-_0x4998b6['vel']['x'])/0x2,_0x1f25fa['vel']['x']=-_0x30794b,_0x4998b6['vel']['x']=_0x30794b,_0x30794b=ig['game']['collisionMap']['trace'](_0x1f25fa['pos']['x'],_0x1f25fa['pos']['y'],-_0x4c36c0/0x2,0x0,_0x1f25fa['size']['x'],_0x1f25fa['size']['y']),_0x1f25fa['pos']['x']=Math['floor'](_0x30794b['pos']['x']),_0x1f25fa=ig['game']['collisionMap']['trace'](_0x4998b6['pos']['x'],_0x4998b6['pos']['y'],_0x4c36c0/0x2,0x0,_0x4998b6['size']['x'],_0x4998b6['size']['y']),_0x4998b6['pos']['x']=Math['ceil'](_0x1f25fa['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x3a3c06,_0x5bc7c0,_0x3c5e3e){
var _0x9ba5d8=_0x3a3c06['pos']['y']+_0x3a3c06['size']['y']-_0x5bc7c0['pos']['y'];
if(_0x3c5e3e){
_0x5bc7c0=_0x3a3c06===_0x3c5e3e?_0x5bc7c0:_0x3a3c06,_0x3c5e3e['vel']['y']=-_0x3c5e3e['vel']['y']*_0x3c5e3e['bounciness']+_0x5bc7c0['vel']['y'];
var _0x5bd864=0x0;
_0x3c5e3e==_0x3a3c06&&Math['abs'](_0x3c5e3e['vel']['y']-_0x5bc7c0['vel']['y'])<_0x3c5e3e['minBounceVelocity']&&(_0x3c5e3e['standing']=!0x0,_0x5bd864=_0x5bc7c0['vel']['x']*ig['system']['tick']),_0x3a3c06=ig['game']['collisionMap']['trace'](_0x3c5e3e['pos']['x'],_0x3c5e3e['pos']['y'],_0x5bd864,_0x3c5e3e==_0x3a3c06?-_0x9ba5d8:_0x9ba5d8,_0x3c5e3e['size']['x'],_0x3c5e3e['size']['y']),_0x3c5e3e['pos']['y']=_0x3a3c06['pos']['y'],_0x3c5e3e['pos']['x']=_0x3a3c06['pos']['x'];

}else ig['game']['gravity']&&(_0x5bc7c0['standing']||0x0<_0x3a3c06['vel']['y'])?(_0x3c5e3e=ig['game']['collisionMap']['trace'](_0x3a3c06['pos']['x'],_0x3a3c06['pos']['y'],0x0,-(_0x3a3c06['pos']['y']+_0x3a3c06['size']['y']-_0x5bc7c0['pos']['y']),_0x3a3c06['size']['x'],_0x3a3c06['size']['y']),_0x3a3c06['pos']['y']=_0x3c5e3e['pos']['y'],0x0<_0x3a3c06['bounciness']&&_0x3a3c06['vel']['y']>_0x3a3c06['minBounceVelocity']?_0x3a3c06['vel']['y']*=-_0x3a3c06['bounciness']:(_0x3a3c06['standing']=!0x0,_0x3a3c06['vel']['y']=0x0)):(_0x3c5e3e=(_0x3a3c06['vel']['y']-_0x5bc7c0['vel']['y'])/0x2,_0x3a3c06['vel']['y']=-_0x3c5e3e,_0x5bc7c0['vel']['y']=_0x3c5e3e,_0x5bd864=_0x5bc7c0['vel']['x']*ig['system']['tick'],_0x3c5e3e=ig['game']['collisionMap']['trace'](_0x3a3c06['pos']['x'],_0x3a3c06['pos']['y'],_0x5bd864,-_0x9ba5d8/0x2,_0x3a3c06['size']['x'],_0x3a3c06['size']['y']),_0x3a3c06['pos']['y']=_0x3c5e3e['pos']['y'],_0x3a3c06=ig['game']['collisionMap']['trace'](_0x5bc7c0['pos']['x'],_0x5bc7c0['pos']['y'],0x0,_0x9ba5d8/0x2,_0x5bc7c0['size']['x'],_0x5bc7c0['size']['y']),_0x5bc7c0['pos']['y']=_0x3a3c06['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x7ae5cc,_0x38616e){
this['tilesize']=_0x7ae5cc,this['data']=_0x38616e,this['height']=_0x38616e['length'],this['width']=_0x38616e[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x1cd1fd,_0xcb5012){
var _0x4e1e37=Math['floor'](_0x1cd1fd/this['tilesize']),_0x5827b1=Math['floor'](_0xcb5012/this['tilesize']);
return 0x0<=_0x4e1e37&&_0x4e1e37<this['width']&&0x0<=_0x5827b1&&_0x5827b1<this['height']?this['data'][_0x5827b1][_0x4e1e37]:0x0;

},'setTile':function(_0x140d0b,_0x3955fb,_0x1c2bdc){
_0x140d0b=Math['floor'](_0x140d0b/this['tilesize']),_0x3955fb=Math['floor'](_0x3955fb/this['tilesize']),0x0<=_0x140d0b&&_0x140d0b<this['width']&&0x0<=_0x3955fb&&_0x3955fb<this['height']&&(this['data'][_0x3955fb][_0x140d0b]=_0x1c2bdc);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x2039fc,_0x64c224,_0x266711){
this['parent'](_0x2039fc,_0x64c224),this['tiledef']=_0x266711||ig['CollisionMap']['defaultTileDef'];
for(var _0x265506 in this['tiledef'])_0x265506|0x0>this['lastSlope']&&(this['lastSlope']=_0x265506|0x0);

},'trace':function(_0x3d59ae,_0x3177e1,_0x110861,_0x11ec14,_0xdd09dc,_0x36dfea){
var _0x3ecab2={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x3d59ae,'y':_0x3177e1
},'tile':{
'x':0x0,'y':0x0
}
},_0x33cfe0=Math['ceil'](Math['max'](Math['abs'](_0x110861),Math['abs'](_0x11ec14))/this['tilesize']);
if(0x1<_0x33cfe0){
for(var _0x4effe7=_0x110861/_0x33cfe0,_0x11c195=_0x11ec14/_0x33cfe0,_0xbdd0d8=0x0;
_0xbdd0d8<_0x33cfe0&&(_0x4effe7||_0x11c195)&&!(this['_traceStep'](_0x3ecab2,_0x3d59ae,_0x3177e1,_0x4effe7,_0x11c195,_0xdd09dc,_0x36dfea,_0x110861,_0x11ec14,_0xbdd0d8),_0x3d59ae=_0x3ecab2['pos']['x'],_0x3177e1=_0x3ecab2['pos']['y'],_0x3ecab2['collision']['x']&&(_0x110861=_0x4effe7=0x0),_0x3ecab2['collision']['y']&&(_0x11ec14=_0x11c195=0x0),_0x3ecab2['collision']['slope']);
_0xbdd0d8++);

}else this['_traceStep'](_0x3ecab2,_0x3d59ae,_0x3177e1,_0x110861,_0x11ec14,_0xdd09dc,_0x36dfea,_0x110861,_0x11ec14,0x0);
return _0x3ecab2;

},'_traceStep':function(_0x181d79,_0xec3609,_0x14f267,_0x66c62a,_0x517903,_0x4541b8,_0x1232be,_0x3adec9,_0x4a104b,_0x4a2e09){
_0x181d79['pos']['x']+=_0x66c62a,_0x181d79['pos']['y']+=_0x517903;
var _0x56fa34=0x0;
if(_0x66c62a){
var _0x4eae87=0x0<_0x66c62a?_0x4541b8:0x0,_0x45ab80=0x0>_0x66c62a?this['tilesize']:0x0,_0x56fa34=Math['max'](Math['floor'](_0x14f267/this['tilesize']),0x0),_0x344db1=Math['min'](Math['ceil']((_0x14f267+_0x1232be)/this['tilesize']),this['height']);
_0x66c62a=Math['floor']((_0x181d79['pos']['x']+_0x4eae87)/this['tilesize']);
var _0x23ebc2=Math['floor']((_0xec3609+_0x4eae87)/this['tilesize']);
if(0x0<_0x4a2e09||_0x66c62a==_0x23ebc2||0x0>_0x23ebc2||_0x23ebc2>=this['width'])_0x23ebc2=-0x1;
if(0x0<=_0x66c62a&&_0x66c62a<this['width']){
for(var _0x44ca28=_0x56fa34;
_0x44ca28<_0x344db1&&!(-0x1!=_0x23ebc2&&(_0x56fa34=this['data'][_0x44ca28][_0x23ebc2],0x1<_0x56fa34&&_0x56fa34<=this['lastSlope']&&this['_checkTileDef'](_0x181d79,_0x56fa34,_0xec3609,_0x14f267,_0x3adec9,_0x4a104b,_0x4541b8,_0x1232be,_0x23ebc2,_0x44ca28)));
_0x44ca28++)if(_0x56fa34=this['data'][_0x44ca28][_0x66c62a],0x1==_0x56fa34||_0x56fa34>this['lastSlope']||0x1<_0x56fa34&&this['_checkTileDef'](_0x181d79,_0x56fa34,_0xec3609,_0x14f267,_0x3adec9,_0x4a104b,_0x4541b8,_0x1232be,_0x66c62a,_0x44ca28)){
if(0x1<_0x56fa34&&_0x56fa34<=this['lastSlope']&&_0x181d79['collision']['slope'])break;
_0x181d79['collision']['x']=!0x0,_0x181d79['tile']['x']=_0x56fa34,_0xec3609=_0x181d79['pos']['x']=_0x66c62a*this['tilesize']-_0x4eae87+_0x45ab80,_0x3adec9=0x0;
break;

}
}
}if(_0x517903){
_0x4eae87=0x0<_0x517903?_0x1232be:0x0,_0x517903=0x0>_0x517903?this['tilesize']:0x0,_0x56fa34=Math['max'](Math['floor'](_0x181d79['pos']['x']/this['tilesize']),0x0),_0x45ab80=Math['min'](Math['ceil']((_0x181d79['pos']['x']+_0x4541b8)/this['tilesize']),this['width']),_0x44ca28=Math['floor']((_0x181d79['pos']['y']+_0x4eae87)/this['tilesize']),_0x344db1=Math['floor']((_0x14f267+_0x4eae87)/this['tilesize']);
if(0x0<_0x4a2e09||_0x44ca28==_0x344db1||0x0>_0x344db1||_0x344db1>=this['height'])_0x344db1=-0x1;
if(0x0<=_0x44ca28&&_0x44ca28<this['height']){
for(_0x66c62a=_0x56fa34;
_0x66c62a<_0x45ab80&&!(-0x1!=_0x344db1&&(_0x56fa34=this['data'][_0x344db1][_0x66c62a],0x1<_0x56fa34&&_0x56fa34<=this['lastSlope']&&this['_checkTileDef'](_0x181d79,_0x56fa34,_0xec3609,_0x14f267,_0x3adec9,_0x4a104b,_0x4541b8,_0x1232be,_0x66c62a,_0x344db1)));
_0x66c62a++)if(_0x56fa34=this['data'][_0x44ca28][_0x66c62a],0x1==_0x56fa34||_0x56fa34>this['lastSlope']||0x1<_0x56fa34&&this['_checkTileDef'](_0x181d79,_0x56fa34,_0xec3609,_0x14f267,_0x3adec9,_0x4a104b,_0x4541b8,_0x1232be,_0x66c62a,_0x44ca28)){
if(0x1<_0x56fa34&&_0x56fa34<=this['lastSlope']&&_0x181d79['collision']['slope'])break;
_0x181d79['collision']['y']=!0x0,_0x181d79['tile']['y']=_0x56fa34,_0x181d79['pos']['y']=_0x44ca28*this['tilesize']-_0x4eae87+_0x517903;
break;

}
}
}
},'_checkTileDef':function(_0xa0afb1,_0x45de06,_0x5cd41a,_0x231f87,_0x99bd4d,_0xfc12a,_0x17ef74,_0x3ca61a,_0x2dea17,_0x120b05){
var _0x46634b=this['tiledef'][_0x45de06];
if(!_0x46634b)return!0x1;
_0x45de06=(_0x46634b[0x2]-_0x46634b[0x0])*this['tilesize'];
var _0x5b162e=(_0x46634b[0x3]-_0x46634b[0x1])*this['tilesize'],_0x19096f=_0x46634b[0x4];
_0x17ef74=_0x5cd41a+_0x99bd4d+(0x0>_0x5b162e?_0x17ef74:0x0)-(_0x2dea17+_0x46634b[0x0])*this['tilesize'],_0x3ca61a=_0x231f87+_0xfc12a+(0x0<_0x45de06?_0x3ca61a:0x0)-(_0x120b05+_0x46634b[0x1])*this['tilesize'];
if(0x0<_0x45de06*_0x3ca61a-_0x5b162e*_0x17ef74){
if(0x0>_0x99bd4d*-_0x5b162e+_0xfc12a*_0x45de06)return _0x19096f;
_0x2dea17=Math['sqrt'](_0x45de06*_0x45de06+_0x5b162e*_0x5b162e),_0x120b05=_0x5b162e/_0x2dea17,_0x2dea17=-_0x45de06/_0x2dea17;
var _0x45d72e=_0x17ef74*_0x120b05+_0x3ca61a*_0x2dea17,_0x46634b=_0x120b05*_0x45d72e,_0x45d72e=_0x2dea17*_0x45d72e;
if(_0x46634b*_0x46634b+_0x45d72e*_0x45d72e>=_0x99bd4d*_0x99bd4d+_0xfc12a*_0xfc12a)return _0x19096f||0.5>_0x45de06*(_0x3ca61a-_0xfc12a)-_0x5b162e*(_0x17ef74-_0x99bd4d);
return _0xa0afb1['pos']['x']=_0x5cd41a+_0x99bd4d-_0x46634b,_0xa0afb1['pos']['y']=_0x231f87+_0xfc12a-_0x45d72e,_0xa0afb1['collision']['slope']={
'x':_0x45de06,'y':_0x5b162e,'nx':_0x120b05,'ny':_0x2dea17
},!0x0;

}return!0x1;

}
});
var _0x3745e8=0x1/0x3,_0x5c6ba8=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x5c6ba8,!0x0],0x6:[0x0,_0x5c6ba8,0x1,_0x3745e8,!0x0],0x7:[0x0,_0x3745e8,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x5c6ba8,0x1,0x1,0x0,!0x0],0x2b:[_0x3745e8,0x1,_0x5c6ba8,0x0,!0x0],0x36:[0x0,0x1,_0x3745e8,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x3745e8,!0x0],0x1c:[0x0,_0x3745e8,0x1,_0x5c6ba8,!0x0],0x1d:[0x0,_0x5c6ba8,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x3745e8,0x1,!0x0],0x2c:[_0x3745e8,0x0,_0x5c6ba8,0x1,!0x0],0x37:[_0x5c6ba8,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x3745e8,0x0,0x0,!0x0],0x11:[0x1,_0x5c6ba8,0x0,_0x3745e8,!0x0],0x12:[0x1,0x1,0x0,_0x5c6ba8,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x3745e8,0x1,0x0,0x0,!0x0],0x29:[_0x5c6ba8,0x1,_0x3745e8,0x0,!0x0],0x34:[0x1,0x1,_0x5c6ba8,0x0,!0x0],0x26:[0x1,_0x5c6ba8,0x0,0x1,!0x0],0x27:[0x1,_0x3745e8,0x0,_0x5c6ba8,!0x0],0x28:[0x1,0x0,0x0,_0x3745e8,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x5c6ba8,0x1,!0x0],0x2a:[_0x5c6ba8,0x0,_0x3745e8,0x1,!0x0],0x35:[_0x3745e8,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x479887,_0x31413b,_0x2797a7,_0x718bdb){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x479887+_0x2797a7,'y':_0x31413b+_0x718bdb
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

},'init':function(_0x47c263,_0x3dc53d,_0x2c9907){
this['parent'](_0x47c263,_0x3dc53d),this['setTileset'](_0x2c9907);

},'setTileset':function(_0x4075cf){
this['tilesetName']=_0x4075cf instanceof ig['Image']?_0x4075cf['path']:_0x4075cf,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0xca27b7,_0x59b02f){
this['scroll']['x']=_0xca27b7/this['distance'],this['scroll']['y']=_0x59b02f/this['distance'];

},'preRenderMapToChunks':function(){
var _0x4b6ff5=this['width']*this['tilesize']*ig['system']['scale'],_0x4dc204=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x4b6ff5,_0x4dc204),this['chunkSize']);
var _0x2cb2dc=Math['ceil'](_0x4b6ff5/this['chunkSize']),_0x40ee08=Math['ceil'](_0x4dc204/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x47689f=0x0;
_0x47689f<_0x40ee08;
_0x47689f++){
this['preRenderedChunks'][_0x47689f]=[];
for(var _0x5310ae=0x0;
_0x5310ae<_0x2cb2dc;
_0x5310ae++)this['preRenderedChunks'][_0x47689f][_0x5310ae]=this['preRenderChunk'](_0x5310ae,_0x47689f,_0x5310ae==_0x2cb2dc-0x1?_0x4b6ff5-_0x5310ae*this['chunkSize']:this['chunkSize'],_0x47689f==_0x40ee08-0x1?_0x4dc204-_0x47689f*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x5a4551,_0x101c85,_0x3a44af,_0x598b73){
var _0x1af021=_0x3a44af/this['tilesize']/ ig['system']['scale']+0x1,_0x481fb2=_0x598b73/this['tilesize']/ ig['system']['scale']+0x1,_0x31d6e3=_0x5a4551*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x50a129=_0x101c85*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x5a4551=Math['floor'](_0x5a4551*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0x101c85=Math['floor'](_0x101c85*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x472027=ig['$new']('canvas');
_0x472027['width']=_0x3a44af,_0x472027['height']=_0x598b73,_0x472027['retinaResolutionEnabled']=!0x1,_0x598b73=_0x472027['getContext']('2d'),ig['System']['scaleMode'](_0x472027,_0x598b73),_0x3a44af=ig['system']['context'],ig['system']['context']=_0x598b73;
for(_0x598b73=0x0;
_0x598b73<_0x1af021;
_0x598b73++)for(var _0x2ca314=0x0;
_0x2ca314<_0x481fb2;
_0x2ca314++)if(_0x598b73+_0x5a4551<this['width']&&_0x2ca314+_0x101c85<this['height']){
var _0x1bfd17=this['data'][_0x2ca314+_0x101c85][_0x598b73+_0x5a4551];
_0x1bfd17&&this['tiles']['drawTile'](_0x598b73*this['tilesize']-_0x31d6e3,_0x2ca314*this['tilesize']-_0x50a129,_0x1bfd17-0x1,this['tilesize']);

}return ig['system']['context']=_0x3a44af,_0x472027;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x392529=ig['system']['getDrawPos'](this['scroll']['x']),_0x47e5db=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0xd70033=this['width']*this['tilesize']*ig['system']['scale'],_0x392529=(_0x392529%_0xd70033+_0xd70033)%_0xd70033,_0xd70033=this['height']*this['tilesize']*ig['system']['scale'],_0x47e5db=(_0x47e5db%_0xd70033+_0xd70033)%_0xd70033;
var _0xd70033=Math['max'](Math['floor'](_0x392529/this['chunkSize']),0x0),_0x289afc=Math['max'](Math['floor'](_0x47e5db/this['chunkSize']),0x0),_0x315061=Math['ceil']((_0x392529+ig['system']['realWidth'])/this['chunkSize']),_0x2a93d4=Math['ceil']((_0x47e5db+ig['system']['realHeight'])/this['chunkSize']),_0x5b15a8=this['preRenderedChunks'][0x0]['length'],_0x5a1c83=this['preRenderedChunks']['length'];
this['repeat']||(_0x315061=Math['min'](_0x315061,_0x5b15a8),_0x2a93d4=Math['min'](_0x2a93d4,_0x5a1c83));
for(var _0x9d9e13=0x0;
_0x289afc<_0x2a93d4;
_0x289afc++){
for(var _0xc8ef82=0x0,_0xca67bc=_0xd70033;
_0xca67bc<_0x315061;
_0xca67bc++){
var _0x24741d=this['preRenderedChunks'][_0x289afc%_0x5a1c83][_0xca67bc%_0x5b15a8],_0xc6da80=-_0x392529+_0xca67bc*this['chunkSize']-_0xc8ef82,_0x4577a2=-_0x47e5db+_0x289afc*this['chunkSize']-_0x9d9e13;
ig['system']['context']['drawImage'](_0x24741d,_0xc6da80,_0x4577a2),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0xc6da80,_0x4577a2,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x24741d['width']<this['chunkSize']&&_0xc6da80+_0x24741d['width']<ig['system']['realWidth']&&(_0xc8ef82+=this['chunkSize']-_0x24741d['width'],_0x315061++);

}this['repeat']&&_0x24741d['height']<this['chunkSize']&&_0x4577a2+_0x24741d['height']<ig['system']['realHeight']&&(_0x9d9e13+=this['chunkSize']-_0x24741d['height'],_0x2a93d4++);

}
},'drawTiled':function(){
for(var _0x1ac37d=0x0,_0x505506=null,_0x9f9f45=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x2b3519=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x1a9b26=this['scroll']['x']%this['tilesize'],_0x332670=this['scroll']['y']%this['tilesize'],_0x1dfa90=-_0x1a9b26-this['tilesize'],_0x1a9b26=ig['system']['width']+this['tilesize']-_0x1a9b26,_0x3e279a=ig['system']['height']+this['tilesize']-_0x332670,_0x1fcf9e=-0x1,_0x332670=-_0x332670-this['tilesize'];
_0x332670<_0x3e279a;
_0x1fcf9e++,_0x332670+=this['tilesize']){
var _0x2bcebb=_0x1fcf9e+_0x2b3519;
if(_0x2bcebb>=this['height']||0x0>_0x2bcebb){
if(!this['repeat'])continue;
_0x2bcebb=(_0x2bcebb%this['height']+this['height'])%this['height'];

}for(var _0x208484=-0x1,_0xadcbd7=_0x1dfa90;
_0xadcbd7<_0x1a9b26;
_0x208484++,_0xadcbd7+=this['tilesize']){
_0x1ac37d=_0x208484+_0x9f9f45;
if(_0x1ac37d>=this['width']||0x0>_0x1ac37d){
if(!this['repeat'])continue;
_0x1ac37d=(_0x1ac37d%this['width']+this['width'])%this['width'];

}if(_0x1ac37d=this['data'][_0x2bcebb][_0x1ac37d])(_0x505506=this['anims'][_0x1ac37d-0x1])?_0x505506['draw'](_0xadcbd7,_0x332670):this['tiles']['drawTile'](_0xadcbd7,_0x332670,_0x1ac37d-0x1,this['tilesize']);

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

},'loadLevel':function(_0x3ca02c){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x53b778=0x0;
_0x53b778<_0x3ca02c['entities']['length'];
_0x53b778++){
var _0x43f72b=_0x3ca02c['entities'][_0x53b778];
this['spawnEntity'](_0x43f72b['type'],_0x43f72b['x'],_0x43f72b['y'],_0x43f72b['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x53b778=0x0;
_0x53b778<_0x3ca02c['layer']['length'];
_0x53b778++)if(_0x43f72b=_0x3ca02c['layer'][_0x53b778],'collision'==_0x43f72b['name'])this['collisionMap']=new ig['CollisionMap'](_0x43f72b['tilesize'],_0x43f72b['data']);
else{
var _0x4bfdf8=new ig['BackgroundMap'](_0x43f72b['tilesize'],_0x43f72b['data'],_0x43f72b['tilesetName']);
_0x4bfdf8['anims']=this['backgroundAnims'][_0x43f72b['tilesetName']]||{

},_0x4bfdf8['repeat']=_0x43f72b['repeat'],_0x4bfdf8['distance']=_0x43f72b['distance'],_0x4bfdf8['foreground']=!!_0x43f72b['foreground'],_0x4bfdf8['preRender']=!!_0x43f72b['preRender'],_0x4bfdf8['name']=_0x43f72b['name'],this['backgroundMaps']['push'](_0x4bfdf8);

}for(_0x53b778=0x0;
_0x53b778<this['entities']['length'];
_0x53b778++)this['entities'][_0x53b778]['ready']();

},'loadLevelDeferred':function(_0x144e77){
this['_levelToLoad']=_0x144e77;

},'getMapByName':function(_0x5d4913){
if('collision'==_0x5d4913)return this['collisionMap'];
for(var _0x411f59=0x0;
_0x411f59<this['backgroundMaps']['length'];
_0x411f59++)if(this['backgroundMaps'][_0x411f59]['name']==_0x5d4913)return this['backgroundMaps'][_0x411f59];
return null;

},'getEntityByName':function(_0x4b40ae){
return this['namedEntities'][_0x4b40ae];

},'getEntitiesByType':function(_0x7ff5ed){
_0x7ff5ed='string'===typeof _0x7ff5ed?ig['global'][_0x7ff5ed]:_0x7ff5ed;
for(var _0x27b768=[],_0x1b706c=0x0;
_0x1b706c<this['entities']['length'];
_0x1b706c++){
var _0x2c6c73=this['entities'][_0x1b706c];
_0x2c6c73 instanceof _0x7ff5ed&&!_0x2c6c73['_killed']&&_0x27b768['push'](_0x2c6c73);

}return _0x27b768;

},'spawnEntity':function(_0x1eca67,_0x47051c,_0xd865f8,_0x542172){
var _0x432312='string'===typeof _0x1eca67?ig['global'][_0x1eca67]:_0x1eca67;
if(!_0x432312)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x1eca67;
return _0x1eca67=new _0x432312(_0x47051c,_0xd865f8,_0x542172||{

}),this['entities']['push'](_0x1eca67),_0x1eca67['name']&&(this['namedEntities'][_0x1eca67['name']]=_0x1eca67),_0x1eca67;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x56e80a){
_0x56e80a['name']&&delete this['namedEntities'][_0x56e80a['name']],_0x56e80a['_killed']=!0x0,_0x56e80a['type']=ig['Entity']['TYPE']['NONE'],_0x56e80a['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x56e80a['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x56e80a);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x1f68f1=0x0;
_0x1f68f1<this['_deferredKill']['length'];
_0x1f68f1++)this['_deferredKill'][_0x1f68f1]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x1f68f1]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x8a1022 in this['backgroundAnims']){
var _0x1f68f1=this['backgroundAnims'][_0x8a1022],_0x2f31fa;
for(_0x2f31fa in _0x1f68f1)_0x1f68f1[_0x2f31fa]['update']();

}
},'updateEntities':function(){
for(var _0x5dabe8=0x0;
_0x5dabe8<this['entities']['length'];
_0x5dabe8++){
var _0x402bd1=this['entities'][_0x5dabe8];
_0x402bd1['_killed']||_0x402bd1['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x3fc9ed;
for(_0x3fc9ed=0x0;
_0x3fc9ed<this['backgroundMaps']['length'];
_0x3fc9ed++){
var _0x2e1da7=this['backgroundMaps'][_0x3fc9ed];
if(_0x2e1da7['foreground'])break;
_0x2e1da7['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x2e1da7['draw']();

}this['drawEntities']();
for(_0x3fc9ed;
_0x3fc9ed<this['backgroundMaps']['length'];
_0x3fc9ed++)_0x2e1da7=this['backgroundMaps'][_0x3fc9ed],_0x2e1da7['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x2e1da7['draw']();

},'drawEntities':function(){
for(var _0x54e6dd=0x0;
_0x54e6dd<this['entities']['length'];
_0x54e6dd++)this['entities'][_0x54e6dd]['draw']();

},'checkEntities':function(){
for(var _0x533e3d={

},_0x280dc4=0x0;
_0x280dc4<this['entities']['length'];
_0x280dc4++){
var _0x342e34=this['entities'][_0x280dc4];
if(!(_0x342e34['type']==ig['Entity']['TYPE']['NONE']&&_0x342e34['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x342e34['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x1aef3f={

},_0x39c46b=Math['floor'](_0x342e34['pos']['y']/this['cellSize']),_0x18c893=Math['floor']((_0x342e34['pos']['x']+_0x342e34['size']['x'])/this['cellSize'])+0x1,_0x1b13a1=Math['floor']((_0x342e34['pos']['y']+_0x342e34['size']['y'])/this['cellSize'])+0x1,_0x12c802=Math['floor'](_0x342e34['pos']['x']/this['cellSize']);
_0x12c802<_0x18c893;
_0x12c802++)for(var _0x346237=_0x39c46b;
_0x346237<_0x1b13a1;
_0x346237++)if(_0x533e3d[_0x12c802]){
if(_0x533e3d[_0x12c802][_0x346237]){
for(var _0x423be1=_0x533e3d[_0x12c802][_0x346237],_0x48b902=0x0;
_0x48b902<_0x423be1['length'];
_0x48b902++)_0x342e34['touches'](_0x423be1[_0x48b902])&&!_0x1aef3f[_0x423be1[_0x48b902]['id']]&&(_0x1aef3f[_0x423be1[_0x48b902]['id']]=!0x0,ig['Entity']['checkPair'](_0x342e34,_0x423be1[_0x48b902]));
_0x423be1['push'](_0x342e34);

}else _0x533e3d[_0x12c802][_0x346237]=[_0x342e34];

}else _0x533e3d[_0x12c802]={

},_0x533e3d[_0x12c802][_0x346237]=[_0x342e34];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x2e421e,_0x4acf66){
return _0x2e421e['zIndex']-_0x4acf66['zIndex'];

},'POS_X':function(_0x251633,_0x94551){
return _0x251633['pos']['x']+_0x251633['size']['x']-(_0x94551['pos']['x']+_0x94551['size']['x']);

},'POS_Y':function(_0x5f4428,_0x5740a1){
return _0x5f4428['pos']['y']+_0x5f4428['size']['y']-(_0x5740a1['pos']['y']+_0x5740a1['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-image-injector')['requires']('impact.image','impact.animation')['defines'](function(){
ig['Image']['inject']({
'tintCache':{

},'load':function(_0x121c50){
ig['packer']&&ig['packer']['isImageInAtlas'](this['path'])?(this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],this['loaded']=ig['packer']['isImageLoadedForPath'](this['path']),_0x121c50&&_0x121c50(this['path'],!0x0)):this['parent'](_0x121c50);

},'reload':function(){
ig['packer']['isImageInAtlas'](this['path'])||this['parent']();

},'resize':function(_0x4ff5d7){
ig['packer']['isImageInAtlas'](this['path'])?console['warn']('PACKER\x20PLUGIN\x20WARNING!\x20:\x20image.scale\x20is\x20not\x20supported,\x20\x0aImage\x20path:'+this['path']):this['parent'](_0x4ff5d7);

},'draw':function(_0x1b4b3f,_0x5cd520,_0xac42e4,_0x56f410,_0x4c538f,_0x2a7a75,_0x192d1a,_0x3ea08d){
if(ig['packer']['isImageInAtlas'](this['path'])){
if(!this['atlasImage']&&(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage']))return;
_0x4c538f=_0x4c538f?_0x4c538f:this['width'],_0x2a7a75=_0x2a7a75?_0x2a7a75:this['height'],ig['system']['context']['drawImage'](this['atlasImage'],(_0xac42e4?_0xac42e4:0x0)+this['frameData']['frame']['x'],(_0x56f410?_0x56f410:0x0)+this['frameData']['frame']['y'],_0x4c538f,_0x2a7a75,ig['system']['getDrawPos'](_0x1b4b3f),ig['system']['getDrawPos'](_0x5cd520),_0x192d1a?_0x192d1a:_0x4c538f,_0x3ea08d?_0x3ea08d:_0x2a7a75);

}else _0x4c538f=_0x4c538f?_0x4c538f:this['width'],_0x2a7a75=_0x2a7a75?_0x2a7a75:this['height'],ig['system']['context']['drawImage'](this['data'],_0xac42e4?_0xac42e4:0x0,_0x56f410?_0x56f410:0x0,_0x4c538f,_0x2a7a75,ig['system']['getDrawPos'](_0x1b4b3f),ig['system']['getDrawPos'](_0x5cd520),_0x192d1a?_0x192d1a:_0x4c538f,_0x3ea08d?_0x3ea08d:_0x2a7a75);
ig['Image']['drawCount']++;

},'drawImage':function(_0x4584c6,_0x273d06,_0x19bf12,_0x394f6a,_0x143f0a,_0x2791fb,_0x5a3022,_0x171de6){
_0x4584c6=_0x4584c6?_0x4584c6:0x0,_0x273d06=_0x273d06?_0x273d06:0x0,0x2>=arguments['length']?this['draw'](_0x4584c6,_0x273d06):0x4>=arguments['length']?(_0x19bf12=_0x19bf12?_0x19bf12:this['width'],_0x394f6a=_0x394f6a?_0x394f6a:this['height'],this['draw'](_0x4584c6,_0x273d06,0x0,0x0,this['width'],this['height'],_0x19bf12,_0x394f6a)):(_0x19bf12=_0x19bf12?_0x19bf12:this['width'],_0x394f6a=_0x394f6a?_0x394f6a:this['height'],_0x5a3022=_0x5a3022?_0x5a3022:this['width'],_0x171de6=_0x171de6?_0x171de6:this['height'],this['draw'](_0x143f0a?_0x143f0a:0x0,_0x2791fb?_0x2791fb:0x0,_0x4584c6,_0x273d06,_0x19bf12,_0x394f6a,_0x5a3022,_0x171de6));

},'drawTile':function(_0xa5866b,_0x1b0b65,_0x45f32d,_0x4d732a,_0x225de2,_0x29f617,_0x82e951){
if(ig['packer']['isImageInAtlas'](this['path'])){
if(this['atlasImage']||!(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage'])){
_0x225de2=_0x225de2?_0x225de2:_0x4d732a;
var _0x38f200=Math['floor'](_0x4d732a),_0x33153c=Math['floor'](_0x225de2),_0x9fa9bf=_0x29f617?-0x1:0x1,_0x480e0b=_0x82e951?-0x1:0x1;
if(_0x29f617||_0x82e951)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x9fa9bf,_0x480e0b);
ig['system']['context']['drawImage'](this['atlasImage'],Math['floor'](_0x45f32d*_0x4d732a)%this['width']+this['frameData']['frame']['x'],Math['floor'](_0x45f32d*_0x4d732a/this['width'])*_0x225de2+this['frameData']['frame']['y'],_0x38f200,_0x33153c,ig['system']['getDrawPos'](_0xa5866b)*_0x9fa9bf-(_0x29f617?_0x38f200:0x0),ig['system']['getDrawPos'](_0x1b0b65)*_0x480e0b-(_0x82e951?_0x33153c:0x0),_0x38f200,_0x33153c),(_0x29f617||_0x82e951)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}else this['parent'](_0xa5866b,_0x1b0b65,_0x45f32d,_0x4d732a,_0x225de2,_0x29f617,_0x82e951);

},'drawTileTint':function(_0x10832c,_0x5a2f32,_0x211865,_0x3e34ef,_0x4d6454,_0x57b4a3,_0x5800b3,_0x124879){
if(_0x10832c=this['getTintedImageCanvas'](_0x10832c)){
if(_0x57b4a3=_0x57b4a3?_0x57b4a3:_0x4d6454,this['loaded']&&!(_0x4d6454>this['width']||_0x57b4a3>this['height'])){
var _0xcf100d=ig['system']['scale'],_0x398b8b=Math['floor'](_0x4d6454*_0xcf100d),_0x5873ba=Math['floor'](_0x57b4a3*_0xcf100d),_0x108e15=_0x5800b3?-0x1:0x1,_0x2a0e3e=_0x124879?-0x1:0x1;
if(_0x5800b3||_0x124879)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x108e15,_0x2a0e3e);
ig['system']['context']['drawImage'](_0x10832c,Math['floor'](_0x3e34ef*_0x4d6454)%this['width']*_0xcf100d,Math['floor'](_0x3e34ef*_0x4d6454/this['width'])*_0x57b4a3*_0xcf100d,_0x398b8b,_0x5873ba,ig['system']['getDrawPos'](_0x5a2f32)*_0x108e15-(_0x5800b3?_0x398b8b:0x0),ig['system']['getDrawPos'](_0x211865)*_0x2a0e3e-(_0x124879?_0x5873ba:0x0),_0x398b8b,_0x5873ba),(_0x5800b3||_0x124879)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
},'drawTint':function(_0x1ac592,_0x45251c,_0x287f50,_0x27575e,_0x125665,_0x185031,_0x482c4c,_0x4bbf90,_0x2c8d00){
if(_0x1ac592=this['getTintedImageCanvas'](_0x1ac592))_0x185031=_0x185031?_0x185031:this['width'],_0x482c4c=_0x482c4c?_0x482c4c:this['height'],ig['system']['context']['drawImage'](_0x1ac592,_0x27575e?_0x27575e:0x0,_0x125665?_0x125665:0x0,_0x185031,_0x482c4c,ig['system']['getDrawPos'](_0x45251c),ig['system']['getDrawPos'](_0x287f50),_0x4bbf90?_0x4bbf90:_0x185031,_0x2c8d00?_0x2c8d00:_0x482c4c),ig['Image']['drawCount']++;

},'getTintedImageCanvas':function(_0x3cb0a0){
if(!this['tintCache'][_0x3cb0a0]){
if(ig['packer']['isImageInAtlas'](this['path'])&&!this['atlasImage']&&(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage']))return;
var _0x56bdb7=ig['$new']('canvas');
_0x56bdb7['width']=this['width'],_0x56bdb7['height']=this['height'],this['atlasImage']?_0x56bdb7['getContext']('2d')['drawImage'](this['atlasImage'],this['frameData']['frame']['x'],this['frameData']['frame']['y'],this['width'],this['height'],0x0,0x0,this['width'],this['height']):_0x56bdb7['getContext']('2d')['drawImage'](this['data'],0x0,0x0,this['width'],this['height'],0x0,0x0,this['width'],this['height']);
for(var _0x1315bc=_0x56bdb7['getContext']('2d'),_0x280e43=_0x1315bc['getImageData'](0x0,0x0,this['width'],this['height']),_0x375466=_0x280e43['data'],_0x476ba1,_0x2cfe1b=_0x375466['length'],_0x115438,_0x40a8a9,_0x3e8fdc,_0x1ac2fa,_0x2a3c42=parseInt(_0x3cb0a0['substr'](0x1,0x2),0x10)/0xff,_0x307d8d=parseInt(_0x3cb0a0['substr'](0x3,0x2),0x10)/0xff,_0xf5c2a3=parseInt(_0x3cb0a0['substr'](0x5,0x2),0x10)/0xff,_0x11ef49=0x0;
_0x11ef49<_0x2cfe1b;
_0x11ef49+=0x4)_0x476ba1=_0x375466[_0x11ef49+0x3]/0xff,_0x1ac2fa=_0x476ba1+0x1-0x1*_0x476ba1,_0x115438=_0x375466[_0x11ef49]/0xff*_0x476ba1,_0x40a8a9=_0x375466[_0x11ef49+0x1]/0xff*_0x476ba1,_0x3e8fdc=_0x375466[_0x11ef49+0x2]/0xff*_0x476ba1,_0x1ac2fa=0xff/_0x1ac2fa,_0x375466[_0x11ef49]=(_0x115438*_0x2a3c42+_0x2a3c42*(0x1-_0x476ba1))*_0x1ac2fa,_0x375466[_0x11ef49+0x1]=(_0x40a8a9*_0x307d8d+_0x307d8d*(0x1-_0x476ba1))*_0x1ac2fa,_0x375466[_0x11ef49+0x2]=(_0x3e8fdc*_0xf5c2a3+_0xf5c2a3*(0x1-_0x476ba1))*_0x1ac2fa;
_0x1315bc['putImageData'](_0x280e43,0x0,0x0),this['tintCache'][_0x3cb0a0]=_0x56bdb7;

}return this['tintCache'][_0x3cb0a0];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-animation-injector')['requires']('impact.image','impact.animation')['defines'](function(){
ig['Animation']['inject']({
'tint':null,'draw':function(_0x54520d,_0x1b0771){
if(this['tint']){
var _0x4e141e=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x54520d>ig['system']['width']||_0x1b0771>ig['system']['height']||(0x0>_0x54520d+_0x4e141e||0x0>_0x1b0771+_0x4e141e)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTileTint'](this['tint'],_0x54520d,_0x1b0771,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x54520d+this['pivot']['x']),ig['system']['getDrawPos'](_0x1b0771+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTileTint'](this['tint'],-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

}else this['parent'](_0x54520d,_0x1b0771);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-plugin')['requires']('plugins.packer.packer-image-injector','plugins.packer.packer-animation-injector')['defines'](function(){
ig['AtlasImage']=ig['Class']['extend']({
'init':function(_0x2fe393){
this['path']=_0x2fe393;

},'load':function(_0x2144e8){
this['loadCallback']=_0x2144e8||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache'];

},'onload':function(){
this['loaded']=!0x0,ig['packer']['refreshImageLoadedStatus'](),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['error']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

}
}),ig['packer']={
'textureJson':[],'textureAtlas':[],'jsonLoadStatus':[],'atlasLoadStatus':[],'textureExistStatus':[],'pathMap':{

},'initCallback':null,'initPacker':function(_0x4df3fd){
if(window['packerplugin']&&0x0<packerplugin['textures']['length']){
console['log']('Packer\x20Plugin\x201.1.4\x20is\x20enabled,\x20loading\x20'+packerplugin['textures']['length']+'\x20texture\x20atlases...'),ig['packer']['initCallback']=_0x4df3fd;
for(_0x4df3fd=0x0;
_0x4df3fd<packerplugin['textures']['length'];
_0x4df3fd++)this['textureExistStatus']['push'](0x1);
this['loadAllJson']();

}else console['log']('Packer\x20Plugin\x201.1.4\x20is\x20disabled,\x20loading\x20individual\x20images...'),_0x4df3fd();

},'loadAllJson':function(){
for(var _0x2ec969=0x0;
_0x2ec969<ig['packer']['textureExistStatus']['length'];
_0x2ec969++)0x1==ig['packer']['textureExistStatus'][_0x2ec969]&&(ig['packer']['textureJson']['push'](null),ig['packer']['textureAtlas']['push'](null),ig['packer']['jsonLoadStatus']['push'](0x1),ig['packer']['atlasLoadStatus']['push'](0x0),ig['packer']['textureJson'][_0x2ec969]=JSON['parse'](window['packerplugin']['json'][packerplugin['textures'][_0x2ec969]]));
ig['packer']['onLoadJsonComplete']();

},'onLoadJsonComplete':function(){
for(var _0x58b427=0x0;
_0x58b427<ig['packer']['textureJson']['length'];
_0x58b427++){
var _0x220d31=ig['packer']['textureJson'][_0x58b427],_0x5b0425;
for(_0x5b0425 in _0x220d31['frames'])ig['packer']['pathMap'][_0x5b0425]={
'path':_0x5b0425,'textureIndex':_0x58b427
};
_0x220d31='media/graphics/packed/'+packerplugin['textures'][_0x58b427]+'.png',0x0<=packerplugin['textures'][_0x58b427]['indexOf']('big-jpg')&&(_0x220d31='media/graphics/packed/'+packerplugin['textures'][_0x58b427]+'.jpg'),_0x220d31=new ig['AtlasImage'](_0x220d31),ig['packer']['textureAtlas'][_0x58b427]=_0x220d31,ig['addResource'](_0x220d31);

}ig['packer']['initCallback']();

},'isImageInAtlas':function(_0x14cd18){
return Object['hasOwnProperty']['call'](ig['packer']['pathMap'],_0x14cd18)?!0x0:!0x1;

},'refreshImageLoadedStatus':function(){
for(var _0x3db3ff in ig['Image']['cache'])if(Object['hasOwnProperty']['call'](ig['Image']['cache'],_0x3db3ff)){
var _0x2002e7=ig['Image']['cache'][_0x3db3ff];
ig['packer']['isImageInAtlas'](_0x2002e7['path'])&&(_0x2002e7['loaded']=ig['packer']['isImageLoadedForPath'](_0x2002e7['path']));

}
},'isImageLoadedForPath':function(_0x2bd57e){
return ig['packer']['textureAtlas'][ig['packer']['pathMap'][_0x2bd57e]['textureIndex']]['loaded']?!0x0:!0x1;

},'getAtlasImage':function(_0x52cbb4){
return _0x52cbb4=ig['packer']['pathMap'][_0x52cbb4]['textureIndex'],!ig['packer']['textureAtlas'][_0x52cbb4]['loaded']?null:ig['packer']['textureAtlas'][_0x52cbb4]['data'];

},'getFrameData':function(_0x4b637e){
return ig['packer']['textureJson'][ig['packer']['pathMap'][_0x4b637e]['textureIndex']]['frames'][_0x4b637e];

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x253b31,_0x20ec19){
_0x20ec19['imageSmoothingEnabled']=_0x20ec19['msImageSmoothingEnabled']=_0x20ec19['mozImageSmoothingEnabled']=_0x20ec19['oImageSmoothingEnabled']=!0x1,_0x253b31['style']['imageRendering']='-moz-crisp-edges',_0x253b31['style']['imageRendering']='-o-crisp-edges',_0x253b31['style']['imageRendering']='-webkit-optimize-contrast',_0x253b31['style']['imageRendering']='crisp-edges',_0x253b31['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x344567,_0x338526){
_0x338526['imageSmoothingEnabled']=_0x338526['msImageSmoothingEnabled']=_0x338526['mozImageSmoothingEnabled']=_0x338526['oImageSmoothingEnabled']=!0x0,_0x344567['style']['imageRendering']='',_0x344567['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x1e91e5=!0x1;
try{
_0x1e91e5=window['self']!==window['top'],!0x1===_0x1e91e5&&(_0x1e91e5=0x0<window['frames']['length']);

}catch(_0x1157a4){
_0x1e91e5=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x7ebdea){
var _0xc5e1a7=_0x7ebdea['target']['tagName'];
if(!('INPUT'==_0xc5e1a7||'TEXTAREA'==_0xc5e1a7)){
if(_0xc5e1a7='keydown'==_0x7ebdea['type']?_0x7ebdea['keyCode']:0x2==_0x7ebdea['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x1e91e5&&0x0>_0xc5e1a7&&window['focus'](),('touchstart'==_0x7ebdea['type']||'mousedown'==_0x7ebdea['type'])&&this['mousemove'](_0x7ebdea),_0xc5e1a7=this['bindings'][_0xc5e1a7])this['actions'][_0xc5e1a7]=!0x0,this['locks'][_0xc5e1a7]||(this['presses'][_0xc5e1a7]=!0x0,this['locks'][_0xc5e1a7]=!0x0),_0x7ebdea['stopPropagation'](),_0x7ebdea['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x49e759){
var _0x3c25fd=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x4f3b01={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4f3b01=ig['system']['canvas']['getBoundingClientRect']()),_0x49e759=_0x49e759['touches']?_0x49e759['touches'][0x0]:_0x49e759,this['mouse']['x']=(_0x49e759['clientX']-_0x4f3b01['left'])/_0x3c25fd,this['mouse']['y']=(_0x49e759['clientY']-_0x4f3b01['top'])/_0x3c25fd;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4ee18e){

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'insaniburger','source':'media/fonts/insaniburger'
},{
'name':'insaniburgerwithcheese','source':'media/fonts/insaniburgerwithcheese'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x4c174d=document['createElement']('style');
_0x4c174d['type']='text/css';
for(var _0x2d1369='',_0x2d424d=0x0;
_0x2d424d<this['fonts']['length'];
_0x2d424d++)var _0x5b036b=this['fonts'][_0x2d424d],_0x2d1369=_0x2d1369+('@font-face\x20{
font-family:\x20\x27'+_0x5b036b['name']+'\x27;
src:\x20url(\x27'+_0x5b036b['source']+'.eot\x27);
src:\x20url(\x27'+_0x5b036b['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x5b036b['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x5b036b['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x5b036b['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x5b036b['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x4c174d['appendChild'](document['createTextNode'](_0x2d1369)),document['head']['appendChild'](_0x4c174d);

}
},'isValid':function(){
for(var _0x301b25=0x0;
_0x301b25<this['fonts']['length'];
_0x301b25++)if(!this['_isValidName'](this['fonts'][_0x301b25]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x5174eb){
return-0x1==_0x5174eb['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x58787d,_0x3119c8){
this['onload']=_0x58787d,this['onerror']=_0x3119c8;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x90ca46=[],_0xf206a7=0x0;
_0xf206a7<this['fontInfo']['fonts']['length'];
_0xf206a7++){
var _0x3a7dbf=new FontFaceObserver(this['fontInfo']['fonts'][_0xf206a7]['name']);
_0x90ca46['push'](_0x3a7dbf['load']());

}Promise['all'](_0x90ca46)['then'](this['onload'])['catch'](this['onerror']);

}
}),ig['Loader']['inject']({
'parentLoad':!0x1,'load':function(){
this['parentLoad']=this['parent'],new ig['FontLoader'](this['onFontLoad']['bind'](this),this['onFontError']['bind'](this))['load']();

},'onFontLoad':function(){
this['parentLoad']();

},'onFontError':function(){
console['error']('Font\x20is\x20not\x20loaded');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.dom-handler')['defines'](function(){
ig['DomHandler']=ig['Class']['extend']({
'JQUERYAVAILABLE':!0x1,'init':function(){
this['JQUERYAVAILABLE']=this['_jqueryAvailable']();

},'_jqueryAvailable':function(){
return'undefined'!==typeof jQuery;

},'addEvent':function(_0x154cd3,_0x35c8d5,_0x37ce8e,_0x868a2e){
if(this['JQUERYAVAILABLE'])_0x154cd3['on'](_0x35c8d5,_0x37ce8e);
else _0x154cd3['addEventListener'](_0x35c8d5,_0x37ce8e,_0x868a2e);

},'create':function(_0x3e335b){
return this['JQUERYAVAILABLE']?$('<'+_0x3e335b+'>'):ig['$new'](_0x3e335b);

},'getElementByClass':function(_0x4ce37c){
return this['JQUERYAVAILABLE']?$('.'+_0x4ce37c):document['getElementsByClassName'](_0x4ce37c);

},'getElementById':function(_0x57c13b){
return this['JQUERYAVAILABLE']?0x0<$(_0x57c13b)['length']?$(_0x57c13b):null:ig['$'](_0x57c13b);

},'appendChild':function(_0x56657b,_0x52f431){
this['JQUERYAVAILABLE']?_0x56657b['append'](_0x52f431):_0x56657b['appendChild'](_0x52f431);

},'appendToBody':function(_0x215b45){
this['JQUERYAVAILABLE']?$('body')['append'](_0x215b45):document['body']['appendChild'](_0x215b45);

},'resize':function(_0x433203,_0x2b56b9,_0xfd815){
if(this['JQUERYAVAILABLE'])_0x433203['width'](_0x2b56b9['toFixed'](0x2)),_0x433203['height'](_0xfd815['toFixed'](0x2));
else{
var _0x4ea028=_0x433203['style']['visibility'];
_0x2b56b9='width:'+_0x2b56b9['toFixed'](0x2)+'px;
\x20height:'+_0xfd815['toFixed'](0x2)+'px;
',this['attr'](_0x433203,'style',_0x2b56b9),_0x433203['style']['visibility']=_0x4ea028;

}
},'resizeOffsetLeft':function(_0x2fda78,_0x19ae1c,_0x171e26,_0x51becb){
if(this['JQUERYAVAILABLE'])_0x2fda78['width'](_0x19ae1c['toFixed'](0x2)),_0x2fda78['height'](_0x171e26['toFixed'](0x2)),_0x2fda78['css']('left',_0x51becb);
else{
var _0x4e1b11=_0x2fda78['style']['visibility'];
_0x19ae1c='width:'+_0x19ae1c['toFixed'](0x2)+'px;
\x20height:'+_0x171e26['toFixed'](0x2)+'px;
\x20left:\x20'+_0x51becb['toFixed'](0x2)+'px;
',this['attr'](_0x2fda78,'style',_0x19ae1c),_0x2fda78['style']['visibility']=_0x4e1b11;

}
},'resizeOffset':function(_0x57bc91,_0x1392ea,_0x49cf60,_0xaca24d,_0x5a7c56){
if(this['JQUERYAVAILABLE'])_0x57bc91['width'](_0x1392ea['toFixed'](0x2)),_0x57bc91['height'](_0x49cf60['toFixed'](0x2)),_0x57bc91['css']('left',_0xaca24d),_0x57bc91['css']('top',_0x5a7c56);
else{
var _0x38c650=_0x57bc91['style']['visibility'];
_0x1392ea='width:'+_0x1392ea['toFixed'](0x2)+'px;
\x20height:'+_0x49cf60['toFixed'](0x2)+'px;
\x20left:\x20'+_0xaca24d['toFixed'](0x2)+'px;
\x20top:\x20'+_0x5a7c56['toFixed'](0x2)+'px;
',this['attr'](_0x57bc91,'style',_0x1392ea),_0x57bc91['style']['visibility']=_0x38c650;

}
},'css':function(_0x24ad91,_0x4ca021){
if(this['JQUERYAVAILABLE'])_0x24ad91['css'](_0x4ca021);
else{
var _0x78683c='',_0x287c9f;
for(_0x287c9f in _0x4ca021)_0x78683c+=_0x287c9f+':'+_0x4ca021[_0x287c9f]+';
';
this['attr'](_0x24ad91,'style',_0x78683c);

}
},'getOffsets':function(_0x3d4391){
return this['JQUERYAVAILABLE']?(_0x3d4391=_0x3d4391['offset'](),{
'left':_0x3d4391['left'],'top':_0x3d4391['top']
}):{
'left':_0x3d4391['offsetLeft'],'top':_0x3d4391['offsetTop']
};

},'attr':function(_0x3b5ea5,_0x556670,_0xe27ec6){
if('undefined'===typeof _0xe27ec6)return this['JQUERYAVAILABLE']?_0x3b5ea5['attr'](_0x556670):_0x3b5ea5['getAttribute'](_0x556670);
this['JQUERYAVAILABLE']?_0x3b5ea5['attr'](_0x556670,_0xe27ec6):_0x3b5ea5['setAttribute'](_0x556670,_0xe27ec6);

},'show':function(_0x4eb25b){
_0x4eb25b&&'undefined'!==typeof _0x4eb25b&&(this['JQUERYAVAILABLE']?(_0x4eb25b['show'](),_0x4eb25b['css']('visibility','visible')):_0x4eb25b&&(_0x4eb25b['style']?_0x4eb25b['style']['visibility']='visible':_0x4eb25b[0x0]&&(_0x4eb25b[0x0]['style']['visibility']='visible')));

},'hide':function(_0x55e686){
_0x55e686&&'undefined'!==typeof _0x55e686&&(this['JQUERYAVAILABLE']?(_0x55e686['hide'](),_0x55e686['css']('visibility','hidden')):_0x55e686&&(_0x55e686['style']?_0x55e686['style']['visibility']='hidden':_0x55e686[0x0]&&(_0x55e686[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x54fc1b){
for(var _0x2ac127=window['location']['search']['substring'](0x1)['split']('&'),_0xc4795d=0x0;
_0xc4795d<_0x2ac127['length'];
_0xc4795d++){
var _0x5ac134=_0x2ac127[_0xc4795d]['split']('=');
if(decodeURIComponent(_0x5ac134[0x0])==_0x54fc1b)return decodeURIComponent(_0x5ac134[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x1e6993=this['getQueryVariable']('device');
if(_0x1e6993)switch(_0x1e6993){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x445b22=this['getQueryVariable']('force-rotate');
if(_0x445b22)switch(_0x445b22){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x4cbd80,_0xc47c6b){
this['x']=_0x4cbd80||0x0,this['y']=_0xc47c6b||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0xfb2ea9){
return typeof _0xfb2ea9===this['valType']&&(this['y']=_0xfb2ea9),this['y'];

},'col':function(_0x454116){
return typeof _0x454116===this['valType']&&(this['x']=_0x454116),this['x'];

},'add':function(_0x173979){
return _0x173979 instanceof Vector2?(this['x']+=_0x173979['x'],this['y']+=_0x173979['y']):(this['x']+=_0x173979,this['y']+=_0x173979),this;

},'sub':function(_0x889e28){
return _0x889e28 instanceof Vector2?(this['x']-=_0x889e28['x'],this['y']-=_0x889e28['y']):(this['x']-=_0x889e28,this['y']-=_0x889e28),this;

},'mul':function(_0xba3a3a){
return _0xba3a3a instanceof Vector2?(this['x']*=_0xba3a3a['x'],this['y']*=_0xba3a3a['y']):(this['x']*=_0xba3a3a,this['y']*=_0xba3a3a),this;

},'div':function(_0x3b7e58){
return _0x3b7e58 instanceof Vector2?(0x0!=_0x3b7e58['x']&&(this['x']/=_0x3b7e58['x']),0x0!=_0x3b7e58['y']&&(this['y']/=_0x3b7e58['y'])):0x0!=_0x3b7e58&&(this['x']/=_0x3b7e58,this['y']/=_0x3b7e58),this;

},'equals':function(_0xdb66c5){
return this['x']==_0xdb66c5['x']&&this['y']==_0xdb66c5['y'];

},'dot':function(_0x528e94){
return this['x']*_0x528e94['x']+this['y']*_0x528e94['y'];

},'cross':function(_0x36ad0b){
return this['x']*_0x36ad0b['y']-this['y']*_0x36ad0b['x'];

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

},'angleTo':function(_0x1415ad){
return Math['acos'](this['dot'](_0x1415ad)/(this['length']()*_0x1415ad['length']()));

},'toArray':function(_0x420644){
return[this['x'],this['y']]['slice'](0x0,_0x420644||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x4592a7,_0xf88cd6){
return this['x']=_0x4592a7,this['y']=_0xf88cd6,this;

},'unit':function(){
var _0x31283e=this['length']();
if(0x0<_0x31283e)return new Vector2(this['x']/_0x31283e,this['y']/_0x31283e);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x9414fb=this['x'];
return this['x']=-this['y'],this['y']=_0x9414fb,this;

},'turnLeft':function(){
var _0x1aa20c=this['x'];
return this['x']=this['y'],this['y']=-_0x1aa20c,this;

},'rotate':function(_0x5c3b0d){
var _0x27c767=this['clone']();
return this['x']=_0x27c767['x']*Math['cos'](_0x5c3b0d)-_0x27c767['y']*Math['sin'](_0x5c3b0d),this['y']=_0x27c767['x']*Math['sin'](_0x5c3b0d)+_0x27c767['y']*Math['cos'](_0x5c3b0d),this;

}
},Vector2['negative']=function(_0x355269){
return new Vector2(-_0x355269['x'],-_0x355269['y']);

},Vector2['add']=function(_0xa5535c,_0x5eb203){
return _0x5eb203 instanceof Vector2?new Vector2(_0xa5535c['x']+_0x5eb203['x'],_0xa5535c['y']+_0x5eb203['y']):new Vector2(_0xa5535c['x']+v,_0xa5535c['y']+v);

},Vector2['subtract']=function(_0x153380,_0x2fd178){
return _0x2fd178 instanceof Vector2?new Vector2(_0x153380['x']-_0x2fd178['x'],_0x153380['y']-_0x2fd178['y']):new Vector2(_0x153380['x']-v,_0x153380['y']-v);

},Vector2['multiply']=function(_0x173b2b,_0x4c0a0d){
return _0x4c0a0d instanceof Vector2?new Vector2(_0x173b2b['x']*_0x4c0a0d['x'],_0x173b2b['y']*_0x4c0a0d['y']):new Vector2(_0x173b2b['x']*v,_0x173b2b['y']*v);

},Vector2['divide']=function(_0x542d7e,_0x1f74a0){
return _0x1f74a0 instanceof Vector2?new Vector2(_0x542d7e['x']/_0x1f74a0['x'],_0x542d7e['y']/_0x1f74a0['y']):new Vector2(_0x542d7e['x']/v,_0x542d7e['y']/v);

},Vector2['equals']=function(_0x14104e,_0x5df446){
return _0x14104e['x']==_0x5df446['x']&&_0x14104e['y']==_0x5df446['y'];

},Vector2['dot']=function(_0x33b2cb,_0x2bbcac){
return _0x33b2cb['x']*_0x2bbcac['x']+_0x33b2cb['y']*_0x2bbcac['y'];

},Vector2['cross']=function(_0x52b93e,_0x35e7ac){
return _0x52b93e['x']*_0x35e7ac['y']-_0x52b93e['y']*_0x35e7ac['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x3c0,0x21c)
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
},'init':function(_0xd9fcbc){
this['domHandler']=_0xd9fcbc;
if('undefined'===typeof _0xd9fcbc)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x99ebb6=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x99ebb6['x'],this['mobile']['actualSize']['y']/_0x99ebb6['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x3ee57d=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x3ee57d=_0x3ee57d['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x99ebb6['x']*_0x3ee57d,this['mobile']['actualSize']['y']=_0x99ebb6['y']*_0x3ee57d,this['scaleRatioMultiplier']['x']=_0x3ee57d,this['scaleRatioMultiplier']['y']=_0x3ee57d;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x99ebb6=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x99ebb6['x'],this['desktop']['actualSize']['y']/_0x99ebb6['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x3ee57d=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x3ee57d=_0x3ee57d['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x99ebb6['x']*_0x3ee57d,this['desktop']['actualSize']['y']=_0x99ebb6['y']*_0x3ee57d,this['scaleRatioMultiplier']['x']=_0x3ee57d,this['scaleRatioMultiplier']['y']=_0x3ee57d);

},'resizeLayers':function(){
for(var _0x4e0cb0=0x0;
_0x4e0cb0<this['coreDivsToResize']['length'];
_0x4e0cb0++){
var _0x391155=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x4e0cb0]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x12c3b2=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x1f477f=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x12c3b2&&(_0x12c3b2=0x0),0x0>_0x1f477f&&(_0x1f477f=0x0),ig['domHandler']['resizeOffset'](_0x391155,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x12c3b2,_0x1f477f);
var _0x57aa40=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x391155,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x57aa40=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x12c3b2=Math['min'](_0x57aa40['x'],_0x57aa40['y']),_0x57aa40=this['mobile']['actualResolution']['y']*_0x12c3b2,_0x3ee3a5=this['mobile']['actualResolution']['x']*_0x12c3b2,_0x12c3b2=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x57aa40/0x2),_0x1f477f=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x3ee3a5/0x2);
0x0>_0x12c3b2&&(_0x12c3b2=0x0),0x0>_0x1f477f&&(_0x1f477f=0x0),ig['domHandler']['resizeOffset'](_0x391155,Math['floor'](_0x57aa40),Math['floor'](_0x3ee3a5),_0x12c3b2,_0x1f477f);

}
}
}else ig['domHandler']['resize'](_0x391155,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x391155,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x12c3b2=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x1f477f=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x12c3b2&&(_0x12c3b2=0x0),0x0>_0x1f477f&&(_0x1f477f=0x0),ig['domHandler']['resizeOffset'](_0x391155,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x12c3b2,_0x1f477f));

}for(var _0x374def in this['adsToResize'])_0x4e0cb0=ig['domHandler']['getElementById']('#'+_0x374def),_0x391155=ig['domHandler']['getElementById']('#'+_0x374def+'-Box'),_0x57aa40=(window['innerWidth']-this['adsToResize'][_0x374def]['box-width'])/0x2+'px',_0x12c3b2=(window['innerHeight']-this['adsToResize'][_0x374def]['box-height'])/0x2+'px',_0x4e0cb0&&ig['domHandler']['css'](_0x4e0cb0,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x391155&&ig['domHandler']['css'](_0x391155,{
'left':_0x57aa40,'top':_0x12c3b2
});
_0x4e0cb0=ig['domHandler']['getElementById']('#canvas'),_0x391155=ig['domHandler']['getOffsets'](_0x4e0cb0),_0x4e0cb0=_0x391155['left'],_0x391155=_0x391155['top'],_0x57aa40=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x374def in this['dynamicClickableEntityDivs']){
_0x12c3b2=ig['domHandler']['getElementById']('#'+_0x374def);
if(ig['ua']['mobile']){
var _0x3ee3a5=this['dynamicClickableEntityDivs'][_0x374def]['entity_pos_x'],_0xbb20f9=this['dynamicClickableEntityDivs'][_0x374def]['entity_pos_y'],_0x40e0b4=this['dynamicClickableEntityDivs'][_0x374def]['width'],_0x1f477f=this['dynamicClickableEntityDivs'][_0x374def]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x3ee3a5=Math['floor'](_0x4e0cb0+_0x3ee3a5*this['scaleRatioMultiplier']['x'])+'px',_0xbb20f9=Math['floor'](_0x391155+_0xbb20f9*this['scaleRatioMultiplier']['y'])+'px',_0x40e0b4=Math['floor'](_0x40e0b4*this['scaleRatioMultiplier']['x'])+'px',_0x1f477f=Math['floor'](_0x1f477f*this['scaleRatioMultiplier']['y'])+'px'):(_0x3ee3a5=Math['floor'](_0x3ee3a5*this['sizeRatio']['x'])+'px',_0xbb20f9=Math['floor'](_0xbb20f9*this['sizeRatio']['y'])+'px',_0x40e0b4=Math['floor'](_0x40e0b4*this['sizeRatio']['x'])+'px',_0x1f477f=Math['floor'](_0x1f477f*this['sizeRatio']['y'])+'px');

}else _0x3ee3a5=this['dynamicClickableEntityDivs'][_0x374def]['entity_pos_x'],_0xbb20f9=this['dynamicClickableEntityDivs'][_0x374def]['entity_pos_y'],_0x40e0b4=this['dynamicClickableEntityDivs'][_0x374def]['width'],_0x1f477f=this['dynamicClickableEntityDivs'][_0x374def]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x3ee3a5=Math['floor'](_0x3ee3a5*this['sizeRatio']['x'])+'px',_0xbb20f9=Math['floor'](_0xbb20f9*this['sizeRatio']['y'])+'px',_0x40e0b4=Math['floor'](_0x40e0b4*this['sizeRatio']['x'])+'px',_0x1f477f=Math['floor'](_0x1f477f*this['sizeRatio']['y'])+'px'):(_0x3ee3a5=Math['floor'](_0x4e0cb0+_0x3ee3a5*this['scaleRatioMultiplier']['x'])+'px',_0xbb20f9=Math['floor'](_0x391155+_0xbb20f9*this['scaleRatioMultiplier']['y'])+'px',_0x40e0b4=Math['floor'](_0x40e0b4*this['scaleRatioMultiplier']['x'])+'px',_0x1f477f=Math['floor'](_0x1f477f*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x12c3b2,{
'float':'left','position':'absolute','left':_0x3ee3a5,'top':_0xbb20f9,'width':_0x40e0b4,'height':_0x1f477f,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x374def]['font-size']&&ig['domHandler']['css'](_0x12c3b2,{
'font-size':this['dynamicClickableEntityDivs'][_0x374def]['font-size']*_0x57aa40+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x2b45a1=!0x1,_0x2b45a1=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x58a431=this['domHandler']['getElementById']('#orientate'),_0x1d8462=this['domHandler']['getElementById']('#game');
_0x2b45a1?(this['domHandler']['show'](_0x58a431),this['domHandler']['hide'](_0x1d8462),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x1d8462),this['domHandler']['hide'](_0x58a431),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x54513a in this['adsToResize']){
var _0x4d0573=ig['domHandler']['getElementById']('#'+_0x54513a),_0x308111=ig['domHandler']['getElementById']('#'+_0x54513a+'-Box'),_0x3a1617=(window['innerWidth']-this['adsToResize'][_0x54513a]['box-width'])/0x2+'px',_0x5ecd80=(window['innerHeight']-this['adsToResize'][_0x54513a]['box-height'])/0x2+'px';
_0x4d0573&&ig['domHandler']['css'](_0x4d0573,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x308111&&ig['domHandler']['css'](_0x308111,{
'left':_0x3a1617,'top':_0x5ecd80
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x3d7baa){
return _0x3d7baa['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x2b2e60){
return _0x2b2e60['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0xc7b336){
return _0xc7b336['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x31fe5c){
window['scrollTo'](0x0,0x1),_0x31fe5c['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x238c35=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x526dc4='ontouchstart'in document['documentElement'];
if(_0x238c35&&_0x526dc4){
var _0x148fa3=_0x238c35=!0x1,_0x3db8bd=0x0,_0x5d7559=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x238c35=!0x0);

}catch(_0x470a89){

}try{
if(_0x238c35)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x5c1079){

}_0x238c35=document['head']||document['body'],_0x526dc4=document['createElement']('style'),_0x526dc4['type']='text/css',_0x526dc4['styleSheet']?_0x526dc4['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x526dc4['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x238c35['appendChild'](_0x526dc4);
try{
addEventListener('test',null,{
get 'passive'(){
_0x148fa3=!0x0;

}
});

}catch(_0x51a05e){

}document['addEventListener']('touchstart',function(_0x5935ef){
0x1===_0x5935ef['touches']['length']&&(_0x3db8bd=_0x5935ef['touches'][0x0]['clientY'],_0x5d7559=0x0===window['pageYOffset']);

},!!_0x148fa3&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x54d20c){
var _0x416450;
if(_0x416450=_0x5d7559){
_0x5d7559=!0x1,_0x416450=_0x54d20c['touches'][0x0]['clientY'];
var _0x2a8a92=_0x416450-_0x3db8bd;
_0x416450=(_0x3db8bd=_0x416450,0x0<_0x2a8a92);

}if(_0x416450)return _0x54d20c['preventDefault']();

},!!_0x148fa3&&{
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
},'run':function(_0x3ceff5,_0x5249d8){
if(this['apiAvailable'][_0x3ceff5])this['apiAvailable'][_0x3ceff5](_0x5249d8);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0xe20fc2){
this['debug']&&console['log']('play\x20sound\x20',_0xe20fc2);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x43f7b2){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x43f7b2?this['stayMuteFlag']=!0x0:_0x43f7b2&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x536756){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x536756?this['stayMuteFlag']=!0x1:_0x536756&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x2bb56c,_0x14089a){
this['parent'](_0x2bb56c,_0x14089a);
for(var _0x1e0283 in _0x2bb56c)this['soundList'][_0x1e0283]=_0x1e0283,ig['music']['add'](_0x2bb56c[_0x1e0283]['path']+'.*',_0x1e0283);
_0x14089a&&_0x14089a['loop']&&(ig['music']['loop']=_0x14089a['loop']);

},'play':function(_0x1e2a3d){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x1e2a3d?ig['music']['play'](_0x1e2a3d):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x42b086){
console['log']('impactmusic:',_0x42b086),ig['music']['volume']=0x0>_0x42b086?0x0:isNaN(_0x42b086)?0x1:0x1<_0x42b086?0x1:_0x42b086;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x4af87e){
this['parent'](_0x4af87e),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x1c1046){
this['parent'](_0x1c1046),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x1fc236,_0x3fe7b0){
this['parent'](_0x1fc236,_0x3fe7b0);
for(var _0x2243b6 in _0x1fc236){
var _0x104293=new ig['Sound'](_0x1fc236[_0x2243b6]['path']+'.*');
this['soundList'][_0x2243b6]=_0x104293;

}
},'play':function(_0x2564ed){
this['stayMuteFlag']||('object'===typeof _0x2564ed?(console['log'](_0x2564ed+'\x20exists'),_0x2564ed['play']()):'string'===typeof _0x2564ed&&this['soundList'][_0x2564ed]['play']());

},'stop':function(_0xc2cfef){
this['parent'](_0xc2cfef),_0xc2cfef['stop']();

},'volume':function(_0x383d0b){
ig['soundManager']['volume']=0x0>_0x383d0b?0x0:isNaN(_0x383d0b)?0x1:0x1<_0x383d0b?0x1:_0x383d0b;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x227e6b){
this['parent'](_0x227e6b),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x4b38e8){
this['parent'](_0x4b38e8),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x518591,_0x1edaa9){
this['parent'](_0x518591,_0x1edaa9);
for(var _0xc87b14 in _0x518591){
var _0x57cb42=_0x518591[_0xc87b14]['path'],_0x57cb42=new Howl({
'src':[_0x57cb42+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x57cb42+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0xc87b14]=_0x57cb42;

}
},'play':function(_0x361a9e){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x361a9e?_0x361a9e['play']():'string'===typeof _0x361a9e&&this['soundList'][_0x361a9e]['play']());

},'stop':function(_0x1b7e15){
this['parent'](_0x1b7e15),'object'===typeof _0x1b7e15?_0x1b7e15['stop']():'string'===typeof _0x1b7e15&&this['soundList'][_0x1b7e15]['stop']();

},'volume':function(_0x281e4f){
for(var _0x3c4da8 in this['soundList']){
if(0x0>_0x281e4f){
this['soundList'][_0x3c4da8]['volume'](0x0);
break;

}isNaN(_0x281e4f)?this['soundList'][_0x3c4da8]['volume'](0x1):0x1<_0x281e4f?this['soundList'][_0x3c4da8]['volume'](0x1):this['soundList'][_0x3c4da8]['volume'](_0x281e4f);

}
},'getVolume':function(){
for(var _0x204304 in this['soundList'])return this['soundList'][_0x204304]['volume']();

},'mute':function(_0x406478){
this['parent'](_0x406478),Howler['mute'](!0x0);

},'unmute':function(_0x346df5){
this['parent'](_0x346df5),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x4f15c1,_0x35ffa9){
this['parent'](_0x4f15c1,_0x35ffa9);
for(var _0x289645 in _0x4f15c1){
var _0x1e263d=_0x4f15c1[_0x289645]['path'],_0x1e263d=new Howl({
'src':[_0x1e263d+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x1e263d+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x289645]=_0x1e263d;

}
},'play':function(_0x1d301d){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x1d301d)this['bgmPlaying']=!0x0,_0x1d301d['play']();
else{
if('string'===typeof _0x1d301d)this['bgmPlaying']=!0x0,this['soundList'][_0x1d301d]['play']();
else for(var _0x345c43 in this['soundList']){
this['soundList'][_0x345c43]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x1ceb86){
this['parent'](_0x1ceb86);
if(this['bgmPlaying']){
for(var _0x223c8b in this['soundList'])this['soundList'][_0x223c8b]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x5f02e2){
console['log']('howler',_0x5f02e2);
for(var _0x36a5a1 in this['soundList']){
if(0x0>_0x5f02e2){
this['soundList'][_0x36a5a1]['volume'](0x0);
break;

}isNaN(_0x5f02e2)?this['soundList'][_0x36a5a1]['volume'](0x1):0x1<_0x5f02e2?this['soundList'][_0x36a5a1]['volume'](0x1):this['soundList'][_0x36a5a1]['volume'](_0x5f02e2);

}
},'getVolume':function(){
for(var _0x1822d6 in this['soundList'])return this['soundList'][_0x1822d6]['volume']();

},'mute':function(_0x1a9a13){
this['parent'](_0x1a9a13),Howler['mute'](!0x0);

},'unmute':function(_0x517dd2){
this['parent'](_0x517dd2),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x5a5584,_0x171ef1){
this['parent'](_0x5a5584,_0x171ef1);
for(var _0x1586af in _0x5a5584){
this['soundList'][_0x1586af]=_0x1586af;
var _0x582e8f=_0x5a5584[_0x1586af]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x582e8f+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x582e8f+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x5a5584[_0x1586af]['startMp3'],'end':_0x5a5584[_0x1586af]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x18f187){
console['log']('jukebox:',_0x18f187),0x0>=_0x18f187?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x18f187)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x18f187?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x18f187);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x362226){
this['parent'](_0x362226),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x1be263){
this['parent'](_0x1be263),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x3aaf21){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x3bc4c0){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x4afc9d){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x3aaf21));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x3aaf21,this['initWebAudio'](_0x3aaf21));

},'initWebAudio':function(_0x2c107c){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x2c450a='start',_0x42652e='stop',_0x432bb1=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x432bb1['start']&&(_0x2c450a='noteOn'),this['webaudio']['compatibility']['start']=_0x2c450a,'function'!==typeof _0x432bb1['stop']&&(_0x42652e='noteOff'),this['webaudio']['compatibility']['stop']=_0x42652e;
for(var _0x1c6141 in _0x2c107c){
this['soundList'][_0x1c6141]=_0x1c6141;
var _0x42652e=_0x2c107c[_0x1c6141]['path'],_0x2c450a=_0x42652e+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x534454=_0x42652e+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x534454=_0x2c450a):(_0x42652e=navigator['userAgent']['toLowerCase'](),-0x1!=_0x42652e['indexOf']('safari')&&-0x1>=_0x42652e['indexOf']('chrome')&&(_0x534454=_0x2c450a),_0x42652e['indexOf']('win64')&&(_0x534454=_0x2c450a));
var _0x3ab5d0=new XMLHttpRequest();
_0x3ab5d0['open']('GET',_0x534454,!0x0),_0x3ab5d0['responseType']='arraybuffer',_0x3ab5d0['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x3ab5d0['response'],function(_0x263d5e){
this['webaudio']['buffer']=_0x263d5e,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x534454+'\x22.');

});

}['bind'](this),_0x3ab5d0['send']();
if(0x4==_0x3ab5d0['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x31cb76){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x2c107c));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x7ff016=function(){
var _0x31f7d4=webaudio['context'],_0x56781a=_0x31f7d4['createBuffer'](0x1,0x1,0x5622),_0x1b9b30=_0x31f7d4['createBufferSource']();
_0x1b9b30['buffer']=_0x56781a,_0x1b9b30['connect'](_0x31f7d4['destination']),'undefined'===typeof _0x1b9b30['start']?_0x1b9b30['noteOn'](0x0):_0x1b9b30['start'](0x0),setTimeout(function(){
(_0x1b9b30['playbackState']===_0x1b9b30['PLAYING_STATE']||_0x1b9b30['playbackState']===_0x1b9b30['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x7ff016,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x7ff016,!0x1);

}
},'initHTML5Audio':function(_0x58744a){
if(this['useHTML5Audio']&&this['audio']){
var _0x64024=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x64024['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x64024['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x64024['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x64024['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x64024['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x64024['canPlayType']('audio/x-m4a;
')||_0x64024['canPlayType']('audio/m4a;
')||_0x64024['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x64024['canPlayType']('audio/x-mp4;
')||_0x64024['canPlayType']('audio/mp4;
')||_0x64024['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x64024['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0xa65c0 in _0x58744a){
this['soundList'][_0xa65c0]=_0xa65c0;
var _0x44b1ea=_0x58744a[_0xa65c0]['path'],_0x64024=_0x44b1ea+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x44b1ea=_0x44b1ea+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x43b26f=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x43b26f=_0x64024:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x43b26f=_0x44b1ea);
if(_0x43b26f){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x43b26f=_0x44b1ea):(_0x58744a=navigator['userAgent']['toLowerCase'](),-0x1!=_0x58744a['indexOf']('safari')&&-0x1>=_0x58744a['indexOf']('chrome')&&(_0x43b26f=_0x44b1ea)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x43b26f,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x43b26f,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x319e7d=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x319e7d,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x319e7d,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x3b0fff,_0x296cbe){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x296cbe&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x78731c='start',_0x57fc66='stop',_0x119614=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x119614['start']&&(_0x78731c='noteOn'),this['webaudio']['compatibility']['start']=_0x78731c,'function'!==typeof _0x119614['stop']&&(_0x57fc66='noteOff'),this['webaudio']['compatibility']['stop']=_0x57fc66,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x3a94e8){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x3b0fff||isNaN(_0x3b0fff))_0x3b0fff=0x0,this['pausedTime']&&(_0x3b0fff=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x3b0fff,this['webaudio']['buffer']['duration']-_0x3b0fff),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x3b0fff));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x3b0fff);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0xb47fce=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x3b0fff)&&(_0x3b0fff=0x0,this['pausedTime']&&(_0x3b0fff=this['pausedTime'])),_0x78731c=this['_duration']-_0x3b0fff,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x432608=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x432608;

}this['play']();

}['bind'](this),0x3e8*_0x78731c+this['playDelay']),0x4===_0xb47fce['readyState']||!_0xb47fce['readyState']&&navigator['isCocoonJS'])_0xb47fce['readyState']=0x4,_0xb47fce['currentTime']=_0x3b0fff,_0xb47fce['muted']=this['muteFlag']||_0xb47fce['muted'],_0xb47fce['volume']=this['_volume'],setTimeout(function(){
_0xb47fce['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x37aafc=function(){
typeof('function'==this['play'])&&(this['play'](),_0xb47fce['removeEventListener']('canplaythrough',_0x37aafc,!0x1));

}['bind'](this);
_0xb47fce['addEventListener']('canplaythrough',_0x37aafc,!0x1);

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
var _0xbaa07b=this['audio'];
0x4==_0xbaa07b['readyState']&&(this['pausedTime']=_0xbaa07b['currentTime'],_0xbaa07b['currentTime']=0x0,_0xbaa07b['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x4bfa0a){
if(isNaN(_0x4bfa0a)||null==_0x4bfa0a)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x4bfa0a,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x37e05e){
this['parent'](_0x37e05e),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x2ee82c){
this['parent'](_0x2ee82c),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-info')['defines'](function(){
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
},'fall':{
'path':'media/audio/play/fall'
},'jump':{
'path':'media/audio/play/jump'
},'tap':{
'path':'media/audio/play/tap'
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
console['log']('Initiating\x20sound\x20handler'),this['initWindowHandler'](),ig['ua']['mobile']?(this['initPowerButtonFix'](),this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new JukeboxPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}))):(this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new ImpactMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}))),this['sfxPlayer']=new HowlerPlayer(this['soundInfo']['sfx']);

},'unlockWebAudio':function(){
Howler&&(Howler['ctx']&&'running'!==Howler['ctx']['state']&&Howler['ctx']['resume'](),Howler['_audioUnlocked']||'function'===typeof Howler['_unlockAudio']&&Howler['_unlockAudio']()),ig&&ig['webaudio_ctx']&&ig['webaudio_ctx']['state']&&'running'!==ig['webaudio_ctx']['state']&&ig['webaudio_ctx']['resume'](),ig['soundHandler']['bgmPlayer']['webaudio']&&ig['soundHandler']['bgmPlayer']['webaudio']['context']&&ig['soundHandler']['bgmPlayer']['webaudio']['context']['state']&&'running'!==ig['soundHandler']['bgmPlayer']['webaudio']['context']['state']&&ig['soundHandler']['bgmPlayer']['webaudio']['context']['resume']();

},'checkBGM':function(){
return this['bgmPlayer']['stayMuteFlag'];

},'checkSFX':function(){
return this['sfxPlayer']['stayMuteFlag'];

},'muteSFX':function(_0x3ccd65){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x3ccd65);

},'muteBGM':function(_0x3a6d0c){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x3a6d0c);

},'unmuteSFX':function(_0x545cab){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x545cab);

},'unmuteBGM':function(_0xcb7a89){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0xcb7a89);

},'muteAll':function(_0x37f8dc){
this['muteSFX'](_0x37f8dc),this['muteBGM'](_0x37f8dc);

},'unmuteAll':function(_0x3322e4){
this['unlockWebAudio'](),this['unmuteSFX'](_0x3322e4),this['unmuteBGM'](_0x3322e4);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'initWindowHandler':function(){
'true'===ig['domHandler']['getQueryVariable']('webview')?($(window)['focus'](function(){
ig['game']&&ig['game']['resumeGame'](),ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

}),$(window)['blur'](function(){
ig['game']&&ig['game']['pauseGame'](),ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

})):(window['onfocus']=function(){
ig['game']&&ig['game']['resumeGame'](),ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},window['onblur']=function(){
ig['game']&&ig['game']['pauseGame'](),ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

});

},'initPowerButtonFix':function(){
var _0xffbb8f=this['getHiddenProp']();
_0xffbb8f&&(_0xffbb8f=_0xffbb8f['replace'](/[H|h]idden/,'')+'visibilitychange',document['addEventListener'](_0xffbb8f,this['visChange'])),window['addEventListener']('pagehide',function(){
ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

},!0x1),window['addEventListener']('pageshow',function(){
ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},!0x1);

},'getHiddenProp':function(){
var _0x57d12=['webkit','moz','ms','o'];
if('hidden'in document)return'hidden';
for(var _0xa38d9f=0x0;
_0xa38d9f<_0x57d12['length'];
_0xa38d9f++)if(_0x57d12[_0xa38d9f]+'Hidden'in document)return _0x57d12[_0xa38d9f]+'Hidden';
return null;

},'isHidden':function(){
var _0x675a1e=this['getHiddenProp']();
return!_0x675a1e?!0x1:document[_0x675a1e];

},'visChange':function(){
ig['soundHandler']['isHidden']()?ig['soundHandler']&&ig['soundHandler']['forceMuteAll']():ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x794f8b;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x332258=this['bgmPlayer']['jukeboxPlayer'];
if(_0x332258){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x794f8b=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x44d08f=0.1;
ig['ua']['mobile']&&(_0x44d08f=0.115,ig['ua']['android']&&(_0x44d08f=0.45,_0x794f8b&&(_0x44d08f=0.3))),_0x332258['settings']['spritemap']['music']&&(_0x794f8b=_0x332258['settings']['spritemap']['music']['end']-_0x44d08f,_0x332258['getCurrentTime']()>=_0x794f8b&&(_0x794f8b=_0x332258['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x332258['play'](_0x794f8b,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x44d08f)):_0x332258['setCurrentTime'](_0x794f8b)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x794f8b=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x44d08f=0.1,ig['ua']['mobile']&&(_0x44d08f=0.115,ig['ua']['android']&&(_0x44d08f=0.45,_0x794f8b&&(_0x44d08f=0.3))),_0x332258=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x332258=0.05),ig['music']['currentTrack']&&(_0x794f8b=ig['music']['currentTrack']['duration']-_0x44d08f,ig['music']['currentTrack']['currentTime']>=_0x794f8b&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x332258,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x44d08f)):ig['music']['currentTrack']['currentTime']=_0x332258)));

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.visibility-handler')['requires']('plugins.audio.sound-handler')['defines'](function(){
ig['VisibilityHandler']=ig['Class']['extend']({
'version':'1.2.1','config':{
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
},'browserPrefixes':['o','ms','moz','webkit'],'activeOverlays':[],'browserPrefix':null,'hiddenPropertyName':null,'visibilityEventName':null,'visibilityStateName':null,'isShowingOverlay':!0x1,'isFocused':!0x1,'isPaused':!0x1,'init':function(){
this['initVisibilityHandler'](),this['initFocusHandler'](),this['initPageTransitionHandler'](),ig['visibilityHandler']=this;

},'pauseHandler':function(){
!0x0===this['config']['clearInputStateOnBlur']&&'undefined'!==typeof ig['input']&&null!==ig['input']&&'function'===typeof ig['input']['clearAllState']&&ig['input']['clearAllState'](),!0x0===this['config']['pauseOnBlur']&&('undefined'!==typeof wgl&&null!==wgl&&null!==wgl['system']&&'undefined'!==typeof wgl['system']&&'function'===typeof wgl['system']['stopRender']&&wgl['system']['stopRender'](),'undefined'!==typeof ig['game']&&null!==ig['game']&&'undefined'!==typeof ig['game']['pauseGame']&&ig['game']['pauseGame']()),!0x0===this['config']['muteOnBlur']&&'undefined'!==typeof ig['soundHandler']&&null!==ig['soundHandler']&&'function'===typeof ig['soundHandler']['forceMuteAll']&&ig['soundHandler']['forceMuteAll']();

},'resumeHandler':function(){
'undefined'!==typeof ig['input']&&null!==ig['input']&&'function'===typeof ig['input']['clearAllState']&&ig['input']['clearAllState'](),'undefined'!==typeof ig['game']&&null!==ig['game']&&('undefined'!==typeof ig['game']['resumeGame']&&ig['game']['resumeGame'](),'undefined'!==typeof wgl&&null!==wgl&&null!==wgl['system']&&'undefined'!==typeof wgl['system']&&'function'===typeof wgl['system']['startRender']&&wgl['system']['startRender']()),'undefined'!==typeof ig['soundHandler']&&null!==ig['soundHandler']&&'function'===typeof ig['soundHandler']['forceUnMuteAll']&&ig['soundHandler']['forceUnMuteAll']();

},'initVisibilityHandler':function(){
this['browserPrefix']=this['getBrowserPrefix'](),this['hiddenPropertyName']=this['getHiddenPropertyName'](this['browserPrefix']),this['visibilityEventName']=this['getVisibilityEventName'](this['browserPrefix']),this['visibilityStateName']=this['getVisibilityStateName'](this['browserPrefix']),this['visibilityEventName']&&document['addEventListener'](this['visibilityEventName'],this['onChange']['bind'](this),!0x0);

},'initFocusHandler':function(){
window['addEventListener']('blur',this['onChange']['bind'](this),!0x0),document['addEventListener']('blur',this['onChange']['bind'](this),!0x0),document['addEventListener']('focusout',this['onChange']['bind'](this),!0x0),window['addEventListener']('focus',this['onChange']['bind'](this),!0x0),document['addEventListener']('focus',this['onChange']['bind'](this),!0x0),document['addEventListener']('focusin',this['onChange']['bind'](this),!0x0);

},'initPageTransitionHandler':function(){
window['addEventListener']('pagehide',this['onChange']['bind'](this),!0x0),window['addEventListener']('pageshow',this['onChange']['bind'](this),!0x0);

},'getBrowserPrefix':function(){
var _0x3c18d7=null;
return this['browserPrefixes']['forEach'](function(_0x38496b){
if(this['getHiddenPropertyName'](_0x38496b)in document)return _0x3c18d7=_0x38496b;

}['bind'](this)),_0x3c18d7;

},'getHiddenPropertyName':function(_0x4a3b8f){
return _0x4a3b8f?_0x4a3b8f+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x5836bc){
return(_0x5836bc?_0x5836bc:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x14d914){
return _0x14d914?_0x14d914+'VisibilityState':'visibilityState';

},'hasView':function(){
return!(document[this['hiddenPropertyName']]||'visible'!==document[this['visibilityStateName']]);

},'hasFocus':function(){
return document['hasFocus']()||this['isFocused'];

},'addActiveOverlay':function(_0x43ab2a){
if(null===this['activeOverlays']||'undefined'===typeof this['activeOverlays'])this['activeOverlays']=[];
null===_0x43ab2a||'undefined'===typeof _0x43ab2a||!0x0!==this['activeOverlays']['includes'](_0x43ab2a)&&this['activeOverlays']['push'](_0x43ab2a);

},'removeActiveOverlay':function(_0x45dfab){
if(null===this['activeOverlays']||'undefined'===typeof this['activeOverlays'])this['activeOverlays']=[];
0x0>=this['activeOverlays']['length']||null===_0x45dfab||'undefined'===typeof _0x45dfab||!0x0===this['activeOverlays']['includes'](_0x45dfab)&&this['activeOverlays']['splice'](this['activeOverlays']['indexOf'](_0x45dfab),0x1);

},'onOverlayShow':function(_0x44daab){
null!==_0x44daab&&'undefined'!==typeof _0x44daab&&this['addActiveOverlay'](_0x44daab),0x0<this['activeOverlays']['length']&&(this['systemPaused'](),this['isShowingOverlay']=!0x0);

},'onOverlayHide':function(_0x389663){
null!==_0x389663&&'undefined'!==typeof _0x389663&&this['removeActiveOverlay'](_0x389663),0x0>=this['activeOverlays']['length']&&(this['isShowingOverlay']=!0x1,this['systemResumed']());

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

},'focus':function(_0x4613da){
window['focus']&&_0x4613da&&(document['activeElement']&&'function'===typeof document['activeElement']['blur']&&document['activeElement']['blur'](),window['focus']());

},'handleDelayedEvent':function(_0x534dc2){
if(!this['hasView']()||'pause'===_0x534dc2['type']||'pageHide'===_0x534dc2['type']||'blur'===_0x534dc2['type']||'focusout'===_0x534dc2['type']){
if('blur'===_0x534dc2['type']||'focusout'===_0x534dc2['type']){
var _0x38ff20=_0x534dc2['path']||_0x534dc2['composedPath']&&_0x534dc2['composedPath']();
if(_0x38ff20&&0x2<_0x38ff20['length']||_0x534dc2['srcElement']&&('INPUT'===_0x534dc2['srcElement']['tagName']||'TEXTAREA'===_0x534dc2['srcElement']['tagName']))return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x534dc2);

}if('focus'===_0x534dc2['type']||'focusin'===_0x534dc2['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x534dc2);

},'startDelayedEventHandler':function(_0x23a899){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x1abe67){
this['handleDelayedEvent'](_0x1abe67);

}['bind'](this,_0x23a899),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x23a899):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x3c6b0a){
this['handleDelayedEvent'](_0x3c6b0a);

}['bind'](this,_0x23a899),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x23a899):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x2f9346){
this['handleDelayedEvent'](_0x2f9346);

}['bind'](this,_0x23a899),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x23a899);

},'onChange':function(_0x11a318){
this['startDelayedEventHandler'](_0x11a318);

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

},'isSet':function(_0x2f55da){
return null!==this['get'](_0x2f55da);

},'initUnset':function(_0x858bc,_0x240c5a){
null===this['get'](_0x858bc)&&this['set'](_0x858bc,_0x240c5a);

},'get':function(_0x3b328d){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x3b328d));

}catch(_0x8922fc){
return window['localStorage']['getItem'](_0x3b328d);

}
},'getInt':function(_0x57cc3f){
return~~this['get'](_0x57cc3f);

},'getFloat':function(_0x431966){
return parseFloat(this['get'](_0x431966));

},'getBool':function(_0x35c073){
return!!this['get'](_0x35c073);

},'key':function(_0x40398d){
return this['isCapable']()?window['localStorage']['key'](_0x40398d):null;

},'set':function(_0xb3c0ca,_0x3d5c6d){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0xb3c0ca,JSON['stringify'](_0x3d5c6d));

}catch(_0x19dec1){
console['log'](_0x19dec1);

}
},'setHighest':function(_0xb64e92,_0x4c765a){
_0x4c765a>this['getFloat'](_0xb64e92)&&this['set'](_0xb64e92,_0x4c765a);

},'remove':function(_0x5b89d3){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x5b89d3);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.mouse')['defines'](function(){
Mouse=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'bindings':{
'click':[ig['KEY']['MOUSE1']]
},'init':function(){
ig['input']['initMouse']();
for(var _0x599133 in this['bindings']){
this[_0x599133]=_0x599133;
for(var _0x37bdfa=0x0;
_0x37bdfa<this['bindings'][_0x599133]['length'];
_0x37bdfa++)ig['input']['bind'](this['bindings'][_0x599133][_0x37bdfa],_0x599133);

}
},'getPos':function(){
return this['pos']['set'](ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x5eba2e in this['bindings']){
this[_0x5eba2e]=_0x5eba2e;
for(var _0x1afa4b=0x0;
_0x1afa4b<this['bindings'][_0x5eba2e]['length'];
_0x1afa4b++)ig['input']['bind'](this['bindings'][_0x5eba2e][_0x1afa4b],_0x5eba2e);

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
var _0x1d7967=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x1d7967&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x1d7967;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x1a7139){
return'object'==typeof _0x1a7139?_0x1a7139['pressed']:0x1==_0x1a7139;

},'buttonDown':function(_0x22cdbc){
if(_0x22cdbc=this['bindings'][_0x22cdbc])this['states'][_0x22cdbc]=!0x0,this['downLocks'][_0x22cdbc]||(this['presses'][_0x22cdbc]=!0x0,this['downLocks'][_0x22cdbc]=!0x0);

},'buttonUp':function(_0x1fb243){
if((_0x1fb243=this['bindings'][_0x1fb243])&&this['downLocks'][_0x1fb243]&&!this['upLocks'][_0x1fb243])this['states'][_0x1fb243]=!0x1,this['releases'][_0x1fb243]=!0x0,this['upLocks'][_0x1fb243]=!0x0;

},'clearPressed':function(){
for(var _0x312d70 in this['releases'])this['states'][_0x312d70]=!0x1,this['downLocks'][_0x312d70]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x164dc1,_0x5dfd82){
this['bindings'][_0x164dc1]=_0x5dfd82;

},'unbind':function(_0x3a5f58){
this['releases'][this['bindings'][_0x3a5f58]]=!0x0,this['bindings'][_0x3a5f58]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0xc17109){
return this['states'][_0xc17109];

},'pressed':function(_0x22eaa6){
return this['presses'][_0x22eaa6];

},'released':function(_0x5b4917){
return this['releases'][_0x5b4917];

},'clamp':function(_0x2395f1,_0x1da9c5,_0x1d1e22){
return _0x2395f1<_0x1da9c5?_0x1da9c5:_0x2395f1>_0x1d1e22?_0x1d1e22:_0x2395f1;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x32387b in this['bindings']){
for(var _0x527673=!0x1,_0x2487ea=0x0;
_0x2487ea<this['list']['length'];
_0x2487ea++){
var _0x347829=this['list'][_0x2487ea];
if(_0x347829&&_0x347829['buttons']&&this['buttonPressed'](_0x347829['buttons'][_0x32387b])){
_0x527673=!0x0;
break;

}
}_0x527673?this['buttonDown'](_0x32387b):this['buttonUp'](_0x32387b);

}for(_0x2487ea=0x0;
_0x2487ea<this['list']['length'];
_0x2487ea++)if((_0x347829=this['list'][_0x2487ea])&&_0x347829['axes']){
_0x32387b=_0x347829['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x527673=_0x347829['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x4e2706=_0x347829['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x347829=_0x347829['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x32387b)?0x0:_0x32387b,this['leftStick']['y']+=isNaN(_0x527673)?0x0:_0x527673,this['rightStick']['x']+=isNaN(_0x4e2706)?0x0:_0x4e2706,this['rightStick']['y']+=isNaN(_0x347829)?0x0:_0x347829;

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
for(var _0x21f5a5 in this['bindings'])for(var _0x2495f3=0x0;
_0x2495f3<this['bindings'][_0x21f5a5]['length'];
_0x2495f3++)ig['gamepadInput']['bind'](this['bindings'][_0x21f5a5][_0x2495f3],_0x21f5a5);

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
for(var _0x348b7a=[],_0x4d1797=0x0;
_0x4d1797<ig['multitouchInput']['touches']['length'];
_0x4d1797++){
var _0x424d01=ig['multitouchInput']['touches'][_0x4d1797];
_0x348b7a['push']({
'x':_0x424d01['x'],'y':_0x424d01['y']
});

}return _0x348b7a;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x4ef0cc){
if(ig['ua']['touchDevice']){
var _0x309415=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4d0c47=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x309415=ig['system']['scale']*(_0x309415/ ig['system']['realWidth']),_0x4d0c47=ig['system']['scale']*(_0x4d0c47/ ig['system']['realHeight']);
if(_0x4ef0cc['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x4ef0cc['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x200f11={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x200f11=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x25a97b=0x0;
_0x25a97b<_0x4ef0cc['touches']['length'];
_0x25a97b++){
var _0x20ef5f=_0x4ef0cc['touches'][_0x25a97b];
_0x20ef5f&&this['touches']['push']({
'x':(_0x20ef5f['clientX']-_0x200f11['left'])/_0x309415,'y':(_0x20ef5f['clientY']-_0x200f11['top'])/_0x4d0c47
});

}
}else this['windowMove'](_0x4ef0cc);

}
},'touchdown':function(_0x38fcf7){
var _0x482cc0=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4825e4=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x482cc0=ig['system']['scale']*(_0x482cc0/ ig['system']['realWidth']),_0x4825e4=ig['system']['scale']*(_0x4825e4/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x38fcf7);
else{
if(ig['ua']['touchDevice']&&_0x38fcf7['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x38fcf7['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x532a59={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x532a59=ig['system']['canvas']['getBoundingClientRect']());
for(var _0xd11cf3=0x0;
_0xd11cf3<_0x38fcf7['touches']['length'];
_0xd11cf3++){
var _0x1bb08d=_0x38fcf7['touches'][_0xd11cf3];
_0x1bb08d&&this['touches']['push']({
'x':(_0x1bb08d['clientX']-_0x532a59['left'])/_0x482cc0,'y':(_0x1bb08d['clientY']-_0x532a59['top'])/_0x4825e4
});

}
}
}
},'touchup':function(_0x3d340d){
var _0x1e4816=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x1e4816=ig['system']['scale']*(_0x1e4816/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x3d340d);
else{
this['lastEventUp']=_0x3d340d;
var _0x56fd7a={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x56fd7a=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x3d340d=(_0x3d340d['changedTouches'][0x0]['clientX']-_0x56fd7a['left'])/_0x1e4816;
for(_0x1e4816=0x0;
_0x1e4816<this['touches']['length'];
_0x1e4816++)this['touches'][_0x1e4816]['x']>=_0x3d340d-0x28&&this['touches'][_0x1e4816]['x']<=_0x3d340d+0x28&&this['touches']['splice'](_0x1e4816,0x1);

}
}
},'windowKeyDown':function(_0x33fd79){
var _0x5a1087=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x34fb7e=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5a1087=ig['system']['scale']*(_0x5a1087/ ig['system']['realWidth']),_0x34fb7e=ig['system']['scale']*(_0x34fb7e/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x4f2a5f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4f2a5f=ig['system']['canvas']['getBoundingClientRect']()),_0x33fd79=_0x33fd79['changedTouches']?_0x33fd79['changedTouches']:[_0x33fd79];
for(var _0x42fee0=0x0;
_0x42fee0<_0x33fd79['length'];
++_0x42fee0){
for(var _0x38eef3=_0x33fd79[_0x42fee0],_0x40ab2d='undefined'!=typeof _0x38eef3['identifier']?_0x38eef3['identifier']:'undefined'!=typeof _0x38eef3['pointerId']?_0x38eef3['pointerId']:0x1,_0x272a6a=(_0x38eef3['clientX']-_0x4f2a5f['left'])/_0x5a1087,_0x38eef3=(_0x38eef3['clientY']-_0x4f2a5f['top'])/_0x34fb7e,_0x1616d6=0x0;
_0x1616d6<this['touches']['length'];
++_0x1616d6)this['touches'][_0x1616d6]['identifier']==_0x40ab2d&&this['touches']['splice'](_0x1616d6,0x1);
this['touches']['push']({
'x':_0x272a6a,'y':_0x38eef3,'identifier':_0x40ab2d
});

}for(_0x5a1087=0x0;
_0x5a1087<this['touches']['length'];
_0x5a1087++);

}
},'windowKeyUp':function(_0x35f3b1){
_0x35f3b1='undefined'!=typeof _0x35f3b1['identifier']?_0x35f3b1['identifier']:'undefined'!=typeof _0x35f3b1['pointerId']?_0x35f3b1['pointerId']:0x1;
for(var _0x5ec3bb=0x0;
_0x5ec3bb<this['touches']['length'];
++_0x5ec3bb)this['touches'][_0x5ec3bb]['identifier']==_0x35f3b1&&this['touches']['splice'](_0x5ec3bb,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();

},'windowMove':function(_0xd6620){
var _0x4ba53f=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x41028d=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4ba53f=ig['system']['scale']*(_0x4ba53f/ ig['system']['realWidth']),_0x41028d=ig['system']['scale']*(_0x41028d/ ig['system']['realHeight']),_0xb06659={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xb06659=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x49e7bc='undefined'!=typeof _0xd6620['identifier']?_0xd6620['identifier']:'undefined'!=typeof _0xd6620['pointerId']?_0xd6620['pointerId']:0x1,_0x2dd5f5=0x0;
_0x2dd5f5<this['touches']['length'];
++_0x2dd5f5)if(this['touches'][_0x2dd5f5]['identifier']==_0x49e7bc){
var _0x5455a8=(_0xd6620['clientY']-_0xb06659['top'])/_0x41028d;
this['touches'][_0x2dd5f5]['x']=(_0xd6620['clientX']-_0xb06659['left'])/_0x4ba53f,this['touches'][_0x2dd5f5]['y']=_0x5455a8;

}
}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x2e5d94,_0x3bc03d){
null===this['get'](_0x2e5d94)&&this['set'](_0x2e5d94,_0x3bc03d);

},'set':function(_0x480c80,_0x33168c){
this['tempData'][_0x480c80]=JSON['stringify'](_0x33168c);

},'setHighest':function(_0x6d1ee2,_0xb17de3){
_0xb17de3>this['getFloat'](_0x6d1ee2)&&this['set'](_0x6d1ee2,_0xb17de3);

},'get':function(_0x2e73a3){
return'undefined'==typeof this['tempData'][_0x2e73a3]?null:JSON['parse'](this['tempData'][_0x2e73a3]);

},'getInt':function(_0x41ce15){
return~~this['get'](_0x41ce15);

},'getFloat':function(_0x13356d){
return parseFloat(this['get'](_0x13356d));

},'getBool':function(_0x234edd){
return!!this['get'](_0x234edd);

},'isSet':function(_0x147747){
return null!==this['get'](_0x147747);

},'remove':function(_0x4a1b64){
delete this['tempData'][_0x4a1b64];

},'clear':function(){
this['tempData']={

};

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.io-manager')['requires']('plugins.io.storage','plugins.io.mouse','plugins.io.keyboard','plugins.io.gamepad','plugins.io.multitouch','plugins.io.multitouch-input','plugins.io.gamepad-input','plugins.io.fake-storage')['defines'](function(){
IoManager=ig['Class']['extend']({
'storage':null,'localStorageSupport':!0x1,'mouse':null,'keyboard':null,'multitouch':null,'gamepad':null,'init':function(){
ig['multitouchInput']=new ig['MultitouchInput'](),ig['gamepadInput']=new ig['GamepadInput'](),this['unbindAll'](),this['initStorage'](),this['initMouse'](),this['initKeyboard']();

},'unbindAll':function(){
ig['input']['unbindAll'](),ig['gamepadInput']['unbindAll']();

},'initStorage':function(){
try{
window['localStorage']['setItem']('test','test'),this['storage']=new ig['Storage']();

}catch(_0xd53fe7){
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

},'press':function(_0x21167a){
return ig['input']['pressed'](_0x21167a)||this['gamepad']&&this['gamepad']['press'](_0x21167a)?!0x0:!0x1;

},'held':function(_0xd134e3){
return ig['input']['state'](_0xd134e3)||this['gamepad']&&this['gamepad']['state'](_0xd134e3)?!0x0:!0x1;

},'release':function(_0x288094){
return ig['input']['released'](_0x288094)||this['gamepad']&&this['gamepad']['released'](_0x288094)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x20a850,_0x180b9d,_0x2ea930,_0x2c4f13,_0x235d7d){
return _0x20a850['x']>_0x180b9d+_0x2c4f13||_0x20a850['x']<_0x180b9d||_0x20a850['y']>_0x2ea930+_0x235d7d||_0x20a850['y']<_0x2ea930?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x24f028){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x231905){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x231905);

},'storageGet':function(_0x2a9fca){
return!this['localStorageSupport']?null:this['storage']['get'](_0x2a9fca);

},'storageSet':function(_0x1381ad,_0xddb5c5){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x1381ad,_0xddb5c5);

},'assert':function(_0x45517a,_0x606a8e,_0x126553){
if(_0x606a8e!==_0x126553)throw'actualValue:'+_0x606a8e+'\x20not\x20equal\x20to\x20testValue:'+_0x126553+'\x20at\x20'+_0x45517a;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.storage-manager')['requires']('impact.game','plugins.io.io-manager')['defines'](function(){
ig['Game']['prototype']['name']='MJS-Game',ig['Game']['prototype']['version']='1.0',ig['Game']['prototype']['sessionData']={

},ig['Game']['prototype']['initData']=function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x0
};

},ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

},ig['Game']['prototype']['loadAll']=function(){
var _0x46ecb8=this['storage']['get'](this['storageName']);
if(null===_0x46ecb8||'undefined'===typeof _0x46ecb8)_0x46ecb8=this['initData']();
for(var _0x51b912 in _0x46ecb8)this['sessionData'][_0x51b912]=_0x46ecb8[_0x51b912];
this['storage']['set'](this['storageName'],_0x46ecb8);

},ig['Game']['prototype']['saveAll']=function(){
var _0xac03d9=this['storage']['get'](this['storageName']),_0x1a66a0;
for(_0x1a66a0 in _0xac03d9)_0xac03d9[_0x1a66a0]=this['sessionData'][_0x1a66a0];
this['storage']['set'](this['storageName'],_0xac03d9);

},ig['Game']['prototype']['load']=function(_0x7a4ec5){
return this['storage']['get'](this['storageName'])[_0x7a4ec5];

},ig['Game']['prototype']['save']=function(_0x40bd15,_0x3f22b){
var _0x33741d=this['storage']['get'](this['storageName']);
_0x33741d[_0x40bd15]=_0x3f22b,this['storage']['set'](this['storageName'],_0x33741d);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','frameBG':new ig['Image']('media/graphics/game/frame-bg.png'),'frameFill':new ig['Image']('media/graphics/game/frame-fill.png'),'title':new ig['Image']('media/graphics/game/title.png'),'imageSky':new ig['Image']('media/graphics/game/bg-0.jpg'),'init':function(_0x9ea54f,_0x44fb3a){
this['parent'](_0x9ea54f,_0x44fb3a),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent'](),this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}['bind'](this)):ig['system']['setGame'](MyGame),this['draw']();

},'tapToStartDiv':function(_0x2e1d35){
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
\x20font-family:\x20grobold;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>',(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&console['log']('sizeHandler'));

}catch(_0x220736){
console['log'](_0x220736);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['desktopCoverDIV']['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x2e1d35&&_0x2e1d35();

}['bind'](this));

}
},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
var _0x5ef4d2=ig['system']['context'];
_0x5ef4d2['save'](),this['drawBG'](),this['frameBG']['draw'](0.5*(ig['system']['width']-this['frameBG']['width']),ig['system']['height']-0x4b,0x0,0x0,this['frameBG']['width'],this['frameBG']['height']),0x0>=this['_drawStatus']?this['_drawStatus']:0x1<this['_drawStatus']&&(this['_drawStatus']=0x1);
var _0x257830=this['_drawStatus']*this['frameFill']['width'],_0x516589=this['frameFill']['height'];
!(0x0>=_0x257830)&&!(0x0>=_0x516589)&&(this['frameFill']['draw'](0.5*(ig['system']['width']-this['frameFill']['width']),ig['system']['height']-0x4b,0x0,0x0,_0x257830,_0x516589,_0x257830,_0x516589),_0x5ef4d2['restore'](),this['drawTitle'](),this['drawVersion']());

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x1f5127=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x1f5127['save'](),_0x1f5127['textBaseline']='bottom',_0x1f5127['textAlign']='left',_0x1f5127['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x1f5127['fillStyle']=fillStyle||'#ffffff',_0x1f5127['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x1f5127['restore']();

}
},'drawTitle':function(){
var _0x15b665=ig['system']['context'];
_0x15b665['save'](),_0x15b665['translate'](0.5*ig['system']['width']-0x14,0xfa),ig['ua']['mobile']&&_0x15b665['scale'](0.75,0.75),this['title']['draw'](-0.5*this['title']['width'],-0.5*this['title']['height']),_0x15b665['restore']();

},'drawBG':function(){
var _0x5e5871=ig['system']['context'];
_0x5e5871['save'](),this['imageSky']['draw'](0x0,ig['system']['height']-this['imageSky']['height']),_0x5e5871['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0xb3643d){
for(var _0x52070b=0x0;
_0x52070b<this['length'];
++_0x52070b)if(this[_0x52070b]===_0xb3643d)return _0x52070b;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x3e94d7=[],_0x34af8e=0x0;
_0x34af8e<this['tweens']['length'];
_0x34af8e++)this['tweens'][_0x34af8e]['update'](),this['tweens'][_0x34af8e]['complete']||_0x3e94d7['push'](this['tweens'][_0x34af8e]);
this['tweens']=_0x3e94d7;

}
},ig['Entity']['prototype']['tween']=function(_0x1bebf4,_0x385f4e,_0x34cc64){
return _0x1bebf4=new ig['Tween'](this,_0x1bebf4,_0x385f4e,_0x34cc64),this['tweens']['push'](_0x1bebf4),_0x1bebf4;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x151526=0x0;
_0x151526<this['tweens']['length'];
_0x151526++)this['tweens'][_0x151526]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x3f41b2=0x0;
_0x3f41b2<this['tweens']['length'];
_0x3f41b2++)this['tweens'][_0x3f41b2]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x5da089){
for(var _0x451b6e=0x0;
_0x451b6e<this['tweens']['length'];
_0x451b6e++)this['tweens'][_0x451b6e]['stop'](_0x5da089);

},ig['Tween']=function(_0x4b8cae,_0x360eac,_0x590852,_0x22e5e1){
var _0x377296={

},_0x29ee51={

},_0x15d49f={

},_0x2770c3=0x0,_0x52945a=!0x1,_0x5b9048=!0x1,_0x458c5b=!0x1;
this['duration']=_0x590852,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x22e5e1),this['loopNum']=this['loopCount'],this['chain']=function(_0x25de0a){
_0x458c5b=_0x25de0a;

},this['initEnd']=function(_0x38a053,_0x39376f,_0x379446){
if('object'!==typeof _0x39376f[_0x38a053])_0x379446[_0x38a053]=_0x39376f[_0x38a053];
else{
for(subprop in _0x39376f[_0x38a053])_0x379446[_0x38a053]||(_0x379446[_0x38a053]={

}),this['initEnd'](subprop,_0x39376f[_0x38a053],_0x379446[_0x38a053]);

}
},this['initStart']=function(_0x5d2ec9,_0xbb6678,_0x4006c8,_0x302ce3){
if('object'!==typeof _0x4006c8[_0x5d2ec9])'undefined'!==typeof _0xbb6678[_0x5d2ec9]&&(_0x302ce3[_0x5d2ec9]=_0x4006c8[_0x5d2ec9]);
else{
for(subprop in _0x4006c8[_0x5d2ec9])_0x302ce3[_0x5d2ec9]||(_0x302ce3[_0x5d2ec9]={

}),'undefined'!==typeof _0xbb6678[_0x5d2ec9]&&this['initStart'](subprop,_0xbb6678[_0x5d2ec9],_0x4006c8[_0x5d2ec9],_0x302ce3[_0x5d2ec9]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x2770c3=0x0,-0x1==_0x4b8cae['tweens']['indexOf'](this)&&_0x4b8cae['tweens']['push'](this),_0x5b9048=!0x0,_0x52945a=new ig['Timer']();
for(var _0x7c510d in _0x360eac)this['initEnd'](_0x7c510d,_0x360eac,_0x29ee51);
for(_0x7c510d in _0x29ee51)this['initStart'](_0x7c510d,_0x29ee51,_0x4b8cae,_0x377296),this['initDelta'](_0x7c510d,_0x15d49f,_0x4b8cae,_0x29ee51);

},this['initDelta']=function(_0x360331,_0x24ea47,_0x330a5c,_0x29b666){
if('object'!==typeof _0x29b666[_0x360331])_0x24ea47[_0x360331]=_0x29b666[_0x360331]-_0x330a5c[_0x360331];
else{
for(subprop in _0x29b666[_0x360331])_0x24ea47[_0x360331]||(_0x24ea47[_0x360331]={

}),this['initDelta'](subprop,_0x24ea47[_0x360331],_0x330a5c[_0x360331],_0x29b666[_0x360331]);

}
},this['propUpdate']=function(_0x35d55a,_0xe5d857,_0x527b56,_0x231622,_0x536328){
if('object'!==typeof _0x527b56[_0x35d55a])_0xe5d857[_0x35d55a]='undefined'!=typeof _0x527b56[_0x35d55a]?_0x527b56[_0x35d55a]+_0x231622[_0x35d55a]*_0x536328:_0xe5d857[_0x35d55a];
else{
for(subprop in _0x527b56[_0x35d55a])this['propUpdate'](subprop,_0xe5d857[_0x35d55a],_0x527b56[_0x35d55a],_0x231622[_0x35d55a],_0x536328);

}
},this['propSet']=function(_0x2efe6a,_0x285d57,_0x4c9069){
if('object'!==typeof _0x285d57[_0x2efe6a])_0x4c9069[_0x2efe6a]=_0x285d57[_0x2efe6a];
else{
for(subprop in _0x285d57[_0x2efe6a])_0x4c9069[_0x2efe6a]||(_0x4c9069[_0x2efe6a]={

}),this['propSet'](subprop,_0x285d57[_0x2efe6a],_0x4c9069[_0x2efe6a]);

}
},this['update']=function(){
if(!_0x5b9048)return!0x1;
if(this['delay']){
if(_0x52945a['delta']()<this['delay'])return;
this['delay']=0x0,_0x52945a['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x2fc978=(_0x52945a['delta']()+_0x2770c3)/this['duration'],_0x2fc978=0x1<_0x2fc978?0x1:_0x2fc978,_0x118114=this['easing'](_0x2fc978);
for(property in _0x15d49f)this['propUpdate'](property,_0x4b8cae,_0x377296,_0x15d49f,_0x118114);
if(0x1<=_0x2fc978){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x458c5b&&_0x458c5b['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x377296)this['propSet'](property,_0x377296,_0x4b8cae);
_0x2770c3=0x0,_0x52945a['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x2fc978={

},_0x118114={

},ig['merge'](_0x2fc978,_0x29ee51),ig['merge'](_0x118114,_0x377296),ig['merge'](_0x377296,_0x2fc978),ig['merge'](_0x29ee51,_0x118114);
for(property in _0x29ee51)this['initDelta'](property,_0x15d49f,_0x4b8cae,_0x29ee51);
_0x2770c3=0x0,_0x52945a['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x52945a&&_0x52945a['delta']&&(_0x2770c3+=_0x52945a['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x52945a&&_0x52945a['reset']&&_0x52945a['reset']();

},this['stop']=function(_0x573218){
_0x573218&&(this['loop']=this['complete']=this['paused']=!0x1,_0x2770c3+=_0x590852,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x5e93e0){
return _0x5e93e0;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x3c1d18){
return _0x3c1d18*_0x3c1d18;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x324df3){
return-_0x324df3*(_0x324df3-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x1bccc3){
return 0x1>(_0x1bccc3*=0x2)?0.5*_0x1bccc3*_0x1bccc3:-0.5*(--_0x1bccc3*(_0x1bccc3-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x14ec00){
return _0x14ec00*_0x14ec00*_0x14ec00;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x5a0269){
return--_0x5a0269*_0x5a0269*_0x5a0269+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x3223b8){
return 0x1>(_0x3223b8*=0x2)?0.5*_0x3223b8*_0x3223b8*_0x3223b8:0.5*((_0x3223b8-=0x2)*_0x3223b8*_0x3223b8+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x37cf83){
return _0x37cf83*_0x37cf83*_0x37cf83*_0x37cf83;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x1d2ee9){
return-(--_0x1d2ee9*_0x1d2ee9*_0x1d2ee9*_0x1d2ee9-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x3d2bdb){
return 0x1>(_0x3d2bdb*=0x2)?0.5*_0x3d2bdb*_0x3d2bdb*_0x3d2bdb*_0x3d2bdb:-0.5*((_0x3d2bdb-=0x2)*_0x3d2bdb*_0x3d2bdb*_0x3d2bdb-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x231a68){
return _0x231a68*_0x231a68*_0x231a68*_0x231a68*_0x231a68;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x3a35a5){
return(_0x3a35a5-=0x1)*_0x3a35a5*_0x3a35a5*_0x3a35a5*_0x3a35a5+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x276cfc){
return 0x1>(_0x276cfc*=0x2)?0.5*_0x276cfc*_0x276cfc*_0x276cfc*_0x276cfc*_0x276cfc:0.5*((_0x276cfc-=0x2)*_0x276cfc*_0x276cfc*_0x276cfc*_0x276cfc+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x2dfae4){
return-Math['cos'](_0x2dfae4*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x3637bb){
return Math['sin'](_0x3637bb*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0xf3702a){
return-0.5*(Math['cos'](Math['PI']*_0xf3702a)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x4546d6){
return 0x0==_0x4546d6?0x0:Math['pow'](0x2,0xa*(_0x4546d6-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0xafb768){
return 0x1==_0xafb768?0x1:-Math['pow'](0x2,-0xa*_0xafb768)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x39af2a){
return 0x0==_0x39af2a?0x0:0x1==_0x39af2a?0x1:0x1>(_0x39af2a*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x39af2a-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x39af2a-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x5af331){
return-(Math['sqrt'](0x1-_0x5af331*_0x5af331)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x5c20cd){
return Math['sqrt'](0x1- --_0x5c20cd*_0x5c20cd);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x56bb34){
return 0x1>(_0x56bb34/=0.5)?-0.5*(Math['sqrt'](0x1-_0x56bb34*_0x56bb34)-0x1):0.5*(Math['sqrt'](0x1-(_0x56bb34-=0x2)*_0x56bb34)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0xb771d0){
var _0x14786f,_0x48bc0c=0.1,_0x44a6f3=0.4;
if(0x0==_0xb771d0)return 0x0;
if(0x1==_0xb771d0)return 0x1;
return _0x44a6f3||(_0x44a6f3=0.3),!_0x48bc0c||0x1>_0x48bc0c?(_0x48bc0c=0x1,_0x14786f=_0x44a6f3/0x4):_0x14786f=_0x44a6f3/(0x2*Math['PI'])*Math['asin'](0x1/_0x48bc0c),-(_0x48bc0c*Math['pow'](0x2,0xa*(_0xb771d0-=0x1))*Math['sin'](0x2*(_0xb771d0-_0x14786f)*Math['PI']/_0x44a6f3));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x450c4a){
var _0x3e3af4,_0x461d66=0.1,_0x3d2478=0.4;
if(0x0==_0x450c4a)return 0x0;
if(0x1==_0x450c4a)return 0x1;
return _0x3d2478||(_0x3d2478=0.3),!_0x461d66||0x1>_0x461d66?(_0x461d66=0x1,_0x3e3af4=_0x3d2478/0x4):_0x3e3af4=_0x3d2478/(0x2*Math['PI'])*Math['asin'](0x1/_0x461d66),_0x461d66*Math['pow'](0x2,-0xa*_0x450c4a)*Math['sin'](0x2*(_0x450c4a-_0x3e3af4)*Math['PI']/_0x3d2478)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x67b7b2){
var _0x1a69c0,_0x4415dd=0.1,_0x712353=0.4;
if(0x0==_0x67b7b2)return 0x0;
if(0x1==_0x67b7b2)return 0x1;
return _0x712353||(_0x712353=0.3),!_0x4415dd||0x1>_0x4415dd?(_0x4415dd=0x1,_0x1a69c0=_0x712353/0x4):_0x1a69c0=_0x712353/(0x2*Math['PI'])*Math['asin'](0x1/_0x4415dd),0x1>(_0x67b7b2*=0x2)?-0.5*_0x4415dd*Math['pow'](0x2,0xa*(_0x67b7b2-=0x1))*Math['sin'](0x2*(_0x67b7b2-_0x1a69c0)*Math['PI']/_0x712353):0.5*_0x4415dd*Math['pow'](0x2,-0xa*(_0x67b7b2-=0x1))*Math['sin'](0x2*(_0x67b7b2-_0x1a69c0)*Math['PI']/_0x712353)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x5dfed6){
return _0x5dfed6*_0x5dfed6*(2.70158*_0x5dfed6-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x214132){
return(_0x214132-=0x1)*_0x214132*(2.70158*_0x214132+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x352be8){
return 0x1>(_0x352be8*=0x2)?0.5*_0x352be8*_0x352be8*(3.5949095*_0x352be8-2.5949095):0.5*((_0x352be8-=0x2)*_0x352be8*(3.5949095*_0x352be8+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x547977){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x547977);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x168622){
return(_0x168622/=0x1)<0x1/2.75?7.5625*_0x168622*_0x168622:_0x168622<0x2/2.75?7.5625*(_0x168622-=1.5/2.75)*_0x168622+0.75:_0x168622<2.5/2.75?7.5625*(_0x168622-=2.25/2.75)*_0x168622+0.9375:7.5625*(_0x168622-=2.625/2.75)*_0x168622+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x320b41){
return 0.5>_0x320b41?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x320b41):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x320b41-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x586f27,_0x40c568){
var _0xb044e9=_0x586f27['length']-0x1,_0x4b6264=_0xb044e9*_0x40c568,_0x4f2097=Math['floor'](_0x4b6264),_0x2554d0=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x40c568?_0x2554d0(_0x586f27[0x0],_0x586f27[0x1],_0x4b6264):0x1<_0x40c568?_0x2554d0(_0x586f27[_0xb044e9],_0x586f27[_0xb044e9-0x1],_0xb044e9-_0x4b6264):_0x2554d0(_0x586f27[_0x4f2097],_0x586f27[_0x4f2097+0x1>_0xb044e9?_0xb044e9:_0x4f2097+0x1],_0x4b6264-_0x4f2097);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x4797b0){
this['standing']=!0x1,_0x4797b0['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x4797b0['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x4797b0['collision']['slope']){
var _0x228a74=_0x4797b0['collision']['slope'];
if(0x0<this['bounciness']){
var _0x4bc952=this['vel']['x']*_0x228a74['nx']+this['vel']['y']*_0x228a74['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x228a74['nx']*_0x4bc952)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x228a74['ny']*_0x4bc952)*this['bounciness'];

}else _0x4bc952=(this['vel']['x']*_0x228a74['x']+this['vel']['y']*_0x228a74['y'])/(_0x228a74['x']*_0x228a74['x']+_0x228a74['y']*_0x228a74['y']),this['vel']['x']=_0x228a74['x']*_0x4bc952,this['vel']['y']=_0x228a74['y']*_0x4bc952,_0x228a74=Math['atan2'](_0x228a74['x'],_0x228a74['y']),_0x228a74>this['slopeStanding']['min']&&_0x228a74<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x4797b0['pos']['x'],this['pos']['y']=_0x4797b0['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x25fb4a){
for(var _0x57442d=0x0;
_0x57442d<this['length'];
++_0x57442d)if(this[_0x57442d]===_0x25fb4a)return _0x57442d;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x2542b1){
this['_tweens']['push'](_0x2542b1);

},'remove':function(_0x2b3c5f){
_0x2b3c5f=this['_tweens']['indexOf'](_0x2b3c5f),-0x1!==_0x2b3c5f&&this['_tweens']['splice'](_0x2b3c5f,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x19b21e=0x0,_0x42b6aa=null;
_0x19b21e<this['_tweens']['length'];
)_0x42b6aa=this['_tweens'][_0x19b21e],_0x42b6aa['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x42b6aa),_0x42b6aa['pause']()),_0x19b21e++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x1af1fd=0x0;
_0x1af1fd<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x1af1fd]['resume'](),_0x1af1fd++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x5cd33d,_0x4af8c0){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x18fb5b=0x0;
for(_0x5cd33d=void 0x0!==_0x5cd33d?_0x5cd33d:ig['game']['tweens']['now']();
_0x18fb5b<this['_tweens']['length'];
)this['_tweens'][_0x18fb5b]['update'](_0x5cd33d)||_0x4af8c0?_0x18fb5b++:this['_tweens']['splice'](_0x18fb5b,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x478bbf){
this['_object']=_0x478bbf;

},'to':function(_0x3d616a,_0xddf7fd){
return this['_valuesEnd']=_0x3d616a,void 0x0!==_0xddf7fd&&(this['_duration']=_0xddf7fd),this;

},'start':function(_0x2bef22){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x2bef22?_0x2bef22:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x2ab750 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x2ab750]instanceof Array){
if(0x0===this['_valuesEnd'][_0x2ab750]['length'])continue;
this['_valuesEnd'][_0x2ab750]=[this['_object'][_0x2ab750]]['concat'](this['_valuesEnd'][_0x2ab750]);

}void 0x0!==this['_object'][_0x2ab750]&&(this['_valuesStart'][_0x2ab750]=this['_object'][_0x2ab750],!0x1===this['_valuesStart'][_0x2ab750]instanceof Array&&(this['_valuesStart'][_0x2ab750]*=0x1),this['_valuesStartRepeat'][_0x2ab750]=this['_valuesStart'][_0x2ab750]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x52abde=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x52abde,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x2987d9=0x0,_0x46275a=this['_chainedTweens']['length'];
_0x2987d9<_0x46275a;
_0x2987d9++)this['_chainedTweens'][_0x2987d9]['stop']();

},'delay':function(_0x5de7a9){
return this['_delayTime']=_0x5de7a9,this;

},'repeat':function(_0x50375a){
return this['_repeat']=_0x50375a,this;

},'repeatDelay':function(_0x2f1675){
return this['_repeatDelayTime']=_0x2f1675,this;

},'yoyo':function(_0x22998e){
return this['_yoyo']=_0x22998e,this;

},'easing':function(_0xac89a2){
return this['_easingFunction']=_0xac89a2,this;

},'interpolation':function(_0x38cc87){
return this['_interpolationFunction']=_0x38cc87,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x260cb9){
return this['_onStartCallback']=_0x260cb9,this;

},'onUpdate':function(_0x280c61){
return this['_onUpdateCallback']=_0x280c61,this;

},'onComplete':function(_0x2ca00b){
return this['_onCompleteCallback']=_0x2ca00b,this;

},'onStop':function(_0x1c077e){
return this['_onStopCallback']=_0x1c077e,this;

},'onPause':function(_0x2590e2){
return this['_onPauseCallback']=_0x2590e2,this;

},'onResume':function(_0x231e44){
return this['_onResumeCallback']=_0x231e44,this;

},'update':function(_0x183f61){
var _0x864b21,_0x152fba,_0x7f6809;
if(_0x183f61<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x152fba=(_0x183f61-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x152fba=0x1<_0x152fba?0x1:_0x152fba,_0x7f6809=this['_easingFunction'](_0x152fba);
for(_0x864b21 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x864b21]){
var _0x177c28=this['_valuesStart'][_0x864b21]||0x0,_0x2312f5=this['_valuesEnd'][_0x864b21];
_0x2312f5 instanceof Array?this['_object'][_0x864b21]=this['_interpolationFunction'](_0x2312f5,_0x7f6809):('string'===typeof _0x2312f5&&(_0x2312f5='+'===_0x2312f5['charAt'](0x0)||'-'===_0x2312f5['charAt'](0x0)?_0x177c28+parseFloat(_0x2312f5):parseFloat(_0x2312f5)),'number'===typeof _0x2312f5&&(this['_object'][_0x864b21]=_0x177c28+(_0x2312f5-_0x177c28)*_0x7f6809));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x7f6809);
if(0x1===_0x152fba){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x864b21 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x864b21]&&(this['_valuesStartRepeat'][_0x864b21]=_valuesStartRepeat[_0x864b21]+parseFloat(_valuesEnd[_0x864b21])),this['_yoyo']&&(_0x152fba=this['_valuesStartRepeat'][_0x864b21],this['_valuesStartRepeat'][_0x864b21]=this['_valuesEnd'][_0x864b21],this['_valuesEnd'][_0x864b21]=_0x152fba),this['_valuesStart'][_0x864b21]=this['_valuesStartRepeat'][_0x864b21];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x183f61+this['_repeatDelayTime']:_0x183f61+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x183f61=0x0;
for(_0x864b21=this['_chainedTweens']['length'];
_0x183f61<_0x864b21;
_0x183f61++)this['_chainedTweens'][_0x183f61]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x528965=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x1029a0,_0x4ca8b3){
var _0x42c112=_0x1029a0['length']-0x1,_0x3722d0=_0x42c112*_0x4ca8b3,_0x15e457=Math['floor'](_0x3722d0),_0x1aa114=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x4ca8b3?_0x1aa114(_0x1029a0[0x0],_0x1029a0[0x1],_0x3722d0):0x1<_0x4ca8b3?_0x1aa114(_0x1029a0[_0x42c112],_0x1029a0[_0x42c112-0x1],_0x42c112-_0x3722d0):_0x1aa114(_0x1029a0[_0x15e457],_0x1029a0[_0x15e457+0x1>_0x42c112?_0x42c112:_0x15e457+0x1],_0x3722d0-_0x15e457);

},'Bezier':function(_0x5e1b05,_0x24c6c6){
for(var _0x4aa761=0x0,_0x441450=_0x5e1b05['length']-0x1,_0x26098c=Math['pow'],_0x517ad6=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x4a5fda=0x0;
_0x4a5fda<=_0x441450;
_0x4a5fda++)_0x4aa761+=_0x26098c(0x1-_0x24c6c6,_0x441450-_0x4a5fda)*_0x26098c(_0x24c6c6,_0x4a5fda)*_0x5e1b05[_0x4a5fda]*_0x517ad6(_0x441450,_0x4a5fda);
return _0x4aa761;

},'CatmullRom':function(_0x5548c0,_0x14de02){
var _0x145742=_0x5548c0['length']-0x1,_0x37ed16=_0x145742*_0x14de02,_0x1e0ad2=Math['floor'](_0x37ed16),_0x476247=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x5548c0[0x0]===_0x5548c0[_0x145742]?(0x0>_0x14de02&&(_0x1e0ad2=Math['floor'](_0x37ed16=_0x145742*(0x1+_0x14de02))),_0x476247(_0x5548c0[(_0x1e0ad2-0x1+_0x145742)%_0x145742],_0x5548c0[_0x1e0ad2],_0x5548c0[(_0x1e0ad2+0x1)%_0x145742],_0x5548c0[(_0x1e0ad2+0x2)%_0x145742],_0x37ed16-_0x1e0ad2)):0x0>_0x14de02?_0x5548c0[0x0]-(_0x476247(_0x5548c0[0x0],_0x5548c0[0x0],_0x5548c0[0x1],_0x5548c0[0x1],-_0x37ed16)-_0x5548c0[0x0]):0x1<_0x14de02?_0x5548c0[_0x145742]-(_0x476247(_0x5548c0[_0x145742],_0x5548c0[_0x145742],_0x5548c0[_0x145742-0x1],_0x5548c0[_0x145742-0x1],_0x37ed16-_0x145742)-_0x5548c0[_0x145742]):_0x476247(_0x5548c0[_0x1e0ad2?_0x1e0ad2-0x1:0x0],_0x5548c0[_0x1e0ad2],_0x5548c0[_0x145742<_0x1e0ad2+0x1?_0x145742:_0x1e0ad2+0x1],_0x5548c0[_0x145742<_0x1e0ad2+0x2?_0x145742:_0x1e0ad2+0x2],_0x37ed16-_0x1e0ad2);

},'Utils':{
'Linear':function(_0x43d39a,_0x18d353,_0x4ccf86){
return(_0x18d353-_0x43d39a)*_0x4ccf86+_0x43d39a;

},'Bernstein':function(_0x44e436,_0x301373){
var _0x5b031b=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x5b031b(_0x44e436)/_0x5b031b(_0x301373)/_0x5b031b(_0x44e436-_0x301373);

},'Factorial':function(_0x336f4d){
var _0x12de58=0x1;
if(_0x528965[_0x336f4d])return _0x528965[_0x336f4d];
for(var _0x3435b8=_0x336f4d;
0x1<_0x3435b8;
_0x3435b8--)_0x12de58*=_0x3435b8;
return _0x528965[_0x336f4d]=_0x12de58;

},'CatmullRom':function(_0x5d3333,_0x3c7ef3,_0x58d80b,_0xb8ad0a,_0x305b80){
_0x5d3333=0.5*(_0x58d80b-_0x5d3333),_0xb8ad0a=0.5*(_0xb8ad0a-_0x3c7ef3);
var _0x433bb2=_0x305b80*_0x305b80;
return(0x2*_0x3c7ef3-0x2*_0x58d80b+_0x5d3333+_0xb8ad0a)*_0x305b80*_0x433bb2+(-0x3*_0x3c7ef3+0x3*_0x58d80b-0x2*_0x5d3333-_0xb8ad0a)*_0x433bb2+_0x5d3333*_0x305b80+_0x3c7ef3;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x460b72=getQueryVariable('webview');
if(_0x460b72)switch(_0x460b72){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x460b72=getQueryVariable('debug'))switch(_0x460b72){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x386eac,_0x574932){
this['game']=_0x386eac,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x574932);

},'loadLevel':function(_0x1dcbde){
for(var _0x14d0ac in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x5c226a=ig['domHandler']['getElementById']('#'+_0x14d0ac);
ig['domHandler']['hide'](_0x5c226a);

}return this['currentLevel']=_0x1dcbde,this['game']['loadLevel'](this['levels'][_0x1dcbde]),!0x0;

},'loadLevelWithoutEntities':function(_0x140820){
return this['currentLevel']=_0x140820,this['game']['loadLevelWithoutEntities'](this['levels'][_0x140820]),!0x0;

},'append':function(_0x187e10){
return newLevels=[],'object'===typeof _0x187e10?(_0x187e10['constructor']===[]['constructor']?newLevels=_0x187e10:newLevels[0x0]=_0x187e10,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x264f41){
var _0x472f9f=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x264f41&&(_0x472f9f=i);
return 0x0<=_0x472f9f?this['loadLevel'](_0x472f9f):!0x1;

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

},'isSet':function(_0x346707){
return null!==this['get'](_0x346707);

},'initUnset':function(_0x39eaf8,_0x3748b){
null===this['get'](_0x39eaf8)&&this['set'](_0x39eaf8,_0x3748b);

},'get':function(_0x222437){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x222437));

}catch(_0x1562ea){
return window['localStorage']['getItem'](_0x222437);

}
},'getInt':function(_0x4542a3){
return~~this['get'](_0x4542a3);

},'getFloat':function(_0x3495ab){
return parseFloat(this['get'](_0x3495ab));

},'getBool':function(_0x25a56f){
return!!this['get'](_0x25a56f);

},'key':function(_0x27399c){
return this['isCapable']()?window['localStorage']['key'](_0x27399c):null;

},'set':function(_0x5eeffd,_0x5ec271){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x5eeffd,JSON['stringify'](_0x5ec271));

}catch(_0x43fdee){
console['log'](_0x43fdee);

}
},'setHighest':function(_0x4852a2,_0x9e9c87){
_0x9e9c87>this['getFloat'](_0x4852a2)&&this['set'](_0x4852a2,_0x9e9c87);

},'remove':function(_0x198254){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x198254);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.fullscreen')['requires']('impact.entity','plugins.handlers.size-handler','plugins.director')['defines'](function(){
ig['Fullscreen']={
'enableFullscreenButton':!0x0,'_isEnabled':'notChecked','isEnabled':function(){
return'notChecked'==this['_isEnabled']&&(this['_isEnabled']=document['fullscreenEnabled']||document['mozFullScreenEnabled']||document['webkitFullscreenEnabled']||document['msFullscreenEnabled']?!0x0:!0x1),this['_isEnabled'];

},'isFullscreen':function(){
return ig['Fullscreen']['isEnabled']()&&(document['fullscreenElement']||document['mozFullScreenElement']||document['webkitFullscreenElement']||document['msFullscreenElement'])?!0x0:!0x1;

},'toggleFullscreen':function(){
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen'](),ig['sizeHandler']['orientationDelayHandler']();
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x361564){

}
},'requestFullscreen':function(){
var _0x5c9df3=document['documentElement'];
_0x5c9df3['requestFullscreen']?_0x5c9df3['requestFullscreen']():_0x5c9df3['webkitRequestFullscreen']?_0x5c9df3['webkitRequestFullscreen']():_0x5c9df3['mozRequestFullScreen']?_0x5c9df3['mozRequestFullScreen']():_0x5c9df3['msRequestFullscreen']?_0x5c9df3['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x3fb8ac){
var _0x1c4681=ig['Fullscreen']['divs'],_0x146ee3;
for(_0x146ee3 in _0x1c4681)_0x1c4681=ig['domHandler']['getElementById']('#'+_0x146ee3),ig['domHandler']['hide'](_0x1c4681);
return this['parent'](_0x3fb8ac);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x47cce0=ig['Fullscreen']['divs'],_0x2a84fa;
for(_0x2a84fa in _0x47cce0){
var _0xe03dea=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x132495=ig['domHandler']['getElementById']('#'+_0x2a84fa),_0x2db57b=_0x47cce0[_0x2a84fa]['entity_pos_x'],_0x3a0a21=_0x47cce0[_0x2a84fa]['entity_pos_y'],_0x243776=_0x47cce0[_0x2a84fa]['width'],_0x169f99=_0x47cce0[_0x2a84fa]['height'],_0x31d78a=ig['domHandler']['getElementById']('#canvas'),_0x581bf0=ig['domHandler']['getOffsets'](_0x31d78a);
ig['ua']['mobile']?(_0x31d78a=_0x581bf0['left'],_0x581bf0=_0x581bf0['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x2db57b=Math['floor'](_0x31d78a+_0x2db57b*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3a0a21=Math['floor'](_0x581bf0+_0x3a0a21*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x243776=Math['floor'](_0x243776*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x169f99=Math['floor'](_0x169f99*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x2db57b=Math['floor'](_0x2db57b*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3a0a21=Math['floor'](_0x3a0a21*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x243776=Math['floor'](_0x243776*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x169f99=Math['floor'](_0x169f99*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x31d78a=_0x581bf0['left'],_0x581bf0=_0x581bf0['top'],_0x2db57b=Math['floor'](_0x31d78a+_0x2db57b*_0xe03dea)+'px',_0x3a0a21=Math['floor'](_0x581bf0+_0x3a0a21*_0xe03dea)+'px',_0x243776=Math['floor'](_0x243776*_0xe03dea)+'px',_0x169f99=Math['floor'](_0x169f99*_0xe03dea)+'px'),ig['domHandler']['css'](_0x132495,{
'float':'left','position':'absolute','left':_0x2db57b,'top':_0x3a0a21,'width':_0x243776,'height':_0x169f99,'z-index':0x3
}),_0x47cce0[_0x2a84fa]['font-size']&&ig['domHandler']['css'](_0x132495,{
'font-size':_0x47cce0[_0x2a84fa]['font-size']*_0xe03dea+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x3c35df,_0x58f4e7,_0x7310d6){
this['parent'](_0x3c35df,_0x58f4e7,_0x7310d6),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'kill':function(){
this['parent']();

},'destroy':function(){
this['parent'](),console['log']('destroy');

},'initSize':function(){
this['size']['x']=this['enterImage']['width'],this['size']['y']=this['enterImage']['height'],this['createClickableLayer'](),this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x27d406=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x27d406?(ig['domHandler']['show'](_0x27d406),ig['domHandler']['attr'](_0x27d406,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x38b4fb,_0x392a11){
_0x38b4fb=this['pos']['x'],_0x392a11=this['pos']['y'],this['isReady']&&!(this['prevPos']['x']===_0x38b4fb&&this['prevPos']['y']===_0x392a11)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x38b4fb,this['prevPos']['y']=_0x392a11);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x1a5075=this['identifier'],_0x2a7f83=this['invisImagePath'],_0x239bf3=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x239bf3,'id',_0x1a5075),ig['domHandler']['attr'](_0x239bf3,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x21c2d6=ig['domHandler']['create']('a'),_0x41c3aa=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x41c3aa,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x41c3aa,'src',_0x2a7f83),_0x2a7f83=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x9495c5=ig['domHandler']['getElementById']('#canvas'),_0x9495c5=ig['domHandler']['getOffsets'](_0x9495c5),_0x18269d=_0x9495c5['left'],_0x255ada=_0x9495c5['top'];
console['log'](_0x9495c5['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x9495c5=Math['floor'](_0x18269d+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x255ada=Math['floor'](_0x255ada+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x18269d=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2a7f83=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x9495c5=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x255ada=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x18269d=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2a7f83=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x9495c5=ig['domHandler']['getElementById']('#canvas'),_0x9495c5=ig['domHandler']['getOffsets'](_0x9495c5),_0x18269d=_0x9495c5['left'],_0x255ada=_0x9495c5['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x9495c5=Math['floor'](_0x18269d+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x255ada=Math['floor'](_0x255ada+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x18269d=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2a7f83=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x9495c5=Math['floor'](_0x18269d+this['pos']['x']*_0x2a7f83)+'px',_0x255ada=Math['floor'](_0x255ada+this['pos']['y']*_0x2a7f83)+'px',_0x18269d=Math['floor'](this['size']['x']*_0x2a7f83)+'px',_0x2a7f83=Math['floor'](this['size']['y']*_0x2a7f83)+'px');
ig['domHandler']['css'](_0x239bf3,{
'float':'left','position':'absolute','left':_0x9495c5,'top':_0x255ada,'width':_0x18269d,'height':_0x2a7f83,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x239bf3,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x21c2d6,_0x41c3aa),ig['domHandler']['appendChild'](_0x239bf3,_0x21c2d6),ig['domHandler']['appendToBody'](_0x239bf3),ig['Fullscreen']['divs'][_0x1a5075]={

},ig['Fullscreen']['divs'][_0x1a5075]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x1a5075]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x1a5075]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x1a5075]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x4abef6,_0x379fc7,_0x12b2e3,_0x16e7bf){
this['r']=_0x4abef6||0x0,this['g']=_0x379fc7||0x0,this['b']=_0x12b2e3||0x0,this['a']=_0x16e7bf||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x4cafef=this['r']['toString'](0x10),_0x1d2a3c=this['g']['toString'](0x10),_0x9d14da=this['b']['toString'](0x10);
0x2>_0x4cafef['length'];
)_0x4cafef='0'+_0x4cafef;
for(;
0x2>_0x1d2a3c['length'];
)_0x1d2a3c='0'+_0x1d2a3c;
for(;
0x2>_0x9d14da['length'];
)_0x9d14da='0'+_0x9d14da;
return'#'+_0x4cafef+_0x1d2a3c+_0x9d14da;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

}),this['START_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('plugins.branding.splash')['requires']('impact.impact','impact.entity')['defines'](function(){
ig['BrandingSplash']=ig['Class']['extend']({
'init':function(){
ig['game']['spawnEntity'](EntityBranding,0x0,0x0),console['log']('spawn\x20branding');

}
}),EntityBranding=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x1523b0,_0x4b170a,_0x520d9d){
this['parent'](_0x1523b0,_0x4b170a,_0x520d9d),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x1523b0=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x4b170a=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x1523b0['chain'](_0x4b170a),_0x1523b0['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x122812){
for(k in dynamicClickableEntityDivs)if(k==_0x122812)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x4a924d,_0x18147a,_0x2308a5){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x4a924d)?(ig['game']['showOverlay']([_0x4a924d]),$('#'+_0x4a924d)['find']('[href]')['attr']('href',_0x18147a)):this['createClickableOutboundLayer'](_0x4a924d,_0x18147a,'media/graphics/misc/invisible.png',_0x2308a5));

},'createClickableOutboundLayer':function(_0x58ee69,_0x4febec,_0x157ccb,_0x572338){
var _0x36ac9f=ig['$new']('div');
_0x36ac9f['id']=_0x58ee69,document['body']['appendChild'](_0x36ac9f),_0x36ac9f=$('#'+_0x36ac9f['id']),_0x36ac9f['css']('float','left'),_0x36ac9f['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x2590a6=window['innerHeight']/mobileHeight,_0x2f3d56=window['innerWidth']/mobileWidth;
_0x36ac9f['css']('left',this['pos']['x']*_0x2f3d56),_0x36ac9f['css']('top',this['pos']['y']*_0x2590a6),_0x36ac9f['css']('width',this['size']['x']*_0x2f3d56),_0x36ac9f['css']('height',this['size']['y']*_0x2590a6);

}else _0x2590a6=w/0x2-destW/0x2,_0x2f3d56=h/0x2-destH/0x2,console['log'](_0x2590a6,_0x2f3d56),_0x36ac9f['css']('left',_0x2590a6+this['pos']['x']*multiplier),_0x36ac9f['css']('top',_0x2f3d56+this['pos']['y']*multiplier),_0x36ac9f['css']('width',this['size']['x']*multiplier),_0x36ac9f['css']('height',this['size']['y']*multiplier);
_0x572338?_0x36ac9f['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x4febec+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x157ccb+'\x27></a>'):_0x36ac9f['html']('<a\x20href=\x27'+_0x4febec+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x157ccb+'\x27></a>'),dynamicClickableEntityDivs[_0x58ee69]={

},dynamicClickableEntityDivs[_0x58ee69]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x58ee69]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x58ee69]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x58ee69]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'control':null,'init':function(_0x319fed,_0x1eab3a,_0x3889a2){
this['parent'](_0x319fed,_0x1eab3a,_0x3889a2),!ig['global']['wm']&&!isNaN(_0x3889a2['zIndex'])&&(this['zIndex']=_0x3889a2['zIndex']),_0x319fed=Math['floor'](0x100*Math['random']()),_0x1eab3a=Math['floor'](0x100*Math['random']()),_0x3889a2=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x319fed+','+_0x3889a2+','+_0x1eab3a+',1)';

},'isAnimating':!0x1,'moveY':function(_0xb013ee){
this['isAnimating']=!0x0,this['tween']({
'pos':{
'y':_0xb013ee
}
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['isAnimating']=!0x1;

}['bind'](this)
})['start']();

},'clicked':function(){
throw'no\x20implementation\x20on\x20clicked()';

},'clicking':function(){
throw'no\x20implementation\x20on\x20clicking()';

},'released':function(){
throw'no\x20implementation\x20on\x20released()';

}
}),ButtonStart=EntityButton['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'image':new ig['Image']('media/graphics/game/button-start.png'),'init':function(_0x47eeef,_0x273dcd,_0x4462b2){
this['parent'](_0x47eeef,_0x273dcd,_0x4462b2),this['size']['x']=this['image']['width'],this['size']['y']=this['image']['height'];

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play']('tap'),this['currentScale']=0.9;

},'clicking':function(){

},'released':function(){
this['isAnimating']||(this['moveY'](ig['system']['height']+0x64),this['control']['startGame']());

},'currentScale':0x1,'draw':function(){
0x1>this['currentScale']&&(this['currentScale']+=0.01);
if(this['image']){
var _0x580420=ig['system']['context'];
_0x580420['save'](),_0x580420['translate'](this['pos']['x']+0.5*this['image']['width'],this['pos']['y']+0.5*this['image']['height']),_0x580420['scale'](this['currentScale'],this['currentScale']),this['image']['draw'](-0.5*this['image']['width'],-0.5*this['image']['height']),_0x580420['restore']();

}
}
}),ButtonRestart=EntityButton['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'image':new ig['Image']('media/graphics/game/button-restart.png'),'init':function(_0x2d8890,_0x5bcfa6,_0xd3b507){
this['parent'](_0x2d8890,_0x5bcfa6,_0xd3b507),this['size']['x']=this['image']['width'],this['size']['y']=this['image']['height'];

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play']('tap'),this['currentScale']=0.9;

},'clicking':function(){

},'released':function(){
this['isAnimating']||(this['moveY'](ig['system']['height']+0x64),this['control']['restartGame']());

},'currentScale':0x1,'draw':function(){
0x1>this['currentScale']&&(this['currentScale']+=0.01);
if(this['image']){
var _0x57dd50=ig['system']['context'];
_0x57dd50['save'](),_0x57dd50['translate'](this['pos']['x']+0.5*this['image']['width'],this['pos']['y']+0.5*this['image']['height']),_0x57dd50['scale'](this['currentScale'],this['currentScale']),this['image']['draw'](-0.5*this['image']['width'],-0.5*this['image']['height']),_0x57dd50['restore']();

}
}
}),ButtonHome=EntityButton['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'image':new ig['Image']('media/graphics/game/button-home.png'),'init':function(_0x1d02b7,_0xdb18f1,_0x206cf9){
this['parent'](_0x1d02b7,_0xdb18f1,_0x206cf9),this['size']['x']=this['image']['width'],this['size']['y']=this['image']['height'];

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play']('tap'),this['currentScale']=0.9;

},'clicking':function(){

},'released':function(){
this['isAnimating']||(this['moveY'](ig['system']['height']+0x64),ig['game']['firstStart']=!0x0,ig['game']['director']['reloadLevel']());

},'currentScale':0x1,'draw':function(){
0x1>this['currentScale']&&(this['currentScale']+=0.01);
if(this['image']){
var _0xf51064=ig['system']['context'];
_0xf51064['save'](),_0xf51064['translate'](this['pos']['x']+0.5*this['image']['width'],this['pos']['y']+0.5*this['image']['height']),_0xf51064['scale'](this['currentScale'],this['currentScale']),this['image']['draw'](-0.5*this['image']['width'],-0.5*this['image']['height']),_0xf51064['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x40e740){
this['pos']=new Vector2(_0x40e740['pos']['x'],_0x40e740['pos']['y']),this['size']=new Vector2(_0x40e740['size']['x'],_0x40e740['size']['y']);
var _0x41e1cc='more-games',_0x4e351e='www.google.com',_0x34842d=!0x1;
_0x40e740['div_layer_name']&&(_0x41e1cc=_0x40e740['div_layer_name']),_0x40e740['link']&&(_0x4e351e=_0x40e740['link']),_0x40e740['newWindow']&&(_0x34842d=_0x40e740['newWindow']),this['createClickableLayer'](_0x41e1cc,_0x4e351e,_0x34842d);

},'createClickableLayer':function(_0x16e0e7,_0x368961,_0x555a1b){
this['identifier']=_0x16e0e7;
var _0x3c06fd=ig['domHandler']['getElementById']('#'+_0x16e0e7);
_0x3c06fd?(ig['domHandler']['show'](_0x3c06fd),ig['domHandler']['attr'](_0x3c06fd,'href',_0x368961)):this['createClickableOutboundLayer'](_0x16e0e7,_0x368961,this['invisImagePath'],_0x555a1b);

},'update':function(_0x5f03d0,_0x2c69fc){
this['pos']['x']===_0x5f03d0&&this['pos']['y']===_0x2c69fc||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x5ce1cb,_0x58304d,_0x2d1fa7,_0x4ea925){
var _0x93dbb3=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x93dbb3,'id',_0x5ce1cb);
var _0x3adc8f=ig['domHandler']['create']('a');
_0x4ea925?(ig['domHandler']['attr'](_0x3adc8f,'href',_0x58304d),ig['domHandler']['attr'](_0x3adc8f,'target','_blank')):ig['domHandler']['attr'](_0x3adc8f,'href',_0x58304d),_0x58304d=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x58304d,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x58304d,'src',_0x2d1fa7),_0x2d1fa7=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x4ea925=ig['domHandler']['getElementById']('#canvas'),_0x4ea925=ig['domHandler']['getOffsets'](_0x4ea925);
var _0x4f8e90=_0x4ea925['left'],_0x5ac787=_0x4ea925['top'];
console['log'](_0x4ea925['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x4ea925=Math['floor'](_0x4f8e90+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5ac787=Math['floor'](_0x5ac787+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x4f8e90=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2d1fa7=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x4ea925=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5ac787=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4f8e90=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2d1fa7=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x4ea925=ig['domHandler']['getElementById']('#canvas'),_0x4ea925=ig['domHandler']['getOffsets'](_0x4ea925),_0x4f8e90=_0x4ea925['left'],_0x5ac787=_0x4ea925['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x4ea925=Math['floor'](_0x4f8e90+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5ac787=Math['floor'](_0x5ac787+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4f8e90=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2d1fa7=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x4ea925=Math['floor'](_0x4f8e90+this['pos']['x']*_0x2d1fa7)+'px',_0x5ac787=Math['floor'](_0x5ac787+this['pos']['y']*_0x2d1fa7)+'px',_0x4f8e90=Math['floor'](this['size']['x']*_0x2d1fa7)+'px',_0x2d1fa7=Math['floor'](this['size']['y']*_0x2d1fa7)+'px');
ig['domHandler']['css'](_0x93dbb3,{
'float':'left','position':'absolute','left':_0x4ea925,'top':_0x5ac787,'width':_0x4f8e90,'height':_0x2d1fa7,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x93dbb3,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x3adc8f,_0x58304d),ig['domHandler']['appendChild'](_0x93dbb3,_0x3adc8f),ig['domHandler']['appendToBody'](_0x93dbb3),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5ce1cb]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5ce1cb]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5ce1cb]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5ce1cb]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5ce1cb]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x461afe,_0x4ce697,_0x2e0629){
this['parent'](_0x461afe,_0x4ce697,_0x2e0629);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x2e0629&&_0x2e0629['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x2e0629['div_layer_name']?_0x2e0629['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x5cb2c4=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x5cb2c4);

},'hide':function(){
var _0xf89f5d=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0xf89f5d);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x3d96e5,_0x58d7be,_0x68af57){
this['parent'](_0x3d96e5,_0x58d7be,_0x68af57);
if(_0x68af57)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x3d96e5=_0x68af57['div_layer_name'],console['log']('settings.centralize:',_0x68af57['centralize']),_0x68af57['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x3d96e5='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x3d96e5,'centralize':centralize
});

}catch(_0x58dd60){
console['log'](_0x58dd60);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/game/more-games.png',0x51,0x31),'size':{
'x':0x40,'y':0x42
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x191f43,_0x362eb4,_0x4fd441){
this['parent'](_0x191f43,_0x362eb4,_0x4fd441),this['size']['x']=this['logo']['width'],this['size']['y']=this['logo']['height'],ig['global']['wm']||(this['div_layer_name']=_0x4fd441['div_layer_name']?_0x4fd441['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x3b8606=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x3b8606&&ig['domHandler']['show'](_0x3b8606);

},'hide':function(){
var _0x5c317d=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x5c317d&&ig['domHandler']['hide'](_0x5c317d);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-kitty')['requires']('impact.entity')['defines'](function(){
EntityOpeningKitty=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x5f226d,_0x478dae,_0x31bf71){
this['parent'](_0x5f226d,_0x478dae,_0x31bf71);

},'ready':function(){
if(!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);

}catch(_0x1ff219){
console['log'](_0x1ff219);

}
}
},'update':function(){
this['parent'](),this['updateKittyOpening']();

},'draw':function(){
this['parent'](),ig['global']['wm']||(this['nextLevelTimer']&&0x0>this['nextLevelTimer']['delta']()&&(ig['system']['context']['globalAlpha']=-this['nextLevelTimer']['delta']()),this['drawKittyOpening']());

},'updateKittyOpening':function(){
ig['wm']||(_SETTINGS['DeveloperBranding']['Splash']['Enabled']?(this['initTimer']&&0x0<this['initTimer']['delta']()&&(this['initTimer']=null,this['kittyTimer']=new ig['Timer'](0.15)),this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2))),this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1)):(ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']()));

},'drawKittyOpening':function(){
var _0x45a6b9=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x45a6b9['addColorStop'](0x0,'#ffed94'),_0x45a6b9['addColorStop'](0x1,'#ffcd85'),ig['system']['context']['fillStyle']=_0x45a6b9,ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25)),ig['system']['context']['globalAlpha']=0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x530211){
this['objectArray']['push'](_0x530211);

},'clickObject':function(_0x177589){
this['isFirstPressed']&&'function'==typeof _0x177589['clicked']&&(_0x177589['clicked'](),this['addToClickedObjectList'](_0x177589)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x177589['clicking']&&_0x177589['clicking'](),this['isReleased']&&'function'==typeof _0x177589['released']&&(_0x177589['released'](),this['removeFromClickedObjectList'](_0x177589));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x3384a1=null,_0x3f70c5=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x3f70c5&&(_0x3f70c5=this['objectArray'][a]['zIndex'],_0x3384a1=this['objectArray'][a]);
if(null!=_0x3384a1)null!=this['hoveringItem']?this['hoveringItem']!=_0x3384a1&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x3384a1['over']&&_0x3384a1['over']()):'function'==typeof _0x3384a1['over']&&_0x3384a1['over'](),this['hoveringItem']=_0x3384a1,this['clickObject'](_0x3384a1),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x3384a1=0x0;
_0x3384a1<this['clickedObjectList']['length'];
_0x3384a1++)_0x3f70c5=this['clickedObjectList'][_0x3384a1],'function'==typeof _0x3f70c5['releasedOutside']&&_0x3f70c5['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x3c6122){
this['clickedObjectList']['push'](_0x3c6122);

},'removeFromClickedObjectList':function(_0x283d1b){
for(var _0x34613f=[],_0x13c38e=0x0;
_0x13c38e<this['clickedObjectList']['length'];
_0x13c38e++){
var _0x1c954f=this['clickedObjectList'][_0x13c38e];
_0x1c954f!=_0x283d1b&&_0x34613f['push'](_0x1c954f);

}this['clickedObjectList']=_0x34613f;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x248917,_0xb25ab,_0x59b6d4){
this['parent'](_0x248917,_0xb25ab,_0x59b6d4);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x5e1e78,_0x15ce2e,_0x46207e){
this['parent'](_0x5e1e78,_0x15ce2e,_0x46207e),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0xe4995f){
for(k in dynamicClickableEntityDivs)if(k==_0xe4995f)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x540bea,_0x1a90a9,_0x13f9f4){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x540bea)?(ig['game']['showOverlay']([_0x540bea]),$('#'+_0x540bea)['find']('[href]')['attr']('href',_0x1a90a9)):this['createClickableOutboundLayer'](_0x540bea,_0x1a90a9,'media/graphics/misc/invisible.png',_0x13f9f4));

},'createClickableOutboundLayer':function(_0x36aadd,_0x2aefc2,_0x5e9e76,_0x3c6f27){
var _0x58e411=ig['$new']('div');
_0x58e411['id']=_0x36aadd,document['body']['appendChild'](_0x58e411),$('#'+_0x58e411['id'])['css']('float','left'),$('#'+_0x58e411['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x58e411['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x58e411['id'])['css']('position','absolute');
var _0x32d028=w/0x2-destW/0x2,_0x15d32d=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x58e411['id'])['css']('left',this['pos']['x']),$('#'+_0x58e411['id'])['css']('top',this['pos']['y'])):($('#'+_0x58e411['id'])['css']('left',_0x32d028+this['pos']['x']*multiplier),$('#'+_0x58e411['id'])['css']('top',_0x15d32d+this['pos']['y']*multiplier)),_0x3c6f27?$('#'+_0x58e411['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x2aefc2+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5e9e76+'\x27></a>'):$('#'+_0x58e411['id'])['html']('<a\x20href=\x27'+_0x2aefc2+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5e9e76+'\x27></a>'),dynamicClickableEntityDivs[_0x36aadd]={

},dynamicClickableEntityDivs[_0x36aadd]['width']=$('#'+_0x58e411['id'])['width'](),dynamicClickableEntityDivs[_0x36aadd]['height']=$('#'+_0x58e411['id'])['height'](),dynamicClickableEntityDivs[_0x36aadd]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x36aadd]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x2d9130=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x2d9130['length'];
i++)_0x2d9130[i]!=this&&(_0x2d9130[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x88df03=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x88df03['length'];
i++)_0x88df03[i]!=this&&(_0x88df03[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.opening')['requires']('impact.image','game.entities.opening-kitty')['defines'](function(){
LevelOpening={
'entities':[{
'type':'EntityOpeningKitty','x':0x208,'y':0xd4
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.bg.bg-city')['requires']('impact.entity')['defines'](function(){
BGCity=ig['Entity']['extend']({
'speed':0x5,'latestX':0x0,'leftLimit':0x0,'control':null,'zIndex':0x1,'arrayMovingBG':[{
'image':new ig['Image']('media/graphics/game/bg-1.jpg')
},{
'image':new ig['Image']('media/graphics/game/bg-2.jpg')
}],'init':function(_0x2e9500,_0x34a54d,_0xa93a0d){
this['parent'](_0x2e9500,_0x34a54d,_0xa93a0d),this['control']=_0xa93a0d['control'];
for(_0x2e9500=0x0;
_0x2e9500<this['arrayMovingBG']['length'];
_0x2e9500++)_0x34a54d=this['arrayMovingBG'][_0x2e9500],_0x34a54d['x']=_0x2e9500*_0x34a54d['image']['width'],_0x34a54d['y']=ig['system']['height']-_0x34a54d['image']['height'];

},'draw':function(){
this['parent'](),this['drawMovingBG']();

},'drawMovingBG':function(){
for(var _0x8b0096=0x0;
_0x8b0096<this['arrayMovingBG']['length'];
_0x8b0096++){
var _0x187ac1=this['arrayMovingBG'][_0x8b0096];
this['control']['status']!=STATUS_END&&(_0x187ac1['x']-=0.5*this['control']['speed']),_0x187ac1['image']['draw'](_0x187ac1['x'],_0x187ac1['y']);

}for(_0x8b0096=0x0;
_0x8b0096<this['arrayMovingBG']['length'];
_0x8b0096++)if(_0x187ac1=this['arrayMovingBG'][_0x8b0096],0x0>_0x187ac1['x']+_0x187ac1['image']['width']){
var _0x152bb8=this['findLatestX'](this['arrayMovingBG']);
_0x187ac1['x']=this['arrayMovingBG'][_0x152bb8]['x']+this['arrayMovingBG'][0x0]['image']['width'];

}
},'findLatestX':function(_0x1c3045){
for(var _0xdf8e0=0x0,_0x417308=0x0;
_0x417308<_0x1c3045['length'];
_0x417308++)_0x1c3045[_0x417308]['x']>_0x1c3045[_0xdf8e0]['x']&&(_0xdf8e0=_0x417308);
return _0xdf8e0;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.bg.platform')['requires']('impact.entity')['defines'](function(){
Platform=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/game/bg-0.jpg'),'control':null,'zIndex':0x1,'init':function(_0x3aa4a8,_0x428e8e,_0x2a06db){
this['parent'](_0x3aa4a8,_0x428e8e,_0x2a06db),_0x2a06db['control']&&(this['control']=_0x2a06db['control']),_0x2a06db['image']&&(this['image']=_0x2a06db['image']);

},'draw':function(){
this['parent'](),this['image']['draw'](this['pos']['x'],this['pos']['y']-0xd);

},'update':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.obstacles.obstacle')['requires']('impact.entity')['defines'](function(){
Obstacle=ig['Entity']['extend']({
'zIndex':ZINDEX_OBSTACLE,'hitBox':null,'init':function(_0x6bdab7,_0x174683,_0x2751ce){
this['parent'](_0x6bdab7,_0x174683,_0x2751ce),this['hitBox']=_0x2751ce['hitBox'];

},'draw':function(){
this['parent'](),this['drawHitBox']();

},'drawHitBox':function(){
if(this['hitBox']&&0x0!=ig['game']['hitBoxAlpha']){
var _0xd0d85c=ig['system']['context'];
_0xd0d85c['save'](),_0xd0d85c['fillStyle']='#666666',_0xd0d85c['globalAlpha']=ig['game']['hitBoxAlpha'];
for(var _0xd522b8=0x0;
_0xd522b8<this['hitBox']['length'];
_0xd522b8++){
var _0x50fcfe=this['hitBox'][_0xd522b8];
_0xd0d85c['fillRect'](this['pos']['x']+_0x50fcfe['x'],this['pos']['y']+_0x50fcfe['y'],_0x50fcfe['width'],_0x50fcfe['height']);

}_0xd0d85c['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.obstacles.obstacle-small')['requires']('impact.entity','game.entities.obstacles.obstacle')['defines'](function(){
ObstacleSmall=Obstacle['extend']({
'zIndex':0xc8,'image':new ig['Image']('media/graphics/game/obstacle-small.png'),'init':function(_0x1d56b5,_0x3dacc,_0x1bc513){
this['parent'](_0x1d56b5,_0x3dacc,_0x1bc513),this['hitBox']=[{
'x':-0.5*this['image']['width']+0x12,'y':-this['image']['height']-0x4,'width':this['image']['width']-0x26,'height':0x12
},{
'x':-0.5*this['image']['width'],'y':-this['image']['height']+0xd,'width':this['image']['width'],'height':this['image']['height']-0x12
}];

},'draw':function(){
this['parent']();
var _0x48b308=ig['system']['context'];
_0x48b308['save'](),_0x48b308['translate'](this['pos']['x'],this['pos']['y']),this['image']['draw'](-0.5*this['image']['width'],-this['image']['height']-0x5),_0x48b308['restore'](),this['drawHitBox']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.obstacles.obstacle-large')['requires']('impact.entity','game.entities.obstacles.obstacle')['defines'](function(){
ObstacleLarge=Obstacle['extend']({
'zIndex':0xc8,'image':new ig['Image']('media/graphics/game/obstacle-large.png'),'init':function(_0xa264ef,_0x145f8b,_0x153eaa){
this['parent'](_0xa264ef,_0x145f8b,_0x153eaa),this['hitBox']=[{
'x':-0.5*this['image']['width']+0x12,'y':-0x92,'width':this['image']['width']-0x28,'height':0x17
},{
'x':-0.5*this['image']['width'],'y':-0x7b,'width':this['image']['width']-0x3,'height':0x1*this['image']['height']-0x19
}];

},'draw':function(){
this['parent']();
var _0xbcde24=ig['system']['context'];
_0xbcde24['save'](),_0xbcde24['translate'](this['pos']['x'],this['pos']['y']),this['image']['draw'](-0.5*this['image']['width'],-this['image']['height']),_0xbcde24['restore'](),this['drawHitBox']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.obstacles.obstacle-medium')['requires']('impact.entity','game.entities.obstacles.obstacle')['defines'](function(){
ObstacleMedium=Obstacle['extend']({
'zIndex':0xc8,'image':new ig['Image']('media/graphics/game/obstacle-medium.png'),'init':function(_0xdd5660,_0x2904db,_0x362651){
this['parent'](_0xdd5660,_0x2904db,_0x362651),this['hitBox']=[{
'x':-0.5*this['image']['width']+0xb,'y':-this['image']['height'],'width':this['image']['width']-0x19,'height':0x12
},{
'x':-0.5*this['image']['width'],'y':-this['image']['height']+0x12,'width':this['image']['width'],'height':this['image']['height']-0x12
}];

},'draw':function(){
this['parent']();
var _0x29eab6=ig['system']['context'];
_0x29eab6['save'](),_0x29eab6['translate'](this['pos']['x'],this['pos']['y']),this['image']['draw'](-0.5*this['image']['width'],-this['image']['height']),_0x29eab6['restore'](),this['drawHitBox']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-sound')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSound=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'zIndex':0x2711,'size':{
'x':0x32,'y':0x32
},'imageOn':new ig['Image']('media/graphics/game/sound-on.png'),'imageOff':new ig['Image']('media/graphics/game/sound-off.png'),'image':null,'name':'soundtest','init':function(_0x5408a6,_0x3bc729,_0x5da76a){
this['parent'](_0x5408a6,_0x3bc729,_0x5da76a),ig['global']['wm']||(console['log'](ig['game']['load']('isMuted')),ig['game']['load']('isMuted')?(this['image']=this['imageOff'],ig['soundHandler']['muteAll'](!0x0),ig['game']['isMuted']=!0x0):(this['image']=this['imageOn'],ig['soundHandler']['unmuteAll'](!0x0),ig['game']['isMuted']=!0x1));

},'draw':function(){
this['parent']();
var _0x4eb7a9=ig['system']['context'];
_0x4eb7a9['save'](),_0x4eb7a9['translate'](this['pos']['x'],this['pos']['y']),this['image']=ig['game']['isMuted']?this['imageOff']:this['imageOn'],this['image']['draw'](0x0,0x0),_0x4eb7a9['restore']();

},'clicked':function(){
console['log']('pressed'),ig['game']['isMuted']?(console['log']('unmute'),ig['soundHandler']['unmuteAll'](!0x0),ig['game']['isMuted']=!0x1,ig['game']['save']('isMuted',!0x1)):(console['log']('mute'),ig['soundHandler']['muteAll'](!0x0),ig['game']['isMuted']=!0x0,ig['game']['save']('isMuted',!0x0));

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controls.run-control')['requires']('impact.entity','game.entities.bg.bg-city','game.entities.bg.platform','game.entities.obstacles.obstacle-small','game.entities.obstacles.obstacle-large','game.entities.obstacles.obstacle-medium','game.entities.buttons.button-more-games','game.entities.buttons.button-sound','game.entities.buttons.button')['defines'](function(){
RunControl=ig['Entity']['extend']({
'imageStandBy':new ig['AnimationSheet']('media/graphics/game/jump.png',0xa0,0x84),'imageFall':new ig['AnimationSheet']('media/graphics/game/fall.png',0xe5,0x8c),'imageRun':new ig['AnimationSheet']('media/graphics/game/run.png',0xa4,0x96),'imageGround':new ig['Image']('media/graphics/game/ground.png'),'title':new ig['Image']('media/graphics/game/title.png'),'subtitle':new ig['Image']('media/graphics/game/gameover-start.png'),'distance':new ig['Image']('media/graphics/game/distance.png'),'trophy':new ig['Image']('media/graphics/game/trophy.png'),'imagePanel':new ig['Image']('media/graphics/game/panel.png'),'gameOver':new ig['Image']('media/graphics/game/game-over.png'),'imageAccelerating':new ig['Image']('media/graphics/game/accelerating.png'),'imageSlowingDown':new ig['Image']('media/graphics/game/slowing-down.png'),'bgCity':null,'latestX':0x0,'latestY':0x0,'arrayPlatform':[],'arrayPlatformDesign':[],'arrayObstacle':[],'jumpCounter':0x0,'isJumping':!0x1,'isJumpingSecond':!0x1,'jumpForceUp':0x0,'jumpForceUpDefault':0x16,'jumpForceUpFactor':0x1,'status':STATUS_STANDBY,'speed':0x8,'speedAccel':0x0,'speedSlowest':0x8,'speedFastest':0x14,'speedFactor':0.001,'speedFactorCounter':0.001,'animationRun':null,'animationRunFast':null,'animationJump':null,'animationFall':null,'zIndex':0x64,'posPanel':null,'posHighScore':null,'posCurrentScore':null,'posTitle':null,'posSubtitle':null,'posGameOver':null,'posButtonMoreGame':null,'buttonSound':null,'buttonFS':null,'buttonMoreGames':null,'alphaCounter':0.2,'isAccelerating':!0x1,'isSlowingDown':!0x1,'init':function(_0x55ca9b,_0x29b59e,_0x361942){
this['parent'](_0x55ca9b,_0x29b59e,_0x361942),this['buttonMoreGames']=ig['game']['spawnEntity'](EntityButtonMoreGames,0.5*(ig['system']['width']-0x50),0x5),this['initButton'](),this['initVar'](),this['initBG'](),this['initPlatform'](),this['initHero'](),this['initButtonSound'](),this['initButtonFS'](),ig['ua']['mobile']&&(this['speedFastest']=0xf),ig['game']['sortEntitiesDeferred'](),ig['input']['bind'](ig['KEY']['SPACE'],'jump'),this['tween']({
'alphaCounter':0x1
},0.5,{
'loop':ig['Tween']['Loop']['Reverse']
})['start']();

},'initButton':function(){
this['buttonHome']=ig['game']['spawnEntity'](ButtonHome,0x0,0x0,{
'control':this
}),this['buttonHome']['pos']['x']=0.5*(ig['system']['width']-this['buttonHome']['image']['width']),this['buttonHome']['pos']['y']=ig['system']['height']+0x64,this['buttonRestart']=ig['game']['spawnEntity'](ButtonRestart,0x0,0x0,{
'control':this
}),this['buttonRestart']['pos']['x']=0.5*(ig['system']['width']-this['buttonRestart']['image']['width']),this['buttonRestart']['pos']['y']=ig['system']['height']+0x64,this['buttonStart']=ig['game']['spawnEntity'](ButtonStart,0x0,0x0,{
'control':this
}),this['buttonStart']['pos']['x']=0.5*(ig['system']['width']-this['buttonStart']['image']['width']),this['buttonStart']['pos']['y']=ig['system']['height']+0x64;

},'initButtonFS':function(){
this['buttonFS']=ig['game']['spawnEntity'](ig['FullscreenButton'],0x5,0x5,{
'enterImage':new ig['Image']('media/graphics/game/enter-fs-large.png'),'exitImage':new ig['Image']('media/graphics/game/exit-fs-large.png')
});

},'initButtonSound':function(){
this['buttonSound']=ig['game']['spawnEntity'](EntityButtonSound,0x0,0x0),this['buttonSound']['pos']['x']=ig['system']['width']-this['buttonSound']['image']['width']-0x5,this['buttonSound']['pos']['y']=0x5;

},'initHero':function(){
var _0x3e36c1=0x32;
ig['ua']['mobile']&&(_0x3e36c1=0x19),this['animationRun']=new ig['Animation'](this['imageRun'],0.15,[0x0]),this['animationJump']=new ig['Animation'](this['imageStandBy'],0x1,[0x0],!0x0),this['animationFall']=new ig['Animation'](this['imageFall'],0.15,[0x0,0x1],!0x0),this['animationRunFast']=new ig['Animation'](this['imageRun'],0.1,[0x0]),this['animationRun']['pos']={
'x':_0x3e36c1,'y':this['latestY']
},this['animationJump']['pos']={
'x':_0x3e36c1,'y':this['latestY']
},this['animationFall']['pos']={
'x':_0x3e36c1,'y':this['latestY']
},this['animationRunFast']['pos']={
'x':_0x3e36c1,'y':this['latestY']
},this['animationRun']['hitBox']=[{
'x':0x0,'y':-0x6e,'width':0x96,'height':0x1e
},{
'x':0x0,'y':-0x50,'width':0xa5,'height':0x1e
},{
'x':0xa,'y':-0x32,'width':0x8c,'height':0x2d
}];

},'getSpeed':function(){
var _0x4ac584=this['speed']+this['speedAccel'];
return _0x4ac584>this['speedFastest']&&(_0x4ac584=this['speedFastest']),this['status']==STATUS_END?0x0:_0x4ac584;

},'isAnimationFast':!0x1,'initVar':function(){
this['arrayPlatformDesign']=this['arrayPlatformDesign']['concat'](this['getFlat']()),this['latestY']=0x4*ig['system']['height']/0x5;
var _0x4f0c04=ig['game']['load']('highScore');
ig['game']['highScore']=_0x4f0c04?_0x4f0c04:0x0,ig['game']['distanceCounter']=0x0,ig['game']['firstStart']?(ig['game']['firstStart']=!0x1,this['posCurrentScore']={
'x':0.5*ig['system']['width'],'y':-0x64
},this['posPanel']={
'x':0.5*(ig['system']['width']-this['imagePanel']['width']),'y':-0x1f4
},this['posHighScore']={
'x':0.5*ig['system']['width'],'y':0.5*ig['system']['height']+0x32
},this['posTitle']={
'x':0.5*ig['system']['width']-0x14,'y':0xfa
},this['posSubtitle']={
'x':0.5*ig['system']['width'],'y':ig['system']['height']-0x32
},this['posGameOver']={
'x':0.5*ig['system']['width'],'y':-0x64
},this['pointer']=ig['game']['spawnEntity'](EntityPointerSelector,0x32,0x32),this['buttonStart']['pos']['y']=ig['system']['height']-0x4b):(this['posPanel']={
'x':0.5*(ig['system']['width']-this['imagePanel']['width']),'y':-0x1f4
},this['posCurrentScore']={
'x':0.5*ig['system']['width'],'y':-0x64
},this['posHighScore']={
'x':0.5*ig['system']['width'],'y':ig['system']['height']+0xa
},this['posTitle']={
'x':0.5*ig['system']['width'],'y':-0x12c
},this['posSubtitle']={
'x':0.5*ig['system']['width'],'y':-0x64
},this['posGameOver']={
'x':0.5*ig['system']['width'],'y':-0x64
},this['showScore'](),this['hideButtonGame']());

},'initBG':function(){
this['bgCity']=ig['game']['spawnEntity'](BGCity,0x0,0x0,{
'control':this
});

},'initPlatform':function(){
for(this['latestX']=this['getPlatformLatestX']();
this['latestX']<ig['system']['width']+0x64&&this['arrayPlatformDesign']['length'];
){
var _0x171a78=null;
switch(this['arrayPlatformDesign']['shift']()['platform']){
case PLATFORM_BLOCK:this['latestY']-=0x2*this['factorSlope'],_0x171a78=this['spawnPlatformBG'](this['imageGround'],PLATFORM_BLOCK);
break;
case PLATFORM_UNBLOCK:this['latestY']+=0x2*this['factorSlope'],_0x171a78=this['spawnPlatformBG'](this['imageGround'],PLATFORM_FLAT);
break;
case PLATFORM_SLOPE:_0x171a78=this['spawnPlatformBG'](this['imageSlope6x4'],PLATFORM_SLOPE),this['latestY']+=this['factorHeight'];
break;
case PLATFORM_HILL:this['latestY']-=this['factorHeight'],_0x171a78=this['spawnPlatformBG'](this['imageHill6x4'],PLATFORM_HILL);
break;
case PLATFORM_FLAT:this['latestY']+=0x0,_0x171a78=this['spawnPlatformBG'](this['imageGround'],PLATFORM_FLAT);

}this['arrayPlatform']['push'](_0x171a78),this['latestX']=this['getPlatformLatestX']();

}
},'isPressed':!0x1,'update':function(){
this['parent'](),this['updateDistance'](),this['updateAnimation'](),this['updateAnimationMaxY'](),this['updatePositionYHero'](),this['updateJump'](),this['initPlatform'](),this['movePlatform'](),this['moveObstacle'](),this['detectKeyboard'](),this['spawnObject'](),this['updateAcceleration']();

},'speedAccelFactor':0.05,'updateAcceleration':function(){
this['isAccelerating']&&(this['speed']+this['speedAccel']<=this['speedFastest']?this['speedAccel']+=this['speedAccelFactor']:this['isAccelerating']=!0x1),this['isSlowingDown']&&(this['speedAccel']-=this['speedAccelFactor'],this['speed']+this['speedAccel']<this['speed']&&(this['speedAccel']=0x0,this['isSlowingDown']=!0x1));

},'detectKeyboard':function(){
ig['input']['pressed']('jump')&&(this['isPressed']=!0x0),ig['input']['released']('jump')&&(this['isPressed']=!0x1),this['isPressed']&&this['checkJump']();

},'distanceDelay':0x1,'distanceTrigger':0xa,'updateDistance':function(){
this['status']==STATUS_RUN&&(this['distanceDelay']-=ig['system']['tick'],0x0>=this['distanceDelay']&&(this['distanceDelay']=0x1,ig['game']['distanceCounter']++,0x0==ig['game']['distanceCounter']%this['distanceTrigger']&&this['speed']<this['speedFastest']&&(0x0<this['speedAccel']&&!this['isAccelerating']&&(this['isSlowingDown']=!0x0,this['isAnimationFast']=!0x1),0x0==this['speedAccel']&&!this['isSlowingDown']&&(this['isAnimationFast']=this['isAccelerating']=!0x0)),this['speed']<this['speedFastest']&&(this['speed']+=this['speedFactor'])));

},'objectDistance':0x320,'objectIndex':0x1,'spawnObject':function(){
if(this['status']!=STATUS_STANDBY&&(this['objectDistance']-=this['getSpeed'](),!(0x0<this['objectDistance']))){
var _0x21a5dd=null,_0x4d284b=this['objectIndex'];
if(0.8>Math['random']()){
!this['isAccelerating']&&this['objectIndex']==OBSTACLE_LARGE&&(this['objectIndex']=OBSTACLE_MEDIUM,0.5>Math['random']()&&(this['objectIndex']=OBSTACLE_SMALL));
switch(this['objectIndex']){
case OBSTACLE_SMALL:_0x21a5dd=ig['game']['spawnEntity'](ObstacleMedium,ig['system']['width']+0x32,this['latestY']+0x5);
switch(Math['floor'](0x3*Math['random']())){
case 0x0:this['objectIndex']=OBSTACLE_SMALL;
break;
case 0x1:this['objectIndex']=OBSTACLE_MEDIUM;
break;
case 0x2:this['objectIndex']=OBSTACLE_LARGE;

}break;
case OBSTACLE_MEDIUM:_0x21a5dd=ig['game']['spawnEntity'](ObstacleSmall,ig['system']['width']+0x32,this['latestY']+0x5);
switch(Math['floor'](0x3*Math['random']())){
case 0x0:this['objectIndex']=OBSTACLE_SMALL;
break;
case 0x1:this['objectIndex']=OBSTACLE_MEDIUM;
break;
case 0x2:this['objectIndex']=OBSTACLE_LARGE;

}break;
case OBSTACLE_LARGE:switch(_0x21a5dd=ig['game']['spawnEntity'](ObstacleLarge,ig['system']['width']+0x32,this['latestY']+0x5),Math['floor'](0x3*Math['random']())){
case 0x0:this['objectIndex']=OBSTACLE_SMALL;
break;
case 0x1:this['objectIndex']=OBSTACLE_MEDIUM;
break;
case 0x2:this['objectIndex']=OBSTACLE_LARGE;

}
}this['arrayObstacle']['push'](_0x21a5dd);

}var _0x5493cd=this['getSpeed']()-this['speedSlowest'];
this['getSpeed']();
var _0x437812=this['speedFastest']-this['speedSlowest'],_0xa84765=0x190;
ig['ua']['mobile']&&(_0xa84765=0x64),_0xa84765=0x320+_0xa84765*_0x5493cd/_0x437812,this['isSlowingDown']&&(_0xa84765=0x320),this['objectDistance']=Math['floor'](0x190*Math['random']()-0xc8)+_0xa84765,_0xa84765=0xc8,ig['ua']['mobile']&&(_0xa84765=0x32),_0x5493cd=0x14+_0xa84765*_0x5493cd/_0x437812,this['isSlowingDown']&&(_0x5493cd=0x14);
if(0x32<_0x5493cd&&0x96>_0x5493cd&&0.5>Math['random']()){
switch(_0x4d284b){
case OBSTACLE_SMALL:_0x21a5dd=ig['game']['spawnEntity'](ObstacleMedium,ig['system']['width']+0x32+_0x5493cd,this['latestY']+0x5);
break;
case OBSTACLE_MEDIUM:_0x21a5dd=ig['game']['spawnEntity'](ObstacleSmall,ig['system']['width']+0x32+_0x5493cd,this['latestY']+0x5);
break;
case OBSTACLE_LARGE:_0x21a5dd=ig['game']['spawnEntity'](ObstacleLarge,ig['system']['width']+0x32+_0x5493cd,this['latestY']+0x5);

}this['arrayObstacle']['push'](_0x21a5dd);

}if(0x96<_0x5493cd&&0.5>Math['random']()){
switch(_0x4d284b){
case OBSTACLE_SMALL:_0x21a5dd=ig['game']['spawnEntity'](ObstacleMedium,ig['system']['width']+0x32+0.5*_0x5493cd,this['latestY']+0x5);
break;
case OBSTACLE_MEDIUM:_0x21a5dd=ig['game']['spawnEntity'](ObstacleSmall,ig['system']['width']+0x32+0.5*_0x5493cd,this['latestY']+0x5);
break;
case OBSTACLE_LARGE:_0x21a5dd=ig['game']['spawnEntity'](ObstacleLarge,ig['system']['width']+0x32+0.5*_0x5493cd,this['latestY']+0x5);

}this['arrayObstacle']['push'](_0x21a5dd);

}ig['game']['sortEntitiesDeferred']();

}
},'moveObstacle':function(){
for(var _0x59f2d9=[],_0x55a45b=this['arrayObstacle'],_0x219eaa=0x0;
_0x219eaa<_0x55a45b['length'];
_0x219eaa++){
var _0x1c24d0=_0x55a45b[_0x219eaa];
_0x1c24d0['pos']['x']-=this['getSpeed'](),_0x1c24d0['pos']['x']+_0x1c24d0['hitBox']['x']+_0x1c24d0['hitBox']['width']<this['leftLimit']?_0x59f2d9['push'](_0x1c24d0):this['collisionDetection'](_0x1c24d0,this['animationRun'])&&(this['endGame'](),_0x59f2d9['push'](_0x1c24d0));

}this['removeArrayKill'](_0x59f2d9,this['arrayObstacle']);

},'movePlatform':function(){
for(var _0x142092=[],_0x2d5e24=this['arrayPlatform'],_0x36a9a1=0x0;
_0x36a9a1<_0x2d5e24['length'];
_0x36a9a1++){
var _0x462c02=_0x2d5e24[_0x36a9a1],_0x4459ac=this['getSpeed']();
_0x462c02['pos']['x']-=_0x4459ac,0x0>_0x462c02['pos']['x']+_0x462c02['image']['width']&&_0x142092['push'](_0x462c02);

}this['removeArrayKill'](_0x142092,this['arrayPlatform']),0x2>this['arrayPlatformDesign']['length']&&(this['arrayPlatformDesign']=this['arrayPlatformDesign']['concat'](this['getFlat']()));

},'removeArrayKill':function(_0x2dafa3,_0x454e54){
if(_0x2dafa3)for(var _0x429910=0x0;
_0x429910<_0x2dafa3['length'];
_0x429910++){
var _0x4a0ed4=_0x2dafa3[_0x429910];
_0x4a0ed4&&(_0x429910=_0x454e54['indexOf'](_0x4a0ed4),_0x4a0ed4['kill'](),_0x454e54['splice'](_0x429910,0x1));

}
},'updateAnimation':function(){
this['animationJump']['pos']=this['animationRun']['pos'],this['animationFall']['pos']=this['animationRun']['pos'],this['animationRunFast']['pos']=this['animationRun']['pos'],this['animationRun']['update'](),this['animationJump']['update'](),this['animationFall']['update'](),this['animationRunFast']['update']();

},'draw':function(){
this['parent'](),this['drawAnimation'](),this['drawPanel'](),this['drawCurrentScore'](),this['drawHighScore'](),this['drawTitle'](),this['drawGameOver'](),this['drawHitBoxSprite'](),this['drawAccelerating'](),this['drawSlowingDown'](),this['drawLogoEnd']();

},'counterRotateTitle':0.5,'rotateTitle':0x2,'drawLogoEnd':function(){
if(this['status']==STATUS_END){
var _0x38760a=ig['system']['context'];
_0x38760a['save'](),this['counterRotateTitle']-=ig['system']['tick'],0x0>=this['counterRotateTitle']&&(this['rotateTitle']=0x2==this['rotateTitle']?-0x2:0x2,this['counterRotateTitle']=0.5),ig['system']['width']>ig['system']['height']?_0x38760a['translate'](0x320,0x96):_0x38760a['translate'](0.5*ig['system']['width'],0x104),_0x38760a['scale'](0.5,0.5),_0x38760a['rotate'](this['rotateTitle']*Math['PI']/0xb4),this['title']['draw'](-0.5*this['title']['width'],-0.5*this['title']['height']),_0x38760a['restore']();

}
},'drawAccelerating':function(){
if(this['status']!=STATUS_END&&this['isAccelerating']){
var _0x12972e=ig['system']['context'];
_0x12972e['save'](),_0x12972e['translate'](0.5*ig['system']['width'],0x64),_0x12972e['globalAlpha']=this['alphaCounter'],this['imageAccelerating']['draw'](-0.5*this['imageAccelerating']['width'],0x50),_0x12972e['restore']();

}
},'drawSlowingDown':function(){
if(this['status']!=STATUS_END&&this['isSlowingDown']){
var _0x22daf5=ig['system']['context'];
_0x22daf5['save'](),_0x22daf5['translate'](0.5*ig['system']['width'],0x64),_0x22daf5['globalAlpha']=this['alphaCounter'],this['imageSlowingDown']['draw'](-0.5*this['imageSlowingDown']['width'],0x50),_0x22daf5['restore']();

}
},'drawHitBoxSprite':function(){
if(0x0!=ig['game']['hitBoxAlpha']){
var _0x228f70=this['animationRun'],_0x571743=ig['system']['context'],_0x2e2336=_0x228f70['hitBox']['length'];
_0x571743['save'](),_0x571743['fillStyle']='#FF0000',_0x571743['globalAlpha']=ig['game']['hitBoxAlpha'];
for(var _0x5c3bad=0x0;
_0x5c3bad<_0x2e2336;
_0x5c3bad++){
var _0x347635=_0x228f70['hitBox'][_0x5c3bad];
_0x571743['fillRect'](_0x228f70['pos']['x']+_0x347635['x'],_0x228f70['pos']['y']+_0x347635['y'],_0x347635['width'],_0x347635['height']);

}_0x571743['restore']();

}
},'drawTitle':function(){
var _0x797c1f=ig['system']['context'];
_0x797c1f['save'](),_0x797c1f['translate'](this['posTitle']['x'],this['posTitle']['y']),ig['ua']['mobile']&&_0x797c1f['scale'](0.75,0.75),this['title']['draw'](-0.5*this['title']['width'],-0.5*this['title']['height']),_0x797c1f['restore']();

},'drawGameOver':function(){
var _0xe226b8=ig['system']['context'];
_0xe226b8['save'](),_0xe226b8['translate'](this['posGameOver']['x'],this['posGameOver']['y']),this['gameOver']['draw'](-0.5*this['gameOver']['width'],-0.5*this['gameOver']['height']),_0xe226b8['restore']();

},'drawSubtitle':function(){
var _0xb0ae2b=ig['system']['context'];
_0xb0ae2b['save'](),_0xb0ae2b['translate'](this['posSubtitle']['x'],this['posSubtitle']['y']),this['subtitle']['draw'](-0.5*this['subtitle']['width'],-0.5*this['subtitle']['height']),_0xb0ae2b['restore']();

},'drawAnimation':function(){
var _0x1e699a=ig['system']['context'];
this['isAnimationFast']?(_0x1e699a['save'](),_0x1e699a['translate'](this['animationRunFast']['pos']['x'],this['animationRunFast']['pos']['y']-this['imageRun']['height']),this['status']!=STATUS_END&&!this['isJumping']&&this['animationRunFast']['draw'](0x0,0x0)):(_0x1e699a['save'](),_0x1e699a['translate'](this['animationRun']['pos']['x'],this['animationRun']['pos']['y']-this['imageRun']['height']),this['status']!=STATUS_END&&!this['isJumping']&&this['animationRun']['draw'](0x0,0x0)),_0x1e699a['restore'](),_0x1e699a['save'](),_0x1e699a['translate'](this['animationJump']['pos']['x'],this['animationJump']['pos']['y']-this['imageRun']['height']),this['status']!=STATUS_END&&this['isJumping']&&this['animationJump']['draw'](0x0,0x0),_0x1e699a['restore'](),_0x1e699a['save'](),_0x1e699a['translate'](this['animationFall']['pos']['x'],this['animationFall']['pos']['y']-this['imageRun']['height']+0x5),this['status']==STATUS_END&&this['animationFall']['draw'](0x0,0x0),_0x1e699a['restore']();

},'drawPanel':function(){
var _0x4acc25=ig['system']['context'];
_0x4acc25['save'](),_0x4acc25['translate'](this['posPanel']['x'],this['posPanel']['y']),this['imagePanel']['draw'](0x0,0x0),_0x4acc25['restore']();

},'drawCurrentScore':function(){
var _0x478b8e=ig['system']['context'],_0x2a841a=0x0;
_0x478b8e['save'](),_0x478b8e['fillStyle']=this['status']==STATUS_END?'#FFFFFF':'#FF0000',_0x478b8e['font']='60px\x20insaniburger',_0x478b8e['textAlign']='left',_0x2a841a=_0x478b8e['measureText'](ig['game']['distanceCounter']+'')['width'],_0x478b8e['restore'](),_0x2a841a=0.5*(ig['system']['width']-(this['distance']['width']+0xa+_0x2a841a)),_0x478b8e['save'](),_0x478b8e['translate'](_0x2a841a,this['posCurrentScore']['y']),this['distance']['draw'](0x0,0x0),_0x478b8e['restore'](),_0x478b8e['save'](),_0x478b8e['translate'](0x0,0x0),_0x478b8e['fillStyle']=this['status']==STATUS_END?'#FFFFFF':'#FF0000',_0x478b8e['font']='60px\x20insaniburger',_0x478b8e['textAlign']='left',_0x478b8e['fillText'](ig['game']['distanceCounter']+'',_0x2a841a+this['distance']['width']+0xa,this['posCurrentScore']['y']+0x26),_0x478b8e['restore']();

},'drawHighScore':function(){
if(!(this['status']!=STATUS_END&&(this['status']==STATUS_STANDBY||0x0>=ig['game']['distanceCounter']))){
var _0x121150=ig['system']['context'];
_0x121150['save'](),_0x121150['fillStyle']=this['status']==STATUS_END?'#FFFFFF':'#FF0000',_0x121150['font']='60px\x20insaniburger',_0x121150['textAlign']='left',textWidth=_0x121150['measureText'](ig['game']['highScore']+'')['width'],_0x121150['restore']();
var _0x3ca7a0=0.5*(ig['system']['width']-(this['trophy']['width']+0xa+textWidth));
_0x121150['save'](),_0x121150['translate'](_0x3ca7a0,this['posHighScore']['y']),this['trophy']['draw'](0x0,0x0),_0x121150['restore'](),_0x121150['save'](),_0x121150['translate'](0x0,0x0),_0x121150['fillStyle']=this['status']==STATUS_END?'#FFFFFF':'#FF0000',_0x121150['font']='60px\x20insaniburger',_0x121150['textAlign']='left',_0x121150['fillText'](ig['game']['highScore']+'',_0x3ca7a0+this['trophy']['width']+0xa,this['posHighScore']['y']+0x26),_0x121150['restore']();

}
},'tweenRate':0.5,'updateJump':function(){
this['pointer']&&this['status']==STATUS_RUN&&(0x0<this['jumpCounter']&&this['jumpCounter']--,this['isJump']()&&this['checkJump']());

},'checkJump':function(){
0x0==this['jumpCounter']&&!this['isJumping']&&this['doJump']();

},'isJump':function(){
if(!this['pointer']['isPressed'])return!0x1;
var _0xbb6b7c={
'x':this['buttonSound']['pos']['x'],'y':this['buttonSound']['pos']['y'],'width':this['buttonSound']['image']['width'],'height':this['buttonSound']['image']['height']
},_0x3c1fdb={
'x':this['pointer']['pos']['x'],'y':this['pointer']['pos']['y'],'width':this['pointer']['size']['x'],'height':this['pointer']['size']['y']
};
return this['aabb']({
'x':this['buttonFS']['pos']['x'],'y':this['buttonFS']['pos']['y'],'width':this['buttonFS']['enterImage']['width'],'height':this['buttonFS']['enterImage']['height']
},_0x3c1fdb)||this['aabb'](_0xbb6b7c,_0x3c1fdb)?!0x1:!0x0;

},'hideButtonGame':function(){
this['buttonMoreGames']['hide'](),this['tween']({
'buttonMoreGames':{
'pos':{
'y':-0x64
}
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){

}['bind'](this)
})['start']();

},'showButtonGame':function(){
this['buttonMoreGames']['show'](),this['tween']({
'buttonMoreGames':{
'pos':{
'y':0x5
}
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']();

},'startGame':function(){
this['status']!=STATUS_END&&this['status']!=STATUS_RUN&&this['status']!=STATUS_ANIMATING&&(this['status']=STATUS_ANIMATING,this['hideButtonGame'](),this['tween']({
'posHighScore':{
'y':-0x12c
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){

}['bind'](this)
})['start'](),this['tween']({
'posTitle':{
'y':-0x12c
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){

}['bind'](this)
})['start'](),this['tween']({
'posSubtitle':{
'y':ig['system']['height']+0xc8
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':this['showScore']['bind'](this)
})['start'](),_eventStartGame());

},'showScore':function(){
console['log']('showScore'),this['tween']({
'posCurrentScore':{
'y':0xa
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'delay':0.5,'onComplete':function(){
this['status']=STATUS_RUN,this['pointer']||(this['pointer']=ig['game']['spawnEntity'](EntityPointerSelector,0x32,0x32));

}['bind'](this)
})['start']();

},'restartGame':function(){
this['buttonMoreGames']&&this['buttonMoreGames']['kill'](),this['readyToRestart']&&ig['game']['director']['reloadLevel']();

},'endGame':function(){
this['speed']=0x0,this['status']=STATUS_END,this['animationFall']['rewind'](),this['showButtonGame'](),ig['soundHandler']['sfxPlayer']['play']('fall');
for(var _0x48aa84=this['arrayObstacle'],_0x4f7cfb=0x0;
_0x4f7cfb<_0x48aa84['length'];
_0x4f7cfb++)_0x48aa84[_0x4f7cfb]['kill']();
ig['game']['distanceCounter']>ig['game']['highScore']&&(ig['game']['highScore']=ig['game']['distanceCounter'],ig['game']['save']('highScore',ig['game']['highScore'])),this['buttonRestart']['moveY'](ig['system']['height']-0x96),this['buttonHome']['moveY'](ig['system']['height']-0x50),this['tween']({
'posTitle':{
'y':-0x12c
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){

}['bind'](this)
})['start'](),this['tween']({
'posPanel':{
'y':0.5*(ig['system']['height']-this['imagePanel']['height'])
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start'](),this['tween']({
'posHighScore':{
'y':0.5*ig['system']['height']+0x23-0x16
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start'](),this['tween']({
'posCurrentScore':{
'y':0.5*ig['system']['height']-0x23-0x16
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start'](),_0x48aa84=0.2*ig['system']['height'],ig['system']['height']>ig['system']['width']&&(_0x48aa84=0x78),this['tween']({
'posGameOver':{
'y':_0x48aa84
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start'](),this['posSubtitle']['y']=ig['system']['height']+0x64,this['tween']({
'posSubtitle':{
'y':ig['system']['height']-0x32
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['readyToRestart']=!0x0;

}['bind'](this)
})['start'](),_eventEndGame(ig['game']['highScore']);

},'readyToRestart':!0x1,'doJump':function(){
this['isJumping']&&(this['isJumpingSecond']=!0x0),this['jumpForceUp']=this['jumpForceUpDefault'],this['jumpCounter']=0x14,this['isJumping']=!0x0,ig['soundHandler']['sfxPlayer']['play']('jump');

},'updateAnimationMaxY':function(){
if(this['animationRun']){
var _0xdd403c=this['updateMaxYHero'](this['animationRun']);
this['animationRun']['maxY']=_0xdd403c;

}
},'updateMaxYHero':function(_0x527c13){
_0x527c13=this['detectCurrentPlatform'](_0x527c13);
if(null!=_0x527c13)return _0x527c13['pos']['y'];

},'updatePositionYHero':function(){
this['animationRun']&&(this['isJumping']?(this['animationRun']['pos']['y']-=this['jumpForceUp'],this['jumpForceUp']-=this['jumpForceUpFactor'],this['animationRun']['pos']['y']>=this['animationRun']['maxY']&&(this['animationRun']['pos']['y']=this['animationRun']['maxY']+0x5,this['isJumpingSecond']=this['isJumping']=!0x1)):this['animationRun']['pos']['y']=this['animationRun']['maxY']+0x5);

},'detectCurrentPlatform':function(_0x3ad328){
_0x3ad328=_0x3ad328['pos']['x'];
for(var _0xa05a3e=this['arrayPlatform'],_0xe51675=0x0;
_0xe51675<_0xa05a3e['length'];
_0xe51675++){
var _0x3f30b4=_0xa05a3e[_0xe51675];
if(_0x3ad328>=_0x3f30b4['pos']['x']&&_0x3ad328<_0x3f30b4['pos']['x']+_0x3f30b4['image']['width'])return _0x3f30b4;

}
},'spawnPlatformBG':function(_0x5499ab){
return this['currentPlatform']=_0x5499ab,_0x5499ab=ig['game']['spawnEntity'](Platform,this['latestX']-0x1,this['latestY'],{
'image':this['imageGround'],'control':this
}),ig['game']['sortEntitiesDeferred'](),this['platformCounter']++,_0x5499ab;

},'getPlatformLatestX':function(){
if(0x1>this['arrayPlatform']['length'])return 0x0;
var _0x4fde03=this['arrayPlatform'][this['arrayPlatform']['length']-0x1];
return _0x4fde03['pos']['x']+_0x4fde03['image']['width'];

},'getFlat':function(){
return[{
'platform':PLATFORM_FLAT
},{
'platform':PLATFORM_FLAT
},{
'platform':PLATFORM_FLAT
},{
'platform':PLATFORM_FLAT
},{
'platform':PLATFORM_FLAT
},{
'platform':PLATFORM_FLAT
},{
'platform':PLATFORM_FLAT
},{
'platform':PLATFORM_FLAT
},{
'platform':PLATFORM_FLAT
},{
'platform':PLATFORM_FLAT
}];

},'collisionDetection':function(_0x4d3405,_0x6b4904,_0x284454,_0x304d0d){
if(!_0x4d3405||!_0x6b4904)return!0x1;
for(var _0xee762c=0x0;
_0xee762c<_0x4d3405['hitBox']['length'];
_0xee762c++)for(var _0x5a72bf=_0x4d3405['hitBox'][_0xee762c],_0x24610c=0x0;
_0x24610c<_0x6b4904['hitBox']['length'];
_0x24610c++){
var _0x1a3847=_0x6b4904['hitBox'][_0x24610c],_0x51d548={
'x':_0x4d3405['pos']['x']+_0x5a72bf['x'],'y':_0x4d3405['pos']['y']+_0x5a72bf['y'],'width':_0x5a72bf['width'],'height':_0x5a72bf['height']
},_0x1a3847={
'x':_0x6b4904['pos']['x']+_0x1a3847['x'],'y':_0x6b4904['pos']['y']+_0x1a3847['y'],'width':_0x1a3847['width'],'height':_0x1a3847['height']
};
_0x284454&&(_0x51d548['x']+=_0x284454['x'],_0x51d548['y']+=_0x284454['y'],_0x51d548['width']+=_0x284454['width'],_0x51d548['height']+=_0x284454['height']),_0x304d0d&&(_0x1a3847['x']+=_0x304d0d['x'],_0x1a3847['y']+=_0x304d0d['y'],_0x1a3847['width']+=_0x304d0d['width'],_0x1a3847['height']+=_0x304d0d['height']);
if(this['aabb'](_0x51d548,_0x1a3847))return!0x0;

}return!0x1;

},'aabb':function(_0x32d800,_0x40abdf){
return _0x32d800['x']<_0x40abdf['x']+_0x40abdf['width']&&_0x32d800['x']+_0x32d800['width']>_0x40abdf['x']&&_0x32d800['y']<_0x40abdf['y']+_0x40abdf['height']&&_0x32d800['y']+_0x32d800['height']>_0x40abdf['y']?!0x0:!0x1;

}
});

});
var PLATFORM_SLOPE='slope4x6',PLATFORM_HILL='hill4x6',PLATFORM_FLAT='flat3x4',PLATFORM_BLOCK='block',PLATFORM_UNBLOCK='unblock',STATUS_STANDBY='standby',STATUS_RUN='run',STATUS_END='stop',STATUS_ANIMATING='animating',ZINDEX_OBSTACLE=0xc8,ANIMATION_RUN='run',ANIMATION_JUMP='jump',ANIMATION_DEAD='fall',OBSTACLE_SMALL=0x0,OBSTACLE_MEDIUM=0x1,OBSTACLE_LARGE=0x2;
ig['baked']=!0x0,ig['module']('game.levels.run')['requires']('impact.image','game.entities.controls.run-control')['defines'](function(){
LevelRun={
'entities':[{
'type':'RunControl','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.packer.packer-plugin','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.run')['defines'](function(){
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
'name':'MJS-Burger-King-Jumping-Whopper','version':'1.0','frameworkVersion':'1.0.0','sessionData':{

},'io':null,'paused':![],'tweens':null,'distanceCounter':0x0,'hitBoxAlpha':0x0,'highScore':0x0,'isMuted':![],'firstStart':!![],'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['finalize']();

},'initData':function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x6bfd0b=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x6bfd0b,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x6bfd0b);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x2267dc){
console['log'](_0x2267dc);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,LevelRun]):this['director']=new ig['Director'](this,[LevelOpening,LevelRun]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x13bb67){
console['log'](_0x13bb67),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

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

},'showOverlay':function(_0x5eaaf2){
for(i=0x0;
i<_0x5eaaf2['length'];
i++){
if($('#'+_0x5eaaf2[i]))$('#'+_0x5eaaf2[i])['show']();
if(document['getElementById'](_0x5eaaf2[i]))document['getElementById'](_0x5eaaf2[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0xa3752b){
for(i=0x0;
i<_0xa3752b['length'];
i++){
if($('#'+_0xa3752b[i]))$('#'+_0xa3752b[i])['hide']();
if(document['getElementById'](_0xa3752b[i]))document['getElementById'](_0xa3752b[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x5c5ef2=0x0;
_0x5c5ef2<this['entities']['length'];
_0x5c5ef2++){
this['entities'][_0x5c5ef2]['ignorePause']&&this['entities'][_0x5c5ef2]['update']();

}
},'checkWhilePaused':function(){
var _0xd47749={

};
for(var _0x5d6eda=0x0;
_0x5d6eda<this['entities']['length'];
_0x5d6eda++){
var _0x3ac59f=this['entities'][_0x5d6eda];
if(_0x3ac59f['ignorePause']){
if(_0x3ac59f['type']==ig['Entity']['TYPE']['NONE']&&_0x3ac59f['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x3ac59f['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x1aa7e7={

},_0x2ee129=Math['floor'](_0x3ac59f['pos']['x']/this['cellSize']),_0x4fb6b1=Math['floor'](_0x3ac59f['pos']['y']/this['cellSize']),_0x5295a0=Math['floor']((_0x3ac59f['pos']['x']+_0x3ac59f['size']['x'])/this['cellSize'])+0x1,_0x5e4fcd=Math['floor']((_0x3ac59f['pos']['y']+_0x3ac59f['size']['y'])/this['cellSize'])+0x1;
for(var _0x3c6197=_0x2ee129;
_0x3c6197<_0x5295a0;
_0x3c6197++){
for(var _0x4dcfa9=_0x4fb6b1;
_0x4dcfa9<_0x5e4fcd;
_0x4dcfa9++){
if(!_0xd47749[_0x3c6197])_0xd47749[_0x3c6197]={

},_0xd47749[_0x3c6197][_0x4dcfa9]=[_0x3ac59f];
else{
if(!_0xd47749[_0x3c6197][_0x4dcfa9])_0xd47749[_0x3c6197][_0x4dcfa9]=[_0x3ac59f];
else{
var _0x15bec4=_0xd47749[_0x3c6197][_0x4dcfa9];
for(var _0x248d83=0x0;
_0x248d83<_0x15bec4['length'];
_0x248d83++){
_0x3ac59f['touches'](_0x15bec4[_0x248d83])&&!_0x1aa7e7[_0x15bec4[_0x248d83]['id']]&&(_0x1aa7e7[_0x15bec4[_0x248d83]['id']]=!![],ig['Entity']['checkPair'](_0x3ac59f,_0x15bec4[_0x248d83]));

}_0x15bec4['push'](_0x3ac59f);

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
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x4cf599,_0x401b54,_0x5b52fb){
var _0x289e12=_0x4cf599['canvas'];
_0x4cf599['clearRect'](0x0,0x0,_0x401b54,_0x5b52fb),_0x289e12['style']['display']='none',_0x289e12['offsetHeight'],_0x289e12['style']['display']='inherit';

},'drawDebug':function(){
if(!ig['global']['wm']){
this['debugEnable']();
if(this['viewDebug']){
ig['system']['context']['fillStyle']='#000000',ig['system']['context']['globalAlpha']=0.35,ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width']/0x4,ig['system']['height']),ig['system']['context']['globalAlpha']=0x1;
if(this['debug']&&this['debug']['length']>0x0)for(i=0x0;
i<this['debug']['length'];
i++){
ig['system']['context']['font']='10px\x20insaniburger',ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillText'](this['debugLine']-this['debug']['length']+i+':\x20'+this['debug'][i],0xa,0x32+0xa*i);

}
}
}
},'debugCL':function(_0x55c599){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x55c599)):(this['debug']['length']<0x32?this['debug']['push'](_0x55c599):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x55c599)),this['debugLine']++),console['log'](_0x55c599);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

}
}),ig['packer']['initPacker'](function(){
ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x52bc23=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x52bc23,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x52bc23,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient']();

}['bind'](this)),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
var _STARTDIRECTLY=!0x1;
