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
'TryYourLuck':'TRY\x20YOUR\x20LUCK','Spin':'SPIN','Settings':'SETTINGS','BGM':'BGM','SFX':'SFX','Home':'HOME','Resume':'RESUME','Exit':'EXIT','On':'ON','Off':'OFF','YouLost':'YOU\x20LOST!','YouWon':'YOU\x20WON!','BetterLuck':'Better\x20luck','NextTime':'next\x20time.','OrganizerWillContact':'The\x20organizer\x20will\x20contact\x20you','AfterTheEvent':'after\x20the\x20event\x20is\x20over.'
},'WinPopup':{
'prizeTextSize':0x12c,'prizeTextSizeWithImage':0x4b,'prizeTextOffset':0x190,'prizeTextOffsetWithImage':0x145,'prizeImageOffset':0x1db
},'Wheel':{
'prizeImageOffset':0xb9,'sliceTextOffset':0xc7,'sliceTextSize':0x38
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
'Enabled':!0x1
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
},MobileAdInGamePreroll={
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
var _0x56acb9=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0xa5f2a8=_0x56acb9['MobileAdInGamePreroll'],_0x348c15=_0xa5f2a8+_0x56acb9['MobileAdInGamePreroll2'],_0x56acb9=_0x348c15+_0x56acb9['MobileAdInGamePreroll3'],_0xe2fa21=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0xe2fa21),_0xe2fa21<=_0xa5f2a8?this['selectedOverlayName']='MobileAdInGamePreroll':_0xe2fa21<=_0x348c15?this['selectedOverlayName']='MobileAdInGamePreroll2':_0xe2fa21<=_0x56acb9&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x5141d0){
var _0x296d15=_0x5141d0,_0x1ec8cc=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x296d15+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x296d15--,0x0>_0x296d15&&(clearInterval(_0x1ec8cc),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x5c0141=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x410c2a=_0x5c0141['MobileAdInGameHeader'],_0x290ee3=_0x410c2a+_0x5c0141['MobileAdInGameHeader2'],_0x5c0141=_0x290ee3+_0x5c0141['MobileAdInGameHeader3'],_0x52d378=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x52d378),_0x52d378<=_0x410c2a?this['selectedOverlayName']='MobileAdInGameHeader':_0x52d378<=_0x290ee3?this['selectedOverlayName']='MobileAdInGameHeader2':_0x52d378<=_0x5c0141&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0xb142aa){
var _0x49cfa5=setInterval(function(){
_0xb142aa--,0x0>_0xb142aa&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x49cfa5));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x313e0d=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x412533=_0x313e0d['MobileAdInGameFooter'],_0x4638f4=_0x412533+_0x313e0d['MobileAdInGameFooter2'],_0x313e0d=_0x4638f4+_0x313e0d['MobileAdInGameFooter3'],_0x44d7f8=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x44d7f8),_0x44d7f8<=_0x412533?this['selectedOverlayName']='MobileAdInGameFooter':_0x44d7f8<=_0x4638f4?this['selectedOverlayName']='MobileAdInGameFooter2':_0x44d7f8<=_0x313e0d&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x509d23){
var _0x7e4ce5=setInterval(function(){
_0x509d23--,0x0>_0x509d23&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x7e4ce5));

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
var _0x52501b=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x135876=_0x52501b['MobileAdInGameEnd'],_0x4f2d30=_0x135876+_0x52501b['MobileAdInGameEnd2'],_0x52501b=_0x4f2d30+_0x52501b['MobileAdInGameEnd3'],_0x4c7caa=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4c7caa),_0x4c7caa<=_0x135876?this['selectedOverlayName']='MobileAdInGameEnd':_0x4c7caa<=_0x4f2d30?this['selectedOverlayName']='MobileAdInGameEnd2':_0x4c7caa<=_0x52501b&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x1c5c96){
var _0x4dc95d=_0x1c5c96,_0x4bf9fc=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x4dc95d+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x4dc95d--,0x0>_0x4dc95d&&(clearInterval(_0x4bf9fc),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x4b73c0,_0x1d7fbd){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x4b73c0['document']?_0x1d7fbd(_0x4b73c0,!0x0):function(_0x1394aa){
if(!_0x1394aa['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x1d7fbd(_0x1394aa);

}:_0x1d7fbd(_0x4b73c0);

}('undefined'!=typeof window?window:this,function(_0x5b2f6f,_0x13a65a){
function _0x232b6d(_0x482541,_0x1efc50){
_0x1efc50=_0x1efc50||_0x20e6aa;
var _0x31b8fb=_0x1efc50['createElement']('script');
_0x31b8fb['text']=_0x482541,_0x1efc50['head']['appendChild'](_0x31b8fb)['parentNode']['removeChild'](_0x31b8fb);

}function _0x519684(_0x473eb1){
var _0xdc19e3=!!_0x473eb1&&'length'in _0x473eb1&&_0x473eb1['length'],_0x19be2a=_0x2628cd['type'](_0x473eb1);
return'function'!==_0x19be2a&&!_0x2628cd['isWindow'](_0x473eb1)&&('array'===_0x19be2a||0x0===_0xdc19e3||'number'==typeof _0xdc19e3&&0x0<_0xdc19e3&&_0xdc19e3-0x1 in _0x473eb1);

}function _0x449c7d(_0x3af529,_0x4361fe){
return _0x3af529['nodeName']&&_0x3af529['nodeName']['toLowerCase']()===_0x4361fe['toLowerCase']();

}function _0x36a928(_0x37907a,_0x336964,_0x32c304){
return _0x2628cd['isFunction'](_0x336964)?_0x2628cd['grep'](_0x37907a,function(_0x26ee72,_0x1a7853){
return!!_0x336964['call'](_0x26ee72,_0x1a7853,_0x26ee72)!==_0x32c304;

}):_0x336964['nodeType']?_0x2628cd['grep'](_0x37907a,function(_0x1b915a){
return _0x1b915a===_0x336964!==_0x32c304;

}):'string'!=typeof _0x336964?_0x2628cd['grep'](_0x37907a,function(_0x2701c9){
return-0x1<_0x3a1737['call'](_0x336964,_0x2701c9)!==_0x32c304;

}):_0x31365a['test'](_0x336964)?_0x2628cd['filter'](_0x336964,_0x37907a,_0x32c304):(_0x336964=_0x2628cd['filter'](_0x336964,_0x37907a),_0x2628cd['grep'](_0x37907a,function(_0x35db6e){
return-0x1<_0x3a1737['call'](_0x336964,_0x35db6e)!==_0x32c304&&0x1===_0x35db6e['nodeType'];

}));

}function _0x2f6dab(_0x5c7126,_0x58c227){
for(;
(_0x5c7126=_0x5c7126[_0x58c227])&&0x1!==_0x5c7126['nodeType'];
);
return _0x5c7126;

}function _0x32fa55(_0x180654){
return _0x180654;

}function _0x2c30bc(_0x1e1fe6){
throw _0x1e1fe6;

}function _0x10f62f(_0x5de071,_0x4ad14e,_0x53fadd,_0x3e35d9){
var _0x12d549;
try{
_0x5de071&&_0x2628cd['isFunction'](_0x12d549=_0x5de071['promise'])?_0x12d549['call'](_0x5de071)['done'](_0x4ad14e)['fail'](_0x53fadd):_0x5de071&&_0x2628cd['isFunction'](_0x12d549=_0x5de071['then'])?_0x12d549['call'](_0x5de071,_0x4ad14e,_0x53fadd):_0x4ad14e['apply'](void 0x0,[_0x5de071]['slice'](_0x3e35d9));

}catch(_0x444179){
_0x53fadd['apply'](void 0x0,[_0x444179]);

}
}function _0x391984(){
_0x20e6aa['removeEventListener']('DOMContentLoaded',_0x391984),_0x5b2f6f['removeEventListener']('load',_0x391984),_0x2628cd['ready']();

}function _0x6f38f8(){
this['expando']=_0x2628cd['expando']+_0x6f38f8['uid']++;

}function _0x5d618d(_0x236e43,_0x2ff785,_0x514223){
var _0x35751d;
if(void 0x0===_0x514223&&0x1===_0x236e43['nodeType']){
if(_0x35751d='data-'+_0x2ff785['replace'](_0x4122ba,'-$&')['toLowerCase'](),_0x514223=_0x236e43['getAttribute'](_0x35751d),'string'==typeof _0x514223){
try{
_0x514223='true'===_0x514223||'false'!==_0x514223&&('null'===_0x514223?null:_0x514223===+_0x514223+''?+_0x514223:_0x3ae7da['test'](_0x514223)?JSON['parse'](_0x514223):_0x514223);

}catch(_0x509175){

}_0xef8267['set'](_0x236e43,_0x2ff785,_0x514223);

}else _0x514223=void 0x0;

}return _0x514223;

}function _0x56c289(_0x52b87c,_0x5b0b9a,_0x4e074b,_0x1f3f9b){
var _0x36c47f,_0x48eb9c=0x1,_0x4ef28c=0x14,_0x350e2d=_0x1f3f9b?function(){
return _0x1f3f9b['cur']();

}:function(){
return _0x2628cd['css'](_0x52b87c,_0x5b0b9a,'');

},_0x414ea0=_0x350e2d(),_0x541707=_0x4e074b&&_0x4e074b[0x3]||(_0x2628cd['cssNumber'][_0x5b0b9a]?'':'px'),_0x3f3fe6=(_0x2628cd['cssNumber'][_0x5b0b9a]||'px'!==_0x541707&&+_0x414ea0)&&_0x27dfcd['exec'](_0x2628cd['css'](_0x52b87c,_0x5b0b9a));
if(_0x3f3fe6&&_0x3f3fe6[0x3]!==_0x541707){
_0x541707=_0x541707||_0x3f3fe6[0x3],_0x4e074b=_0x4e074b||[],_0x3f3fe6=+_0x414ea0||0x1;
do _0x48eb9c=_0x48eb9c||'.5',_0x3f3fe6/=_0x48eb9c,_0x2628cd['style'](_0x52b87c,_0x5b0b9a,_0x3f3fe6+_0x541707);
while(_0x48eb9c!==(_0x48eb9c=_0x350e2d()/_0x414ea0)&&0x1!==_0x48eb9c&&--_0x4ef28c);

}return _0x4e074b&&(_0x3f3fe6=+_0x3f3fe6||+_0x414ea0||0x0,_0x36c47f=_0x4e074b[0x1]?_0x3f3fe6+(_0x4e074b[0x1]+0x1)*_0x4e074b[0x2]:+_0x4e074b[0x2],_0x1f3f9b&&(_0x1f3f9b['unit']=_0x541707,_0x1f3f9b['start']=_0x3f3fe6,_0x1f3f9b['end']=_0x36c47f)),_0x36c47f;

}function _0x941bbc(_0x52551b,_0x2de17f){
for(var _0x5ddde2,_0x2511aa,_0x101cc2=[],_0xefc993=0x0,_0x4bbbd3=_0x52551b['length'];
_0xefc993<_0x4bbbd3;
_0xefc993++)if(_0x2511aa=_0x52551b[_0xefc993],_0x2511aa['style']){
if(_0x5ddde2=_0x2511aa['style']['display'],_0x2de17f){
if('none'===_0x5ddde2&&(_0x101cc2[_0xefc993]=_0x3d0cfb['get'](_0x2511aa,'display')||null,_0x101cc2[_0xefc993]||(_0x2511aa['style']['display']='')),''===_0x2511aa['style']['display']&&_0x6cf1e0(_0x2511aa)){
_0x5ddde2=_0x101cc2;
var _0x12df9d=_0xefc993,_0x535aeb,_0x5e7def=void 0x0;
_0x535aeb=_0x2511aa['ownerDocument'];
var _0x470352=_0x2511aa['nodeName'];
_0x535aeb=(_0x2511aa=_0x275557[_0x470352])?_0x2511aa:(_0x5e7def=_0x535aeb['body']['appendChild'](_0x535aeb['createElement'](_0x470352)),_0x2511aa=_0x2628cd['css'](_0x5e7def,'display'),_0x5e7def['parentNode']['removeChild'](_0x5e7def),'none'===_0x2511aa&&(_0x2511aa='block'),_0x275557[_0x470352]=_0x2511aa,_0x2511aa),_0x5ddde2[_0x12df9d]=_0x535aeb;

}
}else'none'!==_0x5ddde2&&(_0x101cc2[_0xefc993]='none',_0x3d0cfb['set'](_0x2511aa,'display',_0x5ddde2));

}for(_0xefc993=0x0;
_0xefc993<_0x4bbbd3;
_0xefc993++)null!=_0x101cc2[_0xefc993]&&(_0x52551b[_0xefc993]['style']['display']=_0x101cc2[_0xefc993]);
return _0x52551b;

}function _0x510cb0(_0x4286cf,_0x55d2d2){
var _0x2e00d0;
return _0x2e00d0='undefined'!=typeof _0x4286cf['getElementsByTagName']?_0x4286cf['getElementsByTagName'](_0x55d2d2||'*'):'undefined'!=typeof _0x4286cf['querySelectorAll']?_0x4286cf['querySelectorAll'](_0x55d2d2||'*'):[],void 0x0===_0x55d2d2||_0x55d2d2&&_0x449c7d(_0x4286cf,_0x55d2d2)?_0x2628cd['merge']([_0x4286cf],_0x2e00d0):_0x2e00d0;

}function _0x209b97(_0x363675,_0x3819d3){
for(var _0x3e1dae=0x0,_0x183ab6=_0x363675['length'];
_0x3e1dae<_0x183ab6;
_0x3e1dae++)_0x3d0cfb['set'](_0x363675[_0x3e1dae],'globalEval',!_0x3819d3||_0x3d0cfb['get'](_0x3819d3[_0x3e1dae],'globalEval'));

}function _0x3ef73b(_0x36f689,_0x171bd7,_0x36cf1a,_0x340fb4,_0x20a27b){
for(var _0x4a21ac,_0x33c402,_0x3d6646,_0x35dfdb,_0x319d6b=_0x171bd7['createDocumentFragment'](),_0x10cba4=[],_0x3bdbdf=0x0,_0x59b215=_0x36f689['length'];
_0x3bdbdf<_0x59b215;
_0x3bdbdf++)if(_0x4a21ac=_0x36f689[_0x3bdbdf],_0x4a21ac||0x0===_0x4a21ac){
if('object'===_0x2628cd['type'](_0x4a21ac))_0x2628cd['merge'](_0x10cba4,_0x4a21ac['nodeType']?[_0x4a21ac]:_0x4a21ac);
else{
if(_0x1e965e['test'](_0x4a21ac)){
_0x33c402=_0x33c402||_0x319d6b['appendChild'](_0x171bd7['createElement']('div')),_0x3d6646=(_0x427957['exec'](_0x4a21ac)||['',''])[0x1]['toLowerCase'](),_0x3d6646=_0x180afc[_0x3d6646]||_0x180afc['_default'],_0x33c402['innerHTML']=_0x3d6646[0x1]+_0x2628cd['htmlPrefilter'](_0x4a21ac)+_0x3d6646[0x2];
for(_0x3d6646=_0x3d6646[0x0];
_0x3d6646--;
)_0x33c402=_0x33c402['lastChild'];
_0x2628cd['merge'](_0x10cba4,_0x33c402['childNodes']),_0x33c402=_0x319d6b['firstChild'],_0x33c402['textContent']='';

}else _0x10cba4['push'](_0x171bd7['createTextNode'](_0x4a21ac));

}
}_0x319d6b['textContent']='';
for(_0x3bdbdf=0x0;
_0x4a21ac=_0x10cba4[_0x3bdbdf++];
)if(_0x340fb4&&-0x1<_0x2628cd['inArray'](_0x4a21ac,_0x340fb4))_0x20a27b&&_0x20a27b['push'](_0x4a21ac);
else{
if(_0x35dfdb=_0x2628cd['contains'](_0x4a21ac['ownerDocument'],_0x4a21ac),_0x33c402=_0x510cb0(_0x319d6b['appendChild'](_0x4a21ac),'script'),_0x35dfdb&&_0x209b97(_0x33c402),_0x36cf1a){
for(_0x3d6646=0x0;
_0x4a21ac=_0x33c402[_0x3d6646++];
)_0x4c7e9e['test'](_0x4a21ac['type']||'')&&_0x36cf1a['push'](_0x4a21ac);

}
}return _0x319d6b;

}function _0x74646c(){
return!0x0;

}function _0x4ea947(){
return!0x1;

}function _0x1e3702(){
try{
return _0x20e6aa['activeElement'];

}catch(_0xd04287){

}
}function _0x5edd50(_0x13c32a,_0x4bf0b6,_0x493f81,_0x2599b2,_0x2581e1,_0x349b07){
var _0x2f8854,_0x269b4f;
if('object'==typeof _0x4bf0b6){
'string'!=typeof _0x493f81&&(_0x2599b2=_0x2599b2||_0x493f81,_0x493f81=void 0x0);
for(_0x269b4f in _0x4bf0b6)_0x5edd50(_0x13c32a,_0x269b4f,_0x493f81,_0x2599b2,_0x4bf0b6[_0x269b4f],_0x349b07);
return _0x13c32a;

}if(null==_0x2599b2&&null==_0x2581e1?(_0x2581e1=_0x493f81,_0x2599b2=_0x493f81=void 0x0):null==_0x2581e1&&('string'==typeof _0x493f81?(_0x2581e1=_0x2599b2,_0x2599b2=void 0x0):(_0x2581e1=_0x2599b2,_0x2599b2=_0x493f81,_0x493f81=void 0x0)),!0x1===_0x2581e1)_0x2581e1=_0x4ea947;
else{
if(!_0x2581e1)return _0x13c32a;

}return 0x1===_0x349b07&&(_0x2f8854=_0x2581e1,_0x2581e1=function(_0x5319d5){
return _0x2628cd()['off'](_0x5319d5),_0x2f8854['apply'](this,arguments);

},_0x2581e1['guid']=_0x2f8854['guid']||(_0x2f8854['guid']=_0x2628cd['guid']++)),_0x13c32a['each'](function(){
_0x2628cd['event']['add'](this,_0x4bf0b6,_0x2581e1,_0x2599b2,_0x493f81);

});

}function _0x1176f3(_0x495950,_0x184ab5){
return _0x449c7d(_0x495950,'table')&&_0x449c7d(0xb!==_0x184ab5['nodeType']?_0x184ab5:_0x184ab5['firstChild'],'tr')?_0x2628cd('>tbody',_0x495950)[0x0]||_0x495950:_0x495950;

}function _0x12656d(_0x144461){
return _0x144461['type']=(null!==_0x144461['getAttribute']('type'))+'/'+_0x144461['type'],_0x144461;

}function _0x1804be(_0x5cd4b4){
var _0x1bfe60=_0x38194b['exec'](_0x5cd4b4['type']);
return _0x1bfe60?_0x5cd4b4['type']=_0x1bfe60[0x1]:_0x5cd4b4['removeAttribute']('type'),_0x5cd4b4;

}function _0x36eea7(_0x593153,_0x479d92){
var _0x4bf200,_0xda5519,_0x3505e6,_0x4a7fc4,_0x40540f,_0x3f564b;
if(0x1===_0x479d92['nodeType']){
if(_0x3d0cfb['hasData'](_0x593153)&&(_0x4bf200=_0x3d0cfb['access'](_0x593153),_0xda5519=_0x3d0cfb['set'](_0x479d92,_0x4bf200),_0x3f564b=_0x4bf200['events']))for(_0x3505e6 in(delete _0xda5519['handle'],_0xda5519['events']={

},_0x3f564b)){
_0x4bf200=0x0;
for(_0xda5519=_0x3f564b[_0x3505e6]['length'];
_0x4bf200<_0xda5519;
_0x4bf200++)_0x2628cd['event']['add'](_0x479d92,_0x3505e6,_0x3f564b[_0x3505e6][_0x4bf200]);

}_0xef8267['hasData'](_0x593153)&&(_0x4a7fc4=_0xef8267['access'](_0x593153),_0x40540f=_0x2628cd['extend']({

},_0x4a7fc4),_0xef8267['set'](_0x479d92,_0x40540f));

}
}function _0xf876a9(_0x58d022,_0x5672cb,_0xe9c558,_0x54a4a6){
_0x5672cb=_0xc93641['apply']([],_0x5672cb);
var _0x25461b,_0x1e9a94,_0x5229e0,_0x62ca24,_0x423ce4=0x0,_0x51c07a=_0x58d022['length'],_0x588c06=_0x51c07a-0x1,_0x1ccc0a=_0x5672cb[0x0],_0x2350db=_0x2628cd['isFunction'](_0x1ccc0a);
if(_0x2350db||0x1<_0x51c07a&&'string'==typeof _0x1ccc0a&&!_0x3c9e57['checkClone']&&_0x2eef5c['test'](_0x1ccc0a))return _0x58d022['each'](function(_0x3ba576){
var _0x112c97=_0x58d022['eq'](_0x3ba576);
_0x2350db&&(_0x5672cb[0x0]=_0x1ccc0a['call'](this,_0x3ba576,_0x112c97['html']())),_0xf876a9(_0x112c97,_0x5672cb,_0xe9c558,_0x54a4a6);

});
if(_0x51c07a&&(_0x25461b=_0x3ef73b(_0x5672cb,_0x58d022[0x0]['ownerDocument'],!0x1,_0x58d022,_0x54a4a6),_0x1e9a94=_0x25461b['firstChild'],0x1===_0x25461b['childNodes']['length']&&(_0x25461b=_0x1e9a94),_0x1e9a94||_0x54a4a6)){
_0x1e9a94=_0x2628cd['map'](_0x510cb0(_0x25461b,'script'),_0x12656d);
for(_0x5229e0=_0x1e9a94['length'];
_0x423ce4<_0x51c07a;
_0x423ce4++)_0x62ca24=_0x25461b,_0x423ce4!==_0x588c06&&(_0x62ca24=_0x2628cd['clone'](_0x62ca24,!0x0,!0x0),_0x5229e0&&_0x2628cd['merge'](_0x1e9a94,_0x510cb0(_0x62ca24,'script'))),_0xe9c558['call'](_0x58d022[_0x423ce4],_0x62ca24,_0x423ce4);
if(_0x5229e0){
_0x25461b=_0x1e9a94[_0x1e9a94['length']-0x1]['ownerDocument'],_0x2628cd['map'](_0x1e9a94,_0x1804be);
for(_0x423ce4=0x0;
_0x423ce4<_0x5229e0;
_0x423ce4++)_0x62ca24=_0x1e9a94[_0x423ce4],_0x4c7e9e['test'](_0x62ca24['type']||'')&&!_0x3d0cfb['access'](_0x62ca24,'globalEval')&&_0x2628cd['contains'](_0x25461b,_0x62ca24)&&(_0x62ca24['src']?_0x2628cd['_evalUrl']&&_0x2628cd['_evalUrl'](_0x62ca24['src']):_0x232b6d(_0x62ca24['textContent']['replace'](_0x43290e,''),_0x25461b));

}
}return _0x58d022;

}function _0x55607b(_0x597658,_0x5de57c,_0x4083a7){
for(var _0x2ea772=_0x5de57c?_0x2628cd['filter'](_0x5de57c,_0x597658):_0x597658,_0x3568e8=0x0;
null!=(_0x5de57c=_0x2ea772[_0x3568e8]);
_0x3568e8++)_0x4083a7||0x1!==_0x5de57c['nodeType']||_0x2628cd['cleanData'](_0x510cb0(_0x5de57c)),_0x5de57c['parentNode']&&(_0x4083a7&&_0x2628cd['contains'](_0x5de57c['ownerDocument'],_0x5de57c)&&_0x209b97(_0x510cb0(_0x5de57c,'script')),_0x5de57c['parentNode']['removeChild'](_0x5de57c));
return _0x597658;

}function _0x20b1c5(_0x10d5b2,_0x3ec62b,_0x3f9b55){
var _0x5d4c54,_0x317070,_0x455c6c,_0x3b643b,_0x36cc24=_0x10d5b2['style'];
return _0x3f9b55=_0x3f9b55||_0x1b013f(_0x10d5b2),_0x3f9b55&&(_0x3b643b=_0x3f9b55['getPropertyValue'](_0x3ec62b)||_0x3f9b55[_0x3ec62b],''!==_0x3b643b||_0x2628cd['contains'](_0x10d5b2['ownerDocument'],_0x10d5b2)||(_0x3b643b=_0x2628cd['style'](_0x10d5b2,_0x3ec62b)),!_0x3c9e57['pixelMarginRight']()&&_0x41754f['test'](_0x3b643b)&&_0x33aafe['test'](_0x3ec62b)&&(_0x5d4c54=_0x36cc24['width'],_0x317070=_0x36cc24['minWidth'],_0x455c6c=_0x36cc24['maxWidth'],_0x36cc24['minWidth']=_0x36cc24['maxWidth']=_0x36cc24['width']=_0x3b643b,_0x3b643b=_0x3f9b55['width'],_0x36cc24['width']=_0x5d4c54,_0x36cc24['minWidth']=_0x317070,_0x36cc24['maxWidth']=_0x455c6c)),void 0x0!==_0x3b643b?_0x3b643b+'':_0x3b643b;

}function _0xea022d(_0x1c8993,_0x4d3035){
return{
'get':function(){
return _0x1c8993()?void delete this['get']:(this['get']=_0x4d3035)['apply'](this,arguments);

}
};

}function _0x24c658(_0x15e9e0){
var _0x285467=_0x2628cd['cssProps'][_0x15e9e0];
if(!_0x285467){
var _0x285467=_0x2628cd['cssProps'],_0x320a02;
_0x26d151:if(_0x320a02=_0x15e9e0,!(_0x320a02 in _0x505753)){
for(var _0x1e094c=_0x320a02[0x0]['toUpperCase']()+_0x320a02['slice'](0x1),_0x3029b2=_0x4a5e6['length'];
_0x3029b2--;
)if(_0x320a02=_0x4a5e6[_0x3029b2]+_0x1e094c,_0x320a02 in _0x505753)break _0x26d151;
_0x320a02=void 0x0;

}_0x285467=_0x285467[_0x15e9e0]=_0x320a02||_0x15e9e0;

}return _0x285467;

}function _0x304274(_0x323fd5,_0x413647,_0x59c739){
return(_0x323fd5=_0x27dfcd['exec'](_0x413647))?Math['max'](0x0,_0x323fd5[0x2]-(_0x59c739||0x0))+(_0x323fd5[0x3]||'px'):_0x413647;

}function _0x4a33b8(_0xb436f0,_0xc8933b,_0x49a2d6,_0x396983,_0x2a0958){
var _0x285a74=0x0;
for(_0xc8933b=_0x49a2d6===(_0x396983?'border':'content')?0x4:'width'===_0xc8933b?0x1:0x0;
0x4>_0xc8933b;
_0xc8933b+=0x2)'margin'===_0x49a2d6&&(_0x285a74+=_0x2628cd['css'](_0xb436f0,_0x49a2d6+_0x485044[_0xc8933b],!0x0,_0x2a0958)),_0x396983?('content'===_0x49a2d6&&(_0x285a74-=_0x2628cd['css'](_0xb436f0,'padding'+_0x485044[_0xc8933b],!0x0,_0x2a0958)),'margin'!==_0x49a2d6&&(_0x285a74-=_0x2628cd['css'](_0xb436f0,'border'+_0x485044[_0xc8933b]+'Width',!0x0,_0x2a0958))):(_0x285a74+=_0x2628cd['css'](_0xb436f0,'padding'+_0x485044[_0xc8933b],!0x0,_0x2a0958),'padding'!==_0x49a2d6&&(_0x285a74+=_0x2628cd['css'](_0xb436f0,'border'+_0x485044[_0xc8933b]+'Width',!0x0,_0x2a0958)));
return _0x285a74;

}function _0x379020(_0x38e119,_0x5ba400,_0x4625f8){
var _0x4453b8,_0x35b841=_0x1b013f(_0x38e119),_0x5e52c1=_0x20b1c5(_0x38e119,_0x5ba400,_0x35b841),_0x30a2b3='border-box'===_0x2628cd['css'](_0x38e119,'boxSizing',!0x1,_0x35b841);
return _0x41754f['test'](_0x5e52c1)?_0x5e52c1:(_0x4453b8=_0x30a2b3&&(_0x3c9e57['boxSizingReliable']()||_0x5e52c1===_0x38e119['style'][_0x5ba400]),'auto'===_0x5e52c1&&(_0x5e52c1=_0x38e119['offset'+_0x5ba400[0x0]['toUpperCase']()+_0x5ba400['slice'](0x1)]),_0x5e52c1=parseFloat(_0x5e52c1)||0x0,_0x5e52c1+_0x4a33b8(_0x38e119,_0x5ba400,_0x4625f8||(_0x30a2b3?'border':'content'),_0x4453b8,_0x35b841)+'px');

}function _0x2b0bb9(_0x4ad3a0,_0x23c435,_0x3eee5d,_0x43f0e3,_0x392f17){
return new _0x2b0bb9['prototype']['init'](_0x4ad3a0,_0x23c435,_0x3eee5d,_0x43f0e3,_0x392f17);

}function _0x4640ef(){
_0x285a4c&&(!0x1===_0x20e6aa['hidden']&&_0x5b2f6f['requestAnimationFrame']?_0x5b2f6f['requestAnimationFrame'](_0x4640ef):_0x5b2f6f['setTimeout'](_0x4640ef,_0x2628cd['fx']['interval']),_0x2628cd['fx']['tick']());

}function _0x1a0e05(){
return _0x5b2f6f['setTimeout'](function(){
_0x8cf6b2=void 0x0;

}),_0x8cf6b2=_0x2628cd['now']();

}function _0x3e3e64(_0x249619,_0x3a3950){
var _0x484264,_0x2a72b7=0x0,_0x585adb={
'height':_0x249619
};
for(_0x3a3950=_0x3a3950?0x1:0x0;
0x4>_0x2a72b7;
_0x2a72b7+=0x2-_0x3a3950)_0x484264=_0x485044[_0x2a72b7],_0x585adb['margin'+_0x484264]=_0x585adb['padding'+_0x484264]=_0x249619;
return _0x3a3950&&(_0x585adb['opacity']=_0x585adb['width']=_0x249619),_0x585adb;

}function _0x58ac9b(_0x35f09d,_0x41e1a1,_0x22a242){
for(var _0x3e8153,_0x1702f6=(_0x22ef9d['tweeners'][_0x41e1a1]||[])['concat'](_0x22ef9d['tweeners']['*']),_0x20ce3c=0x0,_0x28913e=_0x1702f6['length'];
_0x20ce3c<_0x28913e;
_0x20ce3c++)if(_0x3e8153=_0x1702f6[_0x20ce3c]['call'](_0x22a242,_0x41e1a1,_0x35f09d))return _0x3e8153;

}function _0x22ef9d(_0x454429,_0x42f569,_0x1e813d){
var _0x2da9a8,_0x27bfa7,_0x440026=0x0,_0x404855=_0x22ef9d['prefilters']['length'],_0x3c1c23=_0x2628cd['Deferred']()['always'](function(){
delete _0x27caf2['elem'];

}),_0x27caf2=function(){
if(_0x27bfa7)return!0x1;
for(var _0x43f7b6=_0x8cf6b2||_0x1a0e05(),_0x43f7b6=Math['max'](0x0,_0x1d0565['startTime']+_0x1d0565['duration']-_0x43f7b6),_0x1992aa=0x1-(_0x43f7b6/_0x1d0565['duration']||0x0),_0x1365a7=0x0,_0x55e627=_0x1d0565['tweens']['length'];
_0x1365a7<_0x55e627;
_0x1365a7++)_0x1d0565['tweens'][_0x1365a7]['run'](_0x1992aa);
return _0x3c1c23['notifyWith'](_0x454429,[_0x1d0565,_0x1992aa,_0x43f7b6]),0x1>_0x1992aa&&_0x55e627?_0x43f7b6:(_0x55e627||_0x3c1c23['notifyWith'](_0x454429,[_0x1d0565,0x1,0x0]),_0x3c1c23['resolveWith'](_0x454429,[_0x1d0565]),!0x1);

},_0x1d0565=_0x3c1c23['promise']({
'elem':_0x454429,'props':_0x2628cd['extend']({

},_0x42f569),'opts':_0x2628cd['extend'](!0x0,{
'specialEasing':{

},'easing':_0x2628cd['easing']['_default']
},_0x1e813d),'originalProperties':_0x42f569,'originalOptions':_0x1e813d,'startTime':_0x8cf6b2||_0x1a0e05(),'duration':_0x1e813d['duration'],'tweens':[],'createTween':function(_0x964792,_0x2732ab){
var _0x57e330=_0x2628cd['Tween'](_0x454429,_0x1d0565['opts'],_0x964792,_0x2732ab,_0x1d0565['opts']['specialEasing'][_0x964792]||_0x1d0565['opts']['easing']);
return _0x1d0565['tweens']['push'](_0x57e330),_0x57e330;

},'stop':function(_0x581d73){
var _0x21775b=0x0,_0x50a9b3=_0x581d73?_0x1d0565['tweens']['length']:0x0;
if(_0x27bfa7)return this;
for(_0x27bfa7=!0x0;
_0x21775b<_0x50a9b3;
_0x21775b++)_0x1d0565['tweens'][_0x21775b]['run'](0x1);
return _0x581d73?(_0x3c1c23['notifyWith'](_0x454429,[_0x1d0565,0x1,0x0]),_0x3c1c23['resolveWith'](_0x454429,[_0x1d0565,_0x581d73])):_0x3c1c23['rejectWith'](_0x454429,[_0x1d0565,_0x581d73]),this;

}
});
_0x42f569=_0x1d0565['props'],_0x1e813d=_0x1d0565['opts']['specialEasing'];
var _0x49180a,_0x14fe89,_0x5f2f63,_0x395680;
for(_0x2da9a8 in _0x42f569)if(_0x49180a=_0x2628cd['camelCase'](_0x2da9a8),_0x14fe89=_0x1e813d[_0x49180a],_0x5f2f63=_0x42f569[_0x2da9a8],Array['isArray'](_0x5f2f63)&&(_0x14fe89=_0x5f2f63[0x1],_0x5f2f63=_0x42f569[_0x2da9a8]=_0x5f2f63[0x0]),_0x2da9a8!==_0x49180a&&(_0x42f569[_0x49180a]=_0x5f2f63,delete _0x42f569[_0x2da9a8]),_0x395680=_0x2628cd['cssHooks'][_0x49180a],_0x395680&&'expand'in _0x395680){
for(_0x2da9a8 in(_0x5f2f63=_0x395680['expand'](_0x5f2f63),delete _0x42f569[_0x49180a],_0x5f2f63))_0x2da9a8 in _0x42f569||(_0x42f569[_0x2da9a8]=_0x5f2f63[_0x2da9a8],_0x1e813d[_0x2da9a8]=_0x14fe89);

}else _0x1e813d[_0x49180a]=_0x14fe89;
for(;
_0x440026<_0x404855;
_0x440026++)if(_0x2da9a8=_0x22ef9d['prefilters'][_0x440026]['call'](_0x1d0565,_0x454429,_0x42f569,_0x1d0565['opts']))return _0x2628cd['isFunction'](_0x2da9a8['stop'])&&(_0x2628cd['_queueHooks'](_0x1d0565['elem'],_0x1d0565['opts']['queue'])['stop']=_0x2628cd['proxy'](_0x2da9a8['stop'],_0x2da9a8)),_0x2da9a8;
return _0x2628cd['map'](_0x42f569,_0x58ac9b,_0x1d0565),_0x2628cd['isFunction'](_0x1d0565['opts']['start'])&&_0x1d0565['opts']['start']['call'](_0x454429,_0x1d0565),_0x1d0565['progress'](_0x1d0565['opts']['progress'])['done'](_0x1d0565['opts']['done'],_0x1d0565['opts']['complete'])['fail'](_0x1d0565['opts']['fail'])['always'](_0x1d0565['opts']['always']),_0x2628cd['fx']['timer'](_0x2628cd['extend'](_0x27caf2,{
'elem':_0x454429,'anim':_0x1d0565,'queue':_0x1d0565['opts']['queue']
})),_0x1d0565;

}function _0x4cc1b6(_0x587ab6){
return(_0x587ab6['match'](_0x400145)||[])['join']('\x20');

}function _0x1dd795(_0x3cee60){
return _0x3cee60['getAttribute']&&_0x3cee60['getAttribute']('class')||'';

}function _0x5b87cd(_0x3ecbb2,_0xac3d98,_0x276526,_0x222ca1){
var _0x302497;
if(Array['isArray'](_0xac3d98))_0x2628cd['each'](_0xac3d98,function(_0x59319c,_0x234eda){
_0x276526||_0x431d8d['test'](_0x3ecbb2)?_0x222ca1(_0x3ecbb2,_0x234eda):_0x5b87cd(_0x3ecbb2+'['+('object'==typeof _0x234eda&&null!=_0x234eda?_0x59319c:'')+']',_0x234eda,_0x276526,_0x222ca1);

});
else{
if(_0x276526||'object'!==_0x2628cd['type'](_0xac3d98))_0x222ca1(_0x3ecbb2,_0xac3d98);
else{
for(_0x302497 in _0xac3d98)_0x5b87cd(_0x3ecbb2+'['+_0x302497+']',_0xac3d98[_0x302497],_0x276526,_0x222ca1);

}
}
}function _0x4c2ddc(_0x4c2781){
return function(_0x2a57bd,_0x58db5c){
'string'!=typeof _0x2a57bd&&(_0x58db5c=_0x2a57bd,_0x2a57bd='*');
var _0x1d931c,_0x846713=0x0,_0x2aff6c=_0x2a57bd['toLowerCase']()['match'](_0x400145)||[];
if(_0x2628cd['isFunction'](_0x58db5c)){
for(;
_0x1d931c=_0x2aff6c[_0x846713++];
)'+'===_0x1d931c[0x0]?(_0x1d931c=_0x1d931c['slice'](0x1)||'*',(_0x4c2781[_0x1d931c]=_0x4c2781[_0x1d931c]||[])['unshift'](_0x58db5c)):(_0x4c2781[_0x1d931c]=_0x4c2781[_0x1d931c]||[])['push'](_0x58db5c);

}
};

}function _0x486454(_0x42dcb6,_0x33e5a4,_0x2f5250,_0x321b9f){
function _0x3e958d(_0x4c0376){
var _0x528d7a;
return _0x272d43[_0x4c0376]=!0x0,_0x2628cd['each'](_0x42dcb6[_0x4c0376]||[],function(_0x132ca9,_0x580c40){
var _0x56d470=_0x580c40(_0x33e5a4,_0x2f5250,_0x321b9f);
return'string'!=typeof _0x56d470||_0xa1dcba||_0x272d43[_0x56d470]?_0xa1dcba?!(_0x528d7a=_0x56d470):void 0x0:(_0x33e5a4['dataTypes']['unshift'](_0x56d470),_0x3e958d(_0x56d470),!0x1);

}),_0x528d7a;

}var _0x272d43={

},_0xa1dcba=_0x42dcb6===_0x3b463b;
return _0x3e958d(_0x33e5a4['dataTypes'][0x0])||!_0x272d43['*']&&_0x3e958d('*');

}function _0x1b3b49(_0x11f399,_0x36f12a){
var _0x2241a0,_0x540f41,_0x3d74f0=_0x2628cd['ajaxSettings']['flatOptions']||{

};
for(_0x2241a0 in _0x36f12a)void 0x0!==_0x36f12a[_0x2241a0]&&((_0x3d74f0[_0x2241a0]?_0x11f399:_0x540f41||(_0x540f41={

}))[_0x2241a0]=_0x36f12a[_0x2241a0]);
return _0x540f41&&_0x2628cd['extend'](!0x0,_0x11f399,_0x540f41),_0x11f399;

}var _0x3f028d=[],_0x20e6aa=_0x5b2f6f['document'],_0x4a4076=Object['getPrototypeOf'],_0x1a819a=_0x3f028d['slice'],_0xc93641=_0x3f028d['concat'],_0x272637=_0x3f028d['push'],_0x3a1737=_0x3f028d['indexOf'],_0x5068c6={

},_0x4589cf=_0x5068c6['toString'],_0x2a378f=_0x5068c6['hasOwnProperty'],_0x4497d2=_0x2a378f['toString'],_0xbba5e0=_0x4497d2['call'](Object),_0x3c9e57={

},_0x2628cd=function(_0x304a8a,_0x461c53){
return new _0x2628cd['fn']['init'](_0x304a8a,_0x461c53);

},_0x2fe972=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x22d5f7=/^-ms-/,_0x35485b=/-([a-z])/g,_0x4cce28=function(_0x964f60,_0x5bdf6c){
return _0x5bdf6c['toUpperCase']();

};
_0x2628cd['fn']=_0x2628cd['prototype']={
'jquery':'3.2.1','constructor':_0x2628cd,'length':0x0,'toArray':function(){
return _0x1a819a['call'](this);

},'get':function(_0x2ccafe){
return null==_0x2ccafe?_0x1a819a['call'](this):0x0>_0x2ccafe?this[_0x2ccafe+this['length']]:this[_0x2ccafe];

},'pushStack':function(_0x510f9d){
return _0x510f9d=_0x2628cd['merge'](this['constructor'](),_0x510f9d),(_0x510f9d['prevObject']=this,_0x510f9d);

},'each':function(_0x5be56b){
return _0x2628cd['each'](this,_0x5be56b);

},'map':function(_0x52bcb6){
return this['pushStack'](_0x2628cd['map'](this,function(_0x599d47,_0x296a4b){
return _0x52bcb6['call'](_0x599d47,_0x296a4b,_0x599d47);

}));

},'slice':function(){
return this['pushStack'](_0x1a819a['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x54fe53){
var _0x38ad10=this['length'];
return _0x54fe53=+_0x54fe53+(0x0>_0x54fe53?_0x38ad10:0x0),this['pushStack'](0x0<=_0x54fe53&&_0x54fe53<_0x38ad10?[this[_0x54fe53]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x272637,'sort':_0x3f028d['sort'],'splice':_0x3f028d['splice']
},_0x2628cd['extend']=_0x2628cd['fn']['extend']=function(){
var _0x46e627,_0x5d6c9f,_0x4423ba,_0x108f4c,_0x444886,_0x4647e0,_0xe86629=arguments[0x0]||{

},_0x3b0330=0x1,_0x134162=arguments['length'],_0x1018ea=!0x1;
'boolean'==typeof _0xe86629&&(_0x1018ea=_0xe86629,_0xe86629=arguments[_0x3b0330]||{

},_0x3b0330++),'object'==typeof _0xe86629||_0x2628cd['isFunction'](_0xe86629)||(_0xe86629={

});
for(_0x3b0330===_0x134162&&(_0xe86629=this,_0x3b0330--);
_0x3b0330<_0x134162;
_0x3b0330++)if(null!=(_0x46e627=arguments[_0x3b0330])){
for(_0x5d6c9f in _0x46e627)_0x4423ba=_0xe86629[_0x5d6c9f],_0x108f4c=_0x46e627[_0x5d6c9f],_0xe86629!==_0x108f4c&&(_0x1018ea&&_0x108f4c&&(_0x2628cd['isPlainObject'](_0x108f4c)||(_0x444886=Array['isArray'](_0x108f4c)))?(_0x444886?(_0x444886=!0x1,_0x4647e0=_0x4423ba&&Array['isArray'](_0x4423ba)?_0x4423ba:[]):_0x4647e0=_0x4423ba&&_0x2628cd['isPlainObject'](_0x4423ba)?_0x4423ba:{

},_0xe86629[_0x5d6c9f]=_0x2628cd['extend'](_0x1018ea,_0x4647e0,_0x108f4c)):void 0x0!==_0x108f4c&&(_0xe86629[_0x5d6c9f]=_0x108f4c));

}return _0xe86629;

},_0x2628cd['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x24eb79){
throw Error(_0x24eb79);

},'noop':function(){

},'isFunction':function(_0x300021){
return'function'===_0x2628cd['type'](_0x300021);

},'isWindow':function(_0x3d7a71){
return null!=_0x3d7a71&&_0x3d7a71===_0x3d7a71['window'];

},'isNumeric':function(_0x1ce1c2){
var _0x16deea=_0x2628cd['type'](_0x1ce1c2);
return('number'===_0x16deea||'string'===_0x16deea)&&!isNaN(_0x1ce1c2-parseFloat(_0x1ce1c2));

},'isPlainObject':function(_0x16688c){
var _0x463861,_0x1e5346;
return!(!_0x16688c||'[object\x20Object]'!==_0x4589cf['call'](_0x16688c))&&(!(_0x463861=_0x4a4076(_0x16688c))||(_0x1e5346=_0x2a378f['call'](_0x463861,'constructor')&&_0x463861['constructor'],'function'==typeof _0x1e5346&&_0x4497d2['call'](_0x1e5346)===_0xbba5e0));

},'isEmptyObject':function(_0x1147cb){
for(var _0x3d05eb in _0x1147cb)return!0x1;
return!0x0;

},'type':function(_0x460463){
return null==_0x460463?_0x460463+'':'object'==typeof _0x460463||'function'==typeof _0x460463?_0x5068c6[_0x4589cf['call'](_0x460463)]||'object':typeof _0x460463;

},'globalEval':function(_0x11dd45){
_0x232b6d(_0x11dd45);

},'camelCase':function(_0x123141){
return _0x123141['replace'](_0x22d5f7,'ms-')['replace'](_0x35485b,_0x4cce28);

},'each':function(_0x4505b7,_0x44445c){
var _0x15e9ac,_0x33f676=0x0;
if(_0x519684(_0x4505b7)){
for(_0x15e9ac=_0x4505b7['length'];
_0x33f676<_0x15e9ac&&!0x1!==_0x44445c['call'](_0x4505b7[_0x33f676],_0x33f676,_0x4505b7[_0x33f676]);
_0x33f676++);

}else{
for(_0x33f676 in _0x4505b7)if(!0x1===_0x44445c['call'](_0x4505b7[_0x33f676],_0x33f676,_0x4505b7[_0x33f676]))break;

}return _0x4505b7;

},'trim':function(_0x15b0c2){
return null==_0x15b0c2?'':(_0x15b0c2+'')['replace'](_0x2fe972,'');

},'makeArray':function(_0x33b2d3,_0x3bcff0){
var _0x3f624a=_0x3bcff0||[];
return null!=_0x33b2d3&&(_0x519684(Object(_0x33b2d3))?_0x2628cd['merge'](_0x3f624a,'string'==typeof _0x33b2d3?[_0x33b2d3]:_0x33b2d3):_0x272637['call'](_0x3f624a,_0x33b2d3)),_0x3f624a;

},'inArray':function(_0x2998c8,_0x2ce527,_0x3bc162){
return null==_0x2ce527?-0x1:_0x3a1737['call'](_0x2ce527,_0x2998c8,_0x3bc162);

},'merge':function(_0x161cf3,_0x5f2e5a){
for(var _0x50766e=+_0x5f2e5a['length'],_0x318779=0x0,_0x2762e1=_0x161cf3['length'];
_0x318779<_0x50766e;
_0x318779++)_0x161cf3[_0x2762e1++]=_0x5f2e5a[_0x318779];
return _0x161cf3['length']=_0x2762e1,_0x161cf3;

},'grep':function(_0x288c9e,_0x3846f3,_0x3e27fe){
for(var _0x2567d5=[],_0x3fe56d=0x0,_0x987c05=_0x288c9e['length'],_0x5606fa=!_0x3e27fe;
_0x3fe56d<_0x987c05;
_0x3fe56d++)_0x3e27fe=!_0x3846f3(_0x288c9e[_0x3fe56d],_0x3fe56d),_0x3e27fe!==_0x5606fa&&_0x2567d5['push'](_0x288c9e[_0x3fe56d]);
return _0x2567d5;

},'map':function(_0x50e467,_0x5b331d,_0x59a0ab){
var _0x5aea4e,_0x1ca887,_0x226cd0=0x0,_0x677ebe=[];
if(_0x519684(_0x50e467)){
for(_0x5aea4e=_0x50e467['length'];
_0x226cd0<_0x5aea4e;
_0x226cd0++)_0x1ca887=_0x5b331d(_0x50e467[_0x226cd0],_0x226cd0,_0x59a0ab),null!=_0x1ca887&&_0x677ebe['push'](_0x1ca887);

}else{
for(_0x226cd0 in _0x50e467)_0x1ca887=_0x5b331d(_0x50e467[_0x226cd0],_0x226cd0,_0x59a0ab),null!=_0x1ca887&&_0x677ebe['push'](_0x1ca887);

}return _0xc93641['apply']([],_0x677ebe);

},'guid':0x1,'proxy':function(_0x4f874a,_0x2a617d){
var _0x34827c,_0x5b5fcb,_0x3d5cfb;
if('string'==typeof _0x2a617d&&(_0x34827c=_0x4f874a[_0x2a617d],_0x2a617d=_0x4f874a,_0x4f874a=_0x34827c),_0x2628cd['isFunction'](_0x4f874a))return _0x5b5fcb=_0x1a819a['call'](arguments,0x2),_0x3d5cfb=function(){
return _0x4f874a['apply'](_0x2a617d||this,_0x5b5fcb['concat'](_0x1a819a['call'](arguments)));

},_0x3d5cfb['guid']=_0x4f874a['guid']=_0x4f874a['guid']||_0x2628cd['guid']++,_0x3d5cfb;

},'now':Date['now'],'support':_0x3c9e57
}),'function'==typeof Symbol&&(_0x2628cd['fn'][Symbol['iterator']]=_0x3f028d[Symbol['iterator']]),_0x2628cd['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x269743,_0x2543c4){
_0x5068c6['[object\x20'+_0x2543c4+']']=_0x2543c4['toLowerCase']();

});
var _0x236141,_0x3ac03d=_0x5b2f6f,_0xf07bef=function(_0x5d51b4,_0x30ff6a,_0x163c48,_0x30cb44){
var _0x42d662,_0x62cac0,_0x3b919a,_0x51f873,_0x5423b8,_0x2856ee=_0x30ff6a&&_0x30ff6a['ownerDocument'],_0x2ca310=_0x30ff6a?_0x30ff6a['nodeType']:0x9;
if(_0x163c48=_0x163c48||[],'string'!=typeof _0x5d51b4||!_0x5d51b4||0x1!==_0x2ca310&&0x9!==_0x2ca310&&0xb!==_0x2ca310)return _0x163c48;
if(!_0x30cb44&&((_0x30ff6a?_0x30ff6a['ownerDocument']||_0x30ff6a:_0x36540a)!==_0x4e80eb&&_0x4bc8ce(_0x30ff6a),_0x30ff6a=_0x30ff6a||_0x4e80eb,_0x37d44e)){
if(0xb!==_0x2ca310&&(_0x51f873=_0x1d42d5['exec'](_0x5d51b4))){
if(_0x42d662=_0x51f873[0x1]){
if(0x9===_0x2ca310){
if(!(_0x62cac0=_0x30ff6a['getElementById'](_0x42d662)))return _0x163c48;
if(_0x62cac0['id']===_0x42d662)return _0x163c48['push'](_0x62cac0),_0x163c48;

}else{
if(_0x2856ee&&(_0x62cac0=_0x2856ee['getElementById'](_0x42d662))&&_0x57c4ff(_0x30ff6a,_0x62cac0)&&_0x62cac0['id']===_0x42d662)return _0x163c48['push'](_0x62cac0),_0x163c48;

}
}else{
if(_0x51f873[0x2])return _0x16b22c['apply'](_0x163c48,_0x30ff6a['getElementsByTagName'](_0x5d51b4)),_0x163c48;
if((_0x42d662=_0x51f873[0x3])&&_0x32360d['getElementsByClassName']&&_0x30ff6a['getElementsByClassName'])return _0x16b22c['apply'](_0x163c48,_0x30ff6a['getElementsByClassName'](_0x42d662)),_0x163c48;

}
}if(_0x32360d['qsa']&&!_0x462ee8[_0x5d51b4+'\x20']&&(!_0x4e873a||!_0x4e873a['test'](_0x5d51b4))){
if(0x1!==_0x2ca310)_0x2856ee=_0x30ff6a,_0x5423b8=_0x5d51b4;
else{
if('object'!==_0x30ff6a['nodeName']['toLowerCase']()){
(_0x3b919a=_0x30ff6a['getAttribute']('id'))?_0x3b919a=_0x3b919a['replace'](_0x5d2178,_0x3256b4):_0x30ff6a['setAttribute']('id',_0x3b919a=_0x39c9a9),_0x62cac0=_0x3a982b(_0x5d51b4);
for(_0x42d662=_0x62cac0['length'];
_0x42d662--;
)_0x62cac0[_0x42d662]='#'+_0x3b919a+'\x20'+_0x7ab9ff(_0x62cac0[_0x42d662]);
_0x5423b8=_0x62cac0['join'](','),_0x2856ee=_0x30a680['test'](_0x5d51b4)&&_0x33f5db(_0x30ff6a['parentNode'])||_0x30ff6a;

}
}if(_0x5423b8)try{
return _0x16b22c['apply'](_0x163c48,_0x2856ee['querySelectorAll'](_0x5423b8)),_0x163c48;

}catch(_0x413edf){

}finally{
_0x3b919a===_0x39c9a9&&_0x30ff6a['removeAttribute']('id');

}
}
}return _0x3ce4f9(_0x5d51b4['replace'](_0x44af2c,'$1'),_0x30ff6a,_0x163c48,_0x30cb44);

},_0x62c776=function(){
function _0x376084(_0x58d6f6,_0x4d8564){
return _0x51a95c['push'](_0x58d6f6+'\x20')>_0x10963b['cacheLength']&&delete _0x376084[_0x51a95c['shift']()],_0x376084[_0x58d6f6+'\x20']=_0x4d8564;

}var _0x51a95c=[];
return _0x376084;

},_0x292c11=function(_0x1f0c74){
return _0x1f0c74[_0x39c9a9]=!0x0,_0x1f0c74;

},_0x5b3f8c=function(_0x478490){
var _0x4c01fa=_0x4e80eb['createElement']('fieldset');
try{
return!!_0x478490(_0x4c01fa);

}catch(_0x251db5){
return!0x1;

}finally{
_0x4c01fa['parentNode']&&_0x4c01fa['parentNode']['removeChild'](_0x4c01fa);

}
},_0x1cc98b=function(_0x2c333f,_0x54ed6d){
for(var _0x7e77b9=_0x2c333f['split']('|'),_0x1b46e8=_0x7e77b9['length'];
_0x1b46e8--;
)_0x10963b['attrHandle'][_0x7e77b9[_0x1b46e8]]=_0x54ed6d;

},_0x57a3b4=function(_0x315696,_0xe8d4dd){
var _0x268c44=_0xe8d4dd&&_0x315696,_0x5112ea=_0x268c44&&0x1===_0x315696['nodeType']&&0x1===_0xe8d4dd['nodeType']&&_0x315696['sourceIndex']-_0xe8d4dd['sourceIndex'];
if(_0x5112ea)return _0x5112ea;
if(_0x268c44){
for(;
_0x268c44=_0x268c44['nextSibling'];
)if(_0x268c44===_0xe8d4dd)return-0x1;

}return _0x315696?0x1:-0x1;

},_0x2440a0=function(_0x4c4265){
return function(_0x42f554){
return'input'===_0x42f554['nodeName']['toLowerCase']()&&_0x42f554['type']===_0x4c4265;

};

},_0x1d1504=function(_0x4f0627){
return function(_0x155b7d){
var _0xb4882d=_0x155b7d['nodeName']['toLowerCase']();
return('input'===_0xb4882d||'button'===_0xb4882d)&&_0x155b7d['type']===_0x4f0627;

};

},_0x1d13f0=function(_0x3fc357){
return function(_0x107090){
return'form'in _0x107090?_0x107090['parentNode']&&!0x1===_0x107090['disabled']?'label'in _0x107090?'label'in _0x107090['parentNode']?_0x107090['parentNode']['disabled']===_0x3fc357:_0x107090['disabled']===_0x3fc357:_0x107090['isDisabled']===_0x3fc357||_0x107090['isDisabled']!==!_0x3fc357&&_0xadda8d(_0x107090)===_0x3fc357:_0x107090['disabled']===_0x3fc357:'label'in _0x107090&&_0x107090['disabled']===_0x3fc357;

};

},_0xc8cfd9=function(_0x4fc762){
return _0x292c11(function(_0x4200b5){
return _0x4200b5=+_0x4200b5,_0x292c11(function(_0x47fe07,_0x85605a){
for(var _0x3919ef,_0x156f18=_0x4fc762([],_0x47fe07['length'],_0x4200b5),_0x47929d=_0x156f18['length'];
_0x47929d--;
)_0x47fe07[_0x3919ef=_0x156f18[_0x47929d]]&&(_0x47fe07[_0x3919ef]=!(_0x85605a[_0x3919ef]=_0x47fe07[_0x3919ef]));

});

});

},_0x33f5db=function(_0x4c2cb8){
return _0x4c2cb8&&'undefined'!=typeof _0x4c2cb8['getElementsByTagName']&&_0x4c2cb8;

},_0x89da1=function(){

},_0x7ab9ff=function(_0x3addf4){
for(var _0x28d842=0x0,_0x21c717=_0x3addf4['length'],_0x500742='';
_0x28d842<_0x21c717;
_0x28d842++)_0x500742+=_0x3addf4[_0x28d842]['value'];
return _0x500742;

},_0x411591=function(_0xb4504b,_0x33e146,_0x16955c){
var _0x4e6ee8=_0x33e146['dir'],_0x239cdc=_0x33e146['next'],_0x18fdfe=_0x239cdc||_0x4e6ee8,_0x315893=_0x16955c&&'parentNode'===_0x18fdfe,_0x60c447=_0x49b7fb++;
return _0x33e146['first']?function(_0x3d8e10,_0x3ff76e,_0x87460e){
for(;
_0x3d8e10=_0x3d8e10[_0x4e6ee8];
)if(0x1===_0x3d8e10['nodeType']||_0x315893)return _0xb4504b(_0x3d8e10,_0x3ff76e,_0x87460e);
return!0x1;

}:function(_0x457198,_0x2e4673,_0x4998a1){
var _0x31084c,_0x2179af,_0x4ba412,_0x13da22=[_0x511f5f,_0x60c447];
if(_0x4998a1)for(;
_0x457198=_0x457198[_0x4e6ee8];
){
if((0x1===_0x457198['nodeType']||_0x315893)&&_0xb4504b(_0x457198,_0x2e4673,_0x4998a1))return!0x0;

}else{
for(;
_0x457198=_0x457198[_0x4e6ee8];
)if(0x1===_0x457198['nodeType']||_0x315893){
if(_0x4ba412=_0x457198[_0x39c9a9]||(_0x457198[_0x39c9a9]={

}),_0x2179af=_0x4ba412[_0x457198['uniqueID']]||(_0x4ba412[_0x457198['uniqueID']]={

}),_0x239cdc&&_0x239cdc===_0x457198['nodeName']['toLowerCase']())_0x457198=_0x457198[_0x4e6ee8]||_0x457198;
else{
if((_0x31084c=_0x2179af[_0x18fdfe])&&_0x31084c[0x0]===_0x511f5f&&_0x31084c[0x1]===_0x60c447)return _0x13da22[0x2]=_0x31084c[0x2];
if(_0x2179af[_0x18fdfe]=_0x13da22,_0x13da22[0x2]=_0xb4504b(_0x457198,_0x2e4673,_0x4998a1))return!0x0;

}
}
}return!0x1;

};

},_0xe14929=function(_0x3a9ce3){
return 0x1<_0x3a9ce3['length']?function(_0x92e5ce,_0x2bbf39,_0x2dc46a){
for(var _0x1a4575=_0x3a9ce3['length'];
_0x1a4575--;
)if(!_0x3a9ce3[_0x1a4575](_0x92e5ce,_0x2bbf39,_0x2dc46a))return!0x1;
return!0x0;

}:_0x3a9ce3[0x0];

},_0x18411d=function(_0x39b9de,_0x5ada4c,_0x5dfbb7,_0x3d18d1,_0xfae1a9){
for(var _0x50b73a,_0x5c5ac2=[],_0x11b7ea=0x0,_0x436515=_0x39b9de['length'],_0x50663f=null!=_0x5ada4c;
_0x11b7ea<_0x436515;
_0x11b7ea++)(_0x50b73a=_0x39b9de[_0x11b7ea])&&(_0x5dfbb7&&!_0x5dfbb7(_0x50b73a,_0x3d18d1,_0xfae1a9)||(_0x5c5ac2['push'](_0x50b73a),_0x50663f&&_0x5ada4c['push'](_0x11b7ea)));
return _0x5c5ac2;

},_0x3328c7=function(_0x34ce42,_0x4b2c99,_0x1446fe,_0x171e1b,_0x391c2a,_0x4d671c){
return _0x171e1b&&!_0x171e1b[_0x39c9a9]&&(_0x171e1b=_0x3328c7(_0x171e1b)),_0x391c2a&&!_0x391c2a[_0x39c9a9]&&(_0x391c2a=_0x3328c7(_0x391c2a,_0x4d671c)),_0x292c11(function(_0x28358e,_0x2b2da9,_0x647428,_0x380251){
var _0x1545da,_0x11577b,_0x3379d8=[],_0x39607b=[],_0x5183db=_0x2b2da9['length'],_0x4557e5;
if(!(_0x4557e5=_0x28358e)){
_0x4557e5=_0x4b2c99||'*';
for(var _0xf53318=_0x647428['nodeType']?[_0x647428]:_0x647428,_0x14da7b=[],_0x53b432=0x0,_0x17e09e=_0xf53318['length'];
_0x53b432<_0x17e09e;
_0x53b432++)_0xf07bef(_0x4557e5,_0xf53318[_0x53b432],_0x14da7b);
_0x4557e5=_0x14da7b;

}_0x4557e5=!_0x34ce42||!_0x28358e&&_0x4b2c99?_0x4557e5:_0x18411d(_0x4557e5,_0x3379d8,_0x34ce42,_0x647428,_0x380251),_0xf53318=_0x1446fe?_0x391c2a||(_0x28358e?_0x34ce42:_0x5183db||_0x171e1b)?[]:_0x2b2da9:_0x4557e5;
if(_0x1446fe&&_0x1446fe(_0x4557e5,_0xf53318,_0x647428,_0x380251),_0x171e1b){
_0x1545da=_0x18411d(_0xf53318,_0x39607b),_0x171e1b(_0x1545da,[],_0x647428,_0x380251);
for(_0x647428=_0x1545da['length'];
_0x647428--;
)(_0x11577b=_0x1545da[_0x647428])&&(_0xf53318[_0x39607b[_0x647428]]=!(_0x4557e5[_0x39607b[_0x647428]]=_0x11577b));

}if(_0x28358e){
if(_0x391c2a||_0x34ce42){
if(_0x391c2a){
_0x1545da=[];
for(_0x647428=_0xf53318['length'];
_0x647428--;
)(_0x11577b=_0xf53318[_0x647428])&&_0x1545da['push'](_0x4557e5[_0x647428]=_0x11577b);
_0x391c2a(null,_0xf53318=[],_0x1545da,_0x380251);

}for(_0x647428=_0xf53318['length'];
_0x647428--;
)(_0x11577b=_0xf53318[_0x647428])&&-0x1<(_0x1545da=_0x391c2a?_0xc20796(_0x28358e,_0x11577b):_0x3379d8[_0x647428])&&(_0x28358e[_0x1545da]=!(_0x2b2da9[_0x1545da]=_0x11577b));

}
}else _0xf53318=_0x18411d(_0xf53318===_0x2b2da9?_0xf53318['splice'](_0x5183db,_0xf53318['length']):_0xf53318),_0x391c2a?_0x391c2a(null,_0x2b2da9,_0xf53318,_0x380251):_0x16b22c['apply'](_0x2b2da9,_0xf53318);

});

},_0x4b9155=function(_0x342c39){
var _0x4cb760,_0x2f930a,_0x52b60b,_0xddc51d=_0x342c39['length'],_0x80e7f5=_0x10963b['relative'][_0x342c39[0x0]['type']];
_0x2f930a=_0x80e7f5||_0x10963b['relative']['\x20'];
for(var _0x1d06cc=_0x80e7f5?0x1:0x0,_0x2b8441=_0x411591(function(_0x2c59c0){
return _0x2c59c0===_0x4cb760;

},_0x2f930a,!0x0),_0x21f3f0=_0x411591(function(_0x36099e){
return-0x1<_0xc20796(_0x4cb760,_0x36099e);

},_0x2f930a,!0x0),_0x524bec=[function(_0xaad8fa,_0xb541c1,_0x242e4d){
return _0xaad8fa=!_0x80e7f5&&(_0x242e4d||_0xb541c1!==_0x3bcf4e)||((_0x4cb760=_0xb541c1)['nodeType']?_0x2b8441(_0xaad8fa,_0xb541c1,_0x242e4d):_0x21f3f0(_0xaad8fa,_0xb541c1,_0x242e4d)),(_0x4cb760=null,_0xaad8fa);

}];
_0x1d06cc<_0xddc51d;
_0x1d06cc++)if(_0x2f930a=_0x10963b['relative'][_0x342c39[_0x1d06cc]['type']])_0x524bec=[_0x411591(_0xe14929(_0x524bec),_0x2f930a)];
else{
if(_0x2f930a=_0x10963b['filter'][_0x342c39[_0x1d06cc]['type']]['apply'](null,_0x342c39[_0x1d06cc]['matches']),_0x2f930a[_0x39c9a9]){
for(_0x52b60b=++_0x1d06cc;
_0x52b60b<_0xddc51d&&!_0x10963b['relative'][_0x342c39[_0x52b60b]['type']];
_0x52b60b++);
return _0x3328c7(0x1<_0x1d06cc&&_0xe14929(_0x524bec),0x1<_0x1d06cc&&_0x7ab9ff(_0x342c39['slice'](0x0,_0x1d06cc-0x1)['concat']({
'value':'\x20'===_0x342c39[_0x1d06cc-0x2]['type']?'*':''
}))['replace'](_0x44af2c,'$1'),_0x2f930a,_0x1d06cc<_0x52b60b&&_0x4b9155(_0x342c39['slice'](_0x1d06cc,_0x52b60b)),_0x52b60b<_0xddc51d&&_0x4b9155(_0x342c39=_0x342c39['slice'](_0x52b60b)),_0x52b60b<_0xddc51d&&_0x7ab9ff(_0x342c39));

}_0x524bec['push'](_0x2f930a);

}return _0xe14929(_0x524bec);

},_0x1e4de2,_0x32360d,_0x10963b,_0x22d9d4,_0x1807fe,_0x3a982b,_0x290a12,_0x3ce4f9,_0x3bcf4e,_0x202251,_0xd2ed63,_0x4bc8ce,_0x4e80eb,_0xf8fa4b,_0x37d44e,_0x4e873a,_0xb1878f,_0xa6f500,_0x57c4ff,_0x39c9a9='sizzle'+0x1*new Date(),_0x36540a=_0x3ac03d['document'],_0x511f5f=0x0,_0x49b7fb=0x0,_0x539d44=_0x62c776(),_0x20c85f=_0x62c776(),_0x462ee8=_0x62c776(),_0x561bb6=function(_0x10d6a2,_0x1d7846){
return _0x10d6a2===_0x1d7846&&(_0xd2ed63=!0x0),0x0;

},_0x29d0c8={

}['hasOwnProperty'],_0x28b191=[],_0x360f2b=_0x28b191['pop'],_0x1153f4=_0x28b191['push'],_0x16b22c=_0x28b191['push'],_0x22bc4b=_0x28b191['slice'],_0xc20796=function(_0x146a7d,_0x5b8cd8){
for(var _0x523349=0x0,_0x237fc2=_0x146a7d['length'];
_0x523349<_0x237fc2;
_0x523349++)if(_0x146a7d[_0x523349]===_0x5b8cd8)return _0x523349;
return-0x1;

},_0x3dbbf8=/[\x20\t\r\n\f]+/g,_0x44af2c=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x50e3c7=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x594574=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x4fe614=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x2ddae5=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x16b03d=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x5e2bdb={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x264a9b=/^(?:input|select|textarea|button)$/i,_0x59fec0=/^h\d$/i,_0x4bd545=/^[^{
]+\{
\s*\[native \w/,_0x1d42d5=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x30a680=/[+~]/,_0xdf208e=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x31645a=function(_0x402736,_0x4a1dde,_0x271589){
return _0x402736='0x'+_0x4a1dde-0x10000,_0x402736!==_0x402736||_0x271589?_0x4a1dde:0x0>_0x402736?String['fromCharCode'](_0x402736+0x10000):String['fromCharCode'](_0x402736>>0xa|0xd800,0x3ff&_0x402736|0xdc00);

},_0x5d2178=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x3256b4=function(_0x52a1c3,_0x4d36a2){
return _0x4d36a2?'\x00'===_0x52a1c3?'�':_0x52a1c3['slice'](0x0,-0x1)+'\x5c'+_0x52a1c3['charCodeAt'](_0x52a1c3['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x52a1c3;

},_0x39e2b9=function(){
_0x4bc8ce();

},_0xadda8d=_0x411591(function(_0x5c3614){
return!0x0===_0x5c3614['disabled']&&('form'in _0x5c3614||'label'in _0x5c3614);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x16b22c['apply'](_0x28b191=_0x22bc4b['call'](_0x36540a['childNodes']),_0x36540a['childNodes']),_0x28b191[_0x36540a['childNodes']['length']]['nodeType'];

}catch(_0x50a26a){
_0x16b22c={
'apply':_0x28b191['length']?function(_0x54dc85,_0x4efc51){
_0x1153f4['apply'](_0x54dc85,_0x22bc4b['call'](_0x4efc51));

}:function(_0x386a7f,_0x36ed1b){
for(var _0x445bd5=_0x386a7f['length'],_0x1ae9e8=0x0;
_0x386a7f[_0x445bd5++]=_0x36ed1b[_0x1ae9e8++];
);
_0x386a7f['length']=_0x445bd5-0x1;

}
};

}_0x32360d=_0xf07bef['support']={

},_0x1807fe=_0xf07bef['isXML']=function(_0x4cb75b){
return _0x4cb75b=_0x4cb75b&&(_0x4cb75b['ownerDocument']||_0x4cb75b)['documentElement'],!!_0x4cb75b&&'HTML'!==_0x4cb75b['nodeName'];

},_0x4bc8ce=_0xf07bef['setDocument']=function(_0xfb623f){
var _0x44a210,_0x1531a0;
return _0xfb623f=_0xfb623f?_0xfb623f['ownerDocument']||_0xfb623f:_0x36540a,_0xfb623f!==_0x4e80eb&&0x9===_0xfb623f['nodeType']&&_0xfb623f['documentElement']?(_0x4e80eb=_0xfb623f,_0xf8fa4b=_0x4e80eb['documentElement'],_0x37d44e=!_0x1807fe(_0x4e80eb),_0x36540a!==_0x4e80eb&&(_0x1531a0=_0x4e80eb['defaultView'])&&_0x1531a0['top']!==_0x1531a0&&(_0x1531a0['addEventListener']?_0x1531a0['addEventListener']('unload',_0x39e2b9,!0x1):_0x1531a0['attachEvent']&&_0x1531a0['attachEvent']('onunload',_0x39e2b9)),_0x32360d['attributes']=_0x5b3f8c(function(_0x317a5e){
return _0x317a5e['className']='i',!_0x317a5e['getAttribute']('className');

}),_0x32360d['getElementsByTagName']=_0x5b3f8c(function(_0x420b91){
return _0x420b91['appendChild'](_0x4e80eb['createComment']('')),!_0x420b91['getElementsByTagName']('*')['length'];

}),_0x32360d['getElementsByClassName']=_0x4bd545['test'](_0x4e80eb['getElementsByClassName']),_0x32360d['getById']=_0x5b3f8c(function(_0x4bdbe8){
return _0xf8fa4b['appendChild'](_0x4bdbe8)['id']=_0x39c9a9,!_0x4e80eb['getElementsByName']||!_0x4e80eb['getElementsByName'](_0x39c9a9)['length'];

}),_0x32360d['getById']?(_0x10963b['filter']['ID']=function(_0x3e4217){
var _0x5e3e06=_0x3e4217['replace'](_0xdf208e,_0x31645a);
return function(_0x17af82){
return _0x17af82['getAttribute']('id')===_0x5e3e06;

};

},_0x10963b['find']['ID']=function(_0x4dc7ca,_0x3dd594){
if('undefined'!=typeof _0x3dd594['getElementById']&&_0x37d44e){
var _0x1a6921=_0x3dd594['getElementById'](_0x4dc7ca);
return _0x1a6921?[_0x1a6921]:[];

}
}):(_0x10963b['filter']['ID']=function(_0x2eda73){
var _0x40838c=_0x2eda73['replace'](_0xdf208e,_0x31645a);
return function(_0x21ffa0){
return(_0x21ffa0='undefined'!=typeof _0x21ffa0['getAttributeNode']&&_0x21ffa0['getAttributeNode']('id'))&&_0x21ffa0['value']===_0x40838c;

};

},_0x10963b['find']['ID']=function(_0x47ad2e,_0x592c96){
if('undefined'!=typeof _0x592c96['getElementById']&&_0x37d44e){
var _0x1fd009,_0x3fdb5f,_0x4d35aa,_0x224cf6=_0x592c96['getElementById'](_0x47ad2e);
if(_0x224cf6){
if(_0x1fd009=_0x224cf6['getAttributeNode']('id'),_0x1fd009&&_0x1fd009['value']===_0x47ad2e)return[_0x224cf6];
_0x4d35aa=_0x592c96['getElementsByName'](_0x47ad2e);
for(_0x3fdb5f=0x0;
_0x224cf6=_0x4d35aa[_0x3fdb5f++];
)if(_0x1fd009=_0x224cf6['getAttributeNode']('id'),_0x1fd009&&_0x1fd009['value']===_0x47ad2e)return[_0x224cf6];

}return[];

}
}),_0x10963b['find']['TAG']=_0x32360d['getElementsByTagName']?function(_0x2ea9b1,_0x1ab0d7){
return'undefined'!=typeof _0x1ab0d7['getElementsByTagName']?_0x1ab0d7['getElementsByTagName'](_0x2ea9b1):_0x32360d['qsa']?_0x1ab0d7['querySelectorAll'](_0x2ea9b1):void 0x0;

}:function(_0x3a1b45,_0xab8da6){
var _0x5d5ded,_0x2b4070=[],_0x4ba915=0x0,_0x29fd72=_0xab8da6['getElementsByTagName'](_0x3a1b45);
if('*'===_0x3a1b45){
for(;
_0x5d5ded=_0x29fd72[_0x4ba915++];
)0x1===_0x5d5ded['nodeType']&&_0x2b4070['push'](_0x5d5ded);
return _0x2b4070;

}return _0x29fd72;

},_0x10963b['find']['CLASS']=_0x32360d['getElementsByClassName']&&function(_0x24a65a,_0x1da5a){
if('undefined'!=typeof _0x1da5a['getElementsByClassName']&&_0x37d44e)return _0x1da5a['getElementsByClassName'](_0x24a65a);

},_0xb1878f=[],_0x4e873a=[],(_0x32360d['qsa']=_0x4bd545['test'](_0x4e80eb['querySelectorAll']))&&(_0x5b3f8c(function(_0x158690){
_0xf8fa4b['appendChild'](_0x158690)['innerHTML']='<a\x20id=\x27'+_0x39c9a9+'\x27></a><select\x20id=\x27'+_0x39c9a9+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x158690['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x4e873a['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x158690['querySelectorAll']('[selected]')['length']||_0x4e873a['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x158690['querySelectorAll']('[id~='+_0x39c9a9+'-]')['length']||_0x4e873a['push']('~='),_0x158690['querySelectorAll'](':checked')['length']||_0x4e873a['push'](':checked'),_0x158690['querySelectorAll']('a#'+_0x39c9a9+'+*')['length']||_0x4e873a['push']('.#.+[+~]');

}),_0x5b3f8c(function(_0x1d78da){
_0x1d78da['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x48c121=_0x4e80eb['createElement']('input');
_0x48c121['setAttribute']('type','hidden'),_0x1d78da['appendChild'](_0x48c121)['setAttribute']('name','D'),_0x1d78da['querySelectorAll']('[name=d]')['length']&&_0x4e873a['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x1d78da['querySelectorAll'](':enabled')['length']&&_0x4e873a['push'](':enabled',':disabled'),_0xf8fa4b['appendChild'](_0x1d78da)['disabled']=!0x0,0x2!==_0x1d78da['querySelectorAll'](':disabled')['length']&&_0x4e873a['push'](':enabled',':disabled'),_0x1d78da['querySelectorAll']('*,:x'),_0x4e873a['push'](',.*:');

})),(_0x32360d['matchesSelector']=_0x4bd545['test'](_0xa6f500=_0xf8fa4b['matches']||_0xf8fa4b['webkitMatchesSelector']||_0xf8fa4b['mozMatchesSelector']||_0xf8fa4b['oMatchesSelector']||_0xf8fa4b['msMatchesSelector']))&&_0x5b3f8c(function(_0x1e65e6){
_0x32360d['disconnectedMatch']=_0xa6f500['call'](_0x1e65e6,'*'),_0xa6f500['call'](_0x1e65e6,'[s!=\x27\x27]:x'),_0xb1878f['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x4e873a=_0x4e873a['length']&&RegExp(_0x4e873a['join']('|')),_0xb1878f=_0xb1878f['length']&&RegExp(_0xb1878f['join']('|')),_0x44a210=_0x4bd545['test'](_0xf8fa4b['compareDocumentPosition']),_0x57c4ff=_0x44a210||_0x4bd545['test'](_0xf8fa4b['contains'])?function(_0x257f42,_0x519809){
var _0x368c16=0x9===_0x257f42['nodeType']?_0x257f42['documentElement']:_0x257f42,_0x497b7d=_0x519809&&_0x519809['parentNode'];
return _0x257f42===_0x497b7d||!(!_0x497b7d||0x1!==_0x497b7d['nodeType']||!(_0x368c16['contains']?_0x368c16['contains'](_0x497b7d):_0x257f42['compareDocumentPosition']&&0x10&_0x257f42['compareDocumentPosition'](_0x497b7d)));

}:function(_0x583c6e,_0x1436cd){
if(_0x1436cd){
for(;
_0x1436cd=_0x1436cd['parentNode'];
)if(_0x1436cd===_0x583c6e)return!0x0;

}return!0x1;

},_0x561bb6=_0x44a210?function(_0x4a956c,_0x139592){
if(_0x4a956c===_0x139592)return _0xd2ed63=!0x0,0x0;
var _0x1e245c=!_0x4a956c['compareDocumentPosition']-!_0x139592['compareDocumentPosition'];
return _0x1e245c?_0x1e245c:(_0x1e245c=(_0x4a956c['ownerDocument']||_0x4a956c)===(_0x139592['ownerDocument']||_0x139592)?_0x4a956c['compareDocumentPosition'](_0x139592):0x1,0x1&_0x1e245c||!_0x32360d['sortDetached']&&_0x139592['compareDocumentPosition'](_0x4a956c)===_0x1e245c?_0x4a956c===_0x4e80eb||_0x4a956c['ownerDocument']===_0x36540a&&_0x57c4ff(_0x36540a,_0x4a956c)?-0x1:_0x139592===_0x4e80eb||_0x139592['ownerDocument']===_0x36540a&&_0x57c4ff(_0x36540a,_0x139592)?0x1:_0x202251?_0xc20796(_0x202251,_0x4a956c)-_0xc20796(_0x202251,_0x139592):0x0:0x4&_0x1e245c?-0x1:0x1);

}:function(_0x35e65e,_0xbcdd66){
if(_0x35e65e===_0xbcdd66)return _0xd2ed63=!0x0,0x0;
var _0x211b44,_0x3b16ca=0x0;
_0x211b44=_0x35e65e['parentNode'];
var _0x1e6bdb=_0xbcdd66['parentNode'],_0x463b37=[_0x35e65e],_0xbb0f3b=[_0xbcdd66];
if(!_0x211b44||!_0x1e6bdb)return _0x35e65e===_0x4e80eb?-0x1:_0xbcdd66===_0x4e80eb?0x1:_0x211b44?-0x1:_0x1e6bdb?0x1:_0x202251?_0xc20796(_0x202251,_0x35e65e)-_0xc20796(_0x202251,_0xbcdd66):0x0;
if(_0x211b44===_0x1e6bdb)return _0x57a3b4(_0x35e65e,_0xbcdd66);
for(_0x211b44=_0x35e65e;
_0x211b44=_0x211b44['parentNode'];
)_0x463b37['unshift'](_0x211b44);
for(_0x211b44=_0xbcdd66;
_0x211b44=_0x211b44['parentNode'];
)_0xbb0f3b['unshift'](_0x211b44);
for(;
_0x463b37[_0x3b16ca]===_0xbb0f3b[_0x3b16ca];
)_0x3b16ca++;
return _0x3b16ca?_0x57a3b4(_0x463b37[_0x3b16ca],_0xbb0f3b[_0x3b16ca]):_0x463b37[_0x3b16ca]===_0x36540a?-0x1:_0xbb0f3b[_0x3b16ca]===_0x36540a?0x1:0x0;

},_0x4e80eb):_0x4e80eb;

},_0xf07bef['matches']=function(_0x5f2de1,_0x5cfc37){
return _0xf07bef(_0x5f2de1,null,null,_0x5cfc37);

},_0xf07bef['matchesSelector']=function(_0x2ce247,_0x5379d4){
if((_0x2ce247['ownerDocument']||_0x2ce247)!==_0x4e80eb&&_0x4bc8ce(_0x2ce247),_0x5379d4=_0x5379d4['replace'](_0x4fe614,'=\x27$1\x27]'),_0x32360d['matchesSelector']&&_0x37d44e&&!_0x462ee8[_0x5379d4+'\x20']&&(!_0xb1878f||!_0xb1878f['test'](_0x5379d4))&&(!_0x4e873a||!_0x4e873a['test'](_0x5379d4)))try{
var _0x4f6ea3=_0xa6f500['call'](_0x2ce247,_0x5379d4);
if(_0x4f6ea3||_0x32360d['disconnectedMatch']||_0x2ce247['document']&&0xb!==_0x2ce247['document']['nodeType'])return _0x4f6ea3;

}catch(_0x31c839){

}return 0x0<_0xf07bef(_0x5379d4,_0x4e80eb,null,[_0x2ce247])['length'];

},_0xf07bef['contains']=function(_0x4913a1,_0x189b2b){
return(_0x4913a1['ownerDocument']||_0x4913a1)!==_0x4e80eb&&_0x4bc8ce(_0x4913a1),_0x57c4ff(_0x4913a1,_0x189b2b);

},_0xf07bef['attr']=function(_0x3fa102,_0x5dd985){
(_0x3fa102['ownerDocument']||_0x3fa102)!==_0x4e80eb&&_0x4bc8ce(_0x3fa102);
var _0x1fba77=_0x10963b['attrHandle'][_0x5dd985['toLowerCase']()],_0x1fba77=_0x1fba77&&_0x29d0c8['call'](_0x10963b['attrHandle'],_0x5dd985['toLowerCase']())?_0x1fba77(_0x3fa102,_0x5dd985,!_0x37d44e):void 0x0;
return void 0x0!==_0x1fba77?_0x1fba77:_0x32360d['attributes']||!_0x37d44e?_0x3fa102['getAttribute'](_0x5dd985):(_0x1fba77=_0x3fa102['getAttributeNode'](_0x5dd985))&&_0x1fba77['specified']?_0x1fba77['value']:null;

},_0xf07bef['escape']=function(_0x196380){
return(_0x196380+'')['replace'](_0x5d2178,_0x3256b4);

},_0xf07bef['error']=function(_0x14317c){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x14317c);

},_0xf07bef['uniqueSort']=function(_0x46e1b3){
var _0x4327b9,_0x50b059=[],_0x513394=0x0,_0x15188d=0x0;
if(_0xd2ed63=!_0x32360d['detectDuplicates'],_0x202251=!_0x32360d['sortStable']&&_0x46e1b3['slice'](0x0),_0x46e1b3['sort'](_0x561bb6),_0xd2ed63){
for(;
_0x4327b9=_0x46e1b3[_0x15188d++];
)_0x4327b9===_0x46e1b3[_0x15188d]&&(_0x513394=_0x50b059['push'](_0x15188d));
for(;
_0x513394--;
)_0x46e1b3['splice'](_0x50b059[_0x513394],0x1);

}return _0x202251=null,_0x46e1b3;

},_0x22d9d4=_0xf07bef['getText']=function(_0x4e33a7){
var _0xcec6fd,_0x4d824e='',_0x48e70b=0x0;
if(_0xcec6fd=_0x4e33a7['nodeType']){
if(0x1===_0xcec6fd||0x9===_0xcec6fd||0xb===_0xcec6fd){
if('string'==typeof _0x4e33a7['textContent'])return _0x4e33a7['textContent'];
for(_0x4e33a7=_0x4e33a7['firstChild'];
_0x4e33a7;
_0x4e33a7=_0x4e33a7['nextSibling'])_0x4d824e+=_0x22d9d4(_0x4e33a7);

}else{
if(0x3===_0xcec6fd||0x4===_0xcec6fd)return _0x4e33a7['nodeValue'];

}
}else{
for(;
_0xcec6fd=_0x4e33a7[_0x48e70b++];
)_0x4d824e+=_0x22d9d4(_0xcec6fd);

}return _0x4d824e;

},_0x10963b=_0xf07bef['selectors']={
'cacheLength':0x32,'createPseudo':_0x292c11,'match':_0x5e2bdb,'attrHandle':{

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
'ATTR':function(_0x23d82a){
return _0x23d82a[0x1]=_0x23d82a[0x1]['replace'](_0xdf208e,_0x31645a),_0x23d82a[0x3]=(_0x23d82a[0x3]||_0x23d82a[0x4]||_0x23d82a[0x5]||'')['replace'](_0xdf208e,_0x31645a),'~='===_0x23d82a[0x2]&&(_0x23d82a[0x3]='\x20'+_0x23d82a[0x3]+'\x20'),_0x23d82a['slice'](0x0,0x4);

},'CHILD':function(_0x2ee9bf){
return _0x2ee9bf[0x1]=_0x2ee9bf[0x1]['toLowerCase'](),'nth'===_0x2ee9bf[0x1]['slice'](0x0,0x3)?(_0x2ee9bf[0x3]||_0xf07bef['error'](_0x2ee9bf[0x0]),_0x2ee9bf[0x4]=+(_0x2ee9bf[0x4]?_0x2ee9bf[0x5]+(_0x2ee9bf[0x6]||0x1):0x2*('even'===_0x2ee9bf[0x3]||'odd'===_0x2ee9bf[0x3])),_0x2ee9bf[0x5]=+(_0x2ee9bf[0x7]+_0x2ee9bf[0x8]||'odd'===_0x2ee9bf[0x3])):_0x2ee9bf[0x3]&&_0xf07bef['error'](_0x2ee9bf[0x0]),_0x2ee9bf;

},'PSEUDO':function(_0x5435bc){
var _0x3973a9,_0x1fdc7e=!_0x5435bc[0x6]&&_0x5435bc[0x2];
return _0x5e2bdb['CHILD']['test'](_0x5435bc[0x0])?null:(_0x5435bc[0x3]?_0x5435bc[0x2]=_0x5435bc[0x4]||_0x5435bc[0x5]||'':_0x1fdc7e&&_0x2ddae5['test'](_0x1fdc7e)&&(_0x3973a9=_0x3a982b(_0x1fdc7e,!0x0))&&(_0x3973a9=_0x1fdc7e['indexOf'](')',_0x1fdc7e['length']-_0x3973a9)-_0x1fdc7e['length'])&&(_0x5435bc[0x0]=_0x5435bc[0x0]['slice'](0x0,_0x3973a9),_0x5435bc[0x2]=_0x1fdc7e['slice'](0x0,_0x3973a9)),_0x5435bc['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x13a432){
var _0x13626d=_0x13a432['replace'](_0xdf208e,_0x31645a)['toLowerCase']();
return'*'===_0x13a432?function(){
return!0x0;

}:function(_0x22620b){
return _0x22620b['nodeName']&&_0x22620b['nodeName']['toLowerCase']()===_0x13626d;

};

},'CLASS':function(_0x50bf8d){
var _0x4d7878=_0x539d44[_0x50bf8d+'\x20'];
return _0x4d7878||(_0x4d7878=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x50bf8d+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x539d44(_0x50bf8d,function(_0x28db8e){
return _0x4d7878['test']('string'==typeof _0x28db8e['className']&&_0x28db8e['className']||'undefined'!=typeof _0x28db8e['getAttribute']&&_0x28db8e['getAttribute']('class')||'');

});

},'ATTR':function(_0x3e4b70,_0x244034,_0x4fe29b){
return function(_0x49bc5f){
return _0x49bc5f=_0xf07bef['attr'](_0x49bc5f,_0x3e4b70),null==_0x49bc5f?'!='===_0x244034:!_0x244034||(_0x49bc5f+='','='===_0x244034?_0x49bc5f===_0x4fe29b:'!='===_0x244034?_0x49bc5f!==_0x4fe29b:'^='===_0x244034?_0x4fe29b&&0x0===_0x49bc5f['indexOf'](_0x4fe29b):'*='===_0x244034?_0x4fe29b&&-0x1<_0x49bc5f['indexOf'](_0x4fe29b):'$='===_0x244034?_0x4fe29b&&_0x49bc5f['slice'](-_0x4fe29b['length'])===_0x4fe29b:'~='===_0x244034?-0x1<('\x20'+_0x49bc5f['replace'](_0x3dbbf8,'\x20')+'\x20')['indexOf'](_0x4fe29b):'|='===_0x244034&&(_0x49bc5f===_0x4fe29b||_0x49bc5f['slice'](0x0,_0x4fe29b['length']+0x1)===_0x4fe29b+'-'));

};

},'CHILD':function(_0x4ec34c,_0x333626,_0x1d4c1c,_0x340428,_0x327e46){
var _0x22c569='nth'!==_0x4ec34c['slice'](0x0,0x3),_0x2b1803='last'!==_0x4ec34c['slice'](-0x4),_0x4a8de6='of-type'===_0x333626;
return 0x1===_0x340428&&0x0===_0x327e46?function(_0x179ad9){
return!!_0x179ad9['parentNode'];

}:function(_0x514187,_0x443ed1,_0x5fff5f){
var _0x1087dd,_0x9751cd,_0x33f7a6,_0x49ca6d,_0x2d1a78,_0x3d7853;
_0x443ed1=_0x22c569!==_0x2b1803?'nextSibling':'previousSibling';
var _0x50da71=_0x514187['parentNode'],_0x2d4872=_0x4a8de6&&_0x514187['nodeName']['toLowerCase']();
_0x5fff5f=!_0x5fff5f&&!_0x4a8de6;
var _0x2918f2=!0x1;
if(_0x50da71){
if(_0x22c569){
for(;
_0x443ed1;
){
for(_0x49ca6d=_0x514187;
_0x49ca6d=_0x49ca6d[_0x443ed1];
)if(_0x4a8de6?_0x49ca6d['nodeName']['toLowerCase']()===_0x2d4872:0x1===_0x49ca6d['nodeType'])return!0x1;
_0x3d7853=_0x443ed1='only'===_0x4ec34c&&!_0x3d7853&&'nextSibling';

}return!0x0;

}if(_0x3d7853=[_0x2b1803?_0x50da71['firstChild']:_0x50da71['lastChild']],_0x2b1803&&_0x5fff5f){
_0x49ca6d=_0x50da71,_0x33f7a6=_0x49ca6d[_0x39c9a9]||(_0x49ca6d[_0x39c9a9]={

}),_0x9751cd=_0x33f7a6[_0x49ca6d['uniqueID']]||(_0x33f7a6[_0x49ca6d['uniqueID']]={

}),_0x1087dd=_0x9751cd[_0x4ec34c]||[],_0x2918f2=(_0x2d1a78=_0x1087dd[0x0]===_0x511f5f&&_0x1087dd[0x1])&&_0x1087dd[0x2];
for(_0x49ca6d=_0x2d1a78&&_0x50da71['childNodes'][_0x2d1a78];
_0x49ca6d=++_0x2d1a78&&_0x49ca6d&&_0x49ca6d[_0x443ed1]||(_0x2918f2=_0x2d1a78=0x0)||_0x3d7853['pop']();
)if(0x1===_0x49ca6d['nodeType']&&++_0x2918f2&&_0x49ca6d===_0x514187){
_0x9751cd[_0x4ec34c]=[_0x511f5f,_0x2d1a78,_0x2918f2];
break;

}
}else{
if(_0x5fff5f&&(_0x49ca6d=_0x514187,_0x33f7a6=_0x49ca6d[_0x39c9a9]||(_0x49ca6d[_0x39c9a9]={

}),_0x9751cd=_0x33f7a6[_0x49ca6d['uniqueID']]||(_0x33f7a6[_0x49ca6d['uniqueID']]={

}),_0x1087dd=_0x9751cd[_0x4ec34c]||[],_0x2d1a78=_0x1087dd[0x0]===_0x511f5f&&_0x1087dd[0x1],_0x2918f2=_0x2d1a78),!0x1===_0x2918f2){
for(;
(_0x49ca6d=++_0x2d1a78&&_0x49ca6d&&_0x49ca6d[_0x443ed1]||(_0x2918f2=_0x2d1a78=0x0)||_0x3d7853['pop']())&&(!(_0x4a8de6?_0x49ca6d['nodeName']['toLowerCase']()===_0x2d4872:0x1===_0x49ca6d['nodeType'])||!++_0x2918f2||!(_0x5fff5f&&(_0x33f7a6=_0x49ca6d[_0x39c9a9]||(_0x49ca6d[_0x39c9a9]={

}),_0x9751cd=_0x33f7a6[_0x49ca6d['uniqueID']]||(_0x33f7a6[_0x49ca6d['uniqueID']]={

}),_0x9751cd[_0x4ec34c]=[_0x511f5f,_0x2918f2]),_0x49ca6d===_0x514187));
);

}
}return _0x2918f2-=_0x327e46,_0x2918f2===_0x340428||0x0===_0x2918f2%_0x340428&&0x0<=_0x2918f2/_0x340428;

}
};

},'PSEUDO':function(_0x2c88bb,_0x62c36f){
var _0x4bddda,_0x25d8dc=_0x10963b['pseudos'][_0x2c88bb]||_0x10963b['setFilters'][_0x2c88bb['toLowerCase']()]||_0xf07bef['error']('unsupported\x20pseudo:\x20'+_0x2c88bb);
return _0x25d8dc[_0x39c9a9]?_0x25d8dc(_0x62c36f):0x1<_0x25d8dc['length']?(_0x4bddda=[_0x2c88bb,_0x2c88bb,'',_0x62c36f],_0x10963b['setFilters']['hasOwnProperty'](_0x2c88bb['toLowerCase']())?_0x292c11(function(_0x4031d9,_0x5e2487){
for(var _0x2ac6a6,_0x46688c=_0x25d8dc(_0x4031d9,_0x62c36f),_0x12b38c=_0x46688c['length'];
_0x12b38c--;
)_0x2ac6a6=_0xc20796(_0x4031d9,_0x46688c[_0x12b38c]),_0x4031d9[_0x2ac6a6]=!(_0x5e2487[_0x2ac6a6]=_0x46688c[_0x12b38c]);

}):function(_0x1c189c){
return _0x25d8dc(_0x1c189c,0x0,_0x4bddda);

}):_0x25d8dc;

}
},'pseudos':{
'not':_0x292c11(function(_0xf79ab7){
var _0x5ec72a=[],_0x51e5f6=[],_0x115757=_0x290a12(_0xf79ab7['replace'](_0x44af2c,'$1'));
return _0x115757[_0x39c9a9]?_0x292c11(function(_0x4e3f18,_0x148fe8,_0x52935d,_0x1ff424){
var _0x351c7f;
_0x52935d=_0x115757(_0x4e3f18,null,_0x1ff424,[]);
for(_0x1ff424=_0x4e3f18['length'];
_0x1ff424--;
)(_0x351c7f=_0x52935d[_0x1ff424])&&(_0x4e3f18[_0x1ff424]=!(_0x148fe8[_0x1ff424]=_0x351c7f));

}):function(_0x59b35a,_0x36b079,_0xca3358){
return _0x5ec72a[0x0]=_0x59b35a,_0x115757(_0x5ec72a,null,_0xca3358,_0x51e5f6),_0x5ec72a[0x0]=null,!_0x51e5f6['pop']();

};

}),'has':_0x292c11(function(_0x3e1c42){
return function(_0x30f44e){
return 0x0<_0xf07bef(_0x3e1c42,_0x30f44e)['length'];

};

}),'contains':_0x292c11(function(_0x44e782){
return _0x44e782=_0x44e782['replace'](_0xdf208e,_0x31645a),function(_0x4c05e1){
return-0x1<(_0x4c05e1['textContent']||_0x4c05e1['innerText']||_0x22d9d4(_0x4c05e1))['indexOf'](_0x44e782);

};

}),'lang':_0x292c11(function(_0x2254f9){
return _0x16b03d['test'](_0x2254f9||'')||_0xf07bef['error']('unsupported\x20lang:\x20'+_0x2254f9),_0x2254f9=_0x2254f9['replace'](_0xdf208e,_0x31645a)['toLowerCase'](),function(_0x567a7d){
var _0x538799;
do if(_0x538799=_0x37d44e?_0x567a7d['lang']:_0x567a7d['getAttribute']('xml:lang')||_0x567a7d['getAttribute']('lang'))return _0x538799=_0x538799['toLowerCase'](),_0x538799===_0x2254f9||0x0===_0x538799['indexOf'](_0x2254f9+'-');
while((_0x567a7d=_0x567a7d['parentNode'])&&0x1===_0x567a7d['nodeType']);
return!0x1;

};

}),'target':function(_0x4a5af1){
var _0x2b1f15=_0x3ac03d['location']&&_0x3ac03d['location']['hash'];
return _0x2b1f15&&_0x2b1f15['slice'](0x1)===_0x4a5af1['id'];

},'root':function(_0x2ee260){
return _0x2ee260===_0xf8fa4b;

},'focus':function(_0x325a17){
return _0x325a17===_0x4e80eb['activeElement']&&(!_0x4e80eb['hasFocus']||_0x4e80eb['hasFocus']())&&!(!_0x325a17['type']&&!_0x325a17['href']&&!~_0x325a17['tabIndex']);

},'enabled':_0x1d13f0(!0x1),'disabled':_0x1d13f0(!0x0),'checked':function(_0x5c6b41){
var _0x1b86a5=_0x5c6b41['nodeName']['toLowerCase']();
return'input'===_0x1b86a5&&!!_0x5c6b41['checked']||'option'===_0x1b86a5&&!!_0x5c6b41['selected'];

},'selected':function(_0x3b8e50){
return _0x3b8e50['parentNode']&&_0x3b8e50['parentNode']['selectedIndex'],!0x0===_0x3b8e50['selected'];

},'empty':function(_0x81c0e9){
for(_0x81c0e9=_0x81c0e9['firstChild'];
_0x81c0e9;
_0x81c0e9=_0x81c0e9['nextSibling'])if(0x6>_0x81c0e9['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0xbb03be){
return!_0x10963b['pseudos']['empty'](_0xbb03be);

},'header':function(_0x3d7bd0){
return _0x59fec0['test'](_0x3d7bd0['nodeName']);

},'input':function(_0x1d6c0a){
return _0x264a9b['test'](_0x1d6c0a['nodeName']);

},'button':function(_0x43a640){
var _0x43f39f=_0x43a640['nodeName']['toLowerCase']();
return'input'===_0x43f39f&&'button'===_0x43a640['type']||'button'===_0x43f39f;

},'text':function(_0xdac1cc){
var _0x2c2432;
return'input'===_0xdac1cc['nodeName']['toLowerCase']()&&'text'===_0xdac1cc['type']&&(null==(_0x2c2432=_0xdac1cc['getAttribute']('type'))||'text'===_0x2c2432['toLowerCase']());

},'first':_0xc8cfd9(function(){
return[0x0];

}),'last':_0xc8cfd9(function(_0x17d66a,_0x39adfd){
return[_0x39adfd-0x1];

}),'eq':_0xc8cfd9(function(_0x34e339,_0x5ef2cd,_0x2f4060){
return[0x0>_0x2f4060?_0x2f4060+_0x5ef2cd:_0x2f4060];

}),'even':_0xc8cfd9(function(_0x4f6e47,_0x4b912b){
for(var _0x176607=0x0;
_0x176607<_0x4b912b;
_0x176607+=0x2)_0x4f6e47['push'](_0x176607);
return _0x4f6e47;

}),'odd':_0xc8cfd9(function(_0x3af04d,_0x76b61e){
for(var _0x2ea150=0x1;
_0x2ea150<_0x76b61e;
_0x2ea150+=0x2)_0x3af04d['push'](_0x2ea150);
return _0x3af04d;

}),'lt':_0xc8cfd9(function(_0x5b49f8,_0x317405,_0x443f54){
for(_0x317405=0x0>_0x443f54?_0x443f54+_0x317405:_0x443f54;
0x0<=--_0x317405;
)_0x5b49f8['push'](_0x317405);
return _0x5b49f8;

}),'gt':_0xc8cfd9(function(_0x6f6122,_0x370860,_0x309ac8){
for(_0x309ac8=0x0>_0x309ac8?_0x309ac8+_0x370860:_0x309ac8;
++_0x309ac8<_0x370860;
)_0x6f6122['push'](_0x309ac8);
return _0x6f6122;

})
}
},_0x10963b['pseudos']['nth']=_0x10963b['pseudos']['eq'];
for(_0x1e4de2 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x10963b['pseudos'][_0x1e4de2]=_0x2440a0(_0x1e4de2);
for(_0x1e4de2 in{
'submit':!0x0,'reset':!0x0
})_0x10963b['pseudos'][_0x1e4de2]=_0x1d1504(_0x1e4de2);
_0x89da1['prototype']=_0x10963b['filters']=_0x10963b['pseudos'],_0x10963b['setFilters']=new _0x89da1(),_0x3a982b=_0xf07bef['tokenize']=function(_0xb1621a,_0x332479){
var _0x49105d,_0x2d461d,_0x14466c,_0x191791,_0x42f52f,_0x5eb501,_0x7a7aad;
if(_0x42f52f=_0x20c85f[_0xb1621a+'\x20'])return _0x332479?0x0:_0x42f52f['slice'](0x0);
_0x42f52f=_0xb1621a,_0x5eb501=[];
for(_0x7a7aad=_0x10963b['preFilter'];
_0x42f52f;
){
_0x49105d&&!(_0x2d461d=_0x50e3c7['exec'](_0x42f52f))||(_0x2d461d&&(_0x42f52f=_0x42f52f['slice'](_0x2d461d[0x0]['length'])||_0x42f52f),_0x5eb501['push'](_0x14466c=[])),_0x49105d=!0x1,(_0x2d461d=_0x594574['exec'](_0x42f52f))&&(_0x49105d=_0x2d461d['shift'](),_0x14466c['push']({
'value':_0x49105d,'type':_0x2d461d[0x0]['replace'](_0x44af2c,'\x20')
}),_0x42f52f=_0x42f52f['slice'](_0x49105d['length']));
for(_0x191791 in _0x10963b['filter'])!(_0x2d461d=_0x5e2bdb[_0x191791]['exec'](_0x42f52f))||_0x7a7aad[_0x191791]&&!(_0x2d461d=_0x7a7aad[_0x191791](_0x2d461d))||(_0x49105d=_0x2d461d['shift'](),_0x14466c['push']({
'value':_0x49105d,'type':_0x191791,'matches':_0x2d461d
}),_0x42f52f=_0x42f52f['slice'](_0x49105d['length']));
if(!_0x49105d)break;

}return _0x332479?_0x42f52f['length']:_0x42f52f?_0xf07bef['error'](_0xb1621a):_0x20c85f(_0xb1621a,_0x5eb501)['slice'](0x0);

},_0x236141=(_0x290a12=_0xf07bef['compile']=function(_0xe64caf,_0xd66602){
var _0x914577,_0x57527f=[],_0x263108=[],_0x271bcc=_0x462ee8[_0xe64caf+'\x20'];
if(!_0x271bcc){
_0xd66602||(_0xd66602=_0x3a982b(_0xe64caf));
for(_0x914577=_0xd66602['length'];
_0x914577--;
)_0x271bcc=_0x4b9155(_0xd66602[_0x914577]),_0x271bcc[_0x39c9a9]?_0x57527f['push'](_0x271bcc):_0x263108['push'](_0x271bcc);
_0x914577=_0x462ee8;
var _0x1d059a=0x0<_0x57527f['length'],_0x164b7f=0x0<_0x263108['length'],_0x271bcc=function(_0x2710d7,_0x23cff5,_0x3d83e2,_0x3eecf9,_0x29f09b){
var _0x20a7a1,_0x1911eb,_0x18600d,_0x24e8cb=0x0,_0x37185b='0',_0x4f6aec=_0x2710d7&&[],_0x24fb86=[],_0x44abbe=_0x3bcf4e,_0x2e4da9=_0x2710d7||_0x164b7f&&_0x10963b['find']['TAG']('*',_0x29f09b),_0x42cdb2=_0x511f5f+=null==_0x44abbe?0x1:Math['random']()||0.1,_0x55605a=_0x2e4da9['length'];
for(_0x29f09b&&(_0x3bcf4e=_0x23cff5===_0x4e80eb||_0x23cff5||_0x29f09b);
_0x37185b!==_0x55605a&&null!=(_0x20a7a1=_0x2e4da9[_0x37185b]);
_0x37185b++){
if(_0x164b7f&&_0x20a7a1){
_0x1911eb=0x0;
for(_0x23cff5||_0x20a7a1['ownerDocument']===_0x4e80eb||(_0x4bc8ce(_0x20a7a1),_0x3d83e2=!_0x37d44e);
_0x18600d=_0x263108[_0x1911eb++];
)if(_0x18600d(_0x20a7a1,_0x23cff5||_0x4e80eb,_0x3d83e2)){
_0x3eecf9['push'](_0x20a7a1);
break;

}_0x29f09b&&(_0x511f5f=_0x42cdb2);

}_0x1d059a&&((_0x20a7a1=!_0x18600d&&_0x20a7a1)&&_0x24e8cb--,_0x2710d7&&_0x4f6aec['push'](_0x20a7a1));

}if(_0x24e8cb+=_0x37185b,_0x1d059a&&_0x37185b!==_0x24e8cb){
for(_0x1911eb=0x0;
_0x18600d=_0x57527f[_0x1911eb++];
)_0x18600d(_0x4f6aec,_0x24fb86,_0x23cff5,_0x3d83e2);
if(_0x2710d7){
if(0x0<_0x24e8cb){
for(;
_0x37185b--;
)_0x4f6aec[_0x37185b]||_0x24fb86[_0x37185b]||(_0x24fb86[_0x37185b]=_0x360f2b['call'](_0x3eecf9));

}_0x24fb86=_0x18411d(_0x24fb86);

}_0x16b22c['apply'](_0x3eecf9,_0x24fb86),_0x29f09b&&!_0x2710d7&&0x0<_0x24fb86['length']&&0x1<_0x24e8cb+_0x57527f['length']&&_0xf07bef['uniqueSort'](_0x3eecf9);

}return _0x29f09b&&(_0x511f5f=_0x42cdb2,_0x3bcf4e=_0x44abbe),_0x4f6aec;

},_0x271bcc=_0x1d059a?_0x292c11(_0x271bcc):_0x271bcc,_0x271bcc=_0x914577(_0xe64caf,_0x271bcc);
_0x271bcc['selector']=_0xe64caf;

}return _0x271bcc;

},_0x3ce4f9=_0xf07bef['select']=function(_0xd206ff,_0x685d24,_0x1ad968,_0x1f18e6){
var _0xe9992e,_0x122c64,_0x138506,_0xc2ebd4,_0xa07996,_0x47d850='function'==typeof _0xd206ff&&_0xd206ff,_0x3cda32=!_0x1f18e6&&_0x3a982b(_0xd206ff=_0x47d850['selector']||_0xd206ff);
if(_0x1ad968=_0x1ad968||[],0x1===_0x3cda32['length']){
if(_0x122c64=_0x3cda32[0x0]=_0x3cda32[0x0]['slice'](0x0),0x2<_0x122c64['length']&&'ID'===(_0x138506=_0x122c64[0x0])['type']&&0x9===_0x685d24['nodeType']&&_0x37d44e&&_0x10963b['relative'][_0x122c64[0x1]['type']]){
if(_0x685d24=(_0x10963b['find']['ID'](_0x138506['matches'][0x0]['replace'](_0xdf208e,_0x31645a),_0x685d24)||[])[0x0],!_0x685d24)return _0x1ad968;
_0x47d850&&(_0x685d24=_0x685d24['parentNode']),_0xd206ff=_0xd206ff['slice'](_0x122c64['shift']()['value']['length']);

}for(_0xe9992e=_0x5e2bdb['needsContext']['test'](_0xd206ff)?0x0:_0x122c64['length'];
_0xe9992e--&&!(_0x138506=_0x122c64[_0xe9992e],_0x10963b['relative'][_0xc2ebd4=_0x138506['type']]);
)if((_0xa07996=_0x10963b['find'][_0xc2ebd4])&&(_0x1f18e6=_0xa07996(_0x138506['matches'][0x0]['replace'](_0xdf208e,_0x31645a),_0x30a680['test'](_0x122c64[0x0]['type'])&&_0x33f5db(_0x685d24['parentNode'])||_0x685d24))){
if(_0x122c64['splice'](_0xe9992e,0x1),_0xd206ff=_0x1f18e6['length']&&_0x7ab9ff(_0x122c64),!_0xd206ff)return _0x16b22c['apply'](_0x1ad968,_0x1f18e6),_0x1ad968;
break;

}
}return(_0x47d850||_0x290a12(_0xd206ff,_0x3cda32))(_0x1f18e6,_0x685d24,!_0x37d44e,_0x1ad968,!_0x685d24||_0x30a680['test'](_0xd206ff)&&_0x33f5db(_0x685d24['parentNode'])||_0x685d24),_0x1ad968;

},_0x32360d['sortStable']=_0x39c9a9['split']('')['sort'](_0x561bb6)['join']('')===_0x39c9a9,_0x32360d['detectDuplicates']=!!_0xd2ed63,_0x4bc8ce(),_0x32360d['sortDetached']=_0x5b3f8c(function(_0x4337c8){
return 0x1&_0x4337c8['compareDocumentPosition'](_0x4e80eb['createElement']('fieldset'));

}),_0x5b3f8c(function(_0xb5e3a0){
return _0xb5e3a0['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0xb5e3a0['firstChild']['getAttribute']('href');

})||_0x1cc98b('type|href|height|width',function(_0x4635dd,_0x1d5236,_0x203802){
if(!_0x203802)return _0x4635dd['getAttribute'](_0x1d5236,'type'===_0x1d5236['toLowerCase']()?0x1:0x2);

}),_0x32360d['attributes']&&_0x5b3f8c(function(_0x48f9de){
return _0x48f9de['innerHTML']='<input/>',_0x48f9de['firstChild']['setAttribute']('value',''),''===_0x48f9de['firstChild']['getAttribute']('value');

})||_0x1cc98b('value',function(_0x2df87a,_0x467835,_0x3e71cc){
if(!_0x3e71cc&&'input'===_0x2df87a['nodeName']['toLowerCase']())return _0x2df87a['defaultValue'];

}),_0x5b3f8c(function(_0x36ed78){
return null==_0x36ed78['getAttribute']('disabled');

})||_0x1cc98b('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x27d77a,_0x5e72b1,_0x422088){
var _0x387095;
if(!_0x422088)return!0x0===_0x27d77a[_0x5e72b1]?_0x5e72b1['toLowerCase']():(_0x387095=_0x27d77a['getAttributeNode'](_0x5e72b1))&&_0x387095['specified']?_0x387095['value']:null;

}),_0xf07bef),_0x2628cd['find']=_0x236141,_0x2628cd['expr']=_0x236141['selectors'],_0x2628cd['expr'][':']=_0x2628cd['expr']['pseudos'],_0x2628cd['uniqueSort']=_0x2628cd['unique']=_0x236141['uniqueSort'],_0x2628cd['text']=_0x236141['getText'],_0x2628cd['isXMLDoc']=_0x236141['isXML'],_0x2628cd['contains']=_0x236141['contains'],_0x2628cd['escapeSelector']=_0x236141['escape'];
var _0x4bcee0=function(_0x374d07,_0x30815b,_0xb93d50){
for(var _0x56e6d8=[],_0x43134f=void 0x0!==_0xb93d50;
(_0x374d07=_0x374d07[_0x30815b])&&0x9!==_0x374d07['nodeType'];
)if(0x1===_0x374d07['nodeType']){
if(_0x43134f&&_0x2628cd(_0x374d07)['is'](_0xb93d50))break;
_0x56e6d8['push'](_0x374d07);

}return _0x56e6d8;

},_0x2d526f=function(_0x1ab78f,_0x4b82fb){
for(var _0x1a278f=[];
_0x1ab78f;
_0x1ab78f=_0x1ab78f['nextSibling'])0x1===_0x1ab78f['nodeType']&&_0x1ab78f!==_0x4b82fb&&_0x1a278f['push'](_0x1ab78f);
return _0x1a278f;

},_0x37c5f1=_0x2628cd['expr']['match']['needsContext'],_0x23052d=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x31365a=/^.[^:#\[\.,]*$/;
_0x2628cd['filter']=function(_0x55869d,_0x2231a0,_0xae464c){
var _0x2efb00=_0x2231a0[0x0];
return _0xae464c&&(_0x55869d=':not('+_0x55869d+')'),0x1===_0x2231a0['length']&&0x1===_0x2efb00['nodeType']?_0x2628cd['find']['matchesSelector'](_0x2efb00,_0x55869d)?[_0x2efb00]:[]:_0x2628cd['find']['matches'](_0x55869d,_0x2628cd['grep'](_0x2231a0,function(_0x3b5404){
return 0x1===_0x3b5404['nodeType'];

}));

},_0x2628cd['fn']['extend']({
'find':function(_0x1f53c1){
var _0x32a275,_0x119d44,_0x8d1d9a=this['length'],_0x648b36=this;
if('string'!=typeof _0x1f53c1)return this['pushStack'](_0x2628cd(_0x1f53c1)['filter'](function(){
for(_0x32a275=0x0;
_0x32a275<_0x8d1d9a;
_0x32a275++)if(_0x2628cd['contains'](_0x648b36[_0x32a275],this))return!0x0;

}));
_0x119d44=this['pushStack']([]);
for(_0x32a275=0x0;
_0x32a275<_0x8d1d9a;
_0x32a275++)_0x2628cd['find'](_0x1f53c1,_0x648b36[_0x32a275],_0x119d44);
return 0x1<_0x8d1d9a?_0x2628cd['uniqueSort'](_0x119d44):_0x119d44;

},'filter':function(_0xc44abe){
return this['pushStack'](_0x36a928(this,_0xc44abe||[],!0x1));

},'not':function(_0x4aecd5){
return this['pushStack'](_0x36a928(this,_0x4aecd5||[],!0x0));

},'is':function(_0x248422){
return!!_0x36a928(this,'string'==typeof _0x248422&&_0x37c5f1['test'](_0x248422)?_0x2628cd(_0x248422):_0x248422||[],!0x1)['length'];

}
});
var _0x55558a,_0x174709=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x2628cd['fn']['init']=function(_0x5ec3e7,_0x74f8fc,_0x42f838){
var _0x102c34,_0x5cab54;
if(!_0x5ec3e7)return this;
if(_0x42f838=_0x42f838||_0x55558a,'string'==typeof _0x5ec3e7){
if(_0x102c34='<'===_0x5ec3e7[0x0]&&'>'===_0x5ec3e7[_0x5ec3e7['length']-0x1]&&0x3<=_0x5ec3e7['length']?[null,_0x5ec3e7,null]:_0x174709['exec'](_0x5ec3e7),!_0x102c34||!_0x102c34[0x1]&&_0x74f8fc)return!_0x74f8fc||_0x74f8fc['jquery']?(_0x74f8fc||_0x42f838)['find'](_0x5ec3e7):this['constructor'](_0x74f8fc)['find'](_0x5ec3e7);
if(_0x102c34[0x1]){
if(_0x74f8fc=_0x74f8fc instanceof _0x2628cd?_0x74f8fc[0x0]:_0x74f8fc,_0x2628cd['merge'](this,_0x2628cd['parseHTML'](_0x102c34[0x1],_0x74f8fc&&_0x74f8fc['nodeType']?_0x74f8fc['ownerDocument']||_0x74f8fc:_0x20e6aa,!0x0)),_0x23052d['test'](_0x102c34[0x1])&&_0x2628cd['isPlainObject'](_0x74f8fc)){
for(_0x102c34 in _0x74f8fc)_0x2628cd['isFunction'](this[_0x102c34])?this[_0x102c34](_0x74f8fc[_0x102c34]):this['attr'](_0x102c34,_0x74f8fc[_0x102c34]);

}return this;

}return _0x5cab54=_0x20e6aa['getElementById'](_0x102c34[0x2]),_0x5cab54&&(this[0x0]=_0x5cab54,this['length']=0x1),this;

}return _0x5ec3e7['nodeType']?(this[0x0]=_0x5ec3e7,this['length']=0x1,this):_0x2628cd['isFunction'](_0x5ec3e7)?void 0x0!==_0x42f838['ready']?_0x42f838['ready'](_0x5ec3e7):_0x5ec3e7(_0x2628cd):_0x2628cd['makeArray'](_0x5ec3e7,this);

})['prototype']=_0x2628cd['fn'],_0x55558a=_0x2628cd(_0x20e6aa);
var _0x1e5d54=/^(?:parents|prev(?:Until|All))/,_0x52eedb={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x2628cd['fn']['extend']({
'has':function(_0x1239f2){
var _0x1aa8dd=_0x2628cd(_0x1239f2,this),_0x45039c=_0x1aa8dd['length'];
return this['filter'](function(){
for(var _0x3904af=0x0;
_0x3904af<_0x45039c;
_0x3904af++)if(_0x2628cd['contains'](this,_0x1aa8dd[_0x3904af]))return!0x0;

});

},'closest':function(_0x19c1e3,_0x1e3e58){
var _0x5f232a,_0x50f8db=0x0,_0x42baa6=this['length'],_0x47941e=[],_0x3a02f2='string'!=typeof _0x19c1e3&&_0x2628cd(_0x19c1e3);
if(!_0x37c5f1['test'](_0x19c1e3)){
for(;
_0x50f8db<_0x42baa6;
_0x50f8db++)for(_0x5f232a=this[_0x50f8db];
_0x5f232a&&_0x5f232a!==_0x1e3e58;
_0x5f232a=_0x5f232a['parentNode'])if(0xb>_0x5f232a['nodeType']&&(_0x3a02f2?-0x1<_0x3a02f2['index'](_0x5f232a):0x1===_0x5f232a['nodeType']&&_0x2628cd['find']['matchesSelector'](_0x5f232a,_0x19c1e3))){
_0x47941e['push'](_0x5f232a);
break;

}
}return this['pushStack'](0x1<_0x47941e['length']?_0x2628cd['uniqueSort'](_0x47941e):_0x47941e);

},'index':function(_0x4721e9){
return _0x4721e9?'string'==typeof _0x4721e9?_0x3a1737['call'](_0x2628cd(_0x4721e9),this[0x0]):_0x3a1737['call'](this,_0x4721e9['jquery']?_0x4721e9[0x0]:_0x4721e9):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0xede7ef,_0x2dbf86){
return this['pushStack'](_0x2628cd['uniqueSort'](_0x2628cd['merge'](this['get'](),_0x2628cd(_0xede7ef,_0x2dbf86))));

},'addBack':function(_0xfa61e4){
return this['add'](null==_0xfa61e4?this['prevObject']:this['prevObject']['filter'](_0xfa61e4));

}
}),_0x2628cd['each']({
'parent':function(_0x425ddb){
return(_0x425ddb=_0x425ddb['parentNode'])&&0xb!==_0x425ddb['nodeType']?_0x425ddb:null;

},'parents':function(_0x581307){
return _0x4bcee0(_0x581307,'parentNode');

},'parentsUntil':function(_0x507643,_0x4302ae,_0x3362ae){
return _0x4bcee0(_0x507643,'parentNode',_0x3362ae);

},'next':function(_0x36e9c2){
return _0x2f6dab(_0x36e9c2,'nextSibling');

},'prev':function(_0x92331a){
return _0x2f6dab(_0x92331a,'previousSibling');

},'nextAll':function(_0xb568ac){
return _0x4bcee0(_0xb568ac,'nextSibling');

},'prevAll':function(_0x3d3f51){
return _0x4bcee0(_0x3d3f51,'previousSibling');

},'nextUntil':function(_0x42188c,_0x2b7fb0,_0x1d30c6){
return _0x4bcee0(_0x42188c,'nextSibling',_0x1d30c6);

},'prevUntil':function(_0x42a952,_0x3cf1c0,_0x49b2fd){
return _0x4bcee0(_0x42a952,'previousSibling',_0x49b2fd);

},'siblings':function(_0x46306e){
return _0x2d526f((_0x46306e['parentNode']||{

})['firstChild'],_0x46306e);

},'children':function(_0x44be94){
return _0x2d526f(_0x44be94['firstChild']);

},'contents':function(_0xd31562){
return _0x449c7d(_0xd31562,'iframe')?_0xd31562['contentDocument']:(_0x449c7d(_0xd31562,'template')&&(_0xd31562=_0xd31562['content']||_0xd31562),_0x2628cd['merge']([],_0xd31562['childNodes']));

}
},function(_0x368f42,_0x15e655){
_0x2628cd['fn'][_0x368f42]=function(_0x5d589b,_0x3cca2a){
var _0x1dfcb0=_0x2628cd['map'](this,_0x15e655,_0x5d589b);
return'Until'!==_0x368f42['slice'](-0x5)&&(_0x3cca2a=_0x5d589b),_0x3cca2a&&'string'==typeof _0x3cca2a&&(_0x1dfcb0=_0x2628cd['filter'](_0x3cca2a,_0x1dfcb0)),0x1<this['length']&&(_0x52eedb[_0x368f42]||_0x2628cd['uniqueSort'](_0x1dfcb0),_0x1e5d54['test'](_0x368f42)&&_0x1dfcb0['reverse']()),this['pushStack'](_0x1dfcb0);

};

});
var _0x400145=/[^\x20\t\r\n\f]+/g;
_0x2628cd['Callbacks']=function(_0x3e18c8){
var _0x244cbb;
if('string'==typeof _0x3e18c8){
var _0x17a16b={

};
_0x244cbb=(_0x2628cd['each'](_0x3e18c8['match'](_0x400145)||[],function(_0x4c8350,_0x16d705){
_0x17a16b[_0x16d705]=!0x0;

}),_0x17a16b);

}else _0x244cbb=_0x2628cd['extend']({

},_0x3e18c8);
_0x3e18c8=_0x244cbb;
var _0x5d61fa,_0x5b92a9,_0x27d735,_0x544bcb,_0x3d8416=[],_0x469f06=[],_0x4ee6b2=-0x1,_0x523c84=function(){
_0x544bcb=_0x544bcb||_0x3e18c8['once'];
for(_0x27d735=_0x5d61fa=!0x0;
_0x469f06['length'];
_0x4ee6b2=-0x1)for(_0x5b92a9=_0x469f06['shift']();
++_0x4ee6b2<_0x3d8416['length'];
)!0x1===_0x3d8416[_0x4ee6b2]['apply'](_0x5b92a9[0x0],_0x5b92a9[0x1])&&_0x3e18c8['stopOnFalse']&&(_0x4ee6b2=_0x3d8416['length'],_0x5b92a9=!0x1);
_0x3e18c8['memory']||(_0x5b92a9=!0x1),_0x5d61fa=!0x1,_0x544bcb&&(_0x3d8416=_0x5b92a9?[]:'');

},_0xd69485={
'add':function(){
return _0x3d8416&&(_0x5b92a9&&!_0x5d61fa&&(_0x4ee6b2=_0x3d8416['length']-0x1,_0x469f06['push'](_0x5b92a9)),function _0xc1ba79(_0x17c121){
_0x2628cd['each'](_0x17c121,function(_0x425558,_0x3a9a0f){
_0x2628cd['isFunction'](_0x3a9a0f)?_0x3e18c8['unique']&&_0xd69485['has'](_0x3a9a0f)||_0x3d8416['push'](_0x3a9a0f):_0x3a9a0f&&_0x3a9a0f['length']&&'string'!==_0x2628cd['type'](_0x3a9a0f)&&_0xc1ba79(_0x3a9a0f);

});

}(arguments),_0x5b92a9&&!_0x5d61fa&&_0x523c84()),this;

},'remove':function(){
return _0x2628cd['each'](arguments,function(_0x317385,_0x1977c8){
for(var _0x74ace8;
-0x1<(_0x74ace8=_0x2628cd['inArray'](_0x1977c8,_0x3d8416,_0x74ace8));
)_0x3d8416['splice'](_0x74ace8,0x1),_0x74ace8<=_0x4ee6b2&&_0x4ee6b2--;

}),this;

},'has':function(_0x14f1b2){
return _0x14f1b2?-0x1<_0x2628cd['inArray'](_0x14f1b2,_0x3d8416):0x0<_0x3d8416['length'];

},'empty':function(){
return _0x3d8416&&(_0x3d8416=[]),this;

},'disable':function(){
return _0x544bcb=_0x469f06=[],_0x3d8416=_0x5b92a9='',this;

},'disabled':function(){
return!_0x3d8416;

},'lock':function(){
return _0x544bcb=_0x469f06=[],_0x5b92a9||_0x5d61fa||(_0x3d8416=_0x5b92a9=''),this;

},'locked':function(){
return!!_0x544bcb;

},'fireWith':function(_0x5ae000,_0x10daac){
return _0x544bcb||(_0x10daac=_0x10daac||[],_0x10daac=[_0x5ae000,_0x10daac['slice']?_0x10daac['slice']():_0x10daac],_0x469f06['push'](_0x10daac),_0x5d61fa||_0x523c84()),this;

},'fire':function(){
return _0xd69485['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x27d735;

}
};
return _0xd69485;

},_0x2628cd['extend']({
'Deferred':function(_0x4e2886){
var _0x50fa8e=[['notify','progress',_0x2628cd['Callbacks']('memory'),_0x2628cd['Callbacks']('memory'),0x2],['resolve','done',_0x2628cd['Callbacks']('once\x20memory'),_0x2628cd['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x2628cd['Callbacks']('once\x20memory'),_0x2628cd['Callbacks']('once\x20memory'),0x1,'rejected']],_0x2d7093='pending',_0x3b9ae9={
'state':function(){
return _0x2d7093;

},'always':function(){
return _0x3d90fd['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x2f4570){
return _0x3b9ae9['then'](null,_0x2f4570);

},'pipe':function(){
var _0x5ee552=arguments;
return _0x2628cd['Deferred'](function(_0x35f876){
_0x2628cd['each'](_0x50fa8e,function(_0x167649,_0x45c9c5){
var _0x21a31a=_0x2628cd['isFunction'](_0x5ee552[_0x45c9c5[0x4]])&&_0x5ee552[_0x45c9c5[0x4]];
_0x3d90fd[_0x45c9c5[0x1]](function(){
var _0x2d194d=_0x21a31a&&_0x21a31a['apply'](this,arguments);
_0x2d194d&&_0x2628cd['isFunction'](_0x2d194d['promise'])?_0x2d194d['promise']()['progress'](_0x35f876['notify'])['done'](_0x35f876['resolve'])['fail'](_0x35f876['reject']):_0x35f876[_0x45c9c5[0x0]+'With'](this,_0x21a31a?[_0x2d194d]:arguments);

});

}),_0x5ee552=null;

})['promise']();

},'then':function(_0x2738bd,_0x153870,_0x1d3276){
function _0x10796c(_0x54a736,_0x3e4e6f,_0x63557d,_0x3afaf9){
return function(){
var _0x29e935=this,_0x4c8068=arguments,_0xa8d965=function(){
var _0x54c3b8,_0x16411a;
if(!(_0x54a736<_0x5e9c61)){
if(_0x54c3b8=_0x63557d['apply'](_0x29e935,_0x4c8068),_0x54c3b8===_0x3e4e6f['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x16411a=_0x54c3b8&&('object'==typeof _0x54c3b8||'function'==typeof _0x54c3b8)&&_0x54c3b8['then'],_0x2628cd['isFunction'](_0x16411a)?_0x3afaf9?_0x16411a['call'](_0x54c3b8,_0x10796c(_0x5e9c61,_0x3e4e6f,_0x32fa55,_0x3afaf9),_0x10796c(_0x5e9c61,_0x3e4e6f,_0x2c30bc,_0x3afaf9)):(_0x5e9c61++,_0x16411a['call'](_0x54c3b8,_0x10796c(_0x5e9c61,_0x3e4e6f,_0x32fa55,_0x3afaf9),_0x10796c(_0x5e9c61,_0x3e4e6f,_0x2c30bc,_0x3afaf9),_0x10796c(_0x5e9c61,_0x3e4e6f,_0x32fa55,_0x3e4e6f['notifyWith']))):(_0x63557d!==_0x32fa55&&(_0x29e935=void 0x0,_0x4c8068=[_0x54c3b8]),(_0x3afaf9||_0x3e4e6f['resolveWith'])(_0x29e935,_0x4c8068));

}
},_0x40edbc=_0x3afaf9?_0xa8d965:function(){
try{
_0xa8d965();

}catch(_0x1a7a16){
_0x2628cd['Deferred']['exceptionHook']&&_0x2628cd['Deferred']['exceptionHook'](_0x1a7a16,_0x40edbc['stackTrace']),_0x54a736+0x1>=_0x5e9c61&&(_0x63557d!==_0x2c30bc&&(_0x29e935=void 0x0,_0x4c8068=[_0x1a7a16]),_0x3e4e6f['rejectWith'](_0x29e935,_0x4c8068));

}
};
_0x54a736?_0x40edbc():(_0x2628cd['Deferred']['getStackHook']&&(_0x40edbc['stackTrace']=_0x2628cd['Deferred']['getStackHook']()),_0x5b2f6f['setTimeout'](_0x40edbc));

};

}var _0x5e9c61=0x0;
return _0x2628cd['Deferred'](function(_0x5821ad){
_0x50fa8e[0x0][0x3]['add'](_0x10796c(0x0,_0x5821ad,_0x2628cd['isFunction'](_0x1d3276)?_0x1d3276:_0x32fa55,_0x5821ad['notifyWith'])),_0x50fa8e[0x1][0x3]['add'](_0x10796c(0x0,_0x5821ad,_0x2628cd['isFunction'](_0x2738bd)?_0x2738bd:_0x32fa55)),_0x50fa8e[0x2][0x3]['add'](_0x10796c(0x0,_0x5821ad,_0x2628cd['isFunction'](_0x153870)?_0x153870:_0x2c30bc));

})['promise']();

},'promise':function(_0x100e37){
return null!=_0x100e37?_0x2628cd['extend'](_0x100e37,_0x3b9ae9):_0x3b9ae9;

}
},_0x3d90fd={

};
return _0x2628cd['each'](_0x50fa8e,function(_0x50efbe,_0x1dbecd){
var _0x1f8ccc=_0x1dbecd[0x2],_0x454240=_0x1dbecd[0x5];
_0x3b9ae9[_0x1dbecd[0x1]]=_0x1f8ccc['add'],_0x454240&&_0x1f8ccc['add'](function(){
_0x2d7093=_0x454240;

},_0x50fa8e[0x3-_0x50efbe][0x2]['disable'],_0x50fa8e[0x0][0x2]['lock']),_0x1f8ccc['add'](_0x1dbecd[0x3]['fire']),_0x3d90fd[_0x1dbecd[0x0]]=function(){
return _0x3d90fd[_0x1dbecd[0x0]+'With'](this===_0x3d90fd?void 0x0:this,arguments),this;

},_0x3d90fd[_0x1dbecd[0x0]+'With']=_0x1f8ccc['fireWith'];

}),_0x3b9ae9['promise'](_0x3d90fd),_0x4e2886&&_0x4e2886['call'](_0x3d90fd,_0x3d90fd),_0x3d90fd;

},'when':function(_0x2bac2f){
var _0x49cd0d=arguments['length'],_0x2f08ec=_0x49cd0d,_0x214c80=Array(_0x2f08ec),_0xbb2cab=_0x1a819a['call'](arguments),_0x187718=_0x2628cd['Deferred'](),_0x531733=function(_0x499dbe){
return function(_0x562774){
_0x214c80[_0x499dbe]=this,_0xbb2cab[_0x499dbe]=0x1<arguments['length']?_0x1a819a['call'](arguments):_0x562774,--_0x49cd0d||_0x187718['resolveWith'](_0x214c80,_0xbb2cab);

};

};
if(0x1>=_0x49cd0d&&(_0x10f62f(_0x2bac2f,_0x187718['done'](_0x531733(_0x2f08ec))['resolve'],_0x187718['reject'],!_0x49cd0d),'pending'===_0x187718['state']()||_0x2628cd['isFunction'](_0xbb2cab[_0x2f08ec]&&_0xbb2cab[_0x2f08ec]['then'])))return _0x187718['then']();
for(;
_0x2f08ec--;
)_0x10f62f(_0xbb2cab[_0x2f08ec],_0x531733(_0x2f08ec),_0x187718['reject']);
return _0x187718['promise']();

}
});
var _0x8afedb=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x2628cd['Deferred']['exceptionHook']=function(_0x592bb2,_0x54398e){
_0x5b2f6f['console']&&_0x5b2f6f['console']['warn']&&_0x592bb2&&_0x8afedb['test'](_0x592bb2['name'])&&_0x5b2f6f['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x592bb2['message'],_0x592bb2['stack'],_0x54398e);

},_0x2628cd['readyException']=function(_0x5f2325){
_0x5b2f6f['setTimeout'](function(){
throw _0x5f2325;

});

};
var _0x3e9b44=_0x2628cd['Deferred']();
_0x2628cd['fn']['ready']=function(_0x49189c){
return _0x3e9b44['then'](_0x49189c)['catch'](function(_0x8360dc){
_0x2628cd['readyException'](_0x8360dc);

}),this;

},_0x2628cd['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x13c247){
(!0x0===_0x13c247?--_0x2628cd['readyWait']:_0x2628cd['isReady'])||(_0x2628cd['isReady']=!0x0,!0x0!==_0x13c247&&0x0<--_0x2628cd['readyWait']||_0x3e9b44['resolveWith'](_0x20e6aa,[_0x2628cd]));

}
}),_0x2628cd['ready']['then']=_0x3e9b44['then'],'complete'===_0x20e6aa['readyState']||'loading'!==_0x20e6aa['readyState']&&!_0x20e6aa['documentElement']['doScroll']?_0x5b2f6f['setTimeout'](_0x2628cd['ready']):(_0x20e6aa['addEventListener']('DOMContentLoaded',_0x391984),_0x5b2f6f['addEventListener']('load',_0x391984));
var _0x39187b=function(_0x52010a,_0x3d64ce,_0x2ab39b,_0x44d321,_0x5650e0,_0x22c41d,_0x1bd39d){
var _0x35a737=0x0,_0x20f5ba=_0x52010a['length'],_0x44f09a=null==_0x2ab39b;
if('object'===_0x2628cd['type'](_0x2ab39b)){
for(_0x35a737 in(_0x5650e0=!0x0,_0x2ab39b))_0x39187b(_0x52010a,_0x3d64ce,_0x35a737,_0x2ab39b[_0x35a737],!0x0,_0x22c41d,_0x1bd39d);

}else{
if(void 0x0!==_0x44d321&&(_0x5650e0=!0x0,_0x2628cd['isFunction'](_0x44d321)||(_0x1bd39d=!0x0),_0x44f09a&&(_0x1bd39d?(_0x3d64ce['call'](_0x52010a,_0x44d321),_0x3d64ce=null):(_0x44f09a=_0x3d64ce,_0x3d64ce=function(_0x4dee58,_0x2bc8a0,_0x5a4b40){
return _0x44f09a['call'](_0x2628cd(_0x4dee58),_0x5a4b40);

})),_0x3d64ce)){
for(;
_0x35a737<_0x20f5ba;
_0x35a737++)_0x3d64ce(_0x52010a[_0x35a737],_0x2ab39b,_0x1bd39d?_0x44d321:_0x44d321['call'](_0x52010a[_0x35a737],_0x35a737,_0x3d64ce(_0x52010a[_0x35a737],_0x2ab39b)));

}
}return _0x5650e0?_0x52010a:_0x44f09a?_0x3d64ce['call'](_0x52010a):_0x20f5ba?_0x3d64ce(_0x52010a[0x0],_0x2ab39b):_0x22c41d;

},_0x374abb=function(_0x455c62){
return 0x1===_0x455c62['nodeType']||0x9===_0x455c62['nodeType']||!+_0x455c62['nodeType'];

};
_0x6f38f8['uid']=0x1,_0x6f38f8['prototype']={
'cache':function(_0x56e846){
var _0x3f05ba=_0x56e846[this['expando']];
return _0x3f05ba||(_0x3f05ba={

},_0x374abb(_0x56e846)&&(_0x56e846['nodeType']?_0x56e846[this['expando']]=_0x3f05ba:Object['defineProperty'](_0x56e846,this['expando'],{
'value':_0x3f05ba,'configurable':!0x0
}))),_0x3f05ba;

},'set':function(_0x2e2a96,_0x562abd,_0x769359){
var _0x137d21;
_0x2e2a96=this['cache'](_0x2e2a96);
if('string'==typeof _0x562abd)_0x2e2a96[_0x2628cd['camelCase'](_0x562abd)]=_0x769359;
else{
for(_0x137d21 in _0x562abd)_0x2e2a96[_0x2628cd['camelCase'](_0x137d21)]=_0x562abd[_0x137d21];

}return _0x2e2a96;

},'get':function(_0x2c7e54,_0x193605){
return void 0x0===_0x193605?this['cache'](_0x2c7e54):_0x2c7e54[this['expando']]&&_0x2c7e54[this['expando']][_0x2628cd['camelCase'](_0x193605)];

},'access':function(_0x44275a,_0x874429,_0x1bd19d){
return void 0x0===_0x874429||_0x874429&&'string'==typeof _0x874429&&void 0x0===_0x1bd19d?this['get'](_0x44275a,_0x874429):(this['set'](_0x44275a,_0x874429,_0x1bd19d),void 0x0!==_0x1bd19d?_0x1bd19d:_0x874429);

},'remove':function(_0x1bad87,_0x122a03){
var _0x27d521,_0x430043=_0x1bad87[this['expando']];
if(void 0x0!==_0x430043){
if(void 0x0!==_0x122a03){
Array['isArray'](_0x122a03)?_0x122a03=_0x122a03['map'](_0x2628cd['camelCase']):(_0x122a03=_0x2628cd['camelCase'](_0x122a03),_0x122a03=_0x122a03 in _0x430043?[_0x122a03]:_0x122a03['match'](_0x400145)||[]);
for(_0x27d521=_0x122a03['length'];
_0x27d521--;
)delete _0x430043[_0x122a03[_0x27d521]];

}(void 0x0===_0x122a03||_0x2628cd['isEmptyObject'](_0x430043))&&(_0x1bad87['nodeType']?_0x1bad87[this['expando']]=void 0x0:delete _0x1bad87[this['expando']]);

}
},'hasData':function(_0x9c3095){
return _0x9c3095=_0x9c3095[this['expando']],void 0x0!==_0x9c3095&&!_0x2628cd['isEmptyObject'](_0x9c3095);

}
};
var _0x3d0cfb=new _0x6f38f8(),_0xef8267=new _0x6f38f8(),_0x3ae7da=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x4122ba=/[A-Z]/g;
_0x2628cd['extend']({
'hasData':function(_0x333729){
return _0xef8267['hasData'](_0x333729)||_0x3d0cfb['hasData'](_0x333729);

},'data':function(_0x280547,_0x3ffa9b,_0x578cc4){
return _0xef8267['access'](_0x280547,_0x3ffa9b,_0x578cc4);

},'removeData':function(_0x30369c,_0x37f6dd){
_0xef8267['remove'](_0x30369c,_0x37f6dd);

},'_data':function(_0x399f16,_0x19ca15,_0x2b0fc7){
return _0x3d0cfb['access'](_0x399f16,_0x19ca15,_0x2b0fc7);

},'_removeData':function(_0x231f6a,_0x19d8b5){
_0x3d0cfb['remove'](_0x231f6a,_0x19d8b5);

}
}),_0x2628cd['fn']['extend']({
'data':function(_0x27e141,_0x1b6e83){
var _0x36089d,_0x10b24a,_0xcb375f,_0x1043d3=this[0x0],_0x53fc5a=_0x1043d3&&_0x1043d3['attributes'];
if(void 0x0===_0x27e141){
if(this['length']&&(_0xcb375f=_0xef8267['get'](_0x1043d3),0x1===_0x1043d3['nodeType']&&!_0x3d0cfb['get'](_0x1043d3,'hasDataAttrs'))){
for(_0x36089d=_0x53fc5a['length'];
_0x36089d--;
)_0x53fc5a[_0x36089d]&&(_0x10b24a=_0x53fc5a[_0x36089d]['name'],0x0===_0x10b24a['indexOf']('data-')&&(_0x10b24a=_0x2628cd['camelCase'](_0x10b24a['slice'](0x5)),_0x5d618d(_0x1043d3,_0x10b24a,_0xcb375f[_0x10b24a])));
_0x3d0cfb['set'](_0x1043d3,'hasDataAttrs',!0x0);

}return _0xcb375f;

}return'object'==typeof _0x27e141?this['each'](function(){
_0xef8267['set'](this,_0x27e141);

}):_0x39187b(this,function(_0x1ea0a1){
var _0x174f4a;
if(_0x1043d3&&void 0x0===_0x1ea0a1){
if((_0x174f4a=_0xef8267['get'](_0x1043d3,_0x27e141),void 0x0!==_0x174f4a)||(_0x174f4a=_0x5d618d(_0x1043d3,_0x27e141),void 0x0!==_0x174f4a))return _0x174f4a;

}else this['each'](function(){
_0xef8267['set'](this,_0x27e141,_0x1ea0a1);

});

},null,_0x1b6e83,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x557a94){
return this['each'](function(){
_0xef8267['remove'](this,_0x557a94);

});

}
}),_0x2628cd['extend']({
'queue':function(_0x22168e,_0x4f51f6,_0x1093ed){
var _0x40a86a;
if(_0x22168e)return _0x4f51f6=(_0x4f51f6||'fx')+'queue',_0x40a86a=_0x3d0cfb['get'](_0x22168e,_0x4f51f6),_0x1093ed&&(!_0x40a86a||Array['isArray'](_0x1093ed)?_0x40a86a=_0x3d0cfb['access'](_0x22168e,_0x4f51f6,_0x2628cd['makeArray'](_0x1093ed)):_0x40a86a['push'](_0x1093ed)),_0x40a86a||[];

},'dequeue':function(_0x386b1d,_0x14a721){
_0x14a721=_0x14a721||'fx';
var _0x39444e=_0x2628cd['queue'](_0x386b1d,_0x14a721),_0x4fff8e=_0x39444e['length'],_0x16ad38=_0x39444e['shift'](),_0x564cec=_0x2628cd['_queueHooks'](_0x386b1d,_0x14a721),_0x4a4542=function(){
_0x2628cd['dequeue'](_0x386b1d,_0x14a721);

};
'inprogress'===_0x16ad38&&(_0x16ad38=_0x39444e['shift'](),_0x4fff8e--),_0x16ad38&&('fx'===_0x14a721&&_0x39444e['unshift']('inprogress'),delete _0x564cec['stop'],_0x16ad38['call'](_0x386b1d,_0x4a4542,_0x564cec)),!_0x4fff8e&&_0x564cec&&_0x564cec['empty']['fire']();

},'_queueHooks':function(_0x44cd6f,_0x15dc10){
var _0x1379e3=_0x15dc10+'queueHooks';
return _0x3d0cfb['get'](_0x44cd6f,_0x1379e3)||_0x3d0cfb['access'](_0x44cd6f,_0x1379e3,{
'empty':_0x2628cd['Callbacks']('once\x20memory')['add'](function(){
_0x3d0cfb['remove'](_0x44cd6f,[_0x15dc10+'queue',_0x1379e3]);

})
});

}
}),_0x2628cd['fn']['extend']({
'queue':function(_0x35e0e5,_0x571821){
var _0x431444=0x2;
return'string'!=typeof _0x35e0e5&&(_0x571821=_0x35e0e5,_0x35e0e5='fx',_0x431444--),arguments['length']<_0x431444?_0x2628cd['queue'](this[0x0],_0x35e0e5):void 0x0===_0x571821?this:this['each'](function(){
var _0x4a0a82=_0x2628cd['queue'](this,_0x35e0e5,_0x571821);
_0x2628cd['_queueHooks'](this,_0x35e0e5),'fx'===_0x35e0e5&&'inprogress'!==_0x4a0a82[0x0]&&_0x2628cd['dequeue'](this,_0x35e0e5);

});

},'dequeue':function(_0x19a797){
return this['each'](function(){
_0x2628cd['dequeue'](this,_0x19a797);

});

},'clearQueue':function(_0x4096d4){
return this['queue'](_0x4096d4||'fx',[]);

},'promise':function(_0x487959,_0x5015fd){
var _0x1d4b4f,_0x4dfcfc=0x1,_0x541c7c=_0x2628cd['Deferred'](),_0x1c3685=this,_0x4da13b=this['length'],_0x3bb067=function(){
--_0x4dfcfc||_0x541c7c['resolveWith'](_0x1c3685,[_0x1c3685]);

};
'string'!=typeof _0x487959&&(_0x5015fd=_0x487959,_0x487959=void 0x0);
for(_0x487959=_0x487959||'fx';
_0x4da13b--;
)(_0x1d4b4f=_0x3d0cfb['get'](_0x1c3685[_0x4da13b],_0x487959+'queueHooks'))&&_0x1d4b4f['empty']&&(_0x4dfcfc++,_0x1d4b4f['empty']['add'](_0x3bb067));
return _0x3bb067(),_0x541c7c['promise'](_0x5015fd);

}
});
var _0x4284c7=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x27dfcd=RegExp('^(?:([+-])=|)('+_0x4284c7+')([a-z%]*)$','i'),_0x485044=['Top','Right','Bottom','Left'],_0x6cf1e0=function(_0x48ac44,_0x52673b){
return _0x48ac44=_0x52673b||_0x48ac44,'none'===_0x48ac44['style']['display']||''===_0x48ac44['style']['display']&&_0x2628cd['contains'](_0x48ac44['ownerDocument'],_0x48ac44)&&'none'===_0x2628cd['css'](_0x48ac44,'display');

},_0x1e6085=function(_0x11e14a,_0x218b2a,_0x1d369c,_0x2fd091){
var _0x376e1a,_0x236680={

};
for(_0x376e1a in _0x218b2a)_0x236680[_0x376e1a]=_0x11e14a['style'][_0x376e1a],_0x11e14a['style'][_0x376e1a]=_0x218b2a[_0x376e1a];
_0x1d369c=_0x1d369c['apply'](_0x11e14a,_0x2fd091||[]);
for(_0x376e1a in _0x218b2a)_0x11e14a['style'][_0x376e1a]=_0x236680[_0x376e1a];
return _0x1d369c;

},_0x275557={

};
_0x2628cd['fn']['extend']({
'show':function(){
return _0x941bbc(this,!0x0);

},'hide':function(){
return _0x941bbc(this);

},'toggle':function(_0xf9a9dd){
return'boolean'==typeof _0xf9a9dd?_0xf9a9dd?this['show']():this['hide']():this['each'](function(){
_0x6cf1e0(this)?_0x2628cd(this)['show']():_0x2628cd(this)['hide']();

});

}
});
var _0x2ea640=/^(?:checkbox|radio)$/i,_0x427957=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x4c7e9e=/^$|\/(?:java|ecma)script/i,_0x180afc={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x180afc['optgroup']=_0x180afc['option'],_0x180afc['tbody']=_0x180afc['tfoot']=_0x180afc['colgroup']=_0x180afc['caption']=_0x180afc['thead'],_0x180afc['th']=_0x180afc['td'];
var _0x1e965e=/<|&#?\w+;
/,_0xef6731=_0x20e6aa['createDocumentFragment']()['appendChild'](_0x20e6aa['createElement']('div')),_0x4fda02=_0x20e6aa['createElement']('input');
_0x4fda02['setAttribute']('type','radio'),_0x4fda02['setAttribute']('checked','checked'),_0x4fda02['setAttribute']('name','t'),_0xef6731['appendChild'](_0x4fda02),_0x3c9e57['checkClone']=_0xef6731['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0xef6731['innerHTML']='<textarea>x</textarea>',_0x3c9e57['noCloneChecked']=!!_0xef6731['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x40af24=_0x20e6aa['documentElement'],_0x18f0c4=/^key/,_0x557248=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x249dc4=/^([^.]*)(?:\.(.+)|)/;
_0x2628cd['event']={
'global':{

},'add':function(_0x1bcf97,_0x1d4da9,_0x3d6e1d,_0x6a1dfd,_0x7c1093){
var _0xedd0d1,_0x12ed47,_0x487fc1,_0x5157ec,_0x2edad1,_0x3086f0,_0x3ab29f,_0x25b9c9,_0x52dd82,_0x5df408;
if(_0x2edad1=_0x3d0cfb['get'](_0x1bcf97)){
_0x3d6e1d['handler']&&(_0xedd0d1=_0x3d6e1d,_0x3d6e1d=_0xedd0d1['handler'],_0x7c1093=_0xedd0d1['selector']),_0x7c1093&&_0x2628cd['find']['matchesSelector'](_0x40af24,_0x7c1093),_0x3d6e1d['guid']||(_0x3d6e1d['guid']=_0x2628cd['guid']++),(_0x5157ec=_0x2edad1['events'])||(_0x5157ec=_0x2edad1['events']={

}),(_0x12ed47=_0x2edad1['handle'])||(_0x12ed47=_0x2edad1['handle']=function(_0x3674ca){
return'undefined'!=typeof _0x2628cd&&_0x2628cd['event']['triggered']!==_0x3674ca['type']?_0x2628cd['event']['dispatch']['apply'](_0x1bcf97,arguments):void 0x0;

}),_0x1d4da9=(_0x1d4da9||'')['match'](_0x400145)||[''];
for(_0x2edad1=_0x1d4da9['length'];
_0x2edad1--;
)_0x487fc1=_0x249dc4['exec'](_0x1d4da9[_0x2edad1])||[],_0x52dd82=_0x5df408=_0x487fc1[0x1],_0x487fc1=(_0x487fc1[0x2]||'')['split']('.')['sort'](),_0x52dd82&&(_0x3ab29f=_0x2628cd['event']['special'][_0x52dd82]||{

},_0x52dd82=(_0x7c1093?_0x3ab29f['delegateType']:_0x3ab29f['bindType'])||_0x52dd82,_0x3ab29f=_0x2628cd['event']['special'][_0x52dd82]||{

},_0x3086f0=_0x2628cd['extend']({
'type':_0x52dd82,'origType':_0x5df408,'data':_0x6a1dfd,'handler':_0x3d6e1d,'guid':_0x3d6e1d['guid'],'selector':_0x7c1093,'needsContext':_0x7c1093&&_0x2628cd['expr']['match']['needsContext']['test'](_0x7c1093),'namespace':_0x487fc1['join']('.')
},_0xedd0d1),(_0x25b9c9=_0x5157ec[_0x52dd82])||(_0x25b9c9=_0x5157ec[_0x52dd82]=[],_0x25b9c9['delegateCount']=0x0,_0x3ab29f['setup']&&!0x1!==_0x3ab29f['setup']['call'](_0x1bcf97,_0x6a1dfd,_0x487fc1,_0x12ed47)||_0x1bcf97['addEventListener']&&_0x1bcf97['addEventListener'](_0x52dd82,_0x12ed47)),_0x3ab29f['add']&&(_0x3ab29f['add']['call'](_0x1bcf97,_0x3086f0),_0x3086f0['handler']['guid']||(_0x3086f0['handler']['guid']=_0x3d6e1d['guid'])),_0x7c1093?_0x25b9c9['splice'](_0x25b9c9['delegateCount']++,0x0,_0x3086f0):_0x25b9c9['push'](_0x3086f0),_0x2628cd['event']['global'][_0x52dd82]=!0x0);

}
},'remove':function(_0x4f820a,_0xbe42e5,_0x329147,_0x2f6ac0,_0x1d0530){
var _0x522c13,_0x20c18d,_0x4a3ba1,_0x3571e2,_0x2cab98,_0x4c186f,_0x21b67e,_0x196040,_0xf972cb,_0xb68f39,_0xf37e7a,_0x2dc2b0=_0x3d0cfb['hasData'](_0x4f820a)&&_0x3d0cfb['get'](_0x4f820a);
if(_0x2dc2b0&&(_0x3571e2=_0x2dc2b0['events'])){
_0xbe42e5=(_0xbe42e5||'')['match'](_0x400145)||[''];
for(_0x2cab98=_0xbe42e5['length'];
_0x2cab98--;
)if(_0x4a3ba1=_0x249dc4['exec'](_0xbe42e5[_0x2cab98])||[],_0xf972cb=_0xf37e7a=_0x4a3ba1[0x1],_0xb68f39=(_0x4a3ba1[0x2]||'')['split']('.')['sort'](),_0xf972cb){
_0x21b67e=_0x2628cd['event']['special'][_0xf972cb]||{

},_0xf972cb=(_0x2f6ac0?_0x21b67e['delegateType']:_0x21b67e['bindType'])||_0xf972cb,_0x196040=_0x3571e2[_0xf972cb]||[],_0x4a3ba1=_0x4a3ba1[0x2]&&RegExp('(^|\x5c.)'+_0xb68f39['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x20c18d=_0x522c13=_0x196040['length'];
_0x522c13--;
)_0x4c186f=_0x196040[_0x522c13],!_0x1d0530&&_0xf37e7a!==_0x4c186f['origType']||_0x329147&&_0x329147['guid']!==_0x4c186f['guid']||_0x4a3ba1&&!_0x4a3ba1['test'](_0x4c186f['namespace'])||_0x2f6ac0&&_0x2f6ac0!==_0x4c186f['selector']&&('**'!==_0x2f6ac0||!_0x4c186f['selector'])||(_0x196040['splice'](_0x522c13,0x1),_0x4c186f['selector']&&_0x196040['delegateCount']--,_0x21b67e['remove']&&_0x21b67e['remove']['call'](_0x4f820a,_0x4c186f));
_0x20c18d&&!_0x196040['length']&&(_0x21b67e['teardown']&&!0x1!==_0x21b67e['teardown']['call'](_0x4f820a,_0xb68f39,_0x2dc2b0['handle'])||_0x2628cd['removeEvent'](_0x4f820a,_0xf972cb,_0x2dc2b0['handle']),delete _0x3571e2[_0xf972cb]);

}else{
for(_0xf972cb in _0x3571e2)_0x2628cd['event']['remove'](_0x4f820a,_0xf972cb+_0xbe42e5[_0x2cab98],_0x329147,_0x2f6ac0,!0x0);

}_0x2628cd['isEmptyObject'](_0x3571e2)&&_0x3d0cfb['remove'](_0x4f820a,'handle\x20events');

}
},'dispatch':function(_0x1232cb){
var _0x75b9ff=_0x2628cd['event']['fix'](_0x1232cb),_0x157cdf,_0x333997,_0x12398a,_0x35130b,_0x4aa52a,_0x1d16a5,_0x2d5a3a=Array(arguments['length']);
_0x333997=(_0x3d0cfb['get'](this,'events')||{

})[_0x75b9ff['type']]||[];
var _0x118de7=_0x2628cd['event']['special'][_0x75b9ff['type']]||{

};
_0x2d5a3a[0x0]=_0x75b9ff;
for(_0x157cdf=0x1;
_0x157cdf<arguments['length'];
_0x157cdf++)_0x2d5a3a[_0x157cdf]=arguments[_0x157cdf];
if(_0x75b9ff['delegateTarget']=this,!_0x118de7['preDispatch']||!0x1!==_0x118de7['preDispatch']['call'](this,_0x75b9ff)){
_0x1d16a5=_0x2628cd['event']['handlers']['call'](this,_0x75b9ff,_0x333997);
for(_0x157cdf=0x0;
(_0x35130b=_0x1d16a5[_0x157cdf++])&&!_0x75b9ff['isPropagationStopped']();
){
_0x75b9ff['currentTarget']=_0x35130b['elem'];
for(_0x333997=0x0;
(_0x4aa52a=_0x35130b['handlers'][_0x333997++])&&!_0x75b9ff['isImmediatePropagationStopped']();
)_0x75b9ff['rnamespace']&&!_0x75b9ff['rnamespace']['test'](_0x4aa52a['namespace'])||(_0x75b9ff['handleObj']=_0x4aa52a,_0x75b9ff['data']=_0x4aa52a['data'],_0x12398a=((_0x2628cd['event']['special'][_0x4aa52a['origType']]||{

})['handle']||_0x4aa52a['handler'])['apply'](_0x35130b['elem'],_0x2d5a3a),void 0x0!==_0x12398a&&!0x1===(_0x75b9ff['result']=_0x12398a)&&(_0x75b9ff['preventDefault'](),_0x75b9ff['stopPropagation']()));

}return _0x118de7['postDispatch']&&_0x118de7['postDispatch']['call'](this,_0x75b9ff),_0x75b9ff['result'];

}
},'handlers':function(_0x5d5d77,_0x50dba9){
var _0x15315b,_0x4ee9a0,_0x215e1a,_0x3e7808,_0x3dd90c,_0x26d351=[],_0x1cf06f=_0x50dba9['delegateCount'],_0xab9460=_0x5d5d77['target'];
if(_0x1cf06f&&_0xab9460['nodeType']&&!('click'===_0x5d5d77['type']&&0x1<=_0x5d5d77['button'])){
for(;
_0xab9460!==this;
_0xab9460=_0xab9460['parentNode']||this)if(0x1===_0xab9460['nodeType']&&('click'!==_0x5d5d77['type']||!0x0!==_0xab9460['disabled'])){
_0x3e7808=[],_0x3dd90c={

};
for(_0x15315b=0x0;
_0x15315b<_0x1cf06f;
_0x15315b++)_0x4ee9a0=_0x50dba9[_0x15315b],_0x215e1a=_0x4ee9a0['selector']+'\x20',void 0x0===_0x3dd90c[_0x215e1a]&&(_0x3dd90c[_0x215e1a]=_0x4ee9a0['needsContext']?-0x1<_0x2628cd(_0x215e1a,this)['index'](_0xab9460):_0x2628cd['find'](_0x215e1a,this,null,[_0xab9460])['length']),_0x3dd90c[_0x215e1a]&&_0x3e7808['push'](_0x4ee9a0);
_0x3e7808['length']&&_0x26d351['push']({
'elem':_0xab9460,'handlers':_0x3e7808
});

}
}return _0xab9460=this,_0x1cf06f<_0x50dba9['length']&&_0x26d351['push']({
'elem':_0xab9460,'handlers':_0x50dba9['slice'](_0x1cf06f)
}),_0x26d351;

},'addProp':function(_0x5d3a5d,_0xba07cb){
Object['defineProperty'](_0x2628cd['Event']['prototype'],_0x5d3a5d,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x2628cd['isFunction'](_0xba07cb)?function(){
if(this['originalEvent'])return _0xba07cb(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x5d3a5d];

},'set':function(_0x92ac4a){
Object['defineProperty'](this,_0x5d3a5d,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x92ac4a
});

}
});

},'fix':function(_0x2e89e6){
return _0x2e89e6[_0x2628cd['expando']]?_0x2e89e6:new _0x2628cd['Event'](_0x2e89e6);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x1e3702()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x1e3702()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x449c7d(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x294ad2){
return _0x449c7d(_0x294ad2['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x45e583){
void 0x0!==_0x45e583['result']&&_0x45e583['originalEvent']&&(_0x45e583['originalEvent']['returnValue']=_0x45e583['result']);

}
}
}
},_0x2628cd['removeEvent']=function(_0x15ee0f,_0x3a7ba3,_0x3294ff){
_0x15ee0f['removeEventListener']&&_0x15ee0f['removeEventListener'](_0x3a7ba3,_0x3294ff);

},_0x2628cd['Event']=function(_0x120ea2,_0x12d6cb){
return this instanceof _0x2628cd['Event']?(_0x120ea2&&_0x120ea2['type']?(this['originalEvent']=_0x120ea2,this['type']=_0x120ea2['type'],this['isDefaultPrevented']=_0x120ea2['defaultPrevented']||void 0x0===_0x120ea2['defaultPrevented']&&!0x1===_0x120ea2['returnValue']?_0x74646c:_0x4ea947,this['target']=_0x120ea2['target']&&0x3===_0x120ea2['target']['nodeType']?_0x120ea2['target']['parentNode']:_0x120ea2['target'],this['currentTarget']=_0x120ea2['currentTarget'],this['relatedTarget']=_0x120ea2['relatedTarget']):this['type']=_0x120ea2,_0x12d6cb&&_0x2628cd['extend'](this,_0x12d6cb),this['timeStamp']=_0x120ea2&&_0x120ea2['timeStamp']||_0x2628cd['now'](),void(this[_0x2628cd['expando']]=!0x0)):new _0x2628cd['Event'](_0x120ea2,_0x12d6cb);

},_0x2628cd['Event']['prototype']={
'constructor':_0x2628cd['Event'],'isDefaultPrevented':_0x4ea947,'isPropagationStopped':_0x4ea947,'isImmediatePropagationStopped':_0x4ea947,'isSimulated':!0x1,'preventDefault':function(){
var _0x4815ba=this['originalEvent'];
this['isDefaultPrevented']=_0x74646c,_0x4815ba&&!this['isSimulated']&&_0x4815ba['preventDefault']();

},'stopPropagation':function(){
var _0x1a26c7=this['originalEvent'];
this['isPropagationStopped']=_0x74646c,_0x1a26c7&&!this['isSimulated']&&_0x1a26c7['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x3d976a=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x74646c,_0x3d976a&&!this['isSimulated']&&_0x3d976a['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x2628cd['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x2e90d5){
var _0x66b469=_0x2e90d5['button'];
return null==_0x2e90d5['which']&&_0x18f0c4['test'](_0x2e90d5['type'])?null!=_0x2e90d5['charCode']?_0x2e90d5['charCode']:_0x2e90d5['keyCode']:!_0x2e90d5['which']&&void 0x0!==_0x66b469&&_0x557248['test'](_0x2e90d5['type'])?0x1&_0x66b469?0x1:0x2&_0x66b469?0x3:0x4&_0x66b469?0x2:0x0:_0x2e90d5['which'];

}
},_0x2628cd['event']['addProp']),_0x2628cd['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x2b1ed5,_0x5f36d0){
_0x2628cd['event']['special'][_0x2b1ed5]={
'delegateType':_0x5f36d0,'bindType':_0x5f36d0,'handle':function(_0x80c4e0){
var _0x27254f,_0xd64453=_0x80c4e0['relatedTarget'],_0x4ab0c9=_0x80c4e0['handleObj'];
return _0xd64453&&(_0xd64453===this||_0x2628cd['contains'](this,_0xd64453))||(_0x80c4e0['type']=_0x4ab0c9['origType'],_0x27254f=_0x4ab0c9['handler']['apply'](this,arguments),_0x80c4e0['type']=_0x5f36d0),_0x27254f;

}
};

}),_0x2628cd['fn']['extend']({
'on':function(_0x30eac6,_0x3e17a8,_0x26989f,_0x563d3c){
return _0x5edd50(this,_0x30eac6,_0x3e17a8,_0x26989f,_0x563d3c);

},'one':function(_0x5c505f,_0x2084e9,_0x47ec6e,_0x5ca85c){
return _0x5edd50(this,_0x5c505f,_0x2084e9,_0x47ec6e,_0x5ca85c,0x1);

},'off':function(_0x50d0c8,_0x3ace66,_0x42efed){
var _0x4b06b1,_0x5f28a1;
if(_0x50d0c8&&_0x50d0c8['preventDefault']&&_0x50d0c8['handleObj'])return _0x4b06b1=_0x50d0c8['handleObj'],_0x2628cd(_0x50d0c8['delegateTarget'])['off'](_0x4b06b1['namespace']?_0x4b06b1['origType']+'.'+_0x4b06b1['namespace']:_0x4b06b1['origType'],_0x4b06b1['selector'],_0x4b06b1['handler']),this;
if('object'==typeof _0x50d0c8){
for(_0x5f28a1 in _0x50d0c8)this['off'](_0x5f28a1,_0x3ace66,_0x50d0c8[_0x5f28a1]);
return this;

}return!0x1!==_0x3ace66&&'function'!=typeof _0x3ace66||(_0x42efed=_0x3ace66,_0x3ace66=void 0x0),!0x1===_0x42efed&&(_0x42efed=_0x4ea947),this['each'](function(){
_0x2628cd['event']['remove'](this,_0x50d0c8,_0x42efed,_0x3ace66);

});

}
});
var _0x3c3e85=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x4e2939=/<script|<style|<link/i,_0x2eef5c=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x38194b=/^true\/(.*)/,_0x43290e=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x2628cd['extend']({
'htmlPrefilter':function(_0x4b04b6){
return _0x4b04b6['replace'](_0x3c3e85,'<$1></$2>');

},'clone':function(_0x49934d,_0x314896,_0x8d9b56){
var _0x3f4be4,_0x38722b,_0x119e42,_0x3d43ca,_0x4ae92d=_0x49934d['cloneNode'](!0x0),_0x11461d=_0x2628cd['contains'](_0x49934d['ownerDocument'],_0x49934d);
if(!_0x3c9e57['noCloneChecked']&&!(0x1!==_0x49934d['nodeType']&&0xb!==_0x49934d['nodeType']||_0x2628cd['isXMLDoc'](_0x49934d))){
_0x3d43ca=_0x510cb0(_0x4ae92d),_0x119e42=_0x510cb0(_0x49934d),_0x3f4be4=0x0;
for(_0x38722b=_0x119e42['length'];
_0x3f4be4<_0x38722b;
_0x3f4be4++){
var _0x57952e=_0x119e42[_0x3f4be4],_0x2b17a=_0x3d43ca[_0x3f4be4],_0xc3a9f3=_0x2b17a['nodeName']['toLowerCase']();
'input'===_0xc3a9f3&&_0x2ea640['test'](_0x57952e['type'])?_0x2b17a['checked']=_0x57952e['checked']:'input'!==_0xc3a9f3&&'textarea'!==_0xc3a9f3||(_0x2b17a['defaultValue']=_0x57952e['defaultValue']);

}
}if(_0x314896){
if(_0x8d9b56){
_0x119e42=_0x119e42||_0x510cb0(_0x49934d),_0x3d43ca=_0x3d43ca||_0x510cb0(_0x4ae92d),_0x3f4be4=0x0;
for(_0x38722b=_0x119e42['length'];
_0x3f4be4<_0x38722b;
_0x3f4be4++)_0x36eea7(_0x119e42[_0x3f4be4],_0x3d43ca[_0x3f4be4]);

}else _0x36eea7(_0x49934d,_0x4ae92d);

}return _0x3d43ca=_0x510cb0(_0x4ae92d,'script'),0x0<_0x3d43ca['length']&&_0x209b97(_0x3d43ca,!_0x11461d&&_0x510cb0(_0x49934d,'script')),_0x4ae92d;

},'cleanData':function(_0x1a3bff){
for(var _0x338f94,_0x25bc53,_0xc4fd37,_0x284d81=_0x2628cd['event']['special'],_0x4ed6ff=0x0;
void 0x0!==(_0x25bc53=_0x1a3bff[_0x4ed6ff]);
_0x4ed6ff++)if(_0x374abb(_0x25bc53)){
if(_0x338f94=_0x25bc53[_0x3d0cfb['expando']]){
if(_0x338f94['events']){
for(_0xc4fd37 in _0x338f94['events'])_0x284d81[_0xc4fd37]?_0x2628cd['event']['remove'](_0x25bc53,_0xc4fd37):_0x2628cd['removeEvent'](_0x25bc53,_0xc4fd37,_0x338f94['handle']);

}_0x25bc53[_0x3d0cfb['expando']]=void 0x0;

}_0x25bc53[_0xef8267['expando']]&&(_0x25bc53[_0xef8267['expando']]=void 0x0);

}
}
}),_0x2628cd['fn']['extend']({
'detach':function(_0x3fdd56){
return _0x55607b(this,_0x3fdd56,!0x0);

},'remove':function(_0x4ad58a){
return _0x55607b(this,_0x4ad58a);

},'text':function(_0x237cb4){
return _0x39187b(this,function(_0x325952){
return void 0x0===_0x325952?_0x2628cd['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x325952);

});

},null,_0x237cb4,arguments['length']);

},'append':function(){
return _0xf876a9(this,arguments,function(_0x48c641){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x1176f3(this,_0x48c641)['appendChild'](_0x48c641);

});

},'prepend':function(){
return _0xf876a9(this,arguments,function(_0x30cba8){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x1181fc=_0x1176f3(this,_0x30cba8);
_0x1181fc['insertBefore'](_0x30cba8,_0x1181fc['firstChild']);

}
});

},'before':function(){
return _0xf876a9(this,arguments,function(_0x2fe7d1){
this['parentNode']&&this['parentNode']['insertBefore'](_0x2fe7d1,this);

});

},'after':function(){
return _0xf876a9(this,arguments,function(_0x23ce42){
this['parentNode']&&this['parentNode']['insertBefore'](_0x23ce42,this['nextSibling']);

});

},'empty':function(){
for(var _0x340ef4,_0x51ccf4=0x0;
null!=(_0x340ef4=this[_0x51ccf4]);
_0x51ccf4++)0x1===_0x340ef4['nodeType']&&(_0x2628cd['cleanData'](_0x510cb0(_0x340ef4,!0x1)),_0x340ef4['textContent']='');
return this;

},'clone':function(_0x4e3a64,_0x5ee4ce){
return _0x4e3a64=null!=_0x4e3a64&&_0x4e3a64,_0x5ee4ce=null==_0x5ee4ce?_0x4e3a64:_0x5ee4ce,this['map'](function(){
return _0x2628cd['clone'](this,_0x4e3a64,_0x5ee4ce);

});

},'html':function(_0x4e30b2){
return _0x39187b(this,function(_0x164f81){
var _0x1e63d9=this[0x0]||{

},_0x82219e=0x0,_0x701e8d=this['length'];
if(void 0x0===_0x164f81&&0x1===_0x1e63d9['nodeType'])return _0x1e63d9['innerHTML'];
if('string'==typeof _0x164f81&&!_0x4e2939['test'](_0x164f81)&&!_0x180afc[(_0x427957['exec'](_0x164f81)||['',''])[0x1]['toLowerCase']()]){
_0x164f81=_0x2628cd['htmlPrefilter'](_0x164f81);
try{
for(;
_0x82219e<_0x701e8d;
_0x82219e++)_0x1e63d9=this[_0x82219e]||{

},0x1===_0x1e63d9['nodeType']&&(_0x2628cd['cleanData'](_0x510cb0(_0x1e63d9,!0x1)),_0x1e63d9['innerHTML']=_0x164f81);
_0x1e63d9=0x0;

}catch(_0x492bde){

}
}_0x1e63d9&&this['empty']()['append'](_0x164f81);

},null,_0x4e30b2,arguments['length']);

},'replaceWith':function(){
var _0x34f0e3=[];
return _0xf876a9(this,arguments,function(_0x497d0a){
var _0x457cfa=this['parentNode'];
0x0>_0x2628cd['inArray'](this,_0x34f0e3)&&(_0x2628cd['cleanData'](_0x510cb0(this)),_0x457cfa&&_0x457cfa['replaceChild'](_0x497d0a,this));

},_0x34f0e3);

}
}),_0x2628cd['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x24b86c,_0x2598df){
_0x2628cd['fn'][_0x24b86c]=function(_0x58c7b2){
for(var _0x218b68=[],_0x2e2d8d=_0x2628cd(_0x58c7b2),_0x3dd4b0=_0x2e2d8d['length']-0x1,_0x496bea=0x0;
_0x496bea<=_0x3dd4b0;
_0x496bea++)_0x58c7b2=_0x496bea===_0x3dd4b0?this:this['clone'](!0x0),_0x2628cd(_0x2e2d8d[_0x496bea])[_0x2598df](_0x58c7b2),_0x272637['apply'](_0x218b68,_0x58c7b2['get']());
return this['pushStack'](_0x218b68);

};

});
var _0x33aafe=/^margin/,_0x41754f=RegExp('^('+_0x4284c7+')(?!px)[a-z%]+$','i'),_0x1b013f=function(_0x3bb54d){
var _0x5e1317=_0x3bb54d['ownerDocument']['defaultView'];
return _0x5e1317&&_0x5e1317['opener']||(_0x5e1317=_0x5b2f6f),_0x5e1317['getComputedStyle'](_0x3bb54d);

},_0x2947fa=function(){
if(_0x20522d){
_0x20522d['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x20522d['innerHTML']='',_0x40af24['appendChild'](_0xd1f240);
var _0x5483b1=_0x5b2f6f['getComputedStyle'](_0x20522d);
_0x396dc7='1%'!==_0x5483b1['top'],_0x170efa='2px'===_0x5483b1['marginLeft'],_0x10388c='4px'===_0x5483b1['width'],_0x20522d['style']['marginRight']='50%',_0x137906='4px'===_0x5483b1['marginRight'],_0x40af24['removeChild'](_0xd1f240),_0x20522d=null;

}
},_0x396dc7,_0x10388c,_0x137906,_0x170efa,_0xd1f240=_0x20e6aa['createElement']('div'),_0x20522d=_0x20e6aa['createElement']('div');
_0x20522d['style']&&(_0x20522d['style']['backgroundClip']='content-box',_0x20522d['cloneNode'](!0x0)['style']['backgroundClip']='',_0x3c9e57['clearCloneStyle']='content-box'===_0x20522d['style']['backgroundClip'],_0xd1f240['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0xd1f240['appendChild'](_0x20522d),_0x2628cd['extend'](_0x3c9e57,{
'pixelPosition':function(){
return _0x2947fa(),_0x396dc7;

},'boxSizingReliable':function(){
return _0x2947fa(),_0x10388c;

},'pixelMarginRight':function(){
return _0x2947fa(),_0x137906;

},'reliableMarginLeft':function(){
return _0x2947fa(),_0x170efa;

}
})),!0x0;
var _0x4a2d73=/^(none|table(?!-c[ea]).+)/,_0x5bbb55=/^--/,_0x5acbd9={
'position':'absolute','visibility':'hidden','display':'block'
},_0x45e0dd={
'letterSpacing':'0','fontWeight':'400'
},_0x4a5e6=['Webkit','Moz','ms'],_0x505753=_0x20e6aa['createElement']('div')['style'];
_0x2628cd['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x3b246e,_0x5c92f6){
if(_0x5c92f6){
var _0x3378d0=_0x20b1c5(_0x3b246e,'opacity');
return''===_0x3378d0?'1':_0x3378d0;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x128d29,_0x517247,_0x1f58fd,_0x2d9df2){
if(_0x128d29&&0x3!==_0x128d29['nodeType']&&0x8!==_0x128d29['nodeType']&&_0x128d29['style']){
var _0x28f1db,_0x283e80,_0x5947e3,_0x51fcb9=_0x2628cd['camelCase'](_0x517247),_0x32e6d4=_0x5bbb55['test'](_0x517247),_0x49a217=_0x128d29['style'];
return _0x32e6d4||(_0x517247=_0x24c658(_0x51fcb9)),_0x5947e3=_0x2628cd['cssHooks'][_0x517247]||_0x2628cd['cssHooks'][_0x51fcb9],void 0x0===_0x1f58fd?_0x5947e3&&'get'in _0x5947e3&&void 0x0!==(_0x28f1db=_0x5947e3['get'](_0x128d29,!0x1,_0x2d9df2))?_0x28f1db:_0x49a217[_0x517247]:(_0x283e80=typeof _0x1f58fd,'string'===_0x283e80&&(_0x28f1db=_0x27dfcd['exec'](_0x1f58fd))&&_0x28f1db[0x1]&&(_0x1f58fd=_0x56c289(_0x128d29,_0x517247,_0x28f1db),_0x283e80='number'),null!=_0x1f58fd&&_0x1f58fd===_0x1f58fd&&('number'===_0x283e80&&(_0x1f58fd+=_0x28f1db&&_0x28f1db[0x3]||(_0x2628cd['cssNumber'][_0x51fcb9]?'':'px')),_0x3c9e57['clearCloneStyle']||''!==_0x1f58fd||0x0!==_0x517247['indexOf']('background')||(_0x49a217[_0x517247]='inherit'),_0x5947e3&&'set'in _0x5947e3&&void 0x0===(_0x1f58fd=_0x5947e3['set'](_0x128d29,_0x1f58fd,_0x2d9df2))||(_0x32e6d4?_0x49a217['setProperty'](_0x517247,_0x1f58fd):_0x49a217[_0x517247]=_0x1f58fd)),void 0x0);

}
},'css':function(_0x3bf542,_0x1308ce,_0x5457fb,_0x2e5cb5){
var _0x5774e2,_0x5d0a47,_0x1c5303,_0x163a21=_0x2628cd['camelCase'](_0x1308ce);
return _0x5bbb55['test'](_0x1308ce)||(_0x1308ce=_0x24c658(_0x163a21)),_0x1c5303=_0x2628cd['cssHooks'][_0x1308ce]||_0x2628cd['cssHooks'][_0x163a21],_0x1c5303&&'get'in _0x1c5303&&(_0x5774e2=_0x1c5303['get'](_0x3bf542,!0x0,_0x5457fb)),void 0x0===_0x5774e2&&(_0x5774e2=_0x20b1c5(_0x3bf542,_0x1308ce,_0x2e5cb5)),'normal'===_0x5774e2&&_0x1308ce in _0x45e0dd&&(_0x5774e2=_0x45e0dd[_0x1308ce]),''===_0x5457fb||_0x5457fb?(_0x5d0a47=parseFloat(_0x5774e2),!0x0===_0x5457fb||isFinite(_0x5d0a47)?_0x5d0a47||0x0:_0x5774e2):_0x5774e2;

}
}),_0x2628cd['each'](['height','width'],function(_0x3338d6,_0x253a6e){
_0x2628cd['cssHooks'][_0x253a6e]={
'get':function(_0x3c49d5,_0x2158b7,_0x351f84){
if(_0x2158b7)return!_0x4a2d73['test'](_0x2628cd['css'](_0x3c49d5,'display'))||_0x3c49d5['getClientRects']()['length']&&_0x3c49d5['getBoundingClientRect']()['width']?_0x379020(_0x3c49d5,_0x253a6e,_0x351f84):_0x1e6085(_0x3c49d5,_0x5acbd9,function(){
return _0x379020(_0x3c49d5,_0x253a6e,_0x351f84);

});

},'set':function(_0x4d6899,_0x5d52b2,_0x5b3906){
var _0x35fdf6,_0x212134=_0x5b3906&&_0x1b013f(_0x4d6899);
return _0x5b3906=_0x5b3906&&_0x4a33b8(_0x4d6899,_0x253a6e,_0x5b3906,'border-box'===_0x2628cd['css'](_0x4d6899,'boxSizing',!0x1,_0x212134),_0x212134),(_0x5b3906&&(_0x35fdf6=_0x27dfcd['exec'](_0x5d52b2))&&'px'!==(_0x35fdf6[0x3]||'px')&&(_0x4d6899['style'][_0x253a6e]=_0x5d52b2,_0x5d52b2=_0x2628cd['css'](_0x4d6899,_0x253a6e)),_0x304274(_0x4d6899,_0x5d52b2,_0x5b3906));

}
};

}),_0x2628cd['cssHooks']['marginLeft']=_0xea022d(_0x3c9e57['reliableMarginLeft'],function(_0xafe81b,_0x303515){
if(_0x303515)return(parseFloat(_0x20b1c5(_0xafe81b,'marginLeft'))||_0xafe81b['getBoundingClientRect']()['left']-_0x1e6085(_0xafe81b,{
'marginLeft':0x0
},function(){
return _0xafe81b['getBoundingClientRect']()['left'];

}))+'px';

}),_0x2628cd['each']({
'margin':'','padding':'','border':'Width'
},function(_0x3065e1,_0x5cc8e9){
_0x2628cd['cssHooks'][_0x3065e1+_0x5cc8e9]={
'expand':function(_0x5ea31e){
var _0x21929d=0x0,_0x11b772={

};
for(_0x5ea31e='string'==typeof _0x5ea31e?_0x5ea31e['split']('\x20'):[_0x5ea31e];
0x4>_0x21929d;
_0x21929d++)_0x11b772[_0x3065e1+_0x485044[_0x21929d]+_0x5cc8e9]=_0x5ea31e[_0x21929d]||_0x5ea31e[_0x21929d-0x2]||_0x5ea31e[0x0];
return _0x11b772;

}
},_0x33aafe['test'](_0x3065e1)||(_0x2628cd['cssHooks'][_0x3065e1+_0x5cc8e9]['set']=_0x304274);

}),_0x2628cd['fn']['extend']({
'css':function(_0x34c192,_0x494c37){
return _0x39187b(this,function(_0x5690a2,_0x29fe26,_0x1cb73f){
var _0x3e3843,_0x1a2ac9={

},_0x45b50c=0x0;
if(Array['isArray'](_0x29fe26)){
_0x1cb73f=_0x1b013f(_0x5690a2);
for(_0x3e3843=_0x29fe26['length'];
_0x45b50c<_0x3e3843;
_0x45b50c++)_0x1a2ac9[_0x29fe26[_0x45b50c]]=_0x2628cd['css'](_0x5690a2,_0x29fe26[_0x45b50c],!0x1,_0x1cb73f);
return _0x1a2ac9;

}return void 0x0!==_0x1cb73f?_0x2628cd['style'](_0x5690a2,_0x29fe26,_0x1cb73f):_0x2628cd['css'](_0x5690a2,_0x29fe26);

},_0x34c192,_0x494c37,0x1<arguments['length']);

}
}),_0x2628cd['Tween']=_0x2b0bb9,_0x2b0bb9['prototype']={
'constructor':_0x2b0bb9,'init':function(_0x1075c6,_0x49f628,_0x43e9ba,_0x10a12a,_0x59ecb8,_0x5ea77e){
this['elem']=_0x1075c6,this['prop']=_0x43e9ba,this['easing']=_0x59ecb8||_0x2628cd['easing']['_default'],this['options']=_0x49f628,this['start']=this['now']=this['cur'](),this['end']=_0x10a12a,this['unit']=_0x5ea77e||(_0x2628cd['cssNumber'][_0x43e9ba]?'':'px');

},'cur':function(){
var _0x380a5c=_0x2b0bb9['propHooks'][this['prop']];
return _0x380a5c&&_0x380a5c['get']?_0x380a5c['get'](this):_0x2b0bb9['propHooks']['_default']['get'](this);

},'run':function(_0x5d4d05){
var _0x3c288d,_0x10202a=_0x2b0bb9['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x3c288d=_0x2628cd['easing'][this['easing']](_0x5d4d05,this['options']['duration']*_0x5d4d05,0x0,0x1,this['options']['duration']):this['pos']=_0x3c288d=_0x5d4d05,this['now']=(this['end']-this['start'])*_0x3c288d+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x10202a&&_0x10202a['set']?_0x10202a['set'](this):_0x2b0bb9['propHooks']['_default']['set'](this),this;

}
},_0x2b0bb9['prototype']['init']['prototype']=_0x2b0bb9['prototype'],_0x2b0bb9['propHooks']={
'_default':{
'get':function(_0x3af18e){
var _0x9adbf8;
return 0x1!==_0x3af18e['elem']['nodeType']||null!=_0x3af18e['elem'][_0x3af18e['prop']]&&null==_0x3af18e['elem']['style'][_0x3af18e['prop']]?_0x3af18e['elem'][_0x3af18e['prop']]:(_0x9adbf8=_0x2628cd['css'](_0x3af18e['elem'],_0x3af18e['prop'],''),_0x9adbf8&&'auto'!==_0x9adbf8?_0x9adbf8:0x0);

},'set':function(_0x1d7797){
_0x2628cd['fx']['step'][_0x1d7797['prop']]?_0x2628cd['fx']['step'][_0x1d7797['prop']](_0x1d7797):0x1!==_0x1d7797['elem']['nodeType']||null==_0x1d7797['elem']['style'][_0x2628cd['cssProps'][_0x1d7797['prop']]]&&!_0x2628cd['cssHooks'][_0x1d7797['prop']]?_0x1d7797['elem'][_0x1d7797['prop']]=_0x1d7797['now']:_0x2628cd['style'](_0x1d7797['elem'],_0x1d7797['prop'],_0x1d7797['now']+_0x1d7797['unit']);

}
}
},_0x2b0bb9['propHooks']['scrollTop']=_0x2b0bb9['propHooks']['scrollLeft']={
'set':function(_0x347a35){
_0x347a35['elem']['nodeType']&&_0x347a35['elem']['parentNode']&&(_0x347a35['elem'][_0x347a35['prop']]=_0x347a35['now']);

}
},_0x2628cd['easing']={
'linear':function(_0x464df1){
return _0x464df1;

},'swing':function(_0x5daeca){
return 0.5-Math['cos'](_0x5daeca*Math['PI'])/0x2;

},'_default':'swing'
},_0x2628cd['fx']=_0x2b0bb9['prototype']['init'],_0x2628cd['fx']['step']={

};
var _0x8cf6b2,_0x285a4c,_0x496c8e=/^(?:toggle|show|hide)$/,_0x17599e=/queueHooks$/;
_0x2628cd['Animation']=_0x2628cd['extend'](_0x22ef9d,{
'tweeners':{
'*':[function(_0x1c59ab,_0x40a441){
var _0x38dff5=this['createTween'](_0x1c59ab,_0x40a441);
return _0x56c289(_0x38dff5['elem'],_0x1c59ab,_0x27dfcd['exec'](_0x40a441),_0x38dff5),_0x38dff5;

}]
},'tweener':function(_0x2dcf5b,_0x593226){
_0x2628cd['isFunction'](_0x2dcf5b)?(_0x593226=_0x2dcf5b,_0x2dcf5b=['*']):_0x2dcf5b=_0x2dcf5b['match'](_0x400145);
for(var _0x3b76f8,_0x7fbdbd=0x0,_0x24f3f2=_0x2dcf5b['length'];
_0x7fbdbd<_0x24f3f2;
_0x7fbdbd++)_0x3b76f8=_0x2dcf5b[_0x7fbdbd],_0x22ef9d['tweeners'][_0x3b76f8]=_0x22ef9d['tweeners'][_0x3b76f8]||[],_0x22ef9d['tweeners'][_0x3b76f8]['unshift'](_0x593226);

},'prefilters':[function(_0x451a0d,_0x4a1fa5,_0x76e24c){
var _0x37d4c8,_0x306037,_0x547092,_0x1a08a0,_0xa3fcea,_0x49435a,_0x25ea10,_0xf55faa,_0x2e0c1d='width'in _0x4a1fa5||'height'in _0x4a1fa5,_0x2f1545=this,_0x74dcb5={

},_0x41eb21=_0x451a0d['style'],_0x3be4f3=_0x451a0d['nodeType']&&_0x6cf1e0(_0x451a0d),_0x51c4f1=_0x3d0cfb['get'](_0x451a0d,'fxshow');
_0x76e24c['queue']||(_0x1a08a0=_0x2628cd['_queueHooks'](_0x451a0d,'fx'),null==_0x1a08a0['unqueued']&&(_0x1a08a0['unqueued']=0x0,_0xa3fcea=_0x1a08a0['empty']['fire'],_0x1a08a0['empty']['fire']=function(){
_0x1a08a0['unqueued']||_0xa3fcea();

}),_0x1a08a0['unqueued']++,_0x2f1545['always'](function(){
_0x2f1545['always'](function(){
_0x1a08a0['unqueued']--,_0x2628cd['queue'](_0x451a0d,'fx')['length']||_0x1a08a0['empty']['fire']();

});

}));
for(_0x37d4c8 in _0x4a1fa5)if(_0x306037=_0x4a1fa5[_0x37d4c8],_0x496c8e['test'](_0x306037)){
if(delete _0x4a1fa5[_0x37d4c8],_0x547092=_0x547092||'toggle'===_0x306037,_0x306037===(_0x3be4f3?'hide':'show')){
if('show'!==_0x306037||!_0x51c4f1||void 0x0===_0x51c4f1[_0x37d4c8])continue;
_0x3be4f3=!0x0;

}_0x74dcb5[_0x37d4c8]=_0x51c4f1&&_0x51c4f1[_0x37d4c8]||_0x2628cd['style'](_0x451a0d,_0x37d4c8);

}if(_0x49435a=!_0x2628cd['isEmptyObject'](_0x4a1fa5),_0x49435a||!_0x2628cd['isEmptyObject'](_0x74dcb5)){
for(_0x37d4c8 in(_0x2e0c1d&&0x1===_0x451a0d['nodeType']&&(_0x76e24c['overflow']=[_0x41eb21['overflow'],_0x41eb21['overflowX'],_0x41eb21['overflowY']],_0x25ea10=_0x51c4f1&&_0x51c4f1['display'],null==_0x25ea10&&(_0x25ea10=_0x3d0cfb['get'](_0x451a0d,'display')),_0xf55faa=_0x2628cd['css'](_0x451a0d,'display'),'none'===_0xf55faa&&(_0x25ea10?_0xf55faa=_0x25ea10:(_0x941bbc([_0x451a0d],!0x0),_0x25ea10=_0x451a0d['style']['display']||_0x25ea10,_0xf55faa=_0x2628cd['css'](_0x451a0d,'display'),_0x941bbc([_0x451a0d]))),('inline'===_0xf55faa||'inline-block'===_0xf55faa&&null!=_0x25ea10)&&'none'===_0x2628cd['css'](_0x451a0d,'float')&&(_0x49435a||(_0x2f1545['done'](function(){
_0x41eb21['display']=_0x25ea10;

}),null==_0x25ea10&&(_0xf55faa=_0x41eb21['display'],_0x25ea10='none'===_0xf55faa?'':_0xf55faa)),_0x41eb21['display']='inline-block')),_0x76e24c['overflow']&&(_0x41eb21['overflow']='hidden',_0x2f1545['always'](function(){
_0x41eb21['overflow']=_0x76e24c['overflow'][0x0],_0x41eb21['overflowX']=_0x76e24c['overflow'][0x1],_0x41eb21['overflowY']=_0x76e24c['overflow'][0x2];

})),_0x49435a=!0x1,_0x74dcb5))_0x49435a||(_0x51c4f1?'hidden'in _0x51c4f1&&(_0x3be4f3=_0x51c4f1['hidden']):_0x51c4f1=_0x3d0cfb['access'](_0x451a0d,'fxshow',{
'display':_0x25ea10
}),_0x547092&&(_0x51c4f1['hidden']=!_0x3be4f3),_0x3be4f3&&_0x941bbc([_0x451a0d],!0x0),_0x2f1545['done'](function(){
_0x3be4f3||_0x941bbc([_0x451a0d]),_0x3d0cfb['remove'](_0x451a0d,'fxshow');
for(_0x37d4c8 in _0x74dcb5)_0x2628cd['style'](_0x451a0d,_0x37d4c8,_0x74dcb5[_0x37d4c8]);

})),_0x49435a=_0x58ac9b(_0x3be4f3?_0x51c4f1[_0x37d4c8]:0x0,_0x37d4c8,_0x2f1545),_0x37d4c8 in _0x51c4f1||(_0x51c4f1[_0x37d4c8]=_0x49435a['start'],_0x3be4f3&&(_0x49435a['end']=_0x49435a['start'],_0x49435a['start']=0x0));

}
}],'prefilter':function(_0x3d0513,_0x3a827c){
_0x3a827c?_0x22ef9d['prefilters']['unshift'](_0x3d0513):_0x22ef9d['prefilters']['push'](_0x3d0513);

}
}),_0x2628cd['speed']=function(_0x1485da,_0xfefce6,_0x12dc37){
var _0x121153=_0x1485da&&'object'==typeof _0x1485da?_0x2628cd['extend']({

},_0x1485da):{
'complete':_0x12dc37||!_0x12dc37&&_0xfefce6||_0x2628cd['isFunction'](_0x1485da)&&_0x1485da,'duration':_0x1485da,'easing':_0x12dc37&&_0xfefce6||_0xfefce6&&!_0x2628cd['isFunction'](_0xfefce6)&&_0xfefce6
};
return _0x2628cd['fx']['off']?_0x121153['duration']=0x0:'number'!=typeof _0x121153['duration']&&(_0x121153['duration']in _0x2628cd['fx']['speeds']?_0x121153['duration']=_0x2628cd['fx']['speeds'][_0x121153['duration']]:_0x121153['duration']=_0x2628cd['fx']['speeds']['_default']),null!=_0x121153['queue']&&!0x0!==_0x121153['queue']||(_0x121153['queue']='fx'),_0x121153['old']=_0x121153['complete'],_0x121153['complete']=function(){
_0x2628cd['isFunction'](_0x121153['old'])&&_0x121153['old']['call'](this),_0x121153['queue']&&_0x2628cd['dequeue'](this,_0x121153['queue']);

},_0x121153;

},_0x2628cd['fn']['extend']({
'fadeTo':function(_0x1eee20,_0x41e737,_0x3475be,_0x373072){
return this['filter'](_0x6cf1e0)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x41e737
},_0x1eee20,_0x3475be,_0x373072);

},'animate':function(_0x184e48,_0x16cfb2,_0x4d74bd,_0x431392){
var _0x4092fe=_0x2628cd['isEmptyObject'](_0x184e48),_0x18d5a4=_0x2628cd['speed'](_0x16cfb2,_0x4d74bd,_0x431392);
return _0x16cfb2=function(){
var _0x282501=_0x22ef9d(this,_0x2628cd['extend']({

},_0x184e48),_0x18d5a4);
(_0x4092fe||_0x3d0cfb['get'](this,'finish'))&&_0x282501['stop'](!0x0);

},(_0x16cfb2['finish']=_0x16cfb2,_0x4092fe||!0x1===_0x18d5a4['queue']?this['each'](_0x16cfb2):this['queue'](_0x18d5a4['queue'],_0x16cfb2));

},'stop':function(_0x7a58f0,_0x5e552f,_0x484ee4){
var _0x11d45c=function(_0x168dad){
var _0x1bd440=_0x168dad['stop'];
delete _0x168dad['stop'],_0x1bd440(_0x484ee4);

};
return'string'!=typeof _0x7a58f0&&(_0x484ee4=_0x5e552f,_0x5e552f=_0x7a58f0,_0x7a58f0=void 0x0),_0x5e552f&&!0x1!==_0x7a58f0&&this['queue'](_0x7a58f0||'fx',[]),this['each'](function(){
var _0x59ff4f=!0x0,_0x447a54=null!=_0x7a58f0&&_0x7a58f0+'queueHooks',_0x551b6c=_0x2628cd['timers'],_0x543958=_0x3d0cfb['get'](this);
if(_0x447a54)_0x543958[_0x447a54]&&_0x543958[_0x447a54]['stop']&&_0x11d45c(_0x543958[_0x447a54]);
else{
for(_0x447a54 in _0x543958)_0x543958[_0x447a54]&&_0x543958[_0x447a54]['stop']&&_0x17599e['test'](_0x447a54)&&_0x11d45c(_0x543958[_0x447a54]);

}for(_0x447a54=_0x551b6c['length'];
_0x447a54--;
)_0x551b6c[_0x447a54]['elem']!==this||null!=_0x7a58f0&&_0x551b6c[_0x447a54]['queue']!==_0x7a58f0||(_0x551b6c[_0x447a54]['anim']['stop'](_0x484ee4),_0x59ff4f=!0x1,_0x551b6c['splice'](_0x447a54,0x1));
!_0x59ff4f&&_0x484ee4||_0x2628cd['dequeue'](this,_0x7a58f0);

});

},'finish':function(_0x3dc165){
return!0x1!==_0x3dc165&&(_0x3dc165=_0x3dc165||'fx'),this['each'](function(){
var _0x33e702,_0x27dc00=_0x3d0cfb['get'](this),_0x1d7ddb=_0x27dc00[_0x3dc165+'queue'];
_0x33e702=_0x27dc00[_0x3dc165+'queueHooks'];
var _0x168043=_0x2628cd['timers'],_0x355ba0=_0x1d7ddb?_0x1d7ddb['length']:0x0;
_0x27dc00['finish']=!0x0,_0x2628cd['queue'](this,_0x3dc165,[]),_0x33e702&&_0x33e702['stop']&&_0x33e702['stop']['call'](this,!0x0);
for(_0x33e702=_0x168043['length'];
_0x33e702--;
)_0x168043[_0x33e702]['elem']===this&&_0x168043[_0x33e702]['queue']===_0x3dc165&&(_0x168043[_0x33e702]['anim']['stop'](!0x0),_0x168043['splice'](_0x33e702,0x1));
for(_0x33e702=0x0;
_0x33e702<_0x355ba0;
_0x33e702++)_0x1d7ddb[_0x33e702]&&_0x1d7ddb[_0x33e702]['finish']&&_0x1d7ddb[_0x33e702]['finish']['call'](this);
delete _0x27dc00['finish'];

});

}
}),_0x2628cd['each'](['toggle','show','hide'],function(_0x59b2cf,_0x1e8be0){
var _0x233022=_0x2628cd['fn'][_0x1e8be0];
_0x2628cd['fn'][_0x1e8be0]=function(_0x35f3b1,_0x6efc4d,_0x5f1fab){
return null==_0x35f3b1||'boolean'==typeof _0x35f3b1?_0x233022['apply'](this,arguments):this['animate'](_0x3e3e64(_0x1e8be0,!0x0),_0x35f3b1,_0x6efc4d,_0x5f1fab);

};

}),_0x2628cd['each']({
'slideDown':_0x3e3e64('show'),'slideUp':_0x3e3e64('hide'),'slideToggle':_0x3e3e64('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x48e4fa,_0x32ab6e){
_0x2628cd['fn'][_0x48e4fa]=function(_0x404e5a,_0x51794f,_0x2f27eb){
return this['animate'](_0x32ab6e,_0x404e5a,_0x51794f,_0x2f27eb);

};

}),_0x2628cd['timers']=[],_0x2628cd['fx']['tick']=function(){
var _0x41ce8a,_0x4d59c0=0x0,_0x391cac=_0x2628cd['timers'];
for(_0x8cf6b2=_0x2628cd['now']();
_0x4d59c0<_0x391cac['length'];
_0x4d59c0++)_0x41ce8a=_0x391cac[_0x4d59c0],_0x41ce8a()||_0x391cac[_0x4d59c0]!==_0x41ce8a||_0x391cac['splice'](_0x4d59c0--,0x1);
_0x391cac['length']||_0x2628cd['fx']['stop'](),_0x8cf6b2=void 0x0;

},_0x2628cd['fx']['timer']=function(_0x1560cb){
_0x2628cd['timers']['push'](_0x1560cb),_0x2628cd['fx']['start']();

},_0x2628cd['fx']['interval']=0xd,_0x2628cd['fx']['start']=function(){
_0x285a4c||(_0x285a4c=!0x0,_0x4640ef());

},_0x2628cd['fx']['stop']=function(){
_0x285a4c=null;

},_0x2628cd['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x2628cd['fn']['delay']=function(_0xe87b69,_0x365e61){
return _0xe87b69=_0x2628cd['fx']?_0x2628cd['fx']['speeds'][_0xe87b69]||_0xe87b69:_0xe87b69,_0x365e61=_0x365e61||'fx',this['queue'](_0x365e61,function(_0x5036ee,_0x18176d){
var _0x1370cd=_0x5b2f6f['setTimeout'](_0x5036ee,_0xe87b69);
_0x18176d['stop']=function(){
_0x5b2f6f['clearTimeout'](_0x1370cd);

};

});

};
var _0x208700=_0x20e6aa['createElement']('input'),_0x28d31e=_0x20e6aa['createElement']('select')['appendChild'](_0x20e6aa['createElement']('option'));
_0x208700['type']='checkbox',_0x3c9e57['checkOn']=''!==_0x208700['value'],_0x3c9e57['optSelected']=_0x28d31e['selected'],_0x208700=_0x20e6aa['createElement']('input'),_0x208700['value']='t',_0x208700['type']='radio',_0x3c9e57['radioValue']='t'===_0x208700['value'];
var _0x4a877a,_0x14ec65=_0x2628cd['expr']['attrHandle'];
_0x2628cd['fn']['extend']({
'attr':function(_0x4e61f8,_0x473292){
return _0x39187b(this,_0x2628cd['attr'],_0x4e61f8,_0x473292,0x1<arguments['length']);

},'removeAttr':function(_0xa4cf84){
return this['each'](function(){
_0x2628cd['removeAttr'](this,_0xa4cf84);

});

}
}),_0x2628cd['extend']({
'attr':function(_0xad61b3,_0x51a808,_0x704ee1){
var _0x2b057b,_0x216e6e,_0x5e94fd=_0xad61b3['nodeType'];
if(0x3!==_0x5e94fd&&0x8!==_0x5e94fd&&0x2!==_0x5e94fd)return'undefined'==typeof _0xad61b3['getAttribute']?_0x2628cd['prop'](_0xad61b3,_0x51a808,_0x704ee1):(0x1===_0x5e94fd&&_0x2628cd['isXMLDoc'](_0xad61b3)||(_0x216e6e=_0x2628cd['attrHooks'][_0x51a808['toLowerCase']()]||(_0x2628cd['expr']['match']['bool']['test'](_0x51a808)?_0x4a877a:void 0x0)),void 0x0!==_0x704ee1?null===_0x704ee1?void _0x2628cd['removeAttr'](_0xad61b3,_0x51a808):_0x216e6e&&'set'in _0x216e6e&&void 0x0!==(_0x2b057b=_0x216e6e['set'](_0xad61b3,_0x704ee1,_0x51a808))?_0x2b057b:(_0xad61b3['setAttribute'](_0x51a808,_0x704ee1+''),_0x704ee1):_0x216e6e&&'get'in _0x216e6e&&null!==(_0x2b057b=_0x216e6e['get'](_0xad61b3,_0x51a808))?_0x2b057b:(_0x2b057b=_0x2628cd['find']['attr'](_0xad61b3,_0x51a808),null==_0x2b057b?void 0x0:_0x2b057b));

},'attrHooks':{
'type':{
'set':function(_0x26a38d,_0x126df2){
if(!_0x3c9e57['radioValue']&&'radio'===_0x126df2&&_0x449c7d(_0x26a38d,'input')){
var _0x15678b=_0x26a38d['value'];
return _0x26a38d['setAttribute']('type',_0x126df2),_0x15678b&&(_0x26a38d['value']=_0x15678b),_0x126df2;

}
}
}
},'removeAttr':function(_0x22fca4,_0xd6b2f){
var _0x1341ef,_0x5035a5=0x0,_0x4d1d2d=_0xd6b2f&&_0xd6b2f['match'](_0x400145);
if(_0x4d1d2d&&0x1===_0x22fca4['nodeType']){
for(;
_0x1341ef=_0x4d1d2d[_0x5035a5++];
)_0x22fca4['removeAttribute'](_0x1341ef);

}
}
}),_0x4a877a={
'set':function(_0x45b1f0,_0x269af7,_0x66834c){
return!0x1===_0x269af7?_0x2628cd['removeAttr'](_0x45b1f0,_0x66834c):_0x45b1f0['setAttribute'](_0x66834c,_0x66834c),_0x66834c;

}
},_0x2628cd['each'](_0x2628cd['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x57e573,_0x234399){
var _0x2138ac=_0x14ec65[_0x234399]||_0x2628cd['find']['attr'];
_0x14ec65[_0x234399]=function(_0x39c4ee,_0x5d19cb,_0x353bb9){
var _0xcec502,_0x3424ad,_0x420b7a=_0x5d19cb['toLowerCase']();
return _0x353bb9||(_0x3424ad=_0x14ec65[_0x420b7a],_0x14ec65[_0x420b7a]=_0xcec502,_0xcec502=null!=_0x2138ac(_0x39c4ee,_0x5d19cb,_0x353bb9)?_0x420b7a:null,_0x14ec65[_0x420b7a]=_0x3424ad),_0xcec502;

};

});
var _0x43bcfe=/^(?:input|select|textarea|button)$/i,_0x56773e=/^(?:a|area)$/i;
_0x2628cd['fn']['extend']({
'prop':function(_0x40b83c,_0x5798c1){
return _0x39187b(this,_0x2628cd['prop'],_0x40b83c,_0x5798c1,0x1<arguments['length']);

},'removeProp':function(_0x10383f){
return this['each'](function(){
delete this[_0x2628cd['propFix'][_0x10383f]||_0x10383f];

});

}
}),_0x2628cd['extend']({
'prop':function(_0x4d7f4a,_0x4ffc5,_0x38dece){
var _0x58f7af,_0x3189b1,_0x56ca25=_0x4d7f4a['nodeType'];
if(0x3!==_0x56ca25&&0x8!==_0x56ca25&&0x2!==_0x56ca25)return 0x1===_0x56ca25&&_0x2628cd['isXMLDoc'](_0x4d7f4a)||(_0x4ffc5=_0x2628cd['propFix'][_0x4ffc5]||_0x4ffc5,_0x3189b1=_0x2628cd['propHooks'][_0x4ffc5]),void 0x0!==_0x38dece?_0x3189b1&&'set'in _0x3189b1&&void 0x0!==(_0x58f7af=_0x3189b1['set'](_0x4d7f4a,_0x38dece,_0x4ffc5))?_0x58f7af:_0x4d7f4a[_0x4ffc5]=_0x38dece:_0x3189b1&&'get'in _0x3189b1&&null!==(_0x58f7af=_0x3189b1['get'](_0x4d7f4a,_0x4ffc5))?_0x58f7af:_0x4d7f4a[_0x4ffc5];

},'propHooks':{
'tabIndex':{
'get':function(_0x4ee88a){
var _0x482870=_0x2628cd['find']['attr'](_0x4ee88a,'tabindex');
return _0x482870?parseInt(_0x482870,0xa):_0x43bcfe['test'](_0x4ee88a['nodeName'])||_0x56773e['test'](_0x4ee88a['nodeName'])&&_0x4ee88a['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x3c9e57['optSelected']||(_0x2628cd['propHooks']['selected']={
'get':function(_0x36f182){
return _0x36f182=_0x36f182['parentNode'],(_0x36f182&&_0x36f182['parentNode']&&_0x36f182['parentNode']['selectedIndex'],null);

},'set':function(_0x82576a){
_0x82576a=_0x82576a['parentNode'],_0x82576a&&(_0x82576a['selectedIndex'],_0x82576a['parentNode']&&_0x82576a['parentNode']['selectedIndex']);

}
}),_0x2628cd['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x2628cd['propFix'][this['toLowerCase']()]=this;

}),_0x2628cd['fn']['extend']({
'addClass':function(_0x2c59d2){
var _0x3ad321,_0x344202,_0x41da96,_0x30f4f4,_0x14536d,_0x22cfc4,_0x46ecdc=0x0;
if(_0x2628cd['isFunction'](_0x2c59d2))return this['each'](function(_0x14ae20){
_0x2628cd(this)['addClass'](_0x2c59d2['call'](this,_0x14ae20,_0x1dd795(this)));

});
if('string'==typeof _0x2c59d2&&_0x2c59d2){
for(_0x3ad321=_0x2c59d2['match'](_0x400145)||[];
_0x344202=this[_0x46ecdc++];
)if(_0x30f4f4=_0x1dd795(_0x344202),_0x41da96=0x1===_0x344202['nodeType']&&'\x20'+_0x4cc1b6(_0x30f4f4)+'\x20'){
for(_0x22cfc4=0x0;
_0x14536d=_0x3ad321[_0x22cfc4++];
)0x0>_0x41da96['indexOf']('\x20'+_0x14536d+'\x20')&&(_0x41da96+=_0x14536d+'\x20');
_0x41da96=_0x4cc1b6(_0x41da96),_0x30f4f4!==_0x41da96&&_0x344202['setAttribute']('class',_0x41da96);

}
}return this;

},'removeClass':function(_0x2fd408){
var _0x2bff11,_0x3d0586,_0x2713c1,_0x7354f7,_0x194eba,_0x2d686a,_0x26a49d=0x0;
if(_0x2628cd['isFunction'](_0x2fd408))return this['each'](function(_0x577575){
_0x2628cd(this)['removeClass'](_0x2fd408['call'](this,_0x577575,_0x1dd795(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x2fd408&&_0x2fd408){
for(_0x2bff11=_0x2fd408['match'](_0x400145)||[];
_0x3d0586=this[_0x26a49d++];
)if(_0x7354f7=_0x1dd795(_0x3d0586),_0x2713c1=0x1===_0x3d0586['nodeType']&&'\x20'+_0x4cc1b6(_0x7354f7)+'\x20'){
for(_0x2d686a=0x0;
_0x194eba=_0x2bff11[_0x2d686a++];
)for(;
-0x1<_0x2713c1['indexOf']('\x20'+_0x194eba+'\x20');
)_0x2713c1=_0x2713c1['replace']('\x20'+_0x194eba+'\x20','\x20');
_0x2713c1=_0x4cc1b6(_0x2713c1),_0x7354f7!==_0x2713c1&&_0x3d0586['setAttribute']('class',_0x2713c1);

}
}return this;

},'toggleClass':function(_0x1aacbd,_0x366f14){
var _0x59fcaa=typeof _0x1aacbd;
return'boolean'==typeof _0x366f14&&'string'===_0x59fcaa?_0x366f14?this['addClass'](_0x1aacbd):this['removeClass'](_0x1aacbd):_0x2628cd['isFunction'](_0x1aacbd)?this['each'](function(_0x5a0fec){
_0x2628cd(this)['toggleClass'](_0x1aacbd['call'](this,_0x5a0fec,_0x1dd795(this),_0x366f14),_0x366f14);

}):this['each'](function(){
var _0x20c6e4,_0x365885,_0x4826d2,_0x2eaaae;
if('string'===_0x59fcaa){
_0x365885=0x0,_0x4826d2=_0x2628cd(this);
for(_0x2eaaae=_0x1aacbd['match'](_0x400145)||[];
_0x20c6e4=_0x2eaaae[_0x365885++];
)_0x4826d2['hasClass'](_0x20c6e4)?_0x4826d2['removeClass'](_0x20c6e4):_0x4826d2['addClass'](_0x20c6e4);

}else void 0x0!==_0x1aacbd&&'boolean'!==_0x59fcaa||(_0x20c6e4=_0x1dd795(this),_0x20c6e4&&_0x3d0cfb['set'](this,'__className__',_0x20c6e4),this['setAttribute']&&this['setAttribute']('class',_0x20c6e4||!0x1===_0x1aacbd?'':_0x3d0cfb['get'](this,'__className__')||''));

});

},'hasClass':function(_0x500f3a){
var _0x1c9529,_0xdc92d7=0x0;
for(_0x500f3a='\x20'+_0x500f3a+'\x20';
_0x1c9529=this[_0xdc92d7++];
)if(0x1===_0x1c9529['nodeType']&&-0x1<('\x20'+_0x4cc1b6(_0x1dd795(_0x1c9529))+'\x20')['indexOf'](_0x500f3a))return!0x0;
return!0x1;

}
});
var _0x47d413=/\r/g;
_0x2628cd['fn']['extend']({
'val':function(_0x44b871){
var _0x251067,_0x30a6fb,_0x4d093c,_0x5efc64=this[0x0];
if(arguments['length'])return _0x4d093c=_0x2628cd['isFunction'](_0x44b871),this['each'](function(_0x16ef64){
var _0x402bf9;
0x1===this['nodeType']&&(_0x402bf9=_0x4d093c?_0x44b871['call'](this,_0x16ef64,_0x2628cd(this)['val']()):_0x44b871,null==_0x402bf9?_0x402bf9='':'number'==typeof _0x402bf9?_0x402bf9+='':Array['isArray'](_0x402bf9)&&(_0x402bf9=_0x2628cd['map'](_0x402bf9,function(_0x5d86b1){
return null==_0x5d86b1?'':_0x5d86b1+'';

})),_0x251067=_0x2628cd['valHooks'][this['type']]||_0x2628cd['valHooks'][this['nodeName']['toLowerCase']()],_0x251067&&'set'in _0x251067&&void 0x0!==_0x251067['set'](this,_0x402bf9,'value')||(this['value']=_0x402bf9));

});
if(_0x5efc64)return _0x251067=_0x2628cd['valHooks'][_0x5efc64['type']]||_0x2628cd['valHooks'][_0x5efc64['nodeName']['toLowerCase']()],_0x251067&&'get'in _0x251067&&void 0x0!==(_0x30a6fb=_0x251067['get'](_0x5efc64,'value'))?_0x30a6fb:(_0x30a6fb=_0x5efc64['value'],'string'==typeof _0x30a6fb?_0x30a6fb['replace'](_0x47d413,''):null==_0x30a6fb?'':_0x30a6fb);

}
}),_0x2628cd['extend']({
'valHooks':{
'option':{
'get':function(_0x3846c6){
var _0x31a316=_0x2628cd['find']['attr'](_0x3846c6,'value');
return null!=_0x31a316?_0x31a316:_0x4cc1b6(_0x2628cd['text'](_0x3846c6));

}
},'select':{
'get':function(_0x39dd30){
var _0x17e192,_0x291d32,_0x862383=_0x39dd30['options'],_0x2737f8=_0x39dd30['selectedIndex'],_0x516465='select-one'===_0x39dd30['type'],_0x488406=_0x516465?null:[],_0x139f0a=_0x516465?_0x2737f8+0x1:_0x862383['length'];
for(_0x291d32=0x0>_0x2737f8?_0x139f0a:_0x516465?_0x2737f8:0x0;
_0x291d32<_0x139f0a;
_0x291d32++)if(_0x17e192=_0x862383[_0x291d32],(_0x17e192['selected']||_0x291d32===_0x2737f8)&&!_0x17e192['disabled']&&(!_0x17e192['parentNode']['disabled']||!_0x449c7d(_0x17e192['parentNode'],'optgroup'))){
if(_0x39dd30=_0x2628cd(_0x17e192)['val'](),_0x516465)return _0x39dd30;
_0x488406['push'](_0x39dd30);

}return _0x488406;

},'set':function(_0x301a27,_0x3504a4){
for(var _0x1b9e9d,_0x5d7805,_0xd8aa9=_0x301a27['options'],_0x4a4d73=_0x2628cd['makeArray'](_0x3504a4),_0x21d56f=_0xd8aa9['length'];
_0x21d56f--;
)_0x5d7805=_0xd8aa9[_0x21d56f],(_0x5d7805['selected']=-0x1<_0x2628cd['inArray'](_0x2628cd['valHooks']['option']['get'](_0x5d7805),_0x4a4d73))&&(_0x1b9e9d=!0x0);
return _0x1b9e9d||(_0x301a27['selectedIndex']=-0x1),_0x4a4d73;

}
}
}
}),_0x2628cd['each'](['radio','checkbox'],function(){
_0x2628cd['valHooks'][this]={
'set':function(_0x1a7f7e,_0x1bc51d){
if(Array['isArray'](_0x1bc51d))return _0x1a7f7e['checked']=-0x1<_0x2628cd['inArray'](_0x2628cd(_0x1a7f7e)['val'](),_0x1bc51d);

}
},_0x3c9e57['checkOn']||(_0x2628cd['valHooks'][this]['get']=function(_0x162fc8){
return null===_0x162fc8['getAttribute']('value')?'on':_0x162fc8['value'];

});

});
var _0x2c4a96=/^(?:focusinfocus|focusoutblur)$/;
_0x2628cd['extend'](_0x2628cd['event'],{
'trigger':function(_0x16a37a,_0x3fcd0f,_0x519413,_0x5177e7){
var _0xb4445e,_0x1917f6,_0x376955,_0x3dcee4,_0x1a7282,_0x5ada14,_0x2f28c7,_0x5c7d4e=[_0x519413||_0x20e6aa],_0x13330b=_0x2a378f['call'](_0x16a37a,'type')?_0x16a37a['type']:_0x16a37a;
_0xb4445e=_0x2a378f['call'](_0x16a37a,'namespace')?_0x16a37a['namespace']['split']('.'):[];
if(_0x1917f6=_0x376955=_0x519413=_0x519413||_0x20e6aa,0x3!==_0x519413['nodeType']&&0x8!==_0x519413['nodeType']&&!_0x2c4a96['test'](_0x13330b+_0x2628cd['event']['triggered'])&&(-0x1<_0x13330b['indexOf']('.')&&(_0xb4445e=_0x13330b['split']('.'),_0x13330b=_0xb4445e['shift'](),_0xb4445e['sort']()),_0x1a7282=0x0>_0x13330b['indexOf'](':')&&'on'+_0x13330b,_0x16a37a=_0x16a37a[_0x2628cd['expando']]?_0x16a37a:new _0x2628cd['Event'](_0x13330b,'object'==typeof _0x16a37a&&_0x16a37a),_0x16a37a['isTrigger']=_0x5177e7?0x2:0x3,_0x16a37a['namespace']=_0xb4445e['join']('.'),_0x16a37a['rnamespace']=_0x16a37a['namespace']?RegExp('(^|\x5c.)'+_0xb4445e['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x16a37a['result']=void 0x0,_0x16a37a['target']||(_0x16a37a['target']=_0x519413),_0x3fcd0f=null==_0x3fcd0f?[_0x16a37a]:_0x2628cd['makeArray'](_0x3fcd0f,[_0x16a37a]),_0x2f28c7=_0x2628cd['event']['special'][_0x13330b]||{

},_0x5177e7||!_0x2f28c7['trigger']||!0x1!==_0x2f28c7['trigger']['apply'](_0x519413,_0x3fcd0f))){
if(!_0x5177e7&&!_0x2f28c7['noBubble']&&!_0x2628cd['isWindow'](_0x519413)){
_0x3dcee4=_0x2f28c7['delegateType']||_0x13330b;
for(_0x2c4a96['test'](_0x3dcee4+_0x13330b)||(_0x1917f6=_0x1917f6['parentNode']);
_0x1917f6;
_0x1917f6=_0x1917f6['parentNode'])_0x5c7d4e['push'](_0x1917f6),_0x376955=_0x1917f6;
_0x376955===(_0x519413['ownerDocument']||_0x20e6aa)&&_0x5c7d4e['push'](_0x376955['defaultView']||_0x376955['parentWindow']||_0x5b2f6f);

}for(_0xb4445e=0x0;
(_0x1917f6=_0x5c7d4e[_0xb4445e++])&&!_0x16a37a['isPropagationStopped']();
)_0x16a37a['type']=0x1<_0xb4445e?_0x3dcee4:_0x2f28c7['bindType']||_0x13330b,(_0x5ada14=(_0x3d0cfb['get'](_0x1917f6,'events')||{

})[_0x16a37a['type']]&&_0x3d0cfb['get'](_0x1917f6,'handle'))&&_0x5ada14['apply'](_0x1917f6,_0x3fcd0f),(_0x5ada14=_0x1a7282&&_0x1917f6[_0x1a7282])&&_0x5ada14['apply']&&_0x374abb(_0x1917f6)&&(_0x16a37a['result']=_0x5ada14['apply'](_0x1917f6,_0x3fcd0f),!0x1===_0x16a37a['result']&&_0x16a37a['preventDefault']());
return _0x16a37a['type']=_0x13330b,_0x5177e7||_0x16a37a['isDefaultPrevented']()||_0x2f28c7['_default']&&!0x1!==_0x2f28c7['_default']['apply'](_0x5c7d4e['pop'](),_0x3fcd0f)||!_0x374abb(_0x519413)||_0x1a7282&&_0x2628cd['isFunction'](_0x519413[_0x13330b])&&!_0x2628cd['isWindow'](_0x519413)&&(_0x376955=_0x519413[_0x1a7282],_0x376955&&(_0x519413[_0x1a7282]=null),_0x2628cd['event']['triggered']=_0x13330b,_0x519413[_0x13330b](),_0x2628cd['event']['triggered']=void 0x0,_0x376955&&(_0x519413[_0x1a7282]=_0x376955)),_0x16a37a['result'];

}
},'simulate':function(_0x320695,_0x53dd51,_0x275f9a){
_0x320695=_0x2628cd['extend'](new _0x2628cd['Event'](),_0x275f9a,{
'type':_0x320695,'isSimulated':!0x0
}),_0x2628cd['event']['trigger'](_0x320695,null,_0x53dd51);

}
}),_0x2628cd['fn']['extend']({
'trigger':function(_0x32c595,_0x3af67c){
return this['each'](function(){
_0x2628cd['event']['trigger'](_0x32c595,_0x3af67c,this);

});

},'triggerHandler':function(_0x5a283b,_0x56f5e2){
var _0x7f547b=this[0x0];
if(_0x7f547b)return _0x2628cd['event']['trigger'](_0x5a283b,_0x56f5e2,_0x7f547b,!0x0);

}
}),_0x2628cd['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x321a7b,_0x1b23d9){
_0x2628cd['fn'][_0x1b23d9]=function(_0x30bdec,_0x2ae45c){
return 0x0<arguments['length']?this['on'](_0x1b23d9,null,_0x30bdec,_0x2ae45c):this['trigger'](_0x1b23d9);

};

}),_0x2628cd['fn']['extend']({
'hover':function(_0x3e663b,_0x25cd6f){
return this['mouseenter'](_0x3e663b)['mouseleave'](_0x25cd6f||_0x3e663b);

}
}),_0x3c9e57['focusin']='onfocusin'in _0x5b2f6f,_0x3c9e57['focusin']||_0x2628cd['each']({
'focus':'focusin','blur':'focusout'
},function(_0x4bfb79,_0x3b89ff){
var _0x463932=function(_0x331089){
_0x2628cd['event']['simulate'](_0x3b89ff,_0x331089['target'],_0x2628cd['event']['fix'](_0x331089));

};
_0x2628cd['event']['special'][_0x3b89ff]={
'setup':function(){
var _0x3ab9db=this['ownerDocument']||this,_0x1c9714=_0x3d0cfb['access'](_0x3ab9db,_0x3b89ff);
_0x1c9714||_0x3ab9db['addEventListener'](_0x4bfb79,_0x463932,!0x0),_0x3d0cfb['access'](_0x3ab9db,_0x3b89ff,(_0x1c9714||0x0)+0x1);

},'teardown':function(){
var _0x426913=this['ownerDocument']||this,_0x29b4c1=_0x3d0cfb['access'](_0x426913,_0x3b89ff)-0x1;
_0x29b4c1?_0x3d0cfb['access'](_0x426913,_0x3b89ff,_0x29b4c1):(_0x426913['removeEventListener'](_0x4bfb79,_0x463932,!0x0),_0x3d0cfb['remove'](_0x426913,_0x3b89ff));

}
};

});
var _0x32d110=_0x5b2f6f['location'],_0x10cf71=_0x2628cd['now'](),_0x3be7d2=/\?/;
_0x2628cd['parseXML']=function(_0x1ed797){
var _0x3bd17d;
if(!_0x1ed797||'string'!=typeof _0x1ed797)return null;
try{
_0x3bd17d=new _0x5b2f6f['DOMParser']()['parseFromString'](_0x1ed797,'text/xml');

}catch(_0x4ff9db){
_0x3bd17d=void 0x0;

}return _0x3bd17d&&!_0x3bd17d['getElementsByTagName']('parsererror')['length']||_0x2628cd['error']('Invalid\x20XML:\x20'+_0x1ed797),_0x3bd17d;

};
var _0x431d8d=/\[\]$/,_0x5416de=/\r?\n/g,_0x3b8ef7=/^(?:submit|button|image|reset|file)$/i,_0x2d3a0d=/^(?:input|select|textarea|keygen)/i;
_0x2628cd['param']=function(_0x1bc407,_0x416f33){
var _0x4d35ef,_0x4557cc=[],_0x663df4=function(_0x167515,_0x10022e){
var _0x218716=_0x2628cd['isFunction'](_0x10022e)?_0x10022e():_0x10022e;
_0x4557cc[_0x4557cc['length']]=encodeURIComponent(_0x167515)+'='+encodeURIComponent(null==_0x218716?'':_0x218716);

};
if(Array['isArray'](_0x1bc407)||_0x1bc407['jquery']&&!_0x2628cd['isPlainObject'](_0x1bc407))_0x2628cd['each'](_0x1bc407,function(){
_0x663df4(this['name'],this['value']);

});
else{
for(_0x4d35ef in _0x1bc407)_0x5b87cd(_0x4d35ef,_0x1bc407[_0x4d35ef],_0x416f33,_0x663df4);

}return _0x4557cc['join']('&');

},_0x2628cd['fn']['extend']({
'serialize':function(){
return _0x2628cd['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x11a756=_0x2628cd['prop'](this,'elements');
return _0x11a756?_0x2628cd['makeArray'](_0x11a756):this;

})['filter'](function(){
var _0x2941be=this['type'];
return this['name']&&!_0x2628cd(this)['is'](':disabled')&&_0x2d3a0d['test'](this['nodeName'])&&!_0x3b8ef7['test'](_0x2941be)&&(this['checked']||!_0x2ea640['test'](_0x2941be));

})['map'](function(_0x3d112f,_0x4a31ee){
var _0x49e950=_0x2628cd(this)['val']();
return null==_0x49e950?null:Array['isArray'](_0x49e950)?_0x2628cd['map'](_0x49e950,function(_0x1b8765){
return{
'name':_0x4a31ee['name'],'value':_0x1b8765['replace'](_0x5416de,'\x0d\x0a')
};

}):{
'name':_0x4a31ee['name'],'value':_0x49e950['replace'](_0x5416de,'\x0d\x0a')
};

})['get']();

}
});
var _0x562973=/%20/g,_0x1809f4=/#.*$/,_0x11f699=/([?&])_=[^&]*/,_0x55ba43=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x2207f0=/^(?:GET|HEAD)$/,_0x1b640e=/^\/\//,_0x4746ed={

},_0x3b463b={

},_0x2fcea6='*/'['concat']('*'),_0x5b9c6c=_0x20e6aa['createElement']('a');
_0x5b9c6c['href']=_0x32d110['href'],_0x2628cd['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x32d110['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x32d110['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x2fcea6,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x2628cd['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x186203,_0x8a5930){
return _0x8a5930?_0x1b3b49(_0x1b3b49(_0x186203,_0x2628cd['ajaxSettings']),_0x8a5930):_0x1b3b49(_0x2628cd['ajaxSettings'],_0x186203);

},'ajaxPrefilter':_0x4c2ddc(_0x4746ed),'ajaxTransport':_0x4c2ddc(_0x3b463b),'ajax':function(_0x654941,_0x11cf5f){
function _0x27bcc7(_0x3ea572,_0x6435e4,_0x4631b0,_0x1e6251){
var _0x37c1ec,_0x4a7bae,_0x44eaba,_0x18e9b7,_0x4efc52=_0x6435e4;
if(!_0x379eaa){
_0x379eaa=!0x0,_0x196d6c&&_0x5b2f6f['clearTimeout'](_0x196d6c),_0x250213=void 0x0,_0x487570=_0x1e6251||'',_0x17bce1['readyState']=0x0<_0x3ea572?0x4:0x0,_0x1e6251=0xc8<=_0x3ea572&&0x12c>_0x3ea572||0x130===_0x3ea572;
if(_0x4631b0){
_0x44eaba=_0x417290;
for(var _0x5f0705=_0x17bce1,_0x20b514,_0x5d9c18,_0x5ee09d,_0x30094c,_0x32da70=_0x44eaba['contents'],_0x539290=_0x44eaba['dataTypes'];
'*'===_0x539290[0x0];
)_0x539290['shift'](),void 0x0===_0x20b514&&(_0x20b514=_0x44eaba['mimeType']||_0x5f0705['getResponseHeader']('Content-Type'));
if(_0x20b514){
for(_0x5d9c18 in _0x32da70)if(_0x32da70[_0x5d9c18]&&_0x32da70[_0x5d9c18]['test'](_0x20b514)){
_0x539290['unshift'](_0x5d9c18);
break;

}
}if(_0x539290[0x0]in _0x4631b0)_0x5ee09d=_0x539290[0x0];
else{
for(_0x5d9c18 in _0x4631b0){
if(!_0x539290[0x0]||_0x44eaba['converters'][_0x5d9c18+'\x20'+_0x539290[0x0]]){
_0x5ee09d=_0x5d9c18;
break;

}_0x30094c||(_0x30094c=_0x5d9c18);

}_0x5ee09d=_0x5ee09d||_0x30094c;

}_0x44eaba=_0x4631b0=_0x5ee09d?(_0x5ee09d!==_0x539290[0x0]&&_0x539290['unshift'](_0x5ee09d),_0x4631b0[_0x5ee09d]):void 0x0;

}var _0x47fbe4;
_0x98faf9:{
_0x4631b0=_0x417290,_0x20b514=_0x44eaba,_0x5d9c18=_0x17bce1,_0x5ee09d=_0x1e6251;
var _0x25bb70,_0x4b8a30,_0x4a9c29;
_0x44eaba={

},_0x5f0705=_0x4631b0['dataTypes']['slice']();
if(_0x5f0705[0x1]){
for(_0x25bb70 in _0x4631b0['converters'])_0x44eaba[_0x25bb70['toLowerCase']()]=_0x4631b0['converters'][_0x25bb70];

}for(_0x30094c=_0x5f0705['shift']();
_0x30094c;
)if(_0x4631b0['responseFields'][_0x30094c]&&(_0x5d9c18[_0x4631b0['responseFields'][_0x30094c]]=_0x20b514),!_0x4a9c29&&_0x5ee09d&&_0x4631b0['dataFilter']&&(_0x20b514=_0x4631b0['dataFilter'](_0x20b514,_0x4631b0['dataType'])),_0x4a9c29=_0x30094c,_0x30094c=_0x5f0705['shift']()){
if('*'===_0x30094c)_0x30094c=_0x4a9c29;
else{
if('*'!==_0x4a9c29&&_0x4a9c29!==_0x30094c){
if(_0x25bb70=_0x44eaba[_0x4a9c29+'\x20'+_0x30094c]||_0x44eaba['*\x20'+_0x30094c],!_0x25bb70){
for(_0x47fbe4 in _0x44eaba)if(_0x4b8a30=_0x47fbe4['split']('\x20'),_0x4b8a30[0x1]===_0x30094c&&(_0x25bb70=_0x44eaba[_0x4a9c29+'\x20'+_0x4b8a30[0x0]]||_0x44eaba['*\x20'+_0x4b8a30[0x0]])){
!0x0===_0x25bb70?_0x25bb70=_0x44eaba[_0x47fbe4]:!0x0!==_0x44eaba[_0x47fbe4]&&(_0x30094c=_0x4b8a30[0x0],_0x5f0705['unshift'](_0x4b8a30[0x1]));
break;

}
}if(!0x0!==_0x25bb70){
if(_0x25bb70&&_0x4631b0['throws'])_0x20b514=_0x25bb70(_0x20b514);
else try{
_0x20b514=_0x25bb70(_0x20b514);

}catch(_0x39949f){
_0x47fbe4={
'state':'parsererror','error':_0x25bb70?_0x39949f:'No\x20conversion\x20from\x20'+_0x4a9c29+'\x20to\x20'+_0x30094c
};
break _0x98faf9;

}
}
}
}
}_0x47fbe4={
'state':'success','data':_0x20b514
};

}_0x44eaba=_0x47fbe4,_0x1e6251?(_0x417290['ifModified']&&(_0x18e9b7=_0x17bce1['getResponseHeader']('Last-Modified'),_0x18e9b7&&(_0x2628cd['lastModified'][_0xec0b80]=_0x18e9b7),_0x18e9b7=_0x17bce1['getResponseHeader']('etag'),_0x18e9b7&&(_0x2628cd['etag'][_0xec0b80]=_0x18e9b7)),0xcc===_0x3ea572||'HEAD'===_0x417290['type']?_0x4efc52='nocontent':0x130===_0x3ea572?_0x4efc52='notmodified':(_0x4efc52=_0x44eaba['state'],_0x37c1ec=_0x44eaba['data'],_0x4a7bae=_0x44eaba['error'],_0x1e6251=!_0x4a7bae)):(_0x4a7bae=_0x4efc52,!_0x3ea572&&_0x4efc52||(_0x4efc52='error',0x0>_0x3ea572&&(_0x3ea572=0x0))),_0x17bce1['status']=_0x3ea572,_0x17bce1['statusText']=(_0x6435e4||_0x4efc52)+'',_0x1e6251?_0x5bc4c3['resolveWith'](_0x3c0276,[_0x37c1ec,_0x4efc52,_0x17bce1]):_0x5bc4c3['rejectWith'](_0x3c0276,[_0x17bce1,_0x4efc52,_0x4a7bae]),_0x17bce1['statusCode'](_0x11cc4c),_0x11cc4c=void 0x0,_0x4b7c47&&_0x390087['trigger'](_0x1e6251?'ajaxSuccess':'ajaxError',[_0x17bce1,_0x417290,_0x1e6251?_0x37c1ec:_0x4a7bae]),_0x4fa848['fireWith'](_0x3c0276,[_0x17bce1,_0x4efc52]),_0x4b7c47&&(_0x390087['trigger']('ajaxComplete',[_0x17bce1,_0x417290]),--_0x2628cd['active']||_0x2628cd['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x654941&&(_0x11cf5f=_0x654941,_0x654941=void 0x0),_0x11cf5f=_0x11cf5f||{

};
var _0x250213,_0xec0b80,_0x487570,_0x2719d8,_0x196d6c,_0x3cd770,_0x379eaa,_0x4b7c47,_0x1f4690,_0x4af51b,_0x417290=_0x2628cd['ajaxSetup']({

},_0x11cf5f),_0x3c0276=_0x417290['context']||_0x417290,_0x390087=_0x417290['context']&&(_0x3c0276['nodeType']||_0x3c0276['jquery'])?_0x2628cd(_0x3c0276):_0x2628cd['event'],_0x5bc4c3=_0x2628cd['Deferred'](),_0x4fa848=_0x2628cd['Callbacks']('once\x20memory'),_0x11cc4c=_0x417290['statusCode']||{

},_0x1f9dab={

},_0x5db0e0={

},_0xba0dc2='canceled',_0x17bce1={
'readyState':0x0,'getResponseHeader':function(_0xfe6ff3){
var _0x17b923;
if(_0x379eaa){
if(!_0x2719d8){
for(_0x2719d8={

};
_0x17b923=_0x55ba43['exec'](_0x487570);
)_0x2719d8[_0x17b923[0x1]['toLowerCase']()]=_0x17b923[0x2];

}_0x17b923=_0x2719d8[_0xfe6ff3['toLowerCase']()];

}return null==_0x17b923?null:_0x17b923;

},'getAllResponseHeaders':function(){
return _0x379eaa?_0x487570:null;

},'setRequestHeader':function(_0x3ba549,_0x28a746){
return null==_0x379eaa&&(_0x3ba549=_0x5db0e0[_0x3ba549['toLowerCase']()]=_0x5db0e0[_0x3ba549['toLowerCase']()]||_0x3ba549,_0x1f9dab[_0x3ba549]=_0x28a746),this;

},'overrideMimeType':function(_0x5d646d){
return null==_0x379eaa&&(_0x417290['mimeType']=_0x5d646d),this;

},'statusCode':function(_0x1ce8b6){
var _0x5b62de;
if(_0x1ce8b6){
if(_0x379eaa)_0x17bce1['always'](_0x1ce8b6[_0x17bce1['status']]);
else{
for(_0x5b62de in _0x1ce8b6)_0x11cc4c[_0x5b62de]=[_0x11cc4c[_0x5b62de],_0x1ce8b6[_0x5b62de]];

}
}return this;

},'abort':function(_0x2171ef){
return _0x2171ef=_0x2171ef||_0xba0dc2,(_0x250213&&_0x250213['abort'](_0x2171ef),_0x27bcc7(0x0,_0x2171ef),this);

}
};
if(_0x5bc4c3['promise'](_0x17bce1),_0x417290['url']=((_0x654941||_0x417290['url']||_0x32d110['href'])+'')['replace'](_0x1b640e,_0x32d110['protocol']+'//'),_0x417290['type']=_0x11cf5f['method']||_0x11cf5f['type']||_0x417290['method']||_0x417290['type'],_0x417290['dataTypes']=(_0x417290['dataType']||'*')['toLowerCase']()['match'](_0x400145)||[''],null==_0x417290['crossDomain']){
_0x3cd770=_0x20e6aa['createElement']('a');
try{
_0x3cd770['href']=_0x417290['url'],_0x3cd770['href']=_0x3cd770['href'],_0x417290['crossDomain']=_0x5b9c6c['protocol']+'//'+_0x5b9c6c['host']!=_0x3cd770['protocol']+'//'+_0x3cd770['host'];

}catch(_0x1afd32){
_0x417290['crossDomain']=!0x0;

}
}if(_0x417290['data']&&_0x417290['processData']&&'string'!=typeof _0x417290['data']&&(_0x417290['data']=_0x2628cd['param'](_0x417290['data'],_0x417290['traditional'])),_0x486454(_0x4746ed,_0x417290,_0x11cf5f,_0x17bce1),_0x379eaa)return _0x17bce1;
(_0x4b7c47=_0x2628cd['event']&&_0x417290['global'])&&0x0===_0x2628cd['active']++&&_0x2628cd['event']['trigger']('ajaxStart'),_0x417290['type']=_0x417290['type']['toUpperCase'](),_0x417290['hasContent']=!_0x2207f0['test'](_0x417290['type']),_0xec0b80=_0x417290['url']['replace'](_0x1809f4,''),_0x417290['hasContent']?_0x417290['data']&&_0x417290['processData']&&0x0===(_0x417290['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x417290['data']=_0x417290['data']['replace'](_0x562973,'+')):(_0x4af51b=_0x417290['url']['slice'](_0xec0b80['length']),_0x417290['data']&&(_0xec0b80+=(_0x3be7d2['test'](_0xec0b80)?'&':'?')+_0x417290['data'],delete _0x417290['data']),!0x1===_0x417290['cache']&&(_0xec0b80=_0xec0b80['replace'](_0x11f699,'$1'),_0x4af51b=(_0x3be7d2['test'](_0xec0b80)?'&':'?')+'_='+_0x10cf71++ +_0x4af51b),_0x417290['url']=_0xec0b80+_0x4af51b),_0x417290['ifModified']&&(_0x2628cd['lastModified'][_0xec0b80]&&_0x17bce1['setRequestHeader']('If-Modified-Since',_0x2628cd['lastModified'][_0xec0b80]),_0x2628cd['etag'][_0xec0b80]&&_0x17bce1['setRequestHeader']('If-None-Match',_0x2628cd['etag'][_0xec0b80])),(_0x417290['data']&&_0x417290['hasContent']&&!0x1!==_0x417290['contentType']||_0x11cf5f['contentType'])&&_0x17bce1['setRequestHeader']('Content-Type',_0x417290['contentType']),_0x17bce1['setRequestHeader']('Accept',_0x417290['dataTypes'][0x0]&&_0x417290['accepts'][_0x417290['dataTypes'][0x0]]?_0x417290['accepts'][_0x417290['dataTypes'][0x0]]+('*'!==_0x417290['dataTypes'][0x0]?',\x20'+_0x2fcea6+';
\x20q=0.01':''):_0x417290['accepts']['*']);
for(_0x1f4690 in _0x417290['headers'])_0x17bce1['setRequestHeader'](_0x1f4690,_0x417290['headers'][_0x1f4690]);
if(_0x417290['beforeSend']&&(!0x1===_0x417290['beforeSend']['call'](_0x3c0276,_0x17bce1,_0x417290)||_0x379eaa))return _0x17bce1['abort']();
if(_0xba0dc2='abort',_0x4fa848['add'](_0x417290['complete']),_0x17bce1['done'](_0x417290['success']),_0x17bce1['fail'](_0x417290['error']),_0x250213=_0x486454(_0x3b463b,_0x417290,_0x11cf5f,_0x17bce1)){
if(_0x17bce1['readyState']=0x1,_0x4b7c47&&_0x390087['trigger']('ajaxSend',[_0x17bce1,_0x417290]),_0x379eaa)return _0x17bce1;
_0x417290['async']&&0x0<_0x417290['timeout']&&(_0x196d6c=_0x5b2f6f['setTimeout'](function(){
_0x17bce1['abort']('timeout');

},_0x417290['timeout']));
try{
_0x379eaa=!0x1,_0x250213['send'](_0x1f9dab,_0x27bcc7);

}catch(_0x132bb8){
if(_0x379eaa)throw _0x132bb8;
_0x27bcc7(-0x1,_0x132bb8);

}
}else _0x27bcc7(-0x1,'No\x20Transport');
return _0x17bce1;

},'getJSON':function(_0x531d7f,_0xb139d9,_0x3f4a89){
return _0x2628cd['get'](_0x531d7f,_0xb139d9,_0x3f4a89,'json');

},'getScript':function(_0x188bae,_0x1a165a){
return _0x2628cd['get'](_0x188bae,void 0x0,_0x1a165a,'script');

}
}),_0x2628cd['each'](['get','post'],function(_0x210ef1,_0x5ee883){
_0x2628cd[_0x5ee883]=function(_0x42ba01,_0x412051,_0x2ea5ef,_0x39e1e0){
return _0x2628cd['isFunction'](_0x412051)&&(_0x39e1e0=_0x39e1e0||_0x2ea5ef,_0x2ea5ef=_0x412051,_0x412051=void 0x0),_0x2628cd['ajax'](_0x2628cd['extend']({
'url':_0x42ba01,'type':_0x5ee883,'dataType':_0x39e1e0,'data':_0x412051,'success':_0x2ea5ef
},_0x2628cd['isPlainObject'](_0x42ba01)&&_0x42ba01));

};

}),_0x2628cd['_evalUrl']=function(_0x34f748){
return _0x2628cd['ajax']({
'url':_0x34f748,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x2628cd['fn']['extend']({
'wrapAll':function(_0x46ab8d){
var _0x3da573;
return this[0x0]&&(_0x2628cd['isFunction'](_0x46ab8d)&&(_0x46ab8d=_0x46ab8d['call'](this[0x0])),_0x3da573=_0x2628cd(_0x46ab8d,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x3da573['insertBefore'](this[0x0]),_0x3da573['map'](function(){
for(var _0xe78c08=this;
_0xe78c08['firstElementChild'];
)_0xe78c08=_0xe78c08['firstElementChild'];
return _0xe78c08;

})['append'](this)),this;

},'wrapInner':function(_0x5312a2){
return _0x2628cd['isFunction'](_0x5312a2)?this['each'](function(_0x23d4d2){
_0x2628cd(this)['wrapInner'](_0x5312a2['call'](this,_0x23d4d2));

}):this['each'](function(){
var _0xf2e695=_0x2628cd(this),_0x42f763=_0xf2e695['contents']();
_0x42f763['length']?_0x42f763['wrapAll'](_0x5312a2):_0xf2e695['append'](_0x5312a2);

});

},'wrap':function(_0x1a7a7f){
var _0x5aa6e3=_0x2628cd['isFunction'](_0x1a7a7f);
return this['each'](function(_0x1d839b){
_0x2628cd(this)['wrapAll'](_0x5aa6e3?_0x1a7a7f['call'](this,_0x1d839b):_0x1a7a7f);

});

},'unwrap':function(_0x54ae9){
return this['parent'](_0x54ae9)['not']('body')['each'](function(){
_0x2628cd(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x2628cd['expr']['pseudos']['hidden']=function(_0x515d4e){
return!_0x2628cd['expr']['pseudos']['visible'](_0x515d4e);

},_0x2628cd['expr']['pseudos']['visible']=function(_0x3f4c22){
return!(!_0x3f4c22['offsetWidth']&&!_0x3f4c22['offsetHeight']&&!_0x3f4c22['getClientRects']()['length']);

},_0x2628cd['ajaxSettings']['xhr']=function(){
try{
return new _0x5b2f6f['XMLHttpRequest']();

}catch(_0x1d6473){

}
};
var _0x4afc00={
'0':0xc8,0x4c7:0xcc
},_0x59c6bf=_0x2628cd['ajaxSettings']['xhr']();
_0x3c9e57['cors']=!!_0x59c6bf&&'withCredentials'in _0x59c6bf,_0x3c9e57['ajax']=_0x59c6bf=!!_0x59c6bf,_0x2628cd['ajaxTransport'](function(_0x283b5d){
var _0x5aa08d,_0x36dc27;
if(_0x3c9e57['cors']||_0x59c6bf&&!_0x283b5d['crossDomain'])return{
'send':function(_0x2c68ec,_0x445fd5){
var _0x441727,_0x18771d=_0x283b5d['xhr']();
if(_0x18771d['open'](_0x283b5d['type'],_0x283b5d['url'],_0x283b5d['async'],_0x283b5d['username'],_0x283b5d['password']),_0x283b5d['xhrFields']){
for(_0x441727 in _0x283b5d['xhrFields'])_0x18771d[_0x441727]=_0x283b5d['xhrFields'][_0x441727];

}_0x283b5d['mimeType']&&_0x18771d['overrideMimeType']&&_0x18771d['overrideMimeType'](_0x283b5d['mimeType']),_0x283b5d['crossDomain']||_0x2c68ec['X-Requested-With']||(_0x2c68ec['X-Requested-With']='XMLHttpRequest');
for(_0x441727 in _0x2c68ec)_0x18771d['setRequestHeader'](_0x441727,_0x2c68ec[_0x441727]);
_0x5aa08d=function(_0x3697af){
return function(){
_0x5aa08d&&(_0x5aa08d=_0x36dc27=_0x18771d['onload']=_0x18771d['onerror']=_0x18771d['onabort']=_0x18771d['onreadystatechange']=null,'abort'===_0x3697af?_0x18771d['abort']():'error'===_0x3697af?'number'!=typeof _0x18771d['status']?_0x445fd5(0x0,'error'):_0x445fd5(_0x18771d['status'],_0x18771d['statusText']):_0x445fd5(_0x4afc00[_0x18771d['status']]||_0x18771d['status'],_0x18771d['statusText'],'text'!==(_0x18771d['responseType']||'text')||'string'!=typeof _0x18771d['responseText']?{
'binary':_0x18771d['response']
}:{
'text':_0x18771d['responseText']
},_0x18771d['getAllResponseHeaders']()));

};

},_0x18771d['onload']=_0x5aa08d(),_0x36dc27=_0x18771d['onerror']=_0x5aa08d('error'),void 0x0!==_0x18771d['onabort']?_0x18771d['onabort']=_0x36dc27:_0x18771d['onreadystatechange']=function(){
0x4===_0x18771d['readyState']&&_0x5b2f6f['setTimeout'](function(){
_0x5aa08d&&_0x36dc27();

});

},_0x5aa08d=_0x5aa08d('abort');
try{
_0x18771d['send'](_0x283b5d['hasContent']&&_0x283b5d['data']||null);

}catch(_0x3333ff){
if(_0x5aa08d)throw _0x3333ff;

}
},'abort':function(){
_0x5aa08d&&_0x5aa08d();

}
};

}),_0x2628cd['ajaxPrefilter'](function(_0x24a39c){
_0x24a39c['crossDomain']&&(_0x24a39c['contents']['script']=!0x1);

}),_0x2628cd['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x4adfb8){
return _0x2628cd['globalEval'](_0x4adfb8),_0x4adfb8;

}
}
}),_0x2628cd['ajaxPrefilter']('script',function(_0x4078ba){
void 0x0===_0x4078ba['cache']&&(_0x4078ba['cache']=!0x1),_0x4078ba['crossDomain']&&(_0x4078ba['type']='GET');

}),_0x2628cd['ajaxTransport']('script',function(_0x4acf34){
if(_0x4acf34['crossDomain']){
var _0x562326,_0x38dda1;
return{
'send':function(_0x37debc,_0x4773f7){
_0x562326=_0x2628cd('<script>')['prop']({
'charset':_0x4acf34['scriptCharset'],'src':_0x4acf34['url']
})['on']('load\x20error',_0x38dda1=function(_0x24d310){
_0x562326['remove'](),_0x38dda1=null,_0x24d310&&_0x4773f7('error'===_0x24d310['type']?0x194:0xc8,_0x24d310['type']);

}),_0x20e6aa['head']['appendChild'](_0x562326[0x0]);

},'abort':function(){
_0x38dda1&&_0x38dda1();

}
};

}
});
var _0x4702da=[],_0x358f8c=/(=)\?(?=&|$)|\?\?/;
_0x2628cd['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x34ac1a=_0x4702da['pop']()||_0x2628cd['expando']+'_'+_0x10cf71++;
return this[_0x34ac1a]=!0x0,_0x34ac1a;

}
}),_0x2628cd['ajaxPrefilter']('json\x20jsonp',function(_0x324554,_0x295454,_0x50f328){
var _0x5b894e,_0x3164a4,_0x4bd304,_0x478650=!0x1!==_0x324554['jsonp']&&(_0x358f8c['test'](_0x324554['url'])?'url':'string'==typeof _0x324554['data']&&0x0===(_0x324554['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x358f8c['test'](_0x324554['data'])&&'data');
if(_0x478650||'jsonp'===_0x324554['dataTypes'][0x0])return _0x5b894e=_0x324554['jsonpCallback']=_0x2628cd['isFunction'](_0x324554['jsonpCallback'])?_0x324554['jsonpCallback']():_0x324554['jsonpCallback'],_0x478650?_0x324554[_0x478650]=_0x324554[_0x478650]['replace'](_0x358f8c,'$1'+_0x5b894e):!0x1!==_0x324554['jsonp']&&(_0x324554['url']+=(_0x3be7d2['test'](_0x324554['url'])?'&':'?')+_0x324554['jsonp']+'='+_0x5b894e),_0x324554['converters']['script\x20json']=function(){
return _0x4bd304||_0x2628cd['error'](_0x5b894e+'\x20was\x20not\x20called'),_0x4bd304[0x0];

},_0x324554['dataTypes'][0x0]='json',_0x3164a4=_0x5b2f6f[_0x5b894e],_0x5b2f6f[_0x5b894e]=function(){
_0x4bd304=arguments;

},_0x50f328['always'](function(){
void 0x0===_0x3164a4?_0x2628cd(_0x5b2f6f)['removeProp'](_0x5b894e):_0x5b2f6f[_0x5b894e]=_0x3164a4,_0x324554[_0x5b894e]&&(_0x324554['jsonpCallback']=_0x295454['jsonpCallback'],_0x4702da['push'](_0x5b894e)),_0x4bd304&&_0x2628cd['isFunction'](_0x3164a4)&&_0x3164a4(_0x4bd304[0x0]),_0x4bd304=_0x3164a4=void 0x0;

}),'script';

});
var _0x6588dc=_0x3c9e57,_0x4116b0,_0x1fecb0=_0x20e6aa['implementation']['createHTMLDocument']('')['body'];
_0x4116b0=(_0x1fecb0['innerHTML']='<form></form><form></form>',0x2===_0x1fecb0['childNodes']['length']),_0x6588dc['createHTMLDocument']=_0x4116b0,_0x2628cd['parseHTML']=function(_0x317b56,_0x55a60b,_0x230782){
if('string'!=typeof _0x317b56)return[];
'boolean'==typeof _0x55a60b&&(_0x230782=_0x55a60b,_0x55a60b=!0x1);
var _0x66f5b2,_0x408dc4,_0x1a43ed;
return _0x55a60b||(_0x3c9e57['createHTMLDocument']?(_0x55a60b=_0x20e6aa['implementation']['createHTMLDocument'](''),_0x66f5b2=_0x55a60b['createElement']('base'),_0x66f5b2['href']=_0x20e6aa['location']['href'],_0x55a60b['head']['appendChild'](_0x66f5b2)):_0x55a60b=_0x20e6aa),_0x408dc4=_0x23052d['exec'](_0x317b56),_0x1a43ed=!_0x230782&&[],_0x408dc4?[_0x55a60b['createElement'](_0x408dc4[0x1])]:(_0x408dc4=_0x3ef73b([_0x317b56],_0x55a60b,_0x1a43ed),_0x1a43ed&&_0x1a43ed['length']&&_0x2628cd(_0x1a43ed)['remove'](),_0x2628cd['merge']([],_0x408dc4['childNodes']));

},_0x2628cd['fn']['load']=function(_0x58b866,_0x59dae3,_0x3b99f1){
var _0x1050d5,_0x34a46e,_0x580bde,_0x2e56f9=this,_0x2f8233=_0x58b866['indexOf']('\x20');
return-0x1<_0x2f8233&&(_0x1050d5=_0x4cc1b6(_0x58b866['slice'](_0x2f8233)),_0x58b866=_0x58b866['slice'](0x0,_0x2f8233)),_0x2628cd['isFunction'](_0x59dae3)?(_0x3b99f1=_0x59dae3,_0x59dae3=void 0x0):_0x59dae3&&'object'==typeof _0x59dae3&&(_0x34a46e='POST'),0x0<_0x2e56f9['length']&&_0x2628cd['ajax']({
'url':_0x58b866,'type':_0x34a46e||'GET','dataType':'html','data':_0x59dae3
})['done'](function(_0x3daa06){
_0x580bde=arguments,_0x2e56f9['html'](_0x1050d5?_0x2628cd('<div>')['append'](_0x2628cd['parseHTML'](_0x3daa06))['find'](_0x1050d5):_0x3daa06);

})['always'](_0x3b99f1&&function(_0x559af7,_0x13c929){
_0x2e56f9['each'](function(){
_0x3b99f1['apply'](this,_0x580bde||[_0x559af7['responseText'],_0x13c929,_0x559af7]);

});

}),this;

},_0x2628cd['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x202598,_0x13662d){
_0x2628cd['fn'][_0x13662d]=function(_0x1012b9){
return this['on'](_0x13662d,_0x1012b9);

};

}),_0x2628cd['expr']['pseudos']['animated']=function(_0x3ca860){
return _0x2628cd['grep'](_0x2628cd['timers'],function(_0x368f84){
return _0x3ca860===_0x368f84['elem'];

})['length'];

},_0x2628cd['offset']={
'setOffset':function(_0x2d4bb1,_0x336827,_0x2f467d){
var _0x135ad7,_0x1bd210,_0x124467,_0x4eec43,_0x2543da,_0x5bef56,_0x5bb394=_0x2628cd['css'](_0x2d4bb1,'position'),_0x95116b=_0x2628cd(_0x2d4bb1),_0x1f00ed={

};
'static'===_0x5bb394&&(_0x2d4bb1['style']['position']='relative'),_0x2543da=_0x95116b['offset'](),_0x124467=_0x2628cd['css'](_0x2d4bb1,'top'),_0x5bef56=_0x2628cd['css'](_0x2d4bb1,'left'),('absolute'===_0x5bb394||'fixed'===_0x5bb394)&&-0x1<(_0x124467+_0x5bef56)['indexOf']('auto')?(_0x135ad7=_0x95116b['position'](),_0x4eec43=_0x135ad7['top'],_0x1bd210=_0x135ad7['left']):(_0x4eec43=parseFloat(_0x124467)||0x0,_0x1bd210=parseFloat(_0x5bef56)||0x0),_0x2628cd['isFunction'](_0x336827)&&(_0x336827=_0x336827['call'](_0x2d4bb1,_0x2f467d,_0x2628cd['extend']({

},_0x2543da))),null!=_0x336827['top']&&(_0x1f00ed['top']=_0x336827['top']-_0x2543da['top']+_0x4eec43),null!=_0x336827['left']&&(_0x1f00ed['left']=_0x336827['left']-_0x2543da['left']+_0x1bd210),'using'in _0x336827?_0x336827['using']['call'](_0x2d4bb1,_0x1f00ed):_0x95116b['css'](_0x1f00ed);

}
},_0x2628cd['fn']['extend']({
'offset':function(_0x40b364){
if(arguments['length'])return void 0x0===_0x40b364?this:this['each'](function(_0x4a2079){
_0x2628cd['offset']['setOffset'](this,_0x40b364,_0x4a2079);

});
var _0x403ee5,_0xd3f9a,_0x2ad8ad,_0x442007,_0x59a643=this[0x0];
if(_0x59a643)return _0x59a643['getClientRects']()['length']?(_0x2ad8ad=_0x59a643['getBoundingClientRect'](),_0x403ee5=_0x59a643['ownerDocument'],_0xd3f9a=_0x403ee5['documentElement'],_0x442007=_0x403ee5['defaultView'],{
'top':_0x2ad8ad['top']+_0x442007['pageYOffset']-_0xd3f9a['clientTop'],'left':_0x2ad8ad['left']+_0x442007['pageXOffset']-_0xd3f9a['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x212372,_0x902eff,_0x1619d4=this[0x0],_0x371348={
'top':0x0,'left':0x0
};
return'fixed'===_0x2628cd['css'](_0x1619d4,'position')?_0x902eff=_0x1619d4['getBoundingClientRect']():(_0x212372=this['offsetParent'](),_0x902eff=this['offset'](),_0x449c7d(_0x212372[0x0],'html')||(_0x371348=_0x212372['offset']()),_0x371348={
'top':_0x371348['top']+_0x2628cd['css'](_0x212372[0x0],'borderTopWidth',!0x0),'left':_0x371348['left']+_0x2628cd['css'](_0x212372[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x902eff['top']-_0x371348['top']-_0x2628cd['css'](_0x1619d4,'marginTop',!0x0),'left':_0x902eff['left']-_0x371348['left']-_0x2628cd['css'](_0x1619d4,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x4ac3fb=this['offsetParent'];
_0x4ac3fb&&'static'===_0x2628cd['css'](_0x4ac3fb,'position');
)_0x4ac3fb=_0x4ac3fb['offsetParent'];
return _0x4ac3fb||_0x40af24;

});

}
}),_0x2628cd['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x4e20b0,_0xc6d9aa){
var _0x414af3='pageYOffset'===_0xc6d9aa;
_0x2628cd['fn'][_0x4e20b0]=function(_0xc7a1b6){
return _0x39187b(this,function(_0x299bff,_0x3ef3c3,_0x418658){
var _0x518365;
return _0x2628cd['isWindow'](_0x299bff)?_0x518365=_0x299bff:0x9===_0x299bff['nodeType']&&(_0x518365=_0x299bff['defaultView']),void 0x0===_0x418658?_0x518365?_0x518365[_0xc6d9aa]:_0x299bff[_0x3ef3c3]:void(_0x518365?_0x518365['scrollTo'](_0x414af3?_0x518365['pageXOffset']:_0x418658,_0x414af3?_0x418658:_0x518365['pageYOffset']):_0x299bff[_0x3ef3c3]=_0x418658);

},_0x4e20b0,_0xc7a1b6,arguments['length']);

};

}),_0x2628cd['each'](['top','left'],function(_0x3c965b,_0x1ee5b3){
_0x2628cd['cssHooks'][_0x1ee5b3]=_0xea022d(_0x3c9e57['pixelPosition'],function(_0x44a1af,_0x216709){
if(_0x216709)return _0x216709=_0x20b1c5(_0x44a1af,_0x1ee5b3),_0x41754f['test'](_0x216709)?_0x2628cd(_0x44a1af)['position']()[_0x1ee5b3]+'px':_0x216709;

});

}),_0x2628cd['each']({
'Height':'height','Width':'width'
},function(_0x4625ab,_0x3a8a29){
_0x2628cd['each']({
'padding':'inner'+_0x4625ab,'content':_0x3a8a29,'':'outer'+_0x4625ab
},function(_0xa5ef9b,_0x293a15){
_0x2628cd['fn'][_0x293a15]=function(_0x36b1c9,_0x3c0aca){
var _0x148342=arguments['length']&&(_0xa5ef9b||'boolean'!=typeof _0x36b1c9),_0x237597=_0xa5ef9b||(!0x0===_0x36b1c9||!0x0===_0x3c0aca?'margin':'border');
return _0x39187b(this,function(_0x2ca0ba,_0x53287a,_0x20a9c4){
var _0xe66414;
return _0x2628cd['isWindow'](_0x2ca0ba)?0x0===_0x293a15['indexOf']('outer')?_0x2ca0ba['inner'+_0x4625ab]:_0x2ca0ba['document']['documentElement']['client'+_0x4625ab]:0x9===_0x2ca0ba['nodeType']?(_0xe66414=_0x2ca0ba['documentElement'],Math['max'](_0x2ca0ba['body']['scroll'+_0x4625ab],_0xe66414['scroll'+_0x4625ab],_0x2ca0ba['body']['offset'+_0x4625ab],_0xe66414['offset'+_0x4625ab],_0xe66414['client'+_0x4625ab])):void 0x0===_0x20a9c4?_0x2628cd['css'](_0x2ca0ba,_0x53287a,_0x237597):_0x2628cd['style'](_0x2ca0ba,_0x53287a,_0x20a9c4,_0x237597);

},_0x3a8a29,_0x148342?_0x36b1c9:void 0x0,_0x148342);

};

});

}),_0x2628cd['fn']['extend']({
'bind':function(_0x46e853,_0x4fa525,_0x22f68d){
return this['on'](_0x46e853,null,_0x4fa525,_0x22f68d);

},'unbind':function(_0x15cab0,_0x2ae85d){
return this['off'](_0x15cab0,null,_0x2ae85d);

},'delegate':function(_0x1b261f,_0x1ac483,_0x183d25,_0x31a4eb){
return this['on'](_0x1ac483,_0x1b261f,_0x183d25,_0x31a4eb);

},'undelegate':function(_0x2c84b8,_0x1dc343,_0x4caf6e){
return 0x1===arguments['length']?this['off'](_0x2c84b8,'**'):this['off'](_0x1dc343,_0x2c84b8||'**',_0x4caf6e);

}
}),_0x2628cd['holdReady']=function(_0x5e9c71){
_0x5e9c71?_0x2628cd['readyWait']++:_0x2628cd['ready'](!0x0);

},_0x2628cd['isArray']=Array['isArray'],_0x2628cd['parseJSON']=JSON['parse'],_0x2628cd['nodeName']=_0x449c7d,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x2628cd;

});
var _0x54efd4=_0x5b2f6f['jQuery'],_0x3b5529=_0x5b2f6f['$'];
return _0x2628cd['noConflict']=function(_0x9a24b0){
return _0x5b2f6f['$']===_0x2628cd&&(_0x5b2f6f['$']=_0x3b5529),_0x9a24b0&&_0x5b2f6f['jQuery']===_0x2628cd&&(_0x5b2f6f['jQuery']=_0x54efd4),_0x2628cd;

},_0x13a65a||(_0x5b2f6f['jQuery']=_0x5b2f6f['$']=_0x2628cd),_0x2628cd;

});
function getInternetExplorerVersion(){
var _0x2eb8fc=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x2eb8fc=parseFloat(RegExp['$1'])),_0x2eb8fc;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x23b785){
for(var _0x52ec15=window['location']['search']['substring'](0x1)['split']('&'),_0x3fba81=0x0;
_0x3fba81<_0x52ec15['length'];
_0x3fba81++){
var _0x44bb4e=_0x52ec15[_0x3fba81]['match'](/([^=]+?)=(.+)/);
if(_0x44bb4e&&decodeURIComponent(_0x44bb4e[0x1])==_0x23b785)return decodeURIComponent(_0x44bb4e[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x413e4a,_0x243fa4){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x243fa4||null,this['settings']={

};
for(var _0x1a1279 in this['defaults'])this['settings'][_0x1a1279]=this['defaults'][_0x1a1279];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x413e4a)){
for(var _0x192b73 in _0x413e4a)this['settings'][_0x192b73]=_0x413e4a[_0x192b73];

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
var _0x54a293=this,_0x3e0631=this['settings'],_0x452ce1={

},_0x5a395b;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x452ce1=jukebox['Manager']['features']);
if(!0x0===_0x452ce1['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x26b47e=function(_0xcfe246){
_0x54a293['__addToManager'](_0xcfe246);

};
this['context']['addEventListener']('canplaythrough',_0x26b47e,!0x0),window['setTimeout'](function(){
_0x54a293['context']['removeEventListener']('canplaythrough',_0x26b47e,!0x0),_0x26b47e('timeout');

},_0x3e0631['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x5a395b in this['HTML5API'])this[_0x5a395b]=this['HTML5API'][_0x5a395b];
0x1<_0x452ce1['channels']?!0x0===_0x3e0631['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x3e0631['spritemap'][_0x3e0631['autoplay']]&&this['play'](_0x3e0631['autoplay']):0x1===_0x452ce1['channels']&&void 0x0!==_0x3e0631['spritemap'][_0x3e0631['autoplay']]&&(this['backgroundMusic']=_0x3e0631['spritemap'][_0x3e0631['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x3e0631['autoplay'])),0x1==_0x452ce1['channels']&&!0x0!==_0x3e0631['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x54a293['isPlaying']&&(_0x54a293['pause'](),_0x54a293['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x54a293['__wasAutoPaused']&&(_0x54a293['resume'](),delete _0x54a293['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x452ce1['flashaudio']){
for(_0x5a395b in this['FLASHAPI'])this[_0x5a395b]=this['FLASHAPI'][_0x5a395b];
_0x452ce1=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x3e0631['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x452ce1),!0x0===_0x3e0631['autoplay']?this['play'](0x0):_0x3e0631['spritemap'][_0x3e0631['autoplay']]&&this['play'](_0x3e0631['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x2986bd){
var _0x415386,_0x56b34b=this['settings']['flashMediaElement'],_0x2d756c,_0x5d4eb2={
'flashvars':_0x2986bd['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x415386=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x415386);
var _0xdac862=document['createElement']('object');
_0xdac862['id']='jukebox-flashstream-'+this['id'],_0xdac862['setAttribute']('type','application/x-shockwave-flash'),_0xdac862['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0xdac862['setAttribute']('width','0'),_0xdac862['setAttribute']('height','0'),_0x5d4eb2['movie']=_0x56b34b+'?x='+(Date['now']?Date['now']():+new Date()),_0x5d4eb2['flashvars']=_0x2986bd['join']('&amp;
');
for(_0x2d756c in _0x5d4eb2)_0x2986bd=document['createElement']('param'),_0x2986bd['setAttribute']('name',_0x2d756c),_0x2986bd['setAttribute']('value',_0x5d4eb2[_0x2d756c]),_0xdac862['appendChild'](_0x2986bd);
_0x415386['outerHTML']=_0xdac862['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x415386=document['createElement']('embed'),_0x415386['id']='jukebox-flashstream-'+this['id'],_0x415386['setAttribute']('type','application/x-shockwave-flash'),_0x415386['setAttribute']('width','100'),_0x415386['setAttribute']('height','100'),_0x5d4eb2['play']=!0x1,_0x5d4eb2['loop']=!0x1,_0x5d4eb2['src']=_0x56b34b+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x2d756c in _0x5d4eb2)_0x415386['setAttribute'](_0x2d756c,_0x5d4eb2[_0x2d756c]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x415386),this['context']=_0x415386;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x481df0=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x481df0,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x481df0-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0xb81ef7,_0xfff05d){
if(null!==this['isPlaying']&&!0x0!==_0xfff05d)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0xb81ef7,this['id']);
else{
var _0x346571=this['settings']['spritemap'],_0x11e453;
if(void 0x0!==_0x346571[_0xb81ef7])_0x11e453=_0x346571[_0xb81ef7]['start'];
else{
if('number'===typeof _0xb81ef7){
_0x11e453=_0xb81ef7;
for(var _0x578d1b in _0x346571)if(_0x11e453>=_0x346571[_0x578d1b]['start']&&_0x11e453<=_0x346571[_0x578d1b]['end']){
_0xb81ef7=_0x578d1b;
break;

}
}
}void 0x0!==_0x11e453&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x346571[_0xb81ef7])&&(this['isPlaying']=this['settings']['spritemap'][_0xb81ef7],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x11e453));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x2b9b8e){
_0x2b9b8e='number'===typeof _0x2b9b8e?_0x2b9b8e:this['__lastPosition'];
if(null!==_0x2b9b8e)return this['play'](_0x2b9b8e),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x3fbb76){
return this['context']['volume']=_0x3fbb76,0.0001>Math['abs'](this['context']['volume']-_0x3fbb76)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x21a897){
try{
return this['context']['currentTime']=_0x21a897,!0x0;

}catch(_0x4d7224){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x3ad087){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x3ad087),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x351714){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x351714):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x462303){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x269e71 in this['defaults'])this['settings'][_0x269e71]=this['defaults'][_0x269e71];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x462303)){
for(var _0x4f8301 in _0x462303)this['settings'][_0x4f8301]=_0x462303[_0x4f8301];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x36a022=window['Audio']&&new Audio();
if(_0x36a022&&_0x36a022['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x302feb=[{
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
}],_0x4fd8a6,_0xa6cc53,_0xf61d26=0x0,_0x268832=_0x302feb['length'];
_0xf61d26<_0x268832;
_0xf61d26++)if(_0xa6cc53=_0x302feb[_0xf61d26]['e'],_0x302feb[_0xf61d26]['m']['length']&&'object'===typeof _0x302feb[_0xf61d26]['m']){
for(var _0x280df3=0x0,_0x278681=_0x302feb[_0xf61d26]['m']['length'];
_0x280df3<_0x278681;
_0x280df3++)if(_0x4fd8a6=_0x302feb[_0xf61d26]['m'][_0x280df3],''!==_0x36a022['canPlayType'](_0x4fd8a6)){
this['codecs'][_0xa6cc53]=_0x4fd8a6;
break;

}else this['codecs'][_0xa6cc53]||(this['codecs'][_0xa6cc53]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x36a022['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x36a022['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x2bb1df){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x273286){
return this['__players']&&void 0x0!==this['__players'][_0x273286]?this['__players'][_0x273286]:null;

},'__getClone':function(_0x5eebfb,_0x31998a){
for(var _0x484738 in this['__clones']){
var _0x58ebfe=this['__clones'][_0x484738];
if(null===_0x58ebfe['isPlaying']&&_0x58ebfe['origin']===_0x5eebfb)return _0x58ebfe;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x31998a)){
_0x484738={

};
for(var _0x2bc502 in _0x31998a)_0x484738[_0x2bc502]=_0x31998a[_0x2bc502];
return _0x484738['autoplay']=!0x1,_0x2bc502=new jukebox['Player'](_0x484738,_0x5eebfb),_0x2bc502['isClone']=!0x0,_0x2bc502['wasReady']=!0x1,this['__clones'][_0x2bc502['id']]=_0x2bc502;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x2609fe=this['__queue'][0x0],_0x31c9d4=this['__getPlayerById'](_0x2609fe['origin']);
if(null!==_0x31c9d4){
var _0x3b326c=this['__getClone'](_0x2609fe['origin'],_0x31c9d4['settings']);
null!==_0x3b326c&&(!0x0===this['features']['volume']&&(_0x31c9d4=this['__players'][_0x2609fe['origin']])&&_0x3b326c['setVolume'](_0x31c9d4['getVolume']()),this['add'](_0x3b326c),_0x3b326c['play'](_0x2609fe['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x3b326c in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x2609fe=this['__queue'][0x0],_0x31c9d4=this['__getPlayerById'](_0x2609fe['origin']),null!==_0x31c9d4&&_0x31c9d4['play'](_0x2609fe['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x2609fe=this['__players'][_0x3b326c],_0x31c9d4=_0x2609fe['getCurrentTime']()||0x0,_0x2609fe['isPlaying']&&!0x1===_0x2609fe['wasReady']?_0x2609fe['wasReady']=_0x2609fe['setCurrentTime'](_0x2609fe['isPlaying']['start']):_0x2609fe['isPlaying']&&!0x0===_0x2609fe['wasReady']?_0x31c9d4>_0x2609fe['isPlaying']['end']&&(!0x0===_0x2609fe['isPlaying']['loop']?_0x2609fe['play'](_0x2609fe['isPlaying']['start'],!0x0):_0x2609fe['stop']()):_0x2609fe['isClone']&&null===_0x2609fe['isPlaying']?this['remove'](_0x2609fe):void 0x0!==_0x2609fe['backgroundMusic']&&null===_0x2609fe['isPlaying']&&_0x31c9d4>_0x2609fe['backgroundMusic']['end']&&_0x2609fe['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x3690b5){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x3690b5)&&(_0x3690b5=[_0x3690b5]);
for(var _0x340eba=0x0,_0x389d7e=_0x3690b5['length'];
_0x340eba<_0x389d7e;
_0x340eba++){
var _0x499116=_0x3690b5[_0x340eba],_0xcdfe13=_0x499116['match'](/\.([^\.]*)$/)[0x1];
if(_0xcdfe13&&this['codecs'][_0xcdfe13])return _0x499116;

}return null;

},'add':function(_0x506a37){
return _0x506a37 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x506a37['id']]?(this['__playersLength']++,this['__players'][_0x506a37['id']]=_0x506a37,!0x0):!0x1;

},'remove':function(_0x353d20){
return _0x353d20 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x353d20['id']]?(this['__playersLength']--,delete this['__players'][_0x353d20['id']],!0x0):!0x1;

},'addToQueue':function(_0xec7c75,_0x15cb42){
return('string'===typeof _0xec7c75||'number'===typeof _0xec7c75)&&void 0x0!==this['__players'][_0x15cb42]?(this['__queue']['push']({
'pointer':_0xec7c75,'origin':_0x15cb42
}),!0x0):!0x1;

}
},(function(){
var _0x2a3d1f=function(){
this['init']();

};
_0x2a3d1f['prototype']={
'init':function(){
var _0x95d48e=this||_0x437df1;
return _0x95d48e['_counter']=0x3e8,_0x95d48e['_html5AudioPool']=[],_0x95d48e['html5PoolSize']=0xa,_0x95d48e['_codecs']={

},_0x95d48e['_howls']=[],_0x95d48e['_muted']=!0x1,_0x95d48e['_volume']=0x1,_0x95d48e['_canPlayEvent']='canplaythrough',_0x95d48e['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x95d48e['masterGain']=null,_0x95d48e['noAudio']=!0x1,_0x95d48e['usingWebAudio']=!0x0,_0x95d48e['autoSuspend']=!0x1,_0x95d48e['ctx']=null,_0x95d48e['autoUnlock']=!0x0,_0x95d48e['_setup'](),_0x95d48e;

},'volume':function(_0x1e924c){
var _0x41f52=this||_0x437df1;
_0x1e924c=parseFloat(_0x1e924c),_0x41f52['ctx']||_0x35219a();
if('undefined'!==typeof _0x1e924c&&0x0<=_0x1e924c&&0x1>=_0x1e924c){
_0x41f52['_volume']=_0x1e924c;
if(_0x41f52['_muted'])return _0x41f52;
_0x41f52['usingWebAudio']&&_0x41f52['masterGain']['gain']['setValueAtTime'](_0x1e924c,_0x437df1['ctx']['currentTime']);
for(var _0x476e8a=0x0;
_0x476e8a<_0x41f52['_howls']['length'];
_0x476e8a++)if(!_0x41f52['_howls'][_0x476e8a]['_webAudio'])for(var _0x32e234=_0x41f52['_howls'][_0x476e8a]['_getSoundIds'](),_0x3a2139=0x0;
_0x3a2139<_0x32e234['length'];
_0x3a2139++){
var _0x51facb=_0x41f52['_howls'][_0x476e8a]['_soundById'](_0x32e234[_0x3a2139]);
_0x51facb&&_0x51facb['_node']&&(_0x51facb['_node']['volume']=_0x51facb['_volume']*_0x1e924c);

}return _0x41f52;

}return _0x41f52['_volume'];

},'mute':function(_0x17525d){
var _0x3e1a14=this||_0x437df1;
_0x3e1a14['ctx']||_0x35219a(),_0x3e1a14['_muted']=_0x17525d,_0x3e1a14['usingWebAudio']&&_0x3e1a14['masterGain']['gain']['setValueAtTime'](_0x17525d?0x0:_0x3e1a14['_volume'],_0x437df1['ctx']['currentTime']);
for(var _0x580131=0x0;
_0x580131<_0x3e1a14['_howls']['length'];
_0x580131++)if(!_0x3e1a14['_howls'][_0x580131]['_webAudio'])for(var _0x1e9914=_0x3e1a14['_howls'][_0x580131]['_getSoundIds'](),_0x44ce9c=0x0;
_0x44ce9c<_0x1e9914['length'];
_0x44ce9c++){
var _0x105fc0=_0x3e1a14['_howls'][_0x580131]['_soundById'](_0x1e9914[_0x44ce9c]);
_0x105fc0&&_0x105fc0['_node']&&(_0x105fc0['_node']['muted']=_0x17525d?!0x0:_0x105fc0['_muted']);

}return _0x3e1a14;

},'stop':function(){
for(var _0x11eb94=this||_0x437df1,_0x19f81b=0x0;
_0x19f81b<_0x11eb94['_howls']['length'];
_0x19f81b++)_0x11eb94['_howls'][_0x19f81b]['stop']();
return _0x11eb94;

},'unload':function(){
for(var _0x379f69=this||_0x437df1,_0x4bfa86=_0x379f69['_howls']['length']-0x1;
0x0<=_0x4bfa86;
_0x4bfa86--)_0x379f69['_howls'][_0x4bfa86]['unload']();
return _0x379f69['usingWebAudio']&&_0x379f69['ctx']&&'undefined'!==typeof _0x379f69['ctx']['close']&&(_0x379f69['ctx']['close'](),_0x379f69['ctx']=null,_0x35219a()),_0x379f69;

},'codecs':function(_0x534f7c){
return(this||_0x437df1)['_codecs'][_0x534f7c['replace'](/^x-/,'')];

},'_setup':function(){
var _0x489518=this||_0x437df1;
_0x489518['state']=_0x489518['ctx']?_0x489518['ctx']['state']||'suspended':'suspended',_0x489518['_autoSuspend']();
if(!_0x489518['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x5ecead=new Audio();
'undefined'===typeof _0x5ecead['oncanplaythrough']&&(_0x489518['_canPlayEvent']='canplay');

}catch(_0x190e07){
_0x489518['noAudio']=!0x0;

}else _0x489518['noAudio']=!0x0;

}try{
_0x5ecead=new Audio(),_0x5ecead['muted']&&(_0x489518['noAudio']=!0x0);

}catch(_0x43939e){

}return _0x489518['noAudio']||_0x489518['_setupCodecs'](),_0x489518;

},'_setupCodecs':function(){
var _0x5e3c12=this||_0x437df1,_0x3b4fbf=null;
try{
_0x3b4fbf='undefined'!==typeof Audio?new Audio():null;

}catch(_0x236f8e){
return _0x5e3c12;

}if(!_0x3b4fbf||'function'!==typeof _0x3b4fbf['canPlayType'])return _0x5e3c12;
var _0x4a039f=_0x3b4fbf['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x1e57ce=_0x5e3c12['_navigator']&&_0x5e3c12['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x1e57ce=_0x1e57ce&&0x21>parseInt(_0x1e57ce[0x0]['split']('/')[0x1],0xa);
return _0x5e3c12['_codecs']={
'mp3':!(_0x1e57ce||!_0x4a039f&&!_0x3b4fbf['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x4a039f,'opus':!!_0x3b4fbf['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x3b4fbf['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x3b4fbf['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x3b4fbf['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x3b4fbf['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x3b4fbf['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x3b4fbf['canPlayType']('audio/x-m4a;
')||_0x3b4fbf['canPlayType']('audio/m4a;
')||_0x3b4fbf['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x3b4fbf['canPlayType']('audio/x-m4b;
')||_0x3b4fbf['canPlayType']('audio/m4b;
')||_0x3b4fbf['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x3b4fbf['canPlayType']('audio/x-mp4;
')||_0x3b4fbf['canPlayType']('audio/mp4;
')||_0x3b4fbf['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x3b4fbf['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x3b4fbf['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x3b4fbf['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x3b4fbf['canPlayType']('audio/x-flac;
')||_0x3b4fbf['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x5e3c12;

},'_unlockAudio':function(){
var _0x244640=this||_0x437df1;
if(!_0x244640['_audioUnlocked']&&_0x244640['ctx']){
_0x244640['_audioUnlocked']=!0x1,_0x244640['autoUnlock']=!0x1,!_0x244640['_mobileUnloaded']&&0xac44!==_0x244640['ctx']['sampleRate']&&(_0x244640['_mobileUnloaded']=!0x0,_0x244640['unload']()),_0x244640['_scratchBuffer']=_0x244640['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x428e16=function(){
for(;
_0x244640['_html5AudioPool']['length']<_0x244640['html5PoolSize'];
)try{
var _0x54139a=new Audio();
_0x54139a['_unlocked']=!0x0,_0x244640['_releaseHtml5Audio'](_0x54139a);

}catch(_0x1877d6){
_0x244640['noAudio']=!0x0;
break;

}for(_0x54139a=0x0;
_0x54139a<_0x244640['_howls']['length'];
_0x54139a++)if(!_0x244640['_howls'][_0x54139a]['_webAudio'])for(var _0x331432=_0x244640['_howls'][_0x54139a]['_getSoundIds'](),_0x42c7be=0x0;
_0x42c7be<_0x331432['length'];
_0x42c7be++){
var _0x5c72f0=_0x244640['_howls'][_0x54139a]['_soundById'](_0x331432[_0x42c7be]);
_0x5c72f0&&_0x5c72f0['_node']&&!_0x5c72f0['_node']['_unlocked']&&(_0x5c72f0['_node']['_unlocked']=!0x0,_0x5c72f0['_node']['load']());

}_0x244640['_autoResume']();
var _0x79c806=_0x244640['ctx']['createBufferSource']();
_0x79c806['buffer']=_0x244640['_scratchBuffer'],_0x79c806['connect'](_0x244640['ctx']['destination']),'undefined'===typeof _0x79c806['start']?_0x79c806['noteOn'](0x0):_0x79c806['start'](0x0),'function'===typeof _0x244640['ctx']['resume']&&_0x244640['ctx']['resume'](),_0x79c806['onended']=function(){
_0x79c806['disconnect'](0x0),_0x244640['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x428e16,!0x0),document['removeEventListener']('touchend',_0x428e16,!0x0),document['removeEventListener']('click',_0x428e16,!0x0);
for(var _0xaff90f=0x0;
_0xaff90f<_0x244640['_howls']['length'];
_0xaff90f++)_0x244640['_howls'][_0xaff90f]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x428e16,!0x0),document['addEventListener']('touchend',_0x428e16,!0x0),document['addEventListener']('click',_0x428e16,!0x0),_0x244640;

}
},'_obtainHtml5Audio':function(){
var _0x3f4e85=this||_0x437df1;
if(_0x3f4e85['_html5AudioPool']['length'])return _0x3f4e85['_html5AudioPool']['pop']();
return(_0x3f4e85=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x3f4e85 instanceof Promise||'function'===typeof _0x3f4e85['then'])&&_0x3f4e85['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x3a03ad){
var _0x5d6d03=this||_0x437df1;
return _0x3a03ad['_unlocked']&&_0x5d6d03['_html5AudioPool']['push'](_0x3a03ad),_0x5d6d03;

},'_autoSuspend':function(){
var _0x35197e=this;
if(_0x35197e['autoSuspend']&&_0x35197e['ctx']&&'undefined'!==typeof _0x35197e['ctx']['suspend']&&_0x437df1['usingWebAudio']){
for(var _0x55d2bc=0x0;
_0x55d2bc<_0x35197e['_howls']['length'];
_0x55d2bc++)if(_0x35197e['_howls'][_0x55d2bc]['_webAudio']){
for(var _0x1948ef=0x0;
_0x1948ef<_0x35197e['_howls'][_0x55d2bc]['_sounds']['length'];
_0x1948ef++)if(!_0x35197e['_howls'][_0x55d2bc]['_sounds'][_0x1948ef]['_paused'])return _0x35197e;

}return _0x35197e['_suspendTimer']&&clearTimeout(_0x35197e['_suspendTimer']),_0x35197e['_suspendTimer']=setTimeout(function(){
if(_0x35197e['autoSuspend']){
_0x35197e['_suspendTimer']=null,_0x35197e['state']='suspending';
var _0x541d34=function(){
_0x35197e['state']='suspended',_0x35197e['_resumeAfterSuspend']&&(delete _0x35197e['_resumeAfterSuspend'],_0x35197e['_autoResume']());

};
_0x35197e['ctx']['suspend']()['then'](_0x541d34,_0x541d34);

}
},0x7530),_0x35197e;

}
},'_autoResume':function(){
var _0xb23567=this;
if(_0xb23567['ctx']&&'undefined'!==typeof _0xb23567['ctx']['resume']&&_0x437df1['usingWebAudio'])return'running'===_0xb23567['state']&&'interrupted'!==_0xb23567['ctx']['state']&&_0xb23567['_suspendTimer']?(clearTimeout(_0xb23567['_suspendTimer']),_0xb23567['_suspendTimer']=null):'suspended'===_0xb23567['state']||'running'===_0xb23567['state']&&'interrupted'===_0xb23567['ctx']['state']?(_0xb23567['ctx']['resume']()['then'](function(){
_0xb23567['state']='running';
for(var _0x1551b4=0x0;
_0x1551b4<_0xb23567['_howls']['length'];
_0x1551b4++)_0xb23567['_howls'][_0x1551b4]['_emit']('resume');

}),_0xb23567['_suspendTimer']&&(clearTimeout(_0xb23567['_suspendTimer']),_0xb23567['_suspendTimer']=null)):'suspending'===_0xb23567['state']&&(_0xb23567['_resumeAfterSuspend']=!0x0),_0xb23567;

}
};
var _0x437df1=new _0x2a3d1f(),_0x40cd05=function(_0xb3fd68){
!_0xb3fd68['src']||0x0===_0xb3fd68['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0xb3fd68);

};
_0x40cd05['prototype']={
'init':function(_0x15358f){
var _0x239998=this;
return _0x437df1['ctx']||_0x35219a(),_0x239998['_autoplay']=_0x15358f['autoplay']||!0x1,_0x239998['_format']='string'!==typeof _0x15358f['format']?_0x15358f['format']:[_0x15358f['format']],_0x239998['_html5']=_0x15358f['html5']||!0x1,_0x239998['_muted']=_0x15358f['mute']||!0x1,_0x239998['_loop']=_0x15358f['loop']||!0x1,_0x239998['_pool']=_0x15358f['pool']||0x5,_0x239998['_preload']='boolean'===typeof _0x15358f['preload']||'metadata'===_0x15358f['preload']?_0x15358f['preload']:!0x0,_0x239998['_rate']=_0x15358f['rate']||0x1,_0x239998['_sprite']=_0x15358f['sprite']||{

},_0x239998['_src']='string'!==typeof _0x15358f['src']?_0x15358f['src']:[_0x15358f['src']],_0x239998['_volume']=void 0x0!==_0x15358f['volume']?_0x15358f['volume']:0x1,_0x239998['_xhr']={
'method':_0x15358f['xhr']&&_0x15358f['xhr']['method']?_0x15358f['xhr']['method']:'GET','headers':_0x15358f['xhr']&&_0x15358f['xhr']['headers']?_0x15358f['xhr']['headers']:null,'withCredentials':_0x15358f['xhr']&&_0x15358f['xhr']['withCredentials']?_0x15358f['xhr']['withCredentials']:!0x1
},_0x239998['_duration']=0x0,_0x239998['_state']='unloaded',_0x239998['_sounds']=[],_0x239998['_endTimers']={

},_0x239998['_queue']=[],_0x239998['_playLock']=!0x1,_0x239998['_onend']=_0x15358f['onend']?[{
'fn':_0x15358f['onend']
}]:[],_0x239998['_onfade']=_0x15358f['onfade']?[{
'fn':_0x15358f['onfade']
}]:[],_0x239998['_onload']=_0x15358f['onload']?[{
'fn':_0x15358f['onload']
}]:[],_0x239998['_onloaderror']=_0x15358f['onloaderror']?[{
'fn':_0x15358f['onloaderror']
}]:[],_0x239998['_onplayerror']=_0x15358f['onplayerror']?[{
'fn':_0x15358f['onplayerror']
}]:[],_0x239998['_onpause']=_0x15358f['onpause']?[{
'fn':_0x15358f['onpause']
}]:[],_0x239998['_onplay']=_0x15358f['onplay']?[{
'fn':_0x15358f['onplay']
}]:[],_0x239998['_onstop']=_0x15358f['onstop']?[{
'fn':_0x15358f['onstop']
}]:[],_0x239998['_onmute']=_0x15358f['onmute']?[{
'fn':_0x15358f['onmute']
}]:[],_0x239998['_onvolume']=_0x15358f['onvolume']?[{
'fn':_0x15358f['onvolume']
}]:[],_0x239998['_onrate']=_0x15358f['onrate']?[{
'fn':_0x15358f['onrate']
}]:[],_0x239998['_onseek']=_0x15358f['onseek']?[{
'fn':_0x15358f['onseek']
}]:[],_0x239998['_onunlock']=_0x15358f['onunlock']?[{
'fn':_0x15358f['onunlock']
}]:[],_0x239998['_onresume']=[],_0x239998['_webAudio']=_0x437df1['usingWebAudio']&&!_0x239998['_html5'],'undefined'!==typeof _0x437df1['ctx']&&_0x437df1['ctx']&&_0x437df1['autoUnlock']&&_0x437df1['_unlockAudio'](),_0x437df1['_howls']['push'](_0x239998),_0x239998['_autoplay']&&_0x239998['_queue']['push']({
'event':'play','action':function(){
_0x239998['play']();

}
}),_0x239998['_preload']&&'none'!==_0x239998['_preload']&&_0x239998['load'](),_0x239998;

},'load':function(){
var _0x1d5754=null;
if(_0x437df1['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x2a8c9c=0x0;
_0x2a8c9c<this['_src']['length'];
_0x2a8c9c++){
var _0x1e96e3,_0x33ade0;
if(this['_format']&&this['_format'][_0x2a8c9c])_0x1e96e3=this['_format'][_0x2a8c9c];
else{
_0x33ade0=this['_src'][_0x2a8c9c];
if('string'!==typeof _0x33ade0){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x1e96e3=/^data:audio\/([^;
,]+);
/i['exec'](_0x33ade0))||(_0x1e96e3=/\.([^.]+)$/['exec'](_0x33ade0['split']('?',0x1)[0x0])),_0x1e96e3&&(_0x1e96e3=_0x1e96e3[0x1]['toLowerCase']());

}_0x1e96e3||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x1e96e3&&_0x437df1['codecs'](_0x1e96e3)){
_0x1d5754=this['_src'][_0x2a8c9c];
break;

}
}if(_0x1d5754){
this['_src']=_0x1d5754,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x1d5754['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x16d3d0(this);
if(this['_webAudio']){
var _0x4ac919=this,_0x58a123=_0x4ac919['_src'];
if(_0x47926b[_0x58a123])_0x4ac919['_duration']=_0x47926b[_0x58a123]['duration'],_0x24af51(_0x4ac919);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x58a123)){
_0x1d5754=atob(_0x58a123['split'](',')[0x1]),_0x2a8c9c=new Uint8Array(_0x1d5754['length']);
for(_0x1e96e3=0x0;
_0x1e96e3<_0x1d5754['length'];
++_0x1e96e3)_0x2a8c9c[_0x1e96e3]=_0x1d5754['charCodeAt'](_0x1e96e3);
_0x28498a(_0x2a8c9c['buffer'],_0x4ac919);

}else{
var _0x1c7445=new XMLHttpRequest();
_0x1c7445['open'](_0x4ac919['_xhr']['method'],_0x58a123,!0x0),_0x1c7445['withCredentials']=_0x4ac919['_xhr']['withCredentials'],_0x1c7445['responseType']='arraybuffer',_0x4ac919['_xhr']['headers']&&Object['keys'](_0x4ac919['_xhr']['headers'])['forEach'](function(_0xa67e6b){
_0x1c7445['setRequestHeader'](_0xa67e6b,_0x4ac919['_xhr']['headers'][_0xa67e6b]);

}),_0x1c7445['onload']=function(){
var _0xb5fbba=(_0x1c7445['status']+'')[0x0];
'0'!==_0xb5fbba&&'2'!==_0xb5fbba&&'3'!==_0xb5fbba?_0x4ac919['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x1c7445['status']+'.'):_0x28498a(_0x1c7445['response'],_0x4ac919);

},_0x1c7445['onerror']=function(){
_0x4ac919['_webAudio']&&(_0x4ac919['_html5']=!0x0,_0x4ac919['_webAudio']=!0x1,_0x4ac919['_sounds']=[],delete _0x47926b[_0x58a123],_0x4ac919['load']());

};
try{
_0x1c7445['send']();

}catch(_0x57dbb8){
_0x1c7445['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x309970,_0x1094a6){
var _0x2ded13=this,_0x25af65=null;
if('number'===typeof _0x309970)_0x25af65=_0x309970,_0x309970=null;
else{
if('string'===typeof _0x309970&&'loaded'===_0x2ded13['_state']&&!_0x2ded13['_sprite'][_0x309970])return null;
if('undefined'===typeof _0x309970&&(_0x309970='__default',!_0x2ded13['_playLock'])){
for(var _0x5c994d=0x0,_0x20ca69=0x0;
_0x20ca69<_0x2ded13['_sounds']['length'];
_0x20ca69++)_0x2ded13['_sounds'][_0x20ca69]['_paused']&&!_0x2ded13['_sounds'][_0x20ca69]['_ended']&&(_0x5c994d++,_0x25af65=_0x2ded13['_sounds'][_0x20ca69]['_id']);
0x1===_0x5c994d?_0x309970=null:_0x25af65=null;

}
}var _0x69b7e9=_0x25af65?_0x2ded13['_soundById'](_0x25af65):_0x2ded13['_inactiveSound']();
if(!_0x69b7e9)return null;
_0x25af65&&!_0x309970&&(_0x309970=_0x69b7e9['_sprite']||'__default');
if('loaded'!==_0x2ded13['_state']){
_0x69b7e9['_sprite']=_0x309970,_0x69b7e9['_ended']=!0x1;
var _0x4ec529=_0x69b7e9['_id'];
return _0x2ded13['_queue']['push']({
'event':'play','action':function(){
_0x2ded13['play'](_0x4ec529);

}
}),_0x4ec529;

}if(_0x25af65&&!_0x69b7e9['_paused'])return _0x1094a6||_0x2ded13['_loadQueue']('play'),_0x69b7e9['_id'];
_0x2ded13['_webAudio']&&_0x437df1['_autoResume']();
var _0x1992a6=Math['max'](0x0,0x0<_0x69b7e9['_seek']?_0x69b7e9['_seek']:_0x2ded13['_sprite'][_0x309970][0x0]/0x3e8),_0x9d7084=Math['max'](0x0,(_0x2ded13['_sprite'][_0x309970][0x0]+_0x2ded13['_sprite'][_0x309970][0x1])/0x3e8-_0x1992a6),_0x39af78=0x3e8*_0x9d7084/Math['abs'](_0x69b7e9['_rate']),_0x2d6151=_0x2ded13['_sprite'][_0x309970][0x0]/0x3e8,_0x528964=(_0x2ded13['_sprite'][_0x309970][0x0]+_0x2ded13['_sprite'][_0x309970][0x1])/0x3e8;
_0x69b7e9['_sprite']=_0x309970,_0x69b7e9['_ended']=!0x1;
var _0x12a234=function(){
_0x69b7e9['_paused']=!0x1,_0x69b7e9['_seek']=_0x1992a6,_0x69b7e9['_start']=_0x2d6151,_0x69b7e9['_stop']=_0x528964,_0x69b7e9['_loop']=!(!_0x69b7e9['_loop']&&!_0x2ded13['_sprite'][_0x309970][0x2]);

};
if(_0x1992a6>=_0x528964)_0x2ded13['_ended'](_0x69b7e9);
else{
var _0x320e06=_0x69b7e9['_node'];
if(_0x2ded13['_webAudio'])_0x25af65=function(){
_0x2ded13['_playLock']=!0x1,_0x12a234(),_0x2ded13['_refreshBuffer'](_0x69b7e9),_0x320e06['gain']['setValueAtTime'](_0x69b7e9['_muted']||_0x2ded13['_muted']?0x0:_0x69b7e9['_volume'],_0x437df1['ctx']['currentTime']),_0x69b7e9['_playStart']=_0x437df1['ctx']['currentTime'],'undefined'===typeof _0x320e06['bufferSource']['start']?_0x69b7e9['_loop']?_0x320e06['bufferSource']['noteGrainOn'](0x0,_0x1992a6,0x15180):_0x320e06['bufferSource']['noteGrainOn'](0x0,_0x1992a6,_0x9d7084):_0x69b7e9['_loop']?_0x320e06['bufferSource']['start'](0x0,_0x1992a6,0x15180):_0x320e06['bufferSource']['start'](0x0,_0x1992a6,_0x9d7084),Infinity!==_0x39af78&&(_0x2ded13['_endTimers'][_0x69b7e9['_id']]=setTimeout(_0x2ded13['_ended']['bind'](_0x2ded13,_0x69b7e9),_0x39af78)),_0x1094a6||setTimeout(function(){
_0x2ded13['_emit']('play',_0x69b7e9['_id']),_0x2ded13['_loadQueue']();

},0x0);

},'running'===_0x437df1['state']&&'interrupted'!==_0x437df1['ctx']['state']?_0x25af65():(_0x2ded13['_playLock']=!0x0,_0x2ded13['once']('resume',_0x25af65),_0x2ded13['_clearTimer'](_0x69b7e9['_id']));
else{
var _0x560146=function(){
_0x320e06['currentTime']=_0x1992a6,_0x320e06['muted']=_0x69b7e9['_muted']||_0x2ded13['_muted']||_0x437df1['_muted']||_0x320e06['muted'],_0x320e06['volume']=_0x69b7e9['_volume']*_0x437df1['volume'](),_0x320e06['playbackRate']=_0x69b7e9['_rate'];
try{
var _0x59f225=_0x320e06['play']();
_0x59f225&&'undefined'!==typeof Promise&&(_0x59f225 instanceof Promise||'function'===typeof _0x59f225['then'])?(_0x2ded13['_playLock']=!0x0,_0x12a234(),_0x59f225['then'](function(){
_0x2ded13['_playLock']=!0x1,_0x320e06['_unlocked']=!0x0,_0x1094a6||(_0x2ded13['_emit']('play',_0x69b7e9['_id']),_0x2ded13['_loadQueue']());

})['catch'](function(){
_0x2ded13['_playLock']=!0x1,_0x2ded13['_emit']('playerror',_0x69b7e9['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x69b7e9['_ended']=!0x0,_0x69b7e9['_paused']=!0x0;

})):_0x1094a6||(_0x2ded13['_playLock']=!0x1,_0x12a234(),_0x2ded13['_emit']('play',_0x69b7e9['_id']),_0x2ded13['_loadQueue']()),_0x320e06['playbackRate']=_0x69b7e9['_rate'],_0x320e06['paused']?_0x2ded13['_emit']('playerror',_0x69b7e9['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x309970||_0x69b7e9['_loop']?_0x2ded13['_endTimers'][_0x69b7e9['_id']]=setTimeout(_0x2ded13['_ended']['bind'](_0x2ded13,_0x69b7e9),_0x39af78):(_0x2ded13['_endTimers'][_0x69b7e9['_id']]=function(){
_0x2ded13['_ended'](_0x69b7e9),_0x320e06['removeEventListener']('ended',_0x2ded13['_endTimers'][_0x69b7e9['_id']],!0x1);

},_0x320e06['addEventListener']('ended',_0x2ded13['_endTimers'][_0x69b7e9['_id']],!0x1));

}catch(_0x278c05){
_0x2ded13['_emit']('playerror',_0x69b7e9['_id'],_0x278c05);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x320e06['src']&&(_0x320e06['src']=_0x2ded13['_src'],_0x320e06['load']()),_0x25af65=window&&window['ejecta']||!_0x320e06['readyState']&&_0x437df1['_navigator']['isCocoonJS'];
if(0x3<=_0x320e06['readyState']||_0x25af65)_0x560146();
else{
_0x2ded13['_playLock']=!0x0;
var _0x45fe24=function(){
_0x560146(),_0x320e06['removeEventListener'](_0x437df1['_canPlayEvent'],_0x45fe24,!0x1);

};
_0x320e06['addEventListener'](_0x437df1['_canPlayEvent'],_0x45fe24,!0x1),_0x2ded13['_clearTimer'](_0x69b7e9['_id']);

}
}return _0x69b7e9['_id'];

}
},'pause':function(_0xcd4755,_0x5623c2){
var _0x1a9ab0=this;
if('loaded'!==_0x1a9ab0['_state']||_0x1a9ab0['_playLock'])return _0x1a9ab0['_queue']['push']({
'event':'pause','action':function(){
_0x1a9ab0['pause'](_0xcd4755);

}
}),_0x1a9ab0;
for(var _0x201889=_0x1a9ab0['_getSoundIds'](_0xcd4755),_0x523c3f=0x0;
_0x523c3f<_0x201889['length'];
_0x523c3f++){
_0x1a9ab0['_clearTimer'](_0x201889[_0x523c3f]);
var _0x323042=_0x1a9ab0['_soundById'](_0x201889[_0x523c3f]);
if(_0x323042&&!_0x323042['_paused']&&(_0x323042['_seek']=_0x1a9ab0['seek'](_0x201889[_0x523c3f]),_0x323042['_rateSeek']=0x0,_0x323042['_paused']=!0x0,_0x1a9ab0['_stopFade'](_0x201889[_0x523c3f]),_0x323042['_node'])){
if(_0x1a9ab0['_webAudio']){
if(!_0x323042['_node']['bufferSource'])continue;
'undefined'===typeof _0x323042['_node']['bufferSource']['stop']?_0x323042['_node']['bufferSource']['noteOff'](0x0):_0x323042['_node']['bufferSource']['stop'](0x0),_0x1a9ab0['_cleanBuffer'](_0x323042['_node']);

}else(!isNaN(_0x323042['_node']['duration'])||Infinity===_0x323042['_node']['duration'])&&_0x323042['_node']['pause']();

}_0x5623c2||_0x1a9ab0['_emit']('pause',_0x323042?_0x323042['_id']:null);

}return _0x1a9ab0;

},'stop':function(_0x4a989d,_0x33c20b){
var _0x18900c=this;
if('loaded'!==_0x18900c['_state']||_0x18900c['_playLock'])return _0x18900c['_queue']['push']({
'event':'stop','action':function(){
_0x18900c['stop'](_0x4a989d);

}
}),_0x18900c;
for(var _0x130938=_0x18900c['_getSoundIds'](_0x4a989d),_0x342404=0x0;
_0x342404<_0x130938['length'];
_0x342404++){
_0x18900c['_clearTimer'](_0x130938[_0x342404]);
var _0x25ec61=_0x18900c['_soundById'](_0x130938[_0x342404]);
if(_0x25ec61){
_0x25ec61['_seek']=_0x25ec61['_start']||0x0,_0x25ec61['_rateSeek']=0x0,_0x25ec61['_paused']=!0x0,_0x25ec61['_ended']=!0x0,_0x18900c['_stopFade'](_0x130938[_0x342404]);
if(_0x25ec61['_node']){
if(_0x18900c['_webAudio'])_0x25ec61['_node']['bufferSource']&&('undefined'===typeof _0x25ec61['_node']['bufferSource']['stop']?_0x25ec61['_node']['bufferSource']['noteOff'](0x0):_0x25ec61['_node']['bufferSource']['stop'](0x0),_0x18900c['_cleanBuffer'](_0x25ec61['_node']));
else{
if(!isNaN(_0x25ec61['_node']['duration'])||Infinity===_0x25ec61['_node']['duration'])_0x25ec61['_node']['currentTime']=_0x25ec61['_start']||0x0,_0x25ec61['_node']['pause'](),Infinity===_0x25ec61['_node']['duration']&&_0x18900c['_clearSound'](_0x25ec61['_node']);

}
}_0x33c20b||_0x18900c['_emit']('stop',_0x25ec61['_id']);

}
}return _0x18900c;

},'mute':function(_0x265382,_0x17b651){
var _0x556511=this;
if('loaded'!==_0x556511['_state']||_0x556511['_playLock'])return _0x556511['_queue']['push']({
'event':'mute','action':function(){
_0x556511['mute'](_0x265382,_0x17b651);

}
}),_0x556511;
if('undefined'===typeof _0x17b651){
if('boolean'===typeof _0x265382)_0x556511['_muted']=_0x265382;
else return _0x556511['_muted'];

}for(var _0x1a4e5e=_0x556511['_getSoundIds'](_0x17b651),_0x430940=0x0;
_0x430940<_0x1a4e5e['length'];
_0x430940++){
var _0x268ee7=_0x556511['_soundById'](_0x1a4e5e[_0x430940]);
_0x268ee7&&(_0x268ee7['_muted']=_0x265382,_0x268ee7['_interval']&&_0x556511['_stopFade'](_0x268ee7['_id']),_0x556511['_webAudio']&&_0x268ee7['_node']?_0x268ee7['_node']['gain']['setValueAtTime'](_0x265382?0x0:_0x268ee7['_volume'],_0x437df1['ctx']['currentTime']):_0x268ee7['_node']&&(_0x268ee7['_node']['muted']=_0x437df1['_muted']?!0x0:_0x265382),_0x556511['_emit']('mute',_0x268ee7['_id']));

}return _0x556511;

},'volume':function(){
var _0x5993a7=this,_0x41ceb9=arguments,_0x23e0ad,_0x2ce7ac;
if(0x0===_0x41ceb9['length'])return _0x5993a7['_volume'];
0x1===_0x41ceb9['length']||0x2===_0x41ceb9['length']&&'undefined'===typeof _0x41ceb9[0x1]?0x0<=_0x5993a7['_getSoundIds']()['indexOf'](_0x41ceb9[0x0])?_0x2ce7ac=parseInt(_0x41ceb9[0x0],0xa):_0x23e0ad=parseFloat(_0x41ceb9[0x0]):0x2<=_0x41ceb9['length']&&(_0x23e0ad=parseFloat(_0x41ceb9[0x0]),_0x2ce7ac=parseInt(_0x41ceb9[0x1],0xa));
var _0x2fa90b;
if('undefined'!==typeof _0x23e0ad&&0x0<=_0x23e0ad&&0x1>=_0x23e0ad){
if('loaded'!==_0x5993a7['_state']||_0x5993a7['_playLock'])return _0x5993a7['_queue']['push']({
'event':'volume','action':function(){
_0x5993a7['volume']['apply'](_0x5993a7,_0x41ceb9);

}
}),_0x5993a7;
'undefined'===typeof _0x2ce7ac&&(_0x5993a7['_volume']=_0x23e0ad),_0x2ce7ac=_0x5993a7['_getSoundIds'](_0x2ce7ac);
for(var _0x2c4250=0x0;
_0x2c4250<_0x2ce7ac['length'];
_0x2c4250++)if(_0x2fa90b=_0x5993a7['_soundById'](_0x2ce7ac[_0x2c4250]))_0x2fa90b['_volume']=_0x23e0ad,_0x41ceb9[0x2]||_0x5993a7['_stopFade'](_0x2ce7ac[_0x2c4250]),_0x5993a7['_webAudio']&&_0x2fa90b['_node']&&!_0x2fa90b['_muted']?_0x2fa90b['_node']['gain']['setValueAtTime'](_0x23e0ad,_0x437df1['ctx']['currentTime']):_0x2fa90b['_node']&&!_0x2fa90b['_muted']&&(_0x2fa90b['_node']['volume']=_0x23e0ad*_0x437df1['volume']()),_0x5993a7['_emit']('volume',_0x2fa90b['_id']);

}else return(_0x2fa90b=_0x2ce7ac?_0x5993a7['_soundById'](_0x2ce7ac):_0x5993a7['_sounds'][0x0])?_0x2fa90b['_volume']:0x0;
return _0x5993a7;

},'fade':function(_0x33c6bf,_0x4e20f1,_0x2de5ac,_0xa0dec8){
var _0x4ae205=this;
if('loaded'!==_0x4ae205['_state']||_0x4ae205['_playLock'])return _0x4ae205['_queue']['push']({
'event':'fade','action':function(){
_0x4ae205['fade'](_0x33c6bf,_0x4e20f1,_0x2de5ac,_0xa0dec8);

}
}),_0x4ae205;
_0x33c6bf=Math['min'](Math['max'](0x0,parseFloat(_0x33c6bf)),0x1),_0x4e20f1=Math['min'](Math['max'](0x0,parseFloat(_0x4e20f1)),0x1),_0x2de5ac=parseFloat(_0x2de5ac),_0x4ae205['volume'](_0x33c6bf,_0xa0dec8);
for(var _0x1eeab9=_0x4ae205['_getSoundIds'](_0xa0dec8),_0x3215c8=0x0;
_0x3215c8<_0x1eeab9['length'];
_0x3215c8++){
var _0x5323eb=_0x4ae205['_soundById'](_0x1eeab9[_0x3215c8]);
if(_0x5323eb){
_0xa0dec8||_0x4ae205['_stopFade'](_0x1eeab9[_0x3215c8]);
if(_0x4ae205['_webAudio']&&!_0x5323eb['_muted']){
var _0x335097=_0x437df1['ctx']['currentTime'],_0x116675=_0x335097+_0x2de5ac/0x3e8;
_0x5323eb['_volume']=_0x33c6bf,_0x5323eb['_node']['gain']['setValueAtTime'](_0x33c6bf,_0x335097),_0x5323eb['_node']['gain']['linearRampToValueAtTime'](_0x4e20f1,_0x116675);

}_0x4ae205['_startFadeInterval'](_0x5323eb,_0x33c6bf,_0x4e20f1,_0x2de5ac,_0x1eeab9[_0x3215c8],'undefined'===typeof _0xa0dec8);

}
}return _0x4ae205;

},'_startFadeInterval':function(_0x5ecd58,_0x28ed55,_0x3b455f,_0x3f8a02,_0x5d706c,_0xbd3a45){
var _0x3da385=this,_0x421e75=_0x28ed55,_0x150cc1=_0x3b455f-_0x28ed55;
_0x5d706c=Math['abs'](_0x150cc1/0.01),_0x5d706c=Math['max'](0x4,0x0<_0x5d706c?_0x3f8a02/_0x5d706c:_0x3f8a02);
var _0x5e2675=Date['now']();
_0x5ecd58['_fadeTo']=_0x3b455f,_0x5ecd58['_interval']=setInterval(function(){
var _0x28c54e=(Date['now']()-_0x5e2675)/_0x3f8a02;
_0x5e2675=Date['now'](),_0x421e75+=_0x150cc1*_0x28c54e,_0x421e75=0x0>_0x150cc1?Math['max'](_0x3b455f,_0x421e75):Math['min'](_0x3b455f,_0x421e75),_0x421e75=Math['round'](0x64*_0x421e75)/0x64,_0x3da385['_webAudio']?_0x5ecd58['_volume']=_0x421e75:_0x3da385['volume'](_0x421e75,_0x5ecd58['_id'],!0x0),_0xbd3a45&&(_0x3da385['_volume']=_0x421e75);
if(_0x3b455f<_0x28ed55&&_0x421e75<=_0x3b455f||_0x3b455f>_0x28ed55&&_0x421e75>=_0x3b455f)clearInterval(_0x5ecd58['_interval']),_0x5ecd58['_interval']=null,_0x5ecd58['_fadeTo']=null,_0x3da385['volume'](_0x3b455f,_0x5ecd58['_id']),_0x3da385['_emit']('fade',_0x5ecd58['_id']);

},_0x5d706c);

},'_stopFade':function(_0x45e663){
var _0x473161=this['_soundById'](_0x45e663);
return _0x473161&&_0x473161['_interval']&&(this['_webAudio']&&_0x473161['_node']['gain']['cancelScheduledValues'](_0x437df1['ctx']['currentTime']),clearInterval(_0x473161['_interval']),_0x473161['_interval']=null,this['volume'](_0x473161['_fadeTo'],_0x45e663),_0x473161['_fadeTo']=null,this['_emit']('fade',_0x45e663)),this;

},'loop':function(){
var _0x34c54e=arguments,_0x17687a,_0xe92176;
if(0x0===_0x34c54e['length'])return this['_loop'];
if(0x1===_0x34c54e['length']){
if('boolean'===typeof _0x34c54e[0x0])this['_loop']=_0x17687a=_0x34c54e[0x0];
else return(_0x34c54e=this['_soundById'](parseInt(_0x34c54e[0x0],0xa)))?_0x34c54e['_loop']:!0x1;

}else 0x2===_0x34c54e['length']&&(_0x17687a=_0x34c54e[0x0],_0xe92176=parseInt(_0x34c54e[0x1],0xa));
_0xe92176=this['_getSoundIds'](_0xe92176);
for(var _0x5a1292=0x0;
_0x5a1292<_0xe92176['length'];
_0x5a1292++)if(_0x34c54e=this['_soundById'](_0xe92176[_0x5a1292])){
if(_0x34c54e['_loop']=_0x17687a,this['_webAudio']&&_0x34c54e['_node']&&_0x34c54e['_node']['bufferSource']&&(_0x34c54e['_node']['bufferSource']['loop']=_0x17687a))_0x34c54e['_node']['bufferSource']['loopStart']=_0x34c54e['_start']||0x0,_0x34c54e['_node']['bufferSource']['loopEnd']=_0x34c54e['_stop'];

}return this;

},'rate':function(){
var _0x2068e8=this,_0x1475ab=arguments,_0x1edc3a,_0x261655;
0x0===_0x1475ab['length']?_0x261655=_0x2068e8['_sounds'][0x0]['_id']:0x1===_0x1475ab['length']?0x0<=_0x2068e8['_getSoundIds']()['indexOf'](_0x1475ab[0x0])?_0x261655=parseInt(_0x1475ab[0x0],0xa):_0x1edc3a=parseFloat(_0x1475ab[0x0]):0x2===_0x1475ab['length']&&(_0x1edc3a=parseFloat(_0x1475ab[0x0]),_0x261655=parseInt(_0x1475ab[0x1],0xa));
var _0x3bbcfa;
if('number'===typeof _0x1edc3a){
if('loaded'!==_0x2068e8['_state']||_0x2068e8['_playLock'])return _0x2068e8['_queue']['push']({
'event':'rate','action':function(){
_0x2068e8['rate']['apply'](_0x2068e8,_0x1475ab);

}
}),_0x2068e8;
'undefined'===typeof _0x261655&&(_0x2068e8['_rate']=_0x1edc3a),_0x261655=_0x2068e8['_getSoundIds'](_0x261655);
for(var _0x272b07=0x0;
_0x272b07<_0x261655['length'];
_0x272b07++)if(_0x3bbcfa=_0x2068e8['_soundById'](_0x261655[_0x272b07])){
_0x2068e8['playing'](_0x261655[_0x272b07])&&(_0x3bbcfa['_rateSeek']=_0x2068e8['seek'](_0x261655[_0x272b07]),_0x3bbcfa['_playStart']=_0x2068e8['_webAudio']?_0x437df1['ctx']['currentTime']:_0x3bbcfa['_playStart']),_0x3bbcfa['_rate']=_0x1edc3a,_0x2068e8['_webAudio']&&_0x3bbcfa['_node']&&_0x3bbcfa['_node']['bufferSource']?_0x3bbcfa['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x1edc3a,_0x437df1['ctx']['currentTime']):_0x3bbcfa['_node']&&(_0x3bbcfa['_node']['playbackRate']=_0x1edc3a);
var _0x9c92c=_0x2068e8['seek'](_0x261655[_0x272b07]),_0x9c92c=0x3e8*((_0x2068e8['_sprite'][_0x3bbcfa['_sprite']][0x0]+_0x2068e8['_sprite'][_0x3bbcfa['_sprite']][0x1])/0x3e8-_0x9c92c)/Math['abs'](_0x3bbcfa['_rate']);
if(_0x2068e8['_endTimers'][_0x261655[_0x272b07]]||!_0x3bbcfa['_paused'])_0x2068e8['_clearTimer'](_0x261655[_0x272b07]),_0x2068e8['_endTimers'][_0x261655[_0x272b07]]=setTimeout(_0x2068e8['_ended']['bind'](_0x2068e8,_0x3bbcfa),_0x9c92c);
_0x2068e8['_emit']('rate',_0x3bbcfa['_id']);

}
}else return(_0x3bbcfa=_0x2068e8['_soundById'](_0x261655))?_0x3bbcfa['_rate']:_0x2068e8['_rate'];
return _0x2068e8;

},'seek':function(){
var _0x274fa9=this,_0x2c9cb3=arguments,_0x5e085a,_0x4325ad;
0x0===_0x2c9cb3['length']?_0x4325ad=_0x274fa9['_sounds'][0x0]['_id']:0x1===_0x2c9cb3['length']?0x0<=_0x274fa9['_getSoundIds']()['indexOf'](_0x2c9cb3[0x0])?_0x4325ad=parseInt(_0x2c9cb3[0x0],0xa):_0x274fa9['_sounds']['length']&&(_0x4325ad=_0x274fa9['_sounds'][0x0]['_id'],_0x5e085a=parseFloat(_0x2c9cb3[0x0])):0x2===_0x2c9cb3['length']&&(_0x5e085a=parseFloat(_0x2c9cb3[0x0]),_0x4325ad=parseInt(_0x2c9cb3[0x1],0xa));
if('undefined'===typeof _0x4325ad)return _0x274fa9;
if('loaded'!==_0x274fa9['_state']||_0x274fa9['_playLock'])return _0x274fa9['_queue']['push']({
'event':'seek','action':function(){
_0x274fa9['seek']['apply'](_0x274fa9,_0x2c9cb3);

}
}),_0x274fa9;
var _0xa14e9a=_0x274fa9['_soundById'](_0x4325ad);
if(_0xa14e9a){
if('number'===typeof _0x5e085a&&0x0<=_0x5e085a){
var _0x1d53fe=_0x274fa9['playing'](_0x4325ad);
_0x1d53fe&&_0x274fa9['pause'](_0x4325ad,!0x0),_0xa14e9a['_seek']=_0x5e085a,_0xa14e9a['_ended']=!0x1,_0x274fa9['_clearTimer'](_0x4325ad),!_0x274fa9['_webAudio']&&_0xa14e9a['_node']&&!isNaN(_0xa14e9a['_node']['duration'])&&(_0xa14e9a['_node']['currentTime']=_0x5e085a);
var _0x2fca2d=function(){
_0x274fa9['_emit']('seek',_0x4325ad),_0x1d53fe&&_0x274fa9['play'](_0x4325ad,!0x0);

};
if(_0x1d53fe&&!_0x274fa9['_webAudio']){
var _0x560bb6=function(){
_0x274fa9['_playLock']?setTimeout(_0x560bb6,0x0):_0x2fca2d();

};
setTimeout(_0x560bb6,0x0);

}else _0x2fca2d();

}else return _0x274fa9['_webAudio']?(_0x5e085a=_0x274fa9['playing'](_0x4325ad)?_0x437df1['ctx']['currentTime']-_0xa14e9a['_playStart']:0x0,_0xa14e9a['_seek']+((_0xa14e9a['_rateSeek']?_0xa14e9a['_rateSeek']-_0xa14e9a['_seek']:0x0)+_0x5e085a*Math['abs'](_0xa14e9a['_rate']))):_0xa14e9a['_node']['currentTime'];

}return _0x274fa9;

},'playing':function(_0x4a768d){
if('number'===typeof _0x4a768d)return(_0x4a768d=this['_soundById'](_0x4a768d))?!_0x4a768d['_paused']:!0x1;
for(_0x4a768d=0x0;
_0x4a768d<this['_sounds']['length'];
_0x4a768d++)if(!this['_sounds'][_0x4a768d]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x2696f2){
var _0x301653=this['_duration'];
return(_0x2696f2=this['_soundById'](_0x2696f2))&&(_0x301653=this['_sprite'][_0x2696f2['_sprite']][0x1]/0x3e8),_0x301653;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x165b46=this['_sounds'],_0x451c07=0x0;
_0x451c07<_0x165b46['length'];
_0x451c07++)_0x165b46[_0x451c07]['_paused']||this['stop'](_0x165b46[_0x451c07]['_id']),this['_webAudio']||(this['_clearSound'](_0x165b46[_0x451c07]['_node']),_0x165b46[_0x451c07]['_node']['removeEventListener']('error',_0x165b46[_0x451c07]['_errorFn'],!0x1),_0x165b46[_0x451c07]['_node']['removeEventListener'](_0x437df1['_canPlayEvent'],_0x165b46[_0x451c07]['_loadFn'],!0x1),_0x437df1['_releaseHtml5Audio'](_0x165b46[_0x451c07]['_node'])),delete _0x165b46[_0x451c07]['_node'],this['_clearTimer'](_0x165b46[_0x451c07]['_id']);
_0x451c07=_0x437df1['_howls']['indexOf'](this),0x0<=_0x451c07&&_0x437df1['_howls']['splice'](_0x451c07,0x1),_0x165b46=!0x0;
for(_0x451c07=0x0;
_0x451c07<_0x437df1['_howls']['length'];
_0x451c07++)if(_0x437df1['_howls'][_0x451c07]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x437df1['_howls'][_0x451c07]['_src'])){
_0x165b46=!0x1;
break;

}return _0x47926b&&_0x165b46&&delete _0x47926b[this['_src']],_0x437df1['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x57c527,_0x1edd49,_0x20953,_0x36fb10){
return _0x57c527=this['_on'+_0x57c527],'function'===typeof _0x1edd49&&_0x57c527['push'](_0x36fb10?{
'id':_0x20953,'fn':_0x1edd49,'once':_0x36fb10
}:{
'id':_0x20953,'fn':_0x1edd49
}),this;

},'off':function(_0x2f69b0,_0x1253e5,_0xa7c405){
var _0x69c502=this['_on'+_0x2f69b0],_0x3fdb0d=0x0;
'number'===typeof _0x1253e5&&(_0xa7c405=_0x1253e5,_0x1253e5=null);
if(_0x1253e5||_0xa7c405)for(_0x3fdb0d=0x0;
_0x3fdb0d<_0x69c502['length'];
_0x3fdb0d++){
if(_0x2f69b0=_0xa7c405===_0x69c502[_0x3fdb0d]['id'],_0x1253e5===_0x69c502[_0x3fdb0d]['fn']&&_0x2f69b0||!_0x1253e5&&_0x2f69b0){
_0x69c502['splice'](_0x3fdb0d,0x1);
break;

}
}else{
if(_0x2f69b0)this['_on'+_0x2f69b0]=[];
else{
_0x1253e5=Object['keys'](this);
for(_0x3fdb0d=0x0;
_0x3fdb0d<_0x1253e5['length'];
_0x3fdb0d++)0x0===_0x1253e5[_0x3fdb0d]['indexOf']('_on')&&Array['isArray'](this[_0x1253e5[_0x3fdb0d]])&&(this[_0x1253e5[_0x3fdb0d]]=[]);

}
}return this;

},'once':function(_0x2db987,_0x3b949d,_0x5c501b){
return this['on'](_0x2db987,_0x3b949d,_0x5c501b,0x1),this;

},'_emit':function(_0x9bd719,_0x21fbdd,_0x22006d){
for(var _0x47acb7=this['_on'+_0x9bd719],_0x1852d3=_0x47acb7['length']-0x1;
0x0<=_0x1852d3;
_0x1852d3--)if(!_0x47acb7[_0x1852d3]['id']||_0x47acb7[_0x1852d3]['id']===_0x21fbdd||'load'===_0x9bd719)setTimeout(function(_0x5a4efe){
_0x5a4efe['call'](this,_0x21fbdd,_0x22006d);

}['bind'](this,_0x47acb7[_0x1852d3]['fn']),0x0),_0x47acb7[_0x1852d3]['once']&&this['off'](_0x9bd719,_0x47acb7[_0x1852d3]['fn'],_0x47acb7[_0x1852d3]['id']);
return this['_loadQueue'](_0x9bd719),this;

},'_loadQueue':function(_0x25fa90){
if(0x0<this['_queue']['length']){
var _0x5cd828=this['_queue'][0x0];
_0x5cd828['event']===_0x25fa90&&(this['_queue']['shift'](),this['_loadQueue']()),_0x25fa90||_0x5cd828['action']();

}return this;

},'_ended':function(_0x37f5b9){
var _0x21259b=_0x37f5b9['_sprite'];
if(!this['_webAudio']&&_0x37f5b9['_node']&&!_0x37f5b9['_node']['paused']&&!_0x37f5b9['_node']['ended']&&_0x37f5b9['_node']['currentTime']<_0x37f5b9['_stop'])return setTimeout(this['_ended']['bind'](this,_0x37f5b9),0x64),this;
_0x21259b=!(!_0x37f5b9['_loop']&&!this['_sprite'][_0x21259b][0x2]),this['_emit']('end',_0x37f5b9['_id']),!this['_webAudio']&&_0x21259b&&this['stop'](_0x37f5b9['_id'],!0x0)['play'](_0x37f5b9['_id']);
if(this['_webAudio']&&_0x21259b){
this['_emit']('play',_0x37f5b9['_id']),_0x37f5b9['_seek']=_0x37f5b9['_start']||0x0,_0x37f5b9['_rateSeek']=0x0,_0x37f5b9['_playStart']=_0x437df1['ctx']['currentTime'];
var _0x405a62=0x3e8*(_0x37f5b9['_stop']-_0x37f5b9['_start'])/Math['abs'](_0x37f5b9['_rate']);
this['_endTimers'][_0x37f5b9['_id']]=setTimeout(this['_ended']['bind'](this,_0x37f5b9),_0x405a62);

}return this['_webAudio']&&!_0x21259b&&(_0x37f5b9['_paused']=!0x0,_0x37f5b9['_ended']=!0x0,_0x37f5b9['_seek']=_0x37f5b9['_start']||0x0,_0x37f5b9['_rateSeek']=0x0,this['_clearTimer'](_0x37f5b9['_id']),this['_cleanBuffer'](_0x37f5b9['_node']),_0x437df1['_autoSuspend']()),!this['_webAudio']&&!_0x21259b&&this['stop'](_0x37f5b9['_id'],!0x0),this;

},'_clearTimer':function(_0x221771){
if(this['_endTimers'][_0x221771]){
if('function'!==typeof this['_endTimers'][_0x221771])clearTimeout(this['_endTimers'][_0x221771]);
else{
var _0x5c1321=this['_soundById'](_0x221771);
_0x5c1321&&_0x5c1321['_node']&&_0x5c1321['_node']['removeEventListener']('ended',this['_endTimers'][_0x221771],!0x1);

}delete this['_endTimers'][_0x221771];

}return this;

},'_soundById':function(_0x354009){
for(var _0x40c0a8=0x0;
_0x40c0a8<this['_sounds']['length'];
_0x40c0a8++)if(_0x354009===this['_sounds'][_0x40c0a8]['_id'])return this['_sounds'][_0x40c0a8];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0xe8f55e=0x0;
_0xe8f55e<this['_sounds']['length'];
_0xe8f55e++)if(this['_sounds'][_0xe8f55e]['_ended'])return this['_sounds'][_0xe8f55e]['reset']();
return new _0x16d3d0(this);

},'_drain':function(){
var _0x218f77=this['_pool'],_0x36f168=0x0,_0x4a270b=0x0;
if(!(this['_sounds']['length']<_0x218f77)){
for(_0x4a270b=0x0;
_0x4a270b<this['_sounds']['length'];
_0x4a270b++)this['_sounds'][_0x4a270b]['_ended']&&_0x36f168++;
for(_0x4a270b=this['_sounds']['length']-0x1;
0x0<=_0x4a270b&&!(_0x36f168<=_0x218f77);
_0x4a270b--)this['_sounds'][_0x4a270b]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x4a270b]['_node']&&this['_sounds'][_0x4a270b]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x4a270b,0x1),_0x36f168--);

}
},'_getSoundIds':function(_0x3ab4b1){
if('undefined'===typeof _0x3ab4b1){
_0x3ab4b1=[];
for(var _0x5972ea=0x0;
_0x5972ea<this['_sounds']['length'];
_0x5972ea++)_0x3ab4b1['push'](this['_sounds'][_0x5972ea]['_id']);
return _0x3ab4b1;

}return[_0x3ab4b1];

},'_refreshBuffer':function(_0x5b4740){
_0x5b4740['_node']['bufferSource']=_0x437df1['ctx']['createBufferSource'](),_0x5b4740['_node']['bufferSource']['buffer']=_0x47926b[this['_src']],_0x5b4740['_panner']?_0x5b4740['_node']['bufferSource']['connect'](_0x5b4740['_panner']):_0x5b4740['_node']['bufferSource']['connect'](_0x5b4740['_node']);
if(_0x5b4740['_node']['bufferSource']['loop']=_0x5b4740['_loop'])_0x5b4740['_node']['bufferSource']['loopStart']=_0x5b4740['_start']||0x0,_0x5b4740['_node']['bufferSource']['loopEnd']=_0x5b4740['_stop']||0x0;
return _0x5b4740['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x5b4740['_rate'],_0x437df1['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x398941){
var _0x3b1b57=_0x437df1['_navigator']&&0x0<=_0x437df1['_navigator']['vendor']['indexOf']('Apple');
if(_0x437df1['_scratchBuffer']&&_0x398941['bufferSource']&&(_0x398941['bufferSource']['onended']=null,_0x398941['bufferSource']['disconnect'](0x0),_0x3b1b57))try{
_0x398941['bufferSource']['buffer']=_0x437df1['_scratchBuffer'];

}catch(_0x539ee9){

}return _0x398941['bufferSource']=null,this;

},'_clearSound':function(_0x41132a){
/MSIE |Trident\//['test'](_0x437df1['_navigator']&&_0x437df1['_navigator']['userAgent'])||(_0x41132a['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x16d3d0=function(_0x432bd6){
this['_parent']=_0x432bd6,this['init']();

};
_0x16d3d0['prototype']={
'init':function(){
var _0x2bd4e5=this['_parent'];
return this['_muted']=_0x2bd4e5['_muted'],this['_loop']=_0x2bd4e5['_loop'],this['_volume']=_0x2bd4e5['_volume'],this['_rate']=_0x2bd4e5['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x437df1['_counter'],_0x2bd4e5['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0xc72e54=this['_parent'],_0x50f33f=_0x437df1['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0xc72e54['_webAudio']?(this['_node']='undefined'===typeof _0x437df1['ctx']['createGain']?_0x437df1['ctx']['createGainNode']():_0x437df1['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x50f33f,_0x437df1['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x437df1['masterGain'])):_0x437df1['noAudio']||(this['_node']=_0x437df1['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x437df1['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0xc72e54['_src'],this['_node']['preload']=!0x0===_0xc72e54['_preload']?'auto':_0xc72e54['_preload'],this['_node']['volume']=_0x50f33f*_0x437df1['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x16c808=this['_parent'];
return this['_muted']=_0x16c808['_muted'],this['_loop']=_0x16c808['_loop'],this['_volume']=_0x16c808['_volume'],this['_rate']=_0x16c808['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x437df1['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x2f28c1=this['_parent'];
_0x2f28c1['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x2f28c1['_sprite'])['length']&&(_0x2f28c1['_sprite']={
'__default':[0x0,0x3e8*_0x2f28c1['_duration']]
}),'loaded'!==_0x2f28c1['_state']&&(_0x2f28c1['_state']='loaded',_0x2f28c1['_emit']('load'),_0x2f28c1['_loadQueue']()),this['_node']['removeEventListener'](_0x437df1['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x47926b={

},_0x28498a=function(_0x20cd70,_0x5bb04e){
var _0x462154=function(){
_0x5bb04e['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x488b3c=function(_0x313001){
_0x313001&&0x0<_0x5bb04e['_sounds']['length']?(_0x47926b[_0x5bb04e['_src']]=_0x313001,_0x24af51(_0x5bb04e,_0x313001)):_0x462154();

};
'undefined'!==typeof Promise&&0x1===_0x437df1['ctx']['decodeAudioData']['length']?_0x437df1['ctx']['decodeAudioData'](_0x20cd70)['then'](_0x488b3c)['catch'](_0x462154):_0x437df1['ctx']['decodeAudioData'](_0x20cd70,_0x488b3c,_0x462154);

},_0x24af51=function(_0x5352c5,_0x36e110){
_0x36e110&&!_0x5352c5['_duration']&&(_0x5352c5['_duration']=_0x36e110['duration']),0x0===Object['keys'](_0x5352c5['_sprite'])['length']&&(_0x5352c5['_sprite']={
'__default':[0x0,0x3e8*_0x5352c5['_duration']]
}),'loaded'!==_0x5352c5['_state']&&(_0x5352c5['_state']='loaded',_0x5352c5['_emit']('load'),_0x5352c5['_loadQueue']());

},_0x35219a=function(){
if(_0x437df1['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x437df1['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x437df1['ctx']=new webkitAudioContext():_0x437df1['usingWebAudio']=!0x1;

}catch(_0x415dd0){
_0x437df1['usingWebAudio']=!0x1;

}_0x437df1['ctx']||(_0x437df1['usingWebAudio']=!0x1);
var _0x4a046d=/iP(hone|od|ad)/['test'](_0x437df1['_navigator']&&_0x437df1['_navigator']['platform']),_0x586833=_0x437df1['_navigator']&&_0x437df1['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x586833=_0x586833?parseInt(_0x586833[0x1],0xa):null;
_0x4a046d&&_0x586833&&0x9>_0x586833&&(_0x4a046d=/safari/['test'](_0x437df1['_navigator']&&_0x437df1['_navigator']['userAgent']['toLowerCase']()),_0x437df1['_navigator']&&!_0x4a046d&&(_0x437df1['usingWebAudio']=!0x1)),_0x437df1['usingWebAudio']&&(_0x437df1['masterGain']='undefined'===typeof _0x437df1['ctx']['createGain']?_0x437df1['ctx']['createGainNode']():_0x437df1['ctx']['createGain'](),_0x437df1['masterGain']['gain']['setValueAtTime'](_0x437df1['_muted']?0x0:_0x437df1['_volume'],_0x437df1['ctx']['currentTime']),_0x437df1['masterGain']['connect'](_0x437df1['ctx']['destination'])),_0x437df1['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x437df1,'Howl':_0x40cd05
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x437df1,exports['Howl']=_0x40cd05),'undefined'!==typeof global?(global['HowlerGlobal']=_0x2a3d1f,global['Howler']=_0x437df1,global['Howl']=_0x40cd05,global['Sound']=_0x16d3d0):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x2a3d1f,window['Howler']=_0x437df1,window['Howl']=_0x40cd05,window['Sound']=_0x16d3d0);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x338ea5){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x57f552=this['_howls']['length']-0x1;
0x0<=_0x57f552;
_0x57f552--)this['_howls'][_0x57f552]['stereo'](_0x338ea5);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x2adffe,_0x48a696,_0x10c857){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x48a696='number'!==typeof _0x48a696?this['_pos'][0x1]:_0x48a696,_0x10c857='number'!==typeof _0x10c857?this['_pos'][0x2]:_0x10c857;
if('number'===typeof _0x2adffe)this['_pos']=[_0x2adffe,_0x48a696,_0x10c857],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x45b7a8,_0x1f97b8,_0x5df517,_0x1a9819,_0xf7cb58,_0x3bdd2c){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x1bd642=this['_orientation'];
_0x1f97b8='number'!==typeof _0x1f97b8?_0x1bd642[0x1]:_0x1f97b8,_0x5df517='number'!==typeof _0x5df517?_0x1bd642[0x2]:_0x5df517,_0x1a9819='number'!==typeof _0x1a9819?_0x1bd642[0x3]:_0x1a9819,_0xf7cb58='number'!==typeof _0xf7cb58?_0x1bd642[0x4]:_0xf7cb58,_0x3bdd2c='number'!==typeof _0x3bdd2c?_0x1bd642[0x5]:_0x3bdd2c;
if('number'===typeof _0x45b7a8)this['_orientation']=[_0x45b7a8,_0x1f97b8,_0x5df517,_0x1a9819,_0xf7cb58,_0x3bdd2c],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x45b7a8,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x1f97b8,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x5df517,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x1a9819,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0xf7cb58,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x3bdd2c,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x45b7a8,_0x1f97b8,_0x5df517,_0x1a9819,_0xf7cb58,_0x3bdd2c);
else return _0x1bd642;
return this;

};
var _0x26b5b1=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x5393d4){
return this['_orientation']=_0x5393d4['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x5393d4['stereo']||null,this['_pos']=_0x5393d4['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x5393d4['coneInnerAngle']?_0x5393d4['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x5393d4['coneOuterAngle']?_0x5393d4['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x5393d4['coneOuterGain']?_0x5393d4['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x5393d4['distanceModel']?_0x5393d4['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x5393d4['maxDistance']?_0x5393d4['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x5393d4['panningModel']?_0x5393d4['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x5393d4['refDistance']?_0x5393d4['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x5393d4['rolloffFactor']?_0x5393d4['rolloffFactor']:0x1
},this['_onstereo']=_0x5393d4['onstereo']?[{
'fn':_0x5393d4['onstereo']
}]:[],this['_onpos']=_0x5393d4['onpos']?[{
'fn':_0x5393d4['onpos']
}]:[],this['_onorientation']=_0x5393d4['onorientation']?[{
'fn':_0x5393d4['onorientation']
}]:[],_0x26b5b1['call'](this,_0x5393d4);

},Howl['prototype']['stereo']=function(_0x1792f7,_0x5e536e){
var _0xad93b4=this;
if(!_0xad93b4['_webAudio'])return _0xad93b4;
if('loaded'!==_0xad93b4['_state'])return _0xad93b4['_queue']['push']({
'event':'stereo','action':function(){
_0xad93b4['stereo'](_0x1792f7,_0x5e536e);

}
}),_0xad93b4;
var _0x54c449='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x5e536e){
if('number'===typeof _0x1792f7)_0xad93b4['_stereo']=_0x1792f7,_0xad93b4['_pos']=[_0x1792f7,0x0,0x0];
else return _0xad93b4['_stereo'];

}for(var _0x513710=_0xad93b4['_getSoundIds'](_0x5e536e),_0x21d122=0x0;
_0x21d122<_0x513710['length'];
_0x21d122++){
var _0xc8fb77=_0xad93b4['_soundById'](_0x513710[_0x21d122]);
if(_0xc8fb77){
if('number'===typeof _0x1792f7)_0xc8fb77['_stereo']=_0x1792f7,_0xc8fb77['_pos']=[_0x1792f7,0x0,0x0],_0xc8fb77['_node']&&(_0xc8fb77['_pannerAttr']['panningModel']='equalpower',(!_0xc8fb77['_panner']||!_0xc8fb77['_panner']['pan'])&&_0x5b5a91(_0xc8fb77,_0x54c449),'spatial'===_0x54c449?'undefined'!==typeof _0xc8fb77['_panner']['positionX']?(_0xc8fb77['_panner']['positionX']['setValueAtTime'](_0x1792f7,Howler['ctx']['currentTime']),_0xc8fb77['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0xc8fb77['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0xc8fb77['_panner']['setPosition'](_0x1792f7,0x0,0x0):_0xc8fb77['_panner']['pan']['setValueAtTime'](_0x1792f7,Howler['ctx']['currentTime'])),_0xad93b4['_emit']('stereo',_0xc8fb77['_id']);
else return _0xc8fb77['_stereo'];

}
}return _0xad93b4;

},Howl['prototype']['pos']=function(_0x2daf74,_0x160a74,_0x47e73b,_0x995ce7){
var _0x44c8b6=this;
if(!_0x44c8b6['_webAudio'])return _0x44c8b6;
if('loaded'!==_0x44c8b6['_state'])return _0x44c8b6['_queue']['push']({
'event':'pos','action':function(){
_0x44c8b6['pos'](_0x2daf74,_0x160a74,_0x47e73b,_0x995ce7);

}
}),_0x44c8b6;
_0x160a74='number'!==typeof _0x160a74?0x0:_0x160a74,_0x47e73b='number'!==typeof _0x47e73b?-0.5:_0x47e73b;
if('undefined'===typeof _0x995ce7){
if('number'===typeof _0x2daf74)_0x44c8b6['_pos']=[_0x2daf74,_0x160a74,_0x47e73b];
else return _0x44c8b6['_pos'];

}for(var _0x379da3=_0x44c8b6['_getSoundIds'](_0x995ce7),_0x26d96b=0x0;
_0x26d96b<_0x379da3['length'];
_0x26d96b++){
var _0x5591f7=_0x44c8b6['_soundById'](_0x379da3[_0x26d96b]);
if(_0x5591f7){
if('number'===typeof _0x2daf74)_0x5591f7['_pos']=[_0x2daf74,_0x160a74,_0x47e73b],_0x5591f7['_node']&&((!_0x5591f7['_panner']||_0x5591f7['_panner']['pan'])&&_0x5b5a91(_0x5591f7,'spatial'),'undefined'!==typeof _0x5591f7['_panner']['positionX']?(_0x5591f7['_panner']['positionX']['setValueAtTime'](_0x2daf74,Howler['ctx']['currentTime']),_0x5591f7['_panner']['positionY']['setValueAtTime'](_0x160a74,Howler['ctx']['currentTime']),_0x5591f7['_panner']['positionZ']['setValueAtTime'](_0x47e73b,Howler['ctx']['currentTime'])):_0x5591f7['_panner']['setPosition'](_0x2daf74,_0x160a74,_0x47e73b)),_0x44c8b6['_emit']('pos',_0x5591f7['_id']);
else return _0x5591f7['_pos'];

}
}return _0x44c8b6;

},Howl['prototype']['orientation']=function(_0x1b11b5,_0x2835c2,_0x5523d2,_0x593727){
var _0x184eb1=this;
if(!_0x184eb1['_webAudio'])return _0x184eb1;
if('loaded'!==_0x184eb1['_state'])return _0x184eb1['_queue']['push']({
'event':'orientation','action':function(){
_0x184eb1['orientation'](_0x1b11b5,_0x2835c2,_0x5523d2,_0x593727);

}
}),_0x184eb1;
_0x2835c2='number'!==typeof _0x2835c2?_0x184eb1['_orientation'][0x1]:_0x2835c2,_0x5523d2='number'!==typeof _0x5523d2?_0x184eb1['_orientation'][0x2]:_0x5523d2;
if('undefined'===typeof _0x593727){
if('number'===typeof _0x1b11b5)_0x184eb1['_orientation']=[_0x1b11b5,_0x2835c2,_0x5523d2];
else return _0x184eb1['_orientation'];

}for(var _0x5f2cdb=_0x184eb1['_getSoundIds'](_0x593727),_0x4ff2e9=0x0;
_0x4ff2e9<_0x5f2cdb['length'];
_0x4ff2e9++){
var _0x374c81=_0x184eb1['_soundById'](_0x5f2cdb[_0x4ff2e9]);
if(_0x374c81){
if('number'===typeof _0x1b11b5)_0x374c81['_orientation']=[_0x1b11b5,_0x2835c2,_0x5523d2],_0x374c81['_node']&&(_0x374c81['_panner']||(_0x374c81['_pos']||(_0x374c81['_pos']=_0x184eb1['_pos']||[0x0,0x0,-0.5]),_0x5b5a91(_0x374c81,'spatial')),'undefined'!==typeof _0x374c81['_panner']['orientationX']?(_0x374c81['_panner']['orientationX']['setValueAtTime'](_0x1b11b5,Howler['ctx']['currentTime']),_0x374c81['_panner']['orientationY']['setValueAtTime'](_0x2835c2,Howler['ctx']['currentTime']),_0x374c81['_panner']['orientationZ']['setValueAtTime'](_0x5523d2,Howler['ctx']['currentTime'])):_0x374c81['_panner']['setOrientation'](_0x1b11b5,_0x2835c2,_0x5523d2)),_0x184eb1['_emit']('orientation',_0x374c81['_id']);
else return _0x374c81['_orientation'];

}
}return _0x184eb1;

},Howl['prototype']['pannerAttr']=function(){
var _0x517583=arguments,_0x4f0aa2,_0x4601ae;
if(!this['_webAudio'])return this;
if(0x0===_0x517583['length'])return this['_pannerAttr'];
if(0x1===_0x517583['length']){
if('object'===typeof _0x517583[0x0])_0x4f0aa2=_0x517583[0x0],'undefined'===typeof _0x4601ae&&(_0x4f0aa2['pannerAttr']||(_0x4f0aa2['pannerAttr']={
'coneInnerAngle':_0x4f0aa2['coneInnerAngle'],'coneOuterAngle':_0x4f0aa2['coneOuterAngle'],'coneOuterGain':_0x4f0aa2['coneOuterGain'],'distanceModel':_0x4f0aa2['distanceModel'],'maxDistance':_0x4f0aa2['maxDistance'],'refDistance':_0x4f0aa2['refDistance'],'rolloffFactor':_0x4f0aa2['rolloffFactor'],'panningModel':_0x4f0aa2['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x4f0aa2['pannerAttr']['coneInnerAngle']?_0x4f0aa2['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x4f0aa2['pannerAttr']['coneOuterAngle']?_0x4f0aa2['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x4f0aa2['pannerAttr']['coneOuterGain']?_0x4f0aa2['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x4f0aa2['pannerAttr']['distanceModel']?_0x4f0aa2['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x4f0aa2['pannerAttr']['maxDistance']?_0x4f0aa2['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x4f0aa2['pannerAttr']['refDistance']?_0x4f0aa2['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x4f0aa2['pannerAttr']['rolloffFactor']?_0x4f0aa2['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x4f0aa2['pannerAttr']['panningModel']?_0x4f0aa2['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x517583=this['_soundById'](parseInt(_0x517583[0x0],0xa)))?_0x517583['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x517583['length']&&(_0x4f0aa2=_0x517583[0x0],_0x4601ae=parseInt(_0x517583[0x1],0xa));
_0x4601ae=this['_getSoundIds'](_0x4601ae);
for(var _0x1975c8=0x0;
_0x1975c8<_0x4601ae['length'];
_0x1975c8++)if(_0x517583=this['_soundById'](_0x4601ae[_0x1975c8])){
var _0x1b1f07=_0x517583['_pannerAttr'],_0x1b1f07={
'coneInnerAngle':'undefined'!==typeof _0x4f0aa2['coneInnerAngle']?_0x4f0aa2['coneInnerAngle']:_0x1b1f07['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x4f0aa2['coneOuterAngle']?_0x4f0aa2['coneOuterAngle']:_0x1b1f07['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x4f0aa2['coneOuterGain']?_0x4f0aa2['coneOuterGain']:_0x1b1f07['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x4f0aa2['distanceModel']?_0x4f0aa2['distanceModel']:_0x1b1f07['distanceModel'],'maxDistance':'undefined'!==typeof _0x4f0aa2['maxDistance']?_0x4f0aa2['maxDistance']:_0x1b1f07['maxDistance'],'refDistance':'undefined'!==typeof _0x4f0aa2['refDistance']?_0x4f0aa2['refDistance']:_0x1b1f07['refDistance'],'rolloffFactor':'undefined'!==typeof _0x4f0aa2['rolloffFactor']?_0x4f0aa2['rolloffFactor']:_0x1b1f07['rolloffFactor'],'panningModel':'undefined'!==typeof _0x4f0aa2['panningModel']?_0x4f0aa2['panningModel']:_0x1b1f07['panningModel']
},_0x1050ca=_0x517583['_panner'];
_0x1050ca?(_0x1050ca['coneInnerAngle']=_0x1b1f07['coneInnerAngle'],_0x1050ca['coneOuterAngle']=_0x1b1f07['coneOuterAngle'],_0x1050ca['coneOuterGain']=_0x1b1f07['coneOuterGain'],_0x1050ca['distanceModel']=_0x1b1f07['distanceModel'],_0x1050ca['maxDistance']=_0x1b1f07['maxDistance'],_0x1050ca['refDistance']=_0x1b1f07['refDistance'],_0x1050ca['rolloffFactor']=_0x1b1f07['rolloffFactor'],_0x1050ca['panningModel']=_0x1b1f07['panningModel']):(_0x517583['_pos']||(_0x517583['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x5b5a91(_0x517583,'spatial'));

}return this;

};
var _0x47308f=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x997b49=this['_parent'];
this['_orientation']=_0x997b49['_orientation'],this['_stereo']=_0x997b49['_stereo'],this['_pos']=_0x997b49['_pos'],this['_pannerAttr']=_0x997b49['_pannerAttr'],_0x47308f['call'](this),this['_stereo']?_0x997b49['stereo'](this['_stereo']):this['_pos']&&_0x997b49['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x45b22c=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x1f2c7e=this['_parent'];
return this['_orientation']=_0x1f2c7e['_orientation'],this['_stereo']=_0x1f2c7e['_stereo'],this['_pos']=_0x1f2c7e['_pos'],this['_pannerAttr']=_0x1f2c7e['_pannerAttr'],this['_stereo']?_0x1f2c7e['stereo'](this['_stereo']):this['_pos']?_0x1f2c7e['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x1f2c7e['_refreshBuffer'](this)),_0x45b22c['call'](this);

};
var _0x5b5a91=function(_0x4a0fba,_0x4504a6){
'spatial'===(_0x4504a6||'spatial')?(_0x4a0fba['_panner']=Howler['ctx']['createPanner'](),_0x4a0fba['_panner']['coneInnerAngle']=_0x4a0fba['_pannerAttr']['coneInnerAngle'],_0x4a0fba['_panner']['coneOuterAngle']=_0x4a0fba['_pannerAttr']['coneOuterAngle'],_0x4a0fba['_panner']['coneOuterGain']=_0x4a0fba['_pannerAttr']['coneOuterGain'],_0x4a0fba['_panner']['distanceModel']=_0x4a0fba['_pannerAttr']['distanceModel'],_0x4a0fba['_panner']['maxDistance']=_0x4a0fba['_pannerAttr']['maxDistance'],_0x4a0fba['_panner']['refDistance']=_0x4a0fba['_pannerAttr']['refDistance'],_0x4a0fba['_panner']['rolloffFactor']=_0x4a0fba['_pannerAttr']['rolloffFactor'],_0x4a0fba['_panner']['panningModel']=_0x4a0fba['_pannerAttr']['panningModel'],'undefined'!==typeof _0x4a0fba['_panner']['positionX']?(_0x4a0fba['_panner']['positionX']['setValueAtTime'](_0x4a0fba['_pos'][0x0],Howler['ctx']['currentTime']),_0x4a0fba['_panner']['positionY']['setValueAtTime'](_0x4a0fba['_pos'][0x1],Howler['ctx']['currentTime']),_0x4a0fba['_panner']['positionZ']['setValueAtTime'](_0x4a0fba['_pos'][0x2],Howler['ctx']['currentTime'])):_0x4a0fba['_panner']['setPosition'](_0x4a0fba['_pos'][0x0],_0x4a0fba['_pos'][0x1],_0x4a0fba['_pos'][0x2]),'undefined'!==typeof _0x4a0fba['_panner']['orientationX']?(_0x4a0fba['_panner']['orientationX']['setValueAtTime'](_0x4a0fba['_orientation'][0x0],Howler['ctx']['currentTime']),_0x4a0fba['_panner']['orientationY']['setValueAtTime'](_0x4a0fba['_orientation'][0x1],Howler['ctx']['currentTime']),_0x4a0fba['_panner']['orientationZ']['setValueAtTime'](_0x4a0fba['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x4a0fba['_panner']['setOrientation'](_0x4a0fba['_orientation'][0x0],_0x4a0fba['_orientation'][0x1],_0x4a0fba['_orientation'][0x2])):(_0x4a0fba['_panner']=Howler['ctx']['createStereoPanner'](),_0x4a0fba['_panner']['pan']['setValueAtTime'](_0x4a0fba['_stereo'],Howler['ctx']['currentTime'])),_0x4a0fba['_panner']['connect'](_0x4a0fba['_node']),_0x4a0fba['_paused']||_0x4a0fba['_parent']['pause'](_0x4a0fba['_id'],!0x0)['play'](_0x4a0fba['_id'],!0x0);

};

}()),!function(_0x3d148e,_0x201b45){
var _0xb55e7b=(function(){
var _0x16a3f9=!![];
return function(_0x5b99fb,_0x4c42de){
var _0x57b194=_0x16a3f9?function(){
if(_0x4c42de){
var _0x7f410=_0x4c42de['apply'](_0x5b99fb,arguments);
return _0x4c42de=null,_0x7f410;

}
}:function(){

};
return _0x16a3f9=![],_0x57b194;

};

}()),_0x143156=_0xb55e7b(this,function(){
var _0x49ec3a;
try{
var _0x28b506=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x49ec3a=_0x28b506();

}catch(_0x267bbb){
_0x49ec3a=window;

}var _0x2d6ede=new RegExp('[TEgJTqqBxKSwiLbDOMMwSBBMKwRCIwpTSZHRWRwzAXApxu]','g'),_0x3e559b='TcEdgn-JfactorTy.maqqBxKSrwkiLbDOMetMjswSB.BMKwRCcomIwpTSZHRWRwzAXApxu'['replace'](_0x2d6ede,'')['split'](';
'),_0x550505,_0x4eda2e,_0x430a96,_0x41a3f4,_0x332fd6=function(_0x25cd8d,_0x514c61,_0x42d2a6){
if(_0x25cd8d['length']!=_0x514c61)return![];
for(var _0x5d9b1d=0x0;
_0x5d9b1d<_0x514c61;
_0x5d9b1d++){
for(var _0x4474b3=0x0;
_0x4474b3<_0x42d2a6['length'];
_0x4474b3+=0x2){
if(_0x5d9b1d==_0x42d2a6[_0x4474b3]&&_0x25cd8d['charCodeAt'](_0x5d9b1d)!=_0x42d2a6[_0x4474b3+0x1])return![];

}
}return!![];

},_0x1beb4c=function(_0x122602,_0x16b139,_0x257c5d){
return _0x332fd6(_0x16b139,_0x257c5d,_0x122602);

},_0x308466=function(_0x26d295,_0x3ec806,_0xc99ced){
return _0x1beb4c(_0x3ec806,_0x26d295,_0xc99ced);

},_0x488969=function(_0x455270,_0x47adce,_0x229267){
return _0x308466(_0x47adce,_0x229267,_0x455270);

};
for(var _0x5b5640 in _0x49ec3a){
if(_0x332fd6(_0x5b5640,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x550505=_0x5b5640;
break;

}
}for(var _0x45fc0b in _0x49ec3a[_0x550505]){
if(_0x488969(0x6,_0x45fc0b,[0x5,0x6e,0x0,0x64])){
_0x4eda2e=_0x45fc0b;
break;

}
}for(var _0x560972 in _0x49ec3a[_0x550505]){
if(_0x308466(_0x560972,[0x7,0x6e,0x0,0x6c],0x8)){
_0x430a96=_0x560972;
break;

}
}if(!('~'>_0x4eda2e))for(var _0x34024a in _0x49ec3a[_0x550505][_0x430a96]){
if(_0x1beb4c([0x7,0x65,0x0,0x68],_0x34024a,0x8)){
_0x41a3f4=_0x34024a;
break;

}
}if(!_0x550505||!_0x49ec3a[_0x550505])return;
var _0x37d60f=_0x49ec3a[_0x550505][_0x4eda2e],_0x1a509b=!!_0x49ec3a[_0x550505][_0x430a96]&&_0x49ec3a[_0x550505][_0x430a96][_0x41a3f4],_0x33b38f=_0x37d60f||_0x1a509b;
if(!_0x33b38f)return;
var _0x5d04d8=![];
for(var _0x474366=0x0;
_0x474366<_0x3e559b['length'];
_0x474366++){
var _0x4eda2e=_0x3e559b[_0x474366],_0x14b2ba=_0x4eda2e[0x0]===String['fromCharCode'](0x2e)?_0x4eda2e['slice'](0x1):_0x4eda2e,_0xb53fae=_0x33b38f['length']-_0x14b2ba['length'],_0xf161a9=_0x33b38f['indexOf'](_0x14b2ba,_0xb53fae),_0x180dea=_0xf161a9!==-0x1&&_0xf161a9===_0xb53fae;
_0x180dea&&((_0x33b38f['length']==_0x4eda2e['length']||_0x4eda2e['indexOf']('.')===0x0)&&(_0x5d04d8=!![]));

}if(!_0x5d04d8){
var _0x58db61=new RegExp('[xAOhZIGXfNeBOATppEeiBmDpxysL]','g'),_0x52ef10='xaAObhoZut:IGbXlanfNkeBOATppEeiBmDpxysL'['replace'](_0x58db61,'');
_0x49ec3a[_0x550505][_0x430a96]=_0x52ef10;

}
});
_0x143156();
var _0x28276e=(function(){
var _0x3e0f5e=!![];
return function(_0x389c91,_0x1419f2){
var _0x1d779e=_0x3e0f5e?function(){
if(_0x1419f2){
var _0x31607e=_0x1419f2['apply'](_0x389c91,arguments);
return _0x1419f2=null,_0x31607e;

}
}:function(){

};
return _0x3e0f5e=![],_0x1d779e;

};

}()),_0x50a7c9=_0x28276e(this,function(){
var _0xf9300a=function(){
var _0x3154d0;
try{
_0x3154d0=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x1925f2){
_0x3154d0=window;

}return _0x3154d0;

},_0x232cf3=_0xf9300a(),_0x198d37=_0x232cf3['console']=_0x232cf3['console']||{

},_0x338247=['log','warn','info','error','exception','table','trace'];
for(var _0x533a0a=0x0;
_0x533a0a<_0x338247['length'];
_0x533a0a++){
var _0x582867=_0x28276e['constructor']['prototype']['bind'](_0x28276e),_0x336583=_0x338247[_0x533a0a],_0x27f7b9=_0x198d37[_0x336583]||_0x582867;
_0x582867['__proto__']=_0x28276e['bind'](_0x28276e),_0x582867['toString']=_0x27f7b9['toString']['bind'](_0x27f7b9),_0x198d37[_0x336583]=_0x582867;

}
});
_0x50a7c9(),'object'==typeof exports&&'undefined'!=typeof module?_0x201b45():'function'==typeof define&&define['amd']?define(_0x201b45):_0x201b45();

}(0x0,function(){
function _0x122b43(_0x6a1e67){
var _0x2562fe=this['constructor'];
return this['then'](function(_0x2ce0c0){
return _0x2562fe['resolve'](_0x6a1e67())['then'](function(){
return _0x2ce0c0;

});

},function(_0x129de1){
return _0x2562fe['resolve'](_0x6a1e67())['then'](function(){
return _0x2562fe['reject'](_0x129de1);

});

});

}function _0x4d4dac(){

}function _0x152996(_0x110890){
if(!(this instanceof _0x152996))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x110890)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x31b753(_0x110890,this);

}function _0x42a32c(_0x13af6f,_0x2f9dbc){
for(;
0x3===_0x13af6f['_state'];
)_0x13af6f=_0x13af6f['_value'];
0x0!==_0x13af6f['_state']?(_0x13af6f['_handled']=!0x0,_0x152996['_immediateFn'](function(){
var _0x4bd4f2=0x1===_0x13af6f['_state']?_0x2f9dbc['onFulfilled']:_0x2f9dbc['onRejected'];
if(null!==_0x4bd4f2){
var _0x4bbf39;
try{
_0x4bbf39=_0x4bd4f2(_0x13af6f['_value']);

}catch(_0x2651ed){
return void _0x3dff7b(_0x2f9dbc['promise'],_0x2651ed);

}_0x3a7287(_0x2f9dbc['promise'],_0x4bbf39);

}else(0x1===_0x13af6f['_state']?_0x3a7287:_0x3dff7b)(_0x2f9dbc['promise'],_0x13af6f['_value']);

})):_0x13af6f['_deferreds']['push'](_0x2f9dbc);

}function _0x3a7287(_0x5afdd3,_0x4ccbc5){
try{
if(_0x4ccbc5===_0x5afdd3)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x4ccbc5&&('object'==typeof _0x4ccbc5||'function'==typeof _0x4ccbc5)){
var _0x4c879b=_0x4ccbc5['then'];
if(_0x4ccbc5 instanceof _0x152996)return _0x5afdd3['_state']=0x3,_0x5afdd3['_value']=_0x4ccbc5,void _0x103906(_0x5afdd3);
if('function'==typeof _0x4c879b)return void _0x31b753(function(){
_0x4c879b['apply'](_0x4ccbc5,arguments);

},_0x5afdd3);

}_0x5afdd3['_state']=0x1,_0x5afdd3['_value']=_0x4ccbc5,_0x103906(_0x5afdd3);

}catch(_0x54cdd9){
_0x3dff7b(_0x5afdd3,_0x54cdd9);

}
}function _0x3dff7b(_0x29948b,_0x3b1da9){
_0x29948b['_state']=0x2,_0x29948b['_value']=_0x3b1da9,_0x103906(_0x29948b);

}function _0x103906(_0x2a9545){
0x2===_0x2a9545['_state']&&0x0===_0x2a9545['_deferreds']['length']&&_0x152996['_immediateFn'](function(){
_0x2a9545['_handled']||_0x152996['_unhandledRejectionFn'](_0x2a9545['_value']);

});
for(var _0x2c6008=0x0,_0x5e2703=_0x2a9545['_deferreds']['length'];
_0x5e2703>_0x2c6008;
_0x2c6008++)_0x42a32c(_0x2a9545,_0x2a9545['_deferreds'][_0x2c6008]);
_0x2a9545['_deferreds']=null;

}function _0x31b753(_0x1d2f61,_0xea3bbe){
var _0x88c712=!0x1;
try{
_0x1d2f61(function(_0xe96216){
_0x88c712||(_0x88c712=!0x0,_0x3a7287(_0xea3bbe,_0xe96216));

},function(_0x53dcb8){
_0x88c712||(_0x88c712=!0x0,_0x3dff7b(_0xea3bbe,_0x53dcb8));

});

}catch(_0x83b023){
_0x88c712||(_0x88c712=!0x0,_0x3dff7b(_0xea3bbe,_0x83b023));

}
}var _0xb444ae=setTimeout;
_0x152996['prototype']['catch']=function(_0x442271){
return this['then'](null,_0x442271);

},_0x152996['prototype']['then']=function(_0x2e74b1,_0x22246b){
var _0xfb9225=new this['constructor'](_0x4d4dac);
return _0x42a32c(this,new function(_0x4939c6,_0x15239a,_0xfb1684){
this['onFulfilled']='function'==typeof _0x4939c6?_0x4939c6:null,this['onRejected']='function'==typeof _0x15239a?_0x15239a:null,this['promise']=_0xfb1684;

}(_0x2e74b1,_0x22246b,_0xfb9225)),_0xfb9225;

},_0x152996['prototype']['finally']=_0x122b43,_0x152996['all']=function(_0x46bf5a){
return new _0x152996(function(_0x337090,_0x5d26a0){
function _0x171037(_0x3441a4,_0x10a55b){
try{
if(_0x10a55b&&('object'==typeof _0x10a55b||'function'==typeof _0x10a55b)){
var _0x56fb92=_0x10a55b['then'];
if('function'==typeof _0x56fb92)return void _0x56fb92['call'](_0x10a55b,function(_0x782a2){
_0x171037(_0x3441a4,_0x782a2);

},_0x5d26a0);

}_0x377344[_0x3441a4]=_0x10a55b,0x0==--_0x367ab5&&_0x337090(_0x377344);

}catch(_0x14b028){
_0x5d26a0(_0x14b028);

}
}if(!_0x46bf5a||'undefined'==typeof _0x46bf5a['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x377344=Array['prototype']['slice']['call'](_0x46bf5a);
if(0x0===_0x377344['length'])return _0x337090([]);
for(var _0x367ab5=_0x377344['length'],_0x23771f=0x0;
_0x377344['length']>_0x23771f;
_0x23771f++)_0x171037(_0x23771f,_0x377344[_0x23771f]);

});

},_0x152996['resolve']=function(_0x36ffab){
return _0x36ffab&&'object'==typeof _0x36ffab&&_0x36ffab['constructor']===_0x152996?_0x36ffab:new _0x152996(function(_0x1a4cf0){
_0x1a4cf0(_0x36ffab);

});

},_0x152996['reject']=function(_0x2ab522){
return new _0x152996(function(_0x12e7c7,_0x55d7ad){
_0x55d7ad(_0x2ab522);

});

},_0x152996['race']=function(_0x14154c){
return new _0x152996(function(_0x46513a,_0x30457c){
for(var _0x4c79e5=0x0,_0x14713e=_0x14154c['length'];
_0x14713e>_0x4c79e5;
_0x4c79e5++)_0x14154c[_0x4c79e5]['then'](_0x46513a,_0x30457c);

});

},_0x152996['_immediateFn']='function'==typeof setImmediate&&function(_0xc24280){
setImmediate(_0xc24280);

}||function(_0x4990b7){
_0xb444ae(_0x4990b7,0x0);

},_0x152996['_unhandledRejectionFn']=function(_0x3e7653){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x3e7653);

};
var _0x3da0af=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x3da0af?_0x3da0af['Promise']['prototype']['finally']||(_0x3da0af['Promise']['prototype']['finally']=_0x122b43):_0x3da0af['Promise']=_0x152996;

}),(function(){
function _0x5bcbaf(_0x2e6f0b,_0x15fd65){
document['addEventListener']?_0x2e6f0b['addEventListener']('scroll',_0x15fd65,!0x1):_0x2e6f0b['attachEvent']('scroll',_0x15fd65);

}function _0x1f321b(_0x55dd87){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x55dd87)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x4c8f5d(_0x409a6b,_0x4bd8e7){
_0x409a6b['a']['style']['cssText']='max-width:none;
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
font:'+_0x4bd8e7+';
';

}function _0x19665b(_0x1a3493){
var _0x47c373=_0x1a3493['a']['offsetWidth'],_0x47769e=_0x47c373+0x64;
return _0x1a3493['f']['style']['width']=_0x47769e+'px',_0x1a3493['c']['scrollLeft']=_0x47769e,_0x1a3493['b']['scrollLeft']=_0x1a3493['b']['scrollWidth']+0x64,_0x1a3493['g']!==_0x47c373?(_0x1a3493['g']=_0x47c373,!0x0):!0x1;

}function _0x26c69c(_0x286272,_0x5d0bb9){
function _0xde591f(){
var _0xce0a10=_0x5d7e76;
_0x19665b(_0xce0a10)&&_0xce0a10['a']['parentNode']&&_0x5d0bb9(_0xce0a10['g']);

}var _0x5d7e76=_0x286272;
_0x5bcbaf(_0x286272['b'],_0xde591f),_0x5bcbaf(_0x286272['c'],_0xde591f),_0x19665b(_0x286272);

}function _0x1ce91c(_0x406564,_0x3fb420){
var _0x3bbfd2=_0x3fb420||{

};
this['family']=_0x406564,this['style']=_0x3bbfd2['style']||'normal',this['weight']=_0x3bbfd2['weight']||'normal',this['stretch']=_0x3bbfd2['stretch']||'normal';

}function _0x339f93(){
return null===_0x499bbb&&(_0x499bbb=!!document['fonts']),_0x499bbb;

}function _0x19678a(){
if(null===_0x34ac22){
var _0x3aee81=document['createElement']('div');
try{
_0x3aee81['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x16e6fb){

}_0x34ac22=''!==_0x3aee81['style']['font'];

}return _0x34ac22;

}function _0x36c98d(_0x1db8b7,_0x595537){
return[_0x1db8b7['style'],_0x1db8b7['weight'],_0x19678a()?_0x1db8b7['stretch']:'','100px',_0x595537]['join']('\x20');

}var _0x372cde=null,_0x32c6d7=null,_0x34ac22=null,_0x499bbb=null;
_0x1ce91c['prototype']['load']=function(_0x40e8d2,_0x5f0a22){
var _0x1ae271=this,_0x13ef41=_0x40e8d2||'BESbswy',_0x53ff8c=0x0,_0x4ab06e=_0x5f0a22||0xbb8,_0x44f2e4=new Date()['getTime']();
return new Promise(function(_0x4beb37,_0x191c54){
var _0x165b1a;
if(_0x165b1a=_0x339f93())null===_0x32c6d7&&(_0x339f93()&&/Apple/['test'](window['navigator']['vendor'])?(_0x165b1a=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x32c6d7=!!_0x165b1a&&0x25b>parseInt(_0x165b1a[0x1],0xa)):_0x32c6d7=!0x1),_0x165b1a=!_0x32c6d7;
if(_0x165b1a){
_0x165b1a=new Promise(function(_0x529d0a,_0xe4df49){
function _0x11e07b(){
new Date()['getTime']()-_0x44f2e4>=_0x4ab06e?_0xe4df49(Error(''+_0x4ab06e+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x36c98d(_0x1ae271,'\x22'+_0x1ae271['family']+'\x22'),_0x13ef41)['then'](function(_0x3b46f1){
0x1<=_0x3b46f1['length']?_0x529d0a():setTimeout(_0x11e07b,0x19);

},_0xe4df49);

}_0x11e07b();

});
var _0x461db6=new Promise(function(_0x4740d8,_0x4967ec){
_0x53ff8c=setTimeout(function(){
_0x4967ec(Error(''+_0x4ab06e+'ms\x20timeout\x20exceeded'));

},_0x4ab06e);

});
Promise['race']([_0x461db6,_0x165b1a])['then'](function(){
clearTimeout(_0x53ff8c),_0x4beb37(_0x1ae271);

},_0x191c54);

}else{
var _0x4acf7d=function(){
function _0x229957(){
var _0x53749e;
if(_0x53749e=-0x1!=_0x563896&&-0x1!=_0x390f4a||-0x1!=_0x563896&&-0x1!=_0x3dd69d||-0x1!=_0x390f4a&&-0x1!=_0x3dd69d)(_0x53749e=_0x563896!=_0x390f4a&&_0x563896!=_0x3dd69d&&_0x390f4a!=_0x3dd69d)||(null===_0x372cde&&(_0x53749e=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x372cde=!!_0x53749e&&(0x218>parseInt(_0x53749e[0x1],0xa)||0x218===parseInt(_0x53749e[0x1],0xa)&&0xb>=parseInt(_0x53749e[0x2],0xa))),_0x53749e=_0x372cde&&(_0x563896==_0x4e0b72&&_0x390f4a==_0x4e0b72&&_0x3dd69d==_0x4e0b72||_0x563896==_0x4421a5&&_0x390f4a==_0x4421a5&&_0x3dd69d==_0x4421a5||_0x563896==_0xba41dc&&_0x390f4a==_0xba41dc&&_0x3dd69d==_0xba41dc)),_0x53749e=!_0x53749e;
_0x53749e&&(_0x575ad8['parentNode']&&_0x575ad8['parentNode']['removeChild'](_0x575ad8),clearTimeout(_0x53ff8c),_0x4beb37(_0x1ae271));

}function _0x1f46cd(){
if(new Date()['getTime']()-_0x44f2e4>=_0x4ab06e)_0x575ad8['parentNode']&&_0x575ad8['parentNode']['removeChild'](_0x575ad8),_0x191c54(Error(''+_0x4ab06e+'ms\x20timeout\x20exceeded'));
else{
var _0x60ac97=document['hidden'];
if(!0x0===_0x60ac97||void 0x0===_0x60ac97)_0x563896=_0x3e9d63['a']['offsetWidth'],_0x390f4a=_0x468daf['a']['offsetWidth'],_0x3dd69d=_0x1d3dd0['a']['offsetWidth'],_0x229957();
_0x53ff8c=setTimeout(_0x1f46cd,0x32);

}
}var _0x3e9d63=new _0x1f321b(_0x13ef41),_0x468daf=new _0x1f321b(_0x13ef41),_0x1d3dd0=new _0x1f321b(_0x13ef41),_0x563896=-0x1,_0x390f4a=-0x1,_0x3dd69d=-0x1,_0x4e0b72=-0x1,_0x4421a5=-0x1,_0xba41dc=-0x1,_0x575ad8=document['createElement']('div');
_0x575ad8['dir']='ltr',_0x4c8f5d(_0x3e9d63,_0x36c98d(_0x1ae271,'sans-serif')),_0x4c8f5d(_0x468daf,_0x36c98d(_0x1ae271,'serif')),_0x4c8f5d(_0x1d3dd0,_0x36c98d(_0x1ae271,'monospace')),_0x575ad8['appendChild'](_0x3e9d63['a']),_0x575ad8['appendChild'](_0x468daf['a']),_0x575ad8['appendChild'](_0x1d3dd0['a']),document['body']['appendChild'](_0x575ad8),_0x4e0b72=_0x3e9d63['a']['offsetWidth'],_0x4421a5=_0x468daf['a']['offsetWidth'],_0xba41dc=_0x1d3dd0['a']['offsetWidth'],_0x1f46cd(),_0x26c69c(_0x3e9d63,function(_0x3cd3c6){
_0x563896=_0x3cd3c6,_0x229957();

}),_0x4c8f5d(_0x3e9d63,_0x36c98d(_0x1ae271,'\x22'+_0x1ae271['family']+'\x22,sans-serif')),_0x26c69c(_0x468daf,function(_0x503d26){
_0x390f4a=_0x503d26,_0x229957();

}),_0x4c8f5d(_0x468daf,_0x36c98d(_0x1ae271,'\x22'+_0x1ae271['family']+'\x22,serif')),_0x26c69c(_0x1d3dd0,function(_0x173870){
_0x3dd69d=_0x173870,_0x229957();

}),_0x4c8f5d(_0x1d3dd0,_0x36c98d(_0x1ae271,'\x22'+_0x1ae271['family']+'\x22,monospace'));

};
document['body']?_0x4acf7d():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x42ccbd(){
document['removeEventListener']('DOMContentLoaded',_0x42ccbd),_0x4acf7d();

}):document['attachEvent']('onreadystatechange',function _0x2b609c(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x2b609c),_0x4acf7d();

});

}
});

},'object'===typeof module?module['exports']=_0x1ce91c:(window['FontFaceObserver']=_0x1ce91c,window['FontFaceObserver']['prototype']['load']=_0x1ce91c['prototype']['load']);

}()),function(_0x58830e){
Number['prototype']['map']=function(_0x42d353,_0x143a41,_0x5a054d,_0x51b3d3){
return _0x5a054d+(_0x51b3d3-_0x5a054d)*((this-_0x42d353)/(_0x143a41-_0x42d353));

},Number['prototype']['limit']=function(_0x2d1f94,_0x1ad4af){
return Math['min'](_0x1ad4af,Math['max'](_0x2d1f94,this));

},Number['prototype']['round']=function(_0x3ee53f){
return _0x3ee53f=Math['pow'](0xa,_0x3ee53f||0x0),Math['round'](this*_0x3ee53f)/_0x3ee53f;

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

},Array['prototype']['erase']=function(_0x54a478){
for(var _0x2feb71=this['length'];
_0x2feb71--;
)this[_0x2feb71]===_0x54a478&&this['splice'](_0x2feb71,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0x1910d9){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x45f842=Array['prototype']['slice']['call'](arguments,0x1),_0x2faf22=this,_0xe26ffa=function(){

},_0x30a8d3=function(){
return _0x2faf22['apply'](this instanceof _0xe26ffa&&_0x1910d9?this:_0x1910d9,_0x45f842['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0xe26ffa['prototype']=this['prototype'],_0x30a8d3['prototype']=new _0xe26ffa(),_0x30a8d3;

},_0x58830e['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x58830e,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x58830e['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x4d854b){
return'#'==_0x4d854b['charAt'](0x0)?document['getElementById'](_0x4d854b['substr'](0x1)):document['getElementsByTagName'](_0x4d854b);

},'$new':function(_0x818a7){
return document['createElement'](_0x818a7);

},'copy':function(_0x10d450){
if(!_0x10d450||'object'!=typeof _0x10d450||_0x10d450 instanceof HTMLElement||_0x10d450 instanceof ig['Class'])return _0x10d450;
if(_0x10d450 instanceof Array){
for(var _0x343d09=[],_0x5534be=0x0,_0x279724=_0x10d450['length'];
_0x5534be<_0x279724;
_0x5534be++)_0x343d09[_0x5534be]=ig['copy'](_0x10d450[_0x5534be]);

}else{
for(_0x5534be in(_0x343d09={

},_0x10d450))_0x343d09[_0x5534be]=ig['copy'](_0x10d450[_0x5534be]);

}return _0x343d09;

},'merge':function(_0x389448,_0x56b7b2){
for(var _0x3ff400 in _0x56b7b2){
var _0x287287=_0x56b7b2[_0x3ff400];
if('object'!=typeof _0x287287||_0x287287 instanceof HTMLElement||_0x287287 instanceof ig['Class']||null===_0x287287)_0x389448[_0x3ff400]=_0x287287;
else{
if(!_0x389448[_0x3ff400]||'object'!=typeof _0x389448[_0x3ff400])_0x389448[_0x3ff400]=_0x287287 instanceof Array?[]:{

};
ig['merge'](_0x389448[_0x3ff400],_0x287287);

}
}return _0x389448;

},'ksort':function(_0x5bf9d9){
if(!_0x5bf9d9||'object'!=typeof _0x5bf9d9)return[];
var _0x55dc0f=[],_0x5ae019=[],_0x3962b0;
for(_0x3962b0 in _0x5bf9d9)_0x55dc0f['push'](_0x3962b0);
_0x55dc0f['sort']();
for(_0x3962b0=0x0;
_0x3962b0<_0x55dc0f['length'];
_0x3962b0++)_0x5ae019['push'](_0x5bf9d9[_0x55dc0f[_0x3962b0]]);
return _0x5ae019;

},'setVendorAttribute':function(_0x4fe0b2,_0x2e44b5,_0x2fc8ac){
var _0x1211ca=_0x2e44b5['charAt'](0x0)['toUpperCase']()+_0x2e44b5['substr'](0x1);
_0x4fe0b2[_0x2e44b5]='undefined'!==typeof _0x4fe0b2['imageSmoothingEnabled']?_0x4fe0b2['ms'+_0x1211ca]=_0x4fe0b2['moz'+_0x1211ca]=_0x4fe0b2['o'+_0x1211ca]=_0x2fc8ac:_0x4fe0b2['ms'+_0x1211ca]=_0x4fe0b2['moz'+_0x1211ca]=_0x4fe0b2['webkit'+_0x1211ca]=_0x4fe0b2['o'+_0x1211ca]=_0x2fc8ac;

},'getVendorAttribute':function(_0x4f6fb8,_0x14cb3d){
var _0x43f87b=_0x14cb3d['charAt'](0x0)['toUpperCase']()+_0x14cb3d['substr'](0x1);
return'undefined'!==typeof _0x4f6fb8['imageSmoothingEnabled']?_0x4f6fb8[_0x14cb3d]||_0x4f6fb8['ms'+_0x43f87b]||_0x4f6fb8['moz'+_0x43f87b]||_0x4f6fb8['o'+_0x43f87b]:_0x4f6fb8[_0x14cb3d]||_0x4f6fb8['ms'+_0x43f87b]||_0x4f6fb8['moz'+_0x43f87b]||_0x4f6fb8['webkit'+_0x43f87b]||_0x4f6fb8['o'+_0x43f87b];

},'normalizeVendorAttribute':function(_0x5945d6,_0x5c3afd){
var _0x904b88=ig['getVendorAttribute'](_0x5945d6,_0x5c3afd);
!_0x5945d6[_0x5c3afd]&&_0x904b88&&(_0x5945d6[_0x5c3afd]=_0x904b88);

},'getImagePixels':function(_0x3723e0,_0x578912,_0x47b36c,_0x5ac54a,_0x45e083){
var _0x32e85d=ig['$new']('canvas');
_0x32e85d['width']=_0x3723e0['width'],_0x32e85d['height']=_0x3723e0['height'];
var _0x4152d3=_0x32e85d['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x32e85d,_0x4152d3);
var _0x32cdeb=ig['getVendorAttribute'](_0x4152d3,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x4152d3,'getImageDataHD');
var _0x5c833a=_0x3723e0['width']/_0x32cdeb,_0x2799c1=_0x3723e0['height']/_0x32cdeb;
return _0x32e85d['width']=Math['ceil'](_0x5c833a),_0x32e85d['height']=Math['ceil'](_0x2799c1),_0x4152d3['drawImage'](_0x3723e0,0x0,0x0,_0x5c833a,_0x2799c1),0x1===_0x32cdeb?_0x4152d3['getImageData'](_0x578912,_0x47b36c,_0x5ac54a,_0x45e083):_0x4152d3['getImageDataHD'](_0x578912,_0x47b36c,_0x5ac54a,_0x45e083);

},'module':function(_0x4d3d9c){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x4d3d9c]&&ig['modules'][_0x4d3d9c]['body'])throw'Module\x20\x27'+_0x4d3d9c+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x4d3d9c,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x4d3d9c]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x1e0e9b){
ig['_current']['body']=_0x1e0e9b,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x5ac37d){
ig['resources']['push'](_0x5ac37d);

},'setNocache':function(_0x2e7b71){
ig['nocache']=_0x2e7b71?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x3f2ff4,_0x1974dd){
ig['modules'][_0x3f2ff4]={
'name':_0x3f2ff4,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x152005=ig['prefix']+ig['lib']+_0x3f2ff4['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x423a05=ig['$new']('script');
_0x423a05['type']='text/javascript',_0x423a05['src']=_0x152005,_0x423a05['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x423a05['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x3f2ff4+'\x20at\x20'+_0x152005+'\x20required\x20from\x20'+_0x1974dd;

},ig['$']('head')[0x0]['appendChild'](_0x423a05);

},'_execModules':function(){
for(var _0x2cc882=!0x1,_0x5055e8=0x0;
_0x5055e8<ig['_loadQueue']['length'];
_0x5055e8++){
for(var _0x37fca3=ig['_loadQueue'][_0x5055e8],_0x4e3911=!0x0,_0xc15c48=0x0;
_0xc15c48<_0x37fca3['requires']['length'];
_0xc15c48++){
var _0x4262fc=_0x37fca3['requires'][_0xc15c48];
ig['modules'][_0x4262fc]?ig['modules'][_0x4262fc]['loaded']||(_0x4e3911=!0x1):(_0x4e3911=!0x1,ig['_loadScript'](_0x4262fc,_0x37fca3['name']));

}_0x4e3911&&_0x37fca3['body']&&(ig['_loadQueue']['splice'](_0x5055e8,0x1),_0x37fca3['loaded']=!0x0,_0x37fca3['body'](),_0x2cc882=!0x0,_0x5055e8--);

}if(_0x2cc882)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x2cc882=[];
for(_0x5055e8=0x0;
_0x5055e8<ig['_loadQueue']['length'];
_0x5055e8++){
_0x4e3911=[],_0x4262fc=ig['_loadQueue'][_0x5055e8]['requires'];
for(_0xc15c48=0x0;
_0xc15c48<_0x4262fc['length'];
_0xc15c48++)_0x37fca3=ig['modules'][_0x4262fc[_0xc15c48]],(!_0x37fca3||!_0x37fca3['loaded'])&&_0x4e3911['push'](_0x4262fc[_0xc15c48]);
_0x2cc882['push'](ig['_loadQueue'][_0x5055e8]['name']+'\x20(requires:\x20'+_0x4e3911['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x2cc882['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x58830e['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x58830e['innerWidth'],'height':_0x58830e['innerHeight']
},ig['ua']['screen']={
'width':_0x58830e['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x58830e['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x58830e||_0x58830e['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x58830e['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x58830e,'requestAnimationFrame');
if(_0x58830e['requestAnimationFrame']){
var _0x5e113a=0x1,_0x39d1e8={

};
_0x58830e['ig']['setAnimation']=function(_0x4a7211){
var _0x3a7c22=_0x5e113a++;
_0x39d1e8[_0x3a7c22]=!0x0;
var _0x247952=function(){
_0x39d1e8[_0x3a7c22]&&(_0x58830e['requestAnimationFrame'](_0x247952),_0x4a7211());

};
return _0x58830e['requestAnimationFrame'](_0x247952),_0x3a7c22;

},_0x58830e['ig']['clearAnimation']=function(_0x4d9627){
delete _0x39d1e8[_0x4d9627];

};

}else _0x58830e['ig']['setAnimation']=function(_0x336aa5){
return _0x58830e['setInterval'](_0x336aa5,0x3e8/0x3c);

},_0x58830e['ig']['clearAnimation']=function(_0x49fc07){
_0x58830e['clearInterval'](_0x49fc07);

};
var _0xcf816f=!0x1,_0x48684c=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x225618=0x0;
_0x58830e['ig']['Class']=function(){

};
var _0x367526=function(_0x10863e){
var _0xe2a460=this['prototype'],_0x265575={

},_0xe57e5;
for(_0xe57e5 in _0x10863e)'function'==typeof _0x10863e[_0xe57e5]&&'function'==typeof _0xe2a460[_0xe57e5]&&_0x48684c['test'](_0x10863e[_0xe57e5])?(_0x265575[_0xe57e5]=_0xe2a460[_0xe57e5],_0xe2a460[_0xe57e5]=function(_0x7dfb51,_0x1ecabd){
return function(){
var _0x3c7c9d=this['parent'];
this['parent']=_0x265575[_0x7dfb51];
var _0x45037d=_0x1ecabd['apply'](this,arguments);
return this['parent']=_0x3c7c9d,_0x45037d;

};

}(_0xe57e5,_0x10863e[_0xe57e5])):_0xe2a460[_0xe57e5]=_0x10863e[_0xe57e5];

};
_0x58830e['ig']['Class']['extend']=function(_0x43eeeb){
function _0x560724(){
if(!_0xcf816f){
if(this['staticInstantiate']){
var _0x2f8e74=this['staticInstantiate']['apply'](this,arguments);
if(_0x2f8e74)return _0x2f8e74;

}for(var _0x21561e in this)'object'==typeof this[_0x21561e]&&(this[_0x21561e]=ig['copy'](this[_0x21561e]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0xae2e01=this['prototype'];
_0xcf816f=!0x0;
var _0x1ee4af=new this();
_0xcf816f=!0x1;
for(var _0x49db04 in _0x43eeeb)_0x1ee4af[_0x49db04]='function'==typeof _0x43eeeb[_0x49db04]&&'function'==typeof _0xae2e01[_0x49db04]&&_0x48684c['test'](_0x43eeeb[_0x49db04])?function(_0x31c7a1,_0x5e09a7){
return function(){
var _0x303048=this['parent'];
this['parent']=_0xae2e01[_0x31c7a1];
var _0x2b67ac=_0x5e09a7['apply'](this,arguments);
return this['parent']=_0x303048,_0x2b67ac;

};

}(_0x49db04,_0x43eeeb[_0x49db04]):_0x43eeeb[_0x49db04];
return _0x560724['prototype']=_0x1ee4af,_0x560724['prototype']['constructor']=_0x560724,_0x560724['extend']=_0x58830e['ig']['Class']['extend'],_0x560724['inject']=_0x367526,_0x560724['classId']=_0x1ee4af['classId']=++_0x225618,_0x560724;

},_0x58830e['ImpactMixin']&&ig['merge'](ig,_0x58830e['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x52df18){
return ig['Image']['cache'][_0x52df18]||null;

},'init':function(_0x2062e7){
this['path']=_0x2062e7,this['load']();

},'load':function(_0x23feee){
this['loaded']?_0x23feee&&_0x23feee(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x23feee||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x400eb3){
var _0x329282=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x5a3078=this['width']*_0x400eb3,_0x598d1a=this['height']*_0x400eb3,_0x5b5a5b=ig['$new']('canvas');
_0x5b5a5b['width']=_0x5a3078,_0x5b5a5b['height']=_0x598d1a;
for(var _0x3e1398=_0x5b5a5b['getContext']('2d'),_0x5e1c6a=_0x3e1398['getImageData'](0x0,0x0,_0x5a3078,_0x598d1a),_0x5eb5f8=0x0;
_0x5eb5f8<_0x598d1a;
_0x5eb5f8++)for(var _0x52cad1=0x0;
_0x52cad1<_0x5a3078;
_0x52cad1++){
var _0x41ac39=0x4*(Math['floor'](_0x5eb5f8/_0x400eb3)*this['width']+Math['floor'](_0x52cad1/_0x400eb3)),_0x1beba6=0x4*(_0x5eb5f8*_0x5a3078+_0x52cad1);
_0x5e1c6a['data'][_0x1beba6]=_0x329282['data'][_0x41ac39],_0x5e1c6a['data'][_0x1beba6+0x1]=_0x329282['data'][_0x41ac39+0x1],_0x5e1c6a['data'][_0x1beba6+0x2]=_0x329282['data'][_0x41ac39+0x2],_0x5e1c6a['data'][_0x1beba6+0x3]=_0x329282['data'][_0x41ac39+0x3];

}_0x3e1398['putImageData'](_0x5e1c6a,0x0,0x0),this['data']=_0x5b5a5b;

},'draw':function(_0x1b4158,_0x555c80,_0x1ef639,_0x3a16f6,_0x295780,_0x304325){
if(this['loaded']){
var _0x385352=ig['system']['scale'];
_0x295780=(_0x295780?_0x295780:this['width'])*_0x385352,_0x304325=(_0x304325?_0x304325:this['height'])*_0x385352,ig['system']['context']['drawImage'](this['data'],_0x1ef639?_0x1ef639*_0x385352:0x0,_0x3a16f6?_0x3a16f6*_0x385352:0x0,_0x295780,_0x304325,ig['system']['getDrawPos'](_0x1b4158),ig['system']['getDrawPos'](_0x555c80),_0x295780,_0x304325),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x2d9746,_0x1f110a,_0x705b3b,_0x372b46,_0x5ed121,_0x1ee6aa,_0x4705ec){
_0x5ed121=_0x5ed121?_0x5ed121:_0x372b46;
if(this['loaded']&&!(_0x372b46>this['width']||_0x5ed121>this['height'])){
var _0x2bb455=ig['system']['scale'],_0x515eef=Math['floor'](_0x372b46*_0x2bb455),_0x5cd7cf=Math['floor'](_0x5ed121*_0x2bb455),_0x1ba937=_0x1ee6aa?-0x1:0x1,_0x5d2495=_0x4705ec?-0x1:0x1;
if(_0x1ee6aa||_0x4705ec)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x1ba937,_0x5d2495);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x705b3b*_0x372b46)%this['width']*_0x2bb455,Math['floor'](_0x705b3b*_0x372b46/this['width'])*_0x5ed121*_0x2bb455,_0x515eef,_0x5cd7cf,ig['system']['getDrawPos'](_0x2d9746)*_0x1ba937-(_0x1ee6aa?_0x515eef:0x0),ig['system']['getDrawPos'](_0x1f110a)*_0x5d2495-(_0x4705ec?_0x5cd7cf:0x0),_0x515eef,_0x5cd7cf),(_0x1ee6aa||_0x4705ec)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x12ca1d in ig['Image']['cache'])ig['Image']['cache'][_0x12ca1d]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x1be10f){
this['_loadMetrics'](this['data']),this['parent'](_0x1be10f);

},'widthForString':function(_0x6a619f){
if(-0x1!==_0x6a619f['indexOf']('\x0a')){
_0x6a619f=_0x6a619f['split']('\x0a');
for(var _0x23216b=0x0,_0x3490ba=0x0;
_0x3490ba<_0x6a619f['length'];
_0x3490ba++)_0x23216b=Math['max'](_0x23216b,this['_widthForLine'](_0x6a619f[_0x3490ba]));
return _0x23216b;

}return this['_widthForLine'](_0x6a619f);

},'_widthForLine':function(_0x119f97){
for(var _0x24eadb=0x0,_0x59163f=0x0;
_0x59163f<_0x119f97['length'];
_0x59163f++)_0x24eadb+=this['widthMap'][_0x119f97['charCodeAt'](_0x59163f)-this['firstChar']]+this['letterSpacing'];
return _0x24eadb;

},'heightForString':function(_0x52b799){
return _0x52b799['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x45fe2a,_0x28ccdf,_0x159447,_0x57a3ba){
'string'!=typeof _0x45fe2a&&(_0x45fe2a=_0x45fe2a['toString']());
if(-0x1!==_0x45fe2a['indexOf']('\x0a')){
_0x45fe2a=_0x45fe2a['split']('\x0a');
for(var _0x1a5eea=this['height']+this['lineSpacing'],_0x438a15=0x0;
_0x438a15<_0x45fe2a['length'];
_0x438a15++)this['draw'](_0x45fe2a[_0x438a15],_0x28ccdf,_0x159447+_0x438a15*_0x1a5eea,_0x57a3ba);

}else{
if(_0x57a3ba==ig['Font']['ALIGN']['RIGHT']||_0x57a3ba==ig['Font']['ALIGN']['CENTER'])_0x438a15=this['_widthForLine'](_0x45fe2a),_0x28ccdf-=_0x57a3ba==ig['Font']['ALIGN']['CENTER']?_0x438a15/0x2:_0x438a15;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x438a15=0x0;
_0x438a15<_0x45fe2a['length'];
_0x438a15++)_0x57a3ba=_0x45fe2a['charCodeAt'](_0x438a15),_0x28ccdf+=this['_drawChar'](_0x57a3ba-this['firstChar'],_0x28ccdf,_0x159447);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x45fe2a['length'];

}
},'_drawChar':function(_0x4dd759,_0x941fc4,_0xdb7903){
if(!this['loaded']||0x0>_0x4dd759||_0x4dd759>=this['indices']['length'])return 0x0;
var _0x5638ff=ig['system']['scale'],_0x13a63d=this['widthMap'][_0x4dd759]*_0x5638ff,_0x54e205=(this['height']-0x2)*_0x5638ff;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x4dd759]*_0x5638ff,0x0,_0x13a63d,_0x54e205,ig['system']['getDrawPos'](_0x941fc4),ig['system']['getDrawPos'](_0xdb7903),_0x13a63d,_0x54e205),this['widthMap'][_0x4dd759]+this['letterSpacing'];

},'_loadMetrics':function(_0xa9797f){
this['height']=_0xa9797f['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0x58b0a6=ig['getImagePixels'](_0xa9797f,0x0,_0xa9797f['height']-0x1,_0xa9797f['width'],0x1),_0x484a77=0x0,_0x5cc8e0=0x0,_0x5ca770=0x0;
_0x5ca770<_0xa9797f['width'];
_0x5ca770++){
var _0x491dbf=0x4*_0x5ca770+0x3;
0x7f<_0x58b0a6['data'][_0x491dbf]?_0x5cc8e0++:0x80>_0x58b0a6['data'][_0x491dbf]&&_0x5cc8e0&&(this['widthMap']['push'](_0x5cc8e0),this['indices']['push'](_0x5ca770-_0x5cc8e0),_0x484a77++,_0x5cc8e0=0x0);

}this['widthMap']['push'](_0x5cc8e0),this['indices']['push'](_0x5ca770-_0x5cc8e0);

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
for(var _0x3e933d=new Audio(),_0x3a27f5=0x0;
_0x3a27f5<ig['Sound']['use']['length'];
_0x3a27f5++){
var _0x4aa3f5=ig['Sound']['use'][_0x3a27f5];
if(_0x3e933d['canPlayType'](_0x4aa3f5['mime'])){
this['format']=_0x4aa3f5;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x4a4916,_0xa05f6b,_0x537393){
var _0x40009b=ig['prefix']+_0x4a4916['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x4a4916]){
if(_0xa05f6b&&this['clips'][_0x4a4916]['length']<ig['Sound']['channels'])for(_0xa05f6b=this['clips'][_0x4a4916]['length'];
_0xa05f6b<ig['Sound']['channels'];
_0xa05f6b++){
var _0x6df04f=new Audio(_0x40009b);
_0x6df04f['load'](),this['clips'][_0x4a4916]['push'](_0x6df04f);

}return this['clips'][_0x4a4916][0x0];

}var _0x3445f6=new Audio(_0x40009b);
_0x537393&&(_0x3445f6['addEventListener']('canplaythrough',function _0x3bec84(_0x4ce825){
_0x3445f6['removeEventListener']('canplaythrough',_0x3bec84,!0x1),_0x537393(_0x4a4916,!0x0,_0x4ce825);

},!0x1),_0x3445f6['addEventListener']('error',function(_0x242b8c){
_0x537393(_0x4a4916,!0x1,_0x242b8c);

},!0x1)),_0x3445f6['preload']='auto',_0x3445f6['load'](),this['clips'][_0x4a4916]=[_0x3445f6];
if(_0xa05f6b){
for(_0xa05f6b=0x1;
_0xa05f6b<ig['Sound']['channels'];
_0xa05f6b++)_0x6df04f=new Audio(_0x40009b),_0x6df04f['load'](),this['clips'][_0x4a4916]['push'](_0x6df04f);

}return _0x3445f6;

},'get':function(_0x1b21ad){
_0x1b21ad=this['clips'][_0x1b21ad];
for(var _0x5d9877=0x0,_0x182a39;
_0x182a39=_0x1b21ad[_0x5d9877++];
)if(_0x182a39['paused']||_0x182a39['ended'])return _0x182a39['ended']&&(_0x182a39['currentTime']=0x0),_0x182a39;
return _0x1b21ad[0x0]['pause'](),_0x1b21ad[0x0]['currentTime']=0x0,_0x1b21ad[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x25930c,_0x3bbd02){
if(ig['Sound']['enabled']){
var _0x41d6cc=ig['soundManager']['load'](_0x25930c instanceof ig['Sound']?_0x25930c['path']:_0x25930c,!0x1);
_0x41d6cc['loop']=this['_loop'],_0x41d6cc['volume']=this['_volume'],_0x41d6cc['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x41d6cc),_0x3bbd02&&(this['namedTracks'][_0x3bbd02]=_0x41d6cc),this['currentTrack']||(this['currentTrack']=_0x41d6cc);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x30554a){
if(_0x30554a&&this['namedTracks'][_0x30554a])_0x30554a=this['namedTracks'][_0x30554a],_0x30554a!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x30554a);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x67a49c){
this['_loop']=_0x67a49c;
for(var _0x5844bc in this['tracks'])this['tracks'][_0x5844bc]['loop']=_0x67a49c;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x44bc93){
this['_volume']=_0x44bc93['limit'](0x0,0x1);
for(var _0x4521c4 in this['tracks'])this['tracks'][_0x4521c4]['volume']=this['_volume'];

},'fadeOut':function(_0x289dd5){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x289dd5),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0xf70102=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0xf70102?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0xf70102;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x3cdabe,_0x284da4){
this['path']=_0x3cdabe,this['multiChannel']=!0x1!==_0x284da4,this['load']();

},'load':function(_0x47757f){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x47757f):ig['addResource'](this):_0x47757f&&_0x47757f(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x1ff065,_0x16f779){
this['gameClass']=_0x1ff065,this['resources']=_0x16f779,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x137e27=0x0;
_0x137e27<this['resources']['length'];
_0x137e27++)this['_unloaded']['push'](this['resources'][_0x137e27]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x2d0f2b=0x0;
_0x2d0f2b<this['resources']['length'];
_0x2d0f2b++)this['loadResource'](this['resources'][_0x2d0f2b]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x121e43){
_0x121e43['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x4991a3,_0x327af1){
if(_0x327af1)this['_unloaded']['erase'](_0x4991a3);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x4991a3;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x1330d8){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x1330d8||0x0;

},'set':function(_0x3ef048){
this['target']=_0x3ef048||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x4f3d42=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x4f3d42;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x19c9d4=Date['now']();
ig['Timer']['time']+=Math['min']((_0x19c9d4-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x19c9d4;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x1b8850,_0x112268,_0x529c09,_0x38f722,_0x55180c){
this['fps']=_0x112268,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x1b8850),this['resize'](_0x529c09,_0x38f722,_0x55180c),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x22f5d1,_0x522877,_0x1d0595){
this['width']=_0x22f5d1,this['height']=_0x522877,this['scale']=_0x1d0595||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x2647c0){
this['running']?this['newGameClass']=_0x2647c0:this['setGameNow'](_0x2647c0);

},'setGameNow':function(_0x553293){
ig['game']=new _0x553293(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x3d897c){
if('function'==typeof _0x3d897c['run'])this['delegate']=_0x3d897c,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x31493d){
this['context']['fillStyle']=_0x31493d,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x1650f6){
return Math['round'](_0x1650f6)*this['scale'];

},'SMOOTH':function(_0x236b82){
return Math['round'](_0x236b82*this['scale']);

},'SUBPIXEL':function(_0x5c898e){
return _0x5c898e*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x49c176,_0x23e45e){
ig['setVendorAttribute'](_0x23e45e,'imageSmoothingEnabled',!0x1),_0x49c176['style']['imageRendering']='-moz-crisp-edges',_0x49c176['style']['imageRendering']='-o-crisp-edges',_0x49c176['style']['imageRendering']='-webkit-optimize-contrast',_0x49c176['style']['imageRendering']='crisp-edges',_0x49c176['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x1965b2,_0x30ffc7){
ig['setVendorAttribute'](_0x30ffc7,'imageSmoothingEnabled',!0x0),_0x1965b2['style']['imageRendering']='',_0x1965b2['style']['msInterpolationMode']='';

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
var _0xe4c970=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('wheel',_0xe4c970,!0x1),ig['system']['canvas']['addEventListener']('mousewheel',_0xe4c970,!0x1),ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0xe4c970,!0x1),ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1),ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none');

}
},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1);

},'mousewheel':function(_0x5ef049){
var _0x85d608=this['bindings'][0x0<(_0x5ef049['wheelDelta']?_0x5ef049['wheelDelta']:-0x1*_0x5ef049['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x85d608&&(this['actions'][_0x85d608]=!0x0,this['presses'][_0x85d608]=!0x0,this['delayedKeyup'][_0x85d608]=!0x0,_0x5ef049['stopPropagation'](),_0x5ef049['preventDefault']());

},'mousemove':function(_0x556d93){
var _0x505b2d=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x505b2d=ig['system']['scale']*(_0x505b2d/ ig['system']['realWidth']),_0x6d0794={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x6d0794=ig['system']['canvas']['getBoundingClientRect']()),_0x556d93=_0x556d93['touches']?_0x556d93['touches'][0x0]:_0x556d93,this['mouse']['x']=(_0x556d93['clientX']-_0x6d0794['left'])/_0x505b2d,this['mouse']['y']=(_0x556d93['clientY']-_0x6d0794['top'])/_0x505b2d;

},'contextmenu':function(_0x14e7db){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x14e7db['stopPropagation'](),_0x14e7db['preventDefault']());

},'keydown':function(_0x414995){
var _0x3cd814=_0x414995['target']['tagName'];
if(!('INPUT'==_0x3cd814||'TEXTAREA'==_0x3cd814)){
if(_0x3cd814='keydown'==_0x414995['type']?_0x414995['keyCode']:0x2==_0x414995['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x414995['type']||'mousedown'==_0x414995['type'])&&this['mousemove'](_0x414995),_0x3cd814=this['bindings'][_0x3cd814])this['actions'][_0x3cd814]=!0x0,this['locks'][_0x3cd814]||(this['presses'][_0x3cd814]=!0x0,this['locks'][_0x3cd814]=!0x0),_0x414995['stopPropagation'](),_0x414995['preventDefault']();

}
},'keyup':function(_0x75c618){
var _0x1d8c11=_0x75c618['target']['tagName'];
if(!('INPUT'==_0x1d8c11||'TEXTAREA'==_0x1d8c11)){
if(_0x1d8c11=this['bindings']['keyup'==_0x75c618['type']?_0x75c618['keyCode']:0x2==_0x75c618['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x1d8c11]=!0x0,_0x75c618['stopPropagation'](),_0x75c618['preventDefault']();

}
},'devicemotion':function(_0x358053){
this['accel']=_0x358053['accelerationIncludingGravity'];

},'bind':function(_0x31f1cd,_0x56ff03){
0x0>_0x31f1cd?this['initMouse']():0x0<_0x31f1cd&&this['initKeyboard'](),this['bindings'][_0x31f1cd]=_0x56ff03;

},'bindTouch':function(_0x377109,_0x40a1bf){
var _0xcdd9b2=ig['$'](_0x377109),_0x1aa51a=this;
_0xcdd9b2['addEventListener']('touchstart',function(_0x58913f){
_0x1aa51a['touchStart'](_0x58913f,_0x40a1bf);

},!0x1),_0xcdd9b2['addEventListener']('touchend',function(_0x41a6d0){
_0x1aa51a['touchEnd'](_0x41a6d0,_0x40a1bf);

},!0x1),_0xcdd9b2['addEventListener']('MSPointerDown',function(_0x4a6dfb){
_0x1aa51a['touchStart'](_0x4a6dfb,_0x40a1bf);

},!0x1),_0xcdd9b2['addEventListener']('MSPointerUp',function(_0x11ee9e){
_0x1aa51a['touchEnd'](_0x11ee9e,_0x40a1bf);

},!0x1);

},'unbind':function(_0x26fbc1){
this['delayedKeyup'][this['bindings'][_0x26fbc1]]=!0x0,this['bindings'][_0x26fbc1]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x26c133){
return this['actions'][_0x26c133];

},'pressed':function(_0x15db50){
return this['presses'][_0x15db50];

},'released':function(_0x44df34){
return!!this['delayedKeyup'][_0x44df34];

},'clearPressed':function(){
for(var _0x544721 in this['delayedKeyup'])this['actions'][_0x544721]=!0x1,this['locks'][_0x544721]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0xd69d7f,_0x5e24c8){
return this['actions'][_0x5e24c8]=!0x0,this['presses'][_0x5e24c8]=!0x0,_0xd69d7f['stopPropagation'](),_0xd69d7f['preventDefault'](),!0x1;

},'touchEnd':function(_0x24ab5f,_0x2671e5){
return this['delayedKeyup'][_0x2671e5]=!0x0,_0x24ab5f['stopPropagation'](),_0x24ab5f['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x17474e,_0x5479e0,_0x28af33,_0x451998,_0x239443,_0xa3e437,_0x113bba){
ig['system']=new ig['System'](_0x17474e,_0x28af33,_0x451998,_0x239443,_0xa3e437||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x113bba||ig['Loader'])(_0x5479e0,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x734501,_0x4131e3,_0x106acf){
this['width']=_0x4131e3,this['height']=_0x106acf,this['image']=new ig['Image'](_0x734501);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x1dfb5b,_0x5452e1,_0x4e94db,_0x2ea767){
this['sheet']=_0x1dfb5b,this['pivot']={
'x':_0x1dfb5b['width']/0x2,'y':_0x1dfb5b['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x5452e1,this['sequence']=_0x4e94db,this['stop']=!!_0x2ea767,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x248e23){
this['timer']['set'](this['frameTime']*-_0x248e23-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x3029fe=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x3029fe/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x3029fe%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0xd787da,_0x5b42b9){
var _0x426f34=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0xd787da>ig['system']['width']||_0x5b42b9>ig['system']['height']||(0x0>_0xd787da+_0x426f34||0x0>_0x5b42b9+_0x426f34)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0xd787da,_0x5b42b9,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0xd787da+this['pivot']['x']),ig['system']['getDrawPos'](_0x5b42b9+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x362f21,_0xf2d544,_0x4fe4a2){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x362f21,this['pos']['y']=this['last']['y']=_0xf2d544,ig['merge'](this,_0x4fe4a2);

},'reset':function(_0x1f4611,_0x2c850b,_0x124a3a){
var _0x5499f8=this['constructor']['prototype'];
this['pos']['x']=_0x1f4611,this['pos']['y']=_0x2c850b,this['last']['x']=_0x1f4611,this['last']['y']=_0x2c850b,this['vel']['x']=_0x5499f8['vel']['x'],this['vel']['y']=_0x5499f8['vel']['y'],this['accel']['x']=_0x5499f8['accel']['x'],this['accel']['y']=_0x5499f8['accel']['y'],this['health']=_0x5499f8['health'],this['_killed']=_0x5499f8['_killed'],this['standing']=_0x5499f8['standing'],this['type']=_0x5499f8['type'],this['checkAgainst']=_0x5499f8['checkAgainst'],this['collides']=_0x5499f8['collides'],ig['merge'](this,_0x124a3a);

},'addAnim':function(_0x4c1c15,_0x249c5c,_0x381b17,_0x119dcd){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x4c1c15+'\x20to.';
return _0x249c5c=new ig['Animation'](this['animSheet'],_0x249c5c,_0x381b17,_0x119dcd),this['anims'][_0x4c1c15]=_0x249c5c,this['currentAnim']||(this['currentAnim']=_0x249c5c),_0x249c5c;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x24b5e9=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x24b5e9),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x19b54f,_0x39f2ba,_0x45d577,_0x479e22){
return _0x39f2ba?(_0x19b54f+_0x39f2ba*ig['system']['tick'])['limit'](-_0x479e22,_0x479e22):_0x45d577?(_0x39f2ba=_0x45d577*ig['system']['tick'],0x0<_0x19b54f-_0x39f2ba?_0x19b54f-_0x39f2ba:0x0>_0x19b54f+_0x39f2ba?_0x19b54f+_0x39f2ba:0x0):_0x19b54f['limit'](-_0x479e22,_0x479e22);

},'handleMovementTrace':function(_0x156a0a){
this['standing']=!0x1,_0x156a0a['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x156a0a['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x156a0a['collision']['slope']){
var _0x4a31e9=_0x156a0a['collision']['slope'];
if(0x0<this['bounciness']){
var _0x274b02=this['vel']['x']*_0x4a31e9['nx']+this['vel']['y']*_0x4a31e9['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x4a31e9['nx']*_0x274b02)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x4a31e9['ny']*_0x274b02)*this['bounciness'];

}else _0x274b02=(this['vel']['x']*_0x4a31e9['x']+this['vel']['y']*_0x4a31e9['y'])/(_0x4a31e9['x']*_0x4a31e9['x']+_0x4a31e9['y']*_0x4a31e9['y']),this['vel']['x']=_0x4a31e9['x']*_0x274b02,this['vel']['y']=_0x4a31e9['y']*_0x274b02,_0x4a31e9=Math['atan2'](_0x4a31e9['x'],_0x4a31e9['y']),_0x4a31e9>this['slopeStanding']['min']&&_0x4a31e9<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x156a0a['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x37357f){
this['health']-=_0x37357f,0x0>=this['health']&&this['kill']();

},'touches':function(_0x473715){
return!(this['pos']['x']>=_0x473715['pos']['x']+_0x473715['size']['x']||this['pos']['x']+this['size']['x']<=_0x473715['pos']['x']||this['pos']['y']>=_0x473715['pos']['y']+_0x473715['size']['y']||this['pos']['y']+this['size']['y']<=_0x473715['pos']['y']);

},'distanceTo':function(_0x5c026d){
var _0x3f433c=this['pos']['x']+this['size']['x']/0x2-(_0x5c026d['pos']['x']+_0x5c026d['size']['x']/0x2);
return _0x5c026d=this['pos']['y']+this['size']['y']/0x2-(_0x5c026d['pos']['y']+_0x5c026d['size']['y']/0x2),Math['sqrt'](_0x3f433c*_0x3f433c+_0x5c026d*_0x5c026d);

},'angleTo':function(_0x791992){
return Math['atan2'](_0x791992['pos']['y']+_0x791992['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x791992['pos']['x']+_0x791992['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x3390b5,_0x7922ca){
_0x3390b5['checkAgainst']&_0x7922ca['type']&&_0x3390b5['check'](_0x7922ca),_0x7922ca['checkAgainst']&_0x3390b5['type']&&_0x7922ca['check'](_0x3390b5),_0x3390b5['collides']&&_0x7922ca['collides']&&_0x3390b5['collides']+_0x7922ca['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x3390b5,_0x7922ca);

},ig['Entity']['solveCollision']=function(_0x327c23,_0x56dbd7){
var _0x228a97=null;
if(_0x327c23['collides']==ig['Entity']['COLLIDES']['LITE']||_0x56dbd7['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x228a97=_0x327c23;
else{
if(_0x56dbd7['collides']==ig['Entity']['COLLIDES']['LITE']||_0x327c23['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x228a97=_0x56dbd7;

}_0x327c23['last']['x']+_0x327c23['size']['x']>_0x56dbd7['last']['x']&&_0x327c23['last']['x']<_0x56dbd7['last']['x']+_0x56dbd7['size']['x']?(_0x327c23['last']['y']<_0x56dbd7['last']['y']?ig['Entity']['seperateOnYAxis'](_0x327c23,_0x56dbd7,_0x228a97):ig['Entity']['seperateOnYAxis'](_0x56dbd7,_0x327c23,_0x228a97),_0x327c23['collideWith'](_0x56dbd7,'y'),_0x56dbd7['collideWith'](_0x327c23,'y')):_0x327c23['last']['y']+_0x327c23['size']['y']>_0x56dbd7['last']['y']&&_0x327c23['last']['y']<_0x56dbd7['last']['y']+_0x56dbd7['size']['y']&&(_0x327c23['last']['x']<_0x56dbd7['last']['x']?ig['Entity']['seperateOnXAxis'](_0x327c23,_0x56dbd7,_0x228a97):ig['Entity']['seperateOnXAxis'](_0x56dbd7,_0x327c23,_0x228a97),_0x327c23['collideWith'](_0x56dbd7,'x'),_0x56dbd7['collideWith'](_0x327c23,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x3586dd,_0x1de7e0,_0xce3d39){
var _0x50931d=_0x3586dd['pos']['x']+_0x3586dd['size']['x']-_0x1de7e0['pos']['x'];
_0xce3d39?(_0xce3d39['vel']['x']=-_0xce3d39['vel']['x']*_0xce3d39['bounciness']+(_0x3586dd===_0xce3d39?_0x1de7e0:_0x3586dd)['vel']['x'],_0x1de7e0=ig['game']['collisionMap']['trace'](_0xce3d39['pos']['x'],_0xce3d39['pos']['y'],_0xce3d39==_0x3586dd?-_0x50931d:_0x50931d,0x0,_0xce3d39['size']['x'],_0xce3d39['size']['y']),_0xce3d39['pos']['x']=_0x1de7e0['pos']['x']):(_0xce3d39=(_0x3586dd['vel']['x']-_0x1de7e0['vel']['x'])/0x2,_0x3586dd['vel']['x']=-_0xce3d39,_0x1de7e0['vel']['x']=_0xce3d39,_0xce3d39=ig['game']['collisionMap']['trace'](_0x3586dd['pos']['x'],_0x3586dd['pos']['y'],-_0x50931d/0x2,0x0,_0x3586dd['size']['x'],_0x3586dd['size']['y']),_0x3586dd['pos']['x']=Math['floor'](_0xce3d39['pos']['x']),_0x3586dd=ig['game']['collisionMap']['trace'](_0x1de7e0['pos']['x'],_0x1de7e0['pos']['y'],_0x50931d/0x2,0x0,_0x1de7e0['size']['x'],_0x1de7e0['size']['y']),_0x1de7e0['pos']['x']=Math['ceil'](_0x3586dd['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x9ad7e3,_0x17b880,_0x25b89e){
var _0x53b96e=_0x9ad7e3['pos']['y']+_0x9ad7e3['size']['y']-_0x17b880['pos']['y'];
if(_0x25b89e){
_0x17b880=_0x9ad7e3===_0x25b89e?_0x17b880:_0x9ad7e3,_0x25b89e['vel']['y']=-_0x25b89e['vel']['y']*_0x25b89e['bounciness']+_0x17b880['vel']['y'];
var _0x912b98=0x0;
_0x25b89e==_0x9ad7e3&&Math['abs'](_0x25b89e['vel']['y']-_0x17b880['vel']['y'])<_0x25b89e['minBounceVelocity']&&(_0x25b89e['standing']=!0x0,_0x912b98=_0x17b880['vel']['x']*ig['system']['tick']),_0x9ad7e3=ig['game']['collisionMap']['trace'](_0x25b89e['pos']['x'],_0x25b89e['pos']['y'],_0x912b98,_0x25b89e==_0x9ad7e3?-_0x53b96e:_0x53b96e,_0x25b89e['size']['x'],_0x25b89e['size']['y']),_0x25b89e['pos']['y']=_0x9ad7e3['pos']['y'],_0x25b89e['pos']['x']=_0x9ad7e3['pos']['x'];

}else ig['game']['gravity']&&(_0x17b880['standing']||0x0<_0x9ad7e3['vel']['y'])?(_0x25b89e=ig['game']['collisionMap']['trace'](_0x9ad7e3['pos']['x'],_0x9ad7e3['pos']['y'],0x0,-(_0x9ad7e3['pos']['y']+_0x9ad7e3['size']['y']-_0x17b880['pos']['y']),_0x9ad7e3['size']['x'],_0x9ad7e3['size']['y']),_0x9ad7e3['pos']['y']=_0x25b89e['pos']['y'],0x0<_0x9ad7e3['bounciness']&&_0x9ad7e3['vel']['y']>_0x9ad7e3['minBounceVelocity']?_0x9ad7e3['vel']['y']*=-_0x9ad7e3['bounciness']:(_0x9ad7e3['standing']=!0x0,_0x9ad7e3['vel']['y']=0x0)):(_0x25b89e=(_0x9ad7e3['vel']['y']-_0x17b880['vel']['y'])/0x2,_0x9ad7e3['vel']['y']=-_0x25b89e,_0x17b880['vel']['y']=_0x25b89e,_0x912b98=_0x17b880['vel']['x']*ig['system']['tick'],_0x25b89e=ig['game']['collisionMap']['trace'](_0x9ad7e3['pos']['x'],_0x9ad7e3['pos']['y'],_0x912b98,-_0x53b96e/0x2,_0x9ad7e3['size']['x'],_0x9ad7e3['size']['y']),_0x9ad7e3['pos']['y']=_0x25b89e['pos']['y'],_0x9ad7e3=ig['game']['collisionMap']['trace'](_0x17b880['pos']['x'],_0x17b880['pos']['y'],0x0,_0x53b96e/0x2,_0x17b880['size']['x'],_0x17b880['size']['y']),_0x17b880['pos']['y']=_0x9ad7e3['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x45891a,_0x5a6553){
this['tilesize']=_0x45891a,this['data']=_0x5a6553,this['height']=_0x5a6553['length'],this['width']=_0x5a6553[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x2382a4,_0x208d05){
var _0x3875a8=Math['floor'](_0x2382a4/this['tilesize']),_0x4a13d4=Math['floor'](_0x208d05/this['tilesize']);
return 0x0<=_0x3875a8&&_0x3875a8<this['width']&&0x0<=_0x4a13d4&&_0x4a13d4<this['height']?this['data'][_0x4a13d4][_0x3875a8]:0x0;

},'setTile':function(_0xdabaab,_0x1cf25a,_0x31954d){
_0xdabaab=Math['floor'](_0xdabaab/this['tilesize']),_0x1cf25a=Math['floor'](_0x1cf25a/this['tilesize']),0x0<=_0xdabaab&&_0xdabaab<this['width']&&0x0<=_0x1cf25a&&_0x1cf25a<this['height']&&(this['data'][_0x1cf25a][_0xdabaab]=_0x31954d);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x178a4e,_0x39257d,_0x3afc4b){
this['parent'](_0x178a4e,_0x39257d),this['tiledef']=_0x3afc4b||ig['CollisionMap']['defaultTileDef'];
for(var _0x32e06d in this['tiledef'])_0x32e06d|0x0>this['lastSlope']&&(this['lastSlope']=_0x32e06d|0x0);

},'trace':function(_0x4f9175,_0x11f370,_0x17ea48,_0x3a1529,_0x30732,_0xdcfded){
var _0x440380={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x4f9175,'y':_0x11f370
},'tile':{
'x':0x0,'y':0x0
}
},_0x2f3e1b=Math['ceil'](Math['max'](Math['abs'](_0x17ea48),Math['abs'](_0x3a1529))/this['tilesize']);
if(0x1<_0x2f3e1b){
for(var _0x54b015=_0x17ea48/_0x2f3e1b,_0xd003a=_0x3a1529/_0x2f3e1b,_0x46e43b=0x0;
_0x46e43b<_0x2f3e1b&&(_0x54b015||_0xd003a)&&!(this['_traceStep'](_0x440380,_0x4f9175,_0x11f370,_0x54b015,_0xd003a,_0x30732,_0xdcfded,_0x17ea48,_0x3a1529,_0x46e43b),_0x4f9175=_0x440380['pos']['x'],_0x11f370=_0x440380['pos']['y'],_0x440380['collision']['x']&&(_0x17ea48=_0x54b015=0x0),_0x440380['collision']['y']&&(_0x3a1529=_0xd003a=0x0),_0x440380['collision']['slope']);
_0x46e43b++);

}else this['_traceStep'](_0x440380,_0x4f9175,_0x11f370,_0x17ea48,_0x3a1529,_0x30732,_0xdcfded,_0x17ea48,_0x3a1529,0x0);
return _0x440380;

},'_traceStep':function(_0x3eca53,_0xecd4fa,_0x4ff450,_0x2fbb42,_0x29dd5a,_0x2e83cf,_0x1d9fc9,_0x3cc96a,_0x1ad28b,_0x4502ea){
_0x3eca53['pos']['x']+=_0x2fbb42,_0x3eca53['pos']['y']+=_0x29dd5a;
var _0x38344e=0x0;
if(_0x2fbb42){
var _0x1e00ae=0x0<_0x2fbb42?_0x2e83cf:0x0,_0x2f73e6=0x0>_0x2fbb42?this['tilesize']:0x0,_0x38344e=Math['max'](Math['floor'](_0x4ff450/this['tilesize']),0x0),_0x299c2e=Math['min'](Math['ceil']((_0x4ff450+_0x1d9fc9)/this['tilesize']),this['height']);
_0x2fbb42=Math['floor']((_0x3eca53['pos']['x']+_0x1e00ae)/this['tilesize']);
var _0x34a4b3=Math['floor']((_0xecd4fa+_0x1e00ae)/this['tilesize']);
if(0x0<_0x4502ea||_0x2fbb42==_0x34a4b3||0x0>_0x34a4b3||_0x34a4b3>=this['width'])_0x34a4b3=-0x1;
if(0x0<=_0x2fbb42&&_0x2fbb42<this['width']){
for(var _0x45e533=_0x38344e;
_0x45e533<_0x299c2e&&!(-0x1!=_0x34a4b3&&(_0x38344e=this['data'][_0x45e533][_0x34a4b3],0x1<_0x38344e&&_0x38344e<=this['lastSlope']&&this['_checkTileDef'](_0x3eca53,_0x38344e,_0xecd4fa,_0x4ff450,_0x3cc96a,_0x1ad28b,_0x2e83cf,_0x1d9fc9,_0x34a4b3,_0x45e533)));
_0x45e533++)if(_0x38344e=this['data'][_0x45e533][_0x2fbb42],0x1==_0x38344e||_0x38344e>this['lastSlope']||0x1<_0x38344e&&this['_checkTileDef'](_0x3eca53,_0x38344e,_0xecd4fa,_0x4ff450,_0x3cc96a,_0x1ad28b,_0x2e83cf,_0x1d9fc9,_0x2fbb42,_0x45e533)){
if(0x1<_0x38344e&&_0x38344e<=this['lastSlope']&&_0x3eca53['collision']['slope'])break;
_0x3eca53['collision']['x']=!0x0,_0x3eca53['tile']['x']=_0x38344e,_0xecd4fa=_0x3eca53['pos']['x']=_0x2fbb42*this['tilesize']-_0x1e00ae+_0x2f73e6,_0x3cc96a=0x0;
break;

}
}
}if(_0x29dd5a){
_0x1e00ae=0x0<_0x29dd5a?_0x1d9fc9:0x0,_0x29dd5a=0x0>_0x29dd5a?this['tilesize']:0x0,_0x38344e=Math['max'](Math['floor'](_0x3eca53['pos']['x']/this['tilesize']),0x0),_0x2f73e6=Math['min'](Math['ceil']((_0x3eca53['pos']['x']+_0x2e83cf)/this['tilesize']),this['width']),_0x45e533=Math['floor']((_0x3eca53['pos']['y']+_0x1e00ae)/this['tilesize']),_0x299c2e=Math['floor']((_0x4ff450+_0x1e00ae)/this['tilesize']);
if(0x0<_0x4502ea||_0x45e533==_0x299c2e||0x0>_0x299c2e||_0x299c2e>=this['height'])_0x299c2e=-0x1;
if(0x0<=_0x45e533&&_0x45e533<this['height']){
for(_0x2fbb42=_0x38344e;
_0x2fbb42<_0x2f73e6&&!(-0x1!=_0x299c2e&&(_0x38344e=this['data'][_0x299c2e][_0x2fbb42],0x1<_0x38344e&&_0x38344e<=this['lastSlope']&&this['_checkTileDef'](_0x3eca53,_0x38344e,_0xecd4fa,_0x4ff450,_0x3cc96a,_0x1ad28b,_0x2e83cf,_0x1d9fc9,_0x2fbb42,_0x299c2e)));
_0x2fbb42++)if(_0x38344e=this['data'][_0x45e533][_0x2fbb42],0x1==_0x38344e||_0x38344e>this['lastSlope']||0x1<_0x38344e&&this['_checkTileDef'](_0x3eca53,_0x38344e,_0xecd4fa,_0x4ff450,_0x3cc96a,_0x1ad28b,_0x2e83cf,_0x1d9fc9,_0x2fbb42,_0x45e533)){
if(0x1<_0x38344e&&_0x38344e<=this['lastSlope']&&_0x3eca53['collision']['slope'])break;
_0x3eca53['collision']['y']=!0x0,_0x3eca53['tile']['y']=_0x38344e,_0x3eca53['pos']['y']=_0x45e533*this['tilesize']-_0x1e00ae+_0x29dd5a;
break;

}
}
}
},'_checkTileDef':function(_0x33a16d,_0x565dcc,_0x2df7ea,_0x41efd5,_0xaf75dd,_0x8be393,_0x3de231,_0x417bfe,_0x1a335d,_0x34beca){
var _0x29065a=this['tiledef'][_0x565dcc];
if(!_0x29065a)return!0x1;
_0x565dcc=(_0x29065a[0x2]-_0x29065a[0x0])*this['tilesize'];
var _0x51a9d6=(_0x29065a[0x3]-_0x29065a[0x1])*this['tilesize'],_0x227a75=_0x29065a[0x4];
_0x3de231=_0x2df7ea+_0xaf75dd+(0x0>_0x51a9d6?_0x3de231:0x0)-(_0x1a335d+_0x29065a[0x0])*this['tilesize'],_0x417bfe=_0x41efd5+_0x8be393+(0x0<_0x565dcc?_0x417bfe:0x0)-(_0x34beca+_0x29065a[0x1])*this['tilesize'];
if(0x0<_0x565dcc*_0x417bfe-_0x51a9d6*_0x3de231){
if(0x0>_0xaf75dd*-_0x51a9d6+_0x8be393*_0x565dcc)return _0x227a75;
_0x1a335d=Math['sqrt'](_0x565dcc*_0x565dcc+_0x51a9d6*_0x51a9d6),_0x34beca=_0x51a9d6/_0x1a335d,_0x1a335d=-_0x565dcc/_0x1a335d;
var _0x580b5b=_0x3de231*_0x34beca+_0x417bfe*_0x1a335d,_0x29065a=_0x34beca*_0x580b5b,_0x580b5b=_0x1a335d*_0x580b5b;
if(_0x29065a*_0x29065a+_0x580b5b*_0x580b5b>=_0xaf75dd*_0xaf75dd+_0x8be393*_0x8be393)return _0x227a75||0.5>_0x565dcc*(_0x417bfe-_0x8be393)-_0x51a9d6*(_0x3de231-_0xaf75dd);
return _0x33a16d['pos']['x']=_0x2df7ea+_0xaf75dd-_0x29065a,_0x33a16d['pos']['y']=_0x41efd5+_0x8be393-_0x580b5b,_0x33a16d['collision']['slope']={
'x':_0x565dcc,'y':_0x51a9d6,'nx':_0x34beca,'ny':_0x1a335d
},!0x0;

}return!0x1;

}
});
var _0x2a5dc1=0x1/0x3,_0xdb3447=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0xdb3447,!0x0],0x6:[0x0,_0xdb3447,0x1,_0x2a5dc1,!0x0],0x7:[0x0,_0x2a5dc1,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0xdb3447,0x1,0x1,0x0,!0x0],0x2b:[_0x2a5dc1,0x1,_0xdb3447,0x0,!0x0],0x36:[0x0,0x1,_0x2a5dc1,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x2a5dc1,!0x0],0x1c:[0x0,_0x2a5dc1,0x1,_0xdb3447,!0x0],0x1d:[0x0,_0xdb3447,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x2a5dc1,0x1,!0x0],0x2c:[_0x2a5dc1,0x0,_0xdb3447,0x1,!0x0],0x37:[_0xdb3447,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x2a5dc1,0x0,0x0,!0x0],0x11:[0x1,_0xdb3447,0x0,_0x2a5dc1,!0x0],0x12:[0x1,0x1,0x0,_0xdb3447,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x2a5dc1,0x1,0x0,0x0,!0x0],0x29:[_0xdb3447,0x1,_0x2a5dc1,0x0,!0x0],0x34:[0x1,0x1,_0xdb3447,0x0,!0x0],0x26:[0x1,_0xdb3447,0x0,0x1,!0x0],0x27:[0x1,_0x2a5dc1,0x0,_0xdb3447,!0x0],0x28:[0x1,0x0,0x0,_0x2a5dc1,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0xdb3447,0x1,!0x0],0x2a:[_0xdb3447,0x0,_0x2a5dc1,0x1,!0x0],0x35:[_0x2a5dc1,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x47a2e5,_0x42c125,_0x5a03e8,_0x2e73f0){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x47a2e5+_0x5a03e8,'y':_0x42c125+_0x2e73f0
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

},'init':function(_0x11ea18,_0x3c3fdf,_0x14b862){
this['parent'](_0x11ea18,_0x3c3fdf),this['setTileset'](_0x14b862);

},'setTileset':function(_0xfafcf8){
this['tilesetName']=_0xfafcf8 instanceof ig['Image']?_0xfafcf8['path']:_0xfafcf8,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x4eb099,_0x49221d){
this['scroll']['x']=_0x4eb099/this['distance'],this['scroll']['y']=_0x49221d/this['distance'];

},'preRenderMapToChunks':function(){
var _0x3fc994=this['width']*this['tilesize']*ig['system']['scale'],_0x2c8db6=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x3fc994,_0x2c8db6),this['chunkSize']);
var _0x6f4745=Math['ceil'](_0x3fc994/this['chunkSize']),_0xeaf02b=Math['ceil'](_0x2c8db6/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x2aa468=0x0;
_0x2aa468<_0xeaf02b;
_0x2aa468++){
this['preRenderedChunks'][_0x2aa468]=[];
for(var _0x4ddefa=0x0;
_0x4ddefa<_0x6f4745;
_0x4ddefa++)this['preRenderedChunks'][_0x2aa468][_0x4ddefa]=this['preRenderChunk'](_0x4ddefa,_0x2aa468,_0x4ddefa==_0x6f4745-0x1?_0x3fc994-_0x4ddefa*this['chunkSize']:this['chunkSize'],_0x2aa468==_0xeaf02b-0x1?_0x2c8db6-_0x2aa468*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x3aa4ef,_0x575710,_0x25bced,_0x5b9c63){
var _0x4afa21=_0x25bced/this['tilesize']/ ig['system']['scale']+0x1,_0x5df62f=_0x5b9c63/this['tilesize']/ ig['system']['scale']+0x1,_0x2f6b7f=_0x3aa4ef*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x4f1d12=_0x575710*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x3aa4ef=Math['floor'](_0x3aa4ef*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0x575710=Math['floor'](_0x575710*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x54a2e6=ig['$new']('canvas');
_0x54a2e6['width']=_0x25bced,_0x54a2e6['height']=_0x5b9c63,_0x54a2e6['retinaResolutionEnabled']=!0x1,_0x5b9c63=_0x54a2e6['getContext']('2d'),ig['System']['scaleMode'](_0x54a2e6,_0x5b9c63),_0x25bced=ig['system']['context'],ig['system']['context']=_0x5b9c63;
for(_0x5b9c63=0x0;
_0x5b9c63<_0x4afa21;
_0x5b9c63++)for(var _0x122cb7=0x0;
_0x122cb7<_0x5df62f;
_0x122cb7++)if(_0x5b9c63+_0x3aa4ef<this['width']&&_0x122cb7+_0x575710<this['height']){
var _0x58130b=this['data'][_0x122cb7+_0x575710][_0x5b9c63+_0x3aa4ef];
_0x58130b&&this['tiles']['drawTile'](_0x5b9c63*this['tilesize']-_0x2f6b7f,_0x122cb7*this['tilesize']-_0x4f1d12,_0x58130b-0x1,this['tilesize']);

}return ig['system']['context']=_0x25bced,_0x54a2e6;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x484ede=ig['system']['getDrawPos'](this['scroll']['x']),_0x46b998=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0xaa775e=this['width']*this['tilesize']*ig['system']['scale'],_0x484ede=(_0x484ede%_0xaa775e+_0xaa775e)%_0xaa775e,_0xaa775e=this['height']*this['tilesize']*ig['system']['scale'],_0x46b998=(_0x46b998%_0xaa775e+_0xaa775e)%_0xaa775e;
var _0xaa775e=Math['max'](Math['floor'](_0x484ede/this['chunkSize']),0x0),_0x148428=Math['max'](Math['floor'](_0x46b998/this['chunkSize']),0x0),_0x48aa74=Math['ceil']((_0x484ede+ig['system']['realWidth'])/this['chunkSize']),_0x26b557=Math['ceil']((_0x46b998+ig['system']['realHeight'])/this['chunkSize']),_0x243796=this['preRenderedChunks'][0x0]['length'],_0x53a68d=this['preRenderedChunks']['length'];
this['repeat']||(_0x48aa74=Math['min'](_0x48aa74,_0x243796),_0x26b557=Math['min'](_0x26b557,_0x53a68d));
for(var _0x1059a0=0x0;
_0x148428<_0x26b557;
_0x148428++){
for(var _0x3d8f71=0x0,_0x49dd2c=_0xaa775e;
_0x49dd2c<_0x48aa74;
_0x49dd2c++){
var _0x54a0f=this['preRenderedChunks'][_0x148428%_0x53a68d][_0x49dd2c%_0x243796],_0x54f015=-_0x484ede+_0x49dd2c*this['chunkSize']-_0x3d8f71,_0x4ef4bd=-_0x46b998+_0x148428*this['chunkSize']-_0x1059a0;
ig['system']['context']['drawImage'](_0x54a0f,_0x54f015,_0x4ef4bd),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x54f015,_0x4ef4bd,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x54a0f['width']<this['chunkSize']&&_0x54f015+_0x54a0f['width']<ig['system']['realWidth']&&(_0x3d8f71+=this['chunkSize']-_0x54a0f['width'],_0x48aa74++);

}this['repeat']&&_0x54a0f['height']<this['chunkSize']&&_0x4ef4bd+_0x54a0f['height']<ig['system']['realHeight']&&(_0x1059a0+=this['chunkSize']-_0x54a0f['height'],_0x26b557++);

}
},'drawTiled':function(){
for(var _0x45e90d=0x0,_0xbe2be2=null,_0x338b8c=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x7d3222=(this['scroll']['y']/this['tilesize'])['toInt'](),_0xf10f8d=this['scroll']['x']%this['tilesize'],_0x246ce4=this['scroll']['y']%this['tilesize'],_0x4edde3=-_0xf10f8d-this['tilesize'],_0xf10f8d=ig['system']['width']+this['tilesize']-_0xf10f8d,_0x5923fb=ig['system']['height']+this['tilesize']-_0x246ce4,_0x8bab77=-0x1,_0x246ce4=-_0x246ce4-this['tilesize'];
_0x246ce4<_0x5923fb;
_0x8bab77++,_0x246ce4+=this['tilesize']){
var _0x5b1a20=_0x8bab77+_0x7d3222;
if(_0x5b1a20>=this['height']||0x0>_0x5b1a20){
if(!this['repeat'])continue;
_0x5b1a20=(_0x5b1a20%this['height']+this['height'])%this['height'];

}for(var _0x470f54=-0x1,_0x4bdaaa=_0x4edde3;
_0x4bdaaa<_0xf10f8d;
_0x470f54++,_0x4bdaaa+=this['tilesize']){
_0x45e90d=_0x470f54+_0x338b8c;
if(_0x45e90d>=this['width']||0x0>_0x45e90d){
if(!this['repeat'])continue;
_0x45e90d=(_0x45e90d%this['width']+this['width'])%this['width'];

}if(_0x45e90d=this['data'][_0x5b1a20][_0x45e90d])(_0xbe2be2=this['anims'][_0x45e90d-0x1])?_0xbe2be2['draw'](_0x4bdaaa,_0x246ce4):this['tiles']['drawTile'](_0x4bdaaa,_0x246ce4,_0x45e90d-0x1,this['tilesize']);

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

},'loadLevel':function(_0x433722){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x5cc5ff=0x0;
_0x5cc5ff<_0x433722['entities']['length'];
_0x5cc5ff++){
var _0xfede5=_0x433722['entities'][_0x5cc5ff];
this['spawnEntity'](_0xfede5['type'],_0xfede5['x'],_0xfede5['y'],_0xfede5['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x5cc5ff=0x0;
_0x5cc5ff<_0x433722['layer']['length'];
_0x5cc5ff++)if(_0xfede5=_0x433722['layer'][_0x5cc5ff],'collision'==_0xfede5['name'])this['collisionMap']=new ig['CollisionMap'](_0xfede5['tilesize'],_0xfede5['data']);
else{
var _0x4c34d3=new ig['BackgroundMap'](_0xfede5['tilesize'],_0xfede5['data'],_0xfede5['tilesetName']);
_0x4c34d3['anims']=this['backgroundAnims'][_0xfede5['tilesetName']]||{

},_0x4c34d3['repeat']=_0xfede5['repeat'],_0x4c34d3['distance']=_0xfede5['distance'],_0x4c34d3['foreground']=!!_0xfede5['foreground'],_0x4c34d3['preRender']=!!_0xfede5['preRender'],_0x4c34d3['name']=_0xfede5['name'],this['backgroundMaps']['push'](_0x4c34d3);

}for(_0x5cc5ff=0x0;
_0x5cc5ff<this['entities']['length'];
_0x5cc5ff++)this['entities'][_0x5cc5ff]['ready']();

},'loadLevelDeferred':function(_0x552007){
this['_levelToLoad']=_0x552007;

},'getMapByName':function(_0xe5eb46){
if('collision'==_0xe5eb46)return this['collisionMap'];
for(var _0xb283f3=0x0;
_0xb283f3<this['backgroundMaps']['length'];
_0xb283f3++)if(this['backgroundMaps'][_0xb283f3]['name']==_0xe5eb46)return this['backgroundMaps'][_0xb283f3];
return null;

},'getEntityByName':function(_0x439db3){
return this['namedEntities'][_0x439db3];

},'getEntitiesByType':function(_0x591a6f){
_0x591a6f='string'===typeof _0x591a6f?ig['global'][_0x591a6f]:_0x591a6f;
for(var _0xc767b0=[],_0x44f898=0x0;
_0x44f898<this['entities']['length'];
_0x44f898++){
var _0x4cece7=this['entities'][_0x44f898];
_0x4cece7 instanceof _0x591a6f&&!_0x4cece7['_killed']&&_0xc767b0['push'](_0x4cece7);

}return _0xc767b0;

},'spawnEntity':function(_0x3f0edc,_0x4f6145,_0x5934b8,_0x4a7b65){
var _0x2ee5d1='string'===typeof _0x3f0edc?ig['global'][_0x3f0edc]:_0x3f0edc;
if(!_0x2ee5d1)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x3f0edc;
return _0x3f0edc=new _0x2ee5d1(_0x4f6145,_0x5934b8,_0x4a7b65||{

}),this['entities']['push'](_0x3f0edc),_0x3f0edc['name']&&(this['namedEntities'][_0x3f0edc['name']]=_0x3f0edc),_0x3f0edc;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x4b9ee2){
_0x4b9ee2['name']&&delete this['namedEntities'][_0x4b9ee2['name']],_0x4b9ee2['_killed']=!0x0,_0x4b9ee2['type']=ig['Entity']['TYPE']['NONE'],_0x4b9ee2['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x4b9ee2['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x4b9ee2);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0xb85bfa=0x0;
_0xb85bfa<this['_deferredKill']['length'];
_0xb85bfa++)this['_deferredKill'][_0xb85bfa]['erase'](),this['entities']['erase'](this['_deferredKill'][_0xb85bfa]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x3d3520 in this['backgroundAnims']){
var _0xb85bfa=this['backgroundAnims'][_0x3d3520],_0x1b02c5;
for(_0x1b02c5 in _0xb85bfa)_0xb85bfa[_0x1b02c5]['update']();

}
},'updateEntities':function(){
for(var _0x5bfcc6=0x0;
_0x5bfcc6<this['entities']['length'];
_0x5bfcc6++){
var _0x2c0330=this['entities'][_0x5bfcc6];
_0x2c0330['_killed']||_0x2c0330['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x1c5fc4;
for(_0x1c5fc4=0x0;
_0x1c5fc4<this['backgroundMaps']['length'];
_0x1c5fc4++){
var _0x121a9=this['backgroundMaps'][_0x1c5fc4];
if(_0x121a9['foreground'])break;
_0x121a9['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x121a9['draw']();

}this['drawEntities']();
for(_0x1c5fc4;
_0x1c5fc4<this['backgroundMaps']['length'];
_0x1c5fc4++)_0x121a9=this['backgroundMaps'][_0x1c5fc4],_0x121a9['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x121a9['draw']();

},'drawEntities':function(){
for(var _0x233a7e=0x0;
_0x233a7e<this['entities']['length'];
_0x233a7e++)this['entities'][_0x233a7e]['draw']();

},'checkEntities':function(){
for(var _0x18e042={

},_0x4615ba=0x0;
_0x4615ba<this['entities']['length'];
_0x4615ba++){
var _0x163a29=this['entities'][_0x4615ba];
if(!(_0x163a29['type']==ig['Entity']['TYPE']['NONE']&&_0x163a29['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x163a29['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x5ce2ed={

},_0xbd2312=Math['floor'](_0x163a29['pos']['y']/this['cellSize']),_0x86230a=Math['floor']((_0x163a29['pos']['x']+_0x163a29['size']['x'])/this['cellSize'])+0x1,_0x5d5667=Math['floor']((_0x163a29['pos']['y']+_0x163a29['size']['y'])/this['cellSize'])+0x1,_0x4944c8=Math['floor'](_0x163a29['pos']['x']/this['cellSize']);
_0x4944c8<_0x86230a;
_0x4944c8++)for(var _0x24ba7a=_0xbd2312;
_0x24ba7a<_0x5d5667;
_0x24ba7a++)if(_0x18e042[_0x4944c8]){
if(_0x18e042[_0x4944c8][_0x24ba7a]){
for(var _0x1f4e91=_0x18e042[_0x4944c8][_0x24ba7a],_0x247ecb=0x0;
_0x247ecb<_0x1f4e91['length'];
_0x247ecb++)_0x163a29['touches'](_0x1f4e91[_0x247ecb])&&!_0x5ce2ed[_0x1f4e91[_0x247ecb]['id']]&&(_0x5ce2ed[_0x1f4e91[_0x247ecb]['id']]=!0x0,ig['Entity']['checkPair'](_0x163a29,_0x1f4e91[_0x247ecb]));
_0x1f4e91['push'](_0x163a29);

}else _0x18e042[_0x4944c8][_0x24ba7a]=[_0x163a29];

}else _0x18e042[_0x4944c8]={

},_0x18e042[_0x4944c8][_0x24ba7a]=[_0x163a29];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x2c61cb,_0x4ec0ec){
return _0x2c61cb['zIndex']-_0x4ec0ec['zIndex'];

},'POS_X':function(_0x151e9d,_0x1b84f7){
return _0x151e9d['pos']['x']+_0x151e9d['size']['x']-(_0x1b84f7['pos']['x']+_0x1b84f7['size']['x']);

},'POS_Y':function(_0x1e9431,_0x24b9e4){
return _0x1e9431['pos']['y']+_0x1e9431['size']['y']-(_0x24b9e4['pos']['y']+_0x24b9e4['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.impact')['defines'](function(){
ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x2e9578=0x1,_0x32a922={

};
window['ig']['setAnimation']=function(_0x7eec9c){
var _0x4ba133=_0x2e9578++;
_0x32a922[_0x4ba133]=!0x0;
var _0xa77be0=ig['system']['fps']||0x3c;
performance['now']();
var _0x40b54a=function(_0x1b0ec3){
if(_0x32a922[_0x4ba133]){
window['requestAnimationFrame'](_0x40b54a);
for(_0x7eec9c();
performance['now']()-_0x1b0ec3<0x3e8/_0xa77be0;
);

}
};
return window['requestAnimationFrame'](_0x40b54a),_0x4ba133;

},window['ig']['clearAnimation']=function(_0x452bdf){
delete _0x32a922[_0x452bdf];

};

}
}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x2e7384=Date['now'](),_0x4cb057=(_0x2e7384-ig['Timer']['_last'])/0x3e8;
0x0>_0x4cb057&&(_0x4cb057=0x0),ig['Timer']['time']+=Math['min'](_0x4cb057,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x2e7384;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['defines'](function(){
ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['mobile'];

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x215f78,_0x313436){
_0x313436['imageSmoothingEnabled']=_0x313436['msImageSmoothingEnabled']=_0x313436['mozImageSmoothingEnabled']=_0x313436['oImageSmoothingEnabled']=!0x1,_0x215f78['style']['imageRendering']='-moz-crisp-edges',_0x215f78['style']['imageRendering']='-o-crisp-edges',_0x215f78['style']['imageRendering']='-webkit-optimize-contrast',_0x215f78['style']['imageRendering']='crisp-edges',_0x215f78['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x176e06,_0x5ab349){
_0x5ab349['imageSmoothingEnabled']=_0x5ab349['msImageSmoothingEnabled']=_0x5ab349['mozImageSmoothingEnabled']=_0x5ab349['oImageSmoothingEnabled']=!0x0,_0x176e06['style']['imageRendering']='',_0x176e06['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x3e87d4=!0x1;
try{
_0x3e87d4=window['self']!==window['top'],!0x1===_0x3e87d4&&(_0x3e87d4=0x0<window['frames']['length']);

}catch(_0x2bab70){
_0x3e87d4=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x460c15){
var _0x4f9299=_0x460c15['target']['tagName'];
if(!('INPUT'==_0x4f9299||'TEXTAREA'==_0x4f9299)){
if(_0x4f9299='keydown'==_0x460c15['type']?_0x460c15['keyCode']:0x2==_0x460c15['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x3e87d4&&0x0>_0x4f9299&&window['focus'](),('touchstart'==_0x460c15['type']||'mousedown'==_0x460c15['type'])&&this['mousemove'](_0x460c15),_0x4f9299=this['bindings'][_0x4f9299])this['actions'][_0x4f9299]=!0x0,this['locks'][_0x4f9299]||(this['presses'][_0x4f9299]=!0x0,this['locks'][_0x4f9299]=!0x0),_0x460c15['stopPropagation'](),_0x460c15['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x20ed17){
var _0x484bb5=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x4d3379={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4d3379=ig['system']['canvas']['getBoundingClientRect']()),_0x20ed17=_0x20ed17['touches']?_0x20ed17['touches'][0x0]:_0x20ed17,this['mouse']['x']=(_0x20ed17['clientX']-_0x4d3379['left'])/_0x484bb5,this['mouse']['y']=(_0x20ed17['clientY']-_0x4d3379['top'])/_0x484bb5;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x10868d){

}
},'keyup':function(_0xff1fe6){
var _0x536ce3=_0xff1fe6['target']['tagName'];
if(!('INPUT'==_0x536ce3||'TEXTAREA'==_0x536ce3)){
if(_0x536ce3=this['bindings']['keyup'==_0xff1fe6['type']?_0xff1fe6['keyCode']:0x2==_0xff1fe6['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x536ce3]=!0x0,_0xff1fe6['stopPropagation'](),_0xff1fe6['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x50a657){

}
}
}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0xd17546,_0x16a26a){
this['x']=_0xd17546||0x0,this['y']=_0x16a26a||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x384c48){
return typeof _0x384c48===this['valType']&&(this['y']=_0x384c48),this['y'];

},'col':function(_0x123e0e){
return typeof _0x123e0e===this['valType']&&(this['x']=_0x123e0e),this['x'];

},'add':function(_0x3c4379){
return _0x3c4379 instanceof Vector2?(this['x']+=_0x3c4379['x'],this['y']+=_0x3c4379['y']):(this['x']+=_0x3c4379,this['y']+=_0x3c4379),this;

},'sub':function(_0x3ae159){
return _0x3ae159 instanceof Vector2?(this['x']-=_0x3ae159['x'],this['y']-=_0x3ae159['y']):(this['x']-=_0x3ae159,this['y']-=_0x3ae159),this;

},'mul':function(_0x7771d9){
return _0x7771d9 instanceof Vector2?(this['x']*=_0x7771d9['x'],this['y']*=_0x7771d9['y']):(this['x']*=_0x7771d9,this['y']*=_0x7771d9),this;

},'div':function(_0x1a0bc7){
return _0x1a0bc7 instanceof Vector2?(0x0!=_0x1a0bc7['x']&&(this['x']/=_0x1a0bc7['x']),0x0!=_0x1a0bc7['y']&&(this['y']/=_0x1a0bc7['y'])):0x0!=_0x1a0bc7&&(this['x']/=_0x1a0bc7,this['y']/=_0x1a0bc7),this;

},'equals':function(_0x3fff02){
return this['x']==_0x3fff02['x']&&this['y']==_0x3fff02['y'];

},'dot':function(_0x8fde7e){
return this['x']*_0x8fde7e['x']+this['y']*_0x8fde7e['y'];

},'cross':function(_0x105445){
return this['x']*_0x105445['y']-this['y']*_0x105445['x'];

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

},'angleTo':function(_0x26d51f){
return Math['acos'](this['dot'](_0x26d51f)/(this['length']()*_0x26d51f['length']()));

},'toArray':function(_0x1bf64d){
return[this['x'],this['y']]['slice'](0x0,_0x1bf64d||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x210fe5,_0x3afcd8){
return this['x']=_0x210fe5,this['y']=_0x3afcd8,this;

},'unit':function(){
var _0x182e41=this['length']();
if(0x0<_0x182e41)return new Vector2(this['x']/_0x182e41,this['y']/_0x182e41);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x5849dc=this['x'];
return this['x']=-this['y'],this['y']=_0x5849dc,this;

},'turnLeft':function(){
var _0x3a6d2e=this['x'];
return this['x']=this['y'],this['y']=-_0x3a6d2e,this;

},'rotate':function(_0x55c341){
var _0x2a1520=this['clone']();
return this['x']=_0x2a1520['x']*Math['cos'](_0x55c341)-_0x2a1520['y']*Math['sin'](_0x55c341),this['y']=_0x2a1520['x']*Math['sin'](_0x55c341)+_0x2a1520['y']*Math['cos'](_0x55c341),this;

}
},Vector2['negative']=function(_0x3056e7){
return new Vector2(-_0x3056e7['x'],-_0x3056e7['y']);

},Vector2['add']=function(_0x5bd898,_0x323dbb){
return _0x323dbb instanceof Vector2?new Vector2(_0x5bd898['x']+_0x323dbb['x'],_0x5bd898['y']+_0x323dbb['y']):new Vector2(_0x5bd898['x']+v,_0x5bd898['y']+v);

},Vector2['subtract']=function(_0x3e9999,_0x75d8bc){
return _0x75d8bc instanceof Vector2?new Vector2(_0x3e9999['x']-_0x75d8bc['x'],_0x3e9999['y']-_0x75d8bc['y']):new Vector2(_0x3e9999['x']-v,_0x3e9999['y']-v);

},Vector2['multiply']=function(_0x32fe4e,_0x3ce1de){
return _0x3ce1de instanceof Vector2?new Vector2(_0x32fe4e['x']*_0x3ce1de['x'],_0x32fe4e['y']*_0x3ce1de['y']):new Vector2(_0x32fe4e['x']*v,_0x32fe4e['y']*v);

},Vector2['divide']=function(_0x3b2a5e,_0x5b1855){
return _0x5b1855 instanceof Vector2?new Vector2(_0x3b2a5e['x']/_0x5b1855['x'],_0x3b2a5e['y']/_0x5b1855['y']):new Vector2(_0x3b2a5e['x']/v,_0x3b2a5e['y']/v);

},Vector2['equals']=function(_0x3dff95,_0x41141a){
return _0x3dff95['x']==_0x41141a['x']&&_0x3dff95['y']==_0x41141a['y'];

},Vector2['dot']=function(_0x28975a,_0x47c4ac){
return _0x28975a['x']*_0x47c4ac['x']+_0x28975a['y']*_0x47c4ac['y'];

},Vector2['cross']=function(_0x5bf280,_0x2053e6){
return _0x5bf280['x']*_0x2053e6['y']-_0x5bf280['y']*_0x2053e6['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x5a0c1b,_0x3cc2b9,_0x4e4f2f,_0x5b870b){
this['r']=_0x5a0c1b||0x0,this['g']=_0x3cc2b9||0x0,this['b']=_0x4e4f2f||0x0,this['a']=_0x5b870b||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x47afe2=this['r']['toString'](0x10),_0x496e97=this['g']['toString'](0x10),_0x55623c=this['b']['toString'](0x10);
0x2>_0x47afe2['length'];
)_0x47afe2='0'+_0x47afe2;
for(;
0x2>_0x496e97['length'];
)_0x496e97='0'+_0x496e97;
for(;
0x2>_0x55623c['length'];
)_0x55623c='0'+_0x55623c;
return'#'+_0x47afe2+_0x496e97+_0x55623c;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'montserrat','source':'media/fonts/montserrat'
},{
'name':'metropolis','source':'media/fonts/metropolis-black'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x224502=document['createElement']('style');
_0x224502['type']='text/css';
for(var _0x2e9cb8='',_0x45a27b=0x0;
_0x45a27b<this['fonts']['length'];
_0x45a27b++)var _0x3eb6bf=this['fonts'][_0x45a27b],_0x2e9cb8=_0x2e9cb8+('@font-face\x20{
font-family:\x20\x27'+_0x3eb6bf['name']+'\x27;
src:\x20url(\x27'+_0x3eb6bf['source']+'.eot\x27);
src:\x20url(\x27'+_0x3eb6bf['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x3eb6bf['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x3eb6bf['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x3eb6bf['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x3eb6bf['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x224502['appendChild'](document['createTextNode'](_0x2e9cb8)),document['head']['appendChild'](_0x224502);

}
},'isValid':function(){
for(var _0x452c4d=0x0;
_0x452c4d<this['fonts']['length'];
_0x452c4d++)if(!this['_isValidName'](this['fonts'][_0x452c4d]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x5ece3f){
return-0x1==_0x5ece3f['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0xe991e,_0x54b927){
this['onload']=_0xe991e,this['onerror']=_0x54b927;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x90166f=[],_0x44e00a=0x0;
_0x44e00a<this['fontInfo']['fonts']['length'];
_0x44e00a++){
var _0x111ba9=new FontFaceObserver(this['fontInfo']['fonts'][_0x44e00a]['name']);
_0x90166f['push'](_0x111ba9['load']());

}Promise['all'](_0x90166f)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x3abebe,_0x23f2ba,_0x552957,_0x35787a){
if(this['JQUERYAVAILABLE'])_0x3abebe['on'](_0x23f2ba,_0x552957);
else _0x3abebe['addEventListener'](_0x23f2ba,_0x552957,_0x35787a);

},'create':function(_0x48bf41){
return this['JQUERYAVAILABLE']?$('<'+_0x48bf41+'>'):ig['$new'](_0x48bf41);

},'getElementByClass':function(_0x5b3753){
return this['JQUERYAVAILABLE']?$('.'+_0x5b3753):document['getElementsByClassName'](_0x5b3753);

},'getElementById':function(_0x5ad70c){
return this['JQUERYAVAILABLE']?0x0<$(_0x5ad70c)['length']?$(_0x5ad70c):null:ig['$'](_0x5ad70c);

},'appendChild':function(_0x84e0d6,_0x4ac3b6){
this['JQUERYAVAILABLE']?_0x84e0d6['append'](_0x4ac3b6):_0x84e0d6['appendChild'](_0x4ac3b6);

},'appendToBody':function(_0x38cdeb){
this['JQUERYAVAILABLE']?$('body')['append'](_0x38cdeb):document['body']['appendChild'](_0x38cdeb);

},'resize':function(_0x1ac1f7,_0xfbd29f,_0x5fd418){
if(this['JQUERYAVAILABLE'])_0x1ac1f7['width'](_0xfbd29f['toFixed'](0x2)),_0x1ac1f7['height'](_0x5fd418['toFixed'](0x2));
else{
var _0x5b4870=_0x1ac1f7['style']['visibility'];
_0xfbd29f='width:'+_0xfbd29f['toFixed'](0x2)+'px;
\x20height:'+_0x5fd418['toFixed'](0x2)+'px;
',this['attr'](_0x1ac1f7,'style',_0xfbd29f),_0x1ac1f7['style']['visibility']=_0x5b4870;

}
},'resizeOffsetLeft':function(_0x9d69e1,_0x3d4e1f,_0x30ac5a,_0x131684){
if(this['JQUERYAVAILABLE'])_0x9d69e1['width'](_0x3d4e1f['toFixed'](0x2)),_0x9d69e1['height'](_0x30ac5a['toFixed'](0x2)),_0x9d69e1['css']('left',_0x131684);
else{
var _0x5157d0=_0x9d69e1['style']['visibility'];
_0x3d4e1f='width:'+_0x3d4e1f['toFixed'](0x2)+'px;
\x20height:'+_0x30ac5a['toFixed'](0x2)+'px;
\x20left:\x20'+_0x131684['toFixed'](0x2)+'px;
',this['attr'](_0x9d69e1,'style',_0x3d4e1f),_0x9d69e1['style']['visibility']=_0x5157d0;

}
},'resizeOffset':function(_0x407b5f,_0x152be7,_0x566ae4,_0x1e5eff,_0x35abe5){
if(this['JQUERYAVAILABLE'])_0x407b5f['width'](_0x152be7['toFixed'](0x2)),_0x407b5f['height'](_0x566ae4['toFixed'](0x2)),_0x407b5f['css']('left',_0x1e5eff),_0x407b5f['css']('top',_0x35abe5);
else{
var _0x3e4ee5=_0x407b5f['style']['visibility'];
_0x152be7='width:'+_0x152be7['toFixed'](0x2)+'px;
\x20height:'+_0x566ae4['toFixed'](0x2)+'px;
\x20left:\x20'+_0x1e5eff['toFixed'](0x2)+'px;
\x20top:\x20'+_0x35abe5['toFixed'](0x2)+'px;
',this['attr'](_0x407b5f,'style',_0x152be7),_0x407b5f['style']['visibility']=_0x3e4ee5;

}
},'css':function(_0x595068,_0x12d5ff){
if(this['JQUERYAVAILABLE'])_0x595068['css'](_0x12d5ff);
else{
var _0x4cecfb='',_0x189b50;
for(_0x189b50 in _0x12d5ff)_0x4cecfb+=_0x189b50+':'+_0x12d5ff[_0x189b50]+';
';
this['attr'](_0x595068,'style',_0x4cecfb);

}
},'getOffsets':function(_0x1cc6b9){
return this['JQUERYAVAILABLE']?(_0x1cc6b9=_0x1cc6b9['offset'](),{
'left':_0x1cc6b9['left'],'top':_0x1cc6b9['top']
}):{
'left':_0x1cc6b9['offsetLeft'],'top':_0x1cc6b9['offsetTop']
};

},'attr':function(_0x114ca7,_0x41f652,_0x3a3006){
if('undefined'===typeof _0x3a3006)return this['JQUERYAVAILABLE']?_0x114ca7['attr'](_0x41f652):_0x114ca7['getAttribute'](_0x41f652);
this['JQUERYAVAILABLE']?_0x114ca7['attr'](_0x41f652,_0x3a3006):_0x114ca7['setAttribute'](_0x41f652,_0x3a3006);

},'show':function(_0x5050b2){
_0x5050b2&&'undefined'!==typeof _0x5050b2&&(this['JQUERYAVAILABLE']?(_0x5050b2['show'](),_0x5050b2['css']('visibility','visible')):_0x5050b2&&(_0x5050b2['style']?_0x5050b2['style']['visibility']='visible':_0x5050b2[0x0]&&(_0x5050b2[0x0]['style']['visibility']='visible')));

},'hide':function(_0xaf8a79){
_0xaf8a79&&'undefined'!==typeof _0xaf8a79&&(this['JQUERYAVAILABLE']?(_0xaf8a79['hide'](),_0xaf8a79['css']('visibility','hidden')):_0xaf8a79&&(_0xaf8a79['style']?_0xaf8a79['style']['visibility']='hidden':_0xaf8a79[0x0]&&(_0xaf8a79[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x504f4a){
for(var _0x192760=window['location']['search']['substring'](0x1)['split']('&'),_0x24c295=0x0;
_0x24c295<_0x192760['length'];
_0x24c295++){
var _0x432852=_0x192760[_0x24c295]['match'](/([^=]+?)=(.+)/);
if(_0x432852&&decodeURIComponent(_0x432852[0x1])==_0x504f4a)return decodeURIComponent(_0x432852[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x3907e5=this['getQueryVariable']('device');
if(_0x3907e5)switch(_0x3907e5){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x4bf590=this['getQueryVariable']('force-rotate');
if(_0x4bf590)switch(_0x4bf590){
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
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x0,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x578,0x578)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x578,0x578)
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
},'init':function(_0x811e2c){
this['domHandler']=_0x811e2c;
if('undefined'===typeof _0x811e2c)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x5e777f=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x5e777f['x'],this['mobile']['actualSize']['y']/_0x5e777f['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x5c3e23=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x5c3e23=_0x5c3e23['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x5e777f['x']*_0x5c3e23,this['mobile']['actualSize']['y']=_0x5e777f['y']*_0x5c3e23,this['scaleRatioMultiplier']['x']=_0x5c3e23,this['scaleRatioMultiplier']['y']=_0x5c3e23;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x5e777f=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x5e777f['x'],this['desktop']['actualSize']['y']/_0x5e777f['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x5c3e23=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x5c3e23=_0x5c3e23['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x5e777f['x']*_0x5c3e23,this['desktop']['actualSize']['y']=_0x5e777f['y']*_0x5c3e23,this['scaleRatioMultiplier']['x']=_0x5c3e23,this['scaleRatioMultiplier']['y']=_0x5c3e23);

},'resizeLayers':function(){
for(var _0x1d47d7=0x0;
_0x1d47d7<this['coreDivsToResize']['length'];
_0x1d47d7++){
var _0x2abc9b=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x1d47d7]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x5a6159=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0xb57a24=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x5a6159&&(_0x5a6159=0x0),0x0>_0xb57a24&&(_0xb57a24=0x0),ig['domHandler']['resizeOffset'](_0x2abc9b,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x5a6159,_0xb57a24);
var _0x513963=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x2abc9b,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x513963=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x5a6159=Math['min'](_0x513963['x'],_0x513963['y']),_0x513963=this['mobile']['actualResolution']['y']*_0x5a6159,_0x2628d9=this['mobile']['actualResolution']['x']*_0x5a6159,_0x5a6159=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x513963/0x2),_0xb57a24=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x2628d9/0x2);
0x0>_0x5a6159&&(_0x5a6159=0x0),0x0>_0xb57a24&&(_0xb57a24=0x0),ig['domHandler']['resizeOffset'](_0x2abc9b,Math['floor'](_0x513963),Math['floor'](_0x2628d9),_0x5a6159,_0xb57a24);

}
}
}else ig['domHandler']['resize'](_0x2abc9b,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x2abc9b,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x5a6159=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0xb57a24=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x5a6159&&(_0x5a6159=0x0),0x0>_0xb57a24&&(_0xb57a24=0x0),ig['domHandler']['resizeOffset'](_0x2abc9b,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x5a6159,_0xb57a24));

}for(var _0x1d984b in this['adsToResize'])_0x1d47d7=ig['domHandler']['getElementById']('#'+_0x1d984b),_0x2abc9b=ig['domHandler']['getElementById']('#'+_0x1d984b+'-Box'),_0x513963=(window['innerWidth']-this['adsToResize'][_0x1d984b]['box-width'])/0x2+'px',_0x5a6159=(window['innerHeight']-this['adsToResize'][_0x1d984b]['box-height'])/0x2+'px',_0x1d47d7&&ig['domHandler']['css'](_0x1d47d7,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x2abc9b&&ig['domHandler']['css'](_0x2abc9b,{
'left':_0x513963,'top':_0x5a6159
});
_0x1d47d7=ig['domHandler']['getElementById']('#canvas'),_0x2abc9b=ig['domHandler']['getOffsets'](_0x1d47d7),_0x1d47d7=_0x2abc9b['left'],_0x2abc9b=_0x2abc9b['top'],_0x513963=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x1d984b in this['dynamicClickableEntityDivs']){
_0x5a6159=ig['domHandler']['getElementById']('#'+_0x1d984b);
if(ig['ua']['mobile']){
var _0x2628d9=this['dynamicClickableEntityDivs'][_0x1d984b]['entity_pos_x'],_0x186dc7=this['dynamicClickableEntityDivs'][_0x1d984b]['entity_pos_y'],_0xa6a776=this['dynamicClickableEntityDivs'][_0x1d984b]['width'],_0xb57a24=this['dynamicClickableEntityDivs'][_0x1d984b]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x2628d9=Math['floor'](_0x1d47d7+_0x2628d9*this['scaleRatioMultiplier']['x'])+'px',_0x186dc7=Math['floor'](_0x2abc9b+_0x186dc7*this['scaleRatioMultiplier']['y'])+'px',_0xa6a776=Math['floor'](_0xa6a776*this['scaleRatioMultiplier']['x'])+'px',_0xb57a24=Math['floor'](_0xb57a24*this['scaleRatioMultiplier']['y'])+'px'):(_0x2628d9=Math['floor'](_0x2628d9*this['sizeRatio']['x'])+'px',_0x186dc7=Math['floor'](_0x186dc7*this['sizeRatio']['y'])+'px',_0xa6a776=Math['floor'](_0xa6a776*this['sizeRatio']['x'])+'px',_0xb57a24=Math['floor'](_0xb57a24*this['sizeRatio']['y'])+'px');

}else _0x2628d9=this['dynamicClickableEntityDivs'][_0x1d984b]['entity_pos_x'],_0x186dc7=this['dynamicClickableEntityDivs'][_0x1d984b]['entity_pos_y'],_0xa6a776=this['dynamicClickableEntityDivs'][_0x1d984b]['width'],_0xb57a24=this['dynamicClickableEntityDivs'][_0x1d984b]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x2628d9=Math['floor'](_0x2628d9*this['sizeRatio']['x'])+'px',_0x186dc7=Math['floor'](_0x186dc7*this['sizeRatio']['y'])+'px',_0xa6a776=Math['floor'](_0xa6a776*this['sizeRatio']['x'])+'px',_0xb57a24=Math['floor'](_0xb57a24*this['sizeRatio']['y'])+'px'):(_0x2628d9=Math['floor'](_0x1d47d7+_0x2628d9*this['scaleRatioMultiplier']['x'])+'px',_0x186dc7=Math['floor'](_0x2abc9b+_0x186dc7*this['scaleRatioMultiplier']['y'])+'px',_0xa6a776=Math['floor'](_0xa6a776*this['scaleRatioMultiplier']['x'])+'px',_0xb57a24=Math['floor'](_0xb57a24*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x5a6159,{
'float':'left','position':'absolute','left':_0x2628d9,'top':_0x186dc7,'width':_0xa6a776,'height':_0xb57a24,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x1d984b]['font-size']&&ig['domHandler']['css'](_0x5a6159,{
'font-size':this['dynamicClickableEntityDivs'][_0x1d984b]['font-size']*_0x513963+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x1c4cdf=!0x1,_0x1c4cdf=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x39149c=this['domHandler']['getElementById']('#orientate'),_0x40c721=this['domHandler']['getElementById']('#game');
_0x1c4cdf?(this['domHandler']['show'](_0x39149c),this['domHandler']['hide'](_0x40c721),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x40c721),this['domHandler']['hide'](_0x39149c),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x518c5a in this['adsToResize']){
var _0x64baea=ig['domHandler']['getElementById']('#'+_0x518c5a),_0x9674b1=ig['domHandler']['getElementById']('#'+_0x518c5a+'-Box'),_0x489e21=(window['innerWidth']-this['adsToResize'][_0x518c5a]['box-width'])/0x2+'px',_0x276d95=(window['innerHeight']-this['adsToResize'][_0x518c5a]['box-height'])/0x2+'px';
_0x64baea&&ig['domHandler']['css'](_0x64baea,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x9674b1&&ig['domHandler']['css'](_0x9674b1,{
'left':_0x489e21,'top':_0x276d95
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x54ebf8){
return _0x54ebf8['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x48def6){
return _0x48def6['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x434936){
return _0x434936['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x4b11e3){
window['scrollTo'](0x0,0x1),_0x4b11e3['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x38994e=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x4851ff='ontouchstart'in document['documentElement'];
if(_0x38994e&&_0x4851ff){
var _0x369b03=_0x38994e=!0x1,_0x168951=0x0,_0x3d02f6=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x38994e=!0x0);

}catch(_0x144d2b){

}try{
if(_0x38994e)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x5e1c2f){

}_0x38994e=document['head']||document['body'],_0x4851ff=document['createElement']('style'),_0x4851ff['type']='text/css',_0x4851ff['styleSheet']?_0x4851ff['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x4851ff['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x38994e['appendChild'](_0x4851ff);
try{
addEventListener('test',null,{
get 'passive'(){
_0x369b03=!0x0;

}
});

}catch(_0xfbc645){

}document['addEventListener']('touchstart',function(_0x491d8a){
0x1===_0x491d8a['touches']['length']&&(_0x168951=_0x491d8a['touches'][0x0]['clientY'],_0x3d02f6=0x0===window['pageYOffset']);

},!!_0x369b03&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x500ec0){
var _0x13ed4c;
if(_0x13ed4c=_0x3d02f6){
_0x3d02f6=!0x1,_0x13ed4c=_0x500ec0['touches'][0x0]['clientY'];
var _0x32fc08=_0x13ed4c-_0x168951;
_0x13ed4c=(_0x168951=_0x13ed4c,0x0<_0x32fc08);

}if(_0x13ed4c)return _0x500ec0['preventDefault']();

},!!_0x369b03&&{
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
},'run':function(_0xf76181,_0x221a32){
if(this['apiAvailable'][_0xf76181])this['apiAvailable'][_0xf76181](_0x221a32);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x4220e4){
this['debug']&&console['log']('play\x20sound\x20',_0x4220e4);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x5aa866){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x5aa866?this['stayMuteFlag']=!0x0:_0x5aa866&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x135931){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x135931?this['stayMuteFlag']=!0x1:_0x135931&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x249997,_0x40e562){
this['parent'](_0x249997,_0x40e562);
for(var _0x55b408 in _0x249997)this['soundList'][_0x55b408]=_0x55b408,ig['music']['add'](_0x249997[_0x55b408]['path']+'.*',_0x55b408);
_0x40e562&&_0x40e562['loop']&&(ig['music']['loop']=_0x40e562['loop']);

},'play':function(_0x1bb21c){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x1bb21c?ig['music']['play'](_0x1bb21c):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x1524b7){
console['log']('impactmusic:',_0x1524b7),ig['music']['volume']=0x0>_0x1524b7?0x0:isNaN(_0x1524b7)?0x1:0x1<_0x1524b7?0x1:_0x1524b7;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x33a4cc){
this['parent'](_0x33a4cc),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0xcea17c){
this['parent'](_0xcea17c),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x44c995,_0x2b7f14){
this['parent'](_0x44c995,_0x2b7f14);
for(var _0x54467b in _0x44c995){
var _0x16c8b3=new ig['Sound'](_0x44c995[_0x54467b]['path']+'.*');
this['soundList'][_0x54467b]=_0x16c8b3;

}
},'play':function(_0x599b45){
this['stayMuteFlag']||('object'===typeof _0x599b45?(console['log'](_0x599b45+'\x20exists'),_0x599b45['play']()):'string'===typeof _0x599b45&&this['soundList'][_0x599b45]['play']());

},'stop':function(_0x353663){
this['parent'](_0x353663),_0x353663['stop']();

},'volume':function(_0x19a49a){
ig['soundManager']['volume']=0x0>_0x19a49a?0x0:isNaN(_0x19a49a)?0x1:0x1<_0x19a49a?0x1:_0x19a49a;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x4bdfe9){
this['parent'](_0x4bdfe9),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x45af80){
this['parent'](_0x45af80),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x43e352,_0x3deca2){
this['parent'](_0x43e352,_0x3deca2);
for(var _0x13d3e1 in _0x43e352){
var _0x5e1bf5=_0x43e352[_0x13d3e1]['path'],_0x5e1bf5=new Howl({
'src':[_0x5e1bf5+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5e1bf5+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x13d3e1]=_0x5e1bf5;

}
},'play':function(_0xd294a5){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0xd294a5?_0xd294a5['play']():'string'===typeof _0xd294a5&&this['soundList'][_0xd294a5]['play']());

},'stop':function(_0x512d9e){
this['parent'](_0x512d9e),'object'===typeof _0x512d9e?_0x512d9e['stop']():'string'===typeof _0x512d9e&&this['soundList'][_0x512d9e]['stop']();

},'volume':function(_0x1cb53a){
for(var _0x4e7312 in this['soundList']){
if(0x0>_0x1cb53a){
this['soundList'][_0x4e7312]['volume'](0x0);
break;

}isNaN(_0x1cb53a)?this['soundList'][_0x4e7312]['volume'](0x1):0x1<_0x1cb53a?this['soundList'][_0x4e7312]['volume'](0x1):this['soundList'][_0x4e7312]['volume'](_0x1cb53a);

}
},'getVolume':function(){
for(var _0x20750e in this['soundList'])return this['soundList'][_0x20750e]['volume']();

},'mute':function(_0x4c4958){
this['parent'](_0x4c4958),Howler['mute'](!0x0);

},'unmute':function(_0x72fa0a){
this['parent'](_0x72fa0a),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x29a271,_0x51ff45){
this['parent'](_0x29a271,_0x51ff45);
for(var _0x15264d in _0x29a271){
var _0x7a9a4a=_0x29a271[_0x15264d]['path'],_0x7a9a4a=new Howl({
'src':[_0x7a9a4a+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x7a9a4a+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x15264d]=_0x7a9a4a;

}
},'play':function(_0x503289){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x503289)this['bgmPlaying']=!0x0,_0x503289['play']();
else{
if('string'===typeof _0x503289)this['bgmPlaying']=!0x0,this['soundList'][_0x503289]['play']();
else for(var _0x29a018 in this['soundList']){
this['soundList'][_0x29a018]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x183b0d){
this['parent'](_0x183b0d);
if(this['bgmPlaying']){
for(var _0x55ebb7 in this['soundList'])this['soundList'][_0x55ebb7]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x506838){
console['log']('howler',_0x506838);
for(var _0x2c0c9e in this['soundList']){
if(0x0>_0x506838){
this['soundList'][_0x2c0c9e]['volume'](0x0);
break;

}isNaN(_0x506838)?this['soundList'][_0x2c0c9e]['volume'](0x1):0x1<_0x506838?this['soundList'][_0x2c0c9e]['volume'](0x1):this['soundList'][_0x2c0c9e]['volume'](_0x506838);

}
},'getVolume':function(){
for(var _0x2c2a60 in this['soundList'])return this['soundList'][_0x2c2a60]['volume']();

},'mute':function(_0x4a61c6){
this['parent'](_0x4a61c6),Howler['mute'](!0x0);

},'unmute':function(_0x207f3b){
this['parent'](_0x207f3b),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x1da9d0,_0x3cf678){
this['parent'](_0x1da9d0,_0x3cf678);
for(var _0x27e333 in _0x1da9d0){
this['soundList'][_0x27e333]=_0x27e333;
var _0x2dd336=_0x1da9d0[_0x27e333]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x2dd336+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x2dd336+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x1da9d0[_0x27e333]['startMp3'],'end':_0x1da9d0[_0x27e333]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x484996){
console['log']('jukebox:',_0x484996),0x0>=_0x484996?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x484996)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x484996?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x484996);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x2de102){
this['parent'](_0x2de102),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x36749a){
this['parent'](_0x36749a),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x4e8877){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x54e5d7){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x5719b0){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x4e8877));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x4e8877,this['initWebAudio'](_0x4e8877));

},'initWebAudio':function(_0x3f6b83){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x3411dc='start',_0x51f8b0='stop',_0x24baad=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x24baad['start']&&(_0x3411dc='noteOn'),this['webaudio']['compatibility']['start']=_0x3411dc,'function'!==typeof _0x24baad['stop']&&(_0x51f8b0='noteOff'),this['webaudio']['compatibility']['stop']=_0x51f8b0;
for(var _0x5a5abc in _0x3f6b83){
this['soundList'][_0x5a5abc]=_0x5a5abc;
var _0x51f8b0=_0x3f6b83[_0x5a5abc]['path'],_0x3411dc=_0x51f8b0+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x148a9a=_0x51f8b0+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x148a9a=_0x3411dc):(_0x51f8b0=navigator['userAgent']['toLowerCase'](),-0x1!=_0x51f8b0['indexOf']('safari')&&-0x1>=_0x51f8b0['indexOf']('chrome')&&(_0x148a9a=_0x3411dc),_0x51f8b0['indexOf']('win64')&&(_0x148a9a=_0x3411dc));
var _0x100438=new XMLHttpRequest();
_0x100438['open']('GET',_0x148a9a,!0x0),_0x100438['responseType']='arraybuffer',_0x100438['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x100438['response'],function(_0x5c8919){
this['webaudio']['buffer']=_0x5c8919,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x148a9a+'\x22.');

});

}['bind'](this),_0x100438['send']();
if(0x4==_0x100438['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x380465){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x3f6b83));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x3317b7=function(){
var _0x11bff1=webaudio['context'],_0xbe2391=_0x11bff1['createBuffer'](0x1,0x1,0x5622),_0x5398e3=_0x11bff1['createBufferSource']();
_0x5398e3['buffer']=_0xbe2391,_0x5398e3['connect'](_0x11bff1['destination']),'undefined'===typeof _0x5398e3['start']?_0x5398e3['noteOn'](0x0):_0x5398e3['start'](0x0),setTimeout(function(){
(_0x5398e3['playbackState']===_0x5398e3['PLAYING_STATE']||_0x5398e3['playbackState']===_0x5398e3['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x3317b7,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x3317b7,!0x1);

}
},'initHTML5Audio':function(_0x53dd6c){
if(this['useHTML5Audio']&&this['audio']){
var _0x5a2d3d=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x5a2d3d['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x5a2d3d['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x5a2d3d['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x5a2d3d['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x5a2d3d['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x5a2d3d['canPlayType']('audio/x-m4a;
')||_0x5a2d3d['canPlayType']('audio/m4a;
')||_0x5a2d3d['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x5a2d3d['canPlayType']('audio/x-mp4;
')||_0x5a2d3d['canPlayType']('audio/mp4;
')||_0x5a2d3d['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x5a2d3d['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x319a8f in _0x53dd6c){
this['soundList'][_0x319a8f]=_0x319a8f;
var _0x3e8509=_0x53dd6c[_0x319a8f]['path'],_0x5a2d3d=_0x3e8509+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3e8509=_0x3e8509+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x192e3e=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x192e3e=_0x5a2d3d:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x192e3e=_0x3e8509);
if(_0x192e3e){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x192e3e=_0x3e8509):(_0x53dd6c=navigator['userAgent']['toLowerCase'](),-0x1!=_0x53dd6c['indexOf']('safari')&&-0x1>=_0x53dd6c['indexOf']('chrome')&&(_0x192e3e=_0x3e8509)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x192e3e,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x192e3e,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0xc1ca79=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0xc1ca79,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0xc1ca79,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x2556dc,_0x1e51a7){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x1e51a7&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x2498e7='start',_0x2b47a0='stop',_0x37af0e=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x37af0e['start']&&(_0x2498e7='noteOn'),this['webaudio']['compatibility']['start']=_0x2498e7,'function'!==typeof _0x37af0e['stop']&&(_0x2b47a0='noteOff'),this['webaudio']['compatibility']['stop']=_0x2b47a0,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x14d9c9){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x2556dc||isNaN(_0x2556dc))_0x2556dc=0x0,this['pausedTime']&&(_0x2556dc=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x2556dc,this['webaudio']['buffer']['duration']-_0x2556dc),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x2556dc));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x2556dc);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x1d8af1=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x2556dc)&&(_0x2556dc=0x0,this['pausedTime']&&(_0x2556dc=this['pausedTime'])),_0x2498e7=this['_duration']-_0x2556dc,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x2cee1e=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x2cee1e;

}this['play']();

}['bind'](this),0x3e8*_0x2498e7+this['playDelay']),0x4===_0x1d8af1['readyState']||!_0x1d8af1['readyState']&&navigator['isCocoonJS'])_0x1d8af1['readyState']=0x4,_0x1d8af1['currentTime']=_0x2556dc,_0x1d8af1['muted']=this['muteFlag']||_0x1d8af1['muted'],_0x1d8af1['volume']=this['_volume'],setTimeout(function(){
_0x1d8af1['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x3badb5=function(){
typeof('function'==this['play'])&&(this['play'](),_0x1d8af1['removeEventListener']('canplaythrough',_0x3badb5,!0x1));

}['bind'](this);
_0x1d8af1['addEventListener']('canplaythrough',_0x3badb5,!0x1);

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
var _0x4427bb=this['audio'];
0x4==_0x4427bb['readyState']&&(this['pausedTime']=_0x4427bb['currentTime'],_0x4427bb['currentTime']=0x0,_0x4427bb['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x5965aa){
if(isNaN(_0x5965aa)||null==_0x5965aa)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x5965aa,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x1fd707){
this['parent'](_0x1fd707),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x1f8bee){
this['parent'](_0x1f8bee),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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
},'button':{
'path':'media/audio/play/button'
},'tick':{
'path':'media/audio/play/tick'
},'win':{
'path':'media/audio/play/win'
},'lose':{
'path':'media/audio/play/lose'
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

},'muteSFX':function(_0x1ad16d){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x1ad16d);

},'muteBGM':function(_0x3ac818){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x3ac818);

},'unmuteSFX':function(_0x741dfb){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x741dfb);

},'unmuteBGM':function(_0x18335b){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x18335b);

},'muteAll':function(_0x509805){
this['muteSFX'](_0x509805),this['muteBGM'](_0x509805);

},'unmuteAll':function(_0x201360){
this['unlockWebAudio'](),this['unmuteSFX'](_0x201360),this['unmuteBGM'](_0x201360);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x1755c3;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x3e9fc1=this['bgmPlayer']['jukeboxPlayer'];
if(_0x3e9fc1){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x1755c3=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x13082e=0.1;
ig['ua']['mobile']&&(_0x13082e=0.115,ig['ua']['android']&&(_0x13082e=0.45,_0x1755c3&&(_0x13082e=0.3))),_0x3e9fc1['settings']['spritemap']['music']&&(_0x1755c3=_0x3e9fc1['settings']['spritemap']['music']['end']-_0x13082e,_0x3e9fc1['getCurrentTime']()>=_0x1755c3&&(_0x1755c3=_0x3e9fc1['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x3e9fc1['play'](_0x1755c3,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x13082e)):_0x3e9fc1['setCurrentTime'](_0x1755c3)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x1755c3=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x13082e=0.1,ig['ua']['mobile']&&(_0x13082e=0.115,ig['ua']['android']&&(_0x13082e=0.45,_0x1755c3&&(_0x13082e=0.3))),_0x3e9fc1=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x3e9fc1=0.05),ig['music']['currentTrack']&&(_0x1755c3=ig['music']['currentTrack']['duration']-_0x13082e,ig['music']['currentTrack']['currentTime']>=_0x1755c3&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x3e9fc1,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x13082e)):ig['music']['currentTrack']['currentTime']=_0x3e9fc1)));

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.visibility-handler')['requires']('plugins.audio.sound-handler')['defines'](function(){
ig['VisibilityHandler']=ig['Class']['extend']({
'version':'1.0.3','config':{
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
var _0x5d58d4=null;
return this['browserPrefixes']['forEach'](function(_0x1d90f9){
if(this['getHiddenPropertyName'](_0x1d90f9)in document)return _0x5d58d4=_0x1d90f9;

}['bind'](this)),_0x5d58d4;

},'getHiddenPropertyName':function(_0x771bdb){
return _0x771bdb?_0x771bdb+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x4b5c12){
return(_0x4b5c12?_0x4b5c12:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x1404e2){
return _0x1404e2?_0x1404e2+'VisibilityState':'visibilityState';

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

},'focus':function(_0x29ee1f){
window['focus']&&_0x29ee1f&&window['focus']();

},'handleDelayedEvent':function(_0x2a7bf5){
if(!this['hasView']()||'pause'===_0x2a7bf5['type']||'pageHide'===_0x2a7bf5['type']||'blur'===_0x2a7bf5['type']||'focusout'===_0x2a7bf5['type']){
if('blur'===_0x2a7bf5['type']||'focusout'===_0x2a7bf5['type']){
if(_0x2a7bf5['srcElement']&&'text'===_0x2a7bf5['srcElement']['type'])return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x2a7bf5);

}if('focus'===_0x2a7bf5['type']||'focusin'===_0x2a7bf5['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x2a7bf5);

},'startDelayedEventHandler':function(_0x2fdd57){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x5d181e){
this['handleDelayedEvent'](_0x5d181e);

}['bind'](this,_0x2fdd57),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x2fdd57):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x2a2119){
this['handleDelayedEvent'](_0x2a2119);

}['bind'](this,_0x2fdd57),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x2fdd57):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x409bc6){
this['handleDelayedEvent'](_0x409bc6);

}['bind'](this,_0x2fdd57),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x2fdd57);

},'onChange':function(_0x5c18d9){
this['startDelayedEventHandler'](_0x5c18d9);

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

},'isSet':function(_0x5218ce){
return null!==this['get'](_0x5218ce);

},'initUnset':function(_0x3f5e43,_0x442109){
null===this['get'](_0x3f5e43)&&this['set'](_0x3f5e43,_0x442109);

},'get':function(_0x3320dd){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x3320dd));

}catch(_0x3f6fce){
return window['localStorage']['getItem'](_0x3320dd);

}
},'getInt':function(_0x10d96a){
return~~this['get'](_0x10d96a);

},'getFloat':function(_0x6bad0d){
return parseFloat(this['get'](_0x6bad0d));

},'getBool':function(_0x20fe05){
return!!this['get'](_0x20fe05);

},'key':function(_0x4f487e){
return this['isCapable']()?window['localStorage']['key'](_0x4f487e):null;

},'set':function(_0x427f34,_0x4d9f5d){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x427f34,JSON['stringify'](_0x4d9f5d));

}catch(_0x1491c0){
console['log'](_0x1491c0);

}
},'setHighest':function(_0x510dd6,_0x343dfb){
_0x343dfb>this['getFloat'](_0x510dd6)&&this['set'](_0x510dd6,_0x343dfb);

},'remove':function(_0x154c7e){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x154c7e);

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
for(var _0x290f1a in this['bindings']){
this[_0x290f1a]=_0x290f1a;
for(var _0x43ed20=0x0;
_0x43ed20<this['bindings'][_0x290f1a]['length'];
_0x43ed20++)ig['input']['bind'](this['bindings'][_0x290f1a][_0x43ed20],_0x290f1a);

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
for(var _0x108ad5 in this['bindings']){
this[_0x108ad5]=_0x108ad5;
for(var _0x39347c=0x0;
_0x39347c<this['bindings'][_0x108ad5]['length'];
_0x39347c++)ig['input']['bind'](this['bindings'][_0x108ad5][_0x39347c],_0x108ad5);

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
var _0xd641eb=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0xd641eb&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0xd641eb;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x3bcfa5){
return'object'==typeof _0x3bcfa5?_0x3bcfa5['pressed']:0x1==_0x3bcfa5;

},'buttonDown':function(_0x263a87){
if(_0x263a87=this['bindings'][_0x263a87])this['states'][_0x263a87]=!0x0,this['downLocks'][_0x263a87]||(this['presses'][_0x263a87]=!0x0,this['downLocks'][_0x263a87]=!0x0);

},'buttonUp':function(_0x446aff){
if((_0x446aff=this['bindings'][_0x446aff])&&this['downLocks'][_0x446aff]&&!this['upLocks'][_0x446aff])this['states'][_0x446aff]=!0x1,this['releases'][_0x446aff]=!0x0,this['upLocks'][_0x446aff]=!0x0;

},'clearPressed':function(){
for(var _0x2132da in this['releases'])this['states'][_0x2132da]=!0x1,this['downLocks'][_0x2132da]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x29ce5d,_0x3f340f){
this['bindings'][_0x29ce5d]=_0x3f340f;

},'unbind':function(_0x319ecf){
this['releases'][this['bindings'][_0x319ecf]]=!0x0,this['bindings'][_0x319ecf]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x355ced){
return this['states'][_0x355ced];

},'pressed':function(_0x343892){
return this['presses'][_0x343892];

},'released':function(_0x2b762a){
return this['releases'][_0x2b762a];

},'clamp':function(_0x9becc5,_0x5e1cdd,_0x1bf4e5){
return _0x9becc5<_0x5e1cdd?_0x5e1cdd:_0x9becc5>_0x1bf4e5?_0x1bf4e5:_0x9becc5;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x1cec7b in this['bindings']){
for(var _0x5be8d1=!0x1,_0x5dbc14=0x0;
_0x5dbc14<this['list']['length'];
_0x5dbc14++){
var _0x47aaf3=this['list'][_0x5dbc14];
if(_0x47aaf3&&_0x47aaf3['buttons']&&this['buttonPressed'](_0x47aaf3['buttons'][_0x1cec7b])){
_0x5be8d1=!0x0;
break;

}
}_0x5be8d1?this['buttonDown'](_0x1cec7b):this['buttonUp'](_0x1cec7b);

}for(_0x5dbc14=0x0;
_0x5dbc14<this['list']['length'];
_0x5dbc14++)if((_0x47aaf3=this['list'][_0x5dbc14])&&_0x47aaf3['axes']){
_0x1cec7b=_0x47aaf3['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x5be8d1=_0x47aaf3['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x1ec1d5=_0x47aaf3['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x47aaf3=_0x47aaf3['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x1cec7b)?0x0:_0x1cec7b,this['leftStick']['y']+=isNaN(_0x5be8d1)?0x0:_0x5be8d1,this['rightStick']['x']+=isNaN(_0x1ec1d5)?0x0:_0x1ec1d5,this['rightStick']['y']+=isNaN(_0x47aaf3)?0x0:_0x47aaf3;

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
for(var _0x27c9dc in this['bindings'])for(var _0x37ab03=0x0;
_0x37ab03<this['bindings'][_0x27c9dc]['length'];
_0x37ab03++)ig['gamepadInput']['bind'](this['bindings'][_0x27c9dc][_0x37ab03],_0x27c9dc);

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
for(var _0x4f5fe3=[],_0x2b9407=0x0;
_0x2b9407<ig['multitouchInput']['touches']['length'];
_0x2b9407++){
var _0x21ddf7=ig['multitouchInput']['touches'][_0x2b9407];
_0x4f5fe3['push']({
'x':_0x21ddf7['x'],'y':_0x21ddf7['y']
});

}return _0x4f5fe3;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0xf5b4d4){
if(ig['ua']['touchDevice']){
var _0x6d8492=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x18e352=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x6d8492=ig['system']['scale']*(_0x6d8492/ ig['system']['realWidth']),_0x18e352=ig['system']['scale']*(_0x18e352/ ig['system']['realHeight']);
if(_0xf5b4d4['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0xf5b4d4['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x3a3487={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3a3487=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x11541d=0x0;
_0x11541d<_0xf5b4d4['touches']['length'];
_0x11541d++){
var _0x2a604a=_0xf5b4d4['touches'][_0x11541d];
_0x2a604a&&this['touches']['push']({
'x':(_0x2a604a['clientX']-_0x3a3487['left'])/_0x6d8492,'y':(_0x2a604a['clientY']-_0x3a3487['top'])/_0x18e352
});

}
}else this['windowMove'](_0xf5b4d4);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x22ef6c){

}
},'touchdown':function(_0xe195f6){
var _0x22cfd3=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x272a47=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x22cfd3=ig['system']['scale']*(_0x22cfd3/ ig['system']['realWidth']),_0x272a47=ig['system']['scale']*(_0x272a47/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0xe195f6);
else{
if(ig['ua']['touchDevice']&&_0xe195f6['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0xe195f6['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x3da0ab={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3da0ab=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x55bf5f=0x0;
_0x55bf5f<_0xe195f6['touches']['length'];
_0x55bf5f++){
var _0xb1655=_0xe195f6['touches'][_0x55bf5f];
_0xb1655&&this['touches']['push']({
'x':(_0xb1655['clientX']-_0x3da0ab['left'])/_0x22cfd3,'y':(_0xb1655['clientY']-_0x3da0ab['top'])/_0x272a47
});

}
}
}
},'touchup':function(_0x5b5a62){
var _0x18928a=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x18928a=ig['system']['scale']*(_0x18928a/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x5b5a62);
else{
this['lastEventUp']=_0x5b5a62;
var _0x1eb5f8={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1eb5f8=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x5b5a62=(_0x5b5a62['changedTouches'][0x0]['clientX']-_0x1eb5f8['left'])/_0x18928a;
for(_0x18928a=0x0;
_0x18928a<this['touches']['length'];
_0x18928a++)this['touches'][_0x18928a]['x']>=_0x5b5a62-0x28&&this['touches'][_0x18928a]['x']<=_0x5b5a62+0x28&&this['touches']['splice'](_0x18928a,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x207e49){

}
},'windowKeyDown':function(_0x45f1a1){
var _0x234615=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5b8fb1=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x234615=ig['system']['scale']*(_0x234615/ ig['system']['realWidth']),_0x5b8fb1=ig['system']['scale']*(_0x5b8fb1/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x1d876d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1d876d=ig['system']['canvas']['getBoundingClientRect']()),_0x45f1a1=_0x45f1a1['changedTouches']?_0x45f1a1['changedTouches']:[_0x45f1a1];
for(var _0x2e6cea=0x0;
_0x2e6cea<_0x45f1a1['length'];
++_0x2e6cea){
for(var _0x139517=_0x45f1a1[_0x2e6cea],_0x5d4d91='undefined'!=typeof _0x139517['identifier']?_0x139517['identifier']:'undefined'!=typeof _0x139517['pointerId']?_0x139517['pointerId']:0x1,_0x5d393f=(_0x139517['clientX']-_0x1d876d['left'])/_0x234615,_0x139517=(_0x139517['clientY']-_0x1d876d['top'])/_0x5b8fb1,_0x33ea02=0x0;
_0x33ea02<this['touches']['length'];
++_0x33ea02)this['touches'][_0x33ea02]['identifier']==_0x5d4d91&&this['touches']['splice'](_0x33ea02,0x1);
this['touches']['push']({
'x':_0x5d393f,'y':_0x139517,'identifier':_0x5d4d91
});

}for(_0x234615=0x0;
_0x234615<this['touches']['length'];
_0x234615++);

}
},'windowKeyUp':function(_0x45d59f){
_0x45d59f='undefined'!=typeof _0x45d59f['identifier']?_0x45d59f['identifier']:'undefined'!=typeof _0x45d59f['pointerId']?_0x45d59f['pointerId']:0x1;
for(var _0x113c3a=0x0;
_0x113c3a<this['touches']['length'];
++_0x113c3a)this['touches'][_0x113c3a]['identifier']==_0x45d59f&&this['touches']['splice'](_0x113c3a,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x59944f){

}
},'windowMove':function(_0x50e79a){
var _0x46ba6f=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2b88dc=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x46ba6f=ig['system']['scale']*(_0x46ba6f/ ig['system']['realWidth']),_0x2b88dc=ig['system']['scale']*(_0x2b88dc/ ig['system']['realHeight']),_0x1e3d71={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1e3d71=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x459f55='undefined'!=typeof _0x50e79a['identifier']?_0x50e79a['identifier']:'undefined'!=typeof _0x50e79a['pointerId']?_0x50e79a['pointerId']:0x1,_0x4f6d83=0x0;
_0x4f6d83<this['touches']['length'];
++_0x4f6d83)if(this['touches'][_0x4f6d83]['identifier']==_0x459f55){
var _0xf1c7ae=(_0x50e79a['clientY']-_0x1e3d71['top'])/_0x2b88dc;
this['touches'][_0x4f6d83]['x']=(_0x50e79a['clientX']-_0x1e3d71['left'])/_0x46ba6f,this['touches'][_0x4f6d83]['y']=_0xf1c7ae;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4c4141){

}
},'clear':function(){
for(var _0x40384d=0x0;
_0x40384d<this['released']['length'];
++_0x40384d)this['released'][_0x40384d]&&(this['released']['splice'](_0x40384d,0x1),_0x40384d--);

},'pollMultitouch':function(_0x14f3c4){
!this['multitouchCapable']&&0x1<_0x14f3c4&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x7eec2,_0x475034){
for(var _0x4802f2=0x0;
_0x4802f2<_0x475034['length'];
_0x4802f2++)for(var _0x4182f8=0x0;
_0x4182f8<_0x7eec2['length'];
_0x4182f8++)_0x7eec2[_0x4182f8]['identifier']===_0x475034[_0x4802f2]['identifier']&&(_0x7eec2['splice'](_0x4182f8,0x1),_0x4182f8--);

},'updateSizeProperties':function(){
var _0x1552f3=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x53e56b=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x1552f3/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x53e56b/ ig['system']['realHeight']);

},'upgrade':function(_0x20cefa,_0x521f58,_0x269c0c){
var _0x51d2b7={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x51d2b7=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x4dc9cf=(_0x269c0c['clientX']-_0x51d2b7['left'])/this['scaleX'],_0x51d2b7=(_0x269c0c['clientY']-_0x51d2b7['top'])/this['scaleY'],_0x20c0f5=0x0;
_0x20c0f5<_0x20cefa['length'];
_0x20c0f5++)if(void 0x0!==typeof _0x20cefa[_0x20c0f5]['identifier']&&void 0x0!==typeof _0x269c0c['identifier']&&_0x269c0c['identifier']===_0x20cefa[_0x20c0f5]['identifier']){
_0x20cefa['splice'](_0x20c0f5,0x1),_0x521f58['push']({
'identifier':_0x269c0c['identifier'],'x':_0x4dc9cf,'y':_0x51d2b7
});
break;

}
},'updateArray':function(_0x4e6634,_0x28e9a2){
var _0x489b3f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x489b3f=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3d4520=(_0x28e9a2['clientX']-_0x489b3f['left'])/this['scaleX'],_0x489b3f=(_0x28e9a2['clientY']-_0x489b3f['top'])/this['scaleY'],_0x38df41=0x0;
_0x38df41<_0x4e6634['length'];
_0x38df41++)if(void 0x0!==typeof _0x4e6634[_0x38df41]['identifier']&&void 0x0!==typeof _0x28e9a2['identifier']&&_0x28e9a2['identifier']===_0x4e6634[_0x38df41]['identifier']){
_0x4e6634[_0x38df41]['x']=_0x3d4520,_0x4e6634[_0x38df41]['y']=_0x489b3f;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x55a9e0,_0x224583){
null===this['get'](_0x55a9e0)&&this['set'](_0x55a9e0,_0x224583);

},'set':function(_0x383e70,_0x3f0935){
this['tempData'][_0x383e70]=JSON['stringify'](_0x3f0935);

},'setHighest':function(_0x37f13d,_0x5337cf){
_0x5337cf>this['getFloat'](_0x37f13d)&&this['set'](_0x37f13d,_0x5337cf);

},'get':function(_0x57e988){
return'undefined'==typeof this['tempData'][_0x57e988]?null:JSON['parse'](this['tempData'][_0x57e988]);

},'getInt':function(_0x4f8db5){
return~~this['get'](_0x4f8db5);

},'getFloat':function(_0xd1b91b){
return parseFloat(this['get'](_0xd1b91b));

},'getBool':function(_0x3f1a70){
return!!this['get'](_0x3f1a70);

},'isSet':function(_0x15f1c3){
return null!==this['get'](_0x15f1c3);

},'remove':function(_0x53304b){
delete this['tempData'][_0x53304b];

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

}catch(_0x315c09){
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

},'press':function(_0x3271cd){
return ig['input']['pressed'](_0x3271cd)||this['gamepad']&&this['gamepad']['press'](_0x3271cd)?!0x0:!0x1;

},'held':function(_0x41a573){
return ig['input']['state'](_0x41a573)||this['gamepad']&&this['gamepad']['state'](_0x41a573)?!0x0:!0x1;

},'release':function(_0x51d244){
return ig['input']['released'](_0x51d244)||this['gamepad']&&this['gamepad']['released'](_0x51d244)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x3d2415,_0x4228ca,_0x540cdc,_0x27810b,_0x575007){
return _0x3d2415['x']>_0x4228ca+_0x27810b||_0x3d2415['x']<_0x4228ca||_0x3d2415['y']>_0x540cdc+_0x575007||_0x3d2415['y']<_0x540cdc?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x12d110){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x3db095){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x3db095):null;

},'storageGet':function(_0x3c93a2){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x3c93a2):null;

},'storageSet':function(_0x2955ab,_0x3089e7){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x2955ab,_0x3089e7):null;

},'assert':function(_0x14f32e,_0x2072b1,_0x1a20e0){
if(_0x2072b1!==_0x1a20e0)throw'actualValue:'+_0x2072b1+'\x20not\x20equal\x20to\x20testValue:'+_0x1a20e0+'\x20at\x20'+_0x14f32e;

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
var _0x1421d3=this['storage']['get'](this['storageName']);
if(null===_0x1421d3||'undefined'===typeof _0x1421d3)_0x1421d3=this['initData']();
for(var _0x5e199e in _0x1421d3)this['sessionData'][_0x5e199e]=_0x1421d3[_0x5e199e];
this['storage']['set'](this['storageName'],_0x1421d3);

},ig['Game']['prototype']['saveAll']=function(){
var _0x47fef4=this['storage']['get'](this['storageName']),_0xdc180e;
for(_0xdc180e in _0x47fef4)_0x47fef4[_0xdc180e]=this['sessionData'][_0xdc180e];
this['storage']['set'](this['storageName'],_0x47fef4);

},ig['Game']['prototype']['load']=function(_0xb50b44){
return this['storage']['get'](this['storageName'])[_0xb50b44];

},ig['Game']['prototype']['save']=function(_0x363ebf,_0x5ac633){
var _0x26ad68=this['storage']['get'](this['storageName']);
_0x26ad68[_0x363ebf]=_0x5ac633,this['storage']['set'](this['storageName'],_0x26ad68);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','title':new ig['Image']('media/graphics/game/title.png'),'loadingBar':new ig['Image']('media/graphics/game/loading-bar.png'),'loadingFrame':new ig['Image']('media/graphics/game/loading-frame.png'),'init':function(_0x17b597,_0x101c7d){
this['parent'](_0x17b597,_0x101c7d),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent'](),this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame),this['draw']();

},'tapToStartDiv':function(_0xc6bce2){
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
\x20font-family:\x20montserrat;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>',(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x1a2c22){
console['log'](_0x1a2c22);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0xc6bce2&&_0xc6bce2();

});

}
},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++;
var _0x824fbf=ig['system']['context'];
_0x824fbf['save'](),_0x824fbf['fillStyle']='#f4f4f4',_0x824fbf['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x824fbf['restore'](),this['title']['draw'](0.5*(ig['system']['width']-this['title']['width'])-0xa,0.5*(ig['system']['height']-this['title']['height'])-0x79),this['loadingFrame']['draw'](0.5*(ig['system']['width']-this['loadingFrame']['width']),0.5*(ig['system']['height']-this['loadingFrame']['height'])+0x9c),this['loadingBar']['draw'](0.5*(ig['system']['width']-this['loadingBar']['width']),0.5*(ig['system']['height']-this['loadingBar']['height'])+0x9c,0x0,0x0,this['loadingBar']['width']*this['_drawStatus'],this['loadingBar']['height']);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x533009){
for(var _0x2627c1=0x0;
_0x2627c1<this['length'];
++_0x2627c1)if(this[_0x2627c1]===_0x533009)return _0x2627c1;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x45ed8b=[],_0x3dde5b=0x0;
_0x3dde5b<this['tweens']['length'];
_0x3dde5b++)this['tweens'][_0x3dde5b]['update'](),this['tweens'][_0x3dde5b]['complete']||_0x45ed8b['push'](this['tweens'][_0x3dde5b]);
this['tweens']=_0x45ed8b;

}
},ig['Entity']['prototype']['tween']=function(_0x22135c,_0x47a540,_0x414d27){
return _0x22135c=new ig['Tween'](this,_0x22135c,_0x47a540,_0x414d27),this['tweens']['push'](_0x22135c),_0x22135c;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x49519f=0x0;
_0x49519f<this['tweens']['length'];
_0x49519f++)this['tweens'][_0x49519f]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x548cf4=0x0;
_0x548cf4<this['tweens']['length'];
_0x548cf4++)this['tweens'][_0x548cf4]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x103564){
for(var _0x30cfd9=0x0;
_0x30cfd9<this['tweens']['length'];
_0x30cfd9++)this['tweens'][_0x30cfd9]['stop'](_0x103564);

},ig['Tween']=function(_0x182248,_0xf61d41,_0x11029f,_0x3d9907){
var _0x19addf={

},_0x596169={

},_0x519e1a={

},_0x41c5a5=0x0,_0x3b3520=!0x1,_0x2336ae=!0x1,_0x12cfa2=!0x1;
this['duration']=_0x11029f,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x3d9907),this['loopNum']=this['loopCount'],this['chain']=function(_0x5eb64a){
_0x12cfa2=_0x5eb64a;

},this['initEnd']=function(_0x58f3a5,_0x3a4eb0,_0x2c3baa){
if('object'!==typeof _0x3a4eb0[_0x58f3a5])_0x2c3baa[_0x58f3a5]=_0x3a4eb0[_0x58f3a5];
else{
for(subprop in _0x3a4eb0[_0x58f3a5])_0x2c3baa[_0x58f3a5]||(_0x2c3baa[_0x58f3a5]={

}),this['initEnd'](subprop,_0x3a4eb0[_0x58f3a5],_0x2c3baa[_0x58f3a5]);

}
},this['initStart']=function(_0x198dcc,_0x879c65,_0x3ecb34,_0xd3e027){
if('object'!==typeof _0x3ecb34[_0x198dcc])'undefined'!==typeof _0x879c65[_0x198dcc]&&(_0xd3e027[_0x198dcc]=_0x3ecb34[_0x198dcc]);
else{
for(subprop in _0x3ecb34[_0x198dcc])_0xd3e027[_0x198dcc]||(_0xd3e027[_0x198dcc]={

}),'undefined'!==typeof _0x879c65[_0x198dcc]&&this['initStart'](subprop,_0x879c65[_0x198dcc],_0x3ecb34[_0x198dcc],_0xd3e027[_0x198dcc]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x41c5a5=0x0,-0x1==_0x182248['tweens']['indexOf'](this)&&_0x182248['tweens']['push'](this),_0x2336ae=!0x0,_0x3b3520=new ig['Timer']();
for(var _0x25e8b1 in _0xf61d41)this['initEnd'](_0x25e8b1,_0xf61d41,_0x596169);
for(_0x25e8b1 in _0x596169)this['initStart'](_0x25e8b1,_0x596169,_0x182248,_0x19addf),this['initDelta'](_0x25e8b1,_0x519e1a,_0x182248,_0x596169);

},this['initDelta']=function(_0x446ce4,_0x17ab90,_0x55da6a,_0x41d3a7){
if('object'!==typeof _0x41d3a7[_0x446ce4])_0x17ab90[_0x446ce4]=_0x41d3a7[_0x446ce4]-_0x55da6a[_0x446ce4];
else{
for(subprop in _0x41d3a7[_0x446ce4])_0x17ab90[_0x446ce4]||(_0x17ab90[_0x446ce4]={

}),this['initDelta'](subprop,_0x17ab90[_0x446ce4],_0x55da6a[_0x446ce4],_0x41d3a7[_0x446ce4]);

}
},this['propUpdate']=function(_0x583463,_0x576fcc,_0x162590,_0x5d6b84,_0x3e6777){
if('object'!==typeof _0x162590[_0x583463])_0x576fcc[_0x583463]='undefined'!=typeof _0x162590[_0x583463]?_0x162590[_0x583463]+_0x5d6b84[_0x583463]*_0x3e6777:_0x576fcc[_0x583463];
else{
for(subprop in _0x162590[_0x583463])this['propUpdate'](subprop,_0x576fcc[_0x583463],_0x162590[_0x583463],_0x5d6b84[_0x583463],_0x3e6777);

}
},this['propSet']=function(_0x2e404f,_0x1ef2ec,_0x1030a1){
if('object'!==typeof _0x1ef2ec[_0x2e404f])_0x1030a1[_0x2e404f]=_0x1ef2ec[_0x2e404f];
else{
for(subprop in _0x1ef2ec[_0x2e404f])_0x1030a1[_0x2e404f]||(_0x1030a1[_0x2e404f]={

}),this['propSet'](subprop,_0x1ef2ec[_0x2e404f],_0x1030a1[_0x2e404f]);

}
},this['update']=function(){
if(!_0x2336ae)return!0x1;
if(this['delay']){
if(_0x3b3520['delta']()<this['delay'])return;
this['delay']=0x0,_0x3b3520['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x161be0=(_0x3b3520['delta']()+_0x41c5a5)/this['duration'],_0x161be0=0x1<_0x161be0?0x1:_0x161be0,_0x1b7dfc=this['easing'](_0x161be0);
for(property in _0x519e1a)this['propUpdate'](property,_0x182248,_0x19addf,_0x519e1a,_0x1b7dfc);
if(0x1<=_0x161be0){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x12cfa2&&_0x12cfa2['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x19addf)this['propSet'](property,_0x19addf,_0x182248);
_0x41c5a5=0x0,_0x3b3520['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x161be0={

},_0x1b7dfc={

},ig['merge'](_0x161be0,_0x596169),ig['merge'](_0x1b7dfc,_0x19addf),ig['merge'](_0x19addf,_0x161be0),ig['merge'](_0x596169,_0x1b7dfc);
for(property in _0x596169)this['initDelta'](property,_0x519e1a,_0x182248,_0x596169);
_0x41c5a5=0x0,_0x3b3520['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x3b3520&&_0x3b3520['delta']&&(_0x41c5a5+=_0x3b3520['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x3b3520&&_0x3b3520['reset']&&_0x3b3520['reset']();

},this['stop']=function(_0x3023ab){
_0x3023ab&&(this['loop']=this['complete']=this['paused']=!0x1,_0x41c5a5+=_0x11029f,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x487c5e){
return _0x487c5e;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x15c9d3){
return _0x15c9d3*_0x15c9d3;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x190c05){
return-_0x190c05*(_0x190c05-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x244029){
return 0x1>(_0x244029*=0x2)?0.5*_0x244029*_0x244029:-0.5*(--_0x244029*(_0x244029-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x549f3b){
return _0x549f3b*_0x549f3b*_0x549f3b;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x30b4ce){
return--_0x30b4ce*_0x30b4ce*_0x30b4ce+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x2e441e){
return 0x1>(_0x2e441e*=0x2)?0.5*_0x2e441e*_0x2e441e*_0x2e441e:0.5*((_0x2e441e-=0x2)*_0x2e441e*_0x2e441e+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x12ae82){
return _0x12ae82*_0x12ae82*_0x12ae82*_0x12ae82;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0xa803ff){
return-(--_0xa803ff*_0xa803ff*_0xa803ff*_0xa803ff-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x297f97){
return 0x1>(_0x297f97*=0x2)?0.5*_0x297f97*_0x297f97*_0x297f97*_0x297f97:-0.5*((_0x297f97-=0x2)*_0x297f97*_0x297f97*_0x297f97-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x452936){
return _0x452936*_0x452936*_0x452936*_0x452936*_0x452936;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x24ffd5){
return(_0x24ffd5-=0x1)*_0x24ffd5*_0x24ffd5*_0x24ffd5*_0x24ffd5+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x2151cf){
return 0x1>(_0x2151cf*=0x2)?0.5*_0x2151cf*_0x2151cf*_0x2151cf*_0x2151cf*_0x2151cf:0.5*((_0x2151cf-=0x2)*_0x2151cf*_0x2151cf*_0x2151cf*_0x2151cf+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x5c3b19){
return-Math['cos'](_0x5c3b19*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x448dd5){
return Math['sin'](_0x448dd5*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x41b25f){
return-0.5*(Math['cos'](Math['PI']*_0x41b25f)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x5c0655){
return 0x0==_0x5c0655?0x0:Math['pow'](0x2,0xa*(_0x5c0655-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x368bc9){
return 0x1==_0x368bc9?0x1:-Math['pow'](0x2,-0xa*_0x368bc9)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x180c32){
return 0x0==_0x180c32?0x0:0x1==_0x180c32?0x1:0x1>(_0x180c32*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x180c32-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x180c32-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x3d1168){
return-(Math['sqrt'](0x1-_0x3d1168*_0x3d1168)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x17b9ed){
return Math['sqrt'](0x1- --_0x17b9ed*_0x17b9ed);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x527bd1){
return 0x1>(_0x527bd1/=0.5)?-0.5*(Math['sqrt'](0x1-_0x527bd1*_0x527bd1)-0x1):0.5*(Math['sqrt'](0x1-(_0x527bd1-=0x2)*_0x527bd1)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x1827ee){
var _0x485d70,_0x38baa4=0.1,_0x140e1e=0.4;
if(0x0==_0x1827ee)return 0x0;
if(0x1==_0x1827ee)return 0x1;
return _0x140e1e||(_0x140e1e=0.3),!_0x38baa4||0x1>_0x38baa4?(_0x38baa4=0x1,_0x485d70=_0x140e1e/0x4):_0x485d70=_0x140e1e/(0x2*Math['PI'])*Math['asin'](0x1/_0x38baa4),-(_0x38baa4*Math['pow'](0x2,0xa*(_0x1827ee-=0x1))*Math['sin'](0x2*(_0x1827ee-_0x485d70)*Math['PI']/_0x140e1e));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x49580c){
var _0x2b4dcb,_0x5b2e29=0.1,_0x4c96f3=0.4;
if(0x0==_0x49580c)return 0x0;
if(0x1==_0x49580c)return 0x1;
return _0x4c96f3||(_0x4c96f3=0.3),!_0x5b2e29||0x1>_0x5b2e29?(_0x5b2e29=0x1,_0x2b4dcb=_0x4c96f3/0x4):_0x2b4dcb=_0x4c96f3/(0x2*Math['PI'])*Math['asin'](0x1/_0x5b2e29),_0x5b2e29*Math['pow'](0x2,-0xa*_0x49580c)*Math['sin'](0x2*(_0x49580c-_0x2b4dcb)*Math['PI']/_0x4c96f3)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x235936){
var _0x48ec3f,_0x978faf=0.1,_0x3d9567=0.4;
if(0x0==_0x235936)return 0x0;
if(0x1==_0x235936)return 0x1;
return _0x3d9567||(_0x3d9567=0.3),!_0x978faf||0x1>_0x978faf?(_0x978faf=0x1,_0x48ec3f=_0x3d9567/0x4):_0x48ec3f=_0x3d9567/(0x2*Math['PI'])*Math['asin'](0x1/_0x978faf),0x1>(_0x235936*=0x2)?-0.5*_0x978faf*Math['pow'](0x2,0xa*(_0x235936-=0x1))*Math['sin'](0x2*(_0x235936-_0x48ec3f)*Math['PI']/_0x3d9567):0.5*_0x978faf*Math['pow'](0x2,-0xa*(_0x235936-=0x1))*Math['sin'](0x2*(_0x235936-_0x48ec3f)*Math['PI']/_0x3d9567)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x4afe77){
return _0x4afe77*_0x4afe77*(2.70158*_0x4afe77-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x2bbe94){
return(_0x2bbe94-=0x1)*_0x2bbe94*(2.70158*_0x2bbe94+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x3dd473){
return 0x1>(_0x3dd473*=0x2)?0.5*_0x3dd473*_0x3dd473*(3.5949095*_0x3dd473-2.5949095):0.5*((_0x3dd473-=0x2)*_0x3dd473*(3.5949095*_0x3dd473+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x23118b){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x23118b);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x479193){
return(_0x479193/=0x1)<0x1/2.75?7.5625*_0x479193*_0x479193:_0x479193<0x2/2.75?7.5625*(_0x479193-=1.5/2.75)*_0x479193+0.75:_0x479193<2.5/2.75?7.5625*(_0x479193-=2.25/2.75)*_0x479193+0.9375:7.5625*(_0x479193-=2.625/2.75)*_0x479193+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x3df7f8){
return 0.5>_0x3df7f8?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x3df7f8):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x3df7f8-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x569ea7,_0x297150){
var _0x333eeb=_0x569ea7['length']-0x1,_0x312d09=_0x333eeb*_0x297150,_0x5ac255=Math['floor'](_0x312d09),_0x17a02e=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x297150?_0x17a02e(_0x569ea7[0x0],_0x569ea7[0x1],_0x312d09):0x1<_0x297150?_0x17a02e(_0x569ea7[_0x333eeb],_0x569ea7[_0x333eeb-0x1],_0x333eeb-_0x312d09):_0x17a02e(_0x569ea7[_0x5ac255],_0x569ea7[_0x5ac255+0x1>_0x333eeb?_0x333eeb:_0x5ac255+0x1],_0x312d09-_0x5ac255);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x5cdd01){
this['standing']=!0x1,_0x5cdd01['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x5cdd01['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x5cdd01['collision']['slope']){
var _0x5b5bdc=_0x5cdd01['collision']['slope'];
if(0x0<this['bounciness']){
var _0x263a4d=this['vel']['x']*_0x5b5bdc['nx']+this['vel']['y']*_0x5b5bdc['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x5b5bdc['nx']*_0x263a4d)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x5b5bdc['ny']*_0x263a4d)*this['bounciness'];

}else _0x263a4d=(this['vel']['x']*_0x5b5bdc['x']+this['vel']['y']*_0x5b5bdc['y'])/(_0x5b5bdc['x']*_0x5b5bdc['x']+_0x5b5bdc['y']*_0x5b5bdc['y']),this['vel']['x']=_0x5b5bdc['x']*_0x263a4d,this['vel']['y']=_0x5b5bdc['y']*_0x263a4d,_0x5b5bdc=Math['atan2'](_0x5b5bdc['x'],_0x5b5bdc['y']),_0x5b5bdc>this['slopeStanding']['min']&&_0x5b5bdc<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x5cdd01['pos']['x'],this['pos']['y']=_0x5cdd01['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x244e05){
for(var _0x3eb8cb=0x0;
_0x3eb8cb<this['length'];
++_0x3eb8cb)if(this[_0x3eb8cb]===_0x244e05)return _0x3eb8cb;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x4f5038){
this['_tweens']['push'](_0x4f5038);

},'remove':function(_0x181273){
_0x181273=this['_tweens']['indexOf'](_0x181273),-0x1!==_0x181273&&this['_tweens']['splice'](_0x181273,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x16880b=0x0,_0x3f7a21=null;
_0x16880b<this['_tweens']['length'];
)_0x3f7a21=this['_tweens'][_0x16880b],_0x3f7a21['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x3f7a21),_0x3f7a21['pause']()),_0x16880b++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0xea8fd8=0x0;
_0xea8fd8<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0xea8fd8]['resume'](),_0xea8fd8++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x1b01f3,_0x254690){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x27a108=0x0;
for(_0x1b01f3=void 0x0!==_0x1b01f3?_0x1b01f3:ig['game']['tweens']['now']();
_0x27a108<this['_tweens']['length'];
)this['_tweens'][_0x27a108]['update'](_0x1b01f3)||_0x254690?_0x27a108++:this['_tweens']['splice'](_0x27a108,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x2ee93b){
this['_object']=_0x2ee93b;

},'to':function(_0x33b7e3,_0x38db7b){
return this['_valuesEnd']=_0x33b7e3,void 0x0!==_0x38db7b&&(this['_duration']=_0x38db7b),this;

},'start':function(_0x13471f){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x13471f?_0x13471f:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x1b8bae in this['_valuesEnd']){
if(this['_valuesEnd'][_0x1b8bae]instanceof Array){
if(0x0===this['_valuesEnd'][_0x1b8bae]['length'])continue;
this['_valuesEnd'][_0x1b8bae]=[this['_object'][_0x1b8bae]]['concat'](this['_valuesEnd'][_0x1b8bae]);

}void 0x0!==this['_object'][_0x1b8bae]&&(this['_valuesStart'][_0x1b8bae]=this['_object'][_0x1b8bae],!0x1===this['_valuesStart'][_0x1b8bae]instanceof Array&&(this['_valuesStart'][_0x1b8bae]*=0x1),this['_valuesStartRepeat'][_0x1b8bae]=this['_valuesStart'][_0x1b8bae]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x35042c=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x35042c,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0xf76fc9=0x0,_0x4ccc46=this['_chainedTweens']['length'];
_0xf76fc9<_0x4ccc46;
_0xf76fc9++)this['_chainedTweens'][_0xf76fc9]['stop']();

},'delay':function(_0x349633){
return this['_delayTime']=_0x349633,this;

},'repeat':function(_0x36c3d1){
return this['_repeat']=_0x36c3d1,this;

},'repeatDelay':function(_0x1e1e54){
return this['_repeatDelayTime']=_0x1e1e54,this;

},'yoyo':function(_0x5d9b7c){
return this['_yoyo']=_0x5d9b7c,this;

},'easing':function(_0x1b7805){
return this['_easingFunction']=_0x1b7805,this;

},'interpolation':function(_0x4c573f){
return this['_interpolationFunction']=_0x4c573f,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x5ac6ad){
return this['_onStartCallback']=_0x5ac6ad,this;

},'onUpdate':function(_0x426160){
return this['_onUpdateCallback']=_0x426160,this;

},'onComplete':function(_0x190a05){
return this['_onCompleteCallback']=_0x190a05,this;

},'onStop':function(_0x511f13){
return this['_onStopCallback']=_0x511f13,this;

},'onPause':function(_0x1c51c2){
return this['_onPauseCallback']=_0x1c51c2,this;

},'onResume':function(_0x5e5653){
return this['_onResumeCallback']=_0x5e5653,this;

},'update':function(_0x1be3a7){
var _0x556f26,_0x140dee,_0x2ca5f0;
if(_0x1be3a7<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x140dee=(_0x1be3a7-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x140dee=0x1<_0x140dee?0x1:_0x140dee,_0x2ca5f0=this['_easingFunction'](_0x140dee);
for(_0x556f26 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x556f26]){
var _0x479e99=this['_valuesStart'][_0x556f26]||0x0,_0x2d2e4e=this['_valuesEnd'][_0x556f26];
_0x2d2e4e instanceof Array?this['_object'][_0x556f26]=this['_interpolationFunction'](_0x2d2e4e,_0x2ca5f0):('string'===typeof _0x2d2e4e&&(_0x2d2e4e='+'===_0x2d2e4e['charAt'](0x0)||'-'===_0x2d2e4e['charAt'](0x0)?_0x479e99+parseFloat(_0x2d2e4e):parseFloat(_0x2d2e4e)),'number'===typeof _0x2d2e4e&&(this['_object'][_0x556f26]=_0x479e99+(_0x2d2e4e-_0x479e99)*_0x2ca5f0));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x2ca5f0);
if(0x1===_0x140dee){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x556f26 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x556f26]&&(this['_valuesStartRepeat'][_0x556f26]=_valuesStartRepeat[_0x556f26]+parseFloat(_valuesEnd[_0x556f26])),this['_yoyo']&&(_0x140dee=this['_valuesStartRepeat'][_0x556f26],this['_valuesStartRepeat'][_0x556f26]=this['_valuesEnd'][_0x556f26],this['_valuesEnd'][_0x556f26]=_0x140dee),this['_valuesStart'][_0x556f26]=this['_valuesStartRepeat'][_0x556f26];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x1be3a7+this['_repeatDelayTime']:_0x1be3a7+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x1be3a7=0x0;
for(_0x556f26=this['_chainedTweens']['length'];
_0x1be3a7<_0x556f26;
_0x1be3a7++)this['_chainedTweens'][_0x1be3a7]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x169b39=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0xa26bd4,_0x36123a){
var _0x4ee5d1=_0xa26bd4['length']-0x1,_0xe300dd=_0x4ee5d1*_0x36123a,_0xc3f98c=Math['floor'](_0xe300dd),_0x35fc6b=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x36123a?_0x35fc6b(_0xa26bd4[0x0],_0xa26bd4[0x1],_0xe300dd):0x1<_0x36123a?_0x35fc6b(_0xa26bd4[_0x4ee5d1],_0xa26bd4[_0x4ee5d1-0x1],_0x4ee5d1-_0xe300dd):_0x35fc6b(_0xa26bd4[_0xc3f98c],_0xa26bd4[_0xc3f98c+0x1>_0x4ee5d1?_0x4ee5d1:_0xc3f98c+0x1],_0xe300dd-_0xc3f98c);

},'Bezier':function(_0x510133,_0x5edd45){
for(var _0x5bde65=0x0,_0x1b477a=_0x510133['length']-0x1,_0x529a70=Math['pow'],_0x437509=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x81dc87=0x0;
_0x81dc87<=_0x1b477a;
_0x81dc87++)_0x5bde65+=_0x529a70(0x1-_0x5edd45,_0x1b477a-_0x81dc87)*_0x529a70(_0x5edd45,_0x81dc87)*_0x510133[_0x81dc87]*_0x437509(_0x1b477a,_0x81dc87);
return _0x5bde65;

},'CatmullRom':function(_0x175fd8,_0x24cf14){
var _0x375958=_0x175fd8['length']-0x1,_0x4e057f=_0x375958*_0x24cf14,_0x1406d2=Math['floor'](_0x4e057f),_0x132c1e=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x175fd8[0x0]===_0x175fd8[_0x375958]?(0x0>_0x24cf14&&(_0x1406d2=Math['floor'](_0x4e057f=_0x375958*(0x1+_0x24cf14))),_0x132c1e(_0x175fd8[(_0x1406d2-0x1+_0x375958)%_0x375958],_0x175fd8[_0x1406d2],_0x175fd8[(_0x1406d2+0x1)%_0x375958],_0x175fd8[(_0x1406d2+0x2)%_0x375958],_0x4e057f-_0x1406d2)):0x0>_0x24cf14?_0x175fd8[0x0]-(_0x132c1e(_0x175fd8[0x0],_0x175fd8[0x0],_0x175fd8[0x1],_0x175fd8[0x1],-_0x4e057f)-_0x175fd8[0x0]):0x1<_0x24cf14?_0x175fd8[_0x375958]-(_0x132c1e(_0x175fd8[_0x375958],_0x175fd8[_0x375958],_0x175fd8[_0x375958-0x1],_0x175fd8[_0x375958-0x1],_0x4e057f-_0x375958)-_0x175fd8[_0x375958]):_0x132c1e(_0x175fd8[_0x1406d2?_0x1406d2-0x1:0x0],_0x175fd8[_0x1406d2],_0x175fd8[_0x375958<_0x1406d2+0x1?_0x375958:_0x1406d2+0x1],_0x175fd8[_0x375958<_0x1406d2+0x2?_0x375958:_0x1406d2+0x2],_0x4e057f-_0x1406d2);

},'Utils':{
'Linear':function(_0x28d8b7,_0x39a035,_0x2d637b){
return(_0x39a035-_0x28d8b7)*_0x2d637b+_0x28d8b7;

},'Bernstein':function(_0xef7dfd,_0x5002d0){
var _0x16ac81=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x16ac81(_0xef7dfd)/_0x16ac81(_0x5002d0)/_0x16ac81(_0xef7dfd-_0x5002d0);

},'Factorial':function(_0x46effc){
var _0x4d0c96=0x1;
if(_0x169b39[_0x46effc])return _0x169b39[_0x46effc];
for(var _0x20cd76=_0x46effc;
0x1<_0x20cd76;
_0x20cd76--)_0x4d0c96*=_0x20cd76;
return _0x169b39[_0x46effc]=_0x4d0c96;

},'CatmullRom':function(_0xa8d072,_0x5ce50e,_0x282076,_0x3c359a,_0x1bdcf4){
_0xa8d072=0.5*(_0x282076-_0xa8d072),_0x3c359a=0.5*(_0x3c359a-_0x5ce50e);
var _0x2ea1b3=_0x1bdcf4*_0x1bdcf4;
return(0x2*_0x5ce50e-0x2*_0x282076+_0xa8d072+_0x3c359a)*_0x1bdcf4*_0x2ea1b3+(-0x3*_0x5ce50e+0x3*_0x282076-0x2*_0xa8d072-_0x3c359a)*_0x2ea1b3+_0xa8d072*_0x1bdcf4+_0x5ce50e;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.scale')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'scale':{
'x':0x1,'y':0x1
},'_offset':{
'x':0x0,'y':0x0
},'_scale':{
'x':0x1,'y':0x1
},'_size':{
'x':0x0,'y':0x0
},'init':function(_0x5dab1d,_0x3a8fe7,_0xab5c8e){
this['parent'](_0x5dab1d,_0x3a8fe7,_0xab5c8e),this['_offset']['x']=this['offset']['x'],this['_offset']['y']=this['offset']['y'],this['_size']['x']=this['size']['x'],this['_size']['y']=this['size']['y'],this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0xaeb9e8=ig['system']['context'];
_0xaeb9e8['save'](),_0xaeb9e8['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0xaeb9e8['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0),_0xaeb9e8['restore']();

},'setScale':function(_0x47bb58,_0x42bbf1){
var _0x2dacfb=this['size']['x'],_0x1ea2f2=this['size']['y'];
this['scale']['x']=_0x47bb58||this['scale']['x'],this['scale']['y']=_0x42bbf1||this['scale']['y'],this['_scale']['x']=this['scale']['x']/ ig['system']['scale'],this['_scale']['y']=this['scale']['y']/ ig['system']['scale'],this['offset']['x']=this['_offset']['x']*this['_scale']['x'],this['offset']['y']=this['_offset']['y']*this['_scale']['y'],this['size']['x']=this['_size']['x']*this['_scale']['x'],this['size']['y']=this['_size']['y']*this['_scale']['y'],this['pos']['x']+=(_0x2dacfb-this['size']['x'])/0x2,this['pos']['y']+=(_0x1ea2f2-this['size']['y'])/0x2;

},'setSize':function(_0x6462a1,_0x4fc023){
this['_size']['x']=_0x6462a1,this['_size']['y']=_0x4fc023,this['size']['x']=_0x6462a1,this['size']['y']=_0x4fc023;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x411d00=getQueryVariable('webview');
if(_0x411d00)switch(_0x411d00){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x411d00=getQueryVariable('debug'))switch(_0x411d00){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x30ce68,_0x5e8c3c){
this['game']=_0x30ce68,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x5e8c3c);

},'loadLevel':function(_0x24d414){
for(var _0x3d168f in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x1bbed8=ig['domHandler']['getElementById']('#'+_0x3d168f);
ig['domHandler']['hide'](_0x1bbed8);

}return this['currentLevel']=_0x24d414,this['game']['loadLevel'](this['levels'][_0x24d414]),!0x0;

},'loadLevelWithoutEntities':function(_0x1f3963){
return this['currentLevel']=_0x1f3963,this['game']['loadLevelWithoutEntities'](this['levels'][_0x1f3963]),!0x0;

},'append':function(_0x26c784){
return newLevels=[],'object'===typeof _0x26c784?(_0x26c784['constructor']===[]['constructor']?newLevels=_0x26c784:newLevels[0x0]=_0x26c784,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x3117ac){
var _0x2a328b=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x3117ac&&(_0x2a328b=i);
return 0x0<=_0x2a328b?this['loadLevel'](_0x2a328b):!0x1;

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

},'isSet':function(_0x393a3e){
return null!==this['get'](_0x393a3e);

},'initUnset':function(_0x227743,_0x22fa71){
null===this['get'](_0x227743)&&this['set'](_0x227743,_0x22fa71);

},'get':function(_0x42cf11){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x42cf11));

}catch(_0x2866d3){
return window['localStorage']['getItem'](_0x42cf11);

}
},'getInt':function(_0x10b4c8){
return~~this['get'](_0x10b4c8);

},'getFloat':function(_0x5c251c){
return parseFloat(this['get'](_0x5c251c));

},'getBool':function(_0x2d5ccf){
return!!this['get'](_0x2d5ccf);

},'key':function(_0x25722a){
return this['isCapable']()?window['localStorage']['key'](_0x25722a):null;

},'set':function(_0x126def,_0x1045b9){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x126def,JSON['stringify'](_0x1045b9));

}catch(_0x103c2e){
console['log'](_0x103c2e);

}
},'setHighest':function(_0x5d40cd,_0x193bbc){
_0x193bbc>this['getFloat'](_0x5d40cd)&&this['set'](_0x5d40cd,_0x193bbc);

},'remove':function(_0x44747b){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x44747b);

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
if(ig&&ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2ff70a){

}
},'requestFullscreen':function(){
var _0x523ec1=document['documentElement'];
_0x523ec1['requestFullscreen']?_0x523ec1['requestFullscreen']():_0x523ec1['webkitRequestFullscreen']?_0x523ec1['webkitRequestFullscreen']():_0x523ec1['mozRequestFullScreen']?_0x523ec1['mozRequestFullScreen']():_0x523ec1['msRequestFullscreen']?_0x523ec1['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x3a365a){
var _0x179a68=ig['Fullscreen']['divs'],_0x459225;
for(_0x459225 in _0x179a68)_0x179a68=ig['domHandler']['getElementById']('#'+_0x459225),ig['domHandler']['hide'](_0x179a68);
return this['parent'](_0x3a365a);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x2909b5=ig['Fullscreen']['divs'],_0x2d3b2a;
for(_0x2d3b2a in _0x2909b5){
var _0x22d560=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x58772e=ig['domHandler']['getElementById']('#'+_0x2d3b2a),_0x3e4e31=_0x2909b5[_0x2d3b2a]['entity_pos_x'],_0x227dfa=_0x2909b5[_0x2d3b2a]['entity_pos_y'],_0x775bef=_0x2909b5[_0x2d3b2a]['width'],_0x5ac8d8=_0x2909b5[_0x2d3b2a]['height'],_0x548c97=ig['domHandler']['getElementById']('#canvas'),_0x3ffcd2=ig['domHandler']['getOffsets'](_0x548c97);
ig['ua']['mobile']?(_0x548c97=_0x3ffcd2['left'],_0x3ffcd2=_0x3ffcd2['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x3e4e31=Math['floor'](_0x548c97+_0x3e4e31*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x227dfa=Math['floor'](_0x3ffcd2+_0x227dfa*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x775bef=Math['floor'](_0x775bef*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5ac8d8=Math['floor'](_0x5ac8d8*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x3e4e31=Math['floor'](_0x3e4e31*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x227dfa=Math['floor'](_0x227dfa*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x775bef=Math['floor'](_0x775bef*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5ac8d8=Math['floor'](_0x5ac8d8*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x548c97=_0x3ffcd2['left'],_0x3ffcd2=_0x3ffcd2['top'],_0x3e4e31=Math['floor'](_0x548c97+_0x3e4e31*_0x22d560)+'px',_0x227dfa=Math['floor'](_0x3ffcd2+_0x227dfa*_0x22d560)+'px',_0x775bef=Math['floor'](_0x775bef*_0x22d560)+'px',_0x5ac8d8=Math['floor'](_0x5ac8d8*_0x22d560)+'px'),ig['domHandler']['css'](_0x58772e,{
'float':'left','position':'absolute','left':_0x3e4e31,'top':_0x227dfa,'width':_0x775bef,'height':_0x5ac8d8,'z-index':0x3
}),_0x2909b5[_0x2d3b2a]['font-size']&&ig['domHandler']['css'](_0x58772e,{
'font-size':_0x2909b5[_0x2d3b2a]['font-size']*_0x22d560+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x57ee49,_0x131fff,_0x115c29){
this['parent'](_0x57ee49,_0x131fff,_0x115c29),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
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
var _0x15ff6d=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x15ff6d?(ig['domHandler']['show'](_0x15ff6d),ig['domHandler']['attr'](_0x15ff6d,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x46633f,_0x206248){
_0x46633f=this['pos']['x'],_0x206248=this['pos']['y'],this['isReady']&&!(this['prevPos']['x']===_0x46633f&&this['prevPos']['y']===_0x206248)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x46633f,this['prevPos']['y']=_0x206248);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x33ba5d=this['identifier'],_0x3c6d75=this['invisImagePath'],_0x4380cf=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x4380cf,'id',_0x33ba5d),ig['domHandler']['attr'](_0x4380cf,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x3367e9=ig['domHandler']['create']('a'),_0x4a3eea=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x4a3eea,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x4a3eea,'src',_0x3c6d75),_0x3c6d75=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x5a07a7=ig['domHandler']['getElementById']('#canvas'),_0x5a07a7=ig['domHandler']['getOffsets'](_0x5a07a7),_0xa0d31b=_0x5a07a7['left'],_0x21407c=_0x5a07a7['top'];
console['log'](_0x5a07a7['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x5a07a7=Math['floor'](_0xa0d31b+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x21407c=Math['floor'](_0x21407c+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0xa0d31b=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3c6d75=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x5a07a7=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x21407c=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0xa0d31b=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3c6d75=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x5a07a7=ig['domHandler']['getElementById']('#canvas'),_0x5a07a7=ig['domHandler']['getOffsets'](_0x5a07a7),_0xa0d31b=_0x5a07a7['left'],_0x21407c=_0x5a07a7['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x5a07a7=Math['floor'](_0xa0d31b+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x21407c=Math['floor'](_0x21407c+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0xa0d31b=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3c6d75=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x5a07a7=Math['floor'](_0xa0d31b+this['pos']['x']*_0x3c6d75)+'px',_0x21407c=Math['floor'](_0x21407c+this['pos']['y']*_0x3c6d75)+'px',_0xa0d31b=Math['floor'](this['size']['x']*_0x3c6d75)+'px',_0x3c6d75=Math['floor'](this['size']['y']*_0x3c6d75)+'px');
ig['domHandler']['css'](_0x4380cf,{
'float':'left','position':'absolute','left':_0x5a07a7,'top':_0x21407c,'width':_0xa0d31b,'height':_0x3c6d75,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x4380cf,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x3367e9,_0x4a3eea),ig['domHandler']['appendChild'](_0x4380cf,_0x3367e9),ig['domHandler']['appendToBody'](_0x4380cf),ig['Fullscreen']['divs'][_0x33ba5d]={

},ig['Fullscreen']['divs'][_0x33ba5d]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x33ba5d]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x33ba5d]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x33ba5d]['entity_pos_y']=this['pos']['y'];

},'show':function(){
var _0x589fc3=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x589fc3&&ig['domHandler']['show'](_0x589fc3);

},'hide':function(){
var _0x3f37be=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x3f37be&&ig['domHandler']['hide'](_0x3f37be);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x5ca4fb,_0x2af2a2,_0x25990d){
switch(_0x25990d){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x5ca4fb,_0x2af2a2);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x5ca4fb,_0x2af2a2);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x5ca4fb,_0x2af2a2);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x5ca4fb,_0x2af2a2);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x5ca4fb,_0x2af2a2);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x5ca4fb,_0x2af2a2);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x5ca4fb,_0x2af2a2);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x5ca4fb,_0x2af2a2);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x5ca4fb,_0x2af2a2);
default:return this['toAnchorDefault'](_0x5ca4fb,_0x2af2a2);

}
},'toAnchorDefault':function(_0x58567e,_0x212f82){
return{
'x':_0x58567e+(this['width']-this['originalWidth'])/0x2,'y':_0x212f82+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x4241fd,_0x4cafa0){
return{
'x':_0x4241fd+this['halfWidth'],'y':_0x4cafa0+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x568c60,_0x26d508){
return{
'x':_0x568c60,'y':_0x26d508+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x570f46,_0x50667f){
return{
'x':_0x570f46+this['halfWidth'],'y':_0x50667f
};

},'toAnchorRightMiddle':function(_0x32b6a7,_0x47f4f1){
return{
'x':_0x32b6a7+this['width'],'y':_0x47f4f1+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x1558c5,_0x53fdc0){
return{
'x':_0x1558c5+this['halfWidth'],'y':_0x53fdc0+this['height']
};

},'toAnchorTopLeft':function(_0xecb605,_0x459d84){
return{
'x':_0xecb605,'y':_0x459d84
};

},'toAnchorBottomLeft':function(_0x78be7f,_0x562b8b){
return{
'x':_0x78be7f,'y':_0x562b8b+this['height']
};

},'toAnchorTopRight':function(_0x2c052e,_0x1d4a12){
return{
'x':_0x2c052e+this['width'],'y':_0x1d4a12
};

},'toAnchorBottomRight':function(_0x4f2f64,_0x50b37e){
return{
'x':_0x4f2f64+this['width'],'y':_0x50b37e+this['height']
};

},'drawScaledImage':function(_0x552213,_0xb89bd,_0x2cd311,_0x197868,_0x5bb90e,_0x4c068d,_0x383765){
_0x4c068d||(_0x4c068d=0x0),_0x383765||(_0x383765=0x0);
var _0x2e145c=ig['system']['context'];
_0x2e145c['save'](),_0x2e145c['translate'](_0xb89bd,_0x2cd311),(0x1!=_0x197868||0x1!=_0x5bb90e)&&_0x2e145c['scale'](_0x197868,_0x5bb90e),_0x552213['draw'](-_0x552213['width']*_0x4c068d,-_0x552213['height']*_0x383765),_0x2e145c['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x10920b=window['innerWidth'],_0x3f6f5f=window['innerHeight'],_0x31aeee=_0x10920b/_0x3f6f5f,_0xc49b9b=this['originalResolution']['x']/this['originalResolution']['y'],_0x571e1a=0x0,_0x22877b=0x0;
this['windowSize']=new Vector2(_0x10920b,_0x3f6f5f),_0x31aeee<_0xc49b9b?(_0x571e1a=this['originalResolution']['x'],_0x22877b=_0x571e1a/_0x31aeee,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x22877b/this['originalResolution']['y']):(_0x22877b=this['originalResolution']['y'],_0x571e1a=_0x22877b*_0x31aeee,ig['responsive']['scaleX']=_0x571e1a/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x10920b/_0x571e1a,_0x3f6f5f/_0x22877b),this['desktop']['actualResolution']=new Vector2(_0x571e1a,_0x22877b),this['mobile']['actualResolution']=new Vector2(_0x571e1a,_0x22877b),this['desktop']['actualSize']=new Vector2(_0x10920b,_0x3f6f5f),this['mobile']['actualSize']=new Vector2(_0x10920b,_0x3f6f5f),ig['responsive']['width']=_0x571e1a,ig['responsive']['height']=_0x22877b,ig['responsive']['halfWidth']=_0x571e1a/0x2,ig['responsive']['halfHeight']=_0x22877b/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x4c4883=0x0;
_0x4c4883<this['coreDivsToResize']['length'];
_0x4c4883++){
var _0x12a00c=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x4c4883]),_0x251742=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x1bfdeb=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x251742&&(_0x251742=0x0),0x0>_0x1bfdeb&&(_0x1bfdeb=0x0),ig['domHandler']['resizeOffset'](_0x12a00c,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x251742,_0x1bfdeb);

}for(var _0x353d60 in this['adsToResize'])_0x4c4883=ig['domHandler']['getElementById']('#'+_0x353d60),_0x12a00c=ig['domHandler']['getElementById']('#'+_0x353d60+'-Box'),_0x251742=(window['innerWidth']-this['adsToResize'][_0x353d60]['box-width'])/0x2+'px',_0x1bfdeb=(window['innerHeight']-this['adsToResize'][_0x353d60]['box-height'])/0x2+'px',_0x4c4883&&ig['domHandler']['css'](_0x4c4883,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x12a00c&&ig['domHandler']['css'](_0x12a00c,{
'left':_0x251742,'top':_0x1bfdeb
});
_0x4c4883=ig['domHandler']['getElementById']('#canvas'),_0x12a00c=ig['domHandler']['getOffsets'](_0x4c4883),_0x4c4883=_0x12a00c['left'],_0x12a00c=_0x12a00c['top'],_0x251742=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x353d60 in this['dynamicClickableEntityDivs'])_0x1bfdeb=ig['domHandler']['getElementById']('#'+_0x353d60),ig['domHandler']['css'](_0x1bfdeb,{
'float':'left','position':'absolute','left':Math['floor'](_0x4c4883+this['dynamicClickableEntityDivs'][_0x353d60]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x12a00c+this['dynamicClickableEntityDivs'][_0x353d60]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x353d60]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x353d60]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x353d60]['font-size']&&ig['domHandler']['css'](_0x1bfdeb,{
'font-size':this['dynamicClickableEntityDivs'][_0x353d60]['font-size']*_0x251742+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();
try{
BABYLON&&this['resizeBabylon']();

}catch(_0x94781b){

}ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x10b193=window['innerWidth'],_0x32caab=window['innerHeight'],_0x2cc702=_0x10b193/_0x32caab,_0x644d36=ig['responsive']['originalWidth'],_0x4b9a97=ig['responsive']['originalHeight'],_0x5e5ec0=_0x644d36/_0x4b9a97,_0x1023c4=Math['max'](_0x644d36,_0x4b9a97);
ig['ua']['mobile']&&(_0x1023c4=0x280),minSize=Math['min'](_0x644d36,_0x4b9a97),_0x2cc702>_0x5e5ec0?(_0x32caab>_0x4b9a97&&(_0x32caab=_0x4b9a97),_0x10b193=Math['floor'](window['innerWidth']/window['innerHeight']*_0x32caab),_0x10b193>_0x1023c4&&(_0x10b193=_0x1023c4),_0x32caab=Math['floor'](window['innerHeight']/window['innerWidth']*_0x10b193)):(_0x10b193>_0x644d36&&(_0x10b193=_0x644d36),_0x32caab=Math['floor'](window['innerHeight']/window['innerWidth']*_0x10b193),_0x32caab>_0x1023c4&&(_0x32caab=_0x1023c4),_0x10b193=Math['floor'](window['innerWidth']/window['innerHeight']*_0x32caab)),_0x644d36=_0x2cc702=0x1,window['innerWidth']>_0x1023c4&&(_0x2cc702=window['innerWidth']/_0x1023c4),window['innerHeight']>_0x1023c4&&(_0x644d36=window['innerHeight']/_0x1023c4),wgl['system']['engine']['setSize'](_0x10b193,_0x32caab),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x2cc702,_0x644d36)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x1023c4&&(ig['gameScene']['zoomFactor']=_0x1023c4/minSize),ig['wglW']=_0x10b193,ig['wglH']=_0x32caab,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x1f83fd,_0x238296,_0x2dcef5){
this['parent'](_0x1f83fd,_0x238296,_0x2dcef5),_0x2dcef5['anchorType']||(this['anchorType']='none'),this['anchoredPositionX']=_0x1f83fd,this['anchoredPositionY']=_0x238296;

},'setAnchoredPosition':function(_0x42a04f,_0x3a3702,_0x1653e4){
_0x1653e4||(_0x1653e4='default'),this['anchorType']=_0x1653e4,this['anchoredPositionX']=_0x42a04f,this['anchoredPositionY']=_0x3a3702;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x25bdce=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x25bdce['x'],this['pos']['y']=_0x25bdce['y'];

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-anchor-pivot')['requires']('impact.entity','plugins.responsive.responsive-plugin')['defines'](function(){
ig['Entity']['inject']({
'anchorPivot':{
'x':0x0,'y':0x0
},'update':function(){
this['parent'](),this['refreshAnchoredPosition']();

},'refreshAnchoredPosition':function(){
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x1555a7=ig['responsive']['toAnchor'](this['anchoredPositionX']-this['size']['x']*this['anchorPivot']['x'],this['anchoredPositionY']-this['size']['y']*this['anchorPivot']['y'],this['anchorType']);
this['pos']['x']=_0x1555a7['x'],this['pos']['y']=_0x1555a7['y'];

}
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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x4b92f9,_0x4e6bdb,_0x3966ad){
this['parent'](_0x4b92f9,_0x4e6bdb,_0x3966ad),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x4b92f9=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x4e6bdb=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x4b92f9['chain'](_0x4e6bdb),_0x4b92f9['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x4067d9){
for(k in dynamicClickableEntityDivs)if(k==_0x4067d9)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x1e86f0,_0x168de8,_0x332f63){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x1e86f0)?(ig['game']['showOverlay']([_0x1e86f0]),$('#'+_0x1e86f0)['find']('[href]')['attr']('href',_0x168de8)):this['createClickableOutboundLayer'](_0x1e86f0,_0x168de8,'media/graphics/misc/invisible.png',_0x332f63));

},'createClickableOutboundLayer':function(_0xb80404,_0x52a477,_0x329909,_0x21770d){
var _0x343306=ig['$new']('div');
_0x343306['id']=_0xb80404,document['body']['appendChild'](_0x343306),_0x343306=$('#'+_0x343306['id']),_0x343306['css']('float','left'),_0x343306['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x427c6c=window['innerHeight']/mobileHeight,_0x565eec=window['innerWidth']/mobileWidth;
_0x343306['css']('left',this['pos']['x']*_0x565eec),_0x343306['css']('top',this['pos']['y']*_0x427c6c),_0x343306['css']('width',this['size']['x']*_0x565eec),_0x343306['css']('height',this['size']['y']*_0x427c6c);

}else _0x427c6c=w/0x2-destW/0x2,_0x565eec=h/0x2-destH/0x2,console['log'](_0x427c6c,_0x565eec),_0x343306['css']('left',_0x427c6c+this['pos']['x']*multiplier),_0x343306['css']('top',_0x565eec+this['pos']['y']*multiplier),_0x343306['css']('width',this['size']['x']*multiplier),_0x343306['css']('height',this['size']['y']*multiplier);
_0x21770d?_0x343306['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x52a477+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x329909+'\x27></a>'):_0x343306['html']('<a\x20href=\x27'+_0x52a477+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x329909+'\x27></a>'),dynamicClickableEntityDivs[_0xb80404]={

},dynamicClickableEntityDivs[_0xb80404]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0xb80404]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0xb80404]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0xb80404]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'zIndex':0x3e8,'anchorPivot':{
'x':0.5,'y':0.5
},'isClicked':!0x1,'isLocked':!0x1,'label':!0x1,'fontColor':'#000000','fontSize':0x40,'buttonScale':0x1,'baseScale':0x1,'highlightScale':1.05,'clickScale':0.95,'init':function(_0xa9dce5,_0x17d78f,_0x5aad9a){
this['parent'](_0xa9dce5,_0x17d78f,_0x5aad9a),_0x5aad9a['anchorTo']&&this['setAnchoredPosition'](_0xa9dce5,_0x17d78f,_0x5aad9a['anchorTo']),_0x5aad9a['animations']&&(_0xa9dce5=_0x5aad9a['animations'],_0xa9dce5['normal']&&(this['anims']['normal']=new ig['Animation'](_0xa9dce5['normal']['animSheet'],_0xa9dce5['normal']['frameTime'],_0xa9dce5['normal']['sequence'],_0xa9dce5['normal']['stop']),this['currentAnim']=this['anims']['normal']),_0xa9dce5['hover']&&(this['anims']['hover']=new ig['Animation'](_0xa9dce5['hover']['animSheet'],_0xa9dce5['hover']['frameTime'],_0xa9dce5['hover']['sequence'],_0xa9dce5['hover']['stop'])),_0xa9dce5['clicked']&&(this['anims']['clicked']=new ig['Animation'](_0xa9dce5['clicked']['animSheet'],_0xa9dce5['clicked']['frameTime'],_0xa9dce5['clicked']['sequence'],_0xa9dce5['clicked']['stop'])));

},'update':function(){
this['setScale'](this['baseScale'],this['baseScale']),this['parent'](),this['setScale'](this['buttonScale'],this['buttonScale']);

},'draw':function(){
this['parent']();
if(this['label']){
var _0x2161b5=ig['system']['context'];
_0x2161b5['save'](),_0x2161b5['globalAlpha']=this['currentAnim']['alpha'],_0x2161b5['font']=this['fontSize']*this['scale']['y']+'px\x20metropolis',_0x2161b5['fillStyle']=this['fontColor'],_0x2161b5['textAlign']='center',_0x2161b5['textBaseline']='middle',_0x2161b5['fillText'](this['label'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']),_0x2161b5['restore']();

}
},'clicked':function(){
this['isLocked']||(this['isClicked']=!0x0,this['buttonScale']=this['baseScale']*this['clickScale'],this['anims']['clicked']&&(this['currentAnim']=this['anims']['clicked']['rewind']()),this['onClicked']());

},'clicking':function(){

},'released':function(){
if(this['isClicked'])this['onReleased']();
this['isClicked']=!0x1,this['over']();

},'releasedOutside':function(){
this['isClicked']=!0x1;

},'onClicked':function(){

},'onReleased':function(){

},'over':function(){
this['isLocked']||(this['buttonScale']=this['baseScale']*this['highlightScale'],this['anims']['hover']&&(this['currentAnim']=this['anims']['hover']['rewind']()));

},'leave':function(){
this['isLocked']||(this['buttonScale']=this['baseScale'],this['anims']['normal']&&this['currentAnim']!==this['anims']['normal']&&(this['currentAnim']=this['anims']['normal']['rewind']()));

}
});

}),ig['baked']=!0x0,ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x28a378){
this['pos']=new Vector2(_0x28a378['pos']['x'],_0x28a378['pos']['y']),this['size']=new Vector2(_0x28a378['size']['x'],_0x28a378['size']['y']);
var _0x155a6c='more-games',_0x3eab11='www.google.com',_0x395ef8=!0x1;
_0x28a378['div_layer_name']&&(_0x155a6c=_0x28a378['div_layer_name']),_0x28a378['link']&&(_0x3eab11=_0x28a378['link']),_0x28a378['newWindow']&&(_0x395ef8=_0x28a378['newWindow']),this['createClickableLayer'](_0x155a6c,_0x3eab11,_0x395ef8);

},'createClickableLayer':function(_0x1d33bd,_0x35393c,_0x2de1e7){
this['identifier']=_0x1d33bd;
var _0x5da546=ig['domHandler']['getElementById']('#'+_0x1d33bd);
_0x5da546?(ig['domHandler']['show'](_0x5da546),ig['domHandler']['attr'](_0x5da546,'href',_0x35393c)):this['createClickableOutboundLayer'](_0x1d33bd,_0x35393c,this['invisImagePath'],_0x2de1e7);

},'update':function(_0x1d9764,_0x1d44d3){
this['pos']['x']===_0x1d9764&&this['pos']['y']===_0x1d44d3||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x3112f0,_0x29cf1b,_0x587b05,_0x43afd8){
var _0x55d1d5=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x55d1d5,'id',_0x3112f0);
var _0x246086=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x55d1d5,'mousedown',function(_0x38f32d){
_0x38f32d['preventDefault']();

}),_0x43afd8?(ig['domHandler']['attr'](_0x246086,'href',_0x29cf1b),ig['domHandler']['attr'](_0x246086,'target','_blank')):ig['domHandler']['attr'](_0x246086,'href',_0x29cf1b),_0x29cf1b=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x29cf1b,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x29cf1b,'src',_0x587b05),_0x587b05=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x43afd8=ig['domHandler']['getElementById']('#canvas'),_0x43afd8=ig['domHandler']['getOffsets'](_0x43afd8);
var _0x1cfa48=_0x43afd8['left'],_0x51067c=_0x43afd8['top'];
console['log'](_0x43afd8['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x43afd8=Math['floor'](_0x1cfa48+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x51067c=Math['floor'](_0x51067c+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x1cfa48=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x587b05=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x43afd8=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x51067c=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1cfa48=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x587b05=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x43afd8=ig['domHandler']['getElementById']('#canvas'),_0x43afd8=ig['domHandler']['getOffsets'](_0x43afd8),_0x1cfa48=_0x43afd8['left'],_0x51067c=_0x43afd8['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x43afd8=Math['floor'](_0x1cfa48+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x51067c=Math['floor'](_0x51067c+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1cfa48=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x587b05=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x43afd8=Math['floor'](_0x1cfa48+this['pos']['x']*_0x587b05)+'px',_0x51067c=Math['floor'](_0x51067c+this['pos']['y']*_0x587b05)+'px',_0x1cfa48=Math['floor'](this['size']['x']*_0x587b05)+'px',_0x587b05=Math['floor'](this['size']['y']*_0x587b05)+'px');
ig['domHandler']['css'](_0x55d1d5,{
'float':'left','position':'absolute','left':_0x43afd8,'top':_0x51067c,'width':_0x1cfa48,'height':_0x587b05,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x55d1d5,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x246086,_0x29cf1b),ig['domHandler']['appendChild'](_0x55d1d5,_0x246086),ig['domHandler']['appendToBody'](_0x55d1d5),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3112f0]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3112f0]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3112f0]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3112f0]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3112f0]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x599e4c,_0xb65ade,_0x2ec2a0){
this['parent'](_0x599e4c,_0xb65ade,_0x2ec2a0);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x2ec2a0&&_0x2ec2a0['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x2ec2a0['div_layer_name']?_0x2ec2a0['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x39c2a8=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x39c2a8);

},'hide':function(){
var _0x517e6a=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x517e6a);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x46aa0e,_0x59e973,_0xebbc48){
this['parent'](_0x46aa0e,_0x59e973,_0xebbc48);
if(_0xebbc48)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x46aa0e=_0xebbc48['div_layer_name'],console['log']('settings.centralize:',_0xebbc48['centralize']),_0xebbc48['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x46aa0e='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x46aa0e,'centralize':centralize
});

}catch(_0x4e15c9){
console['log'](_0x4e15c9);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'size':{
'x':0x40,'y':0x42
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x313d7e,_0x1a1dd0,_0x7bd0fd){
this['parent'](_0x313d7e,_0x1a1dd0,_0x7bd0fd),ig['global']['wm']||(this['div_layer_name']=_0x7bd0fd['div_layer_name']?_0x7bd0fd['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x1ce5af=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x1ce5af&&ig['domHandler']['show'](_0x1ce5af);

},'hide':function(){
var _0x385921=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x385921&&ig['domHandler']['hide'](_0x385921);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-kitty')['requires']('impact.entity')['defines'](function(){
EntityOpeningKitty=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x50dd2f,_0x53cc75,_0x543288){
this['parent'](_0x50dd2f,_0x53cc75,_0x543288);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent'](),this['updateKittyOpening'](),this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0xfd48af){

}
},'draw':function(){
this['parent'](),ig['global']['wm']||(this['nextLevelTimer']&&0x0>this['nextLevelTimer']['delta']()&&(ig['system']['context']['globalAlpha']=-this['nextLevelTimer']['delta']()),this['drawKittyOpening']());

},'updateKittyOpening':function(){
if(!ig['wm']){
if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
if(this['initTimer']&&0x0<this['initTimer']['delta']()){
this['initTimer']=null;
try{
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);

}catch(_0x52bab6){
console['log'](_0x52bab6);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2))),this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

}
},'drawKittyOpening':function(){
var _0x510784=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x510784['addColorStop'](0x0,'#ffed94'),_0x510784['addColorStop'](0x1,'#ffcd85'),ig['system']['context']['fillStyle']=_0x510784,ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25)),ig['system']['context']['globalAlpha']=0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'init':function(_0x542aa4,_0x420961,_0x1734db){
this['parent'](_0x542aa4,_0x420961,_0x1734db),ig['global']['wm']||(ig['game']['pointer']&&ig['game']['pointer']['kill'](),ig['game']['pointer']=this);

},'check':function(_0x3c760e){
this['objectArray']['push'](_0x3c760e);

},'clickObject':function(_0x5e6bb7){
this['isFirstPressed']&&'function'==typeof _0x5e6bb7['clicked']&&(_0x5e6bb7['clicked'](),this['addToClickedObjectList'](_0x5e6bb7)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x5e6bb7['clicking']&&_0x5e6bb7['clicking'](),this['isReleased']&&'function'==typeof _0x5e6bb7['released']&&(_0x5e6bb7['released'](),this['removeFromClickedObjectList'](_0x5e6bb7));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x5006cd=null,_0x4c3994=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x4c3994&&(_0x4c3994=this['objectArray'][a]['zIndex'],_0x5006cd=this['objectArray'][a]);
if(null!=_0x5006cd)null!=this['hoveringItem']?this['hoveringItem']!=_0x5006cd&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x5006cd['over']&&_0x5006cd['over']()):'function'==typeof _0x5006cd['over']&&_0x5006cd['over'](),this['hoveringItem']=_0x5006cd,this['clickObject'](_0x5006cd),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x5006cd=0x0;
_0x5006cd<this['clickedObjectList']['length'];
_0x5006cd++)_0x4c3994=this['clickedObjectList'][_0x5006cd],'function'==typeof _0x4c3994['releasedOutside']&&_0x4c3994['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x56c2b3){
this['clickedObjectList']['push'](_0x56c2b3);

},'removeFromClickedObjectList':function(_0x114f70){
for(var _0x4daa1c=[],_0x48c718=0x0;
_0x48c718<this['clickedObjectList']['length'];
_0x48c718++){
var _0x3c903c=this['clickedObjectList'][_0x48c718];
_0x3c903c!=_0x114f70&&_0x4daa1c['push'](_0x3c903c);

}this['clickedObjectList']=_0x4daa1c;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x1c4e2b,_0x4d1928,_0x40b5fa){
this['parent'](_0x1c4e2b,_0x4d1928,_0x40b5fa);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x74711b,_0x1f8708,_0xe9d97c){
this['parent'](_0x74711b,_0x1f8708,_0xe9d97c),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x63ce3b){
for(k in dynamicClickableEntityDivs)if(k==_0x63ce3b)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x22cc1c,_0xb894a5,_0x2304ef){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x22cc1c)?(ig['game']['showOverlay']([_0x22cc1c]),$('#'+_0x22cc1c)['find']('[href]')['attr']('href',_0xb894a5)):this['createClickableOutboundLayer'](_0x22cc1c,_0xb894a5,'media/graphics/misc/invisible.png',_0x2304ef));

},'createClickableOutboundLayer':function(_0x474a22,_0x348940,_0xc368fb,_0x700129){
var _0x3a2298=ig['$new']('div');
_0x3a2298['id']=_0x474a22,document['body']['appendChild'](_0x3a2298),$('#'+_0x3a2298['id'])['css']('float','left'),$('#'+_0x3a2298['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x3a2298['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x3a2298['id'])['css']('position','absolute');
var _0x4f7760=w/0x2-destW/0x2,_0x4565b4=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x3a2298['id'])['css']('left',this['pos']['x']),$('#'+_0x3a2298['id'])['css']('top',this['pos']['y'])):($('#'+_0x3a2298['id'])['css']('left',_0x4f7760+this['pos']['x']*multiplier),$('#'+_0x3a2298['id'])['css']('top',_0x4565b4+this['pos']['y']*multiplier)),_0x700129?$('#'+_0x3a2298['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x348940+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xc368fb+'\x27></a>'):$('#'+_0x3a2298['id'])['html']('<a\x20href=\x27'+_0x348940+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xc368fb+'\x27></a>'),dynamicClickableEntityDivs[_0x474a22]={

},dynamicClickableEntityDivs[_0x474a22]['width']=$('#'+_0x3a2298['id'])['width'](),dynamicClickableEntityDivs[_0x474a22]['height']=$('#'+_0x3a2298['id'])['height'](),dynamicClickableEntityDivs[_0x474a22]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x474a22]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x47bb77=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x47bb77['length'];
i++)_0x47bb77[i]!=this&&(_0x47bb77[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0xb3c53d=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0xb3c53d['length'];
i++)_0xb3c53d[i]!=this&&(_0xb3c53d[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-toggle')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonToggle=EntityButton['extend']({
'isOn':!0x1,'label_on':!0x1,'label_off':!0x1,'highlightScale':0x1,'clickScale':0x1,'init':function(_0x1eed42,_0x4fe6fc,_0x485e05){
this['parent'](_0x1eed42,_0x4fe6fc,_0x485e05),_0x485e05['animations']&&(_0x1eed42=_0x485e05['animations'],_0x1eed42['on_normal']&&(this['anims']['on_normal']=new ig['Animation'](_0x1eed42['on_normal']['animSheet'],_0x1eed42['on_normal']['frameTime'],_0x1eed42['on_normal']['sequence'],_0x1eed42['on_normal']['stop'])),_0x1eed42['off_normal']&&(this['anims']['off_normal']=new ig['Animation'](_0x1eed42['off_normal']['animSheet'],_0x1eed42['off_normal']['frameTime'],_0x1eed42['off_normal']['sequence'],_0x1eed42['off_normal']['stop'])),_0x1eed42['on_hover']&&(this['anims']['on_hover']=new ig['Animation'](_0x1eed42['on_hover']['animSheet'],_0x1eed42['on_hover']['frameTime'],_0x1eed42['on_hover']['sequence'],_0x1eed42['on_hover']['stop'])),_0x1eed42['off_hover']&&(this['anims']['off_hover']=new ig['Animation'](_0x1eed42['off_hover']['animSheet'],_0x1eed42['off_hover']['frameTime'],_0x1eed42['off_hover']['sequence'],_0x1eed42['off_hover']['stop'])),_0x1eed42['on_clicked']&&(this['anims']['on_clicked']=new ig['Animation'](_0x1eed42['on_clicked']['animSheet'],_0x1eed42['on_clicked']['frameTime'],_0x1eed42['on_clicked']['sequence'],_0x1eed42['on_clicked']['stop'])),_0x1eed42['off_clicked']&&(this['anims']['off_clicked']=new ig['Animation'](_0x1eed42['off_clicked']['animSheet'],_0x1eed42['off_clicked']['frameTime'],_0x1eed42['off_clicked']['sequence'],_0x1eed42['off_clicked']['stop']))),this['isOn']&&this['anims']['on_normal']?this['currentAnim']=this['anims']['on_normal']['rewind']():!this['isOn']&&this['anims']['off_normal']&&(this['currentAnim']=this['anims']['off_normal']['rewind']()),this['updateLabel']();

},'clicked':function(){
this['isLocked']||(this['parent'](),this['isOn']&&this['anims']['on_clicked']?this['currentAnim']=this['anims']['on_clicked']['rewind']():!this['isOn']&&this['anims']['off_clicked']&&(this['currentAnim']=this['anims']['off_clicked']['rewind']()),this['updateLabel']());

},'onClicked':function(){

},'onReleased':function(){

},'over':function(){
this['isLocked']||(this['parent'](),this['isOn']&&this['anims']['on_hover']?this['currentAnim']=this['anims']['on_hover']['rewind']():!this['isOn']&&this['anims']['off_hover']&&(this['currentAnim']=this['anims']['off_hover']['rewind']()),this['updateLabel']());

},'leave':function(){
this['isLocked']||(this['parent'](),this['isOn']&&this['anims']['on_normal']?this['currentAnim']=this['anims']['on_normal']['rewind']():!this['isOn']&&this['anims']['off_normal']&&(this['currentAnim']=this['anims']['off_normal']['rewind']()),this['updateLabel']());

},'updateLabel':function(){
this['label']=this['isOn']?this['label_on']:this['label_off'],this['isOn']&&this['anims']['on_normal']?this['currentAnim']=this['anims']['on_normal']['rewind']():!this['isOn']&&this['anims']['off_normal']&&(this['currentAnim']=this['anims']['off_normal']['rewind']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.form-controller')['requires']('impact.entity')['defines'](function(){
EntityFormController=ig['Entity']['extend']({
'init':function(_0xb477ae,_0x177ece,_0x4a3e27){
this['parent'](_0xb477ae,_0x177ece,_0x4a3e27),MarketJSPlatformLoginAPI['showRegister']();
try{
grecaptcha['reset'](),document['getElementById']('register-tos-agree-error')['style']['display']='none',MarketJSPlatformLogoutAPI['initialize']();

}catch(_0x199514){

}
},'draw':function(){
var _0x58c587=ig['system']['context'];
_0x58c587['save'](),_0x58c587['fillStyle']='#f4f4f4',_0x58c587['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x58c587['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.wheel')['requires']('impact.entity')['defines'](function(){
EntityWheel=ig['Entity']['extend']({
'zIndex':0x64,'size':{
'x':0x236,'y':0x236
},'anchorPivot':{
'x':0.5,'y':0.5
},'shadow':new ig['Image']('media/graphics/game/wheel/wheel-shadow.png'),'shadowOffset':{
'x':0x1a,'y':0x24e
},'wheelFrame':new ig['Image']('media/graphics/game/wheel/wheel.png'),'wheelFrameOffset':{
'x':-0x2c,'y':-0x2c
},'pointerAnimSheet':new ig['AnimationSheet']('media/graphics/game/wheel/wheel-pointer.png',0x78,0x94),'pointerPivot':{
'x':0x3c,'y':0x3c
},'pointerOffsetY':-0xff,'pointerSpeed':0x14,'pointFlipped':!0x1,'sliceCount':0x8,'sliceBackgroundImages':[],'sliceBackgroundColors':['#8eafe5','#ffffff'],'prizeImages':[],'prizeImageOffset':0xc7,'loseImages':[new ig['Image']('media/graphics/game/wheel/slices/lose-1.png')],'sliceTextColors':['#003499','#ffffff'],'sliceTexts':[],'sliceTextSize':0x0,'sliceTextMaxWidth':0x0,'sliceTextOffset':0xc7,'sliceTextMaxLength':0xa,'isSpinning':!0x1,'spin_stage':0x0,'spin_duration':0.5,'spin_offset_angle':0x0,'spin_offset_duration':0x0,'stop_cycle':0x2,'stop_duration':1.84,'tickSound':'','tickSoundPlayed':!0x1,'ticking_rangeLeft':0x6,'ticking_rangeRight':0xe,'ticking_safeZone':0x3,'init':function(_0x3a5ae2,_0x1ecb9b,_0x11c2c3){
this['parent'](_0x3a5ae2,_0x1ecb9b,_0x11c2c3),_0x11c2c3['anchorTo']&&this['setAnchoredPosition'](_0x3a5ae2,_0x1ecb9b,_0x11c2c3['anchorTo']),this['slices']=_WHEEL_DATA;
for(_0x3a5ae2=0x0;
_0x3a5ae2<this['sliceCount'];
_0x3a5ae2++)_0x3a5ae2<this['slices']['length']?this['prizeImages']['push'](new ig['Image'](this['slices'][_0x3a5ae2]['image'])):this['prizeImages']['push'](this['loseImages'][_0x3a5ae2%this['loseImages']['length']]);
this['pointer']=new ig['Animation'](this['pointerAnimSheet'],0x1,[0x0],!0x0),this['pointer']['pivot']={
'x':0x3c,'y':0x3d
},this['slice_angle']=0x168/this['sliceCount'],this['slice_edgeOffsetAngle']=-this['slice_angle']/0x2,this['prizeImageOffset']=_STRINGS['Wheel']['prizeImageOffset'],this['sliceTextOffset']=_STRINGS['Wheel']['sliceTextOffset'],this['sliceTextSize']=_STRINGS['Wheel']['sliceTextSize'],this['sliceTextMaxWidth']=0x2*Math['tan'](this['toRadian'](0.5*this['slice_angle']))*this['sliceTextOffset'],this['sliceTextMaxWidth']-=Math['min'](0x14,0.2*this['sliceTextMaxWidth']),this['angle']=this['elapsed']=this['spin_index']=0x0;

},'update':function(){
if(this['controller']['isPaused'])this['refreshAnchoredPosition']();
else{
this['parent']();
if(this['isSpinning'])switch(this['spin_stage']){
case 0x0:this['elapsed']+=ig['system']['tick']/this['spin_duration'],0x1<this['elapsed']&&(this['elapsed']-=0x1),this['angle']=this['lerpFn'](0x0,0x168,this['elapsed']);
break;
case 0x1:this['elapsed']+=ig['system']['tick']/this['spin_offset_duration'],this['angle']=this['lerpFn'](this['spin_offset_angle'],this['targetAngle'],this['elapsed']),0x1<this['elapsed']&&(this['elapsed']=0x0,this['spin_stage']=0x2,this['angle']=this['targetAngle']);
break;
case 0x2:this['elapsed']+=ig['system']['tick']/(this['stop_duration']*this['stop_cycle']),0x1>=this['elapsed']?this['angle']=this['easeFn'](this['targetAngle'],this['targetAngle']+0x168*this['stop_cycle'],this['elapsed']):(this['angle']=this['targetAngle']+0x168*this['stop_cycle'],this['isSpinning']=!0x1,this['onSpinFinish']());

}var _0x1f3731;
this['ticking_value']=this['slice_angle']-(this['angle']-this['slice_edgeOffsetAngle'])%this['slice_angle'],this['ticking_value']>this['slice_angle']-this['ticking_rangeRight']?(_0x1f3731=this['toRadian'](0x2*(-this['ticking_rangeLeft']-(this['slice_angle']-this['ticking_value']))),this['pointer']['angle']=this['pointFlipped']?-_0x1f3731:_0x1f3731,this['tickSoundPlayed']=!0x1):this['ticking_value']<this['ticking_rangeLeft']?(_0x1f3731=this['toRadian'](0x2*(this['ticking_value']-this['ticking_rangeLeft'])),this['pointer']['angle']=this['pointFlipped']?-_0x1f3731:_0x1f3731):this['pointer']['angle']<this['toRadian'](-0x1)&&(this['tickSoundPlayed']||(ig['soundHandler']['sfxPlayer']['play']('tick'),this['tickSoundPlayed']=!0x0),this['pointer']['angle']=this['lerpFn'](this['pointer']['angle'],0x0,ig['system']['tick']*this['pointerSpeed']));

}
},'draw':function(){
this['parent'](),this['shadow']['draw'](this['pos']['x']+this['shadowOffset']['x'],this['pos']['y']+this['shadowOffset']['y']);
var _0x10790c=ig['system']['context'];
_0x10790c['save'](),_0x10790c['fillStyle']='#ffffff',_0x10790c['textAlign']='center',_0x10790c['textBaseline']='middle';
var _0x326e6c=this['toRadian'](this['angle']),_0x8caf59=this['toRadian'](this['slice_angle']);
_0x10790c['translate'](this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']),_0x10790c['rotate'](_0x326e6c);
for(_0x326e6c=0x0;
_0x326e6c<this['sliceCount'];
_0x326e6c++){
if(0x0<this['sliceBackgroundColors']['length']){
var _0x4dfbdf=this['sliceBackgroundColors'][_0x326e6c%this['sliceBackgroundColors']['length']];
_0x4dfbdf&&(_0x10790c['fillStyle']=_0x4dfbdf,_0x10790c['beginPath'](),_0x10790c['moveTo'](0x0,0x0),_0x10790c['arc'](0x0,0x0,0.5*this['size']['y'],0.5*-Math['PI']-0.5*_0x8caf59,0.5*-Math['PI']+0.5*_0x8caf59),_0x10790c['closePath'](),_0x10790c['fill']());

}0x0<this['sliceBackgroundImages']['length']&&(_0x4dfbdf=this['sliceBackgroundImages'][_0x326e6c%this['sliceBackgroundImages']['length']])&&_0x4dfbdf['draw'](0.5*-_0x4dfbdf['width'],-_0x4dfbdf['height']),0x0<this['prizeImages']['length']&&(_0x4dfbdf=this['prizeImages'][_0x326e6c])&&_0x4dfbdf['draw'](0.5*-_0x4dfbdf['width'],0.5*-_0x4dfbdf['height']-this['prizeImageOffset']);
if(0x0<this['sliceTexts']['length']){
_0x10790c['font']=this['sliceTextSize']+'px\x20metropolis',_0x4dfbdf=this['sliceTexts'][_0x326e6c],_0x4dfbdf['length']>=this['sliceTextMaxLength']&&(_0x4dfbdf=_0x4dfbdf['substring'](0x0,this['sliceTextMaxLength']));
var _0x2402dc=_0x10790c['measureText'](_0x4dfbdf)['width'];
_0x2402dc>this['sliceTextMaxWidth']&&(_0x10790c['font']=0x38*this['sliceTextMaxWidth']/_0x2402dc+'px\x20metropolis'),_0x10790c['fillStyle']=this['sliceTextColors'][_0x326e6c%this['sliceTextColors']['length']],_0x10790c['fillText'](_0x4dfbdf,0x0,-this['sliceTextOffset']);

}_0x10790c['rotate'](_0x8caf59);

}_0x10790c['restore'](),this['shadow']['draw'](this['pos']['x']+this['shadowOffset']['x']*this['scale']['x'],this['pos']['y']+this['shadowOffset']['y']*this['scale']['y']),this['wheelFrame']['draw'](this['pos']['x']+this['wheelFrameOffset']['x']*this['scale']['x'],this['pos']['y']+this['wheelFrameOffset']['y']*this['scale']['y']),this['pointer']['draw'](this['pos']['x']+0.5*(this['size']['x']-this['pointer']['sheet']['width'])*this['scale']['x'],this['pos']['y']+(0.5*this['size']['y']+this['pointerOffsetY']-this['pointer']['sheet']['height'])*this['scale']['y']);

},'spin':function(){
this['isSpinning']||(this['isSpinning']=!0x0,this['elapsed']=this['spin_stage']=0x0);

},'stop':function(_0x2158af){
this['elapsed']=0x0,this['spin_stage']=0x1,this['spin_index']=_0x2158af,_0x2158af=this['ticking_rangeRight']+this['ticking_safeZone'];
var _0xcdc550=this['slice_angle']+this['ticking_rangeLeft']-this['ticking_safeZone'];
this['randomness']=_0x2158af+Math['random']()*(_0xcdc550-_0x2158af)<<0x0,this['targetAngle']=-this['slice_angle']*this['spin_index']+this['randomness']+0x168*this['stop_cycle']+this['slice_edgeOffsetAngle']+(0xb4<=this['slice_angle']*this['spin_index']?0x168:0x0),_0x2158af=this['angle']%0x168,this['spin_offset_angle']=_0x2158af>this['targetAngle']?_0x2158af-0x168:_0x2158af,this['spin_offset_duration']=(this['targetAngle']-this['spin_offset_angle'])/0x168*this['spin_duration'];

},'onSpinFinish':function(){
this['controller']['showReward']();

},'easeFn':function(_0x4f8664,_0x50c5c0,_0x5365a2){
var _0x75e55c=0x1-(_0x5365a2-=0x1)*_0x5365a2*_0x5365a2*_0x5365a2;
return _0x50c5c0*_0x75e55c+_0x4f8664*(0x1-_0x75e55c);

},'lerpFn':function(_0x2a21d5,_0x55ff8f,_0xf1c7de){
return(0x1-_0xf1c7de)*_0x2a21d5+_0xf1c7de*_0x55ff8f;

},'toRadian':function(_0x580771){
return _0x580771*(Math['PI']/0xb4);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.popup-settings')['requires']('impact.entity')['defines'](function(){
EntityPopupSettings=ig['Entity']['extend']({
'zIndex':0x3e8,'size':{
'x':0x352,'y':0x3e8
},'anchorPivot':{
'x':0.5,'y':0.5
},'animSheet':new ig['AnimationSheet']('media/graphics/game/popup.png',0x352,0x3e8),'settingsBG':new ig['Image']('media/graphics/game/settings-bg.png'),'settingsBGOffset':{
'x':0x32,'y':0xb9
},'btn_on_AnimSheet':new ig['AnimationSheet']('media/graphics/game/btn-on.png',0x16e,0x78),'btn_off_AnimSheet':new ig['AnimationSheet']('media/graphics/game/btn-off.png',0x16e,0x78),'btn_AnimSheet':new ig['AnimationSheet']('media/graphics/game/button.png',0x16e,0x78),'init':function(_0x3f81d6,_0x490128,_0x1b8e20){
this['parent'](_0x3f81d6,_0x490128,_0x1b8e20),this['setAnchoredPosition'](_0x3f81d6,_0x490128,_0x1b8e20['anchorTo']||'center'),this['addAnim']('default',0x1,[0x0],!0x0),this['btn_resume']=ig['game']['spawnEntity'](EntityButton,0x0,0x178,{
'name':'btn_resume','label':_STRINGS['Game']['Resume'],'fontColor':'#ffffff','fontSize':0x41,'size':{
'x':0x16e,'y':0x78
},'anchorTo':'center','anchorPivot':{
'x':0.5,'y':0.5
},'animations':{
'normal':{
'animSheet':this['btn_AnimSheet'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'onReleased':this['onResumeButtonClick']['bind'](this),'zIndex':this['zIndex']+0x1
}),this['btn_music']=ig['game']['spawnEntity'](EntityButtonToggle,0xad,-0xd7,{
'name':'btn_music','label_on':_STRINGS['Game']['On'],'label_off':_STRINGS['Game']['Off'],'fontColor':'#ffffff','fontSize':0x41,'size':{
'x':0x16e,'y':0x78
},'anchorTo':'center','anchorPivot':{
'x':0.5,'y':0.5
},'animations':{
'on_normal':{
'animSheet':this['btn_on_AnimSheet'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
},'off_normal':{
'animSheet':this['btn_off_AnimSheet'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'onReleased':this['ToggleMusic']['bind'](this),'zIndex':this['zIndex']+0x1,'isOn':ig['game']['sessionData']['music']
}),this['btn_sound']=ig['game']['spawnEntity'](EntityButtonToggle,0xad,-0x1a,{
'name':'btn_sound','label_on':_STRINGS['Game']['On'],'label_off':_STRINGS['Game']['Off'],'fontColor':'#ffffff','fontSize':0x41,'size':{
'x':0x16e,'y':0x78
},'anchorTo':'center','anchorPivot':{
'x':0.5,'y':0.5
},'animations':{
'on_normal':{
'animSheet':this['btn_on_AnimSheet'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
},'off_normal':{
'animSheet':this['btn_off_AnimSheet'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'onReleased':this['ToggleSound']['bind'](this),'zIndex':this['zIndex']+0x1,'isOn':ig['game']['sessionData']['sound']
});

},'update':function(){
this['parent']();

},'draw':function(){
var _0x12eacb=ig['system']['context'];
_0x12eacb['save'](),_0x12eacb['fillStyle']='rgba(0,0,0,'+0.5*this['currentAnim']['alpha']+')',_0x12eacb['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['parent'](),_0x12eacb['globalAlpha']=this['currentAnim']['alpha'],this['settingsBG']['draw'](this['pos']['x']+this['settingsBGOffset']['x'],this['pos']['y']+this['settingsBGOffset']['y']),_0x12eacb['fillStyle']='#5367ee',_0x12eacb['font']='100px\x20metropolis',_0x12eacb['textAlign']='center',_0x12eacb['textBaseline']='middle',_0x12eacb['fillText'](_STRINGS['Game']['Settings'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0x60),_0x12eacb['fillStyle']='#003499',_0x12eacb['font']='65px\x20metropolis',_0x12eacb['textAlign']='left',_0x12eacb['fillText'](_STRINGS['Game']['BGM'],this['pos']['x']+0x8a,this['pos']['y']+0x121),_0x12eacb['fillStyle']='#003499',_0x12eacb['font']='65px\x20metropolis',_0x12eacb['textAlign']='left',_0x12eacb['fillText'](_STRINGS['Game']['SFX'],this['pos']['x']+0x8a,this['pos']['y']+0x1df),_0x12eacb['restore']();

},'ToggleMusic':function(){
ig['game']['sessionData']['music']?(ig['game']['sessionData']['music']=!0x1,ig['soundHandler']['muteBGM']()):(ig['game']['sessionData']['music']=!0x0,ig['soundHandler']['unmuteBGM']()),ig['soundHandler']['sfxPlayer']['play']('button'),this['btn_music']['isOn']=ig['game']['sessionData']['music'],ig['game']['saveAll']();

},'ToggleSound':function(){
ig['game']['sessionData']['sound']?(ig['game']['sessionData']['sound']=!0x1,ig['soundHandler']['muteSFX']()):(ig['game']['sessionData']['sound']=!0x0,ig['soundHandler']['unmuteSFX'](),ig['soundHandler']['sfxPlayer']['play']('button')),this['btn_sound']['isOn']=ig['game']['sessionData']['sound'],ig['game']['saveAll']();

},'onHomeButtonClick':function(){
this['controller']['toHomeScene'](),ig['soundHandler']['sfxPlayer']['play']('button');

},'onResumeButtonClick':function(){
this['controller']['unpause'](),ig['soundHandler']['sfxPlayer']['play']('button');

},'kill':function(){
this['parent'](),this['btn_resume']['kill'](),this['btn_music']['kill'](),this['btn_sound']['kill']();

},'moveIn':function(){
this['anchoredPositionY']+=0x1f4,this['currentAnim']['alpha']=0x0,this['tween']({
'anchoredPositionY':this['anchoredPositionY']-0x1f4,'currentAnim':{
'alpha':0x1
}
},0.35,{
'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start'](),this['btn_resume']['anchoredPositionY']+=0x1f4,this['btn_resume']['currentAnim']['alpha']=0x0,this['btn_resume']['tween']({
'anchoredPositionY':this['btn_resume']['anchoredPositionY']-0x1f4,'currentAnim':{
'alpha':0x1
}
},0.35,{
'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start'](),this['btn_music']['anchoredPositionY']+=0x1f4,this['btn_music']['currentAnim']['alpha']=0x0,this['btn_music']['tween']({
'anchoredPositionY':this['btn_music']['anchoredPositionY']-0x1f4,'currentAnim':{
'alpha':0x1
}
},0.35,{
'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start'](),this['btn_sound']['anchoredPositionY']+=0x1f4,this['btn_sound']['currentAnim']['alpha']=0x0,this['btn_sound']['tween']({
'anchoredPositionY':this['btn_sound']['anchoredPositionY']-0x1f4,'currentAnim':{
'alpha':0x1
}
},0.35,{
'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'moveOut':function(_0x56c2bf){
this['tween']({
'anchoredPositionY':this['anchoredPositionY']+0x1f4,'currentAnim':{
'alpha':0x0
}
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':_0x56c2bf
})['start'](),this['btn_resume']['tween']({
'anchoredPositionY':this['btn_resume']['anchoredPositionY']+0x1f4,'currentAnim':{
'alpha':0x0
}
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut']
})['start'](),this['btn_music']['tween']({
'anchoredPositionY':this['btn_music']['anchoredPositionY']+0x1f4,'currentAnim':{
'alpha':0x0
}
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut']
})['start'](),this['btn_sound']['tween']({
'anchoredPositionY':this['btn_sound']['anchoredPositionY']+0x1f4,'currentAnim':{
'alpha':0x0
}
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut']
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.popup-lose')['requires']('impact.entity')['defines'](function(){
EntityPopupLose=ig['Entity']['extend']({
'zIndex':0x3e8,'size':{
'x':0x352,'y':0x3e8
},'anchorPivot':{
'x':0.5,'y':0.5
},'animSheet':new ig['AnimationSheet']('media/graphics/game/popup.png',0x352,0x3e8),'btn_AnimSheet':new ig['AnimationSheet']('media/graphics/game/button.png',0x16e,0x78),'init':function(_0x19f143,_0x13d213,_0x59349c){
this['parent'](_0x19f143,_0x13d213,_0x59349c),this['setAnchoredPosition'](_0x19f143,_0x13d213,_0x59349c['anchorTo']||'center'),this['addAnim']('default',0x1,[0x0],!0x0),this['btn_exit']=ig['game']['spawnEntity'](EntityButton,0x0,0x14c,{
'name':'btn_exit','label':_STRINGS['Game']['Exit'],'fontColor':'#ffffff','fontSize':0x41,'size':{
'x':0x16e,'y':0x78
},'anchorTo':'center','anchorPivot':{
'x':0.5,'y':0.5
},'animations':{
'normal':{
'animSheet':this['btn_AnimSheet'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'onReleased':this['onExitButtonClick']['bind'](this),'zIndex':this['zIndex']+0x1
});

},'draw':function(){
var _0x5aa31e=ig['system']['context'];
_0x5aa31e['save'](),_0x5aa31e['fillStyle']='rgba(0,0,0,0.5)',_0x5aa31e['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['parent'](),_0x5aa31e['fillStyle']='#003499',_0x5aa31e['font']='85px\x20metropolis',_0x5aa31e['textAlign']='center',_0x5aa31e['textBaseline']='middle',_0x5aa31e['fillText'](_STRINGS['Game']['YouLost'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0xb5),_0x5aa31e['fillStyle']='#5367ee',_0x5aa31e['font']='100px\x20metropolis',_0x5aa31e['fillText'](_STRINGS['Game']['BetterLuck'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0x1ae),_0x5aa31e['fillText'](_STRINGS['Game']['NextTime'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0x226),_0x5aa31e['restore']();

},'onExitButtonClick':function(){
this['controller']['hideLosePopup'](),ig['soundHandler']['sfxPlayer']['play']('button');

},'kill':function(){
this['parent'](),this['btn_exit']['kill']();

},'moveIn':function(){
this['anchoredPositionY']+=0x1f4,this['currentAnim']['alpha']=0x0,this['tween']({
'anchoredPositionY':this['anchoredPositionY']-0x1f4,'currentAnim':{
'alpha':0x1
}
},0.35,{
'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start'](),this['btn_exit']['anchoredPositionY']+=0x1f4,this['btn_exit']['currentAnim']['alpha']=0x0,this['btn_exit']['tween']({
'anchoredPositionY':this['btn_exit']['anchoredPositionY']-0x1f4,'currentAnim':{
'alpha':0x1
}
},0.35,{
'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'moveOut':function(_0x1ba3af){
this['tween']({
'anchoredPositionY':this['anchoredPositionY']+0x1f4,'currentAnim':{
'alpha':0x0
}
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':_0x1ba3af
})['start'](),this['btn_exit']['tween']({
'anchoredPositionY':this['btn_exit']['anchoredPositionY']+0x1f4,'currentAnim':{
'alpha':0x0
}
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut']
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.popup-win')['requires']('impact.entity')['defines'](function(){
EntityPopupWin=ig['Entity']['extend']({
'zIndex':0x3e8,'size':{
'x':0x352,'y':0x3e8
},'anchorPivot':{
'x':0.5,'y':0.5
},'animSheet':new ig['AnimationSheet']('media/graphics/game/popup.png',0x352,0x3e8),'btn_AnimSheet':new ig['AnimationSheet']('media/graphics/game/button.png',0x16e,0x78),'header':new ig['Image']('media/graphics/game/win-bg.png'),'headerOffset':{
'x':0x48,'y':0x3c
},'prizeText':'','prizeTextSize':0x96,'prizeTextOffset':0x190,'prizeTextMaxWidth':0x0,'prizeImage':null,'prizeImageOffset':0x1db,'init':function(_0x269042,_0x39ca2e,_0x13eb22){
this['parent'](_0x269042,_0x39ca2e,_0x13eb22),this['setAnchoredPosition'](_0x269042,_0x39ca2e,_0x13eb22['anchorTo']||'center'),this['addAnim']('default',0x1,[0x0],!0x0),this['prizeTextMaxWidth']=this['size']['x']-Math['min'](0x64,0.2*this['size']['x']),this['prizeImageOffset']=_STRINGS['WinPopup']['prizeImageOffset'],this['prizeTextSize']=this['prizeImage']?_STRINGS['WinPopup']['prizeTextSizeWithImage']:_STRINGS['WinPopup']['prizeTextSize'],this['prizeTextOffset']=this['prizeImage']?_STRINGS['WinPopup']['prizeTextOffsetWithImage']:_STRINGS['WinPopup']['prizeTextOffset'],_0x269042=ig['system']['context'],_0x269042['save'](),_0x269042['font']=this['prizeTextSize']+'px\x20metropolis';
if('string'==typeof this['prizeText'])_0x39ca2e=_0x269042['measureText'](this['prizeText'])['width'],_0x39ca2e>this['prizeTextMaxWidth']&&(this['prizeTextSize']*=this['prizeTextMaxWidth']/_0x39ca2e);
else{
if(0x0<this['prizeText']['length']){
for(_0x13eb22=0x0;
_0x13eb22<this['prizeText']['length'];
_0x13eb22++)_0x39ca2e=_0x269042['measureText'](this['prizeText'][_0x13eb22])['width'],_0x39ca2e>this['prizeTextMaxWidth']&&(this['prizeTextSize']*=this['prizeTextMaxWidth']/_0x39ca2e,_0x269042['font']=this['prizeTextSize']+'px\x20metropolis');
this['prizeTextLineHeight']=1.2*this['prizeTextSize'],this['prizeTextOffset']-=0.5*this['prizeTextLineHeight']*(this['prizeText']['length']-0x1);

}
}_0x269042['restore'](),this['btn_exit']=ig['game']['spawnEntity'](EntityButton,0x0,0x14c,{
'name':'btn_exit','label':_STRINGS['Game']['Exit'],'fontColor':'#ffffff','fontSize':0x41,'size':{
'x':0x16e,'y':0x78
},'anchorTo':'center','anchorPivot':{
'x':0.5,'y':0.5
},'animations':{
'normal':{
'animSheet':this['btn_AnimSheet'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'onReleased':this['onExitButtonClick']['bind'](this),'zIndex':this['zIndex']+0x1
});

},'draw':function(){
var _0x206503=ig['system']['context'];
_0x206503['save'](),_0x206503['fillStyle']='rgba(0,0,0,0.5)',_0x206503['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['parent'](),this['header']['draw'](this['pos']['x']+this['headerOffset']['x'],this['pos']['y']+this['headerOffset']['y']),_0x206503['fillStyle']='#ffffff',_0x206503['font']='85px\x20metropolis',_0x206503['textAlign']='center',_0x206503['textBaseline']='middle',_0x206503['fillText'](_STRINGS['Game']['YouWon'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0xbe),_0x206503['fillStyle']='#5367ee',_0x206503['font']=this['prizeTextSize']+'px\x20metropolis';
if('string'==typeof this['prizeText'])_0x206503['fillText'](this['prizeText'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+this['prizeTextOffset']);
else{
if(0x0<this['prizeText']['length']){
for(var _0x279026=0x0;
_0x279026<this['prizeText']['length'];
_0x279026++)_0x206503['fillText'](this['prizeText'][_0x279026],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+this['prizeTextOffset']+_0x279026*this['prizeTextLineHeight']);

}
}this['prizeImage']&&this['prizeImage']['draw'](this['pos']['x']+0.5*(this['size']['x']-this['prizeImage']['width']),this['pos']['y']+this['prizeImageOffset']-0.5*this['prizeImage']['height']),_0x206503['fillStyle']='#003499',_0x206503['font']='39px\x20metropolis',_0x206503['fillText'](_STRINGS['Game']['OrganizerWillContact'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0x25d),_0x206503['fillText'](_STRINGS['Game']['AfterTheEvent'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0x28d),_0x206503['restore']();

},'onExitButtonClick':function(){
this['controller']['toHomeScene'](),ig['soundHandler']['sfxPlayer']['play']('button');

},'kill':function(){
this['parent'](),this['btn_exit']['kill']();

},'moveIn':function(){
this['anchoredPositionY']+=0x1f4,this['currentAnim']['alpha']=0x0,this['tween']({
'anchoredPositionY':this['anchoredPositionY']-0x1f4,'currentAnim':{
'alpha':0x1
}
},0.35,{
'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start'](),this['btn_exit']['anchoredPositionY']+=0x1f4,this['btn_exit']['currentAnim']['alpha']=0x0,this['btn_exit']['tween']({
'anchoredPositionY':this['btn_exit']['anchoredPositionY']-0x1f4,'currentAnim':{
'alpha':0x1
}
},0.35,{
'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'moveOut':function(_0x3bab0f){
this['tween']({
'anchoredPositionY':this['anchoredPositionY']+0x1f4,'currentAnim':{
'alpha':0x0
}
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':_0x3bab0f
})['start'](),this['btn_exit']['tween']({
'anchoredPositionY':this['btn_exit']['anchoredPositionY']+0x1f4,'currentAnim':{
'alpha':0x0
}
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut']
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.screen-overlay')['requires']('impact.entity')['defines'](function(){
EntityScreenOverlay=ig['Entity']['extend']({
'zIndex':0x270f,'color':'#000000','alpha':0x0,'draw':function(){
var _0x594405=ig['system']['context'];
_0x594405['save'](),_0x594405['fillStyle']=this['color'],_0x594405['globalAlpha']=this['alpha'],_0x594405['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x594405['restore']();

},'fade':function(_0x4bf5d5,_0x27e0d7,_0x5c9852,_0x1c2263){
this['alpha']=_0x4bf5d5,this['tween']({
'alpha':_0x27e0d7
},_0x5c9852,{
'onComplete':_0x1c2263
})['start']();

},'transitionFade':function(_0x313a84,_0x570e11){
this['alpha']=0x0;
var _0x2ea68a=this['tween']({
'alpha':0x1
},_0x313a84,{
'onComplete':_0x570e11
}),_0x581b48=this['tween']({
'alpha':0x0
},_0x313a84);
_0x2ea68a['chain'](_0x581b48),_0x2ea68a['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','game.entities.objects.wheel','game.entities.ui.popup-settings','game.entities.ui.popup-lose','game.entities.ui.popup-win','game.entities.ui.screen-overlay')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'isPaused':!0x1,'fullscreenEnter':new ig['Image']('media/graphics/game/btn-expand.png'),'fullscreenExit':new ig['Image']('media/graphics/game/btn-shrink.png'),'btn_pause_AnimSheet':new ig['AnimationSheet']('media/graphics/game/btn-pause.png',0x76,0x76),'btn_spin_AnimSheet':new ig['AnimationSheet']('media/graphics/game/button.png',0x16e,0x78),'init':function(_0x3995fb,_0x4a3c28,_0x10d528){
this['parent'](_0x3995fb,_0x4a3c28,_0x10d528),ig['global']['wm']||(this['btn_fullscreen']=ig['game']['spawnEntity'](ig['FullscreenButton'],0x1d,0x1d,{
'anchorTo':'top-left','enterImage':this['fullscreenEnter'],'exitImage':this['fullscreenExit']
}),this['btn_pause']=ig['game']['spawnEntity'](EntityButton,-0x1d,0x1d,{
'name':'btn_pause','size':{
'x':0x76,'y':0x76
},'anchorTo':'top-right','anchorPivot':{
'x':0x1,'y':0x0
},'animations':{
'normal':{
'animSheet':this['btn_pause_AnimSheet'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'onReleased':this['onPauseButtonClick']['bind'](this),'zIndex':0xc8
}),this['btn_spin']=ig['game']['spawnEntity'](EntityButton,0x0,0x1f9,{
'name':'btn_spin','label':_STRINGS['Game']['Spin'],'fontColor':'#ffffff','fontSize':0x41,'size':{
'x':0x16e,'y':0x78
},'anchorTo':'center','animations':{
'normal':{
'animSheet':this['btn_spin_AnimSheet'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'onReleased':this['onSpinButtonClick']['bind'](this),'zIndex':0xc8
}),this['wheel']=ig['game']['spawnEntity'](EntityWheel,0x0,0x2e,{
'anchorTo':'center','controller':this
}),this['screen_fade']=ig['game']['spawnEntity'](EntityScreenOverlay,0x0,0x0,{
'color':'#f4f4f4'
}),this['screen_fade']['fade'](0x1,0x0,0.2,function(){
this['screen_fade']['kill']();

}['bind'](this)),ig['game']['sortEntitiesDeferred']());

},'update':function(){
this['parent']();
if(this['wheel']['isSpinning']&&0x0===this['wheel']['spin_stage']&&(_WHEEL_REWARD_UPDATED||ig['game']['isSkipped'])){
var _0x1ba18a;
ig['game']['isSkipped']?(_0x1ba18a=Math['floor'](Math['random']()*this['wheel']['sliceCount']),_WHEEL_REWARD=_0x1ba18a<_WHEEL_DATA['length']?_WHEEL_DATA[_0x1ba18a]:!0x1):_0x1ba18a=_WHEEL_REWARD?ig['game']['getRewardIndex'](_WHEEL_REWARD['code']):Math['floor'](Math['random']()*(this['wheel']['sliceCount']-_WHEEL_DATA['length']))+_WHEEL_DATA['length'],this['wheel']['stop'](_0x1ba18a),ig['game']['slice_number']=_0x1ba18a;

}
},'draw':function(){
this['parent']();
var _0x1365f7=ig['system']['context'];
_0x1365f7['save'](),_0x1365f7['fillStyle']='#5367ee',_0x1365f7['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x1365f7['fillStyle']='#ffffff',_0x1365f7['font']='100px\x20metropolis',_0x1365f7['textAlign']='center',_0x1365f7['textBaseline']='middle',_0x1365f7['fillText'](_STRINGS['Game']['TryYourLuck'],0.5*ig['system']['width'],0.5*ig['system']['height']-0x1a8),_0x1365f7['restore']();

},'pause':function(){
this['isPaused']=!0x0,this['btn_pause']['isLocked']=!0x0,this['btn_spin']['isLocked']=!0x0,this['popup_settings']=ig['game']['spawnEntity'](EntityPopupSettings,0x0,0x0,{
'controller':this
}),this['popup_settings']['moveIn'](),ig['game']['sortEntitiesDeferred']();

},'unpause':function(){
this['isPaused']=!0x1,this['btn_pause']['isLocked']=!0x1,this['wheel']['isSpinning']||(this['btn_spin']['isLocked']=!0x1),this['popup_settings']&&this['popup_settings']['moveOut'](function(){
this['popup_settings']['kill']();

}['bind'](this));

},'onPauseButtonClick':function(){
this['isPaused']||(this['pause'](),ig['soundHandler']['sfxPlayer']['play']('button'));

},'onSpinButtonClick':function(){
this['isPaused']||(this['btn_spin']['isLocked']=!0x0,this['wheel']['spin'](),ig['soundHandler']['sfxPlayer']['play']('button'),_WHEEL_REWARD_UPDATED=!0x1,ig['game']['isSkipped']||MarketJSPlatformAdvancedRewardsAPI['assignRandom'](ig['game']['assignReward']));

},'showReward':function(){
_WHEEL_REWARD?(this['popup_win']=ig['game']['spawnEntity'](EntityPopupWin,0x0,0x0,{
'controller':this,'prizeText':_WHEEL_REWARD['description'],'prizeImage':null
}),this['popup_win']['moveIn'](),ig['soundHandler']['sfxPlayer']['play']('win')):(this['popup_lose']=ig['game']['spawnEntity'](EntityPopupLose,0x0,0x0,{
'controller':this
}),this['popup_lose']['moveIn'](),ig['soundHandler']['sfxPlayer']['play']('lose')),ig['game']['isSkipped']?MarketJSPlatformLeaderboardAPI['logPlay'](_GAME_ID):(MarketJSPlatformLeaderboardAPI['logPlay'](_GAME_ID,ig['game']['sessionId']),ig['game']['slice_number']=0x0,ig['game']['sendGameJsonInfo']()),this['btn_pause']['isLocked']=!0x0,ig['game']['sortEntitiesDeferred']();

},'toHomeScene':function(){
ig['game']['isSkipped']=!0x1,ig['game']['director']['jumpTo'](LevelForm);

},'hideLosePopup':function(){
this['popup_lose']['kill'](),this['unpause'](),this['btn_spin']['isLocked']=!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.opening')['requires']('impact.image','game.entities.opening-kitty')['defines'](function(){
LevelOpening={
'entities':[{
'type':'EntityOpeningKitty','x':0x208,'y':0xd4
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.levels.form')['requires']('impact.image','game.entities.controllers.form-controller')['defines'](function(){
LevelForm={
'entities':[{
'type':'EntityFormController','x':-0x32,'y':-0x32
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.levels.game')['requires']('impact.image','game.entities.controllers.game-controller','game.entities.pointer')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.scale','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.responsive.responsive-anchor-pivot','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.entities.buttons.button','game.entities.buttons.button-toggle','game.entities.controllers.form-controller','game.entities.controllers.game-controller','game.levels.opening','game.levels.form','game.levels.game')['defines'](function(){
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
'name':'spin-to-win-demo','version':'1.0.0','frameworkVersion':'1.0.17','sessionData':{

},'io':null,'paused':![],'tweens':null,'musicVolume':0.5,'soundVolume':0x1,'isSkipped':![],'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['setupVolume'](),this['finalize'](),MarketJSPlatformAPI['initialize'](ig['game']['callbackFromInitialization']),MarketJSPlatformAdvancedRewardsAPI['listAllRewards'](ig['game']['callbackFromRewardList']);

},'initData':function(){
return this['sessionData']={
'sound':!![],'music':!![]
};

},'setupVolume':function(){
ig['soundHandler']['bgmPlayer']['volume'](this['musicVolume']),ig['soundHandler']['sfxPlayer']['volume'](this['soundVolume']);
if(!this['sessionData']['music'])ig['soundHandler']['muteBGM']();
if(!this['sessionData']['sound'])ig['soundHandler']['muteSFX']();

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x40bccf=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x40bccf,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x40bccf);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x5b0786){
console['log'](_0x5b0786);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,LevelForm,LevelGame]):this['director']=new ig['Director'](this,[LevelOpening,LevelForm,LevelGame]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x24b18d){
console['log'](_0x24b18d),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);
(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled'])&&this['spawnEntity'](EntityPointerSelector,0x32,0x32),ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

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

},'showOverlay':function(_0x485362){
for(i=0x0;
i<_0x485362['length'];
i++){
if($('#'+_0x485362[i]))$('#'+_0x485362[i])['show']();
if(document['getElementById'](_0x485362[i]))document['getElementById'](_0x485362[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x3d4c40){
for(i=0x0;
i<_0x3d4c40['length'];
i++){
if($('#'+_0x3d4c40[i]))$('#'+_0x3d4c40[i])['hide']();
if(document['getElementById'](_0x3d4c40[i]))document['getElementById'](_0x3d4c40[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x40b119=0x0;
_0x40b119<this['entities']['length'];
_0x40b119++){
this['entities'][_0x40b119]['ignorePause']&&this['entities'][_0x40b119]['update']();

}
},'checkWhilePaused':function(){
var _0x5d30d6={

};
for(var _0x70abc2=0x0;
_0x70abc2<this['entities']['length'];
_0x70abc2++){
var _0x3f4937=this['entities'][_0x70abc2];
if(_0x3f4937['ignorePause']){
if(_0x3f4937['type']==ig['Entity']['TYPE']['NONE']&&_0x3f4937['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x3f4937['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x22eb20={

},_0x3e12f1=Math['floor'](_0x3f4937['pos']['x']/this['cellSize']),_0x3c5571=Math['floor'](_0x3f4937['pos']['y']/this['cellSize']),_0x25c0d5=Math['floor']((_0x3f4937['pos']['x']+_0x3f4937['size']['x'])/this['cellSize'])+0x1,_0x5276b4=Math['floor']((_0x3f4937['pos']['y']+_0x3f4937['size']['y'])/this['cellSize'])+0x1;
for(var _0x50c648=_0x3e12f1;
_0x50c648<_0x25c0d5;
_0x50c648++){
for(var _0x182865=_0x3c5571;
_0x182865<_0x5276b4;
_0x182865++){
if(!_0x5d30d6[_0x50c648])_0x5d30d6[_0x50c648]={

},_0x5d30d6[_0x50c648][_0x182865]=[_0x3f4937];
else{
if(!_0x5d30d6[_0x50c648][_0x182865])_0x5d30d6[_0x50c648][_0x182865]=[_0x3f4937];
else{
var _0x3905ac=_0x5d30d6[_0x50c648][_0x182865];
for(var _0x490440=0x0;
_0x490440<_0x3905ac['length'];
_0x490440++){
_0x3f4937['touches'](_0x3905ac[_0x490440])&&!_0x22eb20[_0x3905ac[_0x490440]['id']]&&(_0x22eb20[_0x3905ac[_0x490440]['id']]=!![],ig['Entity']['checkPair'](_0x3f4937,_0x3905ac[_0x490440]));

}_0x3905ac['push'](_0x3f4937);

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
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['_$_']+_['$__']+'\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['$__']+_['___']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$__']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['$__']+_['___']+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$_$_']+(![]+'')[_['_$_']]+',\x5c'+_['$__']+_['___']+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x3ac4ce,_0x509e25,_0x134d02){
var _0x227584=_0x3ac4ce['canvas'];
_0x3ac4ce['clearRect'](0x0,0x0,_0x509e25,_0x134d02),_0x227584['style']['display']='none',_0x227584['offsetHeight'],_0x227584['style']['display']='inherit';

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
},'debugCL':function(_0x573dee){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x573dee)):(this['debug']['length']<0x32?this['debug']['push'](_0x573dee):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x573dee)),this['debugLine']++),console['log'](_0x573dee);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'callbackFromLogin':function(_0x54fcbe){
switch(_0x54fcbe['status']['code']){
case 0xc8:break;
case 0x194:break;
default:
}
},'callbackFromInitialization':function(_0x162b89){
MarketJSPlatformLoginAPI['initialize'](ig['game']['callbackFromLogin']);
switch(_0x162b89['status']['code']){
case 0xc8:break;
case 0x194:break;
default:
}
},'sendGameJsonInfo':function(){
var _0x1e58ba={
'name':ig['game']['playerName'],'email':ig['game']['playerEmail'],'slice_number':ig['game']['slice_number']
};
MarketJSJsonInfoAPI['setUserInfo'](_0x1e58ba,ig['game']['sessionId']);

},'callbackFromRewardList':function(_0x1db20b){
switch(_0x1db20b['status']['code']){
case 0xc8:var _0x3cf10a=_0x1db20b['data'];
console['log'](_0x3cf10a);
try{
ig['game']['setupGameReward'](_0x3cf10a);

}catch(_0x2cd014){

}break;
case 0x195:console['log']('Game\x20not\x20found');
break;
default:console['log'](_0x1db20b['status']['message']);

}
},'setupGameReward':function(_0x4ca5cf){
for(var _0x5970c3=0x0,_0x311246=_0x4ca5cf['length'];
_0x5970c3<_0x311246;
_0x5970c3++){
var _0x3c8029=_0x4ca5cf[_0x5970c3];
_WHEEL_DATA['push'](_0x3c8029),_WHEEL_DATA_KEY[_0x3c8029['code']]=_0x5970c3;

}for(var _0x5970c3=0x0;
_0x5970c3<_WHEEL_DATA['length'];
_0x5970c3++){
var _0x2693db=_WHEEL_DATA[_0x5970c3]['image'];
if(typeof _0x2693db=='string'&&_0x2693db['length']>0x0)var _0x1ac57b=new ig['image'](_0x2693db);

}_WHEEL_DATA_UPDATED=!![];

},'assignReward':function(_0x471e58){
switch(_0x471e58['status']['code']){
case 0xc8:_WHEEL_REWARD=_0x471e58['data'];
break;
default:_WHEEL_REWARD=![];
break;

}_WHEEL_REWARD_UPDATED=!![];

},'getRewardIndex':function(_0x88b4a){
if(_WHEEL_DATA_KEY[_0x88b4a])return _WHEEL_DATA_KEY[_0x88b4a];
else return 0x0;

}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x2d36a6=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x2d36a6,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x2d36a6,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_WHEEL_DATA=[],_WHEEL_DATA_UPDATED=![],_WHEEL_DATA_KEY={

},_WHEEL_REWARD=![],_WHEEL_REWARD_UPDATED=![],_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
