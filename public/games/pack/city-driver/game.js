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
'Header':'SETTINGS','Header2':'PAUSED','BGM':'BGM\x20%i','SFX':'SFX\x20%i','On':'On','Off':'Off'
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
'Version':'1.0.0','Build':'9','DisplayLog':!0x0,'DrawVersion':!0x0,'FontSize':'16px','FontFamily':'Arial','FillStyle':'#000000'
},'RewardedVideo':{
'Enabled':!0x0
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
var _0x40fa0b=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x35792a=_0x40fa0b['MobileAdInGamePreroll'],_0x43ebe9=_0x35792a+_0x40fa0b['MobileAdInGamePreroll2'],_0x40fa0b=_0x43ebe9+_0x40fa0b['MobileAdInGamePreroll3'],_0x111ad4=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x111ad4),_0x111ad4<=_0x35792a?this['selectedOverlayName']='MobileAdInGamePreroll':_0x111ad4<=_0x43ebe9?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x111ad4<=_0x40fa0b&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x50fc5b){
var _0x13aabc=_0x50fc5b,_0x1d8ec4=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x13aabc+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x13aabc--,0x0>_0x13aabc&&(clearInterval(_0x1d8ec4),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x63962a=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x30dd02=_0x63962a['MobileAdInGameHeader'],_0x9848e0=_0x30dd02+_0x63962a['MobileAdInGameHeader2'],_0x63962a=_0x9848e0+_0x63962a['MobileAdInGameHeader3'],_0x3b7c03=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x3b7c03),_0x3b7c03<=_0x30dd02?this['selectedOverlayName']='MobileAdInGameHeader':_0x3b7c03<=_0x9848e0?this['selectedOverlayName']='MobileAdInGameHeader2':_0x3b7c03<=_0x63962a&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0xdf9b11){
var _0x13bdc6=setInterval(function(){
_0xdf9b11--,0x0>_0xdf9b11&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x13bdc6));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x4cbf92=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x1f29d0=_0x4cbf92['MobileAdInGameFooter'],_0x372a5b=_0x1f29d0+_0x4cbf92['MobileAdInGameFooter2'],_0x4cbf92=_0x372a5b+_0x4cbf92['MobileAdInGameFooter3'],_0x4709f2=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4709f2),_0x4709f2<=_0x1f29d0?this['selectedOverlayName']='MobileAdInGameFooter':_0x4709f2<=_0x372a5b?this['selectedOverlayName']='MobileAdInGameFooter2':_0x4709f2<=_0x4cbf92&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x4ff662){
var _0x1c167c=setInterval(function(){
_0x4ff662--,0x0>_0x4ff662&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x1c167c));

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
var _0x43d029=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x3e3b25=_0x43d029['MobileAdInGameEnd'],_0x54dbeb=_0x3e3b25+_0x43d029['MobileAdInGameEnd2'],_0x43d029=_0x54dbeb+_0x43d029['MobileAdInGameEnd3'],_0x5938f3=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x5938f3),_0x5938f3<=_0x3e3b25?this['selectedOverlayName']='MobileAdInGameEnd':_0x5938f3<=_0x54dbeb?this['selectedOverlayName']='MobileAdInGameEnd2':_0x5938f3<=_0x43d029&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x35dc6d){
var _0x7162f9=_0x35dc6d,_0x207c6d=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x7162f9+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x7162f9--,0x0>_0x7162f9&&(clearInterval(_0x207c6d),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x4f168a,_0x3431b3){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x4f168a['document']?_0x3431b3(_0x4f168a,!0x0):function(_0x2ce11c){
if(!_0x2ce11c['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x3431b3(_0x2ce11c);

}:_0x3431b3(_0x4f168a);

}('undefined'!=typeof window?window:this,function(_0x403541,_0x4da104){
function _0x2c7d07(_0x442484,_0x11215d){
_0x11215d=_0x11215d||_0x57a940;
var _0x3bb9db=_0x11215d['createElement']('script');
_0x3bb9db['text']=_0x442484,_0x11215d['head']['appendChild'](_0x3bb9db)['parentNode']['removeChild'](_0x3bb9db);

}function _0x43ae56(_0x3ffa48){
var _0x234caa=!!_0x3ffa48&&'length'in _0x3ffa48&&_0x3ffa48['length'],_0x43088a=_0x5bf007['type'](_0x3ffa48);
return'function'!==_0x43088a&&!_0x5bf007['isWindow'](_0x3ffa48)&&('array'===_0x43088a||0x0===_0x234caa||'number'==typeof _0x234caa&&0x0<_0x234caa&&_0x234caa-0x1 in _0x3ffa48);

}function _0x114d57(_0x3f551d,_0x26f9ca){
return _0x3f551d['nodeName']&&_0x3f551d['nodeName']['toLowerCase']()===_0x26f9ca['toLowerCase']();

}function _0xd751cb(_0x1d7698,_0x294b4f,_0x98f333){
return _0x5bf007['isFunction'](_0x294b4f)?_0x5bf007['grep'](_0x1d7698,function(_0x3d4d59,_0x49f212){
return!!_0x294b4f['call'](_0x3d4d59,_0x49f212,_0x3d4d59)!==_0x98f333;

}):_0x294b4f['nodeType']?_0x5bf007['grep'](_0x1d7698,function(_0x497876){
return _0x497876===_0x294b4f!==_0x98f333;

}):'string'!=typeof _0x294b4f?_0x5bf007['grep'](_0x1d7698,function(_0x3e8319){
return-0x1<_0x880ab0['call'](_0x294b4f,_0x3e8319)!==_0x98f333;

}):_0x5cf358['test'](_0x294b4f)?_0x5bf007['filter'](_0x294b4f,_0x1d7698,_0x98f333):(_0x294b4f=_0x5bf007['filter'](_0x294b4f,_0x1d7698),_0x5bf007['grep'](_0x1d7698,function(_0xdbd75){
return-0x1<_0x880ab0['call'](_0x294b4f,_0xdbd75)!==_0x98f333&&0x1===_0xdbd75['nodeType'];

}));

}function _0x456870(_0x5ee3c5,_0x4bafa5){
for(;
(_0x5ee3c5=_0x5ee3c5[_0x4bafa5])&&0x1!==_0x5ee3c5['nodeType'];
);
return _0x5ee3c5;

}function _0x4303eb(_0x279b2b){
return _0x279b2b;

}function _0x4c70d9(_0x440e01){
throw _0x440e01;

}function _0x48fffc(_0x731c52,_0x50806a,_0x46ec00,_0x67cf1d){
var _0x4ee837;
try{
_0x731c52&&_0x5bf007['isFunction'](_0x4ee837=_0x731c52['promise'])?_0x4ee837['call'](_0x731c52)['done'](_0x50806a)['fail'](_0x46ec00):_0x731c52&&_0x5bf007['isFunction'](_0x4ee837=_0x731c52['then'])?_0x4ee837['call'](_0x731c52,_0x50806a,_0x46ec00):_0x50806a['apply'](void 0x0,[_0x731c52]['slice'](_0x67cf1d));

}catch(_0x39b94b){
_0x46ec00['apply'](void 0x0,[_0x39b94b]);

}
}function _0x594f5a(){
_0x57a940['removeEventListener']('DOMContentLoaded',_0x594f5a),_0x403541['removeEventListener']('load',_0x594f5a),_0x5bf007['ready']();

}function _0x2ea8f4(){
this['expando']=_0x5bf007['expando']+_0x2ea8f4['uid']++;

}function _0xe98a6c(_0x45460c,_0x36265c,_0x2b6bc8){
var _0xb62676;
if(void 0x0===_0x2b6bc8&&0x1===_0x45460c['nodeType']){
if(_0xb62676='data-'+_0x36265c['replace'](_0x26f692,'-$&')['toLowerCase'](),_0x2b6bc8=_0x45460c['getAttribute'](_0xb62676),'string'==typeof _0x2b6bc8){
try{
_0x2b6bc8='true'===_0x2b6bc8||'false'!==_0x2b6bc8&&('null'===_0x2b6bc8?null:_0x2b6bc8===+_0x2b6bc8+''?+_0x2b6bc8:_0x25ec94['test'](_0x2b6bc8)?JSON['parse'](_0x2b6bc8):_0x2b6bc8);

}catch(_0x305237){

}_0x5500dc['set'](_0x45460c,_0x36265c,_0x2b6bc8);

}else _0x2b6bc8=void 0x0;

}return _0x2b6bc8;

}function _0x5598ce(_0x4a2b21,_0x198cc3,_0x3e5113,_0x31cda4){
var _0x31a6b1,_0x226b5e=0x1,_0x368d2a=0x14,_0x516d2a=_0x31cda4?function(){
return _0x31cda4['cur']();

}:function(){
return _0x5bf007['css'](_0x4a2b21,_0x198cc3,'');

},_0x7611f4=_0x516d2a(),_0x5d0b49=_0x3e5113&&_0x3e5113[0x3]||(_0x5bf007['cssNumber'][_0x198cc3]?'':'px'),_0x248b80=(_0x5bf007['cssNumber'][_0x198cc3]||'px'!==_0x5d0b49&&+_0x7611f4)&&_0x379dcd['exec'](_0x5bf007['css'](_0x4a2b21,_0x198cc3));
if(_0x248b80&&_0x248b80[0x3]!==_0x5d0b49){
_0x5d0b49=_0x5d0b49||_0x248b80[0x3],_0x3e5113=_0x3e5113||[],_0x248b80=+_0x7611f4||0x1;
do _0x226b5e=_0x226b5e||'.5',_0x248b80/=_0x226b5e,_0x5bf007['style'](_0x4a2b21,_0x198cc3,_0x248b80+_0x5d0b49);
while(_0x226b5e!==(_0x226b5e=_0x516d2a()/_0x7611f4)&&0x1!==_0x226b5e&&--_0x368d2a);

}return _0x3e5113&&(_0x248b80=+_0x248b80||+_0x7611f4||0x0,_0x31a6b1=_0x3e5113[0x1]?_0x248b80+(_0x3e5113[0x1]+0x1)*_0x3e5113[0x2]:+_0x3e5113[0x2],_0x31cda4&&(_0x31cda4['unit']=_0x5d0b49,_0x31cda4['start']=_0x248b80,_0x31cda4['end']=_0x31a6b1)),_0x31a6b1;

}function _0x4dee9c(_0x314da7,_0x21d5fb){
for(var _0x2a27f7,_0x4e4217,_0x272a38=[],_0x2bbdff=0x0,_0x37e219=_0x314da7['length'];
_0x2bbdff<_0x37e219;
_0x2bbdff++)if(_0x4e4217=_0x314da7[_0x2bbdff],_0x4e4217['style']){
if(_0x2a27f7=_0x4e4217['style']['display'],_0x21d5fb){
if('none'===_0x2a27f7&&(_0x272a38[_0x2bbdff]=_0x1357a8['get'](_0x4e4217,'display')||null,_0x272a38[_0x2bbdff]||(_0x4e4217['style']['display']='')),''===_0x4e4217['style']['display']&&_0x500539(_0x4e4217)){
_0x2a27f7=_0x272a38;
var _0x5245f3=_0x2bbdff,_0x438a11,_0x1d1a48=void 0x0;
_0x438a11=_0x4e4217['ownerDocument'];
var _0x1e2c3d=_0x4e4217['nodeName'];
_0x438a11=(_0x4e4217=_0x24aed3[_0x1e2c3d])?_0x4e4217:(_0x1d1a48=_0x438a11['body']['appendChild'](_0x438a11['createElement'](_0x1e2c3d)),_0x4e4217=_0x5bf007['css'](_0x1d1a48,'display'),_0x1d1a48['parentNode']['removeChild'](_0x1d1a48),'none'===_0x4e4217&&(_0x4e4217='block'),_0x24aed3[_0x1e2c3d]=_0x4e4217,_0x4e4217),_0x2a27f7[_0x5245f3]=_0x438a11;

}
}else'none'!==_0x2a27f7&&(_0x272a38[_0x2bbdff]='none',_0x1357a8['set'](_0x4e4217,'display',_0x2a27f7));

}for(_0x2bbdff=0x0;
_0x2bbdff<_0x37e219;
_0x2bbdff++)null!=_0x272a38[_0x2bbdff]&&(_0x314da7[_0x2bbdff]['style']['display']=_0x272a38[_0x2bbdff]);
return _0x314da7;

}function _0x1b9339(_0x48f747,_0x4903e1){
var _0x10b637;
return _0x10b637='undefined'!=typeof _0x48f747['getElementsByTagName']?_0x48f747['getElementsByTagName'](_0x4903e1||'*'):'undefined'!=typeof _0x48f747['querySelectorAll']?_0x48f747['querySelectorAll'](_0x4903e1||'*'):[],void 0x0===_0x4903e1||_0x4903e1&&_0x114d57(_0x48f747,_0x4903e1)?_0x5bf007['merge']([_0x48f747],_0x10b637):_0x10b637;

}function _0x5ebc27(_0x5386e3,_0x53feec){
for(var _0x5a5efa=0x0,_0x2d2fc7=_0x5386e3['length'];
_0x5a5efa<_0x2d2fc7;
_0x5a5efa++)_0x1357a8['set'](_0x5386e3[_0x5a5efa],'globalEval',!_0x53feec||_0x1357a8['get'](_0x53feec[_0x5a5efa],'globalEval'));

}function _0x270fdf(_0x3533a9,_0x314989,_0x17ae83,_0x1a57ca,_0x5979c9){
for(var _0x493eba,_0x2c9afc,_0xb4b44c,_0x2b5340,_0x41d10b=_0x314989['createDocumentFragment'](),_0x449592=[],_0x3c2669=0x0,_0x2b60b0=_0x3533a9['length'];
_0x3c2669<_0x2b60b0;
_0x3c2669++)if(_0x493eba=_0x3533a9[_0x3c2669],_0x493eba||0x0===_0x493eba){
if('object'===_0x5bf007['type'](_0x493eba))_0x5bf007['merge'](_0x449592,_0x493eba['nodeType']?[_0x493eba]:_0x493eba);
else{
if(_0x4bd55a['test'](_0x493eba)){
_0x2c9afc=_0x2c9afc||_0x41d10b['appendChild'](_0x314989['createElement']('div')),_0xb4b44c=(_0x2a2167['exec'](_0x493eba)||['',''])[0x1]['toLowerCase'](),_0xb4b44c=_0x550119[_0xb4b44c]||_0x550119['_default'],_0x2c9afc['innerHTML']=_0xb4b44c[0x1]+_0x5bf007['htmlPrefilter'](_0x493eba)+_0xb4b44c[0x2];
for(_0xb4b44c=_0xb4b44c[0x0];
_0xb4b44c--;
)_0x2c9afc=_0x2c9afc['lastChild'];
_0x5bf007['merge'](_0x449592,_0x2c9afc['childNodes']),_0x2c9afc=_0x41d10b['firstChild'],_0x2c9afc['textContent']='';

}else _0x449592['push'](_0x314989['createTextNode'](_0x493eba));

}
}_0x41d10b['textContent']='';
for(_0x3c2669=0x0;
_0x493eba=_0x449592[_0x3c2669++];
)if(_0x1a57ca&&-0x1<_0x5bf007['inArray'](_0x493eba,_0x1a57ca))_0x5979c9&&_0x5979c9['push'](_0x493eba);
else{
if(_0x2b5340=_0x5bf007['contains'](_0x493eba['ownerDocument'],_0x493eba),_0x2c9afc=_0x1b9339(_0x41d10b['appendChild'](_0x493eba),'script'),_0x2b5340&&_0x5ebc27(_0x2c9afc),_0x17ae83){
for(_0xb4b44c=0x0;
_0x493eba=_0x2c9afc[_0xb4b44c++];
)_0x1a3af6['test'](_0x493eba['type']||'')&&_0x17ae83['push'](_0x493eba);

}
}return _0x41d10b;

}function _0x5e9e20(){
return!0x0;

}function _0x200c43(){
return!0x1;

}function _0x60c602(){
try{
return _0x57a940['activeElement'];

}catch(_0x2b4001){

}
}function _0x2a765b(_0x3eefed,_0xba6baa,_0x475d8c,_0x42a05d,_0x56f638,_0xfe9c6){
var _0x2bcc41,_0x25f629;
if('object'==typeof _0xba6baa){
'string'!=typeof _0x475d8c&&(_0x42a05d=_0x42a05d||_0x475d8c,_0x475d8c=void 0x0);
for(_0x25f629 in _0xba6baa)_0x2a765b(_0x3eefed,_0x25f629,_0x475d8c,_0x42a05d,_0xba6baa[_0x25f629],_0xfe9c6);
return _0x3eefed;

}if(null==_0x42a05d&&null==_0x56f638?(_0x56f638=_0x475d8c,_0x42a05d=_0x475d8c=void 0x0):null==_0x56f638&&('string'==typeof _0x475d8c?(_0x56f638=_0x42a05d,_0x42a05d=void 0x0):(_0x56f638=_0x42a05d,_0x42a05d=_0x475d8c,_0x475d8c=void 0x0)),!0x1===_0x56f638)_0x56f638=_0x200c43;
else{
if(!_0x56f638)return _0x3eefed;

}return 0x1===_0xfe9c6&&(_0x2bcc41=_0x56f638,_0x56f638=function(_0x35b01a){
return _0x5bf007()['off'](_0x35b01a),_0x2bcc41['apply'](this,arguments);

},_0x56f638['guid']=_0x2bcc41['guid']||(_0x2bcc41['guid']=_0x5bf007['guid']++)),_0x3eefed['each'](function(){
_0x5bf007['event']['add'](this,_0xba6baa,_0x56f638,_0x42a05d,_0x475d8c);

});

}function _0x2629b0(_0x14146d,_0x30b476){
return _0x114d57(_0x14146d,'table')&&_0x114d57(0xb!==_0x30b476['nodeType']?_0x30b476:_0x30b476['firstChild'],'tr')?_0x5bf007('>tbody',_0x14146d)[0x0]||_0x14146d:_0x14146d;

}function _0x73e7b8(_0x2d41da){
return _0x2d41da['type']=(null!==_0x2d41da['getAttribute']('type'))+'/'+_0x2d41da['type'],_0x2d41da;

}function _0xf92cca(_0x4bc530){
var _0x24b863=_0x3a31e8['exec'](_0x4bc530['type']);
return _0x24b863?_0x4bc530['type']=_0x24b863[0x1]:_0x4bc530['removeAttribute']('type'),_0x4bc530;

}function _0xf49404(_0x1327df,_0x2d1c38){
var _0x4b4074,_0x23c4bc,_0x67ccde,_0x3f77e4,_0x5dfbff,_0x230496;
if(0x1===_0x2d1c38['nodeType']){
if(_0x1357a8['hasData'](_0x1327df)&&(_0x4b4074=_0x1357a8['access'](_0x1327df),_0x23c4bc=_0x1357a8['set'](_0x2d1c38,_0x4b4074),_0x230496=_0x4b4074['events']))for(_0x67ccde in(delete _0x23c4bc['handle'],_0x23c4bc['events']={

},_0x230496)){
_0x4b4074=0x0;
for(_0x23c4bc=_0x230496[_0x67ccde]['length'];
_0x4b4074<_0x23c4bc;
_0x4b4074++)_0x5bf007['event']['add'](_0x2d1c38,_0x67ccde,_0x230496[_0x67ccde][_0x4b4074]);

}_0x5500dc['hasData'](_0x1327df)&&(_0x3f77e4=_0x5500dc['access'](_0x1327df),_0x5dfbff=_0x5bf007['extend']({

},_0x3f77e4),_0x5500dc['set'](_0x2d1c38,_0x5dfbff));

}
}function _0x440362(_0x423a8c,_0x35234c,_0x216697,_0x5298de){
_0x35234c=_0x4455ab['apply']([],_0x35234c);
var _0x5e928a,_0x433256,_0x4a5d88,_0x483cc2,_0x12d110=0x0,_0x28d376=_0x423a8c['length'],_0x4d82e3=_0x28d376-0x1,_0x17f820=_0x35234c[0x0],_0x296ec4=_0x5bf007['isFunction'](_0x17f820);
if(_0x296ec4||0x1<_0x28d376&&'string'==typeof _0x17f820&&!_0x28c1cc['checkClone']&&_0x51a524['test'](_0x17f820))return _0x423a8c['each'](function(_0x2a103e){
var _0x43913d=_0x423a8c['eq'](_0x2a103e);
_0x296ec4&&(_0x35234c[0x0]=_0x17f820['call'](this,_0x2a103e,_0x43913d['html']())),_0x440362(_0x43913d,_0x35234c,_0x216697,_0x5298de);

});
if(_0x28d376&&(_0x5e928a=_0x270fdf(_0x35234c,_0x423a8c[0x0]['ownerDocument'],!0x1,_0x423a8c,_0x5298de),_0x433256=_0x5e928a['firstChild'],0x1===_0x5e928a['childNodes']['length']&&(_0x5e928a=_0x433256),_0x433256||_0x5298de)){
_0x433256=_0x5bf007['map'](_0x1b9339(_0x5e928a,'script'),_0x73e7b8);
for(_0x4a5d88=_0x433256['length'];
_0x12d110<_0x28d376;
_0x12d110++)_0x483cc2=_0x5e928a,_0x12d110!==_0x4d82e3&&(_0x483cc2=_0x5bf007['clone'](_0x483cc2,!0x0,!0x0),_0x4a5d88&&_0x5bf007['merge'](_0x433256,_0x1b9339(_0x483cc2,'script'))),_0x216697['call'](_0x423a8c[_0x12d110],_0x483cc2,_0x12d110);
if(_0x4a5d88){
_0x5e928a=_0x433256[_0x433256['length']-0x1]['ownerDocument'],_0x5bf007['map'](_0x433256,_0xf92cca);
for(_0x12d110=0x0;
_0x12d110<_0x4a5d88;
_0x12d110++)_0x483cc2=_0x433256[_0x12d110],_0x1a3af6['test'](_0x483cc2['type']||'')&&!_0x1357a8['access'](_0x483cc2,'globalEval')&&_0x5bf007['contains'](_0x5e928a,_0x483cc2)&&(_0x483cc2['src']?_0x5bf007['_evalUrl']&&_0x5bf007['_evalUrl'](_0x483cc2['src']):_0x2c7d07(_0x483cc2['textContent']['replace'](_0xc7c14d,''),_0x5e928a));

}
}return _0x423a8c;

}function _0x424e53(_0x3d8be5,_0x4aec1d,_0x23735d){
for(var _0xa54e22=_0x4aec1d?_0x5bf007['filter'](_0x4aec1d,_0x3d8be5):_0x3d8be5,_0x1aed54=0x0;
null!=(_0x4aec1d=_0xa54e22[_0x1aed54]);
_0x1aed54++)_0x23735d||0x1!==_0x4aec1d['nodeType']||_0x5bf007['cleanData'](_0x1b9339(_0x4aec1d)),_0x4aec1d['parentNode']&&(_0x23735d&&_0x5bf007['contains'](_0x4aec1d['ownerDocument'],_0x4aec1d)&&_0x5ebc27(_0x1b9339(_0x4aec1d,'script')),_0x4aec1d['parentNode']['removeChild'](_0x4aec1d));
return _0x3d8be5;

}function _0x11ae5a(_0x525257,_0xfa3e84,_0x3a1324){
var _0x1f6ad9,_0x534b5d,_0x50a8d0,_0x4d3700,_0x2e779a=_0x525257['style'];
return _0x3a1324=_0x3a1324||_0x4ab4d0(_0x525257),_0x3a1324&&(_0x4d3700=_0x3a1324['getPropertyValue'](_0xfa3e84)||_0x3a1324[_0xfa3e84],''!==_0x4d3700||_0x5bf007['contains'](_0x525257['ownerDocument'],_0x525257)||(_0x4d3700=_0x5bf007['style'](_0x525257,_0xfa3e84)),!_0x28c1cc['pixelMarginRight']()&&_0x513c12['test'](_0x4d3700)&&_0x9eccc7['test'](_0xfa3e84)&&(_0x1f6ad9=_0x2e779a['width'],_0x534b5d=_0x2e779a['minWidth'],_0x50a8d0=_0x2e779a['maxWidth'],_0x2e779a['minWidth']=_0x2e779a['maxWidth']=_0x2e779a['width']=_0x4d3700,_0x4d3700=_0x3a1324['width'],_0x2e779a['width']=_0x1f6ad9,_0x2e779a['minWidth']=_0x534b5d,_0x2e779a['maxWidth']=_0x50a8d0)),void 0x0!==_0x4d3700?_0x4d3700+'':_0x4d3700;

}function _0x1a62ed(_0x260261,_0xb6039b){
return{
'get':function(){
return _0x260261()?void delete this['get']:(this['get']=_0xb6039b)['apply'](this,arguments);

}
};

}function _0x5702c7(_0x164ac7){
var _0x56b1c0=_0x5bf007['cssProps'][_0x164ac7];
if(!_0x56b1c0){
var _0x56b1c0=_0x5bf007['cssProps'],_0x3c79b9;
_0x1b994f:if(_0x3c79b9=_0x164ac7,!(_0x3c79b9 in _0x375702)){
for(var _0x1d5bd5=_0x3c79b9[0x0]['toUpperCase']()+_0x3c79b9['slice'](0x1),_0x32d718=_0x38cad2['length'];
_0x32d718--;
)if(_0x3c79b9=_0x38cad2[_0x32d718]+_0x1d5bd5,_0x3c79b9 in _0x375702)break _0x1b994f;
_0x3c79b9=void 0x0;

}_0x56b1c0=_0x56b1c0[_0x164ac7]=_0x3c79b9||_0x164ac7;

}return _0x56b1c0;

}function _0xbf641b(_0x176866,_0x593b1f,_0x3fe74c){
return(_0x176866=_0x379dcd['exec'](_0x593b1f))?Math['max'](0x0,_0x176866[0x2]-(_0x3fe74c||0x0))+(_0x176866[0x3]||'px'):_0x593b1f;

}function _0x2a028d(_0x13e703,_0x15f051,_0x4d8f48,_0x12e4cc,_0x52aae1){
var _0xa24a=0x0;
for(_0x15f051=_0x4d8f48===(_0x12e4cc?'border':'content')?0x4:'width'===_0x15f051?0x1:0x0;
0x4>_0x15f051;
_0x15f051+=0x2)'margin'===_0x4d8f48&&(_0xa24a+=_0x5bf007['css'](_0x13e703,_0x4d8f48+_0x2742fc[_0x15f051],!0x0,_0x52aae1)),_0x12e4cc?('content'===_0x4d8f48&&(_0xa24a-=_0x5bf007['css'](_0x13e703,'padding'+_0x2742fc[_0x15f051],!0x0,_0x52aae1)),'margin'!==_0x4d8f48&&(_0xa24a-=_0x5bf007['css'](_0x13e703,'border'+_0x2742fc[_0x15f051]+'Width',!0x0,_0x52aae1))):(_0xa24a+=_0x5bf007['css'](_0x13e703,'padding'+_0x2742fc[_0x15f051],!0x0,_0x52aae1),'padding'!==_0x4d8f48&&(_0xa24a+=_0x5bf007['css'](_0x13e703,'border'+_0x2742fc[_0x15f051]+'Width',!0x0,_0x52aae1)));
return _0xa24a;

}function _0x370861(_0x1919e8,_0x40ad76,_0x5c5dd2){
var _0x473f77,_0x1c24ac=_0x4ab4d0(_0x1919e8),_0x1f986d=_0x11ae5a(_0x1919e8,_0x40ad76,_0x1c24ac),_0x509044='border-box'===_0x5bf007['css'](_0x1919e8,'boxSizing',!0x1,_0x1c24ac);
return _0x513c12['test'](_0x1f986d)?_0x1f986d:(_0x473f77=_0x509044&&(_0x28c1cc['boxSizingReliable']()||_0x1f986d===_0x1919e8['style'][_0x40ad76]),'auto'===_0x1f986d&&(_0x1f986d=_0x1919e8['offset'+_0x40ad76[0x0]['toUpperCase']()+_0x40ad76['slice'](0x1)]),_0x1f986d=parseFloat(_0x1f986d)||0x0,_0x1f986d+_0x2a028d(_0x1919e8,_0x40ad76,_0x5c5dd2||(_0x509044?'border':'content'),_0x473f77,_0x1c24ac)+'px');

}function _0x15a816(_0x1d920e,_0x3a24bf,_0x1d2140,_0x584189,_0x27f124){
return new _0x15a816['prototype']['init'](_0x1d920e,_0x3a24bf,_0x1d2140,_0x584189,_0x27f124);

}function _0x10216e(){
_0x1c65ba&&(!0x1===_0x57a940['hidden']&&_0x403541['requestAnimationFrame']?_0x403541['requestAnimationFrame'](_0x10216e):_0x403541['setTimeout'](_0x10216e,_0x5bf007['fx']['interval']),_0x5bf007['fx']['tick']());

}function _0x3e4b25(){
return _0x403541['setTimeout'](function(){
_0x3f02b6=void 0x0;

}),_0x3f02b6=_0x5bf007['now']();

}function _0x42e7e7(_0x482bd9,_0x10ceeb){
var _0x1427fc,_0x2402c4=0x0,_0x58b247={
'height':_0x482bd9
};
for(_0x10ceeb=_0x10ceeb?0x1:0x0;
0x4>_0x2402c4;
_0x2402c4+=0x2-_0x10ceeb)_0x1427fc=_0x2742fc[_0x2402c4],_0x58b247['margin'+_0x1427fc]=_0x58b247['padding'+_0x1427fc]=_0x482bd9;
return _0x10ceeb&&(_0x58b247['opacity']=_0x58b247['width']=_0x482bd9),_0x58b247;

}function _0x5f4cce(_0x19d4a1,_0x370261,_0x259ac8){
for(var _0x4ffcdb,_0x3e0ad9=(_0x4d62ee['tweeners'][_0x370261]||[])['concat'](_0x4d62ee['tweeners']['*']),_0x240755=0x0,_0xa5dff0=_0x3e0ad9['length'];
_0x240755<_0xa5dff0;
_0x240755++)if(_0x4ffcdb=_0x3e0ad9[_0x240755]['call'](_0x259ac8,_0x370261,_0x19d4a1))return _0x4ffcdb;

}function _0x4d62ee(_0x339d25,_0x1246ad,_0x4d35d9){
var _0x4c5737,_0x24d330,_0x5db43a=0x0,_0x4ee8de=_0x4d62ee['prefilters']['length'],_0x55fe31=_0x5bf007['Deferred']()['always'](function(){
delete _0x3293b6['elem'];

}),_0x3293b6=function(){
if(_0x24d330)return!0x1;
for(var _0x5893e4=_0x3f02b6||_0x3e4b25(),_0x5893e4=Math['max'](0x0,_0x3ac43f['startTime']+_0x3ac43f['duration']-_0x5893e4),_0x579d2e=0x1-(_0x5893e4/_0x3ac43f['duration']||0x0),_0x246fb0=0x0,_0x333863=_0x3ac43f['tweens']['length'];
_0x246fb0<_0x333863;
_0x246fb0++)_0x3ac43f['tweens'][_0x246fb0]['run'](_0x579d2e);
return _0x55fe31['notifyWith'](_0x339d25,[_0x3ac43f,_0x579d2e,_0x5893e4]),0x1>_0x579d2e&&_0x333863?_0x5893e4:(_0x333863||_0x55fe31['notifyWith'](_0x339d25,[_0x3ac43f,0x1,0x0]),_0x55fe31['resolveWith'](_0x339d25,[_0x3ac43f]),!0x1);

},_0x3ac43f=_0x55fe31['promise']({
'elem':_0x339d25,'props':_0x5bf007['extend']({

},_0x1246ad),'opts':_0x5bf007['extend'](!0x0,{
'specialEasing':{

},'easing':_0x5bf007['easing']['_default']
},_0x4d35d9),'originalProperties':_0x1246ad,'originalOptions':_0x4d35d9,'startTime':_0x3f02b6||_0x3e4b25(),'duration':_0x4d35d9['duration'],'tweens':[],'createTween':function(_0x1279de,_0x115582){
var _0x34db68=_0x5bf007['Tween'](_0x339d25,_0x3ac43f['opts'],_0x1279de,_0x115582,_0x3ac43f['opts']['specialEasing'][_0x1279de]||_0x3ac43f['opts']['easing']);
return _0x3ac43f['tweens']['push'](_0x34db68),_0x34db68;

},'stop':function(_0x2efa55){
var _0x54a90f=0x0,_0x517264=_0x2efa55?_0x3ac43f['tweens']['length']:0x0;
if(_0x24d330)return this;
for(_0x24d330=!0x0;
_0x54a90f<_0x517264;
_0x54a90f++)_0x3ac43f['tweens'][_0x54a90f]['run'](0x1);
return _0x2efa55?(_0x55fe31['notifyWith'](_0x339d25,[_0x3ac43f,0x1,0x0]),_0x55fe31['resolveWith'](_0x339d25,[_0x3ac43f,_0x2efa55])):_0x55fe31['rejectWith'](_0x339d25,[_0x3ac43f,_0x2efa55]),this;

}
});
_0x1246ad=_0x3ac43f['props'],_0x4d35d9=_0x3ac43f['opts']['specialEasing'];
var _0x5850b4,_0x441b82,_0x4d5668,_0x1366c8;
for(_0x4c5737 in _0x1246ad)if(_0x5850b4=_0x5bf007['camelCase'](_0x4c5737),_0x441b82=_0x4d35d9[_0x5850b4],_0x4d5668=_0x1246ad[_0x4c5737],Array['isArray'](_0x4d5668)&&(_0x441b82=_0x4d5668[0x1],_0x4d5668=_0x1246ad[_0x4c5737]=_0x4d5668[0x0]),_0x4c5737!==_0x5850b4&&(_0x1246ad[_0x5850b4]=_0x4d5668,delete _0x1246ad[_0x4c5737]),_0x1366c8=_0x5bf007['cssHooks'][_0x5850b4],_0x1366c8&&'expand'in _0x1366c8){
for(_0x4c5737 in(_0x4d5668=_0x1366c8['expand'](_0x4d5668),delete _0x1246ad[_0x5850b4],_0x4d5668))_0x4c5737 in _0x1246ad||(_0x1246ad[_0x4c5737]=_0x4d5668[_0x4c5737],_0x4d35d9[_0x4c5737]=_0x441b82);

}else _0x4d35d9[_0x5850b4]=_0x441b82;
for(;
_0x5db43a<_0x4ee8de;
_0x5db43a++)if(_0x4c5737=_0x4d62ee['prefilters'][_0x5db43a]['call'](_0x3ac43f,_0x339d25,_0x1246ad,_0x3ac43f['opts']))return _0x5bf007['isFunction'](_0x4c5737['stop'])&&(_0x5bf007['_queueHooks'](_0x3ac43f['elem'],_0x3ac43f['opts']['queue'])['stop']=_0x5bf007['proxy'](_0x4c5737['stop'],_0x4c5737)),_0x4c5737;
return _0x5bf007['map'](_0x1246ad,_0x5f4cce,_0x3ac43f),_0x5bf007['isFunction'](_0x3ac43f['opts']['start'])&&_0x3ac43f['opts']['start']['call'](_0x339d25,_0x3ac43f),_0x3ac43f['progress'](_0x3ac43f['opts']['progress'])['done'](_0x3ac43f['opts']['done'],_0x3ac43f['opts']['complete'])['fail'](_0x3ac43f['opts']['fail'])['always'](_0x3ac43f['opts']['always']),_0x5bf007['fx']['timer'](_0x5bf007['extend'](_0x3293b6,{
'elem':_0x339d25,'anim':_0x3ac43f,'queue':_0x3ac43f['opts']['queue']
})),_0x3ac43f;

}function _0xdd4c60(_0x3f3b32){
return(_0x3f3b32['match'](_0x19c8f4)||[])['join']('\x20');

}function _0x2c5770(_0x29260a){
return _0x29260a['getAttribute']&&_0x29260a['getAttribute']('class')||'';

}function _0x4fe124(_0x5c6ddc,_0x5d51ea,_0x4e0efb,_0x5d12eb){
var _0x3ae956;
if(Array['isArray'](_0x5d51ea))_0x5bf007['each'](_0x5d51ea,function(_0x53104b,_0x232eca){
_0x4e0efb||_0x2b593d['test'](_0x5c6ddc)?_0x5d12eb(_0x5c6ddc,_0x232eca):_0x4fe124(_0x5c6ddc+'['+('object'==typeof _0x232eca&&null!=_0x232eca?_0x53104b:'')+']',_0x232eca,_0x4e0efb,_0x5d12eb);

});
else{
if(_0x4e0efb||'object'!==_0x5bf007['type'](_0x5d51ea))_0x5d12eb(_0x5c6ddc,_0x5d51ea);
else{
for(_0x3ae956 in _0x5d51ea)_0x4fe124(_0x5c6ddc+'['+_0x3ae956+']',_0x5d51ea[_0x3ae956],_0x4e0efb,_0x5d12eb);

}
}
}function _0x47c7e5(_0x3dd3c0){
return function(_0x53da5e,_0x1eb380){
'string'!=typeof _0x53da5e&&(_0x1eb380=_0x53da5e,_0x53da5e='*');
var _0x34129e,_0x22dd0f=0x0,_0x291daa=_0x53da5e['toLowerCase']()['match'](_0x19c8f4)||[];
if(_0x5bf007['isFunction'](_0x1eb380)){
for(;
_0x34129e=_0x291daa[_0x22dd0f++];
)'+'===_0x34129e[0x0]?(_0x34129e=_0x34129e['slice'](0x1)||'*',(_0x3dd3c0[_0x34129e]=_0x3dd3c0[_0x34129e]||[])['unshift'](_0x1eb380)):(_0x3dd3c0[_0x34129e]=_0x3dd3c0[_0x34129e]||[])['push'](_0x1eb380);

}
};

}function _0x578613(_0x3d1b06,_0xd49c9e,_0x325ed0,_0x3aa7c5){
function _0x3be001(_0x26a7f2){
var _0x1b8930;
return _0x1f746b[_0x26a7f2]=!0x0,_0x5bf007['each'](_0x3d1b06[_0x26a7f2]||[],function(_0x846345,_0x1425c1){
var _0x4c1650=_0x1425c1(_0xd49c9e,_0x325ed0,_0x3aa7c5);
return'string'!=typeof _0x4c1650||_0x409fa9||_0x1f746b[_0x4c1650]?_0x409fa9?!(_0x1b8930=_0x4c1650):void 0x0:(_0xd49c9e['dataTypes']['unshift'](_0x4c1650),_0x3be001(_0x4c1650),!0x1);

}),_0x1b8930;

}var _0x1f746b={

},_0x409fa9=_0x3d1b06===_0x28aaf2;
return _0x3be001(_0xd49c9e['dataTypes'][0x0])||!_0x1f746b['*']&&_0x3be001('*');

}function _0x24c2d2(_0x189b83,_0x1f2f97){
var _0x390738,_0x123114,_0x4ef5c8=_0x5bf007['ajaxSettings']['flatOptions']||{

};
for(_0x390738 in _0x1f2f97)void 0x0!==_0x1f2f97[_0x390738]&&((_0x4ef5c8[_0x390738]?_0x189b83:_0x123114||(_0x123114={

}))[_0x390738]=_0x1f2f97[_0x390738]);
return _0x123114&&_0x5bf007['extend'](!0x0,_0x189b83,_0x123114),_0x189b83;

}var _0x47b0ca=[],_0x57a940=_0x403541['document'],_0x2c3456=Object['getPrototypeOf'],_0x525785=_0x47b0ca['slice'],_0x4455ab=_0x47b0ca['concat'],_0x490d42=_0x47b0ca['push'],_0x880ab0=_0x47b0ca['indexOf'],_0x441f5={

},_0x54c645=_0x441f5['toString'],_0x5ed8ff=_0x441f5['hasOwnProperty'],_0xb9dd97=_0x5ed8ff['toString'],_0x3defeb=_0xb9dd97['call'](Object),_0x28c1cc={

},_0x5bf007=function(_0x155a92,_0x57b036){
return new _0x5bf007['fn']['init'](_0x155a92,_0x57b036);

},_0x2fb264=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x1b6208=/^-ms-/,_0x268222=/-([a-z])/g,_0x3c1f3d=function(_0x5e26ff,_0x17d6d8){
return _0x17d6d8['toUpperCase']();

};
_0x5bf007['fn']=_0x5bf007['prototype']={
'jquery':'3.2.1','constructor':_0x5bf007,'length':0x0,'toArray':function(){
return _0x525785['call'](this);

},'get':function(_0x35fe28){
return null==_0x35fe28?_0x525785['call'](this):0x0>_0x35fe28?this[_0x35fe28+this['length']]:this[_0x35fe28];

},'pushStack':function(_0x4c6fc8){
return _0x4c6fc8=_0x5bf007['merge'](this['constructor'](),_0x4c6fc8),(_0x4c6fc8['prevObject']=this,_0x4c6fc8);

},'each':function(_0x45f2bc){
return _0x5bf007['each'](this,_0x45f2bc);

},'map':function(_0x4c90c3){
return this['pushStack'](_0x5bf007['map'](this,function(_0x4880d2,_0x334e4c){
return _0x4c90c3['call'](_0x4880d2,_0x334e4c,_0x4880d2);

}));

},'slice':function(){
return this['pushStack'](_0x525785['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x43a10c){
var _0x43d512=this['length'];
return _0x43a10c=+_0x43a10c+(0x0>_0x43a10c?_0x43d512:0x0),this['pushStack'](0x0<=_0x43a10c&&_0x43a10c<_0x43d512?[this[_0x43a10c]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x490d42,'sort':_0x47b0ca['sort'],'splice':_0x47b0ca['splice']
},_0x5bf007['extend']=_0x5bf007['fn']['extend']=function(){
var _0x4cfa6c,_0x46aa8a,_0x366ca1,_0x220406,_0x133478,_0x15de3d,_0x4562d2=arguments[0x0]||{

},_0x1c7183=0x1,_0x5f239a=arguments['length'],_0x272657=!0x1;
'boolean'==typeof _0x4562d2&&(_0x272657=_0x4562d2,_0x4562d2=arguments[_0x1c7183]||{

},_0x1c7183++),'object'==typeof _0x4562d2||_0x5bf007['isFunction'](_0x4562d2)||(_0x4562d2={

});
for(_0x1c7183===_0x5f239a&&(_0x4562d2=this,_0x1c7183--);
_0x1c7183<_0x5f239a;
_0x1c7183++)if(null!=(_0x4cfa6c=arguments[_0x1c7183])){
for(_0x46aa8a in _0x4cfa6c)_0x366ca1=_0x4562d2[_0x46aa8a],_0x220406=_0x4cfa6c[_0x46aa8a],_0x4562d2!==_0x220406&&(_0x272657&&_0x220406&&(_0x5bf007['isPlainObject'](_0x220406)||(_0x133478=Array['isArray'](_0x220406)))?(_0x133478?(_0x133478=!0x1,_0x15de3d=_0x366ca1&&Array['isArray'](_0x366ca1)?_0x366ca1:[]):_0x15de3d=_0x366ca1&&_0x5bf007['isPlainObject'](_0x366ca1)?_0x366ca1:{

},_0x4562d2[_0x46aa8a]=_0x5bf007['extend'](_0x272657,_0x15de3d,_0x220406)):void 0x0!==_0x220406&&(_0x4562d2[_0x46aa8a]=_0x220406));

}return _0x4562d2;

},_0x5bf007['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x127a76){
throw Error(_0x127a76);

},'noop':function(){

},'isFunction':function(_0x4ea24a){
return'function'===_0x5bf007['type'](_0x4ea24a);

},'isWindow':function(_0x3ad244){
return null!=_0x3ad244&&_0x3ad244===_0x3ad244['window'];

},'isNumeric':function(_0x3da39c){
var _0x1834a8=_0x5bf007['type'](_0x3da39c);
return('number'===_0x1834a8||'string'===_0x1834a8)&&!isNaN(_0x3da39c-parseFloat(_0x3da39c));

},'isPlainObject':function(_0x1e38ff){
var _0xf3e319,_0x2fb869;
return!(!_0x1e38ff||'[object\x20Object]'!==_0x54c645['call'](_0x1e38ff))&&(!(_0xf3e319=_0x2c3456(_0x1e38ff))||(_0x2fb869=_0x5ed8ff['call'](_0xf3e319,'constructor')&&_0xf3e319['constructor'],'function'==typeof _0x2fb869&&_0xb9dd97['call'](_0x2fb869)===_0x3defeb));

},'isEmptyObject':function(_0x4eeaaf){
for(var _0x4f4a70 in _0x4eeaaf)return!0x1;
return!0x0;

},'type':function(_0x3f812b){
return null==_0x3f812b?_0x3f812b+'':'object'==typeof _0x3f812b||'function'==typeof _0x3f812b?_0x441f5[_0x54c645['call'](_0x3f812b)]||'object':typeof _0x3f812b;

},'globalEval':function(_0x1e61fe){
_0x2c7d07(_0x1e61fe);

},'camelCase':function(_0x4ad07d){
return _0x4ad07d['replace'](_0x1b6208,'ms-')['replace'](_0x268222,_0x3c1f3d);

},'each':function(_0x1e2352,_0x1ab603){
var _0x17de95,_0x1302df=0x0;
if(_0x43ae56(_0x1e2352)){
for(_0x17de95=_0x1e2352['length'];
_0x1302df<_0x17de95&&!0x1!==_0x1ab603['call'](_0x1e2352[_0x1302df],_0x1302df,_0x1e2352[_0x1302df]);
_0x1302df++);

}else{
for(_0x1302df in _0x1e2352)if(!0x1===_0x1ab603['call'](_0x1e2352[_0x1302df],_0x1302df,_0x1e2352[_0x1302df]))break;

}return _0x1e2352;

},'trim':function(_0xf7d354){
return null==_0xf7d354?'':(_0xf7d354+'')['replace'](_0x2fb264,'');

},'makeArray':function(_0x2e852c,_0x4f84ff){
var _0x6911e=_0x4f84ff||[];
return null!=_0x2e852c&&(_0x43ae56(Object(_0x2e852c))?_0x5bf007['merge'](_0x6911e,'string'==typeof _0x2e852c?[_0x2e852c]:_0x2e852c):_0x490d42['call'](_0x6911e,_0x2e852c)),_0x6911e;

},'inArray':function(_0x43ff5c,_0x274ff8,_0x9e0c9){
return null==_0x274ff8?-0x1:_0x880ab0['call'](_0x274ff8,_0x43ff5c,_0x9e0c9);

},'merge':function(_0x462b4f,_0x53ec98){
for(var _0x240c11=+_0x53ec98['length'],_0xff455d=0x0,_0x5cf61e=_0x462b4f['length'];
_0xff455d<_0x240c11;
_0xff455d++)_0x462b4f[_0x5cf61e++]=_0x53ec98[_0xff455d];
return _0x462b4f['length']=_0x5cf61e,_0x462b4f;

},'grep':function(_0x5624f8,_0xb6ef5d,_0x382ed2){
for(var _0x15b10b=[],_0x5df928=0x0,_0x48d958=_0x5624f8['length'],_0x5b2a3d=!_0x382ed2;
_0x5df928<_0x48d958;
_0x5df928++)_0x382ed2=!_0xb6ef5d(_0x5624f8[_0x5df928],_0x5df928),_0x382ed2!==_0x5b2a3d&&_0x15b10b['push'](_0x5624f8[_0x5df928]);
return _0x15b10b;

},'map':function(_0x4f5be4,_0x2870b6,_0x1f7642){
var _0x20bebb,_0x3b7167,_0x108946=0x0,_0x2a8b12=[];
if(_0x43ae56(_0x4f5be4)){
for(_0x20bebb=_0x4f5be4['length'];
_0x108946<_0x20bebb;
_0x108946++)_0x3b7167=_0x2870b6(_0x4f5be4[_0x108946],_0x108946,_0x1f7642),null!=_0x3b7167&&_0x2a8b12['push'](_0x3b7167);

}else{
for(_0x108946 in _0x4f5be4)_0x3b7167=_0x2870b6(_0x4f5be4[_0x108946],_0x108946,_0x1f7642),null!=_0x3b7167&&_0x2a8b12['push'](_0x3b7167);

}return _0x4455ab['apply']([],_0x2a8b12);

},'guid':0x1,'proxy':function(_0x3072f7,_0x2ea614){
var _0x45c7f5,_0x1314f8,_0x3f0c7d;
if('string'==typeof _0x2ea614&&(_0x45c7f5=_0x3072f7[_0x2ea614],_0x2ea614=_0x3072f7,_0x3072f7=_0x45c7f5),_0x5bf007['isFunction'](_0x3072f7))return _0x1314f8=_0x525785['call'](arguments,0x2),_0x3f0c7d=function(){
return _0x3072f7['apply'](_0x2ea614||this,_0x1314f8['concat'](_0x525785['call'](arguments)));

},_0x3f0c7d['guid']=_0x3072f7['guid']=_0x3072f7['guid']||_0x5bf007['guid']++,_0x3f0c7d;

},'now':Date['now'],'support':_0x28c1cc
}),'function'==typeof Symbol&&(_0x5bf007['fn'][Symbol['iterator']]=_0x47b0ca[Symbol['iterator']]),_0x5bf007['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x5ad864,_0x4a9ce0){
_0x441f5['[object\x20'+_0x4a9ce0+']']=_0x4a9ce0['toLowerCase']();

});
var _0x3b5196,_0x24fe58=_0x403541,_0x4f265b=function(_0x3e524c,_0x573265,_0x3ca608,_0x406e0d){
var _0x5696b2,_0x5192d3,_0x29c847,_0x235f1b,_0xcb1862,_0x704c55=_0x573265&&_0x573265['ownerDocument'],_0x23c65b=_0x573265?_0x573265['nodeType']:0x9;
if(_0x3ca608=_0x3ca608||[],'string'!=typeof _0x3e524c||!_0x3e524c||0x1!==_0x23c65b&&0x9!==_0x23c65b&&0xb!==_0x23c65b)return _0x3ca608;
if(!_0x406e0d&&((_0x573265?_0x573265['ownerDocument']||_0x573265:_0x24b3bc)!==_0x2481bb&&_0x4e8976(_0x573265),_0x573265=_0x573265||_0x2481bb,_0x7eb9c2)){
if(0xb!==_0x23c65b&&(_0x235f1b=_0x5ae1fb['exec'](_0x3e524c))){
if(_0x5696b2=_0x235f1b[0x1]){
if(0x9===_0x23c65b){
if(!(_0x5192d3=_0x573265['getElementById'](_0x5696b2)))return _0x3ca608;
if(_0x5192d3['id']===_0x5696b2)return _0x3ca608['push'](_0x5192d3),_0x3ca608;

}else{
if(_0x704c55&&(_0x5192d3=_0x704c55['getElementById'](_0x5696b2))&&_0x801410(_0x573265,_0x5192d3)&&_0x5192d3['id']===_0x5696b2)return _0x3ca608['push'](_0x5192d3),_0x3ca608;

}
}else{
if(_0x235f1b[0x2])return _0x4b3b83['apply'](_0x3ca608,_0x573265['getElementsByTagName'](_0x3e524c)),_0x3ca608;
if((_0x5696b2=_0x235f1b[0x3])&&_0x4bf257['getElementsByClassName']&&_0x573265['getElementsByClassName'])return _0x4b3b83['apply'](_0x3ca608,_0x573265['getElementsByClassName'](_0x5696b2)),_0x3ca608;

}
}if(_0x4bf257['qsa']&&!_0x21a878[_0x3e524c+'\x20']&&(!_0x11e64b||!_0x11e64b['test'](_0x3e524c))){
if(0x1!==_0x23c65b)_0x704c55=_0x573265,_0xcb1862=_0x3e524c;
else{
if('object'!==_0x573265['nodeName']['toLowerCase']()){
(_0x29c847=_0x573265['getAttribute']('id'))?_0x29c847=_0x29c847['replace'](_0x33b7c5,_0x1da097):_0x573265['setAttribute']('id',_0x29c847=_0x3d246e),_0x5192d3=_0x270d02(_0x3e524c);
for(_0x5696b2=_0x5192d3['length'];
_0x5696b2--;
)_0x5192d3[_0x5696b2]='#'+_0x29c847+'\x20'+_0x3e5d9b(_0x5192d3[_0x5696b2]);
_0xcb1862=_0x5192d3['join'](','),_0x704c55=_0x215237['test'](_0x3e524c)&&_0x24dcdf(_0x573265['parentNode'])||_0x573265;

}
}if(_0xcb1862)try{
return _0x4b3b83['apply'](_0x3ca608,_0x704c55['querySelectorAll'](_0xcb1862)),_0x3ca608;

}catch(_0x4cd893){

}finally{
_0x29c847===_0x3d246e&&_0x573265['removeAttribute']('id');

}
}
}return _0x5d01a6(_0x3e524c['replace'](_0x5237b0,'$1'),_0x573265,_0x3ca608,_0x406e0d);

},_0xbad1e2=function(){
function _0x5c9f4d(_0x1e9f39,_0x514dd0){
return _0x32c33b['push'](_0x1e9f39+'\x20')>_0x2b1244['cacheLength']&&delete _0x5c9f4d[_0x32c33b['shift']()],_0x5c9f4d[_0x1e9f39+'\x20']=_0x514dd0;

}var _0x32c33b=[];
return _0x5c9f4d;

},_0x356268=function(_0x342b60){
return _0x342b60[_0x3d246e]=!0x0,_0x342b60;

},_0x4c4b0e=function(_0x1cb14c){
var _0x286d29=_0x2481bb['createElement']('fieldset');
try{
return!!_0x1cb14c(_0x286d29);

}catch(_0x570d2f){
return!0x1;

}finally{
_0x286d29['parentNode']&&_0x286d29['parentNode']['removeChild'](_0x286d29);

}
},_0x4590fd=function(_0x2bdd6b,_0x178ab6){
for(var _0x40b648=_0x2bdd6b['split']('|'),_0x5316aa=_0x40b648['length'];
_0x5316aa--;
)_0x2b1244['attrHandle'][_0x40b648[_0x5316aa]]=_0x178ab6;

},_0xb7473a=function(_0x34898a,_0x266c52){
var _0x4abf53=_0x266c52&&_0x34898a,_0x7635f7=_0x4abf53&&0x1===_0x34898a['nodeType']&&0x1===_0x266c52['nodeType']&&_0x34898a['sourceIndex']-_0x266c52['sourceIndex'];
if(_0x7635f7)return _0x7635f7;
if(_0x4abf53){
for(;
_0x4abf53=_0x4abf53['nextSibling'];
)if(_0x4abf53===_0x266c52)return-0x1;

}return _0x34898a?0x1:-0x1;

},_0x258ae0=function(_0x11b3ac){
return function(_0xcc4ece){
return'input'===_0xcc4ece['nodeName']['toLowerCase']()&&_0xcc4ece['type']===_0x11b3ac;

};

},_0x5dcc04=function(_0x5d52ca){
return function(_0xa764f9){
var _0x1ddf6c=_0xa764f9['nodeName']['toLowerCase']();
return('input'===_0x1ddf6c||'button'===_0x1ddf6c)&&_0xa764f9['type']===_0x5d52ca;

};

},_0x13041d=function(_0x2f742d){
return function(_0xddf099){
return'form'in _0xddf099?_0xddf099['parentNode']&&!0x1===_0xddf099['disabled']?'label'in _0xddf099?'label'in _0xddf099['parentNode']?_0xddf099['parentNode']['disabled']===_0x2f742d:_0xddf099['disabled']===_0x2f742d:_0xddf099['isDisabled']===_0x2f742d||_0xddf099['isDisabled']!==!_0x2f742d&&_0x38dd9f(_0xddf099)===_0x2f742d:_0xddf099['disabled']===_0x2f742d:'label'in _0xddf099&&_0xddf099['disabled']===_0x2f742d;

};

},_0x2137c0=function(_0x192cce){
return _0x356268(function(_0x45def0){
return _0x45def0=+_0x45def0,_0x356268(function(_0x5ed8bb,_0x6af9db){
for(var _0x2ec405,_0x1e341d=_0x192cce([],_0x5ed8bb['length'],_0x45def0),_0x156ee3=_0x1e341d['length'];
_0x156ee3--;
)_0x5ed8bb[_0x2ec405=_0x1e341d[_0x156ee3]]&&(_0x5ed8bb[_0x2ec405]=!(_0x6af9db[_0x2ec405]=_0x5ed8bb[_0x2ec405]));

});

});

},_0x24dcdf=function(_0x36e963){
return _0x36e963&&'undefined'!=typeof _0x36e963['getElementsByTagName']&&_0x36e963;

},_0x57e224=function(){

},_0x3e5d9b=function(_0x28ad27){
for(var _0x30726b=0x0,_0xc09e7f=_0x28ad27['length'],_0x1ea472='';
_0x30726b<_0xc09e7f;
_0x30726b++)_0x1ea472+=_0x28ad27[_0x30726b]['value'];
return _0x1ea472;

},_0x444860=function(_0x5a97df,_0x3c1629,_0x37ebb7){
var _0x2765c3=_0x3c1629['dir'],_0x434aa3=_0x3c1629['next'],_0x3e632f=_0x434aa3||_0x2765c3,_0x402a97=_0x37ebb7&&'parentNode'===_0x3e632f,_0xa309d4=_0x366936++;
return _0x3c1629['first']?function(_0x2f36b9,_0x38903e,_0xce5cb8){
for(;
_0x2f36b9=_0x2f36b9[_0x2765c3];
)if(0x1===_0x2f36b9['nodeType']||_0x402a97)return _0x5a97df(_0x2f36b9,_0x38903e,_0xce5cb8);
return!0x1;

}:function(_0x35b688,_0x1527fa,_0x110a44){
var _0xdfa015,_0x227b9e,_0x4f1eec,_0x24fe8c=[_0x2b45b5,_0xa309d4];
if(_0x110a44)for(;
_0x35b688=_0x35b688[_0x2765c3];
){
if((0x1===_0x35b688['nodeType']||_0x402a97)&&_0x5a97df(_0x35b688,_0x1527fa,_0x110a44))return!0x0;

}else{
for(;
_0x35b688=_0x35b688[_0x2765c3];
)if(0x1===_0x35b688['nodeType']||_0x402a97){
if(_0x4f1eec=_0x35b688[_0x3d246e]||(_0x35b688[_0x3d246e]={

}),_0x227b9e=_0x4f1eec[_0x35b688['uniqueID']]||(_0x4f1eec[_0x35b688['uniqueID']]={

}),_0x434aa3&&_0x434aa3===_0x35b688['nodeName']['toLowerCase']())_0x35b688=_0x35b688[_0x2765c3]||_0x35b688;
else{
if((_0xdfa015=_0x227b9e[_0x3e632f])&&_0xdfa015[0x0]===_0x2b45b5&&_0xdfa015[0x1]===_0xa309d4)return _0x24fe8c[0x2]=_0xdfa015[0x2];
if(_0x227b9e[_0x3e632f]=_0x24fe8c,_0x24fe8c[0x2]=_0x5a97df(_0x35b688,_0x1527fa,_0x110a44))return!0x0;

}
}
}return!0x1;

};

},_0x2beeaf=function(_0x2fdf63){
return 0x1<_0x2fdf63['length']?function(_0xfd1ed2,_0x56122b,_0x1902d){
for(var _0x4766e8=_0x2fdf63['length'];
_0x4766e8--;
)if(!_0x2fdf63[_0x4766e8](_0xfd1ed2,_0x56122b,_0x1902d))return!0x1;
return!0x0;

}:_0x2fdf63[0x0];

},_0x23dc33=function(_0x1d1a4d,_0x185f8a,_0x3f1788,_0x125ce9,_0x55cdb7){
for(var _0x5d4444,_0x31adc1=[],_0x6dc620=0x0,_0x1a4856=_0x1d1a4d['length'],_0x40cf9f=null!=_0x185f8a;
_0x6dc620<_0x1a4856;
_0x6dc620++)(_0x5d4444=_0x1d1a4d[_0x6dc620])&&(_0x3f1788&&!_0x3f1788(_0x5d4444,_0x125ce9,_0x55cdb7)||(_0x31adc1['push'](_0x5d4444),_0x40cf9f&&_0x185f8a['push'](_0x6dc620)));
return _0x31adc1;

},_0x47da17=function(_0x2c39af,_0x1fcda9,_0x2a7154,_0x27994d,_0x1bb1f9,_0x36f2c5){
return _0x27994d&&!_0x27994d[_0x3d246e]&&(_0x27994d=_0x47da17(_0x27994d)),_0x1bb1f9&&!_0x1bb1f9[_0x3d246e]&&(_0x1bb1f9=_0x47da17(_0x1bb1f9,_0x36f2c5)),_0x356268(function(_0x54dd6c,_0x2608a7,_0x18a961,_0x127b96){
var _0x45e59c,_0x15128c,_0x36b72a=[],_0x1c06e6=[],_0x335b09=_0x2608a7['length'],_0x2a4667;
if(!(_0x2a4667=_0x54dd6c)){
_0x2a4667=_0x1fcda9||'*';
for(var _0x3099a8=_0x18a961['nodeType']?[_0x18a961]:_0x18a961,_0x65fd77=[],_0x1d4554=0x0,_0x1c1be0=_0x3099a8['length'];
_0x1d4554<_0x1c1be0;
_0x1d4554++)_0x4f265b(_0x2a4667,_0x3099a8[_0x1d4554],_0x65fd77);
_0x2a4667=_0x65fd77;

}_0x2a4667=!_0x2c39af||!_0x54dd6c&&_0x1fcda9?_0x2a4667:_0x23dc33(_0x2a4667,_0x36b72a,_0x2c39af,_0x18a961,_0x127b96),_0x3099a8=_0x2a7154?_0x1bb1f9||(_0x54dd6c?_0x2c39af:_0x335b09||_0x27994d)?[]:_0x2608a7:_0x2a4667;
if(_0x2a7154&&_0x2a7154(_0x2a4667,_0x3099a8,_0x18a961,_0x127b96),_0x27994d){
_0x45e59c=_0x23dc33(_0x3099a8,_0x1c06e6),_0x27994d(_0x45e59c,[],_0x18a961,_0x127b96);
for(_0x18a961=_0x45e59c['length'];
_0x18a961--;
)(_0x15128c=_0x45e59c[_0x18a961])&&(_0x3099a8[_0x1c06e6[_0x18a961]]=!(_0x2a4667[_0x1c06e6[_0x18a961]]=_0x15128c));

}if(_0x54dd6c){
if(_0x1bb1f9||_0x2c39af){
if(_0x1bb1f9){
_0x45e59c=[];
for(_0x18a961=_0x3099a8['length'];
_0x18a961--;
)(_0x15128c=_0x3099a8[_0x18a961])&&_0x45e59c['push'](_0x2a4667[_0x18a961]=_0x15128c);
_0x1bb1f9(null,_0x3099a8=[],_0x45e59c,_0x127b96);

}for(_0x18a961=_0x3099a8['length'];
_0x18a961--;
)(_0x15128c=_0x3099a8[_0x18a961])&&-0x1<(_0x45e59c=_0x1bb1f9?_0xda0e61(_0x54dd6c,_0x15128c):_0x36b72a[_0x18a961])&&(_0x54dd6c[_0x45e59c]=!(_0x2608a7[_0x45e59c]=_0x15128c));

}
}else _0x3099a8=_0x23dc33(_0x3099a8===_0x2608a7?_0x3099a8['splice'](_0x335b09,_0x3099a8['length']):_0x3099a8),_0x1bb1f9?_0x1bb1f9(null,_0x2608a7,_0x3099a8,_0x127b96):_0x4b3b83['apply'](_0x2608a7,_0x3099a8);

});

},_0x52efdc=function(_0x166738){
var _0x99e0dc,_0x179ca0,_0x41f023,_0x56ae86=_0x166738['length'],_0x423724=_0x2b1244['relative'][_0x166738[0x0]['type']];
_0x179ca0=_0x423724||_0x2b1244['relative']['\x20'];
for(var _0x109043=_0x423724?0x1:0x0,_0x192f65=_0x444860(function(_0x22bb03){
return _0x22bb03===_0x99e0dc;

},_0x179ca0,!0x0),_0x10f71e=_0x444860(function(_0x420e9a){
return-0x1<_0xda0e61(_0x99e0dc,_0x420e9a);

},_0x179ca0,!0x0),_0x8da7f9=[function(_0x4bf104,_0x451df8,_0x2d8f58){
return _0x4bf104=!_0x423724&&(_0x2d8f58||_0x451df8!==_0x5ad1f7)||((_0x99e0dc=_0x451df8)['nodeType']?_0x192f65(_0x4bf104,_0x451df8,_0x2d8f58):_0x10f71e(_0x4bf104,_0x451df8,_0x2d8f58)),(_0x99e0dc=null,_0x4bf104);

}];
_0x109043<_0x56ae86;
_0x109043++)if(_0x179ca0=_0x2b1244['relative'][_0x166738[_0x109043]['type']])_0x8da7f9=[_0x444860(_0x2beeaf(_0x8da7f9),_0x179ca0)];
else{
if(_0x179ca0=_0x2b1244['filter'][_0x166738[_0x109043]['type']]['apply'](null,_0x166738[_0x109043]['matches']),_0x179ca0[_0x3d246e]){
for(_0x41f023=++_0x109043;
_0x41f023<_0x56ae86&&!_0x2b1244['relative'][_0x166738[_0x41f023]['type']];
_0x41f023++);
return _0x47da17(0x1<_0x109043&&_0x2beeaf(_0x8da7f9),0x1<_0x109043&&_0x3e5d9b(_0x166738['slice'](0x0,_0x109043-0x1)['concat']({
'value':'\x20'===_0x166738[_0x109043-0x2]['type']?'*':''
}))['replace'](_0x5237b0,'$1'),_0x179ca0,_0x109043<_0x41f023&&_0x52efdc(_0x166738['slice'](_0x109043,_0x41f023)),_0x41f023<_0x56ae86&&_0x52efdc(_0x166738=_0x166738['slice'](_0x41f023)),_0x41f023<_0x56ae86&&_0x3e5d9b(_0x166738));

}_0x8da7f9['push'](_0x179ca0);

}return _0x2beeaf(_0x8da7f9);

},_0x260135,_0x4bf257,_0x2b1244,_0x430611,_0xa30c77,_0x270d02,_0x677b1a,_0x5d01a6,_0x5ad1f7,_0x3031a2,_0x598ab2,_0x4e8976,_0x2481bb,_0x365fe1,_0x7eb9c2,_0x11e64b,_0x45783b,_0x333bee,_0x801410,_0x3d246e='sizzle'+0x1*new Date(),_0x24b3bc=_0x24fe58['document'],_0x2b45b5=0x0,_0x366936=0x0,_0x4fc931=_0xbad1e2(),_0x2337d5=_0xbad1e2(),_0x21a878=_0xbad1e2(),_0xa88678=function(_0x4b84e8,_0x47988d){
return _0x4b84e8===_0x47988d&&(_0x598ab2=!0x0),0x0;

},_0x1c34e5={

}['hasOwnProperty'],_0x347c4b=[],_0x161001=_0x347c4b['pop'],_0x431ea2=_0x347c4b['push'],_0x4b3b83=_0x347c4b['push'],_0x52b31f=_0x347c4b['slice'],_0xda0e61=function(_0x8993ef,_0x1f58cd){
for(var _0x56fd2c=0x0,_0x53c524=_0x8993ef['length'];
_0x56fd2c<_0x53c524;
_0x56fd2c++)if(_0x8993ef[_0x56fd2c]===_0x1f58cd)return _0x56fd2c;
return-0x1;

},_0x20bf69=/[\x20\t\r\n\f]+/g,_0x5237b0=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x401b3c=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x48dc8f=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x552f3e=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x249ee5=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x4ae4e5=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0xd2c8d5={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x5d490c=/^(?:input|select|textarea|button)$/i,_0x4e2331=/^h\d$/i,_0xb30cd=/^[^{
]+\{
\s*\[native \w/,_0x5ae1fb=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x215237=/[+~]/,_0x4af765=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x19e9fe=function(_0x264b23,_0x511315,_0x21c68f){
return _0x264b23='0x'+_0x511315-0x10000,_0x264b23!==_0x264b23||_0x21c68f?_0x511315:0x0>_0x264b23?String['fromCharCode'](_0x264b23+0x10000):String['fromCharCode'](_0x264b23>>0xa|0xd800,0x3ff&_0x264b23|0xdc00);

},_0x33b7c5=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x1da097=function(_0x5f29dc,_0x138ad8){
return _0x138ad8?'\x00'===_0x5f29dc?'�':_0x5f29dc['slice'](0x0,-0x1)+'\x5c'+_0x5f29dc['charCodeAt'](_0x5f29dc['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x5f29dc;

},_0x5283de=function(){
_0x4e8976();

},_0x38dd9f=_0x444860(function(_0x34c5f6){
return!0x0===_0x34c5f6['disabled']&&('form'in _0x34c5f6||'label'in _0x34c5f6);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x4b3b83['apply'](_0x347c4b=_0x52b31f['call'](_0x24b3bc['childNodes']),_0x24b3bc['childNodes']),_0x347c4b[_0x24b3bc['childNodes']['length']]['nodeType'];

}catch(_0x157ea0){
_0x4b3b83={
'apply':_0x347c4b['length']?function(_0x255c96,_0x2c4d04){
_0x431ea2['apply'](_0x255c96,_0x52b31f['call'](_0x2c4d04));

}:function(_0x103472,_0x4973e4){
for(var _0x252d8f=_0x103472['length'],_0x4c754e=0x0;
_0x103472[_0x252d8f++]=_0x4973e4[_0x4c754e++];
);
_0x103472['length']=_0x252d8f-0x1;

}
};

}_0x4bf257=_0x4f265b['support']={

},_0xa30c77=_0x4f265b['isXML']=function(_0x4540bc){
return _0x4540bc=_0x4540bc&&(_0x4540bc['ownerDocument']||_0x4540bc)['documentElement'],!!_0x4540bc&&'HTML'!==_0x4540bc['nodeName'];

},_0x4e8976=_0x4f265b['setDocument']=function(_0x19631f){
var _0x3ec4da,_0x508897;
return _0x19631f=_0x19631f?_0x19631f['ownerDocument']||_0x19631f:_0x24b3bc,_0x19631f!==_0x2481bb&&0x9===_0x19631f['nodeType']&&_0x19631f['documentElement']?(_0x2481bb=_0x19631f,_0x365fe1=_0x2481bb['documentElement'],_0x7eb9c2=!_0xa30c77(_0x2481bb),_0x24b3bc!==_0x2481bb&&(_0x508897=_0x2481bb['defaultView'])&&_0x508897['top']!==_0x508897&&(_0x508897['addEventListener']?_0x508897['addEventListener']('unload',_0x5283de,!0x1):_0x508897['attachEvent']&&_0x508897['attachEvent']('onunload',_0x5283de)),_0x4bf257['attributes']=_0x4c4b0e(function(_0x1e7c1b){
return _0x1e7c1b['className']='i',!_0x1e7c1b['getAttribute']('className');

}),_0x4bf257['getElementsByTagName']=_0x4c4b0e(function(_0x3ebefd){
return _0x3ebefd['appendChild'](_0x2481bb['createComment']('')),!_0x3ebefd['getElementsByTagName']('*')['length'];

}),_0x4bf257['getElementsByClassName']=_0xb30cd['test'](_0x2481bb['getElementsByClassName']),_0x4bf257['getById']=_0x4c4b0e(function(_0x2796ee){
return _0x365fe1['appendChild'](_0x2796ee)['id']=_0x3d246e,!_0x2481bb['getElementsByName']||!_0x2481bb['getElementsByName'](_0x3d246e)['length'];

}),_0x4bf257['getById']?(_0x2b1244['filter']['ID']=function(_0x10d8d9){
var _0x607ae2=_0x10d8d9['replace'](_0x4af765,_0x19e9fe);
return function(_0x1f8229){
return _0x1f8229['getAttribute']('id')===_0x607ae2;

};

},_0x2b1244['find']['ID']=function(_0x1c08c7,_0x33ea61){
if('undefined'!=typeof _0x33ea61['getElementById']&&_0x7eb9c2){
var _0x3d0ad3=_0x33ea61['getElementById'](_0x1c08c7);
return _0x3d0ad3?[_0x3d0ad3]:[];

}
}):(_0x2b1244['filter']['ID']=function(_0x79a59a){
var _0x3679e7=_0x79a59a['replace'](_0x4af765,_0x19e9fe);
return function(_0x46ffb1){
return(_0x46ffb1='undefined'!=typeof _0x46ffb1['getAttributeNode']&&_0x46ffb1['getAttributeNode']('id'))&&_0x46ffb1['value']===_0x3679e7;

};

},_0x2b1244['find']['ID']=function(_0x4e961a,_0x38d837){
if('undefined'!=typeof _0x38d837['getElementById']&&_0x7eb9c2){
var _0x2fdff6,_0x22a6cb,_0xaa340f,_0x25b0b3=_0x38d837['getElementById'](_0x4e961a);
if(_0x25b0b3){
if(_0x2fdff6=_0x25b0b3['getAttributeNode']('id'),_0x2fdff6&&_0x2fdff6['value']===_0x4e961a)return[_0x25b0b3];
_0xaa340f=_0x38d837['getElementsByName'](_0x4e961a);
for(_0x22a6cb=0x0;
_0x25b0b3=_0xaa340f[_0x22a6cb++];
)if(_0x2fdff6=_0x25b0b3['getAttributeNode']('id'),_0x2fdff6&&_0x2fdff6['value']===_0x4e961a)return[_0x25b0b3];

}return[];

}
}),_0x2b1244['find']['TAG']=_0x4bf257['getElementsByTagName']?function(_0xb1a8e1,_0x220115){
return'undefined'!=typeof _0x220115['getElementsByTagName']?_0x220115['getElementsByTagName'](_0xb1a8e1):_0x4bf257['qsa']?_0x220115['querySelectorAll'](_0xb1a8e1):void 0x0;

}:function(_0x219e10,_0x1b5a83){
var _0x19544a,_0x259bec=[],_0x36d742=0x0,_0x50f23b=_0x1b5a83['getElementsByTagName'](_0x219e10);
if('*'===_0x219e10){
for(;
_0x19544a=_0x50f23b[_0x36d742++];
)0x1===_0x19544a['nodeType']&&_0x259bec['push'](_0x19544a);
return _0x259bec;

}return _0x50f23b;

},_0x2b1244['find']['CLASS']=_0x4bf257['getElementsByClassName']&&function(_0x35aa49,_0x55896){
if('undefined'!=typeof _0x55896['getElementsByClassName']&&_0x7eb9c2)return _0x55896['getElementsByClassName'](_0x35aa49);

},_0x45783b=[],_0x11e64b=[],(_0x4bf257['qsa']=_0xb30cd['test'](_0x2481bb['querySelectorAll']))&&(_0x4c4b0e(function(_0x1ff3d8){
_0x365fe1['appendChild'](_0x1ff3d8)['innerHTML']='<a\x20id=\x27'+_0x3d246e+'\x27></a><select\x20id=\x27'+_0x3d246e+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x1ff3d8['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x11e64b['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x1ff3d8['querySelectorAll']('[selected]')['length']||_0x11e64b['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x1ff3d8['querySelectorAll']('[id~='+_0x3d246e+'-]')['length']||_0x11e64b['push']('~='),_0x1ff3d8['querySelectorAll'](':checked')['length']||_0x11e64b['push'](':checked'),_0x1ff3d8['querySelectorAll']('a#'+_0x3d246e+'+*')['length']||_0x11e64b['push']('.#.+[+~]');

}),_0x4c4b0e(function(_0xd28518){
_0xd28518['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x4356ba=_0x2481bb['createElement']('input');
_0x4356ba['setAttribute']('type','hidden'),_0xd28518['appendChild'](_0x4356ba)['setAttribute']('name','D'),_0xd28518['querySelectorAll']('[name=d]')['length']&&_0x11e64b['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0xd28518['querySelectorAll'](':enabled')['length']&&_0x11e64b['push'](':enabled',':disabled'),_0x365fe1['appendChild'](_0xd28518)['disabled']=!0x0,0x2!==_0xd28518['querySelectorAll'](':disabled')['length']&&_0x11e64b['push'](':enabled',':disabled'),_0xd28518['querySelectorAll']('*,:x'),_0x11e64b['push'](',.*:');

})),(_0x4bf257['matchesSelector']=_0xb30cd['test'](_0x333bee=_0x365fe1['matches']||_0x365fe1['webkitMatchesSelector']||_0x365fe1['mozMatchesSelector']||_0x365fe1['oMatchesSelector']||_0x365fe1['msMatchesSelector']))&&_0x4c4b0e(function(_0x5688de){
_0x4bf257['disconnectedMatch']=_0x333bee['call'](_0x5688de,'*'),_0x333bee['call'](_0x5688de,'[s!=\x27\x27]:x'),_0x45783b['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x11e64b=_0x11e64b['length']&&RegExp(_0x11e64b['join']('|')),_0x45783b=_0x45783b['length']&&RegExp(_0x45783b['join']('|')),_0x3ec4da=_0xb30cd['test'](_0x365fe1['compareDocumentPosition']),_0x801410=_0x3ec4da||_0xb30cd['test'](_0x365fe1['contains'])?function(_0x5b25b8,_0x4b6080){
var _0x43add4=0x9===_0x5b25b8['nodeType']?_0x5b25b8['documentElement']:_0x5b25b8,_0x1d1c4a=_0x4b6080&&_0x4b6080['parentNode'];
return _0x5b25b8===_0x1d1c4a||!(!_0x1d1c4a||0x1!==_0x1d1c4a['nodeType']||!(_0x43add4['contains']?_0x43add4['contains'](_0x1d1c4a):_0x5b25b8['compareDocumentPosition']&&0x10&_0x5b25b8['compareDocumentPosition'](_0x1d1c4a)));

}:function(_0x5e2d26,_0x38ae6f){
if(_0x38ae6f){
for(;
_0x38ae6f=_0x38ae6f['parentNode'];
)if(_0x38ae6f===_0x5e2d26)return!0x0;

}return!0x1;

},_0xa88678=_0x3ec4da?function(_0x24ce80,_0x38b8f6){
if(_0x24ce80===_0x38b8f6)return _0x598ab2=!0x0,0x0;
var _0x1dae8f=!_0x24ce80['compareDocumentPosition']-!_0x38b8f6['compareDocumentPosition'];
return _0x1dae8f?_0x1dae8f:(_0x1dae8f=(_0x24ce80['ownerDocument']||_0x24ce80)===(_0x38b8f6['ownerDocument']||_0x38b8f6)?_0x24ce80['compareDocumentPosition'](_0x38b8f6):0x1,0x1&_0x1dae8f||!_0x4bf257['sortDetached']&&_0x38b8f6['compareDocumentPosition'](_0x24ce80)===_0x1dae8f?_0x24ce80===_0x2481bb||_0x24ce80['ownerDocument']===_0x24b3bc&&_0x801410(_0x24b3bc,_0x24ce80)?-0x1:_0x38b8f6===_0x2481bb||_0x38b8f6['ownerDocument']===_0x24b3bc&&_0x801410(_0x24b3bc,_0x38b8f6)?0x1:_0x3031a2?_0xda0e61(_0x3031a2,_0x24ce80)-_0xda0e61(_0x3031a2,_0x38b8f6):0x0:0x4&_0x1dae8f?-0x1:0x1);

}:function(_0x41586b,_0x49b4f5){
if(_0x41586b===_0x49b4f5)return _0x598ab2=!0x0,0x0;
var _0x3a8b0c,_0x5ef389=0x0;
_0x3a8b0c=_0x41586b['parentNode'];
var _0x526881=_0x49b4f5['parentNode'],_0x4f437c=[_0x41586b],_0x18fed2=[_0x49b4f5];
if(!_0x3a8b0c||!_0x526881)return _0x41586b===_0x2481bb?-0x1:_0x49b4f5===_0x2481bb?0x1:_0x3a8b0c?-0x1:_0x526881?0x1:_0x3031a2?_0xda0e61(_0x3031a2,_0x41586b)-_0xda0e61(_0x3031a2,_0x49b4f5):0x0;
if(_0x3a8b0c===_0x526881)return _0xb7473a(_0x41586b,_0x49b4f5);
for(_0x3a8b0c=_0x41586b;
_0x3a8b0c=_0x3a8b0c['parentNode'];
)_0x4f437c['unshift'](_0x3a8b0c);
for(_0x3a8b0c=_0x49b4f5;
_0x3a8b0c=_0x3a8b0c['parentNode'];
)_0x18fed2['unshift'](_0x3a8b0c);
for(;
_0x4f437c[_0x5ef389]===_0x18fed2[_0x5ef389];
)_0x5ef389++;
return _0x5ef389?_0xb7473a(_0x4f437c[_0x5ef389],_0x18fed2[_0x5ef389]):_0x4f437c[_0x5ef389]===_0x24b3bc?-0x1:_0x18fed2[_0x5ef389]===_0x24b3bc?0x1:0x0;

},_0x2481bb):_0x2481bb;

},_0x4f265b['matches']=function(_0x12c2b0,_0x34335a){
return _0x4f265b(_0x12c2b0,null,null,_0x34335a);

},_0x4f265b['matchesSelector']=function(_0x3e55c1,_0xb6515a){
if((_0x3e55c1['ownerDocument']||_0x3e55c1)!==_0x2481bb&&_0x4e8976(_0x3e55c1),_0xb6515a=_0xb6515a['replace'](_0x552f3e,'=\x27$1\x27]'),_0x4bf257['matchesSelector']&&_0x7eb9c2&&!_0x21a878[_0xb6515a+'\x20']&&(!_0x45783b||!_0x45783b['test'](_0xb6515a))&&(!_0x11e64b||!_0x11e64b['test'](_0xb6515a)))try{
var _0x2f95da=_0x333bee['call'](_0x3e55c1,_0xb6515a);
if(_0x2f95da||_0x4bf257['disconnectedMatch']||_0x3e55c1['document']&&0xb!==_0x3e55c1['document']['nodeType'])return _0x2f95da;

}catch(_0x3ec068){

}return 0x0<_0x4f265b(_0xb6515a,_0x2481bb,null,[_0x3e55c1])['length'];

},_0x4f265b['contains']=function(_0x2c954b,_0x4a2416){
return(_0x2c954b['ownerDocument']||_0x2c954b)!==_0x2481bb&&_0x4e8976(_0x2c954b),_0x801410(_0x2c954b,_0x4a2416);

},_0x4f265b['attr']=function(_0x11c7aa,_0x3541ac){
(_0x11c7aa['ownerDocument']||_0x11c7aa)!==_0x2481bb&&_0x4e8976(_0x11c7aa);
var _0x4df9df=_0x2b1244['attrHandle'][_0x3541ac['toLowerCase']()],_0x4df9df=_0x4df9df&&_0x1c34e5['call'](_0x2b1244['attrHandle'],_0x3541ac['toLowerCase']())?_0x4df9df(_0x11c7aa,_0x3541ac,!_0x7eb9c2):void 0x0;
return void 0x0!==_0x4df9df?_0x4df9df:_0x4bf257['attributes']||!_0x7eb9c2?_0x11c7aa['getAttribute'](_0x3541ac):(_0x4df9df=_0x11c7aa['getAttributeNode'](_0x3541ac))&&_0x4df9df['specified']?_0x4df9df['value']:null;

},_0x4f265b['escape']=function(_0x157425){
return(_0x157425+'')['replace'](_0x33b7c5,_0x1da097);

},_0x4f265b['error']=function(_0x4b4643){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x4b4643);

},_0x4f265b['uniqueSort']=function(_0x53bb06){
var _0x3363e9,_0x58c5e9=[],_0x48e5a1=0x0,_0x1e51d7=0x0;
if(_0x598ab2=!_0x4bf257['detectDuplicates'],_0x3031a2=!_0x4bf257['sortStable']&&_0x53bb06['slice'](0x0),_0x53bb06['sort'](_0xa88678),_0x598ab2){
for(;
_0x3363e9=_0x53bb06[_0x1e51d7++];
)_0x3363e9===_0x53bb06[_0x1e51d7]&&(_0x48e5a1=_0x58c5e9['push'](_0x1e51d7));
for(;
_0x48e5a1--;
)_0x53bb06['splice'](_0x58c5e9[_0x48e5a1],0x1);

}return _0x3031a2=null,_0x53bb06;

},_0x430611=_0x4f265b['getText']=function(_0x53a28f){
var _0x595100,_0x298a49='',_0x1ea6a8=0x0;
if(_0x595100=_0x53a28f['nodeType']){
if(0x1===_0x595100||0x9===_0x595100||0xb===_0x595100){
if('string'==typeof _0x53a28f['textContent'])return _0x53a28f['textContent'];
for(_0x53a28f=_0x53a28f['firstChild'];
_0x53a28f;
_0x53a28f=_0x53a28f['nextSibling'])_0x298a49+=_0x430611(_0x53a28f);

}else{
if(0x3===_0x595100||0x4===_0x595100)return _0x53a28f['nodeValue'];

}
}else{
for(;
_0x595100=_0x53a28f[_0x1ea6a8++];
)_0x298a49+=_0x430611(_0x595100);

}return _0x298a49;

},_0x2b1244=_0x4f265b['selectors']={
'cacheLength':0x32,'createPseudo':_0x356268,'match':_0xd2c8d5,'attrHandle':{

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
'ATTR':function(_0x21610d){
return _0x21610d[0x1]=_0x21610d[0x1]['replace'](_0x4af765,_0x19e9fe),_0x21610d[0x3]=(_0x21610d[0x3]||_0x21610d[0x4]||_0x21610d[0x5]||'')['replace'](_0x4af765,_0x19e9fe),'~='===_0x21610d[0x2]&&(_0x21610d[0x3]='\x20'+_0x21610d[0x3]+'\x20'),_0x21610d['slice'](0x0,0x4);

},'CHILD':function(_0x40237f){
return _0x40237f[0x1]=_0x40237f[0x1]['toLowerCase'](),'nth'===_0x40237f[0x1]['slice'](0x0,0x3)?(_0x40237f[0x3]||_0x4f265b['error'](_0x40237f[0x0]),_0x40237f[0x4]=+(_0x40237f[0x4]?_0x40237f[0x5]+(_0x40237f[0x6]||0x1):0x2*('even'===_0x40237f[0x3]||'odd'===_0x40237f[0x3])),_0x40237f[0x5]=+(_0x40237f[0x7]+_0x40237f[0x8]||'odd'===_0x40237f[0x3])):_0x40237f[0x3]&&_0x4f265b['error'](_0x40237f[0x0]),_0x40237f;

},'PSEUDO':function(_0x521982){
var _0x315672,_0x646a04=!_0x521982[0x6]&&_0x521982[0x2];
return _0xd2c8d5['CHILD']['test'](_0x521982[0x0])?null:(_0x521982[0x3]?_0x521982[0x2]=_0x521982[0x4]||_0x521982[0x5]||'':_0x646a04&&_0x249ee5['test'](_0x646a04)&&(_0x315672=_0x270d02(_0x646a04,!0x0))&&(_0x315672=_0x646a04['indexOf'](')',_0x646a04['length']-_0x315672)-_0x646a04['length'])&&(_0x521982[0x0]=_0x521982[0x0]['slice'](0x0,_0x315672),_0x521982[0x2]=_0x646a04['slice'](0x0,_0x315672)),_0x521982['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x171d3e){
var _0x416dbf=_0x171d3e['replace'](_0x4af765,_0x19e9fe)['toLowerCase']();
return'*'===_0x171d3e?function(){
return!0x0;

}:function(_0x5986ad){
return _0x5986ad['nodeName']&&_0x5986ad['nodeName']['toLowerCase']()===_0x416dbf;

};

},'CLASS':function(_0x185582){
var _0x3d1bb7=_0x4fc931[_0x185582+'\x20'];
return _0x3d1bb7||(_0x3d1bb7=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x185582+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x4fc931(_0x185582,function(_0x4bb0cf){
return _0x3d1bb7['test']('string'==typeof _0x4bb0cf['className']&&_0x4bb0cf['className']||'undefined'!=typeof _0x4bb0cf['getAttribute']&&_0x4bb0cf['getAttribute']('class')||'');

});

},'ATTR':function(_0x23e0d5,_0x4799a7,_0x1c6d73){
return function(_0x1866bc){
return _0x1866bc=_0x4f265b['attr'](_0x1866bc,_0x23e0d5),null==_0x1866bc?'!='===_0x4799a7:!_0x4799a7||(_0x1866bc+='','='===_0x4799a7?_0x1866bc===_0x1c6d73:'!='===_0x4799a7?_0x1866bc!==_0x1c6d73:'^='===_0x4799a7?_0x1c6d73&&0x0===_0x1866bc['indexOf'](_0x1c6d73):'*='===_0x4799a7?_0x1c6d73&&-0x1<_0x1866bc['indexOf'](_0x1c6d73):'$='===_0x4799a7?_0x1c6d73&&_0x1866bc['slice'](-_0x1c6d73['length'])===_0x1c6d73:'~='===_0x4799a7?-0x1<('\x20'+_0x1866bc['replace'](_0x20bf69,'\x20')+'\x20')['indexOf'](_0x1c6d73):'|='===_0x4799a7&&(_0x1866bc===_0x1c6d73||_0x1866bc['slice'](0x0,_0x1c6d73['length']+0x1)===_0x1c6d73+'-'));

};

},'CHILD':function(_0xabefb8,_0x576080,_0x2b61b4,_0x116eba,_0x56d3a4){
var _0x209b7d='nth'!==_0xabefb8['slice'](0x0,0x3),_0x8ac50c='last'!==_0xabefb8['slice'](-0x4),_0x2598b7='of-type'===_0x576080;
return 0x1===_0x116eba&&0x0===_0x56d3a4?function(_0x45e8ed){
return!!_0x45e8ed['parentNode'];

}:function(_0x288198,_0x46185b,_0x9b36f2){
var _0x35b4c1,_0x94df4d,_0x1d070b,_0x2a6e64,_0x3278a6,_0x57b409;
_0x46185b=_0x209b7d!==_0x8ac50c?'nextSibling':'previousSibling';
var _0x3366eb=_0x288198['parentNode'],_0x15224e=_0x2598b7&&_0x288198['nodeName']['toLowerCase']();
_0x9b36f2=!_0x9b36f2&&!_0x2598b7;
var _0x5db92a=!0x1;
if(_0x3366eb){
if(_0x209b7d){
for(;
_0x46185b;
){
for(_0x2a6e64=_0x288198;
_0x2a6e64=_0x2a6e64[_0x46185b];
)if(_0x2598b7?_0x2a6e64['nodeName']['toLowerCase']()===_0x15224e:0x1===_0x2a6e64['nodeType'])return!0x1;
_0x57b409=_0x46185b='only'===_0xabefb8&&!_0x57b409&&'nextSibling';

}return!0x0;

}if(_0x57b409=[_0x8ac50c?_0x3366eb['firstChild']:_0x3366eb['lastChild']],_0x8ac50c&&_0x9b36f2){
_0x2a6e64=_0x3366eb,_0x1d070b=_0x2a6e64[_0x3d246e]||(_0x2a6e64[_0x3d246e]={

}),_0x94df4d=_0x1d070b[_0x2a6e64['uniqueID']]||(_0x1d070b[_0x2a6e64['uniqueID']]={

}),_0x35b4c1=_0x94df4d[_0xabefb8]||[],_0x5db92a=(_0x3278a6=_0x35b4c1[0x0]===_0x2b45b5&&_0x35b4c1[0x1])&&_0x35b4c1[0x2];
for(_0x2a6e64=_0x3278a6&&_0x3366eb['childNodes'][_0x3278a6];
_0x2a6e64=++_0x3278a6&&_0x2a6e64&&_0x2a6e64[_0x46185b]||(_0x5db92a=_0x3278a6=0x0)||_0x57b409['pop']();
)if(0x1===_0x2a6e64['nodeType']&&++_0x5db92a&&_0x2a6e64===_0x288198){
_0x94df4d[_0xabefb8]=[_0x2b45b5,_0x3278a6,_0x5db92a];
break;

}
}else{
if(_0x9b36f2&&(_0x2a6e64=_0x288198,_0x1d070b=_0x2a6e64[_0x3d246e]||(_0x2a6e64[_0x3d246e]={

}),_0x94df4d=_0x1d070b[_0x2a6e64['uniqueID']]||(_0x1d070b[_0x2a6e64['uniqueID']]={

}),_0x35b4c1=_0x94df4d[_0xabefb8]||[],_0x3278a6=_0x35b4c1[0x0]===_0x2b45b5&&_0x35b4c1[0x1],_0x5db92a=_0x3278a6),!0x1===_0x5db92a){
for(;
(_0x2a6e64=++_0x3278a6&&_0x2a6e64&&_0x2a6e64[_0x46185b]||(_0x5db92a=_0x3278a6=0x0)||_0x57b409['pop']())&&(!(_0x2598b7?_0x2a6e64['nodeName']['toLowerCase']()===_0x15224e:0x1===_0x2a6e64['nodeType'])||!++_0x5db92a||!(_0x9b36f2&&(_0x1d070b=_0x2a6e64[_0x3d246e]||(_0x2a6e64[_0x3d246e]={

}),_0x94df4d=_0x1d070b[_0x2a6e64['uniqueID']]||(_0x1d070b[_0x2a6e64['uniqueID']]={

}),_0x94df4d[_0xabefb8]=[_0x2b45b5,_0x5db92a]),_0x2a6e64===_0x288198));
);

}
}return _0x5db92a-=_0x56d3a4,_0x5db92a===_0x116eba||0x0===_0x5db92a%_0x116eba&&0x0<=_0x5db92a/_0x116eba;

}
};

},'PSEUDO':function(_0x4becc3,_0xb5c050){
var _0x2c9af0,_0xc2e72b=_0x2b1244['pseudos'][_0x4becc3]||_0x2b1244['setFilters'][_0x4becc3['toLowerCase']()]||_0x4f265b['error']('unsupported\x20pseudo:\x20'+_0x4becc3);
return _0xc2e72b[_0x3d246e]?_0xc2e72b(_0xb5c050):0x1<_0xc2e72b['length']?(_0x2c9af0=[_0x4becc3,_0x4becc3,'',_0xb5c050],_0x2b1244['setFilters']['hasOwnProperty'](_0x4becc3['toLowerCase']())?_0x356268(function(_0x46ab6d,_0x21b0fb){
for(var _0x4796ce,_0x2a17a1=_0xc2e72b(_0x46ab6d,_0xb5c050),_0x3114db=_0x2a17a1['length'];
_0x3114db--;
)_0x4796ce=_0xda0e61(_0x46ab6d,_0x2a17a1[_0x3114db]),_0x46ab6d[_0x4796ce]=!(_0x21b0fb[_0x4796ce]=_0x2a17a1[_0x3114db]);

}):function(_0x1fee21){
return _0xc2e72b(_0x1fee21,0x0,_0x2c9af0);

}):_0xc2e72b;

}
},'pseudos':{
'not':_0x356268(function(_0x1356c9){
var _0x22eaa9=[],_0x14d124=[],_0x36a222=_0x677b1a(_0x1356c9['replace'](_0x5237b0,'$1'));
return _0x36a222[_0x3d246e]?_0x356268(function(_0x35cf8c,_0x241561,_0x1b62b9,_0x11786f){
var _0x310617;
_0x1b62b9=_0x36a222(_0x35cf8c,null,_0x11786f,[]);
for(_0x11786f=_0x35cf8c['length'];
_0x11786f--;
)(_0x310617=_0x1b62b9[_0x11786f])&&(_0x35cf8c[_0x11786f]=!(_0x241561[_0x11786f]=_0x310617));

}):function(_0x45c2d1,_0xab4354,_0x25b1cf){
return _0x22eaa9[0x0]=_0x45c2d1,_0x36a222(_0x22eaa9,null,_0x25b1cf,_0x14d124),_0x22eaa9[0x0]=null,!_0x14d124['pop']();

};

}),'has':_0x356268(function(_0x5e66a1){
return function(_0x28a7fa){
return 0x0<_0x4f265b(_0x5e66a1,_0x28a7fa)['length'];

};

}),'contains':_0x356268(function(_0x48798b){
return _0x48798b=_0x48798b['replace'](_0x4af765,_0x19e9fe),function(_0x1373b8){
return-0x1<(_0x1373b8['textContent']||_0x1373b8['innerText']||_0x430611(_0x1373b8))['indexOf'](_0x48798b);

};

}),'lang':_0x356268(function(_0x1e8272){
return _0x4ae4e5['test'](_0x1e8272||'')||_0x4f265b['error']('unsupported\x20lang:\x20'+_0x1e8272),_0x1e8272=_0x1e8272['replace'](_0x4af765,_0x19e9fe)['toLowerCase'](),function(_0x4a29ed){
var _0x4ba6b4;
do if(_0x4ba6b4=_0x7eb9c2?_0x4a29ed['lang']:_0x4a29ed['getAttribute']('xml:lang')||_0x4a29ed['getAttribute']('lang'))return _0x4ba6b4=_0x4ba6b4['toLowerCase'](),_0x4ba6b4===_0x1e8272||0x0===_0x4ba6b4['indexOf'](_0x1e8272+'-');
while((_0x4a29ed=_0x4a29ed['parentNode'])&&0x1===_0x4a29ed['nodeType']);
return!0x1;

};

}),'target':function(_0x195e9d){
var _0x58b26c=_0x24fe58['location']&&_0x24fe58['location']['hash'];
return _0x58b26c&&_0x58b26c['slice'](0x1)===_0x195e9d['id'];

},'root':function(_0x33f869){
return _0x33f869===_0x365fe1;

},'focus':function(_0x57f5f6){
return _0x57f5f6===_0x2481bb['activeElement']&&(!_0x2481bb['hasFocus']||_0x2481bb['hasFocus']())&&!(!_0x57f5f6['type']&&!_0x57f5f6['href']&&!~_0x57f5f6['tabIndex']);

},'enabled':_0x13041d(!0x1),'disabled':_0x13041d(!0x0),'checked':function(_0x49b83e){
var _0x3cdb1f=_0x49b83e['nodeName']['toLowerCase']();
return'input'===_0x3cdb1f&&!!_0x49b83e['checked']||'option'===_0x3cdb1f&&!!_0x49b83e['selected'];

},'selected':function(_0x3112c3){
return _0x3112c3['parentNode']&&_0x3112c3['parentNode']['selectedIndex'],!0x0===_0x3112c3['selected'];

},'empty':function(_0x28c1de){
for(_0x28c1de=_0x28c1de['firstChild'];
_0x28c1de;
_0x28c1de=_0x28c1de['nextSibling'])if(0x6>_0x28c1de['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x438276){
return!_0x2b1244['pseudos']['empty'](_0x438276);

},'header':function(_0xffc427){
return _0x4e2331['test'](_0xffc427['nodeName']);

},'input':function(_0xb822c8){
return _0x5d490c['test'](_0xb822c8['nodeName']);

},'button':function(_0x3a152a){
var _0x54115f=_0x3a152a['nodeName']['toLowerCase']();
return'input'===_0x54115f&&'button'===_0x3a152a['type']||'button'===_0x54115f;

},'text':function(_0x2d0c1f){
var _0x361ecd;
return'input'===_0x2d0c1f['nodeName']['toLowerCase']()&&'text'===_0x2d0c1f['type']&&(null==(_0x361ecd=_0x2d0c1f['getAttribute']('type'))||'text'===_0x361ecd['toLowerCase']());

},'first':_0x2137c0(function(){
return[0x0];

}),'last':_0x2137c0(function(_0x42d4a4,_0x18daa7){
return[_0x18daa7-0x1];

}),'eq':_0x2137c0(function(_0x514471,_0x3ad2e9,_0x4168a8){
return[0x0>_0x4168a8?_0x4168a8+_0x3ad2e9:_0x4168a8];

}),'even':_0x2137c0(function(_0x4c9301,_0x2d4c3e){
for(var _0x33e940=0x0;
_0x33e940<_0x2d4c3e;
_0x33e940+=0x2)_0x4c9301['push'](_0x33e940);
return _0x4c9301;

}),'odd':_0x2137c0(function(_0x57a97d,_0x11a459){
for(var _0x2f8a84=0x1;
_0x2f8a84<_0x11a459;
_0x2f8a84+=0x2)_0x57a97d['push'](_0x2f8a84);
return _0x57a97d;

}),'lt':_0x2137c0(function(_0x5622d2,_0x35d412,_0x23772e){
for(_0x35d412=0x0>_0x23772e?_0x23772e+_0x35d412:_0x23772e;
0x0<=--_0x35d412;
)_0x5622d2['push'](_0x35d412);
return _0x5622d2;

}),'gt':_0x2137c0(function(_0x3d37f3,_0x5ac6e3,_0x54d10c){
for(_0x54d10c=0x0>_0x54d10c?_0x54d10c+_0x5ac6e3:_0x54d10c;
++_0x54d10c<_0x5ac6e3;
)_0x3d37f3['push'](_0x54d10c);
return _0x3d37f3;

})
}
},_0x2b1244['pseudos']['nth']=_0x2b1244['pseudos']['eq'];
for(_0x260135 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x2b1244['pseudos'][_0x260135]=_0x258ae0(_0x260135);
for(_0x260135 in{
'submit':!0x0,'reset':!0x0
})_0x2b1244['pseudos'][_0x260135]=_0x5dcc04(_0x260135);
_0x57e224['prototype']=_0x2b1244['filters']=_0x2b1244['pseudos'],_0x2b1244['setFilters']=new _0x57e224(),_0x270d02=_0x4f265b['tokenize']=function(_0xb236e4,_0x23386d){
var _0x3d9712,_0x452ef1,_0x610a96,_0x4b1c29,_0x43bfaf,_0x5bbbc3,_0x193c65;
if(_0x43bfaf=_0x2337d5[_0xb236e4+'\x20'])return _0x23386d?0x0:_0x43bfaf['slice'](0x0);
_0x43bfaf=_0xb236e4,_0x5bbbc3=[];
for(_0x193c65=_0x2b1244['preFilter'];
_0x43bfaf;
){
_0x3d9712&&!(_0x452ef1=_0x401b3c['exec'](_0x43bfaf))||(_0x452ef1&&(_0x43bfaf=_0x43bfaf['slice'](_0x452ef1[0x0]['length'])||_0x43bfaf),_0x5bbbc3['push'](_0x610a96=[])),_0x3d9712=!0x1,(_0x452ef1=_0x48dc8f['exec'](_0x43bfaf))&&(_0x3d9712=_0x452ef1['shift'](),_0x610a96['push']({
'value':_0x3d9712,'type':_0x452ef1[0x0]['replace'](_0x5237b0,'\x20')
}),_0x43bfaf=_0x43bfaf['slice'](_0x3d9712['length']));
for(_0x4b1c29 in _0x2b1244['filter'])!(_0x452ef1=_0xd2c8d5[_0x4b1c29]['exec'](_0x43bfaf))||_0x193c65[_0x4b1c29]&&!(_0x452ef1=_0x193c65[_0x4b1c29](_0x452ef1))||(_0x3d9712=_0x452ef1['shift'](),_0x610a96['push']({
'value':_0x3d9712,'type':_0x4b1c29,'matches':_0x452ef1
}),_0x43bfaf=_0x43bfaf['slice'](_0x3d9712['length']));
if(!_0x3d9712)break;

}return _0x23386d?_0x43bfaf['length']:_0x43bfaf?_0x4f265b['error'](_0xb236e4):_0x2337d5(_0xb236e4,_0x5bbbc3)['slice'](0x0);

},_0x3b5196=(_0x677b1a=_0x4f265b['compile']=function(_0x3cbcfa,_0x3e170e){
var _0x2c1808,_0x21abc1=[],_0x5bf07c=[],_0x280a9f=_0x21a878[_0x3cbcfa+'\x20'];
if(!_0x280a9f){
_0x3e170e||(_0x3e170e=_0x270d02(_0x3cbcfa));
for(_0x2c1808=_0x3e170e['length'];
_0x2c1808--;
)_0x280a9f=_0x52efdc(_0x3e170e[_0x2c1808]),_0x280a9f[_0x3d246e]?_0x21abc1['push'](_0x280a9f):_0x5bf07c['push'](_0x280a9f);
_0x2c1808=_0x21a878;
var _0x6bdbb8=0x0<_0x21abc1['length'],_0x531a21=0x0<_0x5bf07c['length'],_0x280a9f=function(_0x5b088a,_0x5383eb,_0x13b3c5,_0x2f21ce,_0x3e68c6){
var _0x183012,_0x337fad,_0x86d7c6,_0x25d372=0x0,_0x548527='0',_0x2a1b05=_0x5b088a&&[],_0x1a5142=[],_0x324345=_0x5ad1f7,_0x36fd4e=_0x5b088a||_0x531a21&&_0x2b1244['find']['TAG']('*',_0x3e68c6),_0x49474d=_0x2b45b5+=null==_0x324345?0x1:Math['random']()||0.1,_0x427a9b=_0x36fd4e['length'];
for(_0x3e68c6&&(_0x5ad1f7=_0x5383eb===_0x2481bb||_0x5383eb||_0x3e68c6);
_0x548527!==_0x427a9b&&null!=(_0x183012=_0x36fd4e[_0x548527]);
_0x548527++){
if(_0x531a21&&_0x183012){
_0x337fad=0x0;
for(_0x5383eb||_0x183012['ownerDocument']===_0x2481bb||(_0x4e8976(_0x183012),_0x13b3c5=!_0x7eb9c2);
_0x86d7c6=_0x5bf07c[_0x337fad++];
)if(_0x86d7c6(_0x183012,_0x5383eb||_0x2481bb,_0x13b3c5)){
_0x2f21ce['push'](_0x183012);
break;

}_0x3e68c6&&(_0x2b45b5=_0x49474d);

}_0x6bdbb8&&((_0x183012=!_0x86d7c6&&_0x183012)&&_0x25d372--,_0x5b088a&&_0x2a1b05['push'](_0x183012));

}if(_0x25d372+=_0x548527,_0x6bdbb8&&_0x548527!==_0x25d372){
for(_0x337fad=0x0;
_0x86d7c6=_0x21abc1[_0x337fad++];
)_0x86d7c6(_0x2a1b05,_0x1a5142,_0x5383eb,_0x13b3c5);
if(_0x5b088a){
if(0x0<_0x25d372){
for(;
_0x548527--;
)_0x2a1b05[_0x548527]||_0x1a5142[_0x548527]||(_0x1a5142[_0x548527]=_0x161001['call'](_0x2f21ce));

}_0x1a5142=_0x23dc33(_0x1a5142);

}_0x4b3b83['apply'](_0x2f21ce,_0x1a5142),_0x3e68c6&&!_0x5b088a&&0x0<_0x1a5142['length']&&0x1<_0x25d372+_0x21abc1['length']&&_0x4f265b['uniqueSort'](_0x2f21ce);

}return _0x3e68c6&&(_0x2b45b5=_0x49474d,_0x5ad1f7=_0x324345),_0x2a1b05;

},_0x280a9f=_0x6bdbb8?_0x356268(_0x280a9f):_0x280a9f,_0x280a9f=_0x2c1808(_0x3cbcfa,_0x280a9f);
_0x280a9f['selector']=_0x3cbcfa;

}return _0x280a9f;

},_0x5d01a6=_0x4f265b['select']=function(_0x548cf3,_0x37bc22,_0x5206bc,_0x5e1471){
var _0x3b47ca,_0x1a9845,_0x1948d2,_0x490f4d,_0x15006b,_0x193d07='function'==typeof _0x548cf3&&_0x548cf3,_0x1702da=!_0x5e1471&&_0x270d02(_0x548cf3=_0x193d07['selector']||_0x548cf3);
if(_0x5206bc=_0x5206bc||[],0x1===_0x1702da['length']){
if(_0x1a9845=_0x1702da[0x0]=_0x1702da[0x0]['slice'](0x0),0x2<_0x1a9845['length']&&'ID'===(_0x1948d2=_0x1a9845[0x0])['type']&&0x9===_0x37bc22['nodeType']&&_0x7eb9c2&&_0x2b1244['relative'][_0x1a9845[0x1]['type']]){
if(_0x37bc22=(_0x2b1244['find']['ID'](_0x1948d2['matches'][0x0]['replace'](_0x4af765,_0x19e9fe),_0x37bc22)||[])[0x0],!_0x37bc22)return _0x5206bc;
_0x193d07&&(_0x37bc22=_0x37bc22['parentNode']),_0x548cf3=_0x548cf3['slice'](_0x1a9845['shift']()['value']['length']);

}for(_0x3b47ca=_0xd2c8d5['needsContext']['test'](_0x548cf3)?0x0:_0x1a9845['length'];
_0x3b47ca--&&!(_0x1948d2=_0x1a9845[_0x3b47ca],_0x2b1244['relative'][_0x490f4d=_0x1948d2['type']]);
)if((_0x15006b=_0x2b1244['find'][_0x490f4d])&&(_0x5e1471=_0x15006b(_0x1948d2['matches'][0x0]['replace'](_0x4af765,_0x19e9fe),_0x215237['test'](_0x1a9845[0x0]['type'])&&_0x24dcdf(_0x37bc22['parentNode'])||_0x37bc22))){
if(_0x1a9845['splice'](_0x3b47ca,0x1),_0x548cf3=_0x5e1471['length']&&_0x3e5d9b(_0x1a9845),!_0x548cf3)return _0x4b3b83['apply'](_0x5206bc,_0x5e1471),_0x5206bc;
break;

}
}return(_0x193d07||_0x677b1a(_0x548cf3,_0x1702da))(_0x5e1471,_0x37bc22,!_0x7eb9c2,_0x5206bc,!_0x37bc22||_0x215237['test'](_0x548cf3)&&_0x24dcdf(_0x37bc22['parentNode'])||_0x37bc22),_0x5206bc;

},_0x4bf257['sortStable']=_0x3d246e['split']('')['sort'](_0xa88678)['join']('')===_0x3d246e,_0x4bf257['detectDuplicates']=!!_0x598ab2,_0x4e8976(),_0x4bf257['sortDetached']=_0x4c4b0e(function(_0x4efef8){
return 0x1&_0x4efef8['compareDocumentPosition'](_0x2481bb['createElement']('fieldset'));

}),_0x4c4b0e(function(_0x418361){
return _0x418361['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x418361['firstChild']['getAttribute']('href');

})||_0x4590fd('type|href|height|width',function(_0x20b067,_0x3d5aaa,_0x34d4e0){
if(!_0x34d4e0)return _0x20b067['getAttribute'](_0x3d5aaa,'type'===_0x3d5aaa['toLowerCase']()?0x1:0x2);

}),_0x4bf257['attributes']&&_0x4c4b0e(function(_0x10dbe0){
return _0x10dbe0['innerHTML']='<input/>',_0x10dbe0['firstChild']['setAttribute']('value',''),''===_0x10dbe0['firstChild']['getAttribute']('value');

})||_0x4590fd('value',function(_0x557ebc,_0x258edb,_0x3969c4){
if(!_0x3969c4&&'input'===_0x557ebc['nodeName']['toLowerCase']())return _0x557ebc['defaultValue'];

}),_0x4c4b0e(function(_0x19dc26){
return null==_0x19dc26['getAttribute']('disabled');

})||_0x4590fd('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x4413ef,_0x5d739b,_0x9f8a21){
var _0x242421;
if(!_0x9f8a21)return!0x0===_0x4413ef[_0x5d739b]?_0x5d739b['toLowerCase']():(_0x242421=_0x4413ef['getAttributeNode'](_0x5d739b))&&_0x242421['specified']?_0x242421['value']:null;

}),_0x4f265b),_0x5bf007['find']=_0x3b5196,_0x5bf007['expr']=_0x3b5196['selectors'],_0x5bf007['expr'][':']=_0x5bf007['expr']['pseudos'],_0x5bf007['uniqueSort']=_0x5bf007['unique']=_0x3b5196['uniqueSort'],_0x5bf007['text']=_0x3b5196['getText'],_0x5bf007['isXMLDoc']=_0x3b5196['isXML'],_0x5bf007['contains']=_0x3b5196['contains'],_0x5bf007['escapeSelector']=_0x3b5196['escape'];
var _0x399761=function(_0x4b10b7,_0x2995ff,_0x496400){
for(var _0x4752be=[],_0x3464d4=void 0x0!==_0x496400;
(_0x4b10b7=_0x4b10b7[_0x2995ff])&&0x9!==_0x4b10b7['nodeType'];
)if(0x1===_0x4b10b7['nodeType']){
if(_0x3464d4&&_0x5bf007(_0x4b10b7)['is'](_0x496400))break;
_0x4752be['push'](_0x4b10b7);

}return _0x4752be;

},_0x312a84=function(_0x3f9b02,_0x5a868e){
for(var _0x14d3cb=[];
_0x3f9b02;
_0x3f9b02=_0x3f9b02['nextSibling'])0x1===_0x3f9b02['nodeType']&&_0x3f9b02!==_0x5a868e&&_0x14d3cb['push'](_0x3f9b02);
return _0x14d3cb;

},_0x2b70cf=_0x5bf007['expr']['match']['needsContext'],_0x298fea=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x5cf358=/^.[^:#\[\.,]*$/;
_0x5bf007['filter']=function(_0xa6970f,_0x38d8e4,_0x4af561){
var _0x205389=_0x38d8e4[0x0];
return _0x4af561&&(_0xa6970f=':not('+_0xa6970f+')'),0x1===_0x38d8e4['length']&&0x1===_0x205389['nodeType']?_0x5bf007['find']['matchesSelector'](_0x205389,_0xa6970f)?[_0x205389]:[]:_0x5bf007['find']['matches'](_0xa6970f,_0x5bf007['grep'](_0x38d8e4,function(_0x15b2a7){
return 0x1===_0x15b2a7['nodeType'];

}));

},_0x5bf007['fn']['extend']({
'find':function(_0x56a5f2){
var _0x12eb4c,_0x40f644,_0x3702f5=this['length'],_0x460eb2=this;
if('string'!=typeof _0x56a5f2)return this['pushStack'](_0x5bf007(_0x56a5f2)['filter'](function(){
for(_0x12eb4c=0x0;
_0x12eb4c<_0x3702f5;
_0x12eb4c++)if(_0x5bf007['contains'](_0x460eb2[_0x12eb4c],this))return!0x0;

}));
_0x40f644=this['pushStack']([]);
for(_0x12eb4c=0x0;
_0x12eb4c<_0x3702f5;
_0x12eb4c++)_0x5bf007['find'](_0x56a5f2,_0x460eb2[_0x12eb4c],_0x40f644);
return 0x1<_0x3702f5?_0x5bf007['uniqueSort'](_0x40f644):_0x40f644;

},'filter':function(_0x1c210e){
return this['pushStack'](_0xd751cb(this,_0x1c210e||[],!0x1));

},'not':function(_0x1d80fe){
return this['pushStack'](_0xd751cb(this,_0x1d80fe||[],!0x0));

},'is':function(_0x19e0f4){
return!!_0xd751cb(this,'string'==typeof _0x19e0f4&&_0x2b70cf['test'](_0x19e0f4)?_0x5bf007(_0x19e0f4):_0x19e0f4||[],!0x1)['length'];

}
});
var _0x21a32f,_0x1c4211=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x5bf007['fn']['init']=function(_0x2143fe,_0x5b928f,_0x4fd160){
var _0xa78bb1,_0x12a4e3;
if(!_0x2143fe)return this;
if(_0x4fd160=_0x4fd160||_0x21a32f,'string'==typeof _0x2143fe){
if(_0xa78bb1='<'===_0x2143fe[0x0]&&'>'===_0x2143fe[_0x2143fe['length']-0x1]&&0x3<=_0x2143fe['length']?[null,_0x2143fe,null]:_0x1c4211['exec'](_0x2143fe),!_0xa78bb1||!_0xa78bb1[0x1]&&_0x5b928f)return!_0x5b928f||_0x5b928f['jquery']?(_0x5b928f||_0x4fd160)['find'](_0x2143fe):this['constructor'](_0x5b928f)['find'](_0x2143fe);
if(_0xa78bb1[0x1]){
if(_0x5b928f=_0x5b928f instanceof _0x5bf007?_0x5b928f[0x0]:_0x5b928f,_0x5bf007['merge'](this,_0x5bf007['parseHTML'](_0xa78bb1[0x1],_0x5b928f&&_0x5b928f['nodeType']?_0x5b928f['ownerDocument']||_0x5b928f:_0x57a940,!0x0)),_0x298fea['test'](_0xa78bb1[0x1])&&_0x5bf007['isPlainObject'](_0x5b928f)){
for(_0xa78bb1 in _0x5b928f)_0x5bf007['isFunction'](this[_0xa78bb1])?this[_0xa78bb1](_0x5b928f[_0xa78bb1]):this['attr'](_0xa78bb1,_0x5b928f[_0xa78bb1]);

}return this;

}return _0x12a4e3=_0x57a940['getElementById'](_0xa78bb1[0x2]),_0x12a4e3&&(this[0x0]=_0x12a4e3,this['length']=0x1),this;

}return _0x2143fe['nodeType']?(this[0x0]=_0x2143fe,this['length']=0x1,this):_0x5bf007['isFunction'](_0x2143fe)?void 0x0!==_0x4fd160['ready']?_0x4fd160['ready'](_0x2143fe):_0x2143fe(_0x5bf007):_0x5bf007['makeArray'](_0x2143fe,this);

})['prototype']=_0x5bf007['fn'],_0x21a32f=_0x5bf007(_0x57a940);
var _0x2e8a36=/^(?:parents|prev(?:Until|All))/,_0x4385b4={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x5bf007['fn']['extend']({
'has':function(_0x36f9a8){
var _0x1dc8b4=_0x5bf007(_0x36f9a8,this),_0xa6814e=_0x1dc8b4['length'];
return this['filter'](function(){
for(var _0xe6ed85=0x0;
_0xe6ed85<_0xa6814e;
_0xe6ed85++)if(_0x5bf007['contains'](this,_0x1dc8b4[_0xe6ed85]))return!0x0;

});

},'closest':function(_0x1ec796,_0x27032b){
var _0x37cdf0,_0x347c12=0x0,_0x4b578a=this['length'],_0x805af5=[],_0x1e4f2f='string'!=typeof _0x1ec796&&_0x5bf007(_0x1ec796);
if(!_0x2b70cf['test'](_0x1ec796)){
for(;
_0x347c12<_0x4b578a;
_0x347c12++)for(_0x37cdf0=this[_0x347c12];
_0x37cdf0&&_0x37cdf0!==_0x27032b;
_0x37cdf0=_0x37cdf0['parentNode'])if(0xb>_0x37cdf0['nodeType']&&(_0x1e4f2f?-0x1<_0x1e4f2f['index'](_0x37cdf0):0x1===_0x37cdf0['nodeType']&&_0x5bf007['find']['matchesSelector'](_0x37cdf0,_0x1ec796))){
_0x805af5['push'](_0x37cdf0);
break;

}
}return this['pushStack'](0x1<_0x805af5['length']?_0x5bf007['uniqueSort'](_0x805af5):_0x805af5);

},'index':function(_0x16dacc){
return _0x16dacc?'string'==typeof _0x16dacc?_0x880ab0['call'](_0x5bf007(_0x16dacc),this[0x0]):_0x880ab0['call'](this,_0x16dacc['jquery']?_0x16dacc[0x0]:_0x16dacc):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x147c9b,_0x192114){
return this['pushStack'](_0x5bf007['uniqueSort'](_0x5bf007['merge'](this['get'](),_0x5bf007(_0x147c9b,_0x192114))));

},'addBack':function(_0x3f2fee){
return this['add'](null==_0x3f2fee?this['prevObject']:this['prevObject']['filter'](_0x3f2fee));

}
}),_0x5bf007['each']({
'parent':function(_0x2028d5){
return(_0x2028d5=_0x2028d5['parentNode'])&&0xb!==_0x2028d5['nodeType']?_0x2028d5:null;

},'parents':function(_0x17a298){
return _0x399761(_0x17a298,'parentNode');

},'parentsUntil':function(_0x3fe35f,_0x2543c6,_0x2e34cb){
return _0x399761(_0x3fe35f,'parentNode',_0x2e34cb);

},'next':function(_0x596199){
return _0x456870(_0x596199,'nextSibling');

},'prev':function(_0x5b1ab6){
return _0x456870(_0x5b1ab6,'previousSibling');

},'nextAll':function(_0x2a81bb){
return _0x399761(_0x2a81bb,'nextSibling');

},'prevAll':function(_0x258f4b){
return _0x399761(_0x258f4b,'previousSibling');

},'nextUntil':function(_0x376b4f,_0x16c210,_0x45c85a){
return _0x399761(_0x376b4f,'nextSibling',_0x45c85a);

},'prevUntil':function(_0x4bbaae,_0x12b85c,_0x135302){
return _0x399761(_0x4bbaae,'previousSibling',_0x135302);

},'siblings':function(_0xc77267){
return _0x312a84((_0xc77267['parentNode']||{

})['firstChild'],_0xc77267);

},'children':function(_0x4a18d0){
return _0x312a84(_0x4a18d0['firstChild']);

},'contents':function(_0x502569){
return _0x114d57(_0x502569,'iframe')?_0x502569['contentDocument']:(_0x114d57(_0x502569,'template')&&(_0x502569=_0x502569['content']||_0x502569),_0x5bf007['merge']([],_0x502569['childNodes']));

}
},function(_0x5b1a73,_0x4d13b4){
_0x5bf007['fn'][_0x5b1a73]=function(_0x4b912e,_0x469290){
var _0x5ba6e1=_0x5bf007['map'](this,_0x4d13b4,_0x4b912e);
return'Until'!==_0x5b1a73['slice'](-0x5)&&(_0x469290=_0x4b912e),_0x469290&&'string'==typeof _0x469290&&(_0x5ba6e1=_0x5bf007['filter'](_0x469290,_0x5ba6e1)),0x1<this['length']&&(_0x4385b4[_0x5b1a73]||_0x5bf007['uniqueSort'](_0x5ba6e1),_0x2e8a36['test'](_0x5b1a73)&&_0x5ba6e1['reverse']()),this['pushStack'](_0x5ba6e1);

};

});
var _0x19c8f4=/[^\x20\t\r\n\f]+/g;
_0x5bf007['Callbacks']=function(_0x17c61a){
var _0x51a225;
if('string'==typeof _0x17c61a){
var _0x37bd5c={

};
_0x51a225=(_0x5bf007['each'](_0x17c61a['match'](_0x19c8f4)||[],function(_0x26f4a9,_0x27294c){
_0x37bd5c[_0x27294c]=!0x0;

}),_0x37bd5c);

}else _0x51a225=_0x5bf007['extend']({

},_0x17c61a);
_0x17c61a=_0x51a225;
var _0x44b810,_0x5b7dfc,_0x2363ff,_0x22c2cc,_0x5eed6c=[],_0x1c9691=[],_0x34316c=-0x1,_0x541d7c=function(){
_0x22c2cc=_0x22c2cc||_0x17c61a['once'];
for(_0x2363ff=_0x44b810=!0x0;
_0x1c9691['length'];
_0x34316c=-0x1)for(_0x5b7dfc=_0x1c9691['shift']();
++_0x34316c<_0x5eed6c['length'];
)!0x1===_0x5eed6c[_0x34316c]['apply'](_0x5b7dfc[0x0],_0x5b7dfc[0x1])&&_0x17c61a['stopOnFalse']&&(_0x34316c=_0x5eed6c['length'],_0x5b7dfc=!0x1);
_0x17c61a['memory']||(_0x5b7dfc=!0x1),_0x44b810=!0x1,_0x22c2cc&&(_0x5eed6c=_0x5b7dfc?[]:'');

},_0x4d33dc={
'add':function(){
return _0x5eed6c&&(_0x5b7dfc&&!_0x44b810&&(_0x34316c=_0x5eed6c['length']-0x1,_0x1c9691['push'](_0x5b7dfc)),function _0x3ce9ea(_0x12c189){
_0x5bf007['each'](_0x12c189,function(_0x114f3a,_0x1b37f9){
_0x5bf007['isFunction'](_0x1b37f9)?_0x17c61a['unique']&&_0x4d33dc['has'](_0x1b37f9)||_0x5eed6c['push'](_0x1b37f9):_0x1b37f9&&_0x1b37f9['length']&&'string'!==_0x5bf007['type'](_0x1b37f9)&&_0x3ce9ea(_0x1b37f9);

});

}(arguments),_0x5b7dfc&&!_0x44b810&&_0x541d7c()),this;

},'remove':function(){
return _0x5bf007['each'](arguments,function(_0x2fcd20,_0x1144f1){
for(var _0x310dfd;
-0x1<(_0x310dfd=_0x5bf007['inArray'](_0x1144f1,_0x5eed6c,_0x310dfd));
)_0x5eed6c['splice'](_0x310dfd,0x1),_0x310dfd<=_0x34316c&&_0x34316c--;

}),this;

},'has':function(_0x59f4b3){
return _0x59f4b3?-0x1<_0x5bf007['inArray'](_0x59f4b3,_0x5eed6c):0x0<_0x5eed6c['length'];

},'empty':function(){
return _0x5eed6c&&(_0x5eed6c=[]),this;

},'disable':function(){
return _0x22c2cc=_0x1c9691=[],_0x5eed6c=_0x5b7dfc='',this;

},'disabled':function(){
return!_0x5eed6c;

},'lock':function(){
return _0x22c2cc=_0x1c9691=[],_0x5b7dfc||_0x44b810||(_0x5eed6c=_0x5b7dfc=''),this;

},'locked':function(){
return!!_0x22c2cc;

},'fireWith':function(_0x5b9c25,_0x26aea6){
return _0x22c2cc||(_0x26aea6=_0x26aea6||[],_0x26aea6=[_0x5b9c25,_0x26aea6['slice']?_0x26aea6['slice']():_0x26aea6],_0x1c9691['push'](_0x26aea6),_0x44b810||_0x541d7c()),this;

},'fire':function(){
return _0x4d33dc['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x2363ff;

}
};
return _0x4d33dc;

},_0x5bf007['extend']({
'Deferred':function(_0x41b9fa){
var _0x5c4c4f=[['notify','progress',_0x5bf007['Callbacks']('memory'),_0x5bf007['Callbacks']('memory'),0x2],['resolve','done',_0x5bf007['Callbacks']('once\x20memory'),_0x5bf007['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x5bf007['Callbacks']('once\x20memory'),_0x5bf007['Callbacks']('once\x20memory'),0x1,'rejected']],_0x32f583='pending',_0x5545ae={
'state':function(){
return _0x32f583;

},'always':function(){
return _0x358d30['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x384852){
return _0x5545ae['then'](null,_0x384852);

},'pipe':function(){
var _0x5509ad=arguments;
return _0x5bf007['Deferred'](function(_0x564f7b){
_0x5bf007['each'](_0x5c4c4f,function(_0x56f4cb,_0x5b6ecc){
var _0x3614ad=_0x5bf007['isFunction'](_0x5509ad[_0x5b6ecc[0x4]])&&_0x5509ad[_0x5b6ecc[0x4]];
_0x358d30[_0x5b6ecc[0x1]](function(){
var _0xf11f09=_0x3614ad&&_0x3614ad['apply'](this,arguments);
_0xf11f09&&_0x5bf007['isFunction'](_0xf11f09['promise'])?_0xf11f09['promise']()['progress'](_0x564f7b['notify'])['done'](_0x564f7b['resolve'])['fail'](_0x564f7b['reject']):_0x564f7b[_0x5b6ecc[0x0]+'With'](this,_0x3614ad?[_0xf11f09]:arguments);

});

}),_0x5509ad=null;

})['promise']();

},'then':function(_0x410e1d,_0xce5da2,_0x391fc7){
function _0x1b0e64(_0x4e07ec,_0x1aae8b,_0x4dd5fd,_0x20cfc0){
return function(){
var _0x2806a9=this,_0x568690=arguments,_0x5d110c=function(){
var _0x31d7e7,_0x2169bf;
if(!(_0x4e07ec<_0x4a63be)){
if(_0x31d7e7=_0x4dd5fd['apply'](_0x2806a9,_0x568690),_0x31d7e7===_0x1aae8b['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x2169bf=_0x31d7e7&&('object'==typeof _0x31d7e7||'function'==typeof _0x31d7e7)&&_0x31d7e7['then'],_0x5bf007['isFunction'](_0x2169bf)?_0x20cfc0?_0x2169bf['call'](_0x31d7e7,_0x1b0e64(_0x4a63be,_0x1aae8b,_0x4303eb,_0x20cfc0),_0x1b0e64(_0x4a63be,_0x1aae8b,_0x4c70d9,_0x20cfc0)):(_0x4a63be++,_0x2169bf['call'](_0x31d7e7,_0x1b0e64(_0x4a63be,_0x1aae8b,_0x4303eb,_0x20cfc0),_0x1b0e64(_0x4a63be,_0x1aae8b,_0x4c70d9,_0x20cfc0),_0x1b0e64(_0x4a63be,_0x1aae8b,_0x4303eb,_0x1aae8b['notifyWith']))):(_0x4dd5fd!==_0x4303eb&&(_0x2806a9=void 0x0,_0x568690=[_0x31d7e7]),(_0x20cfc0||_0x1aae8b['resolveWith'])(_0x2806a9,_0x568690));

}
},_0x3d5989=_0x20cfc0?_0x5d110c:function(){
try{
_0x5d110c();

}catch(_0x318e7d){
_0x5bf007['Deferred']['exceptionHook']&&_0x5bf007['Deferred']['exceptionHook'](_0x318e7d,_0x3d5989['stackTrace']),_0x4e07ec+0x1>=_0x4a63be&&(_0x4dd5fd!==_0x4c70d9&&(_0x2806a9=void 0x0,_0x568690=[_0x318e7d]),_0x1aae8b['rejectWith'](_0x2806a9,_0x568690));

}
};
_0x4e07ec?_0x3d5989():(_0x5bf007['Deferred']['getStackHook']&&(_0x3d5989['stackTrace']=_0x5bf007['Deferred']['getStackHook']()),_0x403541['setTimeout'](_0x3d5989));

};

}var _0x4a63be=0x0;
return _0x5bf007['Deferred'](function(_0x22fdcc){
_0x5c4c4f[0x0][0x3]['add'](_0x1b0e64(0x0,_0x22fdcc,_0x5bf007['isFunction'](_0x391fc7)?_0x391fc7:_0x4303eb,_0x22fdcc['notifyWith'])),_0x5c4c4f[0x1][0x3]['add'](_0x1b0e64(0x0,_0x22fdcc,_0x5bf007['isFunction'](_0x410e1d)?_0x410e1d:_0x4303eb)),_0x5c4c4f[0x2][0x3]['add'](_0x1b0e64(0x0,_0x22fdcc,_0x5bf007['isFunction'](_0xce5da2)?_0xce5da2:_0x4c70d9));

})['promise']();

},'promise':function(_0x22db52){
return null!=_0x22db52?_0x5bf007['extend'](_0x22db52,_0x5545ae):_0x5545ae;

}
},_0x358d30={

};
return _0x5bf007['each'](_0x5c4c4f,function(_0x49eda4,_0x14204d){
var _0x2137ab=_0x14204d[0x2],_0x515172=_0x14204d[0x5];
_0x5545ae[_0x14204d[0x1]]=_0x2137ab['add'],_0x515172&&_0x2137ab['add'](function(){
_0x32f583=_0x515172;

},_0x5c4c4f[0x3-_0x49eda4][0x2]['disable'],_0x5c4c4f[0x0][0x2]['lock']),_0x2137ab['add'](_0x14204d[0x3]['fire']),_0x358d30[_0x14204d[0x0]]=function(){
return _0x358d30[_0x14204d[0x0]+'With'](this===_0x358d30?void 0x0:this,arguments),this;

},_0x358d30[_0x14204d[0x0]+'With']=_0x2137ab['fireWith'];

}),_0x5545ae['promise'](_0x358d30),_0x41b9fa&&_0x41b9fa['call'](_0x358d30,_0x358d30),_0x358d30;

},'when':function(_0x1e83d8){
var _0x1bb1fd=arguments['length'],_0x3da687=_0x1bb1fd,_0x4c74bd=Array(_0x3da687),_0x4ae0a7=_0x525785['call'](arguments),_0x4a4923=_0x5bf007['Deferred'](),_0x5e51de=function(_0x3b8eba){
return function(_0x247471){
_0x4c74bd[_0x3b8eba]=this,_0x4ae0a7[_0x3b8eba]=0x1<arguments['length']?_0x525785['call'](arguments):_0x247471,--_0x1bb1fd||_0x4a4923['resolveWith'](_0x4c74bd,_0x4ae0a7);

};

};
if(0x1>=_0x1bb1fd&&(_0x48fffc(_0x1e83d8,_0x4a4923['done'](_0x5e51de(_0x3da687))['resolve'],_0x4a4923['reject'],!_0x1bb1fd),'pending'===_0x4a4923['state']()||_0x5bf007['isFunction'](_0x4ae0a7[_0x3da687]&&_0x4ae0a7[_0x3da687]['then'])))return _0x4a4923['then']();
for(;
_0x3da687--;
)_0x48fffc(_0x4ae0a7[_0x3da687],_0x5e51de(_0x3da687),_0x4a4923['reject']);
return _0x4a4923['promise']();

}
});
var _0xe3bc52=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x5bf007['Deferred']['exceptionHook']=function(_0x2181a3,_0x5ce276){
_0x403541['console']&&_0x403541['console']['warn']&&_0x2181a3&&_0xe3bc52['test'](_0x2181a3['name'])&&_0x403541['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x2181a3['message'],_0x2181a3['stack'],_0x5ce276);

},_0x5bf007['readyException']=function(_0x402c65){
_0x403541['setTimeout'](function(){
throw _0x402c65;

});

};
var _0x1cbe2c=_0x5bf007['Deferred']();
_0x5bf007['fn']['ready']=function(_0x186829){
return _0x1cbe2c['then'](_0x186829)['catch'](function(_0x552bbf){
_0x5bf007['readyException'](_0x552bbf);

}),this;

},_0x5bf007['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x25776a){
(!0x0===_0x25776a?--_0x5bf007['readyWait']:_0x5bf007['isReady'])||(_0x5bf007['isReady']=!0x0,!0x0!==_0x25776a&&0x0<--_0x5bf007['readyWait']||_0x1cbe2c['resolveWith'](_0x57a940,[_0x5bf007]));

}
}),_0x5bf007['ready']['then']=_0x1cbe2c['then'],'complete'===_0x57a940['readyState']||'loading'!==_0x57a940['readyState']&&!_0x57a940['documentElement']['doScroll']?_0x403541['setTimeout'](_0x5bf007['ready']):(_0x57a940['addEventListener']('DOMContentLoaded',_0x594f5a),_0x403541['addEventListener']('load',_0x594f5a));
var _0xa6f709=function(_0x1bf634,_0x2c320a,_0x569405,_0x155edd,_0x3a6c92,_0x26fc58,_0x84019b){
var _0x5b2651=0x0,_0x19310e=_0x1bf634['length'],_0x38e6d9=null==_0x569405;
if('object'===_0x5bf007['type'](_0x569405)){
for(_0x5b2651 in(_0x3a6c92=!0x0,_0x569405))_0xa6f709(_0x1bf634,_0x2c320a,_0x5b2651,_0x569405[_0x5b2651],!0x0,_0x26fc58,_0x84019b);

}else{
if(void 0x0!==_0x155edd&&(_0x3a6c92=!0x0,_0x5bf007['isFunction'](_0x155edd)||(_0x84019b=!0x0),_0x38e6d9&&(_0x84019b?(_0x2c320a['call'](_0x1bf634,_0x155edd),_0x2c320a=null):(_0x38e6d9=_0x2c320a,_0x2c320a=function(_0x1d1aa0,_0x3210da,_0x4686eb){
return _0x38e6d9['call'](_0x5bf007(_0x1d1aa0),_0x4686eb);

})),_0x2c320a)){
for(;
_0x5b2651<_0x19310e;
_0x5b2651++)_0x2c320a(_0x1bf634[_0x5b2651],_0x569405,_0x84019b?_0x155edd:_0x155edd['call'](_0x1bf634[_0x5b2651],_0x5b2651,_0x2c320a(_0x1bf634[_0x5b2651],_0x569405)));

}
}return _0x3a6c92?_0x1bf634:_0x38e6d9?_0x2c320a['call'](_0x1bf634):_0x19310e?_0x2c320a(_0x1bf634[0x0],_0x569405):_0x26fc58;

},_0x41e18a=function(_0x485a9d){
return 0x1===_0x485a9d['nodeType']||0x9===_0x485a9d['nodeType']||!+_0x485a9d['nodeType'];

};
_0x2ea8f4['uid']=0x1,_0x2ea8f4['prototype']={
'cache':function(_0x43bbc5){
var _0x3ba076=_0x43bbc5[this['expando']];
return _0x3ba076||(_0x3ba076={

},_0x41e18a(_0x43bbc5)&&(_0x43bbc5['nodeType']?_0x43bbc5[this['expando']]=_0x3ba076:Object['defineProperty'](_0x43bbc5,this['expando'],{
'value':_0x3ba076,'configurable':!0x0
}))),_0x3ba076;

},'set':function(_0xfd4939,_0x51b3eb,_0x470912){
var _0x3d2bef;
_0xfd4939=this['cache'](_0xfd4939);
if('string'==typeof _0x51b3eb)_0xfd4939[_0x5bf007['camelCase'](_0x51b3eb)]=_0x470912;
else{
for(_0x3d2bef in _0x51b3eb)_0xfd4939[_0x5bf007['camelCase'](_0x3d2bef)]=_0x51b3eb[_0x3d2bef];

}return _0xfd4939;

},'get':function(_0x38ff14,_0x490b00){
return void 0x0===_0x490b00?this['cache'](_0x38ff14):_0x38ff14[this['expando']]&&_0x38ff14[this['expando']][_0x5bf007['camelCase'](_0x490b00)];

},'access':function(_0x561fc6,_0x4044ce,_0x13e45d){
return void 0x0===_0x4044ce||_0x4044ce&&'string'==typeof _0x4044ce&&void 0x0===_0x13e45d?this['get'](_0x561fc6,_0x4044ce):(this['set'](_0x561fc6,_0x4044ce,_0x13e45d),void 0x0!==_0x13e45d?_0x13e45d:_0x4044ce);

},'remove':function(_0x597484,_0x5ca132){
var _0x1796b6,_0x248d3c=_0x597484[this['expando']];
if(void 0x0!==_0x248d3c){
if(void 0x0!==_0x5ca132){
Array['isArray'](_0x5ca132)?_0x5ca132=_0x5ca132['map'](_0x5bf007['camelCase']):(_0x5ca132=_0x5bf007['camelCase'](_0x5ca132),_0x5ca132=_0x5ca132 in _0x248d3c?[_0x5ca132]:_0x5ca132['match'](_0x19c8f4)||[]);
for(_0x1796b6=_0x5ca132['length'];
_0x1796b6--;
)delete _0x248d3c[_0x5ca132[_0x1796b6]];

}(void 0x0===_0x5ca132||_0x5bf007['isEmptyObject'](_0x248d3c))&&(_0x597484['nodeType']?_0x597484[this['expando']]=void 0x0:delete _0x597484[this['expando']]);

}
},'hasData':function(_0x3196b4){
return _0x3196b4=_0x3196b4[this['expando']],void 0x0!==_0x3196b4&&!_0x5bf007['isEmptyObject'](_0x3196b4);

}
};
var _0x1357a8=new _0x2ea8f4(),_0x5500dc=new _0x2ea8f4(),_0x25ec94=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x26f692=/[A-Z]/g;
_0x5bf007['extend']({
'hasData':function(_0x530d84){
return _0x5500dc['hasData'](_0x530d84)||_0x1357a8['hasData'](_0x530d84);

},'data':function(_0x2a9add,_0x36d45f,_0x18df1a){
return _0x5500dc['access'](_0x2a9add,_0x36d45f,_0x18df1a);

},'removeData':function(_0x1f68bb,_0x47ac78){
_0x5500dc['remove'](_0x1f68bb,_0x47ac78);

},'_data':function(_0x50b589,_0x45bc4f,_0x487be6){
return _0x1357a8['access'](_0x50b589,_0x45bc4f,_0x487be6);

},'_removeData':function(_0x1359d1,_0x56226c){
_0x1357a8['remove'](_0x1359d1,_0x56226c);

}
}),_0x5bf007['fn']['extend']({
'data':function(_0x7f632d,_0x57c0ae){
var _0x547cf8,_0x2d831b,_0x50d632,_0x261c4f=this[0x0],_0x2ebe45=_0x261c4f&&_0x261c4f['attributes'];
if(void 0x0===_0x7f632d){
if(this['length']&&(_0x50d632=_0x5500dc['get'](_0x261c4f),0x1===_0x261c4f['nodeType']&&!_0x1357a8['get'](_0x261c4f,'hasDataAttrs'))){
for(_0x547cf8=_0x2ebe45['length'];
_0x547cf8--;
)_0x2ebe45[_0x547cf8]&&(_0x2d831b=_0x2ebe45[_0x547cf8]['name'],0x0===_0x2d831b['indexOf']('data-')&&(_0x2d831b=_0x5bf007['camelCase'](_0x2d831b['slice'](0x5)),_0xe98a6c(_0x261c4f,_0x2d831b,_0x50d632[_0x2d831b])));
_0x1357a8['set'](_0x261c4f,'hasDataAttrs',!0x0);

}return _0x50d632;

}return'object'==typeof _0x7f632d?this['each'](function(){
_0x5500dc['set'](this,_0x7f632d);

}):_0xa6f709(this,function(_0x5a81e3){
var _0x589269;
if(_0x261c4f&&void 0x0===_0x5a81e3){
if((_0x589269=_0x5500dc['get'](_0x261c4f,_0x7f632d),void 0x0!==_0x589269)||(_0x589269=_0xe98a6c(_0x261c4f,_0x7f632d),void 0x0!==_0x589269))return _0x589269;

}else this['each'](function(){
_0x5500dc['set'](this,_0x7f632d,_0x5a81e3);

});

},null,_0x57c0ae,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0xff9910){
return this['each'](function(){
_0x5500dc['remove'](this,_0xff9910);

});

}
}),_0x5bf007['extend']({
'queue':function(_0x293dca,_0x2727c2,_0x1acb06){
var _0x37e89f;
if(_0x293dca)return _0x2727c2=(_0x2727c2||'fx')+'queue',_0x37e89f=_0x1357a8['get'](_0x293dca,_0x2727c2),_0x1acb06&&(!_0x37e89f||Array['isArray'](_0x1acb06)?_0x37e89f=_0x1357a8['access'](_0x293dca,_0x2727c2,_0x5bf007['makeArray'](_0x1acb06)):_0x37e89f['push'](_0x1acb06)),_0x37e89f||[];

},'dequeue':function(_0x3d1a7f,_0x3f6479){
_0x3f6479=_0x3f6479||'fx';
var _0x42cddc=_0x5bf007['queue'](_0x3d1a7f,_0x3f6479),_0x6324ff=_0x42cddc['length'],_0x2c0225=_0x42cddc['shift'](),_0x24df98=_0x5bf007['_queueHooks'](_0x3d1a7f,_0x3f6479),_0x2a132b=function(){
_0x5bf007['dequeue'](_0x3d1a7f,_0x3f6479);

};
'inprogress'===_0x2c0225&&(_0x2c0225=_0x42cddc['shift'](),_0x6324ff--),_0x2c0225&&('fx'===_0x3f6479&&_0x42cddc['unshift']('inprogress'),delete _0x24df98['stop'],_0x2c0225['call'](_0x3d1a7f,_0x2a132b,_0x24df98)),!_0x6324ff&&_0x24df98&&_0x24df98['empty']['fire']();

},'_queueHooks':function(_0x243811,_0x58e91f){
var _0xfab9a0=_0x58e91f+'queueHooks';
return _0x1357a8['get'](_0x243811,_0xfab9a0)||_0x1357a8['access'](_0x243811,_0xfab9a0,{
'empty':_0x5bf007['Callbacks']('once\x20memory')['add'](function(){
_0x1357a8['remove'](_0x243811,[_0x58e91f+'queue',_0xfab9a0]);

})
});

}
}),_0x5bf007['fn']['extend']({
'queue':function(_0x2cbe51,_0xaf833d){
var _0x561ceb=0x2;
return'string'!=typeof _0x2cbe51&&(_0xaf833d=_0x2cbe51,_0x2cbe51='fx',_0x561ceb--),arguments['length']<_0x561ceb?_0x5bf007['queue'](this[0x0],_0x2cbe51):void 0x0===_0xaf833d?this:this['each'](function(){
var _0x15e44a=_0x5bf007['queue'](this,_0x2cbe51,_0xaf833d);
_0x5bf007['_queueHooks'](this,_0x2cbe51),'fx'===_0x2cbe51&&'inprogress'!==_0x15e44a[0x0]&&_0x5bf007['dequeue'](this,_0x2cbe51);

});

},'dequeue':function(_0x5ad37d){
return this['each'](function(){
_0x5bf007['dequeue'](this,_0x5ad37d);

});

},'clearQueue':function(_0x5834d0){
return this['queue'](_0x5834d0||'fx',[]);

},'promise':function(_0x572f01,_0x5f21fd){
var _0x300366,_0x2686ed=0x1,_0x27666b=_0x5bf007['Deferred'](),_0x486bb7=this,_0x3365a0=this['length'],_0x327aba=function(){
--_0x2686ed||_0x27666b['resolveWith'](_0x486bb7,[_0x486bb7]);

};
'string'!=typeof _0x572f01&&(_0x5f21fd=_0x572f01,_0x572f01=void 0x0);
for(_0x572f01=_0x572f01||'fx';
_0x3365a0--;
)(_0x300366=_0x1357a8['get'](_0x486bb7[_0x3365a0],_0x572f01+'queueHooks'))&&_0x300366['empty']&&(_0x2686ed++,_0x300366['empty']['add'](_0x327aba));
return _0x327aba(),_0x27666b['promise'](_0x5f21fd);

}
});
var _0x29da58=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x379dcd=RegExp('^(?:([+-])=|)('+_0x29da58+')([a-z%]*)$','i'),_0x2742fc=['Top','Right','Bottom','Left'],_0x500539=function(_0xcb5817,_0x1cc21c){
return _0xcb5817=_0x1cc21c||_0xcb5817,'none'===_0xcb5817['style']['display']||''===_0xcb5817['style']['display']&&_0x5bf007['contains'](_0xcb5817['ownerDocument'],_0xcb5817)&&'none'===_0x5bf007['css'](_0xcb5817,'display');

},_0x2313ad=function(_0x1be3e1,_0x39f6fd,_0xe2f990,_0x6a8f72){
var _0x21e097,_0x321788={

};
for(_0x21e097 in _0x39f6fd)_0x321788[_0x21e097]=_0x1be3e1['style'][_0x21e097],_0x1be3e1['style'][_0x21e097]=_0x39f6fd[_0x21e097];
_0xe2f990=_0xe2f990['apply'](_0x1be3e1,_0x6a8f72||[]);
for(_0x21e097 in _0x39f6fd)_0x1be3e1['style'][_0x21e097]=_0x321788[_0x21e097];
return _0xe2f990;

},_0x24aed3={

};
_0x5bf007['fn']['extend']({
'show':function(){
return _0x4dee9c(this,!0x0);

},'hide':function(){
return _0x4dee9c(this);

},'toggle':function(_0x3e9bc0){
return'boolean'==typeof _0x3e9bc0?_0x3e9bc0?this['show']():this['hide']():this['each'](function(){
_0x500539(this)?_0x5bf007(this)['show']():_0x5bf007(this)['hide']();

});

}
});
var _0x31c090=/^(?:checkbox|radio)$/i,_0x2a2167=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x1a3af6=/^$|\/(?:java|ecma)script/i,_0x550119={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x550119['optgroup']=_0x550119['option'],_0x550119['tbody']=_0x550119['tfoot']=_0x550119['colgroup']=_0x550119['caption']=_0x550119['thead'],_0x550119['th']=_0x550119['td'];
var _0x4bd55a=/<|&#?\w+;
/,_0x158731=_0x57a940['createDocumentFragment']()['appendChild'](_0x57a940['createElement']('div')),_0xe71166=_0x57a940['createElement']('input');
_0xe71166['setAttribute']('type','radio'),_0xe71166['setAttribute']('checked','checked'),_0xe71166['setAttribute']('name','t'),_0x158731['appendChild'](_0xe71166),_0x28c1cc['checkClone']=_0x158731['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x158731['innerHTML']='<textarea>x</textarea>',_0x28c1cc['noCloneChecked']=!!_0x158731['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x1ec981=_0x57a940['documentElement'],_0x58e1e4=/^key/,_0x550589=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x2730ec=/^([^.]*)(?:\.(.+)|)/;
_0x5bf007['event']={
'global':{

},'add':function(_0x96127b,_0x5d4188,_0x122a9f,_0x20dd36,_0x59eb83){
var _0x1ed2cc,_0x919353,_0x578111,_0x210018,_0x4c16f5,_0x3a5f62,_0x13c46f,_0x399aa9,_0x4be40c,_0x95d0ad;
if(_0x4c16f5=_0x1357a8['get'](_0x96127b)){
_0x122a9f['handler']&&(_0x1ed2cc=_0x122a9f,_0x122a9f=_0x1ed2cc['handler'],_0x59eb83=_0x1ed2cc['selector']),_0x59eb83&&_0x5bf007['find']['matchesSelector'](_0x1ec981,_0x59eb83),_0x122a9f['guid']||(_0x122a9f['guid']=_0x5bf007['guid']++),(_0x210018=_0x4c16f5['events'])||(_0x210018=_0x4c16f5['events']={

}),(_0x919353=_0x4c16f5['handle'])||(_0x919353=_0x4c16f5['handle']=function(_0x4a81f5){
return'undefined'!=typeof _0x5bf007&&_0x5bf007['event']['triggered']!==_0x4a81f5['type']?_0x5bf007['event']['dispatch']['apply'](_0x96127b,arguments):void 0x0;

}),_0x5d4188=(_0x5d4188||'')['match'](_0x19c8f4)||[''];
for(_0x4c16f5=_0x5d4188['length'];
_0x4c16f5--;
)_0x578111=_0x2730ec['exec'](_0x5d4188[_0x4c16f5])||[],_0x4be40c=_0x95d0ad=_0x578111[0x1],_0x578111=(_0x578111[0x2]||'')['split']('.')['sort'](),_0x4be40c&&(_0x13c46f=_0x5bf007['event']['special'][_0x4be40c]||{

},_0x4be40c=(_0x59eb83?_0x13c46f['delegateType']:_0x13c46f['bindType'])||_0x4be40c,_0x13c46f=_0x5bf007['event']['special'][_0x4be40c]||{

},_0x3a5f62=_0x5bf007['extend']({
'type':_0x4be40c,'origType':_0x95d0ad,'data':_0x20dd36,'handler':_0x122a9f,'guid':_0x122a9f['guid'],'selector':_0x59eb83,'needsContext':_0x59eb83&&_0x5bf007['expr']['match']['needsContext']['test'](_0x59eb83),'namespace':_0x578111['join']('.')
},_0x1ed2cc),(_0x399aa9=_0x210018[_0x4be40c])||(_0x399aa9=_0x210018[_0x4be40c]=[],_0x399aa9['delegateCount']=0x0,_0x13c46f['setup']&&!0x1!==_0x13c46f['setup']['call'](_0x96127b,_0x20dd36,_0x578111,_0x919353)||_0x96127b['addEventListener']&&_0x96127b['addEventListener'](_0x4be40c,_0x919353)),_0x13c46f['add']&&(_0x13c46f['add']['call'](_0x96127b,_0x3a5f62),_0x3a5f62['handler']['guid']||(_0x3a5f62['handler']['guid']=_0x122a9f['guid'])),_0x59eb83?_0x399aa9['splice'](_0x399aa9['delegateCount']++,0x0,_0x3a5f62):_0x399aa9['push'](_0x3a5f62),_0x5bf007['event']['global'][_0x4be40c]=!0x0);

}
},'remove':function(_0x347895,_0x1567e3,_0x24877b,_0x38264f,_0x5ac579){
var _0x594ca8,_0x368b2c,_0x5334b7,_0x2d54b9,_0x217725,_0x5d06d2,_0x1f5252,_0xc10e21,_0x425527,_0x20698c,_0xfc0bd1,_0x275848=_0x1357a8['hasData'](_0x347895)&&_0x1357a8['get'](_0x347895);
if(_0x275848&&(_0x2d54b9=_0x275848['events'])){
_0x1567e3=(_0x1567e3||'')['match'](_0x19c8f4)||[''];
for(_0x217725=_0x1567e3['length'];
_0x217725--;
)if(_0x5334b7=_0x2730ec['exec'](_0x1567e3[_0x217725])||[],_0x425527=_0xfc0bd1=_0x5334b7[0x1],_0x20698c=(_0x5334b7[0x2]||'')['split']('.')['sort'](),_0x425527){
_0x1f5252=_0x5bf007['event']['special'][_0x425527]||{

},_0x425527=(_0x38264f?_0x1f5252['delegateType']:_0x1f5252['bindType'])||_0x425527,_0xc10e21=_0x2d54b9[_0x425527]||[],_0x5334b7=_0x5334b7[0x2]&&RegExp('(^|\x5c.)'+_0x20698c['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x368b2c=_0x594ca8=_0xc10e21['length'];
_0x594ca8--;
)_0x5d06d2=_0xc10e21[_0x594ca8],!_0x5ac579&&_0xfc0bd1!==_0x5d06d2['origType']||_0x24877b&&_0x24877b['guid']!==_0x5d06d2['guid']||_0x5334b7&&!_0x5334b7['test'](_0x5d06d2['namespace'])||_0x38264f&&_0x38264f!==_0x5d06d2['selector']&&('**'!==_0x38264f||!_0x5d06d2['selector'])||(_0xc10e21['splice'](_0x594ca8,0x1),_0x5d06d2['selector']&&_0xc10e21['delegateCount']--,_0x1f5252['remove']&&_0x1f5252['remove']['call'](_0x347895,_0x5d06d2));
_0x368b2c&&!_0xc10e21['length']&&(_0x1f5252['teardown']&&!0x1!==_0x1f5252['teardown']['call'](_0x347895,_0x20698c,_0x275848['handle'])||_0x5bf007['removeEvent'](_0x347895,_0x425527,_0x275848['handle']),delete _0x2d54b9[_0x425527]);

}else{
for(_0x425527 in _0x2d54b9)_0x5bf007['event']['remove'](_0x347895,_0x425527+_0x1567e3[_0x217725],_0x24877b,_0x38264f,!0x0);

}_0x5bf007['isEmptyObject'](_0x2d54b9)&&_0x1357a8['remove'](_0x347895,'handle\x20events');

}
},'dispatch':function(_0x45175f){
var _0x3cd225=_0x5bf007['event']['fix'](_0x45175f),_0x18bb7d,_0x42d311,_0x4cb2a5,_0x588fd9,_0x308ce7,_0x2fa7b8,_0x10831c=Array(arguments['length']);
_0x42d311=(_0x1357a8['get'](this,'events')||{

})[_0x3cd225['type']]||[];
var _0x5e1ad3=_0x5bf007['event']['special'][_0x3cd225['type']]||{

};
_0x10831c[0x0]=_0x3cd225;
for(_0x18bb7d=0x1;
_0x18bb7d<arguments['length'];
_0x18bb7d++)_0x10831c[_0x18bb7d]=arguments[_0x18bb7d];
if(_0x3cd225['delegateTarget']=this,!_0x5e1ad3['preDispatch']||!0x1!==_0x5e1ad3['preDispatch']['call'](this,_0x3cd225)){
_0x2fa7b8=_0x5bf007['event']['handlers']['call'](this,_0x3cd225,_0x42d311);
for(_0x18bb7d=0x0;
(_0x588fd9=_0x2fa7b8[_0x18bb7d++])&&!_0x3cd225['isPropagationStopped']();
){
_0x3cd225['currentTarget']=_0x588fd9['elem'];
for(_0x42d311=0x0;
(_0x308ce7=_0x588fd9['handlers'][_0x42d311++])&&!_0x3cd225['isImmediatePropagationStopped']();
)_0x3cd225['rnamespace']&&!_0x3cd225['rnamespace']['test'](_0x308ce7['namespace'])||(_0x3cd225['handleObj']=_0x308ce7,_0x3cd225['data']=_0x308ce7['data'],_0x4cb2a5=((_0x5bf007['event']['special'][_0x308ce7['origType']]||{

})['handle']||_0x308ce7['handler'])['apply'](_0x588fd9['elem'],_0x10831c),void 0x0!==_0x4cb2a5&&!0x1===(_0x3cd225['result']=_0x4cb2a5)&&(_0x3cd225['preventDefault'](),_0x3cd225['stopPropagation']()));

}return _0x5e1ad3['postDispatch']&&_0x5e1ad3['postDispatch']['call'](this,_0x3cd225),_0x3cd225['result'];

}
},'handlers':function(_0x2b0644,_0x332aae){
var _0x2107ef,_0x1732b7,_0x3cb173,_0x521739,_0x5cfedf,_0x26d3d1=[],_0x59c88e=_0x332aae['delegateCount'],_0x1b8ff7=_0x2b0644['target'];
if(_0x59c88e&&_0x1b8ff7['nodeType']&&!('click'===_0x2b0644['type']&&0x1<=_0x2b0644['button'])){
for(;
_0x1b8ff7!==this;
_0x1b8ff7=_0x1b8ff7['parentNode']||this)if(0x1===_0x1b8ff7['nodeType']&&('click'!==_0x2b0644['type']||!0x0!==_0x1b8ff7['disabled'])){
_0x521739=[],_0x5cfedf={

};
for(_0x2107ef=0x0;
_0x2107ef<_0x59c88e;
_0x2107ef++)_0x1732b7=_0x332aae[_0x2107ef],_0x3cb173=_0x1732b7['selector']+'\x20',void 0x0===_0x5cfedf[_0x3cb173]&&(_0x5cfedf[_0x3cb173]=_0x1732b7['needsContext']?-0x1<_0x5bf007(_0x3cb173,this)['index'](_0x1b8ff7):_0x5bf007['find'](_0x3cb173,this,null,[_0x1b8ff7])['length']),_0x5cfedf[_0x3cb173]&&_0x521739['push'](_0x1732b7);
_0x521739['length']&&_0x26d3d1['push']({
'elem':_0x1b8ff7,'handlers':_0x521739
});

}
}return _0x1b8ff7=this,_0x59c88e<_0x332aae['length']&&_0x26d3d1['push']({
'elem':_0x1b8ff7,'handlers':_0x332aae['slice'](_0x59c88e)
}),_0x26d3d1;

},'addProp':function(_0x3e245d,_0x5289dd){
Object['defineProperty'](_0x5bf007['Event']['prototype'],_0x3e245d,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x5bf007['isFunction'](_0x5289dd)?function(){
if(this['originalEvent'])return _0x5289dd(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x3e245d];

},'set':function(_0x2398e7){
Object['defineProperty'](this,_0x3e245d,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x2398e7
});

}
});

},'fix':function(_0x35cd49){
return _0x35cd49[_0x5bf007['expando']]?_0x35cd49:new _0x5bf007['Event'](_0x35cd49);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x60c602()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x60c602()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x114d57(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x7fa58f){
return _0x114d57(_0x7fa58f['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x40cfd7){
void 0x0!==_0x40cfd7['result']&&_0x40cfd7['originalEvent']&&(_0x40cfd7['originalEvent']['returnValue']=_0x40cfd7['result']);

}
}
}
},_0x5bf007['removeEvent']=function(_0x16a0c5,_0x1e2b15,_0x1590ad){
_0x16a0c5['removeEventListener']&&_0x16a0c5['removeEventListener'](_0x1e2b15,_0x1590ad);

},_0x5bf007['Event']=function(_0x52af2f,_0x50a512){
return this instanceof _0x5bf007['Event']?(_0x52af2f&&_0x52af2f['type']?(this['originalEvent']=_0x52af2f,this['type']=_0x52af2f['type'],this['isDefaultPrevented']=_0x52af2f['defaultPrevented']||void 0x0===_0x52af2f['defaultPrevented']&&!0x1===_0x52af2f['returnValue']?_0x5e9e20:_0x200c43,this['target']=_0x52af2f['target']&&0x3===_0x52af2f['target']['nodeType']?_0x52af2f['target']['parentNode']:_0x52af2f['target'],this['currentTarget']=_0x52af2f['currentTarget'],this['relatedTarget']=_0x52af2f['relatedTarget']):this['type']=_0x52af2f,_0x50a512&&_0x5bf007['extend'](this,_0x50a512),this['timeStamp']=_0x52af2f&&_0x52af2f['timeStamp']||_0x5bf007['now'](),void(this[_0x5bf007['expando']]=!0x0)):new _0x5bf007['Event'](_0x52af2f,_0x50a512);

},_0x5bf007['Event']['prototype']={
'constructor':_0x5bf007['Event'],'isDefaultPrevented':_0x200c43,'isPropagationStopped':_0x200c43,'isImmediatePropagationStopped':_0x200c43,'isSimulated':!0x1,'preventDefault':function(){
var _0x51b4e7=this['originalEvent'];
this['isDefaultPrevented']=_0x5e9e20,_0x51b4e7&&!this['isSimulated']&&_0x51b4e7['preventDefault']();

},'stopPropagation':function(){
var _0x4bb561=this['originalEvent'];
this['isPropagationStopped']=_0x5e9e20,_0x4bb561&&!this['isSimulated']&&_0x4bb561['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x22fa5d=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x5e9e20,_0x22fa5d&&!this['isSimulated']&&_0x22fa5d['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x5bf007['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x1d8a52){
var _0x39d289=_0x1d8a52['button'];
return null==_0x1d8a52['which']&&_0x58e1e4['test'](_0x1d8a52['type'])?null!=_0x1d8a52['charCode']?_0x1d8a52['charCode']:_0x1d8a52['keyCode']:!_0x1d8a52['which']&&void 0x0!==_0x39d289&&_0x550589['test'](_0x1d8a52['type'])?0x1&_0x39d289?0x1:0x2&_0x39d289?0x3:0x4&_0x39d289?0x2:0x0:_0x1d8a52['which'];

}
},_0x5bf007['event']['addProp']),_0x5bf007['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x5ae975,_0x296a5f){
_0x5bf007['event']['special'][_0x5ae975]={
'delegateType':_0x296a5f,'bindType':_0x296a5f,'handle':function(_0x1ef065){
var _0x3a4bb5,_0x579e6f=_0x1ef065['relatedTarget'],_0x16743a=_0x1ef065['handleObj'];
return _0x579e6f&&(_0x579e6f===this||_0x5bf007['contains'](this,_0x579e6f))||(_0x1ef065['type']=_0x16743a['origType'],_0x3a4bb5=_0x16743a['handler']['apply'](this,arguments),_0x1ef065['type']=_0x296a5f),_0x3a4bb5;

}
};

}),_0x5bf007['fn']['extend']({
'on':function(_0x108c23,_0x322d8e,_0xd208f8,_0x3df84c){
return _0x2a765b(this,_0x108c23,_0x322d8e,_0xd208f8,_0x3df84c);

},'one':function(_0xa75f77,_0xb1281d,_0x23535e,_0x2baa6c){
return _0x2a765b(this,_0xa75f77,_0xb1281d,_0x23535e,_0x2baa6c,0x1);

},'off':function(_0x326189,_0x33d1ea,_0x422647){
var _0x49e922,_0x181eb4;
if(_0x326189&&_0x326189['preventDefault']&&_0x326189['handleObj'])return _0x49e922=_0x326189['handleObj'],_0x5bf007(_0x326189['delegateTarget'])['off'](_0x49e922['namespace']?_0x49e922['origType']+'.'+_0x49e922['namespace']:_0x49e922['origType'],_0x49e922['selector'],_0x49e922['handler']),this;
if('object'==typeof _0x326189){
for(_0x181eb4 in _0x326189)this['off'](_0x181eb4,_0x33d1ea,_0x326189[_0x181eb4]);
return this;

}return!0x1!==_0x33d1ea&&'function'!=typeof _0x33d1ea||(_0x422647=_0x33d1ea,_0x33d1ea=void 0x0),!0x1===_0x422647&&(_0x422647=_0x200c43),this['each'](function(){
_0x5bf007['event']['remove'](this,_0x326189,_0x422647,_0x33d1ea);

});

}
});
var _0x3159d8=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x5a9267=/<script|<style|<link/i,_0x51a524=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x3a31e8=/^true\/(.*)/,_0xc7c14d=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x5bf007['extend']({
'htmlPrefilter':function(_0x2990a9){
return _0x2990a9['replace'](_0x3159d8,'<$1></$2>');

},'clone':function(_0x37372c,_0x1ba0fe,_0x214b19){
var _0x151e89,_0x1c98bb,_0x647fff,_0x7350d,_0x2067bf=_0x37372c['cloneNode'](!0x0),_0xcbeb69=_0x5bf007['contains'](_0x37372c['ownerDocument'],_0x37372c);
if(!_0x28c1cc['noCloneChecked']&&!(0x1!==_0x37372c['nodeType']&&0xb!==_0x37372c['nodeType']||_0x5bf007['isXMLDoc'](_0x37372c))){
_0x7350d=_0x1b9339(_0x2067bf),_0x647fff=_0x1b9339(_0x37372c),_0x151e89=0x0;
for(_0x1c98bb=_0x647fff['length'];
_0x151e89<_0x1c98bb;
_0x151e89++){
var _0x578e0d=_0x647fff[_0x151e89],_0x4e71c3=_0x7350d[_0x151e89],_0x34c9aa=_0x4e71c3['nodeName']['toLowerCase']();
'input'===_0x34c9aa&&_0x31c090['test'](_0x578e0d['type'])?_0x4e71c3['checked']=_0x578e0d['checked']:'input'!==_0x34c9aa&&'textarea'!==_0x34c9aa||(_0x4e71c3['defaultValue']=_0x578e0d['defaultValue']);

}
}if(_0x1ba0fe){
if(_0x214b19){
_0x647fff=_0x647fff||_0x1b9339(_0x37372c),_0x7350d=_0x7350d||_0x1b9339(_0x2067bf),_0x151e89=0x0;
for(_0x1c98bb=_0x647fff['length'];
_0x151e89<_0x1c98bb;
_0x151e89++)_0xf49404(_0x647fff[_0x151e89],_0x7350d[_0x151e89]);

}else _0xf49404(_0x37372c,_0x2067bf);

}return _0x7350d=_0x1b9339(_0x2067bf,'script'),0x0<_0x7350d['length']&&_0x5ebc27(_0x7350d,!_0xcbeb69&&_0x1b9339(_0x37372c,'script')),_0x2067bf;

},'cleanData':function(_0x3a94f3){
for(var _0x136d13,_0x1e5940,_0xc04ca6,_0x2a8489=_0x5bf007['event']['special'],_0x559cb5=0x0;
void 0x0!==(_0x1e5940=_0x3a94f3[_0x559cb5]);
_0x559cb5++)if(_0x41e18a(_0x1e5940)){
if(_0x136d13=_0x1e5940[_0x1357a8['expando']]){
if(_0x136d13['events']){
for(_0xc04ca6 in _0x136d13['events'])_0x2a8489[_0xc04ca6]?_0x5bf007['event']['remove'](_0x1e5940,_0xc04ca6):_0x5bf007['removeEvent'](_0x1e5940,_0xc04ca6,_0x136d13['handle']);

}_0x1e5940[_0x1357a8['expando']]=void 0x0;

}_0x1e5940[_0x5500dc['expando']]&&(_0x1e5940[_0x5500dc['expando']]=void 0x0);

}
}
}),_0x5bf007['fn']['extend']({
'detach':function(_0x2de279){
return _0x424e53(this,_0x2de279,!0x0);

},'remove':function(_0x2d3aee){
return _0x424e53(this,_0x2d3aee);

},'text':function(_0x407706){
return _0xa6f709(this,function(_0x2f0c02){
return void 0x0===_0x2f0c02?_0x5bf007['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x2f0c02);

});

},null,_0x407706,arguments['length']);

},'append':function(){
return _0x440362(this,arguments,function(_0x4ea22b){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x2629b0(this,_0x4ea22b)['appendChild'](_0x4ea22b);

});

},'prepend':function(){
return _0x440362(this,arguments,function(_0x32fd4d){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x5daeea=_0x2629b0(this,_0x32fd4d);
_0x5daeea['insertBefore'](_0x32fd4d,_0x5daeea['firstChild']);

}
});

},'before':function(){
return _0x440362(this,arguments,function(_0x4412ad){
this['parentNode']&&this['parentNode']['insertBefore'](_0x4412ad,this);

});

},'after':function(){
return _0x440362(this,arguments,function(_0x29eceb){
this['parentNode']&&this['parentNode']['insertBefore'](_0x29eceb,this['nextSibling']);

});

},'empty':function(){
for(var _0x5c0408,_0x43c55a=0x0;
null!=(_0x5c0408=this[_0x43c55a]);
_0x43c55a++)0x1===_0x5c0408['nodeType']&&(_0x5bf007['cleanData'](_0x1b9339(_0x5c0408,!0x1)),_0x5c0408['textContent']='');
return this;

},'clone':function(_0x4eae48,_0x15bdec){
return _0x4eae48=null!=_0x4eae48&&_0x4eae48,_0x15bdec=null==_0x15bdec?_0x4eae48:_0x15bdec,this['map'](function(){
return _0x5bf007['clone'](this,_0x4eae48,_0x15bdec);

});

},'html':function(_0xe5cb5c){
return _0xa6f709(this,function(_0x56ca07){
var _0x916a94=this[0x0]||{

},_0x205f2c=0x0,_0x431feb=this['length'];
if(void 0x0===_0x56ca07&&0x1===_0x916a94['nodeType'])return _0x916a94['innerHTML'];
if('string'==typeof _0x56ca07&&!_0x5a9267['test'](_0x56ca07)&&!_0x550119[(_0x2a2167['exec'](_0x56ca07)||['',''])[0x1]['toLowerCase']()]){
_0x56ca07=_0x5bf007['htmlPrefilter'](_0x56ca07);
try{
for(;
_0x205f2c<_0x431feb;
_0x205f2c++)_0x916a94=this[_0x205f2c]||{

},0x1===_0x916a94['nodeType']&&(_0x5bf007['cleanData'](_0x1b9339(_0x916a94,!0x1)),_0x916a94['innerHTML']=_0x56ca07);
_0x916a94=0x0;

}catch(_0x4ffc7e){

}
}_0x916a94&&this['empty']()['append'](_0x56ca07);

},null,_0xe5cb5c,arguments['length']);

},'replaceWith':function(){
var _0x13944f=[];
return _0x440362(this,arguments,function(_0xdb5505){
var _0x493c3c=this['parentNode'];
0x0>_0x5bf007['inArray'](this,_0x13944f)&&(_0x5bf007['cleanData'](_0x1b9339(this)),_0x493c3c&&_0x493c3c['replaceChild'](_0xdb5505,this));

},_0x13944f);

}
}),_0x5bf007['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x2d628f,_0x2be0f2){
_0x5bf007['fn'][_0x2d628f]=function(_0x93de45){
for(var _0x1e6341=[],_0x10c770=_0x5bf007(_0x93de45),_0xaf12d0=_0x10c770['length']-0x1,_0x244d5a=0x0;
_0x244d5a<=_0xaf12d0;
_0x244d5a++)_0x93de45=_0x244d5a===_0xaf12d0?this:this['clone'](!0x0),_0x5bf007(_0x10c770[_0x244d5a])[_0x2be0f2](_0x93de45),_0x490d42['apply'](_0x1e6341,_0x93de45['get']());
return this['pushStack'](_0x1e6341);

};

});
var _0x9eccc7=/^margin/,_0x513c12=RegExp('^('+_0x29da58+')(?!px)[a-z%]+$','i'),_0x4ab4d0=function(_0x1390ec){
var _0x1fac1f=_0x1390ec['ownerDocument']['defaultView'];
return _0x1fac1f&&_0x1fac1f['opener']||(_0x1fac1f=_0x403541),_0x1fac1f['getComputedStyle'](_0x1390ec);

},_0xfe0299=function(){
if(_0x352f45){
_0x352f45['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x352f45['innerHTML']='',_0x1ec981['appendChild'](_0x3b107f);
var _0x25d3dc=_0x403541['getComputedStyle'](_0x352f45);
_0x2c1b17='1%'!==_0x25d3dc['top'],_0x4f4f08='2px'===_0x25d3dc['marginLeft'],_0x50c3f4='4px'===_0x25d3dc['width'],_0x352f45['style']['marginRight']='50%',_0x569dc5='4px'===_0x25d3dc['marginRight'],_0x1ec981['removeChild'](_0x3b107f),_0x352f45=null;

}
},_0x2c1b17,_0x50c3f4,_0x569dc5,_0x4f4f08,_0x3b107f=_0x57a940['createElement']('div'),_0x352f45=_0x57a940['createElement']('div');
_0x352f45['style']&&(_0x352f45['style']['backgroundClip']='content-box',_0x352f45['cloneNode'](!0x0)['style']['backgroundClip']='',_0x28c1cc['clearCloneStyle']='content-box'===_0x352f45['style']['backgroundClip'],_0x3b107f['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x3b107f['appendChild'](_0x352f45),_0x5bf007['extend'](_0x28c1cc,{
'pixelPosition':function(){
return _0xfe0299(),_0x2c1b17;

},'boxSizingReliable':function(){
return _0xfe0299(),_0x50c3f4;

},'pixelMarginRight':function(){
return _0xfe0299(),_0x569dc5;

},'reliableMarginLeft':function(){
return _0xfe0299(),_0x4f4f08;

}
})),!0x0;
var _0x71a9dd=/^(none|table(?!-c[ea]).+)/,_0xf1a28a=/^--/,_0x910452={
'position':'absolute','visibility':'hidden','display':'block'
},_0x38e4e1={
'letterSpacing':'0','fontWeight':'400'
},_0x38cad2=['Webkit','Moz','ms'],_0x375702=_0x57a940['createElement']('div')['style'];
_0x5bf007['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x72d13a,_0x10c776){
if(_0x10c776){
var _0x398523=_0x11ae5a(_0x72d13a,'opacity');
return''===_0x398523?'1':_0x398523;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x12b252,_0x317f54,_0x1752ec,_0x455608){
if(_0x12b252&&0x3!==_0x12b252['nodeType']&&0x8!==_0x12b252['nodeType']&&_0x12b252['style']){
var _0x1d617c,_0x3b624b,_0x1784d0,_0x549b73=_0x5bf007['camelCase'](_0x317f54),_0x291fc1=_0xf1a28a['test'](_0x317f54),_0x364650=_0x12b252['style'];
return _0x291fc1||(_0x317f54=_0x5702c7(_0x549b73)),_0x1784d0=_0x5bf007['cssHooks'][_0x317f54]||_0x5bf007['cssHooks'][_0x549b73],void 0x0===_0x1752ec?_0x1784d0&&'get'in _0x1784d0&&void 0x0!==(_0x1d617c=_0x1784d0['get'](_0x12b252,!0x1,_0x455608))?_0x1d617c:_0x364650[_0x317f54]:(_0x3b624b=typeof _0x1752ec,'string'===_0x3b624b&&(_0x1d617c=_0x379dcd['exec'](_0x1752ec))&&_0x1d617c[0x1]&&(_0x1752ec=_0x5598ce(_0x12b252,_0x317f54,_0x1d617c),_0x3b624b='number'),null!=_0x1752ec&&_0x1752ec===_0x1752ec&&('number'===_0x3b624b&&(_0x1752ec+=_0x1d617c&&_0x1d617c[0x3]||(_0x5bf007['cssNumber'][_0x549b73]?'':'px')),_0x28c1cc['clearCloneStyle']||''!==_0x1752ec||0x0!==_0x317f54['indexOf']('background')||(_0x364650[_0x317f54]='inherit'),_0x1784d0&&'set'in _0x1784d0&&void 0x0===(_0x1752ec=_0x1784d0['set'](_0x12b252,_0x1752ec,_0x455608))||(_0x291fc1?_0x364650['setProperty'](_0x317f54,_0x1752ec):_0x364650[_0x317f54]=_0x1752ec)),void 0x0);

}
},'css':function(_0x58a280,_0x5eca19,_0x3badd7,_0x492d09){
var _0x358e0b,_0x3792b4,_0x29226d,_0x3b3516=_0x5bf007['camelCase'](_0x5eca19);
return _0xf1a28a['test'](_0x5eca19)||(_0x5eca19=_0x5702c7(_0x3b3516)),_0x29226d=_0x5bf007['cssHooks'][_0x5eca19]||_0x5bf007['cssHooks'][_0x3b3516],_0x29226d&&'get'in _0x29226d&&(_0x358e0b=_0x29226d['get'](_0x58a280,!0x0,_0x3badd7)),void 0x0===_0x358e0b&&(_0x358e0b=_0x11ae5a(_0x58a280,_0x5eca19,_0x492d09)),'normal'===_0x358e0b&&_0x5eca19 in _0x38e4e1&&(_0x358e0b=_0x38e4e1[_0x5eca19]),''===_0x3badd7||_0x3badd7?(_0x3792b4=parseFloat(_0x358e0b),!0x0===_0x3badd7||isFinite(_0x3792b4)?_0x3792b4||0x0:_0x358e0b):_0x358e0b;

}
}),_0x5bf007['each'](['height','width'],function(_0x4f4513,_0x33317a){
_0x5bf007['cssHooks'][_0x33317a]={
'get':function(_0x3d3b19,_0xaa9eb6,_0x5aa0d2){
if(_0xaa9eb6)return!_0x71a9dd['test'](_0x5bf007['css'](_0x3d3b19,'display'))||_0x3d3b19['getClientRects']()['length']&&_0x3d3b19['getBoundingClientRect']()['width']?_0x370861(_0x3d3b19,_0x33317a,_0x5aa0d2):_0x2313ad(_0x3d3b19,_0x910452,function(){
return _0x370861(_0x3d3b19,_0x33317a,_0x5aa0d2);

});

},'set':function(_0x364502,_0x4835a7,_0x41a4fb){
var _0x15c68a,_0x58f12e=_0x41a4fb&&_0x4ab4d0(_0x364502);
return _0x41a4fb=_0x41a4fb&&_0x2a028d(_0x364502,_0x33317a,_0x41a4fb,'border-box'===_0x5bf007['css'](_0x364502,'boxSizing',!0x1,_0x58f12e),_0x58f12e),(_0x41a4fb&&(_0x15c68a=_0x379dcd['exec'](_0x4835a7))&&'px'!==(_0x15c68a[0x3]||'px')&&(_0x364502['style'][_0x33317a]=_0x4835a7,_0x4835a7=_0x5bf007['css'](_0x364502,_0x33317a)),_0xbf641b(_0x364502,_0x4835a7,_0x41a4fb));

}
};

}),_0x5bf007['cssHooks']['marginLeft']=_0x1a62ed(_0x28c1cc['reliableMarginLeft'],function(_0x14a556,_0x3913dd){
if(_0x3913dd)return(parseFloat(_0x11ae5a(_0x14a556,'marginLeft'))||_0x14a556['getBoundingClientRect']()['left']-_0x2313ad(_0x14a556,{
'marginLeft':0x0
},function(){
return _0x14a556['getBoundingClientRect']()['left'];

}))+'px';

}),_0x5bf007['each']({
'margin':'','padding':'','border':'Width'
},function(_0x571971,_0x5192c5){
_0x5bf007['cssHooks'][_0x571971+_0x5192c5]={
'expand':function(_0x927ac6){
var _0x4c28b1=0x0,_0xe8232e={

};
for(_0x927ac6='string'==typeof _0x927ac6?_0x927ac6['split']('\x20'):[_0x927ac6];
0x4>_0x4c28b1;
_0x4c28b1++)_0xe8232e[_0x571971+_0x2742fc[_0x4c28b1]+_0x5192c5]=_0x927ac6[_0x4c28b1]||_0x927ac6[_0x4c28b1-0x2]||_0x927ac6[0x0];
return _0xe8232e;

}
},_0x9eccc7['test'](_0x571971)||(_0x5bf007['cssHooks'][_0x571971+_0x5192c5]['set']=_0xbf641b);

}),_0x5bf007['fn']['extend']({
'css':function(_0x170d84,_0x33decd){
return _0xa6f709(this,function(_0x55ce32,_0x5bd836,_0x2f5767){
var _0x2c61ff,_0x56bcb9={

},_0x105111=0x0;
if(Array['isArray'](_0x5bd836)){
_0x2f5767=_0x4ab4d0(_0x55ce32);
for(_0x2c61ff=_0x5bd836['length'];
_0x105111<_0x2c61ff;
_0x105111++)_0x56bcb9[_0x5bd836[_0x105111]]=_0x5bf007['css'](_0x55ce32,_0x5bd836[_0x105111],!0x1,_0x2f5767);
return _0x56bcb9;

}return void 0x0!==_0x2f5767?_0x5bf007['style'](_0x55ce32,_0x5bd836,_0x2f5767):_0x5bf007['css'](_0x55ce32,_0x5bd836);

},_0x170d84,_0x33decd,0x1<arguments['length']);

}
}),_0x5bf007['Tween']=_0x15a816,_0x15a816['prototype']={
'constructor':_0x15a816,'init':function(_0x42fd1d,_0x529b81,_0x3ab290,_0x14b606,_0x588312,_0x5180bf){
this['elem']=_0x42fd1d,this['prop']=_0x3ab290,this['easing']=_0x588312||_0x5bf007['easing']['_default'],this['options']=_0x529b81,this['start']=this['now']=this['cur'](),this['end']=_0x14b606,this['unit']=_0x5180bf||(_0x5bf007['cssNumber'][_0x3ab290]?'':'px');

},'cur':function(){
var _0x3da4fd=_0x15a816['propHooks'][this['prop']];
return _0x3da4fd&&_0x3da4fd['get']?_0x3da4fd['get'](this):_0x15a816['propHooks']['_default']['get'](this);

},'run':function(_0x178a52){
var _0x1fc203,_0x268f6d=_0x15a816['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x1fc203=_0x5bf007['easing'][this['easing']](_0x178a52,this['options']['duration']*_0x178a52,0x0,0x1,this['options']['duration']):this['pos']=_0x1fc203=_0x178a52,this['now']=(this['end']-this['start'])*_0x1fc203+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x268f6d&&_0x268f6d['set']?_0x268f6d['set'](this):_0x15a816['propHooks']['_default']['set'](this),this;

}
},_0x15a816['prototype']['init']['prototype']=_0x15a816['prototype'],_0x15a816['propHooks']={
'_default':{
'get':function(_0x47dee2){
var _0x4cab84;
return 0x1!==_0x47dee2['elem']['nodeType']||null!=_0x47dee2['elem'][_0x47dee2['prop']]&&null==_0x47dee2['elem']['style'][_0x47dee2['prop']]?_0x47dee2['elem'][_0x47dee2['prop']]:(_0x4cab84=_0x5bf007['css'](_0x47dee2['elem'],_0x47dee2['prop'],''),_0x4cab84&&'auto'!==_0x4cab84?_0x4cab84:0x0);

},'set':function(_0x48a225){
_0x5bf007['fx']['step'][_0x48a225['prop']]?_0x5bf007['fx']['step'][_0x48a225['prop']](_0x48a225):0x1!==_0x48a225['elem']['nodeType']||null==_0x48a225['elem']['style'][_0x5bf007['cssProps'][_0x48a225['prop']]]&&!_0x5bf007['cssHooks'][_0x48a225['prop']]?_0x48a225['elem'][_0x48a225['prop']]=_0x48a225['now']:_0x5bf007['style'](_0x48a225['elem'],_0x48a225['prop'],_0x48a225['now']+_0x48a225['unit']);

}
}
},_0x15a816['propHooks']['scrollTop']=_0x15a816['propHooks']['scrollLeft']={
'set':function(_0x118fc3){
_0x118fc3['elem']['nodeType']&&_0x118fc3['elem']['parentNode']&&(_0x118fc3['elem'][_0x118fc3['prop']]=_0x118fc3['now']);

}
},_0x5bf007['easing']={
'linear':function(_0x1ee002){
return _0x1ee002;

},'swing':function(_0x3c1d6a){
return 0.5-Math['cos'](_0x3c1d6a*Math['PI'])/0x2;

},'_default':'swing'
},_0x5bf007['fx']=_0x15a816['prototype']['init'],_0x5bf007['fx']['step']={

};
var _0x3f02b6,_0x1c65ba,_0x2bec39=/^(?:toggle|show|hide)$/,_0x5b1d95=/queueHooks$/;
_0x5bf007['Animation']=_0x5bf007['extend'](_0x4d62ee,{
'tweeners':{
'*':[function(_0x47e307,_0x5f56ec){
var _0x1b7cda=this['createTween'](_0x47e307,_0x5f56ec);
return _0x5598ce(_0x1b7cda['elem'],_0x47e307,_0x379dcd['exec'](_0x5f56ec),_0x1b7cda),_0x1b7cda;

}]
},'tweener':function(_0x146124,_0x43bd68){
_0x5bf007['isFunction'](_0x146124)?(_0x43bd68=_0x146124,_0x146124=['*']):_0x146124=_0x146124['match'](_0x19c8f4);
for(var _0x605641,_0x190b67=0x0,_0x5b80f9=_0x146124['length'];
_0x190b67<_0x5b80f9;
_0x190b67++)_0x605641=_0x146124[_0x190b67],_0x4d62ee['tweeners'][_0x605641]=_0x4d62ee['tweeners'][_0x605641]||[],_0x4d62ee['tweeners'][_0x605641]['unshift'](_0x43bd68);

},'prefilters':[function(_0x14430e,_0x1782ab,_0x2c3ddd){
var _0x1b0b4b,_0x46c617,_0x18c69a,_0x3a801d,_0x45b039,_0x33cf59,_0x4e4a57,_0x51c207,_0x5e3362='width'in _0x1782ab||'height'in _0x1782ab,_0x27e0de=this,_0x409f91={

},_0x402ccc=_0x14430e['style'],_0x16e069=_0x14430e['nodeType']&&_0x500539(_0x14430e),_0x58af84=_0x1357a8['get'](_0x14430e,'fxshow');
_0x2c3ddd['queue']||(_0x3a801d=_0x5bf007['_queueHooks'](_0x14430e,'fx'),null==_0x3a801d['unqueued']&&(_0x3a801d['unqueued']=0x0,_0x45b039=_0x3a801d['empty']['fire'],_0x3a801d['empty']['fire']=function(){
_0x3a801d['unqueued']||_0x45b039();

}),_0x3a801d['unqueued']++,_0x27e0de['always'](function(){
_0x27e0de['always'](function(){
_0x3a801d['unqueued']--,_0x5bf007['queue'](_0x14430e,'fx')['length']||_0x3a801d['empty']['fire']();

});

}));
for(_0x1b0b4b in _0x1782ab)if(_0x46c617=_0x1782ab[_0x1b0b4b],_0x2bec39['test'](_0x46c617)){
if(delete _0x1782ab[_0x1b0b4b],_0x18c69a=_0x18c69a||'toggle'===_0x46c617,_0x46c617===(_0x16e069?'hide':'show')){
if('show'!==_0x46c617||!_0x58af84||void 0x0===_0x58af84[_0x1b0b4b])continue;
_0x16e069=!0x0;

}_0x409f91[_0x1b0b4b]=_0x58af84&&_0x58af84[_0x1b0b4b]||_0x5bf007['style'](_0x14430e,_0x1b0b4b);

}if(_0x33cf59=!_0x5bf007['isEmptyObject'](_0x1782ab),_0x33cf59||!_0x5bf007['isEmptyObject'](_0x409f91)){
for(_0x1b0b4b in(_0x5e3362&&0x1===_0x14430e['nodeType']&&(_0x2c3ddd['overflow']=[_0x402ccc['overflow'],_0x402ccc['overflowX'],_0x402ccc['overflowY']],_0x4e4a57=_0x58af84&&_0x58af84['display'],null==_0x4e4a57&&(_0x4e4a57=_0x1357a8['get'](_0x14430e,'display')),_0x51c207=_0x5bf007['css'](_0x14430e,'display'),'none'===_0x51c207&&(_0x4e4a57?_0x51c207=_0x4e4a57:(_0x4dee9c([_0x14430e],!0x0),_0x4e4a57=_0x14430e['style']['display']||_0x4e4a57,_0x51c207=_0x5bf007['css'](_0x14430e,'display'),_0x4dee9c([_0x14430e]))),('inline'===_0x51c207||'inline-block'===_0x51c207&&null!=_0x4e4a57)&&'none'===_0x5bf007['css'](_0x14430e,'float')&&(_0x33cf59||(_0x27e0de['done'](function(){
_0x402ccc['display']=_0x4e4a57;

}),null==_0x4e4a57&&(_0x51c207=_0x402ccc['display'],_0x4e4a57='none'===_0x51c207?'':_0x51c207)),_0x402ccc['display']='inline-block')),_0x2c3ddd['overflow']&&(_0x402ccc['overflow']='hidden',_0x27e0de['always'](function(){
_0x402ccc['overflow']=_0x2c3ddd['overflow'][0x0],_0x402ccc['overflowX']=_0x2c3ddd['overflow'][0x1],_0x402ccc['overflowY']=_0x2c3ddd['overflow'][0x2];

})),_0x33cf59=!0x1,_0x409f91))_0x33cf59||(_0x58af84?'hidden'in _0x58af84&&(_0x16e069=_0x58af84['hidden']):_0x58af84=_0x1357a8['access'](_0x14430e,'fxshow',{
'display':_0x4e4a57
}),_0x18c69a&&(_0x58af84['hidden']=!_0x16e069),_0x16e069&&_0x4dee9c([_0x14430e],!0x0),_0x27e0de['done'](function(){
_0x16e069||_0x4dee9c([_0x14430e]),_0x1357a8['remove'](_0x14430e,'fxshow');
for(_0x1b0b4b in _0x409f91)_0x5bf007['style'](_0x14430e,_0x1b0b4b,_0x409f91[_0x1b0b4b]);

})),_0x33cf59=_0x5f4cce(_0x16e069?_0x58af84[_0x1b0b4b]:0x0,_0x1b0b4b,_0x27e0de),_0x1b0b4b in _0x58af84||(_0x58af84[_0x1b0b4b]=_0x33cf59['start'],_0x16e069&&(_0x33cf59['end']=_0x33cf59['start'],_0x33cf59['start']=0x0));

}
}],'prefilter':function(_0x13f92f,_0xf58add){
_0xf58add?_0x4d62ee['prefilters']['unshift'](_0x13f92f):_0x4d62ee['prefilters']['push'](_0x13f92f);

}
}),_0x5bf007['speed']=function(_0x58f61d,_0xd888a9,_0x1c61c9){
var _0x5a8a13=_0x58f61d&&'object'==typeof _0x58f61d?_0x5bf007['extend']({

},_0x58f61d):{
'complete':_0x1c61c9||!_0x1c61c9&&_0xd888a9||_0x5bf007['isFunction'](_0x58f61d)&&_0x58f61d,'duration':_0x58f61d,'easing':_0x1c61c9&&_0xd888a9||_0xd888a9&&!_0x5bf007['isFunction'](_0xd888a9)&&_0xd888a9
};
return _0x5bf007['fx']['off']?_0x5a8a13['duration']=0x0:'number'!=typeof _0x5a8a13['duration']&&(_0x5a8a13['duration']in _0x5bf007['fx']['speeds']?_0x5a8a13['duration']=_0x5bf007['fx']['speeds'][_0x5a8a13['duration']]:_0x5a8a13['duration']=_0x5bf007['fx']['speeds']['_default']),null!=_0x5a8a13['queue']&&!0x0!==_0x5a8a13['queue']||(_0x5a8a13['queue']='fx'),_0x5a8a13['old']=_0x5a8a13['complete'],_0x5a8a13['complete']=function(){
_0x5bf007['isFunction'](_0x5a8a13['old'])&&_0x5a8a13['old']['call'](this),_0x5a8a13['queue']&&_0x5bf007['dequeue'](this,_0x5a8a13['queue']);

},_0x5a8a13;

},_0x5bf007['fn']['extend']({
'fadeTo':function(_0x6b284d,_0x1b1d56,_0x1dba2d,_0x444606){
return this['filter'](_0x500539)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x1b1d56
},_0x6b284d,_0x1dba2d,_0x444606);

},'animate':function(_0x402f10,_0x43546a,_0x4f30f3,_0x32619c){
var _0x3c24a7=_0x5bf007['isEmptyObject'](_0x402f10),_0x2d97c3=_0x5bf007['speed'](_0x43546a,_0x4f30f3,_0x32619c);
return _0x43546a=function(){
var _0xa552dd=_0x4d62ee(this,_0x5bf007['extend']({

},_0x402f10),_0x2d97c3);
(_0x3c24a7||_0x1357a8['get'](this,'finish'))&&_0xa552dd['stop'](!0x0);

},(_0x43546a['finish']=_0x43546a,_0x3c24a7||!0x1===_0x2d97c3['queue']?this['each'](_0x43546a):this['queue'](_0x2d97c3['queue'],_0x43546a));

},'stop':function(_0x140946,_0x3463c2,_0x4f4367){
var _0x416ba9=function(_0x3cd67b){
var _0x67c5df=_0x3cd67b['stop'];
delete _0x3cd67b['stop'],_0x67c5df(_0x4f4367);

};
return'string'!=typeof _0x140946&&(_0x4f4367=_0x3463c2,_0x3463c2=_0x140946,_0x140946=void 0x0),_0x3463c2&&!0x1!==_0x140946&&this['queue'](_0x140946||'fx',[]),this['each'](function(){
var _0x2eac5e=!0x0,_0x434ec0=null!=_0x140946&&_0x140946+'queueHooks',_0x150521=_0x5bf007['timers'],_0x4ee61b=_0x1357a8['get'](this);
if(_0x434ec0)_0x4ee61b[_0x434ec0]&&_0x4ee61b[_0x434ec0]['stop']&&_0x416ba9(_0x4ee61b[_0x434ec0]);
else{
for(_0x434ec0 in _0x4ee61b)_0x4ee61b[_0x434ec0]&&_0x4ee61b[_0x434ec0]['stop']&&_0x5b1d95['test'](_0x434ec0)&&_0x416ba9(_0x4ee61b[_0x434ec0]);

}for(_0x434ec0=_0x150521['length'];
_0x434ec0--;
)_0x150521[_0x434ec0]['elem']!==this||null!=_0x140946&&_0x150521[_0x434ec0]['queue']!==_0x140946||(_0x150521[_0x434ec0]['anim']['stop'](_0x4f4367),_0x2eac5e=!0x1,_0x150521['splice'](_0x434ec0,0x1));
!_0x2eac5e&&_0x4f4367||_0x5bf007['dequeue'](this,_0x140946);

});

},'finish':function(_0x522de4){
return!0x1!==_0x522de4&&(_0x522de4=_0x522de4||'fx'),this['each'](function(){
var _0x3216eb,_0x5833b8=_0x1357a8['get'](this),_0x922091=_0x5833b8[_0x522de4+'queue'];
_0x3216eb=_0x5833b8[_0x522de4+'queueHooks'];
var _0x2f72d5=_0x5bf007['timers'],_0x3a96fa=_0x922091?_0x922091['length']:0x0;
_0x5833b8['finish']=!0x0,_0x5bf007['queue'](this,_0x522de4,[]),_0x3216eb&&_0x3216eb['stop']&&_0x3216eb['stop']['call'](this,!0x0);
for(_0x3216eb=_0x2f72d5['length'];
_0x3216eb--;
)_0x2f72d5[_0x3216eb]['elem']===this&&_0x2f72d5[_0x3216eb]['queue']===_0x522de4&&(_0x2f72d5[_0x3216eb]['anim']['stop'](!0x0),_0x2f72d5['splice'](_0x3216eb,0x1));
for(_0x3216eb=0x0;
_0x3216eb<_0x3a96fa;
_0x3216eb++)_0x922091[_0x3216eb]&&_0x922091[_0x3216eb]['finish']&&_0x922091[_0x3216eb]['finish']['call'](this);
delete _0x5833b8['finish'];

});

}
}),_0x5bf007['each'](['toggle','show','hide'],function(_0x532d71,_0x2dfba5){
var _0x38d0e2=_0x5bf007['fn'][_0x2dfba5];
_0x5bf007['fn'][_0x2dfba5]=function(_0xdcea50,_0x54b108,_0x59c494){
return null==_0xdcea50||'boolean'==typeof _0xdcea50?_0x38d0e2['apply'](this,arguments):this['animate'](_0x42e7e7(_0x2dfba5,!0x0),_0xdcea50,_0x54b108,_0x59c494);

};

}),_0x5bf007['each']({
'slideDown':_0x42e7e7('show'),'slideUp':_0x42e7e7('hide'),'slideToggle':_0x42e7e7('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x1ea646,_0x2c99e1){
_0x5bf007['fn'][_0x1ea646]=function(_0x755aaf,_0x21288d,_0x401b9e){
return this['animate'](_0x2c99e1,_0x755aaf,_0x21288d,_0x401b9e);

};

}),_0x5bf007['timers']=[],_0x5bf007['fx']['tick']=function(){
var _0x29ced9,_0x354cce=0x0,_0x2d3ea8=_0x5bf007['timers'];
for(_0x3f02b6=_0x5bf007['now']();
_0x354cce<_0x2d3ea8['length'];
_0x354cce++)_0x29ced9=_0x2d3ea8[_0x354cce],_0x29ced9()||_0x2d3ea8[_0x354cce]!==_0x29ced9||_0x2d3ea8['splice'](_0x354cce--,0x1);
_0x2d3ea8['length']||_0x5bf007['fx']['stop'](),_0x3f02b6=void 0x0;

},_0x5bf007['fx']['timer']=function(_0xd92fc0){
_0x5bf007['timers']['push'](_0xd92fc0),_0x5bf007['fx']['start']();

},_0x5bf007['fx']['interval']=0xd,_0x5bf007['fx']['start']=function(){
_0x1c65ba||(_0x1c65ba=!0x0,_0x10216e());

},_0x5bf007['fx']['stop']=function(){
_0x1c65ba=null;

},_0x5bf007['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x5bf007['fn']['delay']=function(_0x2348e9,_0x422731){
return _0x2348e9=_0x5bf007['fx']?_0x5bf007['fx']['speeds'][_0x2348e9]||_0x2348e9:_0x2348e9,_0x422731=_0x422731||'fx',this['queue'](_0x422731,function(_0x2db38d,_0x4d1cfb){
var _0x56cf39=_0x403541['setTimeout'](_0x2db38d,_0x2348e9);
_0x4d1cfb['stop']=function(){
_0x403541['clearTimeout'](_0x56cf39);

};

});

};
var _0x175a99=_0x57a940['createElement']('input'),_0x332d29=_0x57a940['createElement']('select')['appendChild'](_0x57a940['createElement']('option'));
_0x175a99['type']='checkbox',_0x28c1cc['checkOn']=''!==_0x175a99['value'],_0x28c1cc['optSelected']=_0x332d29['selected'],_0x175a99=_0x57a940['createElement']('input'),_0x175a99['value']='t',_0x175a99['type']='radio',_0x28c1cc['radioValue']='t'===_0x175a99['value'];
var _0x19b0c3,_0x33b013=_0x5bf007['expr']['attrHandle'];
_0x5bf007['fn']['extend']({
'attr':function(_0x5f049b,_0x496fe0){
return _0xa6f709(this,_0x5bf007['attr'],_0x5f049b,_0x496fe0,0x1<arguments['length']);

},'removeAttr':function(_0x1fbbe8){
return this['each'](function(){
_0x5bf007['removeAttr'](this,_0x1fbbe8);

});

}
}),_0x5bf007['extend']({
'attr':function(_0x495630,_0x507384,_0x3ac116){
var _0x6b23be,_0x21a0e1,_0x3e78ea=_0x495630['nodeType'];
if(0x3!==_0x3e78ea&&0x8!==_0x3e78ea&&0x2!==_0x3e78ea)return'undefined'==typeof _0x495630['getAttribute']?_0x5bf007['prop'](_0x495630,_0x507384,_0x3ac116):(0x1===_0x3e78ea&&_0x5bf007['isXMLDoc'](_0x495630)||(_0x21a0e1=_0x5bf007['attrHooks'][_0x507384['toLowerCase']()]||(_0x5bf007['expr']['match']['bool']['test'](_0x507384)?_0x19b0c3:void 0x0)),void 0x0!==_0x3ac116?null===_0x3ac116?void _0x5bf007['removeAttr'](_0x495630,_0x507384):_0x21a0e1&&'set'in _0x21a0e1&&void 0x0!==(_0x6b23be=_0x21a0e1['set'](_0x495630,_0x3ac116,_0x507384))?_0x6b23be:(_0x495630['setAttribute'](_0x507384,_0x3ac116+''),_0x3ac116):_0x21a0e1&&'get'in _0x21a0e1&&null!==(_0x6b23be=_0x21a0e1['get'](_0x495630,_0x507384))?_0x6b23be:(_0x6b23be=_0x5bf007['find']['attr'](_0x495630,_0x507384),null==_0x6b23be?void 0x0:_0x6b23be));

},'attrHooks':{
'type':{
'set':function(_0x4ea518,_0x5534c1){
if(!_0x28c1cc['radioValue']&&'radio'===_0x5534c1&&_0x114d57(_0x4ea518,'input')){
var _0xc49189=_0x4ea518['value'];
return _0x4ea518['setAttribute']('type',_0x5534c1),_0xc49189&&(_0x4ea518['value']=_0xc49189),_0x5534c1;

}
}
}
},'removeAttr':function(_0x2ae1b8,_0x1fd43f){
var _0x1242dc,_0x3a873c=0x0,_0x16c36d=_0x1fd43f&&_0x1fd43f['match'](_0x19c8f4);
if(_0x16c36d&&0x1===_0x2ae1b8['nodeType']){
for(;
_0x1242dc=_0x16c36d[_0x3a873c++];
)_0x2ae1b8['removeAttribute'](_0x1242dc);

}
}
}),_0x19b0c3={
'set':function(_0x41418c,_0x429b6f,_0x3d1065){
return!0x1===_0x429b6f?_0x5bf007['removeAttr'](_0x41418c,_0x3d1065):_0x41418c['setAttribute'](_0x3d1065,_0x3d1065),_0x3d1065;

}
},_0x5bf007['each'](_0x5bf007['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x79b543,_0x5e2aae){
var _0x279b31=_0x33b013[_0x5e2aae]||_0x5bf007['find']['attr'];
_0x33b013[_0x5e2aae]=function(_0x476f4b,_0x4eb261,_0x3c2428){
var _0x1ff0e2,_0x50bb48,_0xe569c=_0x4eb261['toLowerCase']();
return _0x3c2428||(_0x50bb48=_0x33b013[_0xe569c],_0x33b013[_0xe569c]=_0x1ff0e2,_0x1ff0e2=null!=_0x279b31(_0x476f4b,_0x4eb261,_0x3c2428)?_0xe569c:null,_0x33b013[_0xe569c]=_0x50bb48),_0x1ff0e2;

};

});
var _0xd8a351=/^(?:input|select|textarea|button)$/i,_0x33f2fc=/^(?:a|area)$/i;
_0x5bf007['fn']['extend']({
'prop':function(_0x13a8fb,_0x1cee12){
return _0xa6f709(this,_0x5bf007['prop'],_0x13a8fb,_0x1cee12,0x1<arguments['length']);

},'removeProp':function(_0x1b05e0){
return this['each'](function(){
delete this[_0x5bf007['propFix'][_0x1b05e0]||_0x1b05e0];

});

}
}),_0x5bf007['extend']({
'prop':function(_0x2cbee0,_0x5a7bf4,_0x50acef){
var _0x12e485,_0x1e22e1,_0xa6dcd7=_0x2cbee0['nodeType'];
if(0x3!==_0xa6dcd7&&0x8!==_0xa6dcd7&&0x2!==_0xa6dcd7)return 0x1===_0xa6dcd7&&_0x5bf007['isXMLDoc'](_0x2cbee0)||(_0x5a7bf4=_0x5bf007['propFix'][_0x5a7bf4]||_0x5a7bf4,_0x1e22e1=_0x5bf007['propHooks'][_0x5a7bf4]),void 0x0!==_0x50acef?_0x1e22e1&&'set'in _0x1e22e1&&void 0x0!==(_0x12e485=_0x1e22e1['set'](_0x2cbee0,_0x50acef,_0x5a7bf4))?_0x12e485:_0x2cbee0[_0x5a7bf4]=_0x50acef:_0x1e22e1&&'get'in _0x1e22e1&&null!==(_0x12e485=_0x1e22e1['get'](_0x2cbee0,_0x5a7bf4))?_0x12e485:_0x2cbee0[_0x5a7bf4];

},'propHooks':{
'tabIndex':{
'get':function(_0x432387){
var _0x4b5dde=_0x5bf007['find']['attr'](_0x432387,'tabindex');
return _0x4b5dde?parseInt(_0x4b5dde,0xa):_0xd8a351['test'](_0x432387['nodeName'])||_0x33f2fc['test'](_0x432387['nodeName'])&&_0x432387['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x28c1cc['optSelected']||(_0x5bf007['propHooks']['selected']={
'get':function(_0x5e6cbc){
return _0x5e6cbc=_0x5e6cbc['parentNode'],(_0x5e6cbc&&_0x5e6cbc['parentNode']&&_0x5e6cbc['parentNode']['selectedIndex'],null);

},'set':function(_0x5a209b){
_0x5a209b=_0x5a209b['parentNode'],_0x5a209b&&(_0x5a209b['selectedIndex'],_0x5a209b['parentNode']&&_0x5a209b['parentNode']['selectedIndex']);

}
}),_0x5bf007['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x5bf007['propFix'][this['toLowerCase']()]=this;

}),_0x5bf007['fn']['extend']({
'addClass':function(_0x5d0aaf){
var _0x4ed5e5,_0x22bd32,_0x112a86,_0x5d43ea,_0x15b205,_0x4d6ca9,_0x49c70a=0x0;
if(_0x5bf007['isFunction'](_0x5d0aaf))return this['each'](function(_0x59672d){
_0x5bf007(this)['addClass'](_0x5d0aaf['call'](this,_0x59672d,_0x2c5770(this)));

});
if('string'==typeof _0x5d0aaf&&_0x5d0aaf){
for(_0x4ed5e5=_0x5d0aaf['match'](_0x19c8f4)||[];
_0x22bd32=this[_0x49c70a++];
)if(_0x5d43ea=_0x2c5770(_0x22bd32),_0x112a86=0x1===_0x22bd32['nodeType']&&'\x20'+_0xdd4c60(_0x5d43ea)+'\x20'){
for(_0x4d6ca9=0x0;
_0x15b205=_0x4ed5e5[_0x4d6ca9++];
)0x0>_0x112a86['indexOf']('\x20'+_0x15b205+'\x20')&&(_0x112a86+=_0x15b205+'\x20');
_0x112a86=_0xdd4c60(_0x112a86),_0x5d43ea!==_0x112a86&&_0x22bd32['setAttribute']('class',_0x112a86);

}
}return this;

},'removeClass':function(_0x4645b0){
var _0x5dd453,_0x19acf0,_0x28cfe5,_0x1f2550,_0x4cd97f,_0x1e13ef,_0x140421=0x0;
if(_0x5bf007['isFunction'](_0x4645b0))return this['each'](function(_0x514b51){
_0x5bf007(this)['removeClass'](_0x4645b0['call'](this,_0x514b51,_0x2c5770(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x4645b0&&_0x4645b0){
for(_0x5dd453=_0x4645b0['match'](_0x19c8f4)||[];
_0x19acf0=this[_0x140421++];
)if(_0x1f2550=_0x2c5770(_0x19acf0),_0x28cfe5=0x1===_0x19acf0['nodeType']&&'\x20'+_0xdd4c60(_0x1f2550)+'\x20'){
for(_0x1e13ef=0x0;
_0x4cd97f=_0x5dd453[_0x1e13ef++];
)for(;
-0x1<_0x28cfe5['indexOf']('\x20'+_0x4cd97f+'\x20');
)_0x28cfe5=_0x28cfe5['replace']('\x20'+_0x4cd97f+'\x20','\x20');
_0x28cfe5=_0xdd4c60(_0x28cfe5),_0x1f2550!==_0x28cfe5&&_0x19acf0['setAttribute']('class',_0x28cfe5);

}
}return this;

},'toggleClass':function(_0x296c39,_0x4aa8f8){
var _0x3df547=typeof _0x296c39;
return'boolean'==typeof _0x4aa8f8&&'string'===_0x3df547?_0x4aa8f8?this['addClass'](_0x296c39):this['removeClass'](_0x296c39):_0x5bf007['isFunction'](_0x296c39)?this['each'](function(_0x2573ff){
_0x5bf007(this)['toggleClass'](_0x296c39['call'](this,_0x2573ff,_0x2c5770(this),_0x4aa8f8),_0x4aa8f8);

}):this['each'](function(){
var _0x319ad6,_0x2d2126,_0x52b5cc,_0x2e026e;
if('string'===_0x3df547){
_0x2d2126=0x0,_0x52b5cc=_0x5bf007(this);
for(_0x2e026e=_0x296c39['match'](_0x19c8f4)||[];
_0x319ad6=_0x2e026e[_0x2d2126++];
)_0x52b5cc['hasClass'](_0x319ad6)?_0x52b5cc['removeClass'](_0x319ad6):_0x52b5cc['addClass'](_0x319ad6);

}else void 0x0!==_0x296c39&&'boolean'!==_0x3df547||(_0x319ad6=_0x2c5770(this),_0x319ad6&&_0x1357a8['set'](this,'__className__',_0x319ad6),this['setAttribute']&&this['setAttribute']('class',_0x319ad6||!0x1===_0x296c39?'':_0x1357a8['get'](this,'__className__')||''));

});

},'hasClass':function(_0x99b716){
var _0xbaaa1b,_0x4102a0=0x0;
for(_0x99b716='\x20'+_0x99b716+'\x20';
_0xbaaa1b=this[_0x4102a0++];
)if(0x1===_0xbaaa1b['nodeType']&&-0x1<('\x20'+_0xdd4c60(_0x2c5770(_0xbaaa1b))+'\x20')['indexOf'](_0x99b716))return!0x0;
return!0x1;

}
});
var _0x387af7=/\r/g;
_0x5bf007['fn']['extend']({
'val':function(_0x473362){
var _0x1aa53b,_0x6db033,_0x1344d3,_0x16a1ff=this[0x0];
if(arguments['length'])return _0x1344d3=_0x5bf007['isFunction'](_0x473362),this['each'](function(_0x5767e3){
var _0x5db7ae;
0x1===this['nodeType']&&(_0x5db7ae=_0x1344d3?_0x473362['call'](this,_0x5767e3,_0x5bf007(this)['val']()):_0x473362,null==_0x5db7ae?_0x5db7ae='':'number'==typeof _0x5db7ae?_0x5db7ae+='':Array['isArray'](_0x5db7ae)&&(_0x5db7ae=_0x5bf007['map'](_0x5db7ae,function(_0x4acb10){
return null==_0x4acb10?'':_0x4acb10+'';

})),_0x1aa53b=_0x5bf007['valHooks'][this['type']]||_0x5bf007['valHooks'][this['nodeName']['toLowerCase']()],_0x1aa53b&&'set'in _0x1aa53b&&void 0x0!==_0x1aa53b['set'](this,_0x5db7ae,'value')||(this['value']=_0x5db7ae));

});
if(_0x16a1ff)return _0x1aa53b=_0x5bf007['valHooks'][_0x16a1ff['type']]||_0x5bf007['valHooks'][_0x16a1ff['nodeName']['toLowerCase']()],_0x1aa53b&&'get'in _0x1aa53b&&void 0x0!==(_0x6db033=_0x1aa53b['get'](_0x16a1ff,'value'))?_0x6db033:(_0x6db033=_0x16a1ff['value'],'string'==typeof _0x6db033?_0x6db033['replace'](_0x387af7,''):null==_0x6db033?'':_0x6db033);

}
}),_0x5bf007['extend']({
'valHooks':{
'option':{
'get':function(_0x1fbb76){
var _0x51a870=_0x5bf007['find']['attr'](_0x1fbb76,'value');
return null!=_0x51a870?_0x51a870:_0xdd4c60(_0x5bf007['text'](_0x1fbb76));

}
},'select':{
'get':function(_0x47a63f){
var _0x4c47c1,_0x1345c9,_0x230672=_0x47a63f['options'],_0x1440e3=_0x47a63f['selectedIndex'],_0x382aeb='select-one'===_0x47a63f['type'],_0x40e4f1=_0x382aeb?null:[],_0x47d2f9=_0x382aeb?_0x1440e3+0x1:_0x230672['length'];
for(_0x1345c9=0x0>_0x1440e3?_0x47d2f9:_0x382aeb?_0x1440e3:0x0;
_0x1345c9<_0x47d2f9;
_0x1345c9++)if(_0x4c47c1=_0x230672[_0x1345c9],(_0x4c47c1['selected']||_0x1345c9===_0x1440e3)&&!_0x4c47c1['disabled']&&(!_0x4c47c1['parentNode']['disabled']||!_0x114d57(_0x4c47c1['parentNode'],'optgroup'))){
if(_0x47a63f=_0x5bf007(_0x4c47c1)['val'](),_0x382aeb)return _0x47a63f;
_0x40e4f1['push'](_0x47a63f);

}return _0x40e4f1;

},'set':function(_0x37b10a,_0x48c1e2){
for(var _0x269bd0,_0xe3a892,_0x578431=_0x37b10a['options'],_0x4858f7=_0x5bf007['makeArray'](_0x48c1e2),_0x4ee0af=_0x578431['length'];
_0x4ee0af--;
)_0xe3a892=_0x578431[_0x4ee0af],(_0xe3a892['selected']=-0x1<_0x5bf007['inArray'](_0x5bf007['valHooks']['option']['get'](_0xe3a892),_0x4858f7))&&(_0x269bd0=!0x0);
return _0x269bd0||(_0x37b10a['selectedIndex']=-0x1),_0x4858f7;

}
}
}
}),_0x5bf007['each'](['radio','checkbox'],function(){
_0x5bf007['valHooks'][this]={
'set':function(_0x4cce34,_0x5de54e){
if(Array['isArray'](_0x5de54e))return _0x4cce34['checked']=-0x1<_0x5bf007['inArray'](_0x5bf007(_0x4cce34)['val'](),_0x5de54e);

}
},_0x28c1cc['checkOn']||(_0x5bf007['valHooks'][this]['get']=function(_0x5d02a3){
return null===_0x5d02a3['getAttribute']('value')?'on':_0x5d02a3['value'];

});

});
var _0x2c57da=/^(?:focusinfocus|focusoutblur)$/;
_0x5bf007['extend'](_0x5bf007['event'],{
'trigger':function(_0x5b1435,_0x15306b,_0x24c4cf,_0x1a2939){
var _0x5e67d8,_0x3272ae,_0x1986d6,_0x42300a,_0x51ae93,_0x2ae202,_0x3890bf,_0x37fcd3=[_0x24c4cf||_0x57a940],_0x3f5fb7=_0x5ed8ff['call'](_0x5b1435,'type')?_0x5b1435['type']:_0x5b1435;
_0x5e67d8=_0x5ed8ff['call'](_0x5b1435,'namespace')?_0x5b1435['namespace']['split']('.'):[];
if(_0x3272ae=_0x1986d6=_0x24c4cf=_0x24c4cf||_0x57a940,0x3!==_0x24c4cf['nodeType']&&0x8!==_0x24c4cf['nodeType']&&!_0x2c57da['test'](_0x3f5fb7+_0x5bf007['event']['triggered'])&&(-0x1<_0x3f5fb7['indexOf']('.')&&(_0x5e67d8=_0x3f5fb7['split']('.'),_0x3f5fb7=_0x5e67d8['shift'](),_0x5e67d8['sort']()),_0x51ae93=0x0>_0x3f5fb7['indexOf'](':')&&'on'+_0x3f5fb7,_0x5b1435=_0x5b1435[_0x5bf007['expando']]?_0x5b1435:new _0x5bf007['Event'](_0x3f5fb7,'object'==typeof _0x5b1435&&_0x5b1435),_0x5b1435['isTrigger']=_0x1a2939?0x2:0x3,_0x5b1435['namespace']=_0x5e67d8['join']('.'),_0x5b1435['rnamespace']=_0x5b1435['namespace']?RegExp('(^|\x5c.)'+_0x5e67d8['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x5b1435['result']=void 0x0,_0x5b1435['target']||(_0x5b1435['target']=_0x24c4cf),_0x15306b=null==_0x15306b?[_0x5b1435]:_0x5bf007['makeArray'](_0x15306b,[_0x5b1435]),_0x3890bf=_0x5bf007['event']['special'][_0x3f5fb7]||{

},_0x1a2939||!_0x3890bf['trigger']||!0x1!==_0x3890bf['trigger']['apply'](_0x24c4cf,_0x15306b))){
if(!_0x1a2939&&!_0x3890bf['noBubble']&&!_0x5bf007['isWindow'](_0x24c4cf)){
_0x42300a=_0x3890bf['delegateType']||_0x3f5fb7;
for(_0x2c57da['test'](_0x42300a+_0x3f5fb7)||(_0x3272ae=_0x3272ae['parentNode']);
_0x3272ae;
_0x3272ae=_0x3272ae['parentNode'])_0x37fcd3['push'](_0x3272ae),_0x1986d6=_0x3272ae;
_0x1986d6===(_0x24c4cf['ownerDocument']||_0x57a940)&&_0x37fcd3['push'](_0x1986d6['defaultView']||_0x1986d6['parentWindow']||_0x403541);

}for(_0x5e67d8=0x0;
(_0x3272ae=_0x37fcd3[_0x5e67d8++])&&!_0x5b1435['isPropagationStopped']();
)_0x5b1435['type']=0x1<_0x5e67d8?_0x42300a:_0x3890bf['bindType']||_0x3f5fb7,(_0x2ae202=(_0x1357a8['get'](_0x3272ae,'events')||{

})[_0x5b1435['type']]&&_0x1357a8['get'](_0x3272ae,'handle'))&&_0x2ae202['apply'](_0x3272ae,_0x15306b),(_0x2ae202=_0x51ae93&&_0x3272ae[_0x51ae93])&&_0x2ae202['apply']&&_0x41e18a(_0x3272ae)&&(_0x5b1435['result']=_0x2ae202['apply'](_0x3272ae,_0x15306b),!0x1===_0x5b1435['result']&&_0x5b1435['preventDefault']());
return _0x5b1435['type']=_0x3f5fb7,_0x1a2939||_0x5b1435['isDefaultPrevented']()||_0x3890bf['_default']&&!0x1!==_0x3890bf['_default']['apply'](_0x37fcd3['pop'](),_0x15306b)||!_0x41e18a(_0x24c4cf)||_0x51ae93&&_0x5bf007['isFunction'](_0x24c4cf[_0x3f5fb7])&&!_0x5bf007['isWindow'](_0x24c4cf)&&(_0x1986d6=_0x24c4cf[_0x51ae93],_0x1986d6&&(_0x24c4cf[_0x51ae93]=null),_0x5bf007['event']['triggered']=_0x3f5fb7,_0x24c4cf[_0x3f5fb7](),_0x5bf007['event']['triggered']=void 0x0,_0x1986d6&&(_0x24c4cf[_0x51ae93]=_0x1986d6)),_0x5b1435['result'];

}
},'simulate':function(_0xd7d2b0,_0x124d8e,_0x3e747b){
_0xd7d2b0=_0x5bf007['extend'](new _0x5bf007['Event'](),_0x3e747b,{
'type':_0xd7d2b0,'isSimulated':!0x0
}),_0x5bf007['event']['trigger'](_0xd7d2b0,null,_0x124d8e);

}
}),_0x5bf007['fn']['extend']({
'trigger':function(_0x2d0a2d,_0x5d3577){
return this['each'](function(){
_0x5bf007['event']['trigger'](_0x2d0a2d,_0x5d3577,this);

});

},'triggerHandler':function(_0x43d7de,_0x2c4115){
var _0x40d19e=this[0x0];
if(_0x40d19e)return _0x5bf007['event']['trigger'](_0x43d7de,_0x2c4115,_0x40d19e,!0x0);

}
}),_0x5bf007['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x1958de,_0x5a7d1f){
_0x5bf007['fn'][_0x5a7d1f]=function(_0x9fb033,_0x343c20){
return 0x0<arguments['length']?this['on'](_0x5a7d1f,null,_0x9fb033,_0x343c20):this['trigger'](_0x5a7d1f);

};

}),_0x5bf007['fn']['extend']({
'hover':function(_0x38f92e,_0x2b5195){
return this['mouseenter'](_0x38f92e)['mouseleave'](_0x2b5195||_0x38f92e);

}
}),_0x28c1cc['focusin']='onfocusin'in _0x403541,_0x28c1cc['focusin']||_0x5bf007['each']({
'focus':'focusin','blur':'focusout'
},function(_0x56d6fb,_0x112d74){
var _0x4a2a28=function(_0x3064b1){
_0x5bf007['event']['simulate'](_0x112d74,_0x3064b1['target'],_0x5bf007['event']['fix'](_0x3064b1));

};
_0x5bf007['event']['special'][_0x112d74]={
'setup':function(){
var _0x34ef4d=this['ownerDocument']||this,_0x219cd2=_0x1357a8['access'](_0x34ef4d,_0x112d74);
_0x219cd2||_0x34ef4d['addEventListener'](_0x56d6fb,_0x4a2a28,!0x0),_0x1357a8['access'](_0x34ef4d,_0x112d74,(_0x219cd2||0x0)+0x1);

},'teardown':function(){
var _0x8b52a2=this['ownerDocument']||this,_0x1b688b=_0x1357a8['access'](_0x8b52a2,_0x112d74)-0x1;
_0x1b688b?_0x1357a8['access'](_0x8b52a2,_0x112d74,_0x1b688b):(_0x8b52a2['removeEventListener'](_0x56d6fb,_0x4a2a28,!0x0),_0x1357a8['remove'](_0x8b52a2,_0x112d74));

}
};

});
var _0xd1e4cc=_0x403541['location'],_0xe22e9f=_0x5bf007['now'](),_0x42b476=/\?/;
_0x5bf007['parseXML']=function(_0x35ba72){
var _0x137559;
if(!_0x35ba72||'string'!=typeof _0x35ba72)return null;
try{
_0x137559=new _0x403541['DOMParser']()['parseFromString'](_0x35ba72,'text/xml');

}catch(_0x2503f5){
_0x137559=void 0x0;

}return _0x137559&&!_0x137559['getElementsByTagName']('parsererror')['length']||_0x5bf007['error']('Invalid\x20XML:\x20'+_0x35ba72),_0x137559;

};
var _0x2b593d=/\[\]$/,_0xb2f1f7=/\r?\n/g,_0x4d0cd1=/^(?:submit|button|image|reset|file)$/i,_0x181d3b=/^(?:input|select|textarea|keygen)/i;
_0x5bf007['param']=function(_0x276614,_0x57f28b){
var _0x178e6a,_0x36c038=[],_0x9a9fa6=function(_0x10e789,_0x335040){
var _0x327edf=_0x5bf007['isFunction'](_0x335040)?_0x335040():_0x335040;
_0x36c038[_0x36c038['length']]=encodeURIComponent(_0x10e789)+'='+encodeURIComponent(null==_0x327edf?'':_0x327edf);

};
if(Array['isArray'](_0x276614)||_0x276614['jquery']&&!_0x5bf007['isPlainObject'](_0x276614))_0x5bf007['each'](_0x276614,function(){
_0x9a9fa6(this['name'],this['value']);

});
else{
for(_0x178e6a in _0x276614)_0x4fe124(_0x178e6a,_0x276614[_0x178e6a],_0x57f28b,_0x9a9fa6);

}return _0x36c038['join']('&');

},_0x5bf007['fn']['extend']({
'serialize':function(){
return _0x5bf007['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x43f58a=_0x5bf007['prop'](this,'elements');
return _0x43f58a?_0x5bf007['makeArray'](_0x43f58a):this;

})['filter'](function(){
var _0x369091=this['type'];
return this['name']&&!_0x5bf007(this)['is'](':disabled')&&_0x181d3b['test'](this['nodeName'])&&!_0x4d0cd1['test'](_0x369091)&&(this['checked']||!_0x31c090['test'](_0x369091));

})['map'](function(_0x476052,_0x4fb2ea){
var _0x22c482=_0x5bf007(this)['val']();
return null==_0x22c482?null:Array['isArray'](_0x22c482)?_0x5bf007['map'](_0x22c482,function(_0x1470d5){
return{
'name':_0x4fb2ea['name'],'value':_0x1470d5['replace'](_0xb2f1f7,'\x0d\x0a')
};

}):{
'name':_0x4fb2ea['name'],'value':_0x22c482['replace'](_0xb2f1f7,'\x0d\x0a')
};

})['get']();

}
});
var _0x28bca0=/%20/g,_0x2f13ac=/#.*$/,_0x23903d=/([?&])_=[^&]*/,_0x2fd99f=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x279b17=/^(?:GET|HEAD)$/,_0x4cec08=/^\/\//,_0x25c990={

},_0x28aaf2={

},_0x9036f9='*/'['concat']('*'),_0x3c3073=_0x57a940['createElement']('a');
_0x3c3073['href']=_0xd1e4cc['href'],_0x5bf007['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0xd1e4cc['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0xd1e4cc['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x9036f9,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x5bf007['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x50d27b,_0x1d572f){
return _0x1d572f?_0x24c2d2(_0x24c2d2(_0x50d27b,_0x5bf007['ajaxSettings']),_0x1d572f):_0x24c2d2(_0x5bf007['ajaxSettings'],_0x50d27b);

},'ajaxPrefilter':_0x47c7e5(_0x25c990),'ajaxTransport':_0x47c7e5(_0x28aaf2),'ajax':function(_0x538ead,_0x3c1cd4){
function _0x25262d(_0x5308e1,_0x1b760a,_0x5e8a2f,_0x4e6f67){
var _0x5f857c,_0x348b54,_0x30980c,_0x45223e,_0x576839=_0x1b760a;
if(!_0xffc340){
_0xffc340=!0x0,_0x1c26c1&&_0x403541['clearTimeout'](_0x1c26c1),_0x13ad1a=void 0x0,_0x14a2bc=_0x4e6f67||'',_0x19fb77['readyState']=0x0<_0x5308e1?0x4:0x0,_0x4e6f67=0xc8<=_0x5308e1&&0x12c>_0x5308e1||0x130===_0x5308e1;
if(_0x5e8a2f){
_0x30980c=_0x4d3df5;
for(var _0xcf9748=_0x19fb77,_0x431820,_0x2ad3c5,_0x1c9429,_0x33eddb,_0x377eb2=_0x30980c['contents'],_0x2eb204=_0x30980c['dataTypes'];
'*'===_0x2eb204[0x0];
)_0x2eb204['shift'](),void 0x0===_0x431820&&(_0x431820=_0x30980c['mimeType']||_0xcf9748['getResponseHeader']('Content-Type'));
if(_0x431820){
for(_0x2ad3c5 in _0x377eb2)if(_0x377eb2[_0x2ad3c5]&&_0x377eb2[_0x2ad3c5]['test'](_0x431820)){
_0x2eb204['unshift'](_0x2ad3c5);
break;

}
}if(_0x2eb204[0x0]in _0x5e8a2f)_0x1c9429=_0x2eb204[0x0];
else{
for(_0x2ad3c5 in _0x5e8a2f){
if(!_0x2eb204[0x0]||_0x30980c['converters'][_0x2ad3c5+'\x20'+_0x2eb204[0x0]]){
_0x1c9429=_0x2ad3c5;
break;

}_0x33eddb||(_0x33eddb=_0x2ad3c5);

}_0x1c9429=_0x1c9429||_0x33eddb;

}_0x30980c=_0x5e8a2f=_0x1c9429?(_0x1c9429!==_0x2eb204[0x0]&&_0x2eb204['unshift'](_0x1c9429),_0x5e8a2f[_0x1c9429]):void 0x0;

}var _0x4fd5e5;
_0x1ea113:{
_0x5e8a2f=_0x4d3df5,_0x431820=_0x30980c,_0x2ad3c5=_0x19fb77,_0x1c9429=_0x4e6f67;
var _0x451bde,_0x5ce9a0,_0x53cbb5;
_0x30980c={

},_0xcf9748=_0x5e8a2f['dataTypes']['slice']();
if(_0xcf9748[0x1]){
for(_0x451bde in _0x5e8a2f['converters'])_0x30980c[_0x451bde['toLowerCase']()]=_0x5e8a2f['converters'][_0x451bde];

}for(_0x33eddb=_0xcf9748['shift']();
_0x33eddb;
)if(_0x5e8a2f['responseFields'][_0x33eddb]&&(_0x2ad3c5[_0x5e8a2f['responseFields'][_0x33eddb]]=_0x431820),!_0x53cbb5&&_0x1c9429&&_0x5e8a2f['dataFilter']&&(_0x431820=_0x5e8a2f['dataFilter'](_0x431820,_0x5e8a2f['dataType'])),_0x53cbb5=_0x33eddb,_0x33eddb=_0xcf9748['shift']()){
if('*'===_0x33eddb)_0x33eddb=_0x53cbb5;
else{
if('*'!==_0x53cbb5&&_0x53cbb5!==_0x33eddb){
if(_0x451bde=_0x30980c[_0x53cbb5+'\x20'+_0x33eddb]||_0x30980c['*\x20'+_0x33eddb],!_0x451bde){
for(_0x4fd5e5 in _0x30980c)if(_0x5ce9a0=_0x4fd5e5['split']('\x20'),_0x5ce9a0[0x1]===_0x33eddb&&(_0x451bde=_0x30980c[_0x53cbb5+'\x20'+_0x5ce9a0[0x0]]||_0x30980c['*\x20'+_0x5ce9a0[0x0]])){
!0x0===_0x451bde?_0x451bde=_0x30980c[_0x4fd5e5]:!0x0!==_0x30980c[_0x4fd5e5]&&(_0x33eddb=_0x5ce9a0[0x0],_0xcf9748['unshift'](_0x5ce9a0[0x1]));
break;

}
}if(!0x0!==_0x451bde){
if(_0x451bde&&_0x5e8a2f['throws'])_0x431820=_0x451bde(_0x431820);
else try{
_0x431820=_0x451bde(_0x431820);

}catch(_0x1bebba){
_0x4fd5e5={
'state':'parsererror','error':_0x451bde?_0x1bebba:'No\x20conversion\x20from\x20'+_0x53cbb5+'\x20to\x20'+_0x33eddb
};
break _0x1ea113;

}
}
}
}
}_0x4fd5e5={
'state':'success','data':_0x431820
};

}_0x30980c=_0x4fd5e5,_0x4e6f67?(_0x4d3df5['ifModified']&&(_0x45223e=_0x19fb77['getResponseHeader']('Last-Modified'),_0x45223e&&(_0x5bf007['lastModified'][_0x41964d]=_0x45223e),_0x45223e=_0x19fb77['getResponseHeader']('etag'),_0x45223e&&(_0x5bf007['etag'][_0x41964d]=_0x45223e)),0xcc===_0x5308e1||'HEAD'===_0x4d3df5['type']?_0x576839='nocontent':0x130===_0x5308e1?_0x576839='notmodified':(_0x576839=_0x30980c['state'],_0x5f857c=_0x30980c['data'],_0x348b54=_0x30980c['error'],_0x4e6f67=!_0x348b54)):(_0x348b54=_0x576839,!_0x5308e1&&_0x576839||(_0x576839='error',0x0>_0x5308e1&&(_0x5308e1=0x0))),_0x19fb77['status']=_0x5308e1,_0x19fb77['statusText']=(_0x1b760a||_0x576839)+'',_0x4e6f67?_0xaaedea['resolveWith'](_0x558c5a,[_0x5f857c,_0x576839,_0x19fb77]):_0xaaedea['rejectWith'](_0x558c5a,[_0x19fb77,_0x576839,_0x348b54]),_0x19fb77['statusCode'](_0x40431e),_0x40431e=void 0x0,_0x3db09e&&_0x20b68a['trigger'](_0x4e6f67?'ajaxSuccess':'ajaxError',[_0x19fb77,_0x4d3df5,_0x4e6f67?_0x5f857c:_0x348b54]),_0x5ad9ba['fireWith'](_0x558c5a,[_0x19fb77,_0x576839]),_0x3db09e&&(_0x20b68a['trigger']('ajaxComplete',[_0x19fb77,_0x4d3df5]),--_0x5bf007['active']||_0x5bf007['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x538ead&&(_0x3c1cd4=_0x538ead,_0x538ead=void 0x0),_0x3c1cd4=_0x3c1cd4||{

};
var _0x13ad1a,_0x41964d,_0x14a2bc,_0x4fbed3,_0x1c26c1,_0x2ecbbb,_0xffc340,_0x3db09e,_0x10f51f,_0x38ec14,_0x4d3df5=_0x5bf007['ajaxSetup']({

},_0x3c1cd4),_0x558c5a=_0x4d3df5['context']||_0x4d3df5,_0x20b68a=_0x4d3df5['context']&&(_0x558c5a['nodeType']||_0x558c5a['jquery'])?_0x5bf007(_0x558c5a):_0x5bf007['event'],_0xaaedea=_0x5bf007['Deferred'](),_0x5ad9ba=_0x5bf007['Callbacks']('once\x20memory'),_0x40431e=_0x4d3df5['statusCode']||{

},_0x5beb0d={

},_0x59d62b={

},_0x319958='canceled',_0x19fb77={
'readyState':0x0,'getResponseHeader':function(_0x1810cf){
var _0x333052;
if(_0xffc340){
if(!_0x4fbed3){
for(_0x4fbed3={

};
_0x333052=_0x2fd99f['exec'](_0x14a2bc);
)_0x4fbed3[_0x333052[0x1]['toLowerCase']()]=_0x333052[0x2];

}_0x333052=_0x4fbed3[_0x1810cf['toLowerCase']()];

}return null==_0x333052?null:_0x333052;

},'getAllResponseHeaders':function(){
return _0xffc340?_0x14a2bc:null;

},'setRequestHeader':function(_0x2f7be4,_0x4c7285){
return null==_0xffc340&&(_0x2f7be4=_0x59d62b[_0x2f7be4['toLowerCase']()]=_0x59d62b[_0x2f7be4['toLowerCase']()]||_0x2f7be4,_0x5beb0d[_0x2f7be4]=_0x4c7285),this;

},'overrideMimeType':function(_0x394f29){
return null==_0xffc340&&(_0x4d3df5['mimeType']=_0x394f29),this;

},'statusCode':function(_0x5761a4){
var _0x4acae4;
if(_0x5761a4){
if(_0xffc340)_0x19fb77['always'](_0x5761a4[_0x19fb77['status']]);
else{
for(_0x4acae4 in _0x5761a4)_0x40431e[_0x4acae4]=[_0x40431e[_0x4acae4],_0x5761a4[_0x4acae4]];

}
}return this;

},'abort':function(_0x3d51bc){
return _0x3d51bc=_0x3d51bc||_0x319958,(_0x13ad1a&&_0x13ad1a['abort'](_0x3d51bc),_0x25262d(0x0,_0x3d51bc),this);

}
};
if(_0xaaedea['promise'](_0x19fb77),_0x4d3df5['url']=((_0x538ead||_0x4d3df5['url']||_0xd1e4cc['href'])+'')['replace'](_0x4cec08,_0xd1e4cc['protocol']+'//'),_0x4d3df5['type']=_0x3c1cd4['method']||_0x3c1cd4['type']||_0x4d3df5['method']||_0x4d3df5['type'],_0x4d3df5['dataTypes']=(_0x4d3df5['dataType']||'*')['toLowerCase']()['match'](_0x19c8f4)||[''],null==_0x4d3df5['crossDomain']){
_0x2ecbbb=_0x57a940['createElement']('a');
try{
_0x2ecbbb['href']=_0x4d3df5['url'],_0x2ecbbb['href']=_0x2ecbbb['href'],_0x4d3df5['crossDomain']=_0x3c3073['protocol']+'//'+_0x3c3073['host']!=_0x2ecbbb['protocol']+'//'+_0x2ecbbb['host'];

}catch(_0x2ee9a7){
_0x4d3df5['crossDomain']=!0x0;

}
}if(_0x4d3df5['data']&&_0x4d3df5['processData']&&'string'!=typeof _0x4d3df5['data']&&(_0x4d3df5['data']=_0x5bf007['param'](_0x4d3df5['data'],_0x4d3df5['traditional'])),_0x578613(_0x25c990,_0x4d3df5,_0x3c1cd4,_0x19fb77),_0xffc340)return _0x19fb77;
(_0x3db09e=_0x5bf007['event']&&_0x4d3df5['global'])&&0x0===_0x5bf007['active']++&&_0x5bf007['event']['trigger']('ajaxStart'),_0x4d3df5['type']=_0x4d3df5['type']['toUpperCase'](),_0x4d3df5['hasContent']=!_0x279b17['test'](_0x4d3df5['type']),_0x41964d=_0x4d3df5['url']['replace'](_0x2f13ac,''),_0x4d3df5['hasContent']?_0x4d3df5['data']&&_0x4d3df5['processData']&&0x0===(_0x4d3df5['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x4d3df5['data']=_0x4d3df5['data']['replace'](_0x28bca0,'+')):(_0x38ec14=_0x4d3df5['url']['slice'](_0x41964d['length']),_0x4d3df5['data']&&(_0x41964d+=(_0x42b476['test'](_0x41964d)?'&':'?')+_0x4d3df5['data'],delete _0x4d3df5['data']),!0x1===_0x4d3df5['cache']&&(_0x41964d=_0x41964d['replace'](_0x23903d,'$1'),_0x38ec14=(_0x42b476['test'](_0x41964d)?'&':'?')+'_='+_0xe22e9f++ +_0x38ec14),_0x4d3df5['url']=_0x41964d+_0x38ec14),_0x4d3df5['ifModified']&&(_0x5bf007['lastModified'][_0x41964d]&&_0x19fb77['setRequestHeader']('If-Modified-Since',_0x5bf007['lastModified'][_0x41964d]),_0x5bf007['etag'][_0x41964d]&&_0x19fb77['setRequestHeader']('If-None-Match',_0x5bf007['etag'][_0x41964d])),(_0x4d3df5['data']&&_0x4d3df5['hasContent']&&!0x1!==_0x4d3df5['contentType']||_0x3c1cd4['contentType'])&&_0x19fb77['setRequestHeader']('Content-Type',_0x4d3df5['contentType']),_0x19fb77['setRequestHeader']('Accept',_0x4d3df5['dataTypes'][0x0]&&_0x4d3df5['accepts'][_0x4d3df5['dataTypes'][0x0]]?_0x4d3df5['accepts'][_0x4d3df5['dataTypes'][0x0]]+('*'!==_0x4d3df5['dataTypes'][0x0]?',\x20'+_0x9036f9+';
\x20q=0.01':''):_0x4d3df5['accepts']['*']);
for(_0x10f51f in _0x4d3df5['headers'])_0x19fb77['setRequestHeader'](_0x10f51f,_0x4d3df5['headers'][_0x10f51f]);
if(_0x4d3df5['beforeSend']&&(!0x1===_0x4d3df5['beforeSend']['call'](_0x558c5a,_0x19fb77,_0x4d3df5)||_0xffc340))return _0x19fb77['abort']();
if(_0x319958='abort',_0x5ad9ba['add'](_0x4d3df5['complete']),_0x19fb77['done'](_0x4d3df5['success']),_0x19fb77['fail'](_0x4d3df5['error']),_0x13ad1a=_0x578613(_0x28aaf2,_0x4d3df5,_0x3c1cd4,_0x19fb77)){
if(_0x19fb77['readyState']=0x1,_0x3db09e&&_0x20b68a['trigger']('ajaxSend',[_0x19fb77,_0x4d3df5]),_0xffc340)return _0x19fb77;
_0x4d3df5['async']&&0x0<_0x4d3df5['timeout']&&(_0x1c26c1=_0x403541['setTimeout'](function(){
_0x19fb77['abort']('timeout');

},_0x4d3df5['timeout']));
try{
_0xffc340=!0x1,_0x13ad1a['send'](_0x5beb0d,_0x25262d);

}catch(_0x5e3330){
if(_0xffc340)throw _0x5e3330;
_0x25262d(-0x1,_0x5e3330);

}
}else _0x25262d(-0x1,'No\x20Transport');
return _0x19fb77;

},'getJSON':function(_0x2df501,_0x23deb8,_0x236f18){
return _0x5bf007['get'](_0x2df501,_0x23deb8,_0x236f18,'json');

},'getScript':function(_0x3029fa,_0x715e64){
return _0x5bf007['get'](_0x3029fa,void 0x0,_0x715e64,'script');

}
}),_0x5bf007['each'](['get','post'],function(_0x2329f8,_0x1db910){
_0x5bf007[_0x1db910]=function(_0x23eba3,_0x4930bd,_0x49813c,_0xab496f){
return _0x5bf007['isFunction'](_0x4930bd)&&(_0xab496f=_0xab496f||_0x49813c,_0x49813c=_0x4930bd,_0x4930bd=void 0x0),_0x5bf007['ajax'](_0x5bf007['extend']({
'url':_0x23eba3,'type':_0x1db910,'dataType':_0xab496f,'data':_0x4930bd,'success':_0x49813c
},_0x5bf007['isPlainObject'](_0x23eba3)&&_0x23eba3));

};

}),_0x5bf007['_evalUrl']=function(_0x201185){
return _0x5bf007['ajax']({
'url':_0x201185,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x5bf007['fn']['extend']({
'wrapAll':function(_0x36782a){
var _0xb8c7e8;
return this[0x0]&&(_0x5bf007['isFunction'](_0x36782a)&&(_0x36782a=_0x36782a['call'](this[0x0])),_0xb8c7e8=_0x5bf007(_0x36782a,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0xb8c7e8['insertBefore'](this[0x0]),_0xb8c7e8['map'](function(){
for(var _0x432b92=this;
_0x432b92['firstElementChild'];
)_0x432b92=_0x432b92['firstElementChild'];
return _0x432b92;

})['append'](this)),this;

},'wrapInner':function(_0x518533){
return _0x5bf007['isFunction'](_0x518533)?this['each'](function(_0x472edc){
_0x5bf007(this)['wrapInner'](_0x518533['call'](this,_0x472edc));

}):this['each'](function(){
var _0x141e11=_0x5bf007(this),_0x29d329=_0x141e11['contents']();
_0x29d329['length']?_0x29d329['wrapAll'](_0x518533):_0x141e11['append'](_0x518533);

});

},'wrap':function(_0x22baf4){
var _0x26518d=_0x5bf007['isFunction'](_0x22baf4);
return this['each'](function(_0x4cb2ef){
_0x5bf007(this)['wrapAll'](_0x26518d?_0x22baf4['call'](this,_0x4cb2ef):_0x22baf4);

});

},'unwrap':function(_0x2d8867){
return this['parent'](_0x2d8867)['not']('body')['each'](function(){
_0x5bf007(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x5bf007['expr']['pseudos']['hidden']=function(_0x584395){
return!_0x5bf007['expr']['pseudos']['visible'](_0x584395);

},_0x5bf007['expr']['pseudos']['visible']=function(_0x10a3aa){
return!(!_0x10a3aa['offsetWidth']&&!_0x10a3aa['offsetHeight']&&!_0x10a3aa['getClientRects']()['length']);

},_0x5bf007['ajaxSettings']['xhr']=function(){
try{
return new _0x403541['XMLHttpRequest']();

}catch(_0x52c61f){

}
};
var _0x434282={
'0':0xc8,0x4c7:0xcc
},_0x2f3cad=_0x5bf007['ajaxSettings']['xhr']();
_0x28c1cc['cors']=!!_0x2f3cad&&'withCredentials'in _0x2f3cad,_0x28c1cc['ajax']=_0x2f3cad=!!_0x2f3cad,_0x5bf007['ajaxTransport'](function(_0x2bd3bd){
var _0x1518e2,_0x31bcb4;
if(_0x28c1cc['cors']||_0x2f3cad&&!_0x2bd3bd['crossDomain'])return{
'send':function(_0x5ead16,_0x4ad60e){
var _0x25151c,_0x2587b3=_0x2bd3bd['xhr']();
if(_0x2587b3['open'](_0x2bd3bd['type'],_0x2bd3bd['url'],_0x2bd3bd['async'],_0x2bd3bd['username'],_0x2bd3bd['password']),_0x2bd3bd['xhrFields']){
for(_0x25151c in _0x2bd3bd['xhrFields'])_0x2587b3[_0x25151c]=_0x2bd3bd['xhrFields'][_0x25151c];

}_0x2bd3bd['mimeType']&&_0x2587b3['overrideMimeType']&&_0x2587b3['overrideMimeType'](_0x2bd3bd['mimeType']),_0x2bd3bd['crossDomain']||_0x5ead16['X-Requested-With']||(_0x5ead16['X-Requested-With']='XMLHttpRequest');
for(_0x25151c in _0x5ead16)_0x2587b3['setRequestHeader'](_0x25151c,_0x5ead16[_0x25151c]);
_0x1518e2=function(_0xd9416f){
return function(){
_0x1518e2&&(_0x1518e2=_0x31bcb4=_0x2587b3['onload']=_0x2587b3['onerror']=_0x2587b3['onabort']=_0x2587b3['onreadystatechange']=null,'abort'===_0xd9416f?_0x2587b3['abort']():'error'===_0xd9416f?'number'!=typeof _0x2587b3['status']?_0x4ad60e(0x0,'error'):_0x4ad60e(_0x2587b3['status'],_0x2587b3['statusText']):_0x4ad60e(_0x434282[_0x2587b3['status']]||_0x2587b3['status'],_0x2587b3['statusText'],'text'!==(_0x2587b3['responseType']||'text')||'string'!=typeof _0x2587b3['responseText']?{
'binary':_0x2587b3['response']
}:{
'text':_0x2587b3['responseText']
},_0x2587b3['getAllResponseHeaders']()));

};

},_0x2587b3['onload']=_0x1518e2(),_0x31bcb4=_0x2587b3['onerror']=_0x1518e2('error'),void 0x0!==_0x2587b3['onabort']?_0x2587b3['onabort']=_0x31bcb4:_0x2587b3['onreadystatechange']=function(){
0x4===_0x2587b3['readyState']&&_0x403541['setTimeout'](function(){
_0x1518e2&&_0x31bcb4();

});

},_0x1518e2=_0x1518e2('abort');
try{
_0x2587b3['send'](_0x2bd3bd['hasContent']&&_0x2bd3bd['data']||null);

}catch(_0x11bc12){
if(_0x1518e2)throw _0x11bc12;

}
},'abort':function(){
_0x1518e2&&_0x1518e2();

}
};

}),_0x5bf007['ajaxPrefilter'](function(_0x581f67){
_0x581f67['crossDomain']&&(_0x581f67['contents']['script']=!0x1);

}),_0x5bf007['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x33bc8a){
return _0x5bf007['globalEval'](_0x33bc8a),_0x33bc8a;

}
}
}),_0x5bf007['ajaxPrefilter']('script',function(_0x4834f6){
void 0x0===_0x4834f6['cache']&&(_0x4834f6['cache']=!0x1),_0x4834f6['crossDomain']&&(_0x4834f6['type']='GET');

}),_0x5bf007['ajaxTransport']('script',function(_0x1eca65){
if(_0x1eca65['crossDomain']){
var _0x352acd,_0x4bc7b2;
return{
'send':function(_0x46de5e,_0x1ac305){
_0x352acd=_0x5bf007('<script>')['prop']({
'charset':_0x1eca65['scriptCharset'],'src':_0x1eca65['url']
})['on']('load\x20error',_0x4bc7b2=function(_0x248492){
_0x352acd['remove'](),_0x4bc7b2=null,_0x248492&&_0x1ac305('error'===_0x248492['type']?0x194:0xc8,_0x248492['type']);

}),_0x57a940['head']['appendChild'](_0x352acd[0x0]);

},'abort':function(){
_0x4bc7b2&&_0x4bc7b2();

}
};

}
});
var _0x28ca99=[],_0xcff8f5=/(=)\?(?=&|$)|\?\?/;
_0x5bf007['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x2bcd32=_0x28ca99['pop']()||_0x5bf007['expando']+'_'+_0xe22e9f++;
return this[_0x2bcd32]=!0x0,_0x2bcd32;

}
}),_0x5bf007['ajaxPrefilter']('json\x20jsonp',function(_0xbb6b1e,_0x4d884d,_0x2df630){
var _0x5b5c9c,_0x10f803,_0x2f4f55,_0x44fcf7=!0x1!==_0xbb6b1e['jsonp']&&(_0xcff8f5['test'](_0xbb6b1e['url'])?'url':'string'==typeof _0xbb6b1e['data']&&0x0===(_0xbb6b1e['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0xcff8f5['test'](_0xbb6b1e['data'])&&'data');
if(_0x44fcf7||'jsonp'===_0xbb6b1e['dataTypes'][0x0])return _0x5b5c9c=_0xbb6b1e['jsonpCallback']=_0x5bf007['isFunction'](_0xbb6b1e['jsonpCallback'])?_0xbb6b1e['jsonpCallback']():_0xbb6b1e['jsonpCallback'],_0x44fcf7?_0xbb6b1e[_0x44fcf7]=_0xbb6b1e[_0x44fcf7]['replace'](_0xcff8f5,'$1'+_0x5b5c9c):!0x1!==_0xbb6b1e['jsonp']&&(_0xbb6b1e['url']+=(_0x42b476['test'](_0xbb6b1e['url'])?'&':'?')+_0xbb6b1e['jsonp']+'='+_0x5b5c9c),_0xbb6b1e['converters']['script\x20json']=function(){
return _0x2f4f55||_0x5bf007['error'](_0x5b5c9c+'\x20was\x20not\x20called'),_0x2f4f55[0x0];

},_0xbb6b1e['dataTypes'][0x0]='json',_0x10f803=_0x403541[_0x5b5c9c],_0x403541[_0x5b5c9c]=function(){
_0x2f4f55=arguments;

},_0x2df630['always'](function(){
void 0x0===_0x10f803?_0x5bf007(_0x403541)['removeProp'](_0x5b5c9c):_0x403541[_0x5b5c9c]=_0x10f803,_0xbb6b1e[_0x5b5c9c]&&(_0xbb6b1e['jsonpCallback']=_0x4d884d['jsonpCallback'],_0x28ca99['push'](_0x5b5c9c)),_0x2f4f55&&_0x5bf007['isFunction'](_0x10f803)&&_0x10f803(_0x2f4f55[0x0]),_0x2f4f55=_0x10f803=void 0x0;

}),'script';

});
var _0x2cddc2=_0x28c1cc,_0x32130d,_0x4d14dd=_0x57a940['implementation']['createHTMLDocument']('')['body'];
_0x32130d=(_0x4d14dd['innerHTML']='<form></form><form></form>',0x2===_0x4d14dd['childNodes']['length']),_0x2cddc2['createHTMLDocument']=_0x32130d,_0x5bf007['parseHTML']=function(_0x3c13ef,_0x2c9909,_0xbb438f){
if('string'!=typeof _0x3c13ef)return[];
'boolean'==typeof _0x2c9909&&(_0xbb438f=_0x2c9909,_0x2c9909=!0x1);
var _0x12e6a3,_0x23419b,_0x1b8e4b;
return _0x2c9909||(_0x28c1cc['createHTMLDocument']?(_0x2c9909=_0x57a940['implementation']['createHTMLDocument'](''),_0x12e6a3=_0x2c9909['createElement']('base'),_0x12e6a3['href']=_0x57a940['location']['href'],_0x2c9909['head']['appendChild'](_0x12e6a3)):_0x2c9909=_0x57a940),_0x23419b=_0x298fea['exec'](_0x3c13ef),_0x1b8e4b=!_0xbb438f&&[],_0x23419b?[_0x2c9909['createElement'](_0x23419b[0x1])]:(_0x23419b=_0x270fdf([_0x3c13ef],_0x2c9909,_0x1b8e4b),_0x1b8e4b&&_0x1b8e4b['length']&&_0x5bf007(_0x1b8e4b)['remove'](),_0x5bf007['merge']([],_0x23419b['childNodes']));

},_0x5bf007['fn']['load']=function(_0x4116d8,_0x3263e8,_0x51ddd7){
var _0x502060,_0x3d3675,_0x460671,_0x5c0537=this,_0x4ed04c=_0x4116d8['indexOf']('\x20');
return-0x1<_0x4ed04c&&(_0x502060=_0xdd4c60(_0x4116d8['slice'](_0x4ed04c)),_0x4116d8=_0x4116d8['slice'](0x0,_0x4ed04c)),_0x5bf007['isFunction'](_0x3263e8)?(_0x51ddd7=_0x3263e8,_0x3263e8=void 0x0):_0x3263e8&&'object'==typeof _0x3263e8&&(_0x3d3675='POST'),0x0<_0x5c0537['length']&&_0x5bf007['ajax']({
'url':_0x4116d8,'type':_0x3d3675||'GET','dataType':'html','data':_0x3263e8
})['done'](function(_0x2a7357){
_0x460671=arguments,_0x5c0537['html'](_0x502060?_0x5bf007('<div>')['append'](_0x5bf007['parseHTML'](_0x2a7357))['find'](_0x502060):_0x2a7357);

})['always'](_0x51ddd7&&function(_0x31d9a2,_0x1ed2c8){
_0x5c0537['each'](function(){
_0x51ddd7['apply'](this,_0x460671||[_0x31d9a2['responseText'],_0x1ed2c8,_0x31d9a2]);

});

}),this;

},_0x5bf007['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x7451f9,_0x2b893f){
_0x5bf007['fn'][_0x2b893f]=function(_0x5d7664){
return this['on'](_0x2b893f,_0x5d7664);

};

}),_0x5bf007['expr']['pseudos']['animated']=function(_0x4eb625){
return _0x5bf007['grep'](_0x5bf007['timers'],function(_0x90182b){
return _0x4eb625===_0x90182b['elem'];

})['length'];

},_0x5bf007['offset']={
'setOffset':function(_0x17b4d5,_0x233ba3,_0x7495c6){
var _0x4e0ece,_0x11c5bf,_0x1aeebd,_0x557627,_0x44378c,_0x3572ab,_0x551df9=_0x5bf007['css'](_0x17b4d5,'position'),_0x76e9a2=_0x5bf007(_0x17b4d5),_0x40d042={

};
'static'===_0x551df9&&(_0x17b4d5['style']['position']='relative'),_0x44378c=_0x76e9a2['offset'](),_0x1aeebd=_0x5bf007['css'](_0x17b4d5,'top'),_0x3572ab=_0x5bf007['css'](_0x17b4d5,'left'),('absolute'===_0x551df9||'fixed'===_0x551df9)&&-0x1<(_0x1aeebd+_0x3572ab)['indexOf']('auto')?(_0x4e0ece=_0x76e9a2['position'](),_0x557627=_0x4e0ece['top'],_0x11c5bf=_0x4e0ece['left']):(_0x557627=parseFloat(_0x1aeebd)||0x0,_0x11c5bf=parseFloat(_0x3572ab)||0x0),_0x5bf007['isFunction'](_0x233ba3)&&(_0x233ba3=_0x233ba3['call'](_0x17b4d5,_0x7495c6,_0x5bf007['extend']({

},_0x44378c))),null!=_0x233ba3['top']&&(_0x40d042['top']=_0x233ba3['top']-_0x44378c['top']+_0x557627),null!=_0x233ba3['left']&&(_0x40d042['left']=_0x233ba3['left']-_0x44378c['left']+_0x11c5bf),'using'in _0x233ba3?_0x233ba3['using']['call'](_0x17b4d5,_0x40d042):_0x76e9a2['css'](_0x40d042);

}
},_0x5bf007['fn']['extend']({
'offset':function(_0x4c156b){
if(arguments['length'])return void 0x0===_0x4c156b?this:this['each'](function(_0x1a4c23){
_0x5bf007['offset']['setOffset'](this,_0x4c156b,_0x1a4c23);

});
var _0x19a270,_0xf2606c,_0x10214e,_0x11b215,_0x51ef6d=this[0x0];
if(_0x51ef6d)return _0x51ef6d['getClientRects']()['length']?(_0x10214e=_0x51ef6d['getBoundingClientRect'](),_0x19a270=_0x51ef6d['ownerDocument'],_0xf2606c=_0x19a270['documentElement'],_0x11b215=_0x19a270['defaultView'],{
'top':_0x10214e['top']+_0x11b215['pageYOffset']-_0xf2606c['clientTop'],'left':_0x10214e['left']+_0x11b215['pageXOffset']-_0xf2606c['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0xff41ad,_0x16bf8f,_0x4e1d75=this[0x0],_0x1373aa={
'top':0x0,'left':0x0
};
return'fixed'===_0x5bf007['css'](_0x4e1d75,'position')?_0x16bf8f=_0x4e1d75['getBoundingClientRect']():(_0xff41ad=this['offsetParent'](),_0x16bf8f=this['offset'](),_0x114d57(_0xff41ad[0x0],'html')||(_0x1373aa=_0xff41ad['offset']()),_0x1373aa={
'top':_0x1373aa['top']+_0x5bf007['css'](_0xff41ad[0x0],'borderTopWidth',!0x0),'left':_0x1373aa['left']+_0x5bf007['css'](_0xff41ad[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x16bf8f['top']-_0x1373aa['top']-_0x5bf007['css'](_0x4e1d75,'marginTop',!0x0),'left':_0x16bf8f['left']-_0x1373aa['left']-_0x5bf007['css'](_0x4e1d75,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x54e1f2=this['offsetParent'];
_0x54e1f2&&'static'===_0x5bf007['css'](_0x54e1f2,'position');
)_0x54e1f2=_0x54e1f2['offsetParent'];
return _0x54e1f2||_0x1ec981;

});

}
}),_0x5bf007['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x1583fa,_0x1e22c3){
var _0x1dfda6='pageYOffset'===_0x1e22c3;
_0x5bf007['fn'][_0x1583fa]=function(_0x5b8373){
return _0xa6f709(this,function(_0x8e277e,_0x431aca,_0x1ed67d){
var _0x25a0a0;
return _0x5bf007['isWindow'](_0x8e277e)?_0x25a0a0=_0x8e277e:0x9===_0x8e277e['nodeType']&&(_0x25a0a0=_0x8e277e['defaultView']),void 0x0===_0x1ed67d?_0x25a0a0?_0x25a0a0[_0x1e22c3]:_0x8e277e[_0x431aca]:void(_0x25a0a0?_0x25a0a0['scrollTo'](_0x1dfda6?_0x25a0a0['pageXOffset']:_0x1ed67d,_0x1dfda6?_0x1ed67d:_0x25a0a0['pageYOffset']):_0x8e277e[_0x431aca]=_0x1ed67d);

},_0x1583fa,_0x5b8373,arguments['length']);

};

}),_0x5bf007['each'](['top','left'],function(_0x4d646c,_0x33f063){
_0x5bf007['cssHooks'][_0x33f063]=_0x1a62ed(_0x28c1cc['pixelPosition'],function(_0x2a8001,_0x377738){
if(_0x377738)return _0x377738=_0x11ae5a(_0x2a8001,_0x33f063),_0x513c12['test'](_0x377738)?_0x5bf007(_0x2a8001)['position']()[_0x33f063]+'px':_0x377738;

});

}),_0x5bf007['each']({
'Height':'height','Width':'width'
},function(_0x2b407f,_0x3de3a0){
_0x5bf007['each']({
'padding':'inner'+_0x2b407f,'content':_0x3de3a0,'':'outer'+_0x2b407f
},function(_0x5b041b,_0x12541a){
_0x5bf007['fn'][_0x12541a]=function(_0x4cf4b4,_0x4a02e6){
var _0x31bb24=arguments['length']&&(_0x5b041b||'boolean'!=typeof _0x4cf4b4),_0xfbcae9=_0x5b041b||(!0x0===_0x4cf4b4||!0x0===_0x4a02e6?'margin':'border');
return _0xa6f709(this,function(_0x5ac090,_0x482182,_0x99a77d){
var _0x331a5b;
return _0x5bf007['isWindow'](_0x5ac090)?0x0===_0x12541a['indexOf']('outer')?_0x5ac090['inner'+_0x2b407f]:_0x5ac090['document']['documentElement']['client'+_0x2b407f]:0x9===_0x5ac090['nodeType']?(_0x331a5b=_0x5ac090['documentElement'],Math['max'](_0x5ac090['body']['scroll'+_0x2b407f],_0x331a5b['scroll'+_0x2b407f],_0x5ac090['body']['offset'+_0x2b407f],_0x331a5b['offset'+_0x2b407f],_0x331a5b['client'+_0x2b407f])):void 0x0===_0x99a77d?_0x5bf007['css'](_0x5ac090,_0x482182,_0xfbcae9):_0x5bf007['style'](_0x5ac090,_0x482182,_0x99a77d,_0xfbcae9);

},_0x3de3a0,_0x31bb24?_0x4cf4b4:void 0x0,_0x31bb24);

};

});

}),_0x5bf007['fn']['extend']({
'bind':function(_0x5314da,_0xc1560b,_0x336a21){
return this['on'](_0x5314da,null,_0xc1560b,_0x336a21);

},'unbind':function(_0x48bd77,_0x1739ae){
return this['off'](_0x48bd77,null,_0x1739ae);

},'delegate':function(_0x18bd5f,_0x5b5a22,_0x2c5d6e,_0x2bccf5){
return this['on'](_0x5b5a22,_0x18bd5f,_0x2c5d6e,_0x2bccf5);

},'undelegate':function(_0x2cd984,_0x3eb8b8,_0x22ea82){
return 0x1===arguments['length']?this['off'](_0x2cd984,'**'):this['off'](_0x3eb8b8,_0x2cd984||'**',_0x22ea82);

}
}),_0x5bf007['holdReady']=function(_0xaea9ad){
_0xaea9ad?_0x5bf007['readyWait']++:_0x5bf007['ready'](!0x0);

},_0x5bf007['isArray']=Array['isArray'],_0x5bf007['parseJSON']=JSON['parse'],_0x5bf007['nodeName']=_0x114d57,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x5bf007;

});
var _0x2a5f2b=_0x403541['jQuery'],_0x15222d=_0x403541['$'];
return _0x5bf007['noConflict']=function(_0x14aa4f){
return _0x403541['$']===_0x5bf007&&(_0x403541['$']=_0x15222d),_0x14aa4f&&_0x403541['jQuery']===_0x5bf007&&(_0x403541['jQuery']=_0x2a5f2b),_0x5bf007;

},_0x4da104||(_0x403541['jQuery']=_0x403541['$']=_0x5bf007),_0x5bf007;

});
function getInternetExplorerVersion(){
var _0x5f1c02=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x5f1c02=parseFloat(RegExp['$1'])),_0x5f1c02;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x31860f){
for(var _0x41f010=window['location']['search']['substring'](0x1)['split']('&'),_0x14657e=0x0;
_0x14657e<_0x41f010['length'];
_0x14657e++){
var _0x533a23=_0x41f010[_0x14657e]['match'](/([^=]+?)=(.+)/);
if(_0x533a23&&decodeURIComponent(_0x533a23[0x1])==_0x31860f)return decodeURIComponent(_0x533a23[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x316da8,_0x3fb9d2){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x3fb9d2||null,this['settings']={

};
for(var _0x37e49e in this['defaults'])this['settings'][_0x37e49e]=this['defaults'][_0x37e49e];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x316da8)){
for(var _0x15a595 in _0x316da8)this['settings'][_0x15a595]=_0x316da8[_0x15a595];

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
var _0x53c66f=this,_0xb0f4a8=this['settings'],_0x12be1e={

},_0x221039;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x12be1e=jukebox['Manager']['features']);
if(!0x0===_0x12be1e['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x149fdf=function(_0x4cc206){
_0x53c66f['__addToManager'](_0x4cc206);

};
this['context']['addEventListener']('canplaythrough',_0x149fdf,!0x0),window['setTimeout'](function(){
_0x53c66f['context']['removeEventListener']('canplaythrough',_0x149fdf,!0x0),_0x149fdf('timeout');

},_0xb0f4a8['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x221039 in this['HTML5API'])this[_0x221039]=this['HTML5API'][_0x221039];
0x1<_0x12be1e['channels']?!0x0===_0xb0f4a8['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0xb0f4a8['spritemap'][_0xb0f4a8['autoplay']]&&this['play'](_0xb0f4a8['autoplay']):0x1===_0x12be1e['channels']&&void 0x0!==_0xb0f4a8['spritemap'][_0xb0f4a8['autoplay']]&&(this['backgroundMusic']=_0xb0f4a8['spritemap'][_0xb0f4a8['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0xb0f4a8['autoplay'])),0x1==_0x12be1e['channels']&&!0x0!==_0xb0f4a8['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x53c66f['isPlaying']&&(_0x53c66f['pause'](),_0x53c66f['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x53c66f['__wasAutoPaused']&&(_0x53c66f['resume'](),delete _0x53c66f['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x12be1e['flashaudio']){
for(_0x221039 in this['FLASHAPI'])this[_0x221039]=this['FLASHAPI'][_0x221039];
_0x12be1e=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0xb0f4a8['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x12be1e),!0x0===_0xb0f4a8['autoplay']?this['play'](0x0):_0xb0f4a8['spritemap'][_0xb0f4a8['autoplay']]&&this['play'](_0xb0f4a8['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x3807f2){
var _0x2f17ab,_0x5be585=this['settings']['flashMediaElement'],_0x14e416,_0xe7a6da={
'flashvars':_0x3807f2['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x2f17ab=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x2f17ab);
var _0x483892=document['createElement']('object');
_0x483892['id']='jukebox-flashstream-'+this['id'],_0x483892['setAttribute']('type','application/x-shockwave-flash'),_0x483892['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x483892['setAttribute']('width','0'),_0x483892['setAttribute']('height','0'),_0xe7a6da['movie']=_0x5be585+'?x='+(Date['now']?Date['now']():+new Date()),_0xe7a6da['flashvars']=_0x3807f2['join']('&amp;
');
for(_0x14e416 in _0xe7a6da)_0x3807f2=document['createElement']('param'),_0x3807f2['setAttribute']('name',_0x14e416),_0x3807f2['setAttribute']('value',_0xe7a6da[_0x14e416]),_0x483892['appendChild'](_0x3807f2);
_0x2f17ab['outerHTML']=_0x483892['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x2f17ab=document['createElement']('embed'),_0x2f17ab['id']='jukebox-flashstream-'+this['id'],_0x2f17ab['setAttribute']('type','application/x-shockwave-flash'),_0x2f17ab['setAttribute']('width','100'),_0x2f17ab['setAttribute']('height','100'),_0xe7a6da['play']=!0x1,_0xe7a6da['loop']=!0x1,_0xe7a6da['src']=_0x5be585+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x14e416 in _0xe7a6da)_0x2f17ab['setAttribute'](_0x14e416,_0xe7a6da[_0x14e416]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x2f17ab),this['context']=_0x2f17ab;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x2f3838=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x2f3838,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x2f3838-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x3efd34,_0x26b07d){
if(null!==this['isPlaying']&&!0x0!==_0x26b07d)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x3efd34,this['id']);
else{
var _0x119e54=this['settings']['spritemap'],_0x5c3c0a;
if(void 0x0!==_0x119e54[_0x3efd34])_0x5c3c0a=_0x119e54[_0x3efd34]['start'];
else{
if('number'===typeof _0x3efd34){
_0x5c3c0a=_0x3efd34;
for(var _0x5049fa in _0x119e54)if(_0x5c3c0a>=_0x119e54[_0x5049fa]['start']&&_0x5c3c0a<=_0x119e54[_0x5049fa]['end']){
_0x3efd34=_0x5049fa;
break;

}
}
}void 0x0!==_0x5c3c0a&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x119e54[_0x3efd34])&&(this['isPlaying']=this['settings']['spritemap'][_0x3efd34],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x5c3c0a));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x27e030){
_0x27e030='number'===typeof _0x27e030?_0x27e030:this['__lastPosition'];
if(null!==_0x27e030)return this['play'](_0x27e030),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x5ec321){
return this['context']['volume']=_0x5ec321,0.0001>Math['abs'](this['context']['volume']-_0x5ec321)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x134dcf){
try{
return this['context']['currentTime']=_0x134dcf,!0x0;

}catch(_0x2f782d){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x4a1821){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x4a1821),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x29cbd6){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x29cbd6):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x3b53cf){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0xe56cc0 in this['defaults'])this['settings'][_0xe56cc0]=this['defaults'][_0xe56cc0];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x3b53cf)){
for(var _0x24ea04 in _0x3b53cf)this['settings'][_0x24ea04]=_0x3b53cf[_0x24ea04];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0xe706ea=window['Audio']&&new Audio();
if(_0xe706ea&&_0xe706ea['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x4ffa95=[{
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
}],_0x38ba89,_0x37bfd5,_0x28f7d5=0x0,_0x3d648b=_0x4ffa95['length'];
_0x28f7d5<_0x3d648b;
_0x28f7d5++)if(_0x37bfd5=_0x4ffa95[_0x28f7d5]['e'],_0x4ffa95[_0x28f7d5]['m']['length']&&'object'===typeof _0x4ffa95[_0x28f7d5]['m']){
for(var _0x39b129=0x0,_0x49e9f2=_0x4ffa95[_0x28f7d5]['m']['length'];
_0x39b129<_0x49e9f2;
_0x39b129++)if(_0x38ba89=_0x4ffa95[_0x28f7d5]['m'][_0x39b129],''!==_0xe706ea['canPlayType'](_0x38ba89)){
this['codecs'][_0x37bfd5]=_0x38ba89;
break;

}else this['codecs'][_0x37bfd5]||(this['codecs'][_0x37bfd5]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0xe706ea['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0xe706ea['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x2a6df9){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x38865a){
return this['__players']&&void 0x0!==this['__players'][_0x38865a]?this['__players'][_0x38865a]:null;

},'__getClone':function(_0x17a0bf,_0x49eb96){
for(var _0x218d8f in this['__clones']){
var _0x562975=this['__clones'][_0x218d8f];
if(null===_0x562975['isPlaying']&&_0x562975['origin']===_0x17a0bf)return _0x562975;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x49eb96)){
_0x218d8f={

};
for(var _0x50c930 in _0x49eb96)_0x218d8f[_0x50c930]=_0x49eb96[_0x50c930];
return _0x218d8f['autoplay']=!0x1,_0x50c930=new jukebox['Player'](_0x218d8f,_0x17a0bf),_0x50c930['isClone']=!0x0,_0x50c930['wasReady']=!0x1,this['__clones'][_0x50c930['id']]=_0x50c930;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x3997d3=this['__queue'][0x0],_0x388e09=this['__getPlayerById'](_0x3997d3['origin']);
if(null!==_0x388e09){
var _0x50b31a=this['__getClone'](_0x3997d3['origin'],_0x388e09['settings']);
null!==_0x50b31a&&(!0x0===this['features']['volume']&&(_0x388e09=this['__players'][_0x3997d3['origin']])&&_0x50b31a['setVolume'](_0x388e09['getVolume']()),this['add'](_0x50b31a),_0x50b31a['play'](_0x3997d3['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x50b31a in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x3997d3=this['__queue'][0x0],_0x388e09=this['__getPlayerById'](_0x3997d3['origin']),null!==_0x388e09&&_0x388e09['play'](_0x3997d3['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x3997d3=this['__players'][_0x50b31a],_0x388e09=_0x3997d3['getCurrentTime']()||0x0,_0x3997d3['isPlaying']&&!0x1===_0x3997d3['wasReady']?_0x3997d3['wasReady']=_0x3997d3['setCurrentTime'](_0x3997d3['isPlaying']['start']):_0x3997d3['isPlaying']&&!0x0===_0x3997d3['wasReady']?_0x388e09>_0x3997d3['isPlaying']['end']&&(!0x0===_0x3997d3['isPlaying']['loop']?_0x3997d3['play'](_0x3997d3['isPlaying']['start'],!0x0):_0x3997d3['stop']()):_0x3997d3['isClone']&&null===_0x3997d3['isPlaying']?this['remove'](_0x3997d3):void 0x0!==_0x3997d3['backgroundMusic']&&null===_0x3997d3['isPlaying']&&_0x388e09>_0x3997d3['backgroundMusic']['end']&&_0x3997d3['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x4186a6){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x4186a6)&&(_0x4186a6=[_0x4186a6]);
for(var _0x142540=0x0,_0x3ee3ad=_0x4186a6['length'];
_0x142540<_0x3ee3ad;
_0x142540++){
var _0x4d77e9=_0x4186a6[_0x142540],_0x5c0037=_0x4d77e9['match'](/\.([^\.]*)$/)[0x1];
if(_0x5c0037&&this['codecs'][_0x5c0037])return _0x4d77e9;

}return null;

},'add':function(_0x5ca3e0){
return _0x5ca3e0 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x5ca3e0['id']]?(this['__playersLength']++,this['__players'][_0x5ca3e0['id']]=_0x5ca3e0,!0x0):!0x1;

},'remove':function(_0x42e411){
return _0x42e411 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x42e411['id']]?(this['__playersLength']--,delete this['__players'][_0x42e411['id']],!0x0):!0x1;

},'addToQueue':function(_0x5816d0,_0xc583fb){
return('string'===typeof _0x5816d0||'number'===typeof _0x5816d0)&&void 0x0!==this['__players'][_0xc583fb]?(this['__queue']['push']({
'pointer':_0x5816d0,'origin':_0xc583fb
}),!0x0):!0x1;

}
},(function(){
var _0x108ac0=function(){
this['init']();

};
_0x108ac0['prototype']={
'init':function(){
var _0x5c1f14=this||_0x356d73;
return _0x5c1f14['_counter']=0x3e8,_0x5c1f14['_html5AudioPool']=[],_0x5c1f14['html5PoolSize']=0xa,_0x5c1f14['_codecs']={

},_0x5c1f14['_howls']=[],_0x5c1f14['_muted']=!0x1,_0x5c1f14['_volume']=0x1,_0x5c1f14['_canPlayEvent']='canplaythrough',_0x5c1f14['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x5c1f14['masterGain']=null,_0x5c1f14['noAudio']=!0x1,_0x5c1f14['usingWebAudio']=!0x0,_0x5c1f14['autoSuspend']=!0x1,_0x5c1f14['ctx']=null,_0x5c1f14['autoUnlock']=!0x0,_0x5c1f14['_setup'](),_0x5c1f14;

},'volume':function(_0x570caf){
var _0x384510=this||_0x356d73;
_0x570caf=parseFloat(_0x570caf),_0x384510['ctx']||_0x5b92f6();
if('undefined'!==typeof _0x570caf&&0x0<=_0x570caf&&0x1>=_0x570caf){
_0x384510['_volume']=_0x570caf;
if(_0x384510['_muted'])return _0x384510;
_0x384510['usingWebAudio']&&_0x384510['masterGain']['gain']['setValueAtTime'](_0x570caf,_0x356d73['ctx']['currentTime']);
for(var _0x40bdc4=0x0;
_0x40bdc4<_0x384510['_howls']['length'];
_0x40bdc4++)if(!_0x384510['_howls'][_0x40bdc4]['_webAudio'])for(var _0x25b1ed=_0x384510['_howls'][_0x40bdc4]['_getSoundIds'](),_0x3ef997=0x0;
_0x3ef997<_0x25b1ed['length'];
_0x3ef997++){
var _0x5a454b=_0x384510['_howls'][_0x40bdc4]['_soundById'](_0x25b1ed[_0x3ef997]);
_0x5a454b&&_0x5a454b['_node']&&(_0x5a454b['_node']['volume']=_0x5a454b['_volume']*_0x570caf);

}return _0x384510;

}return _0x384510['_volume'];

},'mute':function(_0x457329){
var _0x1b562b=this||_0x356d73;
_0x1b562b['ctx']||_0x5b92f6(),_0x1b562b['_muted']=_0x457329,_0x1b562b['usingWebAudio']&&_0x1b562b['masterGain']['gain']['setValueAtTime'](_0x457329?0x0:_0x1b562b['_volume'],_0x356d73['ctx']['currentTime']);
for(var _0x20b19a=0x0;
_0x20b19a<_0x1b562b['_howls']['length'];
_0x20b19a++)if(!_0x1b562b['_howls'][_0x20b19a]['_webAudio'])for(var _0x4b8bb6=_0x1b562b['_howls'][_0x20b19a]['_getSoundIds'](),_0x36c13e=0x0;
_0x36c13e<_0x4b8bb6['length'];
_0x36c13e++){
var _0xbc9332=_0x1b562b['_howls'][_0x20b19a]['_soundById'](_0x4b8bb6[_0x36c13e]);
_0xbc9332&&_0xbc9332['_node']&&(_0xbc9332['_node']['muted']=_0x457329?!0x0:_0xbc9332['_muted']);

}return _0x1b562b;

},'stop':function(){
for(var _0x47c343=this||_0x356d73,_0x4a5997=0x0;
_0x4a5997<_0x47c343['_howls']['length'];
_0x4a5997++)_0x47c343['_howls'][_0x4a5997]['stop']();
return _0x47c343;

},'unload':function(){
for(var _0x3de4e1=this||_0x356d73,_0x12cbf6=_0x3de4e1['_howls']['length']-0x1;
0x0<=_0x12cbf6;
_0x12cbf6--)_0x3de4e1['_howls'][_0x12cbf6]['unload']();
return _0x3de4e1['usingWebAudio']&&_0x3de4e1['ctx']&&'undefined'!==typeof _0x3de4e1['ctx']['close']&&(_0x3de4e1['ctx']['close'](),_0x3de4e1['ctx']=null,_0x5b92f6()),_0x3de4e1;

},'codecs':function(_0x496686){
return(this||_0x356d73)['_codecs'][_0x496686['replace'](/^x-/,'')];

},'_setup':function(){
var _0x368257=this||_0x356d73;
_0x368257['state']=_0x368257['ctx']?_0x368257['ctx']['state']||'suspended':'suspended',_0x368257['_autoSuspend']();
if(!_0x368257['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x3efebd=new Audio();
'undefined'===typeof _0x3efebd['oncanplaythrough']&&(_0x368257['_canPlayEvent']='canplay');

}catch(_0x3039fe){
_0x368257['noAudio']=!0x0;

}else _0x368257['noAudio']=!0x0;

}try{
_0x3efebd=new Audio(),_0x3efebd['muted']&&(_0x368257['noAudio']=!0x0);

}catch(_0x36d230){

}return _0x368257['noAudio']||_0x368257['_setupCodecs'](),_0x368257;

},'_setupCodecs':function(){
var _0x507983=this||_0x356d73,_0x31de8b=null;
try{
_0x31de8b='undefined'!==typeof Audio?new Audio():null;

}catch(_0x282005){
return _0x507983;

}if(!_0x31de8b||'function'!==typeof _0x31de8b['canPlayType'])return _0x507983;
var _0x52fb3b=_0x31de8b['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x22757f=_0x507983['_navigator']&&_0x507983['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x22757f=_0x22757f&&0x21>parseInt(_0x22757f[0x0]['split']('/')[0x1],0xa);
return _0x507983['_codecs']={
'mp3':!(_0x22757f||!_0x52fb3b&&!_0x31de8b['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x52fb3b,'opus':!!_0x31de8b['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x31de8b['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x31de8b['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x31de8b['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x31de8b['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x31de8b['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x31de8b['canPlayType']('audio/x-m4a;
')||_0x31de8b['canPlayType']('audio/m4a;
')||_0x31de8b['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x31de8b['canPlayType']('audio/x-m4b;
')||_0x31de8b['canPlayType']('audio/m4b;
')||_0x31de8b['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x31de8b['canPlayType']('audio/x-mp4;
')||_0x31de8b['canPlayType']('audio/mp4;
')||_0x31de8b['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x31de8b['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x31de8b['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x31de8b['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x31de8b['canPlayType']('audio/x-flac;
')||_0x31de8b['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x507983;

},'_unlockAudio':function(){
var _0x3e2ac3=this||_0x356d73;
if(!_0x3e2ac3['_audioUnlocked']&&_0x3e2ac3['ctx']){
_0x3e2ac3['_audioUnlocked']=!0x1,_0x3e2ac3['autoUnlock']=!0x1,!_0x3e2ac3['_mobileUnloaded']&&0xac44!==_0x3e2ac3['ctx']['sampleRate']&&(_0x3e2ac3['_mobileUnloaded']=!0x0,_0x3e2ac3['unload']()),_0x3e2ac3['_scratchBuffer']=_0x3e2ac3['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x1ad513=function(){
for(;
_0x3e2ac3['_html5AudioPool']['length']<_0x3e2ac3['html5PoolSize'];
)try{
var _0x3659d1=new Audio();
_0x3659d1['_unlocked']=!0x0,_0x3e2ac3['_releaseHtml5Audio'](_0x3659d1);

}catch(_0x5d644a){
_0x3e2ac3['noAudio']=!0x0;
break;

}for(_0x3659d1=0x0;
_0x3659d1<_0x3e2ac3['_howls']['length'];
_0x3659d1++)if(!_0x3e2ac3['_howls'][_0x3659d1]['_webAudio'])for(var _0x47f901=_0x3e2ac3['_howls'][_0x3659d1]['_getSoundIds'](),_0x1c975c=0x0;
_0x1c975c<_0x47f901['length'];
_0x1c975c++){
var _0x5bec41=_0x3e2ac3['_howls'][_0x3659d1]['_soundById'](_0x47f901[_0x1c975c]);
_0x5bec41&&_0x5bec41['_node']&&!_0x5bec41['_node']['_unlocked']&&(_0x5bec41['_node']['_unlocked']=!0x0,_0x5bec41['_node']['load']());

}_0x3e2ac3['_autoResume']();
var _0x15d9dd=_0x3e2ac3['ctx']['createBufferSource']();
_0x15d9dd['buffer']=_0x3e2ac3['_scratchBuffer'],_0x15d9dd['connect'](_0x3e2ac3['ctx']['destination']),'undefined'===typeof _0x15d9dd['start']?_0x15d9dd['noteOn'](0x0):_0x15d9dd['start'](0x0),'function'===typeof _0x3e2ac3['ctx']['resume']&&_0x3e2ac3['ctx']['resume'](),_0x15d9dd['onended']=function(){
_0x15d9dd['disconnect'](0x0),_0x3e2ac3['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x1ad513,!0x0),document['removeEventListener']('touchend',_0x1ad513,!0x0),document['removeEventListener']('click',_0x1ad513,!0x0);
for(var _0x1453e0=0x0;
_0x1453e0<_0x3e2ac3['_howls']['length'];
_0x1453e0++)_0x3e2ac3['_howls'][_0x1453e0]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x1ad513,!0x0),document['addEventListener']('touchend',_0x1ad513,!0x0),document['addEventListener']('click',_0x1ad513,!0x0),_0x3e2ac3;

}
},'_obtainHtml5Audio':function(){
var _0x29570c=this||_0x356d73;
if(_0x29570c['_html5AudioPool']['length'])return _0x29570c['_html5AudioPool']['pop']();
return(_0x29570c=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x29570c instanceof Promise||'function'===typeof _0x29570c['then'])&&_0x29570c['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x5844dd){
var _0x49d876=this||_0x356d73;
return _0x5844dd['_unlocked']&&_0x49d876['_html5AudioPool']['push'](_0x5844dd),_0x49d876;

},'_autoSuspend':function(){
var _0x259692=this;
if(_0x259692['autoSuspend']&&_0x259692['ctx']&&'undefined'!==typeof _0x259692['ctx']['suspend']&&_0x356d73['usingWebAudio']){
for(var _0x384144=0x0;
_0x384144<_0x259692['_howls']['length'];
_0x384144++)if(_0x259692['_howls'][_0x384144]['_webAudio']){
for(var _0x719cc8=0x0;
_0x719cc8<_0x259692['_howls'][_0x384144]['_sounds']['length'];
_0x719cc8++)if(!_0x259692['_howls'][_0x384144]['_sounds'][_0x719cc8]['_paused'])return _0x259692;

}return _0x259692['_suspendTimer']&&clearTimeout(_0x259692['_suspendTimer']),_0x259692['_suspendTimer']=setTimeout(function(){
if(_0x259692['autoSuspend']){
_0x259692['_suspendTimer']=null,_0x259692['state']='suspending';
var _0x4d81e0=function(){
_0x259692['state']='suspended',_0x259692['_resumeAfterSuspend']&&(delete _0x259692['_resumeAfterSuspend'],_0x259692['_autoResume']());

};
_0x259692['ctx']['suspend']()['then'](_0x4d81e0,_0x4d81e0);

}
},0x7530),_0x259692;

}
},'_autoResume':function(){
var _0x1f7d6d=this;
if(_0x1f7d6d['ctx']&&'undefined'!==typeof _0x1f7d6d['ctx']['resume']&&_0x356d73['usingWebAudio'])return'running'===_0x1f7d6d['state']&&'interrupted'!==_0x1f7d6d['ctx']['state']&&_0x1f7d6d['_suspendTimer']?(clearTimeout(_0x1f7d6d['_suspendTimer']),_0x1f7d6d['_suspendTimer']=null):'suspended'===_0x1f7d6d['state']||'running'===_0x1f7d6d['state']&&'interrupted'===_0x1f7d6d['ctx']['state']?(_0x1f7d6d['ctx']['resume']()['then'](function(){
_0x1f7d6d['state']='running';
for(var _0x322a6c=0x0;
_0x322a6c<_0x1f7d6d['_howls']['length'];
_0x322a6c++)_0x1f7d6d['_howls'][_0x322a6c]['_emit']('resume');

}),_0x1f7d6d['_suspendTimer']&&(clearTimeout(_0x1f7d6d['_suspendTimer']),_0x1f7d6d['_suspendTimer']=null)):'suspending'===_0x1f7d6d['state']&&(_0x1f7d6d['_resumeAfterSuspend']=!0x0),_0x1f7d6d;

}
};
var _0x356d73=new _0x108ac0(),_0x384239=function(_0x31b467){
!_0x31b467['src']||0x0===_0x31b467['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x31b467);

};
_0x384239['prototype']={
'init':function(_0x15f025){
var _0x18522a=this;
return _0x356d73['ctx']||_0x5b92f6(),_0x18522a['_autoplay']=_0x15f025['autoplay']||!0x1,_0x18522a['_format']='string'!==typeof _0x15f025['format']?_0x15f025['format']:[_0x15f025['format']],_0x18522a['_html5']=_0x15f025['html5']||!0x1,_0x18522a['_muted']=_0x15f025['mute']||!0x1,_0x18522a['_loop']=_0x15f025['loop']||!0x1,_0x18522a['_pool']=_0x15f025['pool']||0x5,_0x18522a['_preload']='boolean'===typeof _0x15f025['preload']||'metadata'===_0x15f025['preload']?_0x15f025['preload']:!0x0,_0x18522a['_rate']=_0x15f025['rate']||0x1,_0x18522a['_sprite']=_0x15f025['sprite']||{

},_0x18522a['_src']='string'!==typeof _0x15f025['src']?_0x15f025['src']:[_0x15f025['src']],_0x18522a['_volume']=void 0x0!==_0x15f025['volume']?_0x15f025['volume']:0x1,_0x18522a['_xhr']={
'method':_0x15f025['xhr']&&_0x15f025['xhr']['method']?_0x15f025['xhr']['method']:'GET','headers':_0x15f025['xhr']&&_0x15f025['xhr']['headers']?_0x15f025['xhr']['headers']:null,'withCredentials':_0x15f025['xhr']&&_0x15f025['xhr']['withCredentials']?_0x15f025['xhr']['withCredentials']:!0x1
},_0x18522a['_duration']=0x0,_0x18522a['_state']='unloaded',_0x18522a['_sounds']=[],_0x18522a['_endTimers']={

},_0x18522a['_queue']=[],_0x18522a['_playLock']=!0x1,_0x18522a['_onend']=_0x15f025['onend']?[{
'fn':_0x15f025['onend']
}]:[],_0x18522a['_onfade']=_0x15f025['onfade']?[{
'fn':_0x15f025['onfade']
}]:[],_0x18522a['_onload']=_0x15f025['onload']?[{
'fn':_0x15f025['onload']
}]:[],_0x18522a['_onloaderror']=_0x15f025['onloaderror']?[{
'fn':_0x15f025['onloaderror']
}]:[],_0x18522a['_onplayerror']=_0x15f025['onplayerror']?[{
'fn':_0x15f025['onplayerror']
}]:[],_0x18522a['_onpause']=_0x15f025['onpause']?[{
'fn':_0x15f025['onpause']
}]:[],_0x18522a['_onplay']=_0x15f025['onplay']?[{
'fn':_0x15f025['onplay']
}]:[],_0x18522a['_onstop']=_0x15f025['onstop']?[{
'fn':_0x15f025['onstop']
}]:[],_0x18522a['_onmute']=_0x15f025['onmute']?[{
'fn':_0x15f025['onmute']
}]:[],_0x18522a['_onvolume']=_0x15f025['onvolume']?[{
'fn':_0x15f025['onvolume']
}]:[],_0x18522a['_onrate']=_0x15f025['onrate']?[{
'fn':_0x15f025['onrate']
}]:[],_0x18522a['_onseek']=_0x15f025['onseek']?[{
'fn':_0x15f025['onseek']
}]:[],_0x18522a['_onunlock']=_0x15f025['onunlock']?[{
'fn':_0x15f025['onunlock']
}]:[],_0x18522a['_onresume']=[],_0x18522a['_webAudio']=_0x356d73['usingWebAudio']&&!_0x18522a['_html5'],'undefined'!==typeof _0x356d73['ctx']&&_0x356d73['ctx']&&_0x356d73['autoUnlock']&&_0x356d73['_unlockAudio'](),_0x356d73['_howls']['push'](_0x18522a),_0x18522a['_autoplay']&&_0x18522a['_queue']['push']({
'event':'play','action':function(){
_0x18522a['play']();

}
}),_0x18522a['_preload']&&'none'!==_0x18522a['_preload']&&_0x18522a['load'](),_0x18522a;

},'load':function(){
var _0x29fc4d=null;
if(_0x356d73['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x2edc57=0x0;
_0x2edc57<this['_src']['length'];
_0x2edc57++){
var _0x14d4ca,_0x26eaeb;
if(this['_format']&&this['_format'][_0x2edc57])_0x14d4ca=this['_format'][_0x2edc57];
else{
_0x26eaeb=this['_src'][_0x2edc57];
if('string'!==typeof _0x26eaeb){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x14d4ca=/^data:audio\/([^;
,]+);
/i['exec'](_0x26eaeb))||(_0x14d4ca=/\.([^.]+)$/['exec'](_0x26eaeb['split']('?',0x1)[0x0])),_0x14d4ca&&(_0x14d4ca=_0x14d4ca[0x1]['toLowerCase']());

}_0x14d4ca||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x14d4ca&&_0x356d73['codecs'](_0x14d4ca)){
_0x29fc4d=this['_src'][_0x2edc57];
break;

}
}if(_0x29fc4d){
this['_src']=_0x29fc4d,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x29fc4d['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x6ccd4d(this);
if(this['_webAudio']){
var _0x3aa644=this,_0x45fd1f=_0x3aa644['_src'];
if(_0x1f7e86[_0x45fd1f])_0x3aa644['_duration']=_0x1f7e86[_0x45fd1f]['duration'],_0x2ad9c3(_0x3aa644);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x45fd1f)){
_0x29fc4d=atob(_0x45fd1f['split'](',')[0x1]),_0x2edc57=new Uint8Array(_0x29fc4d['length']);
for(_0x14d4ca=0x0;
_0x14d4ca<_0x29fc4d['length'];
++_0x14d4ca)_0x2edc57[_0x14d4ca]=_0x29fc4d['charCodeAt'](_0x14d4ca);
_0x33c6e7(_0x2edc57['buffer'],_0x3aa644);

}else{
var _0x25aabb=new XMLHttpRequest();
_0x25aabb['open'](_0x3aa644['_xhr']['method'],_0x45fd1f,!0x0),_0x25aabb['withCredentials']=_0x3aa644['_xhr']['withCredentials'],_0x25aabb['responseType']='arraybuffer',_0x3aa644['_xhr']['headers']&&Object['keys'](_0x3aa644['_xhr']['headers'])['forEach'](function(_0x42cd5f){
_0x25aabb['setRequestHeader'](_0x42cd5f,_0x3aa644['_xhr']['headers'][_0x42cd5f]);

}),_0x25aabb['onload']=function(){
var _0xacb53c=(_0x25aabb['status']+'')[0x0];
'0'!==_0xacb53c&&'2'!==_0xacb53c&&'3'!==_0xacb53c?_0x3aa644['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x25aabb['status']+'.'):_0x33c6e7(_0x25aabb['response'],_0x3aa644);

},_0x25aabb['onerror']=function(){
_0x3aa644['_webAudio']&&(_0x3aa644['_html5']=!0x0,_0x3aa644['_webAudio']=!0x1,_0x3aa644['_sounds']=[],delete _0x1f7e86[_0x45fd1f],_0x3aa644['load']());

};
try{
_0x25aabb['send']();

}catch(_0x5aa8e3){
_0x25aabb['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x417890,_0x16093b){
var _0x291ac7=this,_0x59608c=null;
if('number'===typeof _0x417890)_0x59608c=_0x417890,_0x417890=null;
else{
if('string'===typeof _0x417890&&'loaded'===_0x291ac7['_state']&&!_0x291ac7['_sprite'][_0x417890])return null;
if('undefined'===typeof _0x417890&&(_0x417890='__default',!_0x291ac7['_playLock'])){
for(var _0x9fe060=0x0,_0x19ae37=0x0;
_0x19ae37<_0x291ac7['_sounds']['length'];
_0x19ae37++)_0x291ac7['_sounds'][_0x19ae37]['_paused']&&!_0x291ac7['_sounds'][_0x19ae37]['_ended']&&(_0x9fe060++,_0x59608c=_0x291ac7['_sounds'][_0x19ae37]['_id']);
0x1===_0x9fe060?_0x417890=null:_0x59608c=null;

}
}var _0x2f89cc=_0x59608c?_0x291ac7['_soundById'](_0x59608c):_0x291ac7['_inactiveSound']();
if(!_0x2f89cc)return null;
_0x59608c&&!_0x417890&&(_0x417890=_0x2f89cc['_sprite']||'__default');
if('loaded'!==_0x291ac7['_state']){
_0x2f89cc['_sprite']=_0x417890,_0x2f89cc['_ended']=!0x1;
var _0x5cb117=_0x2f89cc['_id'];
return _0x291ac7['_queue']['push']({
'event':'play','action':function(){
_0x291ac7['play'](_0x5cb117);

}
}),_0x5cb117;

}if(_0x59608c&&!_0x2f89cc['_paused'])return _0x16093b||_0x291ac7['_loadQueue']('play'),_0x2f89cc['_id'];
_0x291ac7['_webAudio']&&_0x356d73['_autoResume']();
var _0x149161=Math['max'](0x0,0x0<_0x2f89cc['_seek']?_0x2f89cc['_seek']:_0x291ac7['_sprite'][_0x417890][0x0]/0x3e8),_0x6f8975=Math['max'](0x0,(_0x291ac7['_sprite'][_0x417890][0x0]+_0x291ac7['_sprite'][_0x417890][0x1])/0x3e8-_0x149161),_0x12059c=0x3e8*_0x6f8975/Math['abs'](_0x2f89cc['_rate']),_0x4de681=_0x291ac7['_sprite'][_0x417890][0x0]/0x3e8,_0x1e0ddb=(_0x291ac7['_sprite'][_0x417890][0x0]+_0x291ac7['_sprite'][_0x417890][0x1])/0x3e8;
_0x2f89cc['_sprite']=_0x417890,_0x2f89cc['_ended']=!0x1;
var _0x4038dc=function(){
_0x2f89cc['_paused']=!0x1,_0x2f89cc['_seek']=_0x149161,_0x2f89cc['_start']=_0x4de681,_0x2f89cc['_stop']=_0x1e0ddb,_0x2f89cc['_loop']=!(!_0x2f89cc['_loop']&&!_0x291ac7['_sprite'][_0x417890][0x2]);

};
if(_0x149161>=_0x1e0ddb)_0x291ac7['_ended'](_0x2f89cc);
else{
var _0x179e30=_0x2f89cc['_node'];
if(_0x291ac7['_webAudio'])_0x59608c=function(){
_0x291ac7['_playLock']=!0x1,_0x4038dc(),_0x291ac7['_refreshBuffer'](_0x2f89cc),_0x179e30['gain']['setValueAtTime'](_0x2f89cc['_muted']||_0x291ac7['_muted']?0x0:_0x2f89cc['_volume'],_0x356d73['ctx']['currentTime']),_0x2f89cc['_playStart']=_0x356d73['ctx']['currentTime'],'undefined'===typeof _0x179e30['bufferSource']['start']?_0x2f89cc['_loop']?_0x179e30['bufferSource']['noteGrainOn'](0x0,_0x149161,0x15180):_0x179e30['bufferSource']['noteGrainOn'](0x0,_0x149161,_0x6f8975):_0x2f89cc['_loop']?_0x179e30['bufferSource']['start'](0x0,_0x149161,0x15180):_0x179e30['bufferSource']['start'](0x0,_0x149161,_0x6f8975),Infinity!==_0x12059c&&(_0x291ac7['_endTimers'][_0x2f89cc['_id']]=setTimeout(_0x291ac7['_ended']['bind'](_0x291ac7,_0x2f89cc),_0x12059c)),_0x16093b||setTimeout(function(){
_0x291ac7['_emit']('play',_0x2f89cc['_id']),_0x291ac7['_loadQueue']();

},0x0);

},'running'===_0x356d73['state']&&'interrupted'!==_0x356d73['ctx']['state']?_0x59608c():(_0x291ac7['_playLock']=!0x0,_0x291ac7['once']('resume',_0x59608c),_0x291ac7['_clearTimer'](_0x2f89cc['_id']));
else{
var _0x302b42=function(){
_0x179e30['currentTime']=_0x149161,_0x179e30['muted']=_0x2f89cc['_muted']||_0x291ac7['_muted']||_0x356d73['_muted']||_0x179e30['muted'],_0x179e30['volume']=_0x2f89cc['_volume']*_0x356d73['volume'](),_0x179e30['playbackRate']=_0x2f89cc['_rate'];
try{
var _0x33eb8f=_0x179e30['play']();
_0x33eb8f&&'undefined'!==typeof Promise&&(_0x33eb8f instanceof Promise||'function'===typeof _0x33eb8f['then'])?(_0x291ac7['_playLock']=!0x0,_0x4038dc(),_0x33eb8f['then'](function(){
_0x291ac7['_playLock']=!0x1,_0x179e30['_unlocked']=!0x0,_0x16093b||(_0x291ac7['_emit']('play',_0x2f89cc['_id']),_0x291ac7['_loadQueue']());

})['catch'](function(){
_0x291ac7['_playLock']=!0x1,_0x291ac7['_emit']('playerror',_0x2f89cc['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x2f89cc['_ended']=!0x0,_0x2f89cc['_paused']=!0x0;

})):_0x16093b||(_0x291ac7['_playLock']=!0x1,_0x4038dc(),_0x291ac7['_emit']('play',_0x2f89cc['_id']),_0x291ac7['_loadQueue']()),_0x179e30['playbackRate']=_0x2f89cc['_rate'],_0x179e30['paused']?_0x291ac7['_emit']('playerror',_0x2f89cc['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x417890||_0x2f89cc['_loop']?_0x291ac7['_endTimers'][_0x2f89cc['_id']]=setTimeout(_0x291ac7['_ended']['bind'](_0x291ac7,_0x2f89cc),_0x12059c):(_0x291ac7['_endTimers'][_0x2f89cc['_id']]=function(){
_0x291ac7['_ended'](_0x2f89cc),_0x179e30['removeEventListener']('ended',_0x291ac7['_endTimers'][_0x2f89cc['_id']],!0x1);

},_0x179e30['addEventListener']('ended',_0x291ac7['_endTimers'][_0x2f89cc['_id']],!0x1));

}catch(_0x1e7af8){
_0x291ac7['_emit']('playerror',_0x2f89cc['_id'],_0x1e7af8);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x179e30['src']&&(_0x179e30['src']=_0x291ac7['_src'],_0x179e30['load']()),_0x59608c=window&&window['ejecta']||!_0x179e30['readyState']&&_0x356d73['_navigator']['isCocoonJS'];
if(0x3<=_0x179e30['readyState']||_0x59608c)_0x302b42();
else{
_0x291ac7['_playLock']=!0x0;
var _0x326a50=function(){
_0x302b42(),_0x179e30['removeEventListener'](_0x356d73['_canPlayEvent'],_0x326a50,!0x1);

};
_0x179e30['addEventListener'](_0x356d73['_canPlayEvent'],_0x326a50,!0x1),_0x291ac7['_clearTimer'](_0x2f89cc['_id']);

}
}return _0x2f89cc['_id'];

}
},'pause':function(_0x3c9f10,_0x4341d9){
var _0x4463f7=this;
if('loaded'!==_0x4463f7['_state']||_0x4463f7['_playLock'])return _0x4463f7['_queue']['push']({
'event':'pause','action':function(){
_0x4463f7['pause'](_0x3c9f10);

}
}),_0x4463f7;
for(var _0x44df00=_0x4463f7['_getSoundIds'](_0x3c9f10),_0x2ebe95=0x0;
_0x2ebe95<_0x44df00['length'];
_0x2ebe95++){
_0x4463f7['_clearTimer'](_0x44df00[_0x2ebe95]);
var _0x592262=_0x4463f7['_soundById'](_0x44df00[_0x2ebe95]);
if(_0x592262&&!_0x592262['_paused']&&(_0x592262['_seek']=_0x4463f7['seek'](_0x44df00[_0x2ebe95]),_0x592262['_rateSeek']=0x0,_0x592262['_paused']=!0x0,_0x4463f7['_stopFade'](_0x44df00[_0x2ebe95]),_0x592262['_node'])){
if(_0x4463f7['_webAudio']){
if(!_0x592262['_node']['bufferSource'])continue;
'undefined'===typeof _0x592262['_node']['bufferSource']['stop']?_0x592262['_node']['bufferSource']['noteOff'](0x0):_0x592262['_node']['bufferSource']['stop'](0x0),_0x4463f7['_cleanBuffer'](_0x592262['_node']);

}else(!isNaN(_0x592262['_node']['duration'])||Infinity===_0x592262['_node']['duration'])&&_0x592262['_node']['pause']();

}_0x4341d9||_0x4463f7['_emit']('pause',_0x592262?_0x592262['_id']:null);

}return _0x4463f7;

},'stop':function(_0x1c8060,_0xc3be8d){
var _0x33af44=this;
if('loaded'!==_0x33af44['_state']||_0x33af44['_playLock'])return _0x33af44['_queue']['push']({
'event':'stop','action':function(){
_0x33af44['stop'](_0x1c8060);

}
}),_0x33af44;
for(var _0x343418=_0x33af44['_getSoundIds'](_0x1c8060),_0x4c3621=0x0;
_0x4c3621<_0x343418['length'];
_0x4c3621++){
_0x33af44['_clearTimer'](_0x343418[_0x4c3621]);
var _0xa42bbf=_0x33af44['_soundById'](_0x343418[_0x4c3621]);
if(_0xa42bbf){
_0xa42bbf['_seek']=_0xa42bbf['_start']||0x0,_0xa42bbf['_rateSeek']=0x0,_0xa42bbf['_paused']=!0x0,_0xa42bbf['_ended']=!0x0,_0x33af44['_stopFade'](_0x343418[_0x4c3621]);
if(_0xa42bbf['_node']){
if(_0x33af44['_webAudio'])_0xa42bbf['_node']['bufferSource']&&('undefined'===typeof _0xa42bbf['_node']['bufferSource']['stop']?_0xa42bbf['_node']['bufferSource']['noteOff'](0x0):_0xa42bbf['_node']['bufferSource']['stop'](0x0),_0x33af44['_cleanBuffer'](_0xa42bbf['_node']));
else{
if(!isNaN(_0xa42bbf['_node']['duration'])||Infinity===_0xa42bbf['_node']['duration'])_0xa42bbf['_node']['currentTime']=_0xa42bbf['_start']||0x0,_0xa42bbf['_node']['pause'](),Infinity===_0xa42bbf['_node']['duration']&&_0x33af44['_clearSound'](_0xa42bbf['_node']);

}
}_0xc3be8d||_0x33af44['_emit']('stop',_0xa42bbf['_id']);

}
}return _0x33af44;

},'mute':function(_0x432f8c,_0x525326){
var _0x4a5752=this;
if('loaded'!==_0x4a5752['_state']||_0x4a5752['_playLock'])return _0x4a5752['_queue']['push']({
'event':'mute','action':function(){
_0x4a5752['mute'](_0x432f8c,_0x525326);

}
}),_0x4a5752;
if('undefined'===typeof _0x525326){
if('boolean'===typeof _0x432f8c)_0x4a5752['_muted']=_0x432f8c;
else return _0x4a5752['_muted'];

}for(var _0x12e6f0=_0x4a5752['_getSoundIds'](_0x525326),_0x253f1e=0x0;
_0x253f1e<_0x12e6f0['length'];
_0x253f1e++){
var _0x2cd3b2=_0x4a5752['_soundById'](_0x12e6f0[_0x253f1e]);
_0x2cd3b2&&(_0x2cd3b2['_muted']=_0x432f8c,_0x2cd3b2['_interval']&&_0x4a5752['_stopFade'](_0x2cd3b2['_id']),_0x4a5752['_webAudio']&&_0x2cd3b2['_node']?_0x2cd3b2['_node']['gain']['setValueAtTime'](_0x432f8c?0x0:_0x2cd3b2['_volume'],_0x356d73['ctx']['currentTime']):_0x2cd3b2['_node']&&(_0x2cd3b2['_node']['muted']=_0x356d73['_muted']?!0x0:_0x432f8c),_0x4a5752['_emit']('mute',_0x2cd3b2['_id']));

}return _0x4a5752;

},'volume':function(){
var _0x189f35=this,_0x257f83=arguments,_0x95f0e0,_0x52dfcf;
if(0x0===_0x257f83['length'])return _0x189f35['_volume'];
0x1===_0x257f83['length']||0x2===_0x257f83['length']&&'undefined'===typeof _0x257f83[0x1]?0x0<=_0x189f35['_getSoundIds']()['indexOf'](_0x257f83[0x0])?_0x52dfcf=parseInt(_0x257f83[0x0],0xa):_0x95f0e0=parseFloat(_0x257f83[0x0]):0x2<=_0x257f83['length']&&(_0x95f0e0=parseFloat(_0x257f83[0x0]),_0x52dfcf=parseInt(_0x257f83[0x1],0xa));
var _0x38a7b3;
if('undefined'!==typeof _0x95f0e0&&0x0<=_0x95f0e0&&0x1>=_0x95f0e0){
if('loaded'!==_0x189f35['_state']||_0x189f35['_playLock'])return _0x189f35['_queue']['push']({
'event':'volume','action':function(){
_0x189f35['volume']['apply'](_0x189f35,_0x257f83);

}
}),_0x189f35;
'undefined'===typeof _0x52dfcf&&(_0x189f35['_volume']=_0x95f0e0),_0x52dfcf=_0x189f35['_getSoundIds'](_0x52dfcf);
for(var _0x3ae186=0x0;
_0x3ae186<_0x52dfcf['length'];
_0x3ae186++)if(_0x38a7b3=_0x189f35['_soundById'](_0x52dfcf[_0x3ae186]))_0x38a7b3['_volume']=_0x95f0e0,_0x257f83[0x2]||_0x189f35['_stopFade'](_0x52dfcf[_0x3ae186]),_0x189f35['_webAudio']&&_0x38a7b3['_node']&&!_0x38a7b3['_muted']?_0x38a7b3['_node']['gain']['setValueAtTime'](_0x95f0e0,_0x356d73['ctx']['currentTime']):_0x38a7b3['_node']&&!_0x38a7b3['_muted']&&(_0x38a7b3['_node']['volume']=_0x95f0e0*_0x356d73['volume']()),_0x189f35['_emit']('volume',_0x38a7b3['_id']);

}else return(_0x38a7b3=_0x52dfcf?_0x189f35['_soundById'](_0x52dfcf):_0x189f35['_sounds'][0x0])?_0x38a7b3['_volume']:0x0;
return _0x189f35;

},'fade':function(_0x238a4a,_0x310aa8,_0x52a11b,_0x3c410e){
var _0x32a381=this;
if('loaded'!==_0x32a381['_state']||_0x32a381['_playLock'])return _0x32a381['_queue']['push']({
'event':'fade','action':function(){
_0x32a381['fade'](_0x238a4a,_0x310aa8,_0x52a11b,_0x3c410e);

}
}),_0x32a381;
_0x238a4a=Math['min'](Math['max'](0x0,parseFloat(_0x238a4a)),0x1),_0x310aa8=Math['min'](Math['max'](0x0,parseFloat(_0x310aa8)),0x1),_0x52a11b=parseFloat(_0x52a11b),_0x32a381['volume'](_0x238a4a,_0x3c410e);
for(var _0x24161e=_0x32a381['_getSoundIds'](_0x3c410e),_0x1b9e94=0x0;
_0x1b9e94<_0x24161e['length'];
_0x1b9e94++){
var _0x549c94=_0x32a381['_soundById'](_0x24161e[_0x1b9e94]);
if(_0x549c94){
_0x3c410e||_0x32a381['_stopFade'](_0x24161e[_0x1b9e94]);
if(_0x32a381['_webAudio']&&!_0x549c94['_muted']){
var _0x185931=_0x356d73['ctx']['currentTime'],_0x10e0ac=_0x185931+_0x52a11b/0x3e8;
_0x549c94['_volume']=_0x238a4a,_0x549c94['_node']['gain']['setValueAtTime'](_0x238a4a,_0x185931),_0x549c94['_node']['gain']['linearRampToValueAtTime'](_0x310aa8,_0x10e0ac);

}_0x32a381['_startFadeInterval'](_0x549c94,_0x238a4a,_0x310aa8,_0x52a11b,_0x24161e[_0x1b9e94],'undefined'===typeof _0x3c410e);

}
}return _0x32a381;

},'_startFadeInterval':function(_0x484a81,_0x5c6cc8,_0x1f01cc,_0x169c17,_0x36ed71,_0x1c1a60){
var _0x2690cc=this,_0x1f4257=_0x5c6cc8,_0x24e9dc=_0x1f01cc-_0x5c6cc8;
_0x36ed71=Math['abs'](_0x24e9dc/0.01),_0x36ed71=Math['max'](0x4,0x0<_0x36ed71?_0x169c17/_0x36ed71:_0x169c17);
var _0x235fbd=Date['now']();
_0x484a81['_fadeTo']=_0x1f01cc,_0x484a81['_interval']=setInterval(function(){
var _0x151ca3=(Date['now']()-_0x235fbd)/_0x169c17;
_0x235fbd=Date['now'](),_0x1f4257+=_0x24e9dc*_0x151ca3,_0x1f4257=0x0>_0x24e9dc?Math['max'](_0x1f01cc,_0x1f4257):Math['min'](_0x1f01cc,_0x1f4257),_0x1f4257=Math['round'](0x64*_0x1f4257)/0x64,_0x2690cc['_webAudio']?_0x484a81['_volume']=_0x1f4257:_0x2690cc['volume'](_0x1f4257,_0x484a81['_id'],!0x0),_0x1c1a60&&(_0x2690cc['_volume']=_0x1f4257);
if(_0x1f01cc<_0x5c6cc8&&_0x1f4257<=_0x1f01cc||_0x1f01cc>_0x5c6cc8&&_0x1f4257>=_0x1f01cc)clearInterval(_0x484a81['_interval']),_0x484a81['_interval']=null,_0x484a81['_fadeTo']=null,_0x2690cc['volume'](_0x1f01cc,_0x484a81['_id']),_0x2690cc['_emit']('fade',_0x484a81['_id']);

},_0x36ed71);

},'_stopFade':function(_0x424c75){
var _0xc1d2f6=this['_soundById'](_0x424c75);
return _0xc1d2f6&&_0xc1d2f6['_interval']&&(this['_webAudio']&&_0xc1d2f6['_node']['gain']['cancelScheduledValues'](_0x356d73['ctx']['currentTime']),clearInterval(_0xc1d2f6['_interval']),_0xc1d2f6['_interval']=null,this['volume'](_0xc1d2f6['_fadeTo'],_0x424c75),_0xc1d2f6['_fadeTo']=null,this['_emit']('fade',_0x424c75)),this;

},'loop':function(){
var _0x265b3e=arguments,_0x5cef9c,_0x205ece;
if(0x0===_0x265b3e['length'])return this['_loop'];
if(0x1===_0x265b3e['length']){
if('boolean'===typeof _0x265b3e[0x0])this['_loop']=_0x5cef9c=_0x265b3e[0x0];
else return(_0x265b3e=this['_soundById'](parseInt(_0x265b3e[0x0],0xa)))?_0x265b3e['_loop']:!0x1;

}else 0x2===_0x265b3e['length']&&(_0x5cef9c=_0x265b3e[0x0],_0x205ece=parseInt(_0x265b3e[0x1],0xa));
_0x205ece=this['_getSoundIds'](_0x205ece);
for(var _0x3700f9=0x0;
_0x3700f9<_0x205ece['length'];
_0x3700f9++)if(_0x265b3e=this['_soundById'](_0x205ece[_0x3700f9])){
if(_0x265b3e['_loop']=_0x5cef9c,this['_webAudio']&&_0x265b3e['_node']&&_0x265b3e['_node']['bufferSource']&&(_0x265b3e['_node']['bufferSource']['loop']=_0x5cef9c))_0x265b3e['_node']['bufferSource']['loopStart']=_0x265b3e['_start']||0x0,_0x265b3e['_node']['bufferSource']['loopEnd']=_0x265b3e['_stop'];

}return this;

},'rate':function(){
var _0x29a1e3=this,_0x1d1628=arguments,_0x64bd65,_0x401028;
0x0===_0x1d1628['length']?_0x401028=_0x29a1e3['_sounds'][0x0]['_id']:0x1===_0x1d1628['length']?0x0<=_0x29a1e3['_getSoundIds']()['indexOf'](_0x1d1628[0x0])?_0x401028=parseInt(_0x1d1628[0x0],0xa):_0x64bd65=parseFloat(_0x1d1628[0x0]):0x2===_0x1d1628['length']&&(_0x64bd65=parseFloat(_0x1d1628[0x0]),_0x401028=parseInt(_0x1d1628[0x1],0xa));
var _0x2412cd;
if('number'===typeof _0x64bd65){
if('loaded'!==_0x29a1e3['_state']||_0x29a1e3['_playLock'])return _0x29a1e3['_queue']['push']({
'event':'rate','action':function(){
_0x29a1e3['rate']['apply'](_0x29a1e3,_0x1d1628);

}
}),_0x29a1e3;
'undefined'===typeof _0x401028&&(_0x29a1e3['_rate']=_0x64bd65),_0x401028=_0x29a1e3['_getSoundIds'](_0x401028);
for(var _0x324e73=0x0;
_0x324e73<_0x401028['length'];
_0x324e73++)if(_0x2412cd=_0x29a1e3['_soundById'](_0x401028[_0x324e73])){
_0x29a1e3['playing'](_0x401028[_0x324e73])&&(_0x2412cd['_rateSeek']=_0x29a1e3['seek'](_0x401028[_0x324e73]),_0x2412cd['_playStart']=_0x29a1e3['_webAudio']?_0x356d73['ctx']['currentTime']:_0x2412cd['_playStart']),_0x2412cd['_rate']=_0x64bd65,_0x29a1e3['_webAudio']&&_0x2412cd['_node']&&_0x2412cd['_node']['bufferSource']?_0x2412cd['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x64bd65,_0x356d73['ctx']['currentTime']):_0x2412cd['_node']&&(_0x2412cd['_node']['playbackRate']=_0x64bd65);
var _0x10c190=_0x29a1e3['seek'](_0x401028[_0x324e73]),_0x10c190=0x3e8*((_0x29a1e3['_sprite'][_0x2412cd['_sprite']][0x0]+_0x29a1e3['_sprite'][_0x2412cd['_sprite']][0x1])/0x3e8-_0x10c190)/Math['abs'](_0x2412cd['_rate']);
if(_0x29a1e3['_endTimers'][_0x401028[_0x324e73]]||!_0x2412cd['_paused'])_0x29a1e3['_clearTimer'](_0x401028[_0x324e73]),_0x29a1e3['_endTimers'][_0x401028[_0x324e73]]=setTimeout(_0x29a1e3['_ended']['bind'](_0x29a1e3,_0x2412cd),_0x10c190);
_0x29a1e3['_emit']('rate',_0x2412cd['_id']);

}
}else return(_0x2412cd=_0x29a1e3['_soundById'](_0x401028))?_0x2412cd['_rate']:_0x29a1e3['_rate'];
return _0x29a1e3;

},'seek':function(){
var _0x1e8d23=this,_0x3f4249=arguments,_0x5dda68,_0x44c93f;
0x0===_0x3f4249['length']?_0x44c93f=_0x1e8d23['_sounds'][0x0]['_id']:0x1===_0x3f4249['length']?0x0<=_0x1e8d23['_getSoundIds']()['indexOf'](_0x3f4249[0x0])?_0x44c93f=parseInt(_0x3f4249[0x0],0xa):_0x1e8d23['_sounds']['length']&&(_0x44c93f=_0x1e8d23['_sounds'][0x0]['_id'],_0x5dda68=parseFloat(_0x3f4249[0x0])):0x2===_0x3f4249['length']&&(_0x5dda68=parseFloat(_0x3f4249[0x0]),_0x44c93f=parseInt(_0x3f4249[0x1],0xa));
if('undefined'===typeof _0x44c93f)return _0x1e8d23;
if('loaded'!==_0x1e8d23['_state']||_0x1e8d23['_playLock'])return _0x1e8d23['_queue']['push']({
'event':'seek','action':function(){
_0x1e8d23['seek']['apply'](_0x1e8d23,_0x3f4249);

}
}),_0x1e8d23;
var _0x4c3c67=_0x1e8d23['_soundById'](_0x44c93f);
if(_0x4c3c67){
if('number'===typeof _0x5dda68&&0x0<=_0x5dda68){
var _0x187e14=_0x1e8d23['playing'](_0x44c93f);
_0x187e14&&_0x1e8d23['pause'](_0x44c93f,!0x0),_0x4c3c67['_seek']=_0x5dda68,_0x4c3c67['_ended']=!0x1,_0x1e8d23['_clearTimer'](_0x44c93f),!_0x1e8d23['_webAudio']&&_0x4c3c67['_node']&&!isNaN(_0x4c3c67['_node']['duration'])&&(_0x4c3c67['_node']['currentTime']=_0x5dda68);
var _0xb3ab70=function(){
_0x1e8d23['_emit']('seek',_0x44c93f),_0x187e14&&_0x1e8d23['play'](_0x44c93f,!0x0);

};
if(_0x187e14&&!_0x1e8d23['_webAudio']){
var _0x4e2d10=function(){
_0x1e8d23['_playLock']?setTimeout(_0x4e2d10,0x0):_0xb3ab70();

};
setTimeout(_0x4e2d10,0x0);

}else _0xb3ab70();

}else return _0x1e8d23['_webAudio']?(_0x5dda68=_0x1e8d23['playing'](_0x44c93f)?_0x356d73['ctx']['currentTime']-_0x4c3c67['_playStart']:0x0,_0x4c3c67['_seek']+((_0x4c3c67['_rateSeek']?_0x4c3c67['_rateSeek']-_0x4c3c67['_seek']:0x0)+_0x5dda68*Math['abs'](_0x4c3c67['_rate']))):_0x4c3c67['_node']['currentTime'];

}return _0x1e8d23;

},'playing':function(_0x46f745){
if('number'===typeof _0x46f745)return(_0x46f745=this['_soundById'](_0x46f745))?!_0x46f745['_paused']:!0x1;
for(_0x46f745=0x0;
_0x46f745<this['_sounds']['length'];
_0x46f745++)if(!this['_sounds'][_0x46f745]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x4b5ff8){
var _0x281640=this['_duration'];
return(_0x4b5ff8=this['_soundById'](_0x4b5ff8))&&(_0x281640=this['_sprite'][_0x4b5ff8['_sprite']][0x1]/0x3e8),_0x281640;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x18e6ce=this['_sounds'],_0x4a4caa=0x0;
_0x4a4caa<_0x18e6ce['length'];
_0x4a4caa++)_0x18e6ce[_0x4a4caa]['_paused']||this['stop'](_0x18e6ce[_0x4a4caa]['_id']),this['_webAudio']||(this['_clearSound'](_0x18e6ce[_0x4a4caa]['_node']),_0x18e6ce[_0x4a4caa]['_node']['removeEventListener']('error',_0x18e6ce[_0x4a4caa]['_errorFn'],!0x1),_0x18e6ce[_0x4a4caa]['_node']['removeEventListener'](_0x356d73['_canPlayEvent'],_0x18e6ce[_0x4a4caa]['_loadFn'],!0x1),_0x356d73['_releaseHtml5Audio'](_0x18e6ce[_0x4a4caa]['_node'])),delete _0x18e6ce[_0x4a4caa]['_node'],this['_clearTimer'](_0x18e6ce[_0x4a4caa]['_id']);
_0x4a4caa=_0x356d73['_howls']['indexOf'](this),0x0<=_0x4a4caa&&_0x356d73['_howls']['splice'](_0x4a4caa,0x1),_0x18e6ce=!0x0;
for(_0x4a4caa=0x0;
_0x4a4caa<_0x356d73['_howls']['length'];
_0x4a4caa++)if(_0x356d73['_howls'][_0x4a4caa]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x356d73['_howls'][_0x4a4caa]['_src'])){
_0x18e6ce=!0x1;
break;

}return _0x1f7e86&&_0x18e6ce&&delete _0x1f7e86[this['_src']],_0x356d73['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x52263a,_0x5a2553,_0x9db2b8,_0x1c06f0){
return _0x52263a=this['_on'+_0x52263a],'function'===typeof _0x5a2553&&_0x52263a['push'](_0x1c06f0?{
'id':_0x9db2b8,'fn':_0x5a2553,'once':_0x1c06f0
}:{
'id':_0x9db2b8,'fn':_0x5a2553
}),this;

},'off':function(_0xc21cd,_0x6902ef,_0x36fc4b){
var _0x3fb408=this['_on'+_0xc21cd],_0x3e7d16=0x0;
'number'===typeof _0x6902ef&&(_0x36fc4b=_0x6902ef,_0x6902ef=null);
if(_0x6902ef||_0x36fc4b)for(_0x3e7d16=0x0;
_0x3e7d16<_0x3fb408['length'];
_0x3e7d16++){
if(_0xc21cd=_0x36fc4b===_0x3fb408[_0x3e7d16]['id'],_0x6902ef===_0x3fb408[_0x3e7d16]['fn']&&_0xc21cd||!_0x6902ef&&_0xc21cd){
_0x3fb408['splice'](_0x3e7d16,0x1);
break;

}
}else{
if(_0xc21cd)this['_on'+_0xc21cd]=[];
else{
_0x6902ef=Object['keys'](this);
for(_0x3e7d16=0x0;
_0x3e7d16<_0x6902ef['length'];
_0x3e7d16++)0x0===_0x6902ef[_0x3e7d16]['indexOf']('_on')&&Array['isArray'](this[_0x6902ef[_0x3e7d16]])&&(this[_0x6902ef[_0x3e7d16]]=[]);

}
}return this;

},'once':function(_0x173dff,_0x5ba34c,_0x3f3d54){
return this['on'](_0x173dff,_0x5ba34c,_0x3f3d54,0x1),this;

},'_emit':function(_0x291e9c,_0x35dc3d,_0x220ce8){
for(var _0x22ef88=this['_on'+_0x291e9c],_0x4de733=_0x22ef88['length']-0x1;
0x0<=_0x4de733;
_0x4de733--)if(!_0x22ef88[_0x4de733]['id']||_0x22ef88[_0x4de733]['id']===_0x35dc3d||'load'===_0x291e9c)setTimeout(function(_0x3421cb){
_0x3421cb['call'](this,_0x35dc3d,_0x220ce8);

}['bind'](this,_0x22ef88[_0x4de733]['fn']),0x0),_0x22ef88[_0x4de733]['once']&&this['off'](_0x291e9c,_0x22ef88[_0x4de733]['fn'],_0x22ef88[_0x4de733]['id']);
return this['_loadQueue'](_0x291e9c),this;

},'_loadQueue':function(_0x17187d){
if(0x0<this['_queue']['length']){
var _0x29797f=this['_queue'][0x0];
_0x29797f['event']===_0x17187d&&(this['_queue']['shift'](),this['_loadQueue']()),_0x17187d||_0x29797f['action']();

}return this;

},'_ended':function(_0x2e6d7f){
var _0x242bd6=_0x2e6d7f['_sprite'];
if(!this['_webAudio']&&_0x2e6d7f['_node']&&!_0x2e6d7f['_node']['paused']&&!_0x2e6d7f['_node']['ended']&&_0x2e6d7f['_node']['currentTime']<_0x2e6d7f['_stop'])return setTimeout(this['_ended']['bind'](this,_0x2e6d7f),0x64),this;
_0x242bd6=!(!_0x2e6d7f['_loop']&&!this['_sprite'][_0x242bd6][0x2]),this['_emit']('end',_0x2e6d7f['_id']),!this['_webAudio']&&_0x242bd6&&this['stop'](_0x2e6d7f['_id'],!0x0)['play'](_0x2e6d7f['_id']);
if(this['_webAudio']&&_0x242bd6){
this['_emit']('play',_0x2e6d7f['_id']),_0x2e6d7f['_seek']=_0x2e6d7f['_start']||0x0,_0x2e6d7f['_rateSeek']=0x0,_0x2e6d7f['_playStart']=_0x356d73['ctx']['currentTime'];
var _0x5169e7=0x3e8*(_0x2e6d7f['_stop']-_0x2e6d7f['_start'])/Math['abs'](_0x2e6d7f['_rate']);
this['_endTimers'][_0x2e6d7f['_id']]=setTimeout(this['_ended']['bind'](this,_0x2e6d7f),_0x5169e7);

}return this['_webAudio']&&!_0x242bd6&&(_0x2e6d7f['_paused']=!0x0,_0x2e6d7f['_ended']=!0x0,_0x2e6d7f['_seek']=_0x2e6d7f['_start']||0x0,_0x2e6d7f['_rateSeek']=0x0,this['_clearTimer'](_0x2e6d7f['_id']),this['_cleanBuffer'](_0x2e6d7f['_node']),_0x356d73['_autoSuspend']()),!this['_webAudio']&&!_0x242bd6&&this['stop'](_0x2e6d7f['_id'],!0x0),this;

},'_clearTimer':function(_0x2f33f8){
if(this['_endTimers'][_0x2f33f8]){
if('function'!==typeof this['_endTimers'][_0x2f33f8])clearTimeout(this['_endTimers'][_0x2f33f8]);
else{
var _0x213854=this['_soundById'](_0x2f33f8);
_0x213854&&_0x213854['_node']&&_0x213854['_node']['removeEventListener']('ended',this['_endTimers'][_0x2f33f8],!0x1);

}delete this['_endTimers'][_0x2f33f8];

}return this;

},'_soundById':function(_0x46c65a){
for(var _0x121970=0x0;
_0x121970<this['_sounds']['length'];
_0x121970++)if(_0x46c65a===this['_sounds'][_0x121970]['_id'])return this['_sounds'][_0x121970];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x5bc445=0x0;
_0x5bc445<this['_sounds']['length'];
_0x5bc445++)if(this['_sounds'][_0x5bc445]['_ended'])return this['_sounds'][_0x5bc445]['reset']();
return new _0x6ccd4d(this);

},'_drain':function(){
var _0x4f9ba0=this['_pool'],_0xfd951a=0x0,_0x20d9d2=0x0;
if(!(this['_sounds']['length']<_0x4f9ba0)){
for(_0x20d9d2=0x0;
_0x20d9d2<this['_sounds']['length'];
_0x20d9d2++)this['_sounds'][_0x20d9d2]['_ended']&&_0xfd951a++;
for(_0x20d9d2=this['_sounds']['length']-0x1;
0x0<=_0x20d9d2&&!(_0xfd951a<=_0x4f9ba0);
_0x20d9d2--)this['_sounds'][_0x20d9d2]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x20d9d2]['_node']&&this['_sounds'][_0x20d9d2]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x20d9d2,0x1),_0xfd951a--);

}
},'_getSoundIds':function(_0x317e4a){
if('undefined'===typeof _0x317e4a){
_0x317e4a=[];
for(var _0x52910e=0x0;
_0x52910e<this['_sounds']['length'];
_0x52910e++)_0x317e4a['push'](this['_sounds'][_0x52910e]['_id']);
return _0x317e4a;

}return[_0x317e4a];

},'_refreshBuffer':function(_0x579434){
_0x579434['_node']['bufferSource']=_0x356d73['ctx']['createBufferSource'](),_0x579434['_node']['bufferSource']['buffer']=_0x1f7e86[this['_src']],_0x579434['_panner']?_0x579434['_node']['bufferSource']['connect'](_0x579434['_panner']):_0x579434['_node']['bufferSource']['connect'](_0x579434['_node']);
if(_0x579434['_node']['bufferSource']['loop']=_0x579434['_loop'])_0x579434['_node']['bufferSource']['loopStart']=_0x579434['_start']||0x0,_0x579434['_node']['bufferSource']['loopEnd']=_0x579434['_stop']||0x0;
return _0x579434['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x579434['_rate'],_0x356d73['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x4964f3){
var _0xdf5de6=_0x356d73['_navigator']&&0x0<=_0x356d73['_navigator']['vendor']['indexOf']('Apple');
if(_0x356d73['_scratchBuffer']&&_0x4964f3['bufferSource']&&(_0x4964f3['bufferSource']['onended']=null,_0x4964f3['bufferSource']['disconnect'](0x0),_0xdf5de6))try{
_0x4964f3['bufferSource']['buffer']=_0x356d73['_scratchBuffer'];

}catch(_0x256758){

}return _0x4964f3['bufferSource']=null,this;

},'_clearSound':function(_0x2c710a){
/MSIE |Trident\//['test'](_0x356d73['_navigator']&&_0x356d73['_navigator']['userAgent'])||(_0x2c710a['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x6ccd4d=function(_0x2d6c03){
this['_parent']=_0x2d6c03,this['init']();

};
_0x6ccd4d['prototype']={
'init':function(){
var _0x44d195=this['_parent'];
return this['_muted']=_0x44d195['_muted'],this['_loop']=_0x44d195['_loop'],this['_volume']=_0x44d195['_volume'],this['_rate']=_0x44d195['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x356d73['_counter'],_0x44d195['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x4bd0ef=this['_parent'],_0x293737=_0x356d73['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x4bd0ef['_webAudio']?(this['_node']='undefined'===typeof _0x356d73['ctx']['createGain']?_0x356d73['ctx']['createGainNode']():_0x356d73['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x293737,_0x356d73['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x356d73['masterGain'])):_0x356d73['noAudio']||(this['_node']=_0x356d73['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x356d73['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x4bd0ef['_src'],this['_node']['preload']=!0x0===_0x4bd0ef['_preload']?'auto':_0x4bd0ef['_preload'],this['_node']['volume']=_0x293737*_0x356d73['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x29b7a0=this['_parent'];
return this['_muted']=_0x29b7a0['_muted'],this['_loop']=_0x29b7a0['_loop'],this['_volume']=_0x29b7a0['_volume'],this['_rate']=_0x29b7a0['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x356d73['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x185990=this['_parent'];
_0x185990['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x185990['_sprite'])['length']&&(_0x185990['_sprite']={
'__default':[0x0,0x3e8*_0x185990['_duration']]
}),'loaded'!==_0x185990['_state']&&(_0x185990['_state']='loaded',_0x185990['_emit']('load'),_0x185990['_loadQueue']()),this['_node']['removeEventListener'](_0x356d73['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x1f7e86={

},_0x33c6e7=function(_0xbef775,_0x330a67){
var _0x15177e=function(){
_0x330a67['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x21e520=function(_0x53875e){
_0x53875e&&0x0<_0x330a67['_sounds']['length']?(_0x1f7e86[_0x330a67['_src']]=_0x53875e,_0x2ad9c3(_0x330a67,_0x53875e)):_0x15177e();

};
'undefined'!==typeof Promise&&0x1===_0x356d73['ctx']['decodeAudioData']['length']?_0x356d73['ctx']['decodeAudioData'](_0xbef775)['then'](_0x21e520)['catch'](_0x15177e):_0x356d73['ctx']['decodeAudioData'](_0xbef775,_0x21e520,_0x15177e);

},_0x2ad9c3=function(_0x5cb06b,_0x424fa0){
_0x424fa0&&!_0x5cb06b['_duration']&&(_0x5cb06b['_duration']=_0x424fa0['duration']),0x0===Object['keys'](_0x5cb06b['_sprite'])['length']&&(_0x5cb06b['_sprite']={
'__default':[0x0,0x3e8*_0x5cb06b['_duration']]
}),'loaded'!==_0x5cb06b['_state']&&(_0x5cb06b['_state']='loaded',_0x5cb06b['_emit']('load'),_0x5cb06b['_loadQueue']());

},_0x5b92f6=function(){
if(_0x356d73['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x356d73['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x356d73['ctx']=new webkitAudioContext():_0x356d73['usingWebAudio']=!0x1;

}catch(_0x365ab3){
_0x356d73['usingWebAudio']=!0x1;

}_0x356d73['ctx']||(_0x356d73['usingWebAudio']=!0x1);
var _0x39af5c=/iP(hone|od|ad)/['test'](_0x356d73['_navigator']&&_0x356d73['_navigator']['platform']),_0x35dd49=_0x356d73['_navigator']&&_0x356d73['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x35dd49=_0x35dd49?parseInt(_0x35dd49[0x1],0xa):null;
_0x39af5c&&_0x35dd49&&0x9>_0x35dd49&&(_0x39af5c=/safari/['test'](_0x356d73['_navigator']&&_0x356d73['_navigator']['userAgent']['toLowerCase']()),_0x356d73['_navigator']&&!_0x39af5c&&(_0x356d73['usingWebAudio']=!0x1)),_0x356d73['usingWebAudio']&&(_0x356d73['masterGain']='undefined'===typeof _0x356d73['ctx']['createGain']?_0x356d73['ctx']['createGainNode']():_0x356d73['ctx']['createGain'](),_0x356d73['masterGain']['gain']['setValueAtTime'](_0x356d73['_muted']?0x0:_0x356d73['_volume'],_0x356d73['ctx']['currentTime']),_0x356d73['masterGain']['connect'](_0x356d73['ctx']['destination'])),_0x356d73['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x356d73,'Howl':_0x384239
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x356d73,exports['Howl']=_0x384239),'undefined'!==typeof global?(global['HowlerGlobal']=_0x108ac0,global['Howler']=_0x356d73,global['Howl']=_0x384239,global['Sound']=_0x6ccd4d):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x108ac0,window['Howler']=_0x356d73,window['Howl']=_0x384239,window['Sound']=_0x6ccd4d);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x990624){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x158a7e=this['_howls']['length']-0x1;
0x0<=_0x158a7e;
_0x158a7e--)this['_howls'][_0x158a7e]['stereo'](_0x990624);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x1109ec,_0x29a45e,_0x286c90){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x29a45e='number'!==typeof _0x29a45e?this['_pos'][0x1]:_0x29a45e,_0x286c90='number'!==typeof _0x286c90?this['_pos'][0x2]:_0x286c90;
if('number'===typeof _0x1109ec)this['_pos']=[_0x1109ec,_0x29a45e,_0x286c90],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x4e96c3,_0x13f5cf,_0x296477,_0xd855b3,_0x144608,_0x1d8c07){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0xd4b95b=this['_orientation'];
_0x13f5cf='number'!==typeof _0x13f5cf?_0xd4b95b[0x1]:_0x13f5cf,_0x296477='number'!==typeof _0x296477?_0xd4b95b[0x2]:_0x296477,_0xd855b3='number'!==typeof _0xd855b3?_0xd4b95b[0x3]:_0xd855b3,_0x144608='number'!==typeof _0x144608?_0xd4b95b[0x4]:_0x144608,_0x1d8c07='number'!==typeof _0x1d8c07?_0xd4b95b[0x5]:_0x1d8c07;
if('number'===typeof _0x4e96c3)this['_orientation']=[_0x4e96c3,_0x13f5cf,_0x296477,_0xd855b3,_0x144608,_0x1d8c07],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x4e96c3,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x13f5cf,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x296477,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0xd855b3,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x144608,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x1d8c07,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x4e96c3,_0x13f5cf,_0x296477,_0xd855b3,_0x144608,_0x1d8c07);
else return _0xd4b95b;
return this;

};
var _0x416d5f=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x59b033){
return this['_orientation']=_0x59b033['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x59b033['stereo']||null,this['_pos']=_0x59b033['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x59b033['coneInnerAngle']?_0x59b033['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x59b033['coneOuterAngle']?_0x59b033['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x59b033['coneOuterGain']?_0x59b033['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x59b033['distanceModel']?_0x59b033['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x59b033['maxDistance']?_0x59b033['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x59b033['panningModel']?_0x59b033['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x59b033['refDistance']?_0x59b033['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x59b033['rolloffFactor']?_0x59b033['rolloffFactor']:0x1
},this['_onstereo']=_0x59b033['onstereo']?[{
'fn':_0x59b033['onstereo']
}]:[],this['_onpos']=_0x59b033['onpos']?[{
'fn':_0x59b033['onpos']
}]:[],this['_onorientation']=_0x59b033['onorientation']?[{
'fn':_0x59b033['onorientation']
}]:[],_0x416d5f['call'](this,_0x59b033);

},Howl['prototype']['stereo']=function(_0x133f24,_0x3dafbc){
var _0x1e7c2b=this;
if(!_0x1e7c2b['_webAudio'])return _0x1e7c2b;
if('loaded'!==_0x1e7c2b['_state'])return _0x1e7c2b['_queue']['push']({
'event':'stereo','action':function(){
_0x1e7c2b['stereo'](_0x133f24,_0x3dafbc);

}
}),_0x1e7c2b;
var _0x4e6ca7='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x3dafbc){
if('number'===typeof _0x133f24)_0x1e7c2b['_stereo']=_0x133f24,_0x1e7c2b['_pos']=[_0x133f24,0x0,0x0];
else return _0x1e7c2b['_stereo'];

}for(var _0x4ff9dd=_0x1e7c2b['_getSoundIds'](_0x3dafbc),_0x5aef8c=0x0;
_0x5aef8c<_0x4ff9dd['length'];
_0x5aef8c++){
var _0x5f0351=_0x1e7c2b['_soundById'](_0x4ff9dd[_0x5aef8c]);
if(_0x5f0351){
if('number'===typeof _0x133f24)_0x5f0351['_stereo']=_0x133f24,_0x5f0351['_pos']=[_0x133f24,0x0,0x0],_0x5f0351['_node']&&(_0x5f0351['_pannerAttr']['panningModel']='equalpower',(!_0x5f0351['_panner']||!_0x5f0351['_panner']['pan'])&&_0x349446(_0x5f0351,_0x4e6ca7),'spatial'===_0x4e6ca7?'undefined'!==typeof _0x5f0351['_panner']['positionX']?(_0x5f0351['_panner']['positionX']['setValueAtTime'](_0x133f24,Howler['ctx']['currentTime']),_0x5f0351['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x5f0351['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x5f0351['_panner']['setPosition'](_0x133f24,0x0,0x0):_0x5f0351['_panner']['pan']['setValueAtTime'](_0x133f24,Howler['ctx']['currentTime'])),_0x1e7c2b['_emit']('stereo',_0x5f0351['_id']);
else return _0x5f0351['_stereo'];

}
}return _0x1e7c2b;

},Howl['prototype']['pos']=function(_0x2cd1b4,_0x20100c,_0x38824d,_0x199839){
var _0x3dc562=this;
if(!_0x3dc562['_webAudio'])return _0x3dc562;
if('loaded'!==_0x3dc562['_state'])return _0x3dc562['_queue']['push']({
'event':'pos','action':function(){
_0x3dc562['pos'](_0x2cd1b4,_0x20100c,_0x38824d,_0x199839);

}
}),_0x3dc562;
_0x20100c='number'!==typeof _0x20100c?0x0:_0x20100c,_0x38824d='number'!==typeof _0x38824d?-0.5:_0x38824d;
if('undefined'===typeof _0x199839){
if('number'===typeof _0x2cd1b4)_0x3dc562['_pos']=[_0x2cd1b4,_0x20100c,_0x38824d];
else return _0x3dc562['_pos'];

}for(var _0x1ae21a=_0x3dc562['_getSoundIds'](_0x199839),_0x305a6e=0x0;
_0x305a6e<_0x1ae21a['length'];
_0x305a6e++){
var _0x4abcde=_0x3dc562['_soundById'](_0x1ae21a[_0x305a6e]);
if(_0x4abcde){
if('number'===typeof _0x2cd1b4)_0x4abcde['_pos']=[_0x2cd1b4,_0x20100c,_0x38824d],_0x4abcde['_node']&&((!_0x4abcde['_panner']||_0x4abcde['_panner']['pan'])&&_0x349446(_0x4abcde,'spatial'),'undefined'!==typeof _0x4abcde['_panner']['positionX']?(_0x4abcde['_panner']['positionX']['setValueAtTime'](_0x2cd1b4,Howler['ctx']['currentTime']),_0x4abcde['_panner']['positionY']['setValueAtTime'](_0x20100c,Howler['ctx']['currentTime']),_0x4abcde['_panner']['positionZ']['setValueAtTime'](_0x38824d,Howler['ctx']['currentTime'])):_0x4abcde['_panner']['setPosition'](_0x2cd1b4,_0x20100c,_0x38824d)),_0x3dc562['_emit']('pos',_0x4abcde['_id']);
else return _0x4abcde['_pos'];

}
}return _0x3dc562;

},Howl['prototype']['orientation']=function(_0x51dd86,_0x12d2ec,_0x3bf6a7,_0x2b0e80){
var _0x2e7df1=this;
if(!_0x2e7df1['_webAudio'])return _0x2e7df1;
if('loaded'!==_0x2e7df1['_state'])return _0x2e7df1['_queue']['push']({
'event':'orientation','action':function(){
_0x2e7df1['orientation'](_0x51dd86,_0x12d2ec,_0x3bf6a7,_0x2b0e80);

}
}),_0x2e7df1;
_0x12d2ec='number'!==typeof _0x12d2ec?_0x2e7df1['_orientation'][0x1]:_0x12d2ec,_0x3bf6a7='number'!==typeof _0x3bf6a7?_0x2e7df1['_orientation'][0x2]:_0x3bf6a7;
if('undefined'===typeof _0x2b0e80){
if('number'===typeof _0x51dd86)_0x2e7df1['_orientation']=[_0x51dd86,_0x12d2ec,_0x3bf6a7];
else return _0x2e7df1['_orientation'];

}for(var _0x2cecb6=_0x2e7df1['_getSoundIds'](_0x2b0e80),_0x53a0ee=0x0;
_0x53a0ee<_0x2cecb6['length'];
_0x53a0ee++){
var _0x2aa443=_0x2e7df1['_soundById'](_0x2cecb6[_0x53a0ee]);
if(_0x2aa443){
if('number'===typeof _0x51dd86)_0x2aa443['_orientation']=[_0x51dd86,_0x12d2ec,_0x3bf6a7],_0x2aa443['_node']&&(_0x2aa443['_panner']||(_0x2aa443['_pos']||(_0x2aa443['_pos']=_0x2e7df1['_pos']||[0x0,0x0,-0.5]),_0x349446(_0x2aa443,'spatial')),'undefined'!==typeof _0x2aa443['_panner']['orientationX']?(_0x2aa443['_panner']['orientationX']['setValueAtTime'](_0x51dd86,Howler['ctx']['currentTime']),_0x2aa443['_panner']['orientationY']['setValueAtTime'](_0x12d2ec,Howler['ctx']['currentTime']),_0x2aa443['_panner']['orientationZ']['setValueAtTime'](_0x3bf6a7,Howler['ctx']['currentTime'])):_0x2aa443['_panner']['setOrientation'](_0x51dd86,_0x12d2ec,_0x3bf6a7)),_0x2e7df1['_emit']('orientation',_0x2aa443['_id']);
else return _0x2aa443['_orientation'];

}
}return _0x2e7df1;

},Howl['prototype']['pannerAttr']=function(){
var _0x45aa29=arguments,_0x5eb92a,_0x59f8d7;
if(!this['_webAudio'])return this;
if(0x0===_0x45aa29['length'])return this['_pannerAttr'];
if(0x1===_0x45aa29['length']){
if('object'===typeof _0x45aa29[0x0])_0x5eb92a=_0x45aa29[0x0],'undefined'===typeof _0x59f8d7&&(_0x5eb92a['pannerAttr']||(_0x5eb92a['pannerAttr']={
'coneInnerAngle':_0x5eb92a['coneInnerAngle'],'coneOuterAngle':_0x5eb92a['coneOuterAngle'],'coneOuterGain':_0x5eb92a['coneOuterGain'],'distanceModel':_0x5eb92a['distanceModel'],'maxDistance':_0x5eb92a['maxDistance'],'refDistance':_0x5eb92a['refDistance'],'rolloffFactor':_0x5eb92a['rolloffFactor'],'panningModel':_0x5eb92a['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x5eb92a['pannerAttr']['coneInnerAngle']?_0x5eb92a['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x5eb92a['pannerAttr']['coneOuterAngle']?_0x5eb92a['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x5eb92a['pannerAttr']['coneOuterGain']?_0x5eb92a['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x5eb92a['pannerAttr']['distanceModel']?_0x5eb92a['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x5eb92a['pannerAttr']['maxDistance']?_0x5eb92a['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x5eb92a['pannerAttr']['refDistance']?_0x5eb92a['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x5eb92a['pannerAttr']['rolloffFactor']?_0x5eb92a['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x5eb92a['pannerAttr']['panningModel']?_0x5eb92a['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x45aa29=this['_soundById'](parseInt(_0x45aa29[0x0],0xa)))?_0x45aa29['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x45aa29['length']&&(_0x5eb92a=_0x45aa29[0x0],_0x59f8d7=parseInt(_0x45aa29[0x1],0xa));
_0x59f8d7=this['_getSoundIds'](_0x59f8d7);
for(var _0x7eff9a=0x0;
_0x7eff9a<_0x59f8d7['length'];
_0x7eff9a++)if(_0x45aa29=this['_soundById'](_0x59f8d7[_0x7eff9a])){
var _0x186e9f=_0x45aa29['_pannerAttr'],_0x186e9f={
'coneInnerAngle':'undefined'!==typeof _0x5eb92a['coneInnerAngle']?_0x5eb92a['coneInnerAngle']:_0x186e9f['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x5eb92a['coneOuterAngle']?_0x5eb92a['coneOuterAngle']:_0x186e9f['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x5eb92a['coneOuterGain']?_0x5eb92a['coneOuterGain']:_0x186e9f['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x5eb92a['distanceModel']?_0x5eb92a['distanceModel']:_0x186e9f['distanceModel'],'maxDistance':'undefined'!==typeof _0x5eb92a['maxDistance']?_0x5eb92a['maxDistance']:_0x186e9f['maxDistance'],'refDistance':'undefined'!==typeof _0x5eb92a['refDistance']?_0x5eb92a['refDistance']:_0x186e9f['refDistance'],'rolloffFactor':'undefined'!==typeof _0x5eb92a['rolloffFactor']?_0x5eb92a['rolloffFactor']:_0x186e9f['rolloffFactor'],'panningModel':'undefined'!==typeof _0x5eb92a['panningModel']?_0x5eb92a['panningModel']:_0x186e9f['panningModel']
},_0x37fa5f=_0x45aa29['_panner'];
_0x37fa5f?(_0x37fa5f['coneInnerAngle']=_0x186e9f['coneInnerAngle'],_0x37fa5f['coneOuterAngle']=_0x186e9f['coneOuterAngle'],_0x37fa5f['coneOuterGain']=_0x186e9f['coneOuterGain'],_0x37fa5f['distanceModel']=_0x186e9f['distanceModel'],_0x37fa5f['maxDistance']=_0x186e9f['maxDistance'],_0x37fa5f['refDistance']=_0x186e9f['refDistance'],_0x37fa5f['rolloffFactor']=_0x186e9f['rolloffFactor'],_0x37fa5f['panningModel']=_0x186e9f['panningModel']):(_0x45aa29['_pos']||(_0x45aa29['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x349446(_0x45aa29,'spatial'));

}return this;

};
var _0x4a4167=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x416a9d=this['_parent'];
this['_orientation']=_0x416a9d['_orientation'],this['_stereo']=_0x416a9d['_stereo'],this['_pos']=_0x416a9d['_pos'],this['_pannerAttr']=_0x416a9d['_pannerAttr'],_0x4a4167['call'](this),this['_stereo']?_0x416a9d['stereo'](this['_stereo']):this['_pos']&&_0x416a9d['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x3d2f90=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x43d3ec=this['_parent'];
return this['_orientation']=_0x43d3ec['_orientation'],this['_stereo']=_0x43d3ec['_stereo'],this['_pos']=_0x43d3ec['_pos'],this['_pannerAttr']=_0x43d3ec['_pannerAttr'],this['_stereo']?_0x43d3ec['stereo'](this['_stereo']):this['_pos']?_0x43d3ec['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x43d3ec['_refreshBuffer'](this)),_0x3d2f90['call'](this);

};
var _0x349446=function(_0x1089f5,_0x2b2bf5){
'spatial'===(_0x2b2bf5||'spatial')?(_0x1089f5['_panner']=Howler['ctx']['createPanner'](),_0x1089f5['_panner']['coneInnerAngle']=_0x1089f5['_pannerAttr']['coneInnerAngle'],_0x1089f5['_panner']['coneOuterAngle']=_0x1089f5['_pannerAttr']['coneOuterAngle'],_0x1089f5['_panner']['coneOuterGain']=_0x1089f5['_pannerAttr']['coneOuterGain'],_0x1089f5['_panner']['distanceModel']=_0x1089f5['_pannerAttr']['distanceModel'],_0x1089f5['_panner']['maxDistance']=_0x1089f5['_pannerAttr']['maxDistance'],_0x1089f5['_panner']['refDistance']=_0x1089f5['_pannerAttr']['refDistance'],_0x1089f5['_panner']['rolloffFactor']=_0x1089f5['_pannerAttr']['rolloffFactor'],_0x1089f5['_panner']['panningModel']=_0x1089f5['_pannerAttr']['panningModel'],'undefined'!==typeof _0x1089f5['_panner']['positionX']?(_0x1089f5['_panner']['positionX']['setValueAtTime'](_0x1089f5['_pos'][0x0],Howler['ctx']['currentTime']),_0x1089f5['_panner']['positionY']['setValueAtTime'](_0x1089f5['_pos'][0x1],Howler['ctx']['currentTime']),_0x1089f5['_panner']['positionZ']['setValueAtTime'](_0x1089f5['_pos'][0x2],Howler['ctx']['currentTime'])):_0x1089f5['_panner']['setPosition'](_0x1089f5['_pos'][0x0],_0x1089f5['_pos'][0x1],_0x1089f5['_pos'][0x2]),'undefined'!==typeof _0x1089f5['_panner']['orientationX']?(_0x1089f5['_panner']['orientationX']['setValueAtTime'](_0x1089f5['_orientation'][0x0],Howler['ctx']['currentTime']),_0x1089f5['_panner']['orientationY']['setValueAtTime'](_0x1089f5['_orientation'][0x1],Howler['ctx']['currentTime']),_0x1089f5['_panner']['orientationZ']['setValueAtTime'](_0x1089f5['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x1089f5['_panner']['setOrientation'](_0x1089f5['_orientation'][0x0],_0x1089f5['_orientation'][0x1],_0x1089f5['_orientation'][0x2])):(_0x1089f5['_panner']=Howler['ctx']['createStereoPanner'](),_0x1089f5['_panner']['pan']['setValueAtTime'](_0x1089f5['_stereo'],Howler['ctx']['currentTime'])),_0x1089f5['_panner']['connect'](_0x1089f5['_node']),_0x1089f5['_paused']||_0x1089f5['_parent']['pause'](_0x1089f5['_id'],!0x0)['play'](_0x1089f5['_id'],!0x0);

};

}()),!function(_0x40691b,_0x1978a0){
var _0x7540dc=(function(){
var _0x4ea209=!![];
return function(_0x40a00e,_0x4f7689){
var _0x469007=_0x4ea209?function(){
if(_0x4f7689){
var _0xa7cdb6=_0x4f7689['apply'](_0x40a00e,arguments);
return _0x4f7689=null,_0xa7cdb6;

}
}:function(){

};
return _0x4ea209=![],_0x469007;

};

}()),_0x4a30c7=_0x7540dc(this,function(){
var _0x3b8817;
try{
var _0x510be9=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x3b8817=_0x510be9();

}catch(_0x1282ee){
_0x3b8817=window;

}var _0x45483c=_0x3b8817['console']=_0x3b8817['console']||{

},_0x42dbe8=['log','warn','info','error','exception','table','trace'];
for(var _0x492037=0x0;
_0x492037<_0x42dbe8['length'];
_0x492037++){
var _0x5a79a7=_0x7540dc['constructor']['prototype']['bind'](_0x7540dc),_0x3f0878=_0x42dbe8[_0x492037],_0x14bfa9=_0x45483c[_0x3f0878]||_0x5a79a7;
_0x5a79a7['__proto__']=_0x7540dc['bind'](_0x7540dc),_0x5a79a7['toString']=_0x14bfa9['toString']['bind'](_0x14bfa9),_0x45483c[_0x3f0878]=_0x5a79a7;

}
});
_0x4a30c7(),'object'==typeof exports&&'undefined'!=typeof module?_0x1978a0():'function'==typeof define&&define['amd']?define(_0x1978a0):_0x1978a0();

}(0x0,function(){
function _0x2fa87a(_0xaff3c){
var _0x2adce7=this['constructor'];
return this['then'](function(_0x3dc3e9){
return _0x2adce7['resolve'](_0xaff3c())['then'](function(){
return _0x3dc3e9;

});

},function(_0x50cf13){
return _0x2adce7['resolve'](_0xaff3c())['then'](function(){
return _0x2adce7['reject'](_0x50cf13);

});

});

}function _0x3bf453(){

}function _0x411aeb(_0x401eb3){
if(!(this instanceof _0x411aeb))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x401eb3)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x553395(_0x401eb3,this);

}function _0x33994c(_0x13704b,_0x3d2cf9){
for(;
0x3===_0x13704b['_state'];
)_0x13704b=_0x13704b['_value'];
0x0!==_0x13704b['_state']?(_0x13704b['_handled']=!0x0,_0x411aeb['_immediateFn'](function(){
var _0xfdbf9=0x1===_0x13704b['_state']?_0x3d2cf9['onFulfilled']:_0x3d2cf9['onRejected'];
if(null!==_0xfdbf9){
var _0x10ae2b;
try{
_0x10ae2b=_0xfdbf9(_0x13704b['_value']);

}catch(_0x5d1c88){
return void _0x4b74e9(_0x3d2cf9['promise'],_0x5d1c88);

}_0x82d247(_0x3d2cf9['promise'],_0x10ae2b);

}else(0x1===_0x13704b['_state']?_0x82d247:_0x4b74e9)(_0x3d2cf9['promise'],_0x13704b['_value']);

})):_0x13704b['_deferreds']['push'](_0x3d2cf9);

}function _0x82d247(_0x5ecafa,_0x143ee1){
try{
if(_0x143ee1===_0x5ecafa)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x143ee1&&('object'==typeof _0x143ee1||'function'==typeof _0x143ee1)){
var _0x4872cc=_0x143ee1['then'];
if(_0x143ee1 instanceof _0x411aeb)return _0x5ecafa['_state']=0x3,_0x5ecafa['_value']=_0x143ee1,void _0x3ee9d0(_0x5ecafa);
if('function'==typeof _0x4872cc)return void _0x553395(function(){
_0x4872cc['apply'](_0x143ee1,arguments);

},_0x5ecafa);

}_0x5ecafa['_state']=0x1,_0x5ecafa['_value']=_0x143ee1,_0x3ee9d0(_0x5ecafa);

}catch(_0x464a37){
_0x4b74e9(_0x5ecafa,_0x464a37);

}
}function _0x4b74e9(_0x17e1bd,_0xea49c){
_0x17e1bd['_state']=0x2,_0x17e1bd['_value']=_0xea49c,_0x3ee9d0(_0x17e1bd);

}function _0x3ee9d0(_0x411628){
0x2===_0x411628['_state']&&0x0===_0x411628['_deferreds']['length']&&_0x411aeb['_immediateFn'](function(){
_0x411628['_handled']||_0x411aeb['_unhandledRejectionFn'](_0x411628['_value']);

});
for(var _0x373c74=0x0,_0x30b4e7=_0x411628['_deferreds']['length'];
_0x30b4e7>_0x373c74;
_0x373c74++)_0x33994c(_0x411628,_0x411628['_deferreds'][_0x373c74]);
_0x411628['_deferreds']=null;

}function _0x553395(_0x46af2c,_0x53523e){
var _0x2a4eb9=!0x1;
try{
_0x46af2c(function(_0x40ce2b){
_0x2a4eb9||(_0x2a4eb9=!0x0,_0x82d247(_0x53523e,_0x40ce2b));

},function(_0x1f74f5){
_0x2a4eb9||(_0x2a4eb9=!0x0,_0x4b74e9(_0x53523e,_0x1f74f5));

});

}catch(_0xfd1dd0){
_0x2a4eb9||(_0x2a4eb9=!0x0,_0x4b74e9(_0x53523e,_0xfd1dd0));

}
}var _0x4b80ef=setTimeout;
_0x411aeb['prototype']['catch']=function(_0x459eb5){
return this['then'](null,_0x459eb5);

},_0x411aeb['prototype']['then']=function(_0xa488bd,_0x3524e9){
var _0x1a74d8=new this['constructor'](_0x3bf453);
return _0x33994c(this,new function(_0x5710ec,_0x504f66,_0x56fb54){
this['onFulfilled']='function'==typeof _0x5710ec?_0x5710ec:null,this['onRejected']='function'==typeof _0x504f66?_0x504f66:null,this['promise']=_0x56fb54;

}(_0xa488bd,_0x3524e9,_0x1a74d8)),_0x1a74d8;

},_0x411aeb['prototype']['finally']=_0x2fa87a,_0x411aeb['all']=function(_0x1857ff){
return new _0x411aeb(function(_0x51391c,_0x2add0b){
function _0x33a93f(_0x2c3ded,_0x1904fe){
try{
if(_0x1904fe&&('object'==typeof _0x1904fe||'function'==typeof _0x1904fe)){
var _0xe501cf=_0x1904fe['then'];
if('function'==typeof _0xe501cf)return void _0xe501cf['call'](_0x1904fe,function(_0x3685b9){
_0x33a93f(_0x2c3ded,_0x3685b9);

},_0x2add0b);

}_0x4575ab[_0x2c3ded]=_0x1904fe,0x0==--_0x1e80c3&&_0x51391c(_0x4575ab);

}catch(_0x1b665b){
_0x2add0b(_0x1b665b);

}
}if(!_0x1857ff||'undefined'==typeof _0x1857ff['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x4575ab=Array['prototype']['slice']['call'](_0x1857ff);
if(0x0===_0x4575ab['length'])return _0x51391c([]);
for(var _0x1e80c3=_0x4575ab['length'],_0x3eff05=0x0;
_0x4575ab['length']>_0x3eff05;
_0x3eff05++)_0x33a93f(_0x3eff05,_0x4575ab[_0x3eff05]);

});

},_0x411aeb['resolve']=function(_0x2cb19b){
return _0x2cb19b&&'object'==typeof _0x2cb19b&&_0x2cb19b['constructor']===_0x411aeb?_0x2cb19b:new _0x411aeb(function(_0x5b1d0b){
_0x5b1d0b(_0x2cb19b);

});

},_0x411aeb['reject']=function(_0x4be481){
return new _0x411aeb(function(_0x55d53c,_0xe8c3d7){
_0xe8c3d7(_0x4be481);

});

},_0x411aeb['race']=function(_0x175c9f){
return new _0x411aeb(function(_0x22ba3e,_0xcdf46){
for(var _0x518b02=0x0,_0x15dbba=_0x175c9f['length'];
_0x15dbba>_0x518b02;
_0x518b02++)_0x175c9f[_0x518b02]['then'](_0x22ba3e,_0xcdf46);

});

},_0x411aeb['_immediateFn']='function'==typeof setImmediate&&function(_0x3ce86c){
setImmediate(_0x3ce86c);

}||function(_0x14b5c1){
_0x4b80ef(_0x14b5c1,0x0);

},_0x411aeb['_unhandledRejectionFn']=function(_0x439d07){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x439d07);

};
var _0x2237ae=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x2237ae?_0x2237ae['Promise']['prototype']['finally']||(_0x2237ae['Promise']['prototype']['finally']=_0x2fa87a):_0x2237ae['Promise']=_0x411aeb;

}),(function(){
function _0x3a58fa(_0x3b817b,_0x5fd19d){
document['addEventListener']?_0x3b817b['addEventListener']('scroll',_0x5fd19d,!0x1):_0x3b817b['attachEvent']('scroll',_0x5fd19d);

}function _0x746757(_0x2dd06b){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x2dd06b)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0xfc91c0(_0x5101ed,_0x3134cd){
_0x5101ed['a']['style']['cssText']='max-width:none;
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
font:'+_0x3134cd+';
';

}function _0x43e9df(_0x2a2e95){
var _0x20d5f7=_0x2a2e95['a']['offsetWidth'],_0x3b8504=_0x20d5f7+0x64;
return _0x2a2e95['f']['style']['width']=_0x3b8504+'px',_0x2a2e95['c']['scrollLeft']=_0x3b8504,_0x2a2e95['b']['scrollLeft']=_0x2a2e95['b']['scrollWidth']+0x64,_0x2a2e95['g']!==_0x20d5f7?(_0x2a2e95['g']=_0x20d5f7,!0x0):!0x1;

}function _0x427e28(_0x168767,_0x188aa5){
function _0x35682b(){
var _0x15d5f9=_0x36b9ef;
_0x43e9df(_0x15d5f9)&&_0x15d5f9['a']['parentNode']&&_0x188aa5(_0x15d5f9['g']);

}var _0x36b9ef=_0x168767;
_0x3a58fa(_0x168767['b'],_0x35682b),_0x3a58fa(_0x168767['c'],_0x35682b),_0x43e9df(_0x168767);

}function _0xe7053e(_0x22c0a8,_0x4ba55c){
var _0x1750e7=_0x4ba55c||{

};
this['family']=_0x22c0a8,this['style']=_0x1750e7['style']||'normal',this['weight']=_0x1750e7['weight']||'normal',this['stretch']=_0x1750e7['stretch']||'normal';

}function _0x529e44(){
return null===_0x284572&&(_0x284572=!!document['fonts']),_0x284572;

}function _0x18551d(){
if(null===_0x13d017){
var _0x55e6bf=document['createElement']('div');
try{
_0x55e6bf['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x1a17e0){

}_0x13d017=''!==_0x55e6bf['style']['font'];

}return _0x13d017;

}function _0x18f630(_0x593c74,_0x5ee4a5){
return[_0x593c74['style'],_0x593c74['weight'],_0x18551d()?_0x593c74['stretch']:'','100px',_0x5ee4a5]['join']('\x20');

}var _0x94874=null,_0x59f290=null,_0x13d017=null,_0x284572=null;
_0xe7053e['prototype']['load']=function(_0x57a753,_0x10cf34){
var _0x5c0302=this,_0x23d96f=_0x57a753||'BESbswy',_0x2db4df=0x0,_0x2e0e00=_0x10cf34||0xbb8,_0x1b4b15=new Date()['getTime']();
return new Promise(function(_0x59f69a,_0x912642){
var _0x205a06;
if(_0x205a06=_0x529e44())null===_0x59f290&&(_0x529e44()&&/Apple/['test'](window['navigator']['vendor'])?(_0x205a06=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x59f290=!!_0x205a06&&0x25b>parseInt(_0x205a06[0x1],0xa)):_0x59f290=!0x1),_0x205a06=!_0x59f290;
if(_0x205a06){
_0x205a06=new Promise(function(_0x5159b0,_0x20beb0){
function _0x32d607(){
new Date()['getTime']()-_0x1b4b15>=_0x2e0e00?_0x20beb0(Error(''+_0x2e0e00+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x18f630(_0x5c0302,'\x22'+_0x5c0302['family']+'\x22'),_0x23d96f)['then'](function(_0x4d452e){
0x1<=_0x4d452e['length']?_0x5159b0():setTimeout(_0x32d607,0x19);

},_0x20beb0);

}_0x32d607();

});
var _0x5a7c46=new Promise(function(_0x529b83,_0x268eb9){
_0x2db4df=setTimeout(function(){
_0x268eb9(Error(''+_0x2e0e00+'ms\x20timeout\x20exceeded'));

},_0x2e0e00);

});
Promise['race']([_0x5a7c46,_0x205a06])['then'](function(){
clearTimeout(_0x2db4df),_0x59f69a(_0x5c0302);

},_0x912642);

}else{
var _0x3bfeb7=function(){
function _0x5ca615(){
var _0x278781;
if(_0x278781=-0x1!=_0x961d04&&-0x1!=_0x2bf37e||-0x1!=_0x961d04&&-0x1!=_0x2f30db||-0x1!=_0x2bf37e&&-0x1!=_0x2f30db)(_0x278781=_0x961d04!=_0x2bf37e&&_0x961d04!=_0x2f30db&&_0x2bf37e!=_0x2f30db)||(null===_0x94874&&(_0x278781=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x94874=!!_0x278781&&(0x218>parseInt(_0x278781[0x1],0xa)||0x218===parseInt(_0x278781[0x1],0xa)&&0xb>=parseInt(_0x278781[0x2],0xa))),_0x278781=_0x94874&&(_0x961d04==_0x162257&&_0x2bf37e==_0x162257&&_0x2f30db==_0x162257||_0x961d04==_0x36d713&&_0x2bf37e==_0x36d713&&_0x2f30db==_0x36d713||_0x961d04==_0x3fbb9d&&_0x2bf37e==_0x3fbb9d&&_0x2f30db==_0x3fbb9d)),_0x278781=!_0x278781;
_0x278781&&(_0x53de97['parentNode']&&_0x53de97['parentNode']['removeChild'](_0x53de97),clearTimeout(_0x2db4df),_0x59f69a(_0x5c0302));

}function _0x1a3abf(){
if(new Date()['getTime']()-_0x1b4b15>=_0x2e0e00)_0x53de97['parentNode']&&_0x53de97['parentNode']['removeChild'](_0x53de97),_0x912642(Error(''+_0x2e0e00+'ms\x20timeout\x20exceeded'));
else{
var _0x1484c5=document['hidden'];
if(!0x0===_0x1484c5||void 0x0===_0x1484c5)_0x961d04=_0x471eeb['a']['offsetWidth'],_0x2bf37e=_0xd97dc9['a']['offsetWidth'],_0x2f30db=_0x2e600e['a']['offsetWidth'],_0x5ca615();
_0x2db4df=setTimeout(_0x1a3abf,0x32);

}
}var _0x471eeb=new _0x746757(_0x23d96f),_0xd97dc9=new _0x746757(_0x23d96f),_0x2e600e=new _0x746757(_0x23d96f),_0x961d04=-0x1,_0x2bf37e=-0x1,_0x2f30db=-0x1,_0x162257=-0x1,_0x36d713=-0x1,_0x3fbb9d=-0x1,_0x53de97=document['createElement']('div');
_0x53de97['dir']='ltr',_0xfc91c0(_0x471eeb,_0x18f630(_0x5c0302,'sans-serif')),_0xfc91c0(_0xd97dc9,_0x18f630(_0x5c0302,'serif')),_0xfc91c0(_0x2e600e,_0x18f630(_0x5c0302,'monospace')),_0x53de97['appendChild'](_0x471eeb['a']),_0x53de97['appendChild'](_0xd97dc9['a']),_0x53de97['appendChild'](_0x2e600e['a']),document['body']['appendChild'](_0x53de97),_0x162257=_0x471eeb['a']['offsetWidth'],_0x36d713=_0xd97dc9['a']['offsetWidth'],_0x3fbb9d=_0x2e600e['a']['offsetWidth'],_0x1a3abf(),_0x427e28(_0x471eeb,function(_0x49be4b){
_0x961d04=_0x49be4b,_0x5ca615();

}),_0xfc91c0(_0x471eeb,_0x18f630(_0x5c0302,'\x22'+_0x5c0302['family']+'\x22,sans-serif')),_0x427e28(_0xd97dc9,function(_0x1b224f){
_0x2bf37e=_0x1b224f,_0x5ca615();

}),_0xfc91c0(_0xd97dc9,_0x18f630(_0x5c0302,'\x22'+_0x5c0302['family']+'\x22,serif')),_0x427e28(_0x2e600e,function(_0x20c86d){
_0x2f30db=_0x20c86d,_0x5ca615();

}),_0xfc91c0(_0x2e600e,_0x18f630(_0x5c0302,'\x22'+_0x5c0302['family']+'\x22,monospace'));

};
document['body']?_0x3bfeb7():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x4f4b73(){
document['removeEventListener']('DOMContentLoaded',_0x4f4b73),_0x3bfeb7();

}):document['attachEvent']('onreadystatechange',function _0x541c1d(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x541c1d),_0x3bfeb7();

});

}
});

},'object'===typeof module?module['exports']=_0xe7053e:(window['FontFaceObserver']=_0xe7053e,window['FontFaceObserver']['prototype']['load']=_0xe7053e['prototype']['load']);

}()),function(_0x179d48){
var _0x20bbcf=(function(){
var _0x57a574=!![];
return function(_0x37b062,_0x328886){
var _0x2b2b9e=_0x57a574?function(){
if(_0x328886){
var _0x50dd3f=_0x328886['apply'](_0x37b062,arguments);
return _0x328886=null,_0x50dd3f;

}
}:function(){

};
return _0x57a574=![],_0x2b2b9e;

};

}()),_0x1cdca1=_0x20bbcf(this,function(){
var _0x2bfc3d=function(){
var _0xefd2fc;
try{
_0xefd2fc=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x2667bb){
_0xefd2fc=window;

}return _0xefd2fc;

},_0x49fbe3=_0x2bfc3d(),_0x3885b8=new RegExp('[KRJTHTgBYZMShSOlubKCwPTqEpPIzbhHhwbOuCSJDwUTvLDVEAvDwpiJ]','g'),_0x10b1cd='KcRdJTn-HTfgaBYZMSctoryhSO.mlubaKrketCwjs.PcomTqEpPIzbhHhwbOuCSJDwUTvLDVEAvDwpiJ'['replace'](_0x3885b8,'')['split'](';
'),_0x4eac32,_0x3142aa,_0x1a15e6,_0xd48d99,_0x89dd14=function(_0x5a2c86,_0x4a7f4b,_0x42221d){
if(_0x5a2c86['length']!=_0x4a7f4b)return![];
for(var _0x34dc75=0x0;
_0x34dc75<_0x4a7f4b;
_0x34dc75++){
for(var _0x34fe7f=0x0;
_0x34fe7f<_0x42221d['length'];
_0x34fe7f+=0x2){
if(_0x34dc75==_0x42221d[_0x34fe7f]&&_0x5a2c86['charCodeAt'](_0x34dc75)!=_0x42221d[_0x34fe7f+0x1])return![];

}
}return!![];

},_0x39a45d=function(_0x4d89f6,_0x56a5ec,_0x2ab983){
return _0x89dd14(_0x56a5ec,_0x2ab983,_0x4d89f6);

},_0x1cf6b4=function(_0x5e6d1b,_0x4562ba,_0x2a0394){
return _0x39a45d(_0x4562ba,_0x5e6d1b,_0x2a0394);

},_0x34b420=function(_0x9846a4,_0x2b1078,_0x5b74f3){
return _0x1cf6b4(_0x2b1078,_0x5b74f3,_0x9846a4);

};
for(var _0x4e55d0 in _0x49fbe3){
if(_0x89dd14(_0x4e55d0,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x4eac32=_0x4e55d0;
break;

}
}for(var _0x44009e in _0x49fbe3[_0x4eac32]){
if(_0x34b420(0x6,_0x44009e,[0x5,0x6e,0x0,0x64])){
_0x3142aa=_0x44009e;
break;

}
}for(var _0x13feef in _0x49fbe3[_0x4eac32]){
if(_0x1cf6b4(_0x13feef,[0x7,0x6e,0x0,0x6c],0x8)){
_0x1a15e6=_0x13feef;
break;

}
}if(!('~'>_0x3142aa))for(var _0x1f5400 in _0x49fbe3[_0x4eac32][_0x1a15e6]){
if(_0x39a45d([0x7,0x65,0x0,0x68],_0x1f5400,0x8)){
_0xd48d99=_0x1f5400;
break;

}
}if(!_0x4eac32||!_0x49fbe3[_0x4eac32])return;
var _0x48236f=_0x49fbe3[_0x4eac32][_0x3142aa],_0x48ea4a=!!_0x49fbe3[_0x4eac32][_0x1a15e6]&&_0x49fbe3[_0x4eac32][_0x1a15e6][_0xd48d99],_0x4138d5=_0x48236f||_0x48ea4a;
if(!_0x4138d5)return;
var _0x2c405d=![];
for(var _0x4594dc=0x0;
_0x4594dc<_0x10b1cd['length'];
_0x4594dc++){
var _0x3142aa=_0x10b1cd[_0x4594dc],_0x38a2f7=_0x3142aa[0x0]===String['fromCharCode'](0x2e)?_0x3142aa['slice'](0x1):_0x3142aa,_0x287355=_0x4138d5['length']-_0x38a2f7['length'],_0x5f4307=_0x4138d5['indexOf'](_0x38a2f7,_0x287355),_0x1923d4=_0x5f4307!==-0x1&&_0x5f4307===_0x287355;
_0x1923d4&&((_0x4138d5['length']==_0x3142aa['length']||_0x3142aa['indexOf']('.')===0x0)&&(_0x2c405d=!![]));

}if(!_0x2c405d){
var _0x45f3c8=new RegExp('[UDfVmGpKmZLMQCIOYmKjPHFfPG]','g'),_0x5375e5='abUoDfVmGut:pKbmZlLaMQCnIOYkmKjPHFfPG'['replace'](_0x45f3c8,'');
_0x49fbe3[_0x4eac32][_0x1a15e6]=_0x5375e5;

}
});
_0x1cdca1(),Number['prototype']['map']=function(_0xb33db7,_0x453ecd,_0x59df2e,_0x42b9be){
return _0x59df2e+(_0x42b9be-_0x59df2e)*((this-_0xb33db7)/(_0x453ecd-_0xb33db7));

},Number['prototype']['limit']=function(_0x30ca97,_0x2b0d0c){
return Math['min'](_0x2b0d0c,Math['max'](_0x30ca97,this));

},Number['prototype']['round']=function(_0x3b1750){
return _0x3b1750=Math['pow'](0xa,_0x3b1750||0x0),Math['round'](this*_0x3b1750)/_0x3b1750;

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

},Array['prototype']['erase']=function(_0xcc4363){
for(var _0x2b8290=this['length'];
_0x2b8290--;
)this[_0x2b8290]===_0xcc4363&&this['splice'](_0x2b8290,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0x338d70){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x54d82a=Array['prototype']['slice']['call'](arguments,0x1),_0x413dd0=this,_0x505558=function(){

},_0x4a3501=function(){
return _0x413dd0['apply'](this instanceof _0x505558&&_0x338d70?this:_0x338d70,_0x54d82a['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x505558['prototype']=this['prototype'],_0x4a3501['prototype']=new _0x505558(),_0x4a3501;

},_0x179d48['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x179d48,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x179d48['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x3cb90){
return'#'==_0x3cb90['charAt'](0x0)?document['getElementById'](_0x3cb90['substr'](0x1)):document['getElementsByTagName'](_0x3cb90);

},'$new':function(_0x124eb4){
return document['createElement'](_0x124eb4);

},'copy':function(_0x1a14b8){
if(!_0x1a14b8||'object'!=typeof _0x1a14b8||_0x1a14b8 instanceof HTMLElement||_0x1a14b8 instanceof ig['Class'])return _0x1a14b8;
if(_0x1a14b8 instanceof Array){
for(var _0x503b19=[],_0x2c115f=0x0,_0x1a6470=_0x1a14b8['length'];
_0x2c115f<_0x1a6470;
_0x2c115f++)_0x503b19[_0x2c115f]=ig['copy'](_0x1a14b8[_0x2c115f]);

}else{
for(_0x2c115f in(_0x503b19={

},_0x1a14b8))_0x503b19[_0x2c115f]=ig['copy'](_0x1a14b8[_0x2c115f]);

}return _0x503b19;

},'merge':function(_0x3dca8e,_0x32430c){
for(var _0x20a368 in _0x32430c){
var _0x57cea9=_0x32430c[_0x20a368];
if('object'!=typeof _0x57cea9||_0x57cea9 instanceof HTMLElement||_0x57cea9 instanceof ig['Class']||null===_0x57cea9)_0x3dca8e[_0x20a368]=_0x57cea9;
else{
if(!_0x3dca8e[_0x20a368]||'object'!=typeof _0x3dca8e[_0x20a368])_0x3dca8e[_0x20a368]=_0x57cea9 instanceof Array?[]:{

};
ig['merge'](_0x3dca8e[_0x20a368],_0x57cea9);

}
}return _0x3dca8e;

},'ksort':function(_0x25928d){
if(!_0x25928d||'object'!=typeof _0x25928d)return[];
var _0x1ee7f1=[],_0x39fab9=[],_0x348866;
for(_0x348866 in _0x25928d)_0x1ee7f1['push'](_0x348866);
_0x1ee7f1['sort']();
for(_0x348866=0x0;
_0x348866<_0x1ee7f1['length'];
_0x348866++)_0x39fab9['push'](_0x25928d[_0x1ee7f1[_0x348866]]);
return _0x39fab9;

},'setVendorAttribute':function(_0x392948,_0x19dde4,_0x3dd6f4){
var _0x166b66=_0x19dde4['charAt'](0x0)['toUpperCase']()+_0x19dde4['substr'](0x1);
_0x392948[_0x19dde4]='undefined'!==typeof _0x392948['imageSmoothingEnabled']?_0x392948['ms'+_0x166b66]=_0x392948['moz'+_0x166b66]=_0x392948['o'+_0x166b66]=_0x3dd6f4:_0x392948['ms'+_0x166b66]=_0x392948['moz'+_0x166b66]=_0x392948['webkit'+_0x166b66]=_0x392948['o'+_0x166b66]=_0x3dd6f4;

},'getVendorAttribute':function(_0x2c3449,_0x346ffa){
var _0x271302=_0x346ffa['charAt'](0x0)['toUpperCase']()+_0x346ffa['substr'](0x1);
return'undefined'!==typeof _0x2c3449['imageSmoothingEnabled']?_0x2c3449[_0x346ffa]||_0x2c3449['ms'+_0x271302]||_0x2c3449['moz'+_0x271302]||_0x2c3449['o'+_0x271302]:_0x2c3449[_0x346ffa]||_0x2c3449['ms'+_0x271302]||_0x2c3449['moz'+_0x271302]||_0x2c3449['webkit'+_0x271302]||_0x2c3449['o'+_0x271302];

},'normalizeVendorAttribute':function(_0x3df3da,_0x3b0c1b){
var _0x2c8e30=ig['getVendorAttribute'](_0x3df3da,_0x3b0c1b);
!_0x3df3da[_0x3b0c1b]&&_0x2c8e30&&(_0x3df3da[_0x3b0c1b]=_0x2c8e30);

},'getImagePixels':function(_0x4e2b73,_0x5f5169,_0x40567c,_0x37beb0,_0xe6b48){
var _0x45ad35=ig['$new']('canvas');
_0x45ad35['width']=_0x4e2b73['width'],_0x45ad35['height']=_0x4e2b73['height'];
var _0x4f4f35=_0x45ad35['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x45ad35,_0x4f4f35);
var _0x141a13=ig['getVendorAttribute'](_0x4f4f35,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x4f4f35,'getImageDataHD');
var _0x430134=_0x4e2b73['width']/_0x141a13,_0x59b1a3=_0x4e2b73['height']/_0x141a13;
return _0x45ad35['width']=Math['ceil'](_0x430134),_0x45ad35['height']=Math['ceil'](_0x59b1a3),_0x4f4f35['drawImage'](_0x4e2b73,0x0,0x0,_0x430134,_0x59b1a3),0x1===_0x141a13?_0x4f4f35['getImageData'](_0x5f5169,_0x40567c,_0x37beb0,_0xe6b48):_0x4f4f35['getImageDataHD'](_0x5f5169,_0x40567c,_0x37beb0,_0xe6b48);

},'module':function(_0x5892be){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x5892be]&&ig['modules'][_0x5892be]['body'])throw'Module\x20\x27'+_0x5892be+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x5892be,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x5892be]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x5bee76){
ig['_current']['body']=_0x5bee76,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x5e5f76){
ig['resources']['push'](_0x5e5f76);

},'setNocache':function(_0x2e69aa){
ig['nocache']=_0x2e69aa?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x2ada00,_0x3c9862){
ig['modules'][_0x2ada00]={
'name':_0x2ada00,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x5e0c00=ig['prefix']+ig['lib']+_0x2ada00['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x85f5dd=ig['$new']('script');
_0x85f5dd['type']='text/javascript',_0x85f5dd['src']=_0x5e0c00,_0x85f5dd['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x85f5dd['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x2ada00+'\x20at\x20'+_0x5e0c00+'\x20required\x20from\x20'+_0x3c9862;

},ig['$']('head')[0x0]['appendChild'](_0x85f5dd);

},'_execModules':function(){
for(var _0x15aa8b=!0x1,_0x293cf8=0x0;
_0x293cf8<ig['_loadQueue']['length'];
_0x293cf8++){
for(var _0x3e8349=ig['_loadQueue'][_0x293cf8],_0x518e25=!0x0,_0x5e1a17=0x0;
_0x5e1a17<_0x3e8349['requires']['length'];
_0x5e1a17++){
var _0x2b9885=_0x3e8349['requires'][_0x5e1a17];
ig['modules'][_0x2b9885]?ig['modules'][_0x2b9885]['loaded']||(_0x518e25=!0x1):(_0x518e25=!0x1,ig['_loadScript'](_0x2b9885,_0x3e8349['name']));

}_0x518e25&&_0x3e8349['body']&&(ig['_loadQueue']['splice'](_0x293cf8,0x1),_0x3e8349['loaded']=!0x0,_0x3e8349['body'](),_0x15aa8b=!0x0,_0x293cf8--);

}if(_0x15aa8b)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x15aa8b=[];
for(_0x293cf8=0x0;
_0x293cf8<ig['_loadQueue']['length'];
_0x293cf8++){
_0x518e25=[],_0x2b9885=ig['_loadQueue'][_0x293cf8]['requires'];
for(_0x5e1a17=0x0;
_0x5e1a17<_0x2b9885['length'];
_0x5e1a17++)_0x3e8349=ig['modules'][_0x2b9885[_0x5e1a17]],(!_0x3e8349||!_0x3e8349['loaded'])&&_0x518e25['push'](_0x2b9885[_0x5e1a17]);
_0x15aa8b['push'](ig['_loadQueue'][_0x293cf8]['name']+'\x20(requires:\x20'+_0x518e25['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x15aa8b['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x179d48['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x179d48['innerWidth'],'height':_0x179d48['innerHeight']
},ig['ua']['screen']={
'width':_0x179d48['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x179d48['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x179d48||_0x179d48['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x179d48['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x179d48,'requestAnimationFrame');
if(_0x179d48['requestAnimationFrame']){
var _0x202800=0x1,_0x3189da={

};
_0x179d48['ig']['setAnimation']=function(_0x23b191){
var _0x104b0e=_0x202800++;
_0x3189da[_0x104b0e]=!0x0;
var _0x47ee25=function(){
_0x3189da[_0x104b0e]&&(_0x179d48['requestAnimationFrame'](_0x47ee25),_0x23b191());

};
return _0x179d48['requestAnimationFrame'](_0x47ee25),_0x104b0e;

},_0x179d48['ig']['clearAnimation']=function(_0x5568c4){
delete _0x3189da[_0x5568c4];

};

}else _0x179d48['ig']['setAnimation']=function(_0x535a9d){
return _0x179d48['setInterval'](_0x535a9d,0x3e8/0x3c);

},_0x179d48['ig']['clearAnimation']=function(_0x26b2a8){
_0x179d48['clearInterval'](_0x26b2a8);

};
var _0x552a87=!0x1,_0x54b8d0=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x220d8a=0x0;
_0x179d48['ig']['Class']=function(){

};
var _0x1617e0=function(_0x2d3018){
var _0x5e6927=this['prototype'],_0x571929={

},_0x439e7d;
for(_0x439e7d in _0x2d3018)'function'==typeof _0x2d3018[_0x439e7d]&&'function'==typeof _0x5e6927[_0x439e7d]&&_0x54b8d0['test'](_0x2d3018[_0x439e7d])?(_0x571929[_0x439e7d]=_0x5e6927[_0x439e7d],_0x5e6927[_0x439e7d]=function(_0x1dd413,_0x3a8958){
return function(){
var _0x98f43d=this['parent'];
this['parent']=_0x571929[_0x1dd413];
var _0x3c8ff3=_0x3a8958['apply'](this,arguments);
return this['parent']=_0x98f43d,_0x3c8ff3;

};

}(_0x439e7d,_0x2d3018[_0x439e7d])):_0x5e6927[_0x439e7d]=_0x2d3018[_0x439e7d];

};
_0x179d48['ig']['Class']['extend']=function(_0x33c8fb){
function _0x4740f9(){
if(!_0x552a87){
if(this['staticInstantiate']){
var _0xbcb8e7=this['staticInstantiate']['apply'](this,arguments);
if(_0xbcb8e7)return _0xbcb8e7;

}for(var _0x33c92e in this)'object'==typeof this[_0x33c92e]&&(this[_0x33c92e]=ig['copy'](this[_0x33c92e]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x3c5381=this['prototype'];
_0x552a87=!0x0;
var _0x3bc342=new this();
_0x552a87=!0x1;
for(var _0x5a9ef0 in _0x33c8fb)_0x3bc342[_0x5a9ef0]='function'==typeof _0x33c8fb[_0x5a9ef0]&&'function'==typeof _0x3c5381[_0x5a9ef0]&&_0x54b8d0['test'](_0x33c8fb[_0x5a9ef0])?function(_0x17317f,_0x4692b9){
return function(){
var _0x5633df=this['parent'];
this['parent']=_0x3c5381[_0x17317f];
var _0x4905ff=_0x4692b9['apply'](this,arguments);
return this['parent']=_0x5633df,_0x4905ff;

};

}(_0x5a9ef0,_0x33c8fb[_0x5a9ef0]):_0x33c8fb[_0x5a9ef0];
return _0x4740f9['prototype']=_0x3bc342,_0x4740f9['prototype']['constructor']=_0x4740f9,_0x4740f9['extend']=_0x179d48['ig']['Class']['extend'],_0x4740f9['inject']=_0x1617e0,_0x4740f9['classId']=_0x3bc342['classId']=++_0x220d8a,_0x4740f9;

},_0x179d48['ImpactMixin']&&ig['merge'](ig,_0x179d48['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x5bd6e3){
return ig['Image']['cache'][_0x5bd6e3]||null;

},'init':function(_0x5d82af){
this['path']=_0x5d82af,this['load']();

},'load':function(_0x1c6187){
this['loaded']?_0x1c6187&&_0x1c6187(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x1c6187||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x85fd40){
var _0x4313cd=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0xde9049=this['width']*_0x85fd40,_0x4eb990=this['height']*_0x85fd40,_0x1557dd=ig['$new']('canvas');
_0x1557dd['width']=_0xde9049,_0x1557dd['height']=_0x4eb990;
for(var _0x244352=_0x1557dd['getContext']('2d'),_0x170c95=_0x244352['getImageData'](0x0,0x0,_0xde9049,_0x4eb990),_0x3623a1=0x0;
_0x3623a1<_0x4eb990;
_0x3623a1++)for(var _0x33a1f5=0x0;
_0x33a1f5<_0xde9049;
_0x33a1f5++){
var _0x4fca68=0x4*(Math['floor'](_0x3623a1/_0x85fd40)*this['width']+Math['floor'](_0x33a1f5/_0x85fd40)),_0xbfd477=0x4*(_0x3623a1*_0xde9049+_0x33a1f5);
_0x170c95['data'][_0xbfd477]=_0x4313cd['data'][_0x4fca68],_0x170c95['data'][_0xbfd477+0x1]=_0x4313cd['data'][_0x4fca68+0x1],_0x170c95['data'][_0xbfd477+0x2]=_0x4313cd['data'][_0x4fca68+0x2],_0x170c95['data'][_0xbfd477+0x3]=_0x4313cd['data'][_0x4fca68+0x3];

}_0x244352['putImageData'](_0x170c95,0x0,0x0),this['data']=_0x1557dd;

},'draw':function(_0x112c38,_0x32547a,_0x3e050f,_0x593c0f,_0x2a8650,_0x257ff8){
if(this['loaded']){
var _0x10f1f2=ig['system']['scale'];
_0x2a8650=(_0x2a8650?_0x2a8650:this['width'])*_0x10f1f2,_0x257ff8=(_0x257ff8?_0x257ff8:this['height'])*_0x10f1f2,ig['system']['context']['drawImage'](this['data'],_0x3e050f?_0x3e050f*_0x10f1f2:0x0,_0x593c0f?_0x593c0f*_0x10f1f2:0x0,_0x2a8650,_0x257ff8,ig['system']['getDrawPos'](_0x112c38),ig['system']['getDrawPos'](_0x32547a),_0x2a8650,_0x257ff8),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x288377,_0x1d1a46,_0x4e52e4,_0x46de1f,_0x51dfda,_0x49a215,_0x271264){
_0x51dfda=_0x51dfda?_0x51dfda:_0x46de1f;
if(this['loaded']&&!(_0x46de1f>this['width']||_0x51dfda>this['height'])){
var _0x3f03b2=ig['system']['scale'],_0x22c3a6=Math['floor'](_0x46de1f*_0x3f03b2),_0x32c156=Math['floor'](_0x51dfda*_0x3f03b2),_0x424de6=_0x49a215?-0x1:0x1,_0x536c36=_0x271264?-0x1:0x1;
if(_0x49a215||_0x271264)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x424de6,_0x536c36);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x4e52e4*_0x46de1f)%this['width']*_0x3f03b2,Math['floor'](_0x4e52e4*_0x46de1f/this['width'])*_0x51dfda*_0x3f03b2,_0x22c3a6,_0x32c156,ig['system']['getDrawPos'](_0x288377)*_0x424de6-(_0x49a215?_0x22c3a6:0x0),ig['system']['getDrawPos'](_0x1d1a46)*_0x536c36-(_0x271264?_0x32c156:0x0),_0x22c3a6,_0x32c156),(_0x49a215||_0x271264)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x5dce30 in ig['Image']['cache'])ig['Image']['cache'][_0x5dce30]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x5546ae){
this['_loadMetrics'](this['data']),this['parent'](_0x5546ae);

},'widthForString':function(_0xab287b){
if(-0x1!==_0xab287b['indexOf']('\x0a')){
_0xab287b=_0xab287b['split']('\x0a');
for(var _0x4c9d47=0x0,_0x2f8d55=0x0;
_0x2f8d55<_0xab287b['length'];
_0x2f8d55++)_0x4c9d47=Math['max'](_0x4c9d47,this['_widthForLine'](_0xab287b[_0x2f8d55]));
return _0x4c9d47;

}return this['_widthForLine'](_0xab287b);

},'_widthForLine':function(_0x464c1f){
for(var _0x2ab483=0x0,_0x2efa95=0x0;
_0x2efa95<_0x464c1f['length'];
_0x2efa95++)_0x2ab483+=this['widthMap'][_0x464c1f['charCodeAt'](_0x2efa95)-this['firstChar']]+this['letterSpacing'];
return _0x2ab483;

},'heightForString':function(_0x6a4e43){
return _0x6a4e43['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x8f9280,_0x19e440,_0x822fc0,_0xe5f983){
'string'!=typeof _0x8f9280&&(_0x8f9280=_0x8f9280['toString']());
if(-0x1!==_0x8f9280['indexOf']('\x0a')){
_0x8f9280=_0x8f9280['split']('\x0a');
for(var _0x49f6a5=this['height']+this['lineSpacing'],_0x29fd09=0x0;
_0x29fd09<_0x8f9280['length'];
_0x29fd09++)this['draw'](_0x8f9280[_0x29fd09],_0x19e440,_0x822fc0+_0x29fd09*_0x49f6a5,_0xe5f983);

}else{
if(_0xe5f983==ig['Font']['ALIGN']['RIGHT']||_0xe5f983==ig['Font']['ALIGN']['CENTER'])_0x29fd09=this['_widthForLine'](_0x8f9280),_0x19e440-=_0xe5f983==ig['Font']['ALIGN']['CENTER']?_0x29fd09/0x2:_0x29fd09;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x29fd09=0x0;
_0x29fd09<_0x8f9280['length'];
_0x29fd09++)_0xe5f983=_0x8f9280['charCodeAt'](_0x29fd09),_0x19e440+=this['_drawChar'](_0xe5f983-this['firstChar'],_0x19e440,_0x822fc0);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x8f9280['length'];

}
},'_drawChar':function(_0x185d82,_0x2b2835,_0x49a56c){
if(!this['loaded']||0x0>_0x185d82||_0x185d82>=this['indices']['length'])return 0x0;
var _0x598c91=ig['system']['scale'],_0x209b8f=this['widthMap'][_0x185d82]*_0x598c91,_0xacd8f6=(this['height']-0x2)*_0x598c91;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x185d82]*_0x598c91,0x0,_0x209b8f,_0xacd8f6,ig['system']['getDrawPos'](_0x2b2835),ig['system']['getDrawPos'](_0x49a56c),_0x209b8f,_0xacd8f6),this['widthMap'][_0x185d82]+this['letterSpacing'];

},'_loadMetrics':function(_0x207599){
this['height']=_0x207599['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0x418a0d=ig['getImagePixels'](_0x207599,0x0,_0x207599['height']-0x1,_0x207599['width'],0x1),_0x3f0f40=0x0,_0x46a1cd=0x0,_0x330b13=0x0;
_0x330b13<_0x207599['width'];
_0x330b13++){
var _0x50b9d4=0x4*_0x330b13+0x3;
0x7f<_0x418a0d['data'][_0x50b9d4]?_0x46a1cd++:0x80>_0x418a0d['data'][_0x50b9d4]&&_0x46a1cd&&(this['widthMap']['push'](_0x46a1cd),this['indices']['push'](_0x330b13-_0x46a1cd),_0x3f0f40++,_0x46a1cd=0x0);

}this['widthMap']['push'](_0x46a1cd),this['indices']['push'](_0x330b13-_0x46a1cd);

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
for(var _0x7569a9=new Audio(),_0x590566=0x0;
_0x590566<ig['Sound']['use']['length'];
_0x590566++){
var _0x154fb1=ig['Sound']['use'][_0x590566];
if(_0x7569a9['canPlayType'](_0x154fb1['mime'])){
this['format']=_0x154fb1;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x5a8db9,_0x39858d,_0x16ee1d){
var _0x38d0c6=ig['prefix']+_0x5a8db9['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x5a8db9]){
if(_0x39858d&&this['clips'][_0x5a8db9]['length']<ig['Sound']['channels'])for(_0x39858d=this['clips'][_0x5a8db9]['length'];
_0x39858d<ig['Sound']['channels'];
_0x39858d++){
var _0x3d7fd0=new Audio(_0x38d0c6);
_0x3d7fd0['load'](),this['clips'][_0x5a8db9]['push'](_0x3d7fd0);

}return this['clips'][_0x5a8db9][0x0];

}var _0x386939=new Audio(_0x38d0c6);
_0x16ee1d&&(_0x386939['addEventListener']('canplaythrough',function _0x2c3ec4(_0x322682){
_0x386939['removeEventListener']('canplaythrough',_0x2c3ec4,!0x1),_0x16ee1d(_0x5a8db9,!0x0,_0x322682);

},!0x1),_0x386939['addEventListener']('error',function(_0x17a637){
_0x16ee1d(_0x5a8db9,!0x1,_0x17a637);

},!0x1)),_0x386939['preload']='auto',_0x386939['load'](),this['clips'][_0x5a8db9]=[_0x386939];
if(_0x39858d){
for(_0x39858d=0x1;
_0x39858d<ig['Sound']['channels'];
_0x39858d++)_0x3d7fd0=new Audio(_0x38d0c6),_0x3d7fd0['load'](),this['clips'][_0x5a8db9]['push'](_0x3d7fd0);

}return _0x386939;

},'get':function(_0xd17bb9){
_0xd17bb9=this['clips'][_0xd17bb9];
for(var _0x1d2ff9=0x0,_0x4ea33e;
_0x4ea33e=_0xd17bb9[_0x1d2ff9++];
)if(_0x4ea33e['paused']||_0x4ea33e['ended'])return _0x4ea33e['ended']&&(_0x4ea33e['currentTime']=0x0),_0x4ea33e;
return _0xd17bb9[0x0]['pause'](),_0xd17bb9[0x0]['currentTime']=0x0,_0xd17bb9[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x25f361,_0x56a72a){
if(ig['Sound']['enabled']){
var _0x2fde0a=ig['soundManager']['load'](_0x25f361 instanceof ig['Sound']?_0x25f361['path']:_0x25f361,!0x1);
_0x2fde0a['loop']=this['_loop'],_0x2fde0a['volume']=this['_volume'],_0x2fde0a['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x2fde0a),_0x56a72a&&(this['namedTracks'][_0x56a72a]=_0x2fde0a),this['currentTrack']||(this['currentTrack']=_0x2fde0a);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x3c237f){
if(_0x3c237f&&this['namedTracks'][_0x3c237f])_0x3c237f=this['namedTracks'][_0x3c237f],_0x3c237f!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x3c237f);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x1590f1){
this['_loop']=_0x1590f1;
for(var _0x5beac1 in this['tracks'])this['tracks'][_0x5beac1]['loop']=_0x1590f1;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x37741a){
this['_volume']=_0x37741a['limit'](0x0,0x1);
for(var _0x40ebaa in this['tracks'])this['tracks'][_0x40ebaa]['volume']=this['_volume'];

},'fadeOut':function(_0x744489){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x744489),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x4e6d51=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x4e6d51?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x4e6d51;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x53dcb1,_0x24dd92){
this['path']=_0x53dcb1,this['multiChannel']=!0x1!==_0x24dd92,this['load']();

},'load':function(_0x5d21a5){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x5d21a5):ig['addResource'](this):_0x5d21a5&&_0x5d21a5(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x218d0b,_0x518ad6){
this['gameClass']=_0x218d0b,this['resources']=_0x518ad6,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0xaac9bd=0x0;
_0xaac9bd<this['resources']['length'];
_0xaac9bd++)this['_unloaded']['push'](this['resources'][_0xaac9bd]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x4426c3=0x0;
_0x4426c3<this['resources']['length'];
_0x4426c3++)this['loadResource'](this['resources'][_0x4426c3]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x4b56c5){
_0x4b56c5['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x133266,_0x133376){
if(_0x133376)this['_unloaded']['erase'](_0x133266);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x133266;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x59850c){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x59850c||0x0;

},'set':function(_0x54d0e9){
this['target']=_0x54d0e9||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x11fbde=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x11fbde;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x4be54e=Date['now']();
ig['Timer']['time']+=Math['min']((_0x4be54e-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x4be54e;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x1d3c98,_0x3b2876,_0x70c8a5,_0x4d87ea,_0x1e7e2b){
this['fps']=_0x3b2876,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x1d3c98),this['resize'](_0x70c8a5,_0x4d87ea,_0x1e7e2b),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x179c87,_0x4d34ef,_0x7cf5db){
this['width']=_0x179c87,this['height']=_0x4d34ef,this['scale']=_0x7cf5db||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x2cc858){
this['running']?this['newGameClass']=_0x2cc858:this['setGameNow'](_0x2cc858);

},'setGameNow':function(_0x5c842f){
ig['game']=new _0x5c842f(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x49c9fc){
if('function'==typeof _0x49c9fc['run'])this['delegate']=_0x49c9fc,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x56009f){
this['context']['fillStyle']=_0x56009f,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x1cc81f){
return Math['round'](_0x1cc81f)*this['scale'];

},'SMOOTH':function(_0x4c420e){
return Math['round'](_0x4c420e*this['scale']);

},'SUBPIXEL':function(_0x562554){
return _0x562554*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x5e70b2,_0x54bce2){
ig['setVendorAttribute'](_0x54bce2,'imageSmoothingEnabled',!0x1),_0x5e70b2['style']['imageRendering']='-moz-crisp-edges',_0x5e70b2['style']['imageRendering']='-o-crisp-edges',_0x5e70b2['style']['imageRendering']='-webkit-optimize-contrast',_0x5e70b2['style']['imageRendering']='crisp-edges',_0x5e70b2['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x8480ab,_0x313849){
ig['setVendorAttribute'](_0x313849,'imageSmoothingEnabled',!0x0),_0x8480ab['style']['imageRendering']='',_0x8480ab['style']['msInterpolationMode']='';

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
var _0x47f59a=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('wheel',_0x47f59a,!0x1),ig['system']['canvas']['addEventListener']('mousewheel',_0x47f59a,!0x1),ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x47f59a,!0x1),ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1),ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none');

}
},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1);

},'mousewheel':function(_0x227fca){
var _0x26ff13=this['bindings'][0x0<(_0x227fca['wheelDelta']?_0x227fca['wheelDelta']:-0x1*_0x227fca['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x26ff13&&(this['actions'][_0x26ff13]=!0x0,this['presses'][_0x26ff13]=!0x0,this['delayedKeyup'][_0x26ff13]=!0x0,_0x227fca['stopPropagation'](),_0x227fca['preventDefault']());

},'mousemove':function(_0x22004c){
var _0xb375ee=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xb375ee=ig['system']['scale']*(_0xb375ee/ ig['system']['realWidth']),_0x12a6cd={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x12a6cd=ig['system']['canvas']['getBoundingClientRect']()),_0x22004c=_0x22004c['touches']?_0x22004c['touches'][0x0]:_0x22004c,this['mouse']['x']=(_0x22004c['clientX']-_0x12a6cd['left'])/_0xb375ee,this['mouse']['y']=(_0x22004c['clientY']-_0x12a6cd['top'])/_0xb375ee;

},'contextmenu':function(_0x19dd72){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x19dd72['stopPropagation'](),_0x19dd72['preventDefault']());

},'keydown':function(_0x4fe9d0){
var _0x41fa32=_0x4fe9d0['target']['tagName'];
if(!('INPUT'==_0x41fa32||'TEXTAREA'==_0x41fa32)){
if(_0x41fa32='keydown'==_0x4fe9d0['type']?_0x4fe9d0['keyCode']:0x2==_0x4fe9d0['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x4fe9d0['type']||'mousedown'==_0x4fe9d0['type'])&&this['mousemove'](_0x4fe9d0),_0x41fa32=this['bindings'][_0x41fa32])this['actions'][_0x41fa32]=!0x0,this['locks'][_0x41fa32]||(this['presses'][_0x41fa32]=!0x0,this['locks'][_0x41fa32]=!0x0),_0x4fe9d0['stopPropagation'](),_0x4fe9d0['preventDefault']();

}
},'keyup':function(_0x3ee6a9){
var _0xad91bc=_0x3ee6a9['target']['tagName'];
if(!('INPUT'==_0xad91bc||'TEXTAREA'==_0xad91bc)){
if(_0xad91bc=this['bindings']['keyup'==_0x3ee6a9['type']?_0x3ee6a9['keyCode']:0x2==_0x3ee6a9['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0xad91bc]=!0x0,_0x3ee6a9['stopPropagation'](),_0x3ee6a9['preventDefault']();

}
},'devicemotion':function(_0x29d507){
this['accel']=_0x29d507['accelerationIncludingGravity'];

},'bind':function(_0x38a3e1,_0x4ee1ff){
0x0>_0x38a3e1?this['initMouse']():0x0<_0x38a3e1&&this['initKeyboard'](),this['bindings'][_0x38a3e1]=_0x4ee1ff;

},'bindTouch':function(_0x257fd9,_0x1e09ca){
var _0x90039a=ig['$'](_0x257fd9),_0x5546ab=this;
_0x90039a['addEventListener']('touchstart',function(_0x507fa2){
_0x5546ab['touchStart'](_0x507fa2,_0x1e09ca);

},!0x1),_0x90039a['addEventListener']('touchend',function(_0x1f5dfd){
_0x5546ab['touchEnd'](_0x1f5dfd,_0x1e09ca);

},!0x1),_0x90039a['addEventListener']('MSPointerDown',function(_0x176fba){
_0x5546ab['touchStart'](_0x176fba,_0x1e09ca);

},!0x1),_0x90039a['addEventListener']('MSPointerUp',function(_0x533269){
_0x5546ab['touchEnd'](_0x533269,_0x1e09ca);

},!0x1);

},'unbind':function(_0x1bc2f5){
this['delayedKeyup'][this['bindings'][_0x1bc2f5]]=!0x0,this['bindings'][_0x1bc2f5]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x4434d0){
return this['actions'][_0x4434d0];

},'pressed':function(_0x31088e){
return this['presses'][_0x31088e];

},'released':function(_0x5b0f86){
return!!this['delayedKeyup'][_0x5b0f86];

},'clearPressed':function(){
for(var _0x434182 in this['delayedKeyup'])this['actions'][_0x434182]=!0x1,this['locks'][_0x434182]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x3b1575,_0x113b37){
return this['actions'][_0x113b37]=!0x0,this['presses'][_0x113b37]=!0x0,_0x3b1575['stopPropagation'](),_0x3b1575['preventDefault'](),!0x1;

},'touchEnd':function(_0x5cedf6,_0x23bd8c){
return this['delayedKeyup'][_0x23bd8c]=!0x0,_0x5cedf6['stopPropagation'](),_0x5cedf6['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x485d17,_0x2c3178,_0x3fa6ac,_0x5f0fb9,_0x178017,_0x4b3c66,_0x49dcec){
ig['system']=new ig['System'](_0x485d17,_0x3fa6ac,_0x5f0fb9,_0x178017,_0x4b3c66||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x49dcec||ig['Loader'])(_0x2c3178,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x31bf07,_0xf65c04,_0x62f0ff){
this['width']=_0xf65c04,this['height']=_0x62f0ff,this['image']=new ig['Image'](_0x31bf07);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x81d4d6,_0x9a274e,_0x5e44db,_0x35df5c){
this['sheet']=_0x81d4d6,this['pivot']={
'x':_0x81d4d6['width']/0x2,'y':_0x81d4d6['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x9a274e,this['sequence']=_0x5e44db,this['stop']=!!_0x35df5c,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x8dca75){
this['timer']['set'](this['frameTime']*-_0x8dca75-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0xaec2fa=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0xaec2fa/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0xaec2fa%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x166033,_0x80b344){
var _0x51f0f1=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x166033>ig['system']['width']||_0x80b344>ig['system']['height']||(0x0>_0x166033+_0x51f0f1||0x0>_0x80b344+_0x51f0f1)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x166033,_0x80b344,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x166033+this['pivot']['x']),ig['system']['getDrawPos'](_0x80b344+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0xb98d40,_0x1d1107,_0x2777e7){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0xb98d40,this['pos']['y']=this['last']['y']=_0x1d1107,ig['merge'](this,_0x2777e7);

},'reset':function(_0x402c75,_0x2b72a8,_0x211288){
var _0x48082f=this['constructor']['prototype'];
this['pos']['x']=_0x402c75,this['pos']['y']=_0x2b72a8,this['last']['x']=_0x402c75,this['last']['y']=_0x2b72a8,this['vel']['x']=_0x48082f['vel']['x'],this['vel']['y']=_0x48082f['vel']['y'],this['accel']['x']=_0x48082f['accel']['x'],this['accel']['y']=_0x48082f['accel']['y'],this['health']=_0x48082f['health'],this['_killed']=_0x48082f['_killed'],this['standing']=_0x48082f['standing'],this['type']=_0x48082f['type'],this['checkAgainst']=_0x48082f['checkAgainst'],this['collides']=_0x48082f['collides'],ig['merge'](this,_0x211288);

},'addAnim':function(_0x4cb9b6,_0x5c4abc,_0x520054,_0x4e10f5){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x4cb9b6+'\x20to.';
return _0x5c4abc=new ig['Animation'](this['animSheet'],_0x5c4abc,_0x520054,_0x4e10f5),this['anims'][_0x4cb9b6]=_0x5c4abc,this['currentAnim']||(this['currentAnim']=_0x5c4abc),_0x5c4abc;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x30e098=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x30e098),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x811033,_0xcc11ad,_0x30127a,_0x339a70){
return _0xcc11ad?(_0x811033+_0xcc11ad*ig['system']['tick'])['limit'](-_0x339a70,_0x339a70):_0x30127a?(_0xcc11ad=_0x30127a*ig['system']['tick'],0x0<_0x811033-_0xcc11ad?_0x811033-_0xcc11ad:0x0>_0x811033+_0xcc11ad?_0x811033+_0xcc11ad:0x0):_0x811033['limit'](-_0x339a70,_0x339a70);

},'handleMovementTrace':function(_0x50472c){
this['standing']=!0x1,_0x50472c['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x50472c['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x50472c['collision']['slope']){
var _0x3b720e=_0x50472c['collision']['slope'];
if(0x0<this['bounciness']){
var _0x43fd37=this['vel']['x']*_0x3b720e['nx']+this['vel']['y']*_0x3b720e['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x3b720e['nx']*_0x43fd37)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x3b720e['ny']*_0x43fd37)*this['bounciness'];

}else _0x43fd37=(this['vel']['x']*_0x3b720e['x']+this['vel']['y']*_0x3b720e['y'])/(_0x3b720e['x']*_0x3b720e['x']+_0x3b720e['y']*_0x3b720e['y']),this['vel']['x']=_0x3b720e['x']*_0x43fd37,this['vel']['y']=_0x3b720e['y']*_0x43fd37,_0x3b720e=Math['atan2'](_0x3b720e['x'],_0x3b720e['y']),_0x3b720e>this['slopeStanding']['min']&&_0x3b720e<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x50472c['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x1ed7a6){
this['health']-=_0x1ed7a6,0x0>=this['health']&&this['kill']();

},'touches':function(_0x38010c){
return!(this['pos']['x']>=_0x38010c['pos']['x']+_0x38010c['size']['x']||this['pos']['x']+this['size']['x']<=_0x38010c['pos']['x']||this['pos']['y']>=_0x38010c['pos']['y']+_0x38010c['size']['y']||this['pos']['y']+this['size']['y']<=_0x38010c['pos']['y']);

},'distanceTo':function(_0x55cf44){
var _0x338027=this['pos']['x']+this['size']['x']/0x2-(_0x55cf44['pos']['x']+_0x55cf44['size']['x']/0x2);
return _0x55cf44=this['pos']['y']+this['size']['y']/0x2-(_0x55cf44['pos']['y']+_0x55cf44['size']['y']/0x2),Math['sqrt'](_0x338027*_0x338027+_0x55cf44*_0x55cf44);

},'angleTo':function(_0x40d910){
return Math['atan2'](_0x40d910['pos']['y']+_0x40d910['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x40d910['pos']['x']+_0x40d910['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x1c0d96,_0x2d366e){
_0x1c0d96['checkAgainst']&_0x2d366e['type']&&_0x1c0d96['check'](_0x2d366e),_0x2d366e['checkAgainst']&_0x1c0d96['type']&&_0x2d366e['check'](_0x1c0d96),_0x1c0d96['collides']&&_0x2d366e['collides']&&_0x1c0d96['collides']+_0x2d366e['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x1c0d96,_0x2d366e);

},ig['Entity']['solveCollision']=function(_0x246832,_0x3ea8da){
var _0x406d12=null;
if(_0x246832['collides']==ig['Entity']['COLLIDES']['LITE']||_0x3ea8da['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x406d12=_0x246832;
else{
if(_0x3ea8da['collides']==ig['Entity']['COLLIDES']['LITE']||_0x246832['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x406d12=_0x3ea8da;

}_0x246832['last']['x']+_0x246832['size']['x']>_0x3ea8da['last']['x']&&_0x246832['last']['x']<_0x3ea8da['last']['x']+_0x3ea8da['size']['x']?(_0x246832['last']['y']<_0x3ea8da['last']['y']?ig['Entity']['seperateOnYAxis'](_0x246832,_0x3ea8da,_0x406d12):ig['Entity']['seperateOnYAxis'](_0x3ea8da,_0x246832,_0x406d12),_0x246832['collideWith'](_0x3ea8da,'y'),_0x3ea8da['collideWith'](_0x246832,'y')):_0x246832['last']['y']+_0x246832['size']['y']>_0x3ea8da['last']['y']&&_0x246832['last']['y']<_0x3ea8da['last']['y']+_0x3ea8da['size']['y']&&(_0x246832['last']['x']<_0x3ea8da['last']['x']?ig['Entity']['seperateOnXAxis'](_0x246832,_0x3ea8da,_0x406d12):ig['Entity']['seperateOnXAxis'](_0x3ea8da,_0x246832,_0x406d12),_0x246832['collideWith'](_0x3ea8da,'x'),_0x3ea8da['collideWith'](_0x246832,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x44f625,_0x23c4ef,_0x5cdc14){
var _0x5af9d0=_0x44f625['pos']['x']+_0x44f625['size']['x']-_0x23c4ef['pos']['x'];
_0x5cdc14?(_0x5cdc14['vel']['x']=-_0x5cdc14['vel']['x']*_0x5cdc14['bounciness']+(_0x44f625===_0x5cdc14?_0x23c4ef:_0x44f625)['vel']['x'],_0x23c4ef=ig['game']['collisionMap']['trace'](_0x5cdc14['pos']['x'],_0x5cdc14['pos']['y'],_0x5cdc14==_0x44f625?-_0x5af9d0:_0x5af9d0,0x0,_0x5cdc14['size']['x'],_0x5cdc14['size']['y']),_0x5cdc14['pos']['x']=_0x23c4ef['pos']['x']):(_0x5cdc14=(_0x44f625['vel']['x']-_0x23c4ef['vel']['x'])/0x2,_0x44f625['vel']['x']=-_0x5cdc14,_0x23c4ef['vel']['x']=_0x5cdc14,_0x5cdc14=ig['game']['collisionMap']['trace'](_0x44f625['pos']['x'],_0x44f625['pos']['y'],-_0x5af9d0/0x2,0x0,_0x44f625['size']['x'],_0x44f625['size']['y']),_0x44f625['pos']['x']=Math['floor'](_0x5cdc14['pos']['x']),_0x44f625=ig['game']['collisionMap']['trace'](_0x23c4ef['pos']['x'],_0x23c4ef['pos']['y'],_0x5af9d0/0x2,0x0,_0x23c4ef['size']['x'],_0x23c4ef['size']['y']),_0x23c4ef['pos']['x']=Math['ceil'](_0x44f625['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x140f53,_0x22e25c,_0x4ee962){
var _0x5b777f=_0x140f53['pos']['y']+_0x140f53['size']['y']-_0x22e25c['pos']['y'];
if(_0x4ee962){
_0x22e25c=_0x140f53===_0x4ee962?_0x22e25c:_0x140f53,_0x4ee962['vel']['y']=-_0x4ee962['vel']['y']*_0x4ee962['bounciness']+_0x22e25c['vel']['y'];
var _0x30da27=0x0;
_0x4ee962==_0x140f53&&Math['abs'](_0x4ee962['vel']['y']-_0x22e25c['vel']['y'])<_0x4ee962['minBounceVelocity']&&(_0x4ee962['standing']=!0x0,_0x30da27=_0x22e25c['vel']['x']*ig['system']['tick']),_0x140f53=ig['game']['collisionMap']['trace'](_0x4ee962['pos']['x'],_0x4ee962['pos']['y'],_0x30da27,_0x4ee962==_0x140f53?-_0x5b777f:_0x5b777f,_0x4ee962['size']['x'],_0x4ee962['size']['y']),_0x4ee962['pos']['y']=_0x140f53['pos']['y'],_0x4ee962['pos']['x']=_0x140f53['pos']['x'];

}else ig['game']['gravity']&&(_0x22e25c['standing']||0x0<_0x140f53['vel']['y'])?(_0x4ee962=ig['game']['collisionMap']['trace'](_0x140f53['pos']['x'],_0x140f53['pos']['y'],0x0,-(_0x140f53['pos']['y']+_0x140f53['size']['y']-_0x22e25c['pos']['y']),_0x140f53['size']['x'],_0x140f53['size']['y']),_0x140f53['pos']['y']=_0x4ee962['pos']['y'],0x0<_0x140f53['bounciness']&&_0x140f53['vel']['y']>_0x140f53['minBounceVelocity']?_0x140f53['vel']['y']*=-_0x140f53['bounciness']:(_0x140f53['standing']=!0x0,_0x140f53['vel']['y']=0x0)):(_0x4ee962=(_0x140f53['vel']['y']-_0x22e25c['vel']['y'])/0x2,_0x140f53['vel']['y']=-_0x4ee962,_0x22e25c['vel']['y']=_0x4ee962,_0x30da27=_0x22e25c['vel']['x']*ig['system']['tick'],_0x4ee962=ig['game']['collisionMap']['trace'](_0x140f53['pos']['x'],_0x140f53['pos']['y'],_0x30da27,-_0x5b777f/0x2,_0x140f53['size']['x'],_0x140f53['size']['y']),_0x140f53['pos']['y']=_0x4ee962['pos']['y'],_0x140f53=ig['game']['collisionMap']['trace'](_0x22e25c['pos']['x'],_0x22e25c['pos']['y'],0x0,_0x5b777f/0x2,_0x22e25c['size']['x'],_0x22e25c['size']['y']),_0x22e25c['pos']['y']=_0x140f53['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x2e661b,_0x563832){
this['tilesize']=_0x2e661b,this['data']=_0x563832,this['height']=_0x563832['length'],this['width']=_0x563832[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x9bc261,_0x5a6625){
var _0x4af4cf=Math['floor'](_0x9bc261/this['tilesize']),_0x26c4af=Math['floor'](_0x5a6625/this['tilesize']);
return 0x0<=_0x4af4cf&&_0x4af4cf<this['width']&&0x0<=_0x26c4af&&_0x26c4af<this['height']?this['data'][_0x26c4af][_0x4af4cf]:0x0;

},'setTile':function(_0x4d8e48,_0x3bb60c,_0x3f5a85){
_0x4d8e48=Math['floor'](_0x4d8e48/this['tilesize']),_0x3bb60c=Math['floor'](_0x3bb60c/this['tilesize']),0x0<=_0x4d8e48&&_0x4d8e48<this['width']&&0x0<=_0x3bb60c&&_0x3bb60c<this['height']&&(this['data'][_0x3bb60c][_0x4d8e48]=_0x3f5a85);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x327022,_0x349cd5,_0x1ff11f){
this['parent'](_0x327022,_0x349cd5),this['tiledef']=_0x1ff11f||ig['CollisionMap']['defaultTileDef'];
for(var _0x58f87c in this['tiledef'])_0x58f87c|0x0>this['lastSlope']&&(this['lastSlope']=_0x58f87c|0x0);

},'trace':function(_0x134d2b,_0x5ac994,_0x140de2,_0x22517d,_0x23a27a,_0x23497f){
var _0x2d2703={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x134d2b,'y':_0x5ac994
},'tile':{
'x':0x0,'y':0x0
}
},_0x3c87ed=Math['ceil'](Math['max'](Math['abs'](_0x140de2),Math['abs'](_0x22517d))/this['tilesize']);
if(0x1<_0x3c87ed){
for(var _0x16773f=_0x140de2/_0x3c87ed,_0x195e4b=_0x22517d/_0x3c87ed,_0x361e95=0x0;
_0x361e95<_0x3c87ed&&(_0x16773f||_0x195e4b)&&!(this['_traceStep'](_0x2d2703,_0x134d2b,_0x5ac994,_0x16773f,_0x195e4b,_0x23a27a,_0x23497f,_0x140de2,_0x22517d,_0x361e95),_0x134d2b=_0x2d2703['pos']['x'],_0x5ac994=_0x2d2703['pos']['y'],_0x2d2703['collision']['x']&&(_0x140de2=_0x16773f=0x0),_0x2d2703['collision']['y']&&(_0x22517d=_0x195e4b=0x0),_0x2d2703['collision']['slope']);
_0x361e95++);

}else this['_traceStep'](_0x2d2703,_0x134d2b,_0x5ac994,_0x140de2,_0x22517d,_0x23a27a,_0x23497f,_0x140de2,_0x22517d,0x0);
return _0x2d2703;

},'_traceStep':function(_0x292562,_0x2c37c3,_0x526399,_0x5ab07c,_0x53555c,_0x27f0bf,_0x3ab50d,_0x58ecff,_0x44625d,_0x42881d){
_0x292562['pos']['x']+=_0x5ab07c,_0x292562['pos']['y']+=_0x53555c;
var _0x6fac16=0x0;
if(_0x5ab07c){
var _0x41401d=0x0<_0x5ab07c?_0x27f0bf:0x0,_0x3c8349=0x0>_0x5ab07c?this['tilesize']:0x0,_0x6fac16=Math['max'](Math['floor'](_0x526399/this['tilesize']),0x0),_0x373806=Math['min'](Math['ceil']((_0x526399+_0x3ab50d)/this['tilesize']),this['height']);
_0x5ab07c=Math['floor']((_0x292562['pos']['x']+_0x41401d)/this['tilesize']);
var _0x401d33=Math['floor']((_0x2c37c3+_0x41401d)/this['tilesize']);
if(0x0<_0x42881d||_0x5ab07c==_0x401d33||0x0>_0x401d33||_0x401d33>=this['width'])_0x401d33=-0x1;
if(0x0<=_0x5ab07c&&_0x5ab07c<this['width']){
for(var _0x2b1062=_0x6fac16;
_0x2b1062<_0x373806&&!(-0x1!=_0x401d33&&(_0x6fac16=this['data'][_0x2b1062][_0x401d33],0x1<_0x6fac16&&_0x6fac16<=this['lastSlope']&&this['_checkTileDef'](_0x292562,_0x6fac16,_0x2c37c3,_0x526399,_0x58ecff,_0x44625d,_0x27f0bf,_0x3ab50d,_0x401d33,_0x2b1062)));
_0x2b1062++)if(_0x6fac16=this['data'][_0x2b1062][_0x5ab07c],0x1==_0x6fac16||_0x6fac16>this['lastSlope']||0x1<_0x6fac16&&this['_checkTileDef'](_0x292562,_0x6fac16,_0x2c37c3,_0x526399,_0x58ecff,_0x44625d,_0x27f0bf,_0x3ab50d,_0x5ab07c,_0x2b1062)){
if(0x1<_0x6fac16&&_0x6fac16<=this['lastSlope']&&_0x292562['collision']['slope'])break;
_0x292562['collision']['x']=!0x0,_0x292562['tile']['x']=_0x6fac16,_0x2c37c3=_0x292562['pos']['x']=_0x5ab07c*this['tilesize']-_0x41401d+_0x3c8349,_0x58ecff=0x0;
break;

}
}
}if(_0x53555c){
_0x41401d=0x0<_0x53555c?_0x3ab50d:0x0,_0x53555c=0x0>_0x53555c?this['tilesize']:0x0,_0x6fac16=Math['max'](Math['floor'](_0x292562['pos']['x']/this['tilesize']),0x0),_0x3c8349=Math['min'](Math['ceil']((_0x292562['pos']['x']+_0x27f0bf)/this['tilesize']),this['width']),_0x2b1062=Math['floor']((_0x292562['pos']['y']+_0x41401d)/this['tilesize']),_0x373806=Math['floor']((_0x526399+_0x41401d)/this['tilesize']);
if(0x0<_0x42881d||_0x2b1062==_0x373806||0x0>_0x373806||_0x373806>=this['height'])_0x373806=-0x1;
if(0x0<=_0x2b1062&&_0x2b1062<this['height']){
for(_0x5ab07c=_0x6fac16;
_0x5ab07c<_0x3c8349&&!(-0x1!=_0x373806&&(_0x6fac16=this['data'][_0x373806][_0x5ab07c],0x1<_0x6fac16&&_0x6fac16<=this['lastSlope']&&this['_checkTileDef'](_0x292562,_0x6fac16,_0x2c37c3,_0x526399,_0x58ecff,_0x44625d,_0x27f0bf,_0x3ab50d,_0x5ab07c,_0x373806)));
_0x5ab07c++)if(_0x6fac16=this['data'][_0x2b1062][_0x5ab07c],0x1==_0x6fac16||_0x6fac16>this['lastSlope']||0x1<_0x6fac16&&this['_checkTileDef'](_0x292562,_0x6fac16,_0x2c37c3,_0x526399,_0x58ecff,_0x44625d,_0x27f0bf,_0x3ab50d,_0x5ab07c,_0x2b1062)){
if(0x1<_0x6fac16&&_0x6fac16<=this['lastSlope']&&_0x292562['collision']['slope'])break;
_0x292562['collision']['y']=!0x0,_0x292562['tile']['y']=_0x6fac16,_0x292562['pos']['y']=_0x2b1062*this['tilesize']-_0x41401d+_0x53555c;
break;

}
}
}
},'_checkTileDef':function(_0x378161,_0x33e174,_0x140514,_0x57b450,_0x2766f1,_0xcbbe3c,_0x2ea449,_0xfece03,_0x3d5a41,_0x58d15b){
var _0x2daa84=this['tiledef'][_0x33e174];
if(!_0x2daa84)return!0x1;
_0x33e174=(_0x2daa84[0x2]-_0x2daa84[0x0])*this['tilesize'];
var _0x498e9b=(_0x2daa84[0x3]-_0x2daa84[0x1])*this['tilesize'],_0x388355=_0x2daa84[0x4];
_0x2ea449=_0x140514+_0x2766f1+(0x0>_0x498e9b?_0x2ea449:0x0)-(_0x3d5a41+_0x2daa84[0x0])*this['tilesize'],_0xfece03=_0x57b450+_0xcbbe3c+(0x0<_0x33e174?_0xfece03:0x0)-(_0x58d15b+_0x2daa84[0x1])*this['tilesize'];
if(0x0<_0x33e174*_0xfece03-_0x498e9b*_0x2ea449){
if(0x0>_0x2766f1*-_0x498e9b+_0xcbbe3c*_0x33e174)return _0x388355;
_0x3d5a41=Math['sqrt'](_0x33e174*_0x33e174+_0x498e9b*_0x498e9b),_0x58d15b=_0x498e9b/_0x3d5a41,_0x3d5a41=-_0x33e174/_0x3d5a41;
var _0x2102f1=_0x2ea449*_0x58d15b+_0xfece03*_0x3d5a41,_0x2daa84=_0x58d15b*_0x2102f1,_0x2102f1=_0x3d5a41*_0x2102f1;
if(_0x2daa84*_0x2daa84+_0x2102f1*_0x2102f1>=_0x2766f1*_0x2766f1+_0xcbbe3c*_0xcbbe3c)return _0x388355||0.5>_0x33e174*(_0xfece03-_0xcbbe3c)-_0x498e9b*(_0x2ea449-_0x2766f1);
return _0x378161['pos']['x']=_0x140514+_0x2766f1-_0x2daa84,_0x378161['pos']['y']=_0x57b450+_0xcbbe3c-_0x2102f1,_0x378161['collision']['slope']={
'x':_0x33e174,'y':_0x498e9b,'nx':_0x58d15b,'ny':_0x3d5a41
},!0x0;

}return!0x1;

}
});
var _0x484279=0x1/0x3,_0x4cbb85=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x4cbb85,!0x0],0x6:[0x0,_0x4cbb85,0x1,_0x484279,!0x0],0x7:[0x0,_0x484279,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x4cbb85,0x1,0x1,0x0,!0x0],0x2b:[_0x484279,0x1,_0x4cbb85,0x0,!0x0],0x36:[0x0,0x1,_0x484279,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x484279,!0x0],0x1c:[0x0,_0x484279,0x1,_0x4cbb85,!0x0],0x1d:[0x0,_0x4cbb85,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x484279,0x1,!0x0],0x2c:[_0x484279,0x0,_0x4cbb85,0x1,!0x0],0x37:[_0x4cbb85,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x484279,0x0,0x0,!0x0],0x11:[0x1,_0x4cbb85,0x0,_0x484279,!0x0],0x12:[0x1,0x1,0x0,_0x4cbb85,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x484279,0x1,0x0,0x0,!0x0],0x29:[_0x4cbb85,0x1,_0x484279,0x0,!0x0],0x34:[0x1,0x1,_0x4cbb85,0x0,!0x0],0x26:[0x1,_0x4cbb85,0x0,0x1,!0x0],0x27:[0x1,_0x484279,0x0,_0x4cbb85,!0x0],0x28:[0x1,0x0,0x0,_0x484279,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x4cbb85,0x1,!0x0],0x2a:[_0x4cbb85,0x0,_0x484279,0x1,!0x0],0x35:[_0x484279,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x27e4eb,_0x3b1932,_0x1449ae,_0x3c57e2){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x27e4eb+_0x1449ae,'y':_0x3b1932+_0x3c57e2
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

},'init':function(_0x10ca41,_0x4bbcca,_0x32b8a4){
this['parent'](_0x10ca41,_0x4bbcca),this['setTileset'](_0x32b8a4);

},'setTileset':function(_0x39bc24){
this['tilesetName']=_0x39bc24 instanceof ig['Image']?_0x39bc24['path']:_0x39bc24,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x500af6,_0xc77e80){
this['scroll']['x']=_0x500af6/this['distance'],this['scroll']['y']=_0xc77e80/this['distance'];

},'preRenderMapToChunks':function(){
var _0x191778=this['width']*this['tilesize']*ig['system']['scale'],_0x55ad56=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x191778,_0x55ad56),this['chunkSize']);
var _0x48fb93=Math['ceil'](_0x191778/this['chunkSize']),_0x22cbf2=Math['ceil'](_0x55ad56/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x18bbfd=0x0;
_0x18bbfd<_0x22cbf2;
_0x18bbfd++){
this['preRenderedChunks'][_0x18bbfd]=[];
for(var _0x31055f=0x0;
_0x31055f<_0x48fb93;
_0x31055f++)this['preRenderedChunks'][_0x18bbfd][_0x31055f]=this['preRenderChunk'](_0x31055f,_0x18bbfd,_0x31055f==_0x48fb93-0x1?_0x191778-_0x31055f*this['chunkSize']:this['chunkSize'],_0x18bbfd==_0x22cbf2-0x1?_0x55ad56-_0x18bbfd*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x534c93,_0xec66af,_0x3189dd,_0x4e5310){
var _0x52bfc2=_0x3189dd/this['tilesize']/ ig['system']['scale']+0x1,_0xae33cd=_0x4e5310/this['tilesize']/ ig['system']['scale']+0x1,_0x3a1c3e=_0x534c93*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x3515fe=_0xec66af*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x534c93=Math['floor'](_0x534c93*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0xec66af=Math['floor'](_0xec66af*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x40dcdf=ig['$new']('canvas');
_0x40dcdf['width']=_0x3189dd,_0x40dcdf['height']=_0x4e5310,_0x40dcdf['retinaResolutionEnabled']=!0x1,_0x4e5310=_0x40dcdf['getContext']('2d'),ig['System']['scaleMode'](_0x40dcdf,_0x4e5310),_0x3189dd=ig['system']['context'],ig['system']['context']=_0x4e5310;
for(_0x4e5310=0x0;
_0x4e5310<_0x52bfc2;
_0x4e5310++)for(var _0x42e5a8=0x0;
_0x42e5a8<_0xae33cd;
_0x42e5a8++)if(_0x4e5310+_0x534c93<this['width']&&_0x42e5a8+_0xec66af<this['height']){
var _0x193274=this['data'][_0x42e5a8+_0xec66af][_0x4e5310+_0x534c93];
_0x193274&&this['tiles']['drawTile'](_0x4e5310*this['tilesize']-_0x3a1c3e,_0x42e5a8*this['tilesize']-_0x3515fe,_0x193274-0x1,this['tilesize']);

}return ig['system']['context']=_0x3189dd,_0x40dcdf;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x5930c2=ig['system']['getDrawPos'](this['scroll']['x']),_0x4aed4c=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x1a9f8d=this['width']*this['tilesize']*ig['system']['scale'],_0x5930c2=(_0x5930c2%_0x1a9f8d+_0x1a9f8d)%_0x1a9f8d,_0x1a9f8d=this['height']*this['tilesize']*ig['system']['scale'],_0x4aed4c=(_0x4aed4c%_0x1a9f8d+_0x1a9f8d)%_0x1a9f8d;
var _0x1a9f8d=Math['max'](Math['floor'](_0x5930c2/this['chunkSize']),0x0),_0x3fd590=Math['max'](Math['floor'](_0x4aed4c/this['chunkSize']),0x0),_0x34dc48=Math['ceil']((_0x5930c2+ig['system']['realWidth'])/this['chunkSize']),_0x3f4c56=Math['ceil']((_0x4aed4c+ig['system']['realHeight'])/this['chunkSize']),_0x511661=this['preRenderedChunks'][0x0]['length'],_0x438665=this['preRenderedChunks']['length'];
this['repeat']||(_0x34dc48=Math['min'](_0x34dc48,_0x511661),_0x3f4c56=Math['min'](_0x3f4c56,_0x438665));
for(var _0x10e91f=0x0;
_0x3fd590<_0x3f4c56;
_0x3fd590++){
for(var _0x3c4f46=0x0,_0x2edc5b=_0x1a9f8d;
_0x2edc5b<_0x34dc48;
_0x2edc5b++){
var _0x26bfda=this['preRenderedChunks'][_0x3fd590%_0x438665][_0x2edc5b%_0x511661],_0x391f91=-_0x5930c2+_0x2edc5b*this['chunkSize']-_0x3c4f46,_0x576a8a=-_0x4aed4c+_0x3fd590*this['chunkSize']-_0x10e91f;
ig['system']['context']['drawImage'](_0x26bfda,_0x391f91,_0x576a8a),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x391f91,_0x576a8a,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x26bfda['width']<this['chunkSize']&&_0x391f91+_0x26bfda['width']<ig['system']['realWidth']&&(_0x3c4f46+=this['chunkSize']-_0x26bfda['width'],_0x34dc48++);

}this['repeat']&&_0x26bfda['height']<this['chunkSize']&&_0x576a8a+_0x26bfda['height']<ig['system']['realHeight']&&(_0x10e91f+=this['chunkSize']-_0x26bfda['height'],_0x3f4c56++);

}
},'drawTiled':function(){
for(var _0x5180e3=0x0,_0x47fb2b=null,_0x5c0a90=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x59ac55=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x4f48d5=this['scroll']['x']%this['tilesize'],_0x360b25=this['scroll']['y']%this['tilesize'],_0x1c6812=-_0x4f48d5-this['tilesize'],_0x4f48d5=ig['system']['width']+this['tilesize']-_0x4f48d5,_0x318070=ig['system']['height']+this['tilesize']-_0x360b25,_0x172e5c=-0x1,_0x360b25=-_0x360b25-this['tilesize'];
_0x360b25<_0x318070;
_0x172e5c++,_0x360b25+=this['tilesize']){
var _0x5e5951=_0x172e5c+_0x59ac55;
if(_0x5e5951>=this['height']||0x0>_0x5e5951){
if(!this['repeat'])continue;
_0x5e5951=(_0x5e5951%this['height']+this['height'])%this['height'];

}for(var _0x21efe3=-0x1,_0x333e96=_0x1c6812;
_0x333e96<_0x4f48d5;
_0x21efe3++,_0x333e96+=this['tilesize']){
_0x5180e3=_0x21efe3+_0x5c0a90;
if(_0x5180e3>=this['width']||0x0>_0x5180e3){
if(!this['repeat'])continue;
_0x5180e3=(_0x5180e3%this['width']+this['width'])%this['width'];

}if(_0x5180e3=this['data'][_0x5e5951][_0x5180e3])(_0x47fb2b=this['anims'][_0x5180e3-0x1])?_0x47fb2b['draw'](_0x333e96,_0x360b25):this['tiles']['drawTile'](_0x333e96,_0x360b25,_0x5180e3-0x1,this['tilesize']);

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

},'loadLevel':function(_0xd98428){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x4c3e53=0x0;
_0x4c3e53<_0xd98428['entities']['length'];
_0x4c3e53++){
var _0x26ae0d=_0xd98428['entities'][_0x4c3e53];
this['spawnEntity'](_0x26ae0d['type'],_0x26ae0d['x'],_0x26ae0d['y'],_0x26ae0d['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x4c3e53=0x0;
_0x4c3e53<_0xd98428['layer']['length'];
_0x4c3e53++)if(_0x26ae0d=_0xd98428['layer'][_0x4c3e53],'collision'==_0x26ae0d['name'])this['collisionMap']=new ig['CollisionMap'](_0x26ae0d['tilesize'],_0x26ae0d['data']);
else{
var _0x5e6f1d=new ig['BackgroundMap'](_0x26ae0d['tilesize'],_0x26ae0d['data'],_0x26ae0d['tilesetName']);
_0x5e6f1d['anims']=this['backgroundAnims'][_0x26ae0d['tilesetName']]||{

},_0x5e6f1d['repeat']=_0x26ae0d['repeat'],_0x5e6f1d['distance']=_0x26ae0d['distance'],_0x5e6f1d['foreground']=!!_0x26ae0d['foreground'],_0x5e6f1d['preRender']=!!_0x26ae0d['preRender'],_0x5e6f1d['name']=_0x26ae0d['name'],this['backgroundMaps']['push'](_0x5e6f1d);

}for(_0x4c3e53=0x0;
_0x4c3e53<this['entities']['length'];
_0x4c3e53++)this['entities'][_0x4c3e53]['ready']();

},'loadLevelDeferred':function(_0x4b956f){
this['_levelToLoad']=_0x4b956f;

},'getMapByName':function(_0xa68457){
if('collision'==_0xa68457)return this['collisionMap'];
for(var _0x15e2af=0x0;
_0x15e2af<this['backgroundMaps']['length'];
_0x15e2af++)if(this['backgroundMaps'][_0x15e2af]['name']==_0xa68457)return this['backgroundMaps'][_0x15e2af];
return null;

},'getEntityByName':function(_0x58666c){
return this['namedEntities'][_0x58666c];

},'getEntitiesByType':function(_0x15afcc){
_0x15afcc='string'===typeof _0x15afcc?ig['global'][_0x15afcc]:_0x15afcc;
for(var _0x2fb86c=[],_0x3fe11e=0x0;
_0x3fe11e<this['entities']['length'];
_0x3fe11e++){
var _0x3e1fc2=this['entities'][_0x3fe11e];
_0x3e1fc2 instanceof _0x15afcc&&!_0x3e1fc2['_killed']&&_0x2fb86c['push'](_0x3e1fc2);

}return _0x2fb86c;

},'spawnEntity':function(_0x297692,_0x4f63a6,_0x5870da,_0x200a08){
var _0x350593='string'===typeof _0x297692?ig['global'][_0x297692]:_0x297692;
if(!_0x350593)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x297692;
return _0x297692=new _0x350593(_0x4f63a6,_0x5870da,_0x200a08||{

}),this['entities']['push'](_0x297692),_0x297692['name']&&(this['namedEntities'][_0x297692['name']]=_0x297692),_0x297692;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x22d7dd){
_0x22d7dd['name']&&delete this['namedEntities'][_0x22d7dd['name']],_0x22d7dd['_killed']=!0x0,_0x22d7dd['type']=ig['Entity']['TYPE']['NONE'],_0x22d7dd['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x22d7dd['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x22d7dd);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x1bae98=0x0;
_0x1bae98<this['_deferredKill']['length'];
_0x1bae98++)this['_deferredKill'][_0x1bae98]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x1bae98]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x5a6e71 in this['backgroundAnims']){
var _0x1bae98=this['backgroundAnims'][_0x5a6e71],_0x748782;
for(_0x748782 in _0x1bae98)_0x1bae98[_0x748782]['update']();

}
},'updateEntities':function(){
for(var _0x5de6b4=0x0;
_0x5de6b4<this['entities']['length'];
_0x5de6b4++){
var _0x3d9575=this['entities'][_0x5de6b4];
_0x3d9575['_killed']||_0x3d9575['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x212471;
for(_0x212471=0x0;
_0x212471<this['backgroundMaps']['length'];
_0x212471++){
var _0x43e630=this['backgroundMaps'][_0x212471];
if(_0x43e630['foreground'])break;
_0x43e630['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x43e630['draw']();

}this['drawEntities']();
for(_0x212471;
_0x212471<this['backgroundMaps']['length'];
_0x212471++)_0x43e630=this['backgroundMaps'][_0x212471],_0x43e630['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x43e630['draw']();

},'drawEntities':function(){
for(var _0x56bd98=0x0;
_0x56bd98<this['entities']['length'];
_0x56bd98++)this['entities'][_0x56bd98]['draw']();

},'checkEntities':function(){
for(var _0x336712={

},_0x4bdca9=0x0;
_0x4bdca9<this['entities']['length'];
_0x4bdca9++){
var _0x208627=this['entities'][_0x4bdca9];
if(!(_0x208627['type']==ig['Entity']['TYPE']['NONE']&&_0x208627['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x208627['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0xc545a9={

},_0x374691=Math['floor'](_0x208627['pos']['y']/this['cellSize']),_0x4bbf48=Math['floor']((_0x208627['pos']['x']+_0x208627['size']['x'])/this['cellSize'])+0x1,_0x41961c=Math['floor']((_0x208627['pos']['y']+_0x208627['size']['y'])/this['cellSize'])+0x1,_0x1c65be=Math['floor'](_0x208627['pos']['x']/this['cellSize']);
_0x1c65be<_0x4bbf48;
_0x1c65be++)for(var _0x24a02c=_0x374691;
_0x24a02c<_0x41961c;
_0x24a02c++)if(_0x336712[_0x1c65be]){
if(_0x336712[_0x1c65be][_0x24a02c]){
for(var _0x2c6012=_0x336712[_0x1c65be][_0x24a02c],_0x2daf0b=0x0;
_0x2daf0b<_0x2c6012['length'];
_0x2daf0b++)_0x208627['touches'](_0x2c6012[_0x2daf0b])&&!_0xc545a9[_0x2c6012[_0x2daf0b]['id']]&&(_0xc545a9[_0x2c6012[_0x2daf0b]['id']]=!0x0,ig['Entity']['checkPair'](_0x208627,_0x2c6012[_0x2daf0b]));
_0x2c6012['push'](_0x208627);

}else _0x336712[_0x1c65be][_0x24a02c]=[_0x208627];

}else _0x336712[_0x1c65be]={

},_0x336712[_0x1c65be][_0x24a02c]=[_0x208627];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x4ded4b,_0x12f54b){
return _0x4ded4b['zIndex']-_0x12f54b['zIndex'];

},'POS_X':function(_0x476541,_0x11d356){
return _0x476541['pos']['x']+_0x476541['size']['x']-(_0x11d356['pos']['x']+_0x11d356['size']['x']);

},'POS_Y':function(_0x17a01e,_0x370ada){
return _0x17a01e['pos']['y']+_0x17a01e['size']['y']-(_0x370ada['pos']['y']+_0x370ada['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.impact')['defines'](function(){
ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x4aac64=0x1,_0x569b6d={

};
window['ig']['setAnimation']=function(_0x583de5){
var _0x111386=_0x4aac64++;
_0x569b6d[_0x111386]=!0x0;
var _0x50dd20=ig['system']['fps']||0x3c;
performance['now']();
var _0x504cc1=function(_0x12f422){
if(_0x569b6d[_0x111386]){
window['requestAnimationFrame'](_0x504cc1);
for(_0x583de5();
performance['now']()-_0x12f422<0x3e8/_0x50dd20;
);

}
};
return window['requestAnimationFrame'](_0x504cc1),_0x111386;

},window['ig']['clearAnimation']=function(_0x493e8d){
delete _0x569b6d[_0x493e8d];

};

}
}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x32162a=Date['now'](),_0x1a14e9=(_0x32162a-ig['Timer']['_last'])/0x3e8;
0x0>_0x1a14e9&&(_0x1a14e9=0x0),ig['Timer']['time']+=Math['min'](_0x1a14e9,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x32162a;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['defines'](function(){
ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['mobile'];

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x59b8a9,_0x25b4e2){
_0x25b4e2['imageSmoothingEnabled']=_0x25b4e2['msImageSmoothingEnabled']=_0x25b4e2['mozImageSmoothingEnabled']=_0x25b4e2['oImageSmoothingEnabled']=!0x1,_0x59b8a9['style']['imageRendering']='-moz-crisp-edges',_0x59b8a9['style']['imageRendering']='-o-crisp-edges',_0x59b8a9['style']['imageRendering']='-webkit-optimize-contrast',_0x59b8a9['style']['imageRendering']='crisp-edges',_0x59b8a9['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x2dbdee,_0x331982){
_0x331982['imageSmoothingEnabled']=_0x331982['msImageSmoothingEnabled']=_0x331982['mozImageSmoothingEnabled']=_0x331982['oImageSmoothingEnabled']=!0x0,_0x2dbdee['style']['imageRendering']='',_0x2dbdee['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x1d08cf=!0x1;
try{
_0x1d08cf=window['self']!==window['top'],!0x1===_0x1d08cf&&(_0x1d08cf=0x0<window['frames']['length']);

}catch(_0x644d7b){
_0x1d08cf=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x2fe436){
var _0x481cde=_0x2fe436['target']['tagName'];
if(!('INPUT'==_0x481cde||'TEXTAREA'==_0x481cde)){
if(_0x481cde='keydown'==_0x2fe436['type']?_0x2fe436['keyCode']:0x2==_0x2fe436['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x1d08cf&&0x0>_0x481cde&&window['focus'](),('touchstart'==_0x2fe436['type']||'mousedown'==_0x2fe436['type'])&&this['mousemove'](_0x2fe436),_0x481cde=this['bindings'][_0x481cde])this['actions'][_0x481cde]=!0x0,this['locks'][_0x481cde]||(this['presses'][_0x481cde]=!0x0,this['locks'][_0x481cde]=!0x0),_0x2fe436['stopPropagation'](),_0x2fe436['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'initMouse':function(){
this['parent'](),ig['system']['canvas']['addEventListener']('mouseleave',this['mouseleave']['bind'](this),!0x1);

},'mousemove':function(_0x3a821e){
var _0x5835dc=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x43da9d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x43da9d=ig['system']['canvas']['getBoundingClientRect']()),_0x3a821e=_0x3a821e['touches']?_0x3a821e['touches'][0x0]:_0x3a821e,this['mouse']['x']=(_0x3a821e['clientX']-_0x43da9d['left'])/_0x5835dc,this['mouse']['y']=(_0x3a821e['clientY']-_0x43da9d['top'])/_0x5835dc;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x43aa3b){

}
},'mouseleave':function(){
this['clearState']('click');

},'keyup':function(_0x58529f){
var _0x3c08dc=_0x58529f['target']['tagName'];
if(!('INPUT'==_0x3c08dc||'TEXTAREA'==_0x3c08dc)){
if(_0x3c08dc=this['bindings']['keyup'==_0x58529f['type']?_0x58529f['keyCode']:0x2==_0x58529f['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
if(this['delayedKeyup'][_0x3c08dc]=!0x0,_0x58529f['stopPropagation'](),_0x58529f['preventDefault'](),ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x528671){

}
}
},'clearState':function(_0x131584){
this['actions'][_0x131584]=!0x1;

},'clearAllState':function(){
for(var _0x10b790 in this['actions'])this['clearState'](_0x10b790);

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
var _0x55854b=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x55854b&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
var _0x1a90ca=this['findSteeringWheelIndex'](this['list']);
this['isSupported']=_0x55854b&&0x0<=_0x1a90ca;

},'gamePadDisconnected':function(){
console['log']('A\x20gamepad\x20disconnected:'),this['isSupported']=!0x1;

},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x4eb47d){
return'object'==typeof _0x4eb47d?_0x4eb47d['pressed']:0x1==_0x4eb47d;

},'buttonDown':function(_0x2f2b2e){
console['log'](_0x2f2b2e);
if(_0x2f2b2e=this['bindings'][_0x2f2b2e])this['states'][_0x2f2b2e]=!0x0,this['downLocks'][_0x2f2b2e]||(this['presses'][_0x2f2b2e]=!0x0,this['downLocks'][_0x2f2b2e]=!0x0);

},'buttonUp':function(_0x5b8462){
if((_0x5b8462=this['bindings'][_0x5b8462])&&this['downLocks'][_0x5b8462]&&!this['upLocks'][_0x5b8462])this['states'][_0x5b8462]=!0x1,this['releases'][_0x5b8462]=!0x0,this['upLocks'][_0x5b8462]=!0x0;

},'clearPressed':function(){
for(var _0xef6a54 in this['releases'])this['states'][_0xef6a54]=!0x1,this['downLocks'][_0xef6a54]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x2ddd5f,_0x583966){
this['bindings'][_0x2ddd5f]=_0x583966;

},'unbind':function(_0x276de4){
this['releases'][this['bindings'][_0x276de4]]=!0x0,this['bindings'][_0x276de4]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x311d65){
return this['states'][_0x311d65];

},'pressed':function(_0x107688){
return this['presses'][_0x107688];

},'released':function(_0x246103){
return this['releases'][_0x246103];

},'clamp':function(_0x22c71d,_0x1fa823,_0x215a82){
return _0x22c71d<_0x1fa823?_0x1fa823:_0x22c71d>_0x215a82?_0x215a82:_0x22c71d;

},'findSteeringWheelIndex':function(_0x51f1f5){
for(var _0x5bb8f3=-0x1,_0x4f397d=0x0;
_0x4f397d<_0x51f1f5['length'];
_0x4f397d++)if(_0x51f1f5[_0x4f397d]&&'standard'!==_0x51f1f5[_0x4f397d]['mapping']){
_0x5bb8f3=_0x4f397d;
break;

}return _0x5bb8f3;

},'poll':function(){
if(this['isSupported']&&(this['accelerator']=this['steering']=this['brake']=0x0,this['list']=navigator['getGamepads'](),!(0x0>this['steeringIndex']&&(this['steeringIndex']=this['findSteeringWheelIndex'](this['list']),0x0>this['steeringIndex'])))){
for(var _0x35f47d in this['bindings']){
var _0x2a2501=this['list'][this['steeringIndex']];
_0x2a2501&&_0x2a2501['buttons']&&(this['buttonPressed'](_0x2a2501['buttons'][_0x35f47d])?this['buttonDown'](_0x35f47d):this['buttonUp'](_0x35f47d));

}_0x2a2501=this['list'][this['steeringIndex']],_0x35f47d=_0x2a2501['axes'][ig['WHEELKEY']['AXIS0']];
var _0x2acbb2=_0x2a2501['axes'][ig['WHEELKEY']['AXIS1']];
this['accelerator']=_0x2a2501['axes'][ig['WHEELKEY']['AXIS5']],this['steering']=_0x35f47d,this['brake']=_0x2acbb2,this['accelerator']=this['clamp'](this['accelerator'],-0x1,0x1),this['steering']=this['clamp'](this['steering'],-0x1,0x1),this['brake']=this['clamp'](this['brake'],-0x1,0x1);

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x59acc1,_0x1c5727){
this['x']=_0x59acc1||0x0,this['y']=_0x1c5727||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x6a38df){
return typeof _0x6a38df===this['valType']&&(this['y']=_0x6a38df),this['y'];

},'col':function(_0x597af2){
return typeof _0x597af2===this['valType']&&(this['x']=_0x597af2),this['x'];

},'add':function(_0x209b00){
return _0x209b00 instanceof Vector2?(this['x']+=_0x209b00['x'],this['y']+=_0x209b00['y']):(this['x']+=_0x209b00,this['y']+=_0x209b00),this;

},'sub':function(_0x1684c0){
return _0x1684c0 instanceof Vector2?(this['x']-=_0x1684c0['x'],this['y']-=_0x1684c0['y']):(this['x']-=_0x1684c0,this['y']-=_0x1684c0),this;

},'mul':function(_0x4a102f){
return _0x4a102f instanceof Vector2?(this['x']*=_0x4a102f['x'],this['y']*=_0x4a102f['y']):(this['x']*=_0x4a102f,this['y']*=_0x4a102f),this;

},'div':function(_0x2d3fd5){
return _0x2d3fd5 instanceof Vector2?(0x0!=_0x2d3fd5['x']&&(this['x']/=_0x2d3fd5['x']),0x0!=_0x2d3fd5['y']&&(this['y']/=_0x2d3fd5['y'])):0x0!=_0x2d3fd5&&(this['x']/=_0x2d3fd5,this['y']/=_0x2d3fd5),this;

},'equals':function(_0x46e08b){
return this['x']==_0x46e08b['x']&&this['y']==_0x46e08b['y'];

},'dot':function(_0x71546b){
return this['x']*_0x71546b['x']+this['y']*_0x71546b['y'];

},'cross':function(_0x12f926){
return this['x']*_0x12f926['y']-this['y']*_0x12f926['x'];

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

},'angleTo':function(_0x4a7d84){
return Math['acos'](this['dot'](_0x4a7d84)/(this['length']()*_0x4a7d84['length']()));

},'toArray':function(_0x3a3a6f){
return[this['x'],this['y']]['slice'](0x0,_0x3a3a6f||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x545cf5,_0x4da32f){
return this['x']=_0x545cf5,this['y']=_0x4da32f,this;

},'unit':function(){
var _0x3bba09=this['length']();
if(0x0<_0x3bba09)return new Vector2(this['x']/_0x3bba09,this['y']/_0x3bba09);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x555ee9=this['x'];
return this['x']=-this['y'],this['y']=_0x555ee9,this;

},'turnLeft':function(){
var _0x127796=this['x'];
return this['x']=this['y'],this['y']=-_0x127796,this;

},'rotate':function(_0x459f6c){
var _0x327709=this['clone']();
return this['x']=_0x327709['x']*Math['cos'](_0x459f6c)-_0x327709['y']*Math['sin'](_0x459f6c),this['y']=_0x327709['x']*Math['sin'](_0x459f6c)+_0x327709['y']*Math['cos'](_0x459f6c),this;

}
},Vector2['negative']=function(_0x116ee9){
return new Vector2(-_0x116ee9['x'],-_0x116ee9['y']);

},Vector2['add']=function(_0x3f8504,_0x1c38b4){
return _0x1c38b4 instanceof Vector2?new Vector2(_0x3f8504['x']+_0x1c38b4['x'],_0x3f8504['y']+_0x1c38b4['y']):new Vector2(_0x3f8504['x']+v,_0x3f8504['y']+v);

},Vector2['subtract']=function(_0x4bebd2,_0x22db4a){
return _0x22db4a instanceof Vector2?new Vector2(_0x4bebd2['x']-_0x22db4a['x'],_0x4bebd2['y']-_0x22db4a['y']):new Vector2(_0x4bebd2['x']-v,_0x4bebd2['y']-v);

},Vector2['multiply']=function(_0x4a2091,_0x4f65c8){
return _0x4f65c8 instanceof Vector2?new Vector2(_0x4a2091['x']*_0x4f65c8['x'],_0x4a2091['y']*_0x4f65c8['y']):new Vector2(_0x4a2091['x']*v,_0x4a2091['y']*v);

},Vector2['divide']=function(_0x47ed53,_0x5d34ba){
return _0x5d34ba instanceof Vector2?new Vector2(_0x47ed53['x']/_0x5d34ba['x'],_0x47ed53['y']/_0x5d34ba['y']):new Vector2(_0x47ed53['x']/v,_0x47ed53['y']/v);

},Vector2['equals']=function(_0x46c836,_0x4cb1ca){
return _0x46c836['x']==_0x4cb1ca['x']&&_0x46c836['y']==_0x4cb1ca['y'];

},Vector2['dot']=function(_0x1a7a03,_0x19b163){
return _0x1a7a03['x']*_0x19b163['x']+_0x1a7a03['y']*_0x19b163['y'];

},Vector2['cross']=function(_0x46abd7,_0x46f543){
return _0x46abd7['x']*_0x46f543['y']-_0x46abd7['y']*_0x46f543['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x4cd434,_0xaa2aac,_0xc8771a,_0x2281f5){
this['r']=_0x4cd434||0x0,this['g']=_0xaa2aac||0x0,this['b']=_0xc8771a||0x0,this['a']=_0x2281f5||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x4f8b9e=this['r']['toString'](0x10),_0x5712da=this['g']['toString'](0x10),_0x40a689=this['b']['toString'](0x10);
0x2>_0x4f8b9e['length'];
)_0x4f8b9e='0'+_0x4f8b9e;
for(;
0x2>_0x5712da['length'];
)_0x5712da='0'+_0x5712da;
for(;
0x2>_0x40a689['length'];
)_0x40a689='0'+_0x40a689;
return'#'+_0x4f8b9e+_0x5712da+_0x40a689;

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
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x54efe2=document['createElement']('style');
_0x54efe2['type']='text/css';
for(var _0x12cb18='',_0x407402=0x0;
_0x407402<this['fonts']['length'];
_0x407402++)var _0x3208c0=this['fonts'][_0x407402],_0x12cb18=_0x12cb18+('@font-face\x20{
font-family:\x20\x27'+_0x3208c0['name']+'\x27;
src:\x20url(\x27'+_0x3208c0['source']+'.eot\x27);
src:\x20url(\x27'+_0x3208c0['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x3208c0['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x3208c0['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x3208c0['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x3208c0['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x54efe2['appendChild'](document['createTextNode'](_0x12cb18)),document['head']['appendChild'](_0x54efe2);

}
},'isValid':function(){
for(var _0xcbf669=0x0;
_0xcbf669<this['fonts']['length'];
_0xcbf669++)if(!this['_isValidName'](this['fonts'][_0xcbf669]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x90bf08){
return-0x1==_0x90bf08['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x4b304a,_0x435da6){
this['onload']=_0x4b304a,this['onerror']=_0x435da6;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x17e44e=[],_0x8539de=0x0;
_0x8539de<this['fontInfo']['fonts']['length'];
_0x8539de++){
var _0x48ead6=new FontFaceObserver(this['fontInfo']['fonts'][_0x8539de]['name']);
_0x17e44e['push'](_0x48ead6['load']());

}Promise['all'](_0x17e44e)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x3a6649,_0x32df57,_0x40bbe1,_0x3ebcc9){
if(this['JQUERYAVAILABLE'])_0x3a6649['on'](_0x32df57,_0x40bbe1);
else _0x3a6649['addEventListener'](_0x32df57,_0x40bbe1,_0x3ebcc9);

},'create':function(_0xe61245){
return this['JQUERYAVAILABLE']?$('<'+_0xe61245+'>'):ig['$new'](_0xe61245);

},'getElementByClass':function(_0x1e2f55){
return this['JQUERYAVAILABLE']?$('.'+_0x1e2f55):document['getElementsByClassName'](_0x1e2f55);

},'getElementById':function(_0x5eb070){
return this['JQUERYAVAILABLE']?0x0<$(_0x5eb070)['length']?$(_0x5eb070):null:ig['$'](_0x5eb070);

},'appendChild':function(_0x370902,_0x3e4b7a){
this['JQUERYAVAILABLE']?_0x370902['append'](_0x3e4b7a):_0x370902['appendChild'](_0x3e4b7a);

},'appendToBody':function(_0x4d6e12){
this['JQUERYAVAILABLE']?$('body')['append'](_0x4d6e12):document['body']['appendChild'](_0x4d6e12);

},'resize':function(_0x3ff3bb,_0x526227,_0x4d0eca){
if(this['JQUERYAVAILABLE'])_0x3ff3bb['width'](_0x526227['toFixed'](0x2)),_0x3ff3bb['height'](_0x4d0eca['toFixed'](0x2));
else{
var _0x3e5bf4=_0x3ff3bb['style']['visibility'];
_0x526227='width:'+_0x526227['toFixed'](0x2)+'px;
\x20height:'+_0x4d0eca['toFixed'](0x2)+'px;
',this['attr'](_0x3ff3bb,'style',_0x526227),_0x3ff3bb['style']['visibility']=_0x3e5bf4;

}
},'resizeOffsetLeft':function(_0x5dd931,_0xce67c4,_0x38e134,_0x1ff90c){
if(this['JQUERYAVAILABLE'])_0x5dd931['width'](_0xce67c4['toFixed'](0x2)),_0x5dd931['height'](_0x38e134['toFixed'](0x2)),_0x5dd931['css']('left',_0x1ff90c);
else{
var _0x1f3f60=_0x5dd931['style']['visibility'];
_0xce67c4='width:'+_0xce67c4['toFixed'](0x2)+'px;
\x20height:'+_0x38e134['toFixed'](0x2)+'px;
\x20left:\x20'+_0x1ff90c['toFixed'](0x2)+'px;
',this['attr'](_0x5dd931,'style',_0xce67c4),_0x5dd931['style']['visibility']=_0x1f3f60;

}
},'resizeOffset':function(_0x1567a4,_0x1ce083,_0x2424a7,_0x333861,_0x2460aa){
if(this['JQUERYAVAILABLE'])_0x1567a4['width'](_0x1ce083['toFixed'](0x2)),_0x1567a4['height'](_0x2424a7['toFixed'](0x2)),_0x1567a4['css']('left',_0x333861),_0x1567a4['css']('top',_0x2460aa);
else{
var _0x382793=_0x1567a4['style']['visibility'];
_0x1ce083='width:'+_0x1ce083['toFixed'](0x2)+'px;
\x20height:'+_0x2424a7['toFixed'](0x2)+'px;
\x20left:\x20'+_0x333861['toFixed'](0x2)+'px;
\x20top:\x20'+_0x2460aa['toFixed'](0x2)+'px;
',this['attr'](_0x1567a4,'style',_0x1ce083),_0x1567a4['style']['visibility']=_0x382793;

}
},'css':function(_0x57b4e7,_0x403837){
if(this['JQUERYAVAILABLE'])_0x57b4e7['css'](_0x403837);
else{
var _0x17a464='',_0x3c98b4;
for(_0x3c98b4 in _0x403837)_0x17a464+=_0x3c98b4+':'+_0x403837[_0x3c98b4]+';
';
this['attr'](_0x57b4e7,'style',_0x17a464);

}
},'getOffsets':function(_0x4d05c6){
return this['JQUERYAVAILABLE']?(_0x4d05c6=_0x4d05c6['offset'](),{
'left':_0x4d05c6['left'],'top':_0x4d05c6['top']
}):{
'left':_0x4d05c6['offsetLeft'],'top':_0x4d05c6['offsetTop']
};

},'attr':function(_0x3e8fc5,_0x3dd708,_0x1a11f8){
if('undefined'===typeof _0x1a11f8)return this['JQUERYAVAILABLE']?_0x3e8fc5['attr'](_0x3dd708):_0x3e8fc5['getAttribute'](_0x3dd708);
this['JQUERYAVAILABLE']?_0x3e8fc5['attr'](_0x3dd708,_0x1a11f8):_0x3e8fc5['setAttribute'](_0x3dd708,_0x1a11f8);

},'show':function(_0x574f70){
_0x574f70&&'undefined'!==typeof _0x574f70&&(this['JQUERYAVAILABLE']?(_0x574f70['show'](),_0x574f70['css']('visibility','visible')):_0x574f70&&(_0x574f70['style']?_0x574f70['style']['visibility']='visible':_0x574f70[0x0]&&(_0x574f70[0x0]['style']['visibility']='visible')));

},'hide':function(_0x50cb4){
_0x50cb4&&'undefined'!==typeof _0x50cb4&&(this['JQUERYAVAILABLE']?(_0x50cb4['hide'](),_0x50cb4['css']('visibility','hidden')):_0x50cb4&&(_0x50cb4['style']?_0x50cb4['style']['visibility']='hidden':_0x50cb4[0x0]&&(_0x50cb4[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x1cb612){
for(var _0x387ef2=window['location']['search']['substring'](0x1)['split']('&'),_0x235499=0x0;
_0x235499<_0x387ef2['length'];
_0x235499++){
var _0xb3b5c=_0x387ef2[_0x235499]['match'](/([^=]+?)=(.+)/);
if(_0xb3b5c&&decodeURIComponent(_0xb3b5c[0x1])==_0x1cb612)return decodeURIComponent(_0xb3b5c[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x2f8de6=this['getQueryVariable']('device');
if(_0x2f8de6)switch(_0x2f8de6){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x4decdd=this['getQueryVariable']('force-rotate');
if(_0x4decdd)switch(_0x4decdd){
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
},'init':function(_0x3d7a70){
this['domHandler']=_0x3d7a70;
if('undefined'===typeof _0x3d7a70)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix'](),$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x180abc=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x180abc['x'],this['mobile']['actualSize']['y']/_0x180abc['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x14bf7e=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x14bf7e=_0x14bf7e['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x180abc['x']*_0x14bf7e,this['mobile']['actualSize']['y']=_0x180abc['y']*_0x14bf7e,this['scaleRatioMultiplier']['x']=_0x14bf7e,this['scaleRatioMultiplier']['y']=_0x14bf7e;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x180abc=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x180abc['x'],this['desktop']['actualSize']['y']/_0x180abc['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x14bf7e=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x14bf7e=_0x14bf7e['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x180abc['x']*_0x14bf7e,this['desktop']['actualSize']['y']=_0x180abc['y']*_0x14bf7e,this['scaleRatioMultiplier']['x']=_0x14bf7e,this['scaleRatioMultiplier']['y']=_0x14bf7e);

},'resizeLayers':function(){
for(var _0xc6e31a=0x0;
_0xc6e31a<this['coreDivsToResize']['length'];
_0xc6e31a++){
var _0x4540af=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0xc6e31a]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x1112b4=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x44216a=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x1112b4&&(_0x1112b4=0x0),0x0>_0x44216a&&(_0x44216a=0x0),ig['domHandler']['resizeOffset'](_0x4540af,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x1112b4,_0x44216a);
var _0x5e2c59=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x4540af,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x5e2c59=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x1112b4=Math['min'](_0x5e2c59['x'],_0x5e2c59['y']),_0x5e2c59=this['mobile']['actualResolution']['y']*_0x1112b4,_0x5aa913=this['mobile']['actualResolution']['x']*_0x1112b4,_0x1112b4=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x5e2c59/0x2),_0x44216a=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x5aa913/0x2);
0x0>_0x1112b4&&(_0x1112b4=0x0),0x0>_0x44216a&&(_0x44216a=0x0),ig['domHandler']['resizeOffset'](_0x4540af,Math['floor'](_0x5e2c59),Math['floor'](_0x5aa913),_0x1112b4,_0x44216a);

}
}
}else ig['domHandler']['resize'](_0x4540af,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x4540af,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x1112b4=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x44216a=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x1112b4&&(_0x1112b4=0x0),0x0>_0x44216a&&(_0x44216a=0x0),ig['domHandler']['resizeOffset'](_0x4540af,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x1112b4,_0x44216a));

}for(var _0x333b5e in this['adsToResize'])_0xc6e31a=ig['domHandler']['getElementById']('#'+_0x333b5e),_0x4540af=ig['domHandler']['getElementById']('#'+_0x333b5e+'-Box'),_0x5e2c59=(window['innerWidth']-this['adsToResize'][_0x333b5e]['box-width'])/0x2+'px',_0x1112b4=(window['innerHeight']-this['adsToResize'][_0x333b5e]['box-height'])/0x2+'px',_0xc6e31a&&ig['domHandler']['css'](_0xc6e31a,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x4540af&&ig['domHandler']['css'](_0x4540af,{
'left':_0x5e2c59,'top':_0x1112b4
});
_0xc6e31a=ig['domHandler']['getElementById']('#canvas'),_0x4540af=ig['domHandler']['getOffsets'](_0xc6e31a),_0xc6e31a=_0x4540af['left'],_0x4540af=_0x4540af['top'],_0x5e2c59=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x333b5e in this['dynamicClickableEntityDivs']){
_0x1112b4=ig['domHandler']['getElementById']('#'+_0x333b5e);
if(ig['ua']['mobile']){
var _0x5aa913=this['dynamicClickableEntityDivs'][_0x333b5e]['entity_pos_x'],_0x42516e=this['dynamicClickableEntityDivs'][_0x333b5e]['entity_pos_y'],_0xb9cc25=this['dynamicClickableEntityDivs'][_0x333b5e]['width'],_0x44216a=this['dynamicClickableEntityDivs'][_0x333b5e]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x5aa913=Math['floor'](_0xc6e31a+_0x5aa913*this['scaleRatioMultiplier']['x'])+'px',_0x42516e=Math['floor'](_0x4540af+_0x42516e*this['scaleRatioMultiplier']['y'])+'px',_0xb9cc25=Math['floor'](_0xb9cc25*this['scaleRatioMultiplier']['x'])+'px',_0x44216a=Math['floor'](_0x44216a*this['scaleRatioMultiplier']['y'])+'px'):(_0x5aa913=Math['floor'](_0x5aa913*this['sizeRatio']['x'])+'px',_0x42516e=Math['floor'](_0x42516e*this['sizeRatio']['y'])+'px',_0xb9cc25=Math['floor'](_0xb9cc25*this['sizeRatio']['x'])+'px',_0x44216a=Math['floor'](_0x44216a*this['sizeRatio']['y'])+'px');

}else _0x5aa913=this['dynamicClickableEntityDivs'][_0x333b5e]['entity_pos_x'],_0x42516e=this['dynamicClickableEntityDivs'][_0x333b5e]['entity_pos_y'],_0xb9cc25=this['dynamicClickableEntityDivs'][_0x333b5e]['width'],_0x44216a=this['dynamicClickableEntityDivs'][_0x333b5e]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x5aa913=Math['floor'](_0x5aa913*this['sizeRatio']['x'])+'px',_0x42516e=Math['floor'](_0x42516e*this['sizeRatio']['y'])+'px',_0xb9cc25=Math['floor'](_0xb9cc25*this['sizeRatio']['x'])+'px',_0x44216a=Math['floor'](_0x44216a*this['sizeRatio']['y'])+'px'):(_0x5aa913=Math['floor'](_0xc6e31a+_0x5aa913*this['scaleRatioMultiplier']['x'])+'px',_0x42516e=Math['floor'](_0x4540af+_0x42516e*this['scaleRatioMultiplier']['y'])+'px',_0xb9cc25=Math['floor'](_0xb9cc25*this['scaleRatioMultiplier']['x'])+'px',_0x44216a=Math['floor'](_0x44216a*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x1112b4,{
'float':'left','position':'absolute','left':_0x5aa913,'top':_0x42516e,'width':_0xb9cc25,'height':_0x44216a,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x333b5e]['font-size']&&ig['domHandler']['css'](_0x1112b4,{
'font-size':this['dynamicClickableEntityDivs'][_0x333b5e]['font-size']*_0x5e2c59+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
window['globalResizeEvent']&&window['globalResizeEvent'](),this['sizeCalcs'](),this['resizeLayers'](),window['globalResizeEvent']&&window['globalResizeEvent']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x45743c=!0x1,_0x45743c=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x1587bd=this['domHandler']['getElementById']('#orientate'),_0x5045dc=this['domHandler']['getElementById']('#game');
_0x45743c?(this['domHandler']['show'](_0x1587bd),this['domHandler']['hide'](_0x5045dc),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x5045dc),this['domHandler']['hide'](_0x1587bd),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}!0x1==ig['ua']['mobile']?this['resize']():(this['resize'](),this['resizeAds']());

},'resizeAds':function(){
for(var _0x480c15 in this['adsToResize']){
var _0x4545af=ig['domHandler']['getElementById']('#'+_0x480c15),_0xf79486=ig['domHandler']['getElementById']('#'+_0x480c15+'-Box'),_0x3ff8f4=(window['innerWidth']-this['adsToResize'][_0x480c15]['box-width'])/0x2+'px',_0x3a3377=(window['innerHeight']-this['adsToResize'][_0x480c15]['box-height'])/0x2+'px';
_0x4545af&&ig['domHandler']['css'](_0x4545af,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0xf79486&&ig['domHandler']['css'](_0xf79486,{
'left':_0x3ff8f4,'top':_0x3a3377
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x136694){
return _0x136694['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x1b01ee){
return _0x1b01ee['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x329b33){
return _0x329b33['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this)),window['addEventListener']('orientationchange',this['orientationDelayHandler2']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler2']['bind'](this))),document['ontouchmove']=function(_0x5cf149){
window['scrollTo'](0x0,0x1),_0x5cf149['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x17e404=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x4e037f='ontouchstart'in document['documentElement'];
if(_0x17e404&&_0x4e037f){
var _0x22c3a1=_0x17e404=!0x1,_0x13c106=0x0,_0x3dacf2=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x17e404=!0x0);

}catch(_0x2bce22){

}try{
if(_0x17e404)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x386f66){

}_0x17e404=document['head']||document['body'],_0x4e037f=document['createElement']('style'),_0x4e037f['type']='text/css',_0x4e037f['styleSheet']?_0x4e037f['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x4e037f['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x17e404['appendChild'](_0x4e037f);
try{
addEventListener('test',null,{
get 'passive'(){
_0x22c3a1=!0x0;

}
});

}catch(_0x48c1ed){

}document['addEventListener']('touchstart',function(_0x2dad4c){
0x1===_0x2dad4c['touches']['length']&&(_0x13c106=_0x2dad4c['touches'][0x0]['clientY'],_0x3dacf2=0x0===window['pageYOffset']);

},!!_0x22c3a1&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x5059e5){
var _0x5e3c67;
if(_0x5e3c67=_0x3dacf2){
_0x3dacf2=!0x1,_0x5e3c67=_0x5059e5['touches'][0x0]['clientY'];
var _0x51abc2=_0x5e3c67-_0x13c106;
_0x5e3c67=(_0x13c106=_0x5e3c67,0x0<_0x51abc2);

}if(_0x5e3c67)return _0x5059e5['preventDefault']();

},!!_0x22c3a1&&{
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
},'run':function(_0x4eff6e,_0x2f574c){
if(this['apiAvailable'][_0x4eff6e])this['apiAvailable'][_0x4eff6e](_0x2f574c);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x1b97d0){
this['debug']&&console['log']('play\x20sound\x20',_0x1b97d0);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x553aca){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x553aca?this['stayMuteFlag']=!0x0:_0x553aca&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x72fd52){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x72fd52?this['stayMuteFlag']=!0x1:_0x72fd52&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x2b5d03,_0x112137){
this['parent'](_0x2b5d03,_0x112137);
for(var _0x3ff265 in _0x2b5d03)this['soundList'][_0x3ff265]=_0x3ff265,ig['music']['add'](_0x2b5d03[_0x3ff265]['path']+'.*',_0x3ff265);
_0x112137&&_0x112137['loop']&&(ig['music']['loop']=_0x112137['loop']);

},'play':function(_0x19f194){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x19f194?ig['music']['play'](_0x19f194):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x4bc92a){
console['log']('impactmusic:',_0x4bc92a),ig['music']['volume']=0x0>_0x4bc92a?0x0:isNaN(_0x4bc92a)?0x1:0x1<_0x4bc92a?0x1:_0x4bc92a;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x3f53bc){
this['parent'](_0x3f53bc),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x394eae){
this['parent'](_0x394eae),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x3f9849,_0x2554b0){
this['parent'](_0x3f9849,_0x2554b0);
for(var _0x16cb08 in _0x3f9849){
var _0x55ff98=new ig['Sound'](_0x3f9849[_0x16cb08]['path']+'.*');
this['soundList'][_0x16cb08]=_0x55ff98;

}
},'play':function(_0x3544be){
this['stayMuteFlag']||('object'===typeof _0x3544be?(console['log'](_0x3544be+'\x20exists'),_0x3544be['play']()):'string'===typeof _0x3544be&&this['soundList'][_0x3544be]['play']());

},'stop':function(_0x3df827){
this['parent'](_0x3df827),_0x3df827['stop']();

},'volume':function(_0x2bfd35){
ig['soundManager']['volume']=0x0>_0x2bfd35?0x0:isNaN(_0x2bfd35)?0x1:0x1<_0x2bfd35?0x1:_0x2bfd35;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x38f1f5){
this['parent'](_0x38f1f5),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x488b98){
this['parent'](_0x488b98),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x34b25c,_0x1c8e05){
this['parent'](_0x34b25c,_0x1c8e05);
for(var _0x2b2f9a in _0x34b25c){
var _0x272d1f=_0x34b25c[_0x2b2f9a]['path'],_0x272d1f=new Howl({
'src':[_0x272d1f+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x272d1f+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x2b2f9a]=_0x272d1f;

}
},'play':function(_0x1677c9){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x1677c9?_0x1677c9['play']():'string'===typeof _0x1677c9&&this['soundList'][_0x1677c9]['play']());

},'stop':function(_0x4fa25d){
this['parent'](_0x4fa25d),'object'===typeof _0x4fa25d?_0x4fa25d['stop']():'string'===typeof _0x4fa25d&&this['soundList'][_0x4fa25d]['stop']();

},'volume':function(_0x3a68c5){
for(var _0x1715b6 in this['soundList']){
if(0x0>_0x3a68c5){
this['soundList'][_0x1715b6]['volume'](0x0);
break;

}isNaN(_0x3a68c5)?this['soundList'][_0x1715b6]['volume'](0x1):0x1<_0x3a68c5?this['soundList'][_0x1715b6]['volume'](0x1):this['soundList'][_0x1715b6]['volume'](_0x3a68c5);

}
},'getVolume':function(){
for(var _0x4963c7 in this['soundList'])return this['soundList'][_0x4963c7]['volume']();

},'mute':function(_0x2a5ae1){
this['parent'](_0x2a5ae1),Howler['mute'](!0x0);

},'unmute':function(_0x2d92ca){
this['parent'](_0x2d92ca),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x271db7,_0x5afa06){
this['parent'](_0x271db7,_0x5afa06);
for(var _0x152598 in _0x271db7){
var _0x19bc66=_0x271db7[_0x152598]['path'],_0x19bc66=new Howl({
'src':[_0x19bc66+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x19bc66+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x152598]=_0x19bc66;

}
},'play':function(_0x827a5d){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x827a5d)this['bgmPlaying']=!0x0,_0x827a5d['play']();
else{
if('string'===typeof _0x827a5d)this['bgmPlaying']=!0x0,this['soundList'][_0x827a5d]['play']();
else for(var _0x35b310 in this['soundList']){
this['soundList'][_0x35b310]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x12f1d3){
this['parent'](_0x12f1d3);
if(this['bgmPlaying']){
for(var _0xb43741 in this['soundList'])this['soundList'][_0xb43741]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x43ca6f){
console['log']('howler',_0x43ca6f);
for(var _0x4ed078 in this['soundList']){
if(0x0>_0x43ca6f){
this['soundList'][_0x4ed078]['volume'](0x0);
break;

}isNaN(_0x43ca6f)?this['soundList'][_0x4ed078]['volume'](0x1):0x1<_0x43ca6f?this['soundList'][_0x4ed078]['volume'](0x1):this['soundList'][_0x4ed078]['volume'](_0x43ca6f);

}
},'getVolume':function(){
for(var _0x55b23c in this['soundList'])return this['soundList'][_0x55b23c]['volume']();

},'mute':function(_0x4769c6){
this['parent'](_0x4769c6),Howler['mute'](!0x0);

},'unmute':function(_0x1b347e){
this['parent'](_0x1b347e),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x5ce293,_0x1687da){
this['parent'](_0x5ce293,_0x1687da);
for(var _0xbb2b3b in _0x5ce293){
this['soundList'][_0xbb2b3b]=_0xbb2b3b;
var _0x242627=_0x5ce293[_0xbb2b3b]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x242627+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x242627+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x5ce293[_0xbb2b3b]['startMp3'],'end':_0x5ce293[_0xbb2b3b]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x5a8bb4){
console['log']('jukebox:',_0x5a8bb4),0x0>=_0x5a8bb4?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x5a8bb4)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x5a8bb4?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x5a8bb4);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x32bd8d){
this['parent'](_0x32bd8d),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x363b62){
this['parent'](_0x363b62),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x5792b7){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x1538d4){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x4d3884){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x5792b7));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x5792b7,this['initWebAudio'](_0x5792b7));

},'initWebAudio':function(_0x4b43c3){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x176114='start',_0x119852='stop',_0x4598db=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x4598db['start']&&(_0x176114='noteOn'),this['webaudio']['compatibility']['start']=_0x176114,'function'!==typeof _0x4598db['stop']&&(_0x119852='noteOff'),this['webaudio']['compatibility']['stop']=_0x119852;
for(var _0x59d784 in _0x4b43c3){
this['soundList'][_0x59d784]=_0x59d784;
var _0x119852=_0x4b43c3[_0x59d784]['path'],_0x176114=_0x119852+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x4339b3=_0x119852+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x4339b3=_0x176114):(_0x119852=navigator['userAgent']['toLowerCase'](),-0x1!=_0x119852['indexOf']('safari')&&-0x1>=_0x119852['indexOf']('chrome')&&(_0x4339b3=_0x176114),_0x119852['indexOf']('win64')&&(_0x4339b3=_0x176114));
var _0x4d7ed4=new XMLHttpRequest();
_0x4d7ed4['open']('GET',_0x4339b3,!0x0),_0x4d7ed4['responseType']='arraybuffer',_0x4d7ed4['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x4d7ed4['response'],function(_0x20b74c){
this['webaudio']['buffer']=_0x20b74c,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x4339b3+'\x22.');

});

}['bind'](this),_0x4d7ed4['send']();
if(0x4==_0x4d7ed4['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x15ab4d){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x4b43c3));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x38ae7c=function(){
var _0xb4e852=webaudio['context'],_0x22643a=_0xb4e852['createBuffer'](0x1,0x1,0x5622),_0x48b7ff=_0xb4e852['createBufferSource']();
_0x48b7ff['buffer']=_0x22643a,_0x48b7ff['connect'](_0xb4e852['destination']),'undefined'===typeof _0x48b7ff['start']?_0x48b7ff['noteOn'](0x0):_0x48b7ff['start'](0x0),setTimeout(function(){
(_0x48b7ff['playbackState']===_0x48b7ff['PLAYING_STATE']||_0x48b7ff['playbackState']===_0x48b7ff['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x38ae7c,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x38ae7c,!0x1);

}
},'initHTML5Audio':function(_0x1a6e98){
if(this['useHTML5Audio']&&this['audio']){
var _0x31e6cf=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x31e6cf['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x31e6cf['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x31e6cf['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x31e6cf['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x31e6cf['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x31e6cf['canPlayType']('audio/x-m4a;
')||_0x31e6cf['canPlayType']('audio/m4a;
')||_0x31e6cf['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x31e6cf['canPlayType']('audio/x-mp4;
')||_0x31e6cf['canPlayType']('audio/mp4;
')||_0x31e6cf['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x31e6cf['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x4b7423 in _0x1a6e98){
this['soundList'][_0x4b7423]=_0x4b7423;
var _0x43ce64=_0x1a6e98[_0x4b7423]['path'],_0x31e6cf=_0x43ce64+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x43ce64=_0x43ce64+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x2da533=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x2da533=_0x31e6cf:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x2da533=_0x43ce64);
if(_0x2da533){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x2da533=_0x43ce64):(_0x1a6e98=navigator['userAgent']['toLowerCase'](),-0x1!=_0x1a6e98['indexOf']('safari')&&-0x1>=_0x1a6e98['indexOf']('chrome')&&(_0x2da533=_0x43ce64)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x2da533,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x2da533,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x2771c6=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x2771c6,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x2771c6,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x10ec30,_0x111a8e){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x111a8e&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x56f63d='start',_0x3b0deb='stop',_0x42601b=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x42601b['start']&&(_0x56f63d='noteOn'),this['webaudio']['compatibility']['start']=_0x56f63d,'function'!==typeof _0x42601b['stop']&&(_0x3b0deb='noteOff'),this['webaudio']['compatibility']['stop']=_0x3b0deb,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0xf54af0){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x10ec30||isNaN(_0x10ec30))_0x10ec30=0x0,this['pausedTime']&&(_0x10ec30=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x10ec30,this['webaudio']['buffer']['duration']-_0x10ec30),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x10ec30));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x10ec30);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x4cc80e=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x10ec30)&&(_0x10ec30=0x0,this['pausedTime']&&(_0x10ec30=this['pausedTime'])),_0x56f63d=this['_duration']-_0x10ec30,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0xa2628f=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0xa2628f;

}this['play']();

}['bind'](this),0x3e8*_0x56f63d+this['playDelay']),0x4===_0x4cc80e['readyState']||!_0x4cc80e['readyState']&&navigator['isCocoonJS'])_0x4cc80e['readyState']=0x4,_0x4cc80e['currentTime']=_0x10ec30,_0x4cc80e['muted']=this['muteFlag']||_0x4cc80e['muted'],_0x4cc80e['volume']=this['_volume'],setTimeout(function(){
_0x4cc80e['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x4a582c=function(){
typeof('function'==this['play'])&&(this['play'](),_0x4cc80e['removeEventListener']('canplaythrough',_0x4a582c,!0x1));

}['bind'](this);
_0x4cc80e['addEventListener']('canplaythrough',_0x4a582c,!0x1);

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
var _0x4a4719=this['audio'];
0x4==_0x4a4719['readyState']&&(this['pausedTime']=_0x4a4719['currentTime'],_0x4a4719['currentTime']=0x0,_0x4a4719['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x1d70a6){
if(isNaN(_0x1d70a6)||null==_0x1d70a6)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x1d70a6,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x42d749){
this['parent'](_0x42d749),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x17c4ff){
this['parent'](_0x17c4ff),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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

},'muteSFX':function(_0xd1855){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0xd1855);

},'muteBGM':function(_0x3d4b95){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x3d4b95);

},'unmuteSFX':function(_0x366702){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x366702);

},'unmuteBGM':function(_0x463885){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x463885);

},'muteAll':function(_0x13461b){
this['muteSFX'](_0x13461b),this['muteBGM'](_0x13461b);

},'unmuteAll':function(_0x2fc433){
this['unlockWebAudio'](),this['unmuteSFX'](_0x2fc433),this['unmuteBGM'](_0x2fc433);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x46a77d;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x5a3ab3=this['bgmPlayer']['jukeboxPlayer'];
if(_0x5a3ab3){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x46a77d=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x472ae9=0.1;
ig['ua']['mobile']&&(_0x472ae9=0.115,ig['ua']['android']&&(_0x472ae9=0.45,_0x46a77d&&(_0x472ae9=0.3))),_0x5a3ab3['settings']['spritemap']['music']&&(_0x46a77d=_0x5a3ab3['settings']['spritemap']['music']['end']-_0x472ae9,_0x5a3ab3['getCurrentTime']()>=_0x46a77d&&(_0x46a77d=_0x5a3ab3['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x5a3ab3['play'](_0x46a77d,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x472ae9)):_0x5a3ab3['setCurrentTime'](_0x46a77d)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x46a77d=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x472ae9=0.1,ig['ua']['mobile']&&(_0x472ae9=0.115,ig['ua']['android']&&(_0x472ae9=0.45,_0x46a77d&&(_0x472ae9=0.3))),_0x5a3ab3=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x5a3ab3=0.05),ig['music']['currentTrack']&&(_0x46a77d=ig['music']['currentTrack']['duration']-_0x472ae9,ig['music']['currentTrack']['currentTime']>=_0x46a77d&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x5a3ab3,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x472ae9)):ig['music']['currentTrack']['currentTime']=_0x5a3ab3)));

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
var _0x144d95=null;
return this['browserPrefixes']['forEach'](function(_0x140234){
if(this['getHiddenPropertyName'](_0x140234)in document)return _0x144d95=_0x140234;

}['bind'](this)),_0x144d95;

},'getHiddenPropertyName':function(_0x24a46a){
return _0x24a46a?_0x24a46a+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x187de4){
return(_0x187de4?_0x187de4:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x2521a){
return _0x2521a?_0x2521a+'VisibilityState':'visibilityState';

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

},'focus':function(_0x26305f){
window['focus']&&_0x26305f&&window['focus']();

},'handleDelayedEvent':function(_0x460227){
if(!this['hasView']()||'pause'===_0x460227['type']||'pageHide'===_0x460227['type']||'blur'===_0x460227['type']||'focusout'===_0x460227['type']){
if('blur'===_0x460227['type']||'focusout'===_0x460227['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x460227);

}if('focus'===_0x460227['type']||'focusin'===_0x460227['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x460227);

},'startDelayedEventHandler':function(_0x195989){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x5b5574){
this['handleDelayedEvent'](_0x5b5574);

}['bind'](this,_0x195989),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x195989):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0xc40567){
this['handleDelayedEvent'](_0xc40567);

}['bind'](this,_0x195989),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x195989):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x3dc24e){
this['handleDelayedEvent'](_0x3dc24e);

}['bind'](this,_0x195989),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x195989);

},'onChange':function(_0x78bc1f){
this['startDelayedEventHandler'](_0x78bc1f);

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

},'isSet':function(_0x2b1f3e){
return null!==this['get'](_0x2b1f3e);

},'initUnset':function(_0xa725df,_0xb9a071){
null===this['get'](_0xa725df)&&this['set'](_0xa725df,_0xb9a071);

},'get':function(_0x3f351f){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x3f351f));

}catch(_0x297084){
return window['localStorage']['getItem'](_0x3f351f);

}
},'getInt':function(_0x4f5c94){
return~~this['get'](_0x4f5c94);

},'getFloat':function(_0x20df62){
return parseFloat(this['get'](_0x20df62));

},'getBool':function(_0x5254ca){
return!!this['get'](_0x5254ca);

},'key':function(_0x2862d5){
return this['isCapable']()?window['localStorage']['key'](_0x2862d5):null;

},'set':function(_0x381f11,_0x47427f){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x381f11,JSON['stringify'](_0x47427f));

}catch(_0x304c08){
console['log'](_0x304c08);

}
},'setHighest':function(_0x170f3e,_0x48239d){
_0x48239d>this['getFloat'](_0x170f3e)&&this['set'](_0x170f3e,_0x48239d);

},'remove':function(_0x2e94d2){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x2e94d2);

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
for(var _0x2faf12 in this['bindings']){
this[_0x2faf12]=_0x2faf12;
for(var _0x4abe9c=0x0;
_0x4abe9c<this['bindings'][_0x2faf12]['length'];
_0x4abe9c++)ig['input']['bind'](this['bindings'][_0x2faf12][_0x4abe9c],_0x2faf12);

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
for(var _0xfdd181 in this['bindings']){
this[_0xfdd181]=_0xfdd181;
for(var _0x42f002=0x0;
_0x42f002<this['bindings'][_0xfdd181]['length'];
_0x42f002++)ig['input']['bind'](this['bindings'][_0xfdd181][_0x42f002],_0xfdd181);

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
var _0x1da3b9=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x1da3b9&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x1da3b9;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x129e2e){
return'object'==typeof _0x129e2e?_0x129e2e['pressed']:0x1==_0x129e2e;

},'buttonDown':function(_0x4044d5){
if(_0x4044d5=this['bindings'][_0x4044d5])this['states'][_0x4044d5]=!0x0,this['downLocks'][_0x4044d5]||(this['presses'][_0x4044d5]=!0x0,this['downLocks'][_0x4044d5]=!0x0);

},'buttonUp':function(_0x400554){
if((_0x400554=this['bindings'][_0x400554])&&this['downLocks'][_0x400554]&&!this['upLocks'][_0x400554])this['states'][_0x400554]=!0x1,this['releases'][_0x400554]=!0x0,this['upLocks'][_0x400554]=!0x0;

},'clearPressed':function(){
for(var _0x1af097 in this['releases'])this['states'][_0x1af097]=!0x1,this['downLocks'][_0x1af097]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x535abd,_0x2f65f8){
this['bindings'][_0x535abd]=_0x2f65f8;

},'unbind':function(_0x14535e){
this['releases'][this['bindings'][_0x14535e]]=!0x0,this['bindings'][_0x14535e]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x2bc767){
return this['states'][_0x2bc767];

},'pressed':function(_0x48d22b){
return this['presses'][_0x48d22b];

},'released':function(_0x1bc478){
return this['releases'][_0x1bc478];

},'clamp':function(_0x557817,_0x38e3e6,_0x464bf2){
return _0x557817<_0x38e3e6?_0x38e3e6:_0x557817>_0x464bf2?_0x464bf2:_0x557817;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x4ed000 in this['bindings']){
for(var _0x49caa1=!0x1,_0x27c351=0x0;
_0x27c351<this['list']['length'];
_0x27c351++){
var _0x36ae6c=this['list'][_0x27c351];
if(_0x36ae6c&&_0x36ae6c['buttons']&&this['buttonPressed'](_0x36ae6c['buttons'][_0x4ed000])){
_0x49caa1=!0x0;
break;

}
}_0x49caa1?this['buttonDown'](_0x4ed000):this['buttonUp'](_0x4ed000);

}for(_0x27c351=0x0;
_0x27c351<this['list']['length'];
_0x27c351++)if((_0x36ae6c=this['list'][_0x27c351])&&_0x36ae6c['axes']){
_0x4ed000=_0x36ae6c['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x49caa1=_0x36ae6c['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x40e044=_0x36ae6c['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x36ae6c=_0x36ae6c['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x4ed000)?0x0:_0x4ed000,this['leftStick']['y']+=isNaN(_0x49caa1)?0x0:_0x49caa1,this['rightStick']['x']+=isNaN(_0x40e044)?0x0:_0x40e044,this['rightStick']['y']+=isNaN(_0x36ae6c)?0x0:_0x36ae6c;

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
for(var _0x10f8b8 in this['bindings'])for(var _0x316059=0x0;
_0x316059<this['bindings'][_0x10f8b8]['length'];
_0x316059++)ig['gamepadInput']['bind'](this['bindings'][_0x10f8b8][_0x316059],_0x10f8b8);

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
for(var _0xa2706a=[],_0x4e9689=0x0;
_0x4e9689<ig['multitouchInput']['touches']['length'];
_0x4e9689++){
var _0x11245a=ig['multitouchInput']['touches'][_0x4e9689];
_0xa2706a['push']({
'x':_0x11245a['x'],'y':_0x11245a['y']
});

}return _0xa2706a;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x4477cd){
if(ig['ua']['touchDevice']){
var _0x3df997=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1007ec=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x3df997=ig['system']['scale']*(_0x3df997/ ig['system']['realWidth']),_0x1007ec=ig['system']['scale']*(_0x1007ec/ ig['system']['realHeight']);
if(_0x4477cd['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x4477cd['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x402628={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x402628=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x18ebc7=0x0;
_0x18ebc7<_0x4477cd['touches']['length'];
_0x18ebc7++){
var _0x48658b=_0x4477cd['touches'][_0x18ebc7];
_0x48658b&&this['touches']['push']({
'x':(_0x48658b['clientX']-_0x402628['left'])/_0x3df997,'y':(_0x48658b['clientY']-_0x402628['top'])/_0x1007ec
});

}
}else this['windowMove'](_0x4477cd);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3ac33){

}
},'touchdown':function(_0x6547bc){
var _0x5c5a72=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4699a7=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5c5a72=ig['system']['scale']*(_0x5c5a72/ ig['system']['realWidth']),_0x4699a7=ig['system']['scale']*(_0x4699a7/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x6547bc);
else{
if(ig['ua']['touchDevice']&&_0x6547bc['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x6547bc['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x1b7609={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1b7609=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x545ced=0x0;
_0x545ced<_0x6547bc['touches']['length'];
_0x545ced++){
var _0x3e0ac0=_0x6547bc['touches'][_0x545ced];
_0x3e0ac0&&this['touches']['push']({
'x':(_0x3e0ac0['clientX']-_0x1b7609['left'])/_0x5c5a72,'y':(_0x3e0ac0['clientY']-_0x1b7609['top'])/_0x4699a7
});

}
}
}
},'touchup':function(_0x2840ed){
var _0x54f660=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x54f660=ig['system']['scale']*(_0x54f660/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x2840ed);
else{
this['lastEventUp']=_0x2840ed;
var _0x3be16d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3be16d=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x2840ed=(_0x2840ed['changedTouches'][0x0]['clientX']-_0x3be16d['left'])/_0x54f660;
for(_0x54f660=0x0;
_0x54f660<this['touches']['length'];
_0x54f660++)this['touches'][_0x54f660]['x']>=_0x2840ed-0x28&&this['touches'][_0x54f660]['x']<=_0x2840ed+0x28&&this['touches']['splice'](_0x54f660,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0xa9479a){

}
},'windowKeyDown':function(_0x10ed87){
var _0xd2c486=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2974e9=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0xd2c486=ig['system']['scale']*(_0xd2c486/ ig['system']['realWidth']),_0x2974e9=ig['system']['scale']*(_0x2974e9/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x4d7d3b={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4d7d3b=ig['system']['canvas']['getBoundingClientRect']()),_0x10ed87=_0x10ed87['changedTouches']?_0x10ed87['changedTouches']:[_0x10ed87];
for(var _0x191939=0x0;
_0x191939<_0x10ed87['length'];
++_0x191939){
for(var _0x159e1f=_0x10ed87[_0x191939],_0x42b899='undefined'!=typeof _0x159e1f['identifier']?_0x159e1f['identifier']:'undefined'!=typeof _0x159e1f['pointerId']?_0x159e1f['pointerId']:0x1,_0x340571=(_0x159e1f['clientX']-_0x4d7d3b['left'])/_0xd2c486,_0x159e1f=(_0x159e1f['clientY']-_0x4d7d3b['top'])/_0x2974e9,_0xa84ef7=0x0;
_0xa84ef7<this['touches']['length'];
++_0xa84ef7)this['touches'][_0xa84ef7]['identifier']==_0x42b899&&this['touches']['splice'](_0xa84ef7,0x1);
this['touches']['push']({
'x':_0x340571,'y':_0x159e1f,'identifier':_0x42b899
});

}for(_0xd2c486=0x0;
_0xd2c486<this['touches']['length'];
_0xd2c486++);

}
},'windowKeyUp':function(_0x30dcf0){
_0x30dcf0='undefined'!=typeof _0x30dcf0['identifier']?_0x30dcf0['identifier']:'undefined'!=typeof _0x30dcf0['pointerId']?_0x30dcf0['pointerId']:0x1;
for(var _0x2dd9fb=0x0;
_0x2dd9fb<this['touches']['length'];
++_0x2dd9fb)this['touches'][_0x2dd9fb]['identifier']==_0x30dcf0&&this['touches']['splice'](_0x2dd9fb,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x7829df){

}
},'windowMove':function(_0x263615){
var _0x372d9a=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xc63d6e=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x372d9a=ig['system']['scale']*(_0x372d9a/ ig['system']['realWidth']),_0xc63d6e=ig['system']['scale']*(_0xc63d6e/ ig['system']['realHeight']),_0x5141b3={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5141b3=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x55c6ae='undefined'!=typeof _0x263615['identifier']?_0x263615['identifier']:'undefined'!=typeof _0x263615['pointerId']?_0x263615['pointerId']:0x1,_0x2e91ec=0x0;
_0x2e91ec<this['touches']['length'];
++_0x2e91ec)if(this['touches'][_0x2e91ec]['identifier']==_0x55c6ae){
var _0x502e06=(_0x263615['clientY']-_0x5141b3['top'])/_0xc63d6e;
this['touches'][_0x2e91ec]['x']=(_0x263615['clientX']-_0x5141b3['left'])/_0x372d9a,this['touches'][_0x2e91ec]['y']=_0x502e06;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x33d0e3){

}
},'clear':function(){
for(var _0x4b2c47=0x0;
_0x4b2c47<this['released']['length'];
++_0x4b2c47)this['released'][_0x4b2c47]&&(this['released']['splice'](_0x4b2c47,0x1),_0x4b2c47--);

},'pollMultitouch':function(_0x1a2be9){
!this['multitouchCapable']&&0x1<_0x1a2be9&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x5d98ee,_0x5e236b){
for(var _0x459fdf=0x0;
_0x459fdf<_0x5e236b['length'];
_0x459fdf++)for(var _0x313a27=0x0;
_0x313a27<_0x5d98ee['length'];
_0x313a27++)_0x5d98ee[_0x313a27]['identifier']===_0x5e236b[_0x459fdf]['identifier']&&(_0x5d98ee['splice'](_0x313a27,0x1),_0x313a27--);

},'updateSizeProperties':function(){
var _0x5804f6=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x57059a=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x5804f6/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x57059a/ ig['system']['realHeight']);

},'upgrade':function(_0x178003,_0x4b5711,_0x5b13da){
var _0x2e05d0={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2e05d0=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x26edc=(_0x5b13da['clientX']-_0x2e05d0['left'])/this['scaleX'],_0x2e05d0=(_0x5b13da['clientY']-_0x2e05d0['top'])/this['scaleY'],_0x6eae70=0x0;
_0x6eae70<_0x178003['length'];
_0x6eae70++)if(void 0x0!==typeof _0x178003[_0x6eae70]['identifier']&&void 0x0!==typeof _0x5b13da['identifier']&&_0x5b13da['identifier']===_0x178003[_0x6eae70]['identifier']){
_0x178003['splice'](_0x6eae70,0x1),_0x4b5711['push']({
'identifier':_0x5b13da['identifier'],'x':_0x26edc,'y':_0x2e05d0
});
break;

}
},'updateArray':function(_0xda9e4d,_0x1371ca){
var _0x2f7a6d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2f7a6d=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x4136e5=(_0x1371ca['clientX']-_0x2f7a6d['left'])/this['scaleX'],_0x2f7a6d=(_0x1371ca['clientY']-_0x2f7a6d['top'])/this['scaleY'],_0x718b2b=0x0;
_0x718b2b<_0xda9e4d['length'];
_0x718b2b++)if(void 0x0!==typeof _0xda9e4d[_0x718b2b]['identifier']&&void 0x0!==typeof _0x1371ca['identifier']&&_0x1371ca['identifier']===_0xda9e4d[_0x718b2b]['identifier']){
_0xda9e4d[_0x718b2b]['x']=_0x4136e5,_0xda9e4d[_0x718b2b]['y']=_0x2f7a6d;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x365c83,_0x54d2ce){
null===this['get'](_0x365c83)&&this['set'](_0x365c83,_0x54d2ce);

},'set':function(_0x455fe5,_0xc1f2fe){
this['tempData'][_0x455fe5]=JSON['stringify'](_0xc1f2fe);

},'setHighest':function(_0x36a58a,_0x33ad78){
_0x33ad78>this['getFloat'](_0x36a58a)&&this['set'](_0x36a58a,_0x33ad78);

},'get':function(_0x2584cc){
return'undefined'==typeof this['tempData'][_0x2584cc]?null:JSON['parse'](this['tempData'][_0x2584cc]);

},'getInt':function(_0x32b1d3){
return~~this['get'](_0x32b1d3);

},'getFloat':function(_0x1ed1ef){
return parseFloat(this['get'](_0x1ed1ef));

},'getBool':function(_0x5a1938){
return!!this['get'](_0x5a1938);

},'isSet':function(_0x23843d){
return null!==this['get'](_0x23843d);

},'remove':function(_0x40cd2e){
delete this['tempData'][_0x40cd2e];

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

}catch(_0x52aa62){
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

},'press':function(_0x36a867){
return ig['input']['pressed'](_0x36a867)||this['gamepad']&&this['gamepad']['press'](_0x36a867)?!0x0:!0x1;

},'held':function(_0x9b202e){
return ig['input']['state'](_0x9b202e)||this['gamepad']&&this['gamepad']['state'](_0x9b202e)?!0x0:!0x1;

},'release':function(_0x4a1aaa){
return ig['input']['released'](_0x4a1aaa)||this['gamepad']&&this['gamepad']['released'](_0x4a1aaa)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0xe23251,_0x4e13d4,_0x12a224,_0x4bc815,_0x2b3ea7){
return _0xe23251['x']>_0x4e13d4+_0x4bc815||_0xe23251['x']<_0x4e13d4||_0xe23251['y']>_0x12a224+_0x2b3ea7||_0xe23251['y']<_0x12a224?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x40be7c){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x3091e1){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x3091e1):null;

},'storageGet':function(_0xea68ce){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0xea68ce):null;

},'storageSet':function(_0x55219f,_0x121f11){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x55219f,_0x121f11):null;

},'assert':function(_0x4cfde3,_0x41afe6,_0x16fbdb){
if(_0x41afe6!==_0x16fbdb)throw'actualValue:'+_0x41afe6+'\x20not\x20equal\x20to\x20testValue:'+_0x16fbdb+'\x20at\x20'+_0x4cfde3;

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
var _0x529030=this['storage']['get'](this['storageName']);
if(null===_0x529030||'undefined'===typeof _0x529030)_0x529030=this['initData']();
for(var _0x561fe7 in _0x529030)this['sessionData'][_0x561fe7]=_0x529030[_0x561fe7];
this['storage']['set'](this['storageName'],_0x529030);

},ig['Game']['prototype']['saveAll']=function(){
var _0x40e732=this['storage']['get'](this['storageName']),_0x1a67ab;
for(_0x1a67ab in _0x40e732)_0x40e732[_0x1a67ab]=this['sessionData'][_0x1a67ab];
this['storage']['set'](this['storageName'],_0x40e732);

},ig['Game']['prototype']['load']=function(_0x3f0065){
return this['storage']['get'](this['storageName'])[_0x3f0065];

},ig['Game']['prototype']['save']=function(_0x500466,_0x2269f2){
var _0x46ffd8=this['storage']['get'](this['storageName']);
_0x46ffd8[_0x500466]=_0x2269f2,this['storage']['set'](this['storageName'],_0x46ffd8);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','titleLoading':new ig['Image']('media/graphics/ui/title/title-logo.png'),'loadingBar':new ig['Image']('media/graphics/splash/loading-bar.png'),'gradientColorStop1':'#2582BB','gradientColorStop2':'#00092A','titleBackground':new ig['Image']('media/graphics/ui/title/title-background.png'),'init':function(_0x368a58,_0x43ed0e){
this['parent'](_0x368a58,_0x43ed0e),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent'](),this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame),this['draw']();

},'tapToStartDiv':function(_0x3cb63d){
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

}catch(_0x5e9081){
console['log'](_0x5e9081);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x3cb63d&&_0x3cb63d();

});

}
},'animate':function(){
ig['Timer']['step']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['font']='27px\x20roboto',ig['system']['context']['fillText']('roboto',-0x64,-0x64),ig['system']['context']['font']='27px\x20entsani',ig['system']['context']['fillText']('entsani',-0x64,-0x64),ig['system']['context']['save']();
var _0x3ae0f7=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x3ae0f7['addColorStop'](0x0,this['gradientColorStop1']),_0x3ae0f7['addColorStop'](0x1,this['gradientColorStop2']),ig['system']['context']['fillStyle']=_0x3ae0f7,ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x3ae0f7=1.7<ig['responsive']['scaleY']?1.7:ig['responsive']['scaleY'],_0x3f3185=-0x48,_0x28d481=0x90;
0x1<ig['responsive']['scaleX']&&(_0x3ae0f7=1.6<ig['responsive']['scaleX']?1.6:ig['responsive']['scaleX'],_0x3f3185=-0x32,_0x28d481=0x82),this['drawBackground'](ig['system']['context']),ig['system']['context']['translate'](0.5*ig['system']['width'],0.5*ig['system']['height']),ig['system']['context']['scale'](_0x3ae0f7,_0x3ae0f7),this['titleLoading']['draw'](0.5*-this['titleLoading']['width'],_0x3f3185*_0x3ae0f7-0.5*this['titleLoading']['height']),ig['system']['context']['globalAlpha']=0.2,this['loadingBar']['draw'](0.5*-this['loadingBar']['width'],_0x28d481*_0x3ae0f7-0.5*this['loadingBar']['height']),ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['rect'](0.5*-this['loadingBar']['width'],_0x28d481*_0x3ae0f7-0.5*this['loadingBar']['height'],this['loadingBar']['width']*this['_drawStatus'],this['loadingBar']['height']),ig['system']['context']['clip'](),this['loadingBar']['draw'](0.5*-this['loadingBar']['width'],_0x28d481*_0x3ae0f7-0.5*this['loadingBar']['height']),ig['system']['context']['restore'](),this['drawVersion']();

},'drawBackground':function(_0x340d33){
_0x340d33['save']();
var _0x34476c=ig['system']['height']/this['titleBackground']['height'],_0x183e9a=this['titleBackground']['width']*_0x34476c,_0x4cf0ce=this['titleBackground']['height']*_0x34476c,_0x27fcba=0.4*_0x183e9a>ig['system']['width']?ig['system']['width']/0x2-0x3ca*_0x34476c:ig['system']['width']-_0x183e9a,_0x580ea7=0x0;
_0x183e9a<ig['system']['width']?(_0x34476c=ig['system']['width']/this['titleBackground']['width'],_0x183e9a=this['titleBackground']['width']*_0x34476c,_0x4cf0ce=this['titleBackground']['height']*_0x34476c,_0x27fcba=ig['system']['width']-_0x183e9a,_0x580ea7=ig['system']['height']<_0x4cf0ce/0x2?-_0x4cf0ce/0x2:ig['system']['height']-_0x4cf0ce):0.2*_0x183e9a>ig['system']['width']&&(_0x27fcba=ig['system']['width']/0x2-0x3d4*_0x34476c),_0x340d33['drawImage'](this['titleBackground']['data'],_0x27fcba,_0x580ea7,_0x183e9a,_0x4cf0ce),_0x340d33['restore']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x89982a=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x89982a['save'](),_0x89982a['textBaseline']='bottom',_0x89982a['textAlign']='left',_0x89982a['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x89982a['fillStyle']=fillStyle||'#ffffff',_0x89982a['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x89982a['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x3de69d){
for(var _0x3651f1=0x0;
_0x3651f1<this['length'];
++_0x3651f1)if(this[_0x3651f1]===_0x3de69d)return _0x3651f1;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x3c956e=[],_0x2d633f=0x0;
_0x2d633f<this['tweens']['length'];
_0x2d633f++)this['tweens'][_0x2d633f]['update'](),this['tweens'][_0x2d633f]['complete']||_0x3c956e['push'](this['tweens'][_0x2d633f]);
this['tweens']=_0x3c956e;

}
},ig['Entity']['prototype']['tween']=function(_0x17afe8,_0x57542d,_0x5b1f47){
return _0x17afe8=new ig['Tween'](this,_0x17afe8,_0x57542d,_0x5b1f47),this['tweens']['push'](_0x17afe8),_0x17afe8;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x5ee3e2=0x0;
_0x5ee3e2<this['tweens']['length'];
_0x5ee3e2++)this['tweens'][_0x5ee3e2]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x5409b8=0x0;
_0x5409b8<this['tweens']['length'];
_0x5409b8++)this['tweens'][_0x5409b8]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0xb7e1fe){
for(var _0xcfddc7=0x0;
_0xcfddc7<this['tweens']['length'];
_0xcfddc7++)this['tweens'][_0xcfddc7]['stop'](_0xb7e1fe);

},ig['Tween']=function(_0x59c8a9,_0x2ad753,_0x1e87e5,_0x57e5aa){
var _0xf4703a={

},_0x4f8f6b={

},_0x594368={

},_0x39962c=0x0,_0x4ba49a=!0x1,_0x4b5847=!0x1,_0x4a833c=!0x1;
this['duration']=_0x1e87e5,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x57e5aa),this['loopNum']=this['loopCount'],this['chain']=function(_0x13be78){
_0x4a833c=_0x13be78;

},this['initEnd']=function(_0x126dd7,_0x252a86,_0x40a16d){
if('object'!==typeof _0x252a86[_0x126dd7])_0x40a16d[_0x126dd7]=_0x252a86[_0x126dd7];
else{
for(subprop in _0x252a86[_0x126dd7])_0x40a16d[_0x126dd7]||(_0x40a16d[_0x126dd7]={

}),this['initEnd'](subprop,_0x252a86[_0x126dd7],_0x40a16d[_0x126dd7]);

}
},this['initStart']=function(_0x82f50d,_0x4a0a53,_0x42c7a8,_0x1af970){
if('object'!==typeof _0x42c7a8[_0x82f50d])'undefined'!==typeof _0x4a0a53[_0x82f50d]&&(_0x1af970[_0x82f50d]=_0x42c7a8[_0x82f50d]);
else{
for(subprop in _0x42c7a8[_0x82f50d])_0x1af970[_0x82f50d]||(_0x1af970[_0x82f50d]={

}),'undefined'!==typeof _0x4a0a53[_0x82f50d]&&this['initStart'](subprop,_0x4a0a53[_0x82f50d],_0x42c7a8[_0x82f50d],_0x1af970[_0x82f50d]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x39962c=0x0,-0x1==_0x59c8a9['tweens']['indexOf'](this)&&_0x59c8a9['tweens']['push'](this),_0x4b5847=!0x0,_0x4ba49a=new ig['Timer']();
for(var _0x38c966 in _0x2ad753)this['initEnd'](_0x38c966,_0x2ad753,_0x4f8f6b);
for(_0x38c966 in _0x4f8f6b)this['initStart'](_0x38c966,_0x4f8f6b,_0x59c8a9,_0xf4703a),this['initDelta'](_0x38c966,_0x594368,_0x59c8a9,_0x4f8f6b);

},this['initDelta']=function(_0x100473,_0x4d00d8,_0x59e531,_0x503bd1){
if('object'!==typeof _0x503bd1[_0x100473])_0x4d00d8[_0x100473]=_0x503bd1[_0x100473]-_0x59e531[_0x100473];
else{
for(subprop in _0x503bd1[_0x100473])_0x4d00d8[_0x100473]||(_0x4d00d8[_0x100473]={

}),this['initDelta'](subprop,_0x4d00d8[_0x100473],_0x59e531[_0x100473],_0x503bd1[_0x100473]);

}
},this['propUpdate']=function(_0xcd5745,_0x24f201,_0x3ceda2,_0x5f1dfe,_0x322da9){
if('object'!==typeof _0x3ceda2[_0xcd5745])_0x24f201[_0xcd5745]='undefined'!=typeof _0x3ceda2[_0xcd5745]?_0x3ceda2[_0xcd5745]+_0x5f1dfe[_0xcd5745]*_0x322da9:_0x24f201[_0xcd5745];
else{
for(subprop in _0x3ceda2[_0xcd5745])this['propUpdate'](subprop,_0x24f201[_0xcd5745],_0x3ceda2[_0xcd5745],_0x5f1dfe[_0xcd5745],_0x322da9);

}
},this['propSet']=function(_0x1c44fd,_0x2e0045,_0xf29efa){
if('object'!==typeof _0x2e0045[_0x1c44fd])_0xf29efa[_0x1c44fd]=_0x2e0045[_0x1c44fd];
else{
for(subprop in _0x2e0045[_0x1c44fd])_0xf29efa[_0x1c44fd]||(_0xf29efa[_0x1c44fd]={

}),this['propSet'](subprop,_0x2e0045[_0x1c44fd],_0xf29efa[_0x1c44fd]);

}
},this['update']=function(){
if(!_0x4b5847)return!0x1;
if(this['delay']){
if(_0x4ba49a['delta']()<this['delay'])return;
this['delay']=0x0,_0x4ba49a['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x3418cd=(_0x4ba49a['delta']()+_0x39962c)/this['duration'],_0x3418cd=0x1<_0x3418cd?0x1:_0x3418cd,_0x508d51=this['easing'](_0x3418cd);
for(property in _0x594368)this['propUpdate'](property,_0x59c8a9,_0xf4703a,_0x594368,_0x508d51);
if(0x1<=_0x3418cd){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x4a833c&&_0x4a833c['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0xf4703a)this['propSet'](property,_0xf4703a,_0x59c8a9);
_0x39962c=0x0,_0x4ba49a['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x3418cd={

},_0x508d51={

},ig['merge'](_0x3418cd,_0x4f8f6b),ig['merge'](_0x508d51,_0xf4703a),ig['merge'](_0xf4703a,_0x3418cd),ig['merge'](_0x4f8f6b,_0x508d51);
for(property in _0x4f8f6b)this['initDelta'](property,_0x594368,_0x59c8a9,_0x4f8f6b);
_0x39962c=0x0,_0x4ba49a['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x4ba49a&&_0x4ba49a['delta']&&(_0x39962c+=_0x4ba49a['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x4ba49a&&_0x4ba49a['reset']&&_0x4ba49a['reset']();

},this['stop']=function(_0x9c8d1d){
_0x9c8d1d&&(this['loop']=this['complete']=this['paused']=!0x1,_0x39962c+=_0x1e87e5,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x2d67eb){
return _0x2d67eb;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0xed2ba4){
return _0xed2ba4*_0xed2ba4;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0xc98495){
return-_0xc98495*(_0xc98495-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x3bbbdb){
return 0x1>(_0x3bbbdb*=0x2)?0.5*_0x3bbbdb*_0x3bbbdb:-0.5*(--_0x3bbbdb*(_0x3bbbdb-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x32779a){
return _0x32779a*_0x32779a*_0x32779a;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x43ad68){
return--_0x43ad68*_0x43ad68*_0x43ad68+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x169ec2){
return 0x1>(_0x169ec2*=0x2)?0.5*_0x169ec2*_0x169ec2*_0x169ec2:0.5*((_0x169ec2-=0x2)*_0x169ec2*_0x169ec2+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x1ceb4a){
return _0x1ceb4a*_0x1ceb4a*_0x1ceb4a*_0x1ceb4a;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x1459cf){
return-(--_0x1459cf*_0x1459cf*_0x1459cf*_0x1459cf-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x16adf7){
return 0x1>(_0x16adf7*=0x2)?0.5*_0x16adf7*_0x16adf7*_0x16adf7*_0x16adf7:-0.5*((_0x16adf7-=0x2)*_0x16adf7*_0x16adf7*_0x16adf7-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x3bca9d){
return _0x3bca9d*_0x3bca9d*_0x3bca9d*_0x3bca9d*_0x3bca9d;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x3d3610){
return(_0x3d3610-=0x1)*_0x3d3610*_0x3d3610*_0x3d3610*_0x3d3610+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x3afe5a){
return 0x1>(_0x3afe5a*=0x2)?0.5*_0x3afe5a*_0x3afe5a*_0x3afe5a*_0x3afe5a*_0x3afe5a:0.5*((_0x3afe5a-=0x2)*_0x3afe5a*_0x3afe5a*_0x3afe5a*_0x3afe5a+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x376d3e){
return-Math['cos'](_0x376d3e*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x90bda3){
return Math['sin'](_0x90bda3*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x4deeb8){
return-0.5*(Math['cos'](Math['PI']*_0x4deeb8)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x221201){
return 0x0==_0x221201?0x0:Math['pow'](0x2,0xa*(_0x221201-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x3d383f){
return 0x1==_0x3d383f?0x1:-Math['pow'](0x2,-0xa*_0x3d383f)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x56e5c2){
return 0x0==_0x56e5c2?0x0:0x1==_0x56e5c2?0x1:0x1>(_0x56e5c2*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x56e5c2-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x56e5c2-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x5f0e2a){
return-(Math['sqrt'](0x1-_0x5f0e2a*_0x5f0e2a)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x61ebb0){
return Math['sqrt'](0x1- --_0x61ebb0*_0x61ebb0);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x3598b9){
return 0x1>(_0x3598b9/=0.5)?-0.5*(Math['sqrt'](0x1-_0x3598b9*_0x3598b9)-0x1):0.5*(Math['sqrt'](0x1-(_0x3598b9-=0x2)*_0x3598b9)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x11cda3){
var _0x4e289d,_0x57fd10=0.1,_0x110b48=0.4;
if(0x0==_0x11cda3)return 0x0;
if(0x1==_0x11cda3)return 0x1;
return _0x110b48||(_0x110b48=0.3),!_0x57fd10||0x1>_0x57fd10?(_0x57fd10=0x1,_0x4e289d=_0x110b48/0x4):_0x4e289d=_0x110b48/(0x2*Math['PI'])*Math['asin'](0x1/_0x57fd10),-(_0x57fd10*Math['pow'](0x2,0xa*(_0x11cda3-=0x1))*Math['sin'](0x2*(_0x11cda3-_0x4e289d)*Math['PI']/_0x110b48));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x254ba4){
var _0x1a1dde,_0x5e9ab5=0.1,_0x34f553=0.4;
if(0x0==_0x254ba4)return 0x0;
if(0x1==_0x254ba4)return 0x1;
return _0x34f553||(_0x34f553=0.3),!_0x5e9ab5||0x1>_0x5e9ab5?(_0x5e9ab5=0x1,_0x1a1dde=_0x34f553/0x4):_0x1a1dde=_0x34f553/(0x2*Math['PI'])*Math['asin'](0x1/_0x5e9ab5),_0x5e9ab5*Math['pow'](0x2,-0xa*_0x254ba4)*Math['sin'](0x2*(_0x254ba4-_0x1a1dde)*Math['PI']/_0x34f553)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0xf4ff91){
var _0x4fa3be,_0x2c6925=0.1,_0x13ed84=0.4;
if(0x0==_0xf4ff91)return 0x0;
if(0x1==_0xf4ff91)return 0x1;
return _0x13ed84||(_0x13ed84=0.3),!_0x2c6925||0x1>_0x2c6925?(_0x2c6925=0x1,_0x4fa3be=_0x13ed84/0x4):_0x4fa3be=_0x13ed84/(0x2*Math['PI'])*Math['asin'](0x1/_0x2c6925),0x1>(_0xf4ff91*=0x2)?-0.5*_0x2c6925*Math['pow'](0x2,0xa*(_0xf4ff91-=0x1))*Math['sin'](0x2*(_0xf4ff91-_0x4fa3be)*Math['PI']/_0x13ed84):0.5*_0x2c6925*Math['pow'](0x2,-0xa*(_0xf4ff91-=0x1))*Math['sin'](0x2*(_0xf4ff91-_0x4fa3be)*Math['PI']/_0x13ed84)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x24a94c){
return _0x24a94c*_0x24a94c*(2.70158*_0x24a94c-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x2d6f1d){
return(_0x2d6f1d-=0x1)*_0x2d6f1d*(2.70158*_0x2d6f1d+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x193890){
return 0x1>(_0x193890*=0x2)?0.5*_0x193890*_0x193890*(3.5949095*_0x193890-2.5949095):0.5*((_0x193890-=0x2)*_0x193890*(3.5949095*_0x193890+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x103a2d){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x103a2d);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x4b9cff){
return(_0x4b9cff/=0x1)<0x1/2.75?7.5625*_0x4b9cff*_0x4b9cff:_0x4b9cff<0x2/2.75?7.5625*(_0x4b9cff-=1.5/2.75)*_0x4b9cff+0.75:_0x4b9cff<2.5/2.75?7.5625*(_0x4b9cff-=2.25/2.75)*_0x4b9cff+0.9375:7.5625*(_0x4b9cff-=2.625/2.75)*_0x4b9cff+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x57b7b6){
return 0.5>_0x57b7b6?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x57b7b6):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x57b7b6-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x247c38,_0x468aca){
var _0x6d36b7=_0x247c38['length']-0x1,_0x43b900=_0x6d36b7*_0x468aca,_0xf8b00c=Math['floor'](_0x43b900),_0x190a48=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x468aca?_0x190a48(_0x247c38[0x0],_0x247c38[0x1],_0x43b900):0x1<_0x468aca?_0x190a48(_0x247c38[_0x6d36b7],_0x247c38[_0x6d36b7-0x1],_0x6d36b7-_0x43b900):_0x190a48(_0x247c38[_0xf8b00c],_0x247c38[_0xf8b00c+0x1>_0x6d36b7?_0x6d36b7:_0xf8b00c+0x1],_0x43b900-_0xf8b00c);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x2cc427){
this['standing']=!0x1,_0x2cc427['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x2cc427['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x2cc427['collision']['slope']){
var _0x12db2a=_0x2cc427['collision']['slope'];
if(0x0<this['bounciness']){
var _0x515faf=this['vel']['x']*_0x12db2a['nx']+this['vel']['y']*_0x12db2a['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x12db2a['nx']*_0x515faf)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x12db2a['ny']*_0x515faf)*this['bounciness'];

}else _0x515faf=(this['vel']['x']*_0x12db2a['x']+this['vel']['y']*_0x12db2a['y'])/(_0x12db2a['x']*_0x12db2a['x']+_0x12db2a['y']*_0x12db2a['y']),this['vel']['x']=_0x12db2a['x']*_0x515faf,this['vel']['y']=_0x12db2a['y']*_0x515faf,_0x12db2a=Math['atan2'](_0x12db2a['x'],_0x12db2a['y']),_0x12db2a>this['slopeStanding']['min']&&_0x12db2a<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x2cc427['pos']['x'],this['pos']['y']=_0x2cc427['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x17274c){
for(var _0x1dfa48=0x0;
_0x1dfa48<this['length'];
++_0x1dfa48)if(this[_0x1dfa48]===_0x17274c)return _0x1dfa48;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x534d62){
this['_tweens']['push'](_0x534d62);

},'remove':function(_0x16379c){
_0x16379c=this['_tweens']['indexOf'](_0x16379c),-0x1!==_0x16379c&&this['_tweens']['splice'](_0x16379c,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0xb44ef1=0x0,_0x58e4cd=null;
_0xb44ef1<this['_tweens']['length'];
)_0x58e4cd=this['_tweens'][_0xb44ef1],_0x58e4cd['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x58e4cd),_0x58e4cd['pause']()),_0xb44ef1++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x3cf61d=0x0;
_0x3cf61d<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x3cf61d]['resume'](),_0x3cf61d++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x1d747b,_0x568562){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x2a4ed7=0x0;
for(_0x1d747b=void 0x0!==_0x1d747b?_0x1d747b:ig['game']['tweens']['now']();
_0x2a4ed7<this['_tweens']['length'];
)this['_tweens'][_0x2a4ed7]['update'](_0x1d747b)||_0x568562?_0x2a4ed7++:this['_tweens']['splice'](_0x2a4ed7,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x37daa2){
this['_object']=_0x37daa2;

},'to':function(_0x1cb03e,_0x21c078){
return this['_valuesEnd']=_0x1cb03e,void 0x0!==_0x21c078&&(this['_duration']=_0x21c078),this;

},'start':function(_0x592ea6){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x592ea6?_0x592ea6:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x3a9e34 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x3a9e34]instanceof Array){
if(0x0===this['_valuesEnd'][_0x3a9e34]['length'])continue;
this['_valuesEnd'][_0x3a9e34]=[this['_object'][_0x3a9e34]]['concat'](this['_valuesEnd'][_0x3a9e34]);

}void 0x0!==this['_object'][_0x3a9e34]&&(this['_valuesStart'][_0x3a9e34]=this['_object'][_0x3a9e34],!0x1===this['_valuesStart'][_0x3a9e34]instanceof Array&&(this['_valuesStart'][_0x3a9e34]*=0x1),this['_valuesStartRepeat'][_0x3a9e34]=this['_valuesStart'][_0x3a9e34]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x2db980=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x2db980,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0xd405c1=0x0,_0x39ae5a=this['_chainedTweens']['length'];
_0xd405c1<_0x39ae5a;
_0xd405c1++)this['_chainedTweens'][_0xd405c1]['stop']();

},'delay':function(_0x36330b){
return this['_delayTime']=_0x36330b,this;

},'repeat':function(_0x253b44){
return this['_repeat']=_0x253b44,this;

},'repeatDelay':function(_0x421343){
return this['_repeatDelayTime']=_0x421343,this;

},'yoyo':function(_0x57c149){
return this['_yoyo']=_0x57c149,this;

},'easing':function(_0x3e2fed){
return this['_easingFunction']=_0x3e2fed,this;

},'interpolation':function(_0x4f167e){
return this['_interpolationFunction']=_0x4f167e,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x18be10){
return this['_onStartCallback']=_0x18be10,this;

},'onUpdate':function(_0x466d32){
return this['_onUpdateCallback']=_0x466d32,this;

},'onComplete':function(_0x16768e){
return this['_onCompleteCallback']=_0x16768e,this;

},'onStop':function(_0x338281){
return this['_onStopCallback']=_0x338281,this;

},'onPause':function(_0x3a14c7){
return this['_onPauseCallback']=_0x3a14c7,this;

},'onResume':function(_0x4cc9b0){
return this['_onResumeCallback']=_0x4cc9b0,this;

},'update':function(_0x22a537){
var _0x1b96d0,_0x1fbc1b,_0x547773;
if(_0x22a537<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x1fbc1b=(_0x22a537-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x1fbc1b=0x1<_0x1fbc1b?0x1:_0x1fbc1b,_0x547773=this['_easingFunction'](_0x1fbc1b);
for(_0x1b96d0 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x1b96d0]){
var _0x23877d=this['_valuesStart'][_0x1b96d0]||0x0,_0x556884=this['_valuesEnd'][_0x1b96d0];
_0x556884 instanceof Array?this['_object'][_0x1b96d0]=this['_interpolationFunction'](_0x556884,_0x547773):('string'===typeof _0x556884&&(_0x556884='+'===_0x556884['charAt'](0x0)||'-'===_0x556884['charAt'](0x0)?_0x23877d+parseFloat(_0x556884):parseFloat(_0x556884)),'number'===typeof _0x556884&&(this['_object'][_0x1b96d0]=_0x23877d+(_0x556884-_0x23877d)*_0x547773));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x547773);
if(0x1===_0x1fbc1b){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x1b96d0 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x1b96d0]&&(this['_valuesStartRepeat'][_0x1b96d0]=_valuesStartRepeat[_0x1b96d0]+parseFloat(_valuesEnd[_0x1b96d0])),this['_yoyo']&&(_0x1fbc1b=this['_valuesStartRepeat'][_0x1b96d0],this['_valuesStartRepeat'][_0x1b96d0]=this['_valuesEnd'][_0x1b96d0],this['_valuesEnd'][_0x1b96d0]=_0x1fbc1b),this['_valuesStart'][_0x1b96d0]=this['_valuesStartRepeat'][_0x1b96d0];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x22a537+this['_repeatDelayTime']:_0x22a537+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x22a537=0x0;
for(_0x1b96d0=this['_chainedTweens']['length'];
_0x22a537<_0x1b96d0;
_0x22a537++)this['_chainedTweens'][_0x22a537]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x3367de=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0xd4a091,_0xf7893b){
var _0x126449=_0xd4a091['length']-0x1,_0x18e0ac=_0x126449*_0xf7893b,_0x12c3a1=Math['floor'](_0x18e0ac),_0x4ce1de=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0xf7893b?_0x4ce1de(_0xd4a091[0x0],_0xd4a091[0x1],_0x18e0ac):0x1<_0xf7893b?_0x4ce1de(_0xd4a091[_0x126449],_0xd4a091[_0x126449-0x1],_0x126449-_0x18e0ac):_0x4ce1de(_0xd4a091[_0x12c3a1],_0xd4a091[_0x12c3a1+0x1>_0x126449?_0x126449:_0x12c3a1+0x1],_0x18e0ac-_0x12c3a1);

},'Bezier':function(_0x2abce4,_0x5d46e9){
for(var _0x25f932=0x0,_0x54ade5=_0x2abce4['length']-0x1,_0x2f82b2=Math['pow'],_0x5d2d54=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x7085d1=0x0;
_0x7085d1<=_0x54ade5;
_0x7085d1++)_0x25f932+=_0x2f82b2(0x1-_0x5d46e9,_0x54ade5-_0x7085d1)*_0x2f82b2(_0x5d46e9,_0x7085d1)*_0x2abce4[_0x7085d1]*_0x5d2d54(_0x54ade5,_0x7085d1);
return _0x25f932;

},'CatmullRom':function(_0x2efdb1,_0xb22f37){
var _0x25d6ea=_0x2efdb1['length']-0x1,_0x51cc3d=_0x25d6ea*_0xb22f37,_0x350b85=Math['floor'](_0x51cc3d),_0x1ab145=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x2efdb1[0x0]===_0x2efdb1[_0x25d6ea]?(0x0>_0xb22f37&&(_0x350b85=Math['floor'](_0x51cc3d=_0x25d6ea*(0x1+_0xb22f37))),_0x1ab145(_0x2efdb1[(_0x350b85-0x1+_0x25d6ea)%_0x25d6ea],_0x2efdb1[_0x350b85],_0x2efdb1[(_0x350b85+0x1)%_0x25d6ea],_0x2efdb1[(_0x350b85+0x2)%_0x25d6ea],_0x51cc3d-_0x350b85)):0x0>_0xb22f37?_0x2efdb1[0x0]-(_0x1ab145(_0x2efdb1[0x0],_0x2efdb1[0x0],_0x2efdb1[0x1],_0x2efdb1[0x1],-_0x51cc3d)-_0x2efdb1[0x0]):0x1<_0xb22f37?_0x2efdb1[_0x25d6ea]-(_0x1ab145(_0x2efdb1[_0x25d6ea],_0x2efdb1[_0x25d6ea],_0x2efdb1[_0x25d6ea-0x1],_0x2efdb1[_0x25d6ea-0x1],_0x51cc3d-_0x25d6ea)-_0x2efdb1[_0x25d6ea]):_0x1ab145(_0x2efdb1[_0x350b85?_0x350b85-0x1:0x0],_0x2efdb1[_0x350b85],_0x2efdb1[_0x25d6ea<_0x350b85+0x1?_0x25d6ea:_0x350b85+0x1],_0x2efdb1[_0x25d6ea<_0x350b85+0x2?_0x25d6ea:_0x350b85+0x2],_0x51cc3d-_0x350b85);

},'Utils':{
'Linear':function(_0x25150d,_0xc30fc3,_0x3c1e61){
return(_0xc30fc3-_0x25150d)*_0x3c1e61+_0x25150d;

},'Bernstein':function(_0x4ce78b,_0x28b015){
var _0x5cc25b=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x5cc25b(_0x4ce78b)/_0x5cc25b(_0x28b015)/_0x5cc25b(_0x4ce78b-_0x28b015);

},'Factorial':function(_0x3be70c){
var _0x1f3b30=0x1;
if(_0x3367de[_0x3be70c])return _0x3367de[_0x3be70c];
for(var _0x2450ea=_0x3be70c;
0x1<_0x2450ea;
_0x2450ea--)_0x1f3b30*=_0x2450ea;
return _0x3367de[_0x3be70c]=_0x1f3b30;

},'CatmullRom':function(_0x273ecb,_0x4f5c83,_0x29d370,_0x480cc9,_0x38236d){
_0x273ecb=0.5*(_0x29d370-_0x273ecb),_0x480cc9=0.5*(_0x480cc9-_0x4f5c83);
var _0xf78e6f=_0x38236d*_0x38236d;
return(0x2*_0x4f5c83-0x2*_0x29d370+_0x273ecb+_0x480cc9)*_0x38236d*_0xf78e6f+(-0x3*_0x4f5c83+0x3*_0x29d370-0x2*_0x273ecb-_0x480cc9)*_0xf78e6f+_0x273ecb*_0x38236d+_0x4f5c83;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x46e3f6=getQueryVariable('webview');
if(_0x46e3f6)switch(_0x46e3f6){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x46e3f6=getQueryVariable('debug'))switch(_0x46e3f6){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x349da6,_0x5025e7){
this['game']=_0x349da6,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x5025e7);

},'loadLevel':function(_0x4de6e0){
for(var _0x18ce79 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x186d0c=ig['domHandler']['getElementById']('#'+_0x18ce79);
ig['domHandler']['hide'](_0x186d0c);

}return this['currentLevel']=_0x4de6e0,this['game']['loadLevel'](this['levels'][_0x4de6e0]),!0x0;

},'loadLevelWithoutEntities':function(_0x117f77){
return this['currentLevel']=_0x117f77,this['game']['loadLevelWithoutEntities'](this['levels'][_0x117f77]),!0x0;

},'append':function(_0x194acd){
return newLevels=[],'object'===typeof _0x194acd?(_0x194acd['constructor']===[]['constructor']?newLevels=_0x194acd:newLevels[0x0]=_0x194acd,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x5e14c5){
var _0x312793=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x5e14c5&&(_0x312793=i);
return 0x0<=_0x312793?this['loadLevel'](_0x312793):!0x1;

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

},'isSet':function(_0x136057){
return null!==this['get'](_0x136057);

},'initUnset':function(_0x5410eb,_0x426ce5){
null===this['get'](_0x5410eb)&&this['set'](_0x5410eb,_0x426ce5);

},'get':function(_0x433762){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x433762));

}catch(_0xd19d06){
return window['localStorage']['getItem'](_0x433762);

}
},'getInt':function(_0x518f5f){
return~~this['get'](_0x518f5f);

},'getFloat':function(_0x15bf6f){
return parseFloat(this['get'](_0x15bf6f));

},'getBool':function(_0x4c0e46){
return!!this['get'](_0x4c0e46);

},'key':function(_0x4be40b){
return this['isCapable']()?window['localStorage']['key'](_0x4be40b):null;

},'set':function(_0x28db61,_0x82aacc){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x28db61,JSON['stringify'](_0x82aacc));

}catch(_0x24d729){
console['log'](_0x24d729);

}
},'setHighest':function(_0x1fe48c,_0x5cef13){
_0x5cef13>this['getFloat'](_0x1fe48c)&&this['set'](_0x1fe48c,_0x5cef13);

},'remove':function(_0x1aecfb){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x1aecfb);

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
var _0x202956=document['documentElement'];
_0x202956['requestFullscreen']?_0x202956['requestFullscreen']():_0x202956['webkitRequestFullscreen']?_0x202956['webkitRequestFullscreen']():_0x202956['mozRequestFullScreen']?_0x202956['mozRequestFullScreen']():_0x202956['msRequestFullscreen']?_0x202956['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x13e510){
var _0x9ce61e=ig['Fullscreen']['divs'],_0x13ffe9;
for(_0x13ffe9 in _0x9ce61e)_0x9ce61e=ig['domHandler']['getElementById']('#'+_0x13ffe9),ig['domHandler']['hide'](_0x9ce61e);
return this['parent'](_0x13e510);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x18c003=ig['Fullscreen']['divs'],_0x3138d0;
for(_0x3138d0 in _0x18c003){
var _0x1bcf53=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x262b30=ig['domHandler']['getElementById']('#'+_0x3138d0),_0x416eda=_0x18c003[_0x3138d0]['entity_pos_x'],_0x509961=_0x18c003[_0x3138d0]['entity_pos_y'],_0x569f17=_0x18c003[_0x3138d0]['width'],_0x162df9=_0x18c003[_0x3138d0]['height'],_0x551b9b=ig['domHandler']['getElementById']('#canvas'),_0x2c083c=ig['domHandler']['getOffsets'](_0x551b9b);
ig['ua']['mobile']?(_0x551b9b=_0x2c083c['left'],_0x2c083c=_0x2c083c['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x416eda=Math['floor'](_0x551b9b+_0x416eda*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x509961=Math['floor'](_0x2c083c+_0x509961*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x569f17=Math['floor'](_0x569f17*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x162df9=Math['floor'](_0x162df9*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x416eda=Math['floor'](_0x416eda*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x509961=Math['floor'](_0x509961*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x569f17=Math['floor'](_0x569f17*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x162df9=Math['floor'](_0x162df9*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x551b9b=_0x2c083c['left'],_0x2c083c=_0x2c083c['top'],_0x416eda=Math['floor'](_0x551b9b+_0x416eda*_0x1bcf53)+'px',_0x509961=Math['floor'](_0x2c083c+_0x509961*_0x1bcf53)+'px',_0x569f17=Math['floor'](_0x569f17*_0x1bcf53)+'px',_0x162df9=Math['floor'](_0x162df9*_0x1bcf53)+'px'),ig['domHandler']['css'](_0x262b30,{
'float':'left','position':'absolute','left':_0x416eda,'top':_0x509961,'width':_0x569f17,'height':_0x162df9,'z-index':0x3
}),_0x18c003[_0x3138d0]['font-size']&&ig['domHandler']['css'](_0x262b30,{
'font-size':_0x18c003[_0x3138d0]['font-size']*_0x1bcf53+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'isShown':!0x0,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'alpha':0x1,'scale':{
'x':0x1,'y':0x1
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x23b73b,_0x1b9cbe,_0x3f8b09){
this['parent'](_0x23b73b,_0x1b9cbe,_0x3f8b09),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'updateButtonScaling':function(_0x2454eb,_0x47549e){
this['scaleX0']!=_0x2454eb&&(this['scaleX0']=_0x2454eb,this['scaleY0']=_0x47549e||_0x2454eb,this['scaleX1']=0.9*this['scaleX0'],this['scaleY1']=0.9*this['scaleY0'],this['scaleX2']=1.04*this['scaleX0'],this['scaleY2']=1.04*this['scaleY0'],this['scaleX3']=1.1*this['scaleX0'],this['scaleY3']=1.1*this['scaleY0'],this['scale']['x']=this['scaleX0'],this['scale']['y']=this['scaleY0'],this['size']['x']=this['enterImage']['width']*this['scaleX0'],this['size']['y']=this['enterImage']['height']*this['scaleY0']);

},'kill':function(){
this['parent']();
var _0x5a3c24=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x5a3c24&&ig['domHandler']['hide'](_0x5a3c24);

},'show':function(){
this['isShown']=!0x0;
var _0x3b9886=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x3b9886&&ig['domHandler']['show'](_0x3b9886);

},'hide':function(){
this['isShown']=!0x1;
var _0x3fb485=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x3fb485&&ig['domHandler']['hide'](_0x3fb485);

},'initSize':function(){
this['size']['x']=this['enterImage']['width'],this['size']['y']=this['enterImage']['height'],this['createClickableLayer'](),this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x499a63=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x499a63?(ig['domHandler']['show'](_0x499a63),ig['domHandler']['attr'](_0x499a63,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x8a01f1,_0x41feda){
this['parent'](),_0x8a01f1=this['pos']['x'],_0x41feda=this['pos']['y'],this['isReady']&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x8a01f1,this['prevPos']['y']=_0x41feda);

},'offsetX':0x0,'offsetY':0x0,'draw':function(){
if(!0x1!=this['isShown']){
var _0x4056e0=ig['system']['context'];
_0x4056e0['translate'](this['pos']['x']+this['offsetX']+this['size']['x']/0x2,this['pos']['y']+this['offsetY']+this['size']['y']/0x2),_0x4056e0['scale'](this['scale']['x'],this['scale']['y']),_0x4056e0['globalAlpha']=this['alpha'],ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](-this['exitImage']['width']/0x2,-this['exitImage']['height']/0x2):this['enterImage']['draw'](-this['enterImage']['width']/0x2,-this['enterImage']['height']/0x2),_0x4056e0['globalAlpha']=0x1,_0x4056e0['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),this['parent']();

}
},'createClickableOutboundLayer':function(){
var _0xe12dac=this['identifier'],_0x1eef02=this['invisImagePath'],_0x41ee8a=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x41ee8a,'id',_0xe12dac),ig['domHandler']['attr'](_0x41ee8a,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x6e51a7=ig['domHandler']['create']('a'),_0x7d9ecb=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x7d9ecb,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x7d9ecb,'src',_0x1eef02),_0x1eef02=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x21b342=ig['domHandler']['getElementById']('#canvas'),_0x2247ac=ig['domHandler']['getOffsets'](_0x21b342),_0x21b342=_0x2247ac['left'],_0x2247ac=_0x2247ac['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x21b342=Math['floor'](_0x21b342+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2247ac=Math['floor'](_0x2247ac+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x1add3d=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1eef02=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x21b342=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2247ac=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1add3d=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1eef02=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x21b342=ig['domHandler']['getElementById']('#canvas'),_0x2247ac=ig['domHandler']['getOffsets'](_0x21b342),_0x21b342=_0x2247ac['left'],_0x2247ac=_0x2247ac['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x21b342=Math['floor'](_0x21b342+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2247ac=Math['floor'](_0x2247ac+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1add3d=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1eef02=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x21b342=Math['floor'](_0x21b342+this['pos']['x']*_0x1eef02)+'px',_0x2247ac=Math['floor'](_0x2247ac+this['pos']['y']*_0x1eef02)+'px',_0x1add3d=Math['floor'](this['size']['x']*_0x1eef02)+'px',_0x1eef02=Math['floor'](this['size']['y']*_0x1eef02)+'px');
ig['domHandler']['css'](_0x41ee8a,{
'float':'left','position':'absolute','left':_0x21b342,'top':_0x2247ac,'width':_0x1add3d,'height':_0x1eef02,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x41ee8a,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x6e51a7,_0x7d9ecb),ig['domHandler']['appendChild'](_0x41ee8a,_0x6e51a7),ig['domHandler']['appendToBody'](_0x41ee8a),ig['Fullscreen']['divs'][_0xe12dac]={

},ig['Fullscreen']['divs'][_0xe12dac]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0xe12dac]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0xe12dac]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0xe12dac]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x388a6e,_0x82da5d,_0x1bd0a5){
switch(_0x1bd0a5){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x388a6e,_0x82da5d);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x388a6e,_0x82da5d);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x388a6e,_0x82da5d);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x388a6e,_0x82da5d);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x388a6e,_0x82da5d);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x388a6e,_0x82da5d);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x388a6e,_0x82da5d);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x388a6e,_0x82da5d);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x388a6e,_0x82da5d);
default:return this['toAnchorDefault'](_0x388a6e,_0x82da5d);

}
},'toAnchorDefault':function(_0x409c92,_0x21b756){
return{
'x':_0x409c92+(this['width']-this['originalWidth'])/0x2,'y':_0x21b756+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x12085c,_0x1aabb7){
return{
'x':_0x12085c+this['halfWidth'],'y':_0x1aabb7+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x26c2d5,_0x4a8593){
return{
'x':_0x26c2d5,'y':_0x4a8593+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x40645f,_0x3a4354){
return{
'x':_0x40645f+this['halfWidth'],'y':_0x3a4354
};

},'toAnchorRightMiddle':function(_0x11726a,_0x4c7d79){
return{
'x':_0x11726a+this['width'],'y':_0x4c7d79+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x45d418,_0x3cb703){
return{
'x':_0x45d418+this['halfWidth'],'y':_0x3cb703+this['height']
};

},'toAnchorTopLeft':function(_0x3f852c,_0x217ce0){
return{
'x':_0x3f852c,'y':_0x217ce0
};

},'toAnchorBottomLeft':function(_0x55727f,_0x30524a){
return{
'x':_0x55727f,'y':_0x30524a+this['height']
};

},'toAnchorTopRight':function(_0x2778e6,_0x2c32cb){
return{
'x':_0x2778e6+this['width'],'y':_0x2c32cb
};

},'toAnchorBottomRight':function(_0x2bb91a,_0x33f721){
return{
'x':_0x2bb91a+this['width'],'y':_0x33f721+this['height']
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

},'drawScaledImage':function(_0x3bcb4b,_0x462dd3,_0x435fb8,_0x1c3140,_0xce3c21,_0x1d2f9d,_0x17b917){
_0x1d2f9d||(_0x1d2f9d=0x0),_0x17b917||(_0x17b917=0x0);
var _0x36f25e=ig['system']['context'];
_0x36f25e['save'](),_0x36f25e['translate'](_0x462dd3,_0x435fb8),(0x1!=_0x1c3140||0x1!=_0xce3c21)&&_0x36f25e['scale'](_0x1c3140,_0xce3c21),_0x3bcb4b['draw'](-_0x3bcb4b['width']*_0x1d2f9d,-_0x3bcb4b['height']*_0x17b917),_0x36f25e['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
console['log']('Responsive\x20Plugin\x201.4'),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x1e6554=window['innerWidth'],_0x1802e3=window['innerHeight'],_0xd09ef=_0x1e6554/_0x1802e3,_0x28ac51=this['originalResolution']['x']/this['originalResolution']['y'],_0x45ad53=0x0,_0x5f4616=0x0;
this['windowSize']=new Vector2(_0x1e6554,_0x1802e3),_0xd09ef<_0x28ac51?(_0x45ad53=this['originalResolution']['x'],_0x5f4616=_0x45ad53/_0xd09ef,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x5f4616/this['originalResolution']['y']):(_0x5f4616=this['originalResolution']['y'],_0x45ad53=_0x5f4616*_0xd09ef,ig['responsive']['scaleX']=_0x45ad53/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x1e6554/_0x45ad53,_0x1802e3/_0x5f4616),this['desktop']['actualResolution']=new Vector2(_0x45ad53,_0x5f4616),this['mobile']['actualResolution']=new Vector2(_0x45ad53,_0x5f4616),this['desktop']['actualSize']=new Vector2(_0x1e6554,_0x1802e3),this['mobile']['actualSize']=new Vector2(_0x1e6554,_0x1802e3),ig['responsive']['width']=_0x45ad53,ig['responsive']['height']=_0x5f4616,ig['responsive']['halfWidth']=_0x45ad53/0x2,ig['responsive']['halfHeight']=_0x5f4616/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
var _0x51d110,_0x17add3,_0x36a62e,_0x561407;
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x4eb841=0x0;
_0x4eb841<this['coreDivsToResize']['length'];
_0x4eb841++){
var _0x11e907=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x4eb841]),_0x224974=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x34441f=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x224974&&(_0x224974=0x0),0x0>_0x34441f&&(_0x34441f=0x0),ig['domHandler']['resizeOffset'](_0x11e907,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x224974,_0x34441f);

}for(var _0x50c889 in this['adsToResize'])_0x4eb841=ig['domHandler']['getElementById']('#'+_0x50c889),_0x11e907=ig['domHandler']['getElementById']('#'+_0x50c889+'-Box'),_0x224974=(window['innerWidth']-this['adsToResize'][_0x50c889]['box-width'])/0x2+'px',_0x34441f=(window['innerHeight']-this['adsToResize'][_0x50c889]['box-height'])/0x2+'px',_0x4eb841&&ig['domHandler']['css'](_0x4eb841,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x11e907&&ig['domHandler']['css'](_0x11e907,{
'left':_0x224974,'top':_0x34441f
});
_0x4eb841=ig['domHandler']['getElementById']('#canvas'),_0x11e907=ig['domHandler']['getOffsets'](_0x4eb841),_0x4eb841=_0x11e907['left'],_0x11e907=_0x11e907['top'],_0x224974=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x50c889 in this['dynamicClickableEntityDivs'])_0x34441f=ig['domHandler']['getElementById']('#'+_0x50c889),_0x561407=this['dynamicClickableEntityDivs'][_0x50c889]['entity_pos_x'],_0x36a62e=this['dynamicClickableEntityDivs'][_0x50c889]['entity_pos_y'],_0x17add3=this['dynamicClickableEntityDivs'][_0x50c889]['width'],_0x51d110=this['dynamicClickableEntityDivs'][_0x50c889]['height'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x561407=Math['floor'](_0x4eb841+_0x561407*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x36a62e=Math['floor'](_0x11e907+_0x36a62e*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x17add3=Math['floor'](_0x17add3*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x51d110=Math['floor'](_0x51d110*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x561407=Math['floor'](_0x4eb841+_0x561407*_0x224974)+'px',_0x36a62e=Math['floor'](_0x11e907+_0x36a62e*_0x224974)+'px',_0x17add3=Math['floor'](_0x17add3*_0x224974)+'px',_0x51d110=Math['floor'](_0x51d110*_0x224974)+'px'),ig['domHandler']['css'](_0x34441f,{
'float':'left','position':'absolute','left':_0x561407,'top':_0x36a62e,'width':_0x17add3,'height':_0x51d110,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x50c889]['font-size']&&ig['domHandler']['css'](_0x34441f,{
'font-size':this['dynamicClickableEntityDivs'][_0x50c889]['font-size']*_0x224974+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'isResizing':!0x1,'reorient':function(){
this['isResizing']=!0x0,ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),('undefined'!==typeof BABYLON||window['BABYLON'])&&this['resizeBabylon']();
if(ig['game']){
if(ig['game']['onResizeScreen'])ig['game']['onResizeScreen']();
ig['game']['update'](),ig['game']['draw'](),this['isResizing']=!0x1;

}
},'resizeBabylon':function(){
var _0xa0aa3e=window['innerWidth'],_0x271ee1=window['innerHeight'],_0x39093d=_0xa0aa3e/_0x271ee1,_0xf1ae4a=ig['responsive']['originalWidth'],_0x2b63f6=ig['responsive']['originalHeight'],_0x509b35=_0xf1ae4a/_0x2b63f6,_0x4a319f=Math['max'](_0xf1ae4a,_0x2b63f6);
ig['ua']['mobile']&&(_0x4a319f=0x280),minSize=Math['min'](_0xf1ae4a,_0x2b63f6),_0x39093d>_0x509b35?(_0x271ee1>_0x2b63f6&&(_0x271ee1=_0x2b63f6),_0xa0aa3e=Math['floor'](window['innerWidth']/window['innerHeight']*_0x271ee1),_0xa0aa3e>_0x4a319f&&(_0xa0aa3e=_0x4a319f),_0x271ee1=Math['floor'](window['innerHeight']/window['innerWidth']*_0xa0aa3e)):(_0xa0aa3e>_0xf1ae4a&&(_0xa0aa3e=_0xf1ae4a),_0x271ee1=Math['floor'](window['innerHeight']/window['innerWidth']*_0xa0aa3e),_0x271ee1>_0x4a319f&&(_0x271ee1=_0x4a319f),_0xa0aa3e=Math['floor'](window['innerWidth']/window['innerHeight']*_0x271ee1)),_0xf1ae4a=_0x39093d=0x1,window['innerWidth']>_0x4a319f&&(_0x39093d=window['innerWidth']/_0x4a319f),window['innerHeight']>_0x4a319f&&(_0xf1ae4a=window['innerHeight']/_0x4a319f),wgl['system']['engine']['setSize'](_0xa0aa3e,_0x271ee1),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x39093d,_0xf1ae4a)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x4a319f&&(ig['gameScene']['zoomFactor']=_0x4a319f/minSize),ig['wglW']=_0xa0aa3e,ig['wglH']=_0x271ee1,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x230c9a,_0x4ca55d,_0x4b9036){
this['parent'](_0x230c9a,_0x4ca55d,_0x4b9036),!this['anchorType']&&!_0x4b9036['anchorType']&&(this['anchorType']='none'),this['anchoredPositionX']=_0x230c9a,this['anchoredPositionY']=_0x4ca55d;

},'setAnchoredPosition':function(_0xf1145f,_0x11abd2,_0x14d2df){
_0x14d2df||(_0x14d2df='default'),this['anchorType']=_0x14d2df,this['anchoredPositionX']=_0xf1145f,this['anchoredPositionY']=_0x11abd2;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x169bb8=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x169bb8['x'],this['pos']['y']=_0x169bb8['y'];

}
}
});

}),ig['baked']=!0x0,ig['module']('game.image-handler')['defines'](function(){
ig['ImageHandler']=ig['Class']['extend']({
'image':null,'scalePoints':null,'zIndex':0x1,'scale':0x1,'fillScale':0x1,'rotate':0x0,'scaleType':'fillScale','init':function(_0x5364c8){
Object['entries'](_0x5364c8)['forEach'](function(_0x782219){
this[_0x782219[0x0]]=_0x782219[0x1];

}['bind'](this)),this['ctx']=ig['system']['context'],this['respondScale']=ig['responsive'][this['scaleType']],this['size']={
'x':this['image']['width']*this['respondScale'],'y':this['image']['height']*this['respondScale']
};

},'draw':function(_0x28d76c,_0x1583cb,_0x313915){
if(null!=this['image']){
void 0x0==_0x1583cb&&(_0x1583cb={
'x':0x0,'y':0x0
}),void 0x0==_0x313915&&(_0x313915={
'x':0x0,'y':0x0
}),this['windowSize']={
'x':window['innerWidth'],'y':window['innerHeight']
};
if(this['scalePoints']&&(this['windowSize']['x']<this['windowSize']['y']&&this['windowSize']['x']>=this['scalePoints']['x']||this['windowSize']['x']>this['windowSize']['y']&&this['windowSize']['y']>=this['scalePoints']['y']))this['respondScale']=ig['responsive'][this['scaleType']];
this['size']={
'x':this['image']['width']*this['respondScale'],'y':this['image']['height']*this['respondScale']
},this['ctx']['save'](),this['ctx']['translate'](_0x1583cb['x'],_0x1583cb['y']),this['ctx']['scale'](this['respondScale'],this['respondScale']),this['ctx']['scale'](this['scale'],this['scale']),this['ctx']['translate'](_0x313915['x'],_0x313915['y']),this['ctx']['rotate'](this['rotate']*(Math['PI']/0xb4)),this['image']['draw'](_0x28d76c['x'],_0x28d76c['y']),this['ctx']['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.canvas-elements')['requires']('impact.entity')['defines'](function(){
ig['CanvasElements']={

},ig['CanvasElements']['utils']={

},ig['CanvasElements']['isDebugging']=!0x1,ig['CanvasElements']['utils']['setShadowStyles']=function(_0xd153cc,_0x328d4e){
if(_0xd153cc['shadowColor'])for(var _0xac1bf9=['shadowColor','shadowOffsetX','shadowOffsetX','shadowBlur'],_0x2f32ca=0x0;
_0x2f32ca<_0xac1bf9['length'];
_0x2f32ca++){
var _0x4fa605=_0xac1bf9[_0x2f32ca];
_0xd153cc[_0x4fa605]&&(_0x328d4e[_0x4fa605]=_0xd153cc[_0x4fa605]);

}
},ig['CanvasElements']['utils']['setFillAndStrokeStyles']=function(_0x203492,_0x52d95e){
_0x52d95e['globalAlpha']=void 0x0==_0x203492['globalAlpha']?0x1:_0x203492['globalAlpha'],_0x203492['fillStyle']&&(_0x52d95e['fillStyle']=_0x203492['fillStyle']);
if(_0x203492['strokeStyle']){
_0x203492['setLineDash']&&_0x52d95e['setLineDash'](_0x203492['setLineDash']);
for(var _0x4863d9='strokeStyle\x20lineCap\x20lineDashOffset\x20lineJoin\x20lineWidth\x20meterLimit'['split']('\x20'),_0x10f8fc=0x0;
_0x10f8fc<_0x4863d9['length'];
_0x10f8fc++){
var _0x241ebf=_0x4863d9[_0x10f8fc];
_0x203492[_0x241ebf]&&(_0x52d95e[_0x241ebf]=_0x203492[_0x241ebf]);

}
}
},ig['CanvasElements']['utils']['setTextStyles']=function(_0x44882b,_0x54da85){
var _0x588378=_0x44882b['text']||'TEXT',_0x5e4249=void 0x0==_0x44882b['wordSpacing']?'0px':_0x44882b['wordSpacing']+'px',_0x326b7f=void 0x0==_0x44882b['letterSpacing']?'0px':_0x44882b['letterSpacing']+'px',_0x2e12cb=_0x44882b['textAlign']||'left';
_0x54da85['font']=(_0x44882b['fontWeight']||'normal')+'\x20'+(_0x44882b['fontSize']+'px'||'25px')+'\x20'+(_0x44882b['fontFamily']||'sans-serif'),_0x54da85['wordSpacing']=_0x5e4249,_0x54da85['letterSpacing']=_0x326b7f,_0x54da85['textAlign']=_0x2e12cb,_0x5e4249=['fontKerning','fontStretch','fontVariantCaps','textBaseline','textRendering'];
for(_0x326b7f=0x0;
_0x326b7f<_0x5e4249['length'];
_0x326b7f++)_0x2e12cb=_0x5e4249[_0x326b7f],_0x44882b[_0x2e12cb]&&(_0x54da85[_0x2e12cb]=_0x44882b[_0x2e12cb]);
return _0x54da85['textBaseline']='top',_0x54da85['measureText'](_0x588378);

},ig['CanvasElements']['utils']['getWrapTextProperties']=function(_0xc3c81a,_0x3080ab){
var _0x2a07a7=_0xc3c81a['text']||'Lorem\x20ipsum\x20dolor\x20sit\x20amet,\x20consectetuer\x20adipiscing\x20elit.\x20Aenean\x20commodo\x20ligula\x20eget\x20dolor.';
ig['CanvasElements']['utils']['setTextStyles'](_0xc3c81a,_0x3080ab);
for(var _0x5a3efd=_0xc3c81a['wrapWidth']||0x1f4,_0x270f7d=_0xc3c81a['lineHeight']||_0xc3c81a['fontSize'],_0x233906=(void 0x0==_0xc3c81a['isWrapLetter']?0x0:_0xc3c81a['isWrapLetter'])?'':'\x20',_0x2a07a7=_0x2a07a7['split'](_0x233906),_0x5d1fef=[],_0x55c645=0x0,_0x14ad4a=0x1;
0x0<_0x2a07a7['length']&&_0x14ad4a<=_0x2a07a7['length'];
){
for(var _0x58b5c7=_0x2a07a7['slice'](0x0,_0x14ad4a)['join'](_0x233906),_0x3b8e43={

},_0x213f52=0x0;
_0x213f52<Object['keys'](_0xc3c81a)['length'];
_0x213f52++){
var _0x552af3=Object['keys'](_0xc3c81a)[_0x213f52];
_0x3b8e43[_0x552af3]=_0xc3c81a[_0x552af3];

}_0x3b8e43['text']=_0x58b5c7,ig['CanvasElements']['utils']['setTextStyles'](_0x3b8e43,_0x3080ab)['width']>_0x5a3efd?(0x1==_0x14ad4a&&(_0x14ad4a=0x2),_0x58b5c7=_0x2a07a7['slice'](0x0,_0x14ad4a-0x1)['join'](_0x233906),_0x5d1fef['push'](_0x58b5c7),_0x55c645++,_0x2a07a7=_0x2a07a7['splice'](_0x14ad4a-0x1),_0x14ad4a=0x1):_0x14ad4a++;

}return 0x0<_0x14ad4a&&(_0x55c645++,_0x58b5c7=_0x2a07a7['join'](_0x233906),_0x5d1fef['push'](_0x58b5c7)),{
'widthPerLine':[],'highestWidth':_0x5a3efd,'textLines':_0x5d1fef,'fontHeight':_0x270f7d,'textLinesHeight':_0x270f7d*_0x55c645,'size':{
'x':_0x5a3efd,'y':_0x270f7d*_0x55c645
}
};

},ig['CanvasElements']['utils']['getTextProperties']=function(_0x5c39fd,_0x5e9410){
for(var _0x22aaed=_0x5c39fd['text']['split']('<br>'),_0x36d02b={

},_0xe49bb4=0x0;
_0xe49bb4<Object['keys'](_0x5c39fd)['length'];
_0xe49bb4++){
var _0x5c0457=Object['keys'](_0x5c39fd)[_0xe49bb4];
_0x36d02b[_0x5c0457]=_0x5c39fd[_0x5c0457];

}_0x36d02b['text']=_0x22aaed[0x0];
for(var _0x36d02b=ig['CanvasElements']['utils']['setTextStyles'](_0x36d02b,_0x5e9410),_0xe49bb4=_0x5c39fd['lineHeight']||_0x5c39fd['fontSize'],_0x2e2c14={
'widthPerLine':[],'highestWidth':0x0,'textLines':_0x22aaed,'fontHeight':_0xe49bb4,'textLinesHeight':_0xe49bb4*_0x22aaed['length']
},_0xe49bb4=0x0;
_0xe49bb4<_0x22aaed['length'];
_0xe49bb4++){
for(var _0x36d02b={

},_0x4fa004=0x0;
_0x4fa004<Object['keys'](_0x5c39fd)['length'];
_0x4fa004++)_0x5c0457=Object['keys'](_0x5c39fd)[_0x4fa004],_0x36d02b[_0x5c0457]=_0x5c39fd[_0x5c0457];
_0x36d02b['text']=_0x22aaed[_0xe49bb4],_0x36d02b=ig['CanvasElements']['utils']['setTextStyles'](_0x36d02b,_0x5e9410),_0x2e2c14['widthPerLine']['push'](_0x36d02b['width']);

}return _0x2e2c14['widthPerLine']['sort'](function(_0x5ca295,_0x5bfbc9){
return _0x5bfbc9-_0x5ca295;

}),_0x2e2c14['highestWidth']=_0x2e2c14['widthPerLine'][0x0],_0x2e2c14['size']={
'x':_0x2e2c14['highestWidth'],'y':_0x2e2c14['textLinesHeight']
},_0x2e2c14;

},ig['CanvasElements']['utils']['colorOverlay']=function(_0x1e47db,_0x44835f){
if(_0x1e47db['colorOverlay']){
var _0x483c99=_0x1e47db['position']||{
'x':0x0,'y':0x0
},_0x507d14=_0x1e47db['dWidth']||_0x1e47db['image']['width'],_0x22ee5d=_0x1e47db['dHeight']||_0x1e47db['image']['height'];
_0x44835f['fillStyle']=_0x1e47db['colorOverlay'],_0x44835f['fillRect'](_0x483c99['x'],_0x483c99['y'],_0x507d14,_0x22ee5d),_0x44835f['globalCompositeOperation']='destination-atop';

}
},ig['CanvasElements']['utils']['setTransform']=function(_0x4fd9c8,_0xb28fb2){
var _0x8236fe=void 0x0==_0x4fd9c8['rotate']?0x0:_0x4fd9c8['rotate'],_0x2d1c5f=void 0x0==_0x4fd9c8['scale']?0x1:_0x4fd9c8['scale'],_0x27bfd9=_0x4fd9c8['position']||{
'x':0x0,'y':0x0
},_0x457fc6=_0x4fd9c8['scaleX'],_0x44df5a=_0x4fd9c8['scaleY'],_0x58d77e=_0x4fd9c8['skewX'],_0x43ed9a=_0x4fd9c8['skewY'],_0x375ef6=_0x4fd9c8['flipX']||0x1,_0x38cf1c=_0x4fd9c8['flipY']||0x1;
_0x457fc6||_0x44df5a||_0x58d77e||_0x43ed9a?_0xb28fb2['transform']((_0x457fc6||0x1)*_0x375ef6,(_0x43ed9a||0x0)*(Math['PI']/0xb4),(_0x58d77e||0x0)*(Math['PI']/0xb4),(_0x44df5a||0x1)*_0x38cf1c,_0x27bfd9['x'],_0x27bfd9['x']):(_0xb28fb2['translate'](_0x27bfd9['x'],_0x27bfd9['y']),_0xb28fb2['scale'](_0x2d1c5f,_0x2d1c5f)),_0xb28fb2['rotate'](_0x8236fe*(Math['PI']/0xb4));

},ig['CanvasElements']['utils']['getBoundingBox']=function(_0x3d4853){
if(0x0==_0x3d4853['length'])throw Error('Points\x20array\x20cannot\x20be\x20empty.');
for(var _0x1c4f59=Infinity,_0x3e6ed8=Infinity,_0x315715=-Infinity,_0x11b1d7=-Infinity,_0x5a56ae=0x0;
_0x5a56ae<_0x3d4853['length'];
_0x5a56ae++){
var _0x414836=_0x3d4853[_0x5a56ae]['x'],_0xb2d624=_0x3d4853[_0x5a56ae]['y'];
_0x414836<_0x1c4f59&&(_0x1c4f59=_0x414836),_0xb2d624<_0x3e6ed8&&(_0x3e6ed8=_0xb2d624),_0x414836>_0x315715&&(_0x315715=_0x414836),_0xb2d624>_0x11b1d7&&(_0x11b1d7=_0xb2d624);

}return _0x3d4853={
'x':_0x315715-_0x1c4f59,'y':_0x11b1d7-_0x3e6ed8
},{
'size':_0x3d4853,'minPos':{
'x':_0x1c4f59,'y':_0x3e6ed8
},'maxPos':{
'x':_0x315715,'y':_0x11b1d7
},'pivotPoint':{
'topLeft':{
'x':0x0,'y':0x0
},'topRight':{
'x':_0x3d4853['x'],'y':0x0
},'botLeft':{
'x':0x0,'y':_0x3d4853['y']
},'botRight':{
'x':_0x3d4853['x'],'y':_0x3d4853['y']
},'center':{
'x':_0x3d4853['x']/0x2,'y':_0x3d4853['y']/0x2
},'leftCenter':{
'x':0x0,'y':_0x3d4853['y']/0x2
},'rightCenter':{
'x':_0x3d4853['x'],'y':_0x3d4853['y']/0x2
},'topCenter':{
'x':_0x3d4853['x']/0x2,'y':0x0
},'botCenter':{
'x':_0x3d4853['x']/0x2,'y':_0x3d4853['y']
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
}],'circleSize':0x1e,'circleRadius':0xf,'pointIndex':null,'init':function(_0x47edbb){
_0x47edbb&&Object['entries'](_0x47edbb)['forEach'](function(_0x17e3ce){
this[_0x17e3ce[0x0]]=_0x17e3ce[0x1];

}['bind'](this)),this['circleRadius']=this['circleSize']/0x2,this['ctx']=ig['system']['context'],this['pointer']=void 0x0==ig['game']['getEntitiesByType']('EntityPointer')[0x0]?ig['game']['spawnEntity'](EntityPointer,0x0,0x0):ig['game']['getEntitiesByType']('EntityPointer')[0x0],this['offCanvas']=new ig['CanvasElements']['utils']['offscreenCanvas'](this['circleSize'],this['circleSize']),this['offCanvas2']=new ig['CanvasElements']['utils']['offscreenCanvas'](this['circleSize'],this['circleSize']),this['drawCircleOnce'](),this['circleImage']=this['offCanvas']['getImageBitmap'](),this['circleImage2']=this['offCanvas2']['getImageBitmap']();

},'getDistanceBy':function(_0x2679fb,_0x8e7a57){
return Math['sqrt'](Math['pow'](_0x2679fb['x']-_0x8e7a57['x'],0x2)+Math['pow'](_0x2679fb['y']-_0x8e7a57['y'],0x2));

},'getPointIndex':function(_0x201345){
this['getDistanceBy'](this['pointer']['pos'],this['points'][_0x201345])<this['circleRadius']&&null==this['pointIndex']&&this['pointer']['isPressed']&&(this['pointIndex']=_0x201345),this['pointIndex']==_0x201345&&!0x0==this['pointer']['isPressed']&&(this['points'][_0x201345]=this['pointer']['pos']),this['pointIndex']==_0x201345&&!0x1==this['pointer']['isPressed']&&(this['pointIndex']=null,console['log'](JSON['stringify'](this['points'])));

},'draw':function(){
this['ctx']['save'](),this['ctx']['translate'](-this['circleRadius'],-this['circleRadius']);
for(var _0x3701a0=0x0;
_0x3701a0<this['points']['length'];
_0x3701a0++)this['getPointIndex'](_0x3701a0),ig['CanvasElements']['drawImage']({
'image':_0x3701a0==this['pointIndex']?this['circleImage']:this['circleImage2'],'position':this['points'][_0x3701a0]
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
'isImageBitmap':!0x0,'isDestroyed':!0x1,'init':function(_0x862f04,_0xe2fed7){
this['size']={
'x':_0x862f04||ig['system']['width'],'y':_0xe2fed7||ig['system']['height']
},void 0x0==window['OffscreenCanvas']?(this['canvas']=document['createElement']('canvas'),this['canvas']['width']=this['size']['x'],this['canvas']['height']=this['size']['y']):this['canvas']=new OffscreenCanvas(this['size']['x'],this['size']['y']),this['context']=this['canvas']['getContext']('2d');

},'resize':function(_0xd5292,_0x210e3f){
this['size']={
'x':_0xd5292||ig['system']['width'],'y':_0x210e3f||ig['system']['height']
},this['canvas']['width']=this['size']['x'],this['canvas']['height']=this['size']['y'];

},'clearDraw':function(){
this['context']['clearRect'](0x0,0x0,this['size']['x'],this['size']['y']);

},'getImageBitmap':function(){
return this['imageBitmap']&&void 0x0!=this['imageBitmap']['close']&&(this['imageBitmap']['close'](),this['imageBitmap']=null),void 0x0!=this['canvas']['transferToImageBitmap']?(this['imageBitmap']=this['canvas']['transferToImageBitmap'](),this['isImageBitmap']=!0x0):(this['imageBitmap']=this['canvas'],this['isImageBitmap']=!0x1),this['imageBitmap'];

},'destroy':function(){
'object'===typeof this['canvas']&&null!==this['canvas']&&!0x1==this['isDestroyed']&&(this['imageBitmap']&&void 0x0!=this['imageBitmap']['close']&&(this['imageBitmap']['close'](),this['imageBitmap']=null),this['canvas']['width']=0x0,this['canvas']['height']=0x0,this['canvas']=null,delete this['canvas'],this['isDestroyed']=!0x0);

}
}),ig['CanvasElements']['drawBox']=function(_0x4c0b50,_0x181b74){
_0x181b74=void 0x0==_0x181b74?ig['system']['context']:_0x181b74;
var _0xe2b63e={
'position':_0x4c0b50['position']||{
'x':0x0,'y':0x0
},'size':_0x4c0b50['size']||{
'x':0x64,'y':0x64
},'radii':_0x4c0b50['radii'],'initDraw':_0x4c0b50['initDraw'],'postDraw':_0x4c0b50['postDraw'],'borderRadius':void 0x0==_0x4c0b50['borderRadius']?0x0:_0x4c0b50['borderRadius'],'isDrawPath':void 0x0==_0x4c0b50['isDrawPath']?!0x0:_0x4c0b50['isDrawPath'],'lineWidth':void 0x0==_0x4c0b50['lineWidth']?0x0:_0x4c0b50['lineWidth']
},_0x594ca3=function(_0x215b82,_0x2f1da9){
void 0x0!=_0x181b74['roundRect']&&0x1<=_0xe2b63e['borderRadius']?_0x181b74['roundRect'](_0xe2b63e['position']['x']+_0x215b82,_0xe2b63e['position']['y']+_0x215b82,_0xe2b63e['size']['x']+_0x2f1da9,_0xe2b63e['size']['y']+_0x2f1da9,_0xe2b63e['radii']||_0xe2b63e['borderRadius']):_0x181b74['rect'](_0xe2b63e['position']['x']+_0x215b82,_0xe2b63e['position']['y']+_0x215b82,_0xe2b63e['size']['x']+_0x2f1da9,_0xe2b63e['size']['y']+_0x2f1da9);

};
_0x181b74['save'](),ig['CanvasElements']['utils']['setFillAndStrokeStyles'](_0x4c0b50,_0x181b74),_0xe2b63e['initDraw']&&_0xe2b63e['initDraw'](_0x181b74),!0x0==_0xe2b63e['isDrawPath']?(_0x4c0b50['fillStyle']&&(_0x181b74['beginPath'](),_0x594ca3(_0xe2b63e['lineWidth']/0x2,-_0xe2b63e['lineWidth']),_0x181b74['fill'](),_0x181b74['closePath']()),_0x4c0b50['strokeStyle']&&(_0x181b74['beginPath'](),_0x594ca3(_0xe2b63e['lineWidth']/0x2,-_0xe2b63e['lineWidth']),_0x181b74['stroke'](),_0x181b74['closePath']())):(_0x4c0b50['fillStyle']&&_0x181b74['fillRect'](_0xe2b63e['position']['x'],_0xe2b63e['position']['y'],_0xe2b63e['size']['x'],_0xe2b63e['size']['y']),_0x4c0b50['strokeStyle']&&(_0x594ca3=_0x4c0b50['lineWidth']/0x2,_0x181b74['strokeRect'](_0xe2b63e['position']['x']+_0x594ca3,_0xe2b63e['position']['y']+_0x594ca3,_0xe2b63e['size']['x']-_0x594ca3,_0xe2b63e['size']['y']-_0x594ca3))),_0xe2b63e['postDraw']&&_0xe2b63e['postDraw'](_0x181b74),_0x181b74['restore']();

},ig['CanvasElements']['drawText']=function(_0x33d4a3,_0x35ce7e){
_0x35ce7e=void 0x0==_0x35ce7e?ig['system']['context']:_0x35ce7e;
var _0xa17dcf={
'initDraw':_0x33d4a3['initDraw'],'postDraw':_0x33d4a3['postDraw'],'position':_0x33d4a3['position']||{
'x':0x0,'y':0x0
},'wrapWidth':_0x33d4a3['wrapWidth']||0x1f4,'textAlign':_0x33d4a3['textAlign']||'left','isWrapText':void 0x0==_0x33d4a3['isWrapText']?!0x1:_0x33d4a3['isWrapText'],'isWrapLetter':void 0x0==_0x33d4a3['isWrapLetter']?!0x1:_0x33d4a3['isWrapLetter'],'fontSize':void 0x0==_0x33d4a3['fontSize']?0x19:_0x33d4a3['fontSize'],'shadowColor':_0x33d4a3['shadowColor']||null,'shadowPosition':_0x33d4a3['shadowPosition']||{
'x':0x5,'y':0x5
},'shadowAlpha':void 0x0==_0x33d4a3['shadowAlpha']?0.75:_0x33d4a3['shadowAlpha']
},_0x35602a=ig['CanvasElements']['utils'][_0xa17dcf['isWrapText']||_0xa17dcf['isWrapLetter']?'getWrapTextProperties':'getTextProperties'](_0x33d4a3,_0x35ce7e),_0x5f5a45=function(_0x3aa768,_0x1a7b89,_0x3d4f88){
ig['CanvasElements']['utils']['setFillAndStrokeStyles'](_0x1a7b89,_0x3aa768);
for(var _0x4d5e7c=0x0;
_0x4d5e7c<_0x35602a['textLines']['length'];
_0x4d5e7c++){
var _0x5cccfd=_0x35602a['textLines'][_0x4d5e7c],_0x3fd784=_0xa17dcf['position']['x']+_0x4e8af4+_0x3d4f88['x'],_0x2d4232=_0xa17dcf['position']['y']+_0x35602a['fontHeight']*_0x4d5e7c+_0x3d4f88['y'];
_0x1a7b89['fillStyle']&&_0x3aa768['fillText'](_0x5cccfd,_0x3fd784,_0x2d4232),_0x1a7b89['strokeStyle']&&_0x3aa768['strokeText'](_0x5cccfd,_0x3fd784,_0x2d4232);

}
};
_0x35ce7e['save'](),_0xa17dcf['initDraw']&&_0xa17dcf['initDraw'](_0x35ce7e,_0x35602a);
var _0x4e8af4=0x0;
switch(_0xa17dcf['textAlign']){
case'center':_0x4e8af4=_0x35602a['highestWidth']/0x2;
break;
case'right':_0x4e8af4=_0x35602a['highestWidth'];

}if(_0xa17dcf['shadowColor']){
var _0x291ff7=JSON['parse'](JSON['stringify'](_0x33d4a3));
_0x291ff7['fillStyle']&&(_0x291ff7['fillStyle']=_0xa17dcf['shadowColor']),_0x291ff7['strokeStyle']&&(_0x291ff7['strokeStyle']=_0xa17dcf['shadowColor']),_0x291ff7['globalAlpha']=_0xa17dcf['shadowAlpha'],_0x5f5a45(_0x35ce7e,_0x291ff7,_0xa17dcf['shadowPosition']);

}return _0x5f5a45(_0x35ce7e,_0x33d4a3,{
'x':0x0,'y':0x0
}),_0xa17dcf['postDraw']&&_0xa17dcf['postDraw'](_0x35ce7e,_0x35602a),_0x35ce7e['restore'](),!0x0==ig['CanvasElements']['isDebugging']&&ig['CanvasElements']['drawBox']({
'size':_0x35602a['size'],'position':_0xa17dcf['position'],'strokeStyle':'cyan','lineWidth':0xa,'globalAlpha':0.5
}),_0x35602a;

},ig['CanvasElements']['drawImage']=function(_0x2791e3,_0x4ef0ec){
_0x4ef0ec=void 0x0==_0x4ef0ec?ig['system']['context']:_0x4ef0ec;
var _0x208b23={
'image':_0x2791e3['image']||null,'position':_0x2791e3['position']||{
'x':0x0,'y':0x0
},'globalAlpha':_0x2791e3['globalAlpha']||0x1,'initDraw':_0x2791e3['initDraw'],'postDraw':_0x2791e3['postDraw'],'sx':void 0x0==_0x2791e3['sx']?0x0:_0x2791e3['sx'],'sy':void 0x0==_0x2791e3['sy']?0x0:_0x2791e3['sy'],'dx':void 0x0==_0x2791e3['dx']?null:_0x2791e3['dx'],'dy':void 0x0==_0x2791e3['dy']?null:_0x2791e3['dy'],'sWidth':_0x2791e3['sWidth']||_0x2791e3['image']['width'],'sHeight':_0x2791e3['sHeight']||_0x2791e3['image']['height'],'dWidth':_0x2791e3['dWidth']||_0x2791e3['image']['width'],'dHeight':_0x2791e3['dHeight']||_0x2791e3['image']['height']
};
_0x4ef0ec['save'](),_0x4ef0ec['globalAlpha']=_0x208b23['globalAlpha'],ig['CanvasElements']['utils']['colorOverlay'](_0x2791e3,_0x4ef0ec),_0x208b23['initDraw']&&_0x208b23['initDraw'](_0x4ef0ec),_0x4ef0ec['drawImage'](_0x208b23['image']['data']||_0x208b23['image'],_0x208b23['sx'],_0x208b23['sy'],_0x208b23['sWidth'],_0x208b23['sHeight'],_0x208b23['dx']||_0x208b23['position']['x'],_0x208b23['dy']||_0x208b23['position']['y'],_0x208b23['dWidth'],_0x208b23['dHeight']),_0x208b23['postDraw']&&_0x208b23['postDraw'](_0x4ef0ec),_0x4ef0ec['restore']();

},ig['CanvasElements']['drawArc']=function(_0x411736,_0x2ac07a){
_0x2ac07a=void 0x0==_0x2ac07a?ig['system']['context']:_0x2ac07a;
var _0x4bfb6b=_0x411736['position']||{
'x':0x0,'y':0x0
},_0x4bfb6b={
'x':_0x4bfb6b['x'],'y':_0x4bfb6b['y'],'radius':_0x411736['radius']||0x64,'startAngle':_0x411736['startAngle']||0x0,'endAngle':_0x411736['endAngle']||0xb4,'initDraw':_0x411736['initDraw'],'postDraw':_0x411736['postDraw'],'isClosePath':void 0x0==_0x411736['isClosePath']?!0x0:_0x411736['isClosePath'],'antiClockwise':void 0x0==_0x411736['antiClockwise']?!0x1:_0x411736['antiClockwise']
};
_0x2ac07a['save'](),_0x4bfb6b['initDraw']&&_0x4bfb6b['initDraw'](_0x2ac07a),_0x2ac07a['beginPath'](),ig['CanvasElements']['utils']['setFillAndStrokeStyles'](_0x411736,_0x2ac07a),_0x2ac07a['arc'](_0x4bfb6b['x'],_0x4bfb6b['y'],_0x4bfb6b['radius'],_0x4bfb6b['startAngle']*(Math['PI']/0xb4),_0x4bfb6b['endAngle']*(Math['PI']/0xb4),_0x4bfb6b['antiClockwise']),_0x4bfb6b['isClosePath']&&_0x2ac07a['closePath'](),_0x411736['fillStyle']&&_0x2ac07a['fill'](),_0x411736['strokeStyle']&&_0x2ac07a['stroke'](),_0x4bfb6b['postDraw']&&_0x4bfb6b['postDraw'](_0x2ac07a),_0x2ac07a['restore']();

},ig['CanvasElements']['drawPolygon']=function(_0x482ff2,_0x43c9b3){
_0x43c9b3=void 0x0==_0x43c9b3?ig['system']['context']:_0x43c9b3;
var _0x5ce3d0={
'initDraw':_0x482ff2['initDraw'],'postDraw':_0x482ff2['postDraw'],'pivot':_0x482ff2['pivot']||'topLeft','position':_0x482ff2['position'],'points':_0x482ff2['points']||[{
'x':0x0,'y':0x0
},{
'x':0x64,'y':0x64
},{
'x':0x0,'y':0xc8
}],'isClosePath':void 0x0==_0x482ff2['isClosePath']?!0x0:_0x482ff2['isClosePath']
},_0x2e82d2=ig['CanvasElements']['utils']['getBoundingBox'](_0x5ce3d0['points']);
_0x43c9b3['save'](),_0x5ce3d0['initDraw']&&_0x5ce3d0['initDraw'](_0x43c9b3,_0x2e82d2),_0x43c9b3['beginPath'](),ig['CanvasElements']['utils']['setFillAndStrokeStyles'](_0x482ff2,_0x43c9b3),_0x43c9b3['translate'](_0x2e82d2['pivotPoint'][_0x5ce3d0['pivot']]['x'],_0x2e82d2['pivotPoint'][_0x5ce3d0['pivot']]['y']);
for(var _0x33643f=0x0;
_0x33643f<_0x5ce3d0['points']['length'];
_0x33643f++){
var _0x1a9bbb=_0x5ce3d0['points'][_0x33643f];
0x0==_0x33643f?_0x43c9b3['moveTo'](_0x1a9bbb['x']-_0x2e82d2['pivotPoint'][_0x5ce3d0['pivot']]['x'],_0x1a9bbb['y']-_0x2e82d2['pivotPoint'][_0x5ce3d0['pivot']]['y']):_0x43c9b3['lineTo'](_0x1a9bbb['x']-_0x2e82d2['pivotPoint'][_0x5ce3d0['pivot']]['x'],_0x1a9bbb['y']-_0x2e82d2['pivotPoint'][_0x5ce3d0['pivot']]['y']);

}return _0x5ce3d0['isClosePath']&&_0x43c9b3['closePath'](),_0x482ff2['fillStyle']&&_0x43c9b3['fill'](),_0x482ff2['strokeStyle']&&_0x43c9b3['stroke'](),_0x5ce3d0['postDraw']&&_0x5ce3d0['postDraw'](_0x43c9b3,_0x2e82d2),_0x43c9b3['restore'](),!0x0==ig['CanvasElements']['isDebugging']&&ig['CanvasElements']['drawBox']({
'size':_0x2e82d2['size'],'position':_0x5ce3d0['position']||{
'x':_0x2e82d2['minPos']['x'],'y':_0x2e82d2['minPos']['y']
},'strokeStyle':'cyan','lineWidth':0xa,'globalAlpha':0.5
}),_0x2e82d2;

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
},'alpha':0x1,'scale':0x1,'rotate':0x0,'pivot':'center','onClicked':null,'onClicking':null,'onReleased':null,'onLeave':null,'onOver':null,'onReleasedOutside':null,'registeredPointerEvents':'onClicked\x20onClicking\x20onReleased\x20onLeave\x20onOver\x20onReleasedOutside'['split']('\x20'),'init':function(_0x605380,_0x1066a4,_0x371a9e){
this['parent'](_0x605380,_0x1066a4,_0x371a9e),_0x371a9e&&Object['entries'](_0x371a9e)['forEach'](function(_0x597d77){
this[_0x597d77[0x0]]=_0x597d77[0x1],this['registeredPointerEvents']['some'](function(_0x21f990){
return _0x21f990==_0x597d77[0x0];

})&&(this['_pointerEvent']=!0x0,this['setPointerEvent'](!0x0));

}['bind'](this));
if(this['onInit'])this['onInit'](this);
this['pointer']=void 0x0==ig['game']['getEntitiesByType']('EntityPointer')[0x0]?ig['game']['spawnEntity'](EntityPointer,0x0,0x0):ig['game']['getEntitiesByType']('EntityPointer')[0x0],this['prevSize']={
'x':this['size']['x'],'y':this['size']['y']
},this['pos']={
'x':_0x605380,'y':_0x1066a4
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
for(var _0xa42c4d=0x0;
_0xa42c4d<this['elements']['length'];
_0xa42c4d++){
var _0x3a26f7=this['elements'][_0xa42c4d];
!0x0!=_0x3a26f7['setAsBackground']&&_0x3a26f7['isEditMode']&&this['elementsData'][_0xa42c4d]['editMode']&&(this['elementsData'][_0xa42c4d]['settings']=Object['assign'](this['elementsData'][_0xa42c4d]['settings'],{
'points':this['elementsData'][_0xa42c4d]['editMode']['points']
}),ig['CanvasElements'][_0x3a26f7['type']](this['elementsData'][_0xa42c4d]['settings']),this['elementsData'][_0xa42c4d]['editMode']['draw'](),this['isElementDraw']=!0x0);

}
}this['ctx']['restore'](),!0x0==ig['CanvasElements']['isDebugging']&&(this['ctx']['save'](),ig['CanvasElements']['drawBox']({
'size':this['size'],'position':this['pos'],'strokeStyle':'cyan','lineWidth':0xa,'globalAlpha':0.5
}),_0xa42c4d={
'x':0x14,'y':0x14
},ig['CanvasElements']['drawBox']({
'position':{
'x':this['pos']['x']+this['pivotPoint']['x']-_0xa42c4d['x']/0x2,'y':this['pos']['y']+this['pivotPoint']['y']-_0xa42c4d['x']/0x2
},'size':_0xa42c4d,'fillStyle':'red','globalAlpha':0.75
}),this['ctx']['restore']());

}
},'setVisible':function(_0xbb081c){
this['isVisible']=_0xbb081c,this['_pointerEvent']&&this['setPointerEvent'](_0xbb081c);

},'setPointerEvent':function(_0x3ad223){
this['pointerEvent']=_0x3ad223,this['type']=!0x0==_0x3ad223?ig['Entity']['TYPE']['B']:ig['Entity']['TYPE']['NONE'];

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

},'drawTransform':function(_0x4cdd8d){
this['ctx']['translate'](Math['floor'](_0x4cdd8d['x']+this['pivotPoint']['x']),Math['floor'](_0x4cdd8d['y']+this['pivotPoint']['y'])),this['ctx']['scale'](this['scale'],this['scale']),this['ctx']['rotate'](this['rotate']*(Math['PI']/0xb4));

},'setPivot':function(_0x17839a){
this['pivot']=void 0x0==_0x17839a?this['pivot']:_0x17839a,this['pivotPoint']={
'x':0x0,'y':0x0
},_0x17839a=this['pivot']['split']('-');
for(var _0x2ff18d=0x0;
_0x2ff18d<_0x17839a['length'];
_0x2ff18d++){
'left'==_0x17839a[_0x2ff18d]&&(this['pivotPoint']['x']=0x0),'top'==_0x17839a[_0x2ff18d]&&(this['pivotPoint']['y']=0x0),'right'==_0x17839a[_0x2ff18d]&&(this['pivotPoint']['x']=this['size']['x']),'bot'==_0x17839a[_0x2ff18d]&&(this['pivotPoint']['y']=this['size']['y']);
if('mid'==_0x17839a[_0x2ff18d]){
var _0x44ff16=0x0==_0x2ff18d?'y':'x';
this['pivotPoint'][_0x44ff16]=this['size'][_0x44ff16]/0x2;

}'center'==_0x17839a[_0x2ff18d]&&(this['pivotPoint']['x']=this['size']['x']/0x2,this['pivotPoint']['y']=this['size']['y']/0x2);

}
},'redrawAll':function(_0x48ee1e){
if(!0x0==this['isCloseAllBitmaps'])console['log']('Set\x20isCloseAllBitmaps\x20to\x20false\x20to\x20use\x20redrawAll\x20method');
else{
for(var _0x44baa0=0x0;
_0x44baa0<_0x48ee1e['length'];
_0x44baa0++)null==_0x48ee1e[_0x44baa0]['id']&&(_0x48ee1e[_0x44baa0]['id']=_0x44baa0),_0x44baa0<_0x48ee1e['length']-0x1?this['redraw'](_0x48ee1e[_0x44baa0],!0x0):this['redraw'](_0x48ee1e[_0x44baa0],!0x1);

}
},'redraw':function(_0x11877e,_0x4cec6d){
_0x4cec6d=void 0x0==_0x4cec6d?!0x1:_0x4cec6d;
if(!0x0==this['isCloseAllBitmaps'])console['log']('Set\x20isCloseAllBitmaps\x20to\x20false\x20to\x20use\x20redraw\x20method');
else{
if(null==_0x11877e['id'])console['log']('Property\x20\x27id\x27\x20not\x20found');
else{
for(var _0x54b49b=null,_0x282dfb=0x0;
_0x282dfb<this['elements']['length'];
_0x282dfb++)if(this['elements'][_0x282dfb]['id']&&this['elements'][_0x282dfb]['id']==_0x11877e['id']){
_0x54b49b=this['elements'][_0x282dfb];
break;

}null==_0x54b49b&&this['elements'][_0x11877e['id']]&&(_0x54b49b=this['elements'][_0x11877e['id']]),null==_0x54b49b?console['log']('Element\x20not\x20found'):(Object['entries'](_0x11877e)['forEach'](function(_0x3a3e62){
_0x54b49b[_0x3a3e62[0x0]]=_0x3a3e62[0x1];

}['bind'](this)),!0x0==_0x54b49b['setAsBackground']&&0x2<=this['elements']['length']?(Object['entries'](_0x54b49b)['forEach'](function(_0x197c66){
this['backgroundObject'][_0x197c66[0x0]]=_0x197c66[0x1];

}['bind'](this)),_0x11877e['size']&&this['backgroundObject']&&(this['backgroundObject']['prevSize']={
'x':this['backgroundObject']['size']['x'],'y':this['backgroundObject']['size']['y']
})):(this['elementsData'][_0x54b49b['index']]=this[_0x54b49b['type']](_0x54b49b,this['elementsData'][_0x54b49b['index']]),this['backgroundObject']&&(this['backgroundObject']['size']={
'x':this['backgroundObject']['prevSize']['x'],'y':this['backgroundObject']['prevSize']['y']
})),!0x1==_0x4cec6d&&(this['size']={
'x':this['prevSize']['x'],'y':this['prevSize']['y']
},this['getEntitySizeOnElements'](),this['drawBackgroundElement'](this['backgroundObject']),this['drawElementsBitmap'](),this['setPivot']()));

}
}
},'drawElements':function(){
this['elements']['forEach'](function(_0x42e29f,_0xe69fac){
!0x0==_0x42e29f['setAsBackground']&&0x2<=this['elements']['length']?(_0x42e29f['index']=_0xe69fac,_0x42e29f['prevSize']={
'x':_0x42e29f['size']['x'],'y':_0x42e29f['size']['y']
},this['backgroundObject']=JSON['parse'](JSON['stringify'](_0x42e29f))):(_0x42e29f['index']=_0xe69fac,this['elementsData'][_0xe69fac]=this[_0x42e29f['type']](_0x42e29f,this['elementsData'][_0xe69fac]),_0x42e29f['isEditMode']&&(this['elementsData'][_0xe69fac]['editMode']=new ig['CanvasElements']['utils']['editMode']({
'points':_0x42e29f['points']
})));

}['bind'](this)),this['getEntitySizeOnElements'](),this['drawBackgroundElement'](this['backgroundObject']),this['drawElementsBitmap']();

},'getEntitySizeOnElements':function(){
this['elementBiggestSize']={
'x':0x0,'y':0x0
};
var _0x19528b=0x0;
Object['entries'](this['elementsData'])['forEach'](function(_0x560789){
if(!0x0!=_0x560789[0x1]['settings']['setAsBackground']){
var _0x275ea0=_0x560789[0x1]['size']['x']*_0x560789[0x1]['size']['y'];
_0x275ea0>_0x19528b&&(_0x19528b=_0x275ea0,this['elementBiggestSize']={
'x':_0x560789[0x1]['size']['x'],'y':_0x560789[0x1]['size']['y']
});

}
}['bind'](this));
if(this['backgroundObject']&&this['backgroundObject']['size'])var _0x302ca0=this['backgroundObject']['size']['x']*this['backgroundObject']['size']['y'];
var _0x44480f=this['size']['x']*this['size']['y'],_0x209fb3=this['elementBiggestSize']['x']*this['elementBiggestSize']['y'],_0x5a2851=null;
_0x209fb3>_0x44480f?_0x5a2851=_0x302ca0&&_0x302ca0>_0x209fb3?'backgroundObject':'elementBiggestSize':_0x302ca0&&_0x302ca0>_0x44480f&&(_0x5a2851='backgroundObject'),'elementBiggestSize'==_0x5a2851?this['size']={
'x':this[_0x5a2851]['x']+0x2*this['padding'],'y':this[_0x5a2851]['y']+0x2*this['padding']
}:'backgroundObject'==_0x5a2851&&(this['size']={
'x':this['backgroundObject']['size']['x']+0x2*this['padding'],'y':this['backgroundObject']['size']['y']+0x2*this['padding']
});

},'drawBackgroundElement':function(_0x2b52e6){
0x2<=this['elements']['length']&&_0x2b52e6&&(_0x2b52e6['size']={
'x':this['size']['x'],'y':this['size']['y']
},this['elementsData'][_0x2b52e6['index']]=this[_0x2b52e6['type']](_0x2b52e6,this['elementsData'][_0x2b52e6['index']]));

},'drawElementsBitmap':function(){
this['offCanvas']?(this['offCanvas']['clearDraw'](),this['offCanvas']['resize'](this['size']['x'],this['size']['y'])):this['offCanvas']=new ig['CanvasElements']['utils']['offscreenCanvas'](this['size']['x'],this['size']['y']);
for(var _0x5b0fa7=0x0;
_0x5b0fa7<this['elements']['length'];
_0x5b0fa7++){
var _0xea57a2=this['elements'][_0x5b0fa7],_0x239f80=this['elementsData'][_0x5b0fa7];
void 0x0==_0xea57a2['offsetPosition']&&(_0xea57a2['offsetPosition']={
'x':0x0,'y':0x0
});
if(void 0x0==_0xea57a2['anchorPositionType'])_0xea57a2['anchorPosition']={
'x':this['padding'],'y':this['padding']
};
else{
_0xea57a2['anchorPosition']={
'x':0x0,'y':0x0
};
for(var _0x1bb5ac=_0xea57a2['anchorPositionType']['split']('-'),_0xe76d9=0x0;
_0xe76d9<_0x1bb5ac['length'];
_0xe76d9++){
'top'==_0x1bb5ac[_0xe76d9]&&(_0xea57a2['anchorPosition']['y']+=this['padding']),'left'==_0x1bb5ac[_0xe76d9]&&(_0xea57a2['anchorPosition']['x']+=this['padding']),'right'==_0x1bb5ac[_0xe76d9]&&(_0xea57a2['anchorPosition']['x']+=this['size']['x']-_0x239f80['size']['x']-this['padding']),'bot'==_0x1bb5ac[_0xe76d9]&&(_0xea57a2['anchorPosition']['y']+=this['size']['y']-_0x239f80['size']['y']-this['padding']);
if('mid'==_0x1bb5ac[_0xe76d9]){
var _0x5aecd6=0x0==_0xe76d9?'y':'x';
_0xea57a2['anchorPosition'][_0x5aecd6]+=this['size'][_0x5aecd6]/0x2-_0x239f80['size'][_0x5aecd6]/0x2;

}'center'==_0x1bb5ac[_0xe76d9]&&(_0xea57a2['anchorPosition']['x']=this['size']['x']/0x2-_0x239f80['size']['x']/0x2,_0xea57a2['anchorPosition']['y']=this['size']['y']/0x2-_0x239f80['size']['y']/0x2);

}
}_0x239f80=!0x0==_0xea57a2['setAsBackground']?{
'x':0x0,'y':0x0
}:{
'x':_0xea57a2['offsetPosition']['x']+_0xea57a2['anchorPosition']['x'],'y':_0xea57a2['offsetPosition']['y']+_0xea57a2['anchorPosition']['y']
},!0x0!=_0xea57a2['isEditMode']&&ig['CanvasElements']['drawImage']({
'image':this['elementsData'][_0x5b0fa7]['imageBitmap'],'position':_0x239f80
},this['offCanvas']['context']),!0x0==this['isCloseAllBitmaps']&&this['elementsData'][_0x5b0fa7]['imageBitmap']['close']();

}this['imageBitmap']=this['offCanvas']['getImageBitmap']();

},'reuseOffCanvas':function(_0x3db3f3,_0x3c48d9){
var _0x4a0704=null;
return _0x3db3f3?(_0x3db3f3['offCanvas']['clearDraw'](),_0x3db3f3['offCanvas']['resize'](_0x3c48d9['x'],_0x3c48d9['y']),_0x4a0704=_0x3db3f3['offCanvas']):_0x4a0704=new ig['CanvasElements']['utils']['offscreenCanvas'](_0x3c48d9['x'],_0x3c48d9['y']),_0x4a0704;

},'drawArc':function(_0x5055da,_0x3cd911){
var _0x2a874b=_0x5055da['lineWidth']||0x0,_0x6d0c79={
'x':0x2*_0x5055da['radius']+0x2*(_0x2a874b/0x2),'y':0x2*_0x5055da['radius']+0x2*(_0x2a874b/0x2)
},_0x2a874b=this['reuseOffCanvas'](_0x3cd911,_0x6d0c79);
return _0x2a874b['context']['save'](),_0x2a874b['context']['translate'](_0x6d0c79['x']/0x2,_0x6d0c79['y']/0x2),ig['CanvasElements']['drawArc'](_0x5055da,_0x2a874b['context']),_0x2a874b['context']['restore'](),_0x6d0c79=_0x2a874b['getImageBitmap'](),{
'settings':JSON['parse'](JSON['stringify'](_0x5055da)),'offCanvas':_0x2a874b,'imageBitmap':_0x6d0c79,'size':{
'x':_0x6d0c79['width'],'y':_0x6d0c79['height']
}
};

},'drawPolygon':function(_0x344a51,_0x1fa8b5){
var _0xfd7b0a=_0x344a51['lineWidth']||0x0,_0x301042=ig['CanvasElements']['utils']['getBoundingBox'](_0x344a51['points']),_0x5c1a2b=this['reuseOffCanvas'](_0x1fa8b5,{
'x':_0x301042['size']['x']+0x2*_0xfd7b0a,'y':_0x301042['size']['y']+0x2*_0xfd7b0a
});
return _0x5c1a2b['context']['save'](),_0x5c1a2b['context']['translate'](-_0x301042['minPos']['x']+_0xfd7b0a,-_0x301042['minPos']['y']+_0xfd7b0a),ig['CanvasElements']['drawPolygon'](_0x344a51,_0x5c1a2b['context']),_0x5c1a2b['context']['restore'](),_0xfd7b0a=_0x5c1a2b['getImageBitmap'](),{
'settings':JSON['parse'](JSON['stringify'](_0x344a51)),'offCanvas':_0x5c1a2b,'boundingBox':_0x301042,'imageBitmap':_0xfd7b0a,'size':{
'x':_0xfd7b0a['width'],'y':_0xfd7b0a['height']
}
};

},'drawBox':function(_0x46afa7,_0x35d4c0){
var _0x3e4f22=this['reuseOffCanvas'](_0x35d4c0,_0x46afa7['size']||{
'x':0x64,'y':0x64
});
ig['CanvasElements']['drawBox'](_0x46afa7,_0x3e4f22['context']);
var _0x1f8127=_0x3e4f22['getImageBitmap']();
return{
'settings':JSON['parse'](JSON['stringify'](_0x46afa7)),'offCanvas':_0x3e4f22,'imageBitmap':_0x1f8127,'size':{
'x':_0x1f8127['width'],'y':_0x1f8127['height']
}
};

},'drawText':function(_0x2c2e02,_0x5023ae){
var _0x3b06fc=this['reuseOffCanvas'](_0x5023ae,_0x2c2e02['size']||{
'x':this['size']['x'],'y':this['size']['y']
}),_0x52d3f9=ig['CanvasElements']['drawText'](_0x2c2e02,_0x3b06fc['context']),_0x55a14d=_0x3b06fc['getImageBitmap']();
return{
'settings':JSON['parse'](JSON['stringify'](_0x2c2e02)),'offCanvas':_0x3b06fc,'imageBitmap':_0x55a14d,'textProperties':_0x52d3f9,'size':{
'x':_0x52d3f9['size']['x'],'y':_0x52d3f9['size']['y']
}
};

},'drawImage':function(_0x5d3f25,_0x4195d1){
var _0x44d008=this['reuseOffCanvas'](_0x4195d1,{
'x':_0x5d3f25['dWidth']||_0x5d3f25['image']['width'],'y':_0x5d3f25['dHeight']||_0x5d3f25['image']['height']
});
ig['CanvasElements']['drawImage'](_0x5d3f25,_0x44d008['context']);
var _0x53f2=_0x44d008['getImageBitmap']();
return{
'settings':JSON['parse'](JSON['stringify'](_0x5d3f25)),'offCanvas':_0x44d008,'imageBitmap':_0x53f2,'size':{
'x':_0x53f2['width'],'y':_0x53f2['height']
}
};

},'destroy':function(){
!0x1==this['isDestroyed']&&(this['isDestroyed']=!0x0,this['point']&&this['point']['kill'](),this['kill'](),this['offCanvas']['destroy'](),Object['values'](this['elementsData'])['forEach'](function(_0x56b6c8){
_0x56b6c8['offCanvas']['destroy']();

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x426c32,_0x48f282,_0x22b0dc){
this['parent'](_0x426c32,_0x48f282,_0x22b0dc),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x426c32=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x48f282=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x426c32['chain'](_0x48f282),_0x426c32['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0xa158d2){
for(k in dynamicClickableEntityDivs)if(k==_0xa158d2)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x32bb00,_0x5aa1f4,_0xd52398){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x32bb00)?(ig['game']['showOverlay']([_0x32bb00]),$('#'+_0x32bb00)['find']('[href]')['attr']('href',_0x5aa1f4)):this['createClickableOutboundLayer'](_0x32bb00,_0x5aa1f4,'media/graphics/misc/invisible.png',_0xd52398));

},'createClickableOutboundLayer':function(_0x2e0518,_0x2f4f07,_0x466a1f,_0x52cdc0){
var _0x5de55e=ig['$new']('div');
_0x5de55e['id']=_0x2e0518,document['body']['appendChild'](_0x5de55e),_0x5de55e=$('#'+_0x5de55e['id']),_0x5de55e['css']('float','left'),_0x5de55e['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x3c725a=window['innerHeight']/mobileHeight,_0x4c2d79=window['innerWidth']/mobileWidth;
_0x5de55e['css']('left',this['pos']['x']*_0x4c2d79),_0x5de55e['css']('top',this['pos']['y']*_0x3c725a),_0x5de55e['css']('width',this['size']['x']*_0x4c2d79),_0x5de55e['css']('height',this['size']['y']*_0x3c725a);

}else _0x3c725a=w/0x2-destW/0x2,_0x4c2d79=h/0x2-destH/0x2,console['log'](_0x3c725a,_0x4c2d79),_0x5de55e['css']('left',_0x3c725a+this['pos']['x']*multiplier),_0x5de55e['css']('top',_0x4c2d79+this['pos']['y']*multiplier),_0x5de55e['css']('width',this['size']['x']*multiplier),_0x5de55e['css']('height',this['size']['y']*multiplier);
_0x52cdc0?_0x5de55e['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x2f4f07+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x466a1f+'\x27></a>'):_0x5de55e['html']('<a\x20href=\x27'+_0x2f4f07+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x466a1f+'\x27></a>'),dynamicClickableEntityDivs[_0x2e0518]={

},dynamicClickableEntityDivs[_0x2e0518]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x2e0518]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x2e0518]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x2e0518]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x8b74eb,_0x3103a0,_0x4a5748){
this['parent'](_0x8b74eb,_0x3103a0,_0x4a5748),!ig['global']['wm']&&!isNaN(_0x4a5748['zIndex'])&&(this['zIndex']=_0x4a5748['zIndex']),_0x8b74eb=Math['floor'](0x100*Math['random']()),_0x3103a0=Math['floor'](0x100*Math['random']()),_0x4a5748=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x8b74eb+','+_0x4a5748+','+_0x3103a0+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x305f1d){
this['entity']=_0x305f1d,this['pos']=new Vector2(_0x305f1d['pos']['x'],_0x305f1d['pos']['y']),this['size']=new Vector2(_0x305f1d['size']['x'],_0x305f1d['size']['y']);
var _0x40ac0a='more-games',_0x4aefc1='www.google.com',_0x502989=!0x1;
_0x305f1d['div_layer_name']&&(_0x40ac0a=_0x305f1d['div_layer_name']),_0x305f1d['link']&&(_0x4aefc1=_0x305f1d['link']),_0x305f1d['newWindow']&&(_0x502989=_0x305f1d['newWindow']),this['createClickableLayer'](_0x40ac0a,_0x4aefc1,_0x502989),$(window)['resize'](function(){

}['bind'](this)),window['globalResizeEvent']=function(){
this['updateElement']();

}['bind'](this);

},'createClickableLayer':function(_0x1a9093,_0x53d731,_0x3a221b){
this['identifier']=_0x1a9093;
var _0x2d4b6d=ig['domHandler']['getElementById']('#'+_0x1a9093);
_0x2d4b6d?(ig['domHandler']['show'](_0x2d4b6d),ig['domHandler']['attr'](_0x2d4b6d,'href',_0x53d731)):this['createClickableOutboundLayer'](_0x1a9093,_0x53d731,this['invisImagePath'],_0x3a221b);

},'updateElement':function(){
this['pos']=new Vector2(this['entity']['pos']['x'],this['entity']['pos']['y']),this['size']=new Vector2(this['entity']['size']['x'],this['entity']['size']['y']),ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'];

},'update':function(_0x568982,_0x5ae1c3){
this['pos']['x']===_0x568982&&this['pos']['y']===_0x5ae1c3||this['updateElement'](this['pos'],this['size']);

},'createClickableOutboundLayer':function(_0x1f27a1,_0xd09aa5,_0x4ea882,_0x48bc9c){
var _0x246b4b,_0x9c1a12,_0x429433=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x429433,'id',_0x1f27a1);
var _0x507e26=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x429433,'mousedown',function(_0x44f73c){
_0x44f73c['preventDefault']();

}),_0x48bc9c?(ig['domHandler']['attr'](_0x507e26,'href',_0xd09aa5),ig['domHandler']['attr'](_0x507e26,'target','_blank')):ig['domHandler']['attr'](_0x507e26,'href',_0xd09aa5),_0xd09aa5=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0xd09aa5,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0xd09aa5,'src',_0x4ea882),_0x4ea882=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x48bc9c=ig['domHandler']['getElementById']('#canvas'),_0x246b4b=ig['domHandler']['getOffsets'](_0x48bc9c),_0x48bc9c=_0x246b4b['left'],_0x246b4b=_0x246b4b['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x48bc9c=Math['floor'](_0x48bc9c+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x9c1a12=Math['floor'](_0x246b4b+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x246b4b=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4ea882=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x48bc9c=Math['floor'](_0x48bc9c+this['pos']['x']*_0x4ea882)+'px',_0x9c1a12=Math['floor'](_0x246b4b+this['pos']['y']*_0x4ea882)+'px',_0x246b4b=Math['floor'](this['size']['x']*_0x4ea882)+'px',_0x4ea882=Math['floor'](this['size']['y']*_0x4ea882)+'px'),ig['domHandler']['css'](_0x429433,{
'float':'left','position':'absolute','left':_0x48bc9c,'top':_0x9c1a12,'width':_0x246b4b,'height':_0x4ea882,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x429433,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x507e26,_0xd09aa5),ig['domHandler']['appendChild'](_0x429433,_0x507e26),ig['domHandler']['appendToBody'](_0x429433),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1f27a1]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1f27a1]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1f27a1]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1f27a1]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1f27a1]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x8e7f35,_0x3f4f87,_0x70a4ce){
this['parent'](_0x8e7f35,_0x3f4f87,_0x70a4ce);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x70a4ce&&_0x70a4ce['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x70a4ce['div_layer_name']?_0x70a4ce['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x291980=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x291980);

},'hide':function(){
var _0x161c3d=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x161c3d);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x447320,_0x576578,_0x40213f){
this['parent'](_0x447320,_0x576578,_0x40213f);
if(_0x40213f)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x447320=_0x40213f['div_layer_name'],console['log']('settings.centralize:',_0x40213f['centralize']),_0x40213f['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x447320='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x447320,'centralize':centralize
});

}catch(_0x110856){
console['log'](_0x110856);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-generic')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButtonGeneric=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'layer':0x0,'isClicked':!0x1,'enabled':!0x0,'withText':!0x1,'isNotControls':!0x0,'isOver':!0x1,'isVisible':!0x0,'responsive':!0x1,'anchor':'top-left','scale':{
'x':0x1,'y':0x1
},'offsetX':0x0,'offsetY':0x0,'alpha':0x1,'ignorePause':!0x0,'init':function(_0x4d6e4d,_0x2e8bc2,_0x219c8e){
this['offsetY']=this['offsetX']=0x0,this['parent'](_0x4d6e4d,_0x2e8bc2,_0x219c8e),this['pos']=new Vector2(_0x4d6e4d,_0x2e8bc2),this['initPos']=this['pos']['clone'](),this['callback']=_0x219c8e['callback'],this['idleImage']=_0x219c8e['idleImage'],this['clickImage']=_0x219c8e['clickImage'],this['overlay']=_0x219c8e['overlay'],this['currentImage']=_0x219c8e['idleImage'],this['size']['x']=this['currentImage']['width'],this['size']['y']=this['currentImage']['height'],this['imageSize']={
'x':this['size']['x'],'y':this['size']['y']
},this['tweenEnabled']=this['overlayEnabled']=!0x1,this['layer']=ig['game']['currentLayer'],this['zIndex']=null==_0x219c8e['zIndex']?ig['game']['currentLayer']+0x3:_0x219c8e['zIndex'],this['updateButtonScaling'](this['scale']['x'],this['scale']['y']);

},'updateButtonScaling':function(_0x57077a,_0x210612){
this['scaleX0']!=_0x57077a&&(this['scaleX0']=_0x57077a,this['scaleY0']=_0x210612||_0x57077a,this['scaleX1']=0.9*this['scaleX0'],this['scaleY1']=0.9*this['scaleY0'],this['scaleX2']=1.04*this['scaleX0'],this['scaleY2']=1.04*this['scaleY0'],this['scaleX3']=1.1*this['scaleX0'],this['scaleY3']=1.1*this['scaleY0'],this['scale']['x']=this['scaleX0'],this['scale']['y']=this['scaleY0'],this['size']['x']=this['currentImage']['width']*this['scaleX0'],this['size']['y']=this['currentImage']['height']*this['scaleY0']);

},'updateIdleImage':function(_0x419e24){
this['idleImage']!=_0x419e24&&(this['currentImage']=this['idleImage']=_0x419e24,this['size']['x']=0x1*this['currentImage']['width'],this['size']['y']=0x1*this['currentImage']['height'],this['imageSize']={
'x':this['currentImage']['width'],'y':this['currentImage']['height']
});

},'ready':function(){
this['parent'](),this['clickTime']=ig['system']['clock']['delta']();

},'clicked':function(){
if(!0x1!=this['isVisible']){
var _0x53695e=this['clickTime'];
this['clickTime']=ig['system']['clock']['delta'](),!(0.1>this['clickTime']-_0x53695e)&&this['enabled']&&ig['game']['currentLayer']==this['layer']&&(this['isClicked']=!0x0,ig['soundHandler']['sfxPlayer']['play']('button'),null!=this['clickImage']&&(this['currentImage']=this['clickImage']),this['tweenScale']=this['tween']({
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
var _0x4a501c=ig['responsive']['toAnchor'](this['initPos']['x'],this['initPos']['y'],this['anchor']);
this['pos']['x']=_0x4a501c['x'],this['pos']['y']=_0x4a501c['y'];

}
},'enableOverlay':function(){
this['overlayEnabled']=!0x0;

},'disableOverlay':function(){
this['overlayEnabled']=!0x1;

},'updateOverlay':function(_0x35cb7c){
this['overlay']=_0x35cb7c;

},'draw':function(){
if(!0x1!=this['isVisible']){
var _0x4d58e9=ig['system']['context'];
_0x4d58e9['translate'](this['pos']['x']+this['offsetX']+this['size']['x']/0x2,this['pos']['y']+this['offsetY']+this['size']['y']/0x2),_0x4d58e9['scale'](this['scale']['x'],this['scale']['y']),_0x4d58e9['globalAlpha']=this['alpha'],this['currentImage']&&this['currentImage']['draw'](-this['imageSize']['x']/0x2,-this['imageSize']['y']/0x2),this['withText']&&this['drawText'](),this['icon']&&this['icon']['draw'](this['iconPos']['x']-this['imageSize']['x']/0x2,this['iconPos']['y']-this['imageSize']['y']/0x2),_0x4d58e9['globalAlpha']=0x1,_0x4d58e9['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),this['parent']();

}
},'addText':function(_0x7c80d4){
this['withText']&&this['textFormat']['text']==_0x7c80d4['text']||(this['withText']=!0x0,this['updateTextFormat'](_0x7c80d4));

},'addIcon':function(_0x4cd183,_0x180a12,_0x5cb4f7){
this['icon']=_0x4cd183,this['iconPos']={
'x':0x0,'y':0x0
},this['iconPos']['x']=_0x180a12,this['iconPos']['y']=_0x5cb4f7;

},'removeText':function(){
this['withText']=!0x1;

},'updateTextFormat':function(_0x21ce45){
this['textFormat']={
'align':_0x21ce45['align']?_0x21ce45['align']:'center','verticalAlign':_0x21ce45['verticalAlign']?_0x21ce45['verticalAlign']:'middle','font':_0x21ce45['font']?_0x21ce45['font']:'36px\x20roboto','fillStyle':_0x21ce45['fillStyle']?_0x21ce45['fillStyle']:'#FFFFFF','text':_0x21ce45['text']?_0x21ce45['text']:'DEFAULT','lineWidth':_0x21ce45['lineWidth']?_0x21ce45['lineWidth']:0x0,'strokeStyle':_0x21ce45['strokeStyle']?_0x21ce45['strokeStyle']:'#000000','strokeOffset':_0x21ce45['strokeOffset']?_0x21ce45['strokeOffset']:{
'x':0x0,'y':0x0
},'x':_0x21ce45['offset']?_0x21ce45['offset']['x']:0x0,'y':_0x21ce45['offset']?_0x21ce45['offset']['y']:0x0
};

},'drawText':function(){
ig['system']['context']['textAlign']=this['textFormat']['align'],ig['system']['context']['textBaseline']=this['textFormat']['verticalAlign'],ig['system']['context']['font']=this['textFormat']['font'],ig['system']['context']['fillStyle']=this['textFormat']['fillStyle'],ig['system']['context']['lineWidth']=0x0,ig['system']['context']['fillText'](this['textFormat']['text'],this['textFormat']['x']|0x0,this['textFormat']['y']+0x5|0x0);

},'updateText':function(_0x1973c6){
null!=this['textFormat']&&(this['textFormat']['text']=_0x1973c6);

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

},'enable':function(_0x57d078){
if(!this['enabled']||!_0x57d078)this['enabled']=_0x57d078,this['isOver']=!0x1;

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
'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x2c4571,_0x1d3551,_0x2fda4f){
this['parent'](_0x2c4571,_0x1d3551,_0x2fda4f),this['pos']['x']-=0.5*this['size']['x'],this['pos']['y']-=0.5*this['size']['y'],ig['global']['wm']||(_0x2fda4f['div_layer_name']?(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),this['div_layer_name']=_0x2fda4f['div_layer_name']):this['div_layer_name']='more-games',_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'enable':function(_0x5e973a){
_0x5e973a?this['show']():this['hide']();
if(!this['enabled']||!_0x5e973a)this['enabled']=_0x5e973a,this['isOver']=!0x1;

},'show':function(){
var _0x3e244c=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x3e244c&&ig['domHandler']['show'](_0x3e244c);

},'hide':function(){
var _0x2b36e0=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x2b36e0&&ig['domHandler']['hide'](_0x2b36e0);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x1b3d2a){
this['objectArray']['push'](_0x1b3d2a);

},'clickObject':function(_0x489361){
this['isFirstPressed']&&'function'==typeof _0x489361['clicked']&&(_0x489361['clicked'](),this['addToClickedObjectList'](_0x489361)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x489361['clicking']&&_0x489361['clicking'](),this['isReleased']&&'function'==typeof _0x489361['released']&&(_0x489361['released'](),this['removeFromClickedObjectList'](_0x489361));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x196ece=null,_0x4866e1=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x4866e1&&(_0x4866e1=this['objectArray'][a]['zIndex'],_0x196ece=this['objectArray'][a]);
if(null!=_0x196ece)null!=this['hoveringItem']?this['hoveringItem']!=_0x196ece&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x196ece['over']&&_0x196ece['over']()):'function'==typeof _0x196ece['over']&&_0x196ece['over'](),this['hoveringItem']=_0x196ece,this['clickObject'](_0x196ece),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x196ece=0x0;
_0x196ece<this['clickedObjectList']['length'];
_0x196ece++)_0x4866e1=this['clickedObjectList'][_0x196ece],'function'==typeof _0x4866e1['releasedOutside']&&_0x4866e1['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x4511bf){
this['clickedObjectList']['push'](_0x4511bf);

},'removeFromClickedObjectList':function(_0x5bfda3){
for(var _0x14630c=[],_0x4e6968=0x0;
_0x4e6968<this['clickedObjectList']['length'];
_0x4e6968++){
var _0x15b14a=this['clickedObjectList'][_0x4e6968];
_0x15b14a!=_0x5bfda3&&_0x14630c['push'](_0x15b14a);

}this['clickedObjectList']=_0x14630c;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x3e604a,_0x4ef3bc,_0x13809e){
this['parent'](_0x3e604a,_0x4ef3bc,_0x13809e);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x3ae9f1,_0x10251e,_0x1d5e86){
this['parent'](_0x3ae9f1,_0x10251e,_0x1d5e86),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x2b8f57){
for(k in dynamicClickableEntityDivs)if(k==_0x2b8f57)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0xb4ba7c,_0x5ee692,_0x2a4b9f){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0xb4ba7c)?(ig['game']['showOverlay']([_0xb4ba7c]),$('#'+_0xb4ba7c)['find']('[href]')['attr']('href',_0x5ee692)):this['createClickableOutboundLayer'](_0xb4ba7c,_0x5ee692,'media/graphics/misc/invisible.png',_0x2a4b9f));

},'createClickableOutboundLayer':function(_0x164a23,_0x25e101,_0x5cfd20,_0x4810f6){
var _0x365f4b=ig['$new']('div');
_0x365f4b['id']=_0x164a23,document['body']['appendChild'](_0x365f4b),$('#'+_0x365f4b['id'])['css']('float','left'),$('#'+_0x365f4b['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x365f4b['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x365f4b['id'])['css']('position','absolute');
var _0x4fc211=w/0x2-destW/0x2,_0x3380ec=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x365f4b['id'])['css']('left',this['pos']['x']),$('#'+_0x365f4b['id'])['css']('top',this['pos']['y'])):($('#'+_0x365f4b['id'])['css']('left',_0x4fc211+this['pos']['x']*multiplier),$('#'+_0x365f4b['id'])['css']('top',_0x3380ec+this['pos']['y']*multiplier)),_0x4810f6?$('#'+_0x365f4b['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x25e101+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5cfd20+'\x27></a>'):$('#'+_0x365f4b['id'])['html']('<a\x20href=\x27'+_0x25e101+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5cfd20+'\x27></a>'),dynamicClickableEntityDivs[_0x164a23]={

},dynamicClickableEntityDivs[_0x164a23]['width']=$('#'+_0x365f4b['id'])['width'](),dynamicClickableEntityDivs[_0x164a23]['height']=$('#'+_0x365f4b['id'])['height'](),dynamicClickableEntityDivs[_0x164a23]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x164a23]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x36c57d=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x36c57d['length'];
i++)_0x36c57d[i]!=this&&(_0x36c57d[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x5a5b31=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x5a5b31['length'];
i++)_0x5a5b31[i]!=this&&(_0x5a5b31[i]['isSelected']=!0x1);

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

},'draw':function(_0x428eae,_0x39b5eb){
this['prevAlpha']=ig['system']['context']['globalAlpha'],ig['system']['context']['globalAlpha']=_0x428eae;
for(var _0xfd7aef=~~(ig['system']['width']/_0x39b5eb['width'])+0x1,_0xfb858=~~(ig['system']['height']/_0x39b5eb['height'])+0x1,_0xfd7aef=_0xfb858>_0xfd7aef?_0xfb858:_0xfd7aef,_0x2b659a=_0xfb858=0x0,_0x149d18=0x0;
_0x149d18<_0xfd7aef;
_0x149d18++)_0x39b5eb['draw'](this['gridPos']['x']+_0xfb858,this['gridPos']['y']+_0x2b659a),_0x39b5eb['draw'](this['gridPos']['x']+_0xfb858+this['gridWidth'],this['gridPos']['y']+_0x2b659a),_0x39b5eb['draw'](this['gridPos']['x']+_0xfb858,this['gridPos']['y']-this['gridHeight']+_0x2b659a),_0x39b5eb['draw'](this['gridPos']['x']+_0xfb858+this['gridWidth'],this['gridPos']['y']-this['gridHeight']+_0x2b659a),0x1<ig['responsive']['scaleY']?_0x2b659a+=_0x39b5eb['height']:_0xfb858+=_0x39b5eb['width'];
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
},'speedUpSizeOffset':0.28,'levelData':[],'enabledTracks':[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa],'track1':[[0xa,0x0,0x0],[0x19,0x0,0x0],[0x19,-0x4,0xa],[0x32,0x4,0x0],[0x19,0x4,-0x14],[0x19,-0x4,0xa],[0x19,0x4,0xa],[0x19,-0x4,0x0],[0x19,-0x4,-0x14],[0x19,0x4,0xa],[0x19,0x0,0x0]],'track2':[[0xa,0x0,0x0],[0x19,0x0,0x0],[0x32,-0x4,0x1e],[0x32,0x4,-0xa],[0x19,0x0,-0xa],[0x32,-0x2,0x14],[0x32,0x6,-0xa],[0x19,0x2,-0xa],[0x32,-0x4,0xa],[0x19,0x4,0xa],[0x32,-0x2,-0x1e]],'track3':[[0xa,0x0,0x0],[0x19,0x0,-0x1e],[0x32,0x2,0x1e],[0x32,-0x2,0x1e],[0x19,-0x2,-0x1e],[0x19,0x0,-0x1e],[0x19,0x2,0x1e],[0x32,-0x2,0x1e],[0x32,0x6,-0x1e],[0x19,0x6,-0x1e],[0x32,-0x6,0x1e],[0x32,-0x4,0x14],[0x19,0x0,-0x1e],[0x32,0x2,0xa]],'track4':[[0xa,0x0,0x0],[0x19,0x0,-0x1e],[0x19,0x2,0x1e],[0x32,0x4,-0x1e],[0x32,-0x2,0x1e],[0x32,0x2,-0x1e],[0x32,-0x6,0x1e],[0x32,0x6,-0x1e],[0x32,-0x6,0x1e],[0x32,-0x4,0x0],[0x32,0x6,0x1e],[0x19,-0x2,-0x1e]],'track5':[[0xa,0x0,0x0],[0x19,0x2,0xa],[0x19,0x2,0x1e],[0x32,-0x4,0x1e],[0x32,0x4,-0x1e],[0x50,0x4,-0x1e],[0x32,-0x6,0x1e],[0x19,-0x6,0x1e],[0x32,0x6,-0x1e],[0x19,-0x4,0x14],[0x32,-0x6,-0x1e],[0x32,0x2,-0x1e]],'track6':[[0xa,0x0,0x0],[0x19,-0x2,0x14],[0x19,-0x6,0x0],[0x19,-0x6,-0x14],[0x32,0x6,-0x14],[0x19,0x4,0x0],[0x19,-0x6,0xa],[0x32,0x6,0x1e],[0x19,-0x4,-0xa],[0x19,0x6,-0x14],[0x19,-0x6,0x0],[0x32,-0x6,-0x14],[0x19,0x2,0x1e],[0x32,0x6,-0xa],[0x19,-0x6,0xa]],'track7':[[0xa,0x0,0x0],[0x19,0x2,0xa],[0x19,0x4,0x14],[0x32,-0x4,0x0],[0x19,-0x4,-0xa],[0x19,-0x2,-0x1e],[0x19,0x6,0x1e],[0x32,0x4,-0x1e],[0x19,-0x4,0x0],[0x19,-0x6,0x0],[0x19,0x6,0x0],[0x32,0x6,-0x14],[0x19,-0x6,0x1e],[0x19,-0x6,-0x14],[0x19,0x6,0x1e],[0x32,-0x4,-0xa]],'track8':[[0xa,0x0,0x0],[0x19,-0x2,0x14],[0x19,-0x6,-0x1e],[0x19,-0x6,0xa],[0x32,0x6,-0x14],[0x19,0x4,0x1e],[0x19,-0x6,-0xa],[0x32,0x6,0x1e],[0x19,0x4,-0x1e],[0x50,-0x6,0x14],[0x19,0x4,-0x14],[0x19,-0x6,0xa],[0x50,0x6,-0xa],[0x19,-0x6,0x14],[0x19,-0x6,-0x14]],'track9':[[0xa,0x0,0x0],[0x19,0x4,0x0],[0x32,-0x4,0x1e],[0x50,0x6,0x0],[0x50,-0x6,-0x14],[0x32,0x6,0x14],[0x19,-0x4,0x14],[0x19,-0x6,0x14],[0x50,0x6,-0x1e],[0x19,-0x4,0x0],[0x19,-0x6,-0x14],[0x19,-0x6,-0x14],[0x19,0x2,0x14],[0x32,-0x2,-0x14]],'track10':[[0xa,0x0,0x0],[0x19,-0x6,0x14],[0x19,0x4,0x1e],[0x19,-0x2,0xa],[0x32,0x6,-0x1e],[0x19,-0x6,-0x1e],[0x19,-0x4,-0x14],[0x32,-0x6,0x0],[0x50,0x6,0xa],[0x19,-0x6,-0x14],[0x32,0x6,0xa],[0x32,-0x6,-0xa],[0x19,-0x6,0x0],[0x19,0x6,0x14],[0x19,0x4,0xa]],'trackDefault':[[0x19,0x0,0x0],[0x19,0x0,0x0],[0x19,0x0,0x0],[0x19,0x0,0x0]],'speedUpStartingSegmentSpawnPos':0x78,'speedUpSegmentSpawnDistance':0x6e,'fuelStartingSegmentPos':0xb4,'fuelSegmentSpawnDistance':0xb4,'init':function(){
this['segmentLength']=0xc8,this['roadRotation']=0x0,this['groundSlice']=0x10,this['groundSliceCount']=0x0,this['initLevels']();

},'initLevels':function(){
for(var _0x50bd5c=0x0;
_0x50bd5c<this['enabledTracks']['length'];
_0x50bd5c++)this['initLevel'](this['enabledTracks'][_0x50bd5c]);

},'getTotalEnabledTracks':function(){
return this['enabledTracks']['length'];

},'resetTempData':function(){
this['tempSegments']=[],this['groundSliceCount']=this['roadRotation']=0x0,this['tempEndLineDistance']=this['tempEndLineSegment']=null,this['tempTrackLength']=0x0;

},'initLevel':function(_0x3e9a84){
var _0x502227={

};
this['resetTempData'](),this['initRoad'](_0x3e9a84),_0x502227['segments']=this['tempSegments'],_0x502227['endLineSegment']=this['tempEndLineSegment'],_0x502227['endLineDistance']=this['tempEndLineDistance'],_0x502227['trackLength']=this['tempTrackLength'],this['levelData']['push'](_0x502227);

},'initRoad':function(_0x338a2f){
_0x338a2f=this['trackDefault'];
for(var _0x5a5de5,_0x45706c=0x0;
_0x45706c<_0x338a2f['length'];
_0x45706c++)_0x5a5de5=_0x338a2f[_0x45706c],this['addSegmentData'](_0x5a5de5[0x0],_0x5a5de5[0x1],_0x5a5de5[0x2]);
this['setEndLineSegment'](),this['tempTrackLength']=this['tempSegments']['length']*this['segmentLength'];

},'initSpeedUp':function(){
for(var _0x2ac98c=this['speedUpStartingSegmentSpawnPos'];
_0x2ac98c<this['tempEndLineSegment']['index'];
_0x2ac98c+=this['speedUpSegmentSpawnDistance'])this['addSpeedUp'](_0x2ac98c,-0.5+Math['random'](0x64));

},'addSegmentData':function(_0x12107d,_0x5c08d9,_0x5dce59){
this['addRoad'](_0x12107d,_0x12107d,_0x12107d,_0x5c08d9,_0x5dce59);

},'addStraight':function(_0x24e0b3){
_0x24e0b3=_0x24e0b3||this['road']['LENGTH']['MEDIUM'],this['addRoad'](_0x24e0b3,_0x24e0b3,_0x24e0b3,0x0);

},'addHillCurve':function(_0x3a8154,_0x3f3cd2,_0x58b4b7){
_0x3a8154=_0x3a8154||this['road']['LENGTH']['MEDIUM'],_0x3f3cd2=_0x3f3cd2||this['road']['CURVE']['MEDIUM'],this['addRoad'](_0x3a8154,_0x3a8154,_0x3a8154,_0x3f3cd2,_0x58b4b7||0x0);

},'addHill':function(_0x280432,_0x20d73e){
_0x280432=_0x280432||this['road']['LENGTH']['MEDIUM'],_0x20d73e=_0x20d73e||this['road']['HILL']['MEDIUM'],this['addRoad'](_0x280432,_0x280432,_0x280432,0x0,_0x20d73e);

},'addCurve':function(_0x8f4b46,_0x55aa63){
_0x8f4b46=_0x8f4b46||this['road']['LENGTH']['MEDIUM'],_0x55aa63=_0x55aa63||this['road']['CURVE']['MEDIUM'],this['addRoad'](_0x8f4b46,_0x8f4b46,_0x8f4b46,_0x55aa63);

},'addDownhillToEnd':function(_0x1a1316){
_0x1a1316=_0x1a1316||0xc8,this['addRoad'](_0x1a1316,_0x1a1316,_0x1a1316,-this['road']['CURVE']['EASY'],-this['lastY']()/this['segmentLength']);

},'addLowRollingHills':function(_0x32bff8,_0xa109b1){
_0x32bff8=_0x32bff8||this['road']['LENGTH']['SHORT'],_0xa109b1=_0xa109b1||this['road']['HILL']['LOW'],this['addRoad'](_0x32bff8,_0x32bff8,_0x32bff8,0x0,_0xa109b1/0x2),this['addRoad'](_0x32bff8,_0x32bff8,_0x32bff8,0x0,-_0xa109b1),this['addRoad'](_0x32bff8,_0x32bff8,_0x32bff8,0x0,_0xa109b1),this['addRoad'](_0x32bff8,_0x32bff8,_0x32bff8,0x0,0x0),this['addRoad'](_0x32bff8,_0x32bff8,_0x32bff8,0x0,_0xa109b1/0x2),this['addRoad'](_0x32bff8,_0x32bff8,_0x32bff8,0x0,0x0);

},'addSCurves':function(){
this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],-this['road']['CURVE']['EASY']),this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['CURVE']['MEDIUM']),this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['CURVE']['EASY']),this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],-this['road']['CURVE']['EASY']),this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],-this['road']['CURVE']['MEDIUM']);

},'addRoad':function(_0x76e8b3,_0x2bf23f,_0xb7bafe,_0x5c1d46,_0x2d359a){
var _0x4cdd16=this['lastY']();
_0x2d359a=_0x4cdd16+this['toInt'](_0x2d359a,0x0)*this['segmentLength'];
var _0x2cff52,_0x23caaf=_0x76e8b3+_0x2bf23f+_0xb7bafe;
for(_0x2cff52=0x0;
_0x2cff52<_0x76e8b3;
_0x2cff52++)this['addSegment'](this['easeIn'](0x0,_0x5c1d46,_0x2cff52/_0x76e8b3),this['easeInOut'](_0x4cdd16,_0x2d359a,_0x2cff52/_0x23caaf));
for(_0x2cff52=0x0;
_0x2cff52<_0x2bf23f;
_0x2cff52++)this['addSegment'](_0x5c1d46,this['easeInOut'](_0x4cdd16,_0x2d359a,(_0x76e8b3+_0x2cff52)/_0x23caaf));
for(_0x2cff52=0x0;
_0x2cff52<_0xb7bafe;
_0x2cff52++)this['addSegment'](this['easeInOut'](_0x5c1d46,0x0,_0x2cff52/_0xb7bafe),this['easeInOut'](_0x4cdd16,_0x2d359a,(_0x76e8b3+_0x2bf23f+_0x2cff52)/_0x23caaf));

},'addSpeedUp':function(_0x1efc35,_0x589c2a){
_0x1efc35-=0x5;
if(this['tempSegments']['length']>_0x1efc35+0x3){
for(var _0x36cb3c=0x0;
0x5>_0x36cb3c;
_0x36cb3c++)this['tempSegments'][_0x1efc35+_0x36cb3c]['speedUpData']['enabled']=!0x0,this['tempSegments'][_0x1efc35+_0x36cb3c]['speedUpData']['sliceCount']=0x4-_0x36cb3c,this['tempSegments'][_0x1efc35+_0x36cb3c]['speedUpData']['offset']=_0x589c2a,this['tempSegments'][_0x1efc35+_0x36cb3c]['speedUpData']['minOffset']=_0x589c2a-this['speedUpSizeOffset'],this['tempSegments'][_0x1efc35+_0x36cb3c]['speedUpData']['maxOffset']=_0x589c2a+this['speedUpSizeOffset'];

}
},'addSpeedUp2':function(_0x33ff6c,_0x2f90b0,_0x3aa52a){
_0x33ff6c-=0x5;
for(var _0x58d660=0x0;
0x5>_0x58d660;
_0x58d660++)_0x3aa52a[_0x33ff6c+_0x58d660]['speedUpData']['enabled']=!0x0,_0x3aa52a[_0x33ff6c+_0x58d660]['speedUpData']['sliceCount']=0x4-_0x58d660,_0x3aa52a[_0x33ff6c+_0x58d660]['speedUpData']['offset']=_0x2f90b0,_0x3aa52a[_0x33ff6c+_0x58d660]['speedUpData']['minOffset']=_0x2f90b0-this['speedUpSizeOffset'],_0x3aa52a[_0x33ff6c+_0x58d660]['speedUpData']['maxOffset']=_0x2f90b0+this['speedUpSizeOffset'];

},'addSegment':function(_0x3d4c8e,_0x157529){
var _0xd5650f=this['tempSegments']['length'];
this['roadRotation']+=0.24544562015*_0x3d4c8e,this['tempSegments']['push']({
'index':_0xd5650f,'p1':{
'world':{
'y':this['lastY'](),'z':_0xd5650f*this['segmentLength']
},'camera':{

},'screen':{

}
},'p2':{
'world':{
'y':_0x157529,'z':(_0xd5650f+0x1)*this['segmentLength']
},'camera':{

},'screen':{

}
},'sprites':[],'cars':[],'smokes':[],'speedups':[],'collectibles':[],'curve':_0x3d4c8e,'segmentRotation':this['roadRotation'],'groundSliceCount':this['groundSliceCount'],'speedUpData':{
'enabled':!0x1,'sliceCount':0x0,'offset':0x0
}
}),this['groundSliceCount']--,0x0>this['groundSliceCount']&&(this['groundSliceCount']=this['groundSlice']-0x1);

},'setEndLineSegment':function(){
this['tempEndLineSegment']=this['tempSegments'][this['tempSegments']['length']-0x1],this['tempEndLineDistance']=this['tempEndLineSegment']['index']*this['segmentLength'];

},'lastY':function(){
return 0x0==this['tempSegments']['length']?0x0:this['tempSegments'][this['tempSegments']['length']-0x1]['p2']['world']['y'];

},'toInt':function(_0x49a08d,_0x2ad009){
if(null!==_0x49a08d){
var _0x36774e=parseInt(_0x49a08d,0xa);
if(!isNaN(_0x36774e))return _0x36774e;

}return this['toInt'](_0x2ad009,0x0);

},'easeIn':function(_0x27dd73,_0x1a4f5d,_0x5c0d2e){
return _0x27dd73+(_0x1a4f5d-_0x27dd73)*Math['pow'](_0x5c0d2e,0x2);

},'easeOut':function(_0x568699,_0x159d0f,_0x104a07){
return _0x568699+(_0x159d0f-_0x568699)*(0x1-Math['pow'](0x1-_0x104a07,0x2));

},'easeInOut':function(_0x1352f0,_0x17c0f6,_0x108691){
return _0x1352f0+(_0x17c0f6-_0x1352f0)*(-Math['cos'](_0x108691*Math['PI'])/0x2+0.5);

},'getFixedPRN':function(_0x5e59fb,_0x42d7f0){
var _0x504d2a=0x64*_0x5e59fb+_0x42d7f0+0x6d2b79f5,_0x504d2a=Math['imul'](_0x504d2a^_0x504d2a>>>0xf,_0x504d2a|0x1),_0x504d2a=_0x504d2a^_0x504d2a+Math['imul'](_0x504d2a^_0x504d2a>>>0x7,_0x504d2a|0x3d);
return((_0x504d2a^_0x504d2a>>>0xe)>>>0x0)/0x100000000;

},'getLevelData':function(_0x4e1143){
if(_0x4e1143<=this['levelData']['length']&&0x0<_0x4e1143){
_0x4e1143=this['levelData'][_0x4e1143-0x1];
for(var _0x522112={
'segments':[],'endLineSegment':null,'endLineDistance':null,'trackLength':0x0
},_0x209665=0x0;
_0x209665<_0x4e1143['segments']['length'];
_0x209665++)_0x522112['segments']['push']({
'index':_0x209665,'p1':{
'world':{
'y':_0x4e1143['segments'][_0x209665]['p1']['world']['y'],'z':_0x4e1143['segments'][_0x209665]['p1']['world']['z']
},'camera':{

},'screen':{

}
},'p2':{
'world':{
'y':_0x4e1143['segments'][_0x209665]['p2']['world']['y'],'z':_0x4e1143['segments'][_0x209665]['p2']['world']['z']
},'camera':{

},'screen':{

}
},'sprites':[],'cars':[],'smokes':[],'speedups':[],'collectibles':[],'curve':_0x4e1143['segments'][_0x209665]['curve'],'segmentRotation':_0x4e1143['segments'][_0x209665]['segmentRotation'],'groundSliceCount':_0x4e1143['segments'][_0x209665]['groundSliceCount'],'speedUpData':{
'enabled':!0x1,'sliceCount':0x0,'offset':0x0
}
});
return _0x522112['endLineSegment']=_0x522112['segments'][_0x522112['segments']['length']-0x1],_0x522112['endLineDistance']=_0x4e1143['endLineDistance'],_0x522112['trackLength']=_0x4e1143['trackLength'],_0x522112;

}return null;

},'resetSegments':function(_0x3dfe2d){
for(var _0x3fe9e2=0x0;
_0x3fe9e2<_0x3dfe2d['length'];
_0x3fe9e2++)_0x3dfe2d[_0x3fe9e2]['sprites']=[],_0x3dfe2d[_0x3fe9e2]['cars']=[],_0x3dfe2d[_0x3fe9e2]['smokes']=[],_0x3dfe2d[_0x3fe9e2]['speedups']=[],_0x3dfe2d[_0x3fe9e2]['collectibles']=[];

},'copyLevel':function(_0x18cf29,_0x3d4ba1){
for(var _0x3e0f11={
'segments':[],'endLineSegment':null,'endLineDistance':null,'trackLength':0x0
},_0x365965=0x0;
_0x365965<_0x18cf29['segments']['length'];
_0x365965++)_0x3e0f11['segments']['push']({
'index':_0x3d4ba1['index']+0x1+_0x365965,'p1':{
'world':{
'y':_0x3d4ba1['p2']['world']['y']+_0x18cf29['segments'][_0x365965]['p1']['world']['y'],'z':_0x3d4ba1['p2']['world']['z']+_0x365965*this['segmentLength']
},'camera':{

},'screen':{

}
},'p2':{
'world':{
'y':_0x3d4ba1['p2']['world']['y']+_0x18cf29['segments'][_0x365965]['p2']['world']['y'],'z':_0x3d4ba1['p2']['world']['z']+(_0x365965+0x1)*this['segmentLength']
},'camera':{

},'screen':{

}
},'sprites':[],'cars':[],'smokes':[],'speedups':[],'collectibles':[],'curve':_0x18cf29['segments'][_0x365965]['curve']+_0x3d4ba1['curve'],'segmentRotation':_0x18cf29['segments'][_0x365965]['segmentRotation']+_0x3d4ba1['segmentRotation'],'groundSliceCount':_0x18cf29['segments'][_0x365965]['groundSliceCount'],'speedUpData':{
'enabled':!0x1,'sliceCount':0x0,'offset':0x0
}
});
return _0x3e0f11['endLineSegment']=_0x3e0f11['segments'][_0x3e0f11['segments']['length']-0x1],_0x3e0f11['endLineDistance']=_0x18cf29['endLineDistance'],_0x3e0f11['trackLength']=_0x18cf29['trackLength'],_0x3e0f11;

},'getNextLevel':function(_0x18e05f,_0x54c44c){
return this['copyLevel'](this['levelData'][_0x18e05f-0x1],_0x54c44c);

},'initSpeedUpPlatform':function(_0x2daa79,_0x34b08e){
for(var _0x44d9b6=_0x34b08e;
_0x44d9b6<_0x2daa79['length'];
_0x44d9b6++)_0x44d9b6<this['speedUpStartingSegmentSpawnPos']||0x0==(_0x44d9b6-this['speedUpStartingSegmentSpawnPos'])%this['speedUpSegmentSpawnDistance']&&this['addSpeedUp2'](_0x44d9b6,-0.5+Math['random'](),_0x2daa79);

},'getFuelSpawnPoints':function(_0x367020,_0x2eb73d){
return this['getSpawnPoints'](_0x367020,_0x2eb73d,this['fuelStartingSegmentPos'],this['fuelSegmentSpawnDistance']);

},'getSpawnPoints':function(_0x476c31,_0xfeaefd,_0x16831d,_0x31bea9){
for(var _0x154209=[];
_0xfeaefd<_0x476c31;
_0xfeaefd++)0x0==(_0xfeaefd-_0x16831d)%_0x31bea9&&0x0<=_0xfeaefd-_0x16831d&&_0x154209['push'](_0xfeaefd);
return _0x154209;

}
});

}),ig['baked']=!0x0,ig['module']('game.utilities.name-and-avatar')['defines'](function(){
NameAndAvatar=ig['Class']['extend']({
'BOT_NAMES':'Adam\x20amanda19\x20ashley91\x20Astroboy\x20Ava\x20Bender\x20Brian\x20bubbles\x20C-3PO\x20caroline\x20cody95\x20DaviD\x20DIANE\x20Dracoola\x20EDI\x20eric108\x20EVE\x20F3LIX\x20GLaDOS\x20HAL-9000\x20james07\x20jeanxo\x20Jessica\x20Johnny5\x20JoycE\x20julie404\x20KAT13\x20KEVIN\x20Kira\x20KITT\x20lisa\x20michael\x20nic0le\x20nich0las\x20REbEcCa\x20rose\x20RuSSeLL\x20scott\x20SHODAN\x20Siri\x20steven\x20Teddy\x20Tedomi\x20THOR\x20tinacook\x20WALL-E\x20Zorro\x20Abe\x20Abraham\x20Abigail\x20Alex\x20Alexander\x20Adelaide\x20Arch\x20Archie\x20Allie\x20Alice\x20Augustus\x20Barbara\x20Bart\x20Bartholomew\x20Becky\x20Cager\x20Bella\x20Isabella\x20Chan\x20Elizabeth\x20Con\x20Cornelius\x20Beth\x20Cuddy\x20Betty\x20Cyrus\x20Richard\x20Derrick\x20Barney\x20Sabrina\x20Robert\x20Carrie\x20Dyer\x20Cassie\x20Cassandra\x20Cindy\x20Cynthia\x20Luciana\x20Fanny\x20Nathaniel\x20Clara\x20Clarinda\x20Fate\x20Cleophas\x20Fred\x20Frederick\x20Connie\x20Constance\x20Eugene\x20Crece\x20Gus\x20August\x20Harold\x20Henry\x20Philadelphia\x20Hamilton\x20Damaris\x20Hank\x20Dolly\x20Dorothy\x20Harry\x20Theodosia\x20Edie\x20Isaac\x20Ellen\x20Eleanor\x20Jack\x20Jackson\x20John\x20Jacob\x20Marietta\x20Jeremy\x20Jerry\x20Gerald\x20Jude\x20Frankie\x20Frances\x20Flora\x20Hezekiah\x20Kit\x20Christopher\x20Larry\x20Lawrence\x20Virginia\x20Malcolm\x20Nate\x20Edwin\x20Edward\x20Harriet\x20Newton\x20Ollie\x20Oliver\x20Hermione\x20Patrick\x20Aquilla\x20Quill\x20Jenny\x20Jane\x20Janet\x20Rias\x20Zachariah\x20Judy\x20Sandy\x20Julie\x20Julia\x20Kate\x20Kathleen\x20Tad\x20Christina\x20Ming\x20Kitty\x20Azariah\x20Ismael\x20Virgil\x20Theo\x20William\x20Angeline\x20Wiley\x20Olive\x20Charlotte\x20Lollie\x20Amanda\x20Mary\x20Margaret\x20Martha\x20Amelia\x20Jemima\x20Mini\x20Anna\x20Agnes\x20Helen\x20Nancy\x20Joan\x20Phil\x20Rana\x20Ratna\x20Monica\x20Irene\x20Cecily\x20Susan\x20Susannah\x20Natalie\x20Zaha\x20Song\x20Dijk\x20Dipsi\x20Lala\x20Karim\x20Paul\x20Whyne\x20Riawan\x20Ridwan\x20Kamil'['split']('\x20'),'NO_AVAILABLE_NAME':'NO\x20AVAILABLE\x20NAME','init':function(){
this['resetAvailableNames']();

},'resetAvailableNames':function(){
this['availableNameIndex']=[];
for(var _0xce1e44=0x0;
_0xce1e44<this['BOT_NAMES']['length'];
_0xce1e44++)this['availableNameIndex']['push'](_0xce1e44);

},'getRandomName':function(){
return this['BOT_NAMES'][Math['floor'](Math['random']()*this['BOT_NAMES']['length'])];

},'getNonRepeatingRandomName':function(){
if(0x0<this['availableNameIndex']['length']){
randomIndex=Math['floor'](Math['random']()*this['availableNameIndex']['length']);
var _0x3dada2=this['BOT_NAMES'][this['availableNameIndex'][randomIndex]];
return this['availableNameIndex']['splice'](randomIndex,0x1),_0x3dada2;

}return this['NO_AVAILABLE_NAME'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x2a0920,_0x2f9eac,_0x53b046){
this['parent'](_0x2a0920,_0x2f9eac,_0x53b046),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x2419cc,_0x3fe4fc,_0x5ed7a1,_0x1cf93e,_0x1c61c3){
return _0x2419cc={
'x':_0x3fe4fc,'y':_0x5ed7a1,'width':_0x1cf93e,'height':_0x1c61c3,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x2419cc
},this['objects']['push'](_0x2419cc),_0x2419cc;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x42880c=ig['system']['tick'];
_0x42880c>0x1/0x3c&&(_0x42880c=0x1/0x3c),this['updateLocalTween'](_0x42880c),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x47875d){

}
},'addLocalDelayedCall':function(_0x4c5481,_0x50a5c9){
this['addLocalTweenTo'](null,{

},_0x4c5481,this['easeNone'],0x0,_0x50a5c9);

},'addLocalTweenTo':function(_0x5b929b,_0x556589,_0x5f5610,_0x51c159,_0x113667,_0x31d5a8){
'undefined'==typeof _0x113667&&(_0x113667=0x0),'undefined'==typeof _0x51c159&&(_0x51c159=this['easeNone']),'undefined'==typeof _0x31d5a8&&(_0x31d5a8=null),_0x5f5610={
'obj':_0x5b929b,'endProperties':_0x556589,'duration':_0x5f5610,'easing':_0x51c159,'delay':_0x113667,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x31d5a8
};
for(var _0x132696 in _0x556589)Object['hasOwnProperty']['call'](_0x556589,_0x132696)&&(_0x5f5610['startProperties'][_0x132696]=_0x5b929b[_0x132696],_0x5f5610['deltaProperties'][_0x132696]=_0x556589[_0x132696]-_0x5b929b[_0x132696]);
this['localTweens']['push'](_0x5f5610);

},'updateLocalTween':function(_0xbb98a9){
for(var _0x3c174a=0x0;
_0x3c174a<this['localTweens']['length'];
_0x3c174a++){
var _0x2e4d14=this['localTweens'][_0x3c174a];
if(0x0<_0x2e4d14['delay'])_0x2e4d14['delay']-=_0xbb98a9;
else{
_0x2e4d14['elapsed']+=_0xbb98a9;
for(var _0x3d5a43 in _0x2e4d14['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x2e4d14['deltaProperties'],_0x3d5a43)){
var _0xe732d5=_0x2e4d14['deltaProperties'][_0x3d5a43],_0x1e8596=_0x2e4d14['startProperties'][_0x3d5a43],_0xbed3bf=_0x2e4d14['easing'],_0x5b5a2e=_0x2e4d14['elapsed']/_0x2e4d14['duration'];
0x1<_0x5b5a2e&&(_0x5b5a2e=0x1),_0x5b5a2e=_0xbed3bf(_0x5b5a2e),_0x2e4d14['obj'][_0x3d5a43]=_0x1e8596+_0xe732d5*_0x5b5a2e;

}if(_0x2e4d14['elapsed']>=_0x2e4d14['duration']&&(this['localTweens']['splice'](_0x3c174a,0x1),_0x3c174a--,_0x2e4d14['onComplete']))_0x2e4d14['onComplete']();

}
}
},'quadOut':function(_0x4950d1){
return-_0x4950d1*(_0x4950d1-0x2);

},'quartOut':function(_0x5535b2){
return-(--_0x5535b2*_0x5535b2*_0x5535b2*_0x5535b2-0x1);

},'backOut':function(_0x25dcd3){
return(_0x25dcd3-=0x1)*_0x25dcd3*(2.70158*_0x25dcd3+1.70158)+0x1;

},'easeNone':function(_0x164ebd){
return _0x164ebd;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x166d55=ig['system']['context'];
_0x166d55['fillStyle']='#ffffff',_0x166d55['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x166d55=0x0;
_0x166d55<this['objects']['length'];
_0x166d55++){
var _0x4d79d5=this['objects'][_0x166d55];
0x1<_0x4d79d5['alpha']&&(_0x4d79d5['alpha']=0x1);
if(0x0!=_0x4d79d5['scaleX']&&0x0!=_0x4d79d5['scaleY']&&0x0<_0x4d79d5['alpha'])this[_0x4d79d5['drawFunctionName']](_0x4d79d5);

}
}
},'drawLogoShield':function(_0xf6e36e){
this['logoCanvas']||(this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=0x2*Math['max'](ig['system']['width'],ig['system']['height']),this['logoCanvas']['height']=0x2*Math['max'](ig['system']['width'],ig['system']['height']));
var _0x816f84=this['logoCanvas']['getContext']('2d'),_0x4d359b=_0xf6e36e['width']*_0xf6e36e['scaleX'],_0x1ff720=_0xf6e36e['height']*_0xf6e36e['scaleY'],_0x32e5ea=0x0,_0x5b60f5=0x0;
_0x816f84['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x816f84['save'](),_0x816f84['fillStyle']='#e35026',_0x816f84['beginPath'](),_0x816f84['moveTo'](_0x32e5ea+0.06*_0x4d359b,_0x5b60f5),_0x816f84['lineTo'](_0x32e5ea+0.94*_0x4d359b,_0x5b60f5),_0x816f84['lineTo'](_0x32e5ea+0.86*_0x4d359b,_0x5b60f5+0.89*_0x1ff720),_0x816f84['lineTo'](_0x32e5ea+0.5*_0x4d359b,_0x5b60f5+_0x1ff720),_0x816f84['lineTo'](_0x32e5ea+0.14*_0x4d359b,_0x5b60f5+0.89*_0x1ff720),_0x816f84['closePath'](),_0x816f84['fill'](),_0x816f84['fillStyle']='#ee652b',_0x816f84['beginPath'](),_0x816f84['moveTo'](_0x32e5ea+0.5*_0x4d359b,_0x5b60f5+0.07*_0x1ff720),_0x816f84['lineTo'](_0x32e5ea+0.86*_0x4d359b,_0x5b60f5+0.07*_0x1ff720),_0x816f84['lineTo'](_0x32e5ea+0.79*_0x4d359b,_0x5b60f5+0.84*_0x1ff720),_0x816f84['lineTo'](_0x32e5ea+0.5*_0x4d359b,_0x5b60f5+0.92*_0x1ff720),_0x816f84['closePath'](),_0x816f84['fill'](),_0x816f84['restore'](),_0x32e5ea=ig['system']['width']/0x2+_0xf6e36e['x']-_0x4d359b/0x2,_0x5b60f5=ig['system']['height']/0x2+_0xf6e36e['y']-_0x1ff720/0x2,_0x816f84=ig['system']['context'],_0x816f84['globalAlpha']=_0xf6e36e['alpha'],_0x816f84['drawImage'](this['logoCanvas'],0x0,0x0,_0x4d359b,_0x1ff720,_0x32e5ea,_0x5b60f5,_0x4d359b,_0x1ff720),_0x816f84['globalAlpha']=0x1;

},'drawLetterM':function(_0x4b51b3){
var _0x43860d=ig['system']['context'],_0x272b48=_0x4b51b3['width']*_0x4b51b3['scaleX'],_0x23b1b1=_0x4b51b3['height']*_0x4b51b3['scaleY'],_0x33ce19=ig['system']['width']/0x2+_0x4b51b3['x']-_0x272b48/0x2,_0x49e814=ig['system']['height']/0x2+_0x4b51b3['y']-_0x23b1b1/0x2;
_0x43860d['save'](),_0x43860d['globalAlpha']=_0x4b51b3['alpha'],_0x43860d['fillStyle']='#ffffff',_0x43860d['beginPath'](),_0x43860d['moveTo'](_0x33ce19+0.25*_0x272b48,_0x49e814+0.2*_0x23b1b1),_0x43860d['lineTo'](_0x33ce19+0.4*_0x272b48,_0x49e814+0.2*_0x23b1b1),_0x43860d['lineTo'](_0x33ce19+0.5*_0x272b48,_0x49e814+0.37*_0x23b1b1),_0x43860d['lineTo'](_0x33ce19+0.6*_0x272b48,_0x49e814+0.2*_0x23b1b1),_0x43860d['lineTo'](_0x33ce19+0.75*_0x272b48,_0x49e814+0.2*_0x23b1b1),_0x43860d['lineTo'](_0x33ce19+0.75*_0x272b48,_0x49e814+0.7*_0x23b1b1),_0x43860d['lineTo'](_0x33ce19+0.6*_0x272b48,_0x49e814+0.7*_0x23b1b1),_0x43860d['lineTo'](_0x33ce19+0.6*_0x272b48,_0x49e814+0.45*_0x23b1b1),_0x43860d['lineTo'](_0x33ce19+0.5*_0x272b48,_0x49e814+0.63*_0x23b1b1),_0x43860d['lineTo'](_0x33ce19+0.4*_0x272b48,_0x49e814+0.45*_0x23b1b1),_0x43860d['lineTo'](_0x33ce19+0.4*_0x272b48,_0x49e814+0.7*_0x23b1b1),_0x43860d['lineTo'](_0x33ce19+0.25*_0x272b48,_0x49e814+0.7*_0x23b1b1),_0x43860d['closePath'](),_0x43860d['fill'](),_0x43860d['globalAlpha']=0x1,_0x43860d['restore']();

},'drawText':function(_0x897d9e){
if(ig['splashLogoFontLoaded']){
var _0x30e44f=ig['system']['context'],_0x34d4ab=_0x897d9e['height']*_0x897d9e['scaleY'],_0xeb4882=ig['system']['width']/0x2+_0x897d9e['x'],_0x396713=ig['system']['height']/0x2+_0x897d9e['y'];
_0x30e44f['save'](),_0x30e44f['globalAlpha']=_0x897d9e['alpha'],_0x897d9e=Math['round'](0x73/0x98*_0x34d4ab);
var _0x5ee6c7=Math['round'](0x3e/0x98*_0x34d4ab);
_0x30e44f['textAlign']='left',_0x30e44f['fillStyle']='#316198',_0x30e44f['font']=_0x897d9e+'px\x20logofont',_0x30e44f_0x30e44f['font']=_0x5ee6c7+'px\x20logofont',_0x30e44f['fillText']('HTML5\x20gaming\x20solutions',_0xeb4882-0.02*_0x5ee6c7,_0x396713+_0x34d4ab-0.1*_0x5ee6c7),_0x30e44f['globalAlpha']=0x1,_0x30e44f['restore']();

}
},'drawCover':function(_0x1cde66){
var _0x4e79ab=ig['system']['context'],_0x650245=ig['system']['width']/0x2+_0x1cde66['x'];
_0x4e79ab['save'](),_0x4e79ab['globalAlpha']=_0x1cde66['alpha'],_0x4e79ab['fillStyle']='#ffffff',_0x4e79ab['fillRect'](_0x650245-ig['system']['width'],0x0,ig['system']['width'],ig['system']['height']),_0x4e79ab['globalAlpha']=0x1,_0x4e79ab['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x3cc3c5=function(_0x19701c,_0x27fd95){
document['addEventListener']?_0x19701c['addEventListener']('scroll',_0x27fd95,!0x1):_0x19701c['attachEvent']('scroll',_0x27fd95);

},_0x2983a8=function(_0x53b815){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x53b815)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x2c27ad=function(_0x4befce,_0x3d28a7){
_0x4befce['a']['style']['cssText']='max-width:none;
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
font:'+_0x3d28a7+';
';

},_0x226045=function(_0x25a3cf){
var _0x5e1ac1=_0x25a3cf['a']['offsetWidth'],_0x525f31=_0x5e1ac1+0x64;
return _0x25a3cf['f']['style']['width']=_0x525f31+'px',_0x25a3cf['c']['scrollLeft']=_0x525f31,_0x25a3cf['b']['scrollLeft']=_0x25a3cf['b']['scrollWidth']+0x64,_0x25a3cf['g']!==_0x5e1ac1?(_0x25a3cf['g']=_0x5e1ac1,!0x0):!0x1;

},_0x344e81=function(_0x2c84cc,_0x1ba4f0){
function _0x233200(){
var _0x2acb2d=_0x58ea51;
_0x226045(_0x2acb2d)&&_0x2acb2d['a']['parentNode']&&_0x1ba4f0(_0x2acb2d['g']);

}var _0x58ea51=_0x2c84cc;
_0x3cc3c5(_0x2c84cc['b'],_0x233200),_0x3cc3c5(_0x2c84cc['c'],_0x233200),_0x226045(_0x2c84cc);

},_0x25b660=function(_0x5f3099,_0x5e24eb){
var _0x103284=_0x5e24eb||{

};
this['family']=_0x5f3099,this['style']=_0x103284['style']||'normal',this['weight']=_0x103284['weight']||'normal',this['stretch']=_0x103284['stretch']||'normal';

},_0x4df36d=function(){
return null===_0x4e4d2e&&(_0x4e4d2e=!!document['fonts']),_0x4e4d2e;

},_0x19f772=function(){
if(null===_0x471397){
var _0x4e88e5=document['createElement']('div');
try{
_0x4e88e5['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x252767){

}_0x471397=''!==_0x4e88e5['style']['font'];

}return _0x471397;

},_0x13e254=function(_0x3493ce,_0xcc8f5f){
return[_0x3493ce['style'],_0x3493ce['weight'],_0x19f772()?_0x3493ce['stretch']:'','100px',_0xcc8f5f]['join']('\x20');

},_0x382b71=null,_0x1d5034=null,_0x471397=null,_0x4e4d2e=null;
_0x25b660['prototype']['load']=function(_0x182e71,_0xa23604){
var _0x4a8cf6=this,_0x4758c0=_0x182e71||'BESbswy',_0x1b750b=0x0,_0x396988=_0xa23604||0xbb8,_0x34f3c1=new Date()['getTime']();
return new Promise(function(_0x43963c,_0x285b69){
var _0x4f06af;
if(_0x4f06af=_0x4df36d())null===_0x1d5034&&(_0x4df36d()&&/Apple/['test'](window['navigator']['vendor'])?(_0x4f06af=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x1d5034=!!_0x4f06af&&0x25b>parseInt(_0x4f06af[0x1],0xa)):_0x1d5034=!0x1),_0x4f06af=!_0x1d5034;
if(_0x4f06af){
_0x4f06af=new Promise(function(_0x1686c8,_0xf835b7){
function _0x258fd9(){
new Date()['getTime']()-_0x34f3c1>=_0x396988?_0xf835b7(Error(''+_0x396988+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x13e254(_0x4a8cf6,'\x22'+_0x4a8cf6['family']+'\x22'),_0x4758c0)['then'](function(_0x105683){
0x1<=_0x105683['length']?_0x1686c8():setTimeout(_0x258fd9,0x19);

},_0xf835b7);

}_0x258fd9();

});
var _0x4dd893=new Promise(function(_0x59eaef,_0x44cff9){
_0x1b750b=setTimeout(function(){
_0x44cff9(Error(''+_0x396988+'ms\x20timeout\x20exceeded'));

},_0x396988);

});
Promise['race']([_0x4dd893,_0x4f06af])['then'](function(){
clearTimeout(_0x1b750b),_0x43963c(_0x4a8cf6);

},_0x285b69);

}else{
var _0x4e94e4=function(){
function _0x427022(){
var _0x3ac138;
if(_0x3ac138=-0x1!=_0x2b588a&&-0x1!=_0x2bcf8e||-0x1!=_0x2b588a&&-0x1!=_0x1a00e8||-0x1!=_0x2bcf8e&&-0x1!=_0x1a00e8)(_0x3ac138=_0x2b588a!=_0x2bcf8e&&_0x2b588a!=_0x1a00e8&&_0x2bcf8e!=_0x1a00e8)||(null===_0x382b71&&(_0x3ac138=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x382b71=!!_0x3ac138&&(0x218>parseInt(_0x3ac138[0x1],0xa)||0x218===parseInt(_0x3ac138[0x1],0xa)&&0xb>=parseInt(_0x3ac138[0x2],0xa))),_0x3ac138=_0x382b71&&(_0x2b588a==_0x30ea0b&&_0x2bcf8e==_0x30ea0b&&_0x1a00e8==_0x30ea0b||_0x2b588a==_0x402867&&_0x2bcf8e==_0x402867&&_0x1a00e8==_0x402867||_0x2b588a==_0x10bc94&&_0x2bcf8e==_0x10bc94&&_0x1a00e8==_0x10bc94)),_0x3ac138=!_0x3ac138;
_0x3ac138&&(_0x1bb535['parentNode']&&_0x1bb535['parentNode']['removeChild'](_0x1bb535),clearTimeout(_0x1b750b),_0x43963c(_0x4a8cf6));

}function _0xb6791f(){
if(new Date()['getTime']()-_0x34f3c1>=_0x396988)_0x1bb535['parentNode']&&_0x1bb535['parentNode']['removeChild'](_0x1bb535),_0x285b69(Error(''+_0x396988+'ms\x20timeout\x20exceeded'));
else{
var _0xc95b19=document['hidden'];
if(!0x0===_0xc95b19||void 0x0===_0xc95b19)_0x2b588a=_0x4e3f23['a']['offsetWidth'],_0x2bcf8e=_0x21086f['a']['offsetWidth'],_0x1a00e8=_0x241504['a']['offsetWidth'],_0x427022();
_0x1b750b=setTimeout(_0xb6791f,0x32);

}
}var _0x4e3f23=new _0x2983a8(_0x4758c0),_0x21086f=new _0x2983a8(_0x4758c0),_0x241504=new _0x2983a8(_0x4758c0),_0x2b588a=-0x1,_0x2bcf8e=-0x1,_0x1a00e8=-0x1,_0x30ea0b=-0x1,_0x402867=-0x1,_0x10bc94=-0x1,_0x1bb535=document['createElement']('div');
_0x1bb535['dir']='ltr',_0x2c27ad(_0x4e3f23,_0x13e254(_0x4a8cf6,'sans-serif')),_0x2c27ad(_0x21086f,_0x13e254(_0x4a8cf6,'serif')),_0x2c27ad(_0x241504,_0x13e254(_0x4a8cf6,'monospace')),_0x1bb535['appendChild'](_0x4e3f23['a']),_0x1bb535['appendChild'](_0x21086f['a']),_0x1bb535['appendChild'](_0x241504['a']),document['body']['appendChild'](_0x1bb535),_0x30ea0b=_0x4e3f23['a']['offsetWidth'],_0x402867=_0x21086f['a']['offsetWidth'],_0x10bc94=_0x241504['a']['offsetWidth'],_0xb6791f(),_0x344e81(_0x4e3f23,function(_0x1c812e){
_0x2b588a=_0x1c812e,_0x427022();

}),_0x2c27ad(_0x4e3f23,_0x13e254(_0x4a8cf6,'\x22'+_0x4a8cf6['family']+'\x22,sans-serif')),_0x344e81(_0x21086f,function(_0x58602f){
_0x2bcf8e=_0x58602f,_0x427022();

}),_0x2c27ad(_0x21086f,_0x13e254(_0x4a8cf6,'\x22'+_0x4a8cf6['family']+'\x22,serif')),_0x344e81(_0x241504,function(_0x3bee61){
_0x1a00e8=_0x3bee61,_0x427022();

}),_0x2c27ad(_0x241504,_0x13e254(_0x4a8cf6,'\x22'+_0x4a8cf6['family']+'\x22,monospace'));

};
document['body']?_0x4e94e4():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x9e5e4d(){
document['removeEventListener']('DOMContentLoaded',_0x9e5e4d),_0x4e94e4();

}):document['attachEvent']('onreadystatechange',function _0x598e03(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x598e03),_0x4e94e4();

});

}
});

},'object'===typeof module?module['exports']=_0x25b660:(window['FontFaceObserver']=_0x25b660,window['FontFaceObserver']['prototype']['load']=_0x25b660['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x25b660=document['createElement']('style'),_0x25b660['type']='text/css',_0x25b660['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x25b660),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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
'init':function(_0x4c88cf,_0x5d0c90,_0x5d161b){
this['parent'](_0x4c88cf,_0x5d0c90,_0x5d161b),this['ctx']=ig['system']['context'],this['container']=ig['game']['images']['popup'],this['buttonResumeImage']=ig['game']['images']['buttonResume'],this['buttonOnImage']=ig['game']['images']['buttonBlank'],this['buttonOffImage']=ig['game']['images']['buttonOffBlank'],this['callback']=_0x5d161b['callback'],this['callbackOkay']=this['callbackOkay']['bind'](this),this['callbackBGM']=this['callbackBGM']['bind'](this),this['callbackSFX']=this['callbackSFX']['bind'](this),this['animateInCompleted']=this['animateInCompleted']['bind'](this),this['animateOutCompleted']=this['animateOutCompleted']['bind'](this),this['zIndex']=ig['game']['entitiesZIndex']['Popup']+0xa,this['size']={
'x':this['container']['width'],'y':this['container']['height']
},this['containerPos']={
'x':0.5*ig['system']['width']-0.5*this['size']['x'],'y':0.5*ig['system']['height']-0.5*this['size']['y']
},this['alpha']=0x0,this['killed']=!0x1,this['bgmText']=_STRINGS['Settings']['BGM'],this['sfxText']=_STRINGS['Settings']['SFX'],this['textFormat']={
'align':'center','fontSize':0x28,'font':'40px\x20roboto','fillStyle':'white','text':_STRINGS['Settings']['Header'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.5*this['size']['y']
},this['resize'](),this['buttonOkay']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonResumeImage'],'clickImage':null,'callback':this['callbackOkay'],'zIndex':this['zIndex']+0x2
}),this['buttonOkay']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonOkay']['size']['x'],this['buttonOkay']['pos']['y']=this['containerPos']['y']+0.84*this['size']['y']-0.5*this['buttonOkay']['size']['y'],this['buttonBGM']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':0x0!=ig['game']['load']('music')?this['buttonOnImage']:this['buttonOffImage'],'clickImage':null,'callback':this['callbackBGM'],'zIndex':this['zIndex']+0x3
}),this['buttonBGM']['addText']({
'text':this['bgmText'],'fontSize':0x1e,'font':'normal\x2030px\x20roboto','fillStyle':'black'
}),this['buttonBGM']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonBGM']['size']['x'],this['buttonBGM']['pos']['y']=this['containerPos']['y']+0.33*this['size']['y']-0.5*this['buttonBGM']['size']['y'],this['buttonSFX']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':0x0!=ig['game']['load']('sound')?this['buttonOnImage']:this['buttonOffImage'],'clickImage':null,'callback':this['callbackSFX'],'zIndex':this['zIndex']+0x3
}),this['buttonSFX']['addText']({
'text':this['sfxText'],'fontSize':0x1e,'font':'normal\x2030px\x20roboto','fillStyle':'black'
}),this['buttonSFX']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonBGM']['size']['x'],this['buttonSFX']['pos']['y']=this['containerPos']['y']+0.57*this['size']['y']-0.5*this['buttonBGM']['size']['y'],this['buttonOkay']['enable'](!0x1),this['buttonBGM']['enable'](!0x1),this['buttonSFX']['enable'](!0x1),this['updateBGMButtonText'](),this['updateSFXButtonText'](),ig['game']['sortEntitiesDeferred'](),this['animateIn']();

},'resize':function(){
this['gradient']=ig['system']['context']['createRadialGradient'](0.5*ig['system']['width'],0.5*ig['system']['height'],0.3*ig['system']['height'],0.5*ig['system']['width'],0.5*ig['system']['height'],ig['system']['height']),this['gradient']['addColorStop'](0x0,'rgba(0,\x200,\x200,\x200)'),this['gradient']['addColorStop'](0x1,'rgba(0,\x200,\x200,\x200.8)');

},'draw':function(){
this['killed']||(ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['fillStyle']=this['gradient'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['drawContainer'](ig['system']['context']),ig['system']['context']['globalAlpha']=0x1);

},'drawContainer':function(_0x475a89){
var _0x10da7e=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
_0x475a89['translate'](this['pos']['x']+this['containerPos']['x']+this['container']['width']/0x2,this['pos']['y']+this['containerPos']['y']+this['container']['height']/0x2),_0x475a89['scale'](_0x10da7e,_0x10da7e),this['container']['draw'](-this['container']['width']/0x2,-this['container']['height']/0x2),this['drawText'](_0x10da7e),_0x475a89['resetTransform']();

},'drawText':function(){
ig['system']['context']['save'](),ig['system']['context']['textAlign']=this['textFormat']['align'],ig['system']['context']['textBaseline']='middle',ig['system']['context']['font']=this['textFormat']['font'],ig['system']['context']['fillStyle']=this['textFormat']['fillStyle'],ig['system']['context']['lineWidth']=0x0,ig['system']['context']['fillText'](this['textFormat']['text'],0x0,0.42*-this['container']['height']),ig['system']['context']['restore']();

},'update':function(){
this['parent'](),this['containerPos']={
'x':0.5*ig['system']['width']-0.5*this['size']['x'],'y':0.5*ig['system']['height']-0.5*this['size']['y']
},this['textFormat']['x']=this['containerPos']['x']+0.5*this['size']['x'],this['textFormat']['y']=this['containerPos']['y']+0.16*this['size']['y'],this['killed']||(this['updateButton'](),this['buttonOkay']['offsetY']=this['pos']['y'],this['buttonBGM']['offsetY']=this['pos']['y'],this['buttonSFX']['offsetY']=this['pos']['y'],this['buttonOkay']['alpha']=this['alpha'],this['buttonBGM']['alpha']=this['alpha'],this['buttonSFX']['alpha']=this['alpha']);

},'updateButton':function(){
var _0x91e99a=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
this['buttonOkay']['updateButtonScaling'](_0x91e99a,_0x91e99a),this['buttonBGM']['updateButtonScaling'](_0x91e99a,_0x91e99a),this['buttonSFX']['updateButtonScaling'](_0x91e99a,_0x91e99a);
var _0x4fd880=ig['system']['height']/0x2;
this['buttonOkay']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonOkay']['size']['x'],this['buttonOkay']['pos']['y']=_0x4fd880+0x96*_0x91e99a,this['buttonBGM']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonBGM']['size']['x'],this['buttonBGM']['pos']['y']=_0x4fd880-0x5a*_0x91e99a,this['buttonSFX']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonBGM']['size']['x'],this['buttonSFX']['pos']['y']=this['buttonBGM']['pos']['y']+0x6e*_0x91e99a;

},'callbackOkay':function(){
this['disableButtons'](),this['animateOut']();

},'callbackBGM':function(){
this['updateBGM']();

},'callbackSFX':function(){
this['updateSFX']();

},'updateBGM':function(){
var _0x53f7c9;
_0x53f7c9=0x0!=ig['game']['load']('music')?0x0:0.8,ig['game']['save']('music',_0x53f7c9),ig['soundHandler']['bgmPlayer']['volume'](_0x53f7c9),this['updateBGMButtonText']();

},'updateSFX':function(){
var _0xb3d9cb;
_0xb3d9cb=0x0!=ig['game']['load']('sound')?0x0:0.8,ig['game']['save']('sound',_0xb3d9cb),ig['soundHandler']['sfxPlayer']['volume'](_0xb3d9cb),this['updateSFXButtonText']();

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
'init':function(_0x327eca,_0x257842,_0xc42dda){
this['parent'](_0x327eca,_0x257842,_0xc42dda),this['titleLogo']=ig['game']['images']['titleLogo'],this['titleBackground']=ig['game']['images']['titleBackground'],this['titleLoading']=ig['game']['images']['titleLoading'],this['loadingBar']=ig['game']['images']['loadingBar'],this['buttonIdleImage']=ig['game']['images']['buttonBlank296x105'],this['buttonExpand']=ig['game']['images']['buttonExpand'],this['buttonShrink']=ig['game']['images']['buttonShrink'],this['buttonSettingsImage']=ig['game']['images']['buttonSettings'],this['buttonMoreGamesImage']=ig['game']['images']['buttonMoreGames'],this['zIndex']=ig['game']['entitiesZIndex']['Controller'],this['continueAnimatIn1']=this['continueAnimatIn1']['bind'](this),this['continueAnimatIn2']=this['continueAnimatIn2']['bind'](this),this['callbackPlay']=this['callbackPlay']['bind'](this),this['callbackSettings']=this['callbackSettings']['bind'](this),this['continueAnimatOut1']=this['continueAnimatOut1']['bind'](this),this['continueAnimatOut2']=this['continueAnimatOut2']['bind'](this),this['continueAnimatOut3']=this['continueAnimatOut3']['bind'](this),this['callbackRemoveSettings']=this['callbackRemoveSettings']['bind'](this),this['titleLogoPos']={
'x':0.34*ig['system']['width'],'y':0.24*ig['system']['height']-0.5*this['titleLogo']['height']
},this['titleLogoAlpha']=0x0,this['loadingBarAlpha']=0x1,this['trackRotation']=-0xa,this['gridAlpha']=0x0,this['buttonPlay']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonIdleImage'],'clickImage':null,'callback':this['callbackPlay'],'zIndex':this['zIndex']+0x3
}),this['buttonPlay']['pos']['x']=0.34*ig['system']['width']-0.5*this['buttonPlay']['size']['x'],this['buttonPlay']['pos']['y']=0.5*ig['system']['height']-0.5*this['buttonPlay']['size']['y'],this['buttonPlay']['alpha']=0x0,this['buttonPlay']['offsetY']=0x64,this['buttonPlay']['addText']({
'text':_STRINGS['Title']['Play']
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
var _0x40b622=0.34*ig['system']['width']-0.5*this['buttonPlay']['size']['x'];
1.7<ig['responsive']['scaleY']&&(this['titleLogoPos']['x']=ig['system']['width']/0x2,this['titleLogoPos']['y']=0.25*ig['system']['height']-0.5*this['titleLogo']['height'],_0x40b622=0.5*ig['system']['width']-0.5*this['buttonPlay']['size']['x']);
var _0x5cdd96=0x3<ig['responsive']['scaleY']?0x3:ig['responsive']['scaleY']-0.2;
this['buttonPlay']['updateButtonScaling'](_0x5cdd96,_0x5cdd96),this['buttonPlay']['pos']['x']=_0x40b622,this['buttonPlay']['pos']['y']=0.5*ig['system']['height'],_0x5cdd96=0x2<ig['responsive']['scaleY']?1.7:ig['responsive']['scaleY']-0.3,this['buttonSettings']['updateButtonScaling'](_0x5cdd96,_0x5cdd96),this['buttonSettings']['pos']['x']=ig['system']['width']-(this['buttonSettings']['size']['x']+0xa),this['buttonFullscreen']['updateButtonScaling'](_0x5cdd96,_0x5cdd96),!0x0==_SETTINGS['MoreGames']['Enabled']&&(this['buttonMoreGames']['updateButtonScaling'](_0x5cdd96,_0x5cdd96),this['buttonMoreGames']['pos']['y']=this['buttonFullscreen']['pos']['y']+this['buttonFullscreen']['size']['y']+0xa,this['buttonMoreGames']['clickableLayer']['updateElement']());

},'draw':function(){
this['parent'](),this['drawBackground'](ig['system']['context']),ig['system']['context']['globalAlpha']=0x1-this['titleLogoAlpha'],0x0<this['loadingBarAlpha']&&(ig['system']['context']['globalAlpha']=this['loadingBarAlpha'],ig['system']['context']['globalAlpha']=0x1),ig['system']['context']['globalAlpha']=this['titleLogoAlpha'],this['drawTitle'](ig['system']['context']),ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['globalAlpha']=this['gridAlpha'],ig['system']['context']['fillStyle']=this['grd'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'isSettingShow':!0x1,'drawTitle':function(_0x284773){
if(!0x0!=this['isSettingShow']){
_0x284773['save']();
var _0x40dcdb=1.5<ig['responsive']['scaleY']?0x1+ig['responsive']['scaleY']-1.7:0.8;
1.9<_0x40dcdb&&(_0x40dcdb=1.9),_0x284773['translate'](this['titleLogoPos']['x'],this['titleLogoPos']['y']),_0x284773['scale'](_0x40dcdb,_0x40dcdb),this['titleLogo']['draw'](-this['titleLogo']['width']/0x2,0x0),_0x284773['restore']();

}
},'drawBackground':function(_0x3a92f4){
_0x3a92f4['save']();
var _0x43b9ec=ig['system']['height']/this['titleBackground']['height'],_0x9a0870=this['titleBackground']['width']*_0x43b9ec;
h=this['titleBackground']['height']*_0x43b9ec,x=0.4*_0x9a0870>ig['system']['width']?ig['system']['width']/0x2-0x3ca*_0x43b9ec:ig['system']['width']-_0x9a0870,y=0x0,_0x9a0870<ig['system']['width']?(_0x43b9ec=ig['system']['width']/this['titleBackground']['width'],_0x9a0870=this['titleBackground']['width']*_0x43b9ec,h=this['titleBackground']['height']*_0x43b9ec,x=ig['system']['width']-_0x9a0870,y=ig['system']['height']<h/0x2?-h/0x2:ig['system']['height']-h):0.2*_0x9a0870>ig['system']['width']&&(x=ig['system']['width']/0x2-0x3d4*_0x43b9ec),_0x3a92f4['drawImage'](this['titleBackground']['data'],x,y,_0x9a0870,h),_0x3a92f4['restore']();

},'setButtonsVisible':function(_0x52de62){
this['buttonPlay']['isVisible']=_0x52de62,this['buttonSettings']['isVisible']=_0x52de62,_SETTINGS['MoreGames']['Enabled']&&(this['buttonMoreGames']['isVisible']=_0x52de62),_0x52de62?(this['buttonFullscreen']['show'](),_SETTINGS['MoreGames']['Enabled']&&this['buttonMoreGames']['show']()):(this['buttonFullscreen']['hide'](),_SETTINGS['MoreGames']['Enabled']&&this['buttonMoreGames']['hide']());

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

},'animateButtonIn':function(_0x27a796,_0x3e73e4){
this['animateButton'](_0x27a796,_0x3e73e4,0x1,0x0);

},'animateButtonOut':function(_0x1e3a60,_0x35e613){
this['animateButton'](_0x1e3a60,_0x35e613,0x0,0x64);

},'animateButton':function(_0x2af4bb,_0x427168,_0x67d2aa,_0xa55843){
ig['soundHandler']['sfxPlayer']['play']('buttonSwoosh'),_0x2af4bb['tween']({
'alpha':_0x67d2aa,'offsetY':_0xa55843
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':_0x427168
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
},'alpha':0x1,'ignorePause':!0x0,'init':function(_0x1ab87c,_0x1caaf0,_0x2a6492){
this['parent'](_0x1ab87c,_0x1caaf0,_0x2a6492),this['size']['x']=_0x2a6492['width'],this['size']['y']=_0x2a6492['height'],this['zIndex']=_0x2a6492['zIndex'],this['fillPercent']=_0x2a6492['percent'],this['callbackFillPercentUpdated']=_0x2a6492['callbackFillPercentUpdated'],this['layer']=ig['game']['currentLayer'],this['mainCircle']={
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
var _0x46362e=this['clickTime'];
this['clickTime']=ig['system']['clock']['delta'](),!(0.1>this['clickTime']-_0x46362e)&&this['enabled']&&ig['game']['currentLayer']==this['layer']&&(this['enableSlider']=this['isClicked']=!0x0,this['updateSliderPos']());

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
var _0x1d6aa8=ig['system']['context'];
_0x1d6aa8['save'](),_0x1d6aa8['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()),ig['system']['getDrawPos'](this['pos']['y']['round']())),ig['system']['context']['fillStyle']='#000000',ig['system']['context']['strokeStyle']=this['rect']['fill'],ig['system']['context']['lineWidth']=0x2,ig['system']['context']['beginPath'](),ig['system']['context']['arc'](this['leftCircle']['x'],this['leftCircle']['y'],this['leftCircle']['radius'],0.5*Math['PI'],1.5*Math['PI']),ig['system']['context']['rect'](this['rect']['x'],this['rect']['y'],this['rect']['width'],this['rect']['height']),ig['system']['context']['arc'](this['rightCircle']['x'],this['rightCircle']['y'],this['rightCircle']['radius'],1.5*Math['PI'],2.5*Math['PI']),ig['system']['context']['stroke'](),ig['system']['context']['fill'](),ig['system']['context']['fillStyle']=this['rect']['fill'],ig['system']['context']['beginPath'](),ig['system']['context']['arc'](this['leftCircle']['x'],this['leftCircle']['y'],this['leftCircle']['radius'],0.5*Math['PI'],1.5*Math['PI']),ig['system']['context']['rect'](this['rect']['x'],this['rect']['y'],this['rect']['width']*this['fillPercent'],this['rect']['height']),ig['system']['context']['fill'](),ig['system']['context']['beginPath'](),ig['system']['context']['fillStyle']=this['mainCircle']['fill'],ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['arc'](this['mainCircle']['x'],this['mainCircle']['y'],this['mainCircle']['radius'],0x0,0x2*Math['PI']),ig['system']['context']['stroke'](),ig['system']['context']['fill'](),_0x1d6aa8['restore']();

},'enable':function(_0x556a60){
if(!this['enabled']||!_0x556a60)this['enabled']=_0x556a60,this['isOver']=!0x1;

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
'init':function(_0x116041,_0x4f338d,_0x2ce274){
this['parent'](_0x116041,_0x4f338d,_0x2ce274),this['zIndex']=ig['game']['entitiesZIndex']['Debug']+0x1,this['text']=_0x2ce274['text'],this['minVal']=_0x2ce274['minVal'],this['maxVal']=_0x2ce274['maxVal'],this['currentVal']=_0x2ce274['initValue'],this['range']=this['maxVal']-this['minVal'],this['callbackUpdateDebugVal']=_0x2ce274['callbackUpdateDebugVal'],this['callbackFillPercentUpdated']=this['callbackFillPercentUpdated']['bind'](this),this['callbackUpdateSliderVal']=this['callbackUpdateSliderVal']['bind'](this),this['slider']=ig['game']['spawnEntity'](EntitySlider,this['pos']['x']+0x64,this['pos']['y'],{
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

},'callbackFillPercentUpdated':function(_0xb7f719){
this['currentVal']=Math['floor'](_0xb7f719*this['range'])+this['minVal'],this['textFormatVal']['text']='('+this['currentVal']+')';

},'callbackUpdateSliderVal':function(){
this['callbackUpdateDebugVal'](this['currentVal']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.debug-control')['requires']('impact.entity','game.entities.buttons.debug-slider')['defines'](function(){
EntityDebugControl=ig['Entity']['extend']({
'init':function(_0x32d596,_0xdf12cc,_0x1e08c5){
this['parent'](_0x32d596,_0xdf12cc,_0x1e08c5),this['zIndex']=ig['game']['entitiesZIndex']['Debug'],this['road']=_0x1e08c5['road'],this['callbackDebugUpdateRoadWidth']=_0x1e08c5['callbackDebugUpdateRoadWidth'],this['callbackDebugUpdateCameraHeight']=_0x1e08c5['callbackDebugUpdateCameraHeight'],this['callbackDebugUpdateDrawDistance']=_0x1e08c5['callbackDebugUpdateDrawDistance'],this['callbackDebugUpdateFieldOfView']=_0x1e08c5['callbackDebugUpdateFieldOfView'],this['callbackDebugUpdateFogDensity']=_0x1e08c5['callbackDebugUpdateFogDensity'],this['callbackUpdateSlider1Val']=this['callbackUpdateSlider1Val']['bind'](this),this['callbackUpdateSlider2Val']=this['callbackUpdateSlider2Val']['bind'](this),this['callbackUpdateSlider3Val']=this['callbackUpdateSlider3Val']['bind'](this),this['callbackUpdateSlider4Val']=this['callbackUpdateSlider4Val']['bind'](this),this['callbackUpdateSlider5Val']=this['callbackUpdateSlider5Val']['bind'](this),this['slider1']=ig['game']['spawnEntity'](EntityDebugSlider,0x0,0x1e,{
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

},'callbackUpdateSlider1Val':function(_0x3c62f7){
this['callbackDebugUpdateRoadWidth'](_0x3c62f7);

},'callbackUpdateSlider2Val':function(_0x16523e){
this['callbackDebugUpdateCameraHeight'](_0x16523e);

},'callbackUpdateSlider3Val':function(_0x3bbb2e){
this['callbackDebugUpdateDrawDistance'](_0x3bbb2e);

},'callbackUpdateSlider4Val':function(_0x1307c6){
this['callbackDebugUpdateFieldOfView'](_0x1307c6);

},'callbackUpdateSlider5Val':function(_0x43f2c7){
this['callbackDebugUpdateFogDensity'](_0x43f2c7);

}
});

}),ig['baked']=!0x0,ig['module']('game.util-math')['requires']('impact.entity')['defines'](function(){
ig['utilMath']={
'getPercentageInRange':function(_0x311b83,_0x4c74a0,_0x11971d){
return _0x4c74a0===_0x311b83?0x0:(_0x11971d-_0x311b83)/(_0x4c74a0-_0x311b83);

},'removeDuplicates':function(_0xa7a8e4){
return _0xa7a8e4=new Set(_0xa7a8e4),Array['from'](_0xa7a8e4);

},'simplifyRatio':function(_0x13a764,_0x3d8740){
function _0x61bf4a(_0x179e58,_0x36ec72){
return!_0x36ec72?_0x179e58:_0x61bf4a(_0x36ec72,_0x179e58%_0x36ec72);

}if(0x0===_0x3d8740)console['log']('Division\x20by\x20zero\x20is\x20not\x20allowed');
else{
var _0x13d46f=_0x61bf4a(_0x13a764,_0x3d8740);
return[_0x13a764/_0x13d46f,_0x3d8740/_0x13d46f];

}
},'getMidpoint':function(_0x5cfe58,_0x3036f7){
return{
'x':(_0x5cfe58['x']+_0x3036f7['x'])/0x2,'y':(_0x5cfe58['y']+_0x3036f7['y'])/0x2
};

},'containsPoint':function(_0x3b4921,_0x3896b5){
for(var _0x2b1a4f=0x0,_0x3cc7ec=0x0;
_0x3cc7ec<_0x3b4921['length'];
_0x3cc7ec++){
var _0x2fb464=_0x3cc7ec+0x1;
_0x2fb464==_0x3b4921['length']&&(_0x2fb464=0x0);
var _0x5935a6=_0x3b4921[_0x3cc7ec],_0x2fb464=_0x3b4921[_0x2fb464],_0x5935a6=(_0x3896b5['y']-_0x5935a6['y'])*(_0x2fb464['x']-_0x5935a6['x'])-(_0x3896b5['x']-_0x5935a6['x'])*(_0x2fb464['y']-_0x5935a6['y']);
if(0x0==_0x5935a6)break;
if(0x0===_0x3cc7ec)_0x2b1a4f=_0x5935a6;
else{
if(0x0>_0x2b1a4f*_0x5935a6)return!0x1;

}
}return!0x0;

},'lineIntersect':function(_0x156e81,_0x295507,_0x2c46d0,_0x4b26ee){
var _0x1706e6=(_0x4b26ee['y']-_0x2c46d0['y'])*(_0x295507['x']-_0x156e81['x'])-(_0x4b26ee['x']-_0x2c46d0['x'])*(_0x295507['y']-_0x156e81['y']);
if(0x0===_0x1706e6)return!0x1;
return _0x4b26ee=((_0x4b26ee['x']-_0x2c46d0['x'])*(_0x156e81['y']-_0x2c46d0['y'])-(_0x4b26ee['y']-_0x2c46d0['y'])*(_0x156e81['x']-_0x2c46d0['x']))/_0x1706e6,_0x2c46d0=((_0x295507['x']-_0x156e81['x'])*(_0x156e81['y']-_0x2c46d0['y'])-(_0x295507['y']-_0x156e81['y'])*(_0x156e81['x']-_0x2c46d0['x']))/_0x1706e6,0x0<=_0x4b26ee&&0x1>=_0x4b26ee&&0x0<=_0x2c46d0&&0x1>=_0x2c46d0?{
'x':_0x156e81['x']+_0x4b26ee*(_0x295507['x']-_0x156e81['x']),'y':_0x156e81['y']+_0x4b26ee*(_0x295507['y']-_0x156e81['y'])
}:!0x1;

},'moveTowards':function(_0x3c523d,_0x3b0a58,_0x5dad5e){
return Math['abs'](_0x3b0a58-_0x3c523d)<=_0x5dad5e?_0x3b0a58:_0x3c523d+Math['sign'](_0x3b0a58-_0x3c523d)*_0x5dad5e;

},'moveAngle':function(_0x47f591,_0x327690,_0x4a8367){
_0x47f591=(_0x47f591%0x168+0x168)%0x168,_0x327690=(_0x327690%0x168+0x168)%0x168;
var _0x5e9fc7=_0x327690-_0x47f591;
return 0xb4<_0x5e9fc7?_0x5e9fc7-=0x168:-0xb4>_0x5e9fc7&&(_0x5e9fc7+=0x168),Math['abs'](_0x5e9fc7)<=_0x4a8367?_0x327690:0x0<_0x5e9fc7?(_0x47f591+_0x4a8367)%0x168:(_0x47f591-_0x4a8367+0x168)%0x168;

},'rotateAround':function(_0x1acc8e,_0x1f1c67,_0x5393b1){
var _0x545640=_0x1f1c67*Math['PI']/0xb4;
return _0x1f1c67=_0x5393b1*Math['cos'](_0x545640)+_0x1acc8e['x'],_0x1acc8e=_0x5393b1*Math['sin'](_0x545640)+_0x1acc8e['y'],{
'x':_0x1f1c67,'y':_0x1acc8e
};

},'countEveryNth':function(_0x3ecb0d,_0x494646){
return 0x0==_0x3ecb0d%_0x494646?!0x0:!0x1;

},'axisAlignedBoundingBox':function(_0xc8d0cf,_0x1e2aff,_0x3fe061){
var _0x51d50a=_0xc8d0cf['x']+_0xc8d0cf['width']+(_0x3fe061||0x0)>=_0x1e2aff['x']&&_0xc8d0cf['x']<=_0x1e2aff['x']+_0x1e2aff['width']+(_0x3fe061||0x0);
return _0xc8d0cf=_0xc8d0cf['y']+_0xc8d0cf['height']+(_0x3fe061||0x0)>=_0x1e2aff['y']&&_0xc8d0cf['y']<=_0x1e2aff['y']+_0x1e2aff['height']+(_0x3fe061||0x0),{
'col':_0x51d50a&&_0xc8d0cf,'colX':_0x51d50a,'colY':_0xc8d0cf
};

},'moveOnDirection':function(_0x3b1c57,_0x7d9051){
var _0x3618e6=_0x3b1c57*(Math['PI']/0xb4),_0x50f9bc=_0x7d9051*Math['cos'](_0x3618e6),_0x3618e6=_0x7d9051*Math['sin'](_0x3618e6);
return{
'x':_0x50f9bc,'y':_0x3618e6
};

},'getDistanceBy':function(_0x5bb950,_0x3bcecd){
return Math['sqrt'](Math['pow'](_0x5bb950['x']-_0x3bcecd['x'],0x2)+Math['pow'](_0x5bb950['y']-_0x3bcecd['y'],0x2));

},'getAngleBy':function(_0x46b512,_0x4d17cd){
return Math['atan2'](_0x4d17cd['y']-_0x46b512['y'],_0x4d17cd['x']-_0x46b512['x'])*(0xb4/Math['PI']);

},'getAngleBy2':function(_0x3a7327,_0x4ba80b){
return(0xb4*Math['atan2'](_0x4ba80b['y']-_0x3a7327['y'],-(_0x4ba80b['x']-_0x3a7327['x']))/Math['PI']+0x168)%0x168;

},'lerp':function(_0x59ea66,_0x161f77,_0x480a50){
return 0x0>_0x480a50?_0x480a50=0x0:0x1<_0x480a50&&(_0x480a50=0x1),_0x59ea66+(_0x161f77-_0x59ea66)*_0x480a50;

},'random':{
'UUID':function(_0x57c2f5){
_0x57c2f5='undefined'===typeof _0x57c2f5?0x6:_0x57c2f5;
var _0x577b01=new Date()['getTime'](),_0x50174c='xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'['replace'](/[xy]/g,function(_0x3fab4f){
var _0x16b501=(_0x577b01+0x10*Math['random']())%0x10|0x0;
return _0x577b01=Math['floor'](_0x577b01/0x10),('x'===_0x3fab4f?_0x16b501:_0x16b501&0x3|0x8)['toString'](0x10);

});
return _0x50174c=_0x50174c['replace'](/-/g,'')['substring'](0x0,_0x57c2f5);

},'arrayOrder':function(_0xe40764){
for(var _0xf0827=_0xe40764['length']-0x1;
0x0<_0xf0827;
_0xf0827--){
var _0x3e4db7=Math['floor'](Math['random']()*(_0xf0827+0x1)),_0x568f7d=_0xe40764[_0xf0827];
_0xe40764[_0xf0827]=_0xe40764[_0x3e4db7],_0xe40764[_0x3e4db7]=_0x568f7d;

}return _0xe40764;

},'float':function(_0x3c9657,_0x4e176b){
return Math['random']()*(_0x4e176b-_0x3c9657)+_0x3c9657;

},'int':function(_0x3dcbbb,_0x42dccf){
return _0x3dcbbb+Math['floor'](Math['random']()*(_0x42dccf-_0x3dcbbb+0x1));

},'inArray':function(_0x444ba2){
var _0x3a7ebc=Math['floor'](Math['random']()*_0x444ba2['length']);
return _0x444ba2[_0x3a7ebc];

},'pointOnRadius':function(_0x55ddba,_0x5d4098,_0x2ea539,_0x58112c){
_0x2ea539=void 0x0!==_0x2ea539?_0x2ea539*Math['PI']/0xb4:0x0,_0x58112c=void 0x0!==_0x58112c?_0x58112c*Math['PI']/0xb4:0x2*Math['PI'];
if(_0x2ea539>_0x58112c){
var _0x5b1ddd=_0x2ea539;
_0x2ea539=_0x58112c,_0x58112c=_0x5b1ddd;

}return _0x58112c=Math['random']()*(_0x58112c-_0x2ea539)+_0x2ea539,_0x2ea539=Math['cos'](_0x58112c)*_0x55ddba+_0x5d4098['x'],_0x55ddba=Math['sin'](_0x58112c)*_0x55ddba+_0x5d4098['y'],{
'x':_0x2ea539,'y':_0x55ddba
};

}
}
};

}),ig['baked']=!0x0,ig['module']('game.entities.game.road')['requires']('impact.entity','game.util-math')['defines'](function(){
EntityRoad=ig['Entity']['extend']({
'init':function(_0x339fb2,_0x22aef6,_0x3c9177){
this['parent'](_0x339fb2,_0x22aef6,_0x3c9177),this['groundImage']=ig['game']['images']['groundImage'],this['buildingsImages']=ig['game']['images']['buildingsImages'],this['treesImages']=ig['game']['images']['treesImages'],this['horizon']=ig['game']['images']['horizon'],this['sideWalk']=ig['game']['images']['sideWalk'],ig['game']['road']=this,this['callbackDrawPlayer']=_0x3c9177['callbackDrawPlayer'],this['callbackRoadCurveUpdate']=_0x3c9177['callbackRoadCurveUpdate'],this['callbackAddedNextTrack']=_0x3c9177['callbackAddedNextTrack'],this['callbackSpawnCollectibles']=_0x3c9177['callbackSpawnCollectibles'],this['ctx']=_0x3c9177['ctxt'];

},'initialize':function(){
this['initProps'](),this['initRoad'](),this['initSprites'](),this['connectNextTrack'](this['endLineSegment']);

},'initProps':function(){
this['fps']=0x3c,this['step']=0x1/this['fps'],this['width']=0x578,this['halfWidth']=0.5*this['width'],this['height']=0x26c,this['halfHeight']=0.5*this['height'],this['segments']=[],this['roadWidth']=this['baseRoadWidth']=0xbb8,this['segmentLength']=ig['game']['levelData']['segmentLength'],this['fieldOfView']=0x8c,this['cameraHeight']=0x320,this['cameraDepth']=0x1/Math['tan'](this['fieldOfView']/0x2*Math['PI']/0xb4),this['drawDistance']=0x12c,this['playerZ']=this['cameraHeight']*this['cameraDepth'],this['fogDensity']=1.5,this['fogDistance']=0x46,this['noFogDistance']=this['drawDistance']-this['fogDistance'],this['position']=0x78,this['maxSpeed']=0.5*(this['segmentLength']/this['step']),this['centrifugal']=0.01,this['prodOfHalfWidthAndRoadWidth']=this['halfWidth']*this['roadWidth'],this['maxy']=this['height']+0x1f4,this['systemHalfWidth']=0.5*ig['system']['width'],this['groundDrawHeight']=0x1,this['grassFill']='#b7b8bc',this['horizonFillDrawData']={
'x':0x0,'y':this['horizon']['height'],'width':this['horizon']['width'],'height':Math['abs'](this['horizon']['height']-ig['system']['height'])
},this['groundSlice']=ig['game']['levelData']['groundSlice'],this['groundSliceHeight']=this['groundImage']['height']/this['groundSlice'],this['sideWalkSliceHeight']=this['sideWalk']['height']/this['groundSlice'],this['backgroundXPos']=this['roadRotation']=0x0,this['laneOffset']=[-0.67,0x0,0.67],this['raceEnded']=!0x1,this['trackEnds']=[],this['trackSegmentsLength']=[0x0],this['initializedSpriteSegmentLength']=0x0,this['tracks']=[];

},'updateTrackCount':function(){
0x0==this['tracks']['length']&&(this['tracks']=this['tracks']['concat'](ig['game']['levelData']['enabledTracks']));
var _0x695156=Math['floor'](Math['random']()*this['tracks']['length']);
ig['game']['trackCount']=this['tracks'][_0x695156],this['tracks']['splice'](_0x695156,0x1);

},'initRoad':function(){
this['updateTrackCount']();
var _0xdb9506=ig['game']['levelData']['getLevelData'](ig['game']['trackCount']);
this['segments']=_0xdb9506['segments'],ig['game']['levelData']['initSpeedUpPlatform'](this['segments'],0x0),this['trackLength']=_0xdb9506['trackLength'],this['callbackSpawnCollectibles'](this['segments']['length'],0x0),this['endLineSegment']=_0xdb9506['endLineSegment'],this['trackEnds']['push'](this['trackLength']),this['trackSegmentsLength']['push'](this['segments']['length']),this['position']=this['initialPosition']=0x9c4;

},'getDistanceTravelledInMeters':function(){
return Math['floor']((this['position']-this['initialPosition'])/0x12c);

},'connectNextTrack':function(_0x1aad72){
this['updateTrackCount']();
var _0x21ced6=ig['game']['levelData']['getNextLevel'](ig['game']['trackCount'],_0x1aad72);
this['initializedSpriteSegmentLength']=this['segments']['length'],this['segments']=this['segments']['concat'](_0x21ced6['segments']),ig['game']['levelData']['initSpeedUpPlatform'](this['segments'],_0x1aad72['index']),this['trackLength']+=_0x21ced6['trackLength'],this['callbackSpawnCollectibles'](this['segments']['length'],_0x1aad72['index']),this['trackEnds']['push'](this['trackLength']),this['trackSegmentsLength']['push'](this['segments']['length']),this['endLineSegment']=_0x21ced6['endLineSegment'],this['initSprites']();

},'initSprites':function(){
this['addBuildings']();

},'addBuildings':function(){
for(var _0x548148=this['initializedSpriteSegmentLength'];
_0x548148<this['segments']['length'];
){
var _0xb15e13=ig['utilMath']['random']['float'](-2.25,-1.75);
this['addSprite'](_0x548148,this['getRamdomTreeImage'](),_0xb15e13,0x0,0.3,!0x1),_0xb15e13=ig['utilMath']['random']['float'](1.75,2.25),this['addSprite'](_0x548148,this['getRamdomTreeImage'](),_0xb15e13,0x0,0.3,!0x1),_0xb15e13=ig['utilMath']['random']['int'](0x0,this['buildingsImages']['length']-0x1),this['addSprite'](_0x548148+0x2,this['buildingsImages'][_0xb15e13],0x2,0xa*_0x548148,0.75,!0x1),_0xb15e13=ig['utilMath']['random']['int'](0x0,this['buildingsImages']['length']-0x1),this['addSprite'](_0x548148+0x2,this['buildingsImages'][_0xb15e13],-0x2,0xa*_0x548148,0.75,!0x0),_0xb15e13=ig['utilMath']['random']['int'](0x0,this['buildingsImages']['length']-0x1),this['addSprite'](_0x548148+0x3,this['buildingsImages'][_0xb15e13],0x3,0xa*_0x548148,0x1,!0x1),_0xb15e13=ig['utilMath']['random']['int'](0x0,this['buildingsImages']['length']-0x1),this['addSprite'](_0x548148+0x3,this['buildingsImages'][_0xb15e13],-0x3,0xa*_0x548148,0x1,!0x0),_0x548148+=0xa;

}
},'addTrees':function(){
for(var _0x232146=this['initializedSpriteSegmentLength'];
_0x232146<this['segments']['length']-0x3;
)this['addSprite'](_0x232146,this['getRamdomTreeImage'](),offsetX,0x0,0x1),_0x232146+=0x4;

},'addTree':function(_0x26c598,_0x42dd92){
this['addSprite'](_0x26c598,this['getRamdomTreeImage'](),_0x42dd92,0x0,0x1);

},'getRamdomTreeImage':function(){
return this['treesImages'][Math['floor'](Math['random']()*this['treesImages']['length'])];

},'addSprite':function(_0x98dbb6,_0x2ef5b4,_0x5dd079,_0x3da7b7,_0x3c853a,_0x28fb56){
this['segments'][_0x98dbb6]['sprites']['push']({
'image':_0x2ef5b4,'offsetX':_0x5dd079,'offsetY':_0x3da7b7,'scale':_0x3c853a,'flip':_0x28fb56
});

},'setCharacterProperties':function(_0x114504){
this['characterScale']=_0x114504,this['spriteScale']=this['characterScale']*this['prodOfHalfWidthAndRoadWidth'];

},'updatePos':function(){
this['pos']['x']=ig['system']['width']/0x2-this['width']/0x2,this['pos']['y']=0x0,this['systemHalfWidth']=0.5*ig['system']['width'];

},'onResize':function(){
this['cameraHeight']=0x5dc,this['playerZ']=this['cameraHeight']*this['cameraDepth'];

},'renderRoad':function(_0x223ddb){
var _0x598d58=this['findSegment'](this['position']),_0x15bb8b=this['percentRemaining'](this['position']);
this['playerY']=this['interpolate'](this['playerSegment']['p1']['world']['y'],this['playerSegment']['p2']['world']['y'],this['playerPercent']);
var _0x3322d2=-(_0x598d58['curve']*_0x15bb8b),_0x2b304b=0x0,_0x56eb21=this['maxy'];
this['initialCameraX']=_0x223ddb*this['roadWidth'],this['initialCameraY']=this['playerY']+this['cameraHeight'];
var _0x4a20a8,_0x1bb22f;
this['ctx']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),this['drawHorizon']();
for(_0x15bb8b=0x0;
_0x15bb8b<this['drawDistance'];
_0x15bb8b++)_0x4a20a8=this['segments'][(_0x598d58['index']+_0x15bb8b)%this['segments']['length']],_0x4a20a8['looped']=_0x4a20a8['index']<_0x598d58['index'],_0x4a20a8['fog']=this['exponentialFog'](_0x15bb8b/this['drawDistance']),_0x4a20a8['clip']=_0x56eb21+0x1,this['project'](_0x4a20a8['p1'],this['initialCameraX']-_0x2b304b,this['initialCameraY'],this['position']-(_0x4a20a8['looped']?this['trackLength']:0x0)),this['project'](_0x4a20a8['p2'],this['initialCameraX']-_0x2b304b-_0x3322d2,this['initialCameraY'],this['position']-(_0x4a20a8['looped']?this['trackLength']:0x0)),_0x2b304b+=_0x3322d2,_0x3322d2+=_0x4a20a8['curve'],_0x4a20a8['p1']['camera']['z']<=this['cameraDepth']||_0x4a20a8['p2']['screen']['y']>=_0x56eb21||(this['segment'](this['ctx'],_0x4a20a8['p1']['screen']['x'],_0x4a20a8['p1']['screen']['y'],_0x4a20a8['p1']['screen']['w'],_0x4a20a8['p2']['screen']['x'],_0x4a20a8['p2']['screen']['y'],_0x4a20a8['p2']['screen']['w'],_0x4a20a8['fog'],_0x4a20a8['groundSliceCount'],_0x4a20a8['speedUpData'],this['endLineSegment']['index']-_0x4a20a8['index']),_0x56eb21=_0x4a20a8['p2']['screen']['y']);
for(_0x15bb8b=this['drawDistance']-0x1;
0x0<_0x15bb8b;
_0x15bb8b--){
_0x4a20a8=this['segments'][(_0x598d58['index']+_0x15bb8b)%this['segments']['length']];
for(i=0x0;
i<_0x4a20a8['collectibles']['length'];
i++)collectible=_0x4a20a8['collectibles'][i],this['project2'](collectible['p'],this['interpolate'](_0x4a20a8['p1']['camera']['x'],_0x4a20a8['p2']['camera']['x'],collectible['percent']),this['interpolate'](_0x4a20a8['p1']['camera']['y'],_0x4a20a8['p2']['camera']['y'],collectible['percent']),this['interpolate'](_0x4a20a8['p1']['camera']['z'],_0x4a20a8['p2']['camera']['z'],collectible['percent'])),_0x2b304b=collectible['p']['scale'],_0x56eb21=collectible['p']['screenX']+_0x2b304b*this['prodOfHalfWidthAndRoadWidth']*(collectible['offset']-0.08*(_0x223ddb-collectible['offset'])),_0x1bb22f=collectible['p']['screenY'],this['drawCollectibleShadow'](_0x2b304b,_0x56eb21,_0x1bb22f,_0x4a20a8['clip']);

}for(_0x15bb8b=this['drawDistance']-0x1;
0x0<_0x15bb8b;
_0x15bb8b--){
_0x4a20a8=this['segments'][(_0x598d58['index']+_0x15bb8b)%this['segments']['length']],this['ctx']['globalAlpha']=_0x4a20a8['fog'];
for(i=0x0;
i<_0x4a20a8['sprites']['length'];
i++)_0x3322d2=_0x4a20a8['sprites'][i],_0x2b304b=_0x4a20a8['p1']['screen']['scale']*_0x3322d2['scale'],_0x56eb21=_0x4a20a8['p1']['screen']['x']+_0x4a20a8['p1']['screen']['scale']*_0x3322d2['offsetX']*this['prodOfHalfWidthAndRoadWidth'],_0x1bb22f=_0x4a20a8['p1']['screen']['y'],this['drawSprite'](_0x3322d2['image'],_0x2b304b,_0x56eb21,_0x1bb22f,_0x4a20a8['clip'],_0x3322d2['flip']);
for(i=0x0;
i<_0x4a20a8['collectibles']['length'];
i++)collectible=_0x4a20a8['collectibles'][i],this['project2'](collectible['p'],this['interpolate'](_0x4a20a8['p1']['camera']['x'],_0x4a20a8['p2']['camera']['x'],collectible['percent']),this['interpolate'](_0x4a20a8['p1']['camera']['y'],_0x4a20a8['p2']['camera']['y'],collectible['percent']),this['interpolate'](_0x4a20a8['p1']['camera']['z'],_0x4a20a8['p2']['camera']['z'],collectible['percent'])),_0x2b304b=collectible['p']['scale'],_0x56eb21=collectible['p']['screenX']+_0x2b304b*this['prodOfHalfWidthAndRoadWidth']*(collectible['offset']-0.08*(_0x223ddb-collectible['offset'])),_0x1bb22f=collectible['p']['screenY']-0x186a0*_0x2b304b,this['drawCollectible'](collectible,this['ctx'],_0x2b304b,_0x56eb21,_0x1bb22f,_0x4a20a8['clip'],_0x4a20a8['fog']);
for(i=0x0;
i<_0x4a20a8['cars']['length'];
i++)car=_0x4a20a8['cars'][i],this['project2'](car['p'],this['interpolate'](_0x4a20a8['p1']['camera']['x'],_0x4a20a8['p2']['camera']['x'],car['percent']),this['interpolate'](_0x4a20a8['p1']['camera']['y'],_0x4a20a8['p2']['camera']['y'],car['percent']),this['interpolate'](_0x4a20a8['p1']['camera']['z'],_0x4a20a8['p2']['camera']['z'],car['percent'])),_0x2b304b=car['p']['scale'],_0x56eb21=car['p']['screenX']+_0x2b304b*this['prodOfHalfWidthAndRoadWidth']*(car['offset']-0.08*(_0x223ddb-car['offset'])),_0x1bb22f=car['p']['screenY'],this['drawCar'](car,this['ctx'],_0x2b304b,_0x56eb21,_0x1bb22f,_0x4a20a8['clip'],_0x4a20a8['fog']);
_0x4a20a8==this['playerSegment']&&this['callbackDrawPlayer']();
for(i=0x0;
i<_0x4a20a8['smokes']['length'];
i++)_0x3322d2=_0x4a20a8['smokes'][i],_0x2b304b=_0x4a20a8['p1']['screen']['scale']*_0x3322d2['scale'],_0x56eb21=_0x4a20a8['p1']['screen']['x']+_0x4a20a8['p1']['screen']['scale']*_0x3322d2['offsetX']*this['prodOfHalfWidthAndRoadWidth'],_0x1bb22f=_0x4a20a8['p1']['screen']['y']+_0x3322d2['offsetY']*_0x4a20a8['p1']['screen']['scale'],this['drawSmoke'](_0x3322d2['image'],_0x2b304b,_0x56eb21,_0x1bb22f,_0x4a20a8['clip'],_0x3322d2['alpha']*_0x4a20a8['fog']);
this['ctx']['globalAlpha']=0x1;

}
},'project':function(_0x9a333b,_0x2e8f70,_0x1beed3,_0xbb6c0e){
_0x9a333b['camera']['x']=(_0x9a333b['world']['x']||0x0)-_0x2e8f70,_0x9a333b['camera']['y']=(_0x9a333b['world']['y']||0x0)-_0x1beed3,_0x9a333b['camera']['z']=(_0x9a333b['world']['z']||0x0)-_0xbb6c0e,_0x9a333b['screen']['scale']=this['cameraDepth']/_0x9a333b['camera']['z'],_0x9a333b['screen']['x']=this['pos']['x']+Math['round'](this['halfWidth']+_0x9a333b['screen']['scale']*_0x9a333b['camera']['x']*this['halfWidth'])|0x0,_0x9a333b['screen']['y']=this['pos']['y']+Math['round'](this['halfHeight']-_0x9a333b['screen']['scale']*_0x9a333b['camera']['y']*this['halfHeight'])|0x0,_0x9a333b['screen']['w']=Math['round'](_0x9a333b['screen']['scale']*this['prodOfHalfWidthAndRoadWidth'])|0x0;

},'project2':function(_0x70d495,_0x5ec679,_0x135201,_0xbc4a6e){
_0x70d495['scale']=this['cameraDepth']/_0xbc4a6e,_0x70d495['screenX']=this['pos']['x']+Math['round'](this['halfWidth']+_0x70d495['scale']*_0x5ec679*this['halfWidth'])|0x0,_0x70d495['screenY']=this['pos']['y']+Math['round'](this['halfHeight']-_0x70d495['scale']*_0x135201*this['halfHeight'])|0x0;

},'segment':function(_0x1c7779,_0x2f9cac,_0x43d4e3,_0x3067e3,_0x2e3ab6,_0x4551cf,_0x5c471d,_0x55064a,_0x509ba9,_0x146e24,_0x38d7b3){
_0x1c7779['globalAlpha']=_0x55064a,this['ground'](_0x1c7779,_0x2f9cac-_0x3067e3,_0x43d4e3,_0x2f9cac+_0x3067e3,_0x2e3ab6+_0x5c471d,_0x4551cf,_0x2e3ab6-_0x5c471d,_0x509ba9,_0x146e24,_0x38d7b3),_0x1c7779['globalAlpha']=0x1;

},'drawSideWalk':function(_0x24dcab,_0x5a299b,_0x3a224e,_0xdf4d12){
var _0xcbf721=_0x5a299b['x']-_0x5a299b['w'],_0x1a3910=_0x5a299b['x']+_0x5a299b['w'];
_0x5a299b=_0x5a299b['y'];
var _0x21851a=_0x5a299b-_0x3a224e['y'],_0x1b9375=_0xcbf721-(_0x3a224e['x']-_0x3a224e['w']);
_0x3a224e=_0x1a3910-(_0x3a224e['x']+_0x3a224e['w']);
var _0x2bd921=0x0;
_0xdf4d12*=this['groundSliceHeight'];
for(var _0x507d32,_0x1d8785,_0x4d64d0,_0x615b15=0x1;
_0x615b15<=_0x21851a;
_0x615b15++)if(_0x2bd921=_0x615b15/_0x21851a,_0x507d32=_0xcbf721-_0x1b9375*_0x2bd921,_0x1d8785=_0x5a299b-_0x615b15,_0x4d64d0=_0x1a3910-_0x3a224e*_0x2bd921-_0x507d32,imageY=this['groundSliceHeight']*(0x1-_0x2bd921),!(_0x1d8785>ig['system']['height'])){
_0x24dcab['save']();
for(_0x2bd921=0x1;
0x6>_0x2bd921;
_0x2bd921++)_0x24dcab['drawImage'](this['sideWalk']['data'],0x0,_0xdf4d12+imageY,this['sideWalk']['width'],0x1,_0x507d32-_0x4d64d0*_0x2bd921,_0x1d8785,_0x4d64d0,this['groundDrawHeight']),_0x24dcab['drawImage'](this['sideWalk']['data'],0x0,_0xdf4d12+imageY,this['sideWalk']['width'],0x1,_0x507d32+_0x4d64d0*_0x2bd921,_0x1d8785,_0x4d64d0,this['groundDrawHeight']);
_0x24dcab['restore']();

}
},'ground':function(_0x1d8c08,_0x33b2db,_0x12f763,_0x3c6ef9,_0x51ff60,_0x2fb68c,_0x45e10c,_0x5d9804){
_0x2fb68c=_0x12f763-_0x2fb68c,_0x45e10c=_0x33b2db-_0x45e10c,_0x51ff60=_0x3c6ef9-_0x51ff60;
var _0x3814fe=0x0;
_0x5d9804=_0x5d9804*this['groundSliceHeight']|0x0;
for(var _0x5e32d5,_0x1e626a,_0x40d842,_0x2aeed5=0x1;
_0x2aeed5<=_0x2fb68c;
_0x2aeed5++)_0x3814fe=_0x2aeed5/_0x2fb68c,_0x5e32d5=_0x33b2db-_0x45e10c*_0x3814fe|0x0,_0x1e626a=_0x12f763-_0x2aeed5|0x0,_0x40d842=_0x3c6ef9-_0x51ff60*_0x3814fe-_0x5e32d5|0x0,imageY=this['groundSliceHeight']*(0x1-_0x3814fe),_0x1e626a>ig['system']['height']||_0x1d8c08['drawImage'](this['groundImage']['data'],0x0,_0x5d9804+imageY|0x0,this['groundImage']['width'],0x1,_0x5e32d5,_0x1e626a,_0x40d842,this['groundDrawHeight']);

},'drawSprite':function(_0x4406ad,_0x10ca56,_0x28bc2e,_0x2960b4,_0x348a15,_0x5c2b22){
_0x10ca56*=this['spriteScale'];
var _0x4a4d39=_0x4406ad['width']*_0x10ca56;
_0x10ca56*=_0x4406ad['height'],_0x2960b4-=_0x10ca56,_0x348a15=_0x348a15?Math['max'](0x0,_0x2960b4+_0x10ca56-_0x348a15):0x0;
var _0x2286d3=_0x4406ad['height']-_0x4406ad['height']*_0x348a15/_0x10ca56|0x0;
_0x348a15<_0x10ca56&&0x0<_0x2286d3&&(this['ctx']['setTransform'](_0x5c2b22?-0x1:0x1,0x0,0x0,0x1,_0x28bc2e|0x0,_0x2960b4|0x0),this['ctx']['drawImage'](_0x4406ad['data'],0x0,0x0,_0x4406ad['width'],_0x2286d3,-(0.5*_0x4a4d39)|0x0,0x0,_0x4a4d39|0x0,_0x10ca56-_0x348a15|0x0));

},'drawCollectibleShadow':function(_0xd2e021,_0x3ee3e4,_0x4b2b67,_0x629e8f){
var _0x233f46=0x13880*_0xd2e021;
_0xd2e021*=0x9c40,_0x629e8f>=_0x4b2b67&&(this['ctx']['fillStyle']='#00000022',this['ctx']['beginPath'](),this['ctx']['ellipse'](_0x3ee3e4,_0x4b2b67,_0x233f46,_0xd2e021,0x0,0x0,0x2*Math['PI']),this['ctx']['fill'](),this['ctx']['restore']());

},'drawPlayer':function(_0x437021){
var _0x593acf=this['playerSegment'];
this['project2'](_0x437021['p'],this['interpolate'](_0x593acf['p1']['camera']['x'],_0x593acf['p2']['camera']['x'],_0x437021['percent']),this['interpolate'](_0x593acf['p1']['camera']['y'],_0x593acf['p2']['camera']['y'],_0x437021['percent']),this['interpolate'](_0x593acf['p1']['camera']['z'],_0x593acf['p2']['camera']['z'],_0x437021['percent'])),_0x437021['drawPlayer'](_0x437021['p']['scale']*this['spriteScale']/1.7254901960784312);

},'drawCar':function(_0x7a498c,_0x23028,_0x58422c,_0x39c88f,_0x259abb,_0x3f8f36){
_0x58422c*=this['spriteScale'];
var _0x404dae=_0x7a498c['scaleSize']['x']*_0x58422c;
_0x58422c*=_0x7a498c['scaleSize']['y'],_0x259abb-=0.94*_0x58422c,_0x3f8f36=_0x3f8f36?Math['max'](0x0,_0x259abb+_0x58422c-_0x3f8f36):0x0;
var _0x367fbd=_0x7a498c['currentFrame']%_0x7a498c['spriteColumnCount']*_0x7a498c['frameSize']['x']|0x0,_0x571586=Math['floor'](_0x7a498c['currentFrame']/_0x7a498c['spriteColumnCount'])*_0x7a498c['frameSize']['y']|0x0,_0x1130dd=_0x7a498c['frameSize']['x'],_0x291504=_0x7a498c['frameSize']['y']-_0x7a498c['frameSize']['y']*_0x3f8f36/_0x58422c|0x0;
if(_0x3f8f36<_0x58422c&&0x0<_0x291504&&!0x0==_0x7a498c['isVisible']){
var _0x3683cc=_0x7a498c['shake']*(_0x404dae/_0x7a498c['frameSize']['x']);
this['ctx']['save'](),this['ctx']['setTransform'](0x1,0x0,0x0,0x1,_0x39c88f+_0x3683cc|0x0,_0x259abb+_0x3683cc|0x0),_0x23028['drawImage'](_0x7a498c['currentSpriteFrame']['data'],_0x367fbd,_0x571586,_0x1130dd,_0x291504,-(0.5*_0x404dae)|0x0,0x0,_0x404dae|0x0,_0x58422c-_0x3f8f36|0x0),this['ctx']['restore']();

}
},'drawCollectible':function(_0x224d90,_0x3b841b,_0x58f346,_0x5ebf46,_0x3bb876,_0x323e7e){
_0x58f346*=this['spriteScale'];
var _0x4b5ad8=_0x224d90['scaleSize']['x']*_0x58f346;
_0x58f346*=_0x224d90['scaleSize']['y'],_0x3bb876-=_0x58f346,_0x323e7e=_0x323e7e?Math['max'](0x0,_0x3bb876+_0x58f346-_0x323e7e):0x0;
var _0x4fd954=_0x224d90['currentFrame']%_0x224d90['spriteColumnCount']*_0x224d90['frameSize']['x']|0x0,_0x1cd710=Math['floor'](_0x224d90['currentFrame']/_0x224d90['spriteColumnCount'])*_0x224d90['frameSize']['y']|0x0,_0x203ae5=_0x224d90['frameSize']['x'],_0x7fc40d=_0x224d90['frameSize']['y']-_0x224d90['frameSize']['y']*_0x323e7e/_0x58f346|0x0;
_0x323e7e<_0x58f346&&0x0<_0x7fc40d&&(this['ctx']['setTransform'](0x1,0x0,0x0,0x1,_0x5ebf46|0x0,_0x3bb876|0x0),_0x3b841b['drawImage'](_0x224d90['currentSpriteFrame']['data'],_0x4fd954,_0x1cd710,_0x203ae5,_0x7fc40d,-(0.5*_0x4b5ad8)|0x0,0x0,_0x4b5ad8|0x0,_0x58f346-_0x323e7e|0x0),_0x3b841b['resetTransform'](),_0x3b841b['fillStyle']='#000000',_0x3b841b['fillRect'](_0x224d90['pos']['x'],_0x224d90['pos']['y'],_0x224d90['size']['x'],_0x224d90['size']['y']));

},'drawSmoke':function(_0x3b609f,_0xcd75bb,_0x1b0ec0,_0x26451d,_0x51d28d,_0xcbb04d){
_0xcd75bb*=this['spriteScale'];
var _0xf48e8b=_0x3b609f['width']*_0xcd75bb;
_0xcd75bb*=_0x3b609f['height'],_0x51d28d=_0x51d28d?Math['max'](0x0,_0x26451d-_0x51d28d):0x0;
var _0x74d568=_0x3b609f['height']-_0x3b609f['height']*_0x51d28d/_0xcd75bb;
_0x51d28d<_0xcd75bb&&0x0<_0x74d568&&(this['ctx']['setTransform'](0x1,0x0,0x0,0x1,_0x1b0ec0|0x0,_0x26451d-0.5*_0xcd75bb|0x0),this['ctx']['globalAlpha']=_0xcbb04d,this['ctx']['drawImage'](_0x3b609f['data'],0x0,0x0,_0x3b609f['width'],_0x74d568,0.5*-_0xf48e8b,0.5*-_0xcd75bb,_0xf48e8b,_0xcd75bb-_0x51d28d));

},'drawHorizon':function(){
this['ctx']['fillStyle']=this['grassFill'],this['ctx']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['horizonFillDrawData']={
'x':0x0,'y':this['horizon']['height'],'width':this['horizon']['width']<ig['system']['width']?ig['system']['width']:this['horizon']['width'],'height':Math['abs'](this['horizon']['height']-ig['system']['height'])
},this['ctx']['drawImage'](this['horizon']['data'],0x0,0x0,this['horizon']['width'],this['horizon']['height'],0x0,0x0,ig['system']['width'],this['horizon']['height']+0xf);

},'findSegment':function(_0x328afe){
return this['segments'][(_0x328afe/this['segmentLength']|0x0)%this['segments']['length']];

},'increase':function(_0x1ef6ce,_0x502b66,_0x156304){
for(_0x1ef6ce+=_0x502b66;
_0x1ef6ce>=_0x156304;
)_0x1ef6ce-=_0x156304;
for(;
0x0>_0x1ef6ce;
)_0x1ef6ce+=_0x156304;
return _0x1ef6ce;

},'updateCharacter':function(_0x30297d){
var _0x424e3f=ig['system']['tick']*_0x30297d['getSpeed']();
this['position']=this['increase2'](this['position'],_0x424e3f),_0x30297d['z']=this['position']+this['playerZ'],_0x30297d['x']=this['systemHalfWidth']+0.2*_0x30297d['roadPosX']*this['roadWidth'],_0x30297d['percent']=this['percentRemaining'](_0x30297d['z']),this['playerPercent']=_0x30297d['percent'],_0x424e3f=this['findSegment'](_0x30297d['z']),this['playerSegment']!=_0x424e3f&&(this['playerSegment']=_0x424e3f,this['backgroundXPos']=-(this['getRoadRotation']()/0x168)*this['horizon']['width'],_0x30297d['setFrontSegment'](this['getFrontSegment'](this['playerSegment'])),_0x30297d['setRearSegment'](this['getRearSegment'](this['playerSegment']))),this['callbackRoadCurveUpdate'](this['playerSegment']['curve'],this['centrifugal']);

},'updateTrack':function(){
if(this['position']>=this['trackEnds'][0x0]){
this['trackEnds']['splice'](0x0,0x1),this['connectNextTrack'](this['endLineSegment']);
var _0x5c8d44=this['trackSegmentsLength'][0x0];
this['trackSegmentsLength']['splice'](0x0,0x1),this['callbackAddedNextTrack'](_0x5c8d44);

}
},'checkEndLine':function(_0x1d0972){
!this['raceEnded']&&this['playerSegment']['index']>=this['endLineSegment']['index']&&(this['raceEnded']=!0x0,_0x1d0972['finish']());

},'getPlayerSegmentCount':function(){
return Math['floor']((this['position']+this['playerZ'])/this['segmentLength'])%this['segments']['length'];

},'getPlayerY':function(){
return this['interpolate'](this['playerSegment']['p1']['world']['y'],this['playerSegment']['p2']['world']['y'],this['playerPercent']);

},'getRoadRotation':function(){
return this['playerSegment']['segmentRotation']%0x168;

},'increase':function(_0x1553db,_0x47942c,_0x5765a6){
for(_0x1553db+=_0x47942c;
_0x1553db>=_0x5765a6;
)_0x1553db-=_0x5765a6;
for(;
0x0>_0x1553db;
)_0x1553db+=_0x5765a6;
return _0x1553db;

},'increase2':function(_0xbf4a7,_0x5d1f8f){
return _0xbf4a7+_0x5d1f8f;

},'enemyCarUpdate':function(_0x3b50cf){
_0x3b50cf['movementUpdate'](this['trackLength']),_0x3b50cf['percent']=this['percentRemaining'](_0x3b50cf['z']),_0x3b50cf['x']=this['systemHalfWidth']+0.2*_0x3b50cf['offset']*this['roadWidth'];
var _0x6e9986=this['findSegment'](_0x3b50cf['z']);
_0x3b50cf['getSegment']()!=_0x6e9986&&(_0x3b50cf['setFrontSegment'](this['getFrontSegment'](_0x6e9986)),_0x3b50cf['setRearSegment'](this['getRearSegment'](_0x6e9986)),_0x3b50cf['updateSegment'](_0x6e9986));

},'getSegments':function(){
return this['segments'];

},'getSegment':function(_0x41b867){
return this['segments'][_0x41b867];

},'getFrontSegment':function(_0x5b7ea9){
return this['getSegment']((_0x5b7ea9['index']+0x2)%this['segments']['length']);

},'getRearSegment':function(_0x312aea){
return this['getSegment']((_0x312aea['index']+0x1)%this['segments']['length']);

},'getTrackLength':function(){
return this['trackLength'];

},'getForemostTrackEnd':function(){
return this['trackEnds'][0x0];

},'debugUpdateRoadWidth':function(_0x4b1faf){
this['updateRoadWidth'](_0x4b1faf);

},'updateRoadWidth':function(_0x1b1cb5){
this['roadWidth']=_0x1b1cb5,this['prodOfHalfWidthAndRoadWidth']=this['halfWidth']*this['roadWidth'];

},'debugUpdateCameraHeight':function(_0x49abfc){
this['cameraHeight']=_0x49abfc,this['playerZ']=this['cameraHeight']*this['cameraDepth'];

},'debugUpdateDrawDistance':function(_0x4bca5b){
this['drawDistance']=_0x4bca5b;

},'debugUpdateFieldofView':function(_0x491fbc){
this['fieldOfView']=_0x491fbc,this['cameraDepth']=0x1/Math['tan'](this['fieldOfView']/0x2*Math['PI']/0xb4),this['playerZ']=this['cameraHeight']*this['cameraDepth'];

},'debugUpdateFogDensity':function(_0x52e02d){
this['fogDensity']=_0x52e02d;

},'rumbleWidth':function(_0x3c81d8,_0x514383){
return _0x3c81d8/Math['max'](0x4,1.5*_0x514383);

},'getRoadWidth':function(_0x2bc819,_0x1b1927){
return 0x2*_0x2bc819/_0x1b1927;

},'laneMarkerWidth':function(_0x10c381,_0x426fdc){
return _0x10c381/Math['max'](0x20,0x8*_0x426fdc);

},'sideMarkerWidth':function(_0x28591d,_0x49f836){
return _0x28591d/Math['max'](0x20,0x8*_0x49f836);

},'sideShadowWidth':function(_0x3a0d6d){
return 0.28*_0x3a0d6d;

},'exponentialFog':function(_0x2ab12e){
return 0x1/Math['pow'](Math['E'],_0x2ab12e*_0x2ab12e*this['fogDensity']);

},'randomChoice':function(_0x106d21){
return _0x106d21[this['randomInt'](0x0,_0x106d21['length']-0x1)];

},'interpolate':function(_0xf4bba3,_0x3e3a38,_0x832d9f){
return _0xf4bba3+(_0x3e3a38-_0xf4bba3)*_0x832d9f;

},'percentRemaining':function(_0x7e63ad){
return _0x7e63ad%this['segmentLength']/this['segmentLength'];

},'randomInt':function(_0xd21715,_0x2f9683){
return Math['round'](this['interpolate'](_0xd21715,_0x2f9683,Math['random']()));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.dashboard')['requires']('impact.entity','game.util-math')['defines'](function(){
EntityDashboard=ig['Entity']['extend']({
'zIndex':0xfa,'manager':null,'brokenGlassAlpha':0x0,'scale':0x1,'_curDir':0x0,'wheelRot':0x0,'init':function(_0x2d3b18,_0x2d3932,_0x734611){
this['parent'](_0x2d3b18,_0x2d3932,_0x734611),this['ctx']=ig['system']['context'],this['brokenGlassImage']=ig['game']['images']['brokenGlass'],this['brokenGlassImageHandler']=new ig['ImageHandler']({
'image':this['brokenGlassImage'],'scalePoints':new Vector2(0x0,0x0)
}),this['wheelImage']=ig['game']['images']['wheel'],this['wheelImageHandler']=new ig['ImageHandler']({
'image':this['wheelImage'],'scalePoints':new Vector2(0x0,0x0)
}),this['carInteriorImage']=ig['game']['images']['carInterior'],this['carInteriorImageHandler']=new ig['ImageHandler']({
'image':this['carInteriorImage'],'scalePoints':new Vector2(0x0,0x0)
}),_0x734611&&(this['manager']=void 0x0==_0x734611['manager']?this['manager']:_0x734611['manager']),this['setWheelRotateIdle'](),ig['game']['sortEntitiesDeferred']();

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
var _0x56739d=0x0;
0x258>=window['innerWidth']&&(_0x56739d=0x64),this['ctx']['save'](),this['ctx']['globalAlpha']=this['brokenGlassAlpha'],this['brokenGlassImageHandler']['draw'](new Vector2(-this['brokenGlassImage']['width']/0x2,-this['brokenGlassImage']['height']/0x2),new Vector2(ig['system']['width']/0x2,ig['system']['height']/0x2),new Vector2(_0x56739d,0x0)),this['ctx']['restore'](),this['ctx']['save'](),this['carInteriorImageHandler']['draw'](new Vector2(-this['carInteriorImage']['width']/0x2,-this['carInteriorImage']['height']/0x2),new Vector2(ig['system']['width']/0x2,ig['system']['height']/0x2),new Vector2(_0x56739d,0x0)),this['wheelImageHandler']['draw'](new Vector2(-this['wheelImage']['width']/0x2,-this['wheelImage']['height']/0x2),new Vector2(ig['system']['width']/0x2,ig['system']['height']/0x2),new Vector2(-0xd2+_0x56739d,0x7d)),this['manager']['map']&&(this['manager']['map']['pos']=new Vector2(ig['system']['width']/0x2,ig['system']['height']/0x2)),this['ctx']['restore']();

},'setWheelManualRotate':function(){
this['wheelRot']=ig['utilMath']['lerp'](0x0,0x28*(0x1==this['manager']['touchControlDirection']?-0x1:0x1),this['manager']['touchSpeedPercentage']);

},'drawFPS':function(){
var _0x4e438d=ig['system']['context'];
_0x4e438d['save']();
var _0xfa85eb=this['carInteriorImageHandler']['respondScale'];
_0x4e438d['translate'](0x0,ig['system']['height']),_0x4e438d['scale'](_0xfa85eb,_0xfa85eb),_0x4e438d['translate'](0x32,-0x3c),ig['CanvasElements']['drawText']({
'text':'FPS:\x20'+(ig['game']['fps']||0x0),'fontSize':0x1e,'fontWeight':'bold','position':new Vector2(0x0,0x0),'fillStyle':'white','strokeStyle':'black','lineWidth':0x2
},_0x4e438d),_0x4e438d['restore']();

},'blinkOutBrokenGlass':function(){
this['tween']({
'brokenGlassAlpha':0x0
},0.125,{
'loop':ig['Tween']['Loop']['Reverse'],'easing':ig['Tween']['Easing']['Sinusoidal']['EaseInOut'],'loopCount':0x4
})['start']();

},'setWheelRotate':function(_0x1d7091){
this['wheelIdle']&&this['wheelIdle']['stop'](),this['wheelRotate']&&this['wheelRotate']['stop'](),this['wheelIdleTransition']&&this['wheelIdleTransition']['stop'](),this['wheelRotate']=this['tween']({
'wheelRot':0x28*_0x1d7091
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
'pos':new Vector2(0x0,0x0),'ctx':null,'zIndex':0xfa,'scale':0x1,'alpha':0x0,'lifeCount':0x3,'_lifeCount':0x0,'lifeAlpha':[0x1,0x1,0x1],'init':function(_0x366c41,_0x347883,_0x1f2ff6){
this['parent'](_0x366c41,_0x347883,_0x1f2ff6),this['ctx']=ig['system']['context'],this['containerImage']=ig['game']['images']['lifeContainer'],this['containerImageHandler']=new ig['ImageHandler']({
'image':this['containerImage'],'zIndex':this['zIndex'],'scalePoints':new Vector2(0x1c2,0x0)
}),this['pos']=new Vector2(0x9b,0x14),_0x1f2ff6&&(this['manager']=void 0x0==_0x1f2ff6['manager']?this['manager']:_0x1f2ff6['manager']),this['lifeBarSize']=new Vector2(this['containerImage']['width']/0x3-0x1e,this['containerImage']['height']/0xa),this['_lifeCount']=this['lifeCount'],this['tween']({
'alpha':0x1
},0.25,{
'delay':0x1
})['start'](),ig['game']['sortEntitiesDeferred']();

},'isVisible':!0x0,'draw':function(){
!0x1!=this['isVisible']&&(this['ctx']['save'](),this['ctx']['globalAlpha']=this['alpha'],this['containerImageHandler']['draw'](this['pos']),this['drawTexts'](),this['drawLife'](-(0x2*this['lifeBarSize']['x']),this['alpha']*this['lifeAlpha'][0x0]),this['drawLife'](0x0,this['alpha']*this['lifeAlpha'][0x1]),this['drawLife'](0x2*this['lifeBarSize']['x'],this['alpha']*this['lifeAlpha'][0x2]),this['ctx']['restore']());

},'drawLife':function(_0x39e070,_0x4c22ae){
if(!(0x0>=_0x4c22ae)){
var _0x1357c9=this['containerImageHandler'];
this['ctx']['save'](),this['ctx']['scale'](_0x1357c9['respondScale'],_0x1357c9['respondScale']);
var _0x1357c9=this['lifeBarSize'],_0x4c5950=new Vector2(this['pos']['x']+this['containerImage']['width']/0x2-_0x1357c9['x']/0x2+_0x39e070,this['pos']['y']+this['containerImage']['height']/1.35-_0x1357c9['y']/0x2);
ig['CanvasElements']['drawBox']({
'globalAlpha':_0x4c22ae,'size':_0x1357c9,'position':_0x4c5950,'fillStyle':'black'
},this['ctx']),this['ctx']['restore']();

}
},'drawTexts':function(){
var _0x354195=this['containerImageHandler'];
this['ctx']['save'](),this['ctx']['scale'](_0x354195['respondScale'],_0x354195['respondScale']),ig['CanvasElements']['drawText']({
'globalAlpha':this['alpha'],'text':_STRINGS['Game']['Health'],'fontSize':0xf,'fillStyle':'black','fontFamily':'roboto','position':new Vector2(this['pos']['x']+this['containerImage']['width']/0x2+0xa,this['pos']['y']+0xf),'initDraw':function(_0x27d821,_0x1b13ab){
_0x27d821['translate'](-_0x1b13ab['size']['x']/0x2,0x0);

}['bind'](this)
},this['ctx']),this['ctx']['restore']();

},'animateIcon':function(_0x2c1d0c){
if(!(-0x1>=_0x2c1d0c)){
var _0x59866c={
'lifeAlpha':[this['lifeAlpha'][0x0],this['lifeAlpha'][0x1],this['lifeAlpha'][0x2]]
};
_0x59866c['lifeAlpha'][_0x2c1d0c]=0x0,this['tween'](_0x59866c,0.25,{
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

},'map':null,'isVulnerable':!0x0,'speedometer':null,'init':function(_0x2e5545,_0x521936,_0x217b3e){
this['parent'](_0x2e5545,_0x521936,_0x217b3e),this['initProps'](_0x217b3e),this['maxSpeed']=0x7530,this['speedUpTimer']=new ig['Timer'](this['speedUpLimit']),this['carBoostSFXTimer']=new ig['Timer'](this['carBoostSFXDuration']),this['dashboard']=ig['game']['spawnEntity'](EntityDashboard,0x0,0x0,{
'manager':this
}),this['lifeCounter']=ig['game']['spawnEntity'](EntityCarLife,0x0,0x0,{
'manager':this
}),this['speedometer']=this['initSpeedometer'](this['maxSpeed']),this['speedUp'](),ig['game']['player']=this;

},'initSpeedometer':function(_0x44cfb4){
var _0x1dcd36=null;
return{
'start':function(){
_0x1dcd36=0x0;

},'stop':function(){
_0x1dcd36=null;

},'getCurrentSpeed':function(){
if(null==_0x1dcd36)return 0x1388;
return _0x1dcd36+=0x1,_0x44cfb4*(0x1-Math['exp'](-0.025*(_0x1dcd36/0x3c)));

}
};

},'onCollideFront':function(){
!0x0==this['isVulnerable']&&(this['lifeCounter']['lifeCount']-=0x1,this['lifeCounter']['animateIcon'](this['lifeCounter']['lifeCount']),this['isVulnerable']=!0x1,this['dashboard']['brokenGlassAlpha']=0x1,0x0>=this['lifeCounter']['lifeCount']?(this['fuel']=this['lifeCounter']['lifeCount']=0x0,this['speedometer']['stop']()):(this['tween']({

},0x1,{
'onComplete':function(){
this['isVulnerable']=!0x0,this['dashboard']['blinkOutBrokenGlass']();

}['bind'](this)
})['start'](),this['speedometer']['start']()));

},'initProps':function(_0x5093a8){
this['ctx']=_0x5093a8['ctxt'],this['zIndex']=ig['game']['entitiesZIndex']['Game'],this['manager']=_0x5093a8['manager'],this['callbackSpawnSmoke']=_0x5093a8['callbackSpawnSmoke'],this['callbackShake']=_0x5093a8['callbackShake'],this['collisionEnabled']=!0x1,this['fuelFrameWidth']=0x104,this['fuelFrameHeight']=0xf4,this['numberOfFuelFrames']=0xc,this['animFuelFrame']=this['currentFuelFrame']=0x0,this['fuelAnimeSpeed']=0x14,this['fuelColumnCount']=0x6,this['fuelIconAnimating']=!0x1,this['fuelAnimationVerticalSpeed']=0xc8,this['fuelAnimationAlphaOutSpeed']=0x2,this['fuelAnimationY']=this['fuelAnimationAlpha']=0x0,this['fuel']=this['maxFuel']=0x64,this['fuelConsumptionSpeed']=0x3,this['collectibleFuelVal']=0x19,this['rvFuelVal']=0x46,this['frameSize']={
'x':0x129,'y':0xa0
},this['spriteColumnCount']=0x3,this['currentFrame']=0x5,this['currentLap']=0x1,this['baseLength']=0x64,this['baseWidth']=0x9b,this['length']=this['baseLength'],this['width']=this['baseWidth'],this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
},this['currentDirection']=this['touchControlDirection']=this['Direction']['STRAIGHT'],this['speedUpEnabled']=!0x1,this['speedUpSpeedMultiplier']=1.2,this['speedUpLimit']=0x5,this['gameSpeedMultiplier']=0x1,this['rearSegment']=this['frontSegment']=null,this['gameWidth']=_0x5093a8['gameWidth'],this['gameHalfWidth']=0.5*this['gameWidth'],this['gameHeight']=_0x5093a8['gameHeight'],this['gameResolution']=_0x5093a8['gameResolution'],this['gameRoadWidth']=_0x5093a8['gameRoadWidth'],this['gameCameraDepth']=_0x5093a8['gameCameraDepth'],this['gamePlayerZ']=_0x5093a8['gamePlayerZ'],this['baseMaxSpeed']=_0x5093a8['maxSpeed'],this['maxSlowSpeed']=0.6*this['maxSpeed'],this['speedUpAdditionalSpeed']=this['baseMaxSpeed']*this['speedUpSpeedMultiplier']-this['baseMaxSpeed'],this['accel']=this['baseAccel']=this['baseMaxSpeed']/0x7,this['decel']=0.2*this['baseMaxSpeed'],this['x']=this['z']=0x0,this['noFuelDecel']=0.6*this['baseMaxSpeed'],this['currentRank']=0x9,this['currentSpeed']=0x0,this['horizontalPercentMovementSpeed']=0x8,this['horizontalMovementPercent']=0x0,this['horLimit']=this['laneLimit']=0.8,this['slowSideLane']=0.96*this['laneLimit'],this['roadPosX']=0.35,this['scale']={
'x':0.5,'y':0.5
},this['characterScale']=0.34*(0x1/(this['frameSize']['x']*this['scale']['x'])),this['cameraScale']=this['gameCameraDepth']/this['gamePlayerZ'],this['drawScale']=this['gameHalfWidth']*this['characterScale']*this['gameRoadWidth'],this['destScale']=this['cameraScale']*this['scale']['x']*this['drawScale'],this['initialDestSize']={
'w':this['frameSize']['x']*this['destScale']|0x0,'h':this['frameSize']['y']*this['destScale']|0x0,'wHalf':0.5*this['frameSize']['x']*this['destScale']|0x0
},this['initialDestPos']={
'x':this['gameHalfWidth'],'y':this['gameHeight']-this['initialDestSize']['h']
},this['smokeDelay']=0.1,this['smokeTimer']=new ig['Timer'](this['smokeDelay']),this['shakeduration']=this['shake']=0x0,this['shakeSpeed']=0x78,this['collided']=this['onCollision']=!0x1,this['currentCollisionSide']=null,this['paused']=!0x1,ig['soundHandler']['sfxPlayer']['soundList']['carLoop']['_loop']=!0x0;

},'onResize':function(_0x40731e){
this['gameCameraDepth']=_0x40731e['cameraDepth'],this['gamePlayerZ']=_0x40731e['playerZ'],this['cameraScale']=this['gameCameraDepth']/this['gamePlayerZ'],this['drawScale']=this['gameHalfWidth']*this['characterScale']*this['gameRoadWidth'],this['destScale']=this['cameraScale']*this['scale']['x']*this['drawScale'],this['initialDestSize']={
'w':this['frameSize']['x']*this['destScale']|0x0,'h':this['frameSize']['y']*this['destScale']|0x0,'wHalf':0.5*this['frameSize']['x']*this['destScale']|0x0
},this['initialDestPos']={
'x':this['gameHalfWidth'],'y':this['gameHeight']-this['initialDestSize']['h']
},_0x40731e['spriteScale']=this['characterScale']*_0x40731e['prodOfHalfWidthAndRoadWidth'];

},'update':function(){
this['parent'](),this['paused']||(this['fuelAnimationUpdate'](),this['shakeduration']+=this['shakeSpeed']*ig['system']['tick'],this['shake']=Math['sin'](this['shakeduration']),!0x1==this['accelerating']?this['speedometer']['start']():(this['speedometer']&&0x0<this['fuel']&&(this['currentSpeed']=this['speedometer']['getCurrentSpeed']()),this['horizontalMovementUpdate'](),this['speedUpUpdate'](),this['accelerationUpdate']()));

},'updateProp':function(_0x2024a7){
this['gameWidth']=_0x2024a7['width'],this['gameHalfWidth']=0.5*this['gameWidth'],this['gameHeight']=_0x2024a7['height'],this['drawScale']=this['gameHalfWidth']*this['characterScale']*this['gameRoadWidth'],this['destScale']=this['cameraScale']*this['scale']['x']*this['drawScale'],this['initialDestSize']={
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

},'updateCollisionBox':function(_0x851953){
this['length']=this['baseLength']*_0x851953,this['width']=this['baseWidth']*_0x851953,this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
};

},'startAcceleration':function(){
this['accelerating']=!0x0,ig['soundHandler']['sfxPlayer']['play']('carLoop');

},'pause':function(){
this['paused']=!0x0,this['speedUpTimer']['pause']();

},'resume':function(){
this['paused']=!0x1,this['speedUpTimer']['unpause']();

},'curveUpdate':function(_0x73c1ab,_0x1e7239){
this['roadPosX']-=0x18*(_0x73c1ab*_0x1e7239*(this['currentSpeed']/this['baseMaxSpeed'])*ig['system']['tick'])*this['gameSpeedMultiplier'];

},'updateHitbox':function(_0x38a1be){
this['pos']['x']=this['x']-this['halfWidth'],this['pos']['y']=this['z']%_0x38a1be;

},'getSmokeOffset':function(){
return 0x5==this['currentFrame']?0x0:0x5>this['currentFrame']?0.06*-(0x1-this['currentFrame']/0x4):0.06*((this['currentFrame']-0x5)/0x4);

},'getSegment':function(){
return this['segment'];

},'getSpeed':function(){
return this['currentSpeed']*this['gameSpeedMultiplier'];

},'acceleration':function(_0x39aa7c,_0x7a7036,_0x12ea7a){
return _0x39aa7c+_0x7a7036*_0x12ea7a;

},'decceleration':function(_0x4c7f7f,_0x22de6f,_0x20db18){
return _0x4c7f7f-_0x22de6f*_0x20db18;

},'limit':function(_0x4e8521,_0xe6edc8,_0x34a36d){
return Math['max'](_0xe6edc8,Math['min'](_0x4e8521,_0x34a36d));

},'drawPlayer':function(_0xd4bacc){
void 0x0==_0xd4bacc&&(_0xd4bacc=0x1),this['drawSprite'](_0xd4bacc);

},'drawSprite':function(_0x778e90){
this['ctx']['setTransform'](0x1,0x0,0x0,0x1,ig['system']['width']/0x2+this['shake']|0x0,this['initialDestPos']['y']+this['shake']|0x0),this['ctx']['drawImage'](this['image']['data'],this['currentFrame']%this['spriteColumnCount']*this['frameSize']['x']|0x0,Math['floor'](this['currentFrame']/this['spriteColumnCount'])*this['frameSize']['y']|0x0,this['frameSize']['x'],this['frameSize']['y'],-this['initialDestSize']['wHalf']*_0x778e90,0x0,this['initialDestSize']['w']*_0x778e90,this['initialDestSize']['h']*_0x778e90),this['drawFuelIcon'](_0x778e90);

},'drawFuelIcon':function(_0x5c2359){
this['fuelIconAnimating']&&(this['ctx']['globalAlpha']=this['fuelAnimationAlpha'],this['ctx']['drawImage'](this['fuelIcon']['data'],this['currentFuelFrame']%this['fuelColumnCount']*this['fuelFrameWidth'],Math['floor'](this['currentFuelFrame']/this['fuelColumnCount'])*this['fuelFrameHeight'],this['fuelFrameWidth'],this['fuelFrameHeight'],0.25*-this['fuelFrameWidth']*_0x5c2359,(this['fuelAnimationY']-this['fuelFrameHeight']/0x2)*_0x5c2359,0.5*this['fuelFrameWidth']*_0x5c2359,0.5*this['fuelFrameHeight']*_0x5c2359),this['ctx']['globalAlpha']=0x1);

},'touchSpeedPercentage':0x0,'moveLeft':function(_0x4cabf7){
this['touchControlDirection']=this['Direction']['LEFT'],this['touchSpeedPercentage']=_0x4cabf7;

},'moveRight':function(_0x196ed6){
this['touchControlDirection']=this['Direction']['RIGHT'],this['touchSpeedPercentage']=_0x196ed6;

},'moveStraight':function(){
this['touchControlDirection']=this['Direction']['STRAIGHT'],this['touchSpeedPercentage']=0x0;

},'check':function(_0x581f3b){
this['collisionEnabled']&&(_0x581f3b instanceof EntityCollectible?_0x581f3b['isCollected']()||_0x581f3b['collect']():(this['collided']=!0x0,_0x581f3b['pos']['y']+_0x581f3b['size']['y']-0xa<this['pos']['y']&&(this['currentCollisionSide']=this['CollisionSide']['BACK']),_0x581f3b['pos']['y']>this['pos']['y']+this['size']['y']-0x64?(this['onCollideFront'](),this['slowDown'](_0x581f3b['currentSpeed']),this['currentCollisionSide']=this['CollisionSide']['FRONT']):_0x581f3b['pos']['x']<this['pos']['x']?(this['horLimit']=_0x581f3b['offset']+0.21,this['currentCollisionSide']=this['CollisionSide']['LEFT']):(this['horLimit']=_0x581f3b['offset']-0.21,this['currentCollisionSide']=this['CollisionSide']['RIGHT']),!this['onCollision']&&this['currentCollisionSide']!=this['CollisionSide']['BACK']&&(ig['soundHandler']['sfxPlayer']['play']('carBump'),this['callbackShake']())));

},'slowDown':function(_0x1c3f84){
this['currentSpeed']=0.84*_0x1c3f84;

},'speedUp':function(){
0x0<this['carBoostSFXTimer']['delta']()&&this['carBoostSFXTimer']['reset'](),this['speedUpEnabled']=!0x0,this['accel']=this['baseAccel']*this['speedUpSpeedMultiplier'],this['speedUpTimer']['reset']();

},'getSpeedUpMaxPercentage':function(){
return this['currentSpeed']<=this['baseMaxSpeed']?0x0:(this['currentSpeed']-this['baseMaxSpeed'])/this['speedUpAdditionalSpeed'];

},'setRank':function(_0x35bb2d){
_0x35bb2d!=this['currentRank']&&(this['currentRank']=_0x35bb2d);

},'stopCarLoopSFX':function(){
ig['soundHandler']['sfxPlayer']['stop']('carLoop');

},'resumeCarLoopSFX':function(){
ig['soundHandler']['sfxPlayer']['play']('carLoop');

},'setFrontSegment':function(_0x2241b7){
this['frontSegment']=_0x2241b7;

},'setRearSegment':function(_0x2694dd){
this['rearSegment']=_0x2694dd;

},'getCharacterRank':function(){
return this['currentRank']+0x1;

},'finish':function(){
this['finished']=!0x0;

},'setFinishTime':function(_0x11a1ee){
this['finishTime']=_0x11a1ee;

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

},'updateGameRoadWidth':function(_0x5d88fe){
this['gameRoadWidth']=_0x5d88fe,this['drawScale']=this['gameHalfWidth']*this['characterScale']*this['gameRoadWidth'],this['destScale']=this['cameraScale']*this['scale']['x']*this['drawScale'],this['initialDestSize']['w']=this['frameSize']['x']*this['destScale']|0x0,this['initialDestSize']['h']=this['frameSize']['y']*this['destScale']|0x0,this['initialDestSize']['wHalf']=0.5*this['initialDestSize']['w']|0x0,this['initialDestPos']['x']=this['gameHalfWidth'],this['initialDestPos']['y']=this['gameHeight']-this['initialDestSize']['h'];

},'interpolate':function(_0x4cad2e,_0x24b6ca,_0x3fffd8){
return _0x4cad2e+(_0x24b6ca-_0x4cad2e)*_0x3fffd8;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.lens-flare')['requires']('impact.entity')['defines'](function(){
EntityLensFlare=ig['Entity']['extend']({
'init':function(_0x13eff3,_0x118d8b,_0x1e7efa){
this['parent'](_0x13eff3,_0x118d8b,_0x1e7efa),this['flareImage1']=ig['game']['images']['flareImage1'],this['flareImage2']=ig['game']['images']['flareImage2'],this['flareImage3']=ig['game']['images']['flareImage3'],this['flareImage4']=ig['game']['images']['flareImage4'],this['flareImage5']=ig['game']['images']['flareImage5'],this['flareImage6']=ig['game']['images']['flareImage6'],this['flareImage7']=ig['game']['images']['flareImage7'],this['zIndex']=ig['game']['entitiesZIndex']['Game']+0xa,this['baseMainPoint']={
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
for(var _0x801ef=0x0;
_0x801ef<this['flares']['length'];
_0x801ef++){
var _0x4f58c0=this['flares'][_0x801ef];
_0x4f58c0['drawX']=this['mainPoint']['x']+this['cosAngle']*this['flareRadius']*_0x4f58c0['p']+_0x4f58c0['x'],_0x4f58c0['drawY']=this['mainPoint']['y']+this['sinAngle']*this['flareRadius']*_0x4f58c0['p']+_0x4f58c0['y'];

}
},'updatePos':function(_0x15f75f,_0x3be4f5,_0x86e100){
this['roadRotation']=(_0x86e100+this['rotationOffset'])*Math['PI']/0xb4,this['mainPoint']['x']=this['baseMainPoint']['x']-_0x15f75f*this['mainPointHorLength']-0x2bc*Math['sin'](this['roadRotation']),this['mainPoint']['y']=this['baseMainPoint']['y']+_0x3be4f5/0xbb8*this['mainPointVerLength']-0xc8*Math['sin'](this['roadRotation']),this['targetPoint']['x']=this['baseTargetPoint']['x'],this['targetPoint']['y']=this['baseTargetPoint']['y'];

},'draw':function(){
this['parent']();

},'parentDraw':function(_0x19f99d){
if(!(0x0>Math['cos'](this['roadRotation']))){
var _0x4f7d54=0x0,_0x518a93=Math['abs'](Math['sin'](this['roadRotation']));
0.2>_0x518a93&&(_0x4f7d54=(0.2-_0x518a93)/0.2),0x0!=_0x4f7d54&&(_0x19f99d['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),this['drawFlares'](_0x19f99d,_0x4f7d54),_0x19f99d['globalAlpha']=0x1);

}
},'drawFlares':function(_0x86b86f,_0x13b5f0){
for(var _0x143458=0x0;
_0x143458<this['flares']['length'];
_0x143458++){
var _0xc58506=this['flares'][_0x143458];
_0x86b86f['globalAlpha']=_0x13b5f0*_0xc58506['alpha'],_0x86b86f['drawImage'](_0xc58506['image']['data'],_0xc58506['drawX']-0.5*_0xc58506['image']['width'],_0xc58506['drawY']-0.5*_0xc58506['image']['height']);

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.map')['requires']('impact.entity')['defines'](function(){
EntityMap=ig['Entity']['extend']({
'pos':{
'x':0x0,'y':0x0
},'posOffset':{
'x':0x0,'y':0x96
},'init':function(_0x20ae84,_0x2687a4,_0x2a0ac1){
this['parent'](_0x20ae84,_0x2687a4,_0x2a0ac1),this['mapBGTop']=ig['game']['images']['mapBGTop'],this['arrow']=ig['game']['images']['mapArrow'],this['enemyCars']=_0x2a0ac1['enemyCars'],this['character']=_0x2a0ac1['character'],this['ctx']=ig['system']['context'],this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['size']={
'x':this['mapBGTop']['width'],'y':this['mapBGTop']['height']
},this['roadSegments']=_0x2a0ac1['roadSegments'],this['endSegment']=_0x2a0ac1['endSegment'],this['mapPoints']=[{
'x':0x0,'y':0x12c
},{
'x':0x0,'y':0x0
}],this['alpha']=0x1,this['prevPos']={
'x':this['pos']['x'],'y':this['pos']['y']
},this['gridSize']=0x2d,this['gridCount']=0xc,this['gridLength']=this['gridSize']*this['gridCount'],this['gridPosY']=this['gridPosX']=0x0,this['gridGradientColorStop1']='#ffffff40',this['gridGradientColorStop2']='#0E132300',this['trackFill']='#DBDBDB',this['enemyCarFill']='#A0A0A0',this['enemyCarOutline']='#404040',this['maxY']=this['minY']=this['maxX']=this['minX']=0x0;
for(_0x20ae84=0x2;
_0x20ae84<this['roadSegments']['length'];
_0x20ae84++)_0x2687a4=this['roadSegments'][_0x20ae84]['segmentRotation']*(Math['PI']/0xb4),this['mapPoints']['push']({
'x':this['mapPoints'][_0x20ae84-0x1]['x']+Math['sin'](_0x2687a4),'y':this['mapPoints'][_0x20ae84-0x1]['y']-Math['cos'](_0x2687a4),'rotation':_0x2687a4
}),this['updateXY'](this['mapPoints'][_0x20ae84]);
this['horLength']=this['maxX']-this['minX'],this['verLength']=this['maxY']-this['minY'],this['sizeRatio']=this['size']['x']/this['size']['y'],this['mapRatio']=this['horLength']/this['verLength'],this['mapSizeMultiplier']=0x1,this['mapPos']={
'x':this['pos']['x']+0.5*this['size']['x'],'y':this['pos']['y']+0.5*this['size']['y']
},this['mapSegmentClip']=this['charRoadPosX']=this['pSegmentCount']=0x0,this['resize']();

},'trackUpdate':function(_0x20c2dd,_0x48eb12){
this['roadSegments']=_0x20c2dd,this['mapSegmentClip']=_0x48eb12,this['mapPoints']=[{
'x':0x0,'y':0x12c
},{
'x':0x0,'y':0x0
}];
for(var _0x1cc134=0x2;
_0x1cc134<this['roadSegments']['length'];
_0x1cc134++){
var _0x24211a=this['roadSegments'][_0x1cc134]['segmentRotation']*(Math['PI']/0xb4);
this['mapPoints']['push']({
'x':this['mapPoints'][_0x1cc134-0x1]['x']+Math['sin'](_0x24211a),'y':this['mapPoints'][_0x1cc134-0x1]['y']-Math['cos'](_0x24211a),'rotation':_0x24211a
}),this['updateXY'](this['mapPoints'][_0x1cc134]);

}
},'updateXY':function(_0x4b3eb8){
this['minX']>_0x4b3eb8['x']?this['minX']=_0x4b3eb8['x']:this['maxX']<_0x4b3eb8['x']&&(this['maxX']=_0x4b3eb8['x']),this['minY']>_0x4b3eb8['y']?this['minY']=_0x4b3eb8['y']:this['maxY']<_0x4b3eb8['y']&&(this['maxY']=_0x4b3eb8['y']);

},'updateScale':function(_0x1a856c){
this['scale']=_0x1a856c;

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

},'drawGrid':function(_0x2c6188,_0x109140){
ig['system']['context']['save'](),ig['system']['context']['lineWidth']=0x2,ig['system']['context']['strokeStyle']=this['grd'];
var _0x1dd497=Math['sqrt'](Math['pow'](this['mapPoints'][this['pSegmentCount']]['x'],0x2)+Math['pow'](this['mapPoints'][this['pSegmentCount']]['y'],0x2)),_0x4bb0c6=Math['atan'](this['mapPoints'][this['pSegmentCount']]['x']/this['mapPoints'][this['pSegmentCount']]['y']);
this['gridPosX']=-_0x1dd497*Math['sin'](0.523599-_0x4bb0c6),this['gridPosY']=_0x1dd497*Math['cos'](0.523599-_0x4bb0c6),0x0<this['mapPoints'][this['pSegmentCount']]['y']&&(this['gridPosY']=-this['gridPosY'],this['gridPosX']=-this['gridPosX']);
for(_0x1dd497=0x0;
_0x1dd497<this['gridCount']-0x1;
_0x1dd497++)ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['gridHorStartingPos']['x']+_0x2c6188+this['gridPosX']%this['gridSize'],this['gridHorStartingPos']['y']+_0x109140+_0x1dd497*this['gridSize']+this['gridPosY']%this['gridSize']),ig['system']['context']['lineTo'](this['gridHorStartingPos']['x']+_0x2c6188+this['gridLength']+this['gridPosX']%this['gridSize'],this['gridHorStartingPos']['y']+_0x109140+_0x1dd497*this['gridSize']+this['gridPosY']%this['gridSize']),ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['gridVerStartingPos']['x']+_0x2c6188+_0x1dd497*this['gridSize']+this['gridPosX']%this['gridSize'],this['gridVerStartingPos']['y']+_0x109140+this['gridPosY']%this['gridSize']),ig['system']['context']['lineTo'](this['gridVerStartingPos']['x']+_0x2c6188+_0x1dd497*this['gridSize']+this['gridPosX']%this['gridSize'],this['gridVerStartingPos']['y']+_0x109140+this['gridLength']+this['gridPosY']%this['gridSize']),ig['system']['context']['stroke'](),ig['system']['context']['closePath']();
ig['system']['context']['restore']();

},'updateCarPos':function(_0xa09335,_0x586c09){
this['pSegmentCount']=_0xa09335,this['charRoadPosX']=_0x586c09;

},'draw':function(){
var _0xa8787b=0x0;
0x258>=window['innerWidth']&&(_0xa8787b=0x64),this['posOffset']['x']=_0xa8787b,this['parent'](),this['ctx']['save'](),this['ctx']['globalAlpha']=0x1;
var _0xa8787b=this['size']['x']/0x2,_0x2a331d=this['size']['y']/0x2;
this['ctx']['translate'](this['pos']['x'],this['pos']['y']),this['ctx']['scale'](ig['responsive']['fillScale'],ig['responsive']['fillScale']),this['ctx']['translate'](this['posOffset']['x'],this['posOffset']['y']),this['ctx']['beginPath'](),this['ctx']['save'](),this['ctx']['fillStyle']='#6b6f77',this['ctx']['lineWidth']=0x5,this['ctx']['moveTo'](-_0xa8787b+0x5,-_0x2a331d+0x5),this['ctx']['lineTo'](-_0xa8787b+0xd6,-_0x2a331d+0x5),this['ctx']['lineTo'](-_0xa8787b+0xd2,-_0x2a331d+0x7d),this['ctx']['lineTo'](-_0xa8787b,-_0x2a331d+0x7d),this['ctx']['fill'](),this['ctx']['restore'](),this['ctx']['clip'](),this['drawGrid'](0x0,0x0),this['ctx']['translate'](this['mapPos']['x'],this['mapPos']['y']),this['ctx']['rotate'](0.523599),this['ctx']['translate'](-this['mapPos']['x'],-this['mapPos']['y']),this['ctx']['translate'](this['mapPos']['x']-this['mapPoints'][this['pSegmentCount']]['x'],this['mapPos']['y']-this['mapPoints'][this['pSegmentCount']]['y']),this['ctx']['strokeStyle']=this['trackFill'],this['ctx']['lineWidth']=0x16*this['mapSizeMultiplier'],this['ctx']['beginPath'](),this['ctx']['moveTo'](this['mapPoints'][this['mapSegmentClip']]['x'],this['mapPoints'][this['mapSegmentClip']]['y']);
for(_0x812639=this['mapSegmentClip']+0x1;
_0x812639<this['mapPoints']['length']-0x2;
_0x812639++)this['ctx']['lineTo'](this['mapPoints'][_0x812639]['x']*this['mapSizeMultiplier'],this['mapPoints'][_0x812639]['y']*this['mapSizeMultiplier']);
this['ctx']['stroke']();
for(var _0x812639=0x0;
_0x812639<this['enemyCars']['length'];
_0x812639++){
var _0x431b39=this['enemyCars'][_0x812639],_0x44c3a2=_0x431b39['getSegmentIndex']();
_0x44c3a2<this['mapSegmentClip']||(_0x44c3a2=this['mapPoints'][_0x44c3a2],this['ctx']['globalAlpha']=0x1*_0x431b39['alpha'],this['ctx']['fillStyle']=this['enemyCarFill'],this['ctx']['strokeStyle']=this['enemyCarOutline'],this['ctx']['lineWidth']=0x2,this['ctx']['beginPath'](),this['ctx']['arc'](_0x44c3a2['x']*this['mapSizeMultiplier']+0xc*Math['cos'](_0x44c3a2['rotation'])*_0x431b39['offset'],_0x44c3a2['y']*this['mapSizeMultiplier']+0xc*Math['sin'](_0x44c3a2['rotation'])*_0x431b39['offset'],0x7*this['mapSizeMultiplier'],0x0,0x2*Math['PI']),this['ctx']['fill'](),this['ctx']['stroke']());

}this['ctx']['globalAlpha']=0x1,this['ctx']['translate'](this['mapPoints'][this['pSegmentCount']]['x']*this['mapSizeMultiplier']+0xc*Math['cos'](this['mapPoints'][this['pSegmentCount']]['rotation'])*this['charRoadPosX'],this['mapPoints'][this['pSegmentCount']]['y']*this['mapSizeMultiplier']+0xc*Math['sin'](this['mapPoints'][this['pSegmentCount']]['rotation'])*this['charRoadPosX']),this['ctx']['rotate'](this['mapPoints'][this['pSegmentCount']]['rotation']),this['arrow']['draw'](0.5*-this['arrow']['width'],0.5*-this['arrow']['height']),this['ctx']['restore'](),this['ctx']['globalAlpha']=0x1,this['ctx']['translate'](this['pos']['x'],this['pos']['y']),this['ctx']['scale'](ig['responsive']['fillScale'],ig['responsive']['fillScale']),this['ctx']['translate'](this['posOffset']['x'],this['posOffset']['y']),this['mapBGTop']['draw'](-_0xa8787b,-_0x2a331d),this['ctx']['globalAlpha']=0x1,this['ctx']['resetTransform'](),this['drawSpeedIndicator']();

},'drawSpeedIndicator':function(){
this['ctx']['save'](),this['ctx']['translate'](this['pos']['x'],this['pos']['y']),this['ctx']['scale'](ig['responsive']['fillScale'],ig['responsive']['fillScale']),this['ctx']['translate'](this['posOffset']['x'],this['posOffset']['y']),this['ctx']['fillStyle']='white',this['ctx']['font']='normal\x2015px\x20entsani',this['ctx']['textAlign']='right';
var _0x191eb9=_STRINGS['Game']['UnitSpeed']['miles-per-hour']['unit'],_0x206fe0=Math['round'](ig['game']['player']['currentSpeed']/0x12c*_STRINGS['Game']['UnitSpeed']['miles-per-hour']['conversion']);
this['ctx']['fillText'](_0x206fe0+'\x20'+_0x191eb9,0x5a,0x28),this['ctx']['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.enemy')['requires']('impact.entity')['defines'](function(){
EntityEnemy=ig['Entity']['extend']({
'Direction':{
'STRAIGHT':0x0,'LEFT':0x1,'RIGHT':0x2
},'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['B'],'accelerating':!0x1,'finished':!0x1,'isVisible':!0x0,'finishTime':null,'p':{

},'CollisionSide':{
'FRONT':0x0,'BACK':0x1,'LEFT':0x2,'RIGHT':0x3
},'player':!0x1,'init':function(_0x3a1613,_0x101039,_0x4cd0b0){
this['parent'](_0x3a1613,_0x101039,_0x4cd0b0),this['cars']=ig['game']['images']['carsArray'],this['initProps'](_0x4cd0b0),this['speedUpTimer']=new ig['Timer'](this['speedUpLimit']);

},'initProps':function(_0x4a31f7){
this['ctx']=_0x4a31f7['ctxt'],this['callbackSpawnSmoke']=_0x4a31f7['callbackSpawnSmoke'],this['carCount']=_0x4a31f7['carCount'],this['repositionCarToTheFront']=_0x4a31f7['repositionCarToTheFront'],this['continueAlphaAnimation']=this['continueAlphaAnimation']['bind'](this),this['alphaAnimationCompleted']=this['alphaAnimationCompleted']['bind'](this),this['name']=_0x4a31f7['name'],this['animatingAlpha']=!0x1,this['currentLap']=this['alpha']=0x1,this['totalLaps']=_0x4a31f7['totalLaps'],this['spriteSheetColumns']=0x3,this['spriteSheetRows']=0x4,this['currentSpriteFrame']=this['cars'][this['carCount']%this['cars']['length']],this['zIndex']=ig['game']['entitiesZIndex']['Game'],this['size']={
'x':this['currentSpriteFrame']['width']/this['spriteSheetColumns'],'y':this['currentSpriteFrame']['height']/this['spriteSheetRows']
},this['frameSize']={
'x':this['size']['x'],'y':this['size']['y']
},this['spriteColumnCount']=0x3,this['currentFrame']=0x0,this['frameCount']=0x2,this['rearSegment']=this['frontSegment']=this['currentSegment']=null,this['speedUpEnabled']=!0x1,this['speedUpSpeedMultiplier']=1.1,this['speedUpLimit']=0x3,this['gameSpeedMultiplier']=0x1,this['currentCollisionSide']=null,this['baseLength']=0x186,this['baseWidth']=0x9b,this['length']=this['baseLength'],this['width']=this['baseWidth'],this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['playerX']=0x0,this['size']={
'x':this['width'],'y':this['length']
},this['currentDirection']=this['Direction']['STRAIGHT'],this['z']=_0x4a31f7['z'],this['smokeZDistance']=0xa,this['smokeZ']=this['z']+this['smokeZDistance'],this['offset']=_0x4a31f7['offset'],this['offsetLimit']=0.6,this['targetOffset']=this['offset'],this['percent']=0x0,this['scale']=0.5,this['scaleSize']={
'x':this['frameSize']['x']*this['scale'],'y':this['frameSize']['y']*this['scale']
},this['maxSpeed']=this['baseMaxSpeed']=_0x4a31f7['maxSpeed'],this['accel']=this['baseAccel']=this['baseMaxSpeed']/0x6,this['decel']=0.5*this['baseMaxSpeed'],this['currentSpeed']=0x0,this['horizontalPercentMovementSpeed']=0xa,this['horizontalMovementPercent']=0x0,this['smokeDelay']=0.1,this['smokeTimer']=new ig['Timer'](this['smokeDelay']),this['shakeduration']=this['shake']=this['roadPosX']=0x0,this['shakeSpeed']=0x78,this['paused']=this['collided']=this['slowedDown']=!0x1,this['loop']=0x0,this['laneChangeMinDelay']=0x1,this['laneChangeMaxDelay']=0x3,this['currentLaneChangeDelay']=0x0,this['horSpeed']=0.2,this['changingLane']=!0x1,this['updateLaneChangeDelay'](),this['changeLaneTimer']=new ig['Timer'](this['currentLaneChangeDelay']);

},'updateCollisionBox':function(_0x44b100){
this['length']=this['baseLength']*_0x44b100,this['width']=this['baseWidth']*_0x44b100,this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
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

},'curveUpdate':function(_0x2b3996,_0x43c3ba){
this['roadPosX']-=_0x2b3996*_0x43c3ba*(this['currentSpeed']/this['baseMaxSpeed']);

},'updateHitbox':function(_0x47c55a){
this['pos']['x']=this['x']-this['halfWidth'],this['pos']['y']=this['z']%_0x47c55a,!this['finished']&&Math['floor'](this['z']/_0x47c55a)>this['currentLap']&&(this['currentLap']=Math['floor'](this['z']/_0x47c55a),this['currentLap']>this['totalLaps']&&this['finish']());

},'update':function(){
this['parent'](),this['paused']||(this['shakeduration']+=this['shakeSpeed']*ig['system']['tick'],this['shake']=Math['sin'](this['shakeduration']),this['accelerating']&&(this['changeLaneCheck'](),this['changeLaneUpdate'](),this['accelerationUpdate'](),this['smokeUpdate'](),this['checkPlayer']()));

},'changeLaneCheck':function(){
!this['changingLane']&&0x0<=this['changeLaneTimer']['delta']()&&(this['changingLane']=!0x0,0.4>=Math['random']()?(this['targetOffset']=this['playerX'],this['targetOffset']<-this['offsetLimit']?this['targetOffset']=-this['offsetLimit']:this['targetOffset']>this['offsetLimit']&&(this['targetOffset']=this['offsetLimit'])):this['targetOffset']=-this['offsetLimit']+0x2*Math['random']()*this['offsetLimit']);

},'changeLaneUpdate':function(){
if(this['changingLane']&&this['offset']!=this['targetOffset']){
var _0x480b50=this['currentSpeed']/this['baseMaxSpeed']*ig['system']['tick']*this['horSpeed']*this['gameSpeedMultiplier'];
this['offset']<this['targetOffset']?(this['offset']+=_0x480b50,this['offset']>this['targetOffset']&&(this['offset']=this['targetOffset'],this['resetChangeLaneHandler']())):(this['offset']-=_0x480b50,this['offset']<this['targetOffset']&&(this['offset']=this['targetOffset'],this['resetChangeLaneHandler']()));

}
},'resetChangeLaneHandler':function(){
this['updateLaneChangeDelay'](),this['changeLaneTimer']['set'](this['currentLaneChangeDelay']),this['changingLane']=!0x1;

},'getCurrentSpeed':function(){

},'getSpeed':function(){
return this['currentSpeed']*this['gameSpeedMultiplier'];

},'accelerationUpdate':function(){
this['slowedDown']?this['slowedDown']=!0x1:this['currentSpeed']<this['maxSpeed']?(this['currentSpeed']=this['acceleration'](this['currentSpeed'],this['accel'],ig['system']['tick']),this['currentSpeed']=this['limit'](this['currentSpeed'],0x0,this['maxSpeed'])):this['currentSpeed']>this['maxSpeed']&&(this['currentSpeed']=this['acceleration'](this['currentSpeed'],0.5*-this['accel'],ig['system']['tick'])),this['collided']=!0x1;

},'slowDown':function(_0x3d0b8e){
this['currentSpeed']=0.9*_0x3d0b8e;

},'acceleration':function(_0x4a9ac5,_0x40d2a1,_0x2246c6){
return _0x4a9ac5+_0x40d2a1*_0x2246c6;

},'limit':function(_0x1c9217,_0x4264e5,_0x310ea6){
return Math['max'](_0x4264e5,Math['min'](_0x1c9217,_0x310ea6));

},'updateSpriteFrame':function(_0x2c2c15){
this['playerX']=_0x2c2c15,_0x2c2c15=(this['offset']-_0x2c2c15)/0.8,0x1<_0x2c2c15?_0x2c2c15=0x1:-0x1>_0x2c2c15&&(_0x2c2c15=-0x1),this['currentFrame']=0x0==_0x2c2c15?0x5:0x0>_0x2c2c15?0x5-Math['floor'](0x4*Math['abs'](_0x2c2c15)):0x5+Math['floor'](0x4*Math['abs'](_0x2c2c15)),this['offset']<this['targetOffset']?(this['currentFrame']-=0x1,0x0>this['currentFrame']&&(this['currentFrame']=0x0)):this['offset']>this['targetOffset']&&(this['currentFrame']+=0x1,0xa<this['currentFrame']&&(this['currentFrame']=0xa));

},'draw':function(){
this['parent']();

},'check':function(_0x349d90){
_0x349d90 instanceof EntityCollectible||(this['collided']=!0x0,_0x349d90['pos']['y']>this['pos']['y']+this['size']['y']-0x64?(this['slowDown'](_0x349d90['currentSpeed']),this['currentCollisionSide']=this['CollisionSide']['FRONT']):_0x349d90['pos']['y']+_0x349d90['size']['y']-0xa<this['pos']['y']?this['currentCollisionSide']=this['CollisionSide']['BACK']:this['horizontalCollision']());

},'checkPlayer':function(){
ig['game']['player']&&(this['isVisible']=this['pos']['y']+this['size']['y']>ig['game']['player']['pos']['y']+ig['game']['player']['size']['y']?!0x0:!0x1);

},'horizontalCollision':function(){
this['changingLane']&&(this['targetOffset']=this['offset'],this['resetChangeLaneHandler']());

},'increase':function(_0x41286d,_0x32ef2a){
return _0x41286d+_0x32ef2a;

},'speedUp':function(){
this['speedUpEnabled']=!0x0,this['maxSpeed']=this['baseMaxSpeed']*this['speedUpSpeedMultiplier'],this['accel']=this['baseAccel']*this['speedUpSpeedMultiplier'],this['speedUpTimer']['reset']();

},'getSegment':function(){
return this['currentSegment'];

},'setSegment':function(_0x501bf6){
this['currentSegment']=_0x501bf6,this['currentSegment']['cars']['push'](this);

},'updateSegment':function(_0x155e10){
this['currentSegment']['cars']['splice'](this['currentSegment']['cars']['indexOf'](this),0x1),this['currentSegment']=_0x155e10,this['currentSegment']['cars']['push'](this);

},'setFrontSegment':function(_0x5d4787){
this['frontSegment']=_0x5d4787;

},'setRearSegment':function(_0x5baff2){
this['rearSegment']=_0x5baff2;

},'getSegmentIndex':function(){
return this['currentSegment']['index'];

},'finish':function(){
this['finished']=!0x0;

},'setFinishTime':function(_0x581667){
this['finishTime']=_0x581667;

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
'init':function(_0xc8ffef,_0x72b89c,_0x4e007e){
this['parent'](_0xc8ffef,_0x72b89c,_0x4e007e),this['initProps'](_0x4e007e);

},'initProps':function(_0x31aa58){
this['ctx']=_0x31aa58['ctxt'],this['zIndex']=ig['game']['entitiesZIndex']['Game'],this['size']={
'x':this['image']['width'],'y':this['image']['height']
},this['z']=_0x31aa58['z'],this['offsetX']=_0x31aa58['offset'],this['offsetY']=0x64,this['percent']=0x0,this['scale']=0.5,this['alpha']=0.75,this['duration']=0.2,this['smokeTimer']=new ig['Timer'](this['duration']),this['maxSpeed']=this['baseMaxSpeed']=_0x31aa58['maxSpeed'],this['animating']=!0x0,this['paused']=!0x1;

},'reset':function(_0xbc4c8d,_0xfe32ac){
this['z']=_0xbc4c8d,this['offsetX']=_0xfe32ac,this['alpha']=0.75,this['animating']=!0x0,this['smokeTimer']['reset'](),this['paused']=!0x1;

},'movementUpdate':function(){
this['z']+=ig['system']['tick']*this['maxSpeed'];

},'curveUpdate':function(_0x42d390,_0x48ce01){
this['roadPosX']-=_0x42d390*_0x48ce01*(this['currentSpeed']/this['baseMaxSpeed']);

},'update':function(){
this['parent'](),this['animating']&&(0x0>this['smokeTimer']['delta']()?this['alpha']=0.75*(-this['smokeTimer']['delta']()/this['duration']):(this['alpha']=0x0,this['stop']()));

},'stop':function(){
this['animating']=!0x1,this['callbackReturnSmoke'](this);

},'getCurrentSpeed':function(){

},'getSpeed':function(){
return this['currentSpeed'];

},'accelerationUpdate':function(){
this['currentSpeed']<this['maxSpeed']?(this['currentSpeed']=this['acceleration'](this['currentSpeed'],this['accel'],ig['system']['tick']),this['currentSpeed']=this['limit'](this['currentSpeed'],0x0,this['maxSpeed'])):this['currentSpeed']>this['maxSpeed']&&(this['currentSpeed']=this['acceleration'](this['currentSpeed'],0.5*-this['accel'],ig['system']['tick']));

},'acceleration':function(_0x581565,_0x4c011f,_0x5f47ec){
return _0x581565+_0x4c011f*_0x5f47ec;

},'limit':function(_0x46ef1d,_0x4a8d34,_0x370570){
return Math['max'](_0x4a8d34,Math['min'](_0x46ef1d,_0x370570));

},'updateSpriteFrame':function(_0x4e42b2){
_0x4e42b2=(this['offset']-_0x4e42b2)/0.8,0x1<_0x4e42b2?_0x4e42b2=0x1:-0x1>_0x4e42b2&&(_0x4e42b2=-0x1),this['currentFrame']=0x0==_0x4e42b2?0x5:0x0>_0x4e42b2?0x5-Math['floor'](0x4*Math['abs'](_0x4e42b2)):0x5+Math['floor'](0x4*Math['abs'](_0x4e42b2));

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
},'init':function(_0x4e93af,_0x329274,_0x2c4b6d){
this['parent'](_0x4e93af,_0x329274,_0x2c4b6d),this['buttonHomeImage']=ig['game']['images']['buttonHome'],this['buttonRetryImage']=ig['game']['images']['buttonRetry'],this['currentPauseInput']=null,this['callbackHome']=this['callbackHome']['bind'](this),this['callbackRetry']=this['callbackRetry']['bind'](this),this['buttonHome']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonHomeImage'],'clickImage':null,'callback':this['callbackHome'],'zIndex':this['zIndex']+0x2
}),this['buttonHome']['pos']['x']=this['containerPos']['x']+0.75*this['size']['x']-0.5*this['buttonHome']['size']['x'],this['buttonHome']['pos']['y']=this['containerPos']['y']+0.84*this['size']['y']-0.5*this['buttonHome']['size']['y'],this['buttonRetry']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonRetryImage'],'clickImage':null,'callback':this['callbackRetry'],'zIndex':this['zIndex']+0x2
}),this['buttonRetry']['pos']['x']=this['containerPos']['x']+0.25*this['size']['x']-0.5*this['buttonRetry']['size']['x'],this['buttonRetry']['pos']['y']=this['containerPos']['y']+0.84*this['size']['y']-0.5*this['buttonRetry']['size']['y'],this['buttonHome']['enable'](!0x1),this['buttonRetry']['enable'](!0x1),this['transition']=!0x1,this['transitionAlpha']=0x0,this['textFormat']={
'align':'center','font':'40px\x20roboto','fillStyle':'white','text':_STRINGS['Settings']['Header2'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.5*this['size']['y']
};

},'resize':function(){
this['parent']();

},'update':function(){
this['killed']||(this['buttonHome']['offsetY']=this['pos']['y'],this['buttonRetry']['offsetY']=this['pos']['y'],this['buttonHome']['alpha']=this['alpha'],this['buttonRetry']['alpha']=this['alpha']),this['parent']();

},'updateButton':function(){
if(!this['killed']){
this['parent']();
var _0x2d8bc6=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
this['buttonHome']['updateButtonScaling'](_0x2d8bc6,_0x2d8bc6),this['buttonRetry']['updateButtonScaling'](_0x2d8bc6,_0x2d8bc6);
var _0x19d5aa=ig['system']['height']/0x2,_0x162792=ig['system']['width']/0x2;
this['buttonHome']['pos']['x']=_0x162792+0x78*_0x2d8bc6-0.5*this['buttonHome']['size']['x'],this['buttonHome']['pos']['y']=_0x19d5aa+0x96*_0x2d8bc6,this['buttonRetry']['pos']['x']=_0x162792-0x78*_0x2d8bc6-0.5*this['buttonRetry']['size']['x'],this['buttonRetry']['pos']['y']=_0x19d5aa+0x96*_0x2d8bc6;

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
'init':function(_0x2aa39c,_0x2b9f77,_0x475146){
this['parent'](_0x2aa39c,_0x2b9f77,_0x475146),this['initProps']();

},'initProps':function(){
this['enabled']=!0x0,this['paused']=!0x1,this['alpha']=0x1,this['cw']=ig['system']['width'],this['ch']=ig['system']['height'],this['numberOfLines']=0x1e,this['minLife']=0x1f4,this['maxLife']=0x384,this['minSpeed']=0x2,this['maxSpeed']=0x4,this['minAlpha']=0.25,this['maxAlpha']=0x1,this['minSize']=0x14,this['maxSize']=0x28,this['minInRad']=0xc8,this['maxInRad']=0x190,this['fillColor']='rgb(255,\x20255,\x20255)',this['lines']=[];
for(var _0x4607f4=0x0;
_0x4607f4<this['numberOfLines'];
_0x4607f4++){
var _0x27f21f=this['createLineObject']();
_0x27f21f['xx']=Math['cos'](_0x27f21f['angle']),_0x27f21f['xy']=Math['sin'](_0x27f21f['angle']),this['lines']['push'](_0x27f21f);

}this['midPoint']={
'x':0.5*this['cw'],'y':0.5*this['ch']
};

},'update':function(){
this['parent'](),this['midPoint']={
'x':0.5*ig['system']['width'],'y':0.5*ig['system']['height']
};
for(var _0x3afe95=0x0;
_0x3afe95<this['lines']['length'];
_0x3afe95++)this['updateLine'](this['lines'][_0x3afe95]),0.1>this['lines'][_0x3afe95]['alpha']&&this['resetLine'](this['lines'][_0x3afe95]);

},'draw':function(){
this['parent']();
if(this['enabled']){
var _0x218cee=ig['system']['context'];
_0x218cee['fillStyle']=this['fillColor'];
for(var _0x58f608=0x0;
_0x58f608<this['lines']['length'];
_0x58f608++)this['drawLine'](_0x218cee,this['lines'][_0x58f608]);
_0x218cee['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),_0x218cee['globalAlpha']=0x1;

}
},'updateLine':function(_0x3ce637){
this['paused']||(_0x3ce637['curLife']-=_0x3ce637['speed'],_0x3ce637['inRadius']+=0x4*_0x3ce637['speed'],_0x3ce637['alpha']*=_0x3ce637['curLife']/_0x3ce637['life'],_0x3ce637['size']*=_0x3ce637['curLife']/_0x3ce637['life']);

},'drawLine':function(_0x49ca62,_0x47615b){
_0x49ca62['setTransform'](_0x47615b['xx'],_0x47615b['xy'],-_0x47615b['xy'],_0x47615b['xx'],this['midPoint']['x'],this['midPoint']['y']),_0x49ca62['scale'](ig['responsive']['scaleY'],ig['responsive']['scaleY']),_0x49ca62['beginPath'](),_0x49ca62['moveTo'](0x0,_0x47615b['inRadius']),_0x49ca62['lineTo'](_0x47615b['size'],_0x47615b['outRadius']),_0x49ca62['lineTo'](-_0x47615b['size'],_0x47615b['outRadius']),_0x49ca62['globalAlpha']=_0x47615b['alpha']*this['alpha'],_0x49ca62['fill']();

},'rand':function(_0x1d7d4a,_0x2cdfa4){
return _0x1d7d4a+Math['random']()*(_0x2cdfa4-_0x1d7d4a);

},'createLineObject':function(){
var _0x33a40f=this['rand'](this['minLife'],this['maxLife']);
return{
'speed':this['rand'](this['minSpeed'],this['maxSpeed']),'life':_0x33a40f,'curLife':_0x33a40f,'alpha':this['rand'](this['minAlpha'],this['maxAlpha']),'angle':Math['PI']*this['rand'](0x0,0x2),'size':this['rand'](this['minSize'],this['maxSize']),'inRadius':this['rand'](this['minInRad'],this['maxInRad']),'outRadius':this['cw']
};

},'resetLine':function(_0x5421e1){
var _0x32a15c=this['rand'](this['minLife'],this['maxLife']);
_0x5421e1['speed']=this['rand'](this['minSpeed'],this['maxSpeed']),_0x5421e1['life']=_0x32a15c,_0x5421e1['curLife']=_0x32a15c,_0x5421e1['alpha']=this['rand'](this['minAlpha'],this['maxAlpha']),_0x5421e1['angle']=Math['PI']*this['rand'](0x0,0x2),_0x5421e1['size']=this['rand'](this['minSize'],this['maxSize']),_0x5421e1['inRadius']=this['rand'](this['minInRad'],this['maxInRad']),_0x5421e1['outRadius']=this['cw'],_0x5421e1['xx']=Math['cos'](_0x5421e1['angle']),_0x5421e1['xy']=Math['sin'](_0x5421e1['angle']);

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
},'alpha':0x1,'init':function(_0x32cb09,_0x1ac42b,_0x5d0fc1){
this['parent'](_0x32cb09,_0x1ac42b,_0x5d0fc1),_0x5d0fc1&&(this['callbackPressed']=_0x5d0fc1['callbackPressed'],this['callbackReleased']=_0x5d0fc1['callbackReleased']),this['size']=_0x5d0fc1['size'];

},'setIgnorePause':function(_0x29aa6b){
this['ignorePause']=_0x29aa6b;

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
'init':function(_0x5a3019,_0xcc547c,_0x441ddd){
this['parent'](_0x5a3019,_0xcc547c,_0x441ddd),this['image']=ig['game']['images']['tutorialImage'],this['callbackRemoveTutorial']=_0x441ddd['callbackRemoveTutorial'],this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['scale']=0.5,this['alpha']=0x1,this['rotation']=0.02*-Math['PI'],this['size']={
'x':this['image']['width'],'y':this['image']['height']
},this['halfSize']={
'x':0.5*this['image']['width']|0x0,'y':0.5*this['image']['height']|0x0
};

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
if(!(ig['ua']['mobile']||0x0==this['alpha'])){
var _0x2102b4=Math['cos'](this['rotation'])*this['scale'],_0x53c26f=Math['sin'](this['rotation'])*this['scale'];
ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['setTransform'](_0x2102b4,_0x53c26f,-_0x53c26f,_0x2102b4,this['pos']['x']+this['halfSize']['x']|0x0,this['pos']['y']+this['halfSize']['y']|0x0),this['image']['draw'](-this['halfSize']['x'],-this['halfSize']['y']),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),ig['system']['context']['globalAlpha']=0x1;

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
'init':function(_0xc86d0,_0x198c6f,_0x4ad0bf){
this['parent'](_0xc86d0,_0x198c6f,_0x4ad0bf),this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['scale']=0.5,this['alpha']=0x0,this['callbackReadySetGoAnimationCompleted']=_0x4ad0bf['callbackReadySetGoAnimationCompleted'],this['initProps']();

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
'align':'center','font':'100px\x20entsani','fillStyle':'#ffffff','text':_STRINGS['Game']['Ready'],'x':0x0,'y':0x0,'lineWidth':0xa,'strokeStyle':'#011B3B','strokeOffset':{
'x':0x0,'y':0x0
}
},this['textFormat']={
'align':'center','font':'100px\x20entsani','fillStyle':'#505152','text':_STRINGS['Game']['Ready'],'x':0x0,'y':0x0,'lineWidth':0xa,'strokeStyle':'#ffffff','strokeOffset':{
'x':0x0,'y':0x0
}
};

},'update':function(){
this['parent'](),this['pos']['x']=ig['system']['width']/0x2,this['pos']['y']=0.4*ig['system']['height'];

},'draw':function(){
this['parent']();
if(0x0!=this['alpha']){
var _0x35ad2c=2.15<ig['responsive']['scaleY']?2.15:ig['responsive']['scaleY'];
ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['setTransform'](this['scale'],0x0,0x0,this['scale'],this['pos']['x']+this['textFormat']['x']|0x0,this['pos']['y']+this['textFormat']['y']|0x0),ig['system']['context']['scale'](_0x35ad2c,_0x35ad2c),this['drawText'](this['textFormatShadow']),this['drawText'](this['textFormat']),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),ig['system']['context']['globalAlpha']=0x1;

}
},'drawText':function(_0x66a9d3){
ig['system']['context']['save'](),ig['system']['context']['textAlign']=_0x66a9d3['align'],ig['system']['context']['font']=_0x66a9d3['font'],ig['system']['context']['fillStyle']=_0x66a9d3['fillStyle'],ig['system']['context']['lineWidth']=_0x66a9d3['lineWidth'],ig['system']['context']['strokeStyle']=_0x66a9d3['strokeStyle'],ig['system']['context']['strokeText'](_0x66a9d3['text'],_0x66a9d3['strokeOffset']['y']|0x0,_0x66a9d3['strokeOffset']['y']|0x0),ig['system']['context']['fillText'](_0x66a9d3['text'],0x0,0x0),ig['system']['context']['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.fuel-indicator')['requires']('impact.entity')['defines'](function(){
EntityFuelIndicator=ig['Entity']['extend']({
'size':{
'x':0x0,'y':0x0
},'init':function(_0x2853ae,_0x19a2db,_0x1eb754){
this['parent'](_0x2853ae,_0x19a2db,_0x1eb754),this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['animPercent']=this['percent']=this['alpha']=this['scale']=0x1,this['animSpeed']=0.3,this['resize']();

},'resize':function(){
var _0x1c9d42=ig['responsive']['scaleY'];
this['pos']['x']=ig['system']['width']/0x2,this['pos']['y']=0x3c*_0x1c9d42,this['maxResponsiveScale']=_0x1c9d42;

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'updatePercent':function(_0x250c1e){
this['percent']=_0x250c1e;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.game-over')['requires']('impact.entity','game.entities.buttons.button-generic')['defines'](function(){
EntityGameOver=ig['Entity']['extend']({
'GameOverInputs':{
'RETRY':0x0,'HOME':0x1
},'init':function(_0x5a6f67,_0x51b995,_0x34a1d3){
this['parent'](_0x5a6f67,_0x51b995,_0x34a1d3),this['container']=ig['game']['images']['popup'],this['buttonRetryImage']=ig['game']['images']['buttonRetry'],this['buttonHomeImage']=ig['game']['images']['buttonHome'],this['grid']=ig['game']['images']['grid'],this['score']=_0x34a1d3['score'],this['unitSymbol']=_0x34a1d3['unitSymbol'],this['callbackRetry']=this['callbackRetry']['bind'](this),this['callbackHome']=this['callbackHome']['bind'](this),this['animateInCompleted']=this['animateInCompleted']['bind'](this),this['animateOutCompleted']=this['animateOutCompleted']['bind'](this),this['highScore']=ig['game']['load']('highScore');
if(null==this['highScore']||this['highScore']<this['score'])this['highScore']=this['score'],ig['game']['save']('highScore',this['highScore']);
this['currentGameOverInput']=null,this['zIndex']=ig['game']['entitiesZIndex']['Popup']+0xa,this['size']={
'x':this['container']['width'],'y':this['container']['height']
},this['containerPos']={
'x':0.5*ig['system']['width']-0.5*this['size']['x'],'y':0.5*ig['system']['height']-0.5*this['size']['y']
},this['alpha']=0x0,this['transition']=this['killed']=!0x1,this['transitionAlpha']=0x0,this['textFormat']={
'align':'center','font':'40px\x20roboto','fillStyle':'white','text':_STRINGS['Results']['GameOver'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.5*this['size']['y']
},this['scoreTextFormat']={
'align':'center','font':'34px\x20roboto','fillStyle':'#8b8b8b','text':_STRINGS['Results']['Score'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.34*this['size']['y']
},this['scoreValTextFormat']={
'align':'center','font':'60px\x20roboto','fillStyle':'white','text':this['score']['toLocaleString']()+'\x20'+this['unitSymbol'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.47*this['size']['y']
},this['bestTextFormat']={
'align':'center','font':'34px\x20roboto','fillStyle':'#8b8b8b','text':_STRINGS['Results']['Best'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.58*this['size']['y']
},this['bestValTextFormat']={
'align':'center','font':'60px\x20roboto','fillStyle':'white','text':this['highScore']['toLocaleString']()+'\x20'+this['unitSymbol'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.68*this['size']['y']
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
},this['textFormat']['x']=this['containerPos']['x']+0.5*this['size']['x'],this['textFormat']['y']=0.42*-this['container']['height'],this['scoreTextFormat']['x']=this['containerPos']['x']+0.5*this['size']['x'],this['scoreTextFormat']['y']=0.2*-this['container']['height'],this['scoreValTextFormat']['x']=this['containerPos']['x']+0.5*this['size']['x'],this['scoreValTextFormat']['y']=0.09*-this['container']['height']-0x5,this['bestTextFormat']['x']=this['containerPos']['x']+0.5*this['size']['x'],this['bestTextFormat']['y']=0.04*this['container']['height']+0x14,this['bestValTextFormat']['x']=this['containerPos']['x']+0.5*this['size']['x'],this['bestValTextFormat']['y']=0.14*this['container']['height']+0x12,this['updateButton'](),this['buttonRetry']['offsetY']=this['pos']['y'],this['buttonRetry']['alpha']=this['alpha'],this['buttonHome']['offsetY']=this['pos']['y'],this['buttonHome']['alpha']=this['alpha']);

},'initGradient':function(){
this['gradient']=ig['system']['context']['createRadialGradient'](0.5*ig['system']['width'],0.5*ig['system']['height'],0.3*ig['system']['height'],0.5*ig['system']['width'],0.5*ig['system']['height'],ig['system']['height']),this['gradient']['addColorStop'](0x0,'rgba(0,\x200,\x200,\x200)'),this['gradient']['addColorStop'](0x1,'rgba(0,\x200,\x200,\x200.8)');

},'updateButton':function(){
var _0x150e4a=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
this['buttonHome']['updateButtonScaling'](_0x150e4a,_0x150e4a),this['buttonRetry']['updateButtonScaling'](_0x150e4a,_0x150e4a);
var _0x3c050a=ig['system']['height']/0x2,_0x478747=0x3c*_0x150e4a;
this['buttonHome']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-_0x478747-0.5*this['buttonHome']['size']['x']-0x19,this['buttonHome']['pos']['y']=_0x3c050a+0x96*_0x150e4a,this['buttonRetry']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']+_0x478747-0.5*this['buttonRetry']['size']['x']+0x19,this['buttonRetry']['pos']['y']=_0x3c050a+0x96*_0x150e4a;

},'drawText':function(_0x19baea){
ig['system']['context']['save'](),ig['system']['context']['textAlign']=_0x19baea['align'],ig['system']['context']['textBaseline']='middle',ig['system']['context']['font']=_0x19baea['font'],ig['system']['context']['fillStyle']=_0x19baea['fillStyle'],ig['system']['context']['fillText'](_0x19baea['text'],0x0,_0x19baea['y']),ig['system']['context']['restore']();

},'drawContainer':function(_0x552b43){
var _0x186046=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
_0x552b43['translate'](this['pos']['x']+this['containerPos']['x']+this['container']['width']/0x2,this['pos']['y']+this['containerPos']['y']+this['container']['height']/0x2),_0x552b43['scale'](_0x186046,_0x186046),this['container']['draw'](-this['container']['width']/0x2,-this['container']['height']/0x2);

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

},'init':function(_0x513d46,_0x2fd0f2,_0xdaed37){
this['parent'](_0x513d46,_0x2fd0f2,_0xdaed37),this['initProps'](_0xdaed37),this['speedUpTimer']=new ig['Timer'](this['speedUpLimit']);

},'initProps':function(_0x17ab36){
this['ctx']=_0x17ab36['ctxt'],this['collected']=!0x1,this['currentSpriteFrame']=this['collectibleImage'],this['zIndex']=ig['game']['entitiesZIndex']['Game'],this['frameSize']={
'x':0x104,'y':0xf4
},this['spriteColumnCount']=0x6,this['animFrame']=this['currentFrame']=0x0,this['animSpeed']=0xa,this['maxFrame']=0xc,this['currentSegment']=null,this['baseLength']=0x64,this['baseWidth']=0x1e,this['length']=this['baseLength'],this['width']=this['baseWidth'],this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
},this['z']=_0x17ab36['z'],this['percent']=0.5,this['scale']=0.4,this['scaleSize']={
'x':this['frameSize']['x']*this['scale'],'y':this['frameSize']['y']*this['scale']
},this['paused']=!0x1;

},'updateCollisionBox':function(_0xdc3f3c){
this['length']=this['baseLength']*_0xdc3f3c,this['width']=this['baseWidth']*_0xdc3f3c,this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
};

},'pause':function(){
this['paused']=!0x0;

},'resume':function(){
this['paused']=!0x1;

},'updateHitbox':function(_0x45a71c){
this['x']=0.5*ig['system']['width']+0.2*this['offset']*ig['game']['road']['roadWidth'],this['pos']['x']=this['x']-this['halfWidth'],this['pos']['y']=this['z']%_0x45a71c;

},'update':function(){
this['parent'](),!this['collected']&&!this['paused']&&(this['animFrame']+=this['animSpeed']*ig['system']['tick'],this['animFrame']>=this['maxFrame']&&(this['animFrame']-=this['maxFrame']),this['currentFrame']=Math['floor'](this['animFrame']));

},'getSegment':function(){
return this['currentSegment'];

},'setSegment':function(_0x5d31f2){
this['currentSegment']=_0x5d31f2,this['currentSegment']['collectibles']['push'](this);

},'updateSegment':function(_0x12283e){
this['currentSegment']['cars']['splice'](this['currentSegment']['cars']['indexOf'](this),0x1),this['currentSegment']=_0x12283e,this['currentSegment']['cars']['push'](this);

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
'init':function(_0x595a1d,_0x44ed14,_0x102de7){
this['parent'](_0x595a1d,_0x44ed14,_0x102de7),_0x102de7&&(this['character']=_0x102de7['character']),this['ctx']=ig['system']['context'],this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['containerImage']=ig['game']['images']['distanceContainer'],this['containerImageHandler']=new ig['ImageHandler']({
'image':this['containerImage'],'zIndex':this['zIndex'],'scalePoints':new Vector2(0x1c2,0x0)
}),this['alpha']=this['scale']=0x1,this['pos']=new Vector2(0x14,0x14),this['currentDistance']=0x0,this['currentConvertUnit']='miles',this['unitSymbol']=_STRINGS['Game']['UnitDistance'][this['currentConvertUnit']]['unit'],this['distanceText']='0.00\x20'+this['unitSymbol'];

},'update':function(){
this['parent']();

},'isVisible':!0x0,'draw':function(){
!0x1!=this['isVisible']&&(this['parent'](),this['ctx']['save'](),this['ctx']['globalAlpha']=this['alpha'],this['containerImageHandler']['draw'](this['pos']),this['drawTexts'](),this['ctx']['restore']());

},'drawTexts':function(){
var _0x42a174=this['containerImageHandler'];
this['ctx']['save'](),this['ctx']['scale'](_0x42a174['respondScale'],_0x42a174['respondScale']),ig['CanvasElements']['drawText']({
'globalAlpha':this['alpha'],'text':_STRINGS['Game']['Distance'],'fontSize':0xf,'fillStyle':'white','fontFamily':'roboto','position':new Vector2(this['pos']['x']+this['containerImage']['width']/0x2+0xa,this['pos']['y']+0xe),'initDraw':function(_0x191818,_0x24bbcf){
_0x191818['translate'](-_0x24bbcf['size']['x']/0x2,0x0);

}['bind'](this)
},this['ctx']),ig['CanvasElements']['drawText']({
'globalAlpha':this['alpha'],'text':this['distanceText'],'fontSize':0x19,'fillStyle':'white','fontFamily':'roboto','position':new Vector2(this['pos']['x']+this['containerImage']['width']/0x2,this['pos']['y']+0x32),'initDraw':function(_0x1de28e,_0x17f750){
_0x1de28e['translate'](-_0x17f750['size']['x']/0x2,0x0);

}['bind'](this)
},this['ctx']),this['ctx']['restore']();

},'updateDistance':function(_0x3d5c8a){
_0x3d5c8a!=this['currentDistance']&&(this['currentDistance']=_0x3d5c8a,this['distanceText']=this['convertUnit'](this['currentConvertUnit']));

},'convertUnit':function(_0xd838e5){
_0xd838e5=_STRINGS['Game']['UnitDistance'][_0xd838e5]['conversion'];
var _0x2419e0=(this['currentDistance']/_0xd838e5)['toFixed'](0x2);
return this[this['unitSymbol']]=99.99>=_0x2419e0?_0x2419e0:Math['round'](this['currentDistance']/_0xd838e5)['toLocaleString'](),this['distanceText']=this[this['unitSymbol']]+'\x20'+this['unitSymbol'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.rv-prompt')['requires']('impact.entity','game.entities.buttons.button-generic')['defines'](function(){
EntityRVPrompt=ig['Entity']['extend']({
'GameOverInputs':{
'YES':0x0,'NO':0x1
},'init':function(_0x16a6e6,_0xff5038,_0x3da78e){
this['parent'](_0x16a6e6,_0xff5038,_0x3da78e),this['callbackRVPrompt']=_0x3da78e['callbackRVPrompt'],this['callbackYes']=this['callbackYes']['bind'](this),this['callbackNo']=this['callbackNo']['bind'](this),this['animateInCompleted']=this['animateInCompleted']['bind'](this),this['animateOutCompleted']=this['animateOutCompleted']['bind'](this),this['currentGameOverInput']=null,this['zIndex']=ig['game']['entitiesZIndex']['Popup']+0xa,this['size']={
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
var _0x5887dc=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
this['buttonNo']['updateButtonScaling'](_0x5887dc,_0x5887dc),this['buttonYes']['updateButtonScaling'](_0x5887dc,_0x5887dc);
var _0x16e340=ig['system']['height']/0x2;
this['buttonYes']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonYes']['size']['x'],this['buttonYes']['pos']['y']=_0x16e340-0x32*_0x5887dc,this['buttonNo']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonNo']['size']['x'],this['buttonNo']['pos']['y']=_0x16e340+0x32*_0x5887dc;

},'drawText':function(_0x18e8fa){
ig['system']['context']['textAlign']=_0x18e8fa['align'],ig['system']['context']['textBaseline']='middle',ig['system']['context']['font']=_0x18e8fa['font'],ig['system']['context']['fillStyle']=_0x18e8fa['fillStyle'],ig['system']['context']['fillText'](_0x18e8fa['text'],0x0,_0x18e8fa['y']);

},'drawContainer':function(_0x174c51){
var _0x4a44da=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
_0x174c51['translate'](this['pos']['x']+this['containerPos']['x']+this['container']['width']/0x2,this['pos']['y']+this['containerPos']['y']+this['container']['height']/0x2),_0x174c51['scale'](_0x4a44da,_0x4a44da),this['container']['draw'](-this['container']['width']/0x2,-this['container']['height']/0x2);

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
'init':function(_0x429785,_0x3aa1f3,_0x13cd7d){
this['parent'](_0x429785,_0x3aa1f3,_0x13cd7d),this['zIndex']=ig['game']['entitiesZIndex']['RVMessage'],this['callbackRVMessage']=_0x13cd7d['callbackRVMessage'],this['animateInCompleted']=this['animateInCompleted']['bind'](this),this['animateOutCompleted']=this['animateOutCompleted']['bind'](this),this['successful']=_0x13cd7d['successful'],this['animateOutDelay']=0x2,this['textFormat']={
'align':'center','font':'52px\x20roboto','fillStyle':'#053AEC','text':this['successful']?_STRINGS['RewardedVideo']['Successful']:_STRINGS['RewardedVideo']['NotAvailable'],'x':0.5*ig['system']['width'],'y':0.5*ig['system']['height'],'lineWidth':0x3,'strokeStyle':'#ffffff','strokeOffset':{
'x':0x0,'y':0x0
}
},this['alpha']=0x0,ig['game']['sortEntitiesDeferred'](),this['animateIn']();

},'draw':function(){
this['killed']||(ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['fillStyle']='rgba(0,\x200,\x200,\x200.2)',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['drawText'](this['textFormat']),ig['system']['context']['globalAlpha']=0x1);

},'update':function(){
this['parent'](),this['textFormat']['x']=ig['system']['width']/0x2,this['textFormat']['y']=ig['system']['height']/0x2;

},'drawText':function(_0x203a26){
var _0x5201f4=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
ig['system']['context']['save'](),ig['system']['context']['translate'](this['pos']['x']+_0x203a26['x'],this['pos']['y']+_0x203a26['y']),ig['system']['context']['scale'](_0x5201f4,_0x5201f4),ig['system']['context']['textAlign']=_0x203a26['align'],ig['system']['context']['font']=_0x203a26['font'],ig['system']['context']['textBaseline']='middle',ig['system']['context']['fillStyle']=_0x203a26['fillStyle'],ig['system']['context']['lineWidth']=_0x203a26['lineWidth'],ig['system']['context']['strokeStyle']=_0x203a26['strokeStyle'],ig['system']['context']['strokeText'](_0x203a26['text'],_0x203a26['strokeOffset']['y']|0x0,_0x203a26['strokeOffset']['y']|0x0),ig['system']['context']['fillText'](_0x203a26['text'],0x0,0x0),ig['system']['context']['restore']();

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
'init':function(_0x4ad87e,_0x3dcdcf,_0x2fe306){
this['parent'](_0x4ad87e,_0x3dcdcf,_0x2fe306),this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['scale']=0x1,this['alpha']=0x0,this['startBlinkAnim']=this['startBlinkAnim']['bind'](this),this['continueBlinkAnim1']=this['continueBlinkAnim1']['bind'](this),this['continueBlinkAnim2']=this['continueBlinkAnim2']['bind'](this),this['textFormat']={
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

},'drawText':function(_0x6dc667){
ig['system']['context']['setTransform'](this['scale'],0x0,0x0,this['scale'],this['pos']['x']+this['offset']['x']+_0x6dc667['x']|0x0,this['pos']['y']+this['offset']['y']+_0x6dc667['y']|0x0),ig['system']['context']['scale'](this['maxResponsiveScale'],this['maxResponsiveScale']),ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['textAlign']=_0x6dc667['align'],ig['system']['context']['font']=_0x6dc667['font'],ig['system']['context']['textBaseline']='middle',ig['system']['context']['fillStyle']=_0x6dc667['fillStyle'],ig['system']['context']['lineWidth']=_0x6dc667['lineWidth'],ig['system']['context']['strokeStyle']=_0x6dc667['strokeStyle'],ig['system']['context']['strokeText'](_0x6dc667['text'],_0x6dc667['x']+_0x6dc667['strokeOffset']['y']|0x0,_0x6dc667['y']+_0x6dc667['strokeOffset']['y']|0x0),ig['system']['context']['fillText'](_0x6dc667['text'],0x0,0x0),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),ig['system']['context']['globalAlpha']=0x1;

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
'init':function(_0xa4a44e,_0xd8cbfc,_0x1d03f4){
this['parent'](_0xa4a44e,_0xd8cbfc,_0x1d03f4);

},'initProps':function(_0x405c0e){
this['parent'](_0x405c0e),this['frameSize']={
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
},'init':function(_0x531da9,_0x314bb8,_0x346326){
this['parent'](_0x531da9,_0x314bb8,_0x346326),this['buttonPauseImage']=ig['game']['images']['buttonPause'],ig['game']['gameController']=this,this['bindFunctions'](),this['initProps'](),this['initGameCanvas'](),this['initEntities'](),this['gameTimer']=new ig['Timer'](0x0),this['resize']();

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
}),this['speedUpLines']['disable'](),this['fuelIndicator']=ig['game']['spawnEntity'](EntityFuelIndicator,0x0,0x0),this['fuelIndicator']['alpha']=0x0,this['distanceIndicator']=ig['game']['spawnEntity'](EntityDistanceIndicator,0x0,0x0,{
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
for(var _0xab7de0=[],_0x32327e=this['enemyCarStartingZ'],_0x1ed57d=this['enemyCarZIncrement'],_0x8f6eb1=0.95*this['road']['maxSpeed'],_0x1d6bef=0x0;
_0x1d6bef<this['numberOfEnemyCars'];
_0x1d6bef++)_0xab7de0['push'](_0x1d6bef+0x1);
for(_0x1d6bef=0x0;
_0x1d6bef<this['numberOfEnemyCars'];
_0x1d6bef++){
var _0x1adc80=Math['floor'](Math['random']()*_0xab7de0['length']),_0x1adc80=_0xab7de0['splice'](_0x1adc80,0x1)[0x0],_0x1adc80=ig['game']['spawnEntity'](EntityEnemy,0x0,0x0,{
'z':_0x32327e+_0x1d6bef*_0x1ed57d,'callbackSpawnSmoke':this['callbackSpawnSmoke'],'maxSpeed':_0x8f6eb1+0x0*_0x1d6bef,'offset':0x0==_0x1d6bef%0x2?-0.35:0.35,'carCount':_0x1adc80,'repositionCarToTheFront':this['repositionCarToTheFront'],'name':'\x20','totalLaps':0x0
});
_0x1adc80['setSegment'](this['road']['findSegment'](_0x1adc80['z'])),_0x1adc80['setFrontSegment'](this['road']['getFrontSegment'](_0x1adc80['getSegment']())),_0x1adc80['setRearSegment'](this['road']['getRearSegment'](_0x1adc80['getSegment']())),this['enemyCars']['push'](_0x1adc80);

}
},'isSpawnFuel':!0x1,'spawnFuel':function(_0x1bdd4a){
this['isSpawnFuel']=!this['isSpawnFuel'],!0x1!=this['isSpawnFuel']&&(_0x1bdd4a=ig['game']['spawnEntity'](EntityCollectibleFuel,0x0,0x0,{
'z':_0x1bdd4a*this['road']['segmentLength'],'offset':-0.5+Math['random'](),'callbackCollectibleCollected':this['callbackCollectibleFuelCollected']
}),_0x1bdd4a['setSegment'](this['road']['findSegment'](_0x1bdd4a['z'])),_0x1bdd4a['x']=0.5*ig['system']['width']+0.2*_0x1bdd4a['offset']*this['road']['roadWidth'],_0x1bdd4a['updateHitbox'](this['road']['trackLength']),this['collectibles']['push'](_0x1bdd4a));

},'initCarRankings':function(){
this['carRankings']=[];
for(var _0x26248e=0x0;
_0x26248e<this['enemyCars']['length'];
_0x26248e++)this['carRankings']['push'](this['enemyCars'][_0x26248e]);
this['carRankings']['push'](this['character']);

},'ready':function(){
this['parent'](),this['animateIn']();

},'startRace':function(){
this['enableButtons'](),this['character']['startAcceleration'](),this['character']['enableCollision'](),this['startEnemyCarsAcceleration'](),this['gameTimer']['reset']();

},'startEnemyCarsAcceleration':function(){
for(var _0x1783d1=0x0;
_0x1783d1<this['enemyCars']['length'];
_0x1783d1++)this['enemyCars'][_0x1783d1]['startAcceleration']();

},'pauseSmokes':function(){
for(var _0xf5b991=0x0;
_0xf5b991<this['smokes']['length'];
_0xf5b991++)this['smokes'][_0xf5b991]['pause']();

},'resumeSmokes':function(){
for(var _0x5876ee=0x0;
_0x5876ee<this['smokes']['length'];
_0x5876ee++)this['smokes'][_0x5876ee]['resume']();

},'pauseEnemyCars':function(){
for(var _0x3ad646=0x0;
_0x3ad646<this['enemyCars']['length'];
_0x3ad646++)this['enemyCars'][_0x3ad646]['pause']();

},'resumeEnemyCars':function(){
for(var _0x474dcb=0x0;
_0x474dcb<this['enemyCars']['length'];
_0x474dcb++)this['enemyCars'][_0x474dcb]['resume']();

},'pauseCollectibles':function(){
for(var _0x3302d0=0x0;
_0x3302d0<this['collectibles']['length'];
_0x3302d0++)this['collectibles'][_0x3302d0]['pause']();

},'resumeCollectibles':function(){
for(var _0x4ab57e=0x0;
_0x4ab57e<this['collectibles']['length'];
_0x4ab57e++)this['collectibles'][_0x4ab57e]['resume']();

},'checkCollision':function(){
this['character']['updateHitbox'](this['road']['trackLength']);
for(var _0x31432e=this['enemyCars']['length']-0x1;
0x0<=_0x31432e;
_0x31432e--)this['enemyCars'][_0x31432e]['updateHitbox'](this['road']['trackLength']);
if(!ig['game']['gameEnded']){
this['checkSpeedUpCollision'](this['character']['frontSegment']['speedUpData'],this['character']['roadPosX'])||this['checkSpeedUpCollision'](this['character']['rearSegment']['speedUpData'],this['character']['roadPosX']);
for(_0x31432e=this['enemyCars']['length']-0x1;
0x0<=_0x31432e;
_0x31432e--){
var _0x2a2fd7=this['enemyCars'][_0x31432e];
(this['checkSpeedUpCollision'](_0x2a2fd7['frontSegment']['speedUpData'],_0x2a2fd7['offset'])||this['checkSpeedUpCollision'](_0x2a2fd7['rearSegment']['speedUpData'],_0x2a2fd7['offset']))&&_0x2a2fd7['speedUp']();

}
}
},'checkSpeedUpCollision':function(_0x73d2e9,_0x1381af){
return _0x73d2e9['enabled']&&_0x73d2e9['minOffset']<=_0x1381af&&_0x73d2e9['maxOffset']>=_0x1381af?!0x0:!0x1;

},'spawnSmoke':function(_0x4f7adf,_0x64de43){
var _0x2fae72;
0x0>_0x4f7adf||(0x0==this['freeSmokes']['length']?_0x2fae72=ig['game']['spawnEntity'](EntitySmoke,0x0,0x0,{
'z':_0x4f7adf,'offset':_0x64de43,'callbackReturnSmoke':this['callbackReturnSmoke']
}):(_0x2fae72=this['freeSmokes']['pop'](),_0x2fae72['reset'](_0x4f7adf,_0x64de43)),this['road']['findSegment'](_0x2fae72['z'])['smokes']['push'](_0x2fae72),this['smokes']['push'](_0x2fae72));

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

},'callbackReturnSmoke':function(_0x2ec2d2){
var _0x2dfc6d=this['smokes']['indexOf'](_0x2ec2d2);
-0x1!=_0x2dfc6d&&this['smokes']['splice'](_0x2dfc6d,0x1);
var _0x37f497=this['road']['findSegment'](_0x2ec2d2['z']),_0x2dfc6d=_0x37f497['smokes']['indexOf'](_0x2ec2d2);
-0x1!=_0x2dfc6d&&_0x37f497['smokes']['splice'](_0x2dfc6d,0x1),this['freeSmokes']['push'](_0x2ec2d2);

},'update':function(){
this['parent'](),this['road']['updatePos'](),this['character']['updateProp'](this['road']),this['currentState']==this['GameState']['PLAYING']&&(this['shaking']&&(this['shakeIntensity']=this['currentShakeIntensitylimit']*Math['sin'](this['currentShakeTweenVal'])),this['carRankingUpdate'](),this['road']['updateCharacter'](this['character']),this['road']['updateTrack'](),this['updateDistance'](),this['updateEnemyCars'](),this['map']['updateCarPos'](this['road']['getPlayerSegmentCount'](),this['character']['roadPosX']),this['lensFlare']['updatePos'](this['character']['roadPosX'],this['road']['getPlayerY'](),this['road']['getRoadRotation']()),this['checkCollision'](),this['charFuelCheck']());

},'resize':function(){
this['cvst']['width']=ig['system']['width'],this['cvst']['height']=ig['system']['height'],this['road']['onResize'](),this['character']['onResize'](this['road']),this['tutorial']&&(this['tutorial']['pos']['x']=0.8*ig['system']['width']-0.5*this['tutorial']['size']['x'],this['tutorial']['pos']['y']=0.78*ig['system']['height']-0.5*this['tutorial']['size']['y']),this['updatePauseButtonSize'](),this['screenButton']['size']['x']=ig['system']['width'],this['screenButton']['size']['y']=ig['system']['height'];
for(var _0x59f2ee=0x0;
_0x59f2ee<this['collectibles']['length'];
_0x59f2ee++)this['collectibles'][_0x59f2ee]['updateHitbox'](this['road']['trackLength']);

},'updatePauseButtonSize':function(){
var _0x52331e=0x3<ig['responsive']['scaleY']?2.5:ig['responsive']['scaleY']-0.5,_0x52331e=0x2<ig['responsive']['scaleY']?1.7:ig['responsive']['scaleY']-0.3;
this['buttonPause']['updateButtonScaling'](_0x52331e,_0x52331e),this['buttonPause']['pos']['x']=ig['system']['width']-this['buttonPause']['size']['x']-0x23*_0x52331e,this['buttonPause']['pos']['y']=0x23*_0x52331e;

},'charFuelCheck':function(){
this['character']['noFuel']()&&!this['character']['isMoving']()&&this['endRace'](!0x0);

},'updateDistance':function(){
this['distanceIndicator']['updateDistance'](this['road']['getDistanceTravelledInMeters']());

},'carRankingUpdate':function(){
ig['game']['gameEnded']||(this['carRankings']['sort'](function(_0x2498e8,_0x405b2f){
return _0x405b2f['z']+this['road']['trackLength']-(_0x2498e8['z']+this['road']['trackLength']);

}['bind'](this)),this['character']['setRank'](this['carRankings']['indexOf'](this['character'])));

},'updateEnemyCars':function(){
for(var _0x121392=this['enemyCars']['length']-0x1;
0x0<=_0x121392;
_0x121392--){
var _0x2d7600=this['enemyCars'][_0x121392];
this['road']['enemyCarUpdate'](_0x2d7600),_0x2d7600['updateSpriteFrame'](this['character']['roadPosX']),!_0x2d7600['isAnimating']()&&_0x2d7600['z']<this['character']['z']-this['enemyCarDistanceAllowanceToRespawn']&&_0x2d7600['startAlphaAnimation']();

}
},'repositionCarToTheFront':function(_0x5ef5fb){
_0x5ef5fb['z']=this['carRankings'][0x0]['z']+this['enemyCarZIncrement'];

},'speedupLinesUpdate':function(){
var _0x3bd096=this['character']['getSpeedUpMaxPercentage']();
0x0==_0x3bd096&&this['speedUpLines']['enabled']?this['speedUpLines']['disable']():0x0<_0x3bd096&&(this['speedUpLines']['enabled']||this['speedUpLines']['enable'](),this['speedUpLines']['alpha']=_0x3bd096);

},'callbackDrawPlayer':function(){

},'draw':function(){
this['parent'](),this['ctxt']['clearRect'](0x0,0x0,this['cvst']['width'],this['cvst']['height']),this['road']['renderRoad'](this['character']['roadPosX']),this['lensFlare']['parentDraw'](this['ctxt']),this['drawGameCanvas']();

},'drawGameCanvas':function(){
var _0x1c3ccc=Math['cos'](this['rotation']),_0x4fd08f=Math['sin'](this['rotation']);
this['stretchLength']=0x32*(Math['floor'](ig['system']['width']/ ig['responsive']['originalWidth'])+0x1),this['canvasRotationPoint']['x']=ig['system']['width']/0x2,this['leftCanvasStretchData']={
'x':-this['canvasRotationPoint']['x']-this['stretchLength']+0x1,'y':-this['canvasRotationPoint']['y'],'width':this['stretchLength'],'height':ig['system']['height']
},this['rightCanvasStretchData']={
'x':ig['system']['width']-0x1-this['canvasRotationPoint']['x'],'y':-this['canvasRotationPoint']['y'],'width':ig['system']['width']+this['stretchLength'],'height':ig['system']['height'],'sx':ig['system']['width']-0x1
},this['bottomCanvasStretchData']={
'x':-this['canvasRotationPoint']['x'],'y':ig['system']['height']-0x1-this['canvasRotationPoint']['y'],'width':ig['system']['width'],'height':this['stretchLength'],'sy':ig['system']['height']-0x1
},this['topCanvasStretchData']={
'x':-this['canvasRotationPoint']['x'],'y':-this['stretchLength']+0x1-this['canvasRotationPoint']['y'],'width':ig['system']['width'],'height':this['stretchLength']
},ig['system']['context']['setTransform'](_0x1c3ccc,_0x4fd08f,-_0x4fd08f,_0x1c3ccc,ig['system']['width']/0x2+this['shakeIntensity'],ig['system']['height']+this['shakeIntensity']),ig['system']['context']['scale'](ig['responsive']['scaleY'],ig['responsive']['scaleY']),ig['system']['context']['setTransform'](_0x1c3ccc,_0x4fd08f,-_0x4fd08f,_0x1c3ccc,ig['system']['width']/0x2+this['shakeIntensity'],ig['system']['height']+this['shakeIntensity']),ig['system']['context']['scale'](ig['responsive']['scaleY'],ig['responsive']['scaleY']),ig['system']['context']['drawImage'](this['cvst'],0x0,0x0,0x1,ig['system']['height'],this['leftCanvasStretchData']['x'],this['leftCanvasStretchData']['y'],this['leftCanvasStretchData']['width'],this['leftCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],this['rightCanvasStretchData']['sx'],0x0,0x1,ig['system']['height'],this['rightCanvasStretchData']['x'],this['rightCanvasStretchData']['y'],this['rightCanvasStretchData']['width'],this['rightCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],0x0,0x1,ig['system']['width'],0x1,this['topCanvasStretchData']['x'],this['topCanvasStretchData']['y'],this['topCanvasStretchData']['width'],this['topCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],0x0,this['bottomCanvasStretchData']['sy'],ig['system']['width'],0x1,this['bottomCanvasStretchData']['x'],this['bottomCanvasStretchData']['y'],this['bottomCanvasStretchData']['width'],this['bottomCanvasStretchData']['height']),this['shaking']&&(ig['system']['context']['drawImage'](this['cvst'],0x0,0x0,0x1,0x1,this['leftCanvasStretchData']['x'],this['topCanvasStretchData']['y'],this['leftCanvasStretchData']['width'],this['topCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],this['rightCanvasStretchData']['sx'],0x0,0x1,0x1,this['rightCanvasStretchData']['x'],this['topCanvasStretchData']['y'],this['rightCanvasStretchData']['width'],this['topCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],0x0,this['bottomCanvasStretchData']['sy'],0x1,0x1,this['leftCanvasStretchData']['x'],this['bottomCanvasStretchData']['y'],this['leftCanvasStretchData']['width'],this['bottomCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],this['rightCanvasStretchData']['sx'],this['bottomCanvasStretchData']['sy'],0x1,0x1,this['rightCanvasStretchData']['x'],this['bottomCanvasStretchData']['y'],this['rightCanvasStretchData']['width'],this['bottomCanvasStretchData']['height'])),ig['system']['context']['drawImage'](this['cvst'],-ig['system']['width']/0x2,-this['canvasRotationPoint']['y']),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),0x0!=this['overlayAlpha']&&(ig['system']['context']['globalAlpha']=this['overlayAlpha'],ig['system']['context']['fillStyle']=this['grd'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['globalAlpha']=0x1);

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

},'callbackDebugUpdateRoadWidth':function(_0x34d106){
this['road']['debugUpdateRoadWidth'](_0x34d106),this['character']['gameRoadWidth']=this['road']['roadWidth'],this['character']['updateCollisionBox'](this['road']['roadWidth']/this['road']['baseRoadWidth']);
for(_0x34d106=0x0;
_0x34d106<this['enemyCars']['length'];
_0x34d106++)this['enemyCars'][_0x34d106]['updateCollisionBox'](this['road']['roadWidth']/this['road']['baseRoadWidth']);

},'callbackDebugUpdateCameraHeight':function(_0x36c5df){
this['road']['debugUpdateCameraHeight'](_0x36c5df),this['character']['gamePlayerZ']=this['road']['playerZ'];

},'callbackDebugUpdateDrawDistance':function(_0x4760b1){
this['road']['debugUpdateDrawDistance'](_0x4760b1);

},'callbackDebugUpdateFieldOfView':function(_0x33f21d){
this['road']['debugUpdateFieldofView'](_0x33f21d);

},'callbackDebugUpdateFogDensity':function(_0x462695){
this['road']['debugUpdateFogDensity'](_0x462695);

},'callbackRoadCurveUpdate':function(_0x8426ab,_0x5531c9){
this['character']['curveUpdate'](_0x8426ab,_0x5531c9);

},'endRace':function(_0x1c7263){
ig['game']['gameEnded']||(this['currentState']=this['GameState']['RACEENDED'],ig['game']['gameEnded']=!0x0,this['character']['stopCarLoopSFX'](),this['disableButtons'](),this['pause'](),_0x1c7263&&this['spawnGameOverScreen']());

},'callbackRVPrompt':function(_0x469b0f){
this['popupRVPrompt']['kill'](),this['popupRVPrompt']=null,_0x469b0f?ig['game']['showRewardedVideo']():(ig['game']['gameEnded']=!0x1,this['resume']());

},'callbackRVMessage':function(_0x448e8f){
this['popupRVMessage']['kill'](),this['popupRVMessage']=null,_0x448e8f?this['grantRVReward']():this['spawnGameOverScreen']();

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
for(var _0x292d05=this['carRankings'][0x0]['getFinishTime'](),_0x3cb1c8,_0x49b354=(this['numberOfLaps']+0x1)*this['road']['trackLength'],_0x538cf9=0x1;
_0x538cf9<this['carRankings']['length'];
_0x538cf9++)_0x3cb1c8=this['carRankings'][_0x538cf9]['getFinishTime'](),null==_0x3cb1c8?(_0x3cb1c8=_0x292d05+(_0x49b354-this['carRankings'][_0x538cf9]['z'])/0x5dc,this['carRankings'][_0x538cf9]['setFinishTime'](_0x3cb1c8)):_0x292d05=_0x3cb1c8;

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
var _0x323c01=0.5*ig['system']['width'];
if(ig['game']['io']['getClickPos']()['x']<=0.5*ig['system']['width']){
var _0x28b076,_0x323c01=this['getPercentageInRange'](_0x323c01,0x0,ig['game']['io']['getClickPos']()['x']);
this['character']['moveLeft'](_0x323c01);

}else _0x28b076=ig['system']['width'],_0x323c01=this['getPercentageInRange'](_0x323c01,_0x28b076,ig['game']['io']['getClickPos']()['x']),this['character']['moveRight'](_0x323c01);

},'callbackReleased':function(){
this['character']['moveStraight']();

},'getPercentageInRange':function(_0x1a67be,_0x54328d,_0x5ac7d6){
return _0x54328d===_0x1a67be?0x0:(_0x5ac7d6-_0x1a67be)/(_0x54328d-_0x1a67be);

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

},'callbackFuelPercentUpdate':function(_0x3d2fe7){
0.1>=_0x3d2fe7?this['lowFuelIndicator']['isAnimating']()||this['lowFuelIndicator']['startBlinkAnim']():this['lowFuelIndicator']['isAnimating']()&&this['lowFuelIndicator']['stopBlinkAnim'](),this['fuelIndicator']['updatePercent'](_0x3d2fe7),0x0==_0x3d2fe7&&(this['lowFuelIndicator']['showEmptyFuel'](),_SETTINGS['RewardedVideo']['Enabled']&&!ig['game']['rewardPrompted']&&this['endRace'](!0x1));

},'callbackCollectibleFuelCollected':function(_0x552730){
this['character']['addFuel'](),this['destroyCollectible'](_0x552730);

},'destroyCollectible':function(_0x5aebdf){
this['collectibles']['splice'](this['collectibles']['indexOf'](_0x5aebdf),0x1),_0x5aebdf['kill']();

},'callbackAddedNextTrack':function(_0x486a11){
this['map']['trackUpdate'](this['road']['getSegments'](),_0x486a11);

},'spawnFuels':function(_0xd6e0fb){
for(var _0x57a6c0=0x0;
_0x57a6c0<_0xd6e0fb['length'];
_0x57a6c0++)this['spawnFuel'](_0xd6e0fb[_0x57a6c0]);

},'callbackSpawnCollectibles':function(_0x5bf9a0,_0x41e6e3){
ig['game']['levelData']['getFuelSpawnPoints'](_0x5bf9a0,_0x41e6e3);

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
},'alpha':0x1,'ignorePause':!0x0,'init':function(_0x3e4539,_0x4355ec,_0x535727){
this['offsetY']=this['offsetX']=0x0,this['parent'](_0x3e4539,_0x4355ec,_0x535727),this['callback']=_0x535727['callback'],this['size']=_0x535727['size'],this['fill']=_0x535727['fill'],this['imageSize']={
'x':this['size']['x'],'y':this['size']['y']
},this['tweenEnabled']=this['overlayEnabled']=!0x1,this['layer']=ig['game']['currentLayer'],this['zIndex']=null==_0x535727['zIndex']?ig['game']['currentLayer']+0x3:_0x535727['zIndex'],this['scaleX0']=this['scale']['x'],this['scaleY0']=this['scale']['y'],this['scaleX1']=0.9*this['scaleX0'],this['scaleY1']=0.9*this['scaleY0'],this['scaleX2']=1.04*this['scaleX0'],this['scaleY2']=1.04*this['scaleY0'],this['scaleX3']=1.1*this['scaleX0'],this['scaleY3']=1.1*this['scaleY0'];

},'updateButtonScaling':function(_0x312112){
this['scaleY0']=this['scaleX0']=_0x312112,this['scaleX1']=0.9*this['scaleX0'],this['scaleY1']=0.9*this['scaleY0'],this['scaleX2']=1.04*this['scaleX0'],this['scaleY2']=1.04*this['scaleY0'],this['scaleX3']=1.1*this['scaleX0'],this['scaleY3']=1.1*this['scaleY0'];

},'ready':function(){
this['parent'](),this['clickTime']=ig['system']['clock']['delta']();

},'clicked':function(){
var _0x4750c5=this['clickTime'];
this['clickTime']=ig['system']['clock']['delta'](),!(0.1>this['clickTime']-_0x4750c5)&&this['enabled']&&ig['game']['currentLayer']==this['layer']&&(this['isClicked']=!0x0,ig['soundHandler']['sfxPlayer']['play']('button'),this['tweenScale']=this['tween']({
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
var _0x4293b3=ig['system']['context'];
_0x4293b3['setTransform'](this['scale']['x'],0x0,0x0,this['scale']['y'],this['pos']['x']+this['offsetX']+0.5*this['imageSize']['x']*(0x1-this['scale']['x'])|0x0,this['pos']['y']+this['offsetY']+0.5*this['imageSize']['y']*(0x1-this['scale']['y']))|0x0,_0x4293b3['globalAlpha']=this['alpha'],_0x4293b3['fillStyle']=this['fill'],_0x4293b3['fillRect'](0x0,0x0,this['size']['x'],this['size']['y']),this['withText']&&this['drawText'](),this['overlayEnabled']&&(_0x4293b3['fillStyle']='#404040',_0x4293b3['globalAlpha']=0.6*this['alpha'],_0x4293b3['fillRect'](0x0,0x0,this['size']['x'],this['size']['y'])),_0x4293b3['globalAlpha']=0x1,_0x4293b3['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0);

},'addText':function(_0x1d5fea){
this['withText']=!0x0,this['updateTextFormat'](_0x1d5fea);

},'updateTextFormat':function(_0x5d53af){
this['textFormat']={
'align':_0x5d53af['align']?_0x5d53af['align']:'center','font':_0x5d53af['font']?_0x5d53af['font']:'18px\x20archivo-black','fillStyle':_0x5d53af['fillStyle']?_0x5d53af['fillStyle']:'#FFFFFF','text':_0x5d53af['text']?_0x5d53af['text']:'DEFAULT','lineWidth':_0x5d53af['lineWidth']?_0x5d53af['lineWidth']:0x0,'strokeStyle':_0x5d53af['strokeStyle']?_0x5d53af['strokeStyle']:'#000000','strokeOffset':_0x5d53af['strokeOffset']?_0x5d53af['strokeOffset']:{
'x':0x0,'y':0x0
},'x':0.5*this['size']['x']+(_0x5d53af['offset']?_0x5d53af['offset']['x']:0x0),'y':0.5*this['size']['y']+0x2+(_0x5d53af['offset']?_0x5d53af['offset']['y']:0x0)
};

},'drawText':function(){
ig['system']['context']['textAlign']=this['textFormat']['align'],ig['system']['context']['font']=this['textFormat']['font'],ig['system']['context']['fillStyle']=this['textFormat']['fillStyle'],ig['system']['context']['lineWidth']=this['textFormat']['lineWidth'],ig['system']['context']['strokeStyle']=this['textFormat']['strokeStyle'],ig['system']['context']['strokeText'](this['textFormat']['text'],this['textFormat']['x']+this['textFormat']['strokeOffset']['y']|0x0,this['textFormat']['y']+this['textFormat']['strokeOffset']['y']+0x5|0x0),ig['system']['context']['fillText'](this['textFormat']['text'],this['textFormat']['x']|0x0,this['textFormat']['y']+0x5|0x0);

},'updateText':function(_0x3b9c45){
null!=this['textFormat']&&(this['textFormat']['text']=_0x3b9c45);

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

},'enable':function(_0x4fd784){
if(!this['enabled']||!_0x4fd784)this['enabled']=_0x4fd784,this['isOver']=!0x1;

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
'init':function(_0x2d39f2,_0x5ae4db,_0x2d2b45){
this['parent'](_0x2d39f2,_0x5ae4db,_0x2d2b45),this['zIndex']=ig['game']['entitiesZIndex']['Controller'],this['trackRotation']=0x46,this['callbackSegmentLengthUpdate']=this['callbackSegmentLengthUpdate']['bind'](this),this['callbackCurveDifficultyUpdate']=this['callbackCurveDifficultyUpdate']['bind'](this),this['callbackHillElevationUpdate']=this['callbackHillElevationUpdate']['bind'](this),this['callbackAddSegment']=this['callbackAddSegment']['bind'](this),this['callbackRemoveSegment']=this['callbackRemoveSegment']['bind'](this),this['callbackCurveDirectionUpdate']=this['callbackCurveDirectionUpdate']['bind'](this),this['callbackExport']=this['callbackExport']['bind'](this),this['callbackImport']=this['callbackImport']['bind'](this),this['size']={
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
for(var _0x2f0e84='track%\x20:\x20[',_0x39f532=0x0;
_0x39f532<this['trackData']['length'];
_0x39f532++){
var _0x3fb279=this['trackData'][_0x39f532];
0x0!=_0x39f532&&(_0x2f0e84+=','),_0x2f0e84+='['+_0x3fb279['length']+','+_0x3fb279['curve']+','+_0x3fb279['hill']+']';

}this['textarea']['value']=_0x2f0e84+'],';

},'callbackImport':function(){
var _0x28d444=this['textarea']['value'],_0x1b4ec2=_0x28d444['indexOf']('[['),_0x43dadd=_0x28d444['indexOf'](']]')+0x2,_0x28d444=_0x28d444['slice'](_0x1b4ec2,_0x43dadd);
this['reset']();
if(''!=_0x28d444){
_0x28d444=JSON['parse'](_0x28d444);
for(_0x1b4ec2=0x0;
_0x1b4ec2<_0x28d444['length'];
_0x1b4ec2++)this['addRoad'](_0x28d444[_0x1b4ec2][0x0],_0x28d444[_0x1b4ec2][0x0],_0x28d444[_0x1b4ec2][0x0],_0x28d444[_0x1b4ec2][0x1],_0x28d444[_0x1b4ec2][0x2]),this['addSegmentData'](_0x28d444[_0x1b4ec2][0x0],_0x28d444[_0x1b4ec2][0x1],_0x28d444[_0x1b4ec2][0x2]),this['updateMaintrack']();
this['updateSegmentTrack'](),this['updateMaintrack']();

}
},'initializeDiv':function(){
this['windowRatio']=window['innerWidth']/window['innerHeight'],this['divPos']={
'x':-0x24e,'y':0xaa
},this['div']=document['createElement']('div'),this['div']['style']['zIndex']='2000',this['div']['style']['position']='relative',this['div']['style']['left']=0.5*window['innerWidth']+this['divPos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x']+'px',this['div']['style']['top']=0.5*window['innerHeight']+this['divPos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y']+'px',this['textAreaSize']={
'width':0x320,'height':0x9a
},this['textarea']=document['createElement']('TEXTAREA');
var _0x28c1ba=document['createTextNode']('track\x20data...');
this['textarea']['style']['height']=this['textAreaSize']['height']*ig['sizeHandler']['scaleRatioMultiplier']['x']+'px',this['textarea']['style']['width']=this['textAreaSize']['width']*ig['sizeHandler']['scaleRatioMultiplier']['y']+'px',this['textarea']['appendChild'](_0x28c1ba),this['div']['appendChild'](this['textarea']),document['getElementById']('game')['appendChild'](this['div']);

},'ready':function(){
this['parent']();

},'draw':function(){
this['parent'](),ig['system']['context']['fillStyle']=this['backgroundFill'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']=this['trackRectCointainerFill'],ig['system']['context']['fillRect'](this['trackRectContainerPos']['x'],this['trackRectContainerPos']['y'],this['trackRectContainerSize']['width'],this['trackRectContainerSize']['height']),ig['system']['context']['fillStyle']=this['hillRectContainerFill'],ig['system']['context']['fillRect'](this['hillRectContainerPos']['x'],this['hillRectContainerPos']['y'],this['hillRectContainerSize']['width'],this['hillRectContainerSize']['height']),ig['system']['context']['fillStyle']=this['newSegmentCointainerFill'],ig['system']['context']['fillRect'](this['newSegmentContainerPos']['x'],this['newSegmentContainerPos']['y'],this['newSegmentContainerSize']['width'],this['newSegmentContainerSize']['height']),this['drawText'](this['headerTextFormat']),this['drawText'](this['lengthTextFormat']),this['drawText'](this['curveTextFormat']),this['drawText'](this['hillTextFormat']),this['drawText'](this['trackContainerTextFormat']),this['drawText'](this['newSegmentContainerTextFormat']),this['drawText'](this['hillContainerTextFormat']),this['drawText'](this['trackDataContainerTextFormat']),this['drawMainTrack'](),this['drawSegmentTrack'](),this['drawHill']();

},'drawHill':function(){
if(!(0x0>=this['hillPoints']['length'])){
ig['system']['context']['save'](),ig['system']['context']['lineWidth']=0x4,ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['hillPoints'][0x0]['x'],this['hillPoints'][0x0]['y']);
for(var _0x273bef=0x0;
_0x273bef<this['hillPoints']['length'];
_0x273bef++)ig['system']['context']['lineTo'](this['hillPoints'][_0x273bef]['x'],this['hillPoints'][_0x273bef]['y']);
ig['system']['context']['strokeStyle']='#B200FF',ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),ig['system']['context']['restore']();

}
},'drawMainTrack':function(){
ig['system']['context']['save']();
for(var _0x1b9d90=0x0;
_0x1b9d90<this['segments']['length']-0x1;
_0x1b9d90++){
var _0x5b32ef=this['segments'][_0x1b9d90];
ig['system']['context']['lineWidth']=0x14*this['mapSizeMultiplier'],ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x5b32ef[0x0]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x5b32ef[0x0]['y']*this['mapSizeMultiplier']+this['mapPos']['y']);
for(j=0x1;
j<_0x5b32ef['length'];
j++)ig['system']['context']['lineTo'](_0x5b32ef[j]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x5b32ef[j]['y']*this['mapSizeMultiplier']+this['mapPos']['y']);
ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['stroke'](),ig['system']['context']['closePath']();

}for(_0x1b9d90=0x0;
_0x1b9d90<this['segments']['length'];
_0x1b9d90++){
_0x5b32ef=this['segments'][_0x1b9d90],ig['system']['context']['lineWidth']=0x12*this['mapSizeMultiplier'],ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x5b32ef[0x0]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x5b32ef[0x0]['y']*this['mapSizeMultiplier']+this['mapPos']['y']);
for(j=0x0;
j<_0x5b32ef['length'];
j++)ig['system']['context']['lineTo'](_0x5b32ef[j]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x5b32ef[j]['y']*this['mapSizeMultiplier']+this['mapPos']['y']);
_0x1b9d90<this['segments']['length']-0x2?(ig['system']['context']['strokeStyle']='#ffffff',ig['system']['context']['globalAlpha']=0x1):_0x1b9d90<this['segments']['length']-0x1?(ig['system']['context']['strokeStyle']=this['lastSegmentColor'],ig['system']['context']['globalAlpha']=0x1):(ig['system']['context']['strokeStyle']=this['newSegmentColor'],ig['system']['context']['globalAlpha']=0.3),ig['system']['context']['stroke'](),ig['system']['context']['closePath']();

}0x1<this['segments']['length']&&(_0x5b32ef=this['segments'][0x0],ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x5b32ef[0x0]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x5b32ef[0x0]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),ig['system']['context']['lineTo'](_0x5b32ef[0x3]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x5b32ef[0x3]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),_0x5b32ef=this['segments'][this['segments']['length']-0x2],ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x5b32ef[_0x5b32ef['length']-0x1]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x5b32ef[_0x5b32ef['length']-0x1]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),ig['system']['context']['lineTo'](_0x5b32ef[_0x5b32ef['length']-0x3]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x5b32ef[_0x5b32ef['length']-0x3]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['stroke'](),ig['system']['context']['closePath']()),ig['system']['context']['restore']();

},'drawSegmentTrack':function(){
ig['system']['context']['save'](),ig['system']['context']['globalAlpha']=0.3,ig['system']['context']['lineWidth']=0x12*this['segmentMapSizeMultiplier'],ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['segmentPoints'][0x0]['x']+this['segmentMapPos']['x'],this['segmentPoints'][0x0]['y']+this['segmentMapPos']['y']);
for(i=0x1;
i<this['segmentPoints']['length']-0x2;
i++)ig['system']['context']['lineTo'](this['segmentPoints'][i]['x']*this['segmentMapSizeMultiplier']+this['segmentMapPos']['x'],this['segmentPoints'][i]['y']*this['segmentMapSizeMultiplier']+this['segmentMapPos']['y']);
ig['system']['context']['strokeStyle']=this['newSegmentColor'],ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['segmentPoints'][0x0]['x']+this['segmentMapPos']['x'],this['segmentPoints'][0x0]['y']+this['segmentMapPos']['y']),ig['system']['context']['lineTo'](this['segmentPoints'][0x3]['x']+this['segmentMapPos']['x'],this['segmentPoints'][0x3]['y']+this['segmentMapPos']['y']),ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),ig['system']['context']['restore']();

},'update':function(){
this['parent']();
var _0xc6c1b0=window['innerWidth']/window['innerHeight'];
this['windowRatio']!=_0xc6c1b0&&(this['div']['style']['left']=0.5*window['innerWidth']+this['divPos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x']+'px',this['div']['style']['top']=0.5*window['innerHeight']+this['divPos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y']+'px',this['textarea']['style']['height']=this['textAreaSize']['height']*ig['sizeHandler']['scaleRatioMultiplier']['x']+'px',this['textarea']['style']['width']=this['textAreaSize']['width']*ig['sizeHandler']['scaleRatioMultiplier']['y']+'px',this['windowRatio']=_0xc6c1b0);

},'drawText':function(_0x4a6192){
ig['system']['context']['save'](),ig['system']['context']['translate'](_0x4a6192['x'],_0x4a6192['y']),ig['system']['context']['textAlign']=_0x4a6192['align'],ig['system']['context']['font']=_0x4a6192['font'],ig['system']['context']['fillStyle']=_0x4a6192['fillStyle'],ig['system']['context']['fillText'](_0x4a6192['text'],0x0,0x0),ig['system']['context']['restore']();

},'callbackSegmentLengthUpdate':function(_0x4b4c74){
if(_0x4b4c74!=this['activeTrackLengthButton']){
for(var _0x4c5eb5=0x0;
_0x4c5eb5<this['trackLengthButtons']['length'];
_0x4c5eb5++){
var _0x10a780=this['trackLengthButtons'][_0x4c5eb5];
_0x10a780==_0x4b4c74?(this['activeTrackLengthButton']=_0x10a780,_0x10a780['disableOverlay']()):_0x10a780['enableOverlay']();

}this['updateSegmentTrack']();

}
},'callbackCurveDifficultyUpdate':function(_0x3adf5b){
if(_0x3adf5b!=this['activeCurveDifficultyButton']){
for(var _0x1371c9=0x0;
_0x1371c9<this['curveDifficultyButtons']['length'];
_0x1371c9++){
var _0x1173c4=this['curveDifficultyButtons'][_0x1371c9];
_0x1173c4==_0x3adf5b?(this['activeCurveDifficultyButton']=_0x1173c4,_0x1173c4['disableOverlay']()):_0x1173c4['enableOverlay']();

}this['updateSegmentTrack']();

}
},'callbackHillElevationUpdate':function(_0x58a76a){
if(_0x58a76a!=this['activeHillElevButton']){
for(var _0x2ef7f6=0x0;
_0x2ef7f6<this['hillElevButtons']['length'];
_0x2ef7f6++){
var _0xf61d19=this['hillElevButtons'][_0x2ef7f6];
_0xf61d19==_0x58a76a?(this['activeHillElevButton']=_0xf61d19,_0xf61d19['disableOverlay']()):_0xf61d19['enableOverlay']();

}this['updateSegmentTrack']();

}
},'callbackAddSegment':function(){
this['addSegmentData'](this['activeTrackLengthButton']['val'],this['activeCurveDifficultyButton']['val']*this['activeCurveDirectionButton']['val'],this['activeHillElevButton']['val']),this['updateMaintrack']();

},'addSegmentData':function(_0x2be999,_0x2ffd53,_0x174d6f){
this['trackData']['push']({
'length':_0x2be999,'curve':_0x2ffd53,'hill':_0x174d6f
}),_0x2ffd53=[];
if(0x0==this['trackSegmentRotations']['length'])this['trackSegmentRotations']['push'](this['segmentRotations']);
else{
for(_0x2be999=0x0;
_0x2be999<this['segmentRotations']['length'];
_0x2be999++)_0x174d6f=this['trackSegmentRotations'][this['trackSegmentRotations']['length']-0x1],_0x2ffd53['push'](_0x174d6f[_0x174d6f['length']-0x1]+this['segmentRotations'][_0x2be999]);
this['trackSegmentRotations']['push'](_0x2ffd53);

}_0x2ffd53=[];
if(0x0==this['trackSegmentYs']['length'])this['trackSegmentYs']['push'](this['segmentYs']);
else{
for(_0x2be999=0x0;
_0x2be999<this['segmentYs']['length'];
_0x2be999++)_0x174d6f=this['trackSegmentYs'][this['trackSegmentYs']['length']-0x1],_0x2ffd53['push'](_0x174d6f[_0x174d6f['length']-0x1]+this['segmentYs'][_0x2be999]);
this['trackSegmentYs']['push'](_0x2ffd53);

}
},'callbackRemoveSegment':function(){
this['trackSegmentRotations']['pop'](),this['segments']['pop'](),this['trackSegmentYs']['pop'](),this['trackData']['pop'](),this['updateMaintrack']();

},'reset':function(){
for(;
0x0<this['segments']['length'];
)this['trackSegmentRotations']['pop'](),this['segments']['pop'](),this['trackSegmentYs']['pop'](),this['trackData']['pop']();
this['updateMaintrack']();

},'updateXY':function(_0x42347f){
this['minX']>_0x42347f['x']?this['minX']=_0x42347f['x']:this['maxX']<_0x42347f['x']&&(this['maxX']=_0x42347f['x']),this['minY']>_0x42347f['y']?this['minY']=_0x42347f['y']:this['maxY']<_0x42347f['y']&&(this['maxY']=_0x42347f['y']);

},'updateSegmentXY':function(_0x4b74f9){
this['segmentMinX']>_0x4b74f9['x']?this['segmentMinX']=_0x4b74f9['x']:this['segmentMaxX']<_0x4b74f9['x']&&(this['segmentMaxX']=_0x4b74f9['x']),this['segmentMinY']>_0x4b74f9['y']?this['segmentMinY']=_0x4b74f9['y']:this['segmentMaxY']<_0x4b74f9['y']&&(this['segmentMaxY']=_0x4b74f9['y']);

},'updateSegmentTrack':function(){
this['addRoad'](this['activeTrackLengthButton']['val'],this['activeTrackLengthButton']['val'],this['activeTrackLengthButton']['val'],this['activeCurveDifficultyButton']['val']*this['activeCurveDirectionButton']['val'],this['activeHillElevButton']['val']),this['updateMaintrack']();

},'addRoad':function(_0xf96dd4,_0x3aa155,_0x2afdf0,_0x4bd8aa,_0x3bb275){
this['segmentRotation']=0x0,this['segmentRotations']=[],this['segmentY']=0x0,this['segmentYs']=[0x0],_0x3bb275=0x0+this['toInt'](_0x3bb275,0x0)*ig['game']['levelData']['segmentLength'];
var _0x4a207c,_0x4a755c=_0xf96dd4+_0x3aa155+_0x2afdf0;
for(_0x4a207c=0x0;
_0x4a207c<_0xf96dd4;
_0x4a207c++)this['addSegment'](this['easeIn'](0x0,_0x4bd8aa,_0x4a207c/_0xf96dd4),this['easeInOut'](0x0,_0x3bb275,_0x4a207c/_0x4a755c));
for(_0x4a207c=0x0;
_0x4a207c<_0x3aa155;
_0x4a207c++)this['addSegment'](_0x4bd8aa,this['easeInOut'](0x0,_0x3bb275,(_0xf96dd4+_0x4a207c)/_0x4a755c));
for(_0x4a207c=0x0;
_0x4a207c<_0x2afdf0;
_0x4a207c++)this['addSegment'](this['easeInOut'](_0x4bd8aa,0x0,_0x4a207c/_0x2afdf0),this['easeInOut'](0x0,_0x3bb275,(_0xf96dd4+_0x3aa155+_0x4a207c)/_0x4a755c));
this['segmentPoints']=[{
'x':0x0,'y':0x0
}],this['segmentMaxY']=this['segmentMinY']=this['segmentMaxX']=this['segmentMinX']=0x0,this['segmentMapXMax']=0.8*this['newSegmentContainerSize']['width'],this['segmentMapYMax']=0.8*this['newSegmentContainerSize']['height'];
for(_0xf96dd4=0x1;
_0xf96dd4<this['segmentRotations']['length'];
_0xf96dd4++)_0x3aa155=(this['segmentRotations'][_0xf96dd4]+this['trackRotation'])*(Math['PI']/0xb4),this['segmentPoints']['push']({
'x':this['segmentPoints'][_0xf96dd4-0x1]['x']+Math['sin'](_0x3aa155),'y':this['segmentPoints'][_0xf96dd4-0x1]['y']-Math['cos'](_0x3aa155)
}),this['updateSegmentXY'](this['segmentPoints'][_0xf96dd4]);
this['segmentHorLength']=this['segmentMaxX']-this['segmentMinX'],this['segmentVerLength']=this['segmentMaxY']-this['segmentMinY'],_0xf96dd4=this['segmentMapXMax']/this['segmentMapYMax'],_0x3aa155=this['segmentHorLength']/this['segmentVerLength'],this['segmentMapSizeMultiplier']=0x1,this['segmentMapSizeMultiplier']=_0xf96dd4<_0x3aa155?this['segmentMapYMax']/this['segmentHorLength']:this['segmentMapXMax']/this['segmentVerLength'],0x1<this['segmentMapSizeMultiplier']&&(this['segmentMapSizeMultiplier']=0x1),this['segmentMapPos']={
'x':this['newSegmentContainerPos']['x']+0.5*this['newSegmentContainerSize']['width']-(this['segmentMinX']+0.5*this['segmentHorLength'])*this['segmentMapSizeMultiplier'],'y':this['newSegmentContainerPos']['y']+0.5*this['newSegmentContainerSize']['height']-(this['segmentMinY']+0.5*this['segmentVerLength'])*this['segmentMapSizeMultiplier']
};

},'addSegment':function(_0x213f6f,_0x26edf7){
this['segmentRotation']+=0.24544562015*_0x213f6f,this['segmentRotations']['push'](this['segmentRotation']),this['segmentY']=_0x26edf7,this['segmentYs']['push'](this['segmentY']);

},'callbackCurveDirectionUpdate':function(_0x4a41b1){
this['activeCurveDirectionButton']!=_0x4a41b1&&(this['activeCurveDirectionButton']=_0x4a41b1,this['activeCurveDirectionButton']['disableOverlay'](),this['buttonCurveDifficultyLeft']!=_0x4a41b1?this['buttonCurveDifficultyLeft']['enableOverlay']():this['buttonCurveDifficultyRight']['enableOverlay'](),this['updateSegmentTrack']());

},'updateMaintrack':function(){
this['segments']=[],this['maxY']=this['minY']=this['maxX']=this['minX']=0x0,this['mapXMax']=0.65*this['trackRectContainerSize']['width'],this['mapYMax']=0.65*this['trackRectContainerSize']['height'];
for(var _0x587226={
'x':0x0,'y':0x0
},_0x5a382e=0x0,_0x4bc2c3=0x0;
_0x4bc2c3<this['trackSegmentRotations']['length'];
_0x4bc2c3++){
var _0x4e3c30=[];
_0x4e3c30['push'](_0x587226);
for(var _0x40e1d1=0x1;
_0x40e1d1<this['trackSegmentRotations'][_0x4bc2c3]['length'];
_0x40e1d1++){
var _0x5a382e=this['trackSegmentRotations'][_0x4bc2c3][_0x40e1d1],_0x5574f1=(_0x5a382e+this['trackRotation'])*(Math['PI']/0xb4),_0x587226={
'x':_0x587226['x']+Math['sin'](_0x5574f1),'y':_0x587226['y']-Math['cos'](_0x5574f1)
};
_0x4e3c30['push'](_0x587226),this['updateXY'](_0x587226);

}this['segments']['push'](_0x4e3c30);

}_0x4e3c30=[],_0x4e3c30['push'](_0x587226);
for(_0x4bc2c3=0x0;
_0x4bc2c3<this['segmentRotations']['length'];
_0x4bc2c3++)_0x5574f1=(_0x5a382e+this['segmentRotations'][_0x4bc2c3]+this['trackRotation'])*(Math['PI']/0xb4),_0x587226={
'x':_0x587226['x']+Math['sin'](_0x5574f1),'y':_0x587226['y']-Math['cos'](_0x5574f1)
},_0x4e3c30['push'](_0x587226),this['updateXY'](_0x587226);
this['segments']['push'](_0x4e3c30),this['horLength']=this['maxX']-this['minX'],this['verLength']=this['maxY']-this['minY'],this['sizeRatio']=this['mapXMax']/this['mapYMax'],this['mapRatio']=this['horLength']/this['verLength'],this['mapSizeMultiplier']=0x1,this['mapSizeMultiplier']=this['sizeRatio']>this['mapRatio']?this['mapYMax']/this['verLength']:this['mapXMax']/this['horLength'],this['mapPos']={
'x':this['trackRectContainerPos']['x']+0.5*this['trackRectContainerSize']['width']-(this['minX']+0.5*this['horLength'])*this['mapSizeMultiplier'],'y':this['trackRectContainerPos']['y']+0.5*this['trackRectContainerSize']['height']-(this['minY']+0.5*this['verLength'])*this['mapSizeMultiplier']
},this['updateHillPoints']();

},'updateHillPoints':function(){
if(0x0==this['trackSegmentYs']['length'])this['hillPoints']=[{
'x':this['hillRectContainerPos']['x'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
},{
'x':this['hillRectContainerPos']['x']+this['hillRectContainerSize']['width'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
}];
else{
for(var _0x1c0380=0x0,_0x2776f1=0x0,_0x440bba=0x0,_0x444a51=0x0;
_0x444a51<this['trackSegmentYs']['length'];
_0x444a51++)for(var _0x2fcf57=this['trackSegmentYs'][_0x444a51],_0x1f6218=0x0;
_0x1f6218<_0x2fcf57['length'];
_0x1f6218++){
var _0x85a809=-_0x2fcf57[_0x1f6218];
_0x85a809>_0x2776f1&&(_0x2776f1=_0x85a809),_0x85a809<_0x1c0380&&(_0x1c0380=_0x85a809),_0x440bba++;

}if(0x0==_0x2776f1-_0x1c0380)this['hillPoints']=[{
'x':this['hillRectContainerPos']['x'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
},{
'x':this['hillRectContainerPos']['x']+this['hillRectContainerSize']['width'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
}];
else{
var _0x3aeeeb=this['hillRectContainerSize']['width']/_0x440bba,_0x1c0380=_0x2776f1>Math['abs'](_0x1c0380)?0.5*this['hillRectContainerSize']['height']/_0x2776f1:0.5*this['hillRectContainerSize']['height']/Math['abs'](_0x1c0380);
this['hillPoints']=[];
for(var _0x440bba=0x0,_0x2776f1=this['hillRectContainerPos']['x'],_0x2fd099=this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height'],_0x444a51=0x0;
_0x444a51<this['trackSegmentYs']['length'];
_0x444a51++){
_0x2fcf57=this['trackSegmentYs'][_0x444a51];
for(_0x1f6218=0x0;
_0x1f6218<_0x2fcf57['length'];
_0x1f6218++)_0x85a809=-_0x2fcf57[_0x1f6218],this['hillPoints']['push']({
'x':_0x2776f1+_0x440bba*_0x3aeeeb,'y':_0x2fd099+_0x1c0380*_0x85a809
}),_0x440bba++;

}
}
}
},'toInt':function(_0x389474,_0x27c088){
if(null!==_0x389474){
var _0x172917=parseInt(_0x389474,0xa);
if(!isNaN(_0x172917))return _0x172917;

}return this['toInt'](_0x27c088,0x0);

},'easeIn':function(_0x38e25f,_0x4a2639,_0x54e561){
return _0x38e25f+(_0x4a2639-_0x38e25f)*Math['pow'](_0x54e561,0x2);

},'easeOut':function(_0x9368b6,_0x4457bb,_0x4bcef0){
return _0x9368b6+(_0x4457bb-_0x9368b6)*(0x1-Math['pow'](0x1-_0x4bcef0,0x2));

},'easeInOut':function(_0x21fd65,_0x3b3990,_0x389f5c){
return _0x21fd65+(_0x3b3990-_0x21fd65)*(-Math['cos'](_0x389f5c*Math['PI'])/0x2+0.5);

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
'name':'MJS-City-Driver','version':'1.0.0','frameworkVersion':'1.0.17','sessionData':{

},'io':null,'paused':![],'tweens':null,'entitiesZIndex':{
'Controller':0x0,'Game':0x64,'UI':0x12c,'Popup':0x190,'Tutorial':0x1f4,'RVMessage':0x226,'Debug':0x258
},'images':{
'titleLogo':new ig['Image']('media/graphics/ui/title/title-logo.png'),'titleBackground':new ig['Image']('media/graphics/ui/title/title-background.png'),'titleLoading':new ig['Image']('media/graphics/splash/title-loading.png'),'loadingBar':new ig['Image']('media/graphics/splash/loading-bar.png'),'buttonRetry':new ig['Image']('media/graphics/ui/common/btn-retry.png'),'buttonResume':new ig['Image']('media/graphics/ui/common/btn-resume.png'),'buttonHome':new ig['Image']('media/graphics/ui/common/btn-home.png'),'buttonExpand':new ig['Image']('media/graphics/ui/common/btn-expand.png'),'buttonShrink':new ig['Image']('media/graphics/ui/common/btn-shrink.png'),'buttonMoreGames':new ig['Image']('media/graphics/ui/common/btn-moregames.png'),'buttonPause':new ig['Image']('media/graphics/ui/common/btn-pause.png'),'buttonSettings':new ig['Image']('media/graphics/ui/common/btn-settings.png'),'buttonBlank':new ig['Image']('media/graphics/ui/common/btn-blank.png'),'buttonOffBlank':new ig['Image']('media/graphics/ui/common/btn-off-blank.png'),'buttonBlank296x105':new ig['Image']('media/graphics/ui/common/btn-blank-296x105.png'),'distanceContainer':new ig['Image']('media/graphics/ui/game/container-distance.png'),'lifeContainer':new ig['Image']('media/graphics/ui/game/container-life.png'),'wheel':new ig['Image']('media/graphics/game/rectangular-wheel.png'),'carInterior':new ig['Image']('media/graphics/game/car-interior.png'),'brokenGlass':new ig['Image']('media/graphics/game/broken-glass.png'),'tutorialImage':new ig['Image']('media/graphics/ui/game/ctrl-asset.png'),'mapBGTop':new ig['Image']('media/graphics/ui/game/tablet.png'),'mapArrow':new ig['Image']('media/graphics/ui/game/arrow.png'),'popup':new ig['Image']('media/graphics/ui/common/popup.png'),'carsArray':[new ig['Image']('media/graphics/game/car1.png'),new ig['Image']('media/graphics/game/car2.png'),new ig['Image']('media/graphics/game/car3.png'),new ig['Image']('media/graphics/game/car4.png'),new ig['Image']('media/graphics/game/car5.png'),new ig['Image']('media/graphics/game/car6.png')],'flareImage1':new ig['Image']('media/graphics/game/flare/flare1.png'),'flareImage2':new ig['Image']('media/graphics/game/flare/flare2.png'),'flareImage3':new ig['Image']('media/graphics/game/flare/flare3.png'),'flareImage4':new ig['Image']('media/graphics/game/flare/flare4.png'),'flareImage5':new ig['Image']('media/graphics/game/flare/flare5.png'),'flareImage6':new ig['Image']('media/graphics/game/flare/flare6.png'),'flareImage7':new ig['Image']('media/graphics/game/flare/flare7.png'),'groundImage':new ig['Image']('media/graphics/game/ground.png'),'buildingsImages':[new ig['Image']('media/graphics/game/building1.png'),new ig['Image']('media/graphics/game/building2.png'),new ig['Image']('media/graphics/game/building3.png'),new ig['Image']('media/graphics/game/building4.png')],'treesImages':[new ig['Image']('media/graphics/game/tree1.png'),new ig['Image']('media/graphics/game/tree2.png')],'horizon':new ig['Image']('media/graphics/game/horizon.png'),'sideWalk':new ig['Image']('media/graphics/game/side-walk.png')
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
var _0x213477=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x213477,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x213477);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x24325b){
console['log'](_0x24325b);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats'](),this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelGame]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x4584c4){
console['log'](_0x4584c4),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);
(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled'])&&this['spawnEntity'](EntityPointerSelector,0x32,0x32),ig['soundHandler']['bgmPlayer']['volume'](ig['game']['load']('music')),ig['soundHandler']['sfxPlayer']['volume'](ig['game']['load']('sound'));

},'showRewardedVideo':function(){
this['rewardedVideoResult'](!![]);

},'rewardedVideoResult':function(_0x2b2021){
_0x2b2021?ig['game']['gameController']['showRVSuccessfulMessage']():ig['game']['gameController']['showRVNotAvailableMessage']();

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

},'showOverlay':function(_0x53e0b1){
for(i=0x0;
i<_0x53e0b1['length'];
i++){
if($('#'+_0x53e0b1[i]))$('#'+_0x53e0b1[i])['show']();
if(document['getElementById'](_0x53e0b1[i]))document['getElementById'](_0x53e0b1[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x513193){
for(i=0x0;
i<_0x513193['length'];
i++){
if($('#'+_0x513193[i]))$('#'+_0x513193[i])['hide']();
if(document['getElementById'](_0x513193[i]))document['getElementById'](_0x513193[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['fpsCount'](),this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):((~~innerWidth!=this['_screenW']||~~innerHeight!=this['_screenH'])&&this['resizeEntities'](),this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'resizeEntities':function(){
this['_screenW']=~~innerWidth,this['_screenH']=~~innerHeight;
for(var _0x4dfc82=0x0;
_0x4dfc82<this['entities']['length'];
_0x4dfc82++){
this['entities'][_0x4dfc82]['resize']instanceof Function&&this['entities'][_0x4dfc82]['resize']();

}
},'updateWhilePaused':function(){
for(var _0xb448a8=0x0;
_0xb448a8<this['entities']['length'];
_0xb448a8++){
this['entities'][_0xb448a8]['ignorePause']&&this['entities'][_0xb448a8]['update']();

}
},'checkWhilePaused':function(){
var _0x28790a={

};
for(var _0x2dc9bc=0x0;
_0x2dc9bc<this['entities']['length'];
_0x2dc9bc++){
var _0x1188d7=this['entities'][_0x2dc9bc];
if(_0x1188d7['ignorePause']){
if(_0x1188d7['type']==ig['Entity']['TYPE']['NONE']&&_0x1188d7['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x1188d7['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x147ce6={

},_0x511483=Math['floor'](_0x1188d7['pos']['x']/this['cellSize']),_0x504269=Math['floor'](_0x1188d7['pos']['y']/this['cellSize']),_0x357851=Math['floor']((_0x1188d7['pos']['x']+_0x1188d7['size']['x'])/this['cellSize'])+0x1,_0x2391f0=Math['floor']((_0x1188d7['pos']['y']+_0x1188d7['size']['y'])/this['cellSize'])+0x1;
for(var _0x14412a=_0x511483;
_0x14412a<_0x357851;
_0x14412a++){
for(var _0x309cc2=_0x504269;
_0x309cc2<_0x2391f0;
_0x309cc2++){
if(!_0x28790a[_0x14412a])_0x28790a[_0x14412a]={

},_0x28790a[_0x14412a][_0x309cc2]=[_0x1188d7];
else{
if(!_0x28790a[_0x14412a][_0x309cc2])_0x28790a[_0x14412a][_0x309cc2]=[_0x1188d7];
else{
var _0x2572ed=_0x28790a[_0x14412a][_0x309cc2];
for(var _0x1237c6=0x0;
_0x1237c6<_0x2572ed['length'];
_0x1237c6++){
_0x1188d7['touches'](_0x2572ed[_0x1237c6])&&!_0x147ce6[_0x2572ed[_0x1237c6]['id']]&&(_0x147ce6[_0x2572ed[_0x1237c6]['id']]=!![],ig['Entity']['checkPair'](_0x1188d7,_0x2572ed[_0x1237c6]));

}_0x2572ed['push'](_0x1188d7);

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
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['$___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x571d65,_0x3a447b,_0x39e5e3){
var _0x5d0938=_0x571d65['canvas'];
_0x571d65['clearRect'](0x0,0x0,_0x3a447b,_0x39e5e3),_0x5d0938['style']['display']='none',_0x5d0938['offsetHeight'],_0x5d0938['style']['display']='inherit';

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
},'debugCL':function(_0x7eac54){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x7eac54)):(this['debug']['length']<0x32?this['debug']['push'](_0x7eac54):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x7eac54)),this['debugLine']++),console['log'](_0x7eac54);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x209fcf=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x209fcf,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x209fcf,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
