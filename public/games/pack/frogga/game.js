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
'Best':'BEST','Score':'SCORE','Settings':'SETTINGS','Shop':'SHOP','Select':'SELECT','Unlock':'UNLOCK','Paused':'PAUSED','GameOver':'GAME\x20OVER','TapToStart':'TAP\x20TO\x20START','ClickToMove':'Click\x20To\x20Move','TapToMove':'Tap\x20To\x20Move'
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
'Enabled':!0x0,'Link':'','NewWindow':!0x0
},'Gamecenter':{
'Enabled':!0x0
},'TapToStartAudioUnlock':{
'Enabled':!0x1
},'Versioning':{
'Version':'1.0.0','Build':'5','DisplayLog':!0x0,'DrawVersion':!0x0,'FontSize':'16px','FontFamily':'Arial','FillStyle':'#000000'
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
var _0x121b8c=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x510925=_0x121b8c['MobileAdInGamePreroll'],_0x13d86e=_0x510925+_0x121b8c['MobileAdInGamePreroll2'],_0x121b8c=_0x13d86e+_0x121b8c['MobileAdInGamePreroll3'],_0x147198=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x147198),_0x147198<=_0x510925?this['selectedOverlayName']='MobileAdInGamePreroll':_0x147198<=_0x13d86e?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x147198<=_0x121b8c&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x2e47fd){
var _0x10dd5f=_0x2e47fd,_0x5c6429=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x10dd5f+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x10dd5f--,0x0>_0x10dd5f&&(clearInterval(_0x5c6429),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x3b8059=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x4b0d4d=_0x3b8059['MobileAdInGameHeader'],_0x1c03e3=_0x4b0d4d+_0x3b8059['MobileAdInGameHeader2'],_0x3b8059=_0x1c03e3+_0x3b8059['MobileAdInGameHeader3'],_0x3f069e=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x3f069e),_0x3f069e<=_0x4b0d4d?this['selectedOverlayName']='MobileAdInGameHeader':_0x3f069e<=_0x1c03e3?this['selectedOverlayName']='MobileAdInGameHeader2':_0x3f069e<=_0x3b8059&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x331d39){
var _0x57b0ac=setInterval(function(){
_0x331d39--,0x0>_0x331d39&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x57b0ac));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x5f3fb4=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x2e97ae=_0x5f3fb4['MobileAdInGameFooter'],_0x441d90=_0x2e97ae+_0x5f3fb4['MobileAdInGameFooter2'],_0x5f3fb4=_0x441d90+_0x5f3fb4['MobileAdInGameFooter3'],_0x325aa3=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x325aa3),_0x325aa3<=_0x2e97ae?this['selectedOverlayName']='MobileAdInGameFooter':_0x325aa3<=_0x441d90?this['selectedOverlayName']='MobileAdInGameFooter2':_0x325aa3<=_0x5f3fb4&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x1b4238){
var _0x54e371=setInterval(function(){
_0x1b4238--,0x0>_0x1b4238&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x54e371));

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
var _0x45cedb=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x4b3ce2=_0x45cedb['MobileAdInGameEnd'],_0x3bf2e2=_0x4b3ce2+_0x45cedb['MobileAdInGameEnd2'],_0x45cedb=_0x3bf2e2+_0x45cedb['MobileAdInGameEnd3'],_0x186646=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x186646),_0x186646<=_0x4b3ce2?this['selectedOverlayName']='MobileAdInGameEnd':_0x186646<=_0x3bf2e2?this['selectedOverlayName']='MobileAdInGameEnd2':_0x186646<=_0x45cedb&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x194b30){
var _0x82a401=_0x194b30,_0x1bc81e=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x82a401+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x82a401--,0x0>_0x82a401&&(clearInterval(_0x1bc81e),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x2c8e81,_0x487a0b){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x2c8e81['document']?_0x487a0b(_0x2c8e81,!0x0):function(_0x1adcf2){
if(!_0x1adcf2['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x487a0b(_0x1adcf2);

}:_0x487a0b(_0x2c8e81);

}('undefined'!=typeof window?window:this,function(_0x4f2fe5,_0x1a3ff5){
function _0x32cf54(_0x1e93b0,_0x3a18ca){
_0x3a18ca=_0x3a18ca||_0xf51a59;
var _0x40fe9c=_0x3a18ca['createElement']('script');
_0x40fe9c['text']=_0x1e93b0,_0x3a18ca['head']['appendChild'](_0x40fe9c)['parentNode']['removeChild'](_0x40fe9c);

}function _0x48136b(_0x33b95f){
var _0x3082eb=!!_0x33b95f&&'length'in _0x33b95f&&_0x33b95f['length'],_0x22ca18=_0x233d50['type'](_0x33b95f);
return'function'!==_0x22ca18&&!_0x233d50['isWindow'](_0x33b95f)&&('array'===_0x22ca18||0x0===_0x3082eb||'number'==typeof _0x3082eb&&0x0<_0x3082eb&&_0x3082eb-0x1 in _0x33b95f);

}function _0x537bc8(_0x3dda7a,_0x2a0381){
return _0x3dda7a['nodeName']&&_0x3dda7a['nodeName']['toLowerCase']()===_0x2a0381['toLowerCase']();

}function _0x2a3c88(_0x424359,_0x4e471a,_0x226907){
return _0x233d50['isFunction'](_0x4e471a)?_0x233d50['grep'](_0x424359,function(_0x2d7534,_0x2124ff){
return!!_0x4e471a['call'](_0x2d7534,_0x2124ff,_0x2d7534)!==_0x226907;

}):_0x4e471a['nodeType']?_0x233d50['grep'](_0x424359,function(_0x4ec0bb){
return _0x4ec0bb===_0x4e471a!==_0x226907;

}):'string'!=typeof _0x4e471a?_0x233d50['grep'](_0x424359,function(_0x4d9e83){
return-0x1<_0x539992['call'](_0x4e471a,_0x4d9e83)!==_0x226907;

}):_0x58633f['test'](_0x4e471a)?_0x233d50['filter'](_0x4e471a,_0x424359,_0x226907):(_0x4e471a=_0x233d50['filter'](_0x4e471a,_0x424359),_0x233d50['grep'](_0x424359,function(_0x470a22){
return-0x1<_0x539992['call'](_0x4e471a,_0x470a22)!==_0x226907&&0x1===_0x470a22['nodeType'];

}));

}function _0x4219a2(_0x294f51,_0xce7b43){
for(;
(_0x294f51=_0x294f51[_0xce7b43])&&0x1!==_0x294f51['nodeType'];
);
return _0x294f51;

}function _0x46a855(_0x57c8fd){
return _0x57c8fd;

}function _0xa42185(_0x39d05b){
throw _0x39d05b;

}function _0x45bd19(_0x1c6756,_0x35119e,_0x44d626,_0x46b13e){
var _0x28ddbd;
try{
_0x1c6756&&_0x233d50['isFunction'](_0x28ddbd=_0x1c6756['promise'])?_0x28ddbd['call'](_0x1c6756)['done'](_0x35119e)['fail'](_0x44d626):_0x1c6756&&_0x233d50['isFunction'](_0x28ddbd=_0x1c6756['then'])?_0x28ddbd['call'](_0x1c6756,_0x35119e,_0x44d626):_0x35119e['apply'](void 0x0,[_0x1c6756]['slice'](_0x46b13e));

}catch(_0x5b71dd){
_0x44d626['apply'](void 0x0,[_0x5b71dd]);

}
}function _0x218139(){
_0xf51a59['removeEventListener']('DOMContentLoaded',_0x218139),_0x4f2fe5['removeEventListener']('load',_0x218139),_0x233d50['ready']();

}function _0x1b82e5(){
this['expando']=_0x233d50['expando']+_0x1b82e5['uid']++;

}function _0x730a34(_0x5e1b44,_0x3a2855,_0x2f9284){
var _0xb79dde;
if(void 0x0===_0x2f9284&&0x1===_0x5e1b44['nodeType']){
if(_0xb79dde='data-'+_0x3a2855['replace'](_0x3d11f2,'-$&')['toLowerCase'](),_0x2f9284=_0x5e1b44['getAttribute'](_0xb79dde),'string'==typeof _0x2f9284){
try{
_0x2f9284='true'===_0x2f9284||'false'!==_0x2f9284&&('null'===_0x2f9284?null:_0x2f9284===+_0x2f9284+''?+_0x2f9284:_0x24e666['test'](_0x2f9284)?JSON['parse'](_0x2f9284):_0x2f9284);

}catch(_0x17af9f){

}_0x226678['set'](_0x5e1b44,_0x3a2855,_0x2f9284);

}else _0x2f9284=void 0x0;

}return _0x2f9284;

}function _0x573d72(_0x3040ae,_0x47554a,_0x46d0b6,_0x25660c){
var _0x15d997,_0x2d1f0d=0x1,_0x4e8c04=0x14,_0x21e0d7=_0x25660c?function(){
return _0x25660c['cur']();

}:function(){
return _0x233d50['css'](_0x3040ae,_0x47554a,'');

},_0x13ab34=_0x21e0d7(),_0x31d437=_0x46d0b6&&_0x46d0b6[0x3]||(_0x233d50['cssNumber'][_0x47554a]?'':'px'),_0x2f9e79=(_0x233d50['cssNumber'][_0x47554a]||'px'!==_0x31d437&&+_0x13ab34)&&_0x2e9d3f['exec'](_0x233d50['css'](_0x3040ae,_0x47554a));
if(_0x2f9e79&&_0x2f9e79[0x3]!==_0x31d437){
_0x31d437=_0x31d437||_0x2f9e79[0x3],_0x46d0b6=_0x46d0b6||[],_0x2f9e79=+_0x13ab34||0x1;
do _0x2d1f0d=_0x2d1f0d||'.5',_0x2f9e79/=_0x2d1f0d,_0x233d50['style'](_0x3040ae,_0x47554a,_0x2f9e79+_0x31d437);
while(_0x2d1f0d!==(_0x2d1f0d=_0x21e0d7()/_0x13ab34)&&0x1!==_0x2d1f0d&&--_0x4e8c04);

}return _0x46d0b6&&(_0x2f9e79=+_0x2f9e79||+_0x13ab34||0x0,_0x15d997=_0x46d0b6[0x1]?_0x2f9e79+(_0x46d0b6[0x1]+0x1)*_0x46d0b6[0x2]:+_0x46d0b6[0x2],_0x25660c&&(_0x25660c['unit']=_0x31d437,_0x25660c['start']=_0x2f9e79,_0x25660c['end']=_0x15d997)),_0x15d997;

}function _0x5d7050(_0xc5f9ad,_0x31f156){
for(var _0x1b0ec0,_0x3aba89,_0x571a76=[],_0x503beb=0x0,_0x5376f2=_0xc5f9ad['length'];
_0x503beb<_0x5376f2;
_0x503beb++)if(_0x3aba89=_0xc5f9ad[_0x503beb],_0x3aba89['style']){
if(_0x1b0ec0=_0x3aba89['style']['display'],_0x31f156){
if('none'===_0x1b0ec0&&(_0x571a76[_0x503beb]=_0x5dbda3['get'](_0x3aba89,'display')||null,_0x571a76[_0x503beb]||(_0x3aba89['style']['display']='')),''===_0x3aba89['style']['display']&&_0x2055e6(_0x3aba89)){
_0x1b0ec0=_0x571a76;
var _0x2cd041=_0x503beb,_0x533616,_0x1a4847=void 0x0;
_0x533616=_0x3aba89['ownerDocument'];
var _0x1f0a05=_0x3aba89['nodeName'];
_0x533616=(_0x3aba89=_0x1301de[_0x1f0a05])?_0x3aba89:(_0x1a4847=_0x533616['body']['appendChild'](_0x533616['createElement'](_0x1f0a05)),_0x3aba89=_0x233d50['css'](_0x1a4847,'display'),_0x1a4847['parentNode']['removeChild'](_0x1a4847),'none'===_0x3aba89&&(_0x3aba89='block'),_0x1301de[_0x1f0a05]=_0x3aba89,_0x3aba89),_0x1b0ec0[_0x2cd041]=_0x533616;

}
}else'none'!==_0x1b0ec0&&(_0x571a76[_0x503beb]='none',_0x5dbda3['set'](_0x3aba89,'display',_0x1b0ec0));

}for(_0x503beb=0x0;
_0x503beb<_0x5376f2;
_0x503beb++)null!=_0x571a76[_0x503beb]&&(_0xc5f9ad[_0x503beb]['style']['display']=_0x571a76[_0x503beb]);
return _0xc5f9ad;

}function _0x5f5afb(_0x11e065,_0x22ce10){
var _0x3e34bb;
return _0x3e34bb='undefined'!=typeof _0x11e065['getElementsByTagName']?_0x11e065['getElementsByTagName'](_0x22ce10||'*'):'undefined'!=typeof _0x11e065['querySelectorAll']?_0x11e065['querySelectorAll'](_0x22ce10||'*'):[],void 0x0===_0x22ce10||_0x22ce10&&_0x537bc8(_0x11e065,_0x22ce10)?_0x233d50['merge']([_0x11e065],_0x3e34bb):_0x3e34bb;

}function _0x73658b(_0x46cb87,_0x3356d4){
for(var _0x4ae10e=0x0,_0x7d6cde=_0x46cb87['length'];
_0x4ae10e<_0x7d6cde;
_0x4ae10e++)_0x5dbda3['set'](_0x46cb87[_0x4ae10e],'globalEval',!_0x3356d4||_0x5dbda3['get'](_0x3356d4[_0x4ae10e],'globalEval'));

}function _0x207a84(_0x1174e2,_0x3cf6dc,_0x3a63de,_0x450fe0,_0x896204){
for(var _0x161038,_0x23dc6d,_0x31deff,_0x1b7438,_0x28e1a7=_0x3cf6dc['createDocumentFragment'](),_0x13c57b=[],_0x151a32=0x0,_0x41793a=_0x1174e2['length'];
_0x151a32<_0x41793a;
_0x151a32++)if(_0x161038=_0x1174e2[_0x151a32],_0x161038||0x0===_0x161038){
if('object'===_0x233d50['type'](_0x161038))_0x233d50['merge'](_0x13c57b,_0x161038['nodeType']?[_0x161038]:_0x161038);
else{
if(_0x5b8692['test'](_0x161038)){
_0x23dc6d=_0x23dc6d||_0x28e1a7['appendChild'](_0x3cf6dc['createElement']('div')),_0x31deff=(_0x5d1b3f['exec'](_0x161038)||['',''])[0x1]['toLowerCase'](),_0x31deff=_0x202e79[_0x31deff]||_0x202e79['_default'],_0x23dc6d['innerHTML']=_0x31deff[0x1]+_0x233d50['htmlPrefilter'](_0x161038)+_0x31deff[0x2];
for(_0x31deff=_0x31deff[0x0];
_0x31deff--;
)_0x23dc6d=_0x23dc6d['lastChild'];
_0x233d50['merge'](_0x13c57b,_0x23dc6d['childNodes']),_0x23dc6d=_0x28e1a7['firstChild'],_0x23dc6d['textContent']='';

}else _0x13c57b['push'](_0x3cf6dc['createTextNode'](_0x161038));

}
}_0x28e1a7['textContent']='';
for(_0x151a32=0x0;
_0x161038=_0x13c57b[_0x151a32++];
)if(_0x450fe0&&-0x1<_0x233d50['inArray'](_0x161038,_0x450fe0))_0x896204&&_0x896204['push'](_0x161038);
else{
if(_0x1b7438=_0x233d50['contains'](_0x161038['ownerDocument'],_0x161038),_0x23dc6d=_0x5f5afb(_0x28e1a7['appendChild'](_0x161038),'script'),_0x1b7438&&_0x73658b(_0x23dc6d),_0x3a63de){
for(_0x31deff=0x0;
_0x161038=_0x23dc6d[_0x31deff++];
)_0x3e6aa4['test'](_0x161038['type']||'')&&_0x3a63de['push'](_0x161038);

}
}return _0x28e1a7;

}function _0x1088b4(){
return!0x0;

}function _0x2c5641(){
return!0x1;

}function _0x54ede7(){
try{
return _0xf51a59['activeElement'];

}catch(_0x5ecf4e){

}
}function _0x3f8fc7(_0x355c38,_0x1d19d0,_0x4295bd,_0x699fa,_0x12e52e,_0x20ffbd){
var _0x18071a,_0x2cb6e3;
if('object'==typeof _0x1d19d0){
'string'!=typeof _0x4295bd&&(_0x699fa=_0x699fa||_0x4295bd,_0x4295bd=void 0x0);
for(_0x2cb6e3 in _0x1d19d0)_0x3f8fc7(_0x355c38,_0x2cb6e3,_0x4295bd,_0x699fa,_0x1d19d0[_0x2cb6e3],_0x20ffbd);
return _0x355c38;

}if(null==_0x699fa&&null==_0x12e52e?(_0x12e52e=_0x4295bd,_0x699fa=_0x4295bd=void 0x0):null==_0x12e52e&&('string'==typeof _0x4295bd?(_0x12e52e=_0x699fa,_0x699fa=void 0x0):(_0x12e52e=_0x699fa,_0x699fa=_0x4295bd,_0x4295bd=void 0x0)),!0x1===_0x12e52e)_0x12e52e=_0x2c5641;
else{
if(!_0x12e52e)return _0x355c38;

}return 0x1===_0x20ffbd&&(_0x18071a=_0x12e52e,_0x12e52e=function(_0x4278f6){
return _0x233d50()['off'](_0x4278f6),_0x18071a['apply'](this,arguments);

},_0x12e52e['guid']=_0x18071a['guid']||(_0x18071a['guid']=_0x233d50['guid']++)),_0x355c38['each'](function(){
_0x233d50['event']['add'](this,_0x1d19d0,_0x12e52e,_0x699fa,_0x4295bd);

});

}function _0x2e14ce(_0x368676,_0x3263b1){
return _0x537bc8(_0x368676,'table')&&_0x537bc8(0xb!==_0x3263b1['nodeType']?_0x3263b1:_0x3263b1['firstChild'],'tr')?_0x233d50('>tbody',_0x368676)[0x0]||_0x368676:_0x368676;

}function _0x45d8da(_0x58a2ae){
return _0x58a2ae['type']=(null!==_0x58a2ae['getAttribute']('type'))+'/'+_0x58a2ae['type'],_0x58a2ae;

}function _0x5c3b3f(_0x56cde6){
var _0x380ec9=_0x381097['exec'](_0x56cde6['type']);
return _0x380ec9?_0x56cde6['type']=_0x380ec9[0x1]:_0x56cde6['removeAttribute']('type'),_0x56cde6;

}function _0x5beb43(_0x46c1f2,_0x52f9a7){
var _0x15c3a3,_0x4d3611,_0x17c772,_0x3c6c48,_0x3197ef,_0x3d07ee;
if(0x1===_0x52f9a7['nodeType']){
if(_0x5dbda3['hasData'](_0x46c1f2)&&(_0x15c3a3=_0x5dbda3['access'](_0x46c1f2),_0x4d3611=_0x5dbda3['set'](_0x52f9a7,_0x15c3a3),_0x3d07ee=_0x15c3a3['events']))for(_0x17c772 in(delete _0x4d3611['handle'],_0x4d3611['events']={

},_0x3d07ee)){
_0x15c3a3=0x0;
for(_0x4d3611=_0x3d07ee[_0x17c772]['length'];
_0x15c3a3<_0x4d3611;
_0x15c3a3++)_0x233d50['event']['add'](_0x52f9a7,_0x17c772,_0x3d07ee[_0x17c772][_0x15c3a3]);

}_0x226678['hasData'](_0x46c1f2)&&(_0x3c6c48=_0x226678['access'](_0x46c1f2),_0x3197ef=_0x233d50['extend']({

},_0x3c6c48),_0x226678['set'](_0x52f9a7,_0x3197ef));

}
}function _0x4c3d9c(_0x286d8d,_0x3add5b,_0x42f8c5,_0x4adb2a){
_0x3add5b=_0x5321fc['apply']([],_0x3add5b);
var _0x2ead3c,_0x399a85,_0x118421,_0x3c24da,_0x26bab0=0x0,_0x57b5a7=_0x286d8d['length'],_0x3a942c=_0x57b5a7-0x1,_0x15ca00=_0x3add5b[0x0],_0x58c93c=_0x233d50['isFunction'](_0x15ca00);
if(_0x58c93c||0x1<_0x57b5a7&&'string'==typeof _0x15ca00&&!_0x8ab670['checkClone']&&_0x37d159['test'](_0x15ca00))return _0x286d8d['each'](function(_0x3689b7){
var _0x21958e=_0x286d8d['eq'](_0x3689b7);
_0x58c93c&&(_0x3add5b[0x0]=_0x15ca00['call'](this,_0x3689b7,_0x21958e['html']())),_0x4c3d9c(_0x21958e,_0x3add5b,_0x42f8c5,_0x4adb2a);

});
if(_0x57b5a7&&(_0x2ead3c=_0x207a84(_0x3add5b,_0x286d8d[0x0]['ownerDocument'],!0x1,_0x286d8d,_0x4adb2a),_0x399a85=_0x2ead3c['firstChild'],0x1===_0x2ead3c['childNodes']['length']&&(_0x2ead3c=_0x399a85),_0x399a85||_0x4adb2a)){
_0x399a85=_0x233d50['map'](_0x5f5afb(_0x2ead3c,'script'),_0x45d8da);
for(_0x118421=_0x399a85['length'];
_0x26bab0<_0x57b5a7;
_0x26bab0++)_0x3c24da=_0x2ead3c,_0x26bab0!==_0x3a942c&&(_0x3c24da=_0x233d50['clone'](_0x3c24da,!0x0,!0x0),_0x118421&&_0x233d50['merge'](_0x399a85,_0x5f5afb(_0x3c24da,'script'))),_0x42f8c5['call'](_0x286d8d[_0x26bab0],_0x3c24da,_0x26bab0);
if(_0x118421){
_0x2ead3c=_0x399a85[_0x399a85['length']-0x1]['ownerDocument'],_0x233d50['map'](_0x399a85,_0x5c3b3f);
for(_0x26bab0=0x0;
_0x26bab0<_0x118421;
_0x26bab0++)_0x3c24da=_0x399a85[_0x26bab0],_0x3e6aa4['test'](_0x3c24da['type']||'')&&!_0x5dbda3['access'](_0x3c24da,'globalEval')&&_0x233d50['contains'](_0x2ead3c,_0x3c24da)&&(_0x3c24da['src']?_0x233d50['_evalUrl']&&_0x233d50['_evalUrl'](_0x3c24da['src']):_0x32cf54(_0x3c24da['textContent']['replace'](_0xc48ca6,''),_0x2ead3c));

}
}return _0x286d8d;

}function _0x4ca151(_0xfbde59,_0x205105,_0x3a17b7){
for(var _0xbaa752=_0x205105?_0x233d50['filter'](_0x205105,_0xfbde59):_0xfbde59,_0x1e12e0=0x0;
null!=(_0x205105=_0xbaa752[_0x1e12e0]);
_0x1e12e0++)_0x3a17b7||0x1!==_0x205105['nodeType']||_0x233d50['cleanData'](_0x5f5afb(_0x205105)),_0x205105['parentNode']&&(_0x3a17b7&&_0x233d50['contains'](_0x205105['ownerDocument'],_0x205105)&&_0x73658b(_0x5f5afb(_0x205105,'script')),_0x205105['parentNode']['removeChild'](_0x205105));
return _0xfbde59;

}function _0xdd6d32(_0x585eba,_0x44818b,_0x57561a){
var _0x184e2e,_0x2fb816,_0x3ef3c5,_0x52ecce,_0x3ccc37=_0x585eba['style'];
return _0x57561a=_0x57561a||_0x127583(_0x585eba),_0x57561a&&(_0x52ecce=_0x57561a['getPropertyValue'](_0x44818b)||_0x57561a[_0x44818b],''!==_0x52ecce||_0x233d50['contains'](_0x585eba['ownerDocument'],_0x585eba)||(_0x52ecce=_0x233d50['style'](_0x585eba,_0x44818b)),!_0x8ab670['pixelMarginRight']()&&_0x134bda['test'](_0x52ecce)&&_0x2f1dd8['test'](_0x44818b)&&(_0x184e2e=_0x3ccc37['width'],_0x2fb816=_0x3ccc37['minWidth'],_0x3ef3c5=_0x3ccc37['maxWidth'],_0x3ccc37['minWidth']=_0x3ccc37['maxWidth']=_0x3ccc37['width']=_0x52ecce,_0x52ecce=_0x57561a['width'],_0x3ccc37['width']=_0x184e2e,_0x3ccc37['minWidth']=_0x2fb816,_0x3ccc37['maxWidth']=_0x3ef3c5)),void 0x0!==_0x52ecce?_0x52ecce+'':_0x52ecce;

}function _0x5e3f4b(_0x103683,_0x25e047){
return{
'get':function(){
return _0x103683()?void delete this['get']:(this['get']=_0x25e047)['apply'](this,arguments);

}
};

}function _0x3da973(_0x43e31d){
var _0x48f230=_0x233d50['cssProps'][_0x43e31d];
if(!_0x48f230){
var _0x48f230=_0x233d50['cssProps'],_0x4219fe;
_0x5c07be:if(_0x4219fe=_0x43e31d,!(_0x4219fe in _0x3b5a41)){
for(var _0x154123=_0x4219fe[0x0]['toUpperCase']()+_0x4219fe['slice'](0x1),_0x2cdb7a=_0x2a2c87['length'];
_0x2cdb7a--;
)if(_0x4219fe=_0x2a2c87[_0x2cdb7a]+_0x154123,_0x4219fe in _0x3b5a41)break _0x5c07be;
_0x4219fe=void 0x0;

}_0x48f230=_0x48f230[_0x43e31d]=_0x4219fe||_0x43e31d;

}return _0x48f230;

}function _0xc8fb5e(_0x2a6193,_0x466f84,_0x41fab7){
return(_0x2a6193=_0x2e9d3f['exec'](_0x466f84))?Math['max'](0x0,_0x2a6193[0x2]-(_0x41fab7||0x0))+(_0x2a6193[0x3]||'px'):_0x466f84;

}function _0x27d9b6(_0x47e664,_0x3fd36,_0x4e7614,_0x4fdb19,_0x4ee7c5){
var _0x43489a=0x0;
for(_0x3fd36=_0x4e7614===(_0x4fdb19?'border':'content')?0x4:'width'===_0x3fd36?0x1:0x0;
0x4>_0x3fd36;
_0x3fd36+=0x2)'margin'===_0x4e7614&&(_0x43489a+=_0x233d50['css'](_0x47e664,_0x4e7614+_0x46d5b6[_0x3fd36],!0x0,_0x4ee7c5)),_0x4fdb19?('content'===_0x4e7614&&(_0x43489a-=_0x233d50['css'](_0x47e664,'padding'+_0x46d5b6[_0x3fd36],!0x0,_0x4ee7c5)),'margin'!==_0x4e7614&&(_0x43489a-=_0x233d50['css'](_0x47e664,'border'+_0x46d5b6[_0x3fd36]+'Width',!0x0,_0x4ee7c5))):(_0x43489a+=_0x233d50['css'](_0x47e664,'padding'+_0x46d5b6[_0x3fd36],!0x0,_0x4ee7c5),'padding'!==_0x4e7614&&(_0x43489a+=_0x233d50['css'](_0x47e664,'border'+_0x46d5b6[_0x3fd36]+'Width',!0x0,_0x4ee7c5)));
return _0x43489a;

}function _0x5eef45(_0x3d809b,_0x4a2ffe,_0x22a299){
var _0x7179ac,_0x59aade=_0x127583(_0x3d809b),_0x125c0a=_0xdd6d32(_0x3d809b,_0x4a2ffe,_0x59aade),_0x3ef8b0='border-box'===_0x233d50['css'](_0x3d809b,'boxSizing',!0x1,_0x59aade);
return _0x134bda['test'](_0x125c0a)?_0x125c0a:(_0x7179ac=_0x3ef8b0&&(_0x8ab670['boxSizingReliable']()||_0x125c0a===_0x3d809b['style'][_0x4a2ffe]),'auto'===_0x125c0a&&(_0x125c0a=_0x3d809b['offset'+_0x4a2ffe[0x0]['toUpperCase']()+_0x4a2ffe['slice'](0x1)]),_0x125c0a=parseFloat(_0x125c0a)||0x0,_0x125c0a+_0x27d9b6(_0x3d809b,_0x4a2ffe,_0x22a299||(_0x3ef8b0?'border':'content'),_0x7179ac,_0x59aade)+'px');

}function _0x22bdc8(_0x4b7588,_0x484469,_0x5d9ac6,_0x54d1c5,_0x260f19){
return new _0x22bdc8['prototype']['init'](_0x4b7588,_0x484469,_0x5d9ac6,_0x54d1c5,_0x260f19);

}function _0x42a3d8(){
_0x456318&&(!0x1===_0xf51a59['hidden']&&_0x4f2fe5['requestAnimationFrame']?_0x4f2fe5['requestAnimationFrame'](_0x42a3d8):_0x4f2fe5['setTimeout'](_0x42a3d8,_0x233d50['fx']['interval']),_0x233d50['fx']['tick']());

}function _0x56a87c(){
return _0x4f2fe5['setTimeout'](function(){
_0x4ecff6=void 0x0;

}),_0x4ecff6=_0x233d50['now']();

}function _0x3b2420(_0x22fe21,_0x29e635){
var _0x177afb,_0x3dc894=0x0,_0x304271={
'height':_0x22fe21
};
for(_0x29e635=_0x29e635?0x1:0x0;
0x4>_0x3dc894;
_0x3dc894+=0x2-_0x29e635)_0x177afb=_0x46d5b6[_0x3dc894],_0x304271['margin'+_0x177afb]=_0x304271['padding'+_0x177afb]=_0x22fe21;
return _0x29e635&&(_0x304271['opacity']=_0x304271['width']=_0x22fe21),_0x304271;

}function _0x1ab72f(_0x30ab6d,_0x287989,_0x25fc4f){
for(var _0x5c42c2,_0x4c27a9=(_0x3e6e5f['tweeners'][_0x287989]||[])['concat'](_0x3e6e5f['tweeners']['*']),_0x1444d1=0x0,_0x4e6d51=_0x4c27a9['length'];
_0x1444d1<_0x4e6d51;
_0x1444d1++)if(_0x5c42c2=_0x4c27a9[_0x1444d1]['call'](_0x25fc4f,_0x287989,_0x30ab6d))return _0x5c42c2;

}function _0x3e6e5f(_0x48a142,_0x1ed57a,_0x1c1a6d){
var _0x52996c,_0x482faf,_0x239571=0x0,_0x5cc7c3=_0x3e6e5f['prefilters']['length'],_0x455b59=_0x233d50['Deferred']()['always'](function(){
delete _0x29582b['elem'];

}),_0x29582b=function(){
if(_0x482faf)return!0x1;
for(var _0x5f43fe=_0x4ecff6||_0x56a87c(),_0x5f43fe=Math['max'](0x0,_0xae6669['startTime']+_0xae6669['duration']-_0x5f43fe),_0x542ffe=0x1-(_0x5f43fe/_0xae6669['duration']||0x0),_0x5c7248=0x0,_0x35d918=_0xae6669['tweens']['length'];
_0x5c7248<_0x35d918;
_0x5c7248++)_0xae6669['tweens'][_0x5c7248]['run'](_0x542ffe);
return _0x455b59['notifyWith'](_0x48a142,[_0xae6669,_0x542ffe,_0x5f43fe]),0x1>_0x542ffe&&_0x35d918?_0x5f43fe:(_0x35d918||_0x455b59['notifyWith'](_0x48a142,[_0xae6669,0x1,0x0]),_0x455b59['resolveWith'](_0x48a142,[_0xae6669]),!0x1);

},_0xae6669=_0x455b59['promise']({
'elem':_0x48a142,'props':_0x233d50['extend']({

},_0x1ed57a),'opts':_0x233d50['extend'](!0x0,{
'specialEasing':{

},'easing':_0x233d50['easing']['_default']
},_0x1c1a6d),'originalProperties':_0x1ed57a,'originalOptions':_0x1c1a6d,'startTime':_0x4ecff6||_0x56a87c(),'duration':_0x1c1a6d['duration'],'tweens':[],'createTween':function(_0x34df24,_0x1987d0){
var _0x5d8570=_0x233d50['Tween'](_0x48a142,_0xae6669['opts'],_0x34df24,_0x1987d0,_0xae6669['opts']['specialEasing'][_0x34df24]||_0xae6669['opts']['easing']);
return _0xae6669['tweens']['push'](_0x5d8570),_0x5d8570;

},'stop':function(_0x5a5826){
var _0x1703c0=0x0,_0x474562=_0x5a5826?_0xae6669['tweens']['length']:0x0;
if(_0x482faf)return this;
for(_0x482faf=!0x0;
_0x1703c0<_0x474562;
_0x1703c0++)_0xae6669['tweens'][_0x1703c0]['run'](0x1);
return _0x5a5826?(_0x455b59['notifyWith'](_0x48a142,[_0xae6669,0x1,0x0]),_0x455b59['resolveWith'](_0x48a142,[_0xae6669,_0x5a5826])):_0x455b59['rejectWith'](_0x48a142,[_0xae6669,_0x5a5826]),this;

}
});
_0x1ed57a=_0xae6669['props'],_0x1c1a6d=_0xae6669['opts']['specialEasing'];
var _0x1e4430,_0x15d99d,_0x7b4e2c,_0x9a9d41;
for(_0x52996c in _0x1ed57a)if(_0x1e4430=_0x233d50['camelCase'](_0x52996c),_0x15d99d=_0x1c1a6d[_0x1e4430],_0x7b4e2c=_0x1ed57a[_0x52996c],Array['isArray'](_0x7b4e2c)&&(_0x15d99d=_0x7b4e2c[0x1],_0x7b4e2c=_0x1ed57a[_0x52996c]=_0x7b4e2c[0x0]),_0x52996c!==_0x1e4430&&(_0x1ed57a[_0x1e4430]=_0x7b4e2c,delete _0x1ed57a[_0x52996c]),_0x9a9d41=_0x233d50['cssHooks'][_0x1e4430],_0x9a9d41&&'expand'in _0x9a9d41){
for(_0x52996c in(_0x7b4e2c=_0x9a9d41['expand'](_0x7b4e2c),delete _0x1ed57a[_0x1e4430],_0x7b4e2c))_0x52996c in _0x1ed57a||(_0x1ed57a[_0x52996c]=_0x7b4e2c[_0x52996c],_0x1c1a6d[_0x52996c]=_0x15d99d);

}else _0x1c1a6d[_0x1e4430]=_0x15d99d;
for(;
_0x239571<_0x5cc7c3;
_0x239571++)if(_0x52996c=_0x3e6e5f['prefilters'][_0x239571]['call'](_0xae6669,_0x48a142,_0x1ed57a,_0xae6669['opts']))return _0x233d50['isFunction'](_0x52996c['stop'])&&(_0x233d50['_queueHooks'](_0xae6669['elem'],_0xae6669['opts']['queue'])['stop']=_0x233d50['proxy'](_0x52996c['stop'],_0x52996c)),_0x52996c;
return _0x233d50['map'](_0x1ed57a,_0x1ab72f,_0xae6669),_0x233d50['isFunction'](_0xae6669['opts']['start'])&&_0xae6669['opts']['start']['call'](_0x48a142,_0xae6669),_0xae6669['progress'](_0xae6669['opts']['progress'])['done'](_0xae6669['opts']['done'],_0xae6669['opts']['complete'])['fail'](_0xae6669['opts']['fail'])['always'](_0xae6669['opts']['always']),_0x233d50['fx']['timer'](_0x233d50['extend'](_0x29582b,{
'elem':_0x48a142,'anim':_0xae6669,'queue':_0xae6669['opts']['queue']
})),_0xae6669;

}function _0xf7ad6d(_0x44367c){
return(_0x44367c['match'](_0x3e2b7c)||[])['join']('\x20');

}function _0x1f5331(_0x482b06){
return _0x482b06['getAttribute']&&_0x482b06['getAttribute']('class')||'';

}function _0x18d744(_0x361fec,_0x335d3e,_0x2fddbc,_0x55c8ae){
var _0x411890;
if(Array['isArray'](_0x335d3e))_0x233d50['each'](_0x335d3e,function(_0x438633,_0x42079a){
_0x2fddbc||_0x4b4c56['test'](_0x361fec)?_0x55c8ae(_0x361fec,_0x42079a):_0x18d744(_0x361fec+'['+('object'==typeof _0x42079a&&null!=_0x42079a?_0x438633:'')+']',_0x42079a,_0x2fddbc,_0x55c8ae);

});
else{
if(_0x2fddbc||'object'!==_0x233d50['type'](_0x335d3e))_0x55c8ae(_0x361fec,_0x335d3e);
else{
for(_0x411890 in _0x335d3e)_0x18d744(_0x361fec+'['+_0x411890+']',_0x335d3e[_0x411890],_0x2fddbc,_0x55c8ae);

}
}
}function _0x5c8f72(_0x30a077){
return function(_0x59c9ec,_0x34fca9){
'string'!=typeof _0x59c9ec&&(_0x34fca9=_0x59c9ec,_0x59c9ec='*');
var _0x4c42c3,_0xa7d540=0x0,_0x24f4b2=_0x59c9ec['toLowerCase']()['match'](_0x3e2b7c)||[];
if(_0x233d50['isFunction'](_0x34fca9)){
for(;
_0x4c42c3=_0x24f4b2[_0xa7d540++];
)'+'===_0x4c42c3[0x0]?(_0x4c42c3=_0x4c42c3['slice'](0x1)||'*',(_0x30a077[_0x4c42c3]=_0x30a077[_0x4c42c3]||[])['unshift'](_0x34fca9)):(_0x30a077[_0x4c42c3]=_0x30a077[_0x4c42c3]||[])['push'](_0x34fca9);

}
};

}function _0x1135ea(_0x173ae8,_0x2a10a5,_0x11c559,_0x535269){
function _0x231fb0(_0x1f2aea){
var _0x373716;
return _0x39e44a[_0x1f2aea]=!0x0,_0x233d50['each'](_0x173ae8[_0x1f2aea]||[],function(_0x3d18ff,_0x4fdd48){
var _0x57ff4d=_0x4fdd48(_0x2a10a5,_0x11c559,_0x535269);
return'string'!=typeof _0x57ff4d||_0x582ac1||_0x39e44a[_0x57ff4d]?_0x582ac1?!(_0x373716=_0x57ff4d):void 0x0:(_0x2a10a5['dataTypes']['unshift'](_0x57ff4d),_0x231fb0(_0x57ff4d),!0x1);

}),_0x373716;

}var _0x39e44a={

},_0x582ac1=_0x173ae8===_0xab39cb;
return _0x231fb0(_0x2a10a5['dataTypes'][0x0])||!_0x39e44a['*']&&_0x231fb0('*');

}function _0x4624d5(_0x119c9d,_0x43882c){
var _0x5a2b1d,_0x20280b,_0x33d0b4=_0x233d50['ajaxSettings']['flatOptions']||{

};
for(_0x5a2b1d in _0x43882c)void 0x0!==_0x43882c[_0x5a2b1d]&&((_0x33d0b4[_0x5a2b1d]?_0x119c9d:_0x20280b||(_0x20280b={

}))[_0x5a2b1d]=_0x43882c[_0x5a2b1d]);
return _0x20280b&&_0x233d50['extend'](!0x0,_0x119c9d,_0x20280b),_0x119c9d;

}var _0x223c3d=[],_0xf51a59=_0x4f2fe5['document'],_0x156243=Object['getPrototypeOf'],_0x12f3a8=_0x223c3d['slice'],_0x5321fc=_0x223c3d['concat'],_0x4310ba=_0x223c3d['push'],_0x539992=_0x223c3d['indexOf'],_0x2327bd={

},_0x50fa74=_0x2327bd['toString'],_0x49f6c4=_0x2327bd['hasOwnProperty'],_0x149f3e=_0x49f6c4['toString'],_0x1c4ccd=_0x149f3e['call'](Object),_0x8ab670={

},_0x233d50=function(_0x52db13,_0x3c2f82){
return new _0x233d50['fn']['init'](_0x52db13,_0x3c2f82);

},_0xf968cc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x5a0819=/^-ms-/,_0x6c8829=/-([a-z])/g,_0x29493d=function(_0xdc0fd7,_0x4ade18){
return _0x4ade18['toUpperCase']();

};
_0x233d50['fn']=_0x233d50['prototype']={
'jquery':'3.2.1','constructor':_0x233d50,'length':0x0,'toArray':function(){
return _0x12f3a8['call'](this);

},'get':function(_0x325c01){
return null==_0x325c01?_0x12f3a8['call'](this):0x0>_0x325c01?this[_0x325c01+this['length']]:this[_0x325c01];

},'pushStack':function(_0x567cd1){
return _0x567cd1=_0x233d50['merge'](this['constructor'](),_0x567cd1),(_0x567cd1['prevObject']=this,_0x567cd1);

},'each':function(_0x3e6390){
return _0x233d50['each'](this,_0x3e6390);

},'map':function(_0x250831){
return this['pushStack'](_0x233d50['map'](this,function(_0x422b3b,_0x1cb7d0){
return _0x250831['call'](_0x422b3b,_0x1cb7d0,_0x422b3b);

}));

},'slice':function(){
return this['pushStack'](_0x12f3a8['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x5c68c6){
var _0x35029c=this['length'];
return _0x5c68c6=+_0x5c68c6+(0x0>_0x5c68c6?_0x35029c:0x0),this['pushStack'](0x0<=_0x5c68c6&&_0x5c68c6<_0x35029c?[this[_0x5c68c6]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x4310ba,'sort':_0x223c3d['sort'],'splice':_0x223c3d['splice']
},_0x233d50['extend']=_0x233d50['fn']['extend']=function(){
var _0x38c7ae,_0x3f948a,_0x2cb0eb,_0x59243d,_0x360d55,_0x4f2695,_0x178cac=arguments[0x0]||{

},_0x5c7442=0x1,_0xd4b62b=arguments['length'],_0x541d68=!0x1;
'boolean'==typeof _0x178cac&&(_0x541d68=_0x178cac,_0x178cac=arguments[_0x5c7442]||{

},_0x5c7442++),'object'==typeof _0x178cac||_0x233d50['isFunction'](_0x178cac)||(_0x178cac={

});
for(_0x5c7442===_0xd4b62b&&(_0x178cac=this,_0x5c7442--);
_0x5c7442<_0xd4b62b;
_0x5c7442++)if(null!=(_0x38c7ae=arguments[_0x5c7442])){
for(_0x3f948a in _0x38c7ae)_0x2cb0eb=_0x178cac[_0x3f948a],_0x59243d=_0x38c7ae[_0x3f948a],_0x178cac!==_0x59243d&&(_0x541d68&&_0x59243d&&(_0x233d50['isPlainObject'](_0x59243d)||(_0x360d55=Array['isArray'](_0x59243d)))?(_0x360d55?(_0x360d55=!0x1,_0x4f2695=_0x2cb0eb&&Array['isArray'](_0x2cb0eb)?_0x2cb0eb:[]):_0x4f2695=_0x2cb0eb&&_0x233d50['isPlainObject'](_0x2cb0eb)?_0x2cb0eb:{

},_0x178cac[_0x3f948a]=_0x233d50['extend'](_0x541d68,_0x4f2695,_0x59243d)):void 0x0!==_0x59243d&&(_0x178cac[_0x3f948a]=_0x59243d));

}return _0x178cac;

},_0x233d50['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x5bf906){
throw Error(_0x5bf906);

},'noop':function(){

},'isFunction':function(_0x3378ad){
return'function'===_0x233d50['type'](_0x3378ad);

},'isWindow':function(_0x2df36e){
return null!=_0x2df36e&&_0x2df36e===_0x2df36e['window'];

},'isNumeric':function(_0x15cbef){
var _0x474d0b=_0x233d50['type'](_0x15cbef);
return('number'===_0x474d0b||'string'===_0x474d0b)&&!isNaN(_0x15cbef-parseFloat(_0x15cbef));

},'isPlainObject':function(_0xc16de6){
var _0x13ddaf,_0x343db8;
return!(!_0xc16de6||'[object\x20Object]'!==_0x50fa74['call'](_0xc16de6))&&(!(_0x13ddaf=_0x156243(_0xc16de6))||(_0x343db8=_0x49f6c4['call'](_0x13ddaf,'constructor')&&_0x13ddaf['constructor'],'function'==typeof _0x343db8&&_0x149f3e['call'](_0x343db8)===_0x1c4ccd));

},'isEmptyObject':function(_0x266d4c){
for(var _0x213191 in _0x266d4c)return!0x1;
return!0x0;

},'type':function(_0xfdf0dc){
return null==_0xfdf0dc?_0xfdf0dc+'':'object'==typeof _0xfdf0dc||'function'==typeof _0xfdf0dc?_0x2327bd[_0x50fa74['call'](_0xfdf0dc)]||'object':typeof _0xfdf0dc;

},'globalEval':function(_0x543acd){
_0x32cf54(_0x543acd);

},'camelCase':function(_0x59277a){
return _0x59277a['replace'](_0x5a0819,'ms-')['replace'](_0x6c8829,_0x29493d);

},'each':function(_0x50606e,_0x245493){
var _0x567ed7,_0x3ec86a=0x0;
if(_0x48136b(_0x50606e)){
for(_0x567ed7=_0x50606e['length'];
_0x3ec86a<_0x567ed7&&!0x1!==_0x245493['call'](_0x50606e[_0x3ec86a],_0x3ec86a,_0x50606e[_0x3ec86a]);
_0x3ec86a++);

}else{
for(_0x3ec86a in _0x50606e)if(!0x1===_0x245493['call'](_0x50606e[_0x3ec86a],_0x3ec86a,_0x50606e[_0x3ec86a]))break;

}return _0x50606e;

},'trim':function(_0x27e34d){
return null==_0x27e34d?'':(_0x27e34d+'')['replace'](_0xf968cc,'');

},'makeArray':function(_0x2cea5a,_0x39bc67){
var _0x2272d5=_0x39bc67||[];
return null!=_0x2cea5a&&(_0x48136b(Object(_0x2cea5a))?_0x233d50['merge'](_0x2272d5,'string'==typeof _0x2cea5a?[_0x2cea5a]:_0x2cea5a):_0x4310ba['call'](_0x2272d5,_0x2cea5a)),_0x2272d5;

},'inArray':function(_0xe68400,_0x140a33,_0x5d347b){
return null==_0x140a33?-0x1:_0x539992['call'](_0x140a33,_0xe68400,_0x5d347b);

},'merge':function(_0x2e3565,_0x480c9c){
for(var _0x3b6900=+_0x480c9c['length'],_0x414314=0x0,_0x46bf97=_0x2e3565['length'];
_0x414314<_0x3b6900;
_0x414314++)_0x2e3565[_0x46bf97++]=_0x480c9c[_0x414314];
return _0x2e3565['length']=_0x46bf97,_0x2e3565;

},'grep':function(_0x2cf796,_0x39fb58,_0x1b204f){
for(var _0x270d38=[],_0x41aa6b=0x0,_0x1aa8d4=_0x2cf796['length'],_0x1c4812=!_0x1b204f;
_0x41aa6b<_0x1aa8d4;
_0x41aa6b++)_0x1b204f=!_0x39fb58(_0x2cf796[_0x41aa6b],_0x41aa6b),_0x1b204f!==_0x1c4812&&_0x270d38['push'](_0x2cf796[_0x41aa6b]);
return _0x270d38;

},'map':function(_0xc43c1,_0x566665,_0x59cf4d){
var _0x211494,_0x42f615,_0x1a122e=0x0,_0x3e7b6b=[];
if(_0x48136b(_0xc43c1)){
for(_0x211494=_0xc43c1['length'];
_0x1a122e<_0x211494;
_0x1a122e++)_0x42f615=_0x566665(_0xc43c1[_0x1a122e],_0x1a122e,_0x59cf4d),null!=_0x42f615&&_0x3e7b6b['push'](_0x42f615);

}else{
for(_0x1a122e in _0xc43c1)_0x42f615=_0x566665(_0xc43c1[_0x1a122e],_0x1a122e,_0x59cf4d),null!=_0x42f615&&_0x3e7b6b['push'](_0x42f615);

}return _0x5321fc['apply']([],_0x3e7b6b);

},'guid':0x1,'proxy':function(_0x1eb2eb,_0x46da0e){
var _0xe9fff8,_0x37f26b,_0x120cee;
if('string'==typeof _0x46da0e&&(_0xe9fff8=_0x1eb2eb[_0x46da0e],_0x46da0e=_0x1eb2eb,_0x1eb2eb=_0xe9fff8),_0x233d50['isFunction'](_0x1eb2eb))return _0x37f26b=_0x12f3a8['call'](arguments,0x2),_0x120cee=function(){
return _0x1eb2eb['apply'](_0x46da0e||this,_0x37f26b['concat'](_0x12f3a8['call'](arguments)));

},_0x120cee['guid']=_0x1eb2eb['guid']=_0x1eb2eb['guid']||_0x233d50['guid']++,_0x120cee;

},'now':Date['now'],'support':_0x8ab670
}),'function'==typeof Symbol&&(_0x233d50['fn'][Symbol['iterator']]=_0x223c3d[Symbol['iterator']]),_0x233d50['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x2ae9e4,_0x192c8e){
_0x2327bd['[object\x20'+_0x192c8e+']']=_0x192c8e['toLowerCase']();

});
var _0x1d8c4c,_0xccd507=_0x4f2fe5,_0x28f03f=function(_0x119500,_0x12a5aa,_0x4fd6d9,_0x1a92be){
var _0x2b063b,_0x5aa5d1,_0x504840,_0x2d5768,_0x1f3b2f,_0x47d905=_0x12a5aa&&_0x12a5aa['ownerDocument'],_0x34f1c5=_0x12a5aa?_0x12a5aa['nodeType']:0x9;
if(_0x4fd6d9=_0x4fd6d9||[],'string'!=typeof _0x119500||!_0x119500||0x1!==_0x34f1c5&&0x9!==_0x34f1c5&&0xb!==_0x34f1c5)return _0x4fd6d9;
if(!_0x1a92be&&((_0x12a5aa?_0x12a5aa['ownerDocument']||_0x12a5aa:_0x339a42)!==_0x5dba63&&_0x2b36d9(_0x12a5aa),_0x12a5aa=_0x12a5aa||_0x5dba63,_0x4a9f29)){
if(0xb!==_0x34f1c5&&(_0x2d5768=_0x49a8e0['exec'](_0x119500))){
if(_0x2b063b=_0x2d5768[0x1]){
if(0x9===_0x34f1c5){
if(!(_0x5aa5d1=_0x12a5aa['getElementById'](_0x2b063b)))return _0x4fd6d9;
if(_0x5aa5d1['id']===_0x2b063b)return _0x4fd6d9['push'](_0x5aa5d1),_0x4fd6d9;

}else{
if(_0x47d905&&(_0x5aa5d1=_0x47d905['getElementById'](_0x2b063b))&&_0x3065cc(_0x12a5aa,_0x5aa5d1)&&_0x5aa5d1['id']===_0x2b063b)return _0x4fd6d9['push'](_0x5aa5d1),_0x4fd6d9;

}
}else{
if(_0x2d5768[0x2])return _0x57af34['apply'](_0x4fd6d9,_0x12a5aa['getElementsByTagName'](_0x119500)),_0x4fd6d9;
if((_0x2b063b=_0x2d5768[0x3])&&_0x144eba['getElementsByClassName']&&_0x12a5aa['getElementsByClassName'])return _0x57af34['apply'](_0x4fd6d9,_0x12a5aa['getElementsByClassName'](_0x2b063b)),_0x4fd6d9;

}
}if(_0x144eba['qsa']&&!_0x2a8e3c[_0x119500+'\x20']&&(!_0x2f29ff||!_0x2f29ff['test'](_0x119500))){
if(0x1!==_0x34f1c5)_0x47d905=_0x12a5aa,_0x1f3b2f=_0x119500;
else{
if('object'!==_0x12a5aa['nodeName']['toLowerCase']()){
(_0x504840=_0x12a5aa['getAttribute']('id'))?_0x504840=_0x504840['replace'](_0x425f13,_0x312914):_0x12a5aa['setAttribute']('id',_0x504840=_0x4204c3),_0x5aa5d1=_0x1248eb(_0x119500);
for(_0x2b063b=_0x5aa5d1['length'];
_0x2b063b--;
)_0x5aa5d1[_0x2b063b]='#'+_0x504840+'\x20'+_0x5eece3(_0x5aa5d1[_0x2b063b]);
_0x1f3b2f=_0x5aa5d1['join'](','),_0x47d905=_0x5c0e64['test'](_0x119500)&&_0xc67b33(_0x12a5aa['parentNode'])||_0x12a5aa;

}
}if(_0x1f3b2f)try{
return _0x57af34['apply'](_0x4fd6d9,_0x47d905['querySelectorAll'](_0x1f3b2f)),_0x4fd6d9;

}catch(_0x10239c){

}finally{
_0x504840===_0x4204c3&&_0x12a5aa['removeAttribute']('id');

}
}
}return _0xf78616(_0x119500['replace'](_0x4f59cc,'$1'),_0x12a5aa,_0x4fd6d9,_0x1a92be);

},_0x1e5133=function(){
function _0x162549(_0x2f5581,_0x36cfed){
return _0x116767['push'](_0x2f5581+'\x20')>_0x3729dd['cacheLength']&&delete _0x162549[_0x116767['shift']()],_0x162549[_0x2f5581+'\x20']=_0x36cfed;

}var _0x116767=[];
return _0x162549;

},_0x3e7afe=function(_0x5c0ba3){
return _0x5c0ba3[_0x4204c3]=!0x0,_0x5c0ba3;

},_0x5debd9=function(_0x3a12c9){
var _0x19b4d8=_0x5dba63['createElement']('fieldset');
try{
return!!_0x3a12c9(_0x19b4d8);

}catch(_0x3b39e0){
return!0x1;

}finally{
_0x19b4d8['parentNode']&&_0x19b4d8['parentNode']['removeChild'](_0x19b4d8);

}
},_0x59cd1f=function(_0x1930e0,_0x380bce){
for(var _0x1f2ded=_0x1930e0['split']('|'),_0x1247ab=_0x1f2ded['length'];
_0x1247ab--;
)_0x3729dd['attrHandle'][_0x1f2ded[_0x1247ab]]=_0x380bce;

},_0x42d5e6=function(_0x288d4b,_0x4f0fef){
var _0x420c57=_0x4f0fef&&_0x288d4b,_0x8be7c1=_0x420c57&&0x1===_0x288d4b['nodeType']&&0x1===_0x4f0fef['nodeType']&&_0x288d4b['sourceIndex']-_0x4f0fef['sourceIndex'];
if(_0x8be7c1)return _0x8be7c1;
if(_0x420c57){
for(;
_0x420c57=_0x420c57['nextSibling'];
)if(_0x420c57===_0x4f0fef)return-0x1;

}return _0x288d4b?0x1:-0x1;

},_0x3aed80=function(_0x2d4989){
return function(_0x2e4cd5){
return'input'===_0x2e4cd5['nodeName']['toLowerCase']()&&_0x2e4cd5['type']===_0x2d4989;

};

},_0x38123d=function(_0x27ef57){
return function(_0x512dc3){
var _0x285a4c=_0x512dc3['nodeName']['toLowerCase']();
return('input'===_0x285a4c||'button'===_0x285a4c)&&_0x512dc3['type']===_0x27ef57;

};

},_0x39234e=function(_0x22eb7c){
return function(_0x2ccdf9){
return'form'in _0x2ccdf9?_0x2ccdf9['parentNode']&&!0x1===_0x2ccdf9['disabled']?'label'in _0x2ccdf9?'label'in _0x2ccdf9['parentNode']?_0x2ccdf9['parentNode']['disabled']===_0x22eb7c:_0x2ccdf9['disabled']===_0x22eb7c:_0x2ccdf9['isDisabled']===_0x22eb7c||_0x2ccdf9['isDisabled']!==!_0x22eb7c&&_0xa44b62(_0x2ccdf9)===_0x22eb7c:_0x2ccdf9['disabled']===_0x22eb7c:'label'in _0x2ccdf9&&_0x2ccdf9['disabled']===_0x22eb7c;

};

},_0x5cdf76=function(_0x1a76df){
return _0x3e7afe(function(_0x1cd513){
return _0x1cd513=+_0x1cd513,_0x3e7afe(function(_0x40a0a1,_0x55441f){
for(var _0xb5fb01,_0x399aab=_0x1a76df([],_0x40a0a1['length'],_0x1cd513),_0x1b6a72=_0x399aab['length'];
_0x1b6a72--;
)_0x40a0a1[_0xb5fb01=_0x399aab[_0x1b6a72]]&&(_0x40a0a1[_0xb5fb01]=!(_0x55441f[_0xb5fb01]=_0x40a0a1[_0xb5fb01]));

});

});

},_0xc67b33=function(_0x47b0ae){
return _0x47b0ae&&'undefined'!=typeof _0x47b0ae['getElementsByTagName']&&_0x47b0ae;

},_0x34a7e2=function(){

},_0x5eece3=function(_0x5ebdc8){
for(var _0xc8b832=0x0,_0x1b4ca9=_0x5ebdc8['length'],_0x29d26e='';
_0xc8b832<_0x1b4ca9;
_0xc8b832++)_0x29d26e+=_0x5ebdc8[_0xc8b832]['value'];
return _0x29d26e;

},_0x2a2c13=function(_0x3893d4,_0x3af20d,_0x173df9){
var _0x592a97=_0x3af20d['dir'],_0x574670=_0x3af20d['next'],_0x52bd13=_0x574670||_0x592a97,_0x2279d4=_0x173df9&&'parentNode'===_0x52bd13,_0x1d9f57=_0x175ac1++;
return _0x3af20d['first']?function(_0x395885,_0x2e5e00,_0x57dd19){
for(;
_0x395885=_0x395885[_0x592a97];
)if(0x1===_0x395885['nodeType']||_0x2279d4)return _0x3893d4(_0x395885,_0x2e5e00,_0x57dd19);
return!0x1;

}:function(_0x228c2f,_0x446063,_0x4b8f3f){
var _0x5c59fb,_0x531bd6,_0x2077a6,_0x51a227=[_0x472336,_0x1d9f57];
if(_0x4b8f3f)for(;
_0x228c2f=_0x228c2f[_0x592a97];
){
if((0x1===_0x228c2f['nodeType']||_0x2279d4)&&_0x3893d4(_0x228c2f,_0x446063,_0x4b8f3f))return!0x0;

}else{
for(;
_0x228c2f=_0x228c2f[_0x592a97];
)if(0x1===_0x228c2f['nodeType']||_0x2279d4){
if(_0x2077a6=_0x228c2f[_0x4204c3]||(_0x228c2f[_0x4204c3]={

}),_0x531bd6=_0x2077a6[_0x228c2f['uniqueID']]||(_0x2077a6[_0x228c2f['uniqueID']]={

}),_0x574670&&_0x574670===_0x228c2f['nodeName']['toLowerCase']())_0x228c2f=_0x228c2f[_0x592a97]||_0x228c2f;
else{
if((_0x5c59fb=_0x531bd6[_0x52bd13])&&_0x5c59fb[0x0]===_0x472336&&_0x5c59fb[0x1]===_0x1d9f57)return _0x51a227[0x2]=_0x5c59fb[0x2];
if(_0x531bd6[_0x52bd13]=_0x51a227,_0x51a227[0x2]=_0x3893d4(_0x228c2f,_0x446063,_0x4b8f3f))return!0x0;

}
}
}return!0x1;

};

},_0x500d89=function(_0x185a4b){
return 0x1<_0x185a4b['length']?function(_0x46e5ae,_0x4b4017,_0x1e4d4b){
for(var _0x36aa21=_0x185a4b['length'];
_0x36aa21--;
)if(!_0x185a4b[_0x36aa21](_0x46e5ae,_0x4b4017,_0x1e4d4b))return!0x1;
return!0x0;

}:_0x185a4b[0x0];

},_0x58c84f=function(_0x354ed3,_0x2cdb47,_0x421806,_0x1476ec,_0x345ed6){
for(var _0x12a7eb,_0x320df2=[],_0x2fce0c=0x0,_0x300c0d=_0x354ed3['length'],_0x51ad6f=null!=_0x2cdb47;
_0x2fce0c<_0x300c0d;
_0x2fce0c++)(_0x12a7eb=_0x354ed3[_0x2fce0c])&&(_0x421806&&!_0x421806(_0x12a7eb,_0x1476ec,_0x345ed6)||(_0x320df2['push'](_0x12a7eb),_0x51ad6f&&_0x2cdb47['push'](_0x2fce0c)));
return _0x320df2;

},_0x3b49b6=function(_0x3d5b65,_0x516abd,_0x2eba29,_0x35682d,_0x2dcd6d,_0x218dac){
return _0x35682d&&!_0x35682d[_0x4204c3]&&(_0x35682d=_0x3b49b6(_0x35682d)),_0x2dcd6d&&!_0x2dcd6d[_0x4204c3]&&(_0x2dcd6d=_0x3b49b6(_0x2dcd6d,_0x218dac)),_0x3e7afe(function(_0x37bcdf,_0x3a9afe,_0x50e2fa,_0x5c3c2f){
var _0x2b376e,_0x5bc286,_0x368cb5=[],_0x109507=[],_0x17e7cb=_0x3a9afe['length'],_0xdc508;
if(!(_0xdc508=_0x37bcdf)){
_0xdc508=_0x516abd||'*';
for(var _0x2a02fd=_0x50e2fa['nodeType']?[_0x50e2fa]:_0x50e2fa,_0x49a536=[],_0x19b842=0x0,_0xa7db86=_0x2a02fd['length'];
_0x19b842<_0xa7db86;
_0x19b842++)_0x28f03f(_0xdc508,_0x2a02fd[_0x19b842],_0x49a536);
_0xdc508=_0x49a536;

}_0xdc508=!_0x3d5b65||!_0x37bcdf&&_0x516abd?_0xdc508:_0x58c84f(_0xdc508,_0x368cb5,_0x3d5b65,_0x50e2fa,_0x5c3c2f),_0x2a02fd=_0x2eba29?_0x2dcd6d||(_0x37bcdf?_0x3d5b65:_0x17e7cb||_0x35682d)?[]:_0x3a9afe:_0xdc508;
if(_0x2eba29&&_0x2eba29(_0xdc508,_0x2a02fd,_0x50e2fa,_0x5c3c2f),_0x35682d){
_0x2b376e=_0x58c84f(_0x2a02fd,_0x109507),_0x35682d(_0x2b376e,[],_0x50e2fa,_0x5c3c2f);
for(_0x50e2fa=_0x2b376e['length'];
_0x50e2fa--;
)(_0x5bc286=_0x2b376e[_0x50e2fa])&&(_0x2a02fd[_0x109507[_0x50e2fa]]=!(_0xdc508[_0x109507[_0x50e2fa]]=_0x5bc286));

}if(_0x37bcdf){
if(_0x2dcd6d||_0x3d5b65){
if(_0x2dcd6d){
_0x2b376e=[];
for(_0x50e2fa=_0x2a02fd['length'];
_0x50e2fa--;
)(_0x5bc286=_0x2a02fd[_0x50e2fa])&&_0x2b376e['push'](_0xdc508[_0x50e2fa]=_0x5bc286);
_0x2dcd6d(null,_0x2a02fd=[],_0x2b376e,_0x5c3c2f);

}for(_0x50e2fa=_0x2a02fd['length'];
_0x50e2fa--;
)(_0x5bc286=_0x2a02fd[_0x50e2fa])&&-0x1<(_0x2b376e=_0x2dcd6d?_0x16ef89(_0x37bcdf,_0x5bc286):_0x368cb5[_0x50e2fa])&&(_0x37bcdf[_0x2b376e]=!(_0x3a9afe[_0x2b376e]=_0x5bc286));

}
}else _0x2a02fd=_0x58c84f(_0x2a02fd===_0x3a9afe?_0x2a02fd['splice'](_0x17e7cb,_0x2a02fd['length']):_0x2a02fd),_0x2dcd6d?_0x2dcd6d(null,_0x3a9afe,_0x2a02fd,_0x5c3c2f):_0x57af34['apply'](_0x3a9afe,_0x2a02fd);

});

},_0x3a7f27=function(_0x4674df){
var _0x425f8f,_0x353448,_0x2ba104,_0x1a1d0b=_0x4674df['length'],_0xb6ae74=_0x3729dd['relative'][_0x4674df[0x0]['type']];
_0x353448=_0xb6ae74||_0x3729dd['relative']['\x20'];
for(var _0x235a04=_0xb6ae74?0x1:0x0,_0x4fcbd6=_0x2a2c13(function(_0x1d289c){
return _0x1d289c===_0x425f8f;

},_0x353448,!0x0),_0xbeae0f=_0x2a2c13(function(_0x406fa7){
return-0x1<_0x16ef89(_0x425f8f,_0x406fa7);

},_0x353448,!0x0),_0x2f79da=[function(_0x201333,_0x51df11,_0x13635a){
return _0x201333=!_0xb6ae74&&(_0x13635a||_0x51df11!==_0x3fb197)||((_0x425f8f=_0x51df11)['nodeType']?_0x4fcbd6(_0x201333,_0x51df11,_0x13635a):_0xbeae0f(_0x201333,_0x51df11,_0x13635a)),(_0x425f8f=null,_0x201333);

}];
_0x235a04<_0x1a1d0b;
_0x235a04++)if(_0x353448=_0x3729dd['relative'][_0x4674df[_0x235a04]['type']])_0x2f79da=[_0x2a2c13(_0x500d89(_0x2f79da),_0x353448)];
else{
if(_0x353448=_0x3729dd['filter'][_0x4674df[_0x235a04]['type']]['apply'](null,_0x4674df[_0x235a04]['matches']),_0x353448[_0x4204c3]){
for(_0x2ba104=++_0x235a04;
_0x2ba104<_0x1a1d0b&&!_0x3729dd['relative'][_0x4674df[_0x2ba104]['type']];
_0x2ba104++);
return _0x3b49b6(0x1<_0x235a04&&_0x500d89(_0x2f79da),0x1<_0x235a04&&_0x5eece3(_0x4674df['slice'](0x0,_0x235a04-0x1)['concat']({
'value':'\x20'===_0x4674df[_0x235a04-0x2]['type']?'*':''
}))['replace'](_0x4f59cc,'$1'),_0x353448,_0x235a04<_0x2ba104&&_0x3a7f27(_0x4674df['slice'](_0x235a04,_0x2ba104)),_0x2ba104<_0x1a1d0b&&_0x3a7f27(_0x4674df=_0x4674df['slice'](_0x2ba104)),_0x2ba104<_0x1a1d0b&&_0x5eece3(_0x4674df));

}_0x2f79da['push'](_0x353448);

}return _0x500d89(_0x2f79da);

},_0x1e0f5a,_0x144eba,_0x3729dd,_0x16fad2,_0x4f7c28,_0x1248eb,_0x13e3d8,_0xf78616,_0x3fb197,_0x21f4ab,_0x28be35,_0x2b36d9,_0x5dba63,_0x38a322,_0x4a9f29,_0x2f29ff,_0x47bb25,_0x155775,_0x3065cc,_0x4204c3='sizzle'+0x1*new Date(),_0x339a42=_0xccd507['document'],_0x472336=0x0,_0x175ac1=0x0,_0x3674b4=_0x1e5133(),_0x4fa140=_0x1e5133(),_0x2a8e3c=_0x1e5133(),_0x2a360d=function(_0x2152df,_0x2bc156){
return _0x2152df===_0x2bc156&&(_0x28be35=!0x0),0x0;

},_0x33c219={

}['hasOwnProperty'],_0x1b5a4c=[],_0x52229b=_0x1b5a4c['pop'],_0x506f39=_0x1b5a4c['push'],_0x57af34=_0x1b5a4c['push'],_0x5001e1=_0x1b5a4c['slice'],_0x16ef89=function(_0x320e22,_0x4061b6){
for(var _0x4ec25e=0x0,_0x46b3d2=_0x320e22['length'];
_0x4ec25e<_0x46b3d2;
_0x4ec25e++)if(_0x320e22[_0x4ec25e]===_0x4061b6)return _0x4ec25e;
return-0x1;

},_0x5a4df6=/[\x20\t\r\n\f]+/g,_0x4f59cc=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x57a1d1=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x4686be=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x313996=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x40945=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x320376=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x3fa8a6={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x565abf=/^(?:input|select|textarea|button)$/i,_0x198b2b=/^h\d$/i,_0x20b73e=/^[^{
]+\{
\s*\[native \w/,_0x49a8e0=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x5c0e64=/[+~]/,_0x4ab3cf=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x70b3b0=function(_0x5655b7,_0x436617,_0xfb3891){
return _0x5655b7='0x'+_0x436617-0x10000,_0x5655b7!==_0x5655b7||_0xfb3891?_0x436617:0x0>_0x5655b7?String['fromCharCode'](_0x5655b7+0x10000):String['fromCharCode'](_0x5655b7>>0xa|0xd800,0x3ff&_0x5655b7|0xdc00);

},_0x425f13=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x312914=function(_0x4ceb33,_0x351942){
return _0x351942?'\x00'===_0x4ceb33?'�':_0x4ceb33['slice'](0x0,-0x1)+'\x5c'+_0x4ceb33['charCodeAt'](_0x4ceb33['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x4ceb33;

},_0x4e4ca9=function(){
_0x2b36d9();

},_0xa44b62=_0x2a2c13(function(_0x5bdb39){
return!0x0===_0x5bdb39['disabled']&&('form'in _0x5bdb39||'label'in _0x5bdb39);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x57af34['apply'](_0x1b5a4c=_0x5001e1['call'](_0x339a42['childNodes']),_0x339a42['childNodes']),_0x1b5a4c[_0x339a42['childNodes']['length']]['nodeType'];

}catch(_0x3cb9b8){
_0x57af34={
'apply':_0x1b5a4c['length']?function(_0x27aa71,_0x21e33b){
_0x506f39['apply'](_0x27aa71,_0x5001e1['call'](_0x21e33b));

}:function(_0x3b3a91,_0xa47c43){
for(var _0x488c5a=_0x3b3a91['length'],_0x1aece0=0x0;
_0x3b3a91[_0x488c5a++]=_0xa47c43[_0x1aece0++];
);
_0x3b3a91['length']=_0x488c5a-0x1;

}
};

}_0x144eba=_0x28f03f['support']={

},_0x4f7c28=_0x28f03f['isXML']=function(_0xf8aac3){
return _0xf8aac3=_0xf8aac3&&(_0xf8aac3['ownerDocument']||_0xf8aac3)['documentElement'],!!_0xf8aac3&&'HTML'!==_0xf8aac3['nodeName'];

},_0x2b36d9=_0x28f03f['setDocument']=function(_0x56f72a){
var _0x581570,_0x21fbef;
return _0x56f72a=_0x56f72a?_0x56f72a['ownerDocument']||_0x56f72a:_0x339a42,_0x56f72a!==_0x5dba63&&0x9===_0x56f72a['nodeType']&&_0x56f72a['documentElement']?(_0x5dba63=_0x56f72a,_0x38a322=_0x5dba63['documentElement'],_0x4a9f29=!_0x4f7c28(_0x5dba63),_0x339a42!==_0x5dba63&&(_0x21fbef=_0x5dba63['defaultView'])&&_0x21fbef['top']!==_0x21fbef&&(_0x21fbef['addEventListener']?_0x21fbef['addEventListener']('unload',_0x4e4ca9,!0x1):_0x21fbef['attachEvent']&&_0x21fbef['attachEvent']('onunload',_0x4e4ca9)),_0x144eba['attributes']=_0x5debd9(function(_0x17104d){
return _0x17104d['className']='i',!_0x17104d['getAttribute']('className');

}),_0x144eba['getElementsByTagName']=_0x5debd9(function(_0x14bbaa){
return _0x14bbaa['appendChild'](_0x5dba63['createComment']('')),!_0x14bbaa['getElementsByTagName']('*')['length'];

}),_0x144eba['getElementsByClassName']=_0x20b73e['test'](_0x5dba63['getElementsByClassName']),_0x144eba['getById']=_0x5debd9(function(_0xc6aea0){
return _0x38a322['appendChild'](_0xc6aea0)['id']=_0x4204c3,!_0x5dba63['getElementsByName']||!_0x5dba63['getElementsByName'](_0x4204c3)['length'];

}),_0x144eba['getById']?(_0x3729dd['filter']['ID']=function(_0xe9f5de){
var _0x140b42=_0xe9f5de['replace'](_0x4ab3cf,_0x70b3b0);
return function(_0x34ef69){
return _0x34ef69['getAttribute']('id')===_0x140b42;

};

},_0x3729dd['find']['ID']=function(_0x13d670,_0x4739d6){
if('undefined'!=typeof _0x4739d6['getElementById']&&_0x4a9f29){
var _0x51a787=_0x4739d6['getElementById'](_0x13d670);
return _0x51a787?[_0x51a787]:[];

}
}):(_0x3729dd['filter']['ID']=function(_0xbce71b){
var _0xdd4dd6=_0xbce71b['replace'](_0x4ab3cf,_0x70b3b0);
return function(_0x2f9916){
return(_0x2f9916='undefined'!=typeof _0x2f9916['getAttributeNode']&&_0x2f9916['getAttributeNode']('id'))&&_0x2f9916['value']===_0xdd4dd6;

};

},_0x3729dd['find']['ID']=function(_0x43d2c1,_0x5b8038){
if('undefined'!=typeof _0x5b8038['getElementById']&&_0x4a9f29){
var _0x391bf9,_0x2d12fc,_0x921e39,_0x49040e=_0x5b8038['getElementById'](_0x43d2c1);
if(_0x49040e){
if(_0x391bf9=_0x49040e['getAttributeNode']('id'),_0x391bf9&&_0x391bf9['value']===_0x43d2c1)return[_0x49040e];
_0x921e39=_0x5b8038['getElementsByName'](_0x43d2c1);
for(_0x2d12fc=0x0;
_0x49040e=_0x921e39[_0x2d12fc++];
)if(_0x391bf9=_0x49040e['getAttributeNode']('id'),_0x391bf9&&_0x391bf9['value']===_0x43d2c1)return[_0x49040e];

}return[];

}
}),_0x3729dd['find']['TAG']=_0x144eba['getElementsByTagName']?function(_0x297c7c,_0x9773b1){
return'undefined'!=typeof _0x9773b1['getElementsByTagName']?_0x9773b1['getElementsByTagName'](_0x297c7c):_0x144eba['qsa']?_0x9773b1['querySelectorAll'](_0x297c7c):void 0x0;

}:function(_0x5f53e0,_0x1b9e05){
var _0x4aee81,_0x44e55c=[],_0x6d0645=0x0,_0x20447a=_0x1b9e05['getElementsByTagName'](_0x5f53e0);
if('*'===_0x5f53e0){
for(;
_0x4aee81=_0x20447a[_0x6d0645++];
)0x1===_0x4aee81['nodeType']&&_0x44e55c['push'](_0x4aee81);
return _0x44e55c;

}return _0x20447a;

},_0x3729dd['find']['CLASS']=_0x144eba['getElementsByClassName']&&function(_0x25ac48,_0x587a04){
if('undefined'!=typeof _0x587a04['getElementsByClassName']&&_0x4a9f29)return _0x587a04['getElementsByClassName'](_0x25ac48);

},_0x47bb25=[],_0x2f29ff=[],(_0x144eba['qsa']=_0x20b73e['test'](_0x5dba63['querySelectorAll']))&&(_0x5debd9(function(_0x2e0754){
_0x38a322['appendChild'](_0x2e0754)['innerHTML']='<a\x20id=\x27'+_0x4204c3+'\x27></a><select\x20id=\x27'+_0x4204c3+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x2e0754['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x2f29ff['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x2e0754['querySelectorAll']('[selected]')['length']||_0x2f29ff['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x2e0754['querySelectorAll']('[id~='+_0x4204c3+'-]')['length']||_0x2f29ff['push']('~='),_0x2e0754['querySelectorAll'](':checked')['length']||_0x2f29ff['push'](':checked'),_0x2e0754['querySelectorAll']('a#'+_0x4204c3+'+*')['length']||_0x2f29ff['push']('.#.+[+~]');

}),_0x5debd9(function(_0x1f3c53){
_0x1f3c53['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x185346=_0x5dba63['createElement']('input');
_0x185346['setAttribute']('type','hidden'),_0x1f3c53['appendChild'](_0x185346)['setAttribute']('name','D'),_0x1f3c53['querySelectorAll']('[name=d]')['length']&&_0x2f29ff['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x1f3c53['querySelectorAll'](':enabled')['length']&&_0x2f29ff['push'](':enabled',':disabled'),_0x38a322['appendChild'](_0x1f3c53)['disabled']=!0x0,0x2!==_0x1f3c53['querySelectorAll'](':disabled')['length']&&_0x2f29ff['push'](':enabled',':disabled'),_0x1f3c53['querySelectorAll']('*,:x'),_0x2f29ff['push'](',.*:');

})),(_0x144eba['matchesSelector']=_0x20b73e['test'](_0x155775=_0x38a322['matches']||_0x38a322['webkitMatchesSelector']||_0x38a322['mozMatchesSelector']||_0x38a322['oMatchesSelector']||_0x38a322['msMatchesSelector']))&&_0x5debd9(function(_0x2ffe4c){
_0x144eba['disconnectedMatch']=_0x155775['call'](_0x2ffe4c,'*'),_0x155775['call'](_0x2ffe4c,'[s!=\x27\x27]:x'),_0x47bb25['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x2f29ff=_0x2f29ff['length']&&RegExp(_0x2f29ff['join']('|')),_0x47bb25=_0x47bb25['length']&&RegExp(_0x47bb25['join']('|')),_0x581570=_0x20b73e['test'](_0x38a322['compareDocumentPosition']),_0x3065cc=_0x581570||_0x20b73e['test'](_0x38a322['contains'])?function(_0x45e5fb,_0x3f4a82){
var _0x5ee38b=0x9===_0x45e5fb['nodeType']?_0x45e5fb['documentElement']:_0x45e5fb,_0x183bfc=_0x3f4a82&&_0x3f4a82['parentNode'];
return _0x45e5fb===_0x183bfc||!(!_0x183bfc||0x1!==_0x183bfc['nodeType']||!(_0x5ee38b['contains']?_0x5ee38b['contains'](_0x183bfc):_0x45e5fb['compareDocumentPosition']&&0x10&_0x45e5fb['compareDocumentPosition'](_0x183bfc)));

}:function(_0x481ab7,_0x1eecc8){
if(_0x1eecc8){
for(;
_0x1eecc8=_0x1eecc8['parentNode'];
)if(_0x1eecc8===_0x481ab7)return!0x0;

}return!0x1;

},_0x2a360d=_0x581570?function(_0x13f148,_0x311332){
if(_0x13f148===_0x311332)return _0x28be35=!0x0,0x0;
var _0x17a938=!_0x13f148['compareDocumentPosition']-!_0x311332['compareDocumentPosition'];
return _0x17a938?_0x17a938:(_0x17a938=(_0x13f148['ownerDocument']||_0x13f148)===(_0x311332['ownerDocument']||_0x311332)?_0x13f148['compareDocumentPosition'](_0x311332):0x1,0x1&_0x17a938||!_0x144eba['sortDetached']&&_0x311332['compareDocumentPosition'](_0x13f148)===_0x17a938?_0x13f148===_0x5dba63||_0x13f148['ownerDocument']===_0x339a42&&_0x3065cc(_0x339a42,_0x13f148)?-0x1:_0x311332===_0x5dba63||_0x311332['ownerDocument']===_0x339a42&&_0x3065cc(_0x339a42,_0x311332)?0x1:_0x21f4ab?_0x16ef89(_0x21f4ab,_0x13f148)-_0x16ef89(_0x21f4ab,_0x311332):0x0:0x4&_0x17a938?-0x1:0x1);

}:function(_0xc122c9,_0x42b7a4){
if(_0xc122c9===_0x42b7a4)return _0x28be35=!0x0,0x0;
var _0xd962f0,_0x1f66d2=0x0;
_0xd962f0=_0xc122c9['parentNode'];
var _0x13abeb=_0x42b7a4['parentNode'],_0x1015b3=[_0xc122c9],_0x1a2766=[_0x42b7a4];
if(!_0xd962f0||!_0x13abeb)return _0xc122c9===_0x5dba63?-0x1:_0x42b7a4===_0x5dba63?0x1:_0xd962f0?-0x1:_0x13abeb?0x1:_0x21f4ab?_0x16ef89(_0x21f4ab,_0xc122c9)-_0x16ef89(_0x21f4ab,_0x42b7a4):0x0;
if(_0xd962f0===_0x13abeb)return _0x42d5e6(_0xc122c9,_0x42b7a4);
for(_0xd962f0=_0xc122c9;
_0xd962f0=_0xd962f0['parentNode'];
)_0x1015b3['unshift'](_0xd962f0);
for(_0xd962f0=_0x42b7a4;
_0xd962f0=_0xd962f0['parentNode'];
)_0x1a2766['unshift'](_0xd962f0);
for(;
_0x1015b3[_0x1f66d2]===_0x1a2766[_0x1f66d2];
)_0x1f66d2++;
return _0x1f66d2?_0x42d5e6(_0x1015b3[_0x1f66d2],_0x1a2766[_0x1f66d2]):_0x1015b3[_0x1f66d2]===_0x339a42?-0x1:_0x1a2766[_0x1f66d2]===_0x339a42?0x1:0x0;

},_0x5dba63):_0x5dba63;

},_0x28f03f['matches']=function(_0x4959ec,_0x2261ab){
return _0x28f03f(_0x4959ec,null,null,_0x2261ab);

},_0x28f03f['matchesSelector']=function(_0x2951a6,_0xd42fb1){
if((_0x2951a6['ownerDocument']||_0x2951a6)!==_0x5dba63&&_0x2b36d9(_0x2951a6),_0xd42fb1=_0xd42fb1['replace'](_0x313996,'=\x27$1\x27]'),_0x144eba['matchesSelector']&&_0x4a9f29&&!_0x2a8e3c[_0xd42fb1+'\x20']&&(!_0x47bb25||!_0x47bb25['test'](_0xd42fb1))&&(!_0x2f29ff||!_0x2f29ff['test'](_0xd42fb1)))try{
var _0x3abe10=_0x155775['call'](_0x2951a6,_0xd42fb1);
if(_0x3abe10||_0x144eba['disconnectedMatch']||_0x2951a6['document']&&0xb!==_0x2951a6['document']['nodeType'])return _0x3abe10;

}catch(_0x50e9e0){

}return 0x0<_0x28f03f(_0xd42fb1,_0x5dba63,null,[_0x2951a6])['length'];

},_0x28f03f['contains']=function(_0x2032e6,_0x57fac3){
return(_0x2032e6['ownerDocument']||_0x2032e6)!==_0x5dba63&&_0x2b36d9(_0x2032e6),_0x3065cc(_0x2032e6,_0x57fac3);

},_0x28f03f['attr']=function(_0xe6f1d9,_0x31e67d){
(_0xe6f1d9['ownerDocument']||_0xe6f1d9)!==_0x5dba63&&_0x2b36d9(_0xe6f1d9);
var _0x4fa8b8=_0x3729dd['attrHandle'][_0x31e67d['toLowerCase']()],_0x4fa8b8=_0x4fa8b8&&_0x33c219['call'](_0x3729dd['attrHandle'],_0x31e67d['toLowerCase']())?_0x4fa8b8(_0xe6f1d9,_0x31e67d,!_0x4a9f29):void 0x0;
return void 0x0!==_0x4fa8b8?_0x4fa8b8:_0x144eba['attributes']||!_0x4a9f29?_0xe6f1d9['getAttribute'](_0x31e67d):(_0x4fa8b8=_0xe6f1d9['getAttributeNode'](_0x31e67d))&&_0x4fa8b8['specified']?_0x4fa8b8['value']:null;

},_0x28f03f['escape']=function(_0x4817f0){
return(_0x4817f0+'')['replace'](_0x425f13,_0x312914);

},_0x28f03f['error']=function(_0x13dc70){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x13dc70);

},_0x28f03f['uniqueSort']=function(_0x218328){
var _0x492837,_0x1f8f1a=[],_0x29565d=0x0,_0x27b6c7=0x0;
if(_0x28be35=!_0x144eba['detectDuplicates'],_0x21f4ab=!_0x144eba['sortStable']&&_0x218328['slice'](0x0),_0x218328['sort'](_0x2a360d),_0x28be35){
for(;
_0x492837=_0x218328[_0x27b6c7++];
)_0x492837===_0x218328[_0x27b6c7]&&(_0x29565d=_0x1f8f1a['push'](_0x27b6c7));
for(;
_0x29565d--;
)_0x218328['splice'](_0x1f8f1a[_0x29565d],0x1);

}return _0x21f4ab=null,_0x218328;

},_0x16fad2=_0x28f03f['getText']=function(_0x8bbb51){
var _0x2a8581,_0x5729d2='',_0x283825=0x0;
if(_0x2a8581=_0x8bbb51['nodeType']){
if(0x1===_0x2a8581||0x9===_0x2a8581||0xb===_0x2a8581){
if('string'==typeof _0x8bbb51['textContent'])return _0x8bbb51['textContent'];
for(_0x8bbb51=_0x8bbb51['firstChild'];
_0x8bbb51;
_0x8bbb51=_0x8bbb51['nextSibling'])_0x5729d2+=_0x16fad2(_0x8bbb51);

}else{
if(0x3===_0x2a8581||0x4===_0x2a8581)return _0x8bbb51['nodeValue'];

}
}else{
for(;
_0x2a8581=_0x8bbb51[_0x283825++];
)_0x5729d2+=_0x16fad2(_0x2a8581);

}return _0x5729d2;

},_0x3729dd=_0x28f03f['selectors']={
'cacheLength':0x32,'createPseudo':_0x3e7afe,'match':_0x3fa8a6,'attrHandle':{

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
'ATTR':function(_0x255cc8){
return _0x255cc8[0x1]=_0x255cc8[0x1]['replace'](_0x4ab3cf,_0x70b3b0),_0x255cc8[0x3]=(_0x255cc8[0x3]||_0x255cc8[0x4]||_0x255cc8[0x5]||'')['replace'](_0x4ab3cf,_0x70b3b0),'~='===_0x255cc8[0x2]&&(_0x255cc8[0x3]='\x20'+_0x255cc8[0x3]+'\x20'),_0x255cc8['slice'](0x0,0x4);

},'CHILD':function(_0x296e81){
return _0x296e81[0x1]=_0x296e81[0x1]['toLowerCase'](),'nth'===_0x296e81[0x1]['slice'](0x0,0x3)?(_0x296e81[0x3]||_0x28f03f['error'](_0x296e81[0x0]),_0x296e81[0x4]=+(_0x296e81[0x4]?_0x296e81[0x5]+(_0x296e81[0x6]||0x1):0x2*('even'===_0x296e81[0x3]||'odd'===_0x296e81[0x3])),_0x296e81[0x5]=+(_0x296e81[0x7]+_0x296e81[0x8]||'odd'===_0x296e81[0x3])):_0x296e81[0x3]&&_0x28f03f['error'](_0x296e81[0x0]),_0x296e81;

},'PSEUDO':function(_0x424801){
var _0x29f899,_0x51690c=!_0x424801[0x6]&&_0x424801[0x2];
return _0x3fa8a6['CHILD']['test'](_0x424801[0x0])?null:(_0x424801[0x3]?_0x424801[0x2]=_0x424801[0x4]||_0x424801[0x5]||'':_0x51690c&&_0x40945['test'](_0x51690c)&&(_0x29f899=_0x1248eb(_0x51690c,!0x0))&&(_0x29f899=_0x51690c['indexOf'](')',_0x51690c['length']-_0x29f899)-_0x51690c['length'])&&(_0x424801[0x0]=_0x424801[0x0]['slice'](0x0,_0x29f899),_0x424801[0x2]=_0x51690c['slice'](0x0,_0x29f899)),_0x424801['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0xd0853e){
var _0x3def3d=_0xd0853e['replace'](_0x4ab3cf,_0x70b3b0)['toLowerCase']();
return'*'===_0xd0853e?function(){
return!0x0;

}:function(_0x2af187){
return _0x2af187['nodeName']&&_0x2af187['nodeName']['toLowerCase']()===_0x3def3d;

};

},'CLASS':function(_0x566d1b){
var _0x49df46=_0x3674b4[_0x566d1b+'\x20'];
return _0x49df46||(_0x49df46=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x566d1b+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x3674b4(_0x566d1b,function(_0x11db86){
return _0x49df46['test']('string'==typeof _0x11db86['className']&&_0x11db86['className']||'undefined'!=typeof _0x11db86['getAttribute']&&_0x11db86['getAttribute']('class')||'');

});

},'ATTR':function(_0x2923f2,_0x149955,_0x33c1eb){
return function(_0x2fcd2e){
return _0x2fcd2e=_0x28f03f['attr'](_0x2fcd2e,_0x2923f2),null==_0x2fcd2e?'!='===_0x149955:!_0x149955||(_0x2fcd2e+='','='===_0x149955?_0x2fcd2e===_0x33c1eb:'!='===_0x149955?_0x2fcd2e!==_0x33c1eb:'^='===_0x149955?_0x33c1eb&&0x0===_0x2fcd2e['indexOf'](_0x33c1eb):'*='===_0x149955?_0x33c1eb&&-0x1<_0x2fcd2e['indexOf'](_0x33c1eb):'$='===_0x149955?_0x33c1eb&&_0x2fcd2e['slice'](-_0x33c1eb['length'])===_0x33c1eb:'~='===_0x149955?-0x1<('\x20'+_0x2fcd2e['replace'](_0x5a4df6,'\x20')+'\x20')['indexOf'](_0x33c1eb):'|='===_0x149955&&(_0x2fcd2e===_0x33c1eb||_0x2fcd2e['slice'](0x0,_0x33c1eb['length']+0x1)===_0x33c1eb+'-'));

};

},'CHILD':function(_0x378887,_0x36d842,_0x27bbbd,_0x2d66ac,_0xcc5e4e){
var _0x384e04='nth'!==_0x378887['slice'](0x0,0x3),_0x3fbf73='last'!==_0x378887['slice'](-0x4),_0x447a0a='of-type'===_0x36d842;
return 0x1===_0x2d66ac&&0x0===_0xcc5e4e?function(_0x1a785f){
return!!_0x1a785f['parentNode'];

}:function(_0x338e92,_0x39b5b2,_0x16aa25){
var _0x17a352,_0x3e3079,_0xbd1daa,_0x41e641,_0x474e37,_0xe3eae1;
_0x39b5b2=_0x384e04!==_0x3fbf73?'nextSibling':'previousSibling';
var _0x3faaaa=_0x338e92['parentNode'],_0x1faf1f=_0x447a0a&&_0x338e92['nodeName']['toLowerCase']();
_0x16aa25=!_0x16aa25&&!_0x447a0a;
var _0x51f8dc=!0x1;
if(_0x3faaaa){
if(_0x384e04){
for(;
_0x39b5b2;
){
for(_0x41e641=_0x338e92;
_0x41e641=_0x41e641[_0x39b5b2];
)if(_0x447a0a?_0x41e641['nodeName']['toLowerCase']()===_0x1faf1f:0x1===_0x41e641['nodeType'])return!0x1;
_0xe3eae1=_0x39b5b2='only'===_0x378887&&!_0xe3eae1&&'nextSibling';

}return!0x0;

}if(_0xe3eae1=[_0x3fbf73?_0x3faaaa['firstChild']:_0x3faaaa['lastChild']],_0x3fbf73&&_0x16aa25){
_0x41e641=_0x3faaaa,_0xbd1daa=_0x41e641[_0x4204c3]||(_0x41e641[_0x4204c3]={

}),_0x3e3079=_0xbd1daa[_0x41e641['uniqueID']]||(_0xbd1daa[_0x41e641['uniqueID']]={

}),_0x17a352=_0x3e3079[_0x378887]||[],_0x51f8dc=(_0x474e37=_0x17a352[0x0]===_0x472336&&_0x17a352[0x1])&&_0x17a352[0x2];
for(_0x41e641=_0x474e37&&_0x3faaaa['childNodes'][_0x474e37];
_0x41e641=++_0x474e37&&_0x41e641&&_0x41e641[_0x39b5b2]||(_0x51f8dc=_0x474e37=0x0)||_0xe3eae1['pop']();
)if(0x1===_0x41e641['nodeType']&&++_0x51f8dc&&_0x41e641===_0x338e92){
_0x3e3079[_0x378887]=[_0x472336,_0x474e37,_0x51f8dc];
break;

}
}else{
if(_0x16aa25&&(_0x41e641=_0x338e92,_0xbd1daa=_0x41e641[_0x4204c3]||(_0x41e641[_0x4204c3]={

}),_0x3e3079=_0xbd1daa[_0x41e641['uniqueID']]||(_0xbd1daa[_0x41e641['uniqueID']]={

}),_0x17a352=_0x3e3079[_0x378887]||[],_0x474e37=_0x17a352[0x0]===_0x472336&&_0x17a352[0x1],_0x51f8dc=_0x474e37),!0x1===_0x51f8dc){
for(;
(_0x41e641=++_0x474e37&&_0x41e641&&_0x41e641[_0x39b5b2]||(_0x51f8dc=_0x474e37=0x0)||_0xe3eae1['pop']())&&(!(_0x447a0a?_0x41e641['nodeName']['toLowerCase']()===_0x1faf1f:0x1===_0x41e641['nodeType'])||!++_0x51f8dc||!(_0x16aa25&&(_0xbd1daa=_0x41e641[_0x4204c3]||(_0x41e641[_0x4204c3]={

}),_0x3e3079=_0xbd1daa[_0x41e641['uniqueID']]||(_0xbd1daa[_0x41e641['uniqueID']]={

}),_0x3e3079[_0x378887]=[_0x472336,_0x51f8dc]),_0x41e641===_0x338e92));
);

}
}return _0x51f8dc-=_0xcc5e4e,_0x51f8dc===_0x2d66ac||0x0===_0x51f8dc%_0x2d66ac&&0x0<=_0x51f8dc/_0x2d66ac;

}
};

},'PSEUDO':function(_0x219ae6,_0x78f565){
var _0x1cd66f,_0x3bc60b=_0x3729dd['pseudos'][_0x219ae6]||_0x3729dd['setFilters'][_0x219ae6['toLowerCase']()]||_0x28f03f['error']('unsupported\x20pseudo:\x20'+_0x219ae6);
return _0x3bc60b[_0x4204c3]?_0x3bc60b(_0x78f565):0x1<_0x3bc60b['length']?(_0x1cd66f=[_0x219ae6,_0x219ae6,'',_0x78f565],_0x3729dd['setFilters']['hasOwnProperty'](_0x219ae6['toLowerCase']())?_0x3e7afe(function(_0x1b786a,_0x4e4b5f){
for(var _0x4ff860,_0x28a2c3=_0x3bc60b(_0x1b786a,_0x78f565),_0x4452f3=_0x28a2c3['length'];
_0x4452f3--;
)_0x4ff860=_0x16ef89(_0x1b786a,_0x28a2c3[_0x4452f3]),_0x1b786a[_0x4ff860]=!(_0x4e4b5f[_0x4ff860]=_0x28a2c3[_0x4452f3]);

}):function(_0x19b22e){
return _0x3bc60b(_0x19b22e,0x0,_0x1cd66f);

}):_0x3bc60b;

}
},'pseudos':{
'not':_0x3e7afe(function(_0x463ea1){
var _0x1f29bc=[],_0x112dc7=[],_0x25238f=_0x13e3d8(_0x463ea1['replace'](_0x4f59cc,'$1'));
return _0x25238f[_0x4204c3]?_0x3e7afe(function(_0x446505,_0x8c23e5,_0x358665,_0x29d436){
var _0x1cc222;
_0x358665=_0x25238f(_0x446505,null,_0x29d436,[]);
for(_0x29d436=_0x446505['length'];
_0x29d436--;
)(_0x1cc222=_0x358665[_0x29d436])&&(_0x446505[_0x29d436]=!(_0x8c23e5[_0x29d436]=_0x1cc222));

}):function(_0x555829,_0x16993f,_0x107f55){
return _0x1f29bc[0x0]=_0x555829,_0x25238f(_0x1f29bc,null,_0x107f55,_0x112dc7),_0x1f29bc[0x0]=null,!_0x112dc7['pop']();

};

}),'has':_0x3e7afe(function(_0x2d4f61){
return function(_0x1405f1){
return 0x0<_0x28f03f(_0x2d4f61,_0x1405f1)['length'];

};

}),'contains':_0x3e7afe(function(_0x349b90){
return _0x349b90=_0x349b90['replace'](_0x4ab3cf,_0x70b3b0),function(_0x5a6738){
return-0x1<(_0x5a6738['textContent']||_0x5a6738['innerText']||_0x16fad2(_0x5a6738))['indexOf'](_0x349b90);

};

}),'lang':_0x3e7afe(function(_0xa3f833){
return _0x320376['test'](_0xa3f833||'')||_0x28f03f['error']('unsupported\x20lang:\x20'+_0xa3f833),_0xa3f833=_0xa3f833['replace'](_0x4ab3cf,_0x70b3b0)['toLowerCase'](),function(_0x44edb8){
var _0x37f63c;
do if(_0x37f63c=_0x4a9f29?_0x44edb8['lang']:_0x44edb8['getAttribute']('xml:lang')||_0x44edb8['getAttribute']('lang'))return _0x37f63c=_0x37f63c['toLowerCase'](),_0x37f63c===_0xa3f833||0x0===_0x37f63c['indexOf'](_0xa3f833+'-');
while((_0x44edb8=_0x44edb8['parentNode'])&&0x1===_0x44edb8['nodeType']);
return!0x1;

};

}),'target':function(_0x431fef){
var _0x4264de=_0xccd507['location']&&_0xccd507['location']['hash'];
return _0x4264de&&_0x4264de['slice'](0x1)===_0x431fef['id'];

},'root':function(_0x55d31e){
return _0x55d31e===_0x38a322;

},'focus':function(_0x47101c){
return _0x47101c===_0x5dba63['activeElement']&&(!_0x5dba63['hasFocus']||_0x5dba63['hasFocus']())&&!(!_0x47101c['type']&&!_0x47101c['href']&&!~_0x47101c['tabIndex']);

},'enabled':_0x39234e(!0x1),'disabled':_0x39234e(!0x0),'checked':function(_0x1c11db){
var _0x5a6621=_0x1c11db['nodeName']['toLowerCase']();
return'input'===_0x5a6621&&!!_0x1c11db['checked']||'option'===_0x5a6621&&!!_0x1c11db['selected'];

},'selected':function(_0x290e78){
return _0x290e78['parentNode']&&_0x290e78['parentNode']['selectedIndex'],!0x0===_0x290e78['selected'];

},'empty':function(_0x1ead01){
for(_0x1ead01=_0x1ead01['firstChild'];
_0x1ead01;
_0x1ead01=_0x1ead01['nextSibling'])if(0x6>_0x1ead01['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x296ad5){
return!_0x3729dd['pseudos']['empty'](_0x296ad5);

},'header':function(_0x3d06d3){
return _0x198b2b['test'](_0x3d06d3['nodeName']);

},'input':function(_0x23842d){
return _0x565abf['test'](_0x23842d['nodeName']);

},'button':function(_0x5ca770){
var _0x4923f9=_0x5ca770['nodeName']['toLowerCase']();
return'input'===_0x4923f9&&'button'===_0x5ca770['type']||'button'===_0x4923f9;

},'text':function(_0x414a21){
var _0x3fe736;
return'input'===_0x414a21['nodeName']['toLowerCase']()&&'text'===_0x414a21['type']&&(null==(_0x3fe736=_0x414a21['getAttribute']('type'))||'text'===_0x3fe736['toLowerCase']());

},'first':_0x5cdf76(function(){
return[0x0];

}),'last':_0x5cdf76(function(_0x18cc02,_0x106253){
return[_0x106253-0x1];

}),'eq':_0x5cdf76(function(_0x20fa59,_0x5b0870,_0x29d081){
return[0x0>_0x29d081?_0x29d081+_0x5b0870:_0x29d081];

}),'even':_0x5cdf76(function(_0x1727a9,_0x2f3bc8){
for(var _0x46d136=0x0;
_0x46d136<_0x2f3bc8;
_0x46d136+=0x2)_0x1727a9['push'](_0x46d136);
return _0x1727a9;

}),'odd':_0x5cdf76(function(_0x184f45,_0x38fd21){
for(var _0x4c8c66=0x1;
_0x4c8c66<_0x38fd21;
_0x4c8c66+=0x2)_0x184f45['push'](_0x4c8c66);
return _0x184f45;

}),'lt':_0x5cdf76(function(_0x27e498,_0x18b4f3,_0x4046f9){
for(_0x18b4f3=0x0>_0x4046f9?_0x4046f9+_0x18b4f3:_0x4046f9;
0x0<=--_0x18b4f3;
)_0x27e498['push'](_0x18b4f3);
return _0x27e498;

}),'gt':_0x5cdf76(function(_0x1abd9f,_0x1cd90b,_0x165c21){
for(_0x165c21=0x0>_0x165c21?_0x165c21+_0x1cd90b:_0x165c21;
++_0x165c21<_0x1cd90b;
)_0x1abd9f['push'](_0x165c21);
return _0x1abd9f;

})
}
},_0x3729dd['pseudos']['nth']=_0x3729dd['pseudos']['eq'];
for(_0x1e0f5a in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x3729dd['pseudos'][_0x1e0f5a]=_0x3aed80(_0x1e0f5a);
for(_0x1e0f5a in{
'submit':!0x0,'reset':!0x0
})_0x3729dd['pseudos'][_0x1e0f5a]=_0x38123d(_0x1e0f5a);
_0x34a7e2['prototype']=_0x3729dd['filters']=_0x3729dd['pseudos'],_0x3729dd['setFilters']=new _0x34a7e2(),_0x1248eb=_0x28f03f['tokenize']=function(_0x55d29f,_0x5939a1){
var _0x58426a,_0x51d17e,_0x2c82c1,_0x523f0b,_0xbc1a4d,_0x280f09,_0x1790d3;
if(_0xbc1a4d=_0x4fa140[_0x55d29f+'\x20'])return _0x5939a1?0x0:_0xbc1a4d['slice'](0x0);
_0xbc1a4d=_0x55d29f,_0x280f09=[];
for(_0x1790d3=_0x3729dd['preFilter'];
_0xbc1a4d;
){
_0x58426a&&!(_0x51d17e=_0x57a1d1['exec'](_0xbc1a4d))||(_0x51d17e&&(_0xbc1a4d=_0xbc1a4d['slice'](_0x51d17e[0x0]['length'])||_0xbc1a4d),_0x280f09['push'](_0x2c82c1=[])),_0x58426a=!0x1,(_0x51d17e=_0x4686be['exec'](_0xbc1a4d))&&(_0x58426a=_0x51d17e['shift'](),_0x2c82c1['push']({
'value':_0x58426a,'type':_0x51d17e[0x0]['replace'](_0x4f59cc,'\x20')
}),_0xbc1a4d=_0xbc1a4d['slice'](_0x58426a['length']));
for(_0x523f0b in _0x3729dd['filter'])!(_0x51d17e=_0x3fa8a6[_0x523f0b]['exec'](_0xbc1a4d))||_0x1790d3[_0x523f0b]&&!(_0x51d17e=_0x1790d3[_0x523f0b](_0x51d17e))||(_0x58426a=_0x51d17e['shift'](),_0x2c82c1['push']({
'value':_0x58426a,'type':_0x523f0b,'matches':_0x51d17e
}),_0xbc1a4d=_0xbc1a4d['slice'](_0x58426a['length']));
if(!_0x58426a)break;

}return _0x5939a1?_0xbc1a4d['length']:_0xbc1a4d?_0x28f03f['error'](_0x55d29f):_0x4fa140(_0x55d29f,_0x280f09)['slice'](0x0);

},_0x1d8c4c=(_0x13e3d8=_0x28f03f['compile']=function(_0x4108bb,_0x70125f){
var _0x222c2e,_0x3dfc28=[],_0x3dfe7a=[],_0x3bd13e=_0x2a8e3c[_0x4108bb+'\x20'];
if(!_0x3bd13e){
_0x70125f||(_0x70125f=_0x1248eb(_0x4108bb));
for(_0x222c2e=_0x70125f['length'];
_0x222c2e--;
)_0x3bd13e=_0x3a7f27(_0x70125f[_0x222c2e]),_0x3bd13e[_0x4204c3]?_0x3dfc28['push'](_0x3bd13e):_0x3dfe7a['push'](_0x3bd13e);
_0x222c2e=_0x2a8e3c;
var _0x411af0=0x0<_0x3dfc28['length'],_0xaa035f=0x0<_0x3dfe7a['length'],_0x3bd13e=function(_0x2986d3,_0x1aa62e,_0x3de969,_0x28bba1,_0x3445bc){
var _0x443264,_0x6d70f7,_0x3146d7,_0x292864=0x0,_0xe62da2='0',_0x25d2c6=_0x2986d3&&[],_0x57ce95=[],_0x4eba24=_0x3fb197,_0x2d9d67=_0x2986d3||_0xaa035f&&_0x3729dd['find']['TAG']('*',_0x3445bc),_0x47ffaf=_0x472336+=null==_0x4eba24?0x1:Math['random']()||0.1,_0x1f1fa2=_0x2d9d67['length'];
for(_0x3445bc&&(_0x3fb197=_0x1aa62e===_0x5dba63||_0x1aa62e||_0x3445bc);
_0xe62da2!==_0x1f1fa2&&null!=(_0x443264=_0x2d9d67[_0xe62da2]);
_0xe62da2++){
if(_0xaa035f&&_0x443264){
_0x6d70f7=0x0;
for(_0x1aa62e||_0x443264['ownerDocument']===_0x5dba63||(_0x2b36d9(_0x443264),_0x3de969=!_0x4a9f29);
_0x3146d7=_0x3dfe7a[_0x6d70f7++];
)if(_0x3146d7(_0x443264,_0x1aa62e||_0x5dba63,_0x3de969)){
_0x28bba1['push'](_0x443264);
break;

}_0x3445bc&&(_0x472336=_0x47ffaf);

}_0x411af0&&((_0x443264=!_0x3146d7&&_0x443264)&&_0x292864--,_0x2986d3&&_0x25d2c6['push'](_0x443264));

}if(_0x292864+=_0xe62da2,_0x411af0&&_0xe62da2!==_0x292864){
for(_0x6d70f7=0x0;
_0x3146d7=_0x3dfc28[_0x6d70f7++];
)_0x3146d7(_0x25d2c6,_0x57ce95,_0x1aa62e,_0x3de969);
if(_0x2986d3){
if(0x0<_0x292864){
for(;
_0xe62da2--;
)_0x25d2c6[_0xe62da2]||_0x57ce95[_0xe62da2]||(_0x57ce95[_0xe62da2]=_0x52229b['call'](_0x28bba1));

}_0x57ce95=_0x58c84f(_0x57ce95);

}_0x57af34['apply'](_0x28bba1,_0x57ce95),_0x3445bc&&!_0x2986d3&&0x0<_0x57ce95['length']&&0x1<_0x292864+_0x3dfc28['length']&&_0x28f03f['uniqueSort'](_0x28bba1);

}return _0x3445bc&&(_0x472336=_0x47ffaf,_0x3fb197=_0x4eba24),_0x25d2c6;

},_0x3bd13e=_0x411af0?_0x3e7afe(_0x3bd13e):_0x3bd13e,_0x3bd13e=_0x222c2e(_0x4108bb,_0x3bd13e);
_0x3bd13e['selector']=_0x4108bb;

}return _0x3bd13e;

},_0xf78616=_0x28f03f['select']=function(_0x5268f8,_0x193c97,_0x5cbfc1,_0x2304a2){
var _0x3123da,_0x199e74,_0x510419,_0x5eaa1c,_0x56e669,_0x16dc34='function'==typeof _0x5268f8&&_0x5268f8,_0x44ddda=!_0x2304a2&&_0x1248eb(_0x5268f8=_0x16dc34['selector']||_0x5268f8);
if(_0x5cbfc1=_0x5cbfc1||[],0x1===_0x44ddda['length']){
if(_0x199e74=_0x44ddda[0x0]=_0x44ddda[0x0]['slice'](0x0),0x2<_0x199e74['length']&&'ID'===(_0x510419=_0x199e74[0x0])['type']&&0x9===_0x193c97['nodeType']&&_0x4a9f29&&_0x3729dd['relative'][_0x199e74[0x1]['type']]){
if(_0x193c97=(_0x3729dd['find']['ID'](_0x510419['matches'][0x0]['replace'](_0x4ab3cf,_0x70b3b0),_0x193c97)||[])[0x0],!_0x193c97)return _0x5cbfc1;
_0x16dc34&&(_0x193c97=_0x193c97['parentNode']),_0x5268f8=_0x5268f8['slice'](_0x199e74['shift']()['value']['length']);

}for(_0x3123da=_0x3fa8a6['needsContext']['test'](_0x5268f8)?0x0:_0x199e74['length'];
_0x3123da--&&!(_0x510419=_0x199e74[_0x3123da],_0x3729dd['relative'][_0x5eaa1c=_0x510419['type']]);
)if((_0x56e669=_0x3729dd['find'][_0x5eaa1c])&&(_0x2304a2=_0x56e669(_0x510419['matches'][0x0]['replace'](_0x4ab3cf,_0x70b3b0),_0x5c0e64['test'](_0x199e74[0x0]['type'])&&_0xc67b33(_0x193c97['parentNode'])||_0x193c97))){
if(_0x199e74['splice'](_0x3123da,0x1),_0x5268f8=_0x2304a2['length']&&_0x5eece3(_0x199e74),!_0x5268f8)return _0x57af34['apply'](_0x5cbfc1,_0x2304a2),_0x5cbfc1;
break;

}
}return(_0x16dc34||_0x13e3d8(_0x5268f8,_0x44ddda))(_0x2304a2,_0x193c97,!_0x4a9f29,_0x5cbfc1,!_0x193c97||_0x5c0e64['test'](_0x5268f8)&&_0xc67b33(_0x193c97['parentNode'])||_0x193c97),_0x5cbfc1;

},_0x144eba['sortStable']=_0x4204c3['split']('')['sort'](_0x2a360d)['join']('')===_0x4204c3,_0x144eba['detectDuplicates']=!!_0x28be35,_0x2b36d9(),_0x144eba['sortDetached']=_0x5debd9(function(_0x56e2df){
return 0x1&_0x56e2df['compareDocumentPosition'](_0x5dba63['createElement']('fieldset'));

}),_0x5debd9(function(_0x5e4425){
return _0x5e4425['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x5e4425['firstChild']['getAttribute']('href');

})||_0x59cd1f('type|href|height|width',function(_0x2b64c9,_0xd653d2,_0x38a642){
if(!_0x38a642)return _0x2b64c9['getAttribute'](_0xd653d2,'type'===_0xd653d2['toLowerCase']()?0x1:0x2);

}),_0x144eba['attributes']&&_0x5debd9(function(_0x171bc8){
return _0x171bc8['innerHTML']='<input/>',_0x171bc8['firstChild']['setAttribute']('value',''),''===_0x171bc8['firstChild']['getAttribute']('value');

})||_0x59cd1f('value',function(_0x430fd9,_0x4bf7fe,_0x2b2caa){
if(!_0x2b2caa&&'input'===_0x430fd9['nodeName']['toLowerCase']())return _0x430fd9['defaultValue'];

}),_0x5debd9(function(_0x274d1c){
return null==_0x274d1c['getAttribute']('disabled');

})||_0x59cd1f('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x4ea885,_0x1b2383,_0x163a23){
var _0xde845b;
if(!_0x163a23)return!0x0===_0x4ea885[_0x1b2383]?_0x1b2383['toLowerCase']():(_0xde845b=_0x4ea885['getAttributeNode'](_0x1b2383))&&_0xde845b['specified']?_0xde845b['value']:null;

}),_0x28f03f),_0x233d50['find']=_0x1d8c4c,_0x233d50['expr']=_0x1d8c4c['selectors'],_0x233d50['expr'][':']=_0x233d50['expr']['pseudos'],_0x233d50['uniqueSort']=_0x233d50['unique']=_0x1d8c4c['uniqueSort'],_0x233d50['text']=_0x1d8c4c['getText'],_0x233d50['isXMLDoc']=_0x1d8c4c['isXML'],_0x233d50['contains']=_0x1d8c4c['contains'],_0x233d50['escapeSelector']=_0x1d8c4c['escape'];
var _0xe612ea=function(_0x23b167,_0x25ba71,_0x2d8279){
for(var _0x389931=[],_0x5410ca=void 0x0!==_0x2d8279;
(_0x23b167=_0x23b167[_0x25ba71])&&0x9!==_0x23b167['nodeType'];
)if(0x1===_0x23b167['nodeType']){
if(_0x5410ca&&_0x233d50(_0x23b167)['is'](_0x2d8279))break;
_0x389931['push'](_0x23b167);

}return _0x389931;

},_0x291957=function(_0x47c659,_0x48a21b){
for(var _0x138f1b=[];
_0x47c659;
_0x47c659=_0x47c659['nextSibling'])0x1===_0x47c659['nodeType']&&_0x47c659!==_0x48a21b&&_0x138f1b['push'](_0x47c659);
return _0x138f1b;

},_0x3786db=_0x233d50['expr']['match']['needsContext'],_0x5a63ed=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x58633f=/^.[^:#\[\.,]*$/;
_0x233d50['filter']=function(_0x256c4c,_0x36a47f,_0x4785ca){
var _0x2979fe=_0x36a47f[0x0];
return _0x4785ca&&(_0x256c4c=':not('+_0x256c4c+')'),0x1===_0x36a47f['length']&&0x1===_0x2979fe['nodeType']?_0x233d50['find']['matchesSelector'](_0x2979fe,_0x256c4c)?[_0x2979fe]:[]:_0x233d50['find']['matches'](_0x256c4c,_0x233d50['grep'](_0x36a47f,function(_0x38adcd){
return 0x1===_0x38adcd['nodeType'];

}));

},_0x233d50['fn']['extend']({
'find':function(_0x2f57d8){
var _0x589e50,_0x2bdadd,_0x49de15=this['length'],_0x21f918=this;
if('string'!=typeof _0x2f57d8)return this['pushStack'](_0x233d50(_0x2f57d8)['filter'](function(){
for(_0x589e50=0x0;
_0x589e50<_0x49de15;
_0x589e50++)if(_0x233d50['contains'](_0x21f918[_0x589e50],this))return!0x0;

}));
_0x2bdadd=this['pushStack']([]);
for(_0x589e50=0x0;
_0x589e50<_0x49de15;
_0x589e50++)_0x233d50['find'](_0x2f57d8,_0x21f918[_0x589e50],_0x2bdadd);
return 0x1<_0x49de15?_0x233d50['uniqueSort'](_0x2bdadd):_0x2bdadd;

},'filter':function(_0xf40004){
return this['pushStack'](_0x2a3c88(this,_0xf40004||[],!0x1));

},'not':function(_0x1d7718){
return this['pushStack'](_0x2a3c88(this,_0x1d7718||[],!0x0));

},'is':function(_0x223374){
return!!_0x2a3c88(this,'string'==typeof _0x223374&&_0x3786db['test'](_0x223374)?_0x233d50(_0x223374):_0x223374||[],!0x1)['length'];

}
});
var _0x28e7dc,_0x87bc5f=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x233d50['fn']['init']=function(_0x37503a,_0x476e04,_0x2c43ad){
var _0x53fe6b,_0x4d2449;
if(!_0x37503a)return this;
if(_0x2c43ad=_0x2c43ad||_0x28e7dc,'string'==typeof _0x37503a){
if(_0x53fe6b='<'===_0x37503a[0x0]&&'>'===_0x37503a[_0x37503a['length']-0x1]&&0x3<=_0x37503a['length']?[null,_0x37503a,null]:_0x87bc5f['exec'](_0x37503a),!_0x53fe6b||!_0x53fe6b[0x1]&&_0x476e04)return!_0x476e04||_0x476e04['jquery']?(_0x476e04||_0x2c43ad)['find'](_0x37503a):this['constructor'](_0x476e04)['find'](_0x37503a);
if(_0x53fe6b[0x1]){
if(_0x476e04=_0x476e04 instanceof _0x233d50?_0x476e04[0x0]:_0x476e04,_0x233d50['merge'](this,_0x233d50['parseHTML'](_0x53fe6b[0x1],_0x476e04&&_0x476e04['nodeType']?_0x476e04['ownerDocument']||_0x476e04:_0xf51a59,!0x0)),_0x5a63ed['test'](_0x53fe6b[0x1])&&_0x233d50['isPlainObject'](_0x476e04)){
for(_0x53fe6b in _0x476e04)_0x233d50['isFunction'](this[_0x53fe6b])?this[_0x53fe6b](_0x476e04[_0x53fe6b]):this['attr'](_0x53fe6b,_0x476e04[_0x53fe6b]);

}return this;

}return _0x4d2449=_0xf51a59['getElementById'](_0x53fe6b[0x2]),_0x4d2449&&(this[0x0]=_0x4d2449,this['length']=0x1),this;

}return _0x37503a['nodeType']?(this[0x0]=_0x37503a,this['length']=0x1,this):_0x233d50['isFunction'](_0x37503a)?void 0x0!==_0x2c43ad['ready']?_0x2c43ad['ready'](_0x37503a):_0x37503a(_0x233d50):_0x233d50['makeArray'](_0x37503a,this);

})['prototype']=_0x233d50['fn'],_0x28e7dc=_0x233d50(_0xf51a59);
var _0x54ead5=/^(?:parents|prev(?:Until|All))/,_0x1053a0={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x233d50['fn']['extend']({
'has':function(_0x39e607){
var _0x480b59=_0x233d50(_0x39e607,this),_0x5ba0b4=_0x480b59['length'];
return this['filter'](function(){
for(var _0xfa8b24=0x0;
_0xfa8b24<_0x5ba0b4;
_0xfa8b24++)if(_0x233d50['contains'](this,_0x480b59[_0xfa8b24]))return!0x0;

});

},'closest':function(_0x46864f,_0x51fd6a){
var _0x41ce78,_0x55c957=0x0,_0x4a7301=this['length'],_0x53860d=[],_0x56f12d='string'!=typeof _0x46864f&&_0x233d50(_0x46864f);
if(!_0x3786db['test'](_0x46864f)){
for(;
_0x55c957<_0x4a7301;
_0x55c957++)for(_0x41ce78=this[_0x55c957];
_0x41ce78&&_0x41ce78!==_0x51fd6a;
_0x41ce78=_0x41ce78['parentNode'])if(0xb>_0x41ce78['nodeType']&&(_0x56f12d?-0x1<_0x56f12d['index'](_0x41ce78):0x1===_0x41ce78['nodeType']&&_0x233d50['find']['matchesSelector'](_0x41ce78,_0x46864f))){
_0x53860d['push'](_0x41ce78);
break;

}
}return this['pushStack'](0x1<_0x53860d['length']?_0x233d50['uniqueSort'](_0x53860d):_0x53860d);

},'index':function(_0x59006f){
return _0x59006f?'string'==typeof _0x59006f?_0x539992['call'](_0x233d50(_0x59006f),this[0x0]):_0x539992['call'](this,_0x59006f['jquery']?_0x59006f[0x0]:_0x59006f):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x33e51f,_0x355bc0){
return this['pushStack'](_0x233d50['uniqueSort'](_0x233d50['merge'](this['get'](),_0x233d50(_0x33e51f,_0x355bc0))));

},'addBack':function(_0x8b084e){
return this['add'](null==_0x8b084e?this['prevObject']:this['prevObject']['filter'](_0x8b084e));

}
}),_0x233d50['each']({
'parent':function(_0x3da6b7){
return(_0x3da6b7=_0x3da6b7['parentNode'])&&0xb!==_0x3da6b7['nodeType']?_0x3da6b7:null;

},'parents':function(_0xe9951a){
return _0xe612ea(_0xe9951a,'parentNode');

},'parentsUntil':function(_0xded257,_0x59cc3c,_0x5c8f28){
return _0xe612ea(_0xded257,'parentNode',_0x5c8f28);

},'next':function(_0x418e94){
return _0x4219a2(_0x418e94,'nextSibling');

},'prev':function(_0xe028c5){
return _0x4219a2(_0xe028c5,'previousSibling');

},'nextAll':function(_0x3dcb6a){
return _0xe612ea(_0x3dcb6a,'nextSibling');

},'prevAll':function(_0x4189dc){
return _0xe612ea(_0x4189dc,'previousSibling');

},'nextUntil':function(_0x3b50fb,_0x1fe7c4,_0x9bed8c){
return _0xe612ea(_0x3b50fb,'nextSibling',_0x9bed8c);

},'prevUntil':function(_0x3127ef,_0x3ef38a,_0x2e2487){
return _0xe612ea(_0x3127ef,'previousSibling',_0x2e2487);

},'siblings':function(_0xfd1c42){
return _0x291957((_0xfd1c42['parentNode']||{

})['firstChild'],_0xfd1c42);

},'children':function(_0x5e13dc){
return _0x291957(_0x5e13dc['firstChild']);

},'contents':function(_0x281a8d){
return _0x537bc8(_0x281a8d,'iframe')?_0x281a8d['contentDocument']:(_0x537bc8(_0x281a8d,'template')&&(_0x281a8d=_0x281a8d['content']||_0x281a8d),_0x233d50['merge']([],_0x281a8d['childNodes']));

}
},function(_0x577a85,_0x4beae9){
_0x233d50['fn'][_0x577a85]=function(_0x3dc6e9,_0x496bdb){
var _0x38e626=_0x233d50['map'](this,_0x4beae9,_0x3dc6e9);
return'Until'!==_0x577a85['slice'](-0x5)&&(_0x496bdb=_0x3dc6e9),_0x496bdb&&'string'==typeof _0x496bdb&&(_0x38e626=_0x233d50['filter'](_0x496bdb,_0x38e626)),0x1<this['length']&&(_0x1053a0[_0x577a85]||_0x233d50['uniqueSort'](_0x38e626),_0x54ead5['test'](_0x577a85)&&_0x38e626['reverse']()),this['pushStack'](_0x38e626);

};

});
var _0x3e2b7c=/[^\x20\t\r\n\f]+/g;
_0x233d50['Callbacks']=function(_0x13cef8){
var _0x21943f;
if('string'==typeof _0x13cef8){
var _0x581584={

};
_0x21943f=(_0x233d50['each'](_0x13cef8['match'](_0x3e2b7c)||[],function(_0x43194b,_0x39abb7){
_0x581584[_0x39abb7]=!0x0;

}),_0x581584);

}else _0x21943f=_0x233d50['extend']({

},_0x13cef8);
_0x13cef8=_0x21943f;
var _0x42b2ae,_0x1f0903,_0x394cc5,_0xf0e209,_0x437f31=[],_0x31960e=[],_0xa55076=-0x1,_0x56a8a1=function(){
_0xf0e209=_0xf0e209||_0x13cef8['once'];
for(_0x394cc5=_0x42b2ae=!0x0;
_0x31960e['length'];
_0xa55076=-0x1)for(_0x1f0903=_0x31960e['shift']();
++_0xa55076<_0x437f31['length'];
)!0x1===_0x437f31[_0xa55076]['apply'](_0x1f0903[0x0],_0x1f0903[0x1])&&_0x13cef8['stopOnFalse']&&(_0xa55076=_0x437f31['length'],_0x1f0903=!0x1);
_0x13cef8['memory']||(_0x1f0903=!0x1),_0x42b2ae=!0x1,_0xf0e209&&(_0x437f31=_0x1f0903?[]:'');

},_0x5e8752={
'add':function(){
return _0x437f31&&(_0x1f0903&&!_0x42b2ae&&(_0xa55076=_0x437f31['length']-0x1,_0x31960e['push'](_0x1f0903)),function _0x1b7d97(_0x39d04c){
_0x233d50['each'](_0x39d04c,function(_0xa9ca45,_0x188a7b){
_0x233d50['isFunction'](_0x188a7b)?_0x13cef8['unique']&&_0x5e8752['has'](_0x188a7b)||_0x437f31['push'](_0x188a7b):_0x188a7b&&_0x188a7b['length']&&'string'!==_0x233d50['type'](_0x188a7b)&&_0x1b7d97(_0x188a7b);

});

}(arguments),_0x1f0903&&!_0x42b2ae&&_0x56a8a1()),this;

},'remove':function(){
return _0x233d50['each'](arguments,function(_0xef31e1,_0x4ca0b8){
for(var _0x42c5a9;
-0x1<(_0x42c5a9=_0x233d50['inArray'](_0x4ca0b8,_0x437f31,_0x42c5a9));
)_0x437f31['splice'](_0x42c5a9,0x1),_0x42c5a9<=_0xa55076&&_0xa55076--;

}),this;

},'has':function(_0x564996){
return _0x564996?-0x1<_0x233d50['inArray'](_0x564996,_0x437f31):0x0<_0x437f31['length'];

},'empty':function(){
return _0x437f31&&(_0x437f31=[]),this;

},'disable':function(){
return _0xf0e209=_0x31960e=[],_0x437f31=_0x1f0903='',this;

},'disabled':function(){
return!_0x437f31;

},'lock':function(){
return _0xf0e209=_0x31960e=[],_0x1f0903||_0x42b2ae||(_0x437f31=_0x1f0903=''),this;

},'locked':function(){
return!!_0xf0e209;

},'fireWith':function(_0x1010d2,_0x2ab693){
return _0xf0e209||(_0x2ab693=_0x2ab693||[],_0x2ab693=[_0x1010d2,_0x2ab693['slice']?_0x2ab693['slice']():_0x2ab693],_0x31960e['push'](_0x2ab693),_0x42b2ae||_0x56a8a1()),this;

},'fire':function(){
return _0x5e8752['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x394cc5;

}
};
return _0x5e8752;

},_0x233d50['extend']({
'Deferred':function(_0x26b72c){
var _0xca70f0=[['notify','progress',_0x233d50['Callbacks']('memory'),_0x233d50['Callbacks']('memory'),0x2],['resolve','done',_0x233d50['Callbacks']('once\x20memory'),_0x233d50['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x233d50['Callbacks']('once\x20memory'),_0x233d50['Callbacks']('once\x20memory'),0x1,'rejected']],_0x2622f7='pending',_0x208386={
'state':function(){
return _0x2622f7;

},'always':function(){
return _0x3c6203['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x218612){
return _0x208386['then'](null,_0x218612);

},'pipe':function(){
var _0x14a778=arguments;
return _0x233d50['Deferred'](function(_0x4135cc){
_0x233d50['each'](_0xca70f0,function(_0x5c64e5,_0x1dc0cd){
var _0x1ef8c8=_0x233d50['isFunction'](_0x14a778[_0x1dc0cd[0x4]])&&_0x14a778[_0x1dc0cd[0x4]];
_0x3c6203[_0x1dc0cd[0x1]](function(){
var _0x3a71e9=_0x1ef8c8&&_0x1ef8c8['apply'](this,arguments);
_0x3a71e9&&_0x233d50['isFunction'](_0x3a71e9['promise'])?_0x3a71e9['promise']()['progress'](_0x4135cc['notify'])['done'](_0x4135cc['resolve'])['fail'](_0x4135cc['reject']):_0x4135cc[_0x1dc0cd[0x0]+'With'](this,_0x1ef8c8?[_0x3a71e9]:arguments);

});

}),_0x14a778=null;

})['promise']();

},'then':function(_0x26cc71,_0x137ffe,_0x5d2a91){
function _0x4864d7(_0xbf30f8,_0x56453f,_0x29351c,_0x3d894a){
return function(){
var _0x18aae1=this,_0x3392a0=arguments,_0x543705=function(){
var _0x47cc89,_0x436a1a;
if(!(_0xbf30f8<_0x214c66)){
if(_0x47cc89=_0x29351c['apply'](_0x18aae1,_0x3392a0),_0x47cc89===_0x56453f['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x436a1a=_0x47cc89&&('object'==typeof _0x47cc89||'function'==typeof _0x47cc89)&&_0x47cc89['then'],_0x233d50['isFunction'](_0x436a1a)?_0x3d894a?_0x436a1a['call'](_0x47cc89,_0x4864d7(_0x214c66,_0x56453f,_0x46a855,_0x3d894a),_0x4864d7(_0x214c66,_0x56453f,_0xa42185,_0x3d894a)):(_0x214c66++,_0x436a1a['call'](_0x47cc89,_0x4864d7(_0x214c66,_0x56453f,_0x46a855,_0x3d894a),_0x4864d7(_0x214c66,_0x56453f,_0xa42185,_0x3d894a),_0x4864d7(_0x214c66,_0x56453f,_0x46a855,_0x56453f['notifyWith']))):(_0x29351c!==_0x46a855&&(_0x18aae1=void 0x0,_0x3392a0=[_0x47cc89]),(_0x3d894a||_0x56453f['resolveWith'])(_0x18aae1,_0x3392a0));

}
},_0x1653ca=_0x3d894a?_0x543705:function(){
try{
_0x543705();

}catch(_0x135ab2){
_0x233d50['Deferred']['exceptionHook']&&_0x233d50['Deferred']['exceptionHook'](_0x135ab2,_0x1653ca['stackTrace']),_0xbf30f8+0x1>=_0x214c66&&(_0x29351c!==_0xa42185&&(_0x18aae1=void 0x0,_0x3392a0=[_0x135ab2]),_0x56453f['rejectWith'](_0x18aae1,_0x3392a0));

}
};
_0xbf30f8?_0x1653ca():(_0x233d50['Deferred']['getStackHook']&&(_0x1653ca['stackTrace']=_0x233d50['Deferred']['getStackHook']()),_0x4f2fe5['setTimeout'](_0x1653ca));

};

}var _0x214c66=0x0;
return _0x233d50['Deferred'](function(_0x399fb3){
_0xca70f0[0x0][0x3]['add'](_0x4864d7(0x0,_0x399fb3,_0x233d50['isFunction'](_0x5d2a91)?_0x5d2a91:_0x46a855,_0x399fb3['notifyWith'])),_0xca70f0[0x1][0x3]['add'](_0x4864d7(0x0,_0x399fb3,_0x233d50['isFunction'](_0x26cc71)?_0x26cc71:_0x46a855)),_0xca70f0[0x2][0x3]['add'](_0x4864d7(0x0,_0x399fb3,_0x233d50['isFunction'](_0x137ffe)?_0x137ffe:_0xa42185));

})['promise']();

},'promise':function(_0x26958f){
return null!=_0x26958f?_0x233d50['extend'](_0x26958f,_0x208386):_0x208386;

}
},_0x3c6203={

};
return _0x233d50['each'](_0xca70f0,function(_0x47257e,_0x5b324a){
var _0x23879d=_0x5b324a[0x2],_0x48e0e9=_0x5b324a[0x5];
_0x208386[_0x5b324a[0x1]]=_0x23879d['add'],_0x48e0e9&&_0x23879d['add'](function(){
_0x2622f7=_0x48e0e9;

},_0xca70f0[0x3-_0x47257e][0x2]['disable'],_0xca70f0[0x0][0x2]['lock']),_0x23879d['add'](_0x5b324a[0x3]['fire']),_0x3c6203[_0x5b324a[0x0]]=function(){
return _0x3c6203[_0x5b324a[0x0]+'With'](this===_0x3c6203?void 0x0:this,arguments),this;

},_0x3c6203[_0x5b324a[0x0]+'With']=_0x23879d['fireWith'];

}),_0x208386['promise'](_0x3c6203),_0x26b72c&&_0x26b72c['call'](_0x3c6203,_0x3c6203),_0x3c6203;

},'when':function(_0x3618c4){
var _0x2ca021=arguments['length'],_0x5bdbf7=_0x2ca021,_0x5a8ce9=Array(_0x5bdbf7),_0x1837b8=_0x12f3a8['call'](arguments),_0x4901e3=_0x233d50['Deferred'](),_0x18c8a7=function(_0x8fdcf2){
return function(_0x268c8c){
_0x5a8ce9[_0x8fdcf2]=this,_0x1837b8[_0x8fdcf2]=0x1<arguments['length']?_0x12f3a8['call'](arguments):_0x268c8c,--_0x2ca021||_0x4901e3['resolveWith'](_0x5a8ce9,_0x1837b8);

};

};
if(0x1>=_0x2ca021&&(_0x45bd19(_0x3618c4,_0x4901e3['done'](_0x18c8a7(_0x5bdbf7))['resolve'],_0x4901e3['reject'],!_0x2ca021),'pending'===_0x4901e3['state']()||_0x233d50['isFunction'](_0x1837b8[_0x5bdbf7]&&_0x1837b8[_0x5bdbf7]['then'])))return _0x4901e3['then']();
for(;
_0x5bdbf7--;
)_0x45bd19(_0x1837b8[_0x5bdbf7],_0x18c8a7(_0x5bdbf7),_0x4901e3['reject']);
return _0x4901e3['promise']();

}
});
var _0x11a611=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x233d50['Deferred']['exceptionHook']=function(_0x452283,_0x5a4ea6){
_0x4f2fe5['console']&&_0x4f2fe5['console']['warn']&&_0x452283&&_0x11a611['test'](_0x452283['name'])&&_0x4f2fe5['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x452283['message'],_0x452283['stack'],_0x5a4ea6);

},_0x233d50['readyException']=function(_0x5867f0){
_0x4f2fe5['setTimeout'](function(){
throw _0x5867f0;

});

};
var _0x1639a8=_0x233d50['Deferred']();
_0x233d50['fn']['ready']=function(_0x598e1f){
return _0x1639a8['then'](_0x598e1f)['catch'](function(_0x245355){
_0x233d50['readyException'](_0x245355);

}),this;

},_0x233d50['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x1d8a35){
(!0x0===_0x1d8a35?--_0x233d50['readyWait']:_0x233d50['isReady'])||(_0x233d50['isReady']=!0x0,!0x0!==_0x1d8a35&&0x0<--_0x233d50['readyWait']||_0x1639a8['resolveWith'](_0xf51a59,[_0x233d50]));

}
}),_0x233d50['ready']['then']=_0x1639a8['then'],'complete'===_0xf51a59['readyState']||'loading'!==_0xf51a59['readyState']&&!_0xf51a59['documentElement']['doScroll']?_0x4f2fe5['setTimeout'](_0x233d50['ready']):(_0xf51a59['addEventListener']('DOMContentLoaded',_0x218139),_0x4f2fe5['addEventListener']('load',_0x218139));
var _0x2eb090=function(_0xc20862,_0x1af1f0,_0x4e3e08,_0x3443ed,_0x5f5154,_0x20c29f,_0x5b038f){
var _0x4256f6=0x0,_0x13d3e9=_0xc20862['length'],_0x34a573=null==_0x4e3e08;
if('object'===_0x233d50['type'](_0x4e3e08)){
for(_0x4256f6 in(_0x5f5154=!0x0,_0x4e3e08))_0x2eb090(_0xc20862,_0x1af1f0,_0x4256f6,_0x4e3e08[_0x4256f6],!0x0,_0x20c29f,_0x5b038f);

}else{
if(void 0x0!==_0x3443ed&&(_0x5f5154=!0x0,_0x233d50['isFunction'](_0x3443ed)||(_0x5b038f=!0x0),_0x34a573&&(_0x5b038f?(_0x1af1f0['call'](_0xc20862,_0x3443ed),_0x1af1f0=null):(_0x34a573=_0x1af1f0,_0x1af1f0=function(_0x21514e,_0x5e62f6,_0xe2df8e){
return _0x34a573['call'](_0x233d50(_0x21514e),_0xe2df8e);

})),_0x1af1f0)){
for(;
_0x4256f6<_0x13d3e9;
_0x4256f6++)_0x1af1f0(_0xc20862[_0x4256f6],_0x4e3e08,_0x5b038f?_0x3443ed:_0x3443ed['call'](_0xc20862[_0x4256f6],_0x4256f6,_0x1af1f0(_0xc20862[_0x4256f6],_0x4e3e08)));

}
}return _0x5f5154?_0xc20862:_0x34a573?_0x1af1f0['call'](_0xc20862):_0x13d3e9?_0x1af1f0(_0xc20862[0x0],_0x4e3e08):_0x20c29f;

},_0xcf5ced=function(_0x1d71df){
return 0x1===_0x1d71df['nodeType']||0x9===_0x1d71df['nodeType']||!+_0x1d71df['nodeType'];

};
_0x1b82e5['uid']=0x1,_0x1b82e5['prototype']={
'cache':function(_0x5ac551){
var _0x46d65e=_0x5ac551[this['expando']];
return _0x46d65e||(_0x46d65e={

},_0xcf5ced(_0x5ac551)&&(_0x5ac551['nodeType']?_0x5ac551[this['expando']]=_0x46d65e:Object['defineProperty'](_0x5ac551,this['expando'],{
'value':_0x46d65e,'configurable':!0x0
}))),_0x46d65e;

},'set':function(_0x5d7021,_0x304e05,_0x365eea){
var _0x5d244f;
_0x5d7021=this['cache'](_0x5d7021);
if('string'==typeof _0x304e05)_0x5d7021[_0x233d50['camelCase'](_0x304e05)]=_0x365eea;
else{
for(_0x5d244f in _0x304e05)_0x5d7021[_0x233d50['camelCase'](_0x5d244f)]=_0x304e05[_0x5d244f];

}return _0x5d7021;

},'get':function(_0x2aee61,_0x2ae08b){
return void 0x0===_0x2ae08b?this['cache'](_0x2aee61):_0x2aee61[this['expando']]&&_0x2aee61[this['expando']][_0x233d50['camelCase'](_0x2ae08b)];

},'access':function(_0x232312,_0x4d8938,_0x1ab665){
return void 0x0===_0x4d8938||_0x4d8938&&'string'==typeof _0x4d8938&&void 0x0===_0x1ab665?this['get'](_0x232312,_0x4d8938):(this['set'](_0x232312,_0x4d8938,_0x1ab665),void 0x0!==_0x1ab665?_0x1ab665:_0x4d8938);

},'remove':function(_0x5907c5,_0xb0ec5e){
var _0x2a20f2,_0x2d6f18=_0x5907c5[this['expando']];
if(void 0x0!==_0x2d6f18){
if(void 0x0!==_0xb0ec5e){
Array['isArray'](_0xb0ec5e)?_0xb0ec5e=_0xb0ec5e['map'](_0x233d50['camelCase']):(_0xb0ec5e=_0x233d50['camelCase'](_0xb0ec5e),_0xb0ec5e=_0xb0ec5e in _0x2d6f18?[_0xb0ec5e]:_0xb0ec5e['match'](_0x3e2b7c)||[]);
for(_0x2a20f2=_0xb0ec5e['length'];
_0x2a20f2--;
)delete _0x2d6f18[_0xb0ec5e[_0x2a20f2]];

}(void 0x0===_0xb0ec5e||_0x233d50['isEmptyObject'](_0x2d6f18))&&(_0x5907c5['nodeType']?_0x5907c5[this['expando']]=void 0x0:delete _0x5907c5[this['expando']]);

}
},'hasData':function(_0x331d02){
return _0x331d02=_0x331d02[this['expando']],void 0x0!==_0x331d02&&!_0x233d50['isEmptyObject'](_0x331d02);

}
};
var _0x5dbda3=new _0x1b82e5(),_0x226678=new _0x1b82e5(),_0x24e666=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x3d11f2=/[A-Z]/g;
_0x233d50['extend']({
'hasData':function(_0x5cae66){
return _0x226678['hasData'](_0x5cae66)||_0x5dbda3['hasData'](_0x5cae66);

},'data':function(_0x5c4728,_0x4d52ef,_0x402d24){
return _0x226678['access'](_0x5c4728,_0x4d52ef,_0x402d24);

},'removeData':function(_0x39db30,_0x5c0e87){
_0x226678['remove'](_0x39db30,_0x5c0e87);

},'_data':function(_0x390ecc,_0x3c9ba2,_0x5d1af6){
return _0x5dbda3['access'](_0x390ecc,_0x3c9ba2,_0x5d1af6);

},'_removeData':function(_0xc67226,_0x56fbcf){
_0x5dbda3['remove'](_0xc67226,_0x56fbcf);

}
}),_0x233d50['fn']['extend']({
'data':function(_0x2583e0,_0x84488a){
var _0x30ff78,_0x1567ca,_0x470fd4,_0x235976=this[0x0],_0x328da5=_0x235976&&_0x235976['attributes'];
if(void 0x0===_0x2583e0){
if(this['length']&&(_0x470fd4=_0x226678['get'](_0x235976),0x1===_0x235976['nodeType']&&!_0x5dbda3['get'](_0x235976,'hasDataAttrs'))){
for(_0x30ff78=_0x328da5['length'];
_0x30ff78--;
)_0x328da5[_0x30ff78]&&(_0x1567ca=_0x328da5[_0x30ff78]['name'],0x0===_0x1567ca['indexOf']('data-')&&(_0x1567ca=_0x233d50['camelCase'](_0x1567ca['slice'](0x5)),_0x730a34(_0x235976,_0x1567ca,_0x470fd4[_0x1567ca])));
_0x5dbda3['set'](_0x235976,'hasDataAttrs',!0x0);

}return _0x470fd4;

}return'object'==typeof _0x2583e0?this['each'](function(){
_0x226678['set'](this,_0x2583e0);

}):_0x2eb090(this,function(_0x4a092e){
var _0x8274c4;
if(_0x235976&&void 0x0===_0x4a092e){
if((_0x8274c4=_0x226678['get'](_0x235976,_0x2583e0),void 0x0!==_0x8274c4)||(_0x8274c4=_0x730a34(_0x235976,_0x2583e0),void 0x0!==_0x8274c4))return _0x8274c4;

}else this['each'](function(){
_0x226678['set'](this,_0x2583e0,_0x4a092e);

});

},null,_0x84488a,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x373a4d){
return this['each'](function(){
_0x226678['remove'](this,_0x373a4d);

});

}
}),_0x233d50['extend']({
'queue':function(_0x35c3a3,_0x3eef31,_0x437773){
var _0x36d0f4;
if(_0x35c3a3)return _0x3eef31=(_0x3eef31||'fx')+'queue',_0x36d0f4=_0x5dbda3['get'](_0x35c3a3,_0x3eef31),_0x437773&&(!_0x36d0f4||Array['isArray'](_0x437773)?_0x36d0f4=_0x5dbda3['access'](_0x35c3a3,_0x3eef31,_0x233d50['makeArray'](_0x437773)):_0x36d0f4['push'](_0x437773)),_0x36d0f4||[];

},'dequeue':function(_0x2c6b36,_0x5a28fc){
_0x5a28fc=_0x5a28fc||'fx';
var _0x287a62=_0x233d50['queue'](_0x2c6b36,_0x5a28fc),_0x47b91c=_0x287a62['length'],_0x12977d=_0x287a62['shift'](),_0x2b5988=_0x233d50['_queueHooks'](_0x2c6b36,_0x5a28fc),_0x393bfe=function(){
_0x233d50['dequeue'](_0x2c6b36,_0x5a28fc);

};
'inprogress'===_0x12977d&&(_0x12977d=_0x287a62['shift'](),_0x47b91c--),_0x12977d&&('fx'===_0x5a28fc&&_0x287a62['unshift']('inprogress'),delete _0x2b5988['stop'],_0x12977d['call'](_0x2c6b36,_0x393bfe,_0x2b5988)),!_0x47b91c&&_0x2b5988&&_0x2b5988['empty']['fire']();

},'_queueHooks':function(_0x4af525,_0x3bd35e){
var _0x5a690d=_0x3bd35e+'queueHooks';
return _0x5dbda3['get'](_0x4af525,_0x5a690d)||_0x5dbda3['access'](_0x4af525,_0x5a690d,{
'empty':_0x233d50['Callbacks']('once\x20memory')['add'](function(){
_0x5dbda3['remove'](_0x4af525,[_0x3bd35e+'queue',_0x5a690d]);

})
});

}
}),_0x233d50['fn']['extend']({
'queue':function(_0x19994d,_0x478e5b){
var _0x7dacc7=0x2;
return'string'!=typeof _0x19994d&&(_0x478e5b=_0x19994d,_0x19994d='fx',_0x7dacc7--),arguments['length']<_0x7dacc7?_0x233d50['queue'](this[0x0],_0x19994d):void 0x0===_0x478e5b?this:this['each'](function(){
var _0x149188=_0x233d50['queue'](this,_0x19994d,_0x478e5b);
_0x233d50['_queueHooks'](this,_0x19994d),'fx'===_0x19994d&&'inprogress'!==_0x149188[0x0]&&_0x233d50['dequeue'](this,_0x19994d);

});

},'dequeue':function(_0x435292){
return this['each'](function(){
_0x233d50['dequeue'](this,_0x435292);

});

},'clearQueue':function(_0x5b09ed){
return this['queue'](_0x5b09ed||'fx',[]);

},'promise':function(_0xbb65fb,_0x4f3c49){
var _0xa435a0,_0x5deedb=0x1,_0x515552=_0x233d50['Deferred'](),_0x1390ae=this,_0x32088a=this['length'],_0x1fd17d=function(){
--_0x5deedb||_0x515552['resolveWith'](_0x1390ae,[_0x1390ae]);

};
'string'!=typeof _0xbb65fb&&(_0x4f3c49=_0xbb65fb,_0xbb65fb=void 0x0);
for(_0xbb65fb=_0xbb65fb||'fx';
_0x32088a--;
)(_0xa435a0=_0x5dbda3['get'](_0x1390ae[_0x32088a],_0xbb65fb+'queueHooks'))&&_0xa435a0['empty']&&(_0x5deedb++,_0xa435a0['empty']['add'](_0x1fd17d));
return _0x1fd17d(),_0x515552['promise'](_0x4f3c49);

}
});
var _0x28d75f=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x2e9d3f=RegExp('^(?:([+-])=|)('+_0x28d75f+')([a-z%]*)$','i'),_0x46d5b6=['Top','Right','Bottom','Left'],_0x2055e6=function(_0x1b83dc,_0x37ad02){
return _0x1b83dc=_0x37ad02||_0x1b83dc,'none'===_0x1b83dc['style']['display']||''===_0x1b83dc['style']['display']&&_0x233d50['contains'](_0x1b83dc['ownerDocument'],_0x1b83dc)&&'none'===_0x233d50['css'](_0x1b83dc,'display');

},_0x353bf0=function(_0x22aa4f,_0x290f67,_0x177bc2,_0x815400){
var _0x46fd53,_0xfd88a8={

};
for(_0x46fd53 in _0x290f67)_0xfd88a8[_0x46fd53]=_0x22aa4f['style'][_0x46fd53],_0x22aa4f['style'][_0x46fd53]=_0x290f67[_0x46fd53];
_0x177bc2=_0x177bc2['apply'](_0x22aa4f,_0x815400||[]);
for(_0x46fd53 in _0x290f67)_0x22aa4f['style'][_0x46fd53]=_0xfd88a8[_0x46fd53];
return _0x177bc2;

},_0x1301de={

};
_0x233d50['fn']['extend']({
'show':function(){
return _0x5d7050(this,!0x0);

},'hide':function(){
return _0x5d7050(this);

},'toggle':function(_0x2fdc35){
return'boolean'==typeof _0x2fdc35?_0x2fdc35?this['show']():this['hide']():this['each'](function(){
_0x2055e6(this)?_0x233d50(this)['show']():_0x233d50(this)['hide']();

});

}
});
var _0x588e9a=/^(?:checkbox|radio)$/i,_0x5d1b3f=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x3e6aa4=/^$|\/(?:java|ecma)script/i,_0x202e79={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x202e79['optgroup']=_0x202e79['option'],_0x202e79['tbody']=_0x202e79['tfoot']=_0x202e79['colgroup']=_0x202e79['caption']=_0x202e79['thead'],_0x202e79['th']=_0x202e79['td'];
var _0x5b8692=/<|&#?\w+;
/,_0x353ac3=_0xf51a59['createDocumentFragment']()['appendChild'](_0xf51a59['createElement']('div')),_0x1918a8=_0xf51a59['createElement']('input');
_0x1918a8['setAttribute']('type','radio'),_0x1918a8['setAttribute']('checked','checked'),_0x1918a8['setAttribute']('name','t'),_0x353ac3['appendChild'](_0x1918a8),_0x8ab670['checkClone']=_0x353ac3['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x353ac3['innerHTML']='<textarea>x</textarea>',_0x8ab670['noCloneChecked']=!!_0x353ac3['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x4b90a7=_0xf51a59['documentElement'],_0xae4e0e=/^key/,_0x11e571=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x37d892=/^([^.]*)(?:\.(.+)|)/;
_0x233d50['event']={
'global':{

},'add':function(_0x53e354,_0x5ae7b3,_0x1692f8,_0x16c203,_0x22cedf){
var _0x160a06,_0x45f173,_0x3d8e08,_0x162f68,_0x122723,_0x2eebee,_0x5c1119,_0x55cd17,_0x13900e,_0x476bf7;
if(_0x122723=_0x5dbda3['get'](_0x53e354)){
_0x1692f8['handler']&&(_0x160a06=_0x1692f8,_0x1692f8=_0x160a06['handler'],_0x22cedf=_0x160a06['selector']),_0x22cedf&&_0x233d50['find']['matchesSelector'](_0x4b90a7,_0x22cedf),_0x1692f8['guid']||(_0x1692f8['guid']=_0x233d50['guid']++),(_0x162f68=_0x122723['events'])||(_0x162f68=_0x122723['events']={

}),(_0x45f173=_0x122723['handle'])||(_0x45f173=_0x122723['handle']=function(_0x4554df){
return'undefined'!=typeof _0x233d50&&_0x233d50['event']['triggered']!==_0x4554df['type']?_0x233d50['event']['dispatch']['apply'](_0x53e354,arguments):void 0x0;

}),_0x5ae7b3=(_0x5ae7b3||'')['match'](_0x3e2b7c)||[''];
for(_0x122723=_0x5ae7b3['length'];
_0x122723--;
)_0x3d8e08=_0x37d892['exec'](_0x5ae7b3[_0x122723])||[],_0x13900e=_0x476bf7=_0x3d8e08[0x1],_0x3d8e08=(_0x3d8e08[0x2]||'')['split']('.')['sort'](),_0x13900e&&(_0x5c1119=_0x233d50['event']['special'][_0x13900e]||{

},_0x13900e=(_0x22cedf?_0x5c1119['delegateType']:_0x5c1119['bindType'])||_0x13900e,_0x5c1119=_0x233d50['event']['special'][_0x13900e]||{

},_0x2eebee=_0x233d50['extend']({
'type':_0x13900e,'origType':_0x476bf7,'data':_0x16c203,'handler':_0x1692f8,'guid':_0x1692f8['guid'],'selector':_0x22cedf,'needsContext':_0x22cedf&&_0x233d50['expr']['match']['needsContext']['test'](_0x22cedf),'namespace':_0x3d8e08['join']('.')
},_0x160a06),(_0x55cd17=_0x162f68[_0x13900e])||(_0x55cd17=_0x162f68[_0x13900e]=[],_0x55cd17['delegateCount']=0x0,_0x5c1119['setup']&&!0x1!==_0x5c1119['setup']['call'](_0x53e354,_0x16c203,_0x3d8e08,_0x45f173)||_0x53e354['addEventListener']&&_0x53e354['addEventListener'](_0x13900e,_0x45f173)),_0x5c1119['add']&&(_0x5c1119['add']['call'](_0x53e354,_0x2eebee),_0x2eebee['handler']['guid']||(_0x2eebee['handler']['guid']=_0x1692f8['guid'])),_0x22cedf?_0x55cd17['splice'](_0x55cd17['delegateCount']++,0x0,_0x2eebee):_0x55cd17['push'](_0x2eebee),_0x233d50['event']['global'][_0x13900e]=!0x0);

}
},'remove':function(_0x213b84,_0x257dde,_0x2ed5d1,_0x313d28,_0x540d4c){
var _0x2d2aba,_0x5dfd3a,_0x5d5838,_0x695ba6,_0x3bcbcf,_0x30e41f,_0x4c5b47,_0x290196,_0x2de0bd,_0x373393,_0x338195,_0x19e17c=_0x5dbda3['hasData'](_0x213b84)&&_0x5dbda3['get'](_0x213b84);
if(_0x19e17c&&(_0x695ba6=_0x19e17c['events'])){
_0x257dde=(_0x257dde||'')['match'](_0x3e2b7c)||[''];
for(_0x3bcbcf=_0x257dde['length'];
_0x3bcbcf--;
)if(_0x5d5838=_0x37d892['exec'](_0x257dde[_0x3bcbcf])||[],_0x2de0bd=_0x338195=_0x5d5838[0x1],_0x373393=(_0x5d5838[0x2]||'')['split']('.')['sort'](),_0x2de0bd){
_0x4c5b47=_0x233d50['event']['special'][_0x2de0bd]||{

},_0x2de0bd=(_0x313d28?_0x4c5b47['delegateType']:_0x4c5b47['bindType'])||_0x2de0bd,_0x290196=_0x695ba6[_0x2de0bd]||[],_0x5d5838=_0x5d5838[0x2]&&RegExp('(^|\x5c.)'+_0x373393['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x5dfd3a=_0x2d2aba=_0x290196['length'];
_0x2d2aba--;
)_0x30e41f=_0x290196[_0x2d2aba],!_0x540d4c&&_0x338195!==_0x30e41f['origType']||_0x2ed5d1&&_0x2ed5d1['guid']!==_0x30e41f['guid']||_0x5d5838&&!_0x5d5838['test'](_0x30e41f['namespace'])||_0x313d28&&_0x313d28!==_0x30e41f['selector']&&('**'!==_0x313d28||!_0x30e41f['selector'])||(_0x290196['splice'](_0x2d2aba,0x1),_0x30e41f['selector']&&_0x290196['delegateCount']--,_0x4c5b47['remove']&&_0x4c5b47['remove']['call'](_0x213b84,_0x30e41f));
_0x5dfd3a&&!_0x290196['length']&&(_0x4c5b47['teardown']&&!0x1!==_0x4c5b47['teardown']['call'](_0x213b84,_0x373393,_0x19e17c['handle'])||_0x233d50['removeEvent'](_0x213b84,_0x2de0bd,_0x19e17c['handle']),delete _0x695ba6[_0x2de0bd]);

}else{
for(_0x2de0bd in _0x695ba6)_0x233d50['event']['remove'](_0x213b84,_0x2de0bd+_0x257dde[_0x3bcbcf],_0x2ed5d1,_0x313d28,!0x0);

}_0x233d50['isEmptyObject'](_0x695ba6)&&_0x5dbda3['remove'](_0x213b84,'handle\x20events');

}
},'dispatch':function(_0xcad7b0){
var _0x2bea77=_0x233d50['event']['fix'](_0xcad7b0),_0x3cda38,_0x1daa19,_0x2f84a5,_0x465ccf,_0x1a4116,_0x59ab41,_0x24c8a4=Array(arguments['length']);
_0x1daa19=(_0x5dbda3['get'](this,'events')||{

})[_0x2bea77['type']]||[];
var _0x1a5f2f=_0x233d50['event']['special'][_0x2bea77['type']]||{

};
_0x24c8a4[0x0]=_0x2bea77;
for(_0x3cda38=0x1;
_0x3cda38<arguments['length'];
_0x3cda38++)_0x24c8a4[_0x3cda38]=arguments[_0x3cda38];
if(_0x2bea77['delegateTarget']=this,!_0x1a5f2f['preDispatch']||!0x1!==_0x1a5f2f['preDispatch']['call'](this,_0x2bea77)){
_0x59ab41=_0x233d50['event']['handlers']['call'](this,_0x2bea77,_0x1daa19);
for(_0x3cda38=0x0;
(_0x465ccf=_0x59ab41[_0x3cda38++])&&!_0x2bea77['isPropagationStopped']();
){
_0x2bea77['currentTarget']=_0x465ccf['elem'];
for(_0x1daa19=0x0;
(_0x1a4116=_0x465ccf['handlers'][_0x1daa19++])&&!_0x2bea77['isImmediatePropagationStopped']();
)_0x2bea77['rnamespace']&&!_0x2bea77['rnamespace']['test'](_0x1a4116['namespace'])||(_0x2bea77['handleObj']=_0x1a4116,_0x2bea77['data']=_0x1a4116['data'],_0x2f84a5=((_0x233d50['event']['special'][_0x1a4116['origType']]||{

})['handle']||_0x1a4116['handler'])['apply'](_0x465ccf['elem'],_0x24c8a4),void 0x0!==_0x2f84a5&&!0x1===(_0x2bea77['result']=_0x2f84a5)&&(_0x2bea77['preventDefault'](),_0x2bea77['stopPropagation']()));

}return _0x1a5f2f['postDispatch']&&_0x1a5f2f['postDispatch']['call'](this,_0x2bea77),_0x2bea77['result'];

}
},'handlers':function(_0x58ea77,_0x166ec0){
var _0x42fd2d,_0x102d37,_0x430917,_0x1a7b8d,_0x5938d1,_0x2f41a4=[],_0x1940bd=_0x166ec0['delegateCount'],_0x59b672=_0x58ea77['target'];
if(_0x1940bd&&_0x59b672['nodeType']&&!('click'===_0x58ea77['type']&&0x1<=_0x58ea77['button'])){
for(;
_0x59b672!==this;
_0x59b672=_0x59b672['parentNode']||this)if(0x1===_0x59b672['nodeType']&&('click'!==_0x58ea77['type']||!0x0!==_0x59b672['disabled'])){
_0x1a7b8d=[],_0x5938d1={

};
for(_0x42fd2d=0x0;
_0x42fd2d<_0x1940bd;
_0x42fd2d++)_0x102d37=_0x166ec0[_0x42fd2d],_0x430917=_0x102d37['selector']+'\x20',void 0x0===_0x5938d1[_0x430917]&&(_0x5938d1[_0x430917]=_0x102d37['needsContext']?-0x1<_0x233d50(_0x430917,this)['index'](_0x59b672):_0x233d50['find'](_0x430917,this,null,[_0x59b672])['length']),_0x5938d1[_0x430917]&&_0x1a7b8d['push'](_0x102d37);
_0x1a7b8d['length']&&_0x2f41a4['push']({
'elem':_0x59b672,'handlers':_0x1a7b8d
});

}
}return _0x59b672=this,_0x1940bd<_0x166ec0['length']&&_0x2f41a4['push']({
'elem':_0x59b672,'handlers':_0x166ec0['slice'](_0x1940bd)
}),_0x2f41a4;

},'addProp':function(_0xdd8630,_0x396d12){
Object['defineProperty'](_0x233d50['Event']['prototype'],_0xdd8630,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x233d50['isFunction'](_0x396d12)?function(){
if(this['originalEvent'])return _0x396d12(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0xdd8630];

},'set':function(_0x5a7ad4){
Object['defineProperty'](this,_0xdd8630,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x5a7ad4
});

}
});

},'fix':function(_0x512d25){
return _0x512d25[_0x233d50['expando']]?_0x512d25:new _0x233d50['Event'](_0x512d25);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x54ede7()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x54ede7()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x537bc8(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x4591e4){
return _0x537bc8(_0x4591e4['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x4ca344){
void 0x0!==_0x4ca344['result']&&_0x4ca344['originalEvent']&&(_0x4ca344['originalEvent']['returnValue']=_0x4ca344['result']);

}
}
}
},_0x233d50['removeEvent']=function(_0x4ef0fa,_0x2141d4,_0x1e4ad0){
_0x4ef0fa['removeEventListener']&&_0x4ef0fa['removeEventListener'](_0x2141d4,_0x1e4ad0);

},_0x233d50['Event']=function(_0x565580,_0x200ff0){
return this instanceof _0x233d50['Event']?(_0x565580&&_0x565580['type']?(this['originalEvent']=_0x565580,this['type']=_0x565580['type'],this['isDefaultPrevented']=_0x565580['defaultPrevented']||void 0x0===_0x565580['defaultPrevented']&&!0x1===_0x565580['returnValue']?_0x1088b4:_0x2c5641,this['target']=_0x565580['target']&&0x3===_0x565580['target']['nodeType']?_0x565580['target']['parentNode']:_0x565580['target'],this['currentTarget']=_0x565580['currentTarget'],this['relatedTarget']=_0x565580['relatedTarget']):this['type']=_0x565580,_0x200ff0&&_0x233d50['extend'](this,_0x200ff0),this['timeStamp']=_0x565580&&_0x565580['timeStamp']||_0x233d50['now'](),void(this[_0x233d50['expando']]=!0x0)):new _0x233d50['Event'](_0x565580,_0x200ff0);

},_0x233d50['Event']['prototype']={
'constructor':_0x233d50['Event'],'isDefaultPrevented':_0x2c5641,'isPropagationStopped':_0x2c5641,'isImmediatePropagationStopped':_0x2c5641,'isSimulated':!0x1,'preventDefault':function(){
var _0x3496f9=this['originalEvent'];
this['isDefaultPrevented']=_0x1088b4,_0x3496f9&&!this['isSimulated']&&_0x3496f9['preventDefault']();

},'stopPropagation':function(){
var _0x418648=this['originalEvent'];
this['isPropagationStopped']=_0x1088b4,_0x418648&&!this['isSimulated']&&_0x418648['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x150988=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x1088b4,_0x150988&&!this['isSimulated']&&_0x150988['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x233d50['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x1947f1){
var _0x5de12e=_0x1947f1['button'];
return null==_0x1947f1['which']&&_0xae4e0e['test'](_0x1947f1['type'])?null!=_0x1947f1['charCode']?_0x1947f1['charCode']:_0x1947f1['keyCode']:!_0x1947f1['which']&&void 0x0!==_0x5de12e&&_0x11e571['test'](_0x1947f1['type'])?0x1&_0x5de12e?0x1:0x2&_0x5de12e?0x3:0x4&_0x5de12e?0x2:0x0:_0x1947f1['which'];

}
},_0x233d50['event']['addProp']),_0x233d50['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x257740,_0x309591){
_0x233d50['event']['special'][_0x257740]={
'delegateType':_0x309591,'bindType':_0x309591,'handle':function(_0x5f33b6){
var _0x1cca74,_0x282801=_0x5f33b6['relatedTarget'],_0x23863f=_0x5f33b6['handleObj'];
return _0x282801&&(_0x282801===this||_0x233d50['contains'](this,_0x282801))||(_0x5f33b6['type']=_0x23863f['origType'],_0x1cca74=_0x23863f['handler']['apply'](this,arguments),_0x5f33b6['type']=_0x309591),_0x1cca74;

}
};

}),_0x233d50['fn']['extend']({
'on':function(_0x2e7cfb,_0x135e68,_0x4cb14b,_0x38bb77){
return _0x3f8fc7(this,_0x2e7cfb,_0x135e68,_0x4cb14b,_0x38bb77);

},'one':function(_0x121e20,_0xbece8f,_0x1aa910,_0x2d3f9b){
return _0x3f8fc7(this,_0x121e20,_0xbece8f,_0x1aa910,_0x2d3f9b,0x1);

},'off':function(_0x92724e,_0x3b401f,_0x4109e6){
var _0x4aa168,_0x5d488a;
if(_0x92724e&&_0x92724e['preventDefault']&&_0x92724e['handleObj'])return _0x4aa168=_0x92724e['handleObj'],_0x233d50(_0x92724e['delegateTarget'])['off'](_0x4aa168['namespace']?_0x4aa168['origType']+'.'+_0x4aa168['namespace']:_0x4aa168['origType'],_0x4aa168['selector'],_0x4aa168['handler']),this;
if('object'==typeof _0x92724e){
for(_0x5d488a in _0x92724e)this['off'](_0x5d488a,_0x3b401f,_0x92724e[_0x5d488a]);
return this;

}return!0x1!==_0x3b401f&&'function'!=typeof _0x3b401f||(_0x4109e6=_0x3b401f,_0x3b401f=void 0x0),!0x1===_0x4109e6&&(_0x4109e6=_0x2c5641),this['each'](function(){
_0x233d50['event']['remove'](this,_0x92724e,_0x4109e6,_0x3b401f);

});

}
});
var _0xa60ac=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x26f2bb=/<script|<style|<link/i,_0x37d159=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x381097=/^true\/(.*)/,_0xc48ca6=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x233d50['extend']({
'htmlPrefilter':function(_0x1d43cb){
return _0x1d43cb['replace'](_0xa60ac,'<$1></$2>');

},'clone':function(_0x58bbb8,_0x138560,_0x30931e){
var _0x5b1b0d,_0x5add27,_0x560930,_0x5af6ba,_0xf4f217=_0x58bbb8['cloneNode'](!0x0),_0x12ab70=_0x233d50['contains'](_0x58bbb8['ownerDocument'],_0x58bbb8);
if(!_0x8ab670['noCloneChecked']&&!(0x1!==_0x58bbb8['nodeType']&&0xb!==_0x58bbb8['nodeType']||_0x233d50['isXMLDoc'](_0x58bbb8))){
_0x5af6ba=_0x5f5afb(_0xf4f217),_0x560930=_0x5f5afb(_0x58bbb8),_0x5b1b0d=0x0;
for(_0x5add27=_0x560930['length'];
_0x5b1b0d<_0x5add27;
_0x5b1b0d++){
var _0x4b4c15=_0x560930[_0x5b1b0d],_0x2310ab=_0x5af6ba[_0x5b1b0d],_0xe2ff84=_0x2310ab['nodeName']['toLowerCase']();
'input'===_0xe2ff84&&_0x588e9a['test'](_0x4b4c15['type'])?_0x2310ab['checked']=_0x4b4c15['checked']:'input'!==_0xe2ff84&&'textarea'!==_0xe2ff84||(_0x2310ab['defaultValue']=_0x4b4c15['defaultValue']);

}
}if(_0x138560){
if(_0x30931e){
_0x560930=_0x560930||_0x5f5afb(_0x58bbb8),_0x5af6ba=_0x5af6ba||_0x5f5afb(_0xf4f217),_0x5b1b0d=0x0;
for(_0x5add27=_0x560930['length'];
_0x5b1b0d<_0x5add27;
_0x5b1b0d++)_0x5beb43(_0x560930[_0x5b1b0d],_0x5af6ba[_0x5b1b0d]);

}else _0x5beb43(_0x58bbb8,_0xf4f217);

}return _0x5af6ba=_0x5f5afb(_0xf4f217,'script'),0x0<_0x5af6ba['length']&&_0x73658b(_0x5af6ba,!_0x12ab70&&_0x5f5afb(_0x58bbb8,'script')),_0xf4f217;

},'cleanData':function(_0x56306e){
for(var _0xd9c4f3,_0x288916,_0x2da26d,_0x39b9bc=_0x233d50['event']['special'],_0x230824=0x0;
void 0x0!==(_0x288916=_0x56306e[_0x230824]);
_0x230824++)if(_0xcf5ced(_0x288916)){
if(_0xd9c4f3=_0x288916[_0x5dbda3['expando']]){
if(_0xd9c4f3['events']){
for(_0x2da26d in _0xd9c4f3['events'])_0x39b9bc[_0x2da26d]?_0x233d50['event']['remove'](_0x288916,_0x2da26d):_0x233d50['removeEvent'](_0x288916,_0x2da26d,_0xd9c4f3['handle']);

}_0x288916[_0x5dbda3['expando']]=void 0x0;

}_0x288916[_0x226678['expando']]&&(_0x288916[_0x226678['expando']]=void 0x0);

}
}
}),_0x233d50['fn']['extend']({
'detach':function(_0x281d04){
return _0x4ca151(this,_0x281d04,!0x0);

},'remove':function(_0xbec9c4){
return _0x4ca151(this,_0xbec9c4);

},'text':function(_0x59b9cc){
return _0x2eb090(this,function(_0x56c4f4){
return void 0x0===_0x56c4f4?_0x233d50['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x56c4f4);

});

},null,_0x59b9cc,arguments['length']);

},'append':function(){
return _0x4c3d9c(this,arguments,function(_0x2727da){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x2e14ce(this,_0x2727da)['appendChild'](_0x2727da);

});

},'prepend':function(){
return _0x4c3d9c(this,arguments,function(_0x1e1f95){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x195aed=_0x2e14ce(this,_0x1e1f95);
_0x195aed['insertBefore'](_0x1e1f95,_0x195aed['firstChild']);

}
});

},'before':function(){
return _0x4c3d9c(this,arguments,function(_0x4334){
this['parentNode']&&this['parentNode']['insertBefore'](_0x4334,this);

});

},'after':function(){
return _0x4c3d9c(this,arguments,function(_0x68dd2f){
this['parentNode']&&this['parentNode']['insertBefore'](_0x68dd2f,this['nextSibling']);

});

},'empty':function(){
for(var _0x1802b0,_0xe3ecfc=0x0;
null!=(_0x1802b0=this[_0xe3ecfc]);
_0xe3ecfc++)0x1===_0x1802b0['nodeType']&&(_0x233d50['cleanData'](_0x5f5afb(_0x1802b0,!0x1)),_0x1802b0['textContent']='');
return this;

},'clone':function(_0x5d7c6b,_0x592ca2){
return _0x5d7c6b=null!=_0x5d7c6b&&_0x5d7c6b,_0x592ca2=null==_0x592ca2?_0x5d7c6b:_0x592ca2,this['map'](function(){
return _0x233d50['clone'](this,_0x5d7c6b,_0x592ca2);

});

},'html':function(_0x39dca9){
return _0x2eb090(this,function(_0x3514a4){
var _0x250075=this[0x0]||{

},_0x5e77e8=0x0,_0x3102ca=this['length'];
if(void 0x0===_0x3514a4&&0x1===_0x250075['nodeType'])return _0x250075['innerHTML'];
if('string'==typeof _0x3514a4&&!_0x26f2bb['test'](_0x3514a4)&&!_0x202e79[(_0x5d1b3f['exec'](_0x3514a4)||['',''])[0x1]['toLowerCase']()]){
_0x3514a4=_0x233d50['htmlPrefilter'](_0x3514a4);
try{
for(;
_0x5e77e8<_0x3102ca;
_0x5e77e8++)_0x250075=this[_0x5e77e8]||{

},0x1===_0x250075['nodeType']&&(_0x233d50['cleanData'](_0x5f5afb(_0x250075,!0x1)),_0x250075['innerHTML']=_0x3514a4);
_0x250075=0x0;

}catch(_0x1f1b64){

}
}_0x250075&&this['empty']()['append'](_0x3514a4);

},null,_0x39dca9,arguments['length']);

},'replaceWith':function(){
var _0x1f3486=[];
return _0x4c3d9c(this,arguments,function(_0x242a3e){
var _0x2e7112=this['parentNode'];
0x0>_0x233d50['inArray'](this,_0x1f3486)&&(_0x233d50['cleanData'](_0x5f5afb(this)),_0x2e7112&&_0x2e7112['replaceChild'](_0x242a3e,this));

},_0x1f3486);

}
}),_0x233d50['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x4ef76a,_0x5f0b5f){
_0x233d50['fn'][_0x4ef76a]=function(_0x5f1b15){
for(var _0x5af9cf=[],_0x5831de=_0x233d50(_0x5f1b15),_0x401339=_0x5831de['length']-0x1,_0x38cd6a=0x0;
_0x38cd6a<=_0x401339;
_0x38cd6a++)_0x5f1b15=_0x38cd6a===_0x401339?this:this['clone'](!0x0),_0x233d50(_0x5831de[_0x38cd6a])[_0x5f0b5f](_0x5f1b15),_0x4310ba['apply'](_0x5af9cf,_0x5f1b15['get']());
return this['pushStack'](_0x5af9cf);

};

});
var _0x2f1dd8=/^margin/,_0x134bda=RegExp('^('+_0x28d75f+')(?!px)[a-z%]+$','i'),_0x127583=function(_0x4841f6){
var _0x15358b=_0x4841f6['ownerDocument']['defaultView'];
return _0x15358b&&_0x15358b['opener']||(_0x15358b=_0x4f2fe5),_0x15358b['getComputedStyle'](_0x4841f6);

},_0x1d5694=function(){
if(_0x5475dc){
_0x5475dc['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x5475dc['innerHTML']='',_0x4b90a7['appendChild'](_0x48003c);
var _0x145a73=_0x4f2fe5['getComputedStyle'](_0x5475dc);
_0x2e2d79='1%'!==_0x145a73['top'],_0x544fac='2px'===_0x145a73['marginLeft'],_0x2d0e65='4px'===_0x145a73['width'],_0x5475dc['style']['marginRight']='50%',_0x19d61c='4px'===_0x145a73['marginRight'],_0x4b90a7['removeChild'](_0x48003c),_0x5475dc=null;

}
},_0x2e2d79,_0x2d0e65,_0x19d61c,_0x544fac,_0x48003c=_0xf51a59['createElement']('div'),_0x5475dc=_0xf51a59['createElement']('div');
_0x5475dc['style']&&(_0x5475dc['style']['backgroundClip']='content-box',_0x5475dc['cloneNode'](!0x0)['style']['backgroundClip']='',_0x8ab670['clearCloneStyle']='content-box'===_0x5475dc['style']['backgroundClip'],_0x48003c['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x48003c['appendChild'](_0x5475dc),_0x233d50['extend'](_0x8ab670,{
'pixelPosition':function(){
return _0x1d5694(),_0x2e2d79;

},'boxSizingReliable':function(){
return _0x1d5694(),_0x2d0e65;

},'pixelMarginRight':function(){
return _0x1d5694(),_0x19d61c;

},'reliableMarginLeft':function(){
return _0x1d5694(),_0x544fac;

}
})),!0x0;
var _0x4dc89b=/^(none|table(?!-c[ea]).+)/,_0x2a0532=/^--/,_0x99c1f1={
'position':'absolute','visibility':'hidden','display':'block'
},_0x1e3f57={
'letterSpacing':'0','fontWeight':'400'
},_0x2a2c87=['Webkit','Moz','ms'],_0x3b5a41=_0xf51a59['createElement']('div')['style'];
_0x233d50['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x36b2d,_0x193e22){
if(_0x193e22){
var _0x4cbc3a=_0xdd6d32(_0x36b2d,'opacity');
return''===_0x4cbc3a?'1':_0x4cbc3a;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x43b7fa,_0x2cd0d9,_0x2f5bce,_0x3b9092){
if(_0x43b7fa&&0x3!==_0x43b7fa['nodeType']&&0x8!==_0x43b7fa['nodeType']&&_0x43b7fa['style']){
var _0x41d539,_0x24476b,_0x356401,_0x4e5138=_0x233d50['camelCase'](_0x2cd0d9),_0x117a74=_0x2a0532['test'](_0x2cd0d9),_0x66a274=_0x43b7fa['style'];
return _0x117a74||(_0x2cd0d9=_0x3da973(_0x4e5138)),_0x356401=_0x233d50['cssHooks'][_0x2cd0d9]||_0x233d50['cssHooks'][_0x4e5138],void 0x0===_0x2f5bce?_0x356401&&'get'in _0x356401&&void 0x0!==(_0x41d539=_0x356401['get'](_0x43b7fa,!0x1,_0x3b9092))?_0x41d539:_0x66a274[_0x2cd0d9]:(_0x24476b=typeof _0x2f5bce,'string'===_0x24476b&&(_0x41d539=_0x2e9d3f['exec'](_0x2f5bce))&&_0x41d539[0x1]&&(_0x2f5bce=_0x573d72(_0x43b7fa,_0x2cd0d9,_0x41d539),_0x24476b='number'),null!=_0x2f5bce&&_0x2f5bce===_0x2f5bce&&('number'===_0x24476b&&(_0x2f5bce+=_0x41d539&&_0x41d539[0x3]||(_0x233d50['cssNumber'][_0x4e5138]?'':'px')),_0x8ab670['clearCloneStyle']||''!==_0x2f5bce||0x0!==_0x2cd0d9['indexOf']('background')||(_0x66a274[_0x2cd0d9]='inherit'),_0x356401&&'set'in _0x356401&&void 0x0===(_0x2f5bce=_0x356401['set'](_0x43b7fa,_0x2f5bce,_0x3b9092))||(_0x117a74?_0x66a274['setProperty'](_0x2cd0d9,_0x2f5bce):_0x66a274[_0x2cd0d9]=_0x2f5bce)),void 0x0);

}
},'css':function(_0x4fb2a7,_0x2f6dac,_0x1d35de,_0xa4749b){
var _0x26eb4b,_0x22edbf,_0x488693,_0x3d1d92=_0x233d50['camelCase'](_0x2f6dac);
return _0x2a0532['test'](_0x2f6dac)||(_0x2f6dac=_0x3da973(_0x3d1d92)),_0x488693=_0x233d50['cssHooks'][_0x2f6dac]||_0x233d50['cssHooks'][_0x3d1d92],_0x488693&&'get'in _0x488693&&(_0x26eb4b=_0x488693['get'](_0x4fb2a7,!0x0,_0x1d35de)),void 0x0===_0x26eb4b&&(_0x26eb4b=_0xdd6d32(_0x4fb2a7,_0x2f6dac,_0xa4749b)),'normal'===_0x26eb4b&&_0x2f6dac in _0x1e3f57&&(_0x26eb4b=_0x1e3f57[_0x2f6dac]),''===_0x1d35de||_0x1d35de?(_0x22edbf=parseFloat(_0x26eb4b),!0x0===_0x1d35de||isFinite(_0x22edbf)?_0x22edbf||0x0:_0x26eb4b):_0x26eb4b;

}
}),_0x233d50['each'](['height','width'],function(_0x376371,_0x387b21){
_0x233d50['cssHooks'][_0x387b21]={
'get':function(_0x4bf4ed,_0x13e387,_0x476b2){
if(_0x13e387)return!_0x4dc89b['test'](_0x233d50['css'](_0x4bf4ed,'display'))||_0x4bf4ed['getClientRects']()['length']&&_0x4bf4ed['getBoundingClientRect']()['width']?_0x5eef45(_0x4bf4ed,_0x387b21,_0x476b2):_0x353bf0(_0x4bf4ed,_0x99c1f1,function(){
return _0x5eef45(_0x4bf4ed,_0x387b21,_0x476b2);

});

},'set':function(_0x5b5c89,_0x24ab5b,_0x2d2372){
var _0x48082d,_0x3638a6=_0x2d2372&&_0x127583(_0x5b5c89);
return _0x2d2372=_0x2d2372&&_0x27d9b6(_0x5b5c89,_0x387b21,_0x2d2372,'border-box'===_0x233d50['css'](_0x5b5c89,'boxSizing',!0x1,_0x3638a6),_0x3638a6),(_0x2d2372&&(_0x48082d=_0x2e9d3f['exec'](_0x24ab5b))&&'px'!==(_0x48082d[0x3]||'px')&&(_0x5b5c89['style'][_0x387b21]=_0x24ab5b,_0x24ab5b=_0x233d50['css'](_0x5b5c89,_0x387b21)),_0xc8fb5e(_0x5b5c89,_0x24ab5b,_0x2d2372));

}
};

}),_0x233d50['cssHooks']['marginLeft']=_0x5e3f4b(_0x8ab670['reliableMarginLeft'],function(_0x25f324,_0x3e3efd){
if(_0x3e3efd)return(parseFloat(_0xdd6d32(_0x25f324,'marginLeft'))||_0x25f324['getBoundingClientRect']()['left']-_0x353bf0(_0x25f324,{
'marginLeft':0x0
},function(){
return _0x25f324['getBoundingClientRect']()['left'];

}))+'px';

}),_0x233d50['each']({
'margin':'','padding':'','border':'Width'
},function(_0x2ea294,_0x1e31fa){
_0x233d50['cssHooks'][_0x2ea294+_0x1e31fa]={
'expand':function(_0x255c88){
var _0x5d008d=0x0,_0x50223c={

};
for(_0x255c88='string'==typeof _0x255c88?_0x255c88['split']('\x20'):[_0x255c88];
0x4>_0x5d008d;
_0x5d008d++)_0x50223c[_0x2ea294+_0x46d5b6[_0x5d008d]+_0x1e31fa]=_0x255c88[_0x5d008d]||_0x255c88[_0x5d008d-0x2]||_0x255c88[0x0];
return _0x50223c;

}
},_0x2f1dd8['test'](_0x2ea294)||(_0x233d50['cssHooks'][_0x2ea294+_0x1e31fa]['set']=_0xc8fb5e);

}),_0x233d50['fn']['extend']({
'css':function(_0x3dc57e,_0x3cc4ca){
return _0x2eb090(this,function(_0x1aa387,_0xc3793f,_0x43989f){
var _0x30b250,_0x1bc81d={

},_0x397f73=0x0;
if(Array['isArray'](_0xc3793f)){
_0x43989f=_0x127583(_0x1aa387);
for(_0x30b250=_0xc3793f['length'];
_0x397f73<_0x30b250;
_0x397f73++)_0x1bc81d[_0xc3793f[_0x397f73]]=_0x233d50['css'](_0x1aa387,_0xc3793f[_0x397f73],!0x1,_0x43989f);
return _0x1bc81d;

}return void 0x0!==_0x43989f?_0x233d50['style'](_0x1aa387,_0xc3793f,_0x43989f):_0x233d50['css'](_0x1aa387,_0xc3793f);

},_0x3dc57e,_0x3cc4ca,0x1<arguments['length']);

}
}),_0x233d50['Tween']=_0x22bdc8,_0x22bdc8['prototype']={
'constructor':_0x22bdc8,'init':function(_0x502534,_0x525d45,_0x4a7677,_0x51cdc2,_0xe3a18a,_0x2afa8c){
this['elem']=_0x502534,this['prop']=_0x4a7677,this['easing']=_0xe3a18a||_0x233d50['easing']['_default'],this['options']=_0x525d45,this['start']=this['now']=this['cur'](),this['end']=_0x51cdc2,this['unit']=_0x2afa8c||(_0x233d50['cssNumber'][_0x4a7677]?'':'px');

},'cur':function(){
var _0x1ac575=_0x22bdc8['propHooks'][this['prop']];
return _0x1ac575&&_0x1ac575['get']?_0x1ac575['get'](this):_0x22bdc8['propHooks']['_default']['get'](this);

},'run':function(_0x1aa99b){
var _0x1e1f6a,_0x27b003=_0x22bdc8['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x1e1f6a=_0x233d50['easing'][this['easing']](_0x1aa99b,this['options']['duration']*_0x1aa99b,0x0,0x1,this['options']['duration']):this['pos']=_0x1e1f6a=_0x1aa99b,this['now']=(this['end']-this['start'])*_0x1e1f6a+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x27b003&&_0x27b003['set']?_0x27b003['set'](this):_0x22bdc8['propHooks']['_default']['set'](this),this;

}
},_0x22bdc8['prototype']['init']['prototype']=_0x22bdc8['prototype'],_0x22bdc8['propHooks']={
'_default':{
'get':function(_0x1c312b){
var _0x5b7baa;
return 0x1!==_0x1c312b['elem']['nodeType']||null!=_0x1c312b['elem'][_0x1c312b['prop']]&&null==_0x1c312b['elem']['style'][_0x1c312b['prop']]?_0x1c312b['elem'][_0x1c312b['prop']]:(_0x5b7baa=_0x233d50['css'](_0x1c312b['elem'],_0x1c312b['prop'],''),_0x5b7baa&&'auto'!==_0x5b7baa?_0x5b7baa:0x0);

},'set':function(_0x46568d){
_0x233d50['fx']['step'][_0x46568d['prop']]?_0x233d50['fx']['step'][_0x46568d['prop']](_0x46568d):0x1!==_0x46568d['elem']['nodeType']||null==_0x46568d['elem']['style'][_0x233d50['cssProps'][_0x46568d['prop']]]&&!_0x233d50['cssHooks'][_0x46568d['prop']]?_0x46568d['elem'][_0x46568d['prop']]=_0x46568d['now']:_0x233d50['style'](_0x46568d['elem'],_0x46568d['prop'],_0x46568d['now']+_0x46568d['unit']);

}
}
},_0x22bdc8['propHooks']['scrollTop']=_0x22bdc8['propHooks']['scrollLeft']={
'set':function(_0x621229){
_0x621229['elem']['nodeType']&&_0x621229['elem']['parentNode']&&(_0x621229['elem'][_0x621229['prop']]=_0x621229['now']);

}
},_0x233d50['easing']={
'linear':function(_0x519477){
return _0x519477;

},'swing':function(_0x28a304){
return 0.5-Math['cos'](_0x28a304*Math['PI'])/0x2;

},'_default':'swing'
},_0x233d50['fx']=_0x22bdc8['prototype']['init'],_0x233d50['fx']['step']={

};
var _0x4ecff6,_0x456318,_0x1745ee=/^(?:toggle|show|hide)$/,_0x319214=/queueHooks$/;
_0x233d50['Animation']=_0x233d50['extend'](_0x3e6e5f,{
'tweeners':{
'*':[function(_0x360675,_0x445b3e){
var _0x545d20=this['createTween'](_0x360675,_0x445b3e);
return _0x573d72(_0x545d20['elem'],_0x360675,_0x2e9d3f['exec'](_0x445b3e),_0x545d20),_0x545d20;

}]
},'tweener':function(_0x182ded,_0x193ec8){
_0x233d50['isFunction'](_0x182ded)?(_0x193ec8=_0x182ded,_0x182ded=['*']):_0x182ded=_0x182ded['match'](_0x3e2b7c);
for(var _0x2220f2,_0x435c10=0x0,_0x1f4348=_0x182ded['length'];
_0x435c10<_0x1f4348;
_0x435c10++)_0x2220f2=_0x182ded[_0x435c10],_0x3e6e5f['tweeners'][_0x2220f2]=_0x3e6e5f['tweeners'][_0x2220f2]||[],_0x3e6e5f['tweeners'][_0x2220f2]['unshift'](_0x193ec8);

},'prefilters':[function(_0x595228,_0x405289,_0x3f86f0){
var _0x7b9a32,_0x4b1f9d,_0x18a9d3,_0x5eb1f4,_0x44430a,_0x52bd3d,_0x174e0b,_0x5af1dc,_0x33f60c='width'in _0x405289||'height'in _0x405289,_0x1b62a6=this,_0x197450={

},_0x2183f9=_0x595228['style'],_0x5af071=_0x595228['nodeType']&&_0x2055e6(_0x595228),_0x1ca7e8=_0x5dbda3['get'](_0x595228,'fxshow');
_0x3f86f0['queue']||(_0x5eb1f4=_0x233d50['_queueHooks'](_0x595228,'fx'),null==_0x5eb1f4['unqueued']&&(_0x5eb1f4['unqueued']=0x0,_0x44430a=_0x5eb1f4['empty']['fire'],_0x5eb1f4['empty']['fire']=function(){
_0x5eb1f4['unqueued']||_0x44430a();

}),_0x5eb1f4['unqueued']++,_0x1b62a6['always'](function(){
_0x1b62a6['always'](function(){
_0x5eb1f4['unqueued']--,_0x233d50['queue'](_0x595228,'fx')['length']||_0x5eb1f4['empty']['fire']();

});

}));
for(_0x7b9a32 in _0x405289)if(_0x4b1f9d=_0x405289[_0x7b9a32],_0x1745ee['test'](_0x4b1f9d)){
if(delete _0x405289[_0x7b9a32],_0x18a9d3=_0x18a9d3||'toggle'===_0x4b1f9d,_0x4b1f9d===(_0x5af071?'hide':'show')){
if('show'!==_0x4b1f9d||!_0x1ca7e8||void 0x0===_0x1ca7e8[_0x7b9a32])continue;
_0x5af071=!0x0;

}_0x197450[_0x7b9a32]=_0x1ca7e8&&_0x1ca7e8[_0x7b9a32]||_0x233d50['style'](_0x595228,_0x7b9a32);

}if(_0x52bd3d=!_0x233d50['isEmptyObject'](_0x405289),_0x52bd3d||!_0x233d50['isEmptyObject'](_0x197450)){
for(_0x7b9a32 in(_0x33f60c&&0x1===_0x595228['nodeType']&&(_0x3f86f0['overflow']=[_0x2183f9['overflow'],_0x2183f9['overflowX'],_0x2183f9['overflowY']],_0x174e0b=_0x1ca7e8&&_0x1ca7e8['display'],null==_0x174e0b&&(_0x174e0b=_0x5dbda3['get'](_0x595228,'display')),_0x5af1dc=_0x233d50['css'](_0x595228,'display'),'none'===_0x5af1dc&&(_0x174e0b?_0x5af1dc=_0x174e0b:(_0x5d7050([_0x595228],!0x0),_0x174e0b=_0x595228['style']['display']||_0x174e0b,_0x5af1dc=_0x233d50['css'](_0x595228,'display'),_0x5d7050([_0x595228]))),('inline'===_0x5af1dc||'inline-block'===_0x5af1dc&&null!=_0x174e0b)&&'none'===_0x233d50['css'](_0x595228,'float')&&(_0x52bd3d||(_0x1b62a6['done'](function(){
_0x2183f9['display']=_0x174e0b;

}),null==_0x174e0b&&(_0x5af1dc=_0x2183f9['display'],_0x174e0b='none'===_0x5af1dc?'':_0x5af1dc)),_0x2183f9['display']='inline-block')),_0x3f86f0['overflow']&&(_0x2183f9['overflow']='hidden',_0x1b62a6['always'](function(){
_0x2183f9['overflow']=_0x3f86f0['overflow'][0x0],_0x2183f9['overflowX']=_0x3f86f0['overflow'][0x1],_0x2183f9['overflowY']=_0x3f86f0['overflow'][0x2];

})),_0x52bd3d=!0x1,_0x197450))_0x52bd3d||(_0x1ca7e8?'hidden'in _0x1ca7e8&&(_0x5af071=_0x1ca7e8['hidden']):_0x1ca7e8=_0x5dbda3['access'](_0x595228,'fxshow',{
'display':_0x174e0b
}),_0x18a9d3&&(_0x1ca7e8['hidden']=!_0x5af071),_0x5af071&&_0x5d7050([_0x595228],!0x0),_0x1b62a6['done'](function(){
_0x5af071||_0x5d7050([_0x595228]),_0x5dbda3['remove'](_0x595228,'fxshow');
for(_0x7b9a32 in _0x197450)_0x233d50['style'](_0x595228,_0x7b9a32,_0x197450[_0x7b9a32]);

})),_0x52bd3d=_0x1ab72f(_0x5af071?_0x1ca7e8[_0x7b9a32]:0x0,_0x7b9a32,_0x1b62a6),_0x7b9a32 in _0x1ca7e8||(_0x1ca7e8[_0x7b9a32]=_0x52bd3d['start'],_0x5af071&&(_0x52bd3d['end']=_0x52bd3d['start'],_0x52bd3d['start']=0x0));

}
}],'prefilter':function(_0x23caa6,_0x58a78a){
_0x58a78a?_0x3e6e5f['prefilters']['unshift'](_0x23caa6):_0x3e6e5f['prefilters']['push'](_0x23caa6);

}
}),_0x233d50['speed']=function(_0x3454db,_0x89c831,_0xbf36b2){
var _0xd61796=_0x3454db&&'object'==typeof _0x3454db?_0x233d50['extend']({

},_0x3454db):{
'complete':_0xbf36b2||!_0xbf36b2&&_0x89c831||_0x233d50['isFunction'](_0x3454db)&&_0x3454db,'duration':_0x3454db,'easing':_0xbf36b2&&_0x89c831||_0x89c831&&!_0x233d50['isFunction'](_0x89c831)&&_0x89c831
};
return _0x233d50['fx']['off']?_0xd61796['duration']=0x0:'number'!=typeof _0xd61796['duration']&&(_0xd61796['duration']in _0x233d50['fx']['speeds']?_0xd61796['duration']=_0x233d50['fx']['speeds'][_0xd61796['duration']]:_0xd61796['duration']=_0x233d50['fx']['speeds']['_default']),null!=_0xd61796['queue']&&!0x0!==_0xd61796['queue']||(_0xd61796['queue']='fx'),_0xd61796['old']=_0xd61796['complete'],_0xd61796['complete']=function(){
_0x233d50['isFunction'](_0xd61796['old'])&&_0xd61796['old']['call'](this),_0xd61796['queue']&&_0x233d50['dequeue'](this,_0xd61796['queue']);

},_0xd61796;

},_0x233d50['fn']['extend']({
'fadeTo':function(_0x1bfe1c,_0x345085,_0x2e8bf9,_0x236e4f){
return this['filter'](_0x2055e6)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x345085
},_0x1bfe1c,_0x2e8bf9,_0x236e4f);

},'animate':function(_0x333958,_0x5c8ac1,_0x5bfdb2,_0x1ded54){
var _0x30a1e9=_0x233d50['isEmptyObject'](_0x333958),_0x2494d6=_0x233d50['speed'](_0x5c8ac1,_0x5bfdb2,_0x1ded54);
return _0x5c8ac1=function(){
var _0x42a0d7=_0x3e6e5f(this,_0x233d50['extend']({

},_0x333958),_0x2494d6);
(_0x30a1e9||_0x5dbda3['get'](this,'finish'))&&_0x42a0d7['stop'](!0x0);

},(_0x5c8ac1['finish']=_0x5c8ac1,_0x30a1e9||!0x1===_0x2494d6['queue']?this['each'](_0x5c8ac1):this['queue'](_0x2494d6['queue'],_0x5c8ac1));

},'stop':function(_0x2e5579,_0x13e177,_0x42dc66){
var _0x232b2c=function(_0x1dbe93){
var _0x363364=_0x1dbe93['stop'];
delete _0x1dbe93['stop'],_0x363364(_0x42dc66);

};
return'string'!=typeof _0x2e5579&&(_0x42dc66=_0x13e177,_0x13e177=_0x2e5579,_0x2e5579=void 0x0),_0x13e177&&!0x1!==_0x2e5579&&this['queue'](_0x2e5579||'fx',[]),this['each'](function(){
var _0x316d75=!0x0,_0x3c2445=null!=_0x2e5579&&_0x2e5579+'queueHooks',_0x37ba7b=_0x233d50['timers'],_0x1f2238=_0x5dbda3['get'](this);
if(_0x3c2445)_0x1f2238[_0x3c2445]&&_0x1f2238[_0x3c2445]['stop']&&_0x232b2c(_0x1f2238[_0x3c2445]);
else{
for(_0x3c2445 in _0x1f2238)_0x1f2238[_0x3c2445]&&_0x1f2238[_0x3c2445]['stop']&&_0x319214['test'](_0x3c2445)&&_0x232b2c(_0x1f2238[_0x3c2445]);

}for(_0x3c2445=_0x37ba7b['length'];
_0x3c2445--;
)_0x37ba7b[_0x3c2445]['elem']!==this||null!=_0x2e5579&&_0x37ba7b[_0x3c2445]['queue']!==_0x2e5579||(_0x37ba7b[_0x3c2445]['anim']['stop'](_0x42dc66),_0x316d75=!0x1,_0x37ba7b['splice'](_0x3c2445,0x1));
!_0x316d75&&_0x42dc66||_0x233d50['dequeue'](this,_0x2e5579);

});

},'finish':function(_0x4d6ceb){
return!0x1!==_0x4d6ceb&&(_0x4d6ceb=_0x4d6ceb||'fx'),this['each'](function(){
var _0x1cd40e,_0x4b062e=_0x5dbda3['get'](this),_0x3b18dd=_0x4b062e[_0x4d6ceb+'queue'];
_0x1cd40e=_0x4b062e[_0x4d6ceb+'queueHooks'];
var _0x23a314=_0x233d50['timers'],_0x1f3e88=_0x3b18dd?_0x3b18dd['length']:0x0;
_0x4b062e['finish']=!0x0,_0x233d50['queue'](this,_0x4d6ceb,[]),_0x1cd40e&&_0x1cd40e['stop']&&_0x1cd40e['stop']['call'](this,!0x0);
for(_0x1cd40e=_0x23a314['length'];
_0x1cd40e--;
)_0x23a314[_0x1cd40e]['elem']===this&&_0x23a314[_0x1cd40e]['queue']===_0x4d6ceb&&(_0x23a314[_0x1cd40e]['anim']['stop'](!0x0),_0x23a314['splice'](_0x1cd40e,0x1));
for(_0x1cd40e=0x0;
_0x1cd40e<_0x1f3e88;
_0x1cd40e++)_0x3b18dd[_0x1cd40e]&&_0x3b18dd[_0x1cd40e]['finish']&&_0x3b18dd[_0x1cd40e]['finish']['call'](this);
delete _0x4b062e['finish'];

});

}
}),_0x233d50['each'](['toggle','show','hide'],function(_0x2d1583,_0x2a5e2c){
var _0x266514=_0x233d50['fn'][_0x2a5e2c];
_0x233d50['fn'][_0x2a5e2c]=function(_0x2edb25,_0x407fcb,_0x478bbd){
return null==_0x2edb25||'boolean'==typeof _0x2edb25?_0x266514['apply'](this,arguments):this['animate'](_0x3b2420(_0x2a5e2c,!0x0),_0x2edb25,_0x407fcb,_0x478bbd);

};

}),_0x233d50['each']({
'slideDown':_0x3b2420('show'),'slideUp':_0x3b2420('hide'),'slideToggle':_0x3b2420('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x58ff32,_0x3683fb){
_0x233d50['fn'][_0x58ff32]=function(_0x4423ca,_0x579286,_0x3fb765){
return this['animate'](_0x3683fb,_0x4423ca,_0x579286,_0x3fb765);

};

}),_0x233d50['timers']=[],_0x233d50['fx']['tick']=function(){
var _0x44755b,_0x20f6ab=0x0,_0x1425d9=_0x233d50['timers'];
for(_0x4ecff6=_0x233d50['now']();
_0x20f6ab<_0x1425d9['length'];
_0x20f6ab++)_0x44755b=_0x1425d9[_0x20f6ab],_0x44755b()||_0x1425d9[_0x20f6ab]!==_0x44755b||_0x1425d9['splice'](_0x20f6ab--,0x1);
_0x1425d9['length']||_0x233d50['fx']['stop'](),_0x4ecff6=void 0x0;

},_0x233d50['fx']['timer']=function(_0x9c68e4){
_0x233d50['timers']['push'](_0x9c68e4),_0x233d50['fx']['start']();

},_0x233d50['fx']['interval']=0xd,_0x233d50['fx']['start']=function(){
_0x456318||(_0x456318=!0x0,_0x42a3d8());

},_0x233d50['fx']['stop']=function(){
_0x456318=null;

},_0x233d50['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x233d50['fn']['delay']=function(_0x5a5d49,_0x109c19){
return _0x5a5d49=_0x233d50['fx']?_0x233d50['fx']['speeds'][_0x5a5d49]||_0x5a5d49:_0x5a5d49,_0x109c19=_0x109c19||'fx',this['queue'](_0x109c19,function(_0x3afb8c,_0x38bb39){
var _0x5a0d39=_0x4f2fe5['setTimeout'](_0x3afb8c,_0x5a5d49);
_0x38bb39['stop']=function(){
_0x4f2fe5['clearTimeout'](_0x5a0d39);

};

});

};
var _0x27d5e9=_0xf51a59['createElement']('input'),_0x3762bd=_0xf51a59['createElement']('select')['appendChild'](_0xf51a59['createElement']('option'));
_0x27d5e9['type']='checkbox',_0x8ab670['checkOn']=''!==_0x27d5e9['value'],_0x8ab670['optSelected']=_0x3762bd['selected'],_0x27d5e9=_0xf51a59['createElement']('input'),_0x27d5e9['value']='t',_0x27d5e9['type']='radio',_0x8ab670['radioValue']='t'===_0x27d5e9['value'];
var _0x45efcb,_0x48857c=_0x233d50['expr']['attrHandle'];
_0x233d50['fn']['extend']({
'attr':function(_0x4ff348,_0x4f141b){
return _0x2eb090(this,_0x233d50['attr'],_0x4ff348,_0x4f141b,0x1<arguments['length']);

},'removeAttr':function(_0x26c1d8){
return this['each'](function(){
_0x233d50['removeAttr'](this,_0x26c1d8);

});

}
}),_0x233d50['extend']({
'attr':function(_0xf61cb0,_0x1e514d,_0x52a9f7){
var _0x3a932f,_0x41363f,_0x2588f6=_0xf61cb0['nodeType'];
if(0x3!==_0x2588f6&&0x8!==_0x2588f6&&0x2!==_0x2588f6)return'undefined'==typeof _0xf61cb0['getAttribute']?_0x233d50['prop'](_0xf61cb0,_0x1e514d,_0x52a9f7):(0x1===_0x2588f6&&_0x233d50['isXMLDoc'](_0xf61cb0)||(_0x41363f=_0x233d50['attrHooks'][_0x1e514d['toLowerCase']()]||(_0x233d50['expr']['match']['bool']['test'](_0x1e514d)?_0x45efcb:void 0x0)),void 0x0!==_0x52a9f7?null===_0x52a9f7?void _0x233d50['removeAttr'](_0xf61cb0,_0x1e514d):_0x41363f&&'set'in _0x41363f&&void 0x0!==(_0x3a932f=_0x41363f['set'](_0xf61cb0,_0x52a9f7,_0x1e514d))?_0x3a932f:(_0xf61cb0['setAttribute'](_0x1e514d,_0x52a9f7+''),_0x52a9f7):_0x41363f&&'get'in _0x41363f&&null!==(_0x3a932f=_0x41363f['get'](_0xf61cb0,_0x1e514d))?_0x3a932f:(_0x3a932f=_0x233d50['find']['attr'](_0xf61cb0,_0x1e514d),null==_0x3a932f?void 0x0:_0x3a932f));

},'attrHooks':{
'type':{
'set':function(_0x18d5d7,_0x47226f){
if(!_0x8ab670['radioValue']&&'radio'===_0x47226f&&_0x537bc8(_0x18d5d7,'input')){
var _0x559869=_0x18d5d7['value'];
return _0x18d5d7['setAttribute']('type',_0x47226f),_0x559869&&(_0x18d5d7['value']=_0x559869),_0x47226f;

}
}
}
},'removeAttr':function(_0x13f9fb,_0x4641c1){
var _0x51f133,_0x3510ac=0x0,_0x3633e9=_0x4641c1&&_0x4641c1['match'](_0x3e2b7c);
if(_0x3633e9&&0x1===_0x13f9fb['nodeType']){
for(;
_0x51f133=_0x3633e9[_0x3510ac++];
)_0x13f9fb['removeAttribute'](_0x51f133);

}
}
}),_0x45efcb={
'set':function(_0xc3b619,_0x5216b8,_0x51a38c){
return!0x1===_0x5216b8?_0x233d50['removeAttr'](_0xc3b619,_0x51a38c):_0xc3b619['setAttribute'](_0x51a38c,_0x51a38c),_0x51a38c;

}
},_0x233d50['each'](_0x233d50['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x1cfc76,_0x14199b){
var _0x4387f8=_0x48857c[_0x14199b]||_0x233d50['find']['attr'];
_0x48857c[_0x14199b]=function(_0x202798,_0x12459d,_0x2ef0b6){
var _0x28d85e,_0x283f7b,_0x8dec5f=_0x12459d['toLowerCase']();
return _0x2ef0b6||(_0x283f7b=_0x48857c[_0x8dec5f],_0x48857c[_0x8dec5f]=_0x28d85e,_0x28d85e=null!=_0x4387f8(_0x202798,_0x12459d,_0x2ef0b6)?_0x8dec5f:null,_0x48857c[_0x8dec5f]=_0x283f7b),_0x28d85e;

};

});
var _0x49f63e=/^(?:input|select|textarea|button)$/i,_0x6dc005=/^(?:a|area)$/i;
_0x233d50['fn']['extend']({
'prop':function(_0x49a246,_0x7eb481){
return _0x2eb090(this,_0x233d50['prop'],_0x49a246,_0x7eb481,0x1<arguments['length']);

},'removeProp':function(_0x22b49a){
return this['each'](function(){
delete this[_0x233d50['propFix'][_0x22b49a]||_0x22b49a];

});

}
}),_0x233d50['extend']({
'prop':function(_0x390e8c,_0x36a325,_0x1a0b28){
var _0x2874a8,_0x264341,_0x4e71ac=_0x390e8c['nodeType'];
if(0x3!==_0x4e71ac&&0x8!==_0x4e71ac&&0x2!==_0x4e71ac)return 0x1===_0x4e71ac&&_0x233d50['isXMLDoc'](_0x390e8c)||(_0x36a325=_0x233d50['propFix'][_0x36a325]||_0x36a325,_0x264341=_0x233d50['propHooks'][_0x36a325]),void 0x0!==_0x1a0b28?_0x264341&&'set'in _0x264341&&void 0x0!==(_0x2874a8=_0x264341['set'](_0x390e8c,_0x1a0b28,_0x36a325))?_0x2874a8:_0x390e8c[_0x36a325]=_0x1a0b28:_0x264341&&'get'in _0x264341&&null!==(_0x2874a8=_0x264341['get'](_0x390e8c,_0x36a325))?_0x2874a8:_0x390e8c[_0x36a325];

},'propHooks':{
'tabIndex':{
'get':function(_0x43eef2){
var _0x186a8c=_0x233d50['find']['attr'](_0x43eef2,'tabindex');
return _0x186a8c?parseInt(_0x186a8c,0xa):_0x49f63e['test'](_0x43eef2['nodeName'])||_0x6dc005['test'](_0x43eef2['nodeName'])&&_0x43eef2['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x8ab670['optSelected']||(_0x233d50['propHooks']['selected']={
'get':function(_0x3d4952){
return _0x3d4952=_0x3d4952['parentNode'],(_0x3d4952&&_0x3d4952['parentNode']&&_0x3d4952['parentNode']['selectedIndex'],null);

},'set':function(_0xc2ceb4){
_0xc2ceb4=_0xc2ceb4['parentNode'],_0xc2ceb4&&(_0xc2ceb4['selectedIndex'],_0xc2ceb4['parentNode']&&_0xc2ceb4['parentNode']['selectedIndex']);

}
}),_0x233d50['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x233d50['propFix'][this['toLowerCase']()]=this;

}),_0x233d50['fn']['extend']({
'addClass':function(_0x3f0b66){
var _0x5ad5e6,_0x46c1d1,_0x2a3d9f,_0xe61b14,_0x2fe6e9,_0x4d1f84,_0x3e1fa7=0x0;
if(_0x233d50['isFunction'](_0x3f0b66))return this['each'](function(_0x142eca){
_0x233d50(this)['addClass'](_0x3f0b66['call'](this,_0x142eca,_0x1f5331(this)));

});
if('string'==typeof _0x3f0b66&&_0x3f0b66){
for(_0x5ad5e6=_0x3f0b66['match'](_0x3e2b7c)||[];
_0x46c1d1=this[_0x3e1fa7++];
)if(_0xe61b14=_0x1f5331(_0x46c1d1),_0x2a3d9f=0x1===_0x46c1d1['nodeType']&&'\x20'+_0xf7ad6d(_0xe61b14)+'\x20'){
for(_0x4d1f84=0x0;
_0x2fe6e9=_0x5ad5e6[_0x4d1f84++];
)0x0>_0x2a3d9f['indexOf']('\x20'+_0x2fe6e9+'\x20')&&(_0x2a3d9f+=_0x2fe6e9+'\x20');
_0x2a3d9f=_0xf7ad6d(_0x2a3d9f),_0xe61b14!==_0x2a3d9f&&_0x46c1d1['setAttribute']('class',_0x2a3d9f);

}
}return this;

},'removeClass':function(_0x15995b){
var _0x284de8,_0x42856a,_0x69e65b,_0x40835d,_0x312ef7,_0xad1282,_0xf19a85=0x0;
if(_0x233d50['isFunction'](_0x15995b))return this['each'](function(_0x3503d7){
_0x233d50(this)['removeClass'](_0x15995b['call'](this,_0x3503d7,_0x1f5331(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x15995b&&_0x15995b){
for(_0x284de8=_0x15995b['match'](_0x3e2b7c)||[];
_0x42856a=this[_0xf19a85++];
)if(_0x40835d=_0x1f5331(_0x42856a),_0x69e65b=0x1===_0x42856a['nodeType']&&'\x20'+_0xf7ad6d(_0x40835d)+'\x20'){
for(_0xad1282=0x0;
_0x312ef7=_0x284de8[_0xad1282++];
)for(;
-0x1<_0x69e65b['indexOf']('\x20'+_0x312ef7+'\x20');
)_0x69e65b=_0x69e65b['replace']('\x20'+_0x312ef7+'\x20','\x20');
_0x69e65b=_0xf7ad6d(_0x69e65b),_0x40835d!==_0x69e65b&&_0x42856a['setAttribute']('class',_0x69e65b);

}
}return this;

},'toggleClass':function(_0x3c16e4,_0x3fd1cc){
var _0x51a885=typeof _0x3c16e4;
return'boolean'==typeof _0x3fd1cc&&'string'===_0x51a885?_0x3fd1cc?this['addClass'](_0x3c16e4):this['removeClass'](_0x3c16e4):_0x233d50['isFunction'](_0x3c16e4)?this['each'](function(_0x108a9c){
_0x233d50(this)['toggleClass'](_0x3c16e4['call'](this,_0x108a9c,_0x1f5331(this),_0x3fd1cc),_0x3fd1cc);

}):this['each'](function(){
var _0xd828ef,_0x319aa2,_0x34f167,_0x179243;
if('string'===_0x51a885){
_0x319aa2=0x0,_0x34f167=_0x233d50(this);
for(_0x179243=_0x3c16e4['match'](_0x3e2b7c)||[];
_0xd828ef=_0x179243[_0x319aa2++];
)_0x34f167['hasClass'](_0xd828ef)?_0x34f167['removeClass'](_0xd828ef):_0x34f167['addClass'](_0xd828ef);

}else void 0x0!==_0x3c16e4&&'boolean'!==_0x51a885||(_0xd828ef=_0x1f5331(this),_0xd828ef&&_0x5dbda3['set'](this,'__className__',_0xd828ef),this['setAttribute']&&this['setAttribute']('class',_0xd828ef||!0x1===_0x3c16e4?'':_0x5dbda3['get'](this,'__className__')||''));

});

},'hasClass':function(_0x109228){
var _0x2aac8a,_0x4b3c22=0x0;
for(_0x109228='\x20'+_0x109228+'\x20';
_0x2aac8a=this[_0x4b3c22++];
)if(0x1===_0x2aac8a['nodeType']&&-0x1<('\x20'+_0xf7ad6d(_0x1f5331(_0x2aac8a))+'\x20')['indexOf'](_0x109228))return!0x0;
return!0x1;

}
});
var _0x37a644=/\r/g;
_0x233d50['fn']['extend']({
'val':function(_0x3b876e){
var _0x5ac857,_0x4bd490,_0x422acc,_0x45e66b=this[0x0];
if(arguments['length'])return _0x422acc=_0x233d50['isFunction'](_0x3b876e),this['each'](function(_0x3ecf39){
var _0x3f3fb4;
0x1===this['nodeType']&&(_0x3f3fb4=_0x422acc?_0x3b876e['call'](this,_0x3ecf39,_0x233d50(this)['val']()):_0x3b876e,null==_0x3f3fb4?_0x3f3fb4='':'number'==typeof _0x3f3fb4?_0x3f3fb4+='':Array['isArray'](_0x3f3fb4)&&(_0x3f3fb4=_0x233d50['map'](_0x3f3fb4,function(_0x24d83e){
return null==_0x24d83e?'':_0x24d83e+'';

})),_0x5ac857=_0x233d50['valHooks'][this['type']]||_0x233d50['valHooks'][this['nodeName']['toLowerCase']()],_0x5ac857&&'set'in _0x5ac857&&void 0x0!==_0x5ac857['set'](this,_0x3f3fb4,'value')||(this['value']=_0x3f3fb4));

});
if(_0x45e66b)return _0x5ac857=_0x233d50['valHooks'][_0x45e66b['type']]||_0x233d50['valHooks'][_0x45e66b['nodeName']['toLowerCase']()],_0x5ac857&&'get'in _0x5ac857&&void 0x0!==(_0x4bd490=_0x5ac857['get'](_0x45e66b,'value'))?_0x4bd490:(_0x4bd490=_0x45e66b['value'],'string'==typeof _0x4bd490?_0x4bd490['replace'](_0x37a644,''):null==_0x4bd490?'':_0x4bd490);

}
}),_0x233d50['extend']({
'valHooks':{
'option':{
'get':function(_0x1ede46){
var _0xd758f4=_0x233d50['find']['attr'](_0x1ede46,'value');
return null!=_0xd758f4?_0xd758f4:_0xf7ad6d(_0x233d50['text'](_0x1ede46));

}
},'select':{
'get':function(_0x336b4d){
var _0xc085a7,_0x34e66b,_0x170a6e=_0x336b4d['options'],_0x105f5e=_0x336b4d['selectedIndex'],_0x4e47f9='select-one'===_0x336b4d['type'],_0x413f4b=_0x4e47f9?null:[],_0x1ce1e5=_0x4e47f9?_0x105f5e+0x1:_0x170a6e['length'];
for(_0x34e66b=0x0>_0x105f5e?_0x1ce1e5:_0x4e47f9?_0x105f5e:0x0;
_0x34e66b<_0x1ce1e5;
_0x34e66b++)if(_0xc085a7=_0x170a6e[_0x34e66b],(_0xc085a7['selected']||_0x34e66b===_0x105f5e)&&!_0xc085a7['disabled']&&(!_0xc085a7['parentNode']['disabled']||!_0x537bc8(_0xc085a7['parentNode'],'optgroup'))){
if(_0x336b4d=_0x233d50(_0xc085a7)['val'](),_0x4e47f9)return _0x336b4d;
_0x413f4b['push'](_0x336b4d);

}return _0x413f4b;

},'set':function(_0x37eda9,_0x534a5e){
for(var _0x1c94ac,_0x22da86,_0x51fb67=_0x37eda9['options'],_0x4988c3=_0x233d50['makeArray'](_0x534a5e),_0x3a0afd=_0x51fb67['length'];
_0x3a0afd--;
)_0x22da86=_0x51fb67[_0x3a0afd],(_0x22da86['selected']=-0x1<_0x233d50['inArray'](_0x233d50['valHooks']['option']['get'](_0x22da86),_0x4988c3))&&(_0x1c94ac=!0x0);
return _0x1c94ac||(_0x37eda9['selectedIndex']=-0x1),_0x4988c3;

}
}
}
}),_0x233d50['each'](['radio','checkbox'],function(){
_0x233d50['valHooks'][this]={
'set':function(_0x3c24e2,_0x1dc8b8){
if(Array['isArray'](_0x1dc8b8))return _0x3c24e2['checked']=-0x1<_0x233d50['inArray'](_0x233d50(_0x3c24e2)['val'](),_0x1dc8b8);

}
},_0x8ab670['checkOn']||(_0x233d50['valHooks'][this]['get']=function(_0x175d3a){
return null===_0x175d3a['getAttribute']('value')?'on':_0x175d3a['value'];

});

});
var _0x1fe400=/^(?:focusinfocus|focusoutblur)$/;
_0x233d50['extend'](_0x233d50['event'],{
'trigger':function(_0x3861c8,_0x805ab9,_0x2f1e88,_0x3bda91){
var _0x106a62,_0x8b7aff,_0x2c9150,_0x207db8,_0x3eafed,_0x1058e0,_0x300b80,_0x57069e=[_0x2f1e88||_0xf51a59],_0x2b4023=_0x49f6c4['call'](_0x3861c8,'type')?_0x3861c8['type']:_0x3861c8;
_0x106a62=_0x49f6c4['call'](_0x3861c8,'namespace')?_0x3861c8['namespace']['split']('.'):[];
if(_0x8b7aff=_0x2c9150=_0x2f1e88=_0x2f1e88||_0xf51a59,0x3!==_0x2f1e88['nodeType']&&0x8!==_0x2f1e88['nodeType']&&!_0x1fe400['test'](_0x2b4023+_0x233d50['event']['triggered'])&&(-0x1<_0x2b4023['indexOf']('.')&&(_0x106a62=_0x2b4023['split']('.'),_0x2b4023=_0x106a62['shift'](),_0x106a62['sort']()),_0x3eafed=0x0>_0x2b4023['indexOf'](':')&&'on'+_0x2b4023,_0x3861c8=_0x3861c8[_0x233d50['expando']]?_0x3861c8:new _0x233d50['Event'](_0x2b4023,'object'==typeof _0x3861c8&&_0x3861c8),_0x3861c8['isTrigger']=_0x3bda91?0x2:0x3,_0x3861c8['namespace']=_0x106a62['join']('.'),_0x3861c8['rnamespace']=_0x3861c8['namespace']?RegExp('(^|\x5c.)'+_0x106a62['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x3861c8['result']=void 0x0,_0x3861c8['target']||(_0x3861c8['target']=_0x2f1e88),_0x805ab9=null==_0x805ab9?[_0x3861c8]:_0x233d50['makeArray'](_0x805ab9,[_0x3861c8]),_0x300b80=_0x233d50['event']['special'][_0x2b4023]||{

},_0x3bda91||!_0x300b80['trigger']||!0x1!==_0x300b80['trigger']['apply'](_0x2f1e88,_0x805ab9))){
if(!_0x3bda91&&!_0x300b80['noBubble']&&!_0x233d50['isWindow'](_0x2f1e88)){
_0x207db8=_0x300b80['delegateType']||_0x2b4023;
for(_0x1fe400['test'](_0x207db8+_0x2b4023)||(_0x8b7aff=_0x8b7aff['parentNode']);
_0x8b7aff;
_0x8b7aff=_0x8b7aff['parentNode'])_0x57069e['push'](_0x8b7aff),_0x2c9150=_0x8b7aff;
_0x2c9150===(_0x2f1e88['ownerDocument']||_0xf51a59)&&_0x57069e['push'](_0x2c9150['defaultView']||_0x2c9150['parentWindow']||_0x4f2fe5);

}for(_0x106a62=0x0;
(_0x8b7aff=_0x57069e[_0x106a62++])&&!_0x3861c8['isPropagationStopped']();
)_0x3861c8['type']=0x1<_0x106a62?_0x207db8:_0x300b80['bindType']||_0x2b4023,(_0x1058e0=(_0x5dbda3['get'](_0x8b7aff,'events')||{

})[_0x3861c8['type']]&&_0x5dbda3['get'](_0x8b7aff,'handle'))&&_0x1058e0['apply'](_0x8b7aff,_0x805ab9),(_0x1058e0=_0x3eafed&&_0x8b7aff[_0x3eafed])&&_0x1058e0['apply']&&_0xcf5ced(_0x8b7aff)&&(_0x3861c8['result']=_0x1058e0['apply'](_0x8b7aff,_0x805ab9),!0x1===_0x3861c8['result']&&_0x3861c8['preventDefault']());
return _0x3861c8['type']=_0x2b4023,_0x3bda91||_0x3861c8['isDefaultPrevented']()||_0x300b80['_default']&&!0x1!==_0x300b80['_default']['apply'](_0x57069e['pop'](),_0x805ab9)||!_0xcf5ced(_0x2f1e88)||_0x3eafed&&_0x233d50['isFunction'](_0x2f1e88[_0x2b4023])&&!_0x233d50['isWindow'](_0x2f1e88)&&(_0x2c9150=_0x2f1e88[_0x3eafed],_0x2c9150&&(_0x2f1e88[_0x3eafed]=null),_0x233d50['event']['triggered']=_0x2b4023,_0x2f1e88[_0x2b4023](),_0x233d50['event']['triggered']=void 0x0,_0x2c9150&&(_0x2f1e88[_0x3eafed]=_0x2c9150)),_0x3861c8['result'];

}
},'simulate':function(_0x33dbaf,_0x23ba45,_0x256d72){
_0x33dbaf=_0x233d50['extend'](new _0x233d50['Event'](),_0x256d72,{
'type':_0x33dbaf,'isSimulated':!0x0
}),_0x233d50['event']['trigger'](_0x33dbaf,null,_0x23ba45);

}
}),_0x233d50['fn']['extend']({
'trigger':function(_0x381331,_0xc97a6b){
return this['each'](function(){
_0x233d50['event']['trigger'](_0x381331,_0xc97a6b,this);

});

},'triggerHandler':function(_0x35385e,_0x1fe956){
var _0x5a37c4=this[0x0];
if(_0x5a37c4)return _0x233d50['event']['trigger'](_0x35385e,_0x1fe956,_0x5a37c4,!0x0);

}
}),_0x233d50['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x24ad11,_0x1b545d){
_0x233d50['fn'][_0x1b545d]=function(_0x57a0cd,_0x21fe70){
return 0x0<arguments['length']?this['on'](_0x1b545d,null,_0x57a0cd,_0x21fe70):this['trigger'](_0x1b545d);

};

}),_0x233d50['fn']['extend']({
'hover':function(_0x1c27d9,_0x4bc6ab){
return this['mouseenter'](_0x1c27d9)['mouseleave'](_0x4bc6ab||_0x1c27d9);

}
}),_0x8ab670['focusin']='onfocusin'in _0x4f2fe5,_0x8ab670['focusin']||_0x233d50['each']({
'focus':'focusin','blur':'focusout'
},function(_0x250099,_0x2c567e){
var _0x4c3c3c=function(_0x361faf){
_0x233d50['event']['simulate'](_0x2c567e,_0x361faf['target'],_0x233d50['event']['fix'](_0x361faf));

};
_0x233d50['event']['special'][_0x2c567e]={
'setup':function(){
var _0x35e503=this['ownerDocument']||this,_0x25ad93=_0x5dbda3['access'](_0x35e503,_0x2c567e);
_0x25ad93||_0x35e503['addEventListener'](_0x250099,_0x4c3c3c,!0x0),_0x5dbda3['access'](_0x35e503,_0x2c567e,(_0x25ad93||0x0)+0x1);

},'teardown':function(){
var _0x33caf1=this['ownerDocument']||this,_0x56db82=_0x5dbda3['access'](_0x33caf1,_0x2c567e)-0x1;
_0x56db82?_0x5dbda3['access'](_0x33caf1,_0x2c567e,_0x56db82):(_0x33caf1['removeEventListener'](_0x250099,_0x4c3c3c,!0x0),_0x5dbda3['remove'](_0x33caf1,_0x2c567e));

}
};

});
var _0x3aa7ba=_0x4f2fe5['location'],_0x8e18db=_0x233d50['now'](),_0x10bda4=/\?/;
_0x233d50['parseXML']=function(_0x2a5018){
var _0x25bca3;
if(!_0x2a5018||'string'!=typeof _0x2a5018)return null;
try{
_0x25bca3=new _0x4f2fe5['DOMParser']()['parseFromString'](_0x2a5018,'text/xml');

}catch(_0x983159){
_0x25bca3=void 0x0;

}return _0x25bca3&&!_0x25bca3['getElementsByTagName']('parsererror')['length']||_0x233d50['error']('Invalid\x20XML:\x20'+_0x2a5018),_0x25bca3;

};
var _0x4b4c56=/\[\]$/,_0x462dac=/\r?\n/g,_0x265fa2=/^(?:submit|button|image|reset|file)$/i,_0x1c6d8f=/^(?:input|select|textarea|keygen)/i;
_0x233d50['param']=function(_0x58ccae,_0x302d81){
var _0x1ed5dd,_0x54e95d=[],_0x131eb3=function(_0x10d6ba,_0x3aeb84){
var _0x32d8c6=_0x233d50['isFunction'](_0x3aeb84)?_0x3aeb84():_0x3aeb84;
_0x54e95d[_0x54e95d['length']]=encodeURIComponent(_0x10d6ba)+'='+encodeURIComponent(null==_0x32d8c6?'':_0x32d8c6);

};
if(Array['isArray'](_0x58ccae)||_0x58ccae['jquery']&&!_0x233d50['isPlainObject'](_0x58ccae))_0x233d50['each'](_0x58ccae,function(){
_0x131eb3(this['name'],this['value']);

});
else{
for(_0x1ed5dd in _0x58ccae)_0x18d744(_0x1ed5dd,_0x58ccae[_0x1ed5dd],_0x302d81,_0x131eb3);

}return _0x54e95d['join']('&');

},_0x233d50['fn']['extend']({
'serialize':function(){
return _0x233d50['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x5d5077=_0x233d50['prop'](this,'elements');
return _0x5d5077?_0x233d50['makeArray'](_0x5d5077):this;

})['filter'](function(){
var _0x1554c9=this['type'];
return this['name']&&!_0x233d50(this)['is'](':disabled')&&_0x1c6d8f['test'](this['nodeName'])&&!_0x265fa2['test'](_0x1554c9)&&(this['checked']||!_0x588e9a['test'](_0x1554c9));

})['map'](function(_0x8a4630,_0x1970c7){
var _0x4193cf=_0x233d50(this)['val']();
return null==_0x4193cf?null:Array['isArray'](_0x4193cf)?_0x233d50['map'](_0x4193cf,function(_0x55ced2){
return{
'name':_0x1970c7['name'],'value':_0x55ced2['replace'](_0x462dac,'\x0d\x0a')
};

}):{
'name':_0x1970c7['name'],'value':_0x4193cf['replace'](_0x462dac,'\x0d\x0a')
};

})['get']();

}
});
var _0x2e2219=/%20/g,_0x4e3fe1=/#.*$/,_0x381c47=/([?&])_=[^&]*/,_0x349daa=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x20878c=/^(?:GET|HEAD)$/,_0x9f31e8=/^\/\//,_0x1dc8a5={

},_0xab39cb={

},_0x1fe494='*/'['concat']('*'),_0x28a633=_0xf51a59['createElement']('a');
_0x28a633['href']=_0x3aa7ba['href'],_0x233d50['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x3aa7ba['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x3aa7ba['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x1fe494,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x233d50['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x455d9f,_0x32e5d0){
return _0x32e5d0?_0x4624d5(_0x4624d5(_0x455d9f,_0x233d50['ajaxSettings']),_0x32e5d0):_0x4624d5(_0x233d50['ajaxSettings'],_0x455d9f);

},'ajaxPrefilter':_0x5c8f72(_0x1dc8a5),'ajaxTransport':_0x5c8f72(_0xab39cb),'ajax':function(_0x2cf84f,_0xaeb7cb){
function _0x36a63a(_0x337752,_0x283c9d,_0x1d0976,_0x132717){
var _0x2e8bff,_0x5c1778,_0x2aaa67,_0x1a9401,_0x1d19bc=_0x283c9d;
if(!_0x505e63){
_0x505e63=!0x0,_0x595350&&_0x4f2fe5['clearTimeout'](_0x595350),_0x186ed9=void 0x0,_0x2b22b5=_0x132717||'',_0x1a6989['readyState']=0x0<_0x337752?0x4:0x0,_0x132717=0xc8<=_0x337752&&0x12c>_0x337752||0x130===_0x337752;
if(_0x1d0976){
_0x2aaa67=_0x1f2338;
for(var _0x3fedc5=_0x1a6989,_0x16bb4c,_0x4b765f,_0x5a038e,_0x33a932,_0x12e68d=_0x2aaa67['contents'],_0x5d5708=_0x2aaa67['dataTypes'];
'*'===_0x5d5708[0x0];
)_0x5d5708['shift'](),void 0x0===_0x16bb4c&&(_0x16bb4c=_0x2aaa67['mimeType']||_0x3fedc5['getResponseHeader']('Content-Type'));
if(_0x16bb4c){
for(_0x4b765f in _0x12e68d)if(_0x12e68d[_0x4b765f]&&_0x12e68d[_0x4b765f]['test'](_0x16bb4c)){
_0x5d5708['unshift'](_0x4b765f);
break;

}
}if(_0x5d5708[0x0]in _0x1d0976)_0x5a038e=_0x5d5708[0x0];
else{
for(_0x4b765f in _0x1d0976){
if(!_0x5d5708[0x0]||_0x2aaa67['converters'][_0x4b765f+'\x20'+_0x5d5708[0x0]]){
_0x5a038e=_0x4b765f;
break;

}_0x33a932||(_0x33a932=_0x4b765f);

}_0x5a038e=_0x5a038e||_0x33a932;

}_0x2aaa67=_0x1d0976=_0x5a038e?(_0x5a038e!==_0x5d5708[0x0]&&_0x5d5708['unshift'](_0x5a038e),_0x1d0976[_0x5a038e]):void 0x0;

}var _0x3a1d6f;
_0x5d2756:{
_0x1d0976=_0x1f2338,_0x16bb4c=_0x2aaa67,_0x4b765f=_0x1a6989,_0x5a038e=_0x132717;
var _0x5b0fe9,_0x5ba20d,_0x2c907d;
_0x2aaa67={

},_0x3fedc5=_0x1d0976['dataTypes']['slice']();
if(_0x3fedc5[0x1]){
for(_0x5b0fe9 in _0x1d0976['converters'])_0x2aaa67[_0x5b0fe9['toLowerCase']()]=_0x1d0976['converters'][_0x5b0fe9];

}for(_0x33a932=_0x3fedc5['shift']();
_0x33a932;
)if(_0x1d0976['responseFields'][_0x33a932]&&(_0x4b765f[_0x1d0976['responseFields'][_0x33a932]]=_0x16bb4c),!_0x2c907d&&_0x5a038e&&_0x1d0976['dataFilter']&&(_0x16bb4c=_0x1d0976['dataFilter'](_0x16bb4c,_0x1d0976['dataType'])),_0x2c907d=_0x33a932,_0x33a932=_0x3fedc5['shift']()){
if('*'===_0x33a932)_0x33a932=_0x2c907d;
else{
if('*'!==_0x2c907d&&_0x2c907d!==_0x33a932){
if(_0x5b0fe9=_0x2aaa67[_0x2c907d+'\x20'+_0x33a932]||_0x2aaa67['*\x20'+_0x33a932],!_0x5b0fe9){
for(_0x3a1d6f in _0x2aaa67)if(_0x5ba20d=_0x3a1d6f['split']('\x20'),_0x5ba20d[0x1]===_0x33a932&&(_0x5b0fe9=_0x2aaa67[_0x2c907d+'\x20'+_0x5ba20d[0x0]]||_0x2aaa67['*\x20'+_0x5ba20d[0x0]])){
!0x0===_0x5b0fe9?_0x5b0fe9=_0x2aaa67[_0x3a1d6f]:!0x0!==_0x2aaa67[_0x3a1d6f]&&(_0x33a932=_0x5ba20d[0x0],_0x3fedc5['unshift'](_0x5ba20d[0x1]));
break;

}
}if(!0x0!==_0x5b0fe9){
if(_0x5b0fe9&&_0x1d0976['throws'])_0x16bb4c=_0x5b0fe9(_0x16bb4c);
else try{
_0x16bb4c=_0x5b0fe9(_0x16bb4c);

}catch(_0x3b82c7){
_0x3a1d6f={
'state':'parsererror','error':_0x5b0fe9?_0x3b82c7:'No\x20conversion\x20from\x20'+_0x2c907d+'\x20to\x20'+_0x33a932
};
break _0x5d2756;

}
}
}
}
}_0x3a1d6f={
'state':'success','data':_0x16bb4c
};

}_0x2aaa67=_0x3a1d6f,_0x132717?(_0x1f2338['ifModified']&&(_0x1a9401=_0x1a6989['getResponseHeader']('Last-Modified'),_0x1a9401&&(_0x233d50['lastModified'][_0x4d7f3a]=_0x1a9401),_0x1a9401=_0x1a6989['getResponseHeader']('etag'),_0x1a9401&&(_0x233d50['etag'][_0x4d7f3a]=_0x1a9401)),0xcc===_0x337752||'HEAD'===_0x1f2338['type']?_0x1d19bc='nocontent':0x130===_0x337752?_0x1d19bc='notmodified':(_0x1d19bc=_0x2aaa67['state'],_0x2e8bff=_0x2aaa67['data'],_0x5c1778=_0x2aaa67['error'],_0x132717=!_0x5c1778)):(_0x5c1778=_0x1d19bc,!_0x337752&&_0x1d19bc||(_0x1d19bc='error',0x0>_0x337752&&(_0x337752=0x0))),_0x1a6989['status']=_0x337752,_0x1a6989['statusText']=(_0x283c9d||_0x1d19bc)+'',_0x132717?_0x3a336b['resolveWith'](_0x482780,[_0x2e8bff,_0x1d19bc,_0x1a6989]):_0x3a336b['rejectWith'](_0x482780,[_0x1a6989,_0x1d19bc,_0x5c1778]),_0x1a6989['statusCode'](_0x4a3733),_0x4a3733=void 0x0,_0x529e42&&_0x909003['trigger'](_0x132717?'ajaxSuccess':'ajaxError',[_0x1a6989,_0x1f2338,_0x132717?_0x2e8bff:_0x5c1778]),_0x1c00ea['fireWith'](_0x482780,[_0x1a6989,_0x1d19bc]),_0x529e42&&(_0x909003['trigger']('ajaxComplete',[_0x1a6989,_0x1f2338]),--_0x233d50['active']||_0x233d50['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x2cf84f&&(_0xaeb7cb=_0x2cf84f,_0x2cf84f=void 0x0),_0xaeb7cb=_0xaeb7cb||{

};
var _0x186ed9,_0x4d7f3a,_0x2b22b5,_0x529b91,_0x595350,_0x16b2ea,_0x505e63,_0x529e42,_0x47808f,_0x20ff53,_0x1f2338=_0x233d50['ajaxSetup']({

},_0xaeb7cb),_0x482780=_0x1f2338['context']||_0x1f2338,_0x909003=_0x1f2338['context']&&(_0x482780['nodeType']||_0x482780['jquery'])?_0x233d50(_0x482780):_0x233d50['event'],_0x3a336b=_0x233d50['Deferred'](),_0x1c00ea=_0x233d50['Callbacks']('once\x20memory'),_0x4a3733=_0x1f2338['statusCode']||{

},_0x466f24={

},_0x351ae0={

},_0x3d1d62='canceled',_0x1a6989={
'readyState':0x0,'getResponseHeader':function(_0x147581){
var _0x44ad8b;
if(_0x505e63){
if(!_0x529b91){
for(_0x529b91={

};
_0x44ad8b=_0x349daa['exec'](_0x2b22b5);
)_0x529b91[_0x44ad8b[0x1]['toLowerCase']()]=_0x44ad8b[0x2];

}_0x44ad8b=_0x529b91[_0x147581['toLowerCase']()];

}return null==_0x44ad8b?null:_0x44ad8b;

},'getAllResponseHeaders':function(){
return _0x505e63?_0x2b22b5:null;

},'setRequestHeader':function(_0x1b26fb,_0x37f317){
return null==_0x505e63&&(_0x1b26fb=_0x351ae0[_0x1b26fb['toLowerCase']()]=_0x351ae0[_0x1b26fb['toLowerCase']()]||_0x1b26fb,_0x466f24[_0x1b26fb]=_0x37f317),this;

},'overrideMimeType':function(_0x3c1dd1){
return null==_0x505e63&&(_0x1f2338['mimeType']=_0x3c1dd1),this;

},'statusCode':function(_0x435f79){
var _0x2bd55c;
if(_0x435f79){
if(_0x505e63)_0x1a6989['always'](_0x435f79[_0x1a6989['status']]);
else{
for(_0x2bd55c in _0x435f79)_0x4a3733[_0x2bd55c]=[_0x4a3733[_0x2bd55c],_0x435f79[_0x2bd55c]];

}
}return this;

},'abort':function(_0x241c2f){
return _0x241c2f=_0x241c2f||_0x3d1d62,(_0x186ed9&&_0x186ed9['abort'](_0x241c2f),_0x36a63a(0x0,_0x241c2f),this);

}
};
if(_0x3a336b['promise'](_0x1a6989),_0x1f2338['url']=((_0x2cf84f||_0x1f2338['url']||_0x3aa7ba['href'])+'')['replace'](_0x9f31e8,_0x3aa7ba['protocol']+'//'),_0x1f2338['type']=_0xaeb7cb['method']||_0xaeb7cb['type']||_0x1f2338['method']||_0x1f2338['type'],_0x1f2338['dataTypes']=(_0x1f2338['dataType']||'*')['toLowerCase']()['match'](_0x3e2b7c)||[''],null==_0x1f2338['crossDomain']){
_0x16b2ea=_0xf51a59['createElement']('a');
try{
_0x16b2ea['href']=_0x1f2338['url'],_0x16b2ea['href']=_0x16b2ea['href'],_0x1f2338['crossDomain']=_0x28a633['protocol']+'//'+_0x28a633['host']!=_0x16b2ea['protocol']+'//'+_0x16b2ea['host'];

}catch(_0x10fc5f){
_0x1f2338['crossDomain']=!0x0;

}
}if(_0x1f2338['data']&&_0x1f2338['processData']&&'string'!=typeof _0x1f2338['data']&&(_0x1f2338['data']=_0x233d50['param'](_0x1f2338['data'],_0x1f2338['traditional'])),_0x1135ea(_0x1dc8a5,_0x1f2338,_0xaeb7cb,_0x1a6989),_0x505e63)return _0x1a6989;
(_0x529e42=_0x233d50['event']&&_0x1f2338['global'])&&0x0===_0x233d50['active']++&&_0x233d50['event']['trigger']('ajaxStart'),_0x1f2338['type']=_0x1f2338['type']['toUpperCase'](),_0x1f2338['hasContent']=!_0x20878c['test'](_0x1f2338['type']),_0x4d7f3a=_0x1f2338['url']['replace'](_0x4e3fe1,''),_0x1f2338['hasContent']?_0x1f2338['data']&&_0x1f2338['processData']&&0x0===(_0x1f2338['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x1f2338['data']=_0x1f2338['data']['replace'](_0x2e2219,'+')):(_0x20ff53=_0x1f2338['url']['slice'](_0x4d7f3a['length']),_0x1f2338['data']&&(_0x4d7f3a+=(_0x10bda4['test'](_0x4d7f3a)?'&':'?')+_0x1f2338['data'],delete _0x1f2338['data']),!0x1===_0x1f2338['cache']&&(_0x4d7f3a=_0x4d7f3a['replace'](_0x381c47,'$1'),_0x20ff53=(_0x10bda4['test'](_0x4d7f3a)?'&':'?')+'_='+_0x8e18db++ +_0x20ff53),_0x1f2338['url']=_0x4d7f3a+_0x20ff53),_0x1f2338['ifModified']&&(_0x233d50['lastModified'][_0x4d7f3a]&&_0x1a6989['setRequestHeader']('If-Modified-Since',_0x233d50['lastModified'][_0x4d7f3a]),_0x233d50['etag'][_0x4d7f3a]&&_0x1a6989['setRequestHeader']('If-None-Match',_0x233d50['etag'][_0x4d7f3a])),(_0x1f2338['data']&&_0x1f2338['hasContent']&&!0x1!==_0x1f2338['contentType']||_0xaeb7cb['contentType'])&&_0x1a6989['setRequestHeader']('Content-Type',_0x1f2338['contentType']),_0x1a6989['setRequestHeader']('Accept',_0x1f2338['dataTypes'][0x0]&&_0x1f2338['accepts'][_0x1f2338['dataTypes'][0x0]]?_0x1f2338['accepts'][_0x1f2338['dataTypes'][0x0]]+('*'!==_0x1f2338['dataTypes'][0x0]?',\x20'+_0x1fe494+';
\x20q=0.01':''):_0x1f2338['accepts']['*']);
for(_0x47808f in _0x1f2338['headers'])_0x1a6989['setRequestHeader'](_0x47808f,_0x1f2338['headers'][_0x47808f]);
if(_0x1f2338['beforeSend']&&(!0x1===_0x1f2338['beforeSend']['call'](_0x482780,_0x1a6989,_0x1f2338)||_0x505e63))return _0x1a6989['abort']();
if(_0x3d1d62='abort',_0x1c00ea['add'](_0x1f2338['complete']),_0x1a6989['done'](_0x1f2338['success']),_0x1a6989['fail'](_0x1f2338['error']),_0x186ed9=_0x1135ea(_0xab39cb,_0x1f2338,_0xaeb7cb,_0x1a6989)){
if(_0x1a6989['readyState']=0x1,_0x529e42&&_0x909003['trigger']('ajaxSend',[_0x1a6989,_0x1f2338]),_0x505e63)return _0x1a6989;
_0x1f2338['async']&&0x0<_0x1f2338['timeout']&&(_0x595350=_0x4f2fe5['setTimeout'](function(){
_0x1a6989['abort']('timeout');

},_0x1f2338['timeout']));
try{
_0x505e63=!0x1,_0x186ed9['send'](_0x466f24,_0x36a63a);

}catch(_0x42d6ea){
if(_0x505e63)throw _0x42d6ea;
_0x36a63a(-0x1,_0x42d6ea);

}
}else _0x36a63a(-0x1,'No\x20Transport');
return _0x1a6989;

},'getJSON':function(_0x38437d,_0x3b9ee1,_0x395116){
return _0x233d50['get'](_0x38437d,_0x3b9ee1,_0x395116,'json');

},'getScript':function(_0x7c1184,_0x3fad67){
return _0x233d50['get'](_0x7c1184,void 0x0,_0x3fad67,'script');

}
}),_0x233d50['each'](['get','post'],function(_0x5e4810,_0xf5d58e){
_0x233d50[_0xf5d58e]=function(_0x4cf802,_0x26580,_0x32a44a,_0x20ee04){
return _0x233d50['isFunction'](_0x26580)&&(_0x20ee04=_0x20ee04||_0x32a44a,_0x32a44a=_0x26580,_0x26580=void 0x0),_0x233d50['ajax'](_0x233d50['extend']({
'url':_0x4cf802,'type':_0xf5d58e,'dataType':_0x20ee04,'data':_0x26580,'success':_0x32a44a
},_0x233d50['isPlainObject'](_0x4cf802)&&_0x4cf802));

};

}),_0x233d50['_evalUrl']=function(_0x244297){
return _0x233d50['ajax']({
'url':_0x244297,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x233d50['fn']['extend']({
'wrapAll':function(_0x54376c){
var _0x4fb5ab;
return this[0x0]&&(_0x233d50['isFunction'](_0x54376c)&&(_0x54376c=_0x54376c['call'](this[0x0])),_0x4fb5ab=_0x233d50(_0x54376c,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x4fb5ab['insertBefore'](this[0x0]),_0x4fb5ab['map'](function(){
for(var _0x45a24e=this;
_0x45a24e['firstElementChild'];
)_0x45a24e=_0x45a24e['firstElementChild'];
return _0x45a24e;

})['append'](this)),this;

},'wrapInner':function(_0x195d80){
return _0x233d50['isFunction'](_0x195d80)?this['each'](function(_0x4ae313){
_0x233d50(this)['wrapInner'](_0x195d80['call'](this,_0x4ae313));

}):this['each'](function(){
var _0x2e2929=_0x233d50(this),_0x115918=_0x2e2929['contents']();
_0x115918['length']?_0x115918['wrapAll'](_0x195d80):_0x2e2929['append'](_0x195d80);

});

},'wrap':function(_0x502ebf){
var _0xb79a29=_0x233d50['isFunction'](_0x502ebf);
return this['each'](function(_0x12ca10){
_0x233d50(this)['wrapAll'](_0xb79a29?_0x502ebf['call'](this,_0x12ca10):_0x502ebf);

});

},'unwrap':function(_0x2bb6d0){
return this['parent'](_0x2bb6d0)['not']('body')['each'](function(){
_0x233d50(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x233d50['expr']['pseudos']['hidden']=function(_0x598c0a){
return!_0x233d50['expr']['pseudos']['visible'](_0x598c0a);

},_0x233d50['expr']['pseudos']['visible']=function(_0x5f09f0){
return!(!_0x5f09f0['offsetWidth']&&!_0x5f09f0['offsetHeight']&&!_0x5f09f0['getClientRects']()['length']);

},_0x233d50['ajaxSettings']['xhr']=function(){
try{
return new _0x4f2fe5['XMLHttpRequest']();

}catch(_0x1f74a2){

}
};
var _0x463850={
'0':0xc8,0x4c7:0xcc
},_0x5f3818=_0x233d50['ajaxSettings']['xhr']();
_0x8ab670['cors']=!!_0x5f3818&&'withCredentials'in _0x5f3818,_0x8ab670['ajax']=_0x5f3818=!!_0x5f3818,_0x233d50['ajaxTransport'](function(_0x5319da){
var _0x1d17ef,_0x474680;
if(_0x8ab670['cors']||_0x5f3818&&!_0x5319da['crossDomain'])return{
'send':function(_0x4c2675,_0x4004d6){
var _0x132578,_0x10b4eb=_0x5319da['xhr']();
if(_0x10b4eb['open'](_0x5319da['type'],_0x5319da['url'],_0x5319da['async'],_0x5319da['username'],_0x5319da['password']),_0x5319da['xhrFields']){
for(_0x132578 in _0x5319da['xhrFields'])_0x10b4eb[_0x132578]=_0x5319da['xhrFields'][_0x132578];

}_0x5319da['mimeType']&&_0x10b4eb['overrideMimeType']&&_0x10b4eb['overrideMimeType'](_0x5319da['mimeType']),_0x5319da['crossDomain']||_0x4c2675['X-Requested-With']||(_0x4c2675['X-Requested-With']='XMLHttpRequest');
for(_0x132578 in _0x4c2675)_0x10b4eb['setRequestHeader'](_0x132578,_0x4c2675[_0x132578]);
_0x1d17ef=function(_0x576406){
return function(){
_0x1d17ef&&(_0x1d17ef=_0x474680=_0x10b4eb['onload']=_0x10b4eb['onerror']=_0x10b4eb['onabort']=_0x10b4eb['onreadystatechange']=null,'abort'===_0x576406?_0x10b4eb['abort']():'error'===_0x576406?'number'!=typeof _0x10b4eb['status']?_0x4004d6(0x0,'error'):_0x4004d6(_0x10b4eb['status'],_0x10b4eb['statusText']):_0x4004d6(_0x463850[_0x10b4eb['status']]||_0x10b4eb['status'],_0x10b4eb['statusText'],'text'!==(_0x10b4eb['responseType']||'text')||'string'!=typeof _0x10b4eb['responseText']?{
'binary':_0x10b4eb['response']
}:{
'text':_0x10b4eb['responseText']
},_0x10b4eb['getAllResponseHeaders']()));

};

},_0x10b4eb['onload']=_0x1d17ef(),_0x474680=_0x10b4eb['onerror']=_0x1d17ef('error'),void 0x0!==_0x10b4eb['onabort']?_0x10b4eb['onabort']=_0x474680:_0x10b4eb['onreadystatechange']=function(){
0x4===_0x10b4eb['readyState']&&_0x4f2fe5['setTimeout'](function(){
_0x1d17ef&&_0x474680();

});

},_0x1d17ef=_0x1d17ef('abort');
try{
_0x10b4eb['send'](_0x5319da['hasContent']&&_0x5319da['data']||null);

}catch(_0x53f3af){
if(_0x1d17ef)throw _0x53f3af;

}
},'abort':function(){
_0x1d17ef&&_0x1d17ef();

}
};

}),_0x233d50['ajaxPrefilter'](function(_0x1648ea){
_0x1648ea['crossDomain']&&(_0x1648ea['contents']['script']=!0x1);

}),_0x233d50['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0xd3795c){
return _0x233d50['globalEval'](_0xd3795c),_0xd3795c;

}
}
}),_0x233d50['ajaxPrefilter']('script',function(_0x3d9a2a){
void 0x0===_0x3d9a2a['cache']&&(_0x3d9a2a['cache']=!0x1),_0x3d9a2a['crossDomain']&&(_0x3d9a2a['type']='GET');

}),_0x233d50['ajaxTransport']('script',function(_0x1b2b70){
if(_0x1b2b70['crossDomain']){
var _0x4adf0a,_0x488537;
return{
'send':function(_0x121fae,_0x5e855c){
_0x4adf0a=_0x233d50('<script>')['prop']({
'charset':_0x1b2b70['scriptCharset'],'src':_0x1b2b70['url']
})['on']('load\x20error',_0x488537=function(_0x31b064){
_0x4adf0a['remove'](),_0x488537=null,_0x31b064&&_0x5e855c('error'===_0x31b064['type']?0x194:0xc8,_0x31b064['type']);

}),_0xf51a59['head']['appendChild'](_0x4adf0a[0x0]);

},'abort':function(){
_0x488537&&_0x488537();

}
};

}
});
var _0x24fae5=[],_0x5c8e91=/(=)\?(?=&|$)|\?\?/;
_0x233d50['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x3d8d92=_0x24fae5['pop']()||_0x233d50['expando']+'_'+_0x8e18db++;
return this[_0x3d8d92]=!0x0,_0x3d8d92;

}
}),_0x233d50['ajaxPrefilter']('json\x20jsonp',function(_0xace7a0,_0x4fa8e3,_0x5e2897){
var _0x225ba8,_0x5cbc4b,_0x44f915,_0x335d3f=!0x1!==_0xace7a0['jsonp']&&(_0x5c8e91['test'](_0xace7a0['url'])?'url':'string'==typeof _0xace7a0['data']&&0x0===(_0xace7a0['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x5c8e91['test'](_0xace7a0['data'])&&'data');
if(_0x335d3f||'jsonp'===_0xace7a0['dataTypes'][0x0])return _0x225ba8=_0xace7a0['jsonpCallback']=_0x233d50['isFunction'](_0xace7a0['jsonpCallback'])?_0xace7a0['jsonpCallback']():_0xace7a0['jsonpCallback'],_0x335d3f?_0xace7a0[_0x335d3f]=_0xace7a0[_0x335d3f]['replace'](_0x5c8e91,'$1'+_0x225ba8):!0x1!==_0xace7a0['jsonp']&&(_0xace7a0['url']+=(_0x10bda4['test'](_0xace7a0['url'])?'&':'?')+_0xace7a0['jsonp']+'='+_0x225ba8),_0xace7a0['converters']['script\x20json']=function(){
return _0x44f915||_0x233d50['error'](_0x225ba8+'\x20was\x20not\x20called'),_0x44f915[0x0];

},_0xace7a0['dataTypes'][0x0]='json',_0x5cbc4b=_0x4f2fe5[_0x225ba8],_0x4f2fe5[_0x225ba8]=function(){
_0x44f915=arguments;

},_0x5e2897['always'](function(){
void 0x0===_0x5cbc4b?_0x233d50(_0x4f2fe5)['removeProp'](_0x225ba8):_0x4f2fe5[_0x225ba8]=_0x5cbc4b,_0xace7a0[_0x225ba8]&&(_0xace7a0['jsonpCallback']=_0x4fa8e3['jsonpCallback'],_0x24fae5['push'](_0x225ba8)),_0x44f915&&_0x233d50['isFunction'](_0x5cbc4b)&&_0x5cbc4b(_0x44f915[0x0]),_0x44f915=_0x5cbc4b=void 0x0;

}),'script';

});
var _0xcbd90a=_0x8ab670,_0x13e505,_0x194ccf=_0xf51a59['implementation']['createHTMLDocument']('')['body'];
_0x13e505=(_0x194ccf['innerHTML']='<form></form><form></form>',0x2===_0x194ccf['childNodes']['length']),_0xcbd90a['createHTMLDocument']=_0x13e505,_0x233d50['parseHTML']=function(_0x5a9a19,_0x501ae7,_0x14cd0b){
if('string'!=typeof _0x5a9a19)return[];
'boolean'==typeof _0x501ae7&&(_0x14cd0b=_0x501ae7,_0x501ae7=!0x1);
var _0x44be69,_0x1980ac,_0x83ed5b;
return _0x501ae7||(_0x8ab670['createHTMLDocument']?(_0x501ae7=_0xf51a59['implementation']['createHTMLDocument'](''),_0x44be69=_0x501ae7['createElement']('base'),_0x44be69['href']=_0xf51a59['location']['href'],_0x501ae7['head']['appendChild'](_0x44be69)):_0x501ae7=_0xf51a59),_0x1980ac=_0x5a63ed['exec'](_0x5a9a19),_0x83ed5b=!_0x14cd0b&&[],_0x1980ac?[_0x501ae7['createElement'](_0x1980ac[0x1])]:(_0x1980ac=_0x207a84([_0x5a9a19],_0x501ae7,_0x83ed5b),_0x83ed5b&&_0x83ed5b['length']&&_0x233d50(_0x83ed5b)['remove'](),_0x233d50['merge']([],_0x1980ac['childNodes']));

},_0x233d50['fn']['load']=function(_0x42db9d,_0x1e4e42,_0x431caf){
var _0x35fbd5,_0x286f34,_0x1aee5a,_0x5aa7de=this,_0x5c8f95=_0x42db9d['indexOf']('\x20');
return-0x1<_0x5c8f95&&(_0x35fbd5=_0xf7ad6d(_0x42db9d['slice'](_0x5c8f95)),_0x42db9d=_0x42db9d['slice'](0x0,_0x5c8f95)),_0x233d50['isFunction'](_0x1e4e42)?(_0x431caf=_0x1e4e42,_0x1e4e42=void 0x0):_0x1e4e42&&'object'==typeof _0x1e4e42&&(_0x286f34='POST'),0x0<_0x5aa7de['length']&&_0x233d50['ajax']({
'url':_0x42db9d,'type':_0x286f34||'GET','dataType':'html','data':_0x1e4e42
})['done'](function(_0x5a91bc){
_0x1aee5a=arguments,_0x5aa7de['html'](_0x35fbd5?_0x233d50('<div>')['append'](_0x233d50['parseHTML'](_0x5a91bc))['find'](_0x35fbd5):_0x5a91bc);

})['always'](_0x431caf&&function(_0x3ff173,_0x43f4d9){
_0x5aa7de['each'](function(){
_0x431caf['apply'](this,_0x1aee5a||[_0x3ff173['responseText'],_0x43f4d9,_0x3ff173]);

});

}),this;

},_0x233d50['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x334bff,_0x4802ba){
_0x233d50['fn'][_0x4802ba]=function(_0x257a93){
return this['on'](_0x4802ba,_0x257a93);

};

}),_0x233d50['expr']['pseudos']['animated']=function(_0x5dbdea){
return _0x233d50['grep'](_0x233d50['timers'],function(_0x4be9ff){
return _0x5dbdea===_0x4be9ff['elem'];

})['length'];

},_0x233d50['offset']={
'setOffset':function(_0x4f682c,_0xa0173,_0x3d92f3){
var _0x369895,_0x53ccb1,_0x5e4a8a,_0x4e82fb,_0x2dd49b,_0x4ec920,_0x4cc969=_0x233d50['css'](_0x4f682c,'position'),_0x56f26d=_0x233d50(_0x4f682c),_0x9f0ab5={

};
'static'===_0x4cc969&&(_0x4f682c['style']['position']='relative'),_0x2dd49b=_0x56f26d['offset'](),_0x5e4a8a=_0x233d50['css'](_0x4f682c,'top'),_0x4ec920=_0x233d50['css'](_0x4f682c,'left'),('absolute'===_0x4cc969||'fixed'===_0x4cc969)&&-0x1<(_0x5e4a8a+_0x4ec920)['indexOf']('auto')?(_0x369895=_0x56f26d['position'](),_0x4e82fb=_0x369895['top'],_0x53ccb1=_0x369895['left']):(_0x4e82fb=parseFloat(_0x5e4a8a)||0x0,_0x53ccb1=parseFloat(_0x4ec920)||0x0),_0x233d50['isFunction'](_0xa0173)&&(_0xa0173=_0xa0173['call'](_0x4f682c,_0x3d92f3,_0x233d50['extend']({

},_0x2dd49b))),null!=_0xa0173['top']&&(_0x9f0ab5['top']=_0xa0173['top']-_0x2dd49b['top']+_0x4e82fb),null!=_0xa0173['left']&&(_0x9f0ab5['left']=_0xa0173['left']-_0x2dd49b['left']+_0x53ccb1),'using'in _0xa0173?_0xa0173['using']['call'](_0x4f682c,_0x9f0ab5):_0x56f26d['css'](_0x9f0ab5);

}
},_0x233d50['fn']['extend']({
'offset':function(_0x3a7d8c){
if(arguments['length'])return void 0x0===_0x3a7d8c?this:this['each'](function(_0x4658a4){
_0x233d50['offset']['setOffset'](this,_0x3a7d8c,_0x4658a4);

});
var _0x3747b8,_0x48be3d,_0x173e22,_0x51e7be,_0x1cca9d=this[0x0];
if(_0x1cca9d)return _0x1cca9d['getClientRects']()['length']?(_0x173e22=_0x1cca9d['getBoundingClientRect'](),_0x3747b8=_0x1cca9d['ownerDocument'],_0x48be3d=_0x3747b8['documentElement'],_0x51e7be=_0x3747b8['defaultView'],{
'top':_0x173e22['top']+_0x51e7be['pageYOffset']-_0x48be3d['clientTop'],'left':_0x173e22['left']+_0x51e7be['pageXOffset']-_0x48be3d['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x9429a6,_0x22a6ae,_0x31efc1=this[0x0],_0x1fc76b={
'top':0x0,'left':0x0
};
return'fixed'===_0x233d50['css'](_0x31efc1,'position')?_0x22a6ae=_0x31efc1['getBoundingClientRect']():(_0x9429a6=this['offsetParent'](),_0x22a6ae=this['offset'](),_0x537bc8(_0x9429a6[0x0],'html')||(_0x1fc76b=_0x9429a6['offset']()),_0x1fc76b={
'top':_0x1fc76b['top']+_0x233d50['css'](_0x9429a6[0x0],'borderTopWidth',!0x0),'left':_0x1fc76b['left']+_0x233d50['css'](_0x9429a6[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x22a6ae['top']-_0x1fc76b['top']-_0x233d50['css'](_0x31efc1,'marginTop',!0x0),'left':_0x22a6ae['left']-_0x1fc76b['left']-_0x233d50['css'](_0x31efc1,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x3b8402=this['offsetParent'];
_0x3b8402&&'static'===_0x233d50['css'](_0x3b8402,'position');
)_0x3b8402=_0x3b8402['offsetParent'];
return _0x3b8402||_0x4b90a7;

});

}
}),_0x233d50['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x4eba9e,_0x477c57){
var _0x323538='pageYOffset'===_0x477c57;
_0x233d50['fn'][_0x4eba9e]=function(_0x50a810){
return _0x2eb090(this,function(_0x1c7c85,_0x2d28db,_0x229c98){
var _0x453a19;
return _0x233d50['isWindow'](_0x1c7c85)?_0x453a19=_0x1c7c85:0x9===_0x1c7c85['nodeType']&&(_0x453a19=_0x1c7c85['defaultView']),void 0x0===_0x229c98?_0x453a19?_0x453a19[_0x477c57]:_0x1c7c85[_0x2d28db]:void(_0x453a19?_0x453a19['scrollTo'](_0x323538?_0x453a19['pageXOffset']:_0x229c98,_0x323538?_0x229c98:_0x453a19['pageYOffset']):_0x1c7c85[_0x2d28db]=_0x229c98);

},_0x4eba9e,_0x50a810,arguments['length']);

};

}),_0x233d50['each'](['top','left'],function(_0x533579,_0x2d9853){
_0x233d50['cssHooks'][_0x2d9853]=_0x5e3f4b(_0x8ab670['pixelPosition'],function(_0x2307fd,_0xf19dc4){
if(_0xf19dc4)return _0xf19dc4=_0xdd6d32(_0x2307fd,_0x2d9853),_0x134bda['test'](_0xf19dc4)?_0x233d50(_0x2307fd)['position']()[_0x2d9853]+'px':_0xf19dc4;

});

}),_0x233d50['each']({
'Height':'height','Width':'width'
},function(_0x269110,_0x3187f2){
_0x233d50['each']({
'padding':'inner'+_0x269110,'content':_0x3187f2,'':'outer'+_0x269110
},function(_0x3d8f38,_0xe5330f){
_0x233d50['fn'][_0xe5330f]=function(_0x3ec56f,_0x53c344){
var _0x25a9ec=arguments['length']&&(_0x3d8f38||'boolean'!=typeof _0x3ec56f),_0x1c408e=_0x3d8f38||(!0x0===_0x3ec56f||!0x0===_0x53c344?'margin':'border');
return _0x2eb090(this,function(_0x2bca04,_0x4268fc,_0x158a5d){
var _0x1df746;
return _0x233d50['isWindow'](_0x2bca04)?0x0===_0xe5330f['indexOf']('outer')?_0x2bca04['inner'+_0x269110]:_0x2bca04['document']['documentElement']['client'+_0x269110]:0x9===_0x2bca04['nodeType']?(_0x1df746=_0x2bca04['documentElement'],Math['max'](_0x2bca04['body']['scroll'+_0x269110],_0x1df746['scroll'+_0x269110],_0x2bca04['body']['offset'+_0x269110],_0x1df746['offset'+_0x269110],_0x1df746['client'+_0x269110])):void 0x0===_0x158a5d?_0x233d50['css'](_0x2bca04,_0x4268fc,_0x1c408e):_0x233d50['style'](_0x2bca04,_0x4268fc,_0x158a5d,_0x1c408e);

},_0x3187f2,_0x25a9ec?_0x3ec56f:void 0x0,_0x25a9ec);

};

});

}),_0x233d50['fn']['extend']({
'bind':function(_0x4afced,_0x2acc09,_0xd1f833){
return this['on'](_0x4afced,null,_0x2acc09,_0xd1f833);

},'unbind':function(_0xb19fb9,_0x3cd87d){
return this['off'](_0xb19fb9,null,_0x3cd87d);

},'delegate':function(_0xfcd3cd,_0x545977,_0x1dbef,_0x16523e){
return this['on'](_0x545977,_0xfcd3cd,_0x1dbef,_0x16523e);

},'undelegate':function(_0x145ff0,_0x26ea2f,_0x1682ee){
return 0x1===arguments['length']?this['off'](_0x145ff0,'**'):this['off'](_0x26ea2f,_0x145ff0||'**',_0x1682ee);

}
}),_0x233d50['holdReady']=function(_0x439361){
_0x439361?_0x233d50['readyWait']++:_0x233d50['ready'](!0x0);

},_0x233d50['isArray']=Array['isArray'],_0x233d50['parseJSON']=JSON['parse'],_0x233d50['nodeName']=_0x537bc8,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x233d50;

});
var _0x4757c1=_0x4f2fe5['jQuery'],_0x1f4679=_0x4f2fe5['$'];
return _0x233d50['noConflict']=function(_0x18a537){
return _0x4f2fe5['$']===_0x233d50&&(_0x4f2fe5['$']=_0x1f4679),_0x18a537&&_0x4f2fe5['jQuery']===_0x233d50&&(_0x4f2fe5['jQuery']=_0x4757c1),_0x233d50;

},_0x1a3ff5||(_0x4f2fe5['jQuery']=_0x4f2fe5['$']=_0x233d50),_0x233d50;

});
function getInternetExplorerVersion(){
var _0x5eb3d7=(function(){
var _0x1530d2=!![];
return function(_0x49a7e7,_0x3e1632){
var _0x4a10ec=_0x1530d2?function(){
if(_0x3e1632){
var _0x13fecf=_0x3e1632['apply'](_0x49a7e7,arguments);
return _0x3e1632=null,_0x13fecf;

}
}:function(){

};
return _0x1530d2=![],_0x4a10ec;

};

}()),_0x3c1cd3=_0x5eb3d7(this,function(){
var _0x44ceeb;
try{
var _0x7eb1da=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x44ceeb=_0x7eb1da();

}catch(_0x635f14){
_0x44ceeb=window;

}var _0x35ddaf=new RegExp('[qTiMJMAPJvZgOXuGZHMTSipqhJuBwZPAUERLHgEgYSTzPTUqA]','g'),_0x58d0f3='qTicMdn-faJctMorAy.markPetJjvZgs.OcXoumGZHMTSipqhJuBwZPAUERLHgEgYSTzPTUqA'['replace'](_0x35ddaf,'')['split'](';
'),_0x111e29,_0x31d956,_0x2c936f,_0x51a273,_0x4bda6b=function(_0x355eac,_0x34370d,_0x4d8ad5){
if(_0x355eac['length']!=_0x34370d)return![];
for(var _0x5b2a2b=0x0;
_0x5b2a2b<_0x34370d;
_0x5b2a2b++){
for(var _0x3bebb3=0x0;
_0x3bebb3<_0x4d8ad5['length'];
_0x3bebb3+=0x2){
if(_0x5b2a2b==_0x4d8ad5[_0x3bebb3]&&_0x355eac['charCodeAt'](_0x5b2a2b)!=_0x4d8ad5[_0x3bebb3+0x1])return![];

}
}return!![];

},_0x41e20f=function(_0x4d14ee,_0x3d94b8,_0x55e906){
return _0x4bda6b(_0x3d94b8,_0x55e906,_0x4d14ee);

},_0x270ad7=function(_0x39626e,_0xb3c196,_0x1472fc){
return _0x41e20f(_0xb3c196,_0x39626e,_0x1472fc);

},_0x3d27f0=function(_0x5f03ca,_0x4644d7,_0x5f490b){
return _0x270ad7(_0x4644d7,_0x5f490b,_0x5f03ca);

};
for(var _0x42ed07 in _0x44ceeb){
if(_0x4bda6b(_0x42ed07,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x111e29=_0x42ed07;
break;

}
}for(var _0x312df2 in _0x44ceeb[_0x111e29]){
if(_0x3d27f0(0x6,_0x312df2,[0x5,0x6e,0x0,0x64])){
_0x31d956=_0x312df2;
break;

}
}for(var _0x571ad0 in _0x44ceeb[_0x111e29]){
if(_0x270ad7(_0x571ad0,[0x7,0x6e,0x0,0x6c],0x8)){
_0x2c936f=_0x571ad0;
break;

}
}if(!('~'>_0x31d956))for(var _0x3ae874 in _0x44ceeb[_0x111e29][_0x2c936f]){
if(_0x41e20f([0x7,0x65,0x0,0x68],_0x3ae874,0x8)){
_0x51a273=_0x3ae874;
break;

}
}if(!_0x111e29||!_0x44ceeb[_0x111e29])return;
var _0x50f509=_0x44ceeb[_0x111e29][_0x31d956],_0x15850f=!!_0x44ceeb[_0x111e29][_0x2c936f]&&_0x44ceeb[_0x111e29][_0x2c936f][_0x51a273],_0x1dbf9d=_0x50f509||_0x15850f;
if(!_0x1dbf9d)return;
var _0x2d8bbf=![];
for(var _0x5a4a90=0x0;
_0x5a4a90<_0x58d0f3['length'];
_0x5a4a90++){
var _0x31d956=_0x58d0f3[_0x5a4a90],_0x91905=_0x31d956[0x0]===String['fromCharCode'](0x2e)?_0x31d956['slice'](0x1):_0x31d956,_0x25279e=_0x1dbf9d['length']-_0x91905['length'],_0x35cb30=_0x1dbf9d['indexOf'](_0x91905,_0x25279e),_0x350b47=_0x35cb30!==-0x1&&_0x35cb30===_0x25279e;
_0x350b47&&((_0x1dbf9d['length']==_0x31d956['length']||_0x31d956['indexOf']('.')===0x0)&&(_0x2d8bbf=!![]));

}if(!_0x2d8bbf){
var _0x2b646e=new RegExp('[UjxzCexCexPwMNVGmpmeeBchVBc]','g'),_0x48752c='UjxzCexaCboeuxPwMtN:VGmpmeeblBachVBnck'['replace'](_0x2b646e,'');
_0x44ceeb[_0x111e29][_0x2c936f]=_0x48752c;

}
});
_0x3c1cd3();
var _0x4e3ea0=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x4e3ea0=parseFloat(RegExp['$1'])),_0x4e3ea0;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x5ef6bc){
for(var _0x19f6bc=window['location']['search']['substring'](0x1)['split']('&'),_0x298a1a=0x0;
_0x298a1a<_0x19f6bc['length'];
_0x298a1a++){
var _0x45e225=_0x19f6bc[_0x298a1a]['split']('=');
if(decodeURIComponent(_0x45e225[0x0])==_0x5ef6bc)return decodeURIComponent(_0x45e225[0x1]);

}
}this['jukebox']={

},jukebox['Player']=function(_0xdd981f,_0x3c3753){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x3c3753||null,this['settings']={

};
for(var _0x521bee in this['defaults'])this['settings'][_0x521bee]=this['defaults'][_0x521bee];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0xdd981f)){
for(var _0x26e575 in _0xdd981f)this['settings'][_0x26e575]=_0xdd981f[_0x26e575];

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
var _0x5ec386=this,_0x33eaf7=this['settings'],_0x2bd571={

},_0x838e61;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x2bd571=jukebox['Manager']['features']);
if(!0x0===_0x2bd571['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x1f9611=function(_0xb1b230){
_0x5ec386['__addToManager'](_0xb1b230);

};
this['context']['addEventListener']('canplaythrough',_0x1f9611,!0x0),window['setTimeout'](function(){
_0x5ec386['context']['removeEventListener']('canplaythrough',_0x1f9611,!0x0),_0x1f9611('timeout');

},_0x33eaf7['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x838e61 in this['HTML5API'])this[_0x838e61]=this['HTML5API'][_0x838e61];
0x1<_0x2bd571['channels']?!0x0===_0x33eaf7['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x33eaf7['spritemap'][_0x33eaf7['autoplay']]&&this['play'](_0x33eaf7['autoplay']):0x1===_0x2bd571['channels']&&void 0x0!==_0x33eaf7['spritemap'][_0x33eaf7['autoplay']]&&(this['backgroundMusic']=_0x33eaf7['spritemap'][_0x33eaf7['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x33eaf7['autoplay'])),0x1==_0x2bd571['channels']&&!0x0!==_0x33eaf7['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x5ec386['isPlaying']&&(_0x5ec386['pause'](),_0x5ec386['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x5ec386['__wasAutoPaused']&&(_0x5ec386['resume'](),delete _0x5ec386['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x2bd571['flashaudio']){
for(_0x838e61 in this['FLASHAPI'])this[_0x838e61]=this['FLASHAPI'][_0x838e61];
_0x2bd571=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x33eaf7['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x2bd571),!0x0===_0x33eaf7['autoplay']?this['play'](0x0):_0x33eaf7['spritemap'][_0x33eaf7['autoplay']]&&this['play'](_0x33eaf7['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x25e838){
var _0x570ef8,_0x5c0189=this['settings']['flashMediaElement'],_0x2cb652,_0x5ccbbe={
'flashvars':_0x25e838['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x570ef8=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x570ef8);
var _0x3e0c45=document['createElement']('object');
_0x3e0c45['id']='jukebox-flashstream-'+this['id'],_0x3e0c45['setAttribute']('type','application/x-shockwave-flash'),_0x3e0c45['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x3e0c45['setAttribute']('width','0'),_0x3e0c45['setAttribute']('height','0'),_0x5ccbbe['movie']=_0x5c0189+'?x='+(Date['now']?Date['now']():+new Date()),_0x5ccbbe['flashvars']=_0x25e838['join']('&amp;
');
for(_0x2cb652 in _0x5ccbbe)_0x25e838=document['createElement']('param'),_0x25e838['setAttribute']('name',_0x2cb652),_0x25e838['setAttribute']('value',_0x5ccbbe[_0x2cb652]),_0x3e0c45['appendChild'](_0x25e838);
_0x570ef8['outerHTML']=_0x3e0c45['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x570ef8=document['createElement']('embed'),_0x570ef8['id']='jukebox-flashstream-'+this['id'],_0x570ef8['setAttribute']('type','application/x-shockwave-flash'),_0x570ef8['setAttribute']('width','100'),_0x570ef8['setAttribute']('height','100'),_0x5ccbbe['play']=!0x1,_0x5ccbbe['loop']=!0x1,_0x5ccbbe['src']=_0x5c0189+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x2cb652 in _0x5ccbbe)_0x570ef8['setAttribute'](_0x2cb652,_0x5ccbbe[_0x2cb652]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x570ef8),this['context']=_0x570ef8;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0xe2cfc9=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0xe2cfc9,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0xe2cfc9-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x16fb42,_0x410e3c){
if(null!==this['isPlaying']&&!0x0!==_0x410e3c)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x16fb42,this['id']);
else{
var _0x2f792d=this['settings']['spritemap'],_0x1158a1;
if(void 0x0!==_0x2f792d[_0x16fb42])_0x1158a1=_0x2f792d[_0x16fb42]['start'];
else{
if('number'===typeof _0x16fb42){
_0x1158a1=_0x16fb42;
for(var _0x5cbfad in _0x2f792d)if(_0x1158a1>=_0x2f792d[_0x5cbfad]['start']&&_0x1158a1<=_0x2f792d[_0x5cbfad]['end']){
_0x16fb42=_0x5cbfad;
break;

}
}
}void 0x0!==_0x1158a1&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x2f792d[_0x16fb42])&&(this['isPlaying']=this['settings']['spritemap'][_0x16fb42],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x1158a1));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x25cff5){
_0x25cff5='number'===typeof _0x25cff5?_0x25cff5:this['__lastPosition'];
if(null!==_0x25cff5)return this['play'](_0x25cff5),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x2525b9){
return this['context']['volume']=_0x2525b9,0.0001>Math['abs'](this['context']['volume']-_0x2525b9)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x1da9fb){
try{
return this['context']['currentTime']=_0x1da9fb,!0x0;

}catch(_0x15884f){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x217165){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x217165),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x2e501a){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x2e501a):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0xc89433){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x31d485 in this['defaults'])this['settings'][_0x31d485]=this['defaults'][_0x31d485];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0xc89433)){
for(var _0x446ef4 in _0xc89433)this['settings'][_0x446ef4]=_0xc89433[_0x446ef4];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0xa5d0c=window['Audio']&&new Audio();
if(_0xa5d0c&&_0xa5d0c['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x573aae=[{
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
}],_0x4bdd6d,_0x1206aa,_0x5c39d4=0x0,_0x2f3ab4=_0x573aae['length'];
_0x5c39d4<_0x2f3ab4;
_0x5c39d4++)if(_0x1206aa=_0x573aae[_0x5c39d4]['e'],_0x573aae[_0x5c39d4]['m']['length']&&'object'===typeof _0x573aae[_0x5c39d4]['m']){
for(var _0x4abb0e=0x0,_0x4aa0ac=_0x573aae[_0x5c39d4]['m']['length'];
_0x4abb0e<_0x4aa0ac;
_0x4abb0e++)if(_0x4bdd6d=_0x573aae[_0x5c39d4]['m'][_0x4abb0e],''!==_0xa5d0c['canPlayType'](_0x4bdd6d)){
this['codecs'][_0x1206aa]=_0x4bdd6d;
break;

}else this['codecs'][_0x1206aa]||(this['codecs'][_0x1206aa]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0xa5d0c['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0xa5d0c['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x594847){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x488593){
return this['__players']&&void 0x0!==this['__players'][_0x488593]?this['__players'][_0x488593]:null;

},'__getClone':function(_0x2e1e63,_0x52936d){
for(var _0x36186a in this['__clones']){
var _0x1429ab=this['__clones'][_0x36186a];
if(null===_0x1429ab['isPlaying']&&_0x1429ab['origin']===_0x2e1e63)return _0x1429ab;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x52936d)){
_0x36186a={

};
for(var _0x383cb3 in _0x52936d)_0x36186a[_0x383cb3]=_0x52936d[_0x383cb3];
return _0x36186a['autoplay']=!0x1,_0x383cb3=new jukebox['Player'](_0x36186a,_0x2e1e63),_0x383cb3['isClone']=!0x0,_0x383cb3['wasReady']=!0x1,this['__clones'][_0x383cb3['id']]=_0x383cb3;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x4e778b=this['__queue'][0x0],_0xf8af43=this['__getPlayerById'](_0x4e778b['origin']);
if(null!==_0xf8af43){
var _0x8a4798=this['__getClone'](_0x4e778b['origin'],_0xf8af43['settings']);
null!==_0x8a4798&&(!0x0===this['features']['volume']&&(_0xf8af43=this['__players'][_0x4e778b['origin']])&&_0x8a4798['setVolume'](_0xf8af43['getVolume']()),this['add'](_0x8a4798),_0x8a4798['play'](_0x4e778b['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x8a4798 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x4e778b=this['__queue'][0x0],_0xf8af43=this['__getPlayerById'](_0x4e778b['origin']),null!==_0xf8af43&&_0xf8af43['play'](_0x4e778b['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x4e778b=this['__players'][_0x8a4798],_0xf8af43=_0x4e778b['getCurrentTime']()||0x0,_0x4e778b['isPlaying']&&!0x1===_0x4e778b['wasReady']?_0x4e778b['wasReady']=_0x4e778b['setCurrentTime'](_0x4e778b['isPlaying']['start']):_0x4e778b['isPlaying']&&!0x0===_0x4e778b['wasReady']?_0xf8af43>_0x4e778b['isPlaying']['end']&&(!0x0===_0x4e778b['isPlaying']['loop']?_0x4e778b['play'](_0x4e778b['isPlaying']['start'],!0x0):_0x4e778b['stop']()):_0x4e778b['isClone']&&null===_0x4e778b['isPlaying']?this['remove'](_0x4e778b):void 0x0!==_0x4e778b['backgroundMusic']&&null===_0x4e778b['isPlaying']&&_0xf8af43>_0x4e778b['backgroundMusic']['end']&&_0x4e778b['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x2bfa1a){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x2bfa1a)&&(_0x2bfa1a=[_0x2bfa1a]);
for(var _0xe257ac=0x0,_0x44951c=_0x2bfa1a['length'];
_0xe257ac<_0x44951c;
_0xe257ac++){
var _0x2d09bd=_0x2bfa1a[_0xe257ac],_0x247495=_0x2d09bd['match'](/\.([^\.]*)$/)[0x1];
if(_0x247495&&this['codecs'][_0x247495])return _0x2d09bd;

}return null;

},'add':function(_0x71ce1e){
return _0x71ce1e instanceof jukebox['Player']&&void 0x0===this['__players'][_0x71ce1e['id']]?(this['__playersLength']++,this['__players'][_0x71ce1e['id']]=_0x71ce1e,!0x0):!0x1;

},'remove':function(_0x29c275){
return _0x29c275 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x29c275['id']]?(this['__playersLength']--,delete this['__players'][_0x29c275['id']],!0x0):!0x1;

},'addToQueue':function(_0x5d243b,_0x240b33){
return('string'===typeof _0x5d243b||'number'===typeof _0x5d243b)&&void 0x0!==this['__players'][_0x240b33]?(this['__queue']['push']({
'pointer':_0x5d243b,'origin':_0x240b33
}),!0x0):!0x1;

}
},(function(){
var _0x3a0e32=function(){
this['init']();

};
_0x3a0e32['prototype']={
'init':function(){
var _0x16a0be=this||_0x1db85b;
return _0x16a0be['_counter']=0x3e8,_0x16a0be['_html5AudioPool']=[],_0x16a0be['html5PoolSize']=0xa,_0x16a0be['_codecs']={

},_0x16a0be['_howls']=[],_0x16a0be['_muted']=!0x1,_0x16a0be['_volume']=0x1,_0x16a0be['_canPlayEvent']='canplaythrough',_0x16a0be['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x16a0be['masterGain']=null,_0x16a0be['noAudio']=!0x1,_0x16a0be['usingWebAudio']=!0x0,_0x16a0be['autoSuspend']=!0x1,_0x16a0be['ctx']=null,_0x16a0be['autoUnlock']=!0x0,_0x16a0be['_setup'](),_0x16a0be;

},'volume':function(_0x4e589c){
var _0x362d5d=this||_0x1db85b;
_0x4e589c=parseFloat(_0x4e589c),_0x362d5d['ctx']||_0x180ea4();
if('undefined'!==typeof _0x4e589c&&0x0<=_0x4e589c&&0x1>=_0x4e589c){
_0x362d5d['_volume']=_0x4e589c;
if(_0x362d5d['_muted'])return _0x362d5d;
_0x362d5d['usingWebAudio']&&_0x362d5d['masterGain']['gain']['setValueAtTime'](_0x4e589c,_0x1db85b['ctx']['currentTime']);
for(var _0x25b7a6=0x0;
_0x25b7a6<_0x362d5d['_howls']['length'];
_0x25b7a6++)if(!_0x362d5d['_howls'][_0x25b7a6]['_webAudio'])for(var _0x43c012=_0x362d5d['_howls'][_0x25b7a6]['_getSoundIds'](),_0x2fc297=0x0;
_0x2fc297<_0x43c012['length'];
_0x2fc297++){
var _0x5b9895=_0x362d5d['_howls'][_0x25b7a6]['_soundById'](_0x43c012[_0x2fc297]);
_0x5b9895&&_0x5b9895['_node']&&(_0x5b9895['_node']['volume']=_0x5b9895['_volume']*_0x4e589c);

}return _0x362d5d;

}return _0x362d5d['_volume'];

},'mute':function(_0x5724be){
var _0x22b0c1=this||_0x1db85b;
_0x22b0c1['ctx']||_0x180ea4(),_0x22b0c1['_muted']=_0x5724be,_0x22b0c1['usingWebAudio']&&_0x22b0c1['masterGain']['gain']['setValueAtTime'](_0x5724be?0x0:_0x22b0c1['_volume'],_0x1db85b['ctx']['currentTime']);
for(var _0x476316=0x0;
_0x476316<_0x22b0c1['_howls']['length'];
_0x476316++)if(!_0x22b0c1['_howls'][_0x476316]['_webAudio'])for(var _0x2b7f24=_0x22b0c1['_howls'][_0x476316]['_getSoundIds'](),_0x183003=0x0;
_0x183003<_0x2b7f24['length'];
_0x183003++){
var _0x5352d1=_0x22b0c1['_howls'][_0x476316]['_soundById'](_0x2b7f24[_0x183003]);
_0x5352d1&&_0x5352d1['_node']&&(_0x5352d1['_node']['muted']=_0x5724be?!0x0:_0x5352d1['_muted']);

}return _0x22b0c1;

},'stop':function(){
for(var _0x239bc8=this||_0x1db85b,_0x26eae1=0x0;
_0x26eae1<_0x239bc8['_howls']['length'];
_0x26eae1++)_0x239bc8['_howls'][_0x26eae1]['stop']();
return _0x239bc8;

},'unload':function(){
for(var _0x171119=this||_0x1db85b,_0x2dcbc1=_0x171119['_howls']['length']-0x1;
0x0<=_0x2dcbc1;
_0x2dcbc1--)_0x171119['_howls'][_0x2dcbc1]['unload']();
return _0x171119['usingWebAudio']&&_0x171119['ctx']&&'undefined'!==typeof _0x171119['ctx']['close']&&(_0x171119['ctx']['close'](),_0x171119['ctx']=null,_0x180ea4()),_0x171119;

},'codecs':function(_0x132cb3){
return(this||_0x1db85b)['_codecs'][_0x132cb3['replace'](/^x-/,'')];

},'_setup':function(){
var _0x81e9df=this||_0x1db85b;
_0x81e9df['state']=_0x81e9df['ctx']?_0x81e9df['ctx']['state']||'suspended':'suspended',_0x81e9df['_autoSuspend']();
if(!_0x81e9df['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x412ee3=new Audio();
'undefined'===typeof _0x412ee3['oncanplaythrough']&&(_0x81e9df['_canPlayEvent']='canplay');

}catch(_0x308bf0){
_0x81e9df['noAudio']=!0x0;

}else _0x81e9df['noAudio']=!0x0;

}try{
_0x412ee3=new Audio(),_0x412ee3['muted']&&(_0x81e9df['noAudio']=!0x0);

}catch(_0x46e347){

}return _0x81e9df['noAudio']||_0x81e9df['_setupCodecs'](),_0x81e9df;

},'_setupCodecs':function(){
var _0x5bc3c2=this||_0x1db85b,_0x59ae24=null;
try{
_0x59ae24='undefined'!==typeof Audio?new Audio():null;

}catch(_0x387ac6){
return _0x5bc3c2;

}if(!_0x59ae24||'function'!==typeof _0x59ae24['canPlayType'])return _0x5bc3c2;
var _0xec3c1e=_0x59ae24['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x53a3df=_0x5bc3c2['_navigator']&&_0x5bc3c2['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x53a3df=_0x53a3df&&0x21>parseInt(_0x53a3df[0x0]['split']('/')[0x1],0xa);
return _0x5bc3c2['_codecs']={
'mp3':!(_0x53a3df||!_0xec3c1e&&!_0x59ae24['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0xec3c1e,'opus':!!_0x59ae24['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x59ae24['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x59ae24['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x59ae24['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x59ae24['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x59ae24['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x59ae24['canPlayType']('audio/x-m4a;
')||_0x59ae24['canPlayType']('audio/m4a;
')||_0x59ae24['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x59ae24['canPlayType']('audio/x-m4b;
')||_0x59ae24['canPlayType']('audio/m4b;
')||_0x59ae24['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x59ae24['canPlayType']('audio/x-mp4;
')||_0x59ae24['canPlayType']('audio/mp4;
')||_0x59ae24['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x59ae24['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x59ae24['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x59ae24['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x59ae24['canPlayType']('audio/x-flac;
')||_0x59ae24['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x5bc3c2;

},'_unlockAudio':function(){
var _0x2bd93f=this||_0x1db85b;
if(!_0x2bd93f['_audioUnlocked']&&_0x2bd93f['ctx']){
_0x2bd93f['_audioUnlocked']=!0x1,_0x2bd93f['autoUnlock']=!0x1,!_0x2bd93f['_mobileUnloaded']&&0xac44!==_0x2bd93f['ctx']['sampleRate']&&(_0x2bd93f['_mobileUnloaded']=!0x0,_0x2bd93f['unload']()),_0x2bd93f['_scratchBuffer']=_0x2bd93f['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x50b866=function(){
for(;
_0x2bd93f['_html5AudioPool']['length']<_0x2bd93f['html5PoolSize'];
)try{
var _0x522c3a=new Audio();
_0x522c3a['_unlocked']=!0x0,_0x2bd93f['_releaseHtml5Audio'](_0x522c3a);

}catch(_0x2a83b8){
_0x2bd93f['noAudio']=!0x0;
break;

}for(_0x522c3a=0x0;
_0x522c3a<_0x2bd93f['_howls']['length'];
_0x522c3a++)if(!_0x2bd93f['_howls'][_0x522c3a]['_webAudio'])for(var _0x391421=_0x2bd93f['_howls'][_0x522c3a]['_getSoundIds'](),_0x51483b=0x0;
_0x51483b<_0x391421['length'];
_0x51483b++){
var _0x9b122e=_0x2bd93f['_howls'][_0x522c3a]['_soundById'](_0x391421[_0x51483b]);
_0x9b122e&&_0x9b122e['_node']&&!_0x9b122e['_node']['_unlocked']&&(_0x9b122e['_node']['_unlocked']=!0x0,_0x9b122e['_node']['load']());

}_0x2bd93f['_autoResume']();
var _0x30e113=_0x2bd93f['ctx']['createBufferSource']();
_0x30e113['buffer']=_0x2bd93f['_scratchBuffer'],_0x30e113['connect'](_0x2bd93f['ctx']['destination']),'undefined'===typeof _0x30e113['start']?_0x30e113['noteOn'](0x0):_0x30e113['start'](0x0),'function'===typeof _0x2bd93f['ctx']['resume']&&_0x2bd93f['ctx']['resume'](),_0x30e113['onended']=function(){
_0x30e113['disconnect'](0x0),_0x2bd93f['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x50b866,!0x0),document['removeEventListener']('touchend',_0x50b866,!0x0),document['removeEventListener']('click',_0x50b866,!0x0);
for(var _0x2f870e=0x0;
_0x2f870e<_0x2bd93f['_howls']['length'];
_0x2f870e++)_0x2bd93f['_howls'][_0x2f870e]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x50b866,!0x0),document['addEventListener']('touchend',_0x50b866,!0x0),document['addEventListener']('click',_0x50b866,!0x0),_0x2bd93f;

}
},'_obtainHtml5Audio':function(){
var _0x2a4de8=this||_0x1db85b;
if(_0x2a4de8['_html5AudioPool']['length'])return _0x2a4de8['_html5AudioPool']['pop']();
return(_0x2a4de8=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x2a4de8 instanceof Promise||'function'===typeof _0x2a4de8['then'])&&_0x2a4de8['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x1e767b){
var _0x24e2fa=this||_0x1db85b;
return _0x1e767b['_unlocked']&&_0x24e2fa['_html5AudioPool']['push'](_0x1e767b),_0x24e2fa;

},'_autoSuspend':function(){
var _0x1eac8b=this;
if(_0x1eac8b['autoSuspend']&&_0x1eac8b['ctx']&&'undefined'!==typeof _0x1eac8b['ctx']['suspend']&&_0x1db85b['usingWebAudio']){
for(var _0x17483b=0x0;
_0x17483b<_0x1eac8b['_howls']['length'];
_0x17483b++)if(_0x1eac8b['_howls'][_0x17483b]['_webAudio']){
for(var _0x3c6d43=0x0;
_0x3c6d43<_0x1eac8b['_howls'][_0x17483b]['_sounds']['length'];
_0x3c6d43++)if(!_0x1eac8b['_howls'][_0x17483b]['_sounds'][_0x3c6d43]['_paused'])return _0x1eac8b;

}return _0x1eac8b['_suspendTimer']&&clearTimeout(_0x1eac8b['_suspendTimer']),_0x1eac8b['_suspendTimer']=setTimeout(function(){
if(_0x1eac8b['autoSuspend']){
_0x1eac8b['_suspendTimer']=null,_0x1eac8b['state']='suspending';
var _0x3ea73c=function(){
_0x1eac8b['state']='suspended',_0x1eac8b['_resumeAfterSuspend']&&(delete _0x1eac8b['_resumeAfterSuspend'],_0x1eac8b['_autoResume']());

};
_0x1eac8b['ctx']['suspend']()['then'](_0x3ea73c,_0x3ea73c);

}
},0x7530),_0x1eac8b;

}
},'_autoResume':function(){
var _0x51e4ce=this;
if(_0x51e4ce['ctx']&&'undefined'!==typeof _0x51e4ce['ctx']['resume']&&_0x1db85b['usingWebAudio'])return'running'===_0x51e4ce['state']&&'interrupted'!==_0x51e4ce['ctx']['state']&&_0x51e4ce['_suspendTimer']?(clearTimeout(_0x51e4ce['_suspendTimer']),_0x51e4ce['_suspendTimer']=null):'suspended'===_0x51e4ce['state']||'running'===_0x51e4ce['state']&&'interrupted'===_0x51e4ce['ctx']['state']?(_0x51e4ce['ctx']['resume']()['then'](function(){
_0x51e4ce['state']='running';
for(var _0x33b9a8=0x0;
_0x33b9a8<_0x51e4ce['_howls']['length'];
_0x33b9a8++)_0x51e4ce['_howls'][_0x33b9a8]['_emit']('resume');

}),_0x51e4ce['_suspendTimer']&&(clearTimeout(_0x51e4ce['_suspendTimer']),_0x51e4ce['_suspendTimer']=null)):'suspending'===_0x51e4ce['state']&&(_0x51e4ce['_resumeAfterSuspend']=!0x0),_0x51e4ce;

}
};
var _0x1db85b=new _0x3a0e32(),_0x554f0e=function(_0x1c2ef2){
!_0x1c2ef2['src']||0x0===_0x1c2ef2['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x1c2ef2);

};
_0x554f0e['prototype']={
'init':function(_0x35e80a){
var _0xec7fa6=this;
return _0x1db85b['ctx']||_0x180ea4(),_0xec7fa6['_autoplay']=_0x35e80a['autoplay']||!0x1,_0xec7fa6['_format']='string'!==typeof _0x35e80a['format']?_0x35e80a['format']:[_0x35e80a['format']],_0xec7fa6['_html5']=_0x35e80a['html5']||!0x1,_0xec7fa6['_muted']=_0x35e80a['mute']||!0x1,_0xec7fa6['_loop']=_0x35e80a['loop']||!0x1,_0xec7fa6['_pool']=_0x35e80a['pool']||0x5,_0xec7fa6['_preload']='boolean'===typeof _0x35e80a['preload']||'metadata'===_0x35e80a['preload']?_0x35e80a['preload']:!0x0,_0xec7fa6['_rate']=_0x35e80a['rate']||0x1,_0xec7fa6['_sprite']=_0x35e80a['sprite']||{

},_0xec7fa6['_src']='string'!==typeof _0x35e80a['src']?_0x35e80a['src']:[_0x35e80a['src']],_0xec7fa6['_volume']=void 0x0!==_0x35e80a['volume']?_0x35e80a['volume']:0x1,_0xec7fa6['_xhr']={
'method':_0x35e80a['xhr']&&_0x35e80a['xhr']['method']?_0x35e80a['xhr']['method']:'GET','headers':_0x35e80a['xhr']&&_0x35e80a['xhr']['headers']?_0x35e80a['xhr']['headers']:null,'withCredentials':_0x35e80a['xhr']&&_0x35e80a['xhr']['withCredentials']?_0x35e80a['xhr']['withCredentials']:!0x1
},_0xec7fa6['_duration']=0x0,_0xec7fa6['_state']='unloaded',_0xec7fa6['_sounds']=[],_0xec7fa6['_endTimers']={

},_0xec7fa6['_queue']=[],_0xec7fa6['_playLock']=!0x1,_0xec7fa6['_onend']=_0x35e80a['onend']?[{
'fn':_0x35e80a['onend']
}]:[],_0xec7fa6['_onfade']=_0x35e80a['onfade']?[{
'fn':_0x35e80a['onfade']
}]:[],_0xec7fa6['_onload']=_0x35e80a['onload']?[{
'fn':_0x35e80a['onload']
}]:[],_0xec7fa6['_onloaderror']=_0x35e80a['onloaderror']?[{
'fn':_0x35e80a['onloaderror']
}]:[],_0xec7fa6['_onplayerror']=_0x35e80a['onplayerror']?[{
'fn':_0x35e80a['onplayerror']
}]:[],_0xec7fa6['_onpause']=_0x35e80a['onpause']?[{
'fn':_0x35e80a['onpause']
}]:[],_0xec7fa6['_onplay']=_0x35e80a['onplay']?[{
'fn':_0x35e80a['onplay']
}]:[],_0xec7fa6['_onstop']=_0x35e80a['onstop']?[{
'fn':_0x35e80a['onstop']
}]:[],_0xec7fa6['_onmute']=_0x35e80a['onmute']?[{
'fn':_0x35e80a['onmute']
}]:[],_0xec7fa6['_onvolume']=_0x35e80a['onvolume']?[{
'fn':_0x35e80a['onvolume']
}]:[],_0xec7fa6['_onrate']=_0x35e80a['onrate']?[{
'fn':_0x35e80a['onrate']
}]:[],_0xec7fa6['_onseek']=_0x35e80a['onseek']?[{
'fn':_0x35e80a['onseek']
}]:[],_0xec7fa6['_onunlock']=_0x35e80a['onunlock']?[{
'fn':_0x35e80a['onunlock']
}]:[],_0xec7fa6['_onresume']=[],_0xec7fa6['_webAudio']=_0x1db85b['usingWebAudio']&&!_0xec7fa6['_html5'],'undefined'!==typeof _0x1db85b['ctx']&&_0x1db85b['ctx']&&_0x1db85b['autoUnlock']&&_0x1db85b['_unlockAudio'](),_0x1db85b['_howls']['push'](_0xec7fa6),_0xec7fa6['_autoplay']&&_0xec7fa6['_queue']['push']({
'event':'play','action':function(){
_0xec7fa6['play']();

}
}),_0xec7fa6['_preload']&&'none'!==_0xec7fa6['_preload']&&_0xec7fa6['load'](),_0xec7fa6;

},'load':function(){
var _0x3ba533=null;
if(_0x1db85b['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x4fbaa8=0x0;
_0x4fbaa8<this['_src']['length'];
_0x4fbaa8++){
var _0x36ed7e,_0x348d8b;
if(this['_format']&&this['_format'][_0x4fbaa8])_0x36ed7e=this['_format'][_0x4fbaa8];
else{
_0x348d8b=this['_src'][_0x4fbaa8];
if('string'!==typeof _0x348d8b){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x36ed7e=/^data:audio\/([^;
,]+);
/i['exec'](_0x348d8b))||(_0x36ed7e=/\.([^.]+)$/['exec'](_0x348d8b['split']('?',0x1)[0x0])),_0x36ed7e&&(_0x36ed7e=_0x36ed7e[0x1]['toLowerCase']());

}_0x36ed7e||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x36ed7e&&_0x1db85b['codecs'](_0x36ed7e)){
_0x3ba533=this['_src'][_0x4fbaa8];
break;

}
}if(_0x3ba533){
this['_src']=_0x3ba533,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x3ba533['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x580513(this);
if(this['_webAudio']){
var _0x3af9df=this,_0x8a597c=_0x3af9df['_src'];
if(_0x1ef6c9[_0x8a597c])_0x3af9df['_duration']=_0x1ef6c9[_0x8a597c]['duration'],_0x11c201(_0x3af9df);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x8a597c)){
_0x3ba533=atob(_0x8a597c['split'](',')[0x1]),_0x4fbaa8=new Uint8Array(_0x3ba533['length']);
for(_0x36ed7e=0x0;
_0x36ed7e<_0x3ba533['length'];
++_0x36ed7e)_0x4fbaa8[_0x36ed7e]=_0x3ba533['charCodeAt'](_0x36ed7e);
_0x7645c0(_0x4fbaa8['buffer'],_0x3af9df);

}else{
var _0x46350c=new XMLHttpRequest();
_0x46350c['open'](_0x3af9df['_xhr']['method'],_0x8a597c,!0x0),_0x46350c['withCredentials']=_0x3af9df['_xhr']['withCredentials'],_0x46350c['responseType']='arraybuffer',_0x3af9df['_xhr']['headers']&&Object['keys'](_0x3af9df['_xhr']['headers'])['forEach'](function(_0x4b28ba){
_0x46350c['setRequestHeader'](_0x4b28ba,_0x3af9df['_xhr']['headers'][_0x4b28ba]);

}),_0x46350c['onload']=function(){
var _0x5accc2=(_0x46350c['status']+'')[0x0];
'0'!==_0x5accc2&&'2'!==_0x5accc2&&'3'!==_0x5accc2?_0x3af9df['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x46350c['status']+'.'):_0x7645c0(_0x46350c['response'],_0x3af9df);

},_0x46350c['onerror']=function(){
_0x3af9df['_webAudio']&&(_0x3af9df['_html5']=!0x0,_0x3af9df['_webAudio']=!0x1,_0x3af9df['_sounds']=[],delete _0x1ef6c9[_0x8a597c],_0x3af9df['load']());

};
try{
_0x46350c['send']();

}catch(_0xf4cc3a){
_0x46350c['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x32f38f,_0x61972a){
var _0x4dc0fd=this,_0x214345=null;
if('number'===typeof _0x32f38f)_0x214345=_0x32f38f,_0x32f38f=null;
else{
if('string'===typeof _0x32f38f&&'loaded'===_0x4dc0fd['_state']&&!_0x4dc0fd['_sprite'][_0x32f38f])return null;
if('undefined'===typeof _0x32f38f&&(_0x32f38f='__default',!_0x4dc0fd['_playLock'])){
for(var _0x526592=0x0,_0x24dc72=0x0;
_0x24dc72<_0x4dc0fd['_sounds']['length'];
_0x24dc72++)_0x4dc0fd['_sounds'][_0x24dc72]['_paused']&&!_0x4dc0fd['_sounds'][_0x24dc72]['_ended']&&(_0x526592++,_0x214345=_0x4dc0fd['_sounds'][_0x24dc72]['_id']);
0x1===_0x526592?_0x32f38f=null:_0x214345=null;

}
}var _0x3ae513=_0x214345?_0x4dc0fd['_soundById'](_0x214345):_0x4dc0fd['_inactiveSound']();
if(!_0x3ae513)return null;
_0x214345&&!_0x32f38f&&(_0x32f38f=_0x3ae513['_sprite']||'__default');
if('loaded'!==_0x4dc0fd['_state']){
_0x3ae513['_sprite']=_0x32f38f,_0x3ae513['_ended']=!0x1;
var _0x5dca99=_0x3ae513['_id'];
return _0x4dc0fd['_queue']['push']({
'event':'play','action':function(){
_0x4dc0fd['play'](_0x5dca99);

}
}),_0x5dca99;

}if(_0x214345&&!_0x3ae513['_paused'])return _0x61972a||_0x4dc0fd['_loadQueue']('play'),_0x3ae513['_id'];
_0x4dc0fd['_webAudio']&&_0x1db85b['_autoResume']();
var _0x274c8e=Math['max'](0x0,0x0<_0x3ae513['_seek']?_0x3ae513['_seek']:_0x4dc0fd['_sprite'][_0x32f38f][0x0]/0x3e8),_0x4cde46=Math['max'](0x0,(_0x4dc0fd['_sprite'][_0x32f38f][0x0]+_0x4dc0fd['_sprite'][_0x32f38f][0x1])/0x3e8-_0x274c8e),_0x3dfbea=0x3e8*_0x4cde46/Math['abs'](_0x3ae513['_rate']),_0x213494=_0x4dc0fd['_sprite'][_0x32f38f][0x0]/0x3e8,_0xb7280e=(_0x4dc0fd['_sprite'][_0x32f38f][0x0]+_0x4dc0fd['_sprite'][_0x32f38f][0x1])/0x3e8;
_0x3ae513['_sprite']=_0x32f38f,_0x3ae513['_ended']=!0x1;
var _0x7f4a2=function(){
_0x3ae513['_paused']=!0x1,_0x3ae513['_seek']=_0x274c8e,_0x3ae513['_start']=_0x213494,_0x3ae513['_stop']=_0xb7280e,_0x3ae513['_loop']=!(!_0x3ae513['_loop']&&!_0x4dc0fd['_sprite'][_0x32f38f][0x2]);

};
if(_0x274c8e>=_0xb7280e)_0x4dc0fd['_ended'](_0x3ae513);
else{
var _0x4d15d3=_0x3ae513['_node'];
if(_0x4dc0fd['_webAudio'])_0x214345=function(){
_0x4dc0fd['_playLock']=!0x1,_0x7f4a2(),_0x4dc0fd['_refreshBuffer'](_0x3ae513),_0x4d15d3['gain']['setValueAtTime'](_0x3ae513['_muted']||_0x4dc0fd['_muted']?0x0:_0x3ae513['_volume'],_0x1db85b['ctx']['currentTime']),_0x3ae513['_playStart']=_0x1db85b['ctx']['currentTime'],'undefined'===typeof _0x4d15d3['bufferSource']['start']?_0x3ae513['_loop']?_0x4d15d3['bufferSource']['noteGrainOn'](0x0,_0x274c8e,0x15180):_0x4d15d3['bufferSource']['noteGrainOn'](0x0,_0x274c8e,_0x4cde46):_0x3ae513['_loop']?_0x4d15d3['bufferSource']['start'](0x0,_0x274c8e,0x15180):_0x4d15d3['bufferSource']['start'](0x0,_0x274c8e,_0x4cde46),Infinity!==_0x3dfbea&&(_0x4dc0fd['_endTimers'][_0x3ae513['_id']]=setTimeout(_0x4dc0fd['_ended']['bind'](_0x4dc0fd,_0x3ae513),_0x3dfbea)),_0x61972a||setTimeout(function(){
_0x4dc0fd['_emit']('play',_0x3ae513['_id']),_0x4dc0fd['_loadQueue']();

},0x0);

},'running'===_0x1db85b['state']&&'interrupted'!==_0x1db85b['ctx']['state']?_0x214345():(_0x4dc0fd['_playLock']=!0x0,_0x4dc0fd['once']('resume',_0x214345),_0x4dc0fd['_clearTimer'](_0x3ae513['_id']));
else{
var _0x5b04cc=function(){
_0x4d15d3['currentTime']=_0x274c8e,_0x4d15d3['muted']=_0x3ae513['_muted']||_0x4dc0fd['_muted']||_0x1db85b['_muted']||_0x4d15d3['muted'],_0x4d15d3['volume']=_0x3ae513['_volume']*_0x1db85b['volume'](),_0x4d15d3['playbackRate']=_0x3ae513['_rate'];
try{
var _0x436f08=_0x4d15d3['play']();
_0x436f08&&'undefined'!==typeof Promise&&(_0x436f08 instanceof Promise||'function'===typeof _0x436f08['then'])?(_0x4dc0fd['_playLock']=!0x0,_0x7f4a2(),_0x436f08['then'](function(){
_0x4dc0fd['_playLock']=!0x1,_0x4d15d3['_unlocked']=!0x0,_0x61972a||(_0x4dc0fd['_emit']('play',_0x3ae513['_id']),_0x4dc0fd['_loadQueue']());

})['catch'](function(){
_0x4dc0fd['_playLock']=!0x1,_0x4dc0fd['_emit']('playerror',_0x3ae513['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x3ae513['_ended']=!0x0,_0x3ae513['_paused']=!0x0;

})):_0x61972a||(_0x4dc0fd['_playLock']=!0x1,_0x7f4a2(),_0x4dc0fd['_emit']('play',_0x3ae513['_id']),_0x4dc0fd['_loadQueue']()),_0x4d15d3['playbackRate']=_0x3ae513['_rate'],_0x4d15d3['paused']?_0x4dc0fd['_emit']('playerror',_0x3ae513['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x32f38f||_0x3ae513['_loop']?_0x4dc0fd['_endTimers'][_0x3ae513['_id']]=setTimeout(_0x4dc0fd['_ended']['bind'](_0x4dc0fd,_0x3ae513),_0x3dfbea):(_0x4dc0fd['_endTimers'][_0x3ae513['_id']]=function(){
_0x4dc0fd['_ended'](_0x3ae513),_0x4d15d3['removeEventListener']('ended',_0x4dc0fd['_endTimers'][_0x3ae513['_id']],!0x1);

},_0x4d15d3['addEventListener']('ended',_0x4dc0fd['_endTimers'][_0x3ae513['_id']],!0x1));

}catch(_0x46c037){
_0x4dc0fd['_emit']('playerror',_0x3ae513['_id'],_0x46c037);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x4d15d3['src']&&(_0x4d15d3['src']=_0x4dc0fd['_src'],_0x4d15d3['load']()),_0x214345=window&&window['ejecta']||!_0x4d15d3['readyState']&&_0x1db85b['_navigator']['isCocoonJS'];
if(0x3<=_0x4d15d3['readyState']||_0x214345)_0x5b04cc();
else{
_0x4dc0fd['_playLock']=!0x0;
var _0x3cbd6e=function(){
_0x5b04cc(),_0x4d15d3['removeEventListener'](_0x1db85b['_canPlayEvent'],_0x3cbd6e,!0x1);

};
_0x4d15d3['addEventListener'](_0x1db85b['_canPlayEvent'],_0x3cbd6e,!0x1),_0x4dc0fd['_clearTimer'](_0x3ae513['_id']);

}
}return _0x3ae513['_id'];

}
},'pause':function(_0x3e6a6a,_0x2a8036){
var _0x12a295=this;
if('loaded'!==_0x12a295['_state']||_0x12a295['_playLock'])return _0x12a295['_queue']['push']({
'event':'pause','action':function(){
_0x12a295['pause'](_0x3e6a6a);

}
}),_0x12a295;
for(var _0x3204c6=_0x12a295['_getSoundIds'](_0x3e6a6a),_0x4a43dd=0x0;
_0x4a43dd<_0x3204c6['length'];
_0x4a43dd++){
_0x12a295['_clearTimer'](_0x3204c6[_0x4a43dd]);
var _0x10e362=_0x12a295['_soundById'](_0x3204c6[_0x4a43dd]);
if(_0x10e362&&!_0x10e362['_paused']&&(_0x10e362['_seek']=_0x12a295['seek'](_0x3204c6[_0x4a43dd]),_0x10e362['_rateSeek']=0x0,_0x10e362['_paused']=!0x0,_0x12a295['_stopFade'](_0x3204c6[_0x4a43dd]),_0x10e362['_node'])){
if(_0x12a295['_webAudio']){
if(!_0x10e362['_node']['bufferSource'])continue;
'undefined'===typeof _0x10e362['_node']['bufferSource']['stop']?_0x10e362['_node']['bufferSource']['noteOff'](0x0):_0x10e362['_node']['bufferSource']['stop'](0x0),_0x12a295['_cleanBuffer'](_0x10e362['_node']);

}else(!isNaN(_0x10e362['_node']['duration'])||Infinity===_0x10e362['_node']['duration'])&&_0x10e362['_node']['pause']();

}_0x2a8036||_0x12a295['_emit']('pause',_0x10e362?_0x10e362['_id']:null);

}return _0x12a295;

},'stop':function(_0x1ec802,_0x113c58){
var _0x340e48=this;
if('loaded'!==_0x340e48['_state']||_0x340e48['_playLock'])return _0x340e48['_queue']['push']({
'event':'stop','action':function(){
_0x340e48['stop'](_0x1ec802);

}
}),_0x340e48;
for(var _0x3e3a74=_0x340e48['_getSoundIds'](_0x1ec802),_0x2db74f=0x0;
_0x2db74f<_0x3e3a74['length'];
_0x2db74f++){
_0x340e48['_clearTimer'](_0x3e3a74[_0x2db74f]);
var _0x1d14ad=_0x340e48['_soundById'](_0x3e3a74[_0x2db74f]);
if(_0x1d14ad){
_0x1d14ad['_seek']=_0x1d14ad['_start']||0x0,_0x1d14ad['_rateSeek']=0x0,_0x1d14ad['_paused']=!0x0,_0x1d14ad['_ended']=!0x0,_0x340e48['_stopFade'](_0x3e3a74[_0x2db74f]);
if(_0x1d14ad['_node']){
if(_0x340e48['_webAudio'])_0x1d14ad['_node']['bufferSource']&&('undefined'===typeof _0x1d14ad['_node']['bufferSource']['stop']?_0x1d14ad['_node']['bufferSource']['noteOff'](0x0):_0x1d14ad['_node']['bufferSource']['stop'](0x0),_0x340e48['_cleanBuffer'](_0x1d14ad['_node']));
else{
if(!isNaN(_0x1d14ad['_node']['duration'])||Infinity===_0x1d14ad['_node']['duration'])_0x1d14ad['_node']['currentTime']=_0x1d14ad['_start']||0x0,_0x1d14ad['_node']['pause'](),Infinity===_0x1d14ad['_node']['duration']&&_0x340e48['_clearSound'](_0x1d14ad['_node']);

}
}_0x113c58||_0x340e48['_emit']('stop',_0x1d14ad['_id']);

}
}return _0x340e48;

},'mute':function(_0x2dc6bf,_0x4a4500){
var _0x48ffe7=this;
if('loaded'!==_0x48ffe7['_state']||_0x48ffe7['_playLock'])return _0x48ffe7['_queue']['push']({
'event':'mute','action':function(){
_0x48ffe7['mute'](_0x2dc6bf,_0x4a4500);

}
}),_0x48ffe7;
if('undefined'===typeof _0x4a4500){
if('boolean'===typeof _0x2dc6bf)_0x48ffe7['_muted']=_0x2dc6bf;
else return _0x48ffe7['_muted'];

}for(var _0x57e766=_0x48ffe7['_getSoundIds'](_0x4a4500),_0x1e21fb=0x0;
_0x1e21fb<_0x57e766['length'];
_0x1e21fb++){
var _0x7c2461=_0x48ffe7['_soundById'](_0x57e766[_0x1e21fb]);
_0x7c2461&&(_0x7c2461['_muted']=_0x2dc6bf,_0x7c2461['_interval']&&_0x48ffe7['_stopFade'](_0x7c2461['_id']),_0x48ffe7['_webAudio']&&_0x7c2461['_node']?_0x7c2461['_node']['gain']['setValueAtTime'](_0x2dc6bf?0x0:_0x7c2461['_volume'],_0x1db85b['ctx']['currentTime']):_0x7c2461['_node']&&(_0x7c2461['_node']['muted']=_0x1db85b['_muted']?!0x0:_0x2dc6bf),_0x48ffe7['_emit']('mute',_0x7c2461['_id']));

}return _0x48ffe7;

},'volume':function(){
var _0x5dfa20=this,_0x332192=arguments,_0x106127,_0x3b417f;
if(0x0===_0x332192['length'])return _0x5dfa20['_volume'];
0x1===_0x332192['length']||0x2===_0x332192['length']&&'undefined'===typeof _0x332192[0x1]?0x0<=_0x5dfa20['_getSoundIds']()['indexOf'](_0x332192[0x0])?_0x3b417f=parseInt(_0x332192[0x0],0xa):_0x106127=parseFloat(_0x332192[0x0]):0x2<=_0x332192['length']&&(_0x106127=parseFloat(_0x332192[0x0]),_0x3b417f=parseInt(_0x332192[0x1],0xa));
var _0x13c083;
if('undefined'!==typeof _0x106127&&0x0<=_0x106127&&0x1>=_0x106127){
if('loaded'!==_0x5dfa20['_state']||_0x5dfa20['_playLock'])return _0x5dfa20['_queue']['push']({
'event':'volume','action':function(){
_0x5dfa20['volume']['apply'](_0x5dfa20,_0x332192);

}
}),_0x5dfa20;
'undefined'===typeof _0x3b417f&&(_0x5dfa20['_volume']=_0x106127),_0x3b417f=_0x5dfa20['_getSoundIds'](_0x3b417f);
for(var _0x5a9c29=0x0;
_0x5a9c29<_0x3b417f['length'];
_0x5a9c29++)if(_0x13c083=_0x5dfa20['_soundById'](_0x3b417f[_0x5a9c29]))_0x13c083['_volume']=_0x106127,_0x332192[0x2]||_0x5dfa20['_stopFade'](_0x3b417f[_0x5a9c29]),_0x5dfa20['_webAudio']&&_0x13c083['_node']&&!_0x13c083['_muted']?_0x13c083['_node']['gain']['setValueAtTime'](_0x106127,_0x1db85b['ctx']['currentTime']):_0x13c083['_node']&&!_0x13c083['_muted']&&(_0x13c083['_node']['volume']=_0x106127*_0x1db85b['volume']()),_0x5dfa20['_emit']('volume',_0x13c083['_id']);

}else return(_0x13c083=_0x3b417f?_0x5dfa20['_soundById'](_0x3b417f):_0x5dfa20['_sounds'][0x0])?_0x13c083['_volume']:0x0;
return _0x5dfa20;

},'fade':function(_0x4363b1,_0x37bac8,_0x4d0709,_0x5e0fc0){
var _0x3f7063=this;
if('loaded'!==_0x3f7063['_state']||_0x3f7063['_playLock'])return _0x3f7063['_queue']['push']({
'event':'fade','action':function(){
_0x3f7063['fade'](_0x4363b1,_0x37bac8,_0x4d0709,_0x5e0fc0);

}
}),_0x3f7063;
_0x4363b1=Math['min'](Math['max'](0x0,parseFloat(_0x4363b1)),0x1),_0x37bac8=Math['min'](Math['max'](0x0,parseFloat(_0x37bac8)),0x1),_0x4d0709=parseFloat(_0x4d0709),_0x3f7063['volume'](_0x4363b1,_0x5e0fc0);
for(var _0x2bb2e1=_0x3f7063['_getSoundIds'](_0x5e0fc0),_0x4a6400=0x0;
_0x4a6400<_0x2bb2e1['length'];
_0x4a6400++){
var _0x33e20b=_0x3f7063['_soundById'](_0x2bb2e1[_0x4a6400]);
if(_0x33e20b){
_0x5e0fc0||_0x3f7063['_stopFade'](_0x2bb2e1[_0x4a6400]);
if(_0x3f7063['_webAudio']&&!_0x33e20b['_muted']){
var _0xf90252=_0x1db85b['ctx']['currentTime'],_0x1e2325=_0xf90252+_0x4d0709/0x3e8;
_0x33e20b['_volume']=_0x4363b1,_0x33e20b['_node']['gain']['setValueAtTime'](_0x4363b1,_0xf90252),_0x33e20b['_node']['gain']['linearRampToValueAtTime'](_0x37bac8,_0x1e2325);

}_0x3f7063['_startFadeInterval'](_0x33e20b,_0x4363b1,_0x37bac8,_0x4d0709,_0x2bb2e1[_0x4a6400],'undefined'===typeof _0x5e0fc0);

}
}return _0x3f7063;

},'_startFadeInterval':function(_0x9c8e20,_0x139ef4,_0x3b7c53,_0x23d24b,_0x59a126,_0x43a8c1){
var _0x1bdc98=this,_0x37c6c4=_0x139ef4,_0xd5f529=_0x3b7c53-_0x139ef4;
_0x59a126=Math['abs'](_0xd5f529/0.01),_0x59a126=Math['max'](0x4,0x0<_0x59a126?_0x23d24b/_0x59a126:_0x23d24b);
var _0x463b74=Date['now']();
_0x9c8e20['_fadeTo']=_0x3b7c53,_0x9c8e20['_interval']=setInterval(function(){
var _0x2064fa=(Date['now']()-_0x463b74)/_0x23d24b;
_0x463b74=Date['now'](),_0x37c6c4+=_0xd5f529*_0x2064fa,_0x37c6c4=0x0>_0xd5f529?Math['max'](_0x3b7c53,_0x37c6c4):Math['min'](_0x3b7c53,_0x37c6c4),_0x37c6c4=Math['round'](0x64*_0x37c6c4)/0x64,_0x1bdc98['_webAudio']?_0x9c8e20['_volume']=_0x37c6c4:_0x1bdc98['volume'](_0x37c6c4,_0x9c8e20['_id'],!0x0),_0x43a8c1&&(_0x1bdc98['_volume']=_0x37c6c4);
if(_0x3b7c53<_0x139ef4&&_0x37c6c4<=_0x3b7c53||_0x3b7c53>_0x139ef4&&_0x37c6c4>=_0x3b7c53)clearInterval(_0x9c8e20['_interval']),_0x9c8e20['_interval']=null,_0x9c8e20['_fadeTo']=null,_0x1bdc98['volume'](_0x3b7c53,_0x9c8e20['_id']),_0x1bdc98['_emit']('fade',_0x9c8e20['_id']);

},_0x59a126);

},'_stopFade':function(_0x5918af){
var _0x8fc75b=this['_soundById'](_0x5918af);
return _0x8fc75b&&_0x8fc75b['_interval']&&(this['_webAudio']&&_0x8fc75b['_node']['gain']['cancelScheduledValues'](_0x1db85b['ctx']['currentTime']),clearInterval(_0x8fc75b['_interval']),_0x8fc75b['_interval']=null,this['volume'](_0x8fc75b['_fadeTo'],_0x5918af),_0x8fc75b['_fadeTo']=null,this['_emit']('fade',_0x5918af)),this;

},'loop':function(){
var _0x5d8af8=arguments,_0x33c720,_0x4790e0;
if(0x0===_0x5d8af8['length'])return this['_loop'];
if(0x1===_0x5d8af8['length']){
if('boolean'===typeof _0x5d8af8[0x0])this['_loop']=_0x33c720=_0x5d8af8[0x0];
else return(_0x5d8af8=this['_soundById'](parseInt(_0x5d8af8[0x0],0xa)))?_0x5d8af8['_loop']:!0x1;

}else 0x2===_0x5d8af8['length']&&(_0x33c720=_0x5d8af8[0x0],_0x4790e0=parseInt(_0x5d8af8[0x1],0xa));
_0x4790e0=this['_getSoundIds'](_0x4790e0);
for(var _0x5e7cc6=0x0;
_0x5e7cc6<_0x4790e0['length'];
_0x5e7cc6++)if(_0x5d8af8=this['_soundById'](_0x4790e0[_0x5e7cc6])){
if(_0x5d8af8['_loop']=_0x33c720,this['_webAudio']&&_0x5d8af8['_node']&&_0x5d8af8['_node']['bufferSource']&&(_0x5d8af8['_node']['bufferSource']['loop']=_0x33c720))_0x5d8af8['_node']['bufferSource']['loopStart']=_0x5d8af8['_start']||0x0,_0x5d8af8['_node']['bufferSource']['loopEnd']=_0x5d8af8['_stop'];

}return this;

},'rate':function(){
var _0x4390a1=this,_0x40cd67=arguments,_0x59246f,_0x3af952;
0x0===_0x40cd67['length']?_0x3af952=_0x4390a1['_sounds'][0x0]['_id']:0x1===_0x40cd67['length']?0x0<=_0x4390a1['_getSoundIds']()['indexOf'](_0x40cd67[0x0])?_0x3af952=parseInt(_0x40cd67[0x0],0xa):_0x59246f=parseFloat(_0x40cd67[0x0]):0x2===_0x40cd67['length']&&(_0x59246f=parseFloat(_0x40cd67[0x0]),_0x3af952=parseInt(_0x40cd67[0x1],0xa));
var _0x33fffe;
if('number'===typeof _0x59246f){
if('loaded'!==_0x4390a1['_state']||_0x4390a1['_playLock'])return _0x4390a1['_queue']['push']({
'event':'rate','action':function(){
_0x4390a1['rate']['apply'](_0x4390a1,_0x40cd67);

}
}),_0x4390a1;
'undefined'===typeof _0x3af952&&(_0x4390a1['_rate']=_0x59246f),_0x3af952=_0x4390a1['_getSoundIds'](_0x3af952);
for(var _0x5a2555=0x0;
_0x5a2555<_0x3af952['length'];
_0x5a2555++)if(_0x33fffe=_0x4390a1['_soundById'](_0x3af952[_0x5a2555])){
_0x4390a1['playing'](_0x3af952[_0x5a2555])&&(_0x33fffe['_rateSeek']=_0x4390a1['seek'](_0x3af952[_0x5a2555]),_0x33fffe['_playStart']=_0x4390a1['_webAudio']?_0x1db85b['ctx']['currentTime']:_0x33fffe['_playStart']),_0x33fffe['_rate']=_0x59246f,_0x4390a1['_webAudio']&&_0x33fffe['_node']&&_0x33fffe['_node']['bufferSource']?_0x33fffe['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x59246f,_0x1db85b['ctx']['currentTime']):_0x33fffe['_node']&&(_0x33fffe['_node']['playbackRate']=_0x59246f);
var _0x49bc16=_0x4390a1['seek'](_0x3af952[_0x5a2555]),_0x49bc16=0x3e8*((_0x4390a1['_sprite'][_0x33fffe['_sprite']][0x0]+_0x4390a1['_sprite'][_0x33fffe['_sprite']][0x1])/0x3e8-_0x49bc16)/Math['abs'](_0x33fffe['_rate']);
if(_0x4390a1['_endTimers'][_0x3af952[_0x5a2555]]||!_0x33fffe['_paused'])_0x4390a1['_clearTimer'](_0x3af952[_0x5a2555]),_0x4390a1['_endTimers'][_0x3af952[_0x5a2555]]=setTimeout(_0x4390a1['_ended']['bind'](_0x4390a1,_0x33fffe),_0x49bc16);
_0x4390a1['_emit']('rate',_0x33fffe['_id']);

}
}else return(_0x33fffe=_0x4390a1['_soundById'](_0x3af952))?_0x33fffe['_rate']:_0x4390a1['_rate'];
return _0x4390a1;

},'seek':function(){
var _0x48baf8=this,_0x5b26bd=arguments,_0x4725df,_0x44dc8a;
0x0===_0x5b26bd['length']?_0x44dc8a=_0x48baf8['_sounds'][0x0]['_id']:0x1===_0x5b26bd['length']?0x0<=_0x48baf8['_getSoundIds']()['indexOf'](_0x5b26bd[0x0])?_0x44dc8a=parseInt(_0x5b26bd[0x0],0xa):_0x48baf8['_sounds']['length']&&(_0x44dc8a=_0x48baf8['_sounds'][0x0]['_id'],_0x4725df=parseFloat(_0x5b26bd[0x0])):0x2===_0x5b26bd['length']&&(_0x4725df=parseFloat(_0x5b26bd[0x0]),_0x44dc8a=parseInt(_0x5b26bd[0x1],0xa));
if('undefined'===typeof _0x44dc8a)return _0x48baf8;
if('loaded'!==_0x48baf8['_state']||_0x48baf8['_playLock'])return _0x48baf8['_queue']['push']({
'event':'seek','action':function(){
_0x48baf8['seek']['apply'](_0x48baf8,_0x5b26bd);

}
}),_0x48baf8;
var _0x2e20f2=_0x48baf8['_soundById'](_0x44dc8a);
if(_0x2e20f2){
if('number'===typeof _0x4725df&&0x0<=_0x4725df){
var _0x2a3d58=_0x48baf8['playing'](_0x44dc8a);
_0x2a3d58&&_0x48baf8['pause'](_0x44dc8a,!0x0),_0x2e20f2['_seek']=_0x4725df,_0x2e20f2['_ended']=!0x1,_0x48baf8['_clearTimer'](_0x44dc8a),!_0x48baf8['_webAudio']&&_0x2e20f2['_node']&&!isNaN(_0x2e20f2['_node']['duration'])&&(_0x2e20f2['_node']['currentTime']=_0x4725df);
var _0x17fe3c=function(){
_0x48baf8['_emit']('seek',_0x44dc8a),_0x2a3d58&&_0x48baf8['play'](_0x44dc8a,!0x0);

};
if(_0x2a3d58&&!_0x48baf8['_webAudio']){
var _0xff4443=function(){
_0x48baf8['_playLock']?setTimeout(_0xff4443,0x0):_0x17fe3c();

};
setTimeout(_0xff4443,0x0);

}else _0x17fe3c();

}else return _0x48baf8['_webAudio']?(_0x4725df=_0x48baf8['playing'](_0x44dc8a)?_0x1db85b['ctx']['currentTime']-_0x2e20f2['_playStart']:0x0,_0x2e20f2['_seek']+((_0x2e20f2['_rateSeek']?_0x2e20f2['_rateSeek']-_0x2e20f2['_seek']:0x0)+_0x4725df*Math['abs'](_0x2e20f2['_rate']))):_0x2e20f2['_node']['currentTime'];

}return _0x48baf8;

},'playing':function(_0x5758b0){
if('number'===typeof _0x5758b0)return(_0x5758b0=this['_soundById'](_0x5758b0))?!_0x5758b0['_paused']:!0x1;
for(_0x5758b0=0x0;
_0x5758b0<this['_sounds']['length'];
_0x5758b0++)if(!this['_sounds'][_0x5758b0]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x2a8c80){
var _0x51747f=this['_duration'];
return(_0x2a8c80=this['_soundById'](_0x2a8c80))&&(_0x51747f=this['_sprite'][_0x2a8c80['_sprite']][0x1]/0x3e8),_0x51747f;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x2795b1=this['_sounds'],_0x2ce616=0x0;
_0x2ce616<_0x2795b1['length'];
_0x2ce616++)_0x2795b1[_0x2ce616]['_paused']||this['stop'](_0x2795b1[_0x2ce616]['_id']),this['_webAudio']||(this['_clearSound'](_0x2795b1[_0x2ce616]['_node']),_0x2795b1[_0x2ce616]['_node']['removeEventListener']('error',_0x2795b1[_0x2ce616]['_errorFn'],!0x1),_0x2795b1[_0x2ce616]['_node']['removeEventListener'](_0x1db85b['_canPlayEvent'],_0x2795b1[_0x2ce616]['_loadFn'],!0x1),_0x1db85b['_releaseHtml5Audio'](_0x2795b1[_0x2ce616]['_node'])),delete _0x2795b1[_0x2ce616]['_node'],this['_clearTimer'](_0x2795b1[_0x2ce616]['_id']);
_0x2ce616=_0x1db85b['_howls']['indexOf'](this),0x0<=_0x2ce616&&_0x1db85b['_howls']['splice'](_0x2ce616,0x1),_0x2795b1=!0x0;
for(_0x2ce616=0x0;
_0x2ce616<_0x1db85b['_howls']['length'];
_0x2ce616++)if(_0x1db85b['_howls'][_0x2ce616]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x1db85b['_howls'][_0x2ce616]['_src'])){
_0x2795b1=!0x1;
break;

}return _0x1ef6c9&&_0x2795b1&&delete _0x1ef6c9[this['_src']],_0x1db85b['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x3ef11e,_0x5c7024,_0x3623e8,_0x200076){
return _0x3ef11e=this['_on'+_0x3ef11e],'function'===typeof _0x5c7024&&_0x3ef11e['push'](_0x200076?{
'id':_0x3623e8,'fn':_0x5c7024,'once':_0x200076
}:{
'id':_0x3623e8,'fn':_0x5c7024
}),this;

},'off':function(_0x5d7873,_0x5711dd,_0x3a5872){
var _0x1adae6=this['_on'+_0x5d7873],_0x1620c9=0x0;
'number'===typeof _0x5711dd&&(_0x3a5872=_0x5711dd,_0x5711dd=null);
if(_0x5711dd||_0x3a5872)for(_0x1620c9=0x0;
_0x1620c9<_0x1adae6['length'];
_0x1620c9++){
if(_0x5d7873=_0x3a5872===_0x1adae6[_0x1620c9]['id'],_0x5711dd===_0x1adae6[_0x1620c9]['fn']&&_0x5d7873||!_0x5711dd&&_0x5d7873){
_0x1adae6['splice'](_0x1620c9,0x1);
break;

}
}else{
if(_0x5d7873)this['_on'+_0x5d7873]=[];
else{
_0x5711dd=Object['keys'](this);
for(_0x1620c9=0x0;
_0x1620c9<_0x5711dd['length'];
_0x1620c9++)0x0===_0x5711dd[_0x1620c9]['indexOf']('_on')&&Array['isArray'](this[_0x5711dd[_0x1620c9]])&&(this[_0x5711dd[_0x1620c9]]=[]);

}
}return this;

},'once':function(_0x3b8941,_0x27f11c,_0x30de22){
return this['on'](_0x3b8941,_0x27f11c,_0x30de22,0x1),this;

},'_emit':function(_0x3839e1,_0x151f2b,_0x1b5de4){
for(var _0x19140b=this['_on'+_0x3839e1],_0x453f64=_0x19140b['length']-0x1;
0x0<=_0x453f64;
_0x453f64--)if(!_0x19140b[_0x453f64]['id']||_0x19140b[_0x453f64]['id']===_0x151f2b||'load'===_0x3839e1)setTimeout(function(_0x18282f){
_0x18282f['call'](this,_0x151f2b,_0x1b5de4);

}['bind'](this,_0x19140b[_0x453f64]['fn']),0x0),_0x19140b[_0x453f64]['once']&&this['off'](_0x3839e1,_0x19140b[_0x453f64]['fn'],_0x19140b[_0x453f64]['id']);
return this['_loadQueue'](_0x3839e1),this;

},'_loadQueue':function(_0x56a030){
if(0x0<this['_queue']['length']){
var _0x27885e=this['_queue'][0x0];
_0x27885e['event']===_0x56a030&&(this['_queue']['shift'](),this['_loadQueue']()),_0x56a030||_0x27885e['action']();

}return this;

},'_ended':function(_0x29b8b8){
var _0x380e98=_0x29b8b8['_sprite'];
if(!this['_webAudio']&&_0x29b8b8['_node']&&!_0x29b8b8['_node']['paused']&&!_0x29b8b8['_node']['ended']&&_0x29b8b8['_node']['currentTime']<_0x29b8b8['_stop'])return setTimeout(this['_ended']['bind'](this,_0x29b8b8),0x64),this;
_0x380e98=!(!_0x29b8b8['_loop']&&!this['_sprite'][_0x380e98][0x2]),this['_emit']('end',_0x29b8b8['_id']),!this['_webAudio']&&_0x380e98&&this['stop'](_0x29b8b8['_id'],!0x0)['play'](_0x29b8b8['_id']);
if(this['_webAudio']&&_0x380e98){
this['_emit']('play',_0x29b8b8['_id']),_0x29b8b8['_seek']=_0x29b8b8['_start']||0x0,_0x29b8b8['_rateSeek']=0x0,_0x29b8b8['_playStart']=_0x1db85b['ctx']['currentTime'];
var _0x2feecf=0x3e8*(_0x29b8b8['_stop']-_0x29b8b8['_start'])/Math['abs'](_0x29b8b8['_rate']);
this['_endTimers'][_0x29b8b8['_id']]=setTimeout(this['_ended']['bind'](this,_0x29b8b8),_0x2feecf);

}return this['_webAudio']&&!_0x380e98&&(_0x29b8b8['_paused']=!0x0,_0x29b8b8['_ended']=!0x0,_0x29b8b8['_seek']=_0x29b8b8['_start']||0x0,_0x29b8b8['_rateSeek']=0x0,this['_clearTimer'](_0x29b8b8['_id']),this['_cleanBuffer'](_0x29b8b8['_node']),_0x1db85b['_autoSuspend']()),!this['_webAudio']&&!_0x380e98&&this['stop'](_0x29b8b8['_id'],!0x0),this;

},'_clearTimer':function(_0x22d628){
if(this['_endTimers'][_0x22d628]){
if('function'!==typeof this['_endTimers'][_0x22d628])clearTimeout(this['_endTimers'][_0x22d628]);
else{
var _0x578941=this['_soundById'](_0x22d628);
_0x578941&&_0x578941['_node']&&_0x578941['_node']['removeEventListener']('ended',this['_endTimers'][_0x22d628],!0x1);

}delete this['_endTimers'][_0x22d628];

}return this;

},'_soundById':function(_0x509ce5){
for(var _0x4d88a0=0x0;
_0x4d88a0<this['_sounds']['length'];
_0x4d88a0++)if(_0x509ce5===this['_sounds'][_0x4d88a0]['_id'])return this['_sounds'][_0x4d88a0];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x3d7aed=0x0;
_0x3d7aed<this['_sounds']['length'];
_0x3d7aed++)if(this['_sounds'][_0x3d7aed]['_ended'])return this['_sounds'][_0x3d7aed]['reset']();
return new _0x580513(this);

},'_drain':function(){
var _0x2606ef=this['_pool'],_0xb8661e=0x0,_0x7a985f=0x0;
if(!(this['_sounds']['length']<_0x2606ef)){
for(_0x7a985f=0x0;
_0x7a985f<this['_sounds']['length'];
_0x7a985f++)this['_sounds'][_0x7a985f]['_ended']&&_0xb8661e++;
for(_0x7a985f=this['_sounds']['length']-0x1;
0x0<=_0x7a985f&&!(_0xb8661e<=_0x2606ef);
_0x7a985f--)this['_sounds'][_0x7a985f]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x7a985f]['_node']&&this['_sounds'][_0x7a985f]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x7a985f,0x1),_0xb8661e--);

}
},'_getSoundIds':function(_0x5d3238){
if('undefined'===typeof _0x5d3238){
_0x5d3238=[];
for(var _0x51fcc8=0x0;
_0x51fcc8<this['_sounds']['length'];
_0x51fcc8++)_0x5d3238['push'](this['_sounds'][_0x51fcc8]['_id']);
return _0x5d3238;

}return[_0x5d3238];

},'_refreshBuffer':function(_0x316adf){
_0x316adf['_node']['bufferSource']=_0x1db85b['ctx']['createBufferSource'](),_0x316adf['_node']['bufferSource']['buffer']=_0x1ef6c9[this['_src']],_0x316adf['_panner']?_0x316adf['_node']['bufferSource']['connect'](_0x316adf['_panner']):_0x316adf['_node']['bufferSource']['connect'](_0x316adf['_node']);
if(_0x316adf['_node']['bufferSource']['loop']=_0x316adf['_loop'])_0x316adf['_node']['bufferSource']['loopStart']=_0x316adf['_start']||0x0,_0x316adf['_node']['bufferSource']['loopEnd']=_0x316adf['_stop']||0x0;
return _0x316adf['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x316adf['_rate'],_0x1db85b['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x3948e2){
var _0x32fb2a=_0x1db85b['_navigator']&&0x0<=_0x1db85b['_navigator']['vendor']['indexOf']('Apple');
if(_0x1db85b['_scratchBuffer']&&_0x3948e2['bufferSource']&&(_0x3948e2['bufferSource']['onended']=null,_0x3948e2['bufferSource']['disconnect'](0x0),_0x32fb2a))try{
_0x3948e2['bufferSource']['buffer']=_0x1db85b['_scratchBuffer'];

}catch(_0x376360){

}return _0x3948e2['bufferSource']=null,this;

},'_clearSound':function(_0x513a80){
/MSIE |Trident\//['test'](_0x1db85b['_navigator']&&_0x1db85b['_navigator']['userAgent'])||(_0x513a80['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x580513=function(_0x3dda73){
this['_parent']=_0x3dda73,this['init']();

};
_0x580513['prototype']={
'init':function(){
var _0x353661=this['_parent'];
return this['_muted']=_0x353661['_muted'],this['_loop']=_0x353661['_loop'],this['_volume']=_0x353661['_volume'],this['_rate']=_0x353661['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x1db85b['_counter'],_0x353661['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x57d336=this['_parent'],_0x30ab99=_0x1db85b['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x57d336['_webAudio']?(this['_node']='undefined'===typeof _0x1db85b['ctx']['createGain']?_0x1db85b['ctx']['createGainNode']():_0x1db85b['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x30ab99,_0x1db85b['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x1db85b['masterGain'])):_0x1db85b['noAudio']||(this['_node']=_0x1db85b['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x1db85b['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x57d336['_src'],this['_node']['preload']=!0x0===_0x57d336['_preload']?'auto':_0x57d336['_preload'],this['_node']['volume']=_0x30ab99*_0x1db85b['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x3f4e5a=this['_parent'];
return this['_muted']=_0x3f4e5a['_muted'],this['_loop']=_0x3f4e5a['_loop'],this['_volume']=_0x3f4e5a['_volume'],this['_rate']=_0x3f4e5a['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x1db85b['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x35afdb=this['_parent'];
_0x35afdb['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x35afdb['_sprite'])['length']&&(_0x35afdb['_sprite']={
'__default':[0x0,0x3e8*_0x35afdb['_duration']]
}),'loaded'!==_0x35afdb['_state']&&(_0x35afdb['_state']='loaded',_0x35afdb['_emit']('load'),_0x35afdb['_loadQueue']()),this['_node']['removeEventListener'](_0x1db85b['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x1ef6c9={

},_0x7645c0=function(_0x15d903,_0x12468b){
var _0x2b411c=function(){
_0x12468b['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x35bf6e=function(_0x53f413){
_0x53f413&&0x0<_0x12468b['_sounds']['length']?(_0x1ef6c9[_0x12468b['_src']]=_0x53f413,_0x11c201(_0x12468b,_0x53f413)):_0x2b411c();

};
'undefined'!==typeof Promise&&0x1===_0x1db85b['ctx']['decodeAudioData']['length']?_0x1db85b['ctx']['decodeAudioData'](_0x15d903)['then'](_0x35bf6e)['catch'](_0x2b411c):_0x1db85b['ctx']['decodeAudioData'](_0x15d903,_0x35bf6e,_0x2b411c);

},_0x11c201=function(_0x300db9,_0x153c40){
_0x153c40&&!_0x300db9['_duration']&&(_0x300db9['_duration']=_0x153c40['duration']),0x0===Object['keys'](_0x300db9['_sprite'])['length']&&(_0x300db9['_sprite']={
'__default':[0x0,0x3e8*_0x300db9['_duration']]
}),'loaded'!==_0x300db9['_state']&&(_0x300db9['_state']='loaded',_0x300db9['_emit']('load'),_0x300db9['_loadQueue']());

},_0x180ea4=function(){
if(_0x1db85b['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x1db85b['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x1db85b['ctx']=new webkitAudioContext():_0x1db85b['usingWebAudio']=!0x1;

}catch(_0x524ca7){
_0x1db85b['usingWebAudio']=!0x1;

}_0x1db85b['ctx']||(_0x1db85b['usingWebAudio']=!0x1);
var _0x37c5bc=/iP(hone|od|ad)/['test'](_0x1db85b['_navigator']&&_0x1db85b['_navigator']['platform']),_0x542a23=_0x1db85b['_navigator']&&_0x1db85b['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x542a23=_0x542a23?parseInt(_0x542a23[0x1],0xa):null;
_0x37c5bc&&_0x542a23&&0x9>_0x542a23&&(_0x37c5bc=/safari/['test'](_0x1db85b['_navigator']&&_0x1db85b['_navigator']['userAgent']['toLowerCase']()),_0x1db85b['_navigator']&&!_0x37c5bc&&(_0x1db85b['usingWebAudio']=!0x1)),_0x1db85b['usingWebAudio']&&(_0x1db85b['masterGain']='undefined'===typeof _0x1db85b['ctx']['createGain']?_0x1db85b['ctx']['createGainNode']():_0x1db85b['ctx']['createGain'](),_0x1db85b['masterGain']['gain']['setValueAtTime'](_0x1db85b['_muted']?0x0:_0x1db85b['_volume'],_0x1db85b['ctx']['currentTime']),_0x1db85b['masterGain']['connect'](_0x1db85b['ctx']['destination'])),_0x1db85b['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x1db85b,'Howl':_0x554f0e
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x1db85b,exports['Howl']=_0x554f0e),'undefined'!==typeof global?(global['HowlerGlobal']=_0x3a0e32,global['Howler']=_0x1db85b,global['Howl']=_0x554f0e,global['Sound']=_0x580513):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x3a0e32,window['Howler']=_0x1db85b,window['Howl']=_0x554f0e,window['Sound']=_0x580513);

}()),(function(){
var _0x94f14f=(function(){
var _0x57af26=!![];
return function(_0x3c6ef2,_0x3a1a83){
var _0x4aceaf=_0x57af26?function(){
if(_0x3a1a83){
var _0x3e1e9e=_0x3a1a83['apply'](_0x3c6ef2,arguments);
return _0x3a1a83=null,_0x3e1e9e;

}
}:function(){

};
return _0x57af26=![],_0x4aceaf;

};

}()),_0x2d890f=_0x94f14f(this,function(){
var _0x328417;
try{
var _0x467c35=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x328417=_0x467c35();

}catch(_0x5485f5){
_0x328417=window;

}var _0x5bbb21=_0x328417['console']=_0x328417['console']||{

},_0x37d66d=['log','warn','info','error','exception','table','trace'];
for(var _0x5475ae=0x0;
_0x5475ae<_0x37d66d['length'];
_0x5475ae++){
var _0x202b89=_0x94f14f['constructor']['prototype']['bind'](_0x94f14f),_0x4f63d0=_0x37d66d[_0x5475ae],_0x2892f4=_0x5bbb21[_0x4f63d0]||_0x202b89;
_0x202b89['__proto__']=_0x94f14f['bind'](_0x94f14f),_0x202b89['toString']=_0x2892f4['toString']['bind'](_0x2892f4),_0x5bbb21[_0x4f63d0]=_0x202b89;

}
});
_0x2d890f(),HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x254a78){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x53772d=this['_howls']['length']-0x1;
0x0<=_0x53772d;
_0x53772d--)this['_howls'][_0x53772d]['stereo'](_0x254a78);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x4dffe1,_0x2d41c4,_0x29b863){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x2d41c4='number'!==typeof _0x2d41c4?this['_pos'][0x1]:_0x2d41c4,_0x29b863='number'!==typeof _0x29b863?this['_pos'][0x2]:_0x29b863;
if('number'===typeof _0x4dffe1)this['_pos']=[_0x4dffe1,_0x2d41c4,_0x29b863],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x1bdcdf,_0x10f7b6,_0x2cfd9a,_0x39ee92,_0x4e0f8b,_0x1da7ee){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0xd02e2f=this['_orientation'];
_0x10f7b6='number'!==typeof _0x10f7b6?_0xd02e2f[0x1]:_0x10f7b6,_0x2cfd9a='number'!==typeof _0x2cfd9a?_0xd02e2f[0x2]:_0x2cfd9a,_0x39ee92='number'!==typeof _0x39ee92?_0xd02e2f[0x3]:_0x39ee92,_0x4e0f8b='number'!==typeof _0x4e0f8b?_0xd02e2f[0x4]:_0x4e0f8b,_0x1da7ee='number'!==typeof _0x1da7ee?_0xd02e2f[0x5]:_0x1da7ee;
if('number'===typeof _0x1bdcdf)this['_orientation']=[_0x1bdcdf,_0x10f7b6,_0x2cfd9a,_0x39ee92,_0x4e0f8b,_0x1da7ee],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x1bdcdf,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x10f7b6,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x2cfd9a,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x39ee92,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x4e0f8b,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x1da7ee,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x1bdcdf,_0x10f7b6,_0x2cfd9a,_0x39ee92,_0x4e0f8b,_0x1da7ee);
else return _0xd02e2f;
return this;

};
var _0x3d42f6=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x4fa342){
return this['_orientation']=_0x4fa342['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x4fa342['stereo']||null,this['_pos']=_0x4fa342['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x4fa342['coneInnerAngle']?_0x4fa342['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x4fa342['coneOuterAngle']?_0x4fa342['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x4fa342['coneOuterGain']?_0x4fa342['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x4fa342['distanceModel']?_0x4fa342['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x4fa342['maxDistance']?_0x4fa342['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x4fa342['panningModel']?_0x4fa342['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x4fa342['refDistance']?_0x4fa342['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x4fa342['rolloffFactor']?_0x4fa342['rolloffFactor']:0x1
},this['_onstereo']=_0x4fa342['onstereo']?[{
'fn':_0x4fa342['onstereo']
}]:[],this['_onpos']=_0x4fa342['onpos']?[{
'fn':_0x4fa342['onpos']
}]:[],this['_onorientation']=_0x4fa342['onorientation']?[{
'fn':_0x4fa342['onorientation']
}]:[],_0x3d42f6['call'](this,_0x4fa342);

},Howl['prototype']['stereo']=function(_0x39668a,_0x201300){
var _0x428811=this;
if(!_0x428811['_webAudio'])return _0x428811;
if('loaded'!==_0x428811['_state'])return _0x428811['_queue']['push']({
'event':'stereo','action':function(){
_0x428811['stereo'](_0x39668a,_0x201300);

}
}),_0x428811;
var _0x24f82a='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x201300){
if('number'===typeof _0x39668a)_0x428811['_stereo']=_0x39668a,_0x428811['_pos']=[_0x39668a,0x0,0x0];
else return _0x428811['_stereo'];

}for(var _0x4dabac=_0x428811['_getSoundIds'](_0x201300),_0x2e2840=0x0;
_0x2e2840<_0x4dabac['length'];
_0x2e2840++){
var _0x51462c=_0x428811['_soundById'](_0x4dabac[_0x2e2840]);
if(_0x51462c){
if('number'===typeof _0x39668a)_0x51462c['_stereo']=_0x39668a,_0x51462c['_pos']=[_0x39668a,0x0,0x0],_0x51462c['_node']&&(_0x51462c['_pannerAttr']['panningModel']='equalpower',(!_0x51462c['_panner']||!_0x51462c['_panner']['pan'])&&_0x772a85(_0x51462c,_0x24f82a),'spatial'===_0x24f82a?'undefined'!==typeof _0x51462c['_panner']['positionX']?(_0x51462c['_panner']['positionX']['setValueAtTime'](_0x39668a,Howler['ctx']['currentTime']),_0x51462c['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x51462c['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x51462c['_panner']['setPosition'](_0x39668a,0x0,0x0):_0x51462c['_panner']['pan']['setValueAtTime'](_0x39668a,Howler['ctx']['currentTime'])),_0x428811['_emit']('stereo',_0x51462c['_id']);
else return _0x51462c['_stereo'];

}
}return _0x428811;

},Howl['prototype']['pos']=function(_0x3f24d5,_0x21e235,_0x3bd277,_0xa8e674){
var _0x28dddc=this;
if(!_0x28dddc['_webAudio'])return _0x28dddc;
if('loaded'!==_0x28dddc['_state'])return _0x28dddc['_queue']['push']({
'event':'pos','action':function(){
_0x28dddc['pos'](_0x3f24d5,_0x21e235,_0x3bd277,_0xa8e674);

}
}),_0x28dddc;
_0x21e235='number'!==typeof _0x21e235?0x0:_0x21e235,_0x3bd277='number'!==typeof _0x3bd277?-0.5:_0x3bd277;
if('undefined'===typeof _0xa8e674){
if('number'===typeof _0x3f24d5)_0x28dddc['_pos']=[_0x3f24d5,_0x21e235,_0x3bd277];
else return _0x28dddc['_pos'];

}for(var _0x3088d0=_0x28dddc['_getSoundIds'](_0xa8e674),_0x291e67=0x0;
_0x291e67<_0x3088d0['length'];
_0x291e67++){
var _0x34f229=_0x28dddc['_soundById'](_0x3088d0[_0x291e67]);
if(_0x34f229){
if('number'===typeof _0x3f24d5)_0x34f229['_pos']=[_0x3f24d5,_0x21e235,_0x3bd277],_0x34f229['_node']&&((!_0x34f229['_panner']||_0x34f229['_panner']['pan'])&&_0x772a85(_0x34f229,'spatial'),'undefined'!==typeof _0x34f229['_panner']['positionX']?(_0x34f229['_panner']['positionX']['setValueAtTime'](_0x3f24d5,Howler['ctx']['currentTime']),_0x34f229['_panner']['positionY']['setValueAtTime'](_0x21e235,Howler['ctx']['currentTime']),_0x34f229['_panner']['positionZ']['setValueAtTime'](_0x3bd277,Howler['ctx']['currentTime'])):_0x34f229['_panner']['setPosition'](_0x3f24d5,_0x21e235,_0x3bd277)),_0x28dddc['_emit']('pos',_0x34f229['_id']);
else return _0x34f229['_pos'];

}
}return _0x28dddc;

},Howl['prototype']['orientation']=function(_0x4781ec,_0x510571,_0x5ea4fb,_0x52aa91){
var _0x1757bd=this;
if(!_0x1757bd['_webAudio'])return _0x1757bd;
if('loaded'!==_0x1757bd['_state'])return _0x1757bd['_queue']['push']({
'event':'orientation','action':function(){
_0x1757bd['orientation'](_0x4781ec,_0x510571,_0x5ea4fb,_0x52aa91);

}
}),_0x1757bd;
_0x510571='number'!==typeof _0x510571?_0x1757bd['_orientation'][0x1]:_0x510571,_0x5ea4fb='number'!==typeof _0x5ea4fb?_0x1757bd['_orientation'][0x2]:_0x5ea4fb;
if('undefined'===typeof _0x52aa91){
if('number'===typeof _0x4781ec)_0x1757bd['_orientation']=[_0x4781ec,_0x510571,_0x5ea4fb];
else return _0x1757bd['_orientation'];

}for(var _0x2ba517=_0x1757bd['_getSoundIds'](_0x52aa91),_0x431510=0x0;
_0x431510<_0x2ba517['length'];
_0x431510++){
var _0x151020=_0x1757bd['_soundById'](_0x2ba517[_0x431510]);
if(_0x151020){
if('number'===typeof _0x4781ec)_0x151020['_orientation']=[_0x4781ec,_0x510571,_0x5ea4fb],_0x151020['_node']&&(_0x151020['_panner']||(_0x151020['_pos']||(_0x151020['_pos']=_0x1757bd['_pos']||[0x0,0x0,-0.5]),_0x772a85(_0x151020,'spatial')),'undefined'!==typeof _0x151020['_panner']['orientationX']?(_0x151020['_panner']['orientationX']['setValueAtTime'](_0x4781ec,Howler['ctx']['currentTime']),_0x151020['_panner']['orientationY']['setValueAtTime'](_0x510571,Howler['ctx']['currentTime']),_0x151020['_panner']['orientationZ']['setValueAtTime'](_0x5ea4fb,Howler['ctx']['currentTime'])):_0x151020['_panner']['setOrientation'](_0x4781ec,_0x510571,_0x5ea4fb)),_0x1757bd['_emit']('orientation',_0x151020['_id']);
else return _0x151020['_orientation'];

}
}return _0x1757bd;

},Howl['prototype']['pannerAttr']=function(){
var _0x47dc07=arguments,_0x62b489,_0x815a6d;
if(!this['_webAudio'])return this;
if(0x0===_0x47dc07['length'])return this['_pannerAttr'];
if(0x1===_0x47dc07['length']){
if('object'===typeof _0x47dc07[0x0])_0x62b489=_0x47dc07[0x0],'undefined'===typeof _0x815a6d&&(_0x62b489['pannerAttr']||(_0x62b489['pannerAttr']={
'coneInnerAngle':_0x62b489['coneInnerAngle'],'coneOuterAngle':_0x62b489['coneOuterAngle'],'coneOuterGain':_0x62b489['coneOuterGain'],'distanceModel':_0x62b489['distanceModel'],'maxDistance':_0x62b489['maxDistance'],'refDistance':_0x62b489['refDistance'],'rolloffFactor':_0x62b489['rolloffFactor'],'panningModel':_0x62b489['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x62b489['pannerAttr']['coneInnerAngle']?_0x62b489['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x62b489['pannerAttr']['coneOuterAngle']?_0x62b489['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x62b489['pannerAttr']['coneOuterGain']?_0x62b489['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x62b489['pannerAttr']['distanceModel']?_0x62b489['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x62b489['pannerAttr']['maxDistance']?_0x62b489['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x62b489['pannerAttr']['refDistance']?_0x62b489['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x62b489['pannerAttr']['rolloffFactor']?_0x62b489['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x62b489['pannerAttr']['panningModel']?_0x62b489['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x47dc07=this['_soundById'](parseInt(_0x47dc07[0x0],0xa)))?_0x47dc07['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x47dc07['length']&&(_0x62b489=_0x47dc07[0x0],_0x815a6d=parseInt(_0x47dc07[0x1],0xa));
_0x815a6d=this['_getSoundIds'](_0x815a6d);
for(var _0x312453=0x0;
_0x312453<_0x815a6d['length'];
_0x312453++)if(_0x47dc07=this['_soundById'](_0x815a6d[_0x312453])){
var _0x4dbad8=_0x47dc07['_pannerAttr'],_0x4dbad8={
'coneInnerAngle':'undefined'!==typeof _0x62b489['coneInnerAngle']?_0x62b489['coneInnerAngle']:_0x4dbad8['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x62b489['coneOuterAngle']?_0x62b489['coneOuterAngle']:_0x4dbad8['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x62b489['coneOuterGain']?_0x62b489['coneOuterGain']:_0x4dbad8['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x62b489['distanceModel']?_0x62b489['distanceModel']:_0x4dbad8['distanceModel'],'maxDistance':'undefined'!==typeof _0x62b489['maxDistance']?_0x62b489['maxDistance']:_0x4dbad8['maxDistance'],'refDistance':'undefined'!==typeof _0x62b489['refDistance']?_0x62b489['refDistance']:_0x4dbad8['refDistance'],'rolloffFactor':'undefined'!==typeof _0x62b489['rolloffFactor']?_0x62b489['rolloffFactor']:_0x4dbad8['rolloffFactor'],'panningModel':'undefined'!==typeof _0x62b489['panningModel']?_0x62b489['panningModel']:_0x4dbad8['panningModel']
},_0x586e0d=_0x47dc07['_panner'];
_0x586e0d?(_0x586e0d['coneInnerAngle']=_0x4dbad8['coneInnerAngle'],_0x586e0d['coneOuterAngle']=_0x4dbad8['coneOuterAngle'],_0x586e0d['coneOuterGain']=_0x4dbad8['coneOuterGain'],_0x586e0d['distanceModel']=_0x4dbad8['distanceModel'],_0x586e0d['maxDistance']=_0x4dbad8['maxDistance'],_0x586e0d['refDistance']=_0x4dbad8['refDistance'],_0x586e0d['rolloffFactor']=_0x4dbad8['rolloffFactor'],_0x586e0d['panningModel']=_0x4dbad8['panningModel']):(_0x47dc07['_pos']||(_0x47dc07['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x772a85(_0x47dc07,'spatial'));

}return this;

};
var _0x3dcf29=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x3ff6ed=this['_parent'];
this['_orientation']=_0x3ff6ed['_orientation'],this['_stereo']=_0x3ff6ed['_stereo'],this['_pos']=_0x3ff6ed['_pos'],this['_pannerAttr']=_0x3ff6ed['_pannerAttr'],_0x3dcf29['call'](this),this['_stereo']?_0x3ff6ed['stereo'](this['_stereo']):this['_pos']&&_0x3ff6ed['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x1368a8=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x528d06=this['_parent'];
return this['_orientation']=_0x528d06['_orientation'],this['_stereo']=_0x528d06['_stereo'],this['_pos']=_0x528d06['_pos'],this['_pannerAttr']=_0x528d06['_pannerAttr'],this['_stereo']?_0x528d06['stereo'](this['_stereo']):this['_pos']?_0x528d06['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x528d06['_refreshBuffer'](this)),_0x1368a8['call'](this);

};
var _0x772a85=function(_0x20b859,_0x373cdd){
'spatial'===(_0x373cdd||'spatial')?(_0x20b859['_panner']=Howler['ctx']['createPanner'](),_0x20b859['_panner']['coneInnerAngle']=_0x20b859['_pannerAttr']['coneInnerAngle'],_0x20b859['_panner']['coneOuterAngle']=_0x20b859['_pannerAttr']['coneOuterAngle'],_0x20b859['_panner']['coneOuterGain']=_0x20b859['_pannerAttr']['coneOuterGain'],_0x20b859['_panner']['distanceModel']=_0x20b859['_pannerAttr']['distanceModel'],_0x20b859['_panner']['maxDistance']=_0x20b859['_pannerAttr']['maxDistance'],_0x20b859['_panner']['refDistance']=_0x20b859['_pannerAttr']['refDistance'],_0x20b859['_panner']['rolloffFactor']=_0x20b859['_pannerAttr']['rolloffFactor'],_0x20b859['_panner']['panningModel']=_0x20b859['_pannerAttr']['panningModel'],'undefined'!==typeof _0x20b859['_panner']['positionX']?(_0x20b859['_panner']['positionX']['setValueAtTime'](_0x20b859['_pos'][0x0],Howler['ctx']['currentTime']),_0x20b859['_panner']['positionY']['setValueAtTime'](_0x20b859['_pos'][0x1],Howler['ctx']['currentTime']),_0x20b859['_panner']['positionZ']['setValueAtTime'](_0x20b859['_pos'][0x2],Howler['ctx']['currentTime'])):_0x20b859['_panner']['setPosition'](_0x20b859['_pos'][0x0],_0x20b859['_pos'][0x1],_0x20b859['_pos'][0x2]),'undefined'!==typeof _0x20b859['_panner']['orientationX']?(_0x20b859['_panner']['orientationX']['setValueAtTime'](_0x20b859['_orientation'][0x0],Howler['ctx']['currentTime']),_0x20b859['_panner']['orientationY']['setValueAtTime'](_0x20b859['_orientation'][0x1],Howler['ctx']['currentTime']),_0x20b859['_panner']['orientationZ']['setValueAtTime'](_0x20b859['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x20b859['_panner']['setOrientation'](_0x20b859['_orientation'][0x0],_0x20b859['_orientation'][0x1],_0x20b859['_orientation'][0x2])):(_0x20b859['_panner']=Howler['ctx']['createStereoPanner'](),_0x20b859['_panner']['pan']['setValueAtTime'](_0x20b859['_stereo'],Howler['ctx']['currentTime'])),_0x20b859['_panner']['connect'](_0x20b859['_node']),_0x20b859['_paused']||_0x20b859['_parent']['pause'](_0x20b859['_id'],!0x0)['play'](_0x20b859['_id'],!0x0);

};

}()),!function(_0x42becd,_0x440d0e){
'object'==typeof exports&&'undefined'!=typeof module?_0x440d0e():'function'==typeof define&&define['amd']?define(_0x440d0e):_0x440d0e();

}(0x0,function(){
function _0xf6b80(_0x4bd713){
var _0x5eaa69=this['constructor'];
return this['then'](function(_0x680a82){
return _0x5eaa69['resolve'](_0x4bd713())['then'](function(){
return _0x680a82;

});

},function(_0xf86b57){
return _0x5eaa69['resolve'](_0x4bd713())['then'](function(){
return _0x5eaa69['reject'](_0xf86b57);

});

});

}function _0x495f0a(){

}function _0x2be81d(_0x8c714a){
if(!(this instanceof _0x2be81d))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x8c714a)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x324a8e(_0x8c714a,this);

}function _0x36d1f9(_0xb77e,_0x459cf5){
for(;
0x3===_0xb77e['_state'];
)_0xb77e=_0xb77e['_value'];
0x0!==_0xb77e['_state']?(_0xb77e['_handled']=!0x0,_0x2be81d['_immediateFn'](function(){
var _0x212390=0x1===_0xb77e['_state']?_0x459cf5['onFulfilled']:_0x459cf5['onRejected'];
if(null!==_0x212390){
var _0x53e93c;
try{
_0x53e93c=_0x212390(_0xb77e['_value']);

}catch(_0x541d9f){
return void _0x4ea8ea(_0x459cf5['promise'],_0x541d9f);

}_0x3f683a(_0x459cf5['promise'],_0x53e93c);

}else(0x1===_0xb77e['_state']?_0x3f683a:_0x4ea8ea)(_0x459cf5['promise'],_0xb77e['_value']);

})):_0xb77e['_deferreds']['push'](_0x459cf5);

}function _0x3f683a(_0x5c380d,_0x9b7843){
try{
if(_0x9b7843===_0x5c380d)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x9b7843&&('object'==typeof _0x9b7843||'function'==typeof _0x9b7843)){
var _0x1411d3=_0x9b7843['then'];
if(_0x9b7843 instanceof _0x2be81d)return _0x5c380d['_state']=0x3,_0x5c380d['_value']=_0x9b7843,void _0x282cd8(_0x5c380d);
if('function'==typeof _0x1411d3)return void _0x324a8e(function(){
_0x1411d3['apply'](_0x9b7843,arguments);

},_0x5c380d);

}_0x5c380d['_state']=0x1,_0x5c380d['_value']=_0x9b7843,_0x282cd8(_0x5c380d);

}catch(_0x546b29){
_0x4ea8ea(_0x5c380d,_0x546b29);

}
}function _0x4ea8ea(_0x9ae410,_0x14ae3b){
_0x9ae410['_state']=0x2,_0x9ae410['_value']=_0x14ae3b,_0x282cd8(_0x9ae410);

}function _0x282cd8(_0x4a25aa){
0x2===_0x4a25aa['_state']&&0x0===_0x4a25aa['_deferreds']['length']&&_0x2be81d['_immediateFn'](function(){
_0x4a25aa['_handled']||_0x2be81d['_unhandledRejectionFn'](_0x4a25aa['_value']);

});
for(var _0x2849f5=0x0,_0x194f0b=_0x4a25aa['_deferreds']['length'];
_0x194f0b>_0x2849f5;
_0x2849f5++)_0x36d1f9(_0x4a25aa,_0x4a25aa['_deferreds'][_0x2849f5]);
_0x4a25aa['_deferreds']=null;

}function _0x324a8e(_0x25935e,_0x5d496e){
var _0x4ddbdf=!0x1;
try{
_0x25935e(function(_0x1f3bb8){
_0x4ddbdf||(_0x4ddbdf=!0x0,_0x3f683a(_0x5d496e,_0x1f3bb8));

},function(_0x2b01ce){
_0x4ddbdf||(_0x4ddbdf=!0x0,_0x4ea8ea(_0x5d496e,_0x2b01ce));

});

}catch(_0x38076){
_0x4ddbdf||(_0x4ddbdf=!0x0,_0x4ea8ea(_0x5d496e,_0x38076));

}
}var _0x2f90d3=setTimeout;
_0x2be81d['prototype']['catch']=function(_0x21bc30){
return this['then'](null,_0x21bc30);

},_0x2be81d['prototype']['then']=function(_0x9a10d5,_0x44d27d){
var _0x20efd5=new this['constructor'](_0x495f0a);
return _0x36d1f9(this,new function(_0x289f4c,_0x467cf7,_0x52d93e){
this['onFulfilled']='function'==typeof _0x289f4c?_0x289f4c:null,this['onRejected']='function'==typeof _0x467cf7?_0x467cf7:null,this['promise']=_0x52d93e;

}(_0x9a10d5,_0x44d27d,_0x20efd5)),_0x20efd5;

},_0x2be81d['prototype']['finally']=_0xf6b80,_0x2be81d['all']=function(_0x4cf4cc){
return new _0x2be81d(function(_0x51b683,_0x409716){
function _0x1322b7(_0x4c7160,_0x542a5e){
try{
if(_0x542a5e&&('object'==typeof _0x542a5e||'function'==typeof _0x542a5e)){
var _0x48251f=_0x542a5e['then'];
if('function'==typeof _0x48251f)return void _0x48251f['call'](_0x542a5e,function(_0x282eb7){
_0x1322b7(_0x4c7160,_0x282eb7);

},_0x409716);

}_0x158e8c[_0x4c7160]=_0x542a5e,0x0==--_0x9c92b2&&_0x51b683(_0x158e8c);

}catch(_0x5a7485){
_0x409716(_0x5a7485);

}
}if(!_0x4cf4cc||'undefined'==typeof _0x4cf4cc['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x158e8c=Array['prototype']['slice']['call'](_0x4cf4cc);
if(0x0===_0x158e8c['length'])return _0x51b683([]);
for(var _0x9c92b2=_0x158e8c['length'],_0xbe7bba=0x0;
_0x158e8c['length']>_0xbe7bba;
_0xbe7bba++)_0x1322b7(_0xbe7bba,_0x158e8c[_0xbe7bba]);

});

},_0x2be81d['resolve']=function(_0x30077d){
return _0x30077d&&'object'==typeof _0x30077d&&_0x30077d['constructor']===_0x2be81d?_0x30077d:new _0x2be81d(function(_0x28c7f6){
_0x28c7f6(_0x30077d);

});

},_0x2be81d['reject']=function(_0x433d24){
return new _0x2be81d(function(_0x2ece6d,_0x18664c){
_0x18664c(_0x433d24);

});

},_0x2be81d['race']=function(_0x33c577){
return new _0x2be81d(function(_0x382a1e,_0x142be6){
for(var _0x4d44b0=0x0,_0x9b25fa=_0x33c577['length'];
_0x9b25fa>_0x4d44b0;
_0x4d44b0++)_0x33c577[_0x4d44b0]['then'](_0x382a1e,_0x142be6);

});

},_0x2be81d['_immediateFn']='function'==typeof setImmediate&&function(_0x315d50){
setImmediate(_0x315d50);

}||function(_0x4e9f16){
_0x2f90d3(_0x4e9f16,0x0);

},_0x2be81d['_unhandledRejectionFn']=function(_0x27454d){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x27454d);

};
var _0x560254=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x560254?_0x560254['Promise']['prototype']['finally']||(_0x560254['Promise']['prototype']['finally']=_0xf6b80):_0x560254['Promise']=_0x2be81d;

}),(function(){
function _0xcc2af2(_0x58e274,_0x35d3c6){
document['addEventListener']?_0x58e274['addEventListener']('scroll',_0x35d3c6,!0x1):_0x58e274['attachEvent']('scroll',_0x35d3c6);

}function _0x5d9a3c(_0x29f764){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x29f764)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x1186e8(_0x9b570f,_0x4a2b1e){
_0x9b570f['a']['style']['cssText']='max-width:none;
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
font:'+_0x4a2b1e+';
';

}function _0x4a69b3(_0x5c8510){
var _0x4fb9ec=_0x5c8510['a']['offsetWidth'],_0x784fa7=_0x4fb9ec+0x64;
return _0x5c8510['f']['style']['width']=_0x784fa7+'px',_0x5c8510['c']['scrollLeft']=_0x784fa7,_0x5c8510['b']['scrollLeft']=_0x5c8510['b']['scrollWidth']+0x64,_0x5c8510['g']!==_0x4fb9ec?(_0x5c8510['g']=_0x4fb9ec,!0x0):!0x1;

}function _0x49bc62(_0x3a8912,_0x43ffc2){
function _0x528b33(){
var _0x2e3b19=_0x3b30fd;
_0x4a69b3(_0x2e3b19)&&_0x2e3b19['a']['parentNode']&&_0x43ffc2(_0x2e3b19['g']);

}var _0x3b30fd=_0x3a8912;
_0xcc2af2(_0x3a8912['b'],_0x528b33),_0xcc2af2(_0x3a8912['c'],_0x528b33),_0x4a69b3(_0x3a8912);

}function _0x211404(_0x44a7db,_0x50c539){
var _0xf9470a=_0x50c539||{

};
this['family']=_0x44a7db,this['style']=_0xf9470a['style']||'normal',this['weight']=_0xf9470a['weight']||'normal',this['stretch']=_0xf9470a['stretch']||'normal';

}function _0x51d630(){
return null===_0x318435&&(_0x318435=!!document['fonts']),_0x318435;

}function _0x39a1e4(){
if(null===_0x496e55){
var _0x4335f8=document['createElement']('div');
try{
_0x4335f8['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x1e4c01){

}_0x496e55=''!==_0x4335f8['style']['font'];

}return _0x496e55;

}function _0x1f138a(_0x3a036c,_0x56af6a){
return[_0x3a036c['style'],_0x3a036c['weight'],_0x39a1e4()?_0x3a036c['stretch']:'','100px',_0x56af6a]['join']('\x20');

}var _0x1b7ed7=null,_0x439e6c=null,_0x496e55=null,_0x318435=null;
_0x211404['prototype']['load']=function(_0x4d33c9,_0x5c9664){
var _0x3a536a=this,_0x5c80b7=_0x4d33c9||'BESbswy',_0x1a6eba=0x0,_0x26f1a1=_0x5c9664||0xbb8,_0x476146=new Date()['getTime']();
return new Promise(function(_0x1ff04d,_0x34345f){
var _0x5e5647;
if(_0x5e5647=_0x51d630())null===_0x439e6c&&(_0x51d630()&&/Apple/['test'](window['navigator']['vendor'])?(_0x5e5647=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x439e6c=!!_0x5e5647&&0x25b>parseInt(_0x5e5647[0x1],0xa)):_0x439e6c=!0x1),_0x5e5647=!_0x439e6c;
if(_0x5e5647){
_0x5e5647=new Promise(function(_0x155a3e,_0x3fd85f){
function _0x461174(){
new Date()['getTime']()-_0x476146>=_0x26f1a1?_0x3fd85f(Error(''+_0x26f1a1+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x1f138a(_0x3a536a,'\x22'+_0x3a536a['family']+'\x22'),_0x5c80b7)['then'](function(_0x3c597f){
0x1<=_0x3c597f['length']?_0x155a3e():setTimeout(_0x461174,0x19);

},_0x3fd85f);

}_0x461174();

});
var _0x451670=new Promise(function(_0x415448,_0x37a87e){
_0x1a6eba=setTimeout(function(){
_0x37a87e(Error(''+_0x26f1a1+'ms\x20timeout\x20exceeded'));

},_0x26f1a1);

});
Promise['race']([_0x451670,_0x5e5647])['then'](function(){
clearTimeout(_0x1a6eba),_0x1ff04d(_0x3a536a);

},_0x34345f);

}else{
var _0x403aea=function(){
function _0x5cef2c(){
var _0x45a219;
if(_0x45a219=-0x1!=_0x151dde&&-0x1!=_0x1358e7||-0x1!=_0x151dde&&-0x1!=_0x13f9d8||-0x1!=_0x1358e7&&-0x1!=_0x13f9d8)(_0x45a219=_0x151dde!=_0x1358e7&&_0x151dde!=_0x13f9d8&&_0x1358e7!=_0x13f9d8)||(null===_0x1b7ed7&&(_0x45a219=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x1b7ed7=!!_0x45a219&&(0x218>parseInt(_0x45a219[0x1],0xa)||0x218===parseInt(_0x45a219[0x1],0xa)&&0xb>=parseInt(_0x45a219[0x2],0xa))),_0x45a219=_0x1b7ed7&&(_0x151dde==_0x186f0a&&_0x1358e7==_0x186f0a&&_0x13f9d8==_0x186f0a||_0x151dde==_0x6dbbca&&_0x1358e7==_0x6dbbca&&_0x13f9d8==_0x6dbbca||_0x151dde==_0x2a4915&&_0x1358e7==_0x2a4915&&_0x13f9d8==_0x2a4915)),_0x45a219=!_0x45a219;
_0x45a219&&(_0x4c7238['parentNode']&&_0x4c7238['parentNode']['removeChild'](_0x4c7238),clearTimeout(_0x1a6eba),_0x1ff04d(_0x3a536a));

}function _0x521a73(){
if(new Date()['getTime']()-_0x476146>=_0x26f1a1)_0x4c7238['parentNode']&&_0x4c7238['parentNode']['removeChild'](_0x4c7238),_0x34345f(Error(''+_0x26f1a1+'ms\x20timeout\x20exceeded'));
else{
var _0x5be6f0=document['hidden'];
if(!0x0===_0x5be6f0||void 0x0===_0x5be6f0)_0x151dde=_0x48c055['a']['offsetWidth'],_0x1358e7=_0x475ce4['a']['offsetWidth'],_0x13f9d8=_0x34477d['a']['offsetWidth'],_0x5cef2c();
_0x1a6eba=setTimeout(_0x521a73,0x32);

}
}var _0x48c055=new _0x5d9a3c(_0x5c80b7),_0x475ce4=new _0x5d9a3c(_0x5c80b7),_0x34477d=new _0x5d9a3c(_0x5c80b7),_0x151dde=-0x1,_0x1358e7=-0x1,_0x13f9d8=-0x1,_0x186f0a=-0x1,_0x6dbbca=-0x1,_0x2a4915=-0x1,_0x4c7238=document['createElement']('div');
_0x4c7238['dir']='ltr',_0x1186e8(_0x48c055,_0x1f138a(_0x3a536a,'sans-serif')),_0x1186e8(_0x475ce4,_0x1f138a(_0x3a536a,'serif')),_0x1186e8(_0x34477d,_0x1f138a(_0x3a536a,'monospace')),_0x4c7238['appendChild'](_0x48c055['a']),_0x4c7238['appendChild'](_0x475ce4['a']),_0x4c7238['appendChild'](_0x34477d['a']),document['body']['appendChild'](_0x4c7238),_0x186f0a=_0x48c055['a']['offsetWidth'],_0x6dbbca=_0x475ce4['a']['offsetWidth'],_0x2a4915=_0x34477d['a']['offsetWidth'],_0x521a73(),_0x49bc62(_0x48c055,function(_0x4ce6c9){
_0x151dde=_0x4ce6c9,_0x5cef2c();

}),_0x1186e8(_0x48c055,_0x1f138a(_0x3a536a,'\x22'+_0x3a536a['family']+'\x22,sans-serif')),_0x49bc62(_0x475ce4,function(_0x6e114b){
_0x1358e7=_0x6e114b,_0x5cef2c();

}),_0x1186e8(_0x475ce4,_0x1f138a(_0x3a536a,'\x22'+_0x3a536a['family']+'\x22,serif')),_0x49bc62(_0x34477d,function(_0x3b7f6f){
_0x13f9d8=_0x3b7f6f,_0x5cef2c();

}),_0x1186e8(_0x34477d,_0x1f138a(_0x3a536a,'\x22'+_0x3a536a['family']+'\x22,monospace'));

};
document['body']?_0x403aea():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x2fdd53(){
document['removeEventListener']('DOMContentLoaded',_0x2fdd53),_0x403aea();

}):document['attachEvent']('onreadystatechange',function _0x51b6fd(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x51b6fd),_0x403aea();

});

}
});

},'object'===typeof module?module['exports']=_0x211404:(window['FontFaceObserver']=_0x211404,window['FontFaceObserver']['prototype']['load']=_0x211404['prototype']['load']);

}()),function(_0x533ba4){
Number['prototype']['map']=function(_0x434607,_0x103ef2,_0x198792,_0x265c35){
return _0x198792+(_0x265c35-_0x198792)*((this-_0x434607)/(_0x103ef2-_0x434607));

},Number['prototype']['limit']=function(_0x37a47d,_0x498d36){
return Math['min'](_0x498d36,Math['max'](_0x37a47d,this));

},Number['prototype']['round']=function(_0x4e7d55){
return _0x4e7d55=Math['pow'](0xa,_0x4e7d55||0x0),Math['round'](this*_0x4e7d55)/_0x4e7d55;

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

},Array['prototype']['erase']=function(_0xfdc0db){
for(var _0x27b96b=this['length'];
_0x27b96b--;
)this[_0x27b96b]===_0xfdc0db&&this['splice'](_0x27b96b,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0x1091b4){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x3360d4=Array['prototype']['slice']['call'](arguments,0x1),_0x49f7bc=this,_0xf9a03=function(){

},_0x448904=function(){
return _0x49f7bc['apply'](this instanceof _0xf9a03&&_0x1091b4?this:_0x1091b4,_0x3360d4['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0xf9a03['prototype']=this['prototype'],_0x448904['prototype']=new _0xf9a03(),_0x448904;

},_0x533ba4['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x533ba4,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x533ba4['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x2635f6){
return'#'==_0x2635f6['charAt'](0x0)?document['getElementById'](_0x2635f6['substr'](0x1)):document['getElementsByTagName'](_0x2635f6);

},'$new':function(_0x4ee796){
return document['createElement'](_0x4ee796);

},'copy':function(_0x4c2bb3){
if(!_0x4c2bb3||'object'!=typeof _0x4c2bb3||_0x4c2bb3 instanceof HTMLElement||_0x4c2bb3 instanceof ig['Class'])return _0x4c2bb3;
if(_0x4c2bb3 instanceof Array){
for(var _0x525610=[],_0x205e87=0x0,_0x47d8b4=_0x4c2bb3['length'];
_0x205e87<_0x47d8b4;
_0x205e87++)_0x525610[_0x205e87]=ig['copy'](_0x4c2bb3[_0x205e87]);

}else{
for(_0x205e87 in(_0x525610={

},_0x4c2bb3))_0x525610[_0x205e87]=ig['copy'](_0x4c2bb3[_0x205e87]);

}return _0x525610;

},'merge':function(_0x27d3a0,_0x238a79){
for(var _0x351bd4 in _0x238a79){
var _0x33c59f=_0x238a79[_0x351bd4];
if('object'!=typeof _0x33c59f||_0x33c59f instanceof HTMLElement||_0x33c59f instanceof ig['Class']||null===_0x33c59f)_0x27d3a0[_0x351bd4]=_0x33c59f;
else{
if(!_0x27d3a0[_0x351bd4]||'object'!=typeof _0x27d3a0[_0x351bd4])_0x27d3a0[_0x351bd4]=_0x33c59f instanceof Array?[]:{

};
ig['merge'](_0x27d3a0[_0x351bd4],_0x33c59f);

}
}return _0x27d3a0;

},'ksort':function(_0x111d00){
if(!_0x111d00||'object'!=typeof _0x111d00)return[];
var _0x347ab9=[],_0x8c2f88=[],_0x36071a;
for(_0x36071a in _0x111d00)_0x347ab9['push'](_0x36071a);
_0x347ab9['sort']();
for(_0x36071a=0x0;
_0x36071a<_0x347ab9['length'];
_0x36071a++)_0x8c2f88['push'](_0x111d00[_0x347ab9[_0x36071a]]);
return _0x8c2f88;

},'setVendorAttribute':function(_0xb67a97,_0xb6cc6,_0x4cbac5){
var _0x1d7936=_0xb6cc6['charAt'](0x0)['toUpperCase']()+_0xb6cc6['substr'](0x1);
_0xb67a97[_0xb6cc6]='undefined'!==typeof _0xb67a97['imageSmoothingEnabled']?_0xb67a97['ms'+_0x1d7936]=_0xb67a97['moz'+_0x1d7936]=_0xb67a97['o'+_0x1d7936]=_0x4cbac5:_0xb67a97['ms'+_0x1d7936]=_0xb67a97['moz'+_0x1d7936]=_0xb67a97['webkit'+_0x1d7936]=_0xb67a97['o'+_0x1d7936]=_0x4cbac5;

},'getVendorAttribute':function(_0x18dd75,_0x29dc3d){
var _0x38a977=_0x29dc3d['charAt'](0x0)['toUpperCase']()+_0x29dc3d['substr'](0x1);
return'undefined'!==typeof _0x18dd75['imageSmoothingEnabled']?_0x18dd75[_0x29dc3d]||_0x18dd75['ms'+_0x38a977]||_0x18dd75['moz'+_0x38a977]||_0x18dd75['o'+_0x38a977]:_0x18dd75[_0x29dc3d]||_0x18dd75['ms'+_0x38a977]||_0x18dd75['moz'+_0x38a977]||_0x18dd75['webkit'+_0x38a977]||_0x18dd75['o'+_0x38a977];

},'normalizeVendorAttribute':function(_0x3b4b4c,_0x4b3d7a){
var _0x1192f1=ig['getVendorAttribute'](_0x3b4b4c,_0x4b3d7a);
!_0x3b4b4c[_0x4b3d7a]&&_0x1192f1&&(_0x3b4b4c[_0x4b3d7a]=_0x1192f1);

},'getImagePixels':function(_0x131367,_0x2ad481,_0x44b41b,_0x1a66b3,_0x2d7dfd){
var _0x3d841c=ig['$new']('canvas');
_0x3d841c['width']=_0x131367['width'],_0x3d841c['height']=_0x131367['height'];
var _0xf324e5=_0x3d841c['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x3d841c,_0xf324e5);
var _0x1aff1f=ig['getVendorAttribute'](_0xf324e5,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0xf324e5,'getImageDataHD');
var _0x39fb57=_0x131367['width']/_0x1aff1f,_0x5012b2=_0x131367['height']/_0x1aff1f;
return _0x3d841c['width']=Math['ceil'](_0x39fb57),_0x3d841c['height']=Math['ceil'](_0x5012b2),_0xf324e5['drawImage'](_0x131367,0x0,0x0,_0x39fb57,_0x5012b2),0x1===_0x1aff1f?_0xf324e5['getImageData'](_0x2ad481,_0x44b41b,_0x1a66b3,_0x2d7dfd):_0xf324e5['getImageDataHD'](_0x2ad481,_0x44b41b,_0x1a66b3,_0x2d7dfd);

},'module':function(_0x40cc51){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x40cc51]&&ig['modules'][_0x40cc51]['body'])throw'Module\x20\x27'+_0x40cc51+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x40cc51,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x40cc51]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x243ca0){
ig['_current']['body']=_0x243ca0,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x54b242){
ig['resources']['push'](_0x54b242);

},'setNocache':function(_0x230464){
ig['nocache']=_0x230464?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x5ae14d,_0xcc356b){
ig['modules'][_0x5ae14d]={
'name':_0x5ae14d,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x47089e=ig['prefix']+ig['lib']+_0x5ae14d['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x926e79=ig['$new']('script');
_0x926e79['type']='text/javascript',_0x926e79['src']=_0x47089e,_0x926e79['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x926e79['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x5ae14d+'\x20at\x20'+_0x47089e+'\x20required\x20from\x20'+_0xcc356b;

},ig['$']('head')[0x0]['appendChild'](_0x926e79);

},'_execModules':function(){
for(var _0x228918=!0x1,_0x1e18d2=0x0;
_0x1e18d2<ig['_loadQueue']['length'];
_0x1e18d2++){
for(var _0x2f5457=ig['_loadQueue'][_0x1e18d2],_0xd012ba=!0x0,_0x932ba2=0x0;
_0x932ba2<_0x2f5457['requires']['length'];
_0x932ba2++){
var _0x7fc38c=_0x2f5457['requires'][_0x932ba2];
ig['modules'][_0x7fc38c]?ig['modules'][_0x7fc38c]['loaded']||(_0xd012ba=!0x1):(_0xd012ba=!0x1,ig['_loadScript'](_0x7fc38c,_0x2f5457['name']));

}_0xd012ba&&_0x2f5457['body']&&(ig['_loadQueue']['splice'](_0x1e18d2,0x1),_0x2f5457['loaded']=!0x0,_0x2f5457['body'](),_0x228918=!0x0,_0x1e18d2--);

}if(_0x228918)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x228918=[];
for(_0x1e18d2=0x0;
_0x1e18d2<ig['_loadQueue']['length'];
_0x1e18d2++){
_0xd012ba=[],_0x7fc38c=ig['_loadQueue'][_0x1e18d2]['requires'];
for(_0x932ba2=0x0;
_0x932ba2<_0x7fc38c['length'];
_0x932ba2++)_0x2f5457=ig['modules'][_0x7fc38c[_0x932ba2]],(!_0x2f5457||!_0x2f5457['loaded'])&&_0xd012ba['push'](_0x7fc38c[_0x932ba2]);
_0x228918['push'](ig['_loadQueue'][_0x1e18d2]['name']+'\x20(requires:\x20'+_0xd012ba['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x228918['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x533ba4['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x533ba4['innerWidth'],'height':_0x533ba4['innerHeight']
},ig['ua']['screen']={
'width':_0x533ba4['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x533ba4['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x533ba4||_0x533ba4['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x533ba4['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x533ba4,'requestAnimationFrame');
if(_0x533ba4['requestAnimationFrame']){
var _0x4d57f5=0x1,_0x5e644f={

};
_0x533ba4['ig']['setAnimation']=function(_0x1f3e9a,_0x1397b9){
var _0x1a8fa5=_0x4d57f5++;
_0x5e644f[_0x1a8fa5]=!0x0;
var _0x333e8d=function(){
_0x5e644f[_0x1a8fa5]&&(_0x533ba4['requestAnimationFrame'](_0x333e8d,_0x1397b9),_0x1f3e9a());

};
return _0x533ba4['requestAnimationFrame'](_0x333e8d,_0x1397b9),_0x1a8fa5;

},_0x533ba4['ig']['clearAnimation']=function(_0x80d01c){
delete _0x5e644f[_0x80d01c];

};

}else _0x533ba4['ig']['setAnimation']=function(_0x285749){
return _0x533ba4['setInterval'](_0x285749,0x3e8/0x3c);

},_0x533ba4['ig']['clearAnimation']=function(_0x13ea69){
_0x533ba4['clearInterval'](_0x13ea69);

};
var _0x38c43b=!0x1,_0x30aff1=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x132d83=0x0;
_0x533ba4['ig']['Class']=function(){

};
var _0x446287=function(_0x36049c){
var _0x502bba=this['prototype'],_0x31ca96={

},_0x4c37fa;
for(_0x4c37fa in _0x36049c)'function'==typeof _0x36049c[_0x4c37fa]&&'function'==typeof _0x502bba[_0x4c37fa]&&_0x30aff1['test'](_0x36049c[_0x4c37fa])?(_0x31ca96[_0x4c37fa]=_0x502bba[_0x4c37fa],_0x502bba[_0x4c37fa]=function(_0x17a1fd,_0x3315e3){
return function(){
var _0xf06174=this['parent'];
this['parent']=_0x31ca96[_0x17a1fd];
var _0x12d814=_0x3315e3['apply'](this,arguments);
return this['parent']=_0xf06174,_0x12d814;

};

}(_0x4c37fa,_0x36049c[_0x4c37fa])):_0x502bba[_0x4c37fa]=_0x36049c[_0x4c37fa];

};
_0x533ba4['ig']['Class']['extend']=function(_0x1b2390){
function _0x5afaec(){
if(!_0x38c43b){
if(this['staticInstantiate']){
var _0x2607ca=this['staticInstantiate']['apply'](this,arguments);
if(_0x2607ca)return _0x2607ca;

}for(var _0x5449f9 in this)'object'==typeof this[_0x5449f9]&&(this[_0x5449f9]=ig['copy'](this[_0x5449f9]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x3a5256=this['prototype'];
_0x38c43b=!0x0;
var _0x5d1f0e=new this();
_0x38c43b=!0x1;
for(var _0x463255 in _0x1b2390)_0x5d1f0e[_0x463255]='function'==typeof _0x1b2390[_0x463255]&&'function'==typeof _0x3a5256[_0x463255]&&_0x30aff1['test'](_0x1b2390[_0x463255])?function(_0x5cd06e,_0x5c9cf9){
return function(){
var _0x52e593=this['parent'];
this['parent']=_0x3a5256[_0x5cd06e];
var _0x1dbdf8=_0x5c9cf9['apply'](this,arguments);
return this['parent']=_0x52e593,_0x1dbdf8;

};

}(_0x463255,_0x1b2390[_0x463255]):_0x1b2390[_0x463255];
return _0x5afaec['prototype']=_0x5d1f0e,_0x5afaec['prototype']['constructor']=_0x5afaec,_0x5afaec['extend']=_0x533ba4['ig']['Class']['extend'],_0x5afaec['inject']=_0x446287,_0x5afaec['classId']=_0x5d1f0e['classId']=++_0x132d83,_0x5afaec;

},_0x533ba4['ImpactMixin']&&ig['merge'](ig,_0x533ba4['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x112f7f){
return ig['Image']['cache'][_0x112f7f]||null;

},'init':function(_0x47b79d){
this['path']=_0x47b79d,this['load']();

},'load':function(_0x681405){
this['loaded']?_0x681405&&_0x681405(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x681405||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x54ab34){
var _0x570391=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x21be9a=this['width']*_0x54ab34,_0x5b6e90=this['height']*_0x54ab34,_0x2f5525=ig['$new']('canvas');
_0x2f5525['width']=_0x21be9a,_0x2f5525['height']=_0x5b6e90;
for(var _0x12af1b=_0x2f5525['getContext']('2d'),_0x6e9d9b=_0x12af1b['getImageData'](0x0,0x0,_0x21be9a,_0x5b6e90),_0x3d42c5=0x0;
_0x3d42c5<_0x5b6e90;
_0x3d42c5++)for(var _0x43671d=0x0;
_0x43671d<_0x21be9a;
_0x43671d++){
var _0x5adb1d=0x4*(Math['floor'](_0x3d42c5/_0x54ab34)*this['width']+Math['floor'](_0x43671d/_0x54ab34)),_0x3b65f1=0x4*(_0x3d42c5*_0x21be9a+_0x43671d);
_0x6e9d9b['data'][_0x3b65f1]=_0x570391['data'][_0x5adb1d],_0x6e9d9b['data'][_0x3b65f1+0x1]=_0x570391['data'][_0x5adb1d+0x1],_0x6e9d9b['data'][_0x3b65f1+0x2]=_0x570391['data'][_0x5adb1d+0x2],_0x6e9d9b['data'][_0x3b65f1+0x3]=_0x570391['data'][_0x5adb1d+0x3];

}_0x12af1b['putImageData'](_0x6e9d9b,0x0,0x0),this['data']=_0x2f5525;

},'draw':function(_0x55eed3,_0x584f7e,_0x4c9be4,_0x10581a,_0x1a5d0d,_0x33264c){
if(this['loaded']){
var _0x5153b0=ig['system']['scale'];
_0x1a5d0d=(_0x1a5d0d?_0x1a5d0d:this['width'])*_0x5153b0,_0x33264c=(_0x33264c?_0x33264c:this['height'])*_0x5153b0,ig['system']['context']['drawImage'](this['data'],_0x4c9be4?_0x4c9be4*_0x5153b0:0x0,_0x10581a?_0x10581a*_0x5153b0:0x0,_0x1a5d0d,_0x33264c,ig['system']['getDrawPos'](_0x55eed3),ig['system']['getDrawPos'](_0x584f7e),_0x1a5d0d,_0x33264c),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x211b5f,_0x294fc6,_0x580f9c,_0x56d310,_0x453ca9,_0x20c20d,_0xfa0fb3){
_0x453ca9=_0x453ca9?_0x453ca9:_0x56d310;
if(this['loaded']&&!(_0x56d310>this['width']||_0x453ca9>this['height'])){
var _0x1b0eba=ig['system']['scale'],_0x51066d=Math['floor'](_0x56d310*_0x1b0eba),_0x17023c=Math['floor'](_0x453ca9*_0x1b0eba),_0x11b797=_0x20c20d?-0x1:0x1,_0x148ba2=_0xfa0fb3?-0x1:0x1;
if(_0x20c20d||_0xfa0fb3)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x11b797,_0x148ba2);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x580f9c*_0x56d310)%this['width']*_0x1b0eba,Math['floor'](_0x580f9c*_0x56d310/this['width'])*_0x453ca9*_0x1b0eba,_0x51066d,_0x17023c,ig['system']['getDrawPos'](_0x211b5f)*_0x11b797-(_0x20c20d?_0x51066d:0x0),ig['system']['getDrawPos'](_0x294fc6)*_0x148ba2-(_0xfa0fb3?_0x17023c:0x0),_0x51066d,_0x17023c),(_0x20c20d||_0xfa0fb3)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x1a8b28 in ig['Image']['cache'])ig['Image']['cache'][_0x1a8b28]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x25ebd3){
this['_loadMetrics'](this['data']),this['parent'](_0x25ebd3);

},'widthForString':function(_0x107c75){
if(-0x1!==_0x107c75['indexOf']('\x0a')){
_0x107c75=_0x107c75['split']('\x0a');
for(var _0x359b8c=0x0,_0x58db37=0x0;
_0x58db37<_0x107c75['length'];
_0x58db37++)_0x359b8c=Math['max'](_0x359b8c,this['_widthForLine'](_0x107c75[_0x58db37]));
return _0x359b8c;

}return this['_widthForLine'](_0x107c75);

},'_widthForLine':function(_0x3af003){
for(var _0x423355=0x0,_0x34254c=0x0;
_0x34254c<_0x3af003['length'];
_0x34254c++)_0x423355+=this['widthMap'][_0x3af003['charCodeAt'](_0x34254c)-this['firstChar']]+this['letterSpacing'];
return _0x423355;

},'heightForString':function(_0x12b30c){
return _0x12b30c['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x1b3003,_0x296503,_0x17798c,_0x2f1b79){
'string'!=typeof _0x1b3003&&(_0x1b3003=_0x1b3003['toString']());
if(-0x1!==_0x1b3003['indexOf']('\x0a')){
_0x1b3003=_0x1b3003['split']('\x0a');
for(var _0x2a2daf=this['height']+this['lineSpacing'],_0x3312de=0x0;
_0x3312de<_0x1b3003['length'];
_0x3312de++)this['draw'](_0x1b3003[_0x3312de],_0x296503,_0x17798c+_0x3312de*_0x2a2daf,_0x2f1b79);

}else{
if(_0x2f1b79==ig['Font']['ALIGN']['RIGHT']||_0x2f1b79==ig['Font']['ALIGN']['CENTER'])_0x3312de=this['_widthForLine'](_0x1b3003),_0x296503-=_0x2f1b79==ig['Font']['ALIGN']['CENTER']?_0x3312de/0x2:_0x3312de;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x3312de=0x0;
_0x3312de<_0x1b3003['length'];
_0x3312de++)_0x2f1b79=_0x1b3003['charCodeAt'](_0x3312de),_0x296503+=this['_drawChar'](_0x2f1b79-this['firstChar'],_0x296503,_0x17798c);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x1b3003['length'];

}
},'_drawChar':function(_0x3957f0,_0x52184c,_0xddd11e){
if(!this['loaded']||0x0>_0x3957f0||_0x3957f0>=this['indices']['length'])return 0x0;
var _0x3086c5=ig['system']['scale'],_0x2e69e3=this['widthMap'][_0x3957f0]*_0x3086c5,_0x54c2ff=(this['height']-0x2)*_0x3086c5;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x3957f0]*_0x3086c5,0x0,_0x2e69e3,_0x54c2ff,ig['system']['getDrawPos'](_0x52184c),ig['system']['getDrawPos'](_0xddd11e),_0x2e69e3,_0x54c2ff),this['widthMap'][_0x3957f0]+this['letterSpacing'];

},'_loadMetrics':function(_0x173bab){
this['height']=_0x173bab['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0x19c402=ig['getImagePixels'](_0x173bab,0x0,_0x173bab['height']-0x1,_0x173bab['width'],0x1),_0x49801f=0x0,_0x4aa269=0x0,_0x4c2a09=0x0;
_0x4c2a09<_0x173bab['width'];
_0x4c2a09++){
var _0x43956d=0x4*_0x4c2a09+0x3;
0x7f<_0x19c402['data'][_0x43956d]?_0x4aa269++:0x80>_0x19c402['data'][_0x43956d]&&_0x4aa269&&(this['widthMap']['push'](_0x4aa269),this['indices']['push'](_0x4c2a09-_0x4aa269),_0x49801f++,_0x4aa269=0x0);

}this['widthMap']['push'](_0x4aa269),this['indices']['push'](_0x4c2a09-_0x4aa269);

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
for(var _0x9d72c1=new Audio(),_0x178819=0x0;
_0x178819<ig['Sound']['use']['length'];
_0x178819++){
var _0x4c0b13=ig['Sound']['use'][_0x178819];
if(_0x9d72c1['canPlayType'](_0x4c0b13['mime'])){
this['format']=_0x4c0b13;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x573816,_0x3dd408,_0x1bff9a){
var _0x995365=ig['prefix']+_0x573816['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x573816]){
if(_0x3dd408&&this['clips'][_0x573816]['length']<ig['Sound']['channels'])for(_0x3dd408=this['clips'][_0x573816]['length'];
_0x3dd408<ig['Sound']['channels'];
_0x3dd408++){
var _0x4a4951=new Audio(_0x995365);
_0x4a4951['load'](),this['clips'][_0x573816]['push'](_0x4a4951);

}return this['clips'][_0x573816][0x0];

}var _0xbdc295=new Audio(_0x995365);
_0x1bff9a&&(_0xbdc295['addEventListener']('canplaythrough',function _0x32a8c5(_0x18903d){
_0xbdc295['removeEventListener']('canplaythrough',_0x32a8c5,!0x1),_0x1bff9a(_0x573816,!0x0,_0x18903d);

},!0x1),_0xbdc295['addEventListener']('error',function(_0x1bccc9){
_0x1bff9a(_0x573816,!0x1,_0x1bccc9);

},!0x1)),_0xbdc295['preload']='auto',_0xbdc295['load'](),this['clips'][_0x573816]=[_0xbdc295];
if(_0x3dd408){
for(_0x3dd408=0x1;
_0x3dd408<ig['Sound']['channels'];
_0x3dd408++)_0x4a4951=new Audio(_0x995365),_0x4a4951['load'](),this['clips'][_0x573816]['push'](_0x4a4951);

}return _0xbdc295;

},'get':function(_0xc3dd38){
_0xc3dd38=this['clips'][_0xc3dd38];
for(var _0x5429fb=0x0,_0xd6ae7c;
_0xd6ae7c=_0xc3dd38[_0x5429fb++];
)if(_0xd6ae7c['paused']||_0xd6ae7c['ended'])return _0xd6ae7c['ended']&&(_0xd6ae7c['currentTime']=0x0),_0xd6ae7c;
return _0xc3dd38[0x0]['pause'](),_0xc3dd38[0x0]['currentTime']=0x0,_0xc3dd38[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x4d2e2f,_0x38ce20){
if(ig['Sound']['enabled']){
var _0x3c3d9f=ig['soundManager']['load'](_0x4d2e2f instanceof ig['Sound']?_0x4d2e2f['path']:_0x4d2e2f,!0x1);
_0x3c3d9f['loop']=this['_loop'],_0x3c3d9f['volume']=this['_volume'],_0x3c3d9f['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x3c3d9f),_0x38ce20&&(this['namedTracks'][_0x38ce20]=_0x3c3d9f),this['currentTrack']||(this['currentTrack']=_0x3c3d9f);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x25083a){
if(_0x25083a&&this['namedTracks'][_0x25083a])_0x25083a=this['namedTracks'][_0x25083a],_0x25083a!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x25083a);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x3171d0){
this['_loop']=_0x3171d0;
for(var _0x2e0fd9 in this['tracks'])this['tracks'][_0x2e0fd9]['loop']=_0x3171d0;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x90179){
this['_volume']=_0x90179['limit'](0x0,0x1);
for(var _0x4ea143 in this['tracks'])this['tracks'][_0x4ea143]['volume']=this['_volume'];

},'fadeOut':function(_0x224c73){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x224c73),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x2960b4=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x2960b4?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x2960b4;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x1c0e04,_0x5b903c){
this['path']=_0x1c0e04,this['multiChannel']=!0x1!==_0x5b903c,this['load']();

},'load':function(_0xeb9ea7){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0xeb9ea7):ig['addResource'](this):_0xeb9ea7&&_0xeb9ea7(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x5d64ed,_0xca990b){
this['gameClass']=_0x5d64ed,this['resources']=_0xca990b,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0xd9b1b6=0x0;
_0xd9b1b6<this['resources']['length'];
_0xd9b1b6++)this['_unloaded']['push'](this['resources'][_0xd9b1b6]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x515df5=0x0;
_0x515df5<this['resources']['length'];
_0x515df5++)this['loadResource'](this['resources'][_0x515df5]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x298830){
_0x298830['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x12396d,_0x57a15b){
if(_0x57a15b)this['_unloaded']['erase'](_0x12396d);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x12396d;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x34dc1f){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x34dc1f||0x0;

},'set':function(_0x859834){
this['target']=_0x859834||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x26a9cd=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x26a9cd;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x1ded6c=Date['now']();
ig['Timer']['time']+=Math['min']((_0x1ded6c-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x1ded6c;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x4c892e,_0x4e4dad,_0x99a0e4,_0x3feb90,_0x3e84f7){
this['fps']=_0x4e4dad,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x4c892e),this['resize'](_0x99a0e4,_0x3feb90,_0x3e84f7),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x55155d,_0x26514a,_0x1b28b2){
this['width']=_0x55155d,this['height']=_0x26514a,this['scale']=_0x1b28b2||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x48817e){
this['running']?this['newGameClass']=_0x48817e:this['setGameNow'](_0x48817e);

},'setGameNow':function(_0x552717){
ig['game']=new _0x552717(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x31aac5){
if('function'==typeof _0x31aac5['run'])this['delegate']=_0x31aac5,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']),this['running']=!0x0;

},'clear':function(_0x2a1913){
this['context']['fillStyle']=_0x2a1913,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x110689){
return Math['round'](_0x110689)*this['scale'];

},'SMOOTH':function(_0x96a728){
return Math['round'](_0x96a728*this['scale']);

},'SUBPIXEL':function(_0x474665){
return _0x474665*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x23a075,_0x33e976){
ig['setVendorAttribute'](_0x33e976,'imageSmoothingEnabled',!0x1),_0x23a075['style']['imageRendering']='-moz-crisp-edges',_0x23a075['style']['imageRendering']='-o-crisp-edges',_0x23a075['style']['imageRendering']='-webkit-optimize-contrast',_0x23a075['style']['imageRendering']='crisp-edges',_0x23a075['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0xdf7534,_0x367cf1){
ig['setVendorAttribute'](_0x367cf1,'imageSmoothingEnabled',!0x0),_0xdf7534['style']['imageRendering']='',_0xdf7534['style']['msInterpolationMode']='';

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
var _0x42356e=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x42356e,!0x1),ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x42356e,!0x1),ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1),ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none');

}
},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1);

},'mousewheel':function(_0x3c4a27){
var _0x493b09=this['bindings'][0x0<(_0x3c4a27['wheelDelta']?_0x3c4a27['wheelDelta']:-0x1*_0x3c4a27['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x493b09&&(this['actions'][_0x493b09]=!0x0,this['presses'][_0x493b09]=!0x0,this['delayedKeyup'][_0x493b09]=!0x0,_0x3c4a27['stopPropagation'](),_0x3c4a27['preventDefault']());

},'mousemove':function(_0x23f0da){
var _0x67b725=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x67b725=ig['system']['scale']*(_0x67b725/ ig['system']['realWidth']),_0x4696a5={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4696a5=ig['system']['canvas']['getBoundingClientRect']()),_0x23f0da=_0x23f0da['touches']?_0x23f0da['touches'][0x0]:_0x23f0da,this['mouse']['x']=(_0x23f0da['clientX']-_0x4696a5['left'])/_0x67b725,this['mouse']['y']=(_0x23f0da['clientY']-_0x4696a5['top'])/_0x67b725;

},'contextmenu':function(_0x5f0dd4){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x5f0dd4['stopPropagation'](),_0x5f0dd4['preventDefault']());

},'keydown':function(_0x5d6861){
var _0x7e028d=_0x5d6861['target']['tagName'];
if(!('INPUT'==_0x7e028d||'TEXTAREA'==_0x7e028d)){
if(_0x7e028d='keydown'==_0x5d6861['type']?_0x5d6861['keyCode']:0x2==_0x5d6861['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x5d6861['type']||'mousedown'==_0x5d6861['type'])&&this['mousemove'](_0x5d6861),_0x7e028d=this['bindings'][_0x7e028d])this['actions'][_0x7e028d]=!0x0,this['locks'][_0x7e028d]||(this['presses'][_0x7e028d]=!0x0,this['locks'][_0x7e028d]=!0x0),_0x5d6861['stopPropagation'](),_0x5d6861['preventDefault']();

}
},'keyup':function(_0x31e1b0){
var _0x2137b3=_0x31e1b0['target']['tagName'];
if(!('INPUT'==_0x2137b3||'TEXTAREA'==_0x2137b3)){
if(_0x2137b3=this['bindings']['keyup'==_0x31e1b0['type']?_0x31e1b0['keyCode']:0x2==_0x31e1b0['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x2137b3]=!0x0,_0x31e1b0['stopPropagation'](),_0x31e1b0['preventDefault']();

}
},'devicemotion':function(_0x40e66e){
this['accel']=_0x40e66e['accelerationIncludingGravity'];

},'bind':function(_0xe4dc83,_0x32f880){
0x0>_0xe4dc83?this['initMouse']():0x0<_0xe4dc83&&this['initKeyboard'](),this['bindings'][_0xe4dc83]=_0x32f880;

},'bindTouch':function(_0x3c866d,_0x4111e2){
var _0x3218a9=ig['$'](_0x3c866d),_0x21b22e=this;
_0x3218a9['addEventListener']('touchstart',function(_0x1dfce1){
_0x21b22e['touchStart'](_0x1dfce1,_0x4111e2);

},!0x1),_0x3218a9['addEventListener']('touchend',function(_0x214395){
_0x21b22e['touchEnd'](_0x214395,_0x4111e2);

},!0x1),_0x3218a9['addEventListener']('MSPointerDown',function(_0x439e04){
_0x21b22e['touchStart'](_0x439e04,_0x4111e2);

},!0x1),_0x3218a9['addEventListener']('MSPointerUp',function(_0x168493){
_0x21b22e['touchEnd'](_0x168493,_0x4111e2);

},!0x1);

},'unbind':function(_0x34c9c0){
this['delayedKeyup'][this['bindings'][_0x34c9c0]]=!0x0,this['bindings'][_0x34c9c0]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x1ff18d){
return this['actions'][_0x1ff18d];

},'pressed':function(_0x531700){
return this['presses'][_0x531700];

},'released':function(_0x2675d4){
return!!this['delayedKeyup'][_0x2675d4];

},'clearPressed':function(){
for(var _0x26cb7e in this['delayedKeyup'])this['actions'][_0x26cb7e]=!0x1,this['locks'][_0x26cb7e]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x26445a,_0x36c68c){
return this['actions'][_0x36c68c]=!0x0,this['presses'][_0x36c68c]=!0x0,_0x26445a['stopPropagation'](),_0x26445a['preventDefault'](),!0x1;

},'touchEnd':function(_0x41301f,_0x3feb0a){
return this['delayedKeyup'][_0x3feb0a]=!0x0,_0x41301f['stopPropagation'](),_0x41301f['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x1dc0b7,_0x5a0fd8,_0x4b7350,_0x1c9e85,_0x33cb4c,_0x192a56,_0x1d2b05){
ig['system']=new ig['System'](_0x1dc0b7,_0x4b7350,_0x1c9e85,_0x33cb4c,_0x192a56||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,ig['loader']=new(_0x1d2b05||ig['Loader'])(_0x5a0fd8,ig['resources']),ig['loader']['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x6a7264,_0x2cc90a,_0x3e5e10){
this['width']=_0x2cc90a,this['height']=_0x3e5e10,this['image']=new ig['Image'](_0x6a7264);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x30193f,_0x5ed8c7,_0xafb6d0,_0x2f5a62){
this['sheet']=_0x30193f,this['pivot']={
'x':_0x30193f['width']/0x2,'y':_0x30193f['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x5ed8c7,this['sequence']=_0xafb6d0,this['stop']=!!_0x2f5a62,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x3bf560){
this['timer']['set'](this['frameTime']*-_0x3bf560-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x1e5b75=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x1e5b75/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x1e5b75%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x5062db,_0x161190){
var _0x391aeb=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x5062db>ig['system']['width']||_0x161190>ig['system']['height']||(0x0>_0x5062db+_0x391aeb||0x0>_0x161190+_0x391aeb)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x5062db,_0x161190,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x5062db+this['pivot']['x']),ig['system']['getDrawPos'](_0x161190+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x10c840,_0x441ab0,_0x1128c4){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x10c840,this['pos']['y']=this['last']['y']=_0x441ab0,ig['merge'](this,_0x1128c4);

},'reset':function(_0x34f46e,_0xce5221,_0x139b38){
var _0x10c28=this['constructor']['prototype'];
this['pos']['x']=_0x34f46e,this['pos']['y']=_0xce5221,this['last']['x']=_0x34f46e,this['last']['y']=_0xce5221,this['vel']['x']=_0x10c28['vel']['x'],this['vel']['y']=_0x10c28['vel']['y'],this['accel']['x']=_0x10c28['accel']['x'],this['accel']['y']=_0x10c28['accel']['y'],this['health']=_0x10c28['health'],this['_killed']=_0x10c28['_killed'],this['standing']=_0x10c28['standing'],this['type']=_0x10c28['type'],this['checkAgainst']=_0x10c28['checkAgainst'],this['collides']=_0x10c28['collides'],ig['merge'](this,_0x139b38);

},'addAnim':function(_0x12978b,_0x4f2bdf,_0xee9852,_0xca5c23){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x12978b+'\x20to.';
return _0x4f2bdf=new ig['Animation'](this['animSheet'],_0x4f2bdf,_0xee9852,_0xca5c23),this['anims'][_0x12978b]=_0x4f2bdf,this['currentAnim']||(this['currentAnim']=_0x4f2bdf),_0x4f2bdf;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x23699d=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x23699d),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x5b0bf1,_0x44b302,_0x3d6024,_0x4588f2){
return _0x44b302?(_0x5b0bf1+_0x44b302*ig['system']['tick'])['limit'](-_0x4588f2,_0x4588f2):_0x3d6024?(_0x44b302=_0x3d6024*ig['system']['tick'],0x0<_0x5b0bf1-_0x44b302?_0x5b0bf1-_0x44b302:0x0>_0x5b0bf1+_0x44b302?_0x5b0bf1+_0x44b302:0x0):_0x5b0bf1['limit'](-_0x4588f2,_0x4588f2);

},'handleMovementTrace':function(_0x1cab71){
this['standing']=!0x1,_0x1cab71['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x1cab71['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x1cab71['collision']['slope']){
var _0x5c28bc=_0x1cab71['collision']['slope'];
if(0x0<this['bounciness']){
var _0x349afa=this['vel']['x']*_0x5c28bc['nx']+this['vel']['y']*_0x5c28bc['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x5c28bc['nx']*_0x349afa)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x5c28bc['ny']*_0x349afa)*this['bounciness'];

}else _0x349afa=(this['vel']['x']*_0x5c28bc['x']+this['vel']['y']*_0x5c28bc['y'])/(_0x5c28bc['x']*_0x5c28bc['x']+_0x5c28bc['y']*_0x5c28bc['y']),this['vel']['x']=_0x5c28bc['x']*_0x349afa,this['vel']['y']=_0x5c28bc['y']*_0x349afa,_0x5c28bc=Math['atan2'](_0x5c28bc['x'],_0x5c28bc['y']),_0x5c28bc>this['slopeStanding']['min']&&_0x5c28bc<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x1cab71['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x98b9dd){
this['health']-=_0x98b9dd,0x0>=this['health']&&this['kill']();

},'touches':function(_0x425812){
return!(this['pos']['x']>=_0x425812['pos']['x']+_0x425812['size']['x']||this['pos']['x']+this['size']['x']<=_0x425812['pos']['x']||this['pos']['y']>=_0x425812['pos']['y']+_0x425812['size']['y']||this['pos']['y']+this['size']['y']<=_0x425812['pos']['y']);

},'distanceTo':function(_0x384ad2){
var _0x482c31=this['pos']['x']+this['size']['x']/0x2-(_0x384ad2['pos']['x']+_0x384ad2['size']['x']/0x2);
return _0x384ad2=this['pos']['y']+this['size']['y']/0x2-(_0x384ad2['pos']['y']+_0x384ad2['size']['y']/0x2),Math['sqrt'](_0x482c31*_0x482c31+_0x384ad2*_0x384ad2);

},'angleTo':function(_0x2d3f8c){
return Math['atan2'](_0x2d3f8c['pos']['y']+_0x2d3f8c['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x2d3f8c['pos']['x']+_0x2d3f8c['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x2e1aa8,_0x36004c){
_0x2e1aa8['checkAgainst']&_0x36004c['type']&&_0x2e1aa8['check'](_0x36004c),_0x36004c['checkAgainst']&_0x2e1aa8['type']&&_0x36004c['check'](_0x2e1aa8),_0x2e1aa8['collides']&&_0x36004c['collides']&&_0x2e1aa8['collides']+_0x36004c['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x2e1aa8,_0x36004c);

},ig['Entity']['solveCollision']=function(_0x387d15,_0x2af3b2){
var _0x3bd015=null;
if(_0x387d15['collides']==ig['Entity']['COLLIDES']['LITE']||_0x2af3b2['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x3bd015=_0x387d15;
else{
if(_0x2af3b2['collides']==ig['Entity']['COLLIDES']['LITE']||_0x387d15['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x3bd015=_0x2af3b2;

}_0x387d15['last']['x']+_0x387d15['size']['x']>_0x2af3b2['last']['x']&&_0x387d15['last']['x']<_0x2af3b2['last']['x']+_0x2af3b2['size']['x']?(_0x387d15['last']['y']<_0x2af3b2['last']['y']?ig['Entity']['seperateOnYAxis'](_0x387d15,_0x2af3b2,_0x3bd015):ig['Entity']['seperateOnYAxis'](_0x2af3b2,_0x387d15,_0x3bd015),_0x387d15['collideWith'](_0x2af3b2,'y'),_0x2af3b2['collideWith'](_0x387d15,'y')):_0x387d15['last']['y']+_0x387d15['size']['y']>_0x2af3b2['last']['y']&&_0x387d15['last']['y']<_0x2af3b2['last']['y']+_0x2af3b2['size']['y']&&(_0x387d15['last']['x']<_0x2af3b2['last']['x']?ig['Entity']['seperateOnXAxis'](_0x387d15,_0x2af3b2,_0x3bd015):ig['Entity']['seperateOnXAxis'](_0x2af3b2,_0x387d15,_0x3bd015),_0x387d15['collideWith'](_0x2af3b2,'x'),_0x2af3b2['collideWith'](_0x387d15,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x408774,_0x43e724,_0xdb0e78){
var _0x484a5b=_0x408774['pos']['x']+_0x408774['size']['x']-_0x43e724['pos']['x'];
_0xdb0e78?(_0xdb0e78['vel']['x']=-_0xdb0e78['vel']['x']*_0xdb0e78['bounciness']+(_0x408774===_0xdb0e78?_0x43e724:_0x408774)['vel']['x'],_0x43e724=ig['game']['collisionMap']['trace'](_0xdb0e78['pos']['x'],_0xdb0e78['pos']['y'],_0xdb0e78==_0x408774?-_0x484a5b:_0x484a5b,0x0,_0xdb0e78['size']['x'],_0xdb0e78['size']['y']),_0xdb0e78['pos']['x']=_0x43e724['pos']['x']):(_0xdb0e78=(_0x408774['vel']['x']-_0x43e724['vel']['x'])/0x2,_0x408774['vel']['x']=-_0xdb0e78,_0x43e724['vel']['x']=_0xdb0e78,_0xdb0e78=ig['game']['collisionMap']['trace'](_0x408774['pos']['x'],_0x408774['pos']['y'],-_0x484a5b/0x2,0x0,_0x408774['size']['x'],_0x408774['size']['y']),_0x408774['pos']['x']=Math['floor'](_0xdb0e78['pos']['x']),_0x408774=ig['game']['collisionMap']['trace'](_0x43e724['pos']['x'],_0x43e724['pos']['y'],_0x484a5b/0x2,0x0,_0x43e724['size']['x'],_0x43e724['size']['y']),_0x43e724['pos']['x']=Math['ceil'](_0x408774['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x17bcd2,_0x173825,_0x11ca26){
var _0x37f297=_0x17bcd2['pos']['y']+_0x17bcd2['size']['y']-_0x173825['pos']['y'];
if(_0x11ca26){
_0x173825=_0x17bcd2===_0x11ca26?_0x173825:_0x17bcd2,_0x11ca26['vel']['y']=-_0x11ca26['vel']['y']*_0x11ca26['bounciness']+_0x173825['vel']['y'];
var _0x57ead6=0x0;
_0x11ca26==_0x17bcd2&&Math['abs'](_0x11ca26['vel']['y']-_0x173825['vel']['y'])<_0x11ca26['minBounceVelocity']&&(_0x11ca26['standing']=!0x0,_0x57ead6=_0x173825['vel']['x']*ig['system']['tick']),_0x17bcd2=ig['game']['collisionMap']['trace'](_0x11ca26['pos']['x'],_0x11ca26['pos']['y'],_0x57ead6,_0x11ca26==_0x17bcd2?-_0x37f297:_0x37f297,_0x11ca26['size']['x'],_0x11ca26['size']['y']),_0x11ca26['pos']['y']=_0x17bcd2['pos']['y'],_0x11ca26['pos']['x']=_0x17bcd2['pos']['x'];

}else ig['game']['gravity']&&(_0x173825['standing']||0x0<_0x17bcd2['vel']['y'])?(_0x11ca26=ig['game']['collisionMap']['trace'](_0x17bcd2['pos']['x'],_0x17bcd2['pos']['y'],0x0,-(_0x17bcd2['pos']['y']+_0x17bcd2['size']['y']-_0x173825['pos']['y']),_0x17bcd2['size']['x'],_0x17bcd2['size']['y']),_0x17bcd2['pos']['y']=_0x11ca26['pos']['y'],0x0<_0x17bcd2['bounciness']&&_0x17bcd2['vel']['y']>_0x17bcd2['minBounceVelocity']?_0x17bcd2['vel']['y']*=-_0x17bcd2['bounciness']:(_0x17bcd2['standing']=!0x0,_0x17bcd2['vel']['y']=0x0)):(_0x11ca26=(_0x17bcd2['vel']['y']-_0x173825['vel']['y'])/0x2,_0x17bcd2['vel']['y']=-_0x11ca26,_0x173825['vel']['y']=_0x11ca26,_0x57ead6=_0x173825['vel']['x']*ig['system']['tick'],_0x11ca26=ig['game']['collisionMap']['trace'](_0x17bcd2['pos']['x'],_0x17bcd2['pos']['y'],_0x57ead6,-_0x37f297/0x2,_0x17bcd2['size']['x'],_0x17bcd2['size']['y']),_0x17bcd2['pos']['y']=_0x11ca26['pos']['y'],_0x17bcd2=ig['game']['collisionMap']['trace'](_0x173825['pos']['x'],_0x173825['pos']['y'],0x0,_0x37f297/0x2,_0x173825['size']['x'],_0x173825['size']['y']),_0x173825['pos']['y']=_0x17bcd2['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x2468fe,_0x11ffef){
this['tilesize']=_0x2468fe,this['data']=_0x11ffef,this['height']=_0x11ffef['length'],this['width']=_0x11ffef[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x2bba91,_0x538cee){
var _0x125e54=Math['floor'](_0x2bba91/this['tilesize']),_0x3fae12=Math['floor'](_0x538cee/this['tilesize']);
return 0x0<=_0x125e54&&_0x125e54<this['width']&&0x0<=_0x3fae12&&_0x3fae12<this['height']?this['data'][_0x3fae12][_0x125e54]:0x0;

},'setTile':function(_0x2dd829,_0x49fe7d,_0x5eeef3){
_0x2dd829=Math['floor'](_0x2dd829/this['tilesize']),_0x49fe7d=Math['floor'](_0x49fe7d/this['tilesize']),0x0<=_0x2dd829&&_0x2dd829<this['width']&&0x0<=_0x49fe7d&&_0x49fe7d<this['height']&&(this['data'][_0x49fe7d][_0x2dd829]=_0x5eeef3);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x33829f,_0x41501d,_0x4f8afa){
this['parent'](_0x33829f,_0x41501d),this['tiledef']=_0x4f8afa||ig['CollisionMap']['defaultTileDef'];
for(var _0x3414ec in this['tiledef'])_0x3414ec|0x0>this['lastSlope']&&(this['lastSlope']=_0x3414ec|0x0);

},'trace':function(_0x5ceae0,_0x5a28b9,_0x48b7fe,_0x34c812,_0x3f8341,_0x58f5fa){
var _0x58d897={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x5ceae0,'y':_0x5a28b9
},'tile':{
'x':0x0,'y':0x0
}
},_0x3c7d1c=Math['ceil'](Math['max'](Math['abs'](_0x48b7fe),Math['abs'](_0x34c812))/this['tilesize']);
if(0x1<_0x3c7d1c){
for(var _0x576680=_0x48b7fe/_0x3c7d1c,_0x4acaa1=_0x34c812/_0x3c7d1c,_0x455ebb=0x0;
_0x455ebb<_0x3c7d1c&&(_0x576680||_0x4acaa1)&&!(this['_traceStep'](_0x58d897,_0x5ceae0,_0x5a28b9,_0x576680,_0x4acaa1,_0x3f8341,_0x58f5fa,_0x48b7fe,_0x34c812,_0x455ebb),_0x5ceae0=_0x58d897['pos']['x'],_0x5a28b9=_0x58d897['pos']['y'],_0x58d897['collision']['x']&&(_0x48b7fe=_0x576680=0x0),_0x58d897['collision']['y']&&(_0x34c812=_0x4acaa1=0x0),_0x58d897['collision']['slope']);
_0x455ebb++);

}else this['_traceStep'](_0x58d897,_0x5ceae0,_0x5a28b9,_0x48b7fe,_0x34c812,_0x3f8341,_0x58f5fa,_0x48b7fe,_0x34c812,0x0);
return _0x58d897;

},'_traceStep':function(_0xda2153,_0x599fb0,_0x31540c,_0x1260c7,_0x3617be,_0x2a1644,_0x2b19e8,_0xa7cb2e,_0x1ae87d,_0x5cb1b3){
_0xda2153['pos']['x']+=_0x1260c7,_0xda2153['pos']['y']+=_0x3617be;
var _0x80a979=0x0;
if(_0x1260c7){
var _0x1c4295=0x0<_0x1260c7?_0x2a1644:0x0,_0x3e4386=0x0>_0x1260c7?this['tilesize']:0x0,_0x80a979=Math['max'](Math['floor'](_0x31540c/this['tilesize']),0x0),_0x9ea248=Math['min'](Math['ceil']((_0x31540c+_0x2b19e8)/this['tilesize']),this['height']);
_0x1260c7=Math['floor']((_0xda2153['pos']['x']+_0x1c4295)/this['tilesize']);
var _0x217588=Math['floor']((_0x599fb0+_0x1c4295)/this['tilesize']);
if(0x0<_0x5cb1b3||_0x1260c7==_0x217588||0x0>_0x217588||_0x217588>=this['width'])_0x217588=-0x1;
if(0x0<=_0x1260c7&&_0x1260c7<this['width']){
for(var _0x332dbc=_0x80a979;
_0x332dbc<_0x9ea248&&!(-0x1!=_0x217588&&(_0x80a979=this['data'][_0x332dbc][_0x217588],0x1<_0x80a979&&_0x80a979<=this['lastSlope']&&this['_checkTileDef'](_0xda2153,_0x80a979,_0x599fb0,_0x31540c,_0xa7cb2e,_0x1ae87d,_0x2a1644,_0x2b19e8,_0x217588,_0x332dbc)));
_0x332dbc++)if(_0x80a979=this['data'][_0x332dbc][_0x1260c7],0x1==_0x80a979||_0x80a979>this['lastSlope']||0x1<_0x80a979&&this['_checkTileDef'](_0xda2153,_0x80a979,_0x599fb0,_0x31540c,_0xa7cb2e,_0x1ae87d,_0x2a1644,_0x2b19e8,_0x1260c7,_0x332dbc)){
if(0x1<_0x80a979&&_0x80a979<=this['lastSlope']&&_0xda2153['collision']['slope'])break;
_0xda2153['collision']['x']=!0x0,_0xda2153['tile']['x']=_0x80a979,_0x599fb0=_0xda2153['pos']['x']=_0x1260c7*this['tilesize']-_0x1c4295+_0x3e4386,_0xa7cb2e=0x0;
break;

}
}
}if(_0x3617be){
_0x1c4295=0x0<_0x3617be?_0x2b19e8:0x0,_0x3617be=0x0>_0x3617be?this['tilesize']:0x0,_0x80a979=Math['max'](Math['floor'](_0xda2153['pos']['x']/this['tilesize']),0x0),_0x3e4386=Math['min'](Math['ceil']((_0xda2153['pos']['x']+_0x2a1644)/this['tilesize']),this['width']),_0x332dbc=Math['floor']((_0xda2153['pos']['y']+_0x1c4295)/this['tilesize']),_0x9ea248=Math['floor']((_0x31540c+_0x1c4295)/this['tilesize']);
if(0x0<_0x5cb1b3||_0x332dbc==_0x9ea248||0x0>_0x9ea248||_0x9ea248>=this['height'])_0x9ea248=-0x1;
if(0x0<=_0x332dbc&&_0x332dbc<this['height']){
for(_0x1260c7=_0x80a979;
_0x1260c7<_0x3e4386&&!(-0x1!=_0x9ea248&&(_0x80a979=this['data'][_0x9ea248][_0x1260c7],0x1<_0x80a979&&_0x80a979<=this['lastSlope']&&this['_checkTileDef'](_0xda2153,_0x80a979,_0x599fb0,_0x31540c,_0xa7cb2e,_0x1ae87d,_0x2a1644,_0x2b19e8,_0x1260c7,_0x9ea248)));
_0x1260c7++)if(_0x80a979=this['data'][_0x332dbc][_0x1260c7],0x1==_0x80a979||_0x80a979>this['lastSlope']||0x1<_0x80a979&&this['_checkTileDef'](_0xda2153,_0x80a979,_0x599fb0,_0x31540c,_0xa7cb2e,_0x1ae87d,_0x2a1644,_0x2b19e8,_0x1260c7,_0x332dbc)){
if(0x1<_0x80a979&&_0x80a979<=this['lastSlope']&&_0xda2153['collision']['slope'])break;
_0xda2153['collision']['y']=!0x0,_0xda2153['tile']['y']=_0x80a979,_0xda2153['pos']['y']=_0x332dbc*this['tilesize']-_0x1c4295+_0x3617be;
break;

}
}
}
},'_checkTileDef':function(_0x40ad89,_0x27a668,_0x4f2b32,_0x14049d,_0x116b67,_0x415a85,_0x275fa0,_0x398117,_0x48d664,_0x13e8dc){
var _0x44246b=this['tiledef'][_0x27a668];
if(!_0x44246b)return!0x1;
_0x27a668=(_0x44246b[0x2]-_0x44246b[0x0])*this['tilesize'];
var _0x12f865=(_0x44246b[0x3]-_0x44246b[0x1])*this['tilesize'],_0x48dc95=_0x44246b[0x4];
_0x275fa0=_0x4f2b32+_0x116b67+(0x0>_0x12f865?_0x275fa0:0x0)-(_0x48d664+_0x44246b[0x0])*this['tilesize'],_0x398117=_0x14049d+_0x415a85+(0x0<_0x27a668?_0x398117:0x0)-(_0x13e8dc+_0x44246b[0x1])*this['tilesize'];
if(0x0<_0x27a668*_0x398117-_0x12f865*_0x275fa0){
if(0x0>_0x116b67*-_0x12f865+_0x415a85*_0x27a668)return _0x48dc95;
_0x48d664=Math['sqrt'](_0x27a668*_0x27a668+_0x12f865*_0x12f865),_0x13e8dc=_0x12f865/_0x48d664,_0x48d664=-_0x27a668/_0x48d664;
var _0x2a4112=_0x275fa0*_0x13e8dc+_0x398117*_0x48d664,_0x44246b=_0x13e8dc*_0x2a4112,_0x2a4112=_0x48d664*_0x2a4112;
if(_0x44246b*_0x44246b+_0x2a4112*_0x2a4112>=_0x116b67*_0x116b67+_0x415a85*_0x415a85)return _0x48dc95||0.5>_0x27a668*(_0x398117-_0x415a85)-_0x12f865*(_0x275fa0-_0x116b67);
return _0x40ad89['pos']['x']=_0x4f2b32+_0x116b67-_0x44246b,_0x40ad89['pos']['y']=_0x14049d+_0x415a85-_0x2a4112,_0x40ad89['collision']['slope']={
'x':_0x27a668,'y':_0x12f865,'nx':_0x13e8dc,'ny':_0x48d664
},!0x0;

}return!0x1;

}
});
var _0x4f86d8=0x1/0x3,_0x4dbbf2=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x4dbbf2,!0x0],0x6:[0x0,_0x4dbbf2,0x1,_0x4f86d8,!0x0],0x7:[0x0,_0x4f86d8,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x4dbbf2,0x1,0x1,0x0,!0x0],0x2b:[_0x4f86d8,0x1,_0x4dbbf2,0x0,!0x0],0x36:[0x0,0x1,_0x4f86d8,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x4f86d8,!0x0],0x1c:[0x0,_0x4f86d8,0x1,_0x4dbbf2,!0x0],0x1d:[0x0,_0x4dbbf2,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x4f86d8,0x1,!0x0],0x2c:[_0x4f86d8,0x0,_0x4dbbf2,0x1,!0x0],0x37:[_0x4dbbf2,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x4f86d8,0x0,0x0,!0x0],0x11:[0x1,_0x4dbbf2,0x0,_0x4f86d8,!0x0],0x12:[0x1,0x1,0x0,_0x4dbbf2,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x4f86d8,0x1,0x0,0x0,!0x0],0x29:[_0x4dbbf2,0x1,_0x4f86d8,0x0,!0x0],0x34:[0x1,0x1,_0x4dbbf2,0x0,!0x0],0x26:[0x1,_0x4dbbf2,0x0,0x1,!0x0],0x27:[0x1,_0x4f86d8,0x0,_0x4dbbf2,!0x0],0x28:[0x1,0x0,0x0,_0x4f86d8,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x4dbbf2,0x1,!0x0],0x2a:[_0x4dbbf2,0x0,_0x4f86d8,0x1,!0x0],0x35:[_0x4f86d8,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x3a5294,_0x5c8fb0,_0x29f52f,_0x3626e7){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x3a5294+_0x29f52f,'y':_0x5c8fb0+_0x3626e7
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

},'init':function(_0x464cd7,_0x21ce9c,_0x1ee173){
this['parent'](_0x464cd7,_0x21ce9c),this['setTileset'](_0x1ee173);

},'setTileset':function(_0xb0899c){
this['tilesetName']=_0xb0899c instanceof ig['Image']?_0xb0899c['path']:_0xb0899c,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0xd253e2,_0x2d1fc0){
this['scroll']['x']=_0xd253e2/this['distance'],this['scroll']['y']=_0x2d1fc0/this['distance'];

},'preRenderMapToChunks':function(){
var _0x547099=this['width']*this['tilesize']*ig['system']['scale'],_0x58b3e5=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x547099,_0x58b3e5),this['chunkSize']);
var _0x335277=Math['ceil'](_0x547099/this['chunkSize']),_0x46d067=Math['ceil'](_0x58b3e5/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x46a990=0x0;
_0x46a990<_0x46d067;
_0x46a990++){
this['preRenderedChunks'][_0x46a990]=[];
for(var _0x141255=0x0;
_0x141255<_0x335277;
_0x141255++)this['preRenderedChunks'][_0x46a990][_0x141255]=this['preRenderChunk'](_0x141255,_0x46a990,_0x141255==_0x335277-0x1?_0x547099-_0x141255*this['chunkSize']:this['chunkSize'],_0x46a990==_0x46d067-0x1?_0x58b3e5-_0x46a990*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x320a8f,_0x2bd171,_0x202fb3,_0x220731){
var _0x16954a=_0x202fb3/this['tilesize']/ ig['system']['scale']+0x1,_0xb6420d=_0x220731/this['tilesize']/ ig['system']['scale']+0x1,_0x316a85=_0x320a8f*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x3c90f=_0x2bd171*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x320a8f=Math['floor'](_0x320a8f*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0x2bd171=Math['floor'](_0x2bd171*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x470516=ig['$new']('canvas');
_0x470516['width']=_0x202fb3,_0x470516['height']=_0x220731,_0x470516['retinaResolutionEnabled']=!0x1,_0x220731=_0x470516['getContext']('2d'),ig['System']['scaleMode'](_0x470516,_0x220731),_0x202fb3=ig['system']['context'],ig['system']['context']=_0x220731;
for(_0x220731=0x0;
_0x220731<_0x16954a;
_0x220731++)for(var _0x3b5f72=0x0;
_0x3b5f72<_0xb6420d;
_0x3b5f72++)if(_0x220731+_0x320a8f<this['width']&&_0x3b5f72+_0x2bd171<this['height']){
var _0x18165a=this['data'][_0x3b5f72+_0x2bd171][_0x220731+_0x320a8f];
_0x18165a&&this['tiles']['drawTile'](_0x220731*this['tilesize']-_0x316a85,_0x3b5f72*this['tilesize']-_0x3c90f,_0x18165a-0x1,this['tilesize']);

}return ig['system']['context']=_0x202fb3,_0x470516;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x20c1e6=ig['system']['getDrawPos'](this['scroll']['x']),_0x41878d=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x22c55b=this['width']*this['tilesize']*ig['system']['scale'],_0x20c1e6=(_0x20c1e6%_0x22c55b+_0x22c55b)%_0x22c55b,_0x22c55b=this['height']*this['tilesize']*ig['system']['scale'],_0x41878d=(_0x41878d%_0x22c55b+_0x22c55b)%_0x22c55b;
var _0x22c55b=Math['max'](Math['floor'](_0x20c1e6/this['chunkSize']),0x0),_0x168918=Math['max'](Math['floor'](_0x41878d/this['chunkSize']),0x0),_0x5cf50f=Math['ceil']((_0x20c1e6+ig['system']['realWidth'])/this['chunkSize']),_0x105641=Math['ceil']((_0x41878d+ig['system']['realHeight'])/this['chunkSize']),_0x4f0da1=this['preRenderedChunks'][0x0]['length'],_0x28a3f9=this['preRenderedChunks']['length'];
this['repeat']||(_0x5cf50f=Math['min'](_0x5cf50f,_0x4f0da1),_0x105641=Math['min'](_0x105641,_0x28a3f9));
for(var _0x1c281f=0x0;
_0x168918<_0x105641;
_0x168918++){
for(var _0x2546b9=0x0,_0x2d263d=_0x22c55b;
_0x2d263d<_0x5cf50f;
_0x2d263d++){
var _0x12d19a=this['preRenderedChunks'][_0x168918%_0x28a3f9][_0x2d263d%_0x4f0da1],_0x4abbbb=-_0x20c1e6+_0x2d263d*this['chunkSize']-_0x2546b9,_0x3cb2e0=-_0x41878d+_0x168918*this['chunkSize']-_0x1c281f;
ig['system']['context']['drawImage'](_0x12d19a,_0x4abbbb,_0x3cb2e0),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x4abbbb,_0x3cb2e0,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x12d19a['width']<this['chunkSize']&&_0x4abbbb+_0x12d19a['width']<ig['system']['realWidth']&&(_0x2546b9+=this['chunkSize']-_0x12d19a['width'],_0x5cf50f++);

}this['repeat']&&_0x12d19a['height']<this['chunkSize']&&_0x3cb2e0+_0x12d19a['height']<ig['system']['realHeight']&&(_0x1c281f+=this['chunkSize']-_0x12d19a['height'],_0x105641++);

}
},'drawTiled':function(){
for(var _0x597619=0x0,_0x18a851=null,_0x547b4b=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x46685a=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x3a078e=this['scroll']['x']%this['tilesize'],_0x32ffa7=this['scroll']['y']%this['tilesize'],_0x3d0e45=-_0x3a078e-this['tilesize'],_0x3a078e=ig['system']['width']+this['tilesize']-_0x3a078e,_0x1b6ab2=ig['system']['height']+this['tilesize']-_0x32ffa7,_0x288cb3=-0x1,_0x32ffa7=-_0x32ffa7-this['tilesize'];
_0x32ffa7<_0x1b6ab2;
_0x288cb3++,_0x32ffa7+=this['tilesize']){
var _0x30aeab=_0x288cb3+_0x46685a;
if(_0x30aeab>=this['height']||0x0>_0x30aeab){
if(!this['repeat'])continue;
_0x30aeab=(_0x30aeab%this['height']+this['height'])%this['height'];

}for(var _0x579089=-0x1,_0x37e0b7=_0x3d0e45;
_0x37e0b7<_0x3a078e;
_0x579089++,_0x37e0b7+=this['tilesize']){
_0x597619=_0x579089+_0x547b4b;
if(_0x597619>=this['width']||0x0>_0x597619){
if(!this['repeat'])continue;
_0x597619=(_0x597619%this['width']+this['width'])%this['width'];

}if(_0x597619=this['data'][_0x30aeab][_0x597619])(_0x18a851=this['anims'][_0x597619-0x1])?_0x18a851['draw'](_0x37e0b7,_0x32ffa7):this['tiles']['drawTile'](_0x37e0b7,_0x32ffa7,_0x597619-0x1,this['tilesize']);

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

},'loadLevel':function(_0x113683){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x42cf1c=0x0;
_0x42cf1c<_0x113683['entities']['length'];
_0x42cf1c++){
var _0x37e6fd=_0x113683['entities'][_0x42cf1c];
this['spawnEntity'](_0x37e6fd['type'],_0x37e6fd['x'],_0x37e6fd['y'],_0x37e6fd['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x42cf1c=0x0;
_0x42cf1c<_0x113683['layer']['length'];
_0x42cf1c++)if(_0x37e6fd=_0x113683['layer'][_0x42cf1c],'collision'==_0x37e6fd['name'])this['collisionMap']=new ig['CollisionMap'](_0x37e6fd['tilesize'],_0x37e6fd['data']);
else{
var _0x3a1cab=new ig['BackgroundMap'](_0x37e6fd['tilesize'],_0x37e6fd['data'],_0x37e6fd['tilesetName']);
_0x3a1cab['anims']=this['backgroundAnims'][_0x37e6fd['tilesetName']]||{

},_0x3a1cab['repeat']=_0x37e6fd['repeat'],_0x3a1cab['distance']=_0x37e6fd['distance'],_0x3a1cab['foreground']=!!_0x37e6fd['foreground'],_0x3a1cab['preRender']=!!_0x37e6fd['preRender'],_0x3a1cab['name']=_0x37e6fd['name'],this['backgroundMaps']['push'](_0x3a1cab);

}for(_0x42cf1c=0x0;
_0x42cf1c<this['entities']['length'];
_0x42cf1c++)this['entities'][_0x42cf1c]['ready']();

},'loadLevelDeferred':function(_0x2016c0){
this['_levelToLoad']=_0x2016c0;

},'getMapByName':function(_0x5d87fc){
if('collision'==_0x5d87fc)return this['collisionMap'];
for(var _0x162f1b=0x0;
_0x162f1b<this['backgroundMaps']['length'];
_0x162f1b++)if(this['backgroundMaps'][_0x162f1b]['name']==_0x5d87fc)return this['backgroundMaps'][_0x162f1b];
return null;

},'getEntityByName':function(_0x456ecc){
return this['namedEntities'][_0x456ecc];

},'getEntitiesByType':function(_0x3afb1b){
_0x3afb1b='string'===typeof _0x3afb1b?ig['global'][_0x3afb1b]:_0x3afb1b;
for(var _0x34c02f=[],_0x3b90e4=0x0;
_0x3b90e4<this['entities']['length'];
_0x3b90e4++){
var _0x1318f0=this['entities'][_0x3b90e4];
_0x1318f0 instanceof _0x3afb1b&&!_0x1318f0['_killed']&&_0x34c02f['push'](_0x1318f0);

}return _0x34c02f;

},'spawnEntity':function(_0x1d84f8,_0x105901,_0x53ff2b,_0x46a838){
var _0x50a7a2='string'===typeof _0x1d84f8?ig['global'][_0x1d84f8]:_0x1d84f8;
if(!_0x50a7a2)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x1d84f8;
return _0x1d84f8=new _0x50a7a2(_0x105901,_0x53ff2b,_0x46a838||{

}),this['entities']['push'](_0x1d84f8),_0x1d84f8['name']&&(this['namedEntities'][_0x1d84f8['name']]=_0x1d84f8),_0x1d84f8;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x5aee3b){
_0x5aee3b['name']&&delete this['namedEntities'][_0x5aee3b['name']],_0x5aee3b['_killed']=!0x0,_0x5aee3b['type']=ig['Entity']['TYPE']['NONE'],_0x5aee3b['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x5aee3b['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x5aee3b);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x2ba05=0x0;
_0x2ba05<this['_deferredKill']['length'];
_0x2ba05++)this['_deferredKill'][_0x2ba05]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x2ba05]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x2a6805 in this['backgroundAnims']){
var _0x2ba05=this['backgroundAnims'][_0x2a6805],_0x184894;
for(_0x184894 in _0x2ba05)_0x2ba05[_0x184894]['update']();

}
},'updateEntities':function(){
for(var _0x4c6b18=0x0;
_0x4c6b18<this['entities']['length'];
_0x4c6b18++){
var _0x5cd236=this['entities'][_0x4c6b18];
_0x5cd236['_killed']||_0x5cd236['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x149cd6;
for(_0x149cd6=0x0;
_0x149cd6<this['backgroundMaps']['length'];
_0x149cd6++){
var _0xf48419=this['backgroundMaps'][_0x149cd6];
if(_0xf48419['foreground'])break;
_0xf48419['setScreenPos'](this['screen']['x'],this['screen']['y']),_0xf48419['draw']();

}this['drawEntities']();
for(_0x149cd6;
_0x149cd6<this['backgroundMaps']['length'];
_0x149cd6++)_0xf48419=this['backgroundMaps'][_0x149cd6],_0xf48419['setScreenPos'](this['screen']['x'],this['screen']['y']),_0xf48419['draw']();

},'drawEntities':function(){
for(var _0x428d04=0x0;
_0x428d04<this['entities']['length'];
_0x428d04++)this['entities'][_0x428d04]['draw']();

},'checkEntities':function(){
for(var _0x1b626e={

},_0x28a24c=0x0;
_0x28a24c<this['entities']['length'];
_0x28a24c++){
var _0x1652d9=this['entities'][_0x28a24c];
if(!(_0x1652d9['type']==ig['Entity']['TYPE']['NONE']&&_0x1652d9['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x1652d9['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x1d458e={

},_0x28dec1=Math['floor'](_0x1652d9['pos']['y']/this['cellSize']),_0x4ef0e4=Math['floor']((_0x1652d9['pos']['x']+_0x1652d9['size']['x'])/this['cellSize'])+0x1,_0xcfea65=Math['floor']((_0x1652d9['pos']['y']+_0x1652d9['size']['y'])/this['cellSize'])+0x1,_0x5129e3=Math['floor'](_0x1652d9['pos']['x']/this['cellSize']);
_0x5129e3<_0x4ef0e4;
_0x5129e3++)for(var _0x11870e=_0x28dec1;
_0x11870e<_0xcfea65;
_0x11870e++)if(_0x1b626e[_0x5129e3]){
if(_0x1b626e[_0x5129e3][_0x11870e]){
for(var _0x913adc=_0x1b626e[_0x5129e3][_0x11870e],_0x29575c=0x0;
_0x29575c<_0x913adc['length'];
_0x29575c++)_0x1652d9['touches'](_0x913adc[_0x29575c])&&!_0x1d458e[_0x913adc[_0x29575c]['id']]&&(_0x1d458e[_0x913adc[_0x29575c]['id']]=!0x0,ig['Entity']['checkPair'](_0x1652d9,_0x913adc[_0x29575c]));
_0x913adc['push'](_0x1652d9);

}else _0x1b626e[_0x5129e3][_0x11870e]=[_0x1652d9];

}else _0x1b626e[_0x5129e3]={

},_0x1b626e[_0x5129e3][_0x11870e]=[_0x1652d9];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x58ddda,_0x3b437c){
return _0x58ddda['zIndex']-_0x3b437c['zIndex'];

},'POS_X':function(_0x4a036f,_0x20b75f){
return _0x4a036f['pos']['x']+_0x4a036f['size']['x']-(_0x20b75f['pos']['x']+_0x20b75f['size']['x']);

},'POS_Y':function(_0x4d75b8,_0x564c14){
return _0x4d75b8['pos']['y']+_0x4d75b8['size']['y']-(_0x564c14['pos']['y']+_0x564c14['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['defines'](function(){
ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['mobile'];

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x8ed37d,_0x752c7f){
_0x752c7f['imageSmoothingEnabled']=_0x752c7f['msImageSmoothingEnabled']=_0x752c7f['mozImageSmoothingEnabled']=_0x752c7f['oImageSmoothingEnabled']=!0x1,_0x8ed37d['style']['imageRendering']='-moz-crisp-edges',_0x8ed37d['style']['imageRendering']='-o-crisp-edges',_0x8ed37d['style']['imageRendering']='-webkit-optimize-contrast',_0x8ed37d['style']['imageRendering']='crisp-edges',_0x8ed37d['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0xbd1bbe,_0x244cd6){
_0x244cd6['imageSmoothingEnabled']=_0x244cd6['msImageSmoothingEnabled']=_0x244cd6['mozImageSmoothingEnabled']=_0x244cd6['oImageSmoothingEnabled']=!0x0,_0xbd1bbe['style']['imageRendering']='',_0xbd1bbe['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x5657a9=!0x1;
try{
_0x5657a9=window['self']!==window['top'],!0x1===_0x5657a9&&(_0x5657a9=0x0<window['frames']['length']);

}catch(_0x35001b){
_0x5657a9=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x5dcc94){
var _0x300a0f=_0x5dcc94['target']['tagName'];
if(!('INPUT'==_0x300a0f||'TEXTAREA'==_0x300a0f)){
if(_0x300a0f='keydown'==_0x5dcc94['type']?_0x5dcc94['keyCode']:0x2==_0x5dcc94['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x5657a9&&0x0>_0x300a0f&&window['focus'](),('touchstart'==_0x5dcc94['type']||'mousedown'==_0x5dcc94['type'])&&this['mousemove'](_0x5dcc94),_0x300a0f=this['bindings'][_0x300a0f])this['actions'][_0x300a0f]=!0x0,this['locks'][_0x300a0f]||(this['presses'][_0x300a0f]=!0x0,this['locks'][_0x300a0f]=!0x0),_0x5dcc94['stopPropagation'](),_0x5dcc94['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x131e10){
var _0x1e625d=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x127090={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x127090=ig['system']['canvas']['getBoundingClientRect']()),_0x131e10=_0x131e10['touches']?_0x131e10['touches'][0x0]:_0x131e10,this['mouse']['x']=(_0x131e10['clientX']-_0x127090['left'])/_0x1e625d,this['mouse']['y']=(_0x131e10['clientY']-_0x127090['top'])/_0x1e625d;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3bdf07){

}
},'keyup':function(_0x412a52){
var _0x401af0=_0x412a52['target']['tagName'];
if(!('INPUT'==_0x401af0||'TEXTAREA'==_0x401af0)){
if(_0x401af0=this['bindings']['keyup'==_0x412a52['type']?_0x412a52['keyCode']:0x2==_0x412a52['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x401af0]=!0x0,_0x412a52['stopPropagation'](),_0x412a52['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3911ff){

}
}
}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'worldsatwar','source':'media/fonts/pixeldigivolve'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x12e987=document['createElement']('style');
_0x12e987['type']='text/css';
for(var _0xdbf78d='',_0x59b340=0x0;
_0x59b340<this['fonts']['length'];
_0x59b340++)var _0x651e44=this['fonts'][_0x59b340],_0xdbf78d=_0xdbf78d+('@font-face\x20{
font-family:\x20\x27'+_0x651e44['name']+'\x27;
src:\x20url(\x27'+_0x651e44['source']+'.ttf\x27)\x20format(\x27OpenType\x27),\x20url(\x27'+_0x651e44['source']+'.otf\x27)\x20format(\x27OpenType\x27),\x20url(\x27'+_0x651e44['source']+'.woff\x27)\x20format(\x27woff\x27)
}');
_0x12e987['appendChild'](document['createTextNode'](_0xdbf78d)),document['head']['appendChild'](_0x12e987);

}
},'isValid':function(){
for(var _0x55f1b8=0x0;
_0x55f1b8<this['fonts']['length'];
_0x55f1b8++)if(!this['_isValidName'](this['fonts'][_0x55f1b8]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x518f9d){
return-0x1==_0x518f9d['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x20b483,_0x1d1bf7){
this['onload']=_0x20b483,this['onerror']=_0x1d1bf7;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x4e3410=[],_0x374ddb=0x0;
_0x374ddb<this['fontInfo']['fonts']['length'];
_0x374ddb++){
var _0x45f801=new FontFaceObserver(this['fontInfo']['fonts'][_0x374ddb]['name']);
_0x4e3410['push'](_0x45f801['load']());

}Promise['all'](_0x4e3410)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x78682b,_0x4e1ede,_0x34c140,_0x32b72a){
if(this['JQUERYAVAILABLE'])_0x78682b['on'](_0x4e1ede,_0x34c140);
else _0x78682b['addEventListener'](_0x4e1ede,_0x34c140,_0x32b72a);

},'create':function(_0x4f666c){
return this['JQUERYAVAILABLE']?$('<'+_0x4f666c+'>'):ig['$new'](_0x4f666c);

},'getElementByClass':function(_0x2531ca){
return this['JQUERYAVAILABLE']?$('.'+_0x2531ca):document['getElementsByClassName'](_0x2531ca);

},'getElementById':function(_0x2a9c24){
return this['JQUERYAVAILABLE']?0x0<$(_0x2a9c24)['length']?$(_0x2a9c24):null:ig['$'](_0x2a9c24);

},'appendChild':function(_0x129e68,_0x34b5ae){
this['JQUERYAVAILABLE']?_0x129e68['append'](_0x34b5ae):_0x129e68['appendChild'](_0x34b5ae);

},'appendToBody':function(_0x268103){
this['JQUERYAVAILABLE']?$('body')['append'](_0x268103):document['body']['appendChild'](_0x268103);

},'resize':function(_0x23e999,_0x52fc49,_0x40958b){
if(this['JQUERYAVAILABLE'])_0x23e999['width'](_0x52fc49['toFixed'](0x2)),_0x23e999['height'](_0x40958b['toFixed'](0x2));
else{
var _0x11d997=_0x23e999['style']['visibility'];
_0x52fc49='width:'+_0x52fc49['toFixed'](0x2)+'px;
\x20height:'+_0x40958b['toFixed'](0x2)+'px;
',this['attr'](_0x23e999,'style',_0x52fc49),_0x23e999['style']['visibility']=_0x11d997;

}
},'resizeOffsetLeft':function(_0x4ddc21,_0xce41e6,_0xb79c3b,_0x4b87a6){
if(this['JQUERYAVAILABLE'])_0x4ddc21['width'](_0xce41e6['toFixed'](0x2)),_0x4ddc21['height'](_0xb79c3b['toFixed'](0x2)),_0x4ddc21['css']('left',_0x4b87a6);
else{
var _0x33de92=_0x4ddc21['style']['visibility'];
_0xce41e6='width:'+_0xce41e6['toFixed'](0x2)+'px;
\x20height:'+_0xb79c3b['toFixed'](0x2)+'px;
\x20left:\x20'+_0x4b87a6['toFixed'](0x2)+'px;
',this['attr'](_0x4ddc21,'style',_0xce41e6),_0x4ddc21['style']['visibility']=_0x33de92;

}
},'resizeOffset':function(_0xe3709f,_0x2ee071,_0x166c05,_0x4ee1ef,_0x4e90ba){
if(this['JQUERYAVAILABLE'])_0xe3709f['width'](_0x2ee071['toFixed'](0x2)),_0xe3709f['height'](_0x166c05['toFixed'](0x2)),_0xe3709f['css']('left',_0x4ee1ef),_0xe3709f['css']('top',_0x4e90ba);
else{
var _0x51b43c=_0xe3709f['style']['visibility'];
_0x2ee071='width:'+_0x2ee071['toFixed'](0x2)+'px;
\x20height:'+_0x166c05['toFixed'](0x2)+'px;
\x20left:\x20'+_0x4ee1ef['toFixed'](0x2)+'px;
\x20top:\x20'+_0x4e90ba['toFixed'](0x2)+'px;
',this['attr'](_0xe3709f,'style',_0x2ee071),_0xe3709f['style']['visibility']=_0x51b43c;

}
},'css':function(_0x4c57d0,_0x2525bf){
if(this['JQUERYAVAILABLE'])_0x4c57d0['css'](_0x2525bf);
else{
var _0x1dc9d0='',_0xe46ba4;
for(_0xe46ba4 in _0x2525bf)_0x1dc9d0+=_0xe46ba4+':'+_0x2525bf[_0xe46ba4]+';
';
this['attr'](_0x4c57d0,'style',_0x1dc9d0);

}
},'getOffsets':function(_0x3c34a4){
return this['JQUERYAVAILABLE']?(_0x3c34a4=_0x3c34a4['offset'](),{
'left':_0x3c34a4['left'],'top':_0x3c34a4['top']
}):{
'left':_0x3c34a4['offsetLeft'],'top':_0x3c34a4['offsetTop']
};

},'attr':function(_0x18eaaa,_0x104659,_0xab6605){
if('undefined'===typeof _0xab6605)return this['JQUERYAVAILABLE']?_0x18eaaa['attr'](_0x104659):_0x18eaaa['getAttribute'](_0x104659);
this['JQUERYAVAILABLE']?_0x18eaaa['attr'](_0x104659,_0xab6605):_0x18eaaa['setAttribute'](_0x104659,_0xab6605);

},'show':function(_0x42520f){
_0x42520f&&'undefined'!==typeof _0x42520f&&(this['JQUERYAVAILABLE']?(_0x42520f['show'](),_0x42520f['css']('visibility','visible')):_0x42520f&&(_0x42520f['style']?_0x42520f['style']['visibility']='visible':_0x42520f[0x0]&&(_0x42520f[0x0]['style']['visibility']='visible')));

},'hide':function(_0x64e157){
_0x64e157&&'undefined'!==typeof _0x64e157&&(this['JQUERYAVAILABLE']?(_0x64e157['hide'](),_0x64e157['css']('visibility','hidden')):_0x64e157&&(_0x64e157['style']?_0x64e157['style']['visibility']='hidden':_0x64e157[0x0]&&(_0x64e157[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x10ef07){
for(var _0x56adc0=window['location']['search']['substring'](0x1)['split']('&'),_0x28d24f=0x0;
_0x28d24f<_0x56adc0['length'];
_0x28d24f++){
var _0x27733c=_0x56adc0[_0x28d24f]['split']('=');
if(decodeURIComponent(_0x27733c[0x0])==_0x10ef07)return decodeURIComponent(_0x27733c[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x3b18e6=this['getQueryVariable']('device');
if(_0x3b18e6)switch(_0x3b18e6){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x5f03ea=this['getQueryVariable']('force-rotate');
if(_0x5f03ea)switch(_0x5f03ea){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x17f52e,_0x571402){
this['x']=_0x17f52e||0x0,this['y']=_0x571402||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x27d6c2){
return typeof _0x27d6c2===this['valType']&&(this['y']=_0x27d6c2),this['y'];

},'col':function(_0x26e3b4){
return typeof _0x26e3b4===this['valType']&&(this['x']=_0x26e3b4),this['x'];

},'add':function(_0x188cfc){
return _0x188cfc instanceof Vector2?(this['x']+=_0x188cfc['x'],this['y']+=_0x188cfc['y']):(this['x']+=_0x188cfc,this['y']+=_0x188cfc),this;

},'sub':function(_0x2ddcbb){
return _0x2ddcbb instanceof Vector2?(this['x']-=_0x2ddcbb['x'],this['y']-=_0x2ddcbb['y']):(this['x']-=_0x2ddcbb,this['y']-=_0x2ddcbb),this;

},'mul':function(_0x456b8a){
return _0x456b8a instanceof Vector2?(this['x']*=_0x456b8a['x'],this['y']*=_0x456b8a['y']):(this['x']*=_0x456b8a,this['y']*=_0x456b8a),this;

},'div':function(_0x124893){
return _0x124893 instanceof Vector2?(0x0!=_0x124893['x']&&(this['x']/=_0x124893['x']),0x0!=_0x124893['y']&&(this['y']/=_0x124893['y'])):0x0!=_0x124893&&(this['x']/=_0x124893,this['y']/=_0x124893),this;

},'equals':function(_0xf4b122){
return this['x']==_0xf4b122['x']&&this['y']==_0xf4b122['y'];

},'dot':function(_0x2b7873){
return this['x']*_0x2b7873['x']+this['y']*_0x2b7873['y'];

},'cross':function(_0x1f7823){
return this['x']*_0x1f7823['y']-this['y']*_0x1f7823['x'];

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

},'angleTo':function(_0x231eb7){
return Math['acos'](this['dot'](_0x231eb7)/(this['length']()*_0x231eb7['length']()));

},'toArray':function(_0x5e1955){
return[this['x'],this['y']]['slice'](0x0,_0x5e1955||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x122395,_0x5d349a){
return this['x']=_0x122395,this['y']=_0x5d349a,this;

},'unit':function(){
var _0x465fb2=this['length']();
if(0x0<_0x465fb2)return new Vector2(this['x']/_0x465fb2,this['y']/_0x465fb2);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x335c4d=this['x'];
return this['x']=-this['y'],this['y']=_0x335c4d,this;

},'turnLeft':function(){
var _0x16c931=this['x'];
return this['x']=this['y'],this['y']=-_0x16c931,this;

},'rotate':function(_0x4453fd){
var _0x390d20=this['clone']();
return this['x']=_0x390d20['x']*Math['cos'](_0x4453fd)-_0x390d20['y']*Math['sin'](_0x4453fd),this['y']=_0x390d20['x']*Math['sin'](_0x4453fd)+_0x390d20['y']*Math['cos'](_0x4453fd),this;

}
},Vector2['negative']=function(_0x44cfe7){
return new Vector2(-_0x44cfe7['x'],-_0x44cfe7['y']);

},Vector2['add']=function(_0x35a00f,_0x4ae748){
return _0x4ae748 instanceof Vector2?new Vector2(_0x35a00f['x']+_0x4ae748['x'],_0x35a00f['y']+_0x4ae748['y']):new Vector2(_0x35a00f['x']+v,_0x35a00f['y']+v);

},Vector2['subtract']=function(_0x25191a,_0x32a189){
return _0x32a189 instanceof Vector2?new Vector2(_0x25191a['x']-_0x32a189['x'],_0x25191a['y']-_0x32a189['y']):new Vector2(_0x25191a['x']-v,_0x25191a['y']-v);

},Vector2['multiply']=function(_0x44431a,_0x3175dc){
return _0x3175dc instanceof Vector2?new Vector2(_0x44431a['x']*_0x3175dc['x'],_0x44431a['y']*_0x3175dc['y']):new Vector2(_0x44431a['x']*v,_0x44431a['y']*v);

},Vector2['divide']=function(_0x30c25d,_0x497be6){
return _0x497be6 instanceof Vector2?new Vector2(_0x30c25d['x']/_0x497be6['x'],_0x30c25d['y']/_0x497be6['y']):new Vector2(_0x30c25d['x']/v,_0x30c25d['y']/v);

},Vector2['equals']=function(_0x3d332c,_0x5a6d67){
return _0x3d332c['x']==_0x5a6d67['x']&&_0x3d332c['y']==_0x5a6d67['y'];

},Vector2['dot']=function(_0xce5645,_0x2603f6){
return _0xce5645['x']*_0x2603f6['x']+_0xce5645['y']*_0x2603f6['y'];

},Vector2['cross']=function(_0x321565,_0x56eeda){
return _0x321565['x']*_0x56eeda['y']-_0x321565['y']*_0x56eeda['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x0,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x3c0,0x3c0)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x3c0,0x3c0)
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
},'init':function(_0x421232){
this['domHandler']=_0x421232;
if('undefined'===typeof _0x421232)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x1bed9d=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x1bed9d['x'],this['mobile']['actualSize']['y']/_0x1bed9d['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x4232a4=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x4232a4=_0x4232a4['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x1bed9d['x']*_0x4232a4,this['mobile']['actualSize']['y']=_0x1bed9d['y']*_0x4232a4,this['scaleRatioMultiplier']['x']=_0x4232a4,this['scaleRatioMultiplier']['y']=_0x4232a4;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x1bed9d=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x1bed9d['x'],this['desktop']['actualSize']['y']/_0x1bed9d['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x4232a4=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x4232a4=_0x4232a4['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x1bed9d['x']*_0x4232a4,this['desktop']['actualSize']['y']=_0x1bed9d['y']*_0x4232a4,this['scaleRatioMultiplier']['x']=_0x4232a4,this['scaleRatioMultiplier']['y']=_0x4232a4);

},'resizeLayers':function(){
for(var _0x42b8aa=0x0;
_0x42b8aa<this['coreDivsToResize']['length'];
_0x42b8aa++){
var _0x3e4ff3=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x42b8aa]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x5cd8b3=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x1178a5=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x5cd8b3&&(_0x5cd8b3=0x0),0x0>_0x1178a5&&(_0x1178a5=0x0),ig['domHandler']['resizeOffset'](_0x3e4ff3,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x5cd8b3,_0x1178a5);
var _0x59e4e7=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x3e4ff3,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x59e4e7=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x5cd8b3=Math['min'](_0x59e4e7['x'],_0x59e4e7['y']),_0x59e4e7=this['mobile']['actualResolution']['y']*_0x5cd8b3,_0x274ac5=this['mobile']['actualResolution']['x']*_0x5cd8b3,_0x5cd8b3=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x59e4e7/0x2),_0x1178a5=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x274ac5/0x2);
0x0>_0x5cd8b3&&(_0x5cd8b3=0x0),0x0>_0x1178a5&&(_0x1178a5=0x0),ig['domHandler']['resizeOffset'](_0x3e4ff3,Math['floor'](_0x59e4e7),Math['floor'](_0x274ac5),_0x5cd8b3,_0x1178a5);

}
}
}else ig['domHandler']['resize'](_0x3e4ff3,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x3e4ff3,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x5cd8b3=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x1178a5=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x5cd8b3&&(_0x5cd8b3=0x0),0x0>_0x1178a5&&(_0x1178a5=0x0),ig['domHandler']['resizeOffset'](_0x3e4ff3,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x5cd8b3,_0x1178a5));

}for(var _0x45e3cc in this['adsToResize'])_0x42b8aa=ig['domHandler']['getElementById']('#'+_0x45e3cc),_0x3e4ff3=ig['domHandler']['getElementById']('#'+_0x45e3cc+'-Box'),_0x59e4e7=(window['innerWidth']-this['adsToResize'][_0x45e3cc]['box-width'])/0x2+'px',_0x5cd8b3=(window['innerHeight']-this['adsToResize'][_0x45e3cc]['box-height'])/0x2+'px',_0x42b8aa&&ig['domHandler']['css'](_0x42b8aa,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x3e4ff3&&ig['domHandler']['css'](_0x3e4ff3,{
'left':_0x59e4e7,'top':_0x5cd8b3
});
_0x42b8aa=ig['domHandler']['getElementById']('#canvas'),_0x3e4ff3=ig['domHandler']['getOffsets'](_0x42b8aa),_0x42b8aa=_0x3e4ff3['left'],_0x3e4ff3=_0x3e4ff3['top'],_0x59e4e7=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x45e3cc in this['dynamicClickableEntityDivs']){
_0x5cd8b3=ig['domHandler']['getElementById']('#'+_0x45e3cc);
if(ig['ua']['mobile']){
var _0x274ac5=this['dynamicClickableEntityDivs'][_0x45e3cc]['entity_pos_x'],_0x373a94=this['dynamicClickableEntityDivs'][_0x45e3cc]['entity_pos_y'],_0x56be22=this['dynamicClickableEntityDivs'][_0x45e3cc]['width'],_0x1178a5=this['dynamicClickableEntityDivs'][_0x45e3cc]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x274ac5=Math['floor'](_0x42b8aa+_0x274ac5*this['scaleRatioMultiplier']['x'])+'px',_0x373a94=Math['floor'](_0x3e4ff3+_0x373a94*this['scaleRatioMultiplier']['y'])+'px',_0x56be22=Math['floor'](_0x56be22*this['scaleRatioMultiplier']['x'])+'px',_0x1178a5=Math['floor'](_0x1178a5*this['scaleRatioMultiplier']['y'])+'px'):(_0x274ac5=Math['floor'](_0x274ac5*this['sizeRatio']['x'])+'px',_0x373a94=Math['floor'](_0x373a94*this['sizeRatio']['y'])+'px',_0x56be22=Math['floor'](_0x56be22*this['sizeRatio']['x'])+'px',_0x1178a5=Math['floor'](_0x1178a5*this['sizeRatio']['y'])+'px');

}else _0x274ac5=this['dynamicClickableEntityDivs'][_0x45e3cc]['entity_pos_x'],_0x373a94=this['dynamicClickableEntityDivs'][_0x45e3cc]['entity_pos_y'],_0x56be22=this['dynamicClickableEntityDivs'][_0x45e3cc]['width'],_0x1178a5=this['dynamicClickableEntityDivs'][_0x45e3cc]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x274ac5=Math['floor'](_0x274ac5*this['sizeRatio']['x'])+'px',_0x373a94=Math['floor'](_0x373a94*this['sizeRatio']['y'])+'px',_0x56be22=Math['floor'](_0x56be22*this['sizeRatio']['x'])+'px',_0x1178a5=Math['floor'](_0x1178a5*this['sizeRatio']['y'])+'px'):(_0x274ac5=Math['floor'](_0x42b8aa+_0x274ac5*this['scaleRatioMultiplier']['x'])+'px',_0x373a94=Math['floor'](_0x3e4ff3+_0x373a94*this['scaleRatioMultiplier']['y'])+'px',_0x56be22=Math['floor'](_0x56be22*this['scaleRatioMultiplier']['x'])+'px',_0x1178a5=Math['floor'](_0x1178a5*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x5cd8b3,{
'float':'left','position':'absolute','left':_0x274ac5,'top':_0x373a94,'width':_0x56be22,'height':_0x1178a5,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x45e3cc]['font-size']&&ig['domHandler']['css'](_0x5cd8b3,{
'font-size':this['dynamicClickableEntityDivs'][_0x45e3cc]['font-size']*_0x59e4e7+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
if(ig['ua']['android']&&window['innerHeight']+0xc8<screen['availHeight'])return;
var _0x5870ba=!0x1,_0x5870ba=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x21e209=this['domHandler']['getElementById']('#orientate'),_0x118f1a=this['domHandler']['getElementById']('#game');
_0x5870ba?(this['domHandler']['show'](_0x21e209),this['domHandler']['hide'](_0x118f1a),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x118f1a),this['domHandler']['hide'](_0x21e209),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x185734 in this['adsToResize']){
var _0x3cc7e8=ig['domHandler']['getElementById']('#'+_0x185734),_0x5392a4=ig['domHandler']['getElementById']('#'+_0x185734+'-Box'),_0x5c967c=(window['innerWidth']-this['adsToResize'][_0x185734]['box-width'])/0x2+'px',_0x4f561f=(window['innerHeight']-this['adsToResize'][_0x185734]['box-height'])/0x2+'px';
_0x3cc7e8&&ig['domHandler']['css'](_0x3cc7e8,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x5392a4&&ig['domHandler']['css'](_0x5392a4,{
'left':_0x5c967c,'top':_0x4f561f
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x528dc8){
return _0x528dc8['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x2aee90){
return _0x2aee90['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x43e3cb){
return _0x43e3cb['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):window['addEventListener']('resize',this['orientationHandler']['bind'](this)),document['ontouchmove']=function(_0x45a0c7){
window['scrollTo'](0x0,0x1),_0x45a0c7['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x53e5ba=window['chrome']||navigator['userAgent']['match']('CriOS'),_0xab6eeb='ontouchstart'in document['documentElement'];
if(_0x53e5ba&&_0xab6eeb){
var _0x59ad9e=_0x53e5ba=!0x1,_0x3bb5db=0x0,_0x23f4f3=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x53e5ba=!0x0);

}catch(_0x3678cf){

}try{
if(_0x53e5ba)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x2d6cb9){

}_0x53e5ba=document['head']||document['body'],_0xab6eeb=document['createElement']('style'),_0xab6eeb['type']='text/css',_0xab6eeb['styleSheet']?_0xab6eeb['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0xab6eeb['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x53e5ba['appendChild'](_0xab6eeb);
try{
addEventListener('test',null,{
get 'passive'(){
_0x59ad9e=!0x0;

}
});

}catch(_0x12aa2f){

}document['addEventListener']('touchstart',function(_0x39c003){
0x1===_0x39c003['touches']['length']&&(_0x3bb5db=_0x39c003['touches'][0x0]['clientY'],_0x23f4f3=0x0===window['pageYOffset']);

},!!_0x59ad9e&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x266dd8){
var _0x19e336;
if(_0x19e336=_0x23f4f3){
_0x23f4f3=!0x1,_0x19e336=_0x266dd8['touches'][0x0]['clientY'];
var _0x445216=_0x19e336-_0x3bb5db;
_0x19e336=(_0x3bb5db=_0x19e336,0x0<_0x445216);

}if(_0x19e336)return _0x266dd8['preventDefault']();

},!!_0x59ad9e&&{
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
},'run':function(_0x540e99,_0x4469a4){
if(this['apiAvailable'][_0x540e99])this['apiAvailable'][_0x540e99](_0x4469a4);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x29fab8){
this['debug']&&console['log']('play\x20sound\x20',_0x29fab8);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x88daee){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x88daee?this['stayMuteFlag']=!0x0:_0x88daee&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0xdf2f8a){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0xdf2f8a?this['stayMuteFlag']=!0x1:_0xdf2f8a&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x1c588a,_0x303837){
this['parent'](_0x1c588a,_0x303837);
for(var _0x46debc in _0x1c588a)this['soundList'][_0x46debc]=_0x46debc,ig['music']['add'](_0x1c588a[_0x46debc]['path']+'.*',_0x46debc);
_0x303837&&_0x303837['loop']&&(ig['music']['loop']=_0x303837['loop']);

},'play':function(_0x3ca966){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x3ca966?ig['music']['play'](_0x3ca966):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x2cd7f1){
console['log']('impactmusic:',_0x2cd7f1),ig['music']['volume']=0x0>_0x2cd7f1?0x0:isNaN(_0x2cd7f1)?0x1:0x1<_0x2cd7f1?0x1:_0x2cd7f1;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x403c91){
this['parent'](_0x403c91),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x28d448){
this['parent'](_0x28d448),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x4122f9,_0x33aafe){
this['parent'](_0x4122f9,_0x33aafe);
for(var _0x5e67a9 in _0x4122f9){
var _0x4b655f=new ig['Sound'](_0x4122f9[_0x5e67a9]['path']+'.*');
this['soundList'][_0x5e67a9]=_0x4b655f;

}
},'play':function(_0x1ef66b){
this['stayMuteFlag']||('object'===typeof _0x1ef66b?(console['log'](_0x1ef66b+'\x20exists'),_0x1ef66b['play']()):'string'===typeof _0x1ef66b&&this['soundList'][_0x1ef66b]['play']());

},'stop':function(_0x46345a){
this['parent'](_0x46345a),_0x46345a['stop']();

},'volume':function(_0x2e12ea){
ig['soundManager']['volume']=0x0>_0x2e12ea?0x0:isNaN(_0x2e12ea)?0x1:0x1<_0x2e12ea?0x1:_0x2e12ea;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x1660f0){
this['parent'](_0x1660f0),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x1337ba){
this['parent'](_0x1337ba),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x446a22,_0x2aa035){
this['parent'](_0x446a22,_0x2aa035);
for(var _0x55149a in _0x446a22){
var _0x1c3d3a=_0x446a22[_0x55149a]['path'],_0x1c3d3a=new Howl({
'src':[_0x1c3d3a+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x1c3d3a+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x55149a]=_0x1c3d3a;

}
},'play':function(_0x97865b){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x97865b?_0x97865b['play']():'string'===typeof _0x97865b&&this['soundList'][_0x97865b]['play']());

},'stop':function(_0x31dee1){
this['parent'](_0x31dee1),'object'===typeof _0x31dee1?_0x31dee1['stop']():'string'===typeof _0x31dee1&&this['soundList'][_0x31dee1]['stop']();

},'volume':function(_0xe97b97){
for(var _0x17c391 in this['soundList']){
if(0x0>_0xe97b97){
this['soundList'][_0x17c391]['volume'](0x0);
break;

}isNaN(_0xe97b97)?this['soundList'][_0x17c391]['volume'](0x1):0x1<_0xe97b97?this['soundList'][_0x17c391]['volume'](0x1):this['soundList'][_0x17c391]['volume'](_0xe97b97);

}
},'getVolume':function(){
for(var _0x51af22 in this['soundList'])return this['soundList'][_0x51af22]['volume']();

},'mute':function(_0x1795c8){
this['parent'](_0x1795c8),Howler['mute'](!0x0);

},'unmute':function(_0x35120f){
this['parent'](_0x35120f),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x1ee733,_0xc5acb9){
this['parent'](_0x1ee733,_0xc5acb9);
for(var _0x42cf7a in _0x1ee733){
var _0x2a3158=_0x1ee733[_0x42cf7a]['path'],_0x2a3158=new Howl({
'src':[_0x2a3158+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x2a3158+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x42cf7a]=_0x2a3158;

}
},'play':function(_0xb83884){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0xb83884)this['bgmPlaying']=!0x0,_0xb83884['play']();
else{
if('string'===typeof _0xb83884)this['bgmPlaying']=!0x0,this['soundList'][_0xb83884]['play']();
else for(var _0xf9c0cd in this['soundList']){
this['soundList'][_0xf9c0cd]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x1ae1ba){
this['parent'](_0x1ae1ba);
if(this['bgmPlaying']){
for(var _0x68c279 in this['soundList'])this['soundList'][_0x68c279]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0xecc496){
console['log']('howler',_0xecc496);
for(var _0x5801e9 in this['soundList']){
if(0x0>_0xecc496){
this['soundList'][_0x5801e9]['volume'](0x0);
break;

}isNaN(_0xecc496)?this['soundList'][_0x5801e9]['volume'](0x1):0x1<_0xecc496?this['soundList'][_0x5801e9]['volume'](0x1):this['soundList'][_0x5801e9]['volume'](_0xecc496);

}
},'getVolume':function(){
for(var _0x1bf992 in this['soundList'])return this['soundList'][_0x1bf992]['volume']();

},'mute':function(_0x23d6ee){
this['parent'](_0x23d6ee),Howler['mute'](!0x0);

},'unmute':function(_0xee8ef9){
this['parent'](_0xee8ef9),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x200ca0,_0x455a9f){
this['parent'](_0x200ca0,_0x455a9f);
for(var _0x5b6b96 in _0x200ca0){
this['soundList'][_0x5b6b96]=_0x5b6b96;
var _0x29de54=_0x200ca0[_0x5b6b96]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x29de54+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x29de54+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x200ca0[_0x5b6b96]['startMp3'],'end':_0x200ca0[_0x5b6b96]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x58ce54){
console['log']('jukebox:',_0x58ce54),0x0>=_0x58ce54?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x58ce54)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x58ce54?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x58ce54);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x44d503){
this['parent'](_0x44d503),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x5b8234){
this['parent'](_0x5b8234),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x1a66da){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x94b02e){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x448ad9){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x1a66da));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x1a66da,this['initWebAudio'](_0x1a66da));

},'initWebAudio':function(_0x5d7302){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x57f809='start',_0x283fdf='stop',_0x565bcf=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x565bcf['start']&&(_0x57f809='noteOn'),this['webaudio']['compatibility']['start']=_0x57f809,'function'!==typeof _0x565bcf['stop']&&(_0x283fdf='noteOff'),this['webaudio']['compatibility']['stop']=_0x283fdf;
for(var _0x4fc68f in _0x5d7302){
this['soundList'][_0x4fc68f]=_0x4fc68f;
var _0x283fdf=_0x5d7302[_0x4fc68f]['path'],_0x57f809=_0x283fdf+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x47918f=_0x283fdf+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x47918f=_0x57f809):(_0x283fdf=navigator['userAgent']['toLowerCase'](),-0x1!=_0x283fdf['indexOf']('safari')&&-0x1>=_0x283fdf['indexOf']('chrome')&&(_0x47918f=_0x57f809),_0x283fdf['indexOf']('win64')&&(_0x47918f=_0x57f809));
var _0x5175ec=new XMLHttpRequest();
_0x5175ec['open']('GET',_0x47918f,!0x0),_0x5175ec['responseType']='arraybuffer',_0x5175ec['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x5175ec['response'],function(_0x3e8e7d){
this['webaudio']['buffer']=_0x3e8e7d,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x47918f+'\x22.');

});

}['bind'](this),_0x5175ec['send']();
if(0x4==_0x5175ec['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x139141){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x5d7302));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x205344=function(){
var _0x32ecfa=webaudio['context'],_0x39bfed=_0x32ecfa['createBuffer'](0x1,0x1,0x5622),_0xeaddd1=_0x32ecfa['createBufferSource']();
_0xeaddd1['buffer']=_0x39bfed,_0xeaddd1['connect'](_0x32ecfa['destination']),'undefined'===typeof _0xeaddd1['start']?_0xeaddd1['noteOn'](0x0):_0xeaddd1['start'](0x0),setTimeout(function(){
(_0xeaddd1['playbackState']===_0xeaddd1['PLAYING_STATE']||_0xeaddd1['playbackState']===_0xeaddd1['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x205344,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x205344,!0x1);

}
},'initHTML5Audio':function(_0x1d94ec){
if(this['useHTML5Audio']&&this['audio']){
var _0x3cad3a=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x3cad3a['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x3cad3a['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x3cad3a['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x3cad3a['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x3cad3a['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x3cad3a['canPlayType']('audio/x-m4a;
')||_0x3cad3a['canPlayType']('audio/m4a;
')||_0x3cad3a['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x3cad3a['canPlayType']('audio/x-mp4;
')||_0x3cad3a['canPlayType']('audio/mp4;
')||_0x3cad3a['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x3cad3a['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x25804e in _0x1d94ec){
this['soundList'][_0x25804e]=_0x25804e;
var _0x8d1a1=_0x1d94ec[_0x25804e]['path'],_0x3cad3a=_0x8d1a1+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x8d1a1=_0x8d1a1+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0xb65dea=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0xb65dea=_0x3cad3a:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0xb65dea=_0x8d1a1);
if(_0xb65dea){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0xb65dea=_0x8d1a1):(_0x1d94ec=navigator['userAgent']['toLowerCase'](),-0x1!=_0x1d94ec['indexOf']('safari')&&-0x1>=_0x1d94ec['indexOf']('chrome')&&(_0xb65dea=_0x8d1a1)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0xb65dea,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0xb65dea,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x5a69cf=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x5a69cf,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x5a69cf,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x3ec81e,_0x3e3ca3){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x3e3ca3&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x342541='start',_0x5a094f='stop',_0x17079f=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x17079f['start']&&(_0x342541='noteOn'),this['webaudio']['compatibility']['start']=_0x342541,'function'!==typeof _0x17079f['stop']&&(_0x5a094f='noteOff'),this['webaudio']['compatibility']['stop']=_0x5a094f,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x363347){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x3ec81e||isNaN(_0x3ec81e))_0x3ec81e=0x0,this['pausedTime']&&(_0x3ec81e=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x3ec81e,this['webaudio']['buffer']['duration']-_0x3ec81e),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x3ec81e));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x3ec81e);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x1d17f2=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x3ec81e)&&(_0x3ec81e=0x0,this['pausedTime']&&(_0x3ec81e=this['pausedTime'])),_0x342541=this['_duration']-_0x3ec81e,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x114b98=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x114b98;

}this['play']();

}['bind'](this),0x3e8*_0x342541+this['playDelay']),0x4===_0x1d17f2['readyState']||!_0x1d17f2['readyState']&&navigator['isCocoonJS'])_0x1d17f2['readyState']=0x4,_0x1d17f2['currentTime']=_0x3ec81e,_0x1d17f2['muted']=this['muteFlag']||_0x1d17f2['muted'],_0x1d17f2['volume']=this['_volume'],setTimeout(function(){
_0x1d17f2['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x455608=function(){
typeof('function'==this['play'])&&(this['play'](),_0x1d17f2['removeEventListener']('canplaythrough',_0x455608,!0x1));

}['bind'](this);
_0x1d17f2['addEventListener']('canplaythrough',_0x455608,!0x1);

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
var _0x3b39aa=this['audio'];
0x4==_0x3b39aa['readyState']&&(this['pausedTime']=_0x3b39aa['currentTime'],_0x3b39aa['currentTime']=0x0,_0x3b39aa['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x395096){
if(isNaN(_0x395096)||null==_0x395096)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x395096,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x321e03){
this['parent'](_0x321e03),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x3ee378){
this['parent'](_0x3ee378),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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
},'staticSound':{
'path':'media/audio/play/static'
},'clickButton':{
'path':'media/audio/button'
},'coin':{
'path':'media/audio/coin'
},'die1':{
'path':'media/audio/die1'
},'die2':{
'path':'media/audio/die2'
},'die3':{
'path':'media/audio/die3'
},'popup':{
'path':'media/audio/popup'
},'jump':{
'path':'media/audio/jump'
},'jumpPlatform':{
'path':'media/audio/jump-platform'
},'carHorn1':{
'path':'media/audio/car-horn-1'
},'carHorn2':{
'path':'media/audio/car-horn-2'
},'carHorn3':{
'path':'media/audio/car-horn-3'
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

},'muteSFX':function(_0x23411f){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x23411f);

},'muteBGM':function(_0x16513d){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x16513d);

},'unmuteSFX':function(_0x31717c){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x31717c);

},'unmuteBGM':function(_0x317501){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x317501);

},'muteAll':function(_0x4edc67){
this['muteSFX'](_0x4edc67),this['muteBGM'](_0x4edc67);

},'unmuteAll':function(_0x4d26f4){
this['unlockWebAudio'](),this['unmuteSFX'](_0x4d26f4),this['unmuteBGM'](_0x4d26f4);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x33f208;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x2acc15=this['bgmPlayer']['jukeboxPlayer'];
if(_0x2acc15){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x33f208=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x3280af=0.1;
ig['ua']['mobile']&&(_0x3280af=0.115,ig['ua']['android']&&(_0x3280af=0.45,_0x33f208&&(_0x3280af=0.3))),_0x2acc15['settings']['spritemap']['music']&&(_0x33f208=_0x2acc15['settings']['spritemap']['music']['end']-_0x3280af,_0x2acc15['getCurrentTime']()>=_0x33f208&&(_0x33f208=_0x2acc15['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x2acc15['play'](_0x33f208,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x3280af)):_0x2acc15['setCurrentTime'](_0x33f208)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x33f208=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x3280af=0.1,ig['ua']['mobile']&&(_0x3280af=0.115,ig['ua']['android']&&(_0x3280af=0.45,_0x33f208&&(_0x3280af=0.3))),_0x2acc15=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x2acc15=0.05),ig['music']['currentTrack']&&(_0x33f208=ig['music']['currentTrack']['duration']-_0x3280af,ig['music']['currentTrack']['currentTime']>=_0x33f208&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x2acc15,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x3280af)):ig['music']['currentTrack']['currentTime']=_0x2acc15)));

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
var _0x255e56=null;
return this['browserPrefixes']['forEach'](function(_0x4fdeb7){
if(this['getHiddenPropertyName'](_0x4fdeb7)in document)return _0x255e56=_0x4fdeb7;

}['bind'](this)),_0x255e56;

},'getHiddenPropertyName':function(_0x4d18db){
return _0x4d18db?_0x4d18db+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x1a234c){
return(_0x1a234c?_0x1a234c:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x45cea2){
return _0x45cea2?_0x45cea2+'VisibilityState':'visibilityState';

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

},'focus':function(_0x31546e){
window['focus']&&_0x31546e&&window['focus']();

},'handleDelayedEvent':function(_0x1e9585){
if(!this['hasView']()||'pause'===_0x1e9585['type']||'pageHide'===_0x1e9585['type']||'blur'===_0x1e9585['type']||'focusout'===_0x1e9585['type']){
if('blur'===_0x1e9585['type']||'focusout'===_0x1e9585['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x1e9585);

}if('focus'===_0x1e9585['type']||'focusin'===_0x1e9585['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x1e9585);

},'startDelayedEventHandler':function(_0x3797fe){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x1b1d0d){
this['handleDelayedEvent'](_0x1b1d0d);

}['bind'](this,_0x3797fe),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x3797fe):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x15f0f9){
this['handleDelayedEvent'](_0x15f0f9);

}['bind'](this,_0x3797fe),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x3797fe):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x485834){
this['handleDelayedEvent'](_0x485834);

}['bind'](this,_0x3797fe),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x3797fe);

},'onChange':function(_0x4ebb3d){
this['startDelayedEventHandler'](_0x4ebb3d);

}
});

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
},'init':function(_0x3f27a2,_0x772f58,_0xdfbe90){
this['parent'](_0x3f27a2,_0x772f58,_0xdfbe90),this['_offset']['x']=this['offset']['x'],this['_offset']['y']=this['offset']['y'],this['_size']['x']=this['size']['x'],this['_size']['y']=this['size']['y'],this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x372722=ig['system']['context'];
_0x372722['save'](),this['centeredScale']?(_0x372722['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x'])+this['_size']['x']/0x2,ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])+this['_size']['y']/0x2),_0x372722['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](-this['_size']['x']/0x2,-this['_size']['y']/0x2)):(_0x372722['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0x372722['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0)),_0x372722['restore']();

},'setScale':function(_0x34acba,_0x115993){
this['_size']=this['size'];
var _0x30e952=this['size']['x'],_0x669e86=this['size']['y'];
this['scale']['x']=_0x34acba||this['scale']['x'],this['scale']['y']=_0x115993||this['scale']['y'],this['_scale']['x']=this['scale']['x']/ ig['system']['scale'],this['_scale']['y']=this['scale']['y']/ ig['system']['scale'],this['offset']['x']=this['_offset']['x']*this['_scale']['x'],this['offset']['y']=this['_offset']['y']*this['_scale']['y'],this['size']['x']=this['_size']['x']*this['_scale']['x'],this['size']['y']=this['_size']['y']*this['_scale']['y'],this['pos']['x']+=(_0x30e952-this['size']['x'])/0x2,this['pos']['y']+=(_0x669e86-this['size']['y'])/0x2;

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

},'isSet':function(_0x3abc9){
return null!==this['get'](_0x3abc9);

},'initUnset':function(_0x19f985,_0x4db443){
null===this['get'](_0x19f985)&&this['set'](_0x19f985,_0x4db443);

},'get':function(_0x4c28c6){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x4c28c6));

}catch(_0x3b714c){
return window['localStorage']['getItem'](_0x4c28c6);

}
},'getInt':function(_0x22f349){
return~~this['get'](_0x22f349);

},'getFloat':function(_0x7cefef){
return parseFloat(this['get'](_0x7cefef));

},'getBool':function(_0x4cef62){
return!!this['get'](_0x4cef62);

},'key':function(_0x143281){
return this['isCapable']()?window['localStorage']['key'](_0x143281):null;

},'set':function(_0x482e03,_0x48f1cb){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x482e03,JSON['stringify'](_0x48f1cb));

}catch(_0x456267){
console['log'](_0x456267);

}
},'setHighest':function(_0xf5428c,_0x56cbe4){
_0x56cbe4>this['getFloat'](_0xf5428c)&&this['set'](_0xf5428c,_0x56cbe4);

},'remove':function(_0x303186){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x303186);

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
for(var _0x4994c6 in this['bindings']){
this[_0x4994c6]=_0x4994c6;
for(var _0x4eaa89=0x0;
_0x4eaa89<this['bindings'][_0x4994c6]['length'];
_0x4eaa89++)ig['input']['bind'](this['bindings'][_0x4994c6][_0x4eaa89],_0x4994c6);

}
},'getPos':function(){
return this['pos']['set'](ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'moveforward':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'stop':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x289fbf in this['bindings']){
this[_0x289fbf]=_0x289fbf;
for(var _0x21e6e1=0x0;
_0x21e6e1<this['bindings'][_0x289fbf]['length'];
_0x21e6e1++)ig['input']['bind'](this['bindings'][_0x289fbf][_0x21e6e1],_0x289fbf);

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
var _0xaf3035=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0xaf3035&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0xaf3035;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x2be87d){
return'object'==typeof _0x2be87d?_0x2be87d['pressed']:0x1==_0x2be87d;

},'buttonDown':function(_0x47c1ef){
if(_0x47c1ef=this['bindings'][_0x47c1ef])this['states'][_0x47c1ef]=!0x0,this['downLocks'][_0x47c1ef]||(this['presses'][_0x47c1ef]=!0x0,this['downLocks'][_0x47c1ef]=!0x0);

},'buttonUp':function(_0xf4505f){
if((_0xf4505f=this['bindings'][_0xf4505f])&&this['downLocks'][_0xf4505f]&&!this['upLocks'][_0xf4505f])this['states'][_0xf4505f]=!0x1,this['releases'][_0xf4505f]=!0x0,this['upLocks'][_0xf4505f]=!0x0;

},'clearPressed':function(){
for(var _0x2efd29 in this['releases'])this['states'][_0x2efd29]=!0x1,this['downLocks'][_0x2efd29]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x45a4ad,_0x13b397){
this['bindings'][_0x45a4ad]=_0x13b397;

},'unbind':function(_0x4edf58){
this['releases'][this['bindings'][_0x4edf58]]=!0x0,this['bindings'][_0x4edf58]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x1731f3){
return this['states'][_0x1731f3];

},'pressed':function(_0x894f6a){
return this['presses'][_0x894f6a];

},'released':function(_0x12c0b0){
return this['releases'][_0x12c0b0];

},'clamp':function(_0x32be8c,_0x4b7aa6,_0x9b0c7a){
return _0x32be8c<_0x4b7aa6?_0x4b7aa6:_0x32be8c>_0x9b0c7a?_0x9b0c7a:_0x32be8c;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x58bbbd in this['bindings']){
for(var _0x40b034=!0x1,_0x56799f=0x0;
_0x56799f<this['list']['length'];
_0x56799f++){
var _0x239e06=this['list'][_0x56799f];
if(_0x239e06&&_0x239e06['buttons']&&this['buttonPressed'](_0x239e06['buttons'][_0x58bbbd])){
_0x40b034=!0x0;
break;

}
}_0x40b034?this['buttonDown'](_0x58bbbd):this['buttonUp'](_0x58bbbd);

}for(_0x56799f=0x0;
_0x56799f<this['list']['length'];
_0x56799f++)if((_0x239e06=this['list'][_0x56799f])&&_0x239e06['axes']){
_0x58bbbd=_0x239e06['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x40b034=_0x239e06['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x12f0f0=_0x239e06['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x239e06=_0x239e06['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x58bbbd)?0x0:_0x58bbbd,this['leftStick']['y']+=isNaN(_0x40b034)?0x0:_0x40b034,this['rightStick']['x']+=isNaN(_0x12f0f0)?0x0:_0x12f0f0,this['rightStick']['y']+=isNaN(_0x239e06)?0x0:_0x239e06;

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
for(var _0x234cbb in this['bindings'])for(var _0x45b3ae=0x0;
_0x45b3ae<this['bindings'][_0x234cbb]['length'];
_0x45b3ae++)ig['gamepadInput']['bind'](this['bindings'][_0x234cbb][_0x45b3ae],_0x234cbb);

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
for(var _0x43bd75=[],_0x1ad260=0x0;
_0x1ad260<ig['multitouchInput']['touches']['length'];
_0x1ad260++){
var _0x3dd5ae=ig['multitouchInput']['touches'][_0x1ad260];
_0x43bd75['push']({
'x':_0x3dd5ae['x'],'y':_0x3dd5ae['y']
});

}return _0x43bd75;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x320614){
if(ig['ua']['touchDevice']){
var _0x3d39a1=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2d825a=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x3d39a1=ig['system']['scale']*(_0x3d39a1/ ig['system']['realWidth']),_0x2d825a=ig['system']['scale']*(_0x2d825a/ ig['system']['realHeight']);
if(_0x320614['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x320614['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x3a263a={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3a263a=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x42d79c=0x0;
_0x42d79c<_0x320614['touches']['length'];
_0x42d79c++){
var _0xe00f94=_0x320614['touches'][_0x42d79c];
_0xe00f94&&this['touches']['push']({
'x':(_0xe00f94['clientX']-_0x3a263a['left'])/_0x3d39a1,'y':(_0xe00f94['clientY']-_0x3a263a['top'])/_0x2d825a
});

}
}else this['windowMove'](_0x320614);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3204be){

}
},'touchdown':function(_0x369d98){
var _0x3d803c=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x47b5fe=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x3d803c=ig['system']['scale']*(_0x3d803c/ ig['system']['realWidth']),_0x47b5fe=ig['system']['scale']*(_0x47b5fe/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x369d98);
else{
if(ig['ua']['touchDevice']&&_0x369d98['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x369d98['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x123f61={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x123f61=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x24864c=0x0;
_0x24864c<_0x369d98['touches']['length'];
_0x24864c++){
var _0xfc2e=_0x369d98['touches'][_0x24864c];
_0xfc2e&&this['touches']['push']({
'x':(_0xfc2e['clientX']-_0x123f61['left'])/_0x3d803c,'y':(_0xfc2e['clientY']-_0x123f61['top'])/_0x47b5fe
});

}
}
}
},'touchup':function(_0x70642){
var _0x187056=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x187056=ig['system']['scale']*(_0x187056/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x70642);
else{
this['lastEventUp']=_0x70642;
var _0x25f4b8={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x25f4b8=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x70642=(_0x70642['changedTouches'][0x0]['clientX']-_0x25f4b8['left'])/_0x187056;
for(_0x187056=0x0;
_0x187056<this['touches']['length'];
_0x187056++)this['touches'][_0x187056]['x']>=_0x70642-0x28&&this['touches'][_0x187056]['x']<=_0x70642+0x28&&this['touches']['splice'](_0x187056,0x1);

}
}ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x27f126){

}
},'windowKeyDown':function(_0x1a44b2){
var _0x8d81fd=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x8d0c98=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x8d81fd=ig['system']['scale']*(_0x8d81fd/ ig['system']['realWidth']),_0x8d0c98=ig['system']['scale']*(_0x8d0c98/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x4f5403={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4f5403=ig['system']['canvas']['getBoundingClientRect']()),_0x1a44b2=_0x1a44b2['changedTouches']?_0x1a44b2['changedTouches']:[_0x1a44b2];
for(var _0x3dca07=0x0;
_0x3dca07<_0x1a44b2['length'];
++_0x3dca07){
for(var _0x39b2b1=_0x1a44b2[_0x3dca07],_0x31a4f1='undefined'!=typeof _0x39b2b1['identifier']?_0x39b2b1['identifier']:'undefined'!=typeof _0x39b2b1['pointerId']?_0x39b2b1['pointerId']:0x1,_0x524203=(_0x39b2b1['clientX']-_0x4f5403['left'])/_0x8d81fd,_0x39b2b1=(_0x39b2b1['clientY']-_0x4f5403['top'])/_0x8d0c98,_0xfa0951=0x0;
_0xfa0951<this['touches']['length'];
++_0xfa0951)this['touches'][_0xfa0951]['identifier']==_0x31a4f1&&this['touches']['splice'](_0xfa0951,0x1);
this['touches']['push']({
'x':_0x524203,'y':_0x39b2b1,'identifier':_0x31a4f1
});

}for(_0x8d81fd=0x0;
_0x8d81fd<this['touches']['length'];
_0x8d81fd++);

}
},'windowKeyUp':function(_0x5bb8fe){
_0x5bb8fe='undefined'!=typeof _0x5bb8fe['identifier']?_0x5bb8fe['identifier']:'undefined'!=typeof _0x5bb8fe['pointerId']?_0x5bb8fe['pointerId']:0x1;
for(var _0x3a492b=0x0;
_0x3a492b<this['touches']['length'];
++_0x3a492b)this['touches'][_0x3a492b]['identifier']==_0x5bb8fe&&this['touches']['splice'](_0x3a492b,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x9ebe32){

}
},'windowMove':function(_0x4fd2bc){
var _0xe89f7e=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x43226a=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0xe89f7e=ig['system']['scale']*(_0xe89f7e/ ig['system']['realWidth']),_0x43226a=ig['system']['scale']*(_0x43226a/ ig['system']['realHeight']),_0x3d74e1={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3d74e1=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x112f62='undefined'!=typeof _0x4fd2bc['identifier']?_0x4fd2bc['identifier']:'undefined'!=typeof _0x4fd2bc['pointerId']?_0x4fd2bc['pointerId']:0x1,_0x46db58=0x0;
_0x46db58<this['touches']['length'];
++_0x46db58)if(this['touches'][_0x46db58]['identifier']==_0x112f62){
var _0x1e4909=(_0x4fd2bc['clientY']-_0x3d74e1['top'])/_0x43226a;
this['touches'][_0x46db58]['x']=(_0x4fd2bc['clientX']-_0x3d74e1['left'])/_0xe89f7e,this['touches'][_0x46db58]['y']=_0x1e4909;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x19d2b3){

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x5a5f7f,_0x2ca1fc){
null===this['get'](_0x5a5f7f)&&this['set'](_0x5a5f7f,_0x2ca1fc);

},'set':function(_0x444dcc,_0x1ff946){
this['tempData'][_0x444dcc]=JSON['stringify'](_0x1ff946);

},'setHighest':function(_0x4aaa52,_0x171dff){
_0x171dff>this['getFloat'](_0x4aaa52)&&this['set'](_0x4aaa52,_0x171dff);

},'get':function(_0xe3f1c3){
return'undefined'==typeof this['tempData'][_0xe3f1c3]?null:JSON['parse'](this['tempData'][_0xe3f1c3]);

},'getInt':function(_0x3ac9bc){
return~~this['get'](_0x3ac9bc);

},'getFloat':function(_0x3e5bd5){
return parseFloat(this['get'](_0x3e5bd5));

},'getBool':function(_0xff4564){
return!!this['get'](_0xff4564);

},'isSet':function(_0x595c67){
return null!==this['get'](_0x595c67);

},'remove':function(_0x232936){
delete this['tempData'][_0x232936];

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

}catch(_0x32a42a){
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

},'press':function(_0x48329c){
return ig['input']['pressed'](_0x48329c)||this['gamepad']&&this['gamepad']['press'](_0x48329c)?!0x0:!0x1;

},'held':function(_0x106610){
return ig['input']['state'](_0x106610)||this['gamepad']&&this['gamepad']['state'](_0x106610)?!0x0:!0x1;

},'release':function(_0x414180){
return ig['input']['released'](_0x414180)||this['gamepad']&&this['gamepad']['released'](_0x414180)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x4c2d8f,_0x334e84,_0x411221,_0x531660,_0x29f3b8){
return _0x4c2d8f['x']>_0x334e84+_0x531660||_0x4c2d8f['x']<_0x334e84||_0x4c2d8f['y']>_0x411221+_0x29f3b8||_0x4c2d8f['y']<_0x411221?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x538798){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0xa86c82){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0xa86c82);

},'storageGet':function(_0x216c3b){
return!this['localStorageSupport']?null:this['storage']['get'](_0x216c3b);

},'storageSet':function(_0x509512,_0x2131d0){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x509512,_0x2131d0);

},'assert':function(_0xbb7395,_0x4284cc,_0x309060){
if(_0x4284cc!==_0x309060)throw'actualValue:'+_0x4284cc+'\x20not\x20equal\x20to\x20testValue:'+_0x309060+'\x20at\x20'+_0xbb7395;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.storage-manager')['requires']('impact.game','plugins.io.io-manager')['defines'](function(){
ig['Game']['prototype']['name']='MJS-Penguin-Hop',ig['Game']['prototype']['version']='1.0.0',ig['Game']['prototype']['sessionData']={

},ig['Game']['prototype']['initData']=function(){
return this['sessionData']={
'sound':0x1,'music':0x1,'score':0x0,'highScore':0x0,'currentCharacter':null,'activeCharacters':[0x0],'tutorial':!0x0,'coin':0x0,'clickToMove':!0x1
};

},ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

},ig['Game']['prototype']['loadAll']=function(){
var _0x2a4c96=this['storage']['get'](this['storageName']);
if(null===_0x2a4c96||'undefined'===typeof _0x2a4c96)_0x2a4c96=this['initData']();
for(var _0x39e3d4 in _0x2a4c96)this['sessionData'][_0x39e3d4]=_0x2a4c96[_0x39e3d4];
this['storage']['set'](this['storageName'],_0x2a4c96);

},ig['Game']['prototype']['saveAll']=function(){
var _0x39a1f8=this['storage']['get'](this['storageName']),_0x4a555a;
for(_0x4a555a in _0x39a1f8)_0x39a1f8[_0x4a555a]=this['sessionData'][_0x4a555a];
this['storage']['set'](this['storageName'],_0x39a1f8);

},ig['Game']['prototype']['load']=function(_0x5e06b9){
return this['storage']['get'](this['storageName'])[_0x5e06b9];

},ig['Game']['prototype']['save']=function(_0x411465,_0x2502b7){
var _0x34d930=this['storage']['get'](this['storageName']);
_0x34d930[_0x411465]=_0x2502b7,this['storage']['set'](this['storageName'],_0x34d930);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bg':new ig['Image']('media/graphics/sprites/background/landscape.png'),'sizeBg':{
'x':0xb40,'y':0x3c0
},'splashDesktop':new ig['Image']('media/graphics/sprites/title/title.png'),'splashMobile':new ig['Image']('media/graphics/sprites/title/title.png'),'loadingBar':new ig['Image']('media/graphics/sprites/loading/loading-bar.png'),'loadingFill':new ig['Image']('media/graphics/sprites/loading/loading-fill.png'),'loadingBarSize':{
'x':0x158,'y':0x48
},'loadingImageSize':{
'x':0x158,'y':0x48
},'init':function(_0xdcf6,_0x13b24f){
this['parent'](_0xdcf6,_0x13b24f),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent'](),this['_drawStatus']=0x1,this['draw'](),_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0x1a2218){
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
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x16772f){
console['log'](_0x16772f);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x1a2218&&_0x1a2218();

});

}
},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'],this['animWidth']=this['customAnim']['width'],this['customAnim']=new ig['Animation'](this['customAnim'],0.025,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]);

},'animate':function(){
ig['Timer']['step'](),this['customAnim']['update']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0xf,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x26d33e=ig['system']['scale'];
ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
var _0x2386a5=0x1;
ig['system']['width']<ig['system']['height']&&(_0x2386a5=ig['system']['height']/this['bg']['height']),ig['responsive']['drawScaledImage'](this['bg'],ig['system']['width']/0x2,ig['system']['height']/0x2,_0x2386a5,_0x2386a5,0.5,0.5),this['splashDesktop']['draw'](ig['system']['width']/0x2-this['splashDesktop']['width']/0x2,ig['system']['height']/0x2-0x12c),this['loadingBar']['draw'](ig['system']['width']/0x2-this['loadingBar']['width']/0x2,0.7*ig['system']['height'],0x0,0x0,this['loadingBar']['width']*_0x26d33e,this['loadingBar']['height']*_0x26d33e),this['loadingFill']['draw'](ig['system']['width']/0x2-this['loadingFill']['width']/0x2,0.7*ig['system']['height'],0x0,0x0,this['loadingFill']['width']*_0x26d33e*this['_drawStatus']+0x1e,this['loadingFill']['height']*_0x26d33e),this['drawVersion']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x585757=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x585757['save'](),_0x585757['textBaseline']='bottom',_0x585757['textAlign']='left',_0x585757['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x585757['fillStyle']=fillStyle||'#ffffff',_0x585757['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x585757['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x1ee361){
for(var _0x2a7607=0x0;
_0x2a7607<this['length'];
++_0x2a7607)if(this[_0x2a7607]===_0x1ee361)return _0x2a7607;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x68e8bf=[],_0x175a92=0x0;
_0x175a92<this['tweens']['length'];
_0x175a92++)this['tweens'][_0x175a92]['update'](),this['tweens'][_0x175a92]['complete']||_0x68e8bf['push'](this['tweens'][_0x175a92]);
this['tweens']=_0x68e8bf;

}
},ig['Entity']['prototype']['tween']=function(_0x37acc2,_0x242570,_0xd8a92d){
return _0x37acc2=new ig['Tween'](this,_0x37acc2,_0x242570,_0xd8a92d),this['tweens']['push'](_0x37acc2),_0x37acc2;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x3094f7=0x0;
_0x3094f7<this['tweens']['length'];
_0x3094f7++)this['tweens'][_0x3094f7]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x23852b=0x0;
_0x23852b<this['tweens']['length'];
_0x23852b++)this['tweens'][_0x23852b]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0xd862cc){
for(var _0x426b57=0x0;
_0x426b57<this['tweens']['length'];
_0x426b57++)this['tweens'][_0x426b57]['stop'](_0xd862cc);

},ig['Tween']=function(_0x5e0a74,_0x4e4368,_0x3026b7,_0x17e1cb){
var _0x245c28={

},_0x49dbb7={

},_0x1a3fcf={

},_0x10e4cb=0x0,_0x1fe8d1=!0x1,_0x4f72e9=!0x1,_0x55eb4b=!0x1;
this['duration']=_0x3026b7,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=this['onUpdate']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x17e1cb),this['loopNum']=this['loopCount'],this['chain']=function(_0xe33a05){
_0x55eb4b=_0xe33a05;

},this['initEnd']=function(_0x1b1445,_0x2a5faf,_0x4332d6){
if('object'!==typeof _0x2a5faf[_0x1b1445])_0x4332d6[_0x1b1445]=_0x2a5faf[_0x1b1445];
else{
for(subprop in _0x2a5faf[_0x1b1445])_0x4332d6[_0x1b1445]||(_0x4332d6[_0x1b1445]={

}),this['initEnd'](subprop,_0x2a5faf[_0x1b1445],_0x4332d6[_0x1b1445]);

}
},this['initStart']=function(_0xf1aead,_0x20895d,_0x2ce259,_0x3dd1e9){
if('object'!==typeof _0x2ce259[_0xf1aead])'undefined'!==typeof _0x20895d[_0xf1aead]&&(_0x3dd1e9[_0xf1aead]=_0x2ce259[_0xf1aead]);
else{
for(subprop in _0x2ce259[_0xf1aead])_0x3dd1e9[_0xf1aead]||(_0x3dd1e9[_0xf1aead]={

}),'undefined'!==typeof _0x20895d[_0xf1aead]&&this['initStart'](subprop,_0x20895d[_0xf1aead],_0x2ce259[_0xf1aead],_0x3dd1e9[_0xf1aead]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x10e4cb=0x0,-0x1==_0x5e0a74['tweens']['indexOf'](this)&&_0x5e0a74['tweens']['push'](this),_0x4f72e9=!0x0,_0x1fe8d1=new ig['Timer']();
for(var _0x4a71ca in _0x4e4368)this['initEnd'](_0x4a71ca,_0x4e4368,_0x49dbb7);
for(_0x4a71ca in _0x49dbb7)this['initStart'](_0x4a71ca,_0x49dbb7,_0x5e0a74,_0x245c28),this['initDelta'](_0x4a71ca,_0x1a3fcf,_0x5e0a74,_0x49dbb7);

},this['initDelta']=function(_0xe47350,_0x375aac,_0x37fcea,_0x3992bd){
if('object'!==typeof _0x3992bd[_0xe47350])_0x375aac[_0xe47350]=_0x3992bd[_0xe47350]-_0x37fcea[_0xe47350];
else{
for(subprop in _0x3992bd[_0xe47350])_0x375aac[_0xe47350]||(_0x375aac[_0xe47350]={

}),this['initDelta'](subprop,_0x375aac[_0xe47350],_0x37fcea[_0xe47350],_0x3992bd[_0xe47350]);

}
},this['propUpdate']=function(_0x15f4ff,_0x4a6af6,_0x587f8f,_0x14a41a,_0x2c517b){
if('object'!==typeof _0x587f8f[_0x15f4ff])_0x4a6af6[_0x15f4ff]='undefined'!=typeof _0x587f8f[_0x15f4ff]?_0x587f8f[_0x15f4ff]+_0x14a41a[_0x15f4ff]*_0x2c517b:_0x4a6af6[_0x15f4ff];
else{
for(subprop in _0x587f8f[_0x15f4ff])this['propUpdate'](subprop,_0x4a6af6[_0x15f4ff],_0x587f8f[_0x15f4ff],_0x14a41a[_0x15f4ff],_0x2c517b);

}
},this['propSet']=function(_0x20080a,_0x468746,_0x1c2e2f){
if('object'!==typeof _0x468746[_0x20080a])_0x1c2e2f[_0x20080a]=_0x468746[_0x20080a];
else{
for(subprop in _0x468746[_0x20080a])_0x1c2e2f[_0x20080a]||(_0x1c2e2f[_0x20080a]={

}),this['propSet'](subprop,_0x468746[_0x20080a],_0x1c2e2f[_0x20080a]);

}
},this['update']=function(){
if(!_0x4f72e9)return!0x1;
if(this['delay']){
if(_0x1fe8d1['delta']()<this['delay'])return;
this['delay']=0x0,_0x1fe8d1['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x38c139=(_0x1fe8d1['delta']()+_0x10e4cb)/this['duration'],_0x38c139=0x1<_0x38c139?0x1:_0x38c139,_0x5d6728=this['easing'](_0x38c139);
for(property in _0x1a3fcf)this['propUpdate'](property,_0x5e0a74,_0x245c28,_0x1a3fcf,_0x5d6728);
if(this['onUpdate'])this['onUpdate']();
if(0x1<=_0x38c139){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x55eb4b&&_0x55eb4b['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x245c28)this['propSet'](property,_0x245c28,_0x5e0a74);
_0x10e4cb=0x0,_0x1fe8d1['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x38c139={

},_0x5d6728={

},ig['merge'](_0x38c139,_0x49dbb7),ig['merge'](_0x5d6728,_0x245c28),ig['merge'](_0x245c28,_0x38c139),ig['merge'](_0x49dbb7,_0x5d6728);
for(property in _0x49dbb7)this['initDelta'](property,_0x1a3fcf,_0x5e0a74,_0x49dbb7);
_0x10e4cb=0x0,_0x1fe8d1['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x1fe8d1&&_0x1fe8d1['delta']&&(_0x10e4cb+=_0x1fe8d1['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x1fe8d1&&_0x1fe8d1['reset']&&_0x1fe8d1['reset']();

},this['stop']=function(_0x142c4f){
_0x142c4f&&(this['loop']=this['complete']=this['paused']=!0x1,_0x10e4cb+=_0x3026b7,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0xd9d92e){
return _0xd9d92e;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x16c811){
return _0x16c811*_0x16c811;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x1933ed){
return-_0x1933ed*(_0x1933ed-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x1b61af){
return 0x1>(_0x1b61af*=0x2)?0.5*_0x1b61af*_0x1b61af:-0.5*(--_0x1b61af*(_0x1b61af-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x5613ed){
return _0x5613ed*_0x5613ed*_0x5613ed;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x9997ae){
return--_0x9997ae*_0x9997ae*_0x9997ae+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x517472){
return 0x1>(_0x517472*=0x2)?0.5*_0x517472*_0x517472*_0x517472:0.5*((_0x517472-=0x2)*_0x517472*_0x517472+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x10e43c){
return _0x10e43c*_0x10e43c*_0x10e43c*_0x10e43c;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x594890){
return-(--_0x594890*_0x594890*_0x594890*_0x594890-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x3cc96e){
return 0x1>(_0x3cc96e*=0x2)?0.5*_0x3cc96e*_0x3cc96e*_0x3cc96e*_0x3cc96e:-0.5*((_0x3cc96e-=0x2)*_0x3cc96e*_0x3cc96e*_0x3cc96e-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x493d44){
return _0x493d44*_0x493d44*_0x493d44*_0x493d44*_0x493d44;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x3245d6){
return(_0x3245d6-=0x1)*_0x3245d6*_0x3245d6*_0x3245d6*_0x3245d6+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x2d084b){
return 0x1>(_0x2d084b*=0x2)?0.5*_0x2d084b*_0x2d084b*_0x2d084b*_0x2d084b*_0x2d084b:0.5*((_0x2d084b-=0x2)*_0x2d084b*_0x2d084b*_0x2d084b*_0x2d084b+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x232564){
return-Math['cos'](_0x232564*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x1f3c99){
return Math['sin'](_0x1f3c99*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x50b407){
return-0.5*(Math['cos'](Math['PI']*_0x50b407)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0xc59ec5){
return 0x0==_0xc59ec5?0x0:Math['pow'](0x2,0xa*(_0xc59ec5-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x144802){
return 0x1==_0x144802?0x1:-Math['pow'](0x2,-0xa*_0x144802)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x7723ba){
return 0x0==_0x7723ba?0x0:0x1==_0x7723ba?0x1:0x1>(_0x7723ba*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x7723ba-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x7723ba-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x3e68f5){
return-(Math['sqrt'](0x1-_0x3e68f5*_0x3e68f5)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x39387f){
return Math['sqrt'](0x1- --_0x39387f*_0x39387f);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0xa4520a){
return 0x1>(_0xa4520a/=0.5)?-0.5*(Math['sqrt'](0x1-_0xa4520a*_0xa4520a)-0x1):0.5*(Math['sqrt'](0x1-(_0xa4520a-=0x2)*_0xa4520a)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x362bc3){
var _0x2e807c,_0x57efef=0.1,_0xbf6149=0.4;
if(0x0==_0x362bc3)return 0x0;
if(0x1==_0x362bc3)return 0x1;
return _0xbf6149||(_0xbf6149=0.3),!_0x57efef||0x1>_0x57efef?(_0x57efef=0x1,_0x2e807c=_0xbf6149/0x4):_0x2e807c=_0xbf6149/(0x2*Math['PI'])*Math['asin'](0x1/_0x57efef),-(_0x57efef*Math['pow'](0x2,0xa*(_0x362bc3-=0x1))*Math['sin'](0x2*(_0x362bc3-_0x2e807c)*Math['PI']/_0xbf6149));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x416e45){
var _0xf159fe,_0x44de70=0.1,_0x3f2d57=0.4;
if(0x0==_0x416e45)return 0x0;
if(0x1==_0x416e45)return 0x1;
return _0x3f2d57||(_0x3f2d57=0.3),!_0x44de70||0x1>_0x44de70?(_0x44de70=0x1,_0xf159fe=_0x3f2d57/0x4):_0xf159fe=_0x3f2d57/(0x2*Math['PI'])*Math['asin'](0x1/_0x44de70),_0x44de70*Math['pow'](0x2,-0xa*_0x416e45)*Math['sin'](0x2*(_0x416e45-_0xf159fe)*Math['PI']/_0x3f2d57)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x56a4c4){
var _0x1469d6,_0x2d4ecf=0.1,_0x5fa1cb=0.4;
if(0x0==_0x56a4c4)return 0x0;
if(0x1==_0x56a4c4)return 0x1;
return _0x5fa1cb||(_0x5fa1cb=0.3),!_0x2d4ecf||0x1>_0x2d4ecf?(_0x2d4ecf=0x1,_0x1469d6=_0x5fa1cb/0x4):_0x1469d6=_0x5fa1cb/(0x2*Math['PI'])*Math['asin'](0x1/_0x2d4ecf),0x1>(_0x56a4c4*=0x2)?-0.5*_0x2d4ecf*Math['pow'](0x2,0xa*(_0x56a4c4-=0x1))*Math['sin'](0x2*(_0x56a4c4-_0x1469d6)*Math['PI']/_0x5fa1cb):0.5*_0x2d4ecf*Math['pow'](0x2,-0xa*(_0x56a4c4-=0x1))*Math['sin'](0x2*(_0x56a4c4-_0x1469d6)*Math['PI']/_0x5fa1cb)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x137adb){
return _0x137adb*_0x137adb*(2.70158*_0x137adb-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x4a5770){
return(_0x4a5770-=0x1)*_0x4a5770*(2.70158*_0x4a5770+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x1c8a24){
return 0x1>(_0x1c8a24*=0x2)?0.5*_0x1c8a24*_0x1c8a24*(3.5949095*_0x1c8a24-2.5949095):0.5*((_0x1c8a24-=0x2)*_0x1c8a24*(3.5949095*_0x1c8a24+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0xd255aa){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0xd255aa);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x179125){
return(_0x179125/=0x1)<0x1/2.75?7.5625*_0x179125*_0x179125:_0x179125<0x2/2.75?7.5625*(_0x179125-=1.5/2.75)*_0x179125+0.75:_0x179125<2.5/2.75?7.5625*(_0x179125-=2.25/2.75)*_0x179125+0.9375:7.5625*(_0x179125-=2.625/2.75)*_0x179125+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x195e81){
return 0.5>_0x195e81?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x195e81):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x195e81-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x48b539,_0x4b024f){
var _0x10d4bc=_0x48b539['length']-0x1,_0x6876fc=_0x10d4bc*_0x4b024f,_0xf6b1a5=Math['floor'](_0x6876fc),_0xcdc19f=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x4b024f?_0xcdc19f(_0x48b539[0x0],_0x48b539[0x1],_0x6876fc):0x1<_0x4b024f?_0xcdc19f(_0x48b539[_0x10d4bc],_0x48b539[_0x10d4bc-0x1],_0x10d4bc-_0x6876fc):_0xcdc19f(_0x48b539[_0xf6b1a5],_0x48b539[_0xf6b1a5+0x1>_0x10d4bc?_0x10d4bc:_0xf6b1a5+0x1],_0x6876fc-_0xf6b1a5);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x168d8e){
this['standing']=!0x1,_0x168d8e['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x168d8e['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x168d8e['collision']['slope']){
var _0x10a0da=_0x168d8e['collision']['slope'];
if(0x0<this['bounciness']){
var _0x155125=this['vel']['x']*_0x10a0da['nx']+this['vel']['y']*_0x10a0da['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x10a0da['nx']*_0x155125)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x10a0da['ny']*_0x155125)*this['bounciness'];

}else _0x155125=(this['vel']['x']*_0x10a0da['x']+this['vel']['y']*_0x10a0da['y'])/(_0x10a0da['x']*_0x10a0da['x']+_0x10a0da['y']*_0x10a0da['y']),this['vel']['x']=_0x10a0da['x']*_0x155125,this['vel']['y']=_0x10a0da['y']*_0x155125,_0x10a0da=Math['atan2'](_0x10a0da['x'],_0x10a0da['y']),_0x10a0da>this['slopeStanding']['min']&&_0x10a0da<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x168d8e['pos']['x'],this['pos']['y']=_0x168d8e['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x289d67){
for(var _0xbdb5ea=0x0;
_0xbdb5ea<this['length'];
++_0xbdb5ea)if(this[_0xbdb5ea]===_0x289d67)return _0xbdb5ea;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x46ffb2){
this['_tweens']['push'](_0x46ffb2);

},'remove':function(_0x41de04){
_0x41de04=this['_tweens']['indexOf'](_0x41de04),-0x1!==_0x41de04&&this['_tweens']['splice'](_0x41de04,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x5f74e6=0x0,_0x4efb5e=null;
_0x5f74e6<this['_tweens']['length'];
)_0x4efb5e=this['_tweens'][_0x5f74e6],_0x4efb5e['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x4efb5e),_0x4efb5e['pause']()),_0x5f74e6++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x2a0731=0x0;
_0x2a0731<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x2a0731]['resume'](),_0x2a0731++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x36f885,_0x2956d1){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x3dca7c=0x0;
for(_0x36f885=void 0x0!==_0x36f885?_0x36f885:ig['game']['tweens']['now']();
_0x3dca7c<this['_tweens']['length'];
)this['_tweens'][_0x3dca7c]['update'](_0x36f885)||_0x2956d1?_0x3dca7c++:this['_tweens']['splice'](_0x3dca7c,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x3095b9){
this['_object']=_0x3095b9;

},'to':function(_0x75743f,_0x1f5b60){
return this['_valuesEnd']=_0x75743f,void 0x0!==_0x1f5b60&&(this['_duration']=_0x1f5b60),this;

},'start':function(_0x51f44c){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x51f44c?_0x51f44c:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x35a26d in this['_valuesEnd']){
if(this['_valuesEnd'][_0x35a26d]instanceof Array){
if(0x0===this['_valuesEnd'][_0x35a26d]['length'])continue;
this['_valuesEnd'][_0x35a26d]=[this['_object'][_0x35a26d]]['concat'](this['_valuesEnd'][_0x35a26d]);

}void 0x0!==this['_object'][_0x35a26d]&&(this['_valuesStart'][_0x35a26d]=this['_object'][_0x35a26d],!0x1===this['_valuesStart'][_0x35a26d]instanceof Array&&(this['_valuesStart'][_0x35a26d]*=0x1),this['_valuesStartRepeat'][_0x35a26d]=this['_valuesStart'][_0x35a26d]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0xdd0bbe=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0xdd0bbe,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x4d428c=0x0,_0x59ebfa=this['_chainedTweens']['length'];
_0x4d428c<_0x59ebfa;
_0x4d428c++)this['_chainedTweens'][_0x4d428c]['stop']();

},'delay':function(_0x2081d3){
return this['_delayTime']=_0x2081d3,this;

},'repeat':function(_0x2f18f0){
return this['_repeat']=_0x2f18f0,this;

},'repeatDelay':function(_0x32536f){
return this['_repeatDelayTime']=_0x32536f,this;

},'yoyo':function(_0x2b1928){
return this['_yoyo']=_0x2b1928,this;

},'easing':function(_0x4e0829){
return this['_easingFunction']=_0x4e0829,this;

},'interpolation':function(_0x1c14e2){
return this['_interpolationFunction']=_0x1c14e2,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x154fa7){
return this['_onStartCallback']=_0x154fa7,this;

},'onUpdate':function(_0x1011ee){
return this['_onUpdateCallback']=_0x1011ee,this;

},'onComplete':function(_0x3e64eb){
return this['_onCompleteCallback']=_0x3e64eb,this;

},'onStop':function(_0x5666c3){
return this['_onStopCallback']=_0x5666c3,this;

},'onPause':function(_0x148c7d){
return this['_onPauseCallback']=_0x148c7d,this;

},'onResume':function(_0x55af76){
return this['_onResumeCallback']=_0x55af76,this;

},'update':function(_0x41acbc){
var _0x1c1eda,_0x16ec78,_0x2d7d44;
if(_0x41acbc<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x16ec78=(_0x41acbc-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x16ec78=0x1<_0x16ec78?0x1:_0x16ec78,_0x2d7d44=this['_easingFunction'](_0x16ec78);
for(_0x1c1eda in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x1c1eda]){
var _0x4767c2=this['_valuesStart'][_0x1c1eda]||0x0,_0x31c6b5=this['_valuesEnd'][_0x1c1eda];
_0x31c6b5 instanceof Array?this['_object'][_0x1c1eda]=this['_interpolationFunction'](_0x31c6b5,_0x2d7d44):('string'===typeof _0x31c6b5&&(_0x31c6b5='+'===_0x31c6b5['charAt'](0x0)||'-'===_0x31c6b5['charAt'](0x0)?_0x4767c2+parseFloat(_0x31c6b5):parseFloat(_0x31c6b5)),'number'===typeof _0x31c6b5&&(this['_object'][_0x1c1eda]=_0x4767c2+(_0x31c6b5-_0x4767c2)*_0x2d7d44));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x2d7d44);
if(0x1===_0x16ec78){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x1c1eda in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x1c1eda]&&(this['_valuesStartRepeat'][_0x1c1eda]=_valuesStartRepeat[_0x1c1eda]+parseFloat(_valuesEnd[_0x1c1eda])),this['_yoyo']&&(_0x16ec78=this['_valuesStartRepeat'][_0x1c1eda],this['_valuesStartRepeat'][_0x1c1eda]=this['_valuesEnd'][_0x1c1eda],this['_valuesEnd'][_0x1c1eda]=_0x16ec78),this['_valuesStart'][_0x1c1eda]=this['_valuesStartRepeat'][_0x1c1eda];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x41acbc+this['_repeatDelayTime']:_0x41acbc+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x41acbc=0x0;
for(_0x1c1eda=this['_chainedTweens']['length'];
_0x41acbc<_0x1c1eda;
_0x41acbc++)this['_chainedTweens'][_0x41acbc]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x12a4ed=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x35fac8,_0x5586b3){
var _0x33d42e=_0x35fac8['length']-0x1,_0x3e25f6=_0x33d42e*_0x5586b3,_0x199b06=Math['floor'](_0x3e25f6),_0x3fa386=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x5586b3?_0x3fa386(_0x35fac8[0x0],_0x35fac8[0x1],_0x3e25f6):0x1<_0x5586b3?_0x3fa386(_0x35fac8[_0x33d42e],_0x35fac8[_0x33d42e-0x1],_0x33d42e-_0x3e25f6):_0x3fa386(_0x35fac8[_0x199b06],_0x35fac8[_0x199b06+0x1>_0x33d42e?_0x33d42e:_0x199b06+0x1],_0x3e25f6-_0x199b06);

},'Bezier':function(_0x1cf5d6,_0x2602ab){
for(var _0x5c6596=0x0,_0x318ea1=_0x1cf5d6['length']-0x1,_0x4a830b=Math['pow'],_0x2319d2=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x301946=0x0;
_0x301946<=_0x318ea1;
_0x301946++)_0x5c6596+=_0x4a830b(0x1-_0x2602ab,_0x318ea1-_0x301946)*_0x4a830b(_0x2602ab,_0x301946)*_0x1cf5d6[_0x301946]*_0x2319d2(_0x318ea1,_0x301946);
return _0x5c6596;

},'CatmullRom':function(_0x5a4123,_0x6806d9){
var _0x59f820=_0x5a4123['length']-0x1,_0x13edef=_0x59f820*_0x6806d9,_0x2d26b4=Math['floor'](_0x13edef),_0x2f0d0d=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x5a4123[0x0]===_0x5a4123[_0x59f820]?(0x0>_0x6806d9&&(_0x2d26b4=Math['floor'](_0x13edef=_0x59f820*(0x1+_0x6806d9))),_0x2f0d0d(_0x5a4123[(_0x2d26b4-0x1+_0x59f820)%_0x59f820],_0x5a4123[_0x2d26b4],_0x5a4123[(_0x2d26b4+0x1)%_0x59f820],_0x5a4123[(_0x2d26b4+0x2)%_0x59f820],_0x13edef-_0x2d26b4)):0x0>_0x6806d9?_0x5a4123[0x0]-(_0x2f0d0d(_0x5a4123[0x0],_0x5a4123[0x0],_0x5a4123[0x1],_0x5a4123[0x1],-_0x13edef)-_0x5a4123[0x0]):0x1<_0x6806d9?_0x5a4123[_0x59f820]-(_0x2f0d0d(_0x5a4123[_0x59f820],_0x5a4123[_0x59f820],_0x5a4123[_0x59f820-0x1],_0x5a4123[_0x59f820-0x1],_0x13edef-_0x59f820)-_0x5a4123[_0x59f820]):_0x2f0d0d(_0x5a4123[_0x2d26b4?_0x2d26b4-0x1:0x0],_0x5a4123[_0x2d26b4],_0x5a4123[_0x59f820<_0x2d26b4+0x1?_0x59f820:_0x2d26b4+0x1],_0x5a4123[_0x59f820<_0x2d26b4+0x2?_0x59f820:_0x2d26b4+0x2],_0x13edef-_0x2d26b4);

},'Utils':{
'Linear':function(_0x41f5e9,_0x1dcc2c,_0x3fd9f3){
return(_0x1dcc2c-_0x41f5e9)*_0x3fd9f3+_0x41f5e9;

},'Bernstein':function(_0x3a19dd,_0x4570b7){
var _0x37c721=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x37c721(_0x3a19dd)/_0x37c721(_0x4570b7)/_0x37c721(_0x3a19dd-_0x4570b7);

},'Factorial':function(_0x5df9ca){
var _0x2edd00=0x1;
if(_0x12a4ed[_0x5df9ca])return _0x12a4ed[_0x5df9ca];
for(var _0x6dd71f=_0x5df9ca;
0x1<_0x6dd71f;
_0x6dd71f--)_0x2edd00*=_0x6dd71f;
return _0x12a4ed[_0x5df9ca]=_0x2edd00;

},'CatmullRom':function(_0x37f20d,_0x4dfe70,_0x21c638,_0x2026fd,_0x434865){
_0x37f20d=0.5*(_0x21c638-_0x37f20d),_0x2026fd=0.5*(_0x2026fd-_0x4dfe70);
var _0x567db3=_0x434865*_0x434865;
return(0x2*_0x4dfe70-0x2*_0x21c638+_0x37f20d+_0x2026fd)*_0x434865*_0x567db3+(-0x3*_0x4dfe70+0x3*_0x21c638-0x2*_0x37f20d-_0x2026fd)*_0x567db3+_0x37f20d*_0x434865+_0x4dfe70;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x39a5a9=getQueryVariable('webview');
if(_0x39a5a9)switch(_0x39a5a9){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x39a5a9=getQueryVariable('debug'))switch(_0x39a5a9){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x3782fc,_0x45c6d9){
this['game']=_0x3782fc,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x45c6d9);

},'loadLevel':function(_0x317d13){
for(var _0x16176e in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0xd4a02f=ig['domHandler']['getElementById']('#'+_0x16176e);
ig['domHandler']['hide'](_0xd4a02f);

}return this['currentLevel']=_0x317d13,this['game']['loadLevel'](this['levels'][_0x317d13]),!0x0;

},'loadLevelWithoutEntities':function(_0x417140){
return this['currentLevel']=_0x417140,this['game']['loadLevelWithoutEntities'](this['levels'][_0x417140]),!0x0;

},'append':function(_0x1ccce4){
return newLevels=[],'object'===typeof _0x1ccce4?(_0x1ccce4['constructor']===[]['constructor']?newLevels=_0x1ccce4:newLevels[0x0]=_0x1ccce4,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x1d7b29){
var _0x480750=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x1d7b29&&(_0x480750=i);
return 0x0<=_0x480750?this['loadLevel'](_0x480750):!0x1;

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

},'isSet':function(_0x2c7071){
return null!==this['get'](_0x2c7071);

},'initUnset':function(_0x3c81a8,_0x2406cb){
null===this['get'](_0x3c81a8)&&this['set'](_0x3c81a8,_0x2406cb);

},'get':function(_0xbf17ef){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0xbf17ef));

}catch(_0x5a963a){
return window['localStorage']['getItem'](_0xbf17ef);

}
},'getInt':function(_0x140231){
return~~this['get'](_0x140231);

},'getFloat':function(_0x33a1be){
return parseFloat(this['get'](_0x33a1be));

},'getBool':function(_0x5db5ea){
return!!this['get'](_0x5db5ea);

},'key':function(_0x56efd7){
return this['isCapable']()?window['localStorage']['key'](_0x56efd7):null;

},'set':function(_0x866d14,_0x21478d){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x866d14,JSON['stringify'](_0x21478d));

}catch(_0x1c8476){
console['log'](_0x1c8476);

}
},'setHighest':function(_0x32ec70,_0x1927d3){
_0x1927d3>this['getFloat'](_0x32ec70)&&this['set'](_0x32ec70,_0x1927d3);

},'remove':function(_0x890daa){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x890daa);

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

}catch(_0x308564){

}
},'requestFullscreen':function(){
var _0x1fdc2e=document['documentElement'];
_0x1fdc2e['requestFullscreen']?_0x1fdc2e['requestFullscreen']():_0x1fdc2e['webkitRequestFullscreen']?_0x1fdc2e['webkitRequestFullscreen']():_0x1fdc2e['mozRequestFullScreen']?_0x1fdc2e['mozRequestFullScreen']():_0x1fdc2e['msRequestFullscreen']?_0x1fdc2e['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x3d6785){
var _0x58bb56=ig['Fullscreen']['divs'],_0x1ad041;
for(_0x1ad041 in _0x58bb56)_0x58bb56=ig['domHandler']['getElementById']('#'+_0x1ad041),ig['domHandler']['hide'](_0x58bb56);
return this['parent'](_0x3d6785);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x182de7=ig['Fullscreen']['divs'],_0x3dedd2;
for(_0x3dedd2 in _0x182de7){
var _0x2a8fb3=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x52dc77=ig['domHandler']['getElementById']('#'+_0x3dedd2),_0x5349ab=_0x182de7[_0x3dedd2]['entity_pos_x'],_0x49bd21=_0x182de7[_0x3dedd2]['entity_pos_y'],_0x92adae=_0x182de7[_0x3dedd2]['width'],_0x51e7c4=_0x182de7[_0x3dedd2]['height'],_0xe5f1cb=ig['domHandler']['getElementById']('#canvas'),_0x17bc49=ig['domHandler']['getOffsets'](_0xe5f1cb);
ig['ua']['mobile']?(_0xe5f1cb=_0x17bc49['left'],_0x17bc49=_0x17bc49['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x5349ab=Math['floor'](_0xe5f1cb+_0x5349ab*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x49bd21=Math['floor'](_0x17bc49+_0x49bd21*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x92adae=Math['floor'](_0x92adae*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x51e7c4=Math['floor'](_0x51e7c4*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x5349ab=Math['floor'](_0x5349ab*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x49bd21=Math['floor'](_0x49bd21*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x92adae=Math['floor'](_0x92adae*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x51e7c4=Math['floor'](_0x51e7c4*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0xe5f1cb=_0x17bc49['left'],_0x17bc49=_0x17bc49['top'],_0x5349ab=Math['floor'](_0xe5f1cb+_0x5349ab*_0x2a8fb3)+'px',_0x49bd21=Math['floor'](_0x17bc49+_0x49bd21*_0x2a8fb3)+'px',_0x92adae=Math['floor'](_0x92adae*_0x2a8fb3)+'px',_0x51e7c4=Math['floor'](_0x51e7c4*_0x2a8fb3)+'px'),ig['domHandler']['css'](_0x52dc77,{
'float':'left','position':'absolute','left':_0x5349ab,'top':_0x49bd21,'width':_0x92adae,'height':_0x51e7c4,'z-index':0x3
}),_0x182de7[_0x3dedd2]['font-size']&&ig['domHandler']['css'](_0x52dc77,{
'font-size':_0x182de7[_0x3dedd2]['font-size']*_0x2a8fb3+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x4c83a1,_0x259c6a,_0x4fb1d9){
this['parent'](_0x4c83a1,_0x259c6a,_0x4fb1d9),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'show':function(){
var _0x4a753a=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x4a753a&&ig['domHandler']['show'](_0x4a753a);

},'hide':function(){
var _0x506ba3=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x506ba3&&ig['domHandler']['hide'](_0x506ba3);

},'kill':function(){
this['parent']();

},'destroy':function(){
this['parent'](),console['log']('destroy');

},'initSize':function(){
this['size']['x']=this['enterImage']['width'],this['size']['y']=this['enterImage']['height'],this['createClickableLayer'](),this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x2f1914=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x2f1914?(ig['domHandler']['show'](_0x2f1914),ig['domHandler']['attr'](_0x2f1914,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x425ccc,_0x4da8db){
_0x425ccc=this['pos']['x'],_0x4da8db=this['pos']['y'],this['size']['x']=this['enterImage']['width'],this['size']['y']=this['enterImage']['height'],this['isReady']&&!(this['prevPos']['x']===_0x425ccc&&this['prevPos']['y']===_0x4da8db)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x425ccc,this['prevPos']['y']=_0x4da8db);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x5bd2ad=this['identifier'],_0x1628e8=this['invisImagePath'],_0x1204c8=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x1204c8,'id',_0x5bd2ad),ig['domHandler']['attr'](_0x1204c8,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x3d5228=ig['domHandler']['create']('a'),_0xfe2a07=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0xfe2a07,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0xfe2a07,'src',_0x1628e8),_0x1628e8=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x28f6f5=ig['domHandler']['getElementById']('#canvas'),_0x28f6f5=ig['domHandler']['getOffsets'](_0x28f6f5),_0x5bd3dd=_0x28f6f5['left'],_0x42231e=_0x28f6f5['top'];
console['log'](_0x28f6f5['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x28f6f5=Math['floor'](_0x5bd3dd+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x42231e=Math['floor'](_0x42231e+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x5bd3dd=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1628e8=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x28f6f5=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x42231e=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x5bd3dd=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1628e8=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x28f6f5=ig['domHandler']['getElementById']('#canvas'),_0x28f6f5=ig['domHandler']['getOffsets'](_0x28f6f5),_0x5bd3dd=_0x28f6f5['left'],_0x42231e=_0x28f6f5['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x28f6f5=Math['floor'](_0x5bd3dd+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x42231e=Math['floor'](_0x42231e+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x5bd3dd=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1628e8=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x28f6f5=Math['floor'](_0x5bd3dd+this['pos']['x']*_0x1628e8)+'px',_0x42231e=Math['floor'](_0x42231e+this['pos']['y']*_0x1628e8)+'px',_0x5bd3dd=Math['floor'](this['size']['x']*_0x1628e8)+'px',_0x1628e8=Math['floor'](this['size']['y']*_0x1628e8)+'px');
ig['domHandler']['css'](_0x1204c8,{
'float':'left','position':'absolute','left':_0x28f6f5,'top':_0x42231e,'width':_0x5bd3dd,'height':_0x1628e8,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x1204c8,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x3d5228,_0xfe2a07),ig['domHandler']['appendChild'](_0x1204c8,_0x3d5228),ig['domHandler']['appendToBody'](_0x1204c8),ig['Fullscreen']['divs'][_0x5bd2ad]={

},ig['Fullscreen']['divs'][_0x5bd2ad]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x5bd2ad]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x5bd2ad]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x5bd2ad]['entity_pos_y']=this['pos']['y'];

},'updateLayerPosition':function(_0x24feb7,_0x56554b){
var _0x132dfe='#'+this['identifier'],_0x976cf3=ig['domHandler']['getElementById']('#canvas'),_0x423a32=ig['domHandler']['getOffsets'](_0x976cf3),_0x976cf3=_0x423a32['left'],_0x423a32=_0x423a32['top'];
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x976cf3=Math['floor'](_0x976cf3+_0x24feb7*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x423a32=Math['floor'](_0x423a32+_0x56554b*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x976cf3=Math['floor'](_0x24feb7*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x423a32=Math['floor'](_0x56554b*ig['sizeHandler']['sizeRatio']['y'])+'px'),$(_0x132dfe)['css']({
'left':_0x976cf3,'top':_0x423a32
});

}
});

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-image-injector')['requires']('impact.image','impact.animation')['defines'](function(){
ig['Image']['inject']({
'load':function(_0x293a35){
ig['packer']['isImageInAtlas'](this['path'])?(this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],this['loaded']=!0x0,_0x293a35&&_0x293a35(this['path'],!0x0)):this['parent'](_0x293a35);

},'reload':function(){
ig['packer']['isImageInAtlas'](this['path'])||this['parent']();

},'resize':function(_0x59ae92){
ig['packer']['isImageInAtlas'](this['path'])?console['warn']('PACKER\x20PLUGIN\x20WARNING!\x20:\x20image.scale\x20is\x20not\x20supported,\x20\x0aImage\x20path:'+this['path']):this['parent'](_0x59ae92);

},'draw':function(_0x5bb0b4,_0x4a0027,_0x171aba,_0x46d65a,_0x238554,_0x5ecab6){
ig['packer']['isImageInAtlas'](this['path'])?this['atlasImage']?(_0x238554=_0x238554?_0x238554:this['width'],_0x5ecab6=_0x5ecab6?_0x5ecab6:this['height'],ig['system']['context']['drawImage'](this['atlasImage'],(_0x171aba?_0x171aba:0x0)+this['frameData']['frame']['x'],(_0x46d65a?_0x46d65a:0x0)+this['frameData']['frame']['y'],_0x238554,_0x5ecab6,ig['system']['getDrawPos'](_0x5bb0b4),ig['system']['getDrawPos'](_0x4a0027),_0x238554,_0x5ecab6),ig['Image']['drawCount']++):(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h']):this['parent'](_0x5bb0b4,_0x4a0027,_0x171aba,_0x46d65a,_0x238554,_0x5ecab6);

},'drawTile':function(_0x5e3c8a,_0x5a550f,_0x25b519,_0x3e62c0,_0x2c4750,_0x40bd35,_0x153546){
if(ig['packer']['isImageInAtlas'](this['path'])){
if(this['atlasImage']){
_0x2c4750=_0x2c4750?_0x2c4750:_0x3e62c0;
var _0xf92ac=Math['floor'](_0x3e62c0),_0x5ae2b4=Math['floor'](_0x2c4750),_0xcc276f=_0x40bd35?-0x1:0x1,_0x348cd7=_0x153546?-0x1:0x1;
if(_0x40bd35||_0x153546)ig['system']['context']['save'](),ig['system']['context']['scale'](_0xcc276f,_0x348cd7);
ig['system']['context']['drawImage'](this['atlasImage'],Math['floor'](_0x25b519*_0x3e62c0)%this['width']+this['frameData']['frame']['x'],Math['floor'](_0x25b519*_0x3e62c0/this['width'])*_0x2c4750+this['frameData']['frame']['y'],_0xf92ac,_0x5ae2b4,ig['system']['getDrawPos'](_0x5e3c8a)*_0xcc276f-(_0x40bd35?_0xf92ac:0x0),ig['system']['getDrawPos'](_0x5a550f)*_0x348cd7-(_0x153546?_0x5ae2b4:0x0),_0xf92ac,_0x5ae2b4),(_0x40bd35||_0x153546)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}else this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'];

}else this['parent'](_0x5e3c8a,_0x5a550f,_0x25b519,_0x3e62c0,_0x2c4750,_0x40bd35,_0x153546);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-plugin')['requires']('plugins.packer.packer-image-injector')['defines'](function(){
ig['AtlasImage']=ig['Class']['extend']({
'init':function(_0xeeec1a){
this['path']=_0xeeec1a;

},'load':function(_0x379e6f){
this['loadCallback']=_0x379e6f||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache'];

},'onload':function(){
this['loaded']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['error']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

}
}),ig['packer']={
'textureJson':[],'textureAtlas':[],'jsonLoadStatus':[],'atlasLoadStatus':[],'textureExistStatus':[],'pathMap':{

},'initCallback':null,'initPacker':function(_0xbe0adb){
if(window['packerplugin']&&0x0<packerplugin['textures']['length']){
console['log']('Packer\x20Plugin\x201.0.4\x20is\x20enabled,\x20loading\x20'+packerplugin['textures']['length']+'\x20texture\x20atlases...'),ig['packer']['initCallback']=_0xbe0adb;
for(_0xbe0adb=0x0;
_0xbe0adb<packerplugin['textures']['length'];
_0xbe0adb++)this['textureExistStatus']['push'](0x1);
this['loadAllJson']();

}else console['log']('Packer\x20Plugin\x201.0.4\x20is\x20disabled,\x20loading\x20individual\x20images...'),_0xbe0adb();

},'loadAllJson':function(){
for(var _0x1d1ec5=0x0;
_0x1d1ec5<ig['packer']['textureExistStatus']['length'];
_0x1d1ec5++)0x1==ig['packer']['textureExistStatus'][_0x1d1ec5]&&(ig['packer']['textureJson']['push'](null),ig['packer']['textureAtlas']['push'](null),ig['packer']['jsonLoadStatus']['push'](0x1),ig['packer']['atlasLoadStatus']['push'](0x0),ig['packer']['textureJson'][_0x1d1ec5]=JSON['parse'](window['packerplugin']['json'][packerplugin['textures'][_0x1d1ec5]]));
ig['packer']['onLoadJsonComplete']();

},'onLoadJsonComplete':function(){
for(var _0x272a82=0x0;
_0x272a82<ig['packer']['textureJson']['length'];
_0x272a82++){
var _0x523df8=ig['packer']['textureJson'][_0x272a82],_0x5188c7;
for(_0x5188c7 in _0x523df8['frames'])ig['packer']['pathMap'][_0x5188c7]={
'path':_0x5188c7,'textureIndex':_0x272a82
};
_0x523df8=new ig['AtlasImage']('media/graphics/packed/'+packerplugin['textures'][_0x272a82]+'.png'),ig['packer']['textureAtlas'][_0x272a82]=_0x523df8,ig['addResource'](_0x523df8);

}ig['packer']['initCallback']();

},'isImageInAtlas':function(_0xa900ec){
return Object['hasOwnProperty']['call'](ig['packer']['pathMap'],_0xa900ec)?!0x0:!0x1;

},'getAtlasImage':function(_0x4c683a){
return _0x4c683a=ig['packer']['pathMap'][_0x4c683a]['textureIndex'],!ig['packer']['textureAtlas'][_0x4c683a]['loaded']?null:ig['packer']['textureAtlas'][_0x4c683a]['data'];

},'getFrameData':function(_0x295a1b){
return ig['packer']['textureJson'][ig['packer']['pathMap'][_0x295a1b]['textureIndex']]['frames'][_0x295a1b];

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x3bf908,_0x5d45ff,_0x14e567){
switch(_0x14e567){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x3bf908,_0x5d45ff);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x3bf908,_0x5d45ff);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x3bf908,_0x5d45ff);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x3bf908,_0x5d45ff);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x3bf908,_0x5d45ff);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x3bf908,_0x5d45ff);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x3bf908,_0x5d45ff);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x3bf908,_0x5d45ff);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x3bf908,_0x5d45ff);
default:return this['toAnchorDefault'](_0x3bf908,_0x5d45ff);

}
},'toAnchorDefault':function(_0x1574ec,_0x12bd61){
return{
'x':_0x1574ec+(this['width']-this['originalWidth'])/0x2,'y':_0x12bd61+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x492ce1,_0x2a53ba){
return{
'x':_0x492ce1+this['halfWidth'],'y':_0x2a53ba+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x5ce3fb,_0x3aa08f){
return{
'x':_0x5ce3fb,'y':_0x3aa08f+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x467512,_0x21ac86){
return{
'x':_0x467512+this['halfWidth'],'y':_0x21ac86
};

},'toAnchorRightMiddle':function(_0x4cb41f,_0x9a6b0d){
return{
'x':_0x4cb41f+this['width'],'y':_0x9a6b0d+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0xba46aa,_0x5f4f0c){
return{
'x':_0xba46aa+this['halfWidth'],'y':_0x5f4f0c+this['height']
};

},'toAnchorTopLeft':function(_0x3936f9,_0x4ca08d){
return{
'x':_0x3936f9,'y':_0x4ca08d
};

},'toAnchorBottomLeft':function(_0x1c12cb,_0x135c2b){
return{
'x':_0x1c12cb,'y':_0x135c2b+this['height']
};

},'toAnchorTopRight':function(_0x3aeb56,_0x4db452){
return{
'x':_0x3aeb56+this['width'],'y':_0x4db452
};

},'toAnchorBottomRight':function(_0x47512a,_0x57b4ff){
return{
'x':_0x47512a+this['width'],'y':_0x57b4ff+this['height']
};

},'drawScaledImage':function(_0x59062a,_0x180973,_0x117fdb,_0x1d47e6,_0x510835,_0x1d717b,_0x514feb,_0x5c879f,_0x2f2c69){
_0x1d717b||(_0x1d717b=0x0),_0x514feb||(_0x514feb=0x0);
var _0x436b08=ig['system']['context'];
_0x436b08['save'](),_0x436b08['translate'](_0x180973,_0x117fdb),(0x1!=_0x1d47e6||0x1!=_0x510835)&&_0x436b08['scale'](_0x1d47e6,_0x510835),_0x5c879f||(_0x5c879f=_0x59062a['width']),_0x2f2c69||(_0x2f2c69=_0x59062a['height']),_0x59062a['draw'](-_0x59062a['width']*_0x1d717b,-_0x59062a['height']*_0x514feb,0x0,0x0,_0x5c879f,_0x2f2c69),_0x436b08['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x3f03cc=window['innerWidth'],_0x5125c2=window['innerHeight'],_0x2a049a=_0x3f03cc/_0x5125c2,_0x1a2a80=this['originalResolution']['x']/this['originalResolution']['y'],_0x3fa69e=0x0,_0x1aabe0=0x0;
this['windowSize']=new Vector2(_0x3f03cc,_0x5125c2),_0x2a049a<_0x1a2a80?(_0x3fa69e=this['originalResolution']['x'],_0x1aabe0=_0x3fa69e/_0x2a049a,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x1aabe0/this['originalResolution']['y']):(_0x1aabe0=this['originalResolution']['y'],_0x3fa69e=_0x1aabe0*_0x2a049a,ig['responsive']['scaleX']=_0x3fa69e/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x3f03cc/_0x3fa69e,_0x5125c2/_0x1aabe0),this['desktop']['actualResolution']=new Vector2(_0x3fa69e,_0x1aabe0),this['mobile']['actualResolution']=new Vector2(_0x3fa69e,_0x1aabe0),this['desktop']['actualSize']=new Vector2(_0x3f03cc,_0x5125c2),this['mobile']['actualSize']=new Vector2(_0x3f03cc,_0x5125c2),ig['responsive']['width']=_0x3fa69e,ig['responsive']['height']=_0x1aabe0,ig['responsive']['halfWidth']=_0x3fa69e/0x2,ig['responsive']['halfHeight']=_0x1aabe0/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x53938b=0x0;
_0x53938b<this['coreDivsToResize']['length'];
_0x53938b++){
var _0x396e4d=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x53938b]),_0x18bade=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x57bd37=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x18bade&&(_0x18bade=0x0),0x0>_0x57bd37&&(_0x57bd37=0x0),ig['domHandler']['resizeOffset'](_0x396e4d,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x18bade,_0x57bd37);

}for(var _0x250617 in this['adsToResize'])_0x53938b=ig['domHandler']['getElementById']('#'+_0x250617),_0x396e4d=ig['domHandler']['getElementById']('#'+_0x250617+'-Box'),_0x18bade=(window['innerWidth']-this['adsToResize'][_0x250617]['box-width'])/0x2+'px',_0x57bd37=(window['innerHeight']-this['adsToResize'][_0x250617]['box-height'])/0x2+'px',_0x53938b&&ig['domHandler']['css'](_0x53938b,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x396e4d&&ig['domHandler']['css'](_0x396e4d,{
'left':_0x18bade,'top':_0x57bd37
});
_0x53938b=ig['domHandler']['getElementById']('#canvas'),_0x396e4d=ig['domHandler']['getOffsets'](_0x53938b),_0x53938b=_0x396e4d['left'],_0x396e4d=_0x396e4d['top'],_0x18bade=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x250617 in this['dynamicClickableEntityDivs'])_0x57bd37=ig['domHandler']['getElementById']('#'+_0x250617),ig['domHandler']['css'](_0x57bd37,{
'float':'left','position':'absolute','left':Math['floor'](_0x53938b+this['dynamicClickableEntityDivs'][_0x250617]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x396e4d+this['dynamicClickableEntityDivs'][_0x250617]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x250617]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x250617]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x250617]['font-size']&&ig['domHandler']['css'](_0x57bd37,{
'font-size':this['dynamicClickableEntityDivs'][_0x250617]['font-size']*_0x18bade+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),ig['game']&&(ig['game']['update'](),ig['game']['draw']()),0x1==ig['loader']['_drawStatus']&&(console['log']('redraw\x20loader'),ig['loader']['draw']());

},'resizeBabylon':function(){
var _0xcf4bfe=window['innerWidth'],_0x373604=window['innerHeight'],_0x4f1836=_0xcf4bfe/_0x373604,_0x4e9047=ig['responsive']['originalWidth'],_0xd3777c=ig['responsive']['originalHeight'],_0x59d9cd=_0x4e9047/_0xd3777c,_0x207185=Math['max'](_0x4e9047,_0xd3777c);
ig['ua']['mobile']&&(_0x207185=0x280),minSize=Math['min'](_0x4e9047,_0xd3777c),_0x4f1836>_0x59d9cd?(_0x373604>_0xd3777c&&(_0x373604=_0xd3777c),_0xcf4bfe=Math['floor'](window['innerWidth']/window['innerHeight']*_0x373604),_0xcf4bfe>_0x207185&&(_0xcf4bfe=_0x207185),_0x373604=Math['floor'](window['innerHeight']/window['innerWidth']*_0xcf4bfe)):(_0xcf4bfe>_0x4e9047&&(_0xcf4bfe=_0x4e9047),_0x373604=Math['floor'](window['innerHeight']/window['innerWidth']*_0xcf4bfe),_0x373604>_0x207185&&(_0x373604=_0x207185),_0xcf4bfe=Math['floor'](window['innerWidth']/window['innerHeight']*_0x373604)),_0x4e9047=_0x4f1836=0x1,window['innerWidth']>_0x207185&&(_0x4f1836=window['innerWidth']/_0x207185),window['innerHeight']>_0x207185&&(_0x4e9047=window['innerHeight']/_0x207185),wgl['system']['engine']['setSize'](_0xcf4bfe,_0x373604),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x4f1836,_0x4e9047)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x207185&&(ig['gameScene']['zoomFactor']=_0x207185/minSize),ig['wglW']=_0xcf4bfe,ig['wglH']=_0x373604,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x3c7fc7,_0x11a506,_0x1e530e){
this['parent'](_0x3c7fc7,_0x11a506,_0x1e530e),this['anchorType']='none',this['anchoredPositionX']=_0x3c7fc7,this['anchoredPositionY']=_0x11a506;

},'setAnchoredPosition':function(_0x5028d4,_0x4d2158,_0x44dcaf){
_0x44dcaf||(_0x44dcaf='default'),this['anchorType']=_0x44dcaf,this['anchoredPositionX']=_0x5028d4,this['anchoredPositionY']=_0x4d2158;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x2598f2=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x2598f2['x'],this['pos']['y']=_0x2598f2['y'];

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x3e5848,_0x4de11a,_0x1c01b1,_0x1e0dd9){
this['r']=_0x3e5848||0x0,this['g']=_0x4de11a||0x0,this['b']=_0x1c01b1||0x0,this['a']=_0x1e0dd9||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x5ad3e2=this['r']['toString'](0x10),_0x559ead=this['g']['toString'](0x10),_0x44b4ee=this['b']['toString'](0x10);
0x2>_0x5ad3e2['length'];
)_0x5ad3e2='0'+_0x5ad3e2;
for(;
0x2>_0x559ead['length'];
)_0x559ead='0'+_0x559ead;
for(;
0x2>_0x44b4ee['length'];
)_0x44b4ee='0'+_0x44b4ee;
return'#'+_0x5ad3e2+_0x559ead+_0x44b4ee;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x42ce15,_0x31c23b,_0x531e24){
this['parent'](_0x42ce15,_0x31c23b,_0x531e24),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x42ce15=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x31c23b=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x42ce15['chain'](_0x31c23b),_0x42ce15['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x5eded5){
for(k in dynamicClickableEntityDivs)if(k==_0x5eded5)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x30b942,_0x4e4db0,_0x44c0e3){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x30b942)?(ig['game']['showOverlay']([_0x30b942]),$('#'+_0x30b942)['find']('[href]')['attr']('href',_0x4e4db0)):this['createClickableOutboundLayer'](_0x30b942,_0x4e4db0,'media/graphics/misc/invisible.png',_0x44c0e3));

},'createClickableOutboundLayer':function(_0x7996a2,_0x20ada8,_0x28a49b,_0xe5b362){
var _0x12fd82=ig['$new']('div');
_0x12fd82['id']=_0x7996a2,document['body']['appendChild'](_0x12fd82),_0x12fd82=$('#'+_0x12fd82['id']),_0x12fd82['css']('float','left'),_0x12fd82['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x2573aa=window['innerHeight']/mobileHeight,_0x4939eb=window['innerWidth']/mobileWidth;
_0x12fd82['css']('left',this['pos']['x']*_0x4939eb),_0x12fd82['css']('top',this['pos']['y']*_0x2573aa),_0x12fd82['css']('width',this['size']['x']*_0x4939eb),_0x12fd82['css']('height',this['size']['y']*_0x2573aa);

}else _0x2573aa=w/0x2-destW/0x2,_0x4939eb=h/0x2-destH/0x2,console['log'](_0x2573aa,_0x4939eb),_0x12fd82['css']('left',_0x2573aa+this['pos']['x']*multiplier),_0x12fd82['css']('top',_0x4939eb+this['pos']['y']*multiplier),_0x12fd82['css']('width',this['size']['x']*multiplier),_0x12fd82['css']('height',this['size']['y']*multiplier);
_0xe5b362?_0x12fd82['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x20ada8+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x28a49b+'\x27></a>'):_0x12fd82['html']('<a\x20href=\x27'+_0x20ada8+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x28a49b+'\x27></a>'),dynamicClickableEntityDivs[_0x7996a2]={

},dynamicClickableEntityDivs[_0x7996a2]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x7996a2]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x7996a2]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x7996a2]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'isEnabled':!0x0,'yOrigin':0x0,'checkCompleted':null,'releaseCallBack':null,'init':function(_0x34b5a1,_0x510616,_0x22e19){
this['parent'](_0x34b5a1,_0x510616,_0x22e19),!ig['global']['wm']&&!isNaN(_0x22e19['zIndex'])&&(this['zIndex']=_0x22e19['zIndex']),_0x34b5a1=Math['floor'](0x100*Math['random']()),_0x510616=Math['floor'](0x100*Math['random']()),_0x22e19=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x34b5a1+','+_0x22e19+','+_0x510616+',1)';

},'clicked':function(_0x1840c2){
if(!0x0==this['checkCompleted']||null==this['checkCompleted'])this['yOrigin']=this['anchoredPositionY'],this['anchoredPositionY']=this['yOrigin']+0x1e,this['releaseCallBack']=_0x1840c2,this['checkCompleted']=!0x1;

},'clicking':function(){
throw'no\x20implementation\x20on\x20clicking()';

},'released':function(){
throw'no\x20implementation\x20on\x20released()';

},'update':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0xd0e58a){
this['pos']=new Vector2(_0xd0e58a['pos']['x'],_0xd0e58a['pos']['y']),this['size']=new Vector2(_0xd0e58a['size']['x'],_0xd0e58a['size']['y']);
var _0x4b87a5='more-games',_0x37fdf6='www.google.com',_0x2f6cd3=!0x1;
_0xd0e58a['div_layer_name']&&(_0x4b87a5=_0xd0e58a['div_layer_name']),_0xd0e58a['link']&&(_0x37fdf6=_0xd0e58a['link']),_0xd0e58a['newWindow']&&(_0x2f6cd3=_0xd0e58a['newWindow']),this['createClickableLayer'](_0x4b87a5,_0x37fdf6,_0x2f6cd3);

},'createClickableLayer':function(_0x270452,_0x1332e2,_0x33f943){
this['identifier']=_0x270452;
var _0x40c71d=ig['domHandler']['getElementById']('#'+_0x270452);
_0x40c71d?(ig['domHandler']['show'](_0x40c71d),ig['domHandler']['attr'](_0x40c71d,'href',_0x1332e2)):this['createClickableOutboundLayer'](_0x270452,_0x1332e2,this['invisImagePath'],_0x33f943);

},'update':function(_0x4086f6,_0x49ba83){
this['pos']['x']===_0x4086f6&&this['pos']['y']===_0x49ba83||(this['pos']['x']=_0x4086f6,this['pos']['y']=_0x49ba83,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'updateSize':function(_0x476dc2,_0x56dc60){
this['size']['x']=_0x476dc2,this['size']['y']=_0x56dc60;

},'createClickableOutboundLayer':function(_0x2115ee,_0x453c55,_0x5d4c06,_0x104036){
var _0x53bf82=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x53bf82,'id',_0x2115ee);
var _0x55b4fd=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x53bf82,'mousedown',function(_0x11aa1b){
_0x11aa1b['preventDefault']();

}),_0x104036?(ig['domHandler']['attr'](_0x55b4fd,'href',_0x453c55),ig['domHandler']['attr'](_0x55b4fd,'target','_blank')):ig['domHandler']['attr'](_0x55b4fd,'href',_0x453c55),_0x453c55=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x453c55,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x453c55,'src',_0x5d4c06),_0x5d4c06=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x104036=ig['domHandler']['getElementById']('#canvas'),_0x104036=ig['domHandler']['getOffsets'](_0x104036);
var _0x10860d=_0x104036['left'],_0x5e5d30=_0x104036['top'];
console['log'](_0x104036['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x104036=Math['floor'](_0x10860d+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5e5d30=Math['floor'](_0x5e5d30+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x10860d=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5d4c06=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x104036=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5e5d30=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x10860d=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5d4c06=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x104036=ig['domHandler']['getElementById']('#canvas'),_0x104036=ig['domHandler']['getOffsets'](_0x104036),_0x10860d=_0x104036['left'],_0x5e5d30=_0x104036['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x104036=Math['floor'](_0x10860d+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5e5d30=Math['floor'](_0x5e5d30+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x10860d=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5d4c06=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x104036=Math['floor'](_0x10860d+this['pos']['x']*_0x5d4c06)+'px',_0x5e5d30=Math['floor'](_0x5e5d30+this['pos']['y']*_0x5d4c06)+'px',_0x10860d=Math['floor'](this['size']['x']*_0x5d4c06)+'px',_0x5d4c06=Math['floor'](this['size']['y']*_0x5d4c06)+'px');
ig['domHandler']['css'](_0x53bf82,{
'float':'left','position':'absolute','left':_0x104036,'top':_0x5e5d30,'width':_0x10860d,'height':_0x5d4c06,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x53bf82,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x55b4fd,_0x453c55),ig['domHandler']['appendChild'](_0x53bf82,_0x55b4fd),ig['domHandler']['appendToBody'](_0x53bf82),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x2115ee]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x2115ee]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x2115ee]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x2115ee]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x2115ee]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x1af17c,_0xa5fbfc,_0xafe1d5){
this['parent'](_0x1af17c,_0xa5fbfc,_0xafe1d5);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0xafe1d5&&_0xafe1d5['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0xafe1d5['div_layer_name']?_0xafe1d5['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x1e08fa=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x1e08fa);

},'hide':function(){
var _0x192549=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x192549);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x496fc8,_0x131058,_0x35a7e2){
this['parent'](_0x496fc8,_0x131058,_0x35a7e2);
if(_0x35a7e2)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x496fc8=_0x35a7e2['div_layer_name'],console['log']('settings.centralize:',_0x35a7e2['centralize']),_0x35a7e2['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x496fc8='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x496fc8,'centralize':centralize
});

}catch(_0x3de850){
console['log'](_0x3de850);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'size':{
'x':0x64,'y':0x64
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x4e9272,_0x3feaec,_0x588dfb){
this['parent'](_0x4e9272,_0x3feaec,_0x588dfb),ig['global']['wm']||(this['div_layer_name']=_0x588dfb['div_layer_name']?_0x588dfb['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent'](),this['clickableLayer']['updateSize'](this['size']['x'],this['size']['y']),this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x2d903a=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x2d903a&&ig['domHandler']['show'](_0x2d903a);

},'hide':function(){
var _0x4ccbb3=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x4ccbb3&&ig['domHandler']['hide'](_0x4ccbb3);

},'clicked':function(){

},'clicking':function(){

},'released':function(){
this['isEnabled']&&console['log']('more\x20game');

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'name':'pointer','checkAgainst':ig['Entity']['TYPE']['BOTH'],'type':ig['Entity']['TYPE']['B'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'clicking':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x4f1f4c){
this['objectArray']['push'](_0x4f1f4c);

},'clickObject':function(_0x3e95fc){
this['isFirstPressed']&&'function'==typeof _0x3e95fc['clicked']&&(_0x3e95fc['clicked'](),this['addToClickedObjectList'](_0x3e95fc)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x3e95fc['clicking']&&(_0x3e95fc['clicking'](),this['clicking']=!0x0),this['isReleased']&&'function'==typeof _0x3e95fc['released']&&(_0x3e95fc['released'](),this['removeFromClickedObjectList'](_0x3e95fc),this['clicking']=!0x1);

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x6cf038=null,_0x19f08e=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x19f08e&&(_0x19f08e=this['objectArray'][a]['zIndex'],_0x6cf038=this['objectArray'][a]);
if(null!=_0x6cf038)null!=this['hoveringItem']?this['hoveringItem']!=_0x6cf038&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x6cf038['over']&&_0x6cf038['over']()):'function'==typeof _0x6cf038['over']&&_0x6cf038['over'](),this['hoveringItem']=_0x6cf038,this['clickObject'](_0x6cf038),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x6cf038=0x0;
_0x6cf038<this['clickedObjectList']['length'];
_0x6cf038++)_0x19f08e=this['clickedObjectList'][_0x6cf038],'function'==typeof _0x19f08e['releasedOutside']&&_0x19f08e['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click');
if(this['isPressed']=ig['input']['state']('click'))this['clicking']=!0x0;
this['isReleased']&&(this['clicking']=!0x1);

},'addToClickedObjectList':function(_0x3c86e8){
this['clickedObjectList']['push'](_0x3c86e8);

},'removeFromClickedObjectList':function(_0x40c86a){
for(var _0x109a8b=[],_0x2b29cd=0x0;
_0x2b29cd<this['clickedObjectList']['length'];
_0x2b29cd++){
var _0x406162=this['clickedObjectList'][_0x2b29cd];
_0x406162!=_0x40c86a&&_0x109a8b['push'](_0x406162);

}this['clickedObjectList']=_0x109a8b;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x2590db,_0x7a6d95,_0x17dad2){
this['parent'](_0x2590db,_0x7a6d95,_0x17dad2);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x130249,_0xc3e90,_0x5da0a6){
this['parent'](_0x130249,_0xc3e90,_0x5da0a6),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x469ab6){
for(k in dynamicClickableEntityDivs)if(k==_0x469ab6)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x52b792,_0x3cecf0,_0x3878b7){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x52b792)?(ig['game']['showOverlay']([_0x52b792]),$('#'+_0x52b792)['find']('[href]')['attr']('href',_0x3cecf0)):this['createClickableOutboundLayer'](_0x52b792,_0x3cecf0,'media/graphics/misc/invisible.png',_0x3878b7));

},'createClickableOutboundLayer':function(_0x3db960,_0x55e2ff,_0x35d9fd,_0x3c7bf5){
var _0x4fd7b2=ig['$new']('div');
_0x4fd7b2['id']=_0x3db960,document['body']['appendChild'](_0x4fd7b2),$('#'+_0x4fd7b2['id'])['css']('float','left'),$('#'+_0x4fd7b2['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x4fd7b2['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x4fd7b2['id'])['css']('position','absolute');
var _0x291463=w/0x2-destW/0x2,_0xa31110=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x4fd7b2['id'])['css']('left',this['pos']['x']),$('#'+_0x4fd7b2['id'])['css']('top',this['pos']['y'])):($('#'+_0x4fd7b2['id'])['css']('left',_0x291463+this['pos']['x']*multiplier),$('#'+_0x4fd7b2['id'])['css']('top',_0xa31110+this['pos']['y']*multiplier)),_0x3c7bf5?$('#'+_0x4fd7b2['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x55e2ff+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x35d9fd+'\x27></a>'):$('#'+_0x4fd7b2['id'])['html']('<a\x20href=\x27'+_0x55e2ff+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x35d9fd+'\x27></a>'),dynamicClickableEntityDivs[_0x3db960]={

},dynamicClickableEntityDivs[_0x3db960]['width']=$('#'+_0x4fd7b2['id'])['width'](),dynamicClickableEntityDivs[_0x3db960]['height']=$('#'+_0x4fd7b2['id'])['height'](),dynamicClickableEntityDivs[_0x3db960]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x3db960]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x3d048e=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x3d048e['length'];
i++)_0x3d048e[i]!=this&&(_0x3d048e[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x55b797=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x55b797['length'];
i++)_0x55b797[i]!=this&&(_0x55b797[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.marketjs-splash')['requires']('impact.entity')['defines'](function(){
EntityMarketJSSplash=ig['Entity']['extend']({
'logoImage':new ig['Image']('media/graphics/splash/marketjs/logo.png'),'letterImage':new ig['Image']('media/graphics/splash/marketjs/letter-m.png'),'brandingText':new ig['Image']('media/graphics/splash/marketjs/branding-text.png'),'scale':{
'x':0x1,'y':0x1
},'init':function(){
if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['updateScale'](),this['originX']=0x0,this['logo']={
'scale':0.02,'alpha':0x0,'x':-this['logoImage']['width']/0x2,'y':-this['logoImage']['height']/0x2
};
var _0x3b248c=this['tween']({
'logo':{
'scale':0x1,'alpha':0x1
}
},0.42,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
ig['soundHandler']['sfxPlayer']['play']('logosplash1');

}
});
this['letterM']={
'scale':0.02,'alpha':0x0,'x':-this['letterImage']['width']/0x2,'y':-this['letterImage']['height']/0x2-0xa
};
var _0x45aaba=this['tween']({
'letterM':{
'scale':0x1,'alpha':0x1
}
},0.42,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
ig['soundHandler']['sfxPlayer']['play']('logosplash2');

}
});
this['text']={
'alpha':0x1,'x':-this['brandingText']['width']/0x2,'y':-this['brandingText']['height']/0x2,'coverW':0x2*this['brandingText']['width'],'coverH':0x2*this['brandingText']['height']
},this['text']['originX']=-this['brandingText']['width']/0x2-0x10e,this['text']['cx']=-this['text']['coverW']-0x104,this['text']['cy']=-this['brandingText']['height'];
var _0x58abc3=this['tween']({
'originX':-0x1c2,'logo':{
'scale':0.82
},'letterM':{
'scale':0.82
},'text':{
'originX':0x96
}
},0.8,{
'delay':0.45,'easing':ig['Tween']['Easing']['Back']['EaseOut']
}),_0x4dcae7=this['tween']({
'logo':{
'alpha':0x0
},'letterM':{
'alpha':0x0
},'text':{
'alpha':0x0
}
},0.9,{
'delay':0.9,'onComplete':function(){
this['goToMenu']();

}['bind'](this)
});
_0x3b248c['chain'](_0x45aaba),_0x45aaba['chain'](_0x58abc3),_0x58abc3['chain'](_0x4dcae7),_0x3b248c['start'](),ig['soundHandler']['sfxPlayer']['play']('logosplash1');

}else this['goToMenu']();

},'goToMenu':function(){
ig['soundHandler']['sfxPlayer']['soundList']['logosplash1']['mute'](!0x0),ig['soundHandler']['sfxPlayer']['soundList']['logosplash2']['mute'](!0x0),ig['soundHandler']['bgmPlayer']['play']('background'),ig['game']['director']['nextLevel'](),this['kill']();

},'update':function(){
if(0x0<this['tweens']['length']){
for(var _0x5f111c=[],_0x530eb3=0x0;
_0x530eb3<this['tweens']['length'];
_0x530eb3++)this['tweens'][_0x530eb3]['update'](),this['tweens'][_0x530eb3]['complete']||_0x5f111c['push'](this['tweens'][_0x530eb3]);
this['tweens']=_0x5f111c;

}this['updateScale']();

},'draw':function(){
var _0x23425b=ig['system']['context'];
_0x23425b['fillStyle']='#FFF',_0x23425b['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x23425b['save'](),_0x23425b['translate'](ig['system']['width']/0x2,ig['system']['height']/0x2),_0x23425b['scale'](this['scale']['x'],this['scale']['y']),_0x23425b['imageSmoothingEnabled']=!0x0,_0x23425b['globalAlpha']=this['text']['alpha'],this['brandingText']['draw'](this['text']['originX']+this['text']['x'],this['text']['y']),_0x23425b['globalAlpha']=0x1,_0x23425b['fillRect'](this['text']['cx'],this['text']['cy'],this['originX']-this['text']['cx'],this['text']['coverH']),_0x23425b['save'](),_0x23425b['globalAlpha']=this['logo']['alpha'],_0x23425b['scale'](this['logo']['scale'],this['logo']['scale']),this['logoImage']['draw'](this['originX']+this['logo']['x'],this['logo']['y']),_0x23425b['restore'](),_0x23425b['save'](),_0x23425b['globalAlpha']=this['letterM']['alpha'],_0x23425b['scale'](this['letterM']['scale'],this['letterM']['scale']),this['letterImage']['draw'](this['originX']+this['letterM']['x'],this['letterM']['y']),_0x23425b['restore'](),_0x23425b['restore']();

},'updateScale':function(){
if(!this['skipUpdateScale']){
var _0x568a29=window['innerWidth']/window['innerHeight'],_0x4f7162=ig['system']['height']/0x500,_0x50a3e9=ig['system']['width']/0x500;
if(ig['responsive'])this['scale']['x']=this['scale']['y']=0x1<_0x568a29?_0x4f7162:_0x50a3e9;
else{
if(ig['ua']['mobile']&&!ig['sizeHandler']['disableStretchToFitOnMobileFlag']){
var _0x15863c=ig['system']['width']/ ig['system']['height'];
0x1<_0x568a29?(this['scale']['x']=_0x15863c/_0x568a29*_0x4f7162,this['scale']['y']=_0x4f7162):(this['scale']['x']=_0x50a3e9,this['scale']['y']=_0x568a29/_0x15863c*_0x50a3e9);

}else this['skipUpdateScale']=!0x0,_0x50a3e9=ig['system']['width']/0x438,this['scale']['x']=this['scale']['y']=_0x4f7162<_0x50a3e9?_0x4f7162:_0x50a3e9;

}0x1<this['scale']['x']&&(this['scale']['x']=0x1),0x1<this['scale']['y']&&(this['scale']['y']=0x1);

}
}
});

}),ig['baked']=!0x0,ig['module']('game.levels.opening')['requires']('impact.image','game.entities.marketjs-splash')['defines'](function(){
LevelOpening={
'entities':[{
'type':'EntityMarketJSSplash','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.controller')['requires']('impact.entity')['defines'](function(){
EntityController=ig['Entity']['extend']({
'_arrayButtons':[],'namePage':null,'init':function(_0x96bd97,_0x4e741c,_0x49616c){
this['parent'](_0x96bd97,_0x4e741c,_0x49616c);

},'update':function(){
this['parent']();

},'spawnElements':function(){

},'addButtonToArray':function(_0x35247c){
this['_arrayButtons']['push'](_0x35247c);

},'removeAllButtonFromArray':function(){
for(;
0x0<this['_arrayButtons']['length'];
)this['_arrayButtons']['pop']()['kill']();

},'enableAllbuttons':function(){
for(var _0x5bbca7=0x0;
_0x5bbca7<this['_arrayButtons']['length'];
_0x5bbca7++)this['_arrayButtons'][_0x5bbca7]['enableClick']();

},'disableAllButtons':function(){
for(var _0x526c05=0x0;
_0x526c05<this['_arrayButtons']['length'];
_0x526c05++)this['_arrayButtons'][_0x526c05]['disableClick']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.text')['requires']('impact.entity')['defines'](function(){
EntityText=ig['Entity']['extend']({
'text':'','size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(255,\x20255,\x20255,\x200.5)','zIndex':0x2710,'gAlpha':0x0,'targetAlpha':0x1,'_arrayText':[],'_globalAlpha':0x1,'_alignLeft':!0x1,'_alignRight':!0x1,'init':function(_0x2c4976,_0x380f67,_0x562d54){
this['parent'](_0x2c4976,_0x380f67,_0x562d54),'undefined'==typeof wm&&_0x562d54&&(this['name']=_0x562d54['name'],this['useLanguageFile']=_0x562d54['useLanguageFile'],this['languageFileSectionName']=_0x562d54['languageFileSectionName'],this['text']=eval(this['useLanguageFile'])?ig['game']['language']['selected'][this['languageFileSectionName']][_0x562d54['text']]:_0x562d54['text'],this['fontSize']=_0x562d54['fontSize'],this['fontSize']||(this['fontSize']='24'),this['fontStyle']=_0x562d54['fontStyle'],this['fontStyle']||(this['fontStyle']='worldsatwar'),this['fontWeight']=_0x562d54['fontWeight'],this['fontWeight']||(this['fontWeight']='bold'),this['fontColor']=_0x562d54['fontColor'],this['fontColor']||(this['fontColor']='#fff'),this['backgroundBorderColor']=_0x562d54['backgroundBorderColor'],this['backgroundColor']=_0x562d54['backgroundColor'],this['backgroundHeight']=_0x562d54['backgroundHeight']),this['modifyText']();

},'modifyText':function(){
this['_arrayText']=(this['text']+'')['split']('\x0a');

},'update':function(){
this['parent'](),0x0==this['gAlpha']&&this['gAlpha']==this['targetAlpha']&&this['kill'](),this['modifyText']();

},'makeBlur':function(_0x3ee4bb,_0x2dfafb){
this['tween']({
'_globalAlpha':_0x3ee4bb
},_0x2dfafb,{
'onUpdate':function(){
this['_globalAlpha']=this['_globalAlpha'];

}['bind'](this),'onComplete':function(){
this['kill']();

}['bind'](this),'delay':0x0,'easing':ig['Tween']['Easing']['Back']['EaseIn']
})['start']();

},'draw':function(){
this['parent'](),ig['system']['context']['save'](),ig['system']['context']['globalAlpha']=this['_globalAlpha'],this['_alignLeft']?ig['system']['context']['textAlign']='left':this['_alignRight']&&(ig['system']['context']['textAlign']='right'),this['backgroundBorderColor']&&(ig['system']['context']['fillStyle']=this['backgroundBorderColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa-0x5,ig['system']['width'],this['backgroundHeight']+0xa)),this['backgroundColor']&&(ig['system']['context']['fillStyle']=this['backgroundColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa,ig['system']['width'],this['backgroundHeight']));
if('undefined'==typeof wm){
if(ig['system']['context']['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],0x0==this['_arrayText']['length'])this['subColor']&&(ig['system']['context']['fillStyle']=this['subColor'],ig['system']['context']['fillText'](this['text'],this['pos']['x']-ig['system']['context']['measureText'](this['text'])['width']/0x2,this['pos']['y']+this['size']['y']-this['fontSize']/0xa)),ig['system']['context']['fillStyle']=this['fontColor'],ig['system']['context']['fillText'](this['text'],this['pos']['x']-ig['system']['context']['measureText'](this['text'])['width']/0x2,this['pos']['y']+this['size']['y']);
else{
for(var _0x3361eb=0x0;
_0x3361eb<this['_arrayText']['length'];
_0x3361eb++)this['_alignLeft']||this['_alignRight']?(this['subColor']&&(ig['system']['context']['fillStyle']=this['subColor'],ig['system']['context']['fillText'](this['_arrayText'][_0x3361eb],this['pos']['x'],this['pos']['y']+this['size']['y']+_0x3361eb*this['fontSize']-this['fontSize']/0xa)),ig['system']['context']['fillStyle']=this['fontColor'],ig['system']['context']['fillText'](this['_arrayText'][_0x3361eb],this['pos']['x'],this['pos']['y']+this['size']['y']+_0x3361eb*this['fontSize'])):(this['subColor']&&(ig['system']['context']['fillStyle']=this['subColor'],ig['system']['context']['fillText'](this['_arrayText'][_0x3361eb],this['pos']['x']-ig['system']['context']['measureText'](this['_arrayText'][_0x3361eb])['width']/0x2,this['pos']['y']+this['size']['y']+_0x3361eb*this['fontSize']-this['fontSize']/0xa)),ig['system']['context']['fillStyle']=this['fontColor'],ig['system']['context']['fillText'](this['_arrayText'][_0x3361eb],this['pos']['x']-ig['system']['context']['measureText'](this['_arrayText'][_0x3361eb])['width']/0x2,this['pos']['y']+this['size']['y']+_0x3361eb*this['fontSize']));

}
}ig['system']['context']['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.text-border')['requires']('game.entities.text')['defines'](function(){
EntityTextBorder=EntityText['extend']({
'borderColor':'#000','borderSize':0x3,'init':function(_0x5e8568,_0x403270,_0x41fd04){
this['parent'](_0x5e8568,_0x403270,_0x41fd04);

},'draw':function(){
ig['system']['context']['strokeStyle']=this['borderColor'],ig['system']['context']['lineWidth']=this['borderSize'],ig['system']['context']['beginPath'](),this['_alignLeft']?ig['system']['context']['textAlign']='left':this['_alignRight']&&(ig['system']['context']['textAlign']='right'),this['backgroundBorderColor']&&(ig['system']['context']['fillStyle']=this['backgroundBorderColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa-0x5,ig['system']['width'],this['backgroundHeight']+0xa)),this['backgroundColor']&&(ig['system']['context']['fillStyle']=this['backgroundColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa,ig['system']['width'],this['backgroundHeight'])),'undefined'==typeof wm&&(ig['system']['context']['fillStyle']=this['fontColor'],ig['system']['context']['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],ig['system']['context']['lineJoin']='round',ig['system']['context']['beginPath'](),this['_alignLeft']||this['_alignRight']?ig['system']['context']['strokeText'](this['text'],this['pos']['x'],this['pos']['y']+this['size']['y']):ig['system']['context']['strokeText'](this['text'],this['pos']['x']-ig['system']['context']['measureText'](this['text'])['width']/0x2,this['pos']['y']+this['size']['y']),ig['system']['context']['stroke']()),this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.popup')['requires']('impact.entity')['defines'](function(){
EntityPopup=ig['Entity']['extend']({
'_arrayButtons':[],'_arrayElements':[],'_posYBegin':0x5dc,'isShowingPopup':!0x1,'allowBlurBackground':!0x0,'time':0.1,'init':function(_0x2615b2,_0x3b4649,_0x3f17d5){
this['parent'](_0x2615b2,_0x3b4649,_0x3f17d5);

},'update':function(){
this['parent']();

},'spawnElements':function(){

},'draw':function(){
if(this['allowBlurBackground']&&this['isShowingPopup']){
var _0x36b076=ig['system']['context'];
_0x36b076['save'](),_0x36b076['fillStyle']='rgba(0,\x200,\x200,\x200.7)',_0x36b076['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x36b076['restore']();

}
},'showPopup':function(){
this['isShowingPopup']=!0x0,ig['soundHandler']['sfxPlayer']['play']('popup');
for(var _0x343046=0x0;
_0x343046<this['_arrayElements']['length'];
_0x343046++)this['goto'](this['_arrayElements'][_0x343046],this['_arrayElements'][_0x343046]['anchoredPositionX'],this['_arrayElements'][_0x343046]['anchoredPositionY']+this['_posYBegin']+0x32,this['time'],0x0,'show',null);

},'hidePopup':function(){
this['isShowingPopup']=!0x1,ig['soundHandler']['sfxPlayer']['play']('popup'),this['goto'](this['_arrayElements'][0x0],this['_arrayElements'][0x0]['anchoredPositionX'],this['_arrayElements'][0x0]['anchoredPositionY']-this['_posYBegin'],this['time'],0x0,'hide',this['removeAllElementFromArray']['bind'](this));
for(var _0x4d5767=0x1;
_0x4d5767<this['_arrayElements']['length'];
_0x4d5767++)this['goto'](this['_arrayElements'][_0x4d5767],this['_arrayElements'][_0x4d5767]['anchoredPositionX'],this['_arrayElements'][_0x4d5767]['anchoredPositionY']-this['_posYBegin'],this['time'],0x0,'hide',null);

},'addElementToArray':function(_0x3bd24e){
this['_arrayElements']['push'](_0x3bd24e);

},'removeAllElementFromArray':function(){
for(;
0x0<this['_arrayElements']['length'];
)this['_arrayElements']['pop']()['kill']();
this['kill']();

},'addButtonToArray':function(_0x14c527){
this['_arrayButtons']['push'](_0x14c527);

},'removeAllButtonFromArray':function(){
for(;
0x0<this['_arrayButtons']['length'];
)this['_arrayButtons']['pop']()['kill']();

},'enableAllbuttons':function(){
for(var _0x271190=0x0;
_0x271190<this['_arrayButtons']['length'];
_0x271190++)this['_arrayButtons'][_0x271190]['enableClick']();

},'disableAllButtons':function(){
for(var _0x5cb4ad=0x0;
_0x5cb4ad<this['_arrayButtons']['length'];
_0x5cb4ad++)this['_arrayButtons'][_0x5cb4ad]['disableClick']();

},'goto':function(_0x43a039,_0xedf341,_0x5a9143,_0x3a3f62,_0x505dec,_0x1281bb,_0x12bced){
_0x43a039['tween']({
'anchoredPositionY':_0x5a9143
},_0x3a3f62,{
'onComplete':function(){
'hide'==_0x1281bb&&_0x12bced&&_0x12bced();

}['bind'](_0x43a039),'delay':_0x505dec,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'gotoScale':function(_0x23054d,_0x9d91f0,_0x2980c8,_0x4c588c){
_0x23054d['tween']({
'scale':{
'x':_0x9d91f0,'y':_0x9d91f0
}
},_0x2980c8,{
'onUpdate':function(){
_0x23054d['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x23054d),'onComplete':function(){

}['bind'](_0x23054d),'delay':_0x4c588c,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.blur-background')['requires']('impact.entity')['defines'](function(){
EntityBlurBackground=ig['Entity']['extend']({
'init':function(_0x448209,_0x4f6f2e,_0x3e1545){
this['parent'](_0x448209,_0x4f6f2e,_0x3e1545);

},'draw':function(){
this['parent']();
var _0x18e3fa=ig['system']['context'];
_0x18e3fa['beginPath'](),_0x18e3fa['save'](),_0x18e3fa['fillStyle']='rgba(0,\x200,\x200,\x200.8)',_0x18e3fa['fillRect'](this['pos']['x'],this['pos']['y'],ig['system']['width'],ig['system']['height']),_0x18e3fa['fill'](),_0x18e3fa['restore'](),_0x18e3fa['closePath']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.panel')['requires']('impact.entity')['defines'](function(){
EntityPanel=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/panels/popup-panel.png',0x24e,0x295),'size':{
'x':0x24e,'y':0x295
},'init':function(_0x5d7ac9,_0x58b44a,_0x357e1c){
this['parent'](_0x5d7ac9,_0x58b44a,_0x357e1c),this['addAnim']('idle',0x1,[0x0]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.icons.sound-icon')['requires']('impact.entity')['defines'](function(){
EntitySoundIcon=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/sound-icon.png',0xc8,0xc8),'size':{
'x':0xc8,'y':0xc8
},'init':function(_0xa7e3ad,_0x3ed1ae,_0x5424e7){
this['parent'](_0xa7e3ad,_0x3ed1ae,_0x5424e7),this['addAnim']('on',0x1,[0x0]),this['addAnim']('off',0x1,[0x1]),this['initForEachTypeButton']();

},'initForEachTypeButton':function(){
this['_mode']=0x0<ig['soundHandler']['sfxPlayer']['getVolume']()?'on':'off',this['currentAnim']='on'==this['_mode']?this['anims']['on']:this['anims']['off'];

},'update':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.icons.music-icon')['requires']('impact.entity')['defines'](function(){
EntityMusicIcon=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/music-icon.png',0xc8,0xc8),'size':{
'x':0xc8,'y':0xc8
},'init':function(_0x25c021,_0xc20be8,_0x4655ba){
this['parent'](_0x25c021,_0xc20be8,_0x4655ba),this['addAnim']('on',0x1,[0x0]),this['addAnim']('off',0x1,[0x1]),this['initForEachTypeButton']();

},'initForEachTypeButton':function(){
this['_mode']=0x0<ig['soundHandler']['bgmPlayer']['getVolume']()?'on':'off',this['currentAnim']='on'==this['_mode']?this['anims']['on']:this['anims']['off'];

},'update':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.common-object')['requires']('impact.entity')['defines'](function(){
EntityCommonObject=ig['Entity']['extend']({
'isPaused':!0x1,'name':'common-object','currentAnim_ori':null,'init':function(_0x26dcd6,_0x25c04c,_0x5b7793){
this['parent'](_0x26dcd6,_0x25c04c,_0x5b7793);

},'setPause':function(){
this['isPaused']=!0x0;

},'setResume':function(){
this['isPaused']=!0x1;

},'hide':function(){
this['currentAnim']=null;

},'show':function(){
this['currentAnim']=this['currentAnim_ori'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.icons.tap-to-move-icon')['requires']('game.entities.ingame.common-object')['defines'](function(){
EntityTapToMoveIcon=EntityCommonObject['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/tap-to-move-icon.png',0x64,0x64),'size':{
'x':0x64,'y':0x64
},'init':function(_0x38a2a5,_0x1db580,_0x3d2c82){
this['parent'](_0x38a2a5,_0x1db580,_0x3d2c82),this['addAnim']('on',0.1,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]),this['addAnim']('off',0.1,[0x0]),this['initForEachTypeButton']();

},'initForEachTypeButton':function(){
this['_mode']=ig['game']['clickToMove']?'on':'off',this['currentAnim']='on'==this['_mode']?this['anims']['on']:this['anims']['off'];

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x11355a=ig['system']['context'];
_0x11355a['font']='bold\x2025px\x20worldsatwar',_0x11355a['fillStyle']='#98f732';
var _0x45592a=ig['ua']['mobile']?_STRINGS['Game']['TapToMove']:_STRINGS['Game']['ClickToMove'],_0x9ae0f7=_0x11355a['measureText'](_0x45592a)['width'];
_0x11355a['fillText'](_0x45592a,this['pos']['x']+(this['size']['x']-_0x9ae0f7)/0x2-ig['game']['screen']['x'],this['pos']['y']+0x69-ig['game']['screen']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.icons.frog')['requires']('impact.entity')['defines'](function(){
EntityFrog=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/panels/decoration-animation.png',0xc8,0xc8),'size':{
'x':0xc8,'y':0xc8
},'levelSinkingEffect':0xa,'timeTweenDown':0.1,'timeTweenUp':0.15,'init':function(_0x2eecf3,_0x24f9f4,_0xd6f18f){
this['parent'](_0x2eecf3,_0x24f9f4,_0xd6f18f),this['addAnim']('idle',0.1,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa,0xb]);

},'update':function(){
this['parent']();

},'setPosTween':function(){
this['tween']({
'anchoredPositionY':this['anchoredPositionY']+this['levelSinkingEffect']
},this['timeTweenDown'],{
'onComplete':function(){
this['returnPos']();

}['bind'](this),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'returnPos':function(){
this['tween']({
'anchoredPositionY':this['anchoredPositionY']-this['levelSinkingEffect']
},this['timeTweenUp'])['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.button.button-origin')['requires']('game.entities.buttons.button','plugins.scale')['defines'](function(){
EntityButtonOrigin=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'_enable':!0x0,'parentPopup':null,'typeObject':'button','levelSinkingEffect':0xa,'timeTweenDown':0.1,'timeTweenUp':0.15,'init':function(_0x480912,_0x32e983,_0x4d8144){
this['parent'](_0x480912,_0x32e983,_0x4d8144);

},'update':function(){
this['parent']();

},'check':function(){

},'clicked':function(){
this['_enable']&&(ig['soundHandler']['sfxPlayer']['volume'](ig['game']['sound']),ig['soundHandler']['sfxPlayer']['play']('clickButton'),this['controller']&&this['controller']['disableAllButtons'](),this['_enable']=!0x1,this['setPosTween'](this,this['anchoredPositionX'],this['anchoredPositionY']+this['levelSinkingEffect'],this['timeTweenDown'],0x0,this['returnPos']));

},'handleClick':function(){

},'enableClick':function(){
this['_enable']=!0x0,'moregames'==this['name']&&this['show']();

},'disableClick':function(){
this['_enable']=!0x1,'moregames'==this['name']&&this['hide']();

},'clicking':function(){

},'released':function(){

},'draw':function(){
this['parent']();

},'setPosTween':function(_0x3ed2e6,_0x59b661,_0x436486,_0x1f8d92,_0x370c25,_0x573778){
_0x3ed2e6['tween']({
'anchoredPositionY':_0x436486
},_0x1f8d92,{
'onComplete':function(){
_0x573778(_0x3ed2e6,_0x3ed2e6['levelSinkingEffect'],_0x3ed2e6['timeTweenUp']);

}['bind'](_0x3ed2e6),'delay':_0x370c25,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'returnPos':function(_0x26cc6a,_0x927fd5,_0x31c478){
_0x26cc6a['tween']({
'anchoredPositionY':_0x26cc6a['anchoredPositionY']-_0x927fd5
},_0x31c478,{
'onComplete':function(){
_0x26cc6a['_enable']=!0x0,_0x26cc6a['handleClick']();

}['bind'](_0x26cc6a),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.button.onoff-button-music')['requires']('game.entities.button.button-origin')['defines'](function(){
EntityOnOffButtonMusic=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/onoff-button.png',0xa8,0x48),'size':{
'x':0xa8,'y':0x48
},'_mode':null,'levelSinkingEffect':0x0,'timeTweenDown':0.01,'timeTweenUp':0.01,'init':function(_0x3a0b29,_0xbfbf3a,_0x4b2229){
this['parent'](_0x3a0b29,_0xbfbf3a,_0x4b2229),this['addAnim']('on',0x1,[0x0]),this['addAnim']('off',0x1,[0x1]),this['initForEachTypeButton']();

},'initForEachTypeButton':function(){
this['_mode']=0x0<ig['soundHandler']['bgmPlayer']['getVolume']()?'on':'off',this['currentAnim']='on'==this['_mode']?this['anims']['on']:this['anims']['off'],this['icon']='musicIcon';

},'update':function(){
this['parent']();

},'clicked':function(){
this['parent'](),this['_enable']=!0x1;

},'handleClick':function(){
this['parent'](),this['_enable']=!0x0,'on'==this['_mode']?(this['_mode']='off',this['currentAnim']=this['anims']['off'],this['saveState'](0x0)):(this['_mode']='on',this['currentAnim']=this['anims']['on'],this['saveState'](0x1)),this['_parent'][this['icon']]['initForEachTypeButton']();

},'saveState':function(_0x503f3c){
ig['soundHandler']['bgmPlayer']['volume'](_0x503f3c),ig['game']['music']=_0x503f3c,ig['game']['saveData']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.button.onoff-button-sfx')['requires']('game.entities.button.onoff-button-music')['defines'](function(){
EntityOnOffButtonSfx=EntityOnOffButtonMusic['extend']({
'init':function(_0xe92880,_0x56518a,_0x4eef2f){
this['parent'](_0xe92880,_0x56518a,_0x4eef2f);

},'initForEachTypeButton':function(){
this['_mode']=0x0<ig['soundHandler']['sfxPlayer']['getVolume']()?'on':'off',this['currentAnim']='on'==this['_mode']?this['anims']['on']:this['anims']['off'],this['icon']='soundIcon';

},'saveState':function(_0x56198d){
ig['soundHandler']['sfxPlayer']['volume'](_0x56198d),ig['game']['sound']=_0x56198d,ig['game']['saveData']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.button.button-change-mode')['requires']('game.entities.button.button-origin')['defines'](function(){
EntityButtonChangeMode=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/onoff-button.png',0xa8,0x48),'size':{
'x':0xa8,'y':0x48
},'levelSinkingEffect':0x1,'timeTweenDown':0.001,'timeTweenUp':0.001,'init':function(_0x4c93f8,_0x22fbb3,_0x3ab2bd){
this['parent'](_0x4c93f8,_0x22fbb3,_0x3ab2bd),this['addAnim']('on',0x1,[0x0]),this['addAnim']('off',0x1,[0x1]),this['initForEachTypeButton']();

},'initForEachTypeButton':function(){
this['_mode']=ig['game']['clickToMove']?'on':'off',this['currentAnim']='on'==this['_mode']?this['anims']['on']:this['anims']['off'];

},'update':function(){
this['parent']();

},'clicked':function(){
this['parent'](),this['_enable']=!0x1;

},'handleClick':function(){
this['parent'](),this['_enable']=!0x0,'on'==this['_mode']?(this['_mode']='off',this['currentAnim']=this['anims']['off'],ig['game']['GameController']&&(ig['game']['GameController']['clickToMoveMode']=!0x1)):(this['_mode']='on',this['currentAnim']=this['anims']['on'],ig['game']['GameController']&&(ig['game']['GameController']['clickToMoveMode']=!0x0)),this['saveState'](),this['_parent']['clickToMove']['initForEachTypeButton']();

},'saveState':function(){
ig['game']['clickToMove']='on'==this['_mode']?!0x0:!0x1,ig['game']['saveData']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.common-sound-popup')['requires']('game.entities.popups.popup','game.entities.text','game.entities.popups.blur-background','game.entities.popups.panel','game.entities.icons.sound-icon','game.entities.icons.music-icon','game.entities.icons.tap-to-move-icon','game.entities.icons.frog','game.entities.button.onoff-button-music','game.entities.button.onoff-button-sfx','game.entities.button.button-change-mode')['defines'](function(){
EntityCommonSoundPopup=EntityPopup['extend']({
'namePopup':'common-sound','allowBlurBackground':!0x1,'init':function(_0x43f961,_0x39f3e5,_0x4d6b21){
this['parent'](_0x43f961,_0x39f3e5,_0x4d6b21),this['spawnElements']();

},'update':function(){
this['parent']();

},'spawnElements':function(){
this['parent'](),this['blurBg']=ig['game']['spawnEntity'](EntityBlurBackground,0x0,0x0,{
'zIndex':this['zIndex']+0x1
}),this['panel']=ig['game']['spawnEntity'](EntityPanel,this['x'],this['y'],{
'zIndex':this['zIndex']+0x1
}),this['panel']['setScale'](0.9,0.9),this['subtitle']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'text':'COMMON\x20SOUND\x20POPUP','fontColor':'#95f05a','fontSize':0x50,'zIndex':this['panel']['zIndex']+0x1,'fontWeight':'normal'
}),this['title']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'text':'COMMON\x20SOUND\x20POPUP','fontColor':'#013b10','fontSize':0x50,'zIndex':this['panel']['zIndex']+0x1,'fontWeight':'normal'
}),this['frog']=ig['game']['spawnEntity'](EntityFrog,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x1
}),this['soundIcon']=ig['game']['spawnEntity'](EntitySoundIcon,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x1
}),this['musicIcon']=ig['game']['spawnEntity'](EntityMusicIcon,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x1
}),this['soundButton']=ig['game']['spawnEntity'](EntityOnOffButtonSfx,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x1,'_parent':this
}),this['musicButton']=ig['game']['spawnEntity'](EntityOnOffButtonMusic,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x1,'_parent':this
}),this['clickToMove']=ig['game']['spawnEntity'](EntityTapToMoveIcon,-0x3e7,-0x3e7,{
'zIndex':this['zIndex']+0x1
}),this['clickToMoveBtn']=ig['game']['spawnEntity'](EntityButtonChangeMode,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x1,'_parent':this
}),this['soundIcon']['setScale'](0.6,0.6),this['musicIcon']['setScale'](0.6,0.6),this['soundButton']['setScale'](0.6,0.6),this['musicButton']['setScale'](0.6,0.6),this['clickToMoveBtn']['setScale'](0.6,0.6),this['frog']['setAnchoredPosition'](-this['frog']['size']['x']/0x2+0xa,-this['panel']['size']['y']/0x2-this['_posYBegin']-0xc1,'center-middle'),this['panel']['setAnchoredPosition'](-this['panel']['size']['x']/0x2,-this['panel']['size']['y']/0x2-this['_posYBegin'],'center-middle'),this['subtitle']['setAnchoredPosition'](0x0,this['panel']['anchoredPositionY']+0x6e,'center-middle'),this['title']['setAnchoredPosition'](0x0,this['panel']['anchoredPositionY']+0x6e,'center-middle'),this['soundIcon']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0xe6,this['panel']['anchoredPositionY']+0xf0,'center-middle'),this['musicIcon']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0xe6,this['panel']['anchoredPositionY']+0x15e,'center-middle'),this['soundButton']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0x1cc,this['panel']['anchoredPositionY']+0xdc,'center-middle'),this['musicButton']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0x1cc,this['panel']['anchoredPositionY']+0x154,'center-middle'),this['clickToMove']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0x8c,this['panel']['anchoredPositionY']+0x104,'center-middle'),this['clickToMoveBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0x118,this['panel']['anchoredPositionY']+0x12a,'center-middle'),this['addElementToArray'](this['blurBg']),this['addElementToArray'](this['panel']),this['addElementToArray'](this['frog']),this['addElementToArray'](this['subtitle']),this['addElementToArray'](this['title']),this['addElementToArray'](this['soundIcon']),this['addElementToArray'](this['musicIcon']),this['addElementToArray'](this['soundButton']),this['addElementToArray'](this['musicButton']),this['addElementToArray'](this['clickToMove']),this['addElementToArray'](this['clickToMoveBtn']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.button.continue-button')['requires']('game.entities.button.button-origin')['defines'](function(){
EntityContinueButton=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/continue-button.png',0xa6,0x58),'size':{
'x':0xa6,'y':0x58
},'init':function(_0x303dc2,_0xb3b289,_0x833751){
this['parent'](_0x303dc2,_0xb3b289,_0x833751),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'clicked':function(){
this['parent'](),this['_enable']=!0x1;

},'handleClick':function(){
this['parent'](),this['controller']['hidePausePopup'](),this['controller']['resumeGame']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.button.replay-button')['requires']('game.entities.button.button-origin')['defines'](function(){
EntityReplayButton=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/restart-button.png',0x88,0x58),'size':{
'x':0x88,'y':0x58
},'init':function(_0x5bbb43,_0x2e6856,_0x423847){
this['parent'](_0x5bbb43,_0x2e6856,_0x423847),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'handleClick':function(){
this['parent'](),ig['game']['director']['jumpTo'](LevelGame);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.button.home-button')['requires']('game.entities.button.button-origin')['defines'](function(){
EntityHomeButton=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/home-button.png',0x88,0x58),'size':{
'x':0x88,'y':0x58
},'init':function(_0x590439,_0x1f8518,_0x17c74d){
this['parent'](_0x590439,_0x1f8518,_0x17c74d),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'clicked':function(){
this['parent'](),this['_enable']=!0x1;

},'handleClick':function(){
this['parent'](),'result'==this['parentPopup']?(this['controller']['hideResultPanel']&&this['controller']['hideResultPanel'](),ig['game']['director']['jumpTo'](LevelMenu)):'settings'==this['parentPopup']?this['controller']['hideSettingsPopup']&&this['controller']['hideSettingsPopup']():'pause'==this['parentPopup']&&(this['controller']['hidePausePopup']&&this['controller']['hidePausePopup'](),ig['game']['director']['jumpTo'](LevelMenu));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.button.shop-button')['requires']('game.entities.button.button-origin')['defines'](function(){
EntityShopButton=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/shop-button.png',0x88,0x58),'size':{
'x':0x88,'y':0x58
},'init':function(_0x450cc4,_0x497c0d,_0x5ac901){
this['parent'](_0x450cc4,_0x497c0d,_0x5ac901),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'handleClick':function(){
this['parent'](),this['controller']['showShopPopup']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.pause-popup')['requires']('game.entities.popups.common-sound-popup','game.entities.button.continue-button','game.entities.button.replay-button','game.entities.button.home-button','game.entities.button.shop-button')['defines'](function(){
EntityPausePopup=EntityCommonSoundPopup['extend']({
'namePopup':'pause','init':function(_0x2fadc5,_0x588aac,_0x37de70){
this['parent'](_0x2fadc5,_0x588aac,_0x37de70);

},'update':function(){
this['parent']();

},'spawnElements':function(){
this['parent'](),this['title']['text']=_STRINGS['Game']['Paused'],this['subtitle']['text']=_STRINGS['Game']['Paused'],this['continueButton']=ig['game']['spawnEntity'](EntityContinueButton,this['x'],this['y'],{
'controller':this['controller'],'parentPopup':this['namePopup'],'zIndex':this['panel']['zIndex']+0x1
}),this['replayButton']=ig['game']['spawnEntity'](EntityReplayButton,this['x'],this['y'],{
'controller':this['controller'],'parentPopup':this['namePopup'],'zIndex':this['panel']['zIndex']+0x1
}),this['homeButton']=ig['game']['spawnEntity'](EntityHomeButton,this['x'],this['y'],{
'controller':this['controller'],'parentPopup':this['namePopup'],'zIndex':this['panel']['zIndex']+0x1
}),this['shopButton']=ig['game']['spawnEntity'](EntityShopButton,this['x'],this['y'],{
'controller':this['controller'],'parentPopup':this['namePopup'],'zIndex':this['panel']['zIndex']+0x1
}),this['continueButton']['setScale'](0x1,0x1),this['replayButton']['setScale'](0x1,0x1),this['homeButton']['setScale'](0x1,0x1),this['shopButton']['setScale'](0x1,0x1);
var _0x3dd386=0x64+0x3*this['homeButton']['size']['x'];
this['panel']['anchoredPositionY']=-(this['panel']['size']['y']+this['homeButton']['size']['y']+0x1e)/0x2-this['_posYBegin'],this['title']['anchoredPositionY']=this['panel']['anchoredPositionY']+0x69,this['subtitle']['anchoredPositionY']=this['panel']['anchoredPositionY']+0x6c,this['soundIcon']['anchoredPositionX']=this['panel']['anchoredPositionX']+0x82,this['soundIcon']['anchoredPositionY']=this['panel']['anchoredPositionY']+0x96,this['musicIcon']['anchoredPositionX']=this['panel']['anchoredPositionX']+0x82,this['musicIcon']['anchoredPositionY']=this['panel']['anchoredPositionY']+0xeb,this['soundButton']['anchoredPositionX']=this['panel']['anchoredPositionX']+0x118,this['soundButton']['anchoredPositionY']=this['panel']['anchoredPositionY']+0xbc,this['musicButton']['anchoredPositionX']=this['panel']['anchoredPositionX']+0x118,this['musicButton']['anchoredPositionY']=this['panel']['anchoredPositionY']+0x110,this['homeButton']['setAnchoredPosition'](0.5*-_0x3dd386,this['panel']['anchoredPositionY']+this['panel']['size']['y']+0x1e,'center-middle'),this['replayButton']['setAnchoredPosition'](this['homeButton']['anchoredPositionX']+this['homeButton']['size']['x']+0x32,this['panel']['anchoredPositionY']+this['panel']['size']['y']+0x1e,'center-middle'),this['shopButton']['setAnchoredPosition'](this['replayButton']['anchoredPositionX']+this['replayButton']['size']['x']+0x32,this['panel']['anchoredPositionY']+this['panel']['size']['y']+0x1e,'center-middle'),this['continueButton']['setAnchoredPosition'](0.5*-this['continueButton']['size']['x'],this['panel']['anchoredPositionY']+this['panel']['size']['y']-0x82,'center-middle'),this['addElementToArray'](this['continueButton']),this['addElementToArray'](this['replayButton']),this['addElementToArray'](this['homeButton']),this['addElementToArray'](this['shopButton']),this['addButtonToArray'](this['continueButton']),this['addButtonToArray'](this['replayButton']),this['addButtonToArray'](this['homeButton']),this['addButtonToArray'](this['shopButton']),this['controller']['pauseGame']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.result-popup')['requires']('game.entities.popups.popup','game.entities.popups.panel','game.entities.button.replay-button','game.entities.button.home-button','game.entities.popups.blur-background')['defines'](function(){
EntityResultPopup=EntityPopup['extend']({
'namePopup':'result','allowBlurBackground':!0x1,'init':function(_0x4b7b4f,_0x32525a,_0x1be345){
this['parent'](_0x4b7b4f,_0x32525a,_0x1be345),this['spawnElements']();

},'update':function(){
this['parent']();

},'spawnElements':function(){
this['parent'](),this['blurBg']=ig['game']['spawnEntity'](EntityBlurBackground,0x0,0x0,{
'zIndex':this['zIndex']+0x1
}),this['panel']=ig['game']['spawnEntity'](EntityPanel,this['x'],this['y'],{
'zIndex':this['zIndex']+0x1
}),this['panel']['setScale'](0.9,0.9),this['subtitle']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'text':_STRINGS['Game']['GameOver'],'fontColor':'#95f05a','fontSize':0x46,'zIndex':this['panel']['zIndex']+0x1,'fontWeight':'normal'
}),this['title']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'text':_STRINGS['Game']['GameOver'],'fontColor':'#013b10','fontSize':0x46,'zIndex':this['panel']['zIndex']+0x1,'fontWeight':'normal'
}),this['scoreText']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'text':_STRINGS['Game']['Score'],'fontColor':'#003613','fontSize':0x3c,'zIndex':this['panel']['zIndex']+0x1,'fontWeight':'normal'
}),this['score']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'text':this['currentScore'],'fontColor':'#b8fe05','fontSize':0x3c,'zIndex':this['panel']['zIndex']+0x1,'fontWeight':'normal'
}),this['bestText']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'text':_STRINGS['Game']['Best'],'fontColor':'#003613','fontSize':0x3c,'zIndex':this['panel']['zIndex']+0x1,'fontWeight':'normal'
});
var _0x1c663d=this['checkAndGetHighScore'](this['currentScore']);
this['best']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'text':_0x1c663d,'fontColor':'#b8fe05','fontSize':0x3c,'zIndex':this['panel']['zIndex']+0x1,'fontWeight':'normal'
}),this['homeButton']=ig['game']['spawnEntity'](EntityHomeButton,this['x'],this['y'],{
'controller':this['controller'],'parentPopup':this['namePopup']
}),this['replayButton']=ig['game']['spawnEntity'](EntityReplayButton,this['x'],this['y'],{
'controller':this['controller'],'parentPopup':this['namePopup']
}),this['homeButton']['setScale'](0x1,0x1),this['replayButton']['setScale'](0x1,0x1),this['panel']['setAnchoredPosition'](-this['panel']['size']['x']/0x2,-(this['panel']['size']['y']+this['homeButton']['size']['y']+0x1e)/0x2-this['_posYBegin'],'center-middle'),this['title']['setAnchoredPosition'](0x0,this['panel']['anchoredPositionY']+0x6e,'center-middle'),this['subtitle']['setAnchoredPosition'](0x0,this['panel']['anchoredPositionY']+0x71,'center-middle'),this['scoreText']['setAnchoredPosition'](0x0,this['panel']['anchoredPositionY']+0xc8,'center-middle'),this['score']['setAnchoredPosition'](0x0,this['panel']['anchoredPositionY']+0x104,'center-middle'),this['bestText']['setAnchoredPosition'](0x0,this['panel']['anchoredPositionY']+0x140,'center-middle'),this['best']['setAnchoredPosition'](0x0,this['panel']['anchoredPositionY']+0x17c,'center-middle'),this['homeButton']['setAnchoredPosition'](-this['homeButton']['size']['x']/0x2-0x78,this['panel']['anchoredPositionY']+this['panel']['size']['y']-0x82,'center-middle'),this['replayButton']['setAnchoredPosition'](-this['replayButton']['size']['x']/0x2+0x78,this['panel']['anchoredPositionY']+this['panel']['size']['y']-0x82,'center-middle'),this['addElementToArray'](this['blurBg']),this['addElementToArray'](this['panel']),this['addElementToArray'](this['subtitle']),this['addElementToArray'](this['title']),this['addElementToArray'](this['scoreText']),this['addElementToArray'](this['score']),this['addElementToArray'](this['bestText']),this['addElementToArray'](this['best']),this['addElementToArray'](this['replayButton']),this['addElementToArray'](this['homeButton']);

},'checkAndGetHighScore':function(_0x129f52){
var _0x4fa607=ig['game']['highScore'];
return _0x129f52>_0x4fa607&&(ig['game']['highScore']=_0x129f52,ig['game']['saveData'](),_0x4fa607=_0x129f52),_0x4fa607;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.inshop.button-select')['requires']('game.entities.button.button-origin')['defines'](function(){
EntityButtonSelect=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/select-button.png',0x68,0x34),'size':{
'x':0x68,'y':0x34
},'stateLock':!0x0,'init':function(_0x3a2e78,_0x42fa66,_0x10499f){
this['parent'](_0x3a2e78,_0x42fa66,_0x10499f),this['addAnim']('idle',0x1,[0x0]),this['initObject']();

},'initObject':function(){
this['textButton']=ig['game']['spawnEntity'](EntityText,this['pos']['x'],this['pos']['y'],{
'text':_STRINGS['Game']['Unlock'],'fontColor':'white','fontSize':0x16,'zIndex':this['zIndex']+0x1,'fontWeight':'normal'
}),this['unlock']();

},'update':function(){
this['parent'](),this['updateTextPosition']();

},'updateTextPosition':function(){
this['textButton']['pos']['x']=this['pos']['x']+this['size']['x']/0x2,this['textButton']['pos']['y']=this['pos']['y'];

},'clicked':function(){
this['stateLock']&&!0x1==this['checkEnoughCoin']()||this['parent']();

},'handleClick':function(){
this['parent']();
if(this['onClickCallBack'])this['onClickCallBack']();

},'changeState':function(_0x283b90){
!0x0==_0x283b90?(this['stateLock']=!0x0,this['textButton']['text']=_STRINGS['Game']['Unlock']):(this['stateLock']=!0x1,this['textButton']['text']=_STRINGS['Game']['Select']);

},'unlock':function(){
this['stateLock']=!0x1,this['textButton']['text']=_STRINGS['Game']['Select'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.inshop.button-back')['requires']('game.entities.button.button-origin')['defines'](function(){
EntityButtonBack=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/home-button.png',0x88,0x58),'size':{
'x':0x88,'y':0x58
},'init':function(_0x428921,_0x58b26a,_0x33088b){
this['parent'](_0x428921,_0x58b26a,_0x33088b),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'clicked':function(){
this['parent'](),this['_parent']&&this['_parent']['disableAllButtons']();

},'handleClick':function(){
this['parent'](),'shop-popup'==this['parentPopup']&&this['controller']['hideShopPopup']&&this['controller']['hideShopPopup']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.inshop.button-left')['requires']('game.entities.button.button-origin')['defines'](function(){
EntityButtonLeft=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/left-button.png',0x30,0x2c),'size':{
'x':0x30,'y':0x2c
},'callBack':null,'enable':!0x0,'init':function(_0x3337b1,_0x42eefc,_0x54b813){
this['parent'](_0x3337b1,_0x42eefc,_0x54b813),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'handleClick':function(){
this['parent'](),this['callBack']&&this['callBack']();

},'hide':function(){
this['currentAnim']&&(this['_enable']=!0x1,this['currentAnim']['alpha']=0x0);

},'show':function(){
this['currentAnim']&&(this['_enable']=!0x0,this['currentAnim']['alpha']=0x1);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.inshop.button-right')['requires']('game.entities.button.button-origin')['defines'](function(){
EntityButtonRight=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/right-button.png',0x30,0x2c),'size':{
'x':0x30,'y':0x2c
},'callBack':null,'init':function(_0x1a7c3e,_0x485a69,_0x3d8c54){
this['parent'](_0x1a7c3e,_0x485a69,_0x3d8c54),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'handleClick':function(){
this['parent'](),this['callBack']&&this['callBack']();

},'hide':function(){
this['currentAnim']&&(this['_enable']=!0x1,this['currentAnim']['alpha']=0x0);

},'show':function(){
this['currentAnim']&&(this['_enable']=!0x0,this['currentAnim']['alpha']=0x1);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.icons.coin-icon')['requires']('game.entities.ingame.common-object')['defines'](function(){
EntityCoinIcon=EntityCommonObject['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/icons/coin-icon.png',0x5a,0x5a),'size':{
'x':0x5a,'y':0x5a
},'init':function(_0x19fcbc,_0x428017,_0x17d322){
this['parent'](_0x19fcbc,_0x428017,_0x17d322),this['addAnim']('idle',0x1,[0x0]),this['currentAnim_ori']=this['currentAnim'];

},'update':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.icons.lock-icon')['requires']('game.entities.ingame.common-object')['defines'](function(){
EntityLockIcon=EntityCommonObject['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/icons/lock-icon.png',0x3c,0x3c),'size':{
'x':0x3c,'y':0x3c
},'init':function(_0x355066,_0x15f646,_0x1ca89c){
this['parent'](_0x355066,_0x15f646,_0x1ca89c),this['addAnim']('idle',0x1,[0x0]),this['currentAnim_ori']=this['currentAnim'];

},'update':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.inshop.shop-background')['requires']('game.entities.ingame.common-object')['defines'](function(){
EntityShopBackground=EntityCommonObject['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/background/shop-display.png',0xc8,0xd0),'size':{
'x':0xc8,'y':0xd0
},'init':function(_0x19a810,_0x4f80b2,_0x2242e0){
this['parent'](_0x19a810,_0x4f80b2,_0x2242e0),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.inshop.charactor-item')['requires']('game.entities.ingame.common-object')['defines'](function(){
EntityCharactorItem=EntityCommonObject['extend']({
'animSheets':{
'locks':{
'bear':new ig['AnimationSheet']('media/graphics/sprites/characters/bear.png',0xc8,0xc8),'mammoth':new ig['AnimationSheet']('media/graphics/sprites/characters/mammoth.png',0xc8,0xc8),'penguin':new ig['AnimationSheet']('media/graphics/sprites/characters/penguin.png',0xc8,0xc8),'walrus':new ig['AnimationSheet']('media/graphics/sprites/characters/walrus.png',0xc8,0xc8),'wolf':new ig['AnimationSheet']('media/graphics/sprites/characters/wolf.png',0xc8,0xc8)
},'unlocks':{
'bear':new ig['AnimationSheet']('media/graphics/sprites/characters/bear.png',0xc8,0xc8),'mammoth':new ig['AnimationSheet']('media/graphics/sprites/characters/mammoth.png',0xc8,0xc8),'penguin':new ig['AnimationSheet']('media/graphics/sprites/characters/penguin.png',0xc8,0xc8),'walrus':new ig['AnimationSheet']('media/graphics/sprites/characters/walrus.png',0xc8,0xc8),'wolf':new ig['AnimationSheet']('media/graphics/sprites/characters/wolf.png',0xc8,0xc8)
}
},'size':{
'x':0xc8,'y':0xc8
},'name':'set_in_parent','unlock':!0x1,'price':0x0,'init':function(_0x4e2f70,_0x5bfd46,_0x206519){
this['parent'](_0x4e2f70,_0x5bfd46,_0x206519),this['initData'](),this['addAnim']('idle',0x1,[0x0]),this['currentAnim_ori']=this['currentAnim'];

},'initData':function(){
this['animSheet']=this['unlock']?this['animSheets']['unlocks'][this['name']]:this['animSheets']['locks'][this['name']];

},'update':function(){
this['parent']();

},'getPrice':function(){
return this['price'];

},'getName':function(){
return this['name'];

},'isLock':function(){
return!this['unlock'];

},'setUnlock':function(){
this['unlock']=!0x0,this['animSheet']['image']=this['animSheets']['unlocks'][this['name']]['image'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.shop-popup')['requires']('game.entities.popups.popup','game.entities.popups.panel','game.entities.inshop.button-select','game.entities.inshop.button-back','game.entities.inshop.button-left','game.entities.inshop.button-right','game.entities.icons.coin-icon','game.entities.icons.lock-icon','game.entities.inshop.shop-background','game.entities.inshop.charactor-item')['defines'](function(){
EntityShopPopup=EntityPopup['extend']({
'namePopup':'shop-popup','listItems':[],'currentItemShown':0x0,'currentCoins':0x0,'init':function(_0x46471f,_0x9f5ebc,_0x42f6a4){
this['parent'](_0x46471f,_0x9f5ebc,_0x42f6a4),this['initData'](),this['spawnUIs'](),this['spawnListItems'](),ig['game']['sortEntitiesDeferred']();

},'initData':function(){
this['currentCoins']=ig['game']['coin'];

},'update':function(){
this['parent']();

},'spawnUIs':function(){
this['parent'](),this['panel']=ig['game']['spawnEntity'](EntityPanel,this['x'],this['y'],{
'zIndex':this['zIndex']+0x1
}),this['shopbg']=ig['game']['spawnEntity'](EntityShopBackground,this['x'],this['y'],{
'zIndex':this['zIndex']+0x2
}),this['shopbg']['setScale'](1.25,1.25),this['subtitle']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'text':_STRINGS['Game']['Shop'],'fontColor':'#95f05a','fontSize':0x50,'zIndex':this['panel']['zIndex']+0x1,'fontWeight':'normal'
}),this['title']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'text':_STRINGS['Game']['Shop'],'fontColor':'#013b10','fontSize':0x50,'zIndex':this['panel']['zIndex']+0x1,'fontWeight':'normal'
}),this['nameObject']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'text':'BEAR','fontColor':'black','fontSize':0x28,'zIndex':this['zIndex']+0x19
}),this['backButton']=ig['game']['spawnEntity'](EntityButtonBack,this['x'],this['y'],{
'controller':this['controller'],'parentPopup':this['namePopup'],'zIndex':this['zIndex']+0x19,'_parent':this
}),this['backButton']['setScale'](0x1,0x1),this['leftButton']=ig['game']['spawnEntity'](EntityButtonLeft,this['x'],this['y'],{
'controller':this['controller'],'parentPopup':this['namePopup'],'zIndex':this['panel']['zIndex']+0x19,'callBack':this['showBeforeItem']['bind'](this)
}),this['rightButton']=ig['game']['spawnEntity'](EntityButtonRight,this['x'],this['y'],{
'controller':this['controller'],'parentPopup':this['namePopup'],'zIndex':this['zIndex']+0x19,'callBack':this['showNextItem']['bind'](this)
}),this['selectButton']=ig['game']['spawnEntity'](EntityButtonSelect,this['x'],this['y'],{
'controller':this['controller'],'parentPopup':this['namePopup'],'zIndex':this['zIndex']+0x19,'onClickCallBack':this['onClickSelect']['bind'](this),'checkEnoughCoin':this['checkEnoughCoin']['bind'](this),'_parent':this
}),this['selectButton']['setScale'](1.1,1.1),this['coinText']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'text':this['currentCoins'],'fontColor':'#9bff00','fontSize':0x46,'subColor':'#0ba545','zIndex':this['zIndex']+0x7d,'_alignLeft':!0x0,'fontWeight':'normal'
}),this['coinIcon']=ig['game']['spawnEntity'](EntityCoinIcon,this['x'],this['y'],{
'zIndex':this['zIndex']+0x19
}),this['coinIcon']['setScale'](0.9,0.9),this['lockIcon']=ig['game']['spawnEntity'](EntityLockIcon,this['x'],this['y'],{
'zIndex':this['zIndex']+0x19
}),this['lockIcon']['setScale'](1.2,1.2),this['panel']['setAnchoredPosition'](-this['panel']['size']['x']/0x2,-this['panel']['size']['y']/0x2-this['backButton']['size']['y']/0x2-this['_posYBegin'],'center-middle'),this['title']['setAnchoredPosition'](0x0,this['panel']['anchoredPositionY']+0x69,'center-middle'),this['subtitle']['setAnchoredPosition'](0x0,this['panel']['anchoredPositionY']+0x6c,'center-middle'),this['backButton']['setAnchoredPosition'](-this['backButton']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-0x82,'center-middle'),this['leftButton']['setAnchoredPosition'](this['panel']['anchoredPositionX']+0x64,-0x64-this['_posYBegin'],'center-middle'),this['rightButton']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']-this['rightButton']['size']['x']-0x64,-0x64-this['_posYBegin'],'center-middle'),this['shopbg']['setAnchoredPosition'](-this['shopbg']['size']['x']/0x2,-0xd2-this['_posYBegin'],'center-middle'),this['selectButton']['setAnchoredPosition'](-this['selectButton']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-2.3*this['selectButton']['size']['x'],'center-middle'),this['coinIcon']['setAnchoredPosition'](-this['coinIcon']['size']['x']-0x14,0x0-this['_posYBegin'],'top-center'),this['coinText']['setAnchoredPosition'](-this['coinIcon']['size']['x']+0x46,0x22-this['_posYBegin'],'top-center'),this['lockIcon']['setAnchoredPosition'](-this['lockIcon']['size']['x']/0x2,-0xc8-this['_posYBegin'],'center-middle'),this['addElementToArray'](this['panel']),this['addElementToArray'](this['title']),this['addElementToArray'](this['subtitle']),this['addElementToArray'](this['backButton']),this['addElementToArray'](this['leftButton']),this['addElementToArray'](this['rightButton']),this['addElementToArray'](this['shopbg']),this['addElementToArray'](this['selectButton']),this['addElementToArray'](this['coinText']),this['addElementToArray'](this['coinIcon']),this['addElementToArray'](this['lockIcon']),this['handleButton']();

},'spawnListItems':function(){
for(var _0x331719=[!0x1,!0x1,!0x1,!0x1,!0x1],_0x467b75=ig['game']['activeCharacters'],_0x185173=0x0;
_0x185173<_0x467b75['length'];
_0x185173++)_0x331719[_0x467b75[_0x185173]]=!0x0;
for(var _0x467b75=['bear','mammoth','penguin','walrus','wolf'],_0x4d4371=[0x0,0x96,0x96,0x96,0x96],_0x185173=0x0;
0x5>_0x185173;
_0x185173++){
var _0x21c503=ig['game']['spawnEntity'](EntityCharactorItem,-0x270f,-0x270f,{
'name':_0x467b75[_0x185173],'unlock':_0x331719[_0x185173],'zIndex':this['zIndex']+0x1,'price':_0x4d4371[_0x185173],'zIndex':this['zIndex']+0x7d
});
_0x21c503['setScale'](1.1,1.1),this['listItems']['push'](_0x21c503);

}this['priceText']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'text':this['listItems'][this['currentItemShown']]['getPrice'](),'fontColor':'#9bff00','fontSize':0x28,'subColor':'#0ba545','zIndex':this['zIndex']+0x19,'fontWeight':'normal'
}),this['listItems'][0x0]['setAnchoredPosition'](-this['listItems'][0x0]['size']['x']/0x2,-this['listItems'][0x0]['size']['y']/0x2-0x6e-this['_posYBegin'],'center-middle'),this['addElementToArray'](this['listItems'][0x0]);
for(_0x185173=0x1;
0x5>_0x185173;
_0x185173++)this['listItems'][_0x185173]['setAnchoredPosition'](this['listItems'][_0x185173-0x1]['anchoredPositionX']+this['listItems'][_0x185173-0x1]['size']['x']+0x14,-this['listItems'][_0x185173]['size']['y']/0x2-0x6e-this['_posYBegin'],'center-middle'),this['addElementToArray'](this['listItems'][_0x185173]);
this['priceText']['setAnchoredPosition'](0x0,this['selectButton']['anchoredPositionY']-0x2d,'center-middle'),this['addElementToArray'](this['priceText']),this['itemsWillShow']();

},'showNextItem':function(){
if(this['currentItemShown']!=this['listItems']['length']-0x1){
for(var _0x508863=this['listItems']['length']-0x1;
0x0<_0x508863;
_0x508863--)this['move'](this['listItems'][_0x508863],this['listItems'][_0x508863-0x1]['anchoredPositionX'],this['listItems'][_0x508863-0x1]['anchoredPositionY']);
this['move'](this['listItems'][0x0],this['listItems'][0x0]['anchoredPositionX']-(this['listItems'][0x0]['size']['x']+0x14),-this['listItems'][0x0]['size']['y']/0x2-0x3c),this['currentItemShown']++;

}this['itemsWillShow'](),this['handleButton']();

},'showBeforeItem':function(){
if(0x0!=this['currentItemShown']){
for(var _0x35c8f5=0x0;
_0x35c8f5<this['listItems']['length']-0x1;
_0x35c8f5++)this['move'](this['listItems'][_0x35c8f5],this['listItems'][_0x35c8f5+0x1]['anchoredPositionX'],this['listItems'][_0x35c8f5+0x1]['anchoredPositionY']);
this['move'](this['listItems'][this['listItems']['length']-0x1],this['listItems'][this['listItems']['length']-0x1]['anchoredPositionX']+(this['listItems'][this['listItems']['length']-0x1]['size']['x']+0x14),-this['listItems'][this['listItems']['length']-0x1]['size']['y']/0x2-0x3c),this['currentItemShown']--;

}this['itemsWillShow'](),this['handleButton']();

},'move':function(_0x4252ce,_0x4cf45f,_0x103ac7){
_0x4252ce['tween']({
'anchoredPositionX':_0x4cf45f
},0.2,{
'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start'](),_0x4252ce['tween']({
'anchoredPositionY':_0x103ac7
},0.2,{
'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'itemsWillShow':function(){
for(var _0x5c7cd8=0x0;
_0x5c7cd8<this['listItems']['length'];
_0x5c7cd8++)_0x5c7cd8==this['currentItemShown']?this['listItems'][_0x5c7cd8]['show']():this['listItems'][_0x5c7cd8]['hide']();
this['iconWillShow']();

},'iconWillShow':function(){
var _0x2dc5a6=this['listItems'][this['currentItemShown']]['isLock']();
_0x2dc5a6?(this['lockIcon']['show'](),this['priceText']['text']=this['listItems'][this['currentItemShown']]['getPrice']()):(this['lockIcon']['hide'](),this['priceText']['text']=''),this['selectButton']['changeState'](_0x2dc5a6);

},'handleButton':function(){
0x0==this['currentItemShown']?this['leftButton']['hide']():this['currentItemShown']==this['listItems']['length']-0x1?this['rightButton']['hide']():(this['leftButton']['show'](),this['rightButton']['show']());

},'onClickSelect':function(){
var _0x56381c=this['listItems'][this['currentItemShown']];
if(!0x0==_0x56381c['isLock']()){
if(this['currentCoins']>=_0x56381c['getPrice']()){
_0x56381c['setUnlock'](),this['iconWillShow']();
if(this['currentCoins']==ig['game']['coin']){
var _0x45879d=ig['game']['coin']-_0x56381c['getPrice']();
this['resetCoins'](_0x45879d),ig['game']['coin']=_0x45879d,ig['game']['saveData']();

}ig['game']['activeCharacters']['push'](this['currentItemShown']),ig['game']['saveData'](),this['selectCurrentCharacter'](_0x56381c['getName']());

}
}else this['selectCurrentCharacter'](_0x56381c['getName']()),this['controller']['hideShopPopup']&&this['controller']['hideShopPopup']();

},'checkEnoughCoin':function(){
var _0x38004e=!0x1,_0xda3ed9=this['listItems'][this['currentItemShown']];
return!0x0==_0xda3ed9['isLock']()&&this['currentCoins']>=_0xda3ed9['getPrice']()&&(_0x38004e=!0x0),_0x38004e;

},'selectCurrentCharacter':function(_0x1b872b){
ig['game']['currentCharacter']=_0x1b872b,ig['game']['saveData'](),'gameplay'==this['controller']['namePage']&&this['controller']['changeCurrentCharacter'](_0x1b872b);

},'resetCoins':function(_0x5be338){
this['currentCoins']=_0x5be338,this['coinText']['text']=this['currentCoins'],ig['game']['GameController']&&ig['game']['GameController']['updateCoinText'](_0x5be338);

},'disableAllButtons':function(){
this['leftButton']&&this['leftButton']['disableClick'](),this['rightButton']&&this['rightButton']['disableClick'](),this['selectButton']&&this['selectButton']['disableClick'](),this['backButton']&&this['backButton']['disableClick']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.button.pause-button')['requires']('game.entities.button.button-origin')['defines'](function(){
EntityPauseButton=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/pause-button.png',0x88,0x58),'size':{
'x':0x88,'y':0x58
},'zIndex':0xa,'init':function(_0x1bc55f,_0x3aacd7,_0x13781e){
this['parent'](_0x1bc55f,_0x3aacd7,_0x13781e),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'clicked':function(){
this['parent'](),this['controller']&&(this['controller']['clickPauseBtn']=!0x0);

},'handleClick':function(){
this['parent'](),this['controller']['showPausePopup']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.component-object')['requires']('game.entities.ingame.common-object')['defines'](function(){
EntityComponentObject=EntityCommonObject['extend']({
'type':ig['Entity']['TYPE']['A'],'nameObject':'component-object','move':!0x1,'lineOnBg':0x0,'init':function(_0x3b6309,_0x12a821,_0x451c67){
this['parent'](_0x3b6309,_0x12a821,_0x451c67);

},'allowMove':function(){
this['move']=!0x0;

},'setLineOnBg':function(_0x148f98){
this['lineOnBg']=_0x148f98;

},'getLineOnBg':function(){
return this['lineOnBg'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.cars.car')['requires']('impact.entity','game.entities.ingame.component-object')['defines'](function(){
EntityCar=EntityComponentObject['extend']({
'nameObject':'car','imgs':[new ig['Image']('media/graphics/sprites/ingame/cars/car_0.png'),new ig['Image']('media/graphics/sprites/ingame/cars/car_1.png'),new ig['Image']('media/graphics/sprites/ingame/cars/car_2.png'),new ig['Image']('media/graphics/sprites/ingame/cars/car_3.png'),new ig['Image']('media/graphics/sprites/ingame/cars/car_4.png'),new ig['Image']('media/graphics/sprites/ingame/cars/car_5.png'),new ig['Image']('media/graphics/sprites/ingame/cars/car_6.png'),new ig['Image']('media/graphics/sprites/ingame/cars/car_7.png')],'indexCharactor':0x0,'goRight':!0x1,'maxSpeed':0x12c,'minSpeed':0xc8,'originSpeed':0x0,'line':0x0,'background':null,'offset':{
'x':0x14,'y':0x0
},'init':function(_0x50b9ce,_0x3abd7c,_0x1d908d){
this['parent'](_0x50b9ce,_0x3abd7c,_0x1d908d),_0x50b9ce=this['imgs'][this['indexCharactor']],this['animSheet']=new ig['AnimationSheet'](_0x50b9ce['path'],_0x50b9ce['width'],_0x50b9ce['height']),'platform'==this['car_name']?this['size']={
'x':_0x50b9ce['width']-0x1e,'y':_0x50b9ce['height']-0x1e
}:(this['size']={
'x':_0x50b9ce['width']-0x28,'y':_0x50b9ce['height']-0x50
},this['offset']={
'x':0x14,'y':0x28
}),this['addAnim']('idle',0x1,[0x0]),this['initData']();

},'update':function(){
this['parent'](),this['background']?this['goRight']?this['pos']['x']>ig['system']['width']/0x2+this['background']['size']['x']/0x2+0xc8&&(this['pos']['x']=ig['system']['width']/0x2-this['background']['size']['x']/0x2-0xc8):this['pos']['x']<ig['system']['width']/0x2-this['background']['size']['x']/0x2-0x12c&&(this['pos']['x']=ig['system']['width']/0x2+this['background']['size']['x']/0x2+0xc8):this['initData']();

},'initData':function(){
this['setMaxVel'](),this['background']=ig['game']['getEntitiesByType'](EntityBackground)[0x0];

},'setPause':function(){
this['parent'](),this['vel']['x']=0x0;

},'setResume':function(){
this['parent'](),this['vel']['x']=this['originSpeed'];

},'setMovement':function(){
var _0xede4aa=Math['random']()*this['maxSpeed']+this['minSpeed'],_0xede4aa=-_0xede4aa;
this['currentAnim']['flip']['x']=!0x1,this['goRight']&&('platform'!=this['car_name']&&(this['currentAnim']['flip']['x']=!0x0),_0xede4aa=-_0xede4aa),this['vel']['x']=_0xede4aa,this['originSpeed']=this['vel']['x'];

},'cloneFrom':function(_0x5331ee){
this['vel']['x']=_0x5331ee['vel']['x'],this['currentAnim']['flip']['x']=_0x5331ee['currentAnim']['flip']['x'],this['originSpeed']=this['vel']['x'];
var _0x3417f1=this['randomFloat'](0x190,0x226),_0x3417f1=_0x3417f1||0x190;
this['pos']['x']=this['goRight']?_0x5331ee['pos']['x']-_0x3417f1:_0x5331ee['pos']['x']+_0x3417f1;

},'randomFloat':function(_0x13d90e,_0x4cb19a){
return Math['random']()*(_0x4cb19a-_0x13d90e)+_0x13d90e;

},'setMaxVel':function(){
this['maxVel']={
'x':0x3e8,'y':0x3e8
};

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.cars.platform')['requires']('impact.entity','game.entities.ingame.cars.car')['defines'](function(){
EntityPlatform=EntityCar['extend']({
'imgs':[new ig['Image']('media/graphics/sprites/ingame/cars/platform-1.png'),new ig['Image']('media/graphics/sprites/ingame/cars/platform-2.png')],'indexCharactor':0x0,'goRight':!0x1,'maxSpeed':0xe6,'minSpeed':0x96,'car_name':'platform','offset':{
'x':0x12,'y':0xf
},'init':function(_0x554c97,_0x163f7f,_0x389c43){
this['parent'](_0x554c97,_0x163f7f,_0x389c43);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.coin-animation')['requires']('game.entities.ingame.component-object')['defines'](function(){
EntityCoinAnimation=EntityComponentObject['extend']({
'type':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ingame/coin-animation.png',0x32,0x32),'size':{
'x':0x32,'y':0x32
},'line':null,'name':'coin-animation','offset':{
'x':0x0,'y':0xf
},'init':function(_0x17c0a1,_0x484610,_0x3e4c92){
this['parent'](_0x17c0a1,_0x484610,_0x3e4c92),this['addAnim']('idle',0.1,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]);

},'inLine':function(_0x46251d){
this['line']=_0x46251d;

},'getLine':function(){
return this['line'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.trees.tree')['requires']('impact.entity')['defines'](function(){
EntityTree=ig['Entity']['extend']({
'imgs':{
0x1:new ig['Image']('media/graphics/sprites/ingame/decoration-1.png'),0x2:new ig['Image']('media/graphics/sprites/ingame/decoration-2.png')
},'indexAnim':0x1,'init':function(_0x1cb63c,_0x1e8574,_0x425f8d){
this['parent'](_0x1cb63c,_0x1e8574,_0x425f8d),this['initData'](),this['addAnim']('idle',0x1,[0x0]);

},'initData':function(){
var _0x2bbbeb=this['imgs'][this['indexAnim']];
this['animSheet']=new ig['AnimationSheet'](_0x2bbbeb['path'],_0x2bbbeb['width'],_0x2bbbeb['height']),this['size']={
'x':_0x2bbbeb['width'],'y':_0x2bbbeb['height']
};

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.trees.disable-jump')['requires']('impact.entity')['defines'](function(){
EntityDisableJump=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'indexAnim':0x1,'name':'disable-jump-left','init':function(_0x544b80,_0x440132,_0x4398d9){
this['parent'](_0x544b80,_0x440132,_0x4398d9),this['size']='disable-jump-up'==this['name']?{
'x':0x46,'y':0x28
}:{
'x':0x28,'y':0x28
};

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.trees.tree-in-map')['requires']('game.entities.ingame.trees.tree','game.entities.ingame.trees.disable-jump','plugins.scale')['defines'](function(){
EntityTreeInMap=EntityTree['extend']({
'type':ig['Entity']['TYPE']['A'],'name':'tree','line':0x0,'init':function(_0x465149,_0x497c7e,_0x349637){
this['parent'](_0x465149,_0x497c7e,_0x349637),this['disableJumpLeft']=ig['game']['spawnEntity'](EntityDisableJump,-0x3e7,-0x3e7,{
'name':'disable-jump-left','zIndex':this['zIndex']+0x1
}),this['disableJumpRight']=ig['game']['spawnEntity'](EntityDisableJump,-0x3e7,-0x3e7,{
'name':'disable-jump-right','zIndex':this['zIndex']+0x1
}),this['disableJumpUp']=ig['game']['spawnEntity'](EntityDisableJump,-0x3e7,-0x3e7,{
'name':'disable-jump-up','zIndex':this['zIndex']+0x1
});

},'update':function(){
this['parent'](),this['disableJumpRight']['pos']={
'x':this['pos']['x']-0.5*this['disableJumpRight']['size']['x'],'y':this['pos']['y']+this['size']['y']-this['disableJumpRight']['size']['y']
},this['disableJumpLeft']['pos']={
'x':this['pos']['x']+this['size']['x']-0.5*this['disableJumpLeft']['size']['x'],'y':this['pos']['y']+this['size']['y']-this['disableJumpLeft']['size']['y']
},this['disableJumpUp']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2-this['disableJumpUp']['size']['x']/0x2,'y':this['pos']['y']+0.9*this['size']['y']
};

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.left-background')['requires']('impact.entity')['defines'](function(){
EntityLeftBackground=ig['Entity']['extend']({
'img':new ig['Image']('media/graphics/sprites/background/left.png'),'imgHole':new ig['Image']('media/graphics/sprites/background/left-hole.png'),'init':function(_0x3e12b3,_0x1c288b,_0x38810a){
this['parent'](_0x3e12b3,_0x1c288b,_0x38810a),this['initAnimSheet']();

},'update':function(){
this['parent']();

},'draw':function(){
this['parent'](),this['imgHole']['draw'](this['pos']['x']+this['size']['x']-this['imgHole']['width'],this['pos']['y']);

},'initAnimSheet':function(){
this['animSheet']=new ig['AnimationSheet'](this['img']['path'],this['img']['width'],this['img']['height']),this['addAnim']('idle',0x1,[0x0]),this['size']={
'x':this['img']['width'],'y':this['img']['height']
};

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.right-background')['requires']('impact.entity')['defines'](function(){
EntityRightBackground=ig['Entity']['extend']({
'img':new ig['Image']('media/graphics/sprites/background/right.png'),'imgHole':new ig['Image']('media/graphics/sprites/background/right-hole.png'),'init':function(_0x154082,_0x2134a3,_0x7fd41e){
this['parent'](_0x154082,_0x2134a3,_0x7fd41e),this['initAnimSheet']();

},'update':function(){
this['parent']();

},'draw':function(){
this['parent'](),this['imgHole']['draw'](this['pos']['x'],this['pos']['y']);

},'initAnimSheet':function(){
this['animSheet']=new ig['AnimationSheet'](this['img']['path'],this['img']['width'],this['img']['height']),this['addAnim']('idle',0x1,[0x0]),this['size']={
'x':this['img']['width'],'y':this['img']['height']
};

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.background')['requires']('impact.entity','game.entities.ingame.cars.car','game.entities.ingame.cars.platform','game.entities.ingame.coin-animation','game.entities.ingame.trees.tree','game.entities.ingame.trees.tree-in-map','game.entities.ingame.left-background','game.entities.ingame.right-background')['defines'](function(){
EntityBackground=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ingame/background.png',0x460,0x3c0),'size':{
'x':0x460,'y':0x3c0
},'lines':[],'posLine_1':0x0,'posLine_2':0x0,'posLine_3':0x0,'posLine_4':0x0,'posLine_5':0x0,'posLine_6':0x0,'posJumps':[],'coins':[],'minCoin':0x1,'maxCoin':0x3,'numberSegmentsHorizontal':0x0,'init':function(_0x43e111,_0x4b9011,_0x27e784){
this['parent'](_0x43e111,_0x4b9011,_0x27e784),this['addAnim']('idle',0x1,[0x0]),this['initData'](),this['initForestBackground'](),this['createTreesInMap']();

},'initData':function(){
var _0x308235=this['randomInt'](0x0,0x2),_0x766b96=ig['game']['spawnEntity'](EntityPlatform,0x0,-0x270f,{
'indexCharactor':_0x308235,'zIndex':this['zIndex']+0x1,'line':0x0
});
_0x766b96['setScale'](0x1,0x1),_0x766b96['goRight']=0x0==this['randomInt'](0x1,0x9)%0x2?!0x0:!0x1,_0x766b96['pos']['x']=_0x766b96['goRight']?ig['system']['width']/0x2-this['size']['x']/0x2-0x64:ig['system']['width']/0x2+this['size']['x']/0x2+0xc8,_0x766b96['setMovement'](),_0x766b96['setLineOnBg'](0x0);
var _0x5de406=[];
_0x5de406['push'](_0x766b96),this['lines']['push'](_0x5de406);
for(var _0x4a3076=0x0;
0x5>_0x4a3076;
_0x4a3076++){
for(var _0x4dd840=!0x1,_0x4dd840=0x0==_0x4a3076%0x2?!0x0:!0x1,_0x28e7a9=this['randomInt'](0x1,0x3),_0x5de406=[],_0x766b96=0x0;
_0x766b96<_0x28e7a9;
_0x766b96++)_0x308235=this['randomInt'](0x0,0x8),_0x308235=ig['game']['spawnEntity'](EntityCar,-0x0,-0x270f,{
'indexCharactor':_0x308235,'zIndex':this['zIndex']+0x2
}),_0x4dd840?(_0x308235['goRight']=!0x0,_0x308235['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2-0xc8):(_0x308235['goRight']=!0x1,_0x308235['pos']['x']=ig['system']['width']/0x2+this['size']['x']/0x2+0xc8),0x0==_0x766b96?_0x308235['setMovement']():_0x308235['cloneFrom'](_0x5de406[_0x766b96-0x1]),_0x308235['setLineOnBg'](_0x4a3076+0x1),_0x5de406['push'](_0x308235);
this['lines']['push'](_0x5de406);

}for(_0x5de406=0x0;
_0x5de406<this['lines']['length'];
_0x5de406++)for(_0x766b96=0x0;
_0x766b96<this['lines'][_0x5de406]['length'];
_0x766b96++)switch(_0x4a3076=this['lines'][_0x5de406][_0x766b96],_0x5de406){
case 0x0:_0x4a3076['line']=0x0;
break;
case 0x1:_0x4a3076['line']=0x2;
break;
case 0x2:_0x4a3076['line']=0x3;
break;
case 0x3:_0x4a3076['line']=0x4;
break;
case 0x4:_0x4a3076['line']=0x6;
break;
case 0x5:_0x4a3076['line']=0x7;

}var _0x766b96=this['pos']['y']+0.16667*this['size']['y'],_0x5de406=this['pos']['y']+0.23958*this['size']['y'],_0x4a3076=this['pos']['y']+0.3125*this['size']['y'],_0x4dd840=this['pos']['y']+0.4167*this['size']['y'],_0x28e7a9=this['pos']['y']+0.5208*this['size']['y'],_0x308235=this['pos']['y']+0.58854*this['size']['y'],_0x3ec592=this['pos']['y']+0.65625*this['size']['y'],_0xf4168c=this['pos']['y']+0.76042*this['size']['y'],_0x3bd13b=this['pos']['y']+0.88229*this['size']['y'];
this['posJumps']['push'](this['pos']['y']+0.0573*this['size']['y']),this['posJumps']['push'](_0x766b96),this['posJumps']['push'](_0x5de406),this['posJumps']['push'](_0x4a3076),this['posJumps']['push'](_0x4dd840),this['posJumps']['push'](_0x28e7a9),this['posJumps']['push'](_0x308235),this['posJumps']['push'](_0x3ec592),this['posJumps']['push'](_0xf4168c),this['posJumps']['push'](_0x3bd13b),this['createCoins']();

},'randomInt':function(_0x4d95d9,_0x13c9c3){
return Math['floor'](Math['random']()*(_0x13c9c3-_0x4d95d9)+_0x4d95d9);

},'createCoins':function(){
this['removeAllCoins']();
for(var _0x4418d6=[0x2,0x3,0x4,0x5,0x6],_0x1231e8=Math['floor'](Math['random']()*(this['maxCoin']-this['minCoin']))+this['minCoin'],_0x43d539=0x0;
_0x43d539<_0x1231e8;
_0x43d539++){
var _0x56ed23=ig['game']['spawnEntity'](EntityCoinAnimation,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x2
});
_0x56ed23['setScale'](1.5,1.5);
var _0x3d6a17=Math['floor'](Math['random']()*_0x4418d6['length']);
_0x56ed23['inLine'](_0x4418d6[_0x3d6a17]),_0x56ed23['setLineOnBg'](_0x4418d6[_0x3d6a17]-0x1),_0x4418d6['splice'](_0x3d6a17,0x1),this['coins']['push'](_0x56ed23);

}_0x4418d6=this['size']['x']/this['numberSegmentsHorizontal'];
for(_0x43d539=0x0;
_0x43d539<_0x1231e8;
_0x43d539++)_0x56ed23=this['size']['x']/this['numberSegmentsHorizontal'],_0x3d6a17=Math['floor'](Math['random']()*this['numberSegmentsHorizontal'])-this['numberSegmentsHorizontal']/0x2,this['coins'][_0x43d539]['setAnchoredPosition'](_0x56ed23*_0x3d6a17+_0x4418d6/0x2-this['coins'][_0x43d539]['size']['x']/0x2,0x0,'center-middle');

},'initForestBackground':function(){
this['leftSide']=ig['game']['spawnEntity'](EntityLeftBackground,this['pos']['x'],this['pos']['y'],{
'zIndex':this['zIndex']+0x12c
}),this['rightSide']=ig['game']['spawnEntity'](EntityRightBackground,0x0,0x0,{
'zIndex':this['zIndex']+0x12c
});

},'createTreesInMap':function(){
var _0xe98bb5=0x4,_0xbb1327=0x3,_0xe98bb5=Math['floor'](Math['random']()*(_0xe98bb5-_0xbb1327)+_0xbb1327);
this['treeInMap_Line1']=[],this['segmentsRandom1']=[];
for(_0xbb1327=0x0;
_0xbb1327<_0xe98bb5;
_0xbb1327++){
var _0x26ae52=ig['game']['spawnEntity'](EntityTreeInMap,this['pos']['x'],this['pos']['y'],{
'zIndex':this['zIndex']+0x2,'indexOnMap':_0xbb1327,'indexAnim':_0xbb1327%0x2+0x1,'line':0x1
});
_0x26ae52['setScale'](0x1,0x1),this['treeInMap_Line1']['push'](_0x26ae52),this['initRandomSegment'](0x1);

}_0xe98bb5=0x4,_0xbb1327=0x3,_0xe98bb5=Math['floor'](Math['random']()*(_0xe98bb5-_0xbb1327)+_0xbb1327),this['treeInMap_Line2']=[],this['segmentsRandom2']=[];
for(_0xbb1327=0x0;
_0xbb1327<_0xe98bb5;
_0xbb1327++)_0x26ae52=ig['game']['spawnEntity'](EntityTreeInMap,this['pos']['x'],this['pos']['y'],{
'zIndex':this['zIndex']+0x2,'indexOnMap':_0xbb1327,'indexAnim':_0xbb1327%0x2+0x1,'line':0x5
}),_0x26ae52['setScale'](0x1,0x1),this['treeInMap_Line2']['push'](_0x26ae52),this['initRandomSegment'](0x2);
_0xe98bb5=0x4,_0xbb1327=0x3,_0xe98bb5=Math['floor'](Math['random']()*(_0xe98bb5-_0xbb1327)+_0xbb1327),this['treeInMap_Line3']=[],this['segmentsRandom3']=[];
for(_0xbb1327=0x0;
_0xbb1327<_0xe98bb5;
_0xbb1327++)_0x26ae52=ig['game']['spawnEntity'](EntityTreeInMap,this['pos']['x'],this['pos']['y'],{
'zIndex':this['zIndex']+0x2,'indexOnMap':_0xbb1327,'indexAnim':_0xbb1327%0x2+0x1,'line':0x9
}),_0x26ae52['setScale'](0x1,0x1),this['treeInMap_Line3']['push'](_0x26ae52),this['initRandomSegment'](0x3);

},'initRandomSegment':function(_0x4888c4){
for(;
){
var _0x294242=Math['floor'](0x8*Math['random']()+0x1);
if(0x1==_0x4888c4){
for(var _0xeca8ad=0x0,_0xeca8ad=0x0;
_0xeca8ad<this['segmentsRandom1']['length']&&!(0x1>=Math['abs'](_0x294242-this['segmentsRandom1'][_0xeca8ad]));
_0xeca8ad++);
if(_0xeca8ad==this['segmentsRandom1']['length']){
this['segmentsRandom1']['push'](_0x294242);
break;

}
}else{
if(0x2==_0x4888c4){
for(_0xeca8ad=0x0;
_0xeca8ad<this['segmentsRandom2']['length']&&!(0x1>=Math['abs'](_0x294242-this['segmentsRandom2'][_0xeca8ad]));
_0xeca8ad++);
if(_0xeca8ad==this['segmentsRandom2']['length']){
this['segmentsRandom2']['push'](_0x294242);
break;

}
}else{
if(0x3==_0x4888c4&&0x5!=_0x294242){
for(_0xeca8ad=0x0;
_0xeca8ad<this['segmentsRandom3']['length']&&!(0x1>=Math['abs'](_0x294242-this['segmentsRandom3'][_0xeca8ad]));
_0xeca8ad++);
if(_0xeca8ad==this['segmentsRandom3']['length']){
this['segmentsRandom3']['push'](_0x294242);
break;

}
}
}
}
}
},'removeAllCoins':function(){
for(;
0x0<this['coins']['length'];
)this['coins']['pop']()['kill']();
this['coins']=[];

},'getPosStart':function(){
return this['posJumps']['length']-0x1;

},'getPosAt':function(_0x4230e2){
return this['posJumps'][_0x4230e2];

},'moveDown':function(_0x18c281){
this['anchoredPositionY']+=_0x18c281;

},'update':function(){
this['parent'](),this['posLine_1']=this['pos']['y']+0.16667*this['size']['y'],this['posLine_2']=this['pos']['y']+0.33*this['size']['y'],this['posLine_3']=this['pos']['y']+0.43*this['size']['y'],this['posLine_4']=this['pos']['y']+0.5208*this['size']['y'],this['posLine_5']=this['pos']['y']+0.68*this['size']['y'],this['posLine_6']=this['pos']['y']+0.77*this['size']['y'];
for(var _0x3d5240=0x0;
_0x3d5240<this['lines']['length'];
_0x3d5240++)for(var _0x4529c9=0x0;
_0x4529c9<this['lines'][_0x3d5240]['length'];
_0x4529c9++){
var _0x52bedd=this['lines'][_0x3d5240][_0x4529c9];
switch(_0x3d5240){
case 0x0:_0x52bedd['pos']['y']=this['posLine_1']-_0x52bedd['size']['y']/0x2;
break;
case 0x1:_0x52bedd['pos']['y']=this['posLine_2']-_0x52bedd['size']['y']/1.5;
break;
case 0x2:_0x52bedd['pos']['y']=this['posLine_3']-_0x52bedd['size']['y']/1.5;
break;
case 0x3:_0x52bedd['pos']['y']=this['posLine_4']-_0x52bedd['size']['y']/1.5;
break;
case 0x4:_0x52bedd['pos']['y']=this['posLine_5']-_0x52bedd['size']['y']/1.5;
break;
case 0x5:_0x52bedd['pos']['y']=this['posLine_6']-_0x52bedd['size']['y']/1.5;

}
}this['updatePositionPlayerJump'](),this['updateCoinPosition'](),this['updateForestBackground'](),this['updateTreeInMap']();

},'updateCoinPosition':function(){
if(0x0!=this['coins']['length']){
for(var _0x33d180=0x0;
_0x33d180<this['coins']['length'];
_0x33d180++)switch(this['coins'][_0x33d180]['getLine']()){
case 0x2:this['coins'][_0x33d180]['anchoredPositionY']=this['posLine_2']-ig['system']['height']/0x2-0x19;
break;
case 0x3:this['coins'][_0x33d180]['anchoredPositionY']=this['posLine_3']-ig['system']['height']/0x2-0x19;
break;
case 0x4:this['coins'][_0x33d180]['anchoredPositionY']=this['posLine_4']-ig['system']['height']/0x2-0x19;
break;
case 0x5:this['coins'][_0x33d180]['anchoredPositionY']=this['posLine_5']-ig['system']['height']/0x2-0x19;
break;
case 0x6:this['coins'][_0x33d180]['anchoredPositionY']=this['posLine_6']-ig['system']['height']/0x2-0x19;

}
}
},'resetStartPosition':function(){
for(var _0x1ca971=0x0;
_0x1ca971<this['lines']['length'];
_0x1ca971++)this['lines'][_0x1ca971]['pos']['x']>ig['system']['width']&&this['lines'][_0x1ca971]['goRight']?this['lines'][_0x1ca971]['pos']['x']=-0x64:-0x12c>this['lines'][_0x1ca971]['pos']['x']&&!this['lines'][_0x1ca971]['goRight']&&(this['lines'][_0x1ca971]['pos']['x']=ig['system']['width']+0x64);

},'updatePositionPlayerJump':function(){
this['posJumps'][0x0]=this['pos']['y']+0.0973*this['size']['y'],this['posJumps'][0x1]=this['pos']['y']+0.19667*this['size']['y'],this['posJumps'][0x2]=this['pos']['y']+0.27958*this['size']['y'],this['posJumps'][0x3]=this['pos']['y']+0.3725*this['size']['y'],this['posJumps'][0x4]=this['pos']['y']+0.4767*this['size']['y'],this['posJumps'][0x5]=this['pos']['y']+0.5808*this['size']['y'],this['posJumps'][0x6]=this['pos']['y']+0.62854*this['size']['y'],this['posJumps'][0x7]=this['pos']['y']+0.71625*this['size']['y'],this['posJumps'][0x8]=this['pos']['y']+0.82042*this['size']['y'],this['posJumps'][0x9]=this['pos']['y']+0.90229*this['size']['y'];

},'updateForestBackground':function(){
this['leftSide']['pos']={
'x':this['pos']['x']-this['leftSide']['size']['x']+0x50,'y':this['pos']['y']
},this['rightSide']['pos']={
'x':this['pos']['x']+this['size']['x']-0x50,'y':this['pos']['y']
};

},'updateTreeInMap':function(){
for(var _0x4ba8fb=this['size']['x']/this['numberSegmentsHorizontal'],_0x5cc7e1=0x0;
_0x5cc7e1<this['treeInMap_Line1']['length'];
_0x5cc7e1++)this['treeInMap_Line1'][_0x5cc7e1]['pos']={
'x':this['pos']['x']+_0x4ba8fb*this['segmentsRandom1'][_0x5cc7e1],'y':this['pos']['y']+0.261*this['size']['y']-this['treeInMap_Line1'][_0x5cc7e1]['size']['y']
};
for(_0x5cc7e1=0x0;
_0x5cc7e1<this['treeInMap_Line2']['length'];
_0x5cc7e1++)this['treeInMap_Line2'][_0x5cc7e1]['pos']={
'x':this['pos']['x']+_0x4ba8fb*this['segmentsRandom2'][_0x5cc7e1],'y':this['pos']['y']+0.608*this['size']['y']-this['treeInMap_Line2'][_0x5cc7e1]['size']['y']
};
for(_0x5cc7e1=0x0;
_0x5cc7e1<this['treeInMap_Line3']['length'];
_0x5cc7e1++)this['treeInMap_Line3'][_0x5cc7e1]['pos']={
'x':this['pos']['x']+_0x4ba8fb*this['segmentsRandom3'][_0x5cc7e1],'y':this['pos']['y']+0.9875*this['size']['y']-this['treeInMap_Line3'][_0x5cc7e1]['size']['y']
};

},'setPause':function(){
for(var _0x32544a=0x0;
_0x32544a<this['lines']['length'];
_0x32544a++)for(var _0x29815a=0x0;
_0x29815a<this['lines'][_0x32544a]['length'];
_0x29815a++)this['lines'][_0x32544a][_0x29815a]['setPause']();

},'setResume':function(){
for(var _0x14767f=0x0;
_0x14767f<this['lines']['length'];
_0x14767f++)for(var _0x20f00f=0x0;
_0x20f00f<this['lines'][_0x14767f]['length'];
_0x20f00f++)this['lines'][_0x14767f][_0x20f00f]['setResume']();

},'draw':function(){
this['parent']();
var _0x172709=ig['system']['context'];
_0x172709['beginPath'](),_0x172709['save'](),_0x172709['fillStyle']='red',_0x172709['fill'](),_0x172709['restore'](),_0x172709['closePath']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.characters.detect-collision')['requires']('impact.entity')['defines'](function(){
EntityDetectCollision=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'name':'object','size':{
'x':0x1e,'y':0x1e
},'init':function(_0x3e3150,_0x3d3f20,_0x52c525){
this['parent'](_0x3e3150,_0x3d3f20,_0x52c525);

},'check':function(_0x203252){
'disable-jump-left'==_0x203252['name']&&'left-collision'==this['name']?this['_parent']['disableMoveLeft']():'disable-jump-right'==_0x203252['name']&&'right-collision'==this['name']?this['_parent']['disableMoveRight']():'disable-jump-up'==_0x203252['name']&&'up-collision'==this['name']&&this['_parent']['disableMoveUp'](),'car'==_0x203252['nameObject']&&'platform'==_0x203252['car_name']&&this['_parent']['collistionWithPlatform']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.characters.shadow')['requires']('impact.entity')['defines'](function(){
EntityShadow=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ingame/shadow.png',0x2d,0x12),'size':{
'x':0x2d,'y':0x12
},'init':function(_0x9c7b84,_0x57b8ff,_0x1e430c){
this['parent'](_0x9c7b84,_0x57b8ff,_0x1e430c),this['addAnim']('idle',0x1,[0x0]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.characters.particle')['requires']('impact.entity')['defines'](function(){
EntityParticle=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ingame/particle.png',0x6,0x6),'size':{
'x':0x6,'y':0x6
},'init':function(_0x308209,_0x68bec2,_0x2f5162){
this['parent'](_0x308209,_0x68bec2,_0x2f5162),_0x308209=this['randomInt'](0x5,0x7),this['addAnim']('idle',0x1,[_0x308209]),this['maxVel']={
'x':0x1f4,'y':0x1f4
},this['randomDirection']();

},'randomDirection':function(){
var _0x2080e5=this['randomFloat'](-0x96,0x96),_0x3e903c=this['randomFloat'](-0x96,-0x64);
this['vel']={
'x':_0x2080e5,'y':_0x3e903c
};

},'randomFloat':function(_0x90c500,_0x7bb53b){
return Math['random']()*(_0x7bb53b-_0x90c500)+_0x90c500;

},'randomInt':function(_0xfa492b,_0x240765){
return Math['floor'](Math['random']()*(_0x240765-_0xfa492b)+_0xfa492b);

},'setScale':function(_0x29ddcc,_0x1fb0a0){
var _0x57204e=this['size']['x'],_0x37747b=this['size']['y'];
this['scale']['x']=_0x29ddcc||this['scale']['x'],this['scale']['y']=_0x1fb0a0||this['scale']['y'],this['_scale']['x']=this['scale']['x']/ ig['system']['scale'],this['_scale']['y']=this['scale']['y']/ ig['system']['scale'],this['offset']['x']=this['_offset']['x']*this['_scale']['x'],this['offset']['y']=this['_offset']['y']*this['_scale']['y'],this['size']['x']=this['_size']['x']*this['_scale']['x'],this['size']['y']=this['_size']['y']*this['_scale']['y'],this['pos']['x']+=(_0x57204e-this['size']['x'])/0x2,this['pos']['y']+=(_0x37747b-this['size']['y'])/0x2;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.characters.object')['requires']('game.entities.ingame.common-object','game.entities.ingame.characters.detect-collision','game.entities.ingame.characters.shadow','game.entities.ingame.characters.particle')['defines'](function(){
EntityObject=EntityCommonObject['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'indexCharactor':0x0,'indexJumpUp':0x0,'imgDied':new ig['Image']('media/graphics/sprites/ingame/death.png'),'isDied':!0x1,'currentLineOnBg':0x0,'jumpToRiver':!0x1,'standOnPlatform':!0x1,'collistionPlatform':!0x1,'jumpDone':!0x1,'timeTweenJump':0.099,'disableJumpLeft':!0x1,'disableJumpRight':!0x1,'disableJumpUp':!0x1,'line':0x0,'init':function(_0x40a6a0,_0x1e26f5,_0xd27bb5){
this['parent'](_0x40a6a0,_0x1e26f5,_0xd27bb5),this['initData'](),this['initShadow'](),this['initCollision']();

},'initData':function(){
this['indexJumpUp']=this['size']['y'],this['animSheet']=new ig['AnimationSheet']('media/graphics/sprites/ingame/character'+this['indexCharactor']+'-animation.png',0xc8,0xc8),this['size']={
'x':0x27,'y':0x38
},this['addAnim']('idle',0.1,[0x0,0x1,0x2,0x3]),this['addAnim']('jump',0.05,[0x4,0x5,0x6,0x7,0x0],!0x0),this['animSheet']=new ig['AnimationSheet']('media/graphics/sprites/ingame/character-death.png',0xc8,0xc8),this['addAnim']('deathByCar',0.1,[0x0,0x1,0x0,0x1,0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7],!0x0),this['addAnim']('deathByWater',0.1,[0x2,0x3,0x4,0x5,0x6,0x7],!0x0);

},'initShadow':function(){
this['shadow']=0x1<=ig['game']['getEntitiesByType'](EntityShadow)['lenght']?ig['game']['getEntitiesByType'](EntityShadow)[0x0]:ig['game']['spawnEntity'](EntityShadow,this['pos']['x'],this['pos']['y'],{
'zIndex':this['zIndex']-0x1
});

},'initCollision':function(){
this['leftCollision']=ig['game']['spawnEntity'](EntityDetectCollision,this['pos']['x'],this['pos']['y'],{
'zIndex':this['zIndex']+0x1,'name':'left-collision','_parent':this
}),this['rightCollision']=ig['game']['spawnEntity'](EntityDetectCollision,this['pos']['x'],this['pos']['y'],{
'zIndex':this['zIndex']+0x1,'name':'right-collision','_parent':this
}),this['upCollision']=ig['game']['spawnEntity'](EntityDetectCollision,this['pos']['x'],this['pos']['y'],{
'zIndex':this['zIndex']+0x1,'name':'up-collision','_parent':this,'size':{
'x':0x2d,'y':0x1e
}
});

},'update':function(){
this['parent'](),this['disableJumpUp']=this['disableJumpRight']=this['disableJumpLeft']=!0x1,this['isPaused']||(this['jumpToRiver']&&!this['collistionPlatform']&&!this['isDied']&&(ig['soundHandler']['sfxPlayer']['play']('jumpPlatform'),ig['game']['GameController']['setPlayerDied'](),this['tweenHideObject']()),this['currentAnim']==this['anims']['jump']&&0x4==this['currentAnim']['frame']&&(this['currentAnim']=this['anims']['idle'])),this['collistionPlatform']=!0x1,this['updatePositionCollision'](),this['updateShadowPosition']();

},'updatePositionCollision':function(){
this['leftCollision']['pos']={
'x':this['pos']['x']-0.5*this['leftCollision']['size']['x'],'y':this['pos']['y']-this['offset']['y']/0x2+this['size']['y']
},this['rightCollision']['pos']={
'x':this['pos']['x']+this['size']['x']-0.5*this['rightCollision']['size']['x'],'y':this['pos']['y']-this['offset']['y']/0x2+this['size']['y']
},this['upCollision']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2-0.5*this['upCollision']['size']['x'],'y':this['pos']['y']-this['offset']['y']/0x2
};

},'updateShadowPosition':function(){
this['shadow']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2-this['shadow']['size']['x']/0x2,'y':this['pos']['y']+0x4
};

},'disableMoveLeft':function(){
this['disableJumpLeft']=!0x0;

},'disableMoveRight':function(){
this['disableJumpRight']=!0x0;

},'disableMoveUp':function(){
this['disableJumpUp']=!0x0;

},'check':function(_0x2062a4){
!this['isDied']&&'car'==_0x2062a4['nameObject']&&('platform'!=_0x2062a4['car_name']?this['checkSameLine'](_0x2062a4)&&(this['disablePauseGame'](),this['setDied']()):(this['standOnPlatform']=!0x0,this['stand'](_0x2062a4))),'coin-animation'==_0x2062a4['name']&&this['checkSameLine'](_0x2062a4)&&(ig['soundHandler']['sfxPlayer']['play']('coin'),_0x2062a4['kill'](),this['addCoin']());

},'collistionWithPlatform':function(){
this['collistionPlatform']=!0x0;

},'setDied':function(){
var _0x464d2a=ig['game']['getEntitiesByType'](EntityPauseButton)[0x0];
_0x464d2a&&_0x464d2a['kill'](),this['isDied']=!0x0,this['currentAnim']=this['anims']['deathByCar']['rewind'](),this['zIndex']=0x64,ig['game']['sortEntitiesDeferred']();
switch(Math['floor'](0x3*Math['random']())){
case 0x0:ig['soundHandler']['sfxPlayer']['play']('die1');
break;
case 0x1:ig['soundHandler']['sfxPlayer']['play']('die2');
break;
case 0x2:ig['soundHandler']['sfxPlayer']['play']('die3');

}this['resetToDied'](),this['goToResult']();

},'tweenHideObject':function(){
this['currentAnim']=this['anims']['deathByWater']['rewind'](),this['tween']({

},0.6,{
'onComplete':function(){
this['kill']();

}['bind'](this)
})['start'](),this['goToResult'](),this['resetToDied']();

},'goToResult':function(){
setTimeout(function(){
ig['game']['GameController']&&ig['game']['GameController']['showResultPanel']();

},0x4b0);

},'resetToDied':function(){
this['resetBeforeJump'](),this['currentLineOnBg']=-0x1,this['isDied']=!0x0;

},'stand':function(_0x9c895b){
this['anchoredPositionX']=_0x9c895b['pos']['x']+_0x9c895b['size']['x']/0x2-ig['system']['width']/0x2-this['size']['x']/0x2,this['checkGoOutGameArea']&&!this['isDied']&&this['checkGoOutGameArea']();

},'updateCurrentLineOnBg':function(_0x105d84){
this['currentLineOnBg']=_0x105d84,this['jumpToRiver']=0x0==this['currentLineOnBg']?!0x0:!0x1;

},'checkSameLine':function(_0x382660){
return this['currentLineOnBg']==_0x382660['getLineOnBg']()?!0x0:!0x1;

},'resetBeforeJump':function(){
this['standOnPlatform']=this['jumpToRiver']=this['jumpDone']=!0x1;

},'notJumpUp':function(){
this['indexJumpUp']=0x0;

},'jumpUp':function(_0x2350c7){
!this['disableJumpUp']&&!this['isDied']&&(this['line']-=0x1,0x0>this['line']&&(this['line']=0x9),this['adjustPosition'](),this['shrugs'](),_0x2350c7&&(this['anchoredPositionY']-=_0x2350c7));

},'adjustPosition':function(){
var _0x29dd6c=ig['game']['getEntitiesByType'](EntityBackground)[0x0],_0xee25e9=_0x29dd6c['size']['x']/0xb;
this['anchoredPositionX']=-this['size']['x']/0x2+_0xee25e9*(Math['floor']((this['anchoredPositionX']+0xa-_0x29dd6c['anchoredPositionX'])/_0xee25e9)-0x5),this['checkGoOutGameArea']&&!this['isDied']&&this['checkGoOutGameArea']();

},'jumpLeft':function(_0x13a3e9){
!this['disableJumpLeft']&&!this['isDied']&&(this['shrugs'](),this['anchoredPositionX']-=_0x13a3e9);

},'jumpRight':function(_0x74c45f){
!this['disableJumpRight']&&!this['isDied']&&(this['shrugs'](),this['anchoredPositionX']+=_0x74c45f);

},'shrugs':function(){
ig['soundHandler']['sfxPlayer']['play']('jump'),this['jumpDone']=!0x1,this['currentAnim']=this['anims']['jump']['rewind'](),this['jumpTween']=this['tween']({

},0.2,{
'onComplete':function(){
this['createParticle']();

}['bind'](this)
})['start']();

},'createParticle':function(){
for(var _0x2ad124=0x0;
0x5>_0x2ad124;
_0x2ad124++){
var _0x52d282=ig['game']['spawnEntity'](EntityParticle,this['pos']['x']+this['size']['x']/0x2,this['pos']['y'],{
'zIndex':this['zIndex']
});
_0x52d282['setScale'](0x3,0x3),_0x52d282['tween']({
'scale':{
'x':0.1,'y':0.1
}
},0.3,{
'onUpdate':function(_0x2f7451){
_0x2f7451['setScale'](_0x2f7451['scale']['x'],_0x2f7451['scale']['y']);

}['bind'](null,_0x52d282),'onComplete':function(_0x164641){
_0x164641['kill']();

}['bind'](null,_0x52d282)
})['start']();

}ig['game']['sortEntitiesDeferred']();

},'lerp':function(_0xf202c6,_0x2baaa5,_0x4bd998){
return(0x1-_0x4bd998)*_0xf202c6+_0x4bd998*_0x2baaa5;

},'updateScale':function(){
this['scale']['x']=this['lerp'](this['scale']['x'],1.5,this['timeTweenJump']),this['scale']['y']=this['lerp'](this['scale']['y'],1.5,this['timeTweenJump']),this['setScale'](this['scale']['x'],this['scale']['y']);

},'offset':{
'x':0x4e,'y':0x78
},'setScale':function(_0x1d8fe2,_0x424bce){
this['scale']['x']=_0x1d8fe2||this['scale']['x'],this['scale']['y']=_0x424bce||this['scale']['y'],this['_scale']['x']=this['scale']['x']/ ig['system']['scale'],this['_scale']['y']=this['scale']['y']/ ig['system']['scale'],this['offset']['y']=this['_offset']['y']*this['_scale']['y'];

},'kill':function(){
this['shadow']&&this['shadow']['kill'](),this['leftCollision']&&this['leftCollision']['kill'](),this['rightCollision']&&this['rightCollision']['kill'](),this['upCollision']&&this['upCollision']['kill'](),this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.characters.bear')['requires']('impact.entity','game.entities.ingame.characters.object')['defines'](function(){
EntityBear=EntityObject['extend']({
'name':'bear','indexCharactor':0x1,'init':function(_0x41f068,_0x2802f6,_0x4335f1){
this['parent'](_0x41f068,_0x2802f6,_0x4335f1),this['indexCharactor']=0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.characters.mammoth')['requires']('impact.entity','game.entities.ingame.characters.object')['defines'](function(){
EntityMammoth=EntityObject['extend']({
'name':'mammoth','indexCharactor':0x2,'init':function(_0x3f822d,_0x46436d,_0x4e3cff){
this['parent'](_0x3f822d,_0x46436d,_0x4e3cff),this['indexCharactor']=0x2;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.characters.penguin')['requires']('impact.entity','game.entities.ingame.characters.object')['defines'](function(){
EntityPenguin=EntityObject['extend']({
'name':'penguin','indexCharactor':0x3,'init':function(_0x8061fb,_0x3a68ce,_0x57f6a1){
this['parent'](_0x8061fb,_0x3a68ce,_0x57f6a1),this['indexCharactor']=0x3;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.characters.walrus')['requires']('impact.entity','game.entities.ingame.characters.object')['defines'](function(){
EntityWalrus=EntityObject['extend']({
'name':'walrus','indexCharactor':0x4,'init':function(_0x9d8f55,_0x53ade3,_0x2df3da){
this['parent'](_0x9d8f55,_0x53ade3,_0x2df3da),this['indexCharactor']=0x4;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.characters.wolf')['requires']('impact.entity','game.entities.ingame.characters.object')['defines'](function(){
EntityWolf=EntityObject['extend']({
'name':'wolf','indexCharactor':0x5,'init':function(_0x2f11f2,_0xd0d055,_0x3a1fef){
this['parent'](_0x2f11f2,_0xd0d055,_0x3a1fef),this['indexCharactor']=0x5;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.icons.score-icon')['requires']('game.entities.ingame.common-object')['defines'](function(){
EntityScoreIcon=EntityCommonObject['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/icons/score-icon.png',0x5a,0x5a),'size':{
'x':0x5a,'y':0x5a
},'init':function(_0x187ce5,_0x7b77f1,_0xce1b13){
this['parent'](_0x187ce5,_0x7b77f1,_0xce1b13),this['addAnim']('idle',0x1,[0x0]),this['currentAnim_ori']=this['currentAnim'];

},'update':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.tutorials.mouse-tutorial')['requires']('impact.entity')['defines'](function(){
EntityMouseTutorial=ig['Entity']['extend']({
'img':new ig['Image']('media/graphics/sprites/tutorials/pointer.png'),'saveTweenUp':null,'init':function(_0x528301,_0x5d6040,_0x135458){
this['parent'](_0x528301,_0x5d6040,_0x135458),this['createAnimSheet']();

},'createAnimSheet':function(){
this['animSheet']=new ig['AnimationSheet'](this['img']['path'],this['img']['width'],this['img']['height']),this['size']={
'x':this['img']['width'],'y':this['img']['height']
},this['addAnim']('up',0.8,[0x0]),this['addAnim']('sidemove',0.1,[0x0]);

},'step1':function(){
this['currentAnim']&&(this['currentAnim']=this['anims']['up']),this['moveUp']();

},'step2':function(){
this['stopTweens'](),this['currentAnim']&&(this['currentAnim']=this['anims']['sidemove']),this['move'](0x32,0.4);

},'moveUp':function(){
this['currentAnim']['alpha']=0x1,this['saveTweenUp']=this['tween']({
'anchoredPositionY':-0x12c
},0.8,{
'onComplete':function(){
this['tween']({
'currentAnim':{
'alpha':0.1
}
},0.3,{
'onComplete':function(){
this['anchoredPositionY']=-this['size']['y']/0x2-0x96,this['moveUp']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

},'move':function(_0x25f13f,_0x215d43){
this['tween']({
'anchoredPositionX':_0x25f13f
},_0x215d43,{
'onComplete':function(){
0x0>this['anchoredPositionX']?this['move'](0x64,0.8):this['move'](-0xc8,0.8);

}['bind'](this)
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.tutorials.key-tutorial')['requires']('impact.entity')['defines'](function(){
EntityKeyTutorial=ig['Entity']['extend']({
'img':new ig['Image']('media/graphics/sprites/tutorials/controls.png'),'init':function(_0x267343,_0x4e3914,_0x4038d9){
this['parent'](_0x267343,_0x4e3914,_0x4038d9),this['createAnimSheet']();

},'createAnimSheet':function(){
this['animSheet']=new ig['AnimationSheet'](this['img']['path'],this['img']['width']/0x3,this['img']['height']),this['size']={
'x':this['img']['width']/0x3,'y':this['img']['height']/0x2
},this['addAnim']('up',0.5,[0x0,0x1]),this['addAnim']('sidemove',0.5,[0x0,0x2]);

},'step1':function(){
this['currentAnim']&&(this['currentAnim']=this['anims']['up']);

},'step2':function(){
this['currentAnim']&&(this['currentAnim']=this['anims']['sidemove']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.game-controller')['requires']('game.entities.controllers.controller','game.entities.text','game.entities.text-border','game.entities.popups.pause-popup','game.entities.popups.result-popup','game.entities.popups.shop-popup','game.entities.button.pause-button','game.entities.ingame.background','game.entities.ingame.characters.bear','game.entities.ingame.characters.mammoth','game.entities.ingame.characters.penguin','game.entities.ingame.characters.walrus','game.entities.ingame.characters.wolf','game.entities.icons.coin-icon','game.entities.icons.score-icon','game.entities.ingame.tutorials.mouse-tutorial','game.entities.ingame.tutorials.key-tutorial')['defines'](function(){
EntityGameController=EntityController['extend']({
'numberBackground':0x0,'arrBackgrounds':[],'currentBgContainPlayer':0x6,'currentPosJump':0x0,'currentNumberPosJump':0x0,'numberSegmentsHorizontal':0xb,'segmentTimePlayCarHorn':0x0,'zIndexPopups':{
'pause':0x0,'shop':0x1,'result':0x0
},'isPaused':!0x1,'currentScore':0x0,'totalCoins':0x0,'namePage':'gameplay','arrAllObjects':[],'currentTimeUpdateZindex':0x0,'timeUpdateZindex':0x1f4,'clickToMoveMode':!0x1,'clickPauseBtn':!0x1,'isTutorial':!0x0,'currentStep':0x1,'isStopCar':!0x1,'playerDied':!0x1,'init':function(_0x3b3702,_0x47533f,_0x285acb){
this['parent'](_0x3b3702,_0x47533f,_0x285acb),ig['loader']['_drawStatus']=0x0,ig['game']['GameController']=this,this['initData'](),this['initObjects'](),this['getAllObjects']();

},'initData':function(){
this['numberBackground']=0x6,this['currentBgContainPlayer']=0x3,this['currentScore']=0x0,this['totalCoins']=ig['game']['coin'],this['zIndexPopups']={
'pause':this['zIndex']+0x64,'shop':this['zIndex']+0xc8,'result':this['zIndex']+0x64
},this['clickToMoveMode']=ig['game']['clickToMove'],this['isStopCar']=this['isTutorial']=ig['game']['tutorial'];

},'initObjects':function(){
for(var _0x4bf9fb=0x0;
_0x4bf9fb<this['numberBackground'];
_0x4bf9fb++){
var _0x408388=ig['game']['spawnEntity'](EntityBackground,0x0,ig['system']['height'],{
'zIndex':this['zIndex']+0x1,'numberSegmentsHorizontal':this['numberSegmentsHorizontal']
});
this['arrBackgrounds']['push'](_0x408388);

}this['object']=null,this['spawnObject'](ig['game']['currentCharacter']),this['pauseButton']=ig['game']['spawnEntity'](EntityPauseButton,ig['system']['width'],0x1e,{
'controller':this,'zIndex':this['zIndex']+0x12d
}),this['currentScoreText']=ig['game']['spawnEntity'](EntityTextBorder,this['x'],this['y'],{
'fontStyle':'worldsatwar','text':this['currentScore'],'fontColor':'#9bff00','borderColor':'#9bff00','subColor':'#0ba545','fontSize':0x64,'borderSize':0x0,'zIndex':this['zIndex']+0xd2,'fontWeight':'normal','_alignLeft':!0x0
}),this['coinText']=ig['game']['spawnEntity'](EntityTextBorder,this['x'],this['y'],{
'fontStyle':'worldsatwar','text':this['totalCoins'],'fontColor':'#9bff00','borderColor':'#9bff00','subColor':'#0ba545','fontSize':0x64,'borderSize':0x0,'zIndex':this['zIndex']+0x136,'_alignLeft':!0x0,'fontWeight':'normal'
}),this['coinIcon']=ig['game']['spawnEntity'](EntityCoinIcon,this['x'],this['y'],{
'zIndex':this['zIndex']+0x136
}),this['coinIcon']['setScale'](0x1,0x1),this['scoreIcon']=ig['game']['spawnEntity'](EntityScoreIcon,this['x'],this['y'],{
'zIndex':this['zIndex']+0x136
});
for(_0x4bf9fb=0x0;
_0x4bf9fb<this['arrBackgrounds']['length'];
_0x4bf9fb++)this['arrBackgrounds'][_0x4bf9fb]['setAnchoredPosition'](-this['arrBackgrounds'][_0x4bf9fb]['size']['x']/0x2,-this['arrBackgrounds'][_0x4bf9fb]['size']['y']*(_0x4bf9fb-this['numberBackground']/0x2+0x1),'center-middle');
this['object']['setAnchoredPosition'](-this['object']['size']['x']/0x2,ig['system']['height']/0x2-this['object']['size']['y'],'center-middle'),this['pauseButton']['setAnchoredPosition'](-this['pauseButton']['size']['x']-0x14,0x1e,'top-right'),this['coinIcon']['setAnchoredPosition'](0x14,0x14,'top-left'),this['coinText']['setAnchoredPosition'](this['coinIcon']['size']['x']+0x1e,0x4c,'top-left'),this['scoreIcon']['setAnchoredPosition'](-0x64,0x18,'top-center'),this['currentScoreText']['setAnchoredPosition'](this['scoreIcon']['size']['x']-0x64,0x4d,'top-center');
for(_0x4bf9fb=0x1;
_0x4bf9fb<this['arrBackgrounds']['length'];
_0x4bf9fb++)this['arrBackgrounds'][_0x4bf9fb]['anchoredPositionX']=this['arrBackgrounds'][_0x4bf9fb-0x1]['anchoredPositionX'],this['arrBackgrounds'][_0x4bf9fb]['anchoredPositionY']=this['arrBackgrounds'][_0x4bf9fb-0x1]['anchoredPositionY']-this['arrBackgrounds'][_0x4bf9fb-0x1]['size']['y']+0x46;
this['object']['anchoredPositionY']=this['arrBackgrounds'][this['currentBgContainPlayer']]['anchoredPositionY']+0.88229*this['arrBackgrounds'][this['currentBgContainPlayer']]['size']['y']-this['object']['size']['y']/0x2,this['currentPosJump']=this['arrBackgrounds'][this['currentBgContainPlayer']]['getPosStart'](),this['isTutorial']&&this['prepareTutorial']();

},'prepareTutorial':function(){
this['mouse']=ig['game']['spawnEntity'](EntityMouseTutorial,-0x3e7,-0x3e7,{
'zIndex':this['zIndex']+0xc8
}),ig['ua']['mobile']||(this['key']=ig['game']['spawnEntity'](EntityKeyTutorial,-0x3e7,-0x3e7,{
'zIndex':this['zIndex']+0xc8
})),this['mouse']['setScale'](1.3,1.3),this['key']&&this['key']['setScale'](1.3,1.3),this['mouse']['setAnchoredPosition'](-this['mouse']['size']['x']/0x2,-0x96,'center-middle'),this['key']&&this['key']['setAnchoredPosition'](-this['key']['size']['x']/0x2,0x64,'center-middle'),this['stopCar'](),this['doTutorial'](),this['disableAllButtons']();

},'stopCar':function(){
for(var _0x3c5a03=this['arrBackgrounds'][this['currentBgContainPlayer']]['lines'][0x5],_0x1e6f50=0x0;
_0x1e6f50<_0x3c5a03['length'];
_0x1e6f50++)_0x3c5a03[_0x1e6f50]['setPause']();
_0x3c5a03=this['arrBackgrounds'][this['currentBgContainPlayer']]['lines'][0x4];
for(_0x1e6f50=0x0;
_0x1e6f50<_0x3c5a03['length'];
_0x1e6f50++)_0x3c5a03[_0x1e6f50]['setPause']();

},'resumeCar':function(){
for(var _0x4edc34=this['arrBackgrounds'][this['currentBgContainPlayer']]['lines'][0x5],_0x2d6edc=0x0;
_0x2d6edc<_0x4edc34['length'];
_0x2d6edc++)_0x4edc34[_0x2d6edc]['setResume']();
_0x4edc34=this['arrBackgrounds'][this['currentBgContainPlayer']]['lines'][0x4];
for(_0x2d6edc=0x0;
_0x2d6edc<_0x4edc34['length'];
_0x2d6edc++)_0x4edc34[_0x2d6edc]['setResume']();
this['isStopCar']=!0x1;

},'doTutorial':function(){
switch(this['currentStep']){
case 0x1:this['mouse']['step1'](),this['key']&&this['key']['step1']();
break;
case 0x2:this['mouse']['step2'](),this['key']&&this['key']['step2']();

}
},'doneStep':function(){
0x1==this['currentStep']?this['currentStep']=0x2:0x2==this['currentStep']&&(this['currentStep']=0x0);

},'doneTutorial':function(){
this['currentStep']=0x0,this['mouse']&&this['mouse']['kill'](),this['key']&&this['key']['kill'](),this['enableAllbuttons'](),this['isTutorial']=!0x1,ig['game']['tutorial']=!0x1,ig['game']['saveData']();

},'getAllObjects':function(){
for(var _0x3f2185=ig['game']['getEntitiesByType'](EntityTreeInMap)['length'],_0x16f47d=0x0;
_0x16f47d<_0x3f2185;
_0x16f47d++){
var _0x56f62d=ig['game']['getEntitiesByType'](EntityTreeInMap)[_0x16f47d];
this['arrAllObjects']['push'](_0x56f62d);

}_0x3f2185=ig['game']['getEntitiesByType'](EntityCar)['length'];
for(_0x16f47d=0x0;
_0x16f47d<_0x3f2185;
_0x16f47d++)_0x56f62d=ig['game']['getEntitiesByType'](EntityCar)[_0x16f47d],this['arrAllObjects']['push'](_0x56f62d);

},'update':function(){
this['parent']();
if(!this['isPaused']){
for(var _0x525462=0x1;
_0x525462<this['arrBackgrounds']['length'];
_0x525462++)this['arrBackgrounds'][_0x525462]['anchoredPositionX']=this['arrBackgrounds'][_0x525462-0x1]['anchoredPositionX'],this['arrBackgrounds'][_0x525462]['anchoredPositionY']=this['arrBackgrounds'][_0x525462-0x1]['anchoredPositionY']-this['arrBackgrounds'][_0x525462-0x1]['size']['y']+0x46;
ig['input']['released']('moveforward')?this['goUp']():ig['input']['released']('moveleft')?this['goLeft']():ig['input']['released']('moveright')&&this['goRight'](),this['swipe'](),this['updateZindex'](),this['preparePlayCarHorn']();

}
},'draw':function(){
this['parent']();
var _0x465d29=ig['system']['context'];
_0x465d29['beginPath'](),_0x465d29['save'](),_0x465d29['fillStyle']='#00000',_0x465d29['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x465d29['restore'](),_0x465d29['closePath']();

},'swipe':function(){
ig['input']['pressed']('click')?this['startSwipe']={
'x':ig['input']['mouse']['x'],'y':ig['input']['mouse']['y']
}:ig['input']['released']('click')&&(this['releaseSwipe']={
'x':ig['input']['mouse']['x'],'y':ig['input']['mouse']['y']
},this['allowSwipe']=!0x0),this['allowSwipe']&&(this['startSwipe']&&this['releaseSwipe']&&(0x23>Math['abs'](this['releaseSwipe']['y']-this['startSwipe']['y'])?0xa<this['releaseSwipe']['x']-this['startSwipe']['x']?this['goRight']():-0xa>this['releaseSwipe']['x']-this['startSwipe']['x']?this['goLeft']():this['clickToMoveMode']&&!this['clickPauseBtn']&&this['goUp']():-0x14>this['releaseSwipe']['y']-this['startSwipe']['y']&&this['goUp']()),this['allowSwipe']=!0x1);

},'goUp':function(){
if(!this['playerDied']&&!(this['isTutorial']&&0x1!=this['currentStep'])&&!this['object']['disableJumpUp']){
var _0x447fb9=0x0,_0x38dbbf=0x0;
if(0x0!=this['currentPosJump'])_0x447fb9=this['arrBackgrounds'][this['currentBgContainPlayer']]['getPosAt'](this['currentPosJump']),_0x38dbbf=this['arrBackgrounds'][this['currentBgContainPlayer']]['getPosAt'](this['currentPosJump']-0x1),this['currentPosJump']-=0x1;
else{
var _0x447fb9=this['arrBackgrounds'][this['currentBgContainPlayer']]['getPosAt'](this['currentPosJump']),_0x5d79c5=this['arrBackgrounds'][this['currentBgContainPlayer']+0x1]['getPosStart'](),_0x38dbbf=this['arrBackgrounds'][this['currentBgContainPlayer']+0x1]['getPosAt'](_0x5d79c5);
this['currentPosJump']=_0x5d79c5;

}_0x447fb9=Math['abs'](_0x447fb9-_0x38dbbf),this['object']['resetBeforeJump'](),this['object']['jumpUp'](_0x447fb9);
switch(this['currentPosJump']){
case 0x8:this['object']['updateCurrentLineOnBg'](0x5);
break;
case 0x7:this['object']['updateCurrentLineOnBg'](0x4);
break;
case 0x5:this['object']['updateCurrentLineOnBg'](0x3);
break;
case 0x4:this['object']['updateCurrentLineOnBg'](0x2);
break;
case 0x3:this['object']['updateCurrentLineOnBg'](0x1);
break;
case 0x1:this['object']['updateCurrentLineOnBg'](0x0);
break;
default:this['object']['updateCurrentLineOnBg'](-0x1);

}if(this['object']['pos']['y']<ig['system']['height']/0x2){
this['currentNumberPosJump']+=0x1,_0x447fb9=Math['abs'](this['object']['pos']['y']-ig['system']['height']/0x2),this['object']['tween']({
'anchoredPositionY':this['object']['anchoredPositionY']+_0x447fb9
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();
for(_0x38dbbf=0x0;
_0x38dbbf<this['arrBackgrounds']['length'];
_0x38dbbf++)this['arrBackgrounds'][_0x38dbbf]['tween']({
'anchoredPositionY':this['arrBackgrounds'][_0x38dbbf]['anchoredPositionY']+_0x447fb9
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

}this['currentNumberPosJump']>=this['arrBackgrounds'][0x0]['posJumps']['length']&&(this['currentNumberPosJump']=0x0,_0x447fb9=this['arrBackgrounds']['splice'](0x0,0x1),_0x447fb9[0x0]['createCoins'](),this['arrBackgrounds']['push'](_0x447fb9[0x0])),this['addScore'](),this['isTutorial']&&(this['doneStep'](),this['doTutorial']()),this['isStopCar']&&-0x1==this['object']['currentLineOnBg']&&this['resumeCar']();

}
},'setPlayerDied':function(){
this['playerDied']=!0x0;

},'goLeft':function(){
this['isTutorial']&&0x2!=this['currentStep']||(this['checkJumpLeft']()&&this['object']['jumpLeft'](this['arrBackgrounds'][0x0]['size']['x']/this['numberSegmentsHorizontal']),this['isTutorial']&&(this['doneStep'](),this['doneTutorial']()));

},'goRight':function(){
this['isTutorial']&&0x2!=this['currentStep']||(this['checkJumpRight']()&&this['object']['jumpRight'](this['arrBackgrounds'][0x0]['size']['x']/this['numberSegmentsHorizontal']),this['isTutorial']&&(this['doneStep'](),this['doneTutorial']()));

},'preparePlayCarHorn':function(){
0x0==this['segmentTimePlayCarHorn']&&(this['segmentTimePlayCarHorn']=this['randomInt'](0x6,0x8),this['tween']({

},this['segmentTimePlayCarHorn'],{
'onComplete':function(){
this['segmentTimePlayCarHorn']=0x0,this['playCarHorn']();

}['bind'](this)
})['start']());

},'playCarHorn':function(){
switch(this['randomInt'](0x1,0x4)){
case 0x1:ig['soundHandler']['sfxPlayer']['play']('carHorn1');
break;
case 0x2:ig['soundHandler']['sfxPlayer']['play']('carHorn2');
break;
case 0x3:ig['soundHandler']['sfxPlayer']['play']('carHorn3');

}
},'randomInt':function(_0x341449,_0x38a7a5){
return Math['floor'](Math['random']()*(_0x38a7a5-_0x341449)+_0x341449);

},'checkJumpLeft':function(){
return this['object']['pos']['x']-this['arrBackgrounds'][0x0]['size']['x']/this['numberSegmentsHorizontal']>this['arrBackgrounds'][0x0]['pos']['x']?!0x0:!0x1;

},'checkJumpRight':function(){
return this['object']['pos']['x']+this['object']['size']['x']+this['arrBackgrounds'][0x0]['size']['x']/this['numberSegmentsHorizontal']<this['arrBackgrounds'][0x0]['pos']['x']+this['arrBackgrounds'][0x0]['size']['x']?!0x0:!0x1;

},'addScore':function(){
this['currentScore']++,this['currentScoreText']['text']=this['currentScore'];

},'addCoin':function(){
this['totalCoins']++,this['coinText']['text']=this['totalCoins'],this['saveTotalCoins']();

},'updateCoinText':function(_0x3c92a6){
this['totalCoins']=_0x3c92a6,this['coinText']['text']=_0x3c92a6,this['saveTotalCoins']();

},'changeCurrentCharacter':function(_0x18091f){
this['object']&&this['object']['name']!=_0x18091f&&this['spawnObject'](_0x18091f);

},'updateZindex':function(){
if(!(Date['now']()-this['currentTimeUpdateZindex']<this['timeUpdateZindex'])){
this['currentTimeUpdateZindex']=Date['now']();
for(var _0x3f1983=0x0;
_0x3f1983<this['arrAllObjects']['length'];
_0x3f1983++)this['arrAllObjects'][_0x3f1983]['zIndex']=0x66+0x2*this['arrAllObjects'][_0x3f1983]['line'];
this['object']['zIndex']=0x66+(0x0==this['object']['line']?0x1:0x2*this['object']['line']),ig['game']['sortEntitiesDeferred']();

}
},'spawnObject':function(_0x3a37cb){
var _0x16097f=null;
switch(_0x3a37cb){
case null:_0x16097f=ig['game']['spawnEntity'](EntityBear,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x2,'addCoin':this['addCoin']['bind'](this),'checkGoOutGameArea':this['checkGoOutGameArea']['bind'](this),'disablePauseGame':this['disableAllButtons']['bind'](this)
}),this['object']&&this['object']['kill'](),this['object']=_0x16097f;
break;
case'bear':_0x16097f=ig['game']['spawnEntity'](EntityBear,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x2,'addCoin':this['addCoin']['bind'](this),'checkGoOutGameArea':this['checkGoOutGameArea']['bind'](this),'disablePauseGame':this['disableAllButtons']['bind'](this)
}),this['object']&&(_0x16097f['setAnchoredPosition'](this['object']['anchoredPositionX'],this['object']['anchoredPositionY'],'center-middle'),this['object']['kill']()),this['object']=_0x16097f;
break;
case'mammoth':_0x16097f=ig['game']['spawnEntity'](EntityMammoth,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x2,'addCoin':this['addCoin']['bind'](this),'checkGoOutGameArea':this['checkGoOutGameArea']['bind'](this),'disablePauseGame':this['disableAllButtons']['bind'](this)
}),this['object']&&(_0x16097f['setAnchoredPosition'](this['object']['anchoredPositionX'],this['object']['anchoredPositionY'],'center-middle'),this['object']['kill']()),this['object']=_0x16097f;
break;
case'penguin':_0x16097f=ig['game']['spawnEntity'](EntityPenguin,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x2,'addCoin':this['addCoin']['bind'](this),'checkGoOutGameArea':this['checkGoOutGameArea']['bind'](this),'disablePauseGame':this['disableAllButtons']['bind'](this)
}),this['object']&&(_0x16097f['setAnchoredPosition'](this['object']['anchoredPositionX'],this['object']['anchoredPositionY'],'center-middle'),this['object']['kill']()),this['object']=_0x16097f;
break;
case'walrus':_0x16097f=ig['game']['spawnEntity'](EntityWalrus,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x2,'addCoin':this['addCoin']['bind'](this),'checkGoOutGameArea':this['checkGoOutGameArea']['bind'](this),'disablePauseGame':this['disableAllButtons']['bind'](this)
}),this['object']&&(_0x16097f['setAnchoredPosition'](this['object']['anchoredPositionX'],this['object']['anchoredPositionY'],'center-middle'),this['object']['kill']()),this['object']=_0x16097f;
break;
case'wolf':_0x16097f=ig['game']['spawnEntity'](EntityWolf,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x2,'addCoin':this['addCoin']['bind'](this),'checkGoOutGameArea':this['checkGoOutGameArea']['bind'](this),'disablePauseGame':this['disableAllButtons']['bind'](this)
}),this['object']&&(_0x16097f['setAnchoredPosition'](this['object']['anchoredPositionX'],this['object']['anchoredPositionY'],'center-middle'),this['object']['kill']()),this['object']=_0x16097f;

}this['object']['line']=0x8,ig['game']['sortEntitiesDeferred']();

},'checkGoOutGameArea':function(){
var _0x299204=this['arrBackgrounds'][0x0];
if(this['object']['pos']['x']+this['size']['x']/0x2>_0x299204['pos']['x']+_0x299204['size']['x']||this['object']['pos']['x']<_0x299204['pos']['x']-this['object']['size']['x']/0x2)ig['soundHandler']['sfxPlayer']['play']('jumpPlatform'),this['object']['tweenHideObject']();

},'showResultPanel':function(){
this['disableAllButtons'](),this['pauseGame'](),this['resultPopup']||(this['resultPopup']=ig['game']['spawnEntity'](EntityResultPopup,0x64,0x64,{
'controller':this,'zIndex':this['zIndexPopups']['result']+0xc8,'currentScore':this['currentScore']
})),this['resultPopup']['isShowingPopup']||this['resultPopup']['showPopup'](),this['saveTotalCoins']();

},'saveHighScore':function(){

},'saveTotalCoins':function(){
ig['game']['coin']=this['totalCoins'],ig['game']['saveData']();

},'hideResultPanel':function(){
this['enableAllbuttons'](),this['resultPopup']&&(this['resultPopup']['hidePopup'](),this['resultPopup']=null);

},'gameOver':function(){
ig['game']['score']=this['_currentScore'],ig['game']['director']['jumpTo'](LevelResult);

},'showPausePopup':function(){
this['disableAllButtons'](),this['clickPauseBtn']=!0x0,this['pausePopup']||(this['pausePopup']=ig['game']['spawnEntity'](EntityPausePopup,0x64,0x64,{
'controller':this,'zIndex':this['zIndexPopups']['pause']+0xc8
})),this['pausePopup']['showPopup']();

},'hidePausePopup':function(){
this['enableAllbuttons'](),this['clickPauseBtn']=!0x1,this['pausePopup']&&(this['pausePopup']['hidePopup'](),this['pausePopup']=null);

},'showShopPopup':function(){
this['disableAllButtons'](),this['pausePopup']&&this['pausePopup']['disableAllButtons'](),this['shopPopup']||(this['shopPopup']=ig['game']['spawnEntity'](EntityShopPopup,0x64,0x64,{
'controller':this,'zIndex':this['zIndexPopups']['shop']+0xc8
})),this['shopPopup']['showPopup']();

},'hideShopPopup':function(){
this['pausePopup']&&this['pausePopup']['enableAllbuttons'](),this['shopPopup']&&(this['shopPopup']['hidePopup'](),this['shopPopup']=null);

},'disableAllButtons':function(){
this['pauseButton']['disableClick']();

},'enableAllbuttons':function(){
this['pauseButton']['enableClick']();

},'pauseGame':function(){
this['isPaused']=!0x0,this['object']['setPause']();
for(var _0x53cb63=0x1;
_0x53cb63<this['arrBackgrounds']['length'];
_0x53cb63++)this['arrBackgrounds'][_0x53cb63]['setPause']();

},'resumeGame':function(){
this['isPaused']=!0x1,this['object']['setResume']();
for(var _0x8d0b25=0x1;
_0x8d0b25<this['arrBackgrounds']['length'];
_0x8d0b25++)this['arrBackgrounds'][_0x8d0b25]['setResume']();

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.game')['requires']('impact.image','game.entities.controllers.game-controller')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.menu.menu-background')['requires']('impact.entity')['defines'](function(){
EntityMenuBackground=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/background/landscape.png',0xb40,0x3c0),'size':{
'x':0xb40,'y':0x3c0
},'sizeori':{
'x':0xb40,'y':0x3c0
},'currentScaleWidAndHei':null,'_alpha':0x0,'init':function(_0x4dfd2d,_0x2ae0ef,_0x4c157a){
this['parent'](_0x4dfd2d,_0x2ae0ef,_0x4c157a),this['addAnim']('idle',0x1,[0x0]),this['initData']();

},'initData':function(){
this['currentAnim']['alpha']=0x0,this['tween']({
'_alpha':0x1
},0.5,{
'onUpdate':function(){
this['currentAnim']['alpha']=this['_alpha'];

}['bind'](this)
})['start']();

},'update':function(){
this['parent'](),ig['system']['width']/ ig['system']['height']!=this['currentScaleWidAndHei']&&(this['currentScaleWidAndHei']=ig['system']['width']/ ig['system']['height'],this['adjustAnchoredPositionButton']());

},'adjustAnchoredPositionButton':function(){
var _0x295a77,_0x264230;
0x1/(this['sizeori']['x']/this['sizeori']['y'])<=0x1/(ig['system']['width']/ ig['system']['height'])?_0x295a77=_0x264230=ig['system']['height']/this['sizeori']['y']:_0x264230=_0x295a77=ig['system']['width']/this['sizeori']['x'],this['setScale'](_0x295a77,_0x264230),this['anchoredPositionX']=-this['size']['x']/0x2,this['anchoredPositionY']=-this['size']['y']/0x2;

},'setScale':function(_0x33174c,_0x16d748){
var _0x1b8a87=this['size']['x'],_0x191ee2=this['size']['y'];
this['scale']['x']=_0x33174c||this['scale']['x'],this['scale']['y']=_0x16d748||this['scale']['y'],this['_scale']['x']=this['scale']['x']/ ig['system']['scale'],this['_scale']['y']=this['scale']['y']/ ig['system']['scale'],this['offset']['x']=this['_offset']['x']*this['_scale']['x'],this['offset']['y']=this['_offset']['y']*this['_scale']['y'],this['size']['x']=this['_size']['x']*this['_scale']['x'],this['size']['y']=this['_size']['y']*this['_scale']['y'],this['pos']['x']+=(_0x1b8a87-this['size']['x'])/0x2,this['pos']['y']+=(_0x191ee2-this['size']['y'])/0x2;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.menu.title')['requires']('impact.entity')['defines'](function(){
EntityTitle=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/title/title.png',0x384,0xd1),'size':{
'x':0x384,'y':0xd1
},'init':function(_0x15e7c2,_0x6b620a,_0x428502){
this['parent'](_0x15e7c2,_0x6b620a,_0x428502),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.button.play-button')['requires']('game.entities.button.button-origin')['defines'](function(){
EntityPlayButton=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/play-button.png',0x100,0x88),'size':{
'x':0x100,'y':0x88
},'init':function(_0x35baea,_0x163305,_0x105be6){
this['parent'](_0x35baea,_0x163305,_0x105be6),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'clicked':function(){
this['parent'](),this['controller']['frog']['setPosTween']();

},'handleClick':function(){
this['parent'](),ig['game']['director']['jumpTo'](LevelGame);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.button.moregame-button')['requires']('game.entities.buttons.button','game.entities.button.button-origin','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGame=EntityButtonOrigin['extend']({
'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/moregames-button.png',0x88,0x58),'size':{
'x':0x88,'y':0x58
},'init':function(_0x463bf9,_0x1ab84a,_0x3d254c){
this['addAnim']('idle',0x1,[0x0]),this['text']=_0x3d254c['text'],this['id']=_0x3d254c['id'],this['parent'](_0x463bf9,_0x1ab84a,_0x3d254c),ig['global']['wm']||(this['div_layer_name']=_0x3d254c['div_layer_name']?_0x3d254c['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent'](),this['clickableLayer']['updateSize'](this['size']['x'],this['size']['y']),this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x5be4ca=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x5be4ca&&ig['domHandler']['show'](_0x5be4ca);

},'hide':function(){
var _0x282c79=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x282c79&&ig['domHandler']['hide'](_0x282c79);

},'clicked':function(){

},'clicking':function(){

},'released':function(){
this['isEnabled']&&console['log']('more\x20game');

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.button.settings-button')['requires']('game.entities.button.button-origin')['defines'](function(){
EntitySettingsButton=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/setting-button.png',0x88,0x58),'size':{
'x':0x88,'y':0x58
},'init':function(_0xa05fdd,_0x5cf313,_0x36d5f5){
this['parent'](_0xa05fdd,_0x5cf313,_0x36d5f5),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'handleClick':function(){
this['parent'](),this['controller']['showSettingsPopup']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.settings-popup')['requires']('game.entities.popups.common-sound-popup','game.entities.button.home-button')['defines'](function(){
EntitySettingsPopup=EntityCommonSoundPopup['extend']({
'namePopup':'settings','init':function(_0x545c77,_0x3bd449,_0x114c44){
this['parent'](_0x545c77,_0x3bd449,_0x114c44);

},'update':function(){
this['parent']();

},'spawnElements':function(){
this['parent'](),this['title']['text']=_STRINGS['Game']['Settings'],this['subtitle']['text']=_STRINGS['Game']['Settings'],this['homeButton']=ig['game']['spawnEntity'](EntityHomeButton,this['x'],this['y'],{
'controller':this['controller'],'parentPopup':this['namePopup']
}),this['homeButton']['setScale'](0x1,0x1);
var _0x225097=0x0+0x1*this['homeButton']['size']['x'];
this['panel']['anchoredPositionY']=-(this['panel']['size']['y']+this['homeButton']['size']['y']+0x1e)/0x2-this['_posYBegin'],this['title']['anchoredPositionY']=this['panel']['anchoredPositionY']+0x69,this['subtitle']['anchoredPositionY']=this['panel']['anchoredPositionY']+0x6c,this['soundIcon']['anchoredPositionX']=this['panel']['anchoredPositionX']+0x82,this['soundIcon']['anchoredPositionY']=this['panel']['anchoredPositionY']+0x96,this['musicIcon']['anchoredPositionX']=this['panel']['anchoredPositionX']+0x82,this['musicIcon']['anchoredPositionY']=this['panel']['anchoredPositionY']+0xeb,this['soundButton']['anchoredPositionX']=this['panel']['anchoredPositionX']+0x118,this['soundButton']['anchoredPositionY']=this['panel']['anchoredPositionY']+0xbc,this['musicButton']['anchoredPositionX']=this['panel']['anchoredPositionX']+0x118,this['musicButton']['anchoredPositionY']=this['panel']['anchoredPositionY']+0x110,this['homeButton']['setAnchoredPosition'](0.5*-_0x225097,this['panel']['anchoredPositionY']+this['panel']['size']['y']-0x82,'center-middle'),this['addElementToArray'](this['homeButton']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.menu-controller')['requires']('game.entities.controllers.controller','game.entities.menu.menu-background','game.entities.menu.title','game.entities.icons.frog','game.entities.button.play-button','game.entities.button.moregame-button','game.entities.button.shop-button','game.entities.button.settings-button','game.entities.popups.shop-popup','game.entities.popups.settings-popup')['defines'](function(){
EntityMenuController=EntityController['extend']({
'namePage':'menupage','init':function(_0x37f098,_0x521557,_0x5aa3c7){
this['parent'](_0x37f098,_0x521557,_0x5aa3c7),ig['loader']['_drawStatus']=0x0,this['spawnElements']();

},'update':function(){
this['parent']();

},'spawnElements':function(){
this['menuBg']=ig['game']['spawnEntity'](EntityMenuBackground,0x0,0x0,{

}),this['fullscreenBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0x14,0x14,{
'enterImage':new ig['Image']('media/graphics/misc/expand-button.png'),'exitImage':new ig['Image']('media/graphics/misc/shrink-button.png')
}),this['title']=ig['game']['spawnEntity'](EntityTitle,0x0,0x0,{
'zIndex':this['zIndex']+0x1
}),this['frog']=ig['game']['spawnEntity'](EntityFrog,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x1
}),this['playButton']=ig['game']['spawnEntity'](EntityPlayButton,-0x270f,-0x270f,{
'controller':this,'zIndex':this['zIndex']+0x1
}),this['shopButton']=ig['game']['spawnEntity'](EntityShopButton,-0x270f,-0x270f,{
'controller':this,'parentPopup':this['namePage'],'zIndex':this['zIndex']+0x1
}),this['settingsButton']=ig['game']['spawnEntity'](EntitySettingsButton,-0x270f,-0x270f,{
'controller':this,'zIndex':this['zIndex']+0x1
}),this['playButton']['setScale'](0x1,0x1),this['shopButton']['setScale'](0x1,0x1),this['settingsButton']['setScale'](0x1,0x1),_SETTINGS['MoreGames']['Enabled']&&(this['moregameButton']=ig['game']['spawnEntity'](EntityButtonMoreGame,0x64,0xc8,{
'zIndex':this['zIndex']+0x1
}),this['moregameButton']['setScale'](0x1,0x1),this['moregameButton']['setAnchoredPosition'](-this['moregameButton']['size']['x']-0x14,0x14,'top-right'),this['addButtonToArray'](this['moregameButton'])),this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2,-0x12c,'center-middle'),this['frog']['setAnchoredPosition'](-this['frog']['size']['x']/0x2+0xa,-0x54,'center-middle'),this['playButton']['setAnchoredPosition'](-this['playButton']['size']['x']/0x2,0x32,'center-middle'),this['settingsButton']['setAnchoredPosition'](this['playButton']['anchoredPositionX']-this['settingsButton']['size']['x']/0x2,0xd2,'center-middle'),this['shopButton']['setAnchoredPosition'](this['playButton']['anchoredPositionX']+this['playButton']['size']['x']-this['shopButton']['size']['x']/0x2,0xd2,'center-middle'),this['menuBg']['setAnchoredPosition'](-this['menuBg']['size']['x']/0x2,-this['menuBg']['size']['y']/0x2,'center-middle'),this['addButtonToArray'](this['playButton']),this['addButtonToArray'](this['shopButton']),this['addButtonToArray'](this['settingsButton']);

},'showShopPopup':function(){
this['disableAllButtons'](),this['shopPopup']||(this['shopPopup']=ig['game']['spawnEntity'](EntityShopPopup,0x64,0x64,{
'controller':this,'zIndex':this['zIndex']+0x14
})),this['shopPopup']['showPopup']();

},'hideShopPopup':function(){
this['enableAllbuttons'](),this['shopPopup']&&(this['shopPopup']['hidePopup'](),this['shopPopup']=null);

},'showSettingsPopup':function(){
this['disableAllButtons'](),this['settingsPopup']||(this['settingsPopup']=ig['game']['spawnEntity'](EntitySettingsPopup,0x64,0x64,{
'controller':this,'zIndex':this['zIndex']+0x14
})),this['settingsPopup']['showPopup']();

},'hideSettingsPopup':function(){
this['enableAllbuttons'](),this['settingsPopup']&&(this['settingsPopup']['hidePopup'](),this['settingsPopup']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.menu')['requires']('impact.image','game.entities.controllers.menu-controller')['defines'](function(){
LevelMenu={
'entities':[{
'type':'EntityMenuController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.result-controller')['requires']('game.entities.controllers.controller','game.entities.popups.result-popup')['defines'](function(){
EntityResultController=EntityController['extend']({
'init':function(_0x46d53e,_0x26e5e1,_0xe5b0b4){
this['parent'](_0x46d53e,_0x26e5e1,_0xe5b0b4),ig['loader']['_drawStatus']=0x0,this['spawnElements'](),this['showResultPopup']();

},'update':function(){
this['parent']();

},'draw':function(){
var _0x415401=ig['system']['context'];
_0x415401['fillStyle']='#adeaf9',_0x415401['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'spawnElements':function(){

},'showResultPopup':function(){
ig['soundHandler']['sfxPlayer']['play']('popup'),this['resultPopup']=ig['game']['spawnEntity'](EntityResultPopup,0x64,0x64,{
'controller':this,'zIndex':this['zIndex']+0x5
}),this['resultPopup']['showPopup']();

},'hideResultPopup':function(){
ig['soundHandler']['sfxPlayer']['play']('popup'),this['resultPopup']&&this['resultPopup']['hidePopup']();

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.result')['requires']('impact.image','game.entities.controllers.result-controller')['defines'](function(){
LevelResult={
'entities':[{
'type':'EntityResultController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.scale','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.packer.packer-plugin','plugins.responsive.responsive-plugin','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.game','game.levels.menu','game.levels.result')['defines'](function(){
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
'name':'MJS-Frogga','version':'1.0.0','frameworkVersion':'1.0.11','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['initData'](),this['loadData'](),this['finalize'](),this['showDebugMenu']();

},'initData':function(){
return this['sessionData']={
'sound':0x1,'music':0x1,'score':0x0,'highScore':0x0,'currentCharacter':null,'activeCharacters':[0x0],'tutorial':!![],'coin':0x0,'clickToMove':![]
};

},'loadData':function(){
ig['game']['loadAll'](),this['sound']=this['sessionData']['sound'],this['music']=this['sessionData']['music'],this['score']=this['sessionData']['score']||0x0,this['highScore']=this['sessionData']['highScore']||0x0,this['currentCharacter']=this['sessionData']['currentCharacter']||null,this['activeCharacters']=this['sessionData']['activeCharacters']||[0x0],this['tutorial']=this['sessionData']['tutorial'],this['coin']=this['sessionData']['coin']||0x0,this['clickToMove']=this['sessionData']['clickToMove']||![];

},'saveData':function(){
this['sessionData']['sound']=this['sound'],this['sessionData']['music']=this['music'],this['sessionData']['score']=this['score'],this['sessionData']['highScore']=this['highScore'],this['sessionData']['currentCharacter']=this['currentCharacter'],this['sessionData']['activeCharacters']=this['activeCharacters'],this['sessionData']['tutorial']=this['tutorial'],this['sessionData']['coin']=this['coin'],this['sessionData']['clickToMove']=this['clickToMove'],ig['game']['saveAll']();

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x2024b1=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x2024b1,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x2024b1);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x133c29){
console['log'](_0x133c29);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelGame,LevelResult]):this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelGame,LevelResult]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x2ba099){
console['log'](_0x2ba099),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);

},'fpsCount':function(){
!this['fpsTimer']&&(this['fpsTimer']=new ig['Timer'](0x1)),this['fpsTimer']&&this['fpsTimer']['delta']()<0x0?this['fpsCounter']!=null?this['fpsCounter']++:this['fpsCounter']=0x0:(ig['game']['fps']=this['fpsCounter'],this['fpsCounter']=0x0,this['fpsTimer']['reset']());

},'endGame':function(){
console['log']('End\x20game'),ig['soundHandler']['bgmPlayer']['stop'](),ig['apiHandler']['run']('MJSEnd');

},'resetPlayerStats':function(){
ig['log']('resetting\x20player\x20stats\x20...'),this['playerStats']={
'id':this['playerStats']?this['playerStats']['id']:null
};

},'pauseGame':function(){
ig['game']['_isPaused']=!![],ig['system']['stopRunLoop']['call'](ig['system']),ig['game']['tweens']['onSystemPause'](),console['log']('Game\x20Paused');

},'resumeGame':function(){
ig['game']['_isPaused']=![],ig['system']['startRunLoop']['call'](ig['system']),ig['game']['tweens']['onSystemResume'](),console['log']('Game\x20Resumed');

},'showOverlay':function(_0x54350f){
for(i=0x0;
i<_0x54350f['length'];
i++){
if($('#'+_0x54350f[i]))$('#'+_0x54350f[i])['show']();
if(document['getElementById'](_0x54350f[i]))document['getElementById'](_0x54350f[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x30fa1b){
for(i=0x0;
i<_0x30fa1b['length'];
i++){
if($('#'+_0x30fa1b[i]))$('#'+_0x30fa1b[i])['hide']();
if(document['getElementById'](_0x30fa1b[i]))document['getElementById'](_0x30fa1b[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x1b26ef=0x0;
_0x1b26ef<this['entities']['length'];
_0x1b26ef++){
this['entities'][_0x1b26ef]['ignorePause']&&this['entities'][_0x1b26ef]['update']();

}
},'checkWhilePaused':function(){
var _0x5d1319={

};
for(var _0xd7f7c=0x0;
_0xd7f7c<this['entities']['length'];
_0xd7f7c++){
var _0x3fcd18=this['entities'][_0xd7f7c];
if(_0x3fcd18['ignorePause']){
if(_0x3fcd18['type']==ig['Entity']['TYPE']['NONE']&&_0x3fcd18['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x3fcd18['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x1002b0={

},_0x4b6b23=Math['floor'](_0x3fcd18['pos']['x']/this['cellSize']),_0x4d3858=Math['floor'](_0x3fcd18['pos']['y']/this['cellSize']),_0x4f96a2=Math['floor']((_0x3fcd18['pos']['x']+_0x3fcd18['size']['x'])/this['cellSize'])+0x1,_0x21f8c6=Math['floor']((_0x3fcd18['pos']['y']+_0x3fcd18['size']['y'])/this['cellSize'])+0x1;
for(var _0x17781f=_0x4b6b23;
_0x17781f<_0x4f96a2;
_0x17781f++){
for(var _0x92ec98=_0x4d3858;
_0x92ec98<_0x21f8c6;
_0x92ec98++){
if(!_0x5d1319[_0x17781f])_0x5d1319[_0x17781f]={

},_0x5d1319[_0x17781f][_0x92ec98]=[_0x3fcd18];
else{
if(!_0x5d1319[_0x17781f][_0x92ec98])_0x5d1319[_0x17781f][_0x92ec98]=[_0x3fcd18];
else{
var _0x3179b4=_0x5d1319[_0x17781f][_0x92ec98];
for(var _0x3a476f=0x0;
_0x3a476f<_0x3179b4['length'];
_0x3a476f++){
_0x3fcd18['touches'](_0x3179b4[_0x3a476f])&&!_0x1002b0[_0x3179b4[_0x3a476f]['id']]&&(_0x1002b0[_0x3179b4[_0x3a476f]['id']]=!![],ig['Entity']['checkPair'](_0x3fcd18,_0x3179b4[_0x3a476f]));

}_0x3179b4['push'](_0x3fcd18);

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
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0xb33850,_0x54f3cd,_0x2a6d5e){
var _0x412e27=_0xb33850['canvas'];
_0xb33850['clearRect'](0x0,0x0,_0x54f3cd,_0x2a6d5e),_0x412e27['style']['display']='none',_0x412e27['offsetHeight'],_0x412e27['style']['display']='inherit';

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
},'debugCL':function(_0x3af2db){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x3af2db)):(this['debug']['length']<0x32?this['debug']['push'](_0x3af2db):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x3af2db)),this['debugLine']++),console['log'](_0x3af2db);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

}
}),ig['packer']['initPacker'](function(){
ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x1a3af4=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x1a3af4,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x1a3af4,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient']();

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
