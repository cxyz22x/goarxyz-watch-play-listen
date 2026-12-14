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
'ready':'READY','set':'SET','go':'GO','Pause':'Pause','Settings':'Settings','On':'on','Off':'off','GameOver':'Game\x20Over','Score':'Score','Best':'Best'
},'Tutorial':{
'jump':'TAP\x20the\x20screen\x20to\x20jump','avoid':'Try\x20to\x20avoid\x20spikes','score':'Score\x20by\x20bouncing\x20to\x20the\x20wall','end':'Good\x20luck'
}
},_speedModifier=0x5,_speedIncrement=0x1,_spikeSidePatternInterval=0.2,_spikeSidePatterns=[[0x1,0x0,0x1,0x0,0x0,0x0,0x0],[0x0,0x0,0x1,0x0,0x1,0x0,0x0],[0x0,0x0,0x0,0x1,0x1,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x1,0x1],[0x0,0x1,0x0,0x0,0x1,0x0,0x0],[0x0,0x0,0x1,0x0,0x0,0x0,0x1],[0x0,0x0,0x1,0x1,0x0,0x1,0x0],[0x1,0x0,0x0,0x1,0x1,0x0,0x0],[0x1,0x0,0x0,0x1,0x0,0x1,0x0],[0x0,0x1,0x0,0x1,0x0,0x1,0x0],[0x0,0x0,0x1,0x1,0x1,0x0,0x0],[0x1,0x0,0x0,0x0,0x1,0x1,0x0],[0x0,0x1,0x0,0x1,0x1,0x0,0x0],[0x1,0x1,0x0,0x1,0x0,0x0,0x0],[0x0,0x0,0x1,0x1,0x0,0x1,0x0],[0x0,0x1,0x1,0x0,0x1,0x1,0x0],[0x1,0x0,0x1,0x0,0x1,0x0,0x1],[0x1,0x0,0x1,0x1,0x0,0x1,0x0],[0x0,0x0,0x1,0x0,0x1,0x1,0x1],[0x0,0x1,0x1,0x1,0x0,0x1,0x0],[0x1,0x1,0x0,0x0,0x1,0x1,0x0],[0x0,0x1,0x1,0x0,0x1,0x1,0x0],[0x0,0x1,0x0,0x1,0x1,0x0,0x1],[0x1,0x0,0x1,0x1,0x0,0x0,0x1],[0x0,0x0,0x1,0x1,0x0,0x1,0x1],[0x1,0x1,0x1,0x0,0x1,0x1,0x0],[0x1,0x0,0x1,0x1,0x1,0x0,0x1],[0x0,0x1,0x1,0x1,0x1,0x1,0x0],[0x1,0x1,0x0,0x0,0x1,0x1,0x1],[0x0,0x1,0x1,0x0,0x1,0x1,0x1],[0x0,0x1,0x1,0x1,0x0,0x1,0x1],[0x0,0x1,0x1,0x1,0x1,0x0,0x1],[0x1,0x1,0x1,0x1,0x0,0x1,0x0],[0x0,0x0,0x1,0x1,0x1,0x1,0x1],[0x1,0x0,0x1,0x1,0x1,0x0,0x1],[0x0,0x1,0x1,0x0,0x1,0x1,0x1],[0x1,0x1,0x0,0x1,0x1,0x0,0x1],[0x1,0x1,0x0,0x1,0x1,0x1,0x1],[0x1,0x1,0x1,0x0,0x1,0x1,0x1],[0x1,0x1,0x1,0x1,0x1,0x1,0x0],[0x0,0x1,0x1,0x1,0x1,0x1,0x1],[0x0,0x1,0x1,0x0,0x1,0x1,0x1],[0x1,0x0,0x1,0x1,0x1,0x1,0x1],[0x1,0x1,0x1,0x1,0x0,0x1,0x1],[0x1,0x1,0x1,0x1,0x1,0x1,0x0],[0x1,0x1,0x0,0x1,0x1,0x1,0x1],[0x1,0x1,0x0,0x1,0x1,0x0,0x1],[0x1,0x0,0x1,0x1,0x1,0x1,0x1],[0x1,0x1,0x1,0x0,0x1,0x1,0x1],[0x0,0x1,0x1,0x1,0x1,0x1,0x0],[0x1,0x1,0x1,0x1,0x0,0x1,0x1],[0x1,0x1,0x1,0x1,0x1,0x1,0x0],[0x0,0x1,0x1,0x1,0x1,0x1,0x1],[0x0,0x1,0x1,0x0,0x1,0x1,0x0],[0x1,0x1,0x0,0x1,0x1,0x1,0x1],[0x1,0x1,0x1,0x1,0x1,0x0,0x1]],_SETTINGS={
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
var _0x5dc9b7=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x54c0b5=_0x5dc9b7['MobileAdInGamePreroll'],_0x554df5=_0x54c0b5+_0x5dc9b7['MobileAdInGamePreroll2'],_0x5dc9b7=_0x554df5+_0x5dc9b7['MobileAdInGamePreroll3'],_0xde56ef=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0xde56ef),_0xde56ef<=_0x54c0b5?this['selectedOverlayName']='MobileAdInGamePreroll':_0xde56ef<=_0x554df5?this['selectedOverlayName']='MobileAdInGamePreroll2':_0xde56ef<=_0x5dc9b7&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x199035){
var _0x4c7ee0=_0x199035,_0x3e1f21=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x4c7ee0+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x4c7ee0--,0x0>_0x4c7ee0&&(clearInterval(_0x3e1f21),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x2bb556=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x44de47=_0x2bb556['MobileAdInGameHeader'],_0x3fe4d6=_0x44de47+_0x2bb556['MobileAdInGameHeader2'],_0x2bb556=_0x3fe4d6+_0x2bb556['MobileAdInGameHeader3'],_0x52de58=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x52de58),_0x52de58<=_0x44de47?this['selectedOverlayName']='MobileAdInGameHeader':_0x52de58<=_0x3fe4d6?this['selectedOverlayName']='MobileAdInGameHeader2':_0x52de58<=_0x2bb556&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0xce6dbd){
var _0x4973ca=setInterval(function(){
_0xce6dbd--,0x0>_0xce6dbd&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x4973ca));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x22f55c=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x2e3bbf=_0x22f55c['MobileAdInGameFooter'],_0x5562dd=_0x2e3bbf+_0x22f55c['MobileAdInGameFooter2'],_0x22f55c=_0x5562dd+_0x22f55c['MobileAdInGameFooter3'],_0x2af7b7=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2af7b7),_0x2af7b7<=_0x2e3bbf?this['selectedOverlayName']='MobileAdInGameFooter':_0x2af7b7<=_0x5562dd?this['selectedOverlayName']='MobileAdInGameFooter2':_0x2af7b7<=_0x22f55c&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x27ec58){
var _0x209452=setInterval(function(){
_0x27ec58--,0x0>_0x27ec58&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x209452));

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
var _0x35f813=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x3510ca=_0x35f813['MobileAdInGameEnd'],_0x436a88=_0x3510ca+_0x35f813['MobileAdInGameEnd2'],_0x35f813=_0x436a88+_0x35f813['MobileAdInGameEnd3'],_0x3ec4e7=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x3ec4e7),_0x3ec4e7<=_0x3510ca?this['selectedOverlayName']='MobileAdInGameEnd':_0x3ec4e7<=_0x436a88?this['selectedOverlayName']='MobileAdInGameEnd2':_0x3ec4e7<=_0x35f813&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x57133d){
var _0x23bb81=_0x57133d,_0xdc952b=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x23bb81+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x23bb81--,0x0>_0x23bb81&&(clearInterval(_0xdc952b),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x3c624d,_0x5376e9){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x3c624d['document']?_0x5376e9(_0x3c624d,!0x0):function(_0x5285ee){
if(!_0x5285ee['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x5376e9(_0x5285ee);

}:_0x5376e9(_0x3c624d);

}('undefined'!=typeof window?window:this,function(_0x453a09,_0xd797b6){
function _0x560b96(_0x1dbe45,_0x38a482){
_0x38a482=_0x38a482||_0x178833;
var _0x28890f=_0x38a482['createElement']('script');
_0x28890f['text']=_0x1dbe45,_0x38a482['head']['appendChild'](_0x28890f)['parentNode']['removeChild'](_0x28890f);

}function _0x2f8c47(_0x33234e){
var _0x5c188e=!!_0x33234e&&'length'in _0x33234e&&_0x33234e['length'],_0x9a2266=_0xbe7633['type'](_0x33234e);
return'function'!==_0x9a2266&&!_0xbe7633['isWindow'](_0x33234e)&&('array'===_0x9a2266||0x0===_0x5c188e||'number'==typeof _0x5c188e&&0x0<_0x5c188e&&_0x5c188e-0x1 in _0x33234e);

}function _0x262ae6(_0x13ba7e,_0x52c0e9){
return _0x13ba7e['nodeName']&&_0x13ba7e['nodeName']['toLowerCase']()===_0x52c0e9['toLowerCase']();

}function _0x3c9403(_0x2ae6e7,_0x153b17,_0x3f6dcc){
return _0xbe7633['isFunction'](_0x153b17)?_0xbe7633['grep'](_0x2ae6e7,function(_0x594393,_0x5dc33a){
return!!_0x153b17['call'](_0x594393,_0x5dc33a,_0x594393)!==_0x3f6dcc;

}):_0x153b17['nodeType']?_0xbe7633['grep'](_0x2ae6e7,function(_0x283c55){
return _0x283c55===_0x153b17!==_0x3f6dcc;

}):'string'!=typeof _0x153b17?_0xbe7633['grep'](_0x2ae6e7,function(_0x531c86){
return-0x1<_0x524795['call'](_0x153b17,_0x531c86)!==_0x3f6dcc;

}):_0x43ddd['test'](_0x153b17)?_0xbe7633['filter'](_0x153b17,_0x2ae6e7,_0x3f6dcc):(_0x153b17=_0xbe7633['filter'](_0x153b17,_0x2ae6e7),_0xbe7633['grep'](_0x2ae6e7,function(_0x330a5b){
return-0x1<_0x524795['call'](_0x153b17,_0x330a5b)!==_0x3f6dcc&&0x1===_0x330a5b['nodeType'];

}));

}function _0x53a63c(_0x214910,_0x58b57d){
for(;
(_0x214910=_0x214910[_0x58b57d])&&0x1!==_0x214910['nodeType'];
);
return _0x214910;

}function _0x240288(_0x17eb55){
return _0x17eb55;

}function _0x4fcae8(_0x80da28){
throw _0x80da28;

}function _0x2142b1(_0x5497de,_0x1bdf9a,_0x4d8461,_0x58ae90){
var _0x999af6;
try{
_0x5497de&&_0xbe7633['isFunction'](_0x999af6=_0x5497de['promise'])?_0x999af6['call'](_0x5497de)['done'](_0x1bdf9a)['fail'](_0x4d8461):_0x5497de&&_0xbe7633['isFunction'](_0x999af6=_0x5497de['then'])?_0x999af6['call'](_0x5497de,_0x1bdf9a,_0x4d8461):_0x1bdf9a['apply'](void 0x0,[_0x5497de]['slice'](_0x58ae90));

}catch(_0x27aff6){
_0x4d8461['apply'](void 0x0,[_0x27aff6]);

}
}function _0x43e769(){
_0x178833['removeEventListener']('DOMContentLoaded',_0x43e769),_0x453a09['removeEventListener']('load',_0x43e769),_0xbe7633['ready']();

}function _0x20d5b7(){
this['expando']=_0xbe7633['expando']+_0x20d5b7['uid']++;

}function _0x341a8b(_0x11d4e7,_0x2b1d47,_0x585f89){
var _0x24da03;
if(void 0x0===_0x585f89&&0x1===_0x11d4e7['nodeType']){
if(_0x24da03='data-'+_0x2b1d47['replace'](_0x12c2d7,'-$&')['toLowerCase'](),_0x585f89=_0x11d4e7['getAttribute'](_0x24da03),'string'==typeof _0x585f89){
try{
_0x585f89='true'===_0x585f89||'false'!==_0x585f89&&('null'===_0x585f89?null:_0x585f89===+_0x585f89+''?+_0x585f89:_0x4502b7['test'](_0x585f89)?JSON['parse'](_0x585f89):_0x585f89);

}catch(_0x54dcf8){

}_0x34f5ec['set'](_0x11d4e7,_0x2b1d47,_0x585f89);

}else _0x585f89=void 0x0;

}return _0x585f89;

}function _0x213565(_0x58787c,_0x39e809,_0x1f9f6d,_0x4a1fc3){
var _0x586100,_0x59ed25=0x1,_0x98ad8=0x14,_0xe44678=_0x4a1fc3?function(){
return _0x4a1fc3['cur']();

}:function(){
return _0xbe7633['css'](_0x58787c,_0x39e809,'');

},_0x485a22=_0xe44678(),_0x57851c=_0x1f9f6d&&_0x1f9f6d[0x3]||(_0xbe7633['cssNumber'][_0x39e809]?'':'px'),_0x1af55e=(_0xbe7633['cssNumber'][_0x39e809]||'px'!==_0x57851c&&+_0x485a22)&&_0x355885['exec'](_0xbe7633['css'](_0x58787c,_0x39e809));
if(_0x1af55e&&_0x1af55e[0x3]!==_0x57851c){
_0x57851c=_0x57851c||_0x1af55e[0x3],_0x1f9f6d=_0x1f9f6d||[],_0x1af55e=+_0x485a22||0x1;
do _0x59ed25=_0x59ed25||'.5',_0x1af55e/=_0x59ed25,_0xbe7633['style'](_0x58787c,_0x39e809,_0x1af55e+_0x57851c);
while(_0x59ed25!==(_0x59ed25=_0xe44678()/_0x485a22)&&0x1!==_0x59ed25&&--_0x98ad8);

}return _0x1f9f6d&&(_0x1af55e=+_0x1af55e||+_0x485a22||0x0,_0x586100=_0x1f9f6d[0x1]?_0x1af55e+(_0x1f9f6d[0x1]+0x1)*_0x1f9f6d[0x2]:+_0x1f9f6d[0x2],_0x4a1fc3&&(_0x4a1fc3['unit']=_0x57851c,_0x4a1fc3['start']=_0x1af55e,_0x4a1fc3['end']=_0x586100)),_0x586100;

}function _0x48355d(_0x21aa86,_0x6b919d){
for(var _0x2f6589,_0x5b44c4,_0x548b10=[],_0x54cd32=0x0,_0x1fbe0c=_0x21aa86['length'];
_0x54cd32<_0x1fbe0c;
_0x54cd32++)if(_0x5b44c4=_0x21aa86[_0x54cd32],_0x5b44c4['style']){
if(_0x2f6589=_0x5b44c4['style']['display'],_0x6b919d){
if('none'===_0x2f6589&&(_0x548b10[_0x54cd32]=_0x1cc3bb['get'](_0x5b44c4,'display')||null,_0x548b10[_0x54cd32]||(_0x5b44c4['style']['display']='')),''===_0x5b44c4['style']['display']&&_0x21af67(_0x5b44c4)){
_0x2f6589=_0x548b10;
var _0x398caa=_0x54cd32,_0x20f5f6,_0xfaefe0=void 0x0;
_0x20f5f6=_0x5b44c4['ownerDocument'];
var _0x5af76a=_0x5b44c4['nodeName'];
_0x20f5f6=(_0x5b44c4=_0x325d24[_0x5af76a])?_0x5b44c4:(_0xfaefe0=_0x20f5f6['body']['appendChild'](_0x20f5f6['createElement'](_0x5af76a)),_0x5b44c4=_0xbe7633['css'](_0xfaefe0,'display'),_0xfaefe0['parentNode']['removeChild'](_0xfaefe0),'none'===_0x5b44c4&&(_0x5b44c4='block'),_0x325d24[_0x5af76a]=_0x5b44c4,_0x5b44c4),_0x2f6589[_0x398caa]=_0x20f5f6;

}
}else'none'!==_0x2f6589&&(_0x548b10[_0x54cd32]='none',_0x1cc3bb['set'](_0x5b44c4,'display',_0x2f6589));

}for(_0x54cd32=0x0;
_0x54cd32<_0x1fbe0c;
_0x54cd32++)null!=_0x548b10[_0x54cd32]&&(_0x21aa86[_0x54cd32]['style']['display']=_0x548b10[_0x54cd32]);
return _0x21aa86;

}function _0x57eb77(_0x39d6b7,_0x365d52){
var _0x2a77e8;
return _0x2a77e8='undefined'!=typeof _0x39d6b7['getElementsByTagName']?_0x39d6b7['getElementsByTagName'](_0x365d52||'*'):'undefined'!=typeof _0x39d6b7['querySelectorAll']?_0x39d6b7['querySelectorAll'](_0x365d52||'*'):[],void 0x0===_0x365d52||_0x365d52&&_0x262ae6(_0x39d6b7,_0x365d52)?_0xbe7633['merge']([_0x39d6b7],_0x2a77e8):_0x2a77e8;

}function _0x506465(_0x607794,_0x30ab90){
for(var _0x51e863=0x0,_0x211bc5=_0x607794['length'];
_0x51e863<_0x211bc5;
_0x51e863++)_0x1cc3bb['set'](_0x607794[_0x51e863],'globalEval',!_0x30ab90||_0x1cc3bb['get'](_0x30ab90[_0x51e863],'globalEval'));

}function _0x226339(_0x4bb152,_0x46d3e2,_0x1bbf20,_0x4c3b97,_0x1e57e1){
for(var _0x573439,_0x51f513,_0x4f8860,_0xcb17ad,_0x51f0f8=_0x46d3e2['createDocumentFragment'](),_0x370303=[],_0xc043b9=0x0,_0xc3ca2a=_0x4bb152['length'];
_0xc043b9<_0xc3ca2a;
_0xc043b9++)if(_0x573439=_0x4bb152[_0xc043b9],_0x573439||0x0===_0x573439){
if('object'===_0xbe7633['type'](_0x573439))_0xbe7633['merge'](_0x370303,_0x573439['nodeType']?[_0x573439]:_0x573439);
else{
if(_0x58fce8['test'](_0x573439)){
_0x51f513=_0x51f513||_0x51f0f8['appendChild'](_0x46d3e2['createElement']('div')),_0x4f8860=(_0xe3962['exec'](_0x573439)||['',''])[0x1]['toLowerCase'](),_0x4f8860=_0x426c8d[_0x4f8860]||_0x426c8d['_default'],_0x51f513['innerHTML']=_0x4f8860[0x1]+_0xbe7633['htmlPrefilter'](_0x573439)+_0x4f8860[0x2];
for(_0x4f8860=_0x4f8860[0x0];
_0x4f8860--;
)_0x51f513=_0x51f513['lastChild'];
_0xbe7633['merge'](_0x370303,_0x51f513['childNodes']),_0x51f513=_0x51f0f8['firstChild'],_0x51f513['textContent']='';

}else _0x370303['push'](_0x46d3e2['createTextNode'](_0x573439));

}
}_0x51f0f8['textContent']='';
for(_0xc043b9=0x0;
_0x573439=_0x370303[_0xc043b9++];
)if(_0x4c3b97&&-0x1<_0xbe7633['inArray'](_0x573439,_0x4c3b97))_0x1e57e1&&_0x1e57e1['push'](_0x573439);
else{
if(_0xcb17ad=_0xbe7633['contains'](_0x573439['ownerDocument'],_0x573439),_0x51f513=_0x57eb77(_0x51f0f8['appendChild'](_0x573439),'script'),_0xcb17ad&&_0x506465(_0x51f513),_0x1bbf20){
for(_0x4f8860=0x0;
_0x573439=_0x51f513[_0x4f8860++];
)_0x53422b['test'](_0x573439['type']||'')&&_0x1bbf20['push'](_0x573439);

}
}return _0x51f0f8;

}function _0x242bce(){
return!0x0;

}function _0x3cecbb(){
return!0x1;

}function _0x2f5801(){
try{
return _0x178833['activeElement'];

}catch(_0x33e144){

}
}function _0x23a33b(_0x297500,_0x25230a,_0x1e259b,_0x377e05,_0x4062b5,_0x2848fa){
var _0x133236,_0x343438;
if('object'==typeof _0x25230a){
'string'!=typeof _0x1e259b&&(_0x377e05=_0x377e05||_0x1e259b,_0x1e259b=void 0x0);
for(_0x343438 in _0x25230a)_0x23a33b(_0x297500,_0x343438,_0x1e259b,_0x377e05,_0x25230a[_0x343438],_0x2848fa);
return _0x297500;

}if(null==_0x377e05&&null==_0x4062b5?(_0x4062b5=_0x1e259b,_0x377e05=_0x1e259b=void 0x0):null==_0x4062b5&&('string'==typeof _0x1e259b?(_0x4062b5=_0x377e05,_0x377e05=void 0x0):(_0x4062b5=_0x377e05,_0x377e05=_0x1e259b,_0x1e259b=void 0x0)),!0x1===_0x4062b5)_0x4062b5=_0x3cecbb;
else{
if(!_0x4062b5)return _0x297500;

}return 0x1===_0x2848fa&&(_0x133236=_0x4062b5,_0x4062b5=function(_0x1126dc){
return _0xbe7633()['off'](_0x1126dc),_0x133236['apply'](this,arguments);

},_0x4062b5['guid']=_0x133236['guid']||(_0x133236['guid']=_0xbe7633['guid']++)),_0x297500['each'](function(){
_0xbe7633['event']['add'](this,_0x25230a,_0x4062b5,_0x377e05,_0x1e259b);

});

}function _0x18fdbf(_0x460d38,_0x290bcd){
return _0x262ae6(_0x460d38,'table')&&_0x262ae6(0xb!==_0x290bcd['nodeType']?_0x290bcd:_0x290bcd['firstChild'],'tr')?_0xbe7633('>tbody',_0x460d38)[0x0]||_0x460d38:_0x460d38;

}function _0x13a561(_0x23dea2){
return _0x23dea2['type']=(null!==_0x23dea2['getAttribute']('type'))+'/'+_0x23dea2['type'],_0x23dea2;

}function _0x546e3a(_0x5a460c){
var _0x31a607=_0x32a564['exec'](_0x5a460c['type']);
return _0x31a607?_0x5a460c['type']=_0x31a607[0x1]:_0x5a460c['removeAttribute']('type'),_0x5a460c;

}function _0x7fb727(_0x2efb4a,_0x4a3304){
var _0x521cd4,_0x1aef97,_0xe6ea56,_0x4f7374,_0x4a1495,_0x581b5d;
if(0x1===_0x4a3304['nodeType']){
if(_0x1cc3bb['hasData'](_0x2efb4a)&&(_0x521cd4=_0x1cc3bb['access'](_0x2efb4a),_0x1aef97=_0x1cc3bb['set'](_0x4a3304,_0x521cd4),_0x581b5d=_0x521cd4['events']))for(_0xe6ea56 in(delete _0x1aef97['handle'],_0x1aef97['events']={

},_0x581b5d)){
_0x521cd4=0x0;
for(_0x1aef97=_0x581b5d[_0xe6ea56]['length'];
_0x521cd4<_0x1aef97;
_0x521cd4++)_0xbe7633['event']['add'](_0x4a3304,_0xe6ea56,_0x581b5d[_0xe6ea56][_0x521cd4]);

}_0x34f5ec['hasData'](_0x2efb4a)&&(_0x4f7374=_0x34f5ec['access'](_0x2efb4a),_0x4a1495=_0xbe7633['extend']({

},_0x4f7374),_0x34f5ec['set'](_0x4a3304,_0x4a1495));

}
}function _0x59c558(_0x28a0f5,_0x4d43ee,_0x3609b8,_0x25834d){
_0x4d43ee=_0x509598['apply']([],_0x4d43ee);
var _0x4cbafd,_0x503c3f,_0x51f80c,_0x1e8e9a,_0x4d6e53=0x0,_0x4f3270=_0x28a0f5['length'],_0x31fd80=_0x4f3270-0x1,_0x5561df=_0x4d43ee[0x0],_0x25dd32=_0xbe7633['isFunction'](_0x5561df);
if(_0x25dd32||0x1<_0x4f3270&&'string'==typeof _0x5561df&&!_0x4e3c4d['checkClone']&&_0x2c60d9['test'](_0x5561df))return _0x28a0f5['each'](function(_0x51a952){
var _0x23664d=_0x28a0f5['eq'](_0x51a952);
_0x25dd32&&(_0x4d43ee[0x0]=_0x5561df['call'](this,_0x51a952,_0x23664d['html']())),_0x59c558(_0x23664d,_0x4d43ee,_0x3609b8,_0x25834d);

});
if(_0x4f3270&&(_0x4cbafd=_0x226339(_0x4d43ee,_0x28a0f5[0x0]['ownerDocument'],!0x1,_0x28a0f5,_0x25834d),_0x503c3f=_0x4cbafd['firstChild'],0x1===_0x4cbafd['childNodes']['length']&&(_0x4cbafd=_0x503c3f),_0x503c3f||_0x25834d)){
_0x503c3f=_0xbe7633['map'](_0x57eb77(_0x4cbafd,'script'),_0x13a561);
for(_0x51f80c=_0x503c3f['length'];
_0x4d6e53<_0x4f3270;
_0x4d6e53++)_0x1e8e9a=_0x4cbafd,_0x4d6e53!==_0x31fd80&&(_0x1e8e9a=_0xbe7633['clone'](_0x1e8e9a,!0x0,!0x0),_0x51f80c&&_0xbe7633['merge'](_0x503c3f,_0x57eb77(_0x1e8e9a,'script'))),_0x3609b8['call'](_0x28a0f5[_0x4d6e53],_0x1e8e9a,_0x4d6e53);
if(_0x51f80c){
_0x4cbafd=_0x503c3f[_0x503c3f['length']-0x1]['ownerDocument'],_0xbe7633['map'](_0x503c3f,_0x546e3a);
for(_0x4d6e53=0x0;
_0x4d6e53<_0x51f80c;
_0x4d6e53++)_0x1e8e9a=_0x503c3f[_0x4d6e53],_0x53422b['test'](_0x1e8e9a['type']||'')&&!_0x1cc3bb['access'](_0x1e8e9a,'globalEval')&&_0xbe7633['contains'](_0x4cbafd,_0x1e8e9a)&&(_0x1e8e9a['src']?_0xbe7633['_evalUrl']&&_0xbe7633['_evalUrl'](_0x1e8e9a['src']):_0x560b96(_0x1e8e9a['textContent']['replace'](_0x180d6d,''),_0x4cbafd));

}
}return _0x28a0f5;

}function _0x240339(_0x267ff1,_0x64a1ef,_0x279645){
for(var _0xb07eb9=_0x64a1ef?_0xbe7633['filter'](_0x64a1ef,_0x267ff1):_0x267ff1,_0x596e45=0x0;
null!=(_0x64a1ef=_0xb07eb9[_0x596e45]);
_0x596e45++)_0x279645||0x1!==_0x64a1ef['nodeType']||_0xbe7633['cleanData'](_0x57eb77(_0x64a1ef)),_0x64a1ef['parentNode']&&(_0x279645&&_0xbe7633['contains'](_0x64a1ef['ownerDocument'],_0x64a1ef)&&_0x506465(_0x57eb77(_0x64a1ef,'script')),_0x64a1ef['parentNode']['removeChild'](_0x64a1ef));
return _0x267ff1;

}function _0x4f23da(_0x833b03,_0x34ccd8,_0x409adf){
var _0x507cb1,_0x55715f,_0x4562f4,_0x4952a6,_0x4947e9=_0x833b03['style'];
return _0x409adf=_0x409adf||_0x4cc6cc(_0x833b03),_0x409adf&&(_0x4952a6=_0x409adf['getPropertyValue'](_0x34ccd8)||_0x409adf[_0x34ccd8],''!==_0x4952a6||_0xbe7633['contains'](_0x833b03['ownerDocument'],_0x833b03)||(_0x4952a6=_0xbe7633['style'](_0x833b03,_0x34ccd8)),!_0x4e3c4d['pixelMarginRight']()&&_0x1d6829['test'](_0x4952a6)&&_0x294ced['test'](_0x34ccd8)&&(_0x507cb1=_0x4947e9['width'],_0x55715f=_0x4947e9['minWidth'],_0x4562f4=_0x4947e9['maxWidth'],_0x4947e9['minWidth']=_0x4947e9['maxWidth']=_0x4947e9['width']=_0x4952a6,_0x4952a6=_0x409adf['width'],_0x4947e9['width']=_0x507cb1,_0x4947e9['minWidth']=_0x55715f,_0x4947e9['maxWidth']=_0x4562f4)),void 0x0!==_0x4952a6?_0x4952a6+'':_0x4952a6;

}function _0x2a5f5f(_0x3b7d7c,_0x5ea263){
return{
'get':function(){
return _0x3b7d7c()?void delete this['get']:(this['get']=_0x5ea263)['apply'](this,arguments);

}
};

}function _0x306d35(_0x41d896){
var _0x5bc10a=_0xbe7633['cssProps'][_0x41d896];
if(!_0x5bc10a){
var _0x5bc10a=_0xbe7633['cssProps'],_0xeb2b90;
_0x4cd602:if(_0xeb2b90=_0x41d896,!(_0xeb2b90 in _0x1ad164)){
for(var _0x1a2e59=_0xeb2b90[0x0]['toUpperCase']()+_0xeb2b90['slice'](0x1),_0x24018e=_0x5f6f98['length'];
_0x24018e--;
)if(_0xeb2b90=_0x5f6f98[_0x24018e]+_0x1a2e59,_0xeb2b90 in _0x1ad164)break _0x4cd602;
_0xeb2b90=void 0x0;

}_0x5bc10a=_0x5bc10a[_0x41d896]=_0xeb2b90||_0x41d896;

}return _0x5bc10a;

}function _0x580636(_0x28dea8,_0x16e7e0,_0x2b8566){
return(_0x28dea8=_0x355885['exec'](_0x16e7e0))?Math['max'](0x0,_0x28dea8[0x2]-(_0x2b8566||0x0))+(_0x28dea8[0x3]||'px'):_0x16e7e0;

}function _0x105ec4(_0x1efa4e,_0x1fac1a,_0x23e04b,_0x1b938f,_0x591a70){
var _0x5d4c39=0x0;
for(_0x1fac1a=_0x23e04b===(_0x1b938f?'border':'content')?0x4:'width'===_0x1fac1a?0x1:0x0;
0x4>_0x1fac1a;
_0x1fac1a+=0x2)'margin'===_0x23e04b&&(_0x5d4c39+=_0xbe7633['css'](_0x1efa4e,_0x23e04b+_0x8b9d62[_0x1fac1a],!0x0,_0x591a70)),_0x1b938f?('content'===_0x23e04b&&(_0x5d4c39-=_0xbe7633['css'](_0x1efa4e,'padding'+_0x8b9d62[_0x1fac1a],!0x0,_0x591a70)),'margin'!==_0x23e04b&&(_0x5d4c39-=_0xbe7633['css'](_0x1efa4e,'border'+_0x8b9d62[_0x1fac1a]+'Width',!0x0,_0x591a70))):(_0x5d4c39+=_0xbe7633['css'](_0x1efa4e,'padding'+_0x8b9d62[_0x1fac1a],!0x0,_0x591a70),'padding'!==_0x23e04b&&(_0x5d4c39+=_0xbe7633['css'](_0x1efa4e,'border'+_0x8b9d62[_0x1fac1a]+'Width',!0x0,_0x591a70)));
return _0x5d4c39;

}function _0x296b83(_0x3b4c3f,_0x5bb647,_0x3b5d8e){
var _0x40d4f5,_0x640cda=_0x4cc6cc(_0x3b4c3f),_0xc6c2f=_0x4f23da(_0x3b4c3f,_0x5bb647,_0x640cda),_0x2b881e='border-box'===_0xbe7633['css'](_0x3b4c3f,'boxSizing',!0x1,_0x640cda);
return _0x1d6829['test'](_0xc6c2f)?_0xc6c2f:(_0x40d4f5=_0x2b881e&&(_0x4e3c4d['boxSizingReliable']()||_0xc6c2f===_0x3b4c3f['style'][_0x5bb647]),'auto'===_0xc6c2f&&(_0xc6c2f=_0x3b4c3f['offset'+_0x5bb647[0x0]['toUpperCase']()+_0x5bb647['slice'](0x1)]),_0xc6c2f=parseFloat(_0xc6c2f)||0x0,_0xc6c2f+_0x105ec4(_0x3b4c3f,_0x5bb647,_0x3b5d8e||(_0x2b881e?'border':'content'),_0x40d4f5,_0x640cda)+'px');

}function _0x23456d(_0x1e9365,_0x118066,_0x803955,_0x23a676,_0xd7506c){
return new _0x23456d['prototype']['init'](_0x1e9365,_0x118066,_0x803955,_0x23a676,_0xd7506c);

}function _0x142ffc(){
_0x310e42&&(!0x1===_0x178833['hidden']&&_0x453a09['requestAnimationFrame']?_0x453a09['requestAnimationFrame'](_0x142ffc):_0x453a09['setTimeout'](_0x142ffc,_0xbe7633['fx']['interval']),_0xbe7633['fx']['tick']());

}function _0x53bc33(){
return _0x453a09['setTimeout'](function(){
_0x4ccc12=void 0x0;

}),_0x4ccc12=_0xbe7633['now']();

}function _0x1c9f1d(_0x571bc7,_0x251dfc){
var _0x31dfe9,_0x202654=0x0,_0x904da9={
'height':_0x571bc7
};
for(_0x251dfc=_0x251dfc?0x1:0x0;
0x4>_0x202654;
_0x202654+=0x2-_0x251dfc)_0x31dfe9=_0x8b9d62[_0x202654],_0x904da9['margin'+_0x31dfe9]=_0x904da9['padding'+_0x31dfe9]=_0x571bc7;
return _0x251dfc&&(_0x904da9['opacity']=_0x904da9['width']=_0x571bc7),_0x904da9;

}function _0x509ee9(_0x5a96ec,_0x3a7667,_0x36c24c){
for(var _0x394794,_0x51b48e=(_0x2c8fda['tweeners'][_0x3a7667]||[])['concat'](_0x2c8fda['tweeners']['*']),_0x2066d0=0x0,_0x483212=_0x51b48e['length'];
_0x2066d0<_0x483212;
_0x2066d0++)if(_0x394794=_0x51b48e[_0x2066d0]['call'](_0x36c24c,_0x3a7667,_0x5a96ec))return _0x394794;

}function _0x2c8fda(_0x54b1c7,_0x28add0,_0x694fc6){
var _0x23cabe,_0x3387df,_0x17db99=0x0,_0x3d2d60=_0x2c8fda['prefilters']['length'],_0x2933c3=_0xbe7633['Deferred']()['always'](function(){
delete _0x31d08c['elem'];

}),_0x31d08c=function(){
if(_0x3387df)return!0x1;
for(var _0x7a5c1f=_0x4ccc12||_0x53bc33(),_0x7a5c1f=Math['max'](0x0,_0x5a1308['startTime']+_0x5a1308['duration']-_0x7a5c1f),_0x363f40=0x1-(_0x7a5c1f/_0x5a1308['duration']||0x0),_0x5039c5=0x0,_0x97c912=_0x5a1308['tweens']['length'];
_0x5039c5<_0x97c912;
_0x5039c5++)_0x5a1308['tweens'][_0x5039c5]['run'](_0x363f40);
return _0x2933c3['notifyWith'](_0x54b1c7,[_0x5a1308,_0x363f40,_0x7a5c1f]),0x1>_0x363f40&&_0x97c912?_0x7a5c1f:(_0x97c912||_0x2933c3['notifyWith'](_0x54b1c7,[_0x5a1308,0x1,0x0]),_0x2933c3['resolveWith'](_0x54b1c7,[_0x5a1308]),!0x1);

},_0x5a1308=_0x2933c3['promise']({
'elem':_0x54b1c7,'props':_0xbe7633['extend']({

},_0x28add0),'opts':_0xbe7633['extend'](!0x0,{
'specialEasing':{

},'easing':_0xbe7633['easing']['_default']
},_0x694fc6),'originalProperties':_0x28add0,'originalOptions':_0x694fc6,'startTime':_0x4ccc12||_0x53bc33(),'duration':_0x694fc6['duration'],'tweens':[],'createTween':function(_0x1ece19,_0x24a0e5){
var _0x351211=_0xbe7633['Tween'](_0x54b1c7,_0x5a1308['opts'],_0x1ece19,_0x24a0e5,_0x5a1308['opts']['specialEasing'][_0x1ece19]||_0x5a1308['opts']['easing']);
return _0x5a1308['tweens']['push'](_0x351211),_0x351211;

},'stop':function(_0x1688d5){
var _0x33a6ef=0x0,_0x173024=_0x1688d5?_0x5a1308['tweens']['length']:0x0;
if(_0x3387df)return this;
for(_0x3387df=!0x0;
_0x33a6ef<_0x173024;
_0x33a6ef++)_0x5a1308['tweens'][_0x33a6ef]['run'](0x1);
return _0x1688d5?(_0x2933c3['notifyWith'](_0x54b1c7,[_0x5a1308,0x1,0x0]),_0x2933c3['resolveWith'](_0x54b1c7,[_0x5a1308,_0x1688d5])):_0x2933c3['rejectWith'](_0x54b1c7,[_0x5a1308,_0x1688d5]),this;

}
});
_0x28add0=_0x5a1308['props'],_0x694fc6=_0x5a1308['opts']['specialEasing'];
var _0x5a41b2,_0x2d1843,_0x22bcca,_0x30378f;
for(_0x23cabe in _0x28add0)if(_0x5a41b2=_0xbe7633['camelCase'](_0x23cabe),_0x2d1843=_0x694fc6[_0x5a41b2],_0x22bcca=_0x28add0[_0x23cabe],Array['isArray'](_0x22bcca)&&(_0x2d1843=_0x22bcca[0x1],_0x22bcca=_0x28add0[_0x23cabe]=_0x22bcca[0x0]),_0x23cabe!==_0x5a41b2&&(_0x28add0[_0x5a41b2]=_0x22bcca,delete _0x28add0[_0x23cabe]),_0x30378f=_0xbe7633['cssHooks'][_0x5a41b2],_0x30378f&&'expand'in _0x30378f){
for(_0x23cabe in(_0x22bcca=_0x30378f['expand'](_0x22bcca),delete _0x28add0[_0x5a41b2],_0x22bcca))_0x23cabe in _0x28add0||(_0x28add0[_0x23cabe]=_0x22bcca[_0x23cabe],_0x694fc6[_0x23cabe]=_0x2d1843);

}else _0x694fc6[_0x5a41b2]=_0x2d1843;
for(;
_0x17db99<_0x3d2d60;
_0x17db99++)if(_0x23cabe=_0x2c8fda['prefilters'][_0x17db99]['call'](_0x5a1308,_0x54b1c7,_0x28add0,_0x5a1308['opts']))return _0xbe7633['isFunction'](_0x23cabe['stop'])&&(_0xbe7633['_queueHooks'](_0x5a1308['elem'],_0x5a1308['opts']['queue'])['stop']=_0xbe7633['proxy'](_0x23cabe['stop'],_0x23cabe)),_0x23cabe;
return _0xbe7633['map'](_0x28add0,_0x509ee9,_0x5a1308),_0xbe7633['isFunction'](_0x5a1308['opts']['start'])&&_0x5a1308['opts']['start']['call'](_0x54b1c7,_0x5a1308),_0x5a1308['progress'](_0x5a1308['opts']['progress'])['done'](_0x5a1308['opts']['done'],_0x5a1308['opts']['complete'])['fail'](_0x5a1308['opts']['fail'])['always'](_0x5a1308['opts']['always']),_0xbe7633['fx']['timer'](_0xbe7633['extend'](_0x31d08c,{
'elem':_0x54b1c7,'anim':_0x5a1308,'queue':_0x5a1308['opts']['queue']
})),_0x5a1308;

}function _0x2acf21(_0x86f9d8){
return(_0x86f9d8['match'](_0x2802d3)||[])['join']('\x20');

}function _0x14c87f(_0x6e180c){
return _0x6e180c['getAttribute']&&_0x6e180c['getAttribute']('class')||'';

}function _0x503faa(_0x2724a8,_0x151108,_0x9f9ebf,_0xf26fc4){
var _0x3b094b;
if(Array['isArray'](_0x151108))_0xbe7633['each'](_0x151108,function(_0x404441,_0x1adb2c){
_0x9f9ebf||_0x468088['test'](_0x2724a8)?_0xf26fc4(_0x2724a8,_0x1adb2c):_0x503faa(_0x2724a8+'['+('object'==typeof _0x1adb2c&&null!=_0x1adb2c?_0x404441:'')+']',_0x1adb2c,_0x9f9ebf,_0xf26fc4);

});
else{
if(_0x9f9ebf||'object'!==_0xbe7633['type'](_0x151108))_0xf26fc4(_0x2724a8,_0x151108);
else{
for(_0x3b094b in _0x151108)_0x503faa(_0x2724a8+'['+_0x3b094b+']',_0x151108[_0x3b094b],_0x9f9ebf,_0xf26fc4);

}
}
}function _0x38ad92(_0x1cc262){
return function(_0x403dc3,_0x8a237b){
'string'!=typeof _0x403dc3&&(_0x8a237b=_0x403dc3,_0x403dc3='*');
var _0x59468c,_0x22755e=0x0,_0x5671e3=_0x403dc3['toLowerCase']()['match'](_0x2802d3)||[];
if(_0xbe7633['isFunction'](_0x8a237b)){
for(;
_0x59468c=_0x5671e3[_0x22755e++];
)'+'===_0x59468c[0x0]?(_0x59468c=_0x59468c['slice'](0x1)||'*',(_0x1cc262[_0x59468c]=_0x1cc262[_0x59468c]||[])['unshift'](_0x8a237b)):(_0x1cc262[_0x59468c]=_0x1cc262[_0x59468c]||[])['push'](_0x8a237b);

}
};

}function _0x44a984(_0xc0aacd,_0x35d045,_0x309c0a,_0x576b7e){
function _0x635e20(_0x3e3cd5){
var _0x170858;
return _0x30daac[_0x3e3cd5]=!0x0,_0xbe7633['each'](_0xc0aacd[_0x3e3cd5]||[],function(_0x33a0b0,_0x5c0337){
var _0xe7c145=_0x5c0337(_0x35d045,_0x309c0a,_0x576b7e);
return'string'!=typeof _0xe7c145||_0x3f6f03||_0x30daac[_0xe7c145]?_0x3f6f03?!(_0x170858=_0xe7c145):void 0x0:(_0x35d045['dataTypes']['unshift'](_0xe7c145),_0x635e20(_0xe7c145),!0x1);

}),_0x170858;

}var _0x30daac={

},_0x3f6f03=_0xc0aacd===_0x5df429;
return _0x635e20(_0x35d045['dataTypes'][0x0])||!_0x30daac['*']&&_0x635e20('*');

}function _0x1ab870(_0x42a8dc,_0x2a18fb){
var _0x47fe48,_0x197b32,_0x510cf0=_0xbe7633['ajaxSettings']['flatOptions']||{

};
for(_0x47fe48 in _0x2a18fb)void 0x0!==_0x2a18fb[_0x47fe48]&&((_0x510cf0[_0x47fe48]?_0x42a8dc:_0x197b32||(_0x197b32={

}))[_0x47fe48]=_0x2a18fb[_0x47fe48]);
return _0x197b32&&_0xbe7633['extend'](!0x0,_0x42a8dc,_0x197b32),_0x42a8dc;

}var _0x36e9b5=[],_0x178833=_0x453a09['document'],_0x1812cd=Object['getPrototypeOf'],_0x80d5bd=_0x36e9b5['slice'],_0x509598=_0x36e9b5['concat'],_0x37d4e7=_0x36e9b5['push'],_0x524795=_0x36e9b5['indexOf'],_0x4b71f5={

},_0x336a78=_0x4b71f5['toString'],_0x422921=_0x4b71f5['hasOwnProperty'],_0x419730=_0x422921['toString'],_0x3ca642=_0x419730['call'](Object),_0x4e3c4d={

},_0xbe7633=function(_0xf22ef9,_0xca5ca2){
return new _0xbe7633['fn']['init'](_0xf22ef9,_0xca5ca2);

},_0x2bf507=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x28f176=/^-ms-/,_0x3f22f4=/-([a-z])/g,_0x3a3caf=function(_0x123270,_0x45da9a){
return _0x45da9a['toUpperCase']();

};
_0xbe7633['fn']=_0xbe7633['prototype']={
'jquery':'3.2.1','constructor':_0xbe7633,'length':0x0,'toArray':function(){
return _0x80d5bd['call'](this);

},'get':function(_0x5a80b6){
return null==_0x5a80b6?_0x80d5bd['call'](this):0x0>_0x5a80b6?this[_0x5a80b6+this['length']]:this[_0x5a80b6];

},'pushStack':function(_0x4de99f){
return _0x4de99f=_0xbe7633['merge'](this['constructor'](),_0x4de99f),(_0x4de99f['prevObject']=this,_0x4de99f);

},'each':function(_0x11b41d){
return _0xbe7633['each'](this,_0x11b41d);

},'map':function(_0x412ed8){
return this['pushStack'](_0xbe7633['map'](this,function(_0x202986,_0x25f145){
return _0x412ed8['call'](_0x202986,_0x25f145,_0x202986);

}));

},'slice':function(){
return this['pushStack'](_0x80d5bd['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x33789b){
var _0x5abb95=this['length'];
return _0x33789b=+_0x33789b+(0x0>_0x33789b?_0x5abb95:0x0),this['pushStack'](0x0<=_0x33789b&&_0x33789b<_0x5abb95?[this[_0x33789b]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x37d4e7,'sort':_0x36e9b5['sort'],'splice':_0x36e9b5['splice']
},_0xbe7633['extend']=_0xbe7633['fn']['extend']=function(){
var _0x463570,_0x1bbbd8,_0x4761f5,_0x40b520,_0x37ae4e,_0x2e35eb,_0x2eaa5a=arguments[0x0]||{

},_0x161763=0x1,_0x4b0e86=arguments['length'],_0x1e300c=!0x1;
'boolean'==typeof _0x2eaa5a&&(_0x1e300c=_0x2eaa5a,_0x2eaa5a=arguments[_0x161763]||{

},_0x161763++),'object'==typeof _0x2eaa5a||_0xbe7633['isFunction'](_0x2eaa5a)||(_0x2eaa5a={

});
for(_0x161763===_0x4b0e86&&(_0x2eaa5a=this,_0x161763--);
_0x161763<_0x4b0e86;
_0x161763++)if(null!=(_0x463570=arguments[_0x161763])){
for(_0x1bbbd8 in _0x463570)_0x4761f5=_0x2eaa5a[_0x1bbbd8],_0x40b520=_0x463570[_0x1bbbd8],_0x2eaa5a!==_0x40b520&&(_0x1e300c&&_0x40b520&&(_0xbe7633['isPlainObject'](_0x40b520)||(_0x37ae4e=Array['isArray'](_0x40b520)))?(_0x37ae4e?(_0x37ae4e=!0x1,_0x2e35eb=_0x4761f5&&Array['isArray'](_0x4761f5)?_0x4761f5:[]):_0x2e35eb=_0x4761f5&&_0xbe7633['isPlainObject'](_0x4761f5)?_0x4761f5:{

},_0x2eaa5a[_0x1bbbd8]=_0xbe7633['extend'](_0x1e300c,_0x2e35eb,_0x40b520)):void 0x0!==_0x40b520&&(_0x2eaa5a[_0x1bbbd8]=_0x40b520));

}return _0x2eaa5a;

},_0xbe7633['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x505731){
throw Error(_0x505731);

},'noop':function(){

},'isFunction':function(_0x5b5895){
return'function'===_0xbe7633['type'](_0x5b5895);

},'isWindow':function(_0x2d8188){
return null!=_0x2d8188&&_0x2d8188===_0x2d8188['window'];

},'isNumeric':function(_0x1fb92a){
var _0x3f8258=_0xbe7633['type'](_0x1fb92a);
return('number'===_0x3f8258||'string'===_0x3f8258)&&!isNaN(_0x1fb92a-parseFloat(_0x1fb92a));

},'isPlainObject':function(_0x3d1e3c){
var _0x2de5ae,_0x3b1040;
return!(!_0x3d1e3c||'[object\x20Object]'!==_0x336a78['call'](_0x3d1e3c))&&(!(_0x2de5ae=_0x1812cd(_0x3d1e3c))||(_0x3b1040=_0x422921['call'](_0x2de5ae,'constructor')&&_0x2de5ae['constructor'],'function'==typeof _0x3b1040&&_0x419730['call'](_0x3b1040)===_0x3ca642));

},'isEmptyObject':function(_0x3bba00){
for(var _0x319845 in _0x3bba00)return!0x1;
return!0x0;

},'type':function(_0x5d3aa5){
return null==_0x5d3aa5?_0x5d3aa5+'':'object'==typeof _0x5d3aa5||'function'==typeof _0x5d3aa5?_0x4b71f5[_0x336a78['call'](_0x5d3aa5)]||'object':typeof _0x5d3aa5;

},'globalEval':function(_0x211a39){
_0x560b96(_0x211a39);

},'camelCase':function(_0x5b89bb){
return _0x5b89bb['replace'](_0x28f176,'ms-')['replace'](_0x3f22f4,_0x3a3caf);

},'each':function(_0x517e54,_0xcd13ff){
var _0xfa7d84,_0x4834bc=0x0;
if(_0x2f8c47(_0x517e54)){
for(_0xfa7d84=_0x517e54['length'];
_0x4834bc<_0xfa7d84&&!0x1!==_0xcd13ff['call'](_0x517e54[_0x4834bc],_0x4834bc,_0x517e54[_0x4834bc]);
_0x4834bc++);

}else{
for(_0x4834bc in _0x517e54)if(!0x1===_0xcd13ff['call'](_0x517e54[_0x4834bc],_0x4834bc,_0x517e54[_0x4834bc]))break;

}return _0x517e54;

},'trim':function(_0x828a6d){
return null==_0x828a6d?'':(_0x828a6d+'')['replace'](_0x2bf507,'');

},'makeArray':function(_0x3fd638,_0x1d79f5){
var _0x1f8045=_0x1d79f5||[];
return null!=_0x3fd638&&(_0x2f8c47(Object(_0x3fd638))?_0xbe7633['merge'](_0x1f8045,'string'==typeof _0x3fd638?[_0x3fd638]:_0x3fd638):_0x37d4e7['call'](_0x1f8045,_0x3fd638)),_0x1f8045;

},'inArray':function(_0x27c955,_0x50e198,_0x75f2e8){
return null==_0x50e198?-0x1:_0x524795['call'](_0x50e198,_0x27c955,_0x75f2e8);

},'merge':function(_0x541f78,_0xfc759f){
for(var _0x500218=+_0xfc759f['length'],_0x3d1f9b=0x0,_0x2048a3=_0x541f78['length'];
_0x3d1f9b<_0x500218;
_0x3d1f9b++)_0x541f78[_0x2048a3++]=_0xfc759f[_0x3d1f9b];
return _0x541f78['length']=_0x2048a3,_0x541f78;

},'grep':function(_0xdaa8b7,_0x42158e,_0x108925){
for(var _0x2e0104=[],_0x194e9f=0x0,_0x115e40=_0xdaa8b7['length'],_0x442aff=!_0x108925;
_0x194e9f<_0x115e40;
_0x194e9f++)_0x108925=!_0x42158e(_0xdaa8b7[_0x194e9f],_0x194e9f),_0x108925!==_0x442aff&&_0x2e0104['push'](_0xdaa8b7[_0x194e9f]);
return _0x2e0104;

},'map':function(_0x3a4468,_0x471056,_0x47e8e2){
var _0xd7eccd,_0x30f0b9,_0x5cae60=0x0,_0x203f9c=[];
if(_0x2f8c47(_0x3a4468)){
for(_0xd7eccd=_0x3a4468['length'];
_0x5cae60<_0xd7eccd;
_0x5cae60++)_0x30f0b9=_0x471056(_0x3a4468[_0x5cae60],_0x5cae60,_0x47e8e2),null!=_0x30f0b9&&_0x203f9c['push'](_0x30f0b9);

}else{
for(_0x5cae60 in _0x3a4468)_0x30f0b9=_0x471056(_0x3a4468[_0x5cae60],_0x5cae60,_0x47e8e2),null!=_0x30f0b9&&_0x203f9c['push'](_0x30f0b9);

}return _0x509598['apply']([],_0x203f9c);

},'guid':0x1,'proxy':function(_0x49c72b,_0x53296b){
var _0x2a0d00,_0x3a5be4,_0x1f5be7;
if('string'==typeof _0x53296b&&(_0x2a0d00=_0x49c72b[_0x53296b],_0x53296b=_0x49c72b,_0x49c72b=_0x2a0d00),_0xbe7633['isFunction'](_0x49c72b))return _0x3a5be4=_0x80d5bd['call'](arguments,0x2),_0x1f5be7=function(){
return _0x49c72b['apply'](_0x53296b||this,_0x3a5be4['concat'](_0x80d5bd['call'](arguments)));

},_0x1f5be7['guid']=_0x49c72b['guid']=_0x49c72b['guid']||_0xbe7633['guid']++,_0x1f5be7;

},'now':Date['now'],'support':_0x4e3c4d
}),'function'==typeof Symbol&&(_0xbe7633['fn'][Symbol['iterator']]=_0x36e9b5[Symbol['iterator']]),_0xbe7633['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x14db48,_0x5f5a90){
_0x4b71f5['[object\x20'+_0x5f5a90+']']=_0x5f5a90['toLowerCase']();

});
var _0x2abb4d,_0x268d1c=_0x453a09,_0x367133=function(_0x5e3069,_0x1a68c7,_0x1feaee,_0x309e75){
var _0xdd7f9a,_0x589fa8,_0x2b32a5,_0x2dd9e4,_0x21b0ea,_0x264b42=_0x1a68c7&&_0x1a68c7['ownerDocument'],_0x4cafc6=_0x1a68c7?_0x1a68c7['nodeType']:0x9;
if(_0x1feaee=_0x1feaee||[],'string'!=typeof _0x5e3069||!_0x5e3069||0x1!==_0x4cafc6&&0x9!==_0x4cafc6&&0xb!==_0x4cafc6)return _0x1feaee;
if(!_0x309e75&&((_0x1a68c7?_0x1a68c7['ownerDocument']||_0x1a68c7:_0x17a5f3)!==_0x295378&&_0x508ead(_0x1a68c7),_0x1a68c7=_0x1a68c7||_0x295378,_0x38ddba)){
if(0xb!==_0x4cafc6&&(_0x2dd9e4=_0x19f541['exec'](_0x5e3069))){
if(_0xdd7f9a=_0x2dd9e4[0x1]){
if(0x9===_0x4cafc6){
if(!(_0x589fa8=_0x1a68c7['getElementById'](_0xdd7f9a)))return _0x1feaee;
if(_0x589fa8['id']===_0xdd7f9a)return _0x1feaee['push'](_0x589fa8),_0x1feaee;

}else{
if(_0x264b42&&(_0x589fa8=_0x264b42['getElementById'](_0xdd7f9a))&&_0x2cd429(_0x1a68c7,_0x589fa8)&&_0x589fa8['id']===_0xdd7f9a)return _0x1feaee['push'](_0x589fa8),_0x1feaee;

}
}else{
if(_0x2dd9e4[0x2])return _0x6e41ac['apply'](_0x1feaee,_0x1a68c7['getElementsByTagName'](_0x5e3069)),_0x1feaee;
if((_0xdd7f9a=_0x2dd9e4[0x3])&&_0x5a2375['getElementsByClassName']&&_0x1a68c7['getElementsByClassName'])return _0x6e41ac['apply'](_0x1feaee,_0x1a68c7['getElementsByClassName'](_0xdd7f9a)),_0x1feaee;

}
}if(_0x5a2375['qsa']&&!_0x12ad2c[_0x5e3069+'\x20']&&(!_0x583890||!_0x583890['test'](_0x5e3069))){
if(0x1!==_0x4cafc6)_0x264b42=_0x1a68c7,_0x21b0ea=_0x5e3069;
else{
if('object'!==_0x1a68c7['nodeName']['toLowerCase']()){
(_0x2b32a5=_0x1a68c7['getAttribute']('id'))?_0x2b32a5=_0x2b32a5['replace'](_0xfac6e2,_0xc59d16):_0x1a68c7['setAttribute']('id',_0x2b32a5=_0x2d0930),_0x589fa8=_0x290ad7(_0x5e3069);
for(_0xdd7f9a=_0x589fa8['length'];
_0xdd7f9a--;
)_0x589fa8[_0xdd7f9a]='#'+_0x2b32a5+'\x20'+_0x50572f(_0x589fa8[_0xdd7f9a]);
_0x21b0ea=_0x589fa8['join'](','),_0x264b42=_0x548c1c['test'](_0x5e3069)&&_0x4ff5c3(_0x1a68c7['parentNode'])||_0x1a68c7;

}
}if(_0x21b0ea)try{
return _0x6e41ac['apply'](_0x1feaee,_0x264b42['querySelectorAll'](_0x21b0ea)),_0x1feaee;

}catch(_0x5283b4){

}finally{
_0x2b32a5===_0x2d0930&&_0x1a68c7['removeAttribute']('id');

}
}
}return _0xf9e373(_0x5e3069['replace'](_0x2a3f60,'$1'),_0x1a68c7,_0x1feaee,_0x309e75);

},_0x495c15=function(){
function _0x3153c9(_0x2191b1,_0x42bdbb){
return _0x4a2c31['push'](_0x2191b1+'\x20')>_0x162c63['cacheLength']&&delete _0x3153c9[_0x4a2c31['shift']()],_0x3153c9[_0x2191b1+'\x20']=_0x42bdbb;

}var _0x4a2c31=[];
return _0x3153c9;

},_0xbe0bed=function(_0x4157cc){
return _0x4157cc[_0x2d0930]=!0x0,_0x4157cc;

},_0xb86e52=function(_0x3f346c){
var _0xd03d0c=_0x295378['createElement']('fieldset');
try{
return!!_0x3f346c(_0xd03d0c);

}catch(_0x332e81){
return!0x1;

}finally{
_0xd03d0c['parentNode']&&_0xd03d0c['parentNode']['removeChild'](_0xd03d0c);

}
},_0x130282=function(_0x2bbe03,_0x2da412){
for(var _0x3382bf=_0x2bbe03['split']('|'),_0x46a4ad=_0x3382bf['length'];
_0x46a4ad--;
)_0x162c63['attrHandle'][_0x3382bf[_0x46a4ad]]=_0x2da412;

},_0x3df296=function(_0x4aea44,_0xb00b2){
var _0x465350=_0xb00b2&&_0x4aea44,_0x134528=_0x465350&&0x1===_0x4aea44['nodeType']&&0x1===_0xb00b2['nodeType']&&_0x4aea44['sourceIndex']-_0xb00b2['sourceIndex'];
if(_0x134528)return _0x134528;
if(_0x465350){
for(;
_0x465350=_0x465350['nextSibling'];
)if(_0x465350===_0xb00b2)return-0x1;

}return _0x4aea44?0x1:-0x1;

},_0x453594=function(_0x5bf1c0){
return function(_0x22e33e){
return'input'===_0x22e33e['nodeName']['toLowerCase']()&&_0x22e33e['type']===_0x5bf1c0;

};

},_0x62c0c=function(_0x5ad0c1){
return function(_0x58aa52){
var _0x10ec8a=_0x58aa52['nodeName']['toLowerCase']();
return('input'===_0x10ec8a||'button'===_0x10ec8a)&&_0x58aa52['type']===_0x5ad0c1;

};

},_0x4ff628=function(_0x5ee5){
return function(_0x3a6aff){
return'form'in _0x3a6aff?_0x3a6aff['parentNode']&&!0x1===_0x3a6aff['disabled']?'label'in _0x3a6aff?'label'in _0x3a6aff['parentNode']?_0x3a6aff['parentNode']['disabled']===_0x5ee5:_0x3a6aff['disabled']===_0x5ee5:_0x3a6aff['isDisabled']===_0x5ee5||_0x3a6aff['isDisabled']!==!_0x5ee5&&_0x4d4df8(_0x3a6aff)===_0x5ee5:_0x3a6aff['disabled']===_0x5ee5:'label'in _0x3a6aff&&_0x3a6aff['disabled']===_0x5ee5;

};

},_0x15aeba=function(_0x5a8c42){
return _0xbe0bed(function(_0x1042a6){
return _0x1042a6=+_0x1042a6,_0xbe0bed(function(_0x2368af,_0x3cf0d8){
for(var _0x42ef31,_0x48ec63=_0x5a8c42([],_0x2368af['length'],_0x1042a6),_0x2b6654=_0x48ec63['length'];
_0x2b6654--;
)_0x2368af[_0x42ef31=_0x48ec63[_0x2b6654]]&&(_0x2368af[_0x42ef31]=!(_0x3cf0d8[_0x42ef31]=_0x2368af[_0x42ef31]));

});

});

},_0x4ff5c3=function(_0x18a3fe){
return _0x18a3fe&&'undefined'!=typeof _0x18a3fe['getElementsByTagName']&&_0x18a3fe;

},_0x3d1358=function(){

},_0x50572f=function(_0x2ef9f1){
for(var _0x1dd9be=0x0,_0x5dab72=_0x2ef9f1['length'],_0x49f849='';
_0x1dd9be<_0x5dab72;
_0x1dd9be++)_0x49f849+=_0x2ef9f1[_0x1dd9be]['value'];
return _0x49f849;

},_0x191de8=function(_0x12eeed,_0xe64815,_0x20b2b1){
var _0x124794=_0xe64815['dir'],_0x26f2f7=_0xe64815['next'],_0x5c461e=_0x26f2f7||_0x124794,_0x25973d=_0x20b2b1&&'parentNode'===_0x5c461e,_0x498d66=_0xf6565c++;
return _0xe64815['first']?function(_0x8272d3,_0xb14be8,_0x48390a){
for(;
_0x8272d3=_0x8272d3[_0x124794];
)if(0x1===_0x8272d3['nodeType']||_0x25973d)return _0x12eeed(_0x8272d3,_0xb14be8,_0x48390a);
return!0x1;

}:function(_0x27bbf2,_0x573bd8,_0x281eea){
var _0x1b054c,_0x509d99,_0x2b2d46,_0x28a537=[_0x413574,_0x498d66];
if(_0x281eea)for(;
_0x27bbf2=_0x27bbf2[_0x124794];
){
if((0x1===_0x27bbf2['nodeType']||_0x25973d)&&_0x12eeed(_0x27bbf2,_0x573bd8,_0x281eea))return!0x0;

}else{
for(;
_0x27bbf2=_0x27bbf2[_0x124794];
)if(0x1===_0x27bbf2['nodeType']||_0x25973d){
if(_0x2b2d46=_0x27bbf2[_0x2d0930]||(_0x27bbf2[_0x2d0930]={

}),_0x509d99=_0x2b2d46[_0x27bbf2['uniqueID']]||(_0x2b2d46[_0x27bbf2['uniqueID']]={

}),_0x26f2f7&&_0x26f2f7===_0x27bbf2['nodeName']['toLowerCase']())_0x27bbf2=_0x27bbf2[_0x124794]||_0x27bbf2;
else{
if((_0x1b054c=_0x509d99[_0x5c461e])&&_0x1b054c[0x0]===_0x413574&&_0x1b054c[0x1]===_0x498d66)return _0x28a537[0x2]=_0x1b054c[0x2];
if(_0x509d99[_0x5c461e]=_0x28a537,_0x28a537[0x2]=_0x12eeed(_0x27bbf2,_0x573bd8,_0x281eea))return!0x0;

}
}
}return!0x1;

};

},_0x4a659b=function(_0xd4f541){
return 0x1<_0xd4f541['length']?function(_0x4c4ff4,_0x3bd8d6,_0x502368){
for(var _0xce1531=_0xd4f541['length'];
_0xce1531--;
)if(!_0xd4f541[_0xce1531](_0x4c4ff4,_0x3bd8d6,_0x502368))return!0x1;
return!0x0;

}:_0xd4f541[0x0];

},_0x57f866=function(_0x542ec6,_0x3537f8,_0x239191,_0x392c85,_0x47f5da){
for(var _0x45471c,_0x426543=[],_0x18ff3e=0x0,_0x21efca=_0x542ec6['length'],_0x55c2c7=null!=_0x3537f8;
_0x18ff3e<_0x21efca;
_0x18ff3e++)(_0x45471c=_0x542ec6[_0x18ff3e])&&(_0x239191&&!_0x239191(_0x45471c,_0x392c85,_0x47f5da)||(_0x426543['push'](_0x45471c),_0x55c2c7&&_0x3537f8['push'](_0x18ff3e)));
return _0x426543;

},_0x1c1f89=function(_0xf2e71,_0x40cc95,_0x17ba63,_0x202b08,_0xe48db3,_0x44b4e9){
return _0x202b08&&!_0x202b08[_0x2d0930]&&(_0x202b08=_0x1c1f89(_0x202b08)),_0xe48db3&&!_0xe48db3[_0x2d0930]&&(_0xe48db3=_0x1c1f89(_0xe48db3,_0x44b4e9)),_0xbe0bed(function(_0x393cff,_0x3392b5,_0x56aaaa,_0x13f835){
var _0x41fe13,_0x1970c9,_0x5bf03e=[],_0x5d24a1=[],_0x94fdb7=_0x3392b5['length'],_0x3784ed;
if(!(_0x3784ed=_0x393cff)){
_0x3784ed=_0x40cc95||'*';
for(var _0x2c945e=_0x56aaaa['nodeType']?[_0x56aaaa]:_0x56aaaa,_0x168d31=[],_0x29eee8=0x0,_0x4ae6a1=_0x2c945e['length'];
_0x29eee8<_0x4ae6a1;
_0x29eee8++)_0x367133(_0x3784ed,_0x2c945e[_0x29eee8],_0x168d31);
_0x3784ed=_0x168d31;

}_0x3784ed=!_0xf2e71||!_0x393cff&&_0x40cc95?_0x3784ed:_0x57f866(_0x3784ed,_0x5bf03e,_0xf2e71,_0x56aaaa,_0x13f835),_0x2c945e=_0x17ba63?_0xe48db3||(_0x393cff?_0xf2e71:_0x94fdb7||_0x202b08)?[]:_0x3392b5:_0x3784ed;
if(_0x17ba63&&_0x17ba63(_0x3784ed,_0x2c945e,_0x56aaaa,_0x13f835),_0x202b08){
_0x41fe13=_0x57f866(_0x2c945e,_0x5d24a1),_0x202b08(_0x41fe13,[],_0x56aaaa,_0x13f835);
for(_0x56aaaa=_0x41fe13['length'];
_0x56aaaa--;
)(_0x1970c9=_0x41fe13[_0x56aaaa])&&(_0x2c945e[_0x5d24a1[_0x56aaaa]]=!(_0x3784ed[_0x5d24a1[_0x56aaaa]]=_0x1970c9));

}if(_0x393cff){
if(_0xe48db3||_0xf2e71){
if(_0xe48db3){
_0x41fe13=[];
for(_0x56aaaa=_0x2c945e['length'];
_0x56aaaa--;
)(_0x1970c9=_0x2c945e[_0x56aaaa])&&_0x41fe13['push'](_0x3784ed[_0x56aaaa]=_0x1970c9);
_0xe48db3(null,_0x2c945e=[],_0x41fe13,_0x13f835);

}for(_0x56aaaa=_0x2c945e['length'];
_0x56aaaa--;
)(_0x1970c9=_0x2c945e[_0x56aaaa])&&-0x1<(_0x41fe13=_0xe48db3?_0x82c26e(_0x393cff,_0x1970c9):_0x5bf03e[_0x56aaaa])&&(_0x393cff[_0x41fe13]=!(_0x3392b5[_0x41fe13]=_0x1970c9));

}
}else _0x2c945e=_0x57f866(_0x2c945e===_0x3392b5?_0x2c945e['splice'](_0x94fdb7,_0x2c945e['length']):_0x2c945e),_0xe48db3?_0xe48db3(null,_0x3392b5,_0x2c945e,_0x13f835):_0x6e41ac['apply'](_0x3392b5,_0x2c945e);

});

},_0x55805a=function(_0x317c10){
var _0x5dbe08,_0x37e82f,_0x238e8e,_0x3cc45f=_0x317c10['length'],_0x49c99c=_0x162c63['relative'][_0x317c10[0x0]['type']];
_0x37e82f=_0x49c99c||_0x162c63['relative']['\x20'];
for(var _0x868735=_0x49c99c?0x1:0x0,_0x4015f7=_0x191de8(function(_0x4caadc){
return _0x4caadc===_0x5dbe08;

},_0x37e82f,!0x0),_0x389e4b=_0x191de8(function(_0x439dae){
return-0x1<_0x82c26e(_0x5dbe08,_0x439dae);

},_0x37e82f,!0x0),_0x47879d=[function(_0x48afd4,_0x582fc0,_0x47d7f4){
return _0x48afd4=!_0x49c99c&&(_0x47d7f4||_0x582fc0!==_0x68dbf5)||((_0x5dbe08=_0x582fc0)['nodeType']?_0x4015f7(_0x48afd4,_0x582fc0,_0x47d7f4):_0x389e4b(_0x48afd4,_0x582fc0,_0x47d7f4)),(_0x5dbe08=null,_0x48afd4);

}];
_0x868735<_0x3cc45f;
_0x868735++)if(_0x37e82f=_0x162c63['relative'][_0x317c10[_0x868735]['type']])_0x47879d=[_0x191de8(_0x4a659b(_0x47879d),_0x37e82f)];
else{
if(_0x37e82f=_0x162c63['filter'][_0x317c10[_0x868735]['type']]['apply'](null,_0x317c10[_0x868735]['matches']),_0x37e82f[_0x2d0930]){
for(_0x238e8e=++_0x868735;
_0x238e8e<_0x3cc45f&&!_0x162c63['relative'][_0x317c10[_0x238e8e]['type']];
_0x238e8e++);
return _0x1c1f89(0x1<_0x868735&&_0x4a659b(_0x47879d),0x1<_0x868735&&_0x50572f(_0x317c10['slice'](0x0,_0x868735-0x1)['concat']({
'value':'\x20'===_0x317c10[_0x868735-0x2]['type']?'*':''
}))['replace'](_0x2a3f60,'$1'),_0x37e82f,_0x868735<_0x238e8e&&_0x55805a(_0x317c10['slice'](_0x868735,_0x238e8e)),_0x238e8e<_0x3cc45f&&_0x55805a(_0x317c10=_0x317c10['slice'](_0x238e8e)),_0x238e8e<_0x3cc45f&&_0x50572f(_0x317c10));

}_0x47879d['push'](_0x37e82f);

}return _0x4a659b(_0x47879d);

},_0x847b07,_0x5a2375,_0x162c63,_0x2225b0,_0xf799bb,_0x290ad7,_0x4e0a44,_0xf9e373,_0x68dbf5,_0x101f3c,_0x59732a,_0x508ead,_0x295378,_0x2b8ccd,_0x38ddba,_0x583890,_0x2214ca,_0x3aeb20,_0x2cd429,_0x2d0930='sizzle'+0x1*new Date(),_0x17a5f3=_0x268d1c['document'],_0x413574=0x0,_0xf6565c=0x0,_0x5bafb7=_0x495c15(),_0x26bfc9=_0x495c15(),_0x12ad2c=_0x495c15(),_0x57da70=function(_0x3645f8,_0x55f8c8){
return _0x3645f8===_0x55f8c8&&(_0x59732a=!0x0),0x0;

},_0x79c6d8={

}['hasOwnProperty'],_0x4f47a1=[],_0x1b2dbd=_0x4f47a1['pop'],_0x4e70f4=_0x4f47a1['push'],_0x6e41ac=_0x4f47a1['push'],_0x4bceaa=_0x4f47a1['slice'],_0x82c26e=function(_0x1ffd43,_0x4390ad){
for(var _0x5897ab=0x0,_0x78ea0d=_0x1ffd43['length'];
_0x5897ab<_0x78ea0d;
_0x5897ab++)if(_0x1ffd43[_0x5897ab]===_0x4390ad)return _0x5897ab;
return-0x1;

},_0x1ea2e6=/[\x20\t\r\n\f]+/g,_0x2a3f60=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0xee6667=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0xb1525f=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x475551=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0xa386b5=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x184a53=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x326b8c={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x59eddf=/^(?:input|select|textarea|button)$/i,_0x53b899=/^h\d$/i,_0xe37a2d=/^[^{
]+\{
\s*\[native \w/,_0x19f541=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x548c1c=/[+~]/,_0x7cf5a6=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x18f285=function(_0x2b14bc,_0x5b6481,_0x3f1f97){
return _0x2b14bc='0x'+_0x5b6481-0x10000,_0x2b14bc!==_0x2b14bc||_0x3f1f97?_0x5b6481:0x0>_0x2b14bc?String['fromCharCode'](_0x2b14bc+0x10000):String['fromCharCode'](_0x2b14bc>>0xa|0xd800,0x3ff&_0x2b14bc|0xdc00);

},_0xfac6e2=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0xc59d16=function(_0x55c121,_0x52bea3){
return _0x52bea3?'\x00'===_0x55c121?'�':_0x55c121['slice'](0x0,-0x1)+'\x5c'+_0x55c121['charCodeAt'](_0x55c121['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x55c121;

},_0x494e1c=function(){
_0x508ead();

},_0x4d4df8=_0x191de8(function(_0x58519e){
return!0x0===_0x58519e['disabled']&&('form'in _0x58519e||'label'in _0x58519e);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x6e41ac['apply'](_0x4f47a1=_0x4bceaa['call'](_0x17a5f3['childNodes']),_0x17a5f3['childNodes']),_0x4f47a1[_0x17a5f3['childNodes']['length']]['nodeType'];

}catch(_0x206db5){
_0x6e41ac={
'apply':_0x4f47a1['length']?function(_0xcaeb7a,_0x35b480){
_0x4e70f4['apply'](_0xcaeb7a,_0x4bceaa['call'](_0x35b480));

}:function(_0x2442ac,_0x42c056){
for(var _0x42d06f=_0x2442ac['length'],_0xb76d14=0x0;
_0x2442ac[_0x42d06f++]=_0x42c056[_0xb76d14++];
);
_0x2442ac['length']=_0x42d06f-0x1;

}
};

}_0x5a2375=_0x367133['support']={

},_0xf799bb=_0x367133['isXML']=function(_0x3332a7){
return _0x3332a7=_0x3332a7&&(_0x3332a7['ownerDocument']||_0x3332a7)['documentElement'],!!_0x3332a7&&'HTML'!==_0x3332a7['nodeName'];

},_0x508ead=_0x367133['setDocument']=function(_0x313fcc){
var _0x4761f7,_0x3f6a88;
return _0x313fcc=_0x313fcc?_0x313fcc['ownerDocument']||_0x313fcc:_0x17a5f3,_0x313fcc!==_0x295378&&0x9===_0x313fcc['nodeType']&&_0x313fcc['documentElement']?(_0x295378=_0x313fcc,_0x2b8ccd=_0x295378['documentElement'],_0x38ddba=!_0xf799bb(_0x295378),_0x17a5f3!==_0x295378&&(_0x3f6a88=_0x295378['defaultView'])&&_0x3f6a88['top']!==_0x3f6a88&&(_0x3f6a88['addEventListener']?_0x3f6a88['addEventListener']('unload',_0x494e1c,!0x1):_0x3f6a88['attachEvent']&&_0x3f6a88['attachEvent']('onunload',_0x494e1c)),_0x5a2375['attributes']=_0xb86e52(function(_0x12ef7c){
return _0x12ef7c['className']='i',!_0x12ef7c['getAttribute']('className');

}),_0x5a2375['getElementsByTagName']=_0xb86e52(function(_0xa56b09){
return _0xa56b09['appendChild'](_0x295378['createComment']('')),!_0xa56b09['getElementsByTagName']('*')['length'];

}),_0x5a2375['getElementsByClassName']=_0xe37a2d['test'](_0x295378['getElementsByClassName']),_0x5a2375['getById']=_0xb86e52(function(_0x4d5e00){
return _0x2b8ccd['appendChild'](_0x4d5e00)['id']=_0x2d0930,!_0x295378['getElementsByName']||!_0x295378['getElementsByName'](_0x2d0930)['length'];

}),_0x5a2375['getById']?(_0x162c63['filter']['ID']=function(_0x3f56ad){
var _0x38ab5e=_0x3f56ad['replace'](_0x7cf5a6,_0x18f285);
return function(_0x2f2334){
return _0x2f2334['getAttribute']('id')===_0x38ab5e;

};

},_0x162c63['find']['ID']=function(_0x103f78,_0x2de229){
if('undefined'!=typeof _0x2de229['getElementById']&&_0x38ddba){
var _0xd04c91=_0x2de229['getElementById'](_0x103f78);
return _0xd04c91?[_0xd04c91]:[];

}
}):(_0x162c63['filter']['ID']=function(_0x424388){
var _0x4eaa66=_0x424388['replace'](_0x7cf5a6,_0x18f285);
return function(_0x4a7dde){
return(_0x4a7dde='undefined'!=typeof _0x4a7dde['getAttributeNode']&&_0x4a7dde['getAttributeNode']('id'))&&_0x4a7dde['value']===_0x4eaa66;

};

},_0x162c63['find']['ID']=function(_0x253438,_0x26e606){
if('undefined'!=typeof _0x26e606['getElementById']&&_0x38ddba){
var _0x58d72c,_0x3f868f,_0x6b5eaf,_0x2d4524=_0x26e606['getElementById'](_0x253438);
if(_0x2d4524){
if(_0x58d72c=_0x2d4524['getAttributeNode']('id'),_0x58d72c&&_0x58d72c['value']===_0x253438)return[_0x2d4524];
_0x6b5eaf=_0x26e606['getElementsByName'](_0x253438);
for(_0x3f868f=0x0;
_0x2d4524=_0x6b5eaf[_0x3f868f++];
)if(_0x58d72c=_0x2d4524['getAttributeNode']('id'),_0x58d72c&&_0x58d72c['value']===_0x253438)return[_0x2d4524];

}return[];

}
}),_0x162c63['find']['TAG']=_0x5a2375['getElementsByTagName']?function(_0x33b571,_0x5c2160){
return'undefined'!=typeof _0x5c2160['getElementsByTagName']?_0x5c2160['getElementsByTagName'](_0x33b571):_0x5a2375['qsa']?_0x5c2160['querySelectorAll'](_0x33b571):void 0x0;

}:function(_0x144d58,_0x54f264){
var _0x4f86e9,_0x5c675d=[],_0x2aeef9=0x0,_0x5ead11=_0x54f264['getElementsByTagName'](_0x144d58);
if('*'===_0x144d58){
for(;
_0x4f86e9=_0x5ead11[_0x2aeef9++];
)0x1===_0x4f86e9['nodeType']&&_0x5c675d['push'](_0x4f86e9);
return _0x5c675d;

}return _0x5ead11;

},_0x162c63['find']['CLASS']=_0x5a2375['getElementsByClassName']&&function(_0x9965d,_0x51e46a){
if('undefined'!=typeof _0x51e46a['getElementsByClassName']&&_0x38ddba)return _0x51e46a['getElementsByClassName'](_0x9965d);

},_0x2214ca=[],_0x583890=[],(_0x5a2375['qsa']=_0xe37a2d['test'](_0x295378['querySelectorAll']))&&(_0xb86e52(function(_0x4af3f9){
_0x2b8ccd['appendChild'](_0x4af3f9)['innerHTML']='<a\x20id=\x27'+_0x2d0930+'\x27></a><select\x20id=\x27'+_0x2d0930+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x4af3f9['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x583890['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x4af3f9['querySelectorAll']('[selected]')['length']||_0x583890['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x4af3f9['querySelectorAll']('[id~='+_0x2d0930+'-]')['length']||_0x583890['push']('~='),_0x4af3f9['querySelectorAll'](':checked')['length']||_0x583890['push'](':checked'),_0x4af3f9['querySelectorAll']('a#'+_0x2d0930+'+*')['length']||_0x583890['push']('.#.+[+~]');

}),_0xb86e52(function(_0x23d343){
_0x23d343['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x130c9b=_0x295378['createElement']('input');
_0x130c9b['setAttribute']('type','hidden'),_0x23d343['appendChild'](_0x130c9b)['setAttribute']('name','D'),_0x23d343['querySelectorAll']('[name=d]')['length']&&_0x583890['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x23d343['querySelectorAll'](':enabled')['length']&&_0x583890['push'](':enabled',':disabled'),_0x2b8ccd['appendChild'](_0x23d343)['disabled']=!0x0,0x2!==_0x23d343['querySelectorAll'](':disabled')['length']&&_0x583890['push'](':enabled',':disabled'),_0x23d343['querySelectorAll']('*,:x'),_0x583890['push'](',.*:');

})),(_0x5a2375['matchesSelector']=_0xe37a2d['test'](_0x3aeb20=_0x2b8ccd['matches']||_0x2b8ccd['webkitMatchesSelector']||_0x2b8ccd['mozMatchesSelector']||_0x2b8ccd['oMatchesSelector']||_0x2b8ccd['msMatchesSelector']))&&_0xb86e52(function(_0x21fc74){
_0x5a2375['disconnectedMatch']=_0x3aeb20['call'](_0x21fc74,'*'),_0x3aeb20['call'](_0x21fc74,'[s!=\x27\x27]:x'),_0x2214ca['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x583890=_0x583890['length']&&RegExp(_0x583890['join']('|')),_0x2214ca=_0x2214ca['length']&&RegExp(_0x2214ca['join']('|')),_0x4761f7=_0xe37a2d['test'](_0x2b8ccd['compareDocumentPosition']),_0x2cd429=_0x4761f7||_0xe37a2d['test'](_0x2b8ccd['contains'])?function(_0x4b0487,_0x15aa8b){
var _0x39c842=0x9===_0x4b0487['nodeType']?_0x4b0487['documentElement']:_0x4b0487,_0x97f073=_0x15aa8b&&_0x15aa8b['parentNode'];
return _0x4b0487===_0x97f073||!(!_0x97f073||0x1!==_0x97f073['nodeType']||!(_0x39c842['contains']?_0x39c842['contains'](_0x97f073):_0x4b0487['compareDocumentPosition']&&0x10&_0x4b0487['compareDocumentPosition'](_0x97f073)));

}:function(_0x2ffc19,_0x10b0a0){
if(_0x10b0a0){
for(;
_0x10b0a0=_0x10b0a0['parentNode'];
)if(_0x10b0a0===_0x2ffc19)return!0x0;

}return!0x1;

},_0x57da70=_0x4761f7?function(_0xa64d2e,_0xe2c942){
if(_0xa64d2e===_0xe2c942)return _0x59732a=!0x0,0x0;
var _0x316ccc=!_0xa64d2e['compareDocumentPosition']-!_0xe2c942['compareDocumentPosition'];
return _0x316ccc?_0x316ccc:(_0x316ccc=(_0xa64d2e['ownerDocument']||_0xa64d2e)===(_0xe2c942['ownerDocument']||_0xe2c942)?_0xa64d2e['compareDocumentPosition'](_0xe2c942):0x1,0x1&_0x316ccc||!_0x5a2375['sortDetached']&&_0xe2c942['compareDocumentPosition'](_0xa64d2e)===_0x316ccc?_0xa64d2e===_0x295378||_0xa64d2e['ownerDocument']===_0x17a5f3&&_0x2cd429(_0x17a5f3,_0xa64d2e)?-0x1:_0xe2c942===_0x295378||_0xe2c942['ownerDocument']===_0x17a5f3&&_0x2cd429(_0x17a5f3,_0xe2c942)?0x1:_0x101f3c?_0x82c26e(_0x101f3c,_0xa64d2e)-_0x82c26e(_0x101f3c,_0xe2c942):0x0:0x4&_0x316ccc?-0x1:0x1);

}:function(_0xf3d81d,_0x235a7f){
if(_0xf3d81d===_0x235a7f)return _0x59732a=!0x0,0x0;
var _0x5bb642,_0x2da610=0x0;
_0x5bb642=_0xf3d81d['parentNode'];
var _0x4ad67e=_0x235a7f['parentNode'],_0x31ec3f=[_0xf3d81d],_0x867a05=[_0x235a7f];
if(!_0x5bb642||!_0x4ad67e)return _0xf3d81d===_0x295378?-0x1:_0x235a7f===_0x295378?0x1:_0x5bb642?-0x1:_0x4ad67e?0x1:_0x101f3c?_0x82c26e(_0x101f3c,_0xf3d81d)-_0x82c26e(_0x101f3c,_0x235a7f):0x0;
if(_0x5bb642===_0x4ad67e)return _0x3df296(_0xf3d81d,_0x235a7f);
for(_0x5bb642=_0xf3d81d;
_0x5bb642=_0x5bb642['parentNode'];
)_0x31ec3f['unshift'](_0x5bb642);
for(_0x5bb642=_0x235a7f;
_0x5bb642=_0x5bb642['parentNode'];
)_0x867a05['unshift'](_0x5bb642);
for(;
_0x31ec3f[_0x2da610]===_0x867a05[_0x2da610];
)_0x2da610++;
return _0x2da610?_0x3df296(_0x31ec3f[_0x2da610],_0x867a05[_0x2da610]):_0x31ec3f[_0x2da610]===_0x17a5f3?-0x1:_0x867a05[_0x2da610]===_0x17a5f3?0x1:0x0;

},_0x295378):_0x295378;

},_0x367133['matches']=function(_0x56f56d,_0x294e14){
return _0x367133(_0x56f56d,null,null,_0x294e14);

},_0x367133['matchesSelector']=function(_0x4221a7,_0x1d6263){
if((_0x4221a7['ownerDocument']||_0x4221a7)!==_0x295378&&_0x508ead(_0x4221a7),_0x1d6263=_0x1d6263['replace'](_0x475551,'=\x27$1\x27]'),_0x5a2375['matchesSelector']&&_0x38ddba&&!_0x12ad2c[_0x1d6263+'\x20']&&(!_0x2214ca||!_0x2214ca['test'](_0x1d6263))&&(!_0x583890||!_0x583890['test'](_0x1d6263)))try{
var _0x5d859f=_0x3aeb20['call'](_0x4221a7,_0x1d6263);
if(_0x5d859f||_0x5a2375['disconnectedMatch']||_0x4221a7['document']&&0xb!==_0x4221a7['document']['nodeType'])return _0x5d859f;

}catch(_0x6e1f05){

}return 0x0<_0x367133(_0x1d6263,_0x295378,null,[_0x4221a7])['length'];

},_0x367133['contains']=function(_0x3010ba,_0x4d3e00){
return(_0x3010ba['ownerDocument']||_0x3010ba)!==_0x295378&&_0x508ead(_0x3010ba),_0x2cd429(_0x3010ba,_0x4d3e00);

},_0x367133['attr']=function(_0x3b989a,_0x2208c0){
(_0x3b989a['ownerDocument']||_0x3b989a)!==_0x295378&&_0x508ead(_0x3b989a);
var _0x398173=_0x162c63['attrHandle'][_0x2208c0['toLowerCase']()],_0x398173=_0x398173&&_0x79c6d8['call'](_0x162c63['attrHandle'],_0x2208c0['toLowerCase']())?_0x398173(_0x3b989a,_0x2208c0,!_0x38ddba):void 0x0;
return void 0x0!==_0x398173?_0x398173:_0x5a2375['attributes']||!_0x38ddba?_0x3b989a['getAttribute'](_0x2208c0):(_0x398173=_0x3b989a['getAttributeNode'](_0x2208c0))&&_0x398173['specified']?_0x398173['value']:null;

},_0x367133['escape']=function(_0x1047e5){
return(_0x1047e5+'')['replace'](_0xfac6e2,_0xc59d16);

},_0x367133['error']=function(_0x3b1c6f){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x3b1c6f);

},_0x367133['uniqueSort']=function(_0x2cf7ef){
var _0x340414,_0xc9ec57=[],_0x1cfabc=0x0,_0x4a8713=0x0;
if(_0x59732a=!_0x5a2375['detectDuplicates'],_0x101f3c=!_0x5a2375['sortStable']&&_0x2cf7ef['slice'](0x0),_0x2cf7ef['sort'](_0x57da70),_0x59732a){
for(;
_0x340414=_0x2cf7ef[_0x4a8713++];
)_0x340414===_0x2cf7ef[_0x4a8713]&&(_0x1cfabc=_0xc9ec57['push'](_0x4a8713));
for(;
_0x1cfabc--;
)_0x2cf7ef['splice'](_0xc9ec57[_0x1cfabc],0x1);

}return _0x101f3c=null,_0x2cf7ef;

},_0x2225b0=_0x367133['getText']=function(_0x137c5f){
var _0x583bf3,_0x490aee='',_0x3d984d=0x0;
if(_0x583bf3=_0x137c5f['nodeType']){
if(0x1===_0x583bf3||0x9===_0x583bf3||0xb===_0x583bf3){
if('string'==typeof _0x137c5f['textContent'])return _0x137c5f['textContent'];
for(_0x137c5f=_0x137c5f['firstChild'];
_0x137c5f;
_0x137c5f=_0x137c5f['nextSibling'])_0x490aee+=_0x2225b0(_0x137c5f);

}else{
if(0x3===_0x583bf3||0x4===_0x583bf3)return _0x137c5f['nodeValue'];

}
}else{
for(;
_0x583bf3=_0x137c5f[_0x3d984d++];
)_0x490aee+=_0x2225b0(_0x583bf3);

}return _0x490aee;

},_0x162c63=_0x367133['selectors']={
'cacheLength':0x32,'createPseudo':_0xbe0bed,'match':_0x326b8c,'attrHandle':{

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
'ATTR':function(_0xf0c004){
return _0xf0c004[0x1]=_0xf0c004[0x1]['replace'](_0x7cf5a6,_0x18f285),_0xf0c004[0x3]=(_0xf0c004[0x3]||_0xf0c004[0x4]||_0xf0c004[0x5]||'')['replace'](_0x7cf5a6,_0x18f285),'~='===_0xf0c004[0x2]&&(_0xf0c004[0x3]='\x20'+_0xf0c004[0x3]+'\x20'),_0xf0c004['slice'](0x0,0x4);

},'CHILD':function(_0x234407){
return _0x234407[0x1]=_0x234407[0x1]['toLowerCase'](),'nth'===_0x234407[0x1]['slice'](0x0,0x3)?(_0x234407[0x3]||_0x367133['error'](_0x234407[0x0]),_0x234407[0x4]=+(_0x234407[0x4]?_0x234407[0x5]+(_0x234407[0x6]||0x1):0x2*('even'===_0x234407[0x3]||'odd'===_0x234407[0x3])),_0x234407[0x5]=+(_0x234407[0x7]+_0x234407[0x8]||'odd'===_0x234407[0x3])):_0x234407[0x3]&&_0x367133['error'](_0x234407[0x0]),_0x234407;

},'PSEUDO':function(_0x49afd2){
var _0x32d1ea,_0x15e3e6=!_0x49afd2[0x6]&&_0x49afd2[0x2];
return _0x326b8c['CHILD']['test'](_0x49afd2[0x0])?null:(_0x49afd2[0x3]?_0x49afd2[0x2]=_0x49afd2[0x4]||_0x49afd2[0x5]||'':_0x15e3e6&&_0xa386b5['test'](_0x15e3e6)&&(_0x32d1ea=_0x290ad7(_0x15e3e6,!0x0))&&(_0x32d1ea=_0x15e3e6['indexOf'](')',_0x15e3e6['length']-_0x32d1ea)-_0x15e3e6['length'])&&(_0x49afd2[0x0]=_0x49afd2[0x0]['slice'](0x0,_0x32d1ea),_0x49afd2[0x2]=_0x15e3e6['slice'](0x0,_0x32d1ea)),_0x49afd2['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x1a8133){
var _0xd475aa=_0x1a8133['replace'](_0x7cf5a6,_0x18f285)['toLowerCase']();
return'*'===_0x1a8133?function(){
return!0x0;

}:function(_0x42acf7){
return _0x42acf7['nodeName']&&_0x42acf7['nodeName']['toLowerCase']()===_0xd475aa;

};

},'CLASS':function(_0x13e69b){
var _0x313d90=_0x5bafb7[_0x13e69b+'\x20'];
return _0x313d90||(_0x313d90=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x13e69b+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x5bafb7(_0x13e69b,function(_0x4f97c4){
return _0x313d90['test']('string'==typeof _0x4f97c4['className']&&_0x4f97c4['className']||'undefined'!=typeof _0x4f97c4['getAttribute']&&_0x4f97c4['getAttribute']('class')||'');

});

},'ATTR':function(_0x361f41,_0x43ade0,_0x574f31){
return function(_0x197b1e){
return _0x197b1e=_0x367133['attr'](_0x197b1e,_0x361f41),null==_0x197b1e?'!='===_0x43ade0:!_0x43ade0||(_0x197b1e+='','='===_0x43ade0?_0x197b1e===_0x574f31:'!='===_0x43ade0?_0x197b1e!==_0x574f31:'^='===_0x43ade0?_0x574f31&&0x0===_0x197b1e['indexOf'](_0x574f31):'*='===_0x43ade0?_0x574f31&&-0x1<_0x197b1e['indexOf'](_0x574f31):'$='===_0x43ade0?_0x574f31&&_0x197b1e['slice'](-_0x574f31['length'])===_0x574f31:'~='===_0x43ade0?-0x1<('\x20'+_0x197b1e['replace'](_0x1ea2e6,'\x20')+'\x20')['indexOf'](_0x574f31):'|='===_0x43ade0&&(_0x197b1e===_0x574f31||_0x197b1e['slice'](0x0,_0x574f31['length']+0x1)===_0x574f31+'-'));

};

},'CHILD':function(_0x4ffb00,_0x1bbcd8,_0x26ce1a,_0x26aa0c,_0x5289e6){
var _0xd38651='nth'!==_0x4ffb00['slice'](0x0,0x3),_0x4a6dfa='last'!==_0x4ffb00['slice'](-0x4),_0x4ba638='of-type'===_0x1bbcd8;
return 0x1===_0x26aa0c&&0x0===_0x5289e6?function(_0x1b49d2){
return!!_0x1b49d2['parentNode'];

}:function(_0x5e40e4,_0x33efb7,_0x1e5796){
var _0x3499c1,_0x2d1224,_0xebd075,_0xd4e0c1,_0x39da46,_0x2825fd;
_0x33efb7=_0xd38651!==_0x4a6dfa?'nextSibling':'previousSibling';
var _0xbe4cf6=_0x5e40e4['parentNode'],_0x415ecf=_0x4ba638&&_0x5e40e4['nodeName']['toLowerCase']();
_0x1e5796=!_0x1e5796&&!_0x4ba638;
var _0x21fcd1=!0x1;
if(_0xbe4cf6){
if(_0xd38651){
for(;
_0x33efb7;
){
for(_0xd4e0c1=_0x5e40e4;
_0xd4e0c1=_0xd4e0c1[_0x33efb7];
)if(_0x4ba638?_0xd4e0c1['nodeName']['toLowerCase']()===_0x415ecf:0x1===_0xd4e0c1['nodeType'])return!0x1;
_0x2825fd=_0x33efb7='only'===_0x4ffb00&&!_0x2825fd&&'nextSibling';

}return!0x0;

}if(_0x2825fd=[_0x4a6dfa?_0xbe4cf6['firstChild']:_0xbe4cf6['lastChild']],_0x4a6dfa&&_0x1e5796){
_0xd4e0c1=_0xbe4cf6,_0xebd075=_0xd4e0c1[_0x2d0930]||(_0xd4e0c1[_0x2d0930]={

}),_0x2d1224=_0xebd075[_0xd4e0c1['uniqueID']]||(_0xebd075[_0xd4e0c1['uniqueID']]={

}),_0x3499c1=_0x2d1224[_0x4ffb00]||[],_0x21fcd1=(_0x39da46=_0x3499c1[0x0]===_0x413574&&_0x3499c1[0x1])&&_0x3499c1[0x2];
for(_0xd4e0c1=_0x39da46&&_0xbe4cf6['childNodes'][_0x39da46];
_0xd4e0c1=++_0x39da46&&_0xd4e0c1&&_0xd4e0c1[_0x33efb7]||(_0x21fcd1=_0x39da46=0x0)||_0x2825fd['pop']();
)if(0x1===_0xd4e0c1['nodeType']&&++_0x21fcd1&&_0xd4e0c1===_0x5e40e4){
_0x2d1224[_0x4ffb00]=[_0x413574,_0x39da46,_0x21fcd1];
break;

}
}else{
if(_0x1e5796&&(_0xd4e0c1=_0x5e40e4,_0xebd075=_0xd4e0c1[_0x2d0930]||(_0xd4e0c1[_0x2d0930]={

}),_0x2d1224=_0xebd075[_0xd4e0c1['uniqueID']]||(_0xebd075[_0xd4e0c1['uniqueID']]={

}),_0x3499c1=_0x2d1224[_0x4ffb00]||[],_0x39da46=_0x3499c1[0x0]===_0x413574&&_0x3499c1[0x1],_0x21fcd1=_0x39da46),!0x1===_0x21fcd1){
for(;
(_0xd4e0c1=++_0x39da46&&_0xd4e0c1&&_0xd4e0c1[_0x33efb7]||(_0x21fcd1=_0x39da46=0x0)||_0x2825fd['pop']())&&(!(_0x4ba638?_0xd4e0c1['nodeName']['toLowerCase']()===_0x415ecf:0x1===_0xd4e0c1['nodeType'])||!++_0x21fcd1||!(_0x1e5796&&(_0xebd075=_0xd4e0c1[_0x2d0930]||(_0xd4e0c1[_0x2d0930]={

}),_0x2d1224=_0xebd075[_0xd4e0c1['uniqueID']]||(_0xebd075[_0xd4e0c1['uniqueID']]={

}),_0x2d1224[_0x4ffb00]=[_0x413574,_0x21fcd1]),_0xd4e0c1===_0x5e40e4));
);

}
}return _0x21fcd1-=_0x5289e6,_0x21fcd1===_0x26aa0c||0x0===_0x21fcd1%_0x26aa0c&&0x0<=_0x21fcd1/_0x26aa0c;

}
};

},'PSEUDO':function(_0x523ff5,_0x311dbd){
var _0x3a00f1,_0xee40dc=_0x162c63['pseudos'][_0x523ff5]||_0x162c63['setFilters'][_0x523ff5['toLowerCase']()]||_0x367133['error']('unsupported\x20pseudo:\x20'+_0x523ff5);
return _0xee40dc[_0x2d0930]?_0xee40dc(_0x311dbd):0x1<_0xee40dc['length']?(_0x3a00f1=[_0x523ff5,_0x523ff5,'',_0x311dbd],_0x162c63['setFilters']['hasOwnProperty'](_0x523ff5['toLowerCase']())?_0xbe0bed(function(_0x42eedf,_0x2a0841){
for(var _0x15d29c,_0x5c588d=_0xee40dc(_0x42eedf,_0x311dbd),_0x38f62e=_0x5c588d['length'];
_0x38f62e--;
)_0x15d29c=_0x82c26e(_0x42eedf,_0x5c588d[_0x38f62e]),_0x42eedf[_0x15d29c]=!(_0x2a0841[_0x15d29c]=_0x5c588d[_0x38f62e]);

}):function(_0x19bd33){
return _0xee40dc(_0x19bd33,0x0,_0x3a00f1);

}):_0xee40dc;

}
},'pseudos':{
'not':_0xbe0bed(function(_0x3b1c7f){
var _0x16468b=[],_0x43f347=[],_0x3b0f32=_0x4e0a44(_0x3b1c7f['replace'](_0x2a3f60,'$1'));
return _0x3b0f32[_0x2d0930]?_0xbe0bed(function(_0x2cc1f3,_0x5d51ff,_0x1dba0e,_0x227ed7){
var _0x1f17f6;
_0x1dba0e=_0x3b0f32(_0x2cc1f3,null,_0x227ed7,[]);
for(_0x227ed7=_0x2cc1f3['length'];
_0x227ed7--;
)(_0x1f17f6=_0x1dba0e[_0x227ed7])&&(_0x2cc1f3[_0x227ed7]=!(_0x5d51ff[_0x227ed7]=_0x1f17f6));

}):function(_0x1aacaf,_0x2ddb31,_0x5c1164){
return _0x16468b[0x0]=_0x1aacaf,_0x3b0f32(_0x16468b,null,_0x5c1164,_0x43f347),_0x16468b[0x0]=null,!_0x43f347['pop']();

};

}),'has':_0xbe0bed(function(_0x201de2){
return function(_0x28f1c5){
return 0x0<_0x367133(_0x201de2,_0x28f1c5)['length'];

};

}),'contains':_0xbe0bed(function(_0x41a071){
return _0x41a071=_0x41a071['replace'](_0x7cf5a6,_0x18f285),function(_0x45643a){
return-0x1<(_0x45643a['textContent']||_0x45643a['innerText']||_0x2225b0(_0x45643a))['indexOf'](_0x41a071);

};

}),'lang':_0xbe0bed(function(_0x2dfd55){
return _0x184a53['test'](_0x2dfd55||'')||_0x367133['error']('unsupported\x20lang:\x20'+_0x2dfd55),_0x2dfd55=_0x2dfd55['replace'](_0x7cf5a6,_0x18f285)['toLowerCase'](),function(_0x4f5a82){
var _0x678384;
do if(_0x678384=_0x38ddba?_0x4f5a82['lang']:_0x4f5a82['getAttribute']('xml:lang')||_0x4f5a82['getAttribute']('lang'))return _0x678384=_0x678384['toLowerCase'](),_0x678384===_0x2dfd55||0x0===_0x678384['indexOf'](_0x2dfd55+'-');
while((_0x4f5a82=_0x4f5a82['parentNode'])&&0x1===_0x4f5a82['nodeType']);
return!0x1;

};

}),'target':function(_0x1d1104){
var _0x35cf00=_0x268d1c['location']&&_0x268d1c['location']['hash'];
return _0x35cf00&&_0x35cf00['slice'](0x1)===_0x1d1104['id'];

},'root':function(_0x1a4f62){
return _0x1a4f62===_0x2b8ccd;

},'focus':function(_0x280af3){
return _0x280af3===_0x295378['activeElement']&&(!_0x295378['hasFocus']||_0x295378['hasFocus']())&&!(!_0x280af3['type']&&!_0x280af3['href']&&!~_0x280af3['tabIndex']);

},'enabled':_0x4ff628(!0x1),'disabled':_0x4ff628(!0x0),'checked':function(_0x586c7a){
var _0x2324cc=_0x586c7a['nodeName']['toLowerCase']();
return'input'===_0x2324cc&&!!_0x586c7a['checked']||'option'===_0x2324cc&&!!_0x586c7a['selected'];

},'selected':function(_0x4860ce){
return _0x4860ce['parentNode']&&_0x4860ce['parentNode']['selectedIndex'],!0x0===_0x4860ce['selected'];

},'empty':function(_0x1389bb){
for(_0x1389bb=_0x1389bb['firstChild'];
_0x1389bb;
_0x1389bb=_0x1389bb['nextSibling'])if(0x6>_0x1389bb['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x3e2e78){
return!_0x162c63['pseudos']['empty'](_0x3e2e78);

},'header':function(_0x3e2b9e){
return _0x53b899['test'](_0x3e2b9e['nodeName']);

},'input':function(_0x373586){
return _0x59eddf['test'](_0x373586['nodeName']);

},'button':function(_0x21c389){
var _0x555971=_0x21c389['nodeName']['toLowerCase']();
return'input'===_0x555971&&'button'===_0x21c389['type']||'button'===_0x555971;

},'text':function(_0x12d322){
var _0x573464;
return'input'===_0x12d322['nodeName']['toLowerCase']()&&'text'===_0x12d322['type']&&(null==(_0x573464=_0x12d322['getAttribute']('type'))||'text'===_0x573464['toLowerCase']());

},'first':_0x15aeba(function(){
return[0x0];

}),'last':_0x15aeba(function(_0x3ee825,_0x58f03b){
return[_0x58f03b-0x1];

}),'eq':_0x15aeba(function(_0x465623,_0x5932d8,_0x2dae40){
return[0x0>_0x2dae40?_0x2dae40+_0x5932d8:_0x2dae40];

}),'even':_0x15aeba(function(_0x522c49,_0x3c4ab9){
for(var _0x24c3fc=0x0;
_0x24c3fc<_0x3c4ab9;
_0x24c3fc+=0x2)_0x522c49['push'](_0x24c3fc);
return _0x522c49;

}),'odd':_0x15aeba(function(_0x1b5412,_0x21283b){
for(var _0x12c84a=0x1;
_0x12c84a<_0x21283b;
_0x12c84a+=0x2)_0x1b5412['push'](_0x12c84a);
return _0x1b5412;

}),'lt':_0x15aeba(function(_0x1069e3,_0x3450c7,_0x32151b){
for(_0x3450c7=0x0>_0x32151b?_0x32151b+_0x3450c7:_0x32151b;
0x0<=--_0x3450c7;
)_0x1069e3['push'](_0x3450c7);
return _0x1069e3;

}),'gt':_0x15aeba(function(_0x294ab2,_0xe7a11a,_0x235afd){
for(_0x235afd=0x0>_0x235afd?_0x235afd+_0xe7a11a:_0x235afd;
++_0x235afd<_0xe7a11a;
)_0x294ab2['push'](_0x235afd);
return _0x294ab2;

})
}
},_0x162c63['pseudos']['nth']=_0x162c63['pseudos']['eq'];
for(_0x847b07 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x162c63['pseudos'][_0x847b07]=_0x453594(_0x847b07);
for(_0x847b07 in{
'submit':!0x0,'reset':!0x0
})_0x162c63['pseudos'][_0x847b07]=_0x62c0c(_0x847b07);
_0x3d1358['prototype']=_0x162c63['filters']=_0x162c63['pseudos'],_0x162c63['setFilters']=new _0x3d1358(),_0x290ad7=_0x367133['tokenize']=function(_0x32795b,_0x36350f){
var _0x5ad27f,_0x591b01,_0x444497,_0xdb59cb,_0x316974,_0x8d0347,_0x407bba;
if(_0x316974=_0x26bfc9[_0x32795b+'\x20'])return _0x36350f?0x0:_0x316974['slice'](0x0);
_0x316974=_0x32795b,_0x8d0347=[];
for(_0x407bba=_0x162c63['preFilter'];
_0x316974;
){
_0x5ad27f&&!(_0x591b01=_0xee6667['exec'](_0x316974))||(_0x591b01&&(_0x316974=_0x316974['slice'](_0x591b01[0x0]['length'])||_0x316974),_0x8d0347['push'](_0x444497=[])),_0x5ad27f=!0x1,(_0x591b01=_0xb1525f['exec'](_0x316974))&&(_0x5ad27f=_0x591b01['shift'](),_0x444497['push']({
'value':_0x5ad27f,'type':_0x591b01[0x0]['replace'](_0x2a3f60,'\x20')
}),_0x316974=_0x316974['slice'](_0x5ad27f['length']));
for(_0xdb59cb in _0x162c63['filter'])!(_0x591b01=_0x326b8c[_0xdb59cb]['exec'](_0x316974))||_0x407bba[_0xdb59cb]&&!(_0x591b01=_0x407bba[_0xdb59cb](_0x591b01))||(_0x5ad27f=_0x591b01['shift'](),_0x444497['push']({
'value':_0x5ad27f,'type':_0xdb59cb,'matches':_0x591b01
}),_0x316974=_0x316974['slice'](_0x5ad27f['length']));
if(!_0x5ad27f)break;

}return _0x36350f?_0x316974['length']:_0x316974?_0x367133['error'](_0x32795b):_0x26bfc9(_0x32795b,_0x8d0347)['slice'](0x0);

},_0x2abb4d=(_0x4e0a44=_0x367133['compile']=function(_0x29a683,_0x677b6e){
var _0x3cda6d,_0x2125e6=[],_0x34bee4=[],_0x1bba1d=_0x12ad2c[_0x29a683+'\x20'];
if(!_0x1bba1d){
_0x677b6e||(_0x677b6e=_0x290ad7(_0x29a683));
for(_0x3cda6d=_0x677b6e['length'];
_0x3cda6d--;
)_0x1bba1d=_0x55805a(_0x677b6e[_0x3cda6d]),_0x1bba1d[_0x2d0930]?_0x2125e6['push'](_0x1bba1d):_0x34bee4['push'](_0x1bba1d);
_0x3cda6d=_0x12ad2c;
var _0x51ab4c=0x0<_0x2125e6['length'],_0x29aeaa=0x0<_0x34bee4['length'],_0x1bba1d=function(_0x5d6942,_0x406e77,_0x13df87,_0x1e20dc,_0x5f25f5){
var _0x52bf33,_0x41cf6d,_0x2831e1,_0x19e11d=0x0,_0x1285d1='0',_0x4a2b4c=_0x5d6942&&[],_0x4453a0=[],_0x35e24c=_0x68dbf5,_0x21ffeb=_0x5d6942||_0x29aeaa&&_0x162c63['find']['TAG']('*',_0x5f25f5),_0x45e1d3=_0x413574+=null==_0x35e24c?0x1:Math['random']()||0.1,_0x42d8d6=_0x21ffeb['length'];
for(_0x5f25f5&&(_0x68dbf5=_0x406e77===_0x295378||_0x406e77||_0x5f25f5);
_0x1285d1!==_0x42d8d6&&null!=(_0x52bf33=_0x21ffeb[_0x1285d1]);
_0x1285d1++){
if(_0x29aeaa&&_0x52bf33){
_0x41cf6d=0x0;
for(_0x406e77||_0x52bf33['ownerDocument']===_0x295378||(_0x508ead(_0x52bf33),_0x13df87=!_0x38ddba);
_0x2831e1=_0x34bee4[_0x41cf6d++];
)if(_0x2831e1(_0x52bf33,_0x406e77||_0x295378,_0x13df87)){
_0x1e20dc['push'](_0x52bf33);
break;

}_0x5f25f5&&(_0x413574=_0x45e1d3);

}_0x51ab4c&&((_0x52bf33=!_0x2831e1&&_0x52bf33)&&_0x19e11d--,_0x5d6942&&_0x4a2b4c['push'](_0x52bf33));

}if(_0x19e11d+=_0x1285d1,_0x51ab4c&&_0x1285d1!==_0x19e11d){
for(_0x41cf6d=0x0;
_0x2831e1=_0x2125e6[_0x41cf6d++];
)_0x2831e1(_0x4a2b4c,_0x4453a0,_0x406e77,_0x13df87);
if(_0x5d6942){
if(0x0<_0x19e11d){
for(;
_0x1285d1--;
)_0x4a2b4c[_0x1285d1]||_0x4453a0[_0x1285d1]||(_0x4453a0[_0x1285d1]=_0x1b2dbd['call'](_0x1e20dc));

}_0x4453a0=_0x57f866(_0x4453a0);

}_0x6e41ac['apply'](_0x1e20dc,_0x4453a0),_0x5f25f5&&!_0x5d6942&&0x0<_0x4453a0['length']&&0x1<_0x19e11d+_0x2125e6['length']&&_0x367133['uniqueSort'](_0x1e20dc);

}return _0x5f25f5&&(_0x413574=_0x45e1d3,_0x68dbf5=_0x35e24c),_0x4a2b4c;

},_0x1bba1d=_0x51ab4c?_0xbe0bed(_0x1bba1d):_0x1bba1d,_0x1bba1d=_0x3cda6d(_0x29a683,_0x1bba1d);
_0x1bba1d['selector']=_0x29a683;

}return _0x1bba1d;

},_0xf9e373=_0x367133['select']=function(_0x21e2e2,_0x30ad62,_0x3aab35,_0x38c6b5){
var _0x53b0b3,_0x50b753,_0x3892b0,_0x3ed447,_0x13c1ed,_0x3741af='function'==typeof _0x21e2e2&&_0x21e2e2,_0x176133=!_0x38c6b5&&_0x290ad7(_0x21e2e2=_0x3741af['selector']||_0x21e2e2);
if(_0x3aab35=_0x3aab35||[],0x1===_0x176133['length']){
if(_0x50b753=_0x176133[0x0]=_0x176133[0x0]['slice'](0x0),0x2<_0x50b753['length']&&'ID'===(_0x3892b0=_0x50b753[0x0])['type']&&0x9===_0x30ad62['nodeType']&&_0x38ddba&&_0x162c63['relative'][_0x50b753[0x1]['type']]){
if(_0x30ad62=(_0x162c63['find']['ID'](_0x3892b0['matches'][0x0]['replace'](_0x7cf5a6,_0x18f285),_0x30ad62)||[])[0x0],!_0x30ad62)return _0x3aab35;
_0x3741af&&(_0x30ad62=_0x30ad62['parentNode']),_0x21e2e2=_0x21e2e2['slice'](_0x50b753['shift']()['value']['length']);

}for(_0x53b0b3=_0x326b8c['needsContext']['test'](_0x21e2e2)?0x0:_0x50b753['length'];
_0x53b0b3--&&!(_0x3892b0=_0x50b753[_0x53b0b3],_0x162c63['relative'][_0x3ed447=_0x3892b0['type']]);
)if((_0x13c1ed=_0x162c63['find'][_0x3ed447])&&(_0x38c6b5=_0x13c1ed(_0x3892b0['matches'][0x0]['replace'](_0x7cf5a6,_0x18f285),_0x548c1c['test'](_0x50b753[0x0]['type'])&&_0x4ff5c3(_0x30ad62['parentNode'])||_0x30ad62))){
if(_0x50b753['splice'](_0x53b0b3,0x1),_0x21e2e2=_0x38c6b5['length']&&_0x50572f(_0x50b753),!_0x21e2e2)return _0x6e41ac['apply'](_0x3aab35,_0x38c6b5),_0x3aab35;
break;

}
}return(_0x3741af||_0x4e0a44(_0x21e2e2,_0x176133))(_0x38c6b5,_0x30ad62,!_0x38ddba,_0x3aab35,!_0x30ad62||_0x548c1c['test'](_0x21e2e2)&&_0x4ff5c3(_0x30ad62['parentNode'])||_0x30ad62),_0x3aab35;

},_0x5a2375['sortStable']=_0x2d0930['split']('')['sort'](_0x57da70)['join']('')===_0x2d0930,_0x5a2375['detectDuplicates']=!!_0x59732a,_0x508ead(),_0x5a2375['sortDetached']=_0xb86e52(function(_0x3cb29e){
return 0x1&_0x3cb29e['compareDocumentPosition'](_0x295378['createElement']('fieldset'));

}),_0xb86e52(function(_0x597b12){
return _0x597b12['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x597b12['firstChild']['getAttribute']('href');

})||_0x130282('type|href|height|width',function(_0x5a9e81,_0x1ae1be,_0x2a41bc){
if(!_0x2a41bc)return _0x5a9e81['getAttribute'](_0x1ae1be,'type'===_0x1ae1be['toLowerCase']()?0x1:0x2);

}),_0x5a2375['attributes']&&_0xb86e52(function(_0x3be484){
return _0x3be484['innerHTML']='<input/>',_0x3be484['firstChild']['setAttribute']('value',''),''===_0x3be484['firstChild']['getAttribute']('value');

})||_0x130282('value',function(_0x361f95,_0x333398,_0x30604b){
if(!_0x30604b&&'input'===_0x361f95['nodeName']['toLowerCase']())return _0x361f95['defaultValue'];

}),_0xb86e52(function(_0x49f097){
return null==_0x49f097['getAttribute']('disabled');

})||_0x130282('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x44a842,_0x1fcce9,_0x2bb171){
var _0x139edd;
if(!_0x2bb171)return!0x0===_0x44a842[_0x1fcce9]?_0x1fcce9['toLowerCase']():(_0x139edd=_0x44a842['getAttributeNode'](_0x1fcce9))&&_0x139edd['specified']?_0x139edd['value']:null;

}),_0x367133),_0xbe7633['find']=_0x2abb4d,_0xbe7633['expr']=_0x2abb4d['selectors'],_0xbe7633['expr'][':']=_0xbe7633['expr']['pseudos'],_0xbe7633['uniqueSort']=_0xbe7633['unique']=_0x2abb4d['uniqueSort'],_0xbe7633['text']=_0x2abb4d['getText'],_0xbe7633['isXMLDoc']=_0x2abb4d['isXML'],_0xbe7633['contains']=_0x2abb4d['contains'],_0xbe7633['escapeSelector']=_0x2abb4d['escape'];
var _0x8ea45=function(_0x26aa16,_0x371f6a,_0x10bfb0){
for(var _0x8d522d=[],_0x197c76=void 0x0!==_0x10bfb0;
(_0x26aa16=_0x26aa16[_0x371f6a])&&0x9!==_0x26aa16['nodeType'];
)if(0x1===_0x26aa16['nodeType']){
if(_0x197c76&&_0xbe7633(_0x26aa16)['is'](_0x10bfb0))break;
_0x8d522d['push'](_0x26aa16);

}return _0x8d522d;

},_0x1161b3=function(_0x33816d,_0x5c4290){
for(var _0x21bf0a=[];
_0x33816d;
_0x33816d=_0x33816d['nextSibling'])0x1===_0x33816d['nodeType']&&_0x33816d!==_0x5c4290&&_0x21bf0a['push'](_0x33816d);
return _0x21bf0a;

},_0x34672b=_0xbe7633['expr']['match']['needsContext'],_0x12b693=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x43ddd=/^.[^:#\[\.,]*$/;
_0xbe7633['filter']=function(_0x1c3780,_0x848bf8,_0x573f0f){
var _0x443cc0=_0x848bf8[0x0];
return _0x573f0f&&(_0x1c3780=':not('+_0x1c3780+')'),0x1===_0x848bf8['length']&&0x1===_0x443cc0['nodeType']?_0xbe7633['find']['matchesSelector'](_0x443cc0,_0x1c3780)?[_0x443cc0]:[]:_0xbe7633['find']['matches'](_0x1c3780,_0xbe7633['grep'](_0x848bf8,function(_0x139257){
return 0x1===_0x139257['nodeType'];

}));

},_0xbe7633['fn']['extend']({
'find':function(_0x1f3ddb){
var _0x463bbc,_0xf1611e,_0x41c04c=this['length'],_0x4aad4b=this;
if('string'!=typeof _0x1f3ddb)return this['pushStack'](_0xbe7633(_0x1f3ddb)['filter'](function(){
for(_0x463bbc=0x0;
_0x463bbc<_0x41c04c;
_0x463bbc++)if(_0xbe7633['contains'](_0x4aad4b[_0x463bbc],this))return!0x0;

}));
_0xf1611e=this['pushStack']([]);
for(_0x463bbc=0x0;
_0x463bbc<_0x41c04c;
_0x463bbc++)_0xbe7633['find'](_0x1f3ddb,_0x4aad4b[_0x463bbc],_0xf1611e);
return 0x1<_0x41c04c?_0xbe7633['uniqueSort'](_0xf1611e):_0xf1611e;

},'filter':function(_0x1d9146){
return this['pushStack'](_0x3c9403(this,_0x1d9146||[],!0x1));

},'not':function(_0x32b5b4){
return this['pushStack'](_0x3c9403(this,_0x32b5b4||[],!0x0));

},'is':function(_0x1a20af){
return!!_0x3c9403(this,'string'==typeof _0x1a20af&&_0x34672b['test'](_0x1a20af)?_0xbe7633(_0x1a20af):_0x1a20af||[],!0x1)['length'];

}
});
var _0x2153b1,_0x303caa=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0xbe7633['fn']['init']=function(_0x3bac54,_0x57dc7e,_0x5c0fa7){
var _0x48842e,_0x26e8eb;
if(!_0x3bac54)return this;
if(_0x5c0fa7=_0x5c0fa7||_0x2153b1,'string'==typeof _0x3bac54){
if(_0x48842e='<'===_0x3bac54[0x0]&&'>'===_0x3bac54[_0x3bac54['length']-0x1]&&0x3<=_0x3bac54['length']?[null,_0x3bac54,null]:_0x303caa['exec'](_0x3bac54),!_0x48842e||!_0x48842e[0x1]&&_0x57dc7e)return!_0x57dc7e||_0x57dc7e['jquery']?(_0x57dc7e||_0x5c0fa7)['find'](_0x3bac54):this['constructor'](_0x57dc7e)['find'](_0x3bac54);
if(_0x48842e[0x1]){
if(_0x57dc7e=_0x57dc7e instanceof _0xbe7633?_0x57dc7e[0x0]:_0x57dc7e,_0xbe7633['merge'](this,_0xbe7633['parseHTML'](_0x48842e[0x1],_0x57dc7e&&_0x57dc7e['nodeType']?_0x57dc7e['ownerDocument']||_0x57dc7e:_0x178833,!0x0)),_0x12b693['test'](_0x48842e[0x1])&&_0xbe7633['isPlainObject'](_0x57dc7e)){
for(_0x48842e in _0x57dc7e)_0xbe7633['isFunction'](this[_0x48842e])?this[_0x48842e](_0x57dc7e[_0x48842e]):this['attr'](_0x48842e,_0x57dc7e[_0x48842e]);

}return this;

}return _0x26e8eb=_0x178833['getElementById'](_0x48842e[0x2]),_0x26e8eb&&(this[0x0]=_0x26e8eb,this['length']=0x1),this;

}return _0x3bac54['nodeType']?(this[0x0]=_0x3bac54,this['length']=0x1,this):_0xbe7633['isFunction'](_0x3bac54)?void 0x0!==_0x5c0fa7['ready']?_0x5c0fa7['ready'](_0x3bac54):_0x3bac54(_0xbe7633):_0xbe7633['makeArray'](_0x3bac54,this);

})['prototype']=_0xbe7633['fn'],_0x2153b1=_0xbe7633(_0x178833);
var _0x11010d=/^(?:parents|prev(?:Until|All))/,_0x4a243c={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0xbe7633['fn']['extend']({
'has':function(_0x4b3ff9){
var _0x2668da=_0xbe7633(_0x4b3ff9,this),_0x3e327a=_0x2668da['length'];
return this['filter'](function(){
for(var _0x2ed680=0x0;
_0x2ed680<_0x3e327a;
_0x2ed680++)if(_0xbe7633['contains'](this,_0x2668da[_0x2ed680]))return!0x0;

});

},'closest':function(_0x1458a1,_0x5c2832){
var _0x5dcd4d,_0x5b5656=0x0,_0x4db66c=this['length'],_0x45398e=[],_0x1a786a='string'!=typeof _0x1458a1&&_0xbe7633(_0x1458a1);
if(!_0x34672b['test'](_0x1458a1)){
for(;
_0x5b5656<_0x4db66c;
_0x5b5656++)for(_0x5dcd4d=this[_0x5b5656];
_0x5dcd4d&&_0x5dcd4d!==_0x5c2832;
_0x5dcd4d=_0x5dcd4d['parentNode'])if(0xb>_0x5dcd4d['nodeType']&&(_0x1a786a?-0x1<_0x1a786a['index'](_0x5dcd4d):0x1===_0x5dcd4d['nodeType']&&_0xbe7633['find']['matchesSelector'](_0x5dcd4d,_0x1458a1))){
_0x45398e['push'](_0x5dcd4d);
break;

}
}return this['pushStack'](0x1<_0x45398e['length']?_0xbe7633['uniqueSort'](_0x45398e):_0x45398e);

},'index':function(_0x4baa52){
return _0x4baa52?'string'==typeof _0x4baa52?_0x524795['call'](_0xbe7633(_0x4baa52),this[0x0]):_0x524795['call'](this,_0x4baa52['jquery']?_0x4baa52[0x0]:_0x4baa52):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x1a7bf2,_0x34baeb){
return this['pushStack'](_0xbe7633['uniqueSort'](_0xbe7633['merge'](this['get'](),_0xbe7633(_0x1a7bf2,_0x34baeb))));

},'addBack':function(_0xe4ba1){
return this['add'](null==_0xe4ba1?this['prevObject']:this['prevObject']['filter'](_0xe4ba1));

}
}),_0xbe7633['each']({
'parent':function(_0x1183cb){
return(_0x1183cb=_0x1183cb['parentNode'])&&0xb!==_0x1183cb['nodeType']?_0x1183cb:null;

},'parents':function(_0x32d08){
return _0x8ea45(_0x32d08,'parentNode');

},'parentsUntil':function(_0x5ea9c4,_0x420257,_0x3c05b9){
return _0x8ea45(_0x5ea9c4,'parentNode',_0x3c05b9);

},'next':function(_0x1b66a4){
return _0x53a63c(_0x1b66a4,'nextSibling');

},'prev':function(_0x3b037d){
return _0x53a63c(_0x3b037d,'previousSibling');

},'nextAll':function(_0x5daf3e){
return _0x8ea45(_0x5daf3e,'nextSibling');

},'prevAll':function(_0x37b91d){
return _0x8ea45(_0x37b91d,'previousSibling');

},'nextUntil':function(_0x5d8f9b,_0x4b17d2,_0x51de0b){
return _0x8ea45(_0x5d8f9b,'nextSibling',_0x51de0b);

},'prevUntil':function(_0xa9334e,_0x56a04e,_0x87d890){
return _0x8ea45(_0xa9334e,'previousSibling',_0x87d890);

},'siblings':function(_0x583fcc){
return _0x1161b3((_0x583fcc['parentNode']||{

})['firstChild'],_0x583fcc);

},'children':function(_0x1230dd){
return _0x1161b3(_0x1230dd['firstChild']);

},'contents':function(_0x35fa8b){
return _0x262ae6(_0x35fa8b,'iframe')?_0x35fa8b['contentDocument']:(_0x262ae6(_0x35fa8b,'template')&&(_0x35fa8b=_0x35fa8b['content']||_0x35fa8b),_0xbe7633['merge']([],_0x35fa8b['childNodes']));

}
},function(_0x108b18,_0x38c8af){
_0xbe7633['fn'][_0x108b18]=function(_0x3fa8a8,_0xc6d61f){
var _0x296fa1=_0xbe7633['map'](this,_0x38c8af,_0x3fa8a8);
return'Until'!==_0x108b18['slice'](-0x5)&&(_0xc6d61f=_0x3fa8a8),_0xc6d61f&&'string'==typeof _0xc6d61f&&(_0x296fa1=_0xbe7633['filter'](_0xc6d61f,_0x296fa1)),0x1<this['length']&&(_0x4a243c[_0x108b18]||_0xbe7633['uniqueSort'](_0x296fa1),_0x11010d['test'](_0x108b18)&&_0x296fa1['reverse']()),this['pushStack'](_0x296fa1);

};

});
var _0x2802d3=/[^\x20\t\r\n\f]+/g;
_0xbe7633['Callbacks']=function(_0x5c6aa6){
var _0x1b0525;
if('string'==typeof _0x5c6aa6){
var _0x994df={

};
_0x1b0525=(_0xbe7633['each'](_0x5c6aa6['match'](_0x2802d3)||[],function(_0x4ef65e,_0x274a0c){
_0x994df[_0x274a0c]=!0x0;

}),_0x994df);

}else _0x1b0525=_0xbe7633['extend']({

},_0x5c6aa6);
_0x5c6aa6=_0x1b0525;
var _0x4bfc58,_0x5181e0,_0x1ea646,_0x13af9b,_0x5e609a=[],_0x3e57d6=[],_0x4de7e5=-0x1,_0x5e47a4=function(){
_0x13af9b=_0x13af9b||_0x5c6aa6['once'];
for(_0x1ea646=_0x4bfc58=!0x0;
_0x3e57d6['length'];
_0x4de7e5=-0x1)for(_0x5181e0=_0x3e57d6['shift']();
++_0x4de7e5<_0x5e609a['length'];
)!0x1===_0x5e609a[_0x4de7e5]['apply'](_0x5181e0[0x0],_0x5181e0[0x1])&&_0x5c6aa6['stopOnFalse']&&(_0x4de7e5=_0x5e609a['length'],_0x5181e0=!0x1);
_0x5c6aa6['memory']||(_0x5181e0=!0x1),_0x4bfc58=!0x1,_0x13af9b&&(_0x5e609a=_0x5181e0?[]:'');

},_0x12ec75={
'add':function(){
return _0x5e609a&&(_0x5181e0&&!_0x4bfc58&&(_0x4de7e5=_0x5e609a['length']-0x1,_0x3e57d6['push'](_0x5181e0)),function _0x5548c2(_0x14da48){
_0xbe7633['each'](_0x14da48,function(_0x4ecf73,_0x336f06){
_0xbe7633['isFunction'](_0x336f06)?_0x5c6aa6['unique']&&_0x12ec75['has'](_0x336f06)||_0x5e609a['push'](_0x336f06):_0x336f06&&_0x336f06['length']&&'string'!==_0xbe7633['type'](_0x336f06)&&_0x5548c2(_0x336f06);

});

}(arguments),_0x5181e0&&!_0x4bfc58&&_0x5e47a4()),this;

},'remove':function(){
return _0xbe7633['each'](arguments,function(_0x92e391,_0x2986b6){
for(var _0x5e7ad3;
-0x1<(_0x5e7ad3=_0xbe7633['inArray'](_0x2986b6,_0x5e609a,_0x5e7ad3));
)_0x5e609a['splice'](_0x5e7ad3,0x1),_0x5e7ad3<=_0x4de7e5&&_0x4de7e5--;

}),this;

},'has':function(_0x3e1f8c){
return _0x3e1f8c?-0x1<_0xbe7633['inArray'](_0x3e1f8c,_0x5e609a):0x0<_0x5e609a['length'];

},'empty':function(){
return _0x5e609a&&(_0x5e609a=[]),this;

},'disable':function(){
return _0x13af9b=_0x3e57d6=[],_0x5e609a=_0x5181e0='',this;

},'disabled':function(){
return!_0x5e609a;

},'lock':function(){
return _0x13af9b=_0x3e57d6=[],_0x5181e0||_0x4bfc58||(_0x5e609a=_0x5181e0=''),this;

},'locked':function(){
return!!_0x13af9b;

},'fireWith':function(_0x27c311,_0x3bda7e){
return _0x13af9b||(_0x3bda7e=_0x3bda7e||[],_0x3bda7e=[_0x27c311,_0x3bda7e['slice']?_0x3bda7e['slice']():_0x3bda7e],_0x3e57d6['push'](_0x3bda7e),_0x4bfc58||_0x5e47a4()),this;

},'fire':function(){
return _0x12ec75['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x1ea646;

}
};
return _0x12ec75;

},_0xbe7633['extend']({
'Deferred':function(_0x2dc3ad){
var _0x1c3cdd=[['notify','progress',_0xbe7633['Callbacks']('memory'),_0xbe7633['Callbacks']('memory'),0x2],['resolve','done',_0xbe7633['Callbacks']('once\x20memory'),_0xbe7633['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0xbe7633['Callbacks']('once\x20memory'),_0xbe7633['Callbacks']('once\x20memory'),0x1,'rejected']],_0x12b007='pending',_0x43c6ec={
'state':function(){
return _0x12b007;

},'always':function(){
return _0x61afed['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x5205e3){
return _0x43c6ec['then'](null,_0x5205e3);

},'pipe':function(){
var _0x455a51=arguments;
return _0xbe7633['Deferred'](function(_0x538060){
_0xbe7633['each'](_0x1c3cdd,function(_0x3aea26,_0x200e29){
var _0x588fd8=_0xbe7633['isFunction'](_0x455a51[_0x200e29[0x4]])&&_0x455a51[_0x200e29[0x4]];
_0x61afed[_0x200e29[0x1]](function(){
var _0x5105f8=_0x588fd8&&_0x588fd8['apply'](this,arguments);
_0x5105f8&&_0xbe7633['isFunction'](_0x5105f8['promise'])?_0x5105f8['promise']()['progress'](_0x538060['notify'])['done'](_0x538060['resolve'])['fail'](_0x538060['reject']):_0x538060[_0x200e29[0x0]+'With'](this,_0x588fd8?[_0x5105f8]:arguments);

});

}),_0x455a51=null;

})['promise']();

},'then':function(_0x4fffff,_0x217faf,_0x3f9003){
function _0x1e91da(_0x2a2aa5,_0x2948c9,_0x258089,_0x880ada){
return function(){
var _0x1155b1=this,_0x457b77=arguments,_0x35231b=function(){
var _0x52ba27,_0x588688;
if(!(_0x2a2aa5<_0x19f8d4)){
if(_0x52ba27=_0x258089['apply'](_0x1155b1,_0x457b77),_0x52ba27===_0x2948c9['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x588688=_0x52ba27&&('object'==typeof _0x52ba27||'function'==typeof _0x52ba27)&&_0x52ba27['then'],_0xbe7633['isFunction'](_0x588688)?_0x880ada?_0x588688['call'](_0x52ba27,_0x1e91da(_0x19f8d4,_0x2948c9,_0x240288,_0x880ada),_0x1e91da(_0x19f8d4,_0x2948c9,_0x4fcae8,_0x880ada)):(_0x19f8d4++,_0x588688['call'](_0x52ba27,_0x1e91da(_0x19f8d4,_0x2948c9,_0x240288,_0x880ada),_0x1e91da(_0x19f8d4,_0x2948c9,_0x4fcae8,_0x880ada),_0x1e91da(_0x19f8d4,_0x2948c9,_0x240288,_0x2948c9['notifyWith']))):(_0x258089!==_0x240288&&(_0x1155b1=void 0x0,_0x457b77=[_0x52ba27]),(_0x880ada||_0x2948c9['resolveWith'])(_0x1155b1,_0x457b77));

}
},_0x31960c=_0x880ada?_0x35231b:function(){
try{
_0x35231b();

}catch(_0x4d3dd9){
_0xbe7633['Deferred']['exceptionHook']&&_0xbe7633['Deferred']['exceptionHook'](_0x4d3dd9,_0x31960c['stackTrace']),_0x2a2aa5+0x1>=_0x19f8d4&&(_0x258089!==_0x4fcae8&&(_0x1155b1=void 0x0,_0x457b77=[_0x4d3dd9]),_0x2948c9['rejectWith'](_0x1155b1,_0x457b77));

}
};
_0x2a2aa5?_0x31960c():(_0xbe7633['Deferred']['getStackHook']&&(_0x31960c['stackTrace']=_0xbe7633['Deferred']['getStackHook']()),_0x453a09['setTimeout'](_0x31960c));

};

}var _0x19f8d4=0x0;
return _0xbe7633['Deferred'](function(_0x470bb5){
_0x1c3cdd[0x0][0x3]['add'](_0x1e91da(0x0,_0x470bb5,_0xbe7633['isFunction'](_0x3f9003)?_0x3f9003:_0x240288,_0x470bb5['notifyWith'])),_0x1c3cdd[0x1][0x3]['add'](_0x1e91da(0x0,_0x470bb5,_0xbe7633['isFunction'](_0x4fffff)?_0x4fffff:_0x240288)),_0x1c3cdd[0x2][0x3]['add'](_0x1e91da(0x0,_0x470bb5,_0xbe7633['isFunction'](_0x217faf)?_0x217faf:_0x4fcae8));

})['promise']();

},'promise':function(_0x42f6a4){
return null!=_0x42f6a4?_0xbe7633['extend'](_0x42f6a4,_0x43c6ec):_0x43c6ec;

}
},_0x61afed={

};
return _0xbe7633['each'](_0x1c3cdd,function(_0x397cb1,_0x380bc9){
var _0x772bec=_0x380bc9[0x2],_0x17c9e4=_0x380bc9[0x5];
_0x43c6ec[_0x380bc9[0x1]]=_0x772bec['add'],_0x17c9e4&&_0x772bec['add'](function(){
_0x12b007=_0x17c9e4;

},_0x1c3cdd[0x3-_0x397cb1][0x2]['disable'],_0x1c3cdd[0x0][0x2]['lock']),_0x772bec['add'](_0x380bc9[0x3]['fire']),_0x61afed[_0x380bc9[0x0]]=function(){
return _0x61afed[_0x380bc9[0x0]+'With'](this===_0x61afed?void 0x0:this,arguments),this;

},_0x61afed[_0x380bc9[0x0]+'With']=_0x772bec['fireWith'];

}),_0x43c6ec['promise'](_0x61afed),_0x2dc3ad&&_0x2dc3ad['call'](_0x61afed,_0x61afed),_0x61afed;

},'when':function(_0x4aaf17){
var _0xa9c061=arguments['length'],_0x4d1cb0=_0xa9c061,_0x5addb7=Array(_0x4d1cb0),_0x356ccd=_0x80d5bd['call'](arguments),_0x269635=_0xbe7633['Deferred'](),_0x570a24=function(_0x4ef6dc){
return function(_0x4388c6){
_0x5addb7[_0x4ef6dc]=this,_0x356ccd[_0x4ef6dc]=0x1<arguments['length']?_0x80d5bd['call'](arguments):_0x4388c6,--_0xa9c061||_0x269635['resolveWith'](_0x5addb7,_0x356ccd);

};

};
if(0x1>=_0xa9c061&&(_0x2142b1(_0x4aaf17,_0x269635['done'](_0x570a24(_0x4d1cb0))['resolve'],_0x269635['reject'],!_0xa9c061),'pending'===_0x269635['state']()||_0xbe7633['isFunction'](_0x356ccd[_0x4d1cb0]&&_0x356ccd[_0x4d1cb0]['then'])))return _0x269635['then']();
for(;
_0x4d1cb0--;
)_0x2142b1(_0x356ccd[_0x4d1cb0],_0x570a24(_0x4d1cb0),_0x269635['reject']);
return _0x269635['promise']();

}
});
var _0x58dac9=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0xbe7633['Deferred']['exceptionHook']=function(_0x403509,_0xf9eb7e){
_0x453a09['console']&&_0x453a09['console']['warn']&&_0x403509&&_0x58dac9['test'](_0x403509['name'])&&_0x453a09['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x403509['message'],_0x403509['stack'],_0xf9eb7e);

},_0xbe7633['readyException']=function(_0x3d4791){
_0x453a09['setTimeout'](function(){
throw _0x3d4791;

});

};
var _0x376bf4=_0xbe7633['Deferred']();
_0xbe7633['fn']['ready']=function(_0x382134){
return _0x376bf4['then'](_0x382134)['catch'](function(_0x229ee1){
_0xbe7633['readyException'](_0x229ee1);

}),this;

},_0xbe7633['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x2b61ac){
(!0x0===_0x2b61ac?--_0xbe7633['readyWait']:_0xbe7633['isReady'])||(_0xbe7633['isReady']=!0x0,!0x0!==_0x2b61ac&&0x0<--_0xbe7633['readyWait']||_0x376bf4['resolveWith'](_0x178833,[_0xbe7633]));

}
}),_0xbe7633['ready']['then']=_0x376bf4['then'],'complete'===_0x178833['readyState']||'loading'!==_0x178833['readyState']&&!_0x178833['documentElement']['doScroll']?_0x453a09['setTimeout'](_0xbe7633['ready']):(_0x178833['addEventListener']('DOMContentLoaded',_0x43e769),_0x453a09['addEventListener']('load',_0x43e769));
var _0x22cd08=function(_0x2c792a,_0x3aaea6,_0x171d56,_0x59934b,_0x3a0750,_0x3bc002,_0x321d66){
var _0x1217ed=0x0,_0x4f56d3=_0x2c792a['length'],_0x429180=null==_0x171d56;
if('object'===_0xbe7633['type'](_0x171d56)){
for(_0x1217ed in(_0x3a0750=!0x0,_0x171d56))_0x22cd08(_0x2c792a,_0x3aaea6,_0x1217ed,_0x171d56[_0x1217ed],!0x0,_0x3bc002,_0x321d66);

}else{
if(void 0x0!==_0x59934b&&(_0x3a0750=!0x0,_0xbe7633['isFunction'](_0x59934b)||(_0x321d66=!0x0),_0x429180&&(_0x321d66?(_0x3aaea6['call'](_0x2c792a,_0x59934b),_0x3aaea6=null):(_0x429180=_0x3aaea6,_0x3aaea6=function(_0x207446,_0x4751e1,_0x4ace76){
return _0x429180['call'](_0xbe7633(_0x207446),_0x4ace76);

})),_0x3aaea6)){
for(;
_0x1217ed<_0x4f56d3;
_0x1217ed++)_0x3aaea6(_0x2c792a[_0x1217ed],_0x171d56,_0x321d66?_0x59934b:_0x59934b['call'](_0x2c792a[_0x1217ed],_0x1217ed,_0x3aaea6(_0x2c792a[_0x1217ed],_0x171d56)));

}
}return _0x3a0750?_0x2c792a:_0x429180?_0x3aaea6['call'](_0x2c792a):_0x4f56d3?_0x3aaea6(_0x2c792a[0x0],_0x171d56):_0x3bc002;

},_0x2e1765=function(_0x36e645){
return 0x1===_0x36e645['nodeType']||0x9===_0x36e645['nodeType']||!+_0x36e645['nodeType'];

};
_0x20d5b7['uid']=0x1,_0x20d5b7['prototype']={
'cache':function(_0x5c19dc){
var _0x50c7b0=_0x5c19dc[this['expando']];
return _0x50c7b0||(_0x50c7b0={

},_0x2e1765(_0x5c19dc)&&(_0x5c19dc['nodeType']?_0x5c19dc[this['expando']]=_0x50c7b0:Object['defineProperty'](_0x5c19dc,this['expando'],{
'value':_0x50c7b0,'configurable':!0x0
}))),_0x50c7b0;

},'set':function(_0x2f8621,_0x3ef6ea,_0x24eefe){
var _0x202b94;
_0x2f8621=this['cache'](_0x2f8621);
if('string'==typeof _0x3ef6ea)_0x2f8621[_0xbe7633['camelCase'](_0x3ef6ea)]=_0x24eefe;
else{
for(_0x202b94 in _0x3ef6ea)_0x2f8621[_0xbe7633['camelCase'](_0x202b94)]=_0x3ef6ea[_0x202b94];

}return _0x2f8621;

},'get':function(_0x10049f,_0x364d07){
return void 0x0===_0x364d07?this['cache'](_0x10049f):_0x10049f[this['expando']]&&_0x10049f[this['expando']][_0xbe7633['camelCase'](_0x364d07)];

},'access':function(_0x2e7a1a,_0x31e67b,_0x585c0f){
return void 0x0===_0x31e67b||_0x31e67b&&'string'==typeof _0x31e67b&&void 0x0===_0x585c0f?this['get'](_0x2e7a1a,_0x31e67b):(this['set'](_0x2e7a1a,_0x31e67b,_0x585c0f),void 0x0!==_0x585c0f?_0x585c0f:_0x31e67b);

},'remove':function(_0x187445,_0x5217ac){
var _0x17e991,_0x5bee77=_0x187445[this['expando']];
if(void 0x0!==_0x5bee77){
if(void 0x0!==_0x5217ac){
Array['isArray'](_0x5217ac)?_0x5217ac=_0x5217ac['map'](_0xbe7633['camelCase']):(_0x5217ac=_0xbe7633['camelCase'](_0x5217ac),_0x5217ac=_0x5217ac in _0x5bee77?[_0x5217ac]:_0x5217ac['match'](_0x2802d3)||[]);
for(_0x17e991=_0x5217ac['length'];
_0x17e991--;
)delete _0x5bee77[_0x5217ac[_0x17e991]];

}(void 0x0===_0x5217ac||_0xbe7633['isEmptyObject'](_0x5bee77))&&(_0x187445['nodeType']?_0x187445[this['expando']]=void 0x0:delete _0x187445[this['expando']]);

}
},'hasData':function(_0x41bbae){
return _0x41bbae=_0x41bbae[this['expando']],void 0x0!==_0x41bbae&&!_0xbe7633['isEmptyObject'](_0x41bbae);

}
};
var _0x1cc3bb=new _0x20d5b7(),_0x34f5ec=new _0x20d5b7(),_0x4502b7=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x12c2d7=/[A-Z]/g;
_0xbe7633['extend']({
'hasData':function(_0x83bf78){
return _0x34f5ec['hasData'](_0x83bf78)||_0x1cc3bb['hasData'](_0x83bf78);

},'data':function(_0xe8e003,_0x1eec47,_0x14b78b){
return _0x34f5ec['access'](_0xe8e003,_0x1eec47,_0x14b78b);

},'removeData':function(_0x3917ac,_0x6a231a){
_0x34f5ec['remove'](_0x3917ac,_0x6a231a);

},'_data':function(_0x45fc89,_0x4560cc,_0x37d7e6){
return _0x1cc3bb['access'](_0x45fc89,_0x4560cc,_0x37d7e6);

},'_removeData':function(_0x2ebfb7,_0x179a53){
_0x1cc3bb['remove'](_0x2ebfb7,_0x179a53);

}
}),_0xbe7633['fn']['extend']({
'data':function(_0xc2a255,_0x450469){
var _0x266087,_0x36306e,_0x132953,_0xdcff0e=this[0x0],_0x219912=_0xdcff0e&&_0xdcff0e['attributes'];
if(void 0x0===_0xc2a255){
if(this['length']&&(_0x132953=_0x34f5ec['get'](_0xdcff0e),0x1===_0xdcff0e['nodeType']&&!_0x1cc3bb['get'](_0xdcff0e,'hasDataAttrs'))){
for(_0x266087=_0x219912['length'];
_0x266087--;
)_0x219912[_0x266087]&&(_0x36306e=_0x219912[_0x266087]['name'],0x0===_0x36306e['indexOf']('data-')&&(_0x36306e=_0xbe7633['camelCase'](_0x36306e['slice'](0x5)),_0x341a8b(_0xdcff0e,_0x36306e,_0x132953[_0x36306e])));
_0x1cc3bb['set'](_0xdcff0e,'hasDataAttrs',!0x0);

}return _0x132953;

}return'object'==typeof _0xc2a255?this['each'](function(){
_0x34f5ec['set'](this,_0xc2a255);

}):_0x22cd08(this,function(_0x121cd9){
var _0x53bc67;
if(_0xdcff0e&&void 0x0===_0x121cd9){
if((_0x53bc67=_0x34f5ec['get'](_0xdcff0e,_0xc2a255),void 0x0!==_0x53bc67)||(_0x53bc67=_0x341a8b(_0xdcff0e,_0xc2a255),void 0x0!==_0x53bc67))return _0x53bc67;

}else this['each'](function(){
_0x34f5ec['set'](this,_0xc2a255,_0x121cd9);

});

},null,_0x450469,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x17474e){
return this['each'](function(){
_0x34f5ec['remove'](this,_0x17474e);

});

}
}),_0xbe7633['extend']({
'queue':function(_0x1f36a4,_0x1113f,_0x5bafb9){
var _0x2e1d67;
if(_0x1f36a4)return _0x1113f=(_0x1113f||'fx')+'queue',_0x2e1d67=_0x1cc3bb['get'](_0x1f36a4,_0x1113f),_0x5bafb9&&(!_0x2e1d67||Array['isArray'](_0x5bafb9)?_0x2e1d67=_0x1cc3bb['access'](_0x1f36a4,_0x1113f,_0xbe7633['makeArray'](_0x5bafb9)):_0x2e1d67['push'](_0x5bafb9)),_0x2e1d67||[];

},'dequeue':function(_0x36a9af,_0x4df1b6){
_0x4df1b6=_0x4df1b6||'fx';
var _0x157141=_0xbe7633['queue'](_0x36a9af,_0x4df1b6),_0x4d881b=_0x157141['length'],_0x108a2e=_0x157141['shift'](),_0x267da4=_0xbe7633['_queueHooks'](_0x36a9af,_0x4df1b6),_0x4914ff=function(){
_0xbe7633['dequeue'](_0x36a9af,_0x4df1b6);

};
'inprogress'===_0x108a2e&&(_0x108a2e=_0x157141['shift'](),_0x4d881b--),_0x108a2e&&('fx'===_0x4df1b6&&_0x157141['unshift']('inprogress'),delete _0x267da4['stop'],_0x108a2e['call'](_0x36a9af,_0x4914ff,_0x267da4)),!_0x4d881b&&_0x267da4&&_0x267da4['empty']['fire']();

},'_queueHooks':function(_0x1acdba,_0x17f5ef){
var _0x5979f4=_0x17f5ef+'queueHooks';
return _0x1cc3bb['get'](_0x1acdba,_0x5979f4)||_0x1cc3bb['access'](_0x1acdba,_0x5979f4,{
'empty':_0xbe7633['Callbacks']('once\x20memory')['add'](function(){
_0x1cc3bb['remove'](_0x1acdba,[_0x17f5ef+'queue',_0x5979f4]);

})
});

}
}),_0xbe7633['fn']['extend']({
'queue':function(_0x382145,_0x49504f){
var _0x1b03f7=0x2;
return'string'!=typeof _0x382145&&(_0x49504f=_0x382145,_0x382145='fx',_0x1b03f7--),arguments['length']<_0x1b03f7?_0xbe7633['queue'](this[0x0],_0x382145):void 0x0===_0x49504f?this:this['each'](function(){
var _0x5a4bd0=_0xbe7633['queue'](this,_0x382145,_0x49504f);
_0xbe7633['_queueHooks'](this,_0x382145),'fx'===_0x382145&&'inprogress'!==_0x5a4bd0[0x0]&&_0xbe7633['dequeue'](this,_0x382145);

});

},'dequeue':function(_0x2e82f1){
return this['each'](function(){
_0xbe7633['dequeue'](this,_0x2e82f1);

});

},'clearQueue':function(_0x5216e6){
return this['queue'](_0x5216e6||'fx',[]);

},'promise':function(_0x1c1d07,_0x304d70){
var _0x5b835e,_0x70b25b=0x1,_0x4d228f=_0xbe7633['Deferred'](),_0x30227e=this,_0x561caa=this['length'],_0x152177=function(){
--_0x70b25b||_0x4d228f['resolveWith'](_0x30227e,[_0x30227e]);

};
'string'!=typeof _0x1c1d07&&(_0x304d70=_0x1c1d07,_0x1c1d07=void 0x0);
for(_0x1c1d07=_0x1c1d07||'fx';
_0x561caa--;
)(_0x5b835e=_0x1cc3bb['get'](_0x30227e[_0x561caa],_0x1c1d07+'queueHooks'))&&_0x5b835e['empty']&&(_0x70b25b++,_0x5b835e['empty']['add'](_0x152177));
return _0x152177(),_0x4d228f['promise'](_0x304d70);

}
});
var _0x10b33c=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x355885=RegExp('^(?:([+-])=|)('+_0x10b33c+')([a-z%]*)$','i'),_0x8b9d62=['Top','Right','Bottom','Left'],_0x21af67=function(_0xf7ad90,_0x2fa48){
return _0xf7ad90=_0x2fa48||_0xf7ad90,'none'===_0xf7ad90['style']['display']||''===_0xf7ad90['style']['display']&&_0xbe7633['contains'](_0xf7ad90['ownerDocument'],_0xf7ad90)&&'none'===_0xbe7633['css'](_0xf7ad90,'display');

},_0x4bd1f0=function(_0x53e4c0,_0x5872f2,_0x313504,_0x1b6768){
var _0x5fc031,_0xf9152d={

};
for(_0x5fc031 in _0x5872f2)_0xf9152d[_0x5fc031]=_0x53e4c0['style'][_0x5fc031],_0x53e4c0['style'][_0x5fc031]=_0x5872f2[_0x5fc031];
_0x313504=_0x313504['apply'](_0x53e4c0,_0x1b6768||[]);
for(_0x5fc031 in _0x5872f2)_0x53e4c0['style'][_0x5fc031]=_0xf9152d[_0x5fc031];
return _0x313504;

},_0x325d24={

};
_0xbe7633['fn']['extend']({
'show':function(){
return _0x48355d(this,!0x0);

},'hide':function(){
return _0x48355d(this);

},'toggle':function(_0x2e6751){
return'boolean'==typeof _0x2e6751?_0x2e6751?this['show']():this['hide']():this['each'](function(){
_0x21af67(this)?_0xbe7633(this)['show']():_0xbe7633(this)['hide']();

});

}
});
var _0xd526f7=/^(?:checkbox|radio)$/i,_0xe3962=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x53422b=/^$|\/(?:java|ecma)script/i,_0x426c8d={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x426c8d['optgroup']=_0x426c8d['option'],_0x426c8d['tbody']=_0x426c8d['tfoot']=_0x426c8d['colgroup']=_0x426c8d['caption']=_0x426c8d['thead'],_0x426c8d['th']=_0x426c8d['td'];
var _0x58fce8=/<|&#?\w+;
/,_0x2e4b02=_0x178833['createDocumentFragment']()['appendChild'](_0x178833['createElement']('div')),_0x136a3a=_0x178833['createElement']('input');
_0x136a3a['setAttribute']('type','radio'),_0x136a3a['setAttribute']('checked','checked'),_0x136a3a['setAttribute']('name','t'),_0x2e4b02['appendChild'](_0x136a3a),_0x4e3c4d['checkClone']=_0x2e4b02['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x2e4b02['innerHTML']='<textarea>x</textarea>',_0x4e3c4d['noCloneChecked']=!!_0x2e4b02['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x4a3723=_0x178833['documentElement'],_0x2286dc=/^key/,_0x52c7c0=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x284c77=/^([^.]*)(?:\.(.+)|)/;
_0xbe7633['event']={
'global':{

},'add':function(_0x52083f,_0x299d15,_0x22aae6,_0x104ab5,_0xaca6db){
var _0x2c4209,_0x4361f4,_0x4cb610,_0x4c46f3,_0x3876d7,_0x5eb249,_0x1c9157,_0x1b48e6,_0x16ec61,_0x5383e8;
if(_0x3876d7=_0x1cc3bb['get'](_0x52083f)){
_0x22aae6['handler']&&(_0x2c4209=_0x22aae6,_0x22aae6=_0x2c4209['handler'],_0xaca6db=_0x2c4209['selector']),_0xaca6db&&_0xbe7633['find']['matchesSelector'](_0x4a3723,_0xaca6db),_0x22aae6['guid']||(_0x22aae6['guid']=_0xbe7633['guid']++),(_0x4c46f3=_0x3876d7['events'])||(_0x4c46f3=_0x3876d7['events']={

}),(_0x4361f4=_0x3876d7['handle'])||(_0x4361f4=_0x3876d7['handle']=function(_0x49dbb2){
return'undefined'!=typeof _0xbe7633&&_0xbe7633['event']['triggered']!==_0x49dbb2['type']?_0xbe7633['event']['dispatch']['apply'](_0x52083f,arguments):void 0x0;

}),_0x299d15=(_0x299d15||'')['match'](_0x2802d3)||[''];
for(_0x3876d7=_0x299d15['length'];
_0x3876d7--;
)_0x4cb610=_0x284c77['exec'](_0x299d15[_0x3876d7])||[],_0x16ec61=_0x5383e8=_0x4cb610[0x1],_0x4cb610=(_0x4cb610[0x2]||'')['split']('.')['sort'](),_0x16ec61&&(_0x1c9157=_0xbe7633['event']['special'][_0x16ec61]||{

},_0x16ec61=(_0xaca6db?_0x1c9157['delegateType']:_0x1c9157['bindType'])||_0x16ec61,_0x1c9157=_0xbe7633['event']['special'][_0x16ec61]||{

},_0x5eb249=_0xbe7633['extend']({
'type':_0x16ec61,'origType':_0x5383e8,'data':_0x104ab5,'handler':_0x22aae6,'guid':_0x22aae6['guid'],'selector':_0xaca6db,'needsContext':_0xaca6db&&_0xbe7633['expr']['match']['needsContext']['test'](_0xaca6db),'namespace':_0x4cb610['join']('.')
},_0x2c4209),(_0x1b48e6=_0x4c46f3[_0x16ec61])||(_0x1b48e6=_0x4c46f3[_0x16ec61]=[],_0x1b48e6['delegateCount']=0x0,_0x1c9157['setup']&&!0x1!==_0x1c9157['setup']['call'](_0x52083f,_0x104ab5,_0x4cb610,_0x4361f4)||_0x52083f['addEventListener']&&_0x52083f['addEventListener'](_0x16ec61,_0x4361f4)),_0x1c9157['add']&&(_0x1c9157['add']['call'](_0x52083f,_0x5eb249),_0x5eb249['handler']['guid']||(_0x5eb249['handler']['guid']=_0x22aae6['guid'])),_0xaca6db?_0x1b48e6['splice'](_0x1b48e6['delegateCount']++,0x0,_0x5eb249):_0x1b48e6['push'](_0x5eb249),_0xbe7633['event']['global'][_0x16ec61]=!0x0);

}
},'remove':function(_0x12a37e,_0x567e2a,_0x14318c,_0x5e32f9,_0x568760){
var _0xe0a01f,_0x4d6bc3,_0x2c8b1a,_0x59e7aa,_0x29a2cb,_0x974751,_0x79e694,_0x312c98,_0x3ad1ac,_0x272621,_0x14ec5b,_0x5ad281=_0x1cc3bb['hasData'](_0x12a37e)&&_0x1cc3bb['get'](_0x12a37e);
if(_0x5ad281&&(_0x59e7aa=_0x5ad281['events'])){
_0x567e2a=(_0x567e2a||'')['match'](_0x2802d3)||[''];
for(_0x29a2cb=_0x567e2a['length'];
_0x29a2cb--;
)if(_0x2c8b1a=_0x284c77['exec'](_0x567e2a[_0x29a2cb])||[],_0x3ad1ac=_0x14ec5b=_0x2c8b1a[0x1],_0x272621=(_0x2c8b1a[0x2]||'')['split']('.')['sort'](),_0x3ad1ac){
_0x79e694=_0xbe7633['event']['special'][_0x3ad1ac]||{

},_0x3ad1ac=(_0x5e32f9?_0x79e694['delegateType']:_0x79e694['bindType'])||_0x3ad1ac,_0x312c98=_0x59e7aa[_0x3ad1ac]||[],_0x2c8b1a=_0x2c8b1a[0x2]&&RegExp('(^|\x5c.)'+_0x272621['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x4d6bc3=_0xe0a01f=_0x312c98['length'];
_0xe0a01f--;
)_0x974751=_0x312c98[_0xe0a01f],!_0x568760&&_0x14ec5b!==_0x974751['origType']||_0x14318c&&_0x14318c['guid']!==_0x974751['guid']||_0x2c8b1a&&!_0x2c8b1a['test'](_0x974751['namespace'])||_0x5e32f9&&_0x5e32f9!==_0x974751['selector']&&('**'!==_0x5e32f9||!_0x974751['selector'])||(_0x312c98['splice'](_0xe0a01f,0x1),_0x974751['selector']&&_0x312c98['delegateCount']--,_0x79e694['remove']&&_0x79e694['remove']['call'](_0x12a37e,_0x974751));
_0x4d6bc3&&!_0x312c98['length']&&(_0x79e694['teardown']&&!0x1!==_0x79e694['teardown']['call'](_0x12a37e,_0x272621,_0x5ad281['handle'])||_0xbe7633['removeEvent'](_0x12a37e,_0x3ad1ac,_0x5ad281['handle']),delete _0x59e7aa[_0x3ad1ac]);

}else{
for(_0x3ad1ac in _0x59e7aa)_0xbe7633['event']['remove'](_0x12a37e,_0x3ad1ac+_0x567e2a[_0x29a2cb],_0x14318c,_0x5e32f9,!0x0);

}_0xbe7633['isEmptyObject'](_0x59e7aa)&&_0x1cc3bb['remove'](_0x12a37e,'handle\x20events');

}
},'dispatch':function(_0x3dd96f){
var _0x1a0a75=_0xbe7633['event']['fix'](_0x3dd96f),_0x1f612f,_0x27fe0a,_0x44dab2,_0x5337fe,_0x221824,_0x377f58,_0x2a2b01=Array(arguments['length']);
_0x27fe0a=(_0x1cc3bb['get'](this,'events')||{

})[_0x1a0a75['type']]||[];
var _0x5a4a3c=_0xbe7633['event']['special'][_0x1a0a75['type']]||{

};
_0x2a2b01[0x0]=_0x1a0a75;
for(_0x1f612f=0x1;
_0x1f612f<arguments['length'];
_0x1f612f++)_0x2a2b01[_0x1f612f]=arguments[_0x1f612f];
if(_0x1a0a75['delegateTarget']=this,!_0x5a4a3c['preDispatch']||!0x1!==_0x5a4a3c['preDispatch']['call'](this,_0x1a0a75)){
_0x377f58=_0xbe7633['event']['handlers']['call'](this,_0x1a0a75,_0x27fe0a);
for(_0x1f612f=0x0;
(_0x5337fe=_0x377f58[_0x1f612f++])&&!_0x1a0a75['isPropagationStopped']();
){
_0x1a0a75['currentTarget']=_0x5337fe['elem'];
for(_0x27fe0a=0x0;
(_0x221824=_0x5337fe['handlers'][_0x27fe0a++])&&!_0x1a0a75['isImmediatePropagationStopped']();
)_0x1a0a75['rnamespace']&&!_0x1a0a75['rnamespace']['test'](_0x221824['namespace'])||(_0x1a0a75['handleObj']=_0x221824,_0x1a0a75['data']=_0x221824['data'],_0x44dab2=((_0xbe7633['event']['special'][_0x221824['origType']]||{

})['handle']||_0x221824['handler'])['apply'](_0x5337fe['elem'],_0x2a2b01),void 0x0!==_0x44dab2&&!0x1===(_0x1a0a75['result']=_0x44dab2)&&(_0x1a0a75['preventDefault'](),_0x1a0a75['stopPropagation']()));

}return _0x5a4a3c['postDispatch']&&_0x5a4a3c['postDispatch']['call'](this,_0x1a0a75),_0x1a0a75['result'];

}
},'handlers':function(_0x516ac0,_0x495839){
var _0x27a4f8,_0x2bb10a,_0x582fb7,_0x2dc8d5,_0x2e3b84,_0x3db05e=[],_0x33f662=_0x495839['delegateCount'],_0x44e90e=_0x516ac0['target'];
if(_0x33f662&&_0x44e90e['nodeType']&&!('click'===_0x516ac0['type']&&0x1<=_0x516ac0['button'])){
for(;
_0x44e90e!==this;
_0x44e90e=_0x44e90e['parentNode']||this)if(0x1===_0x44e90e['nodeType']&&('click'!==_0x516ac0['type']||!0x0!==_0x44e90e['disabled'])){
_0x2dc8d5=[],_0x2e3b84={

};
for(_0x27a4f8=0x0;
_0x27a4f8<_0x33f662;
_0x27a4f8++)_0x2bb10a=_0x495839[_0x27a4f8],_0x582fb7=_0x2bb10a['selector']+'\x20',void 0x0===_0x2e3b84[_0x582fb7]&&(_0x2e3b84[_0x582fb7]=_0x2bb10a['needsContext']?-0x1<_0xbe7633(_0x582fb7,this)['index'](_0x44e90e):_0xbe7633['find'](_0x582fb7,this,null,[_0x44e90e])['length']),_0x2e3b84[_0x582fb7]&&_0x2dc8d5['push'](_0x2bb10a);
_0x2dc8d5['length']&&_0x3db05e['push']({
'elem':_0x44e90e,'handlers':_0x2dc8d5
});

}
}return _0x44e90e=this,_0x33f662<_0x495839['length']&&_0x3db05e['push']({
'elem':_0x44e90e,'handlers':_0x495839['slice'](_0x33f662)
}),_0x3db05e;

},'addProp':function(_0x42d29f,_0x2759cc){
Object['defineProperty'](_0xbe7633['Event']['prototype'],_0x42d29f,{
'enumerable':!0x0,'configurable':!0x0,'get':_0xbe7633['isFunction'](_0x2759cc)?function(){
if(this['originalEvent'])return _0x2759cc(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x42d29f];

},'set':function(_0x18b814){
Object['defineProperty'](this,_0x42d29f,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x18b814
});

}
});

},'fix':function(_0x1008ae){
return _0x1008ae[_0xbe7633['expando']]?_0x1008ae:new _0xbe7633['Event'](_0x1008ae);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x2f5801()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x2f5801()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x262ae6(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x4e9d26){
return _0x262ae6(_0x4e9d26['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x54675c){
void 0x0!==_0x54675c['result']&&_0x54675c['originalEvent']&&(_0x54675c['originalEvent']['returnValue']=_0x54675c['result']);

}
}
}
},_0xbe7633['removeEvent']=function(_0x2b68be,_0x3db467,_0x38049a){
_0x2b68be['removeEventListener']&&_0x2b68be['removeEventListener'](_0x3db467,_0x38049a);

},_0xbe7633['Event']=function(_0x274357,_0x5282dc){
return this instanceof _0xbe7633['Event']?(_0x274357&&_0x274357['type']?(this['originalEvent']=_0x274357,this['type']=_0x274357['type'],this['isDefaultPrevented']=_0x274357['defaultPrevented']||void 0x0===_0x274357['defaultPrevented']&&!0x1===_0x274357['returnValue']?_0x242bce:_0x3cecbb,this['target']=_0x274357['target']&&0x3===_0x274357['target']['nodeType']?_0x274357['target']['parentNode']:_0x274357['target'],this['currentTarget']=_0x274357['currentTarget'],this['relatedTarget']=_0x274357['relatedTarget']):this['type']=_0x274357,_0x5282dc&&_0xbe7633['extend'](this,_0x5282dc),this['timeStamp']=_0x274357&&_0x274357['timeStamp']||_0xbe7633['now'](),void(this[_0xbe7633['expando']]=!0x0)):new _0xbe7633['Event'](_0x274357,_0x5282dc);

},_0xbe7633['Event']['prototype']={
'constructor':_0xbe7633['Event'],'isDefaultPrevented':_0x3cecbb,'isPropagationStopped':_0x3cecbb,'isImmediatePropagationStopped':_0x3cecbb,'isSimulated':!0x1,'preventDefault':function(){
var _0x4ee592=this['originalEvent'];
this['isDefaultPrevented']=_0x242bce,_0x4ee592&&!this['isSimulated']&&_0x4ee592['preventDefault']();

},'stopPropagation':function(){
var _0x2c910d=this['originalEvent'];
this['isPropagationStopped']=_0x242bce,_0x2c910d&&!this['isSimulated']&&_0x2c910d['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x15d2df=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x242bce,_0x15d2df&&!this['isSimulated']&&_0x15d2df['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0xbe7633['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x49424d){
var _0x5125f3=_0x49424d['button'];
return null==_0x49424d['which']&&_0x2286dc['test'](_0x49424d['type'])?null!=_0x49424d['charCode']?_0x49424d['charCode']:_0x49424d['keyCode']:!_0x49424d['which']&&void 0x0!==_0x5125f3&&_0x52c7c0['test'](_0x49424d['type'])?0x1&_0x5125f3?0x1:0x2&_0x5125f3?0x3:0x4&_0x5125f3?0x2:0x0:_0x49424d['which'];

}
},_0xbe7633['event']['addProp']),_0xbe7633['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x54348b,_0x49a86c){
_0xbe7633['event']['special'][_0x54348b]={
'delegateType':_0x49a86c,'bindType':_0x49a86c,'handle':function(_0x17a47c){
var _0x482b1a,_0x19fb9c=_0x17a47c['relatedTarget'],_0x201cc8=_0x17a47c['handleObj'];
return _0x19fb9c&&(_0x19fb9c===this||_0xbe7633['contains'](this,_0x19fb9c))||(_0x17a47c['type']=_0x201cc8['origType'],_0x482b1a=_0x201cc8['handler']['apply'](this,arguments),_0x17a47c['type']=_0x49a86c),_0x482b1a;

}
};

}),_0xbe7633['fn']['extend']({
'on':function(_0x5ea188,_0x14d30d,_0x4925e3,_0x3bb6eb){
return _0x23a33b(this,_0x5ea188,_0x14d30d,_0x4925e3,_0x3bb6eb);

},'one':function(_0x39d59d,_0x384fd7,_0x39ccf0,_0x1de2a7){
return _0x23a33b(this,_0x39d59d,_0x384fd7,_0x39ccf0,_0x1de2a7,0x1);

},'off':function(_0x523ec0,_0x537a78,_0xb024d1){
var _0xf07a45,_0x20ab6b;
if(_0x523ec0&&_0x523ec0['preventDefault']&&_0x523ec0['handleObj'])return _0xf07a45=_0x523ec0['handleObj'],_0xbe7633(_0x523ec0['delegateTarget'])['off'](_0xf07a45['namespace']?_0xf07a45['origType']+'.'+_0xf07a45['namespace']:_0xf07a45['origType'],_0xf07a45['selector'],_0xf07a45['handler']),this;
if('object'==typeof _0x523ec0){
for(_0x20ab6b in _0x523ec0)this['off'](_0x20ab6b,_0x537a78,_0x523ec0[_0x20ab6b]);
return this;

}return!0x1!==_0x537a78&&'function'!=typeof _0x537a78||(_0xb024d1=_0x537a78,_0x537a78=void 0x0),!0x1===_0xb024d1&&(_0xb024d1=_0x3cecbb),this['each'](function(){
_0xbe7633['event']['remove'](this,_0x523ec0,_0xb024d1,_0x537a78);

});

}
});
var _0x41e256=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x3ef1cf=/<script|<style|<link/i,_0x2c60d9=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x32a564=/^true\/(.*)/,_0x180d6d=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0xbe7633['extend']({
'htmlPrefilter':function(_0x37013d){
return _0x37013d['replace'](_0x41e256,'<$1></$2>');

},'clone':function(_0x5e7e52,_0x4ba822,_0x1b8be6){
var _0x32298e,_0x2eac59,_0x53fba6,_0xd19373,_0x14665c=_0x5e7e52['cloneNode'](!0x0),_0x104b56=_0xbe7633['contains'](_0x5e7e52['ownerDocument'],_0x5e7e52);
if(!_0x4e3c4d['noCloneChecked']&&!(0x1!==_0x5e7e52['nodeType']&&0xb!==_0x5e7e52['nodeType']||_0xbe7633['isXMLDoc'](_0x5e7e52))){
_0xd19373=_0x57eb77(_0x14665c),_0x53fba6=_0x57eb77(_0x5e7e52),_0x32298e=0x0;
for(_0x2eac59=_0x53fba6['length'];
_0x32298e<_0x2eac59;
_0x32298e++){
var _0x19126e=_0x53fba6[_0x32298e],_0x416734=_0xd19373[_0x32298e],_0x3e5478=_0x416734['nodeName']['toLowerCase']();
'input'===_0x3e5478&&_0xd526f7['test'](_0x19126e['type'])?_0x416734['checked']=_0x19126e['checked']:'input'!==_0x3e5478&&'textarea'!==_0x3e5478||(_0x416734['defaultValue']=_0x19126e['defaultValue']);

}
}if(_0x4ba822){
if(_0x1b8be6){
_0x53fba6=_0x53fba6||_0x57eb77(_0x5e7e52),_0xd19373=_0xd19373||_0x57eb77(_0x14665c),_0x32298e=0x0;
for(_0x2eac59=_0x53fba6['length'];
_0x32298e<_0x2eac59;
_0x32298e++)_0x7fb727(_0x53fba6[_0x32298e],_0xd19373[_0x32298e]);

}else _0x7fb727(_0x5e7e52,_0x14665c);

}return _0xd19373=_0x57eb77(_0x14665c,'script'),0x0<_0xd19373['length']&&_0x506465(_0xd19373,!_0x104b56&&_0x57eb77(_0x5e7e52,'script')),_0x14665c;

},'cleanData':function(_0x43bbe1){
for(var _0x27215f,_0x6f3898,_0x4aeead,_0x45405e=_0xbe7633['event']['special'],_0x1a565f=0x0;
void 0x0!==(_0x6f3898=_0x43bbe1[_0x1a565f]);
_0x1a565f++)if(_0x2e1765(_0x6f3898)){
if(_0x27215f=_0x6f3898[_0x1cc3bb['expando']]){
if(_0x27215f['events']){
for(_0x4aeead in _0x27215f['events'])_0x45405e[_0x4aeead]?_0xbe7633['event']['remove'](_0x6f3898,_0x4aeead):_0xbe7633['removeEvent'](_0x6f3898,_0x4aeead,_0x27215f['handle']);

}_0x6f3898[_0x1cc3bb['expando']]=void 0x0;

}_0x6f3898[_0x34f5ec['expando']]&&(_0x6f3898[_0x34f5ec['expando']]=void 0x0);

}
}
}),_0xbe7633['fn']['extend']({
'detach':function(_0x59ce99){
return _0x240339(this,_0x59ce99,!0x0);

},'remove':function(_0x5dcbb9){
return _0x240339(this,_0x5dcbb9);

},'text':function(_0x5d77df){
return _0x22cd08(this,function(_0x1b9ff3){
return void 0x0===_0x1b9ff3?_0xbe7633['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x1b9ff3);

});

},null,_0x5d77df,arguments['length']);

},'append':function(){
return _0x59c558(this,arguments,function(_0x6b7cd7){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x18fdbf(this,_0x6b7cd7)['appendChild'](_0x6b7cd7);

});

},'prepend':function(){
return _0x59c558(this,arguments,function(_0x1ba38e){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x337fa8=_0x18fdbf(this,_0x1ba38e);
_0x337fa8['insertBefore'](_0x1ba38e,_0x337fa8['firstChild']);

}
});

},'before':function(){
return _0x59c558(this,arguments,function(_0x1362d3){
this['parentNode']&&this['parentNode']['insertBefore'](_0x1362d3,this);

});

},'after':function(){
return _0x59c558(this,arguments,function(_0x2d60b3){
this['parentNode']&&this['parentNode']['insertBefore'](_0x2d60b3,this['nextSibling']);

});

},'empty':function(){
for(var _0x142eea,_0x52c1c0=0x0;
null!=(_0x142eea=this[_0x52c1c0]);
_0x52c1c0++)0x1===_0x142eea['nodeType']&&(_0xbe7633['cleanData'](_0x57eb77(_0x142eea,!0x1)),_0x142eea['textContent']='');
return this;

},'clone':function(_0x43e02e,_0x5a707c){
return _0x43e02e=null!=_0x43e02e&&_0x43e02e,_0x5a707c=null==_0x5a707c?_0x43e02e:_0x5a707c,this['map'](function(){
return _0xbe7633['clone'](this,_0x43e02e,_0x5a707c);

});

},'html':function(_0x2fabd8){
return _0x22cd08(this,function(_0x5bee75){
var _0xf4a82b=this[0x0]||{

},_0x229697=0x0,_0xbce519=this['length'];
if(void 0x0===_0x5bee75&&0x1===_0xf4a82b['nodeType'])return _0xf4a82b['innerHTML'];
if('string'==typeof _0x5bee75&&!_0x3ef1cf['test'](_0x5bee75)&&!_0x426c8d[(_0xe3962['exec'](_0x5bee75)||['',''])[0x1]['toLowerCase']()]){
_0x5bee75=_0xbe7633['htmlPrefilter'](_0x5bee75);
try{
for(;
_0x229697<_0xbce519;
_0x229697++)_0xf4a82b=this[_0x229697]||{

},0x1===_0xf4a82b['nodeType']&&(_0xbe7633['cleanData'](_0x57eb77(_0xf4a82b,!0x1)),_0xf4a82b['innerHTML']=_0x5bee75);
_0xf4a82b=0x0;

}catch(_0x414edb){

}
}_0xf4a82b&&this['empty']()['append'](_0x5bee75);

},null,_0x2fabd8,arguments['length']);

},'replaceWith':function(){
var _0x2bc498=[];
return _0x59c558(this,arguments,function(_0x433a47){
var _0x4c0aeb=this['parentNode'];
0x0>_0xbe7633['inArray'](this,_0x2bc498)&&(_0xbe7633['cleanData'](_0x57eb77(this)),_0x4c0aeb&&_0x4c0aeb['replaceChild'](_0x433a47,this));

},_0x2bc498);

}
}),_0xbe7633['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x565bd2,_0x35fa66){
_0xbe7633['fn'][_0x565bd2]=function(_0x180476){
for(var _0x3574dc=[],_0xb224a4=_0xbe7633(_0x180476),_0x530362=_0xb224a4['length']-0x1,_0x13c369=0x0;
_0x13c369<=_0x530362;
_0x13c369++)_0x180476=_0x13c369===_0x530362?this:this['clone'](!0x0),_0xbe7633(_0xb224a4[_0x13c369])[_0x35fa66](_0x180476),_0x37d4e7['apply'](_0x3574dc,_0x180476['get']());
return this['pushStack'](_0x3574dc);

};

});
var _0x294ced=/^margin/,_0x1d6829=RegExp('^('+_0x10b33c+')(?!px)[a-z%]+$','i'),_0x4cc6cc=function(_0x20a257){
var _0x314d11=_0x20a257['ownerDocument']['defaultView'];
return _0x314d11&&_0x314d11['opener']||(_0x314d11=_0x453a09),_0x314d11['getComputedStyle'](_0x20a257);

},_0xa3a7c3=function(){
if(_0x401ed1){
_0x401ed1['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x401ed1['innerHTML']='',_0x4a3723['appendChild'](_0x4a6659);
var _0x52f661=_0x453a09['getComputedStyle'](_0x401ed1);
_0x502cbb='1%'!==_0x52f661['top'],_0x547b57='2px'===_0x52f661['marginLeft'],_0x135e7f='4px'===_0x52f661['width'],_0x401ed1['style']['marginRight']='50%',_0x2bba26='4px'===_0x52f661['marginRight'],_0x4a3723['removeChild'](_0x4a6659),_0x401ed1=null;

}
},_0x502cbb,_0x135e7f,_0x2bba26,_0x547b57,_0x4a6659=_0x178833['createElement']('div'),_0x401ed1=_0x178833['createElement']('div');
_0x401ed1['style']&&(_0x401ed1['style']['backgroundClip']='content-box',_0x401ed1['cloneNode'](!0x0)['style']['backgroundClip']='',_0x4e3c4d['clearCloneStyle']='content-box'===_0x401ed1['style']['backgroundClip'],_0x4a6659['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x4a6659['appendChild'](_0x401ed1),_0xbe7633['extend'](_0x4e3c4d,{
'pixelPosition':function(){
return _0xa3a7c3(),_0x502cbb;

},'boxSizingReliable':function(){
return _0xa3a7c3(),_0x135e7f;

},'pixelMarginRight':function(){
return _0xa3a7c3(),_0x2bba26;

},'reliableMarginLeft':function(){
return _0xa3a7c3(),_0x547b57;

}
})),!0x0;
var _0x59ecee=/^(none|table(?!-c[ea]).+)/,_0x4f0ba9=/^--/,_0x35498f={
'position':'absolute','visibility':'hidden','display':'block'
},_0x922a78={
'letterSpacing':'0','fontWeight':'400'
},_0x5f6f98=['Webkit','Moz','ms'],_0x1ad164=_0x178833['createElement']('div')['style'];
_0xbe7633['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x2728a8,_0x53a23c){
if(_0x53a23c){
var _0x44b7f2=_0x4f23da(_0x2728a8,'opacity');
return''===_0x44b7f2?'1':_0x44b7f2;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x17d471,_0x2ed7de,_0x561228,_0x1d12ef){
if(_0x17d471&&0x3!==_0x17d471['nodeType']&&0x8!==_0x17d471['nodeType']&&_0x17d471['style']){
var _0x4aa165,_0x494dd0,_0x4c5dc7,_0x396469=_0xbe7633['camelCase'](_0x2ed7de),_0x3f5876=_0x4f0ba9['test'](_0x2ed7de),_0x1e4417=_0x17d471['style'];
return _0x3f5876||(_0x2ed7de=_0x306d35(_0x396469)),_0x4c5dc7=_0xbe7633['cssHooks'][_0x2ed7de]||_0xbe7633['cssHooks'][_0x396469],void 0x0===_0x561228?_0x4c5dc7&&'get'in _0x4c5dc7&&void 0x0!==(_0x4aa165=_0x4c5dc7['get'](_0x17d471,!0x1,_0x1d12ef))?_0x4aa165:_0x1e4417[_0x2ed7de]:(_0x494dd0=typeof _0x561228,'string'===_0x494dd0&&(_0x4aa165=_0x355885['exec'](_0x561228))&&_0x4aa165[0x1]&&(_0x561228=_0x213565(_0x17d471,_0x2ed7de,_0x4aa165),_0x494dd0='number'),null!=_0x561228&&_0x561228===_0x561228&&('number'===_0x494dd0&&(_0x561228+=_0x4aa165&&_0x4aa165[0x3]||(_0xbe7633['cssNumber'][_0x396469]?'':'px')),_0x4e3c4d['clearCloneStyle']||''!==_0x561228||0x0!==_0x2ed7de['indexOf']('background')||(_0x1e4417[_0x2ed7de]='inherit'),_0x4c5dc7&&'set'in _0x4c5dc7&&void 0x0===(_0x561228=_0x4c5dc7['set'](_0x17d471,_0x561228,_0x1d12ef))||(_0x3f5876?_0x1e4417['setProperty'](_0x2ed7de,_0x561228):_0x1e4417[_0x2ed7de]=_0x561228)),void 0x0);

}
},'css':function(_0xc45698,_0x33a334,_0x4d0681,_0x19ef60){
var _0x5bc354,_0x583e42,_0x3a8cfd,_0x2dc062=_0xbe7633['camelCase'](_0x33a334);
return _0x4f0ba9['test'](_0x33a334)||(_0x33a334=_0x306d35(_0x2dc062)),_0x3a8cfd=_0xbe7633['cssHooks'][_0x33a334]||_0xbe7633['cssHooks'][_0x2dc062],_0x3a8cfd&&'get'in _0x3a8cfd&&(_0x5bc354=_0x3a8cfd['get'](_0xc45698,!0x0,_0x4d0681)),void 0x0===_0x5bc354&&(_0x5bc354=_0x4f23da(_0xc45698,_0x33a334,_0x19ef60)),'normal'===_0x5bc354&&_0x33a334 in _0x922a78&&(_0x5bc354=_0x922a78[_0x33a334]),''===_0x4d0681||_0x4d0681?(_0x583e42=parseFloat(_0x5bc354),!0x0===_0x4d0681||isFinite(_0x583e42)?_0x583e42||0x0:_0x5bc354):_0x5bc354;

}
}),_0xbe7633['each'](['height','width'],function(_0x1d2b21,_0x5aec35){
_0xbe7633['cssHooks'][_0x5aec35]={
'get':function(_0x1cedac,_0x383825,_0x57ca44){
if(_0x383825)return!_0x59ecee['test'](_0xbe7633['css'](_0x1cedac,'display'))||_0x1cedac['getClientRects']()['length']&&_0x1cedac['getBoundingClientRect']()['width']?_0x296b83(_0x1cedac,_0x5aec35,_0x57ca44):_0x4bd1f0(_0x1cedac,_0x35498f,function(){
return _0x296b83(_0x1cedac,_0x5aec35,_0x57ca44);

});

},'set':function(_0x4f9463,_0x4816fc,_0x435193){
var _0x3767ca,_0x39d8cc=_0x435193&&_0x4cc6cc(_0x4f9463);
return _0x435193=_0x435193&&_0x105ec4(_0x4f9463,_0x5aec35,_0x435193,'border-box'===_0xbe7633['css'](_0x4f9463,'boxSizing',!0x1,_0x39d8cc),_0x39d8cc),(_0x435193&&(_0x3767ca=_0x355885['exec'](_0x4816fc))&&'px'!==(_0x3767ca[0x3]||'px')&&(_0x4f9463['style'][_0x5aec35]=_0x4816fc,_0x4816fc=_0xbe7633['css'](_0x4f9463,_0x5aec35)),_0x580636(_0x4f9463,_0x4816fc,_0x435193));

}
};

}),_0xbe7633['cssHooks']['marginLeft']=_0x2a5f5f(_0x4e3c4d['reliableMarginLeft'],function(_0x3bd792,_0x435025){
if(_0x435025)return(parseFloat(_0x4f23da(_0x3bd792,'marginLeft'))||_0x3bd792['getBoundingClientRect']()['left']-_0x4bd1f0(_0x3bd792,{
'marginLeft':0x0
},function(){
return _0x3bd792['getBoundingClientRect']()['left'];

}))+'px';

}),_0xbe7633['each']({
'margin':'','padding':'','border':'Width'
},function(_0x25531b,_0x1fec7){
_0xbe7633['cssHooks'][_0x25531b+_0x1fec7]={
'expand':function(_0x1843bb){
var _0xeff3a2=0x0,_0x2b1cfa={

};
for(_0x1843bb='string'==typeof _0x1843bb?_0x1843bb['split']('\x20'):[_0x1843bb];
0x4>_0xeff3a2;
_0xeff3a2++)_0x2b1cfa[_0x25531b+_0x8b9d62[_0xeff3a2]+_0x1fec7]=_0x1843bb[_0xeff3a2]||_0x1843bb[_0xeff3a2-0x2]||_0x1843bb[0x0];
return _0x2b1cfa;

}
},_0x294ced['test'](_0x25531b)||(_0xbe7633['cssHooks'][_0x25531b+_0x1fec7]['set']=_0x580636);

}),_0xbe7633['fn']['extend']({
'css':function(_0x56b380,_0x11e2d1){
return _0x22cd08(this,function(_0x48f417,_0x24065d,_0x3cef9c){
var _0x48c951,_0x175177={

},_0x3dfbe9=0x0;
if(Array['isArray'](_0x24065d)){
_0x3cef9c=_0x4cc6cc(_0x48f417);
for(_0x48c951=_0x24065d['length'];
_0x3dfbe9<_0x48c951;
_0x3dfbe9++)_0x175177[_0x24065d[_0x3dfbe9]]=_0xbe7633['css'](_0x48f417,_0x24065d[_0x3dfbe9],!0x1,_0x3cef9c);
return _0x175177;

}return void 0x0!==_0x3cef9c?_0xbe7633['style'](_0x48f417,_0x24065d,_0x3cef9c):_0xbe7633['css'](_0x48f417,_0x24065d);

},_0x56b380,_0x11e2d1,0x1<arguments['length']);

}
}),_0xbe7633['Tween']=_0x23456d,_0x23456d['prototype']={
'constructor':_0x23456d,'init':function(_0x3630ef,_0x4d282b,_0x3f6362,_0x2f7425,_0x45e5c6,_0x2fd561){
this['elem']=_0x3630ef,this['prop']=_0x3f6362,this['easing']=_0x45e5c6||_0xbe7633['easing']['_default'],this['options']=_0x4d282b,this['start']=this['now']=this['cur'](),this['end']=_0x2f7425,this['unit']=_0x2fd561||(_0xbe7633['cssNumber'][_0x3f6362]?'':'px');

},'cur':function(){
var _0x573635=_0x23456d['propHooks'][this['prop']];
return _0x573635&&_0x573635['get']?_0x573635['get'](this):_0x23456d['propHooks']['_default']['get'](this);

},'run':function(_0x17d4b0){
var _0x9d56c4,_0x54a945=_0x23456d['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x9d56c4=_0xbe7633['easing'][this['easing']](_0x17d4b0,this['options']['duration']*_0x17d4b0,0x0,0x1,this['options']['duration']):this['pos']=_0x9d56c4=_0x17d4b0,this['now']=(this['end']-this['start'])*_0x9d56c4+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x54a945&&_0x54a945['set']?_0x54a945['set'](this):_0x23456d['propHooks']['_default']['set'](this),this;

}
},_0x23456d['prototype']['init']['prototype']=_0x23456d['prototype'],_0x23456d['propHooks']={
'_default':{
'get':function(_0x5049be){
var _0x495b6c;
return 0x1!==_0x5049be['elem']['nodeType']||null!=_0x5049be['elem'][_0x5049be['prop']]&&null==_0x5049be['elem']['style'][_0x5049be['prop']]?_0x5049be['elem'][_0x5049be['prop']]:(_0x495b6c=_0xbe7633['css'](_0x5049be['elem'],_0x5049be['prop'],''),_0x495b6c&&'auto'!==_0x495b6c?_0x495b6c:0x0);

},'set':function(_0x10a180){
_0xbe7633['fx']['step'][_0x10a180['prop']]?_0xbe7633['fx']['step'][_0x10a180['prop']](_0x10a180):0x1!==_0x10a180['elem']['nodeType']||null==_0x10a180['elem']['style'][_0xbe7633['cssProps'][_0x10a180['prop']]]&&!_0xbe7633['cssHooks'][_0x10a180['prop']]?_0x10a180['elem'][_0x10a180['prop']]=_0x10a180['now']:_0xbe7633['style'](_0x10a180['elem'],_0x10a180['prop'],_0x10a180['now']+_0x10a180['unit']);

}
}
},_0x23456d['propHooks']['scrollTop']=_0x23456d['propHooks']['scrollLeft']={
'set':function(_0x14081f){
_0x14081f['elem']['nodeType']&&_0x14081f['elem']['parentNode']&&(_0x14081f['elem'][_0x14081f['prop']]=_0x14081f['now']);

}
},_0xbe7633['easing']={
'linear':function(_0x566afb){
return _0x566afb;

},'swing':function(_0x4ea695){
return 0.5-Math['cos'](_0x4ea695*Math['PI'])/0x2;

},'_default':'swing'
},_0xbe7633['fx']=_0x23456d['prototype']['init'],_0xbe7633['fx']['step']={

};
var _0x4ccc12,_0x310e42,_0x5f32db=/^(?:toggle|show|hide)$/,_0x1bc458=/queueHooks$/;
_0xbe7633['Animation']=_0xbe7633['extend'](_0x2c8fda,{
'tweeners':{
'*':[function(_0x4f0530,_0x217701){
var _0xf5ae77=this['createTween'](_0x4f0530,_0x217701);
return _0x213565(_0xf5ae77['elem'],_0x4f0530,_0x355885['exec'](_0x217701),_0xf5ae77),_0xf5ae77;

}]
},'tweener':function(_0x4328b1,_0x4ed1ba){
_0xbe7633['isFunction'](_0x4328b1)?(_0x4ed1ba=_0x4328b1,_0x4328b1=['*']):_0x4328b1=_0x4328b1['match'](_0x2802d3);
for(var _0x8d852e,_0x12fb06=0x0,_0x3bfbe7=_0x4328b1['length'];
_0x12fb06<_0x3bfbe7;
_0x12fb06++)_0x8d852e=_0x4328b1[_0x12fb06],_0x2c8fda['tweeners'][_0x8d852e]=_0x2c8fda['tweeners'][_0x8d852e]||[],_0x2c8fda['tweeners'][_0x8d852e]['unshift'](_0x4ed1ba);

},'prefilters':[function(_0x3a56ce,_0x49af38,_0x124db0){
var _0x1440a6,_0x4cb81b,_0x44f321,_0x2d3484,_0x2353e4,_0x416130,_0x5f5233,_0xa40470,_0x4589ae='width'in _0x49af38||'height'in _0x49af38,_0x4a5dad=this,_0x488121={

},_0x52307b=_0x3a56ce['style'],_0x6b0125=_0x3a56ce['nodeType']&&_0x21af67(_0x3a56ce),_0x3ad140=_0x1cc3bb['get'](_0x3a56ce,'fxshow');
_0x124db0['queue']||(_0x2d3484=_0xbe7633['_queueHooks'](_0x3a56ce,'fx'),null==_0x2d3484['unqueued']&&(_0x2d3484['unqueued']=0x0,_0x2353e4=_0x2d3484['empty']['fire'],_0x2d3484['empty']['fire']=function(){
_0x2d3484['unqueued']||_0x2353e4();

}),_0x2d3484['unqueued']++,_0x4a5dad['always'](function(){
_0x4a5dad['always'](function(){
_0x2d3484['unqueued']--,_0xbe7633['queue'](_0x3a56ce,'fx')['length']||_0x2d3484['empty']['fire']();

});

}));
for(_0x1440a6 in _0x49af38)if(_0x4cb81b=_0x49af38[_0x1440a6],_0x5f32db['test'](_0x4cb81b)){
if(delete _0x49af38[_0x1440a6],_0x44f321=_0x44f321||'toggle'===_0x4cb81b,_0x4cb81b===(_0x6b0125?'hide':'show')){
if('show'!==_0x4cb81b||!_0x3ad140||void 0x0===_0x3ad140[_0x1440a6])continue;
_0x6b0125=!0x0;

}_0x488121[_0x1440a6]=_0x3ad140&&_0x3ad140[_0x1440a6]||_0xbe7633['style'](_0x3a56ce,_0x1440a6);

}if(_0x416130=!_0xbe7633['isEmptyObject'](_0x49af38),_0x416130||!_0xbe7633['isEmptyObject'](_0x488121)){
for(_0x1440a6 in(_0x4589ae&&0x1===_0x3a56ce['nodeType']&&(_0x124db0['overflow']=[_0x52307b['overflow'],_0x52307b['overflowX'],_0x52307b['overflowY']],_0x5f5233=_0x3ad140&&_0x3ad140['display'],null==_0x5f5233&&(_0x5f5233=_0x1cc3bb['get'](_0x3a56ce,'display')),_0xa40470=_0xbe7633['css'](_0x3a56ce,'display'),'none'===_0xa40470&&(_0x5f5233?_0xa40470=_0x5f5233:(_0x48355d([_0x3a56ce],!0x0),_0x5f5233=_0x3a56ce['style']['display']||_0x5f5233,_0xa40470=_0xbe7633['css'](_0x3a56ce,'display'),_0x48355d([_0x3a56ce]))),('inline'===_0xa40470||'inline-block'===_0xa40470&&null!=_0x5f5233)&&'none'===_0xbe7633['css'](_0x3a56ce,'float')&&(_0x416130||(_0x4a5dad['done'](function(){
_0x52307b['display']=_0x5f5233;

}),null==_0x5f5233&&(_0xa40470=_0x52307b['display'],_0x5f5233='none'===_0xa40470?'':_0xa40470)),_0x52307b['display']='inline-block')),_0x124db0['overflow']&&(_0x52307b['overflow']='hidden',_0x4a5dad['always'](function(){
_0x52307b['overflow']=_0x124db0['overflow'][0x0],_0x52307b['overflowX']=_0x124db0['overflow'][0x1],_0x52307b['overflowY']=_0x124db0['overflow'][0x2];

})),_0x416130=!0x1,_0x488121))_0x416130||(_0x3ad140?'hidden'in _0x3ad140&&(_0x6b0125=_0x3ad140['hidden']):_0x3ad140=_0x1cc3bb['access'](_0x3a56ce,'fxshow',{
'display':_0x5f5233
}),_0x44f321&&(_0x3ad140['hidden']=!_0x6b0125),_0x6b0125&&_0x48355d([_0x3a56ce],!0x0),_0x4a5dad['done'](function(){
_0x6b0125||_0x48355d([_0x3a56ce]),_0x1cc3bb['remove'](_0x3a56ce,'fxshow');
for(_0x1440a6 in _0x488121)_0xbe7633['style'](_0x3a56ce,_0x1440a6,_0x488121[_0x1440a6]);

})),_0x416130=_0x509ee9(_0x6b0125?_0x3ad140[_0x1440a6]:0x0,_0x1440a6,_0x4a5dad),_0x1440a6 in _0x3ad140||(_0x3ad140[_0x1440a6]=_0x416130['start'],_0x6b0125&&(_0x416130['end']=_0x416130['start'],_0x416130['start']=0x0));

}
}],'prefilter':function(_0xbb2d4,_0x5d94ba){
_0x5d94ba?_0x2c8fda['prefilters']['unshift'](_0xbb2d4):_0x2c8fda['prefilters']['push'](_0xbb2d4);

}
}),_0xbe7633['speed']=function(_0x191abb,_0x4e437a,_0x3d83bd){
var _0x151130=_0x191abb&&'object'==typeof _0x191abb?_0xbe7633['extend']({

},_0x191abb):{
'complete':_0x3d83bd||!_0x3d83bd&&_0x4e437a||_0xbe7633['isFunction'](_0x191abb)&&_0x191abb,'duration':_0x191abb,'easing':_0x3d83bd&&_0x4e437a||_0x4e437a&&!_0xbe7633['isFunction'](_0x4e437a)&&_0x4e437a
};
return _0xbe7633['fx']['off']?_0x151130['duration']=0x0:'number'!=typeof _0x151130['duration']&&(_0x151130['duration']in _0xbe7633['fx']['speeds']?_0x151130['duration']=_0xbe7633['fx']['speeds'][_0x151130['duration']]:_0x151130['duration']=_0xbe7633['fx']['speeds']['_default']),null!=_0x151130['queue']&&!0x0!==_0x151130['queue']||(_0x151130['queue']='fx'),_0x151130['old']=_0x151130['complete'],_0x151130['complete']=function(){
_0xbe7633['isFunction'](_0x151130['old'])&&_0x151130['old']['call'](this),_0x151130['queue']&&_0xbe7633['dequeue'](this,_0x151130['queue']);

},_0x151130;

},_0xbe7633['fn']['extend']({
'fadeTo':function(_0xa66f5,_0x52e9d0,_0x2ef211,_0x3a895c){
return this['filter'](_0x21af67)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x52e9d0
},_0xa66f5,_0x2ef211,_0x3a895c);

},'animate':function(_0xc1e58c,_0x4235d3,_0x2ae9cf,_0x3ce423){
var _0x57870d=_0xbe7633['isEmptyObject'](_0xc1e58c),_0x439bfa=_0xbe7633['speed'](_0x4235d3,_0x2ae9cf,_0x3ce423);
return _0x4235d3=function(){
var _0xb7176f=_0x2c8fda(this,_0xbe7633['extend']({

},_0xc1e58c),_0x439bfa);
(_0x57870d||_0x1cc3bb['get'](this,'finish'))&&_0xb7176f['stop'](!0x0);

},(_0x4235d3['finish']=_0x4235d3,_0x57870d||!0x1===_0x439bfa['queue']?this['each'](_0x4235d3):this['queue'](_0x439bfa['queue'],_0x4235d3));

},'stop':function(_0x4c5c3d,_0x568503,_0x38c105){
var _0x3b9f4b=function(_0x2ab707){
var _0x468cd1=_0x2ab707['stop'];
delete _0x2ab707['stop'],_0x468cd1(_0x38c105);

};
return'string'!=typeof _0x4c5c3d&&(_0x38c105=_0x568503,_0x568503=_0x4c5c3d,_0x4c5c3d=void 0x0),_0x568503&&!0x1!==_0x4c5c3d&&this['queue'](_0x4c5c3d||'fx',[]),this['each'](function(){
var _0x3a5d1c=!0x0,_0x351524=null!=_0x4c5c3d&&_0x4c5c3d+'queueHooks',_0x22ebdf=_0xbe7633['timers'],_0x55c411=_0x1cc3bb['get'](this);
if(_0x351524)_0x55c411[_0x351524]&&_0x55c411[_0x351524]['stop']&&_0x3b9f4b(_0x55c411[_0x351524]);
else{
for(_0x351524 in _0x55c411)_0x55c411[_0x351524]&&_0x55c411[_0x351524]['stop']&&_0x1bc458['test'](_0x351524)&&_0x3b9f4b(_0x55c411[_0x351524]);

}for(_0x351524=_0x22ebdf['length'];
_0x351524--;
)_0x22ebdf[_0x351524]['elem']!==this||null!=_0x4c5c3d&&_0x22ebdf[_0x351524]['queue']!==_0x4c5c3d||(_0x22ebdf[_0x351524]['anim']['stop'](_0x38c105),_0x3a5d1c=!0x1,_0x22ebdf['splice'](_0x351524,0x1));
!_0x3a5d1c&&_0x38c105||_0xbe7633['dequeue'](this,_0x4c5c3d);

});

},'finish':function(_0xc45a42){
return!0x1!==_0xc45a42&&(_0xc45a42=_0xc45a42||'fx'),this['each'](function(){
var _0x1e5d4b,_0x38d440=_0x1cc3bb['get'](this),_0x1bae63=_0x38d440[_0xc45a42+'queue'];
_0x1e5d4b=_0x38d440[_0xc45a42+'queueHooks'];
var _0x5e4b62=_0xbe7633['timers'],_0x8dd2a1=_0x1bae63?_0x1bae63['length']:0x0;
_0x38d440['finish']=!0x0,_0xbe7633['queue'](this,_0xc45a42,[]),_0x1e5d4b&&_0x1e5d4b['stop']&&_0x1e5d4b['stop']['call'](this,!0x0);
for(_0x1e5d4b=_0x5e4b62['length'];
_0x1e5d4b--;
)_0x5e4b62[_0x1e5d4b]['elem']===this&&_0x5e4b62[_0x1e5d4b]['queue']===_0xc45a42&&(_0x5e4b62[_0x1e5d4b]['anim']['stop'](!0x0),_0x5e4b62['splice'](_0x1e5d4b,0x1));
for(_0x1e5d4b=0x0;
_0x1e5d4b<_0x8dd2a1;
_0x1e5d4b++)_0x1bae63[_0x1e5d4b]&&_0x1bae63[_0x1e5d4b]['finish']&&_0x1bae63[_0x1e5d4b]['finish']['call'](this);
delete _0x38d440['finish'];

});

}
}),_0xbe7633['each'](['toggle','show','hide'],function(_0x212427,_0x1d2f46){
var _0x2478cd=_0xbe7633['fn'][_0x1d2f46];
_0xbe7633['fn'][_0x1d2f46]=function(_0x1af87c,_0x668664,_0x1266ee){
return null==_0x1af87c||'boolean'==typeof _0x1af87c?_0x2478cd['apply'](this,arguments):this['animate'](_0x1c9f1d(_0x1d2f46,!0x0),_0x1af87c,_0x668664,_0x1266ee);

};

}),_0xbe7633['each']({
'slideDown':_0x1c9f1d('show'),'slideUp':_0x1c9f1d('hide'),'slideToggle':_0x1c9f1d('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x3e3708,_0x4313d4){
_0xbe7633['fn'][_0x3e3708]=function(_0x2d8f72,_0x26878d,_0x5f4def){
return this['animate'](_0x4313d4,_0x2d8f72,_0x26878d,_0x5f4def);

};

}),_0xbe7633['timers']=[],_0xbe7633['fx']['tick']=function(){
var _0xa48030,_0x173a27=0x0,_0x561b7d=_0xbe7633['timers'];
for(_0x4ccc12=_0xbe7633['now']();
_0x173a27<_0x561b7d['length'];
_0x173a27++)_0xa48030=_0x561b7d[_0x173a27],_0xa48030()||_0x561b7d[_0x173a27]!==_0xa48030||_0x561b7d['splice'](_0x173a27--,0x1);
_0x561b7d['length']||_0xbe7633['fx']['stop'](),_0x4ccc12=void 0x0;

},_0xbe7633['fx']['timer']=function(_0x25c44d){
_0xbe7633['timers']['push'](_0x25c44d),_0xbe7633['fx']['start']();

},_0xbe7633['fx']['interval']=0xd,_0xbe7633['fx']['start']=function(){
_0x310e42||(_0x310e42=!0x0,_0x142ffc());

},_0xbe7633['fx']['stop']=function(){
_0x310e42=null;

},_0xbe7633['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0xbe7633['fn']['delay']=function(_0x3bf788,_0x2c91bb){
return _0x3bf788=_0xbe7633['fx']?_0xbe7633['fx']['speeds'][_0x3bf788]||_0x3bf788:_0x3bf788,_0x2c91bb=_0x2c91bb||'fx',this['queue'](_0x2c91bb,function(_0x2d8571,_0xefcd38){
var _0x5751a8=_0x453a09['setTimeout'](_0x2d8571,_0x3bf788);
_0xefcd38['stop']=function(){
_0x453a09['clearTimeout'](_0x5751a8);

};

});

};
var _0x447296=_0x178833['createElement']('input'),_0x5d5743=_0x178833['createElement']('select')['appendChild'](_0x178833['createElement']('option'));
_0x447296['type']='checkbox',_0x4e3c4d['checkOn']=''!==_0x447296['value'],_0x4e3c4d['optSelected']=_0x5d5743['selected'],_0x447296=_0x178833['createElement']('input'),_0x447296['value']='t',_0x447296['type']='radio',_0x4e3c4d['radioValue']='t'===_0x447296['value'];
var _0x56afa9,_0x3b2694=_0xbe7633['expr']['attrHandle'];
_0xbe7633['fn']['extend']({
'attr':function(_0x157923,_0x4522c4){
return _0x22cd08(this,_0xbe7633['attr'],_0x157923,_0x4522c4,0x1<arguments['length']);

},'removeAttr':function(_0x3ae5f0){
return this['each'](function(){
_0xbe7633['removeAttr'](this,_0x3ae5f0);

});

}
}),_0xbe7633['extend']({
'attr':function(_0x3b03d9,_0x2b4f06,_0x4c1428){
var _0x34d86d,_0x92b0e2,_0x42df23=_0x3b03d9['nodeType'];
if(0x3!==_0x42df23&&0x8!==_0x42df23&&0x2!==_0x42df23)return'undefined'==typeof _0x3b03d9['getAttribute']?_0xbe7633['prop'](_0x3b03d9,_0x2b4f06,_0x4c1428):(0x1===_0x42df23&&_0xbe7633['isXMLDoc'](_0x3b03d9)||(_0x92b0e2=_0xbe7633['attrHooks'][_0x2b4f06['toLowerCase']()]||(_0xbe7633['expr']['match']['bool']['test'](_0x2b4f06)?_0x56afa9:void 0x0)),void 0x0!==_0x4c1428?null===_0x4c1428?void _0xbe7633['removeAttr'](_0x3b03d9,_0x2b4f06):_0x92b0e2&&'set'in _0x92b0e2&&void 0x0!==(_0x34d86d=_0x92b0e2['set'](_0x3b03d9,_0x4c1428,_0x2b4f06))?_0x34d86d:(_0x3b03d9['setAttribute'](_0x2b4f06,_0x4c1428+''),_0x4c1428):_0x92b0e2&&'get'in _0x92b0e2&&null!==(_0x34d86d=_0x92b0e2['get'](_0x3b03d9,_0x2b4f06))?_0x34d86d:(_0x34d86d=_0xbe7633['find']['attr'](_0x3b03d9,_0x2b4f06),null==_0x34d86d?void 0x0:_0x34d86d));

},'attrHooks':{
'type':{
'set':function(_0x287ff0,_0x201019){
if(!_0x4e3c4d['radioValue']&&'radio'===_0x201019&&_0x262ae6(_0x287ff0,'input')){
var _0x323369=_0x287ff0['value'];
return _0x287ff0['setAttribute']('type',_0x201019),_0x323369&&(_0x287ff0['value']=_0x323369),_0x201019;

}
}
}
},'removeAttr':function(_0x1dc51d,_0xf16455){
var _0x13104c,_0x59aaae=0x0,_0x32f724=_0xf16455&&_0xf16455['match'](_0x2802d3);
if(_0x32f724&&0x1===_0x1dc51d['nodeType']){
for(;
_0x13104c=_0x32f724[_0x59aaae++];
)_0x1dc51d['removeAttribute'](_0x13104c);

}
}
}),_0x56afa9={
'set':function(_0x46edf3,_0xb3cb16,_0xeb144f){
return!0x1===_0xb3cb16?_0xbe7633['removeAttr'](_0x46edf3,_0xeb144f):_0x46edf3['setAttribute'](_0xeb144f,_0xeb144f),_0xeb144f;

}
},_0xbe7633['each'](_0xbe7633['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x1b31f2,_0x4ccb88){
var _0x26880e=_0x3b2694[_0x4ccb88]||_0xbe7633['find']['attr'];
_0x3b2694[_0x4ccb88]=function(_0x14bbe1,_0x2689f8,_0x26d50c){
var _0x17d024,_0x4662eb,_0xabdd98=_0x2689f8['toLowerCase']();
return _0x26d50c||(_0x4662eb=_0x3b2694[_0xabdd98],_0x3b2694[_0xabdd98]=_0x17d024,_0x17d024=null!=_0x26880e(_0x14bbe1,_0x2689f8,_0x26d50c)?_0xabdd98:null,_0x3b2694[_0xabdd98]=_0x4662eb),_0x17d024;

};

});
var _0x210a0c=/^(?:input|select|textarea|button)$/i,_0x15b681=/^(?:a|area)$/i;
_0xbe7633['fn']['extend']({
'prop':function(_0x1519a3,_0x184afa){
return _0x22cd08(this,_0xbe7633['prop'],_0x1519a3,_0x184afa,0x1<arguments['length']);

},'removeProp':function(_0x3add4e){
return this['each'](function(){
delete this[_0xbe7633['propFix'][_0x3add4e]||_0x3add4e];

});

}
}),_0xbe7633['extend']({
'prop':function(_0x4c9572,_0x56a42c,_0x2ee282){
var _0x2f6536,_0x3ab390,_0x4b72d0=_0x4c9572['nodeType'];
if(0x3!==_0x4b72d0&&0x8!==_0x4b72d0&&0x2!==_0x4b72d0)return 0x1===_0x4b72d0&&_0xbe7633['isXMLDoc'](_0x4c9572)||(_0x56a42c=_0xbe7633['propFix'][_0x56a42c]||_0x56a42c,_0x3ab390=_0xbe7633['propHooks'][_0x56a42c]),void 0x0!==_0x2ee282?_0x3ab390&&'set'in _0x3ab390&&void 0x0!==(_0x2f6536=_0x3ab390['set'](_0x4c9572,_0x2ee282,_0x56a42c))?_0x2f6536:_0x4c9572[_0x56a42c]=_0x2ee282:_0x3ab390&&'get'in _0x3ab390&&null!==(_0x2f6536=_0x3ab390['get'](_0x4c9572,_0x56a42c))?_0x2f6536:_0x4c9572[_0x56a42c];

},'propHooks':{
'tabIndex':{
'get':function(_0x1ed15e){
var _0x5ce339=_0xbe7633['find']['attr'](_0x1ed15e,'tabindex');
return _0x5ce339?parseInt(_0x5ce339,0xa):_0x210a0c['test'](_0x1ed15e['nodeName'])||_0x15b681['test'](_0x1ed15e['nodeName'])&&_0x1ed15e['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x4e3c4d['optSelected']||(_0xbe7633['propHooks']['selected']={
'get':function(_0xac5b91){
return _0xac5b91=_0xac5b91['parentNode'],(_0xac5b91&&_0xac5b91['parentNode']&&_0xac5b91['parentNode']['selectedIndex'],null);

},'set':function(_0x42fc85){
_0x42fc85=_0x42fc85['parentNode'],_0x42fc85&&(_0x42fc85['selectedIndex'],_0x42fc85['parentNode']&&_0x42fc85['parentNode']['selectedIndex']);

}
}),_0xbe7633['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0xbe7633['propFix'][this['toLowerCase']()]=this;

}),_0xbe7633['fn']['extend']({
'addClass':function(_0x45900a){
var _0x426da5,_0x3c6d1c,_0x17a707,_0x5e9fdc,_0x193427,_0xeb25cb,_0x313d28=0x0;
if(_0xbe7633['isFunction'](_0x45900a))return this['each'](function(_0x4b1db4){
_0xbe7633(this)['addClass'](_0x45900a['call'](this,_0x4b1db4,_0x14c87f(this)));

});
if('string'==typeof _0x45900a&&_0x45900a){
for(_0x426da5=_0x45900a['match'](_0x2802d3)||[];
_0x3c6d1c=this[_0x313d28++];
)if(_0x5e9fdc=_0x14c87f(_0x3c6d1c),_0x17a707=0x1===_0x3c6d1c['nodeType']&&'\x20'+_0x2acf21(_0x5e9fdc)+'\x20'){
for(_0xeb25cb=0x0;
_0x193427=_0x426da5[_0xeb25cb++];
)0x0>_0x17a707['indexOf']('\x20'+_0x193427+'\x20')&&(_0x17a707+=_0x193427+'\x20');
_0x17a707=_0x2acf21(_0x17a707),_0x5e9fdc!==_0x17a707&&_0x3c6d1c['setAttribute']('class',_0x17a707);

}
}return this;

},'removeClass':function(_0x2cc618){
var _0x240166,_0x5f1ab0,_0x139df4,_0x46c99b,_0x386add,_0x35f324,_0x3ad661=0x0;
if(_0xbe7633['isFunction'](_0x2cc618))return this['each'](function(_0x4c0c5f){
_0xbe7633(this)['removeClass'](_0x2cc618['call'](this,_0x4c0c5f,_0x14c87f(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x2cc618&&_0x2cc618){
for(_0x240166=_0x2cc618['match'](_0x2802d3)||[];
_0x5f1ab0=this[_0x3ad661++];
)if(_0x46c99b=_0x14c87f(_0x5f1ab0),_0x139df4=0x1===_0x5f1ab0['nodeType']&&'\x20'+_0x2acf21(_0x46c99b)+'\x20'){
for(_0x35f324=0x0;
_0x386add=_0x240166[_0x35f324++];
)for(;
-0x1<_0x139df4['indexOf']('\x20'+_0x386add+'\x20');
)_0x139df4=_0x139df4['replace']('\x20'+_0x386add+'\x20','\x20');
_0x139df4=_0x2acf21(_0x139df4),_0x46c99b!==_0x139df4&&_0x5f1ab0['setAttribute']('class',_0x139df4);

}
}return this;

},'toggleClass':function(_0x24e00c,_0x6cbf0c){
var _0x81209=typeof _0x24e00c;
return'boolean'==typeof _0x6cbf0c&&'string'===_0x81209?_0x6cbf0c?this['addClass'](_0x24e00c):this['removeClass'](_0x24e00c):_0xbe7633['isFunction'](_0x24e00c)?this['each'](function(_0x1926a3){
_0xbe7633(this)['toggleClass'](_0x24e00c['call'](this,_0x1926a3,_0x14c87f(this),_0x6cbf0c),_0x6cbf0c);

}):this['each'](function(){
var _0x313b08,_0x2e7f93,_0x54a2dd,_0x52ab14;
if('string'===_0x81209){
_0x2e7f93=0x0,_0x54a2dd=_0xbe7633(this);
for(_0x52ab14=_0x24e00c['match'](_0x2802d3)||[];
_0x313b08=_0x52ab14[_0x2e7f93++];
)_0x54a2dd['hasClass'](_0x313b08)?_0x54a2dd['removeClass'](_0x313b08):_0x54a2dd['addClass'](_0x313b08);

}else void 0x0!==_0x24e00c&&'boolean'!==_0x81209||(_0x313b08=_0x14c87f(this),_0x313b08&&_0x1cc3bb['set'](this,'__className__',_0x313b08),this['setAttribute']&&this['setAttribute']('class',_0x313b08||!0x1===_0x24e00c?'':_0x1cc3bb['get'](this,'__className__')||''));

});

},'hasClass':function(_0xdc0707){
var _0x43c069,_0x104ddb=0x0;
for(_0xdc0707='\x20'+_0xdc0707+'\x20';
_0x43c069=this[_0x104ddb++];
)if(0x1===_0x43c069['nodeType']&&-0x1<('\x20'+_0x2acf21(_0x14c87f(_0x43c069))+'\x20')['indexOf'](_0xdc0707))return!0x0;
return!0x1;

}
});
var _0xd8210=/\r/g;
_0xbe7633['fn']['extend']({
'val':function(_0x3d89bb){
var _0x1b42ef,_0x55c459,_0xad51e1,_0x5ca0b6=this[0x0];
if(arguments['length'])return _0xad51e1=_0xbe7633['isFunction'](_0x3d89bb),this['each'](function(_0x155411){
var _0x59863c;
0x1===this['nodeType']&&(_0x59863c=_0xad51e1?_0x3d89bb['call'](this,_0x155411,_0xbe7633(this)['val']()):_0x3d89bb,null==_0x59863c?_0x59863c='':'number'==typeof _0x59863c?_0x59863c+='':Array['isArray'](_0x59863c)&&(_0x59863c=_0xbe7633['map'](_0x59863c,function(_0x534cd6){
return null==_0x534cd6?'':_0x534cd6+'';

})),_0x1b42ef=_0xbe7633['valHooks'][this['type']]||_0xbe7633['valHooks'][this['nodeName']['toLowerCase']()],_0x1b42ef&&'set'in _0x1b42ef&&void 0x0!==_0x1b42ef['set'](this,_0x59863c,'value')||(this['value']=_0x59863c));

});
if(_0x5ca0b6)return _0x1b42ef=_0xbe7633['valHooks'][_0x5ca0b6['type']]||_0xbe7633['valHooks'][_0x5ca0b6['nodeName']['toLowerCase']()],_0x1b42ef&&'get'in _0x1b42ef&&void 0x0!==(_0x55c459=_0x1b42ef['get'](_0x5ca0b6,'value'))?_0x55c459:(_0x55c459=_0x5ca0b6['value'],'string'==typeof _0x55c459?_0x55c459['replace'](_0xd8210,''):null==_0x55c459?'':_0x55c459);

}
}),_0xbe7633['extend']({
'valHooks':{
'option':{
'get':function(_0x12a57f){
var _0x1e0ee8=_0xbe7633['find']['attr'](_0x12a57f,'value');
return null!=_0x1e0ee8?_0x1e0ee8:_0x2acf21(_0xbe7633['text'](_0x12a57f));

}
},'select':{
'get':function(_0x17039d){
var _0x2cfa0b,_0x25ec2e,_0x3fdf70=_0x17039d['options'],_0xfea5fe=_0x17039d['selectedIndex'],_0x5a96e4='select-one'===_0x17039d['type'],_0x2b96c0=_0x5a96e4?null:[],_0x4086c2=_0x5a96e4?_0xfea5fe+0x1:_0x3fdf70['length'];
for(_0x25ec2e=0x0>_0xfea5fe?_0x4086c2:_0x5a96e4?_0xfea5fe:0x0;
_0x25ec2e<_0x4086c2;
_0x25ec2e++)if(_0x2cfa0b=_0x3fdf70[_0x25ec2e],(_0x2cfa0b['selected']||_0x25ec2e===_0xfea5fe)&&!_0x2cfa0b['disabled']&&(!_0x2cfa0b['parentNode']['disabled']||!_0x262ae6(_0x2cfa0b['parentNode'],'optgroup'))){
if(_0x17039d=_0xbe7633(_0x2cfa0b)['val'](),_0x5a96e4)return _0x17039d;
_0x2b96c0['push'](_0x17039d);

}return _0x2b96c0;

},'set':function(_0x115698,_0x18ffb8){
for(var _0x376b2e,_0x5485b7,_0x44b7c8=_0x115698['options'],_0x553bc0=_0xbe7633['makeArray'](_0x18ffb8),_0x2d9430=_0x44b7c8['length'];
_0x2d9430--;
)_0x5485b7=_0x44b7c8[_0x2d9430],(_0x5485b7['selected']=-0x1<_0xbe7633['inArray'](_0xbe7633['valHooks']['option']['get'](_0x5485b7),_0x553bc0))&&(_0x376b2e=!0x0);
return _0x376b2e||(_0x115698['selectedIndex']=-0x1),_0x553bc0;

}
}
}
}),_0xbe7633['each'](['radio','checkbox'],function(){
_0xbe7633['valHooks'][this]={
'set':function(_0x1f32e0,_0x30c2e4){
if(Array['isArray'](_0x30c2e4))return _0x1f32e0['checked']=-0x1<_0xbe7633['inArray'](_0xbe7633(_0x1f32e0)['val'](),_0x30c2e4);

}
},_0x4e3c4d['checkOn']||(_0xbe7633['valHooks'][this]['get']=function(_0x5d1abd){
return null===_0x5d1abd['getAttribute']('value')?'on':_0x5d1abd['value'];

});

});
var _0x1abe4f=/^(?:focusinfocus|focusoutblur)$/;
_0xbe7633['extend'](_0xbe7633['event'],{
'trigger':function(_0x48a9f5,_0x58a81a,_0x52586e,_0x59424c){
var _0x37d4bb,_0x43d16f,_0x16f35b,_0x11adcd,_0x3237e0,_0x42a4cc,_0x441987,_0x7d758a=[_0x52586e||_0x178833],_0x381dab=_0x422921['call'](_0x48a9f5,'type')?_0x48a9f5['type']:_0x48a9f5;
_0x37d4bb=_0x422921['call'](_0x48a9f5,'namespace')?_0x48a9f5['namespace']['split']('.'):[];
if(_0x43d16f=_0x16f35b=_0x52586e=_0x52586e||_0x178833,0x3!==_0x52586e['nodeType']&&0x8!==_0x52586e['nodeType']&&!_0x1abe4f['test'](_0x381dab+_0xbe7633['event']['triggered'])&&(-0x1<_0x381dab['indexOf']('.')&&(_0x37d4bb=_0x381dab['split']('.'),_0x381dab=_0x37d4bb['shift'](),_0x37d4bb['sort']()),_0x3237e0=0x0>_0x381dab['indexOf'](':')&&'on'+_0x381dab,_0x48a9f5=_0x48a9f5[_0xbe7633['expando']]?_0x48a9f5:new _0xbe7633['Event'](_0x381dab,'object'==typeof _0x48a9f5&&_0x48a9f5),_0x48a9f5['isTrigger']=_0x59424c?0x2:0x3,_0x48a9f5['namespace']=_0x37d4bb['join']('.'),_0x48a9f5['rnamespace']=_0x48a9f5['namespace']?RegExp('(^|\x5c.)'+_0x37d4bb['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x48a9f5['result']=void 0x0,_0x48a9f5['target']||(_0x48a9f5['target']=_0x52586e),_0x58a81a=null==_0x58a81a?[_0x48a9f5]:_0xbe7633['makeArray'](_0x58a81a,[_0x48a9f5]),_0x441987=_0xbe7633['event']['special'][_0x381dab]||{

},_0x59424c||!_0x441987['trigger']||!0x1!==_0x441987['trigger']['apply'](_0x52586e,_0x58a81a))){
if(!_0x59424c&&!_0x441987['noBubble']&&!_0xbe7633['isWindow'](_0x52586e)){
_0x11adcd=_0x441987['delegateType']||_0x381dab;
for(_0x1abe4f['test'](_0x11adcd+_0x381dab)||(_0x43d16f=_0x43d16f['parentNode']);
_0x43d16f;
_0x43d16f=_0x43d16f['parentNode'])_0x7d758a['push'](_0x43d16f),_0x16f35b=_0x43d16f;
_0x16f35b===(_0x52586e['ownerDocument']||_0x178833)&&_0x7d758a['push'](_0x16f35b['defaultView']||_0x16f35b['parentWindow']||_0x453a09);

}for(_0x37d4bb=0x0;
(_0x43d16f=_0x7d758a[_0x37d4bb++])&&!_0x48a9f5['isPropagationStopped']();
)_0x48a9f5['type']=0x1<_0x37d4bb?_0x11adcd:_0x441987['bindType']||_0x381dab,(_0x42a4cc=(_0x1cc3bb['get'](_0x43d16f,'events')||{

})[_0x48a9f5['type']]&&_0x1cc3bb['get'](_0x43d16f,'handle'))&&_0x42a4cc['apply'](_0x43d16f,_0x58a81a),(_0x42a4cc=_0x3237e0&&_0x43d16f[_0x3237e0])&&_0x42a4cc['apply']&&_0x2e1765(_0x43d16f)&&(_0x48a9f5['result']=_0x42a4cc['apply'](_0x43d16f,_0x58a81a),!0x1===_0x48a9f5['result']&&_0x48a9f5['preventDefault']());
return _0x48a9f5['type']=_0x381dab,_0x59424c||_0x48a9f5['isDefaultPrevented']()||_0x441987['_default']&&!0x1!==_0x441987['_default']['apply'](_0x7d758a['pop'](),_0x58a81a)||!_0x2e1765(_0x52586e)||_0x3237e0&&_0xbe7633['isFunction'](_0x52586e[_0x381dab])&&!_0xbe7633['isWindow'](_0x52586e)&&(_0x16f35b=_0x52586e[_0x3237e0],_0x16f35b&&(_0x52586e[_0x3237e0]=null),_0xbe7633['event']['triggered']=_0x381dab,_0x52586e[_0x381dab](),_0xbe7633['event']['triggered']=void 0x0,_0x16f35b&&(_0x52586e[_0x3237e0]=_0x16f35b)),_0x48a9f5['result'];

}
},'simulate':function(_0x2555f3,_0x220f71,_0x2dbca7){
_0x2555f3=_0xbe7633['extend'](new _0xbe7633['Event'](),_0x2dbca7,{
'type':_0x2555f3,'isSimulated':!0x0
}),_0xbe7633['event']['trigger'](_0x2555f3,null,_0x220f71);

}
}),_0xbe7633['fn']['extend']({
'trigger':function(_0x616abc,_0x5d1cdc){
return this['each'](function(){
_0xbe7633['event']['trigger'](_0x616abc,_0x5d1cdc,this);

});

},'triggerHandler':function(_0x53b416,_0x540b21){
var _0x3ff2e0=this[0x0];
if(_0x3ff2e0)return _0xbe7633['event']['trigger'](_0x53b416,_0x540b21,_0x3ff2e0,!0x0);

}
}),_0xbe7633['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x5be8ff,_0x24d98c){
_0xbe7633['fn'][_0x24d98c]=function(_0x12c039,_0x316012){
return 0x0<arguments['length']?this['on'](_0x24d98c,null,_0x12c039,_0x316012):this['trigger'](_0x24d98c);

};

}),_0xbe7633['fn']['extend']({
'hover':function(_0x12600c,_0x16d352){
return this['mouseenter'](_0x12600c)['mouseleave'](_0x16d352||_0x12600c);

}
}),_0x4e3c4d['focusin']='onfocusin'in _0x453a09,_0x4e3c4d['focusin']||_0xbe7633['each']({
'focus':'focusin','blur':'focusout'
},function(_0x128d4e,_0x41a5a6){
var _0x7f1485=function(_0x23898b){
_0xbe7633['event']['simulate'](_0x41a5a6,_0x23898b['target'],_0xbe7633['event']['fix'](_0x23898b));

};
_0xbe7633['event']['special'][_0x41a5a6]={
'setup':function(){
var _0x44ce45=this['ownerDocument']||this,_0x4bbe9f=_0x1cc3bb['access'](_0x44ce45,_0x41a5a6);
_0x4bbe9f||_0x44ce45['addEventListener'](_0x128d4e,_0x7f1485,!0x0),_0x1cc3bb['access'](_0x44ce45,_0x41a5a6,(_0x4bbe9f||0x0)+0x1);

},'teardown':function(){
var _0xff488b=this['ownerDocument']||this,_0x18d23e=_0x1cc3bb['access'](_0xff488b,_0x41a5a6)-0x1;
_0x18d23e?_0x1cc3bb['access'](_0xff488b,_0x41a5a6,_0x18d23e):(_0xff488b['removeEventListener'](_0x128d4e,_0x7f1485,!0x0),_0x1cc3bb['remove'](_0xff488b,_0x41a5a6));

}
};

});
var _0x4175c=_0x453a09['location'],_0x30d552=_0xbe7633['now'](),_0x5c72c4=/\?/;
_0xbe7633['parseXML']=function(_0x310c23){
var _0x5eacd8;
if(!_0x310c23||'string'!=typeof _0x310c23)return null;
try{
_0x5eacd8=new _0x453a09['DOMParser']()['parseFromString'](_0x310c23,'text/xml');

}catch(_0x5a9fae){
_0x5eacd8=void 0x0;

}return _0x5eacd8&&!_0x5eacd8['getElementsByTagName']('parsererror')['length']||_0xbe7633['error']('Invalid\x20XML:\x20'+_0x310c23),_0x5eacd8;

};
var _0x468088=/\[\]$/,_0x133bb9=/\r?\n/g,_0x5e0b1b=/^(?:submit|button|image|reset|file)$/i,_0x1dc240=/^(?:input|select|textarea|keygen)/i;
_0xbe7633['param']=function(_0x585129,_0x40d3d4){
var _0x4aedd4,_0x3ccbdb=[],_0xe87a86=function(_0x50ebec,_0x534778){
var _0x10bf35=_0xbe7633['isFunction'](_0x534778)?_0x534778():_0x534778;
_0x3ccbdb[_0x3ccbdb['length']]=encodeURIComponent(_0x50ebec)+'='+encodeURIComponent(null==_0x10bf35?'':_0x10bf35);

};
if(Array['isArray'](_0x585129)||_0x585129['jquery']&&!_0xbe7633['isPlainObject'](_0x585129))_0xbe7633['each'](_0x585129,function(){
_0xe87a86(this['name'],this['value']);

});
else{
for(_0x4aedd4 in _0x585129)_0x503faa(_0x4aedd4,_0x585129[_0x4aedd4],_0x40d3d4,_0xe87a86);

}return _0x3ccbdb['join']('&');

},_0xbe7633['fn']['extend']({
'serialize':function(){
return _0xbe7633['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x56cee5=_0xbe7633['prop'](this,'elements');
return _0x56cee5?_0xbe7633['makeArray'](_0x56cee5):this;

})['filter'](function(){
var _0x2532fd=this['type'];
return this['name']&&!_0xbe7633(this)['is'](':disabled')&&_0x1dc240['test'](this['nodeName'])&&!_0x5e0b1b['test'](_0x2532fd)&&(this['checked']||!_0xd526f7['test'](_0x2532fd));

})['map'](function(_0x192cb0,_0x4a7462){
var _0x4e27e6=_0xbe7633(this)['val']();
return null==_0x4e27e6?null:Array['isArray'](_0x4e27e6)?_0xbe7633['map'](_0x4e27e6,function(_0x219025){
return{
'name':_0x4a7462['name'],'value':_0x219025['replace'](_0x133bb9,'\x0d\x0a')
};

}):{
'name':_0x4a7462['name'],'value':_0x4e27e6['replace'](_0x133bb9,'\x0d\x0a')
};

})['get']();

}
});
var _0x5e091c=/%20/g,_0x27e6ab=/#.*$/,_0x254fe0=/([?&])_=[^&]*/,_0x5ea92d=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x24f8fa=/^(?:GET|HEAD)$/,_0x55b142=/^\/\//,_0x27fbb4={

},_0x5df429={

},_0x105d6e='*/'['concat']('*'),_0x1a3f4e=_0x178833['createElement']('a');
_0x1a3f4e['href']=_0x4175c['href'],_0xbe7633['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x4175c['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x4175c['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x105d6e,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0xbe7633['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x53e1cf,_0x3e9882){
return _0x3e9882?_0x1ab870(_0x1ab870(_0x53e1cf,_0xbe7633['ajaxSettings']),_0x3e9882):_0x1ab870(_0xbe7633['ajaxSettings'],_0x53e1cf);

},'ajaxPrefilter':_0x38ad92(_0x27fbb4),'ajaxTransport':_0x38ad92(_0x5df429),'ajax':function(_0x33071c,_0x560117){
function _0x2dee20(_0x2c7174,_0xf9f705,_0x313305,_0x4d05f4){
var _0x4fa55d,_0x2df9e0,_0x2b0213,_0x381214,_0x23d2df=_0xf9f705;
if(!_0x3e46e4){
_0x3e46e4=!0x0,_0x451783&&_0x453a09['clearTimeout'](_0x451783),_0x275810=void 0x0,_0x54d5d2=_0x4d05f4||'',_0x2716aa['readyState']=0x0<_0x2c7174?0x4:0x0,_0x4d05f4=0xc8<=_0x2c7174&&0x12c>_0x2c7174||0x130===_0x2c7174;
if(_0x313305){
_0x2b0213=_0x940ca9;
for(var _0x394f9b=_0x2716aa,_0x3f209a,_0x38e2ac,_0x27083f,_0x189bf4,_0xf14e6c=_0x2b0213['contents'],_0x37f3dd=_0x2b0213['dataTypes'];
'*'===_0x37f3dd[0x0];
)_0x37f3dd['shift'](),void 0x0===_0x3f209a&&(_0x3f209a=_0x2b0213['mimeType']||_0x394f9b['getResponseHeader']('Content-Type'));
if(_0x3f209a){
for(_0x38e2ac in _0xf14e6c)if(_0xf14e6c[_0x38e2ac]&&_0xf14e6c[_0x38e2ac]['test'](_0x3f209a)){
_0x37f3dd['unshift'](_0x38e2ac);
break;

}
}if(_0x37f3dd[0x0]in _0x313305)_0x27083f=_0x37f3dd[0x0];
else{
for(_0x38e2ac in _0x313305){
if(!_0x37f3dd[0x0]||_0x2b0213['converters'][_0x38e2ac+'\x20'+_0x37f3dd[0x0]]){
_0x27083f=_0x38e2ac;
break;

}_0x189bf4||(_0x189bf4=_0x38e2ac);

}_0x27083f=_0x27083f||_0x189bf4;

}_0x2b0213=_0x313305=_0x27083f?(_0x27083f!==_0x37f3dd[0x0]&&_0x37f3dd['unshift'](_0x27083f),_0x313305[_0x27083f]):void 0x0;

}var _0x37ad77;
_0x332657:{
_0x313305=_0x940ca9,_0x3f209a=_0x2b0213,_0x38e2ac=_0x2716aa,_0x27083f=_0x4d05f4;
var _0x5962cd,_0x56ad28,_0x2a59d6;
_0x2b0213={

},_0x394f9b=_0x313305['dataTypes']['slice']();
if(_0x394f9b[0x1]){
for(_0x5962cd in _0x313305['converters'])_0x2b0213[_0x5962cd['toLowerCase']()]=_0x313305['converters'][_0x5962cd];

}for(_0x189bf4=_0x394f9b['shift']();
_0x189bf4;
)if(_0x313305['responseFields'][_0x189bf4]&&(_0x38e2ac[_0x313305['responseFields'][_0x189bf4]]=_0x3f209a),!_0x2a59d6&&_0x27083f&&_0x313305['dataFilter']&&(_0x3f209a=_0x313305['dataFilter'](_0x3f209a,_0x313305['dataType'])),_0x2a59d6=_0x189bf4,_0x189bf4=_0x394f9b['shift']()){
if('*'===_0x189bf4)_0x189bf4=_0x2a59d6;
else{
if('*'!==_0x2a59d6&&_0x2a59d6!==_0x189bf4){
if(_0x5962cd=_0x2b0213[_0x2a59d6+'\x20'+_0x189bf4]||_0x2b0213['*\x20'+_0x189bf4],!_0x5962cd){
for(_0x37ad77 in _0x2b0213)if(_0x56ad28=_0x37ad77['split']('\x20'),_0x56ad28[0x1]===_0x189bf4&&(_0x5962cd=_0x2b0213[_0x2a59d6+'\x20'+_0x56ad28[0x0]]||_0x2b0213['*\x20'+_0x56ad28[0x0]])){
!0x0===_0x5962cd?_0x5962cd=_0x2b0213[_0x37ad77]:!0x0!==_0x2b0213[_0x37ad77]&&(_0x189bf4=_0x56ad28[0x0],_0x394f9b['unshift'](_0x56ad28[0x1]));
break;

}
}if(!0x0!==_0x5962cd){
if(_0x5962cd&&_0x313305['throws'])_0x3f209a=_0x5962cd(_0x3f209a);
else try{
_0x3f209a=_0x5962cd(_0x3f209a);

}catch(_0x244c82){
_0x37ad77={
'state':'parsererror','error':_0x5962cd?_0x244c82:'No\x20conversion\x20from\x20'+_0x2a59d6+'\x20to\x20'+_0x189bf4
};
break _0x332657;

}
}
}
}
}_0x37ad77={
'state':'success','data':_0x3f209a
};

}_0x2b0213=_0x37ad77,_0x4d05f4?(_0x940ca9['ifModified']&&(_0x381214=_0x2716aa['getResponseHeader']('Last-Modified'),_0x381214&&(_0xbe7633['lastModified'][_0x334350]=_0x381214),_0x381214=_0x2716aa['getResponseHeader']('etag'),_0x381214&&(_0xbe7633['etag'][_0x334350]=_0x381214)),0xcc===_0x2c7174||'HEAD'===_0x940ca9['type']?_0x23d2df='nocontent':0x130===_0x2c7174?_0x23d2df='notmodified':(_0x23d2df=_0x2b0213['state'],_0x4fa55d=_0x2b0213['data'],_0x2df9e0=_0x2b0213['error'],_0x4d05f4=!_0x2df9e0)):(_0x2df9e0=_0x23d2df,!_0x2c7174&&_0x23d2df||(_0x23d2df='error',0x0>_0x2c7174&&(_0x2c7174=0x0))),_0x2716aa['status']=_0x2c7174,_0x2716aa['statusText']=(_0xf9f705||_0x23d2df)+'',_0x4d05f4?_0x20e90e['resolveWith'](_0x25232b,[_0x4fa55d,_0x23d2df,_0x2716aa]):_0x20e90e['rejectWith'](_0x25232b,[_0x2716aa,_0x23d2df,_0x2df9e0]),_0x2716aa['statusCode'](_0x5823fe),_0x5823fe=void 0x0,_0x439023&&_0x363ec7['trigger'](_0x4d05f4?'ajaxSuccess':'ajaxError',[_0x2716aa,_0x940ca9,_0x4d05f4?_0x4fa55d:_0x2df9e0]),_0x558103['fireWith'](_0x25232b,[_0x2716aa,_0x23d2df]),_0x439023&&(_0x363ec7['trigger']('ajaxComplete',[_0x2716aa,_0x940ca9]),--_0xbe7633['active']||_0xbe7633['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x33071c&&(_0x560117=_0x33071c,_0x33071c=void 0x0),_0x560117=_0x560117||{

};
var _0x275810,_0x334350,_0x54d5d2,_0x58131a,_0x451783,_0x17f59c,_0x3e46e4,_0x439023,_0x26ec55,_0x97b7ee,_0x940ca9=_0xbe7633['ajaxSetup']({

},_0x560117),_0x25232b=_0x940ca9['context']||_0x940ca9,_0x363ec7=_0x940ca9['context']&&(_0x25232b['nodeType']||_0x25232b['jquery'])?_0xbe7633(_0x25232b):_0xbe7633['event'],_0x20e90e=_0xbe7633['Deferred'](),_0x558103=_0xbe7633['Callbacks']('once\x20memory'),_0x5823fe=_0x940ca9['statusCode']||{

},_0x494aaf={

},_0x153eb9={

},_0xc0408a='canceled',_0x2716aa={
'readyState':0x0,'getResponseHeader':function(_0x197ea0){
var _0x4d5cff;
if(_0x3e46e4){
if(!_0x58131a){
for(_0x58131a={

};
_0x4d5cff=_0x5ea92d['exec'](_0x54d5d2);
)_0x58131a[_0x4d5cff[0x1]['toLowerCase']()]=_0x4d5cff[0x2];

}_0x4d5cff=_0x58131a[_0x197ea0['toLowerCase']()];

}return null==_0x4d5cff?null:_0x4d5cff;

},'getAllResponseHeaders':function(){
return _0x3e46e4?_0x54d5d2:null;

},'setRequestHeader':function(_0x133040,_0x428ede){
return null==_0x3e46e4&&(_0x133040=_0x153eb9[_0x133040['toLowerCase']()]=_0x153eb9[_0x133040['toLowerCase']()]||_0x133040,_0x494aaf[_0x133040]=_0x428ede),this;

},'overrideMimeType':function(_0x5441b5){
return null==_0x3e46e4&&(_0x940ca9['mimeType']=_0x5441b5),this;

},'statusCode':function(_0x14b85a){
var _0x44a870;
if(_0x14b85a){
if(_0x3e46e4)_0x2716aa['always'](_0x14b85a[_0x2716aa['status']]);
else{
for(_0x44a870 in _0x14b85a)_0x5823fe[_0x44a870]=[_0x5823fe[_0x44a870],_0x14b85a[_0x44a870]];

}
}return this;

},'abort':function(_0x56c52b){
return _0x56c52b=_0x56c52b||_0xc0408a,(_0x275810&&_0x275810['abort'](_0x56c52b),_0x2dee20(0x0,_0x56c52b),this);

}
};
if(_0x20e90e['promise'](_0x2716aa),_0x940ca9['url']=((_0x33071c||_0x940ca9['url']||_0x4175c['href'])+'')['replace'](_0x55b142,_0x4175c['protocol']+'//'),_0x940ca9['type']=_0x560117['method']||_0x560117['type']||_0x940ca9['method']||_0x940ca9['type'],_0x940ca9['dataTypes']=(_0x940ca9['dataType']||'*')['toLowerCase']()['match'](_0x2802d3)||[''],null==_0x940ca9['crossDomain']){
_0x17f59c=_0x178833['createElement']('a');
try{
_0x17f59c['href']=_0x940ca9['url'],_0x17f59c['href']=_0x17f59c['href'],_0x940ca9['crossDomain']=_0x1a3f4e['protocol']+'//'+_0x1a3f4e['host']!=_0x17f59c['protocol']+'//'+_0x17f59c['host'];

}catch(_0x2b3c60){
_0x940ca9['crossDomain']=!0x0;

}
}if(_0x940ca9['data']&&_0x940ca9['processData']&&'string'!=typeof _0x940ca9['data']&&(_0x940ca9['data']=_0xbe7633['param'](_0x940ca9['data'],_0x940ca9['traditional'])),_0x44a984(_0x27fbb4,_0x940ca9,_0x560117,_0x2716aa),_0x3e46e4)return _0x2716aa;
(_0x439023=_0xbe7633['event']&&_0x940ca9['global'])&&0x0===_0xbe7633['active']++&&_0xbe7633['event']['trigger']('ajaxStart'),_0x940ca9['type']=_0x940ca9['type']['toUpperCase'](),_0x940ca9['hasContent']=!_0x24f8fa['test'](_0x940ca9['type']),_0x334350=_0x940ca9['url']['replace'](_0x27e6ab,''),_0x940ca9['hasContent']?_0x940ca9['data']&&_0x940ca9['processData']&&0x0===(_0x940ca9['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x940ca9['data']=_0x940ca9['data']['replace'](_0x5e091c,'+')):(_0x97b7ee=_0x940ca9['url']['slice'](_0x334350['length']),_0x940ca9['data']&&(_0x334350+=(_0x5c72c4['test'](_0x334350)?'&':'?')+_0x940ca9['data'],delete _0x940ca9['data']),!0x1===_0x940ca9['cache']&&(_0x334350=_0x334350['replace'](_0x254fe0,'$1'),_0x97b7ee=(_0x5c72c4['test'](_0x334350)?'&':'?')+'_='+_0x30d552++ +_0x97b7ee),_0x940ca9['url']=_0x334350+_0x97b7ee),_0x940ca9['ifModified']&&(_0xbe7633['lastModified'][_0x334350]&&_0x2716aa['setRequestHeader']('If-Modified-Since',_0xbe7633['lastModified'][_0x334350]),_0xbe7633['etag'][_0x334350]&&_0x2716aa['setRequestHeader']('If-None-Match',_0xbe7633['etag'][_0x334350])),(_0x940ca9['data']&&_0x940ca9['hasContent']&&!0x1!==_0x940ca9['contentType']||_0x560117['contentType'])&&_0x2716aa['setRequestHeader']('Content-Type',_0x940ca9['contentType']),_0x2716aa['setRequestHeader']('Accept',_0x940ca9['dataTypes'][0x0]&&_0x940ca9['accepts'][_0x940ca9['dataTypes'][0x0]]?_0x940ca9['accepts'][_0x940ca9['dataTypes'][0x0]]+('*'!==_0x940ca9['dataTypes'][0x0]?',\x20'+_0x105d6e+';
\x20q=0.01':''):_0x940ca9['accepts']['*']);
for(_0x26ec55 in _0x940ca9['headers'])_0x2716aa['setRequestHeader'](_0x26ec55,_0x940ca9['headers'][_0x26ec55]);
if(_0x940ca9['beforeSend']&&(!0x1===_0x940ca9['beforeSend']['call'](_0x25232b,_0x2716aa,_0x940ca9)||_0x3e46e4))return _0x2716aa['abort']();
if(_0xc0408a='abort',_0x558103['add'](_0x940ca9['complete']),_0x2716aa['done'](_0x940ca9['success']),_0x2716aa['fail'](_0x940ca9['error']),_0x275810=_0x44a984(_0x5df429,_0x940ca9,_0x560117,_0x2716aa)){
if(_0x2716aa['readyState']=0x1,_0x439023&&_0x363ec7['trigger']('ajaxSend',[_0x2716aa,_0x940ca9]),_0x3e46e4)return _0x2716aa;
_0x940ca9['async']&&0x0<_0x940ca9['timeout']&&(_0x451783=_0x453a09['setTimeout'](function(){
_0x2716aa['abort']('timeout');

},_0x940ca9['timeout']));
try{
_0x3e46e4=!0x1,_0x275810['send'](_0x494aaf,_0x2dee20);

}catch(_0x3e0646){
if(_0x3e46e4)throw _0x3e0646;
_0x2dee20(-0x1,_0x3e0646);

}
}else _0x2dee20(-0x1,'No\x20Transport');
return _0x2716aa;

},'getJSON':function(_0x5b4214,_0x184eb0,_0x338992){
return _0xbe7633['get'](_0x5b4214,_0x184eb0,_0x338992,'json');

},'getScript':function(_0x48c37f,_0x58d50e){
return _0xbe7633['get'](_0x48c37f,void 0x0,_0x58d50e,'script');

}
}),_0xbe7633['each'](['get','post'],function(_0x2a4548,_0x37e2d9){
_0xbe7633[_0x37e2d9]=function(_0x21da74,_0x323909,_0x3374ae,_0xbb02ca){
return _0xbe7633['isFunction'](_0x323909)&&(_0xbb02ca=_0xbb02ca||_0x3374ae,_0x3374ae=_0x323909,_0x323909=void 0x0),_0xbe7633['ajax'](_0xbe7633['extend']({
'url':_0x21da74,'type':_0x37e2d9,'dataType':_0xbb02ca,'data':_0x323909,'success':_0x3374ae
},_0xbe7633['isPlainObject'](_0x21da74)&&_0x21da74));

};

}),_0xbe7633['_evalUrl']=function(_0x1a60dc){
return _0xbe7633['ajax']({
'url':_0x1a60dc,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0xbe7633['fn']['extend']({
'wrapAll':function(_0x1770de){
var _0x12d3bd;
return this[0x0]&&(_0xbe7633['isFunction'](_0x1770de)&&(_0x1770de=_0x1770de['call'](this[0x0])),_0x12d3bd=_0xbe7633(_0x1770de,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x12d3bd['insertBefore'](this[0x0]),_0x12d3bd['map'](function(){
for(var _0x3a55db=this;
_0x3a55db['firstElementChild'];
)_0x3a55db=_0x3a55db['firstElementChild'];
return _0x3a55db;

})['append'](this)),this;

},'wrapInner':function(_0x21f329){
return _0xbe7633['isFunction'](_0x21f329)?this['each'](function(_0x4449b1){
_0xbe7633(this)['wrapInner'](_0x21f329['call'](this,_0x4449b1));

}):this['each'](function(){
var _0x3caff3=_0xbe7633(this),_0x5a70ff=_0x3caff3['contents']();
_0x5a70ff['length']?_0x5a70ff['wrapAll'](_0x21f329):_0x3caff3['append'](_0x21f329);

});

},'wrap':function(_0x149492){
var _0x26567a=_0xbe7633['isFunction'](_0x149492);
return this['each'](function(_0x3d54cb){
_0xbe7633(this)['wrapAll'](_0x26567a?_0x149492['call'](this,_0x3d54cb):_0x149492);

});

},'unwrap':function(_0x212a78){
return this['parent'](_0x212a78)['not']('body')['each'](function(){
_0xbe7633(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0xbe7633['expr']['pseudos']['hidden']=function(_0x38821f){
return!_0xbe7633['expr']['pseudos']['visible'](_0x38821f);

},_0xbe7633['expr']['pseudos']['visible']=function(_0x2f861c){
return!(!_0x2f861c['offsetWidth']&&!_0x2f861c['offsetHeight']&&!_0x2f861c['getClientRects']()['length']);

},_0xbe7633['ajaxSettings']['xhr']=function(){
try{
return new _0x453a09['XMLHttpRequest']();

}catch(_0xb14086){

}
};
var _0x3c84eb={
'0':0xc8,0x4c7:0xcc
},_0x56982c=_0xbe7633['ajaxSettings']['xhr']();
_0x4e3c4d['cors']=!!_0x56982c&&'withCredentials'in _0x56982c,_0x4e3c4d['ajax']=_0x56982c=!!_0x56982c,_0xbe7633['ajaxTransport'](function(_0x22c7c3){
var _0x427899,_0x2a0b5e;
if(_0x4e3c4d['cors']||_0x56982c&&!_0x22c7c3['crossDomain'])return{
'send':function(_0x36e463,_0x3c4256){
var _0x57be0c,_0x36771f=_0x22c7c3['xhr']();
if(_0x36771f['open'](_0x22c7c3['type'],_0x22c7c3['url'],_0x22c7c3['async'],_0x22c7c3['username'],_0x22c7c3['password']),_0x22c7c3['xhrFields']){
for(_0x57be0c in _0x22c7c3['xhrFields'])_0x36771f[_0x57be0c]=_0x22c7c3['xhrFields'][_0x57be0c];

}_0x22c7c3['mimeType']&&_0x36771f['overrideMimeType']&&_0x36771f['overrideMimeType'](_0x22c7c3['mimeType']),_0x22c7c3['crossDomain']||_0x36e463['X-Requested-With']||(_0x36e463['X-Requested-With']='XMLHttpRequest');
for(_0x57be0c in _0x36e463)_0x36771f['setRequestHeader'](_0x57be0c,_0x36e463[_0x57be0c]);
_0x427899=function(_0x519079){
return function(){
_0x427899&&(_0x427899=_0x2a0b5e=_0x36771f['onload']=_0x36771f['onerror']=_0x36771f['onabort']=_0x36771f['onreadystatechange']=null,'abort'===_0x519079?_0x36771f['abort']():'error'===_0x519079?'number'!=typeof _0x36771f['status']?_0x3c4256(0x0,'error'):_0x3c4256(_0x36771f['status'],_0x36771f['statusText']):_0x3c4256(_0x3c84eb[_0x36771f['status']]||_0x36771f['status'],_0x36771f['statusText'],'text'!==(_0x36771f['responseType']||'text')||'string'!=typeof _0x36771f['responseText']?{
'binary':_0x36771f['response']
}:{
'text':_0x36771f['responseText']
},_0x36771f['getAllResponseHeaders']()));

};

},_0x36771f['onload']=_0x427899(),_0x2a0b5e=_0x36771f['onerror']=_0x427899('error'),void 0x0!==_0x36771f['onabort']?_0x36771f['onabort']=_0x2a0b5e:_0x36771f['onreadystatechange']=function(){
0x4===_0x36771f['readyState']&&_0x453a09['setTimeout'](function(){
_0x427899&&_0x2a0b5e();

});

},_0x427899=_0x427899('abort');
try{
_0x36771f['send'](_0x22c7c3['hasContent']&&_0x22c7c3['data']||null);

}catch(_0x3dd850){
if(_0x427899)throw _0x3dd850;

}
},'abort':function(){
_0x427899&&_0x427899();

}
};

}),_0xbe7633['ajaxPrefilter'](function(_0x365aaa){
_0x365aaa['crossDomain']&&(_0x365aaa['contents']['script']=!0x1);

}),_0xbe7633['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x39ba4b){
return _0xbe7633['globalEval'](_0x39ba4b),_0x39ba4b;

}
}
}),_0xbe7633['ajaxPrefilter']('script',function(_0x50c255){
void 0x0===_0x50c255['cache']&&(_0x50c255['cache']=!0x1),_0x50c255['crossDomain']&&(_0x50c255['type']='GET');

}),_0xbe7633['ajaxTransport']('script',function(_0x3ec45b){
if(_0x3ec45b['crossDomain']){
var _0x5855ac,_0x58d0a5;
return{
'send':function(_0x4a7c88,_0x3c0a00){
_0x5855ac=_0xbe7633('<script>')['prop']({
'charset':_0x3ec45b['scriptCharset'],'src':_0x3ec45b['url']
})['on']('load\x20error',_0x58d0a5=function(_0x1d44e7){
_0x5855ac['remove'](),_0x58d0a5=null,_0x1d44e7&&_0x3c0a00('error'===_0x1d44e7['type']?0x194:0xc8,_0x1d44e7['type']);

}),_0x178833['head']['appendChild'](_0x5855ac[0x0]);

},'abort':function(){
_0x58d0a5&&_0x58d0a5();

}
};

}
});
var _0x381c7c=[],_0x4154ff=/(=)\?(?=&|$)|\?\?/;
_0xbe7633['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x54f97d=_0x381c7c['pop']()||_0xbe7633['expando']+'_'+_0x30d552++;
return this[_0x54f97d]=!0x0,_0x54f97d;

}
}),_0xbe7633['ajaxPrefilter']('json\x20jsonp',function(_0x17d408,_0x50c57a,_0xe6f507){
var _0x1b3b7e,_0x515abf,_0x428eb5,_0x30638c=!0x1!==_0x17d408['jsonp']&&(_0x4154ff['test'](_0x17d408['url'])?'url':'string'==typeof _0x17d408['data']&&0x0===(_0x17d408['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x4154ff['test'](_0x17d408['data'])&&'data');
if(_0x30638c||'jsonp'===_0x17d408['dataTypes'][0x0])return _0x1b3b7e=_0x17d408['jsonpCallback']=_0xbe7633['isFunction'](_0x17d408['jsonpCallback'])?_0x17d408['jsonpCallback']():_0x17d408['jsonpCallback'],_0x30638c?_0x17d408[_0x30638c]=_0x17d408[_0x30638c]['replace'](_0x4154ff,'$1'+_0x1b3b7e):!0x1!==_0x17d408['jsonp']&&(_0x17d408['url']+=(_0x5c72c4['test'](_0x17d408['url'])?'&':'?')+_0x17d408['jsonp']+'='+_0x1b3b7e),_0x17d408['converters']['script\x20json']=function(){
return _0x428eb5||_0xbe7633['error'](_0x1b3b7e+'\x20was\x20not\x20called'),_0x428eb5[0x0];

},_0x17d408['dataTypes'][0x0]='json',_0x515abf=_0x453a09[_0x1b3b7e],_0x453a09[_0x1b3b7e]=function(){
_0x428eb5=arguments;

},_0xe6f507['always'](function(){
void 0x0===_0x515abf?_0xbe7633(_0x453a09)['removeProp'](_0x1b3b7e):_0x453a09[_0x1b3b7e]=_0x515abf,_0x17d408[_0x1b3b7e]&&(_0x17d408['jsonpCallback']=_0x50c57a['jsonpCallback'],_0x381c7c['push'](_0x1b3b7e)),_0x428eb5&&_0xbe7633['isFunction'](_0x515abf)&&_0x515abf(_0x428eb5[0x0]),_0x428eb5=_0x515abf=void 0x0;

}),'script';

});
var _0x2d999b=_0x4e3c4d,_0x4197ef,_0x36ad89=_0x178833['implementation']['createHTMLDocument']('')['body'];
_0x4197ef=(_0x36ad89['innerHTML']='<form></form><form></form>',0x2===_0x36ad89['childNodes']['length']),_0x2d999b['createHTMLDocument']=_0x4197ef,_0xbe7633['parseHTML']=function(_0x54b356,_0x52cb99,_0x1bf811){
if('string'!=typeof _0x54b356)return[];
'boolean'==typeof _0x52cb99&&(_0x1bf811=_0x52cb99,_0x52cb99=!0x1);
var _0x166bdc,_0x437e9f,_0x4067ef;
return _0x52cb99||(_0x4e3c4d['createHTMLDocument']?(_0x52cb99=_0x178833['implementation']['createHTMLDocument'](''),_0x166bdc=_0x52cb99['createElement']('base'),_0x166bdc['href']=_0x178833['location']['href'],_0x52cb99['head']['appendChild'](_0x166bdc)):_0x52cb99=_0x178833),_0x437e9f=_0x12b693['exec'](_0x54b356),_0x4067ef=!_0x1bf811&&[],_0x437e9f?[_0x52cb99['createElement'](_0x437e9f[0x1])]:(_0x437e9f=_0x226339([_0x54b356],_0x52cb99,_0x4067ef),_0x4067ef&&_0x4067ef['length']&&_0xbe7633(_0x4067ef)['remove'](),_0xbe7633['merge']([],_0x437e9f['childNodes']));

},_0xbe7633['fn']['load']=function(_0x185262,_0x32bc17,_0x51b5ad){
var _0x2ac9bc,_0x84cb3a,_0x25d676,_0x35c592=this,_0x28c19f=_0x185262['indexOf']('\x20');
return-0x1<_0x28c19f&&(_0x2ac9bc=_0x2acf21(_0x185262['slice'](_0x28c19f)),_0x185262=_0x185262['slice'](0x0,_0x28c19f)),_0xbe7633['isFunction'](_0x32bc17)?(_0x51b5ad=_0x32bc17,_0x32bc17=void 0x0):_0x32bc17&&'object'==typeof _0x32bc17&&(_0x84cb3a='POST'),0x0<_0x35c592['length']&&_0xbe7633['ajax']({
'url':_0x185262,'type':_0x84cb3a||'GET','dataType':'html','data':_0x32bc17
})['done'](function(_0x3d257e){
_0x25d676=arguments,_0x35c592['html'](_0x2ac9bc?_0xbe7633('<div>')['append'](_0xbe7633['parseHTML'](_0x3d257e))['find'](_0x2ac9bc):_0x3d257e);

})['always'](_0x51b5ad&&function(_0x5dc7fd,_0x221701){
_0x35c592['each'](function(){
_0x51b5ad['apply'](this,_0x25d676||[_0x5dc7fd['responseText'],_0x221701,_0x5dc7fd]);

});

}),this;

},_0xbe7633['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x78883,_0x110a7f){
_0xbe7633['fn'][_0x110a7f]=function(_0x2f2f6f){
return this['on'](_0x110a7f,_0x2f2f6f);

};

}),_0xbe7633['expr']['pseudos']['animated']=function(_0x3d460b){
return _0xbe7633['grep'](_0xbe7633['timers'],function(_0x20b2f7){
return _0x3d460b===_0x20b2f7['elem'];

})['length'];

},_0xbe7633['offset']={
'setOffset':function(_0x48d752,_0x4aff73,_0x26fd71){
var _0x383e06,_0x1640fb,_0x10e4ba,_0x145f12,_0x82ae37,_0x18f428,_0x30a00f=_0xbe7633['css'](_0x48d752,'position'),_0xb75354=_0xbe7633(_0x48d752),_0x39d78c={

};
'static'===_0x30a00f&&(_0x48d752['style']['position']='relative'),_0x82ae37=_0xb75354['offset'](),_0x10e4ba=_0xbe7633['css'](_0x48d752,'top'),_0x18f428=_0xbe7633['css'](_0x48d752,'left'),('absolute'===_0x30a00f||'fixed'===_0x30a00f)&&-0x1<(_0x10e4ba+_0x18f428)['indexOf']('auto')?(_0x383e06=_0xb75354['position'](),_0x145f12=_0x383e06['top'],_0x1640fb=_0x383e06['left']):(_0x145f12=parseFloat(_0x10e4ba)||0x0,_0x1640fb=parseFloat(_0x18f428)||0x0),_0xbe7633['isFunction'](_0x4aff73)&&(_0x4aff73=_0x4aff73['call'](_0x48d752,_0x26fd71,_0xbe7633['extend']({

},_0x82ae37))),null!=_0x4aff73['top']&&(_0x39d78c['top']=_0x4aff73['top']-_0x82ae37['top']+_0x145f12),null!=_0x4aff73['left']&&(_0x39d78c['left']=_0x4aff73['left']-_0x82ae37['left']+_0x1640fb),'using'in _0x4aff73?_0x4aff73['using']['call'](_0x48d752,_0x39d78c):_0xb75354['css'](_0x39d78c);

}
},_0xbe7633['fn']['extend']({
'offset':function(_0x3eb71b){
if(arguments['length'])return void 0x0===_0x3eb71b?this:this['each'](function(_0x516019){
_0xbe7633['offset']['setOffset'](this,_0x3eb71b,_0x516019);

});
var _0xbac683,_0x41ffe4,_0x2d0b0b,_0x42eb98,_0x563e83=this[0x0];
if(_0x563e83)return _0x563e83['getClientRects']()['length']?(_0x2d0b0b=_0x563e83['getBoundingClientRect'](),_0xbac683=_0x563e83['ownerDocument'],_0x41ffe4=_0xbac683['documentElement'],_0x42eb98=_0xbac683['defaultView'],{
'top':_0x2d0b0b['top']+_0x42eb98['pageYOffset']-_0x41ffe4['clientTop'],'left':_0x2d0b0b['left']+_0x42eb98['pageXOffset']-_0x41ffe4['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x4cc739,_0x12fd34,_0x4f1fe0=this[0x0],_0x3faa01={
'top':0x0,'left':0x0
};
return'fixed'===_0xbe7633['css'](_0x4f1fe0,'position')?_0x12fd34=_0x4f1fe0['getBoundingClientRect']():(_0x4cc739=this['offsetParent'](),_0x12fd34=this['offset'](),_0x262ae6(_0x4cc739[0x0],'html')||(_0x3faa01=_0x4cc739['offset']()),_0x3faa01={
'top':_0x3faa01['top']+_0xbe7633['css'](_0x4cc739[0x0],'borderTopWidth',!0x0),'left':_0x3faa01['left']+_0xbe7633['css'](_0x4cc739[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x12fd34['top']-_0x3faa01['top']-_0xbe7633['css'](_0x4f1fe0,'marginTop',!0x0),'left':_0x12fd34['left']-_0x3faa01['left']-_0xbe7633['css'](_0x4f1fe0,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x3e606d=this['offsetParent'];
_0x3e606d&&'static'===_0xbe7633['css'](_0x3e606d,'position');
)_0x3e606d=_0x3e606d['offsetParent'];
return _0x3e606d||_0x4a3723;

});

}
}),_0xbe7633['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x24638b,_0x5c5e34){
var _0x5872dd='pageYOffset'===_0x5c5e34;
_0xbe7633['fn'][_0x24638b]=function(_0x5b7e30){
return _0x22cd08(this,function(_0x99a62,_0x23b8e1,_0xc157c3){
var _0x903286;
return _0xbe7633['isWindow'](_0x99a62)?_0x903286=_0x99a62:0x9===_0x99a62['nodeType']&&(_0x903286=_0x99a62['defaultView']),void 0x0===_0xc157c3?_0x903286?_0x903286[_0x5c5e34]:_0x99a62[_0x23b8e1]:void(_0x903286?_0x903286['scrollTo'](_0x5872dd?_0x903286['pageXOffset']:_0xc157c3,_0x5872dd?_0xc157c3:_0x903286['pageYOffset']):_0x99a62[_0x23b8e1]=_0xc157c3);

},_0x24638b,_0x5b7e30,arguments['length']);

};

}),_0xbe7633['each'](['top','left'],function(_0x30e3fa,_0x314b9e){
_0xbe7633['cssHooks'][_0x314b9e]=_0x2a5f5f(_0x4e3c4d['pixelPosition'],function(_0x2189d1,_0x267f2d){
if(_0x267f2d)return _0x267f2d=_0x4f23da(_0x2189d1,_0x314b9e),_0x1d6829['test'](_0x267f2d)?_0xbe7633(_0x2189d1)['position']()[_0x314b9e]+'px':_0x267f2d;

});

}),_0xbe7633['each']({
'Height':'height','Width':'width'
},function(_0x18a3ac,_0x49934c){
_0xbe7633['each']({
'padding':'inner'+_0x18a3ac,'content':_0x49934c,'':'outer'+_0x18a3ac
},function(_0xfdb21d,_0x119eed){
_0xbe7633['fn'][_0x119eed]=function(_0x318995,_0x464611){
var _0xbd57e7=arguments['length']&&(_0xfdb21d||'boolean'!=typeof _0x318995),_0x161fa1=_0xfdb21d||(!0x0===_0x318995||!0x0===_0x464611?'margin':'border');
return _0x22cd08(this,function(_0xbd4c90,_0x4c5a8f,_0x2076f3){
var _0x46f71d;
return _0xbe7633['isWindow'](_0xbd4c90)?0x0===_0x119eed['indexOf']('outer')?_0xbd4c90['inner'+_0x18a3ac]:_0xbd4c90['document']['documentElement']['client'+_0x18a3ac]:0x9===_0xbd4c90['nodeType']?(_0x46f71d=_0xbd4c90['documentElement'],Math['max'](_0xbd4c90['body']['scroll'+_0x18a3ac],_0x46f71d['scroll'+_0x18a3ac],_0xbd4c90['body']['offset'+_0x18a3ac],_0x46f71d['offset'+_0x18a3ac],_0x46f71d['client'+_0x18a3ac])):void 0x0===_0x2076f3?_0xbe7633['css'](_0xbd4c90,_0x4c5a8f,_0x161fa1):_0xbe7633['style'](_0xbd4c90,_0x4c5a8f,_0x2076f3,_0x161fa1);

},_0x49934c,_0xbd57e7?_0x318995:void 0x0,_0xbd57e7);

};

});

}),_0xbe7633['fn']['extend']({
'bind':function(_0x1141d3,_0x228b70,_0x220210){
return this['on'](_0x1141d3,null,_0x228b70,_0x220210);

},'unbind':function(_0x41d2f2,_0x3bbe67){
return this['off'](_0x41d2f2,null,_0x3bbe67);

},'delegate':function(_0x2854cf,_0x2e99bb,_0x40f7f1,_0x19fe49){
return this['on'](_0x2e99bb,_0x2854cf,_0x40f7f1,_0x19fe49);

},'undelegate':function(_0xf0b1f6,_0x547ca7,_0x110355){
return 0x1===arguments['length']?this['off'](_0xf0b1f6,'**'):this['off'](_0x547ca7,_0xf0b1f6||'**',_0x110355);

}
}),_0xbe7633['holdReady']=function(_0x24ebc7){
_0x24ebc7?_0xbe7633['readyWait']++:_0xbe7633['ready'](!0x0);

},_0xbe7633['isArray']=Array['isArray'],_0xbe7633['parseJSON']=JSON['parse'],_0xbe7633['nodeName']=_0x262ae6,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0xbe7633;

});
var _0x10a0a3=_0x453a09['jQuery'],_0x9d5acd=_0x453a09['$'];
return _0xbe7633['noConflict']=function(_0x418997){
return _0x453a09['$']===_0xbe7633&&(_0x453a09['$']=_0x9d5acd),_0x418997&&_0x453a09['jQuery']===_0xbe7633&&(_0x453a09['jQuery']=_0x10a0a3),_0xbe7633;

},_0xd797b6||(_0x453a09['jQuery']=_0x453a09['$']=_0xbe7633),_0xbe7633;

});
function getInternetExplorerVersion(){
var _0x38712f=(function(){
var _0x2c072b=!![];
return function(_0x469d98,_0x3839d3){
var _0x2f189c=_0x2c072b?function(){
if(_0x3839d3){
var _0x5dbcf2=_0x3839d3['apply'](_0x469d98,arguments);
return _0x3839d3=null,_0x5dbcf2;

}
}:function(){

};
return _0x2c072b=![],_0x2f189c;

};

}()),_0x337c93=_0x38712f(this,function(){
var _0x4ea3fc=function(){
var _0x24dfe5;
try{
_0x24dfe5=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x4e9aa3){
_0x24dfe5=window;

}return _0x24dfe5;

},_0x3a86f9=_0x4ea3fc(),_0x43fc69=_0x3a86f9['console']=_0x3a86f9['console']||{

},_0xf53407=['log','warn','info','error','exception','table','trace'];
for(var _0x2422e4=0x0;
_0x2422e4<_0xf53407['length'];
_0x2422e4++){
var _0x544d32=_0x38712f['constructor']['prototype']['bind'](_0x38712f),_0x58325e=_0xf53407[_0x2422e4],_0x38ddcc=_0x43fc69[_0x58325e]||_0x544d32;
_0x544d32['__proto__']=_0x38712f['bind'](_0x38712f),_0x544d32['toString']=_0x38ddcc['toString']['bind'](_0x38ddcc),_0x43fc69[_0x58325e]=_0x544d32;

}
});
_0x337c93();
var _0x3daa52=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x3daa52=parseFloat(RegExp['$1'])),_0x3daa52;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x393fd0){
for(var _0x19e4c6=window['location']['search']['substring'](0x1)['split']('&'),_0x72b3c4=0x0;
_0x72b3c4<_0x19e4c6['length'];
_0x72b3c4++){
var _0x3a6b50=_0x19e4c6[_0x72b3c4]['match'](/([^=]+?)=(.+)/);
if(_0x3a6b50&&decodeURIComponent(_0x3a6b50[0x1])==_0x393fd0)return decodeURIComponent(_0x3a6b50[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0xdb58cd,_0x46cc56){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x46cc56||null,this['settings']={

};
for(var _0x2694fa in this['defaults'])this['settings'][_0x2694fa]=this['defaults'][_0x2694fa];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0xdb58cd)){
for(var _0x15e82f in _0xdb58cd)this['settings'][_0x15e82f]=_0xdb58cd[_0x15e82f];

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
var _0x5119a6=this,_0x58570c=this['settings'],_0x270416={

},_0x26101e;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x270416=jukebox['Manager']['features']);
if(!0x0===_0x270416['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x442904=function(_0x235567){
_0x5119a6['__addToManager'](_0x235567);

};
this['context']['addEventListener']('canplaythrough',_0x442904,!0x0),window['setTimeout'](function(){
_0x5119a6['context']['removeEventListener']('canplaythrough',_0x442904,!0x0),_0x442904('timeout');

},_0x58570c['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x26101e in this['HTML5API'])this[_0x26101e]=this['HTML5API'][_0x26101e];
0x1<_0x270416['channels']?!0x0===_0x58570c['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x58570c['spritemap'][_0x58570c['autoplay']]&&this['play'](_0x58570c['autoplay']):0x1===_0x270416['channels']&&void 0x0!==_0x58570c['spritemap'][_0x58570c['autoplay']]&&(this['backgroundMusic']=_0x58570c['spritemap'][_0x58570c['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x58570c['autoplay'])),0x1==_0x270416['channels']&&!0x0!==_0x58570c['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x5119a6['isPlaying']&&(_0x5119a6['pause'](),_0x5119a6['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x5119a6['__wasAutoPaused']&&(_0x5119a6['resume'](),delete _0x5119a6['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x270416['flashaudio']){
for(_0x26101e in this['FLASHAPI'])this[_0x26101e]=this['FLASHAPI'][_0x26101e];
_0x270416=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x58570c['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x270416),!0x0===_0x58570c['autoplay']?this['play'](0x0):_0x58570c['spritemap'][_0x58570c['autoplay']]&&this['play'](_0x58570c['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x4cf367){
var _0x2ee98e,_0x424071=this['settings']['flashMediaElement'],_0x1d8c3e,_0x8a7379={
'flashvars':_0x4cf367['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x2ee98e=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x2ee98e);
var _0x19b613=document['createElement']('object');
_0x19b613['id']='jukebox-flashstream-'+this['id'],_0x19b613['setAttribute']('type','application/x-shockwave-flash'),_0x19b613['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x19b613['setAttribute']('width','0'),_0x19b613['setAttribute']('height','0'),_0x8a7379['movie']=_0x424071+'?x='+(Date['now']?Date['now']():+new Date()),_0x8a7379['flashvars']=_0x4cf367['join']('&amp;
');
for(_0x1d8c3e in _0x8a7379)_0x4cf367=document['createElement']('param'),_0x4cf367['setAttribute']('name',_0x1d8c3e),_0x4cf367['setAttribute']('value',_0x8a7379[_0x1d8c3e]),_0x19b613['appendChild'](_0x4cf367);
_0x2ee98e['outerHTML']=_0x19b613['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x2ee98e=document['createElement']('embed'),_0x2ee98e['id']='jukebox-flashstream-'+this['id'],_0x2ee98e['setAttribute']('type','application/x-shockwave-flash'),_0x2ee98e['setAttribute']('width','100'),_0x2ee98e['setAttribute']('height','100'),_0x8a7379['play']=!0x1,_0x8a7379['loop']=!0x1,_0x8a7379['src']=_0x424071+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x1d8c3e in _0x8a7379)_0x2ee98e['setAttribute'](_0x1d8c3e,_0x8a7379[_0x1d8c3e]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x2ee98e),this['context']=_0x2ee98e;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x44680b=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x44680b,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x44680b-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x4ece2b,_0x3b033b){
if(null!==this['isPlaying']&&!0x0!==_0x3b033b)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x4ece2b,this['id']);
else{
var _0x49b967=this['settings']['spritemap'],_0x521fd2;
if(void 0x0!==_0x49b967[_0x4ece2b])_0x521fd2=_0x49b967[_0x4ece2b]['start'];
else{
if('number'===typeof _0x4ece2b){
_0x521fd2=_0x4ece2b;
for(var _0x5e54f0 in _0x49b967)if(_0x521fd2>=_0x49b967[_0x5e54f0]['start']&&_0x521fd2<=_0x49b967[_0x5e54f0]['end']){
_0x4ece2b=_0x5e54f0;
break;

}
}
}void 0x0!==_0x521fd2&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x49b967[_0x4ece2b])&&(this['isPlaying']=this['settings']['spritemap'][_0x4ece2b],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x521fd2));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x45668e){
_0x45668e='number'===typeof _0x45668e?_0x45668e:this['__lastPosition'];
if(null!==_0x45668e)return this['play'](_0x45668e),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x2bfc14){
return this['context']['volume']=_0x2bfc14,0.0001>Math['abs'](this['context']['volume']-_0x2bfc14)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x4da4da){
try{
return this['context']['currentTime']=_0x4da4da,!0x0;

}catch(_0x2c63b6){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x5a434a){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x5a434a),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x56428e){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x56428e):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x5bfcbf){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x29cdb2 in this['defaults'])this['settings'][_0x29cdb2]=this['defaults'][_0x29cdb2];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x5bfcbf)){
for(var _0x326799 in _0x5bfcbf)this['settings'][_0x326799]=_0x5bfcbf[_0x326799];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x4cc6c5=window['Audio']&&new Audio();
if(_0x4cc6c5&&_0x4cc6c5['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x352177=[{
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
}],_0x5a65c4,_0x455ad4,_0x1fa1ca=0x0,_0x540de9=_0x352177['length'];
_0x1fa1ca<_0x540de9;
_0x1fa1ca++)if(_0x455ad4=_0x352177[_0x1fa1ca]['e'],_0x352177[_0x1fa1ca]['m']['length']&&'object'===typeof _0x352177[_0x1fa1ca]['m']){
for(var _0x383451=0x0,_0x53c3a3=_0x352177[_0x1fa1ca]['m']['length'];
_0x383451<_0x53c3a3;
_0x383451++)if(_0x5a65c4=_0x352177[_0x1fa1ca]['m'][_0x383451],''!==_0x4cc6c5['canPlayType'](_0x5a65c4)){
this['codecs'][_0x455ad4]=_0x5a65c4;
break;

}else this['codecs'][_0x455ad4]||(this['codecs'][_0x455ad4]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x4cc6c5['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x4cc6c5['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x147011){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x3a1ac3){
return this['__players']&&void 0x0!==this['__players'][_0x3a1ac3]?this['__players'][_0x3a1ac3]:null;

},'__getClone':function(_0x2fb709,_0xb7099){
for(var _0x5b9dfd in this['__clones']){
var _0x394afe=this['__clones'][_0x5b9dfd];
if(null===_0x394afe['isPlaying']&&_0x394afe['origin']===_0x2fb709)return _0x394afe;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0xb7099)){
_0x5b9dfd={

};
for(var _0x2dd63a in _0xb7099)_0x5b9dfd[_0x2dd63a]=_0xb7099[_0x2dd63a];
return _0x5b9dfd['autoplay']=!0x1,_0x2dd63a=new jukebox['Player'](_0x5b9dfd,_0x2fb709),_0x2dd63a['isClone']=!0x0,_0x2dd63a['wasReady']=!0x1,this['__clones'][_0x2dd63a['id']]=_0x2dd63a;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x57a3e0=this['__queue'][0x0],_0x2b9dd5=this['__getPlayerById'](_0x57a3e0['origin']);
if(null!==_0x2b9dd5){
var _0x432b6b=this['__getClone'](_0x57a3e0['origin'],_0x2b9dd5['settings']);
null!==_0x432b6b&&(!0x0===this['features']['volume']&&(_0x2b9dd5=this['__players'][_0x57a3e0['origin']])&&_0x432b6b['setVolume'](_0x2b9dd5['getVolume']()),this['add'](_0x432b6b),_0x432b6b['play'](_0x57a3e0['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x432b6b in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x57a3e0=this['__queue'][0x0],_0x2b9dd5=this['__getPlayerById'](_0x57a3e0['origin']),null!==_0x2b9dd5&&_0x2b9dd5['play'](_0x57a3e0['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x57a3e0=this['__players'][_0x432b6b],_0x2b9dd5=_0x57a3e0['getCurrentTime']()||0x0,_0x57a3e0['isPlaying']&&!0x1===_0x57a3e0['wasReady']?_0x57a3e0['wasReady']=_0x57a3e0['setCurrentTime'](_0x57a3e0['isPlaying']['start']):_0x57a3e0['isPlaying']&&!0x0===_0x57a3e0['wasReady']?_0x2b9dd5>_0x57a3e0['isPlaying']['end']&&(!0x0===_0x57a3e0['isPlaying']['loop']?_0x57a3e0['play'](_0x57a3e0['isPlaying']['start'],!0x0):_0x57a3e0['stop']()):_0x57a3e0['isClone']&&null===_0x57a3e0['isPlaying']?this['remove'](_0x57a3e0):void 0x0!==_0x57a3e0['backgroundMusic']&&null===_0x57a3e0['isPlaying']&&_0x2b9dd5>_0x57a3e0['backgroundMusic']['end']&&_0x57a3e0['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x46097d){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x46097d)&&(_0x46097d=[_0x46097d]);
for(var _0x9c4d27=0x0,_0x48b7bf=_0x46097d['length'];
_0x9c4d27<_0x48b7bf;
_0x9c4d27++){
var _0x578f8a=_0x46097d[_0x9c4d27],_0x1ef787=_0x578f8a['match'](/\.([^\.]*)$/)[0x1];
if(_0x1ef787&&this['codecs'][_0x1ef787])return _0x578f8a;

}return null;

},'add':function(_0x6ad6b7){
return _0x6ad6b7 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x6ad6b7['id']]?(this['__playersLength']++,this['__players'][_0x6ad6b7['id']]=_0x6ad6b7,!0x0):!0x1;

},'remove':function(_0x14067a){
return _0x14067a instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x14067a['id']]?(this['__playersLength']--,delete this['__players'][_0x14067a['id']],!0x0):!0x1;

},'addToQueue':function(_0x31d8d3,_0x25878a){
return('string'===typeof _0x31d8d3||'number'===typeof _0x31d8d3)&&void 0x0!==this['__players'][_0x25878a]?(this['__queue']['push']({
'pointer':_0x31d8d3,'origin':_0x25878a
}),!0x0):!0x1;

}
},(function(){
var _0x3effd1=function(){
this['init']();

};
_0x3effd1['prototype']={
'init':function(){
var _0x5ed9e5=this||_0x1b3e7;
return _0x5ed9e5['_counter']=0x3e8,_0x5ed9e5['_html5AudioPool']=[],_0x5ed9e5['html5PoolSize']=0xa,_0x5ed9e5['_codecs']={

},_0x5ed9e5['_howls']=[],_0x5ed9e5['_muted']=!0x1,_0x5ed9e5['_volume']=0x1,_0x5ed9e5['_canPlayEvent']='canplaythrough',_0x5ed9e5['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x5ed9e5['masterGain']=null,_0x5ed9e5['noAudio']=!0x1,_0x5ed9e5['usingWebAudio']=!0x0,_0x5ed9e5['autoSuspend']=!0x1,_0x5ed9e5['ctx']=null,_0x5ed9e5['autoUnlock']=!0x0,_0x5ed9e5['_setup'](),_0x5ed9e5;

},'volume':function(_0x1405aa){
var _0x51f2d7=this||_0x1b3e7;
_0x1405aa=parseFloat(_0x1405aa),_0x51f2d7['ctx']||_0x3c20db();
if('undefined'!==typeof _0x1405aa&&0x0<=_0x1405aa&&0x1>=_0x1405aa){
_0x51f2d7['_volume']=_0x1405aa;
if(_0x51f2d7['_muted'])return _0x51f2d7;
_0x51f2d7['usingWebAudio']&&_0x51f2d7['masterGain']['gain']['setValueAtTime'](_0x1405aa,_0x1b3e7['ctx']['currentTime']);
for(var _0x2110e9=0x0;
_0x2110e9<_0x51f2d7['_howls']['length'];
_0x2110e9++)if(!_0x51f2d7['_howls'][_0x2110e9]['_webAudio'])for(var _0x2ee2e9=_0x51f2d7['_howls'][_0x2110e9]['_getSoundIds'](),_0x15e472=0x0;
_0x15e472<_0x2ee2e9['length'];
_0x15e472++){
var _0x377059=_0x51f2d7['_howls'][_0x2110e9]['_soundById'](_0x2ee2e9[_0x15e472]);
_0x377059&&_0x377059['_node']&&(_0x377059['_node']['volume']=_0x377059['_volume']*_0x1405aa);

}return _0x51f2d7;

}return _0x51f2d7['_volume'];

},'mute':function(_0x2a8e1a){
var _0x3cd9f0=this||_0x1b3e7;
_0x3cd9f0['ctx']||_0x3c20db(),_0x3cd9f0['_muted']=_0x2a8e1a,_0x3cd9f0['usingWebAudio']&&_0x3cd9f0['masterGain']['gain']['setValueAtTime'](_0x2a8e1a?0x0:_0x3cd9f0['_volume'],_0x1b3e7['ctx']['currentTime']);
for(var _0x5276cb=0x0;
_0x5276cb<_0x3cd9f0['_howls']['length'];
_0x5276cb++)if(!_0x3cd9f0['_howls'][_0x5276cb]['_webAudio'])for(var _0x5ebe86=_0x3cd9f0['_howls'][_0x5276cb]['_getSoundIds'](),_0x4b6f85=0x0;
_0x4b6f85<_0x5ebe86['length'];
_0x4b6f85++){
var _0x4a9cf9=_0x3cd9f0['_howls'][_0x5276cb]['_soundById'](_0x5ebe86[_0x4b6f85]);
_0x4a9cf9&&_0x4a9cf9['_node']&&(_0x4a9cf9['_node']['muted']=_0x2a8e1a?!0x0:_0x4a9cf9['_muted']);

}return _0x3cd9f0;

},'stop':function(){
for(var _0x1d1dd9=this||_0x1b3e7,_0x1a6ac0=0x0;
_0x1a6ac0<_0x1d1dd9['_howls']['length'];
_0x1a6ac0++)_0x1d1dd9['_howls'][_0x1a6ac0]['stop']();
return _0x1d1dd9;

},'unload':function(){
for(var _0x4d06b2=this||_0x1b3e7,_0x843efd=_0x4d06b2['_howls']['length']-0x1;
0x0<=_0x843efd;
_0x843efd--)_0x4d06b2['_howls'][_0x843efd]['unload']();
return _0x4d06b2['usingWebAudio']&&_0x4d06b2['ctx']&&'undefined'!==typeof _0x4d06b2['ctx']['close']&&(_0x4d06b2['ctx']['close'](),_0x4d06b2['ctx']=null,_0x3c20db()),_0x4d06b2;

},'codecs':function(_0x2caba5){
return(this||_0x1b3e7)['_codecs'][_0x2caba5['replace'](/^x-/,'')];

},'_setup':function(){
var _0xead955=this||_0x1b3e7;
_0xead955['state']=_0xead955['ctx']?_0xead955['ctx']['state']||'suspended':'suspended',_0xead955['_autoSuspend']();
if(!_0xead955['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x6215f9=new Audio();
'undefined'===typeof _0x6215f9['oncanplaythrough']&&(_0xead955['_canPlayEvent']='canplay');

}catch(_0x568a95){
_0xead955['noAudio']=!0x0;

}else _0xead955['noAudio']=!0x0;

}try{
_0x6215f9=new Audio(),_0x6215f9['muted']&&(_0xead955['noAudio']=!0x0);

}catch(_0x366aa0){

}return _0xead955['noAudio']||_0xead955['_setupCodecs'](),_0xead955;

},'_setupCodecs':function(){
var _0x5abf3f=this||_0x1b3e7,_0x4d85d2=null;
try{
_0x4d85d2='undefined'!==typeof Audio?new Audio():null;

}catch(_0x5c68a7){
return _0x5abf3f;

}if(!_0x4d85d2||'function'!==typeof _0x4d85d2['canPlayType'])return _0x5abf3f;
var _0x1de414=_0x4d85d2['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0xbb943a=_0x5abf3f['_navigator']&&_0x5abf3f['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0xbb943a=_0xbb943a&&0x21>parseInt(_0xbb943a[0x0]['split']('/')[0x1],0xa);
return _0x5abf3f['_codecs']={
'mp3':!(_0xbb943a||!_0x1de414&&!_0x4d85d2['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x1de414,'opus':!!_0x4d85d2['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x4d85d2['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x4d85d2['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x4d85d2['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x4d85d2['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x4d85d2['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x4d85d2['canPlayType']('audio/x-m4a;
')||_0x4d85d2['canPlayType']('audio/m4a;
')||_0x4d85d2['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x4d85d2['canPlayType']('audio/x-m4b;
')||_0x4d85d2['canPlayType']('audio/m4b;
')||_0x4d85d2['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x4d85d2['canPlayType']('audio/x-mp4;
')||_0x4d85d2['canPlayType']('audio/mp4;
')||_0x4d85d2['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x4d85d2['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x4d85d2['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x4d85d2['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x4d85d2['canPlayType']('audio/x-flac;
')||_0x4d85d2['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x5abf3f;

},'_unlockAudio':function(){
var _0x945f0=this||_0x1b3e7;
if(!_0x945f0['_audioUnlocked']&&_0x945f0['ctx']){
_0x945f0['_audioUnlocked']=!0x1,_0x945f0['autoUnlock']=!0x1,!_0x945f0['_mobileUnloaded']&&0xac44!==_0x945f0['ctx']['sampleRate']&&(_0x945f0['_mobileUnloaded']=!0x0,_0x945f0['unload']()),_0x945f0['_scratchBuffer']=_0x945f0['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x518555=function(){
for(;
_0x945f0['_html5AudioPool']['length']<_0x945f0['html5PoolSize'];
)try{
var _0x474452=new Audio();
_0x474452['_unlocked']=!0x0,_0x945f0['_releaseHtml5Audio'](_0x474452);

}catch(_0xe30326){
_0x945f0['noAudio']=!0x0;
break;

}for(_0x474452=0x0;
_0x474452<_0x945f0['_howls']['length'];
_0x474452++)if(!_0x945f0['_howls'][_0x474452]['_webAudio'])for(var _0x322e90=_0x945f0['_howls'][_0x474452]['_getSoundIds'](),_0x51d3e6=0x0;
_0x51d3e6<_0x322e90['length'];
_0x51d3e6++){
var _0x566c51=_0x945f0['_howls'][_0x474452]['_soundById'](_0x322e90[_0x51d3e6]);
_0x566c51&&_0x566c51['_node']&&!_0x566c51['_node']['_unlocked']&&(_0x566c51['_node']['_unlocked']=!0x0,_0x566c51['_node']['load']());

}_0x945f0['_autoResume']();
var _0x21d8b2=_0x945f0['ctx']['createBufferSource']();
_0x21d8b2['buffer']=_0x945f0['_scratchBuffer'],_0x21d8b2['connect'](_0x945f0['ctx']['destination']),'undefined'===typeof _0x21d8b2['start']?_0x21d8b2['noteOn'](0x0):_0x21d8b2['start'](0x0),'function'===typeof _0x945f0['ctx']['resume']&&_0x945f0['ctx']['resume'](),_0x21d8b2['onended']=function(){
_0x21d8b2['disconnect'](0x0),_0x945f0['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x518555,!0x0),document['removeEventListener']('touchend',_0x518555,!0x0),document['removeEventListener']('click',_0x518555,!0x0);
for(var _0x978eb0=0x0;
_0x978eb0<_0x945f0['_howls']['length'];
_0x978eb0++)_0x945f0['_howls'][_0x978eb0]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x518555,!0x0),document['addEventListener']('touchend',_0x518555,!0x0),document['addEventListener']('click',_0x518555,!0x0),_0x945f0;

}
},'_obtainHtml5Audio':function(){
var _0x3a6b35=this||_0x1b3e7;
if(_0x3a6b35['_html5AudioPool']['length'])return _0x3a6b35['_html5AudioPool']['pop']();
return(_0x3a6b35=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x3a6b35 instanceof Promise||'function'===typeof _0x3a6b35['then'])&&_0x3a6b35['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x33a5fc){
var _0x461f4c=this||_0x1b3e7;
return _0x33a5fc['_unlocked']&&_0x461f4c['_html5AudioPool']['push'](_0x33a5fc),_0x461f4c;

},'_autoSuspend':function(){
var _0x295527=this;
if(_0x295527['autoSuspend']&&_0x295527['ctx']&&'undefined'!==typeof _0x295527['ctx']['suspend']&&_0x1b3e7['usingWebAudio']){
for(var _0x4a3dd8=0x0;
_0x4a3dd8<_0x295527['_howls']['length'];
_0x4a3dd8++)if(_0x295527['_howls'][_0x4a3dd8]['_webAudio']){
for(var _0x5a34ca=0x0;
_0x5a34ca<_0x295527['_howls'][_0x4a3dd8]['_sounds']['length'];
_0x5a34ca++)if(!_0x295527['_howls'][_0x4a3dd8]['_sounds'][_0x5a34ca]['_paused'])return _0x295527;

}return _0x295527['_suspendTimer']&&clearTimeout(_0x295527['_suspendTimer']),_0x295527['_suspendTimer']=setTimeout(function(){
if(_0x295527['autoSuspend']){
_0x295527['_suspendTimer']=null,_0x295527['state']='suspending';
var _0x31d943=function(){
_0x295527['state']='suspended',_0x295527['_resumeAfterSuspend']&&(delete _0x295527['_resumeAfterSuspend'],_0x295527['_autoResume']());

};
_0x295527['ctx']['suspend']()['then'](_0x31d943,_0x31d943);

}
},0x7530),_0x295527;

}
},'_autoResume':function(){
var _0x139d3e=this;
if(_0x139d3e['ctx']&&'undefined'!==typeof _0x139d3e['ctx']['resume']&&_0x1b3e7['usingWebAudio'])return'running'===_0x139d3e['state']&&'interrupted'!==_0x139d3e['ctx']['state']&&_0x139d3e['_suspendTimer']?(clearTimeout(_0x139d3e['_suspendTimer']),_0x139d3e['_suspendTimer']=null):'suspended'===_0x139d3e['state']||'running'===_0x139d3e['state']&&'interrupted'===_0x139d3e['ctx']['state']?(_0x139d3e['ctx']['resume']()['then'](function(){
_0x139d3e['state']='running';
for(var _0x1a4783=0x0;
_0x1a4783<_0x139d3e['_howls']['length'];
_0x1a4783++)_0x139d3e['_howls'][_0x1a4783]['_emit']('resume');

}),_0x139d3e['_suspendTimer']&&(clearTimeout(_0x139d3e['_suspendTimer']),_0x139d3e['_suspendTimer']=null)):'suspending'===_0x139d3e['state']&&(_0x139d3e['_resumeAfterSuspend']=!0x0),_0x139d3e;

}
};
var _0x1b3e7=new _0x3effd1(),_0x1d1b02=function(_0x15a9bd){
!_0x15a9bd['src']||0x0===_0x15a9bd['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x15a9bd);

};
_0x1d1b02['prototype']={
'init':function(_0x34cf75){
var _0x52ae1c=this;
return _0x1b3e7['ctx']||_0x3c20db(),_0x52ae1c['_autoplay']=_0x34cf75['autoplay']||!0x1,_0x52ae1c['_format']='string'!==typeof _0x34cf75['format']?_0x34cf75['format']:[_0x34cf75['format']],_0x52ae1c['_html5']=_0x34cf75['html5']||!0x1,_0x52ae1c['_muted']=_0x34cf75['mute']||!0x1,_0x52ae1c['_loop']=_0x34cf75['loop']||!0x1,_0x52ae1c['_pool']=_0x34cf75['pool']||0x5,_0x52ae1c['_preload']='boolean'===typeof _0x34cf75['preload']||'metadata'===_0x34cf75['preload']?_0x34cf75['preload']:!0x0,_0x52ae1c['_rate']=_0x34cf75['rate']||0x1,_0x52ae1c['_sprite']=_0x34cf75['sprite']||{

},_0x52ae1c['_src']='string'!==typeof _0x34cf75['src']?_0x34cf75['src']:[_0x34cf75['src']],_0x52ae1c['_volume']=void 0x0!==_0x34cf75['volume']?_0x34cf75['volume']:0x1,_0x52ae1c['_xhr']={
'method':_0x34cf75['xhr']&&_0x34cf75['xhr']['method']?_0x34cf75['xhr']['method']:'GET','headers':_0x34cf75['xhr']&&_0x34cf75['xhr']['headers']?_0x34cf75['xhr']['headers']:null,'withCredentials':_0x34cf75['xhr']&&_0x34cf75['xhr']['withCredentials']?_0x34cf75['xhr']['withCredentials']:!0x1
},_0x52ae1c['_duration']=0x0,_0x52ae1c['_state']='unloaded',_0x52ae1c['_sounds']=[],_0x52ae1c['_endTimers']={

},_0x52ae1c['_queue']=[],_0x52ae1c['_playLock']=!0x1,_0x52ae1c['_onend']=_0x34cf75['onend']?[{
'fn':_0x34cf75['onend']
}]:[],_0x52ae1c['_onfade']=_0x34cf75['onfade']?[{
'fn':_0x34cf75['onfade']
}]:[],_0x52ae1c['_onload']=_0x34cf75['onload']?[{
'fn':_0x34cf75['onload']
}]:[],_0x52ae1c['_onloaderror']=_0x34cf75['onloaderror']?[{
'fn':_0x34cf75['onloaderror']
}]:[],_0x52ae1c['_onplayerror']=_0x34cf75['onplayerror']?[{
'fn':_0x34cf75['onplayerror']
}]:[],_0x52ae1c['_onpause']=_0x34cf75['onpause']?[{
'fn':_0x34cf75['onpause']
}]:[],_0x52ae1c['_onplay']=_0x34cf75['onplay']?[{
'fn':_0x34cf75['onplay']
}]:[],_0x52ae1c['_onstop']=_0x34cf75['onstop']?[{
'fn':_0x34cf75['onstop']
}]:[],_0x52ae1c['_onmute']=_0x34cf75['onmute']?[{
'fn':_0x34cf75['onmute']
}]:[],_0x52ae1c['_onvolume']=_0x34cf75['onvolume']?[{
'fn':_0x34cf75['onvolume']
}]:[],_0x52ae1c['_onrate']=_0x34cf75['onrate']?[{
'fn':_0x34cf75['onrate']
}]:[],_0x52ae1c['_onseek']=_0x34cf75['onseek']?[{
'fn':_0x34cf75['onseek']
}]:[],_0x52ae1c['_onunlock']=_0x34cf75['onunlock']?[{
'fn':_0x34cf75['onunlock']
}]:[],_0x52ae1c['_onresume']=[],_0x52ae1c['_webAudio']=_0x1b3e7['usingWebAudio']&&!_0x52ae1c['_html5'],'undefined'!==typeof _0x1b3e7['ctx']&&_0x1b3e7['ctx']&&_0x1b3e7['autoUnlock']&&_0x1b3e7['_unlockAudio'](),_0x1b3e7['_howls']['push'](_0x52ae1c),_0x52ae1c['_autoplay']&&_0x52ae1c['_queue']['push']({
'event':'play','action':function(){
_0x52ae1c['play']();

}
}),_0x52ae1c['_preload']&&'none'!==_0x52ae1c['_preload']&&_0x52ae1c['load'](),_0x52ae1c;

},'load':function(){
var _0x461458=null;
if(_0x1b3e7['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x4a8aad=0x0;
_0x4a8aad<this['_src']['length'];
_0x4a8aad++){
var _0xe573b6,_0x3a0a95;
if(this['_format']&&this['_format'][_0x4a8aad])_0xe573b6=this['_format'][_0x4a8aad];
else{
_0x3a0a95=this['_src'][_0x4a8aad];
if('string'!==typeof _0x3a0a95){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0xe573b6=/^data:audio\/([^;
,]+);
/i['exec'](_0x3a0a95))||(_0xe573b6=/\.([^.]+)$/['exec'](_0x3a0a95['split']('?',0x1)[0x0])),_0xe573b6&&(_0xe573b6=_0xe573b6[0x1]['toLowerCase']());

}_0xe573b6||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0xe573b6&&_0x1b3e7['codecs'](_0xe573b6)){
_0x461458=this['_src'][_0x4a8aad];
break;

}
}if(_0x461458){
this['_src']=_0x461458,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x461458['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0xb6e2a1(this);
if(this['_webAudio']){
var _0x5c95ba=this,_0x5c6143=_0x5c95ba['_src'];
if(_0xff7bb1[_0x5c6143])_0x5c95ba['_duration']=_0xff7bb1[_0x5c6143]['duration'],_0x51577f(_0x5c95ba);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x5c6143)){
_0x461458=atob(_0x5c6143['split'](',')[0x1]),_0x4a8aad=new Uint8Array(_0x461458['length']);
for(_0xe573b6=0x0;
_0xe573b6<_0x461458['length'];
++_0xe573b6)_0x4a8aad[_0xe573b6]=_0x461458['charCodeAt'](_0xe573b6);
_0x4a7908(_0x4a8aad['buffer'],_0x5c95ba);

}else{
var _0x136b1c=new XMLHttpRequest();
_0x136b1c['open'](_0x5c95ba['_xhr']['method'],_0x5c6143,!0x0),_0x136b1c['withCredentials']=_0x5c95ba['_xhr']['withCredentials'],_0x136b1c['responseType']='arraybuffer',_0x5c95ba['_xhr']['headers']&&Object['keys'](_0x5c95ba['_xhr']['headers'])['forEach'](function(_0x20cd6c){
_0x136b1c['setRequestHeader'](_0x20cd6c,_0x5c95ba['_xhr']['headers'][_0x20cd6c]);

}),_0x136b1c['onload']=function(){
var _0x3767ef=(_0x136b1c['status']+'')[0x0];
'0'!==_0x3767ef&&'2'!==_0x3767ef&&'3'!==_0x3767ef?_0x5c95ba['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x136b1c['status']+'.'):_0x4a7908(_0x136b1c['response'],_0x5c95ba);

},_0x136b1c['onerror']=function(){
_0x5c95ba['_webAudio']&&(_0x5c95ba['_html5']=!0x0,_0x5c95ba['_webAudio']=!0x1,_0x5c95ba['_sounds']=[],delete _0xff7bb1[_0x5c6143],_0x5c95ba['load']());

};
try{
_0x136b1c['send']();

}catch(_0x40e8fe){
_0x136b1c['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x875b10,_0x1ccd5b){
var _0x378217=this,_0x227df1=null;
if('number'===typeof _0x875b10)_0x227df1=_0x875b10,_0x875b10=null;
else{
if('string'===typeof _0x875b10&&'loaded'===_0x378217['_state']&&!_0x378217['_sprite'][_0x875b10])return null;
if('undefined'===typeof _0x875b10&&(_0x875b10='__default',!_0x378217['_playLock'])){
for(var _0x42b1de=0x0,_0x2b1fc7=0x0;
_0x2b1fc7<_0x378217['_sounds']['length'];
_0x2b1fc7++)_0x378217['_sounds'][_0x2b1fc7]['_paused']&&!_0x378217['_sounds'][_0x2b1fc7]['_ended']&&(_0x42b1de++,_0x227df1=_0x378217['_sounds'][_0x2b1fc7]['_id']);
0x1===_0x42b1de?_0x875b10=null:_0x227df1=null;

}
}var _0x17ab41=_0x227df1?_0x378217['_soundById'](_0x227df1):_0x378217['_inactiveSound']();
if(!_0x17ab41)return null;
_0x227df1&&!_0x875b10&&(_0x875b10=_0x17ab41['_sprite']||'__default');
if('loaded'!==_0x378217['_state']){
_0x17ab41['_sprite']=_0x875b10,_0x17ab41['_ended']=!0x1;
var _0x446dee=_0x17ab41['_id'];
return _0x378217['_queue']['push']({
'event':'play','action':function(){
_0x378217['play'](_0x446dee);

}
}),_0x446dee;

}if(_0x227df1&&!_0x17ab41['_paused'])return _0x1ccd5b||_0x378217['_loadQueue']('play'),_0x17ab41['_id'];
_0x378217['_webAudio']&&_0x1b3e7['_autoResume']();
var _0x31cefb=Math['max'](0x0,0x0<_0x17ab41['_seek']?_0x17ab41['_seek']:_0x378217['_sprite'][_0x875b10][0x0]/0x3e8),_0x3d92b2=Math['max'](0x0,(_0x378217['_sprite'][_0x875b10][0x0]+_0x378217['_sprite'][_0x875b10][0x1])/0x3e8-_0x31cefb),_0x5f43ba=0x3e8*_0x3d92b2/Math['abs'](_0x17ab41['_rate']),_0x4c29e8=_0x378217['_sprite'][_0x875b10][0x0]/0x3e8,_0x177eed=(_0x378217['_sprite'][_0x875b10][0x0]+_0x378217['_sprite'][_0x875b10][0x1])/0x3e8;
_0x17ab41['_sprite']=_0x875b10,_0x17ab41['_ended']=!0x1;
var _0x3e8569=function(){
_0x17ab41['_paused']=!0x1,_0x17ab41['_seek']=_0x31cefb,_0x17ab41['_start']=_0x4c29e8,_0x17ab41['_stop']=_0x177eed,_0x17ab41['_loop']=!(!_0x17ab41['_loop']&&!_0x378217['_sprite'][_0x875b10][0x2]);

};
if(_0x31cefb>=_0x177eed)_0x378217['_ended'](_0x17ab41);
else{
var _0x5202fb=_0x17ab41['_node'];
if(_0x378217['_webAudio'])_0x227df1=function(){
_0x378217['_playLock']=!0x1,_0x3e8569(),_0x378217['_refreshBuffer'](_0x17ab41),_0x5202fb['gain']['setValueAtTime'](_0x17ab41['_muted']||_0x378217['_muted']?0x0:_0x17ab41['_volume'],_0x1b3e7['ctx']['currentTime']),_0x17ab41['_playStart']=_0x1b3e7['ctx']['currentTime'],'undefined'===typeof _0x5202fb['bufferSource']['start']?_0x17ab41['_loop']?_0x5202fb['bufferSource']['noteGrainOn'](0x0,_0x31cefb,0x15180):_0x5202fb['bufferSource']['noteGrainOn'](0x0,_0x31cefb,_0x3d92b2):_0x17ab41['_loop']?_0x5202fb['bufferSource']['start'](0x0,_0x31cefb,0x15180):_0x5202fb['bufferSource']['start'](0x0,_0x31cefb,_0x3d92b2),Infinity!==_0x5f43ba&&(_0x378217['_endTimers'][_0x17ab41['_id']]=setTimeout(_0x378217['_ended']['bind'](_0x378217,_0x17ab41),_0x5f43ba)),_0x1ccd5b||setTimeout(function(){
_0x378217['_emit']('play',_0x17ab41['_id']),_0x378217['_loadQueue']();

},0x0);

},'running'===_0x1b3e7['state']&&'interrupted'!==_0x1b3e7['ctx']['state']?_0x227df1():(_0x378217['_playLock']=!0x0,_0x378217['once']('resume',_0x227df1),_0x378217['_clearTimer'](_0x17ab41['_id']));
else{
var _0xc3cedb=function(){
_0x5202fb['currentTime']=_0x31cefb,_0x5202fb['muted']=_0x17ab41['_muted']||_0x378217['_muted']||_0x1b3e7['_muted']||_0x5202fb['muted'],_0x5202fb['volume']=_0x17ab41['_volume']*_0x1b3e7['volume'](),_0x5202fb['playbackRate']=_0x17ab41['_rate'];
try{
var _0x1be62a=_0x5202fb['play']();
_0x1be62a&&'undefined'!==typeof Promise&&(_0x1be62a instanceof Promise||'function'===typeof _0x1be62a['then'])?(_0x378217['_playLock']=!0x0,_0x3e8569(),_0x1be62a['then'](function(){
_0x378217['_playLock']=!0x1,_0x5202fb['_unlocked']=!0x0,_0x1ccd5b||(_0x378217['_emit']('play',_0x17ab41['_id']),_0x378217['_loadQueue']());

})['catch'](function(){
_0x378217['_playLock']=!0x1,_0x378217['_emit']('playerror',_0x17ab41['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x17ab41['_ended']=!0x0,_0x17ab41['_paused']=!0x0;

})):_0x1ccd5b||(_0x378217['_playLock']=!0x1,_0x3e8569(),_0x378217['_emit']('play',_0x17ab41['_id']),_0x378217['_loadQueue']()),_0x5202fb['playbackRate']=_0x17ab41['_rate'],_0x5202fb['paused']?_0x378217['_emit']('playerror',_0x17ab41['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x875b10||_0x17ab41['_loop']?_0x378217['_endTimers'][_0x17ab41['_id']]=setTimeout(_0x378217['_ended']['bind'](_0x378217,_0x17ab41),_0x5f43ba):(_0x378217['_endTimers'][_0x17ab41['_id']]=function(){
_0x378217['_ended'](_0x17ab41),_0x5202fb['removeEventListener']('ended',_0x378217['_endTimers'][_0x17ab41['_id']],!0x1);

},_0x5202fb['addEventListener']('ended',_0x378217['_endTimers'][_0x17ab41['_id']],!0x1));

}catch(_0x65a38c){
_0x378217['_emit']('playerror',_0x17ab41['_id'],_0x65a38c);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x5202fb['src']&&(_0x5202fb['src']=_0x378217['_src'],_0x5202fb['load']()),_0x227df1=window&&window['ejecta']||!_0x5202fb['readyState']&&_0x1b3e7['_navigator']['isCocoonJS'];
if(0x3<=_0x5202fb['readyState']||_0x227df1)_0xc3cedb();
else{
_0x378217['_playLock']=!0x0;
var _0x575785=function(){
_0xc3cedb(),_0x5202fb['removeEventListener'](_0x1b3e7['_canPlayEvent'],_0x575785,!0x1);

};
_0x5202fb['addEventListener'](_0x1b3e7['_canPlayEvent'],_0x575785,!0x1),_0x378217['_clearTimer'](_0x17ab41['_id']);

}
}return _0x17ab41['_id'];

}
},'pause':function(_0x51e49b,_0x3f76be){
var _0x4420dc=this;
if('loaded'!==_0x4420dc['_state']||_0x4420dc['_playLock'])return _0x4420dc['_queue']['push']({
'event':'pause','action':function(){
_0x4420dc['pause'](_0x51e49b);

}
}),_0x4420dc;
for(var _0x90ea00=_0x4420dc['_getSoundIds'](_0x51e49b),_0x1d938f=0x0;
_0x1d938f<_0x90ea00['length'];
_0x1d938f++){
_0x4420dc['_clearTimer'](_0x90ea00[_0x1d938f]);
var _0x4dbebd=_0x4420dc['_soundById'](_0x90ea00[_0x1d938f]);
if(_0x4dbebd&&!_0x4dbebd['_paused']&&(_0x4dbebd['_seek']=_0x4420dc['seek'](_0x90ea00[_0x1d938f]),_0x4dbebd['_rateSeek']=0x0,_0x4dbebd['_paused']=!0x0,_0x4420dc['_stopFade'](_0x90ea00[_0x1d938f]),_0x4dbebd['_node'])){
if(_0x4420dc['_webAudio']){
if(!_0x4dbebd['_node']['bufferSource'])continue;
'undefined'===typeof _0x4dbebd['_node']['bufferSource']['stop']?_0x4dbebd['_node']['bufferSource']['noteOff'](0x0):_0x4dbebd['_node']['bufferSource']['stop'](0x0),_0x4420dc['_cleanBuffer'](_0x4dbebd['_node']);

}else(!isNaN(_0x4dbebd['_node']['duration'])||Infinity===_0x4dbebd['_node']['duration'])&&_0x4dbebd['_node']['pause']();

}_0x3f76be||_0x4420dc['_emit']('pause',_0x4dbebd?_0x4dbebd['_id']:null);

}return _0x4420dc;

},'stop':function(_0x49ef66,_0x5785e9){
var _0x117e85=this;
if('loaded'!==_0x117e85['_state']||_0x117e85['_playLock'])return _0x117e85['_queue']['push']({
'event':'stop','action':function(){
_0x117e85['stop'](_0x49ef66);

}
}),_0x117e85;
for(var _0x52208c=_0x117e85['_getSoundIds'](_0x49ef66),_0x4194bb=0x0;
_0x4194bb<_0x52208c['length'];
_0x4194bb++){
_0x117e85['_clearTimer'](_0x52208c[_0x4194bb]);
var _0x320393=_0x117e85['_soundById'](_0x52208c[_0x4194bb]);
if(_0x320393){
_0x320393['_seek']=_0x320393['_start']||0x0,_0x320393['_rateSeek']=0x0,_0x320393['_paused']=!0x0,_0x320393['_ended']=!0x0,_0x117e85['_stopFade'](_0x52208c[_0x4194bb]);
if(_0x320393['_node']){
if(_0x117e85['_webAudio'])_0x320393['_node']['bufferSource']&&('undefined'===typeof _0x320393['_node']['bufferSource']['stop']?_0x320393['_node']['bufferSource']['noteOff'](0x0):_0x320393['_node']['bufferSource']['stop'](0x0),_0x117e85['_cleanBuffer'](_0x320393['_node']));
else{
if(!isNaN(_0x320393['_node']['duration'])||Infinity===_0x320393['_node']['duration'])_0x320393['_node']['currentTime']=_0x320393['_start']||0x0,_0x320393['_node']['pause'](),Infinity===_0x320393['_node']['duration']&&_0x117e85['_clearSound'](_0x320393['_node']);

}
}_0x5785e9||_0x117e85['_emit']('stop',_0x320393['_id']);

}
}return _0x117e85;

},'mute':function(_0x58c8e8,_0x5a91b4){
var _0x471a26=this;
if('loaded'!==_0x471a26['_state']||_0x471a26['_playLock'])return _0x471a26['_queue']['push']({
'event':'mute','action':function(){
_0x471a26['mute'](_0x58c8e8,_0x5a91b4);

}
}),_0x471a26;
if('undefined'===typeof _0x5a91b4){
if('boolean'===typeof _0x58c8e8)_0x471a26['_muted']=_0x58c8e8;
else return _0x471a26['_muted'];

}for(var _0x158bcd=_0x471a26['_getSoundIds'](_0x5a91b4),_0x4733ea=0x0;
_0x4733ea<_0x158bcd['length'];
_0x4733ea++){
var _0x62f6a1=_0x471a26['_soundById'](_0x158bcd[_0x4733ea]);
_0x62f6a1&&(_0x62f6a1['_muted']=_0x58c8e8,_0x62f6a1['_interval']&&_0x471a26['_stopFade'](_0x62f6a1['_id']),_0x471a26['_webAudio']&&_0x62f6a1['_node']?_0x62f6a1['_node']['gain']['setValueAtTime'](_0x58c8e8?0x0:_0x62f6a1['_volume'],_0x1b3e7['ctx']['currentTime']):_0x62f6a1['_node']&&(_0x62f6a1['_node']['muted']=_0x1b3e7['_muted']?!0x0:_0x58c8e8),_0x471a26['_emit']('mute',_0x62f6a1['_id']));

}return _0x471a26;

},'volume':function(){
var _0x3e63aa=this,_0x5dcba6=arguments,_0xccc4d6,_0x10a175;
if(0x0===_0x5dcba6['length'])return _0x3e63aa['_volume'];
0x1===_0x5dcba6['length']||0x2===_0x5dcba6['length']&&'undefined'===typeof _0x5dcba6[0x1]?0x0<=_0x3e63aa['_getSoundIds']()['indexOf'](_0x5dcba6[0x0])?_0x10a175=parseInt(_0x5dcba6[0x0],0xa):_0xccc4d6=parseFloat(_0x5dcba6[0x0]):0x2<=_0x5dcba6['length']&&(_0xccc4d6=parseFloat(_0x5dcba6[0x0]),_0x10a175=parseInt(_0x5dcba6[0x1],0xa));
var _0x4ae2eb;
if('undefined'!==typeof _0xccc4d6&&0x0<=_0xccc4d6&&0x1>=_0xccc4d6){
if('loaded'!==_0x3e63aa['_state']||_0x3e63aa['_playLock'])return _0x3e63aa['_queue']['push']({
'event':'volume','action':function(){
_0x3e63aa['volume']['apply'](_0x3e63aa,_0x5dcba6);

}
}),_0x3e63aa;
'undefined'===typeof _0x10a175&&(_0x3e63aa['_volume']=_0xccc4d6),_0x10a175=_0x3e63aa['_getSoundIds'](_0x10a175);
for(var _0x362af6=0x0;
_0x362af6<_0x10a175['length'];
_0x362af6++)if(_0x4ae2eb=_0x3e63aa['_soundById'](_0x10a175[_0x362af6]))_0x4ae2eb['_volume']=_0xccc4d6,_0x5dcba6[0x2]||_0x3e63aa['_stopFade'](_0x10a175[_0x362af6]),_0x3e63aa['_webAudio']&&_0x4ae2eb['_node']&&!_0x4ae2eb['_muted']?_0x4ae2eb['_node']['gain']['setValueAtTime'](_0xccc4d6,_0x1b3e7['ctx']['currentTime']):_0x4ae2eb['_node']&&!_0x4ae2eb['_muted']&&(_0x4ae2eb['_node']['volume']=_0xccc4d6*_0x1b3e7['volume']()),_0x3e63aa['_emit']('volume',_0x4ae2eb['_id']);

}else return(_0x4ae2eb=_0x10a175?_0x3e63aa['_soundById'](_0x10a175):_0x3e63aa['_sounds'][0x0])?_0x4ae2eb['_volume']:0x0;
return _0x3e63aa;

},'fade':function(_0x5d9cce,_0x7322bc,_0x32bd26,_0x3c03b0){
var _0x4c6c35=this;
if('loaded'!==_0x4c6c35['_state']||_0x4c6c35['_playLock'])return _0x4c6c35['_queue']['push']({
'event':'fade','action':function(){
_0x4c6c35['fade'](_0x5d9cce,_0x7322bc,_0x32bd26,_0x3c03b0);

}
}),_0x4c6c35;
_0x5d9cce=Math['min'](Math['max'](0x0,parseFloat(_0x5d9cce)),0x1),_0x7322bc=Math['min'](Math['max'](0x0,parseFloat(_0x7322bc)),0x1),_0x32bd26=parseFloat(_0x32bd26),_0x4c6c35['volume'](_0x5d9cce,_0x3c03b0);
for(var _0x5324bf=_0x4c6c35['_getSoundIds'](_0x3c03b0),_0x2eff56=0x0;
_0x2eff56<_0x5324bf['length'];
_0x2eff56++){
var _0x558f45=_0x4c6c35['_soundById'](_0x5324bf[_0x2eff56]);
if(_0x558f45){
_0x3c03b0||_0x4c6c35['_stopFade'](_0x5324bf[_0x2eff56]);
if(_0x4c6c35['_webAudio']&&!_0x558f45['_muted']){
var _0x4b8df1=_0x1b3e7['ctx']['currentTime'],_0x596831=_0x4b8df1+_0x32bd26/0x3e8;
_0x558f45['_volume']=_0x5d9cce,_0x558f45['_node']['gain']['setValueAtTime'](_0x5d9cce,_0x4b8df1),_0x558f45['_node']['gain']['linearRampToValueAtTime'](_0x7322bc,_0x596831);

}_0x4c6c35['_startFadeInterval'](_0x558f45,_0x5d9cce,_0x7322bc,_0x32bd26,_0x5324bf[_0x2eff56],'undefined'===typeof _0x3c03b0);

}
}return _0x4c6c35;

},'_startFadeInterval':function(_0x3929b8,_0x44d726,_0x2a43d9,_0x398220,_0x2afab8,_0x45fb96){
var _0x2966b1=this,_0x515975=_0x44d726,_0x269446=_0x2a43d9-_0x44d726;
_0x2afab8=Math['abs'](_0x269446/0.01),_0x2afab8=Math['max'](0x4,0x0<_0x2afab8?_0x398220/_0x2afab8:_0x398220);
var _0x38ab34=Date['now']();
_0x3929b8['_fadeTo']=_0x2a43d9,_0x3929b8['_interval']=setInterval(function(){
var _0x794f26=(Date['now']()-_0x38ab34)/_0x398220;
_0x38ab34=Date['now'](),_0x515975+=_0x269446*_0x794f26,_0x515975=0x0>_0x269446?Math['max'](_0x2a43d9,_0x515975):Math['min'](_0x2a43d9,_0x515975),_0x515975=Math['round'](0x64*_0x515975)/0x64,_0x2966b1['_webAudio']?_0x3929b8['_volume']=_0x515975:_0x2966b1['volume'](_0x515975,_0x3929b8['_id'],!0x0),_0x45fb96&&(_0x2966b1['_volume']=_0x515975);
if(_0x2a43d9<_0x44d726&&_0x515975<=_0x2a43d9||_0x2a43d9>_0x44d726&&_0x515975>=_0x2a43d9)clearInterval(_0x3929b8['_interval']),_0x3929b8['_interval']=null,_0x3929b8['_fadeTo']=null,_0x2966b1['volume'](_0x2a43d9,_0x3929b8['_id']),_0x2966b1['_emit']('fade',_0x3929b8['_id']);

},_0x2afab8);

},'_stopFade':function(_0x58f799){
var _0x560c7a=this['_soundById'](_0x58f799);
return _0x560c7a&&_0x560c7a['_interval']&&(this['_webAudio']&&_0x560c7a['_node']['gain']['cancelScheduledValues'](_0x1b3e7['ctx']['currentTime']),clearInterval(_0x560c7a['_interval']),_0x560c7a['_interval']=null,this['volume'](_0x560c7a['_fadeTo'],_0x58f799),_0x560c7a['_fadeTo']=null,this['_emit']('fade',_0x58f799)),this;

},'loop':function(){
var _0x5b7acd=arguments,_0x447dc6,_0x15cf43;
if(0x0===_0x5b7acd['length'])return this['_loop'];
if(0x1===_0x5b7acd['length']){
if('boolean'===typeof _0x5b7acd[0x0])this['_loop']=_0x447dc6=_0x5b7acd[0x0];
else return(_0x5b7acd=this['_soundById'](parseInt(_0x5b7acd[0x0],0xa)))?_0x5b7acd['_loop']:!0x1;

}else 0x2===_0x5b7acd['length']&&(_0x447dc6=_0x5b7acd[0x0],_0x15cf43=parseInt(_0x5b7acd[0x1],0xa));
_0x15cf43=this['_getSoundIds'](_0x15cf43);
for(var _0x4ede5d=0x0;
_0x4ede5d<_0x15cf43['length'];
_0x4ede5d++)if(_0x5b7acd=this['_soundById'](_0x15cf43[_0x4ede5d])){
if(_0x5b7acd['_loop']=_0x447dc6,this['_webAudio']&&_0x5b7acd['_node']&&_0x5b7acd['_node']['bufferSource']&&(_0x5b7acd['_node']['bufferSource']['loop']=_0x447dc6))_0x5b7acd['_node']['bufferSource']['loopStart']=_0x5b7acd['_start']||0x0,_0x5b7acd['_node']['bufferSource']['loopEnd']=_0x5b7acd['_stop'];

}return this;

},'rate':function(){
var _0xbb315=this,_0x50b151=arguments,_0x1c9d59,_0x4d55ee;
0x0===_0x50b151['length']?_0x4d55ee=_0xbb315['_sounds'][0x0]['_id']:0x1===_0x50b151['length']?0x0<=_0xbb315['_getSoundIds']()['indexOf'](_0x50b151[0x0])?_0x4d55ee=parseInt(_0x50b151[0x0],0xa):_0x1c9d59=parseFloat(_0x50b151[0x0]):0x2===_0x50b151['length']&&(_0x1c9d59=parseFloat(_0x50b151[0x0]),_0x4d55ee=parseInt(_0x50b151[0x1],0xa));
var _0x24ffcd;
if('number'===typeof _0x1c9d59){
if('loaded'!==_0xbb315['_state']||_0xbb315['_playLock'])return _0xbb315['_queue']['push']({
'event':'rate','action':function(){
_0xbb315['rate']['apply'](_0xbb315,_0x50b151);

}
}),_0xbb315;
'undefined'===typeof _0x4d55ee&&(_0xbb315['_rate']=_0x1c9d59),_0x4d55ee=_0xbb315['_getSoundIds'](_0x4d55ee);
for(var _0x3efd29=0x0;
_0x3efd29<_0x4d55ee['length'];
_0x3efd29++)if(_0x24ffcd=_0xbb315['_soundById'](_0x4d55ee[_0x3efd29])){
_0xbb315['playing'](_0x4d55ee[_0x3efd29])&&(_0x24ffcd['_rateSeek']=_0xbb315['seek'](_0x4d55ee[_0x3efd29]),_0x24ffcd['_playStart']=_0xbb315['_webAudio']?_0x1b3e7['ctx']['currentTime']:_0x24ffcd['_playStart']),_0x24ffcd['_rate']=_0x1c9d59,_0xbb315['_webAudio']&&_0x24ffcd['_node']&&_0x24ffcd['_node']['bufferSource']?_0x24ffcd['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x1c9d59,_0x1b3e7['ctx']['currentTime']):_0x24ffcd['_node']&&(_0x24ffcd['_node']['playbackRate']=_0x1c9d59);
var _0x3909a9=_0xbb315['seek'](_0x4d55ee[_0x3efd29]),_0x3909a9=0x3e8*((_0xbb315['_sprite'][_0x24ffcd['_sprite']][0x0]+_0xbb315['_sprite'][_0x24ffcd['_sprite']][0x1])/0x3e8-_0x3909a9)/Math['abs'](_0x24ffcd['_rate']);
if(_0xbb315['_endTimers'][_0x4d55ee[_0x3efd29]]||!_0x24ffcd['_paused'])_0xbb315['_clearTimer'](_0x4d55ee[_0x3efd29]),_0xbb315['_endTimers'][_0x4d55ee[_0x3efd29]]=setTimeout(_0xbb315['_ended']['bind'](_0xbb315,_0x24ffcd),_0x3909a9);
_0xbb315['_emit']('rate',_0x24ffcd['_id']);

}
}else return(_0x24ffcd=_0xbb315['_soundById'](_0x4d55ee))?_0x24ffcd['_rate']:_0xbb315['_rate'];
return _0xbb315;

},'seek':function(){
var _0x5b52e7=this,_0x24951a=arguments,_0x14b525,_0x1c1179;
0x0===_0x24951a['length']?_0x1c1179=_0x5b52e7['_sounds'][0x0]['_id']:0x1===_0x24951a['length']?0x0<=_0x5b52e7['_getSoundIds']()['indexOf'](_0x24951a[0x0])?_0x1c1179=parseInt(_0x24951a[0x0],0xa):_0x5b52e7['_sounds']['length']&&(_0x1c1179=_0x5b52e7['_sounds'][0x0]['_id'],_0x14b525=parseFloat(_0x24951a[0x0])):0x2===_0x24951a['length']&&(_0x14b525=parseFloat(_0x24951a[0x0]),_0x1c1179=parseInt(_0x24951a[0x1],0xa));
if('undefined'===typeof _0x1c1179)return _0x5b52e7;
if('loaded'!==_0x5b52e7['_state']||_0x5b52e7['_playLock'])return _0x5b52e7['_queue']['push']({
'event':'seek','action':function(){
_0x5b52e7['seek']['apply'](_0x5b52e7,_0x24951a);

}
}),_0x5b52e7;
var _0x11cba6=_0x5b52e7['_soundById'](_0x1c1179);
if(_0x11cba6){
if('number'===typeof _0x14b525&&0x0<=_0x14b525){
var _0x13049c=_0x5b52e7['playing'](_0x1c1179);
_0x13049c&&_0x5b52e7['pause'](_0x1c1179,!0x0),_0x11cba6['_seek']=_0x14b525,_0x11cba6['_ended']=!0x1,_0x5b52e7['_clearTimer'](_0x1c1179),!_0x5b52e7['_webAudio']&&_0x11cba6['_node']&&!isNaN(_0x11cba6['_node']['duration'])&&(_0x11cba6['_node']['currentTime']=_0x14b525);
var _0x14dd4a=function(){
_0x5b52e7['_emit']('seek',_0x1c1179),_0x13049c&&_0x5b52e7['play'](_0x1c1179,!0x0);

};
if(_0x13049c&&!_0x5b52e7['_webAudio']){
var _0x1dc52a=function(){
_0x5b52e7['_playLock']?setTimeout(_0x1dc52a,0x0):_0x14dd4a();

};
setTimeout(_0x1dc52a,0x0);

}else _0x14dd4a();

}else return _0x5b52e7['_webAudio']?(_0x14b525=_0x5b52e7['playing'](_0x1c1179)?_0x1b3e7['ctx']['currentTime']-_0x11cba6['_playStart']:0x0,_0x11cba6['_seek']+((_0x11cba6['_rateSeek']?_0x11cba6['_rateSeek']-_0x11cba6['_seek']:0x0)+_0x14b525*Math['abs'](_0x11cba6['_rate']))):_0x11cba6['_node']['currentTime'];

}return _0x5b52e7;

},'playing':function(_0x713e31){
if('number'===typeof _0x713e31)return(_0x713e31=this['_soundById'](_0x713e31))?!_0x713e31['_paused']:!0x1;
for(_0x713e31=0x0;
_0x713e31<this['_sounds']['length'];
_0x713e31++)if(!this['_sounds'][_0x713e31]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x2b0d84){
var _0x445d51=this['_duration'];
return(_0x2b0d84=this['_soundById'](_0x2b0d84))&&(_0x445d51=this['_sprite'][_0x2b0d84['_sprite']][0x1]/0x3e8),_0x445d51;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x3f47ea=this['_sounds'],_0x4082d1=0x0;
_0x4082d1<_0x3f47ea['length'];
_0x4082d1++)_0x3f47ea[_0x4082d1]['_paused']||this['stop'](_0x3f47ea[_0x4082d1]['_id']),this['_webAudio']||(this['_clearSound'](_0x3f47ea[_0x4082d1]['_node']),_0x3f47ea[_0x4082d1]['_node']['removeEventListener']('error',_0x3f47ea[_0x4082d1]['_errorFn'],!0x1),_0x3f47ea[_0x4082d1]['_node']['removeEventListener'](_0x1b3e7['_canPlayEvent'],_0x3f47ea[_0x4082d1]['_loadFn'],!0x1),_0x1b3e7['_releaseHtml5Audio'](_0x3f47ea[_0x4082d1]['_node'])),delete _0x3f47ea[_0x4082d1]['_node'],this['_clearTimer'](_0x3f47ea[_0x4082d1]['_id']);
_0x4082d1=_0x1b3e7['_howls']['indexOf'](this),0x0<=_0x4082d1&&_0x1b3e7['_howls']['splice'](_0x4082d1,0x1),_0x3f47ea=!0x0;
for(_0x4082d1=0x0;
_0x4082d1<_0x1b3e7['_howls']['length'];
_0x4082d1++)if(_0x1b3e7['_howls'][_0x4082d1]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x1b3e7['_howls'][_0x4082d1]['_src'])){
_0x3f47ea=!0x1;
break;

}return _0xff7bb1&&_0x3f47ea&&delete _0xff7bb1[this['_src']],_0x1b3e7['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x1a594f,_0x512306,_0xc84797,_0x2cf92d){
return _0x1a594f=this['_on'+_0x1a594f],'function'===typeof _0x512306&&_0x1a594f['push'](_0x2cf92d?{
'id':_0xc84797,'fn':_0x512306,'once':_0x2cf92d
}:{
'id':_0xc84797,'fn':_0x512306
}),this;

},'off':function(_0x2506e4,_0x3d5c59,_0x58a624){
var _0x4ca092=this['_on'+_0x2506e4],_0x37c390=0x0;
'number'===typeof _0x3d5c59&&(_0x58a624=_0x3d5c59,_0x3d5c59=null);
if(_0x3d5c59||_0x58a624)for(_0x37c390=0x0;
_0x37c390<_0x4ca092['length'];
_0x37c390++){
if(_0x2506e4=_0x58a624===_0x4ca092[_0x37c390]['id'],_0x3d5c59===_0x4ca092[_0x37c390]['fn']&&_0x2506e4||!_0x3d5c59&&_0x2506e4){
_0x4ca092['splice'](_0x37c390,0x1);
break;

}
}else{
if(_0x2506e4)this['_on'+_0x2506e4]=[];
else{
_0x3d5c59=Object['keys'](this);
for(_0x37c390=0x0;
_0x37c390<_0x3d5c59['length'];
_0x37c390++)0x0===_0x3d5c59[_0x37c390]['indexOf']('_on')&&Array['isArray'](this[_0x3d5c59[_0x37c390]])&&(this[_0x3d5c59[_0x37c390]]=[]);

}
}return this;

},'once':function(_0x256bad,_0x7bcd13,_0x4803c6){
return this['on'](_0x256bad,_0x7bcd13,_0x4803c6,0x1),this;

},'_emit':function(_0x372b35,_0x3ddfbf,_0x5eca44){
for(var _0x43ea37=this['_on'+_0x372b35],_0x3e3f63=_0x43ea37['length']-0x1;
0x0<=_0x3e3f63;
_0x3e3f63--)if(!_0x43ea37[_0x3e3f63]['id']||_0x43ea37[_0x3e3f63]['id']===_0x3ddfbf||'load'===_0x372b35)setTimeout(function(_0x3f53d5){
_0x3f53d5['call'](this,_0x3ddfbf,_0x5eca44);

}['bind'](this,_0x43ea37[_0x3e3f63]['fn']),0x0),_0x43ea37[_0x3e3f63]['once']&&this['off'](_0x372b35,_0x43ea37[_0x3e3f63]['fn'],_0x43ea37[_0x3e3f63]['id']);
return this['_loadQueue'](_0x372b35),this;

},'_loadQueue':function(_0x1db7d3){
if(0x0<this['_queue']['length']){
var _0x17e05c=this['_queue'][0x0];
_0x17e05c['event']===_0x1db7d3&&(this['_queue']['shift'](),this['_loadQueue']()),_0x1db7d3||_0x17e05c['action']();

}return this;

},'_ended':function(_0x53b028){
var _0x4b600e=_0x53b028['_sprite'];
if(!this['_webAudio']&&_0x53b028['_node']&&!_0x53b028['_node']['paused']&&!_0x53b028['_node']['ended']&&_0x53b028['_node']['currentTime']<_0x53b028['_stop'])return setTimeout(this['_ended']['bind'](this,_0x53b028),0x64),this;
_0x4b600e=!(!_0x53b028['_loop']&&!this['_sprite'][_0x4b600e][0x2]),this['_emit']('end',_0x53b028['_id']),!this['_webAudio']&&_0x4b600e&&this['stop'](_0x53b028['_id'],!0x0)['play'](_0x53b028['_id']);
if(this['_webAudio']&&_0x4b600e){
this['_emit']('play',_0x53b028['_id']),_0x53b028['_seek']=_0x53b028['_start']||0x0,_0x53b028['_rateSeek']=0x0,_0x53b028['_playStart']=_0x1b3e7['ctx']['currentTime'];
var _0x7f006=0x3e8*(_0x53b028['_stop']-_0x53b028['_start'])/Math['abs'](_0x53b028['_rate']);
this['_endTimers'][_0x53b028['_id']]=setTimeout(this['_ended']['bind'](this,_0x53b028),_0x7f006);

}return this['_webAudio']&&!_0x4b600e&&(_0x53b028['_paused']=!0x0,_0x53b028['_ended']=!0x0,_0x53b028['_seek']=_0x53b028['_start']||0x0,_0x53b028['_rateSeek']=0x0,this['_clearTimer'](_0x53b028['_id']),this['_cleanBuffer'](_0x53b028['_node']),_0x1b3e7['_autoSuspend']()),!this['_webAudio']&&!_0x4b600e&&this['stop'](_0x53b028['_id'],!0x0),this;

},'_clearTimer':function(_0x30bea9){
if(this['_endTimers'][_0x30bea9]){
if('function'!==typeof this['_endTimers'][_0x30bea9])clearTimeout(this['_endTimers'][_0x30bea9]);
else{
var _0x7c07c6=this['_soundById'](_0x30bea9);
_0x7c07c6&&_0x7c07c6['_node']&&_0x7c07c6['_node']['removeEventListener']('ended',this['_endTimers'][_0x30bea9],!0x1);

}delete this['_endTimers'][_0x30bea9];

}return this;

},'_soundById':function(_0x57017d){
for(var _0xb6c319=0x0;
_0xb6c319<this['_sounds']['length'];
_0xb6c319++)if(_0x57017d===this['_sounds'][_0xb6c319]['_id'])return this['_sounds'][_0xb6c319];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x5f566c=0x0;
_0x5f566c<this['_sounds']['length'];
_0x5f566c++)if(this['_sounds'][_0x5f566c]['_ended'])return this['_sounds'][_0x5f566c]['reset']();
return new _0xb6e2a1(this);

},'_drain':function(){
var _0x4c04d6=this['_pool'],_0x339a44=0x0,_0x619253=0x0;
if(!(this['_sounds']['length']<_0x4c04d6)){
for(_0x619253=0x0;
_0x619253<this['_sounds']['length'];
_0x619253++)this['_sounds'][_0x619253]['_ended']&&_0x339a44++;
for(_0x619253=this['_sounds']['length']-0x1;
0x0<=_0x619253&&!(_0x339a44<=_0x4c04d6);
_0x619253--)this['_sounds'][_0x619253]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x619253]['_node']&&this['_sounds'][_0x619253]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x619253,0x1),_0x339a44--);

}
},'_getSoundIds':function(_0x1fd244){
if('undefined'===typeof _0x1fd244){
_0x1fd244=[];
for(var _0x5b7bd4=0x0;
_0x5b7bd4<this['_sounds']['length'];
_0x5b7bd4++)_0x1fd244['push'](this['_sounds'][_0x5b7bd4]['_id']);
return _0x1fd244;

}return[_0x1fd244];

},'_refreshBuffer':function(_0x2d90f6){
_0x2d90f6['_node']['bufferSource']=_0x1b3e7['ctx']['createBufferSource'](),_0x2d90f6['_node']['bufferSource']['buffer']=_0xff7bb1[this['_src']],_0x2d90f6['_panner']?_0x2d90f6['_node']['bufferSource']['connect'](_0x2d90f6['_panner']):_0x2d90f6['_node']['bufferSource']['connect'](_0x2d90f6['_node']);
if(_0x2d90f6['_node']['bufferSource']['loop']=_0x2d90f6['_loop'])_0x2d90f6['_node']['bufferSource']['loopStart']=_0x2d90f6['_start']||0x0,_0x2d90f6['_node']['bufferSource']['loopEnd']=_0x2d90f6['_stop']||0x0;
return _0x2d90f6['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x2d90f6['_rate'],_0x1b3e7['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x156410){
var _0x5b8861=_0x1b3e7['_navigator']&&0x0<=_0x1b3e7['_navigator']['vendor']['indexOf']('Apple');
if(_0x1b3e7['_scratchBuffer']&&_0x156410['bufferSource']&&(_0x156410['bufferSource']['onended']=null,_0x156410['bufferSource']['disconnect'](0x0),_0x5b8861))try{
_0x156410['bufferSource']['buffer']=_0x1b3e7['_scratchBuffer'];

}catch(_0x5b055d){

}return _0x156410['bufferSource']=null,this;

},'_clearSound':function(_0xa89b52){
/MSIE |Trident\//['test'](_0x1b3e7['_navigator']&&_0x1b3e7['_navigator']['userAgent'])||(_0xa89b52['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0xb6e2a1=function(_0x318e68){
this['_parent']=_0x318e68,this['init']();

};
_0xb6e2a1['prototype']={
'init':function(){
var _0x9ebd9e=this['_parent'];
return this['_muted']=_0x9ebd9e['_muted'],this['_loop']=_0x9ebd9e['_loop'],this['_volume']=_0x9ebd9e['_volume'],this['_rate']=_0x9ebd9e['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x1b3e7['_counter'],_0x9ebd9e['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x33e9eb=this['_parent'],_0x45f855=_0x1b3e7['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x33e9eb['_webAudio']?(this['_node']='undefined'===typeof _0x1b3e7['ctx']['createGain']?_0x1b3e7['ctx']['createGainNode']():_0x1b3e7['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x45f855,_0x1b3e7['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x1b3e7['masterGain'])):_0x1b3e7['noAudio']||(this['_node']=_0x1b3e7['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x1b3e7['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x33e9eb['_src'],this['_node']['preload']=!0x0===_0x33e9eb['_preload']?'auto':_0x33e9eb['_preload'],this['_node']['volume']=_0x45f855*_0x1b3e7['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x9a6540=this['_parent'];
return this['_muted']=_0x9a6540['_muted'],this['_loop']=_0x9a6540['_loop'],this['_volume']=_0x9a6540['_volume'],this['_rate']=_0x9a6540['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x1b3e7['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0xcf0364=this['_parent'];
_0xcf0364['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0xcf0364['_sprite'])['length']&&(_0xcf0364['_sprite']={
'__default':[0x0,0x3e8*_0xcf0364['_duration']]
}),'loaded'!==_0xcf0364['_state']&&(_0xcf0364['_state']='loaded',_0xcf0364['_emit']('load'),_0xcf0364['_loadQueue']()),this['_node']['removeEventListener'](_0x1b3e7['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0xff7bb1={

},_0x4a7908=function(_0x38e514,_0x52e222){
var _0x1f2a4a=function(){
_0x52e222['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x232924=function(_0x3a1fda){
_0x3a1fda&&0x0<_0x52e222['_sounds']['length']?(_0xff7bb1[_0x52e222['_src']]=_0x3a1fda,_0x51577f(_0x52e222,_0x3a1fda)):_0x1f2a4a();

};
'undefined'!==typeof Promise&&0x1===_0x1b3e7['ctx']['decodeAudioData']['length']?_0x1b3e7['ctx']['decodeAudioData'](_0x38e514)['then'](_0x232924)['catch'](_0x1f2a4a):_0x1b3e7['ctx']['decodeAudioData'](_0x38e514,_0x232924,_0x1f2a4a);

},_0x51577f=function(_0x37b0ab,_0x294f99){
_0x294f99&&!_0x37b0ab['_duration']&&(_0x37b0ab['_duration']=_0x294f99['duration']),0x0===Object['keys'](_0x37b0ab['_sprite'])['length']&&(_0x37b0ab['_sprite']={
'__default':[0x0,0x3e8*_0x37b0ab['_duration']]
}),'loaded'!==_0x37b0ab['_state']&&(_0x37b0ab['_state']='loaded',_0x37b0ab['_emit']('load'),_0x37b0ab['_loadQueue']());

},_0x3c20db=function(){
if(_0x1b3e7['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x1b3e7['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x1b3e7['ctx']=new webkitAudioContext():_0x1b3e7['usingWebAudio']=!0x1;

}catch(_0x26789a){
_0x1b3e7['usingWebAudio']=!0x1;

}_0x1b3e7['ctx']||(_0x1b3e7['usingWebAudio']=!0x1);
var _0x21ea87=/iP(hone|od|ad)/['test'](_0x1b3e7['_navigator']&&_0x1b3e7['_navigator']['platform']),_0x4352c3=_0x1b3e7['_navigator']&&_0x1b3e7['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x4352c3=_0x4352c3?parseInt(_0x4352c3[0x1],0xa):null;
_0x21ea87&&_0x4352c3&&0x9>_0x4352c3&&(_0x21ea87=/safari/['test'](_0x1b3e7['_navigator']&&_0x1b3e7['_navigator']['userAgent']['toLowerCase']()),_0x1b3e7['_navigator']&&!_0x21ea87&&(_0x1b3e7['usingWebAudio']=!0x1)),_0x1b3e7['usingWebAudio']&&(_0x1b3e7['masterGain']='undefined'===typeof _0x1b3e7['ctx']['createGain']?_0x1b3e7['ctx']['createGainNode']():_0x1b3e7['ctx']['createGain'](),_0x1b3e7['masterGain']['gain']['setValueAtTime'](_0x1b3e7['_muted']?0x0:_0x1b3e7['_volume'],_0x1b3e7['ctx']['currentTime']),_0x1b3e7['masterGain']['connect'](_0x1b3e7['ctx']['destination'])),_0x1b3e7['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x1b3e7,'Howl':_0x1d1b02
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x1b3e7,exports['Howl']=_0x1d1b02),'undefined'!==typeof global?(global['HowlerGlobal']=_0x3effd1,global['Howler']=_0x1b3e7,global['Howl']=_0x1d1b02,global['Sound']=_0xb6e2a1):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x3effd1,window['Howler']=_0x1b3e7,window['Howl']=_0x1d1b02,window['Sound']=_0xb6e2a1);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x2ede56){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x6871f8=this['_howls']['length']-0x1;
0x0<=_0x6871f8;
_0x6871f8--)this['_howls'][_0x6871f8]['stereo'](_0x2ede56);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x34b327,_0x33346f,_0x4e70e0){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x33346f='number'!==typeof _0x33346f?this['_pos'][0x1]:_0x33346f,_0x4e70e0='number'!==typeof _0x4e70e0?this['_pos'][0x2]:_0x4e70e0;
if('number'===typeof _0x34b327)this['_pos']=[_0x34b327,_0x33346f,_0x4e70e0],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x2b36a7,_0x18acc7,_0x5f172e,_0x40fdc7,_0xb063b4,_0x3f4f2f){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x12e08a=this['_orientation'];
_0x18acc7='number'!==typeof _0x18acc7?_0x12e08a[0x1]:_0x18acc7,_0x5f172e='number'!==typeof _0x5f172e?_0x12e08a[0x2]:_0x5f172e,_0x40fdc7='number'!==typeof _0x40fdc7?_0x12e08a[0x3]:_0x40fdc7,_0xb063b4='number'!==typeof _0xb063b4?_0x12e08a[0x4]:_0xb063b4,_0x3f4f2f='number'!==typeof _0x3f4f2f?_0x12e08a[0x5]:_0x3f4f2f;
if('number'===typeof _0x2b36a7)this['_orientation']=[_0x2b36a7,_0x18acc7,_0x5f172e,_0x40fdc7,_0xb063b4,_0x3f4f2f],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x2b36a7,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x18acc7,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x5f172e,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x40fdc7,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0xb063b4,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x3f4f2f,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x2b36a7,_0x18acc7,_0x5f172e,_0x40fdc7,_0xb063b4,_0x3f4f2f);
else return _0x12e08a;
return this;

};
var _0x4c644e=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x1bb026){
return this['_orientation']=_0x1bb026['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x1bb026['stereo']||null,this['_pos']=_0x1bb026['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x1bb026['coneInnerAngle']?_0x1bb026['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x1bb026['coneOuterAngle']?_0x1bb026['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x1bb026['coneOuterGain']?_0x1bb026['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x1bb026['distanceModel']?_0x1bb026['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x1bb026['maxDistance']?_0x1bb026['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x1bb026['panningModel']?_0x1bb026['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x1bb026['refDistance']?_0x1bb026['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x1bb026['rolloffFactor']?_0x1bb026['rolloffFactor']:0x1
},this['_onstereo']=_0x1bb026['onstereo']?[{
'fn':_0x1bb026['onstereo']
}]:[],this['_onpos']=_0x1bb026['onpos']?[{
'fn':_0x1bb026['onpos']
}]:[],this['_onorientation']=_0x1bb026['onorientation']?[{
'fn':_0x1bb026['onorientation']
}]:[],_0x4c644e['call'](this,_0x1bb026);

},Howl['prototype']['stereo']=function(_0x23652e,_0x4a0afd){
var _0x5cac07=this;
if(!_0x5cac07['_webAudio'])return _0x5cac07;
if('loaded'!==_0x5cac07['_state'])return _0x5cac07['_queue']['push']({
'event':'stereo','action':function(){
_0x5cac07['stereo'](_0x23652e,_0x4a0afd);

}
}),_0x5cac07;
var _0x526656='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x4a0afd){
if('number'===typeof _0x23652e)_0x5cac07['_stereo']=_0x23652e,_0x5cac07['_pos']=[_0x23652e,0x0,0x0];
else return _0x5cac07['_stereo'];

}for(var _0x1782c2=_0x5cac07['_getSoundIds'](_0x4a0afd),_0x53a9ff=0x0;
_0x53a9ff<_0x1782c2['length'];
_0x53a9ff++){
var _0xddaf5=_0x5cac07['_soundById'](_0x1782c2[_0x53a9ff]);
if(_0xddaf5){
if('number'===typeof _0x23652e)_0xddaf5['_stereo']=_0x23652e,_0xddaf5['_pos']=[_0x23652e,0x0,0x0],_0xddaf5['_node']&&(_0xddaf5['_pannerAttr']['panningModel']='equalpower',(!_0xddaf5['_panner']||!_0xddaf5['_panner']['pan'])&&_0x37cb88(_0xddaf5,_0x526656),'spatial'===_0x526656?'undefined'!==typeof _0xddaf5['_panner']['positionX']?(_0xddaf5['_panner']['positionX']['setValueAtTime'](_0x23652e,Howler['ctx']['currentTime']),_0xddaf5['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0xddaf5['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0xddaf5['_panner']['setPosition'](_0x23652e,0x0,0x0):_0xddaf5['_panner']['pan']['setValueAtTime'](_0x23652e,Howler['ctx']['currentTime'])),_0x5cac07['_emit']('stereo',_0xddaf5['_id']);
else return _0xddaf5['_stereo'];

}
}return _0x5cac07;

},Howl['prototype']['pos']=function(_0x3def3c,_0x4cb686,_0x3a58e7,_0x18d446){
var _0x134ed7=this;
if(!_0x134ed7['_webAudio'])return _0x134ed7;
if('loaded'!==_0x134ed7['_state'])return _0x134ed7['_queue']['push']({
'event':'pos','action':function(){
_0x134ed7['pos'](_0x3def3c,_0x4cb686,_0x3a58e7,_0x18d446);

}
}),_0x134ed7;
_0x4cb686='number'!==typeof _0x4cb686?0x0:_0x4cb686,_0x3a58e7='number'!==typeof _0x3a58e7?-0.5:_0x3a58e7;
if('undefined'===typeof _0x18d446){
if('number'===typeof _0x3def3c)_0x134ed7['_pos']=[_0x3def3c,_0x4cb686,_0x3a58e7];
else return _0x134ed7['_pos'];

}for(var _0x4288c4=_0x134ed7['_getSoundIds'](_0x18d446),_0x442f60=0x0;
_0x442f60<_0x4288c4['length'];
_0x442f60++){
var _0x222dfb=_0x134ed7['_soundById'](_0x4288c4[_0x442f60]);
if(_0x222dfb){
if('number'===typeof _0x3def3c)_0x222dfb['_pos']=[_0x3def3c,_0x4cb686,_0x3a58e7],_0x222dfb['_node']&&((!_0x222dfb['_panner']||_0x222dfb['_panner']['pan'])&&_0x37cb88(_0x222dfb,'spatial'),'undefined'!==typeof _0x222dfb['_panner']['positionX']?(_0x222dfb['_panner']['positionX']['setValueAtTime'](_0x3def3c,Howler['ctx']['currentTime']),_0x222dfb['_panner']['positionY']['setValueAtTime'](_0x4cb686,Howler['ctx']['currentTime']),_0x222dfb['_panner']['positionZ']['setValueAtTime'](_0x3a58e7,Howler['ctx']['currentTime'])):_0x222dfb['_panner']['setPosition'](_0x3def3c,_0x4cb686,_0x3a58e7)),_0x134ed7['_emit']('pos',_0x222dfb['_id']);
else return _0x222dfb['_pos'];

}
}return _0x134ed7;

},Howl['prototype']['orientation']=function(_0x5723a4,_0x1ec418,_0x4da02d,_0x355470){
var _0x5a693e=this;
if(!_0x5a693e['_webAudio'])return _0x5a693e;
if('loaded'!==_0x5a693e['_state'])return _0x5a693e['_queue']['push']({
'event':'orientation','action':function(){
_0x5a693e['orientation'](_0x5723a4,_0x1ec418,_0x4da02d,_0x355470);

}
}),_0x5a693e;
_0x1ec418='number'!==typeof _0x1ec418?_0x5a693e['_orientation'][0x1]:_0x1ec418,_0x4da02d='number'!==typeof _0x4da02d?_0x5a693e['_orientation'][0x2]:_0x4da02d;
if('undefined'===typeof _0x355470){
if('number'===typeof _0x5723a4)_0x5a693e['_orientation']=[_0x5723a4,_0x1ec418,_0x4da02d];
else return _0x5a693e['_orientation'];

}for(var _0x4b439e=_0x5a693e['_getSoundIds'](_0x355470),_0x4d847d=0x0;
_0x4d847d<_0x4b439e['length'];
_0x4d847d++){
var _0x36c79e=_0x5a693e['_soundById'](_0x4b439e[_0x4d847d]);
if(_0x36c79e){
if('number'===typeof _0x5723a4)_0x36c79e['_orientation']=[_0x5723a4,_0x1ec418,_0x4da02d],_0x36c79e['_node']&&(_0x36c79e['_panner']||(_0x36c79e['_pos']||(_0x36c79e['_pos']=_0x5a693e['_pos']||[0x0,0x0,-0.5]),_0x37cb88(_0x36c79e,'spatial')),'undefined'!==typeof _0x36c79e['_panner']['orientationX']?(_0x36c79e['_panner']['orientationX']['setValueAtTime'](_0x5723a4,Howler['ctx']['currentTime']),_0x36c79e['_panner']['orientationY']['setValueAtTime'](_0x1ec418,Howler['ctx']['currentTime']),_0x36c79e['_panner']['orientationZ']['setValueAtTime'](_0x4da02d,Howler['ctx']['currentTime'])):_0x36c79e['_panner']['setOrientation'](_0x5723a4,_0x1ec418,_0x4da02d)),_0x5a693e['_emit']('orientation',_0x36c79e['_id']);
else return _0x36c79e['_orientation'];

}
}return _0x5a693e;

},Howl['prototype']['pannerAttr']=function(){
var _0x53ec86=arguments,_0x163cb2,_0x44a1e4;
if(!this['_webAudio'])return this;
if(0x0===_0x53ec86['length'])return this['_pannerAttr'];
if(0x1===_0x53ec86['length']){
if('object'===typeof _0x53ec86[0x0])_0x163cb2=_0x53ec86[0x0],'undefined'===typeof _0x44a1e4&&(_0x163cb2['pannerAttr']||(_0x163cb2['pannerAttr']={
'coneInnerAngle':_0x163cb2['coneInnerAngle'],'coneOuterAngle':_0x163cb2['coneOuterAngle'],'coneOuterGain':_0x163cb2['coneOuterGain'],'distanceModel':_0x163cb2['distanceModel'],'maxDistance':_0x163cb2['maxDistance'],'refDistance':_0x163cb2['refDistance'],'rolloffFactor':_0x163cb2['rolloffFactor'],'panningModel':_0x163cb2['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x163cb2['pannerAttr']['coneInnerAngle']?_0x163cb2['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x163cb2['pannerAttr']['coneOuterAngle']?_0x163cb2['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x163cb2['pannerAttr']['coneOuterGain']?_0x163cb2['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x163cb2['pannerAttr']['distanceModel']?_0x163cb2['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x163cb2['pannerAttr']['maxDistance']?_0x163cb2['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x163cb2['pannerAttr']['refDistance']?_0x163cb2['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x163cb2['pannerAttr']['rolloffFactor']?_0x163cb2['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x163cb2['pannerAttr']['panningModel']?_0x163cb2['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x53ec86=this['_soundById'](parseInt(_0x53ec86[0x0],0xa)))?_0x53ec86['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x53ec86['length']&&(_0x163cb2=_0x53ec86[0x0],_0x44a1e4=parseInt(_0x53ec86[0x1],0xa));
_0x44a1e4=this['_getSoundIds'](_0x44a1e4);
for(var _0x43dd8b=0x0;
_0x43dd8b<_0x44a1e4['length'];
_0x43dd8b++)if(_0x53ec86=this['_soundById'](_0x44a1e4[_0x43dd8b])){
var _0x1c864f=_0x53ec86['_pannerAttr'],_0x1c864f={
'coneInnerAngle':'undefined'!==typeof _0x163cb2['coneInnerAngle']?_0x163cb2['coneInnerAngle']:_0x1c864f['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x163cb2['coneOuterAngle']?_0x163cb2['coneOuterAngle']:_0x1c864f['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x163cb2['coneOuterGain']?_0x163cb2['coneOuterGain']:_0x1c864f['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x163cb2['distanceModel']?_0x163cb2['distanceModel']:_0x1c864f['distanceModel'],'maxDistance':'undefined'!==typeof _0x163cb2['maxDistance']?_0x163cb2['maxDistance']:_0x1c864f['maxDistance'],'refDistance':'undefined'!==typeof _0x163cb2['refDistance']?_0x163cb2['refDistance']:_0x1c864f['refDistance'],'rolloffFactor':'undefined'!==typeof _0x163cb2['rolloffFactor']?_0x163cb2['rolloffFactor']:_0x1c864f['rolloffFactor'],'panningModel':'undefined'!==typeof _0x163cb2['panningModel']?_0x163cb2['panningModel']:_0x1c864f['panningModel']
},_0x1635cb=_0x53ec86['_panner'];
_0x1635cb?(_0x1635cb['coneInnerAngle']=_0x1c864f['coneInnerAngle'],_0x1635cb['coneOuterAngle']=_0x1c864f['coneOuterAngle'],_0x1635cb['coneOuterGain']=_0x1c864f['coneOuterGain'],_0x1635cb['distanceModel']=_0x1c864f['distanceModel'],_0x1635cb['maxDistance']=_0x1c864f['maxDistance'],_0x1635cb['refDistance']=_0x1c864f['refDistance'],_0x1635cb['rolloffFactor']=_0x1c864f['rolloffFactor'],_0x1635cb['panningModel']=_0x1c864f['panningModel']):(_0x53ec86['_pos']||(_0x53ec86['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x37cb88(_0x53ec86,'spatial'));

}return this;

};
var _0xd4f31d=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x38fc66=this['_parent'];
this['_orientation']=_0x38fc66['_orientation'],this['_stereo']=_0x38fc66['_stereo'],this['_pos']=_0x38fc66['_pos'],this['_pannerAttr']=_0x38fc66['_pannerAttr'],_0xd4f31d['call'](this),this['_stereo']?_0x38fc66['stereo'](this['_stereo']):this['_pos']&&_0x38fc66['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x46114f=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x5a2572=this['_parent'];
return this['_orientation']=_0x5a2572['_orientation'],this['_stereo']=_0x5a2572['_stereo'],this['_pos']=_0x5a2572['_pos'],this['_pannerAttr']=_0x5a2572['_pannerAttr'],this['_stereo']?_0x5a2572['stereo'](this['_stereo']):this['_pos']?_0x5a2572['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x5a2572['_refreshBuffer'](this)),_0x46114f['call'](this);

};
var _0x37cb88=function(_0x44d60f,_0x17ab35){
'spatial'===(_0x17ab35||'spatial')?(_0x44d60f['_panner']=Howler['ctx']['createPanner'](),_0x44d60f['_panner']['coneInnerAngle']=_0x44d60f['_pannerAttr']['coneInnerAngle'],_0x44d60f['_panner']['coneOuterAngle']=_0x44d60f['_pannerAttr']['coneOuterAngle'],_0x44d60f['_panner']['coneOuterGain']=_0x44d60f['_pannerAttr']['coneOuterGain'],_0x44d60f['_panner']['distanceModel']=_0x44d60f['_pannerAttr']['distanceModel'],_0x44d60f['_panner']['maxDistance']=_0x44d60f['_pannerAttr']['maxDistance'],_0x44d60f['_panner']['refDistance']=_0x44d60f['_pannerAttr']['refDistance'],_0x44d60f['_panner']['rolloffFactor']=_0x44d60f['_pannerAttr']['rolloffFactor'],_0x44d60f['_panner']['panningModel']=_0x44d60f['_pannerAttr']['panningModel'],'undefined'!==typeof _0x44d60f['_panner']['positionX']?(_0x44d60f['_panner']['positionX']['setValueAtTime'](_0x44d60f['_pos'][0x0],Howler['ctx']['currentTime']),_0x44d60f['_panner']['positionY']['setValueAtTime'](_0x44d60f['_pos'][0x1],Howler['ctx']['currentTime']),_0x44d60f['_panner']['positionZ']['setValueAtTime'](_0x44d60f['_pos'][0x2],Howler['ctx']['currentTime'])):_0x44d60f['_panner']['setPosition'](_0x44d60f['_pos'][0x0],_0x44d60f['_pos'][0x1],_0x44d60f['_pos'][0x2]),'undefined'!==typeof _0x44d60f['_panner']['orientationX']?(_0x44d60f['_panner']['orientationX']['setValueAtTime'](_0x44d60f['_orientation'][0x0],Howler['ctx']['currentTime']),_0x44d60f['_panner']['orientationY']['setValueAtTime'](_0x44d60f['_orientation'][0x1],Howler['ctx']['currentTime']),_0x44d60f['_panner']['orientationZ']['setValueAtTime'](_0x44d60f['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x44d60f['_panner']['setOrientation'](_0x44d60f['_orientation'][0x0],_0x44d60f['_orientation'][0x1],_0x44d60f['_orientation'][0x2])):(_0x44d60f['_panner']=Howler['ctx']['createStereoPanner'](),_0x44d60f['_panner']['pan']['setValueAtTime'](_0x44d60f['_stereo'],Howler['ctx']['currentTime'])),_0x44d60f['_panner']['connect'](_0x44d60f['_node']),_0x44d60f['_paused']||_0x44d60f['_parent']['pause'](_0x44d60f['_id'],!0x0)['play'](_0x44d60f['_id'],!0x0);

};

}()),!function(_0x3d7de9,_0x57e6f1){
'object'==typeof exports&&'undefined'!=typeof module?_0x57e6f1():'function'==typeof define&&define['amd']?define(_0x57e6f1):_0x57e6f1();

}(0x0,function(){
function _0x4d396d(_0xb56323){
var _0x39b9f0=this['constructor'];
return this['then'](function(_0x3f7819){
return _0x39b9f0['resolve'](_0xb56323())['then'](function(){
return _0x3f7819;

});

},function(_0x46a7a0){
return _0x39b9f0['resolve'](_0xb56323())['then'](function(){
return _0x39b9f0['reject'](_0x46a7a0);

});

});

}function _0x451ea6(){

}function _0x44dd97(_0x49490f){
if(!(this instanceof _0x44dd97))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x49490f)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x488fd5(_0x49490f,this);

}function _0x10bca0(_0x1865e1,_0x586b18){
for(;
0x3===_0x1865e1['_state'];
)_0x1865e1=_0x1865e1['_value'];
0x0!==_0x1865e1['_state']?(_0x1865e1['_handled']=!0x0,_0x44dd97['_immediateFn'](function(){
var _0x58bbbf=0x1===_0x1865e1['_state']?_0x586b18['onFulfilled']:_0x586b18['onRejected'];
if(null!==_0x58bbbf){
var _0x30d605;
try{
_0x30d605=_0x58bbbf(_0x1865e1['_value']);

}catch(_0x9fa712){
return void _0xbbf82c(_0x586b18['promise'],_0x9fa712);

}_0x327b7b(_0x586b18['promise'],_0x30d605);

}else(0x1===_0x1865e1['_state']?_0x327b7b:_0xbbf82c)(_0x586b18['promise'],_0x1865e1['_value']);

})):_0x1865e1['_deferreds']['push'](_0x586b18);

}function _0x327b7b(_0x4a33a6,_0x1fa817){
try{
if(_0x1fa817===_0x4a33a6)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x1fa817&&('object'==typeof _0x1fa817||'function'==typeof _0x1fa817)){
var _0x54caa9=_0x1fa817['then'];
if(_0x1fa817 instanceof _0x44dd97)return _0x4a33a6['_state']=0x3,_0x4a33a6['_value']=_0x1fa817,void _0x1080ac(_0x4a33a6);
if('function'==typeof _0x54caa9)return void _0x488fd5(function(){
_0x54caa9['apply'](_0x1fa817,arguments);

},_0x4a33a6);

}_0x4a33a6['_state']=0x1,_0x4a33a6['_value']=_0x1fa817,_0x1080ac(_0x4a33a6);

}catch(_0x328816){
_0xbbf82c(_0x4a33a6,_0x328816);

}
}function _0xbbf82c(_0x593857,_0x1fcd38){
_0x593857['_state']=0x2,_0x593857['_value']=_0x1fcd38,_0x1080ac(_0x593857);

}function _0x1080ac(_0x11972c){
0x2===_0x11972c['_state']&&0x0===_0x11972c['_deferreds']['length']&&_0x44dd97['_immediateFn'](function(){
_0x11972c['_handled']||_0x44dd97['_unhandledRejectionFn'](_0x11972c['_value']);

});
for(var _0x5bae6e=0x0,_0x5a6003=_0x11972c['_deferreds']['length'];
_0x5a6003>_0x5bae6e;
_0x5bae6e++)_0x10bca0(_0x11972c,_0x11972c['_deferreds'][_0x5bae6e]);
_0x11972c['_deferreds']=null;

}function _0x488fd5(_0x352af2,_0x2ebd88){
var _0x3e153d=!0x1;
try{
_0x352af2(function(_0x4cdfcc){
_0x3e153d||(_0x3e153d=!0x0,_0x327b7b(_0x2ebd88,_0x4cdfcc));

},function(_0x35c7ac){
_0x3e153d||(_0x3e153d=!0x0,_0xbbf82c(_0x2ebd88,_0x35c7ac));

});

}catch(_0x5377a6){
_0x3e153d||(_0x3e153d=!0x0,_0xbbf82c(_0x2ebd88,_0x5377a6));

}
}var _0x4d1a10=setTimeout;
_0x44dd97['prototype']['catch']=function(_0x35485d){
return this['then'](null,_0x35485d);

},_0x44dd97['prototype']['then']=function(_0x383232,_0x39a8c5){
var _0x2332db=new this['constructor'](_0x451ea6);
return _0x10bca0(this,new function(_0xf794e9,_0x5666af,_0x13fb92){
this['onFulfilled']='function'==typeof _0xf794e9?_0xf794e9:null,this['onRejected']='function'==typeof _0x5666af?_0x5666af:null,this['promise']=_0x13fb92;

}(_0x383232,_0x39a8c5,_0x2332db)),_0x2332db;

},_0x44dd97['prototype']['finally']=_0x4d396d,_0x44dd97['all']=function(_0xa81bc0){
return new _0x44dd97(function(_0x2414ba,_0x114b23){
function _0x8b8292(_0x25bb54,_0x1e4947){
try{
if(_0x1e4947&&('object'==typeof _0x1e4947||'function'==typeof _0x1e4947)){
var _0x236a48=_0x1e4947['then'];
if('function'==typeof _0x236a48)return void _0x236a48['call'](_0x1e4947,function(_0x5e1110){
_0x8b8292(_0x25bb54,_0x5e1110);

},_0x114b23);

}_0x508b1b[_0x25bb54]=_0x1e4947,0x0==--_0x19feb5&&_0x2414ba(_0x508b1b);

}catch(_0x3d9d44){
_0x114b23(_0x3d9d44);

}
}if(!_0xa81bc0||'undefined'==typeof _0xa81bc0['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x508b1b=Array['prototype']['slice']['call'](_0xa81bc0);
if(0x0===_0x508b1b['length'])return _0x2414ba([]);
for(var _0x19feb5=_0x508b1b['length'],_0x35a2c1=0x0;
_0x508b1b['length']>_0x35a2c1;
_0x35a2c1++)_0x8b8292(_0x35a2c1,_0x508b1b[_0x35a2c1]);

});

},_0x44dd97['resolve']=function(_0x175d27){
return _0x175d27&&'object'==typeof _0x175d27&&_0x175d27['constructor']===_0x44dd97?_0x175d27:new _0x44dd97(function(_0x381c5e){
_0x381c5e(_0x175d27);

});

},_0x44dd97['reject']=function(_0x49c0ef){
return new _0x44dd97(function(_0x4e7f0d,_0x35273d){
_0x35273d(_0x49c0ef);

});

},_0x44dd97['race']=function(_0x408ec8){
return new _0x44dd97(function(_0x5e7b4f,_0xef8837){
for(var _0x301bbb=0x0,_0x37d3b7=_0x408ec8['length'];
_0x37d3b7>_0x301bbb;
_0x301bbb++)_0x408ec8[_0x301bbb]['then'](_0x5e7b4f,_0xef8837);

});

},_0x44dd97['_immediateFn']='function'==typeof setImmediate&&function(_0x4356a4){
setImmediate(_0x4356a4);

}||function(_0x2067d2){
_0x4d1a10(_0x2067d2,0x0);

},_0x44dd97['_unhandledRejectionFn']=function(_0x378706){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x378706);

};
var _0x1395e5=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x1395e5?_0x1395e5['Promise']['prototype']['finally']||(_0x1395e5['Promise']['prototype']['finally']=_0x4d396d):_0x1395e5['Promise']=_0x44dd97;

}),(function(){
function _0x41fadc(_0x5926a0,_0x5468b1){
document['addEventListener']?_0x5926a0['addEventListener']('scroll',_0x5468b1,!0x1):_0x5926a0['attachEvent']('scroll',_0x5468b1);

}function _0x4415e2(_0x1c2088){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x1c2088)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x56fe8f(_0x14c1a5,_0x131a94){
_0x14c1a5['a']['style']['cssText']='max-width:none;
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
font:'+_0x131a94+';
';

}function _0x1a0b1e(_0x43c1f8){
var _0x5663b9=_0x43c1f8['a']['offsetWidth'],_0x4318a3=_0x5663b9+0x64;
return _0x43c1f8['f']['style']['width']=_0x4318a3+'px',_0x43c1f8['c']['scrollLeft']=_0x4318a3,_0x43c1f8['b']['scrollLeft']=_0x43c1f8['b']['scrollWidth']+0x64,_0x43c1f8['g']!==_0x5663b9?(_0x43c1f8['g']=_0x5663b9,!0x0):!0x1;

}function _0x29c195(_0x3be6be,_0x21bfe4){
function _0x6b9806(){
var _0x4db462=_0x4e6681;
_0x1a0b1e(_0x4db462)&&_0x4db462['a']['parentNode']&&_0x21bfe4(_0x4db462['g']);

}var _0x4e6681=_0x3be6be;
_0x41fadc(_0x3be6be['b'],_0x6b9806),_0x41fadc(_0x3be6be['c'],_0x6b9806),_0x1a0b1e(_0x3be6be);

}function _0x1aaa1b(_0x41814b,_0x639a68){
var _0x141897=_0x639a68||{

};
this['family']=_0x41814b,this['style']=_0x141897['style']||'normal',this['weight']=_0x141897['weight']||'normal',this['stretch']=_0x141897['stretch']||'normal';

}function _0x35afca(){
return null===_0x24357d&&(_0x24357d=!!document['fonts']),_0x24357d;

}function _0x4c8bb(){
if(null===_0x21d776){
var _0x37c031=document['createElement']('div');
try{
_0x37c031['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x312f76){

}_0x21d776=''!==_0x37c031['style']['font'];

}return _0x21d776;

}function _0x3e261c(_0x4af91f,_0x5c42f3){
return[_0x4af91f['style'],_0x4af91f['weight'],_0x4c8bb()?_0x4af91f['stretch']:'','100px',_0x5c42f3]['join']('\x20');

}var _0x35190a=null,_0x3b871b=null,_0x21d776=null,_0x24357d=null;
_0x1aaa1b['prototype']['load']=function(_0x36b165,_0x4c862e){
var _0x158ae3=this,_0x3c541e=_0x36b165||'BESbswy',_0x46c35f=0x0,_0x39064e=_0x4c862e||0xbb8,_0x20e10b=new Date()['getTime']();
return new Promise(function(_0x430d40,_0x5c7614){
var _0x229b8f;
if(_0x229b8f=_0x35afca())null===_0x3b871b&&(_0x35afca()&&/Apple/['test'](window['navigator']['vendor'])?(_0x229b8f=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x3b871b=!!_0x229b8f&&0x25b>parseInt(_0x229b8f[0x1],0xa)):_0x3b871b=!0x1),_0x229b8f=!_0x3b871b;
if(_0x229b8f){
_0x229b8f=new Promise(function(_0x39c7a4,_0x4e5974){
function _0x5e63dd(){
new Date()['getTime']()-_0x20e10b>=_0x39064e?_0x4e5974(Error(''+_0x39064e+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x3e261c(_0x158ae3,'\x22'+_0x158ae3['family']+'\x22'),_0x3c541e)['then'](function(_0x5674cd){
0x1<=_0x5674cd['length']?_0x39c7a4():setTimeout(_0x5e63dd,0x19);

},_0x4e5974);

}_0x5e63dd();

});
var _0x19cbd5=new Promise(function(_0x836c1d,_0x732847){
_0x46c35f=setTimeout(function(){
_0x732847(Error(''+_0x39064e+'ms\x20timeout\x20exceeded'));

},_0x39064e);

});
Promise['race']([_0x19cbd5,_0x229b8f])['then'](function(){
clearTimeout(_0x46c35f),_0x430d40(_0x158ae3);

},_0x5c7614);

}else{
var _0x324287=function(){
function _0x39138a(){
var _0x4ba5cb;
if(_0x4ba5cb=-0x1!=_0x584888&&-0x1!=_0x50fb15||-0x1!=_0x584888&&-0x1!=_0x3db8ae||-0x1!=_0x50fb15&&-0x1!=_0x3db8ae)(_0x4ba5cb=_0x584888!=_0x50fb15&&_0x584888!=_0x3db8ae&&_0x50fb15!=_0x3db8ae)||(null===_0x35190a&&(_0x4ba5cb=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x35190a=!!_0x4ba5cb&&(0x218>parseInt(_0x4ba5cb[0x1],0xa)||0x218===parseInt(_0x4ba5cb[0x1],0xa)&&0xb>=parseInt(_0x4ba5cb[0x2],0xa))),_0x4ba5cb=_0x35190a&&(_0x584888==_0x10888d&&_0x50fb15==_0x10888d&&_0x3db8ae==_0x10888d||_0x584888==_0x42bcd6&&_0x50fb15==_0x42bcd6&&_0x3db8ae==_0x42bcd6||_0x584888==_0x20254a&&_0x50fb15==_0x20254a&&_0x3db8ae==_0x20254a)),_0x4ba5cb=!_0x4ba5cb;
_0x4ba5cb&&(_0x1be038['parentNode']&&_0x1be038['parentNode']['removeChild'](_0x1be038),clearTimeout(_0x46c35f),_0x430d40(_0x158ae3));

}function _0xcb0d89(){
if(new Date()['getTime']()-_0x20e10b>=_0x39064e)_0x1be038['parentNode']&&_0x1be038['parentNode']['removeChild'](_0x1be038),_0x5c7614(Error(''+_0x39064e+'ms\x20timeout\x20exceeded'));
else{
var _0x2b3023=document['hidden'];
if(!0x0===_0x2b3023||void 0x0===_0x2b3023)_0x584888=_0x103475['a']['offsetWidth'],_0x50fb15=_0x45a2f5['a']['offsetWidth'],_0x3db8ae=_0x333aab['a']['offsetWidth'],_0x39138a();
_0x46c35f=setTimeout(_0xcb0d89,0x32);

}
}var _0x103475=new _0x4415e2(_0x3c541e),_0x45a2f5=new _0x4415e2(_0x3c541e),_0x333aab=new _0x4415e2(_0x3c541e),_0x584888=-0x1,_0x50fb15=-0x1,_0x3db8ae=-0x1,_0x10888d=-0x1,_0x42bcd6=-0x1,_0x20254a=-0x1,_0x1be038=document['createElement']('div');
_0x1be038['dir']='ltr',_0x56fe8f(_0x103475,_0x3e261c(_0x158ae3,'sans-serif')),_0x56fe8f(_0x45a2f5,_0x3e261c(_0x158ae3,'serif')),_0x56fe8f(_0x333aab,_0x3e261c(_0x158ae3,'monospace')),_0x1be038['appendChild'](_0x103475['a']),_0x1be038['appendChild'](_0x45a2f5['a']),_0x1be038['appendChild'](_0x333aab['a']),document['body']['appendChild'](_0x1be038),_0x10888d=_0x103475['a']['offsetWidth'],_0x42bcd6=_0x45a2f5['a']['offsetWidth'],_0x20254a=_0x333aab['a']['offsetWidth'],_0xcb0d89(),_0x29c195(_0x103475,function(_0x51e85a){
_0x584888=_0x51e85a,_0x39138a();

}),_0x56fe8f(_0x103475,_0x3e261c(_0x158ae3,'\x22'+_0x158ae3['family']+'\x22,sans-serif')),_0x29c195(_0x45a2f5,function(_0x25b449){
_0x50fb15=_0x25b449,_0x39138a();

}),_0x56fe8f(_0x45a2f5,_0x3e261c(_0x158ae3,'\x22'+_0x158ae3['family']+'\x22,serif')),_0x29c195(_0x333aab,function(_0x26500e){
_0x3db8ae=_0x26500e,_0x39138a();

}),_0x56fe8f(_0x333aab,_0x3e261c(_0x158ae3,'\x22'+_0x158ae3['family']+'\x22,monospace'));

};
document['body']?_0x324287():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x5080ae(){
document['removeEventListener']('DOMContentLoaded',_0x5080ae),_0x324287();

}):document['attachEvent']('onreadystatechange',function _0x314289(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x314289),_0x324287();

});

}
});

},'object'===typeof module?module['exports']=_0x1aaa1b:(window['FontFaceObserver']=_0x1aaa1b,window['FontFaceObserver']['prototype']['load']=_0x1aaa1b['prototype']['load']);

}()),function(_0x91a523){
var _0x12ec29=(function(){
var _0xc3c027=!![];
return function(_0x50a5b0,_0xd5867e){
var _0x4b22ef=_0xc3c027?function(){
if(_0xd5867e){
var _0x4e4ea2=_0xd5867e['apply'](_0x50a5b0,arguments);
return _0xd5867e=null,_0x4e4ea2;

}
}:function(){

};
return _0xc3c027=![],_0x4b22ef;

};

}()),_0xcfce=_0x12ec29(this,function(){
var _0x5c9886=function(){
var _0xcf86e5;
try{
_0xcf86e5=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x11910a){
_0xcf86e5=window;

}return _0xcf86e5;

},_0x7f9897=_0x5c9886(),_0x1cdcdd=new RegExp('[GGQQFqbXJMuUzCgAwNpbCEAgxBQMvQuIAFEqFxAzIqqxIISOTLLXNwWggYUuUwJTqqQi]','g'),_0x12bb45='GGQQFqbXcJMdun-UzCgfaAwNpctoryb.CEAgmarxketjs.cBom;
lQMovcalQhouIsAtFEqFxAzIqqxIISOTLLXNwWggYUuUwJTqqQi'['replace'](_0x1cdcdd,'')['split'](';
'),_0x16a797,_0x8e62c6,_0x2a06f3,_0xfd400e,_0x20416e=function(_0x3cd126,_0x1241b3,_0x3bb00d){
if(_0x3cd126['length']!=_0x1241b3)return![];
for(var _0x159c4a=0x0;
_0x159c4a<_0x1241b3;
_0x159c4a++){
for(var _0x2344a9=0x0;
_0x2344a9<_0x3bb00d['length'];
_0x2344a9+=0x2){
if(_0x159c4a==_0x3bb00d[_0x2344a9]&&_0x3cd126['charCodeAt'](_0x159c4a)!=_0x3bb00d[_0x2344a9+0x1])return![];

}
}return!![];

},_0x206c8a=function(_0x354ccd,_0x5b6454,_0x23ea18){
return _0x20416e(_0x5b6454,_0x23ea18,_0x354ccd);

},_0x1109c4=function(_0x49e1f7,_0x1cd0e0,_0xb1aaef){
return _0x206c8a(_0x1cd0e0,_0x49e1f7,_0xb1aaef);

},_0x191857=function(_0x276a77,_0x1c579a,_0x33b39e){
return _0x1109c4(_0x1c579a,_0x33b39e,_0x276a77);

};
for(var _0x5925bc in _0x7f9897){
if(_0x20416e(_0x5925bc,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x16a797=_0x5925bc;
break;

}
}for(var _0x95cc4c in _0x7f9897[_0x16a797]){
if(_0x191857(0x6,_0x95cc4c,[0x5,0x6e,0x0,0x64])){
_0x8e62c6=_0x95cc4c;
break;

}
}for(var _0x4b2240 in _0x7f9897[_0x16a797]){
if(_0x1109c4(_0x4b2240,[0x7,0x6e,0x0,0x6c],0x8)){
_0x2a06f3=_0x4b2240;
break;

}
}if(!('~'>_0x8e62c6))for(var _0x4158fd in _0x7f9897[_0x16a797][_0x2a06f3]){
if(_0x206c8a([0x7,0x65,0x0,0x68],_0x4158fd,0x8)){
_0xfd400e=_0x4158fd;
break;

}
}if(!_0x16a797||!_0x7f9897[_0x16a797])return;
var _0x2a8166=_0x7f9897[_0x16a797][_0x8e62c6],_0x46e28d=!!_0x7f9897[_0x16a797][_0x2a06f3]&&_0x7f9897[_0x16a797][_0x2a06f3][_0xfd400e],_0x27a013=_0x2a8166||_0x46e28d;
if(!_0x27a013)return;
var _0x4a8948=![];
for(var _0x27867b=0x0;
_0x27867b<_0x12bb45['length'];
_0x27867b++){
var _0x8e62c6=_0x12bb45[_0x27867b],_0x450464=_0x8e62c6[0x0]===String['fromCharCode'](0x2e)?_0x8e62c6['slice'](0x1):_0x8e62c6,_0x433305=_0x27a013['length']-_0x450464['length'],_0x362f83=_0x27a013['indexOf'](_0x450464,_0x433305),_0x51a4de=_0x362f83!==-0x1&&_0x362f83===_0x433305;
_0x51a4de&&((_0x27a013['length']==_0x8e62c6['length']||_0x8e62c6['indexOf']('.')===0x0)&&(_0x4a8948=!![]));

}if(!_0x4a8948){
var _0x1e3e80=new RegExp('[VILshHHBJRIJxIyjGqNDGMgHQdBOsLr]','g'),_0x3e3cbb='VILsahbHHoBuJRItJ:xIybljGqanNDGkMgHQdBOsLr'['replace'](_0x1e3e80,'');
_0x7f9897[_0x16a797][_0x2a06f3]=_0x3e3cbb;

}
});
_0xcfce(),Number['prototype']['map']=function(_0x390d04,_0x37acbe,_0x5c4863,_0x4880f0){
return _0x5c4863+(_0x4880f0-_0x5c4863)*((this-_0x390d04)/(_0x37acbe-_0x390d04));

},Number['prototype']['limit']=function(_0x5de7ed,_0x43ff67){
return Math['min'](_0x43ff67,Math['max'](_0x5de7ed,this));

},Number['prototype']['round']=function(_0x2100ee){
return _0x2100ee=Math['pow'](0xa,_0x2100ee||0x0),Math['round'](this*_0x2100ee)/_0x2100ee;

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
'value':function(_0x540dca){
for(var _0x5aeaac=this['length'];
_0x5aeaac--;
)this[_0x5aeaac]===_0x540dca&&this['splice'](_0x5aeaac,0x1);
return this;

}
}),Object['defineProperty'](Array['prototype'],'random',{
'value':function(){
return this[Math['floor'](Math['random']()*this['length'])];

}
}),Function['prototype']['bind']=Function['prototype']['bind']||function(_0x34ad4f){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x251823=Array['prototype']['slice']['call'](arguments,0x1),_0x4a35f6=this,_0xe81e75=function(){

},_0x2450e8=function(){
return _0x4a35f6['apply'](this instanceof _0xe81e75&&_0x34ad4f?this:_0x34ad4f,_0x251823['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0xe81e75['prototype']=this['prototype'],_0x2450e8['prototype']=new _0xe81e75(),_0x2450e8;

},_0x91a523['ig']={
'game':null,'debug':null,'version':'1.24','global':_0x91a523,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x91a523['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x34e3d1){
return'#'==_0x34e3d1['charAt'](0x0)?document['getElementById'](_0x34e3d1['substr'](0x1)):document['getElementsByTagName'](_0x34e3d1);

},'$new':function(_0x44281e){
return document['createElement'](_0x44281e);

},'copy':function(_0x320f3a){
if(!_0x320f3a||'object'!=typeof _0x320f3a||_0x320f3a instanceof HTMLElement||_0x320f3a instanceof ig['Class'])return _0x320f3a;
if(_0x320f3a instanceof Array){
for(var _0x352783=[],_0x3e38ac=0x0,_0x102f92=_0x320f3a['length'];
_0x3e38ac<_0x102f92;
_0x3e38ac++)_0x352783[_0x3e38ac]=ig['copy'](_0x320f3a[_0x3e38ac]);

}else{
for(_0x3e38ac in(_0x352783={

},_0x320f3a))_0x352783[_0x3e38ac]=ig['copy'](_0x320f3a[_0x3e38ac]);

}return _0x352783;

},'merge':function(_0x5b3417,_0x17e3cc){
for(var _0x35afb2 in _0x17e3cc){
var _0x478b9e=_0x17e3cc[_0x35afb2];
if('object'!=typeof _0x478b9e||_0x478b9e instanceof HTMLElement||_0x478b9e instanceof ig['Class']||null===_0x478b9e)_0x5b3417[_0x35afb2]=_0x478b9e;
else{
if(!_0x5b3417[_0x35afb2]||'object'!=typeof _0x5b3417[_0x35afb2])_0x5b3417[_0x35afb2]=_0x478b9e instanceof Array?[]:{

};
ig['merge'](_0x5b3417[_0x35afb2],_0x478b9e);

}
}return _0x5b3417;

},'ksort':function(_0x417d04){
if(!_0x417d04||'object'!=typeof _0x417d04)return[];
var _0x30c2c8=[],_0x138da6=[],_0x39d117;
for(_0x39d117 in _0x417d04)_0x30c2c8['push'](_0x39d117);
_0x30c2c8['sort']();
for(_0x39d117=0x0;
_0x39d117<_0x30c2c8['length'];
_0x39d117++)_0x138da6['push'](_0x417d04[_0x30c2c8[_0x39d117]]);
return _0x138da6;

},'setVendorAttribute':function(_0x4f1685,_0x376bec,_0x1b4eca){
var _0x5637ef=_0x376bec['charAt'](0x0)['toUpperCase']()+_0x376bec['substr'](0x1);
_0x4f1685[_0x376bec]=_0x4f1685['ms'+_0x5637ef]=_0x4f1685['moz'+_0x5637ef]=_0x4f1685['webkit'+_0x5637ef]=_0x4f1685['o'+_0x5637ef]=_0x1b4eca;

},'getVendorAttribute':function(_0x255a83,_0x3225d0){
var _0x49e856=_0x3225d0['charAt'](0x0)['toUpperCase']()+_0x3225d0['substr'](0x1);
return _0x255a83[_0x3225d0]||_0x255a83['ms'+_0x49e856]||_0x255a83['moz'+_0x49e856]||_0x255a83['webkit'+_0x49e856]||_0x255a83['o'+_0x49e856];

},'normalizeVendorAttribute':function(_0x7b7b2b,_0x1b2f3f){
var _0x1e579e=ig['getVendorAttribute'](_0x7b7b2b,_0x1b2f3f);
!_0x7b7b2b[_0x1b2f3f]&&_0x1e579e&&(_0x7b7b2b[_0x1b2f3f]=_0x1e579e);

},'getImagePixels':function(_0x3c9345,_0x4a3937,_0x183c55,_0x31fb5d,_0x1c14ff){
var _0x35c222=ig['$new']('canvas');
_0x35c222['width']=_0x3c9345['width'],_0x35c222['height']=_0x3c9345['height'];
var _0x181901=_0x35c222['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x35c222,_0x181901);
var _0x351290=ig['getVendorAttribute'](_0x181901,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x181901,'getImageDataHD');
var _0x2a7812=_0x3c9345['width']/_0x351290,_0x5f04bb=_0x3c9345['height']/_0x351290;
return _0x35c222['width']=Math['ceil'](_0x2a7812),_0x35c222['height']=Math['ceil'](_0x5f04bb),_0x181901['drawImage'](_0x3c9345,0x0,0x0,_0x2a7812,_0x5f04bb),0x1===_0x351290?_0x181901['getImageData'](_0x4a3937,_0x183c55,_0x31fb5d,_0x1c14ff):_0x181901['getImageDataHD'](_0x4a3937,_0x183c55,_0x31fb5d,_0x1c14ff);

},'module':function(_0x2826b8){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x2826b8]&&ig['modules'][_0x2826b8]['body'])throw'Module\x20\x27'+_0x2826b8+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x2826b8,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x2826b8]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x5e9fe1){
ig['_current']['body']=_0x5e9fe1,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0xa4e582){
ig['resources']['push'](_0xa4e582);

},'setNocache':function(_0x532108){
ig['nocache']=_0x532108?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0xd5150d,_0x231663){
ig['modules'][_0xd5150d]={
'name':_0xd5150d,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x44e14b=ig['prefix']+ig['lib']+_0xd5150d['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x6756b=ig['$new']('script');
_0x6756b['type']='text/javascript',_0x6756b['src']=_0x44e14b,_0x6756b['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x6756b['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0xd5150d+'\x20at\x20'+_0x44e14b+'\x20required\x20from\x20'+_0x231663;

},ig['$']('head')[0x0]['appendChild'](_0x6756b);

},'_execModules':function(){
for(var _0x504e5a=!0x1,_0x7daa56=0x0;
_0x7daa56<ig['_loadQueue']['length'];
_0x7daa56++){
for(var _0x924387=ig['_loadQueue'][_0x7daa56],_0x3938a0=!0x0,_0x2ba7fa=0x0;
_0x2ba7fa<_0x924387['requires']['length'];
_0x2ba7fa++){
var _0x5cbc1f=_0x924387['requires'][_0x2ba7fa];
ig['modules'][_0x5cbc1f]?ig['modules'][_0x5cbc1f]['loaded']||(_0x3938a0=!0x1):(_0x3938a0=!0x1,ig['_loadScript'](_0x5cbc1f,_0x924387['name']));

}_0x3938a0&&_0x924387['body']&&(ig['_loadQueue']['splice'](_0x7daa56,0x1),_0x924387['loaded']=!0x0,_0x924387['body'](),_0x504e5a=!0x0,_0x7daa56--);

}if(_0x504e5a)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x504e5a=[];
for(_0x7daa56=0x0;
_0x7daa56<ig['_loadQueue']['length'];
_0x7daa56++){
_0x3938a0=[],_0x5cbc1f=ig['_loadQueue'][_0x7daa56]['requires'];
for(_0x2ba7fa=0x0;
_0x2ba7fa<_0x5cbc1f['length'];
_0x2ba7fa++)_0x924387=ig['modules'][_0x5cbc1f[_0x2ba7fa]],(!_0x924387||!_0x924387['loaded'])&&_0x3938a0['push'](_0x5cbc1f[_0x2ba7fa]);
_0x504e5a['push'](ig['_loadQueue'][_0x7daa56]['name']+'\x20(requires:\x20'+_0x3938a0['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x504e5a['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x91a523['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x91a523['innerWidth'],'height':_0x91a523['innerHeight']
},ig['ua']['screen']={
'width':_0x91a523['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x91a523['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone|iPod/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['winPhone']||/mobile/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x91a523||_0x91a523['navigator']['msMaxTouchPoints'];

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x91a523['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x91a523,'requestAnimationFrame');
if(_0x91a523['requestAnimationFrame']){
var _0xff39a4=0x1,_0x4295fc={

};
_0x91a523['ig']['setAnimation']=function(_0xa22fa4){
var _0x5f0786=_0xff39a4++;
_0x4295fc[_0x5f0786]=!0x0;
var _0x1127b9=function(){
_0x4295fc[_0x5f0786]&&(_0x91a523['requestAnimationFrame'](_0x1127b9),_0xa22fa4());

};
return _0x91a523['requestAnimationFrame'](_0x1127b9),_0x5f0786;

},_0x91a523['ig']['clearAnimation']=function(_0x18db27){
delete _0x4295fc[_0x18db27];

};

}else _0x91a523['ig']['setAnimation']=function(_0x8ccac0){
return _0x91a523['setInterval'](_0x8ccac0,0x3e8/0x3c);

},_0x91a523['ig']['clearAnimation']=function(_0x40046e){
_0x91a523['clearInterval'](_0x40046e);

};
var _0x5d1e72=!0x1,_0xb8402e=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x5ef79c=0x0;
_0x91a523['ig']['Class']=function(){

};
var _0x841fbc=function(_0xc3ed3d){
var _0x35b580=this['prototype'],_0x4bb0e1={

},_0x11ae0f;
for(_0x11ae0f in _0xc3ed3d)'function'==typeof _0xc3ed3d[_0x11ae0f]&&'function'==typeof _0x35b580[_0x11ae0f]&&_0xb8402e['test'](_0xc3ed3d[_0x11ae0f])?(_0x4bb0e1[_0x11ae0f]=_0x35b580[_0x11ae0f],_0x35b580[_0x11ae0f]=function(_0x3afab,_0x275c30){
return function(){
var _0x58561a=this['parent'];
this['parent']=_0x4bb0e1[_0x3afab];
var _0x561b29=_0x275c30['apply'](this,arguments);
return this['parent']=_0x58561a,_0x561b29;

};

}(_0x11ae0f,_0xc3ed3d[_0x11ae0f])):_0x35b580[_0x11ae0f]=_0xc3ed3d[_0x11ae0f];

};
_0x91a523['ig']['Class']['extend']=function(_0x333ed3){
function _0xfee29e(){
if(!_0x5d1e72){
if(this['staticInstantiate']){
var _0x400b76=this['staticInstantiate']['apply'](this,arguments);
if(_0x400b76)return _0x400b76;

}for(var _0x59d99a in this)'object'==typeof this[_0x59d99a]&&(this[_0x59d99a]=ig['copy'](this[_0x59d99a]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x5e002f=this['prototype'];
_0x5d1e72=!0x0;
var _0x1c7fe5=new this();
_0x5d1e72=!0x1;
for(var _0x2a36bd in _0x333ed3)_0x1c7fe5[_0x2a36bd]='function'==typeof _0x333ed3[_0x2a36bd]&&'function'==typeof _0x5e002f[_0x2a36bd]&&_0xb8402e['test'](_0x333ed3[_0x2a36bd])?function(_0x1b5eb1,_0x3b17d3){
return function(){
var _0x83ca9a=this['parent'];
this['parent']=_0x5e002f[_0x1b5eb1];
var _0x18b37d=_0x3b17d3['apply'](this,arguments);
return this['parent']=_0x83ca9a,_0x18b37d;

};

}(_0x2a36bd,_0x333ed3[_0x2a36bd]):_0x333ed3[_0x2a36bd];
return _0xfee29e['prototype']=_0x1c7fe5,_0xfee29e['prototype']['constructor']=_0xfee29e,_0xfee29e['extend']=_0x91a523['ig']['Class']['extend'],_0xfee29e['inject']=_0x841fbc,_0xfee29e['classId']=_0x1c7fe5['classId']=++_0x5ef79c,_0xfee29e;

},_0x91a523['ImpactMixin']&&ig['merge'](ig,_0x91a523['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x33e86e){
return ig['Image']['cache'][_0x33e86e]||null;

},'init':function(_0x3e94ee){
this['path']=_0x3e94ee,this['load']();

},'load':function(_0x10ad95){
this['loaded']?_0x10ad95&&_0x10ad95(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x10ad95||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x2e8ff9){
var _0x23e34a=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x5ed9da=this['width']*_0x2e8ff9,_0x4318db=this['height']*_0x2e8ff9,_0x361fc0=ig['$new']('canvas');
_0x361fc0['width']=_0x5ed9da,_0x361fc0['height']=_0x4318db;
for(var _0x334ef8=_0x361fc0['getContext']('2d'),_0x5c038b=_0x334ef8['getImageData'](0x0,0x0,_0x5ed9da,_0x4318db),_0x4283a6=0x0;
_0x4283a6<_0x4318db;
_0x4283a6++)for(var _0x3765fe=0x0;
_0x3765fe<_0x5ed9da;
_0x3765fe++){
var _0x1191be=0x4*(Math['floor'](_0x4283a6/_0x2e8ff9)*this['width']+Math['floor'](_0x3765fe/_0x2e8ff9)),_0x4543a3=0x4*(_0x4283a6*_0x5ed9da+_0x3765fe);
_0x5c038b['data'][_0x4543a3]=_0x23e34a['data'][_0x1191be],_0x5c038b['data'][_0x4543a3+0x1]=_0x23e34a['data'][_0x1191be+0x1],_0x5c038b['data'][_0x4543a3+0x2]=_0x23e34a['data'][_0x1191be+0x2],_0x5c038b['data'][_0x4543a3+0x3]=_0x23e34a['data'][_0x1191be+0x3];

}_0x334ef8['putImageData'](_0x5c038b,0x0,0x0),this['data']=_0x361fc0;

},'draw':function(_0x26ff72,_0x31a24d,_0x2b5652,_0x3e35cc,_0x31b135,_0x246a7a){
if(this['loaded']){
var _0x33f338=ig['system']['scale'];
_0x31b135=(_0x31b135?_0x31b135:this['width'])*_0x33f338,_0x246a7a=(_0x246a7a?_0x246a7a:this['height'])*_0x33f338,ig['system']['context']['drawImage'](this['data'],_0x2b5652?_0x2b5652*_0x33f338:0x0,_0x3e35cc?_0x3e35cc*_0x33f338:0x0,_0x31b135,_0x246a7a,ig['system']['getDrawPos'](_0x26ff72),ig['system']['getDrawPos'](_0x31a24d),_0x31b135,_0x246a7a),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x3d7813,_0x31ae3a,_0x3ea868,_0x2ab5c6,_0x2984f0,_0x470eee,_0x135b0a){
_0x2984f0=_0x2984f0?_0x2984f0:_0x2ab5c6;
if(this['loaded']&&!(_0x2ab5c6>this['width']||_0x2984f0>this['height'])){
var _0x57321d=ig['system']['scale'],_0x3034fa=Math['floor'](_0x2ab5c6*_0x57321d),_0x13a82d=Math['floor'](_0x2984f0*_0x57321d),_0x2d1f87=_0x470eee?-0x1:0x1,_0x4ae045=_0x135b0a?-0x1:0x1;
if(_0x470eee||_0x135b0a)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x2d1f87,_0x4ae045);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x3ea868*_0x2ab5c6)%this['width']*_0x57321d,Math['floor'](_0x3ea868*_0x2ab5c6/this['width'])*_0x2984f0*_0x57321d,_0x3034fa,_0x13a82d,ig['system']['getDrawPos'](_0x3d7813)*_0x2d1f87-(_0x470eee?_0x3034fa:0x0),ig['system']['getDrawPos'](_0x31ae3a)*_0x4ae045-(_0x135b0a?_0x13a82d:0x0),_0x3034fa,_0x13a82d),(_0x470eee||_0x135b0a)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x2804a5 in ig['Image']['cache'])ig['Image']['cache'][_0x2804a5]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x2349fc){
this['_loadMetrics'](this['data']),this['parent'](_0x2349fc),this['height']-=0x2;

},'widthForString':function(_0x4a3bbf){
if(-0x1!==_0x4a3bbf['indexOf']('\x0a')){
_0x4a3bbf=_0x4a3bbf['split']('\x0a');
for(var _0x44e696=0x0,_0x3bceb7=0x0;
_0x3bceb7<_0x4a3bbf['length'];
_0x3bceb7++)_0x44e696=Math['max'](_0x44e696,this['_widthForLine'](_0x4a3bbf[_0x3bceb7]));
return _0x44e696;

}return this['_widthForLine'](_0x4a3bbf);

},'_widthForLine':function(_0x421ac1){
for(var _0x462ce7=0x0,_0x1a0881=0x0;
_0x1a0881<_0x421ac1['length'];
_0x1a0881++)_0x462ce7+=this['widthMap'][_0x421ac1['charCodeAt'](_0x1a0881)-this['firstChar']];
return 0x0<_0x421ac1['length']&&(_0x462ce7+=this['letterSpacing']*(_0x421ac1['length']-0x1)),_0x462ce7;

},'heightForString':function(_0x249462){
return _0x249462['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x1941ee,_0x4160b2,_0x340abc,_0x265fe2){
'string'!=typeof _0x1941ee&&(_0x1941ee=_0x1941ee['toString']());
if(-0x1!==_0x1941ee['indexOf']('\x0a')){
_0x1941ee=_0x1941ee['split']('\x0a');
for(var _0x3c171e=this['height']+this['lineSpacing'],_0x21c99=0x0;
_0x21c99<_0x1941ee['length'];
_0x21c99++)this['draw'](_0x1941ee[_0x21c99],_0x4160b2,_0x340abc+_0x21c99*_0x3c171e,_0x265fe2);

}else{
if(_0x265fe2==ig['Font']['ALIGN']['RIGHT']||_0x265fe2==ig['Font']['ALIGN']['CENTER'])_0x21c99=this['_widthForLine'](_0x1941ee),_0x4160b2-=_0x265fe2==ig['Font']['ALIGN']['CENTER']?_0x21c99/0x2:_0x21c99;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x21c99=0x0;
_0x21c99<_0x1941ee['length'];
_0x21c99++)_0x265fe2=_0x1941ee['charCodeAt'](_0x21c99),_0x4160b2+=this['_drawChar'](_0x265fe2-this['firstChar'],_0x4160b2,_0x340abc);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x1941ee['length'];

}
},'_drawChar':function(_0x13fa15,_0x4cdda2,_0x379542){
if(!this['loaded']||0x0>_0x13fa15||_0x13fa15>=this['indices']['length'])return 0x0;
var _0xa5b736=ig['system']['scale'],_0x1092ea=this['widthMap'][_0x13fa15]*_0xa5b736,_0x5344a9=this['height']*_0xa5b736;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x13fa15]*_0xa5b736,0x0,_0x1092ea,_0x5344a9,ig['system']['getDrawPos'](_0x4cdda2),ig['system']['getDrawPos'](_0x379542),_0x1092ea,_0x5344a9),this['widthMap'][_0x13fa15]+this['letterSpacing'];

},'_loadMetrics':function(_0x1156d8){
this['widthMap']=[],this['indices']=[];
for(var _0x45af17=ig['getImagePixels'](_0x1156d8,0x0,_0x1156d8['height']-0x1,_0x1156d8['width'],0x1),_0x27d559=0x0,_0x4f87b3=0x0;
_0x4f87b3<_0x1156d8['width'];
_0x4f87b3++){
var _0x56def9=0x4*_0x4f87b3+0x3;
0x7f<_0x45af17['data'][_0x56def9]?_0x27d559++:0x80>_0x45af17['data'][_0x56def9]&&_0x27d559&&(this['widthMap']['push'](_0x27d559),this['indices']['push'](_0x4f87b3-_0x27d559),_0x27d559=0x0);

}this['widthMap']['push'](_0x27d559),this['indices']['push'](_0x4f87b3-_0x27d559);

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
for(var _0x4e7341=new Audio(),_0x3482b3=0x0;
_0x3482b3<ig['Sound']['use']['length'];
_0x3482b3++){
var _0x28ef48=ig['Sound']['use'][_0x3482b3];
if(_0x4e7341['canPlayType'](_0x28ef48['mime'])){
this['format']=_0x28ef48;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1),ig['Sound']['enabled']&&ig['Sound']['useWebAudio']&&(this['audioContext']=new AudioContext(),this['boundWebAudioUnlock']=this['unlockWebAudio']['bind'](this),ig['system']['canvas']['addEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1));

}
},'unlockWebAudio':function(){
ig['system']['canvas']['removeEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['removeEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1);
var _0xffd84c=this['audioContext']['createBuffer'](0x1,0x1,0x5622),_0x5dcd13=this['audioContext']['createBufferSource']();
_0x5dcd13['buffer']=_0xffd84c,_0x5dcd13['connect'](this['audioContext']['destination']),_0x5dcd13['start'](0x0);

},'load':function(_0x1222e1,_0x38f1e2,_0x1957df){
return _0x38f1e2&&ig['Sound']['useWebAudio']?this['loadWebAudio'](_0x1222e1,_0x38f1e2,_0x1957df):this['loadHTML5Audio'](_0x1222e1,_0x38f1e2,_0x1957df);

},'loadWebAudio':function(_0x2fb034,_0x1955ab,_0x405d6d){
_0x1955ab=ig['prefix']+_0x2fb034['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x2fb034])return this['clips'][_0x2fb034];
var _0x3d5279=new ig['Sound']['WebAudioSource']();
this['clips'][_0x2fb034]=_0x3d5279;
var _0x469657=new XMLHttpRequest();
_0x469657['open']('GET',_0x1955ab,!0x0),_0x469657['responseType']='arraybuffer';
var _0x481970=this;
return _0x469657['onload']=function(_0x3a48a3){
_0x481970['audioContext']['decodeAudioData'](_0x469657['response'],function(_0x2b8c2b){
_0x3d5279['buffer']=_0x2b8c2b,_0x405d6d&&_0x405d6d(_0x2fb034,!0x0,_0x3a48a3);

},function(_0x5a64ac){
_0x405d6d&&_0x405d6d(_0x2fb034,!0x1,_0x5a64ac);

});

},_0x469657['onerror']=function(_0x229bd3){
_0x405d6d&&_0x405d6d(_0x2fb034,!0x1,_0x229bd3);

},_0x469657['send'](),_0x3d5279;

},'loadHTML5Audio':function(_0x3a6440,_0x5356b8,_0x51326c){
var _0x112281=ig['prefix']+_0x3a6440['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x3a6440]){
if(this['clips'][_0x3a6440]instanceof ig['Sound']['WebAudioSource'])return this['clips'][_0x3a6440];
if(_0x5356b8&&this['clips'][_0x3a6440]['length']<ig['Sound']['channels'])for(_0x5356b8=this['clips'][_0x3a6440]['length'];
_0x5356b8<ig['Sound']['channels'];
_0x5356b8++){
var _0x2bd5da=new Audio(_0x112281);
_0x2bd5da['load'](),this['clips'][_0x3a6440]['push'](_0x2bd5da);

}return this['clips'][_0x3a6440][0x0];

}var _0x24c0fb=new Audio(_0x112281);
_0x51326c&&(ig['ua']['mobile']?setTimeout(function(){
_0x51326c(_0x3a6440,!0x0,null);

},0x0):(_0x24c0fb['addEventListener']('canplaythrough',function _0x2114f8(_0x4caccc){
_0x24c0fb['removeEventListener']('canplaythrough',_0x2114f8,!0x1),_0x51326c(_0x3a6440,!0x0,_0x4caccc);

},!0x1),_0x24c0fb['addEventListener']('error',function(_0x33e923){
_0x51326c(_0x3a6440,!0x1,_0x33e923);

},!0x1))),_0x24c0fb['preload']='auto',_0x24c0fb['load'](),this['clips'][_0x3a6440]=[_0x24c0fb];
if(_0x5356b8){
for(_0x5356b8=0x1;
_0x5356b8<ig['Sound']['channels'];
_0x5356b8++)_0x2bd5da=new Audio(_0x112281),_0x2bd5da['load'](),this['clips'][_0x3a6440]['push'](_0x2bd5da);

}return _0x24c0fb;

},'get':function(_0x43847b){
if((_0x43847b=this['clips'][_0x43847b])&&_0x43847b instanceof ig['Sound']['WebAudioSource'])return _0x43847b;
for(var _0x502e2e=0x0,_0x28a4fc;
_0x28a4fc=_0x43847b[_0x502e2e++];
)if(_0x28a4fc['paused']||_0x28a4fc['ended'])return _0x28a4fc['ended']&&(_0x28a4fc['currentTime']=0x0),_0x28a4fc;
return _0x43847b[0x0]['pause'](),_0x43847b[0x0]['currentTime']=0x0,_0x43847b[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
});

},'add':function(_0x246c4a,_0x20ed55){
if(ig['Sound']['enabled']){
var _0x4e6026=_0x246c4a instanceof ig['Sound']?_0x246c4a['path']:_0x246c4a,_0x3a534c=ig['soundManager']['load'](_0x4e6026,!0x1);
if(_0x3a534c instanceof ig['Sound']['WebAudioSource'])throw ig['system']['stopRunLoop'](),'Sound\x20\x27'+_0x4e6026+'\x27\x20loaded\x20as\x20Multichannel\x20but\x20used\x20for\x20Music.\x20Set\x20the\x20multiChannel\x20param\x20to\x20false\x20when\x20loading,\x20e.g.:\x20new\x20ig.Sound(path,\x20false)';
_0x3a534c['loop']=this['_loop'],_0x3a534c['volume']=this['_volume'],_0x3a534c['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x3a534c),_0x20ed55&&(this['namedTracks'][_0x20ed55]=_0x3a534c),this['currentTrack']||(this['currentTrack']=_0x3a534c);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x1b4472){
if(_0x1b4472&&this['namedTracks'][_0x1b4472])_0x1b4472=this['namedTracks'][_0x1b4472],_0x1b4472!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x1b4472);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0xaf1bd){
this['_loop']=_0xaf1bd;
for(var _0x55fb71 in this['tracks'])this['tracks'][_0x55fb71]['loop']=_0xaf1bd;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x5849d8){
this['_volume']=_0x5849d8['limit'](0x0,0x1);
for(var _0x326430 in this['tracks'])this['tracks'][_0x326430]['volume']=this['_volume'];

},'fadeOut':function(_0x4bd177){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['_fadeTimer']=new ig['Timer'](_0x4bd177),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x2f184b=this['_fadeTimer']['delta']()['map'](-this['_fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x2f184b?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x2f184b;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'_loop':!0x1,'init':function(_0x392d3a,_0x479f91){
this['path']=_0x392d3a,this['multiChannel']=!0x1!==_0x479f91,Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
}),this['load']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x39aa78){
this['_loop']=_0x39aa78,this['currentClip']&&(this['currentClip']['loop']=_0x39aa78);

},'load':function(_0xb233b0){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0xb233b0):ig['addResource'](this):_0xb233b0&&_0xb233b0(this['path'],!0x0);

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
var _0x479cce=ig['soundManager']['audioContext']['createBufferSource']();
_0x479cce['buffer']=this['buffer'],_0x479cce['connect'](this['gain']),_0x479cce['loop']=this['_loop'];
var _0x54e5eb=this;
this['sources']['push'](_0x479cce),_0x479cce['onended']=function(){
_0x54e5eb['sources']['erase'](_0x479cce);

},_0x479cce['start'](0x0);

}
},'pause':function(){
for(var _0x250e22=0x0;
_0x250e22<this['sources']['length'];
_0x250e22++)try{
this['sources'][_0x250e22]['stop']();

}catch(_0x502813){

}
},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x439d84){
this['_loop']=_0x439d84;
for(var _0x480e0a=0x0;
_0x480e0a<this['sources']['length'];
_0x480e0a++)this['sources'][_0x480e0a]['loop']=_0x439d84;

},'getVolume':function(){
return this['gain']['gain']['value'];

},'setVolume':function(_0x5a4d78){
this['gain']['gain']['value']=_0x5a4d78;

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0xb44193,_0x35f195){
this['gameClass']=_0xb44193,this['resources']=_0x35f195,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x3f605a=0x0;
_0x3f605a<this['resources']['length'];
_0x3f605a++)this['_unloaded']['push'](this['resources'][_0x3f605a]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x5329e8=0x0;
_0x5329e8<this['resources']['length'];
_0x5329e8++)this['loadResource'](this['resources'][_0x5329e8]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x2f42cf){
_0x2f42cf['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']),ig['system']['setGame'](this['gameClass']));

},'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
var _0x476205=ig['system']['scale'],_0x1dc257=(0.6*ig['system']['width'])['floor'](),_0x25420c=(0.1*ig['system']['height'])['floor'](),_0x539852=(0.5*ig['system']['width']-_0x1dc257/0x2)['floor'](),_0x5ad45a=(0.5*ig['system']['height']-_0x25420c/0x2)['floor']();
ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x539852*_0x476205,_0x5ad45a*_0x476205,_0x1dc257*_0x476205,_0x25420c*_0x476205),ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](_0x539852*_0x476205+_0x476205,_0x5ad45a*_0x476205+_0x476205,_0x1dc257*_0x476205-_0x476205-_0x476205,_0x25420c*_0x476205-_0x476205-_0x476205),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x539852*_0x476205,_0x5ad45a*_0x476205,_0x1dc257*_0x476205*this['_drawStatus'],_0x25420c*_0x476205);

},'_loadCallback':function(_0xe39362,_0x2d41d8){
if(_0x2d41d8)this['_unloaded']['erase'](_0xe39362);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0xe39362;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x589210){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x589210||0x0;

},'set':function(_0x5b4696){
this['target']=_0x5b4696||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x1ab8b6=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x1ab8b6;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x4b82e8=Date['now']();
ig['Timer']['time']+=Math['min']((_0x4b82e8-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x4b82e8;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x454f2b,_0x294f80,_0x1f3559,_0xc3d0f0,_0x40ef68){
this['fps']=_0x294f80,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x454f2b),this['resize'](_0x1f3559,_0xc3d0f0,_0x40ef68),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x488101,_0x15f8fa,_0x38aae1){
this['width']=_0x488101,this['height']=_0x15f8fa,this['scale']=_0x38aae1||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x60a249){
this['running']?this['newGameClass']=_0x60a249:this['setGameNow'](_0x60a249);

},'setGameNow':function(_0x131958){
ig['game']=new _0x131958(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0xc4c6b8){
if('function'==typeof _0xc4c6b8['run'])this['delegate']=_0xc4c6b8,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x572959){
this['context']['fillStyle']=_0x572959,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x270fb2){
return Math['round'](_0x270fb2)*this['scale'];

},'SMOOTH':function(_0xfe9e7a){
return Math['round'](_0xfe9e7a*this['scale']);

},'SUBPIXEL':function(_0x19da1e){
return _0x19da1e*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x531633,_0x144c53){
ig['setVendorAttribute'](_0x144c53,'imageSmoothingEnabled',!0x1),_0x531633['style']['imageRendering']='-moz-crisp-edges',_0x531633['style']['imageRendering']='-o-crisp-edges',_0x531633['style']['imageRendering']='-webkit-optimize-contrast',_0x531633['style']['imageRendering']='crisp-edges',_0x531633['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x4355b7,_0x59641e){
ig['setVendorAttribute'](_0x59641e,'imageSmoothingEnabled',!0x0),_0x4355b7['style']['imageRendering']='',_0x4355b7['style']['msInterpolationMode']='';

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

},'mousewheel':function(_0x2ea305){
var _0x5d2bf0=this['bindings'][0x0>_0x2ea305['deltaY']?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x5d2bf0&&(this['actions'][_0x5d2bf0]=!0x0,this['presses'][_0x5d2bf0]=!0x0,this['delayedKeyup'][_0x5d2bf0]=!0x0,_0x2ea305['stopPropagation'](),_0x2ea305['preventDefault']());

},'mousemove':function(_0x5cb296){
var _0x42a580=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']),_0x34d05c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x34d05c=ig['system']['canvas']['getBoundingClientRect']()),_0x5cb296=_0x5cb296['touches']?_0x5cb296['touches'][0x0]:_0x5cb296,this['mouse']['x']=(_0x5cb296['clientX']-_0x34d05c['left'])/_0x42a580,this['mouse']['y']=(_0x5cb296['clientY']-_0x34d05c['top'])/_0x42a580;

},'contextmenu':function(_0x339dc6){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x339dc6['stopPropagation'](),_0x339dc6['preventDefault']());

},'keydown':function(_0x19424d){
var _0x27f0bd=_0x19424d['target']['tagName'];
if(!('INPUT'==_0x27f0bd||'TEXTAREA'==_0x27f0bd)){
if(_0x27f0bd='keydown'==_0x19424d['type']?_0x19424d['keyCode']:0x2==_0x19424d['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],0x0>_0x27f0bd&&!ig['ua']['mobile']&&window['focus'](),('touchstart'==_0x19424d['type']||'mousedown'==_0x19424d['type'])&&this['mousemove'](_0x19424d),_0x27f0bd=this['bindings'][_0x27f0bd])this['actions'][_0x27f0bd]=!0x0,this['locks'][_0x27f0bd]||(this['presses'][_0x27f0bd]=!0x0,this['locks'][_0x27f0bd]=!0x0),_0x19424d['preventDefault']();

}
},'keyup':function(_0x58d9f0){
var _0x5d1850=_0x58d9f0['target']['tagName'];
if(!('INPUT'==_0x5d1850||'TEXTAREA'==_0x5d1850)){
if(_0x5d1850=this['bindings']['keyup'==_0x58d9f0['type']?_0x58d9f0['keyCode']:0x2==_0x58d9f0['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x5d1850]=!0x0,_0x58d9f0['preventDefault']();

}
},'devicemotion':function(_0x1a088e){
this['accel']=_0x1a088e['accelerationIncludingGravity'];

},'bind':function(_0x2462a0,_0x307ff1){
0x0>_0x2462a0?this['initMouse']():0x0<_0x2462a0&&this['initKeyboard'](),this['bindings'][_0x2462a0]=_0x307ff1;

},'bindTouch':function(_0x4de5ba,_0x1b983d){
var _0x327d30=ig['$'](_0x4de5ba),_0x15defe=this;
_0x327d30['addEventListener']('touchstart',function(_0x54f5f2){
_0x15defe['touchStart'](_0x54f5f2,_0x1b983d);

},!0x1),_0x327d30['addEventListener']('touchend',function(_0x46ebe5){
_0x15defe['touchEnd'](_0x46ebe5,_0x1b983d);

},!0x1),_0x327d30['addEventListener']('MSPointerDown',function(_0x2cbc41){
_0x15defe['touchStart'](_0x2cbc41,_0x1b983d);

},!0x1),_0x327d30['addEventListener']('MSPointerUp',function(_0x124379){
_0x15defe['touchEnd'](_0x124379,_0x1b983d);

},!0x1);

},'unbind':function(_0xb73ca9){
this['delayedKeyup'][this['bindings'][_0xb73ca9]]=!0x0,this['bindings'][_0xb73ca9]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x16e518){
return this['actions'][_0x16e518];

},'pressed':function(_0x249896){
return this['presses'][_0x249896];

},'released':function(_0x322347){
return!!this['delayedKeyup'][_0x322347];

},'clearPressed':function(){
for(var _0x2322b7 in this['delayedKeyup'])this['actions'][_0x2322b7]=!0x1,this['locks'][_0x2322b7]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x383012,_0x4e7bd6){
return this['actions'][_0x4e7bd6]=!0x0,this['presses'][_0x4e7bd6]=!0x0,_0x383012['stopPropagation'](),_0x383012['preventDefault'](),!0x1;

},'touchEnd':function(_0x3421bc,_0x3b2013){
return this['delayedKeyup'][_0x3b2013]=!0x0,_0x3421bc['stopPropagation'](),_0x3421bc['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x1091ce,_0x232e8c,_0x3b461b,_0x5302de,_0x184593,_0x21995c,_0x4b11a0){
ig['system']=new ig['System'](_0x1091ce,_0x3b461b,_0x5302de,_0x184593,_0x21995c||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x4b11a0||ig['Loader'])(_0x232e8c,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x5ac0dc,_0x381ae6,_0x299295){
this['width']=_0x381ae6,this['height']=_0x299295,this['image']=new ig['Image'](_0x5ac0dc);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frameTime':0x0,'frame':0x0,'tile':0x0,'stop':!0x1,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x243749,_0xa47d3,_0xec793f,_0x369fbc){
this['sheet']=_0x243749,this['pivot']={
'x':_0x243749['width']/0x2,'y':_0x243749['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0xa47d3,this['sequence']=_0xec793f,this['stop']=!!_0x369fbc,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x3dc8b9){
this['timer']['set'](this['frameTime']*-_0x3dc8b9-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x3c0229=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x3c0229/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x3c0229%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x1d3f66,_0x1acfbc){
var _0x5e9977=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x1d3f66>ig['system']['width']||_0x1acfbc>ig['system']['height']||(0x0>_0x1d3f66+_0x5e9977||0x0>_0x1acfbc+_0x5e9977)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x1d3f66,_0x1acfbc,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x1d3f66+this['pivot']['x']),ig['system']['getDrawPos'](_0x1acfbc+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x34fc31,_0x5e2e40,_0xcde70c){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x34fc31,this['pos']['y']=this['last']['y']=_0x5e2e40,ig['merge'](this,_0xcde70c);

},'reset':function(_0x1f59eb,_0x2023f7,_0x48f0a3){
var _0x375c1a=this['constructor']['prototype'];
this['pos']['x']=_0x1f59eb,this['pos']['y']=_0x2023f7,this['last']['x']=_0x1f59eb,this['last']['y']=_0x2023f7,this['vel']['x']=_0x375c1a['vel']['x'],this['vel']['y']=_0x375c1a['vel']['y'],this['accel']['x']=_0x375c1a['accel']['x'],this['accel']['y']=_0x375c1a['accel']['y'],this['health']=_0x375c1a['health'],this['_killed']=_0x375c1a['_killed'],this['standing']=_0x375c1a['standing'],this['type']=_0x375c1a['type'],this['checkAgainst']=_0x375c1a['checkAgainst'],this['collides']=_0x375c1a['collides'],ig['merge'](this,_0x48f0a3);

},'addAnim':function(_0x46f3a0,_0x37d6ef,_0x3cab74,_0x104f44){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x46f3a0+'\x20to.';
return _0x37d6ef=new ig['Animation'](this['animSheet'],_0x37d6ef,_0x3cab74,_0x104f44),this['anims'][_0x46f3a0]=_0x37d6ef,this['currentAnim']||(this['currentAnim']=_0x37d6ef),_0x37d6ef;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x422967=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x422967),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x31bffb,_0x4475a9,_0x55b391,_0x280698){
return _0x4475a9?(_0x31bffb+_0x4475a9*ig['system']['tick'])['limit'](-_0x280698,_0x280698):_0x55b391?(_0x4475a9=_0x55b391*ig['system']['tick'],0x0<_0x31bffb-_0x4475a9?_0x31bffb-_0x4475a9:0x0>_0x31bffb+_0x4475a9?_0x31bffb+_0x4475a9:0x0):_0x31bffb['limit'](-_0x280698,_0x280698);

},'handleMovementTrace':function(_0x5735e4){
this['standing']=!0x1,_0x5735e4['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x5735e4['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x5735e4['collision']['slope']){
var _0x28d6bc=_0x5735e4['collision']['slope'];
if(0x0<this['bounciness']){
var _0x50a101=this['vel']['x']*_0x28d6bc['nx']+this['vel']['y']*_0x28d6bc['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x28d6bc['nx']*_0x50a101)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x28d6bc['ny']*_0x50a101)*this['bounciness'];

}else _0x50a101=(this['vel']['x']*_0x28d6bc['x']+this['vel']['y']*_0x28d6bc['y'])/(_0x28d6bc['x']*_0x28d6bc['x']+_0x28d6bc['y']*_0x28d6bc['y']),this['vel']['x']=_0x28d6bc['x']*_0x50a101,this['vel']['y']=_0x28d6bc['y']*_0x50a101,_0x28d6bc=Math['atan2'](_0x28d6bc['x'],_0x28d6bc['y']),_0x28d6bc>this['slopeStanding']['min']&&_0x28d6bc<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x5735e4['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x48f821){
this['health']-=_0x48f821,0x0>=this['health']&&this['kill']();

},'touches':function(_0xced10d){
return!(this['pos']['x']>=_0xced10d['pos']['x']+_0xced10d['size']['x']||this['pos']['x']+this['size']['x']<=_0xced10d['pos']['x']||this['pos']['y']>=_0xced10d['pos']['y']+_0xced10d['size']['y']||this['pos']['y']+this['size']['y']<=_0xced10d['pos']['y']);

},'distanceTo':function(_0x36a254){
var _0x3f940a=this['pos']['x']+this['size']['x']/0x2-(_0x36a254['pos']['x']+_0x36a254['size']['x']/0x2);
return _0x36a254=this['pos']['y']+this['size']['y']/0x2-(_0x36a254['pos']['y']+_0x36a254['size']['y']/0x2),Math['sqrt'](_0x3f940a*_0x3f940a+_0x36a254*_0x36a254);

},'angleTo':function(_0x84021e){
return Math['atan2'](_0x84021e['pos']['y']+_0x84021e['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x84021e['pos']['x']+_0x84021e['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x421b28,_0x4d255c){
_0x421b28['checkAgainst']&_0x4d255c['type']&&_0x421b28['check'](_0x4d255c),_0x4d255c['checkAgainst']&_0x421b28['type']&&_0x4d255c['check'](_0x421b28),_0x421b28['collides']&&_0x4d255c['collides']&&_0x421b28['collides']+_0x4d255c['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x421b28,_0x4d255c);

},ig['Entity']['solveCollision']=function(_0x12117f,_0xa9ec15){
var _0x5937fc=null;
if(_0x12117f['collides']==ig['Entity']['COLLIDES']['LITE']||_0xa9ec15['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x5937fc=_0x12117f;
else{
if(_0xa9ec15['collides']==ig['Entity']['COLLIDES']['LITE']||_0x12117f['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x5937fc=_0xa9ec15;

}_0x12117f['last']['x']+_0x12117f['size']['x']>_0xa9ec15['last']['x']&&_0x12117f['last']['x']<_0xa9ec15['last']['x']+_0xa9ec15['size']['x']?(_0x12117f['last']['y']<_0xa9ec15['last']['y']?ig['Entity']['seperateOnYAxis'](_0x12117f,_0xa9ec15,_0x5937fc):ig['Entity']['seperateOnYAxis'](_0xa9ec15,_0x12117f,_0x5937fc),_0x12117f['collideWith'](_0xa9ec15,'y'),_0xa9ec15['collideWith'](_0x12117f,'y')):_0x12117f['last']['y']+_0x12117f['size']['y']>_0xa9ec15['last']['y']&&_0x12117f['last']['y']<_0xa9ec15['last']['y']+_0xa9ec15['size']['y']&&(_0x12117f['last']['x']<_0xa9ec15['last']['x']?ig['Entity']['seperateOnXAxis'](_0x12117f,_0xa9ec15,_0x5937fc):ig['Entity']['seperateOnXAxis'](_0xa9ec15,_0x12117f,_0x5937fc),_0x12117f['collideWith'](_0xa9ec15,'x'),_0xa9ec15['collideWith'](_0x12117f,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x297c18,_0x408aa6,_0x34b6b7){
var _0x112d42=_0x297c18['pos']['x']+_0x297c18['size']['x']-_0x408aa6['pos']['x'];
_0x34b6b7?(_0x34b6b7['vel']['x']=-_0x34b6b7['vel']['x']*_0x34b6b7['bounciness']+(_0x297c18===_0x34b6b7?_0x408aa6:_0x297c18)['vel']['x'],_0x408aa6=ig['game']['collisionMap']['trace'](_0x34b6b7['pos']['x'],_0x34b6b7['pos']['y'],_0x34b6b7==_0x297c18?-_0x112d42:_0x112d42,0x0,_0x34b6b7['size']['x'],_0x34b6b7['size']['y']),_0x34b6b7['pos']['x']=_0x408aa6['pos']['x']):(_0x34b6b7=(_0x297c18['vel']['x']-_0x408aa6['vel']['x'])/0x2,_0x297c18['vel']['x']=-_0x34b6b7,_0x408aa6['vel']['x']=_0x34b6b7,_0x34b6b7=ig['game']['collisionMap']['trace'](_0x297c18['pos']['x'],_0x297c18['pos']['y'],-_0x112d42/0x2,0x0,_0x297c18['size']['x'],_0x297c18['size']['y']),_0x297c18['pos']['x']=Math['floor'](_0x34b6b7['pos']['x']),_0x297c18=ig['game']['collisionMap']['trace'](_0x408aa6['pos']['x'],_0x408aa6['pos']['y'],_0x112d42/0x2,0x0,_0x408aa6['size']['x'],_0x408aa6['size']['y']),_0x408aa6['pos']['x']=Math['ceil'](_0x297c18['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x5120a9,_0x107ec5,_0x4b8968){
var _0x563fdb=_0x5120a9['pos']['y']+_0x5120a9['size']['y']-_0x107ec5['pos']['y'];
if(_0x4b8968){
_0x107ec5=_0x5120a9===_0x4b8968?_0x107ec5:_0x5120a9,_0x4b8968['vel']['y']=-_0x4b8968['vel']['y']*_0x4b8968['bounciness']+_0x107ec5['vel']['y'];
var _0x37888b=0x0;
_0x4b8968==_0x5120a9&&Math['abs'](_0x4b8968['vel']['y']-_0x107ec5['vel']['y'])<_0x4b8968['minBounceVelocity']&&(_0x4b8968['standing']=!0x0,_0x37888b=_0x107ec5['vel']['x']*ig['system']['tick']),_0x5120a9=ig['game']['collisionMap']['trace'](_0x4b8968['pos']['x'],_0x4b8968['pos']['y'],_0x37888b,_0x4b8968==_0x5120a9?-_0x563fdb:_0x563fdb,_0x4b8968['size']['x'],_0x4b8968['size']['y']),_0x4b8968['pos']['y']=_0x5120a9['pos']['y'],_0x4b8968['pos']['x']=_0x5120a9['pos']['x'];

}else ig['game']['gravity']&&(_0x107ec5['standing']||0x0<_0x5120a9['vel']['y'])?(_0x4b8968=ig['game']['collisionMap']['trace'](_0x5120a9['pos']['x'],_0x5120a9['pos']['y'],0x0,-(_0x5120a9['pos']['y']+_0x5120a9['size']['y']-_0x107ec5['pos']['y']),_0x5120a9['size']['x'],_0x5120a9['size']['y']),_0x5120a9['pos']['y']=_0x4b8968['pos']['y'],0x0<_0x5120a9['bounciness']&&_0x5120a9['vel']['y']>_0x5120a9['minBounceVelocity']?_0x5120a9['vel']['y']*=-_0x5120a9['bounciness']:(_0x5120a9['standing']=!0x0,_0x5120a9['vel']['y']=0x0)):(_0x4b8968=(_0x5120a9['vel']['y']-_0x107ec5['vel']['y'])/0x2,_0x5120a9['vel']['y']=-_0x4b8968,_0x107ec5['vel']['y']=_0x4b8968,_0x37888b=_0x107ec5['vel']['x']*ig['system']['tick'],_0x4b8968=ig['game']['collisionMap']['trace'](_0x5120a9['pos']['x'],_0x5120a9['pos']['y'],_0x37888b,-_0x563fdb/0x2,_0x5120a9['size']['x'],_0x5120a9['size']['y']),_0x5120a9['pos']['y']=_0x4b8968['pos']['y'],_0x5120a9=ig['game']['collisionMap']['trace'](_0x107ec5['pos']['x'],_0x107ec5['pos']['y'],0x0,_0x563fdb/0x2,_0x107ec5['size']['x'],_0x107ec5['size']['y']),_0x107ec5['pos']['y']=_0x5120a9['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'pxWidth':0x1,'pxHeight':0x1,'data':[[]],'name':null,'init':function(_0x2cf8dd,_0x20501e){
this['tilesize']=_0x2cf8dd,this['data']=_0x20501e,this['height']=_0x20501e['length'],this['width']=_0x20501e[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x5a46d2,_0x861d15){
var _0x119f2e=Math['floor'](_0x5a46d2/this['tilesize']),_0x40ccd7=Math['floor'](_0x861d15/this['tilesize']);
return 0x0<=_0x119f2e&&_0x119f2e<this['width']&&0x0<=_0x40ccd7&&_0x40ccd7<this['height']?this['data'][_0x40ccd7][_0x119f2e]:0x0;

},'setTile':function(_0x2255d5,_0x16270d,_0x5ed5c5){
_0x2255d5=Math['floor'](_0x2255d5/this['tilesize']),_0x16270d=Math['floor'](_0x16270d/this['tilesize']),0x0<=_0x2255d5&&_0x2255d5<this['width']&&0x0<=_0x16270d&&_0x16270d<this['height']&&(this['data'][_0x16270d][_0x2255d5]=_0x5ed5c5);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x196d05,_0x179eeb,_0x4b7513){
this['parent'](_0x196d05,_0x179eeb),this['tiledef']=_0x4b7513||ig['CollisionMap']['defaultTileDef'];
for(var _0x4a1dfe in this['tiledef'])_0x4a1dfe|0x0>this['lastSlope']&&(this['lastSlope']=_0x4a1dfe|0x0);

},'trace':function(_0x14474a,_0x123cd0,_0xb10cd5,_0x1f8078,_0x56bd1b,_0xfd3e3e){
var _0x286acd={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x14474a,'y':_0x123cd0
},'tile':{
'x':0x0,'y':0x0
}
},_0x2807ed=Math['ceil']((Math['max'](Math['abs'](_0xb10cd5),Math['abs'](_0x1f8078))+0.1)/this['tilesize']);
if(0x1<_0x2807ed){
for(var _0x29f0a2=_0xb10cd5/_0x2807ed,_0x1240f=_0x1f8078/_0x2807ed,_0x354acf=0x0;
_0x354acf<_0x2807ed&&(_0x29f0a2||_0x1240f)&&!(this['_traceStep'](_0x286acd,_0x14474a,_0x123cd0,_0x29f0a2,_0x1240f,_0x56bd1b,_0xfd3e3e,_0xb10cd5,_0x1f8078,_0x354acf),_0x14474a=_0x286acd['pos']['x'],_0x123cd0=_0x286acd['pos']['y'],_0x286acd['collision']['x']&&(_0xb10cd5=_0x29f0a2=0x0),_0x286acd['collision']['y']&&(_0x1f8078=_0x1240f=0x0),_0x286acd['collision']['slope']);
_0x354acf++);

}else this['_traceStep'](_0x286acd,_0x14474a,_0x123cd0,_0xb10cd5,_0x1f8078,_0x56bd1b,_0xfd3e3e,_0xb10cd5,_0x1f8078,0x0);
return _0x286acd;

},'_traceStep':function(_0x35a112,_0x32d2d4,_0x3866ee,_0xdddcdd,_0x6abfd5,_0x22e561,_0x498cbb,_0x4ed203,_0x20e599,_0x1a7fbc){
_0x35a112['pos']['x']+=_0xdddcdd,_0x35a112['pos']['y']+=_0x6abfd5;
var _0x3f8953=0x0;
if(_0xdddcdd){
var _0x22ce0c=0x0<_0xdddcdd?_0x22e561:0x0,_0x2712ef=0x0>_0xdddcdd?this['tilesize']:0x0,_0x3f8953=Math['max'](Math['floor'](_0x3866ee/this['tilesize']),0x0),_0xab1e45=Math['min'](Math['ceil']((_0x3866ee+_0x498cbb)/this['tilesize']),this['height']);
_0xdddcdd=Math['floor']((_0x35a112['pos']['x']+_0x22ce0c)/this['tilesize']);
var _0x44c2a1=Math['floor']((_0x32d2d4+_0x22ce0c)/this['tilesize']);
if(0x0<_0x1a7fbc||_0xdddcdd==_0x44c2a1||0x0>_0x44c2a1||_0x44c2a1>=this['width'])_0x44c2a1=-0x1;
if(0x0<=_0xdddcdd&&_0xdddcdd<this['width']){
for(var _0x4f169b=_0x3f8953;
_0x4f169b<_0xab1e45&&!(-0x1!=_0x44c2a1&&(_0x3f8953=this['data'][_0x4f169b][_0x44c2a1],0x1<_0x3f8953&&_0x3f8953<=this['lastSlope']&&this['_checkTileDef'](_0x35a112,_0x3f8953,_0x32d2d4,_0x3866ee,_0x4ed203,_0x20e599,_0x22e561,_0x498cbb,_0x44c2a1,_0x4f169b)));
_0x4f169b++)if(_0x3f8953=this['data'][_0x4f169b][_0xdddcdd],0x1==_0x3f8953||_0x3f8953>this['lastSlope']||0x1<_0x3f8953&&this['_checkTileDef'](_0x35a112,_0x3f8953,_0x32d2d4,_0x3866ee,_0x4ed203,_0x20e599,_0x22e561,_0x498cbb,_0xdddcdd,_0x4f169b)){
if(0x1<_0x3f8953&&_0x3f8953<=this['lastSlope']&&_0x35a112['collision']['slope'])break;
_0x35a112['collision']['x']=!0x0,_0x35a112['tile']['x']=_0x3f8953,_0x32d2d4=_0x35a112['pos']['x']=_0xdddcdd*this['tilesize']-_0x22ce0c+_0x2712ef,_0x4ed203=0x0;
break;

}
}
}if(_0x6abfd5){
_0x22ce0c=0x0<_0x6abfd5?_0x498cbb:0x0,_0x6abfd5=0x0>_0x6abfd5?this['tilesize']:0x0,_0x3f8953=Math['max'](Math['floor'](_0x35a112['pos']['x']/this['tilesize']),0x0),_0x2712ef=Math['min'](Math['ceil']((_0x35a112['pos']['x']+_0x22e561)/this['tilesize']),this['width']),_0x4f169b=Math['floor']((_0x35a112['pos']['y']+_0x22ce0c)/this['tilesize']),_0xab1e45=Math['floor']((_0x3866ee+_0x22ce0c)/this['tilesize']);
if(0x0<_0x1a7fbc||_0x4f169b==_0xab1e45||0x0>_0xab1e45||_0xab1e45>=this['height'])_0xab1e45=-0x1;
if(0x0<=_0x4f169b&&_0x4f169b<this['height']){
for(_0xdddcdd=_0x3f8953;
_0xdddcdd<_0x2712ef&&!(-0x1!=_0xab1e45&&(_0x3f8953=this['data'][_0xab1e45][_0xdddcdd],0x1<_0x3f8953&&_0x3f8953<=this['lastSlope']&&this['_checkTileDef'](_0x35a112,_0x3f8953,_0x32d2d4,_0x3866ee,_0x4ed203,_0x20e599,_0x22e561,_0x498cbb,_0xdddcdd,_0xab1e45)));
_0xdddcdd++)if(_0x3f8953=this['data'][_0x4f169b][_0xdddcdd],0x1==_0x3f8953||_0x3f8953>this['lastSlope']||0x1<_0x3f8953&&this['_checkTileDef'](_0x35a112,_0x3f8953,_0x32d2d4,_0x3866ee,_0x4ed203,_0x20e599,_0x22e561,_0x498cbb,_0xdddcdd,_0x4f169b)){
if(0x1<_0x3f8953&&_0x3f8953<=this['lastSlope']&&_0x35a112['collision']['slope'])break;
_0x35a112['collision']['y']=!0x0,_0x35a112['tile']['y']=_0x3f8953,_0x35a112['pos']['y']=_0x4f169b*this['tilesize']-_0x22ce0c+_0x6abfd5;
break;

}
}
}
},'_checkTileDef':function(_0x57de6f,_0x58030c,_0x2ae47c,_0x1b33a3,_0x54c035,_0x32be2a,_0x235c96,_0x5c55c4,_0x52b5db,_0x1217f2){
var _0x5bfcfe=this['tiledef'][_0x58030c];
if(!_0x5bfcfe)return!0x1;
_0x58030c=(_0x5bfcfe[0x2]-_0x5bfcfe[0x0])*this['tilesize'];
var _0x132195=(_0x5bfcfe[0x3]-_0x5bfcfe[0x1])*this['tilesize'],_0x166ace=_0x5bfcfe[0x4];
_0x235c96=_0x2ae47c+_0x54c035+(0x0>_0x132195?_0x235c96:0x0)-(_0x52b5db+_0x5bfcfe[0x0])*this['tilesize'],_0x5c55c4=_0x1b33a3+_0x32be2a+(0x0<_0x58030c?_0x5c55c4:0x0)-(_0x1217f2+_0x5bfcfe[0x1])*this['tilesize'];
if(0x0<_0x58030c*_0x5c55c4-_0x132195*_0x235c96){
if(0x0>_0x54c035*-_0x132195+_0x32be2a*_0x58030c)return _0x166ace;
_0x52b5db=Math['sqrt'](_0x58030c*_0x58030c+_0x132195*_0x132195),_0x1217f2=_0x132195/_0x52b5db,_0x52b5db=-_0x58030c/_0x52b5db;
var _0x444365=_0x235c96*_0x1217f2+_0x5c55c4*_0x52b5db,_0x5bfcfe=_0x1217f2*_0x444365,_0x444365=_0x52b5db*_0x444365;
if(_0x5bfcfe*_0x5bfcfe+_0x444365*_0x444365>=_0x54c035*_0x54c035+_0x32be2a*_0x32be2a)return _0x166ace||0.5>_0x58030c*(_0x5c55c4-_0x32be2a)-_0x132195*(_0x235c96-_0x54c035);
return _0x57de6f['pos']['x']=_0x2ae47c+_0x54c035-_0x5bfcfe,_0x57de6f['pos']['y']=_0x1b33a3+_0x32be2a-_0x444365,_0x57de6f['collision']['slope']={
'x':_0x58030c,'y':_0x132195,'nx':_0x1217f2,'ny':_0x52b5db
},!0x0;

}return!0x1;

}
});
var _0x3d1a28=0x1/0x3,_0x5e02fb=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x5e02fb,!0x0],0x6:[0x0,_0x5e02fb,0x1,_0x3d1a28,!0x0],0x7:[0x0,_0x3d1a28,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x5e02fb,0x1,0x1,0x0,!0x0],0x2b:[_0x3d1a28,0x1,_0x5e02fb,0x0,!0x0],0x36:[0x0,0x1,_0x3d1a28,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x3d1a28,!0x0],0x1c:[0x0,_0x3d1a28,0x1,_0x5e02fb,!0x0],0x1d:[0x0,_0x5e02fb,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x3d1a28,0x1,!0x0],0x2c:[_0x3d1a28,0x0,_0x5e02fb,0x1,!0x0],0x37:[_0x5e02fb,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x3d1a28,0x0,0x0,!0x0],0x11:[0x1,_0x5e02fb,0x0,_0x3d1a28,!0x0],0x12:[0x1,0x1,0x0,_0x5e02fb,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x3d1a28,0x1,0x0,0x0,!0x0],0x29:[_0x5e02fb,0x1,_0x3d1a28,0x0,!0x0],0x34:[0x1,0x1,_0x5e02fb,0x0,!0x0],0x26:[0x1,_0x5e02fb,0x0,0x1,!0x0],0x27:[0x1,_0x3d1a28,0x0,_0x5e02fb,!0x0],0x28:[0x1,0x0,0x0,_0x3d1a28,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x5e02fb,0x1,!0x0],0x2a:[_0x5e02fb,0x0,_0x3d1a28,0x1,!0x0],0x35:[_0x3d1a28,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x2acb4d,_0x1af5e3,_0x42bfd7,_0x3125c1){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x2acb4d+_0x42bfd7,'y':_0x1af5e3+_0x3125c1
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

},'init':function(_0x2c3b1b,_0x3df39f,_0x2f05aa){
this['parent'](_0x2c3b1b,_0x3df39f),this['setTileset'](_0x2f05aa);

},'setTileset':function(_0x38b458){
this['tilesetName']=_0x38b458 instanceof ig['Image']?_0x38b458['path']:_0x38b458,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x5e8259,_0x49366e){
this['scroll']['x']=_0x5e8259/this['distance'],this['scroll']['y']=_0x49366e/this['distance'];

},'preRenderMapToChunks':function(){
var _0x498331=this['width']*this['tilesize']*ig['system']['scale'],_0x4ba769=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x498331,_0x4ba769),this['chunkSize']);
var _0x324d99=Math['ceil'](_0x498331/this['chunkSize']),_0x307421=Math['ceil'](_0x4ba769/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0xc97b5c=0x0;
_0xc97b5c<_0x307421;
_0xc97b5c++){
this['preRenderedChunks'][_0xc97b5c]=[];
for(var _0x52a91d=0x0;
_0x52a91d<_0x324d99;
_0x52a91d++)this['preRenderedChunks'][_0xc97b5c][_0x52a91d]=this['preRenderChunk'](_0x52a91d,_0xc97b5c,_0x52a91d==_0x324d99-0x1?_0x498331-_0x52a91d*this['chunkSize']:this['chunkSize'],_0xc97b5c==_0x307421-0x1?_0x4ba769-_0xc97b5c*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x1e70b9,_0x34d90b,_0xa537f0,_0x5bd6f6){
var _0x2a0e68=_0xa537f0/this['tilesize']/ ig['system']['scale']+0x1,_0x55918c=_0x5bd6f6/this['tilesize']/ ig['system']['scale']+0x1,_0x155da1=_0x1e70b9*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x281ba7=_0x34d90b*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x1e70b9=Math['floor'](_0x1e70b9*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x34a33f=Math['floor'](_0x34d90b*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x34d90b=ig['$new']('canvas'),_0x34d90b['width']=_0xa537f0,_0x34d90b['height']=_0x5bd6f6,_0x34d90b['retinaResolutionEnabled']=!0x1,_0x5bd6f6=_0x34d90b['getContext']('2d'),ig['System']['scaleMode'](_0x34d90b,_0x5bd6f6),_0xa537f0=ig['system']['context'],ig['system']['context']=_0x5bd6f6;
for(_0x5bd6f6=0x0;
_0x5bd6f6<_0x2a0e68;
_0x5bd6f6++)for(var _0x387239=0x0;
_0x387239<_0x55918c;
_0x387239++)if(_0x5bd6f6+_0x1e70b9<this['width']&&_0x387239+_0x34a33f<this['height']){
var _0x4fa0c4=this['data'][_0x387239+_0x34a33f][_0x5bd6f6+_0x1e70b9];
_0x4fa0c4&&this['tiles']['drawTile'](_0x5bd6f6*this['tilesize']-_0x155da1,_0x387239*this['tilesize']-_0x281ba7,_0x4fa0c4-0x1,this['tilesize']);

}return ig['system']['context']=_0xa537f0,_0x2a0e68=new Image(),_0x2a0e68['src']=_0x34d90b['toDataURL'](),_0x2a0e68['width']=_0x34d90b['width'],_0x2a0e68['height']=_0x34d90b['height'],_0x2a0e68;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x53b67b=ig['system']['getDrawPos'](this['scroll']['x']),_0x5bcea6=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x22a611=this['width']*this['tilesize']*ig['system']['scale'],_0x53b67b=(_0x53b67b%_0x22a611+_0x22a611)%_0x22a611,_0x22a611=this['height']*this['tilesize']*ig['system']['scale'],_0x5bcea6=(_0x5bcea6%_0x22a611+_0x22a611)%_0x22a611;
var _0x22a611=Math['max'](Math['floor'](_0x53b67b/this['chunkSize']),0x0),_0x1bc911=Math['max'](Math['floor'](_0x5bcea6/this['chunkSize']),0x0),_0x2b99a8=Math['ceil']((_0x53b67b+ig['system']['realWidth'])/this['chunkSize']),_0x4e35b2=Math['ceil']((_0x5bcea6+ig['system']['realHeight'])/this['chunkSize']),_0x3bc100=this['preRenderedChunks'][0x0]['length'],_0x631314=this['preRenderedChunks']['length'];
this['repeat']||(_0x2b99a8=Math['min'](_0x2b99a8,_0x3bc100),_0x4e35b2=Math['min'](_0x4e35b2,_0x631314));
for(var _0xc65f09=0x0,_0x401788=_0x1bc911;
_0x401788<_0x4e35b2;
_0x401788++){
for(var _0x5d0d20=0x0,_0x2f1f00=_0x22a611;
_0x2f1f00<_0x2b99a8;
_0x2f1f00++){
var _0x1221d9=this['preRenderedChunks'][_0x401788%_0x631314][_0x2f1f00%_0x3bc100],_0x1b144b=-_0x53b67b+_0x2f1f00*this['chunkSize']-_0x5d0d20,_0x592c5b=-_0x5bcea6+_0x401788*this['chunkSize']-_0xc65f09;
ig['system']['context']['drawImage'](_0x1221d9,_0x1b144b,_0x592c5b),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x1b144b,_0x592c5b,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x1221d9['width']<this['chunkSize']&&_0x1b144b+_0x1221d9['width']<ig['system']['realWidth']&&(_0x5d0d20+=this['chunkSize']-_0x1221d9['width'],_0x401788==_0x1bc911&&_0x2b99a8++);

}this['repeat']&&_0x1221d9['height']<this['chunkSize']&&_0x592c5b+_0x1221d9['height']<ig['system']['realHeight']&&(_0xc65f09+=this['chunkSize']-_0x1221d9['height'],_0x4e35b2++);

}
},'drawTiled':function(){
for(var _0x30858a=0x0,_0x442de9=null,_0x56456b=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x47b499=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x349e8f=this['scroll']['x']%this['tilesize'],_0x3f02d4=this['scroll']['y']%this['tilesize'],_0x641474=-_0x349e8f-this['tilesize'],_0x349e8f=ig['system']['width']+this['tilesize']-_0x349e8f,_0x54f1d5=ig['system']['height']+this['tilesize']-_0x3f02d4,_0x445c12=-0x1,_0x3f02d4=-_0x3f02d4-this['tilesize'];
_0x3f02d4<_0x54f1d5;
_0x445c12++,_0x3f02d4+=this['tilesize']){
var _0x3f9a53=_0x445c12+_0x47b499;
if(_0x3f9a53>=this['height']||0x0>_0x3f9a53){
if(!this['repeat'])continue;
_0x3f9a53=(_0x3f9a53%this['height']+this['height'])%this['height'];

}for(var _0x2d19e4=-0x1,_0x134be9=_0x641474;
_0x134be9<_0x349e8f;
_0x2d19e4++,_0x134be9+=this['tilesize']){
_0x30858a=_0x2d19e4+_0x56456b;
if(_0x30858a>=this['width']||0x0>_0x30858a){
if(!this['repeat'])continue;
_0x30858a=(_0x30858a%this['width']+this['width'])%this['width'];

}if(_0x30858a=this['data'][_0x3f9a53][_0x30858a])(_0x442de9=this['anims'][_0x30858a-0x1])?_0x442de9['draw'](_0x134be9,_0x3f02d4):this['tiles']['drawTile'](_0x134be9,_0x3f02d4,_0x30858a-0x1,this['tilesize']);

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

},'loadLevel':function(_0x30d350){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x401293=0x0;
_0x401293<_0x30d350['entities']['length'];
_0x401293++){
var _0x2984e9=_0x30d350['entities'][_0x401293];
this['spawnEntity'](_0x2984e9['type'],_0x2984e9['x'],_0x2984e9['y'],_0x2984e9['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x401293=0x0;
_0x401293<_0x30d350['layer']['length'];
_0x401293++)if(_0x2984e9=_0x30d350['layer'][_0x401293],'collision'==_0x2984e9['name'])this['collisionMap']=new ig['CollisionMap'](_0x2984e9['tilesize'],_0x2984e9['data']);
else{
var _0x2f80f4=new ig['BackgroundMap'](_0x2984e9['tilesize'],_0x2984e9['data'],_0x2984e9['tilesetName']);
_0x2f80f4['anims']=this['backgroundAnims'][_0x2984e9['tilesetName']]||{

},_0x2f80f4['repeat']=_0x2984e9['repeat'],_0x2f80f4['distance']=_0x2984e9['distance'],_0x2f80f4['foreground']=!!_0x2984e9['foreground'],_0x2f80f4['preRender']=!!_0x2984e9['preRender'],_0x2f80f4['name']=_0x2984e9['name'],this['backgroundMaps']['push'](_0x2f80f4);

}for(_0x401293=0x0;
_0x401293<this['entities']['length'];
_0x401293++)this['entities'][_0x401293]['ready']();

},'loadLevelDeferred':function(_0x5986ae){
this['_levelToLoad']=_0x5986ae;

},'getMapByName':function(_0xacdaff){
if('collision'==_0xacdaff)return this['collisionMap'];
for(var _0xd066b5=0x0;
_0xd066b5<this['backgroundMaps']['length'];
_0xd066b5++)if(this['backgroundMaps'][_0xd066b5]['name']==_0xacdaff)return this['backgroundMaps'][_0xd066b5];
return null;

},'getEntityByName':function(_0x3436fb){
return this['namedEntities'][_0x3436fb];

},'getEntitiesByType':function(_0x19b438){
_0x19b438='string'===typeof _0x19b438?ig['global'][_0x19b438]:_0x19b438;
for(var _0x57facc=[],_0x11a428=0x0;
_0x11a428<this['entities']['length'];
_0x11a428++){
var _0x122534=this['entities'][_0x11a428];
_0x122534 instanceof _0x19b438&&!_0x122534['_killed']&&_0x57facc['push'](_0x122534);

}return _0x57facc;

},'spawnEntity':function(_0x1cdbad,_0x403b85,_0x571b05,_0x555434){
var _0x365d30='string'===typeof _0x1cdbad?ig['global'][_0x1cdbad]:_0x1cdbad;
if(!_0x365d30)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x1cdbad;
return _0x1cdbad=new _0x365d30(_0x403b85,_0x571b05,_0x555434||{

}),this['entities']['push'](_0x1cdbad),_0x1cdbad['name']&&(this['namedEntities'][_0x1cdbad['name']]=_0x1cdbad),_0x1cdbad;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0xe38981){
_0xe38981['name']&&delete this['namedEntities'][_0xe38981['name']],_0xe38981['_killed']=!0x0,_0xe38981['type']=ig['Entity']['TYPE']['NONE'],_0xe38981['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0xe38981['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0xe38981);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x2d444f=0x0;
_0x2d444f<this['_deferredKill']['length'];
_0x2d444f++)this['_deferredKill'][_0x2d444f]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x2d444f]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x301974 in this['backgroundAnims']){
var _0x2d444f=this['backgroundAnims'][_0x301974],_0x23601c;
for(_0x23601c in _0x2d444f)_0x2d444f[_0x23601c]['update']();

}
},'updateEntities':function(){
for(var _0x5470c5=0x0;
_0x5470c5<this['entities']['length'];
_0x5470c5++){
var _0x151a2a=this['entities'][_0x5470c5];
_0x151a2a['_killed']||_0x151a2a['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x195a15;
for(_0x195a15=0x0;
_0x195a15<this['backgroundMaps']['length'];
_0x195a15++){
var _0x2e467e=this['backgroundMaps'][_0x195a15];
if(_0x2e467e['foreground'])break;
_0x2e467e['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x2e467e['draw']();

}this['drawEntities']();
for(_0x195a15;
_0x195a15<this['backgroundMaps']['length'];
_0x195a15++)_0x2e467e=this['backgroundMaps'][_0x195a15],_0x2e467e['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x2e467e['draw']();

},'drawEntities':function(){
for(var _0x14f5cb=0x0;
_0x14f5cb<this['entities']['length'];
_0x14f5cb++)this['entities'][_0x14f5cb]['draw']();

},'checkEntities':function(){
for(var _0x35a62d={

},_0x52b84a=0x0;
_0x52b84a<this['entities']['length'];
_0x52b84a++){
var _0x260239=this['entities'][_0x52b84a];
if(!(_0x260239['type']==ig['Entity']['TYPE']['NONE']&&_0x260239['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x260239['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x2535a9={

},_0x376234=Math['floor'](_0x260239['pos']['y']/this['cellSize']),_0x109a98=Math['floor']((_0x260239['pos']['x']+_0x260239['size']['x'])/this['cellSize'])+0x1,_0x66b085=Math['floor']((_0x260239['pos']['y']+_0x260239['size']['y'])/this['cellSize'])+0x1,_0x8fba9=Math['floor'](_0x260239['pos']['x']/this['cellSize']);
_0x8fba9<_0x109a98;
_0x8fba9++)for(var _0x529936=_0x376234;
_0x529936<_0x66b085;
_0x529936++)if(_0x35a62d[_0x8fba9]){
if(_0x35a62d[_0x8fba9][_0x529936]){
for(var _0x4fbc57=_0x35a62d[_0x8fba9][_0x529936],_0x31caa6=0x0;
_0x31caa6<_0x4fbc57['length'];
_0x31caa6++)_0x260239['touches'](_0x4fbc57[_0x31caa6])&&!_0x2535a9[_0x4fbc57[_0x31caa6]['id']]&&(_0x2535a9[_0x4fbc57[_0x31caa6]['id']]=!0x0,ig['Entity']['checkPair'](_0x260239,_0x4fbc57[_0x31caa6]));
_0x4fbc57['push'](_0x260239);

}else _0x35a62d[_0x8fba9][_0x529936]=[_0x260239];

}else _0x35a62d[_0x8fba9]={

},_0x35a62d[_0x8fba9][_0x529936]=[_0x260239];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x517ba3,_0x442587){
return _0x517ba3['zIndex']-_0x442587['zIndex'];

},'POS_X':function(_0x4bf54,_0x42df1b){
return _0x4bf54['pos']['x']+_0x4bf54['size']['x']-(_0x42df1b['pos']['x']+_0x42df1b['size']['x']);

},'POS_Y':function(_0x28f641,_0x1b148d){
return _0x28f641['pos']['y']+_0x28f641['size']['y']-(_0x1b148d['pos']['y']+_0x1b148d['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.system','impact.impact')['defines'](function(){
ig['System']['inject']({
'fps':0x3c
}),ig['system']&&(ig['system']['fps']=0x3c),ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0xd88b79=0x1,_0x25f1f9={

};
window['ig']['setAnimation']=function(_0xa40117,_0x349f24){
var _0x149ca8=_0xd88b79++;
_0x25f1f9[_0x149ca8]=!0x0;
var _0x224032=0x3e8/0x3c,_0x534431=0x3c,_0x247fa8=0x0,_0x1c7643=0x0,_0x4c1dbe=0x0,_0x2c0c03=0x0,_0x35c184=function(){
_0x25f1f9[_0x149ca8]&&(timestamp=Date['now'](),_0x1c7643=_0x247fa8,_0x247fa8=timestamp,_0x2c0c03=_0x247fa8-_0x1c7643,_0x534431=0.8*_0x534431+0.2*(0x3e8/_0x2c0c03),ig['definedFunction']['framerateNow']=_0x534431,0x3c<_0x534431&&0x3f<=_0x534431?(_0x4c1dbe=Math['min'](Math['max'](0x2*_0x224032+_0x1c7643-timestamp,0x0),_0x224032),setTimeout(function(){
window['requestAnimationFrame'](_0x35c184,_0x349f24);

},_0x4c1dbe),_0xa40117(timestamp)):(window['requestAnimationFrame'](_0x35c184,_0x349f24),_0xa40117()));

};
return window['requestAnimationFrame'](_0x35c184,_0x349f24),_0x149ca8;

},window['ig']['clearAnimation']=function(_0x48ecdb){
delete _0x25f1f9[_0x48ecdb];

};

}else window['ig']['setAnimation']=function(_0x14b049){
return window['setInterval'](_0x14b049,0x3e8/0x3c);

},window['ig']['clearAnimation']=function(_0x1850d0){
window['clearInterval'](_0x1850d0);

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x65f802=Date['now'](),_0x5b6e7c=(_0x65f802-ig['Timer']['_last'])/0x3e8;
0x0>_0x5b6e7c&&(_0x5b6e7c=0x0),ig['Timer']['time']+=Math['min'](_0x5b6e7c,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x65f802;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['requires']('impact.impact')['defines'](function(){
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x44dd28,_0x17649d){
_0x17649d['imageSmoothingEnabled']=_0x17649d['msImageSmoothingEnabled']=_0x17649d['mozImageSmoothingEnabled']=_0x17649d['oImageSmoothingEnabled']=!0x1,_0x44dd28['style']['imageRendering']='-moz-crisp-edges',_0x44dd28['style']['imageRendering']='-o-crisp-edges',_0x44dd28['style']['imageRendering']='-webkit-optimize-contrast',_0x44dd28['style']['imageRendering']='crisp-edges',_0x44dd28['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x45927e,_0x526a23){
_0x526a23['imageSmoothingEnabled']=_0x526a23['msImageSmoothingEnabled']=_0x526a23['oImageSmoothingEnabled']=!0x0,_0x45927e['style']['imageRendering']='',_0x45927e['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x3d1464=!0x1;
try{
_0x3d1464=window['self']!==window['top'],!0x1===_0x3d1464&&(_0x3d1464=0x0<window['frames']['length']);

}catch(_0x29bb50){
_0x3d1464=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x25bf4d){
var _0x3ae97f=_0x25bf4d['target']['tagName'];
if(!('INPUT'==_0x3ae97f||'TEXTAREA'==_0x3ae97f)){
if(_0x3ae97f='keydown'==_0x25bf4d['type']?_0x25bf4d['keyCode']:0x2==_0x25bf4d['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x3d1464&&0x0>_0x3ae97f&&window['focus'](),('touchstart'==_0x25bf4d['type']||'mousedown'==_0x25bf4d['type'])&&this['mousemove'](_0x25bf4d),_0x3ae97f=this['bindings'][_0x3ae97f])this['actions'][_0x3ae97f]=!0x0,this['locks'][_0x3ae97f]||(this['presses'][_0x3ae97f]=!0x0,this['locks'][_0x3ae97f]=!0x0),_0x25bf4d['stopPropagation'](),_0x25bf4d['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'initMouse':function(){
this['parent'](),ig['system']['canvas']['addEventListener']('mouseleave',this['mouseleave']['bind'](this),!0x1);

},'mousemove':function(_0x1ee27b){
this['parent'](_0x1ee27b);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x81a915){

}
},'mouseleave':function(){
this['clearState']('click');

},'keyup':function(_0x8d9bb8){
this['parent'](_0x8d9bb8);
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x28ba97){

}
},'clearState':function(_0x40b9da){
this['actions'][_0x40b9da]=!0x1;

},'clearAllState':function(){
for(var _0x44abcb in this['actions'])this['clearState'](_0x44abcb);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x2a1026,_0xb8cb32){
this['x']=_0x2a1026||0x0,this['y']=_0xb8cb32||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x115759){
return typeof _0x115759===this['valType']&&(this['y']=_0x115759),this['y'];

},'col':function(_0x47dcc1){
return typeof _0x47dcc1===this['valType']&&(this['x']=_0x47dcc1),this['x'];

},'add':function(_0x5218ea){
return _0x5218ea instanceof Vector2?(this['x']+=_0x5218ea['x'],this['y']+=_0x5218ea['y']):(this['x']+=_0x5218ea,this['y']+=_0x5218ea),this;

},'sub':function(_0x59e56e){
return _0x59e56e instanceof Vector2?(this['x']-=_0x59e56e['x'],this['y']-=_0x59e56e['y']):(this['x']-=_0x59e56e,this['y']-=_0x59e56e),this;

},'mul':function(_0x151034){
return _0x151034 instanceof Vector2?(this['x']*=_0x151034['x'],this['y']*=_0x151034['y']):(this['x']*=_0x151034,this['y']*=_0x151034),this;

},'div':function(_0x542f7d){
return _0x542f7d instanceof Vector2?(0x0!=_0x542f7d['x']&&(this['x']/=_0x542f7d['x']),0x0!=_0x542f7d['y']&&(this['y']/=_0x542f7d['y'])):0x0!=_0x542f7d&&(this['x']/=_0x542f7d,this['y']/=_0x542f7d),this;

},'equals':function(_0x3bfd4d){
return this['x']==_0x3bfd4d['x']&&this['y']==_0x3bfd4d['y'];

},'dot':function(_0x3b0fec){
return this['x']*_0x3b0fec['x']+this['y']*_0x3b0fec['y'];

},'cross':function(_0x30f694){
return this['x']*_0x30f694['y']-this['y']*_0x30f694['x'];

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

},'angleTo':function(_0x463f25){
return Math['acos'](this['dot'](_0x463f25)/(this['length']()*_0x463f25['length']()));

},'toArray':function(_0x557cf9){
return[this['x'],this['y']]['slice'](0x0,_0x557cf9||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x1c047b,_0x1b773e){
return this['x']=_0x1c047b,this['y']=_0x1b773e,this;

},'unit':function(){
var _0x560316=this['length']();
if(0x0<_0x560316)return new Vector2(this['x']/_0x560316,this['y']/_0x560316);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x2cf259=this['x'];
return this['x']=-this['y'],this['y']=_0x2cf259,this;

},'turnLeft':function(){
var _0x3af9e7=this['x'];
return this['x']=this['y'],this['y']=-_0x3af9e7,this;

},'rotate':function(_0x3f231a){
var _0x3045c4=this['clone']();
return this['x']=_0x3045c4['x']*Math['cos'](_0x3f231a)-_0x3045c4['y']*Math['sin'](_0x3f231a),this['y']=_0x3045c4['x']*Math['sin'](_0x3f231a)+_0x3045c4['y']*Math['cos'](_0x3f231a),this;

}
},Vector2['negative']=function(_0x475d6d){
return new Vector2(-_0x475d6d['x'],-_0x475d6d['y']);

},Vector2['add']=function(_0x5adff4,_0x4a2ee1){
return _0x4a2ee1 instanceof Vector2?new Vector2(_0x5adff4['x']+_0x4a2ee1['x'],_0x5adff4['y']+_0x4a2ee1['y']):new Vector2(_0x5adff4['x']+_0x4a2ee1,_0x5adff4['y']+_0x4a2ee1);

},Vector2['subtract']=function(_0x197e65,_0x332c8a){
return _0x332c8a instanceof Vector2?new Vector2(_0x197e65['x']-_0x332c8a['x'],_0x197e65['y']-_0x332c8a['y']):new Vector2(_0x197e65['x']-_0x332c8a,_0x197e65['y']-_0x332c8a);

},Vector2['multiply']=function(_0x1ab881,_0x5e9918){
return _0x5e9918 instanceof Vector2?new Vector2(_0x1ab881['x']*_0x5e9918['x'],_0x1ab881['y']*_0x5e9918['y']):new Vector2(_0x1ab881['x']*_0x5e9918,_0x1ab881['y']*_0x5e9918);

},Vector2['divide']=function(_0x519afb,_0x3e15ab){
return _0x3e15ab instanceof Vector2?new Vector2(_0x519afb['x']/_0x3e15ab['x'],_0x519afb['y']/_0x3e15ab['y']):new Vector2(_0x519afb['x']/_0x3e15ab,_0x519afb['y']/_0x3e15ab);

},Vector2['equals']=function(_0x155520,_0x1dc4af){
return _0x155520['x']==_0x1dc4af['x']&&_0x155520['y']==_0x1dc4af['y'];

},Vector2['dot']=function(_0x8d47a,_0x5b7bae){
return _0x8d47a['x']*_0x5b7bae['x']+_0x8d47a['y']*_0x5b7bae['y'];

},Vector2['cross']=function(_0x4759ca,_0x2eb8c5){
return _0x4759ca['x']*_0x2eb8c5['y']-_0x4759ca['y']*_0x2eb8c5['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x238049,_0x4439eb,_0x5481f3,_0x5b8306){
this['r']=_0x238049||0x0,this['g']=_0x4439eb||0x0,this['b']=_0x5481f3||0x0,this['a']=_0x5b8306||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x1596b1=this['r']['toString'](0x10),_0x4b7c6b=this['g']['toString'](0x10),_0x384c28=this['b']['toString'](0x10);
0x2>_0x1596b1['length'];
)_0x1596b1='0'+_0x1596b1;
for(;
0x2>_0x4b7c6b['length'];
)_0x4b7c6b='0'+_0x4b7c6b;
for(;
0x2>_0x384c28['length'];
)_0x384c28='0'+_0x384c28;
return'#'+_0x1596b1+_0x4b7c6b+_0x384c28;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'logofont','source':'media/fonts/logofont'
},{
'name':'platnomor','source':'media/fonts/platnomor-1'
},{
'name':'platnomor2','source':'media/fonts/platnomor-2'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x27ab1c=document['createElement']('style');
_0x27ab1c['type']='text/css';
for(var _0x1c9a88='',_0x40eaff=0x0;
_0x40eaff<this['fonts']['length'];
_0x40eaff++)var _0x5eddec=this['fonts'][_0x40eaff],_0x1c9a88=_0x1c9a88+('@font-face\x20{
font-family:\x20\x27'+_0x5eddec['name']+'\x27;
src:\x20url(\x27'+_0x5eddec['source']+'.eot\x27);
src:\x20url(\x27'+_0x5eddec['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x5eddec['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x5eddec['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x5eddec['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x5eddec['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x27ab1c['appendChild'](document['createTextNode'](_0x1c9a88)),document['head']['appendChild'](_0x27ab1c);

}
},'isValid':function(){
for(var _0x834362=0x0;
_0x834362<this['fonts']['length'];
_0x834362++)if(!this['_isValidName'](this['fonts'][_0x834362]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x3075c3){
return-0x1==_0x3075c3['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x511377,_0x394eaa){
this['onload']=_0x511377,this['onerror']=_0x394eaa;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x2d8c31=[],_0xe684ae=0x0;
_0xe684ae<this['fontInfo']['fonts']['length'];
_0xe684ae++){
var _0x48085c=new FontFaceObserver(this['fontInfo']['fonts'][_0xe684ae]['name']);
_0x2d8c31['push'](_0x48085c['load']());

}Promise['all'](_0x2d8c31)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x4ea01d,_0x2ccfca,_0x49f30a,_0x215531){
if(this['JQUERYAVAILABLE'])_0x4ea01d['on'](_0x2ccfca,_0x49f30a);
else _0x4ea01d['addEventListener'](_0x2ccfca,_0x49f30a,_0x215531);

},'create':function(_0x4b8abf){
return this['JQUERYAVAILABLE']?$('<'+_0x4b8abf+'>'):ig['$new'](_0x4b8abf);

},'getElementByClass':function(_0x249116){
return this['JQUERYAVAILABLE']?$('.'+_0x249116):document['getElementsByClassName'](_0x249116);

},'getElementById':function(_0x581536){
return this['JQUERYAVAILABLE']?0x0<$(_0x581536)['length']?$(_0x581536):null:ig['$'](_0x581536);

},'appendChild':function(_0x16c82d,_0x284fbf){
this['JQUERYAVAILABLE']?_0x16c82d['append'](_0x284fbf):_0x16c82d['appendChild'](_0x284fbf);

},'appendToBody':function(_0x2bd125){
this['JQUERYAVAILABLE']?$('body')['append'](_0x2bd125):document['body']['appendChild'](_0x2bd125);

},'appendToHead':function(_0x360ea1){
this['JQUERYAVAILABLE']?$('head')['append'](_0x360ea1):document['head']['appendChild'](_0x360ea1);

},'removeChild':function(_0x1bcf6e,_0x3272e4){
this['JQUERYAVAILABLE']?_0x1bcf6e['remove'](_0x3272e4):_0x1bcf6e['removeChild'](_0x3272e4);

},'removeFromBody':function(_0x311cf8){
this['JQUERYAVAILABLE']?$(_0x311cf8)['remove']():document['body']['removeChild'](_0x311cf8);

},'removeFromHead':function(_0x349f21){
this['JQUERYAVAILABLE']?$(_0x349f21)['remove']():document['head']['removeChild'](_0x349f21);

},'text':function(_0x15d36b,_0x263c01){
this['JQUERYAVAILABLE']?_0x15d36b['text'](_0x263c01):_0x15d36b['innerText']=_0x263c01;

},'val':function(_0x2f892f,_0xd04b51){
this['JQUERYAVAILABLE']?_0x2f892f['val'](_0xd04b51):_0x2f892f['value']=_0xd04b51;

},'getVal':function(_0x1ea62b){
return this['JQUERYAVAILABLE']?_0x1ea62b['val']():_0x1ea62b['value'];

},'getAttr':function(_0xe9612a,_0x3862be){
return this['JQUERYAVAILABLE']?_0xe9612a['attr'](_0x3862be):_0xe9612a['getAttribute'](_0x3862be);

},'getText':function(_0x4fa27f){
return this['JQUERYAVAILABLE']?_0x4fa27f['text']():_0x4fa27f['innerText'];

},'html':function(_0x1dcc5b,_0x5290e0){
this['JQUERYAVAILABLE']?_0x1dcc5b['html'](_0x5290e0):_0x1dcc5b['innerHTML']=_0x5290e0;

},'resize':function(_0x4a6b87,_0x996326,_0x53033f){
if(this['JQUERYAVAILABLE'])_0x4a6b87['width'](_0x996326['toFixed'](0x2)),_0x4a6b87['height'](_0x53033f['toFixed'](0x2));
else{
var _0x39ff4f=_0x4a6b87['style']['visibility'];
_0x996326='width:'+_0x996326['toFixed'](0x2)+'px;
\x20height:'+_0x53033f['toFixed'](0x2)+'px;
',this['attr'](_0x4a6b87,'style',_0x996326),_0x4a6b87['style']['visibility']=_0x39ff4f;

}
},'resizeOffsetLeft':function(_0x53262a,_0x546fda,_0x1fd349,_0x2767a6){
if(this['JQUERYAVAILABLE'])_0x53262a['width'](_0x546fda['toFixed'](0x2)),_0x53262a['height'](_0x1fd349['toFixed'](0x2)),_0x53262a['css']('left',_0x2767a6);
else{
var _0x5136eb=_0x53262a['style']['visibility'];
_0x546fda='width:'+_0x546fda['toFixed'](0x2)+'px;
\x20height:'+_0x1fd349['toFixed'](0x2)+'px;
\x20left:\x20'+_0x2767a6['toFixed'](0x2)+'px;
',this['attr'](_0x53262a,'style',_0x546fda),_0x53262a['style']['visibility']=_0x5136eb;

}
},'resizeOffset':function(_0x5ebd55,_0x1a6dbf,_0x133f9f,_0x85c584,_0x5c9cea){
if(this['JQUERYAVAILABLE'])_0x5ebd55['width'](_0x1a6dbf['toFixed'](0x2)),_0x5ebd55['height'](_0x133f9f['toFixed'](0x2)),_0x5ebd55['css']('left',_0x85c584),_0x5ebd55['css']('top',_0x5c9cea);
else{
var _0x54ca30=_0x5ebd55['style']['visibility'];
_0x1a6dbf='width:'+_0x1a6dbf['toFixed'](0x2)+'px;
\x20height:'+_0x133f9f['toFixed'](0x2)+'px;
\x20left:\x20'+_0x85c584['toFixed'](0x2)+'px;
\x20top:\x20'+_0x5c9cea['toFixed'](0x2)+'px;
',this['attr'](_0x5ebd55,'style',_0x1a6dbf),_0x5ebd55['style']['visibility']=_0x54ca30;

}
},'css':function(_0x3e11ad,_0x3e088d){
if(this['JQUERYAVAILABLE'])_0x3e11ad['css'](_0x3e088d);
else{
var _0x5b3f0e='',_0x3cfe2c;
for(_0x3cfe2c in _0x3e088d)_0x5b3f0e+=_0x3cfe2c+':'+_0x3e088d[_0x3cfe2c]+';
';
this['attr'](_0x3e11ad,'style',_0x5b3f0e);

}
},'getOffsets':function(_0x111cd6){
return this['JQUERYAVAILABLE']?(_0x111cd6=_0x111cd6['offset'](),{
'left':_0x111cd6['left'],'top':_0x111cd6['top']
}):{
'left':_0x111cd6['offsetLeft'],'top':_0x111cd6['offsetTop']
};

},'attr':function(_0x157989,_0x4c321d,_0x1cb914){
if('undefined'===typeof _0x1cb914)return this['JQUERYAVAILABLE']?_0x157989['attr'](_0x4c321d):_0x157989['getAttribute'](_0x4c321d);
this['JQUERYAVAILABLE']?_0x157989['attr'](_0x4c321d,_0x1cb914):_0x157989['setAttribute'](_0x4c321d,_0x1cb914);

},'show':function(_0x502ffd){
_0x502ffd&&'undefined'!==typeof _0x502ffd&&(this['JQUERYAVAILABLE']?(_0x502ffd['show'](),_0x502ffd['css']('visibility','visible')):_0x502ffd&&(_0x502ffd['style']?_0x502ffd['style']['visibility']='visible':_0x502ffd[0x0]&&(_0x502ffd[0x0]['style']['visibility']='visible')));

},'hide':function(_0x1a6c93){
_0x1a6c93&&'undefined'!==typeof _0x1a6c93&&(this['JQUERYAVAILABLE']?(_0x1a6c93['hide'](),_0x1a6c93['css']('visibility','hidden')):_0x1a6c93&&(_0x1a6c93['style']?_0x1a6c93['style']['visibility']='hidden':_0x1a6c93[0x0]&&(_0x1a6c93[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x242b4e){
for(var _0x29774c=window['location']['search']['substring'](0x1)['split']('&'),_0x3325be=0x0;
_0x3325be<_0x29774c['length'];
_0x3325be++){
var _0x117960=_0x29774c[_0x3325be]['match'](/([^=]+?)=(.+)/);
if(_0x117960&&decodeURIComponent(_0x117960[0x1])==_0x242b4e)return decodeURIComponent(_0x117960[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x30b53d=this['getQueryVariable']('device');
if(_0x30b53d)switch(_0x30b53d){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x1e7930=this['getQueryVariable']('force-rotate');
if(_0x1e7930)switch(_0x1e7930){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
},'setZIndex':function(_0x17654e,_0x469bf9){
this['JQUERYAVAILABLE']?_0x17654e['css']('zIndex',_0x469bf9):_0x17654e&&(_0x17654e['style']?_0x17654e['style']['zIndex']=_0x469bf9:_0x17654e[0x0]&&(_0x17654e[0x0]['style']['zIndex']=_0x469bf9));

}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x0,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x2d0,0x3c0)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x2d0,0x3c0)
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
},'init':function(_0x513677){
this['domHandler']=_0x513677;
if('undefined'===typeof _0x513677)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x4b4dab=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x4b4dab['x'],this['mobile']['actualSize']['y']/_0x4b4dab['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x397bce=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x397bce=_0x397bce['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x4b4dab['x']*_0x397bce,this['mobile']['actualSize']['y']=_0x4b4dab['y']*_0x397bce,this['scaleRatioMultiplier']['x']=_0x397bce,this['scaleRatioMultiplier']['y']=_0x397bce;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x4b4dab=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x4b4dab['x'],this['desktop']['actualSize']['y']/_0x4b4dab['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x397bce=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x397bce=_0x397bce['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x4b4dab['x']*_0x397bce,this['desktop']['actualSize']['y']=_0x4b4dab['y']*_0x397bce,this['scaleRatioMultiplier']['x']=_0x397bce,this['scaleRatioMultiplier']['y']=_0x397bce);

},'resizeLayers':function(){
for(var _0xc264a6=0x0;
_0xc264a6<this['coreDivsToResize']['length'];
_0xc264a6++){
var _0x58650f=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0xc264a6]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x614416=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x44f6b9=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x614416&&(_0x614416=0x0),0x0>_0x44f6b9&&(_0x44f6b9=0x0),ig['domHandler']['resizeOffset'](_0x58650f,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x614416,_0x44f6b9);
var _0x3bc4e8=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x58650f,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x3bc4e8=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x614416=Math['min'](_0x3bc4e8['x'],_0x3bc4e8['y']),_0x3bc4e8=this['mobile']['actualResolution']['y']*_0x614416,_0x2a61fe=this['mobile']['actualResolution']['x']*_0x614416,_0x614416=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x3bc4e8/0x2),_0x44f6b9=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x2a61fe/0x2);
0x0>_0x614416&&(_0x614416=0x0),0x0>_0x44f6b9&&(_0x44f6b9=0x0),ig['domHandler']['resizeOffset'](_0x58650f,Math['floor'](_0x3bc4e8),Math['floor'](_0x2a61fe),_0x614416,_0x44f6b9);

}
}
}else ig['domHandler']['resize'](_0x58650f,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x58650f,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x614416=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x44f6b9=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x614416&&(_0x614416=0x0),0x0>_0x44f6b9&&(_0x44f6b9=0x0),ig['domHandler']['resizeOffset'](_0x58650f,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x614416,_0x44f6b9));

}for(var _0x10cda6 in this['adsToResize'])_0xc264a6=ig['domHandler']['getElementById']('#'+_0x10cda6),_0x58650f=ig['domHandler']['getElementById']('#'+_0x10cda6+'-Box'),_0x3bc4e8=(window['innerWidth']-this['adsToResize'][_0x10cda6]['box-width'])/0x2+'px',_0x614416=(window['innerHeight']-this['adsToResize'][_0x10cda6]['box-height'])/0x2+'px',_0xc264a6&&ig['domHandler']['css'](_0xc264a6,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x58650f&&ig['domHandler']['css'](_0x58650f,{
'left':_0x3bc4e8,'top':_0x614416
});
_0xc264a6=ig['domHandler']['getElementById']('#canvas'),_0x58650f=ig['domHandler']['getOffsets'](_0xc264a6),_0xc264a6=_0x58650f['left'],_0x58650f=_0x58650f['top'],_0x3bc4e8=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x10cda6 in this['dynamicClickableEntityDivs']){
_0x614416=ig['domHandler']['getElementById']('#'+_0x10cda6);
if(ig['ua']['mobile']){
var _0x2a61fe=this['dynamicClickableEntityDivs'][_0x10cda6]['entity_pos_x'],_0xff5c38=this['dynamicClickableEntityDivs'][_0x10cda6]['entity_pos_y'],_0x5143fd=this['dynamicClickableEntityDivs'][_0x10cda6]['width'],_0x44f6b9=this['dynamicClickableEntityDivs'][_0x10cda6]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x2a61fe=Math['floor'](_0xc264a6+_0x2a61fe*this['scaleRatioMultiplier']['x'])+'px',_0xff5c38=Math['floor'](_0x58650f+_0xff5c38*this['scaleRatioMultiplier']['y'])+'px',_0x5143fd=Math['floor'](_0x5143fd*this['scaleRatioMultiplier']['x'])+'px',_0x44f6b9=Math['floor'](_0x44f6b9*this['scaleRatioMultiplier']['y'])+'px'):(_0x2a61fe=Math['floor'](_0x2a61fe*this['sizeRatio']['x'])+'px',_0xff5c38=Math['floor'](_0xff5c38*this['sizeRatio']['y'])+'px',_0x5143fd=Math['floor'](_0x5143fd*this['sizeRatio']['x'])+'px',_0x44f6b9=Math['floor'](_0x44f6b9*this['sizeRatio']['y'])+'px');

}else _0x2a61fe=this['dynamicClickableEntityDivs'][_0x10cda6]['entity_pos_x'],_0xff5c38=this['dynamicClickableEntityDivs'][_0x10cda6]['entity_pos_y'],_0x5143fd=this['dynamicClickableEntityDivs'][_0x10cda6]['width'],_0x44f6b9=this['dynamicClickableEntityDivs'][_0x10cda6]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x2a61fe=Math['floor'](_0x2a61fe*this['sizeRatio']['x'])+'px',_0xff5c38=Math['floor'](_0xff5c38*this['sizeRatio']['y'])+'px',_0x5143fd=Math['floor'](_0x5143fd*this['sizeRatio']['x'])+'px',_0x44f6b9=Math['floor'](_0x44f6b9*this['sizeRatio']['y'])+'px'):(_0x2a61fe=Math['floor'](_0xc264a6+_0x2a61fe*this['scaleRatioMultiplier']['x'])+'px',_0xff5c38=Math['floor'](_0x58650f+_0xff5c38*this['scaleRatioMultiplier']['y'])+'px',_0x5143fd=Math['floor'](_0x5143fd*this['scaleRatioMultiplier']['x'])+'px',_0x44f6b9=Math['floor'](_0x44f6b9*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x614416,{
'float':'left','position':'absolute','left':_0x2a61fe,'top':_0xff5c38,'width':_0x5143fd,'height':_0x44f6b9,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x10cda6]['font-size']&&ig['domHandler']['css'](_0x614416,{
'font-size':this['dynamicClickableEntityDivs'][_0x10cda6]['font-size']*_0x3bc4e8+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x315c67=!0x1,_0x315c67=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x1ba3e5=this['domHandler']['getElementById']('#orientate'),_0xebf425=this['domHandler']['getElementById']('#game');
_0x315c67?(this['domHandler']['show'](_0x1ba3e5),this['domHandler']['hide'](_0xebf425),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0xebf425),this['domHandler']['hide'](_0x1ba3e5),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x39b352 in this['adsToResize']){
var _0x493247=ig['domHandler']['getElementById']('#'+_0x39b352),_0x4aae6c=ig['domHandler']['getElementById']('#'+_0x39b352+'-Box'),_0x5decd1=(window['innerWidth']-this['adsToResize'][_0x39b352]['box-width'])/0x2+'px',_0x263a76=(window['innerHeight']-this['adsToResize'][_0x39b352]['box-height'])/0x2+'px';
_0x493247&&ig['domHandler']['css'](_0x493247,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x4aae6c&&ig['domHandler']['css'](_0x4aae6c,{
'left':_0x5decd1,'top':_0x263a76
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x7cf22b){
return _0x7cf22b['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x56e1fd){
return _0x56e1fd['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x4356cd){
return _0x4356cd['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x58f064){
window['scrollTo'](0x0,0x1),_0x58f064['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x4b8fdc=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x210bfc='ontouchstart'in document['documentElement'];
if(_0x4b8fdc&&_0x210bfc){
var _0x5620d8=_0x4b8fdc=!0x1,_0x2ee253=0x0,_0x195a76=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x4b8fdc=!0x0);

}catch(_0xa376fa){

}try{
if(_0x4b8fdc)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x2cf035){

}_0x4b8fdc=document['head']||document['body'],_0x210bfc=document['createElement']('style'),_0x210bfc['type']='text/css',_0x210bfc['styleSheet']?_0x210bfc['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x210bfc['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x4b8fdc['appendChild'](_0x210bfc);
try{
addEventListener('test',null,{
get 'passive'(){
_0x5620d8=!0x0;

}
});

}catch(_0x4c7c38){

}document['addEventListener']('touchstart',function(_0x1e2a09){
0x1===_0x1e2a09['touches']['length']&&(_0x2ee253=_0x1e2a09['touches'][0x0]['clientY'],_0x195a76=0x0===window['pageYOffset']);

},!!_0x5620d8&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x33958b){
var _0x3d22c4;
if(_0x3d22c4=_0x195a76){
_0x195a76=!0x1,_0x3d22c4=_0x33958b['touches'][0x0]['clientY'];
var _0x369a92=_0x3d22c4-_0x2ee253;
_0x3d22c4=(_0x2ee253=_0x3d22c4,0x0<_0x369a92);

}if(_0x3d22c4)return _0x33958b['preventDefault']();

},!!_0x5620d8&&{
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
},'run':function(_0xb7464,_0x355ef9){
if(this['apiAvailable'][_0xb7464])this['apiAvailable'][_0xb7464](_0x355ef9);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x9ccd6f){
this['debug']&&console['log']('play\x20sound\x20',_0x9ccd6f);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x269930){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x269930?this['stayMuteFlag']=!0x0:_0x269930&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0xf145c5){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0xf145c5?this['stayMuteFlag']=!0x1:_0xf145c5&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x5b5f96,_0x7fc14e){
this['parent'](_0x5b5f96,_0x7fc14e);
for(var _0x4a6d0f in _0x5b5f96)this['soundList'][_0x4a6d0f]=_0x4a6d0f,ig['music']['add'](_0x5b5f96[_0x4a6d0f]['path']+'.*',_0x4a6d0f);
_0x7fc14e&&_0x7fc14e['loop']&&(ig['music']['loop']=_0x7fc14e['loop']);

},'play':function(_0x2b7319){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x2b7319?ig['music']['play'](_0x2b7319):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x161495){
console['log']('impactmusic:',_0x161495),ig['music']['volume']=0x0>_0x161495?0x0:isNaN(_0x161495)?0x1:0x1<_0x161495?0x1:_0x161495;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x12fe35){
this['parent'](_0x12fe35),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x499ec3){
this['parent'](_0x499ec3),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x58af6d,_0x11e5d3){
this['parent'](_0x58af6d,_0x11e5d3);
for(var _0x39776b in _0x58af6d){
var _0x3d47ad=new ig['Sound'](_0x58af6d[_0x39776b]['path']+'.*');
this['soundList'][_0x39776b]=_0x3d47ad;

}
},'play':function(_0x3f66de){
this['stayMuteFlag']||('object'===typeof _0x3f66de?(console['log'](_0x3f66de+'\x20exists'),_0x3f66de['play']()):'string'===typeof _0x3f66de&&this['soundList'][_0x3f66de]['play']());

},'stop':function(_0x50b60f){
this['parent'](_0x50b60f),_0x50b60f['stop']();

},'volume':function(_0x40a540){
ig['soundManager']['volume']=0x0>_0x40a540?0x0:isNaN(_0x40a540)?0x1:0x1<_0x40a540?0x1:_0x40a540;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x290b06){
this['parent'](_0x290b06),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x1a56c1){
this['parent'](_0x1a56c1),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x4b041e,_0x23eaa4){
this['parent'](_0x4b041e,_0x23eaa4);
for(var _0x13af32 in _0x4b041e){
var _0x3399ab=_0x4b041e[_0x13af32]['path'],_0x3399ab=new Howl({
'src':[_0x3399ab+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3399ab+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x13af32]=_0x3399ab;

}
},'play':function(_0x37e092){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x37e092?_0x37e092['play']():'string'===typeof _0x37e092&&this['soundList'][_0x37e092]['play']());

},'stop':function(_0x45207e){
this['parent'](_0x45207e),'object'===typeof _0x45207e?_0x45207e['stop']():'string'===typeof _0x45207e&&this['soundList'][_0x45207e]['stop']();

},'volume':function(_0xe2a3a9){
for(var _0x864adb in this['soundList']){
if(0x0>_0xe2a3a9){
this['soundList'][_0x864adb]['volume'](0x0);
break;

}isNaN(_0xe2a3a9)?this['soundList'][_0x864adb]['volume'](0x1):0x1<_0xe2a3a9?this['soundList'][_0x864adb]['volume'](0x1):this['soundList'][_0x864adb]['volume'](_0xe2a3a9);

}
},'getVolume':function(){
for(var _0x1b47c7 in this['soundList'])return this['soundList'][_0x1b47c7]['volume']();

},'mute':function(_0x30c510){
this['parent'](_0x30c510),Howler['mute'](!0x0);

},'unmute':function(_0x51422c){
this['parent'](_0x51422c),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x185f6c,_0x351675){
this['parent'](_0x185f6c,_0x351675);
for(var _0x560cb3 in _0x185f6c){
var _0x5aef95=_0x185f6c[_0x560cb3]['path'],_0x5aef95=new Howl({
'src':[_0x5aef95+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5aef95+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x560cb3]=_0x5aef95;

}
},'play':function(_0x480cfc){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x480cfc)this['bgmPlaying']=!0x0,_0x480cfc['play']();
else{
if('string'===typeof _0x480cfc)this['bgmPlaying']=!0x0,this['soundList'][_0x480cfc]['play']();
else for(var _0x48576a in this['soundList']){
this['soundList'][_0x48576a]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x59d2e8){
this['parent'](_0x59d2e8);
if(this['bgmPlaying']){
for(var _0x26de94 in this['soundList'])this['soundList'][_0x26de94]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x3c23b5){
console['log']('howler',_0x3c23b5);
for(var _0xf4ae80 in this['soundList']){
if(0x0>_0x3c23b5){
this['soundList'][_0xf4ae80]['volume'](0x0);
break;

}isNaN(_0x3c23b5)?this['soundList'][_0xf4ae80]['volume'](0x1):0x1<_0x3c23b5?this['soundList'][_0xf4ae80]['volume'](0x1):this['soundList'][_0xf4ae80]['volume'](_0x3c23b5);

}
},'getVolume':function(){
for(var _0x56a4b5 in this['soundList'])return this['soundList'][_0x56a4b5]['volume']();

},'mute':function(_0x59831d){
this['parent'](_0x59831d),Howler['mute'](!0x0);

},'unmute':function(_0x1ed7eb){
this['parent'](_0x1ed7eb),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x1e2ffd,_0x40451a){
this['parent'](_0x1e2ffd,_0x40451a);
for(var _0x396595 in _0x1e2ffd){
this['soundList'][_0x396595]=_0x396595;
var _0x549a3b=_0x1e2ffd[_0x396595]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x549a3b+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x549a3b+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x1e2ffd[_0x396595]['startMp3'],'end':_0x1e2ffd[_0x396595]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x37ec4b){
console['log']('jukebox:',_0x37ec4b),0x0>=_0x37ec4b?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x37ec4b)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x37ec4b?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x37ec4b);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x5073de){
this['parent'](_0x5073de),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x178b87){
this['parent'](_0x178b87),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x24deb7){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x4ad2b6){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x9b32c9){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x24deb7));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x24deb7,this['initWebAudio'](_0x24deb7));

},'initWebAudio':function(_0x267e8f){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x3fb6cf='start',_0x1cfad8='stop',_0x22fcf4=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x22fcf4['start']&&(_0x3fb6cf='noteOn'),this['webaudio']['compatibility']['start']=_0x3fb6cf,'function'!==typeof _0x22fcf4['stop']&&(_0x1cfad8='noteOff'),this['webaudio']['compatibility']['stop']=_0x1cfad8;
for(var _0x5b5c1a in _0x267e8f){
this['soundList'][_0x5b5c1a]=_0x5b5c1a;
var _0x1cfad8=_0x267e8f[_0x5b5c1a]['path'],_0x3fb6cf=_0x1cfad8+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x13ef20=_0x1cfad8+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x13ef20=_0x3fb6cf):(_0x1cfad8=navigator['userAgent']['toLowerCase'](),-0x1!=_0x1cfad8['indexOf']('safari')&&-0x1>=_0x1cfad8['indexOf']('chrome')&&(_0x13ef20=_0x3fb6cf),_0x1cfad8['indexOf']('win64')&&(_0x13ef20=_0x3fb6cf));
var _0x172f15=new XMLHttpRequest();
_0x172f15['open']('GET',_0x13ef20,!0x0),_0x172f15['responseType']='arraybuffer',_0x172f15['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x172f15['response'],function(_0x4139bf){
this['webaudio']['buffer']=_0x4139bf,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x13ef20+'\x22.');

});

}['bind'](this),_0x172f15['send']();
if(0x4==_0x172f15['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x58133f){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x267e8f));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0xb54ffb=function(){
var _0x3757f2=webaudio['context'],_0x534482=_0x3757f2['createBuffer'](0x1,0x1,0x5622),_0x2e7adc=_0x3757f2['createBufferSource']();
_0x2e7adc['buffer']=_0x534482,_0x2e7adc['connect'](_0x3757f2['destination']),'undefined'===typeof _0x2e7adc['start']?_0x2e7adc['noteOn'](0x0):_0x2e7adc['start'](0x0),setTimeout(function(){
(_0x2e7adc['playbackState']===_0x2e7adc['PLAYING_STATE']||_0x2e7adc['playbackState']===_0x2e7adc['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0xb54ffb,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0xb54ffb,!0x1);

}
},'initHTML5Audio':function(_0x84ffa8){
if(this['useHTML5Audio']&&this['audio']){
var _0x4e9619=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x4e9619['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x4e9619['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x4e9619['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x4e9619['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x4e9619['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x4e9619['canPlayType']('audio/x-m4a;
')||_0x4e9619['canPlayType']('audio/m4a;
')||_0x4e9619['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x4e9619['canPlayType']('audio/x-mp4;
')||_0x4e9619['canPlayType']('audio/mp4;
')||_0x4e9619['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x4e9619['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x19a4f9 in _0x84ffa8){
this['soundList'][_0x19a4f9]=_0x19a4f9;
var _0x494ff7=_0x84ffa8[_0x19a4f9]['path'],_0x4e9619=_0x494ff7+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x494ff7=_0x494ff7+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x1c4cff=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x1c4cff=_0x4e9619:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x1c4cff=_0x494ff7);
if(_0x1c4cff){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x1c4cff=_0x494ff7):(_0x84ffa8=navigator['userAgent']['toLowerCase'](),-0x1!=_0x84ffa8['indexOf']('safari')&&-0x1>=_0x84ffa8['indexOf']('chrome')&&(_0x1c4cff=_0x494ff7)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x1c4cff,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x1c4cff,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x5f2c12=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x5f2c12,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x5f2c12,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x25e634,_0x33a46d){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x33a46d&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x162c57='start',_0x34bbba='stop',_0x5244be=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x5244be['start']&&(_0x162c57='noteOn'),this['webaudio']['compatibility']['start']=_0x162c57,'function'!==typeof _0x5244be['stop']&&(_0x34bbba='noteOff'),this['webaudio']['compatibility']['stop']=_0x34bbba,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x5e7975){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x25e634||isNaN(_0x25e634))_0x25e634=0x0,this['pausedTime']&&(_0x25e634=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x25e634,this['webaudio']['buffer']['duration']-_0x25e634),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x25e634));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x25e634);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x3a6602=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x25e634)&&(_0x25e634=0x0,this['pausedTime']&&(_0x25e634=this['pausedTime'])),_0x162c57=this['_duration']-_0x25e634,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x564728=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x564728;

}this['play']();

}['bind'](this),0x3e8*_0x162c57+this['playDelay']),0x4===_0x3a6602['readyState']||!_0x3a6602['readyState']&&navigator['isCocoonJS'])_0x3a6602['readyState']=0x4,_0x3a6602['currentTime']=_0x25e634,_0x3a6602['muted']=this['muteFlag']||_0x3a6602['muted'],_0x3a6602['volume']=this['_volume'],setTimeout(function(){
_0x3a6602['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x1afa2b=function(){
typeof('function'==this['play'])&&(this['play'](),_0x3a6602['removeEventListener']('canplaythrough',_0x1afa2b,!0x1));

}['bind'](this);
_0x3a6602['addEventListener']('canplaythrough',_0x1afa2b,!0x1);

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
var _0x3717f9=this['audio'];
0x4==_0x3717f9['readyState']&&(this['pausedTime']=_0x3717f9['currentTime'],_0x3717f9['currentTime']=0x0,_0x3717f9['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x5d1ad2){
if(isNaN(_0x5d1ad2)||null==_0x5d1ad2)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x5d1ad2,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x398ac7){
this['parent'](_0x398ac7),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0xc787f7){
this['parent'](_0xc787f7),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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
},'ballBounce':{
'path':'media/audio/play/ball-bounce'
},'ballPop':{
'path':'media/audio/play/ball-pop'
},'sndReady':{
'path':'media/audio/play/ready-set-go/ready'
},'sndSet':{
'path':'media/audio/play/ready-set-go/set'
},'sndGo':{
'path':'media/audio/play/ready-set-go/go'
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

},'muteSFX':function(_0x37a6de){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x37a6de);

},'muteBGM':function(_0x54168d){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x54168d);

},'unmuteSFX':function(_0x435efb){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x435efb);

},'unmuteBGM':function(_0x33f063){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x33f063);

},'muteAll':function(_0x23b0a9){
this['muteSFX'](_0x23b0a9),this['muteBGM'](_0x23b0a9);

},'unmuteAll':function(_0x41a73d){
this['unlockWebAudio'](),this['unmuteSFX'](_0x41a73d),this['unmuteBGM'](_0x41a73d);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x5eb80a;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x3ad255=this['bgmPlayer']['jukeboxPlayer'];
if(_0x3ad255){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x5eb80a=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x415a70=0.1;
ig['ua']['mobile']&&(_0x415a70=0.115,ig['ua']['android']&&(_0x415a70=0.45,_0x5eb80a&&(_0x415a70=0.3))),_0x3ad255['settings']['spritemap']['music']&&(_0x5eb80a=_0x3ad255['settings']['spritemap']['music']['end']-_0x415a70,_0x3ad255['getCurrentTime']()>=_0x5eb80a&&(_0x5eb80a=_0x3ad255['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x3ad255['play'](_0x5eb80a,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x415a70)):_0x3ad255['setCurrentTime'](_0x5eb80a)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x5eb80a=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x415a70=0.1,ig['ua']['mobile']&&(_0x415a70=0.115,ig['ua']['android']&&(_0x415a70=0.45,_0x5eb80a&&(_0x415a70=0.3))),_0x3ad255=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x3ad255=0.05),ig['music']['currentTrack']&&(_0x5eb80a=ig['music']['currentTrack']['duration']-_0x415a70,ig['music']['currentTrack']['currentTime']>=_0x5eb80a&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x3ad255,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x415a70)):ig['music']['currentTrack']['currentTime']=_0x3ad255)));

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
var _0x17079f=null;
return this['browserPrefixes']['forEach'](function(_0x1b9722){
if(this['getHiddenPropertyName'](_0x1b9722)in document)return _0x17079f=_0x1b9722;

}['bind'](this)),_0x17079f;

},'getHiddenPropertyName':function(_0x1a5478){
return _0x1a5478?_0x1a5478+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x53d363){
return(_0x53d363?_0x53d363:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x5ee9d9){
return _0x5ee9d9?_0x5ee9d9+'VisibilityState':'visibilityState';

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

},'focus':function(_0x340b35){
window['focus']&&_0x340b35&&(document['activeElement']&&'function'===typeof document['activeElement']['blur']&&document['activeElement']['blur'](),window['focus']());

},'handleDelayedEvent':function(_0x12b9fb){
if(!this['hasView']()||'pause'===_0x12b9fb['type']||'pageHide'===_0x12b9fb['type']||'blur'===_0x12b9fb['type']||'focusout'===_0x12b9fb['type']){
if('blur'===_0x12b9fb['type']||'focusout'===_0x12b9fb['type']){
var _0x305b4a=_0x12b9fb['path']||_0x12b9fb['composedPath']&&_0x12b9fb['composedPath']();
if(_0x305b4a&&0x2<_0x305b4a['length']||_0x12b9fb['srcElement']&&('INPUT'===_0x12b9fb['srcElement']['tagName']||'TEXTAREA'===_0x12b9fb['srcElement']['tagName']))return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x12b9fb);

}if('focus'===_0x12b9fb['type']||'focusin'===_0x12b9fb['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x12b9fb);

},'startDelayedEventHandler':function(_0x546d61){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x4fec7e){
this['handleDelayedEvent'](_0x4fec7e);

}['bind'](this,_0x546d61),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x546d61):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x1ba868){
this['handleDelayedEvent'](_0x1ba868);

}['bind'](this,_0x546d61),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x546d61):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x419ec3){
this['handleDelayedEvent'](_0x419ec3);

}['bind'](this,_0x546d61),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x546d61);

},'onChange':function(_0x54e087){
this['startDelayedEventHandler'](_0x54e087);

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

},'isSet':function(_0x29b3ec){
return null!==this['get'](_0x29b3ec);

},'initUnset':function(_0x241527,_0x9868b5){
null===this['get'](_0x241527)&&this['set'](_0x241527,_0x9868b5);

},'get':function(_0x34f21f){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x34f21f));

}catch(_0x5cb2c7){
return window['localStorage']['getItem'](_0x34f21f);

}
},'getInt':function(_0x55ac14){
return~~this['get'](_0x55ac14);

},'getFloat':function(_0x297040){
return parseFloat(this['get'](_0x297040));

},'getBool':function(_0x37d846){
return!!this['get'](_0x37d846);

},'key':function(_0x3cfc0a){
return this['isCapable']()?window['localStorage']['key'](_0x3cfc0a):null;

},'set':function(_0xe670d6,_0x4d4084){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0xe670d6,JSON['stringify'](_0x4d4084));

}catch(_0x869591){
console['log'](_0x869591);

}
},'setHighest':function(_0x327ed7,_0xb13096){
_0xb13096>this['getFloat'](_0x327ed7)&&this['set'](_0x327ed7,_0xb13096);

},'remove':function(_0xb5d50c){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0xb5d50c);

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
for(var _0x3ee66c in this['bindings']){
this[_0x3ee66c]=_0x3ee66c;
for(var _0x4ba354=0x0;
_0x4ba354<this['bindings'][_0x3ee66c]['length'];
_0x4ba354++)ig['input']['bind'](this['bindings'][_0x3ee66c][_0x4ba354],_0x3ee66c);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
var _0x4a1725=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']);
return this['pos']['set'](ig['input']['mouse']['x']*_0x4a1725/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']*_0x4a1725/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos']['clone']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'PREVENT_PAGE_SCROLLING_OVER_IFRAME':[ig['KEY']['UP_ARROW'],ig['KEY']['DOWN_ARROW'],ig['KEY']['LEFT_ARROW'],ig['KEY']['RIGHT_ARROW'],ig['KEY']['PAGE_UP'],ig['KEY']['PAGE_DOWN']],'up':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'right':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'left':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'down':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x449784 in this['bindings']){
this[_0x449784]=_0x449784;
for(var _0x223f70=0x0;
_0x223f70<this['bindings'][_0x449784]['length'];
_0x223f70++)ig['input']['bind'](this['bindings'][_0x449784][_0x223f70],_0x449784);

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
var _0x192af9=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x192af9&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x192af9;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x1f1ae2){
return'object'==typeof _0x1f1ae2?_0x1f1ae2['pressed']:0x1==_0x1f1ae2;

},'buttonDown':function(_0x5b76dc){
if(_0x5b76dc=this['bindings'][_0x5b76dc])this['states'][_0x5b76dc]=!0x0,this['downLocks'][_0x5b76dc]||(this['presses'][_0x5b76dc]=!0x0,this['downLocks'][_0x5b76dc]=!0x0);

},'buttonUp':function(_0x11fd7c){
if((_0x11fd7c=this['bindings'][_0x11fd7c])&&this['downLocks'][_0x11fd7c]&&!this['upLocks'][_0x11fd7c])this['states'][_0x11fd7c]=!0x1,this['releases'][_0x11fd7c]=!0x0,this['upLocks'][_0x11fd7c]=!0x0;

},'clearPressed':function(){
for(var _0x18e802 in this['releases'])this['states'][_0x18e802]=!0x1,this['downLocks'][_0x18e802]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x2d2d00,_0x433208){
this['bindings'][_0x2d2d00]=_0x433208;

},'unbind':function(_0x35c100){
this['releases'][this['bindings'][_0x35c100]]=!0x0,this['bindings'][_0x35c100]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x9f2386){
return this['states'][_0x9f2386];

},'pressed':function(_0x1292d6){
return this['presses'][_0x1292d6];

},'released':function(_0x2b8b3a){
return this['releases'][_0x2b8b3a];

},'clamp':function(_0x1931d6,_0x57f545,_0x226553){
return _0x1931d6<_0x57f545?_0x57f545:_0x1931d6>_0x226553?_0x226553:_0x1931d6;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x587faa in this['bindings']){
for(var _0x1a02e0=!0x1,_0x118b38=0x0;
_0x118b38<this['list']['length'];
_0x118b38++){
var _0x369592=this['list'][_0x118b38];
if(_0x369592&&_0x369592['buttons']&&this['buttonPressed'](_0x369592['buttons'][_0x587faa])){
_0x1a02e0=!0x0;
break;

}
}_0x1a02e0?this['buttonDown'](_0x587faa):this['buttonUp'](_0x587faa);

}for(_0x118b38=0x0;
_0x118b38<this['list']['length'];
_0x118b38++)if((_0x369592=this['list'][_0x118b38])&&_0x369592['axes']){
_0x587faa=_0x369592['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x1a02e0=_0x369592['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x2da99c=_0x369592['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x369592=_0x369592['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x587faa)?0x0:_0x587faa,this['leftStick']['y']+=isNaN(_0x1a02e0)?0x0:_0x1a02e0,this['rightStick']['x']+=isNaN(_0x2da99c)?0x0:_0x2da99c,this['rightStick']['y']+=isNaN(_0x369592)?0x0:_0x369592;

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
for(var _0xbecbfd in this['bindings'])for(var _0x182dbe=0x0;
_0x182dbe<this['bindings'][_0xbecbfd]['length'];
_0x182dbe++)ig['gamepadInput']['bind'](this['bindings'][_0xbecbfd][_0x182dbe],_0xbecbfd);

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
for(var _0x27a3bd=[],_0x580779=0x0;
_0x580779<ig['multitouchInput']['touches']['length'];
_0x580779++){
var _0x28b0ad=ig['multitouchInput']['touches'][_0x580779];
_0x27a3bd['push']({
'x':_0x28b0ad['x'],'y':_0x28b0ad['y']
});

}return _0x27a3bd;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x31263b){
if(ig['ua']['touchDevice']){
var _0x5bee4a=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x338780=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5bee4a=ig['system']['scale']*(_0x5bee4a/ ig['system']['realWidth']),_0x338780=ig['system']['scale']*(_0x338780/ ig['system']['realHeight']);
if(_0x31263b['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x31263b['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x1cb41b={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1cb41b=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x52d1ff=0x0;
_0x52d1ff<_0x31263b['touches']['length'];
_0x52d1ff++){
var _0x47036f=_0x31263b['touches'][_0x52d1ff];
_0x47036f&&this['touches']['push']({
'x':(_0x47036f['clientX']-_0x1cb41b['left'])/_0x5bee4a,'y':(_0x47036f['clientY']-_0x1cb41b['top'])/_0x338780
});

}
}else this['windowMove'](_0x31263b);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x27e356){

}
},'touchdown':function(_0xd96a4a){
var _0x272a44=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2724bb=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x272a44=ig['system']['scale']*(_0x272a44/ ig['system']['realWidth']),_0x2724bb=ig['system']['scale']*(_0x2724bb/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0xd96a4a);
else{
if(ig['ua']['touchDevice']&&_0xd96a4a['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0xd96a4a['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x5c7b4a={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5c7b4a=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1a363d=0x0;
_0x1a363d<_0xd96a4a['touches']['length'];
_0x1a363d++){
var _0x37471f=_0xd96a4a['touches'][_0x1a363d];
_0x37471f&&this['touches']['push']({
'x':(_0x37471f['clientX']-_0x5c7b4a['left'])/_0x272a44,'y':(_0x37471f['clientY']-_0x5c7b4a['top'])/_0x2724bb
});

}
}
}
},'touchup':function(_0x9ef885){
var _0x59faaa=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x59faaa=ig['system']['scale']*(_0x59faaa/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x9ef885);
else{
this['lastEventUp']=_0x9ef885;
var _0x3e5a05={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3e5a05=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x9ef885=(_0x9ef885['changedTouches'][0x0]['clientX']-_0x3e5a05['left'])/_0x59faaa;
for(_0x59faaa=0x0;
_0x59faaa<this['touches']['length'];
_0x59faaa++)this['touches'][_0x59faaa]['x']>=_0x9ef885-0x28&&this['touches'][_0x59faaa]['x']<=_0x9ef885+0x28&&this['touches']['splice'](_0x59faaa,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5a8918){

}
},'windowKeyDown':function(_0x3db804){
var _0x3fda7a=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5aefd6=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x3fda7a=ig['system']['scale']*(_0x3fda7a/ ig['system']['realWidth']),_0x5aefd6=ig['system']['scale']*(_0x5aefd6/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0xbc53da={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xbc53da=ig['system']['canvas']['getBoundingClientRect']()),_0x3db804=_0x3db804['changedTouches']?_0x3db804['changedTouches']:[_0x3db804];
for(var _0x37908a=0x0;
_0x37908a<_0x3db804['length'];
++_0x37908a){
for(var _0x299de1=_0x3db804[_0x37908a],_0x4d3106='undefined'!=typeof _0x299de1['identifier']?_0x299de1['identifier']:'undefined'!=typeof _0x299de1['pointerId']?_0x299de1['pointerId']:0x1,_0x6aac8f=(_0x299de1['clientX']-_0xbc53da['left'])/_0x3fda7a,_0x299de1=(_0x299de1['clientY']-_0xbc53da['top'])/_0x5aefd6,_0x918c09=0x0;
_0x918c09<this['touches']['length'];
++_0x918c09)this['touches'][_0x918c09]['identifier']==_0x4d3106&&this['touches']['splice'](_0x918c09,0x1);
this['touches']['push']({
'x':_0x6aac8f,'y':_0x299de1,'identifier':_0x4d3106
});

}for(_0x3fda7a=0x0;
_0x3fda7a<this['touches']['length'];
_0x3fda7a++);

}
},'windowKeyUp':function(_0x1b164f){
_0x1b164f='undefined'!=typeof _0x1b164f['identifier']?_0x1b164f['identifier']:'undefined'!=typeof _0x1b164f['pointerId']?_0x1b164f['pointerId']:0x1;
for(var _0x53cbb1=0x0;
_0x53cbb1<this['touches']['length'];
++_0x53cbb1)this['touches'][_0x53cbb1]['identifier']==_0x1b164f&&this['touches']['splice'](_0x53cbb1,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0xfa8b3b){

}
},'windowMove':function(_0x29323a){
var _0x49fdd8=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x37a77a=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x49fdd8=ig['system']['scale']*(_0x49fdd8/ ig['system']['realWidth']),_0x37a77a=ig['system']['scale']*(_0x37a77a/ ig['system']['realHeight']),_0x424ce4={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x424ce4=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x1b4da8='undefined'!=typeof _0x29323a['identifier']?_0x29323a['identifier']:'undefined'!=typeof _0x29323a['pointerId']?_0x29323a['pointerId']:0x1,_0x39ad41=0x0;
_0x39ad41<this['touches']['length'];
++_0x39ad41)if(this['touches'][_0x39ad41]['identifier']==_0x1b4da8){
var _0x4b168a=(_0x29323a['clientY']-_0x424ce4['top'])/_0x37a77a;
this['touches'][_0x39ad41]['x']=(_0x29323a['clientX']-_0x424ce4['left'])/_0x49fdd8,this['touches'][_0x39ad41]['y']=_0x4b168a;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x9e376b){

}
},'clear':function(){
for(var _0x5dd4ba=0x0;
_0x5dd4ba<this['released']['length'];
++_0x5dd4ba)this['released'][_0x5dd4ba]&&(this['released']['splice'](_0x5dd4ba,0x1),_0x5dd4ba--);

},'pollMultitouch':function(_0x1ac86a){
!this['multitouchCapable']&&0x1<_0x1ac86a&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x52c15d,_0xa85c13){
for(var _0x5b6f83=0x0;
_0x5b6f83<_0xa85c13['length'];
_0x5b6f83++)for(var _0x702b4d=0x0;
_0x702b4d<_0x52c15d['length'];
_0x702b4d++)_0x52c15d[_0x702b4d]['identifier']===_0xa85c13[_0x5b6f83]['identifier']&&(_0x52c15d['splice'](_0x702b4d,0x1),_0x702b4d--);

},'updateSizeProperties':function(){
var _0x41c311=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xd4e9c9=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x41c311/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0xd4e9c9/ ig['system']['realHeight']);

},'upgrade':function(_0x82bbef,_0x5367f5,_0x3122c5){
var _0x11eb13={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x11eb13=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x2d8d93=(_0x3122c5['clientX']-_0x11eb13['left'])/this['scaleX'],_0x11eb13=(_0x3122c5['clientY']-_0x11eb13['top'])/this['scaleY'],_0xcc3ebf=0x0;
_0xcc3ebf<_0x82bbef['length'];
_0xcc3ebf++)if(void 0x0!==typeof _0x82bbef[_0xcc3ebf]['identifier']&&void 0x0!==typeof _0x3122c5['identifier']&&_0x3122c5['identifier']===_0x82bbef[_0xcc3ebf]['identifier']){
_0x82bbef['splice'](_0xcc3ebf,0x1),_0x5367f5['push']({
'identifier':_0x3122c5['identifier'],'x':_0x2d8d93,'y':_0x11eb13
});
break;

}
},'updateArray':function(_0xbb2b5c,_0x2d79c9){
var _0x41af80={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x41af80=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x539496=(_0x2d79c9['clientX']-_0x41af80['left'])/this['scaleX'],_0x41af80=(_0x2d79c9['clientY']-_0x41af80['top'])/this['scaleY'],_0x661a8=0x0;
_0x661a8<_0xbb2b5c['length'];
_0x661a8++)if(void 0x0!==typeof _0xbb2b5c[_0x661a8]['identifier']&&void 0x0!==typeof _0x2d79c9['identifier']&&_0x2d79c9['identifier']===_0xbb2b5c[_0x661a8]['identifier']){
_0xbb2b5c[_0x661a8]['x']=_0x539496,_0xbb2b5c[_0x661a8]['y']=_0x41af80;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x2b32d8,_0x399ed8){
null===this['get'](_0x2b32d8)&&this['set'](_0x2b32d8,_0x399ed8);

},'set':function(_0x3c9bc5,_0x49e206){
this['tempData'][_0x3c9bc5]=JSON['stringify'](_0x49e206);

},'setHighest':function(_0x41a423,_0x503ad3){
_0x503ad3>this['getFloat'](_0x41a423)&&this['set'](_0x41a423,_0x503ad3);

},'get':function(_0x1bbd97){
return'undefined'==typeof this['tempData'][_0x1bbd97]?null:JSON['parse'](this['tempData'][_0x1bbd97]);

},'getInt':function(_0x63bf3a){
return~~this['get'](_0x63bf3a);

},'getFloat':function(_0x5eabdd){
return parseFloat(this['get'](_0x5eabdd));

},'getBool':function(_0xc0f06e){
return!!this['get'](_0xc0f06e);

},'isSet':function(_0x410760){
return null!==this['get'](_0x410760);

},'remove':function(_0x5da653){
delete this['tempData'][_0x5da653];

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

}catch(_0x167132){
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

},'press':function(_0x1576e4){
return ig['input']['pressed'](_0x1576e4)||this['gamepad']&&this['gamepad']['press'](_0x1576e4)?!0x0:!0x1;

},'held':function(_0x286544){
return ig['input']['state'](_0x286544)||this['gamepad']&&this['gamepad']['state'](_0x286544)?!0x0:!0x1;

},'release':function(_0x259ce3){
return ig['input']['released'](_0x259ce3)||this['gamepad']&&this['gamepad']['released'](_0x259ce3)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x2b9f11,_0x2ba481,_0xc5a4a0,_0x53ec10,_0x2c3cd4){
return _0x2b9f11['x']>_0x2ba481+_0x53ec10||_0x2b9f11['x']<_0x2ba481||_0x2b9f11['y']>_0xc5a4a0+_0x2c3cd4||_0x2b9f11['y']<_0xc5a4a0?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x3ba866){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x5d5cc7){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x5d5cc7):null;

},'storageGet':function(_0x53370f){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x53370f):null;

},'storageSet':function(_0x1b756d,_0x2f7691){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x1b756d,_0x2f7691):null;

},'assert':function(_0x3a87f0,_0x3b9e84,_0xb9796a){
if(_0x3b9e84!==_0xb9796a)throw'actualValue:'+_0x3b9e84+'\x20not\x20equal\x20to\x20testValue:'+_0xb9796a+'\x20at\x20'+_0x3a87f0;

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
var _0x5692de=this['storage']['get'](this['storageName']);
if(null===_0x5692de||'undefined'===typeof _0x5692de)_0x5692de=this['initData']();
for(var _0x49e8e5 in _0x5692de)this['sessionData'][_0x49e8e5]=_0x5692de[_0x49e8e5];
this['storage']['set'](this['storageName'],_0x5692de);

},ig['Game']['prototype']['saveAll']=function(){
var _0x5757b5=this['storage']['get'](this['storageName']),_0x2d2eef;
for(_0x2d2eef in _0x5757b5)_0x5757b5[_0x2d2eef]=this['sessionData'][_0x2d2eef];
this['storage']['set'](this['storageName'],_0x5757b5);

},ig['Game']['prototype']['load']=function(_0x1b5c30){
return this['storage']['get'](this['storageName'])[_0x1b5c30];

},ig['Game']['prototype']['save']=function(_0x19fd3b,_0x43b86e){
var _0x34f91f=this['storage']['get'](this['storageName']);
_0x34f91f[_0x19fd3b]=_0x43b86e,this['storage']['set'](this['storageName'],_0x34f91f);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bgImage':new ig['Image']('media/graphics/sprites/interface/background.png'),'sizeBg':{
'x':0x5dc,'y':0x5dc
},'splashDesktop':new ig['Image']('media/graphics/sprites/interface/title.png'),'splashMobile':new ig['Image']('media/graphics/sprites/interface/title.png'),'loadingFrameImage':new ig['Image']('media/graphics/sprites/loading/loading_frame.png'),'loadingBarImage':new ig['Image']('media/graphics/sprites/loading/loading_bar.png'),'loadingBarSize':{
'x':0x190,'y':0x64
},'loadingImageSize':{
'x':0x190,'y':0x64
},'init':function(_0x32d476,_0x35fe08){
this['parent'](_0x32d476,_0x35fe08),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent'](),this['_drawStatus']=0x1,this['draw'](),_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0x32b4ae){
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

}catch(_0x1be34d){
console['log'](_0x1be34d);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x32b4ae&&_0x32b4ae();

});

}
},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'],this['animWidth']=this['customAnim']['width'],this['customAnim']=new ig['Animation'](this['customAnim'],0.025,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]);

},'animate':function(){
ig['Timer']['step'](),this['customAnim']['update']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0xf,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),this['scaleX']=ig['system']['width']/this['sizeBg']['x'],this['scaleY']=ig['system']['height']/this['sizeBg']['y'],this['screenScale']=ig['system']['width']>ig['system']['height']?ig['system']['height']:ig['system']['width'],ig['responsive']['drawScaledImage'](this['bgImage'],ig['system']['width']/0x2-this['screenScale']/0x2,ig['system']['height']/0x2-this['screenScale']/0x2,this['screenScale']/this['bgImage']['width'],this['screenScale']/this['bgImage']['height'],0x0,0x0),this['wallThickness']=0xa,ig['system']['width']!=ig['system']['height']&&(ig['system']['width']>ig['system']['height']?(ig['definedFunction']['drawRect'](ig['system']['width']/0x2+this['screenScale']/0x2,0x0,ig['system']['width']/0x2-this['screenScale']/0x2,ig['system']['height'],0x1,'#95F3D3',0x1,!0x0),ig['definedFunction']['drawRect'](0x0,0x0,ig['system']['width']/0x2-this['screenScale']/0x2,ig['system']['height'],0x1,'#95F3D3',0x1,!0x0),ig['definedFunction']['drawRect'](ig['system']['width']/0x2-this['screenScale']/0x2+0.5*this['wallThickness'],0.5*this['wallThickness'],this['screenScale']-this['wallThickness'],this['screenScale']-this['wallThickness'],this['wallThickness'],'#3FA1A6'),ig['definedFunction']['drawRect'](ig['system']['width']/0x2-this['screenScale']/0x2+1.5*this['wallThickness'],1.5*this['wallThickness'],this['screenScale']-0x3*this['wallThickness'],this['screenScale']-0x3*this['wallThickness'],this['wallThickness'],'#FFFFFF')):(ig['definedFunction']['drawRect'](0x0,0x0,ig['system']['width'],ig['system']['height']/0x2-this['screenScale']/0x2,0x1,'#95F3D3',0x1,!0x0),ig['definedFunction']['drawRect'](0x0,ig['system']['height']/0x2+this['screenScale']/0x2,ig['system']['width'],ig['system']['height']/0x2-this['screenScale']/0x2,0x1,'#95F3D3',0x1,!0x0),ig['definedFunction']['drawRect'](0.5*this['wallThickness'],ig['system']['height']/0x2-this['screenScale']/0x2+0.5*this['wallThickness'],this['screenScale']-this['wallThickness'],this['screenScale']-this['wallThickness'],this['wallThickness'],'#3FA1A6'),ig['definedFunction']['drawRect'](1.5*this['wallThickness'],ig['system']['height']/0x2-this['screenScale']/0x2+1.5*this['wallThickness'],this['screenScale']-0x3*this['wallThickness'],this['screenScale']-0x3*this['wallThickness'],this['wallThickness'],'#FFFFFF'))),document['getElementById']('canvas')['getContext']('2d'),this['splashDesktop']['draw'](ig['system']['width']/0x2-this['splashDesktop']['width']/0x2,ig['system']['height']/0x2-0xe1),this['loadingBarImage']['draw'](ig['system']['width']/0x2-this['loadingBarImage']['width']/0x2,ig['system']['height']/0x2+0x7d,0x0,0x0,1.2*this['loadingBarImage']['width']*this['_drawStatus'],1.2*this['loadingBarImage']['height']),this['loadingFrameImage']['draw'](ig['system']['width']/0x2-this['loadingBarImage']['width']/0x2,ig['system']['height']/0x2+0x7d,0x0,0x0,1.2*this['loadingBarImage']['width'],1.2*this['loadingBarImage']['height']);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x22514a){
for(var _0x48b2d1=0x0;
_0x48b2d1<this['length'];
++_0x48b2d1)if(this[_0x48b2d1]===_0x22514a)return _0x48b2d1;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x41b50c=[],_0x221f43=0x0;
_0x221f43<this['tweens']['length'];
_0x221f43++)this['tweens'][_0x221f43]['update'](),this['tweens'][_0x221f43]['complete']||_0x41b50c['push'](this['tweens'][_0x221f43]);
this['tweens']=_0x41b50c;

}
},ig['Entity']['prototype']['tween']=function(_0x553260,_0x295ac3,_0x46a233){
return _0x553260=new ig['Tween'](this,_0x553260,_0x295ac3,_0x46a233),this['tweens']['push'](_0x553260),_0x553260;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x47a8fa=0x0;
_0x47a8fa<this['tweens']['length'];
_0x47a8fa++)this['tweens'][_0x47a8fa]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x2b3dde=0x0;
_0x2b3dde<this['tweens']['length'];
_0x2b3dde++)this['tweens'][_0x2b3dde]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x5a93c4){
for(var _0x10ba36=0x0;
_0x10ba36<this['tweens']['length'];
_0x10ba36++)this['tweens'][_0x10ba36]['stop'](_0x5a93c4);

},ig['Tween']=function(_0x1f5d19,_0xd4bf0b,_0x5b6da5,_0x39dea7){
var _0x16ec37={

},_0x41d259={

},_0x3c5a5c={

},_0x1aff6f=0x0,_0xf25394=!0x1,_0x9b3c0a=!0x1,_0x2c7444=!0x1;
this['duration']=_0x5b6da5,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x39dea7),this['loopNum']=this['loopCount'],this['chain']=function(_0x35bb14){
_0x2c7444=_0x35bb14;

},this['initEnd']=function(_0x328d24,_0x547060,_0x5ac9ba){
if('object'!==typeof _0x547060[_0x328d24])_0x5ac9ba[_0x328d24]=_0x547060[_0x328d24];
else{
for(subprop in _0x547060[_0x328d24])_0x5ac9ba[_0x328d24]||(_0x5ac9ba[_0x328d24]={

}),this['initEnd'](subprop,_0x547060[_0x328d24],_0x5ac9ba[_0x328d24]);

}
},this['initStart']=function(_0x2e3e60,_0x50d6d6,_0x95a6d4,_0x44a726){
if('object'!==typeof _0x95a6d4[_0x2e3e60])'undefined'!==typeof _0x50d6d6[_0x2e3e60]&&(_0x44a726[_0x2e3e60]=_0x95a6d4[_0x2e3e60]);
else{
for(subprop in _0x95a6d4[_0x2e3e60])_0x44a726[_0x2e3e60]||(_0x44a726[_0x2e3e60]={

}),'undefined'!==typeof _0x50d6d6[_0x2e3e60]&&this['initStart'](subprop,_0x50d6d6[_0x2e3e60],_0x95a6d4[_0x2e3e60],_0x44a726[_0x2e3e60]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x1aff6f=0x0,-0x1==_0x1f5d19['tweens']['indexOf'](this)&&_0x1f5d19['tweens']['push'](this),_0x9b3c0a=!0x0,_0xf25394=new ig['Timer']();
for(var _0x818fa9 in _0xd4bf0b)this['initEnd'](_0x818fa9,_0xd4bf0b,_0x41d259);
for(_0x818fa9 in _0x41d259)this['initStart'](_0x818fa9,_0x41d259,_0x1f5d19,_0x16ec37),this['initDelta'](_0x818fa9,_0x3c5a5c,_0x1f5d19,_0x41d259);

},this['initDelta']=function(_0x25e455,_0x360736,_0x5cc8e6,_0x1355ce){
if('object'!==typeof _0x1355ce[_0x25e455])_0x360736[_0x25e455]=_0x1355ce[_0x25e455]-_0x5cc8e6[_0x25e455];
else{
for(subprop in _0x1355ce[_0x25e455])_0x360736[_0x25e455]||(_0x360736[_0x25e455]={

}),this['initDelta'](subprop,_0x360736[_0x25e455],_0x5cc8e6[_0x25e455],_0x1355ce[_0x25e455]);

}
},this['propUpdate']=function(_0x39e223,_0x564215,_0x260024,_0x36a998,_0x4abbc3){
if('object'!==typeof _0x260024[_0x39e223])_0x564215[_0x39e223]='undefined'!=typeof _0x260024[_0x39e223]?_0x260024[_0x39e223]+_0x36a998[_0x39e223]*_0x4abbc3:_0x564215[_0x39e223];
else{
for(subprop in _0x260024[_0x39e223])this['propUpdate'](subprop,_0x564215[_0x39e223],_0x260024[_0x39e223],_0x36a998[_0x39e223],_0x4abbc3);

}
},this['propSet']=function(_0x243d9c,_0x442610,_0x22fa78){
if('object'!==typeof _0x442610[_0x243d9c])_0x22fa78[_0x243d9c]=_0x442610[_0x243d9c];
else{
for(subprop in _0x442610[_0x243d9c])_0x22fa78[_0x243d9c]||(_0x22fa78[_0x243d9c]={

}),this['propSet'](subprop,_0x442610[_0x243d9c],_0x22fa78[_0x243d9c]);

}
},this['update']=function(){
if(!_0x9b3c0a)return!0x1;
if(this['delay']){
if(_0xf25394['delta']()<this['delay'])return;
this['delay']=0x0,_0xf25394['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x2a9054=(_0xf25394['delta']()+_0x1aff6f)/this['duration'],_0x2a9054=0x1<_0x2a9054?0x1:_0x2a9054,_0x62dcd5=this['easing'](_0x2a9054);
for(property in _0x3c5a5c)this['propUpdate'](property,_0x1f5d19,_0x16ec37,_0x3c5a5c,_0x62dcd5);
if(0x1<=_0x2a9054){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x2c7444&&_0x2c7444['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x16ec37)this['propSet'](property,_0x16ec37,_0x1f5d19);
_0x1aff6f=0x0,_0xf25394['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x2a9054={

},_0x62dcd5={

},ig['merge'](_0x2a9054,_0x41d259),ig['merge'](_0x62dcd5,_0x16ec37),ig['merge'](_0x16ec37,_0x2a9054),ig['merge'](_0x41d259,_0x62dcd5);
for(property in _0x41d259)this['initDelta'](property,_0x3c5a5c,_0x1f5d19,_0x41d259);
_0x1aff6f=0x0,_0xf25394['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0xf25394&&_0xf25394['delta']&&(_0x1aff6f+=_0xf25394['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0xf25394&&_0xf25394['reset']&&_0xf25394['reset']();

},this['stop']=function(_0x2d02e8){
_0x2d02e8&&(this['loop']=this['complete']=this['paused']=!0x1,_0x1aff6f+=_0x5b6da5,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x1a310c){
return _0x1a310c;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x2ed7ea){
return _0x2ed7ea*_0x2ed7ea;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x516734){
return-_0x516734*(_0x516734-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x40e159){
return 0x1>(_0x40e159*=0x2)?0.5*_0x40e159*_0x40e159:-0.5*(--_0x40e159*(_0x40e159-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x586b8d){
return _0x586b8d*_0x586b8d*_0x586b8d;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x587160){
return--_0x587160*_0x587160*_0x587160+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x8a7f99){
return 0x1>(_0x8a7f99*=0x2)?0.5*_0x8a7f99*_0x8a7f99*_0x8a7f99:0.5*((_0x8a7f99-=0x2)*_0x8a7f99*_0x8a7f99+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x29f46b){
return _0x29f46b*_0x29f46b*_0x29f46b*_0x29f46b;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x1a14a0){
return-(--_0x1a14a0*_0x1a14a0*_0x1a14a0*_0x1a14a0-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x1100ba){
return 0x1>(_0x1100ba*=0x2)?0.5*_0x1100ba*_0x1100ba*_0x1100ba*_0x1100ba:-0.5*((_0x1100ba-=0x2)*_0x1100ba*_0x1100ba*_0x1100ba-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x1dcf00){
return _0x1dcf00*_0x1dcf00*_0x1dcf00*_0x1dcf00*_0x1dcf00;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x197ec9){
return(_0x197ec9-=0x1)*_0x197ec9*_0x197ec9*_0x197ec9*_0x197ec9+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0xe5530a){
return 0x1>(_0xe5530a*=0x2)?0.5*_0xe5530a*_0xe5530a*_0xe5530a*_0xe5530a*_0xe5530a:0.5*((_0xe5530a-=0x2)*_0xe5530a*_0xe5530a*_0xe5530a*_0xe5530a+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x57287b){
return-Math['cos'](_0x57287b*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x3dc255){
return Math['sin'](_0x3dc255*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x509eb2){
return-0.5*(Math['cos'](Math['PI']*_0x509eb2)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x426229){
return 0x0==_0x426229?0x0:Math['pow'](0x2,0xa*(_0x426229-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x38ec39){
return 0x1==_0x38ec39?0x1:-Math['pow'](0x2,-0xa*_0x38ec39)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x5c7cde){
return 0x0==_0x5c7cde?0x0:0x1==_0x5c7cde?0x1:0x1>(_0x5c7cde*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x5c7cde-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x5c7cde-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x7c4164){
return-(Math['sqrt'](0x1-_0x7c4164*_0x7c4164)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x3016de){
return Math['sqrt'](0x1- --_0x3016de*_0x3016de);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x5a34da){
return 0x1>(_0x5a34da/=0.5)?-0.5*(Math['sqrt'](0x1-_0x5a34da*_0x5a34da)-0x1):0.5*(Math['sqrt'](0x1-(_0x5a34da-=0x2)*_0x5a34da)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x37139c){
var _0xbdac82,_0x2b5656=0.1,_0x293681=0.4;
if(0x0==_0x37139c)return 0x0;
if(0x1==_0x37139c)return 0x1;
return _0x293681||(_0x293681=0.3),!_0x2b5656||0x1>_0x2b5656?(_0x2b5656=0x1,_0xbdac82=_0x293681/0x4):_0xbdac82=_0x293681/(0x2*Math['PI'])*Math['asin'](0x1/_0x2b5656),-(_0x2b5656*Math['pow'](0x2,0xa*(_0x37139c-=0x1))*Math['sin'](0x2*(_0x37139c-_0xbdac82)*Math['PI']/_0x293681));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x5a69f8){
var _0x3dbae8,_0x3489d7=0.1,_0x42e225=0.4;
if(0x0==_0x5a69f8)return 0x0;
if(0x1==_0x5a69f8)return 0x1;
return _0x42e225||(_0x42e225=0.3),!_0x3489d7||0x1>_0x3489d7?(_0x3489d7=0x1,_0x3dbae8=_0x42e225/0x4):_0x3dbae8=_0x42e225/(0x2*Math['PI'])*Math['asin'](0x1/_0x3489d7),_0x3489d7*Math['pow'](0x2,-0xa*_0x5a69f8)*Math['sin'](0x2*(_0x5a69f8-_0x3dbae8)*Math['PI']/_0x42e225)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x295caf){
var _0x472492,_0x5ba73e=0.1,_0x33e8e4=0.4;
if(0x0==_0x295caf)return 0x0;
if(0x1==_0x295caf)return 0x1;
return _0x33e8e4||(_0x33e8e4=0.3),!_0x5ba73e||0x1>_0x5ba73e?(_0x5ba73e=0x1,_0x472492=_0x33e8e4/0x4):_0x472492=_0x33e8e4/(0x2*Math['PI'])*Math['asin'](0x1/_0x5ba73e),0x1>(_0x295caf*=0x2)?-0.5*_0x5ba73e*Math['pow'](0x2,0xa*(_0x295caf-=0x1))*Math['sin'](0x2*(_0x295caf-_0x472492)*Math['PI']/_0x33e8e4):0.5*_0x5ba73e*Math['pow'](0x2,-0xa*(_0x295caf-=0x1))*Math['sin'](0x2*(_0x295caf-_0x472492)*Math['PI']/_0x33e8e4)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x2764c5){
return _0x2764c5*_0x2764c5*(2.70158*_0x2764c5-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x1e0644){
return(_0x1e0644-=0x1)*_0x1e0644*(2.70158*_0x1e0644+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x32ff12){
return 0x1>(_0x32ff12*=0x2)?0.5*_0x32ff12*_0x32ff12*(3.5949095*_0x32ff12-2.5949095):0.5*((_0x32ff12-=0x2)*_0x32ff12*(3.5949095*_0x32ff12+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x3d99da){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x3d99da);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0xb04038){
return(_0xb04038/=0x1)<0x1/2.75?7.5625*_0xb04038*_0xb04038:_0xb04038<0x2/2.75?7.5625*(_0xb04038-=1.5/2.75)*_0xb04038+0.75:_0xb04038<2.5/2.75?7.5625*(_0xb04038-=2.25/2.75)*_0xb04038+0.9375:7.5625*(_0xb04038-=2.625/2.75)*_0xb04038+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x126baa){
return 0.5>_0x126baa?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x126baa):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x126baa-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x5bc804,_0x11c6e6){
var _0x231bc3=_0x5bc804['length']-0x1,_0x349dee=_0x231bc3*_0x11c6e6,_0x5e1464=Math['floor'](_0x349dee),_0x3ee372=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x11c6e6?_0x3ee372(_0x5bc804[0x0],_0x5bc804[0x1],_0x349dee):0x1<_0x11c6e6?_0x3ee372(_0x5bc804[_0x231bc3],_0x5bc804[_0x231bc3-0x1],_0x231bc3-_0x349dee):_0x3ee372(_0x5bc804[_0x5e1464],_0x5bc804[_0x5e1464+0x1>_0x231bc3?_0x231bc3:_0x5e1464+0x1],_0x349dee-_0x5e1464);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x3a6909){
this['standing']=!0x1,_0x3a6909['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x3a6909['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x3a6909['collision']['slope']){
var _0x50f66e=_0x3a6909['collision']['slope'];
if(0x0<this['bounciness']){
var _0x4e0aac=this['vel']['x']*_0x50f66e['nx']+this['vel']['y']*_0x50f66e['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x50f66e['nx']*_0x4e0aac)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x50f66e['ny']*_0x4e0aac)*this['bounciness'];

}else _0x4e0aac=(this['vel']['x']*_0x50f66e['x']+this['vel']['y']*_0x50f66e['y'])/(_0x50f66e['x']*_0x50f66e['x']+_0x50f66e['y']*_0x50f66e['y']),this['vel']['x']=_0x50f66e['x']*_0x4e0aac,this['vel']['y']=_0x50f66e['y']*_0x4e0aac,_0x50f66e=Math['atan2'](_0x50f66e['x'],_0x50f66e['y']),_0x50f66e>this['slopeStanding']['min']&&_0x50f66e<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x3a6909['pos']['x'],this['pos']['y']=_0x3a6909['pos']['y'];

},'update':function(){
this['parent'](),null!==this['clickableLayer']&&'undefined'!==typeof this['clickableLayer']&&null!==this['clickableLayer']['update']&&'function'===typeof this['clickableLayer']['update']&&this['clickableLayer']['update'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x3cb626){
for(var _0x54c33e=0x0;
_0x54c33e<this['length'];
++_0x54c33e)if(this[_0x54c33e]===_0x3cb626)return _0x54c33e;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x546645){
this['_tweens']['push'](_0x546645);

},'remove':function(_0x2a0fd0){
_0x2a0fd0=this['_tweens']['indexOf'](_0x2a0fd0),-0x1!==_0x2a0fd0&&this['_tweens']['splice'](_0x2a0fd0,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x1ae868=0x0,_0x4d2554=null;
_0x1ae868<this['_tweens']['length'];
)_0x4d2554=this['_tweens'][_0x1ae868],_0x4d2554['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x4d2554),_0x4d2554['pause']()),_0x1ae868++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x3e0fe2=0x0;
_0x3e0fe2<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x3e0fe2]['resume'](),_0x3e0fe2++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x5e3b59,_0x5259f0){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x46cb27=0x0;
for(_0x5e3b59=void 0x0!==_0x5e3b59?_0x5e3b59:ig['game']['tweens']['now']();
_0x46cb27<this['_tweens']['length'];
)this['_tweens'][_0x46cb27]['update'](_0x5e3b59)||_0x5259f0?_0x46cb27++:this['_tweens']['splice'](_0x46cb27,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x5129d1){
this['_object']=_0x5129d1;

},'to':function(_0x441fbc,_0x2ea209){
return this['_valuesEnd']=_0x441fbc,void 0x0!==_0x2ea209&&(this['_duration']=_0x2ea209),this;

},'start':function(_0x46b181){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x46b181?_0x46b181:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x976d08 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x976d08]instanceof Array){
if(0x0===this['_valuesEnd'][_0x976d08]['length'])continue;
this['_valuesEnd'][_0x976d08]=[this['_object'][_0x976d08]]['concat'](this['_valuesEnd'][_0x976d08]);

}void 0x0!==this['_object'][_0x976d08]&&(this['_valuesStart'][_0x976d08]=this['_object'][_0x976d08],!0x1===this['_valuesStart'][_0x976d08]instanceof Array&&(this['_valuesStart'][_0x976d08]*=0x1),this['_valuesStartRepeat'][_0x976d08]=this['_valuesStart'][_0x976d08]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x4f751b=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x4f751b,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x1f7c52=0x0,_0xd82dd0=this['_chainedTweens']['length'];
_0x1f7c52<_0xd82dd0;
_0x1f7c52++)this['_chainedTweens'][_0x1f7c52]['stop']();

},'delay':function(_0xb087de){
return this['_delayTime']=_0xb087de,this;

},'repeat':function(_0x8fd882){
return this['_repeat']=_0x8fd882,this;

},'repeatDelay':function(_0x458140){
return this['_repeatDelayTime']=_0x458140,this;

},'yoyo':function(_0x172b72){
return this['_yoyo']=_0x172b72,this;

},'easing':function(_0x236775){
return this['_easingFunction']=_0x236775,this;

},'interpolation':function(_0x36f257){
return this['_interpolationFunction']=_0x36f257,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x51e829){
return this['_onStartCallback']=_0x51e829,this;

},'onUpdate':function(_0x459d02){
return this['_onUpdateCallback']=_0x459d02,this;

},'onComplete':function(_0x5852ea){
return this['_onCompleteCallback']=_0x5852ea,this;

},'onStop':function(_0x326681){
return this['_onStopCallback']=_0x326681,this;

},'onPause':function(_0x572734){
return this['_onPauseCallback']=_0x572734,this;

},'onResume':function(_0x22c995){
return this['_onResumeCallback']=_0x22c995,this;

},'update':function(_0x4e42f7){
var _0x3893fb,_0x460b01,_0x45fecb;
if(_0x4e42f7<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x460b01=(_0x4e42f7-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x460b01=0x1<_0x460b01?0x1:_0x460b01,_0x45fecb=this['_easingFunction'](_0x460b01);
for(_0x3893fb in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x3893fb]){
var _0x2516e3=this['_valuesStart'][_0x3893fb]||0x0,_0x23249c=this['_valuesEnd'][_0x3893fb];
_0x23249c instanceof Array?this['_object'][_0x3893fb]=this['_interpolationFunction'](_0x23249c,_0x45fecb):('string'===typeof _0x23249c&&(_0x23249c='+'===_0x23249c['charAt'](0x0)||'-'===_0x23249c['charAt'](0x0)?_0x2516e3+parseFloat(_0x23249c):parseFloat(_0x23249c)),'number'===typeof _0x23249c&&(this['_object'][_0x3893fb]=_0x2516e3+(_0x23249c-_0x2516e3)*_0x45fecb));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x45fecb);
if(0x1===_0x460b01){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x3893fb in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x3893fb]&&(this['_valuesStartRepeat'][_0x3893fb]=_valuesStartRepeat[_0x3893fb]+parseFloat(_valuesEnd[_0x3893fb])),this['_yoyo']&&(_0x460b01=this['_valuesStartRepeat'][_0x3893fb],this['_valuesStartRepeat'][_0x3893fb]=this['_valuesEnd'][_0x3893fb],this['_valuesEnd'][_0x3893fb]=_0x460b01),this['_valuesStart'][_0x3893fb]=this['_valuesStartRepeat'][_0x3893fb];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x4e42f7+this['_repeatDelayTime']:_0x4e42f7+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x4e42f7=0x0;
for(_0x3893fb=this['_chainedTweens']['length'];
_0x4e42f7<_0x3893fb;
_0x4e42f7++)this['_chainedTweens'][_0x4e42f7]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x37e895=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0xcad766,_0x4d0311){
var _0x1d7d9f=_0xcad766['length']-0x1,_0x2151b6=_0x1d7d9f*_0x4d0311,_0x3e8faf=Math['floor'](_0x2151b6),_0x1e47d1=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x4d0311?_0x1e47d1(_0xcad766[0x0],_0xcad766[0x1],_0x2151b6):0x1<_0x4d0311?_0x1e47d1(_0xcad766[_0x1d7d9f],_0xcad766[_0x1d7d9f-0x1],_0x1d7d9f-_0x2151b6):_0x1e47d1(_0xcad766[_0x3e8faf],_0xcad766[_0x3e8faf+0x1>_0x1d7d9f?_0x1d7d9f:_0x3e8faf+0x1],_0x2151b6-_0x3e8faf);

},'Bezier':function(_0x500890,_0xf7d5a0){
for(var _0x402c86=0x0,_0x4cb8a2=_0x500890['length']-0x1,_0x81d131=Math['pow'],_0x108ba8=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x40e41e=0x0;
_0x40e41e<=_0x4cb8a2;
_0x40e41e++)_0x402c86+=_0x81d131(0x1-_0xf7d5a0,_0x4cb8a2-_0x40e41e)*_0x81d131(_0xf7d5a0,_0x40e41e)*_0x500890[_0x40e41e]*_0x108ba8(_0x4cb8a2,_0x40e41e);
return _0x402c86;

},'CatmullRom':function(_0x39b057,_0x12b145){
var _0x17ced1=_0x39b057['length']-0x1,_0x1734ff=_0x17ced1*_0x12b145,_0x294cb7=Math['floor'](_0x1734ff),_0x4a8bdf=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x39b057[0x0]===_0x39b057[_0x17ced1]?(0x0>_0x12b145&&(_0x294cb7=Math['floor'](_0x1734ff=_0x17ced1*(0x1+_0x12b145))),_0x4a8bdf(_0x39b057[(_0x294cb7-0x1+_0x17ced1)%_0x17ced1],_0x39b057[_0x294cb7],_0x39b057[(_0x294cb7+0x1)%_0x17ced1],_0x39b057[(_0x294cb7+0x2)%_0x17ced1],_0x1734ff-_0x294cb7)):0x0>_0x12b145?_0x39b057[0x0]-(_0x4a8bdf(_0x39b057[0x0],_0x39b057[0x0],_0x39b057[0x1],_0x39b057[0x1],-_0x1734ff)-_0x39b057[0x0]):0x1<_0x12b145?_0x39b057[_0x17ced1]-(_0x4a8bdf(_0x39b057[_0x17ced1],_0x39b057[_0x17ced1],_0x39b057[_0x17ced1-0x1],_0x39b057[_0x17ced1-0x1],_0x1734ff-_0x17ced1)-_0x39b057[_0x17ced1]):_0x4a8bdf(_0x39b057[_0x294cb7?_0x294cb7-0x1:0x0],_0x39b057[_0x294cb7],_0x39b057[_0x17ced1<_0x294cb7+0x1?_0x17ced1:_0x294cb7+0x1],_0x39b057[_0x17ced1<_0x294cb7+0x2?_0x17ced1:_0x294cb7+0x2],_0x1734ff-_0x294cb7);

},'Utils':{
'Linear':function(_0x173dbb,_0x527b97,_0x1309c7){
return(_0x527b97-_0x173dbb)*_0x1309c7+_0x173dbb;

},'Bernstein':function(_0x49c585,_0x25c3fb){
var _0x297801=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x297801(_0x49c585)/_0x297801(_0x25c3fb)/_0x297801(_0x49c585-_0x25c3fb);

},'Factorial':function(_0x428957){
var _0x51d4d7=0x1;
if(_0x37e895[_0x428957])return _0x37e895[_0x428957];
for(var _0x1be27b=_0x428957;
0x1<_0x1be27b;
_0x1be27b--)_0x51d4d7*=_0x1be27b;
return _0x37e895[_0x428957]=_0x51d4d7;

},'CatmullRom':function(_0x7a31d6,_0x41f054,_0x320e34,_0xc7e5e5,_0xbb0865){
_0x7a31d6=0.5*(_0x320e34-_0x7a31d6),_0xc7e5e5=0.5*(_0xc7e5e5-_0x41f054);
var _0x24b823=_0xbb0865*_0xbb0865;
return(0x2*_0x41f054-0x2*_0x320e34+_0x7a31d6+_0xc7e5e5)*_0xbb0865*_0x24b823+(-0x3*_0x41f054+0x3*_0x320e34-0x2*_0x7a31d6-_0xc7e5e5)*_0x24b823+_0x7a31d6*_0xbb0865+_0x41f054;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x5802ee=getQueryVariable('webview');
if(_0x5802ee)switch(_0x5802ee){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x5802ee=getQueryVariable('debug'))switch(_0x5802ee){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x6f5e4,_0x5961ef){
this['game']=_0x6f5e4,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x5961ef);

},'loadLevel':function(_0x1d4dad){
for(var _0x473764 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x53c1ba=ig['domHandler']['getElementById']('#'+_0x473764);
ig['domHandler']['hide'](_0x53c1ba);

}return this['currentLevel']=_0x1d4dad,this['game']['loadLevel'](this['levels'][_0x1d4dad]),!0x0;

},'loadLevelWithoutEntities':function(_0x3a22fb){
return this['currentLevel']=_0x3a22fb,this['game']['loadLevelWithoutEntities'](this['levels'][_0x3a22fb]),!0x0;

},'append':function(_0x4e99d1){
return newLevels=[],'object'===typeof _0x4e99d1?(_0x4e99d1['constructor']===[]['constructor']?newLevels=_0x4e99d1:newLevels[0x0]=_0x4e99d1,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x2ff8bd){
var _0x42b996=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x2ff8bd&&(_0x42b996=i);
return 0x0<=_0x42b996?this['loadLevel'](_0x42b996):!0x1;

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

},'isSet':function(_0xfb1067){
return null!==this['get'](_0xfb1067);

},'initUnset':function(_0x10eda9,_0x4bc5f2){
null===this['get'](_0x10eda9)&&this['set'](_0x10eda9,_0x4bc5f2);

},'get':function(_0x2542b6){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x2542b6));

}catch(_0x3f9e82){
return window['localStorage']['getItem'](_0x2542b6);

}
},'getInt':function(_0xbe00fd){
return~~this['get'](_0xbe00fd);

},'getFloat':function(_0x512666){
return parseFloat(this['get'](_0x512666));

},'getBool':function(_0x220375){
return!!this['get'](_0x220375);

},'key':function(_0x45dfae){
return this['isCapable']()?window['localStorage']['key'](_0x45dfae):null;

},'set':function(_0x5dfa72,_0xa68a1c){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x5dfa72,JSON['stringify'](_0xa68a1c));

}catch(_0xdddaf6){
console['log'](_0xdddaf6);

}
},'setHighest':function(_0x4af96e,_0x14bc4e){
_0x14bc4e>this['getFloat'](_0x4af96e)&&this['set'](_0x4af96e,_0x14bc4e);

},'remove':function(_0x4a918f){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x4a918f);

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

}catch(_0x449bca){

}
},'requestFullscreen':function(){
var _0x233b56=document['documentElement'];
_0x233b56['requestFullscreen']?_0x233b56['requestFullscreen']():_0x233b56['webkitRequestFullscreen']?_0x233b56['webkitRequestFullscreen']():_0x233b56['mozRequestFullScreen']?_0x233b56['mozRequestFullScreen']():_0x233b56['msRequestFullscreen']?_0x233b56['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x4f95e4){
var _0x53fa71=ig['Fullscreen']['divs'],_0x3ff4f7;
for(_0x3ff4f7 in _0x53fa71)_0x53fa71=ig['domHandler']['getElementById']('#'+_0x3ff4f7),ig['domHandler']['hide'](_0x53fa71);
return this['parent'](_0x4f95e4);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x3f3598=ig['Fullscreen']['divs'],_0x359e0a;
for(_0x359e0a in _0x3f3598){
var _0x410035=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x18a2ff=ig['domHandler']['getElementById']('#'+_0x359e0a),_0x2384c8=_0x3f3598[_0x359e0a]['entity_pos_x'],_0x303558=_0x3f3598[_0x359e0a]['entity_pos_y'],_0x29b093=_0x3f3598[_0x359e0a]['width'],_0x4c681d=_0x3f3598[_0x359e0a]['height'],_0x568add=ig['domHandler']['getElementById']('#canvas'),_0x3d594c=ig['domHandler']['getOffsets'](_0x568add);
ig['ua']['mobile']?(_0x568add=_0x3d594c['left'],_0x3d594c=_0x3d594c['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x2384c8=Math['floor'](_0x568add+_0x2384c8*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x303558=Math['floor'](_0x3d594c+_0x303558*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x29b093=Math['floor'](_0x29b093*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4c681d=Math['floor'](_0x4c681d*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x2384c8=Math['floor'](_0x2384c8*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x303558=Math['floor'](_0x303558*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x29b093=Math['floor'](_0x29b093*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4c681d=Math['floor'](_0x4c681d*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x568add=_0x3d594c['left'],_0x3d594c=_0x3d594c['top'],_0x2384c8=Math['floor'](_0x568add+_0x2384c8*_0x410035)+'px',_0x303558=Math['floor'](_0x3d594c+_0x303558*_0x410035)+'px',_0x29b093=Math['floor'](_0x29b093*_0x410035)+'px',_0x4c681d=Math['floor'](_0x4c681d*_0x410035)+'px'),ig['domHandler']['css'](_0x18a2ff,{
'float':'left','position':'absolute','left':_0x2384c8,'top':_0x303558,'width':_0x29b093,'height':_0x4c681d,'z-index':0x3
}),_0x3f3598[_0x359e0a]['font-size']&&ig['domHandler']['css'](_0x18a2ff,{
'font-size':_0x3f3598[_0x359e0a]['font-size']*_0x410035+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x31a0c9,_0x711cf2,_0x5b3d43){
this['parent'](_0x31a0c9,_0x711cf2,_0x5b3d43),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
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
var _0x2ac678=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x2ac678?(ig['domHandler']['show'](_0x2ac678),ig['domHandler']['attr'](_0x2ac678,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x5b802e,_0x278cdb){
_0x5b802e=this['pos']['x'],_0x278cdb=this['pos']['y'];
if(this['isReady']&&!(this['prevPos']['x']===_0x5b802e&&this['prevPos']['y']===_0x278cdb)){
ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'];
var _0x4c08d5=ig['domHandler']['getElementById']('#'+this['identifier']);
this['updateCSS'](_0x4c08d5),this['prevPos']['x']=_0x5b802e,this['prevPos']['y']=_0x278cdb;

}
},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x184eba=this['identifier'],_0x2ede50=this['invisImagePath'],_0x97f86d=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x97f86d,'id',_0x184eba),ig['domHandler']['attr'](_0x97f86d,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x45a1ae=ig['domHandler']['create']('a'),_0x277198=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x277198,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x277198,'src',_0x2ede50),ig['domHandler']['addEvent'](_0x97f86d,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x45a1ae,_0x277198),ig['domHandler']['appendChild'](_0x97f86d,_0x45a1ae),ig['domHandler']['appendToBody'](_0x97f86d),ig['Fullscreen']['divs'][_0x184eba]={

},ig['Fullscreen']['divs'][_0x184eba]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x184eba]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x184eba]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x184eba]['entity_pos_y']=this['pos']['y'],this['updateCSS'](_0x97f86d);

},'updateCSS':function(_0x58b21b){
var _0x52c680=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x1f634b=ig['domHandler']['getElementById']('#canvas'),_0x1f634b=ig['domHandler']['getOffsets'](_0x1f634b),_0x4015d7=_0x1f634b['left'],_0xfc96ec=_0x1f634b['top'];
console['log'](_0x1f634b['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x1f634b=Math['floor'](_0x4015d7+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xfc96ec=Math['floor'](_0xfc96ec+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x4015d7=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x52c680=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x1f634b=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xfc96ec=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4015d7=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x52c680=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x1f634b=ig['domHandler']['getElementById']('#canvas'),_0x1f634b=ig['domHandler']['getOffsets'](_0x1f634b),_0x4015d7=_0x1f634b['left'],_0xfc96ec=_0x1f634b['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x1f634b=Math['floor'](_0x4015d7+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xfc96ec=Math['floor'](_0xfc96ec+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4015d7=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x52c680=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x1f634b=Math['floor'](_0x4015d7+this['pos']['x']*_0x52c680)+'px',_0xfc96ec=Math['floor'](_0xfc96ec+this['pos']['y']*_0x52c680)+'px',_0x4015d7=Math['floor'](this['size']['x']*_0x52c680)+'px',_0x52c680=Math['floor'](this['size']['y']*_0x52c680)+'px');
ig['domHandler']['css'](_0x58b21b,{
'float':'left','position':'absolute','left':_0x1f634b,'top':_0xfc96ec,'width':_0x4015d7,'height':_0x52c680,'z-index':0x3
});

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x3f0f67,_0x5f4fb6,_0x4d3d28){
switch(_0x4d3d28){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x3f0f67,_0x5f4fb6);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x3f0f67,_0x5f4fb6);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x3f0f67,_0x5f4fb6);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x3f0f67,_0x5f4fb6);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x3f0f67,_0x5f4fb6);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x3f0f67,_0x5f4fb6);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x3f0f67,_0x5f4fb6);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x3f0f67,_0x5f4fb6);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x3f0f67,_0x5f4fb6);
default:return this['toAnchorDefault'](_0x3f0f67,_0x5f4fb6);

}
},'toAnchorDefault':function(_0x99a61f,_0x2b071e){
return{
'x':_0x99a61f+(this['width']-this['originalWidth'])/0x2,'y':_0x2b071e+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x1a1e80,_0x5bc7eb){
return{
'x':_0x1a1e80+this['halfWidth'],'y':_0x5bc7eb+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x5d8cae,_0x4083c3){
return{
'x':_0x5d8cae,'y':_0x4083c3+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x10219d,_0x4f7685){
return{
'x':_0x10219d+this['halfWidth'],'y':_0x4f7685
};

},'toAnchorRightMiddle':function(_0x2d524b,_0x25134){
return{
'x':_0x2d524b+this['width'],'y':_0x25134+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x10f5e9,_0x3cf309){
return{
'x':_0x10f5e9+this['halfWidth'],'y':_0x3cf309+this['height']
};

},'toAnchorTopLeft':function(_0xa859eb,_0x50f59a){
return{
'x':_0xa859eb,'y':_0x50f59a
};

},'toAnchorBottomLeft':function(_0x161390,_0x2f2c70){
return{
'x':_0x161390,'y':_0x2f2c70+this['height']
};

},'toAnchorTopRight':function(_0x3f15eb,_0x1db671){
return{
'x':_0x3f15eb+this['width'],'y':_0x1db671
};

},'toAnchorBottomRight':function(_0x581aa6,_0x444bff){
return{
'x':_0x581aa6+this['width'],'y':_0x444bff+this['height']
};

},'drawScaledImage':function(_0x23f3bd,_0x1fbc86,_0x560472,_0x34a5e1,_0x5a0724,_0x2d2819,_0xee3b9b){
_0x2d2819||(_0x2d2819=0x0),_0xee3b9b||(_0xee3b9b=0x0);
var _0x3a555c=ig['system']['context'];
_0x3a555c['save'](),_0x3a555c['translate'](_0x1fbc86,_0x560472),(0x1!=_0x34a5e1||0x1!=_0x5a0724)&&_0x3a555c['scale'](_0x34a5e1,_0x5a0724),_0x23f3bd['draw'](-_0x23f3bd['width']*_0x2d2819,-_0x23f3bd['height']*_0xee3b9b),_0x3a555c['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0xccf89=window['innerWidth'],_0x53726b=window['innerHeight'],_0x599388=_0xccf89/_0x53726b,_0x4e3d0f=this['originalResolution']['x']/this['originalResolution']['y'],_0x594cd1=0x0,_0x17a430=0x0;
this['windowSize']=new Vector2(_0xccf89,_0x53726b),_0x599388<_0x4e3d0f?(_0x594cd1=this['originalResolution']['x'],_0x17a430=_0x594cd1/_0x599388,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x17a430/this['originalResolution']['y']):(_0x17a430=this['originalResolution']['y'],_0x594cd1=_0x17a430*_0x599388,ig['responsive']['scaleX']=_0x594cd1/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0xccf89/_0x594cd1,_0x53726b/_0x17a430),this['desktop']['actualResolution']=new Vector2(_0x594cd1,_0x17a430),this['mobile']['actualResolution']=new Vector2(_0x594cd1,_0x17a430),this['desktop']['actualSize']=new Vector2(_0xccf89,_0x53726b),this['mobile']['actualSize']=new Vector2(_0xccf89,_0x53726b),ig['responsive']['width']=_0x594cd1,ig['responsive']['height']=_0x17a430,ig['responsive']['halfWidth']=_0x594cd1/0x2,ig['responsive']['halfHeight']=_0x17a430/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x1ed400=0x0;
_0x1ed400<this['coreDivsToResize']['length'];
_0x1ed400++){
var _0x259fbe=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x1ed400]),_0x8caf32=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x317d4b=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x8caf32&&(_0x8caf32=0x0),0x0>_0x317d4b&&(_0x317d4b=0x0),ig['domHandler']['resizeOffset'](_0x259fbe,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x8caf32,_0x317d4b);

}for(var _0x592cc5 in this['adsToResize'])_0x1ed400=ig['domHandler']['getElementById']('#'+_0x592cc5),_0x259fbe=ig['domHandler']['getElementById']('#'+_0x592cc5+'-Box'),_0x8caf32=(window['innerWidth']-this['adsToResize'][_0x592cc5]['box-width'])/0x2+'px',_0x317d4b=(window['innerHeight']-this['adsToResize'][_0x592cc5]['box-height'])/0x2+'px',_0x1ed400&&ig['domHandler']['css'](_0x1ed400,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x259fbe&&ig['domHandler']['css'](_0x259fbe,{
'left':_0x8caf32,'top':_0x317d4b
});
_0x1ed400=ig['domHandler']['getElementById']('#canvas'),_0x259fbe=ig['domHandler']['getOffsets'](_0x1ed400),_0x1ed400=_0x259fbe['left'],_0x259fbe=_0x259fbe['top'],_0x8caf32=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x592cc5 in this['dynamicClickableEntityDivs'])_0x317d4b=ig['domHandler']['getElementById']('#'+_0x592cc5),ig['domHandler']['css'](_0x317d4b,{
'float':'left','position':'absolute','left':Math['floor'](_0x1ed400+this['dynamicClickableEntityDivs'][_0x592cc5]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x259fbe+this['dynamicClickableEntityDivs'][_0x592cc5]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x592cc5]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x592cc5]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x592cc5]['font-size']&&ig['domHandler']['css'](_0x317d4b,{
'font-size':this['dynamicClickableEntityDivs'][_0x592cc5]['font-size']*_0x8caf32+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0xfc400=window['innerWidth'],_0x1ac2d6=window['innerHeight'],_0x555837=_0xfc400/_0x1ac2d6,_0x2f180e=ig['responsive']['originalWidth'],_0x29ab18=ig['responsive']['originalHeight'],_0x3536e1=_0x2f180e/_0x29ab18,_0x8c767b=Math['max'](_0x2f180e,_0x29ab18);
ig['ua']['mobile']&&(_0x8c767b=0x280),minSize=Math['min'](_0x2f180e,_0x29ab18),_0x555837>_0x3536e1?(_0x1ac2d6>_0x29ab18&&(_0x1ac2d6=_0x29ab18),_0xfc400=Math['floor'](window['innerWidth']/window['innerHeight']*_0x1ac2d6),_0xfc400>_0x8c767b&&(_0xfc400=_0x8c767b),_0x1ac2d6=Math['floor'](window['innerHeight']/window['innerWidth']*_0xfc400)):(_0xfc400>_0x2f180e&&(_0xfc400=_0x2f180e),_0x1ac2d6=Math['floor'](window['innerHeight']/window['innerWidth']*_0xfc400),_0x1ac2d6>_0x8c767b&&(_0x1ac2d6=_0x8c767b),_0xfc400=Math['floor'](window['innerWidth']/window['innerHeight']*_0x1ac2d6)),_0x2f180e=_0x555837=0x1,window['innerWidth']>_0x8c767b&&(_0x555837=window['innerWidth']/_0x8c767b),window['innerHeight']>_0x8c767b&&(_0x2f180e=window['innerHeight']/_0x8c767b),wgl['system']['engine']['setSize'](_0xfc400,_0x1ac2d6),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x555837,_0x2f180e)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x8c767b&&(ig['gameScene']['zoomFactor']=_0x8c767b/minSize),ig['wglW']=_0xfc400,ig['wglH']=_0x1ac2d6,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x933af7,_0x3d5439,_0xa90c4d){
this['parent'](_0x933af7,_0x3d5439,_0xa90c4d),this['anchorType']='none',this['anchoredPositionX']=_0x933af7,this['anchoredPositionY']=_0x3d5439;

},'setAnchoredPosition':function(_0x1b6c04,_0x4f61f5,_0x3f9546){
_0x3f9546||(_0x3f9546='default'),this['anchorType']=_0x3f9546,this['anchoredPositionX']=_0x1b6c04,this['anchoredPositionY']=_0x4f61f5;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x5e6015=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x5e6015['x'],this['pos']['y']=_0x5e6015['y'];

}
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
},'init':function(_0xb2cf2f,_0x2d5e16,_0x5c6f84){
this['parent'](_0xb2cf2f,_0x2d5e16,_0x5c6f84),this['_offset']['x']=this['offset']['x'],this['_offset']['y']=this['offset']['y'],this['_size']['x']=this['size']['x'],this['_size']['y']=this['size']['y'],this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x17c03a=ig['system']['context'];
_0x17c03a['save'](),_0x17c03a['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0x17c03a['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0),_0x17c03a['restore']();

},'setScale':function(_0x5fa97,_0xcddc59){
var _0x10fb28=this['size']['x'],_0x1de36f=this['size']['y'];
this['scale']['x']=_0x5fa97||this['scale']['x'],this['scale']['y']=_0xcddc59||this['scale']['y'],this['_scale']['x']=this['scale']['x']/ ig['system']['scale'],this['_scale']['y']=this['scale']['y']/ ig['system']['scale'],this['offset']['x']=this['_offset']['x']*this['_scale']['x'],this['offset']['y']=this['_offset']['y']*this['_scale']['y'],this['size']['x']=this['_size']['x']*this['_scale']['x'],this['size']['y']=this['_size']['y']*this['_scale']['y'],this['pos']['x']+=(_0x10fb28-this['size']['x'])/0x2,this['pos']['y']+=(_0x1de36f-this['size']['y'])/0x2;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.math.sat')['defines'](function(){
ig['SAT']=ig['Class']['extend']({
'init':function(){

},'mtvForShapeIntersect':function(_0x1e1076,_0x5dc969){
var _0x579a43=0x2710,_0x93f39a=null,_0x3bf8fb=[],_0x3b9d80=[];
if(_0x1e1076['isCircle']()&&_0x5dc969['isCircle']())_0x3bf8fb['push'](_0x1e1076['center']['subtract'](_0x5dc969['center'])['normalized']());
else{
if(_0x5dc969['isCircle']()||_0x1e1076['isCircle']()){
if(_0x1e1076['isCircle']()){
var _0x2b9812=_0x5dc969;
_0x5dc969=_0x1e1076,_0x1e1076=_0x2b9812;

}for(var _0x42e48f=_0x1e1076['pointList'][0x0],_0x177425=_0x5dc969['center']['manhattanDistance'](_0x42e48f),_0x2b9812=0x1;
_0x2b9812<_0x1e1076['pointList']['length'];
_0x2b9812++){
var _0x3af528=_0x1e1076['pointList'][_0x2b9812],_0x545a46=_0x5dc969['center']['manhattanDistance'](_0x3af528);
_0x545a46<_0x177425&&(_0x177425=_0x545a46,_0x42e48f=_0x3af528);

}_0x3b9d80['push'](_0x5dc969['center']['subtract'](_0x42e48f)['normalized']());

}else _0x3bf8fb=_0x1e1076['getNormalizedAxes'](),_0x3b9d80=_0x5dc969['getNormalizedAxes']();

}for(_0x2b9812=0x0;
_0x2b9812<_0x3bf8fb['length'];
_0x2b9812++){
var _0x42e48f=_0x3bf8fb[_0x2b9812],_0x545a46=_0x1e1076['project'](_0x42e48f),_0x4dcc4c=_0x5dc969['project'](_0x42e48f);
if(_0x545a46['overlap'](_0x4dcc4c)){
_0x177425=_0x545a46['getOverlap'](_0x4dcc4c);
if(_0x545a46['contains'](_0x4dcc4c)||_0x4dcc4c['contains'](_0x545a46))_0x3af528=Math['abs'](_0x545a46['min']-_0x4dcc4c['min']),_0x545a46=Math['abs'](_0x545a46['max']-_0x4dcc4c['max']),_0x177425=_0x3af528<_0x545a46?_0x177425+_0x3af528:_0x177425+_0x545a46;
_0x177425<_0x579a43&&(_0x579a43=_0x177425,_0x93f39a=_0x42e48f);

}else return null;

}for(_0x2b9812=0x0;
_0x2b9812<_0x3b9d80['length'];
_0x2b9812++)if(_0x42e48f=_0x3b9d80[_0x2b9812],_0x545a46=_0x1e1076['project'](_0x42e48f),_0x4dcc4c=_0x5dc969['project'](_0x42e48f),_0x545a46['overlap'](_0x4dcc4c)){
_0x177425=_0x545a46['getOverlap'](_0x4dcc4c);
if(_0x545a46['contains'](_0x4dcc4c)||_0x4dcc4c['contains'](_0x545a46))_0x3af528=Math['abs'](_0x545a46['min']-_0x4dcc4c['min']),_0x545a46=Math['abs'](_0x545a46['max']-_0x4dcc4c['max']),_0x177425=_0x3af528<_0x545a46?_0x177425+_0x3af528:_0x177425+_0x545a46;
_0x177425<_0x579a43&&(_0x579a43=_0x177425,_0x93f39a=_0x42e48f);

}else return null;
return new ig['SAT']['MTV'](_0x93f39a,_0x579a43);

},'simpleShapeIntersect':function(_0x92902a,_0x65401f){
var _0x3db208=[],_0xdcec61=[];
if(_0x92902a['isCircle']()&&_0x65401f['isCircle']())_0x3db208['push'](_0x92902a['center']['subtract'](_0x65401f['center'])['normalized']());
else{
if(_0x65401f['isCircle']()||_0x92902a['isCircle']()){
_0x92902a['isCircle']()&&(_0x3db208=_0x65401f,_0x65401f=_0x92902a,_0x92902a=_0x3db208);
for(var _0x44971f=_0x92902a['pointList'][0x0],_0xcadb8=_0x65401f['center']['manhattanDistance'](_0x44971f),_0x3db208=_0x92902a['getNormalizedAxes'](),_0x358e6a=0x1;
_0x358e6a<_0x92902a['pointList']['length'];
_0x358e6a++){
var _0x45bcd0=_0x92902a['pointList'][_0x358e6a],_0x5de027=_0x65401f['center']['manhattanDistance'](_0x45bcd0);
_0x5de027<_0xcadb8&&(_0xcadb8=_0x5de027,_0x44971f=_0x45bcd0);

}_0xdcec61['push'](_0x65401f['center']['subtract'](_0x44971f)['normalized']());

}else _0x3db208=_0x92902a['getNormalizedAxes'](),_0xdcec61=_0x65401f['getNormalizedAxes']();

}for(_0x358e6a=0x0;
_0x358e6a<_0x3db208['length'];
_0x358e6a++)if(_0xcadb8=_0x3db208[_0x358e6a],_0x44971f=_0x92902a['project'](_0xcadb8),_0xcadb8=_0x65401f['project'](_0xcadb8),!_0x44971f['overlap'](_0xcadb8))return!0x1;
for(_0x358e6a=0x0;
_0x358e6a<_0xdcec61['length'];
_0x358e6a++)if(_0xcadb8=_0xdcec61[_0x358e6a],_0x44971f=_0x92902a['project'](_0xcadb8),_0xcadb8=_0x65401f['project'](_0xcadb8),!_0xcadb8['overlap'](_0x44971f))return!0x1;
return!0x0;

}
}),ig['SAT']['Vector2D']=ig['Class']['extend']({
'x':0x0,'y':0x0,'init':function(_0x35f7fa,_0x4bbdd4){
this['x']=_0x35f7fa,this['y']=_0x4bbdd4;

},'subtract':function(_0x359b86){
return new ig['SAT']['Vector2D'](this['x']-_0x359b86['x'],this['y']-_0x359b86['y']);

},'getNormal':function(){
return new ig['SAT']['Vector2D'](-this['y'],this['x']);

},'getNormalizedNormal':function(){
return new ig['SAT']['Vector2D'](-this['y'],this['x'])['normalized']();

},'normalized':function(){
var _0x3d3fc8=Math['sqrt'](this['x']*this['x']+this['y']*this['y']);
return 0x0==_0x3d3fc8?new ig['SAT']['Vector2D'](0x0,0x0):new ig['SAT']['Vector2D'](this['x']/_0x3d3fc8,this['y']/_0x3d3fc8);

},'distance':function(_0x2a6b6d){
var _0x55dd03=_0x2a6b6d['x']-this['x'];
return _0x2a6b6d=_0x2a6b6d['y']-this['y'],Math['sqrt'](_0x55dd03*_0x55dd03+_0x2a6b6d*_0x2a6b6d);

},'manhattanDistance':function(_0x469eda){
var _0x1f572b=_0x469eda['x']-this['x'];
return _0x469eda=_0x469eda['y']-this['y'],_0x1f572b*_0x1f572b+_0x469eda*_0x469eda;

},'dotProduct':function(_0x22ec41){
return this['x']*_0x22ec41['x']+this['y']*_0x22ec41['y'];

},'crossProduct':function(_0x5d3187){
return this['x']*_0x5d3187['y']-this['y']*_0x5d3187['x'];

},'getAngle':function(_0x5ac3ee){
return Math['atan2'](this['crossProduct'](_0x5ac3ee),this['dotProduct'](_0x5ac3ee));

}
}),ig['SAT']['Shape']=ig['Class']['extend']({
'pointList':[],'center':null,'init':function(_0x33cdbd){
this['pointList']=[];
for(var _0x5c52d0=0x0;
_0x5c52d0<_0x33cdbd['length'];
_0x5c52d0++){
var _0x579b7a=_0x33cdbd[_0x5c52d0];
this['pointList']['push'](new ig['SAT']['Vector2D'](_0x579b7a['x'],_0x579b7a['y']));

}
},'isCircle':function(){
return!0x1;

},'getAxes':function(){
var _0x4b5279=[];
if(0x1>=this['pointList']['length'])return _0x4b5279;
if(0x2==this['pointList']['length']){
var _0x277a00=this['pointList'][0x0],_0x373a21=this['pointList'][0x1],_0x277a00=_0x277a00['subtract'](_0x373a21),_0x277a00=_0x277a00['getNormal']();
return(0x0!=_0x277a00['x']||0x0!=_0x277a00['y'])&&_0x4b5279['push'](_0x277a00),_0x4b5279;

}for(var _0x553cea=0x0;
_0x553cea<this['pointList']['length'];
_0x553cea++)_0x277a00=this['pointList'][_0x553cea],_0x373a21=this['pointList'][_0x553cea+0x1==this['pointList']['length']?0x0:_0x553cea+0x1],_0x277a00=_0x277a00['subtract'](_0x373a21),_0x277a00=_0x277a00['getNormal'](),(0x0!=_0x277a00['x']||0x0!=_0x277a00['y'])&&_0x4b5279['push'](_0x277a00);
return _0x4b5279;

},'getNormalizedAxes':function(){
for(var _0x1e30c0=[],_0x3757b5=0x0;
_0x3757b5<this['pointList']['length'];
_0x3757b5++){
var _0x4044ce=this['pointList'][_0x3757b5]['subtract'](this['pointList'][_0x3757b5+0x1==this['pointList']['length']?0x0:_0x3757b5+0x1])['getNormalizedNormal']();
(0x0!=_0x4044ce['x']||0x0!=_0x4044ce['y'])&&_0x1e30c0['push'](_0x4044ce);

}return _0x1e30c0;

},'project':function(_0x8a0351){
return new ig['SAT']['Projection'](this['pointList'],_0x8a0351);

}
}),ig['SAT']['Circle']=ig['SAT']['Shape']['extend']({
'center':null,'radius':0x0,'init':function(_0x2b3510,_0x1ea16f){
this['center']=new ig['SAT']['Vector2D'](_0x2b3510['x'],_0x2b3510['y']),this['radius']=_0x1ea16f;

},'isCircle':function(){
return!0x0;

},'getAxes':function(){
return[];

},'getNormalizedAxes':function(){
return[];

},'project':function(_0x3cc884){
var _0x278e95=new ig['SAT']['Projection']([],_0x3cc884);
return _0x3cc884=this['center']['dotProduct'](_0x3cc884),_0x278e95['min']=_0x3cc884-this['radius'],_0x278e95['max']=_0x3cc884+this['radius'],_0x278e95;

}
}),ig['SAT']['Projection']=ig['Class']['extend']({
'min':null,'max':null,'init':function(_0x253a20,_0x1ac9f4){
if(!_0x253a20||0x0>=_0x253a20['length'])return this;
this['min']=_0x253a20[0x0]['dotProduct'](_0x1ac9f4),this['max']=_0x253a20[0x0]['dotProduct'](_0x1ac9f4);
for(var _0x268834=0x1;
_0x268834<_0x253a20['length'];
_0x268834++){
var _0x4b1b7=_0x253a20[_0x268834]['dotProduct'](_0x1ac9f4);
this['min']>_0x4b1b7&&(this['min']=_0x4b1b7),_0x4b1b7>this['max']&&(this['max']=_0x4b1b7);

}
},'overlap':function(_0x523760){
return!(this['max']<_0x523760['min']||_0x523760['max']<this['min']);

},'getOverlap':function(_0x2e4e51){
var _0x5eb626=this['max']-_0x2e4e51['min'];
return _0x2e4e51=_0x2e4e51['max']-this['min'],_0x2e4e51<_0x5eb626&&(_0x5eb626=_0x2e4e51),_0x5eb626;

},'contains':function(_0x4c83ba){
var _0x294b20=this['max']-this['min'];
if(_0x4c83ba['max']-_0x4c83ba['min']<_0x294b20){
var _0x27650f=this['max']-_0x4c83ba['min'];
0x0>=_0x27650f&&(_0x27650f=_0x4c83ba['max']-this['min']);
if(_0x27650f>=_0x294b20)return!0x0;

}return!0x1;

}
}),ig['SAT']['MTV']=ig['Class']['extend']({
'axis':null,'overlapAmount':0x0,'init':function(_0x512bbf,_0x1accb8){
this['axis']=_0x512bbf,this['overlapAmount']=_0x1accb8;

}
});

}),ig['baked']=!0x0,ig['module']('game.logics.defined')['requires']('impact.system')['defines'](function(){
ig['definedFunction']={
'canvasID':null,'displayDraw':!0x0,'framerateNow':0x0,'init':function(){

},'update':function(){

},'fpsAdapter':function(){
return 0.001;

},'randomInt':function(_0x40db15,_0x440027){
return _0x40db15+Math['floor'](Math['random']()*(_0x440027-_0x40db15+0x1));

},'rotation':function(_0x519516){
return Math['PI']*(_0x519516/0xb4);

},'rotateCoords':function(_0x1549a0,_0x117128,_0x47299d,_0x3b2c3,_0x20cdc8){
var _0x2cb2e4=Math['PI']/0xb4*_0x20cdc8;
return _0x20cdc8=Math['cos'](_0x2cb2e4),_0x2cb2e4=Math['sin'](_0x2cb2e4),{
'x':_0x20cdc8*(_0x47299d-_0x1549a0)+_0x2cb2e4*(_0x3b2c3-_0x117128)+_0x1549a0,'y':_0x20cdc8*(_0x3b2c3-_0x117128)-_0x2cb2e4*(_0x47299d-_0x1549a0)+_0x117128
};

},'canvasInit':function(){
this['canvasID']=document['getElementById']('canvas')['getContext']('2d');

},'drawCircle':function(_0x2faf76,_0xede21f,_0x40cb8b,_0x4e7f5d,_0x4e8310,_0x5da3ce,_0x5f3751){
if(!0x1==this['displayDraw'])return null;
this['canvasInit'](),void 0x0==_0x5da3ce&&(_0x5da3ce=0x1),void 0x0==_0x5f3751&&(_0x5f3751=!0x1),this['canvasID']['beginPath'](),this['canvasID']['arc'](_0x2faf76,_0xede21f,_0x40cb8b,0x0,0x2*Math['PI'],!0x1),this['canvasID']['globalAlpha']=_0x5da3ce,this['canvasID']['lineWidth']=_0x4e7f5d,!0x0==_0x5f3751?(this['canvasID']['fillStyle']=_0x4e8310,this['canvasID']['fill']()):(this['canvasID']['strokeStyle']=_0x4e8310,this['canvasID']['stroke']()),this['canvasID']['globalAlpha']=0x1;

},'drawRect':function(_0x5dbde4,_0x54f562,_0x407bd0,_0x4ae433,_0x2a84d1,_0x3ccc92,_0x5e755,_0x488287){
if(!0x1==this['displayDraw'])return null;
this['canvasInit'](),void 0x0==_0x5e755&&(_0x5e755=0x1),void 0x0==_0x488287&&(_0x488287=!0x1),this['canvasID']['beginPath'](),this['canvasID']['rect'](_0x5dbde4,_0x54f562,_0x407bd0,_0x4ae433),this['canvasID']['globalAlpha']=_0x5e755,this['canvasID']['lineWidth']=_0x2a84d1,!0x0==_0x488287?(this['canvasID']['fillStyle']=_0x3ccc92,this['canvasID']['fill']()):(this['canvasID']['strokeStyle']=_0x3ccc92,this['canvasID']['stroke']()),this['canvasID']['globalAlpha']=0x1;

},'drawLine':function(_0x57c822,_0x5b9355,_0x54a6cc,_0x44750d,_0x4eef21,_0x163189,_0x564ce5){
if(!0x1==this['displayDraw'])return null;
this['canvasInit'](),void 0x0==_0x564ce5&&(_0x564ce5=0x1),this['canvasID']['beginPath'](),this['canvasID']['moveTo'](_0x57c822,_0x5b9355),this['canvasID']['lineTo'](_0x54a6cc,_0x44750d),this['canvasID']['lineWidth']=_0x4eef21,this['canvasID']['globalAlpha']=_0x564ce5,this['canvasID']['strokeStyle']=_0x163189,this['canvasID']['stroke'](),this['canvasID']['globalAlpha']=0x1;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x28ae9a,_0xe8b92c,_0x373542){
this['parent'](_0x28ae9a,_0xe8b92c,_0x373542),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x28ae9a=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0xe8b92c=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x28ae9a['chain'](_0xe8b92c),_0x28ae9a['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x49f464){
for(k in dynamicClickableEntityDivs)if(k==_0x49f464)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x5cafd4,_0x6772eb,_0x5a4ab1){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x5cafd4)?(ig['game']['showOverlay']([_0x5cafd4]),$('#'+_0x5cafd4)['find']('[href]')['attr']('href',_0x6772eb)):this['createClickableOutboundLayer'](_0x5cafd4,_0x6772eb,'media/graphics/misc/invisible.png',_0x5a4ab1));

},'createClickableOutboundLayer':function(_0x54db64,_0xd8df1c,_0x380b10,_0x1c0f57){
var _0x170a15=ig['$new']('div');
_0x170a15['id']=_0x54db64,document['body']['appendChild'](_0x170a15),_0x170a15=$('#'+_0x170a15['id']),_0x170a15['css']('float','left'),_0x170a15['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x2c2cd2=window['innerHeight']/mobileHeight,_0x415bc1=window['innerWidth']/mobileWidth;
_0x170a15['css']('left',this['pos']['x']*_0x415bc1),_0x170a15['css']('top',this['pos']['y']*_0x2c2cd2),_0x170a15['css']('width',this['size']['x']*_0x415bc1),_0x170a15['css']('height',this['size']['y']*_0x2c2cd2);

}else _0x2c2cd2=w/0x2-destW/0x2,_0x415bc1=h/0x2-destH/0x2,console['log'](_0x2c2cd2,_0x415bc1),_0x170a15['css']('left',_0x2c2cd2+this['pos']['x']*multiplier),_0x170a15['css']('top',_0x415bc1+this['pos']['y']*multiplier),_0x170a15['css']('width',this['size']['x']*multiplier),_0x170a15['css']('height',this['size']['y']*multiplier);
_0x1c0f57?_0x170a15['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0xd8df1c+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x380b10+'\x27></a>'):_0x170a15['html']('<a\x20href=\x27'+_0xd8df1c+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x380b10+'\x27></a>'),dynamicClickableEntityDivs[_0x54db64]={

},dynamicClickableEntityDivs[_0x54db64]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x54db64]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x54db64]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x54db64]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.primary')['requires']('impact.entity')['defines'](function(){
EntityPrimary=ig['Entity']['extend']({
'name':'primary','vertices':[],'sat':[],'drawShape':!0x0,'soundCheck':function(_0x4932f1){
return ig['soundHandler']['sfxPlayer']['soundList'][_0x4932f1]['_sounds'][0x0]['_ended'];

},'bitwiseRound':function(_0x2b5fbc){
return 0.5+_0x2b5fbc<<0x0;

},'randomInteger':function(_0x179c94,_0x1b0e99){
return Math['floor'](Math['random']()*(_0x1b0e99-_0x179c94+0x1))+_0x179c94;

},'randomFloat':function(_0x552ec4,_0x3391a6){
return Math['random']()*(_0x3391a6-_0x552ec4+0x1)+_0x552ec4;

},'shuffleArray2':function(_0x278cdd){
for(var _0x157b88=_0x278cdd['length'],_0x7f30d7,_0x670dcb;
0x0!==_0x157b88;
)_0x670dcb=Math['floor'](Math['random']()*_0x157b88),_0x157b88-=0x1,_0x7f30d7=_0x278cdd[_0x157b88],_0x278cdd[_0x157b88]=_0x278cdd[_0x670dcb],_0x278cdd[_0x670dcb]=_0x7f30d7;
return _0x278cdd;

},'shuffleArray':function(_0xda4b42){
for(var _0x5e192f=_0xda4b42['length'],_0x5c4691,_0x3419b4;
0x0<_0x5e192f;
)_0x3419b4=Math['floor'](Math['random']()*_0x5e192f),_0x5e192f--,_0x5c4691=_0xda4b42[_0x5e192f],_0xda4b42[_0x5e192f]=_0xda4b42[_0x3419b4],_0xda4b42[_0x3419b4]=_0x5c4691;
return _0xda4b42;

},'fnGetAngleRad':function(_0x2faf1b,_0x3fd607){
return Math['atan2'](_0x2faf1b,_0x3fd607);

},'fnGetDistance':function(_0x53a8ff,_0xc5f1ee){
var _0x51da4d=_0x53a8ff['x']-_0xc5f1ee['x'],_0x13767f=_0x53a8ff['y']-_0xc5f1ee['y'];
return Math['sqrt'](_0x51da4d*_0x51da4d+_0x13767f*_0x13767f);

},'fnGetQuadrantContext':function(){
var _0x9edbf3=0.5*Math['PI'];
return{
'right':0x0,'bottom':_0x9edbf3,'left':0x2*_0x9edbf3,'top':-0x1*_0x9edbf3
};

},'fnGetQuadrantAnimation':function(){
var _0xa2a90b=0.5*Math['PI'];
return{
'right':_0xa2a90b,'bottom':0x2*_0xa2a90b,'left':0x3*_0xa2a90b,'top':0x0
};

},'fnCtxDot':function(_0x5c03eb,_0x581234,_0x4c675d,_0x26d1be,_0x107e2b){
_0x107e2b=_0x107e2b||0x2,_0x5c03eb['fillStyle']=_0x26d1be||'black',_0x5c03eb['fillRect'](_0x581234-_0x107e2b/0x2,_0x4c675d-_0x107e2b/0x2,_0x107e2b,_0x107e2b),_0x5c03eb['restore']();

},'fnDrawText':function(_0x4cb168,_0x154a47,_0x2993bf,_0x426722,_0x4d8a1a,_0x6bab04,_0x579830,_0x31aeb0,_0x3f01e0){
ig['system']['context']['save'](),ig['system']['context']['font']=_0x4d8a1a,ig['system']['context']['textAlign']=_0x6bab04||'center',ig['system']['context']['fillStyle']=_0x426722,ig['system']['context']['globalAlpha']=_0x3f01e0||0x1,ig['system']['context']['fillText'](_0x4cb168,_0x154a47,_0x2993bf),ig['system']['context']['restore']();

},'fnDrawTextWithShadow':function(_0x2a6373,_0xce5e5b,_0x51cb2e,_0xa5612e,_0x3199d7,_0x464fe9,_0x62ab90,_0x2129c3,_0x511fdd,_0xfc7c7c){
ig['system']['context']['save'](),ig['system']['context']['font']=_0x3199d7,ig['system']['context']['textAlign']=_0x464fe9||'center',ig['system']['context']['fillStyle']=_0xa5612e,ig['system']['context']['globalAlpha']=_0x511fdd||0x1,_0xfc7c7c&&(ig['system']['context']['shadowBlur']=0xa,ig['system']['context']['shadowColor']='black'),ig['system']['context']['fillText'](_0x2a6373,_0xce5e5b,_0x51cb2e),ig['system']['context']['restore']();

},'fnDrawGradientText':function(_0x5cc2e5,_0x469708,_0x4dbd0e,_0x570760,_0x323b74,_0x124582,_0x4607dd,_0x298c7e,_0x3c2f2e,_0x205453,_0xd4fc94,_0x357bb9,_0x1f29fd,_0x3ce5d9){
ig['system']['context']['save'](),_0x323b74=ig['system']['context']['createLinearGradient'](_0x323b74,_0x124582,_0x4607dd,_0x298c7e),_0x323b74['addColorStop'](_0x3c2f2e,_0x357bb9),_0x323b74['addColorStop'](_0x205453,_0x1f29fd),_0x323b74['addColorStop'](_0xd4fc94,_0x3ce5d9),ig['system']['context']['textAlign']='center',ig['system']['context']['font']=_0x5cc2e5,ig['system']['context']['fillStyle']=_0x323b74,ig['system']['context']['fillText'](_0x469708,_0x4dbd0e,_0x570760),ig['system']['context']['restore']();

},'fnDrawStrokeText':function(_0x499aff,_0x480d71,_0x2d0088,_0x3699b0,_0x7a9b21,_0x179d67,_0x77c123,_0x2f143a){
ig['system']['context']['save'](),ig['system']['context']['font']=_0x179d67,ig['system']['context']['lineWidth']=_0x7a9b21,ig['system']['context']['strokeStyle']=_0x3699b0,ig['system']['context']['textAlign']=_0x77c123||'center',ig['system']['context']['globalAlpha']=_0x2f143a||0x1,ig['system']['context']['strokeText'](_0x499aff,_0x480d71,_0x2d0088),ig['system']['context']['restore']();

},'fnDrawRectangle':function(_0x4cb401,_0x398390,_0x42b5f7,_0x1b4d99,_0x1004e9,_0x427a4d){
ig['system']['context']['save'](),ig['system']['context']['fillStyle']=_0x4cb401,ig['system']['context']['globalAlpha']=_0x427a4d,ig['system']['context']['fillRect'](_0x1b4d99,_0x1004e9,_0x398390,_0x42b5f7),ig['system']['context']['restore']();

},'roundRectTwo':function(_0x4be9b8,_0x2dad0e,_0x13fef1,_0x5cbafc,_0x2bed2c,_0x386c65,_0x2abc98,_0x604a7f,_0x3b0ba2,_0x1f7873,_0x1d1cf2){
'undefined'===typeof _0x604a7f&&(_0x604a7f=!0x0),'undefined'===typeof _0x386c65&&(_0x386c65=0x5);
if('number'===typeof _0x386c65)_0x386c65={
'tl':_0x386c65,'tr':_0x386c65,'br':_0x386c65,'bl':_0x386c65
};
else{
var _0x54d423={
'tl':0x0,'tr':0x0,'br':0x0,'bl':0x0
},_0x2a87e2;
for(_0x2a87e2 in _0x54d423)_0x386c65[_0x2a87e2]=_0x386c65[_0x2a87e2]||_0x54d423[_0x2a87e2];

}_0x4be9b8['save'](),_0x4be9b8['globalAlpha']=_0x1d1cf2||0x1,_0x4be9b8['lineWidth']=0x5,_0x4be9b8['fillStyle']=_0x3b0ba2||'black',_0x4be9b8['strokeStyle']=_0x1f7873||'white',_0x4be9b8['beginPath'](),_0x4be9b8['moveTo'](_0x2dad0e+_0x386c65['tl'],_0x13fef1),_0x4be9b8['lineTo'](_0x2dad0e+_0x5cbafc-_0x386c65['tr'],_0x13fef1),_0x4be9b8['quadraticCurveTo'](_0x2dad0e+_0x5cbafc,_0x13fef1,_0x2dad0e+_0x5cbafc,_0x13fef1+_0x386c65['tr']),_0x4be9b8['lineTo'](_0x2dad0e+_0x5cbafc,_0x13fef1+_0x2bed2c-_0x386c65['br']),_0x4be9b8['quadraticCurveTo'](_0x2dad0e+_0x5cbafc,_0x13fef1+_0x2bed2c,_0x2dad0e+_0x5cbafc-_0x386c65['br'],_0x13fef1+_0x2bed2c),_0x4be9b8['lineTo'](_0x2dad0e+_0x386c65['bl'],_0x13fef1+_0x2bed2c),_0x4be9b8['quadraticCurveTo'](_0x2dad0e,_0x13fef1+_0x2bed2c,_0x2dad0e,_0x13fef1+_0x2bed2c-_0x386c65['bl']),_0x4be9b8['lineTo'](_0x2dad0e,_0x13fef1+_0x386c65['tl']),_0x4be9b8['quadraticCurveTo'](_0x2dad0e,_0x13fef1,_0x2dad0e+_0x386c65['tl'],_0x13fef1),_0x4be9b8['closePath'](),_0x2abc98&&_0x4be9b8['fill'](),_0x604a7f&&_0x4be9b8['stroke'](),_0x4be9b8['restore']();

},'totalDaysinMonth':function(){
new Date()['getMonth']();

},'daysInMonth':function(_0x2cb98b,_0x28ce4d){
return new Date(_0x28ce4d,_0x2cb98b,0x0)['getDate']();

},'weekAndDay':function(){
for(var _0x54b255=new Date(),_0x2ab1f9=0x0,_0xacaa71=_0x54b255['getTime'](),_0x292396=_0x54b255=_0x54b255['getMonth']();
_0x292396==_0x54b255;
)_0x2ab1f9++,_0x292396=new Date(_0xacaa71-0x240c8400*_0x2ab1f9)['getMonth']();
return _0x2ab1f9;

},'getMonthString':function(){
return this['month']=new Date()['getMonth'](),0x0==this['month']?this['month']='January':0x1==this['month']?this['month']='February':0x2==this['month']?this['month']='March':0x3==this['month']?this['month']='April':0x4==this['month']?this['month']='May':0x5==this['month']?this['month']='June':0x6==this['month']?this['month']='July':0x7==this['month']?this['month']='August':0x8==this['month']?this['month']='September':0x9==this['month']?this['month']='October':0xa==this['month']?this['month']='November':0xb==this['month']&&(this['month']='December'),this['month'];

},'getFullToday':function(){
this['objToday']=new Date(),weekday='Sunday\x20Monday\x20Tuesday\x20Wednesday\x20Thursday\x20Friday\x20Saturday'['split']('\x20'),dayOfWeek=weekday[this['objToday']['getDay']()],domEnder=(function(){
var _0x31cc53=this['objToday'];
if(/1/['test'](parseInt((_0x31cc53+'')['charAt'](0x0))))return'th';
return _0x31cc53=parseInt((_0x31cc53+'')['charAt'](0x1)),0x1==_0x31cc53?'st':0x2==_0x31cc53?'nd':0x3==_0x31cc53?'rd':'th';

}()),dayOfMonth=this['today']+(0xa>this['objToday']['getDate']())?'0'+this['objToday']['getDate']()+domEnder:this['objToday']['getDate']()+domEnder,months='January\x20February\x20March\x20April\x20May\x20June\x20July\x20August\x20September\x20October\x20November\x20December'['split']('\x20'),curMonth=months[this['objToday']['getMonth']()],curYear=this['objToday']['getFullYear'](),curHour=0xc<this['objToday']['getHours']()?this['objToday']['getHours']()-0xc:0xa>this['objToday']['getHours']()?'0'+this['objToday']['getHours']():this['objToday']['getHours'](),curMinute=0xa>this['objToday']['getMinutes']()?'0'+this['objToday']['getMinutes']():this['objToday']['getMinutes'](),curSeconds=0xa>this['objToday']['getSeconds']()?'0'+this['objToday']['getSeconds']():this['objToday']['getSeconds'](),curMeridiem=0xc<this['objToday']['getHours']()?'PM':'AM',this['today']=curHour+':'+curMinute+'.'+curSeconds+curMeridiem+'\x20'+dayOfWeek+'\x20'+dayOfMonth+'\x20of\x20'+curMonth+',\x20'+curYear;

},'checkHighScoreWeek':function(){
this['high']=Math['max'](ig['game']['firstweek'][0x0],ig['game']['firstweek'][0x1],ig['game']['firstweek'][0x2],ig['game']['firstweek'][0x3],ig['game']['firstweek'][0x4],ig['game']['firstweek'][0x5],ig['game']['firstweek'][0x6]),ig['game']['allweek'][0x0]=this['high'],ig['game']['storage']['set']('plane-allweek',ig['game']['allweek']),this['high']=Math['max'](ig['game']['secondweek'][0x0],ig['game']['secondweek'][0x1],ig['game']['secondweek'][0x2],ig['game']['secondweek'][0x3],ig['game']['secondweek'][0x4],ig['game']['secondweek'][0x5],ig['game']['secondweek'][0x6]),ig['game']['allweek'][0x1]=this['high'],ig['game']['storage']['set']('plane-allweek',ig['game']['allweek']),this['high']=Math['max'](ig['game']['thirdweek'][0x0],ig['game']['thirdweek'][0x1],ig['game']['thirdweek'][0x2],ig['game']['thirdweek'][0x3],ig['game']['thirdweek'][0x4],ig['game']['thirdweek'][0x5],ig['game']['thirdweek'][0x6]),ig['game']['allweek'][0x2]=this['high'],ig['game']['storage']['set']('plane-allweek',ig['game']['allweek']),this['high']=Math['max'](ig['game']['fourthweek'][0x0],ig['game']['fourthweek'][0x1],ig['game']['fourthweek'][0x2],ig['game']['fourthweek'][0x3],ig['game']['fourthweek'][0x4],ig['game']['fourthweek'][0x5],ig['game']['fourthweek'][0x6]),ig['game']['allweek'][0x3]=this['high'],ig['game']['storage']['set']('plane-allweek',ig['game']['allweek']),this['high']=Math['max'](ig['game']['fifthweek'][0x0],ig['game']['fifthweek'][0x1],ig['game']['fifthweek'][0x2],ig['game']['fifthweek'][0x3],ig['game']['fifthweek'][0x4],ig['game']['fifthweek'][0x5],ig['game']['fifthweek'][0x6]),ig['game']['allweek'][0x4]=this['high'],ig['game']['storage']['set']('plane-allweek',ig['game']['allweek']);

},'dateSet':function(_0x3c0429,_0x3189b3){
this['date']=new Date()['getDate'](),this['month']=new Date()['getMonth'](),this['week']&&(ig['game']['dateweek1'][_0x3189b3]=this['date'],ig['game']['storage']['set']('plane-dateweek1',ig['game']['dateweek1'])),this['week']&&(ig['game']['dateweek2'][_0x3189b3]=this['date'],ig['game']['storage']['set']('plane-dateweek2',ig['game']['dateweek2'])),this['week']&&(ig['game']['dateweek3'][_0x3189b3]=this['date'],ig['game']['storage']['set']('plane-dateweek3',ig['game']['dateweek3'])),this['week']&&(ig['game']['dateweek4'][_0x3189b3]=this['date'],ig['game']['storage']['set']('plane-dateweek4',ig['game']['dateweek4'])),this['week']&&(ig['game']['dateweek5'][_0x3189b3]=this['date'],ig['game']['storage']['set']('plane-dateweek5',ig['game']['dateweek5']));

},'wrapText':function(_0x309cf1,_0x40f923,_0x53c74e,_0x27ef49,_0x32eadc,_0xca98cb){
_0x40f923=_0x40f923['split']('\x0a');
for(var _0xedae0b='',_0x257d16=0x0;
_0x257d16<_0x40f923['length'];
_0x257d16++)_0xedae0b=_0xedae0b+_0x40f923[_0x257d16]+'\x20breakLine\x20';
_0x40f923=_0xedae0b['split']('\x20'),_0xedae0b='';
for(_0x257d16=0x0;
_0x257d16<_0x40f923['length'];
_0x257d16++)if('breakLine'!=_0x40f923[_0x257d16]){
var _0x576b51=_0xedae0b+_0x40f923[_0x257d16]+'\x20';
_0x309cf1['measureText'](_0x576b51)['width']>_0x32eadc&&0x0<_0x257d16?(_0x309cf1['fillText'](_0xedae0b,_0x53c74e,_0x27ef49),_0xedae0b=_0x40f923[_0x257d16]+'\x20',_0x27ef49+=_0xca98cb):_0xedae0b=_0x576b51;

}else _0x309cf1['fillText'](_0xedae0b,_0x53c74e,_0x27ef49),_0xedae0b='',_0x27ef49+=_0xca98cb;
_0x309cf1['fillText'](_0xedae0b,_0x53c74e,_0x27ef49);

},'setSAT':function(_0x516032){
this['sat']=[],this['vertices']=[_0x516032];
for(_0x516032=0x0;
_0x516032<this['vertices']['length'];
_0x516032++)for(var _0x1d648c=0x0;
_0x1d648c<this['vertices'][_0x516032]['length'];
_0x1d648c++)this['vertices'][_0x516032][_0x1d648c]['x']+=this['pos']['x']+0.5*this['size']['x'],this['vertices'][_0x516032][_0x1d648c]['y']+=this['pos']['y']+0.5*this['size']['y'];
for(_0x516032=0x0;
_0x516032<this['vertices']['length'];
_0x516032++)this['sat']['push'](new ig['SAT']['Shape'](this['vertices'][_0x516032]));

},'showSAT':function(){
if(!0x0==ig['Entity']['_debugShowBoxes']){
var _0x41da7f=ig['system']['context'];
_0x41da7f['lineWidth']=0x2,_0x41da7f['strokeStyle']='rgb(0,255,188)';
for(var _0x5e7e95=0x0;
_0x5e7e95<this['vertices']['length'];
_0x5e7e95++){
for(var _0x5ae716=0x0;
_0x5ae716<this['vertices'][_0x5e7e95]['length'];
_0x5ae716++){
var _0x5c9fba=this['vertices'][_0x5e7e95][_0x5ae716]['x'],_0x23f126=this['vertices'][_0x5e7e95][_0x5ae716]['y'];
0x0==_0x5ae716?(_0x41da7f['beginPath'](),_0x41da7f['moveTo'](_0x5c9fba,_0x23f126)):_0x41da7f['lineTo'](_0x5c9fba,_0x23f126);

}_0x41da7f['closePath'](),_0x41da7f['stroke']();

}
}
},'checkSAT':function(_0xfd4b20,_0x449506){
for(var _0x45eadd=!0x1,_0x436665=0x0;
_0x436665<this['sat']['length'];
_0x436665++)if(ig['game']['sat']['simpleShapeIntersect'](this['getPointerSAT'](_0xfd4b20,_0x449506),this['sat'][_0x436665])){
_0x45eadd=!0x0;
break;

}return _0x45eadd;

},'getPointerSAT':function(_0x34e2b4,_0x5f18a7){
return new ig['SAT']['Shape']([{
'x':_0x34e2b4,'y':_0x5f18a7
}]);

}
});

}),particle={
'velocity':null,'position':null,'create':function(_0x5214a5,_0x376fc4,_0x5e1040,_0x427cfd){
var _0x222551=Object['create'](this);
return _0x222551['velocity']=vector['create'](0x0,0x0),_0x222551['velocity']['setLength'](_0x5e1040),_0x222551['velocity']['setAngle'](_0x427cfd),_0x222551['position']=vector['create'](_0x5214a5,_0x376fc4),_0x222551;

},'update':function(){
this['position']['addTo'](this['velocity']);

}
},vector={
'_x':0x0,'_y':0x0,'create':function(_0x296738,_0x5b8b14){
var _0x4295b7=Object['create'](this);
return _0x4295b7['_y']=_0x5b8b14,_0x4295b7['_x']=_0x296738,_0x4295b7;

},'getX':function(){
return this['_x'];

},'getY':function(){
return this['_y'];

},'setX':function(_0x48eacb){
this['_x']=_0x48eacb;

},'setY':function(_0x31bd73){
this['_y']=_0x31bd73;

},'getLength':function(){
return Math['sqrt'](this['_x']*this['_x']+this['_y']*this['_y']);

},'getAngle':function(){
return Math['atan2'](this['_y'],this['_x']);

},'setAngle':function(_0x1e1643){
length=this['getLength'](),this['_y']=Math['cos'](_0x1e1643)*length,this['_x']=Math['sin'](_0x1e1643)*length;

},'setLength':function(_0x227ff6){
angle=this['getAngle'](),this['_y']=Math['cos'](angle)*_0x227ff6,this['_x']=Math['sin'](angle)*_0x227ff6;

},'add':function(_0x51d51f){
return vect=this['create'](this['_x']+_0x51d51f['_x'],this['_y']+_0x51d51f['_y']);

},'subtract':function(_0x20c63b){
return vect=this['create'](this['_x']-_0x20c63b['_x'],this['_y']-_0x20c63b['_y']);

},'multiply':function(_0x42f5a6){
return vector['create'](this['_x']*_0x42f5a6,this['_y']*_0x42f5a6);

},'divide':function(_0x4ce410){
return vector['create'](this['_x']/_0x4ce410,this['_y']/_0x4ce410);

},'scale':function(_0x5d3589){
this['_x']*=_0x5d3589,this['_y']*=_0x5d3589;

},'addTo':function(_0x24172f){
this['_x']+=_0x24172f['_x'],this['_y']+=_0x24172f['_y'];

},'subtractFrom':function(_0x509afa){
this['_x']-=_0x509afa['_x'],this['_y']-=_0x509afa['_y'];

}
},ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector','game.entities.primary')['defines'](function(){
EntityButton=EntityPrimary['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'disable':!0x1,'enableEffect':!0x0,'init':function(_0x1b0a03,_0x2ce110,_0x5c0a31){
this['parent'](_0x1b0a03,_0x2ce110,_0x5c0a31),this['_parent']&&(this['zIndex']=this['_parent']['zIndex']+0xa),this['zIndex']=this['btnZIndex']||this['zIndex'],this['btnImage']&&(this['size']={
'x':this['btnImage']['width'],'y':this['btnImage']['height']
},this['animSheet']=new ig['AnimationSheet'](this['btnImage']['path'],this['size']['x'],this['size']['y']),this['addAnim']('idle',0x1,[0x0],!0x0));

},'clicked':function(){
!this['_isTweening']&&!this['disable']&&this['enableEffect']&&(ig['soundHandler']['sfxPlayer']['play']('click'),this['pressEffect'](),this['onClicked']?this['onClicked']():'','Pause'==this['name']&&(this['controller']['checkPauseGame']=!0x0));

},'clicking':function(){
this['_isTweening']||this['disable']||(this['onClicking']?this['onClicking']():'');

},'released':function(){
this['_isTweening']||this['disable']||(this['onReleased']?this['onReleased']():'');

},'pressEffect':function(){
this['enableEffect']?this['setPosTween'](this,this['anchoredPositionX'],this['anchoredPositionY']+0xa,0.1,0x0,this['returnPos']):this['handleClick']();

},'handleClick':function(){

},'enableClick':function(){
this['disable']=!0x1,'moregames'==this['name']&&this['show']();

},'disableClick':function(){
this['disable']=!0x0,'moregames'==this['name']&&this['hide']();

},'releasedOutside':function(){
this['_isTweening']||this['disable']||(this['onReleasedOutside']?this['onReleasedOutside']():'');

},'setPosTween':function(_0x44d84e,_0x42c076,_0x3c371b,_0x36ec5e,_0x25e7d7,_0x49cdb9){
this['enableEffect']=!0x1,_0x44d84e['tween']({
'anchoredPositionY':_0x3c371b
},_0x36ec5e,{
'onComplete':function(){
_0x49cdb9(_0x44d84e);

}['bind'](_0x44d84e),'delay':_0x25e7d7,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'returnPos':function(_0x117477){
_0x117477['tween']({
'anchoredPositionY':_0x117477['anchoredPositionY']-0xa
},0.3,{
'onComplete':function(){
this['enableEffect']=!0x0,_0x117477['handleClick']();

}['bind'](_0x117477),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'version':'1.0.0','pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x5c9e84){
this['pos']=new Vector2(_0x5c9e84['pos']['x'],_0x5c9e84['pos']['y']),this['size']=new Vector2(_0x5c9e84['size']['x'],_0x5c9e84['size']['y']);
var _0x203b3b='more-games',_0x4bb53e='https://example.invalid',_0x1d9884=!0x1;
_0x5c9e84['div_layer_name']&&(_0x203b3b=_0x5c9e84['div_layer_name']),_0x5c9e84['link']&&(_0x4bb53e=_0x5c9e84['link']),_0x5c9e84['newWindow']&&(_0x1d9884=_0x5c9e84['newWindow']),this['createClickableLayer'](_0x203b3b,_0x4bb53e,_0x1d9884);

},'createClickableLayer':function(_0x5300ed,_0x48b429,_0x3c8690){
this['identifier']=_0x5300ed;
var _0x3880cf=ig['domHandler']['getElementById']('#'+_0x5300ed);
_0x3880cf?(ig['domHandler']['show'](_0x3880cf),ig['domHandler']['attr'](_0x3880cf,'href',_0x48b429)):this['createClickableOutboundLayer'](_0x5300ed,_0x48b429,this['invisImagePath'],_0x3c8690);

},'update':function(_0x23526c,_0x3c08f0,_0x464180,_0x2b4148){
this['pos']['x']===_0x23526c&&this['pos']['y']===_0x3c08f0&&this['size']['x']===_0x464180&&this['size']['y']===_0x2b4148||(this['pos']['x']=_0x23526c,this['pos']['y']=_0x3c08f0,this['size']['x']=_0x464180,this['size']['y']=_0x2b4148,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],_0x23526c=ig['domHandler']['getElementById']('#'+this['identifier']),this['updateCSS'](_0x23526c));

},'createClickableOutboundLayer':function(_0xe50ce9,_0x3e4032,_0x455759,_0x4fd87c){
var _0x2029bd=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x2029bd,'id',_0xe50ce9);
var _0x27a668=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x2029bd,'mousedown',function(_0x2e82c4){
_0x2e82c4['preventDefault']();

}),_0x4fd87c?(ig['domHandler']['attr'](_0x27a668,'href',_0x3e4032),ig['domHandler']['attr'](_0x27a668,'target','_blank')):ig['domHandler']['attr'](_0x27a668,'href',_0x3e4032),_0x3e4032=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x3e4032,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x3e4032,'src',_0x455759),ig['domHandler']['addEvent'](_0x2029bd,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x27a668,_0x3e4032),ig['domHandler']['appendChild'](_0x2029bd,_0x27a668),ig['domHandler']['appendToBody'](_0x2029bd),ig['sizeHandler']['dynamicClickableEntityDivs'][_0xe50ce9]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0xe50ce9]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0xe50ce9]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0xe50ce9]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0xe50ce9]['entity_pos_y']=this['pos']['y'],this['updateCSS'](_0x2029bd);

},'updateCSS':function(_0x20b2e6){
var _0x3076e1=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x3668a3=ig['domHandler']['getElementById']('#canvas'),_0x5067c7=ig['domHandler']['getOffsets'](_0x3668a3),_0x3668a3=_0x5067c7['left'],_0x5067c7=_0x5067c7['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x3668a3=Math['floor'](_0x3668a3+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5067c7=Math['floor'](_0x5067c7+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x5b8c5c=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3076e1=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x3668a3=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5067c7=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x5b8c5c=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3076e1=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x3668a3=ig['domHandler']['getElementById']('#canvas'),_0x5067c7=ig['domHandler']['getOffsets'](_0x3668a3),_0x3668a3=_0x5067c7['left'],_0x5067c7=_0x5067c7['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x3668a3=Math['floor'](_0x3668a3+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5067c7=Math['floor'](_0x5067c7+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x5b8c5c=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3076e1=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x3668a3=Math['floor'](_0x3668a3+this['pos']['x']*_0x3076e1)+'px',_0x5067c7=Math['floor'](_0x5067c7+this['pos']['y']*_0x3076e1)+'px',_0x5b8c5c=Math['floor'](this['size']['x']*_0x3076e1)+'px',_0x3076e1=Math['floor'](this['size']['y']*_0x3076e1)+'px');
ig['domHandler']['css'](_0x20b2e6,{
'float':'left','position':'absolute','left':_0x3668a3,'top':_0x5067c7,'width':_0x5b8c5c,'height':_0x3076e1,'z-index':0x3
});

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x377908,_0x25c5a3,_0x35e7db){
this['parent'](_0x377908,_0x25c5a3,_0x35e7db);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x35e7db&&_0x35e7db['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x35e7db['div_layer_name']?_0x35e7db['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x1a4310=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x1a4310);

},'hide':function(){
var _0x43726c=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x43726c);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x53235e,_0x34d432,_0x3bb1a2){
this['parent'](_0x53235e,_0x34d432,_0x3bb1a2);
if(_0x3bb1a2)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x53235e=_0x3bb1a2['div_layer_name'],console['log']('settings.centralize:',_0x3bb1a2['centralize']),_0x3bb1a2['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x53235e='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x53235e,'centralize':centralize
});

}catch(_0x1e0689){
console['log'](_0x1e0689);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x4e11df){
this['objectArray']['push'](_0x4e11df);

},'clickObject':function(_0x4d58c1){
this['isFirstPressed']&&'function'==typeof _0x4d58c1['clicked']&&(_0x4d58c1['clicked'](),this['addToClickedObjectList'](_0x4d58c1)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x4d58c1['clicking']&&_0x4d58c1['clicking'](),this['isReleased']&&'function'==typeof _0x4d58c1['released']&&(_0x4d58c1['released'](),this['removeFromClickedObjectList'](_0x4d58c1));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x14dbb5=null,_0x3402ca=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x3402ca&&(_0x3402ca=this['objectArray'][a]['zIndex'],_0x14dbb5=this['objectArray'][a]);
if(null!=_0x14dbb5)null!=this['hoveringItem']?this['hoveringItem']!=_0x14dbb5&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x14dbb5['over']&&_0x14dbb5['over']()):'function'==typeof _0x14dbb5['over']&&_0x14dbb5['over'](),this['hoveringItem']=_0x14dbb5,this['clickObject'](_0x14dbb5),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x14dbb5=0x0;
_0x14dbb5<this['clickedObjectList']['length'];
_0x14dbb5++)_0x3402ca=this['clickedObjectList'][_0x14dbb5],'function'==typeof _0x3402ca['releasedOutside']&&_0x3402ca['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0xbaa0ef){
this['clickedObjectList']['push'](_0xbaa0ef);

},'removeFromClickedObjectList':function(_0x5066dd){
for(var _0x4ed26b=[],_0x44b104=0x0;
_0x44b104<this['clickedObjectList']['length'];
_0x44b104++){
var _0x584601=this['clickedObjectList'][_0x44b104];
_0x584601!=_0x5066dd&&_0x4ed26b['push'](_0x584601);

}this['clickedObjectList']=_0x4ed26b;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x84ed54,_0x3088da,_0x52a9c5){
this['parent'](_0x84ed54,_0x3088da,_0x52a9c5);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x54d277,_0x394e55,_0x3caca3){
this['parent'](_0x54d277,_0x394e55,_0x3caca3),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x509221){
for(k in dynamicClickableEntityDivs)if(k==_0x509221)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x1a4df6,_0x58c64c,_0x2e391c){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x1a4df6)?(ig['game']['showOverlay']([_0x1a4df6]),$('#'+_0x1a4df6)['find']('[href]')['attr']('href',_0x58c64c)):this['createClickableOutboundLayer'](_0x1a4df6,_0x58c64c,'media/graphics/misc/invisible.png',_0x2e391c));

},'createClickableOutboundLayer':function(_0x2daa41,_0x8ad9da,_0x4014db,_0xb94540){
var _0x5f2fbb=ig['$new']('div');
_0x5f2fbb['id']=_0x2daa41,document['body']['appendChild'](_0x5f2fbb),$('#'+_0x5f2fbb['id'])['css']('float','left'),$('#'+_0x5f2fbb['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x5f2fbb['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x5f2fbb['id'])['css']('position','absolute');
var _0x6f1150=w/0x2-destW/0x2,_0x1455f9=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x5f2fbb['id'])['css']('left',this['pos']['x']),$('#'+_0x5f2fbb['id'])['css']('top',this['pos']['y'])):($('#'+_0x5f2fbb['id'])['css']('left',_0x6f1150+this['pos']['x']*multiplier),$('#'+_0x5f2fbb['id'])['css']('top',_0x1455f9+this['pos']['y']*multiplier)),_0xb94540?$('#'+_0x5f2fbb['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x8ad9da+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x4014db+'\x27></a>'):$('#'+_0x5f2fbb['id'])['html']('<a\x20href=\x27'+_0x8ad9da+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x4014db+'\x27></a>'),dynamicClickableEntityDivs[_0x2daa41]={

},dynamicClickableEntityDivs[_0x2daa41]['width']=$('#'+_0x5f2fbb['id'])['width'](),dynamicClickableEntityDivs[_0x2daa41]['height']=$('#'+_0x5f2fbb['id'])['height'](),dynamicClickableEntityDivs[_0x2daa41]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x2daa41]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x37d8b1=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x37d8b1['length'];
i++)_0x37d8b1[i]!=this&&(_0x37d8b1[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x4e5182=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x4e5182['length'];
i++)_0x4e5182[i]!=this&&(_0x4e5182[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x305669,_0x54a1ac,_0x160cf6){
this['parent'](_0x305669,_0x54a1ac,_0x160cf6),console['log']('Opening\x20v1.0.4'),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['logoCacheSize']=Math['round'](0x2*logoSize),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x36dd0f,_0x226c1d,_0x3ef40e,_0xed0849,_0x4975b5){
return _0x36dd0f={
'x':_0x226c1d,'y':_0x3ef40e,'width':_0xed0849,'height':_0x4975b5,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x36dd0f
},this['objects']['push'](_0x36dd0f),_0x36dd0f;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x2c7f4d=ig['system']['tick'];
_0x2c7f4d>0x1/0x3c&&(_0x2c7f4d=0x1/0x3c),this['updateLocalTween'](_0x2c7f4d),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x39f51b){

}
},'addLocalDelayedCall':function(_0x49f2fe,_0x4913fb){
this['addLocalTweenTo'](null,{

},_0x49f2fe,this['easeNone'],0x0,_0x4913fb);

},'addLocalTweenTo':function(_0x1e987c,_0x260ca4,_0x1ee8c2,_0x350e5d,_0x23479e,_0x519430){
'undefined'==typeof _0x23479e&&(_0x23479e=0x0),'undefined'==typeof _0x350e5d&&(_0x350e5d=this['easeNone']),'undefined'==typeof _0x519430&&(_0x519430=null),_0x1ee8c2={
'obj':_0x1e987c,'endProperties':_0x260ca4,'duration':_0x1ee8c2,'easing':_0x350e5d,'delay':_0x23479e,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x519430
};
for(var _0x368d0b in _0x260ca4)Object['hasOwnProperty']['call'](_0x260ca4,_0x368d0b)&&(_0x1ee8c2['startProperties'][_0x368d0b]=_0x1e987c[_0x368d0b],_0x1ee8c2['deltaProperties'][_0x368d0b]=_0x260ca4[_0x368d0b]-_0x1e987c[_0x368d0b]);
this['localTweens']['push'](_0x1ee8c2);

},'updateLocalTween':function(_0x26e65d){
for(var _0x1e676d=0x0;
_0x1e676d<this['localTweens']['length'];
_0x1e676d++){
var _0x54329a=this['localTweens'][_0x1e676d];
if(0x0<_0x54329a['delay'])_0x54329a['delay']-=_0x26e65d;
else{
_0x54329a['elapsed']+=_0x26e65d;
for(var _0x11cb73 in _0x54329a['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x54329a['deltaProperties'],_0x11cb73)){
var _0x21a93c=_0x54329a['deltaProperties'][_0x11cb73],_0x15926f=_0x54329a['startProperties'][_0x11cb73],_0x13428e=_0x54329a['easing'],_0x12a75a=_0x54329a['elapsed']/_0x54329a['duration'];
0x1<_0x12a75a&&(_0x12a75a=0x1),_0x12a75a=_0x13428e(_0x12a75a),_0x54329a['obj'][_0x11cb73]=_0x15926f+_0x21a93c*_0x12a75a;

}if(_0x54329a['elapsed']>=_0x54329a['duration']&&(this['localTweens']['splice'](_0x1e676d,0x1),_0x1e676d--,_0x54329a['onComplete']))_0x54329a['onComplete']();

}
}
},'quadOut':function(_0x17e84a){
return-_0x17e84a*(_0x17e84a-0x2);

},'quartOut':function(_0x481b15){
return-(--_0x481b15*_0x481b15*_0x481b15*_0x481b15-0x1);

},'backOut':function(_0x4c891b){
return(_0x4c891b-=0x1)*_0x4c891b*(2.70158*_0x4c891b+1.70158)+0x1;

},'easeNone':function(_0x1aa949){
return _0x1aa949;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x2f02c1=ig['system']['context'];
_0x2f02c1['fillStyle']='#ffffff',_0x2f02c1['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x2f02c1=0x0;
_0x2f02c1<this['objects']['length'];
_0x2f02c1++){
var _0x5557ff=this['objects'][_0x2f02c1];
0x1<_0x5557ff['alpha']&&(_0x5557ff['alpha']=0x1);
if(0x0!=_0x5557ff['scaleX']&&0x0!=_0x5557ff['scaleY']&&0x0<_0x5557ff['alpha'])this[_0x5557ff['drawFunctionName']](_0x5557ff);

}
}
},'drawLogoShield':function(_0x457cd4){
if(!this['logoCanvas']){
this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=this['logoCacheSize'],this['logoCanvas']['height']=this['logoCacheSize'];
var _0x4a048e=this['logoCanvas']['getContext']('2d'),_0x51525d=this['logoCacheSize'],_0x3823a7=this['logoCacheSize'],_0x161304=0x0,_0xa447ba=0x0;
_0x4a048e['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x4a048e['save'](),_0x4a048e['fillStyle']='#e35026',_0x4a048e['beginPath'](),_0x4a048e['moveTo'](_0x161304+0.06*_0x51525d,_0xa447ba),_0x4a048e['lineTo'](_0x161304+0.94*_0x51525d,_0xa447ba),_0x4a048e['lineTo'](_0x161304+0.86*_0x51525d,_0xa447ba+0.89*_0x3823a7),_0x4a048e['lineTo'](_0x161304+0.5*_0x51525d,_0xa447ba+_0x3823a7),_0x4a048e['lineTo'](_0x161304+0.14*_0x51525d,_0xa447ba+0.89*_0x3823a7),_0x4a048e['closePath'](),_0x4a048e['fill'](),_0x4a048e['fillStyle']='#ee652b',_0x4a048e['beginPath'](),_0x4a048e['moveTo'](_0x161304+0.5*_0x51525d,_0xa447ba+0.07*_0x3823a7),_0x4a048e['lineTo'](_0x161304+0.86*_0x51525d,_0xa447ba+0.07*_0x3823a7),_0x4a048e['lineTo'](_0x161304+0.79*_0x51525d,_0xa447ba+0.84*_0x3823a7),_0x4a048e['lineTo'](_0x161304+0.5*_0x51525d,_0xa447ba+0.92*_0x3823a7),_0x4a048e['closePath'](),_0x4a048e['fill'](),_0x4a048e['restore']();

}_0x51525d=_0x457cd4['width']*_0x457cd4['scaleX'],_0x3823a7=_0x457cd4['height']*_0x457cd4['scaleY'],_0x161304=ig['system']['width']/0x2+_0x457cd4['x']-_0x51525d/0x2,_0xa447ba=ig['system']['height']/0x2+_0x457cd4['y']-_0x3823a7/0x2,_0x4a048e=ig['system']['context'],_0x4a048e['globalAlpha']=_0x457cd4['alpha'],_0x4a048e['drawImage'](this['logoCanvas'],0x0,0x0,this['logoCacheSize'],this['logoCacheSize'],_0x161304,_0xa447ba,_0x51525d,_0x3823a7),_0x4a048e['globalAlpha']=0x1;

},'drawLetterM':function(_0xa15ed2){
if(!this['mCanvas']){
this['mCanvas']=ig['$new']('canvas'),this['mCanvas']['width']=this['logoCacheSize'],this['mCanvas']['height']=this['logoCacheSize'];
var _0x49d200=this['mCanvas']['getContext']('2d'),_0x1ddcdd=this['logoCacheSize'],_0x4b0c70=this['logoCacheSize'],_0x22535f=0x0,_0x1ebf54=0x0;
_0x49d200['save'](),_0x49d200['fillStyle']='#ffffff',_0x49d200['beginPath'](),_0x49d200['moveTo'](_0x22535f+0.25*_0x1ddcdd,_0x1ebf54+0.2*_0x4b0c70),_0x49d200['lineTo'](_0x22535f+0.4*_0x1ddcdd,_0x1ebf54+0.2*_0x4b0c70),_0x49d200['lineTo'](_0x22535f+0.5*_0x1ddcdd,_0x1ebf54+0.37*_0x4b0c70),_0x49d200['lineTo'](_0x22535f+0.6*_0x1ddcdd,_0x1ebf54+0.2*_0x4b0c70),_0x49d200['lineTo'](_0x22535f+0.75*_0x1ddcdd,_0x1ebf54+0.2*_0x4b0c70),_0x49d200['lineTo'](_0x22535f+0.75*_0x1ddcdd,_0x1ebf54+0.7*_0x4b0c70),_0x49d200['lineTo'](_0x22535f+0.6*_0x1ddcdd,_0x1ebf54+0.7*_0x4b0c70),_0x49d200['lineTo'](_0x22535f+0.6*_0x1ddcdd,_0x1ebf54+0.45*_0x4b0c70),_0x49d200['lineTo'](_0x22535f+0.5*_0x1ddcdd,_0x1ebf54+0.63*_0x4b0c70),_0x49d200['lineTo'](_0x22535f+0.4*_0x1ddcdd,_0x1ebf54+0.45*_0x4b0c70),_0x49d200['lineTo'](_0x22535f+0.4*_0x1ddcdd,_0x1ebf54+0.7*_0x4b0c70),_0x49d200['lineTo'](_0x22535f+0.25*_0x1ddcdd,_0x1ebf54+0.7*_0x4b0c70),_0x49d200['closePath'](),_0x49d200['fill'](),_0x49d200['restore']();

}_0x49d200=ig['system']['context'],_0x1ddcdd=_0xa15ed2['width']*_0xa15ed2['scaleX'],_0x4b0c70=_0xa15ed2['height']*_0xa15ed2['scaleY'],_0x22535f=ig['system']['width']/0x2+_0xa15ed2['x']-_0x1ddcdd/0x2,_0x1ebf54=ig['system']['height']/0x2+_0xa15ed2['y']-_0x4b0c70/0x2,_0x49d200['globalAlpha']=_0xa15ed2['alpha'],_0x49d200['drawImage'](this['mCanvas'],0x0,0x0,this['logoCacheSize'],this['logoCacheSize'],_0x22535f,_0x1ebf54,_0x1ddcdd,_0x4b0c70),_0x49d200['globalAlpha']=0x1;

},'drawText':function(_0xdf02b9){
if(ig['splashLogoFontLoaded']){
var _0x150327=ig['system']['context'],_0x5ee079=_0xdf02b9['height']*_0xdf02b9['scaleY'],_0x5ee78f=ig['system']['width']/0x2+_0xdf02b9['x'],_0x472519=ig['system']['height']/0x2+_0xdf02b9['y'];
_0x150327['save'](),_0x150327['globalAlpha']=_0xdf02b9['alpha'],_0xdf02b9=Math['round'](0x73/0x98*_0x5ee079);
var _0x2c933b=Math['round'](0x3e/0x98*_0x5ee079);
_0x150327['textAlign']='left',_0x150327['fillStyle']='#316198',_0x150327['font']=_0xdf02b9+'px\x20logofont',_0x150327_0x150327['font']=_0x2c933b+'px\x20logofont',_0x150327['fillText']('HTML5\x20gaming\x20solutions',_0x5ee78f-0.02*_0x2c933b,_0x472519+_0x5ee079-0.1*_0x2c933b),_0x150327['globalAlpha']=0x1,_0x150327['restore']();

}
},'drawCover':function(_0x5917f9){
var _0x335430=ig['system']['context'],_0xc66e47=ig['system']['width']/0x2+_0x5917f9['x'],_0x4da2a4=ig['system']['height']/0x2+_0x5917f9['y'];
_0x335430['save'](),_0x335430['globalAlpha']=_0x5917f9['alpha'],_0x335430['fillStyle']='#ffffff',_0x335430['fillRect'](_0xc66e47-ig['system']['width']/0x2,_0x4da2a4-this['logoCacheSize']/0x2,ig['system']['width']/0x2,this['logoCacheSize']),_0x335430['globalAlpha']=0x1,_0x335430['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x5c6d27=function(_0xb671c7,_0x57e376){
document['addEventListener']?_0xb671c7['addEventListener']('scroll',_0x57e376,!0x1):_0xb671c7['attachEvent']('scroll',_0x57e376);

},_0x27c9aa=function(_0xdf964d){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0xdf964d)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x526971=function(_0x1fb832,_0xd03568){
_0x1fb832['a']['style']['cssText']='max-width:none;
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
font:'+_0xd03568+';
';

},_0x120e05=function(_0x5ce66a){
var _0x45af2b=_0x5ce66a['a']['offsetWidth'],_0x57e03a=_0x45af2b+0x64;
return _0x5ce66a['f']['style']['width']=_0x57e03a+'px',_0x5ce66a['c']['scrollLeft']=_0x57e03a,_0x5ce66a['b']['scrollLeft']=_0x5ce66a['b']['scrollWidth']+0x64,_0x5ce66a['g']!==_0x45af2b?(_0x5ce66a['g']=_0x45af2b,!0x0):!0x1;

},_0x43f5b4=function(_0x50a3df,_0x52ec95){
function _0x70e517(){
var _0x1f0062=_0x53f6cd;
_0x120e05(_0x1f0062)&&_0x1f0062['a']['parentNode']&&_0x52ec95(_0x1f0062['g']);

}var _0x53f6cd=_0x50a3df;
_0x5c6d27(_0x50a3df['b'],_0x70e517),_0x5c6d27(_0x50a3df['c'],_0x70e517),_0x120e05(_0x50a3df);

},_0x450a01=function(_0x17f252,_0x1a5543){
var _0x3abaea=_0x1a5543||{

};
this['family']=_0x17f252,this['style']=_0x3abaea['style']||'normal',this['weight']=_0x3abaea['weight']||'normal',this['stretch']=_0x3abaea['stretch']||'normal';

},_0x875157=function(){
return null===_0x11aa6f&&(_0x11aa6f=!!document['fonts']),_0x11aa6f;

},_0x4ad80a=function(){
if(null===_0x485d19){
var _0x289fde=document['createElement']('div');
try{
_0x289fde['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x54f667){

}_0x485d19=''!==_0x289fde['style']['font'];

}return _0x485d19;

},_0x18503e=function(_0x4590de,_0x249ba8){
return[_0x4590de['style'],_0x4590de['weight'],_0x4ad80a()?_0x4590de['stretch']:'','100px',_0x249ba8]['join']('\x20');

},_0x3742f2=null,_0xdb12af=null,_0x485d19=null,_0x11aa6f=null;
_0x450a01['prototype']['load']=function(_0x3f62ad,_0x497446){
var _0x27a2f1=this,_0x1d4086=_0x3f62ad||'BESbswy',_0x57e306=0x0,_0x4553c7=_0x497446||0xbb8,_0x41dc79=new Date()['getTime']();
return new Promise(function(_0x372319,_0x310c83){
var _0xa06a2b;
if(_0xa06a2b=_0x875157())null===_0xdb12af&&(_0x875157()&&/Apple/['test'](window['navigator']['vendor'])?(_0xa06a2b=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0xdb12af=!!_0xa06a2b&&0x25b>parseInt(_0xa06a2b[0x1],0xa)):_0xdb12af=!0x1),_0xa06a2b=!_0xdb12af;
if(_0xa06a2b){
_0xa06a2b=new Promise(function(_0x30da07,_0x20b986){
function _0x1bdd18(){
new Date()['getTime']()-_0x41dc79>=_0x4553c7?_0x20b986(Error(''+_0x4553c7+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x18503e(_0x27a2f1,'\x22'+_0x27a2f1['family']+'\x22'),_0x1d4086)['then'](function(_0x29eeb4){
0x1<=_0x29eeb4['length']?_0x30da07():setTimeout(_0x1bdd18,0x19);

},_0x20b986);

}_0x1bdd18();

});
var _0x15fbbb=new Promise(function(_0x17663e,_0x5bf1ec){
_0x57e306=setTimeout(function(){
_0x5bf1ec(Error(''+_0x4553c7+'ms\x20timeout\x20exceeded'));

},_0x4553c7);

});
Promise['race']([_0x15fbbb,_0xa06a2b])['then'](function(){
clearTimeout(_0x57e306),_0x372319(_0x27a2f1);

},_0x310c83);

}else{
var _0x19d861=function(){
function _0x5dbb72(){
var _0xc7ed86;
if(_0xc7ed86=-0x1!=_0x196ccd&&-0x1!=_0x4a1369||-0x1!=_0x196ccd&&-0x1!=_0x577aca||-0x1!=_0x4a1369&&-0x1!=_0x577aca)(_0xc7ed86=_0x196ccd!=_0x4a1369&&_0x196ccd!=_0x577aca&&_0x4a1369!=_0x577aca)||(null===_0x3742f2&&(_0xc7ed86=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x3742f2=!!_0xc7ed86&&(0x218>parseInt(_0xc7ed86[0x1],0xa)||0x218===parseInt(_0xc7ed86[0x1],0xa)&&0xb>=parseInt(_0xc7ed86[0x2],0xa))),_0xc7ed86=_0x3742f2&&(_0x196ccd==_0x28842d&&_0x4a1369==_0x28842d&&_0x577aca==_0x28842d||_0x196ccd==_0xd275af&&_0x4a1369==_0xd275af&&_0x577aca==_0xd275af||_0x196ccd==_0x365666&&_0x4a1369==_0x365666&&_0x577aca==_0x365666)),_0xc7ed86=!_0xc7ed86;
_0xc7ed86&&(_0x12f960['parentNode']&&_0x12f960['parentNode']['removeChild'](_0x12f960),clearTimeout(_0x57e306),_0x372319(_0x27a2f1));

}function _0x1f9c81(){
if(new Date()['getTime']()-_0x41dc79>=_0x4553c7)_0x12f960['parentNode']&&_0x12f960['parentNode']['removeChild'](_0x12f960),_0x310c83(Error(''+_0x4553c7+'ms\x20timeout\x20exceeded'));
else{
var _0x51abaa=document['hidden'];
if(!0x0===_0x51abaa||void 0x0===_0x51abaa)_0x196ccd=_0x11318a['a']['offsetWidth'],_0x4a1369=_0xbc6155['a']['offsetWidth'],_0x577aca=_0x27d6b4['a']['offsetWidth'],_0x5dbb72();
_0x57e306=setTimeout(_0x1f9c81,0x32);

}
}var _0x11318a=new _0x27c9aa(_0x1d4086),_0xbc6155=new _0x27c9aa(_0x1d4086),_0x27d6b4=new _0x27c9aa(_0x1d4086),_0x196ccd=-0x1,_0x4a1369=-0x1,_0x577aca=-0x1,_0x28842d=-0x1,_0xd275af=-0x1,_0x365666=-0x1,_0x12f960=document['createElement']('div');
_0x12f960['dir']='ltr',_0x526971(_0x11318a,_0x18503e(_0x27a2f1,'sans-serif')),_0x526971(_0xbc6155,_0x18503e(_0x27a2f1,'serif')),_0x526971(_0x27d6b4,_0x18503e(_0x27a2f1,'monospace')),_0x12f960['appendChild'](_0x11318a['a']),_0x12f960['appendChild'](_0xbc6155['a']),_0x12f960['appendChild'](_0x27d6b4['a']),document['body']['appendChild'](_0x12f960),_0x28842d=_0x11318a['a']['offsetWidth'],_0xd275af=_0xbc6155['a']['offsetWidth'],_0x365666=_0x27d6b4['a']['offsetWidth'],_0x1f9c81(),_0x43f5b4(_0x11318a,function(_0x571ad3){
_0x196ccd=_0x571ad3,_0x5dbb72();

}),_0x526971(_0x11318a,_0x18503e(_0x27a2f1,'\x22'+_0x27a2f1['family']+'\x22,sans-serif')),_0x43f5b4(_0xbc6155,function(_0x10f32e){
_0x4a1369=_0x10f32e,_0x5dbb72();

}),_0x526971(_0xbc6155,_0x18503e(_0x27a2f1,'\x22'+_0x27a2f1['family']+'\x22,serif')),_0x43f5b4(_0x27d6b4,function(_0x1299b6){
_0x577aca=_0x1299b6,_0x5dbb72();

}),_0x526971(_0x27d6b4,_0x18503e(_0x27a2f1,'\x22'+_0x27a2f1['family']+'\x22,monospace'));

};
document['body']?_0x19d861():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x3da400(){
document['removeEventListener']('DOMContentLoaded',_0x3da400),_0x19d861();

}):document['attachEvent']('onreadystatechange',function _0x3da328(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x3da328),_0x19d861();

});

}
});

},'object'===typeof module?module['exports']=_0x450a01:(window['FontFaceObserver']=_0x450a01,window['FontFaceObserver']['prototype']['load']=_0x450a01['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x450a01=document['createElement']('style'),_0x450a01['type']='text/css',_0x450a01['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x450a01),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.controller')['requires']('impact.entity')['defines'](function(){
EntityController=ig['Entity']['extend']({
'_arrayButtons':[],'init':function(_0x50e06b,_0x4820fe,_0x4e6f1b){
this['parent'](_0x50e06b,_0x4820fe,_0x4e6f1b);

},'update':function(){
this['parent']();

},'spawnElements':function(){

},'addButtonToArray':function(_0x36f79a){
this['_arrayButtons']['push'](_0x36f79a);

},'removeAllButtonFromArray':function(){
for(;
0x0<this['_arrayButtons']['length'];
)this['_arrayButtons']['pop']()['kill']();

},'enableAllbuttons':function(){
for(var _0x299e1b=0x0;
_0x299e1b<this['_arrayButtons']['length'];
_0x299e1b++)this['_arrayButtons'][_0x299e1b]['enableClick']();

},'disableAllButtons':function(){
for(var _0x5920fb=0x0;
_0x5920fb<this['_arrayButtons']['length'];
_0x5920fb++)this['_arrayButtons'][_0x5920fb]['disableClick']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-play')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPlay=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-play.png',0x96,0x96),'size':{
'x':0x96,'y':0x96
},'init':function(_0x4de255,_0x2abdb0,_0x5985fb){
this['parent'](_0x4de255,_0x2abdb0,_0x5985fb),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'handleClick':function(){
0x0==ig['game']['checkTutorial']()?ig['game']['director']['jumpTo'](LevelTutorial):ig['game']['director']['jumpTo'](LevelGame);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-settings')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSettings=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-settings.png',0x96,0x96),'size':{
'x':0x96,'y':0x96
},'init':function(_0x5c2981,_0xfc0180,_0x30e90a){
this['parent'](_0x5c2981,_0xfc0180,_0x30e90a),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'handleClick':function(){
this['controller']['showSettingsPopup']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-moregames')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-moregames.png',0x96,0x96),'size':{
'x':0x96,'y':0x96
},'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x5ae17c,_0x52463d,_0x9eb82e){
this['parent'](_0x5ae17c,_0x52463d,_0x9eb82e),ig['global']['wm']||(this['div_layer_name']=_0x9eb82e['div_layer_name']?_0x9eb82e['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['animSheet'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x3e3561=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x3e3561&&ig['domHandler']['show'](_0x3e3561);

},'hide':function(){
var _0x208faa=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x208faa&&ig['domHandler']['hide'](_0x208faa);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.panel')['requires']('impact.entity')['defines'](function(){
EntityPanel=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/interface/panelback.png',0x279,0x2e5),'size':{
'x':0x279,'y':0x2e5
},'init':function(_0x21652c,_0x19c5ab,_0x52827a){
this['parent'](_0x21652c,_0x19c5ab,_0x52827a),this['addAnim']('idle',0x1,[0x0]);

},'draw':function(){
ig['definedFunction']['drawRect'](0x0,0x0,ig['system']['width'],ig['system']['height'],0x1,'black',0.5,!0x0),this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.text')['requires']('impact.entity')['defines'](function(){
EntityText=ig['Entity']['extend']({
'text':'','size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(255,\x20255,\x20255,\x200.5)','zIndex':0x2710,'init':function(_0x49194b,_0x55e99c,_0x30975b){
this['parent'](_0x49194b,_0x55e99c,_0x30975b),'undefined'==typeof wm&&_0x30975b&&(this['name']=_0x30975b['name'],this['useLanguageFile']=_0x30975b['useLanguageFile'],this['languageFileSectionName']=_0x30975b['languageFileSectionName'],this['text']=eval(this['useLanguageFile'])?ig['game']['language']['selected'][this['languageFileSectionName']][_0x30975b['text']]:_0x30975b['text'],this['fontSize']=_0x30975b['fontSize'],this['fontSize']||(this['fontSize']='24'),this['fontStyle']=_0x30975b['fontStyle'],this['fontStyle']||(this['fontStyle']='Arial'),this['fontWeight']=_0x30975b['fontWeight'],this['fontWeight']||(this['fontWeight']='bold'),this['fontColor']=_0x30975b['fontColor'],this['fontColor']||(this['fontColor']='#fff'),this['backgroundBorderColor']=_0x30975b['backgroundBorderColor'],this['backgroundColor']=_0x30975b['backgroundColor'],this['backgroundHeight']=_0x30975b['backgroundHeight']);

},'draw':function(){
this['parent'](),this['backgroundBorderColor']&&(ig['system']['context']['fillStyle']=this['backgroundBorderColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa-0x5,ig['system']['width'],this['backgroundHeight']+0xa)),this['backgroundColor']&&(ig['system']['context']['fillStyle']=this['backgroundColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa,ig['system']['width'],this['backgroundHeight'])),'undefined'==typeof wm&&(ig['system']['context']['fillStyle']=this['fontColor'],ig['system']['context']['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],ig['system']['context']['fillText'](this['text'],this['pos']['x']-ig['system']['context']['measureText'](this['text'])['width']/0x2,this['pos']['y']+this['size']['y']));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.interface.icon-sound')['requires']('impact.entity')['defines'](function(){
EntityIconSound=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/interface/icon-sfx.png',0xac,0x9e),'size':{
'x':0xac,'y':0x9e
},'init':function(_0x4825c7,_0x483457,_0x275de1){
this['parent'](_0x4825c7,_0x483457,_0x275de1),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.interface.icon-music')['requires']('impact.entity')['defines'](function(){
EntityIconMusic=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/interface/icon-music.png',0xac,0x9e),'size':{
'x':0xac,'y':0x9e
},'init':function(_0x57f8a5,_0x4c6919,_0x425d8b){
this['parent'](_0x57f8a5,_0x4c6919,_0x425d8b),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-onoff')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonOnoff=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-onoff.png',0xcc,0x4b),'size':{
'x':0xcc,'y':0x4b
},'_mode':null,'enableEffect':!0x1,'init':function(_0xd18587,_0x467040,_0x214d8d){
this['parent'](_0xd18587,_0x467040,_0x214d8d),this['addAnim']('on',0x1,[0x0]),this['addAnim']('off',0x1,[0x1]),this['_mode']='bgm'==this['name']?0x0<ig['soundHandler']['bgmPlayer']['getVolume']()?'on':'off':0x0<ig['soundHandler']['sfxPlayer']['getVolume']()?'on':'off',this['currentAnim']='on'==this['_mode']?this['anims']['on']:this['anims']['off'];

},'update':function(){
this['parent']();

},'clicked':function(){
this['parent'](),this['disable']=!0x1,'on'==this['_mode']?(this['_mode']='off',this['currentAnim']=this['anims']['off'],'bgm'==this['name']?(ig['game']['setMusicVolume'](0x0),ig['soundHandler']['bgmPlayer']['volume'](0x0)):(ig['game']['setSoundVolume'](0x0),ig['soundHandler']['sfxPlayer']['volume'](0x0))):(this['_mode']='on',this['currentAnim']=this['anims']['on'],'bgm'==this['name']?(ig['game']['setMusicVolume'](0x1),ig['soundHandler']['bgmPlayer']['volume'](0x1)):(ig['game']['setSoundVolume'](0x1),ig['soundHandler']['sfxPlayer']['volume'](0x1),ig['soundHandler']['sfxPlayer']['play']('click')));

},'draw':function(){
this['parent'](),this['fontSize']=0.8*this['size']['y'],this['fontStyle']='platnomor',ig['system']['context']['fillStyle']='#202453',ig['system']['context']['font']=this['fontSize']+'px\x20'+this['fontStyle'];
var _0x4bbc2b='';
'on'==this['_mode']?_0x4bbc2b=_STRINGS['Game']['On']:'off'==this['_mode']&&(_0x4bbc2b=_STRINGS['Game']['Off']),ig['system']['context']['fillText'](_0x4bbc2b,this['pos']['x']+this['size']['x']/0x2-ig['system']['context']['measureText'](this['_mode'])['width']/0x2,this['pos']['y']+this['fontSize']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-home')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonHome=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-home.png',0x96,0x96),'size':{
'x':0x96,'y':0x96
},'init':function(_0x53fda6,_0x30733f,_0x366efe){
this['parent'](_0x53fda6,_0x30733f,_0x366efe),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'handleClick':function(){
this['parent'](),setTimeout(ig['game']['director']['jumpTo'](LevelMenu),0x2710);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-replay')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonReplay=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-replay.png',0x96,0x96),'size':{
'x':0x96,'y':0x96
},'init':function(_0x2a253c,_0x1c8a45,_0x7ca099){
this['parent'](_0x2a253c,_0x1c8a45,_0x7ca099),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'handleClick':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-continue')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonContinue=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-continue.png',0x96,0x96),'size':{
'x':0x96,'y':0x96
},'init':function(_0x29c456,_0x5cd66a,_0x31747a){
this['parent'](_0x29c456,_0x5cd66a,_0x31747a),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'handleClick':function(){
this['parent'](),this['controller']['hidePausePopup'](),this['controller']['resumeGame'](),setTimeout(function(){
this['controller']['checkPauseGame']=!0x1;

}['bind'](this),0x3e8);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.popup')['requires']('impact.entity','game.entities.popups.panel','game.entities.text','game.entities.interface.icon-sound','game.entities.interface.icon-music','game.entities.buttons.button-onoff','game.entities.buttons.button-home','game.entities.buttons.button-replay','game.entities.buttons.button-continue')['defines'](function(){
EntityPopup=ig['Entity']['extend']({
'_arrayButtons':[],'_arrayElements':[],'_posYBegin':0x2ee,'overlayEnable':!0x0,'init':function(_0x226e2f,_0x1b7324,_0x4cceec){
this['parent'](_0x226e2f,_0x1b7324,_0x4cceec);

},'update':function(){
this['parent']();

},'spawnElements':function(){
this['panel']=ig['game']['spawnEntity'](EntityPanel,this['x'],this['y'],{
'name':'panel','popUp':this
}),this['iconBgm']=ig['game']['spawnEntity'](EntityIconMusic,this['x'],this['y'],{

}),this['iconSfx']=ig['game']['spawnEntity'](EntityIconSound,this['x'],this['y'],{

}),this['onoffButtonBgm']=ig['game']['spawnEntity'](EntityButtonOnoff,this['x'],this['y'],{
'controller':this['controller'],'name':'bgm'
}),this['onoffButtonSfx']=ig['game']['spawnEntity'](EntityButtonOnoff,this['x'],this['y'],{
'controller':this['controller'],'name':'sfx'
}),this['homeButton']=ig['game']['spawnEntity'](EntityButtonHome,this['x'],this['y'],{
'controller':this['controller']
}),'Pause'==this['name']&&(this['continueButton']=ig['game']['spawnEntity'](EntityButtonContinue,this['x'],this['y'],{
'controller':this['controller']
}),this['replayButton']=ig['game']['spawnEntity'](EntityButtonReplay,this['x'],this['y'],{
'controller':this['controller']
})),this['panel']['setAnchoredPosition'](-this['panel']['size']['x']/0x2,-this['panel']['size']['y']/0x2-this['_posYBegin'],'center-middle'),this['iconBgm']['setAnchoredPosition'](-0xd2,-0xc8-this['_posYBegin'],'center-middle'),this['iconSfx']['setAnchoredPosition'](-0xd2,-0x14-this['_posYBegin'],'center-middle'),this['onoffButtonBgm']['setAnchoredPosition'](-this['onoffButtonBgm']['size']['x']/0x2+0x5a,-0xa0-this['_posYBegin'],'center-middle'),this['onoffButtonSfx']['setAnchoredPosition'](-this['onoffButtonSfx']['size']['x']/0x2+0x5a,0x14-this['_posYBegin'],'center-middle'),this['homeButton']['setAnchoredPosition'](-this['homeButton']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-0xb4,'center-middle'),'Pause'==this['name']&&(this['continueButton']['setAnchoredPosition'](-this['continueButton']['size']['x']/0x2-1.2*this['continueButton']['size']['x'],this['panel']['anchoredPositionY']+this['panel']['size']['y']-0xb4,'center-middle'),this['replayButton']['setAnchoredPosition'](-this['replayButton']['size']['x']/0x2+1.2*this['replayButton']['size']['x'],this['panel']['anchoredPositionY']+this['panel']['size']['y']-0xb4,'center-middle')),this['homeButton']['setScale'](0.75,0.75),'Pause'==this['name']&&(this['continueButton']['setScale'](0.75,0.75),this['replayButton']['setScale'](0.75,0.75)),this['addElementToArray'](this['panel']),this['addElementToArray'](this['iconBgm']),this['addElementToArray'](this['iconSfx']),this['addElementToArray'](this['onoffButtonBgm']),this['addElementToArray'](this['onoffButtonSfx']),this['addElementToArray'](this['homeButton']),'Pause'==this['name']&&(this['addElementToArray'](this['continueButton']),this['addElementToArray'](this['replayButton']));

},'showPopup':function(){
for(var _0x371e80=0x0;
_0x371e80<this['_arrayElements']['length'];
_0x371e80++)this['goto'](this['_arrayElements'][_0x371e80],this['_arrayElements'][_0x371e80]['anchoredPositionX'],this['_arrayElements'][_0x371e80]['anchoredPositionY']+this['_posYBegin'],0.2,0x0,'show',null);

},'hidePopup':function(){
this['goto'](this['_arrayElements'][0x0],this['_arrayElements'][0x0]['anchoredPositionX'],this['_arrayElements'][0x0]['anchoredPositionY']-this['_posYBegin'],0.2,0x0,'hide',this['removeAllElementFromArray']['bind'](this));
for(var _0xf359aa=0x1;
_0xf359aa<this['_arrayElements']['length'];
_0xf359aa++)this['goto'](this['_arrayElements'][_0xf359aa],this['_arrayElements'][_0xf359aa]['anchoredPositionX'],this['_arrayElements'][_0xf359aa]['anchoredPositionY']-this['_posYBegin'],0.2,0x0,'hide',null);

},'addElementToArray':function(_0x5ee136){
this['_arrayElements']['push'](_0x5ee136);

},'removeAllElementFromArray':function(){
for(;
0x0<this['_arrayElements']['length'];
)this['_arrayElements']['pop']()['kill']();

},'addButtonToArray':function(_0x52c58c){
this['_arrayButtons']['push'](_0x52c58c);

},'removeAllButtonFromArray':function(){
for(;
0x0<this['_arrayButtons']['length'];
)this['_arrayButtons']['pop']()['kill']();

},'enableAllbuttons':function(){
for(var _0x50c7df=0x0;
_0x50c7df<this['_arrayButtons']['length'];
_0x50c7df++)this['_arrayButtons'][_0x50c7df]['enableClick']();

},'disableAllButtons':function(){
for(var _0x331e68=0x0;
_0x331e68<this['_arrayButtons']['length'];
_0x331e68++)this['_arrayButtons'][_0x331e68]['disableClick']();

},'goto':function(_0x550752,_0x499fc2,_0x1b5a41,_0x16d1f2,_0x5d18f7,_0x935c21,_0x4619b3){
_0x550752['tween']({
'anchoredPositionY':_0x1b5a41
},_0x16d1f2,{
'onComplete':function(){
'hide'==_0x935c21&&_0x4619b3&&_0x4619b3();

}['bind'](_0x550752),'delay':_0x5d18f7,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'gotoScale':function(_0x12cddd,_0x58d45c,_0x4da1ec,_0x3b202f){
_0x12cddd['tween']({
'scale':{
'x':_0x58d45c,'y':_0x58d45c
}
},_0x4da1ec,{
'onUpdate':function(){
_0x12cddd['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x12cddd),'onComplete':function(){

}['bind'](_0x12cddd),'delay':_0x3b202f,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.popup-settings')['requires']('game.entities.popups.popup')['defines'](function(){
EntityPopupSettings=EntityPopup['extend']({
'name':'Settings','init':function(_0x3cb765,_0x2669cb,_0x44365b){
this['parent'](_0x3cb765,_0x2669cb,_0x44365b),this['spawnElements']();

},'update':function(){
this['parent']();

},'spawnElements':function(){
this['parent'](),this['title']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'fontSize':0x50,'fontColor':'#202453','text':_STRINGS['Game']['Settings'],'zIndex':this['zIndex']+0x5,'fontStyle':'platnomor'
}),this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2+0xf,this['panel']['anchoredPositionY']+0x1*this['title']['fontSize'],'center-middle'),this['addElementToArray'](this['title']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.interface.title')['requires']('impact.entity')['defines'](function(){
EntityTitle=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/interface/title.png',0x1ba,0x10a),'size':{
'x':0x1ba,'y':0x10a
},'titleBeatScale':0x1,'init':function(_0x34514c,_0x261713,_0x44a3c4){
this['parent'](_0x34514c,_0x261713,_0x44a3c4),this['addAnim']('idle',0x1,[0x0]),this['beatB']=this['tween']({
'titleBeatScale':0x1
},0.52,{
'onComplete':function(){
this['beatA']['start']();

}['bind'](this)
}),this['beatA']=this['tween']({
'titleBeatScale':1.05
},0.16,{
'onComplete':function(){
this['beatB']['start']();

}['bind'](this)
}),this['beatA']['start']();

},'update':function(){
this['parent'](),this['setScale'](this['titleBeatScale'],this['titleBeatScale']),this['setAnchoredPosition'](-this['size']['x']/0x2,-this['size']['y']/0x2-0x64,'center-middle');

},'draw':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.interface.background')['requires']('impact.entity')['defines'](function(){
EntityBackground=ig['Entity']['extend']({
'bgImage':new ig['Image']('media/graphics/sprites/interface/background.png'),'size':{
'x':0x5dc,'y':0x5dc
},'sizeori':{
'x':0x5dc,'y':0x5dc
},'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'currentScaleWidAndHei':null,'_alpha':0x0,'init':function(_0x42056d,_0x30dabd,_0x514da0){
this['parent'](_0x42056d,_0x30dabd,_0x514da0);

},'initData':function(){
ig['system']['width']<ig['system']['height']?this['setScale'](ig['system']['height']/this['sizeori']['y'],ig['system']['height']/this['sizeori']['y']):this['setScale'](ig['system']['width']/this['sizeori']['x'],ig['system']['width']/this['sizeori']['x']),this['currentScaleWidAndHei']=ig['system']['width']/ ig['system']['height'];

},'update':function(){
this['parent'](),ig['system']['width']/ ig['system']['height']!=this['currentScaleWidAndHei']&&(this['currentScaleWidAndHei']=ig['system']['width']/ ig['system']['height'],this['adjustAnchoredPositionButton']());

},'adjustAnchoredPositionButton':function(){
ig['system']['width']<ig['system']['height']?this['setScale'](ig['system']['height']/this['sizeori']['y'],ig['system']['height']/this['sizeori']['y']):this['setScale'](ig['system']['width']/this['sizeori']['x'],ig['system']['width']/this['sizeori']['x']),this['anchoredPositionX']=-this['size']['x']/0x2,this['anchoredPositionY']=-this['size']['y']/0x2;

},'draw':function(){
this['screenScale']=ig['system']['width']>ig['system']['height']?ig['system']['height']:ig['system']['width'],ig['responsive']['drawScaledImage'](this['bgImage'],ig['system']['width']/0x2-this['screenScale']/0x2,ig['system']['height']/0x2-this['screenScale']/0x2,this['screenScale']/this['bgImage']['width'],this['screenScale']/this['bgImage']['height'],0x0,0x0),this['wallThickness']=0xa,ig['system']['width']!=ig['system']['height']&&(ig['system']['width']>ig['system']['height']?(ig['definedFunction']['drawRect'](ig['system']['width']/0x2+this['screenScale']/0x2,0x0,ig['system']['width']/0x2-this['screenScale']/0x2,ig['system']['height'],0x1,'#95F3D3',0x1,!0x0),ig['definedFunction']['drawRect'](0x0,0x0,ig['system']['width']/0x2-this['screenScale']/0x2,ig['system']['height'],0x1,'#95F3D3',0x1,!0x0),ig['definedFunction']['drawRect'](ig['system']['width']/0x2-this['screenScale']/0x2+0.5*this['wallThickness'],0.5*this['wallThickness'],this['screenScale']-this['wallThickness'],this['screenScale']-this['wallThickness'],this['wallThickness'],'#3FA1A6'),ig['definedFunction']['drawRect'](ig['system']['width']/0x2-this['screenScale']/0x2+1.5*this['wallThickness'],1.5*this['wallThickness'],this['screenScale']-0x3*this['wallThickness'],this['screenScale']-0x3*this['wallThickness'],this['wallThickness'],'#FFFFFF')):(ig['definedFunction']['drawRect'](0x0,0x0,ig['system']['width'],ig['system']['height']/0x2-this['screenScale']/0x2,0x1,'#95F3D3',0x1,!0x0),ig['definedFunction']['drawRect'](0x0,ig['system']['height']/0x2+this['screenScale']/0x2,ig['system']['width'],ig['system']['height']/0x2-this['screenScale']/0x2,0x1,'#95F3D3',0x1,!0x0),ig['definedFunction']['drawRect'](0.5*this['wallThickness'],ig['system']['height']/0x2-this['screenScale']/0x2+0.5*this['wallThickness'],this['screenScale']-this['wallThickness'],this['screenScale']-this['wallThickness'],this['wallThickness'],'#3FA1A6'),ig['definedFunction']['drawRect'](1.5*this['wallThickness'],ig['system']['height']/0x2-this['screenScale']/0x2+1.5*this['wallThickness'],this['screenScale']-0x3*this['wallThickness'],this['screenScale']-0x3*this['wallThickness'],this['wallThickness'],'#FFFFFF')));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.controller-menu')['requires']('game.entities.controllers.controller','game.entities.buttons.button-play','game.entities.buttons.button-settings','game.entities.buttons.button-moregames','game.entities.popups.popup-settings','game.entities.interface.title','game.entities.interface.background')['defines'](function(){
EntityControllerMenu=EntityController['extend']({
'init':function(_0x11845b,_0x5f3ca9,_0x3b130d){
this['parent'](_0x11845b,_0x5f3ca9,_0x3b130d),this['spawnElements']();

},'update':function(){
this['parent']();

},'spawnElements':function(){
this['bg']=ig['game']['spawnEntity'](EntityBackground,0x0,0x0,{

}),this['playButton']=ig['game']['spawnEntity'](EntityButtonPlay,-0x270f,-0x270f,{
'controller':this
}),this['settingsButton']=ig['game']['spawnEntity'](EntityButtonSettings,-0x270f,-0x270f,{
'controller':this
}),this['moregameButton']=ig['game']['spawnEntity'](EntityButtonMoreGames,-0x270f,-0x270f,{

}),this['title']=ig['game']['spawnEntity'](EntityTitle,-0x270f,-0x270f,{

}),this['fullscreenBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0x14,0x14,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
}),this['title']['zIndex']=this['zIndex']+0x1,this['settingsButton']['zIndex']=this['zIndex']+0x1,this['playButton']['zIndex']=this['zIndex']+0x1,this['bg']['setAnchoredPosition'](-this['bg']['size']['x']/0x2,-this['bg']['size']['y']/0x2,'center-middle'),this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2,-this['title']['size']['y']/0x2-0x64,'center-middle'),this['playButton']['setAnchoredPosition'](-this['playButton']['size']['x']/0x2+0x14,0x50,'center-middle'),_SETTINGS['MoreGames']['Enabled']?(this['moregameButton']['setAnchoredPosition'](-this['moregameButton']['size']['x']/0x2-0xa0,0x78,'center-middle'),this['settingsButton']['setAnchoredPosition'](-this['settingsButton']['size']['x']/0x2+0xc8,0x78,'center-middle')):this['settingsButton']['setAnchoredPosition'](-this['settingsButton']['size']['x']/0x2+0x14,0x50+this['playButton']['size']['y'],'center-middle'),this['playButton']['setScale'](0.75,0.75),this['moregameButton']['setScale'](0.75,0.75),this['settingsButton']['setScale'](0.75,0.75),this['addButtonToArray'](this['playButton']),this['addButtonToArray'](this['settingsButton']),this['moregameButton']&&this['addButtonToArray'](this['moregameButton']);

},'showSettingsPopup':function(){
this['disableAllButtons'](),this['settingsPopup']=ig['game']['spawnEntity'](EntityPopupSettings,0x64,0x64,{
'controller':this
}),this['settingsPopup']['showPopup']();

},'hideSettingsPopup':function(){
this['enableAllbuttons'](),this['settingsPopup']&&this['settingsPopup']['hidePopup']();

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.menu')['requires']('impact.image','game.entities.controllers.controller-menu')['defines'](function(){
LevelMenu={
'entities':[{
'type':'EntityControllerMenu','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.popups.popup-pause')['requires']('game.entities.popups.popup')['defines'](function(){
EntityPopupPause=EntityPopup['extend']({
'name':'Pause','init':function(_0x4edd00,_0x3b3424,_0x5bcd78){
this['parent'](_0x4edd00,_0x3b3424,_0x5bcd78),this['spawnElements']();

},'update':function(){
this['parent']();

},'spawnElements':function(){
this['parent'](),this['title']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'fontSize':0x50,'fontColor':'#202453','text':_STRINGS['Game']['Pause'],'zIndex':this['zIndex']+0x5,'fontStyle':'platnomor'
}),this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2+0xf,this['panel']['anchoredPositionY']+0x1*this['title']['fontSize'],'center-middle'),this['addElementToArray'](this['title']),this['controller']['pauseGame']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.interface.popup-empty')['requires']('impact.entity')['defines'](function(){
EntityPopupEmpty=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/interface/popup-empty.png',0x183,0x67),'size':{
'x':0x183,'y':0x67
},'init':function(_0x3adcda,_0x1d84fd,_0x1758fe){
this['parent'](_0x3adcda,_0x1d84fd,_0x1758fe),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.interface.popup-label')['requires']('impact.entity')['defines'](function(){
EntityPopupLabel=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/interface/popup-label.png',0x1dd,0x6e),'size':{
'x':0x1dd,'y':0x6e
},'init':function(_0x370fda,_0x36e379,_0x583abb){
this['parent'](_0x370fda,_0x36e379,_0x583abb),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.popup-result')['requires']('game.entities.popups.popup','game.entities.buttons.button-replay','game.entities.interface.popup-empty','game.entities.interface.popup-label','game.entities.interface.background')['defines'](function(){
EntityPopupResult=EntityPopup['extend']({
'name':'Result','init':function(_0x3c19f2,_0x39cdb3,_0x12437f){
this['parent'](_0x3c19f2,_0x39cdb3,_0x12437f),this['spawnElements']();

},'update':function(){
this['parent']();

},'spawnElements':function(){
this['parent'](),this['panel']['zIndex']=0x1388,this['iconBgm']['kill'](),this['iconSfx']['kill'](),this['onoffButtonBgm']['kill'](),this['onoffButtonSfx']['kill'](),this['scoreLabel']=ig['game']['spawnEntity'](EntityPopupLabel,0x0,0x0,{
'zIndex':this['panel']['zIndex']+0x3
}),this['bestLabel']=ig['game']['spawnEntity'](EntityPopupLabel,0x0,0x0,{
'zIndex':this['panel']['zIndex']+0x3
}),this['title']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'fontSize':0x50,'fontColor':'#202453','text':_STRINGS['Game']['GameOver'],'zIndex':this['panel']['zIndex']+0x5,'fontStyle':'platnomor'
}),this['scoreText']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'text':_STRINGS['Game']['Score'],'fontColor':'#202453','fontSize':0x3c,'zIndex':this['panel']['zIndex']+0x5,'fontStyle':'platnomor','_alignRight':!0x0
}),this['score']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'text':ig['game']['score'],'fontColor':'#FFFFFF','fontSize':0x4b,'zIndex':this['panel']['zIndex']+0x5,'fontStyle':'platnomor','_alignCenter':!0x0
}),this['bestText']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'text':_STRINGS['Game']['Best'],'fontColor':'#202453','fontSize':0x3c,'zIndex':this['panel']['zIndex']+0x5,'fontStyle':'platnomor','_alignRight':!0x0
});
var _0x5f5be0=this['checkAndGetHighScore'](ig['game']['score']);
this['best']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'text':_0x5f5be0,'fontColor':'#FFFFFF','fontSize':0x4b,'zIndex':this['panel']['zIndex']+0x5,'fontStyle':'platnomor','_alignCenter':!0x0
}),this['replayButton']=ig['game']['spawnEntity'](EntityButtonReplay,this['x'],this['y'],{
'controller':this['controller']
}),this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2-0x5,this['panel']['anchoredPositionY']+this['title']['fontSize'],'center-middle'),this['scoreText']['setAnchoredPosition'](-this['scoreText']['size']['x']/0x2,this['panel']['anchoredPositionY']+0xa0+this['scoreText']['fontSize']/0x2,'center-middle'),this['scoreLabel']['setAnchoredPosition'](-this['scoreLabel']['size']['x']/0x2+0x28,this['panel']['anchoredPositionY']+0xfa,'center-middle'),this['score']['setAnchoredPosition'](-this['score']['size']['x']/0x2,this['panel']['anchoredPositionY']+0xfa+this['score']['fontSize']/0x2,'center-middle'),this['bestText']['setAnchoredPosition'](-this['bestText']['size']['x']/0x2,this['panel']['anchoredPositionY']+0x168+this['bestText']['fontSize']/0x2,'center-middle'),this['bestLabel']['setAnchoredPosition'](-this['bestLabel']['size']['x']/0x2+0x28,this['panel']['anchoredPositionY']+0x1c2,'center-middle'),this['best']['setAnchoredPosition'](-this['best']['size']['x']/0x2,this['panel']['anchoredPositionY']+0x1c2+this['best']['fontSize']/0x2,'center-middle'),this['homeButton']['setAnchoredPosition'](-this['homeButton']['size']['x']/0x2-this['homeButton']['size']['x'],this['panel']['anchoredPositionY']+this['panel']['size']['y']-0xb4,'center-middle'),this['replayButton']['setAnchoredPosition'](-this['replayButton']['size']['x']/0x2+this['replayButton']['size']['x']-0x32,this['panel']['anchoredPositionY']+this['panel']['size']['y']-0xb4,'center-middle'),this['addElementToArray'](this['title']),this['addElementToArray'](this['scoreText']),this['addElementToArray'](this['scoreLabel']),this['addElementToArray'](this['score']),this['addElementToArray'](this['bestText']),this['addElementToArray'](this['bestLabel']),this['addElementToArray'](this['best']),this['addElementToArray'](this['replayButton']),this['replayButton']['setScale'](0.75,0.75),this['scoreLabel']['setScale'](0.75,0.75),this['bestLabel']['setScale'](0.75,0.75);

},'checkAndGetHighScore':function(_0x5f1a85){
var _0x205005=ig['game']['getBestScore']();
return _0x5f1a85>_0x205005&&(ig['game']['setBestScore'](_0x5f1a85),_0x205005=_0x5f1a85),_0x205005;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-pause')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPause=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-pause.png',0x96,0x96),'size':{
'x':0x96,'y':0x96
},'zIndex':0x3e8,'name':'Pause','init':function(_0x179096,_0x428fe9,_0x5ba46f){
this['parent'](_0x179096,_0x428fe9,_0x5ba46f),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'handleClick':function(){
this['controller']['showPausePopup']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.ball-pop')['requires']('impact.entity')['defines'](function(){
EntityBallPop=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/gameplay/animation/ball-anim-strip.png',0x96,0x96),'size':{
'x':0x64,'y':0x64
},'init':function(_0x1b83b2,_0x294cf7,_0x121aa1){
this['parent'](_0x1b83b2,_0x294cf7,_0x121aa1),this['addAnim']('popping',0.03,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7],!0x0),this['pos']['x']-=this['size']['x']/0x4,this['pos']['y']-=this['size']['y']/0x4,this['currentAnim']['angle']=ig['definedFunction']['rotation'](this['angle']),this['setScale'](this['imageScale']/this['size']['x']/(this['animSheet']['width']/(1.5*this['size']['x'])),this['imageScale']/this['size']['y']/(this['animSheet']['height']/(1.5*this['size']['y']))),ig['soundHandler']['sfxPlayer']['play']('ballPop');

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.ball')['requires']('impact.entity','game.entities.gameplay.ball-pop')['defines'](function(){
EntityBall=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/gameplay/ball.png',0x64,0x64),'shadowImage':new ig['Image']('media/graphics/sprites/gameplay/animation/ball-shadow.png'),'size':{
'x':0x64,'y':0x64
},'center':{
'x':0x0,'y':0x0,'r':0x0
},'checkAgainst':ig['Entity']['TYPE']['B'],'type':ig['Entity']['TYPE']['A'],'grav':{
'factor':0x5a,'current':0x0,'jump':0x5dc,'x':0xdc
},'grid':{
'x':0x32,'y':0x32,'max':0x64
},'_firstJump':!0x1,'init':function(_0xd1a2ab,_0x1b6f48,_0x213718){
this['parent'](_0xd1a2ab,_0x1b6f48,_0x213718),this['addAnim']('idle',0x1,[0x0]),ig['input']['bind'](ig['KEY']['SPACE'],'space'),ig['input']['bind'](ig['KEY']['MOUSE1'],'click');

},'update':function(){
this['parent']();

},'draw':function(){
ig['responsive']['drawScaledImage'](this['shadowImage'],this['pos']['x']+0x5,this['pos']['y']+0x5,this['size']['x']/this['shadowImage']['width'],this['size']['x']/this['shadowImage']['height']),this['parent'](),this['center']['r']=this['size']['x']/0x2,this['center']['x']=this['pos']['x']+this['center']['r'],this['center']['y']=this['pos']['y']+this['center']['r'],this['anchorUpdate']();
if(!0x0==this['controller']['_gameStarted']&&!0x1==this['controller']['checkPauseGame']){
this['grav']['current']+=this['grav']['factor']*this['controller']['fpsSpeedAdapter'],this['grid']['y']-=this['grav']['current'];
var _0x4ecd47=this['controller']['lastSide']*_speedModifier*this['grav']['x']*this['controller']['fpsSpeedAdapter'];
!0x0==this['_firstJump']&&(this['grid']['x']+=_0x4ecd47),this['grid']['x']>=this['grid']['max']?this['grid']['x']=this['grid']['max']:0x0>=this['grid']['x']&&(this['grid']['x']=0x0),this['grid']['y']>=this['grid']['max']?this['grid']['y']=this['grid']['max']:0x0>=this['grid']['y']&&(this['grid']['y']=0x0),this['anchorUpdate'](),-0x1==this['controller']['lastSide']?this['pos']['x']+0x2*this['center']['r']>=ig['system']['width']/0x2+this['controller']['screenScale']/0x2-0x2*this['controller']['wallThickness']&&(this['controller']['wallBounce'](0x1),ig['soundHandler']['sfxPlayer']['play']('ballBounce')):0x1==this['controller']['lastSide']&&this['pos']['x']<=ig['system']['width']/0x2-this['controller']['screenScale']/0x2+0x2*this['controller']['wallThickness']&&(this['controller']['wallBounce'](0x1),ig['soundHandler']['sfxPlayer']['play']('ballBounce')),this['angle']-=0xa*_0x4ecd47,this['currentAnim']['angle']=ig['definedFunction']['rotation'](this['angle']),this['jumpInitiated']();

}
},'check':function(_0x2573e2){
if(!0x0==this['controller']['_gameStarted']&&!0x1==this['controller']['checkPauseGame']){
_0x2573e2=new ig['SAT']['Shape']([_0x2573e2['topPoint'],_0x2573e2['leftPoint'],_0x2573e2['rightPoint']]);
var _0x3958c0=new ig['SAT']['Circle']({
'x':this['center']['x'],'y':this['center']['y']
},this['center']['r']);
!0x0==ig['game']['sat']['simpleShapeIntersect'](_0x2573e2,_0x3958c0)&&(this['controller']['gameOver'](),ig['game']['spawnEntity'](EntityBallPop,this['pos']['x'],this['pos']['y'],{
'imageScale':this['controller']['spikeScale'],'angle':this['angle'],'zIndex':this['zIndex']
}),this['controller']['isGameOver']=!0x0,this['kill']());

}
},'anchorUpdate':function(){
this['anchoredPositionX']=this['controller']['screenScale']/0x2-this['center']['r']-this['controller']['screenScale']*(this['grid']['x']/this['grid']['max']),this['anchoredPositionY']=this['controller']['screenScale']/0x2-this['center']['r']-this['controller']['screenScale']*(this['grid']['y']/this['grid']['max']);

},'jumpInitiated':function(){
ig['input']['pressed']('click')?this['controller']['pauseButton']&&!(ig['input']['mouse']['x']>=this['controller']['pauseButton']['pos']['x']&&ig['input']['mouse']['x']<=this['controller']['pauseButton']['pos']['x']+this['controller']['pauseButton']['size']['x']&&ig['input']['mouse']['y']>=this['controller']['pauseButton']['pos']['y']&&ig['input']['mouse']['y']<=this['controller']['pauseButton']['pos']['y']+this['controller']['pauseButton']['size']['y'])&&this['jumpAction']():ig['input']['pressed']('space')&&this['jumpAction']();

},'jumpAction':function(){
!0x0!=this['controller']['inTutorial']&&(ig['soundHandler']['sfxPlayer']['play']('ballBounce'),!0x1==this['_firstJump']&&(this['_firstJump']=!0x0),this['grav']['current']=0.00125*-this['grav']['jump']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.spike')['requires']('impact.entity','plugins.data.vector','game.entities.primary')['defines'](function(){
EntitySpike=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/gameplay/spike.png',0x64,0x64),'size':{
'x':0x64,'y':0x64
},'center':{
'x':0x0,'y':0x0,'r':0x0
},'topPoint':{
'x':0x0,'y':0x0
},'leftPoint':{
'x':0x0,'y':0x0
},'rightPoint':{
'x':0x0,'y':0x0
},'checkAgainst':ig['Entity']['TYPE']['A'],'type':ig['Entity']['TYPE']['B'],'active':!0x1,'init':function(_0xc72c63,_0x4fe578,_0x4732fb){
this['parent'](_0xc72c63,_0x4fe578,_0x4732fb),this['addAnim']('idle',0x1,[0x0]),this['updateSpike'](),this['updateSAT']();

},'updateSpike':function(){
this['currentAnim']['angle']=ig['definedFunction']['rotation'](this['angle']),this['setAnchoredPosition'](this['placeX'],this['placeY'],'center-middle'),this['setScale'](this['controller']['spikeScale']/this['animSheet']['width'],this['controller']['spikeScale']/this['animSheet']['height']);

},'updateSAT':function(){
this['center']['r']=this['size']['x']/0x2,this['center']['x']=this['pos']['x']+this['center']['r'],this['center']['y']=this['pos']['y']+this['center']['r'],this['topPoint']=ig['definedFunction']['rotateCoords'](this['center']['x'],this['center']['y'],this['pos']['x']+this['center']['r'],this['pos']['y'],-this['angle']),this['rightPoint']=ig['definedFunction']['rotateCoords'](this['center']['x'],this['center']['y'],this['pos']['x']+0x2*this['center']['r'],this['pos']['y']+0x2*this['center']['r'],-this['angle']),this['leftPoint']=ig['definedFunction']['rotateCoords'](this['center']['x'],this['center']['y'],this['pos']['x'],this['pos']['y']+0x2*this['center']['r'],-this['angle']);

},'update':function(){
this['parent'](),this['updateSpike'](),this['updateSAT']();

},'draw':function(){
this['parent']();

},'setPosTween':function(_0x1623cc,_0x15b8ba,_0x16ac73,_0x498e4a,_0x169304){
_0x1623cc['tween']({
'anchoredPositionX':_0x15b8ba
},_0x498e4a,{
'onComplete':function(){
this['pos']['x']=_0x15b8ba,this['pos']['y']=_0x16ac73;

}['bind'](_0x1623cc),'delay':_0x169304,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'returnPos':function(){
this['active']=!0x1,this['tween']({
'anchoredPositionX':this['anchoredPositionX']+0x2*this['size']['x']*this['mySide']
},0.1,{
'onComplete':function(){

}['bind'](this),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'moveOut':function(){
this['setPosTween'](this,this['anchoredPositionX']-0x2*this['size']['x']*this['mySide'],this['anchoredPositionY'],0.5/_speedModifier,0x0);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.controller-game')['requires']('game.entities.controllers.controller','game.entities.popups.popup-pause','game.entities.popups.popup-result','game.entities.buttons.button-pause','game.entities.text','game.entities.interface.background','game.entities.gameplay.ball','game.entities.gameplay.spike')['defines'](function(){
EntityControllerGame=EntityController['extend']({
'_currentScore':0x0,'zIndex':-0x64,'_isPauseGame':!0x1,'_isGameOver':!0x1,'_gameStarted':!0x1,'pointer':null,'startTime':0x0,'timeRemain':0x0,'checkPauseGame':!0x1,'bgImage':new ig['Image']('media/graphics/sprites/interface/background.png'),'screenScale':0x0,'fpsSpeedAdapter':0x0,'wallThickness':0xa,'spikeImage':new ig['Image']('media/graphics/sprites/gameplay/spike.png'),'spikeScale':0x0,'spikeResize':0x0,'spikeInterval':0x0,'inTutorial':!0x0,'pattern':-0x1,'lastSide':0x1,'_ball':null,'_spikeTop':[],'_spikeBottom':[],'_spikeLeft':[],'_spikeRight':[],'drawCollisions':!0x1,'init':function(_0x30c79c,_0x1369f7,_0x188384){
this['parent'](_0x30c79c,_0x1369f7,_0x188384),this['size']['x']=this['bgImage']['width'],this['initData'](),this['spawnElements'](),ig['game']['controller']=this,ig['SizeHandler']['inject']({
'reorient':function(){
this['parent'](),ig['game']['controller']['_ball']['anchorUpdate']();

}
});

},'initData':function(){
this['spikeVariables'](),this['showText'](),!0x0==ig['game']['checkTutorial']()&&(this['inTutorial']=!0x1);

},'showText':function(){
this['readyText']=ig['game']['spawnEntity'](EntityText,ig['system']['width']/0x2,ig['system']['height']+0x190,{
'fontSize':0x64,'fontColor':'#3FA1A6','text':_STRINGS['Game']['ready'],'_shadow':!0x1,'fontWeight':'bold','fontStyle':'platnomor'
}),this['setText']=ig['game']['spawnEntity'](EntityText,ig['system']['width']/0x2,ig['system']['height']+0x190,{
'fontSize':0x64,'fontColor':'#3FA1A6','text':_STRINGS['Game']['set'],'_shadow':!0x1,'fontWeight':'bold','fontStyle':'platnomor'
}),this['goText']=ig['game']['spawnEntity'](EntityText,ig['system']['width']/0x2,ig['system']['height']+0x190,{
'fontSize':0x64,'fontColor':'#3FA1A6','text':_STRINGS['Game']['go'],'_shadow':!0x1,'fontWeight':'bold','fontStyle':'platnomor'
}),this['readyText']['setAnchoredPosition'](0x0,0x32,'bottom'),this['setText']['setAnchoredPosition'](0x0,0x32,'bottom'),this['goText']['setAnchoredPosition'](0x0,0x32,'bottom'),this['readyText']['tween']({
'anchoredPositionY':-ig['system']['height']/0x2-this['screenScale']/0x4
},0x1,{
'onComplete':function(_0x53e9de,_0x12ef6b,_0x1746b2){
ig['soundHandler']['sfxPlayer']['play']('sndReady'),_0x53e9de['tween']({
'anchoredPositionY':-ig['system']['height']
},0.5,{
'onComplete':function(_0x2f677c){
_0x2f677c['kill']();

}['bind'](this,_0x53e9de),'delay':0.25,'easing':ig['Tween']['Easing']['Back']['EaseIn']
})['start'](),_0x12ef6b['tween']({
'anchoredPositionY':-ig['system']['height']/0x2-this['screenScale']/0x4
},0x1,{
'onComplete':function(_0x381a25,_0x2221e9){
ig['soundHandler']['sfxPlayer']['play']('sndSet'),_0x381a25['tween']({
'anchoredPositionY':-ig['system']['height']
},0.5,{
'onComplete':function(_0x2c78da){
_0x2c78da['kill']();

}['bind'](this,_0x381a25),'delay':0.25,'easing':ig['Tween']['Easing']['Back']['EaseIn']
})['start'](),_0x2221e9['tween']({
'anchoredPositionY':-ig['system']['height']/0x2-this['screenScale']/0x4
},0x1,{
'onComplete':function(_0x2e5bd5){
ig['soundHandler']['sfxPlayer']['play']('sndGo'),_0x2e5bd5['tween']({
'anchoredPositionY':-ig['system']['height']
},0.5,{
'onComplete':function(_0x2bb58f){
_0x2bb58f['kill'](),this['startGame']();

}['bind'](this,_0x2e5bd5),'delay':0.25,'easing':ig['Tween']['Easing']['Back']['EaseIn']
})['start']();

}['bind'](this,_0x2221e9),'delay':0x0,'easing':ig['Tween']['Easing']['Back']['EaseIn']
})['start']();

}['bind'](this,_0x12ef6b,_0x1746b2),'delay':0x0,'easing':ig['Tween']['Easing']['Back']['EaseIn']
})['start']();

}['bind'](this,this['readyText'],this['setText'],this['goText']),'delay':0x0,'easing':ig['Tween']['Easing']['Back']['EaseIn']
})['start']();

},'setTimeOutStartGame':function(){
0x0<this['timeRemain']&&(this['startTime']=Date['now'](),this['prepStartGame']=setTimeout(this['startGame']['bind'](this),this['timeRemain']));

},'clearTimeOutStartGame':function(){
0x0<this['timeRemain']&&(this['timeRemain']-=Date['now']()-this['startTime'],window['clearTimeout'](this['prepStartGame']));

},'startGame':function(){
this['_gameStarted']=!0x0;

},'update':function(){
this['parent'](),this['fpsSpeedAdapter']=ig['definedFunction']['fpsAdapter'](),!0x0==this['_gameStarted']&&!0x1==this['inTutorial']&&(this['currentScore']['fadeIn']+=0x5*this['fpsSpeedAdapter'],0x1<=this['currentScore']['fadeIn']&&(this['currentScore']['fadeIn']=0x1)),this['spikeVariables'](),this['updateEntities']();

},'spikeVariables':function(){
this['screenScale']=ig['system']['width']>=ig['system']['height']?ig['system']['height']:ig['system']['width'],this['spikeInterval']=_spikeSidePatternInterval,this['spikeResize']=0x348/(_spikeSidePatterns[0x0]['length']*this['spikeImage']['width']*(0x1+this['spikeInterval'])),this['spikeScale']=this['spikeImage']['width']*this['spikeResize']/(0x3e8/this['screenScale']);

},'updateEntities':function(){
for(var _0x3b4c13=0x0;
_0x3b4c13*this['spikeScale']<this['spikeScale']*(0xa/this['spikeResize']);
)_0x3b4c13+=0x1;
for(var _0x4c78eb=0x0;
_0x4c78eb<this['_spikeTop']['length'];
_0x4c78eb+=0x1)this['_spikeTop'][_0x4c78eb]['placeX']=_0x3b4c13*this['spikeScale']/0x2-(_0x4c78eb+0x1)*this['spikeScale'],this['_spikeTop'][_0x4c78eb]['placeY']=-this['screenScale']/0x2-0.2*this['spikeScale'],this['_spikeTop'][_0x4c78eb]['setAnchoredPosition'](this['_spikeTop'][_0x4c78eb]['placeX'],this['_spikeTop'][_0x4c78eb]['placeY'],'center-middle'),this['_spikeTop'][_0x4c78eb]['imageScale']=this['screenScale']/0x3e8*this['_spikeTop'][_0x4c78eb]['size']['x'],this['_spikeTop'][_0x4c78eb]['setScale'](this['_spikeTop'][_0x4c78eb]['imageScale']/this['_spikeTop'][_0x4c78eb]['size']['x'],this['_spikeTop'][_0x4c78eb]['imageScale']/this['_spikeTop'][_0x4c78eb]['size']['y']),this['_spikeTop'][_0x4c78eb]['updateSAT'](),this['_spikeBottom'][_0x4c78eb]['placeX']=_0x3b4c13*this['spikeScale']/0x2-(_0x4c78eb+0x1)*this['spikeScale'],this['_spikeBottom'][_0x4c78eb]['placeY']=this['screenScale']/0x2-0.8*this['spikeScale'],this['_spikeBottom'][_0x4c78eb]['setAnchoredPosition'](this['_spikeBottom'][_0x4c78eb]['placeX'],this['_spikeBottom'][_0x4c78eb]['placeY'],'center-middle'),this['_spikeBottom'][_0x4c78eb]['imageScale']=this['screenScale']/0x3e8*this['_spikeBottom'][_0x4c78eb]['size']['x'],this['_spikeBottom'][_0x4c78eb]['setScale'](this['_spikeBottom'][_0x4c78eb]['imageScale']/this['_spikeBottom'][_0x4c78eb]['size']['x'],this['_spikeBottom'][_0x4c78eb]['imageScale']/this['_spikeBottom'][_0x4c78eb]['size']['y']),this['_spikeBottom'][_0x4c78eb]['updateSAT']();
for(_0x4c78eb=0x0;
_0x4c78eb<this['_spikeRight']['length'];
_0x4c78eb+=0x1)_0x3b4c13=!0x0==this['_spikeRight'][_0x4c78eb]['active']?this['spikeScale']:0x0,this['_spikeRight'][_0x4c78eb]['placeX']=this['screenScale']/0x2+(1.2*this['spikeScale']-0x2*_0x3b4c13),this['_spikeRight'][_0x4c78eb]['placeY']=_spikeSidePatterns[0x0]['length']*this['spikeScale']*(0x1+this['spikeInterval'])/0x2-this['spikeScale']*(0x1+this['spikeInterval']/0x2)-_0x4c78eb*this['spikeScale']*(0x1+this['spikeInterval']),this['_spikeRight'][_0x4c78eb]['setAnchoredPosition'](this['_spikeRight'][_0x4c78eb]['placeX'],this['_spikeRight'][_0x4c78eb]['placeY'],'center-middle'),this['_spikeRight'][_0x4c78eb]['imageScale']=this['screenScale']/0x3e8*this['_spikeRight'][_0x4c78eb]['size']['x'],this['_spikeRight'][_0x4c78eb]['setScale'](this['_spikeRight'][_0x4c78eb]['imageScale']/this['_spikeRight'][_0x4c78eb]['size']['x'],this['_spikeRight'][_0x4c78eb]['imageScale']/this['_spikeRight'][_0x4c78eb]['size']['y']),this['_spikeRight'][_0x4c78eb]['updateSAT'](),_0x3b4c13=!0x0==this['_spikeLeft'][_0x4c78eb]['active']?this['spikeScale']:0x0,this['_spikeLeft'][_0x4c78eb]['placeX']=-this['screenScale']/0x2-(2.2*this['spikeScale']-0x2*_0x3b4c13),this['_spikeLeft'][_0x4c78eb]['placeY']=_spikeSidePatterns[0x0]['length']*this['spikeScale']*(0x1+this['spikeInterval'])/0x2-this['spikeScale']*(0x1+this['spikeInterval']/0x2)-_0x4c78eb*this['spikeScale']*(0x1+this['spikeInterval']),this['_spikeLeft'][_0x4c78eb]['setAnchoredPosition'](this['_spikeLeft'][_0x4c78eb]['placeX'],this['_spikeLeft'][_0x4c78eb]['placeY'],'center-middle'),this['_spikeLeft'][_0x4c78eb]['imageScale']=this['screenScale']/0x3e8*this['_spikeLeft'][_0x4c78eb]['size']['x'],this['_spikeLeft'][_0x4c78eb]['setScale'](this['_spikeLeft'][_0x4c78eb]['imageScale']/this['_spikeLeft'][_0x4c78eb]['size']['x'],this['_spikeLeft'][_0x4c78eb]['imageScale']/this['_spikeLeft'][_0x4c78eb]['size']['y']),this['_spikeLeft'][_0x4c78eb]['updateSAT']();
this['_ball']['setScale'](this['screenScale']/0x3e8*this['_ball']['size']['x']/this['_ball']['size']['x'],this['screenScale']/0x3e8*this['_ball']['size']['y']/this['_ball']['size']['y']),this['_ball']['anchorUpdate'](),this['_ball']['setAnchoredPosition'](this['_ball']['anchoredPositionX'],this['_ball']['anchoredPositionY'],'center-middle');

},'wallBounce':function(_0x4eb8d0){
this['_currentScore']+=_0x4eb8d0,0x1==this['lastSide']?(this['checkSpikes'](this['_spikeRight'],this['_spikeLeft']),this['lastSide']=-0x1):(this['checkSpikes'](this['_spikeLeft'],this['_spikeRight']),this['lastSide']=0x1);

},'draw':function(){
this['size']['x']=this['screenScale']/this['bgImage']['width'],this['size']['y']=this['screenScale']/this['bgImage']['height'],ig['responsive']['drawScaledImage'](this['bgImage'],ig['system']['width']/0x2-this['screenScale']/0x2,ig['system']['height']/0x2-this['screenScale']/0x2,this['size']['x'],this['size']['y'],0x0,0x0);

},'spawnElements':function(){
this['bg']=ig['game']['spawnEntity'](EntityBackground,0x0,0x0,{
'zIndex':this['zIndex']-0x64,'controller':this
}),this['currentScore']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'fontSize':0x8c,'fontColor':'#3FA1A6','text':'00','zIndex':this['zIndex']+0xc8,'fontStyle':'platnomor','_shadow':!0x1,'_alignCenter':!0x0,'fontWeight':0x1,'controller':this,'fadeIn':0x0,'cover':new ig['Image']('media/graphics/sprites/interface/cover.png'),'cover1':new ig['Image']('media/graphics/sprites/interface/cover-1.png'),'cover2':new ig['Image']('media/graphics/sprites/interface/cover-2.png'),'cover3':new ig['Image']('media/graphics/sprites/interface/cover-3.png'),'cover4':new ig['Image']('media/graphics/sprites/interface/cover-4.png'),'draw':function(){
var _0x4ff99b=document['getElementById']('canvas')['getContext']('2d');
_0x4ff99b['beginPath'](),_0x4ff99b['arc'](this['pos']['x'],this['pos']['y']-0x5,this['fontSize'],0x0,0x2*Math['PI'],!0x1),_0x4ff99b['globalAlpha']=0.2,_0x4ff99b['fillStyle']='white',_0x4ff99b['fill'](),_0x4ff99b['globalAlpha']=this['fadeIn'],'undefined'==typeof wm&&(_0x4ff99b['fillStyle']=this['fontColor'],_0x4ff99b['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],this['text']=0xa>this['controller']['_currentScore']?'0'+this['controller']['_currentScore']:this['controller']['_currentScore'],_0x4ff99b['fillText'](this['text'],this['pos']['x']-ig['system']['context']['measureText'](this['text'])['width']/0x2,this['pos']['y']+0.35*this['fontSize'])),_0x4ff99b['globalAlpha']=0x1,ig['system']['width']!=ig['system']['height']&&(ig['system']['width']>ig['system']['height']?(ig['definedFunction']['drawRect'](ig['system']['width']/0x2+this['controller']['screenScale']/0x2,0x0,ig['system']['width']/0x2-this['controller']['screenScale']/0x2,ig['system']['height'],0x1,'#95F3D3',0x1,!0x0),ig['definedFunction']['drawRect'](0x0,0x0,ig['system']['width']/0x2-this['controller']['screenScale']/0x2,ig['system']['height'],0x1,'#95F3D3',0x1,!0x0)):(ig['definedFunction']['drawRect'](0x0,0x0,ig['system']['width'],ig['system']['height']/0x2-this['controller']['screenScale']/0x2,0x1,'#95F3D3',0x1,!0x0),ig['definedFunction']['drawRect'](0x0,ig['system']['height']/0x2+this['controller']['screenScale']/0x2,ig['system']['width'],ig['system']['height']/0x2-this['controller']['screenScale']/0x2,0x1,'#95F3D3',0x1,!0x0))),ig['definedFunction']['drawRect'](ig['system']['width']/0x2-this['controller']['screenScale']/0x2+0.5*this['controller']['wallThickness'],ig['system']['height']/0x2-this['controller']['screenScale']/0x2+0.5*this['controller']['wallThickness'],this['controller']['screenScale']-this['controller']['wallThickness'],this['controller']['screenScale']-this['controller']['wallThickness'],this['controller']['wallThickness'],'#3FA1A6'),ig['definedFunction']['drawRect'](ig['system']['width']/0x2-this['controller']['screenScale']/0x2+1.5*this['controller']['wallThickness'],ig['system']['height']/0x2-this['controller']['screenScale']/0x2+1.5*this['controller']['wallThickness'],this['controller']['screenScale']-0x3*this['controller']['wallThickness'],this['controller']['screenScale']-0x3*this['controller']['wallThickness'],this['controller']['wallThickness'],'#FFFFFF');

}
}),this['pauseButton']=ig['game']['spawnEntity'](EntityButtonPause,this['x'],this['y'],{
'controller':this,'zIndex':this['zIndex']+0x3e8
}),this['bg']['setAnchoredPosition'](-this['bg']['size']['x']/0x2,-this['bg']['size']['y']/0x2,'center-middle'),this['currentScore']['setAnchoredPosition'](0x0,0x0,'center-middle'),this['pauseButton']['setAnchoredPosition'](-this['pauseButton']['size']['x']/0x2-0x3c,0x14,'top-right'),this['pauseButton']['setScale'](0.75,0.75),this['addButtonToArray'](this['pauseButton']);
for(var _0x595653=0x0;
_0x595653*this['spikeScale']<this['spikeScale']*(0xa/this['spikeResize']);
)_0x595653+=0x1;
for(var _0x3b3e11=0x1;
_0x3b3e11<_0x595653+0x1;
_0x3b3e11+=0x1){
var _0x27680f=ig['game']['spawnEntity'](EntitySpike,0x0,0x0,{
'placeX':_0x595653*this['spikeScale']/0x2-_0x3b3e11*this['spikeScale'],'placeY':-this['screenScale']/0x2-0.2*this['spikeScale'],'angle':0xb4,'controller':this,'mySide':0x0
});
this['_spikeTop']['push'](_0x27680f),_0x27680f=ig['game']['spawnEntity'](EntitySpike,0x0,0x0,{
'placeX':_0x595653*this['spikeScale']/0x2-_0x3b3e11*this['spikeScale'],'placeY':this['screenScale']/0x2-0.8*this['spikeScale'],'angle':0x0,'controller':this,'mySide':0x0
}),this['_spikeBottom']['push'](_0x27680f);

}for(_0x3b3e11=0x0;
_0x3b3e11<_spikeSidePatterns[0x0]['length'];
_0x3b3e11+=0x1)_0x27680f=ig['game']['spawnEntity'](EntitySpike,0x0,0x0,{
'placeX':this['screenScale']/0x2+1.2*this['spikeScale'],'placeY':_spikeSidePatterns[0x0]['length']*this['spikeScale']*(0x1+this['spikeInterval'])/0x2-this['spikeScale']*(0x1+this['spikeInterval']/0x2)-_0x3b3e11*this['spikeScale']*(0x1+this['spikeInterval']),'angle':0x10e,'controller':this,'mySide':0x1
}),this['_spikeRight']['push'](_0x27680f),_0x27680f=ig['game']['spawnEntity'](EntitySpike,0x0,0x0,{
'placeX':-this['screenScale']/0x2-2.2*this['spikeScale'],'placeY':_spikeSidePatterns[0x0]['length']*this['spikeScale']*(0x1+this['spikeInterval'])/0x2-this['spikeScale']*(0x1+this['spikeInterval']/0x2)-_0x3b3e11*this['spikeScale']*(0x1+this['spikeInterval']),'angle':0x5a,'controller':this,'mySide':-0x1
}),this['_spikeLeft']['push'](_0x27680f);
this['_ball']=ig['game']['spawnEntity'](EntityBall,0x0,0x0,{
'angle':0x0,'controller':this,'zIndex':this['zIndex']+0xc8
}),this['_ball']['setAnchoredPosition'](-this['_ball']['size']['x']/0x2,-this['_ball']['size']['y']/0x2,'center-middle'),this['checkSpikes'](this['_spikeLeft'],this['_spikeRight']);

},'tweenShow':function(_0x2a5263){
_0x2a5263['tween']({
'fontSize':0x64
},0.35,{
'onComplete':function(){
_0x2a5263['tween']({
'fontSize':0x1
},0.5,{
'onComplete':function(){
_0x2a5263['kill']();

}['bind'](_0x2a5263),'delay':0x1,'easing':ig['Tween']['Easing']['Back']['EaseIn']
})['start']();

}['bind'](_0x2a5263),'delay':0x0,'easing':ig['Tween']['Easing']['Back']['EaseIn']
})['start']();

},'makeBlur':function(_0x268c0c,_0x41f842,_0xcc57e6){
_0x268c0c['tween']({
'globalAlpha':0x0
},_0x41f842,{
'onUpdate':function(){
_0x268c0c['globalAlpha']=this['globalAlpha'];

}['bind'](_0x268c0c),'onComplete':function(){
_0x268c0c['kill']();

}['bind'](_0x268c0c),'delay':_0xcc57e6,'easing':ig['Tween']['Easing']['Back']['EaseIn']
})['start']();

},'gameOver':function(){
ig['game']['score']=this['_currentScore'],this['showGameOverPopup']();

},'showGameOverPopup':function(){
this['checkPauseGame']=!0x0,this['gameOverPopup']=ig['game']['spawnEntity'](EntityPopupResult,0x64,0x64,{
'controller':this,'zIndex':0xf423f
}),this['gameOverPopup']['showPopup'](),this['disableAllButtons'](),this['clearTimeOutStartGame']();

},'hideGameOverPopup':function(){
this['checkPauseGame']=!0x1,this['enableAllbuttons'](),this['setTimeOutStartGame']();

},'showPausePopup':function(){
this['pausePopup']=ig['game']['spawnEntity'](EntityPopupPause,0x64,0x64,{
'controller':this,'zIndex':0xf423f
}),this['pausePopup']['showPopup'](),this['disableAllButtons'](),this['clearTimeOutStartGame'](),this['readyText']&&this['readyText']['pauseTweens'](),this['setText']&&this['setText']['pauseTweens'](),this['goText']&&this['goText']['pauseTweens']();

},'hidePausePopup':function(){
this['enableAllbuttons'](),this['pausePopup']&&this['pausePopup']['hidePopup'](),this['setTimeOutStartGame'](),this['readyText']&&this['readyText']['resumeTweens'](),this['setText']&&this['setText']['resumeTweens'](),this['goText']&&this['goText']['resumeTweens']();

},'pauseGame':function(){

},'resumeGame':function(){

},'checkSpikes':function(_0x323af0,_0xef34df){
this['pattern']>_spikeSidePatterns['length']-0x2?(this['pattern']-=0x14,_speedModifier+=_speedIncrement):this['pattern']+=0x1;
for(var _0x4d54c2=0x0,_0x10a7cc=0x0;
_0x10a7cc<_0x323af0['length'];
_0x10a7cc++)_0x4d54c2=_0x323af0['length']-0x1-_0x10a7cc,0x1==_spikeSidePatterns[this['pattern']][_0x10a7cc]&&(_0x323af0[_0x4d54c2]['active']=!0x0,_0x323af0[_0x4d54c2]['moveOut']()),!0x0==_0xef34df[_0x4d54c2]['active']&&(_0xef34df[_0x4d54c2]['active']=!0x1,_0xef34df[_0x4d54c2]['returnPos']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-skip')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSkip=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-skip.png',0x96,0x96),'size':{
'x':0x96,'y':0x96
},'zIndex':0x3e8,'name':'Pause','init':function(_0x2afa24,_0x2bbe06,_0x3064de){
this['parent'](_0x2afa24,_0x2bbe06,_0x3064de),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'handleClick':function(){
ig['game']['save']('tutorialDone',!0x0),ig['game']['director']['jumpTo'](LevelGame);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-next')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonNext=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button-next.png',0x96,0x96),'size':{
'x':0x96,'y':0x96
},'init':function(_0x213511,_0x3923a5,_0x4501be){
this['parent'](_0x213511,_0x3923a5,_0x4501be),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent'](),this['setAnchoredPosition'](-this['size']['x']/0x2,this['controller']['mainGame']['screenScale']/0x4+this['size']['y']/0x2,'center-middle'),this['setScale'](0.75,0.75);

},'handleClick':function(){
this['controller']['tutorial_click'][this['clickNumber']]=!0x0,this['controller']['clickTime']['reset'](),this['controller']['mainGame']['inTutorial']=!0x1,this['controller']['messageText']['kill'](),this['controller']['nextButton']=null,this['controller']['mainGame']['checkPauseGame']=this['pauseGame'],!0x0==this['allowJump']&&this['controller']['mainGame']['_ball']['jumpAction'](),this['kill']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.controller-tutorial')['requires']('game.entities.controllers.controller','game.entities.controllers.controller-game','game.entities.buttons.button-skip','game.entities.buttons.button-next')['defines'](function(){
EntityControllerTutorial=EntityController['extend']({
'init':function(_0x4d516e,_0x336de9,_0x4ddaf6){
this['parent'](_0x4d516e,_0x336de9,_0x4ddaf6),this['mainGame']=ig['game']['spawnEntity'](EntityControllerGame,0x0,0x0,{

}),this['initTutorial'](),ig['input']['bind'](ig['KEY']['SPACE'],'space'),ig['input']['bind'](ig['KEY']['MOUSE1'],'click'),this['clickTime']=new ig['Timer'](),this['clickTime']['pause'](),this['timerMax']=0x1,this['messageText']=this['nextButton']=null,this['tutorial_click']=[0x0,0x0,0x0,0x0];

},'initTutorial':function(){
for(var _0x241687=0x0;
_0x241687<ig['game']['entities']['length'];
_0x241687++)if('Pause'==ig['game']['entities'][_0x241687]['name']){
ig['game']['entities'][_0x241687]['kill'](),this['skipButton']=ig['game']['spawnEntity'](EntityButtonSkip,this['x'],this['y'],{
'controller':this,'zIndex':this['zIndex']+0x3e8
}),this['skipButton']['setAnchoredPosition'](-this['skipButton']['size']['x']/0x2-0x3c,0x14,'top-right'),this['skipButton']['setScale'](0.75,0.75),this['addButtonToArray'](this['skipButton']),this['mainGame']['pauseButton']=this['skipButton'];
break;

}this['mainGame']['readyText']['kill'](),this['mainGame']['setText']['kill'](),this['mainGame']['goText']['kill'](),this['mainGame']['startGame']();

},'update':function(){
this['parent'](),this['mainGame']['_ball']&&(0x0==this['tutorial_click'][0x0]?this['mainGame']['_ball']['center']['y']>=ig['system']['height']/0x2+0x2*this['mainGame']['_ball']['center']['r']&&(!0x1==this['mainGame']['checkPauseGame']?(this['clickTime']['unpause'](),this['mainGame']['checkPauseGame']=!0x0,this['mainGame']['_ball']['center']['y']=ig['system']['height']/0x2+0x2*this['mainGame']['_ball']['center']['r'],this['messageText']=ig['game']['spawnEntity'](EntityText,ig['system']['width']/0x2,ig['system']['height']/0x2+this['mainGame']['screenScale']/0x4,{
'fontSize':0x32,'fontColor':'#3FA1A6','text':_STRINGS['Tutorial']['jump'],'_shadow':!0x1,'fontWeight':'bold','fontStyle':'platnomor','controller':this['mainGame'],'update':function(){
this['pos']['x']=ig['system']['width']/0x2,this['pos']['y']=ig['system']['height']/0x2+this['controller']['screenScale']/0x4;

}
})):null==this['nextButton']&&Math['round'](this['clickTime']['delta']())==this['timerMax']&&(this['nextButton']=ig['game']['spawnEntity'](EntityButtonNext,-0xc8,-0xc8,{
'controller':this,'clickNumber':0x0,'allowJump':!0x0,'pauseGame':!0x1
}))):0x0==this['tutorial_click'][0x1]?this['mainGame']['_ball']['center']['x']<=ig['system']['width']/0x2-0x3*this['mainGame']['_ball']['center']['r']&&(!0x1==this['mainGame']['checkPauseGame']?(this['clickTime']['unpause'](),this['mainGame']['checkPauseGame']=!0x0,this['mainGame']['inTutorial']=!0x0,this['messageText']=ig['game']['spawnEntity'](EntityText,ig['system']['width']/0x2,ig['system']['height']/0x2+this['mainGame']['screenScale']/0x4,{
'fontSize':0x32,'fontColor':'#3FA1A6','text':_STRINGS['Tutorial']['avoid'],'_shadow':!0x1,'fontWeight':'bold','fontStyle':'platnomor','controller':this['mainGame'],'update':function(){
this['pos']['x']=ig['system']['width']/0x2,this['pos']['y']=ig['system']['height']/0x2+this['controller']['screenScale']/0x4;

}
})):null==this['nextButton']&&Math['round'](this['clickTime']['delta']())==this['timerMax']&&(this['nextButton']=ig['game']['spawnEntity'](EntityButtonNext,-0xc8,-0xc8,{
'controller':this,'clickNumber':0x1,'allowJump':!0x1,'pauseGame':!0x1
}))):0x0==this['tutorial_click'][0x2]?this['mainGame']['_ball']['center']['x']<=ig['system']['width']/0x2-0x4*this['mainGame']['_ball']['center']['r']&&(!0x1==this['mainGame']['checkPauseGame']?(this['clickTime']['unpause'](),this['mainGame']['checkPauseGame']=!0x0,this['mainGame']['inTutorial']=!0x0,this['messageText']=ig['game']['spawnEntity'](EntityText,ig['system']['width']/0x2,ig['system']['height']/0x2+this['mainGame']['screenScale']/0x4,{
'fontSize':0x32,'fontColor':'#3FA1A6','text':_STRINGS['Tutorial']['score'],'_shadow':!0x1,'fontWeight':'bold','fontStyle':'platnomor','controller':this['mainGame'],'update':function(){
this['pos']['x']=ig['system']['width']/0x2,this['pos']['y']=ig['system']['height']/0x2+this['controller']['screenScale']/0x4;

}
})):null==this['nextButton']&&Math['round'](this['clickTime']['delta']())==this['timerMax']&&(this['nextButton']=ig['game']['spawnEntity'](EntityButtonNext,-0xc8,-0xc8,{
'controller':this,'clickNumber':0x2,'allowJump':!0x1,'pauseGame':!0x1
}))):0x0==this['tutorial_click'][0x3]?!0x1==this['mainGame']['checkPauseGame']?(this['clickTime']['unpause'](),this['mainGame']['checkPauseGame']=!0x0,this['mainGame']['inTutorial']=!0x0,this['messageText']=ig['game']['spawnEntity'](EntityText,ig['system']['width']/0x2,ig['system']['height']/0x2+this['mainGame']['screenScale']/0x4,{
'fontSize':0x32,'fontColor':'#3FA1A6','text':_STRINGS['Tutorial']['end'],'_shadow':!0x1,'fontWeight':'bold','fontStyle':'platnomor','controller':this['mainGame'],'update':function(){
this['pos']['x']=ig['system']['width']/0x2,this['pos']['y']=ig['system']['height']/0x2+this['controller']['screenScale']/0x4;

}
})):null==this['nextButton']&&Math['round'](this['clickTime']['delta']())==this['timerMax']&&(this['nextButton']=ig['game']['spawnEntity'](EntityButtonNext,-0xc8,-0xc8,{
'controller':this,'clickNumber':0x3,'allowJump':!0x1,'pauseGame':!0x1
})):(ig['game']['save']('tutorialDone',!0x0),ig['game']['director']['jumpTo'](LevelGame)));

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.tutorial')['requires']('impact.image','game.entities.controllers.controller-tutorial')['defines'](function(){
LevelTutorial={
'entities':[{
'type':'EntityControllerTutorial','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.levels.game')['requires']('impact.image','game.entities.controllers.controller-game')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityControllerGame','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.scale','plugins.math.sat','game.logics.defined','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.menu','game.levels.tutorial','game.levels.game')['defines'](function(){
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
'name':'MJS-Soccer-and-Spikes','version':'1.0.0','frameworkVersion':'1.1.2','sessionData':{

},'io':null,'paused':![],'difficulty':'normal','tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupStorageManager'](),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['finalize'](),this['sat']=new ig['SAT']();

},'initData':function(){
return this['sessionData']={
'sound':0x1,'music':0x1,'level':0x1,'score':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x548b46=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x548b46,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x548b46);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x106044){
console['log'](_0x106044);

}
},'showDebugMenu':function(){
ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelTutorial,LevelGame]):this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelTutorial,LevelGame]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x1f31c6){
console['log'](_0x1f31c6),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);
(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled'])&&this['spawnEntity'](EntityPointerSelector,0x32,0x32),ig['soundHandler']['bgmPlayer']['volume'](this['getMusicVolume']()),ig['soundHandler']['sfxPlayer']['volume'](this['getSoundVolume']());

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

},'checkTutorial':function(_0xb5bf90){
var _0x34d85a=ig['game']['load']('tutorialDone');
if(_0x34d85a==null)_0x34d85a=0x0;
return _0x34d85a;

},'setSoundVolume':function(_0xdb4f5e){
ig['game']['save']('soundInGame',_0xdb4f5e);

},'getSoundVolume':function(){
var _0x52269f=ig['game']['load']('soundInGame');
if(_0x52269f==null)_0x52269f=0x1;
return _0x52269f;

},'setMusicVolume':function(_0x3caeeb){
ig['game']['save']('musicInGame',_0x3caeeb);

},'getMusicVolume':function(){
var _0x406dd9=ig['game']['load']('musicInGame');
if(_0x406dd9==null)_0x406dd9=0x1;
return _0x406dd9;

},'setBestScore':function(_0x399e07){
ig['game']['save']('bestScore',_0x399e07);

},'getBestScore':function(){
var _0x2f8ccc=ig['game']['load']('bestScore');
if(_0x2f8ccc==null)_0x2f8ccc=0x0;
return _0x2f8ccc;

},'showOverlay':function(_0x5d4576){
for(i=0x0;
i<_0x5d4576['length'];
i++){
if($('#'+_0x5d4576[i]))$('#'+_0x5d4576[i])['show']();
if(document['getElementById'](_0x5d4576[i]))document['getElementById'](_0x5d4576[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x41fb0d){
for(i=0x0;
i<_0x41fb0d['length'];
i++){
if($('#'+_0x41fb0d[i]))$('#'+_0x41fb0d[i])['hide']();
if(document['getElementById'](_0x41fb0d[i]))document['getElementById'](_0x41fb0d[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x2af4e7=0x0;
_0x2af4e7<this['entities']['length'];
_0x2af4e7++){
this['entities'][_0x2af4e7]['ignorePause']&&this['entities'][_0x2af4e7]['update']();

}
},'checkWhilePaused':function(){
var _0x53cda3={

};
for(var _0x10683f=0x0;
_0x10683f<this['entities']['length'];
_0x10683f++){
var _0x5228b4=this['entities'][_0x10683f];
if(_0x5228b4['ignorePause']){
if(_0x5228b4['type']==ig['Entity']['TYPE']['NONE']&&_0x5228b4['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x5228b4['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x5874f3={

},_0x13e3b2=Math['floor'](_0x5228b4['pos']['x']/this['cellSize']),_0x199e55=Math['floor'](_0x5228b4['pos']['y']/this['cellSize']),_0x514986=Math['floor']((_0x5228b4['pos']['x']+_0x5228b4['size']['x'])/this['cellSize'])+0x1,_0x14caea=Math['floor']((_0x5228b4['pos']['y']+_0x5228b4['size']['y'])/this['cellSize'])+0x1;
for(var _0x56dae9=_0x13e3b2;
_0x56dae9<_0x514986;
_0x56dae9++){
for(var _0x2dfa70=_0x199e55;
_0x2dfa70<_0x14caea;
_0x2dfa70++){
if(!_0x53cda3[_0x56dae9])_0x53cda3[_0x56dae9]={

},_0x53cda3[_0x56dae9][_0x2dfa70]=[_0x5228b4];
else{
if(!_0x53cda3[_0x56dae9][_0x2dfa70])_0x53cda3[_0x56dae9][_0x2dfa70]=[_0x5228b4];
else{
var _0x129efb=_0x53cda3[_0x56dae9][_0x2dfa70];
for(var _0x18ebfe=0x0;
_0x18ebfe<_0x129efb['length'];
_0x18ebfe++){
_0x5228b4['touches'](_0x129efb[_0x18ebfe])&&!_0x5874f3[_0x129efb[_0x18ebfe]['id']]&&(_0x5874f3[_0x129efb[_0x18ebfe]['id']]=!![],ig['Entity']['checkPair'](_0x5228b4,_0x129efb[_0x18ebfe]));

}_0x129efb['push'](_0x5228b4);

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
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#'+_['___']+_['___']+_['___']+_['___']+_['___']+_['___']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['$___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x47a1e6,_0x55c691,_0x43c122){
var _0x97019a=_0x47a1e6['canvas'];
_0x47a1e6['clearRect'](0x0,0x0,_0x55c691,_0x43c122),_0x97019a['style']['display']='none',_0x97019a['offsetHeight'],_0x97019a['style']['display']='inherit';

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
},'debugCL':function(_0x5b4d8d){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x5b4d8d)):(this['debug']['length']<0x32?this['debug']['push'](_0x5b4d8d):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x5b4d8d)),this['debugLine']++),console['log'](_0x5b4d8d);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'drawVersion':function(){
if(typeof _SETTINGS['Versioning']!=='undefined'&&_SETTINGS['Versioning']!==null){
if(_SETTINGS['Versioning']['DrawVersion']){
var _0x8e4cd0=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x8e4cd0['save'](),_0x8e4cd0['textBaseline']='bottom',_0x8e4cd0['textAlign']='left',_0x8e4cd0['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x8e4cd0['fillStyle']=fillStyle||'#ffffff',_0x8e4cd0['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x8e4cd0['restore']();

}
}
}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x576a73=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x576a73,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x576a73,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
