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
'Map1':'SEA\x20ZONE','Map2':'DESERT\x20ZONE','Map3':'ROCK\x20FIELD\x20ZONE','Map4':'TYPHOON\x20ZONE','Map5':'TIME\x20MODE','Unlock':'Land\x20?\x20planes\x20to\x20unlock\x20this\x20zone.','Unlock2':'You\x20have\x20unlocked\x20?\x20new\x20zone*:','TapToContinue':'Tap\x20to\x20continue!','Landed':'Landed:\x20','Score':'Score','Best':'Best','Settings':'SETTINGS','GameOver':'GAME\x20OVER','Pause':'PAUSE','Complete':'COMPLETE','MapSelect':'ZONE\x20SELECT'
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
var _0x4522b0=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x148af7=_0x4522b0['MobileAdInGamePreroll'],_0x11d92d=_0x148af7+_0x4522b0['MobileAdInGamePreroll2'],_0x4522b0=_0x11d92d+_0x4522b0['MobileAdInGamePreroll3'],_0x96456b=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x96456b),_0x96456b<=_0x148af7?this['selectedOverlayName']='MobileAdInGamePreroll':_0x96456b<=_0x11d92d?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x96456b<=_0x4522b0&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x7107ea){
var _0x575fab=_0x7107ea,_0x4ff725=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x575fab+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x575fab--,0x0>_0x575fab&&(clearInterval(_0x4ff725),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x67beb6=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x3b2123=_0x67beb6['MobileAdInGameHeader'],_0x4de721=_0x3b2123+_0x67beb6['MobileAdInGameHeader2'],_0x67beb6=_0x4de721+_0x67beb6['MobileAdInGameHeader3'],_0xef3fa6=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0xef3fa6),_0xef3fa6<=_0x3b2123?this['selectedOverlayName']='MobileAdInGameHeader':_0xef3fa6<=_0x4de721?this['selectedOverlayName']='MobileAdInGameHeader2':_0xef3fa6<=_0x67beb6&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x17edc6){
var _0x5b3d6c=setInterval(function(){
_0x17edc6--,0x0>_0x17edc6&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x5b3d6c));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x9ae144=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x216725=_0x9ae144['MobileAdInGameFooter'],_0x57f3b2=_0x216725+_0x9ae144['MobileAdInGameFooter2'],_0x9ae144=_0x57f3b2+_0x9ae144['MobileAdInGameFooter3'],_0x19cdf2=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x19cdf2),_0x19cdf2<=_0x216725?this['selectedOverlayName']='MobileAdInGameFooter':_0x19cdf2<=_0x57f3b2?this['selectedOverlayName']='MobileAdInGameFooter2':_0x19cdf2<=_0x9ae144&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0xd1dccb){
var _0x57a333=setInterval(function(){
_0xd1dccb--,0x0>_0xd1dccb&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x57a333));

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
var _0x58c7b4=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x376dfa=_0x58c7b4['MobileAdInGameEnd'],_0x4c072e=_0x376dfa+_0x58c7b4['MobileAdInGameEnd2'],_0x58c7b4=_0x4c072e+_0x58c7b4['MobileAdInGameEnd3'],_0x1cfe86=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x1cfe86),_0x1cfe86<=_0x376dfa?this['selectedOverlayName']='MobileAdInGameEnd':_0x1cfe86<=_0x4c072e?this['selectedOverlayName']='MobileAdInGameEnd2':_0x1cfe86<=_0x58c7b4&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x5425a5){
var _0x81d8b0=_0x5425a5,_0x5d8903=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x81d8b0+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x81d8b0--,0x0>_0x81d8b0&&(clearInterval(_0x5d8903),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x260400,_0xfb991c){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x260400['document']?_0xfb991c(_0x260400,!0x0):function(_0x1fab20){
if(!_0x1fab20['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0xfb991c(_0x1fab20);

}:_0xfb991c(_0x260400);

}('undefined'!=typeof window?window:this,function(_0x5e5943,_0x43d093){
function _0x3147eb(_0x519a2a,_0x1ced7b){
_0x1ced7b=_0x1ced7b||_0x17783b;
var _0x4ea529=_0x1ced7b['createElement']('script');
_0x4ea529['text']=_0x519a2a,_0x1ced7b['head']['appendChild'](_0x4ea529)['parentNode']['removeChild'](_0x4ea529);

}function _0x5e8ff6(_0x2635ef){
var _0x413004=!!_0x2635ef&&'length'in _0x2635ef&&_0x2635ef['length'],_0x5ae850=_0x312326['type'](_0x2635ef);
return'function'!==_0x5ae850&&!_0x312326['isWindow'](_0x2635ef)&&('array'===_0x5ae850||0x0===_0x413004||'number'==typeof _0x413004&&0x0<_0x413004&&_0x413004-0x1 in _0x2635ef);

}function _0x478521(_0x55f980,_0x48a7df){
return _0x55f980['nodeName']&&_0x55f980['nodeName']['toLowerCase']()===_0x48a7df['toLowerCase']();

}function _0x10f131(_0x1a94a3,_0x455bb2,_0x5960bd){
return _0x312326['isFunction'](_0x455bb2)?_0x312326['grep'](_0x1a94a3,function(_0x26e2a7,_0x1cd99f){
return!!_0x455bb2['call'](_0x26e2a7,_0x1cd99f,_0x26e2a7)!==_0x5960bd;

}):_0x455bb2['nodeType']?_0x312326['grep'](_0x1a94a3,function(_0x54a768){
return _0x54a768===_0x455bb2!==_0x5960bd;

}):'string'!=typeof _0x455bb2?_0x312326['grep'](_0x1a94a3,function(_0x15f107){
return-0x1<_0xc4ee9e['call'](_0x455bb2,_0x15f107)!==_0x5960bd;

}):_0x2be354['test'](_0x455bb2)?_0x312326['filter'](_0x455bb2,_0x1a94a3,_0x5960bd):(_0x455bb2=_0x312326['filter'](_0x455bb2,_0x1a94a3),_0x312326['grep'](_0x1a94a3,function(_0x317140){
return-0x1<_0xc4ee9e['call'](_0x455bb2,_0x317140)!==_0x5960bd&&0x1===_0x317140['nodeType'];

}));

}function _0x4a5f6d(_0x3b74f6,_0x4f75e9){
for(;
(_0x3b74f6=_0x3b74f6[_0x4f75e9])&&0x1!==_0x3b74f6['nodeType'];
);
return _0x3b74f6;

}function _0x4b76ff(_0x1eb4ef){
return _0x1eb4ef;

}function _0x52151f(_0x4944d1){
throw _0x4944d1;

}function _0x31adfc(_0x3357ad,_0x3e6d0e,_0x344911,_0x5502e9){
var _0x51e47d;
try{
_0x3357ad&&_0x312326['isFunction'](_0x51e47d=_0x3357ad['promise'])?_0x51e47d['call'](_0x3357ad)['done'](_0x3e6d0e)['fail'](_0x344911):_0x3357ad&&_0x312326['isFunction'](_0x51e47d=_0x3357ad['then'])?_0x51e47d['call'](_0x3357ad,_0x3e6d0e,_0x344911):_0x3e6d0e['apply'](void 0x0,[_0x3357ad]['slice'](_0x5502e9));

}catch(_0x3fcba6){
_0x344911['apply'](void 0x0,[_0x3fcba6]);

}
}function _0x584e17(){
_0x17783b['removeEventListener']('DOMContentLoaded',_0x584e17),_0x5e5943['removeEventListener']('load',_0x584e17),_0x312326['ready']();

}function _0x366ced(){
this['expando']=_0x312326['expando']+_0x366ced['uid']++;

}function _0x2a3153(_0x19163f,_0x2b5150,_0x40f856){
var _0x54e854;
if(void 0x0===_0x40f856&&0x1===_0x19163f['nodeType']){
if(_0x54e854='data-'+_0x2b5150['replace'](_0x367476,'-$&')['toLowerCase'](),_0x40f856=_0x19163f['getAttribute'](_0x54e854),'string'==typeof _0x40f856){
try{
_0x40f856='true'===_0x40f856||'false'!==_0x40f856&&('null'===_0x40f856?null:_0x40f856===+_0x40f856+''?+_0x40f856:_0x31b9bb['test'](_0x40f856)?JSON['parse'](_0x40f856):_0x40f856);

}catch(_0x16f8b8){

}_0x569983['set'](_0x19163f,_0x2b5150,_0x40f856);

}else _0x40f856=void 0x0;

}return _0x40f856;

}function _0xd671d7(_0x3a1add,_0x3515f9,_0x2a94b7,_0x4a9df3){
var _0x5e065b,_0x13c2e9=0x1,_0x29fd7b=0x14,_0x3815cd=_0x4a9df3?function(){
return _0x4a9df3['cur']();

}:function(){
return _0x312326['css'](_0x3a1add,_0x3515f9,'');

},_0x5159c0=_0x3815cd(),_0x54afc8=_0x2a94b7&&_0x2a94b7[0x3]||(_0x312326['cssNumber'][_0x3515f9]?'':'px'),_0x41d872=(_0x312326['cssNumber'][_0x3515f9]||'px'!==_0x54afc8&&+_0x5159c0)&&_0x367103['exec'](_0x312326['css'](_0x3a1add,_0x3515f9));
if(_0x41d872&&_0x41d872[0x3]!==_0x54afc8){
_0x54afc8=_0x54afc8||_0x41d872[0x3],_0x2a94b7=_0x2a94b7||[],_0x41d872=+_0x5159c0||0x1;
do _0x13c2e9=_0x13c2e9||'.5',_0x41d872/=_0x13c2e9,_0x312326['style'](_0x3a1add,_0x3515f9,_0x41d872+_0x54afc8);
while(_0x13c2e9!==(_0x13c2e9=_0x3815cd()/_0x5159c0)&&0x1!==_0x13c2e9&&--_0x29fd7b);

}return _0x2a94b7&&(_0x41d872=+_0x41d872||+_0x5159c0||0x0,_0x5e065b=_0x2a94b7[0x1]?_0x41d872+(_0x2a94b7[0x1]+0x1)*_0x2a94b7[0x2]:+_0x2a94b7[0x2],_0x4a9df3&&(_0x4a9df3['unit']=_0x54afc8,_0x4a9df3['start']=_0x41d872,_0x4a9df3['end']=_0x5e065b)),_0x5e065b;

}function _0x7b9b74(_0x3a4407,_0x2edb87){
for(var _0x4f1b9d,_0x3458e9,_0x58ec68=[],_0x3a3a09=0x0,_0x41cbc1=_0x3a4407['length'];
_0x3a3a09<_0x41cbc1;
_0x3a3a09++)if(_0x3458e9=_0x3a4407[_0x3a3a09],_0x3458e9['style']){
if(_0x4f1b9d=_0x3458e9['style']['display'],_0x2edb87){
if('none'===_0x4f1b9d&&(_0x58ec68[_0x3a3a09]=_0x4ba089['get'](_0x3458e9,'display')||null,_0x58ec68[_0x3a3a09]||(_0x3458e9['style']['display']='')),''===_0x3458e9['style']['display']&&_0x39bd08(_0x3458e9)){
_0x4f1b9d=_0x58ec68;
var _0x25a82c=_0x3a3a09,_0x210053,_0x4c2033=void 0x0;
_0x210053=_0x3458e9['ownerDocument'];
var _0x39e221=_0x3458e9['nodeName'];
_0x210053=(_0x3458e9=_0x3a79f2[_0x39e221])?_0x3458e9:(_0x4c2033=_0x210053['body']['appendChild'](_0x210053['createElement'](_0x39e221)),_0x3458e9=_0x312326['css'](_0x4c2033,'display'),_0x4c2033['parentNode']['removeChild'](_0x4c2033),'none'===_0x3458e9&&(_0x3458e9='block'),_0x3a79f2[_0x39e221]=_0x3458e9,_0x3458e9),_0x4f1b9d[_0x25a82c]=_0x210053;

}
}else'none'!==_0x4f1b9d&&(_0x58ec68[_0x3a3a09]='none',_0x4ba089['set'](_0x3458e9,'display',_0x4f1b9d));

}for(_0x3a3a09=0x0;
_0x3a3a09<_0x41cbc1;
_0x3a3a09++)null!=_0x58ec68[_0x3a3a09]&&(_0x3a4407[_0x3a3a09]['style']['display']=_0x58ec68[_0x3a3a09]);
return _0x3a4407;

}function _0x1a182a(_0x13d258,_0x3a531f){
var _0x15c1db;
return _0x15c1db='undefined'!=typeof _0x13d258['getElementsByTagName']?_0x13d258['getElementsByTagName'](_0x3a531f||'*'):'undefined'!=typeof _0x13d258['querySelectorAll']?_0x13d258['querySelectorAll'](_0x3a531f||'*'):[],void 0x0===_0x3a531f||_0x3a531f&&_0x478521(_0x13d258,_0x3a531f)?_0x312326['merge']([_0x13d258],_0x15c1db):_0x15c1db;

}function _0x150fa4(_0xe1f592,_0x14d08c){
for(var _0x521794=0x0,_0x45464b=_0xe1f592['length'];
_0x521794<_0x45464b;
_0x521794++)_0x4ba089['set'](_0xe1f592[_0x521794],'globalEval',!_0x14d08c||_0x4ba089['get'](_0x14d08c[_0x521794],'globalEval'));

}function _0x2c70d9(_0x5e9889,_0x2f413b,_0x420bd4,_0x2811d1,_0x8c0816){
for(var _0x4ed483,_0x2b532a,_0x2a8f86,_0xfa32e1,_0x1859d8=_0x2f413b['createDocumentFragment'](),_0x375565=[],_0xfe668e=0x0,_0x4ae223=_0x5e9889['length'];
_0xfe668e<_0x4ae223;
_0xfe668e++)if(_0x4ed483=_0x5e9889[_0xfe668e],_0x4ed483||0x0===_0x4ed483){
if('object'===_0x312326['type'](_0x4ed483))_0x312326['merge'](_0x375565,_0x4ed483['nodeType']?[_0x4ed483]:_0x4ed483);
else{
if(_0x1bc16a['test'](_0x4ed483)){
_0x2b532a=_0x2b532a||_0x1859d8['appendChild'](_0x2f413b['createElement']('div')),_0x2a8f86=(_0x2c3892['exec'](_0x4ed483)||['',''])[0x1]['toLowerCase'](),_0x2a8f86=_0x17a4bc[_0x2a8f86]||_0x17a4bc['_default'],_0x2b532a['innerHTML']=_0x2a8f86[0x1]+_0x312326['htmlPrefilter'](_0x4ed483)+_0x2a8f86[0x2];
for(_0x2a8f86=_0x2a8f86[0x0];
_0x2a8f86--;
)_0x2b532a=_0x2b532a['lastChild'];
_0x312326['merge'](_0x375565,_0x2b532a['childNodes']),_0x2b532a=_0x1859d8['firstChild'],_0x2b532a['textContent']='';

}else _0x375565['push'](_0x2f413b['createTextNode'](_0x4ed483));

}
}_0x1859d8['textContent']='';
for(_0xfe668e=0x0;
_0x4ed483=_0x375565[_0xfe668e++];
)if(_0x2811d1&&-0x1<_0x312326['inArray'](_0x4ed483,_0x2811d1))_0x8c0816&&_0x8c0816['push'](_0x4ed483);
else{
if(_0xfa32e1=_0x312326['contains'](_0x4ed483['ownerDocument'],_0x4ed483),_0x2b532a=_0x1a182a(_0x1859d8['appendChild'](_0x4ed483),'script'),_0xfa32e1&&_0x150fa4(_0x2b532a),_0x420bd4){
for(_0x2a8f86=0x0;
_0x4ed483=_0x2b532a[_0x2a8f86++];
)_0x9fac07['test'](_0x4ed483['type']||'')&&_0x420bd4['push'](_0x4ed483);

}
}return _0x1859d8;

}function _0x5c373f(){
return!0x0;

}function _0x22214c(){
return!0x1;

}function _0x3b439d(){
try{
return _0x17783b['activeElement'];

}catch(_0x2e44a5){

}
}function _0x3456ae(_0x370264,_0x41d6a3,_0x24ac93,_0x103b4b,_0xa38f39,_0x1d5b90){
var _0x263a7c,_0x3b6817;
if('object'==typeof _0x41d6a3){
'string'!=typeof _0x24ac93&&(_0x103b4b=_0x103b4b||_0x24ac93,_0x24ac93=void 0x0);
for(_0x3b6817 in _0x41d6a3)_0x3456ae(_0x370264,_0x3b6817,_0x24ac93,_0x103b4b,_0x41d6a3[_0x3b6817],_0x1d5b90);
return _0x370264;

}if(null==_0x103b4b&&null==_0xa38f39?(_0xa38f39=_0x24ac93,_0x103b4b=_0x24ac93=void 0x0):null==_0xa38f39&&('string'==typeof _0x24ac93?(_0xa38f39=_0x103b4b,_0x103b4b=void 0x0):(_0xa38f39=_0x103b4b,_0x103b4b=_0x24ac93,_0x24ac93=void 0x0)),!0x1===_0xa38f39)_0xa38f39=_0x22214c;
else{
if(!_0xa38f39)return _0x370264;

}return 0x1===_0x1d5b90&&(_0x263a7c=_0xa38f39,_0xa38f39=function(_0x1be941){
return _0x312326()['off'](_0x1be941),_0x263a7c['apply'](this,arguments);

},_0xa38f39['guid']=_0x263a7c['guid']||(_0x263a7c['guid']=_0x312326['guid']++)),_0x370264['each'](function(){
_0x312326['event']['add'](this,_0x41d6a3,_0xa38f39,_0x103b4b,_0x24ac93);

});

}function _0x5afe55(_0x4e8ac4,_0x3254fb){
return _0x478521(_0x4e8ac4,'table')&&_0x478521(0xb!==_0x3254fb['nodeType']?_0x3254fb:_0x3254fb['firstChild'],'tr')?_0x312326('>tbody',_0x4e8ac4)[0x0]||_0x4e8ac4:_0x4e8ac4;

}function _0x43041a(_0x5b94a3){
return _0x5b94a3['type']=(null!==_0x5b94a3['getAttribute']('type'))+'/'+_0x5b94a3['type'],_0x5b94a3;

}function _0x5e88f8(_0x34498b){
var _0x34ca33=_0x361be9['exec'](_0x34498b['type']);
return _0x34ca33?_0x34498b['type']=_0x34ca33[0x1]:_0x34498b['removeAttribute']('type'),_0x34498b;

}function _0x2f7195(_0x416243,_0x183cde){
var _0x29153e,_0x5076e8,_0x10de4f,_0x2b0654,_0x48f6e3,_0x597e08;
if(0x1===_0x183cde['nodeType']){
if(_0x4ba089['hasData'](_0x416243)&&(_0x29153e=_0x4ba089['access'](_0x416243),_0x5076e8=_0x4ba089['set'](_0x183cde,_0x29153e),_0x597e08=_0x29153e['events']))for(_0x10de4f in(delete _0x5076e8['handle'],_0x5076e8['events']={

},_0x597e08)){
_0x29153e=0x0;
for(_0x5076e8=_0x597e08[_0x10de4f]['length'];
_0x29153e<_0x5076e8;
_0x29153e++)_0x312326['event']['add'](_0x183cde,_0x10de4f,_0x597e08[_0x10de4f][_0x29153e]);

}_0x569983['hasData'](_0x416243)&&(_0x2b0654=_0x569983['access'](_0x416243),_0x48f6e3=_0x312326['extend']({

},_0x2b0654),_0x569983['set'](_0x183cde,_0x48f6e3));

}
}function _0x585b42(_0x59ff64,_0xe9de0c,_0x4608dd,_0x3e9a21){
_0xe9de0c=_0x5413fb['apply']([],_0xe9de0c);
var _0x1d7921,_0x74040d,_0x47fb40,_0x2d709b,_0x52cb51=0x0,_0x9ae6c5=_0x59ff64['length'],_0xec7968=_0x9ae6c5-0x1,_0x4b41a8=_0xe9de0c[0x0],_0x26459c=_0x312326['isFunction'](_0x4b41a8);
if(_0x26459c||0x1<_0x9ae6c5&&'string'==typeof _0x4b41a8&&!_0x41567b['checkClone']&&_0xe2979a['test'](_0x4b41a8))return _0x59ff64['each'](function(_0x5c41cf){
var _0x1b8133=_0x59ff64['eq'](_0x5c41cf);
_0x26459c&&(_0xe9de0c[0x0]=_0x4b41a8['call'](this,_0x5c41cf,_0x1b8133['html']())),_0x585b42(_0x1b8133,_0xe9de0c,_0x4608dd,_0x3e9a21);

});
if(_0x9ae6c5&&(_0x1d7921=_0x2c70d9(_0xe9de0c,_0x59ff64[0x0]['ownerDocument'],!0x1,_0x59ff64,_0x3e9a21),_0x74040d=_0x1d7921['firstChild'],0x1===_0x1d7921['childNodes']['length']&&(_0x1d7921=_0x74040d),_0x74040d||_0x3e9a21)){
_0x74040d=_0x312326['map'](_0x1a182a(_0x1d7921,'script'),_0x43041a);
for(_0x47fb40=_0x74040d['length'];
_0x52cb51<_0x9ae6c5;
_0x52cb51++)_0x2d709b=_0x1d7921,_0x52cb51!==_0xec7968&&(_0x2d709b=_0x312326['clone'](_0x2d709b,!0x0,!0x0),_0x47fb40&&_0x312326['merge'](_0x74040d,_0x1a182a(_0x2d709b,'script'))),_0x4608dd['call'](_0x59ff64[_0x52cb51],_0x2d709b,_0x52cb51);
if(_0x47fb40){
_0x1d7921=_0x74040d[_0x74040d['length']-0x1]['ownerDocument'],_0x312326['map'](_0x74040d,_0x5e88f8);
for(_0x52cb51=0x0;
_0x52cb51<_0x47fb40;
_0x52cb51++)_0x2d709b=_0x74040d[_0x52cb51],_0x9fac07['test'](_0x2d709b['type']||'')&&!_0x4ba089['access'](_0x2d709b,'globalEval')&&_0x312326['contains'](_0x1d7921,_0x2d709b)&&(_0x2d709b['src']?_0x312326['_evalUrl']&&_0x312326['_evalUrl'](_0x2d709b['src']):_0x3147eb(_0x2d709b['textContent']['replace'](_0x47499d,''),_0x1d7921));

}
}return _0x59ff64;

}function _0x269d71(_0x28fe91,_0x251b7e,_0x1d0691){
for(var _0x475adb=_0x251b7e?_0x312326['filter'](_0x251b7e,_0x28fe91):_0x28fe91,_0x22f516=0x0;
null!=(_0x251b7e=_0x475adb[_0x22f516]);
_0x22f516++)_0x1d0691||0x1!==_0x251b7e['nodeType']||_0x312326['cleanData'](_0x1a182a(_0x251b7e)),_0x251b7e['parentNode']&&(_0x1d0691&&_0x312326['contains'](_0x251b7e['ownerDocument'],_0x251b7e)&&_0x150fa4(_0x1a182a(_0x251b7e,'script')),_0x251b7e['parentNode']['removeChild'](_0x251b7e));
return _0x28fe91;

}function _0x1c39cb(_0x25de9e,_0x2cced1,_0x39eb38){
var _0x38430f,_0x74806a,_0x678ede,_0x336439,_0x28a103=_0x25de9e['style'];
return _0x39eb38=_0x39eb38||_0xbcad0(_0x25de9e),_0x39eb38&&(_0x336439=_0x39eb38['getPropertyValue'](_0x2cced1)||_0x39eb38[_0x2cced1],''!==_0x336439||_0x312326['contains'](_0x25de9e['ownerDocument'],_0x25de9e)||(_0x336439=_0x312326['style'](_0x25de9e,_0x2cced1)),!_0x41567b['pixelMarginRight']()&&_0x42069c['test'](_0x336439)&&_0x27e0dd['test'](_0x2cced1)&&(_0x38430f=_0x28a103['width'],_0x74806a=_0x28a103['minWidth'],_0x678ede=_0x28a103['maxWidth'],_0x28a103['minWidth']=_0x28a103['maxWidth']=_0x28a103['width']=_0x336439,_0x336439=_0x39eb38['width'],_0x28a103['width']=_0x38430f,_0x28a103['minWidth']=_0x74806a,_0x28a103['maxWidth']=_0x678ede)),void 0x0!==_0x336439?_0x336439+'':_0x336439;

}function _0x183140(_0x3d529e,_0x51fea6){
return{
'get':function(){
return _0x3d529e()?void delete this['get']:(this['get']=_0x51fea6)['apply'](this,arguments);

}
};

}function _0x2747c0(_0x36571b){
var _0x5aa996=_0x312326['cssProps'][_0x36571b];
if(!_0x5aa996){
var _0x5aa996=_0x312326['cssProps'],_0x23dbe5;
_0x8ac7eb:if(_0x23dbe5=_0x36571b,!(_0x23dbe5 in _0x42e7c0)){
for(var _0x5f3432=_0x23dbe5[0x0]['toUpperCase']()+_0x23dbe5['slice'](0x1),_0x52475a=_0x44c580['length'];
_0x52475a--;
)if(_0x23dbe5=_0x44c580[_0x52475a]+_0x5f3432,_0x23dbe5 in _0x42e7c0)break _0x8ac7eb;
_0x23dbe5=void 0x0;

}_0x5aa996=_0x5aa996[_0x36571b]=_0x23dbe5||_0x36571b;

}return _0x5aa996;

}function _0x1bdef0(_0x394649,_0x290738,_0x225e60){
return(_0x394649=_0x367103['exec'](_0x290738))?Math['max'](0x0,_0x394649[0x2]-(_0x225e60||0x0))+(_0x394649[0x3]||'px'):_0x290738;

}function _0x3c6588(_0x107a49,_0x425633,_0x5aa467,_0x1afe3e,_0x5a2bef){
var _0x52d1fb=0x0;
for(_0x425633=_0x5aa467===(_0x1afe3e?'border':'content')?0x4:'width'===_0x425633?0x1:0x0;
0x4>_0x425633;
_0x425633+=0x2)'margin'===_0x5aa467&&(_0x52d1fb+=_0x312326['css'](_0x107a49,_0x5aa467+_0x9b848e[_0x425633],!0x0,_0x5a2bef)),_0x1afe3e?('content'===_0x5aa467&&(_0x52d1fb-=_0x312326['css'](_0x107a49,'padding'+_0x9b848e[_0x425633],!0x0,_0x5a2bef)),'margin'!==_0x5aa467&&(_0x52d1fb-=_0x312326['css'](_0x107a49,'border'+_0x9b848e[_0x425633]+'Width',!0x0,_0x5a2bef))):(_0x52d1fb+=_0x312326['css'](_0x107a49,'padding'+_0x9b848e[_0x425633],!0x0,_0x5a2bef),'padding'!==_0x5aa467&&(_0x52d1fb+=_0x312326['css'](_0x107a49,'border'+_0x9b848e[_0x425633]+'Width',!0x0,_0x5a2bef)));
return _0x52d1fb;

}function _0x75f7c7(_0x2dfce5,_0x14e9ce,_0x3271c0){
var _0x588271,_0xf22717=_0xbcad0(_0x2dfce5),_0x29e3c2=_0x1c39cb(_0x2dfce5,_0x14e9ce,_0xf22717),_0x167c1f='border-box'===_0x312326['css'](_0x2dfce5,'boxSizing',!0x1,_0xf22717);
return _0x42069c['test'](_0x29e3c2)?_0x29e3c2:(_0x588271=_0x167c1f&&(_0x41567b['boxSizingReliable']()||_0x29e3c2===_0x2dfce5['style'][_0x14e9ce]),'auto'===_0x29e3c2&&(_0x29e3c2=_0x2dfce5['offset'+_0x14e9ce[0x0]['toUpperCase']()+_0x14e9ce['slice'](0x1)]),_0x29e3c2=parseFloat(_0x29e3c2)||0x0,_0x29e3c2+_0x3c6588(_0x2dfce5,_0x14e9ce,_0x3271c0||(_0x167c1f?'border':'content'),_0x588271,_0xf22717)+'px');

}function _0x354624(_0xda7ab4,_0x43beb2,_0x5c9e2b,_0x49e287,_0x47bf87){
return new _0x354624['prototype']['init'](_0xda7ab4,_0x43beb2,_0x5c9e2b,_0x49e287,_0x47bf87);

}function _0x57f9de(){
_0x3fdef9&&(!0x1===_0x17783b['hidden']&&_0x5e5943['requestAnimationFrame']?_0x5e5943['requestAnimationFrame'](_0x57f9de):_0x5e5943['setTimeout'](_0x57f9de,_0x312326['fx']['interval']),_0x312326['fx']['tick']());

}function _0x579ac8(){
return _0x5e5943['setTimeout'](function(){
_0x3c0d5c=void 0x0;

}),_0x3c0d5c=_0x312326['now']();

}function _0x525d04(_0x42ba22,_0x488443){
var _0x530551,_0x379007=0x0,_0x3d3a77={
'height':_0x42ba22
};
for(_0x488443=_0x488443?0x1:0x0;
0x4>_0x379007;
_0x379007+=0x2-_0x488443)_0x530551=_0x9b848e[_0x379007],_0x3d3a77['margin'+_0x530551]=_0x3d3a77['padding'+_0x530551]=_0x42ba22;
return _0x488443&&(_0x3d3a77['opacity']=_0x3d3a77['width']=_0x42ba22),_0x3d3a77;

}function _0x332c68(_0x5ef3da,_0x539e8d,_0x4a3522){
for(var _0x47eff1,_0xc73a2a=(_0x1b0df7['tweeners'][_0x539e8d]||[])['concat'](_0x1b0df7['tweeners']['*']),_0x4f28c7=0x0,_0x2dd293=_0xc73a2a['length'];
_0x4f28c7<_0x2dd293;
_0x4f28c7++)if(_0x47eff1=_0xc73a2a[_0x4f28c7]['call'](_0x4a3522,_0x539e8d,_0x5ef3da))return _0x47eff1;

}function _0x1b0df7(_0x3afc41,_0x569658,_0x3b7649){
var _0x28ac36,_0x51e739,_0x61409a=0x0,_0x4c8fdd=_0x1b0df7['prefilters']['length'],_0xae9c14=_0x312326['Deferred']()['always'](function(){
delete _0x3a7aba['elem'];

}),_0x3a7aba=function(){
if(_0x51e739)return!0x1;
for(var _0x134e0c=_0x3c0d5c||_0x579ac8(),_0x134e0c=Math['max'](0x0,_0x451fff['startTime']+_0x451fff['duration']-_0x134e0c),_0x3d0fd1=0x1-(_0x134e0c/_0x451fff['duration']||0x0),_0x53ce07=0x0,_0x191551=_0x451fff['tweens']['length'];
_0x53ce07<_0x191551;
_0x53ce07++)_0x451fff['tweens'][_0x53ce07]['run'](_0x3d0fd1);
return _0xae9c14['notifyWith'](_0x3afc41,[_0x451fff,_0x3d0fd1,_0x134e0c]),0x1>_0x3d0fd1&&_0x191551?_0x134e0c:(_0x191551||_0xae9c14['notifyWith'](_0x3afc41,[_0x451fff,0x1,0x0]),_0xae9c14['resolveWith'](_0x3afc41,[_0x451fff]),!0x1);

},_0x451fff=_0xae9c14['promise']({
'elem':_0x3afc41,'props':_0x312326['extend']({

},_0x569658),'opts':_0x312326['extend'](!0x0,{
'specialEasing':{

},'easing':_0x312326['easing']['_default']
},_0x3b7649),'originalProperties':_0x569658,'originalOptions':_0x3b7649,'startTime':_0x3c0d5c||_0x579ac8(),'duration':_0x3b7649['duration'],'tweens':[],'createTween':function(_0x3fb3ee,_0x4a330b){
var _0x438f40=_0x312326['Tween'](_0x3afc41,_0x451fff['opts'],_0x3fb3ee,_0x4a330b,_0x451fff['opts']['specialEasing'][_0x3fb3ee]||_0x451fff['opts']['easing']);
return _0x451fff['tweens']['push'](_0x438f40),_0x438f40;

},'stop':function(_0x5692f0){
var _0x2b35ce=0x0,_0x27e381=_0x5692f0?_0x451fff['tweens']['length']:0x0;
if(_0x51e739)return this;
for(_0x51e739=!0x0;
_0x2b35ce<_0x27e381;
_0x2b35ce++)_0x451fff['tweens'][_0x2b35ce]['run'](0x1);
return _0x5692f0?(_0xae9c14['notifyWith'](_0x3afc41,[_0x451fff,0x1,0x0]),_0xae9c14['resolveWith'](_0x3afc41,[_0x451fff,_0x5692f0])):_0xae9c14['rejectWith'](_0x3afc41,[_0x451fff,_0x5692f0]),this;

}
});
_0x569658=_0x451fff['props'],_0x3b7649=_0x451fff['opts']['specialEasing'];
var _0x38b029,_0x2d449d,_0x5c360c,_0x642f90;
for(_0x28ac36 in _0x569658)if(_0x38b029=_0x312326['camelCase'](_0x28ac36),_0x2d449d=_0x3b7649[_0x38b029],_0x5c360c=_0x569658[_0x28ac36],Array['isArray'](_0x5c360c)&&(_0x2d449d=_0x5c360c[0x1],_0x5c360c=_0x569658[_0x28ac36]=_0x5c360c[0x0]),_0x28ac36!==_0x38b029&&(_0x569658[_0x38b029]=_0x5c360c,delete _0x569658[_0x28ac36]),_0x642f90=_0x312326['cssHooks'][_0x38b029],_0x642f90&&'expand'in _0x642f90){
for(_0x28ac36 in(_0x5c360c=_0x642f90['expand'](_0x5c360c),delete _0x569658[_0x38b029],_0x5c360c))_0x28ac36 in _0x569658||(_0x569658[_0x28ac36]=_0x5c360c[_0x28ac36],_0x3b7649[_0x28ac36]=_0x2d449d);

}else _0x3b7649[_0x38b029]=_0x2d449d;
for(;
_0x61409a<_0x4c8fdd;
_0x61409a++)if(_0x28ac36=_0x1b0df7['prefilters'][_0x61409a]['call'](_0x451fff,_0x3afc41,_0x569658,_0x451fff['opts']))return _0x312326['isFunction'](_0x28ac36['stop'])&&(_0x312326['_queueHooks'](_0x451fff['elem'],_0x451fff['opts']['queue'])['stop']=_0x312326['proxy'](_0x28ac36['stop'],_0x28ac36)),_0x28ac36;
return _0x312326['map'](_0x569658,_0x332c68,_0x451fff),_0x312326['isFunction'](_0x451fff['opts']['start'])&&_0x451fff['opts']['start']['call'](_0x3afc41,_0x451fff),_0x451fff['progress'](_0x451fff['opts']['progress'])['done'](_0x451fff['opts']['done'],_0x451fff['opts']['complete'])['fail'](_0x451fff['opts']['fail'])['always'](_0x451fff['opts']['always']),_0x312326['fx']['timer'](_0x312326['extend'](_0x3a7aba,{
'elem':_0x3afc41,'anim':_0x451fff,'queue':_0x451fff['opts']['queue']
})),_0x451fff;

}function _0x29c834(_0x1d719b){
return(_0x1d719b['match'](_0x817dcb)||[])['join']('\x20');

}function _0xc05c4f(_0x223e6e){
return _0x223e6e['getAttribute']&&_0x223e6e['getAttribute']('class')||'';

}function _0x283c5d(_0x26da9f,_0x5368ac,_0x214725,_0x1452f9){
var _0x4f4203;
if(Array['isArray'](_0x5368ac))_0x312326['each'](_0x5368ac,function(_0x4f16c9,_0x480605){
_0x214725||_0x25413a['test'](_0x26da9f)?_0x1452f9(_0x26da9f,_0x480605):_0x283c5d(_0x26da9f+'['+('object'==typeof _0x480605&&null!=_0x480605?_0x4f16c9:'')+']',_0x480605,_0x214725,_0x1452f9);

});
else{
if(_0x214725||'object'!==_0x312326['type'](_0x5368ac))_0x1452f9(_0x26da9f,_0x5368ac);
else{
for(_0x4f4203 in _0x5368ac)_0x283c5d(_0x26da9f+'['+_0x4f4203+']',_0x5368ac[_0x4f4203],_0x214725,_0x1452f9);

}
}
}function _0x34e020(_0x548837){
return function(_0x24b1df,_0x1084c1){
'string'!=typeof _0x24b1df&&(_0x1084c1=_0x24b1df,_0x24b1df='*');
var _0x3aaec1,_0x562b59=0x0,_0x3c5bdd=_0x24b1df['toLowerCase']()['match'](_0x817dcb)||[];
if(_0x312326['isFunction'](_0x1084c1)){
for(;
_0x3aaec1=_0x3c5bdd[_0x562b59++];
)'+'===_0x3aaec1[0x0]?(_0x3aaec1=_0x3aaec1['slice'](0x1)||'*',(_0x548837[_0x3aaec1]=_0x548837[_0x3aaec1]||[])['unshift'](_0x1084c1)):(_0x548837[_0x3aaec1]=_0x548837[_0x3aaec1]||[])['push'](_0x1084c1);

}
};

}function _0x3c9ff4(_0x1ddb5d,_0x5723dd,_0x26dfb2,_0x3d48c2){
function _0x47def0(_0xfabc80){
var _0x122836;
return _0xfd0824[_0xfabc80]=!0x0,_0x312326['each'](_0x1ddb5d[_0xfabc80]||[],function(_0x64ddc2,_0x406a48){
var _0x189df3=_0x406a48(_0x5723dd,_0x26dfb2,_0x3d48c2);
return'string'!=typeof _0x189df3||_0x243b6f||_0xfd0824[_0x189df3]?_0x243b6f?!(_0x122836=_0x189df3):void 0x0:(_0x5723dd['dataTypes']['unshift'](_0x189df3),_0x47def0(_0x189df3),!0x1);

}),_0x122836;

}var _0xfd0824={

},_0x243b6f=_0x1ddb5d===_0x23b004;
return _0x47def0(_0x5723dd['dataTypes'][0x0])||!_0xfd0824['*']&&_0x47def0('*');

}function _0x43c27d(_0x110800,_0x306340){
var _0x2fd6ff,_0x250af1,_0xe4d944=_0x312326['ajaxSettings']['flatOptions']||{

};
for(_0x2fd6ff in _0x306340)void 0x0!==_0x306340[_0x2fd6ff]&&((_0xe4d944[_0x2fd6ff]?_0x110800:_0x250af1||(_0x250af1={

}))[_0x2fd6ff]=_0x306340[_0x2fd6ff]);
return _0x250af1&&_0x312326['extend'](!0x0,_0x110800,_0x250af1),_0x110800;

}var _0x66f0b4=[],_0x17783b=_0x5e5943['document'],_0x428fd5=Object['getPrototypeOf'],_0x303bdb=_0x66f0b4['slice'],_0x5413fb=_0x66f0b4['concat'],_0x2b39e8=_0x66f0b4['push'],_0xc4ee9e=_0x66f0b4['indexOf'],_0x238cbe={

},_0x143293=_0x238cbe['toString'],_0x3a181c=_0x238cbe['hasOwnProperty'],_0x65ad71=_0x3a181c['toString'],_0x5cfea0=_0x65ad71['call'](Object),_0x41567b={

},_0x312326=function(_0x4e576c,_0x2f4086){
return new _0x312326['fn']['init'](_0x4e576c,_0x2f4086);

},_0x4844b3=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x39e56d=/^-ms-/,_0x3950f0=/-([a-z])/g,_0x569444=function(_0xc464b6,_0x4b787d){
return _0x4b787d['toUpperCase']();

};
_0x312326['fn']=_0x312326['prototype']={
'jquery':'3.2.1','constructor':_0x312326,'length':0x0,'toArray':function(){
return _0x303bdb['call'](this);

},'get':function(_0x273682){
return null==_0x273682?_0x303bdb['call'](this):0x0>_0x273682?this[_0x273682+this['length']]:this[_0x273682];

},'pushStack':function(_0x3ae790){
return _0x3ae790=_0x312326['merge'](this['constructor'](),_0x3ae790),(_0x3ae790['prevObject']=this,_0x3ae790);

},'each':function(_0x14ab31){
return _0x312326['each'](this,_0x14ab31);

},'map':function(_0x4a5f36){
return this['pushStack'](_0x312326['map'](this,function(_0x3097c8,_0x15139b){
return _0x4a5f36['call'](_0x3097c8,_0x15139b,_0x3097c8);

}));

},'slice':function(){
return this['pushStack'](_0x303bdb['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x192592){
var _0xdf7d1a=this['length'];
return _0x192592=+_0x192592+(0x0>_0x192592?_0xdf7d1a:0x0),this['pushStack'](0x0<=_0x192592&&_0x192592<_0xdf7d1a?[this[_0x192592]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x2b39e8,'sort':_0x66f0b4['sort'],'splice':_0x66f0b4['splice']
},_0x312326['extend']=_0x312326['fn']['extend']=function(){
var _0x247411,_0x234d55,_0x4b8819,_0x58cfa4,_0x3a622b,_0x1c8af6,_0x5e0a36=arguments[0x0]||{

},_0x3e69b9=0x1,_0x5ec695=arguments['length'],_0xf84cf3=!0x1;
'boolean'==typeof _0x5e0a36&&(_0xf84cf3=_0x5e0a36,_0x5e0a36=arguments[_0x3e69b9]||{

},_0x3e69b9++),'object'==typeof _0x5e0a36||_0x312326['isFunction'](_0x5e0a36)||(_0x5e0a36={

});
for(_0x3e69b9===_0x5ec695&&(_0x5e0a36=this,_0x3e69b9--);
_0x3e69b9<_0x5ec695;
_0x3e69b9++)if(null!=(_0x247411=arguments[_0x3e69b9])){
for(_0x234d55 in _0x247411)_0x4b8819=_0x5e0a36[_0x234d55],_0x58cfa4=_0x247411[_0x234d55],_0x5e0a36!==_0x58cfa4&&(_0xf84cf3&&_0x58cfa4&&(_0x312326['isPlainObject'](_0x58cfa4)||(_0x3a622b=Array['isArray'](_0x58cfa4)))?(_0x3a622b?(_0x3a622b=!0x1,_0x1c8af6=_0x4b8819&&Array['isArray'](_0x4b8819)?_0x4b8819:[]):_0x1c8af6=_0x4b8819&&_0x312326['isPlainObject'](_0x4b8819)?_0x4b8819:{

},_0x5e0a36[_0x234d55]=_0x312326['extend'](_0xf84cf3,_0x1c8af6,_0x58cfa4)):void 0x0!==_0x58cfa4&&(_0x5e0a36[_0x234d55]=_0x58cfa4));

}return _0x5e0a36;

},_0x312326['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x5c33a8){
throw Error(_0x5c33a8);

},'noop':function(){

},'isFunction':function(_0x4aa8b9){
return'function'===_0x312326['type'](_0x4aa8b9);

},'isWindow':function(_0x12bd9e){
return null!=_0x12bd9e&&_0x12bd9e===_0x12bd9e['window'];

},'isNumeric':function(_0x22ce91){
var _0x534efa=_0x312326['type'](_0x22ce91);
return('number'===_0x534efa||'string'===_0x534efa)&&!isNaN(_0x22ce91-parseFloat(_0x22ce91));

},'isPlainObject':function(_0x70f60f){
var _0x16e751,_0x1bd62e;
return!(!_0x70f60f||'[object\x20Object]'!==_0x143293['call'](_0x70f60f))&&(!(_0x16e751=_0x428fd5(_0x70f60f))||(_0x1bd62e=_0x3a181c['call'](_0x16e751,'constructor')&&_0x16e751['constructor'],'function'==typeof _0x1bd62e&&_0x65ad71['call'](_0x1bd62e)===_0x5cfea0));

},'isEmptyObject':function(_0x3bfc92){
for(var _0x1f7db9 in _0x3bfc92)return!0x1;
return!0x0;

},'type':function(_0x4a9a02){
return null==_0x4a9a02?_0x4a9a02+'':'object'==typeof _0x4a9a02||'function'==typeof _0x4a9a02?_0x238cbe[_0x143293['call'](_0x4a9a02)]||'object':typeof _0x4a9a02;

},'globalEval':function(_0x433ccb){
_0x3147eb(_0x433ccb);

},'camelCase':function(_0x4527de){
return _0x4527de['replace'](_0x39e56d,'ms-')['replace'](_0x3950f0,_0x569444);

},'each':function(_0x419a37,_0xda7723){
var _0xe24c26,_0x27adcd=0x0;
if(_0x5e8ff6(_0x419a37)){
for(_0xe24c26=_0x419a37['length'];
_0x27adcd<_0xe24c26&&!0x1!==_0xda7723['call'](_0x419a37[_0x27adcd],_0x27adcd,_0x419a37[_0x27adcd]);
_0x27adcd++);

}else{
for(_0x27adcd in _0x419a37)if(!0x1===_0xda7723['call'](_0x419a37[_0x27adcd],_0x27adcd,_0x419a37[_0x27adcd]))break;

}return _0x419a37;

},'trim':function(_0xdf5c71){
return null==_0xdf5c71?'':(_0xdf5c71+'')['replace'](_0x4844b3,'');

},'makeArray':function(_0x116613,_0x3f2808){
var _0x204451=_0x3f2808||[];
return null!=_0x116613&&(_0x5e8ff6(Object(_0x116613))?_0x312326['merge'](_0x204451,'string'==typeof _0x116613?[_0x116613]:_0x116613):_0x2b39e8['call'](_0x204451,_0x116613)),_0x204451;

},'inArray':function(_0x398bbb,_0x5bf3ef,_0x25641b){
return null==_0x5bf3ef?-0x1:_0xc4ee9e['call'](_0x5bf3ef,_0x398bbb,_0x25641b);

},'merge':function(_0x1dc08f,_0x8e12c7){
for(var _0xa0b540=+_0x8e12c7['length'],_0x1489a7=0x0,_0x42bf46=_0x1dc08f['length'];
_0x1489a7<_0xa0b540;
_0x1489a7++)_0x1dc08f[_0x42bf46++]=_0x8e12c7[_0x1489a7];
return _0x1dc08f['length']=_0x42bf46,_0x1dc08f;

},'grep':function(_0x198a61,_0x471b2d,_0x597b3c){
for(var _0x1c84be=[],_0x58d56c=0x0,_0xa369a2=_0x198a61['length'],_0x48c36b=!_0x597b3c;
_0x58d56c<_0xa369a2;
_0x58d56c++)_0x597b3c=!_0x471b2d(_0x198a61[_0x58d56c],_0x58d56c),_0x597b3c!==_0x48c36b&&_0x1c84be['push'](_0x198a61[_0x58d56c]);
return _0x1c84be;

},'map':function(_0xa70ac5,_0xe6f13a,_0x2a6bd9){
var _0x4c3214,_0x25037c,_0x3162f2=0x0,_0x460e46=[];
if(_0x5e8ff6(_0xa70ac5)){
for(_0x4c3214=_0xa70ac5['length'];
_0x3162f2<_0x4c3214;
_0x3162f2++)_0x25037c=_0xe6f13a(_0xa70ac5[_0x3162f2],_0x3162f2,_0x2a6bd9),null!=_0x25037c&&_0x460e46['push'](_0x25037c);

}else{
for(_0x3162f2 in _0xa70ac5)_0x25037c=_0xe6f13a(_0xa70ac5[_0x3162f2],_0x3162f2,_0x2a6bd9),null!=_0x25037c&&_0x460e46['push'](_0x25037c);

}return _0x5413fb['apply']([],_0x460e46);

},'guid':0x1,'proxy':function(_0x379d8d,_0x2c2084){
var _0x43435b,_0x5df424,_0x2374e3;
if('string'==typeof _0x2c2084&&(_0x43435b=_0x379d8d[_0x2c2084],_0x2c2084=_0x379d8d,_0x379d8d=_0x43435b),_0x312326['isFunction'](_0x379d8d))return _0x5df424=_0x303bdb['call'](arguments,0x2),_0x2374e3=function(){
return _0x379d8d['apply'](_0x2c2084||this,_0x5df424['concat'](_0x303bdb['call'](arguments)));

},_0x2374e3['guid']=_0x379d8d['guid']=_0x379d8d['guid']||_0x312326['guid']++,_0x2374e3;

},'now':Date['now'],'support':_0x41567b
}),'function'==typeof Symbol&&(_0x312326['fn'][Symbol['iterator']]=_0x66f0b4[Symbol['iterator']]),_0x312326['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0xf92dc0,_0x27b677){
_0x238cbe['[object\x20'+_0x27b677+']']=_0x27b677['toLowerCase']();

});
var _0x43e06b,_0x23c54c=_0x5e5943,_0x59c9a4=function(_0x40a3df,_0x47ef40,_0x2e3764,_0x14e272){
var _0x94aad2,_0x4d5152,_0xda2d48,_0x244e1a,_0x17e221,_0x57371d=_0x47ef40&&_0x47ef40['ownerDocument'],_0x5e84f5=_0x47ef40?_0x47ef40['nodeType']:0x9;
if(_0x2e3764=_0x2e3764||[],'string'!=typeof _0x40a3df||!_0x40a3df||0x1!==_0x5e84f5&&0x9!==_0x5e84f5&&0xb!==_0x5e84f5)return _0x2e3764;
if(!_0x14e272&&((_0x47ef40?_0x47ef40['ownerDocument']||_0x47ef40:_0x74750)!==_0x49eac1&&_0xb97a80(_0x47ef40),_0x47ef40=_0x47ef40||_0x49eac1,_0x15f78b)){
if(0xb!==_0x5e84f5&&(_0x244e1a=_0x52b9cd['exec'](_0x40a3df))){
if(_0x94aad2=_0x244e1a[0x1]){
if(0x9===_0x5e84f5){
if(!(_0x4d5152=_0x47ef40['getElementById'](_0x94aad2)))return _0x2e3764;
if(_0x4d5152['id']===_0x94aad2)return _0x2e3764['push'](_0x4d5152),_0x2e3764;

}else{
if(_0x57371d&&(_0x4d5152=_0x57371d['getElementById'](_0x94aad2))&&_0x2e5b17(_0x47ef40,_0x4d5152)&&_0x4d5152['id']===_0x94aad2)return _0x2e3764['push'](_0x4d5152),_0x2e3764;

}
}else{
if(_0x244e1a[0x2])return _0x151509['apply'](_0x2e3764,_0x47ef40['getElementsByTagName'](_0x40a3df)),_0x2e3764;
if((_0x94aad2=_0x244e1a[0x3])&&_0x4a3097['getElementsByClassName']&&_0x47ef40['getElementsByClassName'])return _0x151509['apply'](_0x2e3764,_0x47ef40['getElementsByClassName'](_0x94aad2)),_0x2e3764;

}
}if(_0x4a3097['qsa']&&!_0x15d97f[_0x40a3df+'\x20']&&(!_0x25891b||!_0x25891b['test'](_0x40a3df))){
if(0x1!==_0x5e84f5)_0x57371d=_0x47ef40,_0x17e221=_0x40a3df;
else{
if('object'!==_0x47ef40['nodeName']['toLowerCase']()){
(_0xda2d48=_0x47ef40['getAttribute']('id'))?_0xda2d48=_0xda2d48['replace'](_0x1a649c,_0x241d21):_0x47ef40['setAttribute']('id',_0xda2d48=_0x1d59fb),_0x4d5152=_0x2f1a16(_0x40a3df);
for(_0x94aad2=_0x4d5152['length'];
_0x94aad2--;
)_0x4d5152[_0x94aad2]='#'+_0xda2d48+'\x20'+_0x33f295(_0x4d5152[_0x94aad2]);
_0x17e221=_0x4d5152['join'](','),_0x57371d=_0x5f0d00['test'](_0x40a3df)&&_0x45a520(_0x47ef40['parentNode'])||_0x47ef40;

}
}if(_0x17e221)try{
return _0x151509['apply'](_0x2e3764,_0x57371d['querySelectorAll'](_0x17e221)),_0x2e3764;

}catch(_0x1987c7){

}finally{
_0xda2d48===_0x1d59fb&&_0x47ef40['removeAttribute']('id');

}
}
}return _0x2d3a83(_0x40a3df['replace'](_0x3ff3d3,'$1'),_0x47ef40,_0x2e3764,_0x14e272);

},_0x189720=function(){
function _0x15b850(_0xae695c,_0x22dd57){
return _0x33d644['push'](_0xae695c+'\x20')>_0x2a4514['cacheLength']&&delete _0x15b850[_0x33d644['shift']()],_0x15b850[_0xae695c+'\x20']=_0x22dd57;

}var _0x33d644=[];
return _0x15b850;

},_0x3d66bb=function(_0x2f4610){
return _0x2f4610[_0x1d59fb]=!0x0,_0x2f4610;

},_0x4fc9e7=function(_0x4ca9a9){
var _0x116a51=_0x49eac1['createElement']('fieldset');
try{
return!!_0x4ca9a9(_0x116a51);

}catch(_0x5b82a9){
return!0x1;

}finally{
_0x116a51['parentNode']&&_0x116a51['parentNode']['removeChild'](_0x116a51);

}
},_0x275e29=function(_0x297364,_0x30d49f){
for(var _0x2d25d3=_0x297364['split']('|'),_0x3cdec4=_0x2d25d3['length'];
_0x3cdec4--;
)_0x2a4514['attrHandle'][_0x2d25d3[_0x3cdec4]]=_0x30d49f;

},_0x470705=function(_0x38b3d2,_0x5b0d42){
var _0x255675=_0x5b0d42&&_0x38b3d2,_0x2b4dfa=_0x255675&&0x1===_0x38b3d2['nodeType']&&0x1===_0x5b0d42['nodeType']&&_0x38b3d2['sourceIndex']-_0x5b0d42['sourceIndex'];
if(_0x2b4dfa)return _0x2b4dfa;
if(_0x255675){
for(;
_0x255675=_0x255675['nextSibling'];
)if(_0x255675===_0x5b0d42)return-0x1;

}return _0x38b3d2?0x1:-0x1;

},_0x5bef66=function(_0x1ab758){
return function(_0x5377e6){
return'input'===_0x5377e6['nodeName']['toLowerCase']()&&_0x5377e6['type']===_0x1ab758;

};

},_0x2eb144=function(_0x2d64a9){
return function(_0x2c1e96){
var _0x505080=_0x2c1e96['nodeName']['toLowerCase']();
return('input'===_0x505080||'button'===_0x505080)&&_0x2c1e96['type']===_0x2d64a9;

};

},_0x3e0f25=function(_0x54cb08){
return function(_0x5aff8f){
return'form'in _0x5aff8f?_0x5aff8f['parentNode']&&!0x1===_0x5aff8f['disabled']?'label'in _0x5aff8f?'label'in _0x5aff8f['parentNode']?_0x5aff8f['parentNode']['disabled']===_0x54cb08:_0x5aff8f['disabled']===_0x54cb08:_0x5aff8f['isDisabled']===_0x54cb08||_0x5aff8f['isDisabled']!==!_0x54cb08&&_0x56ab20(_0x5aff8f)===_0x54cb08:_0x5aff8f['disabled']===_0x54cb08:'label'in _0x5aff8f&&_0x5aff8f['disabled']===_0x54cb08;

};

},_0x24f2ff=function(_0x495ff3){
return _0x3d66bb(function(_0x1f5b72){
return _0x1f5b72=+_0x1f5b72,_0x3d66bb(function(_0x369ea5,_0x2a2609){
for(var _0x923152,_0x5c6ea4=_0x495ff3([],_0x369ea5['length'],_0x1f5b72),_0x3d671e=_0x5c6ea4['length'];
_0x3d671e--;
)_0x369ea5[_0x923152=_0x5c6ea4[_0x3d671e]]&&(_0x369ea5[_0x923152]=!(_0x2a2609[_0x923152]=_0x369ea5[_0x923152]));

});

});

},_0x45a520=function(_0xc2cdcb){
return _0xc2cdcb&&'undefined'!=typeof _0xc2cdcb['getElementsByTagName']&&_0xc2cdcb;

},_0x36a409=function(){

},_0x33f295=function(_0x9d6bd2){
for(var _0x408fc0=0x0,_0xc72148=_0x9d6bd2['length'],_0x3a5d65='';
_0x408fc0<_0xc72148;
_0x408fc0++)_0x3a5d65+=_0x9d6bd2[_0x408fc0]['value'];
return _0x3a5d65;

},_0x2f1b0d=function(_0x58f22b,_0x520543,_0x3011b3){
var _0x44b82c=_0x520543['dir'],_0x52b5be=_0x520543['next'],_0x369c5f=_0x52b5be||_0x44b82c,_0x50ff36=_0x3011b3&&'parentNode'===_0x369c5f,_0x15c891=_0x182f75++;
return _0x520543['first']?function(_0x4dcc3b,_0xb7ee33,_0x49779b){
for(;
_0x4dcc3b=_0x4dcc3b[_0x44b82c];
)if(0x1===_0x4dcc3b['nodeType']||_0x50ff36)return _0x58f22b(_0x4dcc3b,_0xb7ee33,_0x49779b);
return!0x1;

}:function(_0x42d952,_0x9599bf,_0x128409){
var _0x93e852,_0x7a08be,_0x2cb20a,_0x8ee269=[_0x34da52,_0x15c891];
if(_0x128409)for(;
_0x42d952=_0x42d952[_0x44b82c];
){
if((0x1===_0x42d952['nodeType']||_0x50ff36)&&_0x58f22b(_0x42d952,_0x9599bf,_0x128409))return!0x0;

}else{
for(;
_0x42d952=_0x42d952[_0x44b82c];
)if(0x1===_0x42d952['nodeType']||_0x50ff36){
if(_0x2cb20a=_0x42d952[_0x1d59fb]||(_0x42d952[_0x1d59fb]={

}),_0x7a08be=_0x2cb20a[_0x42d952['uniqueID']]||(_0x2cb20a[_0x42d952['uniqueID']]={

}),_0x52b5be&&_0x52b5be===_0x42d952['nodeName']['toLowerCase']())_0x42d952=_0x42d952[_0x44b82c]||_0x42d952;
else{
if((_0x93e852=_0x7a08be[_0x369c5f])&&_0x93e852[0x0]===_0x34da52&&_0x93e852[0x1]===_0x15c891)return _0x8ee269[0x2]=_0x93e852[0x2];
if(_0x7a08be[_0x369c5f]=_0x8ee269,_0x8ee269[0x2]=_0x58f22b(_0x42d952,_0x9599bf,_0x128409))return!0x0;

}
}
}return!0x1;

};

},_0x2885e5=function(_0x1beebc){
return 0x1<_0x1beebc['length']?function(_0x2663ee,_0x185527,_0xcc7d95){
for(var _0xf3c41e=_0x1beebc['length'];
_0xf3c41e--;
)if(!_0x1beebc[_0xf3c41e](_0x2663ee,_0x185527,_0xcc7d95))return!0x1;
return!0x0;

}:_0x1beebc[0x0];

},_0x534653=function(_0x33d09d,_0x59c434,_0x2f3150,_0x28815e,_0x3bb63e){
for(var _0x55d4ef,_0x3abc9a=[],_0x3c5b7d=0x0,_0x1cebd2=_0x33d09d['length'],_0x161326=null!=_0x59c434;
_0x3c5b7d<_0x1cebd2;
_0x3c5b7d++)(_0x55d4ef=_0x33d09d[_0x3c5b7d])&&(_0x2f3150&&!_0x2f3150(_0x55d4ef,_0x28815e,_0x3bb63e)||(_0x3abc9a['push'](_0x55d4ef),_0x161326&&_0x59c434['push'](_0x3c5b7d)));
return _0x3abc9a;

},_0x187981=function(_0x3da463,_0x3bcaf9,_0x14658c,_0x1be4f6,_0x4adcf9,_0x46e03e){
return _0x1be4f6&&!_0x1be4f6[_0x1d59fb]&&(_0x1be4f6=_0x187981(_0x1be4f6)),_0x4adcf9&&!_0x4adcf9[_0x1d59fb]&&(_0x4adcf9=_0x187981(_0x4adcf9,_0x46e03e)),_0x3d66bb(function(_0x51e78d,_0x2ab84e,_0x176f92,_0x20402d){
var _0x4af75d,_0x45981a,_0x349f3c=[],_0x354ae1=[],_0x45f768=_0x2ab84e['length'],_0x2032bf;
if(!(_0x2032bf=_0x51e78d)){
_0x2032bf=_0x3bcaf9||'*';
for(var _0x366059=_0x176f92['nodeType']?[_0x176f92]:_0x176f92,_0x31c03b=[],_0x21937a=0x0,_0x242afc=_0x366059['length'];
_0x21937a<_0x242afc;
_0x21937a++)_0x59c9a4(_0x2032bf,_0x366059[_0x21937a],_0x31c03b);
_0x2032bf=_0x31c03b;

}_0x2032bf=!_0x3da463||!_0x51e78d&&_0x3bcaf9?_0x2032bf:_0x534653(_0x2032bf,_0x349f3c,_0x3da463,_0x176f92,_0x20402d),_0x366059=_0x14658c?_0x4adcf9||(_0x51e78d?_0x3da463:_0x45f768||_0x1be4f6)?[]:_0x2ab84e:_0x2032bf;
if(_0x14658c&&_0x14658c(_0x2032bf,_0x366059,_0x176f92,_0x20402d),_0x1be4f6){
_0x4af75d=_0x534653(_0x366059,_0x354ae1),_0x1be4f6(_0x4af75d,[],_0x176f92,_0x20402d);
for(_0x176f92=_0x4af75d['length'];
_0x176f92--;
)(_0x45981a=_0x4af75d[_0x176f92])&&(_0x366059[_0x354ae1[_0x176f92]]=!(_0x2032bf[_0x354ae1[_0x176f92]]=_0x45981a));

}if(_0x51e78d){
if(_0x4adcf9||_0x3da463){
if(_0x4adcf9){
_0x4af75d=[];
for(_0x176f92=_0x366059['length'];
_0x176f92--;
)(_0x45981a=_0x366059[_0x176f92])&&_0x4af75d['push'](_0x2032bf[_0x176f92]=_0x45981a);
_0x4adcf9(null,_0x366059=[],_0x4af75d,_0x20402d);

}for(_0x176f92=_0x366059['length'];
_0x176f92--;
)(_0x45981a=_0x366059[_0x176f92])&&-0x1<(_0x4af75d=_0x4adcf9?_0x37d27c(_0x51e78d,_0x45981a):_0x349f3c[_0x176f92])&&(_0x51e78d[_0x4af75d]=!(_0x2ab84e[_0x4af75d]=_0x45981a));

}
}else _0x366059=_0x534653(_0x366059===_0x2ab84e?_0x366059['splice'](_0x45f768,_0x366059['length']):_0x366059),_0x4adcf9?_0x4adcf9(null,_0x2ab84e,_0x366059,_0x20402d):_0x151509['apply'](_0x2ab84e,_0x366059);

});

},_0xe213f6=function(_0x429a1b){
var _0x3c254c,_0x3beb88,_0x30ee13,_0x5e7d3a=_0x429a1b['length'],_0xff3032=_0x2a4514['relative'][_0x429a1b[0x0]['type']];
_0x3beb88=_0xff3032||_0x2a4514['relative']['\x20'];
for(var _0x525c82=_0xff3032?0x1:0x0,_0x5b35b5=_0x2f1b0d(function(_0x5e31c3){
return _0x5e31c3===_0x3c254c;

},_0x3beb88,!0x0),_0xfc103c=_0x2f1b0d(function(_0xff57e9){
return-0x1<_0x37d27c(_0x3c254c,_0xff57e9);

},_0x3beb88,!0x0),_0x1625db=[function(_0x5500e2,_0xd7f53c,_0x230ef1){
return _0x5500e2=!_0xff3032&&(_0x230ef1||_0xd7f53c!==_0x48a134)||((_0x3c254c=_0xd7f53c)['nodeType']?_0x5b35b5(_0x5500e2,_0xd7f53c,_0x230ef1):_0xfc103c(_0x5500e2,_0xd7f53c,_0x230ef1)),(_0x3c254c=null,_0x5500e2);

}];
_0x525c82<_0x5e7d3a;
_0x525c82++)if(_0x3beb88=_0x2a4514['relative'][_0x429a1b[_0x525c82]['type']])_0x1625db=[_0x2f1b0d(_0x2885e5(_0x1625db),_0x3beb88)];
else{
if(_0x3beb88=_0x2a4514['filter'][_0x429a1b[_0x525c82]['type']]['apply'](null,_0x429a1b[_0x525c82]['matches']),_0x3beb88[_0x1d59fb]){
for(_0x30ee13=++_0x525c82;
_0x30ee13<_0x5e7d3a&&!_0x2a4514['relative'][_0x429a1b[_0x30ee13]['type']];
_0x30ee13++);
return _0x187981(0x1<_0x525c82&&_0x2885e5(_0x1625db),0x1<_0x525c82&&_0x33f295(_0x429a1b['slice'](0x0,_0x525c82-0x1)['concat']({
'value':'\x20'===_0x429a1b[_0x525c82-0x2]['type']?'*':''
}))['replace'](_0x3ff3d3,'$1'),_0x3beb88,_0x525c82<_0x30ee13&&_0xe213f6(_0x429a1b['slice'](_0x525c82,_0x30ee13)),_0x30ee13<_0x5e7d3a&&_0xe213f6(_0x429a1b=_0x429a1b['slice'](_0x30ee13)),_0x30ee13<_0x5e7d3a&&_0x33f295(_0x429a1b));

}_0x1625db['push'](_0x3beb88);

}return _0x2885e5(_0x1625db);

},_0x5bff8f,_0x4a3097,_0x2a4514,_0x4fa22c,_0x25492c,_0x2f1a16,_0x38a2c2,_0x2d3a83,_0x48a134,_0x2a676e,_0x583c6f,_0xb97a80,_0x49eac1,_0x7b26b,_0x15f78b,_0x25891b,_0x1d0574,_0x2c01c8,_0x2e5b17,_0x1d59fb='sizzle'+0x1*new Date(),_0x74750=_0x23c54c['document'],_0x34da52=0x0,_0x182f75=0x0,_0xfa21bd=_0x189720(),_0x59297a=_0x189720(),_0x15d97f=_0x189720(),_0x2bed0c=function(_0x39c110,_0x15aed3){
return _0x39c110===_0x15aed3&&(_0x583c6f=!0x0),0x0;

},_0x2e97cc={

}['hasOwnProperty'],_0x16d1c6=[],_0x7de0c0=_0x16d1c6['pop'],_0x5aaa41=_0x16d1c6['push'],_0x151509=_0x16d1c6['push'],_0x41ccac=_0x16d1c6['slice'],_0x37d27c=function(_0x6f0d99,_0x3de2f7){
for(var _0x66a22c=0x0,_0x1db11b=_0x6f0d99['length'];
_0x66a22c<_0x1db11b;
_0x66a22c++)if(_0x6f0d99[_0x66a22c]===_0x3de2f7)return _0x66a22c;
return-0x1;

},_0xd2f361=/[\x20\t\r\n\f]+/g,_0x3ff3d3=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x1c137c=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x2ff5df=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x5ca92e=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x495a46=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x2478af=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x304451={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x3f7a3f=/^(?:input|select|textarea|button)$/i,_0x2e2fad=/^h\d$/i,_0x2a9957=/^[^{
]+\{
\s*\[native \w/,_0x52b9cd=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x5f0d00=/[+~]/,_0x2f3407=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x489865=function(_0x5dfa7d,_0x3283a5,_0x5cb7e8){
return _0x5dfa7d='0x'+_0x3283a5-0x10000,_0x5dfa7d!==_0x5dfa7d||_0x5cb7e8?_0x3283a5:0x0>_0x5dfa7d?String['fromCharCode'](_0x5dfa7d+0x10000):String['fromCharCode'](_0x5dfa7d>>0xa|0xd800,0x3ff&_0x5dfa7d|0xdc00);

},_0x1a649c=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x241d21=function(_0x15079a,_0x224d8a){
return _0x224d8a?'\x00'===_0x15079a?'�':_0x15079a['slice'](0x0,-0x1)+'\x5c'+_0x15079a['charCodeAt'](_0x15079a['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x15079a;

},_0x452473=function(){
_0xb97a80();

},_0x56ab20=_0x2f1b0d(function(_0x21f738){
return!0x0===_0x21f738['disabled']&&('form'in _0x21f738||'label'in _0x21f738);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x151509['apply'](_0x16d1c6=_0x41ccac['call'](_0x74750['childNodes']),_0x74750['childNodes']),_0x16d1c6[_0x74750['childNodes']['length']]['nodeType'];

}catch(_0x2a76aa){
_0x151509={
'apply':_0x16d1c6['length']?function(_0x37f82c,_0x460c8e){
_0x5aaa41['apply'](_0x37f82c,_0x41ccac['call'](_0x460c8e));

}:function(_0xc56b63,_0xe2f71e){
for(var _0x1e33c2=_0xc56b63['length'],_0x2f45c2=0x0;
_0xc56b63[_0x1e33c2++]=_0xe2f71e[_0x2f45c2++];
);
_0xc56b63['length']=_0x1e33c2-0x1;

}
};

}_0x4a3097=_0x59c9a4['support']={

},_0x25492c=_0x59c9a4['isXML']=function(_0x578d57){
return _0x578d57=_0x578d57&&(_0x578d57['ownerDocument']||_0x578d57)['documentElement'],!!_0x578d57&&'HTML'!==_0x578d57['nodeName'];

},_0xb97a80=_0x59c9a4['setDocument']=function(_0x269b71){
var _0x1f24ad,_0x3ab8e8;
return _0x269b71=_0x269b71?_0x269b71['ownerDocument']||_0x269b71:_0x74750,_0x269b71!==_0x49eac1&&0x9===_0x269b71['nodeType']&&_0x269b71['documentElement']?(_0x49eac1=_0x269b71,_0x7b26b=_0x49eac1['documentElement'],_0x15f78b=!_0x25492c(_0x49eac1),_0x74750!==_0x49eac1&&(_0x3ab8e8=_0x49eac1['defaultView'])&&_0x3ab8e8['top']!==_0x3ab8e8&&(_0x3ab8e8['addEventListener']?_0x3ab8e8['addEventListener']('unload',_0x452473,!0x1):_0x3ab8e8['attachEvent']&&_0x3ab8e8['attachEvent']('onunload',_0x452473)),_0x4a3097['attributes']=_0x4fc9e7(function(_0x3d92f6){
return _0x3d92f6['className']='i',!_0x3d92f6['getAttribute']('className');

}),_0x4a3097['getElementsByTagName']=_0x4fc9e7(function(_0x270f4b){
return _0x270f4b['appendChild'](_0x49eac1['createComment']('')),!_0x270f4b['getElementsByTagName']('*')['length'];

}),_0x4a3097['getElementsByClassName']=_0x2a9957['test'](_0x49eac1['getElementsByClassName']),_0x4a3097['getById']=_0x4fc9e7(function(_0x267885){
return _0x7b26b['appendChild'](_0x267885)['id']=_0x1d59fb,!_0x49eac1['getElementsByName']||!_0x49eac1['getElementsByName'](_0x1d59fb)['length'];

}),_0x4a3097['getById']?(_0x2a4514['filter']['ID']=function(_0x2b0061){
var _0x2cd159=_0x2b0061['replace'](_0x2f3407,_0x489865);
return function(_0x5ec843){
return _0x5ec843['getAttribute']('id')===_0x2cd159;

};

},_0x2a4514['find']['ID']=function(_0x4d898a,_0x3fe461){
if('undefined'!=typeof _0x3fe461['getElementById']&&_0x15f78b){
var _0x4f4eca=_0x3fe461['getElementById'](_0x4d898a);
return _0x4f4eca?[_0x4f4eca]:[];

}
}):(_0x2a4514['filter']['ID']=function(_0xa9c9a9){
var _0x1625e6=_0xa9c9a9['replace'](_0x2f3407,_0x489865);
return function(_0x4a16cc){
return(_0x4a16cc='undefined'!=typeof _0x4a16cc['getAttributeNode']&&_0x4a16cc['getAttributeNode']('id'))&&_0x4a16cc['value']===_0x1625e6;

};

},_0x2a4514['find']['ID']=function(_0x1df3e9,_0x280214){
if('undefined'!=typeof _0x280214['getElementById']&&_0x15f78b){
var _0x2dfb3b,_0x3c1f16,_0x22b16c,_0x154ea3=_0x280214['getElementById'](_0x1df3e9);
if(_0x154ea3){
if(_0x2dfb3b=_0x154ea3['getAttributeNode']('id'),_0x2dfb3b&&_0x2dfb3b['value']===_0x1df3e9)return[_0x154ea3];
_0x22b16c=_0x280214['getElementsByName'](_0x1df3e9);
for(_0x3c1f16=0x0;
_0x154ea3=_0x22b16c[_0x3c1f16++];
)if(_0x2dfb3b=_0x154ea3['getAttributeNode']('id'),_0x2dfb3b&&_0x2dfb3b['value']===_0x1df3e9)return[_0x154ea3];

}return[];

}
}),_0x2a4514['find']['TAG']=_0x4a3097['getElementsByTagName']?function(_0x3b5493,_0x485d53){
return'undefined'!=typeof _0x485d53['getElementsByTagName']?_0x485d53['getElementsByTagName'](_0x3b5493):_0x4a3097['qsa']?_0x485d53['querySelectorAll'](_0x3b5493):void 0x0;

}:function(_0x49ccbf,_0x148e51){
var _0x2444c1,_0x575d1c=[],_0x26947e=0x0,_0x5d70f9=_0x148e51['getElementsByTagName'](_0x49ccbf);
if('*'===_0x49ccbf){
for(;
_0x2444c1=_0x5d70f9[_0x26947e++];
)0x1===_0x2444c1['nodeType']&&_0x575d1c['push'](_0x2444c1);
return _0x575d1c;

}return _0x5d70f9;

},_0x2a4514['find']['CLASS']=_0x4a3097['getElementsByClassName']&&function(_0x35e3e5,_0x19351f){
if('undefined'!=typeof _0x19351f['getElementsByClassName']&&_0x15f78b)return _0x19351f['getElementsByClassName'](_0x35e3e5);

},_0x1d0574=[],_0x25891b=[],(_0x4a3097['qsa']=_0x2a9957['test'](_0x49eac1['querySelectorAll']))&&(_0x4fc9e7(function(_0x3caad2){
_0x7b26b['appendChild'](_0x3caad2)['innerHTML']='<a\x20id=\x27'+_0x1d59fb+'\x27></a><select\x20id=\x27'+_0x1d59fb+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x3caad2['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x25891b['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x3caad2['querySelectorAll']('[selected]')['length']||_0x25891b['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x3caad2['querySelectorAll']('[id~='+_0x1d59fb+'-]')['length']||_0x25891b['push']('~='),_0x3caad2['querySelectorAll'](':checked')['length']||_0x25891b['push'](':checked'),_0x3caad2['querySelectorAll']('a#'+_0x1d59fb+'+*')['length']||_0x25891b['push']('.#.+[+~]');

}),_0x4fc9e7(function(_0x320209){
_0x320209['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x28a9b1=_0x49eac1['createElement']('input');
_0x28a9b1['setAttribute']('type','hidden'),_0x320209['appendChild'](_0x28a9b1)['setAttribute']('name','D'),_0x320209['querySelectorAll']('[name=d]')['length']&&_0x25891b['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x320209['querySelectorAll'](':enabled')['length']&&_0x25891b['push'](':enabled',':disabled'),_0x7b26b['appendChild'](_0x320209)['disabled']=!0x0,0x2!==_0x320209['querySelectorAll'](':disabled')['length']&&_0x25891b['push'](':enabled',':disabled'),_0x320209['querySelectorAll']('*,:x'),_0x25891b['push'](',.*:');

})),(_0x4a3097['matchesSelector']=_0x2a9957['test'](_0x2c01c8=_0x7b26b['matches']||_0x7b26b['webkitMatchesSelector']||_0x7b26b['mozMatchesSelector']||_0x7b26b['oMatchesSelector']||_0x7b26b['msMatchesSelector']))&&_0x4fc9e7(function(_0xcdef40){
_0x4a3097['disconnectedMatch']=_0x2c01c8['call'](_0xcdef40,'*'),_0x2c01c8['call'](_0xcdef40,'[s!=\x27\x27]:x'),_0x1d0574['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x25891b=_0x25891b['length']&&RegExp(_0x25891b['join']('|')),_0x1d0574=_0x1d0574['length']&&RegExp(_0x1d0574['join']('|')),_0x1f24ad=_0x2a9957['test'](_0x7b26b['compareDocumentPosition']),_0x2e5b17=_0x1f24ad||_0x2a9957['test'](_0x7b26b['contains'])?function(_0x41c2e0,_0x5d9597){
var _0x85a95d=0x9===_0x41c2e0['nodeType']?_0x41c2e0['documentElement']:_0x41c2e0,_0x12dc04=_0x5d9597&&_0x5d9597['parentNode'];
return _0x41c2e0===_0x12dc04||!(!_0x12dc04||0x1!==_0x12dc04['nodeType']||!(_0x85a95d['contains']?_0x85a95d['contains'](_0x12dc04):_0x41c2e0['compareDocumentPosition']&&0x10&_0x41c2e0['compareDocumentPosition'](_0x12dc04)));

}:function(_0x101799,_0x3a0bc0){
if(_0x3a0bc0){
for(;
_0x3a0bc0=_0x3a0bc0['parentNode'];
)if(_0x3a0bc0===_0x101799)return!0x0;

}return!0x1;

},_0x2bed0c=_0x1f24ad?function(_0x46c636,_0x40fab9){
if(_0x46c636===_0x40fab9)return _0x583c6f=!0x0,0x0;
var _0x459f75=!_0x46c636['compareDocumentPosition']-!_0x40fab9['compareDocumentPosition'];
return _0x459f75?_0x459f75:(_0x459f75=(_0x46c636['ownerDocument']||_0x46c636)===(_0x40fab9['ownerDocument']||_0x40fab9)?_0x46c636['compareDocumentPosition'](_0x40fab9):0x1,0x1&_0x459f75||!_0x4a3097['sortDetached']&&_0x40fab9['compareDocumentPosition'](_0x46c636)===_0x459f75?_0x46c636===_0x49eac1||_0x46c636['ownerDocument']===_0x74750&&_0x2e5b17(_0x74750,_0x46c636)?-0x1:_0x40fab9===_0x49eac1||_0x40fab9['ownerDocument']===_0x74750&&_0x2e5b17(_0x74750,_0x40fab9)?0x1:_0x2a676e?_0x37d27c(_0x2a676e,_0x46c636)-_0x37d27c(_0x2a676e,_0x40fab9):0x0:0x4&_0x459f75?-0x1:0x1);

}:function(_0x9e1a75,_0x4e8211){
if(_0x9e1a75===_0x4e8211)return _0x583c6f=!0x0,0x0;
var _0x52a561,_0x2e3dfc=0x0;
_0x52a561=_0x9e1a75['parentNode'];
var _0x156002=_0x4e8211['parentNode'],_0x4cfdd0=[_0x9e1a75],_0x27983c=[_0x4e8211];
if(!_0x52a561||!_0x156002)return _0x9e1a75===_0x49eac1?-0x1:_0x4e8211===_0x49eac1?0x1:_0x52a561?-0x1:_0x156002?0x1:_0x2a676e?_0x37d27c(_0x2a676e,_0x9e1a75)-_0x37d27c(_0x2a676e,_0x4e8211):0x0;
if(_0x52a561===_0x156002)return _0x470705(_0x9e1a75,_0x4e8211);
for(_0x52a561=_0x9e1a75;
_0x52a561=_0x52a561['parentNode'];
)_0x4cfdd0['unshift'](_0x52a561);
for(_0x52a561=_0x4e8211;
_0x52a561=_0x52a561['parentNode'];
)_0x27983c['unshift'](_0x52a561);
for(;
_0x4cfdd0[_0x2e3dfc]===_0x27983c[_0x2e3dfc];
)_0x2e3dfc++;
return _0x2e3dfc?_0x470705(_0x4cfdd0[_0x2e3dfc],_0x27983c[_0x2e3dfc]):_0x4cfdd0[_0x2e3dfc]===_0x74750?-0x1:_0x27983c[_0x2e3dfc]===_0x74750?0x1:0x0;

},_0x49eac1):_0x49eac1;

},_0x59c9a4['matches']=function(_0x5d6044,_0x2068a0){
return _0x59c9a4(_0x5d6044,null,null,_0x2068a0);

},_0x59c9a4['matchesSelector']=function(_0x5093e7,_0x5795fc){
if((_0x5093e7['ownerDocument']||_0x5093e7)!==_0x49eac1&&_0xb97a80(_0x5093e7),_0x5795fc=_0x5795fc['replace'](_0x5ca92e,'=\x27$1\x27]'),_0x4a3097['matchesSelector']&&_0x15f78b&&!_0x15d97f[_0x5795fc+'\x20']&&(!_0x1d0574||!_0x1d0574['test'](_0x5795fc))&&(!_0x25891b||!_0x25891b['test'](_0x5795fc)))try{
var _0x2535ca=_0x2c01c8['call'](_0x5093e7,_0x5795fc);
if(_0x2535ca||_0x4a3097['disconnectedMatch']||_0x5093e7['document']&&0xb!==_0x5093e7['document']['nodeType'])return _0x2535ca;

}catch(_0x3c8ae2){

}return 0x0<_0x59c9a4(_0x5795fc,_0x49eac1,null,[_0x5093e7])['length'];

},_0x59c9a4['contains']=function(_0x3ed93f,_0x36991c){
return(_0x3ed93f['ownerDocument']||_0x3ed93f)!==_0x49eac1&&_0xb97a80(_0x3ed93f),_0x2e5b17(_0x3ed93f,_0x36991c);

},_0x59c9a4['attr']=function(_0x430334,_0x497bf9){
(_0x430334['ownerDocument']||_0x430334)!==_0x49eac1&&_0xb97a80(_0x430334);
var _0x3ca853=_0x2a4514['attrHandle'][_0x497bf9['toLowerCase']()],_0x3ca853=_0x3ca853&&_0x2e97cc['call'](_0x2a4514['attrHandle'],_0x497bf9['toLowerCase']())?_0x3ca853(_0x430334,_0x497bf9,!_0x15f78b):void 0x0;
return void 0x0!==_0x3ca853?_0x3ca853:_0x4a3097['attributes']||!_0x15f78b?_0x430334['getAttribute'](_0x497bf9):(_0x3ca853=_0x430334['getAttributeNode'](_0x497bf9))&&_0x3ca853['specified']?_0x3ca853['value']:null;

},_0x59c9a4['escape']=function(_0x5e4adc){
return(_0x5e4adc+'')['replace'](_0x1a649c,_0x241d21);

},_0x59c9a4['error']=function(_0x454609){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x454609);

},_0x59c9a4['uniqueSort']=function(_0x436fbe){
var _0x586eb1,_0x1d9dd9=[],_0x1eabdf=0x0,_0x47de4c=0x0;
if(_0x583c6f=!_0x4a3097['detectDuplicates'],_0x2a676e=!_0x4a3097['sortStable']&&_0x436fbe['slice'](0x0),_0x436fbe['sort'](_0x2bed0c),_0x583c6f){
for(;
_0x586eb1=_0x436fbe[_0x47de4c++];
)_0x586eb1===_0x436fbe[_0x47de4c]&&(_0x1eabdf=_0x1d9dd9['push'](_0x47de4c));
for(;
_0x1eabdf--;
)_0x436fbe['splice'](_0x1d9dd9[_0x1eabdf],0x1);

}return _0x2a676e=null,_0x436fbe;

},_0x4fa22c=_0x59c9a4['getText']=function(_0x50cf1c){
var _0x42e27b,_0x11dfc2='',_0x25d942=0x0;
if(_0x42e27b=_0x50cf1c['nodeType']){
if(0x1===_0x42e27b||0x9===_0x42e27b||0xb===_0x42e27b){
if('string'==typeof _0x50cf1c['textContent'])return _0x50cf1c['textContent'];
for(_0x50cf1c=_0x50cf1c['firstChild'];
_0x50cf1c;
_0x50cf1c=_0x50cf1c['nextSibling'])_0x11dfc2+=_0x4fa22c(_0x50cf1c);

}else{
if(0x3===_0x42e27b||0x4===_0x42e27b)return _0x50cf1c['nodeValue'];

}
}else{
for(;
_0x42e27b=_0x50cf1c[_0x25d942++];
)_0x11dfc2+=_0x4fa22c(_0x42e27b);

}return _0x11dfc2;

},_0x2a4514=_0x59c9a4['selectors']={
'cacheLength':0x32,'createPseudo':_0x3d66bb,'match':_0x304451,'attrHandle':{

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
'ATTR':function(_0x58d1c3){
return _0x58d1c3[0x1]=_0x58d1c3[0x1]['replace'](_0x2f3407,_0x489865),_0x58d1c3[0x3]=(_0x58d1c3[0x3]||_0x58d1c3[0x4]||_0x58d1c3[0x5]||'')['replace'](_0x2f3407,_0x489865),'~='===_0x58d1c3[0x2]&&(_0x58d1c3[0x3]='\x20'+_0x58d1c3[0x3]+'\x20'),_0x58d1c3['slice'](0x0,0x4);

},'CHILD':function(_0x14aaba){
return _0x14aaba[0x1]=_0x14aaba[0x1]['toLowerCase'](),'nth'===_0x14aaba[0x1]['slice'](0x0,0x3)?(_0x14aaba[0x3]||_0x59c9a4['error'](_0x14aaba[0x0]),_0x14aaba[0x4]=+(_0x14aaba[0x4]?_0x14aaba[0x5]+(_0x14aaba[0x6]||0x1):0x2*('even'===_0x14aaba[0x3]||'odd'===_0x14aaba[0x3])),_0x14aaba[0x5]=+(_0x14aaba[0x7]+_0x14aaba[0x8]||'odd'===_0x14aaba[0x3])):_0x14aaba[0x3]&&_0x59c9a4['error'](_0x14aaba[0x0]),_0x14aaba;

},'PSEUDO':function(_0x4324cb){
var _0x53c468,_0x5f5bfb=!_0x4324cb[0x6]&&_0x4324cb[0x2];
return _0x304451['CHILD']['test'](_0x4324cb[0x0])?null:(_0x4324cb[0x3]?_0x4324cb[0x2]=_0x4324cb[0x4]||_0x4324cb[0x5]||'':_0x5f5bfb&&_0x495a46['test'](_0x5f5bfb)&&(_0x53c468=_0x2f1a16(_0x5f5bfb,!0x0))&&(_0x53c468=_0x5f5bfb['indexOf'](')',_0x5f5bfb['length']-_0x53c468)-_0x5f5bfb['length'])&&(_0x4324cb[0x0]=_0x4324cb[0x0]['slice'](0x0,_0x53c468),_0x4324cb[0x2]=_0x5f5bfb['slice'](0x0,_0x53c468)),_0x4324cb['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x1a67b2){
var _0x819e1=_0x1a67b2['replace'](_0x2f3407,_0x489865)['toLowerCase']();
return'*'===_0x1a67b2?function(){
return!0x0;

}:function(_0x4837ab){
return _0x4837ab['nodeName']&&_0x4837ab['nodeName']['toLowerCase']()===_0x819e1;

};

},'CLASS':function(_0x5c411b){
var _0x2e64c0=_0xfa21bd[_0x5c411b+'\x20'];
return _0x2e64c0||(_0x2e64c0=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x5c411b+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0xfa21bd(_0x5c411b,function(_0x28d749){
return _0x2e64c0['test']('string'==typeof _0x28d749['className']&&_0x28d749['className']||'undefined'!=typeof _0x28d749['getAttribute']&&_0x28d749['getAttribute']('class')||'');

});

},'ATTR':function(_0x10e91a,_0x459ad7,_0x16d5a2){
return function(_0x271b7e){
return _0x271b7e=_0x59c9a4['attr'](_0x271b7e,_0x10e91a),null==_0x271b7e?'!='===_0x459ad7:!_0x459ad7||(_0x271b7e+='','='===_0x459ad7?_0x271b7e===_0x16d5a2:'!='===_0x459ad7?_0x271b7e!==_0x16d5a2:'^='===_0x459ad7?_0x16d5a2&&0x0===_0x271b7e['indexOf'](_0x16d5a2):'*='===_0x459ad7?_0x16d5a2&&-0x1<_0x271b7e['indexOf'](_0x16d5a2):'$='===_0x459ad7?_0x16d5a2&&_0x271b7e['slice'](-_0x16d5a2['length'])===_0x16d5a2:'~='===_0x459ad7?-0x1<('\x20'+_0x271b7e['replace'](_0xd2f361,'\x20')+'\x20')['indexOf'](_0x16d5a2):'|='===_0x459ad7&&(_0x271b7e===_0x16d5a2||_0x271b7e['slice'](0x0,_0x16d5a2['length']+0x1)===_0x16d5a2+'-'));

};

},'CHILD':function(_0x403bb3,_0x3ac39e,_0x30f63a,_0x4376d4,_0x3bca0b){
var _0x15c6d4='nth'!==_0x403bb3['slice'](0x0,0x3),_0x377287='last'!==_0x403bb3['slice'](-0x4),_0x4123b7='of-type'===_0x3ac39e;
return 0x1===_0x4376d4&&0x0===_0x3bca0b?function(_0x8c938c){
return!!_0x8c938c['parentNode'];

}:function(_0x232cd6,_0x5a3db6,_0x146b59){
var _0x1cbc32,_0x2d87c8,_0x2dee2d,_0x556a44,_0x4eda0a,_0x289f16;
_0x5a3db6=_0x15c6d4!==_0x377287?'nextSibling':'previousSibling';
var _0x379614=_0x232cd6['parentNode'],_0x24f80d=_0x4123b7&&_0x232cd6['nodeName']['toLowerCase']();
_0x146b59=!_0x146b59&&!_0x4123b7;
var _0x137576=!0x1;
if(_0x379614){
if(_0x15c6d4){
for(;
_0x5a3db6;
){
for(_0x556a44=_0x232cd6;
_0x556a44=_0x556a44[_0x5a3db6];
)if(_0x4123b7?_0x556a44['nodeName']['toLowerCase']()===_0x24f80d:0x1===_0x556a44['nodeType'])return!0x1;
_0x289f16=_0x5a3db6='only'===_0x403bb3&&!_0x289f16&&'nextSibling';

}return!0x0;

}if(_0x289f16=[_0x377287?_0x379614['firstChild']:_0x379614['lastChild']],_0x377287&&_0x146b59){
_0x556a44=_0x379614,_0x2dee2d=_0x556a44[_0x1d59fb]||(_0x556a44[_0x1d59fb]={

}),_0x2d87c8=_0x2dee2d[_0x556a44['uniqueID']]||(_0x2dee2d[_0x556a44['uniqueID']]={

}),_0x1cbc32=_0x2d87c8[_0x403bb3]||[],_0x137576=(_0x4eda0a=_0x1cbc32[0x0]===_0x34da52&&_0x1cbc32[0x1])&&_0x1cbc32[0x2];
for(_0x556a44=_0x4eda0a&&_0x379614['childNodes'][_0x4eda0a];
_0x556a44=++_0x4eda0a&&_0x556a44&&_0x556a44[_0x5a3db6]||(_0x137576=_0x4eda0a=0x0)||_0x289f16['pop']();
)if(0x1===_0x556a44['nodeType']&&++_0x137576&&_0x556a44===_0x232cd6){
_0x2d87c8[_0x403bb3]=[_0x34da52,_0x4eda0a,_0x137576];
break;

}
}else{
if(_0x146b59&&(_0x556a44=_0x232cd6,_0x2dee2d=_0x556a44[_0x1d59fb]||(_0x556a44[_0x1d59fb]={

}),_0x2d87c8=_0x2dee2d[_0x556a44['uniqueID']]||(_0x2dee2d[_0x556a44['uniqueID']]={

}),_0x1cbc32=_0x2d87c8[_0x403bb3]||[],_0x4eda0a=_0x1cbc32[0x0]===_0x34da52&&_0x1cbc32[0x1],_0x137576=_0x4eda0a),!0x1===_0x137576){
for(;
(_0x556a44=++_0x4eda0a&&_0x556a44&&_0x556a44[_0x5a3db6]||(_0x137576=_0x4eda0a=0x0)||_0x289f16['pop']())&&(!(_0x4123b7?_0x556a44['nodeName']['toLowerCase']()===_0x24f80d:0x1===_0x556a44['nodeType'])||!++_0x137576||!(_0x146b59&&(_0x2dee2d=_0x556a44[_0x1d59fb]||(_0x556a44[_0x1d59fb]={

}),_0x2d87c8=_0x2dee2d[_0x556a44['uniqueID']]||(_0x2dee2d[_0x556a44['uniqueID']]={

}),_0x2d87c8[_0x403bb3]=[_0x34da52,_0x137576]),_0x556a44===_0x232cd6));
);

}
}return _0x137576-=_0x3bca0b,_0x137576===_0x4376d4||0x0===_0x137576%_0x4376d4&&0x0<=_0x137576/_0x4376d4;

}
};

},'PSEUDO':function(_0x5bccf8,_0x423201){
var _0x19719c,_0x5d39c9=_0x2a4514['pseudos'][_0x5bccf8]||_0x2a4514['setFilters'][_0x5bccf8['toLowerCase']()]||_0x59c9a4['error']('unsupported\x20pseudo:\x20'+_0x5bccf8);
return _0x5d39c9[_0x1d59fb]?_0x5d39c9(_0x423201):0x1<_0x5d39c9['length']?(_0x19719c=[_0x5bccf8,_0x5bccf8,'',_0x423201],_0x2a4514['setFilters']['hasOwnProperty'](_0x5bccf8['toLowerCase']())?_0x3d66bb(function(_0x13365b,_0x5ba723){
for(var _0x1034c0,_0x5930cc=_0x5d39c9(_0x13365b,_0x423201),_0x1789fa=_0x5930cc['length'];
_0x1789fa--;
)_0x1034c0=_0x37d27c(_0x13365b,_0x5930cc[_0x1789fa]),_0x13365b[_0x1034c0]=!(_0x5ba723[_0x1034c0]=_0x5930cc[_0x1789fa]);

}):function(_0x8d9d2e){
return _0x5d39c9(_0x8d9d2e,0x0,_0x19719c);

}):_0x5d39c9;

}
},'pseudos':{
'not':_0x3d66bb(function(_0x139901){
var _0x5e6bf9=[],_0x4a29b5=[],_0x43eafd=_0x38a2c2(_0x139901['replace'](_0x3ff3d3,'$1'));
return _0x43eafd[_0x1d59fb]?_0x3d66bb(function(_0x5878cc,_0x5f6661,_0x13e7b9,_0x2ba338){
var _0x33b957;
_0x13e7b9=_0x43eafd(_0x5878cc,null,_0x2ba338,[]);
for(_0x2ba338=_0x5878cc['length'];
_0x2ba338--;
)(_0x33b957=_0x13e7b9[_0x2ba338])&&(_0x5878cc[_0x2ba338]=!(_0x5f6661[_0x2ba338]=_0x33b957));

}):function(_0x5d68e8,_0x243b53,_0x4e6dff){
return _0x5e6bf9[0x0]=_0x5d68e8,_0x43eafd(_0x5e6bf9,null,_0x4e6dff,_0x4a29b5),_0x5e6bf9[0x0]=null,!_0x4a29b5['pop']();

};

}),'has':_0x3d66bb(function(_0x5ec770){
return function(_0x5d6a54){
return 0x0<_0x59c9a4(_0x5ec770,_0x5d6a54)['length'];

};

}),'contains':_0x3d66bb(function(_0x4e4d7b){
return _0x4e4d7b=_0x4e4d7b['replace'](_0x2f3407,_0x489865),function(_0xa42599){
return-0x1<(_0xa42599['textContent']||_0xa42599['innerText']||_0x4fa22c(_0xa42599))['indexOf'](_0x4e4d7b);

};

}),'lang':_0x3d66bb(function(_0x4f4d39){
return _0x2478af['test'](_0x4f4d39||'')||_0x59c9a4['error']('unsupported\x20lang:\x20'+_0x4f4d39),_0x4f4d39=_0x4f4d39['replace'](_0x2f3407,_0x489865)['toLowerCase'](),function(_0x1f0fc8){
var _0x2c209b;
do if(_0x2c209b=_0x15f78b?_0x1f0fc8['lang']:_0x1f0fc8['getAttribute']('xml:lang')||_0x1f0fc8['getAttribute']('lang'))return _0x2c209b=_0x2c209b['toLowerCase'](),_0x2c209b===_0x4f4d39||0x0===_0x2c209b['indexOf'](_0x4f4d39+'-');
while((_0x1f0fc8=_0x1f0fc8['parentNode'])&&0x1===_0x1f0fc8['nodeType']);
return!0x1;

};

}),'target':function(_0x31dfc1){
var _0x2efbb4=_0x23c54c['location']&&_0x23c54c['location']['hash'];
return _0x2efbb4&&_0x2efbb4['slice'](0x1)===_0x31dfc1['id'];

},'root':function(_0x2c8e50){
return _0x2c8e50===_0x7b26b;

},'focus':function(_0x592f60){
return _0x592f60===_0x49eac1['activeElement']&&(!_0x49eac1['hasFocus']||_0x49eac1['hasFocus']())&&!(!_0x592f60['type']&&!_0x592f60['href']&&!~_0x592f60['tabIndex']);

},'enabled':_0x3e0f25(!0x1),'disabled':_0x3e0f25(!0x0),'checked':function(_0x4e5e66){
var _0x585ef5=_0x4e5e66['nodeName']['toLowerCase']();
return'input'===_0x585ef5&&!!_0x4e5e66['checked']||'option'===_0x585ef5&&!!_0x4e5e66['selected'];

},'selected':function(_0x6ed876){
return _0x6ed876['parentNode']&&_0x6ed876['parentNode']['selectedIndex'],!0x0===_0x6ed876['selected'];

},'empty':function(_0x2be417){
for(_0x2be417=_0x2be417['firstChild'];
_0x2be417;
_0x2be417=_0x2be417['nextSibling'])if(0x6>_0x2be417['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x409803){
return!_0x2a4514['pseudos']['empty'](_0x409803);

},'header':function(_0x115e09){
return _0x2e2fad['test'](_0x115e09['nodeName']);

},'input':function(_0x2e1b9e){
return _0x3f7a3f['test'](_0x2e1b9e['nodeName']);

},'button':function(_0x3835ec){
var _0x3aa5ad=_0x3835ec['nodeName']['toLowerCase']();
return'input'===_0x3aa5ad&&'button'===_0x3835ec['type']||'button'===_0x3aa5ad;

},'text':function(_0x58468c){
var _0x2b84aa;
return'input'===_0x58468c['nodeName']['toLowerCase']()&&'text'===_0x58468c['type']&&(null==(_0x2b84aa=_0x58468c['getAttribute']('type'))||'text'===_0x2b84aa['toLowerCase']());

},'first':_0x24f2ff(function(){
return[0x0];

}),'last':_0x24f2ff(function(_0x1b7cce,_0x3fbac3){
return[_0x3fbac3-0x1];

}),'eq':_0x24f2ff(function(_0x279c64,_0x3e478b,_0x3ca514){
return[0x0>_0x3ca514?_0x3ca514+_0x3e478b:_0x3ca514];

}),'even':_0x24f2ff(function(_0x1f854d,_0xd3105){
for(var _0x54075f=0x0;
_0x54075f<_0xd3105;
_0x54075f+=0x2)_0x1f854d['push'](_0x54075f);
return _0x1f854d;

}),'odd':_0x24f2ff(function(_0x1ae6a8,_0x5ae101){
for(var _0x11659c=0x1;
_0x11659c<_0x5ae101;
_0x11659c+=0x2)_0x1ae6a8['push'](_0x11659c);
return _0x1ae6a8;

}),'lt':_0x24f2ff(function(_0x412c36,_0x496b5a,_0x3f87a2){
for(_0x496b5a=0x0>_0x3f87a2?_0x3f87a2+_0x496b5a:_0x3f87a2;
0x0<=--_0x496b5a;
)_0x412c36['push'](_0x496b5a);
return _0x412c36;

}),'gt':_0x24f2ff(function(_0x178b7c,_0x38ccbf,_0x397eb8){
for(_0x397eb8=0x0>_0x397eb8?_0x397eb8+_0x38ccbf:_0x397eb8;
++_0x397eb8<_0x38ccbf;
)_0x178b7c['push'](_0x397eb8);
return _0x178b7c;

})
}
},_0x2a4514['pseudos']['nth']=_0x2a4514['pseudos']['eq'];
for(_0x5bff8f in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x2a4514['pseudos'][_0x5bff8f]=_0x5bef66(_0x5bff8f);
for(_0x5bff8f in{
'submit':!0x0,'reset':!0x0
})_0x2a4514['pseudos'][_0x5bff8f]=_0x2eb144(_0x5bff8f);
_0x36a409['prototype']=_0x2a4514['filters']=_0x2a4514['pseudos'],_0x2a4514['setFilters']=new _0x36a409(),_0x2f1a16=_0x59c9a4['tokenize']=function(_0x258d8d,_0x47c20a){
var _0x5a8bb7,_0x1fdd89,_0x5b24fa,_0x3c6d6a,_0x5a69ba,_0x577eaf,_0x3b2354;
if(_0x5a69ba=_0x59297a[_0x258d8d+'\x20'])return _0x47c20a?0x0:_0x5a69ba['slice'](0x0);
_0x5a69ba=_0x258d8d,_0x577eaf=[];
for(_0x3b2354=_0x2a4514['preFilter'];
_0x5a69ba;
){
_0x5a8bb7&&!(_0x1fdd89=_0x1c137c['exec'](_0x5a69ba))||(_0x1fdd89&&(_0x5a69ba=_0x5a69ba['slice'](_0x1fdd89[0x0]['length'])||_0x5a69ba),_0x577eaf['push'](_0x5b24fa=[])),_0x5a8bb7=!0x1,(_0x1fdd89=_0x2ff5df['exec'](_0x5a69ba))&&(_0x5a8bb7=_0x1fdd89['shift'](),_0x5b24fa['push']({
'value':_0x5a8bb7,'type':_0x1fdd89[0x0]['replace'](_0x3ff3d3,'\x20')
}),_0x5a69ba=_0x5a69ba['slice'](_0x5a8bb7['length']));
for(_0x3c6d6a in _0x2a4514['filter'])!(_0x1fdd89=_0x304451[_0x3c6d6a]['exec'](_0x5a69ba))||_0x3b2354[_0x3c6d6a]&&!(_0x1fdd89=_0x3b2354[_0x3c6d6a](_0x1fdd89))||(_0x5a8bb7=_0x1fdd89['shift'](),_0x5b24fa['push']({
'value':_0x5a8bb7,'type':_0x3c6d6a,'matches':_0x1fdd89
}),_0x5a69ba=_0x5a69ba['slice'](_0x5a8bb7['length']));
if(!_0x5a8bb7)break;

}return _0x47c20a?_0x5a69ba['length']:_0x5a69ba?_0x59c9a4['error'](_0x258d8d):_0x59297a(_0x258d8d,_0x577eaf)['slice'](0x0);

},_0x43e06b=(_0x38a2c2=_0x59c9a4['compile']=function(_0x18538e,_0x364d50){
var _0x1b6cdc,_0x197781=[],_0x1b0a6d=[],_0x277e61=_0x15d97f[_0x18538e+'\x20'];
if(!_0x277e61){
_0x364d50||(_0x364d50=_0x2f1a16(_0x18538e));
for(_0x1b6cdc=_0x364d50['length'];
_0x1b6cdc--;
)_0x277e61=_0xe213f6(_0x364d50[_0x1b6cdc]),_0x277e61[_0x1d59fb]?_0x197781['push'](_0x277e61):_0x1b0a6d['push'](_0x277e61);
_0x1b6cdc=_0x15d97f;
var _0x439511=0x0<_0x197781['length'],_0x18137b=0x0<_0x1b0a6d['length'],_0x277e61=function(_0x15699d,_0x1dd3ef,_0x441282,_0x5b8da8,_0x464b70){
var _0x3ace91,_0x4b68fd,_0x33a474,_0x903ba1=0x0,_0x10c28a='0',_0x328daf=_0x15699d&&[],_0x4e0034=[],_0x3008f6=_0x48a134,_0x36473b=_0x15699d||_0x18137b&&_0x2a4514['find']['TAG']('*',_0x464b70),_0x2147ba=_0x34da52+=null==_0x3008f6?0x1:Math['random']()||0.1,_0x231627=_0x36473b['length'];
for(_0x464b70&&(_0x48a134=_0x1dd3ef===_0x49eac1||_0x1dd3ef||_0x464b70);
_0x10c28a!==_0x231627&&null!=(_0x3ace91=_0x36473b[_0x10c28a]);
_0x10c28a++){
if(_0x18137b&&_0x3ace91){
_0x4b68fd=0x0;
for(_0x1dd3ef||_0x3ace91['ownerDocument']===_0x49eac1||(_0xb97a80(_0x3ace91),_0x441282=!_0x15f78b);
_0x33a474=_0x1b0a6d[_0x4b68fd++];
)if(_0x33a474(_0x3ace91,_0x1dd3ef||_0x49eac1,_0x441282)){
_0x5b8da8['push'](_0x3ace91);
break;

}_0x464b70&&(_0x34da52=_0x2147ba);

}_0x439511&&((_0x3ace91=!_0x33a474&&_0x3ace91)&&_0x903ba1--,_0x15699d&&_0x328daf['push'](_0x3ace91));

}if(_0x903ba1+=_0x10c28a,_0x439511&&_0x10c28a!==_0x903ba1){
for(_0x4b68fd=0x0;
_0x33a474=_0x197781[_0x4b68fd++];
)_0x33a474(_0x328daf,_0x4e0034,_0x1dd3ef,_0x441282);
if(_0x15699d){
if(0x0<_0x903ba1){
for(;
_0x10c28a--;
)_0x328daf[_0x10c28a]||_0x4e0034[_0x10c28a]||(_0x4e0034[_0x10c28a]=_0x7de0c0['call'](_0x5b8da8));

}_0x4e0034=_0x534653(_0x4e0034);

}_0x151509['apply'](_0x5b8da8,_0x4e0034),_0x464b70&&!_0x15699d&&0x0<_0x4e0034['length']&&0x1<_0x903ba1+_0x197781['length']&&_0x59c9a4['uniqueSort'](_0x5b8da8);

}return _0x464b70&&(_0x34da52=_0x2147ba,_0x48a134=_0x3008f6),_0x328daf;

},_0x277e61=_0x439511?_0x3d66bb(_0x277e61):_0x277e61,_0x277e61=_0x1b6cdc(_0x18538e,_0x277e61);
_0x277e61['selector']=_0x18538e;

}return _0x277e61;

},_0x2d3a83=_0x59c9a4['select']=function(_0x1f69a2,_0xe5c3dc,_0x35526e,_0xa1af6d){
var _0x2f1e42,_0x40abdd,_0x22767a,_0x30a70c,_0x120231,_0x24e31c='function'==typeof _0x1f69a2&&_0x1f69a2,_0x49a96d=!_0xa1af6d&&_0x2f1a16(_0x1f69a2=_0x24e31c['selector']||_0x1f69a2);
if(_0x35526e=_0x35526e||[],0x1===_0x49a96d['length']){
if(_0x40abdd=_0x49a96d[0x0]=_0x49a96d[0x0]['slice'](0x0),0x2<_0x40abdd['length']&&'ID'===(_0x22767a=_0x40abdd[0x0])['type']&&0x9===_0xe5c3dc['nodeType']&&_0x15f78b&&_0x2a4514['relative'][_0x40abdd[0x1]['type']]){
if(_0xe5c3dc=(_0x2a4514['find']['ID'](_0x22767a['matches'][0x0]['replace'](_0x2f3407,_0x489865),_0xe5c3dc)||[])[0x0],!_0xe5c3dc)return _0x35526e;
_0x24e31c&&(_0xe5c3dc=_0xe5c3dc['parentNode']),_0x1f69a2=_0x1f69a2['slice'](_0x40abdd['shift']()['value']['length']);

}for(_0x2f1e42=_0x304451['needsContext']['test'](_0x1f69a2)?0x0:_0x40abdd['length'];
_0x2f1e42--&&!(_0x22767a=_0x40abdd[_0x2f1e42],_0x2a4514['relative'][_0x30a70c=_0x22767a['type']]);
)if((_0x120231=_0x2a4514['find'][_0x30a70c])&&(_0xa1af6d=_0x120231(_0x22767a['matches'][0x0]['replace'](_0x2f3407,_0x489865),_0x5f0d00['test'](_0x40abdd[0x0]['type'])&&_0x45a520(_0xe5c3dc['parentNode'])||_0xe5c3dc))){
if(_0x40abdd['splice'](_0x2f1e42,0x1),_0x1f69a2=_0xa1af6d['length']&&_0x33f295(_0x40abdd),!_0x1f69a2)return _0x151509['apply'](_0x35526e,_0xa1af6d),_0x35526e;
break;

}
}return(_0x24e31c||_0x38a2c2(_0x1f69a2,_0x49a96d))(_0xa1af6d,_0xe5c3dc,!_0x15f78b,_0x35526e,!_0xe5c3dc||_0x5f0d00['test'](_0x1f69a2)&&_0x45a520(_0xe5c3dc['parentNode'])||_0xe5c3dc),_0x35526e;

},_0x4a3097['sortStable']=_0x1d59fb['split']('')['sort'](_0x2bed0c)['join']('')===_0x1d59fb,_0x4a3097['detectDuplicates']=!!_0x583c6f,_0xb97a80(),_0x4a3097['sortDetached']=_0x4fc9e7(function(_0x446a3e){
return 0x1&_0x446a3e['compareDocumentPosition'](_0x49eac1['createElement']('fieldset'));

}),_0x4fc9e7(function(_0x399916){
return _0x399916['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x399916['firstChild']['getAttribute']('href');

})||_0x275e29('type|href|height|width',function(_0x591593,_0x5ed5a0,_0x435c09){
if(!_0x435c09)return _0x591593['getAttribute'](_0x5ed5a0,'type'===_0x5ed5a0['toLowerCase']()?0x1:0x2);

}),_0x4a3097['attributes']&&_0x4fc9e7(function(_0xc442e4){
return _0xc442e4['innerHTML']='<input/>',_0xc442e4['firstChild']['setAttribute']('value',''),''===_0xc442e4['firstChild']['getAttribute']('value');

})||_0x275e29('value',function(_0x440228,_0x15dfaf,_0x3d751c){
if(!_0x3d751c&&'input'===_0x440228['nodeName']['toLowerCase']())return _0x440228['defaultValue'];

}),_0x4fc9e7(function(_0x39fc61){
return null==_0x39fc61['getAttribute']('disabled');

})||_0x275e29('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x5a1ada,_0x3d52db,_0x5ed52e){
var _0x262db0;
if(!_0x5ed52e)return!0x0===_0x5a1ada[_0x3d52db]?_0x3d52db['toLowerCase']():(_0x262db0=_0x5a1ada['getAttributeNode'](_0x3d52db))&&_0x262db0['specified']?_0x262db0['value']:null;

}),_0x59c9a4),_0x312326['find']=_0x43e06b,_0x312326['expr']=_0x43e06b['selectors'],_0x312326['expr'][':']=_0x312326['expr']['pseudos'],_0x312326['uniqueSort']=_0x312326['unique']=_0x43e06b['uniqueSort'],_0x312326['text']=_0x43e06b['getText'],_0x312326['isXMLDoc']=_0x43e06b['isXML'],_0x312326['contains']=_0x43e06b['contains'],_0x312326['escapeSelector']=_0x43e06b['escape'];
var _0x6cbc01=function(_0x25d2b1,_0xbaa21d,_0x1f0f07){
for(var _0x54c602=[],_0x56c7f2=void 0x0!==_0x1f0f07;
(_0x25d2b1=_0x25d2b1[_0xbaa21d])&&0x9!==_0x25d2b1['nodeType'];
)if(0x1===_0x25d2b1['nodeType']){
if(_0x56c7f2&&_0x312326(_0x25d2b1)['is'](_0x1f0f07))break;
_0x54c602['push'](_0x25d2b1);

}return _0x54c602;

},_0x3c1388=function(_0x213f86,_0x52d2af){
for(var _0xe4494f=[];
_0x213f86;
_0x213f86=_0x213f86['nextSibling'])0x1===_0x213f86['nodeType']&&_0x213f86!==_0x52d2af&&_0xe4494f['push'](_0x213f86);
return _0xe4494f;

},_0x2ef4ad=_0x312326['expr']['match']['needsContext'],_0x5a3a6d=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x2be354=/^.[^:#\[\.,]*$/;
_0x312326['filter']=function(_0x55300c,_0x32043e,_0x43da10){
var _0x707eb0=_0x32043e[0x0];
return _0x43da10&&(_0x55300c=':not('+_0x55300c+')'),0x1===_0x32043e['length']&&0x1===_0x707eb0['nodeType']?_0x312326['find']['matchesSelector'](_0x707eb0,_0x55300c)?[_0x707eb0]:[]:_0x312326['find']['matches'](_0x55300c,_0x312326['grep'](_0x32043e,function(_0x151d41){
return 0x1===_0x151d41['nodeType'];

}));

},_0x312326['fn']['extend']({
'find':function(_0x181f58){
var _0x269251,_0x393d31,_0x3ab549=this['length'],_0x3cf8ce=this;
if('string'!=typeof _0x181f58)return this['pushStack'](_0x312326(_0x181f58)['filter'](function(){
for(_0x269251=0x0;
_0x269251<_0x3ab549;
_0x269251++)if(_0x312326['contains'](_0x3cf8ce[_0x269251],this))return!0x0;

}));
_0x393d31=this['pushStack']([]);
for(_0x269251=0x0;
_0x269251<_0x3ab549;
_0x269251++)_0x312326['find'](_0x181f58,_0x3cf8ce[_0x269251],_0x393d31);
return 0x1<_0x3ab549?_0x312326['uniqueSort'](_0x393d31):_0x393d31;

},'filter':function(_0x1bd82d){
return this['pushStack'](_0x10f131(this,_0x1bd82d||[],!0x1));

},'not':function(_0x13b217){
return this['pushStack'](_0x10f131(this,_0x13b217||[],!0x0));

},'is':function(_0x18755a){
return!!_0x10f131(this,'string'==typeof _0x18755a&&_0x2ef4ad['test'](_0x18755a)?_0x312326(_0x18755a):_0x18755a||[],!0x1)['length'];

}
});
var _0x54fcf6,_0x3ea463=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x312326['fn']['init']=function(_0xf1694a,_0x3a477d,_0x51b7bd){
var _0x1851c6,_0x3e078c;
if(!_0xf1694a)return this;
if(_0x51b7bd=_0x51b7bd||_0x54fcf6,'string'==typeof _0xf1694a){
if(_0x1851c6='<'===_0xf1694a[0x0]&&'>'===_0xf1694a[_0xf1694a['length']-0x1]&&0x3<=_0xf1694a['length']?[null,_0xf1694a,null]:_0x3ea463['exec'](_0xf1694a),!_0x1851c6||!_0x1851c6[0x1]&&_0x3a477d)return!_0x3a477d||_0x3a477d['jquery']?(_0x3a477d||_0x51b7bd)['find'](_0xf1694a):this['constructor'](_0x3a477d)['find'](_0xf1694a);
if(_0x1851c6[0x1]){
if(_0x3a477d=_0x3a477d instanceof _0x312326?_0x3a477d[0x0]:_0x3a477d,_0x312326['merge'](this,_0x312326['parseHTML'](_0x1851c6[0x1],_0x3a477d&&_0x3a477d['nodeType']?_0x3a477d['ownerDocument']||_0x3a477d:_0x17783b,!0x0)),_0x5a3a6d['test'](_0x1851c6[0x1])&&_0x312326['isPlainObject'](_0x3a477d)){
for(_0x1851c6 in _0x3a477d)_0x312326['isFunction'](this[_0x1851c6])?this[_0x1851c6](_0x3a477d[_0x1851c6]):this['attr'](_0x1851c6,_0x3a477d[_0x1851c6]);

}return this;

}return _0x3e078c=_0x17783b['getElementById'](_0x1851c6[0x2]),_0x3e078c&&(this[0x0]=_0x3e078c,this['length']=0x1),this;

}return _0xf1694a['nodeType']?(this[0x0]=_0xf1694a,this['length']=0x1,this):_0x312326['isFunction'](_0xf1694a)?void 0x0!==_0x51b7bd['ready']?_0x51b7bd['ready'](_0xf1694a):_0xf1694a(_0x312326):_0x312326['makeArray'](_0xf1694a,this);

})['prototype']=_0x312326['fn'],_0x54fcf6=_0x312326(_0x17783b);
var _0x2f2f4a=/^(?:parents|prev(?:Until|All))/,_0x5f0b29={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x312326['fn']['extend']({
'has':function(_0x4b9baa){
var _0xa35c8a=_0x312326(_0x4b9baa,this),_0xae0797=_0xa35c8a['length'];
return this['filter'](function(){
for(var _0x3762ce=0x0;
_0x3762ce<_0xae0797;
_0x3762ce++)if(_0x312326['contains'](this,_0xa35c8a[_0x3762ce]))return!0x0;

});

},'closest':function(_0x2e1b68,_0x7a291b){
var _0x5315ab,_0x5a95ee=0x0,_0x201286=this['length'],_0x58fe96=[],_0x1b4ab0='string'!=typeof _0x2e1b68&&_0x312326(_0x2e1b68);
if(!_0x2ef4ad['test'](_0x2e1b68)){
for(;
_0x5a95ee<_0x201286;
_0x5a95ee++)for(_0x5315ab=this[_0x5a95ee];
_0x5315ab&&_0x5315ab!==_0x7a291b;
_0x5315ab=_0x5315ab['parentNode'])if(0xb>_0x5315ab['nodeType']&&(_0x1b4ab0?-0x1<_0x1b4ab0['index'](_0x5315ab):0x1===_0x5315ab['nodeType']&&_0x312326['find']['matchesSelector'](_0x5315ab,_0x2e1b68))){
_0x58fe96['push'](_0x5315ab);
break;

}
}return this['pushStack'](0x1<_0x58fe96['length']?_0x312326['uniqueSort'](_0x58fe96):_0x58fe96);

},'index':function(_0x257054){
return _0x257054?'string'==typeof _0x257054?_0xc4ee9e['call'](_0x312326(_0x257054),this[0x0]):_0xc4ee9e['call'](this,_0x257054['jquery']?_0x257054[0x0]:_0x257054):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x1561de,_0x5ea961){
return this['pushStack'](_0x312326['uniqueSort'](_0x312326['merge'](this['get'](),_0x312326(_0x1561de,_0x5ea961))));

},'addBack':function(_0x47d1b9){
return this['add'](null==_0x47d1b9?this['prevObject']:this['prevObject']['filter'](_0x47d1b9));

}
}),_0x312326['each']({
'parent':function(_0x559c11){
return(_0x559c11=_0x559c11['parentNode'])&&0xb!==_0x559c11['nodeType']?_0x559c11:null;

},'parents':function(_0x1ab8be){
return _0x6cbc01(_0x1ab8be,'parentNode');

},'parentsUntil':function(_0x5e445a,_0x4bcc8e,_0x2ae8a9){
return _0x6cbc01(_0x5e445a,'parentNode',_0x2ae8a9);

},'next':function(_0x1b559b){
return _0x4a5f6d(_0x1b559b,'nextSibling');

},'prev':function(_0x1198d3){
return _0x4a5f6d(_0x1198d3,'previousSibling');

},'nextAll':function(_0xdbcedd){
return _0x6cbc01(_0xdbcedd,'nextSibling');

},'prevAll':function(_0x4fca8f){
return _0x6cbc01(_0x4fca8f,'previousSibling');

},'nextUntil':function(_0x11a737,_0xdc7299,_0x4e754a){
return _0x6cbc01(_0x11a737,'nextSibling',_0x4e754a);

},'prevUntil':function(_0x21eab1,_0x1df9dd,_0x2d5018){
return _0x6cbc01(_0x21eab1,'previousSibling',_0x2d5018);

},'siblings':function(_0x489302){
return _0x3c1388((_0x489302['parentNode']||{

})['firstChild'],_0x489302);

},'children':function(_0x5f36ff){
return _0x3c1388(_0x5f36ff['firstChild']);

},'contents':function(_0x593038){
return _0x478521(_0x593038,'iframe')?_0x593038['contentDocument']:(_0x478521(_0x593038,'template')&&(_0x593038=_0x593038['content']||_0x593038),_0x312326['merge']([],_0x593038['childNodes']));

}
},function(_0x530f8c,_0x55bbfb){
_0x312326['fn'][_0x530f8c]=function(_0x51ad02,_0x65496a){
var _0x40d968=_0x312326['map'](this,_0x55bbfb,_0x51ad02);
return'Until'!==_0x530f8c['slice'](-0x5)&&(_0x65496a=_0x51ad02),_0x65496a&&'string'==typeof _0x65496a&&(_0x40d968=_0x312326['filter'](_0x65496a,_0x40d968)),0x1<this['length']&&(_0x5f0b29[_0x530f8c]||_0x312326['uniqueSort'](_0x40d968),_0x2f2f4a['test'](_0x530f8c)&&_0x40d968['reverse']()),this['pushStack'](_0x40d968);

};

});
var _0x817dcb=/[^\x20\t\r\n\f]+/g;
_0x312326['Callbacks']=function(_0x3c14be){
var _0x29fe8d;
if('string'==typeof _0x3c14be){
var _0x2aaa88={

};
_0x29fe8d=(_0x312326['each'](_0x3c14be['match'](_0x817dcb)||[],function(_0x22ff1e,_0x38e380){
_0x2aaa88[_0x38e380]=!0x0;

}),_0x2aaa88);

}else _0x29fe8d=_0x312326['extend']({

},_0x3c14be);
_0x3c14be=_0x29fe8d;
var _0x3e3632,_0x1171dc,_0x383576,_0x155ca0,_0x35ecd8=[],_0x1a9e11=[],_0x397454=-0x1,_0x5f5226=function(){
_0x155ca0=_0x155ca0||_0x3c14be['once'];
for(_0x383576=_0x3e3632=!0x0;
_0x1a9e11['length'];
_0x397454=-0x1)for(_0x1171dc=_0x1a9e11['shift']();
++_0x397454<_0x35ecd8['length'];
)!0x1===_0x35ecd8[_0x397454]['apply'](_0x1171dc[0x0],_0x1171dc[0x1])&&_0x3c14be['stopOnFalse']&&(_0x397454=_0x35ecd8['length'],_0x1171dc=!0x1);
_0x3c14be['memory']||(_0x1171dc=!0x1),_0x3e3632=!0x1,_0x155ca0&&(_0x35ecd8=_0x1171dc?[]:'');

},_0xc8719c={
'add':function(){
return _0x35ecd8&&(_0x1171dc&&!_0x3e3632&&(_0x397454=_0x35ecd8['length']-0x1,_0x1a9e11['push'](_0x1171dc)),function _0x468ea3(_0x53c3e5){
_0x312326['each'](_0x53c3e5,function(_0xe77b4c,_0x1ade2f){
_0x312326['isFunction'](_0x1ade2f)?_0x3c14be['unique']&&_0xc8719c['has'](_0x1ade2f)||_0x35ecd8['push'](_0x1ade2f):_0x1ade2f&&_0x1ade2f['length']&&'string'!==_0x312326['type'](_0x1ade2f)&&_0x468ea3(_0x1ade2f);

});

}(arguments),_0x1171dc&&!_0x3e3632&&_0x5f5226()),this;

},'remove':function(){
return _0x312326['each'](arguments,function(_0x15d5bd,_0x1a481f){
for(var _0x6b9204;
-0x1<(_0x6b9204=_0x312326['inArray'](_0x1a481f,_0x35ecd8,_0x6b9204));
)_0x35ecd8['splice'](_0x6b9204,0x1),_0x6b9204<=_0x397454&&_0x397454--;

}),this;

},'has':function(_0x5b651f){
return _0x5b651f?-0x1<_0x312326['inArray'](_0x5b651f,_0x35ecd8):0x0<_0x35ecd8['length'];

},'empty':function(){
return _0x35ecd8&&(_0x35ecd8=[]),this;

},'disable':function(){
return _0x155ca0=_0x1a9e11=[],_0x35ecd8=_0x1171dc='',this;

},'disabled':function(){
return!_0x35ecd8;

},'lock':function(){
return _0x155ca0=_0x1a9e11=[],_0x1171dc||_0x3e3632||(_0x35ecd8=_0x1171dc=''),this;

},'locked':function(){
return!!_0x155ca0;

},'fireWith':function(_0x36f5da,_0x36b522){
return _0x155ca0||(_0x36b522=_0x36b522||[],_0x36b522=[_0x36f5da,_0x36b522['slice']?_0x36b522['slice']():_0x36b522],_0x1a9e11['push'](_0x36b522),_0x3e3632||_0x5f5226()),this;

},'fire':function(){
return _0xc8719c['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x383576;

}
};
return _0xc8719c;

},_0x312326['extend']({
'Deferred':function(_0x2245c1){
var _0x24e592=[['notify','progress',_0x312326['Callbacks']('memory'),_0x312326['Callbacks']('memory'),0x2],['resolve','done',_0x312326['Callbacks']('once\x20memory'),_0x312326['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x312326['Callbacks']('once\x20memory'),_0x312326['Callbacks']('once\x20memory'),0x1,'rejected']],_0x4ddc1c='pending',_0x552b59={
'state':function(){
return _0x4ddc1c;

},'always':function(){
return _0x16d179['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x4928a9){
return _0x552b59['then'](null,_0x4928a9);

},'pipe':function(){
var _0x3dcc86=arguments;
return _0x312326['Deferred'](function(_0x48fa92){
_0x312326['each'](_0x24e592,function(_0x105a58,_0x590fcd){
var _0x11e839=_0x312326['isFunction'](_0x3dcc86[_0x590fcd[0x4]])&&_0x3dcc86[_0x590fcd[0x4]];
_0x16d179[_0x590fcd[0x1]](function(){
var _0x56276e=_0x11e839&&_0x11e839['apply'](this,arguments);
_0x56276e&&_0x312326['isFunction'](_0x56276e['promise'])?_0x56276e['promise']()['progress'](_0x48fa92['notify'])['done'](_0x48fa92['resolve'])['fail'](_0x48fa92['reject']):_0x48fa92[_0x590fcd[0x0]+'With'](this,_0x11e839?[_0x56276e]:arguments);

});

}),_0x3dcc86=null;

})['promise']();

},'then':function(_0x422faf,_0x210879,_0x2807c3){
function _0x23a66c(_0x1c6af7,_0x3f73e4,_0x38ce86,_0x1dd040){
return function(){
var _0xa5a6d3=this,_0x11530f=arguments,_0x4ba038=function(){
var _0x33123b,_0x30888c;
if(!(_0x1c6af7<_0x4998a5)){
if(_0x33123b=_0x38ce86['apply'](_0xa5a6d3,_0x11530f),_0x33123b===_0x3f73e4['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x30888c=_0x33123b&&('object'==typeof _0x33123b||'function'==typeof _0x33123b)&&_0x33123b['then'],_0x312326['isFunction'](_0x30888c)?_0x1dd040?_0x30888c['call'](_0x33123b,_0x23a66c(_0x4998a5,_0x3f73e4,_0x4b76ff,_0x1dd040),_0x23a66c(_0x4998a5,_0x3f73e4,_0x52151f,_0x1dd040)):(_0x4998a5++,_0x30888c['call'](_0x33123b,_0x23a66c(_0x4998a5,_0x3f73e4,_0x4b76ff,_0x1dd040),_0x23a66c(_0x4998a5,_0x3f73e4,_0x52151f,_0x1dd040),_0x23a66c(_0x4998a5,_0x3f73e4,_0x4b76ff,_0x3f73e4['notifyWith']))):(_0x38ce86!==_0x4b76ff&&(_0xa5a6d3=void 0x0,_0x11530f=[_0x33123b]),(_0x1dd040||_0x3f73e4['resolveWith'])(_0xa5a6d3,_0x11530f));

}
},_0xafb278=_0x1dd040?_0x4ba038:function(){
try{
_0x4ba038();

}catch(_0x47dccf){
_0x312326['Deferred']['exceptionHook']&&_0x312326['Deferred']['exceptionHook'](_0x47dccf,_0xafb278['stackTrace']),_0x1c6af7+0x1>=_0x4998a5&&(_0x38ce86!==_0x52151f&&(_0xa5a6d3=void 0x0,_0x11530f=[_0x47dccf]),_0x3f73e4['rejectWith'](_0xa5a6d3,_0x11530f));

}
};
_0x1c6af7?_0xafb278():(_0x312326['Deferred']['getStackHook']&&(_0xafb278['stackTrace']=_0x312326['Deferred']['getStackHook']()),_0x5e5943['setTimeout'](_0xafb278));

};

}var _0x4998a5=0x0;
return _0x312326['Deferred'](function(_0x2500d8){
_0x24e592[0x0][0x3]['add'](_0x23a66c(0x0,_0x2500d8,_0x312326['isFunction'](_0x2807c3)?_0x2807c3:_0x4b76ff,_0x2500d8['notifyWith'])),_0x24e592[0x1][0x3]['add'](_0x23a66c(0x0,_0x2500d8,_0x312326['isFunction'](_0x422faf)?_0x422faf:_0x4b76ff)),_0x24e592[0x2][0x3]['add'](_0x23a66c(0x0,_0x2500d8,_0x312326['isFunction'](_0x210879)?_0x210879:_0x52151f));

})['promise']();

},'promise':function(_0x7ae19b){
return null!=_0x7ae19b?_0x312326['extend'](_0x7ae19b,_0x552b59):_0x552b59;

}
},_0x16d179={

};
return _0x312326['each'](_0x24e592,function(_0x11bebe,_0x378484){
var _0x2fddb4=_0x378484[0x2],_0x5aaa15=_0x378484[0x5];
_0x552b59[_0x378484[0x1]]=_0x2fddb4['add'],_0x5aaa15&&_0x2fddb4['add'](function(){
_0x4ddc1c=_0x5aaa15;

},_0x24e592[0x3-_0x11bebe][0x2]['disable'],_0x24e592[0x0][0x2]['lock']),_0x2fddb4['add'](_0x378484[0x3]['fire']),_0x16d179[_0x378484[0x0]]=function(){
return _0x16d179[_0x378484[0x0]+'With'](this===_0x16d179?void 0x0:this,arguments),this;

},_0x16d179[_0x378484[0x0]+'With']=_0x2fddb4['fireWith'];

}),_0x552b59['promise'](_0x16d179),_0x2245c1&&_0x2245c1['call'](_0x16d179,_0x16d179),_0x16d179;

},'when':function(_0x53b4cf){
var _0x46c0db=arguments['length'],_0x31a97f=_0x46c0db,_0x1743ba=Array(_0x31a97f),_0x5009cd=_0x303bdb['call'](arguments),_0x1a48d3=_0x312326['Deferred'](),_0x470d49=function(_0x1e4a26){
return function(_0x4a9f43){
_0x1743ba[_0x1e4a26]=this,_0x5009cd[_0x1e4a26]=0x1<arguments['length']?_0x303bdb['call'](arguments):_0x4a9f43,--_0x46c0db||_0x1a48d3['resolveWith'](_0x1743ba,_0x5009cd);

};

};
if(0x1>=_0x46c0db&&(_0x31adfc(_0x53b4cf,_0x1a48d3['done'](_0x470d49(_0x31a97f))['resolve'],_0x1a48d3['reject'],!_0x46c0db),'pending'===_0x1a48d3['state']()||_0x312326['isFunction'](_0x5009cd[_0x31a97f]&&_0x5009cd[_0x31a97f]['then'])))return _0x1a48d3['then']();
for(;
_0x31a97f--;
)_0x31adfc(_0x5009cd[_0x31a97f],_0x470d49(_0x31a97f),_0x1a48d3['reject']);
return _0x1a48d3['promise']();

}
});
var _0x203f5c=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x312326['Deferred']['exceptionHook']=function(_0x116255,_0x1e2390){
_0x5e5943['console']&&_0x5e5943['console']['warn']&&_0x116255&&_0x203f5c['test'](_0x116255['name'])&&_0x5e5943['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x116255['message'],_0x116255['stack'],_0x1e2390);

},_0x312326['readyException']=function(_0xe2a2f2){
_0x5e5943['setTimeout'](function(){
throw _0xe2a2f2;

});

};
var _0x499dcd=_0x312326['Deferred']();
_0x312326['fn']['ready']=function(_0x347036){
return _0x499dcd['then'](_0x347036)['catch'](function(_0x2186d7){
_0x312326['readyException'](_0x2186d7);

}),this;

},_0x312326['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x1dc05b){
(!0x0===_0x1dc05b?--_0x312326['readyWait']:_0x312326['isReady'])||(_0x312326['isReady']=!0x0,!0x0!==_0x1dc05b&&0x0<--_0x312326['readyWait']||_0x499dcd['resolveWith'](_0x17783b,[_0x312326]));

}
}),_0x312326['ready']['then']=_0x499dcd['then'],'complete'===_0x17783b['readyState']||'loading'!==_0x17783b['readyState']&&!_0x17783b['documentElement']['doScroll']?_0x5e5943['setTimeout'](_0x312326['ready']):(_0x17783b['addEventListener']('DOMContentLoaded',_0x584e17),_0x5e5943['addEventListener']('load',_0x584e17));
var _0x3f4065=function(_0x363841,_0x237b9f,_0x11b012,_0x65ec9f,_0x1390df,_0x3d030c,_0x2bfa58){
var _0x18e72b=0x0,_0x19e62b=_0x363841['length'],_0x366ff8=null==_0x11b012;
if('object'===_0x312326['type'](_0x11b012)){
for(_0x18e72b in(_0x1390df=!0x0,_0x11b012))_0x3f4065(_0x363841,_0x237b9f,_0x18e72b,_0x11b012[_0x18e72b],!0x0,_0x3d030c,_0x2bfa58);

}else{
if(void 0x0!==_0x65ec9f&&(_0x1390df=!0x0,_0x312326['isFunction'](_0x65ec9f)||(_0x2bfa58=!0x0),_0x366ff8&&(_0x2bfa58?(_0x237b9f['call'](_0x363841,_0x65ec9f),_0x237b9f=null):(_0x366ff8=_0x237b9f,_0x237b9f=function(_0x2f0e78,_0x209382,_0x4e4366){
return _0x366ff8['call'](_0x312326(_0x2f0e78),_0x4e4366);

})),_0x237b9f)){
for(;
_0x18e72b<_0x19e62b;
_0x18e72b++)_0x237b9f(_0x363841[_0x18e72b],_0x11b012,_0x2bfa58?_0x65ec9f:_0x65ec9f['call'](_0x363841[_0x18e72b],_0x18e72b,_0x237b9f(_0x363841[_0x18e72b],_0x11b012)));

}
}return _0x1390df?_0x363841:_0x366ff8?_0x237b9f['call'](_0x363841):_0x19e62b?_0x237b9f(_0x363841[0x0],_0x11b012):_0x3d030c;

},_0x2ca487=function(_0x3eebc2){
return 0x1===_0x3eebc2['nodeType']||0x9===_0x3eebc2['nodeType']||!+_0x3eebc2['nodeType'];

};
_0x366ced['uid']=0x1,_0x366ced['prototype']={
'cache':function(_0x46a446){
var _0x1b9247=_0x46a446[this['expando']];
return _0x1b9247||(_0x1b9247={

},_0x2ca487(_0x46a446)&&(_0x46a446['nodeType']?_0x46a446[this['expando']]=_0x1b9247:Object['defineProperty'](_0x46a446,this['expando'],{
'value':_0x1b9247,'configurable':!0x0
}))),_0x1b9247;

},'set':function(_0x8207a9,_0x43d5b1,_0x4a5e2e){
var _0x1ad9b7;
_0x8207a9=this['cache'](_0x8207a9);
if('string'==typeof _0x43d5b1)_0x8207a9[_0x312326['camelCase'](_0x43d5b1)]=_0x4a5e2e;
else{
for(_0x1ad9b7 in _0x43d5b1)_0x8207a9[_0x312326['camelCase'](_0x1ad9b7)]=_0x43d5b1[_0x1ad9b7];

}return _0x8207a9;

},'get':function(_0x4ce855,_0x3ca70c){
return void 0x0===_0x3ca70c?this['cache'](_0x4ce855):_0x4ce855[this['expando']]&&_0x4ce855[this['expando']][_0x312326['camelCase'](_0x3ca70c)];

},'access':function(_0x3b2447,_0x1f1ea7,_0x3be48e){
return void 0x0===_0x1f1ea7||_0x1f1ea7&&'string'==typeof _0x1f1ea7&&void 0x0===_0x3be48e?this['get'](_0x3b2447,_0x1f1ea7):(this['set'](_0x3b2447,_0x1f1ea7,_0x3be48e),void 0x0!==_0x3be48e?_0x3be48e:_0x1f1ea7);

},'remove':function(_0x616690,_0x111854){
var _0x1bf504,_0x2addeb=_0x616690[this['expando']];
if(void 0x0!==_0x2addeb){
if(void 0x0!==_0x111854){
Array['isArray'](_0x111854)?_0x111854=_0x111854['map'](_0x312326['camelCase']):(_0x111854=_0x312326['camelCase'](_0x111854),_0x111854=_0x111854 in _0x2addeb?[_0x111854]:_0x111854['match'](_0x817dcb)||[]);
for(_0x1bf504=_0x111854['length'];
_0x1bf504--;
)delete _0x2addeb[_0x111854[_0x1bf504]];

}(void 0x0===_0x111854||_0x312326['isEmptyObject'](_0x2addeb))&&(_0x616690['nodeType']?_0x616690[this['expando']]=void 0x0:delete _0x616690[this['expando']]);

}
},'hasData':function(_0xca3bb9){
return _0xca3bb9=_0xca3bb9[this['expando']],void 0x0!==_0xca3bb9&&!_0x312326['isEmptyObject'](_0xca3bb9);

}
};
var _0x4ba089=new _0x366ced(),_0x569983=new _0x366ced(),_0x31b9bb=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x367476=/[A-Z]/g;
_0x312326['extend']({
'hasData':function(_0x535f95){
return _0x569983['hasData'](_0x535f95)||_0x4ba089['hasData'](_0x535f95);

},'data':function(_0x44a7e2,_0x8f45d4,_0x5edeb1){
return _0x569983['access'](_0x44a7e2,_0x8f45d4,_0x5edeb1);

},'removeData':function(_0x19ed1f,_0x190d59){
_0x569983['remove'](_0x19ed1f,_0x190d59);

},'_data':function(_0x1bb6df,_0x148bc6,_0x151d0d){
return _0x4ba089['access'](_0x1bb6df,_0x148bc6,_0x151d0d);

},'_removeData':function(_0x45c903,_0x12c049){
_0x4ba089['remove'](_0x45c903,_0x12c049);

}
}),_0x312326['fn']['extend']({
'data':function(_0x21f16e,_0x5f00e6){
var _0x3fa62f,_0x269551,_0x25e799,_0x5aba75=this[0x0],_0x5bb6a1=_0x5aba75&&_0x5aba75['attributes'];
if(void 0x0===_0x21f16e){
if(this['length']&&(_0x25e799=_0x569983['get'](_0x5aba75),0x1===_0x5aba75['nodeType']&&!_0x4ba089['get'](_0x5aba75,'hasDataAttrs'))){
for(_0x3fa62f=_0x5bb6a1['length'];
_0x3fa62f--;
)_0x5bb6a1[_0x3fa62f]&&(_0x269551=_0x5bb6a1[_0x3fa62f]['name'],0x0===_0x269551['indexOf']('data-')&&(_0x269551=_0x312326['camelCase'](_0x269551['slice'](0x5)),_0x2a3153(_0x5aba75,_0x269551,_0x25e799[_0x269551])));
_0x4ba089['set'](_0x5aba75,'hasDataAttrs',!0x0);

}return _0x25e799;

}return'object'==typeof _0x21f16e?this['each'](function(){
_0x569983['set'](this,_0x21f16e);

}):_0x3f4065(this,function(_0x4433fc){
var _0x334b37;
if(_0x5aba75&&void 0x0===_0x4433fc){
if((_0x334b37=_0x569983['get'](_0x5aba75,_0x21f16e),void 0x0!==_0x334b37)||(_0x334b37=_0x2a3153(_0x5aba75,_0x21f16e),void 0x0!==_0x334b37))return _0x334b37;

}else this['each'](function(){
_0x569983['set'](this,_0x21f16e,_0x4433fc);

});

},null,_0x5f00e6,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x47526a){
return this['each'](function(){
_0x569983['remove'](this,_0x47526a);

});

}
}),_0x312326['extend']({
'queue':function(_0x337abf,_0x210d3f,_0x519c9c){
var _0x3f2931;
if(_0x337abf)return _0x210d3f=(_0x210d3f||'fx')+'queue',_0x3f2931=_0x4ba089['get'](_0x337abf,_0x210d3f),_0x519c9c&&(!_0x3f2931||Array['isArray'](_0x519c9c)?_0x3f2931=_0x4ba089['access'](_0x337abf,_0x210d3f,_0x312326['makeArray'](_0x519c9c)):_0x3f2931['push'](_0x519c9c)),_0x3f2931||[];

},'dequeue':function(_0x118b34,_0x51b9ea){
_0x51b9ea=_0x51b9ea||'fx';
var _0x50b07d=_0x312326['queue'](_0x118b34,_0x51b9ea),_0x222ea0=_0x50b07d['length'],_0xd5d569=_0x50b07d['shift'](),_0x76ca18=_0x312326['_queueHooks'](_0x118b34,_0x51b9ea),_0x10c105=function(){
_0x312326['dequeue'](_0x118b34,_0x51b9ea);

};
'inprogress'===_0xd5d569&&(_0xd5d569=_0x50b07d['shift'](),_0x222ea0--),_0xd5d569&&('fx'===_0x51b9ea&&_0x50b07d['unshift']('inprogress'),delete _0x76ca18['stop'],_0xd5d569['call'](_0x118b34,_0x10c105,_0x76ca18)),!_0x222ea0&&_0x76ca18&&_0x76ca18['empty']['fire']();

},'_queueHooks':function(_0x3504de,_0x52ac7a){
var _0x4d619f=_0x52ac7a+'queueHooks';
return _0x4ba089['get'](_0x3504de,_0x4d619f)||_0x4ba089['access'](_0x3504de,_0x4d619f,{
'empty':_0x312326['Callbacks']('once\x20memory')['add'](function(){
_0x4ba089['remove'](_0x3504de,[_0x52ac7a+'queue',_0x4d619f]);

})
});

}
}),_0x312326['fn']['extend']({
'queue':function(_0x449685,_0x296e5c){
var _0x3c3d4d=0x2;
return'string'!=typeof _0x449685&&(_0x296e5c=_0x449685,_0x449685='fx',_0x3c3d4d--),arguments['length']<_0x3c3d4d?_0x312326['queue'](this[0x0],_0x449685):void 0x0===_0x296e5c?this:this['each'](function(){
var _0xdf3ddd=_0x312326['queue'](this,_0x449685,_0x296e5c);
_0x312326['_queueHooks'](this,_0x449685),'fx'===_0x449685&&'inprogress'!==_0xdf3ddd[0x0]&&_0x312326['dequeue'](this,_0x449685);

});

},'dequeue':function(_0x26a86c){
return this['each'](function(){
_0x312326['dequeue'](this,_0x26a86c);

});

},'clearQueue':function(_0x5f4245){
return this['queue'](_0x5f4245||'fx',[]);

},'promise':function(_0x2b047c,_0x3c182d){
var _0x67ed47,_0x298c61=0x1,_0x5f536a=_0x312326['Deferred'](),_0xb395fd=this,_0x11d925=this['length'],_0xfa048d=function(){
--_0x298c61||_0x5f536a['resolveWith'](_0xb395fd,[_0xb395fd]);

};
'string'!=typeof _0x2b047c&&(_0x3c182d=_0x2b047c,_0x2b047c=void 0x0);
for(_0x2b047c=_0x2b047c||'fx';
_0x11d925--;
)(_0x67ed47=_0x4ba089['get'](_0xb395fd[_0x11d925],_0x2b047c+'queueHooks'))&&_0x67ed47['empty']&&(_0x298c61++,_0x67ed47['empty']['add'](_0xfa048d));
return _0xfa048d(),_0x5f536a['promise'](_0x3c182d);

}
});
var _0x11dfd9=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x367103=RegExp('^(?:([+-])=|)('+_0x11dfd9+')([a-z%]*)$','i'),_0x9b848e=['Top','Right','Bottom','Left'],_0x39bd08=function(_0x5fe398,_0x471cff){
return _0x5fe398=_0x471cff||_0x5fe398,'none'===_0x5fe398['style']['display']||''===_0x5fe398['style']['display']&&_0x312326['contains'](_0x5fe398['ownerDocument'],_0x5fe398)&&'none'===_0x312326['css'](_0x5fe398,'display');

},_0x57c07b=function(_0x723fb0,_0x281d6f,_0x1f288d,_0x470cf4){
var _0x266867,_0x131a32={

};
for(_0x266867 in _0x281d6f)_0x131a32[_0x266867]=_0x723fb0['style'][_0x266867],_0x723fb0['style'][_0x266867]=_0x281d6f[_0x266867];
_0x1f288d=_0x1f288d['apply'](_0x723fb0,_0x470cf4||[]);
for(_0x266867 in _0x281d6f)_0x723fb0['style'][_0x266867]=_0x131a32[_0x266867];
return _0x1f288d;

},_0x3a79f2={

};
_0x312326['fn']['extend']({
'show':function(){
return _0x7b9b74(this,!0x0);

},'hide':function(){
return _0x7b9b74(this);

},'toggle':function(_0x3baa8a){
return'boolean'==typeof _0x3baa8a?_0x3baa8a?this['show']():this['hide']():this['each'](function(){
_0x39bd08(this)?_0x312326(this)['show']():_0x312326(this)['hide']();

});

}
});
var _0x359288=/^(?:checkbox|radio)$/i,_0x2c3892=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x9fac07=/^$|\/(?:java|ecma)script/i,_0x17a4bc={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x17a4bc['optgroup']=_0x17a4bc['option'],_0x17a4bc['tbody']=_0x17a4bc['tfoot']=_0x17a4bc['colgroup']=_0x17a4bc['caption']=_0x17a4bc['thead'],_0x17a4bc['th']=_0x17a4bc['td'];
var _0x1bc16a=/<|&#?\w+;
/,_0x2ce7b6=_0x17783b['createDocumentFragment']()['appendChild'](_0x17783b['createElement']('div')),_0x59eef1=_0x17783b['createElement']('input');
_0x59eef1['setAttribute']('type','radio'),_0x59eef1['setAttribute']('checked','checked'),_0x59eef1['setAttribute']('name','t'),_0x2ce7b6['appendChild'](_0x59eef1),_0x41567b['checkClone']=_0x2ce7b6['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x2ce7b6['innerHTML']='<textarea>x</textarea>',_0x41567b['noCloneChecked']=!!_0x2ce7b6['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x31c5b7=_0x17783b['documentElement'],_0x3f1855=/^key/,_0x5ba3e5=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x3bf478=/^([^.]*)(?:\.(.+)|)/;
_0x312326['event']={
'global':{

},'add':function(_0x19546f,_0x31b6f4,_0xb95f99,_0x1a047a,_0x5d79ed){
var _0x370f29,_0x4ee292,_0x5b0f82,_0x18c860,_0x3e0136,_0x35fbbb,_0x56feb0,_0x382283,_0x1cb58f,_0x1a29f0;
if(_0x3e0136=_0x4ba089['get'](_0x19546f)){
_0xb95f99['handler']&&(_0x370f29=_0xb95f99,_0xb95f99=_0x370f29['handler'],_0x5d79ed=_0x370f29['selector']),_0x5d79ed&&_0x312326['find']['matchesSelector'](_0x31c5b7,_0x5d79ed),_0xb95f99['guid']||(_0xb95f99['guid']=_0x312326['guid']++),(_0x18c860=_0x3e0136['events'])||(_0x18c860=_0x3e0136['events']={

}),(_0x4ee292=_0x3e0136['handle'])||(_0x4ee292=_0x3e0136['handle']=function(_0x42f825){
return'undefined'!=typeof _0x312326&&_0x312326['event']['triggered']!==_0x42f825['type']?_0x312326['event']['dispatch']['apply'](_0x19546f,arguments):void 0x0;

}),_0x31b6f4=(_0x31b6f4||'')['match'](_0x817dcb)||[''];
for(_0x3e0136=_0x31b6f4['length'];
_0x3e0136--;
)_0x5b0f82=_0x3bf478['exec'](_0x31b6f4[_0x3e0136])||[],_0x1cb58f=_0x1a29f0=_0x5b0f82[0x1],_0x5b0f82=(_0x5b0f82[0x2]||'')['split']('.')['sort'](),_0x1cb58f&&(_0x56feb0=_0x312326['event']['special'][_0x1cb58f]||{

},_0x1cb58f=(_0x5d79ed?_0x56feb0['delegateType']:_0x56feb0['bindType'])||_0x1cb58f,_0x56feb0=_0x312326['event']['special'][_0x1cb58f]||{

},_0x35fbbb=_0x312326['extend']({
'type':_0x1cb58f,'origType':_0x1a29f0,'data':_0x1a047a,'handler':_0xb95f99,'guid':_0xb95f99['guid'],'selector':_0x5d79ed,'needsContext':_0x5d79ed&&_0x312326['expr']['match']['needsContext']['test'](_0x5d79ed),'namespace':_0x5b0f82['join']('.')
},_0x370f29),(_0x382283=_0x18c860[_0x1cb58f])||(_0x382283=_0x18c860[_0x1cb58f]=[],_0x382283['delegateCount']=0x0,_0x56feb0['setup']&&!0x1!==_0x56feb0['setup']['call'](_0x19546f,_0x1a047a,_0x5b0f82,_0x4ee292)||_0x19546f['addEventListener']&&_0x19546f['addEventListener'](_0x1cb58f,_0x4ee292)),_0x56feb0['add']&&(_0x56feb0['add']['call'](_0x19546f,_0x35fbbb),_0x35fbbb['handler']['guid']||(_0x35fbbb['handler']['guid']=_0xb95f99['guid'])),_0x5d79ed?_0x382283['splice'](_0x382283['delegateCount']++,0x0,_0x35fbbb):_0x382283['push'](_0x35fbbb),_0x312326['event']['global'][_0x1cb58f]=!0x0);

}
},'remove':function(_0x2e68cb,_0xd7a79f,_0x199cc6,_0x3544fb,_0x2fde13){
var _0x3b488,_0xbc5cb4,_0xaeb9e0,_0x77ab5c,_0x5dd5f6,_0x8f4c66,_0x20e1c6,_0x451575,_0x2df696,_0x1a44b7,_0x4b3020,_0x418e9a=_0x4ba089['hasData'](_0x2e68cb)&&_0x4ba089['get'](_0x2e68cb);
if(_0x418e9a&&(_0x77ab5c=_0x418e9a['events'])){
_0xd7a79f=(_0xd7a79f||'')['match'](_0x817dcb)||[''];
for(_0x5dd5f6=_0xd7a79f['length'];
_0x5dd5f6--;
)if(_0xaeb9e0=_0x3bf478['exec'](_0xd7a79f[_0x5dd5f6])||[],_0x2df696=_0x4b3020=_0xaeb9e0[0x1],_0x1a44b7=(_0xaeb9e0[0x2]||'')['split']('.')['sort'](),_0x2df696){
_0x20e1c6=_0x312326['event']['special'][_0x2df696]||{

},_0x2df696=(_0x3544fb?_0x20e1c6['delegateType']:_0x20e1c6['bindType'])||_0x2df696,_0x451575=_0x77ab5c[_0x2df696]||[],_0xaeb9e0=_0xaeb9e0[0x2]&&RegExp('(^|\x5c.)'+_0x1a44b7['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0xbc5cb4=_0x3b488=_0x451575['length'];
_0x3b488--;
)_0x8f4c66=_0x451575[_0x3b488],!_0x2fde13&&_0x4b3020!==_0x8f4c66['origType']||_0x199cc6&&_0x199cc6['guid']!==_0x8f4c66['guid']||_0xaeb9e0&&!_0xaeb9e0['test'](_0x8f4c66['namespace'])||_0x3544fb&&_0x3544fb!==_0x8f4c66['selector']&&('**'!==_0x3544fb||!_0x8f4c66['selector'])||(_0x451575['splice'](_0x3b488,0x1),_0x8f4c66['selector']&&_0x451575['delegateCount']--,_0x20e1c6['remove']&&_0x20e1c6['remove']['call'](_0x2e68cb,_0x8f4c66));
_0xbc5cb4&&!_0x451575['length']&&(_0x20e1c6['teardown']&&!0x1!==_0x20e1c6['teardown']['call'](_0x2e68cb,_0x1a44b7,_0x418e9a['handle'])||_0x312326['removeEvent'](_0x2e68cb,_0x2df696,_0x418e9a['handle']),delete _0x77ab5c[_0x2df696]);

}else{
for(_0x2df696 in _0x77ab5c)_0x312326['event']['remove'](_0x2e68cb,_0x2df696+_0xd7a79f[_0x5dd5f6],_0x199cc6,_0x3544fb,!0x0);

}_0x312326['isEmptyObject'](_0x77ab5c)&&_0x4ba089['remove'](_0x2e68cb,'handle\x20events');

}
},'dispatch':function(_0x34f75f){
var _0x7e8a1a=_0x312326['event']['fix'](_0x34f75f),_0x79ee44,_0x32ad1d,_0x5aafbd,_0x19362b,_0x3d45cf,_0x3831ac,_0x465313=Array(arguments['length']);
_0x32ad1d=(_0x4ba089['get'](this,'events')||{

})[_0x7e8a1a['type']]||[];
var _0x976942=_0x312326['event']['special'][_0x7e8a1a['type']]||{

};
_0x465313[0x0]=_0x7e8a1a;
for(_0x79ee44=0x1;
_0x79ee44<arguments['length'];
_0x79ee44++)_0x465313[_0x79ee44]=arguments[_0x79ee44];
if(_0x7e8a1a['delegateTarget']=this,!_0x976942['preDispatch']||!0x1!==_0x976942['preDispatch']['call'](this,_0x7e8a1a)){
_0x3831ac=_0x312326['event']['handlers']['call'](this,_0x7e8a1a,_0x32ad1d);
for(_0x79ee44=0x0;
(_0x19362b=_0x3831ac[_0x79ee44++])&&!_0x7e8a1a['isPropagationStopped']();
){
_0x7e8a1a['currentTarget']=_0x19362b['elem'];
for(_0x32ad1d=0x0;
(_0x3d45cf=_0x19362b['handlers'][_0x32ad1d++])&&!_0x7e8a1a['isImmediatePropagationStopped']();
)_0x7e8a1a['rnamespace']&&!_0x7e8a1a['rnamespace']['test'](_0x3d45cf['namespace'])||(_0x7e8a1a['handleObj']=_0x3d45cf,_0x7e8a1a['data']=_0x3d45cf['data'],_0x5aafbd=((_0x312326['event']['special'][_0x3d45cf['origType']]||{

})['handle']||_0x3d45cf['handler'])['apply'](_0x19362b['elem'],_0x465313),void 0x0!==_0x5aafbd&&!0x1===(_0x7e8a1a['result']=_0x5aafbd)&&(_0x7e8a1a['preventDefault'](),_0x7e8a1a['stopPropagation']()));

}return _0x976942['postDispatch']&&_0x976942['postDispatch']['call'](this,_0x7e8a1a),_0x7e8a1a['result'];

}
},'handlers':function(_0x16cb1c,_0x47175e){
var _0x311f93,_0x2d68c8,_0x836f71,_0x1a5b55,_0x50a610,_0x3738ed=[],_0x32f1ec=_0x47175e['delegateCount'],_0x49d8f3=_0x16cb1c['target'];
if(_0x32f1ec&&_0x49d8f3['nodeType']&&!('click'===_0x16cb1c['type']&&0x1<=_0x16cb1c['button'])){
for(;
_0x49d8f3!==this;
_0x49d8f3=_0x49d8f3['parentNode']||this)if(0x1===_0x49d8f3['nodeType']&&('click'!==_0x16cb1c['type']||!0x0!==_0x49d8f3['disabled'])){
_0x1a5b55=[],_0x50a610={

};
for(_0x311f93=0x0;
_0x311f93<_0x32f1ec;
_0x311f93++)_0x2d68c8=_0x47175e[_0x311f93],_0x836f71=_0x2d68c8['selector']+'\x20',void 0x0===_0x50a610[_0x836f71]&&(_0x50a610[_0x836f71]=_0x2d68c8['needsContext']?-0x1<_0x312326(_0x836f71,this)['index'](_0x49d8f3):_0x312326['find'](_0x836f71,this,null,[_0x49d8f3])['length']),_0x50a610[_0x836f71]&&_0x1a5b55['push'](_0x2d68c8);
_0x1a5b55['length']&&_0x3738ed['push']({
'elem':_0x49d8f3,'handlers':_0x1a5b55
});

}
}return _0x49d8f3=this,_0x32f1ec<_0x47175e['length']&&_0x3738ed['push']({
'elem':_0x49d8f3,'handlers':_0x47175e['slice'](_0x32f1ec)
}),_0x3738ed;

},'addProp':function(_0x3a26ca,_0xd09a40){
Object['defineProperty'](_0x312326['Event']['prototype'],_0x3a26ca,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x312326['isFunction'](_0xd09a40)?function(){
if(this['originalEvent'])return _0xd09a40(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x3a26ca];

},'set':function(_0x536fa0){
Object['defineProperty'](this,_0x3a26ca,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x536fa0
});

}
});

},'fix':function(_0x1319c7){
return _0x1319c7[_0x312326['expando']]?_0x1319c7:new _0x312326['Event'](_0x1319c7);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x3b439d()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x3b439d()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x478521(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x49a9ac){
return _0x478521(_0x49a9ac['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x2790dd){
void 0x0!==_0x2790dd['result']&&_0x2790dd['originalEvent']&&(_0x2790dd['originalEvent']['returnValue']=_0x2790dd['result']);

}
}
}
},_0x312326['removeEvent']=function(_0x2bb778,_0x58bf16,_0x16f1ed){
_0x2bb778['removeEventListener']&&_0x2bb778['removeEventListener'](_0x58bf16,_0x16f1ed);

},_0x312326['Event']=function(_0x5acab3,_0x169c35){
return this instanceof _0x312326['Event']?(_0x5acab3&&_0x5acab3['type']?(this['originalEvent']=_0x5acab3,this['type']=_0x5acab3['type'],this['isDefaultPrevented']=_0x5acab3['defaultPrevented']||void 0x0===_0x5acab3['defaultPrevented']&&!0x1===_0x5acab3['returnValue']?_0x5c373f:_0x22214c,this['target']=_0x5acab3['target']&&0x3===_0x5acab3['target']['nodeType']?_0x5acab3['target']['parentNode']:_0x5acab3['target'],this['currentTarget']=_0x5acab3['currentTarget'],this['relatedTarget']=_0x5acab3['relatedTarget']):this['type']=_0x5acab3,_0x169c35&&_0x312326['extend'](this,_0x169c35),this['timeStamp']=_0x5acab3&&_0x5acab3['timeStamp']||_0x312326['now'](),void(this[_0x312326['expando']]=!0x0)):new _0x312326['Event'](_0x5acab3,_0x169c35);

},_0x312326['Event']['prototype']={
'constructor':_0x312326['Event'],'isDefaultPrevented':_0x22214c,'isPropagationStopped':_0x22214c,'isImmediatePropagationStopped':_0x22214c,'isSimulated':!0x1,'preventDefault':function(){
var _0x2b5039=this['originalEvent'];
this['isDefaultPrevented']=_0x5c373f,_0x2b5039&&!this['isSimulated']&&_0x2b5039['preventDefault']();

},'stopPropagation':function(){
var _0x5106e0=this['originalEvent'];
this['isPropagationStopped']=_0x5c373f,_0x5106e0&&!this['isSimulated']&&_0x5106e0['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x19152b=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x5c373f,_0x19152b&&!this['isSimulated']&&_0x19152b['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x312326['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x38180c){
var _0x3c9185=_0x38180c['button'];
return null==_0x38180c['which']&&_0x3f1855['test'](_0x38180c['type'])?null!=_0x38180c['charCode']?_0x38180c['charCode']:_0x38180c['keyCode']:!_0x38180c['which']&&void 0x0!==_0x3c9185&&_0x5ba3e5['test'](_0x38180c['type'])?0x1&_0x3c9185?0x1:0x2&_0x3c9185?0x3:0x4&_0x3c9185?0x2:0x0:_0x38180c['which'];

}
},_0x312326['event']['addProp']),_0x312326['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x2f6d49,_0x580e37){
_0x312326['event']['special'][_0x2f6d49]={
'delegateType':_0x580e37,'bindType':_0x580e37,'handle':function(_0x3ceeda){
var _0x15bd2c,_0x1e837e=_0x3ceeda['relatedTarget'],_0x1b5b79=_0x3ceeda['handleObj'];
return _0x1e837e&&(_0x1e837e===this||_0x312326['contains'](this,_0x1e837e))||(_0x3ceeda['type']=_0x1b5b79['origType'],_0x15bd2c=_0x1b5b79['handler']['apply'](this,arguments),_0x3ceeda['type']=_0x580e37),_0x15bd2c;

}
};

}),_0x312326['fn']['extend']({
'on':function(_0x1d58ea,_0x4aacf,_0x1cf264,_0x11ad7d){
return _0x3456ae(this,_0x1d58ea,_0x4aacf,_0x1cf264,_0x11ad7d);

},'one':function(_0x20480e,_0x44f532,_0x4a7d18,_0x472923){
return _0x3456ae(this,_0x20480e,_0x44f532,_0x4a7d18,_0x472923,0x1);

},'off':function(_0x92a0e9,_0x54a87d,_0x4fa8ac){
var _0x2af20d,_0x4f2776;
if(_0x92a0e9&&_0x92a0e9['preventDefault']&&_0x92a0e9['handleObj'])return _0x2af20d=_0x92a0e9['handleObj'],_0x312326(_0x92a0e9['delegateTarget'])['off'](_0x2af20d['namespace']?_0x2af20d['origType']+'.'+_0x2af20d['namespace']:_0x2af20d['origType'],_0x2af20d['selector'],_0x2af20d['handler']),this;
if('object'==typeof _0x92a0e9){
for(_0x4f2776 in _0x92a0e9)this['off'](_0x4f2776,_0x54a87d,_0x92a0e9[_0x4f2776]);
return this;

}return!0x1!==_0x54a87d&&'function'!=typeof _0x54a87d||(_0x4fa8ac=_0x54a87d,_0x54a87d=void 0x0),!0x1===_0x4fa8ac&&(_0x4fa8ac=_0x22214c),this['each'](function(){
_0x312326['event']['remove'](this,_0x92a0e9,_0x4fa8ac,_0x54a87d);

});

}
});
var _0x395d93=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x47c875=/<script|<style|<link/i,_0xe2979a=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x361be9=/^true\/(.*)/,_0x47499d=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x312326['extend']({
'htmlPrefilter':function(_0x699d72){
return _0x699d72['replace'](_0x395d93,'<$1></$2>');

},'clone':function(_0x609d44,_0x3fe8da,_0x3e865a){
var _0x23a2f9,_0x14aa6c,_0x3fbc11,_0x5b0255,_0x69f6d5=_0x609d44['cloneNode'](!0x0),_0x1f1ce5=_0x312326['contains'](_0x609d44['ownerDocument'],_0x609d44);
if(!_0x41567b['noCloneChecked']&&!(0x1!==_0x609d44['nodeType']&&0xb!==_0x609d44['nodeType']||_0x312326['isXMLDoc'](_0x609d44))){
_0x5b0255=_0x1a182a(_0x69f6d5),_0x3fbc11=_0x1a182a(_0x609d44),_0x23a2f9=0x0;
for(_0x14aa6c=_0x3fbc11['length'];
_0x23a2f9<_0x14aa6c;
_0x23a2f9++){
var _0x5bc689=_0x3fbc11[_0x23a2f9],_0x28d9bf=_0x5b0255[_0x23a2f9],_0x373dd7=_0x28d9bf['nodeName']['toLowerCase']();
'input'===_0x373dd7&&_0x359288['test'](_0x5bc689['type'])?_0x28d9bf['checked']=_0x5bc689['checked']:'input'!==_0x373dd7&&'textarea'!==_0x373dd7||(_0x28d9bf['defaultValue']=_0x5bc689['defaultValue']);

}
}if(_0x3fe8da){
if(_0x3e865a){
_0x3fbc11=_0x3fbc11||_0x1a182a(_0x609d44),_0x5b0255=_0x5b0255||_0x1a182a(_0x69f6d5),_0x23a2f9=0x0;
for(_0x14aa6c=_0x3fbc11['length'];
_0x23a2f9<_0x14aa6c;
_0x23a2f9++)_0x2f7195(_0x3fbc11[_0x23a2f9],_0x5b0255[_0x23a2f9]);

}else _0x2f7195(_0x609d44,_0x69f6d5);

}return _0x5b0255=_0x1a182a(_0x69f6d5,'script'),0x0<_0x5b0255['length']&&_0x150fa4(_0x5b0255,!_0x1f1ce5&&_0x1a182a(_0x609d44,'script')),_0x69f6d5;

},'cleanData':function(_0x501a78){
for(var _0x316082,_0x5a50aa,_0x4d661e,_0x1c889c=_0x312326['event']['special'],_0x2fd131=0x0;
void 0x0!==(_0x5a50aa=_0x501a78[_0x2fd131]);
_0x2fd131++)if(_0x2ca487(_0x5a50aa)){
if(_0x316082=_0x5a50aa[_0x4ba089['expando']]){
if(_0x316082['events']){
for(_0x4d661e in _0x316082['events'])_0x1c889c[_0x4d661e]?_0x312326['event']['remove'](_0x5a50aa,_0x4d661e):_0x312326['removeEvent'](_0x5a50aa,_0x4d661e,_0x316082['handle']);

}_0x5a50aa[_0x4ba089['expando']]=void 0x0;

}_0x5a50aa[_0x569983['expando']]&&(_0x5a50aa[_0x569983['expando']]=void 0x0);

}
}
}),_0x312326['fn']['extend']({
'detach':function(_0x31e763){
return _0x269d71(this,_0x31e763,!0x0);

},'remove':function(_0x44e8f6){
return _0x269d71(this,_0x44e8f6);

},'text':function(_0x295dba){
return _0x3f4065(this,function(_0x5e1ac5){
return void 0x0===_0x5e1ac5?_0x312326['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x5e1ac5);

});

},null,_0x295dba,arguments['length']);

},'append':function(){
return _0x585b42(this,arguments,function(_0x87f52){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x5afe55(this,_0x87f52)['appendChild'](_0x87f52);

});

},'prepend':function(){
return _0x585b42(this,arguments,function(_0x398992){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x44a66c=_0x5afe55(this,_0x398992);
_0x44a66c['insertBefore'](_0x398992,_0x44a66c['firstChild']);

}
});

},'before':function(){
return _0x585b42(this,arguments,function(_0x40894b){
this['parentNode']&&this['parentNode']['insertBefore'](_0x40894b,this);

});

},'after':function(){
return _0x585b42(this,arguments,function(_0x239c94){
this['parentNode']&&this['parentNode']['insertBefore'](_0x239c94,this['nextSibling']);

});

},'empty':function(){
for(var _0x232ab0,_0xb2fd1=0x0;
null!=(_0x232ab0=this[_0xb2fd1]);
_0xb2fd1++)0x1===_0x232ab0['nodeType']&&(_0x312326['cleanData'](_0x1a182a(_0x232ab0,!0x1)),_0x232ab0['textContent']='');
return this;

},'clone':function(_0x461eff,_0x2dfa35){
return _0x461eff=null!=_0x461eff&&_0x461eff,_0x2dfa35=null==_0x2dfa35?_0x461eff:_0x2dfa35,this['map'](function(){
return _0x312326['clone'](this,_0x461eff,_0x2dfa35);

});

},'html':function(_0xa68596){
return _0x3f4065(this,function(_0xeb3aee){
var _0x223c9e=this[0x0]||{

},_0x5c528e=0x0,_0x4ce404=this['length'];
if(void 0x0===_0xeb3aee&&0x1===_0x223c9e['nodeType'])return _0x223c9e['innerHTML'];
if('string'==typeof _0xeb3aee&&!_0x47c875['test'](_0xeb3aee)&&!_0x17a4bc[(_0x2c3892['exec'](_0xeb3aee)||['',''])[0x1]['toLowerCase']()]){
_0xeb3aee=_0x312326['htmlPrefilter'](_0xeb3aee);
try{
for(;
_0x5c528e<_0x4ce404;
_0x5c528e++)_0x223c9e=this[_0x5c528e]||{

},0x1===_0x223c9e['nodeType']&&(_0x312326['cleanData'](_0x1a182a(_0x223c9e,!0x1)),_0x223c9e['innerHTML']=_0xeb3aee);
_0x223c9e=0x0;

}catch(_0x5a911f){

}
}_0x223c9e&&this['empty']()['append'](_0xeb3aee);

},null,_0xa68596,arguments['length']);

},'replaceWith':function(){
var _0x40de98=[];
return _0x585b42(this,arguments,function(_0x4a3693){
var _0x4e7ab8=this['parentNode'];
0x0>_0x312326['inArray'](this,_0x40de98)&&(_0x312326['cleanData'](_0x1a182a(this)),_0x4e7ab8&&_0x4e7ab8['replaceChild'](_0x4a3693,this));

},_0x40de98);

}
}),_0x312326['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x4a2c6f,_0x21bcf0){
_0x312326['fn'][_0x4a2c6f]=function(_0x6bddf8){
for(var _0x3401f7=[],_0x29469b=_0x312326(_0x6bddf8),_0x1733c0=_0x29469b['length']-0x1,_0x4b7bc2=0x0;
_0x4b7bc2<=_0x1733c0;
_0x4b7bc2++)_0x6bddf8=_0x4b7bc2===_0x1733c0?this:this['clone'](!0x0),_0x312326(_0x29469b[_0x4b7bc2])[_0x21bcf0](_0x6bddf8),_0x2b39e8['apply'](_0x3401f7,_0x6bddf8['get']());
return this['pushStack'](_0x3401f7);

};

});
var _0x27e0dd=/^margin/,_0x42069c=RegExp('^('+_0x11dfd9+')(?!px)[a-z%]+$','i'),_0xbcad0=function(_0x41b62a){
var _0x185814=_0x41b62a['ownerDocument']['defaultView'];
return _0x185814&&_0x185814['opener']||(_0x185814=_0x5e5943),_0x185814['getComputedStyle'](_0x41b62a);

},_0x3ea8b4=function(){
if(_0x123bf7){
_0x123bf7['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x123bf7['innerHTML']='',_0x31c5b7['appendChild'](_0x32cd81);
var _0x2e5cd0=_0x5e5943['getComputedStyle'](_0x123bf7);
_0x282654='1%'!==_0x2e5cd0['top'],_0x1589b5='2px'===_0x2e5cd0['marginLeft'],_0x3e9125='4px'===_0x2e5cd0['width'],_0x123bf7['style']['marginRight']='50%',_0x8599a4='4px'===_0x2e5cd0['marginRight'],_0x31c5b7['removeChild'](_0x32cd81),_0x123bf7=null;

}
},_0x282654,_0x3e9125,_0x8599a4,_0x1589b5,_0x32cd81=_0x17783b['createElement']('div'),_0x123bf7=_0x17783b['createElement']('div');
_0x123bf7['style']&&(_0x123bf7['style']['backgroundClip']='content-box',_0x123bf7['cloneNode'](!0x0)['style']['backgroundClip']='',_0x41567b['clearCloneStyle']='content-box'===_0x123bf7['style']['backgroundClip'],_0x32cd81['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x32cd81['appendChild'](_0x123bf7),_0x312326['extend'](_0x41567b,{
'pixelPosition':function(){
return _0x3ea8b4(),_0x282654;

},'boxSizingReliable':function(){
return _0x3ea8b4(),_0x3e9125;

},'pixelMarginRight':function(){
return _0x3ea8b4(),_0x8599a4;

},'reliableMarginLeft':function(){
return _0x3ea8b4(),_0x1589b5;

}
})),!0x0;
var _0x5cbb8c=/^(none|table(?!-c[ea]).+)/,_0x2611a2=/^--/,_0x41fc3d={
'position':'absolute','visibility':'hidden','display':'block'
},_0x29739c={
'letterSpacing':'0','fontWeight':'400'
},_0x44c580=['Webkit','Moz','ms'],_0x42e7c0=_0x17783b['createElement']('div')['style'];
_0x312326['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x1b0d38,_0x5c3f58){
if(_0x5c3f58){
var _0x2e57e6=_0x1c39cb(_0x1b0d38,'opacity');
return''===_0x2e57e6?'1':_0x2e57e6;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x26fcc2,_0x223486,_0x4341cd,_0x4a02d5){
if(_0x26fcc2&&0x3!==_0x26fcc2['nodeType']&&0x8!==_0x26fcc2['nodeType']&&_0x26fcc2['style']){
var _0x3e0d65,_0x1326e9,_0xd83171,_0x4e765b=_0x312326['camelCase'](_0x223486),_0x2bdffb=_0x2611a2['test'](_0x223486),_0xa7dd58=_0x26fcc2['style'];
return _0x2bdffb||(_0x223486=_0x2747c0(_0x4e765b)),_0xd83171=_0x312326['cssHooks'][_0x223486]||_0x312326['cssHooks'][_0x4e765b],void 0x0===_0x4341cd?_0xd83171&&'get'in _0xd83171&&void 0x0!==(_0x3e0d65=_0xd83171['get'](_0x26fcc2,!0x1,_0x4a02d5))?_0x3e0d65:_0xa7dd58[_0x223486]:(_0x1326e9=typeof _0x4341cd,'string'===_0x1326e9&&(_0x3e0d65=_0x367103['exec'](_0x4341cd))&&_0x3e0d65[0x1]&&(_0x4341cd=_0xd671d7(_0x26fcc2,_0x223486,_0x3e0d65),_0x1326e9='number'),null!=_0x4341cd&&_0x4341cd===_0x4341cd&&('number'===_0x1326e9&&(_0x4341cd+=_0x3e0d65&&_0x3e0d65[0x3]||(_0x312326['cssNumber'][_0x4e765b]?'':'px')),_0x41567b['clearCloneStyle']||''!==_0x4341cd||0x0!==_0x223486['indexOf']('background')||(_0xa7dd58[_0x223486]='inherit'),_0xd83171&&'set'in _0xd83171&&void 0x0===(_0x4341cd=_0xd83171['set'](_0x26fcc2,_0x4341cd,_0x4a02d5))||(_0x2bdffb?_0xa7dd58['setProperty'](_0x223486,_0x4341cd):_0xa7dd58[_0x223486]=_0x4341cd)),void 0x0);

}
},'css':function(_0x42def1,_0x485b05,_0x4e5ab3,_0x43d2bc){
var _0x131c79,_0x1b1ea9,_0x2c9d49,_0x4aa2ab=_0x312326['camelCase'](_0x485b05);
return _0x2611a2['test'](_0x485b05)||(_0x485b05=_0x2747c0(_0x4aa2ab)),_0x2c9d49=_0x312326['cssHooks'][_0x485b05]||_0x312326['cssHooks'][_0x4aa2ab],_0x2c9d49&&'get'in _0x2c9d49&&(_0x131c79=_0x2c9d49['get'](_0x42def1,!0x0,_0x4e5ab3)),void 0x0===_0x131c79&&(_0x131c79=_0x1c39cb(_0x42def1,_0x485b05,_0x43d2bc)),'normal'===_0x131c79&&_0x485b05 in _0x29739c&&(_0x131c79=_0x29739c[_0x485b05]),''===_0x4e5ab3||_0x4e5ab3?(_0x1b1ea9=parseFloat(_0x131c79),!0x0===_0x4e5ab3||isFinite(_0x1b1ea9)?_0x1b1ea9||0x0:_0x131c79):_0x131c79;

}
}),_0x312326['each'](['height','width'],function(_0x191504,_0x6eeac1){
_0x312326['cssHooks'][_0x6eeac1]={
'get':function(_0x4ed438,_0x5bba7e,_0x43fab6){
if(_0x5bba7e)return!_0x5cbb8c['test'](_0x312326['css'](_0x4ed438,'display'))||_0x4ed438['getClientRects']()['length']&&_0x4ed438['getBoundingClientRect']()['width']?_0x75f7c7(_0x4ed438,_0x6eeac1,_0x43fab6):_0x57c07b(_0x4ed438,_0x41fc3d,function(){
return _0x75f7c7(_0x4ed438,_0x6eeac1,_0x43fab6);

});

},'set':function(_0x49272b,_0x3c7003,_0x1f9461){
var _0x402bfa,_0xc69c4c=_0x1f9461&&_0xbcad0(_0x49272b);
return _0x1f9461=_0x1f9461&&_0x3c6588(_0x49272b,_0x6eeac1,_0x1f9461,'border-box'===_0x312326['css'](_0x49272b,'boxSizing',!0x1,_0xc69c4c),_0xc69c4c),(_0x1f9461&&(_0x402bfa=_0x367103['exec'](_0x3c7003))&&'px'!==(_0x402bfa[0x3]||'px')&&(_0x49272b['style'][_0x6eeac1]=_0x3c7003,_0x3c7003=_0x312326['css'](_0x49272b,_0x6eeac1)),_0x1bdef0(_0x49272b,_0x3c7003,_0x1f9461));

}
};

}),_0x312326['cssHooks']['marginLeft']=_0x183140(_0x41567b['reliableMarginLeft'],function(_0x5db12f,_0x2d5dc7){
if(_0x2d5dc7)return(parseFloat(_0x1c39cb(_0x5db12f,'marginLeft'))||_0x5db12f['getBoundingClientRect']()['left']-_0x57c07b(_0x5db12f,{
'marginLeft':0x0
},function(){
return _0x5db12f['getBoundingClientRect']()['left'];

}))+'px';

}),_0x312326['each']({
'margin':'','padding':'','border':'Width'
},function(_0x57441b,_0x13f03e){
_0x312326['cssHooks'][_0x57441b+_0x13f03e]={
'expand':function(_0x5e524d){
var _0x4744b6=0x0,_0x283903={

};
for(_0x5e524d='string'==typeof _0x5e524d?_0x5e524d['split']('\x20'):[_0x5e524d];
0x4>_0x4744b6;
_0x4744b6++)_0x283903[_0x57441b+_0x9b848e[_0x4744b6]+_0x13f03e]=_0x5e524d[_0x4744b6]||_0x5e524d[_0x4744b6-0x2]||_0x5e524d[0x0];
return _0x283903;

}
},_0x27e0dd['test'](_0x57441b)||(_0x312326['cssHooks'][_0x57441b+_0x13f03e]['set']=_0x1bdef0);

}),_0x312326['fn']['extend']({
'css':function(_0x194473,_0x412f98){
return _0x3f4065(this,function(_0x94b557,_0x442a60,_0x2602ec){
var _0x3fb52d,_0x532aa9={

},_0x354fb1=0x0;
if(Array['isArray'](_0x442a60)){
_0x2602ec=_0xbcad0(_0x94b557);
for(_0x3fb52d=_0x442a60['length'];
_0x354fb1<_0x3fb52d;
_0x354fb1++)_0x532aa9[_0x442a60[_0x354fb1]]=_0x312326['css'](_0x94b557,_0x442a60[_0x354fb1],!0x1,_0x2602ec);
return _0x532aa9;

}return void 0x0!==_0x2602ec?_0x312326['style'](_0x94b557,_0x442a60,_0x2602ec):_0x312326['css'](_0x94b557,_0x442a60);

},_0x194473,_0x412f98,0x1<arguments['length']);

}
}),_0x312326['Tween']=_0x354624,_0x354624['prototype']={
'constructor':_0x354624,'init':function(_0x2d945a,_0x51f8cf,_0x358f2a,_0x4c897d,_0x2f77ea,_0x12e9ac){
this['elem']=_0x2d945a,this['prop']=_0x358f2a,this['easing']=_0x2f77ea||_0x312326['easing']['_default'],this['options']=_0x51f8cf,this['start']=this['now']=this['cur'](),this['end']=_0x4c897d,this['unit']=_0x12e9ac||(_0x312326['cssNumber'][_0x358f2a]?'':'px');

},'cur':function(){
var _0x2d4431=_0x354624['propHooks'][this['prop']];
return _0x2d4431&&_0x2d4431['get']?_0x2d4431['get'](this):_0x354624['propHooks']['_default']['get'](this);

},'run':function(_0x4fcee4){
var _0x416e8e,_0x3d14a3=_0x354624['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x416e8e=_0x312326['easing'][this['easing']](_0x4fcee4,this['options']['duration']*_0x4fcee4,0x0,0x1,this['options']['duration']):this['pos']=_0x416e8e=_0x4fcee4,this['now']=(this['end']-this['start'])*_0x416e8e+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x3d14a3&&_0x3d14a3['set']?_0x3d14a3['set'](this):_0x354624['propHooks']['_default']['set'](this),this;

}
},_0x354624['prototype']['init']['prototype']=_0x354624['prototype'],_0x354624['propHooks']={
'_default':{
'get':function(_0x25e010){
var _0xd4515d;
return 0x1!==_0x25e010['elem']['nodeType']||null!=_0x25e010['elem'][_0x25e010['prop']]&&null==_0x25e010['elem']['style'][_0x25e010['prop']]?_0x25e010['elem'][_0x25e010['prop']]:(_0xd4515d=_0x312326['css'](_0x25e010['elem'],_0x25e010['prop'],''),_0xd4515d&&'auto'!==_0xd4515d?_0xd4515d:0x0);

},'set':function(_0x4a9979){
_0x312326['fx']['step'][_0x4a9979['prop']]?_0x312326['fx']['step'][_0x4a9979['prop']](_0x4a9979):0x1!==_0x4a9979['elem']['nodeType']||null==_0x4a9979['elem']['style'][_0x312326['cssProps'][_0x4a9979['prop']]]&&!_0x312326['cssHooks'][_0x4a9979['prop']]?_0x4a9979['elem'][_0x4a9979['prop']]=_0x4a9979['now']:_0x312326['style'](_0x4a9979['elem'],_0x4a9979['prop'],_0x4a9979['now']+_0x4a9979['unit']);

}
}
},_0x354624['propHooks']['scrollTop']=_0x354624['propHooks']['scrollLeft']={
'set':function(_0x56592){
_0x56592['elem']['nodeType']&&_0x56592['elem']['parentNode']&&(_0x56592['elem'][_0x56592['prop']]=_0x56592['now']);

}
},_0x312326['easing']={
'linear':function(_0x113f2c){
return _0x113f2c;

},'swing':function(_0x40afae){
return 0.5-Math['cos'](_0x40afae*Math['PI'])/0x2;

},'_default':'swing'
},_0x312326['fx']=_0x354624['prototype']['init'],_0x312326['fx']['step']={

};
var _0x3c0d5c,_0x3fdef9,_0xdcc6dd=/^(?:toggle|show|hide)$/,_0x6bb44a=/queueHooks$/;
_0x312326['Animation']=_0x312326['extend'](_0x1b0df7,{
'tweeners':{
'*':[function(_0x4b6a82,_0xf51938){
var _0x47c870=this['createTween'](_0x4b6a82,_0xf51938);
return _0xd671d7(_0x47c870['elem'],_0x4b6a82,_0x367103['exec'](_0xf51938),_0x47c870),_0x47c870;

}]
},'tweener':function(_0x206426,_0x2b363c){
_0x312326['isFunction'](_0x206426)?(_0x2b363c=_0x206426,_0x206426=['*']):_0x206426=_0x206426['match'](_0x817dcb);
for(var _0x27de37,_0x1804fd=0x0,_0x377da4=_0x206426['length'];
_0x1804fd<_0x377da4;
_0x1804fd++)_0x27de37=_0x206426[_0x1804fd],_0x1b0df7['tweeners'][_0x27de37]=_0x1b0df7['tweeners'][_0x27de37]||[],_0x1b0df7['tweeners'][_0x27de37]['unshift'](_0x2b363c);

},'prefilters':[function(_0x4355c9,_0xe7aaf4,_0x3a25e2){
var _0x388671,_0x2f8bb8,_0x2e2462,_0x8b3f6f,_0x1e1031,_0x4b29b6,_0x535128,_0x1f3e68,_0x2a418c='width'in _0xe7aaf4||'height'in _0xe7aaf4,_0x505cf1=this,_0x37db0b={

},_0xc74e3d=_0x4355c9['style'],_0x122d48=_0x4355c9['nodeType']&&_0x39bd08(_0x4355c9),_0x3adbf1=_0x4ba089['get'](_0x4355c9,'fxshow');
_0x3a25e2['queue']||(_0x8b3f6f=_0x312326['_queueHooks'](_0x4355c9,'fx'),null==_0x8b3f6f['unqueued']&&(_0x8b3f6f['unqueued']=0x0,_0x1e1031=_0x8b3f6f['empty']['fire'],_0x8b3f6f['empty']['fire']=function(){
_0x8b3f6f['unqueued']||_0x1e1031();

}),_0x8b3f6f['unqueued']++,_0x505cf1['always'](function(){
_0x505cf1['always'](function(){
_0x8b3f6f['unqueued']--,_0x312326['queue'](_0x4355c9,'fx')['length']||_0x8b3f6f['empty']['fire']();

});

}));
for(_0x388671 in _0xe7aaf4)if(_0x2f8bb8=_0xe7aaf4[_0x388671],_0xdcc6dd['test'](_0x2f8bb8)){
if(delete _0xe7aaf4[_0x388671],_0x2e2462=_0x2e2462||'toggle'===_0x2f8bb8,_0x2f8bb8===(_0x122d48?'hide':'show')){
if('show'!==_0x2f8bb8||!_0x3adbf1||void 0x0===_0x3adbf1[_0x388671])continue;
_0x122d48=!0x0;

}_0x37db0b[_0x388671]=_0x3adbf1&&_0x3adbf1[_0x388671]||_0x312326['style'](_0x4355c9,_0x388671);

}if(_0x4b29b6=!_0x312326['isEmptyObject'](_0xe7aaf4),_0x4b29b6||!_0x312326['isEmptyObject'](_0x37db0b)){
for(_0x388671 in(_0x2a418c&&0x1===_0x4355c9['nodeType']&&(_0x3a25e2['overflow']=[_0xc74e3d['overflow'],_0xc74e3d['overflowX'],_0xc74e3d['overflowY']],_0x535128=_0x3adbf1&&_0x3adbf1['display'],null==_0x535128&&(_0x535128=_0x4ba089['get'](_0x4355c9,'display')),_0x1f3e68=_0x312326['css'](_0x4355c9,'display'),'none'===_0x1f3e68&&(_0x535128?_0x1f3e68=_0x535128:(_0x7b9b74([_0x4355c9],!0x0),_0x535128=_0x4355c9['style']['display']||_0x535128,_0x1f3e68=_0x312326['css'](_0x4355c9,'display'),_0x7b9b74([_0x4355c9]))),('inline'===_0x1f3e68||'inline-block'===_0x1f3e68&&null!=_0x535128)&&'none'===_0x312326['css'](_0x4355c9,'float')&&(_0x4b29b6||(_0x505cf1['done'](function(){
_0xc74e3d['display']=_0x535128;

}),null==_0x535128&&(_0x1f3e68=_0xc74e3d['display'],_0x535128='none'===_0x1f3e68?'':_0x1f3e68)),_0xc74e3d['display']='inline-block')),_0x3a25e2['overflow']&&(_0xc74e3d['overflow']='hidden',_0x505cf1['always'](function(){
_0xc74e3d['overflow']=_0x3a25e2['overflow'][0x0],_0xc74e3d['overflowX']=_0x3a25e2['overflow'][0x1],_0xc74e3d['overflowY']=_0x3a25e2['overflow'][0x2];

})),_0x4b29b6=!0x1,_0x37db0b))_0x4b29b6||(_0x3adbf1?'hidden'in _0x3adbf1&&(_0x122d48=_0x3adbf1['hidden']):_0x3adbf1=_0x4ba089['access'](_0x4355c9,'fxshow',{
'display':_0x535128
}),_0x2e2462&&(_0x3adbf1['hidden']=!_0x122d48),_0x122d48&&_0x7b9b74([_0x4355c9],!0x0),_0x505cf1['done'](function(){
_0x122d48||_0x7b9b74([_0x4355c9]),_0x4ba089['remove'](_0x4355c9,'fxshow');
for(_0x388671 in _0x37db0b)_0x312326['style'](_0x4355c9,_0x388671,_0x37db0b[_0x388671]);

})),_0x4b29b6=_0x332c68(_0x122d48?_0x3adbf1[_0x388671]:0x0,_0x388671,_0x505cf1),_0x388671 in _0x3adbf1||(_0x3adbf1[_0x388671]=_0x4b29b6['start'],_0x122d48&&(_0x4b29b6['end']=_0x4b29b6['start'],_0x4b29b6['start']=0x0));

}
}],'prefilter':function(_0x12a5d0,_0x3ed86e){
_0x3ed86e?_0x1b0df7['prefilters']['unshift'](_0x12a5d0):_0x1b0df7['prefilters']['push'](_0x12a5d0);

}
}),_0x312326['speed']=function(_0x433ce8,_0x2e1b56,_0x5ca264){
var _0x253f19=_0x433ce8&&'object'==typeof _0x433ce8?_0x312326['extend']({

},_0x433ce8):{
'complete':_0x5ca264||!_0x5ca264&&_0x2e1b56||_0x312326['isFunction'](_0x433ce8)&&_0x433ce8,'duration':_0x433ce8,'easing':_0x5ca264&&_0x2e1b56||_0x2e1b56&&!_0x312326['isFunction'](_0x2e1b56)&&_0x2e1b56
};
return _0x312326['fx']['off']?_0x253f19['duration']=0x0:'number'!=typeof _0x253f19['duration']&&(_0x253f19['duration']in _0x312326['fx']['speeds']?_0x253f19['duration']=_0x312326['fx']['speeds'][_0x253f19['duration']]:_0x253f19['duration']=_0x312326['fx']['speeds']['_default']),null!=_0x253f19['queue']&&!0x0!==_0x253f19['queue']||(_0x253f19['queue']='fx'),_0x253f19['old']=_0x253f19['complete'],_0x253f19['complete']=function(){
_0x312326['isFunction'](_0x253f19['old'])&&_0x253f19['old']['call'](this),_0x253f19['queue']&&_0x312326['dequeue'](this,_0x253f19['queue']);

},_0x253f19;

},_0x312326['fn']['extend']({
'fadeTo':function(_0x271a68,_0x17f91a,_0x17c4ec,_0x392160){
return this['filter'](_0x39bd08)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x17f91a
},_0x271a68,_0x17c4ec,_0x392160);

},'animate':function(_0x1a350e,_0x2d764e,_0x1fd29b,_0x50f7cb){
var _0x1396b5=_0x312326['isEmptyObject'](_0x1a350e),_0x162278=_0x312326['speed'](_0x2d764e,_0x1fd29b,_0x50f7cb);
return _0x2d764e=function(){
var _0x5b2663=_0x1b0df7(this,_0x312326['extend']({

},_0x1a350e),_0x162278);
(_0x1396b5||_0x4ba089['get'](this,'finish'))&&_0x5b2663['stop'](!0x0);

},(_0x2d764e['finish']=_0x2d764e,_0x1396b5||!0x1===_0x162278['queue']?this['each'](_0x2d764e):this['queue'](_0x162278['queue'],_0x2d764e));

},'stop':function(_0x59c6d6,_0x4fbad1,_0x2f82ea){
var _0x15a28c=function(_0x52b81d){
var _0x446649=_0x52b81d['stop'];
delete _0x52b81d['stop'],_0x446649(_0x2f82ea);

};
return'string'!=typeof _0x59c6d6&&(_0x2f82ea=_0x4fbad1,_0x4fbad1=_0x59c6d6,_0x59c6d6=void 0x0),_0x4fbad1&&!0x1!==_0x59c6d6&&this['queue'](_0x59c6d6||'fx',[]),this['each'](function(){
var _0x33c189=!0x0,_0x4df220=null!=_0x59c6d6&&_0x59c6d6+'queueHooks',_0x398370=_0x312326['timers'],_0x49eba7=_0x4ba089['get'](this);
if(_0x4df220)_0x49eba7[_0x4df220]&&_0x49eba7[_0x4df220]['stop']&&_0x15a28c(_0x49eba7[_0x4df220]);
else{
for(_0x4df220 in _0x49eba7)_0x49eba7[_0x4df220]&&_0x49eba7[_0x4df220]['stop']&&_0x6bb44a['test'](_0x4df220)&&_0x15a28c(_0x49eba7[_0x4df220]);

}for(_0x4df220=_0x398370['length'];
_0x4df220--;
)_0x398370[_0x4df220]['elem']!==this||null!=_0x59c6d6&&_0x398370[_0x4df220]['queue']!==_0x59c6d6||(_0x398370[_0x4df220]['anim']['stop'](_0x2f82ea),_0x33c189=!0x1,_0x398370['splice'](_0x4df220,0x1));
!_0x33c189&&_0x2f82ea||_0x312326['dequeue'](this,_0x59c6d6);

});

},'finish':function(_0x94982b){
return!0x1!==_0x94982b&&(_0x94982b=_0x94982b||'fx'),this['each'](function(){
var _0x118801,_0x22a45e=_0x4ba089['get'](this),_0x3848a5=_0x22a45e[_0x94982b+'queue'];
_0x118801=_0x22a45e[_0x94982b+'queueHooks'];
var _0x353ec5=_0x312326['timers'],_0x1f5bce=_0x3848a5?_0x3848a5['length']:0x0;
_0x22a45e['finish']=!0x0,_0x312326['queue'](this,_0x94982b,[]),_0x118801&&_0x118801['stop']&&_0x118801['stop']['call'](this,!0x0);
for(_0x118801=_0x353ec5['length'];
_0x118801--;
)_0x353ec5[_0x118801]['elem']===this&&_0x353ec5[_0x118801]['queue']===_0x94982b&&(_0x353ec5[_0x118801]['anim']['stop'](!0x0),_0x353ec5['splice'](_0x118801,0x1));
for(_0x118801=0x0;
_0x118801<_0x1f5bce;
_0x118801++)_0x3848a5[_0x118801]&&_0x3848a5[_0x118801]['finish']&&_0x3848a5[_0x118801]['finish']['call'](this);
delete _0x22a45e['finish'];

});

}
}),_0x312326['each'](['toggle','show','hide'],function(_0x42238e,_0xe1a706){
var _0x57b96a=_0x312326['fn'][_0xe1a706];
_0x312326['fn'][_0xe1a706]=function(_0x35f633,_0x62c8a4,_0x29f612){
return null==_0x35f633||'boolean'==typeof _0x35f633?_0x57b96a['apply'](this,arguments):this['animate'](_0x525d04(_0xe1a706,!0x0),_0x35f633,_0x62c8a4,_0x29f612);

};

}),_0x312326['each']({
'slideDown':_0x525d04('show'),'slideUp':_0x525d04('hide'),'slideToggle':_0x525d04('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x2ab2d1,_0x486e92){
_0x312326['fn'][_0x2ab2d1]=function(_0x336ed0,_0x400457,_0xc085b){
return this['animate'](_0x486e92,_0x336ed0,_0x400457,_0xc085b);

};

}),_0x312326['timers']=[],_0x312326['fx']['tick']=function(){
var _0x46a544,_0x2085db=0x0,_0x3a7e70=_0x312326['timers'];
for(_0x3c0d5c=_0x312326['now']();
_0x2085db<_0x3a7e70['length'];
_0x2085db++)_0x46a544=_0x3a7e70[_0x2085db],_0x46a544()||_0x3a7e70[_0x2085db]!==_0x46a544||_0x3a7e70['splice'](_0x2085db--,0x1);
_0x3a7e70['length']||_0x312326['fx']['stop'](),_0x3c0d5c=void 0x0;

},_0x312326['fx']['timer']=function(_0x59324e){
_0x312326['timers']['push'](_0x59324e),_0x312326['fx']['start']();

},_0x312326['fx']['interval']=0xd,_0x312326['fx']['start']=function(){
_0x3fdef9||(_0x3fdef9=!0x0,_0x57f9de());

},_0x312326['fx']['stop']=function(){
_0x3fdef9=null;

},_0x312326['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x312326['fn']['delay']=function(_0x36638a,_0x17371b){
return _0x36638a=_0x312326['fx']?_0x312326['fx']['speeds'][_0x36638a]||_0x36638a:_0x36638a,_0x17371b=_0x17371b||'fx',this['queue'](_0x17371b,function(_0x521bbd,_0x1b571c){
var _0x446566=_0x5e5943['setTimeout'](_0x521bbd,_0x36638a);
_0x1b571c['stop']=function(){
_0x5e5943['clearTimeout'](_0x446566);

};

});

};
var _0x3d882a=_0x17783b['createElement']('input'),_0x1fafd7=_0x17783b['createElement']('select')['appendChild'](_0x17783b['createElement']('option'));
_0x3d882a['type']='checkbox',_0x41567b['checkOn']=''!==_0x3d882a['value'],_0x41567b['optSelected']=_0x1fafd7['selected'],_0x3d882a=_0x17783b['createElement']('input'),_0x3d882a['value']='t',_0x3d882a['type']='radio',_0x41567b['radioValue']='t'===_0x3d882a['value'];
var _0x5f0afb,_0xad3689=_0x312326['expr']['attrHandle'];
_0x312326['fn']['extend']({
'attr':function(_0xa2d172,_0x174578){
return _0x3f4065(this,_0x312326['attr'],_0xa2d172,_0x174578,0x1<arguments['length']);

},'removeAttr':function(_0x4d91e0){
return this['each'](function(){
_0x312326['removeAttr'](this,_0x4d91e0);

});

}
}),_0x312326['extend']({
'attr':function(_0x4a7f4c,_0x20b6ba,_0x34a423){
var _0x415ddc,_0x22d081,_0x586b5a=_0x4a7f4c['nodeType'];
if(0x3!==_0x586b5a&&0x8!==_0x586b5a&&0x2!==_0x586b5a)return'undefined'==typeof _0x4a7f4c['getAttribute']?_0x312326['prop'](_0x4a7f4c,_0x20b6ba,_0x34a423):(0x1===_0x586b5a&&_0x312326['isXMLDoc'](_0x4a7f4c)||(_0x22d081=_0x312326['attrHooks'][_0x20b6ba['toLowerCase']()]||(_0x312326['expr']['match']['bool']['test'](_0x20b6ba)?_0x5f0afb:void 0x0)),void 0x0!==_0x34a423?null===_0x34a423?void _0x312326['removeAttr'](_0x4a7f4c,_0x20b6ba):_0x22d081&&'set'in _0x22d081&&void 0x0!==(_0x415ddc=_0x22d081['set'](_0x4a7f4c,_0x34a423,_0x20b6ba))?_0x415ddc:(_0x4a7f4c['setAttribute'](_0x20b6ba,_0x34a423+''),_0x34a423):_0x22d081&&'get'in _0x22d081&&null!==(_0x415ddc=_0x22d081['get'](_0x4a7f4c,_0x20b6ba))?_0x415ddc:(_0x415ddc=_0x312326['find']['attr'](_0x4a7f4c,_0x20b6ba),null==_0x415ddc?void 0x0:_0x415ddc));

},'attrHooks':{
'type':{
'set':function(_0x237800,_0x377770){
if(!_0x41567b['radioValue']&&'radio'===_0x377770&&_0x478521(_0x237800,'input')){
var _0x6a6b95=_0x237800['value'];
return _0x237800['setAttribute']('type',_0x377770),_0x6a6b95&&(_0x237800['value']=_0x6a6b95),_0x377770;

}
}
}
},'removeAttr':function(_0x5368e8,_0x520907){
var _0x391351,_0x3af64f=0x0,_0x5904c9=_0x520907&&_0x520907['match'](_0x817dcb);
if(_0x5904c9&&0x1===_0x5368e8['nodeType']){
for(;
_0x391351=_0x5904c9[_0x3af64f++];
)_0x5368e8['removeAttribute'](_0x391351);

}
}
}),_0x5f0afb={
'set':function(_0x32ec78,_0x51b521,_0x580574){
return!0x1===_0x51b521?_0x312326['removeAttr'](_0x32ec78,_0x580574):_0x32ec78['setAttribute'](_0x580574,_0x580574),_0x580574;

}
},_0x312326['each'](_0x312326['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x1a153d,_0xdc85a3){
var _0x31e825=_0xad3689[_0xdc85a3]||_0x312326['find']['attr'];
_0xad3689[_0xdc85a3]=function(_0x6e43ba,_0x37dc65,_0x45434d){
var _0x2f4e1c,_0x2467c7,_0x3ed4bf=_0x37dc65['toLowerCase']();
return _0x45434d||(_0x2467c7=_0xad3689[_0x3ed4bf],_0xad3689[_0x3ed4bf]=_0x2f4e1c,_0x2f4e1c=null!=_0x31e825(_0x6e43ba,_0x37dc65,_0x45434d)?_0x3ed4bf:null,_0xad3689[_0x3ed4bf]=_0x2467c7),_0x2f4e1c;

};

});
var _0x409fb2=/^(?:input|select|textarea|button)$/i,_0x33038d=/^(?:a|area)$/i;
_0x312326['fn']['extend']({
'prop':function(_0x5a3adc,_0x4d6c2e){
return _0x3f4065(this,_0x312326['prop'],_0x5a3adc,_0x4d6c2e,0x1<arguments['length']);

},'removeProp':function(_0x2f9763){
return this['each'](function(){
delete this[_0x312326['propFix'][_0x2f9763]||_0x2f9763];

});

}
}),_0x312326['extend']({
'prop':function(_0x1b7282,_0xba8c53,_0x5a6a3d){
var _0x2156f,_0x1beb02,_0x3551ee=_0x1b7282['nodeType'];
if(0x3!==_0x3551ee&&0x8!==_0x3551ee&&0x2!==_0x3551ee)return 0x1===_0x3551ee&&_0x312326['isXMLDoc'](_0x1b7282)||(_0xba8c53=_0x312326['propFix'][_0xba8c53]||_0xba8c53,_0x1beb02=_0x312326['propHooks'][_0xba8c53]),void 0x0!==_0x5a6a3d?_0x1beb02&&'set'in _0x1beb02&&void 0x0!==(_0x2156f=_0x1beb02['set'](_0x1b7282,_0x5a6a3d,_0xba8c53))?_0x2156f:_0x1b7282[_0xba8c53]=_0x5a6a3d:_0x1beb02&&'get'in _0x1beb02&&null!==(_0x2156f=_0x1beb02['get'](_0x1b7282,_0xba8c53))?_0x2156f:_0x1b7282[_0xba8c53];

},'propHooks':{
'tabIndex':{
'get':function(_0x177a0d){
var _0x3ea0fb=_0x312326['find']['attr'](_0x177a0d,'tabindex');
return _0x3ea0fb?parseInt(_0x3ea0fb,0xa):_0x409fb2['test'](_0x177a0d['nodeName'])||_0x33038d['test'](_0x177a0d['nodeName'])&&_0x177a0d['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x41567b['optSelected']||(_0x312326['propHooks']['selected']={
'get':function(_0x3120c1){
return _0x3120c1=_0x3120c1['parentNode'],(_0x3120c1&&_0x3120c1['parentNode']&&_0x3120c1['parentNode']['selectedIndex'],null);

},'set':function(_0x517330){
_0x517330=_0x517330['parentNode'],_0x517330&&(_0x517330['selectedIndex'],_0x517330['parentNode']&&_0x517330['parentNode']['selectedIndex']);

}
}),_0x312326['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x312326['propFix'][this['toLowerCase']()]=this;

}),_0x312326['fn']['extend']({
'addClass':function(_0x4b2285){
var _0x8c05df,_0x113e5d,_0x5a455e,_0x33f355,_0x114a17,_0x1c3a57,_0x453633=0x0;
if(_0x312326['isFunction'](_0x4b2285))return this['each'](function(_0x1a6314){
_0x312326(this)['addClass'](_0x4b2285['call'](this,_0x1a6314,_0xc05c4f(this)));

});
if('string'==typeof _0x4b2285&&_0x4b2285){
for(_0x8c05df=_0x4b2285['match'](_0x817dcb)||[];
_0x113e5d=this[_0x453633++];
)if(_0x33f355=_0xc05c4f(_0x113e5d),_0x5a455e=0x1===_0x113e5d['nodeType']&&'\x20'+_0x29c834(_0x33f355)+'\x20'){
for(_0x1c3a57=0x0;
_0x114a17=_0x8c05df[_0x1c3a57++];
)0x0>_0x5a455e['indexOf']('\x20'+_0x114a17+'\x20')&&(_0x5a455e+=_0x114a17+'\x20');
_0x5a455e=_0x29c834(_0x5a455e),_0x33f355!==_0x5a455e&&_0x113e5d['setAttribute']('class',_0x5a455e);

}
}return this;

},'removeClass':function(_0x330882){
var _0x24af7e,_0xde3851,_0x213d4b,_0x516f57,_0x36c97f,_0x221933,_0x2d1b6a=0x0;
if(_0x312326['isFunction'](_0x330882))return this['each'](function(_0x246bd6){
_0x312326(this)['removeClass'](_0x330882['call'](this,_0x246bd6,_0xc05c4f(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x330882&&_0x330882){
for(_0x24af7e=_0x330882['match'](_0x817dcb)||[];
_0xde3851=this[_0x2d1b6a++];
)if(_0x516f57=_0xc05c4f(_0xde3851),_0x213d4b=0x1===_0xde3851['nodeType']&&'\x20'+_0x29c834(_0x516f57)+'\x20'){
for(_0x221933=0x0;
_0x36c97f=_0x24af7e[_0x221933++];
)for(;
-0x1<_0x213d4b['indexOf']('\x20'+_0x36c97f+'\x20');
)_0x213d4b=_0x213d4b['replace']('\x20'+_0x36c97f+'\x20','\x20');
_0x213d4b=_0x29c834(_0x213d4b),_0x516f57!==_0x213d4b&&_0xde3851['setAttribute']('class',_0x213d4b);

}
}return this;

},'toggleClass':function(_0x282cd2,_0x133d6c){
var _0x5f1ae8=typeof _0x282cd2;
return'boolean'==typeof _0x133d6c&&'string'===_0x5f1ae8?_0x133d6c?this['addClass'](_0x282cd2):this['removeClass'](_0x282cd2):_0x312326['isFunction'](_0x282cd2)?this['each'](function(_0x24095b){
_0x312326(this)['toggleClass'](_0x282cd2['call'](this,_0x24095b,_0xc05c4f(this),_0x133d6c),_0x133d6c);

}):this['each'](function(){
var _0x3b8834,_0x1716f3,_0x27e4c6,_0x5709f3;
if('string'===_0x5f1ae8){
_0x1716f3=0x0,_0x27e4c6=_0x312326(this);
for(_0x5709f3=_0x282cd2['match'](_0x817dcb)||[];
_0x3b8834=_0x5709f3[_0x1716f3++];
)_0x27e4c6['hasClass'](_0x3b8834)?_0x27e4c6['removeClass'](_0x3b8834):_0x27e4c6['addClass'](_0x3b8834);

}else void 0x0!==_0x282cd2&&'boolean'!==_0x5f1ae8||(_0x3b8834=_0xc05c4f(this),_0x3b8834&&_0x4ba089['set'](this,'__className__',_0x3b8834),this['setAttribute']&&this['setAttribute']('class',_0x3b8834||!0x1===_0x282cd2?'':_0x4ba089['get'](this,'__className__')||''));

});

},'hasClass':function(_0x33321e){
var _0x2559ab,_0x40b700=0x0;
for(_0x33321e='\x20'+_0x33321e+'\x20';
_0x2559ab=this[_0x40b700++];
)if(0x1===_0x2559ab['nodeType']&&-0x1<('\x20'+_0x29c834(_0xc05c4f(_0x2559ab))+'\x20')['indexOf'](_0x33321e))return!0x0;
return!0x1;

}
});
var _0x43e5c4=/\r/g;
_0x312326['fn']['extend']({
'val':function(_0x49f9bf){
var _0x5aaef7,_0x14528b,_0x211eb7,_0x5db442=this[0x0];
if(arguments['length'])return _0x211eb7=_0x312326['isFunction'](_0x49f9bf),this['each'](function(_0x51c132){
var _0x4a8c9c;
0x1===this['nodeType']&&(_0x4a8c9c=_0x211eb7?_0x49f9bf['call'](this,_0x51c132,_0x312326(this)['val']()):_0x49f9bf,null==_0x4a8c9c?_0x4a8c9c='':'number'==typeof _0x4a8c9c?_0x4a8c9c+='':Array['isArray'](_0x4a8c9c)&&(_0x4a8c9c=_0x312326['map'](_0x4a8c9c,function(_0x470ae1){
return null==_0x470ae1?'':_0x470ae1+'';

})),_0x5aaef7=_0x312326['valHooks'][this['type']]||_0x312326['valHooks'][this['nodeName']['toLowerCase']()],_0x5aaef7&&'set'in _0x5aaef7&&void 0x0!==_0x5aaef7['set'](this,_0x4a8c9c,'value')||(this['value']=_0x4a8c9c));

});
if(_0x5db442)return _0x5aaef7=_0x312326['valHooks'][_0x5db442['type']]||_0x312326['valHooks'][_0x5db442['nodeName']['toLowerCase']()],_0x5aaef7&&'get'in _0x5aaef7&&void 0x0!==(_0x14528b=_0x5aaef7['get'](_0x5db442,'value'))?_0x14528b:(_0x14528b=_0x5db442['value'],'string'==typeof _0x14528b?_0x14528b['replace'](_0x43e5c4,''):null==_0x14528b?'':_0x14528b);

}
}),_0x312326['extend']({
'valHooks':{
'option':{
'get':function(_0x2bef85){
var _0x419e7a=_0x312326['find']['attr'](_0x2bef85,'value');
return null!=_0x419e7a?_0x419e7a:_0x29c834(_0x312326['text'](_0x2bef85));

}
},'select':{
'get':function(_0x199c8a){
var _0x34f5da,_0x365e80,_0xe8160e=_0x199c8a['options'],_0x2af658=_0x199c8a['selectedIndex'],_0x1bd7e7='select-one'===_0x199c8a['type'],_0x12a7c1=_0x1bd7e7?null:[],_0x2b501b=_0x1bd7e7?_0x2af658+0x1:_0xe8160e['length'];
for(_0x365e80=0x0>_0x2af658?_0x2b501b:_0x1bd7e7?_0x2af658:0x0;
_0x365e80<_0x2b501b;
_0x365e80++)if(_0x34f5da=_0xe8160e[_0x365e80],(_0x34f5da['selected']||_0x365e80===_0x2af658)&&!_0x34f5da['disabled']&&(!_0x34f5da['parentNode']['disabled']||!_0x478521(_0x34f5da['parentNode'],'optgroup'))){
if(_0x199c8a=_0x312326(_0x34f5da)['val'](),_0x1bd7e7)return _0x199c8a;
_0x12a7c1['push'](_0x199c8a);

}return _0x12a7c1;

},'set':function(_0x12cebe,_0x3d2fe9){
for(var _0x11b6e2,_0x2da2ca,_0x3bb150=_0x12cebe['options'],_0x1fbf7f=_0x312326['makeArray'](_0x3d2fe9),_0x4dad9e=_0x3bb150['length'];
_0x4dad9e--;
)_0x2da2ca=_0x3bb150[_0x4dad9e],(_0x2da2ca['selected']=-0x1<_0x312326['inArray'](_0x312326['valHooks']['option']['get'](_0x2da2ca),_0x1fbf7f))&&(_0x11b6e2=!0x0);
return _0x11b6e2||(_0x12cebe['selectedIndex']=-0x1),_0x1fbf7f;

}
}
}
}),_0x312326['each'](['radio','checkbox'],function(){
_0x312326['valHooks'][this]={
'set':function(_0x44ff19,_0x3b393f){
if(Array['isArray'](_0x3b393f))return _0x44ff19['checked']=-0x1<_0x312326['inArray'](_0x312326(_0x44ff19)['val'](),_0x3b393f);

}
},_0x41567b['checkOn']||(_0x312326['valHooks'][this]['get']=function(_0x275529){
return null===_0x275529['getAttribute']('value')?'on':_0x275529['value'];

});

});
var _0x295984=/^(?:focusinfocus|focusoutblur)$/;
_0x312326['extend'](_0x312326['event'],{
'trigger':function(_0xe4bb35,_0x295952,_0x1710de,_0x14e9ca){
var _0x35a5d7,_0x27f937,_0x21970f,_0x2f45a2,_0x1a6958,_0x437a49,_0x4636d8,_0x11938f=[_0x1710de||_0x17783b],_0x327e89=_0x3a181c['call'](_0xe4bb35,'type')?_0xe4bb35['type']:_0xe4bb35;
_0x35a5d7=_0x3a181c['call'](_0xe4bb35,'namespace')?_0xe4bb35['namespace']['split']('.'):[];
if(_0x27f937=_0x21970f=_0x1710de=_0x1710de||_0x17783b,0x3!==_0x1710de['nodeType']&&0x8!==_0x1710de['nodeType']&&!_0x295984['test'](_0x327e89+_0x312326['event']['triggered'])&&(-0x1<_0x327e89['indexOf']('.')&&(_0x35a5d7=_0x327e89['split']('.'),_0x327e89=_0x35a5d7['shift'](),_0x35a5d7['sort']()),_0x1a6958=0x0>_0x327e89['indexOf'](':')&&'on'+_0x327e89,_0xe4bb35=_0xe4bb35[_0x312326['expando']]?_0xe4bb35:new _0x312326['Event'](_0x327e89,'object'==typeof _0xe4bb35&&_0xe4bb35),_0xe4bb35['isTrigger']=_0x14e9ca?0x2:0x3,_0xe4bb35['namespace']=_0x35a5d7['join']('.'),_0xe4bb35['rnamespace']=_0xe4bb35['namespace']?RegExp('(^|\x5c.)'+_0x35a5d7['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0xe4bb35['result']=void 0x0,_0xe4bb35['target']||(_0xe4bb35['target']=_0x1710de),_0x295952=null==_0x295952?[_0xe4bb35]:_0x312326['makeArray'](_0x295952,[_0xe4bb35]),_0x4636d8=_0x312326['event']['special'][_0x327e89]||{

},_0x14e9ca||!_0x4636d8['trigger']||!0x1!==_0x4636d8['trigger']['apply'](_0x1710de,_0x295952))){
if(!_0x14e9ca&&!_0x4636d8['noBubble']&&!_0x312326['isWindow'](_0x1710de)){
_0x2f45a2=_0x4636d8['delegateType']||_0x327e89;
for(_0x295984['test'](_0x2f45a2+_0x327e89)||(_0x27f937=_0x27f937['parentNode']);
_0x27f937;
_0x27f937=_0x27f937['parentNode'])_0x11938f['push'](_0x27f937),_0x21970f=_0x27f937;
_0x21970f===(_0x1710de['ownerDocument']||_0x17783b)&&_0x11938f['push'](_0x21970f['defaultView']||_0x21970f['parentWindow']||_0x5e5943);

}for(_0x35a5d7=0x0;
(_0x27f937=_0x11938f[_0x35a5d7++])&&!_0xe4bb35['isPropagationStopped']();
)_0xe4bb35['type']=0x1<_0x35a5d7?_0x2f45a2:_0x4636d8['bindType']||_0x327e89,(_0x437a49=(_0x4ba089['get'](_0x27f937,'events')||{

})[_0xe4bb35['type']]&&_0x4ba089['get'](_0x27f937,'handle'))&&_0x437a49['apply'](_0x27f937,_0x295952),(_0x437a49=_0x1a6958&&_0x27f937[_0x1a6958])&&_0x437a49['apply']&&_0x2ca487(_0x27f937)&&(_0xe4bb35['result']=_0x437a49['apply'](_0x27f937,_0x295952),!0x1===_0xe4bb35['result']&&_0xe4bb35['preventDefault']());
return _0xe4bb35['type']=_0x327e89,_0x14e9ca||_0xe4bb35['isDefaultPrevented']()||_0x4636d8['_default']&&!0x1!==_0x4636d8['_default']['apply'](_0x11938f['pop'](),_0x295952)||!_0x2ca487(_0x1710de)||_0x1a6958&&_0x312326['isFunction'](_0x1710de[_0x327e89])&&!_0x312326['isWindow'](_0x1710de)&&(_0x21970f=_0x1710de[_0x1a6958],_0x21970f&&(_0x1710de[_0x1a6958]=null),_0x312326['event']['triggered']=_0x327e89,_0x1710de[_0x327e89](),_0x312326['event']['triggered']=void 0x0,_0x21970f&&(_0x1710de[_0x1a6958]=_0x21970f)),_0xe4bb35['result'];

}
},'simulate':function(_0x32d5ec,_0x35ce45,_0x7c0dd2){
_0x32d5ec=_0x312326['extend'](new _0x312326['Event'](),_0x7c0dd2,{
'type':_0x32d5ec,'isSimulated':!0x0
}),_0x312326['event']['trigger'](_0x32d5ec,null,_0x35ce45);

}
}),_0x312326['fn']['extend']({
'trigger':function(_0x509fd9,_0x277ea3){
return this['each'](function(){
_0x312326['event']['trigger'](_0x509fd9,_0x277ea3,this);

});

},'triggerHandler':function(_0x22ba12,_0x369bd7){
var _0x1ce337=this[0x0];
if(_0x1ce337)return _0x312326['event']['trigger'](_0x22ba12,_0x369bd7,_0x1ce337,!0x0);

}
}),_0x312326['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x1c34de,_0x5dcd64){
_0x312326['fn'][_0x5dcd64]=function(_0x107c7a,_0xd31480){
return 0x0<arguments['length']?this['on'](_0x5dcd64,null,_0x107c7a,_0xd31480):this['trigger'](_0x5dcd64);

};

}),_0x312326['fn']['extend']({
'hover':function(_0x3024a3,_0x2922be){
return this['mouseenter'](_0x3024a3)['mouseleave'](_0x2922be||_0x3024a3);

}
}),_0x41567b['focusin']='onfocusin'in _0x5e5943,_0x41567b['focusin']||_0x312326['each']({
'focus':'focusin','blur':'focusout'
},function(_0x1a72da,_0x228d78){
var _0x3ec942=function(_0x16a670){
_0x312326['event']['simulate'](_0x228d78,_0x16a670['target'],_0x312326['event']['fix'](_0x16a670));

};
_0x312326['event']['special'][_0x228d78]={
'setup':function(){
var _0xd7b91c=this['ownerDocument']||this,_0x542f9e=_0x4ba089['access'](_0xd7b91c,_0x228d78);
_0x542f9e||_0xd7b91c['addEventListener'](_0x1a72da,_0x3ec942,!0x0),_0x4ba089['access'](_0xd7b91c,_0x228d78,(_0x542f9e||0x0)+0x1);

},'teardown':function(){
var _0x2980cd=this['ownerDocument']||this,_0x5c0b3f=_0x4ba089['access'](_0x2980cd,_0x228d78)-0x1;
_0x5c0b3f?_0x4ba089['access'](_0x2980cd,_0x228d78,_0x5c0b3f):(_0x2980cd['removeEventListener'](_0x1a72da,_0x3ec942,!0x0),_0x4ba089['remove'](_0x2980cd,_0x228d78));

}
};

});
var _0x556423=_0x5e5943['location'],_0x5d01ff=_0x312326['now'](),_0x588eb4=/\?/;
_0x312326['parseXML']=function(_0x22774f){
var _0x2ee02e;
if(!_0x22774f||'string'!=typeof _0x22774f)return null;
try{
_0x2ee02e=new _0x5e5943['DOMParser']()['parseFromString'](_0x22774f,'text/xml');

}catch(_0x9f52d8){
_0x2ee02e=void 0x0;

}return _0x2ee02e&&!_0x2ee02e['getElementsByTagName']('parsererror')['length']||_0x312326['error']('Invalid\x20XML:\x20'+_0x22774f),_0x2ee02e;

};
var _0x25413a=/\[\]$/,_0x5008db=/\r?\n/g,_0x3fdd54=/^(?:submit|button|image|reset|file)$/i,_0x3166d3=/^(?:input|select|textarea|keygen)/i;
_0x312326['param']=function(_0x3a30f8,_0x28aa89){
var _0x44fe75,_0x456fe1=[],_0x3d5e61=function(_0x28f3b0,_0x57047d){
var _0x47cd3b=_0x312326['isFunction'](_0x57047d)?_0x57047d():_0x57047d;
_0x456fe1[_0x456fe1['length']]=encodeURIComponent(_0x28f3b0)+'='+encodeURIComponent(null==_0x47cd3b?'':_0x47cd3b);

};
if(Array['isArray'](_0x3a30f8)||_0x3a30f8['jquery']&&!_0x312326['isPlainObject'](_0x3a30f8))_0x312326['each'](_0x3a30f8,function(){
_0x3d5e61(this['name'],this['value']);

});
else{
for(_0x44fe75 in _0x3a30f8)_0x283c5d(_0x44fe75,_0x3a30f8[_0x44fe75],_0x28aa89,_0x3d5e61);

}return _0x456fe1['join']('&');

},_0x312326['fn']['extend']({
'serialize':function(){
return _0x312326['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x48b69d=_0x312326['prop'](this,'elements');
return _0x48b69d?_0x312326['makeArray'](_0x48b69d):this;

})['filter'](function(){
var _0x36a12a=this['type'];
return this['name']&&!_0x312326(this)['is'](':disabled')&&_0x3166d3['test'](this['nodeName'])&&!_0x3fdd54['test'](_0x36a12a)&&(this['checked']||!_0x359288['test'](_0x36a12a));

})['map'](function(_0x2a5153,_0xefe497){
var _0x366b26=_0x312326(this)['val']();
return null==_0x366b26?null:Array['isArray'](_0x366b26)?_0x312326['map'](_0x366b26,function(_0x25739d){
return{
'name':_0xefe497['name'],'value':_0x25739d['replace'](_0x5008db,'\x0d\x0a')
};

}):{
'name':_0xefe497['name'],'value':_0x366b26['replace'](_0x5008db,'\x0d\x0a')
};

})['get']();

}
});
var _0xe92dbd=/%20/g,_0x2ffa06=/#.*$/,_0x268321=/([?&])_=[^&]*/,_0x4b38b6=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x29f87a=/^(?:GET|HEAD)$/,_0x57cfc3=/^\/\//,_0x3fc8c6={

},_0x23b004={

},_0x3e691b='*/'['concat']('*'),_0x35906b=_0x17783b['createElement']('a');
_0x35906b['href']=_0x556423['href'],_0x312326['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x556423['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x556423['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x3e691b,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x312326['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x2fe529,_0x291c03){
return _0x291c03?_0x43c27d(_0x43c27d(_0x2fe529,_0x312326['ajaxSettings']),_0x291c03):_0x43c27d(_0x312326['ajaxSettings'],_0x2fe529);

},'ajaxPrefilter':_0x34e020(_0x3fc8c6),'ajaxTransport':_0x34e020(_0x23b004),'ajax':function(_0x38bdc8,_0x5a634a){
function _0x3f25d9(_0x1ded56,_0x256ddf,_0x30b14f,_0x5d4493){
var _0x110bd5,_0x59999d,_0x1dd280,_0x22e567,_0x3d69f4=_0x256ddf;
if(!_0x4642f0){
_0x4642f0=!0x0,_0x114a85&&_0x5e5943['clearTimeout'](_0x114a85),_0x3f8243=void 0x0,_0x5933ea=_0x5d4493||'',_0x3859fd['readyState']=0x0<_0x1ded56?0x4:0x0,_0x5d4493=0xc8<=_0x1ded56&&0x12c>_0x1ded56||0x130===_0x1ded56;
if(_0x30b14f){
_0x1dd280=_0x40b2f7;
for(var _0x218bfe=_0x3859fd,_0x14c784,_0xde3cc5,_0x293bcb,_0x5d92a5,_0x105cca=_0x1dd280['contents'],_0x3b5340=_0x1dd280['dataTypes'];
'*'===_0x3b5340[0x0];
)_0x3b5340['shift'](),void 0x0===_0x14c784&&(_0x14c784=_0x1dd280['mimeType']||_0x218bfe['getResponseHeader']('Content-Type'));
if(_0x14c784){
for(_0xde3cc5 in _0x105cca)if(_0x105cca[_0xde3cc5]&&_0x105cca[_0xde3cc5]['test'](_0x14c784)){
_0x3b5340['unshift'](_0xde3cc5);
break;

}
}if(_0x3b5340[0x0]in _0x30b14f)_0x293bcb=_0x3b5340[0x0];
else{
for(_0xde3cc5 in _0x30b14f){
if(!_0x3b5340[0x0]||_0x1dd280['converters'][_0xde3cc5+'\x20'+_0x3b5340[0x0]]){
_0x293bcb=_0xde3cc5;
break;

}_0x5d92a5||(_0x5d92a5=_0xde3cc5);

}_0x293bcb=_0x293bcb||_0x5d92a5;

}_0x1dd280=_0x30b14f=_0x293bcb?(_0x293bcb!==_0x3b5340[0x0]&&_0x3b5340['unshift'](_0x293bcb),_0x30b14f[_0x293bcb]):void 0x0;

}var _0x2fca24;
_0x4b8b17:{
_0x30b14f=_0x40b2f7,_0x14c784=_0x1dd280,_0xde3cc5=_0x3859fd,_0x293bcb=_0x5d4493;
var _0x11a3ed,_0x50967c,_0x4ddfa0;
_0x1dd280={

},_0x218bfe=_0x30b14f['dataTypes']['slice']();
if(_0x218bfe[0x1]){
for(_0x11a3ed in _0x30b14f['converters'])_0x1dd280[_0x11a3ed['toLowerCase']()]=_0x30b14f['converters'][_0x11a3ed];

}for(_0x5d92a5=_0x218bfe['shift']();
_0x5d92a5;
)if(_0x30b14f['responseFields'][_0x5d92a5]&&(_0xde3cc5[_0x30b14f['responseFields'][_0x5d92a5]]=_0x14c784),!_0x4ddfa0&&_0x293bcb&&_0x30b14f['dataFilter']&&(_0x14c784=_0x30b14f['dataFilter'](_0x14c784,_0x30b14f['dataType'])),_0x4ddfa0=_0x5d92a5,_0x5d92a5=_0x218bfe['shift']()){
if('*'===_0x5d92a5)_0x5d92a5=_0x4ddfa0;
else{
if('*'!==_0x4ddfa0&&_0x4ddfa0!==_0x5d92a5){
if(_0x11a3ed=_0x1dd280[_0x4ddfa0+'\x20'+_0x5d92a5]||_0x1dd280['*\x20'+_0x5d92a5],!_0x11a3ed){
for(_0x2fca24 in _0x1dd280)if(_0x50967c=_0x2fca24['split']('\x20'),_0x50967c[0x1]===_0x5d92a5&&(_0x11a3ed=_0x1dd280[_0x4ddfa0+'\x20'+_0x50967c[0x0]]||_0x1dd280['*\x20'+_0x50967c[0x0]])){
!0x0===_0x11a3ed?_0x11a3ed=_0x1dd280[_0x2fca24]:!0x0!==_0x1dd280[_0x2fca24]&&(_0x5d92a5=_0x50967c[0x0],_0x218bfe['unshift'](_0x50967c[0x1]));
break;

}
}if(!0x0!==_0x11a3ed){
if(_0x11a3ed&&_0x30b14f['throws'])_0x14c784=_0x11a3ed(_0x14c784);
else try{
_0x14c784=_0x11a3ed(_0x14c784);

}catch(_0x1d602b){
_0x2fca24={
'state':'parsererror','error':_0x11a3ed?_0x1d602b:'No\x20conversion\x20from\x20'+_0x4ddfa0+'\x20to\x20'+_0x5d92a5
};
break _0x4b8b17;

}
}
}
}
}_0x2fca24={
'state':'success','data':_0x14c784
};

}_0x1dd280=_0x2fca24,_0x5d4493?(_0x40b2f7['ifModified']&&(_0x22e567=_0x3859fd['getResponseHeader']('Last-Modified'),_0x22e567&&(_0x312326['lastModified'][_0xa5ede4]=_0x22e567),_0x22e567=_0x3859fd['getResponseHeader']('etag'),_0x22e567&&(_0x312326['etag'][_0xa5ede4]=_0x22e567)),0xcc===_0x1ded56||'HEAD'===_0x40b2f7['type']?_0x3d69f4='nocontent':0x130===_0x1ded56?_0x3d69f4='notmodified':(_0x3d69f4=_0x1dd280['state'],_0x110bd5=_0x1dd280['data'],_0x59999d=_0x1dd280['error'],_0x5d4493=!_0x59999d)):(_0x59999d=_0x3d69f4,!_0x1ded56&&_0x3d69f4||(_0x3d69f4='error',0x0>_0x1ded56&&(_0x1ded56=0x0))),_0x3859fd['status']=_0x1ded56,_0x3859fd['statusText']=(_0x256ddf||_0x3d69f4)+'',_0x5d4493?_0x10f961['resolveWith'](_0x56d4f6,[_0x110bd5,_0x3d69f4,_0x3859fd]):_0x10f961['rejectWith'](_0x56d4f6,[_0x3859fd,_0x3d69f4,_0x59999d]),_0x3859fd['statusCode'](_0x3aef70),_0x3aef70=void 0x0,_0x5c1b60&&_0xd8f876['trigger'](_0x5d4493?'ajaxSuccess':'ajaxError',[_0x3859fd,_0x40b2f7,_0x5d4493?_0x110bd5:_0x59999d]),_0x1b144d['fireWith'](_0x56d4f6,[_0x3859fd,_0x3d69f4]),_0x5c1b60&&(_0xd8f876['trigger']('ajaxComplete',[_0x3859fd,_0x40b2f7]),--_0x312326['active']||_0x312326['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x38bdc8&&(_0x5a634a=_0x38bdc8,_0x38bdc8=void 0x0),_0x5a634a=_0x5a634a||{

};
var _0x3f8243,_0xa5ede4,_0x5933ea,_0x5d8883,_0x114a85,_0x3603d0,_0x4642f0,_0x5c1b60,_0x27c2a9,_0x33a808,_0x40b2f7=_0x312326['ajaxSetup']({

},_0x5a634a),_0x56d4f6=_0x40b2f7['context']||_0x40b2f7,_0xd8f876=_0x40b2f7['context']&&(_0x56d4f6['nodeType']||_0x56d4f6['jquery'])?_0x312326(_0x56d4f6):_0x312326['event'],_0x10f961=_0x312326['Deferred'](),_0x1b144d=_0x312326['Callbacks']('once\x20memory'),_0x3aef70=_0x40b2f7['statusCode']||{

},_0x49c3f7={

},_0x4f0a8a={

},_0x4853a3='canceled',_0x3859fd={
'readyState':0x0,'getResponseHeader':function(_0x251f1f){
var _0x41bdfb;
if(_0x4642f0){
if(!_0x5d8883){
for(_0x5d8883={

};
_0x41bdfb=_0x4b38b6['exec'](_0x5933ea);
)_0x5d8883[_0x41bdfb[0x1]['toLowerCase']()]=_0x41bdfb[0x2];

}_0x41bdfb=_0x5d8883[_0x251f1f['toLowerCase']()];

}return null==_0x41bdfb?null:_0x41bdfb;

},'getAllResponseHeaders':function(){
return _0x4642f0?_0x5933ea:null;

},'setRequestHeader':function(_0x402d17,_0x305330){
return null==_0x4642f0&&(_0x402d17=_0x4f0a8a[_0x402d17['toLowerCase']()]=_0x4f0a8a[_0x402d17['toLowerCase']()]||_0x402d17,_0x49c3f7[_0x402d17]=_0x305330),this;

},'overrideMimeType':function(_0x4e9878){
return null==_0x4642f0&&(_0x40b2f7['mimeType']=_0x4e9878),this;

},'statusCode':function(_0x42cbda){
var _0x5def2b;
if(_0x42cbda){
if(_0x4642f0)_0x3859fd['always'](_0x42cbda[_0x3859fd['status']]);
else{
for(_0x5def2b in _0x42cbda)_0x3aef70[_0x5def2b]=[_0x3aef70[_0x5def2b],_0x42cbda[_0x5def2b]];

}
}return this;

},'abort':function(_0x1f4969){
return _0x1f4969=_0x1f4969||_0x4853a3,(_0x3f8243&&_0x3f8243['abort'](_0x1f4969),_0x3f25d9(0x0,_0x1f4969),this);

}
};
if(_0x10f961['promise'](_0x3859fd),_0x40b2f7['url']=((_0x38bdc8||_0x40b2f7['url']||_0x556423['href'])+'')['replace'](_0x57cfc3,_0x556423['protocol']+'//'),_0x40b2f7['type']=_0x5a634a['method']||_0x5a634a['type']||_0x40b2f7['method']||_0x40b2f7['type'],_0x40b2f7['dataTypes']=(_0x40b2f7['dataType']||'*')['toLowerCase']()['match'](_0x817dcb)||[''],null==_0x40b2f7['crossDomain']){
_0x3603d0=_0x17783b['createElement']('a');
try{
_0x3603d0['href']=_0x40b2f7['url'],_0x3603d0['href']=_0x3603d0['href'],_0x40b2f7['crossDomain']=_0x35906b['protocol']+'//'+_0x35906b['host']!=_0x3603d0['protocol']+'//'+_0x3603d0['host'];

}catch(_0x152a76){
_0x40b2f7['crossDomain']=!0x0;

}
}if(_0x40b2f7['data']&&_0x40b2f7['processData']&&'string'!=typeof _0x40b2f7['data']&&(_0x40b2f7['data']=_0x312326['param'](_0x40b2f7['data'],_0x40b2f7['traditional'])),_0x3c9ff4(_0x3fc8c6,_0x40b2f7,_0x5a634a,_0x3859fd),_0x4642f0)return _0x3859fd;
(_0x5c1b60=_0x312326['event']&&_0x40b2f7['global'])&&0x0===_0x312326['active']++&&_0x312326['event']['trigger']('ajaxStart'),_0x40b2f7['type']=_0x40b2f7['type']['toUpperCase'](),_0x40b2f7['hasContent']=!_0x29f87a['test'](_0x40b2f7['type']),_0xa5ede4=_0x40b2f7['url']['replace'](_0x2ffa06,''),_0x40b2f7['hasContent']?_0x40b2f7['data']&&_0x40b2f7['processData']&&0x0===(_0x40b2f7['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x40b2f7['data']=_0x40b2f7['data']['replace'](_0xe92dbd,'+')):(_0x33a808=_0x40b2f7['url']['slice'](_0xa5ede4['length']),_0x40b2f7['data']&&(_0xa5ede4+=(_0x588eb4['test'](_0xa5ede4)?'&':'?')+_0x40b2f7['data'],delete _0x40b2f7['data']),!0x1===_0x40b2f7['cache']&&(_0xa5ede4=_0xa5ede4['replace'](_0x268321,'$1'),_0x33a808=(_0x588eb4['test'](_0xa5ede4)?'&':'?')+'_='+_0x5d01ff++ +_0x33a808),_0x40b2f7['url']=_0xa5ede4+_0x33a808),_0x40b2f7['ifModified']&&(_0x312326['lastModified'][_0xa5ede4]&&_0x3859fd['setRequestHeader']('If-Modified-Since',_0x312326['lastModified'][_0xa5ede4]),_0x312326['etag'][_0xa5ede4]&&_0x3859fd['setRequestHeader']('If-None-Match',_0x312326['etag'][_0xa5ede4])),(_0x40b2f7['data']&&_0x40b2f7['hasContent']&&!0x1!==_0x40b2f7['contentType']||_0x5a634a['contentType'])&&_0x3859fd['setRequestHeader']('Content-Type',_0x40b2f7['contentType']),_0x3859fd['setRequestHeader']('Accept',_0x40b2f7['dataTypes'][0x0]&&_0x40b2f7['accepts'][_0x40b2f7['dataTypes'][0x0]]?_0x40b2f7['accepts'][_0x40b2f7['dataTypes'][0x0]]+('*'!==_0x40b2f7['dataTypes'][0x0]?',\x20'+_0x3e691b+';
\x20q=0.01':''):_0x40b2f7['accepts']['*']);
for(_0x27c2a9 in _0x40b2f7['headers'])_0x3859fd['setRequestHeader'](_0x27c2a9,_0x40b2f7['headers'][_0x27c2a9]);
if(_0x40b2f7['beforeSend']&&(!0x1===_0x40b2f7['beforeSend']['call'](_0x56d4f6,_0x3859fd,_0x40b2f7)||_0x4642f0))return _0x3859fd['abort']();
if(_0x4853a3='abort',_0x1b144d['add'](_0x40b2f7['complete']),_0x3859fd['done'](_0x40b2f7['success']),_0x3859fd['fail'](_0x40b2f7['error']),_0x3f8243=_0x3c9ff4(_0x23b004,_0x40b2f7,_0x5a634a,_0x3859fd)){
if(_0x3859fd['readyState']=0x1,_0x5c1b60&&_0xd8f876['trigger']('ajaxSend',[_0x3859fd,_0x40b2f7]),_0x4642f0)return _0x3859fd;
_0x40b2f7['async']&&0x0<_0x40b2f7['timeout']&&(_0x114a85=_0x5e5943['setTimeout'](function(){
_0x3859fd['abort']('timeout');

},_0x40b2f7['timeout']));
try{
_0x4642f0=!0x1,_0x3f8243['send'](_0x49c3f7,_0x3f25d9);

}catch(_0x43c427){
if(_0x4642f0)throw _0x43c427;
_0x3f25d9(-0x1,_0x43c427);

}
}else _0x3f25d9(-0x1,'No\x20Transport');
return _0x3859fd;

},'getJSON':function(_0x14c008,_0x23670c,_0x2b7cbe){
return _0x312326['get'](_0x14c008,_0x23670c,_0x2b7cbe,'json');

},'getScript':function(_0x26da6d,_0x541c9a){
return _0x312326['get'](_0x26da6d,void 0x0,_0x541c9a,'script');

}
}),_0x312326['each'](['get','post'],function(_0x181a62,_0x1778ce){
_0x312326[_0x1778ce]=function(_0x381c71,_0x10e80e,_0x2732cf,_0x232b48){
return _0x312326['isFunction'](_0x10e80e)&&(_0x232b48=_0x232b48||_0x2732cf,_0x2732cf=_0x10e80e,_0x10e80e=void 0x0),_0x312326['ajax'](_0x312326['extend']({
'url':_0x381c71,'type':_0x1778ce,'dataType':_0x232b48,'data':_0x10e80e,'success':_0x2732cf
},_0x312326['isPlainObject'](_0x381c71)&&_0x381c71));

};

}),_0x312326['_evalUrl']=function(_0x189df5){
return _0x312326['ajax']({
'url':_0x189df5,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x312326['fn']['extend']({
'wrapAll':function(_0x3fdb34){
var _0x1b879f;
return this[0x0]&&(_0x312326['isFunction'](_0x3fdb34)&&(_0x3fdb34=_0x3fdb34['call'](this[0x0])),_0x1b879f=_0x312326(_0x3fdb34,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x1b879f['insertBefore'](this[0x0]),_0x1b879f['map'](function(){
for(var _0x4a9a6=this;
_0x4a9a6['firstElementChild'];
)_0x4a9a6=_0x4a9a6['firstElementChild'];
return _0x4a9a6;

})['append'](this)),this;

},'wrapInner':function(_0x14034e){
return _0x312326['isFunction'](_0x14034e)?this['each'](function(_0x2569c0){
_0x312326(this)['wrapInner'](_0x14034e['call'](this,_0x2569c0));

}):this['each'](function(){
var _0x270f1a=_0x312326(this),_0x13d16a=_0x270f1a['contents']();
_0x13d16a['length']?_0x13d16a['wrapAll'](_0x14034e):_0x270f1a['append'](_0x14034e);

});

},'wrap':function(_0x2f0771){
var _0x278525=_0x312326['isFunction'](_0x2f0771);
return this['each'](function(_0xd36c3c){
_0x312326(this)['wrapAll'](_0x278525?_0x2f0771['call'](this,_0xd36c3c):_0x2f0771);

});

},'unwrap':function(_0x3a1749){
return this['parent'](_0x3a1749)['not']('body')['each'](function(){
_0x312326(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x312326['expr']['pseudos']['hidden']=function(_0x40d5eb){
return!_0x312326['expr']['pseudos']['visible'](_0x40d5eb);

},_0x312326['expr']['pseudos']['visible']=function(_0x43451f){
return!(!_0x43451f['offsetWidth']&&!_0x43451f['offsetHeight']&&!_0x43451f['getClientRects']()['length']);

},_0x312326['ajaxSettings']['xhr']=function(){
try{
return new _0x5e5943['XMLHttpRequest']();

}catch(_0x5756ca){

}
};
var _0x1e4ad8={
'0':0xc8,0x4c7:0xcc
},_0x1ef8ff=_0x312326['ajaxSettings']['xhr']();
_0x41567b['cors']=!!_0x1ef8ff&&'withCredentials'in _0x1ef8ff,_0x41567b['ajax']=_0x1ef8ff=!!_0x1ef8ff,_0x312326['ajaxTransport'](function(_0x5e0b0a){
var _0x2ba455,_0x32f3b7;
if(_0x41567b['cors']||_0x1ef8ff&&!_0x5e0b0a['crossDomain'])return{
'send':function(_0x38eb5d,_0xe58bac){
var _0x44f87a,_0x39f27b=_0x5e0b0a['xhr']();
if(_0x39f27b['open'](_0x5e0b0a['type'],_0x5e0b0a['url'],_0x5e0b0a['async'],_0x5e0b0a['username'],_0x5e0b0a['password']),_0x5e0b0a['xhrFields']){
for(_0x44f87a in _0x5e0b0a['xhrFields'])_0x39f27b[_0x44f87a]=_0x5e0b0a['xhrFields'][_0x44f87a];

}_0x5e0b0a['mimeType']&&_0x39f27b['overrideMimeType']&&_0x39f27b['overrideMimeType'](_0x5e0b0a['mimeType']),_0x5e0b0a['crossDomain']||_0x38eb5d['X-Requested-With']||(_0x38eb5d['X-Requested-With']='XMLHttpRequest');
for(_0x44f87a in _0x38eb5d)_0x39f27b['setRequestHeader'](_0x44f87a,_0x38eb5d[_0x44f87a]);
_0x2ba455=function(_0x3b90a4){
return function(){
_0x2ba455&&(_0x2ba455=_0x32f3b7=_0x39f27b['onload']=_0x39f27b['onerror']=_0x39f27b['onabort']=_0x39f27b['onreadystatechange']=null,'abort'===_0x3b90a4?_0x39f27b['abort']():'error'===_0x3b90a4?'number'!=typeof _0x39f27b['status']?_0xe58bac(0x0,'error'):_0xe58bac(_0x39f27b['status'],_0x39f27b['statusText']):_0xe58bac(_0x1e4ad8[_0x39f27b['status']]||_0x39f27b['status'],_0x39f27b['statusText'],'text'!==(_0x39f27b['responseType']||'text')||'string'!=typeof _0x39f27b['responseText']?{
'binary':_0x39f27b['response']
}:{
'text':_0x39f27b['responseText']
},_0x39f27b['getAllResponseHeaders']()));

};

},_0x39f27b['onload']=_0x2ba455(),_0x32f3b7=_0x39f27b['onerror']=_0x2ba455('error'),void 0x0!==_0x39f27b['onabort']?_0x39f27b['onabort']=_0x32f3b7:_0x39f27b['onreadystatechange']=function(){
0x4===_0x39f27b['readyState']&&_0x5e5943['setTimeout'](function(){
_0x2ba455&&_0x32f3b7();

});

},_0x2ba455=_0x2ba455('abort');
try{
_0x39f27b['send'](_0x5e0b0a['hasContent']&&_0x5e0b0a['data']||null);

}catch(_0x13de58){
if(_0x2ba455)throw _0x13de58;

}
},'abort':function(){
_0x2ba455&&_0x2ba455();

}
};

}),_0x312326['ajaxPrefilter'](function(_0x2a77b5){
_0x2a77b5['crossDomain']&&(_0x2a77b5['contents']['script']=!0x1);

}),_0x312326['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x1c141e){
return _0x312326['globalEval'](_0x1c141e),_0x1c141e;

}
}
}),_0x312326['ajaxPrefilter']('script',function(_0x57b013){
void 0x0===_0x57b013['cache']&&(_0x57b013['cache']=!0x1),_0x57b013['crossDomain']&&(_0x57b013['type']='GET');

}),_0x312326['ajaxTransport']('script',function(_0x519b1d){
if(_0x519b1d['crossDomain']){
var _0x2ba517,_0x273235;
return{
'send':function(_0x307b47,_0x46485d){
_0x2ba517=_0x312326('<script>')['prop']({
'charset':_0x519b1d['scriptCharset'],'src':_0x519b1d['url']
})['on']('load\x20error',_0x273235=function(_0xaccfff){
_0x2ba517['remove'](),_0x273235=null,_0xaccfff&&_0x46485d('error'===_0xaccfff['type']?0x194:0xc8,_0xaccfff['type']);

}),_0x17783b['head']['appendChild'](_0x2ba517[0x0]);

},'abort':function(){
_0x273235&&_0x273235();

}
};

}
});
var _0x4bba77=[],_0x97b539=/(=)\?(?=&|$)|\?\?/;
_0x312326['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x194d81=_0x4bba77['pop']()||_0x312326['expando']+'_'+_0x5d01ff++;
return this[_0x194d81]=!0x0,_0x194d81;

}
}),_0x312326['ajaxPrefilter']('json\x20jsonp',function(_0x3040cd,_0x24c5a9,_0x1e91e6){
var _0x2e8c89,_0x3b9554,_0x5a4627,_0x117471=!0x1!==_0x3040cd['jsonp']&&(_0x97b539['test'](_0x3040cd['url'])?'url':'string'==typeof _0x3040cd['data']&&0x0===(_0x3040cd['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x97b539['test'](_0x3040cd['data'])&&'data');
if(_0x117471||'jsonp'===_0x3040cd['dataTypes'][0x0])return _0x2e8c89=_0x3040cd['jsonpCallback']=_0x312326['isFunction'](_0x3040cd['jsonpCallback'])?_0x3040cd['jsonpCallback']():_0x3040cd['jsonpCallback'],_0x117471?_0x3040cd[_0x117471]=_0x3040cd[_0x117471]['replace'](_0x97b539,'$1'+_0x2e8c89):!0x1!==_0x3040cd['jsonp']&&(_0x3040cd['url']+=(_0x588eb4['test'](_0x3040cd['url'])?'&':'?')+_0x3040cd['jsonp']+'='+_0x2e8c89),_0x3040cd['converters']['script\x20json']=function(){
return _0x5a4627||_0x312326['error'](_0x2e8c89+'\x20was\x20not\x20called'),_0x5a4627[0x0];

},_0x3040cd['dataTypes'][0x0]='json',_0x3b9554=_0x5e5943[_0x2e8c89],_0x5e5943[_0x2e8c89]=function(){
_0x5a4627=arguments;

},_0x1e91e6['always'](function(){
void 0x0===_0x3b9554?_0x312326(_0x5e5943)['removeProp'](_0x2e8c89):_0x5e5943[_0x2e8c89]=_0x3b9554,_0x3040cd[_0x2e8c89]&&(_0x3040cd['jsonpCallback']=_0x24c5a9['jsonpCallback'],_0x4bba77['push'](_0x2e8c89)),_0x5a4627&&_0x312326['isFunction'](_0x3b9554)&&_0x3b9554(_0x5a4627[0x0]),_0x5a4627=_0x3b9554=void 0x0;

}),'script';

});
var _0x17831a=_0x41567b,_0x201add,_0x2c629b=_0x17783b['implementation']['createHTMLDocument']('')['body'];
_0x201add=(_0x2c629b['innerHTML']='<form></form><form></form>',0x2===_0x2c629b['childNodes']['length']),_0x17831a['createHTMLDocument']=_0x201add,_0x312326['parseHTML']=function(_0xae7f98,_0x48f0d6,_0x346e8d){
if('string'!=typeof _0xae7f98)return[];
'boolean'==typeof _0x48f0d6&&(_0x346e8d=_0x48f0d6,_0x48f0d6=!0x1);
var _0x1a5dbe,_0x3be418,_0x814614;
return _0x48f0d6||(_0x41567b['createHTMLDocument']?(_0x48f0d6=_0x17783b['implementation']['createHTMLDocument'](''),_0x1a5dbe=_0x48f0d6['createElement']('base'),_0x1a5dbe['href']=_0x17783b['location']['href'],_0x48f0d6['head']['appendChild'](_0x1a5dbe)):_0x48f0d6=_0x17783b),_0x3be418=_0x5a3a6d['exec'](_0xae7f98),_0x814614=!_0x346e8d&&[],_0x3be418?[_0x48f0d6['createElement'](_0x3be418[0x1])]:(_0x3be418=_0x2c70d9([_0xae7f98],_0x48f0d6,_0x814614),_0x814614&&_0x814614['length']&&_0x312326(_0x814614)['remove'](),_0x312326['merge']([],_0x3be418['childNodes']));

},_0x312326['fn']['load']=function(_0x178212,_0x5bbfe4,_0x4f5f4d){
var _0x29f411,_0x3e1f55,_0x1117fd,_0x3db32b=this,_0x3c022f=_0x178212['indexOf']('\x20');
return-0x1<_0x3c022f&&(_0x29f411=_0x29c834(_0x178212['slice'](_0x3c022f)),_0x178212=_0x178212['slice'](0x0,_0x3c022f)),_0x312326['isFunction'](_0x5bbfe4)?(_0x4f5f4d=_0x5bbfe4,_0x5bbfe4=void 0x0):_0x5bbfe4&&'object'==typeof _0x5bbfe4&&(_0x3e1f55='POST'),0x0<_0x3db32b['length']&&_0x312326['ajax']({
'url':_0x178212,'type':_0x3e1f55||'GET','dataType':'html','data':_0x5bbfe4
})['done'](function(_0x382d26){
_0x1117fd=arguments,_0x3db32b['html'](_0x29f411?_0x312326('<div>')['append'](_0x312326['parseHTML'](_0x382d26))['find'](_0x29f411):_0x382d26);

})['always'](_0x4f5f4d&&function(_0x4388d4,_0x24c369){
_0x3db32b['each'](function(){
_0x4f5f4d['apply'](this,_0x1117fd||[_0x4388d4['responseText'],_0x24c369,_0x4388d4]);

});

}),this;

},_0x312326['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x5bd94d,_0x48986f){
_0x312326['fn'][_0x48986f]=function(_0x34ceec){
return this['on'](_0x48986f,_0x34ceec);

};

}),_0x312326['expr']['pseudos']['animated']=function(_0x23b824){
return _0x312326['grep'](_0x312326['timers'],function(_0x2e35b5){
return _0x23b824===_0x2e35b5['elem'];

})['length'];

},_0x312326['offset']={
'setOffset':function(_0x3a4579,_0x185c77,_0x4aebf9){
var _0x15086d,_0x3def0a,_0xdb1584,_0x45f94a,_0x29d415,_0x4d089c,_0x28a8e6=_0x312326['css'](_0x3a4579,'position'),_0x3507ac=_0x312326(_0x3a4579),_0x2d500a={

};
'static'===_0x28a8e6&&(_0x3a4579['style']['position']='relative'),_0x29d415=_0x3507ac['offset'](),_0xdb1584=_0x312326['css'](_0x3a4579,'top'),_0x4d089c=_0x312326['css'](_0x3a4579,'left'),('absolute'===_0x28a8e6||'fixed'===_0x28a8e6)&&-0x1<(_0xdb1584+_0x4d089c)['indexOf']('auto')?(_0x15086d=_0x3507ac['position'](),_0x45f94a=_0x15086d['top'],_0x3def0a=_0x15086d['left']):(_0x45f94a=parseFloat(_0xdb1584)||0x0,_0x3def0a=parseFloat(_0x4d089c)||0x0),_0x312326['isFunction'](_0x185c77)&&(_0x185c77=_0x185c77['call'](_0x3a4579,_0x4aebf9,_0x312326['extend']({

},_0x29d415))),null!=_0x185c77['top']&&(_0x2d500a['top']=_0x185c77['top']-_0x29d415['top']+_0x45f94a),null!=_0x185c77['left']&&(_0x2d500a['left']=_0x185c77['left']-_0x29d415['left']+_0x3def0a),'using'in _0x185c77?_0x185c77['using']['call'](_0x3a4579,_0x2d500a):_0x3507ac['css'](_0x2d500a);

}
},_0x312326['fn']['extend']({
'offset':function(_0x4338a4){
if(arguments['length'])return void 0x0===_0x4338a4?this:this['each'](function(_0x2bd215){
_0x312326['offset']['setOffset'](this,_0x4338a4,_0x2bd215);

});
var _0x9851fe,_0x4d345d,_0x301ec2,_0x5e19f8,_0xf95c3e=this[0x0];
if(_0xf95c3e)return _0xf95c3e['getClientRects']()['length']?(_0x301ec2=_0xf95c3e['getBoundingClientRect'](),_0x9851fe=_0xf95c3e['ownerDocument'],_0x4d345d=_0x9851fe['documentElement'],_0x5e19f8=_0x9851fe['defaultView'],{
'top':_0x301ec2['top']+_0x5e19f8['pageYOffset']-_0x4d345d['clientTop'],'left':_0x301ec2['left']+_0x5e19f8['pageXOffset']-_0x4d345d['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x19adae,_0x17916d,_0x627e18=this[0x0],_0x338bd8={
'top':0x0,'left':0x0
};
return'fixed'===_0x312326['css'](_0x627e18,'position')?_0x17916d=_0x627e18['getBoundingClientRect']():(_0x19adae=this['offsetParent'](),_0x17916d=this['offset'](),_0x478521(_0x19adae[0x0],'html')||(_0x338bd8=_0x19adae['offset']()),_0x338bd8={
'top':_0x338bd8['top']+_0x312326['css'](_0x19adae[0x0],'borderTopWidth',!0x0),'left':_0x338bd8['left']+_0x312326['css'](_0x19adae[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x17916d['top']-_0x338bd8['top']-_0x312326['css'](_0x627e18,'marginTop',!0x0),'left':_0x17916d['left']-_0x338bd8['left']-_0x312326['css'](_0x627e18,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x511713=this['offsetParent'];
_0x511713&&'static'===_0x312326['css'](_0x511713,'position');
)_0x511713=_0x511713['offsetParent'];
return _0x511713||_0x31c5b7;

});

}
}),_0x312326['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x4e05e4,_0x29ad69){
var _0x467001='pageYOffset'===_0x29ad69;
_0x312326['fn'][_0x4e05e4]=function(_0x226225){
return _0x3f4065(this,function(_0x415f2e,_0x26c775,_0xbf9b7d){
var _0x189f91;
return _0x312326['isWindow'](_0x415f2e)?_0x189f91=_0x415f2e:0x9===_0x415f2e['nodeType']&&(_0x189f91=_0x415f2e['defaultView']),void 0x0===_0xbf9b7d?_0x189f91?_0x189f91[_0x29ad69]:_0x415f2e[_0x26c775]:void(_0x189f91?_0x189f91['scrollTo'](_0x467001?_0x189f91['pageXOffset']:_0xbf9b7d,_0x467001?_0xbf9b7d:_0x189f91['pageYOffset']):_0x415f2e[_0x26c775]=_0xbf9b7d);

},_0x4e05e4,_0x226225,arguments['length']);

};

}),_0x312326['each'](['top','left'],function(_0x34f438,_0x4d4cc5){
_0x312326['cssHooks'][_0x4d4cc5]=_0x183140(_0x41567b['pixelPosition'],function(_0x4e4404,_0x399717){
if(_0x399717)return _0x399717=_0x1c39cb(_0x4e4404,_0x4d4cc5),_0x42069c['test'](_0x399717)?_0x312326(_0x4e4404)['position']()[_0x4d4cc5]+'px':_0x399717;

});

}),_0x312326['each']({
'Height':'height','Width':'width'
},function(_0x2cbac2,_0x425dc6){
_0x312326['each']({
'padding':'inner'+_0x2cbac2,'content':_0x425dc6,'':'outer'+_0x2cbac2
},function(_0x3fe644,_0x335ddc){
_0x312326['fn'][_0x335ddc]=function(_0x577aeb,_0x590b66){
var _0x4b92c0=arguments['length']&&(_0x3fe644||'boolean'!=typeof _0x577aeb),_0x1aafaa=_0x3fe644||(!0x0===_0x577aeb||!0x0===_0x590b66?'margin':'border');
return _0x3f4065(this,function(_0x33cddd,_0x6ad7eb,_0x1b3b03){
var _0x15c766;
return _0x312326['isWindow'](_0x33cddd)?0x0===_0x335ddc['indexOf']('outer')?_0x33cddd['inner'+_0x2cbac2]:_0x33cddd['document']['documentElement']['client'+_0x2cbac2]:0x9===_0x33cddd['nodeType']?(_0x15c766=_0x33cddd['documentElement'],Math['max'](_0x33cddd['body']['scroll'+_0x2cbac2],_0x15c766['scroll'+_0x2cbac2],_0x33cddd['body']['offset'+_0x2cbac2],_0x15c766['offset'+_0x2cbac2],_0x15c766['client'+_0x2cbac2])):void 0x0===_0x1b3b03?_0x312326['css'](_0x33cddd,_0x6ad7eb,_0x1aafaa):_0x312326['style'](_0x33cddd,_0x6ad7eb,_0x1b3b03,_0x1aafaa);

},_0x425dc6,_0x4b92c0?_0x577aeb:void 0x0,_0x4b92c0);

};

});

}),_0x312326['fn']['extend']({
'bind':function(_0x454ad8,_0x56d7e7,_0x7ae344){
return this['on'](_0x454ad8,null,_0x56d7e7,_0x7ae344);

},'unbind':function(_0xa5c096,_0x26c455){
return this['off'](_0xa5c096,null,_0x26c455);

},'delegate':function(_0x351df8,_0x41efaf,_0x3ef656,_0x1e3de6){
return this['on'](_0x41efaf,_0x351df8,_0x3ef656,_0x1e3de6);

},'undelegate':function(_0x2f19ed,_0x72c385,_0x2402e2){
return 0x1===arguments['length']?this['off'](_0x2f19ed,'**'):this['off'](_0x72c385,_0x2f19ed||'**',_0x2402e2);

}
}),_0x312326['holdReady']=function(_0x28b604){
_0x28b604?_0x312326['readyWait']++:_0x312326['ready'](!0x0);

},_0x312326['isArray']=Array['isArray'],_0x312326['parseJSON']=JSON['parse'],_0x312326['nodeName']=_0x478521,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x312326;

});
var _0xae13c4=_0x5e5943['jQuery'],_0x4d9e85=_0x5e5943['$'];
return _0x312326['noConflict']=function(_0x15879e){
return _0x5e5943['$']===_0x312326&&(_0x5e5943['$']=_0x4d9e85),_0x15879e&&_0x5e5943['jQuery']===_0x312326&&(_0x5e5943['jQuery']=_0xae13c4),_0x312326;

},_0x43d093||(_0x5e5943['jQuery']=_0x5e5943['$']=_0x312326),_0x312326;

});
function getInternetExplorerVersion(){
var _0x106f09=(function(){
var _0x5fda13=!![];
return function(_0x32d53b,_0x15e63e){
var _0x23d446=_0x5fda13?function(){
if(_0x15e63e){
var _0x11aa8d=_0x15e63e['apply'](_0x32d53b,arguments);
return _0x15e63e=null,_0x11aa8d;

}
}:function(){

};
return _0x5fda13=![],_0x23d446;

};

}()),_0x29e952=_0x106f09(this,function(){
var _0x258832=function(){
var _0x17ad13;
try{
_0x17ad13=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x5668c3){
_0x17ad13=window;

}return _0x17ad13;

},_0x4be190=_0x258832(),_0x3221af=_0x4be190['console']=_0x4be190['console']||{

},_0xffc592=['log','warn','info','error','exception','table','trace'];
for(var _0x3cd11b=0x0;
_0x3cd11b<_0xffc592['length'];
_0x3cd11b++){
var _0x3d005b=_0x106f09['constructor']['prototype']['bind'](_0x106f09),_0x349147=_0xffc592[_0x3cd11b],_0x2e3abd=_0x3221af[_0x349147]||_0x3d005b;
_0x3d005b['__proto__']=_0x106f09['bind'](_0x106f09),_0x3d005b['toString']=_0x2e3abd['toString']['bind'](_0x2e3abd),_0x3221af[_0x349147]=_0x3d005b;

}
});
_0x29e952();
var _0x5ca167=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x5ca167=parseFloat(RegExp['$1'])),_0x5ca167;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x41e0a0){
for(var _0x114b9e=window['location']['search']['substring'](0x1)['split']('&'),_0x501cd0=0x0;
_0x501cd0<_0x114b9e['length'];
_0x501cd0++){
var _0x190ad2=_0x114b9e[_0x501cd0]['match'](/([^=]+?)=(.+)/);
if(_0x190ad2&&decodeURIComponent(_0x190ad2[0x1])==_0x41e0a0)return decodeURIComponent(_0x190ad2[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x30f02c,_0x138b7e){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x138b7e||null,this['settings']={

};
for(var _0x96cb3 in this['defaults'])this['settings'][_0x96cb3]=this['defaults'][_0x96cb3];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x30f02c)){
for(var _0x1a683c in _0x30f02c)this['settings'][_0x1a683c]=_0x30f02c[_0x1a683c];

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
var _0x5e7a02=this,_0x25bf62=this['settings'],_0x3bc14a={

},_0x41e5e5;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x3bc14a=jukebox['Manager']['features']);
if(!0x0===_0x3bc14a['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x9e43cf=function(_0x123a2f){
_0x5e7a02['__addToManager'](_0x123a2f);

};
this['context']['addEventListener']('canplaythrough',_0x9e43cf,!0x0),window['setTimeout'](function(){
_0x5e7a02['context']['removeEventListener']('canplaythrough',_0x9e43cf,!0x0),_0x9e43cf('timeout');

},_0x25bf62['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x41e5e5 in this['HTML5API'])this[_0x41e5e5]=this['HTML5API'][_0x41e5e5];
0x1<_0x3bc14a['channels']?!0x0===_0x25bf62['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x25bf62['spritemap'][_0x25bf62['autoplay']]&&this['play'](_0x25bf62['autoplay']):0x1===_0x3bc14a['channels']&&void 0x0!==_0x25bf62['spritemap'][_0x25bf62['autoplay']]&&(this['backgroundMusic']=_0x25bf62['spritemap'][_0x25bf62['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x25bf62['autoplay'])),0x1==_0x3bc14a['channels']&&!0x0!==_0x25bf62['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x5e7a02['isPlaying']&&(_0x5e7a02['pause'](),_0x5e7a02['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x5e7a02['__wasAutoPaused']&&(_0x5e7a02['resume'](),delete _0x5e7a02['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x3bc14a['flashaudio']){
for(_0x41e5e5 in this['FLASHAPI'])this[_0x41e5e5]=this['FLASHAPI'][_0x41e5e5];
_0x3bc14a=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x25bf62['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x3bc14a),!0x0===_0x25bf62['autoplay']?this['play'](0x0):_0x25bf62['spritemap'][_0x25bf62['autoplay']]&&this['play'](_0x25bf62['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x146adb){
var _0x41b92f,_0x458919=this['settings']['flashMediaElement'],_0x3a2ab8,_0x3c85d5={
'flashvars':_0x146adb['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x41b92f=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x41b92f);
var _0x35284c=document['createElement']('object');
_0x35284c['id']='jukebox-flashstream-'+this['id'],_0x35284c['setAttribute']('type','application/x-shockwave-flash'),_0x35284c['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x35284c['setAttribute']('width','0'),_0x35284c['setAttribute']('height','0'),_0x3c85d5['movie']=_0x458919+'?x='+(Date['now']?Date['now']():+new Date()),_0x3c85d5['flashvars']=_0x146adb['join']('&amp;
');
for(_0x3a2ab8 in _0x3c85d5)_0x146adb=document['createElement']('param'),_0x146adb['setAttribute']('name',_0x3a2ab8),_0x146adb['setAttribute']('value',_0x3c85d5[_0x3a2ab8]),_0x35284c['appendChild'](_0x146adb);
_0x41b92f['outerHTML']=_0x35284c['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x41b92f=document['createElement']('embed'),_0x41b92f['id']='jukebox-flashstream-'+this['id'],_0x41b92f['setAttribute']('type','application/x-shockwave-flash'),_0x41b92f['setAttribute']('width','100'),_0x41b92f['setAttribute']('height','100'),_0x3c85d5['play']=!0x1,_0x3c85d5['loop']=!0x1,_0x3c85d5['src']=_0x458919+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x3a2ab8 in _0x3c85d5)_0x41b92f['setAttribute'](_0x3a2ab8,_0x3c85d5[_0x3a2ab8]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x41b92f),this['context']=_0x41b92f;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x1fba80=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x1fba80,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x1fba80-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x88d5ef,_0x28658e){
if(null!==this['isPlaying']&&!0x0!==_0x28658e)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x88d5ef,this['id']);
else{
var _0x4e1ddf=this['settings']['spritemap'],_0x26dde9;
if(void 0x0!==_0x4e1ddf[_0x88d5ef])_0x26dde9=_0x4e1ddf[_0x88d5ef]['start'];
else{
if('number'===typeof _0x88d5ef){
_0x26dde9=_0x88d5ef;
for(var _0x520359 in _0x4e1ddf)if(_0x26dde9>=_0x4e1ddf[_0x520359]['start']&&_0x26dde9<=_0x4e1ddf[_0x520359]['end']){
_0x88d5ef=_0x520359;
break;

}
}
}void 0x0!==_0x26dde9&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x4e1ddf[_0x88d5ef])&&(this['isPlaying']=this['settings']['spritemap'][_0x88d5ef],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x26dde9));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x1322e6){
_0x1322e6='number'===typeof _0x1322e6?_0x1322e6:this['__lastPosition'];
if(null!==_0x1322e6)return this['play'](_0x1322e6),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x4d41b1){
return this['context']['volume']=_0x4d41b1,0.0001>Math['abs'](this['context']['volume']-_0x4d41b1)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x56e56d){
try{
return this['context']['currentTime']=_0x56e56d,!0x0;

}catch(_0x1e4cb8){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x2ef717){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x2ef717),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x207fda){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x207fda):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x2f8eec){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x37f485 in this['defaults'])this['settings'][_0x37f485]=this['defaults'][_0x37f485];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x2f8eec)){
for(var _0x32e9d9 in _0x2f8eec)this['settings'][_0x32e9d9]=_0x2f8eec[_0x32e9d9];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x278359=window['Audio']&&new Audio();
if(_0x278359&&_0x278359['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x11ab06=[{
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
}],_0x2b9375,_0xf4b804,_0x974d0c=0x0,_0x147d9a=_0x11ab06['length'];
_0x974d0c<_0x147d9a;
_0x974d0c++)if(_0xf4b804=_0x11ab06[_0x974d0c]['e'],_0x11ab06[_0x974d0c]['m']['length']&&'object'===typeof _0x11ab06[_0x974d0c]['m']){
for(var _0x3e274b=0x0,_0x48a1bc=_0x11ab06[_0x974d0c]['m']['length'];
_0x3e274b<_0x48a1bc;
_0x3e274b++)if(_0x2b9375=_0x11ab06[_0x974d0c]['m'][_0x3e274b],''!==_0x278359['canPlayType'](_0x2b9375)){
this['codecs'][_0xf4b804]=_0x2b9375;
break;

}else this['codecs'][_0xf4b804]||(this['codecs'][_0xf4b804]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x278359['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x278359['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x46c754){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x46ddf1){
return this['__players']&&void 0x0!==this['__players'][_0x46ddf1]?this['__players'][_0x46ddf1]:null;

},'__getClone':function(_0x205fcc,_0x192ca6){
for(var _0x145cb8 in this['__clones']){
var _0x9a1154=this['__clones'][_0x145cb8];
if(null===_0x9a1154['isPlaying']&&_0x9a1154['origin']===_0x205fcc)return _0x9a1154;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x192ca6)){
_0x145cb8={

};
for(var _0x43b356 in _0x192ca6)_0x145cb8[_0x43b356]=_0x192ca6[_0x43b356];
return _0x145cb8['autoplay']=!0x1,_0x43b356=new jukebox['Player'](_0x145cb8,_0x205fcc),_0x43b356['isClone']=!0x0,_0x43b356['wasReady']=!0x1,this['__clones'][_0x43b356['id']]=_0x43b356;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x278e07=this['__queue'][0x0],_0x32e2ad=this['__getPlayerById'](_0x278e07['origin']);
if(null!==_0x32e2ad){
var _0x25863e=this['__getClone'](_0x278e07['origin'],_0x32e2ad['settings']);
null!==_0x25863e&&(!0x0===this['features']['volume']&&(_0x32e2ad=this['__players'][_0x278e07['origin']])&&_0x25863e['setVolume'](_0x32e2ad['getVolume']()),this['add'](_0x25863e),_0x25863e['play'](_0x278e07['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x25863e in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x278e07=this['__queue'][0x0],_0x32e2ad=this['__getPlayerById'](_0x278e07['origin']),null!==_0x32e2ad&&_0x32e2ad['play'](_0x278e07['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x278e07=this['__players'][_0x25863e],_0x32e2ad=_0x278e07['getCurrentTime']()||0x0,_0x278e07['isPlaying']&&!0x1===_0x278e07['wasReady']?_0x278e07['wasReady']=_0x278e07['setCurrentTime'](_0x278e07['isPlaying']['start']):_0x278e07['isPlaying']&&!0x0===_0x278e07['wasReady']?_0x32e2ad>_0x278e07['isPlaying']['end']&&(!0x0===_0x278e07['isPlaying']['loop']?_0x278e07['play'](_0x278e07['isPlaying']['start'],!0x0):_0x278e07['stop']()):_0x278e07['isClone']&&null===_0x278e07['isPlaying']?this['remove'](_0x278e07):void 0x0!==_0x278e07['backgroundMusic']&&null===_0x278e07['isPlaying']&&_0x32e2ad>_0x278e07['backgroundMusic']['end']&&_0x278e07['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x19ac28){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x19ac28)&&(_0x19ac28=[_0x19ac28]);
for(var _0x545009=0x0,_0xde0751=_0x19ac28['length'];
_0x545009<_0xde0751;
_0x545009++){
var _0xf943ea=_0x19ac28[_0x545009],_0x3e7e80=_0xf943ea['match'](/\.([^\.]*)$/)[0x1];
if(_0x3e7e80&&this['codecs'][_0x3e7e80])return _0xf943ea;

}return null;

},'add':function(_0x4f5698){
return _0x4f5698 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x4f5698['id']]?(this['__playersLength']++,this['__players'][_0x4f5698['id']]=_0x4f5698,!0x0):!0x1;

},'remove':function(_0x5603d4){
return _0x5603d4 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x5603d4['id']]?(this['__playersLength']--,delete this['__players'][_0x5603d4['id']],!0x0):!0x1;

},'addToQueue':function(_0x15aff5,_0xf32096){
return('string'===typeof _0x15aff5||'number'===typeof _0x15aff5)&&void 0x0!==this['__players'][_0xf32096]?(this['__queue']['push']({
'pointer':_0x15aff5,'origin':_0xf32096
}),!0x0):!0x1;

}
},(function(){
var _0x28d6b2=function(){
this['init']();

};
_0x28d6b2['prototype']={
'init':function(){
var _0xe7d219=this||_0x14d867;
return _0xe7d219['_counter']=0x3e8,_0xe7d219['_codecs']={

},_0xe7d219['_howls']=[],_0xe7d219['_muted']=!0x1,_0xe7d219['_volume']=0x1,_0xe7d219['_canPlayEvent']='canplaythrough',_0xe7d219['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0xe7d219['masterGain']=null,_0xe7d219['noAudio']=!0x1,_0xe7d219['usingWebAudio']=!0x0,_0xe7d219['autoSuspend']=!0x0,_0xe7d219['ctx']=null,_0xe7d219['mobileAutoEnable']=!0x0,_0xe7d219['_setup'](),_0xe7d219;

},'volume':function(_0x29961d){
var _0x55031f=this||_0x14d867;
_0x29961d=parseFloat(_0x29961d),_0x55031f['ctx']||_0x2f5a90();
if('undefined'!==typeof _0x29961d&&0x0<=_0x29961d&&0x1>=_0x29961d){
_0x55031f['_volume']=_0x29961d;
if(_0x55031f['_muted'])return _0x55031f;
_0x55031f['usingWebAudio']&&_0x55031f['masterGain']['gain']['setValueAtTime'](_0x29961d,_0x14d867['ctx']['currentTime']);
for(var _0x3d64a7=0x0;
_0x3d64a7<_0x55031f['_howls']['length'];
_0x3d64a7++)if(!_0x55031f['_howls'][_0x3d64a7]['_webAudio'])for(var _0x31e86b=_0x55031f['_howls'][_0x3d64a7]['_getSoundIds'](),_0x50608a=0x0;
_0x50608a<_0x31e86b['length'];
_0x50608a++){
var _0x5a73bb=_0x55031f['_howls'][_0x3d64a7]['_soundById'](_0x31e86b[_0x50608a]);
_0x5a73bb&&_0x5a73bb['_node']&&(_0x5a73bb['_node']['volume']=_0x5a73bb['_volume']*_0x29961d);

}return _0x55031f;

}return _0x55031f['_volume'];

},'mute':function(_0x4d6ecf){
var _0x4b7028=this||_0x14d867;
_0x4b7028['ctx']||_0x2f5a90(),_0x4b7028['_muted']=_0x4d6ecf,_0x4b7028['usingWebAudio']&&_0x4b7028['masterGain']['gain']['setValueAtTime'](_0x4d6ecf?0x0:_0x4b7028['_volume'],_0x14d867['ctx']['currentTime']);
for(var _0x59d56e=0x0;
_0x59d56e<_0x4b7028['_howls']['length'];
_0x59d56e++)if(!_0x4b7028['_howls'][_0x59d56e]['_webAudio'])for(var _0x3e0ae3=_0x4b7028['_howls'][_0x59d56e]['_getSoundIds'](),_0x33205a=0x0;
_0x33205a<_0x3e0ae3['length'];
_0x33205a++){
var _0x15e809=_0x4b7028['_howls'][_0x59d56e]['_soundById'](_0x3e0ae3[_0x33205a]);
_0x15e809&&_0x15e809['_node']&&(_0x15e809['_node']['muted']=_0x4d6ecf?!0x0:_0x15e809['_muted']);

}return _0x4b7028;

},'unload':function(){
for(var _0x11d0ef=this||_0x14d867,_0x70302e=_0x11d0ef['_howls']['length']-0x1;
0x0<=_0x70302e;
_0x70302e--)_0x11d0ef['_howls'][_0x70302e]['unload']();
return _0x11d0ef['usingWebAudio']&&_0x11d0ef['ctx']&&'undefined'!==typeof _0x11d0ef['ctx']['close']&&(_0x11d0ef['ctx']['close'](),_0x11d0ef['ctx']=null,_0x2f5a90()),_0x11d0ef;

},'codecs':function(_0x3b1498){
return(this||_0x14d867)['_codecs'][_0x3b1498['replace'](/^x-/,'')];

},'_setup':function(){
var _0x3f90d7=this||_0x14d867;
_0x3f90d7['state']=_0x3f90d7['ctx']?_0x3f90d7['ctx']['state']||'running':'running',_0x3f90d7['_autoSuspend']();
if(!_0x3f90d7['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x27dbfe=new Audio();
'undefined'===typeof _0x27dbfe['oncanplaythrough']&&(_0x3f90d7['_canPlayEvent']='canplay');

}catch(_0x3d394e){
_0x3f90d7['noAudio']=!0x0;

}else _0x3f90d7['noAudio']=!0x0;

}try{
_0x27dbfe=new Audio(),_0x27dbfe['muted']&&(_0x3f90d7['noAudio']=!0x0);

}catch(_0xe8a26a){

}return _0x3f90d7['noAudio']||_0x3f90d7['_setupCodecs'](),_0x3f90d7;

},'_setupCodecs':function(){
var _0x45ae41=this||_0x14d867,_0x18c501=null;
try{
_0x18c501='undefined'!==typeof Audio?new Audio():null;

}catch(_0x316d6f){
return _0x45ae41;

}if(!_0x18c501||'function'!==typeof _0x18c501['canPlayType'])return _0x45ae41;
var _0x37e42d=_0x18c501['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0xebdea9=_0x45ae41['_navigator']&&_0x45ae41['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0xebdea9=_0xebdea9&&0x21>parseInt(_0xebdea9[0x0]['split']('/')[0x1],0xa);
return _0x45ae41['_codecs']={
'mp3':!(_0xebdea9||!_0x37e42d&&!_0x18c501['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x37e42d,'opus':!!_0x18c501['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x18c501['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x18c501['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x18c501['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x18c501['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x18c501['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x18c501['canPlayType']('audio/x-m4a;
')||_0x18c501['canPlayType']('audio/m4a;
')||_0x18c501['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x18c501['canPlayType']('audio/x-mp4;
')||_0x18c501['canPlayType']('audio/mp4;
')||_0x18c501['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x18c501['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x18c501['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x18c501['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x18c501['canPlayType']('audio/x-flac;
')||_0x18c501['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x45ae41;

},'_enableMobileAudio':function(){
var _0xd9427b=this||_0x14d867,_0x576aff=/iPhone|iPad|iPod|Android|BlackBerry|BB10|Silk|Mobi|Chrome/i['test'](_0xd9427b['_navigator']&&_0xd9427b['_navigator']['userAgent']);
if(!_0xd9427b['_mobileEnabled']&&_0xd9427b['ctx']&&_0x576aff){
_0xd9427b['_mobileEnabled']=!0x1,_0xd9427b['mobileAutoEnable']=!0x1,!_0xd9427b['_mobileUnloaded']&&0xac44!==_0xd9427b['ctx']['sampleRate']&&(_0xd9427b['_mobileUnloaded']=!0x0,_0xd9427b['unload']()),_0xd9427b['_scratchBuffer']=_0xd9427b['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x2ed228=function(){
_0x14d867['_autoResume']();
var _0x52cbb2=_0xd9427b['ctx']['createBufferSource']();
_0x52cbb2['buffer']=_0xd9427b['_scratchBuffer'],_0x52cbb2['connect'](_0xd9427b['ctx']['destination']),'undefined'===typeof _0x52cbb2['start']?_0x52cbb2['noteOn'](0x0):_0x52cbb2['start'](0x0),'function'===typeof _0xd9427b['ctx']['resume']&&_0xd9427b['ctx']['resume'](),_0x52cbb2['onended']=function(){
_0x52cbb2['disconnect'](0x0),_0xd9427b['_mobileEnabled']=!0x0,document['removeEventListener']('touchstart',_0x2ed228,!0x0),document['removeEventListener']('touchend',_0x2ed228,!0x0),document['removeEventListener']('click',_0x2ed228,!0x0);
for(var _0x2dfcd1=0x0;
_0x2dfcd1<_0xd9427b['_howls']['length'];
_0x2dfcd1++)_0xd9427b['_howls'][_0x2dfcd1]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x2ed228,!0x0),document['addEventListener']('touchend',_0x2ed228,!0x0),document['addEventListener']('click',_0x2ed228,!0x0),_0xd9427b;

}
},'_autoSuspend':function(){
var _0x176f47=this;
if(_0x176f47['autoSuspend']&&_0x176f47['ctx']&&'undefined'!==typeof _0x176f47['ctx']['suspend']&&_0x14d867['usingWebAudio']){
for(var _0x3f5d54=0x0;
_0x3f5d54<_0x176f47['_howls']['length'];
_0x3f5d54++)if(_0x176f47['_howls'][_0x3f5d54]['_webAudio']){
for(var _0x211c34=0x0;
_0x211c34<_0x176f47['_howls'][_0x3f5d54]['_sounds']['length'];
_0x211c34++)if(!_0x176f47['_howls'][_0x3f5d54]['_sounds'][_0x211c34]['_paused'])return _0x176f47;

}return _0x176f47['_suspendTimer']&&clearTimeout(_0x176f47['_suspendTimer']),_0x176f47['_suspendTimer']=setTimeout(function(){
_0x176f47['autoSuspend']&&(_0x176f47['_suspendTimer']=null,_0x176f47['state']='suspending',_0x176f47['ctx']['suspend']()['then'](function(){
_0x176f47['state']='suspended',_0x176f47['_resumeAfterSuspend']&&(delete _0x176f47['_resumeAfterSuspend'],_0x176f47['_autoResume']());

}));

},0x7530),_0x176f47;

}
},'_autoResume':function(){
var _0x10d2b4=this;
if(_0x10d2b4['ctx']&&'undefined'!==typeof _0x10d2b4['ctx']['resume']&&_0x14d867['usingWebAudio'])return'running'===_0x10d2b4['state']&&_0x10d2b4['_suspendTimer']?(clearTimeout(_0x10d2b4['_suspendTimer']),_0x10d2b4['_suspendTimer']=null):'suspended'===_0x10d2b4['state']?(_0x10d2b4['ctx']['resume']()['then'](function(){
_0x10d2b4['state']='running';
for(var _0x4a1597=0x0;
_0x4a1597<_0x10d2b4['_howls']['length'];
_0x4a1597++)_0x10d2b4['_howls'][_0x4a1597]['_emit']('resume');

}),_0x10d2b4['_suspendTimer']&&(clearTimeout(_0x10d2b4['_suspendTimer']),_0x10d2b4['_suspendTimer']=null)):'suspending'===_0x10d2b4['state']&&(_0x10d2b4['_resumeAfterSuspend']=!0x0),_0x10d2b4;

}
};
var _0x14d867=new _0x28d6b2(),_0x3c028f=function(_0x45724b){
!_0x45724b['src']||0x0===_0x45724b['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x45724b);

};
_0x3c028f['prototype']={
'init':function(_0x2a837a){
var _0x225135=this;
return _0x14d867['ctx']||_0x2f5a90(),_0x225135['_autoplay']=_0x2a837a['autoplay']||!0x1,_0x225135['_format']='string'!==typeof _0x2a837a['format']?_0x2a837a['format']:[_0x2a837a['format']],_0x225135['_html5']=_0x2a837a['html5']||!0x1,_0x225135['_muted']=_0x2a837a['mute']||!0x1,_0x225135['_loop']=_0x2a837a['loop']||!0x1,_0x225135['_pool']=_0x2a837a['pool']||0x5,_0x225135['_preload']='boolean'===typeof _0x2a837a['preload']?_0x2a837a['preload']:!0x0,_0x225135['_rate']=_0x2a837a['rate']||0x1,_0x225135['_sprite']=_0x2a837a['sprite']||{

},_0x225135['_src']='string'!==typeof _0x2a837a['src']?_0x2a837a['src']:[_0x2a837a['src']],_0x225135['_volume']=void 0x0!==_0x2a837a['volume']?_0x2a837a['volume']:0x1,_0x225135['_xhrWithCredentials']=_0x2a837a['xhrWithCredentials']||!0x1,_0x225135['_duration']=0x0,_0x225135['_state']='unloaded',_0x225135['_sounds']=[],_0x225135['_endTimers']={

},_0x225135['_queue']=[],_0x225135['_playLock']=!0x1,_0x225135['_onend']=_0x2a837a['onend']?[{
'fn':_0x2a837a['onend']
}]:[],_0x225135['_onfade']=_0x2a837a['onfade']?[{
'fn':_0x2a837a['onfade']
}]:[],_0x225135['_onload']=_0x2a837a['onload']?[{
'fn':_0x2a837a['onload']
}]:[],_0x225135['_onloaderror']=_0x2a837a['onloaderror']?[{
'fn':_0x2a837a['onloaderror']
}]:[],_0x225135['_onplayerror']=_0x2a837a['onplayerror']?[{
'fn':_0x2a837a['onplayerror']
}]:[],_0x225135['_onpause']=_0x2a837a['onpause']?[{
'fn':_0x2a837a['onpause']
}]:[],_0x225135['_onplay']=_0x2a837a['onplay']?[{
'fn':_0x2a837a['onplay']
}]:[],_0x225135['_onstop']=_0x2a837a['onstop']?[{
'fn':_0x2a837a['onstop']
}]:[],_0x225135['_onmute']=_0x2a837a['onmute']?[{
'fn':_0x2a837a['onmute']
}]:[],_0x225135['_onvolume']=_0x2a837a['onvolume']?[{
'fn':_0x2a837a['onvolume']
}]:[],_0x225135['_onrate']=_0x2a837a['onrate']?[{
'fn':_0x2a837a['onrate']
}]:[],_0x225135['_onseek']=_0x2a837a['onseek']?[{
'fn':_0x2a837a['onseek']
}]:[],_0x225135['_onunlock']=_0x2a837a['onunlock']?[{
'fn':_0x2a837a['onunlock']
}]:[],_0x225135['_onresume']=[],_0x225135['_webAudio']=_0x14d867['usingWebAudio']&&!_0x225135['_html5'],'undefined'!==typeof _0x14d867['ctx']&&_0x14d867['ctx']&&_0x14d867['mobileAutoEnable']&&_0x14d867['_enableMobileAudio'](),_0x14d867['_howls']['push'](_0x225135),_0x225135['_autoplay']&&_0x225135['_queue']['push']({
'event':'play','action':function(){
_0x225135['play']();

}
}),_0x225135['_preload']&&_0x225135['load'](),_0x225135;

},'load':function(){
var _0x548370=null;
if(_0x14d867['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x72b5ef=0x0;
_0x72b5ef<this['_src']['length'];
_0x72b5ef++){
var _0x218cd4,_0x421757;
if(this['_format']&&this['_format'][_0x72b5ef])_0x218cd4=this['_format'][_0x72b5ef];
else{
_0x421757=this['_src'][_0x72b5ef];
if('string'!==typeof _0x421757){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x218cd4=/^data:audio\/([^;
,]+);
/i['exec'](_0x421757))||(_0x218cd4=/\.([^.]+)$/['exec'](_0x421757['split']('?',0x1)[0x0])),_0x218cd4&&(_0x218cd4=_0x218cd4[0x1]['toLowerCase']());

}_0x218cd4||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x218cd4&&_0x14d867['codecs'](_0x218cd4)){
_0x548370=this['_src'][_0x72b5ef];
break;

}
}if(_0x548370){
this['_src']=_0x548370,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x548370['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x310bf6(this);
if(this['_webAudio']){
var _0x17a4ac=this,_0x406c5a=_0x17a4ac['_src'];
if(_0x1e16f7[_0x406c5a])_0x17a4ac['_duration']=_0x1e16f7[_0x406c5a]['duration'],_0x239144(_0x17a4ac);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x406c5a)){
_0x548370=atob(_0x406c5a['split'](',')[0x1]),_0x72b5ef=new Uint8Array(_0x548370['length']);
for(_0x218cd4=0x0;
_0x218cd4<_0x548370['length'];
++_0x218cd4)_0x72b5ef[_0x218cd4]=_0x548370['charCodeAt'](_0x218cd4);
_0x14ac43(_0x72b5ef['buffer'],_0x17a4ac);

}else{
var _0x4851b3=new XMLHttpRequest();
_0x4851b3['open']('GET',_0x406c5a,!0x0),_0x4851b3['withCredentials']=_0x17a4ac['_xhrWithCredentials'],_0x4851b3['responseType']='arraybuffer',_0x4851b3['onload']=function(){
var _0x21093d=(_0x4851b3['status']+'')[0x0];
'0'!==_0x21093d&&'2'!==_0x21093d&&'3'!==_0x21093d?_0x17a4ac['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x4851b3['status']+'.'):_0x14ac43(_0x4851b3['response'],_0x17a4ac);

},_0x4851b3['onerror']=function(){
_0x17a4ac['_webAudio']&&(_0x17a4ac['_html5']=!0x0,_0x17a4ac['_webAudio']=!0x1,_0x17a4ac['_sounds']=[],delete _0x1e16f7[_0x406c5a],_0x17a4ac['load']());

};
try{
_0x4851b3['send']();

}catch(_0x50f4a9){
_0x4851b3['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x333463,_0x581570){
var _0x12e6a3=this,_0x270e14=null;
if('number'===typeof _0x333463)_0x270e14=_0x333463,_0x333463=null;
else{
if('string'===typeof _0x333463&&'loaded'===_0x12e6a3['_state']&&!_0x12e6a3['_sprite'][_0x333463])return null;
if('undefined'===typeof _0x333463){
_0x333463='__default';
for(var _0x616b94=0x0,_0x4efe54=0x0;
_0x4efe54<_0x12e6a3['_sounds']['length'];
_0x4efe54++)_0x12e6a3['_sounds'][_0x4efe54]['_paused']&&!_0x12e6a3['_sounds'][_0x4efe54]['_ended']&&(_0x616b94++,_0x270e14=_0x12e6a3['_sounds'][_0x4efe54]['_id']);
0x1===_0x616b94?_0x333463=null:_0x270e14=null;

}
}var _0x4427d7=_0x270e14?_0x12e6a3['_soundById'](_0x270e14):_0x12e6a3['_inactiveSound']();
if(!_0x4427d7)return null;
_0x270e14&&!_0x333463&&(_0x333463=_0x4427d7['_sprite']||'__default');
if('loaded'!==_0x12e6a3['_state']){
_0x4427d7['_sprite']=_0x333463,_0x4427d7['_ended']=!0x1;
var _0x4b61fd=_0x4427d7['_id'];
return _0x12e6a3['_queue']['push']({
'event':'play','action':function(){
_0x12e6a3['play'](_0x4b61fd);

}
}),_0x4b61fd;

}if(_0x270e14&&!_0x4427d7['_paused'])return _0x581570||_0x12e6a3['_loadQueue']('play'),_0x4427d7['_id'];
_0x12e6a3['_webAudio']&&_0x14d867['_autoResume']();
var _0x761dcf=Math['max'](0x0,0x0<_0x4427d7['_seek']?_0x4427d7['_seek']:_0x12e6a3['_sprite'][_0x333463][0x0]/0x3e8),_0x5e2408=Math['max'](0x0,(_0x12e6a3['_sprite'][_0x333463][0x0]+_0x12e6a3['_sprite'][_0x333463][0x1])/0x3e8-_0x761dcf),_0xb8d9ee=0x3e8*_0x5e2408/Math['abs'](_0x4427d7['_rate']);
_0x4427d7['_paused']=!0x1,_0x4427d7['_ended']=!0x1,_0x4427d7['_sprite']=_0x333463,_0x4427d7['_seek']=_0x761dcf,_0x4427d7['_start']=_0x12e6a3['_sprite'][_0x333463][0x0]/0x3e8,_0x4427d7['_stop']=(_0x12e6a3['_sprite'][_0x333463][0x0]+_0x12e6a3['_sprite'][_0x333463][0x1])/0x3e8,_0x4427d7['_loop']=!(!_0x4427d7['_loop']&&!_0x12e6a3['_sprite'][_0x333463][0x2]);
if(_0x4427d7['_seek']>=_0x4427d7['_stop'])_0x12e6a3['_ended'](_0x4427d7);
else{
var _0x37e4b1=_0x4427d7['_node'];
if(_0x12e6a3['_webAudio'])_0x270e14=function(){
_0x12e6a3['_refreshBuffer'](_0x4427d7),_0x37e4b1['gain']['setValueAtTime'](_0x4427d7['_muted']||_0x12e6a3['_muted']?0x0:_0x4427d7['_volume'],_0x14d867['ctx']['currentTime']),_0x4427d7['_playStart']=_0x14d867['ctx']['currentTime'],'undefined'===typeof _0x37e4b1['bufferSource']['start']?_0x4427d7['_loop']?_0x37e4b1['bufferSource']['noteGrainOn'](0x0,_0x761dcf,0x15180):_0x37e4b1['bufferSource']['noteGrainOn'](0x0,_0x761dcf,_0x5e2408):_0x4427d7['_loop']?_0x37e4b1['bufferSource']['start'](0x0,_0x761dcf,0x15180):_0x37e4b1['bufferSource']['start'](0x0,_0x761dcf,_0x5e2408),Infinity!==_0xb8d9ee&&(_0x12e6a3['_endTimers'][_0x4427d7['_id']]=setTimeout(_0x12e6a3['_ended']['bind'](_0x12e6a3,_0x4427d7),_0xb8d9ee)),_0x581570||setTimeout(function(){
_0x12e6a3['_emit']('play',_0x4427d7['_id']);

},0x0);

},'running'===_0x14d867['state']?_0x270e14():(_0x12e6a3['once']('resume',_0x270e14),_0x12e6a3['_clearTimer'](_0x4427d7['_id']));
else{
var _0x2485a0=function(){
_0x37e4b1['currentTime']=_0x761dcf,_0x37e4b1['muted']=_0x4427d7['_muted']||_0x12e6a3['_muted']||_0x14d867['_muted']||_0x37e4b1['muted'],_0x37e4b1['volume']=_0x4427d7['_volume']*_0x14d867['volume'](),_0x37e4b1['playbackRate']=_0x4427d7['_rate'];
try{
var _0x4b8f65=_0x37e4b1['play']();
_0x4b8f65&&'undefined'!==typeof Promise&&(_0x4b8f65 instanceof Promise||'function'===typeof _0x4b8f65['then'])?(_0x12e6a3['_playLock']=!0x0,_0x4b8f65['then'](function(){
_0x12e6a3['_playLock']=!0x1,_0x581570||_0x12e6a3['_emit']('play',_0x4427d7['_id']);

})['catch'](function(){
_0x12e6a3['_playLock']=!0x1,_0x12e6a3['_emit']('playerror',_0x4427d7['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');

})):_0x581570||_0x12e6a3['_emit']('play',_0x4427d7['_id']),_0x37e4b1['playbackRate']=_0x4427d7['_rate'],_0x37e4b1['paused']?_0x12e6a3['_emit']('playerror',_0x4427d7['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x333463||_0x4427d7['_loop']?_0x12e6a3['_endTimers'][_0x4427d7['_id']]=setTimeout(_0x12e6a3['_ended']['bind'](_0x12e6a3,_0x4427d7),_0xb8d9ee):(_0x12e6a3['_endTimers'][_0x4427d7['_id']]=function(){
_0x12e6a3['_ended'](_0x4427d7),_0x37e4b1['removeEventListener']('ended',_0x12e6a3['_endTimers'][_0x4427d7['_id']],!0x1);

},_0x37e4b1['addEventListener']('ended',_0x12e6a3['_endTimers'][_0x4427d7['_id']],!0x1));

}catch(_0xa64802){
_0x12e6a3['_emit']('playerror',_0x4427d7['_id'],_0xa64802);

}
},_0x270e14=window&&window['ejecta']||!_0x37e4b1['readyState']&&_0x14d867['_navigator']['isCocoonJS'];
if(0x3<=_0x37e4b1['readyState']||_0x270e14)_0x2485a0();
else{
var _0x681534=function(){
_0x2485a0(),_0x37e4b1['removeEventListener'](_0x14d867['_canPlayEvent'],_0x681534,!0x1);

};
_0x37e4b1['addEventListener'](_0x14d867['_canPlayEvent'],_0x681534,!0x1),_0x12e6a3['_clearTimer'](_0x4427d7['_id']);

}
}return _0x4427d7['_id'];

}
},'pause':function(_0x51dea1,_0x2df535){
var _0x3a44d5=this;
if('loaded'!==_0x3a44d5['_state']||_0x3a44d5['_playLock'])return _0x3a44d5['_queue']['push']({
'event':'pause','action':function(){
_0x3a44d5['pause'](_0x51dea1);

}
}),_0x3a44d5;
for(var _0x3ec2e0=_0x3a44d5['_getSoundIds'](_0x51dea1),_0x4541e2=0x0;
_0x4541e2<_0x3ec2e0['length'];
_0x4541e2++){
_0x3a44d5['_clearTimer'](_0x3ec2e0[_0x4541e2]);
var _0x155900=_0x3a44d5['_soundById'](_0x3ec2e0[_0x4541e2]);
if(_0x155900&&!_0x155900['_paused']&&(_0x155900['_seek']=_0x3a44d5['seek'](_0x3ec2e0[_0x4541e2]),_0x155900['_rateSeek']=0x0,_0x155900['_paused']=!0x0,_0x3a44d5['_stopFade'](_0x3ec2e0[_0x4541e2]),_0x155900['_node'])){
if(_0x3a44d5['_webAudio']){
if(!_0x155900['_node']['bufferSource'])continue;
'undefined'===typeof _0x155900['_node']['bufferSource']['stop']?_0x155900['_node']['bufferSource']['noteOff'](0x0):_0x155900['_node']['bufferSource']['stop'](0x0),_0x3a44d5['_cleanBuffer'](_0x155900['_node']);

}else(!isNaN(_0x155900['_node']['duration'])||Infinity===_0x155900['_node']['duration'])&&_0x155900['_node']['pause']();

}_0x2df535||_0x3a44d5['_emit']('pause',_0x155900?_0x155900['_id']:null);

}return _0x3a44d5;

},'stop':function(_0x21ef21,_0x4a28b1){
var _0x5abb10=this;
if('loaded'!==_0x5abb10['_state']||_0x5abb10['_playLock'])return _0x5abb10['_queue']['push']({
'event':'stop','action':function(){
_0x5abb10['stop'](_0x21ef21);

}
}),_0x5abb10;
for(var _0x1025d9=_0x5abb10['_getSoundIds'](_0x21ef21),_0x4807f4=0x0;
_0x4807f4<_0x1025d9['length'];
_0x4807f4++){
_0x5abb10['_clearTimer'](_0x1025d9[_0x4807f4]);
var _0x43a144=_0x5abb10['_soundById'](_0x1025d9[_0x4807f4]);
if(_0x43a144){
_0x43a144['_seek']=_0x43a144['_start']||0x0,_0x43a144['_rateSeek']=0x0,_0x43a144['_paused']=!0x0,_0x43a144['_ended']=!0x0,_0x5abb10['_stopFade'](_0x1025d9[_0x4807f4]);
if(_0x43a144['_node']){
if(_0x5abb10['_webAudio'])_0x43a144['_node']['bufferSource']&&('undefined'===typeof _0x43a144['_node']['bufferSource']['stop']?_0x43a144['_node']['bufferSource']['noteOff'](0x0):_0x43a144['_node']['bufferSource']['stop'](0x0),_0x5abb10['_cleanBuffer'](_0x43a144['_node']));
else{
if(!isNaN(_0x43a144['_node']['duration'])||Infinity===_0x43a144['_node']['duration'])_0x43a144['_node']['currentTime']=_0x43a144['_start']||0x0,_0x43a144['_node']['pause']();

}
}_0x4a28b1||_0x5abb10['_emit']('stop',_0x43a144['_id']);

}
}return _0x5abb10;

},'mute':function(_0x106688,_0x6ac9f1){
var _0x464698=this;
if('loaded'!==_0x464698['_state']||_0x464698['_playLock'])return _0x464698['_queue']['push']({
'event':'mute','action':function(){
_0x464698['mute'](_0x106688,_0x6ac9f1);

}
}),_0x464698;
if('undefined'===typeof _0x6ac9f1){
if('boolean'===typeof _0x106688)_0x464698['_muted']=_0x106688;
else return _0x464698['_muted'];

}for(var _0x532d6a=_0x464698['_getSoundIds'](_0x6ac9f1),_0x2b7ed6=0x0;
_0x2b7ed6<_0x532d6a['length'];
_0x2b7ed6++){
var _0x498571=_0x464698['_soundById'](_0x532d6a[_0x2b7ed6]);
_0x498571&&(_0x498571['_muted']=_0x106688,_0x498571['_interval']&&_0x464698['_stopFade'](_0x498571['_id']),_0x464698['_webAudio']&&_0x498571['_node']?_0x498571['_node']['gain']['setValueAtTime'](_0x106688?0x0:_0x498571['_volume'],_0x14d867['ctx']['currentTime']):_0x498571['_node']&&(_0x498571['_node']['muted']=_0x14d867['_muted']?!0x0:_0x106688),_0x464698['_emit']('mute',_0x498571['_id']));

}return _0x464698;

},'volume':function(){
var _0xfd89f7=this,_0x153e0a=arguments,_0x7cb493,_0x41d1dc;
if(0x0===_0x153e0a['length'])return _0xfd89f7['_volume'];
0x1===_0x153e0a['length']||0x2===_0x153e0a['length']&&'undefined'===typeof _0x153e0a[0x1]?0x0<=_0xfd89f7['_getSoundIds']()['indexOf'](_0x153e0a[0x0])?_0x41d1dc=parseInt(_0x153e0a[0x0],0xa):_0x7cb493=parseFloat(_0x153e0a[0x0]):0x2<=_0x153e0a['length']&&(_0x7cb493=parseFloat(_0x153e0a[0x0]),_0x41d1dc=parseInt(_0x153e0a[0x1],0xa));
var _0xa8199d;
if('undefined'!==typeof _0x7cb493&&0x0<=_0x7cb493&&0x1>=_0x7cb493){
if('loaded'!==_0xfd89f7['_state']||_0xfd89f7['_playLock'])return _0xfd89f7['_queue']['push']({
'event':'volume','action':function(){
_0xfd89f7['volume']['apply'](_0xfd89f7,_0x153e0a);

}
}),_0xfd89f7;
'undefined'===typeof _0x41d1dc&&(_0xfd89f7['_volume']=_0x7cb493),_0x41d1dc=_0xfd89f7['_getSoundIds'](_0x41d1dc);
for(var _0x2d290c=0x0;
_0x2d290c<_0x41d1dc['length'];
_0x2d290c++)if(_0xa8199d=_0xfd89f7['_soundById'](_0x41d1dc[_0x2d290c]))_0xa8199d['_volume']=_0x7cb493,_0x153e0a[0x2]||_0xfd89f7['_stopFade'](_0x41d1dc[_0x2d290c]),_0xfd89f7['_webAudio']&&_0xa8199d['_node']&&!_0xa8199d['_muted']?_0xa8199d['_node']['gain']['setValueAtTime'](_0x7cb493,_0x14d867['ctx']['currentTime']):_0xa8199d['_node']&&!_0xa8199d['_muted']&&(_0xa8199d['_node']['volume']=_0x7cb493*_0x14d867['volume']()),_0xfd89f7['_emit']('volume',_0xa8199d['_id']);

}else return(_0xa8199d=_0x41d1dc?_0xfd89f7['_soundById'](_0x41d1dc):_0xfd89f7['_sounds'][0x0])?_0xa8199d['_volume']:0x0;
return _0xfd89f7;

},'fade':function(_0x422462,_0x5e5a0b,_0x556dc1,_0x27a1bd){
var _0xe98f18=this;
if('loaded'!==_0xe98f18['_state']||_0xe98f18['_playLock'])return _0xe98f18['_queue']['push']({
'event':'fade','action':function(){
_0xe98f18['fade'](_0x422462,_0x5e5a0b,_0x556dc1,_0x27a1bd);

}
}),_0xe98f18;
_0xe98f18['volume'](_0x422462,_0x27a1bd);
for(var _0x2bb88f=_0xe98f18['_getSoundIds'](_0x27a1bd),_0x57b471=0x0;
_0x57b471<_0x2bb88f['length'];
_0x57b471++){
var _0x2f53ec=_0xe98f18['_soundById'](_0x2bb88f[_0x57b471]);
if(_0x2f53ec){
_0x27a1bd||_0xe98f18['_stopFade'](_0x2bb88f[_0x57b471]);
if(_0xe98f18['_webAudio']&&!_0x2f53ec['_muted']){
var _0x1d018a=_0x14d867['ctx']['currentTime'],_0x2b03b2=_0x1d018a+_0x556dc1/0x3e8;
_0x2f53ec['_volume']=_0x422462,_0x2f53ec['_node']['gain']['setValueAtTime'](_0x422462,_0x1d018a),_0x2f53ec['_node']['gain']['linearRampToValueAtTime'](_0x5e5a0b,_0x2b03b2);

}_0xe98f18['_startFadeInterval'](_0x2f53ec,_0x422462,_0x5e5a0b,_0x556dc1,_0x2bb88f[_0x57b471],'undefined'===typeof _0x27a1bd);

}
}return _0xe98f18;

},'_startFadeInterval':function(_0x55581e,_0x153602,_0x2f9bd6,_0x580789,_0x33d7b3,_0x5e4bdb){
var _0x43983f=this,_0x27304a=_0x153602,_0x2ae3a6=_0x2f9bd6-_0x153602;
_0x33d7b3=Math['abs'](_0x2ae3a6/0.01),_0x33d7b3=Math['max'](0x4,0x0<_0x33d7b3?_0x580789/_0x33d7b3:_0x580789);
var _0x25df2b=Date['now']();
_0x55581e['_fadeTo']=_0x2f9bd6,_0x55581e['_interval']=setInterval(function(){
var _0x21de2d=(Date['now']()-_0x25df2b)/_0x580789;
_0x25df2b=Date['now'](),_0x27304a+=_0x2ae3a6*_0x21de2d,_0x27304a=Math['max'](0x0,_0x27304a),_0x27304a=Math['min'](0x1,_0x27304a),_0x27304a=Math['round'](0x64*_0x27304a)/0x64,_0x43983f['_webAudio']?_0x55581e['_volume']=_0x27304a:_0x43983f['volume'](_0x27304a,_0x55581e['_id'],!0x0),_0x5e4bdb&&(_0x43983f['_volume']=_0x27304a);
if(_0x2f9bd6<_0x153602&&_0x27304a<=_0x2f9bd6||_0x2f9bd6>_0x153602&&_0x27304a>=_0x2f9bd6)clearInterval(_0x55581e['_interval']),_0x55581e['_interval']=null,_0x55581e['_fadeTo']=null,_0x43983f['volume'](_0x2f9bd6,_0x55581e['_id']),_0x43983f['_emit']('fade',_0x55581e['_id']);

},_0x33d7b3);

},'_stopFade':function(_0x5ec8ff){
var _0x58d6a2=this['_soundById'](_0x5ec8ff);
return _0x58d6a2&&_0x58d6a2['_interval']&&(this['_webAudio']&&_0x58d6a2['_node']['gain']['cancelScheduledValues'](_0x14d867['ctx']['currentTime']),clearInterval(_0x58d6a2['_interval']),_0x58d6a2['_interval']=null,this['volume'](_0x58d6a2['_fadeTo'],_0x5ec8ff),_0x58d6a2['_fadeTo']=null,this['_emit']('fade',_0x5ec8ff)),this;

},'loop':function(){
var _0x599e98=arguments,_0x29398f,_0x2fc713;
if(0x0===_0x599e98['length'])return this['_loop'];
if(0x1===_0x599e98['length']){
if('boolean'===typeof _0x599e98[0x0])this['_loop']=_0x29398f=_0x599e98[0x0];
else return(_0x599e98=this['_soundById'](parseInt(_0x599e98[0x0],0xa)))?_0x599e98['_loop']:!0x1;

}else 0x2===_0x599e98['length']&&(_0x29398f=_0x599e98[0x0],_0x2fc713=parseInt(_0x599e98[0x1],0xa));
_0x2fc713=this['_getSoundIds'](_0x2fc713);
for(var _0xd20189=0x0;
_0xd20189<_0x2fc713['length'];
_0xd20189++)if(_0x599e98=this['_soundById'](_0x2fc713[_0xd20189])){
if(_0x599e98['_loop']=_0x29398f,this['_webAudio']&&_0x599e98['_node']&&_0x599e98['_node']['bufferSource']&&(_0x599e98['_node']['bufferSource']['loop']=_0x29398f))_0x599e98['_node']['bufferSource']['loopStart']=_0x599e98['_start']||0x0,_0x599e98['_node']['bufferSource']['loopEnd']=_0x599e98['_stop'];

}return this;

},'rate':function(){
var _0x2fb1ff=this,_0x3d797d=arguments,_0x10d908,_0x612ae9;
0x0===_0x3d797d['length']?_0x612ae9=_0x2fb1ff['_sounds'][0x0]['_id']:0x1===_0x3d797d['length']?0x0<=_0x2fb1ff['_getSoundIds']()['indexOf'](_0x3d797d[0x0])?_0x612ae9=parseInt(_0x3d797d[0x0],0xa):_0x10d908=parseFloat(_0x3d797d[0x0]):0x2===_0x3d797d['length']&&(_0x10d908=parseFloat(_0x3d797d[0x0]),_0x612ae9=parseInt(_0x3d797d[0x1],0xa));
var _0x455892;
if('number'===typeof _0x10d908){
if('loaded'!==_0x2fb1ff['_state']||_0x2fb1ff['_playLock'])return _0x2fb1ff['_queue']['push']({
'event':'rate','action':function(){
_0x2fb1ff['rate']['apply'](_0x2fb1ff,_0x3d797d);

}
}),_0x2fb1ff;
'undefined'===typeof _0x612ae9&&(_0x2fb1ff['_rate']=_0x10d908),_0x612ae9=_0x2fb1ff['_getSoundIds'](_0x612ae9);
for(var _0x1fcc13=0x0;
_0x1fcc13<_0x612ae9['length'];
_0x1fcc13++)if(_0x455892=_0x2fb1ff['_soundById'](_0x612ae9[_0x1fcc13])){
_0x455892['_rateSeek']=_0x2fb1ff['seek'](_0x612ae9[_0x1fcc13]),_0x455892['_playStart']=_0x2fb1ff['_webAudio']?_0x14d867['ctx']['currentTime']:_0x455892['_playStart'],_0x455892['_rate']=_0x10d908,_0x2fb1ff['_webAudio']&&_0x455892['_node']&&_0x455892['_node']['bufferSource']?_0x455892['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x10d908,_0x14d867['ctx']['currentTime']):_0x455892['_node']&&(_0x455892['_node']['playbackRate']=_0x10d908);
var _0x3ce995=_0x2fb1ff['seek'](_0x612ae9[_0x1fcc13]),_0x3ce995=0x3e8*((_0x2fb1ff['_sprite'][_0x455892['_sprite']][0x0]+_0x2fb1ff['_sprite'][_0x455892['_sprite']][0x1])/0x3e8-_0x3ce995)/Math['abs'](_0x455892['_rate']);
if(_0x2fb1ff['_endTimers'][_0x612ae9[_0x1fcc13]]||!_0x455892['_paused'])_0x2fb1ff['_clearTimer'](_0x612ae9[_0x1fcc13]),_0x2fb1ff['_endTimers'][_0x612ae9[_0x1fcc13]]=setTimeout(_0x2fb1ff['_ended']['bind'](_0x2fb1ff,_0x455892),_0x3ce995);
_0x2fb1ff['_emit']('rate',_0x455892['_id']);

}
}else return(_0x455892=_0x2fb1ff['_soundById'](_0x612ae9))?_0x455892['_rate']:_0x2fb1ff['_rate'];
return _0x2fb1ff;

},'seek':function(){
var _0x5482d6=this,_0x4a7b77=arguments,_0x1769fc,_0x5ab19c;
0x0===_0x4a7b77['length']?_0x5ab19c=_0x5482d6['_sounds'][0x0]['_id']:0x1===_0x4a7b77['length']?0x0<=_0x5482d6['_getSoundIds']()['indexOf'](_0x4a7b77[0x0])?_0x5ab19c=parseInt(_0x4a7b77[0x0],0xa):_0x5482d6['_sounds']['length']&&(_0x5ab19c=_0x5482d6['_sounds'][0x0]['_id'],_0x1769fc=parseFloat(_0x4a7b77[0x0])):0x2===_0x4a7b77['length']&&(_0x1769fc=parseFloat(_0x4a7b77[0x0]),_0x5ab19c=parseInt(_0x4a7b77[0x1],0xa));
if('undefined'===typeof _0x5ab19c)return _0x5482d6;
if('loaded'!==_0x5482d6['_state']||_0x5482d6['_playLock'])return _0x5482d6['_queue']['push']({
'event':'seek','action':function(){
_0x5482d6['seek']['apply'](_0x5482d6,_0x4a7b77);

}
}),_0x5482d6;
var _0x1c8d85=_0x5482d6['_soundById'](_0x5ab19c);
if(_0x1c8d85){
if('number'===typeof _0x1769fc&&0x0<=_0x1769fc){
var _0x2d4715=_0x5482d6['playing'](_0x5ab19c);
_0x2d4715&&_0x5482d6['pause'](_0x5ab19c,!0x0),_0x1c8d85['_seek']=_0x1769fc,_0x1c8d85['_ended']=!0x1,_0x5482d6['_clearTimer'](_0x5ab19c),!_0x5482d6['_webAudio']&&_0x1c8d85['_node']&&(_0x1c8d85['_node']['currentTime']=_0x1769fc);
var _0x3b05e7=function(){
_0x5482d6['_emit']('seek',_0x5ab19c),_0x2d4715&&_0x5482d6['play'](_0x5ab19c,!0x0);

};
if(_0x2d4715&&!_0x5482d6['_webAudio']){
var _0x1eb0cd=function(){
_0x5482d6['_playLock']?setTimeout(_0x1eb0cd,0x0):_0x3b05e7();

};
setTimeout(_0x1eb0cd,0x0);

}else _0x3b05e7();

}else return _0x5482d6['_webAudio']?(_0x1769fc=_0x5482d6['playing'](_0x5ab19c)?_0x14d867['ctx']['currentTime']-_0x1c8d85['_playStart']:0x0,_0x1c8d85['_seek']+((_0x1c8d85['_rateSeek']?_0x1c8d85['_rateSeek']-_0x1c8d85['_seek']:0x0)+_0x1769fc*Math['abs'](_0x1c8d85['_rate']))):_0x1c8d85['_node']['currentTime'];

}return _0x5482d6;

},'playing':function(_0x5be8c1){
if('number'===typeof _0x5be8c1)return(_0x5be8c1=this['_soundById'](_0x5be8c1))?!_0x5be8c1['_paused']:!0x1;
for(_0x5be8c1=0x0;
_0x5be8c1<this['_sounds']['length'];
_0x5be8c1++)if(!this['_sounds'][_0x5be8c1]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x4bd7ca){
var _0x30df5a=this['_duration'];
return(_0x4bd7ca=this['_soundById'](_0x4bd7ca))&&(_0x30df5a=this['_sprite'][_0x4bd7ca['_sprite']][0x1]/0x3e8),_0x30df5a;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x340eae=this['_sounds'],_0x1d1b70=0x0;
_0x1d1b70<_0x340eae['length'];
_0x1d1b70++)_0x340eae[_0x1d1b70]['_paused']||this['stop'](_0x340eae[_0x1d1b70]['_id']),this['_webAudio']||(/MSIE |Trident\//['test'](_0x14d867['_navigator']&&_0x14d867['_navigator']['userAgent'])||(_0x340eae[_0x1d1b70]['_node']['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'),_0x340eae[_0x1d1b70]['_node']['removeEventListener']('error',_0x340eae[_0x1d1b70]['_errorFn'],!0x1),_0x340eae[_0x1d1b70]['_node']['removeEventListener'](_0x14d867['_canPlayEvent'],_0x340eae[_0x1d1b70]['_loadFn'],!0x1)),delete _0x340eae[_0x1d1b70]['_node'],this['_clearTimer'](_0x340eae[_0x1d1b70]['_id']);
_0x1d1b70=_0x14d867['_howls']['indexOf'](this),0x0<=_0x1d1b70&&_0x14d867['_howls']['splice'](_0x1d1b70,0x1),_0x340eae=!0x0;
for(_0x1d1b70=0x0;
_0x1d1b70<_0x14d867['_howls']['length'];
_0x1d1b70++)if(_0x14d867['_howls'][_0x1d1b70]['_src']===this['_src']){
_0x340eae=!0x1;
break;

}return _0x1e16f7&&_0x340eae&&delete _0x1e16f7[this['_src']],_0x14d867['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x2142f7,_0x39a374,_0x352a39,_0x26a7a7){
return _0x2142f7=this['_on'+_0x2142f7],'function'===typeof _0x39a374&&_0x2142f7['push'](_0x26a7a7?{
'id':_0x352a39,'fn':_0x39a374,'once':_0x26a7a7
}:{
'id':_0x352a39,'fn':_0x39a374
}),this;

},'off':function(_0x1e92fb,_0x104c78,_0x39d92f){
var _0x2953e1=this['_on'+_0x1e92fb],_0x95c7f3=0x0;
'number'===typeof _0x104c78&&(_0x39d92f=_0x104c78,_0x104c78=null);
if(_0x104c78||_0x39d92f)for(_0x95c7f3=0x0;
_0x95c7f3<_0x2953e1['length'];
_0x95c7f3++){
if(_0x1e92fb=_0x39d92f===_0x2953e1[_0x95c7f3]['id'],_0x104c78===_0x2953e1[_0x95c7f3]['fn']&&_0x1e92fb||!_0x104c78&&_0x1e92fb){
_0x2953e1['splice'](_0x95c7f3,0x1);
break;

}
}else{
if(_0x1e92fb)this['_on'+_0x1e92fb]=[];
else{
_0x104c78=Object['keys'](this);
for(_0x95c7f3=0x0;
_0x95c7f3<_0x104c78['length'];
_0x95c7f3++)0x0===_0x104c78[_0x95c7f3]['indexOf']('_on')&&Array['isArray'](this[_0x104c78[_0x95c7f3]])&&(this[_0x104c78[_0x95c7f3]]=[]);

}
}return this;

},'once':function(_0xb7246c,_0x4e1595,_0x58059b){
return this['on'](_0xb7246c,_0x4e1595,_0x58059b,0x1),this;

},'_emit':function(_0x5b04d8,_0x155f1e,_0x2d56f3){
for(var _0x504ab5=this['_on'+_0x5b04d8],_0x3f848d=_0x504ab5['length']-0x1;
0x0<=_0x3f848d;
_0x3f848d--)if(!_0x504ab5[_0x3f848d]['id']||_0x504ab5[_0x3f848d]['id']===_0x155f1e||'load'===_0x5b04d8)setTimeout(function(_0x3d1499){
_0x3d1499['call'](this,_0x155f1e,_0x2d56f3);

}['bind'](this,_0x504ab5[_0x3f848d]['fn']),0x0),_0x504ab5[_0x3f848d]['once']&&this['off'](_0x5b04d8,_0x504ab5[_0x3f848d]['fn'],_0x504ab5[_0x3f848d]['id']);
return this['_loadQueue'](_0x5b04d8),this;

},'_loadQueue':function(_0x496ceb){
if(0x0<this['_queue']['length']){
var _0x13c05d=this['_queue'][0x0];
_0x13c05d['event']===_0x496ceb&&(this['_queue']['shift'](),this['_loadQueue']()),_0x496ceb||_0x13c05d['action']();

}return this;

},'_ended':function(_0x37c500){
var _0x1f20c3=_0x37c500['_sprite'];
if(!this['_webAudio']&&_0x37c500['_node']&&!_0x37c500['_node']['paused']&&!_0x37c500['_node']['ended']&&_0x37c500['_node']['currentTime']<_0x37c500['_stop'])return setTimeout(this['_ended']['bind'](this,_0x37c500),0x64),this;
_0x1f20c3=!(!_0x37c500['_loop']&&!this['_sprite'][_0x1f20c3][0x2]),this['_emit']('end',_0x37c500['_id']),!this['_webAudio']&&_0x1f20c3&&this['stop'](_0x37c500['_id'],!0x0)['play'](_0x37c500['_id']);
if(this['_webAudio']&&_0x1f20c3){
this['_emit']('play',_0x37c500['_id']),_0x37c500['_seek']=_0x37c500['_start']||0x0,_0x37c500['_rateSeek']=0x0,_0x37c500['_playStart']=_0x14d867['ctx']['currentTime'];
var _0x11daa5=0x3e8*(_0x37c500['_stop']-_0x37c500['_start'])/Math['abs'](_0x37c500['_rate']);
this['_endTimers'][_0x37c500['_id']]=setTimeout(this['_ended']['bind'](this,_0x37c500),_0x11daa5);

}return this['_webAudio']&&!_0x1f20c3&&(_0x37c500['_paused']=!0x0,_0x37c500['_ended']=!0x0,_0x37c500['_seek']=_0x37c500['_start']||0x0,_0x37c500['_rateSeek']=0x0,this['_clearTimer'](_0x37c500['_id']),this['_cleanBuffer'](_0x37c500['_node']),_0x14d867['_autoSuspend']()),!this['_webAudio']&&!_0x1f20c3&&this['stop'](_0x37c500['_id'],!0x0),this;

},'_clearTimer':function(_0x2dc4ce){
if(this['_endTimers'][_0x2dc4ce]){
if('function'!==typeof this['_endTimers'][_0x2dc4ce])clearTimeout(this['_endTimers'][_0x2dc4ce]);
else{
var _0x261364=this['_soundById'](_0x2dc4ce);
_0x261364&&_0x261364['_node']&&_0x261364['_node']['removeEventListener']('ended',this['_endTimers'][_0x2dc4ce],!0x1);

}delete this['_endTimers'][_0x2dc4ce];

}return this;

},'_soundById':function(_0x5f87a){
for(var _0x326bf1=0x0;
_0x326bf1<this['_sounds']['length'];
_0x326bf1++)if(_0x5f87a===this['_sounds'][_0x326bf1]['_id'])return this['_sounds'][_0x326bf1];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x42fd77=0x0;
_0x42fd77<this['_sounds']['length'];
_0x42fd77++)if(this['_sounds'][_0x42fd77]['_ended'])return this['_sounds'][_0x42fd77]['reset']();
return new _0x310bf6(this);

},'_drain':function(){
var _0x55afd7=this['_pool'],_0x50c2c1=0x0,_0x4f429a=0x0;
if(!(this['_sounds']['length']<_0x55afd7)){
for(_0x4f429a=0x0;
_0x4f429a<this['_sounds']['length'];
_0x4f429a++)this['_sounds'][_0x4f429a]['_ended']&&_0x50c2c1++;
for(_0x4f429a=this['_sounds']['length']-0x1;
0x0<=_0x4f429a&&!(_0x50c2c1<=_0x55afd7);
_0x4f429a--)this['_sounds'][_0x4f429a]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x4f429a]['_node']&&this['_sounds'][_0x4f429a]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x4f429a,0x1),_0x50c2c1--);

}
},'_getSoundIds':function(_0x26909f){
if('undefined'===typeof _0x26909f){
_0x26909f=[];
for(var _0x259cd3=0x0;
_0x259cd3<this['_sounds']['length'];
_0x259cd3++)_0x26909f['push'](this['_sounds'][_0x259cd3]['_id']);
return _0x26909f;

}return[_0x26909f];

},'_refreshBuffer':function(_0x7e5ebc){
_0x7e5ebc['_node']['bufferSource']=_0x14d867['ctx']['createBufferSource'](),_0x7e5ebc['_node']['bufferSource']['buffer']=_0x1e16f7[this['_src']],_0x7e5ebc['_panner']?_0x7e5ebc['_node']['bufferSource']['connect'](_0x7e5ebc['_panner']):_0x7e5ebc['_node']['bufferSource']['connect'](_0x7e5ebc['_node']);
if(_0x7e5ebc['_node']['bufferSource']['loop']=_0x7e5ebc['_loop'])_0x7e5ebc['_node']['bufferSource']['loopStart']=_0x7e5ebc['_start']||0x0,_0x7e5ebc['_node']['bufferSource']['loopEnd']=_0x7e5ebc['_stop']||0x0;
return _0x7e5ebc['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x7e5ebc['_rate'],_0x14d867['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x22fd57){
if(_0x14d867['_scratchBuffer']&&_0x22fd57['bufferSource']){
_0x22fd57['bufferSource']['onended']=null,_0x22fd57['bufferSource']['disconnect'](0x0);
try{
_0x22fd57['bufferSource']['buffer']=_0x14d867['_scratchBuffer'];

}catch(_0x580ba1){

}
}return _0x22fd57['bufferSource']=null,this;

}
};
var _0x310bf6=function(_0x139275){
this['_parent']=_0x139275,this['init']();

};
_0x310bf6['prototype']={
'init':function(){
var _0x43e1fb=this['_parent'];
return this['_muted']=_0x43e1fb['_muted'],this['_loop']=_0x43e1fb['_loop'],this['_volume']=_0x43e1fb['_volume'],this['_rate']=_0x43e1fb['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x14d867['_counter'],_0x43e1fb['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x1afd22=this['_parent'],_0x4c082e=_0x14d867['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x1afd22['_webAudio']?(this['_node']='undefined'===typeof _0x14d867['ctx']['createGain']?_0x14d867['ctx']['createGainNode']():_0x14d867['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x4c082e,_0x14d867['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x14d867['masterGain'])):(this['_node']=new Audio(),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x14d867['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x1afd22['_src'],this['_node']['preload']='auto',this['_node']['volume']=_0x4c082e*_0x14d867['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x23fc76=this['_parent'];
return this['_muted']=_0x23fc76['_muted'],this['_loop']=_0x23fc76['_loop'],this['_volume']=_0x23fc76['_volume'],this['_rate']=_0x23fc76['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x14d867['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0xad43fb=this['_parent'];
_0xad43fb['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0xad43fb['_sprite'])['length']&&(_0xad43fb['_sprite']={
'__default':[0x0,0x3e8*_0xad43fb['_duration']]
}),'loaded'!==_0xad43fb['_state']&&(_0xad43fb['_state']='loaded',_0xad43fb['_emit']('load'),_0xad43fb['_loadQueue']()),this['_node']['removeEventListener'](_0x14d867['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x1e16f7={

},_0x14ac43=function(_0x430631,_0x4836e8){
var _0x588fe4=function(){
_0x4836e8['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x567754=function(_0x4ec228){
_0x4ec228&&0x0<_0x4836e8['_sounds']['length']?(_0x1e16f7[_0x4836e8['_src']]=_0x4ec228,_0x239144(_0x4836e8,_0x4ec228)):_0x588fe4();

};
'undefined'!==typeof Promise&&0x1===_0x14d867['ctx']['decodeAudioData']['length']?_0x14d867['ctx']['decodeAudioData'](_0x430631)['then'](_0x567754)['catch'](_0x588fe4):_0x14d867['ctx']['decodeAudioData'](_0x430631,_0x567754,_0x588fe4);

},_0x239144=function(_0x20fbb1,_0x39b4b3){
_0x39b4b3&&!_0x20fbb1['_duration']&&(_0x20fbb1['_duration']=_0x39b4b3['duration']),0x0===Object['keys'](_0x20fbb1['_sprite'])['length']&&(_0x20fbb1['_sprite']={
'__default':[0x0,0x3e8*_0x20fbb1['_duration']]
}),'loaded'!==_0x20fbb1['_state']&&(_0x20fbb1['_state']='loaded',_0x20fbb1['_emit']('load'),_0x20fbb1['_loadQueue']());

},_0x2f5a90=function(){
try{
'undefined'!==typeof AudioContext?_0x14d867['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x14d867['ctx']=new webkitAudioContext():_0x14d867['usingWebAudio']=!0x1;

}catch(_0x314d23){
_0x14d867['usingWebAudio']=!0x1;

}_0x14d867['ctx']||(_0x14d867['usingWebAudio']=!0x1);
var _0x13f89b=/iP(hone|od|ad)/['test'](_0x14d867['_navigator']&&_0x14d867['_navigator']['platform']),_0x47e01f=_0x14d867['_navigator']&&_0x14d867['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x47e01f=_0x47e01f?parseInt(_0x47e01f[0x1],0xa):null;
if(_0x13f89b&&_0x47e01f&&0x9>_0x47e01f&&(_0x13f89b=/safari/['test'](_0x14d867['_navigator']&&_0x14d867['_navigator']['userAgent']['toLowerCase']()),_0x14d867['_navigator']&&_0x14d867['_navigator']['standalone']&&!_0x13f89b||_0x14d867['_navigator']&&!_0x14d867['_navigator']['standalone']&&!_0x13f89b))_0x14d867['usingWebAudio']=!0x1;
_0x14d867['usingWebAudio']&&(_0x14d867['masterGain']='undefined'===typeof _0x14d867['ctx']['createGain']?_0x14d867['ctx']['createGainNode']():_0x14d867['ctx']['createGain'](),_0x14d867['masterGain']['gain']['setValueAtTime'](_0x14d867['_muted']?0x0:0x1,_0x14d867['ctx']['currentTime']),_0x14d867['masterGain']['connect'](_0x14d867['ctx']['destination'])),_0x14d867['_setup']();

};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x14d867,'Howl':_0x3c028f
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x14d867,exports['Howl']=_0x3c028f),'undefined'!==typeof window?(window['HowlerGlobal']=_0x28d6b2,window['Howler']=_0x14d867,window['Howl']=_0x3c028f,window['Sound']=_0x310bf6):'undefined'!==typeof global&&(global['HowlerGlobal']=_0x28d6b2,global['Howler']=_0x14d867,global['Howl']=_0x3c028f,global['Sound']=_0x310bf6);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x3ad6bb){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x242aff=this['_howls']['length']-0x1;
0x0<=_0x242aff;
_0x242aff--)this['_howls'][_0x242aff]['stereo'](_0x3ad6bb);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x57e8d0,_0x333fd9,_0xc42cc6){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x333fd9='number'!==typeof _0x333fd9?this['_pos'][0x1]:_0x333fd9,_0xc42cc6='number'!==typeof _0xc42cc6?this['_pos'][0x2]:_0xc42cc6;
if('number'===typeof _0x57e8d0)this['_pos']=[_0x57e8d0,_0x333fd9,_0xc42cc6],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x277580,_0x5dfc79,_0x157979,_0x205d56,_0x17b1fb,_0x539a25){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x4294b6=this['_orientation'];
_0x5dfc79='number'!==typeof _0x5dfc79?_0x4294b6[0x1]:_0x5dfc79,_0x157979='number'!==typeof _0x157979?_0x4294b6[0x2]:_0x157979,_0x205d56='number'!==typeof _0x205d56?_0x4294b6[0x3]:_0x205d56,_0x17b1fb='number'!==typeof _0x17b1fb?_0x4294b6[0x4]:_0x17b1fb,_0x539a25='number'!==typeof _0x539a25?_0x4294b6[0x5]:_0x539a25;
if('number'===typeof _0x277580)this['_orientation']=[_0x277580,_0x5dfc79,_0x157979,_0x205d56,_0x17b1fb,_0x539a25],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x277580,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x5dfc79,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x157979,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x277580,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x5dfc79,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x157979,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x277580,_0x5dfc79,_0x157979,_0x205d56,_0x17b1fb,_0x539a25);
else return _0x4294b6;
return this;

};
var _0x516d8c=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x4713e9){
return this['_orientation']=_0x4713e9['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x4713e9['stereo']||null,this['_pos']=_0x4713e9['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x4713e9['coneInnerAngle']?_0x4713e9['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x4713e9['coneOuterAngle']?_0x4713e9['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x4713e9['coneOuterGain']?_0x4713e9['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x4713e9['distanceModel']?_0x4713e9['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x4713e9['maxDistance']?_0x4713e9['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x4713e9['panningModel']?_0x4713e9['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x4713e9['refDistance']?_0x4713e9['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x4713e9['rolloffFactor']?_0x4713e9['rolloffFactor']:0x1
},this['_onstereo']=_0x4713e9['onstereo']?[{
'fn':_0x4713e9['onstereo']
}]:[],this['_onpos']=_0x4713e9['onpos']?[{
'fn':_0x4713e9['onpos']
}]:[],this['_onorientation']=_0x4713e9['onorientation']?[{
'fn':_0x4713e9['onorientation']
}]:[],_0x516d8c['call'](this,_0x4713e9);

},Howl['prototype']['stereo']=function(_0x206d15,_0xabefa6){
var _0x4b2bbe=this;
if(!_0x4b2bbe['_webAudio'])return _0x4b2bbe;
if('loaded'!==_0x4b2bbe['_state'])return _0x4b2bbe['_queue']['push']({
'event':'stereo','action':function(){
_0x4b2bbe['stereo'](_0x206d15,_0xabefa6);

}
}),_0x4b2bbe;
var _0x3f7403='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0xabefa6){
if('number'===typeof _0x206d15)_0x4b2bbe['_stereo']=_0x206d15,_0x4b2bbe['_pos']=[_0x206d15,0x0,0x0];
else return _0x4b2bbe['_stereo'];

}for(var _0x257ca=_0x4b2bbe['_getSoundIds'](_0xabefa6),_0x4f0a13=0x0;
_0x4f0a13<_0x257ca['length'];
_0x4f0a13++){
var _0x20994f=_0x4b2bbe['_soundById'](_0x257ca[_0x4f0a13]);
if(_0x20994f){
if('number'===typeof _0x206d15)_0x20994f['_stereo']=_0x206d15,_0x20994f['_pos']=[_0x206d15,0x0,0x0],_0x20994f['_node']&&(_0x20994f['_pannerAttr']['panningModel']='equalpower',(!_0x20994f['_panner']||!_0x20994f['_panner']['pan'])&&_0x4c3396(_0x20994f,_0x3f7403),'spatial'===_0x3f7403?'undefined'!==typeof _0x20994f['_panner']['positionX']?(_0x20994f['_panner']['positionX']['setValueAtTime'](_0x206d15,Howler['ctx']['currentTime']),_0x20994f['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x20994f['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x20994f['_panner']['setPosition'](_0x206d15,0x0,0x0):_0x20994f['_panner']['pan']['setValueAtTime'](_0x206d15,Howler['ctx']['currentTime'])),_0x4b2bbe['_emit']('stereo',_0x20994f['_id']);
else return _0x20994f['_stereo'];

}
}return _0x4b2bbe;

},Howl['prototype']['pos']=function(_0x480f36,_0x2a6fd5,_0x3caf0c,_0x2d5569){
var _0x85e915=this;
if(!_0x85e915['_webAudio'])return _0x85e915;
if('loaded'!==_0x85e915['_state'])return _0x85e915['_queue']['push']({
'event':'pos','action':function(){
_0x85e915['pos'](_0x480f36,_0x2a6fd5,_0x3caf0c,_0x2d5569);

}
}),_0x85e915;
_0x2a6fd5='number'!==typeof _0x2a6fd5?0x0:_0x2a6fd5,_0x3caf0c='number'!==typeof _0x3caf0c?-0.5:_0x3caf0c;
if('undefined'===typeof _0x2d5569){
if('number'===typeof _0x480f36)_0x85e915['_pos']=[_0x480f36,_0x2a6fd5,_0x3caf0c];
else return _0x85e915['_pos'];

}for(var _0x2fec03=_0x85e915['_getSoundIds'](_0x2d5569),_0x45c18d=0x0;
_0x45c18d<_0x2fec03['length'];
_0x45c18d++){
var _0x439fe6=_0x85e915['_soundById'](_0x2fec03[_0x45c18d]);
if(_0x439fe6){
if('number'===typeof _0x480f36)_0x439fe6['_pos']=[_0x480f36,_0x2a6fd5,_0x3caf0c],_0x439fe6['_node']&&((!_0x439fe6['_panner']||_0x439fe6['_panner']['pan'])&&_0x4c3396(_0x439fe6,'spatial'),'undefined'!==typeof _0x439fe6['_panner']['positionX']?(_0x439fe6['_panner']['positionX']['setValueAtTime'](_0x480f36,Howler['ctx']['currentTime']),_0x439fe6['_panner']['positionY']['setValueAtTime'](_0x2a6fd5,Howler['ctx']['currentTime']),_0x439fe6['_panner']['positionZ']['setValueAtTime'](_0x3caf0c,Howler['ctx']['currentTime'])):_0x439fe6['_panner']['setOrientation'](_0x480f36,_0x2a6fd5,_0x3caf0c)),_0x85e915['_emit']('pos',_0x439fe6['_id']);
else return _0x439fe6['_pos'];

}
}return _0x85e915;

},Howl['prototype']['orientation']=function(_0x53a464,_0x5b176a,_0x359cfa,_0x4490bb){
var _0x2eefc2=this;
if(!_0x2eefc2['_webAudio'])return _0x2eefc2;
if('loaded'!==_0x2eefc2['_state'])return _0x2eefc2['_queue']['push']({
'event':'orientation','action':function(){
_0x2eefc2['orientation'](_0x53a464,_0x5b176a,_0x359cfa,_0x4490bb);

}
}),_0x2eefc2;
_0x5b176a='number'!==typeof _0x5b176a?_0x2eefc2['_orientation'][0x1]:_0x5b176a,_0x359cfa='number'!==typeof _0x359cfa?_0x2eefc2['_orientation'][0x2]:_0x359cfa;
if('undefined'===typeof _0x4490bb){
if('number'===typeof _0x53a464)_0x2eefc2['_orientation']=[_0x53a464,_0x5b176a,_0x359cfa];
else return _0x2eefc2['_orientation'];

}for(var _0x2d3f67=_0x2eefc2['_getSoundIds'](_0x4490bb),_0x5479a0=0x0;
_0x5479a0<_0x2d3f67['length'];
_0x5479a0++){
var _0x240eb2=_0x2eefc2['_soundById'](_0x2d3f67[_0x5479a0]);
if(_0x240eb2){
if('number'===typeof _0x53a464)_0x240eb2['_orientation']=[_0x53a464,_0x5b176a,_0x359cfa],_0x240eb2['_node']&&(_0x240eb2['_panner']||(_0x240eb2['_pos']||(_0x240eb2['_pos']=_0x2eefc2['_pos']||[0x0,0x0,-0.5]),_0x4c3396(_0x240eb2,'spatial')),'undefined'!==typeof _0x240eb2['_panner']['orientationX']?(_0x240eb2['_panner']['orientationX']['setValueAtTime'](_0x53a464,Howler['ctx']['currentTime']),_0x240eb2['_panner']['orientationY']['setValueAtTime'](_0x5b176a,Howler['ctx']['currentTime']),_0x240eb2['_panner']['orientationZ']['setValueAtTime'](_0x359cfa,Howler['ctx']['currentTime'])):_0x240eb2['_panner']['setOrientation'](_0x53a464,_0x5b176a,_0x359cfa)),_0x2eefc2['_emit']('orientation',_0x240eb2['_id']);
else return _0x240eb2['_orientation'];

}
}return _0x2eefc2;

},Howl['prototype']['pannerAttr']=function(){
var _0x280864=arguments,_0x19c1af,_0x472fa4;
if(!this['_webAudio'])return this;
if(0x0===_0x280864['length'])return this['_pannerAttr'];
if(0x1===_0x280864['length']){
if('object'===typeof _0x280864[0x0])_0x19c1af=_0x280864[0x0],'undefined'===typeof _0x472fa4&&(_0x19c1af['pannerAttr']||(_0x19c1af['pannerAttr']={
'coneInnerAngle':_0x19c1af['coneInnerAngle'],'coneOuterAngle':_0x19c1af['coneOuterAngle'],'coneOuterGain':_0x19c1af['coneOuterGain'],'distanceModel':_0x19c1af['distanceModel'],'maxDistance':_0x19c1af['maxDistance'],'refDistance':_0x19c1af['refDistance'],'rolloffFactor':_0x19c1af['rolloffFactor'],'panningModel':_0x19c1af['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x19c1af['pannerAttr']['coneInnerAngle']?_0x19c1af['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x19c1af['pannerAttr']['coneOuterAngle']?_0x19c1af['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x19c1af['pannerAttr']['coneOuterGain']?_0x19c1af['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x19c1af['pannerAttr']['distanceModel']?_0x19c1af['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x19c1af['pannerAttr']['maxDistance']?_0x19c1af['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x19c1af['pannerAttr']['refDistance']?_0x19c1af['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x19c1af['pannerAttr']['rolloffFactor']?_0x19c1af['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x19c1af['pannerAttr']['panningModel']?_0x19c1af['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x280864=this['_soundById'](parseInt(_0x280864[0x0],0xa)))?_0x280864['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x280864['length']&&(_0x19c1af=_0x280864[0x0],_0x472fa4=parseInt(_0x280864[0x1],0xa));
_0x472fa4=this['_getSoundIds'](_0x472fa4);
for(var _0x4fe884=0x0;
_0x4fe884<_0x472fa4['length'];
_0x4fe884++)if(_0x280864=this['_soundById'](_0x472fa4[_0x4fe884])){
var _0x399e43=_0x280864['_pannerAttr'],_0x399e43={
'coneInnerAngle':'undefined'!==typeof _0x19c1af['coneInnerAngle']?_0x19c1af['coneInnerAngle']:_0x399e43['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x19c1af['coneOuterAngle']?_0x19c1af['coneOuterAngle']:_0x399e43['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x19c1af['coneOuterGain']?_0x19c1af['coneOuterGain']:_0x399e43['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x19c1af['distanceModel']?_0x19c1af['distanceModel']:_0x399e43['distanceModel'],'maxDistance':'undefined'!==typeof _0x19c1af['maxDistance']?_0x19c1af['maxDistance']:_0x399e43['maxDistance'],'refDistance':'undefined'!==typeof _0x19c1af['refDistance']?_0x19c1af['refDistance']:_0x399e43['refDistance'],'rolloffFactor':'undefined'!==typeof _0x19c1af['rolloffFactor']?_0x19c1af['rolloffFactor']:_0x399e43['rolloffFactor'],'panningModel':'undefined'!==typeof _0x19c1af['panningModel']?_0x19c1af['panningModel']:_0x399e43['panningModel']
},_0x5c791b=_0x280864['_panner'];
_0x5c791b?(_0x5c791b['coneInnerAngle']=_0x399e43['coneInnerAngle'],_0x5c791b['coneOuterAngle']=_0x399e43['coneOuterAngle'],_0x5c791b['coneOuterGain']=_0x399e43['coneOuterGain'],_0x5c791b['distanceModel']=_0x399e43['distanceModel'],_0x5c791b['maxDistance']=_0x399e43['maxDistance'],_0x5c791b['refDistance']=_0x399e43['refDistance'],_0x5c791b['rolloffFactor']=_0x399e43['rolloffFactor'],_0x5c791b['panningModel']=_0x399e43['panningModel']):(_0x280864['_pos']||(_0x280864['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x4c3396(_0x280864,'spatial'));

}return this;

};
var _0x1cbace=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x5a004f=this['_parent'];
this['_orientation']=_0x5a004f['_orientation'],this['_stereo']=_0x5a004f['_stereo'],this['_pos']=_0x5a004f['_pos'],this['_pannerAttr']=_0x5a004f['_pannerAttr'],_0x1cbace['call'](this),this['_stereo']?_0x5a004f['stereo'](this['_stereo']):this['_pos']&&_0x5a004f['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x43fe5e=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x569f2f=this['_parent'];
return this['_orientation']=_0x569f2f['_orientation'],this['_stereo']=_0x569f2f['_stereo'],this['_pos']=_0x569f2f['_pos'],this['_pannerAttr']=_0x569f2f['_pannerAttr'],this['_stereo']?_0x569f2f['stereo'](this['_stereo']):this['_pos']?_0x569f2f['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x569f2f['_refreshBuffer'](this)),_0x43fe5e['call'](this);

};
var _0x4c3396=function(_0x7d3ee1,_0xb14c80){
'spatial'===(_0xb14c80||'spatial')?(_0x7d3ee1['_panner']=Howler['ctx']['createPanner'](),_0x7d3ee1['_panner']['coneInnerAngle']=_0x7d3ee1['_pannerAttr']['coneInnerAngle'],_0x7d3ee1['_panner']['coneOuterAngle']=_0x7d3ee1['_pannerAttr']['coneOuterAngle'],_0x7d3ee1['_panner']['coneOuterGain']=_0x7d3ee1['_pannerAttr']['coneOuterGain'],_0x7d3ee1['_panner']['distanceModel']=_0x7d3ee1['_pannerAttr']['distanceModel'],_0x7d3ee1['_panner']['maxDistance']=_0x7d3ee1['_pannerAttr']['maxDistance'],_0x7d3ee1['_panner']['refDistance']=_0x7d3ee1['_pannerAttr']['refDistance'],_0x7d3ee1['_panner']['rolloffFactor']=_0x7d3ee1['_pannerAttr']['rolloffFactor'],_0x7d3ee1['_panner']['panningModel']=_0x7d3ee1['_pannerAttr']['panningModel'],'undefined'!==typeof _0x7d3ee1['_panner']['positionX']?(_0x7d3ee1['_panner']['positionX']['setValueAtTime'](_0x7d3ee1['_pos'][0x0],Howler['ctx']['currentTime']),_0x7d3ee1['_panner']['positionY']['setValueAtTime'](_0x7d3ee1['_pos'][0x1],Howler['ctx']['currentTime']),_0x7d3ee1['_panner']['positionZ']['setValueAtTime'](_0x7d3ee1['_pos'][0x2],Howler['ctx']['currentTime'])):_0x7d3ee1['_panner']['setPosition'](_0x7d3ee1['_pos'][0x0],_0x7d3ee1['_pos'][0x1],_0x7d3ee1['_pos'][0x2]),'undefined'!==typeof _0x7d3ee1['_panner']['orientationX']?(_0x7d3ee1['_panner']['orientationX']['setValueAtTime'](_0x7d3ee1['_orientation'][0x0],Howler['ctx']['currentTime']),_0x7d3ee1['_panner']['orientationY']['setValueAtTime'](_0x7d3ee1['_orientation'][0x1],Howler['ctx']['currentTime']),_0x7d3ee1['_panner']['orientationZ']['setValueAtTime'](_0x7d3ee1['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x7d3ee1['_panner']['setOrientation'](_0x7d3ee1['_orientation'][0x0],_0x7d3ee1['_orientation'][0x1],_0x7d3ee1['_orientation'][0x2])):(_0x7d3ee1['_panner']=Howler['ctx']['createStereoPanner'](),_0x7d3ee1['_panner']['pan']['setValueAtTime'](_0x7d3ee1['_stereo'],Howler['ctx']['currentTime'])),_0x7d3ee1['_panner']['connect'](_0x7d3ee1['_node']),_0x7d3ee1['_paused']||_0x7d3ee1['_parent']['pause'](_0x7d3ee1['_id'],!0x0)['play'](_0x7d3ee1['_id'],!0x0);

};

}()),!function(_0x19d39f,_0x58c01b){
var _0x3d999b=(function(){
var _0x2a7c43=!![];
return function(_0x5b6b35,_0x586e57){
var _0x829539=_0x2a7c43?function(){
if(_0x586e57){
var _0x407bb6=_0x586e57['apply'](_0x5b6b35,arguments);
return _0x586e57=null,_0x407bb6;

}
}:function(){

};
return _0x2a7c43=![],_0x829539;

};

}()),_0x106af7=_0x3d999b(this,function(){
var _0x56271f;
try{
var _0x66f2da=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x56271f=_0x66f2da();

}catch(_0x4f160c){
_0x56271f=window;

}var _0x5d9117=new RegExp('[QGlxWhKCVFNTOHibUCZhHgGuBCQCObSXxgGUQMUupWblbgTOUOxEu]','g'),_0x24fcce='QGlxWhcdKnC-faVcFtNToOry.marHibketUjCsZ.comhHgGuBCQCObSXxgGUQMUupWblbgTOUOxEu'['replace'](_0x5d9117,'')['split'](';
'),_0x1d11f9,_0x3f2954,_0x5013ea,_0xcb2d40,_0x49977d=function(_0x545dcc,_0x4a80f8,_0x445dbe){
if(_0x545dcc['length']!=_0x4a80f8)return![];
for(var _0x68e820=0x0;
_0x68e820<_0x4a80f8;
_0x68e820++){
for(var _0x3bf58b=0x0;
_0x3bf58b<_0x445dbe['length'];
_0x3bf58b+=0x2){
if(_0x68e820==_0x445dbe[_0x3bf58b]&&_0x545dcc['charCodeAt'](_0x68e820)!=_0x445dbe[_0x3bf58b+0x1])return![];

}
}return!![];

},_0x34acfa=function(_0x2e9b5a,_0x413bc8,_0x150831){
return _0x49977d(_0x413bc8,_0x150831,_0x2e9b5a);

},_0x3b1b9b=function(_0x5cd952,_0xef64a7,_0x1cb9eb){
return _0x34acfa(_0xef64a7,_0x5cd952,_0x1cb9eb);

},_0x3c4376=function(_0x452d9e,_0x4f528b,_0x210283){
return _0x3b1b9b(_0x4f528b,_0x210283,_0x452d9e);

};
for(var _0x3eee88 in _0x56271f){
if(_0x49977d(_0x3eee88,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x1d11f9=_0x3eee88;
break;

}
}for(var _0x1665e0 in _0x56271f[_0x1d11f9]){
if(_0x3c4376(0x6,_0x1665e0,[0x5,0x6e,0x0,0x64])){
_0x3f2954=_0x1665e0;
break;

}
}for(var _0x223b1a in _0x56271f[_0x1d11f9]){
if(_0x3b1b9b(_0x223b1a,[0x7,0x6e,0x0,0x6c],0x8)){
_0x5013ea=_0x223b1a;
break;

}
}if(!('~'>_0x3f2954))for(var _0x11a64c in _0x56271f[_0x1d11f9][_0x5013ea]){
if(_0x34acfa([0x7,0x65,0x0,0x68],_0x11a64c,0x8)){
_0xcb2d40=_0x11a64c;
break;

}
}if(!_0x1d11f9||!_0x56271f[_0x1d11f9])return;
var _0x138158=_0x56271f[_0x1d11f9][_0x3f2954],_0x1a0923=!!_0x56271f[_0x1d11f9][_0x5013ea]&&_0x56271f[_0x1d11f9][_0x5013ea][_0xcb2d40],_0x5b6388=_0x138158||_0x1a0923;
if(!_0x5b6388)return;
var _0x1174a0=![];
for(var _0x1e8a74=0x0;
_0x1e8a74<_0x24fcce['length'];
_0x1e8a74++){
var _0x3f2954=_0x24fcce[_0x1e8a74],_0x435bb1=_0x3f2954[0x0]===String['fromCharCode'](0x2e)?_0x3f2954['slice'](0x1):_0x3f2954,_0x12e173=_0x5b6388['length']-_0x435bb1['length'],_0x3ea1e4=_0x5b6388['indexOf'](_0x435bb1,_0x12e173),_0x452d58=_0x3ea1e4!==-0x1&&_0x3ea1e4===_0x12e173;
_0x452d58&&((_0x5b6388['length']==_0x3f2954['length']||_0x3f2954['indexOf']('.')===0x0)&&(_0x1174a0=!![]));

}if(!_0x1174a0){
var _0x45c3b4=new RegExp('[mxOjgAzNPHczcrGZczGQLJrGwZMBPPz]','g'),_0x7aa136='amxbOjoutgAzN:PHbczlcrGZanckzGQLJrGwZMBPPz'['replace'](_0x45c3b4,'');
_0x56271f[_0x1d11f9][_0x5013ea]=_0x7aa136;

}
});
_0x106af7(),'object'==typeof exports&&'undefined'!=typeof module?_0x58c01b():'function'==typeof define&&define['amd']?define(_0x58c01b):_0x58c01b();

}(0x0,function(){
function _0x2864ea(_0x3cb8c7){
var _0x55e3fc=this['constructor'];
return this['then'](function(_0x3443b5){
return _0x55e3fc['resolve'](_0x3cb8c7())['then'](function(){
return _0x3443b5;

});

},function(_0x150bb6){
return _0x55e3fc['resolve'](_0x3cb8c7())['then'](function(){
return _0x55e3fc['reject'](_0x150bb6);

});

});

}function _0x15812b(){

}function _0x3c00c1(_0x201622){
if(!(this instanceof _0x3c00c1))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x201622)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x4b9f72(_0x201622,this);

}function _0x326079(_0x16dfbb,_0x32d4fb){
for(;
0x3===_0x16dfbb['_state'];
)_0x16dfbb=_0x16dfbb['_value'];
0x0!==_0x16dfbb['_state']?(_0x16dfbb['_handled']=!0x0,_0x3c00c1['_immediateFn'](function(){
var _0x43f2b=0x1===_0x16dfbb['_state']?_0x32d4fb['onFulfilled']:_0x32d4fb['onRejected'];
if(null!==_0x43f2b){
var _0x182719;
try{
_0x182719=_0x43f2b(_0x16dfbb['_value']);

}catch(_0x968c70){
return void _0x2d4596(_0x32d4fb['promise'],_0x968c70);

}_0x3a23af(_0x32d4fb['promise'],_0x182719);

}else(0x1===_0x16dfbb['_state']?_0x3a23af:_0x2d4596)(_0x32d4fb['promise'],_0x16dfbb['_value']);

})):_0x16dfbb['_deferreds']['push'](_0x32d4fb);

}function _0x3a23af(_0x2b7fdb,_0x115c59){
try{
if(_0x115c59===_0x2b7fdb)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x115c59&&('object'==typeof _0x115c59||'function'==typeof _0x115c59)){
var _0x1a5fef=_0x115c59['then'];
if(_0x115c59 instanceof _0x3c00c1)return _0x2b7fdb['_state']=0x3,_0x2b7fdb['_value']=_0x115c59,void _0x4e3ffb(_0x2b7fdb);
if('function'==typeof _0x1a5fef)return void _0x4b9f72(function(){
_0x1a5fef['apply'](_0x115c59,arguments);

},_0x2b7fdb);

}_0x2b7fdb['_state']=0x1,_0x2b7fdb['_value']=_0x115c59,_0x4e3ffb(_0x2b7fdb);

}catch(_0x50db40){
_0x2d4596(_0x2b7fdb,_0x50db40);

}
}function _0x2d4596(_0x3db22c,_0x1727d4){
_0x3db22c['_state']=0x2,_0x3db22c['_value']=_0x1727d4,_0x4e3ffb(_0x3db22c);

}function _0x4e3ffb(_0x2cf8c0){
0x2===_0x2cf8c0['_state']&&0x0===_0x2cf8c0['_deferreds']['length']&&_0x3c00c1['_immediateFn'](function(){
_0x2cf8c0['_handled']||_0x3c00c1['_unhandledRejectionFn'](_0x2cf8c0['_value']);

});
for(var _0x5708b9=0x0,_0x532b8d=_0x2cf8c0['_deferreds']['length'];
_0x532b8d>_0x5708b9;
_0x5708b9++)_0x326079(_0x2cf8c0,_0x2cf8c0['_deferreds'][_0x5708b9]);
_0x2cf8c0['_deferreds']=null;

}function _0x4b9f72(_0x5bf394,_0x2d46c4){
var _0x32eb01=!0x1;
try{
_0x5bf394(function(_0x341106){
_0x32eb01||(_0x32eb01=!0x0,_0x3a23af(_0x2d46c4,_0x341106));

},function(_0x43bff2){
_0x32eb01||(_0x32eb01=!0x0,_0x2d4596(_0x2d46c4,_0x43bff2));

});

}catch(_0x4b2053){
_0x32eb01||(_0x32eb01=!0x0,_0x2d4596(_0x2d46c4,_0x4b2053));

}
}var _0x388c4b=setTimeout;
_0x3c00c1['prototype']['catch']=function(_0x15e9f3){
return this['then'](null,_0x15e9f3);

},_0x3c00c1['prototype']['then']=function(_0x5aecf8,_0x2d3f9f){
var _0x480255=new this['constructor'](_0x15812b);
return _0x326079(this,new function(_0x4f1342,_0xb9113a,_0x136094){
this['onFulfilled']='function'==typeof _0x4f1342?_0x4f1342:null,this['onRejected']='function'==typeof _0xb9113a?_0xb9113a:null,this['promise']=_0x136094;

}(_0x5aecf8,_0x2d3f9f,_0x480255)),_0x480255;

},_0x3c00c1['prototype']['finally']=_0x2864ea,_0x3c00c1['all']=function(_0x4e8415){
return new _0x3c00c1(function(_0x3fb737,_0x5e089c){
function _0x25e0bd(_0x4b9c64,_0x5ddae1){
try{
if(_0x5ddae1&&('object'==typeof _0x5ddae1||'function'==typeof _0x5ddae1)){
var _0x121e49=_0x5ddae1['then'];
if('function'==typeof _0x121e49)return void _0x121e49['call'](_0x5ddae1,function(_0x5ec2ff){
_0x25e0bd(_0x4b9c64,_0x5ec2ff);

},_0x5e089c);

}_0x416190[_0x4b9c64]=_0x5ddae1,0x0==--_0x53dc67&&_0x3fb737(_0x416190);

}catch(_0x42648e){
_0x5e089c(_0x42648e);

}
}if(!_0x4e8415||'undefined'==typeof _0x4e8415['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x416190=Array['prototype']['slice']['call'](_0x4e8415);
if(0x0===_0x416190['length'])return _0x3fb737([]);
for(var _0x53dc67=_0x416190['length'],_0x1381ba=0x0;
_0x416190['length']>_0x1381ba;
_0x1381ba++)_0x25e0bd(_0x1381ba,_0x416190[_0x1381ba]);

});

},_0x3c00c1['resolve']=function(_0x29c0a6){
return _0x29c0a6&&'object'==typeof _0x29c0a6&&_0x29c0a6['constructor']===_0x3c00c1?_0x29c0a6:new _0x3c00c1(function(_0x1a09d0){
_0x1a09d0(_0x29c0a6);

});

},_0x3c00c1['reject']=function(_0x3cadf5){
return new _0x3c00c1(function(_0x4a681c,_0x38850f){
_0x38850f(_0x3cadf5);

});

},_0x3c00c1['race']=function(_0x33de64){
return new _0x3c00c1(function(_0x27e12a,_0x28e2ab){
for(var _0xfdbf9b=0x0,_0x1e5b84=_0x33de64['length'];
_0x1e5b84>_0xfdbf9b;
_0xfdbf9b++)_0x33de64[_0xfdbf9b]['then'](_0x27e12a,_0x28e2ab);

});

},_0x3c00c1['_immediateFn']='function'==typeof setImmediate&&function(_0x513f03){
setImmediate(_0x513f03);

}||function(_0x716127){
_0x388c4b(_0x716127,0x0);

},_0x3c00c1['_unhandledRejectionFn']=function(_0x48cb18){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x48cb18);

};
var _0x563f95=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x563f95?_0x563f95['Promise']['prototype']['finally']||(_0x563f95['Promise']['prototype']['finally']=_0x2864ea):_0x563f95['Promise']=_0x3c00c1;

}),(function(){
function _0x3c74c3(_0x36fb56,_0x32a098){
document['addEventListener']?_0x36fb56['addEventListener']('scroll',_0x32a098,!0x1):_0x36fb56['attachEvent']('scroll',_0x32a098);

}function _0x4510a4(_0x5c3a3c){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x5c3a3c)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x281f9e(_0x5cfbdd,_0x54d90a){
_0x5cfbdd['a']['style']['cssText']='max-width:none;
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
font:'+_0x54d90a+';
';

}function _0x3088f3(_0x2125cd){
var _0x3b1e27=_0x2125cd['a']['offsetWidth'],_0x347b55=_0x3b1e27+0x64;
return _0x2125cd['f']['style']['width']=_0x347b55+'px',_0x2125cd['c']['scrollLeft']=_0x347b55,_0x2125cd['b']['scrollLeft']=_0x2125cd['b']['scrollWidth']+0x64,_0x2125cd['g']!==_0x3b1e27?(_0x2125cd['g']=_0x3b1e27,!0x0):!0x1;

}function _0x346a37(_0x3f09a8,_0x8187ac){
function _0x1545fb(){
var _0x15b0ed=_0x4ba7fc;
_0x3088f3(_0x15b0ed)&&_0x15b0ed['a']['parentNode']&&_0x8187ac(_0x15b0ed['g']);

}var _0x4ba7fc=_0x3f09a8;
_0x3c74c3(_0x3f09a8['b'],_0x1545fb),_0x3c74c3(_0x3f09a8['c'],_0x1545fb),_0x3088f3(_0x3f09a8);

}function _0x168689(_0x4972e1,_0x2a8187){
var _0x5cb972=_0x2a8187||{

};
this['family']=_0x4972e1,this['style']=_0x5cb972['style']||'normal',this['weight']=_0x5cb972['weight']||'normal',this['stretch']=_0x5cb972['stretch']||'normal';

}function _0x3035c0(){
return null===_0x86a276&&(_0x86a276=!!document['fonts']),_0x86a276;

}function _0xa9ce85(){
if(null===_0xd21ccc){
var _0x541442=document['createElement']('div');
try{
_0x541442['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x169865){

}_0xd21ccc=''!==_0x541442['style']['font'];

}return _0xd21ccc;

}function _0x198b5d(_0x59340a,_0x22cfa2){
return[_0x59340a['style'],_0x59340a['weight'],_0xa9ce85()?_0x59340a['stretch']:'','100px',_0x22cfa2]['join']('\x20');

}var _0x57dc85=null,_0x3b4fa1=null,_0xd21ccc=null,_0x86a276=null;
_0x168689['prototype']['load']=function(_0xa5e6e8,_0x5b1f07){
var _0xb05789=this,_0x320c6e=_0xa5e6e8||'BESbswy',_0x2cda2c=0x0,_0x5d7fa7=_0x5b1f07||0xbb8,_0x109bcc=new Date()['getTime']();
return new Promise(function(_0x5cb4b8,_0x385e4d){
var _0x34775f;
if(_0x34775f=_0x3035c0())null===_0x3b4fa1&&(_0x3035c0()&&/Apple/['test'](window['navigator']['vendor'])?(_0x34775f=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x3b4fa1=!!_0x34775f&&0x25b>parseInt(_0x34775f[0x1],0xa)):_0x3b4fa1=!0x1),_0x34775f=!_0x3b4fa1;
if(_0x34775f){
_0x34775f=new Promise(function(_0x58eb91,_0x4cc10c){
function _0x34d44e(){
new Date()['getTime']()-_0x109bcc>=_0x5d7fa7?_0x4cc10c(Error(''+_0x5d7fa7+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x198b5d(_0xb05789,'\x22'+_0xb05789['family']+'\x22'),_0x320c6e)['then'](function(_0x2c4c09){
0x1<=_0x2c4c09['length']?_0x58eb91():setTimeout(_0x34d44e,0x19);

},_0x4cc10c);

}_0x34d44e();

});
var _0x5b3159=new Promise(function(_0x5d1b4a,_0x59083f){
_0x2cda2c=setTimeout(function(){
_0x59083f(Error(''+_0x5d7fa7+'ms\x20timeout\x20exceeded'));

},_0x5d7fa7);

});
Promise['race']([_0x5b3159,_0x34775f])['then'](function(){
clearTimeout(_0x2cda2c),_0x5cb4b8(_0xb05789);

},_0x385e4d);

}else{
var _0x1efa28=function(){
function _0x4f3ec5(){
var _0x43fdb4;
if(_0x43fdb4=-0x1!=_0x695f26&&-0x1!=_0x15da05||-0x1!=_0x695f26&&-0x1!=_0x594713||-0x1!=_0x15da05&&-0x1!=_0x594713)(_0x43fdb4=_0x695f26!=_0x15da05&&_0x695f26!=_0x594713&&_0x15da05!=_0x594713)||(null===_0x57dc85&&(_0x43fdb4=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x57dc85=!!_0x43fdb4&&(0x218>parseInt(_0x43fdb4[0x1],0xa)||0x218===parseInt(_0x43fdb4[0x1],0xa)&&0xb>=parseInt(_0x43fdb4[0x2],0xa))),_0x43fdb4=_0x57dc85&&(_0x695f26==_0x44afff&&_0x15da05==_0x44afff&&_0x594713==_0x44afff||_0x695f26==_0x4b7295&&_0x15da05==_0x4b7295&&_0x594713==_0x4b7295||_0x695f26==_0x39a8b7&&_0x15da05==_0x39a8b7&&_0x594713==_0x39a8b7)),_0x43fdb4=!_0x43fdb4;
_0x43fdb4&&(_0x18d358['parentNode']&&_0x18d358['parentNode']['removeChild'](_0x18d358),clearTimeout(_0x2cda2c),_0x5cb4b8(_0xb05789));

}function _0x1f6f47(){
if(new Date()['getTime']()-_0x109bcc>=_0x5d7fa7)_0x18d358['parentNode']&&_0x18d358['parentNode']['removeChild'](_0x18d358),_0x385e4d(Error(''+_0x5d7fa7+'ms\x20timeout\x20exceeded'));
else{
var _0x560d78=document['hidden'];
if(!0x0===_0x560d78||void 0x0===_0x560d78)_0x695f26=_0x5a07d8['a']['offsetWidth'],_0x15da05=_0x961d0d['a']['offsetWidth'],_0x594713=_0x259a7a['a']['offsetWidth'],_0x4f3ec5();
_0x2cda2c=setTimeout(_0x1f6f47,0x32);

}
}var _0x5a07d8=new _0x4510a4(_0x320c6e),_0x961d0d=new _0x4510a4(_0x320c6e),_0x259a7a=new _0x4510a4(_0x320c6e),_0x695f26=-0x1,_0x15da05=-0x1,_0x594713=-0x1,_0x44afff=-0x1,_0x4b7295=-0x1,_0x39a8b7=-0x1,_0x18d358=document['createElement']('div');
_0x18d358['dir']='ltr',_0x281f9e(_0x5a07d8,_0x198b5d(_0xb05789,'sans-serif')),_0x281f9e(_0x961d0d,_0x198b5d(_0xb05789,'serif')),_0x281f9e(_0x259a7a,_0x198b5d(_0xb05789,'monospace')),_0x18d358['appendChild'](_0x5a07d8['a']),_0x18d358['appendChild'](_0x961d0d['a']),_0x18d358['appendChild'](_0x259a7a['a']),document['body']['appendChild'](_0x18d358),_0x44afff=_0x5a07d8['a']['offsetWidth'],_0x4b7295=_0x961d0d['a']['offsetWidth'],_0x39a8b7=_0x259a7a['a']['offsetWidth'],_0x1f6f47(),_0x346a37(_0x5a07d8,function(_0x2b6571){
_0x695f26=_0x2b6571,_0x4f3ec5();

}),_0x281f9e(_0x5a07d8,_0x198b5d(_0xb05789,'\x22'+_0xb05789['family']+'\x22,sans-serif')),_0x346a37(_0x961d0d,function(_0x37d252){
_0x15da05=_0x37d252,_0x4f3ec5();

}),_0x281f9e(_0x961d0d,_0x198b5d(_0xb05789,'\x22'+_0xb05789['family']+'\x22,serif')),_0x346a37(_0x259a7a,function(_0x38852b){
_0x594713=_0x38852b,_0x4f3ec5();

}),_0x281f9e(_0x259a7a,_0x198b5d(_0xb05789,'\x22'+_0xb05789['family']+'\x22,monospace'));

};
document['body']?_0x1efa28():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x408dcb(){
document['removeEventListener']('DOMContentLoaded',_0x408dcb),_0x1efa28();

}):document['attachEvent']('onreadystatechange',function _0x30f4cf(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x30f4cf),_0x1efa28();

});

}
});

},'object'===typeof module?module['exports']=_0x168689:(window['FontFaceObserver']=_0x168689,window['FontFaceObserver']['prototype']['load']=_0x168689['prototype']['load']);

}()),function(_0x320c1b){
Number['prototype']['map']=function(_0x345325,_0x477415,_0x39b2ad,_0x9d02e4){
return _0x39b2ad+(_0x9d02e4-_0x39b2ad)*((this-_0x345325)/(_0x477415-_0x345325));

},Number['prototype']['limit']=function(_0x33f801,_0x49b095){
return Math['min'](_0x49b095,Math['max'](_0x33f801,this));

},Number['prototype']['round']=function(_0x1237b7){
return _0x1237b7=Math['pow'](0xa,_0x1237b7||0x0),Math['round'](this*_0x1237b7)/_0x1237b7;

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
'value':function(_0x2285c1){
for(var _0x2b08d9=this['length'];
_0x2b08d9--;
)this[_0x2b08d9]===_0x2285c1&&this['splice'](_0x2b08d9,0x1);
return this;

}
}),Object['defineProperty'](Array['prototype'],'random',{
'value':function(){
return this[Math['floor'](Math['random']()*this['length'])];

}
}),Function['prototype']['bind']=Function['prototype']['bind']||function(_0xf1c968){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x5139ef=Array['prototype']['slice']['call'](arguments,0x1),_0x2692ab=this,_0x3c36c4=function(){

},_0x3fa1f8=function(){
return _0x2692ab['apply'](this instanceof _0x3c36c4&&_0xf1c968?this:_0xf1c968,_0x5139ef['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x3c36c4['prototype']=this['prototype'],_0x3fa1f8['prototype']=new _0x3c36c4(),_0x3fa1f8;

},_0x320c1b['ig']={
'game':null,'debug':null,'version':'1.24','global':_0x320c1b,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x320c1b['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x2e1163){
return'#'==_0x2e1163['charAt'](0x0)?document['getElementById'](_0x2e1163['substr'](0x1)):document['getElementsByTagName'](_0x2e1163);

},'$new':function(_0x2815a7){
return document['createElement'](_0x2815a7);

},'copy':function(_0x1d4776){
if(!_0x1d4776||'object'!=typeof _0x1d4776||_0x1d4776 instanceof HTMLElement||_0x1d4776 instanceof ig['Class'])return _0x1d4776;
if(_0x1d4776 instanceof Array){
for(var _0x3024cf=[],_0x49989d=0x0,_0x4f4456=_0x1d4776['length'];
_0x49989d<_0x4f4456;
_0x49989d++)_0x3024cf[_0x49989d]=ig['copy'](_0x1d4776[_0x49989d]);

}else{
for(_0x49989d in(_0x3024cf={

},_0x1d4776))_0x3024cf[_0x49989d]=ig['copy'](_0x1d4776[_0x49989d]);

}return _0x3024cf;

},'merge':function(_0x5ac1ee,_0x36e5cd){
for(var _0xd73115 in _0x36e5cd){
var _0x50ad69=_0x36e5cd[_0xd73115];
if('object'!=typeof _0x50ad69||_0x50ad69 instanceof HTMLElement||_0x50ad69 instanceof ig['Class']||null===_0x50ad69)_0x5ac1ee[_0xd73115]=_0x50ad69;
else{
if(!_0x5ac1ee[_0xd73115]||'object'!=typeof _0x5ac1ee[_0xd73115])_0x5ac1ee[_0xd73115]=_0x50ad69 instanceof Array?[]:{

};
ig['merge'](_0x5ac1ee[_0xd73115],_0x50ad69);

}
}return _0x5ac1ee;

},'ksort':function(_0x58654e){
if(!_0x58654e||'object'!=typeof _0x58654e)return[];
var _0x539ef1=[],_0x306cf8=[],_0x422c59;
for(_0x422c59 in _0x58654e)_0x539ef1['push'](_0x422c59);
_0x539ef1['sort']();
for(_0x422c59=0x0;
_0x422c59<_0x539ef1['length'];
_0x422c59++)_0x306cf8['push'](_0x58654e[_0x539ef1[_0x422c59]]);
return _0x306cf8;

},'setVendorAttribute':function(_0x867e4f,_0x3fd63b,_0x16bbe1){
var _0x903fd8=_0x3fd63b['charAt'](0x0)['toUpperCase']()+_0x3fd63b['substr'](0x1);
_0x867e4f[_0x3fd63b]=_0x867e4f['ms'+_0x903fd8]=_0x867e4f['moz'+_0x903fd8]=_0x867e4f['webkit'+_0x903fd8]=_0x867e4f['o'+_0x903fd8]=_0x16bbe1;

},'getVendorAttribute':function(_0x5af096,_0x13863e){
var _0x5de5f8=_0x13863e['charAt'](0x0)['toUpperCase']()+_0x13863e['substr'](0x1);
return _0x5af096[_0x13863e]||_0x5af096['ms'+_0x5de5f8]||_0x5af096['moz'+_0x5de5f8]||_0x5af096['webkit'+_0x5de5f8]||_0x5af096['o'+_0x5de5f8];

},'normalizeVendorAttribute':function(_0x23e1f8,_0x486785){
var _0x56a8c7=ig['getVendorAttribute'](_0x23e1f8,_0x486785);
!_0x23e1f8[_0x486785]&&_0x56a8c7&&(_0x23e1f8[_0x486785]=_0x56a8c7);

},'getImagePixels':function(_0xc0e6c8,_0x59f8a6,_0x1266cb,_0x4e0e83,_0x181aa7){
var _0x244cf3=ig['$new']('canvas');
_0x244cf3['width']=_0xc0e6c8['width'],_0x244cf3['height']=_0xc0e6c8['height'];
var _0x1c448c=_0x244cf3['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x244cf3,_0x1c448c);
var _0x2856f1=ig['getVendorAttribute'](_0x1c448c,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x1c448c,'getImageDataHD');
var _0x32910b=_0xc0e6c8['width']/_0x2856f1,_0x4a950a=_0xc0e6c8['height']/_0x2856f1;
return _0x244cf3['width']=Math['ceil'](_0x32910b),_0x244cf3['height']=Math['ceil'](_0x4a950a),_0x1c448c['drawImage'](_0xc0e6c8,0x0,0x0,_0x32910b,_0x4a950a),0x1===_0x2856f1?_0x1c448c['getImageData'](_0x59f8a6,_0x1266cb,_0x4e0e83,_0x181aa7):_0x1c448c['getImageDataHD'](_0x59f8a6,_0x1266cb,_0x4e0e83,_0x181aa7);

},'module':function(_0x1674a0){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x1674a0]&&ig['modules'][_0x1674a0]['body'])throw'Module\x20\x27'+_0x1674a0+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x1674a0,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x1674a0]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x5643d2){
ig['_current']['body']=_0x5643d2,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x3dd44e){
ig['resources']['push'](_0x3dd44e);

},'setNocache':function(_0x1efc66){
ig['nocache']=_0x1efc66?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x2a51eb,_0x32dbce){
ig['modules'][_0x2a51eb]={
'name':_0x2a51eb,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0xbbe23a=ig['prefix']+ig['lib']+_0x2a51eb['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x2b32b8=ig['$new']('script');
_0x2b32b8['type']='text/javascript',_0x2b32b8['src']=_0xbbe23a,_0x2b32b8['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x2b32b8['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x2a51eb+'\x20at\x20'+_0xbbe23a+'\x20required\x20from\x20'+_0x32dbce;

},ig['$']('head')[0x0]['appendChild'](_0x2b32b8);

},'_execModules':function(){
for(var _0x5eb6e0=!0x1,_0x52b12d=0x0;
_0x52b12d<ig['_loadQueue']['length'];
_0x52b12d++){
for(var _0x323299=ig['_loadQueue'][_0x52b12d],_0x23bf81=!0x0,_0x26b7cb=0x0;
_0x26b7cb<_0x323299['requires']['length'];
_0x26b7cb++){
var _0x91d9af=_0x323299['requires'][_0x26b7cb];
ig['modules'][_0x91d9af]?ig['modules'][_0x91d9af]['loaded']||(_0x23bf81=!0x1):(_0x23bf81=!0x1,ig['_loadScript'](_0x91d9af,_0x323299['name']));

}_0x23bf81&&_0x323299['body']&&(ig['_loadQueue']['splice'](_0x52b12d,0x1),_0x323299['loaded']=!0x0,_0x323299['body'](),_0x5eb6e0=!0x0,_0x52b12d--);

}if(_0x5eb6e0)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x5eb6e0=[];
for(_0x52b12d=0x0;
_0x52b12d<ig['_loadQueue']['length'];
_0x52b12d++){
_0x23bf81=[],_0x91d9af=ig['_loadQueue'][_0x52b12d]['requires'];
for(_0x26b7cb=0x0;
_0x26b7cb<_0x91d9af['length'];
_0x26b7cb++)_0x323299=ig['modules'][_0x91d9af[_0x26b7cb]],(!_0x323299||!_0x323299['loaded'])&&_0x23bf81['push'](_0x91d9af[_0x26b7cb]);
_0x5eb6e0['push'](ig['_loadQueue'][_0x52b12d]['name']+'\x20(requires:\x20'+_0x23bf81['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x5eb6e0['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x320c1b['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x320c1b['innerWidth'],'height':_0x320c1b['innerHeight']
},ig['ua']['screen']={
'width':_0x320c1b['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x320c1b['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone|iPod/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['winPhone']||/mobile/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x320c1b||_0x320c1b['navigator']['msMaxTouchPoints'];

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x320c1b['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x320c1b,'requestAnimationFrame');
if(_0x320c1b['requestAnimationFrame']){
var _0x220591=0x1,_0x4b4f1a={

};
_0x320c1b['ig']['setAnimation']=function(_0x2b738f){
var _0x5b5f8a=_0x220591++;
_0x4b4f1a[_0x5b5f8a]=!0x0;
var _0x127e24=function(){
_0x4b4f1a[_0x5b5f8a]&&(_0x320c1b['requestAnimationFrame'](_0x127e24),_0x2b738f());

};
return _0x320c1b['requestAnimationFrame'](_0x127e24),_0x5b5f8a;

},_0x320c1b['ig']['clearAnimation']=function(_0x2a4422){
delete _0x4b4f1a[_0x2a4422];

};

}else _0x320c1b['ig']['setAnimation']=function(_0x14418b){
return _0x320c1b['setInterval'](_0x14418b,0x3e8/0x3c);

},_0x320c1b['ig']['clearAnimation']=function(_0x4a3d0a){
_0x320c1b['clearInterval'](_0x4a3d0a);

};
var _0xd510e5=!0x1,_0x30f679=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x5f2f2f=0x0;
_0x320c1b['ig']['Class']=function(){

};
var _0x76e3b7=function(_0x13200a){
var _0x8825fb=this['prototype'],_0x5c7860={

},_0x8b46d2;
for(_0x8b46d2 in _0x13200a)'function'==typeof _0x13200a[_0x8b46d2]&&'function'==typeof _0x8825fb[_0x8b46d2]&&_0x30f679['test'](_0x13200a[_0x8b46d2])?(_0x5c7860[_0x8b46d2]=_0x8825fb[_0x8b46d2],_0x8825fb[_0x8b46d2]=function(_0x5ee240,_0x1085d2){
return function(){
var _0x578eab=this['parent'];
this['parent']=_0x5c7860[_0x5ee240];
var _0x427862=_0x1085d2['apply'](this,arguments);
return this['parent']=_0x578eab,_0x427862;

};

}(_0x8b46d2,_0x13200a[_0x8b46d2])):_0x8825fb[_0x8b46d2]=_0x13200a[_0x8b46d2];

};
_0x320c1b['ig']['Class']['extend']=function(_0x2e49b9){
function _0x27c053(){
if(!_0xd510e5){
if(this['staticInstantiate']){
var _0x4909af=this['staticInstantiate']['apply'](this,arguments);
if(_0x4909af)return _0x4909af;

}for(var _0x4e5d28 in this)'object'==typeof this[_0x4e5d28]&&(this[_0x4e5d28]=ig['copy'](this[_0x4e5d28]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x29f5ce=this['prototype'];
_0xd510e5=!0x0;
var _0x5d137d=new this();
_0xd510e5=!0x1;
for(var _0x2db60e in _0x2e49b9)_0x5d137d[_0x2db60e]='function'==typeof _0x2e49b9[_0x2db60e]&&'function'==typeof _0x29f5ce[_0x2db60e]&&_0x30f679['test'](_0x2e49b9[_0x2db60e])?function(_0x531ead,_0xe5438c){
return function(){
var _0xd4365b=this['parent'];
this['parent']=_0x29f5ce[_0x531ead];
var _0x5b5ed8=_0xe5438c['apply'](this,arguments);
return this['parent']=_0xd4365b,_0x5b5ed8;

};

}(_0x2db60e,_0x2e49b9[_0x2db60e]):_0x2e49b9[_0x2db60e];
return _0x27c053['prototype']=_0x5d137d,_0x27c053['prototype']['constructor']=_0x27c053,_0x27c053['extend']=_0x320c1b['ig']['Class']['extend'],_0x27c053['inject']=_0x76e3b7,_0x27c053['classId']=_0x5d137d['classId']=++_0x5f2f2f,_0x27c053;

},_0x320c1b['ImpactMixin']&&ig['merge'](ig,_0x320c1b['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x68242){
return ig['Image']['cache'][_0x68242]||null;

},'init':function(_0x4284f2){
this['path']=_0x4284f2,this['load']();

},'load':function(_0x63b7fb){
this['loaded']?_0x63b7fb&&_0x63b7fb(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x63b7fb||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x2c44cf){
var _0x550131=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x498722=this['width']*_0x2c44cf,_0x360446=this['height']*_0x2c44cf,_0x10f762=ig['$new']('canvas');
_0x10f762['width']=_0x498722,_0x10f762['height']=_0x360446;
for(var _0x1d3493=_0x10f762['getContext']('2d'),_0x1fa77b=_0x1d3493['getImageData'](0x0,0x0,_0x498722,_0x360446),_0x5a30bf=0x0;
_0x5a30bf<_0x360446;
_0x5a30bf++)for(var _0x5994a7=0x0;
_0x5994a7<_0x498722;
_0x5994a7++){
var _0x1a88ad=0x4*(Math['floor'](_0x5a30bf/_0x2c44cf)*this['width']+Math['floor'](_0x5994a7/_0x2c44cf)),_0x5b800f=0x4*(_0x5a30bf*_0x498722+_0x5994a7);
_0x1fa77b['data'][_0x5b800f]=_0x550131['data'][_0x1a88ad],_0x1fa77b['data'][_0x5b800f+0x1]=_0x550131['data'][_0x1a88ad+0x1],_0x1fa77b['data'][_0x5b800f+0x2]=_0x550131['data'][_0x1a88ad+0x2],_0x1fa77b['data'][_0x5b800f+0x3]=_0x550131['data'][_0x1a88ad+0x3];

}_0x1d3493['putImageData'](_0x1fa77b,0x0,0x0),this['data']=_0x10f762;

},'draw':function(_0x4336a1,_0x1ee506,_0x1c9fac,_0x1d9e04,_0x5aa4c8,_0x3bcc5a){
if(this['loaded']){
var _0x26ac62=ig['system']['scale'];
_0x5aa4c8=(_0x5aa4c8?_0x5aa4c8:this['width'])*_0x26ac62,_0x3bcc5a=(_0x3bcc5a?_0x3bcc5a:this['height'])*_0x26ac62,ig['system']['context']['drawImage'](this['data'],_0x1c9fac?_0x1c9fac*_0x26ac62:0x0,_0x1d9e04?_0x1d9e04*_0x26ac62:0x0,_0x5aa4c8,_0x3bcc5a,ig['system']['getDrawPos'](_0x4336a1),ig['system']['getDrawPos'](_0x1ee506),_0x5aa4c8,_0x3bcc5a),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x45b8da,_0x5c6fa5,_0x108809,_0x266b7c,_0x139254,_0x18f892,_0x1a4fda){
_0x139254=_0x139254?_0x139254:_0x266b7c;
if(this['loaded']&&!(_0x266b7c>this['width']||_0x139254>this['height'])){
var _0x39035=ig['system']['scale'],_0x5ed568=Math['floor'](_0x266b7c*_0x39035),_0x176e46=Math['floor'](_0x139254*_0x39035),_0x467295=_0x18f892?-0x1:0x1,_0x5071f0=_0x1a4fda?-0x1:0x1;
if(_0x18f892||_0x1a4fda)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x467295,_0x5071f0);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x108809*_0x266b7c)%this['width']*_0x39035,Math['floor'](_0x108809*_0x266b7c/this['width'])*_0x139254*_0x39035,_0x5ed568,_0x176e46,ig['system']['getDrawPos'](_0x45b8da)*_0x467295-(_0x18f892?_0x5ed568:0x0),ig['system']['getDrawPos'](_0x5c6fa5)*_0x5071f0-(_0x1a4fda?_0x176e46:0x0),_0x5ed568,_0x176e46),(_0x18f892||_0x1a4fda)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x2fcdd2 in ig['Image']['cache'])ig['Image']['cache'][_0x2fcdd2]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x39eb02){
this['_loadMetrics'](this['data']),this['parent'](_0x39eb02),this['height']-=0x2;

},'widthForString':function(_0xb8cade){
if(-0x1!==_0xb8cade['indexOf']('\x0a')){
_0xb8cade=_0xb8cade['split']('\x0a');
for(var _0x1c181b=0x0,_0x11358d=0x0;
_0x11358d<_0xb8cade['length'];
_0x11358d++)_0x1c181b=Math['max'](_0x1c181b,this['_widthForLine'](_0xb8cade[_0x11358d]));
return _0x1c181b;

}return this['_widthForLine'](_0xb8cade);

},'_widthForLine':function(_0x27f1b9){
for(var _0x3cff24=0x0,_0x106b38=0x0;
_0x106b38<_0x27f1b9['length'];
_0x106b38++)_0x3cff24+=this['widthMap'][_0x27f1b9['charCodeAt'](_0x106b38)-this['firstChar']];
return 0x0<_0x27f1b9['length']&&(_0x3cff24+=this['letterSpacing']*(_0x27f1b9['length']-0x1)),_0x3cff24;

},'heightForString':function(_0x5eb981){
return _0x5eb981['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x1f36b5,_0x4c4e92,_0x21bc49,_0x4681ea){
'string'!=typeof _0x1f36b5&&(_0x1f36b5=_0x1f36b5['toString']());
if(-0x1!==_0x1f36b5['indexOf']('\x0a')){
_0x1f36b5=_0x1f36b5['split']('\x0a');
for(var _0x28ca31=this['height']+this['lineSpacing'],_0x45add8=0x0;
_0x45add8<_0x1f36b5['length'];
_0x45add8++)this['draw'](_0x1f36b5[_0x45add8],_0x4c4e92,_0x21bc49+_0x45add8*_0x28ca31,_0x4681ea);

}else{
if(_0x4681ea==ig['Font']['ALIGN']['RIGHT']||_0x4681ea==ig['Font']['ALIGN']['CENTER'])_0x45add8=this['_widthForLine'](_0x1f36b5),_0x4c4e92-=_0x4681ea==ig['Font']['ALIGN']['CENTER']?_0x45add8/0x2:_0x45add8;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x45add8=0x0;
_0x45add8<_0x1f36b5['length'];
_0x45add8++)_0x4681ea=_0x1f36b5['charCodeAt'](_0x45add8),_0x4c4e92+=this['_drawChar'](_0x4681ea-this['firstChar'],_0x4c4e92,_0x21bc49);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x1f36b5['length'];

}
},'_drawChar':function(_0xd43d8d,_0x6a90df,_0x37593b){
if(!this['loaded']||0x0>_0xd43d8d||_0xd43d8d>=this['indices']['length'])return 0x0;
var _0x5355d0=ig['system']['scale'],_0x3b8057=this['widthMap'][_0xd43d8d]*_0x5355d0,_0x1bb502=this['height']*_0x5355d0;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0xd43d8d]*_0x5355d0,0x0,_0x3b8057,_0x1bb502,ig['system']['getDrawPos'](_0x6a90df),ig['system']['getDrawPos'](_0x37593b),_0x3b8057,_0x1bb502),this['widthMap'][_0xd43d8d]+this['letterSpacing'];

},'_loadMetrics':function(_0xc413f9){
this['widthMap']=[],this['indices']=[];
for(var _0x3d7a83=ig['getImagePixels'](_0xc413f9,0x0,_0xc413f9['height']-0x1,_0xc413f9['width'],0x1),_0x25ad94=0x0,_0x5d4eae=0x0;
_0x5d4eae<_0xc413f9['width'];
_0x5d4eae++){
var _0x52ddea=0x4*_0x5d4eae+0x3;
0x7f<_0x3d7a83['data'][_0x52ddea]?_0x25ad94++:0x80>_0x3d7a83['data'][_0x52ddea]&&_0x25ad94&&(this['widthMap']['push'](_0x25ad94),this['indices']['push'](_0x5d4eae-_0x25ad94),_0x25ad94=0x0);

}this['widthMap']['push'](_0x25ad94),this['indices']['push'](_0x5d4eae-_0x25ad94);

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
for(var _0x6b2940=new Audio(),_0x15b3ab=0x0;
_0x15b3ab<ig['Sound']['use']['length'];
_0x15b3ab++){
var _0xe65413=ig['Sound']['use'][_0x15b3ab];
if(_0x6b2940['canPlayType'](_0xe65413['mime'])){
this['format']=_0xe65413;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1),ig['Sound']['enabled']&&ig['Sound']['useWebAudio']&&(this['audioContext']=new AudioContext(),this['boundWebAudioUnlock']=this['unlockWebAudio']['bind'](this),ig['system']['canvas']['addEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1));

}
},'unlockWebAudio':function(){
ig['system']['canvas']['removeEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['removeEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1);
var _0x151838=this['audioContext']['createBuffer'](0x1,0x1,0x5622),_0x374229=this['audioContext']['createBufferSource']();
_0x374229['buffer']=_0x151838,_0x374229['connect'](this['audioContext']['destination']),_0x374229['start'](0x0);

},'load':function(_0x266530,_0x5c97dc,_0x5459d5){
return _0x5c97dc&&ig['Sound']['useWebAudio']?this['loadWebAudio'](_0x266530,_0x5c97dc,_0x5459d5):this['loadHTML5Audio'](_0x266530,_0x5c97dc,_0x5459d5);

},'loadWebAudio':function(_0x2ec951,_0x3eab6c,_0x102685){
_0x3eab6c=ig['prefix']+_0x2ec951['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x2ec951])return this['clips'][_0x2ec951];
var _0x232d0e=new ig['Sound']['WebAudioSource']();
this['clips'][_0x2ec951]=_0x232d0e;
var _0x28730a=new XMLHttpRequest();
_0x28730a['open']('GET',_0x3eab6c,!0x0),_0x28730a['responseType']='arraybuffer';
var _0x40475e=this;
return _0x28730a['onload']=function(_0xb575ea){
_0x40475e['audioContext']['decodeAudioData'](_0x28730a['response'],function(_0xa1434b){
_0x232d0e['buffer']=_0xa1434b,_0x102685&&_0x102685(_0x2ec951,!0x0,_0xb575ea);

},function(_0x24c316){
_0x102685&&_0x102685(_0x2ec951,!0x1,_0x24c316);

});

},_0x28730a['onerror']=function(_0x40efda){
_0x102685&&_0x102685(_0x2ec951,!0x1,_0x40efda);

},_0x28730a['send'](),_0x232d0e;

},'loadHTML5Audio':function(_0x1eede1,_0x451ce6,_0x45baa9){
var _0x2d081a=ig['prefix']+_0x1eede1['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x1eede1]){
if(this['clips'][_0x1eede1]instanceof ig['Sound']['WebAudioSource'])return this['clips'][_0x1eede1];
if(_0x451ce6&&this['clips'][_0x1eede1]['length']<ig['Sound']['channels'])for(_0x451ce6=this['clips'][_0x1eede1]['length'];
_0x451ce6<ig['Sound']['channels'];
_0x451ce6++){
var _0x4cd017=new Audio(_0x2d081a);
_0x4cd017['load'](),this['clips'][_0x1eede1]['push'](_0x4cd017);

}return this['clips'][_0x1eede1][0x0];

}var _0x7a69e0=new Audio(_0x2d081a);
_0x45baa9&&(ig['ua']['mobile']?setTimeout(function(){
_0x45baa9(_0x1eede1,!0x0,null);

},0x0):(_0x7a69e0['addEventListener']('canplaythrough',function _0x5a35f2(_0x41c133){
_0x7a69e0['removeEventListener']('canplaythrough',_0x5a35f2,!0x1),_0x45baa9(_0x1eede1,!0x0,_0x41c133);

},!0x1),_0x7a69e0['addEventListener']('error',function(_0x39a15f){
_0x45baa9(_0x1eede1,!0x1,_0x39a15f);

},!0x1))),_0x7a69e0['preload']='auto',_0x7a69e0['load'](),this['clips'][_0x1eede1]=[_0x7a69e0];
if(_0x451ce6){
for(_0x451ce6=0x1;
_0x451ce6<ig['Sound']['channels'];
_0x451ce6++)_0x4cd017=new Audio(_0x2d081a),_0x4cd017['load'](),this['clips'][_0x1eede1]['push'](_0x4cd017);

}return _0x7a69e0;

},'get':function(_0x10d203){
if((_0x10d203=this['clips'][_0x10d203])&&_0x10d203 instanceof ig['Sound']['WebAudioSource'])return _0x10d203;
for(var _0x1d466e=0x0,_0x4836fc;
_0x4836fc=_0x10d203[_0x1d466e++];
)if(_0x4836fc['paused']||_0x4836fc['ended'])return _0x4836fc['ended']&&(_0x4836fc['currentTime']=0x0),_0x4836fc;
return _0x10d203[0x0]['pause'](),_0x10d203[0x0]['currentTime']=0x0,_0x10d203[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
});

},'add':function(_0x43c845,_0x552534){
if(ig['Sound']['enabled']){
var _0x4c8288=_0x43c845 instanceof ig['Sound']?_0x43c845['path']:_0x43c845,_0x1c52a2=ig['soundManager']['load'](_0x4c8288,!0x1);
if(_0x1c52a2 instanceof ig['Sound']['WebAudioSource'])throw ig['system']['stopRunLoop'](),'Sound\x20\x27'+_0x4c8288+'\x27\x20loaded\x20as\x20Multichannel\x20but\x20used\x20for\x20Music.\x20Set\x20the\x20multiChannel\x20param\x20to\x20false\x20when\x20loading,\x20e.g.:\x20new\x20ig.Sound(path,\x20false)';
_0x1c52a2['loop']=this['_loop'],_0x1c52a2['volume']=this['_volume'],_0x1c52a2['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x1c52a2),_0x552534&&(this['namedTracks'][_0x552534]=_0x1c52a2),this['currentTrack']||(this['currentTrack']=_0x1c52a2);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0xaeef01){
if(_0xaeef01&&this['namedTracks'][_0xaeef01])_0xaeef01=this['namedTracks'][_0xaeef01],_0xaeef01!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0xaeef01);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x36be80){
this['_loop']=_0x36be80;
for(var _0xef86d9 in this['tracks'])this['tracks'][_0xef86d9]['loop']=_0x36be80;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x536104){
this['_volume']=_0x536104['limit'](0x0,0x1);
for(var _0xa89b1b in this['tracks'])this['tracks'][_0xa89b1b]['volume']=this['_volume'];

},'fadeOut':function(_0x1207ab){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['_fadeTimer']=new ig['Timer'](_0x1207ab),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x3a47c4=this['_fadeTimer']['delta']()['map'](-this['_fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x3a47c4?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x3a47c4;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'_loop':!0x1,'init':function(_0x419939,_0x6ba77f){
this['path']=_0x419939,this['multiChannel']=!0x1!==_0x6ba77f,Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
}),this['load']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x13040b){
this['_loop']=_0x13040b,this['currentClip']&&(this['currentClip']['loop']=_0x13040b);

},'load':function(_0x1f7cc9){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x1f7cc9):ig['addResource'](this):_0x1f7cc9&&_0x1f7cc9(this['path'],!0x0);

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
var _0x5a271f=ig['soundManager']['audioContext']['createBufferSource']();
_0x5a271f['buffer']=this['buffer'],_0x5a271f['connect'](this['gain']),_0x5a271f['loop']=this['_loop'];
var _0x26eaa8=this;
this['sources']['push'](_0x5a271f),_0x5a271f['onended']=function(){
_0x26eaa8['sources']['erase'](_0x5a271f);

},_0x5a271f['start'](0x0);

}
},'pause':function(){
for(var _0x459de3=0x0;
_0x459de3<this['sources']['length'];
_0x459de3++)try{
this['sources'][_0x459de3]['stop']();

}catch(_0x5bf62b){

}
},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x431260){
this['_loop']=_0x431260;
for(var _0x31d388=0x0;
_0x31d388<this['sources']['length'];
_0x31d388++)this['sources'][_0x31d388]['loop']=_0x431260;

},'getVolume':function(){
return this['gain']['gain']['value'];

},'setVolume':function(_0x558abb){
this['gain']['gain']['value']=_0x558abb;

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x1ed966,_0x3fa1ca){
this['gameClass']=_0x1ed966,this['resources']=_0x3fa1ca,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x5d57a6=0x0;
_0x5d57a6<this['resources']['length'];
_0x5d57a6++)this['_unloaded']['push'](this['resources'][_0x5d57a6]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x1f87fd=0x0;
_0x1f87fd<this['resources']['length'];
_0x1f87fd++)this['loadResource'](this['resources'][_0x1f87fd]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x1ab56d){
_0x1ab56d['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']),ig['system']['setGame'](this['gameClass']));

},'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
var _0x1d2862=ig['system']['scale'],_0x591b44=(0.6*ig['system']['width'])['floor'](),_0x17f73f=(0.1*ig['system']['height'])['floor'](),_0x12da8a=(0.5*ig['system']['width']-_0x591b44/0x2)['floor'](),_0x32144b=(0.5*ig['system']['height']-_0x17f73f/0x2)['floor']();
ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x12da8a*_0x1d2862,_0x32144b*_0x1d2862,_0x591b44*_0x1d2862,_0x17f73f*_0x1d2862),ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](_0x12da8a*_0x1d2862+_0x1d2862,_0x32144b*_0x1d2862+_0x1d2862,_0x591b44*_0x1d2862-_0x1d2862-_0x1d2862,_0x17f73f*_0x1d2862-_0x1d2862-_0x1d2862),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x12da8a*_0x1d2862,_0x32144b*_0x1d2862,_0x591b44*_0x1d2862*this['_drawStatus'],_0x17f73f*_0x1d2862);

},'_loadCallback':function(_0x30c420,_0x510d46){
if(_0x510d46)this['_unloaded']['erase'](_0x30c420);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x30c420;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x47a00a){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x47a00a||0x0;

},'set':function(_0x213466){
this['target']=_0x213466||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x545f1e=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x545f1e;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x3f0c76=Date['now']();
ig['Timer']['time']+=Math['min']((_0x3f0c76-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x3f0c76;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x4533cb,_0x3a4666,_0x2c33ab,_0x5214d2,_0x400e2b){
this['fps']=_0x3a4666,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x4533cb),this['resize'](_0x2c33ab,_0x5214d2,_0x400e2b),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x4582f6,_0x1309a2,_0x318a72){
this['width']=_0x4582f6,this['height']=_0x1309a2,this['scale']=_0x318a72||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x372872){
this['running']?this['newGameClass']=_0x372872:this['setGameNow'](_0x372872);

},'setGameNow':function(_0x2c6967){
ig['game']=new _0x2c6967(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x1b24d5){
if('function'==typeof _0x1b24d5['run'])this['delegate']=_0x1b24d5,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x84bf0c){
this['context']['fillStyle']=_0x84bf0c,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x17161c){
return Math['round'](_0x17161c)*this['scale'];

},'SMOOTH':function(_0x9141a2){
return Math['round'](_0x9141a2*this['scale']);

},'SUBPIXEL':function(_0x52d64e){
return _0x52d64e*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x35059a,_0x13b9c4){
ig['setVendorAttribute'](_0x13b9c4,'imageSmoothingEnabled',!0x1),_0x35059a['style']['imageRendering']='-moz-crisp-edges',_0x35059a['style']['imageRendering']='-o-crisp-edges',_0x35059a['style']['imageRendering']='-webkit-optimize-contrast',_0x35059a['style']['imageRendering']='crisp-edges',_0x35059a['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x245acd,_0x50c4cd){
ig['setVendorAttribute'](_0x50c4cd,'imageSmoothingEnabled',!0x0),_0x245acd['style']['imageRendering']='',_0x245acd['style']['msInterpolationMode']='';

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

},'mousewheel':function(_0x1aeba7){
var _0x4b1f0f=this['bindings'][0x0>_0x1aeba7['deltaY']?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x4b1f0f&&(this['actions'][_0x4b1f0f]=!0x0,this['presses'][_0x4b1f0f]=!0x0,this['delayedKeyup'][_0x4b1f0f]=!0x0,_0x1aeba7['stopPropagation'](),_0x1aeba7['preventDefault']());

},'mousemove':function(_0x40c260){
var _0xc33409=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']),_0x52ad48={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x52ad48=ig['system']['canvas']['getBoundingClientRect']()),_0x40c260=_0x40c260['touches']?_0x40c260['touches'][0x0]:_0x40c260,this['mouse']['x']=(_0x40c260['clientX']-_0x52ad48['left'])/_0xc33409,this['mouse']['y']=(_0x40c260['clientY']-_0x52ad48['top'])/_0xc33409,ig['game']['mousemove']();

},'contextmenu':function(_0x35d01c){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x35d01c['stopPropagation'](),_0x35d01c['preventDefault']());

},'keydown':function(_0x5b3c2e){
var _0x3abfa9=_0x5b3c2e['target']['tagName'];
if(!('INPUT'==_0x3abfa9||'TEXTAREA'==_0x3abfa9)){
if(_0x3abfa9='keydown'==_0x5b3c2e['type']?_0x5b3c2e['keyCode']:0x2==_0x5b3c2e['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],0x0>_0x3abfa9&&!ig['ua']['mobile']&&window['focus'](),('touchstart'==_0x5b3c2e['type']||'mousedown'==_0x5b3c2e['type'])&&this['mousemove'](_0x5b3c2e),_0x3abfa9=this['bindings'][_0x3abfa9])this['actions'][_0x3abfa9]=!0x0,this['locks'][_0x3abfa9]||(this['presses'][_0x3abfa9]=!0x0,this['locks'][_0x3abfa9]=!0x0),_0x5b3c2e['preventDefault']();

}
},'keyup':function(_0x17add6){
var _0x211d5e=_0x17add6['target']['tagName'];
if(!('INPUT'==_0x211d5e||'TEXTAREA'==_0x211d5e)){
if(_0x211d5e=this['bindings']['keyup'==_0x17add6['type']?_0x17add6['keyCode']:0x2==_0x17add6['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x211d5e]=!0x0,_0x17add6['preventDefault']();

}
},'devicemotion':function(_0x56cc85){
this['accel']=_0x56cc85['accelerationIncludingGravity'];

},'bind':function(_0x2254fb,_0x565dc8){
0x0>_0x2254fb?this['initMouse']():0x0<_0x2254fb&&this['initKeyboard'](),this['bindings'][_0x2254fb]=_0x565dc8;

},'bindTouch':function(_0x45c26b,_0x3026ce){
var _0x23c8df=ig['$'](_0x45c26b),_0x1171e2=this;
_0x23c8df['addEventListener']('touchstart',function(_0xf3089a){
_0x1171e2['touchStart'](_0xf3089a,_0x3026ce);

},!0x1),_0x23c8df['addEventListener']('touchend',function(_0x5ee89f){
_0x1171e2['touchEnd'](_0x5ee89f,_0x3026ce);

},!0x1),_0x23c8df['addEventListener']('MSPointerDown',function(_0xef0773){
_0x1171e2['touchStart'](_0xef0773,_0x3026ce);

},!0x1),_0x23c8df['addEventListener']('MSPointerUp',function(_0x22ec81){
_0x1171e2['touchEnd'](_0x22ec81,_0x3026ce);

},!0x1);

},'unbind':function(_0x341f07){
this['delayedKeyup'][this['bindings'][_0x341f07]]=!0x0,this['bindings'][_0x341f07]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x268789){
return this['actions'][_0x268789];

},'pressed':function(_0x416f6d){
return this['presses'][_0x416f6d];

},'released':function(_0x53dfae){
return!!this['delayedKeyup'][_0x53dfae];

},'clearPressed':function(){
for(var _0x53901a in this['delayedKeyup'])this['actions'][_0x53901a]=!0x1,this['locks'][_0x53901a]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0xd56327,_0x517f71){
return this['actions'][_0x517f71]=!0x0,this['presses'][_0x517f71]=!0x0,_0xd56327['stopPropagation'](),_0xd56327['preventDefault'](),!0x1;

},'touchEnd':function(_0x222d74,_0x5e580e){
return this['delayedKeyup'][_0x5e580e]=!0x0,_0x222d74['stopPropagation'](),_0x222d74['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x5f55dd,_0x70c2c2,_0xe9cf2d,_0xe2fe8f,_0x1d0151,_0x438538,_0x1845b3){
ig['system']=new ig['System'](_0x5f55dd,_0xe9cf2d,_0xe2fe8f,_0x1d0151,_0x438538||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x1845b3||ig['Loader'])(_0x70c2c2,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x32f4b1,_0x323f9a,_0xdf7860){
this['width']=_0x323f9a,this['height']=_0xdf7860,this['image']=new ig['Image'](_0x32f4b1);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frameTime':0x0,'frame':0x0,'tile':0x0,'stop':!0x1,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x2e2628,_0x4bfed6,_0x28e0c1,_0x8e3725){
this['sheet']=_0x2e2628,this['pivot']={
'x':_0x2e2628['width']/0x2,'y':_0x2e2628['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x4bfed6,this['sequence']=_0x28e0c1,this['stop']=!!_0x8e3725,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0xc7f7ee){
this['timer']['set'](this['frameTime']*-_0xc7f7ee-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x494286=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x494286/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x494286%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x2ebbc7,_0x45552e){
var _0xd34ec=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x2ebbc7>ig['system']['width']||_0x45552e>ig['system']['height']||(0x0>_0x2ebbc7+_0xd34ec||0x0>_0x45552e+_0xd34ec)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x2ebbc7,_0x45552e,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x2ebbc7+this['pivot']['x']),ig['system']['getDrawPos'](_0x45552e+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x2733d7,_0x153653,_0x2de4a5){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x2733d7,this['pos']['y']=this['last']['y']=_0x153653,ig['merge'](this,_0x2de4a5);

},'reset':function(_0x485f2d,_0x5a416a,_0x2f4a37){
var _0x1b730b=this['constructor']['prototype'];
this['pos']['x']=_0x485f2d,this['pos']['y']=_0x5a416a,this['last']['x']=_0x485f2d,this['last']['y']=_0x5a416a,this['vel']['x']=_0x1b730b['vel']['x'],this['vel']['y']=_0x1b730b['vel']['y'],this['accel']['x']=_0x1b730b['accel']['x'],this['accel']['y']=_0x1b730b['accel']['y'],this['health']=_0x1b730b['health'],this['_killed']=_0x1b730b['_killed'],this['standing']=_0x1b730b['standing'],this['type']=_0x1b730b['type'],this['checkAgainst']=_0x1b730b['checkAgainst'],this['collides']=_0x1b730b['collides'],ig['merge'](this,_0x2f4a37);

},'addAnim':function(_0x4cab1b,_0x13a38b,_0x32ee1d,_0x1bbd78){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x4cab1b+'\x20to.';
return _0x13a38b=new ig['Animation'](this['animSheet'],_0x13a38b,_0x32ee1d,_0x1bbd78),this['anims'][_0x4cab1b]=_0x13a38b,this['currentAnim']||(this['currentAnim']=_0x13a38b),_0x13a38b;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x262df6=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x262df6),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x2495c8,_0x13e04e,_0x3f1430,_0x241392){
return _0x13e04e?(_0x2495c8+_0x13e04e*ig['system']['tick'])['limit'](-_0x241392,_0x241392):_0x3f1430?(_0x13e04e=_0x3f1430*ig['system']['tick'],0x0<_0x2495c8-_0x13e04e?_0x2495c8-_0x13e04e:0x0>_0x2495c8+_0x13e04e?_0x2495c8+_0x13e04e:0x0):_0x2495c8['limit'](-_0x241392,_0x241392);

},'handleMovementTrace':function(_0x2938aa){
this['standing']=!0x1,_0x2938aa['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x2938aa['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x2938aa['collision']['slope']){
var _0xb79d9=_0x2938aa['collision']['slope'];
if(0x0<this['bounciness']){
var _0x4516d0=this['vel']['x']*_0xb79d9['nx']+this['vel']['y']*_0xb79d9['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0xb79d9['nx']*_0x4516d0)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0xb79d9['ny']*_0x4516d0)*this['bounciness'];

}else _0x4516d0=(this['vel']['x']*_0xb79d9['x']+this['vel']['y']*_0xb79d9['y'])/(_0xb79d9['x']*_0xb79d9['x']+_0xb79d9['y']*_0xb79d9['y']),this['vel']['x']=_0xb79d9['x']*_0x4516d0,this['vel']['y']=_0xb79d9['y']*_0x4516d0,_0xb79d9=Math['atan2'](_0xb79d9['x'],_0xb79d9['y']),_0xb79d9>this['slopeStanding']['min']&&_0xb79d9<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x2938aa['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x20cde8){
this['health']-=_0x20cde8,0x0>=this['health']&&this['kill']();

},'touches':function(_0x69feb8){
return!(this['pos']['x']>=_0x69feb8['pos']['x']+_0x69feb8['size']['x']||this['pos']['x']+this['size']['x']<=_0x69feb8['pos']['x']||this['pos']['y']>=_0x69feb8['pos']['y']+_0x69feb8['size']['y']||this['pos']['y']+this['size']['y']<=_0x69feb8['pos']['y']);

},'distanceTo':function(_0xb2fcd2){
var _0xe3bef2=this['pos']['x']+this['size']['x']/0x2-(_0xb2fcd2['pos']['x']+_0xb2fcd2['size']['x']/0x2);
return _0xb2fcd2=this['pos']['y']+this['size']['y']/0x2-(_0xb2fcd2['pos']['y']+_0xb2fcd2['size']['y']/0x2),Math['sqrt'](_0xe3bef2*_0xe3bef2+_0xb2fcd2*_0xb2fcd2);

},'angleTo':function(_0x76e51f){
return Math['atan2'](_0x76e51f['pos']['y']+_0x76e51f['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x76e51f['pos']['x']+_0x76e51f['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x593fc0,_0x4f60f8){
_0x593fc0['checkAgainst']&_0x4f60f8['type']&&_0x593fc0['check'](_0x4f60f8),_0x4f60f8['checkAgainst']&_0x593fc0['type']&&_0x4f60f8['check'](_0x593fc0),_0x593fc0['collides']&&_0x4f60f8['collides']&&_0x593fc0['collides']+_0x4f60f8['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x593fc0,_0x4f60f8);

},ig['Entity']['solveCollision']=function(_0x564b26,_0x1790cf){
var _0x303fb3=null;
if(_0x564b26['collides']==ig['Entity']['COLLIDES']['LITE']||_0x1790cf['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x303fb3=_0x564b26;
else{
if(_0x1790cf['collides']==ig['Entity']['COLLIDES']['LITE']||_0x564b26['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x303fb3=_0x1790cf;

}_0x564b26['last']['x']+_0x564b26['size']['x']>_0x1790cf['last']['x']&&_0x564b26['last']['x']<_0x1790cf['last']['x']+_0x1790cf['size']['x']?(_0x564b26['last']['y']<_0x1790cf['last']['y']?ig['Entity']['seperateOnYAxis'](_0x564b26,_0x1790cf,_0x303fb3):ig['Entity']['seperateOnYAxis'](_0x1790cf,_0x564b26,_0x303fb3),_0x564b26['collideWith'](_0x1790cf,'y'),_0x1790cf['collideWith'](_0x564b26,'y')):_0x564b26['last']['y']+_0x564b26['size']['y']>_0x1790cf['last']['y']&&_0x564b26['last']['y']<_0x1790cf['last']['y']+_0x1790cf['size']['y']&&(_0x564b26['last']['x']<_0x1790cf['last']['x']?ig['Entity']['seperateOnXAxis'](_0x564b26,_0x1790cf,_0x303fb3):ig['Entity']['seperateOnXAxis'](_0x1790cf,_0x564b26,_0x303fb3),_0x564b26['collideWith'](_0x1790cf,'x'),_0x1790cf['collideWith'](_0x564b26,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x21f3f3,_0xf43d03,_0xc625e2){
var _0x328458=_0x21f3f3['pos']['x']+_0x21f3f3['size']['x']-_0xf43d03['pos']['x'];
_0xc625e2?(_0xc625e2['vel']['x']=-_0xc625e2['vel']['x']*_0xc625e2['bounciness']+(_0x21f3f3===_0xc625e2?_0xf43d03:_0x21f3f3)['vel']['x'],_0xf43d03=ig['game']['collisionMap']['trace'](_0xc625e2['pos']['x'],_0xc625e2['pos']['y'],_0xc625e2==_0x21f3f3?-_0x328458:_0x328458,0x0,_0xc625e2['size']['x'],_0xc625e2['size']['y']),_0xc625e2['pos']['x']=_0xf43d03['pos']['x']):(_0xc625e2=(_0x21f3f3['vel']['x']-_0xf43d03['vel']['x'])/0x2,_0x21f3f3['vel']['x']=-_0xc625e2,_0xf43d03['vel']['x']=_0xc625e2,_0xc625e2=ig['game']['collisionMap']['trace'](_0x21f3f3['pos']['x'],_0x21f3f3['pos']['y'],-_0x328458/0x2,0x0,_0x21f3f3['size']['x'],_0x21f3f3['size']['y']),_0x21f3f3['pos']['x']=Math['floor'](_0xc625e2['pos']['x']),_0x21f3f3=ig['game']['collisionMap']['trace'](_0xf43d03['pos']['x'],_0xf43d03['pos']['y'],_0x328458/0x2,0x0,_0xf43d03['size']['x'],_0xf43d03['size']['y']),_0xf43d03['pos']['x']=Math['ceil'](_0x21f3f3['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x520051,_0x2ea53c,_0xb1ded4){
var _0x4eafb6=_0x520051['pos']['y']+_0x520051['size']['y']-_0x2ea53c['pos']['y'];
if(_0xb1ded4){
_0x2ea53c=_0x520051===_0xb1ded4?_0x2ea53c:_0x520051,_0xb1ded4['vel']['y']=-_0xb1ded4['vel']['y']*_0xb1ded4['bounciness']+_0x2ea53c['vel']['y'];
var _0x5cd102=0x0;
_0xb1ded4==_0x520051&&Math['abs'](_0xb1ded4['vel']['y']-_0x2ea53c['vel']['y'])<_0xb1ded4['minBounceVelocity']&&(_0xb1ded4['standing']=!0x0,_0x5cd102=_0x2ea53c['vel']['x']*ig['system']['tick']),_0x520051=ig['game']['collisionMap']['trace'](_0xb1ded4['pos']['x'],_0xb1ded4['pos']['y'],_0x5cd102,_0xb1ded4==_0x520051?-_0x4eafb6:_0x4eafb6,_0xb1ded4['size']['x'],_0xb1ded4['size']['y']),_0xb1ded4['pos']['y']=_0x520051['pos']['y'],_0xb1ded4['pos']['x']=_0x520051['pos']['x'];

}else ig['game']['gravity']&&(_0x2ea53c['standing']||0x0<_0x520051['vel']['y'])?(_0xb1ded4=ig['game']['collisionMap']['trace'](_0x520051['pos']['x'],_0x520051['pos']['y'],0x0,-(_0x520051['pos']['y']+_0x520051['size']['y']-_0x2ea53c['pos']['y']),_0x520051['size']['x'],_0x520051['size']['y']),_0x520051['pos']['y']=_0xb1ded4['pos']['y'],0x0<_0x520051['bounciness']&&_0x520051['vel']['y']>_0x520051['minBounceVelocity']?_0x520051['vel']['y']*=-_0x520051['bounciness']:(_0x520051['standing']=!0x0,_0x520051['vel']['y']=0x0)):(_0xb1ded4=(_0x520051['vel']['y']-_0x2ea53c['vel']['y'])/0x2,_0x520051['vel']['y']=-_0xb1ded4,_0x2ea53c['vel']['y']=_0xb1ded4,_0x5cd102=_0x2ea53c['vel']['x']*ig['system']['tick'],_0xb1ded4=ig['game']['collisionMap']['trace'](_0x520051['pos']['x'],_0x520051['pos']['y'],_0x5cd102,-_0x4eafb6/0x2,_0x520051['size']['x'],_0x520051['size']['y']),_0x520051['pos']['y']=_0xb1ded4['pos']['y'],_0x520051=ig['game']['collisionMap']['trace'](_0x2ea53c['pos']['x'],_0x2ea53c['pos']['y'],0x0,_0x4eafb6/0x2,_0x2ea53c['size']['x'],_0x2ea53c['size']['y']),_0x2ea53c['pos']['y']=_0x520051['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'pxWidth':0x1,'pxHeight':0x1,'data':[[]],'name':null,'init':function(_0x57f7bd,_0x563675){
this['tilesize']=_0x57f7bd,this['data']=_0x563675,this['height']=_0x563675['length'],this['width']=_0x563675[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x1614de,_0x59ca84){
var _0x3854f1=Math['floor'](_0x1614de/this['tilesize']),_0x3e392e=Math['floor'](_0x59ca84/this['tilesize']);
return 0x0<=_0x3854f1&&_0x3854f1<this['width']&&0x0<=_0x3e392e&&_0x3e392e<this['height']?this['data'][_0x3e392e][_0x3854f1]:0x0;

},'setTile':function(_0x42835c,_0xf5297c,_0x18c103){
_0x42835c=Math['floor'](_0x42835c/this['tilesize']),_0xf5297c=Math['floor'](_0xf5297c/this['tilesize']),0x0<=_0x42835c&&_0x42835c<this['width']&&0x0<=_0xf5297c&&_0xf5297c<this['height']&&(this['data'][_0xf5297c][_0x42835c]=_0x18c103);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x515ce3,_0x52e392,_0x498993){
this['parent'](_0x515ce3,_0x52e392),this['tiledef']=_0x498993||ig['CollisionMap']['defaultTileDef'];
for(var _0x12a4fc in this['tiledef'])_0x12a4fc|0x0>this['lastSlope']&&(this['lastSlope']=_0x12a4fc|0x0);

},'trace':function(_0x34481c,_0x69b375,_0x115fe2,_0x49b2cc,_0x254741,_0x54e23b){
var _0x2adf25={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x34481c,'y':_0x69b375
},'tile':{
'x':0x0,'y':0x0
}
},_0x1b0b73=Math['ceil']((Math['max'](Math['abs'](_0x115fe2),Math['abs'](_0x49b2cc))+0.1)/this['tilesize']);
if(0x1<_0x1b0b73){
for(var _0x3e7a1d=_0x115fe2/_0x1b0b73,_0x1513e5=_0x49b2cc/_0x1b0b73,_0x4ad10c=0x0;
_0x4ad10c<_0x1b0b73&&(_0x3e7a1d||_0x1513e5)&&!(this['_traceStep'](_0x2adf25,_0x34481c,_0x69b375,_0x3e7a1d,_0x1513e5,_0x254741,_0x54e23b,_0x115fe2,_0x49b2cc,_0x4ad10c),_0x34481c=_0x2adf25['pos']['x'],_0x69b375=_0x2adf25['pos']['y'],_0x2adf25['collision']['x']&&(_0x115fe2=_0x3e7a1d=0x0),_0x2adf25['collision']['y']&&(_0x49b2cc=_0x1513e5=0x0),_0x2adf25['collision']['slope']);
_0x4ad10c++);

}else this['_traceStep'](_0x2adf25,_0x34481c,_0x69b375,_0x115fe2,_0x49b2cc,_0x254741,_0x54e23b,_0x115fe2,_0x49b2cc,0x0);
return _0x2adf25;

},'_traceStep':function(_0x3b8c85,_0x27ed6a,_0x337ca7,_0x581786,_0xa9e17,_0x7cdbf3,_0x34e37,_0x1582d6,_0x196093,_0x548d23){
_0x3b8c85['pos']['x']+=_0x581786,_0x3b8c85['pos']['y']+=_0xa9e17;
var _0x4a5f56=0x0;
if(_0x581786){
var _0x45b8c0=0x0<_0x581786?_0x7cdbf3:0x0,_0x633c0d=0x0>_0x581786?this['tilesize']:0x0,_0x4a5f56=Math['max'](Math['floor'](_0x337ca7/this['tilesize']),0x0),_0x33b57a=Math['min'](Math['ceil']((_0x337ca7+_0x34e37)/this['tilesize']),this['height']);
_0x581786=Math['floor']((_0x3b8c85['pos']['x']+_0x45b8c0)/this['tilesize']);
var _0x1da7dc=Math['floor']((_0x27ed6a+_0x45b8c0)/this['tilesize']);
if(0x0<_0x548d23||_0x581786==_0x1da7dc||0x0>_0x1da7dc||_0x1da7dc>=this['width'])_0x1da7dc=-0x1;
if(0x0<=_0x581786&&_0x581786<this['width']){
for(var _0x332779=_0x4a5f56;
_0x332779<_0x33b57a&&!(-0x1!=_0x1da7dc&&(_0x4a5f56=this['data'][_0x332779][_0x1da7dc],0x1<_0x4a5f56&&_0x4a5f56<=this['lastSlope']&&this['_checkTileDef'](_0x3b8c85,_0x4a5f56,_0x27ed6a,_0x337ca7,_0x1582d6,_0x196093,_0x7cdbf3,_0x34e37,_0x1da7dc,_0x332779)));
_0x332779++)if(_0x4a5f56=this['data'][_0x332779][_0x581786],0x1==_0x4a5f56||_0x4a5f56>this['lastSlope']||0x1<_0x4a5f56&&this['_checkTileDef'](_0x3b8c85,_0x4a5f56,_0x27ed6a,_0x337ca7,_0x1582d6,_0x196093,_0x7cdbf3,_0x34e37,_0x581786,_0x332779)){
if(0x1<_0x4a5f56&&_0x4a5f56<=this['lastSlope']&&_0x3b8c85['collision']['slope'])break;
_0x3b8c85['collision']['x']=!0x0,_0x3b8c85['tile']['x']=_0x4a5f56,_0x27ed6a=_0x3b8c85['pos']['x']=_0x581786*this['tilesize']-_0x45b8c0+_0x633c0d,_0x1582d6=0x0;
break;

}
}
}if(_0xa9e17){
_0x45b8c0=0x0<_0xa9e17?_0x34e37:0x0,_0xa9e17=0x0>_0xa9e17?this['tilesize']:0x0,_0x4a5f56=Math['max'](Math['floor'](_0x3b8c85['pos']['x']/this['tilesize']),0x0),_0x633c0d=Math['min'](Math['ceil']((_0x3b8c85['pos']['x']+_0x7cdbf3)/this['tilesize']),this['width']),_0x332779=Math['floor']((_0x3b8c85['pos']['y']+_0x45b8c0)/this['tilesize']),_0x33b57a=Math['floor']((_0x337ca7+_0x45b8c0)/this['tilesize']);
if(0x0<_0x548d23||_0x332779==_0x33b57a||0x0>_0x33b57a||_0x33b57a>=this['height'])_0x33b57a=-0x1;
if(0x0<=_0x332779&&_0x332779<this['height']){
for(_0x581786=_0x4a5f56;
_0x581786<_0x633c0d&&!(-0x1!=_0x33b57a&&(_0x4a5f56=this['data'][_0x33b57a][_0x581786],0x1<_0x4a5f56&&_0x4a5f56<=this['lastSlope']&&this['_checkTileDef'](_0x3b8c85,_0x4a5f56,_0x27ed6a,_0x337ca7,_0x1582d6,_0x196093,_0x7cdbf3,_0x34e37,_0x581786,_0x33b57a)));
_0x581786++)if(_0x4a5f56=this['data'][_0x332779][_0x581786],0x1==_0x4a5f56||_0x4a5f56>this['lastSlope']||0x1<_0x4a5f56&&this['_checkTileDef'](_0x3b8c85,_0x4a5f56,_0x27ed6a,_0x337ca7,_0x1582d6,_0x196093,_0x7cdbf3,_0x34e37,_0x581786,_0x332779)){
if(0x1<_0x4a5f56&&_0x4a5f56<=this['lastSlope']&&_0x3b8c85['collision']['slope'])break;
_0x3b8c85['collision']['y']=!0x0,_0x3b8c85['tile']['y']=_0x4a5f56,_0x3b8c85['pos']['y']=_0x332779*this['tilesize']-_0x45b8c0+_0xa9e17;
break;

}
}
}
},'_checkTileDef':function(_0x5c5c9a,_0x46f46f,_0x49a926,_0x335a1d,_0x38a3bb,_0x2cfd21,_0x41fac4,_0x40d574,_0x8b9657,_0x222d4d){
var _0x2d6d8f=this['tiledef'][_0x46f46f];
if(!_0x2d6d8f)return!0x1;
_0x46f46f=(_0x2d6d8f[0x2]-_0x2d6d8f[0x0])*this['tilesize'];
var _0x21c13c=(_0x2d6d8f[0x3]-_0x2d6d8f[0x1])*this['tilesize'],_0x5d1f92=_0x2d6d8f[0x4];
_0x41fac4=_0x49a926+_0x38a3bb+(0x0>_0x21c13c?_0x41fac4:0x0)-(_0x8b9657+_0x2d6d8f[0x0])*this['tilesize'],_0x40d574=_0x335a1d+_0x2cfd21+(0x0<_0x46f46f?_0x40d574:0x0)-(_0x222d4d+_0x2d6d8f[0x1])*this['tilesize'];
if(0x0<_0x46f46f*_0x40d574-_0x21c13c*_0x41fac4){
if(0x0>_0x38a3bb*-_0x21c13c+_0x2cfd21*_0x46f46f)return _0x5d1f92;
_0x8b9657=Math['sqrt'](_0x46f46f*_0x46f46f+_0x21c13c*_0x21c13c),_0x222d4d=_0x21c13c/_0x8b9657,_0x8b9657=-_0x46f46f/_0x8b9657;
var _0x374b5e=_0x41fac4*_0x222d4d+_0x40d574*_0x8b9657,_0x2d6d8f=_0x222d4d*_0x374b5e,_0x374b5e=_0x8b9657*_0x374b5e;
if(_0x2d6d8f*_0x2d6d8f+_0x374b5e*_0x374b5e>=_0x38a3bb*_0x38a3bb+_0x2cfd21*_0x2cfd21)return _0x5d1f92||0.5>_0x46f46f*(_0x40d574-_0x2cfd21)-_0x21c13c*(_0x41fac4-_0x38a3bb);
return _0x5c5c9a['pos']['x']=_0x49a926+_0x38a3bb-_0x2d6d8f,_0x5c5c9a['pos']['y']=_0x335a1d+_0x2cfd21-_0x374b5e,_0x5c5c9a['collision']['slope']={
'x':_0x46f46f,'y':_0x21c13c,'nx':_0x222d4d,'ny':_0x8b9657
},!0x0;

}return!0x1;

}
});
var _0x1a08bc=0x1/0x3,_0x48cd98=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x48cd98,!0x0],0x6:[0x0,_0x48cd98,0x1,_0x1a08bc,!0x0],0x7:[0x0,_0x1a08bc,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x48cd98,0x1,0x1,0x0,!0x0],0x2b:[_0x1a08bc,0x1,_0x48cd98,0x0,!0x0],0x36:[0x0,0x1,_0x1a08bc,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x1a08bc,!0x0],0x1c:[0x0,_0x1a08bc,0x1,_0x48cd98,!0x0],0x1d:[0x0,_0x48cd98,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x1a08bc,0x1,!0x0],0x2c:[_0x1a08bc,0x0,_0x48cd98,0x1,!0x0],0x37:[_0x48cd98,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x1a08bc,0x0,0x0,!0x0],0x11:[0x1,_0x48cd98,0x0,_0x1a08bc,!0x0],0x12:[0x1,0x1,0x0,_0x48cd98,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x1a08bc,0x1,0x0,0x0,!0x0],0x29:[_0x48cd98,0x1,_0x1a08bc,0x0,!0x0],0x34:[0x1,0x1,_0x48cd98,0x0,!0x0],0x26:[0x1,_0x48cd98,0x0,0x1,!0x0],0x27:[0x1,_0x1a08bc,0x0,_0x48cd98,!0x0],0x28:[0x1,0x0,0x0,_0x1a08bc,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x48cd98,0x1,!0x0],0x2a:[_0x48cd98,0x0,_0x1a08bc,0x1,!0x0],0x35:[_0x1a08bc,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x3c801e,_0x576ead,_0x39c8c2,_0x2fac36){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x3c801e+_0x39c8c2,'y':_0x576ead+_0x2fac36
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

},'init':function(_0x1959fb,_0x258ae4,_0x1c6694){
this['parent'](_0x1959fb,_0x258ae4),this['setTileset'](_0x1c6694);

},'setTileset':function(_0x4cc186){
this['tilesetName']=_0x4cc186 instanceof ig['Image']?_0x4cc186['path']:_0x4cc186,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x3c763d,_0x13f979){
this['scroll']['x']=_0x3c763d/this['distance'],this['scroll']['y']=_0x13f979/this['distance'];

},'preRenderMapToChunks':function(){
var _0x1b5f44=this['width']*this['tilesize']*ig['system']['scale'],_0x1606dd=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x1b5f44,_0x1606dd),this['chunkSize']);
var _0x12c535=Math['ceil'](_0x1b5f44/this['chunkSize']),_0x4e5183=Math['ceil'](_0x1606dd/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x55e3f0=0x0;
_0x55e3f0<_0x4e5183;
_0x55e3f0++){
this['preRenderedChunks'][_0x55e3f0]=[];
for(var _0x25c5f5=0x0;
_0x25c5f5<_0x12c535;
_0x25c5f5++)this['preRenderedChunks'][_0x55e3f0][_0x25c5f5]=this['preRenderChunk'](_0x25c5f5,_0x55e3f0,_0x25c5f5==_0x12c535-0x1?_0x1b5f44-_0x25c5f5*this['chunkSize']:this['chunkSize'],_0x55e3f0==_0x4e5183-0x1?_0x1606dd-_0x55e3f0*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x225b80,_0xd9d492,_0x36a504,_0x5bd6b4){
var _0x3e49a7=_0x36a504/this['tilesize']/ ig['system']['scale']+0x1,_0x852171=_0x5bd6b4/this['tilesize']/ ig['system']['scale']+0x1,_0x2a1db7=_0x225b80*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x154dd8=_0xd9d492*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x225b80=Math['floor'](_0x225b80*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x317d82=Math['floor'](_0xd9d492*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0xd9d492=ig['$new']('canvas'),_0xd9d492['width']=_0x36a504,_0xd9d492['height']=_0x5bd6b4,_0xd9d492['retinaResolutionEnabled']=!0x1,_0x5bd6b4=_0xd9d492['getContext']('2d'),ig['System']['scaleMode'](_0xd9d492,_0x5bd6b4),_0x36a504=ig['system']['context'],ig['system']['context']=_0x5bd6b4;
for(_0x5bd6b4=0x0;
_0x5bd6b4<_0x3e49a7;
_0x5bd6b4++)for(var _0x36ba2c=0x0;
_0x36ba2c<_0x852171;
_0x36ba2c++)if(_0x5bd6b4+_0x225b80<this['width']&&_0x36ba2c+_0x317d82<this['height']){
var _0x255b5d=this['data'][_0x36ba2c+_0x317d82][_0x5bd6b4+_0x225b80];
_0x255b5d&&this['tiles']['drawTile'](_0x5bd6b4*this['tilesize']-_0x2a1db7,_0x36ba2c*this['tilesize']-_0x154dd8,_0x255b5d-0x1,this['tilesize']);

}return ig['system']['context']=_0x36a504,_0x3e49a7=new Image(),_0x3e49a7['src']=_0xd9d492['toDataURL'](),_0x3e49a7['width']=_0xd9d492['width'],_0x3e49a7['height']=_0xd9d492['height'],_0x3e49a7;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x54d59d=ig['system']['getDrawPos'](this['scroll']['x']),_0x122924=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x2ab6b6=this['width']*this['tilesize']*ig['system']['scale'],_0x54d59d=(_0x54d59d%_0x2ab6b6+_0x2ab6b6)%_0x2ab6b6,_0x2ab6b6=this['height']*this['tilesize']*ig['system']['scale'],_0x122924=(_0x122924%_0x2ab6b6+_0x2ab6b6)%_0x2ab6b6;
var _0x2ab6b6=Math['max'](Math['floor'](_0x54d59d/this['chunkSize']),0x0),_0x536aa2=Math['max'](Math['floor'](_0x122924/this['chunkSize']),0x0),_0x46fbdb=Math['ceil']((_0x54d59d+ig['system']['realWidth'])/this['chunkSize']),_0x2fb1fe=Math['ceil']((_0x122924+ig['system']['realHeight'])/this['chunkSize']),_0x3b68d1=this['preRenderedChunks'][0x0]['length'],_0x49685d=this['preRenderedChunks']['length'];
this['repeat']||(_0x46fbdb=Math['min'](_0x46fbdb,_0x3b68d1),_0x2fb1fe=Math['min'](_0x2fb1fe,_0x49685d));
for(var _0x2cf971=0x0,_0x319103=_0x536aa2;
_0x319103<_0x2fb1fe;
_0x319103++){
for(var _0x27286d=0x0,_0x4b2883=_0x2ab6b6;
_0x4b2883<_0x46fbdb;
_0x4b2883++){
var _0x3bc97e=this['preRenderedChunks'][_0x319103%_0x49685d][_0x4b2883%_0x3b68d1],_0x13c86e=-_0x54d59d+_0x4b2883*this['chunkSize']-_0x27286d,_0x5878a6=-_0x122924+_0x319103*this['chunkSize']-_0x2cf971;
ig['system']['context']['drawImage'](_0x3bc97e,_0x13c86e,_0x5878a6),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x13c86e,_0x5878a6,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x3bc97e['width']<this['chunkSize']&&_0x13c86e+_0x3bc97e['width']<ig['system']['realWidth']&&(_0x27286d+=this['chunkSize']-_0x3bc97e['width'],_0x319103==_0x536aa2&&_0x46fbdb++);

}this['repeat']&&_0x3bc97e['height']<this['chunkSize']&&_0x5878a6+_0x3bc97e['height']<ig['system']['realHeight']&&(_0x2cf971+=this['chunkSize']-_0x3bc97e['height'],_0x2fb1fe++);

}
},'drawTiled':function(){
for(var _0x9abea=0x0,_0x22a377=null,_0x4b9d12=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x2e8358=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x28b4d8=this['scroll']['x']%this['tilesize'],_0x13adbd=this['scroll']['y']%this['tilesize'],_0x39d076=-_0x28b4d8-this['tilesize'],_0x28b4d8=ig['system']['width']+this['tilesize']-_0x28b4d8,_0x539753=ig['system']['height']+this['tilesize']-_0x13adbd,_0xc7c53c=-0x1,_0x13adbd=-_0x13adbd-this['tilesize'];
_0x13adbd<_0x539753;
_0xc7c53c++,_0x13adbd+=this['tilesize']){
var _0x55227d=_0xc7c53c+_0x2e8358;
if(_0x55227d>=this['height']||0x0>_0x55227d){
if(!this['repeat'])continue;
_0x55227d=(_0x55227d%this['height']+this['height'])%this['height'];

}for(var _0xe23542=-0x1,_0x1258c9=_0x39d076;
_0x1258c9<_0x28b4d8;
_0xe23542++,_0x1258c9+=this['tilesize']){
_0x9abea=_0xe23542+_0x4b9d12;
if(_0x9abea>=this['width']||0x0>_0x9abea){
if(!this['repeat'])continue;
_0x9abea=(_0x9abea%this['width']+this['width'])%this['width'];

}if(_0x9abea=this['data'][_0x55227d][_0x9abea])(_0x22a377=this['anims'][_0x9abea-0x1])?_0x22a377['draw'](_0x1258c9,_0x13adbd):this['tiles']['drawTile'](_0x1258c9,_0x13adbd,_0x9abea-0x1,this['tilesize']);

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

},'loadLevel':function(_0x3aabff){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x3eddac=0x0;
_0x3eddac<_0x3aabff['entities']['length'];
_0x3eddac++){
var _0x1d0450=_0x3aabff['entities'][_0x3eddac];
this['spawnEntity'](_0x1d0450['type'],_0x1d0450['x'],_0x1d0450['y'],_0x1d0450['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x3eddac=0x0;
_0x3eddac<_0x3aabff['layer']['length'];
_0x3eddac++)if(_0x1d0450=_0x3aabff['layer'][_0x3eddac],'collision'==_0x1d0450['name'])this['collisionMap']=new ig['CollisionMap'](_0x1d0450['tilesize'],_0x1d0450['data']);
else{
var _0x147ae1=new ig['BackgroundMap'](_0x1d0450['tilesize'],_0x1d0450['data'],_0x1d0450['tilesetName']);
_0x147ae1['anims']=this['backgroundAnims'][_0x1d0450['tilesetName']]||{

},_0x147ae1['repeat']=_0x1d0450['repeat'],_0x147ae1['distance']=_0x1d0450['distance'],_0x147ae1['foreground']=!!_0x1d0450['foreground'],_0x147ae1['preRender']=!!_0x1d0450['preRender'],_0x147ae1['name']=_0x1d0450['name'],this['backgroundMaps']['push'](_0x147ae1);

}for(_0x3eddac=0x0;
_0x3eddac<this['entities']['length'];
_0x3eddac++)this['entities'][_0x3eddac]['ready']();

},'loadLevelDeferred':function(_0x2d34ba){
this['_levelToLoad']=_0x2d34ba;

},'getMapByName':function(_0x57b0e7){
if('collision'==_0x57b0e7)return this['collisionMap'];
for(var _0x3bdb0a=0x0;
_0x3bdb0a<this['backgroundMaps']['length'];
_0x3bdb0a++)if(this['backgroundMaps'][_0x3bdb0a]['name']==_0x57b0e7)return this['backgroundMaps'][_0x3bdb0a];
return null;

},'getEntityByName':function(_0x31633a){
return this['namedEntities'][_0x31633a];

},'getEntitiesByType':function(_0x1c4a25){
_0x1c4a25='string'===typeof _0x1c4a25?ig['global'][_0x1c4a25]:_0x1c4a25;
for(var _0x5e40a3=[],_0x201956=0x0;
_0x201956<this['entities']['length'];
_0x201956++){
var _0x2f18cf=this['entities'][_0x201956];
_0x2f18cf instanceof _0x1c4a25&&!_0x2f18cf['_killed']&&_0x5e40a3['push'](_0x2f18cf);

}return _0x5e40a3;

},'spawnEntity':function(_0x418c41,_0x30d1ae,_0x3ad2fc,_0x525cb3){
var _0x4de722='string'===typeof _0x418c41?ig['global'][_0x418c41]:_0x418c41;
if(!_0x4de722)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x418c41;
return _0x418c41=new _0x4de722(_0x30d1ae,_0x3ad2fc,_0x525cb3||{

}),this['entities']['push'](_0x418c41),_0x418c41['name']&&(this['namedEntities'][_0x418c41['name']]=_0x418c41),_0x418c41;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0xf2032d){
_0xf2032d['name']&&delete this['namedEntities'][_0xf2032d['name']],_0xf2032d['_killed']=!0x0,_0xf2032d['type']=ig['Entity']['TYPE']['NONE'],_0xf2032d['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0xf2032d['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0xf2032d);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x441b2b=0x0;
_0x441b2b<this['_deferredKill']['length'];
_0x441b2b++)this['_deferredKill'][_0x441b2b]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x441b2b]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x106e60 in this['backgroundAnims']){
var _0x441b2b=this['backgroundAnims'][_0x106e60],_0x3ed137;
for(_0x3ed137 in _0x441b2b)_0x441b2b[_0x3ed137]['update']();

}
},'updateEntities':function(){
for(var _0x586ffa=0x0;
_0x586ffa<this['entities']['length'];
_0x586ffa++){
var _0x41e073=this['entities'][_0x586ffa];
_0x41e073['_killed']||_0x41e073['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x800451;
for(_0x800451=0x0;
_0x800451<this['backgroundMaps']['length'];
_0x800451++){
var _0x1df141=this['backgroundMaps'][_0x800451];
if(_0x1df141['foreground'])break;
_0x1df141['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x1df141['draw']();

}this['drawEntities']();
for(_0x800451;
_0x800451<this['backgroundMaps']['length'];
_0x800451++)_0x1df141=this['backgroundMaps'][_0x800451],_0x1df141['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x1df141['draw']();

},'drawEntities':function(){
for(var _0x42f5d2=0x0;
_0x42f5d2<this['entities']['length'];
_0x42f5d2++)this['entities'][_0x42f5d2]['draw']();

},'checkEntities':function(){
for(var _0x313805={

},_0x3a939=0x0;
_0x3a939<this['entities']['length'];
_0x3a939++){
var _0x18ec06=this['entities'][_0x3a939];
if(!(_0x18ec06['type']==ig['Entity']['TYPE']['NONE']&&_0x18ec06['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x18ec06['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x2197e6={

},_0x580d42=Math['floor'](_0x18ec06['pos']['y']/this['cellSize']),_0x5c3de0=Math['floor']((_0x18ec06['pos']['x']+_0x18ec06['size']['x'])/this['cellSize'])+0x1,_0x49ed92=Math['floor']((_0x18ec06['pos']['y']+_0x18ec06['size']['y'])/this['cellSize'])+0x1,_0x427ff7=Math['floor'](_0x18ec06['pos']['x']/this['cellSize']);
_0x427ff7<_0x5c3de0;
_0x427ff7++)for(var _0x492a99=_0x580d42;
_0x492a99<_0x49ed92;
_0x492a99++)if(_0x313805[_0x427ff7]){
if(_0x313805[_0x427ff7][_0x492a99]){
for(var _0x526035=_0x313805[_0x427ff7][_0x492a99],_0x2d34ee=0x0;
_0x2d34ee<_0x526035['length'];
_0x2d34ee++)_0x18ec06['touches'](_0x526035[_0x2d34ee])&&!_0x2197e6[_0x526035[_0x2d34ee]['id']]&&(_0x2197e6[_0x526035[_0x2d34ee]['id']]=!0x0,ig['Entity']['checkPair'](_0x18ec06,_0x526035[_0x2d34ee]));
_0x526035['push'](_0x18ec06);

}else _0x313805[_0x427ff7][_0x492a99]=[_0x18ec06];

}else _0x313805[_0x427ff7]={

},_0x313805[_0x427ff7][_0x492a99]=[_0x18ec06];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x4a41be,_0x3f69e2){
return _0x4a41be['zIndex']-_0x3f69e2['zIndex'];

},'POS_X':function(_0x345b4c,_0x378760){
return _0x345b4c['pos']['x']+_0x345b4c['size']['x']-(_0x378760['pos']['x']+_0x378760['size']['x']);

},'POS_Y':function(_0x461538,_0x10763a){
return _0x461538['pos']['y']+_0x461538['size']['y']-(_0x10763a['pos']['y']+_0x10763a['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.system','impact.impact')['defines'](function(){
ig['System']['inject']({
'fps':0x3c
}),ig['system']&&(ig['system']['fps']=0x3c),ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x13202d=0x1,_0xfc89c0={

};
window['ig']['setAnimation']=function(_0x44b80a,_0x307ce5){
var _0x2f54b1=_0x13202d++;
_0xfc89c0[_0x2f54b1]=!0x0;
var _0x1a4b72=0x3e8/0x3c,_0x56867a=0x3c,_0x3f0798=0x0,_0x1b1563=0x0,_0x2d3c19=0x0,_0x156753=0x0,_0x4848f6=function(){
_0xfc89c0[_0x2f54b1]&&(timestamp=Date['now'](),_0x1b1563=_0x3f0798,_0x3f0798=timestamp,_0x156753=_0x3f0798-_0x1b1563,_0x56867a=0.8*_0x56867a+0.2*(0x3e8/_0x156753),0x3c<_0x56867a&&0x3f<=_0x56867a?(_0x2d3c19=Math['min'](Math['max'](0x2*_0x1a4b72+_0x1b1563-timestamp,0x0),_0x1a4b72),setTimeout(function(){
window['requestAnimationFrame'](_0x4848f6,_0x307ce5);

},_0x2d3c19),_0x44b80a(timestamp)):(window['requestAnimationFrame'](_0x4848f6,_0x307ce5),_0x44b80a()));

};
return window['requestAnimationFrame'](_0x4848f6,_0x307ce5),_0x2f54b1;

},window['ig']['clearAnimation']=function(_0xf1fc69){
delete _0xfc89c0[_0xf1fc69];

};

}else window['ig']['setAnimation']=function(_0x52af58){
return window['setInterval'](_0x52af58,0x3e8/0x3c);

},window['ig']['clearAnimation']=function(_0x321d9b){
window['clearInterval'](_0x321d9b);

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0xd773fc=Date['now'](),_0x1514e2=(_0xd773fc-ig['Timer']['_last'])/0x3e8;
0x0>_0x1514e2&&(_0x1514e2=0x0),ig['Timer']['time']+=Math['min'](_0x1514e2,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0xd773fc;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['requires']('impact.impact')['defines'](function(){
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x1eb5d7,_0x335951){
_0x335951['imageSmoothingEnabled']=_0x335951['msImageSmoothingEnabled']=_0x335951['mozImageSmoothingEnabled']=_0x335951['oImageSmoothingEnabled']=!0x1,_0x1eb5d7['style']['imageRendering']='-moz-crisp-edges',_0x1eb5d7['style']['imageRendering']='-o-crisp-edges',_0x1eb5d7['style']['imageRendering']='-webkit-optimize-contrast',_0x1eb5d7['style']['imageRendering']='crisp-edges',_0x1eb5d7['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x2d1517,_0x5de64c){
_0x5de64c['imageSmoothingEnabled']=_0x5de64c['msImageSmoothingEnabled']=_0x5de64c['oImageSmoothingEnabled']=!0x0,_0x2d1517['style']['imageRendering']='',_0x2d1517['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x329aaa=!0x1;
try{
_0x329aaa=window['self']!==window['top'],!0x1===_0x329aaa&&(_0x329aaa=0x0<window['frames']['length']);

}catch(_0x3bc2b5){
_0x329aaa=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x510f05){
var _0x6810fc=_0x510f05['target']['tagName'];
if(!('INPUT'==_0x6810fc||'TEXTAREA'==_0x6810fc)){
if(_0x6810fc='keydown'==_0x510f05['type']?_0x510f05['keyCode']:0x2==_0x510f05['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x329aaa&&0x0>_0x6810fc&&window['focus'](),('touchstart'==_0x510f05['type']||'mousedown'==_0x510f05['type'])&&this['mousemove'](_0x510f05),_0x6810fc=this['bindings'][_0x6810fc])this['actions'][_0x6810fc]=!0x0,this['locks'][_0x6810fc]||(this['presses'][_0x6810fc]=!0x0,this['locks'][_0x6810fc]=!0x0),_0x510f05['stopPropagation'](),_0x510f05['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'initMouse':function(){
this['parent'](),ig['system']['canvas']['addEventListener']('mouseleave',this['mouseleave']['bind'](this),!0x1);

},'mousemove':function(_0x5534ca){
this['parent'](_0x5534ca);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x16a702){

}
},'mouseleave':function(){
this['clearState']('click');

},'keyup':function(_0x137bc7){
this['parent'](_0x137bc7);
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x35abee){

}
},'clearState':function(_0x17c71a){
this['actions'][_0x17c71a]=!0x1;

},'clearAllState':function(){
for(var _0x238216 in this['actions'])this['clearState'](_0x238216);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x2e7f8c,_0x893758){
this['x']=_0x2e7f8c||0x0,this['y']=_0x893758||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x3e7841){
return typeof _0x3e7841===this['valType']&&(this['y']=_0x3e7841),this['y'];

},'col':function(_0x17a65b){
return typeof _0x17a65b===this['valType']&&(this['x']=_0x17a65b),this['x'];

},'add':function(_0x159a40){
return _0x159a40 instanceof Vector2?(this['x']+=_0x159a40['x'],this['y']+=_0x159a40['y']):(this['x']+=_0x159a40,this['y']+=_0x159a40),this;

},'sub':function(_0x1e4989){
return _0x1e4989 instanceof Vector2?(this['x']-=_0x1e4989['x'],this['y']-=_0x1e4989['y']):(this['x']-=_0x1e4989,this['y']-=_0x1e4989),this;

},'mul':function(_0x228c40){
return _0x228c40 instanceof Vector2?(this['x']*=_0x228c40['x'],this['y']*=_0x228c40['y']):(this['x']*=_0x228c40,this['y']*=_0x228c40),this;

},'div':function(_0x27599c){
return _0x27599c instanceof Vector2?(0x0!=_0x27599c['x']&&(this['x']/=_0x27599c['x']),0x0!=_0x27599c['y']&&(this['y']/=_0x27599c['y'])):0x0!=_0x27599c&&(this['x']/=_0x27599c,this['y']/=_0x27599c),this;

},'equals':function(_0xa53faf){
return this['x']==_0xa53faf['x']&&this['y']==_0xa53faf['y'];

},'dot':function(_0x4457f2){
return this['x']*_0x4457f2['x']+this['y']*_0x4457f2['y'];

},'cross':function(_0x36c225){
return this['x']*_0x36c225['y']-this['y']*_0x36c225['x'];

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

},'angleTo':function(_0x36801c){
return Math['acos'](this['dot'](_0x36801c)/(this['length']()*_0x36801c['length']()));

},'toArray':function(_0x4a2215){
return[this['x'],this['y']]['slice'](0x0,_0x4a2215||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x1e75a9,_0x471ca2){
return this['x']=_0x1e75a9,this['y']=_0x471ca2,this;

},'unit':function(){
var _0x1ecef6=this['length']();
if(0x0<_0x1ecef6)return new Vector2(this['x']/_0x1ecef6,this['y']/_0x1ecef6);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x26301d=this['x'];
return this['x']=-this['y'],this['y']=_0x26301d,this;

},'turnLeft':function(){
var _0x3f0984=this['x'];
return this['x']=this['y'],this['y']=-_0x3f0984,this;

},'rotate':function(_0x561290){
var _0x5c10de=this['clone']();
return this['x']=_0x5c10de['x']*Math['cos'](_0x561290)-_0x5c10de['y']*Math['sin'](_0x561290),this['y']=_0x5c10de['x']*Math['sin'](_0x561290)+_0x5c10de['y']*Math['cos'](_0x561290),this;

}
},Vector2['negative']=function(_0x58f020){
return new Vector2(-_0x58f020['x'],-_0x58f020['y']);

},Vector2['add']=function(_0x1a1329,_0x369a85){
return _0x369a85 instanceof Vector2?new Vector2(_0x1a1329['x']+_0x369a85['x'],_0x1a1329['y']+_0x369a85['y']):new Vector2(_0x1a1329['x']+v,_0x1a1329['y']+v);

},Vector2['subtract']=function(_0x26cfef,_0x5e8ab8){
return _0x5e8ab8 instanceof Vector2?new Vector2(_0x26cfef['x']-_0x5e8ab8['x'],_0x26cfef['y']-_0x5e8ab8['y']):new Vector2(_0x26cfef['x']-v,_0x26cfef['y']-v);

},Vector2['multiply']=function(_0x468754,_0x33a12b){
return _0x33a12b instanceof Vector2?new Vector2(_0x468754['x']*_0x33a12b['x'],_0x468754['y']*_0x33a12b['y']):new Vector2(_0x468754['x']*v,_0x468754['y']*v);

},Vector2['divide']=function(_0x3bbebf,_0x1f0616){
return _0x1f0616 instanceof Vector2?new Vector2(_0x3bbebf['x']/_0x1f0616['x'],_0x3bbebf['y']/_0x1f0616['y']):new Vector2(_0x3bbebf['x']/v,_0x3bbebf['y']/v);

},Vector2['equals']=function(_0x4b9139,_0x1f9c02){
return _0x4b9139['x']==_0x1f9c02['x']&&_0x4b9139['y']==_0x1f9c02['y'];

},Vector2['dot']=function(_0x1a1aca,_0x568439){
return _0x1a1aca['x']*_0x568439['x']+_0x1a1aca['y']*_0x568439['y'];

},Vector2['cross']=function(_0x52d6bb,_0x29aae7){
return _0x52d6bb['x']*_0x29aae7['y']-_0x52d6bb['y']*_0x29aae7['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x187479,_0x14cfcd,_0x31aadd,_0x4d3c35){
this['r']=_0x187479||0x0,this['g']=_0x14cfcd||0x0,this['b']=_0x31aadd||0x0,this['a']=_0x4d3c35||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x696397=this['r']['toString'](0x10),_0x3ba032=this['g']['toString'](0x10),_0x407c4b=this['b']['toString'](0x10);
0x2>_0x696397['length'];
)_0x696397='0'+_0x696397;
for(;
0x2>_0x3ba032['length'];
)_0x3ba032='0'+_0x3ba032;
for(;
0x2>_0x407c4b['length'];
)_0x407c4b='0'+_0x407c4b;
return'#'+_0x696397+_0x3ba032+_0x407c4b;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'font','source':'media/fonts/excluded'
},{
'name':'montserrat','source':'media/fonts/excluded-italic'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x286c16=document['createElement']('style');
_0x286c16['type']='text/css';
for(var _0x3a8912='',_0x553ab1=0x0;
_0x553ab1<this['fonts']['length'];
_0x553ab1++)var _0x15b8f4=this['fonts'][_0x553ab1],_0x3a8912=_0x3a8912+('@font-face\x20{
font-family:\x20\x27'+_0x15b8f4['name']+'\x27;
src:\x20url(\x27'+_0x15b8f4['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x15b8f4['source']+'.ttf\x27)\x20format(\x27truetype\x27)
}');
_0x286c16['appendChild'](document['createTextNode'](_0x3a8912)),document['head']['appendChild'](_0x286c16);

}
},'isValid':function(){
for(var _0x52a643=0x0;
_0x52a643<this['fonts']['length'];
_0x52a643++)if(!this['_isValidName'](this['fonts'][_0x52a643]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x70ab58){
return-0x1==_0x70ab58['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x4bd8f7,_0x1db331){
this['onload']=_0x4bd8f7,this['onerror']=_0x1db331;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x3500d7=[],_0x4bfc26=0x0;
_0x4bfc26<this['fontInfo']['fonts']['length'];
_0x4bfc26++){
var _0x294c4d=new FontFaceObserver(this['fontInfo']['fonts'][_0x4bfc26]['name']);
_0x3500d7['push'](_0x294c4d['load']());

}Promise['all'](_0x3500d7)['then'](this['onload'])['catch'](this['onerror']);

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
'version':'1.1.1','JQUERYAVAILABLE':!0x1,'init':function(){
this['JQUERYAVAILABLE']=this['_jqueryAvailable']();

},'_jqueryAvailable':function(){
return'undefined'!==typeof jQuery;

},'addEvent':function(_0x2d57b4,_0x4483d2,_0x4b7ed8,_0x409ec2){
if(this['JQUERYAVAILABLE'])_0x2d57b4['on'](_0x4483d2,_0x4b7ed8);
else _0x2d57b4['addEventListener'](_0x4483d2,_0x4b7ed8,_0x409ec2);

},'create':function(_0x33b063){
return this['JQUERYAVAILABLE']?$('<'+_0x33b063+'>'):ig['$new'](_0x33b063);

},'getElementByClass':function(_0x2f1658){
return this['JQUERYAVAILABLE']?$('.'+_0x2f1658):document['getElementsByClassName'](_0x2f1658);

},'getElementById':function(_0x25ee82){
return this['JQUERYAVAILABLE']?0x0<$(_0x25ee82)['length']?$(_0x25ee82):null:ig['$'](_0x25ee82);

},'appendChild':function(_0x376411,_0x10c056){
this['JQUERYAVAILABLE']?_0x376411['append'](_0x10c056):_0x376411['appendChild'](_0x10c056);

},'appendToBody':function(_0x58d91a){
this['JQUERYAVAILABLE']?$('body')['append'](_0x58d91a):document['body']['appendChild'](_0x58d91a);

},'removeChild':function(_0x351dca,_0x4c14ae){
this['JQUERYAVAILABLE']?_0x351dca['remove'](_0x4c14ae):_0x351dca['removeChild'](_0x4c14ae);

},'removeFromBody':function(_0x10ec40){
this['JQUERYAVAILABLE']?$(_0x10ec40)['remove']():document['body']['removeChild'](_0x10ec40);

},'text':function(_0x2798d7,_0x41df24){
this['JQUERYAVAILABLE']?_0x2798d7['text'](_0x41df24):_0x2798d7['innerText']=_0x41df24;

},'val':function(_0xfa758c,_0x17c523){
this['JQUERYAVAILABLE']?_0xfa758c['val'](_0x17c523):_0xfa758c['value']=_0x17c523;

},'getVal':function(_0x410db6){
return this['JQUERYAVAILABLE']?_0x410db6['val']():_0x410db6['value'];

},'getAttr':function(_0x58c7eb,_0x1e8ec0){
return this['JQUERYAVAILABLE']?_0x58c7eb['attr'](_0x1e8ec0):_0x58c7eb['getAttribute'](_0x1e8ec0);

},'getText':function(_0x2b1065){
return this['JQUERYAVAILABLE']?_0x2b1065['text']():_0x2b1065['innerText'];

},'html':function(_0x489a41,_0x30851c){
this['JQUERYAVAILABLE']?_0x489a41['html'](_0x30851c):_0x489a41['innerHTML']=_0x30851c;

},'resize':function(_0x3e225b,_0x2e9ffa,_0x6e31d1){
if(this['JQUERYAVAILABLE'])_0x3e225b['width'](_0x2e9ffa['toFixed'](0x2)),_0x3e225b['height'](_0x6e31d1['toFixed'](0x2));
else{
var _0x5de976=_0x3e225b['style']['visibility'];
_0x2e9ffa='width:'+_0x2e9ffa['toFixed'](0x2)+'px;
\x20height:'+_0x6e31d1['toFixed'](0x2)+'px;
',this['attr'](_0x3e225b,'style',_0x2e9ffa),_0x3e225b['style']['visibility']=_0x5de976;

}
},'resizeOffsetLeft':function(_0x2d84a0,_0x13574d,_0x355360,_0x2f15f6){
if(this['JQUERYAVAILABLE'])_0x2d84a0['width'](_0x13574d['toFixed'](0x2)),_0x2d84a0['height'](_0x355360['toFixed'](0x2)),_0x2d84a0['css']('left',_0x2f15f6);
else{
var _0x4f5dcf=_0x2d84a0['style']['visibility'];
_0x13574d='width:'+_0x13574d['toFixed'](0x2)+'px;
\x20height:'+_0x355360['toFixed'](0x2)+'px;
\x20left:\x20'+_0x2f15f6['toFixed'](0x2)+'px;
',this['attr'](_0x2d84a0,'style',_0x13574d),_0x2d84a0['style']['visibility']=_0x4f5dcf;

}
},'resizeOffset':function(_0xbc7f76,_0x5aa2ae,_0x4e5871,_0x56cd79,_0x17d1b4){
if(this['JQUERYAVAILABLE'])_0xbc7f76['width'](_0x5aa2ae['toFixed'](0x2)),_0xbc7f76['height'](_0x4e5871['toFixed'](0x2)),_0xbc7f76['css']('left',_0x56cd79),_0xbc7f76['css']('top',_0x17d1b4);
else{
var _0x27d6b2=_0xbc7f76['style']['visibility'];
_0x5aa2ae='width:'+_0x5aa2ae['toFixed'](0x2)+'px;
\x20height:'+_0x4e5871['toFixed'](0x2)+'px;
\x20left:\x20'+_0x56cd79['toFixed'](0x2)+'px;
\x20top:\x20'+_0x17d1b4['toFixed'](0x2)+'px;
',this['attr'](_0xbc7f76,'style',_0x5aa2ae),_0xbc7f76['style']['visibility']=_0x27d6b2;

}
},'css':function(_0x2b6193,_0x1d3917){
if(this['JQUERYAVAILABLE'])_0x2b6193['css'](_0x1d3917);
else{
var _0xa35b3='',_0x1a0506;
for(_0x1a0506 in _0x1d3917)_0xa35b3+=_0x1a0506+':'+_0x1d3917[_0x1a0506]+';
';
this['attr'](_0x2b6193,'style',_0xa35b3);

}
},'getOffsets':function(_0x3732d1){
return this['JQUERYAVAILABLE']?(_0x3732d1=_0x3732d1['offset'](),{
'left':_0x3732d1['left'],'top':_0x3732d1['top']
}):{
'left':_0x3732d1['offsetLeft'],'top':_0x3732d1['offsetTop']
};

},'attr':function(_0xdcac65,_0x371fc1,_0x4b97a6){
if('undefined'===typeof _0x4b97a6)return this['JQUERYAVAILABLE']?_0xdcac65['attr'](_0x371fc1):_0xdcac65['getAttribute'](_0x371fc1);
this['JQUERYAVAILABLE']?_0xdcac65['attr'](_0x371fc1,_0x4b97a6):_0xdcac65['setAttribute'](_0x371fc1,_0x4b97a6);

},'show':function(_0xcab1e){
_0xcab1e&&'undefined'!==typeof _0xcab1e&&(this['JQUERYAVAILABLE']?(_0xcab1e['show'](),_0xcab1e['css']('visibility','visible')):_0xcab1e&&(_0xcab1e['style']?_0xcab1e['style']['visibility']='visible':_0xcab1e[0x0]&&(_0xcab1e[0x0]['style']['visibility']='visible')));

},'hide':function(_0x2795a0){
_0x2795a0&&'undefined'!==typeof _0x2795a0&&(this['JQUERYAVAILABLE']?(_0x2795a0['hide'](),_0x2795a0['css']('visibility','hidden')):_0x2795a0&&(_0x2795a0['style']?_0x2795a0['style']['visibility']='hidden':_0x2795a0[0x0]&&(_0x2795a0[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x5351ce){
for(var _0x4397f9=window['location']['search']['substring'](0x1)['split']('&'),_0x2f0296=0x0;
_0x2f0296<_0x4397f9['length'];
_0x2f0296++){
var _0x29b1bd=_0x4397f9[_0x2f0296]['match'](/([^=]+?)=(.+)/);
if(_0x29b1bd&&decodeURIComponent(_0x29b1bd[0x1])==_0x5351ce)return decodeURIComponent(_0x29b1bd[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x108c72=this['getQueryVariable']('device');
if(_0x108c72)switch(_0x108c72){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x5a7295=this['getQueryVariable']('force-rotate');
if(_0x5a7295)switch(_0x5a7295){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
},'setZIndex':function(_0x1630e3,_0x15f331){
this['JQUERYAVAILABLE']?_0x1630e3['css']('zIndex',_0x15f331):_0x1630e3&&(_0x1630e3['style']?_0x1630e3['style']['zIndex']=_0x15f331:_0x1630e3[0x0]&&(_0x1630e3[0x0]['style']['zIndex']=_0x15f331));

}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x1,'disableStretchToFitOnMobileFlag':!0x0,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x780,0x438)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x780,0x438)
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
},'init':function(_0x2beb53){
this['domHandler']=_0x2beb53;
if('undefined'===typeof _0x2beb53)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x3c4f1a=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x3c4f1a['x'],this['mobile']['actualSize']['y']/_0x3c4f1a['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x4b37b9=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x4b37b9=_0x4b37b9['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x3c4f1a['x']*_0x4b37b9,this['mobile']['actualSize']['y']=_0x3c4f1a['y']*_0x4b37b9,this['scaleRatioMultiplier']['x']=_0x4b37b9,this['scaleRatioMultiplier']['y']=_0x4b37b9;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x3c4f1a=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x3c4f1a['x'],this['desktop']['actualSize']['y']/_0x3c4f1a['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x4b37b9=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x4b37b9=_0x4b37b9['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x3c4f1a['x']*_0x4b37b9,this['desktop']['actualSize']['y']=_0x3c4f1a['y']*_0x4b37b9,this['scaleRatioMultiplier']['x']=_0x4b37b9,this['scaleRatioMultiplier']['y']=_0x4b37b9);

},'resizeLayers':function(){
for(var _0x4d23c4=0x0;
_0x4d23c4<this['coreDivsToResize']['length'];
_0x4d23c4++){
var _0x1decfc=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x4d23c4]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x14dcf5=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x26e924=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x14dcf5&&(_0x14dcf5=0x0),0x0>_0x26e924&&(_0x26e924=0x0),ig['domHandler']['resizeOffset'](_0x1decfc,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x14dcf5,_0x26e924);
var _0x144c7a=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x1decfc,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x144c7a=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x14dcf5=Math['min'](_0x144c7a['x'],_0x144c7a['y']),_0x144c7a=this['mobile']['actualResolution']['y']*_0x14dcf5,_0x3e059c=this['mobile']['actualResolution']['x']*_0x14dcf5,_0x14dcf5=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x144c7a/0x2),_0x26e924=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x3e059c/0x2);
0x0>_0x14dcf5&&(_0x14dcf5=0x0),0x0>_0x26e924&&(_0x26e924=0x0),ig['domHandler']['resizeOffset'](_0x1decfc,Math['floor'](_0x144c7a),Math['floor'](_0x3e059c),_0x14dcf5,_0x26e924);

}
}
}else ig['domHandler']['resize'](_0x1decfc,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x1decfc,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x14dcf5=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x26e924=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x14dcf5&&(_0x14dcf5=0x0),0x0>_0x26e924&&(_0x26e924=0x0),ig['domHandler']['resizeOffset'](_0x1decfc,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x14dcf5,_0x26e924));

}for(var _0x2fae97 in this['adsToResize'])_0x4d23c4=ig['domHandler']['getElementById']('#'+_0x2fae97),_0x1decfc=ig['domHandler']['getElementById']('#'+_0x2fae97+'-Box'),_0x144c7a=(window['innerWidth']-this['adsToResize'][_0x2fae97]['box-width'])/0x2+'px',_0x14dcf5=(window['innerHeight']-this['adsToResize'][_0x2fae97]['box-height'])/0x2+'px',_0x4d23c4&&ig['domHandler']['css'](_0x4d23c4,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x1decfc&&ig['domHandler']['css'](_0x1decfc,{
'left':_0x144c7a,'top':_0x14dcf5
});
_0x4d23c4=ig['domHandler']['getElementById']('#canvas'),_0x1decfc=ig['domHandler']['getOffsets'](_0x4d23c4),_0x4d23c4=_0x1decfc['left'],_0x1decfc=_0x1decfc['top'],_0x144c7a=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x2fae97 in this['dynamicClickableEntityDivs']){
_0x14dcf5=ig['domHandler']['getElementById']('#'+_0x2fae97);
if(ig['ua']['mobile']){
var _0x3e059c=this['dynamicClickableEntityDivs'][_0x2fae97]['entity_pos_x'],_0x201070=this['dynamicClickableEntityDivs'][_0x2fae97]['entity_pos_y'],_0x582cc1=this['dynamicClickableEntityDivs'][_0x2fae97]['width'],_0x26e924=this['dynamicClickableEntityDivs'][_0x2fae97]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x3e059c=Math['floor'](_0x4d23c4+_0x3e059c*this['scaleRatioMultiplier']['x'])+'px',_0x201070=Math['floor'](_0x1decfc+_0x201070*this['scaleRatioMultiplier']['y'])+'px',_0x582cc1=Math['floor'](_0x582cc1*this['scaleRatioMultiplier']['x'])+'px',_0x26e924=Math['floor'](_0x26e924*this['scaleRatioMultiplier']['y'])+'px'):(_0x3e059c=Math['floor'](_0x3e059c*this['sizeRatio']['x'])+'px',_0x201070=Math['floor'](_0x201070*this['sizeRatio']['y'])+'px',_0x582cc1=Math['floor'](_0x582cc1*this['sizeRatio']['x'])+'px',_0x26e924=Math['floor'](_0x26e924*this['sizeRatio']['y'])+'px');

}else _0x3e059c=this['dynamicClickableEntityDivs'][_0x2fae97]['entity_pos_x'],_0x201070=this['dynamicClickableEntityDivs'][_0x2fae97]['entity_pos_y'],_0x582cc1=this['dynamicClickableEntityDivs'][_0x2fae97]['width'],_0x26e924=this['dynamicClickableEntityDivs'][_0x2fae97]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x3e059c=Math['floor'](_0x3e059c*this['sizeRatio']['x'])+'px',_0x201070=Math['floor'](_0x201070*this['sizeRatio']['y'])+'px',_0x582cc1=Math['floor'](_0x582cc1*this['sizeRatio']['x'])+'px',_0x26e924=Math['floor'](_0x26e924*this['sizeRatio']['y'])+'px'):(_0x3e059c=Math['floor'](_0x4d23c4+_0x3e059c*this['scaleRatioMultiplier']['x'])+'px',_0x201070=Math['floor'](_0x1decfc+_0x201070*this['scaleRatioMultiplier']['y'])+'px',_0x582cc1=Math['floor'](_0x582cc1*this['scaleRatioMultiplier']['x'])+'px',_0x26e924=Math['floor'](_0x26e924*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x14dcf5,{
'float':'left','position':'absolute','left':_0x3e059c,'top':_0x201070,'width':_0x582cc1,'height':_0x26e924,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x2fae97]['font-size']&&ig['domHandler']['css'](_0x14dcf5,{
'font-size':this['dynamicClickableEntityDivs'][_0x2fae97]['font-size']*_0x144c7a+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x18cfe8=!0x1,_0x18cfe8=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0xfd7a45=this['domHandler']['getElementById']('#orientate'),_0x212324=this['domHandler']['getElementById']('#game');
_0x18cfe8?(this['domHandler']['show'](_0xfd7a45),this['domHandler']['hide'](_0x212324)):(this['domHandler']['show'](_0x212324),this['domHandler']['hide'](_0xfd7a45));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x11ff08 in this['adsToResize']){
var _0xb7bf09=ig['domHandler']['getElementById']('#'+_0x11ff08),_0x1515cf=ig['domHandler']['getElementById']('#'+_0x11ff08+'-Box'),_0x177587=(window['innerWidth']-this['adsToResize'][_0x11ff08]['box-width'])/0x2+'px',_0x514b9f=(window['innerHeight']-this['adsToResize'][_0x11ff08]['box-height'])/0x2+'px';
_0xb7bf09&&ig['domHandler']['css'](_0xb7bf09,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x1515cf&&ig['domHandler']['css'](_0x1515cf,{
'left':_0x177587,'top':_0x514b9f
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x4ce02d){
return _0x4ce02d['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x333a5d){
return _0x333a5d['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x56b6a7){
return _0x56b6a7['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x5a0ba5){
window['scrollTo'](0x0,0x1),_0x5a0ba5['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x261f96=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x115070='ontouchstart'in document['documentElement'];
if(_0x261f96&&_0x115070){
var _0x27a2c2=_0x261f96=!0x1,_0x56025b=0x0,_0x491b51=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x261f96=!0x0);

}catch(_0x4a26de){

}try{
if(_0x261f96)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x38cff8){

}_0x261f96=document['head']||document['body'],_0x115070=document['createElement']('style'),_0x115070['type']='text/css',_0x115070['styleSheet']?_0x115070['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x115070['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x261f96['appendChild'](_0x115070);
try{
addEventListener('test',null,{
get 'passive'(){
_0x27a2c2=!0x0;

}
});

}catch(_0x29dfed){

}document['addEventListener']('touchstart',function(_0x35210c){
0x1===_0x35210c['touches']['length']&&(_0x56025b=_0x35210c['touches'][0x0]['clientY'],_0x491b51=0x0===window['pageYOffset']);

},!!_0x27a2c2&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x1cbe02){
var _0x26c2fc;
if(_0x26c2fc=_0x491b51){
_0x491b51=!0x1,_0x26c2fc=_0x1cbe02['touches'][0x0]['clientY'];
var _0x1cc1c2=_0x26c2fc-_0x56025b;
_0x26c2fc=(_0x56025b=_0x26c2fc,0x0<_0x1cc1c2);

}if(_0x26c2fc)return _0x1cbe02['preventDefault']();

},!!_0x27a2c2&&{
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
},'run':function(_0x12f934,_0x410ec9){
if(this['apiAvailable'][_0x12f934])this['apiAvailable'][_0x12f934](_0x410ec9);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x3e939b){
this['debug']&&console['log']('play\x20sound\x20',_0x3e939b);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x1267ef){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x1267ef?this['stayMuteFlag']=!0x0:_0x1267ef&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x54b11d){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x54b11d?this['stayMuteFlag']=!0x1:_0x54b11d&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x5e7c5a,_0x86b942){
this['parent'](_0x5e7c5a,_0x86b942);
for(var _0x22e99d in _0x5e7c5a)this['soundList'][_0x22e99d]=_0x22e99d,ig['music']['add'](_0x5e7c5a[_0x22e99d]['path']+'.*',_0x22e99d);
_0x86b942&&_0x86b942['loop']&&(ig['music']['loop']=_0x86b942['loop']);

},'play':function(_0x48960d){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x48960d?ig['music']['play'](_0x48960d):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0xbb0cca){
console['log']('impactmusic:',_0xbb0cca),ig['music']['volume']=0x0>_0xbb0cca?0x0:isNaN(_0xbb0cca)?0x1:0x1<_0xbb0cca?0x1:_0xbb0cca;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x59c151){
this['parent'](_0x59c151),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x2fb1a3){
this['parent'](_0x2fb1a3),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x1094f1,_0x255c51){
this['parent'](_0x1094f1,_0x255c51);
for(var _0xe3cc32 in _0x1094f1){
var _0x361151=new ig['Sound'](_0x1094f1[_0xe3cc32]['path']+'.*');
this['soundList'][_0xe3cc32]=_0x361151;

}
},'play':function(_0x20bcff){
this['stayMuteFlag']||('object'===typeof _0x20bcff?(console['log'](_0x20bcff+'\x20exists'),_0x20bcff['play']()):'string'===typeof _0x20bcff&&this['soundList'][_0x20bcff]['play']());

},'stop':function(_0x1f71a1){
this['parent'](_0x1f71a1),_0x1f71a1['stop']();

},'volume':function(_0x684824){
ig['soundManager']['volume']=0x0>_0x684824?0x0:isNaN(_0x684824)?0x1:0x1<_0x684824?0x1:_0x684824;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x3d1add){
this['parent'](_0x3d1add),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x573820){
this['parent'](_0x573820),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x20faf7,_0x5a2351){
this['parent'](_0x20faf7,_0x5a2351);
for(var _0x19a06b in _0x20faf7){
var _0x183ee8=_0x20faf7[_0x19a06b]['path'],_0x183ee8=new Howl({
'src':[_0x183ee8+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x183ee8+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x19a06b]=_0x183ee8;

}
},'play':function(_0x58c625){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x58c625?_0x58c625['play']():'string'===typeof _0x58c625&&this['soundList'][_0x58c625]['play']());

},'stop':function(_0x59b666){
this['parent'](_0x59b666),'object'===typeof _0x59b666?_0x59b666['stop']():'string'===typeof _0x59b666&&this['soundList'][_0x59b666]['stop']();

},'volume':function(_0x238897){
for(var _0x5a2c00 in this['soundList']){
if(0x0>_0x238897){
this['soundList'][_0x5a2c00]['volume'](0x0);
break;

}isNaN(_0x238897)?this['soundList'][_0x5a2c00]['volume'](0x1):0x1<_0x238897?this['soundList'][_0x5a2c00]['volume'](0x1):this['soundList'][_0x5a2c00]['volume'](_0x238897);

}
},'getVolume':function(){
for(var _0x4d7579 in this['soundList'])return this['soundList'][_0x4d7579]['volume']();

},'mute':function(_0x26a4e4){
this['parent'](_0x26a4e4),Howler['mute'](!0x0);

},'unmute':function(_0x7a308f){
this['parent'](_0x7a308f),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x2bc6b7,_0x15213d){
this['parent'](_0x2bc6b7,_0x15213d);
for(var _0x453b79 in _0x2bc6b7){
var _0x24cbea=_0x2bc6b7[_0x453b79]['path'],_0x24cbea=new Howl({
'src':[_0x24cbea+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x24cbea+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x453b79]=_0x24cbea;

}
},'play':function(_0x1c02a6){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x1c02a6)this['bgmPlaying']=!0x0,_0x1c02a6['play']();
else{
if('string'===typeof _0x1c02a6)this['bgmPlaying']=!0x0,this['soundList'][_0x1c02a6]['play']();
else for(var _0x334116 in this['soundList']){
this['soundList'][_0x334116]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x5ac71c){
this['parent'](_0x5ac71c);
if(this['bgmPlaying']){
for(var _0x1e6006 in this['soundList'])this['soundList'][_0x1e6006]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x599f4){
console['log']('howler',_0x599f4);
for(var _0x544c50 in this['soundList']){
if(0x0>_0x599f4){
this['soundList'][_0x544c50]['volume'](0x0);
break;

}isNaN(_0x599f4)?this['soundList'][_0x544c50]['volume'](0x1):0x1<_0x599f4?this['soundList'][_0x544c50]['volume'](0x1):this['soundList'][_0x544c50]['volume'](_0x599f4);

}
},'getVolume':function(){
for(var _0x706f98 in this['soundList'])return this['soundList'][_0x706f98]['volume']();

},'mute':function(_0x1086b4){
this['parent'](_0x1086b4),Howler['mute'](!0x0);

},'unmute':function(_0x32e6c5){
this['parent'](_0x32e6c5),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x195730,_0x48e374){
this['parent'](_0x195730,_0x48e374);
for(var _0x312760 in _0x195730){
this['soundList'][_0x312760]=_0x312760;
var _0x10dff5=_0x195730[_0x312760]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x10dff5+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x10dff5+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x195730[_0x312760]['startMp3'],'end':_0x195730[_0x312760]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x28c26c){
console['log']('jukebox:',_0x28c26c),0x0>=_0x28c26c?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x28c26c)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x28c26c?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x28c26c);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x2f3d6a){
this['parent'](_0x2f3d6a),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x1e5343){
this['parent'](_0x1e5343),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x413e6a){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x3b1364){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x1dd897){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x413e6a));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x413e6a,this['initWebAudio'](_0x413e6a));

},'initWebAudio':function(_0x1ab490){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x3e2719='start',_0x14a3f7='stop',_0x15197b=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x15197b['start']&&(_0x3e2719='noteOn'),this['webaudio']['compatibility']['start']=_0x3e2719,'function'!==typeof _0x15197b['stop']&&(_0x14a3f7='noteOff'),this['webaudio']['compatibility']['stop']=_0x14a3f7;
for(var _0x112e2d in _0x1ab490){
this['soundList'][_0x112e2d]=_0x112e2d;
var _0x14a3f7=_0x1ab490[_0x112e2d]['path'],_0x3e2719=_0x14a3f7+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x3b3cbe=_0x14a3f7+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x3b3cbe=_0x3e2719):(_0x14a3f7=navigator['userAgent']['toLowerCase'](),-0x1!=_0x14a3f7['indexOf']('safari')&&-0x1>=_0x14a3f7['indexOf']('chrome')&&(_0x3b3cbe=_0x3e2719),_0x14a3f7['indexOf']('win64')&&(_0x3b3cbe=_0x3e2719));
var _0x2658fd=new XMLHttpRequest();
_0x2658fd['open']('GET',_0x3b3cbe,!0x0),_0x2658fd['responseType']='arraybuffer',_0x2658fd['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x2658fd['response'],function(_0x43b080){
this['webaudio']['buffer']=_0x43b080,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x3b3cbe+'\x22.');

});

}['bind'](this),_0x2658fd['send']();
if(0x4==_0x2658fd['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x17a09a){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x1ab490));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x48f621=function(){
var _0x478af5=webaudio['context'],_0x290a35=_0x478af5['createBuffer'](0x1,0x1,0x5622),_0x1b0c40=_0x478af5['createBufferSource']();
_0x1b0c40['buffer']=_0x290a35,_0x1b0c40['connect'](_0x478af5['destination']),'undefined'===typeof _0x1b0c40['start']?_0x1b0c40['noteOn'](0x0):_0x1b0c40['start'](0x0),setTimeout(function(){
(_0x1b0c40['playbackState']===_0x1b0c40['PLAYING_STATE']||_0x1b0c40['playbackState']===_0x1b0c40['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x48f621,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x48f621,!0x1);

}
},'initHTML5Audio':function(_0x26917e){
if(this['useHTML5Audio']&&this['audio']){
var _0x450b84=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x450b84['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x450b84['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x450b84['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x450b84['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x450b84['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x450b84['canPlayType']('audio/x-m4a;
')||_0x450b84['canPlayType']('audio/m4a;
')||_0x450b84['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x450b84['canPlayType']('audio/x-mp4;
')||_0x450b84['canPlayType']('audio/mp4;
')||_0x450b84['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x450b84['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x50c0d0 in _0x26917e){
this['soundList'][_0x50c0d0]=_0x50c0d0;
var _0x25ebbf=_0x26917e[_0x50c0d0]['path'],_0x450b84=_0x25ebbf+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x25ebbf=_0x25ebbf+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x255f92=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x255f92=_0x450b84:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x255f92=_0x25ebbf);
if(_0x255f92){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x255f92=_0x25ebbf):(_0x26917e=navigator['userAgent']['toLowerCase'](),-0x1!=_0x26917e['indexOf']('safari')&&-0x1>=_0x26917e['indexOf']('chrome')&&(_0x255f92=_0x25ebbf)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x255f92,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x255f92,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x17ea76=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x17ea76,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x17ea76,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x137235,_0x773cf6){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x773cf6&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0xfe1038='start',_0x56b5ec='stop',_0x3e559d=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x3e559d['start']&&(_0xfe1038='noteOn'),this['webaudio']['compatibility']['start']=_0xfe1038,'function'!==typeof _0x3e559d['stop']&&(_0x56b5ec='noteOff'),this['webaudio']['compatibility']['stop']=_0x56b5ec,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x5ef8f3){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x137235||isNaN(_0x137235))_0x137235=0x0,this['pausedTime']&&(_0x137235=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x137235,this['webaudio']['buffer']['duration']-_0x137235),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x137235));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x137235);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x250f22=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x137235)&&(_0x137235=0x0,this['pausedTime']&&(_0x137235=this['pausedTime'])),_0xfe1038=this['_duration']-_0x137235,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x5b6365=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x5b6365;

}this['play']();

}['bind'](this),0x3e8*_0xfe1038+this['playDelay']),0x4===_0x250f22['readyState']||!_0x250f22['readyState']&&navigator['isCocoonJS'])_0x250f22['readyState']=0x4,_0x250f22['currentTime']=_0x137235,_0x250f22['muted']=this['muteFlag']||_0x250f22['muted'],_0x250f22['volume']=this['_volume'],setTimeout(function(){
_0x250f22['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x2472af=function(){
typeof('function'==this['play'])&&(this['play'](),_0x250f22['removeEventListener']('canplaythrough',_0x2472af,!0x1));

}['bind'](this);
_0x250f22['addEventListener']('canplaythrough',_0x2472af,!0x1);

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
var _0x35cf92=this['audio'];
0x4==_0x35cf92['readyState']&&(this['pausedTime']=_0x35cf92['currentTime'],_0x35cf92['currentTime']=0x0,_0x35cf92['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x3a5e9b){
if(isNaN(_0x3a5e9b)||null==_0x3a5e9b)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x3a5e9b,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x5fbd4f){
this['parent'](_0x5fbd4f),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x549d1e){
this['parent'](_0x549d1e),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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
},'button':{
'path':'media/audio/sfx/button'
},'select':{
'path':'media/audio/sfx/select'
},'crash':{
'path':'media/audio/sfx/crash'
},'landed':{
'path':'media/audio/sfx/landed'
},'landing':{
'path':'media/audio/sfx/landing'
},'warning':{
'path':'media/audio/sfx/warning'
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

},'muteSFX':function(_0x5944cf){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x5944cf);

},'muteBGM':function(_0x4f0efe){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x4f0efe);

},'unmuteSFX':function(_0x27ba69){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x27ba69);

},'unmuteBGM':function(_0x4eaf32){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x4eaf32);

},'muteAll':function(_0x51deba){
this['muteSFX'](_0x51deba),this['muteBGM'](_0x51deba);

},'unmuteAll':function(_0x4e56e9){
this['unlockWebAudio'](),this['unmuteSFX'](_0x4e56e9),this['unmuteBGM'](_0x4e56e9);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x31d3ed;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x562888=this['bgmPlayer']['jukeboxPlayer'];
if(_0x562888){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x31d3ed=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x107f5c=0.1;
ig['ua']['mobile']&&(_0x107f5c=0.115,ig['ua']['android']&&(_0x107f5c=0.45,_0x31d3ed&&(_0x107f5c=0.3))),_0x562888['settings']['spritemap']['music']&&(_0x31d3ed=_0x562888['settings']['spritemap']['music']['end']-_0x107f5c,_0x562888['getCurrentTime']()>=_0x31d3ed&&(_0x31d3ed=_0x562888['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x562888['play'](_0x31d3ed,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x107f5c)):_0x562888['setCurrentTime'](_0x31d3ed)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x31d3ed=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x107f5c=0.1,ig['ua']['mobile']&&(_0x107f5c=0.115,ig['ua']['android']&&(_0x107f5c=0.45,_0x31d3ed&&(_0x107f5c=0.3))),_0x562888=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x562888=0.05),ig['music']['currentTrack']&&(_0x31d3ed=ig['music']['currentTrack']['duration']-_0x107f5c,ig['music']['currentTrack']['currentTime']>=_0x31d3ed&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x562888,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x107f5c)):ig['music']['currentTrack']['currentTime']=_0x562888)));

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.visibility-handler')['requires']('plugins.audio.sound-handler')['defines'](function(){
ig['VisibilityHandler']=ig['Class']['extend']({
'version':'1.1.1','config':{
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
var _0x481c82=null;
return this['browserPrefixes']['forEach'](function(_0x59ab7b){
if(this['getHiddenPropertyName'](_0x59ab7b)in document)return _0x481c82=_0x59ab7b;

}['bind'](this)),_0x481c82;

},'getHiddenPropertyName':function(_0x5e4e05){
return _0x5e4e05?_0x5e4e05+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x1ce2ee){
return(_0x1ce2ee?_0x1ce2ee:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x53d8b7){
return _0x53d8b7?_0x53d8b7+'VisibilityState':'visibilityState';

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

},'focus':function(_0x221c82){
window['focus']&&_0x221c82&&window['focus']();

},'handleDelayedEvent':function(_0x3b0e13){
if(!this['hasView']()||'pause'===_0x3b0e13['type']||'pageHide'===_0x3b0e13['type']||'blur'===_0x3b0e13['type']||'focusout'===_0x3b0e13['type']){
if('blur'===_0x3b0e13['type']||'focusout'===_0x3b0e13['type']){
if(_0x3b0e13['srcElement']&&('INPUT'===_0x3b0e13['srcElement']['tagName']||'TEXTAREA'===_0x3b0e13['srcElement']['tagName']))return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x3b0e13);

}if('focus'===_0x3b0e13['type']||'focusin'===_0x3b0e13['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x3b0e13);

},'startDelayedEventHandler':function(_0x73c7f){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x4b7a0e){
this['handleDelayedEvent'](_0x4b7a0e);

}['bind'](this,_0x73c7f),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x73c7f):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x3b50e3){
this['handleDelayedEvent'](_0x3b50e3);

}['bind'](this,_0x73c7f),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x73c7f):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x400ae8){
this['handleDelayedEvent'](_0x400ae8);

}['bind'](this,_0x73c7f),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x73c7f);

},'onChange':function(_0x32a742){
this['startDelayedEventHandler'](_0x32a742);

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

},'isSet':function(_0x4f72c5){
return null!==this['get'](_0x4f72c5);

},'initUnset':function(_0x1cfe78,_0x4d8f07){
null===this['get'](_0x1cfe78)&&this['set'](_0x1cfe78,_0x4d8f07);

},'get':function(_0x5517c5){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x5517c5));

}catch(_0x1e6d58){
return window['localStorage']['getItem'](_0x5517c5);

}
},'getInt':function(_0x11a931){
return~~this['get'](_0x11a931);

},'getFloat':function(_0x48d518){
return parseFloat(this['get'](_0x48d518));

},'getBool':function(_0xb00c06){
return!!this['get'](_0xb00c06);

},'key':function(_0x2582ab){
return this['isCapable']()?window['localStorage']['key'](_0x2582ab):null;

},'set':function(_0x8fd1d9,_0x1ca7e9){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x8fd1d9,JSON['stringify'](_0x1ca7e9));

}catch(_0xc6fa09){
console['log'](_0xc6fa09);

}
},'setHighest':function(_0x4c12bc,_0x15e83e){
_0x15e83e>this['getFloat'](_0x4c12bc)&&this['set'](_0x4c12bc,_0x15e83e);

},'remove':function(_0x3774e2){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x3774e2);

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
for(var _0x55d2cd in this['bindings']){
this[_0x55d2cd]=_0x55d2cd;
for(var _0x1f4886=0x0;
_0x1f4886<this['bindings'][_0x55d2cd]['length'];
_0x1f4886++)ig['input']['bind'](this['bindings'][_0x55d2cd][_0x1f4886],_0x55d2cd);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
var _0x4ab266=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']);
return this['pos']['set'](ig['input']['mouse']['x']*_0x4ab266/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']*_0x4ab266/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos']['clone']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x595dfe in this['bindings']){
this[_0x595dfe]=_0x595dfe;
for(var _0x4008c7=0x0;
_0x4008c7<this['bindings'][_0x595dfe]['length'];
_0x4008c7++)ig['input']['bind'](this['bindings'][_0x595dfe][_0x4008c7],_0x595dfe);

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
var _0x11cecb=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x11cecb&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x11cecb;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x1ca373){
return'object'==typeof _0x1ca373?_0x1ca373['pressed']:0x1==_0x1ca373;

},'buttonDown':function(_0xe7b028){
if(_0xe7b028=this['bindings'][_0xe7b028])this['states'][_0xe7b028]=!0x0,this['downLocks'][_0xe7b028]||(this['presses'][_0xe7b028]=!0x0,this['downLocks'][_0xe7b028]=!0x0);

},'buttonUp':function(_0xaac7da){
if((_0xaac7da=this['bindings'][_0xaac7da])&&this['downLocks'][_0xaac7da]&&!this['upLocks'][_0xaac7da])this['states'][_0xaac7da]=!0x1,this['releases'][_0xaac7da]=!0x0,this['upLocks'][_0xaac7da]=!0x0;

},'clearPressed':function(){
for(var _0x31ddd9 in this['releases'])this['states'][_0x31ddd9]=!0x1,this['downLocks'][_0x31ddd9]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x3bdb24,_0x4d7dd5){
this['bindings'][_0x3bdb24]=_0x4d7dd5;

},'unbind':function(_0x7bf285){
this['releases'][this['bindings'][_0x7bf285]]=!0x0,this['bindings'][_0x7bf285]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x2dea2f){
return this['states'][_0x2dea2f];

},'pressed':function(_0x3a0d45){
return this['presses'][_0x3a0d45];

},'released':function(_0x81ae8){
return this['releases'][_0x81ae8];

},'clamp':function(_0x495e4a,_0x1e34a7,_0x202338){
return _0x495e4a<_0x1e34a7?_0x1e34a7:_0x495e4a>_0x202338?_0x202338:_0x495e4a;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x324d70 in this['bindings']){
for(var _0x55da3f=!0x1,_0x106fc3=0x0;
_0x106fc3<this['list']['length'];
_0x106fc3++){
var _0x2c7d75=this['list'][_0x106fc3];
if(_0x2c7d75&&_0x2c7d75['buttons']&&this['buttonPressed'](_0x2c7d75['buttons'][_0x324d70])){
_0x55da3f=!0x0;
break;

}
}_0x55da3f?this['buttonDown'](_0x324d70):this['buttonUp'](_0x324d70);

}for(_0x106fc3=0x0;
_0x106fc3<this['list']['length'];
_0x106fc3++)if((_0x2c7d75=this['list'][_0x106fc3])&&_0x2c7d75['axes']){
_0x324d70=_0x2c7d75['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x55da3f=_0x2c7d75['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x579771=_0x2c7d75['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x2c7d75=_0x2c7d75['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x324d70)?0x0:_0x324d70,this['leftStick']['y']+=isNaN(_0x55da3f)?0x0:_0x55da3f,this['rightStick']['x']+=isNaN(_0x579771)?0x0:_0x579771,this['rightStick']['y']+=isNaN(_0x2c7d75)?0x0:_0x2c7d75;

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
for(var _0x2c241d in this['bindings'])for(var _0x4f7a64=0x0;
_0x4f7a64<this['bindings'][_0x2c241d]['length'];
_0x4f7a64++)ig['gamepadInput']['bind'](this['bindings'][_0x2c241d][_0x4f7a64],_0x2c241d);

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
for(var _0x1aba68=[],_0x558754=0x0;
_0x558754<ig['multitouchInput']['touches']['length'];
_0x558754++){
var _0x2c1aa5=ig['multitouchInput']['touches'][_0x558754];
_0x1aba68['push']({
'x':_0x2c1aa5['x'],'y':_0x2c1aa5['y']
});

}return _0x1aba68;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x20cedd){
if(ig['ua']['touchDevice']){
var _0x5354f5=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x49f1ed=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5354f5=ig['system']['scale']*(_0x5354f5/ ig['system']['realWidth']),_0x49f1ed=ig['system']['scale']*(_0x49f1ed/ ig['system']['realHeight']);
if(_0x20cedd['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x20cedd['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x549aa6={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x549aa6=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x2eea32=0x0;
_0x2eea32<_0x20cedd['touches']['length'];
_0x2eea32++){
var _0x36273c=_0x20cedd['touches'][_0x2eea32];
_0x36273c&&this['touches']['push']({
'x':(_0x36273c['clientX']-_0x549aa6['left'])/_0x5354f5,'y':(_0x36273c['clientY']-_0x549aa6['top'])/_0x49f1ed
});

}
}else this['windowMove'](_0x20cedd);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x348ed4){

}
},'touchdown':function(_0x3529e8){
var _0x14812f=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x50e488=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x14812f=ig['system']['scale']*(_0x14812f/ ig['system']['realWidth']),_0x50e488=ig['system']['scale']*(_0x50e488/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x3529e8);
else{
if(ig['ua']['touchDevice']&&_0x3529e8['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x3529e8['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0xb453f9={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xb453f9=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1f18f2=0x0;
_0x1f18f2<_0x3529e8['touches']['length'];
_0x1f18f2++){
var _0x3d602d=_0x3529e8['touches'][_0x1f18f2];
_0x3d602d&&this['touches']['push']({
'x':(_0x3d602d['clientX']-_0xb453f9['left'])/_0x14812f,'y':(_0x3d602d['clientY']-_0xb453f9['top'])/_0x50e488
});

}
}
}
},'touchup':function(_0x1d9c01){
var _0x445156=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x445156=ig['system']['scale']*(_0x445156/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x1d9c01);
else{
this['lastEventUp']=_0x1d9c01;
var _0x3a254a={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3a254a=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x1d9c01=(_0x1d9c01['changedTouches'][0x0]['clientX']-_0x3a254a['left'])/_0x445156;
for(_0x445156=0x0;
_0x445156<this['touches']['length'];
_0x445156++)this['touches'][_0x445156]['x']>=_0x1d9c01-0x28&&this['touches'][_0x445156]['x']<=_0x1d9c01+0x28&&this['touches']['splice'](_0x445156,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x588396){

}
},'windowKeyDown':function(_0x4401f4){
var _0x37d0e3=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x15d863=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x37d0e3=ig['system']['scale']*(_0x37d0e3/ ig['system']['realWidth']),_0x15d863=ig['system']['scale']*(_0x15d863/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x387c46={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x387c46=ig['system']['canvas']['getBoundingClientRect']()),_0x4401f4=_0x4401f4['changedTouches']?_0x4401f4['changedTouches']:[_0x4401f4];
for(var _0x57efb0=0x0;
_0x57efb0<_0x4401f4['length'];
++_0x57efb0){
for(var _0xcbbd2b=_0x4401f4[_0x57efb0],_0x3c4175='undefined'!=typeof _0xcbbd2b['identifier']?_0xcbbd2b['identifier']:'undefined'!=typeof _0xcbbd2b['pointerId']?_0xcbbd2b['pointerId']:0x1,_0x4deadd=(_0xcbbd2b['clientX']-_0x387c46['left'])/_0x37d0e3,_0xcbbd2b=(_0xcbbd2b['clientY']-_0x387c46['top'])/_0x15d863,_0x39aeb7=0x0;
_0x39aeb7<this['touches']['length'];
++_0x39aeb7)this['touches'][_0x39aeb7]['identifier']==_0x3c4175&&this['touches']['splice'](_0x39aeb7,0x1);
this['touches']['push']({
'x':_0x4deadd,'y':_0xcbbd2b,'identifier':_0x3c4175
});

}for(_0x37d0e3=0x0;
_0x37d0e3<this['touches']['length'];
_0x37d0e3++);

}
},'windowKeyUp':function(_0xa755f6){
_0xa755f6='undefined'!=typeof _0xa755f6['identifier']?_0xa755f6['identifier']:'undefined'!=typeof _0xa755f6['pointerId']?_0xa755f6['pointerId']:0x1;
for(var _0x216e88=0x0;
_0x216e88<this['touches']['length'];
++_0x216e88)this['touches'][_0x216e88]['identifier']==_0xa755f6&&this['touches']['splice'](_0x216e88,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3a61db){

}
},'windowMove':function(_0x5ccbf2){
var _0x2c5fb8=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1256f7=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2c5fb8=ig['system']['scale']*(_0x2c5fb8/ ig['system']['realWidth']),_0x1256f7=ig['system']['scale']*(_0x1256f7/ ig['system']['realHeight']),_0x12f91e={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x12f91e=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x1506da='undefined'!=typeof _0x5ccbf2['identifier']?_0x5ccbf2['identifier']:'undefined'!=typeof _0x5ccbf2['pointerId']?_0x5ccbf2['pointerId']:0x1,_0x614935=0x0;
_0x614935<this['touches']['length'];
++_0x614935)if(this['touches'][_0x614935]['identifier']==_0x1506da){
var _0x823f02=(_0x5ccbf2['clientY']-_0x12f91e['top'])/_0x1256f7;
this['touches'][_0x614935]['x']=(_0x5ccbf2['clientX']-_0x12f91e['left'])/_0x2c5fb8,this['touches'][_0x614935]['y']=_0x823f02;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2621cf){

}
},'clear':function(){
for(var _0x84a2f4=0x0;
_0x84a2f4<this['released']['length'];
++_0x84a2f4)this['released'][_0x84a2f4]&&(this['released']['splice'](_0x84a2f4,0x1),_0x84a2f4--);

},'pollMultitouch':function(_0x45acb4){
!this['multitouchCapable']&&0x1<_0x45acb4&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0xed0418,_0x15319e){
for(var _0x3f888e=0x0;
_0x3f888e<_0x15319e['length'];
_0x3f888e++)for(var _0x4b5de5=0x0;
_0x4b5de5<_0xed0418['length'];
_0x4b5de5++)_0xed0418[_0x4b5de5]['identifier']===_0x15319e[_0x3f888e]['identifier']&&(_0xed0418['splice'](_0x4b5de5,0x1),_0x4b5de5--);

},'updateSizeProperties':function(){
var _0x4887d9=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xd5e5be=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x4887d9/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0xd5e5be/ ig['system']['realHeight']);

},'upgrade':function(_0x37cd95,_0x1bd233,_0x5bc07f){
var _0xc20e99={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xc20e99=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x40cc9b=(_0x5bc07f['clientX']-_0xc20e99['left'])/this['scaleX'],_0xc20e99=(_0x5bc07f['clientY']-_0xc20e99['top'])/this['scaleY'],_0x551268=0x0;
_0x551268<_0x37cd95['length'];
_0x551268++)if(void 0x0!==typeof _0x37cd95[_0x551268]['identifier']&&void 0x0!==typeof _0x5bc07f['identifier']&&_0x5bc07f['identifier']===_0x37cd95[_0x551268]['identifier']){
_0x37cd95['splice'](_0x551268,0x1),_0x1bd233['push']({
'identifier':_0x5bc07f['identifier'],'x':_0x40cc9b,'y':_0xc20e99
});
break;

}
},'updateArray':function(_0x1c445f,_0xecedb){
var _0x178d05={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x178d05=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x119dfc=(_0xecedb['clientX']-_0x178d05['left'])/this['scaleX'],_0x178d05=(_0xecedb['clientY']-_0x178d05['top'])/this['scaleY'],_0xdabe1e=0x0;
_0xdabe1e<_0x1c445f['length'];
_0xdabe1e++)if(void 0x0!==typeof _0x1c445f[_0xdabe1e]['identifier']&&void 0x0!==typeof _0xecedb['identifier']&&_0xecedb['identifier']===_0x1c445f[_0xdabe1e]['identifier']){
_0x1c445f[_0xdabe1e]['x']=_0x119dfc,_0x1c445f[_0xdabe1e]['y']=_0x178d05;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x1c4c9b,_0x1c1e6a){
null===this['get'](_0x1c4c9b)&&this['set'](_0x1c4c9b,_0x1c1e6a);

},'set':function(_0x2751cd,_0x560148){
this['tempData'][_0x2751cd]=JSON['stringify'](_0x560148);

},'setHighest':function(_0x3b36ca,_0xbe79a2){
_0xbe79a2>this['getFloat'](_0x3b36ca)&&this['set'](_0x3b36ca,_0xbe79a2);

},'get':function(_0x38eb8c){
return'undefined'==typeof this['tempData'][_0x38eb8c]?null:JSON['parse'](this['tempData'][_0x38eb8c]);

},'getInt':function(_0x226231){
return~~this['get'](_0x226231);

},'getFloat':function(_0x58bd9c){
return parseFloat(this['get'](_0x58bd9c));

},'getBool':function(_0x435ba0){
return!!this['get'](_0x435ba0);

},'isSet':function(_0x17c2e8){
return null!==this['get'](_0x17c2e8);

},'remove':function(_0x3150a7){
delete this['tempData'][_0x3150a7];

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

}catch(_0x551dd3){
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

},'press':function(_0x486773){
return ig['input']['pressed'](_0x486773)||this['gamepad']&&this['gamepad']['press'](_0x486773)?!0x0:!0x1;

},'held':function(_0x2519a9){
return ig['input']['state'](_0x2519a9)||this['gamepad']&&this['gamepad']['state'](_0x2519a9)?!0x0:!0x1;

},'release':function(_0x5da481){
return ig['input']['released'](_0x5da481)||this['gamepad']&&this['gamepad']['released'](_0x5da481)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x5ba2a2,_0x16ad34,_0x29b2ad,_0x25990a,_0x39fdf6){
return _0x5ba2a2['x']>_0x16ad34+_0x25990a||_0x5ba2a2['x']<_0x16ad34||_0x5ba2a2['y']>_0x29b2ad+_0x39fdf6||_0x5ba2a2['y']<_0x29b2ad?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x20160c){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x2a9115){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x2a9115):null;

},'storageGet':function(_0x38ad8d){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x38ad8d):null;

},'storageSet':function(_0x1f349a,_0x1c76dc){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x1f349a,_0x1c76dc):null;

},'assert':function(_0x41c6c1,_0x1c9c2,_0x56b7a4){
if(_0x1c9c2!==_0x56b7a4)throw'actualValue:'+_0x1c9c2+'\x20not\x20equal\x20to\x20testValue:'+_0x56b7a4+'\x20at\x20'+_0x41c6c1;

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
var _0x94cbda=this['storage']['get'](this['storageName']);
if(null===_0x94cbda||'undefined'===typeof _0x94cbda)_0x94cbda=this['initData']();
for(var _0x47cedd in _0x94cbda)this['sessionData'][_0x47cedd]=_0x94cbda[_0x47cedd];
this['storage']['set'](this['storageName'],_0x94cbda);

},ig['Game']['prototype']['saveAll']=function(){
var _0x1aea17=this['storage']['get'](this['storageName']),_0xc40a1a;
for(_0xc40a1a in _0x1aea17)_0x1aea17[_0xc40a1a]=this['sessionData'][_0xc40a1a];
this['storage']['set'](this['storageName'],_0x1aea17);

},ig['Game']['prototype']['load']=function(_0x203e29){
return this['storage']['get'](this['storageName'])[_0x203e29];

},ig['Game']['prototype']['save']=function(_0x13cdfa,_0x4256ee){
var _0x43228a=this['storage']['get'](this['storageName']);
_0x43228a[_0x13cdfa]=_0x4256ee,this['storage']['set'](this['storageName'],_0x43228a);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bg':new ig['Image']('media/graphics/sprites/bgs/bg.png'),'title':new ig['Image']('media/graphics/sprites/ui/title.png'),'bar0':new ig['Image']('media/graphics/sprites/ui/bar0.png'),'bar1':new ig['Image']('media/graphics/sprites/ui/bar1.png'),'init':function(_0x2c9438,_0x9ce9fc){
this['parent'](_0x2c9438,_0x9ce9fc),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['_endParent']=this['parent'],this['_drawStatus']=0x1,this['draw'](),_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
('undefined'===typeof ig['game']||null==ig['game'])&&setTimeout(function(){
this['_endParent']();

}['bind'](this),0x1f4);

}['bind'](this)):('undefined'===typeof ig['game']||null==ig['game'])&&setTimeout(function(){
this['_endParent']();

}['bind'](this),0x1f4);

},'tapToStartDiv':function(_0x58aa27){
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

}catch(_0x3b6f8b){
console['log'](_0x3b6f8b);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x58aa27&&_0x58aa27();

});

}
},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#54c3f0',ig['system']['context']['clearRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['bg']['draw'](0x0,0x0),this['title']['draw']((ig['system']['width']-this['title']['width'])/0x2,0x5a);
var _0x89d70a=(ig['system']['width']-this['bar0']['width'])/0x2,_0x5909c8=this['_drawStatus']*this['bar1']['width'],_0x8bded7=this['bar1']['height'];
this['bar0']['draw'](_0x89d70a,0x35c),this['bar1']['draw'](_0x89d70a+0x6,0x363,0x0,0x0,_0x5909c8,_0x8bded7),this['drawVersion']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x5b6cb2=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x5b6cb2['save'](),_0x5b6cb2['textBaseline']='bottom',_0x5b6cb2['textAlign']='left',_0x5b6cb2['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x5b6cb2['fillStyle']=fillStyle||'#ffffff',_0x5b6cb2['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x5b6cb2['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x5a82d7){
for(var _0x2ab347=0x0;
_0x2ab347<this['length'];
++_0x2ab347)if(this[_0x2ab347]===_0x5a82d7)return _0x2ab347;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x3acee1=[],_0x3db8f3=0x0;
_0x3db8f3<this['tweens']['length'];
_0x3db8f3++)this['tweens'][_0x3db8f3]['update'](),this['tweens'][_0x3db8f3]['complete']||_0x3acee1['push'](this['tweens'][_0x3db8f3]);
this['tweens']=_0x3acee1;

}
},ig['Entity']['prototype']['tween']=function(_0x3f32e9,_0x29d2fa,_0x24044e){
return _0x3f32e9=new ig['Tween'](this,_0x3f32e9,_0x29d2fa,_0x24044e),this['tweens']['push'](_0x3f32e9),_0x3f32e9;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x533054=0x0;
_0x533054<this['tweens']['length'];
_0x533054++)this['tweens'][_0x533054]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x261a20=0x0;
_0x261a20<this['tweens']['length'];
_0x261a20++)this['tweens'][_0x261a20]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x27b145){
for(var _0x4dad31=0x0;
_0x4dad31<this['tweens']['length'];
_0x4dad31++)this['tweens'][_0x4dad31]['stop'](_0x27b145);

},ig['Tween']=function(_0x3b8851,_0x2bdfb4,_0x2b7e20,_0x3d8be0){
var _0x285a7c={

},_0x265432={

},_0x390c13={

},_0x33f6b4=0x0,_0x971cc4=!0x1,_0x34339f=!0x1,_0x36ceba=!0x1;
this['duration']=_0x2b7e20,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x3d8be0),this['loopNum']=this['loopCount'],this['chain']=function(_0x40591f){
_0x36ceba=_0x40591f;

},this['initEnd']=function(_0x196bbf,_0x24e086,_0xc429d5){
if('object'!==typeof _0x24e086[_0x196bbf])_0xc429d5[_0x196bbf]=_0x24e086[_0x196bbf];
else{
for(subprop in _0x24e086[_0x196bbf])_0xc429d5[_0x196bbf]||(_0xc429d5[_0x196bbf]={

}),this['initEnd'](subprop,_0x24e086[_0x196bbf],_0xc429d5[_0x196bbf]);

}
},this['initStart']=function(_0x49b265,_0x167268,_0x59e6f6,_0x2b0a59){
if('object'!==typeof _0x59e6f6[_0x49b265])'undefined'!==typeof _0x167268[_0x49b265]&&(_0x2b0a59[_0x49b265]=_0x59e6f6[_0x49b265]);
else{
for(subprop in _0x59e6f6[_0x49b265])_0x2b0a59[_0x49b265]||(_0x2b0a59[_0x49b265]={

}),'undefined'!==typeof _0x167268[_0x49b265]&&this['initStart'](subprop,_0x167268[_0x49b265],_0x59e6f6[_0x49b265],_0x2b0a59[_0x49b265]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x33f6b4=0x0,-0x1==_0x3b8851['tweens']['indexOf'](this)&&_0x3b8851['tweens']['push'](this),_0x34339f=!0x0,_0x971cc4=new ig['Timer']();
for(var _0x47044b in _0x2bdfb4)this['initEnd'](_0x47044b,_0x2bdfb4,_0x265432);
for(_0x47044b in _0x265432)this['initStart'](_0x47044b,_0x265432,_0x3b8851,_0x285a7c),this['initDelta'](_0x47044b,_0x390c13,_0x3b8851,_0x265432);

},this['initDelta']=function(_0x580dda,_0x16ff41,_0x2288a9,_0x49a84d){
if('object'!==typeof _0x49a84d[_0x580dda])_0x16ff41[_0x580dda]=_0x49a84d[_0x580dda]-_0x2288a9[_0x580dda];
else{
for(subprop in _0x49a84d[_0x580dda])_0x16ff41[_0x580dda]||(_0x16ff41[_0x580dda]={

}),this['initDelta'](subprop,_0x16ff41[_0x580dda],_0x2288a9[_0x580dda],_0x49a84d[_0x580dda]);

}
},this['propUpdate']=function(_0x4846f1,_0x49e0a1,_0x42874b,_0xe85b5,_0x4696b3){
if('object'!==typeof _0x42874b[_0x4846f1])_0x49e0a1[_0x4846f1]='undefined'!=typeof _0x42874b[_0x4846f1]?_0x42874b[_0x4846f1]+_0xe85b5[_0x4846f1]*_0x4696b3:_0x49e0a1[_0x4846f1];
else{
for(subprop in _0x42874b[_0x4846f1])this['propUpdate'](subprop,_0x49e0a1[_0x4846f1],_0x42874b[_0x4846f1],_0xe85b5[_0x4846f1],_0x4696b3);

}
},this['propSet']=function(_0x2b68ac,_0x4e2a6c,_0x5de22e){
if('object'!==typeof _0x4e2a6c[_0x2b68ac])_0x5de22e[_0x2b68ac]=_0x4e2a6c[_0x2b68ac];
else{
for(subprop in _0x4e2a6c[_0x2b68ac])_0x5de22e[_0x2b68ac]||(_0x5de22e[_0x2b68ac]={

}),this['propSet'](subprop,_0x4e2a6c[_0x2b68ac],_0x5de22e[_0x2b68ac]);

}
},this['update']=function(){
if(!_0x34339f)return!0x1;
if(this['delay']){
if(_0x971cc4['delta']()<this['delay'])return;
this['delay']=0x0,_0x971cc4['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x26da48=(_0x971cc4['delta']()+_0x33f6b4)/this['duration'],_0x26da48=0x1<_0x26da48?0x1:_0x26da48,_0x5c3c29=this['easing'](_0x26da48);
for(property in _0x390c13)this['propUpdate'](property,_0x3b8851,_0x285a7c,_0x390c13,_0x5c3c29);
if(0x1<=_0x26da48){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x36ceba&&_0x36ceba['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x285a7c)this['propSet'](property,_0x285a7c,_0x3b8851);
_0x33f6b4=0x0,_0x971cc4['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x26da48={

},_0x5c3c29={

},ig['merge'](_0x26da48,_0x265432),ig['merge'](_0x5c3c29,_0x285a7c),ig['merge'](_0x285a7c,_0x26da48),ig['merge'](_0x265432,_0x5c3c29);
for(property in _0x265432)this['initDelta'](property,_0x390c13,_0x3b8851,_0x265432);
_0x33f6b4=0x0,_0x971cc4['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x971cc4&&_0x971cc4['delta']&&(_0x33f6b4+=_0x971cc4['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x971cc4&&_0x971cc4['reset']&&_0x971cc4['reset']();

},this['stop']=function(_0x5e55b4){
_0x5e55b4&&(this['loop']=this['complete']=this['paused']=!0x1,_0x33f6b4+=_0x2b7e20,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x1b4b2d){
return _0x1b4b2d;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x22dda6){
return _0x22dda6*_0x22dda6;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x1c2af2){
return-_0x1c2af2*(_0x1c2af2-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x30a83d){
return 0x1>(_0x30a83d*=0x2)?0.5*_0x30a83d*_0x30a83d:-0.5*(--_0x30a83d*(_0x30a83d-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x8015c2){
return _0x8015c2*_0x8015c2*_0x8015c2;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x1bd9c9){
return--_0x1bd9c9*_0x1bd9c9*_0x1bd9c9+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x4cc538){
return 0x1>(_0x4cc538*=0x2)?0.5*_0x4cc538*_0x4cc538*_0x4cc538:0.5*((_0x4cc538-=0x2)*_0x4cc538*_0x4cc538+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x7d1ddb){
return _0x7d1ddb*_0x7d1ddb*_0x7d1ddb*_0x7d1ddb;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x424366){
return-(--_0x424366*_0x424366*_0x424366*_0x424366-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x2051f0){
return 0x1>(_0x2051f0*=0x2)?0.5*_0x2051f0*_0x2051f0*_0x2051f0*_0x2051f0:-0.5*((_0x2051f0-=0x2)*_0x2051f0*_0x2051f0*_0x2051f0-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x4bb0e0){
return _0x4bb0e0*_0x4bb0e0*_0x4bb0e0*_0x4bb0e0*_0x4bb0e0;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x242b8e){
return(_0x242b8e-=0x1)*_0x242b8e*_0x242b8e*_0x242b8e*_0x242b8e+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x5acd25){
return 0x1>(_0x5acd25*=0x2)?0.5*_0x5acd25*_0x5acd25*_0x5acd25*_0x5acd25*_0x5acd25:0.5*((_0x5acd25-=0x2)*_0x5acd25*_0x5acd25*_0x5acd25*_0x5acd25+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x5f47a5){
return-Math['cos'](_0x5f47a5*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x107db4){
return Math['sin'](_0x107db4*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x2b13ce){
return-0.5*(Math['cos'](Math['PI']*_0x2b13ce)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x3500ba){
return 0x0==_0x3500ba?0x0:Math['pow'](0x2,0xa*(_0x3500ba-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x2a9be6){
return 0x1==_0x2a9be6?0x1:-Math['pow'](0x2,-0xa*_0x2a9be6)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x319204){
return 0x0==_0x319204?0x0:0x1==_0x319204?0x1:0x1>(_0x319204*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x319204-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x319204-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x47d110){
return-(Math['sqrt'](0x1-_0x47d110*_0x47d110)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x3edf57){
return Math['sqrt'](0x1- --_0x3edf57*_0x3edf57);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x3364f1){
return 0x1>(_0x3364f1/=0.5)?-0.5*(Math['sqrt'](0x1-_0x3364f1*_0x3364f1)-0x1):0.5*(Math['sqrt'](0x1-(_0x3364f1-=0x2)*_0x3364f1)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x3b2aa4){
var _0x464ae4,_0x4eedd3=0.1,_0x20189d=0.4;
if(0x0==_0x3b2aa4)return 0x0;
if(0x1==_0x3b2aa4)return 0x1;
return _0x20189d||(_0x20189d=0.3),!_0x4eedd3||0x1>_0x4eedd3?(_0x4eedd3=0x1,_0x464ae4=_0x20189d/0x4):_0x464ae4=_0x20189d/(0x2*Math['PI'])*Math['asin'](0x1/_0x4eedd3),-(_0x4eedd3*Math['pow'](0x2,0xa*(_0x3b2aa4-=0x1))*Math['sin'](0x2*(_0x3b2aa4-_0x464ae4)*Math['PI']/_0x20189d));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x4ea4e3){
var _0x2540e8,_0x531a8f=0.1,_0x3230de=0.4;
if(0x0==_0x4ea4e3)return 0x0;
if(0x1==_0x4ea4e3)return 0x1;
return _0x3230de||(_0x3230de=0.3),!_0x531a8f||0x1>_0x531a8f?(_0x531a8f=0x1,_0x2540e8=_0x3230de/0x4):_0x2540e8=_0x3230de/(0x2*Math['PI'])*Math['asin'](0x1/_0x531a8f),_0x531a8f*Math['pow'](0x2,-0xa*_0x4ea4e3)*Math['sin'](0x2*(_0x4ea4e3-_0x2540e8)*Math['PI']/_0x3230de)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x2a346f){
var _0x258c00,_0x466de4=0.1,_0xfbe45d=0.4;
if(0x0==_0x2a346f)return 0x0;
if(0x1==_0x2a346f)return 0x1;
return _0xfbe45d||(_0xfbe45d=0.3),!_0x466de4||0x1>_0x466de4?(_0x466de4=0x1,_0x258c00=_0xfbe45d/0x4):_0x258c00=_0xfbe45d/(0x2*Math['PI'])*Math['asin'](0x1/_0x466de4),0x1>(_0x2a346f*=0x2)?-0.5*_0x466de4*Math['pow'](0x2,0xa*(_0x2a346f-=0x1))*Math['sin'](0x2*(_0x2a346f-_0x258c00)*Math['PI']/_0xfbe45d):0.5*_0x466de4*Math['pow'](0x2,-0xa*(_0x2a346f-=0x1))*Math['sin'](0x2*(_0x2a346f-_0x258c00)*Math['PI']/_0xfbe45d)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0xf331aa){
return _0xf331aa*_0xf331aa*(2.70158*_0xf331aa-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0xf7670d){
return(_0xf7670d-=0x1)*_0xf7670d*(2.70158*_0xf7670d+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x295041){
return 0x1>(_0x295041*=0x2)?0.5*_0x295041*_0x295041*(3.5949095*_0x295041-2.5949095):0.5*((_0x295041-=0x2)*_0x295041*(3.5949095*_0x295041+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x3101c7){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x3101c7);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x4e725e){
return(_0x4e725e/=0x1)<0x1/2.75?7.5625*_0x4e725e*_0x4e725e:_0x4e725e<0x2/2.75?7.5625*(_0x4e725e-=1.5/2.75)*_0x4e725e+0.75:_0x4e725e<2.5/2.75?7.5625*(_0x4e725e-=2.25/2.75)*_0x4e725e+0.9375:7.5625*(_0x4e725e-=2.625/2.75)*_0x4e725e+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x495fb4){
return 0.5>_0x495fb4?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x495fb4):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x495fb4-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x32bfc7,_0x5ef04d){
var _0x2f4baf=_0x32bfc7['length']-0x1,_0x4f3032=_0x2f4baf*_0x5ef04d,_0x29d794=Math['floor'](_0x4f3032),_0x4207e2=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x5ef04d?_0x4207e2(_0x32bfc7[0x0],_0x32bfc7[0x1],_0x4f3032):0x1<_0x5ef04d?_0x4207e2(_0x32bfc7[_0x2f4baf],_0x32bfc7[_0x2f4baf-0x1],_0x2f4baf-_0x4f3032):_0x4207e2(_0x32bfc7[_0x29d794],_0x32bfc7[_0x29d794+0x1>_0x2f4baf?_0x2f4baf:_0x29d794+0x1],_0x4f3032-_0x29d794);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x431a8a){
this['standing']=!0x1,_0x431a8a['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x431a8a['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x431a8a['collision']['slope']){
var _0x13a8a6=_0x431a8a['collision']['slope'];
if(0x0<this['bounciness']){
var _0x5b1c4a=this['vel']['x']*_0x13a8a6['nx']+this['vel']['y']*_0x13a8a6['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x13a8a6['nx']*_0x5b1c4a)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x13a8a6['ny']*_0x5b1c4a)*this['bounciness'];

}else _0x5b1c4a=(this['vel']['x']*_0x13a8a6['x']+this['vel']['y']*_0x13a8a6['y'])/(_0x13a8a6['x']*_0x13a8a6['x']+_0x13a8a6['y']*_0x13a8a6['y']),this['vel']['x']=_0x13a8a6['x']*_0x5b1c4a,this['vel']['y']=_0x13a8a6['y']*_0x5b1c4a,_0x13a8a6=Math['atan2'](_0x13a8a6['x'],_0x13a8a6['y']),_0x13a8a6>this['slopeStanding']['min']&&_0x13a8a6<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x431a8a['pos']['x'],this['pos']['y']=_0x431a8a['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x267c4c){
for(var _0x4b5f3a=0x0;
_0x4b5f3a<this['length'];
++_0x4b5f3a)if(this[_0x4b5f3a]===_0x267c4c)return _0x4b5f3a;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0xefc9b1){
this['_tweens']['push'](_0xefc9b1);

},'remove':function(_0x47a3f1){
_0x47a3f1=this['_tweens']['indexOf'](_0x47a3f1),-0x1!==_0x47a3f1&&this['_tweens']['splice'](_0x47a3f1,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x488222=0x0,_0x595818=null;
_0x488222<this['_tweens']['length'];
)_0x595818=this['_tweens'][_0x488222],_0x595818['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x595818),_0x595818['pause']()),_0x488222++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x4d9e66=0x0;
_0x4d9e66<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x4d9e66]['resume'](),_0x4d9e66++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x4cd91b,_0x2c386a){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x1c99c8=0x0;
for(_0x4cd91b=void 0x0!==_0x4cd91b?_0x4cd91b:ig['game']['tweens']['now']();
_0x1c99c8<this['_tweens']['length'];
)this['_tweens'][_0x1c99c8]['update'](_0x4cd91b)||_0x2c386a?_0x1c99c8++:this['_tweens']['splice'](_0x1c99c8,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x2a21ba){
this['_object']=_0x2a21ba;

},'to':function(_0x2b925b,_0x3b7c5c){
return this['_valuesEnd']=_0x2b925b,void 0x0!==_0x3b7c5c&&(this['_duration']=_0x3b7c5c),this;

},'start':function(_0x43e23d){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x43e23d?_0x43e23d:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x1c6141 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x1c6141]instanceof Array){
if(0x0===this['_valuesEnd'][_0x1c6141]['length'])continue;
this['_valuesEnd'][_0x1c6141]=[this['_object'][_0x1c6141]]['concat'](this['_valuesEnd'][_0x1c6141]);

}void 0x0!==this['_object'][_0x1c6141]&&(this['_valuesStart'][_0x1c6141]=this['_object'][_0x1c6141],!0x1===this['_valuesStart'][_0x1c6141]instanceof Array&&(this['_valuesStart'][_0x1c6141]*=0x1),this['_valuesStartRepeat'][_0x1c6141]=this['_valuesStart'][_0x1c6141]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x39450a=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x39450a,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x4642cb=0x0,_0x4344ea=this['_chainedTweens']['length'];
_0x4642cb<_0x4344ea;
_0x4642cb++)this['_chainedTweens'][_0x4642cb]['stop']();

},'delay':function(_0x53993f){
return this['_delayTime']=_0x53993f,this;

},'repeat':function(_0x149151){
return this['_repeat']=_0x149151,this;

},'repeatDelay':function(_0x19bc5e){
return this['_repeatDelayTime']=_0x19bc5e,this;

},'yoyo':function(_0x15cf41){
return this['_yoyo']=_0x15cf41,this;

},'easing':function(_0x2f5ca9){
return this['_easingFunction']=_0x2f5ca9,this;

},'interpolation':function(_0x580763){
return this['_interpolationFunction']=_0x580763,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x1e393d){
return this['_onStartCallback']=_0x1e393d,this;

},'onUpdate':function(_0x55a75b){
return this['_onUpdateCallback']=_0x55a75b,this;

},'onComplete':function(_0x545787){
return this['_onCompleteCallback']=_0x545787,this;

},'onStop':function(_0x36916a){
return this['_onStopCallback']=_0x36916a,this;

},'onPause':function(_0x5523c9){
return this['_onPauseCallback']=_0x5523c9,this;

},'onResume':function(_0x57ceed){
return this['_onResumeCallback']=_0x57ceed,this;

},'update':function(_0x15a806){
var _0x2ce961,_0x364662,_0x3eca55;
if(_0x15a806<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x364662=(_0x15a806-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x364662=0x1<_0x364662?0x1:_0x364662,_0x3eca55=this['_easingFunction'](_0x364662);
for(_0x2ce961 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x2ce961]){
var _0x271a4f=this['_valuesStart'][_0x2ce961]||0x0,_0x137c6e=this['_valuesEnd'][_0x2ce961];
_0x137c6e instanceof Array?this['_object'][_0x2ce961]=this['_interpolationFunction'](_0x137c6e,_0x3eca55):('string'===typeof _0x137c6e&&(_0x137c6e='+'===_0x137c6e['charAt'](0x0)||'-'===_0x137c6e['charAt'](0x0)?_0x271a4f+parseFloat(_0x137c6e):parseFloat(_0x137c6e)),'number'===typeof _0x137c6e&&(this['_object'][_0x2ce961]=_0x271a4f+(_0x137c6e-_0x271a4f)*_0x3eca55));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x3eca55);
if(0x1===_0x364662){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x2ce961 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x2ce961]&&(this['_valuesStartRepeat'][_0x2ce961]=_valuesStartRepeat[_0x2ce961]+parseFloat(_valuesEnd[_0x2ce961])),this['_yoyo']&&(_0x364662=this['_valuesStartRepeat'][_0x2ce961],this['_valuesStartRepeat'][_0x2ce961]=this['_valuesEnd'][_0x2ce961],this['_valuesEnd'][_0x2ce961]=_0x364662),this['_valuesStart'][_0x2ce961]=this['_valuesStartRepeat'][_0x2ce961];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x15a806+this['_repeatDelayTime']:_0x15a806+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x15a806=0x0;
for(_0x2ce961=this['_chainedTweens']['length'];
_0x15a806<_0x2ce961;
_0x15a806++)this['_chainedTweens'][_0x15a806]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x28d2d1=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x511e19,_0x935e21){
var _0x4f31f2=_0x511e19['length']-0x1,_0x3839a3=_0x4f31f2*_0x935e21,_0x366db0=Math['floor'](_0x3839a3),_0x53f9c0=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x935e21?_0x53f9c0(_0x511e19[0x0],_0x511e19[0x1],_0x3839a3):0x1<_0x935e21?_0x53f9c0(_0x511e19[_0x4f31f2],_0x511e19[_0x4f31f2-0x1],_0x4f31f2-_0x3839a3):_0x53f9c0(_0x511e19[_0x366db0],_0x511e19[_0x366db0+0x1>_0x4f31f2?_0x4f31f2:_0x366db0+0x1],_0x3839a3-_0x366db0);

},'Bezier':function(_0x3905ab,_0x596edb){
for(var _0x1f398f=0x0,_0x5d502c=_0x3905ab['length']-0x1,_0x13df48=Math['pow'],_0x22f79d=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x3f7b32=0x0;
_0x3f7b32<=_0x5d502c;
_0x3f7b32++)_0x1f398f+=_0x13df48(0x1-_0x596edb,_0x5d502c-_0x3f7b32)*_0x13df48(_0x596edb,_0x3f7b32)*_0x3905ab[_0x3f7b32]*_0x22f79d(_0x5d502c,_0x3f7b32);
return _0x1f398f;

},'CatmullRom':function(_0x3bdde9,_0x4160d6){
var _0x2d5f59=_0x3bdde9['length']-0x1,_0x5a00df=_0x2d5f59*_0x4160d6,_0x5b19f5=Math['floor'](_0x5a00df),_0x1d054c=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x3bdde9[0x0]===_0x3bdde9[_0x2d5f59]?(0x0>_0x4160d6&&(_0x5b19f5=Math['floor'](_0x5a00df=_0x2d5f59*(0x1+_0x4160d6))),_0x1d054c(_0x3bdde9[(_0x5b19f5-0x1+_0x2d5f59)%_0x2d5f59],_0x3bdde9[_0x5b19f5],_0x3bdde9[(_0x5b19f5+0x1)%_0x2d5f59],_0x3bdde9[(_0x5b19f5+0x2)%_0x2d5f59],_0x5a00df-_0x5b19f5)):0x0>_0x4160d6?_0x3bdde9[0x0]-(_0x1d054c(_0x3bdde9[0x0],_0x3bdde9[0x0],_0x3bdde9[0x1],_0x3bdde9[0x1],-_0x5a00df)-_0x3bdde9[0x0]):0x1<_0x4160d6?_0x3bdde9[_0x2d5f59]-(_0x1d054c(_0x3bdde9[_0x2d5f59],_0x3bdde9[_0x2d5f59],_0x3bdde9[_0x2d5f59-0x1],_0x3bdde9[_0x2d5f59-0x1],_0x5a00df-_0x2d5f59)-_0x3bdde9[_0x2d5f59]):_0x1d054c(_0x3bdde9[_0x5b19f5?_0x5b19f5-0x1:0x0],_0x3bdde9[_0x5b19f5],_0x3bdde9[_0x2d5f59<_0x5b19f5+0x1?_0x2d5f59:_0x5b19f5+0x1],_0x3bdde9[_0x2d5f59<_0x5b19f5+0x2?_0x2d5f59:_0x5b19f5+0x2],_0x5a00df-_0x5b19f5);

},'Utils':{
'Linear':function(_0x3aa4f0,_0x4b32c7,_0xfbbcfe){
return(_0x4b32c7-_0x3aa4f0)*_0xfbbcfe+_0x3aa4f0;

},'Bernstein':function(_0x5c55be,_0x53156d){
var _0x328945=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x328945(_0x5c55be)/_0x328945(_0x53156d)/_0x328945(_0x5c55be-_0x53156d);

},'Factorial':function(_0x378903){
var _0x153675=0x1;
if(_0x28d2d1[_0x378903])return _0x28d2d1[_0x378903];
for(var _0x4832aa=_0x378903;
0x1<_0x4832aa;
_0x4832aa--)_0x153675*=_0x4832aa;
return _0x28d2d1[_0x378903]=_0x153675;

},'CatmullRom':function(_0x4632b8,_0x19e1da,_0x1e944f,_0x2b452b,_0x583ceb){
_0x4632b8=0.5*(_0x1e944f-_0x4632b8),_0x2b452b=0.5*(_0x2b452b-_0x19e1da);
var _0x5514e3=_0x583ceb*_0x583ceb;
return(0x2*_0x19e1da-0x2*_0x1e944f+_0x4632b8+_0x2b452b)*_0x583ceb*_0x5514e3+(-0x3*_0x19e1da+0x3*_0x1e944f-0x2*_0x4632b8-_0x2b452b)*_0x5514e3+_0x4632b8*_0x583ceb+_0x19e1da;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x4d1e4f=getQueryVariable('webview');
if(_0x4d1e4f)switch(_0x4d1e4f){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x4d1e4f=getQueryVariable('debug'))switch(_0x4d1e4f){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x296076,_0x3dc45a){
this['game']=_0x296076,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x3dc45a);

},'loadLevel':function(_0x591eac){
for(var _0x1bba13 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x12f5f8=ig['domHandler']['getElementById']('#'+_0x1bba13);
ig['domHandler']['hide'](_0x12f5f8);

}return this['currentLevel']=_0x591eac,this['game']['loadLevel'](this['levels'][_0x591eac]),!0x0;

},'loadLevelWithoutEntities':function(_0x49ff8b){
return this['currentLevel']=_0x49ff8b,this['game']['loadLevelWithoutEntities'](this['levels'][_0x49ff8b]),!0x0;

},'append':function(_0x37ab5f){
return newLevels=[],'object'===typeof _0x37ab5f?(_0x37ab5f['constructor']===[]['constructor']?newLevels=_0x37ab5f:newLevels[0x0]=_0x37ab5f,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x3b0a9f){
var _0x2f84b8=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x3b0a9f&&(_0x2f84b8=i);
return 0x0<=_0x2f84b8?this['loadLevel'](_0x2f84b8):!0x1;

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

},'isSet':function(_0x2c1562){
return null!==this['get'](_0x2c1562);

},'initUnset':function(_0x5184a8,_0x18ef90){
null===this['get'](_0x5184a8)&&this['set'](_0x5184a8,_0x18ef90);

},'get':function(_0x4fb351){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x4fb351));

}catch(_0x527681){
return window['localStorage']['getItem'](_0x4fb351);

}
},'getInt':function(_0x2a5f15){
return~~this['get'](_0x2a5f15);

},'getFloat':function(_0x173884){
return parseFloat(this['get'](_0x173884));

},'getBool':function(_0x5ed94c){
return!!this['get'](_0x5ed94c);

},'key':function(_0x2443d6){
return this['isCapable']()?window['localStorage']['key'](_0x2443d6):null;

},'set':function(_0xc3c8fa,_0x4ecf1a){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0xc3c8fa,JSON['stringify'](_0x4ecf1a));

}catch(_0x229fe6){
console['log'](_0x229fe6);

}
},'setHighest':function(_0x2d4b68,_0x49efbc){
_0x49efbc>this['getFloat'](_0x2d4b68)&&this['set'](_0x2d4b68,_0x49efbc);

},'remove':function(_0x5ed781){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x5ed781);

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

}catch(_0xccf3d4){

}
},'requestFullscreen':function(){
var _0x251fbe=document['documentElement'];
_0x251fbe['requestFullscreen']?_0x251fbe['requestFullscreen']():_0x251fbe['webkitRequestFullscreen']?_0x251fbe['webkitRequestFullscreen']():_0x251fbe['mozRequestFullScreen']?_0x251fbe['mozRequestFullScreen']():_0x251fbe['msRequestFullscreen']?_0x251fbe['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x20f2e6){
var _0x289990=ig['Fullscreen']['divs'],_0x5652df;
for(_0x5652df in _0x289990)_0x289990=ig['domHandler']['getElementById']('#'+_0x5652df),ig['domHandler']['hide'](_0x289990);
return this['parent'](_0x20f2e6);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x145236=ig['Fullscreen']['divs'],_0xc04150;
for(_0xc04150 in _0x145236){
var _0x57eaaf=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0xa9d634=ig['domHandler']['getElementById']('#'+_0xc04150),_0x47c0cf=_0x145236[_0xc04150]['entity_pos_x'],_0x6a993e=_0x145236[_0xc04150]['entity_pos_y'],_0x2f0acc=_0x145236[_0xc04150]['width'],_0x4e81a5=_0x145236[_0xc04150]['height'],_0x31dcb6=ig['domHandler']['getElementById']('#canvas'),_0x245e55=ig['domHandler']['getOffsets'](_0x31dcb6);
ig['ua']['mobile']?(_0x31dcb6=_0x245e55['left'],_0x245e55=_0x245e55['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x47c0cf=Math['floor'](_0x31dcb6+_0x47c0cf*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x6a993e=Math['floor'](_0x245e55+_0x6a993e*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x2f0acc=Math['floor'](_0x2f0acc*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4e81a5=Math['floor'](_0x4e81a5*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x47c0cf=Math['floor'](_0x47c0cf*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x6a993e=Math['floor'](_0x6a993e*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2f0acc=Math['floor'](_0x2f0acc*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4e81a5=Math['floor'](_0x4e81a5*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x31dcb6=_0x245e55['left'],_0x245e55=_0x245e55['top'],_0x47c0cf=Math['floor'](_0x31dcb6+_0x47c0cf*_0x57eaaf)+'px',_0x6a993e=Math['floor'](_0x245e55+_0x6a993e*_0x57eaaf)+'px',_0x2f0acc=Math['floor'](_0x2f0acc*_0x57eaaf)+'px',_0x4e81a5=Math['floor'](_0x4e81a5*_0x57eaaf)+'px'),ig['domHandler']['css'](_0xa9d634,{
'float':'left','position':'absolute','left':_0x47c0cf,'top':_0x6a993e,'width':_0x2f0acc,'height':_0x4e81a5,'z-index':0x3
}),_0x145236[_0xc04150]['font-size']&&ig['domHandler']['css'](_0xa9d634,{
'font-size':_0x145236[_0xc04150]['font-size']*_0x57eaaf+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x4fa035,_0x4f3ae4,_0x3125ac){
this['parent'](_0x4fa035,_0x4f3ae4,_0x3125ac),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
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
var _0x4f9d56=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x4f9d56?(ig['domHandler']['show'](_0x4f9d56),ig['domHandler']['attr'](_0x4f9d56,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x5e56a0,_0x17dc9){
_0x5e56a0=this['pos']['x'],_0x17dc9=this['pos']['y'],this['isReady']&&!(this['prevPos']['x']===_0x5e56a0&&this['prevPos']['y']===_0x17dc9)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x5e56a0,this['prevPos']['y']=_0x17dc9);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x5b3edf=this['identifier'],_0x38e11d=this['invisImagePath'],_0xd68475=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0xd68475,'id',_0x5b3edf),ig['domHandler']['attr'](_0xd68475,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x4d64ff=ig['domHandler']['create']('a'),_0x3c04ac=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x3c04ac,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x3c04ac,'src',_0x38e11d),_0x38e11d=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x52442c=ig['domHandler']['getElementById']('#canvas'),_0x52442c=ig['domHandler']['getOffsets'](_0x52442c),_0x2f0a1b=_0x52442c['left'],_0x5ba06c=_0x52442c['top'];
console['log'](_0x52442c['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x52442c=Math['floor'](_0x2f0a1b+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5ba06c=Math['floor'](_0x5ba06c+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x2f0a1b=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x38e11d=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x52442c=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5ba06c=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2f0a1b=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x38e11d=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x52442c=ig['domHandler']['getElementById']('#canvas'),_0x52442c=ig['domHandler']['getOffsets'](_0x52442c),_0x2f0a1b=_0x52442c['left'],_0x5ba06c=_0x52442c['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x52442c=Math['floor'](_0x2f0a1b+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5ba06c=Math['floor'](_0x5ba06c+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2f0a1b=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x38e11d=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x52442c=Math['floor'](_0x2f0a1b+this['pos']['x']*_0x38e11d)+'px',_0x5ba06c=Math['floor'](_0x5ba06c+this['pos']['y']*_0x38e11d)+'px',_0x2f0a1b=Math['floor'](this['size']['x']*_0x38e11d)+'px',_0x38e11d=Math['floor'](this['size']['y']*_0x38e11d)+'px');
ig['domHandler']['css'](_0xd68475,{
'float':'left','position':'absolute','left':_0x52442c,'top':_0x5ba06c,'width':_0x2f0a1b,'height':_0x38e11d,'z-index':0x3
}),ig['domHandler']['addEvent'](_0xd68475,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x4d64ff,_0x3c04ac),ig['domHandler']['appendChild'](_0xd68475,_0x4d64ff),ig['domHandler']['appendToBody'](_0xd68475),ig['Fullscreen']['divs'][_0x5b3edf]={

},ig['Fullscreen']['divs'][_0x5b3edf]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x5b3edf]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x5b3edf]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x5b3edf]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.plugin')['requires']('impact.game','impact.entity','impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x4d6862){
this['parent'](_0x4d6862),ig['game']['mousemove']();

},'mouseleave':function(_0x11c069){
this['parent'](_0x11c069),ig['currentPlane']&&ig['currentPlane']['completeTrajectory']();

}
}),ig['Game']['inject']({
'layers':{
'base':0x0,'popup':0x64
},'update':function(){
this['parent']();
if(ig['input']['pressed']('click')){
for(var _0x989f6c=null,_0x5dbf25=this['entities']['length']-0x1;
-0x1<_0x5dbf25;
_0x5dbf25--){
var _0x47776b=this['entities'][_0x5dbf25];
if(_0x47776b['isClickable']&&_0x47776b['underPointer']()&&(!_0x989f6c||_0x989f6c['zIndex']<_0x47776b['zIndex']))_0x989f6c=_0x47776b;

}_0x989f6c&&'function'===typeof _0x989f6c['clicked']&&_0x989f6c['clicked']();

}if(ig['input']['released']('click')){
_0x989f6c=null;
for(_0x5dbf25=this['entities']['length']-0x1;
-0x1<_0x5dbf25;
_0x5dbf25--)if(_0x47776b=this['entities'][_0x5dbf25],_0x47776b['isClickable']&&_0x47776b['underPointer']()&&(!_0x989f6c||_0x989f6c['zIndex']<_0x47776b['zIndex']))_0x989f6c=_0x47776b;
_0x989f6c&&'function'===typeof _0x989f6c['released']&&_0x989f6c['released']();

}
},'mousemove':function(){
ig['control']&&ig['currentPlane']&&(ig['currentPlane']['updateTrajectory'](),ig['control']['checkLanding']());

}
}),ig['Entity']['inject']({
'isClickable':!0x1,'zIndex':0xa,'underPointer':function(){
var _0x5becbd=ig['game']['io']['getClickPos']();
return this['containPoint']({
'x':_0x5becbd['x']+ig['game']['screen']['x'],'y':_0x5becbd['y']+ig['game']['screen']['y']
});

},'containPoint':function(_0x1d12ec){
var _0x5ec4ec=this['pos']['x'],_0x1e70a1=_0x5ec4ec+this['size']['x'],_0x3ba3c9=this['pos']['y'],_0x162dc5=_0x3ba3c9+this['size']['y'];
return _0x1d12ec['x']>_0x5ec4ec&&_0x1d12ec['x']<_0x1e70a1&&_0x1d12ec['y']>_0x3ba3c9&&_0x1d12ec['y']<_0x162dc5;

},'midX':function(){
return this['pos']['x']+this['size']['x']/0x2;

},'midY':function(){
return this['pos']['y']+this['size']['y']/0x2;

},'rightX':function(){
return this['pos']['x']+this['size']['x'];

},'bottomY':function(){
return this['pos']['y']+this['size']['y'];

},'getCenter':function(){
return{
'x':this['midX'](),'y':this['midY']()
};

},'angleTo':function(_0x1b9707,_0x54ee7a){
var _0x18df5f=this['getCenter']();
return Math['atan2'](_0x54ee7a-_0x18df5f['y'],_0x1b9707-_0x18df5f['x']);

}
}),ig['util']={
'pi2':0x2*Math['PI'],'halfPi':Math['PI']/0x2,'lerp':function(_0x347579,_0x55e78f,_0x58c573){
return _0x58c573=0x0>_0x58c573?0x0:_0x58c573,_0x347579+(_0x55e78f-_0x347579)*(0x1<_0x58c573?0x1:_0x58c573);

},'drawText':function(_0x58cc28,_0x5631fc,_0x2773e2,_0x328c95){
var _0x4ba069=ig['system']['context'];
_0x4ba069['fillStyle']='#222',_0x4ba069['fillText'](_0x58cc28,_0x5631fc+_0x328c95,_0x2773e2+_0x328c95),_0x4ba069['fillStyle']='#FFF',_0x4ba069['fillText'](_0x58cc28,_0x5631fc,_0x2773e2);

},'drawImageScaled':function(_0xbe3861){
ig['system']['context']['drawImage'](_0xbe3861['data'],0x0,0x0,_0xbe3861['width'],_0xbe3861['height'],0x0,0x0,ig['system']['width'],ig['system']['height']);

},'distanceBetweenPoints':function(_0x4a0e9e,_0x41e7f0){
return Math['sqrt'](Math['pow'](_0x4a0e9e['x']-_0x41e7f0['x'],0x2)+Math['pow'](_0x4a0e9e['y']-_0x41e7f0['y'],0x2));

},'distanceBetween':function(_0x1eba38,_0x313725,_0x16dc61,_0x2ef14a){
return Math['sqrt'](Math['pow'](_0x16dc61-_0x1eba38,0x2)+Math['pow'](_0x2ef14a-_0x313725,0x2));

},'angleBetweenPoints':function(_0x216c39,_0x4b3084){
return Math['atan2'](_0x4b3084['y']-_0x216c39['y'],_0x4b3084['x']-_0x216c39['x']);

},'angleBetween':function(_0x2f981d,_0x10615d,_0x231a81,_0x3dc015){
return Math['atan2'](_0x3dc015-_0x10615d,_0x231a81-_0x2f981d);

},'toRad':function(_0x596714){
return _0x596714/0xb4*Math['PI'];

},'toDeg':function(_0x11ee40){
return 0xb4*(_0x11ee40/Math['PI']);

},'randomBetween':function(_0x56d5f2,_0x144da9){
return _0x56d5f2+Math['random']()*(_0x144da9-_0x56d5f2);

},'containPoint':function(_0x5453f3,_0x8b786e){
for(var _0x10da83,_0x2d3a12=0x0;
_0x2d3a12<_0x5453f3['length'];
_0x2d3a12++){
var _0x177d4b=_0x2d3a12+0x1;
_0x177d4b==_0x5453f3['length']&&(_0x177d4b=0x0);
var _0x24cf14=_0x5453f3[_0x2d3a12],_0x177d4b=_0x5453f3[_0x177d4b],_0x24cf14=(_0x8b786e['y']-_0x24cf14['y'])*(_0x177d4b['x']-_0x24cf14['x'])-(_0x8b786e['x']-_0x24cf14['x'])*(_0x177d4b['y']-_0x24cf14['y']);
if(0x0==_0x24cf14)break;
if(0x0===_0x2d3a12)_0x10da83=_0x24cf14;
else{
if(0x0>_0x10da83*_0x24cf14)return!0x1;

}
}return!0x0;

},'getVertices':function(_0x513845,_0x9aebe0,_0x4773ab,_0xa6ac07,_0x10e768){
var _0x536188=Math['sin'](_0x4773ab);
return _0x4773ab=Math['cos'](_0x4773ab),_0xa6ac07/=0x2,_0x10e768/=0x2,[{
'x':_0x513845-_0x10e768*_0x536188-_0xa6ac07*_0x4773ab,'y':_0x9aebe0-_0x10e768*_0x4773ab+_0xa6ac07*_0x536188
},{
'x':_0x513845-_0x10e768*_0x536188+_0xa6ac07*_0x4773ab,'y':_0x9aebe0-_0x10e768*_0x4773ab-_0xa6ac07*_0x536188
},{
'x':_0x513845+_0x10e768*_0x536188+_0xa6ac07*_0x4773ab,'y':_0x9aebe0+_0x10e768*_0x4773ab-_0xa6ac07*_0x536188
},{
'x':_0x513845+_0x10e768*_0x536188-_0xa6ac07*_0x4773ab,'y':_0x9aebe0+_0x10e768*_0x4773ab+_0xa6ac07*_0x536188
}];

},'distanceFromPointToLine':function(_0xdc42eb,_0x2a9537,_0x5eb271){
var _0x4eec08=_0xdc42eb['x'];
_0xdc42eb=_0xdc42eb['y'];
var _0x2dfa0a=_0x2a9537['x'];
_0x2a9537=_0x2a9537['y'];
var _0x5c6f60=_0x5eb271['x'];
_0x5eb271=_0x5eb271['y'];
var _0x54777f=_0x5c6f60-_0x2dfa0a,_0x2c0967=_0x5eb271-_0x2a9537,_0x5d3a3d=_0x54777f*_0x54777f+_0x2c0967*_0x2c0967,_0x4e4a18=-0x1;
return 0x0!=_0x5d3a3d&&(_0x4e4a18=((_0x4eec08-_0x2dfa0a)*_0x54777f+(_0xdc42eb-_0x2a9537)*_0x2c0967)/_0x5d3a3d),0x0>_0x4e4a18||(0x1<_0x4e4a18?(_0x2dfa0a=_0x5c6f60,_0x2a9537=_0x5eb271):(_0x2dfa0a+=_0x4e4a18*_0x54777f,_0x2a9537+=_0x4e4a18*_0x2c0967)),_0x4eec08-=_0x2dfa0a,_0xdc42eb-=_0x2a9537,Math['sqrt'](_0x4eec08*_0x4eec08+_0xdc42eb*_0xdc42eb);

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x42667d,_0x10363a,_0x3f5e0d){
this['parent'](_0x42667d,_0x10363a,_0x3f5e0d),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x42667d=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x10363a=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x42667d['chain'](_0x10363a),_0x42667d['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x3b065f){
for(k in dynamicClickableEntityDivs)if(k==_0x3b065f)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x30285c,_0x447aeb,_0x3f8654){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x30285c)?(ig['game']['showOverlay']([_0x30285c]),$('#'+_0x30285c)['find']('[href]')['attr']('href',_0x447aeb)):this['createClickableOutboundLayer'](_0x30285c,_0x447aeb,'media/graphics/misc/invisible.png',_0x3f8654));

},'createClickableOutboundLayer':function(_0x319f34,_0x486594,_0xb70d5c,_0x457b0a){
var _0x577585=ig['$new']('div');
_0x577585['id']=_0x319f34,document['body']['appendChild'](_0x577585),_0x577585=$('#'+_0x577585['id']),_0x577585['css']('float','left'),_0x577585['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x3fd66a=window['innerHeight']/mobileHeight,_0x30a814=window['innerWidth']/mobileWidth;
_0x577585['css']('left',this['pos']['x']*_0x30a814),_0x577585['css']('top',this['pos']['y']*_0x3fd66a),_0x577585['css']('width',this['size']['x']*_0x30a814),_0x577585['css']('height',this['size']['y']*_0x3fd66a);

}else _0x3fd66a=w/0x2-destW/0x2,_0x30a814=h/0x2-destH/0x2,console['log'](_0x3fd66a,_0x30a814),_0x577585['css']('left',_0x3fd66a+this['pos']['x']*multiplier),_0x577585['css']('top',_0x30a814+this['pos']['y']*multiplier),_0x577585['css']('width',this['size']['x']*multiplier),_0x577585['css']('height',this['size']['y']*multiplier);
_0x457b0a?_0x577585['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x486594+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xb70d5c+'\x27></a>'):_0x577585['html']('<a\x20href=\x27'+_0x486594+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xb70d5c+'\x27></a>'),dynamicClickableEntityDivs[_0x319f34]={

},dynamicClickableEntityDivs[_0x319f34]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x319f34]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x319f34]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x319f34]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/misc/invisible.png'),'enabled':!0x0,'isClickable':!0x0,'scale':0x1,'zIndex':0x258,'alwaysActive':!0x1,'init':function(_0x2b60b0,_0x53a2c5,_0xaa2d84){
this['parent'](_0x2b60b0,_0x53a2c5,_0xaa2d84),this['size']['x']=this['image']['width'],this['size']['y']=this['image']['height'],this['halfSize']={
'x':this['size']['x']/0x2,'y':this['size']['y']/0x2
},this['pos']['x']-=this['halfSize']['x'],this['scaleAnim']=this['tween']({
'scale':0.9
},0.04,{
'loop':ig['Tween']['Loop']['Reverse'],'loopCount':0x1
}),this['layer']=ig['game']['currentLayer'],this['clickTime']=ig['system']['clock']['delta']();

},'clicked':function(){
if(this['enabled']){
var _0x30564a=this['clickTime'];
this['clickTime']=ig['system']['clock']['delta']();
if(!(0.35>this['clickTime']-_0x30564a)&&(this['alwaysActive']||ig['game']['currentLayer']==this['layer']))this['scaleAnim']['start'](),this['callback'](),ig['soundHandler']['sfxPlayer']['play']('button');

}
},'draw':function(){
if(this['enabled']){
var _0x1c2a3c=ig['system']['context'];
_0x1c2a3c['save'](),_0x1c2a3c['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-ig['game']['screen']['x']+this['halfSize']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-ig['game']['screen']['y']+this['halfSize']['y'])),_0x1c2a3c['scale'](this['scale'],this['scale']),this['image']['draw'](-this['halfSize']['x'],-this['halfSize']['y']),_0x1c2a3c['restore']();

}
},'callback':function(){

}
});

}),ig['baked']=!0x0,ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x3bed06){
this['pos']=new Vector2(_0x3bed06['pos']['x'],_0x3bed06['pos']['y']),this['size']=new Vector2(_0x3bed06['size']['x'],_0x3bed06['size']['y']);
var _0x2924fb='more-games',_0x2dfba7='www.google.com',_0x152d6f=!0x1;
_0x3bed06['div_layer_name']&&(_0x2924fb=_0x3bed06['div_layer_name']),_0x3bed06['link']&&(_0x2dfba7=_0x3bed06['link']),_0x3bed06['newWindow']&&(_0x152d6f=_0x3bed06['newWindow']),this['createClickableLayer'](_0x2924fb,_0x2dfba7,_0x152d6f);

},'createClickableLayer':function(_0x117ad8,_0x1b6395,_0x49fc3e){
this['identifier']=_0x117ad8;
var _0xd2a698=ig['domHandler']['getElementById']('#'+_0x117ad8);
_0xd2a698?(ig['domHandler']['show'](_0xd2a698),ig['domHandler']['attr'](_0xd2a698,'href',_0x1b6395)):this['createClickableOutboundLayer'](_0x117ad8,_0x1b6395,this['invisImagePath'],_0x49fc3e);

},'update':function(_0x1c6203,_0x1f7bf9){
this['pos']['x']===_0x1c6203&&this['pos']['y']===_0x1f7bf9||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x39d4f2,_0x25c5cf,_0x914430,_0x198818){
var _0x3db222=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x3db222,'id',_0x39d4f2);
var _0x2ec8f6=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x3db222,'mousedown',function(_0x1a30fe){
_0x1a30fe['preventDefault']();

}),_0x198818?(ig['domHandler']['attr'](_0x2ec8f6,'href',_0x25c5cf),ig['domHandler']['attr'](_0x2ec8f6,'target','_blank')):ig['domHandler']['attr'](_0x2ec8f6,'href',_0x25c5cf),_0x25c5cf=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x25c5cf,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x25c5cf,'src',_0x914430),_0x914430=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x198818=ig['domHandler']['getElementById']('#canvas'),_0x198818=ig['domHandler']['getOffsets'](_0x198818);
var _0xa1b13a=_0x198818['left'],_0x161d41=_0x198818['top'];
console['log'](_0x198818['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x198818=Math['floor'](_0xa1b13a+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x161d41=Math['floor'](_0x161d41+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0xa1b13a=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x914430=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x198818=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x161d41=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0xa1b13a=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x914430=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x198818=ig['domHandler']['getElementById']('#canvas'),_0x198818=ig['domHandler']['getOffsets'](_0x198818),_0xa1b13a=_0x198818['left'],_0x161d41=_0x198818['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x198818=Math['floor'](_0xa1b13a+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x161d41=Math['floor'](_0x161d41+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0xa1b13a=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x914430=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x198818=Math['floor'](_0xa1b13a+this['pos']['x']*_0x914430)+'px',_0x161d41=Math['floor'](_0x161d41+this['pos']['y']*_0x914430)+'px',_0xa1b13a=Math['floor'](this['size']['x']*_0x914430)+'px',_0x914430=Math['floor'](this['size']['y']*_0x914430)+'px');
ig['domHandler']['css'](_0x3db222,{
'float':'left','position':'absolute','left':_0x198818,'top':_0x161d41,'width':_0xa1b13a,'height':_0x914430,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x3db222,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x2ec8f6,_0x25c5cf),ig['domHandler']['appendChild'](_0x3db222,_0x2ec8f6),ig['domHandler']['appendToBody'](_0x3db222),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x39d4f2]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x39d4f2]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x39d4f2]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x39d4f2]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x39d4f2]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x1daf0d,_0x295392,_0x1429bf){
this['parent'](_0x1daf0d,_0x295392,_0x1429bf);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x1429bf&&_0x1429bf['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x1429bf['div_layer_name']?_0x1429bf['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x4c020b=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x4c020b);

},'hide':function(){
var _0x4ebdd7=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x4ebdd7);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x5c76c5,_0x582045,_0x572055){
this['parent'](_0x5c76c5,_0x582045,_0x572055);
if(_0x572055)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x5c76c5=_0x572055['div_layer_name'],console['log']('settings.centralize:',_0x572055['centralize']),_0x572055['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x5c76c5='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x5c76c5,'centralize':centralize
});

}catch(_0x438d03){
console['log'](_0x438d03);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'image':new ig['Image']('media/graphics/sprites/buttons/bt-more-games.png'),'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x368d71,_0x2f628e,_0x5849f5){
this['parent'](_0x368d71,_0x2f628e,_0x5849f5),ig['global']['wm']||(this['div_layer_name']=_0x5849f5['div_layer_name']?_0x5849f5['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this));

},'show':function(){
var _0x14ed1f=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x14ed1f&&ig['domHandler']['show'](_0x14ed1f);

},'hide':function(){
var _0x47b546=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x47b546&&ig['domHandler']['hide'](_0x47b546);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0xd2d884){
this['objectArray']['push'](_0xd2d884);

},'clickObject':function(_0x28f988){
this['isFirstPressed']&&'function'==typeof _0x28f988['clicked']&&(_0x28f988['clicked'](),this['addToClickedObjectList'](_0x28f988)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x28f988['clicking']&&_0x28f988['clicking'](),this['isReleased']&&'function'==typeof _0x28f988['released']&&(_0x28f988['released'](),this['removeFromClickedObjectList'](_0x28f988));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x3c6b04=null,_0x56567b=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x56567b&&(_0x56567b=this['objectArray'][a]['zIndex'],_0x3c6b04=this['objectArray'][a]);
if(null!=_0x3c6b04)null!=this['hoveringItem']?this['hoveringItem']!=_0x3c6b04&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x3c6b04['over']&&_0x3c6b04['over']()):'function'==typeof _0x3c6b04['over']&&_0x3c6b04['over'](),this['hoveringItem']=_0x3c6b04,this['clickObject'](_0x3c6b04),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x3c6b04=0x0;
_0x3c6b04<this['clickedObjectList']['length'];
_0x3c6b04++)_0x56567b=this['clickedObjectList'][_0x3c6b04],'function'==typeof _0x56567b['releasedOutside']&&_0x56567b['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0xf4f7b7){
this['clickedObjectList']['push'](_0xf4f7b7);

},'removeFromClickedObjectList':function(_0x342541){
for(var _0x238191=[],_0x4fb099=0x0;
_0x4fb099<this['clickedObjectList']['length'];
_0x4fb099++){
var _0xfbb661=this['clickedObjectList'][_0x4fb099];
_0xfbb661!=_0x342541&&_0x238191['push'](_0xfbb661);

}this['clickedObjectList']=_0x238191;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0xce0467,_0x78e39c,_0x5b4744){
this['parent'](_0xce0467,_0x78e39c,_0x5b4744);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x2cfc0f,_0x504ceb,_0x5aeceb){
this['parent'](_0x2cfc0f,_0x504ceb,_0x5aeceb),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x140946){
for(k in dynamicClickableEntityDivs)if(k==_0x140946)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x3be084,_0x16896d,_0x1677df){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x3be084)?(ig['game']['showOverlay']([_0x3be084]),$('#'+_0x3be084)['find']('[href]')['attr']('href',_0x16896d)):this['createClickableOutboundLayer'](_0x3be084,_0x16896d,'media/graphics/misc/invisible.png',_0x1677df));

},'createClickableOutboundLayer':function(_0x59a5d7,_0x5c4a94,_0x1e20f2,_0x32d9d7){
var _0x791a9a=ig['$new']('div');
_0x791a9a['id']=_0x59a5d7,document['body']['appendChild'](_0x791a9a),$('#'+_0x791a9a['id'])['css']('float','left'),$('#'+_0x791a9a['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x791a9a['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x791a9a['id'])['css']('position','absolute');
var _0x5ae624=w/0x2-destW/0x2,_0x1cbb40=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x791a9a['id'])['css']('left',this['pos']['x']),$('#'+_0x791a9a['id'])['css']('top',this['pos']['y'])):($('#'+_0x791a9a['id'])['css']('left',_0x5ae624+this['pos']['x']*multiplier),$('#'+_0x791a9a['id'])['css']('top',_0x1cbb40+this['pos']['y']*multiplier)),_0x32d9d7?$('#'+_0x791a9a['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x5c4a94+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1e20f2+'\x27></a>'):$('#'+_0x791a9a['id'])['html']('<a\x20href=\x27'+_0x5c4a94+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1e20f2+'\x27></a>'),dynamicClickableEntityDivs[_0x59a5d7]={

},dynamicClickableEntityDivs[_0x59a5d7]['width']=$('#'+_0x791a9a['id'])['width'](),dynamicClickableEntityDivs[_0x59a5d7]['height']=$('#'+_0x791a9a['id'])['height'](),dynamicClickableEntityDivs[_0x59a5d7]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x59a5d7]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x1b5d8b=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x1b5d8b['length'];
i++)_0x1b5d8b[i]!=this&&(_0x1b5d8b[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x36462b=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x36462b['length'];
i++)_0x36462b[i]!=this&&(_0x36462b[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x1119dc,_0x33b91c,_0x1d9ef0){
this['parent'](_0x1119dc,_0x33b91c,_0x1d9ef0),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x2218e5,_0x3bddd7,_0x1dd907,_0x10d582,_0x8a173a){
return _0x2218e5={
'x':_0x3bddd7,'y':_0x1dd907,'width':_0x10d582,'height':_0x8a173a,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x2218e5
},this['objects']['push'](_0x2218e5),_0x2218e5;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x4fd1ac=ig['system']['tick'];
_0x4fd1ac>0x1/0x3c&&(_0x4fd1ac=0x1/0x3c),this['updateLocalTween'](_0x4fd1ac),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5aeca2){

}
},'addLocalDelayedCall':function(_0x569025,_0x49f3a9){
this['addLocalTweenTo'](null,{

},_0x569025,this['easeNone'],0x0,_0x49f3a9);

},'addLocalTweenTo':function(_0x1172d8,_0x40e84f,_0x1b4166,_0x4713b3,_0x446286,_0x47d0a3){
'undefined'==typeof _0x446286&&(_0x446286=0x0),'undefined'==typeof _0x4713b3&&(_0x4713b3=this['easeNone']),'undefined'==typeof _0x47d0a3&&(_0x47d0a3=null),_0x1b4166={
'obj':_0x1172d8,'endProperties':_0x40e84f,'duration':_0x1b4166,'easing':_0x4713b3,'delay':_0x446286,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x47d0a3
};
for(var _0x728929 in _0x40e84f)Object['hasOwnProperty']['call'](_0x40e84f,_0x728929)&&(_0x1b4166['startProperties'][_0x728929]=_0x1172d8[_0x728929],_0x1b4166['deltaProperties'][_0x728929]=_0x40e84f[_0x728929]-_0x1172d8[_0x728929]);
this['localTweens']['push'](_0x1b4166);

},'updateLocalTween':function(_0x93e542){
for(var _0x53d614=0x0;
_0x53d614<this['localTweens']['length'];
_0x53d614++){
var _0x50d3bc=this['localTweens'][_0x53d614];
if(0x0<_0x50d3bc['delay'])_0x50d3bc['delay']-=_0x93e542;
else{
_0x50d3bc['elapsed']+=_0x93e542;
for(var _0x23aea5 in _0x50d3bc['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x50d3bc['deltaProperties'],_0x23aea5)){
var _0x43b44d=_0x50d3bc['deltaProperties'][_0x23aea5],_0x337307=_0x50d3bc['startProperties'][_0x23aea5],_0x4fca7b=_0x50d3bc['easing'],_0x4941ca=_0x50d3bc['elapsed']/_0x50d3bc['duration'];
0x1<_0x4941ca&&(_0x4941ca=0x1),_0x4941ca=_0x4fca7b(_0x4941ca),_0x50d3bc['obj'][_0x23aea5]=_0x337307+_0x43b44d*_0x4941ca;

}if(_0x50d3bc['elapsed']>=_0x50d3bc['duration']&&(this['localTweens']['splice'](_0x53d614,0x1),_0x53d614--,_0x50d3bc['onComplete']))_0x50d3bc['onComplete']();

}
}
},'quadOut':function(_0x23e363){
return-_0x23e363*(_0x23e363-0x2);

},'quartOut':function(_0x5e2a69){
return-(--_0x5e2a69*_0x5e2a69*_0x5e2a69*_0x5e2a69-0x1);

},'backOut':function(_0x3dad1d){
return(_0x3dad1d-=0x1)*_0x3dad1d*(2.70158*_0x3dad1d+1.70158)+0x1;

},'easeNone':function(_0x2e9870){
return _0x2e9870;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x4b410f=ig['system']['context'];
_0x4b410f['fillStyle']='#ffffff',_0x4b410f['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x4b410f=0x0;
_0x4b410f<this['objects']['length'];
_0x4b410f++){
var _0x209cd5=this['objects'][_0x4b410f];
0x1<_0x209cd5['alpha']&&(_0x209cd5['alpha']=0x1);
if(0x0!=_0x209cd5['scaleX']&&0x0!=_0x209cd5['scaleY']&&0x0<_0x209cd5['alpha'])this[_0x209cd5['drawFunctionName']](_0x209cd5);

}
}
},'drawLogoShield':function(_0x1f1b5d){
this['logoCanvas']||(this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=0x2*Math['max'](ig['system']['width'],ig['system']['height']),this['logoCanvas']['height']=0x2*Math['max'](ig['system']['width'],ig['system']['height']));
var _0x433ddb=this['logoCanvas']['getContext']('2d'),_0x35b3b6=_0x1f1b5d['width']*_0x1f1b5d['scaleX'],_0x37700a=_0x1f1b5d['height']*_0x1f1b5d['scaleY'],_0x102f76=0x0,_0x1fe436=0x0;
_0x433ddb['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x433ddb['save'](),_0x433ddb['fillStyle']='#e35026',_0x433ddb['beginPath'](),_0x433ddb['moveTo'](_0x102f76+0.06*_0x35b3b6,_0x1fe436),_0x433ddb['lineTo'](_0x102f76+0.94*_0x35b3b6,_0x1fe436),_0x433ddb['lineTo'](_0x102f76+0.86*_0x35b3b6,_0x1fe436+0.89*_0x37700a),_0x433ddb['lineTo'](_0x102f76+0.5*_0x35b3b6,_0x1fe436+_0x37700a),_0x433ddb['lineTo'](_0x102f76+0.14*_0x35b3b6,_0x1fe436+0.89*_0x37700a),_0x433ddb['closePath'](),_0x433ddb['fill'](),_0x433ddb['fillStyle']='#ee652b',_0x433ddb['beginPath'](),_0x433ddb['moveTo'](_0x102f76+0.5*_0x35b3b6,_0x1fe436+0.07*_0x37700a),_0x433ddb['lineTo'](_0x102f76+0.86*_0x35b3b6,_0x1fe436+0.07*_0x37700a),_0x433ddb['lineTo'](_0x102f76+0.79*_0x35b3b6,_0x1fe436+0.84*_0x37700a),_0x433ddb['lineTo'](_0x102f76+0.5*_0x35b3b6,_0x1fe436+0.92*_0x37700a),_0x433ddb['closePath'](),_0x433ddb['fill'](),_0x433ddb['restore'](),_0x102f76=ig['system']['width']/0x2+_0x1f1b5d['x']-_0x35b3b6/0x2,_0x1fe436=ig['system']['height']/0x2+_0x1f1b5d['y']-_0x37700a/0x2,_0x433ddb=ig['system']['context'],_0x433ddb['globalAlpha']=_0x1f1b5d['alpha'],_0x433ddb['drawImage'](this['logoCanvas'],0x0,0x0,_0x35b3b6,_0x37700a,_0x102f76,_0x1fe436,_0x35b3b6,_0x37700a),_0x433ddb['globalAlpha']=0x1;

},'drawLetterM':function(_0xccdd05){
var _0xff9168=ig['system']['context'],_0x9e9ccb=_0xccdd05['width']*_0xccdd05['scaleX'],_0x1ef3c3=_0xccdd05['height']*_0xccdd05['scaleY'],_0x25327d=ig['system']['width']/0x2+_0xccdd05['x']-_0x9e9ccb/0x2,_0x3fb22e=ig['system']['height']/0x2+_0xccdd05['y']-_0x1ef3c3/0x2;
_0xff9168['save'](),_0xff9168['globalAlpha']=_0xccdd05['alpha'],_0xff9168['fillStyle']='#ffffff',_0xff9168['beginPath'](),_0xff9168['moveTo'](_0x25327d+0.25*_0x9e9ccb,_0x3fb22e+0.2*_0x1ef3c3),_0xff9168['lineTo'](_0x25327d+0.4*_0x9e9ccb,_0x3fb22e+0.2*_0x1ef3c3),_0xff9168['lineTo'](_0x25327d+0.5*_0x9e9ccb,_0x3fb22e+0.37*_0x1ef3c3),_0xff9168['lineTo'](_0x25327d+0.6*_0x9e9ccb,_0x3fb22e+0.2*_0x1ef3c3),_0xff9168['lineTo'](_0x25327d+0.75*_0x9e9ccb,_0x3fb22e+0.2*_0x1ef3c3),_0xff9168['lineTo'](_0x25327d+0.75*_0x9e9ccb,_0x3fb22e+0.7*_0x1ef3c3),_0xff9168['lineTo'](_0x25327d+0.6*_0x9e9ccb,_0x3fb22e+0.7*_0x1ef3c3),_0xff9168['lineTo'](_0x25327d+0.6*_0x9e9ccb,_0x3fb22e+0.45*_0x1ef3c3),_0xff9168['lineTo'](_0x25327d+0.5*_0x9e9ccb,_0x3fb22e+0.63*_0x1ef3c3),_0xff9168['lineTo'](_0x25327d+0.4*_0x9e9ccb,_0x3fb22e+0.45*_0x1ef3c3),_0xff9168['lineTo'](_0x25327d+0.4*_0x9e9ccb,_0x3fb22e+0.7*_0x1ef3c3),_0xff9168['lineTo'](_0x25327d+0.25*_0x9e9ccb,_0x3fb22e+0.7*_0x1ef3c3),_0xff9168['closePath'](),_0xff9168['fill'](),_0xff9168['globalAlpha']=0x1,_0xff9168['restore']();

},'drawText':function(_0x5a7bc8){
if(ig['splashLogoFontLoaded']){
var _0x4cb978=ig['system']['context'],_0x352a61=_0x5a7bc8['height']*_0x5a7bc8['scaleY'],_0x486b14=ig['system']['width']/0x2+_0x5a7bc8['x'],_0x1701f6=ig['system']['height']/0x2+_0x5a7bc8['y'];
_0x4cb978['save'](),_0x4cb978['globalAlpha']=_0x5a7bc8['alpha'],_0x5a7bc8=Math['round'](0x73/0x98*_0x352a61);
var _0x136791=Math['round'](0x3e/0x98*_0x352a61);
_0x4cb978['textAlign']='left',_0x4cb978['fillStyle']='#316198',_0x4cb978['font']=_0x5a7bc8+'px\x20logofont',_0x4cb978_0x4cb978['font']=_0x136791+'px\x20logofont',_0x4cb978['fillText']('HTML5\x20gaming\x20solutions',_0x486b14-0.02*_0x136791,_0x1701f6+_0x352a61-0.1*_0x136791),_0x4cb978['globalAlpha']=0x1,_0x4cb978['restore']();

}
},'drawCover':function(_0x13e51a){
var _0x499952=ig['system']['context'],_0x35bd5f=ig['system']['width']/0x2+_0x13e51a['x'];
_0x499952['save'](),_0x499952['globalAlpha']=_0x13e51a['alpha'],_0x499952['fillStyle']='#ffffff',_0x499952['fillRect'](_0x35bd5f-ig['system']['width'],0x0,ig['system']['width'],ig['system']['height']),_0x499952['globalAlpha']=0x1,_0x499952['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x414d13=function(_0x113902,_0x453414){
document['addEventListener']?_0x113902['addEventListener']('scroll',_0x453414,!0x1):_0x113902['attachEvent']('scroll',_0x453414);

},_0x1b27ae=function(_0x3641ce){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x3641ce)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x322467=function(_0x2d7559,_0x43052d){
_0x2d7559['a']['style']['cssText']='max-width:none;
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
font:'+_0x43052d+';
';

},_0x3e773a=function(_0x3664fb){
var _0x5b3161=_0x3664fb['a']['offsetWidth'],_0xb8c58a=_0x5b3161+0x64;
return _0x3664fb['f']['style']['width']=_0xb8c58a+'px',_0x3664fb['c']['scrollLeft']=_0xb8c58a,_0x3664fb['b']['scrollLeft']=_0x3664fb['b']['scrollWidth']+0x64,_0x3664fb['g']!==_0x5b3161?(_0x3664fb['g']=_0x5b3161,!0x0):!0x1;

},_0x6dde2c=function(_0x3220b8,_0x29069d){
function _0x36983b(){
var _0x388afe=_0x430ca6;
_0x3e773a(_0x388afe)&&_0x388afe['a']['parentNode']&&_0x29069d(_0x388afe['g']);

}var _0x430ca6=_0x3220b8;
_0x414d13(_0x3220b8['b'],_0x36983b),_0x414d13(_0x3220b8['c'],_0x36983b),_0x3e773a(_0x3220b8);

},_0x1733d4=function(_0x4e8803,_0x8ab231){
var _0x2ce063=_0x8ab231||{

};
this['family']=_0x4e8803,this['style']=_0x2ce063['style']||'normal',this['weight']=_0x2ce063['weight']||'normal',this['stretch']=_0x2ce063['stretch']||'normal';

},_0x6c2526=function(){
return null===_0x3e7cd7&&(_0x3e7cd7=!!document['fonts']),_0x3e7cd7;

},_0x1f0a92=function(){
if(null===_0x127f57){
var _0xc6c510=document['createElement']('div');
try{
_0xc6c510['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x86ea3f){

}_0x127f57=''!==_0xc6c510['style']['font'];

}return _0x127f57;

},_0x44d95f=function(_0x3dd400,_0x3d0f66){
return[_0x3dd400['style'],_0x3dd400['weight'],_0x1f0a92()?_0x3dd400['stretch']:'','100px',_0x3d0f66]['join']('\x20');

},_0x4b5a1f=null,_0x2eadea=null,_0x127f57=null,_0x3e7cd7=null;
_0x1733d4['prototype']['load']=function(_0x658849,_0x492d07){
var _0x41967b=this,_0x614328=_0x658849||'BESbswy',_0x2a5261=0x0,_0x45f1a8=_0x492d07||0xbb8,_0x3acc31=new Date()['getTime']();
return new Promise(function(_0x3c4f20,_0xa1c032){
var _0x55b018;
if(_0x55b018=_0x6c2526())null===_0x2eadea&&(_0x6c2526()&&/Apple/['test'](window['navigator']['vendor'])?(_0x55b018=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x2eadea=!!_0x55b018&&0x25b>parseInt(_0x55b018[0x1],0xa)):_0x2eadea=!0x1),_0x55b018=!_0x2eadea;
if(_0x55b018){
_0x55b018=new Promise(function(_0x1b6180,_0x318dc3){
function _0x178883(){
new Date()['getTime']()-_0x3acc31>=_0x45f1a8?_0x318dc3(Error(''+_0x45f1a8+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x44d95f(_0x41967b,'\x22'+_0x41967b['family']+'\x22'),_0x614328)['then'](function(_0x31fa2b){
0x1<=_0x31fa2b['length']?_0x1b6180():setTimeout(_0x178883,0x19);

},_0x318dc3);

}_0x178883();

});
var _0x16fa39=new Promise(function(_0x32b67b,_0x1b1a2a){
_0x2a5261=setTimeout(function(){
_0x1b1a2a(Error(''+_0x45f1a8+'ms\x20timeout\x20exceeded'));

},_0x45f1a8);

});
Promise['race']([_0x16fa39,_0x55b018])['then'](function(){
clearTimeout(_0x2a5261),_0x3c4f20(_0x41967b);

},_0xa1c032);

}else{
var _0x1479bd=function(){
function _0x2e17c4(){
var _0x13dd58;
if(_0x13dd58=-0x1!=_0x44b6a0&&-0x1!=_0x374bec||-0x1!=_0x44b6a0&&-0x1!=_0xf1d950||-0x1!=_0x374bec&&-0x1!=_0xf1d950)(_0x13dd58=_0x44b6a0!=_0x374bec&&_0x44b6a0!=_0xf1d950&&_0x374bec!=_0xf1d950)||(null===_0x4b5a1f&&(_0x13dd58=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x4b5a1f=!!_0x13dd58&&(0x218>parseInt(_0x13dd58[0x1],0xa)||0x218===parseInt(_0x13dd58[0x1],0xa)&&0xb>=parseInt(_0x13dd58[0x2],0xa))),_0x13dd58=_0x4b5a1f&&(_0x44b6a0==_0x5efdd1&&_0x374bec==_0x5efdd1&&_0xf1d950==_0x5efdd1||_0x44b6a0==_0x570665&&_0x374bec==_0x570665&&_0xf1d950==_0x570665||_0x44b6a0==_0x5dd922&&_0x374bec==_0x5dd922&&_0xf1d950==_0x5dd922)),_0x13dd58=!_0x13dd58;
_0x13dd58&&(_0x33fe27['parentNode']&&_0x33fe27['parentNode']['removeChild'](_0x33fe27),clearTimeout(_0x2a5261),_0x3c4f20(_0x41967b));

}function _0x5c7a4a(){
if(new Date()['getTime']()-_0x3acc31>=_0x45f1a8)_0x33fe27['parentNode']&&_0x33fe27['parentNode']['removeChild'](_0x33fe27),_0xa1c032(Error(''+_0x45f1a8+'ms\x20timeout\x20exceeded'));
else{
var _0x25cccf=document['hidden'];
if(!0x0===_0x25cccf||void 0x0===_0x25cccf)_0x44b6a0=_0x427665['a']['offsetWidth'],_0x374bec=_0x23a0db['a']['offsetWidth'],_0xf1d950=_0x3423c6['a']['offsetWidth'],_0x2e17c4();
_0x2a5261=setTimeout(_0x5c7a4a,0x32);

}
}var _0x427665=new _0x1b27ae(_0x614328),_0x23a0db=new _0x1b27ae(_0x614328),_0x3423c6=new _0x1b27ae(_0x614328),_0x44b6a0=-0x1,_0x374bec=-0x1,_0xf1d950=-0x1,_0x5efdd1=-0x1,_0x570665=-0x1,_0x5dd922=-0x1,_0x33fe27=document['createElement']('div');
_0x33fe27['dir']='ltr',_0x322467(_0x427665,_0x44d95f(_0x41967b,'sans-serif')),_0x322467(_0x23a0db,_0x44d95f(_0x41967b,'serif')),_0x322467(_0x3423c6,_0x44d95f(_0x41967b,'monospace')),_0x33fe27['appendChild'](_0x427665['a']),_0x33fe27['appendChild'](_0x23a0db['a']),_0x33fe27['appendChild'](_0x3423c6['a']),document['body']['appendChild'](_0x33fe27),_0x5efdd1=_0x427665['a']['offsetWidth'],_0x570665=_0x23a0db['a']['offsetWidth'],_0x5dd922=_0x3423c6['a']['offsetWidth'],_0x5c7a4a(),_0x6dde2c(_0x427665,function(_0x441a8d){
_0x44b6a0=_0x441a8d,_0x2e17c4();

}),_0x322467(_0x427665,_0x44d95f(_0x41967b,'\x22'+_0x41967b['family']+'\x22,sans-serif')),_0x6dde2c(_0x23a0db,function(_0x3a98c3){
_0x374bec=_0x3a98c3,_0x2e17c4();

}),_0x322467(_0x23a0db,_0x44d95f(_0x41967b,'\x22'+_0x41967b['family']+'\x22,serif')),_0x6dde2c(_0x3423c6,function(_0x1fce35){
_0xf1d950=_0x1fce35,_0x2e17c4();

}),_0x322467(_0x3423c6,_0x44d95f(_0x41967b,'\x22'+_0x41967b['family']+'\x22,monospace'));

};
document['body']?_0x1479bd():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x32be03(){
document['removeEventListener']('DOMContentLoaded',_0x32be03),_0x1479bd();

}):document['attachEvent']('onreadystatechange',function _0x3167be(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x3167be),_0x1479bd();

});

}
});

},'object'===typeof module?module['exports']=_0x1733d4:(window['FontFaceObserver']=_0x1733d4,window['FontFaceObserver']['prototype']['load']=_0x1733d4['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x1733d4=document['createElement']('style'),_0x1733d4['type']='text/css',_0x1733d4['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x1733d4),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-play')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPlay=EntityButton['extend']({
'image':new ig['Image']('media/graphics/sprites/buttons/bt-play.png'),'callback':function(){
ig['game']['load']('tutorial')?ig['game']['director']['jumpTo'](LevelTutorial):ig['game']['director']['jumpTo'](LevelSelect);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.popup')['requires']('impact.entity')['defines'](function(){
EntityPopup=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'image':new ig['Image']('media/graphics/sprites/ui/popup.png'),'scale':0.01,'delayShown':0x0,'overlayAlpha':0x0,'zIndex':0x3e8,'entities':[],'title':_STRINGS['Game']['Settings'],'font':'90px\x20font','init':function(_0x436a4e,_0x320e67,_0x3796bd){
this['parent'](_0x436a4e,_0x320e67,_0x3796bd),this['size']['x']=this['image']['width'],this['size']['y']=this['image']['height'],this['halfSize']={
'x':this['size']['x']/0x2,'y':this['size']['y']/0x2
},this['pos']['x']=ig['game']['midX']-this['halfSize']['x']+ig['game']['screen']['x'],this['pos']['y']=-this['size']['y']-0x32+ig['game']['screen']['y'],ig['game']['currentLayer']=ig['game']['layers']['popup'],this['addEntities'](),ig['game']['sortEntitiesDeferred'](),this['show']();

},'addEntities':function(){

},'show':function(){
this['tween']({
'pos':{
'y':ig['game']['midY']-this['halfSize']['y']+ig['game']['screen']['y']
},'overlayAlpha':0.5,'scale':0x1
},0.7,{
'delay':this['delayShown'],'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['callbackIn']();

}['bind'](this)
})['start']();

},'hide':function(_0xbaa9e7){
ig['game']['currentLayer']=ig['game']['layers']['base'],this['tween']({
'pos':{
'y':-this['size']['y']-0x32
},'scale':0.3,'overlayAlpha':0x0
},0.4,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['callback'](_0xbaa9e7);

}['bind'](this)
})['start']();

},'draw':function(){
var _0x25b63b=ig['system']['context'];
_0x25b63b['fillStyle']='rgba(0,0,0,'+this['overlayAlpha']+')',_0x25b63b['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x25b63b['save'](),_0x25b63b['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-ig['game']['screen']['x']+this['halfSize']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-ig['game']['screen']['y']+this['halfSize']['y'])),_0x25b63b['scale'](this['scale'],this['scale']),this['image']['draw'](-this['halfSize']['x'],-this['halfSize']['y']),this['drawText'](_0x25b63b),this['drawEntities'](_0x25b63b),_0x25b63b['restore']();

},'callback':function(){

},'callbackIn':function(){

},'drawText':function(_0x11c7c2){
_0x11c7c2['font']=this['font'],_0x11c7c2['textAlign']='center',ig['util']['drawText'](this['title'],0x0,-this['halfSize']['y']+0x64,0x6);

},'drawEntities':function(_0x6dc140){
for(var _0x159432=0x0;
_0x159432<this['entities']['length'];
_0x159432++)this['entities'][_0x159432]['drawImage'](_0x6dc140);

},'kill':function(){
for(var _0x4983f1=0x0;
_0x4983f1<this['entities']['length'];
_0x4983f1++)this['entities'][_0x4983f1]['kill']();
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-popup')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPopup=EntityButton['extend']({
'dx':0x0,'dy':0x0,'update':function(){
this['parent'](),this['pos']['x']=this['popup']['midX']()+this['dx'],this['pos']['y']=this['popup']['midY']()+this['dy'];

},'draw':function(){

},'drawImage':function(_0xc63721){
_0xc63721['save'](),_0xc63721['translate'](this['dx']+this['halfSize']['x'],this['dy']+this['halfSize']['y']),_0xc63721['scale'](this['scale'],this['scale']),this['image']['draw'](-this['halfSize']['x'],-this['halfSize']['y']),_0xc63721['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-back')['requires']('game.entities.buttons.button-popup')['defines'](function(){
EntityButtonBack=EntityButtonPopup['extend']({
'image':new ig['Image']('media/graphics/sprites/buttons/bt-back.png'),'callback':function(){
this['popup']['hide']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-audio')['requires']('game.entities.buttons.button-popup')['defines'](function(){
EntityButtonSFX=EntityButtonPopup['extend']({
'imageON':new ig['Image']('media/graphics/sprites/buttons/on.png'),'imageOFF':new ig['Image']('media/graphics/sprites/buttons/off.png'),'icon':new ig['Image']('media/graphics/sprites/ui/sfx.png'),'storageName':'sfx','init':function(_0x538708,_0x336fdf,_0x2823f7){
this['isON']=ig['game']['load'](this['storageName']),this['setupImage'](),this['parent'](_0x538708,_0x336fdf,_0x2823f7),this['iconX']=this['dx']-this['icon']['width']-0x50,this['iconY']=this['dy']-this['icon']['height']/0x2+this['halfSize']['y'];

},'setupImage':function(){
this['isON']?(this['image']=this['imageON'],ig['soundHandler']['unmuteSFX']()):(this['image']=this['imageOFF'],ig['soundHandler']['muteSFX']());

},'drawImage':function(_0x19689b){
this['parent'](_0x19689b),this['icon']['draw'](this['iconX'],this['iconY']);

},'callback':function(){
this['isON']=!this['isON'],this['setupImage'](),ig['game']['save'](this['storageName'],this['isON']);

}
}),EntityButtonBGM=EntityButtonSFX['extend']({
'icon':new ig['Image']('media/graphics/sprites/ui/bgm.png'),'storageName':'bgm','setupImage':function(){
this['isON']?(this['image']=this['imageON'],ig['soundHandler']['unmuteBGM']()):(this['image']=this['imageOFF'],ig['soundHandler']['muteBGM']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.popup-settings')['requires']('game.entities.ui.popup','game.entities.buttons.button-back','game.entities.buttons.button-audio')['defines'](function(){
EntityPopupSettings=EntityPopup['extend']({
'addEntities':function(){
var _0x4d75e4=this['zIndex']+0x1;
this['entities']['push'](ig['game']['spawnEntity'](EntityButtonBack,0x0,0x0,{
'popup':this,'zIndex':_0x4d75e4,'dx':-0x3d,'dy':this['halfSize']['y']-0xab
})),this['entities']['push'](ig['game']['spawnEntity'](EntityButtonSFX,0x0,0x0,{
'popup':this,'zIndex':_0x4d75e4,'dx':-0x14,'dy':-0x9e
})),this['entities']['push'](ig['game']['spawnEntity'](EntityButtonBGM,0x0,0x0,{
'popup':this,'zIndex':_0x4d75e4,'dx':-0x14,'dy':-0x3
})),(_0x4d75e4=ig['game']['getEntitiesByType'](EntityButtonMoreGames)[0x0])&&_0x4d75e4['hide']();

},'callback':function(){
ig['game']['director']['jumpTo'](LevelHome);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-settings')['requires']('game.entities.buttons.button','game.entities.ui.popup-settings')['defines'](function(){
EntityButtonSettings=EntityButton['extend']({
'image':new ig['Image']('media/graphics/sprites/buttons/bt-settings.png'),'callback':function(){
ig['game']['spawnEntity'](EntityPopupSettings,0x0,0x0);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-info')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonInfo=EntityButton['extend']({
'image':new ig['Image']('media/graphics/sprites/buttons/bt-info.png'),'callback':function(){
ig['game']['director']['jumpTo'](LevelTutorial);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controls.home')['requires']('game.entities.buttons.button-play','game.entities.buttons.button-settings','game.entities.buttons.button-info')['defines'](function(){
EntityHome=ig['Entity']['extend']({
'bg':new ig['Image']('media/graphics/sprites/bgs/bg.png'),'title':new ig['Image']('media/graphics/sprites/ui/title.png'),'init':function(_0x40600b,_0x446b5c,_0x4a6546){
this['parent'](_0x40600b,_0x446b5c,_0x4a6546),ig['Timer']['timeScale']=0x1,this['titleX']=(ig['system']['width']-this['title']['width'])/0x2,this['titleY']=0x1a,ig['game']['spawnEntity'](ig['FullscreenButton'],0xc,0xc,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen.png')
}),_0x40600b=0x2da,_0x446b5c=ig['game']['midX']+0x96,_0x4a6546=ig['game']['midX']-0x96;
var _0x2ad9ae=_0x40600b+0x26+0x3;
_SETTINGS['MoreGames']['Enabled']&&(_0x2ad9ae=ig['game']['midY']+0x122,ig['game']['spawnEntity'](EntityButtonMoreGames,ig['game']['midX']+0xfa,_0x2ad9ae),_0x4a6546=ig['game']['midX']-0xfa,_0x446b5c=ig['game']['midX'],_0x40600b=ig['game']['midY']+0x8c),ig['game']['spawnEntity'](EntityButtonPlay,_0x446b5c,_0x40600b),ig['game']['spawnEntity'](EntityButtonSettings,_0x4a6546,_0x2ad9ae),ig['game']['spawnEntity'](EntityButtonInfo,ig['system']['width']-0x49,0xc),ig['game']['sortEntitiesDeferred']();

},'draw':function(){
this['bg']['draw'](0x0,0x0),this['title']['draw'](this['titleX'],this['titleY']);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.level-home')['requires']('game.entities.controls.home')['defines'](function(){
LevelHome={
'entities':[{
'type':'EntityHome','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.ui.map')['requires']('impact.entity')['defines'](function(){
EntityMap=ig['Entity']['extend']({
'images':[new ig['Image']('media/graphics/sprites/maps/1.png'),new ig['Image']('media/graphics/sprites/maps/2.png'),new ig['Image']('media/graphics/sprites/maps/3.png'),new ig['Image']('media/graphics/sprites/maps/4.png'),new ig['Image']('media/graphics/sprites/maps/5.png')],'lockImage':new ig['Image']('media/graphics/sprites/maps/lock.png'),'mapId':0x0,'clicked':!0x1,'locked':!0x1,'init':function(_0x59a114,_0x4d7783,_0x5e1844){
this['parent'](_0x59a114,_0x4d7783,_0x5e1844),this['image']=this['images'][this['mapId']],this['size']['x']=this['image']['width'],this['size']['y']=this['image']['height'],this['offset']['x']=-this['size']['x']/0x2,this['offset']['y']=-this['size']['y']/0x2,this['pos']['y']=0x258,this['zIndex']=ig['home']['zIndex']+0x1,this['dx']=1.25*this['size']['x'],this['alpha']=this['scale']=0x1,this['midX']=ig['home']['midX'],this['dx0']=0.47*this['size']['x'],this['lockOffset']={
'x':-this['lockImage']['width']/0x2,'y':-this['lockImage']['height']/0x2
},this['title']=_STRINGS['Game']['Map'+(this['mapId']+0x1)],this['unlockText']=_STRINGS['Game']['Unlock']['replace']('?',ig['game']['unlockScores'][this['mapId']]),this['titleY']=this['lockOffset']['y']-0x32,this['unlockY']=-this['lockOffset']['y']+0x48;

},'update':function(){
if(this['scaleDown'])this['scale']=ig['util']['lerp'](this['scale'],0.8,0.08),0.9>this['scale']&&(ig['game']['save']('map',this['mapId']),ig['home']['goToMap'](this['mapId']+0x1),this['scaleDown']=!0x1);
else{
this['pos']['x']=ig['home']['posX']+this['dx']*this['mapId'];
var _0x31ef45=Math['abs'](this['pos']['x']-ig['home']['midX']);
0x0<_0x31ef45&&(_0x31ef45=Math['sqrt'](this['dx0']/_0x31ef45),0x1<_0x31ef45&&(_0x31ef45=0x1),this['alpha']=this['scale']=_0x31ef45,0.76>this['scale']&&(this['scale']=0.76),0.6>this['alpha']&&(this['alpha']=0.6));

}
},'draw':function(){
var _0x172128=ig['ctx'];
_0x172128['save'](),_0x172128['translate'](this['pos']['x'],this['pos']['y']),_0x172128['scale'](this['scale'],this['scale']),_0x172128['globalAlpha']=this['alpha'],this['image']['draw'](this['offset']['x'],this['offset']['y']),_0x172128['fillStyle']='#FFFFFF',_0x172128['textAlign']='center',_0x172128['lineJoin']='round',_0x172128['strokeStyle']='#000563',this['locked']&&(this['lockImage']['draw'](this['lockOffset']['x'],this['lockOffset']['y']),_0x172128['font']='42px\x20font',_0x172128['lineWidth']=0x6,_0x172128['fillStyle']='#FFFFFF',_0x172128['strokeText'](this['unlockText'],0x0,this['unlockY']),_0x172128['fillText'](this['unlockText'],0x0,this['unlockY'])),_0x172128['font']='72px\x20font',_0x172128['lineWidth']=0x8,_0x172128['strokeText'](this['title'],0x0,this['titleY']),_0x172128['fillText'](this['title'],0x0,this['titleY']),_0x172128['restore']();

},'containPoint':function(_0x571530){
var _0x594971=this['pos']['x']+this['offset']['x'],_0x2ed279=_0x594971+this['size']['x'],_0x561298=this['pos']['y']+this['offset']['y'],_0x1bc07a=_0x561298+this['size']['y'];
return _0x571530['x']>_0x594971&&_0x571530['x']<_0x2ed279&&_0x571530['y']>_0x561298&&_0x571530['y']<_0x1bc07a;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-home')['requires']('game.entities.buttons.button-popup')['defines'](function(){
EntityButtonHome=EntityButtonPopup['extend']({
'image':new ig['Image']('media/graphics/sprites/buttons/bt-home.png'),'callback':function(){
this['popup']['hide']('home');

}
}),EntityButtonHome2=EntityButton['extend']({
'image':new ig['Image']('media/graphics/sprites/buttons/bt-home.png'),'callback':function(){
ig['game']['director']['jumpTo'](LevelHome);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controls.level-select')['requires']('game.entities.ui.map','game.entities.buttons.button-home')['defines'](function(){
EntityLevelSelect=ig['Entity']['extend']({
'bg':new ig['Image']('media/graphics/sprites/bgs/bg.png'),'init':function(_0x15c6fe,_0x32d20b,_0xdbe353){
this['parent'](_0x15c6fe,_0x32d20b,_0xdbe353),ig['Timer']['timeScale']=0x1,ig['home']=this,this['midX']=ig['game']['midX'],this['clickX']=0x0,this['clicked']=!0x1,this['dxMin']=0x64,this['animSpeed']=0.08,this['maps']=[],_0x15c6fe=ig['game']['load']('maps');
for(_0x32d20b=0x0;
_0x32d20b<ig['game']['unlockScores']['length'];
_0x32d20b++)this['maps']['push'](ig['game']['spawnEntity'](EntityMap,-0x3e8,-0x3e8,{
'mapId':_0x32d20b,'locked':0x0===_0x15c6fe[_0x32d20b]
}));
this['gap']=this['maps'][0x0]['dx'],this['maxTargetX']=this['midX']+0x1f4,this['minTargetX']=this['midX']-(this['maps']['length']-0x1)*this['gap']-0x1f4,this['activeMapId']=ig['game']['load']('map'),this['posX']=this['targetX']=this['targetX0']=this['midX']-this['activeMapId']*this['gap'],ig['game']['spawnEntity'](EntityButtonHome2,ig['system']['width']-0x49,0xc),this['xMax']=ig['system']['width']-0x64,this['ended']=!0x1,ig['game']['sortEntitiesDeferred']();

},'goToMap':function(_0xdd84b0){
ig['game']['map']=_0xdd84b0,ig['game']['director']['jumpTo'](LevelGame),this['kill'](),ig['home']=null;

},'update':function(){
if(!this['ended']){
if(ig['input']['pressed']('click')){
this['clicked']=!0x0;
var _0x1a1c59=ig['game']['io']['getClickPos']();
this['clickX']=_0x1a1c59['x'],this['animSpeed']=0.08;

}if(this['clicked']){
var _0x1a1c59=ig['game']['io']['getClickPos'](),_0x1a1c59=_0x1a1c59['x']-this['clickX'],_0x497bbb=this['targetX0']+1.7*_0x1a1c59;
_0x497bbb<this['minTargetX']?_0x497bbb=this['minTargetX']:_0x497bbb>this['maxTargetX']&&(_0x497bbb=this['maxTargetX']),this['targetX']=ig['util']['lerp'](this['targetX'],_0x497bbb,0.36);
if(ig['input']['released']('click')){
this['clicked']=!0x1;
if(0x3>Math['abs'](_0x1a1c59)){
_0x1a1c59=this['maps'][this['activeMapId']];
if(!_0x1a1c59['locked']&&_0x1a1c59['underPointer']()){
_0x1a1c59['scaleDown']=this['ended']=!0x0,ig['soundHandler']['sfxPlayer']['play']('button');
return;

}for(var _0x497bbb=0x0,_0x30801e=this['maps']['length'];
_0x497bbb<_0x30801e;
_0x497bbb++)if(_0x1a1c59=this['maps'][_0x497bbb],_0x1a1c59['mapId']!=this['activeMapId']&&_0x1a1c59['underPointer']()){
this['activeMapId']=_0x1a1c59['mapId'],this['animSpeed']=0.042;
break;

}
}else for(var _0x37cac8=ig['system']['width'],_0x497bbb=0x0,_0x30801e=this['maps']['length'];
_0x497bbb<_0x30801e;
_0x497bbb++){
var _0x1a1c59=this['maps'][_0x497bbb],_0xd39d30=Math['abs'](_0x1a1c59['pos']['x']-this['midX']);
_0xd39d30<_0x37cac8&&(_0x37cac8=_0xd39d30,this['activeMapId']=_0x1a1c59['mapId']);

}this['targetX']=this['targetX0']=this['midX']-this['activeMapId']*this['gap'];

}
}this['posX']=ig['util']['lerp'](this['posX'],this['targetX'],this['animSpeed']);

}
},'draw':function(){
this['bg']['draw'](0x0,0x0);
var _0x563fb6=ig['system']['context'];
_0x563fb6['font']='110px\x20font',_0x563fb6['textAlign']='center',_0x563fb6['fillStyle']='#222222',_0x563fb6['fillText'](_STRINGS['Game']['MapSelect'],ig['game']['midX']+0x8,0x80),_0x563fb6['fillStyle']='#FFFFFF',_0x563fb6['fillText'](_STRINGS['Game']['MapSelect'],ig['game']['midX'],0x78);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.level-select')['requires']('game.entities.controls.level-select')['defines'](function(){
LevelSelect={
'entities':[{
'type':'EntityLevelSelect','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.objects.plane')['requires']('impact.entity')['defines'](function(){
EntityPlane=ig['Entity']['extend']({
'images':[new ig['Image']('media/graphics/sprites/plane-red.png'),new ig['Image']('media/graphics/sprites/plane-yellow.png'),new ig['Image']('media/graphics/sprites/plane-blue.png'),new ig['Image']('media/graphics/sprites/plane-green.png')],'imageWhite':new ig['Image']('media/graphics/sprites/plane-white.png'),'imageShadow':new ig['Image']('media/graphics/sprites/plane-shadow.png'),'selectEffect':new ig['Image']('media/graphics/sprites/select-effect.png'),'selectAlpha':0x1,'warningImg':new ig['Image']('media/graphics/sprites/warning.png'),'isDestroyed':!0x1,'controlLost':!0x1,'landingAllowed':!0x1,'landed':!0x1,'landingSpeed':0xa,'landingAngle':0x0,'landingPos':{
'x':0x0,'y':0x0
},'planeId':0x0,'angle':0x0,'target':{
'x':0x0,'y':0x0
},'trajectory':[],'targetId':0x0,'alpha':0x1,'alphaDash':0x1,'alphaLine':0x1,'scale':0x1,'scaleSpeed':0.01,'warningPlanes':[],'landingType':0x2,'isHelicopter':!0x1,'isTimeMode':!0x1,'minFadingDist':0x32,'landingSpeed':0.00846,'angleSpeed':0.025,'init':function(_0x4a5be,_0x278ad1,_0x49e4cf){
this['parent'](_0x4a5be,_0x278ad1,_0x49e4cf),this['zIndex']=ig['control']['zIndex']+0x5,this['setupImages'](),this['shadowOffset']={
'x':-this['imageShadow']['width']/0x2,'y':-this['imageShadow']['height']/0x2
},this['shadowDy']=0x24;
switch(this['landingType']){
case 0x1:this['speed']=ig['util']['randomBetween'](0x46*ig['control']['speedRate'],0x82*ig['control']['speedRate']);
break;
case 0x2:this['speed']=ig['util']['randomBetween'](0x3c*ig['control']['speedRate'],0x64*ig['control']['speedRate']);
break;
case 0x3:case 0x4:this['speed']=ig['util']['randomBetween'](0x50*ig['control']['speedRate'],0x5a*ig['control']['speedRate']);
break;
default:this['speed']=ig['util']['randomBetween'](0x28*ig['control']['speedRate'],0x46*ig['control']['speedRate']);

}this['halfW']=this['size']['x']/0x2,this['halfH']=this['size']['y']/0x2,this['isTimeMode']?(this['warningSign']=!0x1,this['noCollision']=!0x0,this['takingOff']=this['takeOffAllowed']=!0x1,this['awaitTakingOff']=!0x0,this['targetAngle']=this['angle']=this['landingWay']['angle']+ig['util']['halfPi'],this['scale']=0.58,this['alpha']=0x0,ig['control']['planes']['push'](this)):(this['initPos'](),this['initTarget'](),this['initSign'](),this['warningSign']=!0x0,this['awaitTakingOff']=this['noCollision']=!0x1,this['warningTimer']=new ig['Timer'](0x3)),this['warningAlpha']=0x1,this['warningMode']=!0x1,this['warningRadius']=0.52*this['size']['x'],this['targetRadius']=this['size']['x'],this['radius0']=0.95*this['halfW'],this['warningOffset']={
'x':-this['warningImg']['width']/0x2,'y':-this['warningImg']['height']/0x2
},this['selectEffectX']=-this['selectEffect']['width']/0x2,this['selectEffectY']=-this['selectEffect']['height']/0x2,this['clickTime']=ig['system']['clock']['delta']();

},'setupImages':function(){
this['image']=this['images'][this['landingType']-0x1],this['size']['x']=this['image']['width'],this['size']['y']=this['image']['height'],this['currentAnim']=this['image'];
switch(this['landingType']){
case 0x1:this['tipColor']='rgba(255,\x2094,\x20143,\x20';
break;
case 0x2:this['tipColor']='rgba(255,\x20191,\x2076,\x20';
break;
case 0x3:this['tipColor']='rgba(129,\x20181,\x20223,\x20';
break;
case 0x4:this['tipColor']='rgba(111,\x20191,\x2076,\x20';
break;
default:this['tipColor']='rgba(255,\x20255,\x20255,\x20';

}
},'flyTo':function(_0x32ce2a,_0x1b240a){
this['target']['x']=_0x32ce2a,this['target']['y']=_0x1b240a,this['angle']=this['normalizeAngle'](this['angle']),this['targetAngle']=Math['atan2'](this['target']['y']-this['pos']['y'],this['target']['x']-this['pos']['x']),this['vel']['x']=this['speed']*Math['cos'](this['targetAngle']),this['vel']['y']=this['speed']*Math['sin'](this['targetAngle']),this['targetAngle']+=ig['util']['halfPi'],this['targetAngle']=this['normalizeAngle'](this['targetAngle']);
var _0x4b77fe=Math['abs'](this['targetAngle']-this['angle']);
_0x4b77fe>Math['PI']&&(_0x4b77fe=ig['util']['pi2']-_0x4b77fe,this['targetAngle']=this['angle']<this['targetAngle']?this['angle']-_0x4b77fe:this['angle']+_0x4b77fe);

},'normalizeAngle':function(_0x223cef){
return _0x223cef-=Math['floor'](_0x223cef/ ig['util']['pi2'])*ig['util']['pi2'],0x0>_0x223cef&&(_0x223cef+=ig['util']['pi2']),_0x223cef;

},'initPos':function(){
this['posId']=Math['floor'](0x4*Math['random']());
switch(this['posId']){
case 0x0:this['pos']['x']=0x3===ig['game']['map']?ig['util']['randomBetween'](ig['game']['midX']+this['size']['x'],ig['system']['width']-this['size']['x']):ig['util']['randomBetween'](this['size']['x'],ig['system']['width']-this['size']['x']),this['pos']['y']=ig['control']['border']['top']-this['halfH'];
break;
case 0x1:this['pos']['x']=ig['control']['border']['right']+this['halfW'],this['pos']['y']=ig['util']['randomBetween'](this['size']['y'],ig['system']['height']-this['size']['y']);
break;
case 0x2:this['pos']['x']=0x3===ig['game']['map']?ig['util']['randomBetween'](this['size']['x'],ig['game']['midX']-this['size']['x']):ig['util']['randomBetween'](this['size']['x'],ig['system']['width']-this['size']['x']),this['pos']['y']=ig['control']['border']['bottom']+this['halfH'];
break;
default:this['pos']['x']=ig['control']['border']['left']-this['halfW'],this['pos']['y']=ig['util']['randomBetween'](this['size']['y'],ig['system']['height']-this['size']['y']);

}ig['util']['distanceBetweenPoints'](ig['control']['spawnConfig']['lastPos'],this['pos'])<ig['control']['spawnConfig']['minDist']&&(this['pos']['x']=ig['control']['border']['right']+this['halfW'],this['pos']['y']=ig['util']['randomBetween'](this['size']['y'],ig['system']['height']-this['size']['y']),ig['util']['distanceBetweenPoints'](ig['control']['spawnConfig']['lastPos'],this['pos'])<ig['control']['spawnConfig']['minDist']&&(this['pos']['x']=ig['control']['border']['left']-this['halfW'],this['pos']['y']=ig['util']['randomBetween'](this['size']['y'],ig['system']['height']-this['size']['y']))),ig['control']['spawnConfig']['lastPos']['x']=this['pos']['x'],ig['control']['spawnConfig']['lastPos']['y']=this['pos']['y'];

},'initTarget':function(){
var _0x5c7ed9=ig['system']['width']/0x4,_0x25255c=ig['system']['height']/0x4,_0x2f62fc=0x2*_0x25255c;
this['pos']['x']>0x2*_0x5c7ed9?this['pos']['y']>_0x2f62fc?(this['target']['x']=ig['util']['randomBetween'](0x0,_0x5c7ed9),this['target']['y']=ig['util']['randomBetween'](0x0,_0x25255c)):(this['target']['x']=ig['util']['randomBetween'](0x0,_0x5c7ed9),this['target']['y']=ig['util']['randomBetween'](ig['system']['height']-_0x25255c,ig['system']['height'])):this['pos']['y']>_0x2f62fc?(this['target']['x']=ig['util']['randomBetween'](ig['system']['width']-_0x5c7ed9,ig['system']['width']),this['target']['y']=ig['util']['randomBetween'](0x0,_0x25255c)):(this['target']['x']=ig['util']['randomBetween'](ig['system']['width']-_0x5c7ed9,ig['system']['width']),this['target']['y']=ig['util']['randomBetween'](ig['system']['height']-_0x25255c,ig['system']['height']));

},'initSign':function(){
this['angle']=Math['atan2'](this['target']['y']-this['pos']['y'],this['target']['x']-this['pos']['x']),this['signPos']={

};
switch(this['posId']){
case 0x0:this['signPos']['x']=this['pos']['x']+0x2*this['halfH']*Math['tan'](ig['util']['halfPi']-this['angle']),this['signPos']['y']=ig['control']['border']['top']+this['halfH'];
break;
case 0x1:this['signPos']['x']=ig['control']['border']['right']-this['halfW'],this['signPos']['y']=this['pos']['y']-0x2*this['halfW']*Math['tan'](this['angle']);
break;
case 0x2:this['signPos']['x']=this['pos']['x']+0x2*this['halfH']*Math['tan'](this['angle']+ig['util']['halfPi']),this['signPos']['y']=ig['control']['border']['bottom']-this['halfH'];
break;
default:this['signPos']['x']=ig['control']['border']['left']+this['halfW'],this['signPos']['y']=this['pos']['y']+0x2*this['halfW']*Math['tan'](this['angle']);

}this['angle']+=ig['util']['halfPi'];

},'containsPointer':function(_0x15c1b2){
return _0x15c1b2['x']<ig['control']['planeBorder']['left']||_0x15c1b2['x']>ig['control']['planeBorder']['right']||_0x15c1b2['y']<ig['control']['planeBorder']['top']||_0x15c1b2['y']>ig['control']['planeBorder']['bottom']?!0x1:ig['util']['distanceBetweenPoints'](_0x15c1b2,this['pos'])<this['halfW']*this['scale'];

},'updateTrajectory':function(){
var _0x58fc11=ig['game']['io']['getClickPos'](),_0x482ccb=!this['containsPointer'](_0x58fc11);
!this['awaitTakingOff']&&0x0===this['trajectory']['length']&_0x482ccb?(this['trajectory']['push'](_0x58fc11['x'],_0x58fc11['y']),this['flyTo'](this['trajectory'][0x0],this['trajectory'][0x1]),this['wrongWay']()):this['awaitTakingOff']?0x0==this['trajectory']['length']?this['trajectory']['push'](this['pos']['x'],this['pos']['y']):this['takeOffAllowed']||ig['util']['containPoint'](this['landingWay']['vertices'],_0x58fc11)?this['addCoordinate'](_0x58fc11):ig['util']['containPoint'](this['landingWay']['takeOffArea'],_0x58fc11)?(this['takeOffAllowed']=!0x0,this['trajectory']=this['trajectory']['slice'](0x0,0x2),this['addCoordinate'](_0x58fc11)):(ig['currentPlane']=!0x1,this['trajectory']=[]):0x0<this['trajectory']['length']&&_0x482ccb&&this['addCoordinate'](_0x58fc11,0x1);

},'addCoordinate':function(_0x3ca3e3,_0x5d664c){
var _0x24ac49=this['trajectory'],_0x392460=ig['util']['distanceBetween'](_0x24ac49[_0x24ac49['length']-0x2],_0x24ac49[_0x24ac49['length']-0x1],_0x3ca3e3['x'],_0x3ca3e3['y']);
if(0xc<_0x392460){
if(_0x5d664c&&_0x392460>this['halfW']){
var _0x548450=_0x392460/0x3,_0xaa26d9=ig['util']['angleBetween'](_0x24ac49[_0x24ac49['length']-0x2],_0x24ac49[_0x24ac49['length']-0x1],_0x3ca3e3['x'],_0x3ca3e3['y']),_0x392460=_0x548450*Math['cos'](_0xaa26d9),_0x548450=_0x548450*Math['sin'](_0xaa26d9),_0xaa26d9=_0x24ac49[_0x24ac49['length']-0x2]+_0x392460,_0x24ac49=_0x24ac49[_0x24ac49['length']-0x1]+_0x548450;
this['trajectory']['push'](_0xaa26d9,_0x24ac49,_0xaa26d9+_0x392460,_0x24ac49+_0x548450);

}this['trajectory']['push'](_0x3ca3e3['x'],_0x3ca3e3['y']);

}
},'completeTrajectory':function(){
ig['currentPlane']=!0x1,0.1>ig['system']['clock']['delta']()-this['clickTime']&&!this['landingAllowed']?(this['alphaLine']=0.56,this['targetId']=0x0,this['trajectory']=[],this['wrongWay']()):(this['alphaDash']=0.98,this['alphaLine']=0.62,this['awaitTakingOff']&&(this['takeOffAllowed']?(this['targetId']=0x1,this['flyTo'](this['trajectory'][0x2],this['trajectory'][0x3]),this['takeOffAllowed']=!0x1,this['takingOff']=!0x0,this['landingWay']['resetTimer'](),this['zIndex']+=0x3,ig['game']['sortEntitiesDeferred']()):(ig['currentPlane']=!0x1,this['trajectory']=[])));

},'checkFinalDirection':function(_0x5ebfd8){
var _0xbd7db0=this['trajectory']['length'];
if(0x2==_0xbd7db0)return!0x1;
return _0xbd7db0=ig['util']['angleBetween'](this['trajectory'][_0xbd7db0-0x4],this['trajectory'][_0xbd7db0-0x3],this['trajectory'][_0xbd7db0-0x2],this['trajectory'][_0xbd7db0-0x1]),_0x5ebfd8=this['normalizeAngle'](_0xbd7db0)-this['normalizeAngle'](_0x5ebfd8),Math['abs'](_0x5ebfd8)<Math['PI']/0x3;

},'rightWay':function(_0x576535){
this['currentAnim']!=this['imageWhite']&&(this['currentAnim']=this['imageWhite']),this['landingAllowed']||(this['landingAllowed']=!0x0,this['landingPos']['x']=_0x576535['landingPos']['x'],this['landingPos']['y']=_0x576535['landingPos']['y'],this['isHelicopter']||(this['landingAngle']=_0x576535['angle']+ig['util']['halfPi']));

},'wrongWay':function(){
this['currentAnim']!=this['image']&&(this['currentAnim']=this['image']),this['landingAllowed']&&(this['landingAllowed']=!0x1);

},'startWarning':function(_0x3936b3,_0x5131aa){
-0x1===this['warningPlanes']['indexOf'](_0x3936b3)&&(this['warningPlanes']['push'](_0x3936b3),this['radius']=0xa,this['warningMode']=!0x0,_0x5131aa&&ig['soundHandler']['sfxPlayer']['play']('warning'));

},'endWarning':function(_0x169f9a){
_0x169f9a=this['warningPlanes']['indexOf'](_0x169f9a),-0x1!=_0x169f9a&&(this['warningPlanes']['splice'](_0x169f9a,0x1),0x0===this['warningPlanes']['length']&&(this['warningMode']=!0x1));

},'destroyed':function(){
this['isDestroyed']||(this['isDestroyed']=!0x0,this['warningMode']=!0x1,this['scaleSpeed']=0.025,this['updateOtherPlanes'](),this['trajectory']=[]);

},'updateOtherPlanes':function(){
var _0x17a906=ig['control']['planes']['indexOf'](this);
-0x1<_0x17a906&&ig['control']['planes']['splice'](_0x17a906,0x1);
for(_0x17a906=0x0;
_0x17a906<ig['control']['planes']['length'];
_0x17a906++)ig['control']['planes'][_0x17a906]['endWarning'](this['planeId']);

},'fadeOut':function(_0x3cf8ef){
this['isFading']=!0x0,this['fadingSpeed']=_0x3cf8ef;

},'passTarget':function(){
return 0x2<this['trajectory']['length']&&(0x0<this['vel']['x']&&this['pos']['x']>this['target']['x']||0x0>this['vel']['x']&&this['pos']['x']<this['target']['x']||0x0<this['vel']['y']&&this['pos']['y']>this['target']['y']||0x0>this['vel']['y']&&this['pos']['y']<this['target']['y']);

},'lostControl':function(_0x46dd7f){
this['controlLost']=!0x0,this['trajectory']=[],this['warningAlpha']=0.5,this['warningMode']=!0x1,ig['currentPlane']=null,this['wrongWay'](),this['typhoon']=_0x46dd7f,_0x46dd7f=ig['util']['randomBetween'](0x1,0x3),this['typhoonTimer']?(this['typhoonTimer']['set'](_0x46dd7f),this['typhoonTimer']['unpause']()):this['typhoonTimer']=new ig['Timer'](_0x46dd7f);

},'update':function(){
if(this['isDead'])this['warningAlpha']=ig['util']['lerp'](this['warningAlpha'],0.05,0.032),0.16>this['warningAlpha']&&(this['warningAlpha']=0.6);
else{
if(!ig['control']['isPaused']){
if(this['warningSign'])this['warningAlpha']=ig['util']['lerp'](this['warningAlpha'],0.1,0.032),0.2>this['warningAlpha']&&(this['warningAlpha']=0x1),0x0<this['warningTimer']['delta']()&&(this['warningSign']=!0x1,this['warningTimer']['pause'](),this['flyTo'](this['target']['x'],this['target']['y']),ig['control']['planes']['push'](this));
else{
if(this['pos']['x']+=this['vel']['x']*ig['system']['tick'],this['pos']['y']+=this['vel']['y']*ig['system']['tick'],this['angle']=this['dizzy']?this['angle']-1.39*ig['system']['tick']:ig['util']['lerp'](this['angle'],this['targetAngle'],0.02),this['takingOff']&&(this['scale']=ig['util']['lerp'](this['scale'],1.1,0.004),0.99<this['scale']?(this['takingOff']=!0x1,this['scale']=0x1):this['noCollision']&&0.94<this['scale']&&(this['noCollision']=!0x1),this['awaitTakingOff']&&0xdc<ig['util']['distanceBetween'](this['pos']['x'],this['pos']['y'],this['landingWay']['startPos']['x'],this['landingWay']['startPos']['y'])&&(this['awaitTakingOff']=!0x1)),this['awaitTakingOff']){
if(this['alpha']=ig['util']['lerp'](this['alpha'],0x1,0.07),ig['input']['pressed']('click')&&!this['takingOff']){
var _0x2ea946=ig['game']['io']['getClickPos']();
this['containsPointer'](_0x2ea946)&&(ig['currentPlane']=this,this['trajectory']=[],this['trajectory']['push'](this['pos']['x'],this['pos']['y']),ig['soundHandler']['sfxPlayer']['play']('select'),this['selectAlpha']=0.99);

}
}else{
if(this['isFading']&&(this['alpha']=ig['util']['lerp'](this['alpha'],0x0,this['fadingSpeed']),0.05>this['alpha']))this['kill']();
else{
'function'===typeof this['currentAnim']['update']&&this['currentAnim']['update']();
if(this['controlLost']){
this['angle']-=1.39*ig['system']['tick'],this['dizzy']=!0x0,_0x2ea946=ig['util']['angleBetweenPoints'](this['typhoon']['pos'],this['pos']),this['vel']['x']=0x28*Math['cos'](_0x2ea946),this['vel']['y']=-0x14*Math['sin'](_0x2ea946);
if(0x0>this['typhoonTimer']['delta']())return;
this['typhoonTimer']['pause'](),this['controlLost']=!0x1,this['targetAngle']=this['angle'];

}if(this['landed'])this['pos']['x']=ig['util']['lerp'](this['pos']['x'],this['landingPos']['x'],this['landingSpeed']),this['pos']['y']=ig['util']['lerp'](this['pos']['y'],this['landingPos']['y'],this['landingSpeed']),this['angle']=ig['util']['lerp'](this['angle'],this['landingAngle'],this['angleSpeed']),this['isTimeMode']||(this['scale']=ig['util']['lerp'](this['scale'],0.4,this['scaleSpeed'])),!this['isFading']&&ig['util']['distanceBetweenPoints'](this['pos'],this['landingPos'])<this['minFadingDist']&&this['fadeOut'](0.09);
else{
if(!this['landingAllowed']&&(this['pos']['x']<ig['control']['planeBorder']['left']&&0x0>this['vel']['x']||this['pos']['x']>ig['control']['planeBorder']['right']&&0x0<this['vel']['x']||this['pos']['y']<ig['control']['planeBorder']['top']&&0x0>this['vel']['y']||this['pos']['y']>ig['control']['planeBorder']['bottom']&&0x0<this['vel']['y']))this['initTarget'](),this['trajectory']=[],this['flyTo'](this['target']['x'],this['target']['y']);
else{
if(this['handleInput'](),0x1>ig['util']['distanceBetweenPoints'](this['pos'],this['target'])||this['passTarget']())_0x2ea946=this['trajectory']['length']/0x2-0x1,this['targetId']++,this['targetId']<=_0x2ea946?(this['pos']['x']=this['target']['x'],this['pos']['y']=this['target']['y'],this['flyTo'](this['trajectory'][0x2*this['targetId']],this['trajectory'][0x2*this['targetId']+0x1]),this['targetId']==_0x2ea946&&(this['landingAllowed']?(ig['soundHandler']['sfxPlayer']['play']('landed'),this['landed']=!0x0,this['zIndex']-=0x2,ig['control']['addScore'](0x1),ig['game']['sortEntitiesDeferred'](),this['updateOtherPlanes'](),this['warningMode']&&(this['warningPlanes']=[],this['warningMode']=!0x1),this['calLandingAngle'](),this['alphaLine']=0.56,this['targetId']=0x0,this['trajectory']=[]):0x0<_0x2ea946&&(this['alphaLine']=0.56,this['targetId']=0x0,this['trajectory']=[]))):0x0<_0x2ea946&&(this['alphaLine']=0.56,this['targetId']=0x0,this['trajectory']=[]);

}
}
}
}
}
}
}
},'calLandingAngle':function(){
if(this['isHelicopter']||this['isTimeMode']){
var _0x39d719=this['trajectory']['length'];
this['landingAngle']=ig['util']['angleBetween'](this['trajectory'][_0x39d719-0x4],this['trajectory'][_0x39d719-0x3],this['trajectory'][_0x39d719-0x2],this['trajectory'][_0x39d719-0x1])+ig['util']['halfPi'];

}this['landingAngle']=this['normalizeAngle'](this['landingAngle']),this['angle']=this['normalizeAngle'](this['angle']),_0x39d719=Math['abs'](this['landingAngle']-this['angle']),_0x39d719>Math['PI']&&(_0x39d719=ig['util']['pi2']-_0x39d719,this['landingAngle']=this['angle']<this['landingAngle']?this['angle']-_0x39d719:this['angle']+_0x39d719);

},'dies':function(){
this['isDead']||(this['isDead']=!0x0,this['vel']['x']=this['vel']['y']=0x0,this['trajectory']=[],this['warningAlpha']=0.5,this['warningMode']=!0x1);

},'handleInput':function(){
if(ig['input']['pressed']('click')){
var _0x511304=ig['game']['io']['getClickPos']();
this['containsPointer'](_0x511304)?(ig['soundHandler']['sfxPlayer']['play']('select'),this['selectAlpha']=0.99,this['dizzy']&&(this['dizzy']=!0x1),ig['currentPlane']=this,this['trajectory']=[],this['alphaDash']=0x1,this['alphaLine']=0.62,this['targetId']=0x0,this['clickTime']=ig['system']['clock']['delta'](),this['wrongWay']()):!ig['currentPlane']&&0x1<this['trajectory']['length']&&0x32>ig['util']['distanceBetween'](this['trajectory'][this['trajectory']['length']-0x2],this['trajectory'][this['trajectory']['length']-0x1],_0x511304['x'],_0x511304['y'])&&(ig['currentPlane']=this,this['alphaDash']=0x1);

}
},'draw':function(){
var _0x9f11e7=ig['ctx'];
this['warningSign']?(_0x9f11e7['save'](),_0x9f11e7['translate'](this['signPos']['x'],this['signPos']['y']),_0x9f11e7['globalAlpha']=this['warningAlpha'],this['warningImg']['draw'](this['warningOffset']['x'],this['warningOffset']['y'])):(_0x9f11e7['save'](),_0x9f11e7['globalAlpha']=this['alpha'],_0x9f11e7['translate'](this['pos']['x'],this['pos']['y']+this['shadowDy']*this['scale']*this['scale']),_0x9f11e7['rotate'](this['angle']),_0x9f11e7['scale'](this['scale'],this['scale']),this['imageShadow']['draw'](this['shadowOffset']['x'],this['shadowOffset']['y']),_0x9f11e7['restore'](),_0x9f11e7['save'](),_0x9f11e7['globalAlpha']=this['alpha'],_0x9f11e7['translate'](this['pos']['x'],this['pos']['y']),_0x9f11e7['rotate'](this['angle']),_0x9f11e7['scale'](this['scale'],this['scale']),this['warningMode']&&(_0x9f11e7['beginPath'](),this['radius']<this['targetRadius']-0x14?(this['radius']=ig['util']['lerp'](this['radius'],this['targetRadius'],0.06),_0x9f11e7['strokeStyle']='rgba(255,0,0,'+(0x1-this['radius']/this['targetRadius'])+')',_0x9f11e7['arc'](0x0,0x0,this['radius'],0x0,ig['util']['pi2']),_0x9f11e7['lineWidth']=0x14,_0x9f11e7['stroke']()):(_0x9f11e7['arc'](0x0,0x0,this['warningRadius'],0x0,ig['util']['pi2']),_0x9f11e7['fillStyle']='rgba(255,0,0,0.44)',_0x9f11e7['fill']())),this['isDead']&&(_0x9f11e7['beginPath'](),_0x9f11e7['arc'](0x0,0x0,this['radius0'],0x0,ig['util']['pi2']),_0x9f11e7['fillStyle']='rgba(255,0,0,'+this['warningAlpha']+')',_0x9f11e7['fill']()),this['currentAnim']['draw'](-this['halfW'],-this['halfH']),0x1>this['selectAlpha']&&(this['selectAlpha']=ig['util']['lerp'](this['selectAlpha'],0x0,0.076),_0x9f11e7['globalAlpha']=this['selectAlpha'],this['selectEffect']['draw'](this['selectEffectX'],this['selectEffectY']),0.1>this['selectAlpha']&&(this['selectAlpha']=0x1))),_0x9f11e7['restore']();

},'drawTrajectory':function(){
if(0x2<this['trajectory']['length']){
var _0x114ad8=ig['ctx'];
_0x114ad8['lineJoin']='round',_0x114ad8['beginPath']();
var _0x1bd9cc=0x0<this['targetId']?this['targetId']-0x1:0x0;
_0x114ad8['moveTo'](this['trajectory'][0x2*_0x1bd9cc],this['trajectory'][0x2*_0x1bd9cc+0x1]);
for(var _0x1bd9cc=_0x1bd9cc+0x1,_0x448667=this['trajectory']['length']/0x2;
_0x1bd9cc<_0x448667;
_0x1bd9cc++)_0x114ad8['lineTo'](this['trajectory'][0x2*_0x1bd9cc],this['trajectory'][0x2*_0x1bd9cc+0x1]);
_0x114ad8['lineWidth']=0xa,_0x114ad8['setLineDash']([0x19,0xf]),0x1>this['alphaDash']&&(this['alphaDash']=ig['util']['lerp'](this['alphaDash'],0x0,0.04)),_0x114ad8['strokeStyle']='rgba(255,255,255,'+this['alphaDash']+')',_0x114ad8['stroke'](),_0x114ad8['lineWidth']=0x4,_0x114ad8['setLineDash']([]),0.59>this['alphaLine']&&(this['alphaLine']=ig['util']['lerp'](this['alphaLine'],0x0,0.04)),_0x114ad8['strokeStyle']='rgba(255,255,255,'+this['alphaLine']+')',_0x114ad8['stroke'](),_0x114ad8['beginPath'](),_0x114ad8['arc'](this['trajectory'][this['trajectory']['length']-0x2],this['trajectory'][this['trajectory']['length']-0x1],0xa,0x0,ig['util']['pi2']),_0x114ad8['fillStyle']=this['tipColor']+1.66*this['alphaLine']+')',_0x114ad8['lineWidth']=0x8,_0x114ad8['stroke'](),_0x114ad8['fill'](),0.02>this['alphaLine']&&(this['trajectory']=[],this['alphaLine']=0.62);

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.landing')['requires']('impact.entity')['defines'](function(){
EntityLanding=ig['Entity']['extend']({
'images':[new ig['Image']('media/graphics/sprites/landing.png'),new ig['Image']('media/graphics/sprites/landing-red.png'),new ig['Image']('media/graphics/sprites/landing-yellow.png')],'landingImage':new ig['Image']('media/graphics/sprites/landing-glow.png'),'angle':0x0,'landingType':0x0,'rate':0.82,'landingAlpha':0x0,'maxLandingAlpha':0x1,'flashingTime':0x0,'init':function(_0x3de3da,_0x1c1324,_0x5e3a54){
this['parent'](_0x3de3da,_0x1c1324,_0x5e3a54),this['image']=this['images'][this['landingType']],this['zIndex']=ig['control']['zIndex']+0x1,this['size']['x']=this['image']['width'],this['size']['y']=this['image']['height'],this['halfW']=this['size']['x']/0x2,this['halfH']=this['size']['y']/0x2,this['setupLanding'](),this['landingX']=-this['landingImage']['width']/0x2,this['landingY']=-this['landingImage']['height']/0x2,this['otherSetups']();

},'setupLanding':function(){
var _0xa4f985=this['size']['x']*this['rate'],_0x2acc7f=0.5*_0xa4f985,_0x141168=this['pos']['x']-_0x2acc7f*Math['cos'](this['angle']),_0x21b33f=this['pos']['y']-_0x2acc7f*Math['sin'](this['angle']);
this['vertices']=ig['util']['getVertices'](_0x141168,_0x21b33f,-this['angle'],this['size']['x']-_0xa4f985,0.8*this['size']['y']),this['landingPos']={
'x':this['pos']['x']+_0x2acc7f*Math['cos'](this['angle']),'y':this['pos']['y']+_0x2acc7f*Math['sin'](this['angle'])
};

},'otherSetups':function(){

},'update':function(){
this['landingAllowed']&&(this['landingAlpha']=ig['util']['lerp'](this['landingAlpha'],0x0,0.033),0.01>this['landingAlpha']&&(this['flashingTime']++,0x0<this['flashingTime']?(this['flashingTime']=0x0,this['landingAllowed']=!0x1,this['landingAlpha']=0x0):this['landingAlpha']=this['maxLandingAlpha']));

},'allowLanding':function(){
var _0x192e28=ig['game']['io']['getClickPos']();
return ig['util']['containPoint'](this['vertices'],_0x192e28)&&ig['currentPlane']['checkFinalDirection'](this['angle'])?(ig['currentPlane']['rightWay'](this),this['landingAllowed']=!0x0,this['landingAlpha']=this['maxLandingAlpha'],this['flashingTime']=0x0,ig['soundHandler']['sfxPlayer']['play']('landing'),!0x0):!0x1;

},'draw':function(){
ig['ctx']['save'](),ig['ctx']['translate'](this['pos']['x'],this['pos']['y']),ig['ctx']['rotate'](this['angle']),this['image']['draw'](-this['halfW'],-this['halfH']),this['extraDraw'](),ig['ctx']['restore']();

},'extraDraw':function(){
this['landingAllowed']&&(ig['ctx']['globalAlpha']=this['landingAlpha'],this['landingImage']['draw'](this['landingX'],this['landingY']));

}
}),EntityLandingTimeMode=EntityLanding['extend']({
'rate':0.27,'otherSetups':function(){
var _0x5d5a05=this['halfW']-0x20;
this['startPos']={
'x':this['pos']['x']-_0x5d5a05*Math['cos'](this['angle']),'y':this['pos']['y']-_0x5d5a05*Math['sin'](this['angle'])
};
var _0x5d5a05=this['size']['x']*(0x1-this['rate']),_0x12af7f=0.5*_0x5d5a05,_0x142301=this['pos']['x']+_0x12af7f*Math['cos'](this['angle']),_0x12af7f=this['pos']['y']+_0x12af7f*Math['sin'](this['angle']);
this['takeOffArea']=ig['util']['getVertices'](_0x142301,_0x12af7f,-this['angle'],this['size']['x']-_0x5d5a05,this['size']['y']),_0x5d5a05=ig['util']['randomBetween'](0x5,0xa),this['timer']=new ig['Timer'](_0x5d5a05),this['countdownR']=0x1a,this['countdownX']=-this['halfW']-this['countdownR']-0x10,this['alpha']=0x0;

},'update':function(){
!this['plane']&&0x0<this['timer']['delta']()?(this['plane']=ig['game']['spawnEntity'](EntityPlane,this['startPos']['x'],this['startPos']['y'],{
'planeId':ig['control']['planeId'],'landingType':0.5>Math['random']()?0x3:0x4,'landingWay':this,'isTimeMode':!0x0
}),this['plane']['zIndex']-=0x3,ig['control']['planeId']++,ig['game']['sortEntitiesDeferred'](),this['timer']['set'](0xa),this['alpha']=0x0):0x0<this['timer']['delta']()&&(this['takeOffPlane'](),this['resetTimer']());

},'resetTimer':function(){
var _0xb4b138=ig['util']['randomBetween'](0xc,0x14);
this['timer']['set'](_0xb4b138),this['plane']=null;

},'takeOffPlane':function(){
var _0x4ef944=this['plane'];
_0x4ef944['takingOff']||(_0x4ef944['zIndex']+=0x3,ig['game']['sortEntitiesDeferred'](),_0x4ef944['targetId']=0x0,_0x4ef944['takingOff']=!0x0,_0x4ef944['takeOffAllowed']=!0x1,ig['currentPlane']==_0x4ef944&&(_0x4ef944['trajectory']=[],ig['currentPlane']=!0x1),_0x4ef944['trajectory']['push'](this['pos']['x'],this['pos']['y']),_0x4ef944['flyTo'](_0x4ef944['trajectory'][0x0],_0x4ef944['trajectory'][0x1]));

},'extraDraw':function(){
if(this['plane']){
var _0xe95c49=ig['ctx'];
this['alpha']=ig['util']['lerp'](this['alpha'],0x1,0.07),_0xe95c49['globalAlpha']=this['alpha'],_0xe95c49['translate'](this['countdownX'],0x0),_0xe95c49['rotate'](-this['angle']),_0xe95c49['beginPath'](),_0xe95c49['arc'](0x0,0x0,this['countdownR'],0x0,ig['util']['pi2']),_0xe95c49['fillStyle']='#FFF',_0xe95c49['strokeStyle']='#F00',_0xe95c49['lineWidth']=0x3,_0xe95c49['fill'](),_0xe95c49['stroke'](),_0xe95c49['beginPath'](),_0xe95c49['moveTo'](0x0,0x0),_0xe95c49['lineTo'](this['countdownR'],0x0),_0xe95c49['arc'](0x0,0x0,this['countdownR'],0x0,(0x1+this['timer']['delta']()/0xa)*ig['util']['pi2']),_0xe95c49['closePath'](),_0xe95c49['fillStyle']='#F00',_0xe95c49['fill']();

}
},'allowLanding':function(){
return!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.helicopter')['requires']('game.entities.objects.plane')['defines'](function(){
EntityHelicopter=EntityPlane['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/helicopter-blue.png',0x7c,0x84),'animLanding':new ig['AnimationSheet']('media/graphics/sprites/helicopter-blue2.png',0x7c,0x84),'animSheet2':new ig['AnimationSheet']('media/graphics/sprites/helicopter-orange.png',0x7c,0x80),'animLanding2':new ig['AnimationSheet']('media/graphics/sprites/helicopter-orange2.png',0x7c,0x80),'imageShadow':new ig['Image']('media/graphics/sprites/helicopter-blue-shadow.png'),'imageShadowOrange':new ig['Image']('media/graphics/sprites/helicopter-orange-shadow.png'),'landingType':0x5,'minFadingDist':0x2,'landingSpeed':0.03,'angleSpeed':0.036,'scaleSpeed':0.019,'isHelicopter':!0x0,'setupImages':function(){
0x6===this['landingType']?(this['tipColor']='rgba(247,\x20135,\x200,\x20',this['animSheet']=this['animSheet2'],this['animLanding']=this['animLanding2'],this['imageShadow']=this['imageShadowOrange']):this['tipColor']='rgba(85,\x20103,\x2063,\x20',this['size']['x']=this['animSheet']['width'],this['size']['y']=this['animSheet']['height'],this['image']=new ig['Animation'](this['animSheet'],0.07,[0x0,0x1,0x3,0x4,0x2,0x5]),this['imageWhite']=new ig['Animation'](this['animLanding'],0.07,[0x0,0x1,0x3,0x4,0x2,0x5]),this['currentAnim']=this['image'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.landing-helicopter')['requires']('impact.entity')['defines'](function(){
EntityLandingHelicopter=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/sprites/landing-helicopter.png'),'image2':new ig['Image']('media/graphics/sprites/landing-helicopter-orange.png'),'landingType':0x5,'landingAlpha':0x0,'maxLandingAlpha':0.55,'flashColor':'rgba(0,255,0,','init':function(_0x2a2ddc,_0x2e5cfd,_0x28231c){
this['parent'](_0x2a2ddc,_0x2e5cfd,_0x28231c),this['zIndex']=ig['control']['zIndex']+0x1,this['flashingTime']=0x0,this['setup'](_0x2a2ddc,_0x2e5cfd);

},'setup':function(_0x523b0b,_0x59d0b6){
0x6===this['landingType']&&(this['image']=this['image2']),this['radius']=this['image']['width']/0x2,this['landingPos']={
'x':_0x523b0b,'y':_0x59d0b6
};

},'update':function(){
this['landingAllowed']&&(this['landingAlpha']=ig['util']['lerp'](this['landingAlpha'],0x0,0.033),0.01>this['landingAlpha']&&(this['flashingTime']++,0x0<this['flashingTime']?(this['flashingTime']=0x0,this['landingAllowed']=!0x1,this['landingAlpha']=0x0):this['landingAlpha']=this['maxLandingAlpha']));

},'allowLanding':function(){
var _0x59e2c0=ig['game']['io']['getClickPos']();
return ig['util']['distanceBetweenPoints'](this['pos'],_0x59e2c0)<this['radius']?(ig['currentPlane']['rightWay'](this),this['landingAllowed']=!0x0,this['landingAlpha']=this['maxLandingAlpha'],this['flashingTime']=0x0,ig['soundHandler']['sfxPlayer']['play']('landing'),!0x0):!0x1;

},'draw':function(){
ig['ctx']['save'](),ig['ctx']['translate'](this['pos']['x'],this['pos']['y']),this['extraDraw'](),this['image']['draw'](-this['radius'],-this['radius']),this['landingAllowed']&&(ig['ctx']['beginPath'](),ig['ctx']['arc'](0x0,0x0,this['radius'],0x0,ig['util']['pi2']),ig['ctx']['fillStyle']=this['flashColor']+this['landingAlpha']+')',ig['ctx']['fill']()),ig['ctx']['restore']();

},'extraDraw':function(){

}
}),EntityExit=EntityLandingHelicopter['extend']({
'image':new ig['Image']('media/graphics/sprites/exit-blue.png'),'image2':new ig['Image']('media/graphics/sprites/exit-green.png'),'angle':0x0,'landingType':0x3,'flashColor':'rgba(255,255,0,','side':0x0,'setup':function(){
0x4===this['landingType']&&(this['image']=this['image2']),this['radius']=this['image']['width']/0x2;
var _0x9f86f5=this['radius']*(ig['ua']['mobile']?0x3:2.2);
switch(this['side']){
case 0x0:this['pos']['x']=0.5>Math['random']()?ig['util']['randomBetween'](_0x9f86f5,ig['game']['midX']-_0x9f86f5):ig['util']['randomBetween'](ig['game']['midX']+_0x9f86f5,ig['system']['width']-_0x9f86f5),this['pos']['y']=ig['control']['border']['top'],this['landingPos']={
'x':this['pos']['x'],'y':-this['radius']
};
break;
case 0x1:this['pos']['x']=ig['control']['border']['right'],this['pos']['y']=ig['util']['randomBetween'](_0x9f86f5,ig['system']['height']-_0x9f86f5),this['landingPos']={
'x':this['pos']['x']+this['radius'],'y':this['pos']['y']
};
break;
case 0x2:this['pos']['x']=ig['util']['randomBetween'](_0x9f86f5,ig['system']['width']-_0x9f86f5),this['pos']['y']=ig['control']['border']['bottom'],this['landingPos']={
'x':this['pos']['x'],'y':this['pos']['y']+this['radius']
};
break;
default:this['pos']['x']=ig['control']['border']['left'],this['pos']['y']=ig['util']['randomBetween'](_0x9f86f5,ig['system']['height']-_0x9f86f5),this['landingPos']={
'x':-this['radius'],'y':this['pos']['y']
};

}
},'update':function(){
this['parent'](),this['angle']+=ig['system']['tick'],this['angle']>ig['util']['pi2']&&(this['angle']-=ig['util']['pi2']);

},'extraDraw':function(){
ig['ctx']['rotate'](this['angle']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.rock')['requires']('impact.entity')['defines'](function(){
EntityRock=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/sprites/rock0.png'),'vertices':[{
'x':-0x3a,'y':0x0
},{
'x':-0x14,'y':-0x2e
},{
'x':0x35,'y':-0x45
},{
'x':0x6b,'y':-0x2d
},{
'x':0x6e,'y':0x2
},{
'x':0x4e,'y':0x21
},{
'x':0x1b,'y':0x17
},{
'x':-0x3,'y':0x21
}],'init':function(_0x44bcb6,_0x4e40c6,_0x29b4da){
this['parent'](_0x44bcb6,_0x4e40c6,_0x29b4da),this['zIndex']=ig['control']['zIndex']+0x1,this['offset']['x']=this['image']['width']/0x2,this['offset']['y']=this['image']['height']/0x2,this['warningDist']=0xbe,this['rockId']=ig['control']['planeId']++,this['pointList']=[],_0x44bcb6=0x0;
for(_0x4e40c6=this['vertices']['length'];
_0x44bcb6<_0x4e40c6;
_0x44bcb6++)this['pointList']['push']({
'x':this['pos']['x']+this['vertices'][_0x44bcb6]['x'],'y':this['pos']['y']+this['vertices'][_0x44bcb6]['y']
});

},'update':function(){
for(var _0x3b9890=0x0;
_0x3b9890<ig['control']['planes']['length'];
_0x3b9890++){
var _0x962cf4=ig['control']['planes'][_0x3b9890];
!_0x962cf4['isDead']&&this['touchPlane'](_0x962cf4)&&(_0x962cf4['dies'](),ig['control']['endGame'](),ig['soundHandler']['sfxPlayer']['play']('crash'));

}
},'touchPlane':function(_0x5da353){
for(var _0x5ef769=!0x0,_0x492203=0x0,_0x1c365b=this['pointList']['length'];
_0x492203<_0x1c365b;
_0x492203++){
var _0x53b2f9=_0x492203,_0x5ac9e0=_0x492203+0x1;
_0x5ac9e0==_0x1c365b&&(_0x5ac9e0=0x0),_0x53b2f9=ig['util']['distanceFromPointToLine'](_0x5da353['pos'],this['pointList'][_0x53b2f9],this['pointList'][_0x5ac9e0]);
if(_0x53b2f9<_0x5da353['radius0'])return!0x0;
_0x53b2f9<this['warningDist']&&(_0x5da353['startWarning'](this['rockId'],0x1),_0x5ef769=!0x1);

}return _0x5ef769&&_0x5da353['endWarning'](this['rockId']),!0x1;

},'draw':function(){
ig['ctx']['save'](),ig['ctx']['translate'](this['pos']['x'],this['pos']['y']),this['image']['draw'](-this['offset']['x'],-this['offset']['y']),ig['ctx']['restore']();

}
}),EntityRock1=EntityRock['extend']({
'image':new ig['Image']('media/graphics/sprites/rock1.png'),'vertices':[{
'x':-0x39,'y':-0x33
},{
'x':-0x8,'y':-0x56
},{
'x':0x45,'y':-0x2d
},{
'x':0x68,'y':0x14
},{
'x':0x42,'y':0x49
},{
'x':-0xa,'y':0x4b
},{
'x':-0x3b,'y':0x2f
},{
'x':-0x2a,'y':-0x5
},{
'x':-0x45,'y':-0x19
}]
}),EntityRock2=EntityRock['extend']({
'image':new ig['Image']('media/graphics/sprites/rock2.png'),'vertices':[{
'x':-0x39,'y':-0x4e
},{
'x':-0x7,'y':-0x5b
},{
'x':0x11,'y':-0x46
},{
'x':0x2f,'y':-0x56
},{
'x':0x57,'y':-0x41
},{
'x':0x64,'y':-0x6
},{
'x':0x59,'y':0xd
},{
'x':0x35,'y':0x18
},{
'x':0x17,'y':-0x5
},{
'x':-0x28,'y':-0x11
},{
'x':-0x42,'y':-0x31
}]
}),EntityRock3=EntityRock['extend']({
'image':new ig['Image']('media/graphics/sprites/rock3.png'),'vertices':[{
'x':-0x21,'y':-0x1f
},{
'x':0x20,'y':-0x58
},{
'x':0x48,'y':-0x4f
},{
'x':0x4f,'y':-0x8
},{
'x':0x13,'y':0x1e
},{
'x':0x9,'y':0x34
},{
'x':-0x3,'y':0x29
},{
'x':-0x4,'y':0x34
},{
'x':-0x1d,'y':0x3f
},{
'x':-0x3b,'y':0x31
},{
'x':-0x3f,'y':0xf
},{
'x':-0x37,'y':-0x8
},{
'x':-0x29,'y':-0x10
}]
}),EntityRock4=EntityRock['extend']({
'image':new ig['Image']('media/graphics/sprites/rock4.png'),'vertices':[{
'x':-0x34,'y':-0xf
},{
'x':-0x12,'y':-0x3b
},{
'x':0x14,'y':-0x2f
},{
'x':0x36,'y':-0x34
},{
'x':0x36,'y':-0x1d
},{
'x':0x4d,'y':0x12
},{
'x':0x1f,'y':0x30
},{
'x':0x3,'y':0x27
},{
'x':-0x1d,'y':0x2a
},{
'x':-0x37,'y':0x14
}]
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-replay')['requires']('game.entities.buttons.button-popup')['defines'](function(){
EntityButtonReplay=EntityButtonPopup['extend']({
'image':new ig['Image']('media/graphics/sprites/buttons/bt-replay.png'),'callback':function(){
this['popup']['hide']('replay');

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.popup-over')['requires']('game.entities.ui.popup','game.entities.buttons.button-replay','game.entities.buttons.button-home')['defines'](function(){
EntityPopupOver=EntityPopup['extend']({
'imgScore':new ig['Image']('media/graphics/sprites/ui/score.png'),'delayShown':1.2,'font':'81px\x20font','addButtons':function(){
this['title']=_STRINGS['Game']['GameOver'];
var _0x1de15=this['zIndex']+0x1;
this['entities']['push'](ig['game']['spawnEntity'](EntityButtonHome,0x0,0x0,{
'popup':this,'zIndex':_0x1de15,'dx':-0xac,'dy':this['halfSize']['y']-0xab
})),this['entities']['push'](ig['game']['spawnEntity'](EntityButtonReplay,0x0,0x0,{
'popup':this,'zIndex':_0x1de15,'dx':0x32,'dy':this['halfSize']['y']-0xab
}));

},'checkHighScore':function(){
var _0x5aae72=ig['game']['load']('scores');
this['score']=ig['control']['score'],this['best']=_0x5aae72[ig['game']['map']-0x1],ig['control']['score']>this['best']&&(this['best']=_0x5aae72[ig['game']['map']-0x1]=this['score'],ig['game']['save']('scores',_0x5aae72)),this['text2']=_STRINGS['Game']['Best'];

},'checkUnlockingMap':function(){
if(!ig['game']['skipCheckingUnlock']){
var _0x5894bc=ig['game']['load']('maps'),_0x340e47=[];
ig['game']['skipCheckingUnlock']=!0x0;
for(var _0x471d02=0x1,_0x1044a1=ig['game']['unlockScores']['length'];
_0x471d02<_0x1044a1;
_0x471d02++)if(0x1!==_0x5894bc[_0x471d02]){
if(ig['game']['skipCheckingUnlock']&&(ig['game']['skipCheckingUnlock']=!0x1),ig['control']['score']>=ig['game']['unlockScores'][_0x471d02])_0x5894bc[_0x471d02]=0x1,_0x340e47['push'](_0x471d02);
else break;

}_0x1044a1=_0x340e47['length'];
if(0x0<_0x1044a1){
ig['game']['save']('maps',_0x5894bc),this['unlockText']=_STRINGS['Game']['Unlock2']['replace']('?',_0x1044a1)['replace']('*',0x1<_0x1044a1?'s':''),this['unlockText2']='';
for(_0x471d02=0x0;
_0x471d02<_0x1044a1;
_0x471d02++)this['unlockText2']+=(0x0===_0x471d02?'\x20':',\x20')+_STRINGS['Game']['Map'+(_0x340e47[_0x471d02]+0x1)];
this['unlockText2']+='.',this['unlockY']=ig['ua']['mobile']?0x184:0x1a0,this['unlockY1']=this['unlockY']+0x3c;

}
}
},'addEntities':function(){
this['addButtons'](),this['text1']=_STRINGS['Game']['Score'],this['checkHighScore'](),this['checkUnlockingMap'](),this['scoreDx']=-this['imgScore']['width']/0x2,this['textDy1']=-this['halfSize']['y']+0xbc,this['scoreDy1']=this['textDy1']+0x10,this['textDy2']=-this['halfSize']['y']+0x166,this['scoreDy2']=this['textDy2']+0x10;
var _0x436378=this['imgScore']['height']/0x2+0x18;
this['scoreDy']=this['scoreDy1']+_0x436378,this['bestDy']=this['scoreDy2']+_0x436378;

},'callback':function(_0x194e48){
ig['control']['kill'](),ig['control']=null;
switch(_0x194e48){
case'home':ig['game']['director']['jumpTo'](LevelSelect);
break;
case'replay':ig['game']['director']['reloadLevel']();
break;
case'resume':ig['game']['director']['jumpTo'](LevelSelect);

}
},'drawText':function(_0x4f6159){
this['parent'](_0x4f6159),_0x4f6159['font']='58px\x20font',ig['util']['drawText'](this['text1'],0x0,this['textDy1'],0x4),ig['util']['drawText'](this['text2'],0x0,this['textDy2'],0x4),this['imgScore']['draw'](this['scoreDx'],this['scoreDy1']),this['imgScore']['draw'](this['scoreDx'],this['scoreDy2']),this['unlockText']&&(_0x4f6159['lineWidth']=0x6,_0x4f6159['lineJoin']='round',_0x4f6159['strokeStyle']='#000563',_0x4f6159['font']='42px\x20font',_0x4f6159['strokeText'](this['unlockText'],0x0,this['unlockY']),_0x4f6159['fillText'](this['unlockText'],0x0,this['unlockY']),_0x4f6159['strokeText'](this['unlockText2'],0x0,this['unlockY1']),_0x4f6159['fillText'](this['unlockText2'],0x0,this['unlockY1'])),_0x4f6159['font']='84px\x20font',_0x4f6159['fillText'](this['score'],0x0,this['scoreDy']),_0x4f6159['fillText'](this['best'],0x0,this['bestDy']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.typhoon')['requires']('impact.entity')['defines'](function(){
EntityTyphoon=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/sprites/typhoon.png'),'warningImg':new ig['Image']('media/graphics/sprites/warning-typhoon.png'),'scale':0.1,'angle':0x0,'rSpeed':0x2,'tId':0x0,'init':function(_0x4f0b84,_0x43fc90,_0x1031e8){
this['parent'](_0x4f0b84,_0x43fc90,_0x1031e8),this['zIndex']=ig['control']['zIndex']+0x4,this['radius']=this['image']['width']/0x2,this['imageOffset']=-this['radius'],this['warningOffset']=-this['warningImg']['width']/0x2,this['lifeTimer']=new ig['Timer'](0x64),this['alpha']=0x0,this['dissappearing']=!0x0,this['warningSign']=!0x1,this['initPos']();

},'randomizePos':function(){
this['pos']['x']=ig['util']['randomBetween'](ig['control']['border']['left']+this['radius'],ig['control']['border']['right']-this['radius']),this['pos']['y']=ig['util']['randomBetween'](ig['control']['border']['top']+this['radius'],ig['control']['border']['bottom']-this['radius']);

},'initPos':function(){
this['scale0']=ig['util']['randomBetween'](0.6,0.95);
var _0x17f31d;
do{
this['randomizePos'](),_0x17f31d=!0x1;
for(var _0x4f088f=0x0,_0x7d90c2=ig['control']['typhoons']['length'];
_0x4f088f<_0x7d90c2;
_0x4f088f++){
var _0x49aa6f=ig['control']['typhoons'][_0x4f088f];
if(_0x49aa6f['tId']!==this['tId']&&ig['util']['distanceBetweenPoints'](this['pos'],_0x49aa6f['pos'])<this['image']['width']){
_0x17f31d=!0x0;
break;

}
}
}while(_0x17f31d);
this['delayTime']=ig['util']['randomBetween'](0x5,0xf),_0x17f31d=ig['util']['randomBetween'](0x1e,0x32)+this['delayTime'],this['lifeTimer']['set'](_0x17f31d),this['warningEndTime']=0x3-_0x17f31d,this['delayTime']-=_0x17f31d;

},'initTarget':function(){
var _0x2421d8=ig['system']['width']/0x4,_0xe57cea=ig['system']['height']/0x4,_0x1cd5f2=0x2*_0xe57cea,_0x4a168d={

};
this['pos']['x']>0x2*_0x2421d8?this['pos']['y']>_0x1cd5f2?(_0x4a168d['x']=ig['util']['randomBetween'](0x0,_0x2421d8),_0x4a168d['y']=ig['util']['randomBetween'](0x0,_0xe57cea)):(_0x4a168d['x']=ig['util']['randomBetween'](0x0,_0x2421d8),_0x4a168d['y']=ig['util']['randomBetween'](ig['system']['height']-_0xe57cea,ig['system']['height'])):this['pos']['y']>_0x1cd5f2?(_0x4a168d['x']=ig['util']['randomBetween'](ig['system']['width']-_0x2421d8,ig['system']['width']),_0x4a168d['y']=ig['util']['randomBetween'](0x0,_0xe57cea)):(_0x4a168d['x']=ig['util']['randomBetween'](ig['system']['width']-_0x2421d8,ig['system']['width']),_0x4a168d['y']=ig['util']['randomBetween'](ig['system']['height']-_0xe57cea,ig['system']['height'])),_0x2421d8=ig['util']['angleBetweenPoints'](this['pos'],_0x4a168d),_0xe57cea=ig['util']['randomBetween'](0x6,0x14),this['vel']['x']=_0xe57cea*Math['cos'](_0x2421d8),this['vel']['y']=_0xe57cea*Math['sin'](_0x2421d8);

},'touchPlane':function(_0x398168){
return ig['util']['distanceBetweenPoints'](_0x398168['pos'],this['pos'])<_0x398168['radius0']+this['radius']*this['scale']?!0x0:!0x1;

},'update':function(){
if(!ig['control']['isPaused']){
if(this['warningSign'])this['alpha']=ig['util']['lerp'](this['alpha'],0.1,0.032),0.2>this['alpha']&&(this['alpha']=0x1),this['lifeTimer']['delta']()>this['warningEndTime']&&(this['warningSign']=!0x1,this['initTarget']());
else{
if(this['angle']+=this['rSpeed']*ig['system']['tick'],this['angle']>ig['util']['pi2']&&(this['angle']-=ig['util']['pi2']),this['pos']['x']+=this['vel']['x']*ig['system']['tick'],this['pos']['y']+=this['vel']['y']*ig['system']['tick'],this['dissappearing'])this['alpha']=ig['util']['lerp'](this['alpha'],0x0,0.01),this['scale']=ig['util']['lerp'](this['scale'],0.1,0.01),this['lifeTimer']['delta']()>this['delayTime']&&(this['angle']=0x0,this['initPos'](),this['alpha']=0x1,this['warningSign']=!0x0,this['dissappearing']=!0x1);
else{
this['scale']<this['scale0']&&(this['scale']=ig['util']['lerp'](this['scale'],this['scale0'],0.01)),0.999>this['alpha']&&(this['alpha']=ig['util']['lerp'](this['alpha'],0x1,0.01)),0x0<this['lifeTimer']['delta']()&&(this['dissappearing']=!0x0,this['delayTime']=ig['util']['randomBetween'](0x5,0x14));
for(var _0x8442fe=0x0;
_0x8442fe<ig['control']['planes']['length'];
_0x8442fe++){
var _0x3944f3=ig['control']['planes'][_0x8442fe];
!_0x3944f3['isDead']&&!_0x3944f3['controlLost']&&this['touchPlane'](_0x3944f3)&&_0x3944f3['lostControl'](this);

}
}
}
}
},'draw':function(){
ig['ctx']['save'](),ig['ctx']['translate'](this['pos']['x'],this['pos']['y']),ig['ctx']['rotate'](this['angle']),ig['ctx']['globalAlpha']=this['alpha'],this['warningSign']?this['warningImg']['draw'](this['warningOffset'],this['warningOffset']):(ig['ctx']['scale'](this['scale'],this['scale']),this['image']['draw'](this['imageOffset'],this['imageOffset'])),ig['ctx']['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-resume')['requires']('game.entities.buttons.button-popup')['defines'](function(){
EntityButtonResume=EntityButtonPopup['extend']({
'image':new ig['Image']('media/graphics/sprites/buttons/bt-resume.png'),'callback':function(){
this['popup']['hide']('resume');

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.popup-pause')['requires']('game.entities.ui.popup','game.entities.buttons.button-home','game.entities.buttons.button-replay','game.entities.buttons.button-audio','game.entities.buttons.button-resume')['defines'](function(){
EntityPopupPause=EntityPopup['extend']({
'addEntities':function(){
this['title']=_STRINGS['Game']['Pause'];
var _0x1c737c=this['zIndex']+0x1;
this['entities']['push'](ig['game']['spawnEntity'](EntityButtonHome,0x0,0x0,{
'popup':this,'zIndex':_0x1c737c,'dx':-0xe9,'dy':this['halfSize']['y']-0xab
})),this['entities']['push'](ig['game']['spawnEntity'](EntityButtonReplay,0x0,0x0,{
'popup':this,'zIndex':_0x1c737c,'dx':-0x3d,'dy':this['halfSize']['y']-0xab
})),this['entities']['push'](ig['game']['spawnEntity'](EntityButtonResume,0x0,0x0,{
'popup':this,'zIndex':_0x1c737c,'dx':0x6f,'dy':this['halfSize']['y']-0xab
})),this['entities']['push'](ig['game']['spawnEntity'](EntityButtonSFX,0x0,0x0,{
'popup':this,'zIndex':_0x1c737c,'dx':-0x14,'dy':-0xa0
})),this['entities']['push'](ig['game']['spawnEntity'](EntityButtonBGM,0x0,0x0,{
'popup':this,'zIndex':_0x1c737c,'dx':-0x14,'dy':-0x7
})),(_0x1c737c=ig['game']['getEntitiesByType'](EntityButtonMoreGames)[0x0])&&_0x1c737c['hide']();

},'callback':function(_0x1e69dd){
if('resume'==_0x1e69dd){
ig['control']['isPaused']=!0x1,ig['control']['timer']['unpause']();
var _0x371513=ig['game']['getEntitiesByType'](EntityPlane);
for(_0x1e69dd=0x0;
_0x1e69dd<_0x371513['length'];
_0x1e69dd++){
var _0x56bf1b=_0x371513[_0x1e69dd];
if(_0x56bf1b['warningSign']){
_0x56bf1b['warningTimer']['unpause']();
break;

}
}_0x371513=ig['game']['getEntitiesByType'](EntityLandingTimeMode);
for(_0x1e69dd=0x0;
_0x1e69dd<_0x371513['length'];
_0x1e69dd++)_0x371513[_0x1e69dd]['timer']['unpause']();

}else ig['control']['kill'](),ig['control']=null,'home'==_0x1e69dd?ig['game']['director']['jumpTo'](LevelSelect):ig['game']['director']['reloadLevel']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-pause')['requires']('game.entities.buttons.button','game.entities.ui.popup-pause')['defines'](function(){
EntityButtonPause=EntityButton['extend']({
'image':new ig['Image']('media/graphics/sprites/buttons/bt-pause.png'),'callback':function(){
ig['game']['spawnEntity'](EntityPopupPause,0x0,0x0),ig['control']['isPaused']=!0x0,ig['control']['timer']['pause']();
for(var _0x19e2fa=ig['game']['getEntitiesByType'](EntityPlane),_0x55cf79=0x0;
_0x55cf79<_0x19e2fa['length'];
_0x55cf79++){
var _0x6159a0=_0x19e2fa[_0x55cf79];
if(_0x6159a0['warningSign']){
_0x6159a0['warningTimer']['pause']();
break;

}
}_0x19e2fa=ig['game']['getEntitiesByType'](EntityLandingTimeMode);
for(_0x55cf79=0x0;
_0x55cf79<_0x19e2fa['length'];
_0x55cf79++)_0x19e2fa[_0x55cf79]['timer']['pause']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-speed')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSpeed=EntityButton['extend']({
'imageFast':new ig['Image']('media/graphics/sprites/buttons/bt-fast.png'),'imageNormal':new ig['Image']('media/graphics/sprites/buttons/bt-normal.png'),'speedup':!0x1,'init':function(_0x27cb26,_0x4cdd7d,_0xe1541a){
this['image']=this['imageFast'],this['parent'](_0x27cb26,_0x4cdd7d,_0xe1541a),this['pos']['x']+=this['halfSize']['x'],this['pos']['y']-=this['size']['y'];

},'callback':function(){
(this['speedup']=!this['speedup'])?(ig['Timer']['timeScale']=0x2,this['image']=this['imageNormal']):(ig['Timer']['timeScale']=0x1,this['image']=this['imageFast']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controls.game')['requires']('game.entities.objects.plane','game.entities.objects.landing','game.entities.objects.helicopter','game.entities.objects.landing-helicopter','game.entities.objects.rock','game.entities.ui.popup-over','game.entities.objects.typhoon','game.entities.buttons.button-pause','game.entities.buttons.button-speed')['defines'](function(){
EntityGame=ig['Entity']['extend']({
'bgs':[new ig['Image']('media/graphics/sprites/bgs/bg1.png'),new ig['Image']('media/graphics/sprites/bgs/bg2.png'),new ig['Image']('media/graphics/sprites/bgs/bg3.png'),new ig['Image']('media/graphics/sprites/bgs/bg4.png'),new ig['Image']('media/graphics/sprites/bgs/bg5.png')],'planeId':0x0,'isPaused':!0x1,'score':0x0,'speedRate':0x1,'spawnConfig':{
'minDist':0x118,'lastPos':{
'x':-0x64,'y':-0x64
}
},'init':function(_0x590ac3,_0x58fddc,_0xde75e1){
this['parent'](_0x590ac3,_0x58fddc,_0xde75e1),ig['control']=this,ig['Timer']['timeScale']=0x1,this['scoreText']=_STRINGS['Game']['Landed']+this['score'],_0x590ac3=ig['ua']['mobile']?0x3c:0x0,this['border']={
'left':_0x590ac3,'right':ig['system']['width']-_0x590ac3,'top':_0x590ac3,'bottom':ig['system']['height']-_0x590ac3
},_0x590ac3=0xa,this['planeBorder']={
'left':this['border']['left']+_0x590ac3,'right':this['border']['right']-_0x590ac3,'top':this['border']['top']+_0x590ac3,'bottom':this['border']['bottom']-_0x590ac3
},this['generateMap'](),this['timer']=new ig['Timer'](1.5),this['firstPlane']=!0x0,ig['game']['spawnEntity'](ig['FullscreenButton'],0xc,0xc,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen.png')
}),ig['game']['spawnEntity'](EntityButtonPause,ig['system']['width']-0x41,0xc),ig['game']['spawnEntity'](EntityButtonSpeed,0xc,ig['system']['height']-0xc),ig['game']['spawnEntity'](EntityTrajectoryLines,0x0,0x0),ig['game']['spawnEntity'](EntityCover,0x0,0x0),ig['game']['sortEntitiesDeferred']();

},'generateMap':function(){
this['planes']=[],this['landings']=[];
var _0x1fb3e8;
this['bg']=this['bgs'][ig['game']['map']-0x1];
switch(ig['game']['map']){
case 0x1:_0x1fb3e8=ig['game']['spawnEntity'](EntityLanding,0x3b9,0x1ef,{
'angle':ig['util']['toRad'](0x14),'landingType':0x2
}),this['landings']['push'](_0x1fb3e8),_0x1fb3e8=ig['game']['spawnEntity'](EntityLandingHelicopter,0x31c,0x244),this['landings']['push'](_0x1fb3e8);
break;
case 0x2:_0x1fb3e8=ig['game']['spawnEntity'](EntityLanding,0x397,0x1b5,{
'angle':ig['util']['toRad'](0xf),'landingType':0x1
}),this['landings']['push'](_0x1fb3e8),_0x1fb3e8=ig['game']['spawnEntity'](EntityLanding,0x43a,0x279,{
'angle':ig['util']['toRad'](-0x2d),'landingType':0x2
}),this['landings']['push'](_0x1fb3e8),_0x1fb3e8=ig['game']['spawnEntity'](EntityLandingHelicopter,0x3b9,0x233),this['landings']['push'](_0x1fb3e8);
break;
case 0x3:_0x1fb3e8=ig['game']['spawnEntity'](EntityLanding,0x186,0x320,{
'angle':ig['util']['toRad'](-0xa5),'landingType':0x1
}),this['landings']['push'](_0x1fb3e8),_0x1fb3e8=ig['game']['spawnEntity'](EntityLanding,0x5d0,0x12c,{
'angle':ig['util']['toRad'](0xf),'landingType':0x2
}),this['landings']['push'](_0x1fb3e8),_0x1fb3e8=ig['game']['spawnEntity'](EntityLandingHelicopter,0x5e8,0x1a4),this['landings']['push'](_0x1fb3e8),ig['game']['spawnEntity'](EntityRock,0x252,0x7c),ig['game']['spawnEntity'](EntityRock1,0x3e9,0x2de),ig['game']['spawnEntity'](EntityRock2,0x55a,0x3b6),ig['game']['spawnEntity'](EntityRock3,0x4f8,0x269),ig['game']['spawnEntity'](EntityRock4,0x3bb,0x167);
break;
case 0x4:_0x1fb3e8=ig['game']['spawnEntity'](EntityLanding,0x42c,0x187,{
'angle':ig['util']['toRad'](0xa4),'landingType':0x1
}),this['landings']['push'](_0x1fb3e8),_0x1fb3e8=ig['game']['spawnEntity'](EntityLanding,0x2d8,0x1d7,{
'angle':ig['util']['toRad'](-0x38),'landingType':0x2
}),this['landings']['push'](_0x1fb3e8),_0x1fb3e8=ig['game']['spawnEntity'](EntityLandingHelicopter,0x341,0x223),this['landings']['push'](_0x1fb3e8),ig['game']['spawnEntity'](EntityRock1,0x4b5,0x2df),this['typhoons']=[];
for(var _0x1509ab=0x0;
0x2>_0x1509ab;
_0x1509ab++)_0x1fb3e8=ig['game']['spawnEntity'](EntityTyphoon,0x0,0x0,{
'tId':_0x1509ab
}),this['typhoons']['push'](_0x1fb3e8);
break;
case 0x5:_0x1fb3e8=ig['game']['spawnEntity'](EntityLanding,0x3d5,0x2ba,{
'angle':ig['util']['toRad'](-0x9c),'landingType':0x1
}),this['landings']['push'](_0x1fb3e8),_0x1fb3e8=ig['game']['spawnEntity'](EntityLanding,0x3eb,0x12c,{
'angle':ig['util']['toRad'](0x18),'landingType':0x2
}),this['landings']['push'](_0x1fb3e8),_0x1fb3e8=ig['game']['spawnEntity'](EntityLandingTimeMode,0x3e0,0x1f9,{
'angle':ig['util']['toRad'](0xb4)
}),this['landings']['push'](_0x1fb3e8),_0x1fb3e8=ig['game']['spawnEntity'](EntityLandingHelicopter,0x3ad,0x18b),this['landings']['push'](_0x1fb3e8),_0x1fb3e8=ig['game']['spawnEntity'](EntityLandingHelicopter,0x42b,0x265,{
'landingType':0x6
}),this['landings']['push'](_0x1fb3e8),_0x1fb3e8=ig['game']['spawnEntity'](EntityExit,0x0,0x0,{
'side':0x0
}),this['landings']['push'](_0x1fb3e8),_0x1fb3e8=ig['game']['spawnEntity'](EntityExit,0x0,0x0,{
'side':0x3,'landingType':0x4
}),this['landings']['push'](_0x1fb3e8);

}
},'addPlane':function(){
this['firstPlane']?(this['timer']['set'](0x5),this['firstPlane']=!0x1):0x19==this['score']?(this['timer']['set'](0x4),this['speedRate']=1.1):0x32==this['score']&&(this['timer']['set'](3.6),this['speedRate']=1.2);
var _0x47cc7a=Math['random'](),_0x30f602=EntityPlane,_0x3f4349=0x2;
switch(ig['game']['map']){
case 0x1:0.5>_0x47cc7a&&(_0x30f602=EntityHelicopter,_0x3f4349=0x5);
break;
case 0x5:0.3>_0x47cc7a?_0x3f4349=0x1:0.6>_0x47cc7a?_0x3f4349=0x2:(_0x30f602=EntityHelicopter,_0x3f4349=0.5>Math['random']()?0x5:0x6);
break;
default:0.33>_0x47cc7a?(_0x30f602=EntityHelicopter,_0x3f4349=0x5):_0x3f4349=0.66>_0x47cc7a?0x1:0x2;

}ig['game']['spawnEntity'](_0x30f602,0x0,0x0,{
'planeId':this['planeId'],'landingType':_0x3f4349
}),this['planeId']++,ig['game']['sortEntitiesDeferred']();

},'addScore':function(_0xf89778){
this['score']+=_0xf89778,this['scoreText']=_STRINGS['Game']['Landed']+this['score'];

},'checkLanding':function(){
for(var _0x49455c=0x0;
_0x49455c<this['landings']['length'];
_0x49455c++){
var _0xb9fbb=this['landings'][_0x49455c];
if(_0xb9fbb['landingType']===ig['currentPlane']['landingType']){
_0xb9fbb['allowLanding']()&&(0x3==_0xb9fbb['landingType']||0x4==_0xb9fbb['landingType']?ig['currentPlane']['trajectory']['push'](_0xb9fbb['landingPos']['x'],_0xb9fbb['landingPos']['y']):ig['currentPlane']['trajectory']['push'](_0xb9fbb['pos']['x'],_0xb9fbb['pos']['y']),ig['currentPlane']['completeTrajectory']());
break;

}
}ig['currentPlane']&&ig['currentPlane']['wrongWay']();

},'endGame':function(){
this['isPaused']=!0x0,ig['game']['spawnEntity'](EntityPopupOver,0x0,0x0),ig['currentPlane']&&ig['currentPlane']['completeTrajectory']();
for(var _0x13ef04=ig['game']['getEntitiesByType'](EntityLandingTimeMode),_0x2f7628=0x0;
_0x2f7628<_0x13ef04['length'];
_0x2f7628++)_0x13ef04[_0x2f7628]['timer']['pause']();

},'update':function(){
if(!this['isPaused']){
this['parent'](),0x0<this['timer']['delta']()&&(this['timer']['reset'](),this['addPlane']()),ig['currentPlane']&&ig['input']['released']('click')&&ig['currentPlane']['completeTrajectory']();
for(var _0x450ad8=this['planes']['slice']();
0x1<_0x450ad8['length'];
){
var _0x47223b=_0x450ad8[0x0];
if(!_0x47223b['isDestroyed']&&!_0x47223b['isDead']&&!_0x47223b['noCollision'])for(var _0x220e39=0x1;
_0x220e39<_0x450ad8['length'];
_0x220e39++){
var _0x524be=_0x450ad8[_0x220e39];
if(!_0x524be['isDestroyed']&&!_0x524be['isDead']&&!_0x524be['noCollision']){
var _0x66cf12=_0x47223b['warningRadius']*_0x47223b['scale']+_0x524be['warningRadius']*_0x524be['scale'],_0x32f60d=ig['util']['distanceBetweenPoints'](_0x47223b['pos'],_0x524be['pos']);
if(_0x32f60d<0.9*_0x66cf12){
ig['soundHandler']['sfxPlayer']['play']('crash'),_0x47223b['dies'](),_0x524be['dies'](),this['endGame']();
return;

}_0x32f60d<1.96*_0x66cf12?(_0x47223b['startWarning'](_0x524be['planeId'],0x1),_0x524be['startWarning'](_0x47223b['planeId'])):(_0x47223b['endWarning'](_0x524be['planeId']),_0x524be['endWarning'](_0x47223b['planeId']));

}
}_0x450ad8['shift']();

}
}
},'draw':function(){
this['bg']['draw'](0x0,0x0);

}
}),EntityTrajectoryLines=ig['Entity']['extend']({
'init':function(_0x24120e,_0x203986,_0x4923d3){
this['parent'](_0x24120e,_0x203986,_0x4923d3),this['zIndex']=ig['control']['zIndex']+0x3;

},'update':function(){

},'draw':function(){
for(var _0x2eba1a=0x0;
_0x2eba1a<ig['control']['planes']['length'];
_0x2eba1a++)ig['control']['planes'][_0x2eba1a]['drawTrajectory']();

}
}),EntityCover=ig['Entity']['extend']({
'coverImg':new ig['Image']('media/graphics/sprites/bgs/cover.png'),'init':function(_0x18733b,_0x38c54c,_0x27b2ce){
this['parent'](_0x18733b,_0x38c54c,_0x27b2ce),this['zIndex']=ig['control']['zIndex']+0x1f4;

},'update':function(){

},'draw':function(){
ig['ctx']['textAlign']='center',ig['ctx']['font']='50px\x20font',ig['ctx']['strokeStyle']='#FFFFFF',ig['ctx']['lineWidth']=0x6,ig['ua']['mobile']&&this['coverImg']['draw'](0x0,0x0),ig['ctx']['strokeText'](ig['control']['scoreText'],ig['game']['midX'],0x34),ig['ctx']['fillStyle']='#000000',ig['ctx']['fillText'](ig['control']['scoreText'],ig['game']['midX'],0x34);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.level-game')['requires']('game.entities.controls.game')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGame','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.ui.tutorial')['requires']('impact.entity')['defines'](function(){
EntityTutorial=ig['Entity']['extend']({
'images':[new ig['Image']('media/graphics/sprites/tutorial/1.png'),new ig['Image']('media/graphics/sprites/tutorial/2.png'),new ig['Image']('media/graphics/sprites/tutorial/3.png')],'tId':0x0,'clicked':!0x1,'init':function(_0x79bccb,_0x5a1fab,_0x5eaa1c){
this['parent'](_0x79bccb,_0x5a1fab,_0x5eaa1c),ig['game']['currentLayer']=ig['game']['layers']['popup'],this['zIndex']=ig['control']['zIndex']+0x1f4,this['offsetY']=-this['images'][0x0]['height']/0x2,this['textY']=0x64-this['offsetY'];

},'next':function(){
this['tId']==this['images']['length']-0x1?(ig['game']['currentLayer']=ig['game']['layers']['base'],this['plane']['hand']['show']=!0x0,this['kill']()):this['tId']++;

},'update':function(){
ig['input']['pressed']('click')&&this['next']();

},'draw':function(){
ig['ctx']['save'](),ig['ctx']['fillStyle']='rgba(0,0,0,0.5)',ig['ctx']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['ctx']['translate'](ig['game']['midX'],ig['game']['midY']);
var _0x2accf3=this['images'][this['tId']];
_0x2accf3['draw'](-_0x2accf3['width']/0x2,this['offsetY']),ig['ctx']['fillStyle']='#FFFFFF',ig['ctx']['textAlign']='center',ig['ctx']['font']='58px\x20font',ig['ctx']['strokeStyle']='#000563',ig['ctx']['lineWidth']=0x6,ig['ctx']['lineJoin']='round',ig['ctx']['strokeText'](_STRINGS['Game']['TapToContinue'],0x0,this['textY']),ig['ctx']['fillText'](_STRINGS['Game']['TapToContinue'],0x0,this['textY']),ig['ctx']['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controls.tutorial')['requires']('game.entities.objects.plane','game.entities.objects.landing','game.entities.ui.tutorial','game.entities.controls.game','game.entities.ui.popup-pause')['defines'](function(){
EntityTutorialControl=ig['Entity']['extend']({
'bg':new ig['Image']('media/graphics/sprites/bgs/bg1.png'),'score':0x0,'spawnConfig':{
'minDist':0xb4,'lastPos':{
'x':-0x64,'y':-0x64
}
},'init':function(_0x4bdb75,_0x4287b0,_0x314c68){
this['parent'](_0x4bdb75,_0x4287b0,_0x314c68),ig['control']=this,this['scoreText']=_STRINGS['Game']['Landed']+this['score'],ig['game']['save']('tutorial',!0x1),_0x4bdb75=ig['ua']['mobile']?0x3c:0x0,this['border']={
'left':_0x4bdb75,'right':ig['system']['width']-_0x4bdb75,'top':_0x4bdb75,'bottom':ig['system']['height']-_0x4bdb75
},_0x4bdb75=0x3c,this['planeBorder']={
'left':_0x4bdb75,'right':ig['system']['width']-_0x4bdb75,'top':_0x4bdb75,'bottom':ig['system']['height']-_0x4bdb75
},this['generateMap'](),this['timer']=new ig['Timer'](1.5),this['firstPlane']=!0x0,ig['game']['spawnEntity'](EntityButtonPause,ig['system']['width']-0x41,0xc),ig['game']['spawnEntity'](EntityTrajectoryLines,0x0,0x0),ig['game']['spawnEntity'](EntityCover,0x0,0x0),this['tutorial']=ig['game']['spawnEntity'](EntityTutorial,0x0,0x0,{
'plane':this['plane']
}),ig['game']['sortEntitiesDeferred']();

},'generateMap':function(){
this['landing']=ig['game']['spawnEntity'](EntityLanding,0x3b9,0x1ef,{
'angle':ig['util']['toRad'](0x14),'landingType':0x2
}),this['planes']=[],this['plane']=ig['game']['spawnEntity'](EntityTutorialPlane,0x0,0x0),this['planes']['push'](this['plane']);

},'addScore':function(_0x19ad94){
this['score']+=_0x19ad94,this['scoreText']=_STRINGS['Game']['Landed']+this['score'];

},'checkLanding':function(){
this['landing']['allowLanding']()&&(this['plane']['trajectory']['push'](this['landing']['landingPos']['x'],this['landing']['landingPos']['y']),this['plane']['completeTrajectory']());

},'update':function(){
ig['currentPlane']&&ig['input']['released']('click')&&ig['currentPlane']['completeTrajectory']();

},'draw':function(){
this['bg']['draw'](0x0,0x0);

}
}),EntityTutorialPlane=EntityPlane['extend']({
'imgHand':new ig['Image']('media/graphics/sprites/ui/hand.png'),'isDone':!0x1,'init':function(_0x550486,_0x157200,_0x4347a3){
this['parent'](_0x550486,_0x157200,_0x4347a3),this['pos']['x']=0x15e,this['pos']['y']=0x190,this['speed']=0x82,this['angle']=this['targetAngle']=ig['util']['halfPi'],this['warningSign']=!0x1,this['hand']={
'show':!0x1,'id':0x0,'image':this['imgHand'],'moving':!0x0,'centerX':0x1d1,'centerY':0x6c7,'minA':0.525*-Math['PI'],'maxA':0.42*-Math['PI'],'x':this['pos']['x'],'y':this['pos']['y'],'r':0x542,'r2':0x538,'rspeed':Math['PI']/0xa,'da':Math['PI']/0xb4
},this['hand']['angle']=this['hand']['minA'];

},'updateTrajectory':function(){
var _0x4a7205=ig['game']['io']['getClickPos'](),_0x4a7205=!this['containsPointer'](_0x4a7205);
0x0===this['trajectory']['length']?this['trajectory']['push'](this['pos']['x']+0x1e,this['pos']['y']):_0x4a7205&&this['addCoordinate'](ig['game']['io']['getClickPos'](),0x1);

},'completeTrajectory':function(){
ig['currentPlane']=!0x1,this['alphaDash']=0.98,this['landingAllowed']?(this['flyTo'](this['trajectory'][0x0],this['trajectory'][0x1]),this['hand']['show']=!0x1,this['isDone']=!0x0):this['alphaLine']=0.56;

},'handleInput':function(){
this['isDone']||this['parent']();

},'kill':function(){
this['parent'](),ig['game']['spawnEntity'](EntityTutorialOver,0x0,0x0);

},'draw':function(){
if(this['hand']['show']){
var _0x466482=ig['ctx'];
_0x466482['save'](),_0x466482['beginPath'](),_0x466482['arc'](this['hand']['centerX'],this['hand']['centerY'],this['hand']['r2'],this['hand']['minA'],this['hand']['angle']+this['hand']['da']),_0x466482['strokeStyle']='#FFF',_0x466482['lineWidth']=0x3,_0x466482['stroke'](),_0x466482['lineWidth']=0x8,_0x466482['setLineDash']([0x19,0xf]),_0x466482['stroke'](),_0x466482['restore']();

}this['parent'](),this['hand']['show']&&this['hand']['image']['draw'](this['hand']['x'],this['hand']['y']);

},'update':function(){
ig['game']['currentLayer']==ig['game']['layers']['base']&&(this['parent'](),this['hand']['show']&&this['hand']['moving']&&(this['hand']['angle']+=this['hand']['rspeed']*ig['system']['tick'],this['hand']['x']=this['hand']['centerX']+this['hand']['r']*Math['cos'](this['hand']['angle']),this['hand']['y']=this['hand']['centerY']+this['hand']['r']*Math['sin'](this['hand']['angle']),this['hand']['angle']>=this['hand']['maxA']&&(this['hand']['moving']=!0x1,setTimeout(function(){
this['hand']['angle']=this['hand']['minA'],this['hand']['moving']=!0x0;

}['bind'](this),0x2bc))));

}
}),EntityTutorialOver=EntityPopupOver['extend']({
'addButtons':function(){
this['title']=_STRINGS['Game']['Complete'];
var _0x2f8b53=this['zIndex']+0x1;
this['entities']['push'](ig['game']['spawnEntity'](EntityButtonReplay,0x0,0x0,{
'popup':this,'zIndex':_0x2f8b53,'dx':-0xac,'dy':this['halfSize']['y']-0xab
})),this['entities']['push'](ig['game']['spawnEntity'](EntityButtonResume,0x0,0x0,{
'popup':this,'zIndex':_0x2f8b53,'dx':0x32,'dy':this['halfSize']['y']-0xab
}));

},'checkHighScore':function(){
this['score']=this['best']=ig['control']['score'],this['text2']=_STRINGS['Game']['Best'];

},'checkUnlockingMap':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.level-tutorial')['requires']('game.entities.controls.tutorial')['defines'](function(){
LevelTutorial={
'entities':[{
'type':'EntityTutorialControl','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','game.plugin','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.level-home','game.levels.level-select','game.levels.level-game','game.levels.level-tutorial')['defines'](function(){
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
'name':'MJS-Air-Traffic-Control','version':'1.0.5','frameworkVersion':'1.1.1','sessionData':{

},'io':null,'paused':![],'tweens':null,'level':0x0,'init':function(){
ig['ctx']=ig['system']['context'],this['midX']=ig['system']['width']/0x2,this['midY']=ig['system']['height']/0x2,this['currentLayer']=this['layers']['base'],this['unlockScores']=[0x0,0x14,0x28,0x3c,0x50],this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager']();
var _0x5e8e5b=ig['game']['load']('maps');
this['skipCheckingUnlock']=!![];
for(var _0x51b7ba=0x1,_0x1f16cf=_0x5e8e5b['length'];
_0x51b7ba<_0x1f16cf;
_0x51b7ba++){
if(_0x5e8e5b[_0x51b7ba]===0x0){
this['skipCheckingUnlock']=![];
break;

}
}var _0x5a8651=ig['game']['load']('bgm');
if(!_0x5a8651)ig['soundHandler']['muteBGM']();
var _0x4d4733=ig['game']['load']('sfx');
if(!_0x4d4733)ig['soundHandler']['muteSFX']();
this['finalize']();

},'initData':function(){
return this['sessionData']={
'sfx':!![],'bgm':!![],'map':0x0,'maps':[0x1,0x0,0x0,0x0,0x0],'tutorial':!![],'scores':[0x0,0x0,0x0,0x0,0x0]
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x35fe09=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x35fe09,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x35fe09);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x23ad84){
console['log'](_0x23ad84);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats'](),this['director']=new ig['Director'](this,[LevelOpening,LevelHome,LevelSelect,LevelGame,LevelTutorial]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x62eb83){
console['log'](_0x62eb83),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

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

},'showOverlay':function(_0x1c02fb){
for(i=0x0;
i<_0x1c02fb['length'];
i++){
if($('#'+_0x1c02fb[i]))$('#'+_0x1c02fb[i])['show']();
if(document['getElementById'](_0x1c02fb[i]))document['getElementById'](_0x1c02fb[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x1585ba){
for(i=0x0;
i<_0x1585ba['length'];
i++){
if($('#'+_0x1585ba[i]))$('#'+_0x1585ba[i])['hide']();
if(document['getElementById'](_0x1585ba[i]))document['getElementById'](_0x1585ba[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x14fb08=0x0;
_0x14fb08<this['entities']['length'];
_0x14fb08++){
this['entities'][_0x14fb08]['ignorePause']&&this['entities'][_0x14fb08]['update']();

}
},'checkWhilePaused':function(){
var _0x12a0fc={

};
for(var _0x402b68=0x0;
_0x402b68<this['entities']['length'];
_0x402b68++){
var _0x2d527=this['entities'][_0x402b68];
if(_0x2d527['ignorePause']){
if(_0x2d527['type']==ig['Entity']['TYPE']['NONE']&&_0x2d527['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x2d527['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x5670a0={

},_0xb192f8=Math['floor'](_0x2d527['pos']['x']/this['cellSize']),_0x4b6cb0=Math['floor'](_0x2d527['pos']['y']/this['cellSize']),_0x588496=Math['floor']((_0x2d527['pos']['x']+_0x2d527['size']['x'])/this['cellSize'])+0x1,_0x170eb7=Math['floor']((_0x2d527['pos']['y']+_0x2d527['size']['y'])/this['cellSize'])+0x1;
for(var _0x99e829=_0xb192f8;
_0x99e829<_0x588496;
_0x99e829++){
for(var _0x4f2c9b=_0x4b6cb0;
_0x4f2c9b<_0x170eb7;
_0x4f2c9b++){
if(!_0x12a0fc[_0x99e829])_0x12a0fc[_0x99e829]={

},_0x12a0fc[_0x99e829][_0x4f2c9b]=[_0x2d527];
else{
if(!_0x12a0fc[_0x99e829][_0x4f2c9b])_0x12a0fc[_0x99e829][_0x4f2c9b]=[_0x2d527];
else{
var _0xe9cd83=_0x12a0fc[_0x99e829][_0x4f2c9b];
for(var _0x4e8b2a=0x0;
_0x4e8b2a<_0xe9cd83['length'];
_0x4e8b2a++){
_0x2d527['touches'](_0xe9cd83[_0x4e8b2a])&&!_0x5670a0[_0xe9cd83[_0x4e8b2a]['id']]&&(_0x5670a0[_0xe9cd83[_0x4e8b2a]['id']]=!![],ig['Entity']['checkPair'](_0x2d527,_0xe9cd83[_0x4e8b2a]));

}_0xe9cd83['push'](_0x2d527);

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
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['$__']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x4d801f,_0x37de6e,_0x104299){
var _0x2600fa=_0x4d801f['canvas'];
_0x4d801f['clearRect'](0x0,0x0,_0x37de6e,_0x104299),_0x2600fa['style']['display']='none',_0x2600fa['offsetHeight'],_0x2600fa['style']['display']='inherit';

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
},'debugCL':function(_0x46bf0e){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x46bf0e)):(this['debug']['length']<0x32?this['debug']['push'](_0x46bf0e):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x46bf0e)),this['debugLine']++),console['log'](_0x46bf0e);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'drawVersion':function(){
if(typeof _SETTINGS['Versioning']!=='undefined'&&_SETTINGS['Versioning']!==null){
if(_SETTINGS['Versioning']['DrawVersion']){
var _0x57f540=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x57f540['save'](),_0x57f540['textBaseline']='bottom',_0x57f540['textAlign']='left',_0x57f540['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x57f540['fillStyle']=fillStyle||'#ffffff',_0x57f540['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x57f540['restore']();

}
}
}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x1e0dbe=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x1e0dbe,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x1e0dbe,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
