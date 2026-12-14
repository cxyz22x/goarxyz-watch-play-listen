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
'Offline':'AFK\x20EARNINGS','Hour':'hours','Minute':'minutes','Second':'seconds','Settings':'SETTINGS','Pause':'PAUSE','Score':'Cash','PerSecond':'per\x20second','Combo':'X\x20MULTIPLIER','Buy':'BUY','ShopLabel':'CASH','BuildingName':['Website','Artist','Forum','Social\x20Media','Video\x20Ads'],'UpgradeDesc':['NFT\x20Website\x20efficiency','NFT\x20Artist\x20productivity','Diskord\x20server\x20popularity','Twotter\x20account\x20popularity','Video\x20ads\x20efficiency'],'Producing':'\x20PRODUCING','Each':'Each\x20producing\x20','CurrentMultiplier':'Current\x20Multiplier\x20:','NextMultiplier':'Next\x20Multiplier\x20:','NextLevel':'Upgrade\x20Level\x20:','Multiplier':'Multiplier\x20x','Requirement':'Next\x20Upgrade\x20Requirement\x20:','Level':'Owned\x20','Lvl':'lvl','Upgrade':'\x20Upgrade','OfflineDesc':'You\x20have\x20been\x20away\x20for\x20:\x20','EarnedDesc':'You\x20earned\x20:\x20','OkayBtn':'OKAY','TutorialTap':'Tap\x20the\x20NFT\x20card\x20to\x20earn\x20cash!','TutorialCombo':['When\x20this\x20bar\x20is\x20full,','you\x27ll\x20get\x20extra\x20cash.'],'TutorialBuy':['Buy\x20upgrades\x20to\x20produce','NFTs\x20for\x20you\x20automatically.'],'TutorialUpgrade':['Don\x27t\x20forget\x20to\x20upgrade\x20your\x20tools','to\x20earn\x20more\x20cash!'],'TutorialGolden':['This\x20is\x20IT!\x20','This\x20HUUUGE\x20NFT\x20Card\x20will\x20yield\x20extra\x20cash!']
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
var _0x1e6ccb=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x2d27bb=_0x1e6ccb['MobileAdInGamePreroll'],_0x430324=_0x2d27bb+_0x1e6ccb['MobileAdInGamePreroll2'],_0x1e6ccb=_0x430324+_0x1e6ccb['MobileAdInGamePreroll3'],_0x2b2977=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2b2977),_0x2b2977<=_0x2d27bb?this['selectedOverlayName']='MobileAdInGamePreroll':_0x2b2977<=_0x430324?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x2b2977<=_0x1e6ccb&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x3e3945){
var _0x4920f3=_0x3e3945,_0x4589db=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x4920f3+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x4920f3--,0x0>_0x4920f3&&(clearInterval(_0x4589db),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x2b9e47=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x4e92df=_0x2b9e47['MobileAdInGameHeader'],_0x547012=_0x4e92df+_0x2b9e47['MobileAdInGameHeader2'],_0x2b9e47=_0x547012+_0x2b9e47['MobileAdInGameHeader3'],_0x1d98e7=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x1d98e7),_0x1d98e7<=_0x4e92df?this['selectedOverlayName']='MobileAdInGameHeader':_0x1d98e7<=_0x547012?this['selectedOverlayName']='MobileAdInGameHeader2':_0x1d98e7<=_0x2b9e47&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x370dc6){
var _0x42fe0d=setInterval(function(){
_0x370dc6--,0x0>_0x370dc6&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x42fe0d));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x48c901=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x121e1b=_0x48c901['MobileAdInGameFooter'],_0x4e23f6=_0x121e1b+_0x48c901['MobileAdInGameFooter2'],_0x48c901=_0x4e23f6+_0x48c901['MobileAdInGameFooter3'],_0x500a54=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x500a54),_0x500a54<=_0x121e1b?this['selectedOverlayName']='MobileAdInGameFooter':_0x500a54<=_0x4e23f6?this['selectedOverlayName']='MobileAdInGameFooter2':_0x500a54<=_0x48c901&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x4dcdd9){
var _0x2b6de6=setInterval(function(){
_0x4dcdd9--,0x0>_0x4dcdd9&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x2b6de6));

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
var _0x12985c=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x511018=_0x12985c['MobileAdInGameEnd'],_0x5135f6=_0x511018+_0x12985c['MobileAdInGameEnd2'],_0x12985c=_0x5135f6+_0x12985c['MobileAdInGameEnd3'],_0x1b437b=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x1b437b),_0x1b437b<=_0x511018?this['selectedOverlayName']='MobileAdInGameEnd':_0x1b437b<=_0x5135f6?this['selectedOverlayName']='MobileAdInGameEnd2':_0x1b437b<=_0x12985c&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x379867){
var _0x5b8674=_0x379867,_0x15ddb8=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x5b8674+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x5b8674--,0x0>_0x5b8674&&(clearInterval(_0x15ddb8),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x444696,_0x42c6d3){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x444696['document']?_0x42c6d3(_0x444696,!0x0):function(_0x36bf89){
if(!_0x36bf89['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x42c6d3(_0x36bf89);

}:_0x42c6d3(_0x444696);

}('undefined'!=typeof window?window:this,function(_0x3a88ac,_0x3416e7){
function _0x246471(_0x2b46bf,_0x4b8090){
_0x4b8090=_0x4b8090||_0x49a4c9;
var _0x112fa8=_0x4b8090['createElement']('script');
_0x112fa8['text']=_0x2b46bf,_0x4b8090['head']['appendChild'](_0x112fa8)['parentNode']['removeChild'](_0x112fa8);

}function _0x24472f(_0x50d64a){
var _0xa937e5=!!_0x50d64a&&'length'in _0x50d64a&&_0x50d64a['length'],_0x1c4d8d=_0x4d29db['type'](_0x50d64a);
return'function'!==_0x1c4d8d&&!_0x4d29db['isWindow'](_0x50d64a)&&('array'===_0x1c4d8d||0x0===_0xa937e5||'number'==typeof _0xa937e5&&0x0<_0xa937e5&&_0xa937e5-0x1 in _0x50d64a);

}function _0x140c6a(_0x4731e8,_0x26ac4c){
return _0x4731e8['nodeName']&&_0x4731e8['nodeName']['toLowerCase']()===_0x26ac4c['toLowerCase']();

}function _0x27551d(_0x3cf3ab,_0x884696,_0x36aeeb){
return _0x4d29db['isFunction'](_0x884696)?_0x4d29db['grep'](_0x3cf3ab,function(_0x54d8a2,_0x439387){
return!!_0x884696['call'](_0x54d8a2,_0x439387,_0x54d8a2)!==_0x36aeeb;

}):_0x884696['nodeType']?_0x4d29db['grep'](_0x3cf3ab,function(_0x53befe){
return _0x53befe===_0x884696!==_0x36aeeb;

}):'string'!=typeof _0x884696?_0x4d29db['grep'](_0x3cf3ab,function(_0x1c3cf2){
return-0x1<_0x220490['call'](_0x884696,_0x1c3cf2)!==_0x36aeeb;

}):_0x38a741['test'](_0x884696)?_0x4d29db['filter'](_0x884696,_0x3cf3ab,_0x36aeeb):(_0x884696=_0x4d29db['filter'](_0x884696,_0x3cf3ab),_0x4d29db['grep'](_0x3cf3ab,function(_0x1b29ae){
return-0x1<_0x220490['call'](_0x884696,_0x1b29ae)!==_0x36aeeb&&0x1===_0x1b29ae['nodeType'];

}));

}function _0x534076(_0x486e48,_0x526e85){
for(;
(_0x486e48=_0x486e48[_0x526e85])&&0x1!==_0x486e48['nodeType'];
);
return _0x486e48;

}function _0x5ba0f6(_0x4a26d2){
return _0x4a26d2;

}function _0x594d18(_0x162abe){
throw _0x162abe;

}function _0x5c27d2(_0x115441,_0x1039b8,_0x18796b,_0x1b6c32){
var _0x455575;
try{
_0x115441&&_0x4d29db['isFunction'](_0x455575=_0x115441['promise'])?_0x455575['call'](_0x115441)['done'](_0x1039b8)['fail'](_0x18796b):_0x115441&&_0x4d29db['isFunction'](_0x455575=_0x115441['then'])?_0x455575['call'](_0x115441,_0x1039b8,_0x18796b):_0x1039b8['apply'](void 0x0,[_0x115441]['slice'](_0x1b6c32));

}catch(_0x44fdb5){
_0x18796b['apply'](void 0x0,[_0x44fdb5]);

}
}function _0x2e8363(){
_0x49a4c9['removeEventListener']('DOMContentLoaded',_0x2e8363),_0x3a88ac['removeEventListener']('load',_0x2e8363),_0x4d29db['ready']();

}function _0xc29d3d(){
this['expando']=_0x4d29db['expando']+_0xc29d3d['uid']++;

}function _0x13576f(_0x3ce457,_0x5c2a8b,_0x35d27a){
var _0x7b965e;
if(void 0x0===_0x35d27a&&0x1===_0x3ce457['nodeType']){
if(_0x7b965e='data-'+_0x5c2a8b['replace'](_0x3a2764,'-$&')['toLowerCase'](),_0x35d27a=_0x3ce457['getAttribute'](_0x7b965e),'string'==typeof _0x35d27a){
try{
_0x35d27a='true'===_0x35d27a||'false'!==_0x35d27a&&('null'===_0x35d27a?null:_0x35d27a===+_0x35d27a+''?+_0x35d27a:_0xe12519['test'](_0x35d27a)?JSON['parse'](_0x35d27a):_0x35d27a);

}catch(_0x20983e){

}_0x4dc6fe['set'](_0x3ce457,_0x5c2a8b,_0x35d27a);

}else _0x35d27a=void 0x0;

}return _0x35d27a;

}function _0x1c7280(_0xb6304b,_0x5ca7c6,_0x134dfb,_0x2ee01a){
var _0x167496,_0x3d3a8c=0x1,_0x20e914=0x14,_0x574177=_0x2ee01a?function(){
return _0x2ee01a['cur']();

}:function(){
return _0x4d29db['css'](_0xb6304b,_0x5ca7c6,'');

},_0x10cf7f=_0x574177(),_0x2dd264=_0x134dfb&&_0x134dfb[0x3]||(_0x4d29db['cssNumber'][_0x5ca7c6]?'':'px'),_0xc3c7c0=(_0x4d29db['cssNumber'][_0x5ca7c6]||'px'!==_0x2dd264&&+_0x10cf7f)&&_0x24fe1a['exec'](_0x4d29db['css'](_0xb6304b,_0x5ca7c6));
if(_0xc3c7c0&&_0xc3c7c0[0x3]!==_0x2dd264){
_0x2dd264=_0x2dd264||_0xc3c7c0[0x3],_0x134dfb=_0x134dfb||[],_0xc3c7c0=+_0x10cf7f||0x1;
do _0x3d3a8c=_0x3d3a8c||'.5',_0xc3c7c0/=_0x3d3a8c,_0x4d29db['style'](_0xb6304b,_0x5ca7c6,_0xc3c7c0+_0x2dd264);
while(_0x3d3a8c!==(_0x3d3a8c=_0x574177()/_0x10cf7f)&&0x1!==_0x3d3a8c&&--_0x20e914);

}return _0x134dfb&&(_0xc3c7c0=+_0xc3c7c0||+_0x10cf7f||0x0,_0x167496=_0x134dfb[0x1]?_0xc3c7c0+(_0x134dfb[0x1]+0x1)*_0x134dfb[0x2]:+_0x134dfb[0x2],_0x2ee01a&&(_0x2ee01a['unit']=_0x2dd264,_0x2ee01a['start']=_0xc3c7c0,_0x2ee01a['end']=_0x167496)),_0x167496;

}function _0x446907(_0x3fdde9,_0x4924fb){
for(var _0x56fb16,_0x17febe,_0x4bd94b=[],_0x357985=0x0,_0x3b6ae9=_0x3fdde9['length'];
_0x357985<_0x3b6ae9;
_0x357985++)if(_0x17febe=_0x3fdde9[_0x357985],_0x17febe['style']){
if(_0x56fb16=_0x17febe['style']['display'],_0x4924fb){
if('none'===_0x56fb16&&(_0x4bd94b[_0x357985]=_0x4bdcef['get'](_0x17febe,'display')||null,_0x4bd94b[_0x357985]||(_0x17febe['style']['display']='')),''===_0x17febe['style']['display']&&_0x5b0bee(_0x17febe)){
_0x56fb16=_0x4bd94b;
var _0x3716d1=_0x357985,_0x2531ec,_0x13041e=void 0x0;
_0x2531ec=_0x17febe['ownerDocument'];
var _0x280986=_0x17febe['nodeName'];
_0x2531ec=(_0x17febe=_0x25ad6a[_0x280986])?_0x17febe:(_0x13041e=_0x2531ec['body']['appendChild'](_0x2531ec['createElement'](_0x280986)),_0x17febe=_0x4d29db['css'](_0x13041e,'display'),_0x13041e['parentNode']['removeChild'](_0x13041e),'none'===_0x17febe&&(_0x17febe='block'),_0x25ad6a[_0x280986]=_0x17febe,_0x17febe),_0x56fb16[_0x3716d1]=_0x2531ec;

}
}else'none'!==_0x56fb16&&(_0x4bd94b[_0x357985]='none',_0x4bdcef['set'](_0x17febe,'display',_0x56fb16));

}for(_0x357985=0x0;
_0x357985<_0x3b6ae9;
_0x357985++)null!=_0x4bd94b[_0x357985]&&(_0x3fdde9[_0x357985]['style']['display']=_0x4bd94b[_0x357985]);
return _0x3fdde9;

}function _0x46df8e(_0x464892,_0xea23d2){
var _0x155f38;
return _0x155f38='undefined'!=typeof _0x464892['getElementsByTagName']?_0x464892['getElementsByTagName'](_0xea23d2||'*'):'undefined'!=typeof _0x464892['querySelectorAll']?_0x464892['querySelectorAll'](_0xea23d2||'*'):[],void 0x0===_0xea23d2||_0xea23d2&&_0x140c6a(_0x464892,_0xea23d2)?_0x4d29db['merge']([_0x464892],_0x155f38):_0x155f38;

}function _0x122fb5(_0x23c013,_0x4fef8c){
for(var _0x2dceb4=0x0,_0x5c6338=_0x23c013['length'];
_0x2dceb4<_0x5c6338;
_0x2dceb4++)_0x4bdcef['set'](_0x23c013[_0x2dceb4],'globalEval',!_0x4fef8c||_0x4bdcef['get'](_0x4fef8c[_0x2dceb4],'globalEval'));

}function _0x93c2d9(_0x5d3220,_0x42de69,_0x16b91f,_0x2ffa8f,_0x5e67fa){
for(var _0x29bcdb,_0x567e04,_0x20c99b,_0x4d73ba,_0xf1045f=_0x42de69['createDocumentFragment'](),_0x346c5a=[],_0x4fe5b6=0x0,_0x3a4dd6=_0x5d3220['length'];
_0x4fe5b6<_0x3a4dd6;
_0x4fe5b6++)if(_0x29bcdb=_0x5d3220[_0x4fe5b6],_0x29bcdb||0x0===_0x29bcdb){
if('object'===_0x4d29db['type'](_0x29bcdb))_0x4d29db['merge'](_0x346c5a,_0x29bcdb['nodeType']?[_0x29bcdb]:_0x29bcdb);
else{
if(_0x43b0b0['test'](_0x29bcdb)){
_0x567e04=_0x567e04||_0xf1045f['appendChild'](_0x42de69['createElement']('div')),_0x20c99b=(_0xab9ffa['exec'](_0x29bcdb)||['',''])[0x1]['toLowerCase'](),_0x20c99b=_0x2cc170[_0x20c99b]||_0x2cc170['_default'],_0x567e04['innerHTML']=_0x20c99b[0x1]+_0x4d29db['htmlPrefilter'](_0x29bcdb)+_0x20c99b[0x2];
for(_0x20c99b=_0x20c99b[0x0];
_0x20c99b--;
)_0x567e04=_0x567e04['lastChild'];
_0x4d29db['merge'](_0x346c5a,_0x567e04['childNodes']),_0x567e04=_0xf1045f['firstChild'],_0x567e04['textContent']='';

}else _0x346c5a['push'](_0x42de69['createTextNode'](_0x29bcdb));

}
}_0xf1045f['textContent']='';
for(_0x4fe5b6=0x0;
_0x29bcdb=_0x346c5a[_0x4fe5b6++];
)if(_0x2ffa8f&&-0x1<_0x4d29db['inArray'](_0x29bcdb,_0x2ffa8f))_0x5e67fa&&_0x5e67fa['push'](_0x29bcdb);
else{
if(_0x4d73ba=_0x4d29db['contains'](_0x29bcdb['ownerDocument'],_0x29bcdb),_0x567e04=_0x46df8e(_0xf1045f['appendChild'](_0x29bcdb),'script'),_0x4d73ba&&_0x122fb5(_0x567e04),_0x16b91f){
for(_0x20c99b=0x0;
_0x29bcdb=_0x567e04[_0x20c99b++];
)_0x265044['test'](_0x29bcdb['type']||'')&&_0x16b91f['push'](_0x29bcdb);

}
}return _0xf1045f;

}function _0x1437c7(){
return!0x0;

}function _0x4a274a(){
return!0x1;

}function _0x2f3fcb(){
try{
return _0x49a4c9['activeElement'];

}catch(_0x4c40f1){

}
}function _0x3b06a2(_0x32e434,_0x3a7821,_0x19e3b8,_0x53becd,_0x279d25,_0x24efff){
var _0x94751f,_0x244c30;
if('object'==typeof _0x3a7821){
'string'!=typeof _0x19e3b8&&(_0x53becd=_0x53becd||_0x19e3b8,_0x19e3b8=void 0x0);
for(_0x244c30 in _0x3a7821)_0x3b06a2(_0x32e434,_0x244c30,_0x19e3b8,_0x53becd,_0x3a7821[_0x244c30],_0x24efff);
return _0x32e434;

}if(null==_0x53becd&&null==_0x279d25?(_0x279d25=_0x19e3b8,_0x53becd=_0x19e3b8=void 0x0):null==_0x279d25&&('string'==typeof _0x19e3b8?(_0x279d25=_0x53becd,_0x53becd=void 0x0):(_0x279d25=_0x53becd,_0x53becd=_0x19e3b8,_0x19e3b8=void 0x0)),!0x1===_0x279d25)_0x279d25=_0x4a274a;
else{
if(!_0x279d25)return _0x32e434;

}return 0x1===_0x24efff&&(_0x94751f=_0x279d25,_0x279d25=function(_0x3bfffc){
return _0x4d29db()['off'](_0x3bfffc),_0x94751f['apply'](this,arguments);

},_0x279d25['guid']=_0x94751f['guid']||(_0x94751f['guid']=_0x4d29db['guid']++)),_0x32e434['each'](function(){
_0x4d29db['event']['add'](this,_0x3a7821,_0x279d25,_0x53becd,_0x19e3b8);

});

}function _0x2eb202(_0x3fc519,_0x4679a9){
return _0x140c6a(_0x3fc519,'table')&&_0x140c6a(0xb!==_0x4679a9['nodeType']?_0x4679a9:_0x4679a9['firstChild'],'tr')?_0x4d29db('>tbody',_0x3fc519)[0x0]||_0x3fc519:_0x3fc519;

}function _0x1e9d1e(_0x129a7e){
return _0x129a7e['type']=(null!==_0x129a7e['getAttribute']('type'))+'/'+_0x129a7e['type'],_0x129a7e;

}function _0x310b20(_0x4d341f){
var _0xf96cd0=_0x1c4f78['exec'](_0x4d341f['type']);
return _0xf96cd0?_0x4d341f['type']=_0xf96cd0[0x1]:_0x4d341f['removeAttribute']('type'),_0x4d341f;

}function _0x43d557(_0x4c18b3,_0x341c69){
var _0x34362b,_0x2dbf31,_0x4bf09d,_0x186e6d,_0x5e4bc1,_0x6c445b;
if(0x1===_0x341c69['nodeType']){
if(_0x4bdcef['hasData'](_0x4c18b3)&&(_0x34362b=_0x4bdcef['access'](_0x4c18b3),_0x2dbf31=_0x4bdcef['set'](_0x341c69,_0x34362b),_0x6c445b=_0x34362b['events']))for(_0x4bf09d in(delete _0x2dbf31['handle'],_0x2dbf31['events']={

},_0x6c445b)){
_0x34362b=0x0;
for(_0x2dbf31=_0x6c445b[_0x4bf09d]['length'];
_0x34362b<_0x2dbf31;
_0x34362b++)_0x4d29db['event']['add'](_0x341c69,_0x4bf09d,_0x6c445b[_0x4bf09d][_0x34362b]);

}_0x4dc6fe['hasData'](_0x4c18b3)&&(_0x186e6d=_0x4dc6fe['access'](_0x4c18b3),_0x5e4bc1=_0x4d29db['extend']({

},_0x186e6d),_0x4dc6fe['set'](_0x341c69,_0x5e4bc1));

}
}function _0x1a7e78(_0x9ad141,_0x389f1e,_0x2fe5e5,_0x17c09b){
_0x389f1e=_0x5120ec['apply']([],_0x389f1e);
var _0x20e279,_0x43ad71,_0x4b1632,_0x50f436,_0x55b867=0x0,_0x104da3=_0x9ad141['length'],_0x1da88e=_0x104da3-0x1,_0x555470=_0x389f1e[0x0],_0x1e6a65=_0x4d29db['isFunction'](_0x555470);
if(_0x1e6a65||0x1<_0x104da3&&'string'==typeof _0x555470&&!_0x568b83['checkClone']&&_0x5432c9['test'](_0x555470))return _0x9ad141['each'](function(_0x132da7){
var _0x2b3219=_0x9ad141['eq'](_0x132da7);
_0x1e6a65&&(_0x389f1e[0x0]=_0x555470['call'](this,_0x132da7,_0x2b3219['html']())),_0x1a7e78(_0x2b3219,_0x389f1e,_0x2fe5e5,_0x17c09b);

});
if(_0x104da3&&(_0x20e279=_0x93c2d9(_0x389f1e,_0x9ad141[0x0]['ownerDocument'],!0x1,_0x9ad141,_0x17c09b),_0x43ad71=_0x20e279['firstChild'],0x1===_0x20e279['childNodes']['length']&&(_0x20e279=_0x43ad71),_0x43ad71||_0x17c09b)){
_0x43ad71=_0x4d29db['map'](_0x46df8e(_0x20e279,'script'),_0x1e9d1e);
for(_0x4b1632=_0x43ad71['length'];
_0x55b867<_0x104da3;
_0x55b867++)_0x50f436=_0x20e279,_0x55b867!==_0x1da88e&&(_0x50f436=_0x4d29db['clone'](_0x50f436,!0x0,!0x0),_0x4b1632&&_0x4d29db['merge'](_0x43ad71,_0x46df8e(_0x50f436,'script'))),_0x2fe5e5['call'](_0x9ad141[_0x55b867],_0x50f436,_0x55b867);
if(_0x4b1632){
_0x20e279=_0x43ad71[_0x43ad71['length']-0x1]['ownerDocument'],_0x4d29db['map'](_0x43ad71,_0x310b20);
for(_0x55b867=0x0;
_0x55b867<_0x4b1632;
_0x55b867++)_0x50f436=_0x43ad71[_0x55b867],_0x265044['test'](_0x50f436['type']||'')&&!_0x4bdcef['access'](_0x50f436,'globalEval')&&_0x4d29db['contains'](_0x20e279,_0x50f436)&&(_0x50f436['src']?_0x4d29db['_evalUrl']&&_0x4d29db['_evalUrl'](_0x50f436['src']):_0x246471(_0x50f436['textContent']['replace'](_0x164ecb,''),_0x20e279));

}
}return _0x9ad141;

}function _0x55b951(_0x42a3fa,_0x2108c5,_0xd1c45){
for(var _0x429587=_0x2108c5?_0x4d29db['filter'](_0x2108c5,_0x42a3fa):_0x42a3fa,_0x20b343=0x0;
null!=(_0x2108c5=_0x429587[_0x20b343]);
_0x20b343++)_0xd1c45||0x1!==_0x2108c5['nodeType']||_0x4d29db['cleanData'](_0x46df8e(_0x2108c5)),_0x2108c5['parentNode']&&(_0xd1c45&&_0x4d29db['contains'](_0x2108c5['ownerDocument'],_0x2108c5)&&_0x122fb5(_0x46df8e(_0x2108c5,'script')),_0x2108c5['parentNode']['removeChild'](_0x2108c5));
return _0x42a3fa;

}function _0x4e3897(_0x44310b,_0x193b87,_0x411ddf){
var _0x1144d9,_0x595efe,_0x35396b,_0x374305,_0x190360=_0x44310b['style'];
return _0x411ddf=_0x411ddf||_0x3a9d24(_0x44310b),_0x411ddf&&(_0x374305=_0x411ddf['getPropertyValue'](_0x193b87)||_0x411ddf[_0x193b87],''!==_0x374305||_0x4d29db['contains'](_0x44310b['ownerDocument'],_0x44310b)||(_0x374305=_0x4d29db['style'](_0x44310b,_0x193b87)),!_0x568b83['pixelMarginRight']()&&_0x250970['test'](_0x374305)&&_0x4c2020['test'](_0x193b87)&&(_0x1144d9=_0x190360['width'],_0x595efe=_0x190360['minWidth'],_0x35396b=_0x190360['maxWidth'],_0x190360['minWidth']=_0x190360['maxWidth']=_0x190360['width']=_0x374305,_0x374305=_0x411ddf['width'],_0x190360['width']=_0x1144d9,_0x190360['minWidth']=_0x595efe,_0x190360['maxWidth']=_0x35396b)),void 0x0!==_0x374305?_0x374305+'':_0x374305;

}function _0x6db2d0(_0x441920,_0xe64583){
return{
'get':function(){
return _0x441920()?void delete this['get']:(this['get']=_0xe64583)['apply'](this,arguments);

}
};

}function _0x4863ab(_0x585fe8){
var _0x292ae3=_0x4d29db['cssProps'][_0x585fe8];
if(!_0x292ae3){
var _0x292ae3=_0x4d29db['cssProps'],_0x2c8381;
_0x2526d0:if(_0x2c8381=_0x585fe8,!(_0x2c8381 in _0x128f4f)){
for(var _0x53c6c1=_0x2c8381[0x0]['toUpperCase']()+_0x2c8381['slice'](0x1),_0x331e6f=_0xd8b9a7['length'];
_0x331e6f--;
)if(_0x2c8381=_0xd8b9a7[_0x331e6f]+_0x53c6c1,_0x2c8381 in _0x128f4f)break _0x2526d0;
_0x2c8381=void 0x0;

}_0x292ae3=_0x292ae3[_0x585fe8]=_0x2c8381||_0x585fe8;

}return _0x292ae3;

}function _0x30f3eb(_0x14ea86,_0x1fd3c6,_0x18418f){
return(_0x14ea86=_0x24fe1a['exec'](_0x1fd3c6))?Math['max'](0x0,_0x14ea86[0x2]-(_0x18418f||0x0))+(_0x14ea86[0x3]||'px'):_0x1fd3c6;

}function _0x591fe5(_0x26d714,_0x4b9053,_0xdd0928,_0x2e02d6,_0x28819b){
var _0x4708ed=0x0;
for(_0x4b9053=_0xdd0928===(_0x2e02d6?'border':'content')?0x4:'width'===_0x4b9053?0x1:0x0;
0x4>_0x4b9053;
_0x4b9053+=0x2)'margin'===_0xdd0928&&(_0x4708ed+=_0x4d29db['css'](_0x26d714,_0xdd0928+_0x138cd9[_0x4b9053],!0x0,_0x28819b)),_0x2e02d6?('content'===_0xdd0928&&(_0x4708ed-=_0x4d29db['css'](_0x26d714,'padding'+_0x138cd9[_0x4b9053],!0x0,_0x28819b)),'margin'!==_0xdd0928&&(_0x4708ed-=_0x4d29db['css'](_0x26d714,'border'+_0x138cd9[_0x4b9053]+'Width',!0x0,_0x28819b))):(_0x4708ed+=_0x4d29db['css'](_0x26d714,'padding'+_0x138cd9[_0x4b9053],!0x0,_0x28819b),'padding'!==_0xdd0928&&(_0x4708ed+=_0x4d29db['css'](_0x26d714,'border'+_0x138cd9[_0x4b9053]+'Width',!0x0,_0x28819b)));
return _0x4708ed;

}function _0x3b75b7(_0x4e0aa9,_0x4e7120,_0x12fe81){
var _0x226d1a,_0x30a736=_0x3a9d24(_0x4e0aa9),_0x23836c=_0x4e3897(_0x4e0aa9,_0x4e7120,_0x30a736),_0x135b51='border-box'===_0x4d29db['css'](_0x4e0aa9,'boxSizing',!0x1,_0x30a736);
return _0x250970['test'](_0x23836c)?_0x23836c:(_0x226d1a=_0x135b51&&(_0x568b83['boxSizingReliable']()||_0x23836c===_0x4e0aa9['style'][_0x4e7120]),'auto'===_0x23836c&&(_0x23836c=_0x4e0aa9['offset'+_0x4e7120[0x0]['toUpperCase']()+_0x4e7120['slice'](0x1)]),_0x23836c=parseFloat(_0x23836c)||0x0,_0x23836c+_0x591fe5(_0x4e0aa9,_0x4e7120,_0x12fe81||(_0x135b51?'border':'content'),_0x226d1a,_0x30a736)+'px');

}function _0x14d7c6(_0x405ca7,_0x25272e,_0x5929be,_0x4e26c9,_0x2f2a00){
return new _0x14d7c6['prototype']['init'](_0x405ca7,_0x25272e,_0x5929be,_0x4e26c9,_0x2f2a00);

}function _0x28933f(){
_0x477c44&&(!0x1===_0x49a4c9['hidden']&&_0x3a88ac['requestAnimationFrame']?_0x3a88ac['requestAnimationFrame'](_0x28933f):_0x3a88ac['setTimeout'](_0x28933f,_0x4d29db['fx']['interval']),_0x4d29db['fx']['tick']());

}function _0x192ae8(){
return _0x3a88ac['setTimeout'](function(){
_0xd3ef9f=void 0x0;

}),_0xd3ef9f=_0x4d29db['now']();

}function _0x497bc8(_0x3c2301,_0x29631d){
var _0x723a59,_0x5d71f9=0x0,_0x19d072={
'height':_0x3c2301
};
for(_0x29631d=_0x29631d?0x1:0x0;
0x4>_0x5d71f9;
_0x5d71f9+=0x2-_0x29631d)_0x723a59=_0x138cd9[_0x5d71f9],_0x19d072['margin'+_0x723a59]=_0x19d072['padding'+_0x723a59]=_0x3c2301;
return _0x29631d&&(_0x19d072['opacity']=_0x19d072['width']=_0x3c2301),_0x19d072;

}function _0x4f7c74(_0x152c4c,_0x331d13,_0x1670b0){
for(var _0x33d145,_0x4810a6=(_0x824279['tweeners'][_0x331d13]||[])['concat'](_0x824279['tweeners']['*']),_0x369b2f=0x0,_0x122a32=_0x4810a6['length'];
_0x369b2f<_0x122a32;
_0x369b2f++)if(_0x33d145=_0x4810a6[_0x369b2f]['call'](_0x1670b0,_0x331d13,_0x152c4c))return _0x33d145;

}function _0x824279(_0x1561ed,_0x3f662f,_0x473d39){
var _0x19e7e5,_0x2667ff,_0x465482=0x0,_0x282f6a=_0x824279['prefilters']['length'],_0x1a2795=_0x4d29db['Deferred']()['always'](function(){
delete _0x5bdff9['elem'];

}),_0x5bdff9=function(){
if(_0x2667ff)return!0x1;
for(var _0x53dd52=_0xd3ef9f||_0x192ae8(),_0x53dd52=Math['max'](0x0,_0x479a19['startTime']+_0x479a19['duration']-_0x53dd52),_0x226fe5=0x1-(_0x53dd52/_0x479a19['duration']||0x0),_0x22c85b=0x0,_0x2a0ae2=_0x479a19['tweens']['length'];
_0x22c85b<_0x2a0ae2;
_0x22c85b++)_0x479a19['tweens'][_0x22c85b]['run'](_0x226fe5);
return _0x1a2795['notifyWith'](_0x1561ed,[_0x479a19,_0x226fe5,_0x53dd52]),0x1>_0x226fe5&&_0x2a0ae2?_0x53dd52:(_0x2a0ae2||_0x1a2795['notifyWith'](_0x1561ed,[_0x479a19,0x1,0x0]),_0x1a2795['resolveWith'](_0x1561ed,[_0x479a19]),!0x1);

},_0x479a19=_0x1a2795['promise']({
'elem':_0x1561ed,'props':_0x4d29db['extend']({

},_0x3f662f),'opts':_0x4d29db['extend'](!0x0,{
'specialEasing':{

},'easing':_0x4d29db['easing']['_default']
},_0x473d39),'originalProperties':_0x3f662f,'originalOptions':_0x473d39,'startTime':_0xd3ef9f||_0x192ae8(),'duration':_0x473d39['duration'],'tweens':[],'createTween':function(_0x4c2198,_0x297f78){
var _0x4248b7=_0x4d29db['Tween'](_0x1561ed,_0x479a19['opts'],_0x4c2198,_0x297f78,_0x479a19['opts']['specialEasing'][_0x4c2198]||_0x479a19['opts']['easing']);
return _0x479a19['tweens']['push'](_0x4248b7),_0x4248b7;

},'stop':function(_0x2a72e9){
var _0x3b08a8=0x0,_0x1f4961=_0x2a72e9?_0x479a19['tweens']['length']:0x0;
if(_0x2667ff)return this;
for(_0x2667ff=!0x0;
_0x3b08a8<_0x1f4961;
_0x3b08a8++)_0x479a19['tweens'][_0x3b08a8]['run'](0x1);
return _0x2a72e9?(_0x1a2795['notifyWith'](_0x1561ed,[_0x479a19,0x1,0x0]),_0x1a2795['resolveWith'](_0x1561ed,[_0x479a19,_0x2a72e9])):_0x1a2795['rejectWith'](_0x1561ed,[_0x479a19,_0x2a72e9]),this;

}
});
_0x3f662f=_0x479a19['props'],_0x473d39=_0x479a19['opts']['specialEasing'];
var _0x54be5c,_0x4cdd78,_0x1d03f9,_0x16dece;
for(_0x19e7e5 in _0x3f662f)if(_0x54be5c=_0x4d29db['camelCase'](_0x19e7e5),_0x4cdd78=_0x473d39[_0x54be5c],_0x1d03f9=_0x3f662f[_0x19e7e5],Array['isArray'](_0x1d03f9)&&(_0x4cdd78=_0x1d03f9[0x1],_0x1d03f9=_0x3f662f[_0x19e7e5]=_0x1d03f9[0x0]),_0x19e7e5!==_0x54be5c&&(_0x3f662f[_0x54be5c]=_0x1d03f9,delete _0x3f662f[_0x19e7e5]),_0x16dece=_0x4d29db['cssHooks'][_0x54be5c],_0x16dece&&'expand'in _0x16dece){
for(_0x19e7e5 in(_0x1d03f9=_0x16dece['expand'](_0x1d03f9),delete _0x3f662f[_0x54be5c],_0x1d03f9))_0x19e7e5 in _0x3f662f||(_0x3f662f[_0x19e7e5]=_0x1d03f9[_0x19e7e5],_0x473d39[_0x19e7e5]=_0x4cdd78);

}else _0x473d39[_0x54be5c]=_0x4cdd78;
for(;
_0x465482<_0x282f6a;
_0x465482++)if(_0x19e7e5=_0x824279['prefilters'][_0x465482]['call'](_0x479a19,_0x1561ed,_0x3f662f,_0x479a19['opts']))return _0x4d29db['isFunction'](_0x19e7e5['stop'])&&(_0x4d29db['_queueHooks'](_0x479a19['elem'],_0x479a19['opts']['queue'])['stop']=_0x4d29db['proxy'](_0x19e7e5['stop'],_0x19e7e5)),_0x19e7e5;
return _0x4d29db['map'](_0x3f662f,_0x4f7c74,_0x479a19),_0x4d29db['isFunction'](_0x479a19['opts']['start'])&&_0x479a19['opts']['start']['call'](_0x1561ed,_0x479a19),_0x479a19['progress'](_0x479a19['opts']['progress'])['done'](_0x479a19['opts']['done'],_0x479a19['opts']['complete'])['fail'](_0x479a19['opts']['fail'])['always'](_0x479a19['opts']['always']),_0x4d29db['fx']['timer'](_0x4d29db['extend'](_0x5bdff9,{
'elem':_0x1561ed,'anim':_0x479a19,'queue':_0x479a19['opts']['queue']
})),_0x479a19;

}function _0x2ebf7f(_0x4b3f87){
return(_0x4b3f87['match'](_0x383cac)||[])['join']('\x20');

}function _0x28dfe4(_0x2a6d48){
return _0x2a6d48['getAttribute']&&_0x2a6d48['getAttribute']('class')||'';

}function _0x38834c(_0x4e402f,_0x34b84c,_0x1ec50b,_0x246e0c){
var _0xf7ed75;
if(Array['isArray'](_0x34b84c))_0x4d29db['each'](_0x34b84c,function(_0x330740,_0x41d3ed){
_0x1ec50b||_0x5d6132['test'](_0x4e402f)?_0x246e0c(_0x4e402f,_0x41d3ed):_0x38834c(_0x4e402f+'['+('object'==typeof _0x41d3ed&&null!=_0x41d3ed?_0x330740:'')+']',_0x41d3ed,_0x1ec50b,_0x246e0c);

});
else{
if(_0x1ec50b||'object'!==_0x4d29db['type'](_0x34b84c))_0x246e0c(_0x4e402f,_0x34b84c);
else{
for(_0xf7ed75 in _0x34b84c)_0x38834c(_0x4e402f+'['+_0xf7ed75+']',_0x34b84c[_0xf7ed75],_0x1ec50b,_0x246e0c);

}
}
}function _0x1f1f66(_0x4468b5){
return function(_0x23dc16,_0x5bf937){
'string'!=typeof _0x23dc16&&(_0x5bf937=_0x23dc16,_0x23dc16='*');
var _0x3a668c,_0x41abbb=0x0,_0x53cebe=_0x23dc16['toLowerCase']()['match'](_0x383cac)||[];
if(_0x4d29db['isFunction'](_0x5bf937)){
for(;
_0x3a668c=_0x53cebe[_0x41abbb++];
)'+'===_0x3a668c[0x0]?(_0x3a668c=_0x3a668c['slice'](0x1)||'*',(_0x4468b5[_0x3a668c]=_0x4468b5[_0x3a668c]||[])['unshift'](_0x5bf937)):(_0x4468b5[_0x3a668c]=_0x4468b5[_0x3a668c]||[])['push'](_0x5bf937);

}
};

}function _0x5d1409(_0x1d6a93,_0x5ade80,_0x2440ac,_0x5e513e){
function _0x1521d1(_0x3b4eb6){
var _0x44f314;
return _0x298f66[_0x3b4eb6]=!0x0,_0x4d29db['each'](_0x1d6a93[_0x3b4eb6]||[],function(_0x334659,_0x11f18a){
var _0x89ac22=_0x11f18a(_0x5ade80,_0x2440ac,_0x5e513e);
return'string'!=typeof _0x89ac22||_0x4fcc04||_0x298f66[_0x89ac22]?_0x4fcc04?!(_0x44f314=_0x89ac22):void 0x0:(_0x5ade80['dataTypes']['unshift'](_0x89ac22),_0x1521d1(_0x89ac22),!0x1);

}),_0x44f314;

}var _0x298f66={

},_0x4fcc04=_0x1d6a93===_0x1a1367;
return _0x1521d1(_0x5ade80['dataTypes'][0x0])||!_0x298f66['*']&&_0x1521d1('*');

}function _0x2b7418(_0x26e543,_0x21584c){
var _0x626c3,_0x5b9e6b,_0x3f20cc=_0x4d29db['ajaxSettings']['flatOptions']||{

};
for(_0x626c3 in _0x21584c)void 0x0!==_0x21584c[_0x626c3]&&((_0x3f20cc[_0x626c3]?_0x26e543:_0x5b9e6b||(_0x5b9e6b={

}))[_0x626c3]=_0x21584c[_0x626c3]);
return _0x5b9e6b&&_0x4d29db['extend'](!0x0,_0x26e543,_0x5b9e6b),_0x26e543;

}var _0x567ad9=[],_0x49a4c9=_0x3a88ac['document'],_0x50a0d6=Object['getPrototypeOf'],_0x5a1a47=_0x567ad9['slice'],_0x5120ec=_0x567ad9['concat'],_0xefaee7=_0x567ad9['push'],_0x220490=_0x567ad9['indexOf'],_0x5669bc={

},_0x2398a3=_0x5669bc['toString'],_0x4f4927=_0x5669bc['hasOwnProperty'],_0x4c852e=_0x4f4927['toString'],_0x5115c1=_0x4c852e['call'](Object),_0x568b83={

},_0x4d29db=function(_0x398941,_0x1711c0){
return new _0x4d29db['fn']['init'](_0x398941,_0x1711c0);

},_0x4c50bb=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x593de4=/^-ms-/,_0x2978f4=/-([a-z])/g,_0x30500f=function(_0x54f1d9,_0x5a396d){
return _0x5a396d['toUpperCase']();

};
_0x4d29db['fn']=_0x4d29db['prototype']={
'jquery':'3.2.1','constructor':_0x4d29db,'length':0x0,'toArray':function(){
return _0x5a1a47['call'](this);

},'get':function(_0x1ef326){
return null==_0x1ef326?_0x5a1a47['call'](this):0x0>_0x1ef326?this[_0x1ef326+this['length']]:this[_0x1ef326];

},'pushStack':function(_0x14e502){
return _0x14e502=_0x4d29db['merge'](this['constructor'](),_0x14e502),(_0x14e502['prevObject']=this,_0x14e502);

},'each':function(_0xfc113e){
return _0x4d29db['each'](this,_0xfc113e);

},'map':function(_0x1cbe3e){
return this['pushStack'](_0x4d29db['map'](this,function(_0x247e21,_0x46a15f){
return _0x1cbe3e['call'](_0x247e21,_0x46a15f,_0x247e21);

}));

},'slice':function(){
return this['pushStack'](_0x5a1a47['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x2ac252){
var _0x3dcf41=this['length'];
return _0x2ac252=+_0x2ac252+(0x0>_0x2ac252?_0x3dcf41:0x0),this['pushStack'](0x0<=_0x2ac252&&_0x2ac252<_0x3dcf41?[this[_0x2ac252]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0xefaee7,'sort':_0x567ad9['sort'],'splice':_0x567ad9['splice']
},_0x4d29db['extend']=_0x4d29db['fn']['extend']=function(){
var _0x4854f3,_0x37099d,_0x365784,_0x5818fa,_0x5f470d,_0x30e94c,_0x25f9b0=arguments[0x0]||{

},_0x5445c9=0x1,_0x37ba5d=arguments['length'],_0x2f2f39=!0x1;
'boolean'==typeof _0x25f9b0&&(_0x2f2f39=_0x25f9b0,_0x25f9b0=arguments[_0x5445c9]||{

},_0x5445c9++),'object'==typeof _0x25f9b0||_0x4d29db['isFunction'](_0x25f9b0)||(_0x25f9b0={

});
for(_0x5445c9===_0x37ba5d&&(_0x25f9b0=this,_0x5445c9--);
_0x5445c9<_0x37ba5d;
_0x5445c9++)if(null!=(_0x4854f3=arguments[_0x5445c9])){
for(_0x37099d in _0x4854f3)_0x365784=_0x25f9b0[_0x37099d],_0x5818fa=_0x4854f3[_0x37099d],_0x25f9b0!==_0x5818fa&&(_0x2f2f39&&_0x5818fa&&(_0x4d29db['isPlainObject'](_0x5818fa)||(_0x5f470d=Array['isArray'](_0x5818fa)))?(_0x5f470d?(_0x5f470d=!0x1,_0x30e94c=_0x365784&&Array['isArray'](_0x365784)?_0x365784:[]):_0x30e94c=_0x365784&&_0x4d29db['isPlainObject'](_0x365784)?_0x365784:{

},_0x25f9b0[_0x37099d]=_0x4d29db['extend'](_0x2f2f39,_0x30e94c,_0x5818fa)):void 0x0!==_0x5818fa&&(_0x25f9b0[_0x37099d]=_0x5818fa));

}return _0x25f9b0;

},_0x4d29db['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x43b382){
throw Error(_0x43b382);

},'noop':function(){

},'isFunction':function(_0x9731c1){
return'function'===_0x4d29db['type'](_0x9731c1);

},'isWindow':function(_0x5dbc96){
return null!=_0x5dbc96&&_0x5dbc96===_0x5dbc96['window'];

},'isNumeric':function(_0x1050f0){
var _0x1d9976=_0x4d29db['type'](_0x1050f0);
return('number'===_0x1d9976||'string'===_0x1d9976)&&!isNaN(_0x1050f0-parseFloat(_0x1050f0));

},'isPlainObject':function(_0x344cbf){
var _0x4df572,_0x4e51f7;
return!(!_0x344cbf||'[object\x20Object]'!==_0x2398a3['call'](_0x344cbf))&&(!(_0x4df572=_0x50a0d6(_0x344cbf))||(_0x4e51f7=_0x4f4927['call'](_0x4df572,'constructor')&&_0x4df572['constructor'],'function'==typeof _0x4e51f7&&_0x4c852e['call'](_0x4e51f7)===_0x5115c1));

},'isEmptyObject':function(_0x37ca72){
for(var _0x133a3c in _0x37ca72)return!0x1;
return!0x0;

},'type':function(_0x2ed095){
return null==_0x2ed095?_0x2ed095+'':'object'==typeof _0x2ed095||'function'==typeof _0x2ed095?_0x5669bc[_0x2398a3['call'](_0x2ed095)]||'object':typeof _0x2ed095;

},'globalEval':function(_0xafc6af){
_0x246471(_0xafc6af);

},'camelCase':function(_0x20f288){
return _0x20f288['replace'](_0x593de4,'ms-')['replace'](_0x2978f4,_0x30500f);

},'each':function(_0x314f28,_0x547c10){
var _0xf3e762,_0x49af76=0x0;
if(_0x24472f(_0x314f28)){
for(_0xf3e762=_0x314f28['length'];
_0x49af76<_0xf3e762&&!0x1!==_0x547c10['call'](_0x314f28[_0x49af76],_0x49af76,_0x314f28[_0x49af76]);
_0x49af76++);

}else{
for(_0x49af76 in _0x314f28)if(!0x1===_0x547c10['call'](_0x314f28[_0x49af76],_0x49af76,_0x314f28[_0x49af76]))break;

}return _0x314f28;

},'trim':function(_0x5d5cba){
return null==_0x5d5cba?'':(_0x5d5cba+'')['replace'](_0x4c50bb,'');

},'makeArray':function(_0xfc6d6d,_0x4868bf){
var _0x363a6d=_0x4868bf||[];
return null!=_0xfc6d6d&&(_0x24472f(Object(_0xfc6d6d))?_0x4d29db['merge'](_0x363a6d,'string'==typeof _0xfc6d6d?[_0xfc6d6d]:_0xfc6d6d):_0xefaee7['call'](_0x363a6d,_0xfc6d6d)),_0x363a6d;

},'inArray':function(_0x2336fb,_0x4c3043,_0x147650){
return null==_0x4c3043?-0x1:_0x220490['call'](_0x4c3043,_0x2336fb,_0x147650);

},'merge':function(_0x166f52,_0x2f6d4a){
for(var _0x35879f=+_0x2f6d4a['length'],_0x597469=0x0,_0x54d259=_0x166f52['length'];
_0x597469<_0x35879f;
_0x597469++)_0x166f52[_0x54d259++]=_0x2f6d4a[_0x597469];
return _0x166f52['length']=_0x54d259,_0x166f52;

},'grep':function(_0x2cc1ad,_0x2f59fe,_0x4845ce){
for(var _0x5a5729=[],_0x4d4ae9=0x0,_0x2d4b75=_0x2cc1ad['length'],_0x4ae7d5=!_0x4845ce;
_0x4d4ae9<_0x2d4b75;
_0x4d4ae9++)_0x4845ce=!_0x2f59fe(_0x2cc1ad[_0x4d4ae9],_0x4d4ae9),_0x4845ce!==_0x4ae7d5&&_0x5a5729['push'](_0x2cc1ad[_0x4d4ae9]);
return _0x5a5729;

},'map':function(_0x39c30b,_0x1c7984,_0x463110){
var _0x51313d,_0x4858eb,_0x4bdbca=0x0,_0x4b13d8=[];
if(_0x24472f(_0x39c30b)){
for(_0x51313d=_0x39c30b['length'];
_0x4bdbca<_0x51313d;
_0x4bdbca++)_0x4858eb=_0x1c7984(_0x39c30b[_0x4bdbca],_0x4bdbca,_0x463110),null!=_0x4858eb&&_0x4b13d8['push'](_0x4858eb);

}else{
for(_0x4bdbca in _0x39c30b)_0x4858eb=_0x1c7984(_0x39c30b[_0x4bdbca],_0x4bdbca,_0x463110),null!=_0x4858eb&&_0x4b13d8['push'](_0x4858eb);

}return _0x5120ec['apply']([],_0x4b13d8);

},'guid':0x1,'proxy':function(_0x4d43e2,_0x178236){
var _0x26d23a,_0x11e594,_0x5b189d;
if('string'==typeof _0x178236&&(_0x26d23a=_0x4d43e2[_0x178236],_0x178236=_0x4d43e2,_0x4d43e2=_0x26d23a),_0x4d29db['isFunction'](_0x4d43e2))return _0x11e594=_0x5a1a47['call'](arguments,0x2),_0x5b189d=function(){
return _0x4d43e2['apply'](_0x178236||this,_0x11e594['concat'](_0x5a1a47['call'](arguments)));

},_0x5b189d['guid']=_0x4d43e2['guid']=_0x4d43e2['guid']||_0x4d29db['guid']++,_0x5b189d;

},'now':Date['now'],'support':_0x568b83
}),'function'==typeof Symbol&&(_0x4d29db['fn'][Symbol['iterator']]=_0x567ad9[Symbol['iterator']]),_0x4d29db['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x539c51,_0x4068eb){
_0x5669bc['[object\x20'+_0x4068eb+']']=_0x4068eb['toLowerCase']();

});
var _0x3f1db6,_0x14449c=_0x3a88ac,_0x1a7239=function(_0x4240c0,_0x19e42d,_0x5e6f77,_0x164f0e){
var _0x4eafe2,_0x4efad6,_0x17f5b2,_0x413c18,_0x76137b,_0x2c2c99=_0x19e42d&&_0x19e42d['ownerDocument'],_0x153971=_0x19e42d?_0x19e42d['nodeType']:0x9;
if(_0x5e6f77=_0x5e6f77||[],'string'!=typeof _0x4240c0||!_0x4240c0||0x1!==_0x153971&&0x9!==_0x153971&&0xb!==_0x153971)return _0x5e6f77;
if(!_0x164f0e&&((_0x19e42d?_0x19e42d['ownerDocument']||_0x19e42d:_0x3225de)!==_0x55cc39&&_0x11bdd2(_0x19e42d),_0x19e42d=_0x19e42d||_0x55cc39,_0x21dbb9)){
if(0xb!==_0x153971&&(_0x413c18=_0x4e5b38['exec'](_0x4240c0))){
if(_0x4eafe2=_0x413c18[0x1]){
if(0x9===_0x153971){
if(!(_0x4efad6=_0x19e42d['getElementById'](_0x4eafe2)))return _0x5e6f77;
if(_0x4efad6['id']===_0x4eafe2)return _0x5e6f77['push'](_0x4efad6),_0x5e6f77;

}else{
if(_0x2c2c99&&(_0x4efad6=_0x2c2c99['getElementById'](_0x4eafe2))&&_0x3343f(_0x19e42d,_0x4efad6)&&_0x4efad6['id']===_0x4eafe2)return _0x5e6f77['push'](_0x4efad6),_0x5e6f77;

}
}else{
if(_0x413c18[0x2])return _0xcf1355['apply'](_0x5e6f77,_0x19e42d['getElementsByTagName'](_0x4240c0)),_0x5e6f77;
if((_0x4eafe2=_0x413c18[0x3])&&_0x431f53['getElementsByClassName']&&_0x19e42d['getElementsByClassName'])return _0xcf1355['apply'](_0x5e6f77,_0x19e42d['getElementsByClassName'](_0x4eafe2)),_0x5e6f77;

}
}if(_0x431f53['qsa']&&!_0xa782dc[_0x4240c0+'\x20']&&(!_0xdd3ea9||!_0xdd3ea9['test'](_0x4240c0))){
if(0x1!==_0x153971)_0x2c2c99=_0x19e42d,_0x76137b=_0x4240c0;
else{
if('object'!==_0x19e42d['nodeName']['toLowerCase']()){
(_0x17f5b2=_0x19e42d['getAttribute']('id'))?_0x17f5b2=_0x17f5b2['replace'](_0x3fc6e9,_0x3054d3):_0x19e42d['setAttribute']('id',_0x17f5b2=_0x264f7d),_0x4efad6=_0x27f75e(_0x4240c0);
for(_0x4eafe2=_0x4efad6['length'];
_0x4eafe2--;
)_0x4efad6[_0x4eafe2]='#'+_0x17f5b2+'\x20'+_0xd94735(_0x4efad6[_0x4eafe2]);
_0x76137b=_0x4efad6['join'](','),_0x2c2c99=_0x33d3c8['test'](_0x4240c0)&&_0x51b2a8(_0x19e42d['parentNode'])||_0x19e42d;

}
}if(_0x76137b)try{
return _0xcf1355['apply'](_0x5e6f77,_0x2c2c99['querySelectorAll'](_0x76137b)),_0x5e6f77;

}catch(_0x592398){

}finally{
_0x17f5b2===_0x264f7d&&_0x19e42d['removeAttribute']('id');

}
}
}return _0x346722(_0x4240c0['replace'](_0xce65fb,'$1'),_0x19e42d,_0x5e6f77,_0x164f0e);

},_0xbdf042=function(){
function _0x115aa2(_0x23e3ac,_0x498118){
return _0x57c7e2['push'](_0x23e3ac+'\x20')>_0x17c8ec['cacheLength']&&delete _0x115aa2[_0x57c7e2['shift']()],_0x115aa2[_0x23e3ac+'\x20']=_0x498118;

}var _0x57c7e2=[];
return _0x115aa2;

},_0x38fa6f=function(_0x521703){
return _0x521703[_0x264f7d]=!0x0,_0x521703;

},_0x3b118c=function(_0x3ac955){
var _0x51f07c=_0x55cc39['createElement']('fieldset');
try{
return!!_0x3ac955(_0x51f07c);

}catch(_0x28e037){
return!0x1;

}finally{
_0x51f07c['parentNode']&&_0x51f07c['parentNode']['removeChild'](_0x51f07c);

}
},_0x8a718d=function(_0x46280c,_0x28a117){
for(var _0x4cb247=_0x46280c['split']('|'),_0x45c507=_0x4cb247['length'];
_0x45c507--;
)_0x17c8ec['attrHandle'][_0x4cb247[_0x45c507]]=_0x28a117;

},_0x5d301c=function(_0x458aa2,_0x28c40c){
var _0x5d1999=_0x28c40c&&_0x458aa2,_0x32061b=_0x5d1999&&0x1===_0x458aa2['nodeType']&&0x1===_0x28c40c['nodeType']&&_0x458aa2['sourceIndex']-_0x28c40c['sourceIndex'];
if(_0x32061b)return _0x32061b;
if(_0x5d1999){
for(;
_0x5d1999=_0x5d1999['nextSibling'];
)if(_0x5d1999===_0x28c40c)return-0x1;

}return _0x458aa2?0x1:-0x1;

},_0x22c0f2=function(_0x2e52d9){
return function(_0xeead8){
return'input'===_0xeead8['nodeName']['toLowerCase']()&&_0xeead8['type']===_0x2e52d9;

};

},_0x3dfa9e=function(_0x4eea01){
return function(_0x539686){
var _0x1081af=_0x539686['nodeName']['toLowerCase']();
return('input'===_0x1081af||'button'===_0x1081af)&&_0x539686['type']===_0x4eea01;

};

},_0x419b76=function(_0x5a1489){
return function(_0x5c7aa1){
return'form'in _0x5c7aa1?_0x5c7aa1['parentNode']&&!0x1===_0x5c7aa1['disabled']?'label'in _0x5c7aa1?'label'in _0x5c7aa1['parentNode']?_0x5c7aa1['parentNode']['disabled']===_0x5a1489:_0x5c7aa1['disabled']===_0x5a1489:_0x5c7aa1['isDisabled']===_0x5a1489||_0x5c7aa1['isDisabled']!==!_0x5a1489&&_0x831e6c(_0x5c7aa1)===_0x5a1489:_0x5c7aa1['disabled']===_0x5a1489:'label'in _0x5c7aa1&&_0x5c7aa1['disabled']===_0x5a1489;

};

},_0x4a828b=function(_0x4b5429){
return _0x38fa6f(function(_0x5cc4ff){
return _0x5cc4ff=+_0x5cc4ff,_0x38fa6f(function(_0x15d555,_0x4af537){
for(var _0x5e6487,_0x17a139=_0x4b5429([],_0x15d555['length'],_0x5cc4ff),_0x187a14=_0x17a139['length'];
_0x187a14--;
)_0x15d555[_0x5e6487=_0x17a139[_0x187a14]]&&(_0x15d555[_0x5e6487]=!(_0x4af537[_0x5e6487]=_0x15d555[_0x5e6487]));

});

});

},_0x51b2a8=function(_0x5aeeeb){
return _0x5aeeeb&&'undefined'!=typeof _0x5aeeeb['getElementsByTagName']&&_0x5aeeeb;

},_0x37be9a=function(){

},_0xd94735=function(_0xf804cc){
for(var _0x32155f=0x0,_0xba79e9=_0xf804cc['length'],_0x592ca4='';
_0x32155f<_0xba79e9;
_0x32155f++)_0x592ca4+=_0xf804cc[_0x32155f]['value'];
return _0x592ca4;

},_0x41a56f=function(_0x312f8a,_0x542d49,_0x44b9f5){
var _0x5e5a7=_0x542d49['dir'],_0x1fe606=_0x542d49['next'],_0x99ca7a=_0x1fe606||_0x5e5a7,_0x26497b=_0x44b9f5&&'parentNode'===_0x99ca7a,_0x29b1e2=_0xa54465++;
return _0x542d49['first']?function(_0x2600e5,_0x5d9a69,_0x46d937){
for(;
_0x2600e5=_0x2600e5[_0x5e5a7];
)if(0x1===_0x2600e5['nodeType']||_0x26497b)return _0x312f8a(_0x2600e5,_0x5d9a69,_0x46d937);
return!0x1;

}:function(_0x2c6fbe,_0x348b36,_0x472a4d){
var _0x3b274f,_0x26d846,_0x5b7cfa,_0x2f3562=[_0x197d1b,_0x29b1e2];
if(_0x472a4d)for(;
_0x2c6fbe=_0x2c6fbe[_0x5e5a7];
){
if((0x1===_0x2c6fbe['nodeType']||_0x26497b)&&_0x312f8a(_0x2c6fbe,_0x348b36,_0x472a4d))return!0x0;

}else{
for(;
_0x2c6fbe=_0x2c6fbe[_0x5e5a7];
)if(0x1===_0x2c6fbe['nodeType']||_0x26497b){
if(_0x5b7cfa=_0x2c6fbe[_0x264f7d]||(_0x2c6fbe[_0x264f7d]={

}),_0x26d846=_0x5b7cfa[_0x2c6fbe['uniqueID']]||(_0x5b7cfa[_0x2c6fbe['uniqueID']]={

}),_0x1fe606&&_0x1fe606===_0x2c6fbe['nodeName']['toLowerCase']())_0x2c6fbe=_0x2c6fbe[_0x5e5a7]||_0x2c6fbe;
else{
if((_0x3b274f=_0x26d846[_0x99ca7a])&&_0x3b274f[0x0]===_0x197d1b&&_0x3b274f[0x1]===_0x29b1e2)return _0x2f3562[0x2]=_0x3b274f[0x2];
if(_0x26d846[_0x99ca7a]=_0x2f3562,_0x2f3562[0x2]=_0x312f8a(_0x2c6fbe,_0x348b36,_0x472a4d))return!0x0;

}
}
}return!0x1;

};

},_0x459a3b=function(_0x28ef10){
return 0x1<_0x28ef10['length']?function(_0x3e5d32,_0x48e1d4,_0x29b2a5){
for(var _0x41b5c1=_0x28ef10['length'];
_0x41b5c1--;
)if(!_0x28ef10[_0x41b5c1](_0x3e5d32,_0x48e1d4,_0x29b2a5))return!0x1;
return!0x0;

}:_0x28ef10[0x0];

},_0x1b8257=function(_0x254fe9,_0x442733,_0x8166eb,_0x2f1227,_0x22a491){
for(var _0x2b98b2,_0x3b66fa=[],_0x38a42e=0x0,_0x1af5e9=_0x254fe9['length'],_0x5d0b9d=null!=_0x442733;
_0x38a42e<_0x1af5e9;
_0x38a42e++)(_0x2b98b2=_0x254fe9[_0x38a42e])&&(_0x8166eb&&!_0x8166eb(_0x2b98b2,_0x2f1227,_0x22a491)||(_0x3b66fa['push'](_0x2b98b2),_0x5d0b9d&&_0x442733['push'](_0x38a42e)));
return _0x3b66fa;

},_0x5e584a=function(_0x2ec016,_0x2c1405,_0x5c3029,_0x2946b2,_0x420965,_0x35152a){
return _0x2946b2&&!_0x2946b2[_0x264f7d]&&(_0x2946b2=_0x5e584a(_0x2946b2)),_0x420965&&!_0x420965[_0x264f7d]&&(_0x420965=_0x5e584a(_0x420965,_0x35152a)),_0x38fa6f(function(_0x3dbdcc,_0x40c0a4,_0x5cbb2a,_0x2745ff){
var _0x48e9e3,_0x5b9c51,_0x4540e5=[],_0x219e9a=[],_0x145173=_0x40c0a4['length'],_0x45cfab;
if(!(_0x45cfab=_0x3dbdcc)){
_0x45cfab=_0x2c1405||'*';
for(var _0x17fab4=_0x5cbb2a['nodeType']?[_0x5cbb2a]:_0x5cbb2a,_0x185691=[],_0x383962=0x0,_0x263825=_0x17fab4['length'];
_0x383962<_0x263825;
_0x383962++)_0x1a7239(_0x45cfab,_0x17fab4[_0x383962],_0x185691);
_0x45cfab=_0x185691;

}_0x45cfab=!_0x2ec016||!_0x3dbdcc&&_0x2c1405?_0x45cfab:_0x1b8257(_0x45cfab,_0x4540e5,_0x2ec016,_0x5cbb2a,_0x2745ff),_0x17fab4=_0x5c3029?_0x420965||(_0x3dbdcc?_0x2ec016:_0x145173||_0x2946b2)?[]:_0x40c0a4:_0x45cfab;
if(_0x5c3029&&_0x5c3029(_0x45cfab,_0x17fab4,_0x5cbb2a,_0x2745ff),_0x2946b2){
_0x48e9e3=_0x1b8257(_0x17fab4,_0x219e9a),_0x2946b2(_0x48e9e3,[],_0x5cbb2a,_0x2745ff);
for(_0x5cbb2a=_0x48e9e3['length'];
_0x5cbb2a--;
)(_0x5b9c51=_0x48e9e3[_0x5cbb2a])&&(_0x17fab4[_0x219e9a[_0x5cbb2a]]=!(_0x45cfab[_0x219e9a[_0x5cbb2a]]=_0x5b9c51));

}if(_0x3dbdcc){
if(_0x420965||_0x2ec016){
if(_0x420965){
_0x48e9e3=[];
for(_0x5cbb2a=_0x17fab4['length'];
_0x5cbb2a--;
)(_0x5b9c51=_0x17fab4[_0x5cbb2a])&&_0x48e9e3['push'](_0x45cfab[_0x5cbb2a]=_0x5b9c51);
_0x420965(null,_0x17fab4=[],_0x48e9e3,_0x2745ff);

}for(_0x5cbb2a=_0x17fab4['length'];
_0x5cbb2a--;
)(_0x5b9c51=_0x17fab4[_0x5cbb2a])&&-0x1<(_0x48e9e3=_0x420965?_0xebdb3d(_0x3dbdcc,_0x5b9c51):_0x4540e5[_0x5cbb2a])&&(_0x3dbdcc[_0x48e9e3]=!(_0x40c0a4[_0x48e9e3]=_0x5b9c51));

}
}else _0x17fab4=_0x1b8257(_0x17fab4===_0x40c0a4?_0x17fab4['splice'](_0x145173,_0x17fab4['length']):_0x17fab4),_0x420965?_0x420965(null,_0x40c0a4,_0x17fab4,_0x2745ff):_0xcf1355['apply'](_0x40c0a4,_0x17fab4);

});

},_0x2e6c95=function(_0x3118c9){
var _0x4dcc49,_0x4e88ca,_0x1963a1,_0x39363d=_0x3118c9['length'],_0x3b44e6=_0x17c8ec['relative'][_0x3118c9[0x0]['type']];
_0x4e88ca=_0x3b44e6||_0x17c8ec['relative']['\x20'];
for(var _0x13d66=_0x3b44e6?0x1:0x0,_0x4ed3df=_0x41a56f(function(_0x31979c){
return _0x31979c===_0x4dcc49;

},_0x4e88ca,!0x0),_0x341016=_0x41a56f(function(_0x1d6dd2){
return-0x1<_0xebdb3d(_0x4dcc49,_0x1d6dd2);

},_0x4e88ca,!0x0),_0xa618da=[function(_0x2219be,_0x43f4ac,_0x38f51){
return _0x2219be=!_0x3b44e6&&(_0x38f51||_0x43f4ac!==_0x8e9a4e)||((_0x4dcc49=_0x43f4ac)['nodeType']?_0x4ed3df(_0x2219be,_0x43f4ac,_0x38f51):_0x341016(_0x2219be,_0x43f4ac,_0x38f51)),(_0x4dcc49=null,_0x2219be);

}];
_0x13d66<_0x39363d;
_0x13d66++)if(_0x4e88ca=_0x17c8ec['relative'][_0x3118c9[_0x13d66]['type']])_0xa618da=[_0x41a56f(_0x459a3b(_0xa618da),_0x4e88ca)];
else{
if(_0x4e88ca=_0x17c8ec['filter'][_0x3118c9[_0x13d66]['type']]['apply'](null,_0x3118c9[_0x13d66]['matches']),_0x4e88ca[_0x264f7d]){
for(_0x1963a1=++_0x13d66;
_0x1963a1<_0x39363d&&!_0x17c8ec['relative'][_0x3118c9[_0x1963a1]['type']];
_0x1963a1++);
return _0x5e584a(0x1<_0x13d66&&_0x459a3b(_0xa618da),0x1<_0x13d66&&_0xd94735(_0x3118c9['slice'](0x0,_0x13d66-0x1)['concat']({
'value':'\x20'===_0x3118c9[_0x13d66-0x2]['type']?'*':''
}))['replace'](_0xce65fb,'$1'),_0x4e88ca,_0x13d66<_0x1963a1&&_0x2e6c95(_0x3118c9['slice'](_0x13d66,_0x1963a1)),_0x1963a1<_0x39363d&&_0x2e6c95(_0x3118c9=_0x3118c9['slice'](_0x1963a1)),_0x1963a1<_0x39363d&&_0xd94735(_0x3118c9));

}_0xa618da['push'](_0x4e88ca);

}return _0x459a3b(_0xa618da);

},_0x2338b1,_0x431f53,_0x17c8ec,_0x3fb1cc,_0x333e53,_0x27f75e,_0x213be7,_0x346722,_0x8e9a4e,_0x53fc4c,_0x5d91e4,_0x11bdd2,_0x55cc39,_0x207353,_0x21dbb9,_0xdd3ea9,_0x18ebc9,_0x12e3df,_0x3343f,_0x264f7d='sizzle'+0x1*new Date(),_0x3225de=_0x14449c['document'],_0x197d1b=0x0,_0xa54465=0x0,_0x5e60e1=_0xbdf042(),_0x27e7e0=_0xbdf042(),_0xa782dc=_0xbdf042(),_0x4d3ee8=function(_0x84f1c9,_0x207b7f){
return _0x84f1c9===_0x207b7f&&(_0x5d91e4=!0x0),0x0;

},_0x5b5346={

}['hasOwnProperty'],_0x2c6a34=[],_0x59090c=_0x2c6a34['pop'],_0x3a7f25=_0x2c6a34['push'],_0xcf1355=_0x2c6a34['push'],_0x360a41=_0x2c6a34['slice'],_0xebdb3d=function(_0x35e384,_0x8fb405){
for(var _0x450815=0x0,_0x38a80=_0x35e384['length'];
_0x450815<_0x38a80;
_0x450815++)if(_0x35e384[_0x450815]===_0x8fb405)return _0x450815;
return-0x1;

},_0x50e2e1=/[\x20\t\r\n\f]+/g,_0xce65fb=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x1b64d9=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x1df802=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0xdc1cd5=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x4bc0f4=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x4ec45e=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x2d793c={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0xc802b5=/^(?:input|select|textarea|button)$/i,_0x3bdb46=/^h\d$/i,_0x5aae9a=/^[^{
]+\{
\s*\[native \w/,_0x4e5b38=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x33d3c8=/[+~]/,_0x6265e=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x583001=function(_0x2d6ec9,_0x572ff0,_0x3e77c6){
return _0x2d6ec9='0x'+_0x572ff0-0x10000,_0x2d6ec9!==_0x2d6ec9||_0x3e77c6?_0x572ff0:0x0>_0x2d6ec9?String['fromCharCode'](_0x2d6ec9+0x10000):String['fromCharCode'](_0x2d6ec9>>0xa|0xd800,0x3ff&_0x2d6ec9|0xdc00);

},_0x3fc6e9=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x3054d3=function(_0x2e258a,_0x193c9b){
return _0x193c9b?'\x00'===_0x2e258a?'�':_0x2e258a['slice'](0x0,-0x1)+'\x5c'+_0x2e258a['charCodeAt'](_0x2e258a['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x2e258a;

},_0x438d50=function(){
_0x11bdd2();

},_0x831e6c=_0x41a56f(function(_0x542ece){
return!0x0===_0x542ece['disabled']&&('form'in _0x542ece||'label'in _0x542ece);

},{
'dir':'parentNode','next':'legend'
});
try{
_0xcf1355['apply'](_0x2c6a34=_0x360a41['call'](_0x3225de['childNodes']),_0x3225de['childNodes']),_0x2c6a34[_0x3225de['childNodes']['length']]['nodeType'];

}catch(_0x4b43f8){
_0xcf1355={
'apply':_0x2c6a34['length']?function(_0xd182be,_0x1d2f87){
_0x3a7f25['apply'](_0xd182be,_0x360a41['call'](_0x1d2f87));

}:function(_0x5ebb85,_0x3052aa){
for(var _0x55a6b3=_0x5ebb85['length'],_0x5b3913=0x0;
_0x5ebb85[_0x55a6b3++]=_0x3052aa[_0x5b3913++];
);
_0x5ebb85['length']=_0x55a6b3-0x1;

}
};

}_0x431f53=_0x1a7239['support']={

},_0x333e53=_0x1a7239['isXML']=function(_0x27b82f){
return _0x27b82f=_0x27b82f&&(_0x27b82f['ownerDocument']||_0x27b82f)['documentElement'],!!_0x27b82f&&'HTML'!==_0x27b82f['nodeName'];

},_0x11bdd2=_0x1a7239['setDocument']=function(_0x2a3cc4){
var _0xd5ed33,_0x2294ba;
return _0x2a3cc4=_0x2a3cc4?_0x2a3cc4['ownerDocument']||_0x2a3cc4:_0x3225de,_0x2a3cc4!==_0x55cc39&&0x9===_0x2a3cc4['nodeType']&&_0x2a3cc4['documentElement']?(_0x55cc39=_0x2a3cc4,_0x207353=_0x55cc39['documentElement'],_0x21dbb9=!_0x333e53(_0x55cc39),_0x3225de!==_0x55cc39&&(_0x2294ba=_0x55cc39['defaultView'])&&_0x2294ba['top']!==_0x2294ba&&(_0x2294ba['addEventListener']?_0x2294ba['addEventListener']('unload',_0x438d50,!0x1):_0x2294ba['attachEvent']&&_0x2294ba['attachEvent']('onunload',_0x438d50)),_0x431f53['attributes']=_0x3b118c(function(_0x23ad8a){
return _0x23ad8a['className']='i',!_0x23ad8a['getAttribute']('className');

}),_0x431f53['getElementsByTagName']=_0x3b118c(function(_0x4cabda){
return _0x4cabda['appendChild'](_0x55cc39['createComment']('')),!_0x4cabda['getElementsByTagName']('*')['length'];

}),_0x431f53['getElementsByClassName']=_0x5aae9a['test'](_0x55cc39['getElementsByClassName']),_0x431f53['getById']=_0x3b118c(function(_0x225463){
return _0x207353['appendChild'](_0x225463)['id']=_0x264f7d,!_0x55cc39['getElementsByName']||!_0x55cc39['getElementsByName'](_0x264f7d)['length'];

}),_0x431f53['getById']?(_0x17c8ec['filter']['ID']=function(_0x308f8e){
var _0x397447=_0x308f8e['replace'](_0x6265e,_0x583001);
return function(_0x36a3c2){
return _0x36a3c2['getAttribute']('id')===_0x397447;

};

},_0x17c8ec['find']['ID']=function(_0x41292f,_0x428472){
if('undefined'!=typeof _0x428472['getElementById']&&_0x21dbb9){
var _0x26b7c4=_0x428472['getElementById'](_0x41292f);
return _0x26b7c4?[_0x26b7c4]:[];

}
}):(_0x17c8ec['filter']['ID']=function(_0x439ba6){
var _0xdada1a=_0x439ba6['replace'](_0x6265e,_0x583001);
return function(_0x4eafd2){
return(_0x4eafd2='undefined'!=typeof _0x4eafd2['getAttributeNode']&&_0x4eafd2['getAttributeNode']('id'))&&_0x4eafd2['value']===_0xdada1a;

};

},_0x17c8ec['find']['ID']=function(_0x345179,_0x430981){
if('undefined'!=typeof _0x430981['getElementById']&&_0x21dbb9){
var _0x1ad55e,_0x20cc50,_0x32df25,_0x11cb17=_0x430981['getElementById'](_0x345179);
if(_0x11cb17){
if(_0x1ad55e=_0x11cb17['getAttributeNode']('id'),_0x1ad55e&&_0x1ad55e['value']===_0x345179)return[_0x11cb17];
_0x32df25=_0x430981['getElementsByName'](_0x345179);
for(_0x20cc50=0x0;
_0x11cb17=_0x32df25[_0x20cc50++];
)if(_0x1ad55e=_0x11cb17['getAttributeNode']('id'),_0x1ad55e&&_0x1ad55e['value']===_0x345179)return[_0x11cb17];

}return[];

}
}),_0x17c8ec['find']['TAG']=_0x431f53['getElementsByTagName']?function(_0xa70e57,_0x51dc8a){
return'undefined'!=typeof _0x51dc8a['getElementsByTagName']?_0x51dc8a['getElementsByTagName'](_0xa70e57):_0x431f53['qsa']?_0x51dc8a['querySelectorAll'](_0xa70e57):void 0x0;

}:function(_0x50dc47,_0x4fce0e){
var _0x429cd4,_0x40f7ea=[],_0x4eaa51=0x0,_0xe5e759=_0x4fce0e['getElementsByTagName'](_0x50dc47);
if('*'===_0x50dc47){
for(;
_0x429cd4=_0xe5e759[_0x4eaa51++];
)0x1===_0x429cd4['nodeType']&&_0x40f7ea['push'](_0x429cd4);
return _0x40f7ea;

}return _0xe5e759;

},_0x17c8ec['find']['CLASS']=_0x431f53['getElementsByClassName']&&function(_0x5ee468,_0x4cb995){
if('undefined'!=typeof _0x4cb995['getElementsByClassName']&&_0x21dbb9)return _0x4cb995['getElementsByClassName'](_0x5ee468);

},_0x18ebc9=[],_0xdd3ea9=[],(_0x431f53['qsa']=_0x5aae9a['test'](_0x55cc39['querySelectorAll']))&&(_0x3b118c(function(_0x131a34){
_0x207353['appendChild'](_0x131a34)['innerHTML']='<a\x20id=\x27'+_0x264f7d+'\x27></a><select\x20id=\x27'+_0x264f7d+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x131a34['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0xdd3ea9['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x131a34['querySelectorAll']('[selected]')['length']||_0xdd3ea9['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x131a34['querySelectorAll']('[id~='+_0x264f7d+'-]')['length']||_0xdd3ea9['push']('~='),_0x131a34['querySelectorAll'](':checked')['length']||_0xdd3ea9['push'](':checked'),_0x131a34['querySelectorAll']('a#'+_0x264f7d+'+*')['length']||_0xdd3ea9['push']('.#.+[+~]');

}),_0x3b118c(function(_0x483cb5){
_0x483cb5['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x203e54=_0x55cc39['createElement']('input');
_0x203e54['setAttribute']('type','hidden'),_0x483cb5['appendChild'](_0x203e54)['setAttribute']('name','D'),_0x483cb5['querySelectorAll']('[name=d]')['length']&&_0xdd3ea9['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x483cb5['querySelectorAll'](':enabled')['length']&&_0xdd3ea9['push'](':enabled',':disabled'),_0x207353['appendChild'](_0x483cb5)['disabled']=!0x0,0x2!==_0x483cb5['querySelectorAll'](':disabled')['length']&&_0xdd3ea9['push'](':enabled',':disabled'),_0x483cb5['querySelectorAll']('*,:x'),_0xdd3ea9['push'](',.*:');

})),(_0x431f53['matchesSelector']=_0x5aae9a['test'](_0x12e3df=_0x207353['matches']||_0x207353['webkitMatchesSelector']||_0x207353['mozMatchesSelector']||_0x207353['oMatchesSelector']||_0x207353['msMatchesSelector']))&&_0x3b118c(function(_0x2603db){
_0x431f53['disconnectedMatch']=_0x12e3df['call'](_0x2603db,'*'),_0x12e3df['call'](_0x2603db,'[s!=\x27\x27]:x'),_0x18ebc9['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0xdd3ea9=_0xdd3ea9['length']&&RegExp(_0xdd3ea9['join']('|')),_0x18ebc9=_0x18ebc9['length']&&RegExp(_0x18ebc9['join']('|')),_0xd5ed33=_0x5aae9a['test'](_0x207353['compareDocumentPosition']),_0x3343f=_0xd5ed33||_0x5aae9a['test'](_0x207353['contains'])?function(_0x49086f,_0x541672){
var _0x1c996e=0x9===_0x49086f['nodeType']?_0x49086f['documentElement']:_0x49086f,_0x304c83=_0x541672&&_0x541672['parentNode'];
return _0x49086f===_0x304c83||!(!_0x304c83||0x1!==_0x304c83['nodeType']||!(_0x1c996e['contains']?_0x1c996e['contains'](_0x304c83):_0x49086f['compareDocumentPosition']&&0x10&_0x49086f['compareDocumentPosition'](_0x304c83)));

}:function(_0x26711a,_0x39fc46){
if(_0x39fc46){
for(;
_0x39fc46=_0x39fc46['parentNode'];
)if(_0x39fc46===_0x26711a)return!0x0;

}return!0x1;

},_0x4d3ee8=_0xd5ed33?function(_0x1d8324,_0x4fbba4){
if(_0x1d8324===_0x4fbba4)return _0x5d91e4=!0x0,0x0;
var _0x285c62=!_0x1d8324['compareDocumentPosition']-!_0x4fbba4['compareDocumentPosition'];
return _0x285c62?_0x285c62:(_0x285c62=(_0x1d8324['ownerDocument']||_0x1d8324)===(_0x4fbba4['ownerDocument']||_0x4fbba4)?_0x1d8324['compareDocumentPosition'](_0x4fbba4):0x1,0x1&_0x285c62||!_0x431f53['sortDetached']&&_0x4fbba4['compareDocumentPosition'](_0x1d8324)===_0x285c62?_0x1d8324===_0x55cc39||_0x1d8324['ownerDocument']===_0x3225de&&_0x3343f(_0x3225de,_0x1d8324)?-0x1:_0x4fbba4===_0x55cc39||_0x4fbba4['ownerDocument']===_0x3225de&&_0x3343f(_0x3225de,_0x4fbba4)?0x1:_0x53fc4c?_0xebdb3d(_0x53fc4c,_0x1d8324)-_0xebdb3d(_0x53fc4c,_0x4fbba4):0x0:0x4&_0x285c62?-0x1:0x1);

}:function(_0x2f884b,_0x4ce6f3){
if(_0x2f884b===_0x4ce6f3)return _0x5d91e4=!0x0,0x0;
var _0x242ab2,_0x1fcbfe=0x0;
_0x242ab2=_0x2f884b['parentNode'];
var _0x5a0ac6=_0x4ce6f3['parentNode'],_0xa54c34=[_0x2f884b],_0x4099f7=[_0x4ce6f3];
if(!_0x242ab2||!_0x5a0ac6)return _0x2f884b===_0x55cc39?-0x1:_0x4ce6f3===_0x55cc39?0x1:_0x242ab2?-0x1:_0x5a0ac6?0x1:_0x53fc4c?_0xebdb3d(_0x53fc4c,_0x2f884b)-_0xebdb3d(_0x53fc4c,_0x4ce6f3):0x0;
if(_0x242ab2===_0x5a0ac6)return _0x5d301c(_0x2f884b,_0x4ce6f3);
for(_0x242ab2=_0x2f884b;
_0x242ab2=_0x242ab2['parentNode'];
)_0xa54c34['unshift'](_0x242ab2);
for(_0x242ab2=_0x4ce6f3;
_0x242ab2=_0x242ab2['parentNode'];
)_0x4099f7['unshift'](_0x242ab2);
for(;
_0xa54c34[_0x1fcbfe]===_0x4099f7[_0x1fcbfe];
)_0x1fcbfe++;
return _0x1fcbfe?_0x5d301c(_0xa54c34[_0x1fcbfe],_0x4099f7[_0x1fcbfe]):_0xa54c34[_0x1fcbfe]===_0x3225de?-0x1:_0x4099f7[_0x1fcbfe]===_0x3225de?0x1:0x0;

},_0x55cc39):_0x55cc39;

},_0x1a7239['matches']=function(_0x2a236f,_0x51d9f1){
return _0x1a7239(_0x2a236f,null,null,_0x51d9f1);

},_0x1a7239['matchesSelector']=function(_0x480577,_0x194d6b){
if((_0x480577['ownerDocument']||_0x480577)!==_0x55cc39&&_0x11bdd2(_0x480577),_0x194d6b=_0x194d6b['replace'](_0xdc1cd5,'=\x27$1\x27]'),_0x431f53['matchesSelector']&&_0x21dbb9&&!_0xa782dc[_0x194d6b+'\x20']&&(!_0x18ebc9||!_0x18ebc9['test'](_0x194d6b))&&(!_0xdd3ea9||!_0xdd3ea9['test'](_0x194d6b)))try{
var _0xbd1b91=_0x12e3df['call'](_0x480577,_0x194d6b);
if(_0xbd1b91||_0x431f53['disconnectedMatch']||_0x480577['document']&&0xb!==_0x480577['document']['nodeType'])return _0xbd1b91;

}catch(_0x4c51c0){

}return 0x0<_0x1a7239(_0x194d6b,_0x55cc39,null,[_0x480577])['length'];

},_0x1a7239['contains']=function(_0x316d0d,_0x3cfc62){
return(_0x316d0d['ownerDocument']||_0x316d0d)!==_0x55cc39&&_0x11bdd2(_0x316d0d),_0x3343f(_0x316d0d,_0x3cfc62);

},_0x1a7239['attr']=function(_0x5c0dc9,_0x433859){
(_0x5c0dc9['ownerDocument']||_0x5c0dc9)!==_0x55cc39&&_0x11bdd2(_0x5c0dc9);
var _0x93e6e9=_0x17c8ec['attrHandle'][_0x433859['toLowerCase']()],_0x93e6e9=_0x93e6e9&&_0x5b5346['call'](_0x17c8ec['attrHandle'],_0x433859['toLowerCase']())?_0x93e6e9(_0x5c0dc9,_0x433859,!_0x21dbb9):void 0x0;
return void 0x0!==_0x93e6e9?_0x93e6e9:_0x431f53['attributes']||!_0x21dbb9?_0x5c0dc9['getAttribute'](_0x433859):(_0x93e6e9=_0x5c0dc9['getAttributeNode'](_0x433859))&&_0x93e6e9['specified']?_0x93e6e9['value']:null;

},_0x1a7239['escape']=function(_0x3a5f90){
return(_0x3a5f90+'')['replace'](_0x3fc6e9,_0x3054d3);

},_0x1a7239['error']=function(_0x3e8a70){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x3e8a70);

},_0x1a7239['uniqueSort']=function(_0x333876){
var _0x155fb1,_0x3635a9=[],_0x3ac5cd=0x0,_0x9e64a4=0x0;
if(_0x5d91e4=!_0x431f53['detectDuplicates'],_0x53fc4c=!_0x431f53['sortStable']&&_0x333876['slice'](0x0),_0x333876['sort'](_0x4d3ee8),_0x5d91e4){
for(;
_0x155fb1=_0x333876[_0x9e64a4++];
)_0x155fb1===_0x333876[_0x9e64a4]&&(_0x3ac5cd=_0x3635a9['push'](_0x9e64a4));
for(;
_0x3ac5cd--;
)_0x333876['splice'](_0x3635a9[_0x3ac5cd],0x1);

}return _0x53fc4c=null,_0x333876;

},_0x3fb1cc=_0x1a7239['getText']=function(_0x571004){
var _0x151d5c,_0x421508='',_0x4f84d6=0x0;
if(_0x151d5c=_0x571004['nodeType']){
if(0x1===_0x151d5c||0x9===_0x151d5c||0xb===_0x151d5c){
if('string'==typeof _0x571004['textContent'])return _0x571004['textContent'];
for(_0x571004=_0x571004['firstChild'];
_0x571004;
_0x571004=_0x571004['nextSibling'])_0x421508+=_0x3fb1cc(_0x571004);

}else{
if(0x3===_0x151d5c||0x4===_0x151d5c)return _0x571004['nodeValue'];

}
}else{
for(;
_0x151d5c=_0x571004[_0x4f84d6++];
)_0x421508+=_0x3fb1cc(_0x151d5c);

}return _0x421508;

},_0x17c8ec=_0x1a7239['selectors']={
'cacheLength':0x32,'createPseudo':_0x38fa6f,'match':_0x2d793c,'attrHandle':{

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
'ATTR':function(_0x134487){
return _0x134487[0x1]=_0x134487[0x1]['replace'](_0x6265e,_0x583001),_0x134487[0x3]=(_0x134487[0x3]||_0x134487[0x4]||_0x134487[0x5]||'')['replace'](_0x6265e,_0x583001),'~='===_0x134487[0x2]&&(_0x134487[0x3]='\x20'+_0x134487[0x3]+'\x20'),_0x134487['slice'](0x0,0x4);

},'CHILD':function(_0x1b4fc1){
return _0x1b4fc1[0x1]=_0x1b4fc1[0x1]['toLowerCase'](),'nth'===_0x1b4fc1[0x1]['slice'](0x0,0x3)?(_0x1b4fc1[0x3]||_0x1a7239['error'](_0x1b4fc1[0x0]),_0x1b4fc1[0x4]=+(_0x1b4fc1[0x4]?_0x1b4fc1[0x5]+(_0x1b4fc1[0x6]||0x1):0x2*('even'===_0x1b4fc1[0x3]||'odd'===_0x1b4fc1[0x3])),_0x1b4fc1[0x5]=+(_0x1b4fc1[0x7]+_0x1b4fc1[0x8]||'odd'===_0x1b4fc1[0x3])):_0x1b4fc1[0x3]&&_0x1a7239['error'](_0x1b4fc1[0x0]),_0x1b4fc1;

},'PSEUDO':function(_0x47b60d){
var _0x2a0976,_0x407108=!_0x47b60d[0x6]&&_0x47b60d[0x2];
return _0x2d793c['CHILD']['test'](_0x47b60d[0x0])?null:(_0x47b60d[0x3]?_0x47b60d[0x2]=_0x47b60d[0x4]||_0x47b60d[0x5]||'':_0x407108&&_0x4bc0f4['test'](_0x407108)&&(_0x2a0976=_0x27f75e(_0x407108,!0x0))&&(_0x2a0976=_0x407108['indexOf'](')',_0x407108['length']-_0x2a0976)-_0x407108['length'])&&(_0x47b60d[0x0]=_0x47b60d[0x0]['slice'](0x0,_0x2a0976),_0x47b60d[0x2]=_0x407108['slice'](0x0,_0x2a0976)),_0x47b60d['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0xb8914d){
var _0x5ceabb=_0xb8914d['replace'](_0x6265e,_0x583001)['toLowerCase']();
return'*'===_0xb8914d?function(){
return!0x0;

}:function(_0x3b429f){
return _0x3b429f['nodeName']&&_0x3b429f['nodeName']['toLowerCase']()===_0x5ceabb;

};

},'CLASS':function(_0x36aeae){
var _0x5a6eaa=_0x5e60e1[_0x36aeae+'\x20'];
return _0x5a6eaa||(_0x5a6eaa=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x36aeae+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x5e60e1(_0x36aeae,function(_0x433015){
return _0x5a6eaa['test']('string'==typeof _0x433015['className']&&_0x433015['className']||'undefined'!=typeof _0x433015['getAttribute']&&_0x433015['getAttribute']('class')||'');

});

},'ATTR':function(_0x4fb6f0,_0x79082a,_0x59bc46){
return function(_0x1ec8c8){
return _0x1ec8c8=_0x1a7239['attr'](_0x1ec8c8,_0x4fb6f0),null==_0x1ec8c8?'!='===_0x79082a:!_0x79082a||(_0x1ec8c8+='','='===_0x79082a?_0x1ec8c8===_0x59bc46:'!='===_0x79082a?_0x1ec8c8!==_0x59bc46:'^='===_0x79082a?_0x59bc46&&0x0===_0x1ec8c8['indexOf'](_0x59bc46):'*='===_0x79082a?_0x59bc46&&-0x1<_0x1ec8c8['indexOf'](_0x59bc46):'$='===_0x79082a?_0x59bc46&&_0x1ec8c8['slice'](-_0x59bc46['length'])===_0x59bc46:'~='===_0x79082a?-0x1<('\x20'+_0x1ec8c8['replace'](_0x50e2e1,'\x20')+'\x20')['indexOf'](_0x59bc46):'|='===_0x79082a&&(_0x1ec8c8===_0x59bc46||_0x1ec8c8['slice'](0x0,_0x59bc46['length']+0x1)===_0x59bc46+'-'));

};

},'CHILD':function(_0x3de3d9,_0x367ae7,_0x31e528,_0x4a9788,_0x638a87){
var _0x4cbb14='nth'!==_0x3de3d9['slice'](0x0,0x3),_0x4adcbb='last'!==_0x3de3d9['slice'](-0x4),_0x39f3a7='of-type'===_0x367ae7;
return 0x1===_0x4a9788&&0x0===_0x638a87?function(_0x1f12de){
return!!_0x1f12de['parentNode'];

}:function(_0x2a32b6,_0x55adfd,_0x130d5e){
var _0x5a3ddb,_0x55b995,_0x54f5c8,_0x247f11,_0x5d4039,_0x467835;
_0x55adfd=_0x4cbb14!==_0x4adcbb?'nextSibling':'previousSibling';
var _0x34c5f4=_0x2a32b6['parentNode'],_0x3fac55=_0x39f3a7&&_0x2a32b6['nodeName']['toLowerCase']();
_0x130d5e=!_0x130d5e&&!_0x39f3a7;
var _0x1619ec=!0x1;
if(_0x34c5f4){
if(_0x4cbb14){
for(;
_0x55adfd;
){
for(_0x247f11=_0x2a32b6;
_0x247f11=_0x247f11[_0x55adfd];
)if(_0x39f3a7?_0x247f11['nodeName']['toLowerCase']()===_0x3fac55:0x1===_0x247f11['nodeType'])return!0x1;
_0x467835=_0x55adfd='only'===_0x3de3d9&&!_0x467835&&'nextSibling';

}return!0x0;

}if(_0x467835=[_0x4adcbb?_0x34c5f4['firstChild']:_0x34c5f4['lastChild']],_0x4adcbb&&_0x130d5e){
_0x247f11=_0x34c5f4,_0x54f5c8=_0x247f11[_0x264f7d]||(_0x247f11[_0x264f7d]={

}),_0x55b995=_0x54f5c8[_0x247f11['uniqueID']]||(_0x54f5c8[_0x247f11['uniqueID']]={

}),_0x5a3ddb=_0x55b995[_0x3de3d9]||[],_0x1619ec=(_0x5d4039=_0x5a3ddb[0x0]===_0x197d1b&&_0x5a3ddb[0x1])&&_0x5a3ddb[0x2];
for(_0x247f11=_0x5d4039&&_0x34c5f4['childNodes'][_0x5d4039];
_0x247f11=++_0x5d4039&&_0x247f11&&_0x247f11[_0x55adfd]||(_0x1619ec=_0x5d4039=0x0)||_0x467835['pop']();
)if(0x1===_0x247f11['nodeType']&&++_0x1619ec&&_0x247f11===_0x2a32b6){
_0x55b995[_0x3de3d9]=[_0x197d1b,_0x5d4039,_0x1619ec];
break;

}
}else{
if(_0x130d5e&&(_0x247f11=_0x2a32b6,_0x54f5c8=_0x247f11[_0x264f7d]||(_0x247f11[_0x264f7d]={

}),_0x55b995=_0x54f5c8[_0x247f11['uniqueID']]||(_0x54f5c8[_0x247f11['uniqueID']]={

}),_0x5a3ddb=_0x55b995[_0x3de3d9]||[],_0x5d4039=_0x5a3ddb[0x0]===_0x197d1b&&_0x5a3ddb[0x1],_0x1619ec=_0x5d4039),!0x1===_0x1619ec){
for(;
(_0x247f11=++_0x5d4039&&_0x247f11&&_0x247f11[_0x55adfd]||(_0x1619ec=_0x5d4039=0x0)||_0x467835['pop']())&&(!(_0x39f3a7?_0x247f11['nodeName']['toLowerCase']()===_0x3fac55:0x1===_0x247f11['nodeType'])||!++_0x1619ec||!(_0x130d5e&&(_0x54f5c8=_0x247f11[_0x264f7d]||(_0x247f11[_0x264f7d]={

}),_0x55b995=_0x54f5c8[_0x247f11['uniqueID']]||(_0x54f5c8[_0x247f11['uniqueID']]={

}),_0x55b995[_0x3de3d9]=[_0x197d1b,_0x1619ec]),_0x247f11===_0x2a32b6));
);

}
}return _0x1619ec-=_0x638a87,_0x1619ec===_0x4a9788||0x0===_0x1619ec%_0x4a9788&&0x0<=_0x1619ec/_0x4a9788;

}
};

},'PSEUDO':function(_0xbb0f0d,_0x6151d4){
var _0x43cd84,_0x4f3797=_0x17c8ec['pseudos'][_0xbb0f0d]||_0x17c8ec['setFilters'][_0xbb0f0d['toLowerCase']()]||_0x1a7239['error']('unsupported\x20pseudo:\x20'+_0xbb0f0d);
return _0x4f3797[_0x264f7d]?_0x4f3797(_0x6151d4):0x1<_0x4f3797['length']?(_0x43cd84=[_0xbb0f0d,_0xbb0f0d,'',_0x6151d4],_0x17c8ec['setFilters']['hasOwnProperty'](_0xbb0f0d['toLowerCase']())?_0x38fa6f(function(_0x5eb1d7,_0x504299){
for(var _0x20e48b,_0x4e5fa5=_0x4f3797(_0x5eb1d7,_0x6151d4),_0x34dd44=_0x4e5fa5['length'];
_0x34dd44--;
)_0x20e48b=_0xebdb3d(_0x5eb1d7,_0x4e5fa5[_0x34dd44]),_0x5eb1d7[_0x20e48b]=!(_0x504299[_0x20e48b]=_0x4e5fa5[_0x34dd44]);

}):function(_0x1d3236){
return _0x4f3797(_0x1d3236,0x0,_0x43cd84);

}):_0x4f3797;

}
},'pseudos':{
'not':_0x38fa6f(function(_0xa71a4f){
var _0xcbaa7a=[],_0x4bea38=[],_0x3d7ac5=_0x213be7(_0xa71a4f['replace'](_0xce65fb,'$1'));
return _0x3d7ac5[_0x264f7d]?_0x38fa6f(function(_0x5b7951,_0x323a47,_0x5ac785,_0x20045b){
var _0x2a89f7;
_0x5ac785=_0x3d7ac5(_0x5b7951,null,_0x20045b,[]);
for(_0x20045b=_0x5b7951['length'];
_0x20045b--;
)(_0x2a89f7=_0x5ac785[_0x20045b])&&(_0x5b7951[_0x20045b]=!(_0x323a47[_0x20045b]=_0x2a89f7));

}):function(_0x2779f6,_0x566a13,_0x4b889e){
return _0xcbaa7a[0x0]=_0x2779f6,_0x3d7ac5(_0xcbaa7a,null,_0x4b889e,_0x4bea38),_0xcbaa7a[0x0]=null,!_0x4bea38['pop']();

};

}),'has':_0x38fa6f(function(_0x23eee7){
return function(_0x14c48d){
return 0x0<_0x1a7239(_0x23eee7,_0x14c48d)['length'];

};

}),'contains':_0x38fa6f(function(_0x30a5b8){
return _0x30a5b8=_0x30a5b8['replace'](_0x6265e,_0x583001),function(_0x432ea7){
return-0x1<(_0x432ea7['textContent']||_0x432ea7['innerText']||_0x3fb1cc(_0x432ea7))['indexOf'](_0x30a5b8);

};

}),'lang':_0x38fa6f(function(_0x3a2805){
return _0x4ec45e['test'](_0x3a2805||'')||_0x1a7239['error']('unsupported\x20lang:\x20'+_0x3a2805),_0x3a2805=_0x3a2805['replace'](_0x6265e,_0x583001)['toLowerCase'](),function(_0x253fe1){
var _0x44e2d6;
do if(_0x44e2d6=_0x21dbb9?_0x253fe1['lang']:_0x253fe1['getAttribute']('xml:lang')||_0x253fe1['getAttribute']('lang'))return _0x44e2d6=_0x44e2d6['toLowerCase'](),_0x44e2d6===_0x3a2805||0x0===_0x44e2d6['indexOf'](_0x3a2805+'-');
while((_0x253fe1=_0x253fe1['parentNode'])&&0x1===_0x253fe1['nodeType']);
return!0x1;

};

}),'target':function(_0x718361){
var _0x2b727d=_0x14449c['location']&&_0x14449c['location']['hash'];
return _0x2b727d&&_0x2b727d['slice'](0x1)===_0x718361['id'];

},'root':function(_0x5a4cf6){
return _0x5a4cf6===_0x207353;

},'focus':function(_0x402dcb){
return _0x402dcb===_0x55cc39['activeElement']&&(!_0x55cc39['hasFocus']||_0x55cc39['hasFocus']())&&!(!_0x402dcb['type']&&!_0x402dcb['href']&&!~_0x402dcb['tabIndex']);

},'enabled':_0x419b76(!0x1),'disabled':_0x419b76(!0x0),'checked':function(_0x4b999e){
var _0x271a7c=_0x4b999e['nodeName']['toLowerCase']();
return'input'===_0x271a7c&&!!_0x4b999e['checked']||'option'===_0x271a7c&&!!_0x4b999e['selected'];

},'selected':function(_0x398c58){
return _0x398c58['parentNode']&&_0x398c58['parentNode']['selectedIndex'],!0x0===_0x398c58['selected'];

},'empty':function(_0x510080){
for(_0x510080=_0x510080['firstChild'];
_0x510080;
_0x510080=_0x510080['nextSibling'])if(0x6>_0x510080['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x2ea6d3){
return!_0x17c8ec['pseudos']['empty'](_0x2ea6d3);

},'header':function(_0x194a65){
return _0x3bdb46['test'](_0x194a65['nodeName']);

},'input':function(_0x3887a8){
return _0xc802b5['test'](_0x3887a8['nodeName']);

},'button':function(_0x40bf2a){
var _0x2c4185=_0x40bf2a['nodeName']['toLowerCase']();
return'input'===_0x2c4185&&'button'===_0x40bf2a['type']||'button'===_0x2c4185;

},'text':function(_0x36b1f7){
var _0x429cb4;
return'input'===_0x36b1f7['nodeName']['toLowerCase']()&&'text'===_0x36b1f7['type']&&(null==(_0x429cb4=_0x36b1f7['getAttribute']('type'))||'text'===_0x429cb4['toLowerCase']());

},'first':_0x4a828b(function(){
return[0x0];

}),'last':_0x4a828b(function(_0x56553f,_0x1eafe0){
return[_0x1eafe0-0x1];

}),'eq':_0x4a828b(function(_0x14bb8f,_0x494ae4,_0xf9785b){
return[0x0>_0xf9785b?_0xf9785b+_0x494ae4:_0xf9785b];

}),'even':_0x4a828b(function(_0x15f1f1,_0x35173f){
for(var _0xd54410=0x0;
_0xd54410<_0x35173f;
_0xd54410+=0x2)_0x15f1f1['push'](_0xd54410);
return _0x15f1f1;

}),'odd':_0x4a828b(function(_0x50800c,_0x4fe965){
for(var _0x2c7de3=0x1;
_0x2c7de3<_0x4fe965;
_0x2c7de3+=0x2)_0x50800c['push'](_0x2c7de3);
return _0x50800c;

}),'lt':_0x4a828b(function(_0x245064,_0x481035,_0x5f2fa7){
for(_0x481035=0x0>_0x5f2fa7?_0x5f2fa7+_0x481035:_0x5f2fa7;
0x0<=--_0x481035;
)_0x245064['push'](_0x481035);
return _0x245064;

}),'gt':_0x4a828b(function(_0x5e5c2e,_0x6ec752,_0x16aa96){
for(_0x16aa96=0x0>_0x16aa96?_0x16aa96+_0x6ec752:_0x16aa96;
++_0x16aa96<_0x6ec752;
)_0x5e5c2e['push'](_0x16aa96);
return _0x5e5c2e;

})
}
},_0x17c8ec['pseudos']['nth']=_0x17c8ec['pseudos']['eq'];
for(_0x2338b1 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x17c8ec['pseudos'][_0x2338b1]=_0x22c0f2(_0x2338b1);
for(_0x2338b1 in{
'submit':!0x0,'reset':!0x0
})_0x17c8ec['pseudos'][_0x2338b1]=_0x3dfa9e(_0x2338b1);
_0x37be9a['prototype']=_0x17c8ec['filters']=_0x17c8ec['pseudos'],_0x17c8ec['setFilters']=new _0x37be9a(),_0x27f75e=_0x1a7239['tokenize']=function(_0xb44d8d,_0x4cb2e4){
var _0x11e693,_0x23d531,_0x438454,_0x249e04,_0x1e2ac4,_0x15e33f,_0xa13392;
if(_0x1e2ac4=_0x27e7e0[_0xb44d8d+'\x20'])return _0x4cb2e4?0x0:_0x1e2ac4['slice'](0x0);
_0x1e2ac4=_0xb44d8d,_0x15e33f=[];
for(_0xa13392=_0x17c8ec['preFilter'];
_0x1e2ac4;
){
_0x11e693&&!(_0x23d531=_0x1b64d9['exec'](_0x1e2ac4))||(_0x23d531&&(_0x1e2ac4=_0x1e2ac4['slice'](_0x23d531[0x0]['length'])||_0x1e2ac4),_0x15e33f['push'](_0x438454=[])),_0x11e693=!0x1,(_0x23d531=_0x1df802['exec'](_0x1e2ac4))&&(_0x11e693=_0x23d531['shift'](),_0x438454['push']({
'value':_0x11e693,'type':_0x23d531[0x0]['replace'](_0xce65fb,'\x20')
}),_0x1e2ac4=_0x1e2ac4['slice'](_0x11e693['length']));
for(_0x249e04 in _0x17c8ec['filter'])!(_0x23d531=_0x2d793c[_0x249e04]['exec'](_0x1e2ac4))||_0xa13392[_0x249e04]&&!(_0x23d531=_0xa13392[_0x249e04](_0x23d531))||(_0x11e693=_0x23d531['shift'](),_0x438454['push']({
'value':_0x11e693,'type':_0x249e04,'matches':_0x23d531
}),_0x1e2ac4=_0x1e2ac4['slice'](_0x11e693['length']));
if(!_0x11e693)break;

}return _0x4cb2e4?_0x1e2ac4['length']:_0x1e2ac4?_0x1a7239['error'](_0xb44d8d):_0x27e7e0(_0xb44d8d,_0x15e33f)['slice'](0x0);

},_0x3f1db6=(_0x213be7=_0x1a7239['compile']=function(_0x5c631d,_0x5cb07c){
var _0x54c539,_0x55ceb9=[],_0x3c7931=[],_0x289b55=_0xa782dc[_0x5c631d+'\x20'];
if(!_0x289b55){
_0x5cb07c||(_0x5cb07c=_0x27f75e(_0x5c631d));
for(_0x54c539=_0x5cb07c['length'];
_0x54c539--;
)_0x289b55=_0x2e6c95(_0x5cb07c[_0x54c539]),_0x289b55[_0x264f7d]?_0x55ceb9['push'](_0x289b55):_0x3c7931['push'](_0x289b55);
_0x54c539=_0xa782dc;
var _0x3c7ad6=0x0<_0x55ceb9['length'],_0x3c1fe8=0x0<_0x3c7931['length'],_0x289b55=function(_0x47c181,_0x2ebd2a,_0x37b8a2,_0x16365d,_0x5ae09b){
var _0x1c0d6f,_0x491672,_0x1851d1,_0x43fdaf=0x0,_0xa8ff21='0',_0x10d40e=_0x47c181&&[],_0x103a34=[],_0x539c58=_0x8e9a4e,_0x2e90e8=_0x47c181||_0x3c1fe8&&_0x17c8ec['find']['TAG']('*',_0x5ae09b),_0x1f926f=_0x197d1b+=null==_0x539c58?0x1:Math['random']()||0.1,_0x541c7d=_0x2e90e8['length'];
for(_0x5ae09b&&(_0x8e9a4e=_0x2ebd2a===_0x55cc39||_0x2ebd2a||_0x5ae09b);
_0xa8ff21!==_0x541c7d&&null!=(_0x1c0d6f=_0x2e90e8[_0xa8ff21]);
_0xa8ff21++){
if(_0x3c1fe8&&_0x1c0d6f){
_0x491672=0x0;
for(_0x2ebd2a||_0x1c0d6f['ownerDocument']===_0x55cc39||(_0x11bdd2(_0x1c0d6f),_0x37b8a2=!_0x21dbb9);
_0x1851d1=_0x3c7931[_0x491672++];
)if(_0x1851d1(_0x1c0d6f,_0x2ebd2a||_0x55cc39,_0x37b8a2)){
_0x16365d['push'](_0x1c0d6f);
break;

}_0x5ae09b&&(_0x197d1b=_0x1f926f);

}_0x3c7ad6&&((_0x1c0d6f=!_0x1851d1&&_0x1c0d6f)&&_0x43fdaf--,_0x47c181&&_0x10d40e['push'](_0x1c0d6f));

}if(_0x43fdaf+=_0xa8ff21,_0x3c7ad6&&_0xa8ff21!==_0x43fdaf){
for(_0x491672=0x0;
_0x1851d1=_0x55ceb9[_0x491672++];
)_0x1851d1(_0x10d40e,_0x103a34,_0x2ebd2a,_0x37b8a2);
if(_0x47c181){
if(0x0<_0x43fdaf){
for(;
_0xa8ff21--;
)_0x10d40e[_0xa8ff21]||_0x103a34[_0xa8ff21]||(_0x103a34[_0xa8ff21]=_0x59090c['call'](_0x16365d));

}_0x103a34=_0x1b8257(_0x103a34);

}_0xcf1355['apply'](_0x16365d,_0x103a34),_0x5ae09b&&!_0x47c181&&0x0<_0x103a34['length']&&0x1<_0x43fdaf+_0x55ceb9['length']&&_0x1a7239['uniqueSort'](_0x16365d);

}return _0x5ae09b&&(_0x197d1b=_0x1f926f,_0x8e9a4e=_0x539c58),_0x10d40e;

},_0x289b55=_0x3c7ad6?_0x38fa6f(_0x289b55):_0x289b55,_0x289b55=_0x54c539(_0x5c631d,_0x289b55);
_0x289b55['selector']=_0x5c631d;

}return _0x289b55;

},_0x346722=_0x1a7239['select']=function(_0x512157,_0x277b8c,_0x4e5d03,_0x31c504){
var _0x52bd6f,_0x36d21d,_0xa5be2b,_0x5c7bbd,_0x4db609,_0x9a5105='function'==typeof _0x512157&&_0x512157,_0x1c1279=!_0x31c504&&_0x27f75e(_0x512157=_0x9a5105['selector']||_0x512157);
if(_0x4e5d03=_0x4e5d03||[],0x1===_0x1c1279['length']){
if(_0x36d21d=_0x1c1279[0x0]=_0x1c1279[0x0]['slice'](0x0),0x2<_0x36d21d['length']&&'ID'===(_0xa5be2b=_0x36d21d[0x0])['type']&&0x9===_0x277b8c['nodeType']&&_0x21dbb9&&_0x17c8ec['relative'][_0x36d21d[0x1]['type']]){
if(_0x277b8c=(_0x17c8ec['find']['ID'](_0xa5be2b['matches'][0x0]['replace'](_0x6265e,_0x583001),_0x277b8c)||[])[0x0],!_0x277b8c)return _0x4e5d03;
_0x9a5105&&(_0x277b8c=_0x277b8c['parentNode']),_0x512157=_0x512157['slice'](_0x36d21d['shift']()['value']['length']);

}for(_0x52bd6f=_0x2d793c['needsContext']['test'](_0x512157)?0x0:_0x36d21d['length'];
_0x52bd6f--&&!(_0xa5be2b=_0x36d21d[_0x52bd6f],_0x17c8ec['relative'][_0x5c7bbd=_0xa5be2b['type']]);
)if((_0x4db609=_0x17c8ec['find'][_0x5c7bbd])&&(_0x31c504=_0x4db609(_0xa5be2b['matches'][0x0]['replace'](_0x6265e,_0x583001),_0x33d3c8['test'](_0x36d21d[0x0]['type'])&&_0x51b2a8(_0x277b8c['parentNode'])||_0x277b8c))){
if(_0x36d21d['splice'](_0x52bd6f,0x1),_0x512157=_0x31c504['length']&&_0xd94735(_0x36d21d),!_0x512157)return _0xcf1355['apply'](_0x4e5d03,_0x31c504),_0x4e5d03;
break;

}
}return(_0x9a5105||_0x213be7(_0x512157,_0x1c1279))(_0x31c504,_0x277b8c,!_0x21dbb9,_0x4e5d03,!_0x277b8c||_0x33d3c8['test'](_0x512157)&&_0x51b2a8(_0x277b8c['parentNode'])||_0x277b8c),_0x4e5d03;

},_0x431f53['sortStable']=_0x264f7d['split']('')['sort'](_0x4d3ee8)['join']('')===_0x264f7d,_0x431f53['detectDuplicates']=!!_0x5d91e4,_0x11bdd2(),_0x431f53['sortDetached']=_0x3b118c(function(_0x557701){
return 0x1&_0x557701['compareDocumentPosition'](_0x55cc39['createElement']('fieldset'));

}),_0x3b118c(function(_0x1d266f){
return _0x1d266f['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x1d266f['firstChild']['getAttribute']('href');

})||_0x8a718d('type|href|height|width',function(_0x5be25,_0x138275,_0x3e7de1){
if(!_0x3e7de1)return _0x5be25['getAttribute'](_0x138275,'type'===_0x138275['toLowerCase']()?0x1:0x2);

}),_0x431f53['attributes']&&_0x3b118c(function(_0x2973b8){
return _0x2973b8['innerHTML']='<input/>',_0x2973b8['firstChild']['setAttribute']('value',''),''===_0x2973b8['firstChild']['getAttribute']('value');

})||_0x8a718d('value',function(_0x16cb94,_0x3b3abb,_0x2c4ae3){
if(!_0x2c4ae3&&'input'===_0x16cb94['nodeName']['toLowerCase']())return _0x16cb94['defaultValue'];

}),_0x3b118c(function(_0x7452ea){
return null==_0x7452ea['getAttribute']('disabled');

})||_0x8a718d('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x277ca8,_0x3f7dc6,_0x1f7fb7){
var _0x2ec2fa;
if(!_0x1f7fb7)return!0x0===_0x277ca8[_0x3f7dc6]?_0x3f7dc6['toLowerCase']():(_0x2ec2fa=_0x277ca8['getAttributeNode'](_0x3f7dc6))&&_0x2ec2fa['specified']?_0x2ec2fa['value']:null;

}),_0x1a7239),_0x4d29db['find']=_0x3f1db6,_0x4d29db['expr']=_0x3f1db6['selectors'],_0x4d29db['expr'][':']=_0x4d29db['expr']['pseudos'],_0x4d29db['uniqueSort']=_0x4d29db['unique']=_0x3f1db6['uniqueSort'],_0x4d29db['text']=_0x3f1db6['getText'],_0x4d29db['isXMLDoc']=_0x3f1db6['isXML'],_0x4d29db['contains']=_0x3f1db6['contains'],_0x4d29db['escapeSelector']=_0x3f1db6['escape'];
var _0x8c03e9=function(_0x3b43a1,_0x5bb3f3,_0x2890cb){
for(var _0x3ee414=[],_0x1e7a40=void 0x0!==_0x2890cb;
(_0x3b43a1=_0x3b43a1[_0x5bb3f3])&&0x9!==_0x3b43a1['nodeType'];
)if(0x1===_0x3b43a1['nodeType']){
if(_0x1e7a40&&_0x4d29db(_0x3b43a1)['is'](_0x2890cb))break;
_0x3ee414['push'](_0x3b43a1);

}return _0x3ee414;

},_0x149b55=function(_0x590819,_0x33e4c9){
for(var _0x11b598=[];
_0x590819;
_0x590819=_0x590819['nextSibling'])0x1===_0x590819['nodeType']&&_0x590819!==_0x33e4c9&&_0x11b598['push'](_0x590819);
return _0x11b598;

},_0x5cfb38=_0x4d29db['expr']['match']['needsContext'],_0x848a89=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x38a741=/^.[^:#\[\.,]*$/;
_0x4d29db['filter']=function(_0x1d2670,_0x99dff2,_0x4eacd3){
var _0x4b564b=_0x99dff2[0x0];
return _0x4eacd3&&(_0x1d2670=':not('+_0x1d2670+')'),0x1===_0x99dff2['length']&&0x1===_0x4b564b['nodeType']?_0x4d29db['find']['matchesSelector'](_0x4b564b,_0x1d2670)?[_0x4b564b]:[]:_0x4d29db['find']['matches'](_0x1d2670,_0x4d29db['grep'](_0x99dff2,function(_0x2ca7ec){
return 0x1===_0x2ca7ec['nodeType'];

}));

},_0x4d29db['fn']['extend']({
'find':function(_0x70aa25){
var _0x5291bd,_0x39bd1d,_0x46a67a=this['length'],_0x2fe755=this;
if('string'!=typeof _0x70aa25)return this['pushStack'](_0x4d29db(_0x70aa25)['filter'](function(){
for(_0x5291bd=0x0;
_0x5291bd<_0x46a67a;
_0x5291bd++)if(_0x4d29db['contains'](_0x2fe755[_0x5291bd],this))return!0x0;

}));
_0x39bd1d=this['pushStack']([]);
for(_0x5291bd=0x0;
_0x5291bd<_0x46a67a;
_0x5291bd++)_0x4d29db['find'](_0x70aa25,_0x2fe755[_0x5291bd],_0x39bd1d);
return 0x1<_0x46a67a?_0x4d29db['uniqueSort'](_0x39bd1d):_0x39bd1d;

},'filter':function(_0x4de3fa){
return this['pushStack'](_0x27551d(this,_0x4de3fa||[],!0x1));

},'not':function(_0x53ebfc){
return this['pushStack'](_0x27551d(this,_0x53ebfc||[],!0x0));

},'is':function(_0x289cfe){
return!!_0x27551d(this,'string'==typeof _0x289cfe&&_0x5cfb38['test'](_0x289cfe)?_0x4d29db(_0x289cfe):_0x289cfe||[],!0x1)['length'];

}
});
var _0x1f5fb4,_0x2055c5=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x4d29db['fn']['init']=function(_0x1cea8e,_0x175e90,_0x3be862){
var _0x2dded4,_0xac8b5c;
if(!_0x1cea8e)return this;
if(_0x3be862=_0x3be862||_0x1f5fb4,'string'==typeof _0x1cea8e){
if(_0x2dded4='<'===_0x1cea8e[0x0]&&'>'===_0x1cea8e[_0x1cea8e['length']-0x1]&&0x3<=_0x1cea8e['length']?[null,_0x1cea8e,null]:_0x2055c5['exec'](_0x1cea8e),!_0x2dded4||!_0x2dded4[0x1]&&_0x175e90)return!_0x175e90||_0x175e90['jquery']?(_0x175e90||_0x3be862)['find'](_0x1cea8e):this['constructor'](_0x175e90)['find'](_0x1cea8e);
if(_0x2dded4[0x1]){
if(_0x175e90=_0x175e90 instanceof _0x4d29db?_0x175e90[0x0]:_0x175e90,_0x4d29db['merge'](this,_0x4d29db['parseHTML'](_0x2dded4[0x1],_0x175e90&&_0x175e90['nodeType']?_0x175e90['ownerDocument']||_0x175e90:_0x49a4c9,!0x0)),_0x848a89['test'](_0x2dded4[0x1])&&_0x4d29db['isPlainObject'](_0x175e90)){
for(_0x2dded4 in _0x175e90)_0x4d29db['isFunction'](this[_0x2dded4])?this[_0x2dded4](_0x175e90[_0x2dded4]):this['attr'](_0x2dded4,_0x175e90[_0x2dded4]);

}return this;

}return _0xac8b5c=_0x49a4c9['getElementById'](_0x2dded4[0x2]),_0xac8b5c&&(this[0x0]=_0xac8b5c,this['length']=0x1),this;

}return _0x1cea8e['nodeType']?(this[0x0]=_0x1cea8e,this['length']=0x1,this):_0x4d29db['isFunction'](_0x1cea8e)?void 0x0!==_0x3be862['ready']?_0x3be862['ready'](_0x1cea8e):_0x1cea8e(_0x4d29db):_0x4d29db['makeArray'](_0x1cea8e,this);

})['prototype']=_0x4d29db['fn'],_0x1f5fb4=_0x4d29db(_0x49a4c9);
var _0x3ba555=/^(?:parents|prev(?:Until|All))/,_0x5bbf05={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x4d29db['fn']['extend']({
'has':function(_0x4f2f21){
var _0x188de7=_0x4d29db(_0x4f2f21,this),_0x176b91=_0x188de7['length'];
return this['filter'](function(){
for(var _0x27d7a6=0x0;
_0x27d7a6<_0x176b91;
_0x27d7a6++)if(_0x4d29db['contains'](this,_0x188de7[_0x27d7a6]))return!0x0;

});

},'closest':function(_0xb267a0,_0x5afa16){
var _0x2c3109,_0x36dc5e=0x0,_0x51712c=this['length'],_0x4e7097=[],_0xa7dd3e='string'!=typeof _0xb267a0&&_0x4d29db(_0xb267a0);
if(!_0x5cfb38['test'](_0xb267a0)){
for(;
_0x36dc5e<_0x51712c;
_0x36dc5e++)for(_0x2c3109=this[_0x36dc5e];
_0x2c3109&&_0x2c3109!==_0x5afa16;
_0x2c3109=_0x2c3109['parentNode'])if(0xb>_0x2c3109['nodeType']&&(_0xa7dd3e?-0x1<_0xa7dd3e['index'](_0x2c3109):0x1===_0x2c3109['nodeType']&&_0x4d29db['find']['matchesSelector'](_0x2c3109,_0xb267a0))){
_0x4e7097['push'](_0x2c3109);
break;

}
}return this['pushStack'](0x1<_0x4e7097['length']?_0x4d29db['uniqueSort'](_0x4e7097):_0x4e7097);

},'index':function(_0x2cc7fc){
return _0x2cc7fc?'string'==typeof _0x2cc7fc?_0x220490['call'](_0x4d29db(_0x2cc7fc),this[0x0]):_0x220490['call'](this,_0x2cc7fc['jquery']?_0x2cc7fc[0x0]:_0x2cc7fc):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x31ca3a,_0x2a48e9){
return this['pushStack'](_0x4d29db['uniqueSort'](_0x4d29db['merge'](this['get'](),_0x4d29db(_0x31ca3a,_0x2a48e9))));

},'addBack':function(_0x43cd1c){
return this['add'](null==_0x43cd1c?this['prevObject']:this['prevObject']['filter'](_0x43cd1c));

}
}),_0x4d29db['each']({
'parent':function(_0x11c028){
return(_0x11c028=_0x11c028['parentNode'])&&0xb!==_0x11c028['nodeType']?_0x11c028:null;

},'parents':function(_0x436677){
return _0x8c03e9(_0x436677,'parentNode');

},'parentsUntil':function(_0x4d892b,_0x2b8afa,_0x231b3f){
return _0x8c03e9(_0x4d892b,'parentNode',_0x231b3f);

},'next':function(_0x433df1){
return _0x534076(_0x433df1,'nextSibling');

},'prev':function(_0x37f234){
return _0x534076(_0x37f234,'previousSibling');

},'nextAll':function(_0x4cd2e3){
return _0x8c03e9(_0x4cd2e3,'nextSibling');

},'prevAll':function(_0x582438){
return _0x8c03e9(_0x582438,'previousSibling');

},'nextUntil':function(_0x338085,_0x43fd57,_0x6fe2a1){
return _0x8c03e9(_0x338085,'nextSibling',_0x6fe2a1);

},'prevUntil':function(_0x551922,_0x2afb54,_0x350507){
return _0x8c03e9(_0x551922,'previousSibling',_0x350507);

},'siblings':function(_0x4670dc){
return _0x149b55((_0x4670dc['parentNode']||{

})['firstChild'],_0x4670dc);

},'children':function(_0x24a91e){
return _0x149b55(_0x24a91e['firstChild']);

},'contents':function(_0x2e15f2){
return _0x140c6a(_0x2e15f2,'iframe')?_0x2e15f2['contentDocument']:(_0x140c6a(_0x2e15f2,'template')&&(_0x2e15f2=_0x2e15f2['content']||_0x2e15f2),_0x4d29db['merge']([],_0x2e15f2['childNodes']));

}
},function(_0x3673de,_0x26e3f5){
_0x4d29db['fn'][_0x3673de]=function(_0x3233c2,_0x16529a){
var _0x326a05=_0x4d29db['map'](this,_0x26e3f5,_0x3233c2);
return'Until'!==_0x3673de['slice'](-0x5)&&(_0x16529a=_0x3233c2),_0x16529a&&'string'==typeof _0x16529a&&(_0x326a05=_0x4d29db['filter'](_0x16529a,_0x326a05)),0x1<this['length']&&(_0x5bbf05[_0x3673de]||_0x4d29db['uniqueSort'](_0x326a05),_0x3ba555['test'](_0x3673de)&&_0x326a05['reverse']()),this['pushStack'](_0x326a05);

};

});
var _0x383cac=/[^\x20\t\r\n\f]+/g;
_0x4d29db['Callbacks']=function(_0x435a0f){
var _0x46d2cd;
if('string'==typeof _0x435a0f){
var _0x220e20={

};
_0x46d2cd=(_0x4d29db['each'](_0x435a0f['match'](_0x383cac)||[],function(_0x47b74c,_0x2d8287){
_0x220e20[_0x2d8287]=!0x0;

}),_0x220e20);

}else _0x46d2cd=_0x4d29db['extend']({

},_0x435a0f);
_0x435a0f=_0x46d2cd;
var _0x2c57cb,_0x4fde52,_0x508cc2,_0x3ebfb5,_0x39ab42=[],_0x5df36a=[],_0x50d819=-0x1,_0xbfa395=function(){
_0x3ebfb5=_0x3ebfb5||_0x435a0f['once'];
for(_0x508cc2=_0x2c57cb=!0x0;
_0x5df36a['length'];
_0x50d819=-0x1)for(_0x4fde52=_0x5df36a['shift']();
++_0x50d819<_0x39ab42['length'];
)!0x1===_0x39ab42[_0x50d819]['apply'](_0x4fde52[0x0],_0x4fde52[0x1])&&_0x435a0f['stopOnFalse']&&(_0x50d819=_0x39ab42['length'],_0x4fde52=!0x1);
_0x435a0f['memory']||(_0x4fde52=!0x1),_0x2c57cb=!0x1,_0x3ebfb5&&(_0x39ab42=_0x4fde52?[]:'');

},_0x438bd3={
'add':function(){
return _0x39ab42&&(_0x4fde52&&!_0x2c57cb&&(_0x50d819=_0x39ab42['length']-0x1,_0x5df36a['push'](_0x4fde52)),function _0x1c1a4b(_0x2154a3){
_0x4d29db['each'](_0x2154a3,function(_0x42d48f,_0x1666e7){
_0x4d29db['isFunction'](_0x1666e7)?_0x435a0f['unique']&&_0x438bd3['has'](_0x1666e7)||_0x39ab42['push'](_0x1666e7):_0x1666e7&&_0x1666e7['length']&&'string'!==_0x4d29db['type'](_0x1666e7)&&_0x1c1a4b(_0x1666e7);

});

}(arguments),_0x4fde52&&!_0x2c57cb&&_0xbfa395()),this;

},'remove':function(){
return _0x4d29db['each'](arguments,function(_0x30718c,_0x4e4fd){
for(var _0x541524;
-0x1<(_0x541524=_0x4d29db['inArray'](_0x4e4fd,_0x39ab42,_0x541524));
)_0x39ab42['splice'](_0x541524,0x1),_0x541524<=_0x50d819&&_0x50d819--;

}),this;

},'has':function(_0x202355){
return _0x202355?-0x1<_0x4d29db['inArray'](_0x202355,_0x39ab42):0x0<_0x39ab42['length'];

},'empty':function(){
return _0x39ab42&&(_0x39ab42=[]),this;

},'disable':function(){
return _0x3ebfb5=_0x5df36a=[],_0x39ab42=_0x4fde52='',this;

},'disabled':function(){
return!_0x39ab42;

},'lock':function(){
return _0x3ebfb5=_0x5df36a=[],_0x4fde52||_0x2c57cb||(_0x39ab42=_0x4fde52=''),this;

},'locked':function(){
return!!_0x3ebfb5;

},'fireWith':function(_0x127ee3,_0x395449){
return _0x3ebfb5||(_0x395449=_0x395449||[],_0x395449=[_0x127ee3,_0x395449['slice']?_0x395449['slice']():_0x395449],_0x5df36a['push'](_0x395449),_0x2c57cb||_0xbfa395()),this;

},'fire':function(){
return _0x438bd3['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x508cc2;

}
};
return _0x438bd3;

},_0x4d29db['extend']({
'Deferred':function(_0x2c4b64){
var _0x3c1537=[['notify','progress',_0x4d29db['Callbacks']('memory'),_0x4d29db['Callbacks']('memory'),0x2],['resolve','done',_0x4d29db['Callbacks']('once\x20memory'),_0x4d29db['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x4d29db['Callbacks']('once\x20memory'),_0x4d29db['Callbacks']('once\x20memory'),0x1,'rejected']],_0x460a6c='pending',_0x5229fd={
'state':function(){
return _0x460a6c;

},'always':function(){
return _0x5f0cb0['done'](arguments)['fail'](arguments),this;

},'catch':function(_0xaa42e6){
return _0x5229fd['then'](null,_0xaa42e6);

},'pipe':function(){
var _0x16dbb7=arguments;
return _0x4d29db['Deferred'](function(_0x31fe2d){
_0x4d29db['each'](_0x3c1537,function(_0x15c923,_0x1909e6){
var _0x47ac25=_0x4d29db['isFunction'](_0x16dbb7[_0x1909e6[0x4]])&&_0x16dbb7[_0x1909e6[0x4]];
_0x5f0cb0[_0x1909e6[0x1]](function(){
var _0x5321f3=_0x47ac25&&_0x47ac25['apply'](this,arguments);
_0x5321f3&&_0x4d29db['isFunction'](_0x5321f3['promise'])?_0x5321f3['promise']()['progress'](_0x31fe2d['notify'])['done'](_0x31fe2d['resolve'])['fail'](_0x31fe2d['reject']):_0x31fe2d[_0x1909e6[0x0]+'With'](this,_0x47ac25?[_0x5321f3]:arguments);

});

}),_0x16dbb7=null;

})['promise']();

},'then':function(_0xca7922,_0x116c24,_0x273f7a){
function _0x3e1bcf(_0x31a0c4,_0x11c4ec,_0x151596,_0x50da05){
return function(){
var _0x2ff887=this,_0x5c2ed9=arguments,_0x59479c=function(){
var _0x3ef72c,_0x44b4d4;
if(!(_0x31a0c4<_0x59d1ec)){
if(_0x3ef72c=_0x151596['apply'](_0x2ff887,_0x5c2ed9),_0x3ef72c===_0x11c4ec['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x44b4d4=_0x3ef72c&&('object'==typeof _0x3ef72c||'function'==typeof _0x3ef72c)&&_0x3ef72c['then'],_0x4d29db['isFunction'](_0x44b4d4)?_0x50da05?_0x44b4d4['call'](_0x3ef72c,_0x3e1bcf(_0x59d1ec,_0x11c4ec,_0x5ba0f6,_0x50da05),_0x3e1bcf(_0x59d1ec,_0x11c4ec,_0x594d18,_0x50da05)):(_0x59d1ec++,_0x44b4d4['call'](_0x3ef72c,_0x3e1bcf(_0x59d1ec,_0x11c4ec,_0x5ba0f6,_0x50da05),_0x3e1bcf(_0x59d1ec,_0x11c4ec,_0x594d18,_0x50da05),_0x3e1bcf(_0x59d1ec,_0x11c4ec,_0x5ba0f6,_0x11c4ec['notifyWith']))):(_0x151596!==_0x5ba0f6&&(_0x2ff887=void 0x0,_0x5c2ed9=[_0x3ef72c]),(_0x50da05||_0x11c4ec['resolveWith'])(_0x2ff887,_0x5c2ed9));

}
},_0x1cb045=_0x50da05?_0x59479c:function(){
try{
_0x59479c();

}catch(_0x45c1a9){
_0x4d29db['Deferred']['exceptionHook']&&_0x4d29db['Deferred']['exceptionHook'](_0x45c1a9,_0x1cb045['stackTrace']),_0x31a0c4+0x1>=_0x59d1ec&&(_0x151596!==_0x594d18&&(_0x2ff887=void 0x0,_0x5c2ed9=[_0x45c1a9]),_0x11c4ec['rejectWith'](_0x2ff887,_0x5c2ed9));

}
};
_0x31a0c4?_0x1cb045():(_0x4d29db['Deferred']['getStackHook']&&(_0x1cb045['stackTrace']=_0x4d29db['Deferred']['getStackHook']()),_0x3a88ac['setTimeout'](_0x1cb045));

};

}var _0x59d1ec=0x0;
return _0x4d29db['Deferred'](function(_0x18a245){
_0x3c1537[0x0][0x3]['add'](_0x3e1bcf(0x0,_0x18a245,_0x4d29db['isFunction'](_0x273f7a)?_0x273f7a:_0x5ba0f6,_0x18a245['notifyWith'])),_0x3c1537[0x1][0x3]['add'](_0x3e1bcf(0x0,_0x18a245,_0x4d29db['isFunction'](_0xca7922)?_0xca7922:_0x5ba0f6)),_0x3c1537[0x2][0x3]['add'](_0x3e1bcf(0x0,_0x18a245,_0x4d29db['isFunction'](_0x116c24)?_0x116c24:_0x594d18));

})['promise']();

},'promise':function(_0x1bdac9){
return null!=_0x1bdac9?_0x4d29db['extend'](_0x1bdac9,_0x5229fd):_0x5229fd;

}
},_0x5f0cb0={

};
return _0x4d29db['each'](_0x3c1537,function(_0x16954e,_0x5024ad){
var _0x49c81c=_0x5024ad[0x2],_0x5739c7=_0x5024ad[0x5];
_0x5229fd[_0x5024ad[0x1]]=_0x49c81c['add'],_0x5739c7&&_0x49c81c['add'](function(){
_0x460a6c=_0x5739c7;

},_0x3c1537[0x3-_0x16954e][0x2]['disable'],_0x3c1537[0x0][0x2]['lock']),_0x49c81c['add'](_0x5024ad[0x3]['fire']),_0x5f0cb0[_0x5024ad[0x0]]=function(){
return _0x5f0cb0[_0x5024ad[0x0]+'With'](this===_0x5f0cb0?void 0x0:this,arguments),this;

},_0x5f0cb0[_0x5024ad[0x0]+'With']=_0x49c81c['fireWith'];

}),_0x5229fd['promise'](_0x5f0cb0),_0x2c4b64&&_0x2c4b64['call'](_0x5f0cb0,_0x5f0cb0),_0x5f0cb0;

},'when':function(_0x248c90){
var _0x56cf3a=arguments['length'],_0x28014a=_0x56cf3a,_0x3d3b7d=Array(_0x28014a),_0x103982=_0x5a1a47['call'](arguments),_0x10ba79=_0x4d29db['Deferred'](),_0x427d4c=function(_0x26a232){
return function(_0x33377b){
_0x3d3b7d[_0x26a232]=this,_0x103982[_0x26a232]=0x1<arguments['length']?_0x5a1a47['call'](arguments):_0x33377b,--_0x56cf3a||_0x10ba79['resolveWith'](_0x3d3b7d,_0x103982);

};

};
if(0x1>=_0x56cf3a&&(_0x5c27d2(_0x248c90,_0x10ba79['done'](_0x427d4c(_0x28014a))['resolve'],_0x10ba79['reject'],!_0x56cf3a),'pending'===_0x10ba79['state']()||_0x4d29db['isFunction'](_0x103982[_0x28014a]&&_0x103982[_0x28014a]['then'])))return _0x10ba79['then']();
for(;
_0x28014a--;
)_0x5c27d2(_0x103982[_0x28014a],_0x427d4c(_0x28014a),_0x10ba79['reject']);
return _0x10ba79['promise']();

}
});
var _0x58ddbc=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x4d29db['Deferred']['exceptionHook']=function(_0x4dfc4a,_0x1967a5){
_0x3a88ac['console']&&_0x3a88ac['console']['warn']&&_0x4dfc4a&&_0x58ddbc['test'](_0x4dfc4a['name'])&&_0x3a88ac['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x4dfc4a['message'],_0x4dfc4a['stack'],_0x1967a5);

},_0x4d29db['readyException']=function(_0x3473da){
_0x3a88ac['setTimeout'](function(){
throw _0x3473da;

});

};
var _0x2d34d9=_0x4d29db['Deferred']();
_0x4d29db['fn']['ready']=function(_0x4d5fd1){
return _0x2d34d9['then'](_0x4d5fd1)['catch'](function(_0x4e8cc9){
_0x4d29db['readyException'](_0x4e8cc9);

}),this;

},_0x4d29db['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x50608d){
(!0x0===_0x50608d?--_0x4d29db['readyWait']:_0x4d29db['isReady'])||(_0x4d29db['isReady']=!0x0,!0x0!==_0x50608d&&0x0<--_0x4d29db['readyWait']||_0x2d34d9['resolveWith'](_0x49a4c9,[_0x4d29db]));

}
}),_0x4d29db['ready']['then']=_0x2d34d9['then'],'complete'===_0x49a4c9['readyState']||'loading'!==_0x49a4c9['readyState']&&!_0x49a4c9['documentElement']['doScroll']?_0x3a88ac['setTimeout'](_0x4d29db['ready']):(_0x49a4c9['addEventListener']('DOMContentLoaded',_0x2e8363),_0x3a88ac['addEventListener']('load',_0x2e8363));
var _0x5bdc19=function(_0x1bf912,_0x3520cf,_0x1c6301,_0x40e874,_0xf24180,_0x1d6403,_0x170cbc){
var _0x1caa8b=0x0,_0x18d3ba=_0x1bf912['length'],_0x4c9da8=null==_0x1c6301;
if('object'===_0x4d29db['type'](_0x1c6301)){
for(_0x1caa8b in(_0xf24180=!0x0,_0x1c6301))_0x5bdc19(_0x1bf912,_0x3520cf,_0x1caa8b,_0x1c6301[_0x1caa8b],!0x0,_0x1d6403,_0x170cbc);

}else{
if(void 0x0!==_0x40e874&&(_0xf24180=!0x0,_0x4d29db['isFunction'](_0x40e874)||(_0x170cbc=!0x0),_0x4c9da8&&(_0x170cbc?(_0x3520cf['call'](_0x1bf912,_0x40e874),_0x3520cf=null):(_0x4c9da8=_0x3520cf,_0x3520cf=function(_0x58393d,_0x4ec9eb,_0x33396c){
return _0x4c9da8['call'](_0x4d29db(_0x58393d),_0x33396c);

})),_0x3520cf)){
for(;
_0x1caa8b<_0x18d3ba;
_0x1caa8b++)_0x3520cf(_0x1bf912[_0x1caa8b],_0x1c6301,_0x170cbc?_0x40e874:_0x40e874['call'](_0x1bf912[_0x1caa8b],_0x1caa8b,_0x3520cf(_0x1bf912[_0x1caa8b],_0x1c6301)));

}
}return _0xf24180?_0x1bf912:_0x4c9da8?_0x3520cf['call'](_0x1bf912):_0x18d3ba?_0x3520cf(_0x1bf912[0x0],_0x1c6301):_0x1d6403;

},_0x493c70=function(_0x4113e8){
return 0x1===_0x4113e8['nodeType']||0x9===_0x4113e8['nodeType']||!+_0x4113e8['nodeType'];

};
_0xc29d3d['uid']=0x1,_0xc29d3d['prototype']={
'cache':function(_0x4504cb){
var _0x47e159=_0x4504cb[this['expando']];
return _0x47e159||(_0x47e159={

},_0x493c70(_0x4504cb)&&(_0x4504cb['nodeType']?_0x4504cb[this['expando']]=_0x47e159:Object['defineProperty'](_0x4504cb,this['expando'],{
'value':_0x47e159,'configurable':!0x0
}))),_0x47e159;

},'set':function(_0x3e8fad,_0x46ae96,_0x37e4f2){
var _0x52792b;
_0x3e8fad=this['cache'](_0x3e8fad);
if('string'==typeof _0x46ae96)_0x3e8fad[_0x4d29db['camelCase'](_0x46ae96)]=_0x37e4f2;
else{
for(_0x52792b in _0x46ae96)_0x3e8fad[_0x4d29db['camelCase'](_0x52792b)]=_0x46ae96[_0x52792b];

}return _0x3e8fad;

},'get':function(_0x22b942,_0x4b39e0){
return void 0x0===_0x4b39e0?this['cache'](_0x22b942):_0x22b942[this['expando']]&&_0x22b942[this['expando']][_0x4d29db['camelCase'](_0x4b39e0)];

},'access':function(_0x4e85c0,_0x4eed25,_0x22cadb){
return void 0x0===_0x4eed25||_0x4eed25&&'string'==typeof _0x4eed25&&void 0x0===_0x22cadb?this['get'](_0x4e85c0,_0x4eed25):(this['set'](_0x4e85c0,_0x4eed25,_0x22cadb),void 0x0!==_0x22cadb?_0x22cadb:_0x4eed25);

},'remove':function(_0x37437c,_0x15b72a){
var _0x3ed6f1,_0x2ed9ad=_0x37437c[this['expando']];
if(void 0x0!==_0x2ed9ad){
if(void 0x0!==_0x15b72a){
Array['isArray'](_0x15b72a)?_0x15b72a=_0x15b72a['map'](_0x4d29db['camelCase']):(_0x15b72a=_0x4d29db['camelCase'](_0x15b72a),_0x15b72a=_0x15b72a in _0x2ed9ad?[_0x15b72a]:_0x15b72a['match'](_0x383cac)||[]);
for(_0x3ed6f1=_0x15b72a['length'];
_0x3ed6f1--;
)delete _0x2ed9ad[_0x15b72a[_0x3ed6f1]];

}(void 0x0===_0x15b72a||_0x4d29db['isEmptyObject'](_0x2ed9ad))&&(_0x37437c['nodeType']?_0x37437c[this['expando']]=void 0x0:delete _0x37437c[this['expando']]);

}
},'hasData':function(_0x44b592){
return _0x44b592=_0x44b592[this['expando']],void 0x0!==_0x44b592&&!_0x4d29db['isEmptyObject'](_0x44b592);

}
};
var _0x4bdcef=new _0xc29d3d(),_0x4dc6fe=new _0xc29d3d(),_0xe12519=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x3a2764=/[A-Z]/g;
_0x4d29db['extend']({
'hasData':function(_0x55a1ab){
return _0x4dc6fe['hasData'](_0x55a1ab)||_0x4bdcef['hasData'](_0x55a1ab);

},'data':function(_0x1eaeb8,_0x49394b,_0x308222){
return _0x4dc6fe['access'](_0x1eaeb8,_0x49394b,_0x308222);

},'removeData':function(_0x56b91c,_0x4384db){
_0x4dc6fe['remove'](_0x56b91c,_0x4384db);

},'_data':function(_0x177184,_0x3f5485,_0x85cd53){
return _0x4bdcef['access'](_0x177184,_0x3f5485,_0x85cd53);

},'_removeData':function(_0x222ead,_0x5d71f0){
_0x4bdcef['remove'](_0x222ead,_0x5d71f0);

}
}),_0x4d29db['fn']['extend']({
'data':function(_0x54c175,_0x3d40a1){
var _0x357af5,_0x261a3d,_0x3c65fd,_0x1c666d=this[0x0],_0xb08503=_0x1c666d&&_0x1c666d['attributes'];
if(void 0x0===_0x54c175){
if(this['length']&&(_0x3c65fd=_0x4dc6fe['get'](_0x1c666d),0x1===_0x1c666d['nodeType']&&!_0x4bdcef['get'](_0x1c666d,'hasDataAttrs'))){
for(_0x357af5=_0xb08503['length'];
_0x357af5--;
)_0xb08503[_0x357af5]&&(_0x261a3d=_0xb08503[_0x357af5]['name'],0x0===_0x261a3d['indexOf']('data-')&&(_0x261a3d=_0x4d29db['camelCase'](_0x261a3d['slice'](0x5)),_0x13576f(_0x1c666d,_0x261a3d,_0x3c65fd[_0x261a3d])));
_0x4bdcef['set'](_0x1c666d,'hasDataAttrs',!0x0);

}return _0x3c65fd;

}return'object'==typeof _0x54c175?this['each'](function(){
_0x4dc6fe['set'](this,_0x54c175);

}):_0x5bdc19(this,function(_0x4f7a72){
var _0x1f68b4;
if(_0x1c666d&&void 0x0===_0x4f7a72){
if((_0x1f68b4=_0x4dc6fe['get'](_0x1c666d,_0x54c175),void 0x0!==_0x1f68b4)||(_0x1f68b4=_0x13576f(_0x1c666d,_0x54c175),void 0x0!==_0x1f68b4))return _0x1f68b4;

}else this['each'](function(){
_0x4dc6fe['set'](this,_0x54c175,_0x4f7a72);

});

},null,_0x3d40a1,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x1603f0){
return this['each'](function(){
_0x4dc6fe['remove'](this,_0x1603f0);

});

}
}),_0x4d29db['extend']({
'queue':function(_0x27ef4a,_0x47815e,_0x474c8f){
var _0x393912;
if(_0x27ef4a)return _0x47815e=(_0x47815e||'fx')+'queue',_0x393912=_0x4bdcef['get'](_0x27ef4a,_0x47815e),_0x474c8f&&(!_0x393912||Array['isArray'](_0x474c8f)?_0x393912=_0x4bdcef['access'](_0x27ef4a,_0x47815e,_0x4d29db['makeArray'](_0x474c8f)):_0x393912['push'](_0x474c8f)),_0x393912||[];

},'dequeue':function(_0x707fae,_0x18356d){
_0x18356d=_0x18356d||'fx';
var _0x1b1812=_0x4d29db['queue'](_0x707fae,_0x18356d),_0x2c0ccc=_0x1b1812['length'],_0x36362e=_0x1b1812['shift'](),_0x619ce1=_0x4d29db['_queueHooks'](_0x707fae,_0x18356d),_0x248fb9=function(){
_0x4d29db['dequeue'](_0x707fae,_0x18356d);

};
'inprogress'===_0x36362e&&(_0x36362e=_0x1b1812['shift'](),_0x2c0ccc--),_0x36362e&&('fx'===_0x18356d&&_0x1b1812['unshift']('inprogress'),delete _0x619ce1['stop'],_0x36362e['call'](_0x707fae,_0x248fb9,_0x619ce1)),!_0x2c0ccc&&_0x619ce1&&_0x619ce1['empty']['fire']();

},'_queueHooks':function(_0x291fe1,_0x117e75){
var _0x5c0958=_0x117e75+'queueHooks';
return _0x4bdcef['get'](_0x291fe1,_0x5c0958)||_0x4bdcef['access'](_0x291fe1,_0x5c0958,{
'empty':_0x4d29db['Callbacks']('once\x20memory')['add'](function(){
_0x4bdcef['remove'](_0x291fe1,[_0x117e75+'queue',_0x5c0958]);

})
});

}
}),_0x4d29db['fn']['extend']({
'queue':function(_0x5a758e,_0x1e0c30){
var _0x15d21a=0x2;
return'string'!=typeof _0x5a758e&&(_0x1e0c30=_0x5a758e,_0x5a758e='fx',_0x15d21a--),arguments['length']<_0x15d21a?_0x4d29db['queue'](this[0x0],_0x5a758e):void 0x0===_0x1e0c30?this:this['each'](function(){
var _0x46cd5b=_0x4d29db['queue'](this,_0x5a758e,_0x1e0c30);
_0x4d29db['_queueHooks'](this,_0x5a758e),'fx'===_0x5a758e&&'inprogress'!==_0x46cd5b[0x0]&&_0x4d29db['dequeue'](this,_0x5a758e);

});

},'dequeue':function(_0x263f33){
return this['each'](function(){
_0x4d29db['dequeue'](this,_0x263f33);

});

},'clearQueue':function(_0x26c134){
return this['queue'](_0x26c134||'fx',[]);

},'promise':function(_0x3508ec,_0x55246c){
var _0x2f5890,_0x3aa913=0x1,_0x1b852e=_0x4d29db['Deferred'](),_0x3e497b=this,_0x908790=this['length'],_0x3dbf34=function(){
--_0x3aa913||_0x1b852e['resolveWith'](_0x3e497b,[_0x3e497b]);

};
'string'!=typeof _0x3508ec&&(_0x55246c=_0x3508ec,_0x3508ec=void 0x0);
for(_0x3508ec=_0x3508ec||'fx';
_0x908790--;
)(_0x2f5890=_0x4bdcef['get'](_0x3e497b[_0x908790],_0x3508ec+'queueHooks'))&&_0x2f5890['empty']&&(_0x3aa913++,_0x2f5890['empty']['add'](_0x3dbf34));
return _0x3dbf34(),_0x1b852e['promise'](_0x55246c);

}
});
var _0x573fba=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x24fe1a=RegExp('^(?:([+-])=|)('+_0x573fba+')([a-z%]*)$','i'),_0x138cd9=['Top','Right','Bottom','Left'],_0x5b0bee=function(_0x323326,_0x44dd11){
return _0x323326=_0x44dd11||_0x323326,'none'===_0x323326['style']['display']||''===_0x323326['style']['display']&&_0x4d29db['contains'](_0x323326['ownerDocument'],_0x323326)&&'none'===_0x4d29db['css'](_0x323326,'display');

},_0x45e08a=function(_0x1c39a4,_0x2e3126,_0x54e85c,_0x1c73ac){
var _0x491026,_0x451ef5={

};
for(_0x491026 in _0x2e3126)_0x451ef5[_0x491026]=_0x1c39a4['style'][_0x491026],_0x1c39a4['style'][_0x491026]=_0x2e3126[_0x491026];
_0x54e85c=_0x54e85c['apply'](_0x1c39a4,_0x1c73ac||[]);
for(_0x491026 in _0x2e3126)_0x1c39a4['style'][_0x491026]=_0x451ef5[_0x491026];
return _0x54e85c;

},_0x25ad6a={

};
_0x4d29db['fn']['extend']({
'show':function(){
return _0x446907(this,!0x0);

},'hide':function(){
return _0x446907(this);

},'toggle':function(_0x3d4cbf){
return'boolean'==typeof _0x3d4cbf?_0x3d4cbf?this['show']():this['hide']():this['each'](function(){
_0x5b0bee(this)?_0x4d29db(this)['show']():_0x4d29db(this)['hide']();

});

}
});
var _0x261255=/^(?:checkbox|radio)$/i,_0xab9ffa=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x265044=/^$|\/(?:java|ecma)script/i,_0x2cc170={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x2cc170['optgroup']=_0x2cc170['option'],_0x2cc170['tbody']=_0x2cc170['tfoot']=_0x2cc170['colgroup']=_0x2cc170['caption']=_0x2cc170['thead'],_0x2cc170['th']=_0x2cc170['td'];
var _0x43b0b0=/<|&#?\w+;
/,_0x4b769b=_0x49a4c9['createDocumentFragment']()['appendChild'](_0x49a4c9['createElement']('div')),_0xb97c5=_0x49a4c9['createElement']('input');
_0xb97c5['setAttribute']('type','radio'),_0xb97c5['setAttribute']('checked','checked'),_0xb97c5['setAttribute']('name','t'),_0x4b769b['appendChild'](_0xb97c5),_0x568b83['checkClone']=_0x4b769b['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x4b769b['innerHTML']='<textarea>x</textarea>',_0x568b83['noCloneChecked']=!!_0x4b769b['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x2da7c2=_0x49a4c9['documentElement'],_0x15d676=/^key/,_0x5b143a=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x7b0771=/^([^.]*)(?:\.(.+)|)/;
_0x4d29db['event']={
'global':{

},'add':function(_0x44a30f,_0xf30b1d,_0x3a4924,_0x5b45b2,_0x4b196c){
var _0x1af299,_0x170d6e,_0x2cce22,_0x2683da,_0x1b8fa8,_0x177f71,_0x345792,_0x4cbf1f,_0x3ed9f0,_0xd4f03;
if(_0x1b8fa8=_0x4bdcef['get'](_0x44a30f)){
_0x3a4924['handler']&&(_0x1af299=_0x3a4924,_0x3a4924=_0x1af299['handler'],_0x4b196c=_0x1af299['selector']),_0x4b196c&&_0x4d29db['find']['matchesSelector'](_0x2da7c2,_0x4b196c),_0x3a4924['guid']||(_0x3a4924['guid']=_0x4d29db['guid']++),(_0x2683da=_0x1b8fa8['events'])||(_0x2683da=_0x1b8fa8['events']={

}),(_0x170d6e=_0x1b8fa8['handle'])||(_0x170d6e=_0x1b8fa8['handle']=function(_0x534cac){
return'undefined'!=typeof _0x4d29db&&_0x4d29db['event']['triggered']!==_0x534cac['type']?_0x4d29db['event']['dispatch']['apply'](_0x44a30f,arguments):void 0x0;

}),_0xf30b1d=(_0xf30b1d||'')['match'](_0x383cac)||[''];
for(_0x1b8fa8=_0xf30b1d['length'];
_0x1b8fa8--;
)_0x2cce22=_0x7b0771['exec'](_0xf30b1d[_0x1b8fa8])||[],_0x3ed9f0=_0xd4f03=_0x2cce22[0x1],_0x2cce22=(_0x2cce22[0x2]||'')['split']('.')['sort'](),_0x3ed9f0&&(_0x345792=_0x4d29db['event']['special'][_0x3ed9f0]||{

},_0x3ed9f0=(_0x4b196c?_0x345792['delegateType']:_0x345792['bindType'])||_0x3ed9f0,_0x345792=_0x4d29db['event']['special'][_0x3ed9f0]||{

},_0x177f71=_0x4d29db['extend']({
'type':_0x3ed9f0,'origType':_0xd4f03,'data':_0x5b45b2,'handler':_0x3a4924,'guid':_0x3a4924['guid'],'selector':_0x4b196c,'needsContext':_0x4b196c&&_0x4d29db['expr']['match']['needsContext']['test'](_0x4b196c),'namespace':_0x2cce22['join']('.')
},_0x1af299),(_0x4cbf1f=_0x2683da[_0x3ed9f0])||(_0x4cbf1f=_0x2683da[_0x3ed9f0]=[],_0x4cbf1f['delegateCount']=0x0,_0x345792['setup']&&!0x1!==_0x345792['setup']['call'](_0x44a30f,_0x5b45b2,_0x2cce22,_0x170d6e)||_0x44a30f['addEventListener']&&_0x44a30f['addEventListener'](_0x3ed9f0,_0x170d6e)),_0x345792['add']&&(_0x345792['add']['call'](_0x44a30f,_0x177f71),_0x177f71['handler']['guid']||(_0x177f71['handler']['guid']=_0x3a4924['guid'])),_0x4b196c?_0x4cbf1f['splice'](_0x4cbf1f['delegateCount']++,0x0,_0x177f71):_0x4cbf1f['push'](_0x177f71),_0x4d29db['event']['global'][_0x3ed9f0]=!0x0);

}
},'remove':function(_0x52f67f,_0x437fc9,_0x2ba599,_0x5340d8,_0x503ce9){
var _0x9173a6,_0x3eaa5c,_0x6d9798,_0x5db7ff,_0x1c3544,_0x436c44,_0x1789e9,_0x2c41bf,_0x43178f,_0x20a35a,_0x5bee9f,_0x1a2c4c=_0x4bdcef['hasData'](_0x52f67f)&&_0x4bdcef['get'](_0x52f67f);
if(_0x1a2c4c&&(_0x5db7ff=_0x1a2c4c['events'])){
_0x437fc9=(_0x437fc9||'')['match'](_0x383cac)||[''];
for(_0x1c3544=_0x437fc9['length'];
_0x1c3544--;
)if(_0x6d9798=_0x7b0771['exec'](_0x437fc9[_0x1c3544])||[],_0x43178f=_0x5bee9f=_0x6d9798[0x1],_0x20a35a=(_0x6d9798[0x2]||'')['split']('.')['sort'](),_0x43178f){
_0x1789e9=_0x4d29db['event']['special'][_0x43178f]||{

},_0x43178f=(_0x5340d8?_0x1789e9['delegateType']:_0x1789e9['bindType'])||_0x43178f,_0x2c41bf=_0x5db7ff[_0x43178f]||[],_0x6d9798=_0x6d9798[0x2]&&RegExp('(^|\x5c.)'+_0x20a35a['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x3eaa5c=_0x9173a6=_0x2c41bf['length'];
_0x9173a6--;
)_0x436c44=_0x2c41bf[_0x9173a6],!_0x503ce9&&_0x5bee9f!==_0x436c44['origType']||_0x2ba599&&_0x2ba599['guid']!==_0x436c44['guid']||_0x6d9798&&!_0x6d9798['test'](_0x436c44['namespace'])||_0x5340d8&&_0x5340d8!==_0x436c44['selector']&&('**'!==_0x5340d8||!_0x436c44['selector'])||(_0x2c41bf['splice'](_0x9173a6,0x1),_0x436c44['selector']&&_0x2c41bf['delegateCount']--,_0x1789e9['remove']&&_0x1789e9['remove']['call'](_0x52f67f,_0x436c44));
_0x3eaa5c&&!_0x2c41bf['length']&&(_0x1789e9['teardown']&&!0x1!==_0x1789e9['teardown']['call'](_0x52f67f,_0x20a35a,_0x1a2c4c['handle'])||_0x4d29db['removeEvent'](_0x52f67f,_0x43178f,_0x1a2c4c['handle']),delete _0x5db7ff[_0x43178f]);

}else{
for(_0x43178f in _0x5db7ff)_0x4d29db['event']['remove'](_0x52f67f,_0x43178f+_0x437fc9[_0x1c3544],_0x2ba599,_0x5340d8,!0x0);

}_0x4d29db['isEmptyObject'](_0x5db7ff)&&_0x4bdcef['remove'](_0x52f67f,'handle\x20events');

}
},'dispatch':function(_0x2395aa){
var _0x5c711e=_0x4d29db['event']['fix'](_0x2395aa),_0x5ddb59,_0x21f0c8,_0x382a9f,_0x5d79d7,_0x3bea92,_0x1c9ba9,_0x2961e5=Array(arguments['length']);
_0x21f0c8=(_0x4bdcef['get'](this,'events')||{

})[_0x5c711e['type']]||[];
var _0x41febd=_0x4d29db['event']['special'][_0x5c711e['type']]||{

};
_0x2961e5[0x0]=_0x5c711e;
for(_0x5ddb59=0x1;
_0x5ddb59<arguments['length'];
_0x5ddb59++)_0x2961e5[_0x5ddb59]=arguments[_0x5ddb59];
if(_0x5c711e['delegateTarget']=this,!_0x41febd['preDispatch']||!0x1!==_0x41febd['preDispatch']['call'](this,_0x5c711e)){
_0x1c9ba9=_0x4d29db['event']['handlers']['call'](this,_0x5c711e,_0x21f0c8);
for(_0x5ddb59=0x0;
(_0x5d79d7=_0x1c9ba9[_0x5ddb59++])&&!_0x5c711e['isPropagationStopped']();
){
_0x5c711e['currentTarget']=_0x5d79d7['elem'];
for(_0x21f0c8=0x0;
(_0x3bea92=_0x5d79d7['handlers'][_0x21f0c8++])&&!_0x5c711e['isImmediatePropagationStopped']();
)_0x5c711e['rnamespace']&&!_0x5c711e['rnamespace']['test'](_0x3bea92['namespace'])||(_0x5c711e['handleObj']=_0x3bea92,_0x5c711e['data']=_0x3bea92['data'],_0x382a9f=((_0x4d29db['event']['special'][_0x3bea92['origType']]||{

})['handle']||_0x3bea92['handler'])['apply'](_0x5d79d7['elem'],_0x2961e5),void 0x0!==_0x382a9f&&!0x1===(_0x5c711e['result']=_0x382a9f)&&(_0x5c711e['preventDefault'](),_0x5c711e['stopPropagation']()));

}return _0x41febd['postDispatch']&&_0x41febd['postDispatch']['call'](this,_0x5c711e),_0x5c711e['result'];

}
},'handlers':function(_0x1c3409,_0x125046){
var _0x1079c4,_0x8bc463,_0xe9b7ed,_0x41b812,_0x1f005f,_0x5364ed=[],_0x155014=_0x125046['delegateCount'],_0x539b1=_0x1c3409['target'];
if(_0x155014&&_0x539b1['nodeType']&&!('click'===_0x1c3409['type']&&0x1<=_0x1c3409['button'])){
for(;
_0x539b1!==this;
_0x539b1=_0x539b1['parentNode']||this)if(0x1===_0x539b1['nodeType']&&('click'!==_0x1c3409['type']||!0x0!==_0x539b1['disabled'])){
_0x41b812=[],_0x1f005f={

};
for(_0x1079c4=0x0;
_0x1079c4<_0x155014;
_0x1079c4++)_0x8bc463=_0x125046[_0x1079c4],_0xe9b7ed=_0x8bc463['selector']+'\x20',void 0x0===_0x1f005f[_0xe9b7ed]&&(_0x1f005f[_0xe9b7ed]=_0x8bc463['needsContext']?-0x1<_0x4d29db(_0xe9b7ed,this)['index'](_0x539b1):_0x4d29db['find'](_0xe9b7ed,this,null,[_0x539b1])['length']),_0x1f005f[_0xe9b7ed]&&_0x41b812['push'](_0x8bc463);
_0x41b812['length']&&_0x5364ed['push']({
'elem':_0x539b1,'handlers':_0x41b812
});

}
}return _0x539b1=this,_0x155014<_0x125046['length']&&_0x5364ed['push']({
'elem':_0x539b1,'handlers':_0x125046['slice'](_0x155014)
}),_0x5364ed;

},'addProp':function(_0x2eba37,_0x243b1c){
Object['defineProperty'](_0x4d29db['Event']['prototype'],_0x2eba37,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x4d29db['isFunction'](_0x243b1c)?function(){
if(this['originalEvent'])return _0x243b1c(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x2eba37];

},'set':function(_0x47410d){
Object['defineProperty'](this,_0x2eba37,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x47410d
});

}
});

},'fix':function(_0x253f6f){
return _0x253f6f[_0x4d29db['expando']]?_0x253f6f:new _0x4d29db['Event'](_0x253f6f);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x2f3fcb()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x2f3fcb()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x140c6a(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x839305){
return _0x140c6a(_0x839305['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x2e5579){
void 0x0!==_0x2e5579['result']&&_0x2e5579['originalEvent']&&(_0x2e5579['originalEvent']['returnValue']=_0x2e5579['result']);

}
}
}
},_0x4d29db['removeEvent']=function(_0x16bc71,_0xdb7078,_0x3093b9){
_0x16bc71['removeEventListener']&&_0x16bc71['removeEventListener'](_0xdb7078,_0x3093b9);

},_0x4d29db['Event']=function(_0x177787,_0x3a1a37){
return this instanceof _0x4d29db['Event']?(_0x177787&&_0x177787['type']?(this['originalEvent']=_0x177787,this['type']=_0x177787['type'],this['isDefaultPrevented']=_0x177787['defaultPrevented']||void 0x0===_0x177787['defaultPrevented']&&!0x1===_0x177787['returnValue']?_0x1437c7:_0x4a274a,this['target']=_0x177787['target']&&0x3===_0x177787['target']['nodeType']?_0x177787['target']['parentNode']:_0x177787['target'],this['currentTarget']=_0x177787['currentTarget'],this['relatedTarget']=_0x177787['relatedTarget']):this['type']=_0x177787,_0x3a1a37&&_0x4d29db['extend'](this,_0x3a1a37),this['timeStamp']=_0x177787&&_0x177787['timeStamp']||_0x4d29db['now'](),void(this[_0x4d29db['expando']]=!0x0)):new _0x4d29db['Event'](_0x177787,_0x3a1a37);

},_0x4d29db['Event']['prototype']={
'constructor':_0x4d29db['Event'],'isDefaultPrevented':_0x4a274a,'isPropagationStopped':_0x4a274a,'isImmediatePropagationStopped':_0x4a274a,'isSimulated':!0x1,'preventDefault':function(){
var _0xe446b0=this['originalEvent'];
this['isDefaultPrevented']=_0x1437c7,_0xe446b0&&!this['isSimulated']&&_0xe446b0['preventDefault']();

},'stopPropagation':function(){
var _0x2c1395=this['originalEvent'];
this['isPropagationStopped']=_0x1437c7,_0x2c1395&&!this['isSimulated']&&_0x2c1395['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x363eab=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x1437c7,_0x363eab&&!this['isSimulated']&&_0x363eab['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x4d29db['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x56e992){
var _0x6ffc55=_0x56e992['button'];
return null==_0x56e992['which']&&_0x15d676['test'](_0x56e992['type'])?null!=_0x56e992['charCode']?_0x56e992['charCode']:_0x56e992['keyCode']:!_0x56e992['which']&&void 0x0!==_0x6ffc55&&_0x5b143a['test'](_0x56e992['type'])?0x1&_0x6ffc55?0x1:0x2&_0x6ffc55?0x3:0x4&_0x6ffc55?0x2:0x0:_0x56e992['which'];

}
},_0x4d29db['event']['addProp']),_0x4d29db['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x4545a0,_0x1b5718){
_0x4d29db['event']['special'][_0x4545a0]={
'delegateType':_0x1b5718,'bindType':_0x1b5718,'handle':function(_0x1753de){
var _0x5f357c,_0xc8c976=_0x1753de['relatedTarget'],_0x5d2c04=_0x1753de['handleObj'];
return _0xc8c976&&(_0xc8c976===this||_0x4d29db['contains'](this,_0xc8c976))||(_0x1753de['type']=_0x5d2c04['origType'],_0x5f357c=_0x5d2c04['handler']['apply'](this,arguments),_0x1753de['type']=_0x1b5718),_0x5f357c;

}
};

}),_0x4d29db['fn']['extend']({
'on':function(_0x4ae73c,_0x21049a,_0x58f9ac,_0x4afa41){
return _0x3b06a2(this,_0x4ae73c,_0x21049a,_0x58f9ac,_0x4afa41);

},'one':function(_0x228f29,_0x215d90,_0x41ce80,_0x236566){
return _0x3b06a2(this,_0x228f29,_0x215d90,_0x41ce80,_0x236566,0x1);

},'off':function(_0x5095cf,_0x1fa3e9,_0xde0856){
var _0x267659,_0x4f6951;
if(_0x5095cf&&_0x5095cf['preventDefault']&&_0x5095cf['handleObj'])return _0x267659=_0x5095cf['handleObj'],_0x4d29db(_0x5095cf['delegateTarget'])['off'](_0x267659['namespace']?_0x267659['origType']+'.'+_0x267659['namespace']:_0x267659['origType'],_0x267659['selector'],_0x267659['handler']),this;
if('object'==typeof _0x5095cf){
for(_0x4f6951 in _0x5095cf)this['off'](_0x4f6951,_0x1fa3e9,_0x5095cf[_0x4f6951]);
return this;

}return!0x1!==_0x1fa3e9&&'function'!=typeof _0x1fa3e9||(_0xde0856=_0x1fa3e9,_0x1fa3e9=void 0x0),!0x1===_0xde0856&&(_0xde0856=_0x4a274a),this['each'](function(){
_0x4d29db['event']['remove'](this,_0x5095cf,_0xde0856,_0x1fa3e9);

});

}
});
var _0x3c2227=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x4ca5c8=/<script|<style|<link/i,_0x5432c9=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x1c4f78=/^true\/(.*)/,_0x164ecb=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x4d29db['extend']({
'htmlPrefilter':function(_0x1fbfda){
return _0x1fbfda['replace'](_0x3c2227,'<$1></$2>');

},'clone':function(_0x5c039b,_0x421ec1,_0x324d1d){
var _0x3cdbd0,_0x4f063d,_0x4e2cb0,_0x2ede7a,_0x75691b=_0x5c039b['cloneNode'](!0x0),_0x3f1f4b=_0x4d29db['contains'](_0x5c039b['ownerDocument'],_0x5c039b);
if(!_0x568b83['noCloneChecked']&&!(0x1!==_0x5c039b['nodeType']&&0xb!==_0x5c039b['nodeType']||_0x4d29db['isXMLDoc'](_0x5c039b))){
_0x2ede7a=_0x46df8e(_0x75691b),_0x4e2cb0=_0x46df8e(_0x5c039b),_0x3cdbd0=0x0;
for(_0x4f063d=_0x4e2cb0['length'];
_0x3cdbd0<_0x4f063d;
_0x3cdbd0++){
var _0x2f1f49=_0x4e2cb0[_0x3cdbd0],_0x19e0b7=_0x2ede7a[_0x3cdbd0],_0x1b043e=_0x19e0b7['nodeName']['toLowerCase']();
'input'===_0x1b043e&&_0x261255['test'](_0x2f1f49['type'])?_0x19e0b7['checked']=_0x2f1f49['checked']:'input'!==_0x1b043e&&'textarea'!==_0x1b043e||(_0x19e0b7['defaultValue']=_0x2f1f49['defaultValue']);

}
}if(_0x421ec1){
if(_0x324d1d){
_0x4e2cb0=_0x4e2cb0||_0x46df8e(_0x5c039b),_0x2ede7a=_0x2ede7a||_0x46df8e(_0x75691b),_0x3cdbd0=0x0;
for(_0x4f063d=_0x4e2cb0['length'];
_0x3cdbd0<_0x4f063d;
_0x3cdbd0++)_0x43d557(_0x4e2cb0[_0x3cdbd0],_0x2ede7a[_0x3cdbd0]);

}else _0x43d557(_0x5c039b,_0x75691b);

}return _0x2ede7a=_0x46df8e(_0x75691b,'script'),0x0<_0x2ede7a['length']&&_0x122fb5(_0x2ede7a,!_0x3f1f4b&&_0x46df8e(_0x5c039b,'script')),_0x75691b;

},'cleanData':function(_0x272abf){
for(var _0x32be4e,_0x14e04c,_0x2d5eff,_0x13cdd1=_0x4d29db['event']['special'],_0x11ed64=0x0;
void 0x0!==(_0x14e04c=_0x272abf[_0x11ed64]);
_0x11ed64++)if(_0x493c70(_0x14e04c)){
if(_0x32be4e=_0x14e04c[_0x4bdcef['expando']]){
if(_0x32be4e['events']){
for(_0x2d5eff in _0x32be4e['events'])_0x13cdd1[_0x2d5eff]?_0x4d29db['event']['remove'](_0x14e04c,_0x2d5eff):_0x4d29db['removeEvent'](_0x14e04c,_0x2d5eff,_0x32be4e['handle']);

}_0x14e04c[_0x4bdcef['expando']]=void 0x0;

}_0x14e04c[_0x4dc6fe['expando']]&&(_0x14e04c[_0x4dc6fe['expando']]=void 0x0);

}
}
}),_0x4d29db['fn']['extend']({
'detach':function(_0x218340){
return _0x55b951(this,_0x218340,!0x0);

},'remove':function(_0x49f87b){
return _0x55b951(this,_0x49f87b);

},'text':function(_0xa334ea){
return _0x5bdc19(this,function(_0x2ec832){
return void 0x0===_0x2ec832?_0x4d29db['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x2ec832);

});

},null,_0xa334ea,arguments['length']);

},'append':function(){
return _0x1a7e78(this,arguments,function(_0x51e532){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x2eb202(this,_0x51e532)['appendChild'](_0x51e532);

});

},'prepend':function(){
return _0x1a7e78(this,arguments,function(_0x1790ba){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x7b04a1=_0x2eb202(this,_0x1790ba);
_0x7b04a1['insertBefore'](_0x1790ba,_0x7b04a1['firstChild']);

}
});

},'before':function(){
return _0x1a7e78(this,arguments,function(_0x1e18e6){
this['parentNode']&&this['parentNode']['insertBefore'](_0x1e18e6,this);

});

},'after':function(){
return _0x1a7e78(this,arguments,function(_0x37b353){
this['parentNode']&&this['parentNode']['insertBefore'](_0x37b353,this['nextSibling']);

});

},'empty':function(){
for(var _0x3583e2,_0x8e7f55=0x0;
null!=(_0x3583e2=this[_0x8e7f55]);
_0x8e7f55++)0x1===_0x3583e2['nodeType']&&(_0x4d29db['cleanData'](_0x46df8e(_0x3583e2,!0x1)),_0x3583e2['textContent']='');
return this;

},'clone':function(_0x3c8c14,_0x1a0b07){
return _0x3c8c14=null!=_0x3c8c14&&_0x3c8c14,_0x1a0b07=null==_0x1a0b07?_0x3c8c14:_0x1a0b07,this['map'](function(){
return _0x4d29db['clone'](this,_0x3c8c14,_0x1a0b07);

});

},'html':function(_0x18841e){
return _0x5bdc19(this,function(_0x1b48ba){
var _0x574955=this[0x0]||{

},_0x35caf5=0x0,_0x94914a=this['length'];
if(void 0x0===_0x1b48ba&&0x1===_0x574955['nodeType'])return _0x574955['innerHTML'];
if('string'==typeof _0x1b48ba&&!_0x4ca5c8['test'](_0x1b48ba)&&!_0x2cc170[(_0xab9ffa['exec'](_0x1b48ba)||['',''])[0x1]['toLowerCase']()]){
_0x1b48ba=_0x4d29db['htmlPrefilter'](_0x1b48ba);
try{
for(;
_0x35caf5<_0x94914a;
_0x35caf5++)_0x574955=this[_0x35caf5]||{

},0x1===_0x574955['nodeType']&&(_0x4d29db['cleanData'](_0x46df8e(_0x574955,!0x1)),_0x574955['innerHTML']=_0x1b48ba);
_0x574955=0x0;

}catch(_0x365114){

}
}_0x574955&&this['empty']()['append'](_0x1b48ba);

},null,_0x18841e,arguments['length']);

},'replaceWith':function(){
var _0x2449dc=[];
return _0x1a7e78(this,arguments,function(_0x1e3c1a){
var _0x10ce26=this['parentNode'];
0x0>_0x4d29db['inArray'](this,_0x2449dc)&&(_0x4d29db['cleanData'](_0x46df8e(this)),_0x10ce26&&_0x10ce26['replaceChild'](_0x1e3c1a,this));

},_0x2449dc);

}
}),_0x4d29db['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x4eaa45,_0x4a77c5){
_0x4d29db['fn'][_0x4eaa45]=function(_0x50f825){
for(var _0x11c6eb=[],_0x1fadf1=_0x4d29db(_0x50f825),_0x221d6f=_0x1fadf1['length']-0x1,_0x1d40b6=0x0;
_0x1d40b6<=_0x221d6f;
_0x1d40b6++)_0x50f825=_0x1d40b6===_0x221d6f?this:this['clone'](!0x0),_0x4d29db(_0x1fadf1[_0x1d40b6])[_0x4a77c5](_0x50f825),_0xefaee7['apply'](_0x11c6eb,_0x50f825['get']());
return this['pushStack'](_0x11c6eb);

};

});
var _0x4c2020=/^margin/,_0x250970=RegExp('^('+_0x573fba+')(?!px)[a-z%]+$','i'),_0x3a9d24=function(_0x24ff14){
var _0x1aea97=_0x24ff14['ownerDocument']['defaultView'];
return _0x1aea97&&_0x1aea97['opener']||(_0x1aea97=_0x3a88ac),_0x1aea97['getComputedStyle'](_0x24ff14);

},_0x5793ce=function(){
if(_0x28df1e){
_0x28df1e['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x28df1e['innerHTML']='',_0x2da7c2['appendChild'](_0x18b477);
var _0x4d025b=_0x3a88ac['getComputedStyle'](_0x28df1e);
_0x3bcf8f='1%'!==_0x4d025b['top'],_0x2848e9='2px'===_0x4d025b['marginLeft'],_0x4376b8='4px'===_0x4d025b['width'],_0x28df1e['style']['marginRight']='50%',_0x15dc23='4px'===_0x4d025b['marginRight'],_0x2da7c2['removeChild'](_0x18b477),_0x28df1e=null;

}
},_0x3bcf8f,_0x4376b8,_0x15dc23,_0x2848e9,_0x18b477=_0x49a4c9['createElement']('div'),_0x28df1e=_0x49a4c9['createElement']('div');
_0x28df1e['style']&&(_0x28df1e['style']['backgroundClip']='content-box',_0x28df1e['cloneNode'](!0x0)['style']['backgroundClip']='',_0x568b83['clearCloneStyle']='content-box'===_0x28df1e['style']['backgroundClip'],_0x18b477['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x18b477['appendChild'](_0x28df1e),_0x4d29db['extend'](_0x568b83,{
'pixelPosition':function(){
return _0x5793ce(),_0x3bcf8f;

},'boxSizingReliable':function(){
return _0x5793ce(),_0x4376b8;

},'pixelMarginRight':function(){
return _0x5793ce(),_0x15dc23;

},'reliableMarginLeft':function(){
return _0x5793ce(),_0x2848e9;

}
})),!0x0;
var _0x265fce=/^(none|table(?!-c[ea]).+)/,_0x15f4ca=/^--/,_0x47aa2e={
'position':'absolute','visibility':'hidden','display':'block'
},_0x532534={
'letterSpacing':'0','fontWeight':'400'
},_0xd8b9a7=['Webkit','Moz','ms'],_0x128f4f=_0x49a4c9['createElement']('div')['style'];
_0x4d29db['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x12490d,_0x5e77b1){
if(_0x5e77b1){
var _0x32c2b0=_0x4e3897(_0x12490d,'opacity');
return''===_0x32c2b0?'1':_0x32c2b0;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x398a41,_0x231acb,_0x259d35,_0x29b739){
if(_0x398a41&&0x3!==_0x398a41['nodeType']&&0x8!==_0x398a41['nodeType']&&_0x398a41['style']){
var _0x4b7858,_0x39e81b,_0x21e81f,_0x2675b3=_0x4d29db['camelCase'](_0x231acb),_0xfdf356=_0x15f4ca['test'](_0x231acb),_0x2d2e84=_0x398a41['style'];
return _0xfdf356||(_0x231acb=_0x4863ab(_0x2675b3)),_0x21e81f=_0x4d29db['cssHooks'][_0x231acb]||_0x4d29db['cssHooks'][_0x2675b3],void 0x0===_0x259d35?_0x21e81f&&'get'in _0x21e81f&&void 0x0!==(_0x4b7858=_0x21e81f['get'](_0x398a41,!0x1,_0x29b739))?_0x4b7858:_0x2d2e84[_0x231acb]:(_0x39e81b=typeof _0x259d35,'string'===_0x39e81b&&(_0x4b7858=_0x24fe1a['exec'](_0x259d35))&&_0x4b7858[0x1]&&(_0x259d35=_0x1c7280(_0x398a41,_0x231acb,_0x4b7858),_0x39e81b='number'),null!=_0x259d35&&_0x259d35===_0x259d35&&('number'===_0x39e81b&&(_0x259d35+=_0x4b7858&&_0x4b7858[0x3]||(_0x4d29db['cssNumber'][_0x2675b3]?'':'px')),_0x568b83['clearCloneStyle']||''!==_0x259d35||0x0!==_0x231acb['indexOf']('background')||(_0x2d2e84[_0x231acb]='inherit'),_0x21e81f&&'set'in _0x21e81f&&void 0x0===(_0x259d35=_0x21e81f['set'](_0x398a41,_0x259d35,_0x29b739))||(_0xfdf356?_0x2d2e84['setProperty'](_0x231acb,_0x259d35):_0x2d2e84[_0x231acb]=_0x259d35)),void 0x0);

}
},'css':function(_0x2d3f38,_0x5c702f,_0x29a7d4,_0x38fe6d){
var _0x20de30,_0x576691,_0x50bed7,_0x13c057=_0x4d29db['camelCase'](_0x5c702f);
return _0x15f4ca['test'](_0x5c702f)||(_0x5c702f=_0x4863ab(_0x13c057)),_0x50bed7=_0x4d29db['cssHooks'][_0x5c702f]||_0x4d29db['cssHooks'][_0x13c057],_0x50bed7&&'get'in _0x50bed7&&(_0x20de30=_0x50bed7['get'](_0x2d3f38,!0x0,_0x29a7d4)),void 0x0===_0x20de30&&(_0x20de30=_0x4e3897(_0x2d3f38,_0x5c702f,_0x38fe6d)),'normal'===_0x20de30&&_0x5c702f in _0x532534&&(_0x20de30=_0x532534[_0x5c702f]),''===_0x29a7d4||_0x29a7d4?(_0x576691=parseFloat(_0x20de30),!0x0===_0x29a7d4||isFinite(_0x576691)?_0x576691||0x0:_0x20de30):_0x20de30;

}
}),_0x4d29db['each'](['height','width'],function(_0x550aa6,_0x3ced19){
_0x4d29db['cssHooks'][_0x3ced19]={
'get':function(_0x157c62,_0x39ec4e,_0x273222){
if(_0x39ec4e)return!_0x265fce['test'](_0x4d29db['css'](_0x157c62,'display'))||_0x157c62['getClientRects']()['length']&&_0x157c62['getBoundingClientRect']()['width']?_0x3b75b7(_0x157c62,_0x3ced19,_0x273222):_0x45e08a(_0x157c62,_0x47aa2e,function(){
return _0x3b75b7(_0x157c62,_0x3ced19,_0x273222);

});

},'set':function(_0x31ae64,_0x20d0e0,_0xbad9a4){
var _0x5cdf3a,_0x58f4b1=_0xbad9a4&&_0x3a9d24(_0x31ae64);
return _0xbad9a4=_0xbad9a4&&_0x591fe5(_0x31ae64,_0x3ced19,_0xbad9a4,'border-box'===_0x4d29db['css'](_0x31ae64,'boxSizing',!0x1,_0x58f4b1),_0x58f4b1),(_0xbad9a4&&(_0x5cdf3a=_0x24fe1a['exec'](_0x20d0e0))&&'px'!==(_0x5cdf3a[0x3]||'px')&&(_0x31ae64['style'][_0x3ced19]=_0x20d0e0,_0x20d0e0=_0x4d29db['css'](_0x31ae64,_0x3ced19)),_0x30f3eb(_0x31ae64,_0x20d0e0,_0xbad9a4));

}
};

}),_0x4d29db['cssHooks']['marginLeft']=_0x6db2d0(_0x568b83['reliableMarginLeft'],function(_0x12d835,_0xa6e092){
if(_0xa6e092)return(parseFloat(_0x4e3897(_0x12d835,'marginLeft'))||_0x12d835['getBoundingClientRect']()['left']-_0x45e08a(_0x12d835,{
'marginLeft':0x0
},function(){
return _0x12d835['getBoundingClientRect']()['left'];

}))+'px';

}),_0x4d29db['each']({
'margin':'','padding':'','border':'Width'
},function(_0x1fb37f,_0x35a64c){
_0x4d29db['cssHooks'][_0x1fb37f+_0x35a64c]={
'expand':function(_0x22d2e9){
var _0x5920ee=0x0,_0xf6023d={

};
for(_0x22d2e9='string'==typeof _0x22d2e9?_0x22d2e9['split']('\x20'):[_0x22d2e9];
0x4>_0x5920ee;
_0x5920ee++)_0xf6023d[_0x1fb37f+_0x138cd9[_0x5920ee]+_0x35a64c]=_0x22d2e9[_0x5920ee]||_0x22d2e9[_0x5920ee-0x2]||_0x22d2e9[0x0];
return _0xf6023d;

}
},_0x4c2020['test'](_0x1fb37f)||(_0x4d29db['cssHooks'][_0x1fb37f+_0x35a64c]['set']=_0x30f3eb);

}),_0x4d29db['fn']['extend']({
'css':function(_0x1f1908,_0x59f89e){
return _0x5bdc19(this,function(_0x47ad95,_0x54a00d,_0x1a54b7){
var _0x281837,_0x47c916={

},_0x30f25c=0x0;
if(Array['isArray'](_0x54a00d)){
_0x1a54b7=_0x3a9d24(_0x47ad95);
for(_0x281837=_0x54a00d['length'];
_0x30f25c<_0x281837;
_0x30f25c++)_0x47c916[_0x54a00d[_0x30f25c]]=_0x4d29db['css'](_0x47ad95,_0x54a00d[_0x30f25c],!0x1,_0x1a54b7);
return _0x47c916;

}return void 0x0!==_0x1a54b7?_0x4d29db['style'](_0x47ad95,_0x54a00d,_0x1a54b7):_0x4d29db['css'](_0x47ad95,_0x54a00d);

},_0x1f1908,_0x59f89e,0x1<arguments['length']);

}
}),_0x4d29db['Tween']=_0x14d7c6,_0x14d7c6['prototype']={
'constructor':_0x14d7c6,'init':function(_0x58f94b,_0x349f8d,_0x35d8a5,_0x2370c7,_0x50547d,_0x279758){
this['elem']=_0x58f94b,this['prop']=_0x35d8a5,this['easing']=_0x50547d||_0x4d29db['easing']['_default'],this['options']=_0x349f8d,this['start']=this['now']=this['cur'](),this['end']=_0x2370c7,this['unit']=_0x279758||(_0x4d29db['cssNumber'][_0x35d8a5]?'':'px');

},'cur':function(){
var _0x1f5aa8=_0x14d7c6['propHooks'][this['prop']];
return _0x1f5aa8&&_0x1f5aa8['get']?_0x1f5aa8['get'](this):_0x14d7c6['propHooks']['_default']['get'](this);

},'run':function(_0x3e279f){
var _0x235a14,_0x3b9a93=_0x14d7c6['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x235a14=_0x4d29db['easing'][this['easing']](_0x3e279f,this['options']['duration']*_0x3e279f,0x0,0x1,this['options']['duration']):this['pos']=_0x235a14=_0x3e279f,this['now']=(this['end']-this['start'])*_0x235a14+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x3b9a93&&_0x3b9a93['set']?_0x3b9a93['set'](this):_0x14d7c6['propHooks']['_default']['set'](this),this;

}
},_0x14d7c6['prototype']['init']['prototype']=_0x14d7c6['prototype'],_0x14d7c6['propHooks']={
'_default':{
'get':function(_0x27d097){
var _0x3b6c91;
return 0x1!==_0x27d097['elem']['nodeType']||null!=_0x27d097['elem'][_0x27d097['prop']]&&null==_0x27d097['elem']['style'][_0x27d097['prop']]?_0x27d097['elem'][_0x27d097['prop']]:(_0x3b6c91=_0x4d29db['css'](_0x27d097['elem'],_0x27d097['prop'],''),_0x3b6c91&&'auto'!==_0x3b6c91?_0x3b6c91:0x0);

},'set':function(_0x2b4039){
_0x4d29db['fx']['step'][_0x2b4039['prop']]?_0x4d29db['fx']['step'][_0x2b4039['prop']](_0x2b4039):0x1!==_0x2b4039['elem']['nodeType']||null==_0x2b4039['elem']['style'][_0x4d29db['cssProps'][_0x2b4039['prop']]]&&!_0x4d29db['cssHooks'][_0x2b4039['prop']]?_0x2b4039['elem'][_0x2b4039['prop']]=_0x2b4039['now']:_0x4d29db['style'](_0x2b4039['elem'],_0x2b4039['prop'],_0x2b4039['now']+_0x2b4039['unit']);

}
}
},_0x14d7c6['propHooks']['scrollTop']=_0x14d7c6['propHooks']['scrollLeft']={
'set':function(_0xba0689){
_0xba0689['elem']['nodeType']&&_0xba0689['elem']['parentNode']&&(_0xba0689['elem'][_0xba0689['prop']]=_0xba0689['now']);

}
},_0x4d29db['easing']={
'linear':function(_0x5cbd25){
return _0x5cbd25;

},'swing':function(_0x4fe1a7){
return 0.5-Math['cos'](_0x4fe1a7*Math['PI'])/0x2;

},'_default':'swing'
},_0x4d29db['fx']=_0x14d7c6['prototype']['init'],_0x4d29db['fx']['step']={

};
var _0xd3ef9f,_0x477c44,_0x12759e=/^(?:toggle|show|hide)$/,_0xe3dd78=/queueHooks$/;
_0x4d29db['Animation']=_0x4d29db['extend'](_0x824279,{
'tweeners':{
'*':[function(_0x25754e,_0x25d883){
var _0x147661=this['createTween'](_0x25754e,_0x25d883);
return _0x1c7280(_0x147661['elem'],_0x25754e,_0x24fe1a['exec'](_0x25d883),_0x147661),_0x147661;

}]
},'tweener':function(_0x594a19,_0x44ad7b){
_0x4d29db['isFunction'](_0x594a19)?(_0x44ad7b=_0x594a19,_0x594a19=['*']):_0x594a19=_0x594a19['match'](_0x383cac);
for(var _0x555f7a,_0x406b04=0x0,_0x12feb2=_0x594a19['length'];
_0x406b04<_0x12feb2;
_0x406b04++)_0x555f7a=_0x594a19[_0x406b04],_0x824279['tweeners'][_0x555f7a]=_0x824279['tweeners'][_0x555f7a]||[],_0x824279['tweeners'][_0x555f7a]['unshift'](_0x44ad7b);

},'prefilters':[function(_0x625417,_0x43a4c9,_0x211ad9){
var _0xd71a22,_0x1feead,_0x2dacb0,_0x3a5065,_0x1439d8,_0xf14608,_0x1bf9fa,_0x44bdb4,_0x419df1='width'in _0x43a4c9||'height'in _0x43a4c9,_0x44523a=this,_0x14c3cc={

},_0x425e32=_0x625417['style'],_0x30129e=_0x625417['nodeType']&&_0x5b0bee(_0x625417),_0x44b7c1=_0x4bdcef['get'](_0x625417,'fxshow');
_0x211ad9['queue']||(_0x3a5065=_0x4d29db['_queueHooks'](_0x625417,'fx'),null==_0x3a5065['unqueued']&&(_0x3a5065['unqueued']=0x0,_0x1439d8=_0x3a5065['empty']['fire'],_0x3a5065['empty']['fire']=function(){
_0x3a5065['unqueued']||_0x1439d8();

}),_0x3a5065['unqueued']++,_0x44523a['always'](function(){
_0x44523a['always'](function(){
_0x3a5065['unqueued']--,_0x4d29db['queue'](_0x625417,'fx')['length']||_0x3a5065['empty']['fire']();

});

}));
for(_0xd71a22 in _0x43a4c9)if(_0x1feead=_0x43a4c9[_0xd71a22],_0x12759e['test'](_0x1feead)){
if(delete _0x43a4c9[_0xd71a22],_0x2dacb0=_0x2dacb0||'toggle'===_0x1feead,_0x1feead===(_0x30129e?'hide':'show')){
if('show'!==_0x1feead||!_0x44b7c1||void 0x0===_0x44b7c1[_0xd71a22])continue;
_0x30129e=!0x0;

}_0x14c3cc[_0xd71a22]=_0x44b7c1&&_0x44b7c1[_0xd71a22]||_0x4d29db['style'](_0x625417,_0xd71a22);

}if(_0xf14608=!_0x4d29db['isEmptyObject'](_0x43a4c9),_0xf14608||!_0x4d29db['isEmptyObject'](_0x14c3cc)){
for(_0xd71a22 in(_0x419df1&&0x1===_0x625417['nodeType']&&(_0x211ad9['overflow']=[_0x425e32['overflow'],_0x425e32['overflowX'],_0x425e32['overflowY']],_0x1bf9fa=_0x44b7c1&&_0x44b7c1['display'],null==_0x1bf9fa&&(_0x1bf9fa=_0x4bdcef['get'](_0x625417,'display')),_0x44bdb4=_0x4d29db['css'](_0x625417,'display'),'none'===_0x44bdb4&&(_0x1bf9fa?_0x44bdb4=_0x1bf9fa:(_0x446907([_0x625417],!0x0),_0x1bf9fa=_0x625417['style']['display']||_0x1bf9fa,_0x44bdb4=_0x4d29db['css'](_0x625417,'display'),_0x446907([_0x625417]))),('inline'===_0x44bdb4||'inline-block'===_0x44bdb4&&null!=_0x1bf9fa)&&'none'===_0x4d29db['css'](_0x625417,'float')&&(_0xf14608||(_0x44523a['done'](function(){
_0x425e32['display']=_0x1bf9fa;

}),null==_0x1bf9fa&&(_0x44bdb4=_0x425e32['display'],_0x1bf9fa='none'===_0x44bdb4?'':_0x44bdb4)),_0x425e32['display']='inline-block')),_0x211ad9['overflow']&&(_0x425e32['overflow']='hidden',_0x44523a['always'](function(){
_0x425e32['overflow']=_0x211ad9['overflow'][0x0],_0x425e32['overflowX']=_0x211ad9['overflow'][0x1],_0x425e32['overflowY']=_0x211ad9['overflow'][0x2];

})),_0xf14608=!0x1,_0x14c3cc))_0xf14608||(_0x44b7c1?'hidden'in _0x44b7c1&&(_0x30129e=_0x44b7c1['hidden']):_0x44b7c1=_0x4bdcef['access'](_0x625417,'fxshow',{
'display':_0x1bf9fa
}),_0x2dacb0&&(_0x44b7c1['hidden']=!_0x30129e),_0x30129e&&_0x446907([_0x625417],!0x0),_0x44523a['done'](function(){
_0x30129e||_0x446907([_0x625417]),_0x4bdcef['remove'](_0x625417,'fxshow');
for(_0xd71a22 in _0x14c3cc)_0x4d29db['style'](_0x625417,_0xd71a22,_0x14c3cc[_0xd71a22]);

})),_0xf14608=_0x4f7c74(_0x30129e?_0x44b7c1[_0xd71a22]:0x0,_0xd71a22,_0x44523a),_0xd71a22 in _0x44b7c1||(_0x44b7c1[_0xd71a22]=_0xf14608['start'],_0x30129e&&(_0xf14608['end']=_0xf14608['start'],_0xf14608['start']=0x0));

}
}],'prefilter':function(_0x5d3c09,_0x4066c4){
_0x4066c4?_0x824279['prefilters']['unshift'](_0x5d3c09):_0x824279['prefilters']['push'](_0x5d3c09);

}
}),_0x4d29db['speed']=function(_0x566628,_0x59e861,_0x46fcab){
var _0x6fbad=_0x566628&&'object'==typeof _0x566628?_0x4d29db['extend']({

},_0x566628):{
'complete':_0x46fcab||!_0x46fcab&&_0x59e861||_0x4d29db['isFunction'](_0x566628)&&_0x566628,'duration':_0x566628,'easing':_0x46fcab&&_0x59e861||_0x59e861&&!_0x4d29db['isFunction'](_0x59e861)&&_0x59e861
};
return _0x4d29db['fx']['off']?_0x6fbad['duration']=0x0:'number'!=typeof _0x6fbad['duration']&&(_0x6fbad['duration']in _0x4d29db['fx']['speeds']?_0x6fbad['duration']=_0x4d29db['fx']['speeds'][_0x6fbad['duration']]:_0x6fbad['duration']=_0x4d29db['fx']['speeds']['_default']),null!=_0x6fbad['queue']&&!0x0!==_0x6fbad['queue']||(_0x6fbad['queue']='fx'),_0x6fbad['old']=_0x6fbad['complete'],_0x6fbad['complete']=function(){
_0x4d29db['isFunction'](_0x6fbad['old'])&&_0x6fbad['old']['call'](this),_0x6fbad['queue']&&_0x4d29db['dequeue'](this,_0x6fbad['queue']);

},_0x6fbad;

},_0x4d29db['fn']['extend']({
'fadeTo':function(_0x24fd4c,_0x556cbb,_0x35ba4d,_0x39d750){
return this['filter'](_0x5b0bee)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x556cbb
},_0x24fd4c,_0x35ba4d,_0x39d750);

},'animate':function(_0x42d500,_0x45b99f,_0x487a72,_0x2fe226){
var _0x39087e=_0x4d29db['isEmptyObject'](_0x42d500),_0x3b3ae7=_0x4d29db['speed'](_0x45b99f,_0x487a72,_0x2fe226);
return _0x45b99f=function(){
var _0x1b2d13=_0x824279(this,_0x4d29db['extend']({

},_0x42d500),_0x3b3ae7);
(_0x39087e||_0x4bdcef['get'](this,'finish'))&&_0x1b2d13['stop'](!0x0);

},(_0x45b99f['finish']=_0x45b99f,_0x39087e||!0x1===_0x3b3ae7['queue']?this['each'](_0x45b99f):this['queue'](_0x3b3ae7['queue'],_0x45b99f));

},'stop':function(_0x220aa1,_0x4fb1dc,_0x120dfe){
var _0x2f8781=function(_0x1a47f0){
var _0x464575=_0x1a47f0['stop'];
delete _0x1a47f0['stop'],_0x464575(_0x120dfe);

};
return'string'!=typeof _0x220aa1&&(_0x120dfe=_0x4fb1dc,_0x4fb1dc=_0x220aa1,_0x220aa1=void 0x0),_0x4fb1dc&&!0x1!==_0x220aa1&&this['queue'](_0x220aa1||'fx',[]),this['each'](function(){
var _0x1d6510=!0x0,_0x35f94b=null!=_0x220aa1&&_0x220aa1+'queueHooks',_0x4ac5bb=_0x4d29db['timers'],_0x9fe623=_0x4bdcef['get'](this);
if(_0x35f94b)_0x9fe623[_0x35f94b]&&_0x9fe623[_0x35f94b]['stop']&&_0x2f8781(_0x9fe623[_0x35f94b]);
else{
for(_0x35f94b in _0x9fe623)_0x9fe623[_0x35f94b]&&_0x9fe623[_0x35f94b]['stop']&&_0xe3dd78['test'](_0x35f94b)&&_0x2f8781(_0x9fe623[_0x35f94b]);

}for(_0x35f94b=_0x4ac5bb['length'];
_0x35f94b--;
)_0x4ac5bb[_0x35f94b]['elem']!==this||null!=_0x220aa1&&_0x4ac5bb[_0x35f94b]['queue']!==_0x220aa1||(_0x4ac5bb[_0x35f94b]['anim']['stop'](_0x120dfe),_0x1d6510=!0x1,_0x4ac5bb['splice'](_0x35f94b,0x1));
!_0x1d6510&&_0x120dfe||_0x4d29db['dequeue'](this,_0x220aa1);

});

},'finish':function(_0x13371b){
return!0x1!==_0x13371b&&(_0x13371b=_0x13371b||'fx'),this['each'](function(){
var _0x458c9c,_0x556748=_0x4bdcef['get'](this),_0x1e86d4=_0x556748[_0x13371b+'queue'];
_0x458c9c=_0x556748[_0x13371b+'queueHooks'];
var _0x9d7c4b=_0x4d29db['timers'],_0x1e12ee=_0x1e86d4?_0x1e86d4['length']:0x0;
_0x556748['finish']=!0x0,_0x4d29db['queue'](this,_0x13371b,[]),_0x458c9c&&_0x458c9c['stop']&&_0x458c9c['stop']['call'](this,!0x0);
for(_0x458c9c=_0x9d7c4b['length'];
_0x458c9c--;
)_0x9d7c4b[_0x458c9c]['elem']===this&&_0x9d7c4b[_0x458c9c]['queue']===_0x13371b&&(_0x9d7c4b[_0x458c9c]['anim']['stop'](!0x0),_0x9d7c4b['splice'](_0x458c9c,0x1));
for(_0x458c9c=0x0;
_0x458c9c<_0x1e12ee;
_0x458c9c++)_0x1e86d4[_0x458c9c]&&_0x1e86d4[_0x458c9c]['finish']&&_0x1e86d4[_0x458c9c]['finish']['call'](this);
delete _0x556748['finish'];

});

}
}),_0x4d29db['each'](['toggle','show','hide'],function(_0x1bdfa8,_0x267c57){
var _0x2b7819=_0x4d29db['fn'][_0x267c57];
_0x4d29db['fn'][_0x267c57]=function(_0x2d793d,_0x4cbb10,_0x209bfa){
return null==_0x2d793d||'boolean'==typeof _0x2d793d?_0x2b7819['apply'](this,arguments):this['animate'](_0x497bc8(_0x267c57,!0x0),_0x2d793d,_0x4cbb10,_0x209bfa);

};

}),_0x4d29db['each']({
'slideDown':_0x497bc8('show'),'slideUp':_0x497bc8('hide'),'slideToggle':_0x497bc8('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x5ce04b,_0x5b49c2){
_0x4d29db['fn'][_0x5ce04b]=function(_0x141cb3,_0x51c014,_0x53d06a){
return this['animate'](_0x5b49c2,_0x141cb3,_0x51c014,_0x53d06a);

};

}),_0x4d29db['timers']=[],_0x4d29db['fx']['tick']=function(){
var _0x223dcf,_0x3b9ac7=0x0,_0x133543=_0x4d29db['timers'];
for(_0xd3ef9f=_0x4d29db['now']();
_0x3b9ac7<_0x133543['length'];
_0x3b9ac7++)_0x223dcf=_0x133543[_0x3b9ac7],_0x223dcf()||_0x133543[_0x3b9ac7]!==_0x223dcf||_0x133543['splice'](_0x3b9ac7--,0x1);
_0x133543['length']||_0x4d29db['fx']['stop'](),_0xd3ef9f=void 0x0;

},_0x4d29db['fx']['timer']=function(_0x20f471){
_0x4d29db['timers']['push'](_0x20f471),_0x4d29db['fx']['start']();

},_0x4d29db['fx']['interval']=0xd,_0x4d29db['fx']['start']=function(){
_0x477c44||(_0x477c44=!0x0,_0x28933f());

},_0x4d29db['fx']['stop']=function(){
_0x477c44=null;

},_0x4d29db['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x4d29db['fn']['delay']=function(_0x48b733,_0x5aeed6){
return _0x48b733=_0x4d29db['fx']?_0x4d29db['fx']['speeds'][_0x48b733]||_0x48b733:_0x48b733,_0x5aeed6=_0x5aeed6||'fx',this['queue'](_0x5aeed6,function(_0x25b235,_0x12ea93){
var _0x42f057=_0x3a88ac['setTimeout'](_0x25b235,_0x48b733);
_0x12ea93['stop']=function(){
_0x3a88ac['clearTimeout'](_0x42f057);

};

});

};
var _0x3fefdd=_0x49a4c9['createElement']('input'),_0x115325=_0x49a4c9['createElement']('select')['appendChild'](_0x49a4c9['createElement']('option'));
_0x3fefdd['type']='checkbox',_0x568b83['checkOn']=''!==_0x3fefdd['value'],_0x568b83['optSelected']=_0x115325['selected'],_0x3fefdd=_0x49a4c9['createElement']('input'),_0x3fefdd['value']='t',_0x3fefdd['type']='radio',_0x568b83['radioValue']='t'===_0x3fefdd['value'];
var _0x2035d5,_0x1d8f90=_0x4d29db['expr']['attrHandle'];
_0x4d29db['fn']['extend']({
'attr':function(_0x58368d,_0x280b00){
return _0x5bdc19(this,_0x4d29db['attr'],_0x58368d,_0x280b00,0x1<arguments['length']);

},'removeAttr':function(_0x125553){
return this['each'](function(){
_0x4d29db['removeAttr'](this,_0x125553);

});

}
}),_0x4d29db['extend']({
'attr':function(_0x31d0e5,_0x2ddeb2,_0x5356a5){
var _0x24b6df,_0x3f6cc7,_0x16ae40=_0x31d0e5['nodeType'];
if(0x3!==_0x16ae40&&0x8!==_0x16ae40&&0x2!==_0x16ae40)return'undefined'==typeof _0x31d0e5['getAttribute']?_0x4d29db['prop'](_0x31d0e5,_0x2ddeb2,_0x5356a5):(0x1===_0x16ae40&&_0x4d29db['isXMLDoc'](_0x31d0e5)||(_0x3f6cc7=_0x4d29db['attrHooks'][_0x2ddeb2['toLowerCase']()]||(_0x4d29db['expr']['match']['bool']['test'](_0x2ddeb2)?_0x2035d5:void 0x0)),void 0x0!==_0x5356a5?null===_0x5356a5?void _0x4d29db['removeAttr'](_0x31d0e5,_0x2ddeb2):_0x3f6cc7&&'set'in _0x3f6cc7&&void 0x0!==(_0x24b6df=_0x3f6cc7['set'](_0x31d0e5,_0x5356a5,_0x2ddeb2))?_0x24b6df:(_0x31d0e5['setAttribute'](_0x2ddeb2,_0x5356a5+''),_0x5356a5):_0x3f6cc7&&'get'in _0x3f6cc7&&null!==(_0x24b6df=_0x3f6cc7['get'](_0x31d0e5,_0x2ddeb2))?_0x24b6df:(_0x24b6df=_0x4d29db['find']['attr'](_0x31d0e5,_0x2ddeb2),null==_0x24b6df?void 0x0:_0x24b6df));

},'attrHooks':{
'type':{
'set':function(_0x34c77f,_0x28f069){
if(!_0x568b83['radioValue']&&'radio'===_0x28f069&&_0x140c6a(_0x34c77f,'input')){
var _0x5c6bc8=_0x34c77f['value'];
return _0x34c77f['setAttribute']('type',_0x28f069),_0x5c6bc8&&(_0x34c77f['value']=_0x5c6bc8),_0x28f069;

}
}
}
},'removeAttr':function(_0x16110b,_0x122fac){
var _0x1f7ba4,_0x427d09=0x0,_0x53debf=_0x122fac&&_0x122fac['match'](_0x383cac);
if(_0x53debf&&0x1===_0x16110b['nodeType']){
for(;
_0x1f7ba4=_0x53debf[_0x427d09++];
)_0x16110b['removeAttribute'](_0x1f7ba4);

}
}
}),_0x2035d5={
'set':function(_0x42d292,_0x1fc616,_0x44fb37){
return!0x1===_0x1fc616?_0x4d29db['removeAttr'](_0x42d292,_0x44fb37):_0x42d292['setAttribute'](_0x44fb37,_0x44fb37),_0x44fb37;

}
},_0x4d29db['each'](_0x4d29db['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x27d179,_0x22727b){
var _0x3fb3a0=_0x1d8f90[_0x22727b]||_0x4d29db['find']['attr'];
_0x1d8f90[_0x22727b]=function(_0x18a2b7,_0x5d2a3d,_0x1fb5cb){
var _0x5c0f67,_0x4a3845,_0xcc6223=_0x5d2a3d['toLowerCase']();
return _0x1fb5cb||(_0x4a3845=_0x1d8f90[_0xcc6223],_0x1d8f90[_0xcc6223]=_0x5c0f67,_0x5c0f67=null!=_0x3fb3a0(_0x18a2b7,_0x5d2a3d,_0x1fb5cb)?_0xcc6223:null,_0x1d8f90[_0xcc6223]=_0x4a3845),_0x5c0f67;

};

});
var _0x5325cc=/^(?:input|select|textarea|button)$/i,_0x356a91=/^(?:a|area)$/i;
_0x4d29db['fn']['extend']({
'prop':function(_0x42f03c,_0x414d91){
return _0x5bdc19(this,_0x4d29db['prop'],_0x42f03c,_0x414d91,0x1<arguments['length']);

},'removeProp':function(_0x158ddd){
return this['each'](function(){
delete this[_0x4d29db['propFix'][_0x158ddd]||_0x158ddd];

});

}
}),_0x4d29db['extend']({
'prop':function(_0x491a01,_0x42c7c9,_0x1c8799){
var _0x211859,_0x4d900b,_0x222e5c=_0x491a01['nodeType'];
if(0x3!==_0x222e5c&&0x8!==_0x222e5c&&0x2!==_0x222e5c)return 0x1===_0x222e5c&&_0x4d29db['isXMLDoc'](_0x491a01)||(_0x42c7c9=_0x4d29db['propFix'][_0x42c7c9]||_0x42c7c9,_0x4d900b=_0x4d29db['propHooks'][_0x42c7c9]),void 0x0!==_0x1c8799?_0x4d900b&&'set'in _0x4d900b&&void 0x0!==(_0x211859=_0x4d900b['set'](_0x491a01,_0x1c8799,_0x42c7c9))?_0x211859:_0x491a01[_0x42c7c9]=_0x1c8799:_0x4d900b&&'get'in _0x4d900b&&null!==(_0x211859=_0x4d900b['get'](_0x491a01,_0x42c7c9))?_0x211859:_0x491a01[_0x42c7c9];

},'propHooks':{
'tabIndex':{
'get':function(_0x54aeab){
var _0x484a53=_0x4d29db['find']['attr'](_0x54aeab,'tabindex');
return _0x484a53?parseInt(_0x484a53,0xa):_0x5325cc['test'](_0x54aeab['nodeName'])||_0x356a91['test'](_0x54aeab['nodeName'])&&_0x54aeab['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x568b83['optSelected']||(_0x4d29db['propHooks']['selected']={
'get':function(_0x163661){
return _0x163661=_0x163661['parentNode'],(_0x163661&&_0x163661['parentNode']&&_0x163661['parentNode']['selectedIndex'],null);

},'set':function(_0x108d1a){
_0x108d1a=_0x108d1a['parentNode'],_0x108d1a&&(_0x108d1a['selectedIndex'],_0x108d1a['parentNode']&&_0x108d1a['parentNode']['selectedIndex']);

}
}),_0x4d29db['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x4d29db['propFix'][this['toLowerCase']()]=this;

}),_0x4d29db['fn']['extend']({
'addClass':function(_0x5f1107){
var _0xd84888,_0x4cfdc1,_0x51f22c,_0x109192,_0x2905f2,_0x437978,_0x541cad=0x0;
if(_0x4d29db['isFunction'](_0x5f1107))return this['each'](function(_0x1f50e5){
_0x4d29db(this)['addClass'](_0x5f1107['call'](this,_0x1f50e5,_0x28dfe4(this)));

});
if('string'==typeof _0x5f1107&&_0x5f1107){
for(_0xd84888=_0x5f1107['match'](_0x383cac)||[];
_0x4cfdc1=this[_0x541cad++];
)if(_0x109192=_0x28dfe4(_0x4cfdc1),_0x51f22c=0x1===_0x4cfdc1['nodeType']&&'\x20'+_0x2ebf7f(_0x109192)+'\x20'){
for(_0x437978=0x0;
_0x2905f2=_0xd84888[_0x437978++];
)0x0>_0x51f22c['indexOf']('\x20'+_0x2905f2+'\x20')&&(_0x51f22c+=_0x2905f2+'\x20');
_0x51f22c=_0x2ebf7f(_0x51f22c),_0x109192!==_0x51f22c&&_0x4cfdc1['setAttribute']('class',_0x51f22c);

}
}return this;

},'removeClass':function(_0x3e36f8){
var _0x17ae69,_0xbefe8e,_0x447a2f,_0x6e1bd2,_0xb4bd2d,_0x2b165c,_0x40afb0=0x0;
if(_0x4d29db['isFunction'](_0x3e36f8))return this['each'](function(_0x3a9f28){
_0x4d29db(this)['removeClass'](_0x3e36f8['call'](this,_0x3a9f28,_0x28dfe4(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x3e36f8&&_0x3e36f8){
for(_0x17ae69=_0x3e36f8['match'](_0x383cac)||[];
_0xbefe8e=this[_0x40afb0++];
)if(_0x6e1bd2=_0x28dfe4(_0xbefe8e),_0x447a2f=0x1===_0xbefe8e['nodeType']&&'\x20'+_0x2ebf7f(_0x6e1bd2)+'\x20'){
for(_0x2b165c=0x0;
_0xb4bd2d=_0x17ae69[_0x2b165c++];
)for(;
-0x1<_0x447a2f['indexOf']('\x20'+_0xb4bd2d+'\x20');
)_0x447a2f=_0x447a2f['replace']('\x20'+_0xb4bd2d+'\x20','\x20');
_0x447a2f=_0x2ebf7f(_0x447a2f),_0x6e1bd2!==_0x447a2f&&_0xbefe8e['setAttribute']('class',_0x447a2f);

}
}return this;

},'toggleClass':function(_0x1ebb06,_0x55c509){
var _0x4a8b28=typeof _0x1ebb06;
return'boolean'==typeof _0x55c509&&'string'===_0x4a8b28?_0x55c509?this['addClass'](_0x1ebb06):this['removeClass'](_0x1ebb06):_0x4d29db['isFunction'](_0x1ebb06)?this['each'](function(_0x394ff0){
_0x4d29db(this)['toggleClass'](_0x1ebb06['call'](this,_0x394ff0,_0x28dfe4(this),_0x55c509),_0x55c509);

}):this['each'](function(){
var _0x2c423e,_0x48c986,_0x536979,_0x3b207c;
if('string'===_0x4a8b28){
_0x48c986=0x0,_0x536979=_0x4d29db(this);
for(_0x3b207c=_0x1ebb06['match'](_0x383cac)||[];
_0x2c423e=_0x3b207c[_0x48c986++];
)_0x536979['hasClass'](_0x2c423e)?_0x536979['removeClass'](_0x2c423e):_0x536979['addClass'](_0x2c423e);

}else void 0x0!==_0x1ebb06&&'boolean'!==_0x4a8b28||(_0x2c423e=_0x28dfe4(this),_0x2c423e&&_0x4bdcef['set'](this,'__className__',_0x2c423e),this['setAttribute']&&this['setAttribute']('class',_0x2c423e||!0x1===_0x1ebb06?'':_0x4bdcef['get'](this,'__className__')||''));

});

},'hasClass':function(_0x35d0cd){
var _0x7d2c2f,_0x333ab4=0x0;
for(_0x35d0cd='\x20'+_0x35d0cd+'\x20';
_0x7d2c2f=this[_0x333ab4++];
)if(0x1===_0x7d2c2f['nodeType']&&-0x1<('\x20'+_0x2ebf7f(_0x28dfe4(_0x7d2c2f))+'\x20')['indexOf'](_0x35d0cd))return!0x0;
return!0x1;

}
});
var _0x14c412=/\r/g;
_0x4d29db['fn']['extend']({
'val':function(_0x44ec8d){
var _0x76c790,_0x18c6c7,_0x5d948e,_0x1968d4=this[0x0];
if(arguments['length'])return _0x5d948e=_0x4d29db['isFunction'](_0x44ec8d),this['each'](function(_0x32af64){
var _0x268762;
0x1===this['nodeType']&&(_0x268762=_0x5d948e?_0x44ec8d['call'](this,_0x32af64,_0x4d29db(this)['val']()):_0x44ec8d,null==_0x268762?_0x268762='':'number'==typeof _0x268762?_0x268762+='':Array['isArray'](_0x268762)&&(_0x268762=_0x4d29db['map'](_0x268762,function(_0x8b054d){
return null==_0x8b054d?'':_0x8b054d+'';

})),_0x76c790=_0x4d29db['valHooks'][this['type']]||_0x4d29db['valHooks'][this['nodeName']['toLowerCase']()],_0x76c790&&'set'in _0x76c790&&void 0x0!==_0x76c790['set'](this,_0x268762,'value')||(this['value']=_0x268762));

});
if(_0x1968d4)return _0x76c790=_0x4d29db['valHooks'][_0x1968d4['type']]||_0x4d29db['valHooks'][_0x1968d4['nodeName']['toLowerCase']()],_0x76c790&&'get'in _0x76c790&&void 0x0!==(_0x18c6c7=_0x76c790['get'](_0x1968d4,'value'))?_0x18c6c7:(_0x18c6c7=_0x1968d4['value'],'string'==typeof _0x18c6c7?_0x18c6c7['replace'](_0x14c412,''):null==_0x18c6c7?'':_0x18c6c7);

}
}),_0x4d29db['extend']({
'valHooks':{
'option':{
'get':function(_0x2812dd){
var _0x2c2a23=_0x4d29db['find']['attr'](_0x2812dd,'value');
return null!=_0x2c2a23?_0x2c2a23:_0x2ebf7f(_0x4d29db['text'](_0x2812dd));

}
},'select':{
'get':function(_0x231926){
var _0x7b73fa,_0x5b17b3,_0x18626a=_0x231926['options'],_0x30110c=_0x231926['selectedIndex'],_0xf1d904='select-one'===_0x231926['type'],_0x3a0a1e=_0xf1d904?null:[],_0x1b5b10=_0xf1d904?_0x30110c+0x1:_0x18626a['length'];
for(_0x5b17b3=0x0>_0x30110c?_0x1b5b10:_0xf1d904?_0x30110c:0x0;
_0x5b17b3<_0x1b5b10;
_0x5b17b3++)if(_0x7b73fa=_0x18626a[_0x5b17b3],(_0x7b73fa['selected']||_0x5b17b3===_0x30110c)&&!_0x7b73fa['disabled']&&(!_0x7b73fa['parentNode']['disabled']||!_0x140c6a(_0x7b73fa['parentNode'],'optgroup'))){
if(_0x231926=_0x4d29db(_0x7b73fa)['val'](),_0xf1d904)return _0x231926;
_0x3a0a1e['push'](_0x231926);

}return _0x3a0a1e;

},'set':function(_0x2c938d,_0x34918b){
for(var _0x56b1c8,_0x3cc11c,_0x5b1bb8=_0x2c938d['options'],_0x5c109e=_0x4d29db['makeArray'](_0x34918b),_0x257db9=_0x5b1bb8['length'];
_0x257db9--;
)_0x3cc11c=_0x5b1bb8[_0x257db9],(_0x3cc11c['selected']=-0x1<_0x4d29db['inArray'](_0x4d29db['valHooks']['option']['get'](_0x3cc11c),_0x5c109e))&&(_0x56b1c8=!0x0);
return _0x56b1c8||(_0x2c938d['selectedIndex']=-0x1),_0x5c109e;

}
}
}
}),_0x4d29db['each'](['radio','checkbox'],function(){
_0x4d29db['valHooks'][this]={
'set':function(_0x36b78f,_0x2ca0e5){
if(Array['isArray'](_0x2ca0e5))return _0x36b78f['checked']=-0x1<_0x4d29db['inArray'](_0x4d29db(_0x36b78f)['val'](),_0x2ca0e5);

}
},_0x568b83['checkOn']||(_0x4d29db['valHooks'][this]['get']=function(_0x478956){
return null===_0x478956['getAttribute']('value')?'on':_0x478956['value'];

});

});
var _0x184e85=/^(?:focusinfocus|focusoutblur)$/;
_0x4d29db['extend'](_0x4d29db['event'],{
'trigger':function(_0x5b297c,_0xb4d36f,_0x3ee0c2,_0x2aeceb){
var _0x3acef0,_0xc82151,_0x2924a1,_0x1cc703,_0x151bdc,_0x1b15de,_0x15192f,_0x52f49c=[_0x3ee0c2||_0x49a4c9],_0x113bb9=_0x4f4927['call'](_0x5b297c,'type')?_0x5b297c['type']:_0x5b297c;
_0x3acef0=_0x4f4927['call'](_0x5b297c,'namespace')?_0x5b297c['namespace']['split']('.'):[];
if(_0xc82151=_0x2924a1=_0x3ee0c2=_0x3ee0c2||_0x49a4c9,0x3!==_0x3ee0c2['nodeType']&&0x8!==_0x3ee0c2['nodeType']&&!_0x184e85['test'](_0x113bb9+_0x4d29db['event']['triggered'])&&(-0x1<_0x113bb9['indexOf']('.')&&(_0x3acef0=_0x113bb9['split']('.'),_0x113bb9=_0x3acef0['shift'](),_0x3acef0['sort']()),_0x151bdc=0x0>_0x113bb9['indexOf'](':')&&'on'+_0x113bb9,_0x5b297c=_0x5b297c[_0x4d29db['expando']]?_0x5b297c:new _0x4d29db['Event'](_0x113bb9,'object'==typeof _0x5b297c&&_0x5b297c),_0x5b297c['isTrigger']=_0x2aeceb?0x2:0x3,_0x5b297c['namespace']=_0x3acef0['join']('.'),_0x5b297c['rnamespace']=_0x5b297c['namespace']?RegExp('(^|\x5c.)'+_0x3acef0['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x5b297c['result']=void 0x0,_0x5b297c['target']||(_0x5b297c['target']=_0x3ee0c2),_0xb4d36f=null==_0xb4d36f?[_0x5b297c]:_0x4d29db['makeArray'](_0xb4d36f,[_0x5b297c]),_0x15192f=_0x4d29db['event']['special'][_0x113bb9]||{

},_0x2aeceb||!_0x15192f['trigger']||!0x1!==_0x15192f['trigger']['apply'](_0x3ee0c2,_0xb4d36f))){
if(!_0x2aeceb&&!_0x15192f['noBubble']&&!_0x4d29db['isWindow'](_0x3ee0c2)){
_0x1cc703=_0x15192f['delegateType']||_0x113bb9;
for(_0x184e85['test'](_0x1cc703+_0x113bb9)||(_0xc82151=_0xc82151['parentNode']);
_0xc82151;
_0xc82151=_0xc82151['parentNode'])_0x52f49c['push'](_0xc82151),_0x2924a1=_0xc82151;
_0x2924a1===(_0x3ee0c2['ownerDocument']||_0x49a4c9)&&_0x52f49c['push'](_0x2924a1['defaultView']||_0x2924a1['parentWindow']||_0x3a88ac);

}for(_0x3acef0=0x0;
(_0xc82151=_0x52f49c[_0x3acef0++])&&!_0x5b297c['isPropagationStopped']();
)_0x5b297c['type']=0x1<_0x3acef0?_0x1cc703:_0x15192f['bindType']||_0x113bb9,(_0x1b15de=(_0x4bdcef['get'](_0xc82151,'events')||{

})[_0x5b297c['type']]&&_0x4bdcef['get'](_0xc82151,'handle'))&&_0x1b15de['apply'](_0xc82151,_0xb4d36f),(_0x1b15de=_0x151bdc&&_0xc82151[_0x151bdc])&&_0x1b15de['apply']&&_0x493c70(_0xc82151)&&(_0x5b297c['result']=_0x1b15de['apply'](_0xc82151,_0xb4d36f),!0x1===_0x5b297c['result']&&_0x5b297c['preventDefault']());
return _0x5b297c['type']=_0x113bb9,_0x2aeceb||_0x5b297c['isDefaultPrevented']()||_0x15192f['_default']&&!0x1!==_0x15192f['_default']['apply'](_0x52f49c['pop'](),_0xb4d36f)||!_0x493c70(_0x3ee0c2)||_0x151bdc&&_0x4d29db['isFunction'](_0x3ee0c2[_0x113bb9])&&!_0x4d29db['isWindow'](_0x3ee0c2)&&(_0x2924a1=_0x3ee0c2[_0x151bdc],_0x2924a1&&(_0x3ee0c2[_0x151bdc]=null),_0x4d29db['event']['triggered']=_0x113bb9,_0x3ee0c2[_0x113bb9](),_0x4d29db['event']['triggered']=void 0x0,_0x2924a1&&(_0x3ee0c2[_0x151bdc]=_0x2924a1)),_0x5b297c['result'];

}
},'simulate':function(_0x35ab4c,_0x4f8a60,_0x430cc1){
_0x35ab4c=_0x4d29db['extend'](new _0x4d29db['Event'](),_0x430cc1,{
'type':_0x35ab4c,'isSimulated':!0x0
}),_0x4d29db['event']['trigger'](_0x35ab4c,null,_0x4f8a60);

}
}),_0x4d29db['fn']['extend']({
'trigger':function(_0x34176a,_0xd46e71){
return this['each'](function(){
_0x4d29db['event']['trigger'](_0x34176a,_0xd46e71,this);

});

},'triggerHandler':function(_0x4ba239,_0x3b575b){
var _0x27fa09=this[0x0];
if(_0x27fa09)return _0x4d29db['event']['trigger'](_0x4ba239,_0x3b575b,_0x27fa09,!0x0);

}
}),_0x4d29db['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x4721da,_0x392260){
_0x4d29db['fn'][_0x392260]=function(_0x3da8a4,_0x5fb0ad){
return 0x0<arguments['length']?this['on'](_0x392260,null,_0x3da8a4,_0x5fb0ad):this['trigger'](_0x392260);

};

}),_0x4d29db['fn']['extend']({
'hover':function(_0x1b51fe,_0x576a15){
return this['mouseenter'](_0x1b51fe)['mouseleave'](_0x576a15||_0x1b51fe);

}
}),_0x568b83['focusin']='onfocusin'in _0x3a88ac,_0x568b83['focusin']||_0x4d29db['each']({
'focus':'focusin','blur':'focusout'
},function(_0x4ab013,_0x15d04a){
var _0x493c0a=function(_0x43fce0){
_0x4d29db['event']['simulate'](_0x15d04a,_0x43fce0['target'],_0x4d29db['event']['fix'](_0x43fce0));

};
_0x4d29db['event']['special'][_0x15d04a]={
'setup':function(){
var _0x2abe3f=this['ownerDocument']||this,_0x5879b9=_0x4bdcef['access'](_0x2abe3f,_0x15d04a);
_0x5879b9||_0x2abe3f['addEventListener'](_0x4ab013,_0x493c0a,!0x0),_0x4bdcef['access'](_0x2abe3f,_0x15d04a,(_0x5879b9||0x0)+0x1);

},'teardown':function(){
var _0x5a6e3d=this['ownerDocument']||this,_0x558331=_0x4bdcef['access'](_0x5a6e3d,_0x15d04a)-0x1;
_0x558331?_0x4bdcef['access'](_0x5a6e3d,_0x15d04a,_0x558331):(_0x5a6e3d['removeEventListener'](_0x4ab013,_0x493c0a,!0x0),_0x4bdcef['remove'](_0x5a6e3d,_0x15d04a));

}
};

});
var _0x3248ab=_0x3a88ac['location'],_0x211094=_0x4d29db['now'](),_0x3f3138=/\?/;
_0x4d29db['parseXML']=function(_0x14c85b){
var _0x146e36;
if(!_0x14c85b||'string'!=typeof _0x14c85b)return null;
try{
_0x146e36=new _0x3a88ac['DOMParser']()['parseFromString'](_0x14c85b,'text/xml');

}catch(_0x584914){
_0x146e36=void 0x0;

}return _0x146e36&&!_0x146e36['getElementsByTagName']('parsererror')['length']||_0x4d29db['error']('Invalid\x20XML:\x20'+_0x14c85b),_0x146e36;

};
var _0x5d6132=/\[\]$/,_0x4e4b2f=/\r?\n/g,_0x1e3c20=/^(?:submit|button|image|reset|file)$/i,_0xe01a2e=/^(?:input|select|textarea|keygen)/i;
_0x4d29db['param']=function(_0x3ba5d9,_0x2deab0){
var _0x531858,_0x278672=[],_0x15ad2b=function(_0x39afb7,_0x220596){
var _0x35f082=_0x4d29db['isFunction'](_0x220596)?_0x220596():_0x220596;
_0x278672[_0x278672['length']]=encodeURIComponent(_0x39afb7)+'='+encodeURIComponent(null==_0x35f082?'':_0x35f082);

};
if(Array['isArray'](_0x3ba5d9)||_0x3ba5d9['jquery']&&!_0x4d29db['isPlainObject'](_0x3ba5d9))_0x4d29db['each'](_0x3ba5d9,function(){
_0x15ad2b(this['name'],this['value']);

});
else{
for(_0x531858 in _0x3ba5d9)_0x38834c(_0x531858,_0x3ba5d9[_0x531858],_0x2deab0,_0x15ad2b);

}return _0x278672['join']('&');

},_0x4d29db['fn']['extend']({
'serialize':function(){
return _0x4d29db['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x44f40b=_0x4d29db['prop'](this,'elements');
return _0x44f40b?_0x4d29db['makeArray'](_0x44f40b):this;

})['filter'](function(){
var _0x3cc146=this['type'];
return this['name']&&!_0x4d29db(this)['is'](':disabled')&&_0xe01a2e['test'](this['nodeName'])&&!_0x1e3c20['test'](_0x3cc146)&&(this['checked']||!_0x261255['test'](_0x3cc146));

})['map'](function(_0x161cc2,_0x4ce1f3){
var _0x3761df=_0x4d29db(this)['val']();
return null==_0x3761df?null:Array['isArray'](_0x3761df)?_0x4d29db['map'](_0x3761df,function(_0x189cf6){
return{
'name':_0x4ce1f3['name'],'value':_0x189cf6['replace'](_0x4e4b2f,'\x0d\x0a')
};

}):{
'name':_0x4ce1f3['name'],'value':_0x3761df['replace'](_0x4e4b2f,'\x0d\x0a')
};

})['get']();

}
});
var _0x59b396=/%20/g,_0x26fc79=/#.*$/,_0x15cab7=/([?&])_=[^&]*/,_0x4e1cb7=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x5b37a4=/^(?:GET|HEAD)$/,_0x32d527=/^\/\//,_0x39f0ec={

},_0x1a1367={

},_0x332aea='*/'['concat']('*'),_0x4a534d=_0x49a4c9['createElement']('a');
_0x4a534d['href']=_0x3248ab['href'],_0x4d29db['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x3248ab['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x3248ab['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x332aea,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x4d29db['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x40216b,_0x5361ab){
return _0x5361ab?_0x2b7418(_0x2b7418(_0x40216b,_0x4d29db['ajaxSettings']),_0x5361ab):_0x2b7418(_0x4d29db['ajaxSettings'],_0x40216b);

},'ajaxPrefilter':_0x1f1f66(_0x39f0ec),'ajaxTransport':_0x1f1f66(_0x1a1367),'ajax':function(_0x158699,_0x419b74){
function _0x3fc0b8(_0xf1a0ce,_0x4087c3,_0x391d1f,_0x11291){
var _0x58b211,_0xc9d260,_0xe58262,_0x25051c,_0x19b83e=_0x4087c3;
if(!_0x362d43){
_0x362d43=!0x0,_0x32ce9f&&_0x3a88ac['clearTimeout'](_0x32ce9f),_0x26687a=void 0x0,_0x2f7ace=_0x11291||'',_0x2d7c6a['readyState']=0x0<_0xf1a0ce?0x4:0x0,_0x11291=0xc8<=_0xf1a0ce&&0x12c>_0xf1a0ce||0x130===_0xf1a0ce;
if(_0x391d1f){
_0xe58262=_0x5d22c9;
for(var _0x377ece=_0x2d7c6a,_0x465489,_0x4dc035,_0x2cff71,_0x51f5c0,_0x3152fa=_0xe58262['contents'],_0xe86b66=_0xe58262['dataTypes'];
'*'===_0xe86b66[0x0];
)_0xe86b66['shift'](),void 0x0===_0x465489&&(_0x465489=_0xe58262['mimeType']||_0x377ece['getResponseHeader']('Content-Type'));
if(_0x465489){
for(_0x4dc035 in _0x3152fa)if(_0x3152fa[_0x4dc035]&&_0x3152fa[_0x4dc035]['test'](_0x465489)){
_0xe86b66['unshift'](_0x4dc035);
break;

}
}if(_0xe86b66[0x0]in _0x391d1f)_0x2cff71=_0xe86b66[0x0];
else{
for(_0x4dc035 in _0x391d1f){
if(!_0xe86b66[0x0]||_0xe58262['converters'][_0x4dc035+'\x20'+_0xe86b66[0x0]]){
_0x2cff71=_0x4dc035;
break;

}_0x51f5c0||(_0x51f5c0=_0x4dc035);

}_0x2cff71=_0x2cff71||_0x51f5c0;

}_0xe58262=_0x391d1f=_0x2cff71?(_0x2cff71!==_0xe86b66[0x0]&&_0xe86b66['unshift'](_0x2cff71),_0x391d1f[_0x2cff71]):void 0x0;

}var _0x271cfa;
_0x11e130:{
_0x391d1f=_0x5d22c9,_0x465489=_0xe58262,_0x4dc035=_0x2d7c6a,_0x2cff71=_0x11291;
var _0xcf7109,_0x29cee7,_0x3957c2;
_0xe58262={

},_0x377ece=_0x391d1f['dataTypes']['slice']();
if(_0x377ece[0x1]){
for(_0xcf7109 in _0x391d1f['converters'])_0xe58262[_0xcf7109['toLowerCase']()]=_0x391d1f['converters'][_0xcf7109];

}for(_0x51f5c0=_0x377ece['shift']();
_0x51f5c0;
)if(_0x391d1f['responseFields'][_0x51f5c0]&&(_0x4dc035[_0x391d1f['responseFields'][_0x51f5c0]]=_0x465489),!_0x3957c2&&_0x2cff71&&_0x391d1f['dataFilter']&&(_0x465489=_0x391d1f['dataFilter'](_0x465489,_0x391d1f['dataType'])),_0x3957c2=_0x51f5c0,_0x51f5c0=_0x377ece['shift']()){
if('*'===_0x51f5c0)_0x51f5c0=_0x3957c2;
else{
if('*'!==_0x3957c2&&_0x3957c2!==_0x51f5c0){
if(_0xcf7109=_0xe58262[_0x3957c2+'\x20'+_0x51f5c0]||_0xe58262['*\x20'+_0x51f5c0],!_0xcf7109){
for(_0x271cfa in _0xe58262)if(_0x29cee7=_0x271cfa['split']('\x20'),_0x29cee7[0x1]===_0x51f5c0&&(_0xcf7109=_0xe58262[_0x3957c2+'\x20'+_0x29cee7[0x0]]||_0xe58262['*\x20'+_0x29cee7[0x0]])){
!0x0===_0xcf7109?_0xcf7109=_0xe58262[_0x271cfa]:!0x0!==_0xe58262[_0x271cfa]&&(_0x51f5c0=_0x29cee7[0x0],_0x377ece['unshift'](_0x29cee7[0x1]));
break;

}
}if(!0x0!==_0xcf7109){
if(_0xcf7109&&_0x391d1f['throws'])_0x465489=_0xcf7109(_0x465489);
else try{
_0x465489=_0xcf7109(_0x465489);

}catch(_0x4c7d62){
_0x271cfa={
'state':'parsererror','error':_0xcf7109?_0x4c7d62:'No\x20conversion\x20from\x20'+_0x3957c2+'\x20to\x20'+_0x51f5c0
};
break _0x11e130;

}
}
}
}
}_0x271cfa={
'state':'success','data':_0x465489
};

}_0xe58262=_0x271cfa,_0x11291?(_0x5d22c9['ifModified']&&(_0x25051c=_0x2d7c6a['getResponseHeader']('Last-Modified'),_0x25051c&&(_0x4d29db['lastModified'][_0x5ad99c]=_0x25051c),_0x25051c=_0x2d7c6a['getResponseHeader']('etag'),_0x25051c&&(_0x4d29db['etag'][_0x5ad99c]=_0x25051c)),0xcc===_0xf1a0ce||'HEAD'===_0x5d22c9['type']?_0x19b83e='nocontent':0x130===_0xf1a0ce?_0x19b83e='notmodified':(_0x19b83e=_0xe58262['state'],_0x58b211=_0xe58262['data'],_0xc9d260=_0xe58262['error'],_0x11291=!_0xc9d260)):(_0xc9d260=_0x19b83e,!_0xf1a0ce&&_0x19b83e||(_0x19b83e='error',0x0>_0xf1a0ce&&(_0xf1a0ce=0x0))),_0x2d7c6a['status']=_0xf1a0ce,_0x2d7c6a['statusText']=(_0x4087c3||_0x19b83e)+'',_0x11291?_0xbc289['resolveWith'](_0x4b9dcc,[_0x58b211,_0x19b83e,_0x2d7c6a]):_0xbc289['rejectWith'](_0x4b9dcc,[_0x2d7c6a,_0x19b83e,_0xc9d260]),_0x2d7c6a['statusCode'](_0x3b689f),_0x3b689f=void 0x0,_0x300d06&&_0x3c24de['trigger'](_0x11291?'ajaxSuccess':'ajaxError',[_0x2d7c6a,_0x5d22c9,_0x11291?_0x58b211:_0xc9d260]),_0x2ff6d2['fireWith'](_0x4b9dcc,[_0x2d7c6a,_0x19b83e]),_0x300d06&&(_0x3c24de['trigger']('ajaxComplete',[_0x2d7c6a,_0x5d22c9]),--_0x4d29db['active']||_0x4d29db['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x158699&&(_0x419b74=_0x158699,_0x158699=void 0x0),_0x419b74=_0x419b74||{

};
var _0x26687a,_0x5ad99c,_0x2f7ace,_0x56751d,_0x32ce9f,_0x4144f8,_0x362d43,_0x300d06,_0x1190fb,_0xa026ae,_0x5d22c9=_0x4d29db['ajaxSetup']({

},_0x419b74),_0x4b9dcc=_0x5d22c9['context']||_0x5d22c9,_0x3c24de=_0x5d22c9['context']&&(_0x4b9dcc['nodeType']||_0x4b9dcc['jquery'])?_0x4d29db(_0x4b9dcc):_0x4d29db['event'],_0xbc289=_0x4d29db['Deferred'](),_0x2ff6d2=_0x4d29db['Callbacks']('once\x20memory'),_0x3b689f=_0x5d22c9['statusCode']||{

},_0x19fe23={

},_0x16f057={

},_0x86f67b='canceled',_0x2d7c6a={
'readyState':0x0,'getResponseHeader':function(_0x4c276d){
var _0x158e50;
if(_0x362d43){
if(!_0x56751d){
for(_0x56751d={

};
_0x158e50=_0x4e1cb7['exec'](_0x2f7ace);
)_0x56751d[_0x158e50[0x1]['toLowerCase']()]=_0x158e50[0x2];

}_0x158e50=_0x56751d[_0x4c276d['toLowerCase']()];

}return null==_0x158e50?null:_0x158e50;

},'getAllResponseHeaders':function(){
return _0x362d43?_0x2f7ace:null;

},'setRequestHeader':function(_0x48b474,_0x97eb12){
return null==_0x362d43&&(_0x48b474=_0x16f057[_0x48b474['toLowerCase']()]=_0x16f057[_0x48b474['toLowerCase']()]||_0x48b474,_0x19fe23[_0x48b474]=_0x97eb12),this;

},'overrideMimeType':function(_0x71bfc5){
return null==_0x362d43&&(_0x5d22c9['mimeType']=_0x71bfc5),this;

},'statusCode':function(_0xf6ccb){
var _0x2075f6;
if(_0xf6ccb){
if(_0x362d43)_0x2d7c6a['always'](_0xf6ccb[_0x2d7c6a['status']]);
else{
for(_0x2075f6 in _0xf6ccb)_0x3b689f[_0x2075f6]=[_0x3b689f[_0x2075f6],_0xf6ccb[_0x2075f6]];

}
}return this;

},'abort':function(_0x5828cf){
return _0x5828cf=_0x5828cf||_0x86f67b,(_0x26687a&&_0x26687a['abort'](_0x5828cf),_0x3fc0b8(0x0,_0x5828cf),this);

}
};
if(_0xbc289['promise'](_0x2d7c6a),_0x5d22c9['url']=((_0x158699||_0x5d22c9['url']||_0x3248ab['href'])+'')['replace'](_0x32d527,_0x3248ab['protocol']+'//'),_0x5d22c9['type']=_0x419b74['method']||_0x419b74['type']||_0x5d22c9['method']||_0x5d22c9['type'],_0x5d22c9['dataTypes']=(_0x5d22c9['dataType']||'*')['toLowerCase']()['match'](_0x383cac)||[''],null==_0x5d22c9['crossDomain']){
_0x4144f8=_0x49a4c9['createElement']('a');
try{
_0x4144f8['href']=_0x5d22c9['url'],_0x4144f8['href']=_0x4144f8['href'],_0x5d22c9['crossDomain']=_0x4a534d['protocol']+'//'+_0x4a534d['host']!=_0x4144f8['protocol']+'//'+_0x4144f8['host'];

}catch(_0x10a7c5){
_0x5d22c9['crossDomain']=!0x0;

}
}if(_0x5d22c9['data']&&_0x5d22c9['processData']&&'string'!=typeof _0x5d22c9['data']&&(_0x5d22c9['data']=_0x4d29db['param'](_0x5d22c9['data'],_0x5d22c9['traditional'])),_0x5d1409(_0x39f0ec,_0x5d22c9,_0x419b74,_0x2d7c6a),_0x362d43)return _0x2d7c6a;
(_0x300d06=_0x4d29db['event']&&_0x5d22c9['global'])&&0x0===_0x4d29db['active']++&&_0x4d29db['event']['trigger']('ajaxStart'),_0x5d22c9['type']=_0x5d22c9['type']['toUpperCase'](),_0x5d22c9['hasContent']=!_0x5b37a4['test'](_0x5d22c9['type']),_0x5ad99c=_0x5d22c9['url']['replace'](_0x26fc79,''),_0x5d22c9['hasContent']?_0x5d22c9['data']&&_0x5d22c9['processData']&&0x0===(_0x5d22c9['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x5d22c9['data']=_0x5d22c9['data']['replace'](_0x59b396,'+')):(_0xa026ae=_0x5d22c9['url']['slice'](_0x5ad99c['length']),_0x5d22c9['data']&&(_0x5ad99c+=(_0x3f3138['test'](_0x5ad99c)?'&':'?')+_0x5d22c9['data'],delete _0x5d22c9['data']),!0x1===_0x5d22c9['cache']&&(_0x5ad99c=_0x5ad99c['replace'](_0x15cab7,'$1'),_0xa026ae=(_0x3f3138['test'](_0x5ad99c)?'&':'?')+'_='+_0x211094++ +_0xa026ae),_0x5d22c9['url']=_0x5ad99c+_0xa026ae),_0x5d22c9['ifModified']&&(_0x4d29db['lastModified'][_0x5ad99c]&&_0x2d7c6a['setRequestHeader']('If-Modified-Since',_0x4d29db['lastModified'][_0x5ad99c]),_0x4d29db['etag'][_0x5ad99c]&&_0x2d7c6a['setRequestHeader']('If-None-Match',_0x4d29db['etag'][_0x5ad99c])),(_0x5d22c9['data']&&_0x5d22c9['hasContent']&&!0x1!==_0x5d22c9['contentType']||_0x419b74['contentType'])&&_0x2d7c6a['setRequestHeader']('Content-Type',_0x5d22c9['contentType']),_0x2d7c6a['setRequestHeader']('Accept',_0x5d22c9['dataTypes'][0x0]&&_0x5d22c9['accepts'][_0x5d22c9['dataTypes'][0x0]]?_0x5d22c9['accepts'][_0x5d22c9['dataTypes'][0x0]]+('*'!==_0x5d22c9['dataTypes'][0x0]?',\x20'+_0x332aea+';
\x20q=0.01':''):_0x5d22c9['accepts']['*']);
for(_0x1190fb in _0x5d22c9['headers'])_0x2d7c6a['setRequestHeader'](_0x1190fb,_0x5d22c9['headers'][_0x1190fb]);
if(_0x5d22c9['beforeSend']&&(!0x1===_0x5d22c9['beforeSend']['call'](_0x4b9dcc,_0x2d7c6a,_0x5d22c9)||_0x362d43))return _0x2d7c6a['abort']();
if(_0x86f67b='abort',_0x2ff6d2['add'](_0x5d22c9['complete']),_0x2d7c6a['done'](_0x5d22c9['success']),_0x2d7c6a['fail'](_0x5d22c9['error']),_0x26687a=_0x5d1409(_0x1a1367,_0x5d22c9,_0x419b74,_0x2d7c6a)){
if(_0x2d7c6a['readyState']=0x1,_0x300d06&&_0x3c24de['trigger']('ajaxSend',[_0x2d7c6a,_0x5d22c9]),_0x362d43)return _0x2d7c6a;
_0x5d22c9['async']&&0x0<_0x5d22c9['timeout']&&(_0x32ce9f=_0x3a88ac['setTimeout'](function(){
_0x2d7c6a['abort']('timeout');

},_0x5d22c9['timeout']));
try{
_0x362d43=!0x1,_0x26687a['send'](_0x19fe23,_0x3fc0b8);

}catch(_0x2fa513){
if(_0x362d43)throw _0x2fa513;
_0x3fc0b8(-0x1,_0x2fa513);

}
}else _0x3fc0b8(-0x1,'No\x20Transport');
return _0x2d7c6a;

},'getJSON':function(_0x7dbf3,_0x4edd81,_0x2dd495){
return _0x4d29db['get'](_0x7dbf3,_0x4edd81,_0x2dd495,'json');

},'getScript':function(_0x46745e,_0x11b802){
return _0x4d29db['get'](_0x46745e,void 0x0,_0x11b802,'script');

}
}),_0x4d29db['each'](['get','post'],function(_0x228381,_0x32ef1e){
_0x4d29db[_0x32ef1e]=function(_0x32116b,_0x29b562,_0x35e124,_0x47dd55){
return _0x4d29db['isFunction'](_0x29b562)&&(_0x47dd55=_0x47dd55||_0x35e124,_0x35e124=_0x29b562,_0x29b562=void 0x0),_0x4d29db['ajax'](_0x4d29db['extend']({
'url':_0x32116b,'type':_0x32ef1e,'dataType':_0x47dd55,'data':_0x29b562,'success':_0x35e124
},_0x4d29db['isPlainObject'](_0x32116b)&&_0x32116b));

};

}),_0x4d29db['_evalUrl']=function(_0x4d1fd0){
return _0x4d29db['ajax']({
'url':_0x4d1fd0,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x4d29db['fn']['extend']({
'wrapAll':function(_0x8732a2){
var _0x1bc280;
return this[0x0]&&(_0x4d29db['isFunction'](_0x8732a2)&&(_0x8732a2=_0x8732a2['call'](this[0x0])),_0x1bc280=_0x4d29db(_0x8732a2,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x1bc280['insertBefore'](this[0x0]),_0x1bc280['map'](function(){
for(var _0x2b4233=this;
_0x2b4233['firstElementChild'];
)_0x2b4233=_0x2b4233['firstElementChild'];
return _0x2b4233;

})['append'](this)),this;

},'wrapInner':function(_0x32c5c8){
return _0x4d29db['isFunction'](_0x32c5c8)?this['each'](function(_0x4e5ee6){
_0x4d29db(this)['wrapInner'](_0x32c5c8['call'](this,_0x4e5ee6));

}):this['each'](function(){
var _0x43373b=_0x4d29db(this),_0x11ace8=_0x43373b['contents']();
_0x11ace8['length']?_0x11ace8['wrapAll'](_0x32c5c8):_0x43373b['append'](_0x32c5c8);

});

},'wrap':function(_0x88fa2a){
var _0x4e3ad6=_0x4d29db['isFunction'](_0x88fa2a);
return this['each'](function(_0x4f906a){
_0x4d29db(this)['wrapAll'](_0x4e3ad6?_0x88fa2a['call'](this,_0x4f906a):_0x88fa2a);

});

},'unwrap':function(_0x2d887d){
return this['parent'](_0x2d887d)['not']('body')['each'](function(){
_0x4d29db(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x4d29db['expr']['pseudos']['hidden']=function(_0x2c832f){
return!_0x4d29db['expr']['pseudos']['visible'](_0x2c832f);

},_0x4d29db['expr']['pseudos']['visible']=function(_0x11a0e2){
return!(!_0x11a0e2['offsetWidth']&&!_0x11a0e2['offsetHeight']&&!_0x11a0e2['getClientRects']()['length']);

},_0x4d29db['ajaxSettings']['xhr']=function(){
try{
return new _0x3a88ac['XMLHttpRequest']();

}catch(_0x264d61){

}
};
var _0xcf284b={
'0':0xc8,0x4c7:0xcc
},_0x382128=_0x4d29db['ajaxSettings']['xhr']();
_0x568b83['cors']=!!_0x382128&&'withCredentials'in _0x382128,_0x568b83['ajax']=_0x382128=!!_0x382128,_0x4d29db['ajaxTransport'](function(_0x1fd208){
var _0x561ef8,_0x1ab96f;
if(_0x568b83['cors']||_0x382128&&!_0x1fd208['crossDomain'])return{
'send':function(_0x26a536,_0x3b8a65){
var _0x5321c4,_0x2212e5=_0x1fd208['xhr']();
if(_0x2212e5['open'](_0x1fd208['type'],_0x1fd208['url'],_0x1fd208['async'],_0x1fd208['username'],_0x1fd208['password']),_0x1fd208['xhrFields']){
for(_0x5321c4 in _0x1fd208['xhrFields'])_0x2212e5[_0x5321c4]=_0x1fd208['xhrFields'][_0x5321c4];

}_0x1fd208['mimeType']&&_0x2212e5['overrideMimeType']&&_0x2212e5['overrideMimeType'](_0x1fd208['mimeType']),_0x1fd208['crossDomain']||_0x26a536['X-Requested-With']||(_0x26a536['X-Requested-With']='XMLHttpRequest');
for(_0x5321c4 in _0x26a536)_0x2212e5['setRequestHeader'](_0x5321c4,_0x26a536[_0x5321c4]);
_0x561ef8=function(_0x22d789){
return function(){
_0x561ef8&&(_0x561ef8=_0x1ab96f=_0x2212e5['onload']=_0x2212e5['onerror']=_0x2212e5['onabort']=_0x2212e5['onreadystatechange']=null,'abort'===_0x22d789?_0x2212e5['abort']():'error'===_0x22d789?'number'!=typeof _0x2212e5['status']?_0x3b8a65(0x0,'error'):_0x3b8a65(_0x2212e5['status'],_0x2212e5['statusText']):_0x3b8a65(_0xcf284b[_0x2212e5['status']]||_0x2212e5['status'],_0x2212e5['statusText'],'text'!==(_0x2212e5['responseType']||'text')||'string'!=typeof _0x2212e5['responseText']?{
'binary':_0x2212e5['response']
}:{
'text':_0x2212e5['responseText']
},_0x2212e5['getAllResponseHeaders']()));

};

},_0x2212e5['onload']=_0x561ef8(),_0x1ab96f=_0x2212e5['onerror']=_0x561ef8('error'),void 0x0!==_0x2212e5['onabort']?_0x2212e5['onabort']=_0x1ab96f:_0x2212e5['onreadystatechange']=function(){
0x4===_0x2212e5['readyState']&&_0x3a88ac['setTimeout'](function(){
_0x561ef8&&_0x1ab96f();

});

},_0x561ef8=_0x561ef8('abort');
try{
_0x2212e5['send'](_0x1fd208['hasContent']&&_0x1fd208['data']||null);

}catch(_0x5e09d2){
if(_0x561ef8)throw _0x5e09d2;

}
},'abort':function(){
_0x561ef8&&_0x561ef8();

}
};

}),_0x4d29db['ajaxPrefilter'](function(_0xc0ce5){
_0xc0ce5['crossDomain']&&(_0xc0ce5['contents']['script']=!0x1);

}),_0x4d29db['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x1ce0a0){
return _0x4d29db['globalEval'](_0x1ce0a0),_0x1ce0a0;

}
}
}),_0x4d29db['ajaxPrefilter']('script',function(_0x4be13b){
void 0x0===_0x4be13b['cache']&&(_0x4be13b['cache']=!0x1),_0x4be13b['crossDomain']&&(_0x4be13b['type']='GET');

}),_0x4d29db['ajaxTransport']('script',function(_0x485578){
if(_0x485578['crossDomain']){
var _0x15da32,_0x3a334f;
return{
'send':function(_0x1e781d,_0x12baa2){
_0x15da32=_0x4d29db('<script>')['prop']({
'charset':_0x485578['scriptCharset'],'src':_0x485578['url']
})['on']('load\x20error',_0x3a334f=function(_0x473e62){
_0x15da32['remove'](),_0x3a334f=null,_0x473e62&&_0x12baa2('error'===_0x473e62['type']?0x194:0xc8,_0x473e62['type']);

}),_0x49a4c9['head']['appendChild'](_0x15da32[0x0]);

},'abort':function(){
_0x3a334f&&_0x3a334f();

}
};

}
});
var _0x30e9af=[],_0xd9dbed=/(=)\?(?=&|$)|\?\?/;
_0x4d29db['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x3e5930=_0x30e9af['pop']()||_0x4d29db['expando']+'_'+_0x211094++;
return this[_0x3e5930]=!0x0,_0x3e5930;

}
}),_0x4d29db['ajaxPrefilter']('json\x20jsonp',function(_0xd769e1,_0x1ba595,_0x310464){
var _0x189a40,_0x14a058,_0x231615,_0x5855bb=!0x1!==_0xd769e1['jsonp']&&(_0xd9dbed['test'](_0xd769e1['url'])?'url':'string'==typeof _0xd769e1['data']&&0x0===(_0xd769e1['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0xd9dbed['test'](_0xd769e1['data'])&&'data');
if(_0x5855bb||'jsonp'===_0xd769e1['dataTypes'][0x0])return _0x189a40=_0xd769e1['jsonpCallback']=_0x4d29db['isFunction'](_0xd769e1['jsonpCallback'])?_0xd769e1['jsonpCallback']():_0xd769e1['jsonpCallback'],_0x5855bb?_0xd769e1[_0x5855bb]=_0xd769e1[_0x5855bb]['replace'](_0xd9dbed,'$1'+_0x189a40):!0x1!==_0xd769e1['jsonp']&&(_0xd769e1['url']+=(_0x3f3138['test'](_0xd769e1['url'])?'&':'?')+_0xd769e1['jsonp']+'='+_0x189a40),_0xd769e1['converters']['script\x20json']=function(){
return _0x231615||_0x4d29db['error'](_0x189a40+'\x20was\x20not\x20called'),_0x231615[0x0];

},_0xd769e1['dataTypes'][0x0]='json',_0x14a058=_0x3a88ac[_0x189a40],_0x3a88ac[_0x189a40]=function(){
_0x231615=arguments;

},_0x310464['always'](function(){
void 0x0===_0x14a058?_0x4d29db(_0x3a88ac)['removeProp'](_0x189a40):_0x3a88ac[_0x189a40]=_0x14a058,_0xd769e1[_0x189a40]&&(_0xd769e1['jsonpCallback']=_0x1ba595['jsonpCallback'],_0x30e9af['push'](_0x189a40)),_0x231615&&_0x4d29db['isFunction'](_0x14a058)&&_0x14a058(_0x231615[0x0]),_0x231615=_0x14a058=void 0x0;

}),'script';

});
var _0x3b0f63=_0x568b83,_0x57ed19,_0x500156=_0x49a4c9['implementation']['createHTMLDocument']('')['body'];
_0x57ed19=(_0x500156['innerHTML']='<form></form><form></form>',0x2===_0x500156['childNodes']['length']),_0x3b0f63['createHTMLDocument']=_0x57ed19,_0x4d29db['parseHTML']=function(_0x5b7ff4,_0x445b8e,_0x3af499){
if('string'!=typeof _0x5b7ff4)return[];
'boolean'==typeof _0x445b8e&&(_0x3af499=_0x445b8e,_0x445b8e=!0x1);
var _0x2cccf1,_0x570e14,_0x5ddc1c;
return _0x445b8e||(_0x568b83['createHTMLDocument']?(_0x445b8e=_0x49a4c9['implementation']['createHTMLDocument'](''),_0x2cccf1=_0x445b8e['createElement']('base'),_0x2cccf1['href']=_0x49a4c9['location']['href'],_0x445b8e['head']['appendChild'](_0x2cccf1)):_0x445b8e=_0x49a4c9),_0x570e14=_0x848a89['exec'](_0x5b7ff4),_0x5ddc1c=!_0x3af499&&[],_0x570e14?[_0x445b8e['createElement'](_0x570e14[0x1])]:(_0x570e14=_0x93c2d9([_0x5b7ff4],_0x445b8e,_0x5ddc1c),_0x5ddc1c&&_0x5ddc1c['length']&&_0x4d29db(_0x5ddc1c)['remove'](),_0x4d29db['merge']([],_0x570e14['childNodes']));

},_0x4d29db['fn']['load']=function(_0x205b62,_0x78f5ea,_0x5b3545){
var _0x4e69c5,_0xe28d22,_0x3875fc,_0x33edfa=this,_0x328a8b=_0x205b62['indexOf']('\x20');
return-0x1<_0x328a8b&&(_0x4e69c5=_0x2ebf7f(_0x205b62['slice'](_0x328a8b)),_0x205b62=_0x205b62['slice'](0x0,_0x328a8b)),_0x4d29db['isFunction'](_0x78f5ea)?(_0x5b3545=_0x78f5ea,_0x78f5ea=void 0x0):_0x78f5ea&&'object'==typeof _0x78f5ea&&(_0xe28d22='POST'),0x0<_0x33edfa['length']&&_0x4d29db['ajax']({
'url':_0x205b62,'type':_0xe28d22||'GET','dataType':'html','data':_0x78f5ea
})['done'](function(_0x3b5e96){
_0x3875fc=arguments,_0x33edfa['html'](_0x4e69c5?_0x4d29db('<div>')['append'](_0x4d29db['parseHTML'](_0x3b5e96))['find'](_0x4e69c5):_0x3b5e96);

})['always'](_0x5b3545&&function(_0x766ef4,_0x3e1c58){
_0x33edfa['each'](function(){
_0x5b3545['apply'](this,_0x3875fc||[_0x766ef4['responseText'],_0x3e1c58,_0x766ef4]);

});

}),this;

},_0x4d29db['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x5748f6,_0x3d6407){
_0x4d29db['fn'][_0x3d6407]=function(_0x343530){
return this['on'](_0x3d6407,_0x343530);

};

}),_0x4d29db['expr']['pseudos']['animated']=function(_0x19d851){
return _0x4d29db['grep'](_0x4d29db['timers'],function(_0x5c073d){
return _0x19d851===_0x5c073d['elem'];

})['length'];

},_0x4d29db['offset']={
'setOffset':function(_0x2c56df,_0x33ea0e,_0x377395){
var _0x187a4e,_0x441769,_0x40f9dc,_0x49e95c,_0x28be70,_0x41c0a7,_0x2c0806=_0x4d29db['css'](_0x2c56df,'position'),_0x1538d3=_0x4d29db(_0x2c56df),_0xa76090={

};
'static'===_0x2c0806&&(_0x2c56df['style']['position']='relative'),_0x28be70=_0x1538d3['offset'](),_0x40f9dc=_0x4d29db['css'](_0x2c56df,'top'),_0x41c0a7=_0x4d29db['css'](_0x2c56df,'left'),('absolute'===_0x2c0806||'fixed'===_0x2c0806)&&-0x1<(_0x40f9dc+_0x41c0a7)['indexOf']('auto')?(_0x187a4e=_0x1538d3['position'](),_0x49e95c=_0x187a4e['top'],_0x441769=_0x187a4e['left']):(_0x49e95c=parseFloat(_0x40f9dc)||0x0,_0x441769=parseFloat(_0x41c0a7)||0x0),_0x4d29db['isFunction'](_0x33ea0e)&&(_0x33ea0e=_0x33ea0e['call'](_0x2c56df,_0x377395,_0x4d29db['extend']({

},_0x28be70))),null!=_0x33ea0e['top']&&(_0xa76090['top']=_0x33ea0e['top']-_0x28be70['top']+_0x49e95c),null!=_0x33ea0e['left']&&(_0xa76090['left']=_0x33ea0e['left']-_0x28be70['left']+_0x441769),'using'in _0x33ea0e?_0x33ea0e['using']['call'](_0x2c56df,_0xa76090):_0x1538d3['css'](_0xa76090);

}
},_0x4d29db['fn']['extend']({
'offset':function(_0x58d2e8){
if(arguments['length'])return void 0x0===_0x58d2e8?this:this['each'](function(_0x569338){
_0x4d29db['offset']['setOffset'](this,_0x58d2e8,_0x569338);

});
var _0x2827e4,_0x3dd2a6,_0x545a6d,_0x289327,_0x566094=this[0x0];
if(_0x566094)return _0x566094['getClientRects']()['length']?(_0x545a6d=_0x566094['getBoundingClientRect'](),_0x2827e4=_0x566094['ownerDocument'],_0x3dd2a6=_0x2827e4['documentElement'],_0x289327=_0x2827e4['defaultView'],{
'top':_0x545a6d['top']+_0x289327['pageYOffset']-_0x3dd2a6['clientTop'],'left':_0x545a6d['left']+_0x289327['pageXOffset']-_0x3dd2a6['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x20a4d5,_0x512677,_0x44fcde=this[0x0],_0x270da4={
'top':0x0,'left':0x0
};
return'fixed'===_0x4d29db['css'](_0x44fcde,'position')?_0x512677=_0x44fcde['getBoundingClientRect']():(_0x20a4d5=this['offsetParent'](),_0x512677=this['offset'](),_0x140c6a(_0x20a4d5[0x0],'html')||(_0x270da4=_0x20a4d5['offset']()),_0x270da4={
'top':_0x270da4['top']+_0x4d29db['css'](_0x20a4d5[0x0],'borderTopWidth',!0x0),'left':_0x270da4['left']+_0x4d29db['css'](_0x20a4d5[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x512677['top']-_0x270da4['top']-_0x4d29db['css'](_0x44fcde,'marginTop',!0x0),'left':_0x512677['left']-_0x270da4['left']-_0x4d29db['css'](_0x44fcde,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x18a5c3=this['offsetParent'];
_0x18a5c3&&'static'===_0x4d29db['css'](_0x18a5c3,'position');
)_0x18a5c3=_0x18a5c3['offsetParent'];
return _0x18a5c3||_0x2da7c2;

});

}
}),_0x4d29db['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x5bc517,_0x154dc6){
var _0x4485f2='pageYOffset'===_0x154dc6;
_0x4d29db['fn'][_0x5bc517]=function(_0x5cc7ab){
return _0x5bdc19(this,function(_0x39a14c,_0x4cc42f,_0xf2aa74){
var _0x39c4b6;
return _0x4d29db['isWindow'](_0x39a14c)?_0x39c4b6=_0x39a14c:0x9===_0x39a14c['nodeType']&&(_0x39c4b6=_0x39a14c['defaultView']),void 0x0===_0xf2aa74?_0x39c4b6?_0x39c4b6[_0x154dc6]:_0x39a14c[_0x4cc42f]:void(_0x39c4b6?_0x39c4b6['scrollTo'](_0x4485f2?_0x39c4b6['pageXOffset']:_0xf2aa74,_0x4485f2?_0xf2aa74:_0x39c4b6['pageYOffset']):_0x39a14c[_0x4cc42f]=_0xf2aa74);

},_0x5bc517,_0x5cc7ab,arguments['length']);

};

}),_0x4d29db['each'](['top','left'],function(_0x3a0c29,_0x4ee133){
_0x4d29db['cssHooks'][_0x4ee133]=_0x6db2d0(_0x568b83['pixelPosition'],function(_0x507bba,_0x2cb30b){
if(_0x2cb30b)return _0x2cb30b=_0x4e3897(_0x507bba,_0x4ee133),_0x250970['test'](_0x2cb30b)?_0x4d29db(_0x507bba)['position']()[_0x4ee133]+'px':_0x2cb30b;

});

}),_0x4d29db['each']({
'Height':'height','Width':'width'
},function(_0x5ebb8a,_0xb2524){
_0x4d29db['each']({
'padding':'inner'+_0x5ebb8a,'content':_0xb2524,'':'outer'+_0x5ebb8a
},function(_0x5db58f,_0x18cf70){
_0x4d29db['fn'][_0x18cf70]=function(_0x3b15ae,_0x41af05){
var _0xba560b=arguments['length']&&(_0x5db58f||'boolean'!=typeof _0x3b15ae),_0x4e42e2=_0x5db58f||(!0x0===_0x3b15ae||!0x0===_0x41af05?'margin':'border');
return _0x5bdc19(this,function(_0x54cdf2,_0x44f211,_0x1e0e96){
var _0x1b6213;
return _0x4d29db['isWindow'](_0x54cdf2)?0x0===_0x18cf70['indexOf']('outer')?_0x54cdf2['inner'+_0x5ebb8a]:_0x54cdf2['document']['documentElement']['client'+_0x5ebb8a]:0x9===_0x54cdf2['nodeType']?(_0x1b6213=_0x54cdf2['documentElement'],Math['max'](_0x54cdf2['body']['scroll'+_0x5ebb8a],_0x1b6213['scroll'+_0x5ebb8a],_0x54cdf2['body']['offset'+_0x5ebb8a],_0x1b6213['offset'+_0x5ebb8a],_0x1b6213['client'+_0x5ebb8a])):void 0x0===_0x1e0e96?_0x4d29db['css'](_0x54cdf2,_0x44f211,_0x4e42e2):_0x4d29db['style'](_0x54cdf2,_0x44f211,_0x1e0e96,_0x4e42e2);

},_0xb2524,_0xba560b?_0x3b15ae:void 0x0,_0xba560b);

};

});

}),_0x4d29db['fn']['extend']({
'bind':function(_0x29d73f,_0x94183f,_0x56ed25){
return this['on'](_0x29d73f,null,_0x94183f,_0x56ed25);

},'unbind':function(_0x533962,_0x4474d7){
return this['off'](_0x533962,null,_0x4474d7);

},'delegate':function(_0xcc2fc8,_0x11c8c8,_0x34b73b,_0x7ff52f){
return this['on'](_0x11c8c8,_0xcc2fc8,_0x34b73b,_0x7ff52f);

},'undelegate':function(_0x10d75e,_0x313640,_0x5069d5){
return 0x1===arguments['length']?this['off'](_0x10d75e,'**'):this['off'](_0x313640,_0x10d75e||'**',_0x5069d5);

}
}),_0x4d29db['holdReady']=function(_0x4f8180){
_0x4f8180?_0x4d29db['readyWait']++:_0x4d29db['ready'](!0x0);

},_0x4d29db['isArray']=Array['isArray'],_0x4d29db['parseJSON']=JSON['parse'],_0x4d29db['nodeName']=_0x140c6a,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x4d29db;

});
var _0x127b73=_0x3a88ac['jQuery'],_0x2dadef=_0x3a88ac['$'];
return _0x4d29db['noConflict']=function(_0xfa1eb7){
return _0x3a88ac['$']===_0x4d29db&&(_0x3a88ac['$']=_0x2dadef),_0xfa1eb7&&_0x3a88ac['jQuery']===_0x4d29db&&(_0x3a88ac['jQuery']=_0x127b73),_0x4d29db;

},_0x3416e7||(_0x3a88ac['jQuery']=_0x3a88ac['$']=_0x4d29db),_0x4d29db;

});
function getInternetExplorerVersion(){
var _0x2ca429=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x2ca429=parseFloat(RegExp['$1'])),_0x2ca429;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x4cacdb){
for(var _0x25601f=window['location']['search']['substring'](0x1)['split']('&'),_0x270bee=0x0;
_0x270bee<_0x25601f['length'];
_0x270bee++){
var _0x354ebf=_0x25601f[_0x270bee]['split']('=');
if(decodeURIComponent(_0x354ebf[0x0])==_0x4cacdb)return decodeURIComponent(_0x354ebf[0x1]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x3670e1,_0x5785ed){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x5785ed||null,this['settings']={

};
for(var _0x22dbf7 in this['defaults'])this['settings'][_0x22dbf7]=this['defaults'][_0x22dbf7];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x3670e1)){
for(var _0x42f5bf in _0x3670e1)this['settings'][_0x42f5bf]=_0x3670e1[_0x42f5bf];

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
var _0x24058f=this,_0x1af86a=this['settings'],_0x259bc4={

},_0x2b8040;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x259bc4=jukebox['Manager']['features']);
if(!0x0===_0x259bc4['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x1a9730=function(_0x3171fb){
_0x24058f['__addToManager'](_0x3171fb);

};
this['context']['addEventListener']('canplaythrough',_0x1a9730,!0x0),window['setTimeout'](function(){
_0x24058f['context']['removeEventListener']('canplaythrough',_0x1a9730,!0x0),_0x1a9730('timeout');

},_0x1af86a['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x2b8040 in this['HTML5API'])this[_0x2b8040]=this['HTML5API'][_0x2b8040];
0x1<_0x259bc4['channels']?!0x0===_0x1af86a['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x1af86a['spritemap'][_0x1af86a['autoplay']]&&this['play'](_0x1af86a['autoplay']):0x1===_0x259bc4['channels']&&void 0x0!==_0x1af86a['spritemap'][_0x1af86a['autoplay']]&&(this['backgroundMusic']=_0x1af86a['spritemap'][_0x1af86a['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x1af86a['autoplay'])),0x1==_0x259bc4['channels']&&!0x0!==_0x1af86a['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x24058f['isPlaying']&&(_0x24058f['pause'](),_0x24058f['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x24058f['__wasAutoPaused']&&(_0x24058f['resume'](),delete _0x24058f['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x259bc4['flashaudio']){
for(_0x2b8040 in this['FLASHAPI'])this[_0x2b8040]=this['FLASHAPI'][_0x2b8040];
_0x259bc4=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x1af86a['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x259bc4),!0x0===_0x1af86a['autoplay']?this['play'](0x0):_0x1af86a['spritemap'][_0x1af86a['autoplay']]&&this['play'](_0x1af86a['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x222ced){
var _0xf7ae0c,_0x2d866c=this['settings']['flashMediaElement'],_0x519dda,_0x49b2e3={
'flashvars':_0x222ced['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0xf7ae0c=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0xf7ae0c);
var _0x50dcd6=document['createElement']('object');
_0x50dcd6['id']='jukebox-flashstream-'+this['id'],_0x50dcd6['setAttribute']('type','application/x-shockwave-flash'),_0x50dcd6['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x50dcd6['setAttribute']('width','0'),_0x50dcd6['setAttribute']('height','0'),_0x49b2e3['movie']=_0x2d866c+'?x='+(Date['now']?Date['now']():+new Date()),_0x49b2e3['flashvars']=_0x222ced['join']('&amp;
');
for(_0x519dda in _0x49b2e3)_0x222ced=document['createElement']('param'),_0x222ced['setAttribute']('name',_0x519dda),_0x222ced['setAttribute']('value',_0x49b2e3[_0x519dda]),_0x50dcd6['appendChild'](_0x222ced);
_0xf7ae0c['outerHTML']=_0x50dcd6['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0xf7ae0c=document['createElement']('embed'),_0xf7ae0c['id']='jukebox-flashstream-'+this['id'],_0xf7ae0c['setAttribute']('type','application/x-shockwave-flash'),_0xf7ae0c['setAttribute']('width','100'),_0xf7ae0c['setAttribute']('height','100'),_0x49b2e3['play']=!0x1,_0x49b2e3['loop']=!0x1,_0x49b2e3['src']=_0x2d866c+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x519dda in _0x49b2e3)_0xf7ae0c['setAttribute'](_0x519dda,_0x49b2e3[_0x519dda]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0xf7ae0c),this['context']=_0xf7ae0c;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x3130b9=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x3130b9,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x3130b9-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x139ad4,_0x667f84){
if(null!==this['isPlaying']&&!0x0!==_0x667f84)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x139ad4,this['id']);
else{
var _0x2479f9=this['settings']['spritemap'],_0x335edb;
if(void 0x0!==_0x2479f9[_0x139ad4])_0x335edb=_0x2479f9[_0x139ad4]['start'];
else{
if('number'===typeof _0x139ad4){
_0x335edb=_0x139ad4;
for(var _0x40f3a8 in _0x2479f9)if(_0x335edb>=_0x2479f9[_0x40f3a8]['start']&&_0x335edb<=_0x2479f9[_0x40f3a8]['end']){
_0x139ad4=_0x40f3a8;
break;

}
}
}void 0x0!==_0x335edb&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x2479f9[_0x139ad4])&&(this['isPlaying']=this['settings']['spritemap'][_0x139ad4],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x335edb));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x65b83c){
_0x65b83c='number'===typeof _0x65b83c?_0x65b83c:this['__lastPosition'];
if(null!==_0x65b83c)return this['play'](_0x65b83c),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x4e5b41){
return this['context']['volume']=_0x4e5b41,0.0001>Math['abs'](this['context']['volume']-_0x4e5b41)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x9cad5c){
try{
return this['context']['currentTime']=_0x9cad5c,!0x0;

}catch(_0x3161c5){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x4b2064){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x4b2064),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x2a9a78){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x2a9a78):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x4becf3){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x27789a in this['defaults'])this['settings'][_0x27789a]=this['defaults'][_0x27789a];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x4becf3)){
for(var _0x529026 in _0x4becf3)this['settings'][_0x529026]=_0x4becf3[_0x529026];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x3b6918=window['Audio']&&new Audio();
if(_0x3b6918&&_0x3b6918['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x236fe9=[{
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
}],_0x4a36fc,_0x550ba2,_0x3a81ac=0x0,_0x4903bf=_0x236fe9['length'];
_0x3a81ac<_0x4903bf;
_0x3a81ac++)if(_0x550ba2=_0x236fe9[_0x3a81ac]['e'],_0x236fe9[_0x3a81ac]['m']['length']&&'object'===typeof _0x236fe9[_0x3a81ac]['m']){
for(var _0x3abacb=0x0,_0x44a87b=_0x236fe9[_0x3a81ac]['m']['length'];
_0x3abacb<_0x44a87b;
_0x3abacb++)if(_0x4a36fc=_0x236fe9[_0x3a81ac]['m'][_0x3abacb],''!==_0x3b6918['canPlayType'](_0x4a36fc)){
this['codecs'][_0x550ba2]=_0x4a36fc;
break;

}else this['codecs'][_0x550ba2]||(this['codecs'][_0x550ba2]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x3b6918['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x3b6918['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x400db0){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x5ca934){
return this['__players']&&void 0x0!==this['__players'][_0x5ca934]?this['__players'][_0x5ca934]:null;

},'__getClone':function(_0x14b7a3,_0x17d63f){
for(var _0x23aff8 in this['__clones']){
var _0x3cd0e6=this['__clones'][_0x23aff8];
if(null===_0x3cd0e6['isPlaying']&&_0x3cd0e6['origin']===_0x14b7a3)return _0x3cd0e6;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x17d63f)){
_0x23aff8={

};
for(var _0x2c6c23 in _0x17d63f)_0x23aff8[_0x2c6c23]=_0x17d63f[_0x2c6c23];
return _0x23aff8['autoplay']=!0x1,_0x2c6c23=new jukebox['Player'](_0x23aff8,_0x14b7a3),_0x2c6c23['isClone']=!0x0,_0x2c6c23['wasReady']=!0x1,this['__clones'][_0x2c6c23['id']]=_0x2c6c23;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x4815b9=this['__queue'][0x0],_0x3178f9=this['__getPlayerById'](_0x4815b9['origin']);
if(null!==_0x3178f9){
var _0x20f5e1=this['__getClone'](_0x4815b9['origin'],_0x3178f9['settings']);
null!==_0x20f5e1&&(!0x0===this['features']['volume']&&(_0x3178f9=this['__players'][_0x4815b9['origin']])&&_0x20f5e1['setVolume'](_0x3178f9['getVolume']()),this['add'](_0x20f5e1),_0x20f5e1['play'](_0x4815b9['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x20f5e1 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x4815b9=this['__queue'][0x0],_0x3178f9=this['__getPlayerById'](_0x4815b9['origin']),null!==_0x3178f9&&_0x3178f9['play'](_0x4815b9['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x4815b9=this['__players'][_0x20f5e1],_0x3178f9=_0x4815b9['getCurrentTime']()||0x0,_0x4815b9['isPlaying']&&!0x1===_0x4815b9['wasReady']?_0x4815b9['wasReady']=_0x4815b9['setCurrentTime'](_0x4815b9['isPlaying']['start']):_0x4815b9['isPlaying']&&!0x0===_0x4815b9['wasReady']?_0x3178f9>_0x4815b9['isPlaying']['end']&&(!0x0===_0x4815b9['isPlaying']['loop']?_0x4815b9['play'](_0x4815b9['isPlaying']['start'],!0x0):_0x4815b9['stop']()):_0x4815b9['isClone']&&null===_0x4815b9['isPlaying']?this['remove'](_0x4815b9):void 0x0!==_0x4815b9['backgroundMusic']&&null===_0x4815b9['isPlaying']&&_0x3178f9>_0x4815b9['backgroundMusic']['end']&&_0x4815b9['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0xf9ed8f){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0xf9ed8f)&&(_0xf9ed8f=[_0xf9ed8f]);
for(var _0x3278be=0x0,_0x39e7eb=_0xf9ed8f['length'];
_0x3278be<_0x39e7eb;
_0x3278be++){
var _0x305dce=_0xf9ed8f[_0x3278be],_0x3cc54e=_0x305dce['match'](/\.([^\.]*)$/)[0x1];
if(_0x3cc54e&&this['codecs'][_0x3cc54e])return _0x305dce;

}return null;

},'add':function(_0x5549da){
return _0x5549da instanceof jukebox['Player']&&void 0x0===this['__players'][_0x5549da['id']]?(this['__playersLength']++,this['__players'][_0x5549da['id']]=_0x5549da,!0x0):!0x1;

},'remove':function(_0x24e8f2){
return _0x24e8f2 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x24e8f2['id']]?(this['__playersLength']--,delete this['__players'][_0x24e8f2['id']],!0x0):!0x1;

},'addToQueue':function(_0x20c040,_0x333628){
return('string'===typeof _0x20c040||'number'===typeof _0x20c040)&&void 0x0!==this['__players'][_0x333628]?(this['__queue']['push']({
'pointer':_0x20c040,'origin':_0x333628
}),!0x0):!0x1;

}
},(function(){
var _0x596bcc=(function(){
var _0x2dab80=!![];
return function(_0x314d06,_0x120812){
var _0x405f37=_0x2dab80?function(){
if(_0x120812){
var _0xfe4411=_0x120812['apply'](_0x314d06,arguments);
return _0x120812=null,_0xfe4411;

}
}:function(){

};
return _0x2dab80=![],_0x405f37;

};

}()),_0x270af3=_0x596bcc(this,function(){
var _0x2fb082=function(){
var _0x4c2e5b;
try{
_0x4c2e5b=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x146904){
_0x4c2e5b=window;

}return _0x4c2e5b;

},_0x48b223=_0x2fb082(),_0x14c393=_0x48b223['console']=_0x48b223['console']||{

},_0x1f6eba=['log','warn','info','error','exception','table','trace'];
for(var _0x417123=0x0;
_0x417123<_0x1f6eba['length'];
_0x417123++){
var _0x2f1b7b=_0x596bcc['constructor']['prototype']['bind'](_0x596bcc),_0x229e08=_0x1f6eba[_0x417123],_0x124ce4=_0x14c393[_0x229e08]||_0x2f1b7b;
_0x2f1b7b['__proto__']=_0x596bcc['bind'](_0x596bcc),_0x2f1b7b['toString']=_0x124ce4['toString']['bind'](_0x124ce4),_0x14c393[_0x229e08]=_0x2f1b7b;

}
});
_0x270af3();
var _0x1be177=function(){
this['init']();

};
_0x1be177['prototype']={
'init':function(){
var _0x1c3914=this||_0x2d2cc3;
return _0x1c3914['_counter']=0x3e8,_0x1c3914['_html5AudioPool']=[],_0x1c3914['html5PoolSize']=0xa,_0x1c3914['_codecs']={

},_0x1c3914['_howls']=[],_0x1c3914['_muted']=!0x1,_0x1c3914['_volume']=0x1,_0x1c3914['_canPlayEvent']='canplaythrough',_0x1c3914['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x1c3914['masterGain']=null,_0x1c3914['noAudio']=!0x1,_0x1c3914['usingWebAudio']=!0x0,_0x1c3914['autoSuspend']=!0x1,_0x1c3914['ctx']=null,_0x1c3914['autoUnlock']=!0x0,_0x1c3914['_setup'](),_0x1c3914;

},'volume':function(_0x1d1886){
var _0x4095f8=this||_0x2d2cc3;
_0x1d1886=parseFloat(_0x1d1886),_0x4095f8['ctx']||_0x16ebb6();
if('undefined'!==typeof _0x1d1886&&0x0<=_0x1d1886&&0x1>=_0x1d1886){
_0x4095f8['_volume']=_0x1d1886;
if(_0x4095f8['_muted'])return _0x4095f8;
_0x4095f8['usingWebAudio']&&_0x4095f8['masterGain']['gain']['setValueAtTime'](_0x1d1886,_0x2d2cc3['ctx']['currentTime']);
for(var _0x54724b=0x0;
_0x54724b<_0x4095f8['_howls']['length'];
_0x54724b++)if(!_0x4095f8['_howls'][_0x54724b]['_webAudio'])for(var _0xd08a46=_0x4095f8['_howls'][_0x54724b]['_getSoundIds'](),_0x4efa1c=0x0;
_0x4efa1c<_0xd08a46['length'];
_0x4efa1c++){
var _0x180cb1=_0x4095f8['_howls'][_0x54724b]['_soundById'](_0xd08a46[_0x4efa1c]);
_0x180cb1&&_0x180cb1['_node']&&(_0x180cb1['_node']['volume']=_0x180cb1['_volume']*_0x1d1886);

}return _0x4095f8;

}return _0x4095f8['_volume'];

},'mute':function(_0x466589){
var _0x5a220c=this||_0x2d2cc3;
_0x5a220c['ctx']||_0x16ebb6(),_0x5a220c['_muted']=_0x466589,_0x5a220c['usingWebAudio']&&_0x5a220c['masterGain']['gain']['setValueAtTime'](_0x466589?0x0:_0x5a220c['_volume'],_0x2d2cc3['ctx']['currentTime']);
for(var _0x3f94ab=0x0;
_0x3f94ab<_0x5a220c['_howls']['length'];
_0x3f94ab++)if(!_0x5a220c['_howls'][_0x3f94ab]['_webAudio'])for(var _0x5346cc=_0x5a220c['_howls'][_0x3f94ab]['_getSoundIds'](),_0x217cb0=0x0;
_0x217cb0<_0x5346cc['length'];
_0x217cb0++){
var _0x5be83e=_0x5a220c['_howls'][_0x3f94ab]['_soundById'](_0x5346cc[_0x217cb0]);
_0x5be83e&&_0x5be83e['_node']&&(_0x5be83e['_node']['muted']=_0x466589?!0x0:_0x5be83e['_muted']);

}return _0x5a220c;

},'stop':function(){
for(var _0x2e466e=this||_0x2d2cc3,_0xa860b3=0x0;
_0xa860b3<_0x2e466e['_howls']['length'];
_0xa860b3++)_0x2e466e['_howls'][_0xa860b3]['stop']();
return _0x2e466e;

},'unload':function(){
for(var _0x1d0462=this||_0x2d2cc3,_0x5abf7e=_0x1d0462['_howls']['length']-0x1;
0x0<=_0x5abf7e;
_0x5abf7e--)_0x1d0462['_howls'][_0x5abf7e]['unload']();
return _0x1d0462['usingWebAudio']&&_0x1d0462['ctx']&&'undefined'!==typeof _0x1d0462['ctx']['close']&&(_0x1d0462['ctx']['close'](),_0x1d0462['ctx']=null,_0x16ebb6()),_0x1d0462;

},'codecs':function(_0xa89827){
return(this||_0x2d2cc3)['_codecs'][_0xa89827['replace'](/^x-/,'')];

},'_setup':function(){
var _0x114969=this||_0x2d2cc3;
_0x114969['state']=_0x114969['ctx']?_0x114969['ctx']['state']||'suspended':'suspended',_0x114969['_autoSuspend']();
if(!_0x114969['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x10f424=new Audio();
'undefined'===typeof _0x10f424['oncanplaythrough']&&(_0x114969['_canPlayEvent']='canplay');

}catch(_0x1a5157){
_0x114969['noAudio']=!0x0;

}else _0x114969['noAudio']=!0x0;

}try{
_0x10f424=new Audio(),_0x10f424['muted']&&(_0x114969['noAudio']=!0x0);

}catch(_0x4f6f44){

}return _0x114969['noAudio']||_0x114969['_setupCodecs'](),_0x114969;

},'_setupCodecs':function(){
var _0x3344dc=this||_0x2d2cc3,_0x2a948e=null;
try{
_0x2a948e='undefined'!==typeof Audio?new Audio():null;

}catch(_0x56f26f){
return _0x3344dc;

}if(!_0x2a948e||'function'!==typeof _0x2a948e['canPlayType'])return _0x3344dc;
var _0xafcd66=_0x2a948e['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x416f8e=_0x3344dc['_navigator']&&_0x3344dc['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x416f8e=_0x416f8e&&0x21>parseInt(_0x416f8e[0x0]['split']('/')[0x1],0xa);
return _0x3344dc['_codecs']={
'mp3':!(_0x416f8e||!_0xafcd66&&!_0x2a948e['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0xafcd66,'opus':!!_0x2a948e['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x2a948e['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x2a948e['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x2a948e['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x2a948e['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x2a948e['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x2a948e['canPlayType']('audio/x-m4a;
')||_0x2a948e['canPlayType']('audio/m4a;
')||_0x2a948e['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x2a948e['canPlayType']('audio/x-m4b;
')||_0x2a948e['canPlayType']('audio/m4b;
')||_0x2a948e['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x2a948e['canPlayType']('audio/x-mp4;
')||_0x2a948e['canPlayType']('audio/mp4;
')||_0x2a948e['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x2a948e['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x2a948e['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x2a948e['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x2a948e['canPlayType']('audio/x-flac;
')||_0x2a948e['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x3344dc;

},'_unlockAudio':function(){
var _0x50d3af=this||_0x2d2cc3;
if(!_0x50d3af['_audioUnlocked']&&_0x50d3af['ctx']){
_0x50d3af['_audioUnlocked']=!0x1,_0x50d3af['autoUnlock']=!0x1,!_0x50d3af['_mobileUnloaded']&&0xac44!==_0x50d3af['ctx']['sampleRate']&&(_0x50d3af['_mobileUnloaded']=!0x0,_0x50d3af['unload']()),_0x50d3af['_scratchBuffer']=_0x50d3af['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x4c6223=function(){
for(;
_0x50d3af['_html5AudioPool']['length']<_0x50d3af['html5PoolSize'];
)try{
var _0x463535=new Audio();
_0x463535['_unlocked']=!0x0,_0x50d3af['_releaseHtml5Audio'](_0x463535);

}catch(_0x3c854a){
_0x50d3af['noAudio']=!0x0;
break;

}for(_0x463535=0x0;
_0x463535<_0x50d3af['_howls']['length'];
_0x463535++)if(!_0x50d3af['_howls'][_0x463535]['_webAudio'])for(var _0x3e36cd=_0x50d3af['_howls'][_0x463535]['_getSoundIds'](),_0x1917d7=0x0;
_0x1917d7<_0x3e36cd['length'];
_0x1917d7++){
var _0x5c125c=_0x50d3af['_howls'][_0x463535]['_soundById'](_0x3e36cd[_0x1917d7]);
_0x5c125c&&_0x5c125c['_node']&&!_0x5c125c['_node']['_unlocked']&&(_0x5c125c['_node']['_unlocked']=!0x0,_0x5c125c['_node']['load']());

}_0x50d3af['_autoResume']();
var _0x136033=_0x50d3af['ctx']['createBufferSource']();
_0x136033['buffer']=_0x50d3af['_scratchBuffer'],_0x136033['connect'](_0x50d3af['ctx']['destination']),'undefined'===typeof _0x136033['start']?_0x136033['noteOn'](0x0):_0x136033['start'](0x0),'function'===typeof _0x50d3af['ctx']['resume']&&_0x50d3af['ctx']['resume'](),_0x136033['onended']=function(){
_0x136033['disconnect'](0x0),_0x50d3af['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x4c6223,!0x0),document['removeEventListener']('touchend',_0x4c6223,!0x0),document['removeEventListener']('click',_0x4c6223,!0x0);
for(var _0x29742e=0x0;
_0x29742e<_0x50d3af['_howls']['length'];
_0x29742e++)_0x50d3af['_howls'][_0x29742e]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x4c6223,!0x0),document['addEventListener']('touchend',_0x4c6223,!0x0),document['addEventListener']('click',_0x4c6223,!0x0),_0x50d3af;

}
},'_obtainHtml5Audio':function(){
var _0xc317e0=this||_0x2d2cc3;
if(_0xc317e0['_html5AudioPool']['length'])return _0xc317e0['_html5AudioPool']['pop']();
return(_0xc317e0=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0xc317e0 instanceof Promise||'function'===typeof _0xc317e0['then'])&&_0xc317e0['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x4929c6){
var _0x1f6aba=this||_0x2d2cc3;
return _0x4929c6['_unlocked']&&_0x1f6aba['_html5AudioPool']['push'](_0x4929c6),_0x1f6aba;

},'_autoSuspend':function(){
var _0x415976=this;
if(_0x415976['autoSuspend']&&_0x415976['ctx']&&'undefined'!==typeof _0x415976['ctx']['suspend']&&_0x2d2cc3['usingWebAudio']){
for(var _0x452388=0x0;
_0x452388<_0x415976['_howls']['length'];
_0x452388++)if(_0x415976['_howls'][_0x452388]['_webAudio']){
for(var _0x148bd2=0x0;
_0x148bd2<_0x415976['_howls'][_0x452388]['_sounds']['length'];
_0x148bd2++)if(!_0x415976['_howls'][_0x452388]['_sounds'][_0x148bd2]['_paused'])return _0x415976;

}return _0x415976['_suspendTimer']&&clearTimeout(_0x415976['_suspendTimer']),_0x415976['_suspendTimer']=setTimeout(function(){
if(_0x415976['autoSuspend']){
_0x415976['_suspendTimer']=null,_0x415976['state']='suspending';
var _0x23e12e=function(){
_0x415976['state']='suspended',_0x415976['_resumeAfterSuspend']&&(delete _0x415976['_resumeAfterSuspend'],_0x415976['_autoResume']());

};
_0x415976['ctx']['suspend']()['then'](_0x23e12e,_0x23e12e);

}
},0x7530),_0x415976;

}
},'_autoResume':function(){
var _0x1e5df6=this;
if(_0x1e5df6['ctx']&&'undefined'!==typeof _0x1e5df6['ctx']['resume']&&_0x2d2cc3['usingWebAudio'])return'running'===_0x1e5df6['state']&&'interrupted'!==_0x1e5df6['ctx']['state']&&_0x1e5df6['_suspendTimer']?(clearTimeout(_0x1e5df6['_suspendTimer']),_0x1e5df6['_suspendTimer']=null):'suspended'===_0x1e5df6['state']||'running'===_0x1e5df6['state']&&'interrupted'===_0x1e5df6['ctx']['state']?(_0x1e5df6['ctx']['resume']()['then'](function(){
_0x1e5df6['state']='running';
for(var _0x1d8f5d=0x0;
_0x1d8f5d<_0x1e5df6['_howls']['length'];
_0x1d8f5d++)_0x1e5df6['_howls'][_0x1d8f5d]['_emit']('resume');

}),_0x1e5df6['_suspendTimer']&&(clearTimeout(_0x1e5df6['_suspendTimer']),_0x1e5df6['_suspendTimer']=null)):'suspending'===_0x1e5df6['state']&&(_0x1e5df6['_resumeAfterSuspend']=!0x0),_0x1e5df6;

}
};
var _0x2d2cc3=new _0x1be177(),_0x391f7c=function(_0x5c7655){
!_0x5c7655['src']||0x0===_0x5c7655['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x5c7655);

};
_0x391f7c['prototype']={
'init':function(_0x3cb49c){
var _0x329c37=this;
return _0x2d2cc3['ctx']||_0x16ebb6(),_0x329c37['_autoplay']=_0x3cb49c['autoplay']||!0x1,_0x329c37['_format']='string'!==typeof _0x3cb49c['format']?_0x3cb49c['format']:[_0x3cb49c['format']],_0x329c37['_html5']=_0x3cb49c['html5']||!0x1,_0x329c37['_muted']=_0x3cb49c['mute']||!0x1,_0x329c37['_loop']=_0x3cb49c['loop']||!0x1,_0x329c37['_pool']=_0x3cb49c['pool']||0x5,_0x329c37['_preload']='boolean'===typeof _0x3cb49c['preload']||'metadata'===_0x3cb49c['preload']?_0x3cb49c['preload']:!0x0,_0x329c37['_rate']=_0x3cb49c['rate']||0x1,_0x329c37['_sprite']=_0x3cb49c['sprite']||{

},_0x329c37['_src']='string'!==typeof _0x3cb49c['src']?_0x3cb49c['src']:[_0x3cb49c['src']],_0x329c37['_volume']=void 0x0!==_0x3cb49c['volume']?_0x3cb49c['volume']:0x1,_0x329c37['_xhr']={
'method':_0x3cb49c['xhr']&&_0x3cb49c['xhr']['method']?_0x3cb49c['xhr']['method']:'GET','headers':_0x3cb49c['xhr']&&_0x3cb49c['xhr']['headers']?_0x3cb49c['xhr']['headers']:null,'withCredentials':_0x3cb49c['xhr']&&_0x3cb49c['xhr']['withCredentials']?_0x3cb49c['xhr']['withCredentials']:!0x1
},_0x329c37['_duration']=0x0,_0x329c37['_state']='unloaded',_0x329c37['_sounds']=[],_0x329c37['_endTimers']={

},_0x329c37['_queue']=[],_0x329c37['_playLock']=!0x1,_0x329c37['_onend']=_0x3cb49c['onend']?[{
'fn':_0x3cb49c['onend']
}]:[],_0x329c37['_onfade']=_0x3cb49c['onfade']?[{
'fn':_0x3cb49c['onfade']
}]:[],_0x329c37['_onload']=_0x3cb49c['onload']?[{
'fn':_0x3cb49c['onload']
}]:[],_0x329c37['_onloaderror']=_0x3cb49c['onloaderror']?[{
'fn':_0x3cb49c['onloaderror']
}]:[],_0x329c37['_onplayerror']=_0x3cb49c['onplayerror']?[{
'fn':_0x3cb49c['onplayerror']
}]:[],_0x329c37['_onpause']=_0x3cb49c['onpause']?[{
'fn':_0x3cb49c['onpause']
}]:[],_0x329c37['_onplay']=_0x3cb49c['onplay']?[{
'fn':_0x3cb49c['onplay']
}]:[],_0x329c37['_onstop']=_0x3cb49c['onstop']?[{
'fn':_0x3cb49c['onstop']
}]:[],_0x329c37['_onmute']=_0x3cb49c['onmute']?[{
'fn':_0x3cb49c['onmute']
}]:[],_0x329c37['_onvolume']=_0x3cb49c['onvolume']?[{
'fn':_0x3cb49c['onvolume']
}]:[],_0x329c37['_onrate']=_0x3cb49c['onrate']?[{
'fn':_0x3cb49c['onrate']
}]:[],_0x329c37['_onseek']=_0x3cb49c['onseek']?[{
'fn':_0x3cb49c['onseek']
}]:[],_0x329c37['_onunlock']=_0x3cb49c['onunlock']?[{
'fn':_0x3cb49c['onunlock']
}]:[],_0x329c37['_onresume']=[],_0x329c37['_webAudio']=_0x2d2cc3['usingWebAudio']&&!_0x329c37['_html5'],'undefined'!==typeof _0x2d2cc3['ctx']&&_0x2d2cc3['ctx']&&_0x2d2cc3['autoUnlock']&&_0x2d2cc3['_unlockAudio'](),_0x2d2cc3['_howls']['push'](_0x329c37),_0x329c37['_autoplay']&&_0x329c37['_queue']['push']({
'event':'play','action':function(){
_0x329c37['play']();

}
}),_0x329c37['_preload']&&'none'!==_0x329c37['_preload']&&_0x329c37['load'](),_0x329c37;

},'load':function(){
var _0x215962=null;
if(_0x2d2cc3['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x1543c5=0x0;
_0x1543c5<this['_src']['length'];
_0x1543c5++){
var _0x237dfd,_0x3096aa;
if(this['_format']&&this['_format'][_0x1543c5])_0x237dfd=this['_format'][_0x1543c5];
else{
_0x3096aa=this['_src'][_0x1543c5];
if('string'!==typeof _0x3096aa){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x237dfd=/^data:audio\/([^;
,]+);
/i['exec'](_0x3096aa))||(_0x237dfd=/\.([^.]+)$/['exec'](_0x3096aa['split']('?',0x1)[0x0])),_0x237dfd&&(_0x237dfd=_0x237dfd[0x1]['toLowerCase']());

}_0x237dfd||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x237dfd&&_0x2d2cc3['codecs'](_0x237dfd)){
_0x215962=this['_src'][_0x1543c5];
break;

}
}if(_0x215962){
this['_src']=_0x215962,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x215962['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0xc0dd43(this);
if(this['_webAudio']){
var _0x562862=this,_0x2969e4=_0x562862['_src'];
if(_0x5dc5f6[_0x2969e4])_0x562862['_duration']=_0x5dc5f6[_0x2969e4]['duration'],_0x271d2c(_0x562862);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x2969e4)){
_0x215962=atob(_0x2969e4['split'](',')[0x1]),_0x1543c5=new Uint8Array(_0x215962['length']);
for(_0x237dfd=0x0;
_0x237dfd<_0x215962['length'];
++_0x237dfd)_0x1543c5[_0x237dfd]=_0x215962['charCodeAt'](_0x237dfd);
_0x5d79ae(_0x1543c5['buffer'],_0x562862);

}else{
var _0x2b6be6=new XMLHttpRequest();
_0x2b6be6['open'](_0x562862['_xhr']['method'],_0x2969e4,!0x0),_0x2b6be6['withCredentials']=_0x562862['_xhr']['withCredentials'],_0x2b6be6['responseType']='arraybuffer',_0x562862['_xhr']['headers']&&Object['keys'](_0x562862['_xhr']['headers'])['forEach'](function(_0x1ffbb2){
_0x2b6be6['setRequestHeader'](_0x1ffbb2,_0x562862['_xhr']['headers'][_0x1ffbb2]);

}),_0x2b6be6['onload']=function(){
var _0x5734d8=(_0x2b6be6['status']+'')[0x0];
'0'!==_0x5734d8&&'2'!==_0x5734d8&&'3'!==_0x5734d8?_0x562862['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x2b6be6['status']+'.'):_0x5d79ae(_0x2b6be6['response'],_0x562862);

},_0x2b6be6['onerror']=function(){
_0x562862['_webAudio']&&(_0x562862['_html5']=!0x0,_0x562862['_webAudio']=!0x1,_0x562862['_sounds']=[],delete _0x5dc5f6[_0x2969e4],_0x562862['load']());

};
try{
_0x2b6be6['send']();

}catch(_0x5935cf){
_0x2b6be6['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x26e9fb,_0x338d9e){
var _0xfcaef5=this,_0x297c04=null;
if('number'===typeof _0x26e9fb)_0x297c04=_0x26e9fb,_0x26e9fb=null;
else{
if('string'===typeof _0x26e9fb&&'loaded'===_0xfcaef5['_state']&&!_0xfcaef5['_sprite'][_0x26e9fb])return null;
if('undefined'===typeof _0x26e9fb&&(_0x26e9fb='__default',!_0xfcaef5['_playLock'])){
for(var _0x2e5e0c=0x0,_0x3d34c6=0x0;
_0x3d34c6<_0xfcaef5['_sounds']['length'];
_0x3d34c6++)_0xfcaef5['_sounds'][_0x3d34c6]['_paused']&&!_0xfcaef5['_sounds'][_0x3d34c6]['_ended']&&(_0x2e5e0c++,_0x297c04=_0xfcaef5['_sounds'][_0x3d34c6]['_id']);
0x1===_0x2e5e0c?_0x26e9fb=null:_0x297c04=null;

}
}var _0x18fdfe=_0x297c04?_0xfcaef5['_soundById'](_0x297c04):_0xfcaef5['_inactiveSound']();
if(!_0x18fdfe)return null;
_0x297c04&&!_0x26e9fb&&(_0x26e9fb=_0x18fdfe['_sprite']||'__default');
if('loaded'!==_0xfcaef5['_state']){
_0x18fdfe['_sprite']=_0x26e9fb,_0x18fdfe['_ended']=!0x1;
var _0x197f0a=_0x18fdfe['_id'];
return _0xfcaef5['_queue']['push']({
'event':'play','action':function(){
_0xfcaef5['play'](_0x197f0a);

}
}),_0x197f0a;

}if(_0x297c04&&!_0x18fdfe['_paused'])return _0x338d9e||_0xfcaef5['_loadQueue']('play'),_0x18fdfe['_id'];
_0xfcaef5['_webAudio']&&_0x2d2cc3['_autoResume']();
var _0x48492c=Math['max'](0x0,0x0<_0x18fdfe['_seek']?_0x18fdfe['_seek']:_0xfcaef5['_sprite'][_0x26e9fb][0x0]/0x3e8),_0x142298=Math['max'](0x0,(_0xfcaef5['_sprite'][_0x26e9fb][0x0]+_0xfcaef5['_sprite'][_0x26e9fb][0x1])/0x3e8-_0x48492c),_0x21aaa1=0x3e8*_0x142298/Math['abs'](_0x18fdfe['_rate']),_0x587fdd=_0xfcaef5['_sprite'][_0x26e9fb][0x0]/0x3e8,_0x4243c6=(_0xfcaef5['_sprite'][_0x26e9fb][0x0]+_0xfcaef5['_sprite'][_0x26e9fb][0x1])/0x3e8;
_0x18fdfe['_sprite']=_0x26e9fb,_0x18fdfe['_ended']=!0x1;
var _0x4fd239=function(){
_0x18fdfe['_paused']=!0x1,_0x18fdfe['_seek']=_0x48492c,_0x18fdfe['_start']=_0x587fdd,_0x18fdfe['_stop']=_0x4243c6,_0x18fdfe['_loop']=!(!_0x18fdfe['_loop']&&!_0xfcaef5['_sprite'][_0x26e9fb][0x2]);

};
if(_0x48492c>=_0x4243c6)_0xfcaef5['_ended'](_0x18fdfe);
else{
var _0x4c9d96=_0x18fdfe['_node'];
if(_0xfcaef5['_webAudio'])_0x297c04=function(){
_0xfcaef5['_playLock']=!0x1,_0x4fd239(),_0xfcaef5['_refreshBuffer'](_0x18fdfe),_0x4c9d96['gain']['setValueAtTime'](_0x18fdfe['_muted']||_0xfcaef5['_muted']?0x0:_0x18fdfe['_volume'],_0x2d2cc3['ctx']['currentTime']),_0x18fdfe['_playStart']=_0x2d2cc3['ctx']['currentTime'],'undefined'===typeof _0x4c9d96['bufferSource']['start']?_0x18fdfe['_loop']?_0x4c9d96['bufferSource']['noteGrainOn'](0x0,_0x48492c,0x15180):_0x4c9d96['bufferSource']['noteGrainOn'](0x0,_0x48492c,_0x142298):_0x18fdfe['_loop']?_0x4c9d96['bufferSource']['start'](0x0,_0x48492c,0x15180):_0x4c9d96['bufferSource']['start'](0x0,_0x48492c,_0x142298),Infinity!==_0x21aaa1&&(_0xfcaef5['_endTimers'][_0x18fdfe['_id']]=setTimeout(_0xfcaef5['_ended']['bind'](_0xfcaef5,_0x18fdfe),_0x21aaa1)),_0x338d9e||setTimeout(function(){
_0xfcaef5['_emit']('play',_0x18fdfe['_id']),_0xfcaef5['_loadQueue']();

},0x0);

},'running'===_0x2d2cc3['state']&&'interrupted'!==_0x2d2cc3['ctx']['state']?_0x297c04():(_0xfcaef5['_playLock']=!0x0,_0xfcaef5['once']('resume',_0x297c04),_0xfcaef5['_clearTimer'](_0x18fdfe['_id']));
else{
var _0x19121c=function(){
_0x4c9d96['currentTime']=_0x48492c,_0x4c9d96['muted']=_0x18fdfe['_muted']||_0xfcaef5['_muted']||_0x2d2cc3['_muted']||_0x4c9d96['muted'],_0x4c9d96['volume']=_0x18fdfe['_volume']*_0x2d2cc3['volume'](),_0x4c9d96['playbackRate']=_0x18fdfe['_rate'];
try{
var _0x2e4edf=_0x4c9d96['play']();
_0x2e4edf&&'undefined'!==typeof Promise&&(_0x2e4edf instanceof Promise||'function'===typeof _0x2e4edf['then'])?(_0xfcaef5['_playLock']=!0x0,_0x4fd239(),_0x2e4edf['then'](function(){
_0xfcaef5['_playLock']=!0x1,_0x4c9d96['_unlocked']=!0x0,_0x338d9e||(_0xfcaef5['_emit']('play',_0x18fdfe['_id']),_0xfcaef5['_loadQueue']());

})['catch'](function(){
_0xfcaef5['_playLock']=!0x1,_0xfcaef5['_emit']('playerror',_0x18fdfe['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x18fdfe['_ended']=!0x0,_0x18fdfe['_paused']=!0x0;

})):_0x338d9e||(_0xfcaef5['_playLock']=!0x1,_0x4fd239(),_0xfcaef5['_emit']('play',_0x18fdfe['_id']),_0xfcaef5['_loadQueue']()),_0x4c9d96['playbackRate']=_0x18fdfe['_rate'],_0x4c9d96['paused']?_0xfcaef5['_emit']('playerror',_0x18fdfe['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x26e9fb||_0x18fdfe['_loop']?_0xfcaef5['_endTimers'][_0x18fdfe['_id']]=setTimeout(_0xfcaef5['_ended']['bind'](_0xfcaef5,_0x18fdfe),_0x21aaa1):(_0xfcaef5['_endTimers'][_0x18fdfe['_id']]=function(){
_0xfcaef5['_ended'](_0x18fdfe),_0x4c9d96['removeEventListener']('ended',_0xfcaef5['_endTimers'][_0x18fdfe['_id']],!0x1);

},_0x4c9d96['addEventListener']('ended',_0xfcaef5['_endTimers'][_0x18fdfe['_id']],!0x1));

}catch(_0x52fea3){
_0xfcaef5['_emit']('playerror',_0x18fdfe['_id'],_0x52fea3);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x4c9d96['src']&&(_0x4c9d96['src']=_0xfcaef5['_src'],_0x4c9d96['load']()),_0x297c04=window&&window['ejecta']||!_0x4c9d96['readyState']&&_0x2d2cc3['_navigator']['isCocoonJS'];
if(0x3<=_0x4c9d96['readyState']||_0x297c04)_0x19121c();
else{
_0xfcaef5['_playLock']=!0x0;
var _0x7730e1=function(){
_0x19121c(),_0x4c9d96['removeEventListener'](_0x2d2cc3['_canPlayEvent'],_0x7730e1,!0x1);

};
_0x4c9d96['addEventListener'](_0x2d2cc3['_canPlayEvent'],_0x7730e1,!0x1),_0xfcaef5['_clearTimer'](_0x18fdfe['_id']);

}
}return _0x18fdfe['_id'];

}
},'pause':function(_0x5d06bf,_0x2f67ab){
var _0x422835=this;
if('loaded'!==_0x422835['_state']||_0x422835['_playLock'])return _0x422835['_queue']['push']({
'event':'pause','action':function(){
_0x422835['pause'](_0x5d06bf);

}
}),_0x422835;
for(var _0x54821d=_0x422835['_getSoundIds'](_0x5d06bf),_0x504c79=0x0;
_0x504c79<_0x54821d['length'];
_0x504c79++){
_0x422835['_clearTimer'](_0x54821d[_0x504c79]);
var _0x23a845=_0x422835['_soundById'](_0x54821d[_0x504c79]);
if(_0x23a845&&!_0x23a845['_paused']&&(_0x23a845['_seek']=_0x422835['seek'](_0x54821d[_0x504c79]),_0x23a845['_rateSeek']=0x0,_0x23a845['_paused']=!0x0,_0x422835['_stopFade'](_0x54821d[_0x504c79]),_0x23a845['_node'])){
if(_0x422835['_webAudio']){
if(!_0x23a845['_node']['bufferSource'])continue;
'undefined'===typeof _0x23a845['_node']['bufferSource']['stop']?_0x23a845['_node']['bufferSource']['noteOff'](0x0):_0x23a845['_node']['bufferSource']['stop'](0x0),_0x422835['_cleanBuffer'](_0x23a845['_node']);

}else(!isNaN(_0x23a845['_node']['duration'])||Infinity===_0x23a845['_node']['duration'])&&_0x23a845['_node']['pause']();

}_0x2f67ab||_0x422835['_emit']('pause',_0x23a845?_0x23a845['_id']:null);

}return _0x422835;

},'stop':function(_0x57c3a9,_0x55b291){
var _0x39ebc2=this;
if('loaded'!==_0x39ebc2['_state']||_0x39ebc2['_playLock'])return _0x39ebc2['_queue']['push']({
'event':'stop','action':function(){
_0x39ebc2['stop'](_0x57c3a9);

}
}),_0x39ebc2;
for(var _0x308a6b=_0x39ebc2['_getSoundIds'](_0x57c3a9),_0x452301=0x0;
_0x452301<_0x308a6b['length'];
_0x452301++){
_0x39ebc2['_clearTimer'](_0x308a6b[_0x452301]);
var _0x12175d=_0x39ebc2['_soundById'](_0x308a6b[_0x452301]);
if(_0x12175d){
_0x12175d['_seek']=_0x12175d['_start']||0x0,_0x12175d['_rateSeek']=0x0,_0x12175d['_paused']=!0x0,_0x12175d['_ended']=!0x0,_0x39ebc2['_stopFade'](_0x308a6b[_0x452301]);
if(_0x12175d['_node']){
if(_0x39ebc2['_webAudio'])_0x12175d['_node']['bufferSource']&&('undefined'===typeof _0x12175d['_node']['bufferSource']['stop']?_0x12175d['_node']['bufferSource']['noteOff'](0x0):_0x12175d['_node']['bufferSource']['stop'](0x0),_0x39ebc2['_cleanBuffer'](_0x12175d['_node']));
else{
if(!isNaN(_0x12175d['_node']['duration'])||Infinity===_0x12175d['_node']['duration'])_0x12175d['_node']['currentTime']=_0x12175d['_start']||0x0,_0x12175d['_node']['pause'](),Infinity===_0x12175d['_node']['duration']&&_0x39ebc2['_clearSound'](_0x12175d['_node']);

}
}_0x55b291||_0x39ebc2['_emit']('stop',_0x12175d['_id']);

}
}return _0x39ebc2;

},'mute':function(_0x572e38,_0x2f64d4){
var _0x308d99=this;
if('loaded'!==_0x308d99['_state']||_0x308d99['_playLock'])return _0x308d99['_queue']['push']({
'event':'mute','action':function(){
_0x308d99['mute'](_0x572e38,_0x2f64d4);

}
}),_0x308d99;
if('undefined'===typeof _0x2f64d4){
if('boolean'===typeof _0x572e38)_0x308d99['_muted']=_0x572e38;
else return _0x308d99['_muted'];

}for(var _0x906e5c=_0x308d99['_getSoundIds'](_0x2f64d4),_0x32d9ef=0x0;
_0x32d9ef<_0x906e5c['length'];
_0x32d9ef++){
var _0x32a621=_0x308d99['_soundById'](_0x906e5c[_0x32d9ef]);
_0x32a621&&(_0x32a621['_muted']=_0x572e38,_0x32a621['_interval']&&_0x308d99['_stopFade'](_0x32a621['_id']),_0x308d99['_webAudio']&&_0x32a621['_node']?_0x32a621['_node']['gain']['setValueAtTime'](_0x572e38?0x0:_0x32a621['_volume'],_0x2d2cc3['ctx']['currentTime']):_0x32a621['_node']&&(_0x32a621['_node']['muted']=_0x2d2cc3['_muted']?!0x0:_0x572e38),_0x308d99['_emit']('mute',_0x32a621['_id']));

}return _0x308d99;

},'volume':function(){
var _0x4f0b17=this,_0x5b1a94=arguments,_0x668d0e,_0x877d5c;
if(0x0===_0x5b1a94['length'])return _0x4f0b17['_volume'];
0x1===_0x5b1a94['length']||0x2===_0x5b1a94['length']&&'undefined'===typeof _0x5b1a94[0x1]?0x0<=_0x4f0b17['_getSoundIds']()['indexOf'](_0x5b1a94[0x0])?_0x877d5c=parseInt(_0x5b1a94[0x0],0xa):_0x668d0e=parseFloat(_0x5b1a94[0x0]):0x2<=_0x5b1a94['length']&&(_0x668d0e=parseFloat(_0x5b1a94[0x0]),_0x877d5c=parseInt(_0x5b1a94[0x1],0xa));
var _0x261caa;
if('undefined'!==typeof _0x668d0e&&0x0<=_0x668d0e&&0x1>=_0x668d0e){
if('loaded'!==_0x4f0b17['_state']||_0x4f0b17['_playLock'])return _0x4f0b17['_queue']['push']({
'event':'volume','action':function(){
_0x4f0b17['volume']['apply'](_0x4f0b17,_0x5b1a94);

}
}),_0x4f0b17;
'undefined'===typeof _0x877d5c&&(_0x4f0b17['_volume']=_0x668d0e),_0x877d5c=_0x4f0b17['_getSoundIds'](_0x877d5c);
for(var _0x163a76=0x0;
_0x163a76<_0x877d5c['length'];
_0x163a76++)if(_0x261caa=_0x4f0b17['_soundById'](_0x877d5c[_0x163a76]))_0x261caa['_volume']=_0x668d0e,_0x5b1a94[0x2]||_0x4f0b17['_stopFade'](_0x877d5c[_0x163a76]),_0x4f0b17['_webAudio']&&_0x261caa['_node']&&!_0x261caa['_muted']?_0x261caa['_node']['gain']['setValueAtTime'](_0x668d0e,_0x2d2cc3['ctx']['currentTime']):_0x261caa['_node']&&!_0x261caa['_muted']&&(_0x261caa['_node']['volume']=_0x668d0e*_0x2d2cc3['volume']()),_0x4f0b17['_emit']('volume',_0x261caa['_id']);

}else return(_0x261caa=_0x877d5c?_0x4f0b17['_soundById'](_0x877d5c):_0x4f0b17['_sounds'][0x0])?_0x261caa['_volume']:0x0;
return _0x4f0b17;

},'fade':function(_0x199630,_0x4887fd,_0x171011,_0x347774){
var _0x4d9c57=this;
if('loaded'!==_0x4d9c57['_state']||_0x4d9c57['_playLock'])return _0x4d9c57['_queue']['push']({
'event':'fade','action':function(){
_0x4d9c57['fade'](_0x199630,_0x4887fd,_0x171011,_0x347774);

}
}),_0x4d9c57;
_0x199630=Math['min'](Math['max'](0x0,parseFloat(_0x199630)),0x1),_0x4887fd=Math['min'](Math['max'](0x0,parseFloat(_0x4887fd)),0x1),_0x171011=parseFloat(_0x171011),_0x4d9c57['volume'](_0x199630,_0x347774);
for(var _0x28d4d0=_0x4d9c57['_getSoundIds'](_0x347774),_0x4312c7=0x0;
_0x4312c7<_0x28d4d0['length'];
_0x4312c7++){
var _0x2d0a74=_0x4d9c57['_soundById'](_0x28d4d0[_0x4312c7]);
if(_0x2d0a74){
_0x347774||_0x4d9c57['_stopFade'](_0x28d4d0[_0x4312c7]);
if(_0x4d9c57['_webAudio']&&!_0x2d0a74['_muted']){
var _0x150995=_0x2d2cc3['ctx']['currentTime'],_0x22c1dd=_0x150995+_0x171011/0x3e8;
_0x2d0a74['_volume']=_0x199630,_0x2d0a74['_node']['gain']['setValueAtTime'](_0x199630,_0x150995),_0x2d0a74['_node']['gain']['linearRampToValueAtTime'](_0x4887fd,_0x22c1dd);

}_0x4d9c57['_startFadeInterval'](_0x2d0a74,_0x199630,_0x4887fd,_0x171011,_0x28d4d0[_0x4312c7],'undefined'===typeof _0x347774);

}
}return _0x4d9c57;

},'_startFadeInterval':function(_0x2949ea,_0x1592e8,_0x4d5656,_0x43462f,_0x579018,_0x22e3c5){
var _0x45e97c=this,_0x30ee8c=_0x1592e8,_0x76ad88=_0x4d5656-_0x1592e8;
_0x579018=Math['abs'](_0x76ad88/0.01),_0x579018=Math['max'](0x4,0x0<_0x579018?_0x43462f/_0x579018:_0x43462f);
var _0x5d9fe7=Date['now']();
_0x2949ea['_fadeTo']=_0x4d5656,_0x2949ea['_interval']=setInterval(function(){
var _0x2c3ef4=(Date['now']()-_0x5d9fe7)/_0x43462f;
_0x5d9fe7=Date['now'](),_0x30ee8c+=_0x76ad88*_0x2c3ef4,_0x30ee8c=0x0>_0x76ad88?Math['max'](_0x4d5656,_0x30ee8c):Math['min'](_0x4d5656,_0x30ee8c),_0x30ee8c=Math['round'](0x64*_0x30ee8c)/0x64,_0x45e97c['_webAudio']?_0x2949ea['_volume']=_0x30ee8c:_0x45e97c['volume'](_0x30ee8c,_0x2949ea['_id'],!0x0),_0x22e3c5&&(_0x45e97c['_volume']=_0x30ee8c);
if(_0x4d5656<_0x1592e8&&_0x30ee8c<=_0x4d5656||_0x4d5656>_0x1592e8&&_0x30ee8c>=_0x4d5656)clearInterval(_0x2949ea['_interval']),_0x2949ea['_interval']=null,_0x2949ea['_fadeTo']=null,_0x45e97c['volume'](_0x4d5656,_0x2949ea['_id']),_0x45e97c['_emit']('fade',_0x2949ea['_id']);

},_0x579018);

},'_stopFade':function(_0x41e95e){
var _0x3965f6=this['_soundById'](_0x41e95e);
return _0x3965f6&&_0x3965f6['_interval']&&(this['_webAudio']&&_0x3965f6['_node']['gain']['cancelScheduledValues'](_0x2d2cc3['ctx']['currentTime']),clearInterval(_0x3965f6['_interval']),_0x3965f6['_interval']=null,this['volume'](_0x3965f6['_fadeTo'],_0x41e95e),_0x3965f6['_fadeTo']=null,this['_emit']('fade',_0x41e95e)),this;

},'loop':function(){
var _0x427350=arguments,_0x329324,_0xc61443;
if(0x0===_0x427350['length'])return this['_loop'];
if(0x1===_0x427350['length']){
if('boolean'===typeof _0x427350[0x0])this['_loop']=_0x329324=_0x427350[0x0];
else return(_0x427350=this['_soundById'](parseInt(_0x427350[0x0],0xa)))?_0x427350['_loop']:!0x1;

}else 0x2===_0x427350['length']&&(_0x329324=_0x427350[0x0],_0xc61443=parseInt(_0x427350[0x1],0xa));
_0xc61443=this['_getSoundIds'](_0xc61443);
for(var _0x557ad4=0x0;
_0x557ad4<_0xc61443['length'];
_0x557ad4++)if(_0x427350=this['_soundById'](_0xc61443[_0x557ad4])){
if(_0x427350['_loop']=_0x329324,this['_webAudio']&&_0x427350['_node']&&_0x427350['_node']['bufferSource']&&(_0x427350['_node']['bufferSource']['loop']=_0x329324))_0x427350['_node']['bufferSource']['loopStart']=_0x427350['_start']||0x0,_0x427350['_node']['bufferSource']['loopEnd']=_0x427350['_stop'];

}return this;

},'rate':function(){
var _0x50a328=this,_0xd92ca=arguments,_0x37d542,_0x2ff29d;
0x0===_0xd92ca['length']?_0x2ff29d=_0x50a328['_sounds'][0x0]['_id']:0x1===_0xd92ca['length']?0x0<=_0x50a328['_getSoundIds']()['indexOf'](_0xd92ca[0x0])?_0x2ff29d=parseInt(_0xd92ca[0x0],0xa):_0x37d542=parseFloat(_0xd92ca[0x0]):0x2===_0xd92ca['length']&&(_0x37d542=parseFloat(_0xd92ca[0x0]),_0x2ff29d=parseInt(_0xd92ca[0x1],0xa));
var _0x3c44a2;
if('number'===typeof _0x37d542){
if('loaded'!==_0x50a328['_state']||_0x50a328['_playLock'])return _0x50a328['_queue']['push']({
'event':'rate','action':function(){
_0x50a328['rate']['apply'](_0x50a328,_0xd92ca);

}
}),_0x50a328;
'undefined'===typeof _0x2ff29d&&(_0x50a328['_rate']=_0x37d542),_0x2ff29d=_0x50a328['_getSoundIds'](_0x2ff29d);
for(var _0x35be66=0x0;
_0x35be66<_0x2ff29d['length'];
_0x35be66++)if(_0x3c44a2=_0x50a328['_soundById'](_0x2ff29d[_0x35be66])){
_0x50a328['playing'](_0x2ff29d[_0x35be66])&&(_0x3c44a2['_rateSeek']=_0x50a328['seek'](_0x2ff29d[_0x35be66]),_0x3c44a2['_playStart']=_0x50a328['_webAudio']?_0x2d2cc3['ctx']['currentTime']:_0x3c44a2['_playStart']),_0x3c44a2['_rate']=_0x37d542,_0x50a328['_webAudio']&&_0x3c44a2['_node']&&_0x3c44a2['_node']['bufferSource']?_0x3c44a2['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x37d542,_0x2d2cc3['ctx']['currentTime']):_0x3c44a2['_node']&&(_0x3c44a2['_node']['playbackRate']=_0x37d542);
var _0x44c88f=_0x50a328['seek'](_0x2ff29d[_0x35be66]),_0x44c88f=0x3e8*((_0x50a328['_sprite'][_0x3c44a2['_sprite']][0x0]+_0x50a328['_sprite'][_0x3c44a2['_sprite']][0x1])/0x3e8-_0x44c88f)/Math['abs'](_0x3c44a2['_rate']);
if(_0x50a328['_endTimers'][_0x2ff29d[_0x35be66]]||!_0x3c44a2['_paused'])_0x50a328['_clearTimer'](_0x2ff29d[_0x35be66]),_0x50a328['_endTimers'][_0x2ff29d[_0x35be66]]=setTimeout(_0x50a328['_ended']['bind'](_0x50a328,_0x3c44a2),_0x44c88f);
_0x50a328['_emit']('rate',_0x3c44a2['_id']);

}
}else return(_0x3c44a2=_0x50a328['_soundById'](_0x2ff29d))?_0x3c44a2['_rate']:_0x50a328['_rate'];
return _0x50a328;

},'seek':function(){
var _0xacafc9=this,_0x277db2=arguments,_0xa0931d,_0x3bbb2b;
0x0===_0x277db2['length']?_0x3bbb2b=_0xacafc9['_sounds'][0x0]['_id']:0x1===_0x277db2['length']?0x0<=_0xacafc9['_getSoundIds']()['indexOf'](_0x277db2[0x0])?_0x3bbb2b=parseInt(_0x277db2[0x0],0xa):_0xacafc9['_sounds']['length']&&(_0x3bbb2b=_0xacafc9['_sounds'][0x0]['_id'],_0xa0931d=parseFloat(_0x277db2[0x0])):0x2===_0x277db2['length']&&(_0xa0931d=parseFloat(_0x277db2[0x0]),_0x3bbb2b=parseInt(_0x277db2[0x1],0xa));
if('undefined'===typeof _0x3bbb2b)return _0xacafc9;
if('loaded'!==_0xacafc9['_state']||_0xacafc9['_playLock'])return _0xacafc9['_queue']['push']({
'event':'seek','action':function(){
_0xacafc9['seek']['apply'](_0xacafc9,_0x277db2);

}
}),_0xacafc9;
var _0x54f940=_0xacafc9['_soundById'](_0x3bbb2b);
if(_0x54f940){
if('number'===typeof _0xa0931d&&0x0<=_0xa0931d){
var _0x5ae296=_0xacafc9['playing'](_0x3bbb2b);
_0x5ae296&&_0xacafc9['pause'](_0x3bbb2b,!0x0),_0x54f940['_seek']=_0xa0931d,_0x54f940['_ended']=!0x1,_0xacafc9['_clearTimer'](_0x3bbb2b),!_0xacafc9['_webAudio']&&_0x54f940['_node']&&!isNaN(_0x54f940['_node']['duration'])&&(_0x54f940['_node']['currentTime']=_0xa0931d);
var _0x4dd2b6=function(){
_0xacafc9['_emit']('seek',_0x3bbb2b),_0x5ae296&&_0xacafc9['play'](_0x3bbb2b,!0x0);

};
if(_0x5ae296&&!_0xacafc9['_webAudio']){
var _0x5ddbe8=function(){
_0xacafc9['_playLock']?setTimeout(_0x5ddbe8,0x0):_0x4dd2b6();

};
setTimeout(_0x5ddbe8,0x0);

}else _0x4dd2b6();

}else return _0xacafc9['_webAudio']?(_0xa0931d=_0xacafc9['playing'](_0x3bbb2b)?_0x2d2cc3['ctx']['currentTime']-_0x54f940['_playStart']:0x0,_0x54f940['_seek']+((_0x54f940['_rateSeek']?_0x54f940['_rateSeek']-_0x54f940['_seek']:0x0)+_0xa0931d*Math['abs'](_0x54f940['_rate']))):_0x54f940['_node']['currentTime'];

}return _0xacafc9;

},'playing':function(_0x40a844){
if('number'===typeof _0x40a844)return(_0x40a844=this['_soundById'](_0x40a844))?!_0x40a844['_paused']:!0x1;
for(_0x40a844=0x0;
_0x40a844<this['_sounds']['length'];
_0x40a844++)if(!this['_sounds'][_0x40a844]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x488597){
var _0x501189=this['_duration'];
return(_0x488597=this['_soundById'](_0x488597))&&(_0x501189=this['_sprite'][_0x488597['_sprite']][0x1]/0x3e8),_0x501189;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x3bbd3b=this['_sounds'],_0x57c385=0x0;
_0x57c385<_0x3bbd3b['length'];
_0x57c385++)_0x3bbd3b[_0x57c385]['_paused']||this['stop'](_0x3bbd3b[_0x57c385]['_id']),this['_webAudio']||(this['_clearSound'](_0x3bbd3b[_0x57c385]['_node']),_0x3bbd3b[_0x57c385]['_node']['removeEventListener']('error',_0x3bbd3b[_0x57c385]['_errorFn'],!0x1),_0x3bbd3b[_0x57c385]['_node']['removeEventListener'](_0x2d2cc3['_canPlayEvent'],_0x3bbd3b[_0x57c385]['_loadFn'],!0x1),_0x2d2cc3['_releaseHtml5Audio'](_0x3bbd3b[_0x57c385]['_node'])),delete _0x3bbd3b[_0x57c385]['_node'],this['_clearTimer'](_0x3bbd3b[_0x57c385]['_id']);
_0x57c385=_0x2d2cc3['_howls']['indexOf'](this),0x0<=_0x57c385&&_0x2d2cc3['_howls']['splice'](_0x57c385,0x1),_0x3bbd3b=!0x0;
for(_0x57c385=0x0;
_0x57c385<_0x2d2cc3['_howls']['length'];
_0x57c385++)if(_0x2d2cc3['_howls'][_0x57c385]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x2d2cc3['_howls'][_0x57c385]['_src'])){
_0x3bbd3b=!0x1;
break;

}return _0x5dc5f6&&_0x3bbd3b&&delete _0x5dc5f6[this['_src']],_0x2d2cc3['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x1bb30b,_0x1de21f,_0x318f92,_0x1d8b55){
return _0x1bb30b=this['_on'+_0x1bb30b],'function'===typeof _0x1de21f&&_0x1bb30b['push'](_0x1d8b55?{
'id':_0x318f92,'fn':_0x1de21f,'once':_0x1d8b55
}:{
'id':_0x318f92,'fn':_0x1de21f
}),this;

},'off':function(_0x1e5696,_0x12f002,_0x52b9d2){
var _0x39b39c=this['_on'+_0x1e5696],_0x4a11a1=0x0;
'number'===typeof _0x12f002&&(_0x52b9d2=_0x12f002,_0x12f002=null);
if(_0x12f002||_0x52b9d2)for(_0x4a11a1=0x0;
_0x4a11a1<_0x39b39c['length'];
_0x4a11a1++){
if(_0x1e5696=_0x52b9d2===_0x39b39c[_0x4a11a1]['id'],_0x12f002===_0x39b39c[_0x4a11a1]['fn']&&_0x1e5696||!_0x12f002&&_0x1e5696){
_0x39b39c['splice'](_0x4a11a1,0x1);
break;

}
}else{
if(_0x1e5696)this['_on'+_0x1e5696]=[];
else{
_0x12f002=Object['keys'](this);
for(_0x4a11a1=0x0;
_0x4a11a1<_0x12f002['length'];
_0x4a11a1++)0x0===_0x12f002[_0x4a11a1]['indexOf']('_on')&&Array['isArray'](this[_0x12f002[_0x4a11a1]])&&(this[_0x12f002[_0x4a11a1]]=[]);

}
}return this;

},'once':function(_0x1f8208,_0x2012ff,_0x325429){
return this['on'](_0x1f8208,_0x2012ff,_0x325429,0x1),this;

},'_emit':function(_0x3cd3de,_0x1af548,_0x2c7d38){
for(var _0x5c3692=this['_on'+_0x3cd3de],_0x12b8b2=_0x5c3692['length']-0x1;
0x0<=_0x12b8b2;
_0x12b8b2--)if(!_0x5c3692[_0x12b8b2]['id']||_0x5c3692[_0x12b8b2]['id']===_0x1af548||'load'===_0x3cd3de)setTimeout(function(_0x67a1cc){
_0x67a1cc['call'](this,_0x1af548,_0x2c7d38);

}['bind'](this,_0x5c3692[_0x12b8b2]['fn']),0x0),_0x5c3692[_0x12b8b2]['once']&&this['off'](_0x3cd3de,_0x5c3692[_0x12b8b2]['fn'],_0x5c3692[_0x12b8b2]['id']);
return this['_loadQueue'](_0x3cd3de),this;

},'_loadQueue':function(_0x56f171){
if(0x0<this['_queue']['length']){
var _0x1451c1=this['_queue'][0x0];
_0x1451c1['event']===_0x56f171&&(this['_queue']['shift'](),this['_loadQueue']()),_0x56f171||_0x1451c1['action']();

}return this;

},'_ended':function(_0x11186a){
var _0xf80ac5=_0x11186a['_sprite'];
if(!this['_webAudio']&&_0x11186a['_node']&&!_0x11186a['_node']['paused']&&!_0x11186a['_node']['ended']&&_0x11186a['_node']['currentTime']<_0x11186a['_stop'])return setTimeout(this['_ended']['bind'](this,_0x11186a),0x64),this;
_0xf80ac5=!(!_0x11186a['_loop']&&!this['_sprite'][_0xf80ac5][0x2]),this['_emit']('end',_0x11186a['_id']),!this['_webAudio']&&_0xf80ac5&&this['stop'](_0x11186a['_id'],!0x0)['play'](_0x11186a['_id']);
if(this['_webAudio']&&_0xf80ac5){
this['_emit']('play',_0x11186a['_id']),_0x11186a['_seek']=_0x11186a['_start']||0x0,_0x11186a['_rateSeek']=0x0,_0x11186a['_playStart']=_0x2d2cc3['ctx']['currentTime'];
var _0x3a118a=0x3e8*(_0x11186a['_stop']-_0x11186a['_start'])/Math['abs'](_0x11186a['_rate']);
this['_endTimers'][_0x11186a['_id']]=setTimeout(this['_ended']['bind'](this,_0x11186a),_0x3a118a);

}return this['_webAudio']&&!_0xf80ac5&&(_0x11186a['_paused']=!0x0,_0x11186a['_ended']=!0x0,_0x11186a['_seek']=_0x11186a['_start']||0x0,_0x11186a['_rateSeek']=0x0,this['_clearTimer'](_0x11186a['_id']),this['_cleanBuffer'](_0x11186a['_node']),_0x2d2cc3['_autoSuspend']()),!this['_webAudio']&&!_0xf80ac5&&this['stop'](_0x11186a['_id'],!0x0),this;

},'_clearTimer':function(_0x541588){
if(this['_endTimers'][_0x541588]){
if('function'!==typeof this['_endTimers'][_0x541588])clearTimeout(this['_endTimers'][_0x541588]);
else{
var _0x958de8=this['_soundById'](_0x541588);
_0x958de8&&_0x958de8['_node']&&_0x958de8['_node']['removeEventListener']('ended',this['_endTimers'][_0x541588],!0x1);

}delete this['_endTimers'][_0x541588];

}return this;

},'_soundById':function(_0xc07829){
for(var _0x1b80f9=0x0;
_0x1b80f9<this['_sounds']['length'];
_0x1b80f9++)if(_0xc07829===this['_sounds'][_0x1b80f9]['_id'])return this['_sounds'][_0x1b80f9];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x50342c=0x0;
_0x50342c<this['_sounds']['length'];
_0x50342c++)if(this['_sounds'][_0x50342c]['_ended'])return this['_sounds'][_0x50342c]['reset']();
return new _0xc0dd43(this);

},'_drain':function(){
var _0x28799f=this['_pool'],_0x3887fa=0x0,_0x2abfb1=0x0;
if(!(this['_sounds']['length']<_0x28799f)){
for(_0x2abfb1=0x0;
_0x2abfb1<this['_sounds']['length'];
_0x2abfb1++)this['_sounds'][_0x2abfb1]['_ended']&&_0x3887fa++;
for(_0x2abfb1=this['_sounds']['length']-0x1;
0x0<=_0x2abfb1&&!(_0x3887fa<=_0x28799f);
_0x2abfb1--)this['_sounds'][_0x2abfb1]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x2abfb1]['_node']&&this['_sounds'][_0x2abfb1]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x2abfb1,0x1),_0x3887fa--);

}
},'_getSoundIds':function(_0x227c89){
if('undefined'===typeof _0x227c89){
_0x227c89=[];
for(var _0xa32ecd=0x0;
_0xa32ecd<this['_sounds']['length'];
_0xa32ecd++)_0x227c89['push'](this['_sounds'][_0xa32ecd]['_id']);
return _0x227c89;

}return[_0x227c89];

},'_refreshBuffer':function(_0x37e1e1){
_0x37e1e1['_node']['bufferSource']=_0x2d2cc3['ctx']['createBufferSource'](),_0x37e1e1['_node']['bufferSource']['buffer']=_0x5dc5f6[this['_src']],_0x37e1e1['_panner']?_0x37e1e1['_node']['bufferSource']['connect'](_0x37e1e1['_panner']):_0x37e1e1['_node']['bufferSource']['connect'](_0x37e1e1['_node']);
if(_0x37e1e1['_node']['bufferSource']['loop']=_0x37e1e1['_loop'])_0x37e1e1['_node']['bufferSource']['loopStart']=_0x37e1e1['_start']||0x0,_0x37e1e1['_node']['bufferSource']['loopEnd']=_0x37e1e1['_stop']||0x0;
return _0x37e1e1['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x37e1e1['_rate'],_0x2d2cc3['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x1977ff){
var _0x5c7d37=_0x2d2cc3['_navigator']&&0x0<=_0x2d2cc3['_navigator']['vendor']['indexOf']('Apple');
if(_0x2d2cc3['_scratchBuffer']&&_0x1977ff['bufferSource']&&(_0x1977ff['bufferSource']['onended']=null,_0x1977ff['bufferSource']['disconnect'](0x0),_0x5c7d37))try{
_0x1977ff['bufferSource']['buffer']=_0x2d2cc3['_scratchBuffer'];

}catch(_0x3bd256){

}return _0x1977ff['bufferSource']=null,this;

},'_clearSound':function(_0x5b11cf){
/MSIE |Trident\//['test'](_0x2d2cc3['_navigator']&&_0x2d2cc3['_navigator']['userAgent'])||(_0x5b11cf['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0xc0dd43=function(_0x4f65cf){
this['_parent']=_0x4f65cf,this['init']();

};
_0xc0dd43['prototype']={
'init':function(){
var _0x4e9f26=this['_parent'];
return this['_muted']=_0x4e9f26['_muted'],this['_loop']=_0x4e9f26['_loop'],this['_volume']=_0x4e9f26['_volume'],this['_rate']=_0x4e9f26['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x2d2cc3['_counter'],_0x4e9f26['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x11cda4=this['_parent'],_0x13c5f3=_0x2d2cc3['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x11cda4['_webAudio']?(this['_node']='undefined'===typeof _0x2d2cc3['ctx']['createGain']?_0x2d2cc3['ctx']['createGainNode']():_0x2d2cc3['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x13c5f3,_0x2d2cc3['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x2d2cc3['masterGain'])):_0x2d2cc3['noAudio']||(this['_node']=_0x2d2cc3['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x2d2cc3['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x11cda4['_src'],this['_node']['preload']=!0x0===_0x11cda4['_preload']?'auto':_0x11cda4['_preload'],this['_node']['volume']=_0x13c5f3*_0x2d2cc3['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0xea9798=this['_parent'];
return this['_muted']=_0xea9798['_muted'],this['_loop']=_0xea9798['_loop'],this['_volume']=_0xea9798['_volume'],this['_rate']=_0xea9798['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x2d2cc3['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x328823=this['_parent'];
_0x328823['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x328823['_sprite'])['length']&&(_0x328823['_sprite']={
'__default':[0x0,0x3e8*_0x328823['_duration']]
}),'loaded'!==_0x328823['_state']&&(_0x328823['_state']='loaded',_0x328823['_emit']('load'),_0x328823['_loadQueue']()),this['_node']['removeEventListener'](_0x2d2cc3['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x5dc5f6={

},_0x5d79ae=function(_0x1841d8,_0x156669){
var _0xa81227=function(){
_0x156669['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x31cbd2=function(_0xd088e6){
_0xd088e6&&0x0<_0x156669['_sounds']['length']?(_0x5dc5f6[_0x156669['_src']]=_0xd088e6,_0x271d2c(_0x156669,_0xd088e6)):_0xa81227();

};
'undefined'!==typeof Promise&&0x1===_0x2d2cc3['ctx']['decodeAudioData']['length']?_0x2d2cc3['ctx']['decodeAudioData'](_0x1841d8)['then'](_0x31cbd2)['catch'](_0xa81227):_0x2d2cc3['ctx']['decodeAudioData'](_0x1841d8,_0x31cbd2,_0xa81227);

},_0x271d2c=function(_0x2e93cf,_0x5cc895){
_0x5cc895&&!_0x2e93cf['_duration']&&(_0x2e93cf['_duration']=_0x5cc895['duration']),0x0===Object['keys'](_0x2e93cf['_sprite'])['length']&&(_0x2e93cf['_sprite']={
'__default':[0x0,0x3e8*_0x2e93cf['_duration']]
}),'loaded'!==_0x2e93cf['_state']&&(_0x2e93cf['_state']='loaded',_0x2e93cf['_emit']('load'),_0x2e93cf['_loadQueue']());

},_0x16ebb6=function(){
if(_0x2d2cc3['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x2d2cc3['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x2d2cc3['ctx']=new webkitAudioContext():_0x2d2cc3['usingWebAudio']=!0x1;

}catch(_0x4841fa){
_0x2d2cc3['usingWebAudio']=!0x1;

}_0x2d2cc3['ctx']||(_0x2d2cc3['usingWebAudio']=!0x1);
var _0x565353=/iP(hone|od|ad)/['test'](_0x2d2cc3['_navigator']&&_0x2d2cc3['_navigator']['platform']),_0x11e2da=_0x2d2cc3['_navigator']&&_0x2d2cc3['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x11e2da=_0x11e2da?parseInt(_0x11e2da[0x1],0xa):null;
_0x565353&&_0x11e2da&&0x9>_0x11e2da&&(_0x565353=/safari/['test'](_0x2d2cc3['_navigator']&&_0x2d2cc3['_navigator']['userAgent']['toLowerCase']()),_0x2d2cc3['_navigator']&&!_0x565353&&(_0x2d2cc3['usingWebAudio']=!0x1)),_0x2d2cc3['usingWebAudio']&&(_0x2d2cc3['masterGain']='undefined'===typeof _0x2d2cc3['ctx']['createGain']?_0x2d2cc3['ctx']['createGainNode']():_0x2d2cc3['ctx']['createGain'](),_0x2d2cc3['masterGain']['gain']['setValueAtTime'](_0x2d2cc3['_muted']?0x0:_0x2d2cc3['_volume'],_0x2d2cc3['ctx']['currentTime']),_0x2d2cc3['masterGain']['connect'](_0x2d2cc3['ctx']['destination'])),_0x2d2cc3['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x2d2cc3,'Howl':_0x391f7c
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x2d2cc3,exports['Howl']=_0x391f7c),'undefined'!==typeof global?(global['HowlerGlobal']=_0x1be177,global['Howler']=_0x2d2cc3,global['Howl']=_0x391f7c,global['Sound']=_0xc0dd43):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x1be177,window['Howler']=_0x2d2cc3,window['Howl']=_0x391f7c,window['Sound']=_0xc0dd43);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x4fd0fc){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x497cc2=this['_howls']['length']-0x1;
0x0<=_0x497cc2;
_0x497cc2--)this['_howls'][_0x497cc2]['stereo'](_0x4fd0fc);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x22ca08,_0x16e20b,_0x5f208d){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x16e20b='number'!==typeof _0x16e20b?this['_pos'][0x1]:_0x16e20b,_0x5f208d='number'!==typeof _0x5f208d?this['_pos'][0x2]:_0x5f208d;
if('number'===typeof _0x22ca08)this['_pos']=[_0x22ca08,_0x16e20b,_0x5f208d],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x4c0a81,_0x5ef148,_0x11e606,_0x4190bb,_0x5bf5c6,_0x5c694d){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x313b98=this['_orientation'];
_0x5ef148='number'!==typeof _0x5ef148?_0x313b98[0x1]:_0x5ef148,_0x11e606='number'!==typeof _0x11e606?_0x313b98[0x2]:_0x11e606,_0x4190bb='number'!==typeof _0x4190bb?_0x313b98[0x3]:_0x4190bb,_0x5bf5c6='number'!==typeof _0x5bf5c6?_0x313b98[0x4]:_0x5bf5c6,_0x5c694d='number'!==typeof _0x5c694d?_0x313b98[0x5]:_0x5c694d;
if('number'===typeof _0x4c0a81)this['_orientation']=[_0x4c0a81,_0x5ef148,_0x11e606,_0x4190bb,_0x5bf5c6,_0x5c694d],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x4c0a81,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x5ef148,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x11e606,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x4190bb,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x5bf5c6,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x5c694d,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x4c0a81,_0x5ef148,_0x11e606,_0x4190bb,_0x5bf5c6,_0x5c694d);
else return _0x313b98;
return this;

};
var _0x1332b8=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x2c1ce4){
return this['_orientation']=_0x2c1ce4['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x2c1ce4['stereo']||null,this['_pos']=_0x2c1ce4['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x2c1ce4['coneInnerAngle']?_0x2c1ce4['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x2c1ce4['coneOuterAngle']?_0x2c1ce4['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x2c1ce4['coneOuterGain']?_0x2c1ce4['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x2c1ce4['distanceModel']?_0x2c1ce4['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x2c1ce4['maxDistance']?_0x2c1ce4['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x2c1ce4['panningModel']?_0x2c1ce4['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x2c1ce4['refDistance']?_0x2c1ce4['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x2c1ce4['rolloffFactor']?_0x2c1ce4['rolloffFactor']:0x1
},this['_onstereo']=_0x2c1ce4['onstereo']?[{
'fn':_0x2c1ce4['onstereo']
}]:[],this['_onpos']=_0x2c1ce4['onpos']?[{
'fn':_0x2c1ce4['onpos']
}]:[],this['_onorientation']=_0x2c1ce4['onorientation']?[{
'fn':_0x2c1ce4['onorientation']
}]:[],_0x1332b8['call'](this,_0x2c1ce4);

},Howl['prototype']['stereo']=function(_0x5ca1a5,_0x1b846c){
var _0x2703db=this;
if(!_0x2703db['_webAudio'])return _0x2703db;
if('loaded'!==_0x2703db['_state'])return _0x2703db['_queue']['push']({
'event':'stereo','action':function(){
_0x2703db['stereo'](_0x5ca1a5,_0x1b846c);

}
}),_0x2703db;
var _0x789fce='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x1b846c){
if('number'===typeof _0x5ca1a5)_0x2703db['_stereo']=_0x5ca1a5,_0x2703db['_pos']=[_0x5ca1a5,0x0,0x0];
else return _0x2703db['_stereo'];

}for(var _0x12efef=_0x2703db['_getSoundIds'](_0x1b846c),_0x351173=0x0;
_0x351173<_0x12efef['length'];
_0x351173++){
var _0x29a4a3=_0x2703db['_soundById'](_0x12efef[_0x351173]);
if(_0x29a4a3){
if('number'===typeof _0x5ca1a5)_0x29a4a3['_stereo']=_0x5ca1a5,_0x29a4a3['_pos']=[_0x5ca1a5,0x0,0x0],_0x29a4a3['_node']&&(_0x29a4a3['_pannerAttr']['panningModel']='equalpower',(!_0x29a4a3['_panner']||!_0x29a4a3['_panner']['pan'])&&_0x2e0281(_0x29a4a3,_0x789fce),'spatial'===_0x789fce?'undefined'!==typeof _0x29a4a3['_panner']['positionX']?(_0x29a4a3['_panner']['positionX']['setValueAtTime'](_0x5ca1a5,Howler['ctx']['currentTime']),_0x29a4a3['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x29a4a3['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x29a4a3['_panner']['setPosition'](_0x5ca1a5,0x0,0x0):_0x29a4a3['_panner']['pan']['setValueAtTime'](_0x5ca1a5,Howler['ctx']['currentTime'])),_0x2703db['_emit']('stereo',_0x29a4a3['_id']);
else return _0x29a4a3['_stereo'];

}
}return _0x2703db;

},Howl['prototype']['pos']=function(_0x820893,_0x4170fd,_0x4d1803,_0x3e2310){
var _0x489224=this;
if(!_0x489224['_webAudio'])return _0x489224;
if('loaded'!==_0x489224['_state'])return _0x489224['_queue']['push']({
'event':'pos','action':function(){
_0x489224['pos'](_0x820893,_0x4170fd,_0x4d1803,_0x3e2310);

}
}),_0x489224;
_0x4170fd='number'!==typeof _0x4170fd?0x0:_0x4170fd,_0x4d1803='number'!==typeof _0x4d1803?-0.5:_0x4d1803;
if('undefined'===typeof _0x3e2310){
if('number'===typeof _0x820893)_0x489224['_pos']=[_0x820893,_0x4170fd,_0x4d1803];
else return _0x489224['_pos'];

}for(var _0x5330a0=_0x489224['_getSoundIds'](_0x3e2310),_0x3f1834=0x0;
_0x3f1834<_0x5330a0['length'];
_0x3f1834++){
var _0x56d92e=_0x489224['_soundById'](_0x5330a0[_0x3f1834]);
if(_0x56d92e){
if('number'===typeof _0x820893)_0x56d92e['_pos']=[_0x820893,_0x4170fd,_0x4d1803],_0x56d92e['_node']&&((!_0x56d92e['_panner']||_0x56d92e['_panner']['pan'])&&_0x2e0281(_0x56d92e,'spatial'),'undefined'!==typeof _0x56d92e['_panner']['positionX']?(_0x56d92e['_panner']['positionX']['setValueAtTime'](_0x820893,Howler['ctx']['currentTime']),_0x56d92e['_panner']['positionY']['setValueAtTime'](_0x4170fd,Howler['ctx']['currentTime']),_0x56d92e['_panner']['positionZ']['setValueAtTime'](_0x4d1803,Howler['ctx']['currentTime'])):_0x56d92e['_panner']['setPosition'](_0x820893,_0x4170fd,_0x4d1803)),_0x489224['_emit']('pos',_0x56d92e['_id']);
else return _0x56d92e['_pos'];

}
}return _0x489224;

},Howl['prototype']['orientation']=function(_0xd22f68,_0x4e620b,_0x126dda,_0x50614f){
var _0x17431e=this;
if(!_0x17431e['_webAudio'])return _0x17431e;
if('loaded'!==_0x17431e['_state'])return _0x17431e['_queue']['push']({
'event':'orientation','action':function(){
_0x17431e['orientation'](_0xd22f68,_0x4e620b,_0x126dda,_0x50614f);

}
}),_0x17431e;
_0x4e620b='number'!==typeof _0x4e620b?_0x17431e['_orientation'][0x1]:_0x4e620b,_0x126dda='number'!==typeof _0x126dda?_0x17431e['_orientation'][0x2]:_0x126dda;
if('undefined'===typeof _0x50614f){
if('number'===typeof _0xd22f68)_0x17431e['_orientation']=[_0xd22f68,_0x4e620b,_0x126dda];
else return _0x17431e['_orientation'];

}for(var _0x212226=_0x17431e['_getSoundIds'](_0x50614f),_0x4c90d7=0x0;
_0x4c90d7<_0x212226['length'];
_0x4c90d7++){
var _0xf3a9b4=_0x17431e['_soundById'](_0x212226[_0x4c90d7]);
if(_0xf3a9b4){
if('number'===typeof _0xd22f68)_0xf3a9b4['_orientation']=[_0xd22f68,_0x4e620b,_0x126dda],_0xf3a9b4['_node']&&(_0xf3a9b4['_panner']||(_0xf3a9b4['_pos']||(_0xf3a9b4['_pos']=_0x17431e['_pos']||[0x0,0x0,-0.5]),_0x2e0281(_0xf3a9b4,'spatial')),'undefined'!==typeof _0xf3a9b4['_panner']['orientationX']?(_0xf3a9b4['_panner']['orientationX']['setValueAtTime'](_0xd22f68,Howler['ctx']['currentTime']),_0xf3a9b4['_panner']['orientationY']['setValueAtTime'](_0x4e620b,Howler['ctx']['currentTime']),_0xf3a9b4['_panner']['orientationZ']['setValueAtTime'](_0x126dda,Howler['ctx']['currentTime'])):_0xf3a9b4['_panner']['setOrientation'](_0xd22f68,_0x4e620b,_0x126dda)),_0x17431e['_emit']('orientation',_0xf3a9b4['_id']);
else return _0xf3a9b4['_orientation'];

}
}return _0x17431e;

},Howl['prototype']['pannerAttr']=function(){
var _0x1d78c1=arguments,_0x3fa1ae,_0x173fb1;
if(!this['_webAudio'])return this;
if(0x0===_0x1d78c1['length'])return this['_pannerAttr'];
if(0x1===_0x1d78c1['length']){
if('object'===typeof _0x1d78c1[0x0])_0x3fa1ae=_0x1d78c1[0x0],'undefined'===typeof _0x173fb1&&(_0x3fa1ae['pannerAttr']||(_0x3fa1ae['pannerAttr']={
'coneInnerAngle':_0x3fa1ae['coneInnerAngle'],'coneOuterAngle':_0x3fa1ae['coneOuterAngle'],'coneOuterGain':_0x3fa1ae['coneOuterGain'],'distanceModel':_0x3fa1ae['distanceModel'],'maxDistance':_0x3fa1ae['maxDistance'],'refDistance':_0x3fa1ae['refDistance'],'rolloffFactor':_0x3fa1ae['rolloffFactor'],'panningModel':_0x3fa1ae['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x3fa1ae['pannerAttr']['coneInnerAngle']?_0x3fa1ae['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x3fa1ae['pannerAttr']['coneOuterAngle']?_0x3fa1ae['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x3fa1ae['pannerAttr']['coneOuterGain']?_0x3fa1ae['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x3fa1ae['pannerAttr']['distanceModel']?_0x3fa1ae['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x3fa1ae['pannerAttr']['maxDistance']?_0x3fa1ae['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x3fa1ae['pannerAttr']['refDistance']?_0x3fa1ae['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x3fa1ae['pannerAttr']['rolloffFactor']?_0x3fa1ae['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x3fa1ae['pannerAttr']['panningModel']?_0x3fa1ae['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x1d78c1=this['_soundById'](parseInt(_0x1d78c1[0x0],0xa)))?_0x1d78c1['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x1d78c1['length']&&(_0x3fa1ae=_0x1d78c1[0x0],_0x173fb1=parseInt(_0x1d78c1[0x1],0xa));
_0x173fb1=this['_getSoundIds'](_0x173fb1);
for(var _0x12ff7d=0x0;
_0x12ff7d<_0x173fb1['length'];
_0x12ff7d++)if(_0x1d78c1=this['_soundById'](_0x173fb1[_0x12ff7d])){
var _0x59dfbb=_0x1d78c1['_pannerAttr'],_0x59dfbb={
'coneInnerAngle':'undefined'!==typeof _0x3fa1ae['coneInnerAngle']?_0x3fa1ae['coneInnerAngle']:_0x59dfbb['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x3fa1ae['coneOuterAngle']?_0x3fa1ae['coneOuterAngle']:_0x59dfbb['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x3fa1ae['coneOuterGain']?_0x3fa1ae['coneOuterGain']:_0x59dfbb['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x3fa1ae['distanceModel']?_0x3fa1ae['distanceModel']:_0x59dfbb['distanceModel'],'maxDistance':'undefined'!==typeof _0x3fa1ae['maxDistance']?_0x3fa1ae['maxDistance']:_0x59dfbb['maxDistance'],'refDistance':'undefined'!==typeof _0x3fa1ae['refDistance']?_0x3fa1ae['refDistance']:_0x59dfbb['refDistance'],'rolloffFactor':'undefined'!==typeof _0x3fa1ae['rolloffFactor']?_0x3fa1ae['rolloffFactor']:_0x59dfbb['rolloffFactor'],'panningModel':'undefined'!==typeof _0x3fa1ae['panningModel']?_0x3fa1ae['panningModel']:_0x59dfbb['panningModel']
},_0x4e46ce=_0x1d78c1['_panner'];
_0x4e46ce?(_0x4e46ce['coneInnerAngle']=_0x59dfbb['coneInnerAngle'],_0x4e46ce['coneOuterAngle']=_0x59dfbb['coneOuterAngle'],_0x4e46ce['coneOuterGain']=_0x59dfbb['coneOuterGain'],_0x4e46ce['distanceModel']=_0x59dfbb['distanceModel'],_0x4e46ce['maxDistance']=_0x59dfbb['maxDistance'],_0x4e46ce['refDistance']=_0x59dfbb['refDistance'],_0x4e46ce['rolloffFactor']=_0x59dfbb['rolloffFactor'],_0x4e46ce['panningModel']=_0x59dfbb['panningModel']):(_0x1d78c1['_pos']||(_0x1d78c1['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x2e0281(_0x1d78c1,'spatial'));

}return this;

};
var _0x569e01=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x488a6c=this['_parent'];
this['_orientation']=_0x488a6c['_orientation'],this['_stereo']=_0x488a6c['_stereo'],this['_pos']=_0x488a6c['_pos'],this['_pannerAttr']=_0x488a6c['_pannerAttr'],_0x569e01['call'](this),this['_stereo']?_0x488a6c['stereo'](this['_stereo']):this['_pos']&&_0x488a6c['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x4a2dea=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x15e202=this['_parent'];
return this['_orientation']=_0x15e202['_orientation'],this['_stereo']=_0x15e202['_stereo'],this['_pos']=_0x15e202['_pos'],this['_pannerAttr']=_0x15e202['_pannerAttr'],this['_stereo']?_0x15e202['stereo'](this['_stereo']):this['_pos']?_0x15e202['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x15e202['_refreshBuffer'](this)),_0x4a2dea['call'](this);

};
var _0x2e0281=function(_0x1a9ebe,_0x46ca56){
'spatial'===(_0x46ca56||'spatial')?(_0x1a9ebe['_panner']=Howler['ctx']['createPanner'](),_0x1a9ebe['_panner']['coneInnerAngle']=_0x1a9ebe['_pannerAttr']['coneInnerAngle'],_0x1a9ebe['_panner']['coneOuterAngle']=_0x1a9ebe['_pannerAttr']['coneOuterAngle'],_0x1a9ebe['_panner']['coneOuterGain']=_0x1a9ebe['_pannerAttr']['coneOuterGain'],_0x1a9ebe['_panner']['distanceModel']=_0x1a9ebe['_pannerAttr']['distanceModel'],_0x1a9ebe['_panner']['maxDistance']=_0x1a9ebe['_pannerAttr']['maxDistance'],_0x1a9ebe['_panner']['refDistance']=_0x1a9ebe['_pannerAttr']['refDistance'],_0x1a9ebe['_panner']['rolloffFactor']=_0x1a9ebe['_pannerAttr']['rolloffFactor'],_0x1a9ebe['_panner']['panningModel']=_0x1a9ebe['_pannerAttr']['panningModel'],'undefined'!==typeof _0x1a9ebe['_panner']['positionX']?(_0x1a9ebe['_panner']['positionX']['setValueAtTime'](_0x1a9ebe['_pos'][0x0],Howler['ctx']['currentTime']),_0x1a9ebe['_panner']['positionY']['setValueAtTime'](_0x1a9ebe['_pos'][0x1],Howler['ctx']['currentTime']),_0x1a9ebe['_panner']['positionZ']['setValueAtTime'](_0x1a9ebe['_pos'][0x2],Howler['ctx']['currentTime'])):_0x1a9ebe['_panner']['setPosition'](_0x1a9ebe['_pos'][0x0],_0x1a9ebe['_pos'][0x1],_0x1a9ebe['_pos'][0x2]),'undefined'!==typeof _0x1a9ebe['_panner']['orientationX']?(_0x1a9ebe['_panner']['orientationX']['setValueAtTime'](_0x1a9ebe['_orientation'][0x0],Howler['ctx']['currentTime']),_0x1a9ebe['_panner']['orientationY']['setValueAtTime'](_0x1a9ebe['_orientation'][0x1],Howler['ctx']['currentTime']),_0x1a9ebe['_panner']['orientationZ']['setValueAtTime'](_0x1a9ebe['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x1a9ebe['_panner']['setOrientation'](_0x1a9ebe['_orientation'][0x0],_0x1a9ebe['_orientation'][0x1],_0x1a9ebe['_orientation'][0x2])):(_0x1a9ebe['_panner']=Howler['ctx']['createStereoPanner'](),_0x1a9ebe['_panner']['pan']['setValueAtTime'](_0x1a9ebe['_stereo'],Howler['ctx']['currentTime'])),_0x1a9ebe['_panner']['connect'](_0x1a9ebe['_node']),_0x1a9ebe['_paused']||_0x1a9ebe['_parent']['pause'](_0x1a9ebe['_id'],!0x0)['play'](_0x1a9ebe['_id'],!0x0);

};

}()),!function(_0x277772,_0x33b5d6){
'object'==typeof exports&&'undefined'!=typeof module?_0x33b5d6():'function'==typeof define&&define['amd']?define(_0x33b5d6):_0x33b5d6();

}(0x0,function(){
function _0x221e6c(_0x806dc2){
var _0x2837f4=this['constructor'];
return this['then'](function(_0x59946a){
return _0x2837f4['resolve'](_0x806dc2())['then'](function(){
return _0x59946a;

});

},function(_0x1b0f17){
return _0x2837f4['resolve'](_0x806dc2())['then'](function(){
return _0x2837f4['reject'](_0x1b0f17);

});

});

}function _0x26bcb5(){

}function _0x32f3c6(_0x58891b){
if(!(this instanceof _0x32f3c6))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x58891b)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x2f9d4f(_0x58891b,this);

}function _0xe92c32(_0x1e0b6a,_0x1e6f93){
for(;
0x3===_0x1e0b6a['_state'];
)_0x1e0b6a=_0x1e0b6a['_value'];
0x0!==_0x1e0b6a['_state']?(_0x1e0b6a['_handled']=!0x0,_0x32f3c6['_immediateFn'](function(){
var _0x3a8b5f=0x1===_0x1e0b6a['_state']?_0x1e6f93['onFulfilled']:_0x1e6f93['onRejected'];
if(null!==_0x3a8b5f){
var _0x1611a4;
try{
_0x1611a4=_0x3a8b5f(_0x1e0b6a['_value']);

}catch(_0x57b069){
return void _0x2ff73d(_0x1e6f93['promise'],_0x57b069);

}_0x5cc977(_0x1e6f93['promise'],_0x1611a4);

}else(0x1===_0x1e0b6a['_state']?_0x5cc977:_0x2ff73d)(_0x1e6f93['promise'],_0x1e0b6a['_value']);

})):_0x1e0b6a['_deferreds']['push'](_0x1e6f93);

}function _0x5cc977(_0x412295,_0x5d54c4){
try{
if(_0x5d54c4===_0x412295)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x5d54c4&&('object'==typeof _0x5d54c4||'function'==typeof _0x5d54c4)){
var _0x5401ed=_0x5d54c4['then'];
if(_0x5d54c4 instanceof _0x32f3c6)return _0x412295['_state']=0x3,_0x412295['_value']=_0x5d54c4,void _0x52d955(_0x412295);
if('function'==typeof _0x5401ed)return void _0x2f9d4f(function(){
_0x5401ed['apply'](_0x5d54c4,arguments);

},_0x412295);

}_0x412295['_state']=0x1,_0x412295['_value']=_0x5d54c4,_0x52d955(_0x412295);

}catch(_0x3f0648){
_0x2ff73d(_0x412295,_0x3f0648);

}
}function _0x2ff73d(_0x154c6d,_0x278f0c){
_0x154c6d['_state']=0x2,_0x154c6d['_value']=_0x278f0c,_0x52d955(_0x154c6d);

}function _0x52d955(_0x4937b1){
0x2===_0x4937b1['_state']&&0x0===_0x4937b1['_deferreds']['length']&&_0x32f3c6['_immediateFn'](function(){
_0x4937b1['_handled']||_0x32f3c6['_unhandledRejectionFn'](_0x4937b1['_value']);

});
for(var _0x413b34=0x0,_0x2cd14d=_0x4937b1['_deferreds']['length'];
_0x2cd14d>_0x413b34;
_0x413b34++)_0xe92c32(_0x4937b1,_0x4937b1['_deferreds'][_0x413b34]);
_0x4937b1['_deferreds']=null;

}function _0x2f9d4f(_0x72fa5b,_0x4a6f21){
var _0x10ca49=!0x1;
try{
_0x72fa5b(function(_0x309529){
_0x10ca49||(_0x10ca49=!0x0,_0x5cc977(_0x4a6f21,_0x309529));

},function(_0x21a0a4){
_0x10ca49||(_0x10ca49=!0x0,_0x2ff73d(_0x4a6f21,_0x21a0a4));

});

}catch(_0x25d101){
_0x10ca49||(_0x10ca49=!0x0,_0x2ff73d(_0x4a6f21,_0x25d101));

}
}var _0x4a03b1=setTimeout;
_0x32f3c6['prototype']['catch']=function(_0x475570){
return this['then'](null,_0x475570);

},_0x32f3c6['prototype']['then']=function(_0x355ba1,_0x113602){
var _0x4a0652=new this['constructor'](_0x26bcb5);
return _0xe92c32(this,new function(_0x20e0a1,_0x552851,_0x12afd8){
this['onFulfilled']='function'==typeof _0x20e0a1?_0x20e0a1:null,this['onRejected']='function'==typeof _0x552851?_0x552851:null,this['promise']=_0x12afd8;

}(_0x355ba1,_0x113602,_0x4a0652)),_0x4a0652;

},_0x32f3c6['prototype']['finally']=_0x221e6c,_0x32f3c6['all']=function(_0x444593){
return new _0x32f3c6(function(_0x20c6e4,_0x9ab581){
function _0x49d613(_0x4c446d,_0x4c2cfe){
try{
if(_0x4c2cfe&&('object'==typeof _0x4c2cfe||'function'==typeof _0x4c2cfe)){
var _0x284197=_0x4c2cfe['then'];
if('function'==typeof _0x284197)return void _0x284197['call'](_0x4c2cfe,function(_0x559567){
_0x49d613(_0x4c446d,_0x559567);

},_0x9ab581);

}_0x2f54d6[_0x4c446d]=_0x4c2cfe,0x0==--_0x205c69&&_0x20c6e4(_0x2f54d6);

}catch(_0x1420a1){
_0x9ab581(_0x1420a1);

}
}if(!_0x444593||'undefined'==typeof _0x444593['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x2f54d6=Array['prototype']['slice']['call'](_0x444593);
if(0x0===_0x2f54d6['length'])return _0x20c6e4([]);
for(var _0x205c69=_0x2f54d6['length'],_0x142ccc=0x0;
_0x2f54d6['length']>_0x142ccc;
_0x142ccc++)_0x49d613(_0x142ccc,_0x2f54d6[_0x142ccc]);

});

},_0x32f3c6['resolve']=function(_0x1e4de3){
return _0x1e4de3&&'object'==typeof _0x1e4de3&&_0x1e4de3['constructor']===_0x32f3c6?_0x1e4de3:new _0x32f3c6(function(_0x31b70c){
_0x31b70c(_0x1e4de3);

});

},_0x32f3c6['reject']=function(_0x16f9f6){
return new _0x32f3c6(function(_0x418ddf,_0xf986b6){
_0xf986b6(_0x16f9f6);

});

},_0x32f3c6['race']=function(_0x3420aa){
return new _0x32f3c6(function(_0x42f2cd,_0x2da63e){
for(var _0x47c3c0=0x0,_0x10baae=_0x3420aa['length'];
_0x10baae>_0x47c3c0;
_0x47c3c0++)_0x3420aa[_0x47c3c0]['then'](_0x42f2cd,_0x2da63e);

});

},_0x32f3c6['_immediateFn']='function'==typeof setImmediate&&function(_0x5ee44b){
setImmediate(_0x5ee44b);

}||function(_0x51b3fa){
_0x4a03b1(_0x51b3fa,0x0);

},_0x32f3c6['_unhandledRejectionFn']=function(_0x37808a){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x37808a);

};
var _0x122fb9=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x122fb9?_0x122fb9['Promise']['prototype']['finally']||(_0x122fb9['Promise']['prototype']['finally']=_0x221e6c):_0x122fb9['Promise']=_0x32f3c6;

}),(function(){
function _0x238ce3(_0x1a1004,_0x290584){
document['addEventListener']?_0x1a1004['addEventListener']('scroll',_0x290584,!0x1):_0x1a1004['attachEvent']('scroll',_0x290584);

}function _0x5e1e54(_0x281e3f){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x281e3f)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x11475d(_0x21edcd,_0x4647f8){
_0x21edcd['a']['style']['cssText']='max-width:none;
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
font:'+_0x4647f8+';
';

}function _0x542057(_0x3ea9e3){
var _0x4c1706=_0x3ea9e3['a']['offsetWidth'],_0x925e39=_0x4c1706+0x64;
return _0x3ea9e3['f']['style']['width']=_0x925e39+'px',_0x3ea9e3['c']['scrollLeft']=_0x925e39,_0x3ea9e3['b']['scrollLeft']=_0x3ea9e3['b']['scrollWidth']+0x64,_0x3ea9e3['g']!==_0x4c1706?(_0x3ea9e3['g']=_0x4c1706,!0x0):!0x1;

}function _0x306e17(_0x54963a,_0x5a182a){
function _0x10e63f(){
var _0x4c2bf2=_0x80a1ea;
_0x542057(_0x4c2bf2)&&_0x4c2bf2['a']['parentNode']&&_0x5a182a(_0x4c2bf2['g']);

}var _0x80a1ea=_0x54963a;
_0x238ce3(_0x54963a['b'],_0x10e63f),_0x238ce3(_0x54963a['c'],_0x10e63f),_0x542057(_0x54963a);

}function _0x3b7fef(_0x740a41,_0x57ca26){
var _0x1e47cb=_0x57ca26||{

};
this['family']=_0x740a41,this['style']=_0x1e47cb['style']||'normal',this['weight']=_0x1e47cb['weight']||'normal',this['stretch']=_0x1e47cb['stretch']||'normal';

}function _0x4844f6(){
return null===_0x391834&&(_0x391834=!!document['fonts']),_0x391834;

}function _0x518e0f(){
if(null===_0x21101d){
var _0x394a03=document['createElement']('div');
try{
_0x394a03['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x5755a4){

}_0x21101d=''!==_0x394a03['style']['font'];

}return _0x21101d;

}function _0x55ac8f(_0x5bf65c,_0x58b7b8){
return[_0x5bf65c['style'],_0x5bf65c['weight'],_0x518e0f()?_0x5bf65c['stretch']:'','100px',_0x58b7b8]['join']('\x20');

}var _0x458092=null,_0x1200b7=null,_0x21101d=null,_0x391834=null;
_0x3b7fef['prototype']['load']=function(_0x25d9b2,_0x47c7e0){
var _0x49e854=this,_0xbceb0e=_0x25d9b2||'BESbswy',_0x3c53cb=0x0,_0x525bf3=_0x47c7e0||0xbb8,_0x4ba9bd=new Date()['getTime']();
return new Promise(function(_0x4ba0fa,_0x19beb7){
var _0x199df1;
if(_0x199df1=_0x4844f6())null===_0x1200b7&&(_0x4844f6()&&/Apple/['test'](window['navigator']['vendor'])?(_0x199df1=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x1200b7=!!_0x199df1&&0x25b>parseInt(_0x199df1[0x1],0xa)):_0x1200b7=!0x1),_0x199df1=!_0x1200b7;
if(_0x199df1){
_0x199df1=new Promise(function(_0xd2bcb3,_0xe30c95){
function _0x321550(){
new Date()['getTime']()-_0x4ba9bd>=_0x525bf3?_0xe30c95(Error(''+_0x525bf3+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x55ac8f(_0x49e854,'\x22'+_0x49e854['family']+'\x22'),_0xbceb0e)['then'](function(_0x44dbb3){
0x1<=_0x44dbb3['length']?_0xd2bcb3():setTimeout(_0x321550,0x19);

},_0xe30c95);

}_0x321550();

});
var _0xd47845=new Promise(function(_0x4a8083,_0x282806){
_0x3c53cb=setTimeout(function(){
_0x282806(Error(''+_0x525bf3+'ms\x20timeout\x20exceeded'));

},_0x525bf3);

});
Promise['race']([_0xd47845,_0x199df1])['then'](function(){
clearTimeout(_0x3c53cb),_0x4ba0fa(_0x49e854);

},_0x19beb7);

}else{
var _0x3f92ed=function(){
function _0x5b0df1(){
var _0x33b881;
if(_0x33b881=-0x1!=_0x159150&&-0x1!=_0x2417ba||-0x1!=_0x159150&&-0x1!=_0x1ba347||-0x1!=_0x2417ba&&-0x1!=_0x1ba347)(_0x33b881=_0x159150!=_0x2417ba&&_0x159150!=_0x1ba347&&_0x2417ba!=_0x1ba347)||(null===_0x458092&&(_0x33b881=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x458092=!!_0x33b881&&(0x218>parseInt(_0x33b881[0x1],0xa)||0x218===parseInt(_0x33b881[0x1],0xa)&&0xb>=parseInt(_0x33b881[0x2],0xa))),_0x33b881=_0x458092&&(_0x159150==_0x2f913d&&_0x2417ba==_0x2f913d&&_0x1ba347==_0x2f913d||_0x159150==_0x18df7d&&_0x2417ba==_0x18df7d&&_0x1ba347==_0x18df7d||_0x159150==_0x3ae068&&_0x2417ba==_0x3ae068&&_0x1ba347==_0x3ae068)),_0x33b881=!_0x33b881;
_0x33b881&&(_0x1d513f['parentNode']&&_0x1d513f['parentNode']['removeChild'](_0x1d513f),clearTimeout(_0x3c53cb),_0x4ba0fa(_0x49e854));

}function _0x47a50f(){
if(new Date()['getTime']()-_0x4ba9bd>=_0x525bf3)_0x1d513f['parentNode']&&_0x1d513f['parentNode']['removeChild'](_0x1d513f),_0x19beb7(Error(''+_0x525bf3+'ms\x20timeout\x20exceeded'));
else{
var _0x3ad419=document['hidden'];
if(!0x0===_0x3ad419||void 0x0===_0x3ad419)_0x159150=_0x4baee7['a']['offsetWidth'],_0x2417ba=_0x11ec8c['a']['offsetWidth'],_0x1ba347=_0x520b3e['a']['offsetWidth'],_0x5b0df1();
_0x3c53cb=setTimeout(_0x47a50f,0x32);

}
}var _0x4baee7=new _0x5e1e54(_0xbceb0e),_0x11ec8c=new _0x5e1e54(_0xbceb0e),_0x520b3e=new _0x5e1e54(_0xbceb0e),_0x159150=-0x1,_0x2417ba=-0x1,_0x1ba347=-0x1,_0x2f913d=-0x1,_0x18df7d=-0x1,_0x3ae068=-0x1,_0x1d513f=document['createElement']('div');
_0x1d513f['dir']='ltr',_0x11475d(_0x4baee7,_0x55ac8f(_0x49e854,'sans-serif')),_0x11475d(_0x11ec8c,_0x55ac8f(_0x49e854,'serif')),_0x11475d(_0x520b3e,_0x55ac8f(_0x49e854,'monospace')),_0x1d513f['appendChild'](_0x4baee7['a']),_0x1d513f['appendChild'](_0x11ec8c['a']),_0x1d513f['appendChild'](_0x520b3e['a']),document['body']['appendChild'](_0x1d513f),_0x2f913d=_0x4baee7['a']['offsetWidth'],_0x18df7d=_0x11ec8c['a']['offsetWidth'],_0x3ae068=_0x520b3e['a']['offsetWidth'],_0x47a50f(),_0x306e17(_0x4baee7,function(_0x4fdd27){
_0x159150=_0x4fdd27,_0x5b0df1();

}),_0x11475d(_0x4baee7,_0x55ac8f(_0x49e854,'\x22'+_0x49e854['family']+'\x22,sans-serif')),_0x306e17(_0x11ec8c,function(_0x29b4ab){
_0x2417ba=_0x29b4ab,_0x5b0df1();

}),_0x11475d(_0x11ec8c,_0x55ac8f(_0x49e854,'\x22'+_0x49e854['family']+'\x22,serif')),_0x306e17(_0x520b3e,function(_0x4788e0){
_0x1ba347=_0x4788e0,_0x5b0df1();

}),_0x11475d(_0x520b3e,_0x55ac8f(_0x49e854,'\x22'+_0x49e854['family']+'\x22,monospace'));

};
document['body']?_0x3f92ed():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x2f3607(){
document['removeEventListener']('DOMContentLoaded',_0x2f3607),_0x3f92ed();

}):document['attachEvent']('onreadystatechange',function _0x516524(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x516524),_0x3f92ed();

});

}
});

},'object'===typeof module?module['exports']=_0x3b7fef:(window['FontFaceObserver']=_0x3b7fef,window['FontFaceObserver']['prototype']['load']=_0x3b7fef['prototype']['load']);

}()),function(_0x4037dc){
var _0x249a3b=(function(){
var _0x3f3df9=!![];
return function(_0x5f2c7f,_0x3fee1b){
var _0x1f1797=_0x3f3df9?function(){
if(_0x3fee1b){
var _0x47ed3c=_0x3fee1b['apply'](_0x5f2c7f,arguments);
return _0x3fee1b=null,_0x47ed3c;

}
}:function(){

};
return _0x3f3df9=![],_0x1f1797;

};

}()),_0x3cf70d=_0x249a3b(this,function(){
var _0xa2a1d5;
try{
var _0x5009ba=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0xa2a1d5=_0x5009ba();

}catch(_0x55aef7){
_0xa2a1d5=window;

}var _0x4fec71=new RegExp('[uBVAQSGEOuGUURIQDYGApSqTPUiFCgEDKlGPLxMOxMQJJBhugOxwvYwOp]','g'),_0x293b79='ucdBn-VAfQactSorGEyOu.GmarUkUeRtjIQsDY.cGApSomqTPUiFCgEDKlGPLxMOxMQJJBhugOxwvYwOp'['replace'](_0x4fec71,'')['split'](';
'),_0x140e79,_0x278ccf,_0x549a85,_0x5bcd1d,_0x13de90=function(_0x3c7ab2,_0x4bc083,_0x48db98){
if(_0x3c7ab2['length']!=_0x4bc083)return![];
for(var _0x25c2b0=0x0;
_0x25c2b0<_0x4bc083;
_0x25c2b0++){
for(var _0x35c4fa=0x0;
_0x35c4fa<_0x48db98['length'];
_0x35c4fa+=0x2){
if(_0x25c2b0==_0x48db98[_0x35c4fa]&&_0x3c7ab2['charCodeAt'](_0x25c2b0)!=_0x48db98[_0x35c4fa+0x1])return![];

}
}return!![];

},_0x16fd7c=function(_0x546f97,_0x462569,_0x629f44){
return _0x13de90(_0x462569,_0x629f44,_0x546f97);

},_0x2b72e1=function(_0x4a8f92,_0x11eae0,_0x400c58){
return _0x16fd7c(_0x11eae0,_0x4a8f92,_0x400c58);

},_0x229b44=function(_0x27d65c,_0x18c4da,_0x1763ea){
return _0x2b72e1(_0x18c4da,_0x1763ea,_0x27d65c);

};
for(var _0x57fd17 in _0xa2a1d5){
if(_0x13de90(_0x57fd17,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x140e79=_0x57fd17;
break;

}
}for(var _0x494b92 in _0xa2a1d5[_0x140e79]){
if(_0x229b44(0x6,_0x494b92,[0x5,0x6e,0x0,0x64])){
_0x278ccf=_0x494b92;
break;

}
}for(var _0x540768 in _0xa2a1d5[_0x140e79]){
if(_0x2b72e1(_0x540768,[0x7,0x6e,0x0,0x6c],0x8)){
_0x549a85=_0x540768;
break;

}
}if(!('~'>_0x278ccf))for(var _0x39ff9a in _0xa2a1d5[_0x140e79][_0x549a85]){
if(_0x16fd7c([0x7,0x65,0x0,0x68],_0x39ff9a,0x8)){
_0x5bcd1d=_0x39ff9a;
break;

}
}if(!_0x140e79||!_0xa2a1d5[_0x140e79])return;
var _0x1b5eec=_0xa2a1d5[_0x140e79][_0x278ccf],_0x2a0368=!!_0xa2a1d5[_0x140e79][_0x549a85]&&_0xa2a1d5[_0x140e79][_0x549a85][_0x5bcd1d],_0x5f4b26=_0x1b5eec||_0x2a0368;
if(!_0x5f4b26)return;
var _0x689e89=![];
for(var _0x3b16f6=0x0;
_0x3b16f6<_0x293b79['length'];
_0x3b16f6++){
var _0x278ccf=_0x293b79[_0x3b16f6],_0x37fa18=_0x278ccf[0x0]===String['fromCharCode'](0x2e)?_0x278ccf['slice'](0x1):_0x278ccf,_0x1aa6e4=_0x5f4b26['length']-_0x37fa18['length'],_0x34a94e=_0x5f4b26['indexOf'](_0x37fa18,_0x1aa6e4),_0x9e5cac=_0x34a94e!==-0x1&&_0x34a94e===_0x1aa6e4;
_0x9e5cac&&((_0x5f4b26['length']==_0x278ccf['length']||_0x278ccf['indexOf']('.')===0x0)&&(_0x689e89=!![]));

}if(!_0x689e89){
var _0x5cdecc=new RegExp('[ESHDFKqEIPWvJxSiRSsLzCVx]','g'),_0x33452a='aEbSoHuDt:FblKankqEIPWvJxSiRSsLzCVx'['replace'](_0x5cdecc,'');
_0xa2a1d5[_0x140e79][_0x549a85]=_0x33452a;

}
});
_0x3cf70d(),Number['prototype']['map']=function(_0x526e52,_0x31641c,_0x20cff5,_0x3da175){
return _0x20cff5+(_0x3da175-_0x20cff5)*((this-_0x526e52)/(_0x31641c-_0x526e52));

},Number['prototype']['limit']=function(_0x51499f,_0x36c256){
return Math['min'](_0x36c256,Math['max'](_0x51499f,this));

},Number['prototype']['round']=function(_0x40cb){
return _0x40cb=Math['pow'](0xa,_0x40cb||0x0),Math['round'](this*_0x40cb)/_0x40cb;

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

},Array['prototype']['erase']=function(_0x2644a1){
for(var _0x13fe78=this['length'];
_0x13fe78--;
)this[_0x13fe78]===_0x2644a1&&this['splice'](_0x13fe78,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0x2701b5){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x45237a=Array['prototype']['slice']['call'](arguments,0x1),_0x2a100a=this,_0x80df75=function(){

},_0xa9e710=function(){
return _0x2a100a['apply'](this instanceof _0x80df75&&_0x2701b5?this:_0x2701b5,_0x45237a['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x80df75['prototype']=this['prototype'],_0xa9e710['prototype']=new _0x80df75(),_0xa9e710;

},_0x4037dc['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x4037dc,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x4037dc['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x252a4e){
return'#'==_0x252a4e['charAt'](0x0)?document['getElementById'](_0x252a4e['substr'](0x1)):document['getElementsByTagName'](_0x252a4e);

},'$new':function(_0x4721db){
return document['createElement'](_0x4721db);

},'copy':function(_0x2e42f8){
if(!_0x2e42f8||'object'!=typeof _0x2e42f8||_0x2e42f8 instanceof HTMLElement||_0x2e42f8 instanceof ig['Class'])return _0x2e42f8;
if(_0x2e42f8 instanceof Array){
for(var _0x5b16ad=[],_0x2aefcd=0x0,_0xdf7b73=_0x2e42f8['length'];
_0x2aefcd<_0xdf7b73;
_0x2aefcd++)_0x5b16ad[_0x2aefcd]=ig['copy'](_0x2e42f8[_0x2aefcd]);

}else{
for(_0x2aefcd in(_0x5b16ad={

},_0x2e42f8))_0x5b16ad[_0x2aefcd]=ig['copy'](_0x2e42f8[_0x2aefcd]);

}return _0x5b16ad;

},'merge':function(_0x5cce68,_0x316c4f){
for(var _0x4b08b6 in _0x316c4f){
var _0x345bda=_0x316c4f[_0x4b08b6];
if('object'!=typeof _0x345bda||_0x345bda instanceof HTMLElement||_0x345bda instanceof ig['Class']||null===_0x345bda)_0x5cce68[_0x4b08b6]=_0x345bda;
else{
if(!_0x5cce68[_0x4b08b6]||'object'!=typeof _0x5cce68[_0x4b08b6])_0x5cce68[_0x4b08b6]=_0x345bda instanceof Array?[]:{

};
ig['merge'](_0x5cce68[_0x4b08b6],_0x345bda);

}
}return _0x5cce68;

},'ksort':function(_0x3a4350){
if(!_0x3a4350||'object'!=typeof _0x3a4350)return[];
var _0x23e805=[],_0x5b80e6=[],_0x45216c;
for(_0x45216c in _0x3a4350)_0x23e805['push'](_0x45216c);
_0x23e805['sort']();
for(_0x45216c=0x0;
_0x45216c<_0x23e805['length'];
_0x45216c++)_0x5b80e6['push'](_0x3a4350[_0x23e805[_0x45216c]]);
return _0x5b80e6;

},'setVendorAttribute':function(_0x2265c9,_0x248f5f,_0x55e466){
var _0x44bcc3=_0x248f5f['charAt'](0x0)['toUpperCase']()+_0x248f5f['substr'](0x1);
_0x2265c9[_0x248f5f]='undefined'!==typeof _0x2265c9['imageSmoothingEnabled']?_0x2265c9['ms'+_0x44bcc3]=_0x2265c9['moz'+_0x44bcc3]=_0x2265c9['o'+_0x44bcc3]=_0x55e466:_0x2265c9['ms'+_0x44bcc3]=_0x2265c9['moz'+_0x44bcc3]=_0x2265c9['webkit'+_0x44bcc3]=_0x2265c9['o'+_0x44bcc3]=_0x55e466;

},'getVendorAttribute':function(_0x4c76f6,_0x4e2bed){
var _0x34e4b3=_0x4e2bed['charAt'](0x0)['toUpperCase']()+_0x4e2bed['substr'](0x1);
return'undefined'!==typeof _0x4c76f6['imageSmoothingEnabled']?_0x4c76f6[_0x4e2bed]||_0x4c76f6['ms'+_0x34e4b3]||_0x4c76f6['moz'+_0x34e4b3]||_0x4c76f6['o'+_0x34e4b3]:_0x4c76f6[_0x4e2bed]||_0x4c76f6['ms'+_0x34e4b3]||_0x4c76f6['moz'+_0x34e4b3]||_0x4c76f6['webkit'+_0x34e4b3]||_0x4c76f6['o'+_0x34e4b3];

},'normalizeVendorAttribute':function(_0x571ff8,_0x17ad43){
var _0x4e1a22=ig['getVendorAttribute'](_0x571ff8,_0x17ad43);
!_0x571ff8[_0x17ad43]&&_0x4e1a22&&(_0x571ff8[_0x17ad43]=_0x4e1a22);

},'getImagePixels':function(_0x286a37,_0x34c33a,_0x3ca08f,_0x42c77f,_0x2019c8){
var _0x28cb3f=ig['$new']('canvas');
_0x28cb3f['width']=_0x286a37['width'],_0x28cb3f['height']=_0x286a37['height'];
var _0x1bd001=_0x28cb3f['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x28cb3f,_0x1bd001);
var _0xb603cf=ig['getVendorAttribute'](_0x1bd001,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x1bd001,'getImageDataHD');
var _0x4548fa=_0x286a37['width']/_0xb603cf,_0x304fbc=_0x286a37['height']/_0xb603cf;
return _0x28cb3f['width']=Math['ceil'](_0x4548fa),_0x28cb3f['height']=Math['ceil'](_0x304fbc),_0x1bd001['drawImage'](_0x286a37,0x0,0x0,_0x4548fa,_0x304fbc),0x1===_0xb603cf?_0x1bd001['getImageData'](_0x34c33a,_0x3ca08f,_0x42c77f,_0x2019c8):_0x1bd001['getImageDataHD'](_0x34c33a,_0x3ca08f,_0x42c77f,_0x2019c8);

},'module':function(_0x3d3680){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x3d3680]&&ig['modules'][_0x3d3680]['body'])throw'Module\x20\x27'+_0x3d3680+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x3d3680,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x3d3680]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x15a56c){
ig['_current']['body']=_0x15a56c,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x20a44f){
ig['resources']['push'](_0x20a44f);

},'setNocache':function(_0x3dedcd){
ig['nocache']=_0x3dedcd?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x551b88,_0x20d9d4){
ig['modules'][_0x551b88]={
'name':_0x551b88,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x5b18fa=ig['prefix']+ig['lib']+_0x551b88['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x3a0826=ig['$new']('script');
_0x3a0826['type']='text/javascript',_0x3a0826['src']=_0x5b18fa,_0x3a0826['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x3a0826['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x551b88+'\x20at\x20'+_0x5b18fa+'\x20required\x20from\x20'+_0x20d9d4;

},ig['$']('head')[0x0]['appendChild'](_0x3a0826);

},'_execModules':function(){
for(var _0x111e08=!0x1,_0x24dd5a=0x0;
_0x24dd5a<ig['_loadQueue']['length'];
_0x24dd5a++){
for(var _0x5a4218=ig['_loadQueue'][_0x24dd5a],_0x1dd519=!0x0,_0x274644=0x0;
_0x274644<_0x5a4218['requires']['length'];
_0x274644++){
var _0x18cba3=_0x5a4218['requires'][_0x274644];
ig['modules'][_0x18cba3]?ig['modules'][_0x18cba3]['loaded']||(_0x1dd519=!0x1):(_0x1dd519=!0x1,ig['_loadScript'](_0x18cba3,_0x5a4218['name']));

}_0x1dd519&&_0x5a4218['body']&&(ig['_loadQueue']['splice'](_0x24dd5a,0x1),_0x5a4218['loaded']=!0x0,_0x5a4218['body'](),_0x111e08=!0x0,_0x24dd5a--);

}if(_0x111e08)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x111e08=[];
for(_0x24dd5a=0x0;
_0x24dd5a<ig['_loadQueue']['length'];
_0x24dd5a++){
_0x1dd519=[],_0x18cba3=ig['_loadQueue'][_0x24dd5a]['requires'];
for(_0x274644=0x0;
_0x274644<_0x18cba3['length'];
_0x274644++)_0x5a4218=ig['modules'][_0x18cba3[_0x274644]],(!_0x5a4218||!_0x5a4218['loaded'])&&_0x1dd519['push'](_0x18cba3[_0x274644]);
_0x111e08['push'](ig['_loadQueue'][_0x24dd5a]['name']+'\x20(requires:\x20'+_0x1dd519['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x111e08['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x4037dc['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x4037dc['innerWidth'],'height':_0x4037dc['innerHeight']
},ig['ua']['screen']={
'width':_0x4037dc['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x4037dc['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x4037dc||_0x4037dc['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x4037dc['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x4037dc,'requestAnimationFrame');
if(_0x4037dc['requestAnimationFrame']){
var _0x3f4a1b=0x1,_0x3b4f99={

};
_0x4037dc['ig']['setAnimation']=function(_0x6a09c0,_0x2f3e74){
var _0x1cb993=_0x3f4a1b++;
_0x3b4f99[_0x1cb993]=!0x0;
var _0x1f3478=function(){
_0x3b4f99[_0x1cb993]&&(_0x4037dc['requestAnimationFrame'](_0x1f3478,_0x2f3e74),_0x6a09c0());

};
return _0x4037dc['requestAnimationFrame'](_0x1f3478,_0x2f3e74),_0x1cb993;

},_0x4037dc['ig']['clearAnimation']=function(_0x11fb76){
delete _0x3b4f99[_0x11fb76];

};

}else _0x4037dc['ig']['setAnimation']=function(_0x40f2c3){
return _0x4037dc['setInterval'](_0x40f2c3,0x3e8/0x3c);

},_0x4037dc['ig']['clearAnimation']=function(_0xcf0da3){
_0x4037dc['clearInterval'](_0xcf0da3);

};
var _0x3aaa6a=!0x1,_0x45074b=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x5e7e42=0x0;
_0x4037dc['ig']['Class']=function(){

};
var _0x8eb031=function(_0x1c8ed6){
var _0x3db3b7=this['prototype'],_0xf0e78={

},_0x3809f3;
for(_0x3809f3 in _0x1c8ed6)'function'==typeof _0x1c8ed6[_0x3809f3]&&'function'==typeof _0x3db3b7[_0x3809f3]&&_0x45074b['test'](_0x1c8ed6[_0x3809f3])?(_0xf0e78[_0x3809f3]=_0x3db3b7[_0x3809f3],_0x3db3b7[_0x3809f3]=function(_0x2b94ee,_0x3b4c01){
return function(){
var _0x5855b4=this['parent'];
this['parent']=_0xf0e78[_0x2b94ee];
var _0x2c171c=_0x3b4c01['apply'](this,arguments);
return this['parent']=_0x5855b4,_0x2c171c;

};

}(_0x3809f3,_0x1c8ed6[_0x3809f3])):_0x3db3b7[_0x3809f3]=_0x1c8ed6[_0x3809f3];

};
_0x4037dc['ig']['Class']['extend']=function(_0x24438e){
function _0x5ce179(){
if(!_0x3aaa6a){
if(this['staticInstantiate']){
var _0xc33f85=this['staticInstantiate']['apply'](this,arguments);
if(_0xc33f85)return _0xc33f85;

}for(var _0x17bf89 in this)'object'==typeof this[_0x17bf89]&&(this[_0x17bf89]=ig['copy'](this[_0x17bf89]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x11e0d8=this['prototype'];
_0x3aaa6a=!0x0;
var _0x38b85c=new this();
_0x3aaa6a=!0x1;
for(var _0x45a94e in _0x24438e)_0x38b85c[_0x45a94e]='function'==typeof _0x24438e[_0x45a94e]&&'function'==typeof _0x11e0d8[_0x45a94e]&&_0x45074b['test'](_0x24438e[_0x45a94e])?function(_0x2394db,_0x163f76){
return function(){
var _0x2527c8=this['parent'];
this['parent']=_0x11e0d8[_0x2394db];
var _0x10f384=_0x163f76['apply'](this,arguments);
return this['parent']=_0x2527c8,_0x10f384;

};

}(_0x45a94e,_0x24438e[_0x45a94e]):_0x24438e[_0x45a94e];
return _0x5ce179['prototype']=_0x38b85c,_0x5ce179['prototype']['constructor']=_0x5ce179,_0x5ce179['extend']=_0x4037dc['ig']['Class']['extend'],_0x5ce179['inject']=_0x8eb031,_0x5ce179['classId']=_0x38b85c['classId']=++_0x5e7e42,_0x5ce179;

},_0x4037dc['ImpactMixin']&&ig['merge'](ig,_0x4037dc['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x44e119){
return ig['Image']['cache'][_0x44e119]||null;

},'init':function(_0x5255f1){
this['path']=_0x5255f1,this['load']();

},'load':function(_0x31a2a2){
this['loaded']?_0x31a2a2&&_0x31a2a2(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x31a2a2||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x2e8218){
var _0x1b4b78=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x1cc745=this['width']*_0x2e8218,_0x14c855=this['height']*_0x2e8218,_0xfe7067=ig['$new']('canvas');
_0xfe7067['width']=_0x1cc745,_0xfe7067['height']=_0x14c855;
for(var _0x26a7dd=_0xfe7067['getContext']('2d'),_0x29687f=_0x26a7dd['getImageData'](0x0,0x0,_0x1cc745,_0x14c855),_0x4df2d7=0x0;
_0x4df2d7<_0x14c855;
_0x4df2d7++)for(var _0x5ca481=0x0;
_0x5ca481<_0x1cc745;
_0x5ca481++){
var _0x3f4463=0x4*(Math['floor'](_0x4df2d7/_0x2e8218)*this['width']+Math['floor'](_0x5ca481/_0x2e8218)),_0x339166=0x4*(_0x4df2d7*_0x1cc745+_0x5ca481);
_0x29687f['data'][_0x339166]=_0x1b4b78['data'][_0x3f4463],_0x29687f['data'][_0x339166+0x1]=_0x1b4b78['data'][_0x3f4463+0x1],_0x29687f['data'][_0x339166+0x2]=_0x1b4b78['data'][_0x3f4463+0x2],_0x29687f['data'][_0x339166+0x3]=_0x1b4b78['data'][_0x3f4463+0x3];

}_0x26a7dd['putImageData'](_0x29687f,0x0,0x0),this['data']=_0xfe7067;

},'draw':function(_0x3c6fb7,_0x206bf4,_0x311ab3,_0x4af157,_0x34b60c,_0x3730f7){
if(this['loaded']){
var _0x1c96e6=ig['system']['scale'];
_0x34b60c=(_0x34b60c?_0x34b60c:this['width'])*_0x1c96e6,_0x3730f7=(_0x3730f7?_0x3730f7:this['height'])*_0x1c96e6,ig['system']['context']['drawImage'](this['data'],_0x311ab3?_0x311ab3*_0x1c96e6:0x0,_0x4af157?_0x4af157*_0x1c96e6:0x0,_0x34b60c,_0x3730f7,ig['system']['getDrawPos'](_0x3c6fb7),ig['system']['getDrawPos'](_0x206bf4),_0x34b60c,_0x3730f7),ig['Image']['drawCount']++;

}
},'drawTile':function(_0xf859f2,_0x5c8ca7,_0x12b831,_0x4435c8,_0x44b6f1,_0x4a27d5,_0x593f4e){
_0x44b6f1=_0x44b6f1?_0x44b6f1:_0x4435c8;
if(this['loaded']&&!(_0x4435c8>this['width']||_0x44b6f1>this['height'])){
var _0x3dbb9b=ig['system']['scale'],_0x4c3521=Math['floor'](_0x4435c8*_0x3dbb9b),_0x375a8f=Math['floor'](_0x44b6f1*_0x3dbb9b),_0x25aa86=_0x4a27d5?-0x1:0x1,_0x23e64c=_0x593f4e?-0x1:0x1;
if(_0x4a27d5||_0x593f4e)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x25aa86,_0x23e64c);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x12b831*_0x4435c8)%this['width']*_0x3dbb9b,Math['floor'](_0x12b831*_0x4435c8/this['width'])*_0x44b6f1*_0x3dbb9b,_0x4c3521,_0x375a8f,ig['system']['getDrawPos'](_0xf859f2)*_0x25aa86-(_0x4a27d5?_0x4c3521:0x0),ig['system']['getDrawPos'](_0x5c8ca7)*_0x23e64c-(_0x593f4e?_0x375a8f:0x0),_0x4c3521,_0x375a8f),(_0x4a27d5||_0x593f4e)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0xb472b3 in ig['Image']['cache'])ig['Image']['cache'][_0xb472b3]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x3049fc){
this['_loadMetrics'](this['data']),this['parent'](_0x3049fc);

},'widthForString':function(_0xf21874){
if(-0x1!==_0xf21874['indexOf']('\x0a')){
_0xf21874=_0xf21874['split']('\x0a');
for(var _0xf9a0da=0x0,_0x3bc6c6=0x0;
_0x3bc6c6<_0xf21874['length'];
_0x3bc6c6++)_0xf9a0da=Math['max'](_0xf9a0da,this['_widthForLine'](_0xf21874[_0x3bc6c6]));
return _0xf9a0da;

}return this['_widthForLine'](_0xf21874);

},'_widthForLine':function(_0x36d3b0){
for(var _0x2ac81f=0x0,_0x1c302f=0x0;
_0x1c302f<_0x36d3b0['length'];
_0x1c302f++)_0x2ac81f+=this['widthMap'][_0x36d3b0['charCodeAt'](_0x1c302f)-this['firstChar']]+this['letterSpacing'];
return _0x2ac81f;

},'heightForString':function(_0x5294aa){
return _0x5294aa['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x2c196f,_0x4792ae,_0x40bebd,_0x3b470a){
'string'!=typeof _0x2c196f&&(_0x2c196f=_0x2c196f['toString']());
if(-0x1!==_0x2c196f['indexOf']('\x0a')){
_0x2c196f=_0x2c196f['split']('\x0a');
for(var _0x4a6afe=this['height']+this['lineSpacing'],_0xdcb452=0x0;
_0xdcb452<_0x2c196f['length'];
_0xdcb452++)this['draw'](_0x2c196f[_0xdcb452],_0x4792ae,_0x40bebd+_0xdcb452*_0x4a6afe,_0x3b470a);

}else{
if(_0x3b470a==ig['Font']['ALIGN']['RIGHT']||_0x3b470a==ig['Font']['ALIGN']['CENTER'])_0xdcb452=this['_widthForLine'](_0x2c196f),_0x4792ae-=_0x3b470a==ig['Font']['ALIGN']['CENTER']?_0xdcb452/0x2:_0xdcb452;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0xdcb452=0x0;
_0xdcb452<_0x2c196f['length'];
_0xdcb452++)_0x3b470a=_0x2c196f['charCodeAt'](_0xdcb452),_0x4792ae+=this['_drawChar'](_0x3b470a-this['firstChar'],_0x4792ae,_0x40bebd);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x2c196f['length'];

}
},'_drawChar':function(_0x36d62e,_0x261a44,_0x2c304a){
if(!this['loaded']||0x0>_0x36d62e||_0x36d62e>=this['indices']['length'])return 0x0;
var _0x3185b5=ig['system']['scale'],_0x454f2e=this['widthMap'][_0x36d62e]*_0x3185b5,_0x917d7f=(this['height']-0x2)*_0x3185b5;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x36d62e]*_0x3185b5,0x0,_0x454f2e,_0x917d7f,ig['system']['getDrawPos'](_0x261a44),ig['system']['getDrawPos'](_0x2c304a),_0x454f2e,_0x917d7f),this['widthMap'][_0x36d62e]+this['letterSpacing'];

},'_loadMetrics':function(_0x22f0fb){
this['height']=_0x22f0fb['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0x29683f=ig['getImagePixels'](_0x22f0fb,0x0,_0x22f0fb['height']-0x1,_0x22f0fb['width'],0x1),_0x4b9043=0x0,_0x739f5b=0x0,_0x3d5028=0x0;
_0x3d5028<_0x22f0fb['width'];
_0x3d5028++){
var _0x464ecb=0x4*_0x3d5028+0x3;
0x7f<_0x29683f['data'][_0x464ecb]?_0x739f5b++:0x80>_0x29683f['data'][_0x464ecb]&&_0x739f5b&&(this['widthMap']['push'](_0x739f5b),this['indices']['push'](_0x3d5028-_0x739f5b),_0x4b9043++,_0x739f5b=0x0);

}this['widthMap']['push'](_0x739f5b),this['indices']['push'](_0x3d5028-_0x739f5b);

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
for(var _0x4db79c=new Audio(),_0x4302ae=0x0;
_0x4302ae<ig['Sound']['use']['length'];
_0x4302ae++){
var _0x50a8e3=ig['Sound']['use'][_0x4302ae];
if(_0x4db79c['canPlayType'](_0x50a8e3['mime'])){
this['format']=_0x50a8e3;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x215d50,_0x964d07,_0x6514b3){
var _0x10e252=ig['prefix']+_0x215d50['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x215d50]){
if(_0x964d07&&this['clips'][_0x215d50]['length']<ig['Sound']['channels'])for(_0x964d07=this['clips'][_0x215d50]['length'];
_0x964d07<ig['Sound']['channels'];
_0x964d07++){
var _0x19c409=new Audio(_0x10e252);
_0x19c409['load'](),this['clips'][_0x215d50]['push'](_0x19c409);

}return this['clips'][_0x215d50][0x0];

}var _0x243f36=new Audio(_0x10e252);
_0x6514b3&&(_0x243f36['addEventListener']('canplaythrough',function _0xe0e790(_0x4094f7){
_0x243f36['removeEventListener']('canplaythrough',_0xe0e790,!0x1),_0x6514b3(_0x215d50,!0x0,_0x4094f7);

},!0x1),_0x243f36['addEventListener']('error',function(_0x246e6b){
_0x6514b3(_0x215d50,!0x1,_0x246e6b);

},!0x1)),_0x243f36['preload']='auto',_0x243f36['load'](),this['clips'][_0x215d50]=[_0x243f36];
if(_0x964d07){
for(_0x964d07=0x1;
_0x964d07<ig['Sound']['channels'];
_0x964d07++)_0x19c409=new Audio(_0x10e252),_0x19c409['load'](),this['clips'][_0x215d50]['push'](_0x19c409);

}return _0x243f36;

},'get':function(_0x5dedb7){
_0x5dedb7=this['clips'][_0x5dedb7];
for(var _0x50b233=0x0,_0x1da5ef;
_0x1da5ef=_0x5dedb7[_0x50b233++];
)if(_0x1da5ef['paused']||_0x1da5ef['ended'])return _0x1da5ef['ended']&&(_0x1da5ef['currentTime']=0x0),_0x1da5ef;
return _0x5dedb7[0x0]['pause'](),_0x5dedb7[0x0]['currentTime']=0x0,_0x5dedb7[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x29f690,_0x70ae42){
if(ig['Sound']['enabled']){
var _0x1227f5=ig['soundManager']['load'](_0x29f690 instanceof ig['Sound']?_0x29f690['path']:_0x29f690,!0x1);
_0x1227f5['loop']=this['_loop'],_0x1227f5['volume']=this['_volume'],_0x1227f5['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x1227f5),_0x70ae42&&(this['namedTracks'][_0x70ae42]=_0x1227f5),this['currentTrack']||(this['currentTrack']=_0x1227f5);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x20d5b7){
if(_0x20d5b7&&this['namedTracks'][_0x20d5b7])_0x20d5b7=this['namedTracks'][_0x20d5b7],_0x20d5b7!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x20d5b7);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x3d5721){
this['_loop']=_0x3d5721;
for(var _0x290f9f in this['tracks'])this['tracks'][_0x290f9f]['loop']=_0x3d5721;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x9dc458){
this['_volume']=_0x9dc458['limit'](0x0,0x1);
for(var _0x104fb6 in this['tracks'])this['tracks'][_0x104fb6]['volume']=this['_volume'];

},'fadeOut':function(_0x1da35f){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x1da35f),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x2a1625=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x2a1625?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x2a1625;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x3990e5,_0x3ab042){
this['path']=_0x3990e5,this['multiChannel']=!0x1!==_0x3ab042,this['load']();

},'load':function(_0x1ab9ee){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x1ab9ee):ig['addResource'](this):_0x1ab9ee&&_0x1ab9ee(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x5274cf,_0x32709b){
this['gameClass']=_0x5274cf,this['resources']=_0x32709b,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x4e4026=0x0;
_0x4e4026<this['resources']['length'];
_0x4e4026++)this['_unloaded']['push'](this['resources'][_0x4e4026]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x23997e=0x0;
_0x23997e<this['resources']['length'];
_0x23997e++)this['loadResource'](this['resources'][_0x23997e]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x347b42){
_0x347b42['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x7d80a5,_0x1ef1a9){
if(_0x1ef1a9)this['_unloaded']['erase'](_0x7d80a5);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x7d80a5;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x5b59e1){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x5b59e1||0x0;

},'set':function(_0x59fbd2){
this['target']=_0x59fbd2||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x23f1c9=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x23f1c9;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x6984e3=Date['now']();
ig['Timer']['time']+=Math['min']((_0x6984e3-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x6984e3;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x5229e4,_0x339360,_0x1f641b,_0xe76baa,_0xa3ab02){
this['fps']=_0x339360,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x5229e4),this['resize'](_0x1f641b,_0xe76baa,_0xa3ab02),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x2be403,_0x48440a,_0x45abd1){
this['width']=_0x2be403,this['height']=_0x48440a,this['scale']=_0x45abd1||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x1c9581){
this['running']?this['newGameClass']=_0x1c9581:this['setGameNow'](_0x1c9581);

},'setGameNow':function(_0x429bee){
ig['game']=new _0x429bee(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x338ff2){
if('function'==typeof _0x338ff2['run'])this['delegate']=_0x338ff2,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']),this['running']=!0x0;

},'clear':function(_0x37e6ef){
this['context']['fillStyle']=_0x37e6ef,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x1ac783){
return Math['round'](_0x1ac783)*this['scale'];

},'SMOOTH':function(_0x279791){
return Math['round'](_0x279791*this['scale']);

},'SUBPIXEL':function(_0x27b90e){
return _0x27b90e*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x138a9c,_0x5b0467){
ig['setVendorAttribute'](_0x5b0467,'imageSmoothingEnabled',!0x1),_0x138a9c['style']['imageRendering']='-moz-crisp-edges',_0x138a9c['style']['imageRendering']='-o-crisp-edges',_0x138a9c['style']['imageRendering']='-webkit-optimize-contrast',_0x138a9c['style']['imageRendering']='crisp-edges',_0x138a9c['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x1ef467,_0x40f1b6){
ig['setVendorAttribute'](_0x40f1b6,'imageSmoothingEnabled',!0x0),_0x1ef467['style']['imageRendering']='',_0x1ef467['style']['msInterpolationMode']='';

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
var _0x263bf2=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x263bf2,!0x1),ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x263bf2,!0x1),ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1),ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none');

}
},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1);

},'mousewheel':function(_0x545d52){
var _0x269671=this['bindings'][0x0<(_0x545d52['wheelDelta']?_0x545d52['wheelDelta']:-0x1*_0x545d52['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x269671&&(this['actions'][_0x269671]=!0x0,this['presses'][_0x269671]=!0x0,this['delayedKeyup'][_0x269671]=!0x0,_0x545d52['stopPropagation'](),_0x545d52['preventDefault']());

},'mousemove':function(_0x31b573){
var _0x11ed9d=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x11ed9d=ig['system']['scale']*(_0x11ed9d/ ig['system']['realWidth']),_0x62850c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x62850c=ig['system']['canvas']['getBoundingClientRect']()),_0x31b573=_0x31b573['touches']?_0x31b573['touches'][0x0]:_0x31b573,this['mouse']['x']=(_0x31b573['clientX']-_0x62850c['left'])/_0x11ed9d,this['mouse']['y']=(_0x31b573['clientY']-_0x62850c['top'])/_0x11ed9d;

},'contextmenu':function(_0x4e603f){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x4e603f['stopPropagation'](),_0x4e603f['preventDefault']());

},'keydown':function(_0x49708b){
var _0x209dc3=_0x49708b['target']['tagName'];
if(!('INPUT'==_0x209dc3||'TEXTAREA'==_0x209dc3)){
if(_0x209dc3='keydown'==_0x49708b['type']?_0x49708b['keyCode']:0x2==_0x49708b['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x49708b['type']||'mousedown'==_0x49708b['type'])&&this['mousemove'](_0x49708b),_0x209dc3=this['bindings'][_0x209dc3])this['actions'][_0x209dc3]=!0x0,this['locks'][_0x209dc3]||(this['presses'][_0x209dc3]=!0x0,this['locks'][_0x209dc3]=!0x0),_0x49708b['stopPropagation'](),_0x49708b['preventDefault']();

}
},'keyup':function(_0x7bc339){
var _0x44732d=_0x7bc339['target']['tagName'];
if(!('INPUT'==_0x44732d||'TEXTAREA'==_0x44732d)){
if(_0x44732d=this['bindings']['keyup'==_0x7bc339['type']?_0x7bc339['keyCode']:0x2==_0x7bc339['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x44732d]=!0x0,_0x7bc339['stopPropagation'](),_0x7bc339['preventDefault']();

}
},'devicemotion':function(_0x24a35b){
this['accel']=_0x24a35b['accelerationIncludingGravity'];

},'bind':function(_0x1b0541,_0x176839){
0x0>_0x1b0541?this['initMouse']():0x0<_0x1b0541&&this['initKeyboard'](),this['bindings'][_0x1b0541]=_0x176839;

},'bindTouch':function(_0x371c0b,_0x522691){
var _0x5760d9=ig['$'](_0x371c0b),_0x340096=this;
_0x5760d9['addEventListener']('touchstart',function(_0x3f8316){
_0x340096['touchStart'](_0x3f8316,_0x522691);

},!0x1),_0x5760d9['addEventListener']('touchend',function(_0x5ee9e0){
_0x340096['touchEnd'](_0x5ee9e0,_0x522691);

},!0x1),_0x5760d9['addEventListener']('MSPointerDown',function(_0x4b16a0){
_0x340096['touchStart'](_0x4b16a0,_0x522691);

},!0x1),_0x5760d9['addEventListener']('MSPointerUp',function(_0x243461){
_0x340096['touchEnd'](_0x243461,_0x522691);

},!0x1);

},'unbind':function(_0x40b264){
this['delayedKeyup'][this['bindings'][_0x40b264]]=!0x0,this['bindings'][_0x40b264]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x41d1a4){
return this['actions'][_0x41d1a4];

},'pressed':function(_0x4c3bf1){
return this['presses'][_0x4c3bf1];

},'released':function(_0x1f56ef){
return!!this['delayedKeyup'][_0x1f56ef];

},'clearPressed':function(){
for(var _0x5986dd in this['delayedKeyup'])this['actions'][_0x5986dd]=!0x1,this['locks'][_0x5986dd]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x53e959,_0x18d9be){
return this['actions'][_0x18d9be]=!0x0,this['presses'][_0x18d9be]=!0x0,_0x53e959['stopPropagation'](),_0x53e959['preventDefault'](),!0x1;

},'touchEnd':function(_0x25af62,_0x470249){
return this['delayedKeyup'][_0x470249]=!0x0,_0x25af62['stopPropagation'](),_0x25af62['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x11a4f0,_0x1acb24,_0x260824,_0xbbd33d,_0x4bfd2b,_0x3dc6be,_0xd9042a){
ig['system']=new ig['System'](_0x11a4f0,_0x260824,_0xbbd33d,_0x4bfd2b,_0x3dc6be||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,ig['loader']=new(_0xd9042a||ig['Loader'])(_0x1acb24,ig['resources']),ig['loader']['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x35a6a3,_0x2005b3,_0x1af7f4){
this['width']=_0x2005b3,this['height']=_0x1af7f4,this['image']=new ig['Image'](_0x35a6a3);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x22e611,_0x39a580,_0x39c4c9,_0x413dc3){
this['sheet']=_0x22e611,this['pivot']={
'x':_0x22e611['width']/0x2,'y':_0x22e611['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x39a580,this['sequence']=_0x39c4c9,this['stop']=!!_0x413dc3,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x5a2c07){
this['timer']['set'](this['frameTime']*-_0x5a2c07-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0xd43e87=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0xd43e87/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0xd43e87%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x2f3dca,_0x47eeaa){
var _0x2d687=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x2f3dca>ig['system']['width']||_0x47eeaa>ig['system']['height']||(0x0>_0x2f3dca+_0x2d687||0x0>_0x47eeaa+_0x2d687)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x2f3dca,_0x47eeaa,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x2f3dca+this['pivot']['x']),ig['system']['getDrawPos'](_0x47eeaa+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x4a4824,_0x12969b,_0x51fef2){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x4a4824,this['pos']['y']=this['last']['y']=_0x12969b,ig['merge'](this,_0x51fef2);

},'reset':function(_0x1adad8,_0x475156,_0xaf6ffe){
var _0x3a5092=this['constructor']['prototype'];
this['pos']['x']=_0x1adad8,this['pos']['y']=_0x475156,this['last']['x']=_0x1adad8,this['last']['y']=_0x475156,this['vel']['x']=_0x3a5092['vel']['x'],this['vel']['y']=_0x3a5092['vel']['y'],this['accel']['x']=_0x3a5092['accel']['x'],this['accel']['y']=_0x3a5092['accel']['y'],this['health']=_0x3a5092['health'],this['_killed']=_0x3a5092['_killed'],this['standing']=_0x3a5092['standing'],this['type']=_0x3a5092['type'],this['checkAgainst']=_0x3a5092['checkAgainst'],this['collides']=_0x3a5092['collides'],ig['merge'](this,_0xaf6ffe);

},'addAnim':function(_0x38e0ff,_0x975925,_0x59cf78,_0x1ebd68){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x38e0ff+'\x20to.';
return _0x975925=new ig['Animation'](this['animSheet'],_0x975925,_0x59cf78,_0x1ebd68),this['anims'][_0x38e0ff]=_0x975925,this['currentAnim']||(this['currentAnim']=_0x975925),_0x975925;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x11f190=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x11f190),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x51a5ad,_0xbab91a,_0x25a30e,_0x411127){
return _0xbab91a?(_0x51a5ad+_0xbab91a*ig['system']['tick'])['limit'](-_0x411127,_0x411127):_0x25a30e?(_0xbab91a=_0x25a30e*ig['system']['tick'],0x0<_0x51a5ad-_0xbab91a?_0x51a5ad-_0xbab91a:0x0>_0x51a5ad+_0xbab91a?_0x51a5ad+_0xbab91a:0x0):_0x51a5ad['limit'](-_0x411127,_0x411127);

},'handleMovementTrace':function(_0x446ae7){
this['standing']=!0x1,_0x446ae7['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x446ae7['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x446ae7['collision']['slope']){
var _0x2f1849=_0x446ae7['collision']['slope'];
if(0x0<this['bounciness']){
var _0x3f4351=this['vel']['x']*_0x2f1849['nx']+this['vel']['y']*_0x2f1849['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x2f1849['nx']*_0x3f4351)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x2f1849['ny']*_0x3f4351)*this['bounciness'];

}else _0x3f4351=(this['vel']['x']*_0x2f1849['x']+this['vel']['y']*_0x2f1849['y'])/(_0x2f1849['x']*_0x2f1849['x']+_0x2f1849['y']*_0x2f1849['y']),this['vel']['x']=_0x2f1849['x']*_0x3f4351,this['vel']['y']=_0x2f1849['y']*_0x3f4351,_0x2f1849=Math['atan2'](_0x2f1849['x'],_0x2f1849['y']),_0x2f1849>this['slopeStanding']['min']&&_0x2f1849<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x446ae7['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x50daa1){
this['health']-=_0x50daa1,0x0>=this['health']&&this['kill']();

},'touches':function(_0x2deaa1){
return!(this['pos']['x']>=_0x2deaa1['pos']['x']+_0x2deaa1['size']['x']||this['pos']['x']+this['size']['x']<=_0x2deaa1['pos']['x']||this['pos']['y']>=_0x2deaa1['pos']['y']+_0x2deaa1['size']['y']||this['pos']['y']+this['size']['y']<=_0x2deaa1['pos']['y']);

},'distanceTo':function(_0x5e2487){
var _0x38acf2=this['pos']['x']+this['size']['x']/0x2-(_0x5e2487['pos']['x']+_0x5e2487['size']['x']/0x2);
return _0x5e2487=this['pos']['y']+this['size']['y']/0x2-(_0x5e2487['pos']['y']+_0x5e2487['size']['y']/0x2),Math['sqrt'](_0x38acf2*_0x38acf2+_0x5e2487*_0x5e2487);

},'angleTo':function(_0xb87c6a){
return Math['atan2'](_0xb87c6a['pos']['y']+_0xb87c6a['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0xb87c6a['pos']['x']+_0xb87c6a['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x1b7c59,_0x50cf74){
_0x1b7c59['checkAgainst']&_0x50cf74['type']&&_0x1b7c59['check'](_0x50cf74),_0x50cf74['checkAgainst']&_0x1b7c59['type']&&_0x50cf74['check'](_0x1b7c59),_0x1b7c59['collides']&&_0x50cf74['collides']&&_0x1b7c59['collides']+_0x50cf74['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x1b7c59,_0x50cf74);

},ig['Entity']['solveCollision']=function(_0x4b5b25,_0x23bedb){
var _0x26b97f=null;
if(_0x4b5b25['collides']==ig['Entity']['COLLIDES']['LITE']||_0x23bedb['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x26b97f=_0x4b5b25;
else{
if(_0x23bedb['collides']==ig['Entity']['COLLIDES']['LITE']||_0x4b5b25['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x26b97f=_0x23bedb;

}_0x4b5b25['last']['x']+_0x4b5b25['size']['x']>_0x23bedb['last']['x']&&_0x4b5b25['last']['x']<_0x23bedb['last']['x']+_0x23bedb['size']['x']?(_0x4b5b25['last']['y']<_0x23bedb['last']['y']?ig['Entity']['seperateOnYAxis'](_0x4b5b25,_0x23bedb,_0x26b97f):ig['Entity']['seperateOnYAxis'](_0x23bedb,_0x4b5b25,_0x26b97f),_0x4b5b25['collideWith'](_0x23bedb,'y'),_0x23bedb['collideWith'](_0x4b5b25,'y')):_0x4b5b25['last']['y']+_0x4b5b25['size']['y']>_0x23bedb['last']['y']&&_0x4b5b25['last']['y']<_0x23bedb['last']['y']+_0x23bedb['size']['y']&&(_0x4b5b25['last']['x']<_0x23bedb['last']['x']?ig['Entity']['seperateOnXAxis'](_0x4b5b25,_0x23bedb,_0x26b97f):ig['Entity']['seperateOnXAxis'](_0x23bedb,_0x4b5b25,_0x26b97f),_0x4b5b25['collideWith'](_0x23bedb,'x'),_0x23bedb['collideWith'](_0x4b5b25,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x1f3ec6,_0x145524,_0xb35bfa){
var _0x2716b6=_0x1f3ec6['pos']['x']+_0x1f3ec6['size']['x']-_0x145524['pos']['x'];
_0xb35bfa?(_0xb35bfa['vel']['x']=-_0xb35bfa['vel']['x']*_0xb35bfa['bounciness']+(_0x1f3ec6===_0xb35bfa?_0x145524:_0x1f3ec6)['vel']['x'],_0x145524=ig['game']['collisionMap']['trace'](_0xb35bfa['pos']['x'],_0xb35bfa['pos']['y'],_0xb35bfa==_0x1f3ec6?-_0x2716b6:_0x2716b6,0x0,_0xb35bfa['size']['x'],_0xb35bfa['size']['y']),_0xb35bfa['pos']['x']=_0x145524['pos']['x']):(_0xb35bfa=(_0x1f3ec6['vel']['x']-_0x145524['vel']['x'])/0x2,_0x1f3ec6['vel']['x']=-_0xb35bfa,_0x145524['vel']['x']=_0xb35bfa,_0xb35bfa=ig['game']['collisionMap']['trace'](_0x1f3ec6['pos']['x'],_0x1f3ec6['pos']['y'],-_0x2716b6/0x2,0x0,_0x1f3ec6['size']['x'],_0x1f3ec6['size']['y']),_0x1f3ec6['pos']['x']=Math['floor'](_0xb35bfa['pos']['x']),_0x1f3ec6=ig['game']['collisionMap']['trace'](_0x145524['pos']['x'],_0x145524['pos']['y'],_0x2716b6/0x2,0x0,_0x145524['size']['x'],_0x145524['size']['y']),_0x145524['pos']['x']=Math['ceil'](_0x1f3ec6['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x4498b2,_0x250b7,_0x4ac172){
var _0x5195cd=_0x4498b2['pos']['y']+_0x4498b2['size']['y']-_0x250b7['pos']['y'];
if(_0x4ac172){
_0x250b7=_0x4498b2===_0x4ac172?_0x250b7:_0x4498b2,_0x4ac172['vel']['y']=-_0x4ac172['vel']['y']*_0x4ac172['bounciness']+_0x250b7['vel']['y'];
var _0x3e9fe3=0x0;
_0x4ac172==_0x4498b2&&Math['abs'](_0x4ac172['vel']['y']-_0x250b7['vel']['y'])<_0x4ac172['minBounceVelocity']&&(_0x4ac172['standing']=!0x0,_0x3e9fe3=_0x250b7['vel']['x']*ig['system']['tick']),_0x4498b2=ig['game']['collisionMap']['trace'](_0x4ac172['pos']['x'],_0x4ac172['pos']['y'],_0x3e9fe3,_0x4ac172==_0x4498b2?-_0x5195cd:_0x5195cd,_0x4ac172['size']['x'],_0x4ac172['size']['y']),_0x4ac172['pos']['y']=_0x4498b2['pos']['y'],_0x4ac172['pos']['x']=_0x4498b2['pos']['x'];

}else ig['game']['gravity']&&(_0x250b7['standing']||0x0<_0x4498b2['vel']['y'])?(_0x4ac172=ig['game']['collisionMap']['trace'](_0x4498b2['pos']['x'],_0x4498b2['pos']['y'],0x0,-(_0x4498b2['pos']['y']+_0x4498b2['size']['y']-_0x250b7['pos']['y']),_0x4498b2['size']['x'],_0x4498b2['size']['y']),_0x4498b2['pos']['y']=_0x4ac172['pos']['y'],0x0<_0x4498b2['bounciness']&&_0x4498b2['vel']['y']>_0x4498b2['minBounceVelocity']?_0x4498b2['vel']['y']*=-_0x4498b2['bounciness']:(_0x4498b2['standing']=!0x0,_0x4498b2['vel']['y']=0x0)):(_0x4ac172=(_0x4498b2['vel']['y']-_0x250b7['vel']['y'])/0x2,_0x4498b2['vel']['y']=-_0x4ac172,_0x250b7['vel']['y']=_0x4ac172,_0x3e9fe3=_0x250b7['vel']['x']*ig['system']['tick'],_0x4ac172=ig['game']['collisionMap']['trace'](_0x4498b2['pos']['x'],_0x4498b2['pos']['y'],_0x3e9fe3,-_0x5195cd/0x2,_0x4498b2['size']['x'],_0x4498b2['size']['y']),_0x4498b2['pos']['y']=_0x4ac172['pos']['y'],_0x4498b2=ig['game']['collisionMap']['trace'](_0x250b7['pos']['x'],_0x250b7['pos']['y'],0x0,_0x5195cd/0x2,_0x250b7['size']['x'],_0x250b7['size']['y']),_0x250b7['pos']['y']=_0x4498b2['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x3100d2,_0x3b7611){
this['tilesize']=_0x3100d2,this['data']=_0x3b7611,this['height']=_0x3b7611['length'],this['width']=_0x3b7611[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x1ef884,_0x43047e){
var _0x43614f=Math['floor'](_0x1ef884/this['tilesize']),_0x555331=Math['floor'](_0x43047e/this['tilesize']);
return 0x0<=_0x43614f&&_0x43614f<this['width']&&0x0<=_0x555331&&_0x555331<this['height']?this['data'][_0x555331][_0x43614f]:0x0;

},'setTile':function(_0x57cea3,_0x2e17a8,_0x1ecb45){
_0x57cea3=Math['floor'](_0x57cea3/this['tilesize']),_0x2e17a8=Math['floor'](_0x2e17a8/this['tilesize']),0x0<=_0x57cea3&&_0x57cea3<this['width']&&0x0<=_0x2e17a8&&_0x2e17a8<this['height']&&(this['data'][_0x2e17a8][_0x57cea3]=_0x1ecb45);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x3b9bc1,_0x50a734,_0x49fad3){
this['parent'](_0x3b9bc1,_0x50a734),this['tiledef']=_0x49fad3||ig['CollisionMap']['defaultTileDef'];
for(var _0x421fb6 in this['tiledef'])_0x421fb6|0x0>this['lastSlope']&&(this['lastSlope']=_0x421fb6|0x0);

},'trace':function(_0x4073e8,_0x5ff62,_0x3daf19,_0x475f3d,_0x472184,_0x37095f){
var _0x47f465={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x4073e8,'y':_0x5ff62
},'tile':{
'x':0x0,'y':0x0
}
},_0x13b539=Math['ceil'](Math['max'](Math['abs'](_0x3daf19),Math['abs'](_0x475f3d))/this['tilesize']);
if(0x1<_0x13b539){
for(var _0x521723=_0x3daf19/_0x13b539,_0x40f8b7=_0x475f3d/_0x13b539,_0x38c8f6=0x0;
_0x38c8f6<_0x13b539&&(_0x521723||_0x40f8b7)&&!(this['_traceStep'](_0x47f465,_0x4073e8,_0x5ff62,_0x521723,_0x40f8b7,_0x472184,_0x37095f,_0x3daf19,_0x475f3d,_0x38c8f6),_0x4073e8=_0x47f465['pos']['x'],_0x5ff62=_0x47f465['pos']['y'],_0x47f465['collision']['x']&&(_0x3daf19=_0x521723=0x0),_0x47f465['collision']['y']&&(_0x475f3d=_0x40f8b7=0x0),_0x47f465['collision']['slope']);
_0x38c8f6++);

}else this['_traceStep'](_0x47f465,_0x4073e8,_0x5ff62,_0x3daf19,_0x475f3d,_0x472184,_0x37095f,_0x3daf19,_0x475f3d,0x0);
return _0x47f465;

},'_traceStep':function(_0x3fd1b4,_0x32be08,_0x43b6dc,_0x3de6ab,_0x271705,_0x223bee,_0x4ccc59,_0x5dd8bf,_0x2db270,_0x5a6a74){
_0x3fd1b4['pos']['x']+=_0x3de6ab,_0x3fd1b4['pos']['y']+=_0x271705;
var _0x440119=0x0;
if(_0x3de6ab){
var _0x1d0f94=0x0<_0x3de6ab?_0x223bee:0x0,_0x21dd7c=0x0>_0x3de6ab?this['tilesize']:0x0,_0x440119=Math['max'](Math['floor'](_0x43b6dc/this['tilesize']),0x0),_0x56fad7=Math['min'](Math['ceil']((_0x43b6dc+_0x4ccc59)/this['tilesize']),this['height']);
_0x3de6ab=Math['floor']((_0x3fd1b4['pos']['x']+_0x1d0f94)/this['tilesize']);
var _0x442e32=Math['floor']((_0x32be08+_0x1d0f94)/this['tilesize']);
if(0x0<_0x5a6a74||_0x3de6ab==_0x442e32||0x0>_0x442e32||_0x442e32>=this['width'])_0x442e32=-0x1;
if(0x0<=_0x3de6ab&&_0x3de6ab<this['width']){
for(var _0x2c05ff=_0x440119;
_0x2c05ff<_0x56fad7&&!(-0x1!=_0x442e32&&(_0x440119=this['data'][_0x2c05ff][_0x442e32],0x1<_0x440119&&_0x440119<=this['lastSlope']&&this['_checkTileDef'](_0x3fd1b4,_0x440119,_0x32be08,_0x43b6dc,_0x5dd8bf,_0x2db270,_0x223bee,_0x4ccc59,_0x442e32,_0x2c05ff)));
_0x2c05ff++)if(_0x440119=this['data'][_0x2c05ff][_0x3de6ab],0x1==_0x440119||_0x440119>this['lastSlope']||0x1<_0x440119&&this['_checkTileDef'](_0x3fd1b4,_0x440119,_0x32be08,_0x43b6dc,_0x5dd8bf,_0x2db270,_0x223bee,_0x4ccc59,_0x3de6ab,_0x2c05ff)){
if(0x1<_0x440119&&_0x440119<=this['lastSlope']&&_0x3fd1b4['collision']['slope'])break;
_0x3fd1b4['collision']['x']=!0x0,_0x3fd1b4['tile']['x']=_0x440119,_0x32be08=_0x3fd1b4['pos']['x']=_0x3de6ab*this['tilesize']-_0x1d0f94+_0x21dd7c,_0x5dd8bf=0x0;
break;

}
}
}if(_0x271705){
_0x1d0f94=0x0<_0x271705?_0x4ccc59:0x0,_0x271705=0x0>_0x271705?this['tilesize']:0x0,_0x440119=Math['max'](Math['floor'](_0x3fd1b4['pos']['x']/this['tilesize']),0x0),_0x21dd7c=Math['min'](Math['ceil']((_0x3fd1b4['pos']['x']+_0x223bee)/this['tilesize']),this['width']),_0x2c05ff=Math['floor']((_0x3fd1b4['pos']['y']+_0x1d0f94)/this['tilesize']),_0x56fad7=Math['floor']((_0x43b6dc+_0x1d0f94)/this['tilesize']);
if(0x0<_0x5a6a74||_0x2c05ff==_0x56fad7||0x0>_0x56fad7||_0x56fad7>=this['height'])_0x56fad7=-0x1;
if(0x0<=_0x2c05ff&&_0x2c05ff<this['height']){
for(_0x3de6ab=_0x440119;
_0x3de6ab<_0x21dd7c&&!(-0x1!=_0x56fad7&&(_0x440119=this['data'][_0x56fad7][_0x3de6ab],0x1<_0x440119&&_0x440119<=this['lastSlope']&&this['_checkTileDef'](_0x3fd1b4,_0x440119,_0x32be08,_0x43b6dc,_0x5dd8bf,_0x2db270,_0x223bee,_0x4ccc59,_0x3de6ab,_0x56fad7)));
_0x3de6ab++)if(_0x440119=this['data'][_0x2c05ff][_0x3de6ab],0x1==_0x440119||_0x440119>this['lastSlope']||0x1<_0x440119&&this['_checkTileDef'](_0x3fd1b4,_0x440119,_0x32be08,_0x43b6dc,_0x5dd8bf,_0x2db270,_0x223bee,_0x4ccc59,_0x3de6ab,_0x2c05ff)){
if(0x1<_0x440119&&_0x440119<=this['lastSlope']&&_0x3fd1b4['collision']['slope'])break;
_0x3fd1b4['collision']['y']=!0x0,_0x3fd1b4['tile']['y']=_0x440119,_0x3fd1b4['pos']['y']=_0x2c05ff*this['tilesize']-_0x1d0f94+_0x271705;
break;

}
}
}
},'_checkTileDef':function(_0x4e3b58,_0x51e796,_0x3c6000,_0x2b753c,_0x32e823,_0x49b4a0,_0x593267,_0x1ef998,_0x16c1e6,_0x2067f7){
var _0x45a5e8=this['tiledef'][_0x51e796];
if(!_0x45a5e8)return!0x1;
_0x51e796=(_0x45a5e8[0x2]-_0x45a5e8[0x0])*this['tilesize'];
var _0x37043d=(_0x45a5e8[0x3]-_0x45a5e8[0x1])*this['tilesize'],_0x1a449b=_0x45a5e8[0x4];
_0x593267=_0x3c6000+_0x32e823+(0x0>_0x37043d?_0x593267:0x0)-(_0x16c1e6+_0x45a5e8[0x0])*this['tilesize'],_0x1ef998=_0x2b753c+_0x49b4a0+(0x0<_0x51e796?_0x1ef998:0x0)-(_0x2067f7+_0x45a5e8[0x1])*this['tilesize'];
if(0x0<_0x51e796*_0x1ef998-_0x37043d*_0x593267){
if(0x0>_0x32e823*-_0x37043d+_0x49b4a0*_0x51e796)return _0x1a449b;
_0x16c1e6=Math['sqrt'](_0x51e796*_0x51e796+_0x37043d*_0x37043d),_0x2067f7=_0x37043d/_0x16c1e6,_0x16c1e6=-_0x51e796/_0x16c1e6;
var _0x1aee67=_0x593267*_0x2067f7+_0x1ef998*_0x16c1e6,_0x45a5e8=_0x2067f7*_0x1aee67,_0x1aee67=_0x16c1e6*_0x1aee67;
if(_0x45a5e8*_0x45a5e8+_0x1aee67*_0x1aee67>=_0x32e823*_0x32e823+_0x49b4a0*_0x49b4a0)return _0x1a449b||0.5>_0x51e796*(_0x1ef998-_0x49b4a0)-_0x37043d*(_0x593267-_0x32e823);
return _0x4e3b58['pos']['x']=_0x3c6000+_0x32e823-_0x45a5e8,_0x4e3b58['pos']['y']=_0x2b753c+_0x49b4a0-_0x1aee67,_0x4e3b58['collision']['slope']={
'x':_0x51e796,'y':_0x37043d,'nx':_0x2067f7,'ny':_0x16c1e6
},!0x0;

}return!0x1;

}
});
var _0x100b93=0x1/0x3,_0x288790=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x288790,!0x0],0x6:[0x0,_0x288790,0x1,_0x100b93,!0x0],0x7:[0x0,_0x100b93,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x288790,0x1,0x1,0x0,!0x0],0x2b:[_0x100b93,0x1,_0x288790,0x0,!0x0],0x36:[0x0,0x1,_0x100b93,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x100b93,!0x0],0x1c:[0x0,_0x100b93,0x1,_0x288790,!0x0],0x1d:[0x0,_0x288790,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x100b93,0x1,!0x0],0x2c:[_0x100b93,0x0,_0x288790,0x1,!0x0],0x37:[_0x288790,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x100b93,0x0,0x0,!0x0],0x11:[0x1,_0x288790,0x0,_0x100b93,!0x0],0x12:[0x1,0x1,0x0,_0x288790,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x100b93,0x1,0x0,0x0,!0x0],0x29:[_0x288790,0x1,_0x100b93,0x0,!0x0],0x34:[0x1,0x1,_0x288790,0x0,!0x0],0x26:[0x1,_0x288790,0x0,0x1,!0x0],0x27:[0x1,_0x100b93,0x0,_0x288790,!0x0],0x28:[0x1,0x0,0x0,_0x100b93,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x288790,0x1,!0x0],0x2a:[_0x288790,0x0,_0x100b93,0x1,!0x0],0x35:[_0x100b93,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x5b48f6,_0x32c7cc,_0x1c11f4,_0x3db9b2){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x5b48f6+_0x1c11f4,'y':_0x32c7cc+_0x3db9b2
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

},'init':function(_0x513158,_0x22969b,_0x417f63){
this['parent'](_0x513158,_0x22969b),this['setTileset'](_0x417f63);

},'setTileset':function(_0x33234c){
this['tilesetName']=_0x33234c instanceof ig['Image']?_0x33234c['path']:_0x33234c,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0xdc659f,_0x20f9df){
this['scroll']['x']=_0xdc659f/this['distance'],this['scroll']['y']=_0x20f9df/this['distance'];

},'preRenderMapToChunks':function(){
var _0x3d5af2=this['width']*this['tilesize']*ig['system']['scale'],_0x17ea44=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x3d5af2,_0x17ea44),this['chunkSize']);
var _0x418eb5=Math['ceil'](_0x3d5af2/this['chunkSize']),_0x3d64a8=Math['ceil'](_0x17ea44/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x5ab949=0x0;
_0x5ab949<_0x3d64a8;
_0x5ab949++){
this['preRenderedChunks'][_0x5ab949]=[];
for(var _0xea03be=0x0;
_0xea03be<_0x418eb5;
_0xea03be++)this['preRenderedChunks'][_0x5ab949][_0xea03be]=this['preRenderChunk'](_0xea03be,_0x5ab949,_0xea03be==_0x418eb5-0x1?_0x3d5af2-_0xea03be*this['chunkSize']:this['chunkSize'],_0x5ab949==_0x3d64a8-0x1?_0x17ea44-_0x5ab949*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x3024c3,_0x2dca57,_0x4d5fe5,_0x44b67e){
var _0x246fb7=_0x4d5fe5/this['tilesize']/ ig['system']['scale']+0x1,_0x25cf40=_0x44b67e/this['tilesize']/ ig['system']['scale']+0x1,_0x176099=_0x3024c3*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x479119=_0x2dca57*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x3024c3=Math['floor'](_0x3024c3*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0x2dca57=Math['floor'](_0x2dca57*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x3b9ba2=ig['$new']('canvas');
_0x3b9ba2['width']=_0x4d5fe5,_0x3b9ba2['height']=_0x44b67e,_0x3b9ba2['retinaResolutionEnabled']=!0x1,_0x44b67e=_0x3b9ba2['getContext']('2d'),ig['System']['scaleMode'](_0x3b9ba2,_0x44b67e),_0x4d5fe5=ig['system']['context'],ig['system']['context']=_0x44b67e;
for(_0x44b67e=0x0;
_0x44b67e<_0x246fb7;
_0x44b67e++)for(var _0xe93ff3=0x0;
_0xe93ff3<_0x25cf40;
_0xe93ff3++)if(_0x44b67e+_0x3024c3<this['width']&&_0xe93ff3+_0x2dca57<this['height']){
var _0x2b4cab=this['data'][_0xe93ff3+_0x2dca57][_0x44b67e+_0x3024c3];
_0x2b4cab&&this['tiles']['drawTile'](_0x44b67e*this['tilesize']-_0x176099,_0xe93ff3*this['tilesize']-_0x479119,_0x2b4cab-0x1,this['tilesize']);

}return ig['system']['context']=_0x4d5fe5,_0x3b9ba2;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x1b0bc3=ig['system']['getDrawPos'](this['scroll']['x']),_0x138abb=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x1c795c=this['width']*this['tilesize']*ig['system']['scale'],_0x1b0bc3=(_0x1b0bc3%_0x1c795c+_0x1c795c)%_0x1c795c,_0x1c795c=this['height']*this['tilesize']*ig['system']['scale'],_0x138abb=(_0x138abb%_0x1c795c+_0x1c795c)%_0x1c795c;
var _0x1c795c=Math['max'](Math['floor'](_0x1b0bc3/this['chunkSize']),0x0),_0x290c27=Math['max'](Math['floor'](_0x138abb/this['chunkSize']),0x0),_0xbc7e5d=Math['ceil']((_0x1b0bc3+ig['system']['realWidth'])/this['chunkSize']),_0x6089a=Math['ceil']((_0x138abb+ig['system']['realHeight'])/this['chunkSize']),_0x2d91ce=this['preRenderedChunks'][0x0]['length'],_0x18d6de=this['preRenderedChunks']['length'];
this['repeat']||(_0xbc7e5d=Math['min'](_0xbc7e5d,_0x2d91ce),_0x6089a=Math['min'](_0x6089a,_0x18d6de));
for(var _0x31a76c=0x0;
_0x290c27<_0x6089a;
_0x290c27++){
for(var _0x35ce7b=0x0,_0x2d5b28=_0x1c795c;
_0x2d5b28<_0xbc7e5d;
_0x2d5b28++){
var _0x1f974b=this['preRenderedChunks'][_0x290c27%_0x18d6de][_0x2d5b28%_0x2d91ce],_0x1aba36=-_0x1b0bc3+_0x2d5b28*this['chunkSize']-_0x35ce7b,_0x395124=-_0x138abb+_0x290c27*this['chunkSize']-_0x31a76c;
ig['system']['context']['drawImage'](_0x1f974b,_0x1aba36,_0x395124),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x1aba36,_0x395124,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x1f974b['width']<this['chunkSize']&&_0x1aba36+_0x1f974b['width']<ig['system']['realWidth']&&(_0x35ce7b+=this['chunkSize']-_0x1f974b['width'],_0xbc7e5d++);

}this['repeat']&&_0x1f974b['height']<this['chunkSize']&&_0x395124+_0x1f974b['height']<ig['system']['realHeight']&&(_0x31a76c+=this['chunkSize']-_0x1f974b['height'],_0x6089a++);

}
},'drawTiled':function(){
for(var _0x2f1179=0x0,_0x52606c=null,_0x121b36=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x1da4d3=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x922802=this['scroll']['x']%this['tilesize'],_0x2f2f97=this['scroll']['y']%this['tilesize'],_0x5491b3=-_0x922802-this['tilesize'],_0x922802=ig['system']['width']+this['tilesize']-_0x922802,_0x3c0b55=ig['system']['height']+this['tilesize']-_0x2f2f97,_0x42a510=-0x1,_0x2f2f97=-_0x2f2f97-this['tilesize'];
_0x2f2f97<_0x3c0b55;
_0x42a510++,_0x2f2f97+=this['tilesize']){
var _0x13f3f8=_0x42a510+_0x1da4d3;
if(_0x13f3f8>=this['height']||0x0>_0x13f3f8){
if(!this['repeat'])continue;
_0x13f3f8=(_0x13f3f8%this['height']+this['height'])%this['height'];

}for(var _0x213e3d=-0x1,_0x2d4c6a=_0x5491b3;
_0x2d4c6a<_0x922802;
_0x213e3d++,_0x2d4c6a+=this['tilesize']){
_0x2f1179=_0x213e3d+_0x121b36;
if(_0x2f1179>=this['width']||0x0>_0x2f1179){
if(!this['repeat'])continue;
_0x2f1179=(_0x2f1179%this['width']+this['width'])%this['width'];

}if(_0x2f1179=this['data'][_0x13f3f8][_0x2f1179])(_0x52606c=this['anims'][_0x2f1179-0x1])?_0x52606c['draw'](_0x2d4c6a,_0x2f2f97):this['tiles']['drawTile'](_0x2d4c6a,_0x2f2f97,_0x2f1179-0x1,this['tilesize']);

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

},'loadLevel':function(_0x5d7e1e){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x405f3a=0x0;
_0x405f3a<_0x5d7e1e['entities']['length'];
_0x405f3a++){
var _0x1daf2e=_0x5d7e1e['entities'][_0x405f3a];
this['spawnEntity'](_0x1daf2e['type'],_0x1daf2e['x'],_0x1daf2e['y'],_0x1daf2e['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x405f3a=0x0;
_0x405f3a<_0x5d7e1e['layer']['length'];
_0x405f3a++)if(_0x1daf2e=_0x5d7e1e['layer'][_0x405f3a],'collision'==_0x1daf2e['name'])this['collisionMap']=new ig['CollisionMap'](_0x1daf2e['tilesize'],_0x1daf2e['data']);
else{
var _0x4be0bf=new ig['BackgroundMap'](_0x1daf2e['tilesize'],_0x1daf2e['data'],_0x1daf2e['tilesetName']);
_0x4be0bf['anims']=this['backgroundAnims'][_0x1daf2e['tilesetName']]||{

},_0x4be0bf['repeat']=_0x1daf2e['repeat'],_0x4be0bf['distance']=_0x1daf2e['distance'],_0x4be0bf['foreground']=!!_0x1daf2e['foreground'],_0x4be0bf['preRender']=!!_0x1daf2e['preRender'],_0x4be0bf['name']=_0x1daf2e['name'],this['backgroundMaps']['push'](_0x4be0bf);

}for(_0x405f3a=0x0;
_0x405f3a<this['entities']['length'];
_0x405f3a++)this['entities'][_0x405f3a]['ready']();

},'loadLevelDeferred':function(_0x48bc41){
this['_levelToLoad']=_0x48bc41;

},'getMapByName':function(_0x411d49){
if('collision'==_0x411d49)return this['collisionMap'];
for(var _0x56dd3e=0x0;
_0x56dd3e<this['backgroundMaps']['length'];
_0x56dd3e++)if(this['backgroundMaps'][_0x56dd3e]['name']==_0x411d49)return this['backgroundMaps'][_0x56dd3e];
return null;

},'getEntityByName':function(_0x48e30f){
return this['namedEntities'][_0x48e30f];

},'getEntitiesByType':function(_0x229a96){
_0x229a96='string'===typeof _0x229a96?ig['global'][_0x229a96]:_0x229a96;
for(var _0x2a556e=[],_0x459ed7=0x0;
_0x459ed7<this['entities']['length'];
_0x459ed7++){
var _0x3fb3b9=this['entities'][_0x459ed7];
_0x3fb3b9 instanceof _0x229a96&&!_0x3fb3b9['_killed']&&_0x2a556e['push'](_0x3fb3b9);

}return _0x2a556e;

},'spawnEntity':function(_0x911758,_0x2c960a,_0x586b76,_0x23e781){
var _0x32778f='string'===typeof _0x911758?ig['global'][_0x911758]:_0x911758;
if(!_0x32778f)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x911758;
return _0x911758=new _0x32778f(_0x2c960a,_0x586b76,_0x23e781||{

}),this['entities']['push'](_0x911758),_0x911758['name']&&(this['namedEntities'][_0x911758['name']]=_0x911758),_0x911758;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x31c0ff){
_0x31c0ff['name']&&delete this['namedEntities'][_0x31c0ff['name']],_0x31c0ff['_killed']=!0x0,_0x31c0ff['type']=ig['Entity']['TYPE']['NONE'],_0x31c0ff['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x31c0ff['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x31c0ff);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x5589de=0x0;
_0x5589de<this['_deferredKill']['length'];
_0x5589de++)this['_deferredKill'][_0x5589de]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x5589de]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x856a5b in this['backgroundAnims']){
var _0x5589de=this['backgroundAnims'][_0x856a5b],_0x527915;
for(_0x527915 in _0x5589de)_0x5589de[_0x527915]['update']();

}
},'updateEntities':function(){
for(var _0x5518ce=0x0;
_0x5518ce<this['entities']['length'];
_0x5518ce++){
var _0x10f2e7=this['entities'][_0x5518ce];
_0x10f2e7['_killed']||_0x10f2e7['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x1d1fe7;
for(_0x1d1fe7=0x0;
_0x1d1fe7<this['backgroundMaps']['length'];
_0x1d1fe7++){
var _0x65fd8f=this['backgroundMaps'][_0x1d1fe7];
if(_0x65fd8f['foreground'])break;
_0x65fd8f['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x65fd8f['draw']();

}this['drawEntities']();
for(_0x1d1fe7;
_0x1d1fe7<this['backgroundMaps']['length'];
_0x1d1fe7++)_0x65fd8f=this['backgroundMaps'][_0x1d1fe7],_0x65fd8f['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x65fd8f['draw']();

},'drawEntities':function(){
for(var _0x4c68e1=0x0;
_0x4c68e1<this['entities']['length'];
_0x4c68e1++)this['entities'][_0x4c68e1]['draw']();

},'checkEntities':function(){
for(var _0x232e42={

},_0x46c0ec=0x0;
_0x46c0ec<this['entities']['length'];
_0x46c0ec++){
var _0x50319a=this['entities'][_0x46c0ec];
if(!(_0x50319a['type']==ig['Entity']['TYPE']['NONE']&&_0x50319a['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x50319a['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x2b7908={

},_0x25ebdc=Math['floor'](_0x50319a['pos']['y']/this['cellSize']),_0xc815a9=Math['floor']((_0x50319a['pos']['x']+_0x50319a['size']['x'])/this['cellSize'])+0x1,_0x1a3bfc=Math['floor']((_0x50319a['pos']['y']+_0x50319a['size']['y'])/this['cellSize'])+0x1,_0x295448=Math['floor'](_0x50319a['pos']['x']/this['cellSize']);
_0x295448<_0xc815a9;
_0x295448++)for(var _0x49ed56=_0x25ebdc;
_0x49ed56<_0x1a3bfc;
_0x49ed56++)if(_0x232e42[_0x295448]){
if(_0x232e42[_0x295448][_0x49ed56]){
for(var _0x3a360c=_0x232e42[_0x295448][_0x49ed56],_0x233736=0x0;
_0x233736<_0x3a360c['length'];
_0x233736++)_0x50319a['touches'](_0x3a360c[_0x233736])&&!_0x2b7908[_0x3a360c[_0x233736]['id']]&&(_0x2b7908[_0x3a360c[_0x233736]['id']]=!0x0,ig['Entity']['checkPair'](_0x50319a,_0x3a360c[_0x233736]));
_0x3a360c['push'](_0x50319a);

}else _0x232e42[_0x295448][_0x49ed56]=[_0x50319a];

}else _0x232e42[_0x295448]={

},_0x232e42[_0x295448][_0x49ed56]=[_0x50319a];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x4212a1,_0x175d73){
return _0x4212a1['zIndex']-_0x175d73['zIndex'];

},'POS_X':function(_0x3e9e34,_0x1d8ee6){
return _0x3e9e34['pos']['x']+_0x3e9e34['size']['x']-(_0x1d8ee6['pos']['x']+_0x1d8ee6['size']['x']);

},'POS_Y':function(_0x4c8391,_0x3479a3){
return _0x4c8391['pos']['y']+_0x4c8391['size']['y']-(_0x3479a3['pos']['y']+_0x3479a3['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['defines'](function(){
ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['mobile'];

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0xc0dd99,_0x4804d5){
_0x4804d5['imageSmoothingEnabled']=_0x4804d5['msImageSmoothingEnabled']=_0x4804d5['mozImageSmoothingEnabled']=_0x4804d5['oImageSmoothingEnabled']=!0x1,_0xc0dd99['style']['imageRendering']='-moz-crisp-edges',_0xc0dd99['style']['imageRendering']='-o-crisp-edges',_0xc0dd99['style']['imageRendering']='-webkit-optimize-contrast',_0xc0dd99['style']['imageRendering']='crisp-edges',_0xc0dd99['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x530e2f,_0x1fe36c){
_0x1fe36c['imageSmoothingEnabled']=_0x1fe36c['msImageSmoothingEnabled']=_0x1fe36c['mozImageSmoothingEnabled']=_0x1fe36c['oImageSmoothingEnabled']=!0x0,_0x530e2f['style']['imageRendering']='',_0x530e2f['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x5c3089=!0x1;
try{
_0x5c3089=window['self']!==window['top'],!0x1===_0x5c3089&&(_0x5c3089=0x0<window['frames']['length']);

}catch(_0x42b447){
_0x5c3089=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x1bea0a){
var _0x8c065b=_0x1bea0a['target']['tagName'];
if(!('INPUT'==_0x8c065b||'TEXTAREA'==_0x8c065b)){
if(_0x8c065b='keydown'==_0x1bea0a['type']?_0x1bea0a['keyCode']:0x2==_0x1bea0a['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x5c3089&&0x0>_0x8c065b&&window['focus'](),('touchstart'==_0x1bea0a['type']||'mousedown'==_0x1bea0a['type'])&&this['mousemove'](_0x1bea0a),_0x8c065b=this['bindings'][_0x8c065b])this['actions'][_0x8c065b]=!0x0,this['locks'][_0x8c065b]||(this['presses'][_0x8c065b]=!0x0,this['locks'][_0x8c065b]=!0x0),_0x1bea0a['stopPropagation'](),_0x1bea0a['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x282343){
var _0x481c51=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x43e62d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x43e62d=ig['system']['canvas']['getBoundingClientRect']()),_0x282343=_0x282343['touches']?_0x282343['touches'][0x0]:_0x282343,this['mouse']['x']=(_0x282343['clientX']-_0x43e62d['left'])/_0x481c51,this['mouse']['y']=(_0x282343['clientY']-_0x43e62d['top'])/_0x481c51;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4a1644){

}
},'keyup':function(_0x409e81){
var _0x372f6b=_0x409e81['target']['tagName'];
if(!('INPUT'==_0x372f6b||'TEXTAREA'==_0x372f6b)){
if(_0x372f6b=this['bindings']['keyup'==_0x409e81['type']?_0x409e81['keyCode']:0x2==_0x409e81['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x372f6b]=!0x0,_0x409e81['stopPropagation'](),_0x409e81['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0xb9358d){

}
}
}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'fredoka-one-regular','source':'media/fonts/fredoka-one-regular'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x26ed36=document['createElement']('style');
_0x26ed36['type']='text/css';
for(var _0x16a7b9='',_0x11aa84=0x0;
_0x11aa84<this['fonts']['length'];
_0x11aa84++)var _0x1f9865=this['fonts'][_0x11aa84],_0x16a7b9=_0x16a7b9+('@font-face\x20{
font-family:\x20\x27'+_0x1f9865['name']+'\x27;
src:\x20url(\x27'+_0x1f9865['source']+'.eot\x27);
src:\x20url(\x27'+_0x1f9865['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x1f9865['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x1f9865['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x1f9865['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x1f9865['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x26ed36['appendChild'](document['createTextNode'](_0x16a7b9)),document['head']['appendChild'](_0x26ed36);

}
},'isValid':function(){
for(var _0x225995=0x0;
_0x225995<this['fonts']['length'];
_0x225995++)if(!this['_isValidName'](this['fonts'][_0x225995]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x2dc8cd){
return-0x1==_0x2dc8cd['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x32bfcd,_0x1d9644){
this['onload']=_0x32bfcd,this['onerror']=_0x1d9644;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x2d6c56=[],_0x3afe2f=0x0;
_0x3afe2f<this['fontInfo']['fonts']['length'];
_0x3afe2f++){
var _0x2d1fd0=new FontFaceObserver(this['fontInfo']['fonts'][_0x3afe2f]['name']);
_0x2d6c56['push'](_0x2d1fd0['load']());

}Promise['all'](_0x2d6c56)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x4ca479,_0x352574,_0x3bce08,_0x302842){
if(this['JQUERYAVAILABLE'])_0x4ca479['on'](_0x352574,_0x3bce08);
else _0x4ca479['addEventListener'](_0x352574,_0x3bce08,_0x302842);

},'create':function(_0x3365a4){
return this['JQUERYAVAILABLE']?$('<'+_0x3365a4+'>'):ig['$new'](_0x3365a4);

},'getElementByClass':function(_0x8fcf4e){
return this['JQUERYAVAILABLE']?$('.'+_0x8fcf4e):document['getElementsByClassName'](_0x8fcf4e);

},'getElementById':function(_0x3adf86){
return this['JQUERYAVAILABLE']?0x0<$(_0x3adf86)['length']?$(_0x3adf86):null:ig['$'](_0x3adf86);

},'appendChild':function(_0x5ee140,_0x2237c3){
this['JQUERYAVAILABLE']?_0x5ee140['append'](_0x2237c3):_0x5ee140['appendChild'](_0x2237c3);

},'appendToBody':function(_0x26f0db){
this['JQUERYAVAILABLE']?$('body')['append'](_0x26f0db):document['body']['appendChild'](_0x26f0db);

},'resize':function(_0x59965b,_0x38c923,_0x12e2f2){
if(this['JQUERYAVAILABLE'])_0x59965b['width'](_0x38c923['toFixed'](0x2)),_0x59965b['height'](_0x12e2f2['toFixed'](0x2));
else{
var _0x20fd76=_0x59965b['style']['visibility'];
_0x38c923='width:'+_0x38c923['toFixed'](0x2)+'px;
\x20height:'+_0x12e2f2['toFixed'](0x2)+'px;
',this['attr'](_0x59965b,'style',_0x38c923),_0x59965b['style']['visibility']=_0x20fd76;

}
},'resizeOffsetLeft':function(_0x419a10,_0x5d6976,_0x526125,_0x3ffbcb){
if(this['JQUERYAVAILABLE'])_0x419a10['width'](_0x5d6976['toFixed'](0x2)),_0x419a10['height'](_0x526125['toFixed'](0x2)),_0x419a10['css']('left',_0x3ffbcb);
else{
var _0x5301b1=_0x419a10['style']['visibility'];
_0x5d6976='width:'+_0x5d6976['toFixed'](0x2)+'px;
\x20height:'+_0x526125['toFixed'](0x2)+'px;
\x20left:\x20'+_0x3ffbcb['toFixed'](0x2)+'px;
',this['attr'](_0x419a10,'style',_0x5d6976),_0x419a10['style']['visibility']=_0x5301b1;

}
},'resizeOffset':function(_0x169675,_0x4caf23,_0x500719,_0x8b3af5,_0x5d8643){
if(this['JQUERYAVAILABLE'])_0x169675['width'](_0x4caf23['toFixed'](0x2)),_0x169675['height'](_0x500719['toFixed'](0x2)),_0x169675['css']('left',_0x8b3af5),_0x169675['css']('top',_0x5d8643);
else{
var _0x20303d=_0x169675['style']['visibility'];
_0x4caf23='width:'+_0x4caf23['toFixed'](0x2)+'px;
\x20height:'+_0x500719['toFixed'](0x2)+'px;
\x20left:\x20'+_0x8b3af5['toFixed'](0x2)+'px;
\x20top:\x20'+_0x5d8643['toFixed'](0x2)+'px;
',this['attr'](_0x169675,'style',_0x4caf23),_0x169675['style']['visibility']=_0x20303d;

}
},'css':function(_0x30269a,_0x51bec0){
if(this['JQUERYAVAILABLE'])_0x30269a['css'](_0x51bec0);
else{
var _0x30a104='',_0xb32b40;
for(_0xb32b40 in _0x51bec0)_0x30a104+=_0xb32b40+':'+_0x51bec0[_0xb32b40]+';
';
this['attr'](_0x30269a,'style',_0x30a104);

}
},'getOffsets':function(_0x2d2e7b){
return this['JQUERYAVAILABLE']?(_0x2d2e7b=_0x2d2e7b['offset'](),{
'left':_0x2d2e7b['left'],'top':_0x2d2e7b['top']
}):{
'left':_0x2d2e7b['offsetLeft'],'top':_0x2d2e7b['offsetTop']
};

},'attr':function(_0x2cd1b5,_0x529e98,_0x5c4f26){
if('undefined'===typeof _0x5c4f26)return this['JQUERYAVAILABLE']?_0x2cd1b5['attr'](_0x529e98):_0x2cd1b5['getAttribute'](_0x529e98);
this['JQUERYAVAILABLE']?_0x2cd1b5['attr'](_0x529e98,_0x5c4f26):_0x2cd1b5['setAttribute'](_0x529e98,_0x5c4f26);

},'show':function(_0x76dfa4){
_0x76dfa4&&'undefined'!==typeof _0x76dfa4&&(this['JQUERYAVAILABLE']?(_0x76dfa4['show'](),_0x76dfa4['css']('visibility','visible')):_0x76dfa4&&(_0x76dfa4['style']?_0x76dfa4['style']['visibility']='visible':_0x76dfa4[0x0]&&(_0x76dfa4[0x0]['style']['visibility']='visible')));

},'hide':function(_0x423494){
_0x423494&&'undefined'!==typeof _0x423494&&(this['JQUERYAVAILABLE']?(_0x423494['hide'](),_0x423494['css']('visibility','hidden')):_0x423494&&(_0x423494['style']?_0x423494['style']['visibility']='hidden':_0x423494[0x0]&&(_0x423494[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x2adef1){
for(var _0x50aac8=window['location']['search']['substring'](0x1)['split']('&'),_0x2520e9=0x0;
_0x2520e9<_0x50aac8['length'];
_0x2520e9++){
var _0x245ead=_0x50aac8[_0x2520e9]['split']('=');
if(decodeURIComponent(_0x245ead[0x0])==_0x2adef1)return decodeURIComponent(_0x245ead[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x2cc27e=this['getQueryVariable']('device');
if(_0x2cc27e)switch(_0x2cc27e){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x56c8c7=this['getQueryVariable']('force-rotate');
if(_0x56c8c7)switch(_0x56c8c7){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x39c9c3,_0xd7bfff){
this['x']=_0x39c9c3||0x0,this['y']=_0xd7bfff||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x534444){
return typeof _0x534444===this['valType']&&(this['y']=_0x534444),this['y'];

},'col':function(_0x340b68){
return typeof _0x340b68===this['valType']&&(this['x']=_0x340b68),this['x'];

},'add':function(_0x56954e){
return _0x56954e instanceof Vector2?(this['x']+=_0x56954e['x'],this['y']+=_0x56954e['y']):(this['x']+=_0x56954e,this['y']+=_0x56954e),this;

},'sub':function(_0x4e40ce){
return _0x4e40ce instanceof Vector2?(this['x']-=_0x4e40ce['x'],this['y']-=_0x4e40ce['y']):(this['x']-=_0x4e40ce,this['y']-=_0x4e40ce),this;

},'mul':function(_0x16108a){
return _0x16108a instanceof Vector2?(this['x']*=_0x16108a['x'],this['y']*=_0x16108a['y']):(this['x']*=_0x16108a,this['y']*=_0x16108a),this;

},'div':function(_0x3969d1){
return _0x3969d1 instanceof Vector2?(0x0!=_0x3969d1['x']&&(this['x']/=_0x3969d1['x']),0x0!=_0x3969d1['y']&&(this['y']/=_0x3969d1['y'])):0x0!=_0x3969d1&&(this['x']/=_0x3969d1,this['y']/=_0x3969d1),this;

},'equals':function(_0x196046){
return this['x']==_0x196046['x']&&this['y']==_0x196046['y'];

},'dot':function(_0x1ddf7f){
return this['x']*_0x1ddf7f['x']+this['y']*_0x1ddf7f['y'];

},'cross':function(_0x599c32){
return this['x']*_0x599c32['y']-this['y']*_0x599c32['x'];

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

},'angleTo':function(_0x610cec){
return Math['acos'](this['dot'](_0x610cec)/(this['length']()*_0x610cec['length']()));

},'toArray':function(_0x1fceae){
return[this['x'],this['y']]['slice'](0x0,_0x1fceae||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x5cafc0,_0x2bfaba){
return this['x']=_0x5cafc0,this['y']=_0x2bfaba,this;

},'unit':function(){
var _0x28ad74=this['length']();
if(0x0<_0x28ad74)return new Vector2(this['x']/_0x28ad74,this['y']/_0x28ad74);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x152a10=this['x'];
return this['x']=-this['y'],this['y']=_0x152a10,this;

},'turnLeft':function(){
var _0x438532=this['x'];
return this['x']=this['y'],this['y']=-_0x438532,this;

},'rotate':function(_0xaa2666){
var _0xd8a655=this['clone']();
return this['x']=_0xd8a655['x']*Math['cos'](_0xaa2666)-_0xd8a655['y']*Math['sin'](_0xaa2666),this['y']=_0xd8a655['x']*Math['sin'](_0xaa2666)+_0xd8a655['y']*Math['cos'](_0xaa2666),this;

}
},Vector2['negative']=function(_0x4b7a97){
return new Vector2(-_0x4b7a97['x'],-_0x4b7a97['y']);

},Vector2['add']=function(_0x35f1c6,_0x4e62c1){
return _0x4e62c1 instanceof Vector2?new Vector2(_0x35f1c6['x']+_0x4e62c1['x'],_0x35f1c6['y']+_0x4e62c1['y']):new Vector2(_0x35f1c6['x']+v,_0x35f1c6['y']+v);

},Vector2['subtract']=function(_0x159c11,_0x529642){
return _0x529642 instanceof Vector2?new Vector2(_0x159c11['x']-_0x529642['x'],_0x159c11['y']-_0x529642['y']):new Vector2(_0x159c11['x']-v,_0x159c11['y']-v);

},Vector2['multiply']=function(_0x6b0951,_0x26f7c5){
return _0x26f7c5 instanceof Vector2?new Vector2(_0x6b0951['x']*_0x26f7c5['x'],_0x6b0951['y']*_0x26f7c5['y']):new Vector2(_0x6b0951['x']*v,_0x6b0951['y']*v);

},Vector2['divide']=function(_0x559499,_0x54a368){
return _0x54a368 instanceof Vector2?new Vector2(_0x559499['x']/_0x54a368['x'],_0x559499['y']/_0x54a368['y']):new Vector2(_0x559499['x']/v,_0x559499['y']/v);

},Vector2['equals']=function(_0x549768,_0xcd3b3e){
return _0x549768['x']==_0xcd3b3e['x']&&_0x549768['y']==_0xcd3b3e['y'];

},Vector2['dot']=function(_0x3620dd,_0x69e90){
return _0x3620dd['x']*_0x69e90['x']+_0x3620dd['y']*_0x69e90['y'];

},Vector2['cross']=function(_0x2a6821,_0x42bcc1){
return _0x2a6821['x']*_0x42bcc1['y']-_0x2a6821['y']*_0x42bcc1['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x1,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x438,0x438)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x438,0x438)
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
},'init':function(_0x1110e1){
this['domHandler']=_0x1110e1;
if('undefined'===typeof _0x1110e1)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x48fcd8=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x48fcd8['x'],this['mobile']['actualSize']['y']/_0x48fcd8['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x2751a7=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x2751a7=_0x2751a7['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x48fcd8['x']*_0x2751a7,this['mobile']['actualSize']['y']=_0x48fcd8['y']*_0x2751a7,this['scaleRatioMultiplier']['x']=_0x2751a7,this['scaleRatioMultiplier']['y']=_0x2751a7;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x48fcd8=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x48fcd8['x'],this['desktop']['actualSize']['y']/_0x48fcd8['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x2751a7=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x2751a7=_0x2751a7['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x48fcd8['x']*_0x2751a7,this['desktop']['actualSize']['y']=_0x48fcd8['y']*_0x2751a7,this['scaleRatioMultiplier']['x']=_0x2751a7,this['scaleRatioMultiplier']['y']=_0x2751a7);

},'resizeLayers':function(){
for(var _0x3e9ca0=0x0;
_0x3e9ca0<this['coreDivsToResize']['length'];
_0x3e9ca0++){
var _0x2e5b07=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x3e9ca0]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0xec2884=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x58c57d=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0xec2884&&(_0xec2884=0x0),0x0>_0x58c57d&&(_0x58c57d=0x0),ig['domHandler']['resizeOffset'](_0x2e5b07,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0xec2884,_0x58c57d);
var _0x46f035=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x2e5b07,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x46f035=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0xec2884=Math['min'](_0x46f035['x'],_0x46f035['y']),_0x46f035=this['mobile']['actualResolution']['y']*_0xec2884,_0x434206=this['mobile']['actualResolution']['x']*_0xec2884,_0xec2884=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x46f035/0x2),_0x58c57d=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x434206/0x2);
0x0>_0xec2884&&(_0xec2884=0x0),0x0>_0x58c57d&&(_0x58c57d=0x0),ig['domHandler']['resizeOffset'](_0x2e5b07,Math['floor'](_0x46f035),Math['floor'](_0x434206),_0xec2884,_0x58c57d);

}
}
}else ig['domHandler']['resize'](_0x2e5b07,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x2e5b07,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0xec2884=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x58c57d=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0xec2884&&(_0xec2884=0x0),0x0>_0x58c57d&&(_0x58c57d=0x0),ig['domHandler']['resizeOffset'](_0x2e5b07,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0xec2884,_0x58c57d));

}for(var _0x1f4cb2 in this['adsToResize'])_0x3e9ca0=ig['domHandler']['getElementById']('#'+_0x1f4cb2),_0x2e5b07=ig['domHandler']['getElementById']('#'+_0x1f4cb2+'-Box'),_0x46f035=(window['innerWidth']-this['adsToResize'][_0x1f4cb2]['box-width'])/0x2+'px',_0xec2884=(window['innerHeight']-this['adsToResize'][_0x1f4cb2]['box-height'])/0x2+'px',_0x3e9ca0&&ig['domHandler']['css'](_0x3e9ca0,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x2e5b07&&ig['domHandler']['css'](_0x2e5b07,{
'left':_0x46f035,'top':_0xec2884
});
_0x3e9ca0=ig['domHandler']['getElementById']('#canvas'),_0x2e5b07=ig['domHandler']['getOffsets'](_0x3e9ca0),_0x3e9ca0=_0x2e5b07['left'],_0x2e5b07=_0x2e5b07['top'],_0x46f035=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x1f4cb2 in this['dynamicClickableEntityDivs']){
_0xec2884=ig['domHandler']['getElementById']('#'+_0x1f4cb2);
if(ig['ua']['mobile']){
var _0x434206=this['dynamicClickableEntityDivs'][_0x1f4cb2]['entity_pos_x'],_0x4f67be=this['dynamicClickableEntityDivs'][_0x1f4cb2]['entity_pos_y'],_0x5c9ca2=this['dynamicClickableEntityDivs'][_0x1f4cb2]['width'],_0x58c57d=this['dynamicClickableEntityDivs'][_0x1f4cb2]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x434206=Math['floor'](_0x3e9ca0+_0x434206*this['scaleRatioMultiplier']['x'])+'px',_0x4f67be=Math['floor'](_0x2e5b07+_0x4f67be*this['scaleRatioMultiplier']['y'])+'px',_0x5c9ca2=Math['floor'](_0x5c9ca2*this['scaleRatioMultiplier']['x'])+'px',_0x58c57d=Math['floor'](_0x58c57d*this['scaleRatioMultiplier']['y'])+'px'):(_0x434206=Math['floor'](_0x434206*this['sizeRatio']['x'])+'px',_0x4f67be=Math['floor'](_0x4f67be*this['sizeRatio']['y'])+'px',_0x5c9ca2=Math['floor'](_0x5c9ca2*this['sizeRatio']['x'])+'px',_0x58c57d=Math['floor'](_0x58c57d*this['sizeRatio']['y'])+'px');

}else _0x434206=this['dynamicClickableEntityDivs'][_0x1f4cb2]['entity_pos_x'],_0x4f67be=this['dynamicClickableEntityDivs'][_0x1f4cb2]['entity_pos_y'],_0x5c9ca2=this['dynamicClickableEntityDivs'][_0x1f4cb2]['width'],_0x58c57d=this['dynamicClickableEntityDivs'][_0x1f4cb2]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x434206=Math['floor'](_0x434206*this['sizeRatio']['x'])+'px',_0x4f67be=Math['floor'](_0x4f67be*this['sizeRatio']['y'])+'px',_0x5c9ca2=Math['floor'](_0x5c9ca2*this['sizeRatio']['x'])+'px',_0x58c57d=Math['floor'](_0x58c57d*this['sizeRatio']['y'])+'px'):(_0x434206=Math['floor'](_0x3e9ca0+_0x434206*this['scaleRatioMultiplier']['x'])+'px',_0x4f67be=Math['floor'](_0x2e5b07+_0x4f67be*this['scaleRatioMultiplier']['y'])+'px',_0x5c9ca2=Math['floor'](_0x5c9ca2*this['scaleRatioMultiplier']['x'])+'px',_0x58c57d=Math['floor'](_0x58c57d*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0xec2884,{
'float':'left','position':'absolute','left':_0x434206,'top':_0x4f67be,'width':_0x5c9ca2,'height':_0x58c57d,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x1f4cb2]['font-size']&&ig['domHandler']['css'](_0xec2884,{
'font-size':this['dynamicClickableEntityDivs'][_0x1f4cb2]['font-size']*_0x46f035+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x16df4a=!0x1,_0x16df4a=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0xb3d28f=this['domHandler']['getElementById']('#orientate'),_0x350003=this['domHandler']['getElementById']('#game');
_0x16df4a?(this['domHandler']['show'](_0xb3d28f),this['domHandler']['hide'](_0x350003),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x350003),this['domHandler']['hide'](_0xb3d28f),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x7692d2 in this['adsToResize']){
var _0x2e3651=ig['domHandler']['getElementById']('#'+_0x7692d2),_0x2c3206=ig['domHandler']['getElementById']('#'+_0x7692d2+'-Box'),_0x4aec62=(window['innerWidth']-this['adsToResize'][_0x7692d2]['box-width'])/0x2+'px',_0x368c46=(window['innerHeight']-this['adsToResize'][_0x7692d2]['box-height'])/0x2+'px';
_0x2e3651&&ig['domHandler']['css'](_0x2e3651,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x2c3206&&ig['domHandler']['css'](_0x2c3206,{
'left':_0x4aec62,'top':_0x368c46
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x5e6ea5){
return _0x5e6ea5['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0xca2458){
return _0xca2458['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0xda48b1){
return _0xda48b1['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0xa470e4){
window['scrollTo'](0x0,0x1),_0xa470e4['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x434aaa=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x51256f='ontouchstart'in document['documentElement'];
if(_0x434aaa&&_0x51256f){
var _0x16364b=_0x434aaa=!0x1,_0x5668d2=0x0,_0x9b6bfb=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x434aaa=!0x0);

}catch(_0x3ff2c9){

}try{
if(_0x434aaa)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x45b783){

}_0x434aaa=document['head']||document['body'],_0x51256f=document['createElement']('style'),_0x51256f['type']='text/css',_0x51256f['styleSheet']?_0x51256f['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x51256f['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x434aaa['appendChild'](_0x51256f);
try{
addEventListener('test',null,{
get 'passive'(){
_0x16364b=!0x0;

}
});

}catch(_0x485694){

}document['addEventListener']('touchstart',function(_0xb20517){
0x1===_0xb20517['touches']['length']&&(_0x5668d2=_0xb20517['touches'][0x0]['clientY'],_0x9b6bfb=0x0===window['pageYOffset']);

},!!_0x16364b&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x5e583d){
var _0x21ebc8;
if(_0x21ebc8=_0x9b6bfb){
_0x9b6bfb=!0x1,_0x21ebc8=_0x5e583d['touches'][0x0]['clientY'];
var _0x457c5a=_0x21ebc8-_0x5668d2;
_0x21ebc8=(_0x5668d2=_0x21ebc8,0x0<_0x457c5a);

}if(_0x21ebc8)return _0x5e583d['preventDefault']();

},!!_0x16364b&&{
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
},'run':function(_0x5c944e,_0x1c217f){
if(this['apiAvailable'][_0x5c944e])this['apiAvailable'][_0x5c944e](_0x1c217f);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x49f2cc){
this['debug']&&console['log']('play\x20sound\x20',_0x49f2cc);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x328969){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x328969?this['stayMuteFlag']=!0x0:_0x328969&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x1d168e){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x1d168e?this['stayMuteFlag']=!0x1:_0x1d168e&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x5f0eaa,_0x1e7576){
this['parent'](_0x5f0eaa,_0x1e7576);
for(var _0x1e8fe1 in _0x5f0eaa)this['soundList'][_0x1e8fe1]=_0x1e8fe1,ig['music']['add'](_0x5f0eaa[_0x1e8fe1]['path']+'.*',_0x1e8fe1);
_0x1e7576&&_0x1e7576['loop']&&(ig['music']['loop']=_0x1e7576['loop']);

},'play':function(_0x430476){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x430476?ig['music']['play'](_0x430476):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x402512){
console['log']('impactmusic:',_0x402512),ig['music']['volume']=0x0>_0x402512?0x0:isNaN(_0x402512)?0x1:0x1<_0x402512?0x1:_0x402512;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x5bac34){
this['parent'](_0x5bac34),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x38c829){
this['parent'](_0x38c829),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x19d659,_0x5943d9){
this['parent'](_0x19d659,_0x5943d9);
for(var _0x4c553e in _0x19d659){
var _0x252d2f=new ig['Sound'](_0x19d659[_0x4c553e]['path']+'.*');
this['soundList'][_0x4c553e]=_0x252d2f;

}
},'play':function(_0x24cf09){
this['stayMuteFlag']||('object'===typeof _0x24cf09?(console['log'](_0x24cf09+'\x20exists'),_0x24cf09['play']()):'string'===typeof _0x24cf09&&this['soundList'][_0x24cf09]['play']());

},'stop':function(_0x453266){
this['parent'](_0x453266),_0x453266['stop']();

},'volume':function(_0x47973e){
ig['soundManager']['volume']=0x0>_0x47973e?0x0:isNaN(_0x47973e)?0x1:0x1<_0x47973e?0x1:_0x47973e;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x28c0ed){
this['parent'](_0x28c0ed),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x14fd4c){
this['parent'](_0x14fd4c),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x29e78c,_0x28450a){
this['parent'](_0x29e78c,_0x28450a);
for(var _0x2c793a in _0x29e78c){
var _0x36db4d=_0x29e78c[_0x2c793a]['path'],_0x36db4d=new Howl({
'src':[_0x36db4d+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x36db4d+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x2c793a]=_0x36db4d;

}
},'play':function(_0x2c3d83){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x2c3d83?_0x2c3d83['play']():'string'===typeof _0x2c3d83&&this['soundList'][_0x2c3d83]['play']());

},'stop':function(_0x208635){
this['parent'](_0x208635),'object'===typeof _0x208635?_0x208635['stop']():'string'===typeof _0x208635&&this['soundList'][_0x208635]['stop']();

},'volume':function(_0x6fcbf8){
for(var _0xa3f9f9 in this['soundList']){
if(0x0>_0x6fcbf8){
this['soundList'][_0xa3f9f9]['volume'](0x0);
break;

}isNaN(_0x6fcbf8)?this['soundList'][_0xa3f9f9]['volume'](0x1):0x1<_0x6fcbf8?this['soundList'][_0xa3f9f9]['volume'](0x1):this['soundList'][_0xa3f9f9]['volume'](_0x6fcbf8);

}
},'getVolume':function(){
for(var _0x4ff9df in this['soundList'])return this['soundList'][_0x4ff9df]['volume']();

},'mute':function(_0x24b657){
this['parent'](_0x24b657),Howler['mute'](!0x0);

},'unmute':function(_0x347692){
this['parent'](_0x347692),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x2c5973,_0x31fedd){
this['parent'](_0x2c5973,_0x31fedd);
for(var _0x5e05b5 in _0x2c5973){
var _0x166257=_0x2c5973[_0x5e05b5]['path'],_0x166257=new Howl({
'src':[_0x166257+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x166257+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x5e05b5]=_0x166257;

}
},'play':function(_0x55db1f){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x55db1f)this['bgmPlaying']=!0x0,_0x55db1f['play']();
else{
if('string'===typeof _0x55db1f)this['bgmPlaying']=!0x0,this['soundList'][_0x55db1f]['play']();
else for(var _0x5dc673 in this['soundList']){
this['soundList'][_0x5dc673]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x47c70b){
this['parent'](_0x47c70b);
if(this['bgmPlaying']){
for(var _0x4ec405 in this['soundList'])this['soundList'][_0x4ec405]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x3a6ed7){
console['log']('howler',_0x3a6ed7);
for(var _0x429475 in this['soundList']){
if(0x0>_0x3a6ed7){
this['soundList'][_0x429475]['volume'](0x0);
break;

}isNaN(_0x3a6ed7)?this['soundList'][_0x429475]['volume'](0x1):0x1<_0x3a6ed7?this['soundList'][_0x429475]['volume'](0x1):this['soundList'][_0x429475]['volume'](_0x3a6ed7);

}
},'getVolume':function(){
for(var _0x5ce3cc in this['soundList'])return this['soundList'][_0x5ce3cc]['volume']();

},'mute':function(_0x44a15a){
this['parent'](_0x44a15a),Howler['mute'](!0x0);

},'unmute':function(_0x255fca){
this['parent'](_0x255fca),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x5c6680,_0x31c80a){
this['parent'](_0x5c6680,_0x31c80a);
for(var _0x20c503 in _0x5c6680){
this['soundList'][_0x20c503]=_0x20c503;
var _0xdc50f6=_0x5c6680[_0x20c503]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0xdc50f6+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xdc50f6+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x5c6680[_0x20c503]['startMp3'],'end':_0x5c6680[_0x20c503]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x5a7818){
console['log']('jukebox:',_0x5a7818),0x0>=_0x5a7818?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x5a7818)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x5a7818?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x5a7818);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x2f58e3){
this['parent'](_0x2f58e3),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x5a153a){
this['parent'](_0x5a153a),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x5be590){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x72563d){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x4e6fb1){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x5be590));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x5be590,this['initWebAudio'](_0x5be590));

},'initWebAudio':function(_0x3baebd){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x16e6ca='start',_0x31886f='stop',_0x41d751=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x41d751['start']&&(_0x16e6ca='noteOn'),this['webaudio']['compatibility']['start']=_0x16e6ca,'function'!==typeof _0x41d751['stop']&&(_0x31886f='noteOff'),this['webaudio']['compatibility']['stop']=_0x31886f;
for(var _0x2b78ca in _0x3baebd){
this['soundList'][_0x2b78ca]=_0x2b78ca;
var _0x31886f=_0x3baebd[_0x2b78ca]['path'],_0x16e6ca=_0x31886f+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x3ff48e=_0x31886f+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x3ff48e=_0x16e6ca):(_0x31886f=navigator['userAgent']['toLowerCase'](),-0x1!=_0x31886f['indexOf']('safari')&&-0x1>=_0x31886f['indexOf']('chrome')&&(_0x3ff48e=_0x16e6ca),_0x31886f['indexOf']('win64')&&(_0x3ff48e=_0x16e6ca));
var _0x448630=new XMLHttpRequest();
_0x448630['open']('GET',_0x3ff48e,!0x0),_0x448630['responseType']='arraybuffer',_0x448630['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x448630['response'],function(_0x556b08){
this['webaudio']['buffer']=_0x556b08,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x3ff48e+'\x22.');

});

}['bind'](this),_0x448630['send']();
if(0x4==_0x448630['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x57c0df){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x3baebd));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x2dbeb3=function(){
var _0x250501=webaudio['context'],_0x90770b=_0x250501['createBuffer'](0x1,0x1,0x5622),_0x1042f4=_0x250501['createBufferSource']();
_0x1042f4['buffer']=_0x90770b,_0x1042f4['connect'](_0x250501['destination']),'undefined'===typeof _0x1042f4['start']?_0x1042f4['noteOn'](0x0):_0x1042f4['start'](0x0),setTimeout(function(){
(_0x1042f4['playbackState']===_0x1042f4['PLAYING_STATE']||_0x1042f4['playbackState']===_0x1042f4['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x2dbeb3,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x2dbeb3,!0x1);

}
},'initHTML5Audio':function(_0x4c948a){
if(this['useHTML5Audio']&&this['audio']){
var _0x16ac6d=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x16ac6d['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x16ac6d['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x16ac6d['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x16ac6d['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x16ac6d['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x16ac6d['canPlayType']('audio/x-m4a;
')||_0x16ac6d['canPlayType']('audio/m4a;
')||_0x16ac6d['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x16ac6d['canPlayType']('audio/x-mp4;
')||_0x16ac6d['canPlayType']('audio/mp4;
')||_0x16ac6d['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x16ac6d['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x1c08f8 in _0x4c948a){
this['soundList'][_0x1c08f8]=_0x1c08f8;
var _0x5afc06=_0x4c948a[_0x1c08f8]['path'],_0x16ac6d=_0x5afc06+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5afc06=_0x5afc06+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0xe58cde=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0xe58cde=_0x16ac6d:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0xe58cde=_0x5afc06);
if(_0xe58cde){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0xe58cde=_0x5afc06):(_0x4c948a=navigator['userAgent']['toLowerCase'](),-0x1!=_0x4c948a['indexOf']('safari')&&-0x1>=_0x4c948a['indexOf']('chrome')&&(_0xe58cde=_0x5afc06)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0xe58cde,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0xe58cde,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x56d5e1=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x56d5e1,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x56d5e1,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x435790,_0x41e177){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x41e177&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x481154='start',_0x176cf5='stop',_0x5dfb72=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x5dfb72['start']&&(_0x481154='noteOn'),this['webaudio']['compatibility']['start']=_0x481154,'function'!==typeof _0x5dfb72['stop']&&(_0x176cf5='noteOff'),this['webaudio']['compatibility']['stop']=_0x176cf5,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x1c1bd7){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x435790||isNaN(_0x435790))_0x435790=0x0,this['pausedTime']&&(_0x435790=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x435790,this['webaudio']['buffer']['duration']-_0x435790),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x435790));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x435790);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x5d3ad7=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x435790)&&(_0x435790=0x0,this['pausedTime']&&(_0x435790=this['pausedTime'])),_0x481154=this['_duration']-_0x435790,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x3be96e=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x3be96e;

}this['play']();

}['bind'](this),0x3e8*_0x481154+this['playDelay']),0x4===_0x5d3ad7['readyState']||!_0x5d3ad7['readyState']&&navigator['isCocoonJS'])_0x5d3ad7['readyState']=0x4,_0x5d3ad7['currentTime']=_0x435790,_0x5d3ad7['muted']=this['muteFlag']||_0x5d3ad7['muted'],_0x5d3ad7['volume']=this['_volume'],setTimeout(function(){
_0x5d3ad7['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x2e5db2=function(){
typeof('function'==this['play'])&&(this['play'](),_0x5d3ad7['removeEventListener']('canplaythrough',_0x2e5db2,!0x1));

}['bind'](this);
_0x5d3ad7['addEventListener']('canplaythrough',_0x2e5db2,!0x1);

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
var _0x2ebbe0=this['audio'];
0x4==_0x2ebbe0['readyState']&&(this['pausedTime']=_0x2ebbe0['currentTime'],_0x2ebbe0['currentTime']=0x0,_0x2ebbe0['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x10db68){
if(isNaN(_0x10db68)||null==_0x10db68)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x10db68,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x53f021){
this['parent'](_0x53f021),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x35fa05){
this['parent'](_0x35fa05),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-info')['defines'](function(){
SoundInfo=ig['Class']['extend']({
'FORMATS':{
'OGG':'.ogg','MP3':'.mp3'
},'sfx':{
'staticSound':{
'path':'media/audio/play/static'
},'buttonBuy':{
'path':'media/audio/coin'
},'buttonOK':{
'path':'media/audio/back'
},'coin1':{
'path':'media/audio/coin1'
},'coin2':{
'path':'media/audio/coin2'
},'coin3':{
'path':'media/audio/coin3'
},'moneybag':{
'path':'media/audio/moneybag'
},'increase':{
'path':'media/audio/increase'
},'logosplash1':{
'path':'media/audio/opening/logosplash1'
},'logosplash2':{
'path':'media/audio/opening/logosplash2'
}
},'bgm':{
'background':{
'path':'media/audio/bgm','startOgg':0x0,'endOgg':12.797,'startMp3':0x0,'endMp3':12.797
}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-handler')['requires']('plugins.audio.impact-music-player','plugins.audio.impact-sound-player','plugins.audio.howler-player','plugins.audio.howler-music-player','plugins.audio.jukebox-player','plugins.audio.webaudio-music-player','plugins.audio.sound-info')['defines'](function(){
ig['SoundHandler']=ig['Class']['extend']({
'bgmPlayer':null,'miningPlayer':null,'sfxPlayer':null,'focusBlurMute':!0x1,'soundInfo':new SoundInfo(),'init':function(){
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

},'muteSFX':function(_0x17172a){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x17172a);

},'muteBGM':function(_0x361ee5){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x361ee5);

},'unmuteSFX':function(_0x2a0b23){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x2a0b23);

},'unmuteBGM':function(_0x82581a){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x82581a);

},'muteAll':function(_0x510421){
this['muteSFX'](_0x510421),this['muteBGM'](_0x510421);

},'unmuteAll':function(_0x5283e6){
this['unlockWebAudio'](),this['unmuteSFX'](_0x5283e6),this['unmuteBGM'](_0x5283e6);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x19aa81;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x551978=this['bgmPlayer']['jukeboxPlayer'];
if(_0x551978){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x19aa81=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x7520f5=0.1;
ig['ua']['mobile']&&(_0x7520f5=0.115,ig['ua']['android']&&(_0x7520f5=0.45,_0x19aa81&&(_0x7520f5=0.3))),_0x551978['settings']['spritemap']['music']&&(_0x19aa81=_0x551978['settings']['spritemap']['music']['end']-_0x7520f5,_0x551978['getCurrentTime']()>=_0x19aa81&&(_0x19aa81=_0x551978['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x551978['play'](_0x19aa81,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x7520f5)):_0x551978['setCurrentTime'](_0x19aa81)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x19aa81=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x7520f5=0.1,ig['ua']['mobile']&&(_0x7520f5=0.115,ig['ua']['android']&&(_0x7520f5=0.45,_0x19aa81&&(_0x7520f5=0.3))),_0x551978=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x551978=0.05),ig['music']['currentTrack']&&(_0x19aa81=ig['music']['currentTrack']['duration']-_0x7520f5,ig['music']['currentTrack']['currentTime']>=_0x19aa81&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x551978,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x7520f5)):ig['music']['currentTrack']['currentTime']=_0x551978)));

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
var _0x1fb524=null;
return this['browserPrefixes']['forEach'](function(_0x187850){
if(this['getHiddenPropertyName'](_0x187850)in document)return _0x1fb524=_0x187850;

}['bind'](this)),_0x1fb524;

},'getHiddenPropertyName':function(_0x5e2fca){
return _0x5e2fca?_0x5e2fca+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x51cab3){
return(_0x51cab3?_0x51cab3:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x2aa3c){
return _0x2aa3c?_0x2aa3c+'VisibilityState':'visibilityState';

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

},'focus':function(_0x5a962a){
window['focus']&&_0x5a962a&&window['focus']();

},'handleDelayedEvent':function(_0x333b71){
if(!this['hasView']()||'pause'===_0x333b71['type']||'pageHide'===_0x333b71['type']||'blur'===_0x333b71['type']||'focusout'===_0x333b71['type']){
if('blur'===_0x333b71['type']||'focusout'===_0x333b71['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x333b71);

}if('focus'===_0x333b71['type']||'focusin'===_0x333b71['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x333b71);

},'startDelayedEventHandler':function(_0x315532){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x5d6b55){
this['handleDelayedEvent'](_0x5d6b55);

}['bind'](this,_0x315532),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x315532):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x4eda44){
this['handleDelayedEvent'](_0x4eda44);

}['bind'](this,_0x315532),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x315532):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x4259d5){
this['handleDelayedEvent'](_0x4259d5);

}['bind'](this,_0x315532),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x315532);

},'onChange':function(_0x5bd47a){
this['startDelayedEventHandler'](_0x5bd47a);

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

},'isSet':function(_0x6cf7a0){
return null!==this['get'](_0x6cf7a0);

},'initUnset':function(_0x4ac891,_0x350ba4){
null===this['get'](_0x4ac891)&&this['set'](_0x4ac891,_0x350ba4);

},'get':function(_0x27a939){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x27a939));

}catch(_0x28e965){
return window['localStorage']['getItem'](_0x27a939);

}
},'getInt':function(_0x47bedb){
return~~this['get'](_0x47bedb);

},'getFloat':function(_0x458f9d){
return parseFloat(this['get'](_0x458f9d));

},'getBool':function(_0x5a3cdc){
return!!this['get'](_0x5a3cdc);

},'key':function(_0x1ac209){
return this['isCapable']()?window['localStorage']['key'](_0x1ac209):null;

},'set':function(_0x3e381e,_0x30a35d){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x3e381e,JSON['stringify'](_0x30a35d));

}catch(_0x36092c){
console['log'](_0x36092c);

}
},'setHighest':function(_0x4fa2f3,_0x4e64eb){
_0x4e64eb>this['getFloat'](_0x4fa2f3)&&this['set'](_0x4fa2f3,_0x4e64eb);

},'remove':function(_0xb990fa){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0xb990fa);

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
for(var _0x50007c in this['bindings']){
this[_0x50007c]=_0x50007c;
for(var _0x5a3004=0x0;
_0x5a3004<this['bindings'][_0x50007c]['length'];
_0x5a3004++)ig['input']['bind'](this['bindings'][_0x50007c][_0x5a3004],_0x50007c);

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
for(var _0x1a3371 in this['bindings']){
this[_0x1a3371]=_0x1a3371;
for(var _0x3e9476=0x0;
_0x3e9476<this['bindings'][_0x1a3371]['length'];
_0x3e9476++)ig['input']['bind'](this['bindings'][_0x1a3371][_0x3e9476],_0x1a3371);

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
var _0x105f8e=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x105f8e&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x105f8e;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x5c1500){
return'object'==typeof _0x5c1500?_0x5c1500['pressed']:0x1==_0x5c1500;

},'buttonDown':function(_0x394cd6){
if(_0x394cd6=this['bindings'][_0x394cd6])this['states'][_0x394cd6]=!0x0,this['downLocks'][_0x394cd6]||(this['presses'][_0x394cd6]=!0x0,this['downLocks'][_0x394cd6]=!0x0);

},'buttonUp':function(_0x3b9ce6){
if((_0x3b9ce6=this['bindings'][_0x3b9ce6])&&this['downLocks'][_0x3b9ce6]&&!this['upLocks'][_0x3b9ce6])this['states'][_0x3b9ce6]=!0x1,this['releases'][_0x3b9ce6]=!0x0,this['upLocks'][_0x3b9ce6]=!0x0;

},'clearPressed':function(){
for(var _0x415956 in this['releases'])this['states'][_0x415956]=!0x1,this['downLocks'][_0x415956]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x276a37,_0x634342){
this['bindings'][_0x276a37]=_0x634342;

},'unbind':function(_0x25764c){
this['releases'][this['bindings'][_0x25764c]]=!0x0,this['bindings'][_0x25764c]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x1ca783){
return this['states'][_0x1ca783];

},'pressed':function(_0x44f722){
return this['presses'][_0x44f722];

},'released':function(_0x3a18ae){
return this['releases'][_0x3a18ae];

},'clamp':function(_0x332922,_0x12078d,_0x50274d){
return _0x332922<_0x12078d?_0x12078d:_0x332922>_0x50274d?_0x50274d:_0x332922;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x3c6dda in this['bindings']){
for(var _0x19377b=!0x1,_0x3e7ee2=0x0;
_0x3e7ee2<this['list']['length'];
_0x3e7ee2++){
var _0x4b79ae=this['list'][_0x3e7ee2];
if(_0x4b79ae&&_0x4b79ae['buttons']&&this['buttonPressed'](_0x4b79ae['buttons'][_0x3c6dda])){
_0x19377b=!0x0;
break;

}
}_0x19377b?this['buttonDown'](_0x3c6dda):this['buttonUp'](_0x3c6dda);

}for(_0x3e7ee2=0x0;
_0x3e7ee2<this['list']['length'];
_0x3e7ee2++)if((_0x4b79ae=this['list'][_0x3e7ee2])&&_0x4b79ae['axes']){
_0x3c6dda=_0x4b79ae['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x19377b=_0x4b79ae['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0xdbb328=_0x4b79ae['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x4b79ae=_0x4b79ae['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x3c6dda)?0x0:_0x3c6dda,this['leftStick']['y']+=isNaN(_0x19377b)?0x0:_0x19377b,this['rightStick']['x']+=isNaN(_0xdbb328)?0x0:_0xdbb328,this['rightStick']['y']+=isNaN(_0x4b79ae)?0x0:_0x4b79ae;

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
for(var _0x456d79 in this['bindings'])for(var _0xe1f83e=0x0;
_0xe1f83e<this['bindings'][_0x456d79]['length'];
_0xe1f83e++)ig['gamepadInput']['bind'](this['bindings'][_0x456d79][_0xe1f83e],_0x456d79);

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
for(var _0x3e6173=[],_0x5bcd88=0x0;
_0x5bcd88<ig['multitouchInput']['touches']['length'];
_0x5bcd88++){
var _0x4137f9=ig['multitouchInput']['touches'][_0x5bcd88];
_0x3e6173['push']({
'x':_0x4137f9['x'],'y':_0x4137f9['y']
});

}return _0x3e6173;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x143b60){
if(ig['ua']['touchDevice']){
var _0x2636a8=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2950c2=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2636a8=ig['system']['scale']*(_0x2636a8/ ig['system']['realWidth']),_0x2950c2=ig['system']['scale']*(_0x2950c2/ ig['system']['realHeight']);
if(_0x143b60['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x143b60['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x57886f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x57886f=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x5708b2=0x0;
_0x5708b2<_0x143b60['touches']['length'];
_0x5708b2++){
var _0x5a203a=_0x143b60['touches'][_0x5708b2];
_0x5a203a&&this['touches']['push']({
'x':(_0x5a203a['clientX']-_0x57886f['left'])/_0x2636a8,'y':(_0x5a203a['clientY']-_0x57886f['top'])/_0x2950c2
});

}
}else this['windowMove'](_0x143b60);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2dce62){

}
},'touchdown':function(_0x41b04c){
var _0x3f8c6b=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x510a24=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x3f8c6b=ig['system']['scale']*(_0x3f8c6b/ ig['system']['realWidth']),_0x510a24=ig['system']['scale']*(_0x510a24/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x41b04c);
else{
if(ig['ua']['touchDevice']&&_0x41b04c['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x41b04c['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x24d0ec={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x24d0ec=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x261ad7=0x0;
_0x261ad7<_0x41b04c['touches']['length'];
_0x261ad7++){
var _0x10e5a3=_0x41b04c['touches'][_0x261ad7];
_0x10e5a3&&this['touches']['push']({
'x':(_0x10e5a3['clientX']-_0x24d0ec['left'])/_0x3f8c6b,'y':(_0x10e5a3['clientY']-_0x24d0ec['top'])/_0x510a24
});

}
}
}
},'touchup':function(_0x2fe25c){
var _0x464ca7=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x464ca7=ig['system']['scale']*(_0x464ca7/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x2fe25c);
else{
this['lastEventUp']=_0x2fe25c;
var _0x98d59a={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x98d59a=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x2fe25c=(_0x2fe25c['changedTouches'][0x0]['clientX']-_0x98d59a['left'])/_0x464ca7;
for(_0x464ca7=0x0;
_0x464ca7<this['touches']['length'];
_0x464ca7++)this['touches'][_0x464ca7]['x']>=_0x2fe25c-0x28&&this['touches'][_0x464ca7]['x']<=_0x2fe25c+0x28&&this['touches']['splice'](_0x464ca7,0x1);

}
}ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x55df06){

}
},'windowKeyDown':function(_0x53e552){
var _0x2e6a14=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x28a8c9=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2e6a14=ig['system']['scale']*(_0x2e6a14/ ig['system']['realWidth']),_0x28a8c9=ig['system']['scale']*(_0x28a8c9/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x21c812={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x21c812=ig['system']['canvas']['getBoundingClientRect']()),_0x53e552=_0x53e552['changedTouches']?_0x53e552['changedTouches']:[_0x53e552];
for(var _0xbb600b=0x0;
_0xbb600b<_0x53e552['length'];
++_0xbb600b){
for(var _0x312293=_0x53e552[_0xbb600b],_0x45923e='undefined'!=typeof _0x312293['identifier']?_0x312293['identifier']:'undefined'!=typeof _0x312293['pointerId']?_0x312293['pointerId']:0x1,_0x2e6b7a=(_0x312293['clientX']-_0x21c812['left'])/_0x2e6a14,_0x312293=(_0x312293['clientY']-_0x21c812['top'])/_0x28a8c9,_0xdbdacf=0x0;
_0xdbdacf<this['touches']['length'];
++_0xdbdacf)this['touches'][_0xdbdacf]['identifier']==_0x45923e&&this['touches']['splice'](_0xdbdacf,0x1);
this['touches']['push']({
'x':_0x2e6b7a,'y':_0x312293,'identifier':_0x45923e
});

}for(_0x2e6a14=0x0;
_0x2e6a14<this['touches']['length'];
_0x2e6a14++);

}
},'windowKeyUp':function(_0x4e90d6){
_0x4e90d6='undefined'!=typeof _0x4e90d6['identifier']?_0x4e90d6['identifier']:'undefined'!=typeof _0x4e90d6['pointerId']?_0x4e90d6['pointerId']:0x1;
for(var _0x57185b=0x0;
_0x57185b<this['touches']['length'];
++_0x57185b)this['touches'][_0x57185b]['identifier']==_0x4e90d6&&this['touches']['splice'](_0x57185b,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2d1a74){

}
},'windowMove':function(_0xfff5dc){
var _0x5c9055=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x620973=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5c9055=ig['system']['scale']*(_0x5c9055/ ig['system']['realWidth']),_0x620973=ig['system']['scale']*(_0x620973/ ig['system']['realHeight']),_0x50c61d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x50c61d=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x3062d5='undefined'!=typeof _0xfff5dc['identifier']?_0xfff5dc['identifier']:'undefined'!=typeof _0xfff5dc['pointerId']?_0xfff5dc['pointerId']:0x1,_0x46beb5=0x0;
_0x46beb5<this['touches']['length'];
++_0x46beb5)if(this['touches'][_0x46beb5]['identifier']==_0x3062d5){
var _0x4b1261=(_0xfff5dc['clientY']-_0x50c61d['top'])/_0x620973;
this['touches'][_0x46beb5]['x']=(_0xfff5dc['clientX']-_0x50c61d['left'])/_0x5c9055,this['touches'][_0x46beb5]['y']=_0x4b1261;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x258696){

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x559481,_0xa2112c){
null===this['get'](_0x559481)&&this['set'](_0x559481,_0xa2112c);

},'set':function(_0x13c431,_0x587a5c){
this['tempData'][_0x13c431]=JSON['stringify'](_0x587a5c);

},'setHighest':function(_0xf52d8a,_0x47e541){
_0x47e541>this['getFloat'](_0xf52d8a)&&this['set'](_0xf52d8a,_0x47e541);

},'get':function(_0x4fcb05){
return'undefined'==typeof this['tempData'][_0x4fcb05]?null:JSON['parse'](this['tempData'][_0x4fcb05]);

},'getInt':function(_0x37c012){
return~~this['get'](_0x37c012);

},'getFloat':function(_0x523a33){
return parseFloat(this['get'](_0x523a33));

},'getBool':function(_0x3aa0e3){
return!!this['get'](_0x3aa0e3);

},'isSet':function(_0x3d591c){
return null!==this['get'](_0x3d591c);

},'remove':function(_0x2484da){
delete this['tempData'][_0x2484da];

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

}catch(_0x456513){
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

},'press':function(_0x3006cb){
return ig['input']['pressed'](_0x3006cb)||this['gamepad']&&this['gamepad']['press'](_0x3006cb)?!0x0:!0x1;

},'held':function(_0x4104fa){
return ig['input']['state'](_0x4104fa)||this['gamepad']&&this['gamepad']['state'](_0x4104fa)?!0x0:!0x1;

},'release':function(_0xd56721){
return ig['input']['released'](_0xd56721)||this['gamepad']&&this['gamepad']['released'](_0xd56721)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x2ad4a0,_0x558e98,_0x383f40,_0x515c6a,_0x14d880){
return _0x2ad4a0['x']>_0x558e98+_0x515c6a||_0x2ad4a0['x']<_0x558e98||_0x2ad4a0['y']>_0x383f40+_0x14d880||_0x2ad4a0['y']<_0x383f40?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x4f5694){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x27f2fa){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x27f2fa);

},'storageGet':function(_0x44080a){
return!this['localStorageSupport']?null:this['storage']['get'](_0x44080a);

},'storageSet':function(_0x1725b1,_0x288da8){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x1725b1,_0x288da8);

},'assert':function(_0x1ea13c,_0x5a53c4,_0x223a54){
if(_0x5a53c4!==_0x223a54)throw'actualValue:'+_0x5a53c4+'\x20not\x20equal\x20to\x20testValue:'+_0x223a54+'\x20at\x20'+_0x1ea13c;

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
},'init':function(_0x3d83c0,_0x3258b4,_0x5c111c){
this['parent'](_0x3d83c0,_0x3258b4,_0x5c111c),this['_offset']['x']=this['offset']['x'],this['_offset']['y']=this['offset']['y'],this['_size']['x']=this['size']['x'],this['_size']['y']=this['size']['y'],this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x176d1c=ig['system']['context'];
_0x176d1c['save'](),this['centeredScale']?(_0x176d1c['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x'])+this['_size']['x']/0x2,ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])+this['_size']['y']/0x2),_0x176d1c['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](-this['_size']['x']/0x2,-this['_size']['y']/0x2)):(_0x176d1c['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0x176d1c['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0)),_0x176d1c['restore']();

},'setScale':function(_0x5ebd01,_0x4bac5a){
var _0x3cf383=this['size']['x'],_0x29380b=this['size']['y'];
this['scale']['x']=_0x5ebd01||this['scale']['x'],this['scale']['y']=_0x4bac5a||this['scale']['y'],this['_scale']['x']=this['scale']['x']/ ig['system']['scale'],this['_scale']['y']=this['scale']['y']/ ig['system']['scale'],this['offset']['x']=this['_offset']['x']*this['_scale']['x'],this['offset']['y']=this['_offset']['y']*this['_scale']['y'],this['size']['x']=this['_size']['x']*this['_scale']['x'],this['size']['y']=this['_size']['y']*this['_scale']['y'],this['pos']['x']+=(_0x3cf383-this['size']['x'])/0x2,this['pos']['y']+=(_0x29380b-this['size']['y'])/0x2;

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
var _0x9a44e7=this['storage']['get'](this['storageName']);
if(null===_0x9a44e7||'undefined'===typeof _0x9a44e7)_0x9a44e7=this['initData']();
for(var _0x395919 in _0x9a44e7)this['sessionData'][_0x395919]=_0x9a44e7[_0x395919];
this['storage']['set'](this['storageName'],_0x9a44e7);

},ig['Game']['prototype']['saveAll']=function(){
var _0x4224c6=this['storage']['get'](this['storageName']),_0x3dfc4e;
for(_0x3dfc4e in _0x4224c6)_0x4224c6[_0x3dfc4e]=this['sessionData'][_0x3dfc4e];
this['storage']['set'](this['storageName'],_0x4224c6);

},ig['Game']['prototype']['load']=function(_0x2e593b){
return this['storage']['get'](this['storageName'])[_0x2e593b];

},ig['Game']['prototype']['save']=function(_0x5919f6,_0x2ca7c0){
var _0x1f5dbb=this['storage']['get'](this['storageName']);
_0x1f5dbb[_0x5919f6]=_0x2ca7c0,this['storage']['set'](this['storageName'],_0x1f5dbb);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bg':new ig['Image']('media/graphics/sprites/menu/background.png'),'title':new ig['Image']('media/graphics/sprites/menu/title.png'),'loadingFrameImage':new ig['Image']('media/graphics/splash/loading/loading_frame.png'),'loadingBarImage':new ig['Image']('media/graphics/splash/loading/loading_bar.png'),'loadingTextImage':new ig['Image']('media/graphics/splash/loading/loading-text.png'),'loadingBarSize':{
'x':0x177,'y':0x20
},'bgSize':{
'x':0x439,'y':0x439
},'init':function(_0x2bd2c3,_0x12b4a2){
this['parent'](_0x2bd2c3,_0x12b4a2),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent'](),this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame),this['draw']();

},'tapToStartDiv':function(_0x428749){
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
\x20font-family:\x20fredoka-one-regular;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>',(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x244fdc){
console['log'](_0x244fdc);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x428749&&_0x428749();

});

}
},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'],this['animWidth']=this['customAnim']['width'],this['customAnim']=new ig['Animation'](this['customAnim'],0.025,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]);

},'animate':function(){
ig['Timer']['step'](),this['customAnim']['update']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#f0ead2',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),x=ig['responsive']['width']/0x2-this['loadingBarSize']['x']/0x2,y=0.75*ig['responsive']['height'];
for(var _0x304783=Math['floor'](ig['responsive']['width']/this['bgSize']['x'])+0x1,_0x676b0c=0x0;
_0x676b0c<_0x304783;
_0x676b0c++)for(var _0x3a877c=Math['floor'](ig['responsive']['height']/this['bgSize']['y'])+0x1,_0xe54845=0x0;
_0xe54845<_0x3a877c;
_0xe54845++)this['bg']['draw'](_0x676b0c*this['bgSize']['x'],_0xe54845*this['bgSize']['y']);
this['title']['draw'](ig['responsive']['width']/0x2-this['title']['width']/0x2,0.97*ig['responsive']['height']/0x2-0x32-this['title']['height']/0x2),this['loadingFrameImage']['draw'](x,y),this['loadingBarImage']['draw'](x+(this['loadingFrameImage']['width']-this['loadingBarImage']['width'])/0x2,y+(this['loadingFrameImage']['height']-this['loadingBarImage']['height'])/0x2,0x0,0x0,this['loadingBarSize']['x']*this['_drawStatus'],this['loadingBarSize']['y']),this['loadingTextImage']['draw']((ig['responsive']['width']-this['loadingTextImage']['width'])/0x2,y+0x32),ig['system']['context']['measureText'](_STRINGS['Splash']['Loading']),ig['system']['context']['font']='bold\x2014px\x20fredoka-one-regular',ig['system']['context']['fillStyle']='#64bed8',this['drawVersion']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x230d08=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x230d08['save'](),_0x230d08['textBaseline']='bottom',_0x230d08['textAlign']='left',_0x230d08['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x230d08['fillStyle']=fillStyle||'#ffffff',_0x230d08['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x230d08['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0xf73527){
for(var _0x221150=0x0;
_0x221150<this['length'];
++_0x221150)if(this[_0x221150]===_0xf73527)return _0x221150;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x4f1ac8=[],_0x599c31=0x0;
_0x599c31<this['tweens']['length'];
_0x599c31++)this['tweens'][_0x599c31]['update'](),this['tweens'][_0x599c31]['complete']||_0x4f1ac8['push'](this['tweens'][_0x599c31]);
this['tweens']=_0x4f1ac8;

}
},ig['Entity']['prototype']['tween']=function(_0x3554dd,_0x2680a6,_0x1f3b42){
return _0x3554dd=new ig['Tween'](this,_0x3554dd,_0x2680a6,_0x1f3b42),this['tweens']['push'](_0x3554dd),_0x3554dd;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x57f110=0x0;
_0x57f110<this['tweens']['length'];
_0x57f110++)this['tweens'][_0x57f110]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x21b4c7=0x0;
_0x21b4c7<this['tweens']['length'];
_0x21b4c7++)this['tweens'][_0x21b4c7]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x960684){
for(var _0x2b6da5=0x0;
_0x2b6da5<this['tweens']['length'];
_0x2b6da5++)this['tweens'][_0x2b6da5]['stop'](_0x960684);

},ig['Tween']=function(_0x4c419c,_0x2ca8c5,_0x126625,_0x1e8299){
var _0x53354f={

},_0x21ef70={

},_0x3f26dd={

},_0x2680b6=0x0,_0x25ff12=!0x1,_0x3c8d99=!0x1,_0x2a13b7=!0x1;
this['duration']=_0x126625,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=this['onUpdate']=this['onStart']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x1e8299),this['loopNum']=this['loopCount'],this['chain']=function(_0x338aa3){
_0x2a13b7=_0x338aa3;

},this['initEnd']=function(_0x393672,_0x4db469,_0x148d2f){
if('object'!==typeof _0x4db469[_0x393672])_0x148d2f[_0x393672]=_0x4db469[_0x393672];
else{
for(subprop in _0x4db469[_0x393672])_0x148d2f[_0x393672]||(_0x148d2f[_0x393672]={

}),this['initEnd'](subprop,_0x4db469[_0x393672],_0x148d2f[_0x393672]);

}
},this['initStart']=function(_0x2380e4,_0x243a6a,_0x27e7c2,_0x4437ac){
if('object'!==typeof _0x27e7c2[_0x2380e4])'undefined'!==typeof _0x243a6a[_0x2380e4]&&(_0x4437ac[_0x2380e4]=_0x27e7c2[_0x2380e4]);
else{
for(subprop in _0x27e7c2[_0x2380e4])_0x4437ac[_0x2380e4]||(_0x4437ac[_0x2380e4]={

}),'undefined'!==typeof _0x243a6a[_0x2380e4]&&this['initStart'](subprop,_0x243a6a[_0x2380e4],_0x27e7c2[_0x2380e4],_0x4437ac[_0x2380e4]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x2680b6=0x0,-0x1==_0x4c419c['tweens']['indexOf'](this)&&_0x4c419c['tweens']['push'](this),_0x3c8d99=!0x0,_0x25ff12=new ig['Timer']();
for(var _0x3cdb3c in _0x2ca8c5)this['initEnd'](_0x3cdb3c,_0x2ca8c5,_0x21ef70);
for(_0x3cdb3c in _0x21ef70)this['initStart'](_0x3cdb3c,_0x21ef70,_0x4c419c,_0x53354f),this['initDelta'](_0x3cdb3c,_0x3f26dd,_0x4c419c,_0x21ef70);
if(this['onStart'])this['onStart']();

},this['initDelta']=function(_0x3c02d9,_0x5d23f3,_0x23f5f0,_0x3cd363){
if('object'!==typeof _0x3cd363[_0x3c02d9])_0x5d23f3[_0x3c02d9]=_0x3cd363[_0x3c02d9]-_0x23f5f0[_0x3c02d9];
else{
for(subprop in _0x3cd363[_0x3c02d9])_0x5d23f3[_0x3c02d9]||(_0x5d23f3[_0x3c02d9]={

}),this['initDelta'](subprop,_0x5d23f3[_0x3c02d9],_0x23f5f0[_0x3c02d9],_0x3cd363[_0x3c02d9]);

}
},this['propUpdate']=function(_0x124f43,_0x26eee6,_0x44e471,_0x3e43c9,_0x35fa16){
if('object'!==typeof _0x44e471[_0x124f43])_0x26eee6[_0x124f43]='undefined'!=typeof _0x44e471[_0x124f43]?_0x44e471[_0x124f43]+_0x3e43c9[_0x124f43]*_0x35fa16:_0x26eee6[_0x124f43];
else{
for(subprop in _0x44e471[_0x124f43])this['propUpdate'](subprop,_0x26eee6[_0x124f43],_0x44e471[_0x124f43],_0x3e43c9[_0x124f43],_0x35fa16);

}
},this['propSet']=function(_0x2b7724,_0x1d8ab6,_0x2745ca){
if('object'!==typeof _0x1d8ab6[_0x2b7724])_0x2745ca[_0x2b7724]=_0x1d8ab6[_0x2b7724];
else{
for(subprop in _0x1d8ab6[_0x2b7724])_0x2745ca[_0x2b7724]||(_0x2745ca[_0x2b7724]={

}),this['propSet'](subprop,_0x1d8ab6[_0x2b7724],_0x2745ca[_0x2b7724]);

}
},this['update']=function(){
if(!_0x3c8d99)return!0x1;
if(this['delay']){
if(_0x25ff12['delta']()<this['delay'])return;
this['delay']=0x0,_0x25ff12['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x3dfa2d=(_0x25ff12['delta']()+_0x2680b6)/this['duration'],_0x3dfa2d=0x1<_0x3dfa2d?0x1:_0x3dfa2d,_0x134dc0=this['easing'](_0x3dfa2d);
for(property in _0x3f26dd)this['propUpdate'](property,_0x4c419c,_0x53354f,_0x3f26dd,_0x134dc0);
if(this['onUpdate'])this['onUpdate']();
if(0x1<=_0x3dfa2d){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x2a13b7&&_0x2a13b7['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x53354f)this['propSet'](property,_0x53354f,_0x4c419c);
_0x2680b6=0x0,_0x25ff12['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x3dfa2d={

},_0x134dc0={

},ig['merge'](_0x3dfa2d,_0x21ef70),ig['merge'](_0x134dc0,_0x53354f),ig['merge'](_0x53354f,_0x3dfa2d),ig['merge'](_0x21ef70,_0x134dc0);
for(property in _0x21ef70)this['initDelta'](property,_0x3f26dd,_0x4c419c,_0x21ef70);
_0x2680b6=0x0,_0x25ff12['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x25ff12&&_0x25ff12['delta']&&(_0x2680b6+=_0x25ff12['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x25ff12&&_0x25ff12['reset']&&_0x25ff12['reset']();

},this['stop']=function(_0x4c1ec2){
_0x4c1ec2&&(this['loop']=this['complete']=this['paused']=!0x1,_0x2680b6+=_0x126625,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x4ceedc){
return _0x4ceedc;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x221ad5){
return _0x221ad5*_0x221ad5;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x308624){
return-_0x308624*(_0x308624-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x4729fb){
return 0x1>(_0x4729fb*=0x2)?0.5*_0x4729fb*_0x4729fb:-0.5*(--_0x4729fb*(_0x4729fb-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x19374a){
return _0x19374a*_0x19374a*_0x19374a;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x2b8b76){
return--_0x2b8b76*_0x2b8b76*_0x2b8b76+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x5ed39e){
return 0x1>(_0x5ed39e*=0x2)?0.5*_0x5ed39e*_0x5ed39e*_0x5ed39e:0.5*((_0x5ed39e-=0x2)*_0x5ed39e*_0x5ed39e+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x581d20){
return _0x581d20*_0x581d20*_0x581d20*_0x581d20;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x1d5b6c){
return-(--_0x1d5b6c*_0x1d5b6c*_0x1d5b6c*_0x1d5b6c-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x235368){
return 0x1>(_0x235368*=0x2)?0.5*_0x235368*_0x235368*_0x235368*_0x235368:-0.5*((_0x235368-=0x2)*_0x235368*_0x235368*_0x235368-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x1b6610){
return _0x1b6610*_0x1b6610*_0x1b6610*_0x1b6610*_0x1b6610;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x462690){
return(_0x462690-=0x1)*_0x462690*_0x462690*_0x462690*_0x462690+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x38dd62){
return 0x1>(_0x38dd62*=0x2)?0.5*_0x38dd62*_0x38dd62*_0x38dd62*_0x38dd62*_0x38dd62:0.5*((_0x38dd62-=0x2)*_0x38dd62*_0x38dd62*_0x38dd62*_0x38dd62+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x35fc24){
return-Math['cos'](_0x35fc24*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x48eca6){
return Math['sin'](_0x48eca6*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x2c2512){
return-0.5*(Math['cos'](Math['PI']*_0x2c2512)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x3a6a9d){
return 0x0==_0x3a6a9d?0x0:Math['pow'](0x2,0xa*(_0x3a6a9d-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x2227e0){
return 0x1==_0x2227e0?0x1:-Math['pow'](0x2,-0xa*_0x2227e0)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x1c9ef5){
return 0x0==_0x1c9ef5?0x0:0x1==_0x1c9ef5?0x1:0x1>(_0x1c9ef5*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x1c9ef5-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x1c9ef5-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x3b30be){
return-(Math['sqrt'](0x1-_0x3b30be*_0x3b30be)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x1f1d52){
return Math['sqrt'](0x1- --_0x1f1d52*_0x1f1d52);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0xe89081){
return 0x1>(_0xe89081/=0.5)?-0.5*(Math['sqrt'](0x1-_0xe89081*_0xe89081)-0x1):0.5*(Math['sqrt'](0x1-(_0xe89081-=0x2)*_0xe89081)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x331710){
var _0xd3a627,_0x565a7c=0.1,_0x9c514a=0.4;
if(0x0==_0x331710)return 0x0;
if(0x1==_0x331710)return 0x1;
return _0x9c514a||(_0x9c514a=0.3),!_0x565a7c||0x1>_0x565a7c?(_0x565a7c=0x1,_0xd3a627=_0x9c514a/0x4):_0xd3a627=_0x9c514a/(0x2*Math['PI'])*Math['asin'](0x1/_0x565a7c),-(_0x565a7c*Math['pow'](0x2,0xa*(_0x331710-=0x1))*Math['sin'](0x2*(_0x331710-_0xd3a627)*Math['PI']/_0x9c514a));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x5ee201){
var _0x219837,_0x54be37=0.1,_0x50f10b=0.4;
if(0x0==_0x5ee201)return 0x0;
if(0x1==_0x5ee201)return 0x1;
return _0x50f10b||(_0x50f10b=0.3),!_0x54be37||0x1>_0x54be37?(_0x54be37=0x1,_0x219837=_0x50f10b/0x4):_0x219837=_0x50f10b/(0x2*Math['PI'])*Math['asin'](0x1/_0x54be37),_0x54be37*Math['pow'](0x2,-0xa*_0x5ee201)*Math['sin'](0x2*(_0x5ee201-_0x219837)*Math['PI']/_0x50f10b)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x54b193){
var _0x5b0791,_0x8bd64f=0.1,_0x9d994e=0.4;
if(0x0==_0x54b193)return 0x0;
if(0x1==_0x54b193)return 0x1;
return _0x9d994e||(_0x9d994e=0.3),!_0x8bd64f||0x1>_0x8bd64f?(_0x8bd64f=0x1,_0x5b0791=_0x9d994e/0x4):_0x5b0791=_0x9d994e/(0x2*Math['PI'])*Math['asin'](0x1/_0x8bd64f),0x1>(_0x54b193*=0x2)?-0.5*_0x8bd64f*Math['pow'](0x2,0xa*(_0x54b193-=0x1))*Math['sin'](0x2*(_0x54b193-_0x5b0791)*Math['PI']/_0x9d994e):0.5*_0x8bd64f*Math['pow'](0x2,-0xa*(_0x54b193-=0x1))*Math['sin'](0x2*(_0x54b193-_0x5b0791)*Math['PI']/_0x9d994e)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x5348ff){
return _0x5348ff*_0x5348ff*(2.70158*_0x5348ff-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x286a4d){
return(_0x286a4d-=0x1)*_0x286a4d*(2.70158*_0x286a4d+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x5b6f35){
return 0x1>(_0x5b6f35*=0x2)?0.5*_0x5b6f35*_0x5b6f35*(3.5949095*_0x5b6f35-2.5949095):0.5*((_0x5b6f35-=0x2)*_0x5b6f35*(3.5949095*_0x5b6f35+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x29f2f3){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x29f2f3);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x5b6506){
return(_0x5b6506/=0x1)<0x1/2.75?7.5625*_0x5b6506*_0x5b6506:_0x5b6506<0x2/2.75?7.5625*(_0x5b6506-=1.5/2.75)*_0x5b6506+0.75:_0x5b6506<2.5/2.75?7.5625*(_0x5b6506-=2.25/2.75)*_0x5b6506+0.9375:7.5625*(_0x5b6506-=2.625/2.75)*_0x5b6506+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x577c24){
return 0.5>_0x577c24?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x577c24):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x577c24-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x18b3d8,_0x4aefbd){
var _0x452eb3=_0x18b3d8['length']-0x1,_0x16c3bb=_0x452eb3*_0x4aefbd,_0x4092ec=Math['floor'](_0x16c3bb),_0x37d5e6=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x4aefbd?_0x37d5e6(_0x18b3d8[0x0],_0x18b3d8[0x1],_0x16c3bb):0x1<_0x4aefbd?_0x37d5e6(_0x18b3d8[_0x452eb3],_0x18b3d8[_0x452eb3-0x1],_0x452eb3-_0x16c3bb):_0x37d5e6(_0x18b3d8[_0x4092ec],_0x18b3d8[_0x4092ec+0x1>_0x452eb3?_0x452eb3:_0x4092ec+0x1],_0x16c3bb-_0x4092ec);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x51050c){
this['standing']=!0x1,_0x51050c['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x51050c['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x51050c['collision']['slope']){
var _0x129073=_0x51050c['collision']['slope'];
if(0x0<this['bounciness']){
var _0x45d834=this['vel']['x']*_0x129073['nx']+this['vel']['y']*_0x129073['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x129073['nx']*_0x45d834)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x129073['ny']*_0x45d834)*this['bounciness'];

}else _0x45d834=(this['vel']['x']*_0x129073['x']+this['vel']['y']*_0x129073['y'])/(_0x129073['x']*_0x129073['x']+_0x129073['y']*_0x129073['y']),this['vel']['x']=_0x129073['x']*_0x45d834,this['vel']['y']=_0x129073['y']*_0x45d834,_0x129073=Math['atan2'](_0x129073['x'],_0x129073['y']),_0x129073>this['slopeStanding']['min']&&_0x129073<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x51050c['pos']['x'],this['pos']['y']=_0x51050c['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x10ea51){
for(var _0x511cc9=0x0;
_0x511cc9<this['length'];
++_0x511cc9)if(this[_0x511cc9]===_0x10ea51)return _0x511cc9;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x1dcc32){
this['_tweens']['push'](_0x1dcc32);

},'remove':function(_0x2ae26a){
_0x2ae26a=this['_tweens']['indexOf'](_0x2ae26a),-0x1!==_0x2ae26a&&this['_tweens']['splice'](_0x2ae26a,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x4f0290=0x0,_0x520f11=null;
_0x4f0290<this['_tweens']['length'];
)_0x520f11=this['_tweens'][_0x4f0290],_0x520f11['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x520f11),_0x520f11['pause']()),_0x4f0290++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x5ec1b5=0x0;
_0x5ec1b5<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x5ec1b5]['resume'](),_0x5ec1b5++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x296ba0,_0x28ed71){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x18b9b3=0x0;
for(_0x296ba0=void 0x0!==_0x296ba0?_0x296ba0:ig['game']['tweens']['now']();
_0x18b9b3<this['_tweens']['length'];
)this['_tweens'][_0x18b9b3]['update'](_0x296ba0)||_0x28ed71?_0x18b9b3++:this['_tweens']['splice'](_0x18b9b3,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x798902){
this['_object']=_0x798902;

},'to':function(_0x882286,_0x4af6ad){
return this['_valuesEnd']=_0x882286,void 0x0!==_0x4af6ad&&(this['_duration']=_0x4af6ad),this;

},'start':function(_0x1e97aa){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x1e97aa?_0x1e97aa:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x53bd2d in this['_valuesEnd']){
if(this['_valuesEnd'][_0x53bd2d]instanceof Array){
if(0x0===this['_valuesEnd'][_0x53bd2d]['length'])continue;
this['_valuesEnd'][_0x53bd2d]=[this['_object'][_0x53bd2d]]['concat'](this['_valuesEnd'][_0x53bd2d]);

}void 0x0!==this['_object'][_0x53bd2d]&&(this['_valuesStart'][_0x53bd2d]=this['_object'][_0x53bd2d],!0x1===this['_valuesStart'][_0x53bd2d]instanceof Array&&(this['_valuesStart'][_0x53bd2d]*=0x1),this['_valuesStartRepeat'][_0x53bd2d]=this['_valuesStart'][_0x53bd2d]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x5c55f5=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x5c55f5,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x39cb18=0x0,_0x5b0269=this['_chainedTweens']['length'];
_0x39cb18<_0x5b0269;
_0x39cb18++)this['_chainedTweens'][_0x39cb18]['stop']();

},'delay':function(_0x2cb687){
return this['_delayTime']=_0x2cb687,this;

},'repeat':function(_0x4cdca8){
return this['_repeat']=_0x4cdca8,this;

},'repeatDelay':function(_0x385eda){
return this['_repeatDelayTime']=_0x385eda,this;

},'yoyo':function(_0x5b0d5c){
return this['_yoyo']=_0x5b0d5c,this;

},'easing':function(_0x23b810){
return this['_easingFunction']=_0x23b810,this;

},'interpolation':function(_0x356149){
return this['_interpolationFunction']=_0x356149,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x368614){
return this['_onStartCallback']=_0x368614,this;

},'onUpdate':function(_0xf292ed){
return this['_onUpdateCallback']=_0xf292ed,this;

},'onComplete':function(_0x1f581e){
return this['_onCompleteCallback']=_0x1f581e,this;

},'onStop':function(_0x3ec03e){
return this['_onStopCallback']=_0x3ec03e,this;

},'onPause':function(_0xe5bea3){
return this['_onPauseCallback']=_0xe5bea3,this;

},'onResume':function(_0x5e4000){
return this['_onResumeCallback']=_0x5e4000,this;

},'update':function(_0x406b5d){
var _0x206459,_0x176363,_0x4b7598;
if(_0x406b5d<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x176363=(_0x406b5d-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x176363=0x1<_0x176363?0x1:_0x176363,_0x4b7598=this['_easingFunction'](_0x176363);
for(_0x206459 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x206459]){
var _0x35337a=this['_valuesStart'][_0x206459]||0x0,_0x31c77f=this['_valuesEnd'][_0x206459];
_0x31c77f instanceof Array?this['_object'][_0x206459]=this['_interpolationFunction'](_0x31c77f,_0x4b7598):('string'===typeof _0x31c77f&&(_0x31c77f='+'===_0x31c77f['charAt'](0x0)||'-'===_0x31c77f['charAt'](0x0)?_0x35337a+parseFloat(_0x31c77f):parseFloat(_0x31c77f)),'number'===typeof _0x31c77f&&(this['_object'][_0x206459]=_0x35337a+(_0x31c77f-_0x35337a)*_0x4b7598));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x4b7598);
if(0x1===_0x176363){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x206459 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x206459]&&(this['_valuesStartRepeat'][_0x206459]=_valuesStartRepeat[_0x206459]+parseFloat(_valuesEnd[_0x206459])),this['_yoyo']&&(_0x176363=this['_valuesStartRepeat'][_0x206459],this['_valuesStartRepeat'][_0x206459]=this['_valuesEnd'][_0x206459],this['_valuesEnd'][_0x206459]=_0x176363),this['_valuesStart'][_0x206459]=this['_valuesStartRepeat'][_0x206459];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x406b5d+this['_repeatDelayTime']:_0x406b5d+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x406b5d=0x0;
for(_0x206459=this['_chainedTweens']['length'];
_0x406b5d<_0x206459;
_0x406b5d++)this['_chainedTweens'][_0x406b5d]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x3d44d4=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x494dac,_0x41378a){
var _0x3022ee=_0x494dac['length']-0x1,_0x211933=_0x3022ee*_0x41378a,_0x43cfd5=Math['floor'](_0x211933),_0x3ed960=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x41378a?_0x3ed960(_0x494dac[0x0],_0x494dac[0x1],_0x211933):0x1<_0x41378a?_0x3ed960(_0x494dac[_0x3022ee],_0x494dac[_0x3022ee-0x1],_0x3022ee-_0x211933):_0x3ed960(_0x494dac[_0x43cfd5],_0x494dac[_0x43cfd5+0x1>_0x3022ee?_0x3022ee:_0x43cfd5+0x1],_0x211933-_0x43cfd5);

},'Bezier':function(_0x47f110,_0x420c48){
for(var _0x55365f=0x0,_0x1ab04a=_0x47f110['length']-0x1,_0x8ed831=Math['pow'],_0x3b0d20=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x8798d9=0x0;
_0x8798d9<=_0x1ab04a;
_0x8798d9++)_0x55365f+=_0x8ed831(0x1-_0x420c48,_0x1ab04a-_0x8798d9)*_0x8ed831(_0x420c48,_0x8798d9)*_0x47f110[_0x8798d9]*_0x3b0d20(_0x1ab04a,_0x8798d9);
return _0x55365f;

},'CatmullRom':function(_0x59d6ac,_0x4ab408){
var _0x39b254=_0x59d6ac['length']-0x1,_0x1a8cfd=_0x39b254*_0x4ab408,_0x56b2f2=Math['floor'](_0x1a8cfd),_0x8dea91=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x59d6ac[0x0]===_0x59d6ac[_0x39b254]?(0x0>_0x4ab408&&(_0x56b2f2=Math['floor'](_0x1a8cfd=_0x39b254*(0x1+_0x4ab408))),_0x8dea91(_0x59d6ac[(_0x56b2f2-0x1+_0x39b254)%_0x39b254],_0x59d6ac[_0x56b2f2],_0x59d6ac[(_0x56b2f2+0x1)%_0x39b254],_0x59d6ac[(_0x56b2f2+0x2)%_0x39b254],_0x1a8cfd-_0x56b2f2)):0x0>_0x4ab408?_0x59d6ac[0x0]-(_0x8dea91(_0x59d6ac[0x0],_0x59d6ac[0x0],_0x59d6ac[0x1],_0x59d6ac[0x1],-_0x1a8cfd)-_0x59d6ac[0x0]):0x1<_0x4ab408?_0x59d6ac[_0x39b254]-(_0x8dea91(_0x59d6ac[_0x39b254],_0x59d6ac[_0x39b254],_0x59d6ac[_0x39b254-0x1],_0x59d6ac[_0x39b254-0x1],_0x1a8cfd-_0x39b254)-_0x59d6ac[_0x39b254]):_0x8dea91(_0x59d6ac[_0x56b2f2?_0x56b2f2-0x1:0x0],_0x59d6ac[_0x56b2f2],_0x59d6ac[_0x39b254<_0x56b2f2+0x1?_0x39b254:_0x56b2f2+0x1],_0x59d6ac[_0x39b254<_0x56b2f2+0x2?_0x39b254:_0x56b2f2+0x2],_0x1a8cfd-_0x56b2f2);

},'Utils':{
'Linear':function(_0x4ca8a0,_0x3087b8,_0x229d56){
return(_0x3087b8-_0x4ca8a0)*_0x229d56+_0x4ca8a0;

},'Bernstein':function(_0x45fdd3,_0x2fad8b){
var _0x127849=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x127849(_0x45fdd3)/_0x127849(_0x2fad8b)/_0x127849(_0x45fdd3-_0x2fad8b);

},'Factorial':function(_0x22f7f0){
var _0x34d6db=0x1;
if(_0x3d44d4[_0x22f7f0])return _0x3d44d4[_0x22f7f0];
for(var _0x4c9e56=_0x22f7f0;
0x1<_0x4c9e56;
_0x4c9e56--)_0x34d6db*=_0x4c9e56;
return _0x3d44d4[_0x22f7f0]=_0x34d6db;

},'CatmullRom':function(_0x349552,_0x570a88,_0x2d5fdb,_0x1ea066,_0x413b80){
_0x349552=0.5*(_0x2d5fdb-_0x349552),_0x1ea066=0.5*(_0x1ea066-_0x570a88);
var _0x13b79d=_0x413b80*_0x413b80;
return(0x2*_0x570a88-0x2*_0x2d5fdb+_0x349552+_0x1ea066)*_0x413b80*_0x13b79d+(-0x3*_0x570a88+0x3*_0x2d5fdb-0x2*_0x349552-_0x1ea066)*_0x13b79d+_0x349552*_0x413b80+_0x570a88;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0xe69cf5=getQueryVariable('webview');
if(_0xe69cf5)switch(_0xe69cf5){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0xe69cf5=getQueryVariable('debug'))switch(_0xe69cf5){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x29d726,_0x2b7c99){
this['game']=_0x29d726,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x2b7c99);

},'loadLevel':function(_0x24f93f){
for(var _0x55dfa7 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x5a0c9f=ig['domHandler']['getElementById']('#'+_0x55dfa7);
ig['domHandler']['hide'](_0x5a0c9f);

}return this['currentLevel']=_0x24f93f,this['game']['loadLevel'](this['levels'][_0x24f93f]),!0x0;

},'loadLevelWithoutEntities':function(_0x3120c7){
return this['currentLevel']=_0x3120c7,this['game']['loadLevelWithoutEntities'](this['levels'][_0x3120c7]),!0x0;

},'append':function(_0x2af43c){
return newLevels=[],'object'===typeof _0x2af43c?(_0x2af43c['constructor']===[]['constructor']?newLevels=_0x2af43c:newLevels[0x0]=_0x2af43c,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x117c6b){
var _0x166ec9=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x117c6b&&(_0x166ec9=i);
return 0x0<=_0x166ec9?this['loadLevel'](_0x166ec9):!0x1;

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

},'isSet':function(_0xeba175){
return null!==this['get'](_0xeba175);

},'initUnset':function(_0x1be1f1,_0x2f70ff){
null===this['get'](_0x1be1f1)&&this['set'](_0x1be1f1,_0x2f70ff);

},'get':function(_0x2509c2){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x2509c2));

}catch(_0x256266){
return window['localStorage']['getItem'](_0x2509c2);

}
},'getInt':function(_0x7af732){
return~~this['get'](_0x7af732);

},'getFloat':function(_0xbd279d){
return parseFloat(this['get'](_0xbd279d));

},'getBool':function(_0x2bbdf7){
return!!this['get'](_0x2bbdf7);

},'key':function(_0x3e390e){
return this['isCapable']()?window['localStorage']['key'](_0x3e390e):null;

},'set':function(_0x3d8e67,_0x542ff3){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x3d8e67,JSON['stringify'](_0x542ff3));

}catch(_0x24d6dd){
console['log'](_0x24d6dd);

}
},'setHighest':function(_0x397eb3,_0x458ec7){
_0x458ec7>this['getFloat'](_0x397eb3)&&this['set'](_0x397eb3,_0x458ec7);

},'remove':function(_0x622357){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x622357);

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
ig['soundHandler']['unlockWebAudio']();

},'requestFullscreen':function(){
var _0x558976=document['documentElement'];
_0x558976['requestFullscreen']?_0x558976['requestFullscreen']():_0x558976['webkitRequestFullscreen']?_0x558976['webkitRequestFullscreen']():_0x558976['mozRequestFullScreen']?_0x558976['mozRequestFullScreen']():_0x558976['msRequestFullscreen']?_0x558976['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x3b17fd){
var _0x12f109=ig['Fullscreen']['divs'],_0x208b59;
for(_0x208b59 in _0x12f109)_0x12f109=ig['domHandler']['getElementById']('#'+_0x208b59),ig['domHandler']['hide'](_0x12f109);
return this['parent'](_0x3b17fd);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x5cedda=ig['Fullscreen']['divs'],_0x489735;
for(_0x489735 in _0x5cedda){
var _0x47afba=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x405927=ig['domHandler']['getElementById']('#'+_0x489735),_0x33b79a=_0x5cedda[_0x489735]['entity_pos_x'],_0x63f9a0=_0x5cedda[_0x489735]['entity_pos_y'],_0x3bd12c=_0x5cedda[_0x489735]['width'],_0x49f98f=_0x5cedda[_0x489735]['height'],_0xeb70d2=ig['domHandler']['getElementById']('#canvas'),_0xeb70d2=ig['domHandler']['getOffsets'](_0xeb70d2);
ig['domHandler']['css'](_0x405927,{
'float':'left','position':'absolute','left':Math['floor'](_0xeb70d2['left']+_0x33b79a*_0x47afba)+'px','top':Math['floor'](_0xeb70d2['top']+_0x63f9a0*_0x47afba)+'px','width':Math['floor'](_0x3bd12c*_0x47afba)+'px','height':Math['floor'](_0x49f98f*_0x47afba)+'px','z-index':0x3
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x3dee60,_0x4cd7a3,_0x4a7000){
this['parent'](_0x3dee60,_0x4cd7a3,_0x4a7000),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'show':function(){
var _0x1b6774=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x1b6774&&ig['domHandler']['show'](_0x1b6774);

},'hide':function(){
var _0x5e3d17=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x5e3d17&&ig['domHandler']['hide'](_0x5e3d17);

},'kill':function(){
this['parent']();

},'destroy':function(){
this['parent'](),console['log']('destroy');

},'initSize':function(){
this['size']['x']=this['enterImage']['width'],this['size']['y']=this['enterImage']['height'],this['createClickableLayer'](),this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x1d3ac9=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x1d3ac9?(ig['domHandler']['show'](_0x1d3ac9),ig['domHandler']['attr'](_0x1d3ac9,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0xed91d8,_0x35e50b){
_0xed91d8=this['pos']['x'],_0x35e50b=this['pos']['y'],this['isReady']&&!(this['prevPos']['x']===_0xed91d8&&this['prevPos']['y']===_0x35e50b)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0xed91d8,this['prevPos']['y']=_0x35e50b);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x3bd537=this['identifier'],_0x3cbec7=this['invisImagePath'],_0x3e2ba5=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x3e2ba5,'id',_0x3bd537),ig['domHandler']['attr'](_0x3e2ba5,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x5f2746=ig['domHandler']['create']('a'),_0x16cca7=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x16cca7,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x16cca7,'src',_0x3cbec7),_0x3cbec7=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x77a627=ig['domHandler']['getElementById']('#canvas'),_0x57ae39=ig['domHandler']['getOffsets'](_0x77a627),_0x77a627=_0x57ae39['left'],_0x57ae39=_0x57ae39['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x77a627=Math['floor'](_0x77a627+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x57ae39=Math['floor'](_0x57ae39+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x433a1e=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3cbec7=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x77a627=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x57ae39=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x433a1e=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3cbec7=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x77a627=ig['domHandler']['getElementById']('#canvas'),_0x57ae39=ig['domHandler']['getOffsets'](_0x77a627),_0x77a627=_0x57ae39['left'],_0x57ae39=_0x57ae39['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x77a627=Math['floor'](_0x77a627+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x57ae39=Math['floor'](_0x57ae39+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x433a1e=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3cbec7=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x77a627=Math['floor'](_0x77a627+this['pos']['x']*_0x3cbec7)+'px',_0x57ae39=Math['floor'](_0x57ae39+this['pos']['y']*_0x3cbec7)+'px',_0x433a1e=Math['floor'](this['size']['x']*_0x3cbec7)+'px',_0x3cbec7=Math['floor'](this['size']['y']*_0x3cbec7)+'px');
ig['domHandler']['css'](_0x3e2ba5,{
'float':'left','position':'absolute','left':_0x77a627,'top':_0x57ae39,'width':_0x433a1e,'height':_0x3cbec7,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x3e2ba5,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x5f2746,_0x16cca7),ig['domHandler']['appendChild'](_0x3e2ba5,_0x5f2746),ig['domHandler']['appendToBody'](_0x3e2ba5),ig['Fullscreen']['divs'][_0x3bd537]={

},ig['Fullscreen']['divs'][_0x3bd537]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x3bd537]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x3bd537]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x3bd537]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x421741,_0x1e516c,_0x117627){
switch(_0x117627){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x421741,_0x1e516c);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x421741,_0x1e516c);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x421741,_0x1e516c);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x421741,_0x1e516c);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x421741,_0x1e516c);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x421741,_0x1e516c);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x421741,_0x1e516c);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x421741,_0x1e516c);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x421741,_0x1e516c);
default:return this['toAnchorDefault'](_0x421741,_0x1e516c);

}
},'toAnchorDefault':function(_0x1456d9,_0x242497){
return{
'x':_0x1456d9+(this['width']-this['originalWidth'])/0x2,'y':_0x242497+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x53a80e,_0x599610){
return{
'x':_0x53a80e+this['halfWidth'],'y':_0x599610+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x27dd3f,_0x4e45cc){
return{
'x':_0x27dd3f,'y':_0x4e45cc+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x22714a,_0x23ce3f){
return{
'x':_0x22714a+this['halfWidth'],'y':_0x23ce3f
};

},'toAnchorRightMiddle':function(_0x1db45a,_0x7beb7b){
return{
'x':_0x1db45a+this['width'],'y':_0x7beb7b+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x104479,_0x2563f8){
return{
'x':_0x104479+this['halfWidth'],'y':_0x2563f8+this['height']
};

},'toAnchorTopLeft':function(_0x32c519,_0x288aae){
return{
'x':_0x32c519,'y':_0x288aae
};

},'toAnchorBottomLeft':function(_0x5e35ed,_0x444413){
return{
'x':_0x5e35ed,'y':_0x444413+this['height']
};

},'toAnchorTopRight':function(_0x53c8cf,_0x2b0cec){
return{
'x':_0x53c8cf+this['width'],'y':_0x2b0cec
};

},'toAnchorBottomRight':function(_0x549894,_0x58d80f){
return{
'x':_0x549894+this['width'],'y':_0x58d80f+this['height']
};

},'drawScaledImage':function(_0x3dd3ad,_0x4efe63,_0x41b545,_0x4912e2,_0xd2a527,_0x36b880,_0x387b9b){
_0x36b880||(_0x36b880=0x0),_0x387b9b||(_0x387b9b=0x0);
var _0x26f624=ig['system']['context'];
_0x26f624['save'](),_0x26f624['translate'](_0x4efe63,_0x41b545),(0x1!=_0x4912e2||0x1!=_0xd2a527)&&_0x26f624['scale'](_0x4912e2,_0xd2a527),_0x3dd3ad['draw'](-_0x3dd3ad['width']*_0x36b880,-_0x3dd3ad['height']*_0x387b9b),_0x26f624['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x768f24=window['innerWidth'],_0x133afd=window['innerHeight'],_0x19ec5d=_0x768f24/_0x133afd,_0x35ac58=this['originalResolution']['x']/this['originalResolution']['y'],_0x3217bf=0x0,_0x26eacc=0x0;
this['windowSize']=new Vector2(_0x768f24,_0x133afd),_0x19ec5d<_0x35ac58?(_0x3217bf=this['originalResolution']['x'],_0x26eacc=_0x3217bf/_0x19ec5d,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x26eacc/this['originalResolution']['y']):(_0x26eacc=this['originalResolution']['y'],_0x3217bf=_0x26eacc*_0x19ec5d,ig['responsive']['scaleX']=_0x3217bf/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x768f24/_0x3217bf,_0x133afd/_0x26eacc),this['desktop']['actualResolution']=new Vector2(_0x3217bf,_0x26eacc),this['mobile']['actualResolution']=new Vector2(_0x3217bf,_0x26eacc),this['desktop']['actualSize']=new Vector2(_0x768f24,_0x133afd),this['mobile']['actualSize']=new Vector2(_0x768f24,_0x133afd),ig['responsive']['width']=_0x3217bf,ig['responsive']['height']=_0x26eacc,ig['responsive']['halfWidth']=_0x3217bf/0x2,ig['responsive']['halfHeight']=_0x26eacc/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x51be8=0x0;
_0x51be8<this['coreDivsToResize']['length'];
_0x51be8++){
var _0x563423=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x51be8]),_0x584252=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x19efd8=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x584252&&(_0x584252=0x0),0x0>_0x19efd8&&(_0x19efd8=0x0),ig['domHandler']['resizeOffset'](_0x563423,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x584252,_0x19efd8);

}for(var _0x402c2f in this['adsToResize'])_0x51be8=ig['domHandler']['getElementById']('#'+_0x402c2f),_0x563423=ig['domHandler']['getElementById']('#'+_0x402c2f+'-Box'),_0x584252=(window['innerWidth']-this['adsToResize'][_0x402c2f]['box-width'])/0x2+'px',_0x19efd8=(window['innerHeight']-this['adsToResize'][_0x402c2f]['box-height'])/0x2+'px',_0x51be8&&ig['domHandler']['css'](_0x51be8,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x563423&&ig['domHandler']['css'](_0x563423,{
'left':_0x584252,'top':_0x19efd8
});
_0x51be8=ig['domHandler']['getElementById']('#canvas'),_0x563423=ig['domHandler']['getOffsets'](_0x51be8),_0x51be8=_0x563423['left'],_0x563423=_0x563423['top'],_0x584252=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x402c2f in this['dynamicClickableEntityDivs'])_0x19efd8=ig['domHandler']['getElementById']('#'+_0x402c2f),ig['domHandler']['css'](_0x19efd8,{
'float':'left','position':'absolute','left':Math['floor'](_0x51be8+this['dynamicClickableEntityDivs'][_0x402c2f]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x563423+this['dynamicClickableEntityDivs'][_0x402c2f]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x402c2f]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x402c2f]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x402c2f]['font-size']&&ig['domHandler']['css'](_0x19efd8,{
'font-size':this['dynamicClickableEntityDivs'][_0x402c2f]['font-size']*_0x584252+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),0x1==ig['loader']['status']&&(console['log']('redraw\x20loader'),ig['loader']['draw']()),ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x378b7f=window['innerWidth'],_0xc111b1=window['innerHeight'],_0x218d91=_0x378b7f/_0xc111b1,_0x2661d4=ig['responsive']['originalWidth'],_0x22d226=ig['responsive']['originalHeight'],_0x8d1a71=_0x2661d4/_0x22d226,_0x19a611=Math['max'](_0x2661d4,_0x22d226);
ig['ua']['mobile']&&(_0x19a611=0x280),minSize=Math['min'](_0x2661d4,_0x22d226),_0x218d91>_0x8d1a71?(_0xc111b1>_0x22d226&&(_0xc111b1=_0x22d226),_0x378b7f=Math['floor'](window['innerWidth']/window['innerHeight']*_0xc111b1),_0x378b7f>_0x19a611&&(_0x378b7f=_0x19a611),_0xc111b1=Math['floor'](window['innerHeight']/window['innerWidth']*_0x378b7f)):(_0x378b7f>_0x2661d4&&(_0x378b7f=_0x2661d4),_0xc111b1=Math['floor'](window['innerHeight']/window['innerWidth']*_0x378b7f),_0xc111b1>_0x19a611&&(_0xc111b1=_0x19a611),_0x378b7f=Math['floor'](window['innerWidth']/window['innerHeight']*_0xc111b1)),_0x2661d4=_0x218d91=0x1,window['innerWidth']>_0x19a611&&(_0x218d91=window['innerWidth']/_0x19a611),window['innerHeight']>_0x19a611&&(_0x2661d4=window['innerHeight']/_0x19a611),wgl['system']['engine']['setSize'](_0x378b7f,_0xc111b1),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x218d91,_0x2661d4)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x19a611&&(ig['gameScene']['zoomFactor']=_0x19a611/minSize),ig['wglW']=_0x378b7f,ig['wglH']=_0xc111b1,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x331c96,_0x2698bb,_0x1409cb){
this['parent'](_0x331c96,_0x2698bb,_0x1409cb),this['anchorType']='none',this['anchoredPositionX']=_0x331c96,this['anchoredPositionY']=_0x2698bb;

},'setAnchoredPosition':function(_0x3ba3b7,_0x2fb98b,_0x364e39){
_0x364e39||(_0x364e39='default'),this['anchorType']=_0x364e39,this['anchoredPositionX']=_0x3ba3b7,this['anchoredPositionY']=_0x2fb98b;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x3989f3=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x3989f3['x'],this['pos']['y']=_0x3989f3['y'];

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.textwrapper')['defines'](function(){
ig['Textwrapper']=ig['Class']['extend']({
'textFontSize':0xe,'textFont':'Impact,\x20Charcoal,\x20sans-serif','textLineHeight':0x14,'init':function(_0x50fe1d,_0x158640){
_0x50fe1d&&(this['textSize']=_0x50fe1d,this['textLineHeight']=1.5*_0x50fe1d),_0x158640&&(this['textFont']=_0x158640);

},'wrapText':function(_0x2bf98c,_0xd3004d){
if(!_0x2bf98c||''==_0x2bf98c||0x0>=_0xd3004d)return[];
var _0x1dd570=ig['system']['context'];
_0x1dd570['font']=this['textSize']+'px\x20'+this['textFont'];
var _0x10331d=_0x2bf98c['split']('\x20'),_0x5907ed='',_0x1d3487=[];
if(0x1==_0x10331d['length'])for(var _0x308c2f=0x0;
_0x308c2f<_0x2bf98c['length'];
_0x308c2f++){
var _0x4eeb4c=_0x5907ed+_0x2bf98c[_0x308c2f],_0x30d34e=_0x1dd570['measureText'](_0x4eeb4c),_0x30d34e=_0x30d34e['width'];
_0x30d34e>_0xd3004d&&0x0<_0x308c2f?(_0x1d3487['push'](_0x5907ed),_0x5907ed=_0x2bf98c[_0x308c2f]):_0x5907ed=_0x4eeb4c;

}else{
for(_0x308c2f=0x0;
_0x308c2f<_0x10331d['length'];
_0x308c2f++)_0x4eeb4c=_0x5907ed+_0x10331d[_0x308c2f]+'\x20',_0x30d34e=_0x1dd570['measureText'](_0x4eeb4c),_0x30d34e=_0x30d34e['width'],_0x30d34e>_0xd3004d&&0x0<_0x308c2f?(_0x1d3487['push'](_0x5907ed),_0x5907ed=_0x10331d[_0x308c2f]+'\x20'):_0x5907ed=_0x4eeb4c;

}return _0x1d3487['push'](_0x5907ed),_0x1d3487;

},'drawTextList':function(_0x1e3ff4,_0x514eef,_0x937022){
if(_0x1e3ff4&&_0x1e3ff4['length']&&!(0x0>=_0x1e3ff4['length'])){
for(var _0x1e6d6d=ig['system']['context'],_0xd8802f=0x0,_0x2c79ee=0x0;
_0x2c79ee<_0x1e3ff4['length'];
_0x2c79ee++)_0x1e6d6d['fillText'](_0x1e3ff4[_0x2c79ee],_0x514eef,_0x937022+_0xd8802f),_0xd8802f+=this['textLineHeight'];

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-image-injector')['requires']('impact.image','impact.animation')['defines'](function(){
ig['Image']['inject']({
'tintCache':{

},'load':function(_0xd8ccbe){
ig['packer']&&ig['packer']['isImageInAtlas'](this['path'])?(this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],this['loaded']=ig['packer']['isImageLoadedForPath'](this['path']),_0xd8ccbe&&_0xd8ccbe(this['path'],!0x0)):this['parent'](_0xd8ccbe);

},'reload':function(){
ig['packer']['isImageInAtlas'](this['path'])||this['parent']();

},'resize':function(_0x502b39){
ig['packer']['isImageInAtlas'](this['path'])?console['warn']('PACKER\x20PLUGIN\x20WARNING!\x20:\x20image.scale\x20is\x20not\x20supported,\x20\x0aImage\x20path:'+this['path']):this['parent'](_0x502b39);

},'draw':function(_0x46f5ca,_0x187021,_0x20418c,_0x237964,_0x1b54de,_0x248476,_0x52d8d1,_0xbe0d55){
if(ig['packer']['isImageInAtlas'](this['path'])){
if(!this['atlasImage']&&(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage']))return;
_0x1b54de=_0x1b54de?_0x1b54de:this['width'],_0x248476=_0x248476?_0x248476:this['height'],ig['system']['context']['drawImage'](this['atlasImage'],(_0x20418c?_0x20418c:0x0)+this['frameData']['frame']['x'],(_0x237964?_0x237964:0x0)+this['frameData']['frame']['y'],_0x1b54de,_0x248476,ig['system']['getDrawPos'](_0x46f5ca),ig['system']['getDrawPos'](_0x187021),_0x52d8d1?_0x52d8d1:_0x1b54de,_0xbe0d55?_0xbe0d55:_0x248476);

}else _0x1b54de=_0x1b54de?_0x1b54de:this['width'],_0x248476=_0x248476?_0x248476:this['height'],ig['system']['context']['drawImage'](this['data'],_0x20418c?_0x20418c:0x0,_0x237964?_0x237964:0x0,_0x1b54de,_0x248476,ig['system']['getDrawPos'](_0x46f5ca),ig['system']['getDrawPos'](_0x187021),_0x52d8d1?_0x52d8d1:_0x1b54de,_0xbe0d55?_0xbe0d55:_0x248476);
ig['Image']['drawCount']++;

},'drawImage':function(_0x5391ef,_0x21a176,_0x528313,_0x2dad7b,_0x276585,_0x1a22b7,_0x5c5f60,_0x4f3fa8){
_0x5391ef=_0x5391ef?_0x5391ef:0x0,_0x21a176=_0x21a176?_0x21a176:0x0,0x2>=arguments['length']?this['draw'](_0x5391ef,_0x21a176):0x4>=arguments['length']?(_0x528313=_0x528313?_0x528313:this['width'],_0x2dad7b=_0x2dad7b?_0x2dad7b:this['height'],this['draw'](_0x5391ef,_0x21a176,0x0,0x0,this['width'],this['height'],_0x528313,_0x2dad7b)):(_0x528313=_0x528313?_0x528313:this['width'],_0x2dad7b=_0x2dad7b?_0x2dad7b:this['height'],_0x5c5f60=_0x5c5f60?_0x5c5f60:this['width'],_0x4f3fa8=_0x4f3fa8?_0x4f3fa8:this['height'],this['draw'](_0x276585?_0x276585:0x0,_0x1a22b7?_0x1a22b7:0x0,_0x5391ef,_0x21a176,_0x528313,_0x2dad7b,_0x5c5f60,_0x4f3fa8));

},'drawCtx':function(_0x3a090d,_0x29bd81,_0x3cef0c,_0xb91374,_0x6d8e42,_0x1843c1,_0x4ad7b9,_0x2008ee,_0x9e9817){
if(ig['packer']['isImageInAtlas'](this['path'])){
if(!this['atlasImage']&&(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage']))return;
_0x1843c1=_0x1843c1?_0x1843c1:this['width'],_0x4ad7b9=_0x4ad7b9?_0x4ad7b9:this['height'],_0x3a090d['drawImage'](this['atlasImage'],(_0xb91374?_0xb91374:0x0)+this['frameData']['frame']['x'],(_0x6d8e42?_0x6d8e42:0x0)+this['frameData']['frame']['y'],_0x1843c1,_0x4ad7b9,ig['system']['getDrawPos'](_0x29bd81),ig['system']['getDrawPos'](_0x3cef0c),_0x2008ee?_0x2008ee:_0x1843c1,_0x9e9817?_0x9e9817:_0x4ad7b9);

}else _0x1843c1=_0x1843c1?_0x1843c1:this['width'],_0x4ad7b9=_0x4ad7b9?_0x4ad7b9:this['height'],_0x3a090d['drawImage'](this['data'],_0xb91374?_0xb91374:0x0,_0x6d8e42?_0x6d8e42:0x0,_0x1843c1,_0x4ad7b9,ig['system']['getDrawPos'](_0x29bd81),ig['system']['getDrawPos'](_0x3cef0c),_0x2008ee?_0x2008ee:_0x1843c1,_0x9e9817?_0x9e9817:_0x4ad7b9);
ig['Image']['drawCount']++;

},'drawImageCtx':function(_0x3cd5bb,_0x58f3cd,_0x4586d9,_0x2455e6,_0x11d5c9,_0xab4c38,_0x1f6b06,_0x1936b0,_0x478734){
_0x58f3cd=_0x58f3cd?_0x58f3cd:0x0,_0x4586d9=_0x4586d9?_0x4586d9:0x0,0x2>=arguments['length']?this['drawCtx'](_0x3cd5bb,_0x58f3cd,_0x4586d9):0x5>=arguments['length']?(_0x2455e6=_0x2455e6?_0x2455e6:this['width'],_0x11d5c9=_0x11d5c9?_0x11d5c9:this['height'],this['drawCtx'](_0x3cd5bb,_0x58f3cd,_0x4586d9,0x0,0x0,this['width'],this['height'],_0x2455e6,_0x11d5c9)):(_0x2455e6=_0x2455e6?_0x2455e6:this['width'],_0x11d5c9=_0x11d5c9?_0x11d5c9:this['height'],_0x1936b0=_0x1936b0?_0x1936b0:this['width'],_0x478734=_0x478734?_0x478734:this['height'],this['drawCtx'](_0x3cd5bb,_0xab4c38?_0xab4c38:0x0,_0x1f6b06?_0x1f6b06:0x0,_0x58f3cd,_0x4586d9,_0x2455e6,_0x11d5c9,_0x1936b0,_0x478734));

},'drawTile':function(_0x320bbf,_0x23052c,_0x4ea069,_0x3e73a7,_0x5e3ec9,_0x5cd7bf,_0x2a8345){
if(ig['packer']['isImageInAtlas'](this['path'])){
if(this['atlasImage']||!(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage'])){
_0x5e3ec9=_0x5e3ec9?_0x5e3ec9:_0x3e73a7;
var _0x35242c=Math['floor'](_0x3e73a7),_0x233f60=Math['floor'](_0x5e3ec9),_0x19117b=_0x5cd7bf?-0x1:0x1,_0x2c4ccc=_0x2a8345?-0x1:0x1;
if(_0x5cd7bf||_0x2a8345)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x19117b,_0x2c4ccc);
ig['system']['context']['drawImage'](this['atlasImage'],Math['floor'](_0x4ea069*_0x3e73a7)%this['width']+this['frameData']['frame']['x'],Math['floor'](_0x4ea069*_0x3e73a7/this['width'])*_0x5e3ec9+this['frameData']['frame']['y'],_0x35242c,_0x233f60,ig['system']['getDrawPos'](_0x320bbf)*_0x19117b-(_0x5cd7bf?_0x35242c:0x0),ig['system']['getDrawPos'](_0x23052c)*_0x2c4ccc-(_0x2a8345?_0x233f60:0x0),_0x35242c,_0x233f60),(_0x5cd7bf||_0x2a8345)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}else this['parent'](_0x320bbf,_0x23052c,_0x4ea069,_0x3e73a7,_0x5e3ec9,_0x5cd7bf,_0x2a8345);

},'drawTileTint':function(_0x509e6f,_0x5da525,_0xa06525,_0x2d3a56,_0x2e9fc6,_0x224836,_0x2be097,_0xc254e){
if(_0x509e6f=this['getTintedImageCanvas'](_0x509e6f)){
if(_0x224836=_0x224836?_0x224836:_0x2e9fc6,this['loaded']&&!(_0x2e9fc6>this['width']||_0x224836>this['height'])){
var _0x95eb5a=ig['system']['scale'],_0x359936=Math['floor'](_0x2e9fc6*_0x95eb5a),_0x1d2e0e=Math['floor'](_0x224836*_0x95eb5a),_0x244ef0=_0x2be097?-0x1:0x1,_0x506c9e=_0xc254e?-0x1:0x1;
if(_0x2be097||_0xc254e)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x244ef0,_0x506c9e);
ig['system']['context']['drawImage'](_0x509e6f,Math['floor'](_0x2d3a56*_0x2e9fc6)%this['width']*_0x95eb5a,Math['floor'](_0x2d3a56*_0x2e9fc6/this['width'])*_0x224836*_0x95eb5a,_0x359936,_0x1d2e0e,ig['system']['getDrawPos'](_0x5da525)*_0x244ef0-(_0x2be097?_0x359936:0x0),ig['system']['getDrawPos'](_0xa06525)*_0x506c9e-(_0xc254e?_0x1d2e0e:0x0),_0x359936,_0x1d2e0e),(_0x2be097||_0xc254e)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
},'drawTint':function(_0x213ffa,_0x18d7e3,_0x424523,_0x567836,_0xbf953e,_0xbc7935,_0xd775c2,_0x9502ea,_0x40fc8f){
if(_0x213ffa=this['getTintedImageCanvas'](_0x213ffa))_0xbc7935=_0xbc7935?_0xbc7935:this['width'],_0xd775c2=_0xd775c2?_0xd775c2:this['height'],ig['system']['context']['drawImage'](_0x213ffa,_0x567836?_0x567836:0x0,_0xbf953e?_0xbf953e:0x0,_0xbc7935,_0xd775c2,ig['system']['getDrawPos'](_0x18d7e3),ig['system']['getDrawPos'](_0x424523),_0x9502ea?_0x9502ea:_0xbc7935,_0x40fc8f?_0x40fc8f:_0xd775c2),ig['Image']['drawCount']++;

},'getTintedImageCanvas':function(_0x339816){
if(!this['tintCache'][_0x339816]){
if(ig['packer']['isImageInAtlas'](this['path'])&&!this['atlasImage']&&(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage']))return;
var _0x2f9544=ig['$new']('canvas');
_0x2f9544['width']=this['width'],_0x2f9544['height']=this['height'],this['atlasImage']?_0x2f9544['getContext']('2d')['drawImage'](this['atlasImage'],this['frameData']['frame']['x'],this['frameData']['frame']['y'],this['width'],this['height'],0x0,0x0,this['width'],this['height']):_0x2f9544['getContext']('2d')['drawImage'](this['data'],0x0,0x0,this['width'],this['height'],0x0,0x0,this['width'],this['height']);
for(var _0xd24b9f=_0x2f9544['getContext']('2d'),_0x337e52=_0xd24b9f['getImageData'](0x0,0x0,this['width'],this['height']),_0xf33324=_0x337e52['data'],_0x534108,_0x85c292=_0xf33324['length'],_0x29be71,_0x464f07,_0x4965cc,_0x2c2e43,_0x1c6b17=parseInt(_0x339816['substr'](0x1,0x2),0x10)/0xff,_0x5a6f2d=parseInt(_0x339816['substr'](0x3,0x2),0x10)/0xff,_0x289f7f=parseInt(_0x339816['substr'](0x5,0x2),0x10)/0xff,_0x1a77f3=0x0;
_0x1a77f3<_0x85c292;
_0x1a77f3+=0x4)_0x534108=_0xf33324[_0x1a77f3+0x3]/0xff,_0x2c2e43=_0x534108+0x1-0x1*_0x534108,_0x29be71=_0xf33324[_0x1a77f3]/0xff*_0x534108,_0x464f07=_0xf33324[_0x1a77f3+0x1]/0xff*_0x534108,_0x4965cc=_0xf33324[_0x1a77f3+0x2]/0xff*_0x534108,_0x2c2e43=0xff/_0x2c2e43,_0xf33324[_0x1a77f3]=(_0x29be71*_0x1c6b17+_0x1c6b17*(0x1-_0x534108))*_0x2c2e43,_0xf33324[_0x1a77f3+0x1]=(_0x464f07*_0x5a6f2d+_0x5a6f2d*(0x1-_0x534108))*_0x2c2e43,_0xf33324[_0x1a77f3+0x2]=(_0x4965cc*_0x289f7f+_0x289f7f*(0x1-_0x534108))*_0x2c2e43;
_0xd24b9f['putImageData'](_0x337e52,0x0,0x0),this['tintCache'][_0x339816]=_0x2f9544;

}return this['tintCache'][_0x339816];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-animation-injector')['requires']('impact.image','impact.animation')['defines'](function(){
ig['Animation']['inject']({
'tint':null,'draw':function(_0x325bef,_0x34c10d){
if(this['tint']){
var _0x24e71a=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x325bef>ig['system']['width']||_0x34c10d>ig['system']['height']||(0x0>_0x325bef+_0x24e71a||0x0>_0x34c10d+_0x24e71a)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTileTint'](this['tint'],_0x325bef,_0x34c10d,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x325bef+this['pivot']['x']),ig['system']['getDrawPos'](_0x34c10d+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTileTint'](this['tint'],-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

}else this['parent'](_0x325bef,_0x34c10d);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-plugin')['requires']('plugins.packer.packer-image-injector','plugins.packer.packer-animation-injector')['defines'](function(){
ig['AtlasImage']=ig['Class']['extend']({
'init':function(_0xa68efc){
this['path']=_0xa68efc;

},'load':function(_0x58cfce){
this['loadCallback']=_0x58cfce||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache'];

},'onload':function(){
this['loaded']=!0x0,ig['packer']['refreshImageLoadedStatus'](),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['error']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

}
}),ig['packer']={
'textureJson':[],'textureAtlas':[],'jsonLoadStatus':[],'atlasLoadStatus':[],'textureExistStatus':[],'pathMap':{

},'initCallback':null,'initPacker':function(_0xdb5ba5){
if(window['packerplugin']&&0x0<packerplugin['textures']['length']){
console['log']('Packer\x20Plugin\x201.1.6\x20is\x20enabled,\x20loading\x20'+packerplugin['textures']['length']+'\x20texture\x20atlases...'),ig['packer']['initCallback']=_0xdb5ba5;
for(_0xdb5ba5=0x0;
_0xdb5ba5<packerplugin['textures']['length'];
_0xdb5ba5++)this['textureExistStatus']['push'](0x1);
this['loadAllJson']();

}else console['log']('Packer\x20Plugin\x201.1.6\x20is\x20disabled,\x20loading\x20individual\x20images...'),_0xdb5ba5();

},'loadAllJson':function(){
for(var _0x3d926a=0x0;
_0x3d926a<ig['packer']['textureExistStatus']['length'];
_0x3d926a++)0x1==ig['packer']['textureExistStatus'][_0x3d926a]&&(ig['packer']['textureJson']['push'](null),ig['packer']['textureAtlas']['push'](null),ig['packer']['jsonLoadStatus']['push'](0x1),ig['packer']['atlasLoadStatus']['push'](0x0),ig['packer']['textureJson'][_0x3d926a]=JSON['parse'](window['packerplugin']['json'][packerplugin['textures'][_0x3d926a]]));
ig['packer']['onLoadJsonComplete']();

},'onLoadJsonComplete':function(){
for(var _0x49bd19=0x0;
_0x49bd19<ig['packer']['textureJson']['length'];
_0x49bd19++){
var _0x24c966=ig['packer']['textureJson'][_0x49bd19],_0x38554d;
for(_0x38554d in _0x24c966['frames'])ig['packer']['pathMap'][_0x38554d]={
'path':_0x38554d,'textureIndex':_0x49bd19
};
_0x24c966='media/graphics/packed/'+packerplugin['textures'][_0x49bd19]+'.png',0x0<=packerplugin['textures'][_0x49bd19]['indexOf']('big-jpg')&&(_0x24c966='media/graphics/packed/'+packerplugin['textures'][_0x49bd19]+'.jpg'),_0x24c966=new ig['AtlasImage'](_0x24c966),ig['packer']['textureAtlas'][_0x49bd19]=_0x24c966,ig['addResource'](_0x24c966);

}ig['packer']['initCallback']();

},'isImageInAtlas':function(_0x29e527){
return Object['hasOwnProperty']['call'](ig['packer']['pathMap'],_0x29e527)?!0x0:!0x1;

},'refreshImageLoadedStatus':function(){
for(var _0x18e612 in ig['Image']['cache'])if(Object['hasOwnProperty']['call'](ig['Image']['cache'],_0x18e612)){
var _0x100d0a=ig['Image']['cache'][_0x18e612];
ig['packer']['isImageInAtlas'](_0x100d0a['path'])&&(_0x100d0a['loaded']=ig['packer']['isImageLoadedForPath'](_0x100d0a['path']));

}
},'isImageLoadedForPath':function(_0x351ccb){
return ig['packer']['textureAtlas'][ig['packer']['pathMap'][_0x351ccb]['textureIndex']]['loaded']?!0x0:!0x1;

},'getAtlasImage':function(_0x1858ca){
return _0x1858ca=ig['packer']['pathMap'][_0x1858ca]['textureIndex'],!ig['packer']['textureAtlas'][_0x1858ca]['loaded']?null:ig['packer']['textureAtlas'][_0x1858ca]['data'];

},'getFrameData':function(_0x547cae){
return ig['packer']['textureJson'][ig['packer']['pathMap'][_0x547cae]['textureIndex']]['frames'][_0x547cae];

}
};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x5d447f,_0x53d657,_0x32213c,_0xe39137){
this['r']=_0x5d447f||0x0,this['g']=_0x53d657||0x0,this['b']=_0x32213c||0x0,this['a']=_0xe39137||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x72113b=this['r']['toString'](0x10),_0x3c1162=this['g']['toString'](0x10),_0x5cb07d=this['b']['toString'](0x10);
0x2>_0x72113b['length'];
)_0x72113b='0'+_0x72113b;
for(;
0x2>_0x3c1162['length'];
)_0x3c1162='0'+_0x3c1162;
for(;
0x2>_0x5cb07d['length'];
)_0x5cb07d='0'+_0x5cb07d;
return'#'+_0x72113b+_0x3c1162+_0x5cb07d;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x2bf511,_0x5a6b99,_0x874c96){
this['parent'](_0x2bf511,_0x5a6b99,_0x874c96),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x2bf511=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x5a6b99=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x2bf511['chain'](_0x5a6b99),_0x2bf511['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x1906e6){
for(k in dynamicClickableEntityDivs)if(k==_0x1906e6)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x51c3c1,_0x43ff5a,_0x230faf){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x51c3c1)?(ig['game']['showOverlay']([_0x51c3c1]),$('#'+_0x51c3c1)['find']('[href]')['attr']('href',_0x43ff5a)):this['createClickableOutboundLayer'](_0x51c3c1,_0x43ff5a,'media/graphics/misc/invisible.png',_0x230faf));

},'createClickableOutboundLayer':function(_0x21c2c2,_0x2104d0,_0x25f616,_0x593edd){
var _0x22cee7=ig['$new']('div');
_0x22cee7['id']=_0x21c2c2,document['body']['appendChild'](_0x22cee7),_0x22cee7=$('#'+_0x22cee7['id']),_0x22cee7['css']('float','left'),_0x22cee7['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x517133=window['innerHeight']/mobileHeight,_0x21c0a0=window['innerWidth']/mobileWidth;
_0x22cee7['css']('left',this['pos']['x']*_0x21c0a0),_0x22cee7['css']('top',this['pos']['y']*_0x517133),_0x22cee7['css']('width',this['size']['x']*_0x21c0a0),_0x22cee7['css']('height',this['size']['y']*_0x517133);

}else _0x517133=w/0x2-destW/0x2,_0x21c0a0=h/0x2-destH/0x2,console['log'](_0x517133,_0x21c0a0),_0x22cee7['css']('left',_0x517133+this['pos']['x']*multiplier),_0x22cee7['css']('top',_0x21c0a0+this['pos']['y']*multiplier),_0x22cee7['css']('width',this['size']['x']*multiplier),_0x22cee7['css']('height',this['size']['y']*multiplier);
_0x593edd?_0x22cee7['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x2104d0+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x25f616+'\x27></a>'):_0x22cee7['html']('<a\x20href=\x27'+_0x2104d0+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x25f616+'\x27></a>'),dynamicClickableEntityDivs[_0x21c2c2]={

},dynamicClickableEntityDivs[_0x21c2c2]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x21c2c2]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x21c2c2]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x21c2c2]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'centeredScale':!0x0,'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'isEnabled':!0x0,'init':function(_0x35259c,_0x4f2737,_0x463fe7){
this['parent'](_0x35259c,_0x4f2737,_0x463fe7),!ig['global']['wm']&&!isNaN(_0x463fe7['zIndex'])&&(this['zIndex']=_0x463fe7['zIndex']),_0x35259c=Math['floor'](0x100*Math['random']()),_0x4f2737=Math['floor'](0x100*Math['random']()),_0x463fe7=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x35259c+','+_0x463fe7+','+_0x4f2737+',1)';

},'clicked':function(){
throw'no\x20implementation\x20on\x20clicked()';

},'clicking':function(){

},'released':function(){
throw'no\x20implementation\x20on\x20released()';

},'over':function(){

},'leave':function(){

},'update':function(){
this['parent']();

},'satCollisionDetection':function(){
if(ig['input']['pressed']('click'))for(var _0x18ff6f=0x0;
_0x18ff6f<ig['game']['getEntitiesByType'](EntityPointer)['length'];
_0x18ff6f++){
var _0x146180=ig['game']['getEntitiesByType'](EntityPointer)[_0x18ff6f];
ig['game']['sat']['simpleShapeIntersect'](this['getSAT'](),_0x146180['getSAT']())&&this['clicked']();

}
},'collisionDetection':function(){
if(ig['input']['pressed']('click'))for(var _0x382b41=0x0;
_0x382b41<ig['game']['getEntitiesByType'](EntityPointer)['length'];
_0x382b41++){
var _0x19589d=ig['game']['getEntitiesByType'](EntityPointer)[_0x382b41];
ig['game']['collision']['polyPoly'](this['getVertices'](),_0x19589d['getVertices']())&&this['clicked']();

}
},'getVertices':function(){
this['pos']['x']+=ig['game']['screen']['x'],this['pos']['y']+=ig['game']['screen']['y'];
var _0xa5ce11=[];
return _0xa5ce11[0x0]={
'x':this['pos']['x'],'y':this['pos']['y']
},_0xa5ce11[0x1]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']
},_0xa5ce11[0x2]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']+this['size']['y']
},_0xa5ce11[0x3]={
'x':this['pos']['x'],'y':this['pos']['y']+this['size']['y']
},_0xa5ce11;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0xd701aa){
this['pos']=new Vector2(_0xd701aa['pos']['x'],_0xd701aa['pos']['y']),this['size']=new Vector2(_0xd701aa['size']['x'],_0xd701aa['size']['y']);
var _0x5c04ea='more-games',_0x28751e='www.google.com',_0x284fd9=!0x1;
_0xd701aa['div_layer_name']&&(_0x5c04ea=_0xd701aa['div_layer_name']),_0xd701aa['link']&&(_0x28751e=_0xd701aa['link']),_0xd701aa['newWindow']&&(_0x284fd9=_0xd701aa['newWindow']),this['createClickableLayer'](_0x5c04ea,_0x28751e,_0x284fd9);

},'createClickableLayer':function(_0x97bebd,_0x148f26,_0x5090d2){
this['identifier']=_0x97bebd;
var _0x10cd62=ig['domHandler']['getElementById']('#'+_0x97bebd);
_0x10cd62?(ig['domHandler']['show'](_0x10cd62),ig['domHandler']['attr'](_0x10cd62,'href',_0x148f26)):this['createClickableOutboundLayer'](_0x97bebd,_0x148f26,this['invisImagePath'],_0x5090d2);

},'update':function(_0x59880f,_0x59dc37){
this['pos']['x']==_0x59880f&&this['pos']['y']==_0x59dc37||(this['pos']['x']=_0x59880f,this['pos']['y']=_0x59dc37,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0x38aa4a,_0x3988c4,_0x149bfa,_0x45bd40){
var _0x8d2c95=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x8d2c95,'id',_0x38aa4a);
var _0x53e7ae=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x8d2c95,'mousedown',function(_0x5ee6ed){
_0x5ee6ed['preventDefault']();

}),_0x45bd40?(ig['domHandler']['attr'](_0x53e7ae,'href',_0x3988c4),ig['domHandler']['attr'](_0x53e7ae,'target','_blank')):ig['domHandler']['attr'](_0x53e7ae,'href',_0x3988c4),_0x3988c4=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x3988c4,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x3988c4,'src',_0x149bfa),_0x149bfa=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x45bd40=ig['domHandler']['getElementById']('#canvas');
var _0x3259cf=ig['domHandler']['getOffsets'](_0x45bd40);
_0x45bd40=_0x3259cf['left'],_0x3259cf=_0x3259cf['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag']){
_0x45bd40=Math['floor'](_0x45bd40+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
var _0x3259cf=Math['floor'](_0x3259cf+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x18946e=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
_0x149bfa=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';

}else _0x45bd40=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3259cf=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x18946e=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x149bfa=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x45bd40=ig['domHandler']['getElementById']('#canvas'),_0x3259cf=ig['domHandler']['getOffsets'](_0x45bd40),_0x45bd40=_0x3259cf['left'],_0x3259cf=_0x3259cf['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x45bd40=Math['floor'](_0x45bd40+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3259cf=Math['floor'](_0x3259cf+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x18946e=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x149bfa=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x45bd40=Math['floor'](_0x45bd40+this['pos']['x']*_0x149bfa)+'px',_0x3259cf=Math['floor'](_0x3259cf+this['pos']['y']*_0x149bfa)+'px',_0x18946e=Math['floor'](this['size']['x']*_0x149bfa)+'px',_0x149bfa=Math['floor'](this['size']['y']*_0x149bfa)+'px');
ig['domHandler']['css'](_0x8d2c95,{
'float':'left','position':'absolute','left':_0x45bd40,'top':_0x3259cf,'width':_0x18946e,'height':_0x149bfa,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x8d2c95,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x53e7ae,_0x3988c4),ig['domHandler']['appendChild'](_0x8d2c95,_0x53e7ae),ig['domHandler']['appendToBody'](_0x8d2c95),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x38aa4a]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x38aa4a]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x38aa4a]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x38aa4a]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x38aa4a]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x29143d,_0xe30a11,_0x23d991){
this['parent'](_0x29143d,_0xe30a11,_0x23d991);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x23d991&&_0x23d991['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x23d991['div_layer_name']?_0x23d991['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x1e9ad6=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x1e9ad6);

},'hide':function(){
var _0x483f04=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x483f04);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x3f5c90,_0x5ca886,_0x14ab50){
this['parent'](_0x3f5c90,_0x5ca886,_0x14ab50);
if(_0x14ab50)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x3f5c90=_0x14ab50['div_layer_name'],console['log']('settings.centralize:',_0x14ab50['centralize']),_0x14ab50['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x3f5c90='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x3f5c90,'centralize':centralize
});

}catch(_0x4da52a){
console['log'](_0x4da52a);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/menu/moregames-button.png',0xa0,0x9e),'size':{
'x':0xa0,'y':0x9e
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x38e29a,_0xddd886,_0x493ff3){
this['parent'](_0x38e29a,_0xddd886,_0x493ff3),ig['global']['wm']||(this['div_layer_name']=_0x493ff3['div_layer_name']?_0x493ff3['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent'](),this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x1c14ad=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x1c14ad&&ig['domHandler']['show'](_0x1c14ad);

},'hide':function(){
var _0x1296f5=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x1296f5&&ig['domHandler']['hide'](_0x1296f5);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x462501){
this['objectArray']['push'](_0x462501);

},'clickObject':function(_0x58b179){
this['isFirstPressed']&&'function'==typeof _0x58b179['clicked']&&(_0x58b179['clicked'](),this['addToClickedObjectList'](_0x58b179)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x58b179['clicking']&&_0x58b179['clicking'](),this['isReleased']&&'function'==typeof _0x58b179['released']&&(_0x58b179['released'](),this['removeFromClickedObjectList'](_0x58b179));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x149000=null,_0x44ce19=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x44ce19&&(_0x44ce19=this['objectArray'][a]['zIndex'],_0x149000=this['objectArray'][a]);
if(null!=_0x149000)null!=this['hoveringItem']?this['hoveringItem']!=_0x149000&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x149000['over']&&_0x149000['over']()):'function'==typeof _0x149000['over']&&_0x149000['over'](),this['hoveringItem']=_0x149000,this['clickObject'](_0x149000),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x149000=0x0;
_0x149000<this['clickedObjectList']['length'];
_0x149000++)_0x44ce19=this['clickedObjectList'][_0x149000],'function'==typeof _0x44ce19['releasedOutside']&&_0x44ce19['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x3d08cd){
this['clickedObjectList']['push'](_0x3d08cd);

},'removeFromClickedObjectList':function(_0x33a66c){
for(var _0x258925=[],_0x106300=0x0;
_0x106300<this['clickedObjectList']['length'];
_0x106300++){
var _0x501b58=this['clickedObjectList'][_0x106300];
_0x501b58!=_0x33a66c&&_0x258925['push'](_0x501b58);

}this['clickedObjectList']=_0x258925;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x156f2f,_0x5615b5,_0x502579){
this['parent'](_0x156f2f,_0x5615b5,_0x502579);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x204f59,_0x3d3df4,_0x3b2341){
this['parent'](_0x204f59,_0x3d3df4,_0x3b2341),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x233cc0){
for(k in dynamicClickableEntityDivs)if(k==_0x233cc0)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x185355,_0x3b39e8,_0x6d89bc){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x185355)?(ig['game']['showOverlay']([_0x185355]),$('#'+_0x185355)['find']('[href]')['attr']('href',_0x3b39e8)):this['createClickableOutboundLayer'](_0x185355,_0x3b39e8,'media/graphics/misc/invisible.png',_0x6d89bc));

},'createClickableOutboundLayer':function(_0x3c1cc3,_0x4a0c8f,_0xabc011,_0x13d445){
var _0x413a3f=ig['$new']('div');
_0x413a3f['id']=_0x3c1cc3,document['body']['appendChild'](_0x413a3f),$('#'+_0x413a3f['id'])['css']('float','left'),$('#'+_0x413a3f['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x413a3f['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x413a3f['id'])['css']('position','absolute');
var _0x5b2e80=w/0x2-destW/0x2,_0x582ee8=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x413a3f['id'])['css']('left',this['pos']['x']),$('#'+_0x413a3f['id'])['css']('top',this['pos']['y'])):($('#'+_0x413a3f['id'])['css']('left',_0x5b2e80+this['pos']['x']*multiplier),$('#'+_0x413a3f['id'])['css']('top',_0x582ee8+this['pos']['y']*multiplier)),_0x13d445?$('#'+_0x413a3f['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x4a0c8f+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xabc011+'\x27></a>'):$('#'+_0x413a3f['id'])['html']('<a\x20href=\x27'+_0x4a0c8f+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xabc011+'\x27></a>'),dynamicClickableEntityDivs[_0x3c1cc3]={

},dynamicClickableEntityDivs[_0x3c1cc3]['width']=$('#'+_0x413a3f['id'])['width'](),dynamicClickableEntityDivs[_0x3c1cc3]['height']=$('#'+_0x413a3f['id'])['height'](),dynamicClickableEntityDivs[_0x3c1cc3]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x3c1cc3]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x49048d=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x49048d['length'];
i++)_0x49048d[i]!=this&&(_0x49048d[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x432273=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x432273['length'];
i++)_0x432273[i]!=this&&(_0x432273[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.database.buildingdb')['defines'](function(){
ig['buildingdb']={
'Building0':{
'BuildingName':_STRINGS['Game']['BuildingName'][0x0],'BaseCost':0xf,'BaseCPS':0.1
},'Building1':{
'BuildingName':_STRINGS['Game']['BuildingName'][0x1],'BaseCost':0x64,'BaseCPS':0x1
},'Building2':{
'BuildingName':_STRINGS['Game']['BuildingName'][0x2],'BaseCost':0x44c,'BaseCPS':0x8
},'Building3':{
'BuildingName':_STRINGS['Game']['BuildingName'][0x3],'BaseCost':0x2ee0,'BaseCPS':0x2f
},'Building4':{
'BuildingName':_STRINGS['Game']['BuildingName'][0x4],'BaseCost':0x1fbd0,'BaseCPS':0x104
}
};

}),ig['baked']=!0x0,ig['module']('game.database.upgradedb')['defines'](function(){
ig['upgradedb']={
'Building0':[{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x202','Req':0x1,'Price':0x64,'Exp':0x0
},{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x203','Req':0x1,'Price':0x1f4,'Exp':0x0
},{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x204','Req':0xa,'Price':0xa,'Exp':0x3
},{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x205','Req':0x19,'Price':0x64,'Exp':0x3
},{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x206','Req':0x32,'Price':0xa,'Exp':0x6
},{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x207','Req':0x64,'Price':0x64,'Exp':0x6
},{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x208','Req':0x96,'Price':0x1,'Exp':0x9
},{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x209','Req':0xc8,'Price':0xa,'Exp':0x9
},{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x2010','Req':0xfa,'Price':0xa,'Exp':0xc
},{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x2011','Req':0x12c,'Price':0xa,'Exp':0xf
},{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x2012','Req':0x15e,'Price':0xa,'Exp':0x12,'Desc':'The\x20mouse\x20and\x20cursors\x20are\x20twice\x20as\x20efficient.'
},{
'Name':_STRINGS['Game']['BuildingName'][0x0]+_STRINGS['Game']['Upgrade']+'\x2013','Req':0x190,'Price':0xa,'Exp':0x15
}],'Building1':[{
'Name':_STRINGS['Game']['BuildingName'][0x1]+_STRINGS['Game']['Upgrade']+'\x202','Req':0x1,'Price':0x1,'Exp':0x3
},{
'Name':_STRINGS['Game']['BuildingName'][0x1]+_STRINGS['Game']['Upgrade']+'\x203','Req':0x5,'Price':0x5,'Exp':0x3
},{
'Name':_STRINGS['Game']['BuildingName'][0x1]+_STRINGS['Game']['Upgrade']+'\x204','Req':0x19,'Price':0x32,'Exp':0x3
},{
'Name':_STRINGS['Game']['BuildingName'][0x1]+_STRINGS['Game']['Upgrade']+'\x205','Req':0x32,'Price':0x5,'Exp':0x6
},{
'Name':_STRINGS['Game']['BuildingName'][0x1]+_STRINGS['Game']['Upgrade']+'\x206','Req':0x64,'Price':0x1f4,'Exp':0x6
},{
'Name':_STRINGS['Game']['BuildingName'][0x1]+_STRINGS['Game']['Upgrade']+'\x207','Req':0x96,'Price':0x32,'Exp':0x9
},{
'Name':_STRINGS['Game']['BuildingName'][0x1]+_STRINGS['Game']['Upgrade']+'\x208','Req':0xc8,'Price':0x32,'Exp':0xc
},{
'Name':_STRINGS['Game']['BuildingName'][0x1]+_STRINGS['Game']['Upgrade']+'\x209','Req':0xfa,'Price':0x32,'Exp':0xf
},{
'Name':_STRINGS['Game']['BuildingName'][0x1]+_STRINGS['Game']['Upgrade']+'\x2010','Req':0x12c,'Price':0x32,'Exp':0x12
},{
'Name':_STRINGS['Game']['BuildingName'][0x1]+_STRINGS['Game']['Upgrade']+'\x2011','Req':0x15e,'Price':0x32,'Exp':0x15
},{
'Name':_STRINGS['Game']['BuildingName'][0x1]+_STRINGS['Game']['Upgrade']+'\x2012','Req':0x190,'Price':0x1f4,'Exp':0x18
}],'Building2':[{
'Name':_STRINGS['Game']['BuildingName'][0x2]+_STRINGS['Game']['Upgrade']+'\x202','Req':0x1,'Price':0xb,'Exp':0x3
},{
'Name':_STRINGS['Game']['BuildingName'][0x2]+_STRINGS['Game']['Upgrade']+'\x203','Req':0x5,'Price':0x37,'Exp':0x3
},{
'Name':_STRINGS['Game']['BuildingName'][0x2]+_STRINGS['Game']['Upgrade']+'\x204','Req':0x19,'Price':0x226,'Exp':0x3
},{
'Name':_STRINGS['Game']['BuildingName'][0x2]+_STRINGS['Game']['Upgrade']+'\x205','Req':0x32,'Price':0x37,'Exp':0x6
},{
'Name':_STRINGS['Game']['BuildingName'][0x2]+_STRINGS['Game']['Upgrade']+'\x206','Req':0x64,'Price':5.5,'Exp':0x9
},{
'Name':_STRINGS['Game']['BuildingName'][0x2]+_STRINGS['Game']['Upgrade']+'\x207','Req':0x96,'Price':0x226,'Exp':0x9
},{
'Name':_STRINGS['Game']['BuildingName'][0x2]+_STRINGS['Game']['Upgrade']+'\x208','Req':0xc8,'Price':0x226,'Exp':0xc
},{
'Name':_STRINGS['Game']['BuildingName'][0x2]+_STRINGS['Game']['Upgrade']+'\x209','Req':0xfa,'Price':0x226,'Exp':0xf
},{
'Name':_STRINGS['Game']['BuildingName'][0x2]+_STRINGS['Game']['Upgrade']+'\x2010','Req':0x12c,'Price':0x226,'Exp':0x12
},{
'Name':_STRINGS['Game']['BuildingName'][0x2]+_STRINGS['Game']['Upgrade']+'\x2011','Req':0x15e,'Price':0x226,'Exp':0x15
},{
'Name':_STRINGS['Game']['BuildingName'][0x2]+_STRINGS['Game']['Upgrade']+'\x2012','Req':0x190,'Price':5.5,'Exp':0x1b
}],'Building3':[{
'Name':_STRINGS['Game']['BuildingName'][0x3]+_STRINGS['Game']['Upgrade']+'\x202','Req':0x1,'Price':0x78,'Exp':0x3
},{
'Name':_STRINGS['Game']['BuildingName'][0x3]+_STRINGS['Game']['Upgrade']+'\x203','Req':0x5,'Price':0x258,'Exp':0x3
},{
'Name':_STRINGS['Game']['BuildingName'][0x3]+_STRINGS['Game']['Upgrade']+'\x204','Req':0x19,'Price':0x6,'Exp':0x6
},{
'Name':_STRINGS['Game']['BuildingName'][0x3]+_STRINGS['Game']['Upgrade']+'\x205','Req':0x32,'Price':0x258,'Exp':0x6
},{
'Name':_STRINGS['Game']['BuildingName'][0x3]+_STRINGS['Game']['Upgrade']+'\x206','Req':0x64,'Price':0x3c,'Exp':0x9
},{
'Name':_STRINGS['Game']['BuildingName'][0x3]+_STRINGS['Game']['Upgrade']+'\x207','Req':0x96,'Price':0x6,'Exp':0xc
},{
'Name':_STRINGS['Game']['BuildingName'][0x3]+_STRINGS['Game']['Upgrade']+'\x208','Req':0xc8,'Price':0x6,'Exp':0xf
},{
'Name':_STRINGS['Game']['BuildingName'][0x3]+_STRINGS['Game']['Upgrade']+'\x209','Req':0xfa,'Price':0x6,'Exp':0x12
},{
'Name':_STRINGS['Game']['BuildingName'][0x3]+_STRINGS['Game']['Upgrade']+'\x2010','Req':0x12c,'Price':0x6,'Exp':0x15
},{
'Name':_STRINGS['Game']['BuildingName'][0x3]+_STRINGS['Game']['Upgrade']+'\x2011','Req':0x15e,'Price':0x6,'Exp':0x18
},{
'Name':_STRINGS['Game']['BuildingName'][0x3]+_STRINGS['Game']['Upgrade']+'\x2012','Req':0x190,'Price':0x3c,'Exp':0x1b
}],'Building4':[{
'Name':_STRINGS['Game']['BuildingName'][0x4]+_STRINGS['Game']['Upgrade']+'\x202','Req':0x1,'Price':1.3,'Exp':0x6
},{
'Name':_STRINGS['Game']['BuildingName'][0x4]+_STRINGS['Game']['Upgrade']+'\x203','Req':0x5,'Price':6.4,'Exp':0x6
},{
'Name':_STRINGS['Game']['BuildingName'][0x4]+_STRINGS['Game']['Upgrade']+'\x204','Req':0x19,'Price':0x41,'Exp':0x6
},{
'Name':_STRINGS['Game']['BuildingName'][0x4]+_STRINGS['Game']['Upgrade']+'\x205','Req':0x32,'Price':6.5,'Exp':0x9
},{
'Name':_STRINGS['Game']['BuildingName'][0x4]+_STRINGS['Game']['Upgrade']+'\x206','Req':0x64,'Price':0x28a,'Exp':0x9
},{
'Name':_STRINGS['Game']['BuildingName'][0x4]+_STRINGS['Game']['Upgrade']+'\x207','Req':0x96,'Price':0x41,'Exp':0xc
},{
'Name':_STRINGS['Game']['BuildingName'][0x4]+_STRINGS['Game']['Upgrade']+'\x208','Req':0xc8,'Price':0x41,'Exp':0xf
},{
'Name':_STRINGS['Game']['BuildingName'][0x4]+_STRINGS['Game']['Upgrade']+'\x209','Req':0xfa,'Price':0x41,'Exp':0x12
},{
'Name':_STRINGS['Game']['BuildingName'][0x4]+_STRINGS['Game']['Upgrade']+'\x2010','Req':0x12c,'Price':0x41,'Exp':0x15
},{
'Name':_STRINGS['Game']['BuildingName'][0x4]+_STRINGS['Game']['Upgrade']+'\x2011','Req':0x15e,'Price':0x41,'Exp':0x18
},{
'Name':_STRINGS['Game']['BuildingName'][0x4]+_STRINGS['Game']['Upgrade']+'\x2012','Req':0x190,'Price':0x28a,'Exp':0x1b
}]
};

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x2aa939,_0x4f5294,_0x2a09f5){
this['parent'](_0x2aa939,_0x4f5294,_0x2a09f5),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x1afa07,_0x485bd7,_0x2c8638,_0x5d3953,_0x26e0ec){
return _0x1afa07={
'x':_0x485bd7,'y':_0x2c8638,'width':_0x5d3953,'height':_0x26e0ec,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x1afa07
},this['objects']['push'](_0x1afa07),_0x1afa07;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x43ada7=ig['system']['tick'];
_0x43ada7>0x1/0x3c&&(_0x43ada7=0x1/0x3c),this['updateLocalTween'](_0x43ada7),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x351ccd){

}
},'addLocalDelayedCall':function(_0x4606db,_0xe1348a){
this['addLocalTweenTo'](null,{

},_0x4606db,this['easeNone'],0x0,_0xe1348a);

},'addLocalTweenTo':function(_0x3c5ff0,_0x2c3863,_0x2d2f3e,_0xeaaf13,_0x2dccb8,_0x1fd54f){
'undefined'==typeof _0x2dccb8&&(_0x2dccb8=0x0),'undefined'==typeof _0xeaaf13&&(_0xeaaf13=this['easeNone']),'undefined'==typeof _0x1fd54f&&(_0x1fd54f=null),_0x2d2f3e={
'obj':_0x3c5ff0,'endProperties':_0x2c3863,'duration':_0x2d2f3e,'easing':_0xeaaf13,'delay':_0x2dccb8,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x1fd54f
};
for(var _0x478a5b in _0x2c3863)Object['hasOwnProperty']['call'](_0x2c3863,_0x478a5b)&&(_0x2d2f3e['startProperties'][_0x478a5b]=_0x3c5ff0[_0x478a5b],_0x2d2f3e['deltaProperties'][_0x478a5b]=_0x2c3863[_0x478a5b]-_0x3c5ff0[_0x478a5b]);
this['localTweens']['push'](_0x2d2f3e);

},'updateLocalTween':function(_0x5ec140){
for(var _0x291b4b=0x0;
_0x291b4b<this['localTweens']['length'];
_0x291b4b++){
var _0x588579=this['localTweens'][_0x291b4b];
if(0x0<_0x588579['delay'])_0x588579['delay']-=_0x5ec140;
else{
_0x588579['elapsed']+=_0x5ec140;
for(var _0x5ef880 in _0x588579['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x588579['deltaProperties'],_0x5ef880)){
var _0x458fd5=_0x588579['deltaProperties'][_0x5ef880],_0x1a80a9=_0x588579['startProperties'][_0x5ef880],_0x2b7a16=_0x588579['easing'],_0x14751d=_0x588579['elapsed']/_0x588579['duration'];
0x1<_0x14751d&&(_0x14751d=0x1),_0x14751d=_0x2b7a16(_0x14751d),_0x588579['obj'][_0x5ef880]=_0x1a80a9+_0x458fd5*_0x14751d;

}if(_0x588579['elapsed']>=_0x588579['duration']&&(this['localTweens']['splice'](_0x291b4b,0x1),_0x291b4b--,_0x588579['onComplete']))_0x588579['onComplete']();

}
}
},'quadOut':function(_0x503091){
return-_0x503091*(_0x503091-0x2);

},'quartOut':function(_0x3fc6cc){
return-(--_0x3fc6cc*_0x3fc6cc*_0x3fc6cc*_0x3fc6cc-0x1);

},'backOut':function(_0x39756b){
return(_0x39756b-=0x1)*_0x39756b*(2.70158*_0x39756b+1.70158)+0x1;

},'easeNone':function(_0x288cdd){
return _0x288cdd;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x33e505=ig['system']['context'];
_0x33e505['fillStyle']='#ffffff',_0x33e505['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x33e505=0x0;
_0x33e505<this['objects']['length'];
_0x33e505++){
var _0x2d44e0=this['objects'][_0x33e505];
0x1<_0x2d44e0['alpha']&&(_0x2d44e0['alpha']=0x1);
if(0x0!=_0x2d44e0['scaleX']&&0x0!=_0x2d44e0['scaleY']&&0x0<_0x2d44e0['alpha'])this[_0x2d44e0['drawFunctionName']](_0x2d44e0);

}
}
},'drawLogoShield':function(_0x10db29){
this['logoCanvas']||(this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=0x2*Math['max'](ig['system']['width'],ig['system']['height']),this['logoCanvas']['height']=0x2*Math['max'](ig['system']['width'],ig['system']['height']));
var _0x4fe8b9=this['logoCanvas']['getContext']('2d'),_0x31d1d8=_0x10db29['width']*_0x10db29['scaleX'],_0xc4490e=_0x10db29['height']*_0x10db29['scaleY'],_0x82d4bc=0x0,_0x2ddcfb=0x0;
_0x4fe8b9['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x4fe8b9['save'](),_0x4fe8b9['fillStyle']='#e35026',_0x4fe8b9['beginPath'](),_0x4fe8b9['moveTo'](_0x82d4bc+0.06*_0x31d1d8,_0x2ddcfb),_0x4fe8b9['lineTo'](_0x82d4bc+0.94*_0x31d1d8,_0x2ddcfb),_0x4fe8b9['lineTo'](_0x82d4bc+0.86*_0x31d1d8,_0x2ddcfb+0.89*_0xc4490e),_0x4fe8b9['lineTo'](_0x82d4bc+0.5*_0x31d1d8,_0x2ddcfb+_0xc4490e),_0x4fe8b9['lineTo'](_0x82d4bc+0.14*_0x31d1d8,_0x2ddcfb+0.89*_0xc4490e),_0x4fe8b9['closePath'](),_0x4fe8b9['fill'](),_0x4fe8b9['fillStyle']='#ee652b',_0x4fe8b9['beginPath'](),_0x4fe8b9['moveTo'](_0x82d4bc+0.5*_0x31d1d8,_0x2ddcfb+0.07*_0xc4490e),_0x4fe8b9['lineTo'](_0x82d4bc+0.86*_0x31d1d8,_0x2ddcfb+0.07*_0xc4490e),_0x4fe8b9['lineTo'](_0x82d4bc+0.79*_0x31d1d8,_0x2ddcfb+0.84*_0xc4490e),_0x4fe8b9['lineTo'](_0x82d4bc+0.5*_0x31d1d8,_0x2ddcfb+0.92*_0xc4490e),_0x4fe8b9['closePath'](),_0x4fe8b9['fill'](),_0x4fe8b9['restore'](),_0x82d4bc=ig['system']['width']/0x2+_0x10db29['x']-_0x31d1d8/0x2,_0x2ddcfb=ig['system']['height']/0x2+_0x10db29['y']-_0xc4490e/0x2,_0x4fe8b9=ig['system']['context'],_0x4fe8b9['globalAlpha']=_0x10db29['alpha'],_0x4fe8b9['drawImage'](this['logoCanvas'],0x0,0x0,_0x31d1d8,_0xc4490e,_0x82d4bc,_0x2ddcfb,_0x31d1d8,_0xc4490e),_0x4fe8b9['globalAlpha']=0x1;

},'drawLetterM':function(_0x1ec4e9){
var _0x53eee8=ig['system']['context'],_0x2c6ba1=_0x1ec4e9['width']*_0x1ec4e9['scaleX'],_0x430d9b=_0x1ec4e9['height']*_0x1ec4e9['scaleY'],_0x32a8b5=ig['system']['width']/0x2+_0x1ec4e9['x']-_0x2c6ba1/0x2,_0x14335f=ig['system']['height']/0x2+_0x1ec4e9['y']-_0x430d9b/0x2;
_0x53eee8['save'](),_0x53eee8['globalAlpha']=_0x1ec4e9['alpha'],_0x53eee8['fillStyle']='#ffffff',_0x53eee8['beginPath'](),_0x53eee8['moveTo'](_0x32a8b5+0.25*_0x2c6ba1,_0x14335f+0.2*_0x430d9b),_0x53eee8['lineTo'](_0x32a8b5+0.4*_0x2c6ba1,_0x14335f+0.2*_0x430d9b),_0x53eee8['lineTo'](_0x32a8b5+0.5*_0x2c6ba1,_0x14335f+0.37*_0x430d9b),_0x53eee8['lineTo'](_0x32a8b5+0.6*_0x2c6ba1,_0x14335f+0.2*_0x430d9b),_0x53eee8['lineTo'](_0x32a8b5+0.75*_0x2c6ba1,_0x14335f+0.2*_0x430d9b),_0x53eee8['lineTo'](_0x32a8b5+0.75*_0x2c6ba1,_0x14335f+0.7*_0x430d9b),_0x53eee8['lineTo'](_0x32a8b5+0.6*_0x2c6ba1,_0x14335f+0.7*_0x430d9b),_0x53eee8['lineTo'](_0x32a8b5+0.6*_0x2c6ba1,_0x14335f+0.45*_0x430d9b),_0x53eee8['lineTo'](_0x32a8b5+0.5*_0x2c6ba1,_0x14335f+0.63*_0x430d9b),_0x53eee8['lineTo'](_0x32a8b5+0.4*_0x2c6ba1,_0x14335f+0.45*_0x430d9b),_0x53eee8['lineTo'](_0x32a8b5+0.4*_0x2c6ba1,_0x14335f+0.7*_0x430d9b),_0x53eee8['lineTo'](_0x32a8b5+0.25*_0x2c6ba1,_0x14335f+0.7*_0x430d9b),_0x53eee8['closePath'](),_0x53eee8['fill'](),_0x53eee8['globalAlpha']=0x1,_0x53eee8['restore']();

},'drawText':function(_0x523f41){
if(ig['splashLogoFontLoaded']){
var _0x1a3c5d=ig['system']['context'],_0x4fcae9=_0x523f41['height']*_0x523f41['scaleY'],_0x512d32=ig['system']['width']/0x2+_0x523f41['x'],_0x152035=ig['system']['height']/0x2+_0x523f41['y'];
_0x1a3c5d['save'](),_0x1a3c5d['globalAlpha']=_0x523f41['alpha'],_0x523f41=Math['round'](0x73/0x98*_0x4fcae9);
var _0x43c42a=Math['round'](0x3e/0x98*_0x4fcae9);
_0x1a3c5d['textAlign']='left',_0x1a3c5d['fillStyle']='#316198',_0x1a3c5d['font']=_0x523f41+'px\x20logofont',_0x1a3c5d_0x1a3c5d['font']=_0x43c42a+'px\x20logofont',_0x1a3c5d['fillText']('HTML5\x20gaming\x20solutions',_0x512d32-0.02*_0x43c42a,_0x152035+_0x4fcae9-0.1*_0x43c42a),_0x1a3c5d['globalAlpha']=0x1,_0x1a3c5d['restore']();

}
},'drawCover':function(_0x330a17){
var _0x335b9c=ig['system']['context'],_0x182039=ig['system']['width']/0x2+_0x330a17['x'];
_0x335b9c['save'](),_0x335b9c['globalAlpha']=_0x330a17['alpha'],_0x335b9c['fillStyle']='#ffffff',_0x335b9c['fillRect'](_0x182039-ig['system']['width'],0x0,ig['system']['width'],ig['system']['height']),_0x335b9c['globalAlpha']=0x1,_0x335b9c['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0xc65fef=function(_0x217052,_0x55bcfe){
document['addEventListener']?_0x217052['addEventListener']('scroll',_0x55bcfe,!0x1):_0x217052['attachEvent']('scroll',_0x55bcfe);

},_0x5b8062=function(_0x36029e){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x36029e)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x13d772=function(_0x40af76,_0x3171d1){
_0x40af76['a']['style']['cssText']='max-width:none;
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
font:'+_0x3171d1+';
';

},_0x4f3b19=function(_0x4779ba){
var _0x9d4dfe=_0x4779ba['a']['offsetWidth'],_0x2e0c34=_0x9d4dfe+0x64;
return _0x4779ba['f']['style']['width']=_0x2e0c34+'px',_0x4779ba['c']['scrollLeft']=_0x2e0c34,_0x4779ba['b']['scrollLeft']=_0x4779ba['b']['scrollWidth']+0x64,_0x4779ba['g']!==_0x9d4dfe?(_0x4779ba['g']=_0x9d4dfe,!0x0):!0x1;

},_0x3f8620=function(_0x5a2f3f,_0xda5e6e){
function _0x2733b8(){
var _0x39e9eb=_0x143533;
_0x4f3b19(_0x39e9eb)&&_0x39e9eb['a']['parentNode']&&_0xda5e6e(_0x39e9eb['g']);

}var _0x143533=_0x5a2f3f;
_0xc65fef(_0x5a2f3f['b'],_0x2733b8),_0xc65fef(_0x5a2f3f['c'],_0x2733b8),_0x4f3b19(_0x5a2f3f);

},_0x1a88dd=function(_0x141705,_0x3c05b2){
var _0x230c86=_0x3c05b2||{

};
this['family']=_0x141705,this['style']=_0x230c86['style']||'normal',this['weight']=_0x230c86['weight']||'normal',this['stretch']=_0x230c86['stretch']||'normal';

},_0xc8a03c=function(){
return null===_0x489b20&&(_0x489b20=!!document['fonts']),_0x489b20;

},_0x243810=function(){
if(null===_0x1ac908){
var _0x141702=document['createElement']('div');
try{
_0x141702['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x2fc24b){

}_0x1ac908=''!==_0x141702['style']['font'];

}return _0x1ac908;

},_0x2b2911=function(_0x39652d,_0x38b052){
return[_0x39652d['style'],_0x39652d['weight'],_0x243810()?_0x39652d['stretch']:'','100px',_0x38b052]['join']('\x20');

},_0x4944d5=null,_0x6c751=null,_0x1ac908=null,_0x489b20=null;
_0x1a88dd['prototype']['load']=function(_0x26c87f,_0x5a9ffa){
var _0x2a6ebf=this,_0xeccfa4=_0x26c87f||'BESbswy',_0x117728=0x0,_0x1a08cb=_0x5a9ffa||0xbb8,_0x2b38e6=new Date()['getTime']();
return new Promise(function(_0x5cca04,_0x2dfbf4){
var _0x1c3404;
if(_0x1c3404=_0xc8a03c())null===_0x6c751&&(_0xc8a03c()&&/Apple/['test'](window['navigator']['vendor'])?(_0x1c3404=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x6c751=!!_0x1c3404&&0x25b>parseInt(_0x1c3404[0x1],0xa)):_0x6c751=!0x1),_0x1c3404=!_0x6c751;
if(_0x1c3404){
_0x1c3404=new Promise(function(_0x4fe4d0,_0x10d76f){
function _0x519820(){
new Date()['getTime']()-_0x2b38e6>=_0x1a08cb?_0x10d76f(Error(''+_0x1a08cb+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x2b2911(_0x2a6ebf,'\x22'+_0x2a6ebf['family']+'\x22'),_0xeccfa4)['then'](function(_0x282279){
0x1<=_0x282279['length']?_0x4fe4d0():setTimeout(_0x519820,0x19);

},_0x10d76f);

}_0x519820();

});
var _0x159c2b=new Promise(function(_0x21c328,_0x11c799){
_0x117728=setTimeout(function(){
_0x11c799(Error(''+_0x1a08cb+'ms\x20timeout\x20exceeded'));

},_0x1a08cb);

});
Promise['race']([_0x159c2b,_0x1c3404])['then'](function(){
clearTimeout(_0x117728),_0x5cca04(_0x2a6ebf);

},_0x2dfbf4);

}else{
var _0x5aeb14=function(){
function _0x59c8bb(){
var _0x4d2366;
if(_0x4d2366=-0x1!=_0x5f4580&&-0x1!=_0x1dac12||-0x1!=_0x5f4580&&-0x1!=_0x32469b||-0x1!=_0x1dac12&&-0x1!=_0x32469b)(_0x4d2366=_0x5f4580!=_0x1dac12&&_0x5f4580!=_0x32469b&&_0x1dac12!=_0x32469b)||(null===_0x4944d5&&(_0x4d2366=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x4944d5=!!_0x4d2366&&(0x218>parseInt(_0x4d2366[0x1],0xa)||0x218===parseInt(_0x4d2366[0x1],0xa)&&0xb>=parseInt(_0x4d2366[0x2],0xa))),_0x4d2366=_0x4944d5&&(_0x5f4580==_0x15cd02&&_0x1dac12==_0x15cd02&&_0x32469b==_0x15cd02||_0x5f4580==_0x2e6541&&_0x1dac12==_0x2e6541&&_0x32469b==_0x2e6541||_0x5f4580==_0x224bed&&_0x1dac12==_0x224bed&&_0x32469b==_0x224bed)),_0x4d2366=!_0x4d2366;
_0x4d2366&&(_0xc544a5['parentNode']&&_0xc544a5['parentNode']['removeChild'](_0xc544a5),clearTimeout(_0x117728),_0x5cca04(_0x2a6ebf));

}function _0x3b2e5f(){
if(new Date()['getTime']()-_0x2b38e6>=_0x1a08cb)_0xc544a5['parentNode']&&_0xc544a5['parentNode']['removeChild'](_0xc544a5),_0x2dfbf4(Error(''+_0x1a08cb+'ms\x20timeout\x20exceeded'));
else{
var _0x10a7bd=document['hidden'];
if(!0x0===_0x10a7bd||void 0x0===_0x10a7bd)_0x5f4580=_0x4f7bc1['a']['offsetWidth'],_0x1dac12=_0x4fe96b['a']['offsetWidth'],_0x32469b=_0x5a5787['a']['offsetWidth'],_0x59c8bb();
_0x117728=setTimeout(_0x3b2e5f,0x32);

}
}var _0x4f7bc1=new _0x5b8062(_0xeccfa4),_0x4fe96b=new _0x5b8062(_0xeccfa4),_0x5a5787=new _0x5b8062(_0xeccfa4),_0x5f4580=-0x1,_0x1dac12=-0x1,_0x32469b=-0x1,_0x15cd02=-0x1,_0x2e6541=-0x1,_0x224bed=-0x1,_0xc544a5=document['createElement']('div');
_0xc544a5['dir']='ltr',_0x13d772(_0x4f7bc1,_0x2b2911(_0x2a6ebf,'sans-serif')),_0x13d772(_0x4fe96b,_0x2b2911(_0x2a6ebf,'serif')),_0x13d772(_0x5a5787,_0x2b2911(_0x2a6ebf,'monospace')),_0xc544a5['appendChild'](_0x4f7bc1['a']),_0xc544a5['appendChild'](_0x4fe96b['a']),_0xc544a5['appendChild'](_0x5a5787['a']),document['body']['appendChild'](_0xc544a5),_0x15cd02=_0x4f7bc1['a']['offsetWidth'],_0x2e6541=_0x4fe96b['a']['offsetWidth'],_0x224bed=_0x5a5787['a']['offsetWidth'],_0x3b2e5f(),_0x3f8620(_0x4f7bc1,function(_0x19c5e4){
_0x5f4580=_0x19c5e4,_0x59c8bb();

}),_0x13d772(_0x4f7bc1,_0x2b2911(_0x2a6ebf,'\x22'+_0x2a6ebf['family']+'\x22,sans-serif')),_0x3f8620(_0x4fe96b,function(_0x17986e){
_0x1dac12=_0x17986e,_0x59c8bb();

}),_0x13d772(_0x4fe96b,_0x2b2911(_0x2a6ebf,'\x22'+_0x2a6ebf['family']+'\x22,serif')),_0x3f8620(_0x5a5787,function(_0x55b775){
_0x32469b=_0x55b775,_0x59c8bb();

}),_0x13d772(_0x5a5787,_0x2b2911(_0x2a6ebf,'\x22'+_0x2a6ebf['family']+'\x22,monospace'));

};
document['body']?_0x5aeb14():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x38fe9e(){
document['removeEventListener']('DOMContentLoaded',_0x38fe9e),_0x5aeb14();

}):document['attachEvent']('onreadystatechange',function _0x5b8706(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x5b8706),_0x5aeb14();

});

}
});

},'object'===typeof module?module['exports']=_0x1a88dd:(window['FontFaceObserver']=_0x1a88dd,window['FontFaceObserver']['prototype']['load']=_0x1a88dd['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x1a88dd=document['createElement']('style'),_0x1a88dd['type']='text/css',_0x1a88dd['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x1a88dd),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.popup-controller')['requires']('impact.entity')['defines'](function(){
EntityPopupController=ig['Entity']['extend']({
'childArr':[],'spawnEntity':function(_0x621f03,_0x4331b0,_0x523011,_0x3b4a5a){
return _0x621f03=ig['game']['spawnEntity'](_0x621f03,this['pos']['x']+_0x4331b0,this['pos']['y']+_0x523011,_0x3b4a5a),_0x621f03['childX']=_0x4331b0,_0x621f03['childY']=_0x523011,this['childArr']['push'](_0x621f03),_0x621f03;

},'kill':function(){
for(var _0x14e515=this['childArr']['length']-0x1;
0x0<=_0x14e515;
_0x14e515--)this['childArr']['pop']()['kill']();
this['childArr']=null,this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.bg.panel')['requires']('impact.entity')['defines'](function(){
EntityPanel=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x1bc,0x148),'image':new ig['Image']('media/graphics/sprites/setting/paused-panel.png'),'center':null,'fillScale':null,'init':function(_0x4537bd,_0x57afe2,_0x46414d){
this['parent'](_0x4537bd,_0x57afe2,_0x46414d);

},'draw':function(){
this['parent']();
var _0x363d8d=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
ig['responsive']['drawScaledImage'](this['image'],_0x363d8d['x'],_0x363d8d['y'],0x1,0x1,0.5,0.5);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.bg.shadow')['requires']('impact.entity')['defines'](function(){
EntityShadow=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x3c0,0x21c),'image':new ig['Image']('media/graphics/sprites/background/shadow.png'),'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x1a5e4c,_0x2f0021,_0xf8c941){
this['parent'](_0x1a5e4c,_0x2f0021,_0xf8c941);

},'draw':function(){
this['context']=ig['system']['context'];
if(this['gAlpha']!=this['targetAlpha']){
this['context']['save'](),this['context']['globalAlpha']=this['lerp'](this['gAlpha'],this['targetAlpha'],0.1),this['gAlpha']=this['context']['globalAlpha'];
var _0x4deaef=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x45b6a5=ig['system']['width']/this['size']['x'],_0x1eb9eb=ig['system']['height']/this['size']['y'];
ig['responsive']['drawScaledImage'](this['image'],_0x4deaef['x'],_0x4deaef['y'],_0x45b6a5,_0x1eb9eb,0.5,0.5),this['context']['restore']();

}else _0x4deaef=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x45b6a5=ig['system']['width']/this['size']['x'],_0x1eb9eb=ig['system']['height']/this['size']['y'],ig['responsive']['drawScaledImage'](this['image'],_0x4deaef['x'],_0x4deaef['y'],_0x45b6a5,_0x1eb9eb,0.5,0.5);

},'lerp':function(_0x512e0b,_0xbf76d2,_0x371811){
return(0x1-_0x371811)*_0x512e0b+_0x371811*_0xbf76d2;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-toggle')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonToggle=EntityButton['extend']({
'onImage':new ig['Image']('media/graphics/sprites/setting/toggle-on.png'),'offImage':new ig['Image']('media/graphics/sprites/setting/toggle-off.png'),'isEnabled':!0x0,'onClickCallback':null,'state':null,'size':{
'x':0x6d,'y':0x36
},'initPosX':null,'initPosY':null,'init':function(_0x5148a6,_0x51c32c,_0x5d88bc){
this['parent'](_0x5148a6,_0x51c32c,_0x5d88bc),this['setAnchoredPosition'](_0x5148a6-this['size']['x']/0x2,_0x51c32c-this['size']['y']/0x2,'middle-center'),null!=_0x5d88bc['state']&&(this['state']=_0x5d88bc['state']),null!=_0x5d88bc['onClicked']&&(this['onClickCallback']=_0x5d88bc['onClicked']);

},'changeState':function(_0xd712ed){
this['state']=_0xd712ed;

},'leave':function(){
this['anchoredPositionY']!=this['initPosY']&&this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start']();

},'clicked':function(){
console['log']('Click\x20toggle\x20button'),this['isEnabled']&&(null==this['initPosY']&&(this['initPosY']=this['anchoredPositionY']),this['tween']({
'anchoredPositionY':this['initPosY']+0x5
},0.2,{

})['start']());

},'clicking':function(){

},'released':function(){
if(this['isEnabled']&&(this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start'](),this['changeState'](!this['state']),null!=this['onClickCallback']))this['onClickCallback'](this['state']);

},'draw':function(){
this['state']?this['onImage']['draw'](this['pos']['x'],this['pos']['y']):this['offImage']['draw'](this['pos']['x'],this['pos']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.icon-music')['requires']('impact.entity')['defines'](function(){
EntityIconMusic=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x30,0x30),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/music-icon.png',0x30,0x30),'init':function(_0x482053,_0x3b55ed,_0x4336ac){
this['parent'](_0x482053,_0x3b55ed,_0x4336ac),this['setAnchoredPosition'](_0x482053-this['size']['x']/0x2,_0x3b55ed-this['size']['y']/0x2,'center-middle'),this['addAnim']('idle',0x1,[0x0]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.icon-sound')['requires']('impact.entity')['defines'](function(){
EntityIconSound=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x39,0x35),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/sound-icon.png',0x39,0x35),'init':function(_0x340dea,_0x3cf8e6,_0x66d2c8){
this['parent'](_0x340dea,_0x3cf8e6,_0x66d2c8),this['setAnchoredPosition'](_0x340dea-this['size']['x']/0x2,_0x3cf8e6-this['size']['y']/0x2,'center-middle'),this['addAnim']('idle',0x1,[0x0]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.text')['requires']('impact.entity')['defines'](function(){
EntityText=ig['Entity']['extend']({
'text':'','size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(255,\x20255,\x20255,\x200.5)','zIndex':0x2710,'textAlign':'center','outline':!0x1,'outlineColor':'#fff','lineWidth':0x3,'textBaseline':'middle','init':function(_0x250cd9,_0x283654,_0x23157a){
this['parent'](_0x250cd9,_0x283654,_0x23157a),'undefined'==typeof wm&&_0x23157a&&(this['name']=_0x23157a['name'],this['useLanguageFile']=_0x23157a['useLanguageFile'],this['languageFileSectionName']=_0x23157a['languageFileSectionName'],this['text']=eval(this['useLanguageFile'])?ig['game']['language']['selected'][this['languageFileSectionName']][_0x23157a['text']]:_0x23157a['text'],this['fontSize']=_0x23157a['fontSize'],this['fontSize']||(this['fontSize']='24'),this['fontStyle']=_0x23157a['fontStyle'],this['fontStyle']||(this['fontStyle']='Arial'),this['fontWeight']=_0x23157a['fontWeight'],this['fontWeight']||(this['fontWeight']='bold'),this['fontColor']=_0x23157a['fontColor'],this['fontColor']||(this['fontColor']='#fff'),this['backgroundBorderColor']=_0x23157a['backgroundBorderColor'],this['backgroundColor']=_0x23157a['backgroundColor'],this['backgroundHeight']=_0x23157a['backgroundHeight']);

},'getSize':function(){
return new Vector2(ig['system']['context']['measureText'](this['text'])['width'],this['size']['y']);

},'draw':function(){
this['parent'](),ctx=ig['system']['context'],ctx['save'](),this['backgroundBorderColor']&&(ctx['fillStyle']=this['backgroundBorderColor'],ctx['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa-0x5,ig['system']['width'],this['backgroundHeight']+0xa)),this['backgroundColor']&&(ctx['fillStyle']=this['backgroundColor'],ctx['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa,ig['system']['width'],this['backgroundHeight'])),'undefined'==typeof wm&&(ctx['fillStyle']=this['fontColor'],ctx['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],ctx['textAlign']=this['textAlign'],ctx['textBaseline']=this['textBaseline'],this['outline']&&(ctx['lineWidth']=this['lineWidth'],ctx['strokeStyle']=this['outlineColor'],ctx['strokeText'](this['text'],this['pos']['x'],this['pos']['y']+this['size']['y'])),ctx['fillText'](this['text'],this['pos']['x'],this['pos']['y']+this['size']['y'])),ctx['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-animated')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonAnimated=EntityButton['extend']({
'initScaleX':0x1,'initScaleY':0x1,'isPressed':!0x1,'init':function(_0xc96363,_0x12d3a8,_0x547801){
this['parent'](_0xc96363,_0x12d3a8,_0x547801);

},'setInitScale':function(_0x4cce7f,_0x427ea7){
this['setScale'](_0x4cce7f,_0x427ea7),this['initScaleX']=_0x4cce7f,this['initScaleY']=_0x427ea7;

},'clicked':function(){

},'clicking':function(){
this['isEnabled']&&!this['isPressed']&&(this['isPressed']=!0x0,this['setScaleTween'](this,0.9*this['initScaleX'],0.9*this['initScaleY'],0.1,0x0));

},'over':function(){

},'leave':function(){
this['isEnabled']&&(this['isPressed']=!0x1,this['setScaleTween'](this,this['initScaleX'],this['initScaleY'],0.1,0x0));

},'released':function(){
this['isEnabled']&&(this['isPressed']=!0x1,this['setScaleTween'](this,this['initScaleX'],this['initScaleY'],0.1,0x0));

},'setScaleTween':function(_0x32cdc8,_0x2fad53,_0x52325b,_0xea312b,_0x3d942a){
_0x2fad53=_0x32cdc8['tween']({
'scale':{
'x':_0x2fad53,'y':_0x52325b
}
},_0xea312b,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x32cdc8),'onComplete':function(){

}['bind'](_0x32cdc8),'delay':_0x3d942a,'easing':ig['Tween']['Easing']['Back']['EaseOut']
}),_0x2fad53['start'](),_0x32cdc8['tempTween']=_0x2fad53;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-close')['requires']('game.entities.buttons.button-animated')['defines'](function(){
EntityButtonClose=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/close-btn.png',0x44,0x44),'size':{
'x':0x44,'y':0x44
},'gAlpha':0x0,'targetAlpha':0x1,'panelParent':null,'init':function(_0x351312,_0x25ad15,_0x5ad967){
this['parent'](_0x351312,_0x25ad15,_0x5ad967),this['setAnchoredPosition'](_0x351312-this['size']['x']/0x2,_0x25ad15-this['size']['y']/0x2,'center-middle'),this['addAnim']('idle',0x1,[0x0]);

},'setParent':function(_0x4f4428){
this['panelParent']=_0x4f4428;

},'clicked':function(){

},'clicking':function(){
this['parent']();

},'released':function(){
this['parent'](),this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,this['panelParent']['hidePanel']();

}['bind'](this),0x64)),ig['soundHandler']['sfxPlayer']['play']('buttonOK');

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-home')['requires']('game.entities.buttons.button-animated')['defines'](function(){
EntityButtonHome=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/home-button.png',0x4a,0x4a),'size':{
'x':0x4a,'y':0x4a
},'gAlpha':0x1,'targetAlpha':0x1,'init':function(_0x315b0c,_0x17e924,_0xc86f5){
this['parent'](_0x315b0c,_0x17e924,_0xc86f5),this['setAnchoredPosition'](_0x315b0c-this['size']['x']/0x2,_0x17e924-this['size']['y']/0x2,'middle-center'),this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){

},'clicking':function(){
this['parent']();

},'released':function(){
this['parent'](),this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,ig['game']['gameController']['returnToTitle']();

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonOK'));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.setting-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.controllers.popup-controller','game.entities.bg.panel','game.entities.bg.shadow','game.entities.buttons.button-toggle','game.entities.ui.icon-music','game.entities.ui.icon-sound','game.entities.text','game.entities.buttons.button-close','game.entities.buttons.button-home')['defines'](function(){
EntitySettingController=EntityPopupController['extend']({
'panelParent':null,'panel':new ig['Image']('media/graphics/sprites/setting/settings-panel.png'),'init':function(_0x27903b,_0x2592b4,_0x2e5e8d){
this['parent'](_0x27903b,_0x2592b4,_0x2e5e8d),this['spawnEntity'](EntityShadow,0x0,0x0,{
'zIndex':this['zIndex']-0x1
}),this['title']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height'],{
'fontStyle':'fredoka-one-regular','fontSize':0x32,'fontColor':'#332823','text':''+_STRINGS['Game']['Settings'],'zIndex':this['zIndex']+0x1
}),_0x27903b=ig['game']['getMusicVolume'](),_0x2592b4=ig['game']['getSoundVolume'](),this['musicIcon']=this['spawnEntity'](EntityIconMusic,-0x55,0x0,{
'zIndex':this['zIndex']+0x1
}),this['soundIcon']=this['spawnEntity'](EntityIconSound,-0x55,0x50,{
'zIndex':this['zIndex']+0x1
}),this['musicToggle']=this['spawnEntity'](EntityButtonToggle,0x32,0x0,{
'state':_0x27903b,'onClicked':function(_0x31f76a){
this['changeBGMVolume'](_0x31f76a);

}['bind'](this),'controller':this,'zIndex':this['zIndex']+0x1
}),this['soundToggle']=this['spawnEntity'](EntityButtonToggle,0x32,0x50,{
'state':_0x2592b4,'onClicked':function(_0x4da093){
this['changeSFXVolume'](_0x4da093);

}['bind'](this),'controller':this,'zIndex':this['zIndex']+0x1
}),this['title']['setAnchoredPosition'](0x0,-0x9d,'center-middle'),this['closeBtn']=this['spawnEntity'](EntityButtonClose,this['panel']['width']/0x2,-this['panel']['height']/0x2,{
'zIndex':this['zIndex']+0x1
}),this['closeBtn']['setParent'](this),ig['game']['sortEntitiesDeferred']();

},'changeBGMVolume':function(_0x40b4f3){
ig['game']['setMusicVolume'](_0x40b4f3),console['log']('Change\x20bgm\x20:\x20'+_0x40b4f3);

},'changeSFXVolume':function(_0x240045){
ig['game']['setSoundVolume'](_0x240045),console['log']('Change\x20sfx\x20:\x20'+_0x240045);

},'update':function(){
this['parent']();

},'setParent':function(_0x1e66e0){
this['panelParent']=_0x1e66e0;

},'hidePanel':function(){
this['panelParent']['hideSettingPanel']();

},'draw':function(){
this['parent']();
var _0xaec45d=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
this['panel']['draw'](_0xaec45d['x']-this['panel']['width']/0x2,_0xaec45d['y']-this['panel']['height']/0x2);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.bg.background')['requires']('impact.entity')['defines'](function(){
EntityBackground=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x3c0,0x21c),'center':null,'fillScale':null,'init':function(_0x5c7dde,_0x10d7d9,_0x1f6d9d){
this['parent'](_0x5c7dde,_0x10d7d9,_0x1f6d9d);

},'draw':function(){
this['parent']();
var _0x57e712=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
ig['responsive']['drawScaledImage'](this['image'],_0x57e712['x'],_0x57e712['y'],ig['system']['width']/this['size']['x'],ig['system']['height']/this['size']['y'],0.5,0.5);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.title')['requires']('impact.entity')['defines'](function(){
EntityTitle=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'centeredScale':!0x0,'size':new Vector2(0x32a,0x28a),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/title.png',0x32a,0x28a),'zIndex':0x32c8,'init':function(_0x128bc9,_0x177f97,_0x43c710){
this['parent'](_0x128bc9,_0x177f97,_0x43c710),this['setAnchoredPosition'](_0x128bc9-this['size']['x']/0x2,_0x177f97-1.3*this['size']['y']/0x2,'middle-center'),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-play')['requires']('game.entities.buttons.button-animated')['defines'](function(){
EntityButtonPlay=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/play-button.png',0xdc,0xda),'size':{
'x':0xdc,'y':0xda
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x6b2d2f,_0x47e253,_0x21aa35){
this['parent'](_0x6b2d2f,_0x47e253,_0x21aa35),this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){

},'clicking':function(){
this['parent']();

},'released':function(){
this['parent'](),this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,ig['game']['titleController']['startTransitionOut']();

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonOK'));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-setting')['requires']('game.entities.buttons.button-animated')['defines'](function(){
EntityButtonSetting=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/setting-button.png',0xa0,0x9e),'size':{
'x':0xa0,'y':0x9e
},'gAlpha':0x0,'targetAlpha':0x1,'centeredScale':!0x0,'init':function(_0x234152,_0x4f0ea0,_0x4fec21){
this['parent'](_0x234152,_0x4f0ea0,_0x4fec21),this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){

},'clicking':function(){
this['parent']();

},'released':function(){
this['parent'](),this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,ig['game']['titleController']['showSettingPanel']();

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonOK'));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.title-controller')['requires']('impact.entity','plugins.handlers.size-handler','game.entities.controllers.setting-controller','game.entities.bg.background','game.entities.ui.title','game.entities.buttons.button-play','game.entities.buttons.button-setting','game.entities.buttons.button-more-games')['defines'](function(){
EntityTitleController=ig['Entity']['extend']({
'playBtn':null,'settingBtn':null,'moreBtn':null,'fullscreenBtn':null,'settingPanel':null,'buttonEnabledTimer':null,'bg':new ig['Image']('media/graphics/sprites/menu/background.png'),'init':function(_0x38135e,_0x14d5fa,_0x53771b){
this['parent'](_0x38135e,_0x14d5fa,_0x53771b),ig['game']['titleController']=this,ig['game']['gameController']=null,this['fullscreenBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xf,0xf,{
'enterImage':new ig['Image']('media/graphics/sprites/menu/enterfullscrn-button.png'),'exitImage':new ig['Image']('media/graphics/sprites/menu/exitfullscrn-button.png'),'zIndex':this['zIndex']+0x1
}),this['fullscreenBtn']['setAnchoredPosition'](0xf,0xf,'top-left'),this['titleLogo']=ig['game']['spawnEntity'](EntityTitle,0x0,-0x32,{
'zIndex':this['zIndex']+0x1
}),this['playBtn']=ig['game']['spawnEntity'](EntityButtonPlay,0.5*ig['system']['width'],0.725*ig['system']['height'],{
'zIndex':this['zIndex']+0x1
}),this['settingBtn']=ig['game']['spawnEntity'](EntityButtonSetting,0.5*ig['system']['width'],0.75*ig['system']['height'],{
'zIndex':this['zIndex']+0x1
}),this['moreBtn']=ig['game']['spawnEntity'](EntityButtonMoreGames,0.5*ig['system']['width'],0.75*ig['system']['height'],{
'zIndex':this['zIndex']+0x1
}),_SETTINGS['MoreGames']['Enabled']?(this['playBtn']['setAnchoredPosition'](-(this['playBtn']['size']['x']/0x2),0.2*ig['responsive']['height'],'center-middle'),this['settingBtn']['setAnchoredPosition'](0x12c-this['moreBtn']['size']['x']/0x2,this['playBtn']['anchoredPositionY']+(this['playBtn']['size']['y']-this['settingBtn']['size']['y'])/0x2,'center-middle'),this['moreBtn']['setAnchoredPosition'](-0x12c-this['moreBtn']['size']['x']/0x2,this['playBtn']['anchoredPositionY']+(this['playBtn']['size']['y']-this['moreBtn']['size']['y'])/0x2,'center-middle')):(this['playBtn']['setAnchoredPosition'](-0x96-this['playBtn']['size']['x']/0x2,0.15*ig['responsive']['height'],'center-middle'),this['settingBtn']['setAnchoredPosition'](0x96-this['moreBtn']['size']['x']/0x2,this['playBtn']['anchoredPositionY']+(this['playBtn']['size']['y']-this['settingBtn']['size']['y'])/0x2,'center-middle')),this['titleLogo']['setScale'](0.01,0.01),this['playBtn']['setScale'](0.01,0.01),this['settingBtn']['setScale'](0.01,0.01),this['moreBtn']['setScale'](0.01,0.01),this['playBtn']['isEnabled']=!0x1,this['settingBtn']['isEnabled']=!0x1,this['moreBtn']['isEnabled']=!0x1,this['setScaleTween'](this['titleLogo'],0x1,0x1,0x0),this['setScaleTween'](this['playBtn'],0x1,0x1,0.5),this['setScaleTween'](this['settingBtn'],0x1,0x1,0x1),this['setScaleTween'](this['moreBtn'],0x1,0x1,0x1),this['buttonEnabledTimer']=new ig['Timer'](0x2);

},'setMoveTween':function(_0x40dd0c,_0x4dbaa8,_0x87bc5f,_0x3f0809,_0x412b54,_0x54a5ac){
null==_0x54a5ac&&(_0x54a5ac=ig['Tween']['Easing']['Back']['EaseOut']),_0x40dd0c['tween']({
'anchoredPositionX':_0x4dbaa8,'anchoredPositionY':_0x87bc5f
},_0x3f0809,{
'delay':_0x412b54,'easing':_0x54a5ac
})['start']();

},'setScaleTween':function(_0xb650d4,_0x20f599,_0x31af3b,_0x62dde){
_0xb650d4['tween']({
'scale':{
'x':_0x20f599,'y':_0x20f599
}
},_0x31af3b,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0xb650d4),'delay':_0x62dde,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'ready':function(){
this['parent']();

},'update':function(){
this['parent'](),this['buttonEnabledTimer']&&0x0<this['buttonEnabledTimer']['delta']()&&(this['playBtn']['isEnabled']=!0x0,this['settingBtn']['isEnabled']=!0x0,this['moreBtn']['isEnabled']=!0x0,this['buttonEnabledTimer']=null);

},'showSettingPanel':function(){
this['fullscreenBtn']['isEnabled']=!0x1,this['fullscreenBtn']['enableFullscreenButton']=!0x1,this['fullscreenBtn']['hide'](),this['playBtn']['isEnabled']=!0x1,this['settingBtn']['isEnabled']=!0x1,this['moreBtn']['isEnabled']=!0x1,this['moreBtn']['hide'](),this['settingPanel']=ig['game']['spawnEntity'](EntitySettingController,0x0,0x0,{
'zIndex':this['zIndex']+0x64
}),this['settingPanel']['setParent'](this);

},'hideSettingPanel':function(){
this['fullscreenBtn']['isEnabled']=!0x0,this['fullscreenBtn']['enableFullscreenButton']=!0x0,this['fullscreenBtn']['show'](),this['playBtn']['isEnabled']=!0x0,this['settingBtn']['isEnabled']=!0x0,this['moreBtn']['isEnabled']=!0x0,this['moreBtn']['show'](),this['settingPanel']&&(this['settingPanel']['kill'](),this['settingPanel']=null);

},'startTransitionOut':function(){
ig['game']['director']['nextLevel']();

},'draw':function(){
this['parent'](),ig['system']['context']['fillStyle']='#f0ead2',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(var _0x41af6c=Math['floor'](ig['responsive']['width']/this['bg']['width'])+0x1,_0x52d5b7=0x0;
_0x52d5b7<_0x41af6c;
_0x52d5b7++)for(var _0x2830e1=Math['floor'](ig['responsive']['height']/this['bg']['height'])+0x1,_0x3b7076=0x0;
_0x3b7076<_0x2830e1;
_0x3b7076++)this['bg']['draw'](_0x52d5b7*this['bg']['width'],_0x3b7076*this['bg']['height']);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.title')['requires']('impact.image','game.entities.controllers.title-controller')['defines'](function(){
LevelTitle={
'entities':[{
'type':'EntityTitleController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-continue')['requires']('game.entities.buttons.button-animated')['defines'](function(){
EntityButtonContinue=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/play-button.png',0x4b,0x4a),'size':{
'x':0x4b,'y':0x4a
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0xc0cebe,_0x424403,_0x4b8c0c){
this['parent'](_0xc0cebe,_0x424403,_0x4b8c0c),this['setAnchoredPosition'](_0xc0cebe-this['size']['x']/0x2,_0x424403-this['size']['y']/0x2,'middle-center'),this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){

},'clicking':function(){
this['parent']();

},'released':function(){
this['parent'](),this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,this['panelParent']['hidePanel']();

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonOK'));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.pause-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.controllers.popup-controller','game.entities.bg.panel','game.entities.bg.shadow','game.entities.buttons.button-toggle','game.entities.ui.icon-music','game.entities.ui.icon-sound','game.entities.text','game.entities.buttons.button-close','game.entities.buttons.button-home','game.entities.buttons.button-continue')['defines'](function(){
EntityPauseController=EntityPopupController['extend']({
'panelParent':null,'init':function(_0x559e4e,_0x5e8dbe,_0xabef5f){
this['parent'](_0x559e4e,_0x5e8dbe,_0xabef5f),this['spawnEntity'](EntityShadow,0x0,0x0,{

}),this['panel']=this['spawnEntity'](EntityPanel,0.5*ig['system']['width']-0x9c,0.5*ig['system']['height']-0xb6,{

}),this['title']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x64,{
'fontStyle':'fredoka-one-regular','fontSize':0x32,'fontColor':'#332823','text':''+_STRINGS['Game']['Pause'],'zIndex':this['zIndex']+0x1
}),_0x559e4e=ig['game']['getMusicVolume'](),_0x5e8dbe=ig['game']['getSoundVolume'](),this['musicIcon']=this['spawnEntity'](EntityIconMusic,-0x55,-0x3c,{
'zIndex':this['zIndex']+0x1
}),this['soundIcon']=this['spawnEntity'](EntityIconSound,-0x55,0x14,{
'zIndex':this['zIndex']+0x1
}),this['musicToggle']=this['spawnEntity'](EntityButtonToggle,0x3c,-0x3c,{
'state':_0x559e4e,'onClicked':function(_0x1fb7cd){
this['changeBGMVolume'](_0x1fb7cd);

}['bind'](this),'controller':this,'zIndex':this['zIndex']+0x1
}),this['soundToggle']=this['spawnEntity'](EntityButtonToggle,0x3c,0x14,{
'state':_0x5e8dbe,'onClicked':function(_0x436d95){
this['changeSFXVolume'](_0x436d95);

}['bind'](this),'controller':this,'zIndex':this['zIndex']+0x1
}),this['homeBtn']=this['spawnEntity'](EntityButtonHome,-0x3c,0x82,{
'zIndex':this['zIndex']+0x1
}),this['buttonContinue']=this['spawnEntity'](EntityButtonContinue,0x3c,0x82,{
'zIndex':this['zIndex']+0x1,'panelParent':this
}),this['panel']['setAnchoredPosition'](this['panel']['size']['x']/0x2,-this['panel']['size']['y']/0x2,'center-middle'),this['title']['setAnchoredPosition'](0x0,-0xc8,'center-middle');

},'changeBGMVolume':function(_0x4b2545){
ig['game']['setMusicVolume'](_0x4b2545),console['log']('Change\x20bgm\x20:\x20'+_0x4b2545);

},'changeSFXVolume':function(_0x2352df){
ig['game']['setSoundVolume'](_0x2352df),console['log']('Change\x20sfx\x20:\x20'+_0x2352df);

},'setParent':function(_0x1ad601){
this['panelParent']=_0x1ad601;

},'hidePanel':function(){
this['panelParent']['hideSettingPanel'](),console['log']('resumetween');
for(var _0x233956=0x0;
_0x233956<ig['game']['getEntitiesByType'](EntitySmallCookie)['length'];
_0x233956++)ig['game']['getEntitiesByType'](EntitySmallCookie)[_0x233956]['resumeTweens']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.bg.item-shadow')['requires']('impact.entity')['defines'](function(){
EntityItemShadow=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x320,0xfa),'image':new ig['Image']('media/graphics/sprites/game/shadow.png'),'scaleX':0x1,'scaleY':0x1,'centerX':0x0,'centerY':0x0,'init':function(_0x4bb24f,_0x4dfe3b,_0x9d2120){
this['parent'](_0x4bb24f,_0x4dfe3b,_0x9d2120),this['setAnchoredPosition'](-this['size']['x']/0x2,_0x4dfe3b-this['size']['y'],'bottom-center');

},'draw':function(){
this['parent'](),this['image']['draw'](this['pos']['x'],this['pos']['y']);

},'lerp':function(_0x1e2464,_0x1e0b4f,_0x18f22d){
return(0x1-_0x18f22d)*_0x1e2464+_0x18f22d*_0x1e0b4f;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-pause')['requires']('game.entities.buttons.button-animated')['defines'](function(){
EntityButtonPause=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/pause-button.png',0x8c,0x8a),'size':{
'x':0x8c,'y':0x8a
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x2b6d42,_0xf2f459,_0x4c0d6a){
this['parent'](_0x2b6d42,_0xf2f459,_0x4c0d6a),this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){

},'clicking':function(){
this['parent']();

},'released':function(){
this['parent'](),!ig['game']['gameController']['overGoldenCookie']&&this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0;
for(var _0x496148=0x0;
_0x496148<ig['game']['getEntitiesByType'](EntitySmallCookie)['length'];
_0x496148++)ig['game']['getEntitiesByType'](EntitySmallCookie)[_0x496148]['pauseTweens']();
ig['game']['gameController']['showPausePanel']();

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonOK'));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.utility')['requires']('impact.entity')['defines'](function(){
EntityUtility=ig['Entity']['extend']({
'isPortrait':!0x1,'init':function(_0x357af9,_0x2729c3,_0x2a2ab4){
this['parent'](_0x357af9,_0x2729c3,_0x2a2ab4),ig['game']['utility']=this;

},'update':function(){
this['parent']();

},'setScaleTween':function(_0x5a001d,_0x4c176f,_0x31f28c,_0x43fcaa,_0x34d45d){
_0x4c176f=_0x5a001d['tween']({
'scale':{
'x':_0x4c176f,'y':_0x31f28c
}
},_0x43fcaa,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x5a001d),'onComplete':function(){
this['tempTween']=null,0x0==this['scale']['x']&&0x0==this['scale']['y']&&this['kill']();

}['bind'](_0x5a001d),'delay':_0x34d45d,'easing':ig['Tween']['Easing']['Back']['EaseOut']
}),_0x4c176f['start'](),_0x5a001d['tempTween']=_0x4c176f;

},'setMoveTween':function(_0x5d3768,_0x4652e2,_0xb0ec2f,_0x2ca75d,_0x48e717,_0x4b2a66){
null==_0x4b2a66&&(_0x4b2a66=ig['Tween']['Easing']['Back']['EaseOut']),_0x5d3768['tween']({
'anchoredPositionX':_0x4652e2,'anchoredPositionY':_0xb0ec2f
},_0x2ca75d,{
'delay':_0x48e717,'easing':_0x4b2a66
})['start']();

},'setFadeTween':function(_0x11dcbb,_0x59d5bd,_0x48758d,_0x860012,_0x4da98d){
null==_0x4da98d&&(_0x4da98d=ig['Tween']['Easing']['Back']['EaseOut']),_0x11dcbb['tween']({
'alpha':_0x59d5bd
},_0x48758d,{
'delay':_0x860012,'easing':_0x4da98d,'onComplete':function(){
_0x11dcbb['kill']();

}['bind'](this)
})['start']();

},'setFadeHide':function(_0x470207,_0x451253,_0x3dc830,_0x40c91c,_0x5b08ca){
null==_0x5b08ca&&(_0x5b08ca=ig['Tween']['Easing']['Exponential']['EaseInOut']),_0x470207['tween']({
'alpha':_0x451253
},_0x3dc830,{
'delay':_0x40c91c,'easing':_0x5b08ca,'onComplete':function(){
_0x470207['hide']();

}['bind'](this)
})['start']();

},'getTextSize':function(_0x5ffdd7){
return new Vector2(ig['system']['context']['measureText'](_0x5ffdd7)['width'],this['size']['y']);

},'sentenceCase':function(_0x1d27b8){
_0x1d27b8=_0x1d27b8['toLowerCase']()['split']('\x20');
for(var _0x5ed111=0x0;
_0x5ed111<_0x1d27b8['length'];
_0x5ed111++)_0x1d27b8[_0x5ed111]=_0x1d27b8[_0x5ed111][0x0]['toUpperCase']()+_0x1d27b8[_0x5ed111]['slice'](0x1);
return _0x1d27b8['join']('\x20');

},'clampNumber':function(_0x3f4063,_0x1e0442,_0x5dadd5){
return _0x3f4063<=_0x1e0442?_0x1e0442:_0x3f4063>=_0x5dadd5?_0x5dadd5:_0x3f4063;

},'getInString':function(_0x158538){
if(0x0>=_0x158538)return _0x158538;
return powExp=exp=this['exponentLookup'](_0x158538),0x0!=exp%0x3&&(powExp-=powExp%0x3),significant=(_0x158538/Math['pow'](0xa,powExp))['toFixed'](0x2)['replace'](/\.?0+$/,''),annot=this['cookiesAnnotation'](exp),significant+annot;

},'exponentLookup':function(_0x15bf2f){
return Math['floor'](Math['log'](_0x15bf2f)/Math['log'](0xa));

},'cookiesAnnotation':function(_0x5dc58a){
var _0x1d0a46=['\x20','K','M','B','T'];
if(0x0>_0x5dc58a)return _0x1d0a46[0x0];
order=Math['floor'](_0x5dc58a/0x3);
if(0x5>order)return _0x1d0a46[order];
return startLeft=0x41,startRight=0x61,leftChar=startLeft+(order-0x5)/0x1a,rightChar=startRight+(order-0x5)%0x1a,String['fromCharCode'](leftChar)+String['fromCharCode'](rightChar);

},'getPriceFromExp':function(_0x4e7bc1,_0x293899){
return 0x0>=_0x293899?_0x4e7bc1:_0x4e7bc1*Math['pow'](0xa,_0x293899);

},'lerp':function(_0x17f1a4,_0x2c0bd6,_0x4d6681){
return(0x1-_0x4d6681)*_0x17f1a4+_0x4d6681*_0x2c0bd6;

},'getStringTime':function(_0x27e5ec){
return text=Math['floor'](_0x27e5ec/0xe10)+'\x20'+_STRINGS['Game']['Hour']+'\x20'+Math['floor'](_0x27e5ec%0xe10/0x3c)+'\x20'+_STRINGS['Game']['Minute']+'\x20'+Math['floor'](_0x27e5ec%0x3c)+'\x20'+_STRINGS['Game']['Second'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.money-bag')['requires']('impact.entity')['defines'](function(){
EntityMoneyBag=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x7d,0xa1),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/money-bag.png',0x7d,0xa1),'centeredScale':!0x0,'isEnabled':!0x0,'isFalling':!0x1,'alpha':0x1,'scale':{
'x':0x1,'y':0x1
},'offset':{
'x':0x19,'y':0x19
},'posInit':{
'x':0x0,'y':0x0
},'init':function(_0x46052e,_0x49e1a0,_0x49a0fc){
this['parent'](_0x46052e,_0x49e1a0,_0x49a0fc),this['setAnchoredPosition'](_0x46052e-this['size']['x']/0x2,_0x49e1a0-this['size']['y']/0x2,'center-middle'),this['addAnim']('idle',0x1,[0x0]),this['setScale'](0.75,0.75),ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent'](),this['currentAnim']['alpha']=this['alpha'],this['setScale'](this['scale']['x'],this['scale']['y']);

},'clicked':function(){

},'clicking':function(){

},'released':function(){
!ig['game']['gameController']['isPaused']&&!ig['game']['gameController']['overGoldenCookie']&&(this['isEnabled']&&!this['isFalling'])&&(this['controller']['clickedMoneyBag'](this['posInit']),this['isFalling']=!0x0,this['tween']({
'scale':{
'x':0.6,'y':0.6
}
},0.1,{

})['start'](),this['tween']({
'anchoredPositionY':this['target']
},0.3,{
'delay':0.1,'onComplete':function(){
this['tween']({
'alpha':0x0
},0.2,{
'onComplete':function(){
this['kill']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.cookie')['requires']('impact.entity','game.entities.games.utility','game.entities.games.money-bag')['defines'](function(){
EntityCookie=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'score':0x1,'bagScale':{
'x':0x1,'y':0x1
},'centeredScale':!0x0,'size':new Vector2(0x268,0x26a),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/tree.png',0x268,0x26a),'bagAmount':0x3,'shaking':!0x1,'savePos':[],'distance':0x113,'centerOffset':{
'x':0x0,'y':-0x64
},'init':function(_0x5ce8c7,_0x5a70ef,_0x25ec14){
this['parent'](_0x5ce8c7,_0x5a70ef,_0x25ec14),this['addAnim']('idle',0x1,[0x0]),this['setAnchoredPosition'](_0x5ce8c7-this['size']['x']/0x2,_0x5a70ef-this['size']['y']/0x2-0x2d,'middle-center');
for(_0x5ce8c7=0x0;
_0x5ce8c7<this['bagAmount'];
_0x5ce8c7++)this['addNewBag']();
this['setScale'](0x1,0x1);

},'addNewBag':function(){
var _0x4f871e=this['adjustPos']();
ig['game']['spawnEntity'](EntityMoneyBag,_0x4f871e['x'],_0x4f871e['y'],{
'zIndex':this['zIndex']+0x1,'controller':this,'target':this['size']['y']/0x2,'posInit':_0x4f871e
});

},'adjustPos':function(){
for(var _0xd352f=this['getPos']();
this['checkDistance'](_0xd352f);
)_0xd352f=this['getPos']();
return this['savePos']['push'](_0xd352f),_0xd352f;

},'getPos':function(){
var _0x34b2c6=Math['floor'](0x168*Math['random']()),_0x2de1a8=Math['random']()*this['distance'];
return xPos=_0x2de1a8*Math['cos'](_0x34b2c6*Math['PI']/0xb4)+this['centerOffset']['x'],yPos=_0x2de1a8*Math['sin'](_0x34b2c6*Math['PI']/0xb4)+this['centerOffset']['y'],new Vector2(xPos,yPos);

},'checkDistance':function(_0x2fed0e){
for(var _0x4761d0=0x0;
_0x4761d0<this['savePos']['length'];
_0x4761d0++)if(distance=Math['sqrt']((this['savePos'][_0x4761d0]['x']-_0x2fed0e['x'])*(this['savePos'][_0x4761d0]['x']-_0x2fed0e['x'])+(this['savePos'][_0x4761d0]['y']-_0x2fed0e['y'])*(this['savePos'][_0x4761d0]['y']-_0x2fed0e['y'])),0x7d>distance)return!0x0;
return!0x1;

},'removePos':function(_0x462e6b){
for(var _0x1dd83a=0x0;
_0x1dd83a<this['savePos']['length'];
_0x1dd83a++)if(this['savePos'][_0x1dd83a]['x']==_0x462e6b['x']&&this['savePos'][_0x1dd83a]['y']==_0x462e6b['y']){
this['savePos']['splice'](_0x1dd83a,0x1);
break;

}
},'clickedMoneyBag':function(_0x36c61d){
ig['game']['gameController']['onCookieClicked']();
var _0x554dd1=Math['floor'](0x3*Math['random']());
0x0==_0x554dd1?ig['soundHandler']['sfxPlayer']['play']('coin1'):0x1==_0x554dd1?ig['soundHandler']['sfxPlayer']['play']('coin2'):ig['soundHandler']['sfxPlayer']['play']('coin3'),this['removePos'](_0x36c61d),this['addNewBag'](),this['shaking']||(this['shakeCount']=0x0,this['shaking']=!0x0,this['shakeTree']());

},'draw':function(){
this['parent']();

},'clicked':function(){

},'shakeTree':function(){
var _0xcad9a=0.1*Math['random']();
this['tween']({
'currentAnim':{
'angle':_0xcad9a
}
},0.05,{
'onComplete':function(){
var _0x5d758b=-0.1*Math['random']();
this['tween']({
'currentAnim':{
'angle':_0x5d758b
}
},0.05,{
'onComplete':function(){
this['shakeCount']++,0x5>this['shakeCount']?this['shakeTree']():this['tween']({
'currentAnim':{
'angle':0x0
}
},0.05,{
'onComplete':function(){
this['shaking']=!0x1;

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('impact.entity-pool')['requires']('impact.game')['defines'](function(){
ig['EntityPool']={
'pools':{

},'mixin':{
'staticInstantiate':function(_0x42b0bd,_0x3e4948,_0x1547f9){
return ig['EntityPool']['getFromPool'](this['classId'],_0x42b0bd,_0x3e4948,_0x1547f9);

},'erase':function(){
ig['EntityPool']['putInPool'](this);

}
},'enableFor':function(_0x2710ad){
_0x2710ad['inject'](this['mixin']);

},'getFromPool':function(_0x396d4e,_0x3fd73a,_0x5dd710,_0x5789d7){
_0x396d4e=this['pools'][_0x396d4e];
if(!_0x396d4e||!_0x396d4e['length'])return null;
return _0x396d4e=_0x396d4e['pop'](),_0x396d4e['reset'](_0x3fd73a,_0x5dd710,_0x5789d7),_0x396d4e;

},'putInPool':function(_0xc86947){
this['pools'][_0xc86947['classId']]?this['pools'][_0xc86947['classId']]['push'](_0xc86947):this['pools'][_0xc86947['classId']]=[_0xc86947];

},'drainPool':function(_0x434ae0){
delete this['pools'][_0x434ae0];

},'drainAllPools':function(){
this['pools']={

};

}
},ig['Game']['inject']({
'loadLevel':function(_0x4919a5){
ig['EntityPool']['drainAllPools'](),this['parent'](_0x4919a5);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.score-fx')['requires']('impact.entity-pool')['defines'](function(){
EntityScoreFX=EntityText['extend']({
'type':ig['Entity']['TYPE']['NONE'],'zIndex':0x1388,'centeredScale':!0x0,'fontStyle':'fredoka-one-regular','fontSize':0x32,'text':'0','name':'fx','alpha':0x1,'zIndex':0x1f5,'init':function(_0x5b2124,_0x2d7c70,_0x43bda6){
this['parent'](_0x5b2124,_0x2d7c70,_0x43bda6),this['alpha']=0x1,this['fontColor']='#ceff00',this['outlineColor']='#0d0d0b',this['lineWidth']=0x5,this['outline']=!0x0,this['zIndex']=0x1f5,ig['game']['sortEntitiesDeferred']();

},'showFX':function(_0x2ce2e2,_0x58034f){
this['fontSize']=null==_0x58034f?0x28:_0x58034f,this['text']='+'+_0x2ce2e2,yOffset=ig['system']['height']-ig['system']['height']/0x2-0x118,this['setAnchoredPosition'](Math['floor'](0xc8*Math['random']()-0x64),Math['floor'](0xc8*Math['random']()-0x64),'center-middle'),this['zIndex']=0x1f5,ig['game']['utility']['setMoveTween'](this,this['anchoredPositionX'],this['anchoredPositionY']-yOffset,0x1,0x0,ig['Tween']['Easing']['Exponential']['EaseInOut']),ig['game']['utility']['setFadeTween'](this,0.1,0x1,0x0,ig['Tween']['Easing']['Exponential']['EaseInOut']);

},'showGoldenFX':function(_0x1f390b,_0x80cec2,_0x1295c5){
this['fontSize']=0x3c,this['setAnchoredPosition'](_0x80cec2,_0x1295c5,'center-middle'),this['text']='+'+_0x1f390b,ig['game']['utility']['setMoveTween'](this,this['anchoredPositionX'],this['anchoredPositionY']-0xfa,0x1,0x0,ig['Tween']['Easing']['Exponential']['EaseInOut']),ig['game']['utility']['setFadeTween'](this,0.1,0x1,0x0,ig['Tween']['Easing']['Exponential']['EaseInOut']);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'removeFX':function(){
console['log']('Kill\x20text\x20fx'),this['kill']();

}
}),ig['EntityPool']['enableFor'](EntityScoreFX);

}),ig['baked']=!0x0,ig['module']('game.entities.games.combo-frame')['requires']('impact.entity')['defines'](function(){
EntityComboFrame=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x23f,0x3d),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/multiplier-bar.png',0x23f,0x3d),'fillBar':new ig['Image']('media/graphics/sprites/game/multiplier-fill.png'),'controller':null,'fillGap':null,'init':function(_0x4f43d8,_0x34587d,_0x5e466d){
this['parent'](_0x4f43d8,_0x34587d,_0x5e466d),this['setAnchoredPosition'](_0x4f43d8-this['size']['x']/0x2,_0x34587d-this['size']['y']/0x2-0x23,'top-center'),this['addAnim']('idle',0x1,[0x0]),this['fillGap']=new Vector2((this['size']['x']-this['fillBar']['width'])/0x2,(this['size']['y']-this['fillBar']['height'])/0x2),ig['game']['sortEntitiesDeferred']();

},'draw':function(){
var _0x301cf1=ig['system']['context'];
_0x301cf1['globalAlpha']=0.75,this['parent'](),_0x301cf1['globalAlpha']=0x1,0x0<this['controller']['comboPercentage']&&(this['fillBar']['draw'](this['pos']['x']+this['fillGap']['x'],this['pos']['y']+this['fillGap']['y'],0x0,0x0,this['fillBar']['width']*this['controller']['comboPercentage'],this['fillBar']['height']),_0x301cf1['font']='25px\x20fredoka-one-regular',_0x301cf1['fillStyle']='#fff',_0x301cf1['textAlign']='center',_0x301cf1['textBaseline']='middle',_0x301cf1['fillText'](this['controller']['comboMultiplier']+_STRINGS['Game']['Combo'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.button-shop')['requires']('game.entities.buttons.button-animated','game.entities.text')['defines'](function(){
EntityButtonShop=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'index':0x0,'panelParent':null,'locked':!0x1,'size':new Vector2(0x87,0x49),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/shop-buy-btn.png',0x87,0x49),'init':function(_0x36f069,_0x3de280,_0x2863e5){
this['parent'](_0x36f069,_0x3de280,_0x2863e5),this['addAnim']('idle',0x1,[0x0]),this['setAnchoredPosition'](_0x36f069-this['size']['x']/0x2,_0x3de280-this['size']['y'],'bottom-center'),this['textPrice']=ig['game']['utility']['getInString'](this['price'],0x0);

},'setPrice':function(_0x3c0f25){
this['textPrice']=ig['game']['utility']['getInString'](_0x3c0f25,0x0);

},'setParent':function(_0x289832,_0x30b387){
this['panelParent']=_0x289832,this['locked']=_0x30b387,this['renderButtonView']();

},'renderButtonView':function(){
this['currentAnim']['alpha']=ig['game']['sessionData']['cookies']>=this['panelParent']['currentPrice']?0x1:0.5;

},'clicked':function(){

},'clicking':function(){
this['isEnabled']&&(!this['locked']||ig['game']['sessionData']['cookies']>=this['panelParent']['currentPrice'])&&this['parent']();

},'released':function(){
if(!ig['game']['gameController']['overGoldenCookie']&&this['isEnabled']&&(!this['locked']||ig['game']['sessionData']['cookies']>=this['panelParent']['currentPrice']))this['parent'](),this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,this['panelParent']['onBuyClicked']();

}['bind'](this),0x64);

},'draw':function(){
this['parent']();
var _0x5d4987=ig['system']['context'];
_0x5d4987['font']=Math['floor'](0x1e*this['scale']['x'])+'px\x20fredoka-one-regular',_0x5d4987['fillStyle']='#fff',_0x5d4987['textAlign']='center',_0x5d4987['textBaseline']='middle',_0x5d4987['fillText']('$'+this['textPrice'],this['pos']['x']+this['size']['x']/this['scale']['x']/0x2,this['pos']['y']+this['size']['y']/this['scale']['y']/0x2);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.bg.item-panel')['requires']('impact.entity')['defines'](function(){
EntityItemPanel=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x368,0x2f5),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/item-panel.png',0x368,0x2f5),'centeredScale':!0x0,'center':null,'fillScale':null,'init':function(_0x12612c,_0x458824,_0x402a01){
this['parent'](_0x12612c,_0x458824,_0x402a01),this['addAnim']('idle',0x1,[0x0]),this['setAnchoredPosition'](_0x12612c-this['size']['x']/0x2,_0x458824-this['size']['y']/0x2,'center-middle');

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.shop-image')['requires']('impact.entity')['defines'](function(){
EntityShopImage=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'size':new Vector2(0x118,0xbe),'init':function(_0x378a3b,_0xafa120,_0x43d0a4){
this['parent'](_0x378a3b,_0xafa120,_0x43d0a4);

},'setImage':function(_0x6aeaea){
this['animSheet']=new ig['AnimationSheet']('media/graphics/sprites/game/icon-'+_0x6aeaea+'.png',0x118,0xbe),this['addAnim']('idle',0x1,[0x0]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.item-count-box')['requires']('impact.entity')['defines'](function(){
EntityItemCountBox=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'size':new Vector2(0x64,0x64),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/item-count.png',0x64,0x64),'init':function(_0x2b75a3,_0x450b47,_0x240277){
this['parent'](_0x2b75a3,_0x450b47,_0x240277),this['addAnim']('idle',0x1,[0x0]);

},'setText':function(_0x412c4e){
this['text']=_0x412c4e;

},'draw':function(){
this['parent']();
var _0x525d1a=ig['system']['context'];
_0x525d1a['font']='35px\x20fredoka-one-regular',_0x525d1a['fillStyle']='#fff',_0x525d1a['textAlign']='center',_0x525d1a['textBaseline']='middle',_0x525d1a['fillText'](_STRINGS['Game']['Lvl'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2-0x14),_0x525d1a['fillText'](this['text'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2+0x14);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.shop-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.controllers.popup-controller','game.entities.bg.item-panel','game.entities.bg.shadow','game.entities.text','game.entities.buttons.button-close','game.entities.games.shop-image','game.entities.games.item-count-box')['defines'](function(){
EntityShopController=EntityPopupController['extend']({
'titleText':null,'itemImage':null,'buildingClass':null,'countBox':null,'numberOwnedText':null,'descLine1Text':null,'descLine2Text':null,'descLine3Text':null,'multiplierText':null,'mulitplierNextText':null,'multiplierReqText':null,'id':0x0,'panel':new ig['Image']('media/graphics/sprites/game/item-panel.png'),'buildingImages':[new ig['Image']('media/graphics/sprites/game/popup-sunlight-icon.png'),new ig['Image']('media/graphics/sprites/game/popup-wateringcan-icon.png'),new ig['Image']('media/graphics/sprites/game/popup-fertilizer-icon.png'),new ig['Image']('media/graphics/sprites/game/popup-fruit-icon.png'),new ig['Image']('media/graphics/sprites/game/popup-research-icon.png')],'init':function(_0x27a3e5,_0x2046ed,_0x39e26){
this['parent'](_0x27a3e5,_0x2046ed,_0x39e26),this['icon']=this['buildingImages'][this['id']],this['spawnEntity'](EntityShadow,0x0,0x0,{
'zIndex':this['zIndex']-0x1
}),this['titleText']=_STRINGS['Game']['BuildingName'][this['buildingClass']['buildingIndex']]['toUpperCase'](),this['descLine1Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x1e,'fontColor':'#332823','text':'Test','zIndex':this['zIndex']+0x1
}),this['descLine2Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x28,'fontColor':'#332823','text':'Test','zIndex':this['zIndex']+0x1
}),this['descLine3Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x1e,'fontColor':'#332823','text':'Test','zIndex':this['zIndex']+0x1
}),this['multiplierText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x1e,'fontColor':'#a0c136','text':'Test','zIndex':this['zIndex']+0x1
}),this['mulitplierNextText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x1e,'fontColor':'#a0c136','text':'Test','zIndex':this['zIndex']+0x1
}),this['multiplierReqText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x1e,'fontColor':'#a0c136','text':'Test','zIndex':this['zIndex']+0x1
}),this['closeBtn']=this['spawnEntity'](EntityButtonClose,this['panel']['width']/0x2,-this['panel']['height']/0x2,{
'zIndex':this['zIndex']+0x1
}),this['closeBtn']['setParent'](this),this['countBox']=this['spawnEntity'](EntityItemCountBox,0.5*ig['system']['width']-0x1a,0.5*ig['system']['height']+0x64,{
'zIndex':this['zIndex']+0x1
}),this['countBox']['setAnchoredPosition'](-0x12c-this['countBox']['size']['x']/0x2,-0x96-this['countBox']['size']['y']/0x2,'center-middle'),this['descLine1Text']['setAnchoredPosition'](0x0,0x14,'center-middle'),this['descLine2Text']['setAnchoredPosition'](0x0,this['descLine1Text']['anchoredPositionY']+0x14+this['descLine2Text']['fontSize'],'center-middle'),this['descLine3Text']['setAnchoredPosition'](0x0,this['descLine2Text']['anchoredPositionY']+0x1e+this['descLine3Text']['fontSize'],'center-middle'),this['multiplierText']['setAnchoredPosition'](0x0,this['descLine3Text']['anchoredPositionY']+0x14+this['multiplierText']['fontSize'],'center-middle'),this['mulitplierNextText']['setAnchoredPosition'](0x0,this['multiplierText']['anchoredPositionY']+0x1e+this['mulitplierNextText']['fontSize'],'center-middle'),this['multiplierReqText']['setAnchoredPosition'](0x0,this['mulitplierNextText']['anchoredPositionY']+0x14+this['multiplierReqText']['fontSize'],'center-middle'),this['setDesc'](),ig['game']['sortEntitiesDeferred']();

},'draw':function(){
this['parent']();
var _0x3cb6cb=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
this['panel']['draw'](_0x3cb6cb['x']-this['panel']['width']/0x2,_0x3cb6cb['y']-this['panel']['height']/0x2);
var _0x1b246b=ig['system']['context'];
_0x1b246b['font']='75px\x20fredoka-one-regular',_0x1b246b['fillStyle']='#332823',_0x1b246b['textAlign']='center',_0x1b246b['fillText'](this['titleText'],_0x3cb6cb['x'],_0x3cb6cb['y']-0x12c),this['icon']['draw'](_0x3cb6cb['x']-this['icon']['width']/0x2,_0x3cb6cb['y']-0xdc);

},'hidePanel':function(){
this['kill'](),ig['game']['gameController']['enabledButtons'](),this['buildingClass']['onCloseShop']();

},'setBuildingClass':function(_0xe43032){
this['buildingClass']=_0xe43032,console['log']('Number\x20owned\x20:\x20'+ig['game']['sessionData']['numberOwned'][this['buildingClass']['buildingIndex']]),this['countBox']['setText'](ig['game']['sessionData']['numberOwned'][this['buildingClass']['buildingIndex']]),this['setDesc'](),ig['game']['sessionData']['levelUpgrade'][this['buildingClass']['buildingIndex']]>=this['buildingClass']['upgradeData']['length']-0x1&&this['multiplierReqText']['kill']();

},'setDesc':function(){
this['titleText']['text']=_STRINGS['Game']['BuildingName'][this['buildingClass']['buildingIndex']]['toUpperCase'](),this['countBox']['setText'](ig['game']['sessionData']['numberOwned'][this['buildingClass']['buildingIndex']]),this['descLine1Text']['text']=ig['game']['utility']['sentenceCase'](ig['game']['sessionData']['numberOwned'][this['buildingClass']['buildingIndex']]+'\x20'+_STRINGS['Game']['BuildingName'][this['buildingClass']['buildingIndex']]+_STRINGS['Game']['Producing']),this['descLine2Text']['text']='$\x20'+ig['game']['utility']['getInString'](this['buildingClass']['getCPS'](),0x1)+'\x20'+_STRINGS['Game']['PerSecond']['toUpperCase'](),this['descLine3Text']['text']=_STRINGS['Game']['Each']['toUpperCase']()+this['buildingClass']['buildingData']['BaseCPS']+'\x20'+_STRINGS['Game']['PerSecond']['toUpperCase'](),this['multiplierText']['text']=_STRINGS['Game']['CurrentMultiplier']+'\x20'+this['buildingClass']['currentMultiplier'],this['mulitplierNextText']['text']=_STRINGS['Game']['NextLevel']+'\x20'+(ig['game']['sessionData']['levelUpgrade'][this['buildingClass']['buildingIndex']]+0x1),this['multiplierReqText']['text']=_STRINGS['Game']['Requirement']+'\x20'+this['buildingClass']['getUpgradeData']()['Req']+'\x20'+ig['game']['utility']['sentenceCase'](_STRINGS['Game']['BuildingName'][this['buildingClass']['buildingIndex']]),ig['game']['sessionData']['levelUpgrade'][this['buildingClass']['buildingIndex']]>=this['buildingClass']['upgradeData']['length']-0x1&&this['multiplierReqText']['kill']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.building')['requires']('impact.entity','game.entities.games.button-shop','game.entities.controllers.shop-controller','game.entities.text','game.entities.buttons.button-animated')['defines'](function(){
EntityBuilding=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'shopBtn':null,'buildingPriceTxt':null,'shopPanel':null,'itemCountBox':null,'itemCountText':null,'currentMultiplier':0x1,'buildingData':null,'upgradeData':null,'buildingIndex':0x0,'currentPrice':0x0,'buyMultiplier':0x1,'size':new Vector2(0x87,0x87),'init':function(_0x3aadce,_0x237e62,_0x351cb2){
this['parent'](_0x3aadce,_0x237e62,_0x351cb2),this['setAnchoredPosition'](_0x3aadce-this['size']['x']/0x2,_0x237e62,'bottom-center'),this['shopBtn']=ig['game']['spawnEntity'](EntityButtonShop,this['anchoredPositionX']+this['size']['x']/0x2,-0x19,{
'zIndex':this['zIndex']+0x1
}),this['itemCountText']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x19,'fontColor':'#ffffff','textAlign':'center','outline':!0x0,'outlineColor':'#332823','text':0x0,'zIndex':this['zIndex']+0x1
}),this['itemCountText']['setAnchoredPosition'](this['anchoredPositionX']+this['size']['x']/0x2,this['anchoredPositionY']-0x3c,'bottom-center');

},'setResponsive':function(){

},'onShopClicked':function(){
this['shopPanel']=ig['game']['spawnEntity'](EntityShopController,0x0,0x0,{
'id':this['index'],'buildingClass':this,'zIndex':this['zIndex']+0x64
}),ig['game']['gameController']['disableButtons']();

},'hideShopPanel':function(){
this['shopPanel']&&(this['shopPanel']['kill'](),this['shopPanel']=null);

},'updateNumberOwned':function(){
ig['game']['sessionData']['numberOwned'][this['buildingIndex']]+=this['buyMultiplier'],ig['game']['gameController']['addScore'](-this['currentPrice']),this['itemCountText']['text']=_STRINGS['Game']['Lvl']+'\x20'+ig['game']['utility']['getInString'](ig['game']['sessionData']['numberOwned'][this['buildingIndex']],0x0),ig['game']['gameController']['updatePerSecond'](),ig['game']['gameController']['buyMultiplierBtn']['refreshMultiplier'](),this['checkUpgrade']();

},'getBasePrice':function(){
return ig['game']['utility']['clampNumber'](this['buildingData']['BaseCost']*Math['pow'](1.1,ig['game']['sessionData']['numberOwned'][this['buildingIndex']]),0x9,Number['MAX_VALUE']);

},'getCumulativePrice':function(_0x3dd202){
_0x3dd202=Math['pow'](1.15,_0x3dd202+ig['game']['sessionData']['numberOwned'][this['buildingIndex']]);
var _0x1917c4=Math['pow'](1.15,ig['game']['sessionData']['numberOwned'][this['buildingIndex']]);
return ig['game']['utility']['clampNumber'](this['buildingData']['BaseCost']*(_0x3dd202-_0x1917c4)/0.15);

},'getCPS':function(){
return ig['game']['sessionData']['numberOwned'][this['buildingIndex']]*this['buildingData']['BaseCPS']*this['currentMultiplier'];

},'upgradeAvailable':function(){
return ig['game']['sessionData']['levelUpgrade'][this['buildingIndex']]<this['upgradeData']['length']&&ig['game']['sessionData']['numberOwned'][this['buildingIndex']]>=this['upgradeData'][ig['game']['sessionData']['levelUpgrade'][this['buildingIndex']]]['Req']?!0x0:!0x1;

},'calculateMultiplier':function(){
this['currentMultiplier']=Math['pow'](0x2,ig['game']['sessionData']['levelUpgrade'][this['buildingIndex']]);

},'onBuyClicked':function(){
this['updateNumberOwned'](),ig['game']['gameController']['upgradeMaxBuyMultiplier'](),ig['soundHandler']['sfxPlayer']['play']('buttonBuy');

},'onCloseShop':function(){

},'checkUpgrade':function(){
this['upgradeAvailable']()&&ig['game']['gameController']['showUpgradeItem'](this);

},'getUpgradeData':function(){
return this['upgradeData'][ig['game']['sessionData']['levelUpgrade'][this['buildingIndex']]];

},'getPriceUpgrade':function(){
return ig['game']['utility']['getPriceFromExp'](this['getUpgradeData']()['Price'],this['getUpgradeData']()['Exp']);

},'updateBuyMultiplier':function(_0x502d31){
-0x1==_0x502d31&&(_0x502d31=ig['game']['sessionData']['cookies']*(1.15-0x1)/(this['buildingData']['BaseCost']*Math['pow'](1.15,ig['game']['sessionData']['numberOwned'][this['buildingIndex']]))+0x1,_0x502d31=Math['floor'](Math['log'](_0x502d31)/Math['log'](0xa)/(Math['log'](1.15)/Math['log'](0xa))),0x0>=_0x502d31&&(_0x502d31=0x1)),this['buyMultiplier']=_0x502d31,this['currentPrice']=this['getCumulativePrice'](_0x502d31),this['shopBtn']['setPrice'](this['currentPrice']),this['shopBtn']['renderButtonView']();

},'upgradeBuilding':function(){
ig['game']['sessionData']['levelUpgrade'][this['buildingIndex']]+=0x1,this['calculateMultiplier'](),ig['game']['gameController']['updatePerSecond'](),ig['game']['gameController']['upgradeMaxBuyMultiplier'](),this['checkUpgrade']();

},'draw':function(){
this['parent']();

},'clicked':function(){

},'clicking':function(){
this['parent']();

},'released':function(){
this['parent'](),!ig['game']['gameController']['overGoldenCookie']&&this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,this['onShopClicked']();

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonOK'));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.building-tapper')['requires']('game.entities.games.building')['defines'](function(){
EntityBuildingTapper=EntityBuilding['extend']({
'size':new Vector2(0x60,0x51),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/shop-sunlight.png',0x2c,0x2a),'icon':new ig['Image']('media/graphics/sprites/game/upgrade-buy-sunlight.png'),'index':0x0,'previousOwned':0x0,'init':function(_0x39eb85,_0x4e8399,_0x459939){
this['parent'](_0x39eb85,_0x4e8399,_0x459939),this['buildingIndex']=0x0,this['buildingData']=ig['buildingdb']['Building0'],this['upgradeData']=ig['upgradedb']['Building0'],this['shopBtn']['setParent'](this,!0x0),this['setResponsive'](),this['itemCountText']['text']=_STRINGS['Game']['Lvl']+'\x20'+ig['game']['sessionData']['numberOwned'][this['buildingIndex']],this['calculateMultiplier'](),this['checkUpgrade']();

},'onBuyClicked':function(){
this['parent'](),this['showtapperFX']();

},'showtapperFX':function(){
ig['game']['gameController']['addTapper'](this['previousOwned']),this['previousOwned']=ig['game']['sessionData']['numberOwned'][this['buildingIndex']];

},'draw':function(){
this['parent'](),ig['system']['context']['drawImage'](this['icon']['data'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.building-grandma')['requires']('game.entities.games.building')['defines'](function(){
EntityBuildingGrandma=EntityBuilding['extend']({
'size':new Vector2(0x56,0x56),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/shop-grandma.png',0x30,0x2b),'icon':new ig['Image']('media/graphics/sprites/game/upgrade-buy-wateringcan.png'),'index':0x1,'init':function(_0x16b5eb,_0x1f7038,_0x12ffdd){
this['parent'](_0x16b5eb,_0x1f7038,_0x12ffdd),this['buildingIndex']=0x1,this['buildingData']=ig['buildingdb']['Building1'],this['upgradeData']=ig['upgradedb']['Building1'],this['shopBtn']['setParent'](this,!0x0),this['setResponsive'](),this['itemCountText']['text']=_STRINGS['Game']['Lvl']+'\x20'+ig['game']['sessionData']['numberOwned'][this['buildingIndex']],this['calculateMultiplier'](),this['checkUpgrade']();

},'draw':function(){
this['parent'](),ig['system']['context']['drawImage'](this['icon']['data'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.building-farm')['requires']('game.entities.games.building')['defines'](function(){
EntityBuildingFarm=EntityBuilding['extend']({
'size':new Vector2(0x4c,0x4c),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/shop-farm.png',0x26,0x2e),'icon':new ig['Image']('media/graphics/sprites/game/upgrade-buy-fertilizer.png'),'index':0x2,'init':function(_0x2f953d,_0x1456a7,_0x36c21d){
this['parent'](_0x2f953d,_0x1456a7,_0x36c21d),this['buildingIndex']=0x2,this['buildingData']=ig['buildingdb']['Building2'],this['upgradeData']=ig['upgradedb']['Building2'],this['shopBtn']['setParent'](this,!0x0),this['setResponsive'](),this['itemCountText']['text']=_STRINGS['Game']['Lvl']+'\x20'+ig['game']['sessionData']['numberOwned'][this['buildingIndex']],this['calculateMultiplier'](),this['checkUpgrade']();

},'draw':function(){
this['parent'](),ig['system']['context']['drawImage'](this['icon']['data'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.building-factory')['requires']('game.entities.games.building')['defines'](function(){
EntityBuildingFactory=EntityBuilding['extend']({
'size':new Vector2(0x56,0x47),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/shop-factory.png',0x2b,0x31),'icon':new ig['Image']('media/graphics/sprites/game/upgrade-buy-factory.png'),'index':0x4,'init':function(_0x4c48f1,_0x103a98,_0x29f3f7){
this['parent'](_0x4c48f1,_0x103a98,_0x29f3f7),this['buildingIndex']=0x4,this['buildingData']=ig['buildingdb']['Building4'],this['upgradeData']=ig['upgradedb']['Building4'],this['shopBtn']['setParent'](this,!0x0),this['setResponsive'](),this['itemCountText']['text']=_STRINGS['Game']['Lvl']+'\x20'+ig['game']['sessionData']['numberOwned'][this['buildingIndex']],this['calculateMultiplier'](),this['checkUpgrade']();

},'draw':function(){
this['parent'](),ig['system']['context']['drawImage'](this['icon']['data'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.building-bakery')['requires']('game.entities.games.building')['defines'](function(){
EntityBuildingBakery=EntityBuilding['extend']({
'size':new Vector2(0x46,0x4b),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/shop-bakery.png',0x23,0x2c),'icon':new ig['Image']('media/graphics/sprites/game/upgrade-buy-bakery.png'),'centeredScale':!0x0,'index':0x3,'init':function(_0x4d2ca8,_0x2b0a46,_0x499e58){
this['buildingIndex']=0x3,this['buildingData']=ig['buildingdb']['Building3'],this['upgradeData']=ig['upgradedb']['Building3'],this['parent'](_0x4d2ca8,_0x2b0a46,_0x499e58),this['shopBtn']['setParent'](this,!0x0),this['setResponsive'](),this['itemCountText']['text']=_STRINGS['Game']['Lvl']+'\x20'+ig['game']['sessionData']['numberOwned'][this['buildingIndex']],this['calculateMultiplier'](),this['checkUpgrade']();

},'draw':function(){
this['parent'](),ig['system']['context']['drawImage'](this['icon']['data'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.finger-icon')['requires']('impact.entity')['defines'](function(){
EntityFingerIcon=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x2d,0x2c),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/floating-tap.png',0x2d,0x2c),'init':function(_0xd3cff1,_0xd7b015,_0x34f0d2){
this['parent'](_0xd3cff1,_0xd7b015,_0x34f0d2),this['addAnim']('idle',0x1,[0x0]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.tapper-fx')['requires']('impact.entity','game.entities.games.finger-icon')['defines'](function(){
EntityTapperFX=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'tapperArray':[],'currentAngle':0x0,'timeAnimate':0x0,'currentIndex':0x0,'yOffset':0x0,'xOffset':0x0,'centerOffset':{
'x':0x0,'y':-0x7d
},'radius':0x136,'init':function(_0x265926,_0x859895,_0x48792b){
this['parent'](_0x265926,_0x859895,_0x48792b),this['xOffset']=this['radius']+0xa,this['yOffset']=this['radius']+0xa;

},'addTapper':function(_0x3f6c72){
var _0x591909=this['tapperArray']['length'];
_0x3f6c72>0x24-_0x591909&&(_0x3f6c72=0x24-_0x591909);
for(i=0x0;
i<_0x3f6c72;
i++)_0x591909=ig['game']['spawnEntity'](EntityFingerIcon,0.5*ig['system']['width']-(this['radius']+0xa)+this['centerOffset']['x'],0.5*ig['system']['height']-(this['radius']+0xa)+this['centerOffset']['y'],{
'zIndex':this['zIndex']
}),this['tapperArray']['push'](_0x591909);
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent'](),ig['game']['gameController']['isPaused']||(this['currentAngle']+=0.1,this['moveTapper']());

},'moveTapper':function(){
length=this['tapperArray']['length'];
for(i=0x0;
i<length;
i++)angle=this['currentAngle']+0xa*i,i==this['currentIndex']?(xPos=this['xOffset']*Math['cos'](angle*Math['PI']/0xb4)+this['centerOffset']['x'],yPos=this['yOffset']*Math['sin'](angle*Math['PI']/0xb4)+this['centerOffset']['y']):(xPos=(this['radius']+0xa)*Math['cos'](angle*Math['PI']/0xb4)+this['centerOffset']['x'],yPos=(this['radius']+0xa)*Math['sin'](angle*Math['PI']/0xb4)+this['centerOffset']['y']),this['tapperArray'][i]['setAnchoredPosition'](xPos-0x8,yPos-0xc,'center-middle');
this['timeAnimate']+=ig['system']['tick'],0x1<=this['timeAnimate']&&(this['timeAnimate']=0x0,0x0<this['tapperArray']['length']&&(this['tweenOffset'](),this['currentIndex']+=0x1,this['currentIndex']>=this['tapperArray']['length']&&(this['currentIndex']=0x0)));

},'tweenOffset':function(){
this['tween']({
'xOffset':this['radius'],'yOffset':this['radius']
},0.5,{
'delay':0x0,'easing':ig['Tween']['Easing']['Exponential']['EaseInOut']
})['start'](),this['tween']({
'xOffset':this['radius']+0xa,'yOffset':this['radius']+0xa
},0.5,{
'delay':0.5,'easing':ig['Tween']['Easing']['Exponential']['EaseInOut']
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.small-cookie')['requires']('impact.entity','impact.entity-pool')['defines'](function(){
EntitySmallCookie=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x5e,0x5d),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/coins.png',0x48,0x5d),'alpha':0x1,'visible':!0x1,'init':function(_0x3cf23f,_0x265494,_0x3612cb){
this['parent'](_0x3cf23f,_0x265494,_0x3612cb),this['addAnim']('idle',0x1,[0x0]);

},'setAlpha':function(_0x2f92ef){
this['alpha']=_0x2f92ef,this['setAnchoredPosition'](Math['random']()*ig['system']['width']-ig['system']['width']/0x2-0x32,-0x64,'top-center'),_0x2f92ef=0x4b0*Math['random']()+0x190,ig['game']['utility']['setMoveTween'](this,this['anchoredPositionX'],this['anchoredPositionY']+_0x2f92ef,0xa,0x0,ig['Tween']['Easing']['Linear']['EaseNone']),ig['game']['utility']['setFadeHide'](this,0.01,0xa,0x0,ig['Tween']['Easing']['Exponential']['EaseInOut']),this['visible']=!0x0;

},'setGift':function(_0x2d6b8f,_0x5a9a7a){
this['alpha']=0x1,this['setAnchoredPosition'](_0x2d6b8f,_0x5a9a7a,'center-middle');
var _0x3c5c69=ig['system']['width']-this['anchoredPositionX'],_0x2af152=ig['system']['height']-this['anchoredPositionY'],_0x3c5c69=Math['sqrt'](_0x3c5c69*_0x3c5c69+_0x2af152*_0x2af152),_0x2af152=0x168*Math['random']();
xPos=_0x3c5c69*Math['cos'](_0x2af152*Math['PI']/0xb4),yPos=_0x3c5c69*Math['sin'](_0x2af152*Math['PI']/0xb4),ig['game']['utility']['setMoveTween'](this,xPos,yPos,0x5,0x0),ig['game']['utility']['setFadeHide'](this,0.01,0x2,0x0,ig['Tween']['Easing']['Exponential']['EaseInOut']),this['visible']=!0x0;

},'draw':function(){
this['parent'](),this['currentAnim']['alpha']=this['alpha'];

},'hide':function(){
this['setAnchoredPosition'](0x0,-0xc8,'top-center'),this['visible']=!0x1;

}
}),ig['EntityPool']['enableFor'](EntitySmallCookie);

}),ig['baked']=!0x0,ig['module']('game.entities.games.cookie-fx')['requires']('impact.entity','game.entities.games.small-cookie')['defines'](function(){
EntityCookieFX=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'cookiesArray':[],'cookiesEffect':[],'generateTimeGap':0.1,'timeCount':0x0,'currentIndex':0x0,'init':function(_0x530625,_0x1c8010,_0x222674){
this['parent'](_0x530625,_0x1c8010,_0x222674),this['preWarmCookies']();

},'preWarmCookies':function(){
for(i=0x0;
0x64>i;
i++){
var _0x2dbf7f=ig['game']['spawnEntity'](EntitySmallCookie,-0x64,-0x64,{
'zIndex':this['zIndex']
});
this['cookiesArray']['push'](_0x2dbf7f);

}
},'showCookies':function(_0x56804c){
for(i=0x0;
i<_0x56804c;
i++)this['cookiesEffect']['length']<this['cookiesArray']['length']&&this['cookiesEffect']['push'](0x0);

},'update':function(){
this['parent'](),!ig['game']['gameController']['inTutorial']&&!ig['game']['gameController']['isPaused']&&(this['timeCount']+=ig['system']['tick'],this['timeCount']>=this['generateTimeGap']&&(this['timeCount']=0x0,0x0<this['cookiesEffect']['length']&&(this['showCookie'](),this['cookiesEffect']['shift']())));

},'showCookie':function(){
this['cookiesArray'][this['currentIndex']]['visible']||(this['cookiesArray'][this['currentIndex']]['setAlpha'](0.5),this['currentIndex']++,this['currentIndex']>=this['cookiesArray']['length']&&(this['currentIndex']=0x0));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.golden-cookie')['requires']('impact.entity','game.entities.games.score-fx','game.entities.games.small-cookie')['defines'](function(){
EntityGoldenCookie=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x7d,0xa1),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/money-bag.png',0x7d,0xa1),'centeredScale':!0x0,'smallCookieArray':[],'manager':null,'isMoving':!0x1,'duration':0xf,'currentDuration':0x0,'speed':0.75,'alpha':0x1,'currentAngle':0x0,'distance':0x0,'targetDistance':0x0,'angleMovement':0x0,'cookieMoveAngle':0x0,'changeTargetDuration':0x0,'goldenTimeMin':0x3c,'goldenTimeMax':0xb4,'init':function(_0x394e3f,_0x41620c,_0x5a3bac){
this['parent'](_0x394e3f,_0x41620c,_0x5a3bac),this['addAnim']('idle',0x1,[0x0]),this['preWarmSmallCookies'](),ig['game']['sortEntitiesDeferred']();

},'moveCookie':function(_0x32bfef){
this['hide'](),this['isEnabled']=!0x0,this['manager']=_0x32bfef,this['currentDuration']=0x0,this['setNewPosition'](),this['isMoving']=!0x0,this['alpha']=0x1;

},'update':function(){
this['parent']();
if(!ig['game']['gameController']['inTutorial']&&!ig['game']['gameController']['isPaused']&&!(!0x1==this['isEnabled']||ig['game']['gameController']['buttonsDisabled'])&&this['isMoving'])this['currentDuration']+=ig['system']['tick'],this['cookieMoveAngle']+=this['angleMovement'],this['animateGoldenCookie'](),this['currentDuration']>=this['changeTargetDuration']&&(this['setNewPosition'](),ig['game']['gameController']['tutorialManager']['checkGoldenTutorial']()),this['currentDuration']>=this['duration']&&(this['isMoving']=!0x1,ig['game']['utility']['setFadeHide'](this,0x0,1.5,0x0));

},'animateGoldenCookie':function(){
this['distance']=ig['game']['utility']['lerp'](this['distance'],this['targetDistance'],this['speed']*ig['system']['tick']),xPos=this['distance']*Math['cos'](this['cookieMoveAngle']*Math['PI']/0xb4),yPos=this['distance']*Math['sin'](this['cookieMoveAngle']*Math['PI']/0xb4),this['setAnchoredPosition'](xPos-this['size']['x']/this['scale']['x']/0x2,yPos-this['size']['y']/this['scale']['y']/0x2,'center-middle'),0x32>=Math['abs'](this['distance']-this['targetDistance'])&&ig['game']['gameController']['tutorialManager']['checkGoldenTutorial']();

},'setNewPosition':function(){
var _0xcf3643=this['anchoredPositionX']+this['size']['x']/this['scale']['x']/0x2,_0x57f85b=this['anchoredPositionY']+this['size']['y']/this['scale']['y']/0x2;
this['distance']=Math['sqrt'](_0xcf3643*_0xcf3643+_0x57f85b*_0x57f85b),this['targetDistance']=0x96*Math['random']()+0x64,this['angleMovement']=Math['random']()-0.5,this['changeTargetDuration']=Math['random']()*this['duration']-this['currentDuration']+this['currentDuration'];

},'getGiftScore':function(){
percentage=Math['floor'](0xf*Math['random']()+0xf),giftScore=percentage*ig['game']['gameController']['perSecond'],this['showEffect'](giftScore,percentage);

},'preWarmSmallCookies':function(){
for(i=0x0;
i<this['goldenTimeMax'];
i++){
var _0x55a209=ig['game']['spawnEntity'](EntitySmallCookie,-0x64,-0x64,{
'zIndex':this['zIndex']
});
this['smallCookieArray']['push'](_0x55a209);

}
},'showFX':function(_0x3f0b15,_0x3818be){
for(i=0x0;
i<_0x3818be;
i++)this['smallCookieArray'][i]['setGift'](this['anchoredPositionX'],this['anchoredPositionY']);
ig['game']['spawnEntity'](EntityScoreFX,0x0,0x0,{

})['showGoldenFX'](ig['game']['utility']['getInString'](_0x3f0b15,0x1),this['anchoredPositionX'],this['anchoredPositionY']);

},'clicked':function(){
this['isEnabled']&&(score=this['getGiftScore'](),ig['soundHandler']['sfxPlayer']['play']('moneybag'));

},'showEffect':function(_0x3779c0,_0xa42d54){
this['showFX'](_0x3779c0,_0xa42d54),this['manager']['destroyGoldenCookie'](_0x3779c0);

},'clicking':function(){

},'released':function(){
setTimeout(function(){
ig['game']['gameController']['overGoldenCookie']=!0x1;

}['bind'](this),0x64);

},'over':function(){
this['isEnabled']&&(ig['game']['gameController']['overGoldenCookie']=!0x0);

},'leave':function(){
setTimeout(function(){
ig['game']['gameController']['overGoldenCookie']=!0x1;

}['bind'](this),0x64);

},'hide':function(){
this['setAnchoredPosition'](-ig['system']['width']-0xc8,-ig['system']['height']-0xc8,'top-left'),this['currentAngle']=0x0,this['isMoving']=!0x1;

},'draw':function(){
this['parent'](),this['currentAnim']['alpha']=this['alpha'],this['currentAnim']['angle']=this['currentAngle'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.button-generic')['requires']('game.entities.buttons.button-animated')['defines'](function(){
EntityButtonGeneric=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'index':0x0,'panelParent':null,'text':null,'size':new Vector2(0xe4,0x54),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/generic-btn.png',0xe4,0x54),'init':function(_0x2fea1e,_0x4ed5e2,_0x340d02){
this['parent'](_0x2fea1e,_0x4ed5e2,_0x340d02),this['addAnim']('idle',0x1,[0x0]);

},'setParent':function(_0x3d68a0){
this['panelParent']=_0x3d68a0;

},'clicked':function(){

},'clicking':function(){
this['parent']();

},'renderButtonView':function(){

},'released':function(){
this['parent'](),!ig['game']['gameController']['overGoldenCookie']&&this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,this['panelParent']['onGenericBtnClick']();

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonOK'));

},'draw':function(){
this['parent']();
var _0xc17726=ig['system']['context'];
_0xc17726['font']=Math['floor'](0x28*this['scale']['x'])+'px\x20fredoka-one-regular',_0xc17726['fillStyle']='#fff',_0xc17726['textAlign']='center',_0xc17726['textBaseline']='middle',_0xc17726['fillText'](this['text'],this['pos']['x']+this['size']['x']/this['scale']['x']/0x2,this['pos']['y']+this['size']['y']/this['scale']['y']/0x2);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.offline-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.controllers.popup-controller','game.entities.bg.item-panel','game.entities.bg.shadow','game.entities.text','game.entities.games.button-generic')['defines'](function(){
EntityOfflineController=EntityPopupController['extend']({
'titleText':null,'okBtn':null,'okText':null,'descLine1Text':null,'timeText':null,'descLine2Text':null,'earningText':null,'earning':0x0,'timeGap':0x0,'panel':new ig['Image']('media/graphics/sprites/game/offline-panel.png'),'init':function(_0x2acc89,_0x20ccd4,_0x4ecefe){
this['parent'](_0x2acc89,_0x20ccd4,_0x4ecefe),this['spawnEntity'](EntityShadow,0x0,0x0,{
'zIndex':this['zIndex']-0x1
}),this['titleText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x46,'fontColor':'#a0c136ff','text':_STRINGS['Game']['Offline'],'zIndex':this['zIndex']+0x1
}),this['descLine1Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x23,'fontColor':'#3a2c25','text':'Test','zIndex':this['zIndex']+0x1
}),this['timeText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x2d,'fontColor':'#a98467','text':'Test','zIndex':this['zIndex']+0x1
}),this['descLine2Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x23,'fontColor':'#3a2c25','text':'Test','zIndex':this['zIndex']+0x1
}),this['earningText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x2d,'fontColor':'#a98467','text':'Test','zIndex':this['zIndex']+0x1
}),this['okBtn']=this['spawnEntity'](EntityButtonGeneric,0.5*ig['system']['width']-0x1a,0.5*ig['system']['height']+0x1e,{
'zIndex':this['zIndex']+0x1,'text':_STRINGS['Game']['OkayBtn']
}),this['okBtn']['setParent'](this,0x1),this['titleText']['setAnchoredPosition'](0x0,-0x113,'center-middle'),this['okBtn']['setAnchoredPosition'](-(this['okBtn']['size']['x']/this['okBtn']['scale']['x']/0x2),0xd7,'center-middle'),this['descLine1Text']['setAnchoredPosition'](0x0,-0x78,'center-middle'),this['timeText']['setAnchoredPosition'](0x0,-0x3c,'center-middle'),this['descLine2Text']['setAnchoredPosition'](0x0,0x14,'center-middle'),this['earningText']['setAnchoredPosition'](0x0,0x50,'center-middle'),ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();

},'onGenericBtnClick':function(){
this['hidePanel']();

},'hidePanel':function(){
this['kill'](),ig['game']['gameController']['offlinePanel']=null,ig['game']['gameController']['enabledButtons']();

},'showEarning':function(_0x576c1a,_0x5720ad){
this['timeGap']=_0x5720ad,this['earning']=_0x576c1a,this['setDesc']();

},'setDesc':function(){
this['descLine1Text']['text']=_STRINGS['Game']['OfflineDesc'],this['timeText']['text']=ig['game']['utility']['getStringTime'](this['timeGap']),this['descLine2Text']['text']=_STRINGS['Game']['EarnedDesc'],this['earningText']['text']='$\x20'+ig['game']['utility']['getInString'](this['earning'],0x1)+'\x20'+_STRINGS['Game']['Score']['toUpperCase']();

},'draw':function(){
this['parent']();
var _0x10735a=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
this['panel']['draw'](_0x10735a['x']-this['panel']['width']/0x2,_0x10735a['y']-this['panel']['height']/0x2);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.buy-multiplier')['requires']('game.entities.buttons.button-animated','game.entities.text')['defines'](function(){
EntityBuyMultiplier=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'zIndex':0x3e8,'index':0x0,'panelParent':null,'multiplierArray':[0x1,0xa,0x64,-0x1],'multiplierText':['1x','10x','100x','MAX'],'indexMultiplier':0x0,'buttonText':null,'size':new Vector2(0xe4,0x54),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/generic-btn.png',0xe4,0x54),'init':function(_0x3be144,_0x2589b4,_0xed1793){
this['zIndex']=0x258,this['parent'](_0x3be144,_0x2589b4,_0xed1793),this['addAnim']('idle',0x1,[0x0]),this['setAnchoredPosition'](0x15e-this['size']['x']/0x2,-0x190,'bottom-center'),this['refreshMultiplier']();

},'renderTextMultiplier':function(){
this['buttonText']=_STRINGS['Game']['Buy']+'\x20'+this['multiplierText'][this['indexMultiplier']];

},'refreshMultiplier':function(){
ig['game']['gameController']['changeBuyMultiplier'](this['multiplierArray'][this['indexMultiplier']]),this['renderTextMultiplier'](),console['log']('Refresh\x20multiplier\x20:\x20'+this['multiplierArray'][this['indexMultiplier']]);

},'setParent':function(_0x1e67d6){
this['panelParent']=_0x1e67d6;

},'clicked':function(){

},'clicking':function(){
ig['game']['gameController']['isPaused']||this['parent']();

},'renderButtonView':function(){

},'released':function(){
ig['game']['gameController']['isPaused']||(this['parent'](),!ig['game']['gameController']['overGoldenCookie']&&this['isEnabled']&&(this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,this['indexMultiplier']+=0x1,this['indexMultiplier']>=this['multiplierArray']['length']&&(this['indexMultiplier']=0x0),this['refreshMultiplier']();

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonOK')));

},'draw':function(){
this['parent']();
var _0x116cab=ig['system']['context'];
_0x116cab['font']=Math['floor'](0x28*this['scale']['x'])+'px\x20fredoka-one-regular',_0x116cab['fillStyle']='#fff',_0x116cab['textAlign']='center',_0x116cab['textBaseline']='middle',_0x116cab['fillText'](this['buttonText'],this['pos']['x']+this['size']['x']/this['scale']['x']/0x2,this['pos']['y']+this['size']['y']/this['scale']['y']/0x2);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.building-icon')['requires']('impact.entity')['defines'](function(){
EntityBuildingIcon=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'size':new Vector2(0x4b,0x4b),'images':[new ig['Image']('media/graphics/sprites/game/sunlight-icon-shop.png'),new ig['Image']('media/graphics/sprites/game/wateringcan-icon.png'),new ig['Image']('media/graphics/sprites/game/fertilizer-icon.png'),new ig['Image']('media/graphics/sprites/game/fruit-icon.png'),new ig['Image']('media/graphics/sprites/game/research-icon.png')],'image':null,'init':function(_0x357469,_0x148977,_0xfda7b2){
this['parent'](_0x357469,_0x148977,_0xfda7b2);

},'setImage':function(_0x1c57b4){
this['image']=this['images'][_0x1c57b4];

},'draw':function(){
this['parent'](),ig['responsive']['drawScaledImage'](this['image'],this['pos']['x']+0x2d,this['pos']['y']+this['image']['height']/0x2,0.8,0.8,0.5,0.5);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.upgrade-item')['requires']('impact.entity','game.entities.games.button-shop','game.entities.text','game.entities.games.building-icon')['defines'](function(){
EntityUpgradeItem=EntityPopupController['extend']({
'centeredScale':!0x0,'size':new Vector2(0x179,0x83),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/upgrade-box.png',0x179,0x83),'images':[new ig['Image']('media/graphics/sprites/game/sunlight-icon-shop.png'),new ig['Image']('media/graphics/sprites/game/wateringcan-icon.png'),new ig['Image']('media/graphics/sprites/game/fertilizer-icon.png'),new ig['Image']('media/graphics/sprites/game/fruit-icon.png'),new ig['Image']('media/graphics/sprites/game/research-icon.png')],'buttonbuy':null,'currentPrice':0x0,'upgrademanager':null,'buildingData':null,'animDuration':0.3,'currentIndex':0x0,'textUpgrade':null,'init':function(_0x19c114,_0x2b6646,_0x3f4af2){
this['parent'](_0x19c114,_0x2b6646,_0x3f4af2),this['addAnim']('idle',0x1,[0x0]),this['icon']=this['images'][this['buildingData']['buildingIndex']],this['title']=new ig['Textwrapper'](0x12,'fredoka-one-regular'),this['textUpgrade']=_STRINGS['Game']['BuildingName'][this['buildingData']['buildingIndex']]+'\x20'+_STRINGS['Game']['Upgrade'],this['currentPrice']=this['buildingData']['getPriceUpgrade'](),console['log']('Current\x20price\x20:\x20'+this['currentPrice']),this['buttonbuy']=this['spawnEntity'](EntityButtonShop,0.5*ig['system']['width']-0x1a,0.5*ig['system']['height']+0x1e,{
'zIndex':this['zIndex']+0x1,'price':this['currentPrice']
}),this['buttonbuy']['setParent'](this,!0x1),this['buttonbuy']['renderButtonView']();

},'setData':function(){
this['currentPrice']=this['buildingData']['getPriceUpgrade'](),this['buttonbuy']['renderButtonView']();

},'setPosition':function(_0x3c81e7,_0x2d4768){
this['currentIndex']=_0x3c81e7,this['setAnchoredPosition'](-this['size']['x'],(this['size']['y']+0xa)*_0x3c81e7+_0x2d4768,'top-left'),this['buttonbuy']['setAnchoredPosition'](this['anchoredPositionX']+this['size']['x']/0x2-0xa,this['anchoredPositionY']+0x2d,'top-left'),this['showAnim']();

},'onBuyClicked':function(){
this['upgrademanager']['onShowUpgradePanel'](this['currentIndex']),ig['soundHandler']['sfxPlayer']['play']('buttonOK');

},'onUpgradeAnimation':function(){
this['hideAnim'](),setTimeout(function(){
this['upgrademanager']['onRemoveItem'](this['currentIndex']);

}['bind'](this),0x3e8*this['animDuration']);

},'hideAnim':function(){
ig['game']['utility']['setMoveTween'](this,this['anchoredPositionX']-this['size']['x'],this['anchoredPositionY'],this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseOut']),ig['game']['utility']['setMoveTween'](this['buttonbuy'],this['buttonbuy']['anchoredPositionX']-this['size']['x'],this['buttonbuy']['anchoredPositionY'],this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseOut']);

},'showAnim':function(){
ig['game']['utility']['setMoveTween'](this,this['anchoredPositionX']+this['size']['x'],this['anchoredPositionY'],this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseInOut']),ig['game']['utility']['setMoveTween'](this['buttonbuy'],this['buttonbuy']['anchoredPositionX']+this['size']['x'],this['buttonbuy']['anchoredPositionY'],this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseInOut']);

},'repositionAnim':function(_0x260d0c,_0x5afcb1){
this['currentIndex']!=_0x260d0c&&(this['currentIndex']=_0x260d0c,gap=this['anchoredPositionY']-((this['size']['y']+0xa)*this['currentIndex']+_0x5afcb1),ig['game']['utility']['setMoveTween'](this,this['anchoredPositionX'],this['anchoredPositionY']-gap,this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseInOut']),ig['game']['utility']['setMoveTween'](this['buttonbuy'],this['buttonbuy']['anchoredPositionX'],this['buttonbuy']['anchoredPositionY']-gap,this['animDuration'],0x0,ig['Tween']['Easing']['Bounce']['EaseInOut']));

},'draw':function(){
this['parent'](),ig['responsive']['drawScaledImage'](this['icon'],this['pos']['x']+0x55,this['pos']['y']+this['icon']['height']/0x2,0.8,0.8,0.5,0.5);
var _0x2b00d7=this['title']['wrapText'](this['textUpgrade'],0xfa);
this['title']['drawTextList'](_0x2b00d7,this['pos']['x']+0xfa,this['pos']['y']+0x19);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.button-buy')['requires']('game.entities.buttons.button-animated')['defines'](function(){
EntityButtonBuy=EntityButtonAnimated['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'zIndex':0x3e8,'index':0x0,'panelParent':null,'buyCount':0x0,'size':new Vector2(0xfc,0x76),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/item-buy-btn.png',0xfc,0x76),'init':function(_0x43fddf,_0x347208,_0x233a11){
this['parent'](_0x43fddf,_0x347208,_0x233a11),this['addAnim']('idle',0x1,[0x0]),this['setAnchoredPosition'](_0x43fddf-this['size']['x']/0x2,_0x347208-this['size']['y']/0x2,'center-middle'),this['textPrice']=ig['game']['utility']['getInString'](this['price'],0x0);

},'setParent':function(_0x50ea4e,_0x2f614b){
this['panelParent']=_0x50ea4e,this['buyCount']=_0x2f614b;

},'clicked':function(){

},'clicking':function(){
this['isEnabled']&&ig['game']['sessionData']['cookies']>=this['panelParent']['basePrice']*this['buyCount']&&this['parent']();

},'renderButtonView':function(){
this['currentAnim']['alpha']=ig['game']['sessionData']['cookies']>=this['panelParent']['basePrice']*this['buyCount']?0x1:0.5;

},'released':function(){
this['isEnabled']&&ig['game']['sessionData']['cookies']>=this['panelParent']['basePrice']*this['buyCount']&&(this['parent'](),this['isEnabled']=!0x1,setTimeout(function(){
this['isEnabled']=!0x0,this['panelParent']['onBuyClicked'](this['buyCount']);

}['bind'](this),0x64),ig['soundHandler']['sfxPlayer']['play']('buttonBuy'));

},'draw':function(){
this['parent']();
var _0x1122ae=ig['system']['context'];
_0x1122ae['font']=Math['floor'](0x32*this['scale']['x'])+'px\x20fredoka-one-regular',_0x1122ae['fillStyle']='#fff',_0x1122ae['textAlign']='center',_0x1122ae['textBaseline']='middle',_0x1122ae['fillText']('$'+this['textPrice'],this['pos']['x']+this['size']['x']/this['scale']['x']/0x2,this['pos']['y']+this['size']['y']/this['scale']['y']/0x2);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.upgrade-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.controllers.popup-controller','game.entities.bg.item-panel','game.entities.bg.shadow','game.entities.text','game.entities.buttons.button-close','game.entities.games.shop-image','game.entities.games.button-buy','game.entities.games.item-count-box')['defines'](function(){
EntityUpgradeController=EntityPopupController['extend']({
'titleText':null,'itemImage':null,'basePrice':0x0,'buyBtn':null,'buyPriceText':null,'buildingClass':null,'countBox':null,'levelText':null,'descLine1Text':null,'descLine2Text':null,'descLine3Text':null,'panelParent':null,'buildingIndex':0x0,'panel':new ig['Image']('media/graphics/sprites/game/item-panel.png'),'buildingImages':[new ig['Image']('media/graphics/sprites/game/popup-sunlight-icon.png'),new ig['Image']('media/graphics/sprites/game/popup-wateringcan-icon.png'),new ig['Image']('media/graphics/sprites/game/popup-fertilizer-icon.png'),new ig['Image']('media/graphics/sprites/game/popup-fruit-icon.png'),new ig['Image']('media/graphics/sprites/game/popup-research-icon.png')],'init':function(_0x5e49c2,_0x28d619,_0xd5b88f){
this['parent'](_0x5e49c2,_0x28d619,_0xd5b88f),this['spawnEntity'](EntityShadow,0x0,0x0,{
'zIndex':this['zIndex']-0x1
}),this['icon']=this['buildingImages'][this['id']],this['titleText']=_STRINGS['Game']['BuildingName'][this['buildingClass']['buildingIndex']]['toUpperCase'](),this['basePrice']=ig['game']['utility']['getPriceFromExp'](this['buildingClass']['getUpgradeData']()['Price'],this['buildingClass']['getUpgradeData']()['Exp']),this['descLine1Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x28,'fontColor':'#332823','text':'Test','zIndex':this['zIndex']+0x1
}),this['descLine2Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x1e,'fontColor':'#332823','text':'Test','zIndex':this['zIndex']+0x1
}),this['descLine3Text']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x1e,'fontColor':'#a0c136','text':'Test','zIndex':this['zIndex']+0x1
}),this['closeBtn']=this['spawnEntity'](EntityButtonClose,this['panel']['width']/0x2,-this['panel']['height']/0x2,{
'zIndex':this['zIndex']+0x1
}),this['closeBtn']['setParent'](this),this['buyBtn']=this['spawnEntity'](EntityButtonBuy,0x0,0x118,{
'zIndex':this['zIndex']+0x1,'price':this['basePrice']
}),this['buyBtn']['setParent'](this,0x1),this['renderButtonsView'](),this['countBox']=this['spawnEntity'](EntityItemCountBox,0.5*ig['system']['width']-0x1a,0.5*ig['system']['height']+0x64,{
'zIndex':this['zIndex']+0x1
}),this['countBox']['setAnchoredPosition'](-0x12c-this['countBox']['size']['x']/0x2,-0x96-this['countBox']['size']['y']/0x2,'center-middle'),this['countBox']['setText'](ig['game']['sessionData']['numberOwned'][this['buildingClass']['buildingIndex']]),this['setDesc'](),this['descLine1Text']['setAnchoredPosition'](0x0,0x28,'center-middle'),this['descLine2Text']['setAnchoredPosition'](0x0,0x5a,'center-middle'),this['descLine3Text']['setAnchoredPosition'](0x0,0x87,'center-middle'),ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0xd57061=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
this['panel']['draw'](_0xd57061['x']-this['panel']['width']/0x2,_0xd57061['y']-this['panel']['height']/0x2);
var _0x59db57=ig['system']['context'];
_0x59db57['font']='75px\x20fredoka-one-regular',_0x59db57['fillStyle']='#332823',_0x59db57['textAlign']='center',_0x59db57['fillText'](this['titleText'],_0xd57061['x'],_0xd57061['y']-0x12c),this['icon']['draw'](_0xd57061['x']-this['icon']['width']/0x2,_0xd57061['y']-0xdc);

},'hidePanel':function(){
this['kill'](),ig['game']['gameController']['enabledButtons']();

},'setBuildingClass':function(_0x25cf01,_0x2df527,_0x258d11){
console['log']('Set\x20building\x20class\x20upgrade\x20panel'),this['panelParent']=_0x2df527,this['buildingIndex']=_0x258d11,this['buildingClass']=_0x25cf01,this['levelText']['text']=ig['game']['sessionData']['levelUpgrade'][this['buildingClass']['buildingIndex']]+0x1,this['changeTitle'](),this['setPrice'](),this['setDesc'](),ig['game']['sessionData']['levelUpgrade'][this['buildingClass']['buildingIndex']]>=this['buildingClass']['upgradeData']['length']-0x1&&this['descLine3Text']['kill']();

},'changeTitle':function(){

},'setPrice':function(){
this['basePrice']=ig['game']['utility']['getPriceFromExp'](this['buildingClass']['getUpgradeData']()['Price'],this['buildingClass']['getUpgradeData']()['Exp']),this['renderButtonsView']();

},'onBuyClicked':function(_0x24e7f8){
ig['game']['sessionData']['cookies']>=this['basePrice']*_0x24e7f8&&(ig['game']['gameController']['addScore'](-this['basePrice']*_0x24e7f8),this['panelParent']['onUpgradeConfirmed'](this['id']),this['buildingClass']['upgradeBuilding'](),ig['game']['gameController']['enabledButtons'](),this['kill']());

},'renderButtonsView':function(){
this['buyBtn']['renderButtonView']();

},'setDesc':function(){
this['icon']=this['buildingImages'][this['buildingClass']['buildingIndex']],this['descLine1Text']['text']=_STRINGS['Game']['UpgradeDesc'][this['buildingClass']['buildingIndex']],this['descLine2Text']['text']=_STRINGS['Game']['CurrentMultiplier']+'\x20'+this['buildingClass']['currentMultiplier'],this['descLine3Text']['text']=_STRINGS['Game']['NextMultiplier']+'\x20'+0x2*this['buildingClass']['currentMultiplier'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.upgrade-manager')['requires']('impact.entity','game.entities.games.upgrade-item','game.entities.controllers.upgrade-controller')['defines'](function(){
EntityUpgradeManager=ig['Entity']['extend']({
'centeredScale':!0x0,'upgradeArray':[],'buildingArray':[],'yDistance':0xc8,'upgradePanel':null,'init':function(_0x321a4b,_0x4e16ae,_0x4940bc){
this['parent'](_0x321a4b,_0x4e16ae,_0x4940bc);

},'createUpgradeItem':function(_0x277984){
if(!this['buildingArray']['includes'](_0x277984)){
var _0x3f0160=ig['game']['spawnEntity'](EntityUpgradeItem,0x0,0x0,{
'zIndex':this['zIndex']+0x2,'upgrademanager':this,'buildingData':_0x277984
});
this['upgradeArray']['push'](_0x3f0160),this['buildingArray']['push'](_0x277984),ig['game']['sortEntitiesDeferred'](),_0x3f0160['setPosition'](this['upgradeArray']['length']-0x1,this['yDistance']),ig['game']['gameController']['tutorialManager']['checkUpgradeTutorial']();

}
},'onShowUpgradePanel':function(_0x209ae7){
this['upgradePanel']=ig['game']['spawnEntity'](EntityUpgradeController,0x0,0x0,{
'id':_0x209ae7,'buildingClass':this['buildingArray'][_0x209ae7],'panelParent':this,'zIndex':this['zIndex']+0x64
}),ig['game']['gameController']['disableButtons']();

},'onUpgradeConfirmed':function(_0x287a09){
this['buildingArray']['splice'](_0x287a09,0x1),this['upgradeArray'][_0x287a09]['onUpgradeAnimation']();

},'onRemoveItem':function(_0x18e355){
this['upgradeArray'][_0x18e355]['kill'](),this['upgradeArray']['splice'](_0x18e355,0x1);
for(i=0x0;
i<this['upgradeArray']['length'];
i++)this['upgradeArray'][i]['repositionAnim'](i,this['yDistance']);

},'disableButtons':function(){
for(i=0x0;
i<this['upgradeArray']['length'];
i++)this['upgradeArray'][i]['buttonbuy']['isEnabled']=!0x1;

},'enableButtons':function(){
for(i=0x0;
i<this['upgradeArray']['length'];
i++)this['upgradeArray'][i]['buttonbuy']['isEnabled']=!0x0;

},'renderButtonViews':function(){
for(i=0x0;
i<this['upgradeArray']['length'];
i++)this['upgradeArray'][i]['buttonbuy']['renderButtonView']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-screen')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonScreen=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'size':{
'x':0x0,'y':0x0
},'panelParent':null,'init':function(_0x4c6eef,_0x32292c,_0x3f4c4d){
this['parent'](_0x4c6eef,_0x32292c,_0x3f4c4d),this['size']=new Vector2(ig['system']['width'],ig['system']['height']);

},'setParent':function(_0x11fb44){
this['panelParent']=_0x11fb44;

},'clicked':function(){

},'clicking':function(){

},'released':function(){
this['panelParent']['onClickScreen']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.tutorial.tutorial-tap')['requires']('impact.entity','game.entities.text','game.entities.buttons.button-screen')['defines'](function(){
EntityTutorialTap=EntityPopupController['extend']({
'panelParent':null,'lineWidth':0x5,'lineColor':'#fff','tutorialText':null,'buttonScreen':null,'delay':1.5,'canKill':!0x1,'zIndex':0x3e8,'blinkDelay':0.2,'lineAlpha':0.5,'init':function(){
this['tutorialText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x1e,'fontColor':'#ffffff','outline':!0x0,'outlineColor':'#332823','textBaseline':'middle','text':''+_STRINGS['Game']['TutorialTap']
}),this['buttonScreen']=this['spawnEntity'](EntityButtonScreen,0x0,0x0,{

}),this['buttonScreen']['setParent'](this),this['tutorialText']['setAnchoredPosition'](0x0,-0xfa,'center-middle'),this['tutorialText']['zIndex']=0x3ea;

},'setParent':function(_0xff6d9a){
this['panelParent']=_0xff6d9a,ig['game']['gameController']['cookie']['isEnabled']=!0x0;

},'onClickScreen':function(){
this['canKill']&&(ig['game']['sessionData']['tutorialTap']=!0x0,ig['game']['saveAll'](),this['panelParent']['hideTutorial'](),this['kill']());

},'draw':function(){
this['parent'](),dt=ig['system']['tick'],this['delay']-=dt,0x0>=this['delay']&&(this['canKill']=!0x0),this['blinkDelay']-=dt,0x0>=this['blinkDelay']&&(this['blinkDelay']=0.2,this['lineAlpha']=0x1==this['lineAlpha']?0.5:0x1),this['drawLine'](),this['drawBlackShadow']();

},'drawLine':function(){
ctx=ig['system']['context'],ctx['save'](),ctx['lineWidth']=this['lineWidth'],ctx['strokeStyle']=this['lineColor'],ctx['globalAlpha']=this['lineAlpha'],position=new Vector2(ig['game']['gameController']['cookie']['savePos'][0x0]['x'],ig['game']['gameController']['cookie']['savePos'][0x0]['y']),size=new Vector2(0x96,0x96),ctx['strokeRect'](ig['responsive']['width']/0x2+position['x']-size['x']/0x2-0x14,ig['responsive']['height']/0x2+position['y']-size['y']/0x2-0x14,size['x'],size['y']),ctx['globalAlpha']=0x1,ctx['restore']();

},'drawBlackShadow':function(){
ctx=ig['system']['context'],ctx['save'](),size=new Vector2(1.5*this['tutorialText']['getSize']()['x'],this['tutorialText']['getSize']()['y']+0x14),position=new Vector2(0.5*ig['system']['width']-size['x']/0x2,0.5*ig['system']['height']+this['tutorialText']['anchoredPositionY']+0xa-size['y']/0x2),ctx['globalAlpha']=0.7,ctx['fillStyle']='#6c584c',ctx['fillRect'](position['x'],position['y'],size['x'],size['y']+0x28),ctx['globalAlpha']=0x1,ctx['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.tutorial.tutorial-combo')['requires']('impact.entity','game.entities.text','game.entities.buttons.button-screen')['defines'](function(){
EntityTutorialCombo=EntityPopupController['extend']({
'panelParent':null,'lineWidth':0x5,'lineColor':'#fff','tutorialText':null,'tutorialText2':null,'buttonScreen':null,'delay':1.5,'canKill':!0x1,'zIndex':0x3e8,'blinkDelay':0.2,'lineAlpha':0.5,'init':function(){
this['tutorialText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x1e,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialCombo'][0x0]
}),this['tutorialText2']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x1e,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialCombo'][0x1]
}),this['buttonScreen']=this['spawnEntity'](EntityButtonScreen,0x0,0x0,{

}),this['buttonScreen']['setParent'](this),this['tutorialText']['setAnchoredPosition'](0x0,-0xfa,'center-middle'),this['tutorialText2']['setAnchoredPosition'](0x0,-0xc8,'center-middle'),this['zIndex']=0x3e8,this['tutorialText']['zIndex']=0x3ea,ig['game']['sortEntitiesDeferred']();

},'setParent':function(_0x221e6f){
this['panelParent']=_0x221e6f,ig['game']['gameController']['cookie']['isEnabled']=!0x0;

},'onClickScreen':function(){
this['canKill']&&(ig['game']['sessionData']['tutorialCombo']=!0x0,ig['game']['saveAll'](),this['panelParent']['hideTutorial'](),this['kill']());

},'draw':function(){
if(null==ig['game']['gameController']['comboFrame'])this['onClickScreen']();
else this['parent'](),dt=ig['system']['tick'],this['delay']-=dt,0x0>=this['delay']&&(this['canKill']=!0x0),this['blinkDelay']-=dt,0x0>=this['blinkDelay']&&(this['blinkDelay']=0.2,this['lineAlpha']=0x1==this['lineAlpha']?0.5:0x1),this['drawLine'](),this['drawBlackShadow']();

},'drawLine':function(){
ctx=ig['system']['context'],ctx['save'](),ctx['lineWidth']=this['lineWidth'],ctx['strokeStyle']=this['lineColor'],ctx['globalAlpha']=this['lineAlpha'],position=new Vector2(ig['game']['gameController']['comboFrame']['anchoredPositionX'],ig['game']['gameController']['comboFrame']['anchoredPositionY']),size=new Vector2(1.1*ig['game']['gameController']['comboFrame']['size']['x']*ig['game']['gameController']['comboFrame']['scale']['x'],1.3*ig['game']['gameController']['comboFrame']['size']['y']*ig['game']['gameController']['comboFrame']['scale']['y']),ctx['strokeRect'](0.5*ig['system']['width']-size['x']/0x2,position['y']-size['y']/0x4+0xa,size['x'],size['y']),ctx['globalAlpha']=0x1,ctx['restore']();

},'drawBlackShadow':function(){
ctx=ig['system']['context'],ctx['save'](),xSize=this['tutorialText']['getSize']()['x']>this['tutorialText2']['getSize']()['x']?this['tutorialText']['getSize']()['x']:this['tutorialText2']['getSize']()['x'],size=new Vector2(1.5*xSize,2.5*this['tutorialText']['getSize']()['y']),gap=(this['tutorialText']['anchoredPositionY']+this['tutorialText2']['anchoredPositionY'])/0x2,position=new Vector2(0.5*ig['system']['width']-size['x']/0x2,0.5*ig['system']['height']+0xa+gap-size['y']/0x2),ctx['globalAlpha']=0.4,ctx['fillStyle']='black',ctx['fillRect'](position['x'],position['y'],size['x'],size['y']+0x28),ctx['globalAlpha']=0x1,ctx['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.tutorial.tutorial-buy')['requires']('impact.entity','game.entities.text','game.entities.buttons.button-screen')['defines'](function(){
EntityTutorialBuy=EntityPopupController['extend']({
'panelParent':null,'lineWidth':0x5,'lineColor':'#fff','tutorialText':null,'tutorialText2':null,'buttonScreen':null,'delay':1.5,'canKill':!0x1,'zIndex':0x3e8,'blinkDelay':0.2,'lineAlpha':0.5,'init':function(){
this['tutorialText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x1e,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialBuy'][0x0]
}),this['tutorialText2']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x1e,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialBuy'][0x1]
}),this['buttonScreen']=this['spawnEntity'](EntityButtonScreen,0x0,0x0,{

}),this['buttonScreen']['setParent'](this),this['tutorialText']['setAnchoredPosition'](0x0,-0xfa,'center-middle'),this['tutorialText2']['setAnchoredPosition'](0x0,-0xc8,'center-middle'),this['zIndex']=0x3e8,this['tutorialText']['zIndex']=0x3ea,ig['game']['sortEntitiesDeferred']();

},'setParent':function(_0x5cb756){
this['panelParent']=_0x5cb756,ig['game']['gameController']['cookie']['isEnabled']=!0x0;

},'onClickScreen':function(){
this['canKill']&&(ig['game']['sessionData']['tutorialBuy']=!0x0,ig['game']['saveAll'](),this['panelParent']['hideTutorial'](),this['kill']());

},'draw':function(){
this['parent'](),dt=ig['system']['tick'],this['delay']-=dt,0x0>=this['delay']&&(this['canKill']=!0x0),this['blinkDelay']-=dt,0x0>=this['blinkDelay']&&(this['blinkDelay']=0.2,this['lineAlpha']=0x1==this['lineAlpha']?0.5:0x1),this['drawLine'](),this['drawBlackShadow']();

},'drawLine':function(){
ctx=ig['system']['context'],ctx['save'](),ctx['lineWidth']=this['lineWidth'],ctx['strokeStyle']=this['lineColor'],ctx['globalAlpha']=this['lineAlpha'],position=new Vector2(ig['game']['gameController']['tapperBtn']['anchoredPositionX']+0x14,ig['game']['gameController']['tapperBtn']['anchoredPositionY']+0xf),size=new Vector2(ig['game']['gameController']['tapperBtn']['size']['x']+0xa,ig['game']['gameController']['tapperBtn']['size']['y']+0xa),ctx['strokeRect'](0.5*ig['system']['width']+position['x']-ig['game']['gameController']['tapperBtn']['size']['x']/0x4,ig['system']['height']+position['y']-ig['game']['gameController']['tapperBtn']['size']['x']/0x4,size['x'],size['y']),ctx['globalAlpha']=0x1,ctx['restore']();

},'drawBlackShadow':function(){
ctx=ig['system']['context'],ctx['save'](),xSize=this['tutorialText']['getSize']()['x']>this['tutorialText2']['getSize']()['x']?this['tutorialText']['getSize']()['x']:this['tutorialText2']['getSize']()['x'],size=new Vector2(1.5*xSize,2.5*this['tutorialText']['getSize']()['y']),gap=(this['tutorialText']['anchoredPositionY']+this['tutorialText2']['anchoredPositionY'])/0x2,position=new Vector2(0.5*ig['system']['width']-size['x']/0x2,0.5*ig['system']['height']+0xa+gap-size['y']/0x2),ctx['globalAlpha']=0.3,ctx['fillStyle']='black',ctx['fillRect'](position['x'],position['y'],size['x'],size['y']+0x28),ctx['globalAlpha']=0x1,ctx['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.tutorial.tutorial-upgrade')['requires']('impact.entity','game.entities.text','game.entities.buttons.button-screen')['defines'](function(){
EntityTutorialUpgrade=EntityPopupController['extend']({
'panelParent':null,'lineWidth':0x5,'lineColor':'#fff','tutorialText':null,'tutorialText2':null,'buttonScreen':null,'delay':1.5,'canKill':!0x1,'zIndex':0x3e8,'blinkDelay':0.2,'lineAlpha':0.5,'init':function(){
this['tutorialText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x1e,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialUpgrade'][0x0]
}),this['tutorialText2']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x1e,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialUpgrade'][0x1]
}),this['buttonScreen']=this['spawnEntity'](EntityButtonScreen,0x0,0x0,{

}),this['buttonScreen']['setParent'](this),this['tutorialText']['setAnchoredPosition'](0x0,-0x96,'center-middle'),this['tutorialText2']['setAnchoredPosition'](0x0,-0x64,'center-middle'),this['zIndex']=0x3e8,this['tutorialText']['zIndex']=0x3ea;

},'setParent':function(_0x5e3285){
this['panelParent']=_0x5e3285,ig['game']['gameController']['cookie']['isEnabled']=!0x0;

},'onClickScreen':function(){
this['canKill']&&(ig['game']['sessionData']['tutorialUpgrade']=!0x0,ig['game']['saveAll'](),this['panelParent']['hideTutorial'](),this['kill']());

},'draw':function(){
this['parent'](),dt=ig['system']['tick'],this['delay']-=dt,0x0>=this['delay']&&(this['canKill']=!0x0),this['blinkDelay']-=dt,0x0>=this['blinkDelay']&&(this['blinkDelay']=0.2,this['lineAlpha']=0x1==this['lineAlpha']?0.5:0x1),this['drawLine'](),this['drawBlackShadow']();

},'drawLine':function(){
ctx=ig['system']['context'],ctx['save'](),ctx['lineWidth']=this['lineWidth'],ctx['strokeStyle']=this['lineColor'],ctx['globalAlpha']=this['lineAlpha'],position=new Vector2(ig['game']['gameController']['upgradeManager']['upgradeArray'][0x0]['anchoredPositionX'],ig['game']['gameController']['upgradeManager']['upgradeArray'][0x0]['anchoredPositionY']),size=new Vector2(ig['game']['gameController']['upgradeManager']['upgradeArray'][0x0]['size']['x']*ig['game']['gameController']['upgradeManager']['upgradeArray'][0x0]['scale']['x'],1.3*ig['game']['gameController']['upgradeManager']['upgradeArray'][0x0]['size']['y']*ig['game']['gameController']['upgradeManager']['upgradeArray'][0x0]['scale']['y']),ctx['strokeRect'](0x0,position['y']-0x14,size['x'],size['y']),ctx['globalAlpha']=0x1,ctx['restore']();

},'drawBlackShadow':function(){
ctx=ig['system']['context'],ctx['save'](),xSize=this['tutorialText']['getSize']()['x']>this['tutorialText2']['getSize']()['x']?this['tutorialText']['getSize']()['x']:this['tutorialText2']['getSize']()['x'],size=new Vector2(1.5*xSize,2.5*this['tutorialText']['getSize']()['y']),gap=(this['tutorialText']['anchoredPositionY']+this['tutorialText2']['anchoredPositionY'])/0x2,position=new Vector2(0.5*ig['system']['width']-size['x']/0x2,0.5*ig['system']['height']+0xa+gap-size['y']/0x2),ctx['globalAlpha']=0.3,ctx['fillStyle']='black',ctx['fillRect'](position['x'],position['y'],size['x'],size['y']+0x28),ctx['globalAlpha']=0x1,ctx['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.tutorial.tutorial-golden')['requires']('impact.entity','game.entities.text','game.entities.buttons.button-screen')['defines'](function(){
EntityTutorialGolden=EntityPopupController['extend']({
'panelParent':null,'lineWidth':0x5,'lineColor':'#fff','tutorialText':null,'tutorialText2':null,'buttonScreen':null,'delay':0x2,'canKill':!0x1,'zIndex':0x3e8,'blinkDelay':0.2,'lineAlpha':0.5,'init':function(){
this['tutorialText']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x1e,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialGolden'][0x0]
}),this['tutorialText2']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'fredoka-one-regular','fontSize':0x1e,'fontColor':'#fff','text':''+_STRINGS['Game']['TutorialGolden'][0x1]
}),this['buttonScreen']=this['spawnEntity'](EntityButtonScreen,0x0,0x0,{

}),this['buttonScreen']['setParent'](this),this['tutorialText']['setAnchoredPosition'](0x0,-0xfa,'center-middle'),this['tutorialText2']['setAnchoredPosition'](0x0,-0xc8,'center-middle'),this['zIndex']=0x3e8,this['tutorialText']['zIndex']=0x3ea,ig['game']['sortEntitiesDeferred']();

},'setParent':function(_0x1a4b42){
this['panelParent']=_0x1a4b42,ig['game']['gameController']['cookie']['isEnabled']=!0x0;

},'onClickScreen':function(){
this['canKill']&&(ig['game']['sessionData']['tutorialGolden']=!0x0,ig['game']['saveAll'](),this['panelParent']['hideTutorial'](),this['kill']());

},'draw':function(){
this['parent'](),dt=ig['system']['tick'],this['delay']-=dt,0x0>=this['delay']&&(this['canKill']=!0x0),this['blinkDelay']-=dt,0x0>=this['blinkDelay']&&(this['blinkDelay']=0.2,this['lineAlpha']=0x1==this['lineAlpha']?0.5:0x1),this['drawLine'](),this['drawBlackShadow']();

},'drawLine':function(){
ctx=ig['system']['context'],ctx['save'](),ctx['lineWidth']=this['lineWidth'],ctx['strokeStyle']=this['lineColor'],ctx['globalAlpha']=this['lineAlpha'],position=new Vector2(ig['game']['gameController']['goldenCookie']['anchoredPositionX'],ig['game']['gameController']['goldenCookie']['anchoredPositionY']),size=new Vector2(ig['game']['gameController']['goldenCookie']['size']['x']*ig['game']['gameController']['goldenCookie']['scale']['x'],ig['game']['gameController']['goldenCookie']['size']['y']*ig['game']['gameController']['goldenCookie']['scale']['y']),ctx['strokeRect'](0.5*ig['system']['width']+position['x'],0.5*ig['system']['height']+position['y'],size['x'],size['y']),ctx['globalAlpha']=0x1,ctx['restore']();

},'drawBlackShadow':function(){
ctx=ig['system']['context'],ctx['save'](),xSize=this['tutorialText']['getSize']()['x']>this['tutorialText2']['getSize']()['x']?this['tutorialText']['getSize']()['x']:this['tutorialText2']['getSize']()['x'],size=new Vector2(1.5*xSize,2.5*this['tutorialText']['getSize']()['y']),gap=(this['tutorialText']['anchoredPositionY']+this['tutorialText2']['anchoredPositionY'])/0x2,position=new Vector2(0.5*ig['system']['width']-size['x']/0x2,0.5*ig['system']['height']+0xa+gap-size['y']/0x2),ctx['globalAlpha']=0.3,ctx['fillStyle']='black',ctx['fillRect'](position['x'],position['y'],size['x'],size['y']+0x28),ctx['globalAlpha']=0x1,ctx['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.tutorial-manager')['requires']('impact.entity','game.entities.tutorial.tutorial-tap','game.entities.tutorial.tutorial-combo','game.entities.tutorial.tutorial-buy','game.entities.tutorial.tutorial-upgrade','game.entities.tutorial.tutorial-golden')['defines'](function(){
EntityTutorialController=ig['Entity']['extend']({
'tutorialTap':null,'tutorialCombo':null,'tutorialBuy':null,'tutorialUpgrade':null,'tutorialGolden':null,'init':function(){

},'checkTapTutorial':function(){
!ig['game']['sessionData']['tutorialTap']&&null==this['tutorialTap']&&(this['showTutorial'](),this['tutorialTap']=ig['game']['spawnEntity'](EntityTutorialTap,0.5*ig['system']['width'],0x0,{

}),this['tutorialTap']['setParent'](this));

},'checkComboTutorial':function(){
!ig['game']['sessionData']['tutorialCombo']&&null==this['tutorialCombo']&&(this['showTutorial'](),this['tutorialCombo']=ig['game']['spawnEntity'](EntityTutorialCombo,0.5*ig['system']['width'],0x0,{

}),this['tutorialCombo']['setParent'](this));

},'checkBuyTutorial':function(){
!ig['game']['sessionData']['tutorialBuy']&&null==this['tutorialBuy']&&(this['showTutorial'](),this['tutorialBuy']=ig['game']['spawnEntity'](EntityTutorialBuy,0.5*ig['system']['width'],0x0,{

}),this['tutorialBuy']['setParent'](this));

},'checkUpgradeTutorial':function(){
!ig['game']['sessionData']['tutorialUpgrade']&&null==this['tutorialUpgrade']&&(this['showTutorial'](),this['tutorialUpgrade']=ig['game']['spawnEntity'](EntityTutorialUpgrade,0.5*ig['system']['width'],0x0,{

}),this['tutorialUpgrade']['setParent'](this));

},'checkGoldenTutorial':function(){
!ig['game']['sessionData']['tutorialGolden']&&null==this['tutorialGolden']&&(this['showTutorial'](),this['tutorialGolden']=ig['game']['spawnEntity'](EntityTutorialGolden,0.5*ig['system']['width'],0x0,{

}),this['tutorialGolden']['setParent'](this));

},'showTutorial':function(){
ig['game']['gameController']['disableButtons'](),ig['game']['gameController']['inTutorial']=!0x0;

},'hideTutorial':function(){
ig['game']['gameController']['enabledButtons'](),ig['game']['gameController']['inTutorial']=!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.controllers.pause-controller','game.entities.text','game.entities.bg.item-shadow','game.entities.bg.background','game.entities.buttons.button-pause','game.entities.games.cookie','game.entities.games.score-fx','game.entities.games.combo-frame','game.entities.games.building-tapper','game.entities.games.building-grandma','game.entities.games.building-farm','game.entities.games.building-factory','game.entities.games.building-bakery','game.entities.games.tapper-fx','game.entities.games.cookie-fx','game.entities.games.golden-cookie','game.entities.controllers.offline-controller','game.entities.games.buy-multiplier','game.entities.games.upgrade-manager','game.entities.controllers.tutorial-manager')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'buttonsDisabled':!0x1,'settingBtn':null,'pausePanel':null,'offlinePanel':null,'isPaused':!0x1,'cookie':null,'scoreTxt':null,'tapperFX':null,'perSecondTxt':null,'utility':null,'tapperBtn':null,'grandmaBtn':null,'farmBtn':null,'factoryBtn':null,'bakeryBtn':null,'currentCombo':0x0,'comboLimit':0x64,'comboMultiplier':0x1,'maxComboMultiplier':0x4,'comboMultiplierText':null,'baseComboTap':0x3,'baseComboDecrease':0.03,'buttonShadow':null,'buyMultiplierBtn':null,'upgradeManager':null,'tutorialManager':null,'goldenCookie':null,'goldenMinDuration':0xa,'goldenMaxDuration':0x1e,'goldenCurrentDuration':0x0,'cookieFx':null,'maxOfflineTime':0x7080,'saveDuration':0x5,'inTutorial':!0x1,'buyMultiplier':0x1,'currentTapWorth':0x0,'zIndex':0x0,'overGoldenCookie':!0x1,'perSecond':0x0,'time':0x0,'stateDisabled':!0x1,'init':function(_0x43affd,_0xef10c8,_0x278f73){
this['parent'](_0x43affd,_0xef10c8,_0x278f73),ig['game']['titleController']=null,ig['game']['gameController']=this,this['utility']=ig['game']['spawnEntity'](EntityUtility,0x0,0x0,{

}),this['tutorialManager']=ig['game']['spawnEntity'](EntityTutorialController,0x0,0x0,{

}),this['cookieFx']=ig['game']['spawnEntity'](EntityCookieFX,0.5*ig['system']['width']-0x64,0.5*ig['system']['height']-0x64,{
'zIndex':this['zIndex']+0x1
}),this['cookie']=ig['game']['spawnEntity'](EntityCookie,0x0,0x0,{
'zIndex':this['zIndex']+0x2
}),this['createGoldenCookie'](),this['settingBtn']=ig['game']['spawnEntity'](EntityButtonPause,ig['system']['width']+0x3c,0xa,{
'zIndex':this['zIndex']+0x3
}),this['scoreTxt']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],-0x1e,{
'fontStyle':'fredoka-one-regular','fontSize':0x3c,'text':'0\x20Cookies','fontColor':'#332823','zIndex':this['zIndex']+0x3
}),this['perSecondTxt']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],-0xf,{
'fontStyle':'fredoka-one-regular','fontSize':0x23,'text':'0\x20per\x20second','fontColor':'#332823','zIndex':this['zIndex']+0x3
}),this['buttonShadow']=ig['game']['spawnEntity'](EntityItemShadow,0x0,-0xa,{
'zIndex':this['zIndex']+0x2
}),this['upgradeManager']=ig['game']['spawnEntity'](EntityUpgradeManager,0x0,0x0,{
'zIndex':this['zIndex']+0x2
}),this['tapperBtn']=ig['game']['spawnEntity'](EntityBuildingTapper,-0x140,-0xc8,{
'zIndex':this['zIndex']+0x2
}),this['grandmaBtn']=ig['game']['spawnEntity'](EntityBuildingGrandma,-0xa0,-0xc8,{
'zIndex':this['zIndex']+0x2
}),this['farmBtn']=ig['game']['spawnEntity'](EntityBuildingFarm,0x0,-0xc8,{
'zIndex':this['zIndex']+0x2
}),this['bakeryBtn']=ig['game']['spawnEntity'](EntityBuildingBakery,0xa0,-0xc8,{
'zIndex':this['zIndex']+0x2
}),this['factoryBtn']=ig['game']['spawnEntity'](EntityBuildingFactory,0x140,-0xc8,{
'zIndex':this['zIndex']+0x2
}),this['tapperFX']=ig['game']['spawnEntity'](EntityTapperFX,0.5*ig['system']['width'],0x0,{
'zIndex':this['zIndex']+0x2
}),this['buyMultiplierBtn']=ig['game']['spawnEntity'](EntityBuyMultiplier,0.5*ig['system']['width'],0x0,{
'zIndex':this['zIndex']+0x2
}),this['settingBtn']['setAnchoredPosition'](-0x14-this['settingBtn']['size']['x'],0x14,'top-right'),this['scoreTxt']['setAnchoredPosition'](0x0,0x5,'top-center'),this['perSecondTxt']['setAnchoredPosition'](0x0,0x32,'top-center'),this['countGoldenDuration'](),this['destroyGoldenCookie'](0x0),this['updatePerSecond'](),this['checkTimeStamp'](),this['tapperBtn']['showtapperFX'](),this['tutorialManager']['checkTapTutorial'](),ig['game']['sortEntitiesDeferred']();

},'update':function(){
if(!this['inTutorial']&&!this['isPaused']){
this['parent'](),this['time']+=ig['system']['tick'];
if(0x1<=this['time']){
var _0x39e572=this['perSecond'];
this['addScore'](_0x39e572),0x0<_0x39e572&&this['cookieFx']['showCookies'](Math['floor'](_0x39e572)),this['time']=0x0,this['updateTimeStamp']();

}0x0<this['currentCombo']&&(this['currentCombo']-=this['decreaseComboValue'](),0x0>=this['currentCombo']&&(this['comboMultiplier']=0x1,this['updatePerSecond']()),this['renderComboView']()),this['goldenCurrentDuration']-=ig['system']['tick'],0x0>=this['goldenCurrentDuration']&&(this['countGoldenDuration'](),this['createGoldenCookie']()),this['saveDuration']-=ig['system']['tick'],0x0>=this['saveDuration']&&(this['saveDuration']=0x5,ig['game']['saveAll'](),this['upgradeMaxBuyMultiplier']());

}
},'showPausePanel':function(){
this['isPaused']=!0x0,this['pausePanel']=ig['game']['spawnEntity'](EntityPauseController,0x0,0x0,{
'zIndex':this['zIndex']+0x3e8
}),this['pausePanel']['setParent'](this),this['disableButtons'](),console['log']('Pause\x20zindex\x20:\x20'+this['pausePanel']['zIndex']+',\x20cookie\x20:\x20'+this['cookie']['zIndex']);

},'hideSettingPanel':function(){
this['isPaused']=!0x1,this['pausePanel']['kill'](),this['pausePanel']=null,this['enabledButtons']();

},'recalculateMultiplierBar':function(_0x237cde){
0x0<this['currentCombo']&&(this['currentCombo']-=ig['game']['utility']['clampNumber'](0x3c*this['decreaseComboValue']()*_0x237cde,0x0,0x64),0x0>=this['currentCombo']&&(this['comboMultiplier']=0x1,this['updatePerSecond']()),this['renderComboView']());

},'enabledButtons':function(){
this['buttonsDisabled']=!0x1,this['buyMultiplierBtn']['isEnabled']=!0x0,this['settingBtn']['isEnabled']=!0x0,this['tapperBtn']['isEnabled']=!0x0,this['tapperBtn']['shopBtn']['isEnabled']=!0x0,this['grandmaBtn']['isEnabled']=!0x0,this['grandmaBtn']['shopBtn']['isEnabled']=!0x0,this['farmBtn']['isEnabled']=!0x0,this['farmBtn']['shopBtn']['isEnabled']=!0x0,this['factoryBtn']['isEnabled']=!0x0,this['factoryBtn']['shopBtn']['isEnabled']=!0x0,this['bakeryBtn']['isEnabled']=!0x0,this['bakeryBtn']['shopBtn']['isEnabled']=!0x0,this['cookie']['isEnabled']=!0x0,this['upgradeManager']['enableButtons']();
for(var _0x296ddf=0x0;
_0x296ddf<ig['game']['getEntitiesByType'](EntityMoneyBag)['length'];
_0x296ddf++)ig['game']['getEntitiesByType'](EntityMoneyBag)[_0x296ddf]['isEnabled']=!0x0;
null!=this['goldenCookie']&&(this['goldenCookie']['isEnabled']=!0x0),this['stateDisabled']=!0x1;

},'disableButtons':function(){
this['buttonsDisabled']=!0x0,this['buyMultiplierBtn']['isEnabled']=!0x1,this['settingBtn']['isEnabled']=!0x1,this['tapperBtn']['isEnabled']=!0x1,this['tapperBtn']['shopBtn']['isEnabled']=!0x1,this['grandmaBtn']['isEnabled']=!0x1,this['grandmaBtn']['shopBtn']['isEnabled']=!0x1,this['farmBtn']['isEnabled']=!0x1,this['farmBtn']['shopBtn']['isEnabled']=!0x1,this['factoryBtn']['isEnabled']=!0x1,this['factoryBtn']['shopBtn']['isEnabled']=!0x1,this['bakeryBtn']['isEnabled']=!0x1,this['bakeryBtn']['shopBtn']['isEnabled']=!0x1,this['cookie']['isEnabled']=!0x1,this['upgradeManager']['disableButtons']();
for(var _0x51c808=0x0;
_0x51c808<ig['game']['getEntitiesByType'](EntityMoneyBag)['length'];
_0x51c808++)ig['game']['getEntitiesByType'](EntityMoneyBag)[_0x51c808]['isEnabled']=!0x1;
null!=this['goldenCookie']&&(this['goldenCookie']['isEnabled']=!0x1),this['stateDisabled']=!0x0;

},'addScore':function(_0x2dd7e8){
ig['game']['sessionData']['cookies']=ig['game']['utility']['clampNumber'](ig['game']['sessionData']['cookies']+_0x2dd7e8,0x0,Number['MAX_VALUE']),fixed=0x0,0x3e8<ig['game']['sessionData']['cookies']&&(fixed=0x2),this['scoreTxt']['text']='$\x20'+ig['game']['utility']['getInString'](ig['game']['sessionData']['cookies'],fixed),this['renderButtons'](),this['upgradeManager']['renderButtonViews'](),ig['game']['sessionData']['cookies']>=this['tapperBtn']['currentPrice']&&this['tutorialManager']['checkBuyTutorial']();

},'countGoldenDuration':function(){
this['goldenCurrentDuration']=Math['random']()*(this['goldenMaxDuration']-this['goldenMinDuration'])+this['goldenMinDuration'];

},'tapValue':function(){
return this['comboMultiplier']*this['tapperBtn']['currentMultiplier']*this['currentTapWorth'];

},'createGoldenCookie':function(){
null==this['goldenCookie']?this['goldenCookie']=ig['game']['spawnEntity'](EntityGoldenCookie,0.5*ig['system']['width']-0x3e8,0.5*ig['system']['height']-0x3e8,{
'zIndex':this['zIndex']+0x4
}):this['goldenCookie']['moveCookie'](this);

},'destroyGoldenCookie':function(_0x2a9659){
this['goldenCookie']['hide'](),this['addScore'](_0x2a9659),this['goldenCookie']['isEnabled']=!0x1;

},'showFX':function(_0x43e0cc){
ig['game']['spawnEntity'](EntityScoreFX,0x0,0x0,{

})['showFX'](_0x43e0cc),this['cookieFx']['showCookies'](_0x43e0cc);

},'checkTimeStamp':function(){
if(null!=ig['game']['sessionData']['lastTimeStamp']){
var _0x58c5b2=ig['game']['sessionData']['lastTimeStamp'],_0x58c5b2=Math['abs'](new Date()['getTime']()-_0x58c5b2)/0x3e8,_0x24162a=ig['game']['utility']['clampNumber'](_0x58c5b2,0x0,this['maxOfflineTime'])*this['perSecond'];
this['addScore'](_0x24162a),this['recalculateMultiplierBar'](_0x58c5b2),0x3c<_0x58c5b2&&0x0<this['perSecond']&&!this['stateDisabled']&&this['showOfflinePanel'](_0x58c5b2,_0x24162a);

}this['updateTimeStamp']();

},'showUpgradeItem':function(_0x252d5a){
this['upgradeManager']['createUpgradeItem'](_0x252d5a);

},'showOfflinePanel':function(_0x39844f,_0xa209cc){
this['disableButtons'](),null==this['offlinePanel']&&(this['offlinePanel']=ig['game']['spawnEntity'](EntityOfflineController,0x0,0x0,{
'zIndex':this['zIndex']+0x3e9
})),this['offlinePanel']['showEarning'](_0xa209cc,_0x39844f);

},'updateTimeStamp':function(){
ig['game']['sessionData']['lastTimeStamp']=new Date()['getTime']();

},'onCookieClicked':function(){
this['currentTapWorth']++,0x3<this['currentTapWorth']&&(this['currentTapWorth']=0x1),this['addScore'](this['tapValue']()),this['showFX'](this['tapValue']()),this['currentCombo']=ig['game']['utility']['clampNumber'](this['currentCombo']+this['tapComboValue'](),0x0,this['comboLimit']),this['renderComboView'](),this['currentCombo']>=this['comboLimit']&&this['comboMultiplier']<this['maxComboMultiplier']&&(this['currentCombo']=0x1e,this['comboMultiplier']+=0x1,ig['soundHandler']['sfxPlayer']['play']('increase'),this['updatePerSecond'](),this['tutorialManager']['checkComboTutorial']());

},'tapComboValue':function(){
return ig['game']['utility']['clampNumber'](this['baseComboTap']-(this['baseComboTap']*Math['pow'](1.15,this['comboMultiplier']-0x1)-this['baseComboTap']),0x1,0x3);

},'decreaseComboValue':function(){
return ig['game']['utility']['clampNumber'](this['baseComboDecrease']*Math['pow'](1.15,this['comboMultiplier']-0x1),0.03,0x1);

},'changeBuyMultiplier':function(_0x3855eb){
this['buyMultiplier']=_0x3855eb,this['tapperBtn']['updateBuyMultiplier'](_0x3855eb),this['grandmaBtn']['updateBuyMultiplier'](_0x3855eb),this['farmBtn']['updateBuyMultiplier'](_0x3855eb),this['factoryBtn']['updateBuyMultiplier'](_0x3855eb),this['bakeryBtn']['updateBuyMultiplier'](_0x3855eb);

},'upgradeMaxBuyMultiplier':function(){
-0x1==this['buyMultiplier']&&this['changeBuyMultiplier'](this['buyMultiplier']);

},'renderComboView':function(){
0x0<this['currentCombo']?(null==this['comboFrame']&&(this['comboFrame']=ig['game']['spawnEntity'](EntityComboFrame,0x0,0xaf,{
'zIndex':this['zIndex']+0x5,'controller':this
})),this['comboPercentage']=this['currentCombo']/this['comboLimit']):null!=this['comboFrame']&&(this['comboFrame']['kill'](),this['comboFrame']=null);

},'renderButtons':function(){
this['tapperBtn']['shopBtn']['renderButtonView'](),this['grandmaBtn']['shopBtn']['renderButtonView'](),this['farmBtn']['shopBtn']['renderButtonView'](),this['factoryBtn']['shopBtn']['renderButtonView'](),this['bakeryBtn']['shopBtn']['renderButtonView']();

},'returnToTitle':function(){
ig['game']['director']['previousLevel']();

},'updatePerSecond':function(){
this['perSecond']=(this['tapperBtn']['getCPS']()+this['grandmaBtn']['getCPS']()+this['farmBtn']['getCPS']()+this['factoryBtn']['getCPS']()+this['bakeryBtn']['getCPS']())*this['comboMultiplier'],this['perSecondTxt']['text']='$\x20'+ig['game']['utility']['getInString'](this['perSecond'],0x1)+'\x20'+_STRINGS['Game']['PerSecond'];

},'addTapper':function(_0x1c5c4c){
addAmount=ig['game']['sessionData']['numberOwned'][0x0]-_0x1c5c4c,this['tapperFX']['addTapper'](addAmount);

},'draw':function(){
this['parent'](),ig['system']['context']['fillStyle']='#f0ead2',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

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

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.scale','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.textwrapper','plugins.packer.packer-plugin','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.database.buildingdb','game.database.upgradedb','game.levels.opening','game.levels.title','game.levels.game')['defines'](function(){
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
'name':'MJS-lit-ape-nft-generator','version':'1.0.0','frameworkVersion':'1.0.11','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['finalize']();
var _0x3dac68=this['getMusicVolume'](),_0x4af130=this['getSoundVolume']();
this['setMusicVolume'](_0x3dac68),this['setSoundVolume'](_0x4af130);

},'initData':function(){
return this['sessionData']={
'sound':!![],'music':!![],'level':0x1,'cookies':0x0,'numberOwned':[0x0,0x0,0x0,0x0,0x0],'levelUpgrade':[0x0,0x0,0x0,0x0,0x0],'tutorialTap':![],'tutorialCombo':![],'tutorialBuy':![],'tutorialUpgrade':![],'tutorialGolden':![],'lastTimeStamp':null
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x323e6f=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x323e6f,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x323e6f);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0xc2dd92){
console['log'](_0xc2dd92);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelGame]):this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelGame]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x4c04e1){
console['log'](_0x4c04e1),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);
(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled'])&&this['spawnEntity'](EntityPointerSelector,0x32,0x32);
if(!ig['game']['sessionData']['music'])ig['soundHandler']['muteBGM'](!![]);
if(!ig['game']['sessionData']['sound'])ig['soundHandler']['muteSFX'](!![]);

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
ig['system']['startRunLoop']['call'](ig['system']),ig['game']['tweens']['onSystemResume']();
if(ig['game']['gameController']!=null)ig['game']['gameController']['checkTimeStamp']();
console['log']('Game\x20Resumed');

},'showOverlay':function(_0x39d244){
for(i=0x0;
i<_0x39d244['length'];
i++){
if($('#'+_0x39d244[i]))$('#'+_0x39d244[i])['show']();
if(document['getElementById'](_0x39d244[i]))document['getElementById'](_0x39d244[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x2cebad){
for(i=0x0;
i<_0x2cebad['length'];
i++){
if($('#'+_0x2cebad[i]))$('#'+_0x2cebad[i])['hide']();
if(document['getElementById'](_0x2cebad[i]))document['getElementById'](_0x2cebad[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x462ab5=0x0;
_0x462ab5<this['entities']['length'];
_0x462ab5++){
this['entities'][_0x462ab5]['ignorePause']&&this['entities'][_0x462ab5]['update']();

}
},'checkWhilePaused':function(){
var _0x6ee2db={

};
for(var _0x57d6d1=0x0;
_0x57d6d1<this['entities']['length'];
_0x57d6d1++){
var _0x330d19=this['entities'][_0x57d6d1];
if(_0x330d19['ignorePause']){
if(_0x330d19['type']==ig['Entity']['TYPE']['NONE']&&_0x330d19['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x330d19['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0xab96b={

},_0x168044=Math['floor'](_0x330d19['pos']['x']/this['cellSize']),_0x2a5c3f=Math['floor'](_0x330d19['pos']['y']/this['cellSize']),_0x30a1bd=Math['floor']((_0x330d19['pos']['x']+_0x330d19['size']['x'])/this['cellSize'])+0x1,_0x254974=Math['floor']((_0x330d19['pos']['y']+_0x330d19['size']['y'])/this['cellSize'])+0x1;
for(var _0x5a95cc=_0x168044;
_0x5a95cc<_0x30a1bd;
_0x5a95cc++){
for(var _0x13dc26=_0x2a5c3f;
_0x13dc26<_0x254974;
_0x13dc26++){
if(!_0x6ee2db[_0x5a95cc])_0x6ee2db[_0x5a95cc]={

},_0x6ee2db[_0x5a95cc][_0x13dc26]=[_0x330d19];
else{
if(!_0x6ee2db[_0x5a95cc][_0x13dc26])_0x6ee2db[_0x5a95cc][_0x13dc26]=[_0x330d19];
else{
var _0x10a699=_0x6ee2db[_0x5a95cc][_0x13dc26];
for(var _0x3bcab2=0x0;
_0x3bcab2<_0x10a699['length'];
_0x3bcab2++){
_0x330d19['touches'](_0x10a699[_0x3bcab2])&&!_0xab96b[_0x10a699[_0x3bcab2]['id']]&&(_0xab96b[_0x10a699[_0x3bcab2]['id']]=!![],ig['Entity']['checkPair'](_0x330d19,_0x10a699[_0x3bcab2]));

}_0x10a699['push'](_0x330d19);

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
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x5c'+_['_']+_['_$_']+_['__$']+_['_$_']+_['_$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x3ef559,_0x5a4a71,_0x30c43d){
var _0x230f63=_0x3ef559['canvas'];
_0x3ef559['clearRect'](0x0,0x0,_0x5a4a71,_0x30c43d),_0x230f63['style']['display']='none',_0x230f63['offsetHeight'],_0x230f63['style']['display']='inherit';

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
},'debugCL':function(_0x11cd0a){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x11cd0a)):(this['debug']['length']<0x32?this['debug']['push'](_0x11cd0a):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x11cd0a)),this['debugLine']++),console['log'](_0x11cd0a);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'setSoundVolume':function(_0x4f78f4){
if(_0x4f78f4)ig['soundHandler']['unmuteSFX'](!![]);
else ig['soundHandler']['muteSFX'](!![]);
ig['game']['sessionData']['sound']=_0x4f78f4,ig['game']['saveAll']();

},'getSoundVolume':function(){
var _0x431f14=ig['game']['sessionData']['sound'];
if(_0x431f14==null)_0x431f14=!![];
return _0x431f14;

},'setMusicVolume':function(_0x3735cf){
if(_0x3735cf)ig['soundHandler']['unmuteBGM'](!![]);
else ig['soundHandler']['muteBGM'](!![]);
console['log']('Music\x20volume\x20:\x20'+ig['soundHandler']['bgmPlayer']['_volume']),ig['game']['sessionData']['music']=_0x3735cf,console['log']('Save\x20music\x20:\x20'+ig['game']['sessionData']['music']),ig['game']['saveAll']();

},'getMusicVolume':function(){
var _0x296ad2=ig['game']['sessionData']['music'];
if(_0x296ad2==null)_0x296ad2=!![];
return _0x296ad2;

}
}),ig['packer']['initPacker'](function(){
ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x1042ad=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x1042ad,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x1042ad,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient']();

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
